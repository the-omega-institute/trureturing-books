# Stability of native gate timing

## Stability under a weighted tail bound

`ARGUED` Keep the native sector angle $\beta=\pi/3$ and speed cap $B>0$. Write $a=\beta/B$ for the minimum sector time and choose a common upper bound $b$ on sector times. Consider the signed difference $\nu$ of two probability laws on the actual zero ordinates. Assume for $\alpha,L>0$ and all $G\ge G_0$ that
$$
\int_{\gamma>G}\gamma\,d|\nu|(\gamma)\le LG^{-\alpha}.
$$
The relative synchronization coefficient is $\Delta J_B=M\int F_B(\gamma)d\nu(\gamma)$, where $F_B(\gamma)=\gamma^2/\sqrt{\gamma^2+B^2}$. If one individual finite part exists, both exist and their difference equals $\Delta J_B$.

Let $D$ be the difference of the first-transition survival curves. The signed sector-time measure is $wD''(dw)$. Since $\gamma=\beta/\sqrt{w^2-a^2}$, the response weight for $D''$ is $g(w)=wF_B(\gamma)=Ba^2/\sqrt{w^2-a^2}$. Set $w_G=W(G)$ and define $g_G$ to equal $g$ above $w_G$ and its affine tangent below $w_G$. The function $g$ is positive, decreasing and convex. Thus $0\le g_G\le g$ for $w>a$. The error from this replacement is bounded by $LG^{-\alpha}$ in $\Delta J_B/M$, because it affects only $\gamma>G$ and $F_B(\gamma)\le\gamma$.

With $D$ continued by zero after $b$, integration by parts gives
$$
\int_{[a,b]}g_G(w)\,D''(dw)
=-g_G(a)D'(a-)+g'_G(a)D(a)+\int_a^b g''_G(w)D(w)\,dw.
$$
The upper boundary is zero with the right derivative after $b$. On $[0,a]$ the survival difference is linear through zero, giving $D'(a-)=D(a)/a$. The tangent splice is $C^1$. Since $w_G-a=O_B(G^{-2})$, one has $g(w_G)=O_B(G)$, $g'(w_G)=O_B(G^3)$ and $g_G(a)=O_B(G)$. Also $\int_a^b|g''_G|\le-g'(w_G)=O_B(G^3)$. If $\epsilon=\|D\|_{[a,b],\infty}$, these estimates give $|\Delta J_B|/M\le C(B)\epsilon G^3+LG^{-\alpha}$. Choosing $G$ of order $(L/\epsilon)^{1/(\alpha+3)}$ bounds the error by order $M L^{3/(\alpha+3)}\epsilon^{\alpha/(\alpha+3)}$.

This rate is achieved by positive reweightings of the actual law. Move probability $\delta_G=(L/10)(8G)^{-\alpha}/G$ from $[G,2G]$ to $[4G,8G]$, proportionally inside both blocks. The whole weighted variation is at most $10G\delta_G=L(8G)^{-\alpha}$ and the shift is supported below $8G$, so the tail bound holds at every cutoff. The block masses exceed $\delta_G$ by factors tending to infinity. The finite-part change has order $M\delta_G G$. The survival difference has order $\delta_G G^{-2}$. The upper bound follows from the uniform shift bound for two sector times. At $t=a$ neither block has completed a sector, and the two conditional averages of $a/W$ differ by order $G^{-2}$ because the two sector-time intervals are separated. Eliminating $G$ yields the matching order.

## Error from finitely many exact timestamps

Take the arithmetic law as a known reference with normalized spectrum and finite part $J_B$. The upper estimators below use the reference expectation of their score and the reference finite part. Numerical errors in these two quantities enter additively, with the expectation error multiplied by $M$. The minimax mean absolute error is taken over positive reweightings satisfying the weighted-tail bound relative to this reference.

