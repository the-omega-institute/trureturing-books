# S.22 Fill-Time Rounding with Exceptional Patterns {#sec-appendix-s-22}

This appendix gives the score bounds and radius classifications used in [§38.48.2](ch38-s48-s02-frozen-anchors-elevator-and-renormalization.md#sec-ch38-48-2).

::: {.theorem #thm-ch38-one-exception-residue-loss lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/OneExceptionResidueLoss.single_exception_residue_loss" title="A score bound with one exceptional membership pattern"}
At any natural radius, fix a complete nonempty order of the cover rows and designate one occupied membership pattern. Suppose every other occupied pattern changes at most twice. For each feasible real grouped threshold $s$ there is an attainable integer grid threshold $p\ge s-3$. If the original row offsets agree modulo four, the same $p$ satisfies $p\ge s-1$.
:::

::: {.proof}
After reflection, subtract the oriented root offset from all rows. Each offset difference is a multiple of four plus a remainder in $\{0,2\}$. Removing the remainders costs at most two score points. Round the designated count, then solve the remaining interval problem on the resulting slice. This costs at most one further point. Adding back the common offset cancels its initial subtraction. Restoring the nonnegative remainders preserves the lower bound. When the original offsets agree modulo four, the remainders are zero.
:::

At odd radius in the wall-free rectangle of §38.48.2, suppose feasible signs exist, $D\ge k$, every cover row is feasible, every feasible positive set contains a cover row, and an attainable tick exists at width $r+1$. Let $s$ be the real optimum and $p_*$ the exact grid optimum. The integer witnesses are feasible in the real box, so $0\le s-p_*\le3$. The exact tick numerator $2(r+1)D-kr+p_*$ is even. Dividing by two and taking the nonnegative floor can therefore make the real estimate at most one tick later than the least attainable tick. If all row offsets agree modulo four, $s-p_*\le1$ makes the two ticks equal.

## Exact scores with one exceptional pattern

Assume the designated pattern differs from the root row somewhere in the order. Reflect the counts of patterns absent from the root row. Let $p$ be the parity of the reflected root offset, let $a_i$ be half the difference between row $i$'s reflected offset and $p$, and let $c$ be the capacity of the designated pattern.

For the [real optimum](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OneExceptionOptima.grouped_real_optimum_one_exception), assign height offset $a_i/2$ to each row. A pair costs the sum of its height offsets plus the capacities of the regular patterns on which both rows agree with the root. Rows may repeat in a pair. Let $L,N,R$ be the minimum costs for pairs with zero, one, and two rows disagreeing with the root on the designated pattern. At fixed designated count $z$, the three bounds are $L+z,N,R-z$. Optimizing over $0\le z\le c$ gives
$$
s=p+2\min\{N,L+c,R,(L+R)/2\}.
$$

The [grid optimum](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OneExceptionOptima.grouped_integer_optimum_one_exception) additionally uses a complete listing of the cover. In residue $e\in\{0,1\}$, use height offsets $\lfloor(a_i-e)/2\rfloor$ and form the same three minima $L_e,N_e,R_e$. The greatest integer threshold is
$$
p+2\max_{e\in\{0,1\}}\bigl[e+\min\{N_e,L_e+c,R_e,\lfloor(L_e+R_e)/2\rfloor\}\bigr].
$$
At a fixed integer $z$, the remaining interval problem has an integral optimizer. The midpoint term is floored because $z$ is integral. These formulas evaluate the two score optima. To compare the physical ticks, keep the rectangle and cover hypotheses above.

At any natural radius $r$, the [real threshold equivalence](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/RealAxisScores.real_score_iff_axis_labels) lets us use a single assignment of real axis labels when the listing includes every row of the cover. Give each axis a label $r\bmod 2\le x_i\le r$. A row $S$ scores $\sum_{i\in S}x_i-\sum_{i\notin S}x_i$. A threshold $s$ is feasible in the grouped real box exactly when one assignment gives every row a score of at least $s$.

Axes with the same membership pattern have the same sign in each row. Adding their labels gives the group label and preserves every row score. Conversely, distributing a group label equally among its axes gives feasible axis labels. Grid parity and the change counts for a one-exception row order require their own checks.

Keep a subset of the original rows so that each original row contains at least one retained row. For nonempty complete listings on both sides, the [generating-subcover theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/RealGeneratingSubcover.real_scores_generating_subcover) says that the real threshold sets agree even when the retained rows group the axes differently. Because the axis labels are nonnegative, an original row scores at least as high as a retained row it contains. Keeping all inclusion-minimal rows meets the condition.

The parity-grid optimum is also preserved. At any natural radius, restrict each axis label to steps of two within its original interval. Every allowed group label can be split among its axes. Start at the lower endpoint on each axis and distribute the required number of increments among axes that still have room. Thus either grouping tests integer thresholds on the same axis labels. A threshold met on the retained rows is met on every original row, since each contains a retained row. The reverse follows from inclusion. When both listings are nonempty and each lists its entire cover, the feasible integer thresholds and hence the grid optima agree.

Suppose every original membership pattern except the designated one changes at most twice. Take a subcover and list its rows in the order of their selected positions in the original listing. Intersecting each old pattern with the subcover gives every new pattern. The [row-order transport theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OneExceptionSubcoverOrder.retained_order_one_exception) gives the same bound for each new pattern outside the image of the designated one. If that image varies along the retained listing, it can remain the designated pattern. If it is constant, every new pattern satisfies the bound. In that case, a row that differs from the first retained row supplies a distinguishing axis, whose new pattern can serve as the varying designation. The period theorem still requires a complete listing and a varying designation.

### A uniform cutoff for the odd-radius period

For a fixed row order, let $k$ be the number of axes in the cover, and let $s(r)$ and $p_*(r)$ be the real and grid optima at odd radius $r$. The [score-gap period theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionEventual.grouped_gap_mod_four_above) gives
$$
s(r+4)-p_*(r+4)=s(r)-p_*(r)\qquad(r\ge 32k+48,\ r\text{ odd}).
$$
The order must list every row of the nonempty cover. The designated occupied pattern must differ from the root row somewhere, and each other pattern may change membership at most twice. Write $r=4t+1$ or $r=4t+3$. For sufficiently large $t$, each minimum in the row-pair formulas is given by one of its finitely many affine terms. Each optimal score then varies affinely in $t$. The gap stays between zero and three, so the slopes agree within each residue class.

The [tick-period theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionEventual.physical_floor_mod_four_above) transfers this period to a wall-free rectangle, with one cover axis for each bilateral axis. Suppose feasible signs exist, $D\ge k$, every cover row is feasible, and every feasible positive set contains a cover row. The earliest attainable tick $T(r)$ exists at every width $r+1$. Its difference from the floored real formula,
$$
E(r)=\left\lfloor\frac{2(r+1)D-kr+s(r)}{2}\right\rfloor-T(r),
$$
satisfies $E(r+4)=E(r)$ for odd $r\ge32k+48$. The exact grid numerator is even, so $E(r)$ is the floor of half the score gap. Comparing the floored gaps directly gives a smaller uniform cutoff.

::: {.theorem #thm-s22-parity-cutoff title="A uniform cutoff by axis parity" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/PhysicalCutoffByAxisParity.physical_cutoff_by_axis_parity"}
Let $k$ be the number of bilateral axes, let the target distance $D\ge k$ be reachable, and let the listing contain every row of an exact cover. The designated occupied membership pattern varies, and each other pattern changes at most twice. Set $C(k)=2k+2+2(k\bmod 2)$. For every odd radius $r\ge C(k)$, if the least attainable ticks at widths $r+1$ and $r+5$ both exist, then $E(r+4)=E(r)$.
:::

The [lower bound for the onset](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionCutoffLowerBound.physical_lower_bound) gives, for each $k\ge8$, a reachable rectangle with natural-number threshold data whose least natural cutoff for $E(r+4)=E(r)$ at odd radii is exactly $2\lfloor k/2\rfloor-6$. The designated membership pattern changes exactly three times, and each other pattern changes at most twice.

The even-dimensional construction uses an odd-sized block of axes. Alternating errors first occur when the block's capacity is large enough. The odd-dimensional construction adds one axis that every winning row must contain. This axis adds $r$ to each optimum score, canceling the extra $-r$ in the timing numerator from the additional axis. The examples therefore give a uniform lower bound in both dimension parities. These lower bounds are not sharp: the [even-axis theorem](#thm-s22-sharp-even-axis-cutoff) and the [odd-axis theorem](#thm-s22-sharp-odd-axis-cutoff) give the least uniform cutoffs $2k-6$ and $2k-8$.

### A finite test for a proposed cutoff

Fix the number $k$ of bilateral axes and a proposed natural cutoff $c$. The equality $E(r+4)=E(r)$ holds for every reachable rectangle and every complete cover listing in the class above, at every odd $r\ge c$, exactly when all the following finite tests pass. Use nonempty covers whose upward families are represented by natural weights and quota. List each row once, with at most $4k-2$ rows. The designated pattern must differ from its first-row value somewhere in the listing, and every other pattern may change membership at most twice. For each odd $c\le r<32k+48$, check whether $\lfloor(s(r+4)-p_*(r+4))/2\rfloor$ equals $\lfloor(s(r)-p_*(r))/2\rfloor$. [Finite-window theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/FiniteOddRadiusOnset.uniform_physical_cutoff_iff_finite_window)

Keeping first occurrences preserves the first row, the membership-change conditions and both optimal scores. If $g$ membership patterns occur, the ordinary bits change at most $2(g-1)$ times in total. Their joint value takes at most $2g-1$ values, and the exceptional bit can double that count. This gives at most $4k-2$ rows, since $g\le k$. Applying the finite-window theorem at the cutoff $C(k)$ from [@thm-s22-parity-cutoff] covers comparisons starting at $C(k)$ and above, so only odd starting radii $c\le r<C(k)$ need checking. Each comparison still uses $r+4$, which may lie beyond the window.

The [minimal-cover theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/MinimalCoverCutoff.cutoff_window_minimal_rows) limits the finite test to covers in which no row contains another. Keep the inclusion-minimal rows in their original order. The upward family and both score optima are preserved. If two retained rows differ, use the order transfer above to choose a varying exception and apply the same test to the reduced cover. If only one minimal row remains, take the upper endpoint on the axes in that row and the lower endpoint on the other axes. Those grid labels attain both optima, so the gap is always zero and there is no order to test.

For the remaining antichain covers, the [sorted-weight criterion](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SortedCoverCutoff.cutoff_window_sorted_weights) reduces the test to natural threshold weights in nonincreasing order. Apply the same axis permutation to every row and occupied membership pattern, keeping each row in its original position. Each pattern retains the same number of axes and the same bit at each position. Relabeling preserves the quota inequalities, all real feasible scores and the grid optimum. Every eligible order and odd starting radius still has to be covered to determine a cutoff.

A nonempty cover's upward family can be represented by natural weights $w$ and quota $q$ exactly when it is the family of feasible positive sets of a reachable rectangle with distance at least $k$. The construction uses margins $1$ and $1+w_i$ and distance $k+q$. Conversely, the absolute margin gaps give the weights. Add their sum to the signed threshold, divide by two, round up and truncate at zero to obtain the quota. The least-tick identity transfers the grouped comparison to the physical tick discrepancy. [Cover realizability](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionCutoffLowerBound.natural_threshold_iff_reachable_cover) · [Exact gap identity](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionEventual.physical_gap_eq_grouped_gap)

With at most three bilateral axes, the least natural uniform cutoff is zero. [Three-axis cutoff theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SmallOddRadiusOnset.physical_cutoff_isLeast_iff_eq_zero)

Keep the cover's original groups and label intervals. Every row contains an inclusion-minimal row. Nonnegative labels make the contained row's score no larger, so the minimal row bounds suffice for the whole cover. The minimal rows form an antichain, and Sperner's theorem gives at most three of them. Parity-grid rounding loses at most one score point on these rows. A grid score is feasible in the real box, so the difference of the two optimum scores lies between zero and one. The floor of half this gap is zero, and the finite criterion gives cutoff zero.

The least natural uniform cutoff is zero with at most four bilateral axes. [Four-axis cutoff theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/FourAxisOddRadiusOnset.physical_cutoff_through_four_axes)

For four axes, this follows from a bound valid for every natural radius, including even radii. Pass from the grouped label box to labels on individual axes. The inclusion-minimal rows then form an antichain. Its possible shapes split into families of at most three rows, single-rank families, and two complementary mixed-rank stars. In a star with one triple and three pairs, set the label on the axis outside the triple to the radius and round the common label of the other three axes up from half the radius to the grid. In each case one grid assignment reaches at least the real optimal threshold minus three halves on every minimal row. Nonnegative labels extend the score bound to all rows. The floor of half the difference between the two optima is therefore zero. [Four-axis grouped floor-gap theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/FourAxisOddRadiusOnset.four_axis_floorGap_eq_zero)

The five-axis example below shows that five is the smallest number of axes at which a positive grouped floor gap can occur at an odd radius. A positive gap can still repeat every four radii. The least uniform cutoff on five axes is still zero, by the argument that follows the five-axis example.

## The five-axis example

The one-tick bound is attained with mixed residues. Take five axes, radius three, left margins all one, right margins $(3,4,4,6,2)$, and distance $13$. Checking the 32 positive sets gives the minimal winning rows $012,13,23,034$ for weights $(2,3,3,5,1)$ and quota eight. Their membership columns change $(2,1,3,1,1)$ times in that order.

The sum of the four row scores at labels $x$ is $2(x_3-x_4)\le4$, and labels $(1,2,2,3,1)$ give score one in every row. If a grid point achieved one on every row or more, all four scores would have to equal one, with $x_3=3$ and $x_4=1$. Comparing the scores of rows $13$ and $23$ gives $x_1=x_2$. Substituting this into row $13$ gives $x_0=1$, and row $012$ then gives $x_1=x_2=2$. The grid labels are odd, so its best score is at most minus one. Labels $(1,1,1,3,1)$ attain minus one. The exact grid timing formula gives $44$, whereas flooring the real-score formula gives $45$.

The [formal counterexample](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionPeriod.refutes_one_exception_odd_floor) shows that allowing one exceptional membership pattern is enough to invalidate the odd-radius floor equality for natural threshold covers.

The [five-axis period theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionPeriod.actual_period) gives the full odd-radius behavior for this same rectangle. Write $r=2h+1$ with $h\ge1$. The real optimum is $h$, and the grid optimum is $h-1$ for even $h$ and $h-2$ for odd $h$. The earliest attainable tick at width $2h+2$ is the real-score floor minus $h\bmod 2$. Thus within this family the one-tick error occurs precisely at $r\equiv3\pmod4$.

The four scores sum to $2(x_3-x_4)$, so their average is at most $h$. Equality fixes the labels $(h,h+1,h+1,2h+1,1)$, which attain the real bound. Every grid score is odd. For odd $h$, equality would force the even label $h+1$, leaving $h-2$ as the largest possible grid score. The labels $(h,h,h,2h+1,1)$ attain it. For even $h$, $(h-1,h+1,h+1,2h+1,1)$ attain $h-1$. The exact grid timing formula gives the stated tick discrepancy.

This periodic example leaves a comparison across five-axis covers. Can the grouped floor gap change from radius one to radius five? Suppose the upward closure of the cover is given by natural-number weights and a quota. List every row of the cover, allowing repetitions. Choose one occupied membership pattern that differs from its initial value in some row, and suppose every other occupied pattern changes at most twice. The [first odd-radius comparison theorem on five axes](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/FiveAxisFirstOddComparison.refutes_first_odd_comparison_gap) gives equal grouped floor gaps at radii one and five under these conditions.

In the proof, both gaps are zero. At radius one the real and parity-grid label boxes are the same singleton. At radius five exact certificates combine linear inequalities to bound the real score strictly below an attainable grid score plus two. After sorting the axes by weight, the sole family of minimal rows outside the certificates forces at least two membership patterns to change three or more times in any complete listing, which violates the row-order condition. The finite-window criterion above also includes comparisons starting at the other odd radii in the window.

The remaining comparisons in the window also hold, so the least natural uniform cutoff on five axes is zero (a computer-assisted proof, two programs that share no code). The six-axis cutoff six passes down to five axes by [@thm-s22-axis-count-cutoff], which leaves the three comparisons starting at radii one, three and five, and the theorem above settles the first. Up to axis permutations there are $118$ nonempty antichain covers on five axes represented by natural weights and a quota, and $84$ of them admit an eligible row order. For each cover and each odd radius from $1$ to $21$, the real optimum is computed by rational linear programming and the grid optimum by exhausting the odd grid. Among the $84$ covers only the periodic example above has a nonzero floor gap. Its sorted weights are $(5,3,3,2,1)$, and its gap is one exactly when $r\equiv3\pmod4$. The other $83$ covers have gap zero at all these radii. The comparisons starting at radii three and five therefore hold as well. The row-order condition cannot be dropped. The covers with weights $(3,2,1,1,1)$ and $(3,2,2,1,1)$, both with quota five, admit no eligible row order. The first is the row family outside the certificates above, and its gap goes from zero at radius one to one at radius five. The gap of the second goes from one at radius three to zero at radius seven. Together with the theorems below, the least uniform cutoff is now known for every number of axes: zero for $k\le5$, $2k-6$ for even $k\ge6$ and $2k-8$ for odd $k\ge7$.

## The first comparison on six axes

The [six-axis refutation](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SixAxisFirstOddComparisonRefutation.refutes_first_odd_cutoff) puts the least natural uniform cutoff at two or higher under the one-exception hypotheses. Take natural weights $(9,4,4,2,2,1)$ and quota $13$. With axis zero as the least significant bit, the complete list of minimal winning rows is $(3,5,62,25)$. The columns change $(2,3,2,1,1,2)$ times. Axis one supplies the varying exceptional pattern, and axes three and four share a pattern.

The label boxes coincide at radius one. At radius five the real labels $(5,2,2,1,1,1)$ give score two in every row. The sum of the four scores is $2(x_0-x_5)$, at most eight, so two is the real optimum. Grid scores are even. To reach two on every row, all four scores would have to equal two, forcing $x_1=x_2=2$. The single-axis grid labels are odd. The grid labels $(5,1,1,1,1,1)$ attain a minimum of zero, which is therefore the grid optimum.

The grouped floor gap goes from zero to one. The exact timing identity transfers that change to the discrepancy at the two least attainable ticks for the realized rectangle. Any cutoff at most one includes the failed comparison.

## The six-axis cutoff is at least six

The [radius-five refutation](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SixAxisCutoffFiveRefutation.refutes_cutoff_through_five) excludes every natural cutoff at most five. Take weights $(7,3,3,3,1,1)$ and quota $9$, with the minimal winning masks ordered as $(3,5,14,9,49)$. The pattern of axis one changes three times. Every other pattern changes at most twice, and the last two axes share a pattern.

The third and fifth rows are complements, so no label vector gives both rows positive scores. At radius five the real labels $(5,2,2,3,1,1)$ attain minimum score zero. The odd grid has even row scores. To reach zero, the complementary rows force $x_0 + x_4 + x_5 = x_1 + x_2 + x_3$. The other three rows force each of $x_1,x_2,x_3$ to be at least $x_4+x_5$. Each is odd, while $x_4+x_5$ is even and at least two. The equality then forces $x_0\ge7$, beyond the radius-five bound. The grid labels $(3,1,1,1,1,1)$ attain minimum score $-2$.

At radius nine the weights themselves are legal grid labels and attain zero. The floor gap thus drops from one at radius five to zero at radius nine. The finite-window criterion transfers this failure to the physical cutoff.

## The least uniform cutoff on six axes

Under the one-exception hypotheses, six is the least natural uniform cutoff for six bilateral axes. The [six-axis cutoff theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SixAxisCutoffSix.six_axis_cutoff_six) assumes a reachable target distance $D\ge 6$, an exact cover, and a listing that includes every cover row. One occupied membership pattern varies along that listing, and every other occupied pattern changes at most twice. At every odd radius $r$ from seven onward, the physical floor gaps at $r$ and $r+4$ agree when evaluated at the respective least attainable ticks, if both exist.

Nonincreasing weights make the winning family upward closed under prefix-count dominance. Take the inclusion-minimal rows of each candidate family. The two rows in a pair can both omit the exceptional pattern, split on it, or both contain it. The real optimum follows from four upper bounds, while the grid optimum also compares two residue layers. On each of the progressions $7,11,\ldots,243$ and $9,13,\ldots,241$, the endpoints identify a real upper bound that attains the optimum throughout, a grid layer that attains the integer score throughout, and upper bounds that exclude the next integer score. These bounds vary affinely along each progression and the floor gap stays constant there. The finite-window criterion extends the comparisons to all required odd radii.

## A lower bound for the seven-axis cutoff

The [seven-axis radius-five refutation](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SevenAxisCutoffFiveRefutation.refutes_cutoff_through_five) also excludes every natural uniform cutoff at most five. Add axis zero to the six-axis example, give it weight ten, and raise the quota to nineteen. The other weights sum to eighteen, so every winning row must contain axis zero. Removing that axis leaves the original quota of nine. The new axis is present in every row, and the listed order preserves the original exceptional pattern and its change count.

Assigning the required axis its largest admissible label raises both optima by the radius. At radius five the real and grid optima are five and three. At radius nine both are nine. The floor gap still falls from one to zero. The finite-window criterion transfers this failure to the physical uniform cutoff for seven bilateral axes.

## The least uniform cutoff on seven axes

::: {.theorem #prob-s22-seven-axis-cutoff-six title="Six suffices on seven axes" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SevenAxisCutoffSix.seven_axis_cutoff_six"}
Consider seven bilateral axes, a reachable target distance $D\geq7$, and an exact cover listed in full. One occupied membership pattern varies along the listing, and every other occupied pattern changes at most twice. For every odd radius $r\geq7$, the physical floor gaps at $r$ and $r+4$ agree at their respective least attainable ticks, provided both ticks exist.
:::

Together with the radius-five example, this makes six the least natural uniform cutoff on seven axes. For the finite window, project the minimal winning rows onto the $g$ distinct ordinary membership patterns. Let $u$ be the number of distinct projected rows and $c$ the number of components when two rows are joined if they differ in one bit. A complete order needs at least $u-1$ steps that change a bit and at least $c-1$ steps that change two or more. Thus a necessary condition is $u+c-2\leq 2g$.

The proof checks $7\to11$ directly for each surviving price profile. On each progression $9,13,\ldots,273$ and $11,15,\ldots,275$, the endpoint checks certify a common bound attaining the real optimum and a common residue layer attaining the grid optimum. They also rule out the next grid score in each layer and check that the optima grow by the same amount per step, with integer grid increments. Affine interpolation then gives a constant floor gap along each progression. The finite-window criterion extends the comparisons to all the required odd radii.

## Axis count and the uniform cutoff

::: {.theorem #thm-s22-axis-count-cutoff title="A uniform cutoff descends by one axis" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/AxisCountCutoff.physical_cutoff_of_succ"}
If a natural number is a uniform cutoff with one extra bilateral axis, it is also a uniform cutoff at the original axis count. In both cases a designated membership pattern varies along a complete listing of an exact cover, and every other pattern changes at most twice. The target distance is reachable and at least the bilateral axis count. For any odd radius from that cutoff onward and the radius four larger, the physical floor gaps agree at their respective least attainable ticks if both ticks exist.
:::

The finite-window criterion reduces the problem to a weighted cover. Give the extra axis weight zero and leave it out of every cover row. Its label enters every row score with a minus sign. Choosing the smallest admissible label lowers both optima by the remainder of the radius modulo two. The grid proof also covers the case where the new axis joins an existing always-absent pattern. The floor gap is preserved.

Repeatedly dropping an axis carries any valid cutoff in a higher dimension down to six axes. The six-axis failure at radius five therefore gives a common lower bound of six for every valid cutoff on at least six axes.

## The least cutoff in even dimension

::: {.theorem #thm-s22-sharp-even-axis-cutoff title="The least cutoff for an even number of axes" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SharpEvenPhysicalCutoff.sharp_even_least_cutoff"}
For even $k\ge6$, the least natural uniform cutoff is $2k-6$. This uses the reachable-distance and complete exact cover hypotheses above, with one varying membership pattern and at most two changes in each other pattern. For every odd $r\ge2k-6$, the errors $E(r)$ and $E(r+4)$ agree whenever both least attainable ticks exist.
:::

Reduce the cover to its inclusion-minimal rows and separate them by exception-pattern membership. The real optimum and both grid layers are controlled by the same four slopes, determined by ordinary-axis overlaps. Incomparability sharpens the deficit bounds. A reversal at the first eligible odd radius, $2k-5$, would force extremal pair deficits incompatible with another pair bound. At a shift of four the selected common slope contributes equally to the two rounded optima. The bound and its sharpness apply to the physical floor gap $E(r)$ under the one-exception hypotheses.

::: {.theorem #thm-s22-even-axis-cutoff-lower title="The even-axis cutoff is at least twice the axis count minus six" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/EvenAxisCutoffLowerBound.physical_cutoff_lower_bound"}
Let the bilateral axis count be $k=t+4$, where $t\geq 2$ is even. If a natural number $c$ is a uniform cutoff, then $c\geq 2t+2=2k-6$. The cutoff applies to every reachable distance $D\geq k$ and every complete listing of an exact cover in which a designated membership pattern varies and every other pattern changes at most twice. At each odd radius $r\geq c$, the physical floor gaps at $r$ and $r+4$ agree at their respective least attainable ticks, provided both ticks exist.
:::

Place $t$ axes in a block with a shared membership pattern and keep four axes separate. The five rows contain axes $0,1$, axes $0,2$, axes $1,2,3$, axes $0,3$, and axis $0$ with the full block, in that order. The third and fifth rows are complements, so their scores always sum to zero. The floor gap is one at radius $2t+1$ and zero at radius $2t+5$. The earlier gap comes from grid parity. The three separate labels other than that of axis $0$ are odd, while the block total is even. If every row score were nonnegative, the label of axis $0$ would have to be at least $2t+3$, beyond the earlier radius.

On eight axes, take weights $(11,5,5,5,1,1,1,1)$ and quota $15$. At radius nine the real optimum is zero and the grid optimum is $-2$. At radius thirteen the weights are admissible grid labels and both optima are zero. The failure at radius nine rules out every cutoff below ten, and the upper bound gives ten exactly.

## The least cutoff in odd dimension

::: {.theorem #thm-s22-sharp-odd-axis-cutoff title="The least cutoff for an odd number of axes" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SharpOddPhysicalCutoff.sharp_odd_least_cutoff"}
For odd $k\ge7$, the least natural uniform cutoff is $2k-8$. This uses the reachable-distance and complete exact cover hypotheses above, with one varying membership pattern and at most two changes in each other pattern. For every odd $r\ge2k-8$, the errors $E(r)$ and $E(r+4)$ agree whenever the least attainable ticks at widths $r+1$ and $r+5$ both exist.
:::

The first odd radius to check is $2k-7$. At that boundary, a reversal in the order of the real-price terms preserves the value after rounding down. On the grid side, a reversal large enough to change the rounded value would force two same-class row pairs to attain their largest possible deficits. A mixed pair from those rows would then violate the required minimum. The three rounded minima can therefore use the same slope, so their increments cancel in the gap when the radius increases by four. Descent to the previous even axis count gives the sharp lower bound. The least uniform cutoff on nine axes is ten. This periodicity concerns the floored timing error $E$.

## Two exceptional membership patterns

For a fixed complete nonempty row order with two distinct designated occupied patterns and at most two changes in every other pattern, the [radius classification](lean:D5/S3/Combinatorics/Polycubes/GroupedTwoExceptionRadiusClass.gap_period) gives the gap radii as the positive odd multiples of the first such radius, when a gap exists. The [first-radius theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedTwoExceptionFirstRadius.gap_iff_odd_half_radius_and_gap_at_two) shows that this first radius is two. For a gap at radius $2h$, pairing tight rows across half the cumulative weight forces the even real optimum to be divisible by $2h$. If the cover has a two-point gap at radius two, its positive even gap radii are therefore exactly $2,6,10,\ldots$.

An odd radius can also produce a discrepancy in the actual tick. The [six-axis counterexample](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusTwoExceptionRefutation.refutes_two_exception_odd_floor) uses a wall-free rectangle with left margins all $1$, right margins $(2,2,3,3,4,4)$, and coarse distance $14$. The complete minimal winning order has bit masks $(29,30,45,46,52,51,56)$, with axis $0$ the least significant bit, and its column change counts are $(5,6,1,2,2,1)$. At radius $3$, the compressed grid labels are $1$ or $3$, and checking all $64$ vectors gives grid optimum $2$. The real labels $(1,1,2,2,3,3)$ score $4$ in every row, and the average for masks $52$ and $56$ gives the upper bound $4$. The exact grid formula gives earliest attainable tick $48$. Substituting the real optimum into the floor formula gives $49$. This counterexample refutes the odd-radius floor extension that allows two exceptional columns. For the same rectangle, the [odd-radius period theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusTwoExceptionPeriod.actual_and_real_floor_at_odd_radius) gives real optimum $4r/3$ and grid optimum $2(\lfloor2r/3\rfloor-\mathbf{1}_{3\mid r})$ for every odd radius $r\ge3$. The real-score floor is one tick later than the earliest attainable tick precisely when $r\equiv3\pmod6$. The two times agree in the remaining odd residue classes in that range. The period follows from the fixed seven-row cover and attaining grid labels in each odd residue class.

## Eventual odd-radius periodicity for an arbitrary fixed cover

At odd radii from three onward, the five-axis example has period four and the six-axis example has period six. With the cover fixed, the floor gap still repeats when any number of membership patterns vary along the listing.

::: {.theorem #thm-s22-fixed-cover-odd-floor-period title="The odd-radius floor gap of a fixed cover eventually repeats" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/ArbitraryCoverOddPeriod.floor_gap_eventual_odd_period"}
Fix a nonempty finite cover on $k$ bilateral axes and a complete row listing. There are a positive integer $q$ and a natural number $K$ such that, for every $n\ge K$, the floor of half the difference between the real and grid optimal scores agrees at odd radii $2n+1$ and $2(n+q)+1$.
:::

For a reachable wall-free rectangle at distance at least the number of bilateral axes, take a complete listing of an exact cover. The [fill-rate theorem](lean:D5/S3/Combinatorics/Polycubes/ConvexFillRate.optimal_fill_rate) guarantees a least attainable tick at every positive width. The [exact timing identity](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionEventual.physical_gap_eq_grouped_gap) identifies the timing error $E(r)$ at each width with the floor gap at the corresponding radius. The same $2q$ is therefore a period for $E(r)$ at odd radii from $r=2K+1$ onward.

Take rational optimal labels in the unit box. Clearing denominators and doubling the direction lets both sets of labels move while preserving parity on the grid. The real optimum rounded down and the grid optimum share an affine upper bound. Their scaled integer deficits can only decrease in each residue class and eventually stabilize. From then on, the two scores gain the same amount at each step, and the floor gap repeats. The result allows any number of varying membership patterns. The period $2q$ and the starting index $K$ may depend on the cover. The number of axes alone gives a common choice of period and starting index.

## A common period at a fixed axis count

Let $k$ be the number of bilateral axes and set
$$
\begin{aligned}
N&=\max_{0\le d\le k}\left\lfloor\frac{\sqrt{(d+1)^{d+1}}}{2^d}\right\rfloor, &
Q&=\operatorname{lcm}(1,\ldots,N),\\
C&=8(k+1)Q^2, &
B&=\bigl(2(2+2k+2^k)C+1\bigr)^{k+2^k}.
\end{aligned}
$$

::: {.theorem #thm-s22-uniform-physical-odd-period title="A common odd-radius period and starting radius for a fixed axis count" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/UniformOddRadiusPeriod.explicit_common_physical_onset"}
For a reachable wall-free rectangle at distance $D\ge k$ with $k$ indexed bilateral axes and a complete listing of an exact cover, take any odd radius $r\ge 2QB+1$. The two least attainable ticks at widths $r+1$ and $r+2Q+1$ exist. The timing errors at these ticks satisfy $E(r+2Q)=E(r)$.
:::

::: proof
At a real optimum, fix the labels at integer endpoints. Subtract each remaining tight row from a reference row and divide by two. Adjust each column by its reference-row sign to obtain a system with coefficients zero or one. The determinant bound $N$ yields a common integral scaling $Q$. In each residue class of the half-radius index, both optimal scores have the same increment once the bounded integer constraints admit their stable values. The [grouped score theorem](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/UniformOddRadiusPeriod.explicit_common_odd_onset) bounds this starting index by $QB$. The timing identity transfers the comparison to the two least ticks. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-s22-previous-dimension-radius-step title="A shorter step from the preceding dimension's denominator bound" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/PreviousDimensionPeriod.physical_period_at_explicit_onset"}
Let $k\ge1$, and let $Q_j$ be the value of $Q$ above for $j$ axes. Under the same reachability, distance, and complete exact-cover conditions, take any odd radius $r\ge 2Q_kB+1$. At the least attainable ticks for widths $r+1$ and $r+2Q_{k-1}+1$, the timing errors satisfy $E(r+2Q_{k-1})=E(r)$. The bound $B$ here is the one for $k$ axes.
:::

At a homogeneous unit-box optimum, a vertex has at least one label at an endpoint, so at most $k-1$ labels are free. The lower-dimensional determinant bound clears the denominators of the optimal direction. This gives an eventual step. Advance both radii by the known common period until the shorter step applies, and carry the equality back to the original onset. For seven axes, $Q_6=360{,}360$, giving a step of $720{,}720$.

To check a proposed shift $2p$, the [finite-window criterion](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/UniformOddRadiusPeriod.physical_common_period_iff_sorted_threshold_window) reduces the test to nonempty inclusion-minimal covers represented by nonincreasing natural weights and a natural quota. The total weight of an axis subset reaches the quota exactly when the subset contains a row of the cover. For each such cover, choose one bijective listing and compare the grouped floor gaps at $2n+1$ and $2(n+p)+1$ for every $QB\le n<QB+Q$. This window contains one index from every residue class. The criterion asks whether $2p$ is a common eventual shift in the stated geometric scope.

## The least common period on six axes

On six axes every common eventual shift can be classified. The errors of three covers in different residue classes determine the least shift.

::: {.theorem #thm-s22-exact-six-axis-period title="Divisibility of common eventual steps on six axes" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SixAxisExactPeriod.physicalCommonPeriod_six_iff_dvd"}
Let $p$ be a natural number. A common index $K$ with the following property exists exactly when $60\mid p$. For every $n\ge K$, take any wall-free rectangle with six indexed bilateral axes and reachable target distance $D\ge6$, together with a complete listing of an exact cover. If least attainable ticks exist at widths $2n+2$ and $2(n+p)+2$, the errors at those ticks satisfy $E(2(n+p)+1)=E(2n+1)$.
:::

::: proof
At an optimal vertex of the homogeneous unit box, at least one label is at an endpoint. At most five labels are free, so $60$ clears the denominator of an optimal direction. Translating by twice the integral direction preserves odd grid labels. The floor of the real optimum and the grid optimum eventually have the same increment. Conversely, three reachable covers require the common radius shift to be divisible by $6$, $8$, and $10$. Their least common multiple is $120$. The full proof is checked by the Lean kernel.
:::

The radius shift is $2p$, so the least positive common radius shift is $120$.

::: {.theorem #thm-s22-common-shift-multiple-of-120 title="A necessary divisor in six or more axes" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/CommonPeriodAxisLift.every_common_period_above_six_dvd"}
Fix an axis count $k\ge6$ and a natural number $p$. Suppose a single index $K$ works for every wall-free rectangle with $k$ indexed bilateral axes and reachable target distance $D\ge k$, and for every complete listing of an exact cover. For each $n\ge K$, if both widths $2n+2$ and $2(n+p)+2$ have a least attainable tick, the errors at those ticks agree. Then the radius shift $2p$ is divisible by $120$.
:::

::: proof
Add an axis of zero threshold weight and omit it from every cover row. At an odd radius the optimal real and grid scores both decrease by one, so their floor gap is unchanged. Thus a common shift in the larger dimension must work in the smaller dimension. The six-axis classification gives the necessary factor $120$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-s22-six-axis-period-at-explicit-onset title="Step 120 from the explicit starting radius" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SixAxisExactPeriod.six_axis_period_at_explicit_onset"}
Under the same conditions on the six axes, reachability, distance, and complete exact cover, use $Q$ and $B$ for six axes. For every odd radius $r\ge 2QB+1$, the least attainable ticks at widths $r+1$ and $r+121$ both exist. At these ticks the errors satisfy $E(r+120)=E(r)$.
:::

::: proof
Advance both radii by the known step $2Q$ until step $120$ applies. Each advance preserves the error, so the equality also holds at the original radii. The full proof is checked by the Lean kernel.
:::

::: {.theorem #prob-s22-least-six-axis-period-onset title="The least starting radius for step 120 on six axes" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SixAxisSharpOnset.physical_step120_from_iff"}
Consider every reachable wall-free rectangle with six indexed bilateral axes, distance $D\ge6$, and a complete listing of an exact cover. At each odd radius $r\ge c$, compare the errors at the least attainable ticks for widths $r+1$ and $r+121$, when both ticks exist. The equality $E(r+120)=E(r)$ holds uniformly exactly for the natural cutoffs $c\ge6$. Thus the least uniform odd starting radius is $7$.
:::

::: proof
After removing redundant rows and sorting the threshold weights, the proof checks all 1,172 nonempty minimal covers in the six-axis inventory. For covers with a short translation, it checks the real and grid score bounds by residue class starting at the first odd radius at least $7$. The translation lengths divide $60$ in the index $n$ of the radius $r=2n+1$, giving a common radius shift of $120$. The example with weights $(7,3,3,3,1,1)$ and quota $9$ has $E(5)=1$ and $E(125)=0$, so the equality fails at radius $5$. The full proof is checked by the Lean kernel.
:::

## Common steps on seven axes

In the seven-axis unit box, an optimal vertex can be chosen with at most six free labels. The determinant of a six-by-six zero-one matrix has absolute value at most nine. This small-order bound comes from the classical maximal determinant problem. [Browne et al. (2021, §6)](https://arxiv.org/html/2104.06756v2#S6) discuss the corresponding order-seven sign matrices. The tighter bound lowers the integral scaling here to $\operatorname{lcm}(1,\ldots,9)=2520$.

::: {.theorem #thm-s22-seven-axis-step-5040 title="Step 5040 works from the explicit seven-axis onset" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SevenAxisBinaryMinorPeriod.physical_step5040_at_explicit_onset"}
Under the same reachability, distance $D\ge7$, and complete exact-cover conditions, use the original seven-axis values of $Q$ and $B$. For each odd radius $r\ge2QB+1$, compute the errors at the least attainable ticks for widths $r+1$ and $r+5041$. Then $E(r+5040)=E(r)$.
:::

::: {.theorem #prob-s22-higher-axis-step-120 title="Step 120 fails on seven axes" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SevenAxisStep120.refutes_step120"}
In the seven-axis scope of [@thm-s22-common-shift-multiple-of-120], step $120$ cannot be a common eventual radius shift. For any proposed common onset, there is a larger odd radius and a reachable exact cover whose errors differ at the least attainable ticks for widths $r+1$ and $r+121$.
:::

Use the cover with weights $(7,2,2,2,2,1,1)$ and quota $9$. At radius $14h+7$, attaining the real optimum $2h+1$ would force the weight-two labels to be even. Grid labels are all odd, so every signed sum of seven labels is odd. The optimal grid score is therefore at most $2h-1$, giving an error of at least $1$. At radius $14(h+9)+1$, the grid and real optima are $2(h+9)-1$ and $2(h+9)+1/7$, giving zero error. The two radii differ by $120$, and the discrepancy holds for every $h\ge1$. [Descent by one axis](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/CommonPeriodAxisLift.physical_common_period_of_succ) also rules out step $120$ in every higher dimension.

::: {.theorem #prob-s22-least-seven-axis-common-step title="The least common seven-axis step is 5040" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SevenAxisExactPeriod.physical_common_period_seven_iff"}
In the same seven-axis setting, let $p$ be a nonnegative integer. A single onset works for every rectangle and cover in this setting, so that $E(r+2p)=E(r)$ for every odd radius $r$ at or beyond that onset, if and only if $2520\mid p$. The two errors are evaluated at the least attainable ticks for widths $r+1$ and $r+2p+1$. The least positive common radius step is therefore $5040$.
:::

The quota-$9$ cover above forces the half-step to be divisible by $7$. The cover with weights $(8,7,6,5,4,3,2)$ and quota $18$ forces divisibility by $8$. The cover with weights $(9,7,6,4,4,2,1)$ and quota $17$ forces divisibility by $9$. In each case, if the half-step fails the divisibility condition, repeated shifts carry one radius residue class to another with a different error. Together with the factor $60$ from six axes, these conditions require the half-step to be divisible by $2520$. Iterating the error equality from the explicit onset in [@thm-s22-seven-axis-step-5040] proves sufficiency for every multiple.

::: {.theorem #prob-s22-least-seven-axis-onset title="Seven-axis step 5040 can change the error at radius 15" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SevenAxisRadiusFifteen.refutes_radius_fifteen"}
There is a reachable wall-free rectangle with exactly seven indexed bilateral axes, target distance at least seven, and a complete listing of an exact cover for which $E(5055)\ne E(15)$. The errors are evaluated at the least attainable ticks for widths $5056$ and $16$, respectively.
:::

Use the threshold cover with weights $(8,6,5,5,4,2,2)$ and quota $18$. At radius $15$, the real optimum is $15/2$ and the odd-grid optimum is $5$, so $E(15)=1$. At radius $5055$, the grid reaches at least $2527$ and the real optimum is at most $5055/2$, so $E(5055)=0$. This excludes every common cutoff at most $15$. The first possible odd radius is $17$.
