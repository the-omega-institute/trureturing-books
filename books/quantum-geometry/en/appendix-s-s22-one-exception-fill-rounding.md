# S.22 Fill-Time Rounding with One Exceptional Pattern {#sec-appendix-s-22}

This appendix gives the score bound used in [§38.48.2](ch38-s48-s02-frozen-anchors-elevator-and-renormalization.md#sec-ch38-48-2).

::: {.theorem #thm-ch38-one-exception-residue-loss lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/OneExceptionResidueLoss.single_exception_residue_loss" title="A score bound with one exceptional membership pattern"}
At any natural radius, fix a complete nonempty order of the cover rows and designate one occupied membership pattern. Suppose every other occupied pattern changes at most twice. For each feasible real grouped threshold $s$ there is an attainable integer grid threshold $p\ge s-3$. If the original row offsets agree modulo four, the same $p$ satisfies $p\ge s-1$.
:::

::: {.proof}
After reflection, subtract the oriented root offset from all rows. Each offset difference is a multiple of four plus a remainder in $\{0,2\}$. Removing the remainders costs at most two score points. Round the designated count, then solve the remaining interval problem on the resulting slice. This costs at most one further point. Adding back the common offset cancels its initial subtraction. Restoring the nonnegative remainders preserves the lower bound. When the original offsets agree modulo four, the remainders are zero.
:::

At odd radius in the wall-free rectangle of §38.48.2, suppose feasible signs exist, $D\ge k$, every cover row is feasible, every feasible positive set contains a cover row, and an attainable tick exists at width $r+1$. Let $s$ be the real optimum and $p_*$ the exact grid optimum. The integer witnesses are feasible in the real box, so $0\le s-p_*\le3$. The exact tick numerator $2(r+1)D-kr+p_*$ is even. Dividing by two and taking the nonnegative floor can therefore make the real estimate at most one tick later than the least attainable tick. If all row offsets agree modulo four, $s-p_*\le1$ makes the two ticks equal.

The one-tick bound is attained with mixed residues. Take five axes, radius three, left margins all one, right margins $(3,4,4,6,2)$, and distance $13$. Checking the 32 positive sets gives the minimal winning rows $012,13,23,034$ for weights $(2,3,3,5,1)$ and quota eight. Their membership columns change $(2,1,3,1,1)$ times in that order.

The sum of the four row scores at labels $x$ is $2(x_3-x_4)\le4$, and labels $(1,2,2,3,1)$ give score one in every row. If a grid point achieved one on every row or more, all four scores would have to equal one, with $x_3=3$ and $x_4=1$. Comparing the scores of rows $13$ and $23$ gives $x_1=x_2$. Substituting this into row $13$ gives $x_0=1$, and row $012$ then gives $x_1=x_2=2$. The grid labels are odd, so its best score is at most minus one. Labels $(1,1,1,3,1)$ attain minus one. The exact grid timing formula gives $44$, whereas flooring the real-score formula gives $45$.