With one exact first-transition timestamp per run, define
$$
Y_G(T)=g'_G(T)+(g_G(0)/a)\mathbf1_{T\le a}.
$$
Conditional on $W=w$, uniform integration of $g'_G$ gives $(g_G(w)-g_G(0))/w$ and $\Pr(T\le a\mid W=w)=a/w$. Thus the score has mean $g_G(w)/w$. Center the sample mean at the reference score expectation, multiply by $M$, and add the reference finite part.

For $T\le a$, the score is exactly $g_G(a)/a=O_B(G)$ by the affine extension. For $a<T\le w_G$, it is $O_B(G^3)$ over width $O_B(G^{-2})$. Above $w_G$, it is $O_B((T-a)^{-3/2})$. The density of $T$ is at most $1/a$, so the variance is $O_B(G^4)$. Together with the bias $LG^{-\alpha}$, choosing $G$ of order $(L\sqrt n)^{1/(\alpha+2)}$ gives mean absolute error of order at most $M L^{2/(\alpha+2)}n^{-\alpha/(2\alpha+4)}$. For a lower bound, the block shift above has squared Hellinger distance $O_B(\delta_G^2/G^2)$ in one timestamp. At the chosen cutoff with a sufficiently large constant the product distance stays bounded away from one. A two-point testing bound for mean absolute error then gives the matching order from the finite-part gap $M\delta_G G$.

With two consecutive exact timestamps per run, their difference determines $W$ and hence $\Gamma$. Use the clipped score $F_B(\min(\Gamma,G))$, centered and normalized against the reference as above. Its bias is bounded by $LG^{-\alpha}$ before multiplication by $M$. The candidate tail is bounded by the reference tail plus $Lx^{-1-\alpha}$ for $x\ge G_0$. Since the reference tail is $O(\log x/x)$, integration of $2x\Pr(\Gamma>x)$ up to $G$ bounds the second moment by $O(G\log G)$ for fixed $L,\alpha,G_0$. Thus the choice $G$ of order $(L^2n/\log n)^{1/(2\alpha+1)}$ gives mean absolute error of order at most $M L^{1/(2\alpha+1)}(\log n/n)^{\alpha/(2\alpha+1)}$. In this observation mode the two-law squared Hellinger distance is the spectral one, of order $\delta_G^2/(\log G/G)$. At the chosen cutoff with a large constant the same testing bound gives the matching order.

## Rounding consecutive gate timestamps

`ARGUED` Use the original six waist sectors and keep the same ordinate throughout each run. Write $\Delta$ for the grid spacing, with $0<\Delta<a=\beta/B$. Draw an independent uniform grid origin in $[0,\Delta)$ for each run. Round both registered transition times up to this common grid and retain just their difference $Y$. If $W=k\Delta+r$, where $0\le r<\Delta$, then
$$
\Pr(Y=(k+1)\Delta\mid W)=r/\Delta,\qquad
\Pr(Y=k\Delta\mid W)=1-r/\Delta .
$$
Indeed, after averaging over the grid origin the first transition has uniform phase relative to the grid, and the rounded difference adds one tick exactly on an interval of phase length $r$. The consecutive changes remain detectable at this spacing even if the initial partial sector is short. A first or last grid interval can use a registered crossing; the formula requires both transitions to be rounded to the same grid.

Let $J_B=C_B/B$ and use the arithmetic law as a known reference. Assume the signed difference $\nu$ of a candidate probability law from that reference satisfies $\int_{\gamma>G}\gamma\,d|\nu|\le LG^{-\alpha}$ for every $G\ge G_0$. For fixed $B,L,G_0$ and $0<\alpha\le4$, the minimax mean absolute error from $n$ independent rounded differences has order
$$
M\max\!\left\{
 L^{1/(2\alpha+1)}\left(\frac{\log n}{n}\right)^{\alpha/(2\alpha+1)},
 \ \begin{cases}
 L\Delta^{\alpha/2},&0<\alpha<4,\\
 L\Delta^2\log(1/\Delta),&\alpha=4 .
 \end{cases}
 \right\}
