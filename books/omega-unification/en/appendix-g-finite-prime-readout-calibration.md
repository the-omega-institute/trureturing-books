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

The same signed lower-bound check applies to all eight hidden pairs at prefix 512. Rational calibrations with 14 classes attain it for $(2,23)$, $(7,37)$, $(13,29)$, and $(5,19)$. The two remaining E/G support ranges at this prefix are 14–15 for $(5,17)$, $(11,37)$, and $(13,31)$, and 14–16 for $(3,23)$.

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
