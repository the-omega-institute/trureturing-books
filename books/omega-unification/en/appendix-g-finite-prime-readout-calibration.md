# Finite-Zero Calibration of Five Matched-Clock Reads

`ARGUED / CERT` The E/G five-mean comparison can be calibrated at finite prefixes of actual positive zeros. For each of the eight hidden-prime pairs, every prefix from 135 through 512 reproduces the eight inputs to the Haar coefficient matrix with at most 19 visible classes. Each pair can also fix its set of classes and their mixtures throughout prefixes 156 through 512, with each class mean normalized by its current count. The calibrated reports have the same signals and joint bounded-error set as the Haar reports. [Matched-clock mounts and the E/G rows](appendix-g-matched-clock-prime-readouts.md)

## Eight inputs from disjoint visible classes

Let $N_c$ count the zeros in a visible class $c$ among the first $N$. Its row is the average of its deterministic native odd rows. Orient it by multiplying its normalized odd trace by the sign of the axial row entry. For G, exchange the horizontal axes. The offline calibration uses the actual ordinates to compute the native row table. During measurement the weights depend on the visible class and the cutoff.

Write $C_{\sigma,\tau}=(\sigma,\tau,1)$ for an empirical corner row, where $\sigma,\tau\in\{-1,1\}$. For each hidden pair, choose five distinct visible classes with each corner row. The eight target rows are
$$
\begin{aligned}
(\sigma,\tau/2,1)&=\tfrac34 C_{\sigma,\tau}+\tfrac14 C_{\sigma,-\tau},\\
(\sigma/2,3\tau/4,1)&=\tfrac58 C_{\sigma,\tau}+\tfrac14 C_{-\sigma,\tau}+\tfrac18 C_{\sigma,-\tau}.
\end{aligned}
$$
Each corner occurs five times across these identities. Assign distinct classes to its five occurrences. For a target $j$, let $\lambda_{jc}$ be the corresponding positive weights. In report $k$, a zero in class $c$ receives weight $(N/N_c)W_{kj}\lambda_{jc}$ times the orientation of that class, where $W$ is the five by eight Haar coefficient matrix. The normalized sum gives exactly the Haar signals on both mounted routes.

Each virtual row has error in $[-e,e]$ because its weights sum to one. Any value in this interval can be obtained by setting the same oriented half-difference error on every zero assigned to that row. The supports of the eight rows are disjoint. Their joint error set is exactly $[-e,e]^8$, and the five reports have the same error image $W[-e,e]^8$ as in the Haar calculation. In particular the critical radius agrees for the same coefficient matrix, with mounting-independent calibration weights at each cutoff.

To find smaller calibrations, allow every empirical row with oriented axial coordinate one. Each distinct horizontal row has a supply equal to the number of its visible classes. By planar Carathéodory, each positive mixture can use at most three rows from its own support. Each target therefore has a finite list of admissible points, segments, and triangles. Compute their positive barycentric weights exactly. Assign one support per target with a capacity constraint on each row type, and minimize the total support size. The replay tries increasing integer budgets. It prunes a partial assignment when the sum of the smallest still available supports exceeds the remaining budget. Removing a support consumes one visible class per row in it.

The interval replay checks actual ordinate signs and maintains the exact class sums at every cutoff. Consecutive ordinate enclosures from 99 through 513 are disjoint. The first two columns of results give the earliest individual cutoff and the earliest fixed suffix through 512 in this calibration model. For a fixed suffix use only classes whose raw empirical row is constant throughout the suffix. At cutoff 135 every pair has a calibration, and no earlier cutoff works simultaneously for all eight in this model. At the common fixed suffix starting at 156, each pair needs between 17 and 20 classes. At 512 the minimum for each pair is as follows.

| Hidden primes | First feasible prefix | First fixed suffix | Fewest classes at 512 |
| --- | ---: | ---: | ---: |
| $2,23$ | 110 | 110 | 16 |
| $5,17$ | 110 | 135 | 15 |
| $7,37$ | 110 | 147 | 16 |
| $13,29$ | 110 | 156 | 15 |
| $3,23$ | 135 | 147 | 16 |
| $5,19$ | 99 | 147 | 16 |
| $11,37$ | 99 | 110 | 15 |
| $13,31$ | 135 | 135 | 16 |