$$
as $n\to\infty$ and $\Delta\downarrow0$. The second term persists with the exact distribution of $Y$.

### Clipped scores and interpolation error

For $\gamma=\beta/\sqrt{w^2-a^2}$ write
$$
f(w)=\frac{\gamma^2}{\sqrt{\gamma^2+B^2}}
=\frac{Ba^2}{w\sqrt{w^2-a^2}}.
$$
For large $G$ extend $f$ below $w_G=W(G)$ by the tangent at $w_G$ and denote the result by $f_G$. Use the score $f_G(Y)$, center its sample average at the known reference expectation, multiply by $M$, and add the reference finite part. Its conditional mean is the linear interpolation of $f_G$ on the grid. Fix a sufficiently small constant $c_B>0$ and restrict $G\le c_B\Delta^{-1/2}$. Then $\Delta\le(w_G-a)/4$. On the part of a grid cell above $w_G$, the product formula for $f$ gives $0<f''(w)\le C(B)(w-a)^{-5/2}$ for $a<w\le b+1$. Below $w_G$ the derivative is constant and the splice is $C^1$. For any $w=W(\gamma)$ the cell error is bounded by $C(B)\Delta^2\min(\gamma,G)^5$, because the distance from $a$ on the curved part of the cell is comparable to $\max(w-a,w_G-a)$. The score itself is bounded by $C(B)\min(\gamma,G)$ conditional on $\gamma$. For $w$ above the splice use the same distance comparison. For $w$ below it use $|f'(w_G)|=O_B(G^3)$ and $|w_G-Y|\le w_G-a+\Delta=O_B(G^{-2})$.

The tangent remains between zero and $f$ on $(a,w_G]$, so the clipping cost against $\nu$ is at most $LG^{-\alpha}$. For interpolation use
$$
\int \min(\gamma,G)^5\,d|\nu|
 \le 2G_0^5+L G_0^{4-\alpha}
      +4L\int_{G_0}^G x^{3-\alpha}dx .
$$
To see this, integrate $\min(\gamma,G)^5/\gamma$ against the weighted variation $\gamma d|\nu|$. Above $G_0$ this integrand is bounded by $\min(\gamma,G)^4$, whose layer integral uses the tail hypothesis. Below $G_0$ use the total variation bound two. The additional interpolation bias is therefore at most $C(B)\Delta^2$ times this display. The candidate tail is $O(\log x/x)+Lx^{-1-\alpha}$ for large $x$, so the score variance is $O(G\log G)$. Take $G$ of order the smaller of $(L^2 n/\log n)^{1/(2\alpha+1)}$ and $c_B\Delta^{-1/2}$ to obtain the upper bound.

### Same rounded law on the actual support

Each open grid cell has two neighboring recorded values. Two signed changes of mass and first moment in that cell which both vanish leave all recorded probabilities unchanged. To construct a nonzero such change, take three separated subintervals inside a cell, each of length a fixed fraction of $\Delta$. Form one normalized arithmetic block law in each subinterval. Replace $\delta$ times the middle block law by the mixture of the outer block laws with the same mean sector time. The coefficients are positive because the three supports are ordered. If $f''\ge\kappa$ on the cell, the response is at least $c\,\delta\kappa\Delta^2$. For example, compare with the affine chord through the inner boundaries of the outer subintervals. Convexity puts $f$ above the chord in the outer subintervals. In the middle, the chord exceeds $f$ by at least $c\,\kappa\Delta^2$. The chord's expectation cancels by the mass and first-moment constraints.

