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

## Calibration seen in a reflected second report

Let $W$ be the fixed five-report matrix, let $A$ span its kernel and let $M$ be the eight Haar rows. Choose one set of disjoint visible classes and its signed weights, with a virtual matrix $V$. Apply the same $W$ to the original virtual matrix and to its reflected copy. A coordinate reflection is a diagonal matrix $D$ on the right. The corresponding Haar row permutation $P$ satisfies $PMD=M$. The second report tests $WPVD=WM$ using the same calibration transported by the reflection. The error cube is preserved by the row permutation, so each report has the original joint error zonotope.

The first signal condition is $V-M\in\operatorname{col}(A)$ column by column. Since $D$ is invertible, the second condition requires every column of $V-M$ to belong to $\operatorname{col}(P^{-1}A)$ as well. An $x$ reflection reverses the two rows in each Haar pair. It preserves the column space of $A$, so the two reports impose the same signal constraint. A $y$ reflection exchanges the top and bottom row pairs. Its reflected column space intersects the original column space only at zero, so the joint signal constraint is equivalent to $V=M$.

To verify the trivial intersection, separate row vectors into the subspaces that are even and odd under exchanging the two rows inside each pair. Each subspace is represented by its four values on the first members of the pairs. The $y$ reflection exchanges the first and third values and the second and fourth values. In the even subspace the original and exchanged kernel columns have a first-and-third-row minor equal to $-3071518019709$. In the odd subspace the two original columns and their two exchanged columns have determinant $-29577535757440000000000$. The two ranks add to six. Thus every allowed correction to the eight Haar rows is determined once both signals are specified.

With the original report and its $y$-reflected copy, the first cutoffs in the book's order are 110, 110, 110, 110, 135, 99, 99 and 135. The corresponding minimum class counts at those cutoffs are 20, 20, 20, 19, 17, 17, 17 and 16. Through each first cutoff, the empirical signed axial coordinates are at most one. Since every Haar row has axial coordinate one, each mixture uses only atoms on that plane. The exact planar capacity search then proves the first cutoffs for arbitrary signed class weights. The eight hidden pairs can all be calibrated at cutoff 135 in the two views. The fixed original report alone admits all eight pairs at cutoff 79.

The two $y$-reflected views also give a quantitative recovery bound. Write $U=\operatorname{col}(A)$ and $U'=\operatorname{col}(PA)$. Represent each report in orthonormal coordinates on its quotient space. In Haar coordinates the readout maps are the orthogonal projections $Q$ onto $U^\perp$ and $R$ onto $(U')^\perp$. Given perturbed projected vectors $q,r$, the least-squares recovery is $(Q+R)^{-1}(Qq+Rr)$.

In a principal plane for $U,U'$, the eigenvalues of the sum of their projections are $1+c_i$ and $1-c_i$, where $c_i$ is the principal cosine. Thus the smallest eigenvalue of $Q+R$ is $1-c$, with $c=\max_i c_i$. For this kernel the cosines are the absolute eigenvalues of the compression of $P$ to $U$. Compute them from the Gram matrix $A^{\mathsf T}A$ and the cross matrix $A^{\mathsf T}PA$. The even eigenvalue is $-3729628100/3081520272517$, and the two odd eigenvalues are the roots of

$$
1973988563842653909281\,t^2-162536893725000000000\,t-118260847557653909281.
$$

Exact sign checks give $0.2893<c<0.2894$. The sharp gain from the Euclidean norm of the pair of report errors to the Euclidean recovery error is $(1-c)^{-1/2}<6/5$. If both views carry a single shared Haar row error $e$, their errors are $Qe$ and $Re$, and the recovery adds exactly $e$ to the true row vector.

## Optimizing the second readout over row permutations

For a second readout of a general Haar row vector, permit an arbitrary relabeling of the eight inputs by $P$. The joint map is $(W,WP)$. The permutation here describes the wiring of the second readout. The coordinate reflections above are among its choices. The exact distribution of joint ranks is

| Joint rank | All row permutations | Permutations preserving the four Haar pairs |
| ---: | ---: | ---: |
| 5 | 2 | 2 |
| 6 | 56 | 8 |
| 7 | 638 | 30 |
| 8 | 39,624 | 344 |

Let $G=A^{\mathsf T}A$ and $C=A^{\mathsf T}PA$. The largest principal cosine is the operator norm of $G^{-1/2}CG^{-1/2}$. It is at most a nonnegative rational $r$ exactly when $r^2G-C^{\mathsf T}G^{-1}C$ is positive semidefinite. At $r=1$, the nullity of this matrix counts the dimensions of the intersection of the two kernels. The replay clears denominators and checks the principal minors for each of the $8!$ permutations.

The minimum possible largest principal cosine is $350515371008/3081520272517$. Exactly four permutations attain it. In one-based row order they are

$$
(3,4,2,1,7,8,6,5),\quad (3,4,2,1,8,7,5,6),\quad
(4,3,1,2,7,8,6,5),\quad (4,3,1,2,8,7,5,6).
$$

The sharp recovery gain for each is $\sqrt{3081520272517/2731004901509}$, approximately $1.06224$. The square of each optimum exchanges the two rows inside every Haar pair. One application gives the complementary view, and two applications restore the original report kernel.

If the second relabeling must satisfy $P^2=I$, exactly two permutations attain the best gain, $(5,6,8,7,1,2,4,3)$ and $(6,5,7,8,2,1,3,4)$. They differ by the within-pair exchange and have identical principal cosines. Their largest cosine lies in $(0.18087,0.18088)$, giving a gain of approximately $1.10491$. The exact check excludes every involution at the lower endpoint and admits only those two at the upper endpoint.

A single affine action on the physical Haar rows gives a sharper restriction. The centroid fixes the horizontal origin, so the action on that plane is linear. The images of the two top outer rows determine the action. Trying their 56 ordered pairs of distinct images gives exactly four symmetries, the independent sign changes in $x$ and $y$. For each of the four optimal wirings, the combined column space of $WM$ and $WPM$ has dimension five, while $WM$ has rank three. Thus the wiring optimum also lies outside the action of a single change of physical coordinates on the original five-report signals.

## Repeated use of one row permutation

For $k$ views using $W,WP,\ldots,WP^{k-1}$, the invisible subspace is $K_k=\bigcap_{j=0}^{k-1}P^{-j}U$. It satisfies $K_{k+1}=U\cap P^{-1}K_k$. A repeated rank means equality of successive $K_k$, which makes all later subspaces equal by the recurrence. Before such a plateau, the invisible dimension decreases from three at each additional view.

Write $Q=I-A(A^{\mathsf T}A)^{-1}A^{\mathsf T}$. The matrix

$$
D_k=\sum_{j=1}^{k-1}(P^j A)^{\mathsf T} Q(P^j A)
$$

is positive semidefinite. Its nullspace consists of the invisible coefficients in the basis $A$, so the joint readout rank is $5+\operatorname{rank}D_k$. Clearing the Gram determinant lets the replay compute these ranks using integer principal minors. The repeated rank at the end of each trajectory is omitted in the table.

| Rank trajectory | All row permutations | Preserving Haar pairs |
| --- | ---: | ---: |
| 5 | 2 | 2 |
| 5, 6 | 32 | 8 |
| 5, 6, 7 | 24 | 0 |
| 5, 7 | 334 | 30 |
| 5, 7, 8 | 304 | 0 |
| 5, 8 | 39,624 | 344 |

Exactly 304 permutations first recover all eight rows at the third view. No permutation in the fixed model gains rank after the third view. One example with trajectory 5, 7, 8 is $(1,2,4,3,6,7,8,5)$. Its first two views leave a line that is not invariant under the permutation. For $(2,1,4,3,6,7,8,5)$ the first three ranks are 5, 6 and 7. The remaining line is an eigenspace for eigenvalue $-1$ and stays invisible in every later view.

For the 304 cases that first recover at view three, let $S_3=\sum_{j=0}^2(P^j)^{\mathsf T}QP^j$. The sharp least-squares gain from the joint Euclidean report error is $1/\sqrt{\lambda_{\min}(S_3)}$. The replay tests rational thresholds with the leading principal minors of the shifted $S_3$. The best $\lambda_{\min}$ lies in $(0.97344,0.97345]$ and is attained by the inverse pair $(2,5,7,3,6,1,8,4)$ and $(6,1,4,8,2,5,3,7)$. Inverting $P$ reverses the observation sequence up to a common change of coordinates, so the two spectra agree. The worst $\lambda_{\min}$ lies in $(1.8\cdot10^{-10},1.9\cdot10^{-10}]$. These ranges give gains of about $1.01355$ at the best wiring and between 72,500 and 74,600 at the worst.

For $(2,3,1,4,6,5,8,7)$, the mode $A(-23,0,1230)^{\mathsf T}$ generates the invisible line of the first two views. The third view sees a squared norm less than $5.9\cdot10^{-10}$ times the squared norm of this mode. This small nonzero signal accounts for the simultaneous full rank and large recovery gain.

## Transporting the odd readout with native gates

Fix the forward and inverse spinors $q$ and $\bar q$ before applying the same native gate word to both. For a two-beat quadratic trace with symmetric matrix $B$, this gives the odd part of $G^{\mathsf T}BG$, where $G$ is the word action on four quaternion coordinates. A transported odd row is determined by the original odd row for every trace if and only if every inversion-even form still has zero odd part after transport. The native two-beat traces span the symmetric forms. With the first beat fixed, each product factor of the second beat independently spans the quaternion coordinates, and their symmetrized products span all ten symmetric coefficients.

Let $G1=c\,1+s n$, with $n$ a unit imaginary vector and $s=\sqrt{1-c^2}$. An even form has a scalar block $a$ and a symmetric imaginary block $B_0$. In the frame $-s\,1+c n,n_2,n_3$ of $(G1)^\perp$, its contributions to the new scalar–imaginary entries are

$$
s c\,(B_{0,nn}-a),\qquad sB_{0,n n_2},\qquad sB_{0,n n_3}.
$$

Thus the map from even forms to odd forms has Frobenius singular values $|s|,|s|,2|sc|$. For the 64 native gates, the possible values of $|c|$ are $1,0,1/2$, occurring 8, 24 and 32 times. The even-to-odd map has rank 0, 2 and 3 in those cases. In particular the transported readout depends only on the previously retained odd row precisely when $G1=\pm1$.

An orientation-preserving quaternion isometry with $G1=\pm1$ induces a proper three-dimensional rotation on the odd rows. Among the affine symmetries of the eight Haar rows, the proper rotations are the identity and the simultaneous sign change of $x,y$. The eight eligible single native gates conjugate by 120-degree body-diagonal rotations. None preserves the target set. The chronological pair of native addresses $1,14$ acts by conjugation by $-k$, giving the simultaneous sign change. The pair $1,30030$ gives the identity. Both pairs close on the signed real unit, and each constituent gate separately commutes with inversion. For a unit preparation with real part $w$, the signed overlap at either step is at least $(3w^2-1)/2$, which is positive for the registered loops. The forward and inverse spinors have equal step overlaps, so their stepwise logarithmic clocks agree.

The axial half-turn and the $y$ reflection give the same second report kernel because their row permutations differ by the within-pair exchange. Consequently two native steps suffice and are necessary for this complementary view. The first common zero cutoff remains 135 and the sharp normalized recovery gain is about $1.18626$.

The minimum logarithmic clock among two-gate words that implement this signed half-turn can also be computed pointwise. For $q=(w,x,y,z)$ with $w\ge0.99$, write $X=|x|$, $Y=|y|$, $Z=|z|$ and $C=w^2-(1-w^2)/2$. A first gate that moves the real unit has overlap at most $1/2+2\|q-1\|<4/5$, while the two diagonal steps attain a product above $4/5$. If the first gate fixes the real unit and the endpoint is the signed half-turn, the second gate fixes the real unit too.

For the eight diagonal half-turn words, express both axes in the initial frame and orient their third coordinate positively. Each pair flips one of the first two signs. The possible axis pairs are the four edges of the sign square, each occurring twice. The largest overlap product is

$$
\left(C+\frac{(Z+X+Y)^2}{2}\right)
\left(C+\frac{(Z+|X-Y|)^2}{2}\right).
$$

Indeed, every edge joins one pair of equal horizontal signs to one pair of opposite horizontal signs after absorbing the signs of the preparation. The maximal overlap in the first group comes from $Z+X+Y$. It is adjacent to the maximal overlap in the second group, which comes from $Z+|X-Y|$. The least two-step clock in units of the logarithmic clock constant is the negative logarithm of this product.

The same real-part bound excludes a clock optimum that uses a gate moving the real unit at any step. Before the first such step, conjugations preserve the distance from $1$, so that step alone reduces the product below the two-step witness. Among words of conjugations, the 12 orientations form the tetrahedral rotation group. In coordinates relative to the current frame, the eight generators are the two rotations around each of the four unoriented body diagonals. Conjugation by the current orientation permutes the generators, so each step advances by one of them in the body frame. Its clock cost depends only on the chosen axis.

For each orientation the replay retains the componentwise minimal vectors of counts of the four axes. Removing a cycle can only decrease counts. At the half-turn, the minimal vectors are the four square edges with one use of each endpoint, and the two square diagonals with one use of one endpoint and two of the other. Let

$$
a=C+\frac{(Z+X+Y)^2}{2},\qquad b=C+\frac{(Z+|X-Y|)^2}{2},
\qquad d=C+\frac{(Z-X-Y)^2}{2}.
$$