The minima in the last column also apply to signed disjoint calibrations that reproduce all eight target rows exactly and permit other axial levels. If a target uses one class, its coefficient must have absolute value one to reproduce its unit error interval. Its row must then equal the target up to orientation. At prefix 512 the exact census gives one such target for each of the three pairs with minimum 15 and zero for the remaining pairs. Every other target requires at least two classes, giving the displayed lower bounds.

## Exact reproduction of the five final reports

For the improved rational E/G matrix and hidden primes $2,23$, the five final reports admit a calibration with exactly 14 classes at prefix 512. Let $M$ have the eight Haar rows and let the columns of $A$ span $\ker W$. Reproducing the signal requires $W V=W M$, so the virtual rows may have the form $V=M+A H$ for a matrix $H$. The following supports have axial coordinate one and are in the order of the eight Haar rows used to define $A$. Rows 4, 5 and 6 fix the horizontal columns of $H$. The other rows have unique positive barycentric weights on their displayed supports. The exact class counts permit all 14 selections to be disjoint.

| Haar row index | Empirical horizontal points |
| ---: | --- |
| 1 | $(1,1),(1,0)$ |
| 2 | $(-1,1),(-1,0)$ |
| 3 | $(-1,1),(1,1)$ |
| 4 | $(-1/2,1/2)$ |
| 5 | $(1,0)$ |
| 6 | $(-1,-1)$ |
| 7 | $(1/2,0),(1/2,-1)$ |
| 8 | $(-1,-1),(0,-1),(1/2,1/2)$ |

The lower bound allows arbitrary signed visible-class weights. The eight columns of $W$ are nonzero and pairwise noncollinear. For any generator direction of an error zonotope, take an exposing normal perpendicular to that direction and to no other generator direction. The resulting edge determines the generator line and twice the sum of generator lengths on it. Thus every used class is assigned to one of the eight lines and the absolute scalar weights on each line sum to one. At most thirteen classes would leave at least three lines with one class each. Each such row of $V$ is a signed empirical row. Any three specified rows of $A$ are independent and thus determine $H$. The exact replay enumerates the 109 signed empirical rows for each of the three singleton choices. It retains 22,398 assignments for which all eight virtual rows satisfy the convex bound $|z|+\max(|x|,|y|)\le2$. A virtual row requires at least one class at a signed empirical point, two on an empirical segment, and three otherwise. For every retained assignment this sum is at least fourteen, even allowing class reuse.

At prefix 512 the exact minima for the improved five final reports are as follows.

| Hidden primes | Minimum classes |
| --- | ---: |
| $2,23$ | 14 |
| $5,17$ | 15 |
| $7,37$ | 14 |
| $13,29$ | 14 |
| $3,23$ | 16 |
| $5,19$ | 14 |
| $11,37$ | 15 |
| $13,31$ | 15 |

The four 14-class cases use rational mixtures of disjoint classes with oriented axial coordinate one. The preceding eight-input construction attains 15 for $(5,17)$ and $(11,37)$ and 16 for $(3,23)$. For $(13,31)$ the ordered horizontal supports are

| Haar row | Horizontal points in support order |
| ---: | --- |
| 1 | $(1,-1),(1,1)$ |
| 2 | $(-1,-1),(-1,1)$ |
| 3 | $(1/2,1/2)$ |
| 4 | $(-1,1),(0,1)$ |
| 5 | $(1,-1)$ |
| 6 | $(-1,0)$ |
| 7 | $(-1,-1),(-1,1),(1,-1)$ |
| 8 | $(-1,-1),(-1,0),(0,-1)$ |

Rows 3, 5, and 6 determine $H$, including a zero axial column. The other virtual rows have positive barycentric weights on their displayed supports. The exact census supplies distinct classes for all 15 uses.

To exclude 14 classes for the four remaining pairs, there must be at least two singleton lines, meaning lines that each use exactly one class. With at least three singleton lines the replay determines $H$ by an invertible three-row minor of $A$. For each remaining row it enumerates the signed empirical supports permitted by the residual budget. The only two surviving rowwise patterns occur for $(11,37)$ at total cost 14. Enumerating the eligible atoms, segments and triangles gives no assignment with distinct classes. With exactly two singleton lines, fixing their atoms leaves one free vector that can be taken as another row of $V$. This pivot row belongs to an empirical segment. Along it the other rows move affinely in a common scalar parameter. For each outgoing row, projecting the signed empirical atoms transverse to its track gives exact segment-contact parameters from atoms on the track and pairs on opposite projected rays. The replay intersects the contact sets, then checks distinct-class assignment at the isolated contacts, interval endpoints, points where a row reaches an on-track atom, and one interior point in each remaining interval. All 14-class candidates are excluded.

