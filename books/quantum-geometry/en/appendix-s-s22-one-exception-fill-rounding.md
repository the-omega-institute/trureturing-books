# S.22 Fill-Time Rounding with One Exceptional Pattern {#sec-appendix-s-22}

This appendix gives the score bound used in [§38.48.2](ch38-s48-s02-frozen-anchors-elevator-and-renormalization.md#sec-ch38-48-2).

::: {.theorem #thm-ch38-one-exception-residue-loss lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/OneExceptionResidueLoss.single_exception_residue_loss" title="A score bound with one exceptional membership pattern"}
At any natural radius, fix a complete nonempty order of the cover rows and designate one occupied membership pattern. Suppose every other occupied pattern changes at most twice. For each feasible real grouped threshold $s$ there is an attainable integer grid threshold $p\ge s-3$. If the original row offsets agree modulo four, the same $p$ satisfies $p\ge s-1$.
:::

::: {.proof}
After reflection, subtract the oriented root offset from all rows. Each offset difference is a multiple of four plus a remainder in $\{0,2\}$. Removing the remainders costs at most two score points. Round the designated count, then solve the remaining interval problem on the resulting slice. This costs at most one further point. Adding back the common offset cancels its initial subtraction. Restoring the nonnegative remainders preserves the lower bound. When the original offsets agree modulo four, the remainders are zero.
:::

At odd radius in the wall-free rectangle of §38.48.2, suppose feasible signs exist, $D\ge k$, every cover row is feasible, every feasible positive set contains a cover row, and an attainable tick exists at width $r+1$. Let $s$ be the real optimum and $p_*$ the exact grid optimum. The integer witnesses are feasible in the real box, so $0\le s-p_*\le3$. The exact tick numerator $2(r+1)D-kr+p_*$ is even. Dividing by two and taking the nonnegative floor can therefore make the real estimate at most one tick later than the least attainable tick. If all row offsets agree modulo four, $s-p_*\le1$ makes the two ticks equal. Whether equality always holds for one exceptional pattern with mixed residues in natural-threshold covers remains open.