The optimal overlap product over all positive-overlap native words is $a\max(b,ad)$. Indeed, $a$ is the largest overlap, $d$ is opposite to it on the square, and $b$ is the larger of the remaining overlaps. Using the other diagonal three times gives a product at most $ab$ because every factor is at most one. A shortest clock can always be attained in two or three steps. For $q=(4999,100,100,0)/5001$, the chronological word $1,910,462$ gives $(1-t^2)^3$ for $t=100/5001$. The best two-step product is $(1-t^2)(1-3t^2)$, strictly smaller.

## The depth switch for the registered returns

Use the [registered two-leg and three-leg returns](appendix-g-matched-clock-prime-readouts.md) with their common $w^2=405000/405317$ and unperturbed absolute latitudes $0$ and $\lambda$, where $\sin^2\lambda=405317/30313442$. Put $s=1-w^2$, $t=Z^2/s$, and $v=|X-Y|/\sqrt{s}$. In a folded azimuth $0\le\phi\le\pi/4$ we have $v=\sqrt{1-t}(\cos\phi-\sin\phi)$. The sign controlling the minimum clock is the sign of

$$
\frac{ad-b}{s}
=\frac{1-3t-3v^2}{2}-\sqrt{t}\,v
+\frac{s}{4}\left[(1+t+v^2)^2-4t\bigl(2(1-t)-v^2\bigr)\right].
$$

For fixed latitude this expression strictly decreases with $v$ on the azimuth interval of a nonpolar preparation. Its derivative is $-\sqrt t+v[-3+s(1+3t+v^2)]$. At the axis azimuth the two-step product wins. At the diagonal azimuth the displayed expression is $(1-3t)(2+s(1-3t))/4$. Thus each $t<1/3$ has a unique switching azimuth. A larger folded azimuth selects three steps and a smaller one selects two. At $t\ge1/3$ a two-step optimum is available for every azimuth, with a diagonal tie at $t=1/3$.

At a fixed folded azimuth put $k=(\cos\phi-\sin\phi)^2$. Then $v^2=(1-t)k$. On $0<t<1/3$, the derivative in $t$ of twice the displayed expression is bounded above by

$$
(-3+2s)(1-k)-\frac{\sqrt k(1-2t)}{\sqrt{t(1-t)}}<0.
$$

The switching azimuth therefore increases with absolute latitude up to the body-diagonal latitude. With two independent meridional tilts bounded by $\eta<\lambda/2$, a common azimuth between the thresholds for $\eta$ and $\lambda-\eta$ gives a three-step optimum for every allowed two-leg latitude and a two-step optimum for every allowed three-leg latitude.

For the unperturbed pair the switching slopes $\tan\phi$ lie in $(0.38178785,0.38178786)$ and $(0.42231780,0.42231781)$. The replay compares rational squares to bracket both roots. At the common slope $2/5$ the two-leg return selects three steps and the three-leg return selects two. Their least added clock times in units of the logarithmic constant lie in $(0.00153763,0.00153764)$ and $(0.00139797,0.00139798)$ respectively.

The minimum added clock is shorter for the three-leg return at every shared folded azimuth when $\eta<\lambda/2$. To see this, all allowed latitudes satisfy $t\le \sin^2(3\lambda/2)\le(9/4)\sin^2\lambda<1/32$. At a fixed folded azimuth put $L=2-k\in[1,2]$. In this range

$$
a=C+\frac{s}{2}\bigl(t+L(1-t)+2\sqrt{Lt(1-t)}\bigr),\qquad
ad=\left(1-\frac{s}{2}[1+t+(1-t)k]\right)^2-s^2Lt(1-t).
$$

The derivative $a'$ is greater than $2s$ since $(1-2t)/\sqrt{t(1-t)}>5$. Also $b'\ge0$ and $(ad)'\ge-s-2s^2$. With $b\ge C$, $ad\ge C^2$, and $a\le1$, the two candidate products $ab$ and $a^2d$ each have derivative greater than $s/2$. Their maximum increases by at least $(s/2)(t_2-t_1)$ between ordered squared axial fractions $t_1,t_2$. Taking the negative logarithm gives the following lower bound on the two-leg added clock minus the three-leg added clock, in units of the clock constant.

$$
\frac{s}{2}\bigl(\sin^2(\lambda-\eta)-\sin^2\eta\bigr)>0 .
$$

At $\eta=3^\circ$, rational bounds for $\sin\eta$ and $\sin(\lambda-\eta)$ also certify the gate count for independent azimuths. Every pair of folded slopes in $[0.399,0.402]$ still selects three steps for the two-leg return and two for the three-leg return.

## A common three-dimensional rotation of the mounting

Place the unperturbed axes at latitudes $0,\lambda$ on the same meridian of folded azimuth $\phi$. Permit any common rotation with angle at most $\theta$. The possible image of either individual axis is exactly its spherical cap of radius $\theta$. Both strict depth selections persist for every permitted common rotation if the first cap stays on the three-step side of the switching curve and the second cap stays on the two-step side. A point of the wrong side in either cap supplies a common rotation that defeats the joint guarantee.

Let $\Phi(\beta)$ be the switching azimuth at absolute latitude $\beta$. The most extreme azimuth displacement in a cap at latitude $\beta$ is

$$
\Delta(\beta;\beta_0,\theta)=
\arccos\frac{\cos\theta-\sin\beta\sin\beta_0}{\cos\beta\cos\beta_0}.
$$

Here $\beta_0$ is the nominal latitude and $|\beta-\beta_0|\le\theta$. In the range of the threshold, the admissible nominal azimuths are those between

$$
\max_{0\le\beta\le\theta}\bigl[\Phi(\beta)+\Delta(\beta;0,\theta)\bigr],
\qquad
\min_{\lambda-\theta\le\beta\le\lambda+\theta}
\bigl[\Phi(\beta)-\Delta(\beta;\lambda,\theta)\bigr].
$$

The lower edge increases with $\theta$ and the upper edge decreases. Their meeting characterizes the supremal common rotation radius for the meridional mounting. In computing distances to the switching curve, signs and the order of the horizontal coordinates may be folded to the nominal wedge. This can only increase the dot product with the fixed nominal axis.

The exact replay gives a robust radius of $0.95340^\circ$ at $\tan\phi=0.40161854$. It divides the two caps' latitude-sine ranges into rational intervals and bounds the dot product with the switching curve on each interval. At radius $0.95341^\circ$, two switching points with latitude sines $0.00420745$ and $0.11033481$ give an upper bound. The first is within the first cap throughout its lower nominal-slope interval. The second is within the second cap throughout its upper nominal-slope interval. Those intervals cover all nominal slopes that give the intended strict depth choices at zero rotation. Thus the optimal radius is strictly between the two certified values.

## Allowing the nominal meridian to change

Keep the angle $\lambda$ between the two registered axes and allow any nominal common orientation. The supremum of robust common rotation angles is then exactly $r=\lambda/2$, between $3.32005^\circ$ and $3.32006^\circ$. Every pair of axis caps with radius $r$ contains the geodesic midpoint of the two nominal axes. At that point the two strict depth choices would require opposite signs of the same switching score. This gives the upper bound.

For a construction set $v=x-y$ on the unit axis sphere in the wedge $x>y>0$, $z>0$. The normalized switching score $F=(ad-b)/s$ is the restriction of the Cartesian polynomial

$$
F(z,v)=\frac{1-3z^2-3v^2}{2}-zv
+\frac{s}{4}(1-6z^2+2v^2+9z^4+6z^2v^2+v^4).
$$

Choose the switching point $p$ with $z=1/3$ and $v$ the unique root in $(0.37,0.38)$. Its other horizontal coordinate is determined by $x+y=\sqrt{2(1-z^2)-v^2}$. Let $g=\nabla F(p)-p(p\cdot\nabla F(p))$, and let $n=g/\|g\|$. Take the nominal axes to be

$$
p_\pm=\cos r\,p\pm\sin r\,n .
$$

They have separation $\lambda$, and a common spatial rotation sends the original ordered pair of axes to them. The rational replay checks $\|g\|>1$, $|p\cdot\nabla F(p)|<3$, $\|D^2F\|<8$ throughout the relevant caps and their chords to $p$, and $\cot r>16$. The gradient bound uses the unit horizontal tangent to the sphere, on which $v$ changes at rate of magnitude at least one. Both caps stay in the same sign and order wedge because each of their points is within chord distance $2\sin r<1/8$ of $p$.

For a point $q$ in the cap about $p_\pm$ of radius $\theta\le r$, put $h=q-p$. The cap inequality gives

$$
\pm n\cdot h\ge
\frac{\cos\theta-\cos r}{\sin r}+\frac{\cot r}{2}\|h\|^2 .
$$

Taylor's theorem and $p\cdot h=-\|h\|^2/2$ bound the signed score below by

$$
\pm F(q)\ge
\|g\|\frac{\cos\theta-\cos r}{\sin r}
+\frac{\|g\|\cot r-|p\cdot\nabla F(p)|-8}{2}\|h\|^2 .
$$

The quadratic coefficient is positive. At $\theta=r$, the two caps touch the switching curve only at $p$. Every $\theta<r$ therefore preserves the desired strict choices, with the two-leg axis at $p_+$ and the three-leg axis at $p_-$. At $\theta=3^\circ$, the normalized score margin exceeds $0.0053$ on both caps.

## Deciding the gate count from one noisy report

`ARGUED / CERT` For these nominal axes and a common rotation of at most $3^\circ$, two contrasts of a single calibrated five-mean report determine whether two or three gates give the shorter clock. A sufficient absolute error bound is $e\le 0.00012$ on each signed trace. This applies whenever the original five-mean calibration is exact, including the common cutoff at positive zero 79 for the eight hidden pairs.

Use the E/G coordinates $(x,y,z)$ for the mounted unit axis of one spinor and write its imaginary part as $\sqrt{s}(x,y,z)$, with $s=317/405317$ and $w=\sqrt{1-s}$. For that spinor the ideal eight Haar half-differences are $2w\sqrt{s}M(x,y,z)^{\mathsf T}$. Two signed traces, each with error at most $e$, give a half-difference with error at most $e$. The signed class normalization and convex row weights preserve this bound. Thus the report is $W(2w\sqrt{s}M(x,y,z)^{\mathsf T}+\xi)$ with $\|\xi\|_\infty\le e$.

The following two column vectors specify the contrasts in Haar coordinates. For $d_z$, distribute the four masses $(5457725,0,203162,3503042)/9163929$ equally within their respective Haar pairs. For $d_v$, the eight numerators in Haar row order are

$$
\begin{aligned}
(&0,-105312088773550000,-12549443688470389,-26870185811519161,\\
 &7813299977719672,-57009009430328,136975427305250206,0)
\end{aligned}
$$

with common denominator $188830482474849489$. Direct multiplication gives $A^{\mathsf T}d_z=A^{\mathsf T}d_v=0$, $M^{\mathsf T}d_z=(0,0,1)^{\mathsf T}$ and $M^{\mathsf T}d_v=(1,-1,0)^{\mathsf T}$. For either vector $d$, solving $W^{\mathsf T}\ell=d$ gives the coefficients $\ell$ to apply to the five means. The contrast gains from the Haar error cube are $1$ and $289577454565939756/188830482474849489<1.534$.

Both gains are minimal for their respective exact linear contrasts. The third column of $M$ is all ones, so an axial contrast has weights summing to one. For the horizontal contrast put $C=[M\ A]^{\mathsf T}$. Solve $(C^{\mathsf T}g)_i=\operatorname{sgn}(d_{v,i})$ on the six nonzero entries of $d_v$. The other two entries of $C^{\mathsf T}g$ are $-70809433462010371/188830482474849489$ and $152845213504649489/188830482474849489$. Hence $\|C^{\mathsf T}g\|_\infty\le1$, and for every exact horizontal contrast $d$, the common value $g^{\mathsf T}Cd=g^{\mathsf T}Cd_v=\|d_v\|_1$ is a lower bound on $\|d\|_1$.

At the tangent point $p$, substitution of $z=1/3$ and $0.37<v<0.38$ gives $1.36<|F_z|<1.39$ and $1.44<|F_v|<1.48$. The squared norm of the spherical gradient there is

$$
F_z^2+2F_v^2-(zF_z+vF_v)^2
>1.36^2+2(1.44)^2-(1.39/3+0.38\cdot1.48)^2>2.2^2.
$$

The cap estimate therefore gives $|F|>2.2\cdot0.0053=0.01166$ at $3^\circ$. Divide the measured contrasts by $2w\sqrt{s}$ to estimate $z$ and $v=x-y$. The errors are bounded by $\delta$ and $1.534\delta$, where $\delta=e/(2w\sqrt{s})<0.00215$. The chord bound $1/8$ gives shifts from $p$ of at most $1/8$ in $z$ and $\sqrt{2}/8$ in $v$. After adding the measurement errors, the true and estimated coordinates lie in $0.20<z<0.47$, $0.18<v<0.57$. On this rectangle the polynomial gives $|F_z|\le 2$ and $|F_v|\le 11/5$ by bounding the absolute monomial contributions of the derivatives. The score error is below

$$
\bigl(2+(11/5)\cdot1.534\bigr)0.00215=0.01155582<0.01166.
$$

The sign of the score evaluated at the measured contrasts gives the strict minimum. Since $F=(ad-b)/s$, a positive score selects three gates and a negative score selects two.