For $(3,23)$ the same three-singleton enumeration excludes budget 15 even with class reuse. With exactly two singleton lines and budget 15, five of the other lines must be segments and at most one can use three atoms. For each anchor pair the replay checks the two pivot lines with the largest absolute minors. At least one pivot is a segment. It intersects the exact scalar contact sets for four outgoing rows, allowing the remaining row to take any value within the common facet bounds. Every intersection is empty. With exactly one singleton line, choose two segment pivots. The other rows are affine in their two parameters. Intersect the unit square of parameters with the linear constraints for every eligible segment on every outgoing row. The facet bounds leave 38 pivot-segment pairs for the 512 census, all with empty parameter sets. Thus the minimum remains 16 even though the lower bound for this pair allows arbitrary empirical signs and class reuse.

For $(3,23)$ the exact minimum through the first 512 positive zeros is piecewise constant.

| Positive-zero prefix | Minimum classes |
| --- | ---: |
| 1–78 | Infeasible |
| 79–87 | 17 |
| 88–383 | 16 |
| 384–433 | 15 |
| 434–512 | 16 |

For the 16-class lower bound outside $[384,433]$, the union of the signed atom sets through prefix 512 has 137 points. Using this union in the one-singleton and three-or-more-singleton searches excludes both cases at once. The two-singleton search on the union leaves 56 exact contact candidates. For each actual cutoff, the two anchors and two pivot endpoints must lie in its own census, and its segment contacts must intersect at a common parameter. Among prefixes 135 through 512, only $[384,433]$ can satisfy these requirements. All earlier signed atom sets are subsets of the set at 135, so the same geometric exclusion applies there. This proof allows the empirical rows to change as each new zero is included.

At every prefix in $[384,433]$, the exact minimum is 15. For the lower bound, the union of signed atoms over all prefixes through 512 is still the same set of 137 points. With at most 14 terms, any candidate surviving the three-singleton exclusion has exactly two singleton lines and six segments. Choose one singleton as the fixed row and place the other at an endpoint of a segment in the union. This is covered by the one-singleton search with seven closed segments. That search rules it out, so 14 classes are impossible at every prefix through 512.

For the matching upper bound on $[384,433]$, in the kernel basis of the improved design, take the $y$ column of $H$ to be $(0,-1/400000,124443/696286000000)^{\mathsf T}$ and the other columns zero. The following signed empirical supports contain the corresponding virtual rows. Rational barycentric weights give those rows exactly, and the census admits distinct classes for every term at each of these cutoffs.

| Haar row | Signed empirical support |
| ---: | --- |
| 1 | $(1,-1,1),(1,1,1)$ |
| 2 | $(-1,-1,1),(-1,1,1)$ |
| 3 | $(1/2,1/2,-3/2),(1/2,1/2,3/2)$ |
| 4 | $(-1,1,1),(0,1,1)$ |
| 5 | $(1,-1,1)$ |
| 6 | $(-1,0,1)$ |
| 7 | $(1/2,-1,1),(1/2,-1/2,1)$ |
| 8 | $(-1,-1,1),(-1,0,1),(0,-1,1)$ |

A second rational mixture yields a 16-class upper bound at every prefix from 119 through 512. Its eight virtual rows can be held fixed throughout this interval. One of the rows has two available decompositions that cover the early and late ranges respectively. The replay checks their common virtual row and assigns distinct classes at each prefix.

Through prefix 87, every signed atom has axial coordinate at most one. The vector with first six entries 100000 and last two entries 1751697 is positive and annihilates the columns of $A$. Its pairing with the axial column of $V$ equals its pairing with the unit axial column of $M$. Each row therefore has axial coordinate one and uses only signed atoms of axial coordinate one.

Through prefix 78, at most one visible class supplies the horizontal corner $(-1,1)$ on that axial plane. The other eligible horizontal atoms lie in the six-point set $(-1,-1),(-1,0),(0,0),(1,-1),(1,0),(1,1)$. Choose any one row allowed to use the corner. For each of the eight choices, the replay gives a rational separating matrix $Y$ with $A^{\mathsf T}Y=0$. The pairing with the eight horizontal Haar rows exceeds the sum of its rowwise maxima over the eligible atoms, so no virtual matrix of the required form exists. This rules out every class count before prefix 79.

