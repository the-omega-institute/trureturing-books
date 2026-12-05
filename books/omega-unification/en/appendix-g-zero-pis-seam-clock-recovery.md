# Recovering Clocks and Readouts at the Native Seam

## Recovering the overlap clock with unknown leg speeds {#ou-zero-pis-native-variable-speed-height}

A fixed Hopf height still determines the six overlap counts when the speed may change at every literal gate join. Assume a complete acute word at the actual seam or either of the two calibrated Hopf-matching phases. The round speed is constant within each leg and lies in $[v_+/2,v_+]$. Only $v_+$ is used by the decoder. Use normalized time $s=v_+(t-t_0)$ on the known complete interval $[0,S]$. Take height samples at the fixed times $0,h,2h,\ldots,\lfloor S/h\rfloor h$ with $0<h\le0.1$. If the height error at acquisition is at most $\epsilon$ and the normalized timestamp error is at most $\eta$, each sample is within $\mu=\epsilon+2\eta$ of its true height at the nominal time. This follows from the global $2$-Lipschitz bound and assumes every actual sample stays on the word.

### Five consecutive heights determine the local speed and type

On one leg let $p=v/v_+$ be its unknown normalized speed. Its height has the form
$$
 x(s)=a+b\cos(2ps+\beta),\qquad 0.112<b\le1.
$$
The interval catalogue encloses the pairs $(a,b^2)$ for all acute literal arcs. At each of the three phases their distance between different types in the maximum norm exceeds $0.0145$. All leg angles satisfy $0.4559<\theta_k<\pi/2$. The bounds use the actual arcs at the chosen phase. [Height signatures and the calibrated turn phases](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-native-height-signatures)

Put $\delta=2ph\in[h,2h]$, $c=\cos\delta$, and index five consecutive samples from $0$ to $4$. Their exact successive differences $d_0,\ldots,d_3$ satisfy $d_{j-1}+d_{j+1}=2c\,d_j$ for $j=1,2$. The two middle differences are sine values at phases separated by $\delta$, each with amplitude $2b\sin(\delta/2)$. For any $\phi$, $\sin^2\phi+\sin^2(\phi+\delta)\ge1-\cos\delta$. Therefore $\max(|d_1|,|d_2|)\ge2b\sin^2(\delta/2)>0.05h^2$.

Use the middle recorded difference of larger magnitude in the recurrence quotient, then clip the quotient into $[\cos(2h),\cos h]$ to obtain $\widehat c$. If $\mu\le h^2/2000$, the chosen recorded denominator difference has magnitude at least $0.049h^2$. The residual of the recorded recurrence evaluated at $c$ is at most $8\mu$. It follows that
$$
 |\widehat c-c|\le100\mu/h^2,\qquad
 \left|\widehat p-p\right|\le 100\mu/h^4,\qquad
 \widehat p=\frac{\arccos(\widehat c)}{2h}.
$$
Here the second bound follows from $\sin h\ge h/2$. With the middle three measured heights $y_-,y_0,y_+$, set
$$
 \widehat a=y_0+\frac{y_-+y_+-2y_0}{2(1-\widehat c)},\qquad
 \widehat U=y_0-\widehat a,\qquad
 \widehat V=\frac{y_+-y_-}{2\sin(\arccos\widehat c)}.
$$
Let $U,V$ denote the exact amplitude components from the same three heights and the true $c$. Since $1-\widehat c\ge h^2/3$ and $|U|,|V|\le1$, the center and in-phase errors are at most $310\mu/h^4$ and $311\mu/h^4$. For the quadrature error, the measured numerator contributes at most $2\mu/h$. The sine-denominator change contributes at most $400\mu/h^4$ by the speed bound and the Lipschitz bound for sine. Thus the amplitude-vector error is at most $510\mu/h^4$. If $\mu/h^4\le1/150000$, the squared-amplitude error is at most $2(510/150000)+(510/150000)^2<0.00725$, and the center error is smaller still. The nearest catalogue type is unique on every window contained within a leg.