For the two designated caps, one linear contrast gives a larger sufficient tolerance. Use $a=(1,-1,1)^{\mathsf T}$ and measure $a^{\mathsf T}(x,y,z)^{\mathsf T}=z+v$. Solve $Cd=(1,-1,1,0,0,0)^{\mathsf T}$ with $d_3=d_8=0$, numbering the eight Haar rows from one. The other six columns form an invertible matrix, and the solution has $\|d\|_1=67303943035317958/42564061274108979<1.582$.

Write $c_\pm=a\cdot p_\pm$ and $\theta=3^\circ$. The largest value of $z+v$ in the three-gate cap is $c_+\cos\theta+\sqrt{3-c_+^2}\sin\theta$. The smallest value in the two-gate cap is $c_-\cos\theta-\sqrt{3-c_-^2}\sin\theta$. Both nominal dot products are positive and $c_+<\sqrt{3}\cos\theta$. The extrema occur on the cap boundaries in the planes spanned by $a$ and the nominal axes.

For a rational enclosure, the defining equation at $p$ brackets $v$ in $(0.37332341,0.37332343)$. The derivative formulas give bounds for the projection of the tangent normal onto $a$ through

$$
a\cdot n=\frac{F_z+2F_v-(z+v)(zF_z+vF_v)}{\sqrt{F_z^2+2F_v^2-(zF_z+vF_v)^2}},
\qquad c_\pm=(z+v)\cos r\pm(a\cdot n)\sin r .
$$

Substitution with outward rational bounds bounds the three-gate cap above by $0.6979$ and the two-gate cap below by $0.7154$. At $e\le0.00030$ the normalized error is $e\|d\|_1/(2w\sqrt{s})<0.0085$. Thus a measured value below $0.70665$ selects three gates, and a value above $0.70665$ selects two throughout the two caps.

## The first error radius at which the reports coincide

`ARGUED / CERT` Let $K_+,K_-$ be the designated $3^\circ$ caps about $p_+,p_-$. The sharp per-trace error radius for ambiguity of a single five-mean report lies in $(0.00032779,0.00032782)$. Equip the axis differences with the quotient norm

$$
\rho(h)=\min_b\|Mh+Ab\|_\infty .
$$

The six columns of $[M\ A]$ are independent, so this is a norm. For any pair of axes, equality of the reports occurs when the difference of the two error vectors cancels the signal difference modulo the kernel of $W$. Every vector in $[-2e,2e]^8$ occurs as such a difference. The first collision radius is therefore

$$
e_* = w\sqrt{s}\min_{q_+\in K_+,\,q_-\in K_-}\rho(q_--q_+).
$$

For the lower bound, support a contrast $d$ on rows $(2,3,5,6,7)$ in one-based numbering. Fix $d_7=7885029/10^7$ and solve $A^{\mathsf T}d=0$ and $-d_2-d_3+d_5-d_6+d_7=1$. The solution has the indicated signs $(-,-,+,-,+)$ and $\|d\|_1=1$. Set $a=M^{\mathsf T}d$ and $c_\pm=a\cdot p_\pm$. The gap between the minimum and maximum in this direction is

$$
G=(c_--c_+)\cos(3^\circ)
-\bigl(\sqrt{\|a\|^2-c_-^2}+\sqrt{\|a\|^2-c_+^2}\bigr)\sin(3^\circ).
$$

The projection extrema lie on the cap boundaries as in the preceding calculation. The replay encloses $w\sqrt{s}G$ from below by $0.00032779$. For the upper bound take the stereographic coordinates $(618096081221,344254339166)/10^{12}$ and $(621965902290,335743087588)/10^{12}$ in the order $K_+,K_-$. The inverse map is $(u,v)\mapsto(2u,2v,1-u^2-v^2)/(1+u^2+v^2)$. Direct rational bounds put each axis inside its cap. For this pair use the kernel shift $b=(365360758,-7169572380,-657119806)/10^{17}$. Then $w\sqrt{s}\|M(q_--q_+)+Ab\|_\infty<0.00032782$, and the two errors can be chosen as opposite halves of the shifted signal difference.

The minimization has the same value over the convex hulls of the two caps. Each hull is the unit ball truncated by its cap plane. Norm duality gives a direction $a=M^{\mathsf T}d$ with $A^{\mathsf T}d=0$ and $\|d\|_1\le1$ supporting a minimizing difference of the convex hulls. Its gap is at least $G>0.01$ since the displayed contrast has the same extrema on the hulls. Each row of $M$ has norm below two, so $\|a\|\le2$. A direction parallel to either cap center has gap at most $2(\cos 3^\circ-\cos(\lambda-3^\circ))$, which is below $2(1-\cos 4^\circ)<0.01$ since $\lambda<7^\circ$. In any nonparallel direction, an extremum on a truncated unit ball has norm one. A point of norm strictly below one can move within the cap plane to improve the linear functional. Thus both supporting points in a minimizing convex pair belong to the original spherical caps.

The five-row contrast family gives an exact specification of the sharp radius. Let $d(t)$ solve the same constraints on $I=(2,3,5,6,7)$ with $d_7=t$, and let $G(t)$ be the gap above for $a(t)=M^{\mathsf T}d(t)$. There is a unique root $t_*$ of $G'(t)=0$ in $(0.7885029,0.7885030)$. The signs of the derivatives at the endpoints follow from the two explicit cap extremizers. Strict concavity on this interval follows because the projected vectors $a(t)$ and $a'(t)$ in the plane perpendicular to $p_+$ are linearly independent. The norm of this affine projection has strictly positive second derivative. The other projected norm is convex, and both norms enter $G$ with a negative coefficient.

At $t_*$ let $h$ be the difference of the two extremizing axes and $\sigma=(-1,-1,1,-1,1)^{\mathsf T}$. Then $G'(t_*)=d'(t_*)^{\mathsf T}Mh=0$. On the five selected rows, $d'_I$ spans the left nullspace of the rank-four matrix $[A_I\ \sigma]$. Hence there is a kernel shift with $(Mh+Ab)_I=\sigma G(t_*)$. The scalar on the right follows by pairing with the unit-gain contrast $d(t_*)$. Solving for $b$ on rows $(2,3,5)$ and enclosing it throughout the root interval gives $|(Mh+Ab)_j|<G(t_*)$ on each of the remaining three rows outside $I$. This constructs a matching collision at the lower bound and proves $e_*=w\sqrt{s}\,G(t_*)$.

## Optimizing the readout over common mountings

`ARGUED / CERT` At a common rotation radius of $3^\circ$, varying the nominal mounting raises the guaranteed single-report error tolerance to $0.00044702$ per trace. The optimum among mountings with opposite gate counts on the two caps is below $0.000456415$.

Let $r=\lambda/2$ and $\theta=3^\circ$. For any nominal pair separated by $2r$, the nearest axes of its two caps lie on the geodesic between the centers. Their difference has Euclidean length $2\sin(r-\theta)$. By duality of the quotient norm,

$$
e_*\le 2w\sqrt{s}\sin(r-\theta)
\max_{A^{\mathsf T}d=0,\;\|d\|_1\le1}\|M^{\mathsf T}d\|_2 .
$$

Each vertex of the dual polytope is supported on at most four rows. Within a fixed sign orthant, a vertex on the unit $\ell^1$ sphere solves the three kernel equations and one normalization equation. If its support had more than four rows, it would admit a nonzero direction preserving the four equations and the signs. The replay checks that each of the 70 four-row restrictions has a one-dimensional kernel of full support, which also excludes dependencies on smaller supports. Normalizing one generator of each restricted kernel by its $\ell^1$ norm and taking both signs enumerates the vertices. The squared maximum in the display is

$$
\frac{282914853139728672489528078123369245}
     {132466340818484753141553738722727696}.
$$

The maximizing supports are $(1,3,5,6)$ and $(2,4,5,6)$. On the second support choose the sign giving the physical direction

$$
a=\left(-\frac{167215775596771825}{181979628542925618},
         \frac{196479133465933507}{363959257085851236},1\right).
$$

For a feasible mounting, let $p$ be the positive ordered switching point with $z=37/200$ and $0.48887144<x-y<0.48887146$. Write $P(x,y,z)=(y,x,z)$. Before applying $P$, take the unit direction $n$ along the orthogonal projection of $-P a$ onto the tangent plane at $p$. The nominal pair is $P(\cos r\,p\pm\sin r\,n)$. Its separation is $2r$, so a common spatial rotation of the registered pair realizes the mounting. The coordinate swap preserves the gate-count score after folding to the ordered wedge.

The direction $n$ makes an angle $\beta$ with the unit spherical gradient of $F$ at $p$. Write $\Gamma$ for the gradient norm and $R=|p\cdot\nabla F(p)|$. By the chord bound, both caps before swapping lie in the same positive ordered wedge as $p$. For an axis $p+h$ in the cap centered at $\cos r\,p\pm\sin r\,n$, its cap inequality gives

$$
\pm n\cdot h\ge
\frac{\cos\theta-\cos r}{\sin r}+\frac{\cot r}{2}\|h\|^2.
$$

The spherical component of the gradient perpendicular to $n$ has length $\Gamma\sin\beta$. On the unit sphere $p\cdot h=-\|h\|^2/2$. The Cartesian Hessian bound of 8 therefore gives

$$
\pm F(p+h)\ge
C+B\|h\|^2-\Gamma\sin\beta\,\|h\|,\qquad
C=\Gamma\cos\beta\,\frac{\cos\theta-\cos r}{\sin r},
\quad B=\frac{\Gamma\cos\beta\cot r-R-8}{2}.
$$

Rational interval bounds verify $B,C>0$ and $4BC>\Gamma^2\sin^2\beta$. The caps thus have strictly opposite gate counts even with the tilt. The same replay evaluates the extrema of the unit-gain contrast on the two swapped caps and bounds their gap times $w\sqrt{s}$ below by $0.00044702$. The gradient-normal mounting at $z=49/100$ with the same swap and contrast certifies $0.00043828$.

The gate-count requirement excludes a neighborhood of every maximizing contrast direction. Take $n=a/\|a\|$ and use an orthonormal basis $(u,v)$ of $n^\perp$, with $u$ along $(a_y,-a_x,0)$ and $v=n\times u$. The midpoints

$$
p(t)=\frac{1-t^2}{1+t^2}u+\frac{2t}{1+t^2}v,\qquad -1\le t\le1
$$

cover half the great circle. Negating the midpoint negates both axes and exchanges the caps, which preserves the folded score. The other maximizing direction is covered by reflection in $x$ and reversal of $n$.

For each cap, use its center $c_\pm=\cos r\,p\pm\sin r\,n$ and the four witnesses at angle $2.99^\circ$ from that center in directions $\pm(\cos r\,n\mp\sin r\,p)$ and $\pm(p\times n)$. The rational replay covers the parameter interval by 28 subintervals. On each one, some witness in each cap has score greater than $1/25$, or some witness in each cap has score less than $-1/25$, using the same side in both caps. Here the score is evaluated at $(|z|,||x|-|y||)$. Thus every midpoint in these directions fails the opposite gate-count requirement.

The folded score is $7$-Lipschitz on the unit ball. On each sign and order region its squared gradient is bounded by $(4+15s)^2+2(4+5s)^2<49$, and the score agrees across the region boundaries. A rotation aligning the maximizing direction with a direction at chord distance at most $1/200$ moves each witness by at most $1/200$. Since $7/200<1/25$, both caps still admit the same strict sign.

For any eligible mounting, the axial difference direction is therefore at chord distance greater than $1/200$ from all four signed maximizing directions. Their contributions to the dual norm are bounded by the maximal Euclidean norm times $1-1/80000$. The exact enumeration verifies the same upper bound for the Euclidean norm of every other vertex. Inserting this factor into the geodesic bound gives the eligible upper bound $0.000456415$.

## The rotations that preserve the fixed report error

`ARGUED / CERT` The quotient norm $\rho$ has precisely two proper rotational symmetries on the axis space. They are the identity and the half-turn $(x,y,z)\mapsto(x,-y,-z)$ about the $x$ axis. Both preserve the folded gate-count score. Neither sends a registered axis of zero latitude to one of nonzero latitude.

The dual unit ball of $\rho$ is the image of the contrast polytope under $d\mapsto M^{\mathsf T}d$. Its four longest points form the unequal-sided rectangle with diagonally opposite vertices $\pm a$ and $\pm(-a_x,a_y,a_z)$. Consequently an orthogonal symmetry preserves each of the three lines along $e_x$, $b=(0,a_y,a_z)$ and $c=(0,-a_z,a_y)$. These are the three eigenspaces of the second-moment matrix of the four points, with distinct eigenvalues $4a_x^2$, $4\|b\|^2$ and $0$.

Central inversion preserves every norm. Reflecting $x$ exchanges the two Haar rows of each pair. This permutation sends $M$ to its reflected version and sends the columns of $A$ to themselves with signs $(+,-,-)$. It preserves the error cube and the kernel, hence also $\rho$. Among the eight sign choices on the three lines, it remains to test the reflection $J$ that reverses $c$ and fixes $e_x,b$. Exact evaluation over the dual vertices gives $\rho(e_z)=1$ and $\rho(Je_z)>117/100$. The other three excluded choices differ from $J$ by the confirmed symmetries. Thus a common spatial rotation preserves the fixed report's quotient error metric exactly only in the two proper cases stated above.