At prefixes 79 through 87, the coordinatewise supply bounds for $(-1,-1),(-1,0),(-1,1),(0,0),(1,-1),(1,0),(1,1)$ are $2,1,2,13,5,3,7$. For each row and point, use a nonnegative real weight and one Boolean support indicator. Each row has weight sum one and equals the corresponding horizontal row of $M+AH$. Positive weights imply active indicators, and the sum of indicators for each point is bounded by its supply. The replay uses exact rational coefficients and checks that a total of at most 16 active indicators is impossible. Explicit disjoint rational calibrations use 17 classes at each prefix 79–87 and 16 classes at each prefix 88–118.

## The common first feasible cutoff

All eight hidden pairs admit their first disjoint calibration of the improved fixed five reports at prefix 79.

| Hidden primes | Minimum classes at prefix 79 |
| --- | ---: |
| $2,23$ | 17 |
| $5,17$ | 17 |
| $7,37$ | 17 |
| $13,29$ | 16 |
| $3,23$ | 17 |
| $5,19$ | 16 |
| $11,37$ | 16 |
| $13,31$ | 17 |

In all eight censuses the signed axial coordinate is at most one through prefix 79, so the positive annihilator of $A$ forces each virtual row onto the axial-one plane. Before 79 each E census has at most one class at the horizontal corner $(1,-1)$ and each G census has at most one at $(-1,1)$. The 79th sign word supplies a second class at the corresponding corner for every pair. This single change removes the common capacity obstruction in the finite model.

Use the scalar score $2x-y$ for E and $2y-x$ for G. Each axial-one atom has score in $[-3,3]$, and every atom other than the scarce corner has score at most one through cutoff 78. Let $d$ be the eight Haar scores. The virtual scores are $d+Ah$ for a column $h$. Each certificate in the table is a vector $w$ supported on four rows with $A^{\mathsf T}w=0$.

| Mounting | Haar rows | Nonzero coefficients of $w$ in row order |
| --- | --- | --- |
| E | $1,4,7,8$ | $250000000,-48112500,-1388589,-1331089$ |
| E | $3,5,6,7$ | $-132419309275,174671149016,-586350984,3050733591125$ |
| G | $2,3,7,8$ | $250000000,-48112500,-1331089,-1388589$ |
| G | $3,4,5,6$ | $159325,159325,-16,-16$ |

If every row with positive coefficient had score at most one, the pairing would be bounded above by $\sum_{w_i>0}w_i-3\sum_{w_i<0}w_i$. Each certificate gives $w^{\mathsf T}d$ strictly above that bound. For E this forces the rare class in row 1 and in at least one of rows 5 and 7. For G it forces the class in row 2 and in at least one of rows 3 and 4. The two required uses are in disjoint row groups, so one physical class cannot supply both.

The first E and G coefficient vectors are exchanged by the permutation that reverses the two rows of each Haar pair. That permutation preserves the column space of $A$ by reversing both odd columns. The same obstruction holds on the continuous range

$$
\frac{783575123}{446390644}<t<\frac{315463548}{139917863}
$$

for scores $tx-y$ and $ty-x$, respectively. For atoms other than the rare corner, interpolation from $t=1$ and $t=2$ gives the upper bound one between those parameters. The coordinate bound gives the upper bound $t-1$ for $t\ge2$ and the lower bound $-t-1$ throughout. The four pairing gaps are affine on each side of $t=2$. The replay checks nonnegative gaps at the two outer endpoints and strictly positive gaps at 2.

At cutoff 79 the exact support check uses the actual class capacities. For each line it assigns nonnegative real weights to the available horizontal points and uses a Boolean indicator for every nonzero weight. The real coefficients satisfy the unit mass conditions and the equations given by $M+AH$. Each point's supply bounds the sum of its indicators across lines. The replay rules out budgets one below the displayed minima in exact rational arithmetic. At the displayed budgets it extracts rational weights, assigns distinct actual classes and verifies both the signal and the generator masses.

## A relative error bound at large cutoffs

Choose one distinct visible representative of each of the eight Haar rows and use its empirical conditional mean. Suppose the complete twelve-sign frequencies have relative errors at most $\epsilon\le1/2$. The exact native completion sets for an outer row are $(2\sigma,0,0)$, $(0,0,2)$, and two copies of $(\sigma,\tau,1)$. For an inner row they are two copies of $(\sigma,\tau,1)$, together with $(0,\tau,1)$ and $(0,0,1)$. These identities hold for all eight representatives of each target in each hidden pair.

