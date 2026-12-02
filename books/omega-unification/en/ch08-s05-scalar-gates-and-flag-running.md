# 8.5.5 Scalar Spectral Gates and Ordered-Flag Running Budgets {#sec-ou-ch08-scalar-gates-flag-running}

This continuation records two boundary results attached directly to [Section 8.5.4](ch08-flavor-boundaries-and-gates.md#sec-ou-ch08-dynamical-z3-higgs-blind-transfer-strong-cp) and the [open flavor horizon](ch08-flavor-boundaries-and-gates.md#prob-ou-ch08-common-flavor-law): the all-degree impossibility of fixed-frame scalar two-leg gates on the calibrated shell, and the ordered-flag `IC24` running-budget floors with and without one instantaneous doublet rotation.

## Fixed-frame scalar two-leg gate impossibility {#sec-ou-ch08-scalar-two-leg-impossibility}

On the unsoftened shell with the calibrated three-character Higgs profile and fixed anchored cyclic frames (specified in the tracking supplement, §2.1 and §6A Shell spectrum), scalar functional-calculus gates on the two Dirac legs cannot synthesize the exact up-quark benchmark matrix. At the first shell every bare up overlap has modulus above $127/1000$. The three prescribed nonzero diagonal entries force every leg factor to be nonzero, so every off-diagonal entry survives. This excludes every scalar degree for the fixed-frame matrix prescription; synthesis with free frames or specified only by masses and mixing invariants remains open. [#3814](https://github.com/the-omega-institute/trureturing-books/issues/3814#issuecomment-7338716255)

To test the open synthesis problem using mixing observables, consider two windows, each with one Cayley gate. Use the same height units and family labels, and write $W_r(h)=U_r^\dagger\operatorname{Ad}(h+\lambda_r n_r)V_r$ for $h>0$. Each window has its own fixed unitary mass frames $U_r,V_r$, fixed real unit axis $n_r$, and positive scale $\lambda_r$. Pair a clock click and a flavor transition at the same height. Given $h$, assume that they are independent, with respective probabilities $k_j(h)=h^2/(h^2+j^2A^2)$ and $P_{r,ab}(h)=|(W_r)_{ab}|^2$. The joint mean is $\mathbb E_q[k_jP_{r,ab}]$, with the same calibrated clock scale $A>0$ and height law $q$ in both windows. [Shared arithmetic clock](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)

For rational quaternions the homogeneous adjoint formula is $\operatorname{Ad}(p)v=pv\bar p/\lVert p\rVert^2$. [Omega Math §5.3](https://github.com/the-omega-institute/trureturing-books/blob/4f2ed78f3d8de0b57b69f7fc4128123a9871e3cb/books/omega-math/zh/ch05-rational-cayley-rotations.md#L189)

Over the reals, set $u=\lambda_r n_r$ and use $uv=-u\cdot v+u\times v$ to expand $(h+u)v(h-u)$. Its vector part is $(h^2-\lVert u\rVert^2)v+2h(u\times v)+2(u\cdot v)u$. Dividing by $h^2+\lambda_r^2$ gives the rotation. Quaternion norm multiplicativity makes it orthogonal. The fixed unitary frames preserve unitarity and leave the entry numerators of degree at most two in $h$. Multiplying each numerator by the polynomial with conjugated coefficients gives $P_{r,ab}$ with a real numerator of degree at most four over $(h^2+\lambda_r^2)^2$.

For any nonzero difference $f=P_{1,ab}-P_{2,ab}$, the common denominator is positive and the numerator has degree at most eight. Let $b_1,\ldots,b_m$ be the positive roots of odd multiplicity of that numerator and set

$$
Q(h)=\pm\frac{\prod_{\ell=1}^m(h^2-b_\ell^2)}{\prod_{j=1}^8(h^2+j^2A^2)}.
$$

Choose the sign so $fQ\ge0$, since $f$ and $Q$ change sign at exactly the same positive heights. Partial fractions in $h^2$ express $Q$ in the span of $1,k_1,\ldots,k_8$, using $(h^2+j^2A^2)^{-1}=(1-k_j)/(j^2A^2)$. Equality of the ordinary mean and all eight joint means forces $\mathbb E_q[fQ]=0$. With at least nine distinct support heights, one lies outside the roots of the numerator and has a neighborhood of positive probability where $fQ>0$. This contradiction gives $f\equiv0$.

Apply the test to the upper-left $2\times2$ block. Unit row and column sums then give equality of all nine squared moduli at every positive height. Distinct scales would give coprime denominators, so each common squared modulus would be a polynomial, necessarily constant by the numerator degree bound. Thus any squared modulus that varies with height forces $\lambda_1=\lambda_2$. The shell action still has to yield the mass frames, the single gate, the common height law, and the conditional joint response. Distinguishing CP conjugates also requires a signed observable that changes under conjugation.

## Ordered-flag running budgets under `IC24` {#sec-ou-ch08-ic24-flag-running-budgets}

Under the pairwise high-scale unitary alignment in one common ambient identification defined in [Section 8.5](ch08-flavor-boundaries-and-gates.md#prob-ou-ch08-common-flavor-law), the variational running integrand $\|[K,\Lambda]\|_{\mathrm{op}}/\delta$ is minimized at equal constant spacing by $\|[K,\mathrm{diag}(0,1,2)]\|_{\mathrm{op}}$.

Under the same high-scale alignment, the IC24 windows give a smooth sum budget above $0.5948$ radians when all four simple-spectrum frames run continuously. If one sector undergoes a single instantaneous doublet rotation away from which the segments remain simple and smooth, its untouched eigenline still supplies an entire row or column of comparisons. Under that same high-scale alignment, the smooth sum budget then exceeds $0.353$ radians, and the larger smooth pair budget exceeds $0.1765$ radians. [#3814](https://github.com/the-omega-institute/trureturing-books/issues/3814#issuecomment-7338716255)