Any other proper rotation $U$ has some direction $h$ with $\rho(Uh)>\rho(h)$. If all directions were nonexpanding, $U$ would send the $\rho$ unit ball into itself. The volumes agree because $\det U=1$, and inclusion of full-dimensional compact convex bodies of equal volume implies equality. As an example, the rotation through $\lambda$ about $x$ sends $e_y$ to latitude $\lambda$ and sends $e_z$ to $(0,-\sin\lambda,\cos\lambda)$. The dual point $(0,-218309/296412,1)$ gives an axial error gain greater than $1.0784$ for that rotation.

The full readout is covariant when the detector rows are rotated with the axis. For the rotated rows $M_U=MU^{\mathsf T}$ we have $WM_U Uq=WMq$ and $\min_b\|M_U Uh+Ab\|_\infty=\rho(h)$. This identifies the complete ideal signal and its error set in the co-rotating measurement.

The nontrivial symmetry of the fixed report is native. The chronological addresses $1,33$ give the quaternion action $(w,x,y,z)\mapsto(w,x,-y,-z)$, with each step fixing the real unit. Conjugating all 64 native gates by this half-turn flips the two transverse sign bits of each quaternion factor. In the prime address it toggles divisibility by $3,5,11,13$. This permutation preserves gate products and their overlap clocks.

The original and complementary $z$-half-turn reports, with independent errors at the same per-trace bound, have joint quotient norm $\max(\rho(h),\rho(R_z h))$, where $R_z=\operatorname{diag}(-1,-1,1)$. Their dual unit ball is the convex hull of the two single-view dual balls. Its eight longest points are all independent coordinate sign choices of $a$. Their second-moment matrix has three distinct coordinate eigenspaces because $a_x^2,a_y^2,a_z^2$ differ. Every coordinate sign choice preserves the joint norm, since it is generated by $x$ reflection, central inversion and the exchange of the two reports by $R_z$. Consequently the proper rotations are the identity and the three coordinate half-turns, realized by the native words $(1,33)$, $(1,65)$ and $(1,14)$. They all preserve absolute latitude.

## Six native views and the full rotational symmetry

`ARGUED / CERT` Six independent native preparation views of the calibrated E/G report recover the twelve proper signed cyclic rotations as exact symmetries of the joint error metric. Six is the least number of native views attaining this group.

Let $C(x,y,z)=(y,z,x)$ and $H=R_z$. Native address $1$ realizes $C$, while the chronological word $(1,14)$ realizes $H$. The six rotated preparations use $C^k$ and $HC^k$ for $k=0,1,2$. Each word fixes the scalar part and commutes with quaternion conjugation. In the physical preparation model, a five-mean calibration $WV=WM$ gives $WVU=WMU$ for each preparation rotation $U$. Thus the same exact five-mean calibration suffices for these six views, including cutoff 79 for the eight hidden pairs. With separate errors bounded by the same per-trace value, the joint quotient norm is

$$
\rho_6(h)=\max_{0\le k\le2}\max\{\rho(C^k h),\rho(HC^k h)\}.
$$

The two-view norm inside each cyclic copy is invariant under all coordinate sign changes. The joint norm also admits $C$ because it cycles the three copies. On the dual unit ball, the longest points are the three cyclic permutations of $a$, each with all eight coordinate sign choices. Denote these 24 points by $\mathcal A$. For

$$
S_4=\sum_i a_i^4,\qquad S_{22}=\sum_{i<j}a_i^2a_j^2 ,
$$

their fourth moment at $x$ is

$$
\sum_{u\in\mathcal A}(u\cdot x)^4
=8(S_4-3S_{22})\sum_i x_i^4+24S_{22}\|x\|^4 .
$$

The exact contrast coordinates give $S_4-3S_{22}<-2$. Every orthogonal symmetry of the joint norm must therefore preserve $\sum_i x_i^4$. Its maxima on the unit sphere are the six signed coordinate vectors, so every symmetry is a signed coordinate permutation. All three absolute coordinates of $a$ differ, and $\mathcal A$ permits only cyclic permutations of their order. This leaves precisely the signed cyclic permutations, of which twelve preserve orientation. Conversely, all these symmetries follow from the sign changes and cycle already exhibited.

Every native preparation view is an orthogonal image of the one-view dual ball and contributes four longest points. Both factors of every native word belong to the 24 Hurwitz units, whose closure is checked in the replay. Fixing the real unit forces the factors to agree, so the spatial preparation action is quaternion conjugation by a Hurwitz unit. The replay enumerates these conjugations and gives exactly the twelve signed cyclic rotations. If a stacked norm is invariant under all twelve, its centrally symmetric dual ball contains the full signed orbit of any longest point. These points have three different nonzero absolute coordinates, so the orbit contains 24 points. To supply them requires at least six views.

The six native view classes have disjoint four-point sets of longest dual points. The native group acts transitively on the classes, with single-class stabilizer generated by the $x$ half-turn. This is the edge action on the six edges of a tetrahedron. For any panel, a native rotation preserves the panel norm exactly when it preserves its subset of classes. The longest points determine that subset, and preserving it permutes the component norms. The exact counts over all 63 nonempty panels are as follows.

| Number of distinct classes | Number of panels by native stabilizer |
| ---: | --- |
| 1 | 6 with $C_2$ |
| 2 | 12 trivial, 3 with the Klein four group |
| 3 | 12 with $C_2$, 8 with $C_3$ |
| 4 | 12 trivial, 3 with the Klein four group |
| 5 | 6 with $C_2$ |
| 6 | 1 with the full tetrahedral group |

For two classes the three opposite edge pairs have the Klein four stabilizer, and the other pairs share a vertex. For three classes the four stars and four triangles have cyclic stabilizer of order three, while the twelve paths of length three are fixed by reversal. Complementation gives the four- and five-class rows.

The three nonidentity coordinate half-turns preserve absolute latitude. Any other proper symmetry rotates by $120^\circ$ about a body diagonal. An equatorial unit axis has squared projection on this diagonal at most $2/3$. Its dot product with its rotated image is at most $-1/2+(3/2)(2/3)=1/2$, so the angular displacement is at least $60^\circ$. Since the registered separation $\lambda$ is smaller, even the full six-view native symmetry cannot take the registered equatorial axis to its nonzero-latitude partner.

## Direct meridional transport and the bisector half-turn

The direct meridional rotation through $\lambda$ has infinite order. The registered value of $\sin^2\lambda$ gives the rational number $2\cos(2\lambda)=2-4\sin^2\lambda$ strictly between one and two. If $\lambda/\pi$ were rational, this number would be the sum of a root of unity and its inverse, hence a rational algebraic integer. The strict bounds rule that out.

A finite panel of rotated copies of the calibrated report with independent errors has a dual unit ball equal to the convex hull of finitely many rotated dual polytopes. Its linear isometry group is finite since each isometry permutes the finitely many vertices, which span the space. No such panel has the direct meridional rotation as an exact error isometry. The continuous family of all rotations about the meridional rotation axis does have that symmetry by taking the supremum across the family.

With arbitrary detector orientations, two views suffice for an error isometry exchanging the two specific axes. For unit axes $q_0,q_1$ at separation $\lambda$, take the half-turn $T$ about their unit bisector $(q_0+q_1)/\|q_0+q_1\|$. Then $Tq_0=q_1$ and $T^2=I$. The two-view norm $\max\{\rho(h),\rho(Th)\}$ is invariant under $T$ because this half-turn exchanges the two copies.

The rotations preserving the fixed library of 64 gates by conjugation are exactly the proper signed coordinate permutations. A spatial rotation lifts to a quaternion automorphism fixing the real unit. If it preserves the library, it permutes the eight gates fixing that unit. Their unoriented rotation axes give the eight cube corners after taking both signs. The convex hull of the corners is a cube, so the spatial rotation permutes the coordinate axes up to signs. Conversely, any proper signed coordinate permutation takes each quaternion factor $(1,\pm1,\pm1,\pm1)/2$ to another allowed factor and hence preserves the bilateral library.

The registered pair satisfies $q_0=(x,y,0)$ and $q_1=(\cos\lambda\,x,\cos\lambda\,y,\pm\sin\lambda)$. Indeed the prescribed absolute latitude difference equals the angular separation, so their horizontal directions agree. The second axis has one more nonzero coordinate than the first. Signed coordinate permutations preserve the number of nonzero coordinates, which rules out a rotation preserving the fixed gate library and exchanging this pair, including the bisector half-turn above.

## Common phase and prefix clocks under the bisector exchange

`ARGUED / CERT` For the registered pair of preparation axes, the original and bisector-conjugate gate libraries give identical signed overlaps at every corresponding step. The smallest gate alphabet containing the original library and closed under conjugation by this half-turn has 128 gates at the registered slope $2/5$. It has 124 at one exceptional folded azimuth.

Write the equatorial and tilted axes as $p_0=(x,y,0)$ and $p_1=c p_0+\sigma e_z$, with $c=\cos\lambda$, $\sigma=\sin\lambda>0$ and $x^2+y^2=1$. The opposite sign of $\sigma$ is covered by reflecting $z$. The bisector half-turn $T=2mm^{\mathsf T}-I$ about $m=(p_0+p_1)/\|p_0+p_1\|$ sends $p_0$ to $p_1$. It lifts to the quaternion automorphism $S=\operatorname{diag}(1,T)$. If $G_{a_j}$ is the bilateral gate selected by the prime address $a_j$ at step $j$, pair it with $S G_{a_j}S^{-1}$ in the second library. From the initial preparations $q_0$ and $S q_0$, induction gives the corresponding prefix states $q_j$ and $S q_j$. At every step the signed overlaps are equal, since

$$
\langle S q_{j-1},S q_j\rangle=\langle q_{j-1},q_j\rangle .
$$

This preserves the positive-overlap guard, each logarithmic increment, every cumulative overlap clock and the phase $\exp(i\kappa\gamma C_j)$ at each shared signed zero ordinate $\gamma$. The equality holds per ordinate, so it also holds after averaging with the common RH-based phase law. The selected addresses and their order are carried over through the correspondence between the two libraries. For the five-mean calibration, replace $V,M$ by $VT^{\mathsf T},MT^{\mathsf T}$ in the second library. Acting on the rotated axis cancels $T^{\mathsf T}$, so the same visible classes, coefficients and error cube apply at every cutoff where the original report is exact. The clock comparison uses corresponding conjugate gates and corresponding endpoints in the two libraries.

### Size and coefficient field of the finite alphabet

Each native gate has left and right factors $(1+\epsilon_1 i+\epsilon_2 j+\epsilon_3 k)/2$. The two factors of a bilateral gate are unique up to simultaneous sign, and positive real parts fix that sign. The number of gates in the intersection with the conjugate library is therefore the square of the number of cube corners $\epsilon$ for which $T\epsilon$ is again a cube corner.

The bisector has $m_z^2=(1-c)/2<1/3$. Thus $|2(m\cdot\epsilon)m_z|<2$. If the last coordinate of $T\epsilon$ is a sign, the formula $2(m\cdot\epsilon)m_z-\epsilon_z$ forces it to be $-\epsilon_z$. Hence $m\cdot\epsilon=0$ and $T\epsilon=-\epsilon$. In the folded wedge $x\ge y\ge0$, perpendicularity reduces to

$$
\epsilon_x x+\epsilon_y y+\epsilon_z\tan(\lambda/2)=0.
$$

Because $x+y\ge1>\tan(\lambda/2)>0$, there are exactly two antipodal corner solutions when $x-y=\tan(\lambda/2)$. At every other folded azimuth there are zero. The intersection contains four gates in the exceptional case and zero otherwise. The original library and its conjugate therefore have a union of size 124 or 128 respectively. Conjugation by $S$ exchanges the copies, and every closed alphabet containing the original library must contain this union.

The matrix entry $T_{zz}=-c$ is irrational at the registered latitude, since $c^2=29908125/30313442$ is in lowest terms with nonsquare numerator. At slope $2/5$ the complete coefficient field of the conjugated library is

$$
\mathbb Q(c,d),\qquad d=\frac{\sigma}{\sqrt{29}}.
$$

The upper two by two block of $T$ is $(1+c)(x,y)^{\mathsf T}(x,y)-I_2$ and its upper right column is $(5d,2d)^{\mathsf T}$. These entries give the asserted field for $T$ and contain both generators. To recover $T$ from the conjugated gates, use three linearly independent cube corners $\epsilon$. For the scalar-fixing gate with both factors equal to the rotor for $\epsilon$, the vector of entries $(32,13,21)$ of the difference between its spatial matrix and its transpose is $\epsilon$. After conjugation it is $T\epsilon$. These three vectors recover $T$ by an invertible rational matrix. The three rationals $c^2,d^2,c^2d^2$ are nonsquares, so the field has degree four. Exact coefficients can be represented in the basis $1,c,d,cd$.

The six existing prime registers can be used in each chart. A seventh binary register $b$ selects the chart, for example with address $17^b a$ for an original address $a\mid30030$. At slope $2/5$ these 128 codes distinguish 128 actions, so seven binary registers are necessary and sufficient for this address selection. The zero mark still selects the six original address bits. Decode a stored chart state $(b,q)$ as $S^bq$ in the common spatial frame. Updating $q$ by the original rational matrix $G_a$ then applies $S^bG_aS^{-b}$ to the decoded state. Toggling the chart bit while keeping $q$ fixed applies the bisector exchange. Thus the chart computation reuses the rational gate updates, and explicit decoding into the common spatial frame uses the algebraic coefficients above.