Subtract the Haar row from each completion and write the deviations as $D_i$. The empirical bias is $\sum_i e_iD_i/(4+\sum_i e_i)$ with $|e_i|\le\epsilon$. For any fixed direction its extreme values occur at endpoints of the box, by monotonicity in each variable. A singleton of positive signs gives a bias of magnitude $\delta |D_i|$ in that direction, where $\delta=\epsilon/(2-\epsilon)$. A pair uses the sum of the two deviations with factor $\epsilon/2$. The complementary signs give the same numerator up to sign and a denominator at least as large for triples. The outer singleton bounds are one in the axial coordinate and $\sqrt5/2$ in horizontal norm. The largest outer pair has horizontal norm one and axial magnitude one. The inner axial bias vanishes, with horizontal norms at most $\sqrt{13}/4$ for a singleton and $\sqrt5/2$ for a pair. Hence the errors in the selected rows are bounded by $\delta$ axially and $\sqrt5\delta/2$ horizontally.

Suppose the Haar space certifies coefficient $r\ge7/10$ at $t=R/d\le3/50$. At every closest horizontal direction, choose a witness of coefficient $\ell^1$ norm at most one with score at least $1+tr$ in units of $d$. Its horizontal score is at least $r$ because its axial score is at most one. The axial score is at least $1+tr-t\sqrt5/2$. After perturbing the eight rows, the axial and horizontal scores stay positive for $\delta\le1/3$. The same witness works at larger axial and horizontal distances. The finite radius therefore satisfies
$$
\rho_N\ge w\big[(1-\delta)d+(r-\sqrt5\delta/2)R\big].
$$
The sharp-cutoff Landau estimate with the frozen RH input gives $\epsilon=O(1/\log T)$ for height $T$. This yields an $O(wd/\log T)$ loss uniformly over subcritical tilts. For the registered ratio and $r\ge0.73122$, the bound lies strictly above $wd$ when $\epsilon\le3/40$ and preserves more than half of the certified excess $wrR$ when $\epsilon\le39/1000$. The latter two implications follow by replacing $\sqrt5/2$ with $9/8$ and using the lower endpoint of the registered ratio interval. [Sharp-cutoff Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

### A sufficient explicit height

For $y=\log T\ge60000$, every complete twelve-sign frequency has relative error less than $4/125$. The explicit zero count gives $N(T)\ge Ty/10$. Bracket each half-circle by degree-$1700$ Vaaler polynomials $L_i\le\mathbf1_{I_i}\le U_i$, whose means are $1/2-d_0$ and $1/2+d_0$ with $d_0=1/1701$. Use $\prod_i U_i$ above the box indicator and $\prod_i U_i-\sum_i(U_i-L_i)\prod_{j\ne i}U_j$ below it. The lower inequality follows by telescoping the difference of the upper product and the indicator product. With $\mu=2^{-12}$, the relative errors of both means are bounded by $48 d_0(1+2d_0)^{11}<0.029$. Every Fourier coefficient has absolute value less than $2\mu$, by the sum of the means of the nonnegative product terms. [Explicit zero count](ch12-shared-arithmetic-clock.md) · [Vaaler interval brackets](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4-3)

For a nonzero Fourier mode, write its rational base or reciprocal as $x=A/B>1$. The first twelve prime product is less than $e^{30}$, so $AB\le e^{51000}$ throughout the frequency box. Write $L=51000$. The sharp Landau remainder after division by $\sqrt x$ is at most $5\cdot10^6 e^L y^2$, using $1/\log x\le A$ and $\log(3xT)\le2y$. If $x$ differs from its nearest prime power $q$, then $q\le2x$ and $|\log(x/q)|\ge1/(2A)$. Its Landau integral has absolute value at most $4A$, contributing at most $e^L y$ before normalization by $N(T)$. Together these terms cost at most $10^8 y e^{L-y}$ per frequency after normalization. The frequency box has fewer than $10^{48}$ modes, giving a relative error less than $2\cdot10^{56}y e^{-y/8}<10^{-6}$ by $L\le7y/8$.

The exact prime-power terms occur only on the twelve axes. Their combined relative contribution is bounded by $2T/(2\pi N(T))$ times $2\sum_{p\le37}\log(p)/(\sqrt p-1)$. The prime sum is less than $22$, giving an error below $147/y\le0.00245$. Adding the three bounds gives $\epsilon<0.029+0.00245+10^{-6}<4/125$. This height therefore guarantees more than half the E/G excess above $wd$ at the registered ratio.