Write $R$ for a lower ordinate scale and choose a grid cell wholly inside $(W(2R),W(R))$. Such a cell exists when the interval has length at least $4\Delta$. The relation $W(\gamma)=a\sqrt{1+B^2/\gamma^2}$ gives $|W'|\asymp_B R^{-3}$ there, so each subinterval corresponds to an ordinate interval of length $\asymp_B \Delta R^3$. Also $f''\asymp_B R^5$ throughout the cell. For $R\asymp_B\Delta^{-1/2}$ with sufficiently small constant, each of the three intervals has reference mass $\asymp_B\log R/R$ by the Riemann–von Mangoldt count and the weights $a_\gamma/M$. Set $\delta=c_\alpha L R^{-1-\alpha}$ with sufficiently small $c_\alpha>0$. Positivity follows from $\delta=o(\log R/R)$. The weighted variation is at most $4R\delta$ and the signed change is supported in $[R,2R]$, giving the tail bound. The finite-part change is at least a constant times $M L\Delta^2R^{4-\alpha}$. This gives the claimed floor for $0<\alpha<4$.

For $\alpha=4$, carry out one such shift in each dyadic shell from $R\asymp\Delta^{-2/5}$ up to $c_B\Delta^{-1/2}$. The subintervals have ordinate width at least a constant times $\Delta R^3$, which tends to infinity and is $o(R)$ or at most a fixed fraction of $R$. The count main term on each subinterval dominates the $O(\log^2 R)$ endpoint error, so one actual atom suffices in each subinterval. Each reference atom has mass at least a constant times $R^{-2}$, which exceeds $\delta=c L R^{-5}$ for sufficiently small $\Delta$. The aggregate weighted tail at cutoff $X$ is bounded by $\sum_{2R\ge X}4R\delta$, at most $L X^{-4}$ for small fixed $c$ by geometric summation. Each scale contributes with the same sign at least a constant times $ML\Delta^2$, and there are order $\log(1/\Delta)$ scales. All the rounded probabilities still agree exactly.

For the sampling lower bound, the rounded difference is a randomized function of the exact sector time. Applying the experiment to the exact-timing two-point lower bound cannot increase the statistical distance. Taking the larger of that lower bound and the same-law construction proves the stated rate.

### Steeper tails and ordinate spacing

For $\alpha>4$, consider the ambiguity when the law of $Y$ is known exactly. Its upper bound is $o(\Delta^2)$ on the actual ordinate support. For each fixed $R>G_0$, the distinct durations with $\gamma\le R$ form a finite set with positive separation from every other duration, including the accumulation point $a$. For small enough $\Delta$, change the score values at the two grid nodes adjacent to each of those durations to its exact score. If a duration is aligned to a node, change just that node. No other admissible duration uses those nodes. The residual interpolation bias only uses $\gamma>R$ and is bounded by $C(B,\alpha)L\Delta^2 R^{4-\alpha}$ using the weighted tail. With $G\asymp_B\Delta^{-1/2}$ the clipping error is $O(L\Delta^{\alpha/2})$. First let $\Delta\downarrow0$ and then let $R\to\infty$ to obtain the stated upper bound.

The one-cell construction also gives a lower bound of order at least
$$
ML\,\Delta^{(\alpha+2)/3}
       \bigl[\log\log(1/\Delta)\bigr]^{(\alpha-4)/3}.
$$
Take $R=K[\Delta\log\log(1/\Delta)]^{-1/3}$ with sufficiently large fixed $K$. Each of the three subintervals maps to an ordinate interval of length $\asymp_B\Delta R^3$. The main count increment is a constant times $K^3\log R/\log\log R$. It dominates the endpoint error $O(\log R/\log\log R)$ from the zero-counting bound under the critical-line theorem. Each subinterval therefore contains a chosen actual ordinate. Its reference mass of order at least $R^{-2}$ suffices for a shift $\delta=c_\alpha L R^{-1-\alpha}$. The same affine cancellation gives a finite-part gap of order at least $ML\Delta^2R^{4-\alpha}$. The gap between these bounds leaves a quantitative question on the spacing of actual ordinates. [Carneiro, Chandee and Milinovich, Theorem 2](https://arxiv.org/pdf/1309.1526#page=2)