### Closure under the native preparation rotations

The finite alphabet above is closed under the bisector exchange. Closure under conjugation by that exchange and all the native scalar-fixing preparation rotations requires infinitely many gates.

Let $H=R_z$ be the native axial half-turn. The axes of $T$ and $H$ make angle $\pi/2-\lambda/2$, so $TH$ rotates through $\pi-\lambda$ around the horizontal line perpendicular to $(x,y,0)$. The preceding infinite-order result for $\lambda/\pi$ gives a dense rotation circle in the closure of the powers of $TH$. Conjugating by the native coordinate cycle gives a second circle with a distinct axis. The Lie algebra generated by their two axial infinitesimal rotations contains the cross product of the axes, hence has dimension three. The closed group generated by the bisector exchange and the native rotations is therefore all of $SO(3)$.

For a finite alphabet invariant under conjugation by those generators, the closure would still act on the alphabet by conjugation. The connected group $SO(3)$ has singleton orbits in a finite set. The original scalar-fixing gates include a nonidentity rotation about a body diagonal, whose conjugates have continuously varying axes. Thus including all of this covariance forces an infinite alphabet.

## Reconstruction from a single short-leg clock

`ARGUED / CERT` Two coefficients of the scalar reset clock of a nonmeridional leg determine its starting latitude and meridional inclination up to a common meridional reflection. On a pure meridian every starting latitude gives the same clock. This is also the precise classification of the complete short-leg clock germs.