### Finite reconstruction and the matched turns

The catalogue also has 44 distinct exact centers $a$, separated by more than $0.00049$ at each phase. As a function of the seam parameter, each center is a quotient of polynomials of degree at most six. Agreement at thirteen distinct rational arguments therefore identifies equal center functions by cross multiplication. The replay then checks separation of the resulting representatives at the actual parameters.

Choose $0<h\le0.1$ and $\mu\le h^4/1500000$. The center error is below $0.000245$, so the catalogue recovers the exact center. Use the recurrence
$$
 x_{j-1}+x_{j+1}-2a=2c(x_j-a)
$$
on the larger of the two adjacent centered heights in the five-point window. Their maximum absolute exact value is at least $b\sin(\delta/2)>0.055h$. The larger recorded value has magnitude at least $0.054h$, and the recurrence residual is at most $4\mu$. After clipping as before, the refined speed error is at most $38\mu/h^3\le h/150$. Thus one can take $h=(1500000\mu)^{1/4}$ whenever this is at most $0.1$.

Assign each grid point's estimate to the surrounding time cell of radius $h/2$, intersected with $[0,S]$. Assign an arbitrary type and speed in the calibrated range if a five-sample window is unavailable or fails to return a unique type or center. Assign the same default on any uncovered terminal strip. Every point farther than $5h/2$ from the endpoints and joins has a cell whose five-sample window lies entirely on its leg. The exceptional set has measure at most $5Nh$ for an $N$-leg word.

For type $k$ the true integral of $p/\theta_k$ over the legs of that type is its integer count $n_k$. Let $\widehat n_k$ be the corresponding finite sum with the estimated types and speeds. The integrands differ by at most $h/(150\theta_k)$ outside the exceptional set and by at most $1/\theta_k$ everywhere. Since $S\le\pi N$,
$$
 |\widehat n_k-n_k|\le\frac{5Nh+hS/150}{\theta_k}
                         \le\frac{5.03Nh}{\theta_k}.
$$
With any upper bound $B\ge N$, choose $h<\theta_{\min}/(10.06B)$ and the stated sampling accuracy. Rounding all six sums recovers the exact clock $-K\sum_k n_k\log c_k$. The estimate counts repeated types even if a boundary between them is invisible in the scalar height. At either matched phase the resulting clocks for the one-turn and two-turn words differ by $K\log\rho$ under the original matching hypotheses. They can therefore be fed into the fixed-cutoff phase comparison. The count bound uses piecewise-constant leg speeds in the specified range and a uniformly bounded running timestamp error. [Matched-turn Gaussian comparison](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-native-height-gaussian-comparison)

### The fourth-power local noise scale

From the common normalized start $(1+ti)/\sqrt{1+t^2}$, use literal addresses $0$ and $33$ in zero-based order. The two overlaps are $1/(1+t^2)$ and $t/(1+t^2)$. Their heights at normalized speed $p_j$ are $1-2A_j\sin^2(p_j s)$, where
$$
 A_1=\frac{1+t^2}{2+t^2},\qquad
 A_2=\frac{t^2(1+t^2)}{1+t^2+t^4}.
$$
At each of the three calibrated phases the exact ratio $A_1/A_2$ lies between $1$ and $4$. Hence the admissible speeds $p_1=\sqrt{A_2/A_1}$ and $p_2=1$ make the heights agree through cubic order at their common start. The coefficient of $s^4$ in the second height minus the first is $(2/3)A_2(1-p_1^2)>0$. On any sufficiently short window $[0,L]$, the two entire height traces differ by $O(L^4)$, so their midpoint trace can be reported for either type with error $O(L^4)$. Together with the five-height bound this gives the local discrimination scale $h^4$ up to constants for windows of length $4h$.

`CERT` The replay checks the numerical bounds for all 2304 acute arcs at each of the three phases and verifies the two short-window height identities symbolically. It also recovers two occurrences of every type on a finite noisy twelve-leg trace with a different speed on each leg, at each phase.