Use the regular induced metric $du^2+f(u)^2d\Omega^2$ and the [quadratic and cubic clock coefficients](appendix-g-closed-gate-errors.md#ou-actual-body-short-clock-isometries). For a unit departure $e$, let $m=e\cdot\partial_u$ and write $C(e,L)=c_2L^2+c_3L^3+O(L^4)$. Put $G=2+1/f$, $G_0=4+2\sqrt2$, and $\alpha=f'/f$. Define $A=2c_2-2$. Then

$$
A=(G^2/2-2)(1-m^2),\qquad
\frac{c_3}{A}=-\alpha\,\frac{G+1}{G+2}\,m\quad (A>0).
$$

The meridian equation gives $f'^2=1/2-2f-2f^2$, so $\alpha^2=G^2/2-4G+4$. Given $A>0$, admissible values obey $G\ge G_{\min}=\max(G_0,\sqrt{4+2A})$. The normalized cubic magnitude is

$$
B=\frac{|c_3|}{A}
=\frac{G+1}{G+2}\sqrt{\left(G^2/2-4G+4\right)
\left(1-\frac{2A}{G^2-4}\right)} .
$$

On this range each factor is positive and increasing in the interior, and at least one square-root factor vanishes at $G_{\min}$. Hence $B$ increases strictly from zero to infinity. This recovers $G$, then $|u|$ from $f(u)=1/(G-2)$ and $|m|$ from $A$. Choose $u\ge0$ as representative. For $u>0$ the sign of $c_3$ is the sign of $m$ because $\alpha<0$. At the waist reflection exchanges the two choices of sign. If $m=0$, its inclination is already fixed. Angular isometries and simultaneous meridional reflection identify these matching nonmeridional legs and preserve the exact clock. For $A=0$, the geodesic is meridional with signed speed $m=\pm1$, and its normal overlap is $\cos(\sqrt2 L)$ at every base in the regular chart.

The inversion for $G$ is stable on bounded ranges with $A\ge a>0$ and $G\le M$. With $A$ fixed, the derivative of the right side with respect to $G$ is bounded below by

$$
\frac{G_0+1}{G_0+2}\sqrt{(G_0-4)\,\frac{4aG_0}{(M^2-4)^2}}.
$$

For the square root of the product of the two increasing factors, this follows by applying the arithmetic–geometric mean inequality to its two derivative terms. For fixed $B>0$, differentiating the squared relation gives $0\le\partial_A G\le(G^2-4)/(2AG)\le M/(2a)$. The zero-magnitude boundary is given by $G_{\min}$ and obeys the same bound. Changes of both data can be compared by passing through their coordinatewise minimum and using monotonicity to stay within the bounded range. These estimates quantify the conditioning of the exact coefficient inversion.

### Two measurements at positive lengths

Take a closed rectangle of $(c_2,c_3)$ data in the interior of the nonmeridional branch with $u>0$. There the map from $(G,m)$ to the signed coefficients is analytically invertible. For $m\ne0$, strict positivity of the derivative of $B$ gives the nonzero Jacobian at fixed $A$. For $m=0$, the derivative of $A$ with respect to $G$ and the derivative of $c_3$ with respect to $m$ are both nonzero, while $\partial_m A=0$.

Let $Y_1=C(e,L)/L^2$ and $Y_2=C(e,2L)/(2L)^2$. The map from the coefficient rectangle to $(2Y_1-Y_2,(Y_2-Y_1)/L)$ has the expansion

$$
\left(c_2+O(L^2),c_3+O(L)\right)
$$

with the same orders for its first derivatives after subtracting the identity map. The analytic geodesic equation on the compact parameter rectangle gives the uniform derivative bounds. For sufficiently small fixed $L>0$ the derivative of the difference from the identity has norm below $1/2$. Integrating along straight segments in the rectangle makes this map injective with inverse Lipschitz constant at most two. Thus two actual clock values at positive lengths determine the departure data exactly on the rectangle. One continuous scalar reading cannot do so on an open two-parameter family. Its restriction to a small parameter circle has an antipodal pair of equal values by the intermediate value theorem.

For per-clock error at most $\epsilon$, the two transformed errors are at most $9\epsilon/(4L^2)$ and $5\epsilon/(4L^3)$. If a noisy pair lies outside the exact image of the rectangle, compare its distance to any closest admissible pair. The inverse Lipschitz bound gives coefficient error of order $\epsilon/L^3$. For zero-reference Poisson phase measurements, clip each mean to the response interval of its admissible delays. Those delays are uniformly comparable to $L^2$, so inversion of the phase response contributes the additional factor $1/\log(1/L)$ to the coefficient error bound. The two-length protocol uses the same reset reference throughout the leg.

### Angular turn signs along a route

Consider sufficiently short positive legs on one regular side of the waist, with equal physical speed, right joins, and nonzero angular components on every leg. The reset times are the downward jumps of the clock derivative. The quadratic and cubic coefficients at each reset recover the base and inclination of the new leg. At a join write $m_-,m_+$ for the incoming and outgoing meridional components. Their transverse unit directions have dot product

$$
-\frac{m_-m_+}{\sqrt{1-m_-^2}\sqrt{1-m_+^2}} .
$$

For a join where this value lies strictly between $-1$ and $1$, the scalar data allow exactly two transverse directions, with opposite signs of the oriented angular turn. The geodesic initial-value problem then determines the next leg. Its meridional trajectory depends on its base and inclination alone because angular rotations fixing the base act transitively on transverse departures. Thus every choice of turn signs gives the same full scalar clock. A common angular reflection simultaneously reverses all signs. Starting from a fixed first leg, the only angular motions fixing the leg pointwise are the identity and this reflection. With $r\ge1$ nondegenerate joins the $2^{r-1}$ relative sign patterns therefore give exactly the distinct routes modulo angular orthogonal motions, in the absence of further endpoint constraints. The short-clock reset times still distinguish routes with different join counts.

An explicit two-join example lies on the waist. Start at $e_z$, take a spherical arc of angle $a$ toward $e_x$, then turn right toward $e_y$ for angle $b$. At the second join choose either of the two perpendicular departures for the final angle $c$. All three angles can be arbitrarily small and positive. The corresponding normal overlaps at each elapsed fraction of every leg are equal. The two terminal scalar products with the initial direction are

$$
\cos a\cos b\cos c-\sin a\sin c,\qquad
\cos a\cos b\cos c+\sin a\sin c .
$$

The terminal directions therefore have different spherical distances from the start. All shared-zero phase records from this scalar reset clock agree pointwise in the ordinate on the two routes. The relative turn sign remains available to a directional observation.

### A calibrated directional reading at a right join

Use a local orthonormal frame with meridian $U$, incoming transverse unit direction $p$, and a chosen angular unit perpendicular $n$. With $m_-,m_+$ known, the two admissible outgoing directions have common center

$$
e_c=m_+U-\frac{m_-m_+}{\sqrt{1-m_-^2}}p
$$

and are $e_c\pm\gamma n$, where $\gamma=\sqrt{(1-m_-^2-m_+^2)/(1-m_-^2)}>0$. This follows from the unit length and right-join equations. Prepare the direction as the imaginary axis of the calibrated spinor $(w,\sqrt{s}\,e)$ in the analyzer frame, with $w^2+s=1$. For the E/G quotient norm $\rho(h)=\min_b\|Mh+Ab\|_\infty$, the sharp per-trace error threshold for distinguishing the signs is $2w\sqrt{s}\,\gamma\,\rho(n)$. The two signals differ by $4w\sqrt{s}\,\gamma WMn$, while the set of differences of two report errors is $W[-2\epsilon,2\epsilon]^8$ at radius $\epsilon$. Their error sets first touch at the displayed threshold. A unit $\ell^1$ contrast annihilating $A$ and attaining $\rho(n)$ attains this discrimination bound.

Once the first turn fixes the angular orientation reference, one polarity at each later nondegenerate join recovers the $r-1$ relative signs. This is the minimum number of binary readings because the scalar clock admits $2^{r-1}$ relative patterns. The directional error bound conditions on the scalar and frame calibration at the join.

An analyzer mounted with $n=e_z$ also admits a sharp bound under interval uncertainty in both inclinations. Let their largest possible absolute values be $M_-,M_+$, with $M_-^2+M_+^2<1$, and put $\gamma_*=\sqrt{1-M_+^2/(1-M_-^2)}$. This is the smallest transverse magnitude on the rectangle of inclination data. The existing axial contrast has unit $\ell^1$ norm and $M^{\mathsf T}d_z=e_z$, so it ignores the uncertain center. If each preparation may also rotate through at most $\delta$, its least absolute axial component with the prescribed sign is

$$
\gamma_*\cos\delta-\sqrt{1-\gamma_*^2}\sin\delta
\quad\text{for }\delta<\arcsin\gamma_* .
$$

The exact per-trace threshold is $2w\sqrt{s}$ times this quantity. The axial contrast attains it. For sharpness take the minimizing inclination pair and tilt the two preparation axes toward the equator on their shared meridian. Their horizontal projections agree and their vertical separation is twice the stated component, so $\rho(e_z)=1$ gives collision at the same error radius. When $\delta\ge\arcsin\gamma_*$, the two preparations already meet at the equator and the threshold is zero.

### Identification of the physical connection

With the metric fixed, the complete family of metric connections having the same parametrized geodesics as Levi-Civita on an oriented three-manifold is

$$
\nabla_XY=\nabla^{\rm LC}_X Y+\eta X\times Y
$$

for a smooth real function $\eta$. For the difference tensor, equality of geodesic equations gives $D(X,X)=0$ and hence alternation in the first two slots. Pairing with a third vector gives a tensor alternating in the last two slots by metric compatibility. It is therefore a three-form and equals $\eta$ times the volume form. Conversely such a correction is metric compatible and vanishes on repeated arguments.

If the connection is equivariant under the full group of angular isometries of the regular arc body, each point is fixed by an angular reflection reversing one angular tangent direction. This reverses orientation and changes the sign of the cross-product correction at that point. Equivariance forces $\eta=0$ everywhere. This gives a geometric transport condition that fixes the connection using the same physical angular symmetries as the reset clock.

The independent transport comparison on round unit quaternions illustrates the information supplied by that condition. Take $\eta$ constant, use the same round metric and follow $q(\theta)=\exp(\theta i)$ with initial pointer $j$. In left coordinates the parallel equation is $V'=-(1+\eta)i\times V$. In ambient coordinates the pointer is

$$
W_\eta(\theta)=\cos(\eta\theta)j-\sin(\eta\theta)k.
$$

All these connections have the same state path and elapsed clock data, so any common zero phase formed from those data agrees for each ordinate. At the rational mark $q=(3+4i)/5$, the squared pointer remainder $|W_\eta-j|^2$ equals $4/5$ for $\eta=-1$ and zero for $\eta=0$. Two signed pointer observations determine the whole constant $\eta$ without an a priori bound. Take the two rational marks with half-angle tangents $1/2$ and $1/3$. Their angles sum to $\pi/2$. If the first angle divided by $\pi$ were rational, its doubled cosine would be a sum of roots of unity and hence an algebraic integer. Its value $6/5$ rules this out, so the angle ratio is irrational. Agreement of the two signed pointers requires the difference of two values of $\eta$ times both angles to lie in $2\pi\mathbb Z$, which forces equality. [The round quaternion connection](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-observer-frame-transport)

On any compact interval of $\eta$ the inverse has a uniform continuity bound, by compactness and injectivity. Over the full real line, choose differences $\eta-\eta'=4n$ with integer $n$ for which $4n\theta_1$ comes arbitrarily close to $2\pi\mathbb Z$. The second mark then has the same phase distance because $\theta_1+\theta_2=\pi/2$. The pigeonhole principle on the circle gives such $n$ with unbounded magnitude, so arbitrarily close pointer pairs can come from widely separated connection parameters.

## An optimal transverse reading for the 64-gate record

`ARGUED / CERT` At the half-Clifford-weight input $q=[1:8:4:7]$, retain the two fixed-axis Hopf readings after one and two repetitions of the same unknown native gate. One additional transverse scalar at the first output suffices to recover all 64 gates. The best possible minimum separation with a unit transverse analyzer is $12/65$ in the maximum norm, so each of the three signed readings may have absolute error strictly below $6/65$. The rational analyzer $(4j+3k)/5$ attains this bound.

For $u_a=(1+a_1 i+a_2j+a_3k)/2$, write $G_{ab}(q)=u_aq\overline{u_b}$ and $h(q)=qi\bar q/\|q\|^2$. Put $F(q)=h(q)_i$ and read $D=(F(G_{ab}q),F(G_{ab}^2q))$. Each trigram has cube $-1$, so each bilateral gate has cube the identity. The two coordinates of $D$ therefore contain the entire repeated fixed-axis record. Exact enumeration gives sixteen four-gate classes. In units of $1/65$ the transverse first-output coordinates in each class are all four independent sign choices of one pair,

$$
(36,25),\quad(25,48),\quad(15,60),\quad(60,20).
$$

The smallest maximum-norm distance between different $D$ classes is $12/65$. An analyzer with absolute weights $c,s$ and $c^2+s^2=1$ has minimum same-class gap

$$
\frac{2}{65}\min\{15c,20s,|36c-25s|,|25c-48s|,|15c-60s|,|60c-20s|\}.
$$

For $(c,s)=(4/5,3/5)$ this exceeds $12/65$, so all distinct records have gap at least $12/65$. The analyzer signs are immaterial to the global minimum because every $D$ class has independent transverse signs.

To bound the global separation above, put $t=s/c$. Four native address pairs suffice. Their first two differences have maximum absolute value at most 12 after scaling by 65. The third difference in those units is $|a+bt|/\sqrt{1+t^2}$ up to overall sign.

| Slope range | Addresses | $(a,b)$ up to overall sign |
| --- | --- | --- |
| $[0,6/5]$ | $286,546$ | $(11,-23)$ |
| $[6/5,9/5]$ | $1365,1430$ | $(72,-50)$ |
| $[9/5,5]$ | $273,462$ | $(61,-23)$ |
| $[5,\infty]$ | $715,2310$ | $(50,0)$ |

For each listed pair the signed projection is monotone on the nonnegative quadrant, and its absolute value is at most 12 at the endpoints of the interval. Thus every analyzer has some pair at distance at most $12/65$. The optimizers are exactly the slopes for which all six same-class expressions in braces are at least six. In particular they form three closed slope intervals. To obtain the endpoints, for each $(a,b)$ among the four unsigned transverse pairs let $t_{a,b}^\pm$ be the two roots of $(a-bt)^2=36(1+t^2)$. The intervals are

$$
[t_{15,60}^+,t_{25,48}^-],\qquad
[t_{25,48}^+,t_{36,25}^-],\qquad
[t_{36,25}^+,t_{60,20}^-].
$$

One additional real scalar is necessary because $D$ has four-gate classes. At the error radius $6/65$ the closed cubes about a closest pair meet at their midpoint. At smaller radii they are disjoint. If the instrument reports probabilities $(1+F)/2$ and the analogous transverse probability, the sharp error radius is $3/65$. [Native bilateral gate conventions](https://books.trureturing.org/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.html#sec-ch38-18-4)

Varying the half-weight preparation increases the achievable gap. The rational ray $[100:75:-44:117]$ satisfies $100^2+75^2=(-44)^2+117^2$. With the same analyzer $(4j+3k)/5$, the 64 exact records have minimum separation $18816/78125=0.2408448$. When both choices vary, take the two circle pairs of the preparation with half-angle tangents $50/79$ and $87/100$, and the analyzer with half-angle tangent $29/97$. The exact separation is $6458259683245059/23583938091455641>0.27384$. This gives a stronger lower bound for joint optimization of preparation and analyzer.

### Exact joint optimum at half weight

Let $r_*$ be the unique root in $(1/2,1)$ of $15r^4-14r^3+2r^2+2r-1=0$. The largest minimum distance over real half-weight preparations is
$$
M=\frac{1-r_*}{\sqrt{(1+r_*^2)(1+(2r_*-1)^2)}}=0.27405470777565312\ldots.
$$
Rational half-weight rays have the same supremum, which they approach strictly from below.

At the maximizing preparation and analyzer, every signed reading may have absolute error strictly below $M/2$. The two error cubes of a closest gate pair touch at radius $M/2$.

Let $R=R(q)$ be the rotation induced by quaternion conjugation. Half weight is equivalent to $R_{11}=0$, and the orientation fixes the matrix from its first row and column:
$$
R=\begin{pmatrix}0&a&b\\ c&-db&da\\ d&cb&-ca\end{pmatrix},\qquad
a^2+b^2=c^2+d^2=1.
$$
Left and right multiplication by proper signed permutations of the two transverse axes can arrange $0\le a\le b$ and $0\le c\le d$. These matrices conjugate the eight trigram rotations among themselves. Both fixed-axis readings therefore change only by the same possible sign and a reindexing of the gates. The transverse analyzer transforms by the corresponding signed permutation. For the sign symmetries of the analyzer itself, enumerate the signed entry indices of
$$
(LRN^{\mathsf T})_{11},\quad (L^2R(N^{\mathsf T})^2)_{11},\quad (LRN^{\mathsf T})_{21},\quad (LRN^{\mathsf T})_{31}
$$
over the eight choices each of $L$ and $N$. Either of the two transverse indices can change sign independently with the resulting list unchanged as a set. In the rest of the computation the transverse weights $(w,v)$ are nonnegative.

Represent each of $(a,b),(c,d),(w,v)$ by $((1-t^2)/(1+t^2),2t/(1+t^2))$. The first two tangents are at least $\sqrt{2}-1>2/5$. An integer interval computation covers the parameter box $[\lfloor 2^{48}\cdot 2/5\rfloor/2^{48},1]^2\times[0,1]$. In 561 final boxes there is a gate pair with all three reading differences in $[-\lambda,\lambda]$, where $\lambda=2740547077756/10^{13}<M$. The other seven final boxes lie in the chart with endpoints $(0.734,0.736)$, $(0.539,0.541)$ and $(0.298,0.300)$, each rounded down to multiples of $2^{-48}$. To reproduce the cover, evaluate the decreasing cosine and increasing sine at interval endpoints, round outward to multiples of $2^{-48}$, and propagate sums and products by endpoint bounds. Cancel identical terms in differences before enclosing them. Bisect the longest edge if the box has neither a certifying pair nor containment in the chart.

Inside the chart, put $A=(d-c)b$ and $B=cb-da$. Among the signed entry differences are the following four triples, where the last coordinate already includes the analyzer weights.
$$
\begin{array}{ccc}
-A & (d-c)a & (cb-a)w+(a-db)v\\
B & B & (ca-a)w+(db-b)v\\
0 & 0 & 2acw\\
0 & 0 & 2adv
\end{array}
$$
The same interval arithmetic checks $B>0$, $0<a<b$, $d/2<c<d$, and that the first two transverse differences have absolute value below $\lambda$. Also $\min(2acw,2adv)\le 2acd$, since otherwise $w>d$ and $v>c$ would violate the unit norm. Thus any preparation reaching a gap of at least $M$ has all of $A,B,H=2acd$ at least $M$.

Write $p=a/b$ and $r=c/d$. At $p_*=2r_*-1$, the three bounds $A,B,H$ coincide with $M$. Indeed $A=B$ gives $p=2r-1$ and $A=H$ then gives $(1-r)\sqrt{1+r^2}=2r(2r-1)$. The left hand side strictly decreases and the right hand side strictly increases on $(1/2,1)$. Squaring gives the quartic with no change of signs. If $r<r_*$, then $H\ge M$ forces $p>p_*$ because $H=2a r/(1+r^2)$ increases in both $p$ and $r$. This gives $B=(r-p)/\sqrt{(1+p^2)(1+r^2)}<M$, since $B$ increases in $r$ and decreases in $p$. For $r\ge r_*$ put $K=(1-r)/\sqrt{1+r^2}$ and $J=2r/(1+r^2)$. Since $A=Kb$ and $H=Ja$, their minimum is at most $(K^{-2}+J^{-2})^{-1/2}$. This equals $M$ at $r_*$ and decreases strictly for $1/2\le r<1$. The derivative of its inverse square is $2(1+r)/(1-r)^3+(r-r^{-3})/2>0$. At equality $p=p_*$ and the last two triples force $(w,v)=(d,c)$.

To check attainment at these parameters, the signed-entry list reduces the comparisons to 246 gate pairs after identifying identical distance expressions. Each reading difference there has the form $u(r_*)+v(r_*)b$, with $u,v$ rational functions and $b^2=1/(1+(2r_*-1)^2)$. Use $d=(1-r_*)/(2r_*(2r_*-1))$ and $c=r_*d$ to express the coefficients. For each pair, at least one of the three absolute differences is at least $M=b(d-c)$. This finite test reduces the coefficient polynomials modulo the quartic. It checks signs at the root enclosed between $65648585411703461650965101619/10^{29}$ and its successor with the same denominator. A nonzero remainder has its sign certified by interval evaluation. When the signs of $u$ and $v$ differ in a comparison, compare $u^2$ and $v^2b^2$. Together with the four witness pairs, this proves the exact maximum.

Every rational quaternion has a rational rotation matrix, so its reduced ratio $r=c/d$ is rational. The rational root test excludes any rational root of the quartic in $(1/2,1)$. For approximation, rationals $x,y$ can approach the two preparation half-angle tangents independently. The ray $[x-y:1+xy:1-xy:x+y]$ stays at half weight and gives the required rotation at these tangents. Rational half-angle tangents for the analyzer also give rational readings on rational inputs. For example, $(x,y,z)=(73486000065575,53974726557819,29891446779026)/10^{14}$ gives a gap strictly larger than $\lambda$ by direct rational evaluation.

## Signed readouts from the jump at prime 2 {#ou-prime-two-window-signed-readout}

`MODEL / ARGUED` Use the frozen classical RH input and the full centered Poisson mean $F_\eta$ at width $\eta=1/2$, counting both signs of the zero ordinates with analytic multiplicity. Put $c=\log 2$, $h=1/64$ and $r=h/2$. The slope jump at prime 2 is $J=(\eta/Z)\log 2/\sqrt2$, where $Z$ is the full spectral normalization. The probe reads the unknown coordinate of a normalized quaternion amplitude using two settings with fixed signed shifts $\pm r$. All readings in a group share an unrecorded offset $|u|\le r$ and an unknown positive gain $g\ge g_{\min}>0$. Each set of four samples may have its own common additive baseline. [Frozen RH input and distributional explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

Define

$$
Q_hF(s)=F(s-h)-2\cosh(\eta h)F(s)+F(s+h),\qquad
H(v)=Q_hF_\eta(c-h+v)-Q_hF_\eta(c+h+v).
$$

The middle sample cancels, so $H$ takes four values. It annihilates constants and both homogeneous terms $e^{\pm\eta s}$. With three distinct positions, a linear combination annihilating all three modes must be zero. Multiplying the columns by their corresponding $e^{\eta s}$ gives a Vandermonde matrix for polynomials of degree at most two.

For $|v|\le h$, the two windows lie inside $[c-3h,c+3h]\subset(0,\log3)$ and contain only the prime-power position $\log2$. Use the explicit-formula weight $W_h(x)=\sinh(\eta(h-|x|))/\eta$ supported on $[-h,h]$. For $v>0$ the left prime term is $JW_h(h-v)$ and the right term is zero. For $v<0$ the right prime term is $JW_h(h+v)$ and the left term is zero. It follows that

$$
H(v)=J\,\frac{\sinh(\eta v)}{\eta}+R(v),\qquad
R(v)=\frac{\eta}{Z}\int_{-h}^{h}W_h(x)[B(c+h+v+x)-B(c-h+v+x)]\,dx,
$$

where $B(s)=2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})$. Throughout the interval, $0<s<1$ and $e^{-2s}\le e^{6h}/4<3/10$. Differentiate the series $\sum_{k\ge0}e^{-(2k+1/2)s}$ twice and sum the geometric bound $\sum_{k\ge0}(2k+1/2)^2(3/10)^k$ to get $|B''|<8$. Therefore

$$
|R'(v)|\le\frac{\eta}{Z}\,(2h)\,8\int W_h
=\frac{32h(\cosh(\eta h)-1)}{Z\eta}<\frac{J}{1000}.
$$

The last inequality follows from $\log 2/\sqrt2>2/5$ and $\cosh t-1\le t^2/[2(1-t^2)]$. Thus $H$ increases strictly, $D(u,d)=H(u+d)-H(u-d)$ has the sign of $d$, and $|D(u,d)|\ge2J(1-1/1000)|d|$. Each difference uses eight means. A sample error of at most $\epsilon$ gives an absolute difference error of at most $K\epsilon$, where $K=4+8\cosh(\eta h)<13$.

### A controlled probe for a Hopf coordinate

For a unit imaginary analyzer $n$, let $A_nq=-nqi$ on the real quaternion space of unit inputs $q$. This is a symmetric involution. Left multiplication by $n$ and right multiplication by $i$ are orthogonal, commute and each square to $-I$. The expectation of $A_n$ in the normalized quaternion amplitude is
$$
y=\langle q,A_nq\rangle=\langle n,qi\bar q\rangle .
$$
Use the complexification of this four-dimensional space as the state register and sample the signed ordinate $\Gamma$ independently of the prepared state. In a Hadamard test, one branch of the ancilla superposition applies $e^{i\Gamma s}e^{\pm i\Gamma r A_n}$ and the other applies the identity, so the scalar phase acts relative to the ancilla reference branch. The mean of the ancilla's $X$ observation is the real part of the state expectation of that unitary. Since $A_n^2=I$, the two means averaged over the ordinates are
$$
F_\pm(s)=\frac{1\pm y}{2}\,F_\eta(s+r)+\frac{1\mp y}{2}\,F_\eta(s-r).
$$
The two shifts are fixed by the two eigenvalues of $A_n$. The measurement couples to the state without a prior value for its unknown Hopf coordinate.

Apply the four-point contrast to each mean with the same unknown offset $|u|\le r$. Subtraction gives exactly $yD(u,r)$. A reference in the $+1$ eigenspace gives $D(u,r)$ with the same apparatus and offset. Dividing cancels the common gain, the common offset dependence and the entire smooth contribution to the ratio. In a bilateral native word acting by $Gq=Uq\bar V$, both controlled exponentials transport by the same conjugation. In the input register, the conjugated analyzer is
$$
G^{-1}A_nG(q)=-(\bar U nU)\,q\,(\bar V iV).
$$
It is again a symmetric involution, so the formula applies to either output click and to the transverse analyzer.

At a right join in the calibrated tangent frame, let $T$ and $e$ be the incoming and outgoing unit tangents. If $Q$ is the incoming spinor with $Qi\bar Q=T$, the unit rotor $V=(1-eT)/\sqrt2$ gives the outgoing spinor $VQ$. Indeed $VT=eV$ follows from $T^2=e^2=-1$, and $eT$ is unit imaginary since the turn is right. Its Hopf vector is exactly $e$. This prescription transports under proper rotations by the spin action. It uses a preparation coupled to the actual turn plane. For the calibrated angular normal $n$, the two departures give $y=\pm\gamma$. If clock inversion guarantees $\gamma\ge\gamma_*>0$, the sign is determined by the eight samples whenever $K\epsilon<2g_{\min}J(1-1/1000)r\gamma_*$. An angular reflection sends the oriented normal to the negative of its reflected vector, so it reverses every sign at once. Fixing the first turn as the orientation reference gives all later relative turn signs.

### One reference difference for the 64-gate record

Use the same gain and offset for the three observed coordinates and the reference. In each four-sample set the additive baseline cancels, and the error in every eight-sample difference is at most $K\epsilon$. The ideal reference after amplification is $a=gD(u,r)\ge 2g_{\min}Jr(1-1/1000)$. The ratio differs from $y$ by at most $2K\epsilon/(a-K\epsilon)$ when the denominator is positive. For $\epsilon\le g_{\min}Jr/128$, this is below $1/8$. The rational preparation of the preceding section gives all 64 records a minimum maximum-norm separation greater than $1/4$, so nearest-record decoding is unique.

The measured positive reference difference itself gives a criterion. At a value of at least $16K\epsilon$ with $\epsilon>0$, the ratio error is at most $1/8$. Uniform recovery at fixed positive absolute error needs some gain control, since sufficiently small gain sends the raw readings of any two gates into intersecting error cubes.

With a common finite spectral cutoff the same exact ratio identity holds before detector error. Under full normalization the reference changes by at most $K\tau_T$, where $\tau_T$ is the omitted spectral mass. For $T\ge10000$, the positive-ordinate bound gives $\tau_T\le (\eta/Z)2L_{10000}< (\eta/Z)0.000266610$. Since $\log2/\sqrt2>7/15$, we obtain $K\tau_T<Jr(1-1/1000)$. The resulting reference is above $Jr(1-1/1000)$, and the ratio error is below $1/8$ at $\epsilon\le g_{\min}Jr/256$. Dividing the truncated spectrum by its remaining mass only increases the reference in this estimate. [Positive-ordinate bound and finite example](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

### The first sufficient zero prefixes

`CERT` The same sample budget $\epsilon/g_{\min}=Jr/256$ first gives uniform ratio error below $1/8$ at 20 conjugate zero pairs with cutoff normalization and at 28 pairs with full normalization. Take $T=78$ and $T=96$, respectively, to realize these complete prefixes. This is the first-prefix criterion for the prescribed ratio over all $|y|\le1$ and offsets $|u|\le r$.

For the $N$ retained positive ordinates, let $S_N=\sum_{j\le N}(\eta^2+\gamma_j^2)^{-1}$. The two mirror shifts of the four-sample cosine stencil give the normalized reference

$$
D_N(u)=\frac{1}{S_N}\sum_{j\le N} b_j\cos(\gamma_j(c+u)),\qquad
b_j=\frac{8\sin(\gamma_jr)\sin(\gamma_jh)[\cos(\gamma_jh)-\cosh(\eta h)]}{\eta^2+\gamma_j^2}.
$$

For full normalization the denominator is $S_\infty=(2+\gamma_{\rm E}-\log(4\pi))/2$. Write $m_N=\min_{|u|\le r}D_N(u)$ for the chosen normalization. When $m_N>0$, the ratio error is at most $1/8$ uniformly exactly when $\epsilon/g_{\min}\le m_N/(17K)$. The earlier ratio bound gives sufficiency. For sharpness take $g=g_{\min}$ at a minimizing offset, $y=1$, and errors $K\epsilon$ on the numerator contrast and $-K\epsilon$ on the reference contrast. Independent sample errors can attain both contrast errors. If the reference error allowance reaches the true reference magnitude, the measured denominator can vanish.

The interval calculation isolates the first 29 positive ordinates in ordered disjoint balls and checks the actual zero counts at 78 and 96. Divide $[-r,r]$ into 4096 cells. For the unnormalized sum, the second derivative has absolute value at most $M_N=\sum_{j\le N}|b_j|\gamma_j^2$. The minimum sampled lower bound minus $M_N(h/4096)^2/8$ bounds the continuous minimum from below by the linear interpolation remainder. The minimum sampled upper bound is an upper bound for the continuous minimum. At 160-bit ball precision these enclosures show the strict threshold at prefixes 20 and 28 and failure of the uniform ratio bound at every earlier nonempty prefix for the respective normalization.

## Coordinate preparation for the balanced prime-2 readout {#ou-actual-balanced-normal-prime-transducer}

`MODEL / ARGUED` Suppose the balanced two- and three-leg routes of common physical length $L$ can be queried for oriented Gauss normals at prescribed arclengths in a common registration. Each query has ambient Euclidean error at most $\eta$. The apparatus also has coherent control of the bilateral coordinate gates and a calibrated shared-zero phase source. Six normal samples suffice for the endpoint prime-2 comparison when $\eta$ is a sufficiently small multiple of $L^2$. The exact leading threshold for distinguishing the fixed pair from its normal traces is

$$
\frac{|c|}{4}\sqrt{K_t+(2-K_t)(U\cdot k)^2/2}\ L^2+O(L^3),
$$

where $c$ is the balanced length-splitting coefficient, $U$ is the meridian, $k=(e_1-e_3)/\sqrt2$, and $K_t$ is the angular eigenvalue of $dN_p^{\mathsf T}dN_p$. [Balanced routes](appendix-g-calibrated-path-noise.md#ou-actual-balanced-one-two-match)

In physical normal coordinates at the common start, subtract the three-leg path from the two-leg path. The first switch of the two-leg path is at $L/2+cL^2/2+O(L^3)$, and the triple's switches are at $L/2+O(L^3)$. The leading differences of the developed outer velocities are $cLe_3$ and $-cLe_1$, with $O(L^2)$ remainders. In normal coordinates the connection is $O(L)$, so the developed and coordinate velocities differ by $O(L^2)$ on both paths. Integration from the common start and finish gives position differences $cLt e_3+O(L^3)$ before the switch band and $cL(L-t)e_1+O(L^3)$ after it. Within the band the leading difference of velocities is $e_1-e_3$ if the two-leg switch is later and its negative otherwise. The middle leg contributes at most $O(L^3)$ in position. Hence the difference in the band stays within $O(L^3)$ of the segment from $cL^2e_3/2$ to $cL^2 e_1/2$, with both endpoints attained to that accuracy.

The Gauss-normal difference is the position difference acted on by $dN_p$, up to $O(L^3)$ uniformly. The norm of the resulting segment is maximized at an endpoint. The two endpoint norms agree since $dN_p^{\mathsf T}dN_p=K_t I+(2-K_t)U\otimes U$ and $U\cdot(e_1+e_3)=0$. This proves the expansion for half the maximum synchronous distance. Below this radius one query at a maximizing time distinguishes the fixed pair. At equality the pointwise midpoint is an admissible common report at every time, including under adaptive queries.

To recover the two endpoint tangents, put $w=L/8$ and query at $0,w,2w,L-2w,L-w,L$. These times lie on the outer legs for small $L$. With the noisy normals substituted, form the two forward-oriented derivative estimates

$$
\frac{-3N(0)+4N(w)-N(2w)}{2w},
\qquad
\frac{3N(L)-4N(L-w)+N(L-2w)}{2w}.
$$

The truncation error is $O(w^2)$ and the query error is at most $4\eta/w$. Normalize the noisy endpoint normal, project to its tangent hyperplane, apply the inverse of the Gauss differential at the corresponding body point and normalize. Smoothness on the regular patch gives error $O(L^2+\eta/L)$ for each endpoint tangent. The forward intrinsic chord supplies the analyzers. If it is estimated from the noisy endpoints, the local geodesic logarithm has absolute error $O(\eta)$ and norm of order $L$, giving unit direction error $O(\eta/L)$.

For the register write $u_s=(1+s_1 i+s_2 j+s_3 k)/2$ and $G_{s,t}(q)=u_s q\bar u_t$. A single gate from seed $1$ prepares each of the six signed coordinate Hopf states. The pairs $(s,t)$ for $+i,-i,+j,-j,+k,-k$ are $(+++,+++),(+++,+--),(++-,+--),(++-,+++),(+++,++-),(+++,+-+)$. Also $u_{+--}u_{++-}=i$, and cycling the imaginary basis gives $j,k$. Conjugates give the negatives and a unit times its conjugate gives the identity. The left and right products of two gates are independent, so each signed coordinate involution $A_a(q)=-a q i$ is a two-gate word. [Native coordinate states](appendix-a-complementary-calibration-design.md#mirror-pole-marking-hexagram-hours)

Round a recovered unit direction $v$ to dyadic coordinates $\widehat v$ within $\delta$. For small $\delta$ it has $\|\widehat v\|_1<2$. Choose the signed coordinate $\operatorname{sgn}(\widehat v_j)e_j$ with probability $|\widehat v_j|/2$ and divide the remaining mass between $+i,-i$. The mean is $\widehat v/2$. With coordinates of denominator $2^b$ the probabilities have denominator dividing $2^{b+2}$. Use independent private draws for the tangent state and analyzer, both independent of the signed ordinate $\Gamma$. At fixed $\Gamma$ the real Hadamard-test mean for the selected state $q$ is

$$
\cos(\Gamma s)\cos(\Gamma r)
\mp\langle a,qi\bar q\rangle\sin(\Gamma s)\sin(\Gamma r).
$$

The average replaces the angular input by exactly $\langle\widehat v_{\rm analyzer},\widehat v_{\rm tangent}\rangle/4$. The gain factor applies to both endpoints. A Hadamard, a controlled $A_a$ and a second Hadamard on a fresh auxiliary qubit distinguish the two eigenspaces coherently. On the probe arm apply $e^{i\Gamma(s\pm r)}$ and $e^{i\Gamma(s\mp r)}$ on the respective labels, then uncompute. This supplies the required phase relative to the reference arm. The pulse uses the same $\Gamma$ on both labels. Preparation and control durations must be compensated or included in the common-offset calibration across the private choices. [Prime-2 coherent contrast](#ou-prime-two-window-signed-readout)

At each endpoint use the calibrated positive two-setting response $R(u)=R(0)+O(u^4)$ with $R(0)>0$. The two settings within an endpoint share an offset. The endpoint offsets may differ and are bounded by $\sigma$. With common gain at least $g_{\min}>0$ and primitive mean error $\epsilon$, the ratio of contrasts differs from the true endpoint projection ratio by

$$
O\bigl(L^2+\eta/L+\delta+\sigma^4+\epsilon/g_{\min}\bigr).
$$

Both true projections tend to $1/\sqrt2$ and their ratio gap between alternatives is $2|c|L+O(L^2)$. The denominator in the contrast ratio is bounded below by a fixed positive multiple of $g_{\min}$, including the factor $1/4$. Sufficiently small multiples of $L^2,L,L^{1/4},g_{\min}L$ for $\eta,\delta,\sigma,\epsilon$, respectively, therefore suffice. The frozen classical RH input enters through the calibrated finite-height prime-2 response. [Quartic timing calibration](appendix-g-calibrated-path-noise.md#ou-actual-balanced-prime-timing)

If a digital controller can read the signed ordinate and effective time, the same real means have a discrete implementation. Given the coordinate Hopf label $B$ and analyzer $a$, sample $d\in\{-1,1\}$ with mean $\langle a,B\rangle$. This is a fixed sign for parallel axes and a fair bit for perpendicular axes. Report $\cos(\Gamma(s\pm rd))$. Its conditional expectation is

$$
\frac{1+\langle a,B\rangle}{2}\cos(\Gamma(s\pm r))
+\frac{1-\langle a,B\rangle}{2}\cos(\Gamma(s\mp r)).
$$

With fixed finite height and bounded times, the cosine is uniformly Lipschitz in the ordinate and time. Rounding the finite law changes a mean by at most twice the total variation error. Using $O(\log(1/L))$ bits for the weights, times, ordinates and cosine output can therefore control the total numerical mean error to a sufficiently small multiple of $L$.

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

## Sharp angular-error thresholds for the six-prime contrast {#ou-static-detector-prime-transport}

`MODEL / ARGUED` At the registered static waist use the unwrapped angles $\phi_s=\delta(2s-63)$, $0\le s<64$, with $\delta>0$. The detector has a conditional output law $K_s$ within $\eta$ of $\phi_s$. The same detector is used for the original signed contrast and the reflected experiment. Put $R=\min(63,\lfloor\eta/\delta\rfloor)$. For a zero-sum signed vector $f=\mu-\nu$ with disjoint positive and negative parts, define $D_R$ as the positive mass left unmatched by an optimal partial coupling of $\mu,\nu$ using $|s-t|\le R$. Then $\inf_K\|K_*f\|_{\mathrm{TV}}/2=D_R$, where the norm is the total mass of the variation measure.

To see the lower bound, disintegrate the common part of $K_*\mu$ and $K_*\nu$ by the two original address labels. It gives a partial coupling, and any coupled labels share an admissible output angle. For the upper bound, send each matched pair's mass to the midpoint of its two angles and each unmatched mass to its own angle. If $f_{63-s}=-f_s$, averaging the coupling with its reflection and exchange of the two labels gives a reflection-equivariant detector. Full matching amounts to $F_\mu(i)\le F_\nu(i+R)$ and $F_\nu(i)\le F_\mu(i+R)$ at every prefix $i$. These conditions follow from the displacement bound and suffice by coupling the ordered quantiles. More generally the maximum-flow cut formula is $D_R=\max_S(\mu(S)-\nu(N_R(S)))$, with $N_R(S)$ the $R$-neighborhood of $S$.

Use the [retained-zero Landau input](appendix-c.md) and $f_s=\sum_{j=0}^5(\log p_j/\sqrt{p_j})(1-2e_j(s))$, where $e_j(s)$ is the bit of weight $2^j$ and $(p_0,\ldots,p_5)=(13,11,7,5,3,2)$. Rational enclosures give $0.47<D_{37}<0.48$ and strict prefix slack above $0.21$ at $R=38$ whenever the left mass is positive and the right mass is below the total. At $R=37$, the prefix through address 8 attains the maximum cut. Its coefficient vector in the stated prime order is $(-7,-5,-5,-1,5,21)$. The proof bounds $\log p$ by the odd-power series at $(p-1)/(p+1)$ with a geometric remainder, and brackets $\sqrt p$ by consecutive scaled integers. Thus the optimal detected contrast has total variation $(4a_T/(64\pi))D_R+O(e_T)$ for the retained-zero expansion with $a_T=T/(2\pi N(T))\sim 1/\log T$ and $e_T=\log^2(3T)/N(T)$. The sign and strict prefix margins persist at sufficiently large $T$, so the exact threshold for the finite law is $38\delta$ when the detector may be chosen at each cutoff. A single fixed detector at that radius cancels the first-order term.

All six bit directions vanish under a single stochastic detector first at $48\delta$. The sum of the two highest-bit signs has positive mass only on addresses $0,\ldots,15$ and negative mass only on $48,\ldots,63$. The positive mass at address 0 therefore needs radius at least $48\delta$. At that radius send each group $\{i,31-i,47-i,48+i\}$ for $0\le i<16$ to its extreme-angle midpoint. Every bit has two values of each sign in each group. The same threshold applies to cancellation of the actual leading prime vector by a deterministic detector. In a deterministic fiber the bit sums are six integers in $[-32,32]$. The certificate splits them into two triples and searches neighboring sorted sums. Among nonzero coefficient vectors the scaled numerator gap is at least $3125$, while the interval error is at most $320$, both in units of $1/(2\cdot10^{12})$. Thus zero fiber mass implies that every bit balances. For a nondecreasing deterministic detector a proper first fiber is a nonempty prefix, whose highest-bit sum is positive. Such a detector first cancels at $63\delta$ by mapping all addresses to the grid midpoint.

### One fixed detector across all cutoffs

`MODEL / ARGUED` In the [first-harmonic offset model](ch03-s04-s16-individual-gate-word-frequencies.md), the conditional signs are independent with means $\kappa\cos(\gamma\log p_j)$, where $\kappa=2/\pi$. Write $Q_\theta$ for this product law at phase vector $\theta$ and $P_T$ for its average over the positive zeros up to $T$ with multiplicity. The jumps of $N(T)(P_T-P_T^*)$ are the individual contrasts $Q_\theta-Q_\theta^*$ multiplied by their ordinate multiplicities. Under the RH input, each nonzero torus Fourier index gives a fixed rational base $\prod_j p_j^{m_j}\ne1$. Its Landau sum is $O(T)$ with a constant depending on the index, while $N(T)\asymp T\log T$. The six prime phases are therefore jointly equidistributed, and every tail is dense.

At the phase vertex with $\cos\theta_j=1-2e_j(s)$ the product law is $M_\kappa\delta_s$, where $M_\kappa$ is the product of six binary symmetric channels of crossover probability $(1-\kappa)/2$. This product channel commutes with complement and is invertible since the one-bit eigenvalues are $1$ and $\kappa$. By continuity, the span of the late cutoff contrasts thus contains all 32 independent odd directions. To cancel the exact contrast at every sufficiently large $T$, a fixed detector must identify each address law with its complement. The two extreme address intervals can meet only at radius at least $63\delta$, which is attained by the constant midpoint detector.

For a fixed detector below $63\delta$, its two extreme address laws have disjoint support and hence total variation one. The inverse channel has induced $\ell^1$ norm $\kappa^{-6}$. Expressing $M_\kappa^{-1}(\delta_0-\delta_{63})$ in the 32 complement differences shows that some vertex contrast retains total variation at least $\kappa^6$. Along a sequence of zero phases approaching that vertex, one side of each unnormalized cumulative jump retains at least half its variation by the triangle inequality. Consequently $\limsup_{T\to\infty}N(T)\operatorname{TV}(K_*P_T,K_*P_T^*)\ge\kappa^6/2$.

### Maximum loss of independent directions at three overlap boundaries

`MODEL / ARGUED` At error radii $4\delta,8\delta,16\delta$, a common stochastic detector can erase at most two, three, and four independent directions, respectively, in the six-bit sign space. Each bound is attained. Write the integer radius as $2d$ and the aligned low-bit block length as $B=4d=2^k$. The number of high bits is $h=6-k$. Merge each reported angle to a label $a$ of a window $[a,a+2d]$ containing its possible sources. This gives a nonnegative column-stochastic matrix $A$ and cannot increase the response rank.

Let $g=\sigma_{k-2}-\sigma_{k-1}$, with $\sigma_j(s)=1-2e_j(s)$. On each aligned block its consecutive quarter values are $0,-2,2,0$. For $q=1,2,4$ up to $2^{h-1}$, sum the responses in rows $a<qB-d$. The only partially counted sources lie in $[qB-d,qB+d-1]$, where $g=0$. Each of these $h$ row sums therefore vanishes on $Ag$. Their high-bit matrix is invertible. Divide the sums by $d$ and replace each high-bit column after the first by its difference from the preceding original column. The resulting matrix is the leading $h$-by-$h$ block of
$$
\begin{pmatrix}
a-b & 2b & 0\\
4-c+e & 2(c-e) & 2e\\
4-f+j & 0 & 8+2(f-j)
\end{pmatrix},
$$
where $a,c,f\in[3,4]$ and $b,e,j\in[0,1]$ are the included masses in the two blocks adjacent to each cut, divided by $d$. Earlier blocks contribute their entire mass. The leading determinants are positive because the first entry is at least $2$, the second leading determinant is at least $2\cdot4-2\cdot2=4$, and the third determinant is at least twelve times the second. If the response rank were at most $h$, the high-bit images would span it and the cuts would force $Ag=0$.

Opposite nonzero values of $g$ in distinct blocks are at least $2d+1$ addresses apart. The third-quarter sites of the first block must therefore balance with second-quarter sites in the same block. All first $3d$ sites can consequently use only rows with $a<2d$. Their aggregate also contains a mass $z\in[0,d]$ from the last quarter. On these rows the high signs are all positive. If the low-bit responses are linear combinations of the high-bit responses, their normalized means are the same in every nonempty such row and in the aggregate. The two uppermost low-bit means agree by $Ag=0$. In the aggregate this common mean is $(d-z)/(3d+z)\le1/3$. Row zero contains all of input zero, so its first-quarter mass is $x\ge1$. Its only third-quarter source is site $2d$, with mass $y\le1$, and balance requires second-quarter mass $y$. Its common mean is $x/(x+2y)\ge1/3$. Equality forces $z=0$ and $x=y=1$. The aggregate then has zero least significant sign sum because $d$ is even. Row zero has least significant sign sum at least one, from its units at $0$ and $2d$ and one further unit. This contradiction proves rank at least $h+1$.

To attain that rank, put $v=\lfloor(B+1)/3\rfloor$ and replace the three contiguous cells of lengths $v,B-2v,v$ in each aligned block by their angular midpoints. The largest lengths for $B=8,16,32$ are $3,6,11$, within the error budgets. The middle cell has zero low-bit sum and the two outer sums are opposites, so the low bits contribute one response dimension and the high bits contribute at most $h$.

### Gains from randomized reports at radii nine and eighteen

At $9\delta$, a randomized detector can erase four independent directions. At $18\delta$ it can erase five. The two rational tables below give rank-one detectors on 32 and 64 addresses, respectively. Let $N$ be the number of addresses and $m$ the integer radius. A row $a$ reports the midpoint of angles $a$ and $a+m$. Each pair $(s,n)$ gives source address $s$ with conditional weight $n/D$. Include also its reflected entry $(N-1-m-a,N-1-s,n/D)$. The tables give exactly one entry from each reflection pair. Unlisted entries are zero.

Adding the rational weights gives unit mass in every column. For $N=32$ the signed row responses are proportional to $(1/7,1/5,1/3,1/2,1)$. For $N=64$ they are proportional to $(0,1/12,1/11,2/7,5/12,1)$. At radius nine, repeat the 32-address detector on the two aligned halves of the full grid. Its five low bits contribute one response dimension and its highest bit contributes one. A nonzero combination of the two highest bits has a first nonzero length-16 block. At its first site, no opposite mass can reach the site's output support, so every detector has rank at least two. At radius eighteen the two extreme quarters already force rank at least one by the full-annihilation bound.

| Addresses $N$ | Radius $m$ | Row $a$ | Denominator $D$ | Pairs $(s,n)$ |
| ---: | ---: | ---: | ---: | --- |
| 32 | 9 | 0 | 2625 | `(0,2625), (1,308), (2,2180), (3,2587), (4,910), (5,2625), (6,2625), (8,2220), (9,2400)` |
| 32 | 9 | 1 | 2625 | `(1,2317), (2,445), (3,38), (4,1715), (7,525), (10,1680)` |
| 32 | 9 | 7 | 3150 | `(7,2520), (8,486), (9,270), (10,1134), (11,350), (12,300), (13,960), (15,245), (16,2905)` |
| 32 | 9 | 11 | 315 | `(11,280), (12,285), (13,219), (14,315)` |
| 64 | 18 | 0 | 142453399195800 | `(0,142453399195800), (4,57219835566840), (6,2398924844260), (7,31615446368088), (11,26421003273028), (13,45804923299497), (14,51511349328395), (15,113911136955000), (17,114955268102675), (18,79124269062993)` |
| 64 | 18 | 1 | 2590061803560 | `(1,2590061803560), (2,39243360660), (4,975142295791), (6,33972692609), (12,2046596475029), (14,1653491815771), (18,431676967260), (19,2590061803560)` |
| 64 | 18 | 2 | 142453399195800 | `(2,140295014359500), (3,30811993759778), (5,19036309386897), (9,19671474636450), (11,77046135066747), (13,96648475896303), (17,27498131093125), (20,130417505479800)` |
| 64 | 18 | 3 | 854720395174800 | `(3,669848432616132), (4,189604424162730), (6,211375248455245), (8,477019816933968), (10,481686323367067), (12,130271593835345), (18,34611421036577), (21,854720395174800)` |
| 64 | 18 | 5 | 854720395174800 | `(5,740502538853418), (6,617740609093025), (9,736691547356100), (10,373034071807733), (11,233917565136150), (12,37621033950637), (16,580102277519952), (18,185821707871921), (22,139450205307600), (23,222658254205200)` |
| 64 | 18 | 7 | 54225325 | `(7,42190808), (8,23962148), (12,726472), (16,17422372), (18,1084116), (24,4013900), (25,5018200)` |
| 64 | 18 | 15 | 4338026 | `(15,869176), (20,366520), (22,422312), (25,298144), (27,371168), (31,1706537), (32,2631489), (33,175296)` |
| 64 | 18 | 22 | 4338026 | `(22,3207952), (24,590065), (25,3638426), (26,3751621), (29,3937205), (30,2482186), (33,1680544), (34,400821), (35,4338026), (36,3966858), (37,586405), (39,3426849), (40,3207952)` |
