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

## Recovering the spectrum when the grid origin is retained

`ARGUED` On the same native gate paths, let $W\in(a,b]$ be one sector duration and let the first transition time $T$ be uniform in $[0,W]$ conditional on $W$. Choose the grid origin $U$ independently and uniformly in $[0,\Delta)$. Keep $U$ together with the difference $Y$ of the two consecutive timestamps rounded up to that grid. For any fixed $0<\Delta<a$, the exact joint law of $(U,Y)$ determines the entire law $Q$ of $W$. The map $\gamma=\beta/\sqrt{W^2-a^2}$ then recovers the proper-time spectral weights.

For a grid cell $(k\Delta,(k+1)\Delta)$ define the conditional probability
$$
H_k(u)=\Pr\bigl(Y\ge(k+1)\Delta\mid U=u\bigr),\qquad 0\le u<\Delta.
$$
Write $w=k\Delta+r$ for a duration in that cell. Given $w,u$, the event occurs when $T$ is in the interval $(u-r,u)$ modulo $\Delta$, up to endpoints of zero probability. The $k$ full periods in $[0,w]$ contribute length $kr$. Its final interval of length $r$ contributes the periodic triangle
$$
\tau_r(u)=\sum_{j\in\mathbb Z}\bigl(r-|u+j\Delta-r|\bigr)_+.
$$
Thus the conditional probability given $w,u$ is $(kr+\tau_r(u))/w$. Durations $w\le k\Delta$ always give zero and durations $w\ge(k+1)\Delta$ always give one. In particular all $H_k$ are continuous and the joint law specifies them even at individual grid phases.

Let $\eta_k$ be the measure on $(0,\Delta)$ obtained from $dQ(w)/w$ in the open cell by translating $w$ by $-k\Delta$. Regard $\eta_k$ as a measure on the circle of length $\Delta$ with zero mass at its origin. Denote the map $r\mapsto2r\bmod\Delta$ by $D$. Twice differentiating the triangles as periodic distributions gives
$$
H_k''=\eta_k((0,\Delta))\delta_0-2\eta_k+D_*\eta_k .
$$
The derivative can be read off from the triangle's three slope changes at $0,r,2r$ before periodization. For $\zeta_k=\eta_k-\eta_k((0,\Delta))\delta_0$ and $D(0)=0$, the right side is $(D_*-2I)\zeta_k$. The pushforward has norm at most one on finite signed measures in total variation. The Neumann series therefore converges in total variation and gives
$$
\zeta_k=-\frac12\sum_{j=0}^\infty 2^{-j}D_*^{\,j}H_k'' .
$$
Restrict away from zero, translate back and multiply by $w$ to recover $Q$ on the open cell. Recover any mass at a grid point $k\Delta$ by subtracting the reconstructed open-cell contributions to $\Pr(Y=k\Delta)$. For such an aligned duration the recorded difference is exactly $k\Delta$. The support is bounded, so only finitely many cells and aligned points enter this reconstruction.

For two laws the difference of the recovered open-cell measures $\eta_k$ has total variation at most that of the difference of $H_k''$. This follows by summing the inverse norms and restricting the measure. The bound takes the second derivative of the phase probability as its data norm. If the instrument logs the first rounded timestamp as an absolute real time, that timestamp alone has distribution $T+E$ with $E$ independent and uniform in $[0,\Delta]$. Its density is $(F_T(x)-F_T(x-\Delta))/\Delta$ with $F_T$ the distribution function of $T$. A finite telescoping sum at $x,x-\Delta,\ldots$ recovers $F_T(x)$ for each $x\ge0$. The first-transition formula then recovers $Q$.

### Stability from phase probabilities

Consider two probability laws with signed spectral difference $\nu$ satisfying $\int_{\gamma>G}\gamma\,d|\nu|\le LG^{-\alpha}$ above a fixed cutoff. Let $\epsilon$ be the maximum over grid thresholds of the uniform difference of their phase probability curves. For fixed $\Delta,B,L,\alpha$ and small $\epsilon$, the corresponding difference in $J_B=C_B/B$ satisfies
$$
|\Delta J_B|=O_{B,\Delta,\alpha}\!\left(
M L^{2/(\alpha+2)}\epsilon^{\alpha/(2\alpha+4)}
\right).
$$
For the proof, clip the score $f(w)=Ba^2/(w\sqrt{w^2-a^2})$ to the constant $f(w_G)$ for $w\le w_G=W(G)$ and call the clipped score $f_G$. Its clipping cost in $\Delta J_B/M$ is bounded by $LG^{-\alpha}$. The nodal statistic $f_G(Y)$ gives the linear interpolation $I_\Delta f_G$ as its conditional expectation after averaging $U$. Its difference of expectations is $O_{B,\Delta}(\epsilon G)$ because the marginal probabilities are differences of adjacent averaged thresholds and there are finitely many relevant thresholds.

The missing score inside the $k$th cell is the integral against $\eta_k$ of $\psi_k(r)=w[f_G(w)-I_\Delta f_G(w)]$, where $w=k\Delta+r$. This function vanishes at both cell endpoints. Its periodic extension has $\|\psi_k\|_\infty=O_{B,\Delta}(G)$ and $\|\psi_k''\|_{\rm TV}=O_{B,\Delta}(G^3)$. Indeed the clipped score has slope of order at most $G^3$ on the curved side of its only splice, and the integral of its positive curvature has the same bound. The derivative jumps at the splice and the ends of the periodic cell also have that bound.

Pair the inverse series with $\psi_k$. The $j$th term is bounded by $C(B,\Delta)\epsilon 2^jG^3$, by pairing the phase probability with the second derivative of $\psi_k\circ D^j$ and multiplying by $2^{-j-1}$. Composition repeats the function $2^j$ times on the circle, giving derivative variation at most $4^j\|\psi_k''\|_{\rm TV}$. The series tail beyond order $J$ is $O_{B,\Delta}(G2^{-J})$ because the phase second derivatives have uniformly bounded total variation. Balance at $2^J$ of order $(\epsilon G^2)^{-1/2}$ to get $O_{B,\Delta}(G^2\sqrt{\epsilon})$ after summing the finitely many cells. Add the clipping cost and choose $G$ of order $(L/\sqrt{\epsilon})^{1/(\alpha+2)}$. A local phase score yields the sharper modulus on each fixed grid with $0<\Delta<a$ in the following section.

## Sharp estimation rates when the grid origin is retained

`ARGUED` Use the native two-transition experiment with a fixed grid spacing $0<\Delta<a=\beta/B$. In each independent run retain both the uniform grid origin $U$ and the integer-multiple duration $Y$. Take the actual ordinate law as the known reference with mass parameter $M$. Allow positive reweightings on the same support whose difference from that reference is $\nu$ and satisfies $\int_{\gamma>G}\gamma\,d|\nu|\le LG^{-\alpha}$ for $G\ge G_0$, where $\alpha,L>0$. The minimax mean absolute error for $J_B=C_B/B$ from $n$ runs has order
$$
M L^{4/(\alpha+4)}n^{-\alpha/(2\alpha+8)} .
$$
The corresponding modulus in the maximum uniform difference $\epsilon$ of phase-conditioned threshold curves has order
$$
M L^{3/(\alpha+3)}\epsilon^{\alpha/(\alpha+3)} .
$$
Here $B,\Delta,\alpha,L,G_0$ are fixed. The sampling rate and modulus apply whether $a$ lies on a grid point. Estimates of the absolute finite part use the known reference finite part and the reference expectations of the scores.

### Lower bounds from a localized phase change

Write $a=k\Delta+r_0$ with $0\le r_0<\Delta$. The sector time $W(\gamma)=a\sqrt{1+B^2/\gamma^2}$ tends to $a$ from above. Choose three separated ordinate blocks, for example $[G,2G]$, $[3G,4G]$ and $[6G,8G]$. Their reference masses have order $\log G/G$. For large $G$ all three durations lie in the same grid cell as $a+$ and satisfy $W-a\asymp_B G^{-2}$. Move probability $\delta=c_\alpha L G^{-\alpha-1}$ from the middle block to the other two, using their conditional reference laws. Choose mixture coefficients to preserve the expectation of $1/W$, possible since the three blocks are separated. The change preserves total probability. Its weighted variation is at most $16G\delta$ and is supported in $[G,8G]$, so taking $c_\alpha$ small enforces the tail bound. Positivity holds since $\delta=o(\log G/G)$.

In the variable $x=1/W$, the finite-part score is $B a^2 x^2/\sqrt{1-a^2x^2}$. Its second derivative on the three blocks has order $G^5$, and the blocks are separated in $x$ by order $G^{-2}$. The common-mean outer mixture increases the score by at least $c_B\,\delta G$, using the secant between the gaps and the lower curvature bound. The difference in $J_B$ is of order $M\delta G$.

The perturbation only changes the two outcomes bordering the cell at $a+$. With signed sector-time law $d\nu_W$ define $d\eta=d\nu_W(w)/w$ on its cell remainder $r=w-k\Delta$. Both $\int d\eta$ and $\int r\,d\eta$ vanish by the two matching constraints. The cap threshold curve changes by $\int \tau_r(u)\,d\eta$. Outside arcs of length $O_B(G^{-2})$ around $r_0$ and $2r_0\bmod\Delta$, $\tau_r(u)$ is affine in $r$ over the perturbed durations. This follows from the phase-knot formula for the periodic triangle. Hence the change vanishes there. Everywhere its size is at most $O_{B,\Delta}(\delta G^{-2})$, since the triangles are uniformly Lipschitz in $r$ and $\int d\eta=0$. The arcs may overlap at zero.

One fixed actual duration strictly inside this same grid cell gives a common positive probability floor for both affected outcomes at all phases. Indeed its upper probability lies between $kr/w$ and $(k+1)r/w$, and its lower probability is at least $k(\Delta-r)/w$, with $k\ge1$. Thus the single-run squared Hellinger distance is $O_{B,\Delta}(\delta^2G^{-6})$. Taking $G$ of order $(L^2 n)^{1/(2\alpha+8)}$ with a large constant keeps the product laws at total variation bounded away from one. Two-point testing gives the sampling lower bound. Taking $G$ of order $(L/\epsilon)^{1/(\alpha+3)}$ in the phase-curve bound gives the matching deterministic lower bound.

### Finite head calibration and local phase scores

For a duration $w$, write $K_w(u,y)=w\,\Pr(Y=y\mid U=u,W=w)$ as a vector over the finitely many outcomes. The operator of the preceding phase inversion implies that $K_w$ for any finite set of distinct positive durations are linearly independent on the whole phase circle. A linear combination with zero joint law would define a zero signed duration measure by that inversion. A bounded phase score $S$ has expectation $\langle S,K_w\rangle/w$ conditional on $w$, where the inner product uses uniform phase and counting measure over outcomes. We construct a fixed bounded score for the finitely many durations away from the cap, and a localized correction of size depending on $G$ for the remaining durations. Write $f(w)=Ba^2/[w\sqrt{w^2-a^2}]$.

Suppose first $r_0>0$. Take a short arc $I=(r_0,r_0+s)$ such that $I$ and its doubled arc $D(I)$ are disjoint. The upper cutoff $r_0+s$ can be placed in a gap of actual durations. Shrink $s$ so that the phase knots of all durations outside this cap interval avoid the interiors of $I$ and $D(I)$ and their right endpoints. The knots of a duration with remainder $r$ can occur only at $0,r,D(r)$. Only durations accumulating at $a$ can have infinitely many remainders approaching a fixed point. The near-cap knots in $I$ and $D(I)$ come from the cap interval. Potential knots from another grid cell or from the other preimages of those arcs form finite sets away from the cap. Exact coincidences at the left endpoints of the arcs are allowed.

On the complement of $I\cup D(I)$, a cap-interval kernel $K_w$ is affine in $r-r_0$. Call its two coefficient vectors $A_0=K_a$ and $A_1$. In the cap upper outcome the variable part of $A_1$ is $2\mathbf1_{u\in(r_0,2r_0)\bmod\Delta}$. This gives a nonzero jump at $r_0$, since $D(r_0)\ne r_0$. The vectors $K_w$ of the finite remaining durations together with $A_0,A_1$ are linearly independent even when restricted to that complement. Vanishing there implies vanishing on the two removed arcs by affine continuation from their right endpoints, which are free of knots. The jump of $A_1$ forces its coefficient to vanish. The remaining continuous kernels are independent by finite-support phase inversion. Solve the finite Gram system to obtain a bounded score supported in the complement with response $f(w)$ on all the finite durations and zero response to $A_0$ and $A_1$. Its expectation vanishes throughout the cap interval.

To correct the cap interval, choose a smooth function $\psi_G(r)$ supported in $I$. It equals $wf(w)/2$ on cap atoms with $w-a\ge h$, and is zero for $r-r_0\le h/2$, where $h=W(G)-a\asymp G^{-2}$. Place its fixed upper cutoff in the duration gap near the right endpoint so all cap atoms below that gap are covered. Phase integration by parts gives the conditional response of $-\Delta\psi_G''(U)\mathbf1_{Y\ge(k+1)\Delta}$ as $(2\psi_G(r)-\psi_G(D r))/w$ in the cap cell, with zero response in other cells. On the cap atoms this is $2\psi_G(r)/w$ since $D(I)$ is disjoint. On the finite remainder it is zero because the possible incoming doubled aliases into $I$ were excluded. The desired score is recovered up to a clipping error on $\gamma>G$, where the approximate score is at most $C G$. In particular an exact doubled alias into the left endpoint contributes zero.

### Grid alignment at the minimum duration

For $r_0=0$, choose $s>0$ so small that the interval $(0,2s)$ has no incoming doubled remainders from the branch near $\Delta/2$ of the cap cell. Exact aliases at zero are permitted. Choose $2s$ in a gap of the cap duration remainders. Exclude all phase knots of the durations outside the cap band $0<r<2s$ from the interior and the right endpoint of $(0,2s)$. Besides the cap branch approaching zero, the candidate remainders are finite near the chosen phase and its preimages. For cap remainders outside the band, the first branch of doubling cannot enter that band.

The finite outside kernels on the complement of $(0,2s)$ are independent by affine continuation from the right endpoint and finite-support inversion. Use their Gram system to make a bounded score supported in the complement with response $f(w)$ on these outside durations. For $0<r<s$ its weighted expectation $w\,\mathbb E[S\mid W=w]$ is affine in $r$, since the nonconstant part of the triangle lies in $(0,2s)$. The remaining durations with $s\le r<2s$ form a finite set. Choose a smooth function $g(r)$ on $(0,\infty)$ supported below $2s$ which equals $wf(w)-w\,\mathbb E[S\mid W=w]$ for $r$ near zero and matches this residual at every remaining cap atom. In the interior, finitely many smooth bumps give these values. The fixed upper cutoff fits in the final gap. Near zero the affine head term gives $|g^{(m)}(r)|\le C_m r^{-1/2-m}$ for $m=0,1,2$.

Define $\Psi(r)=\frac12\sum_{j\ge0}2^{-j}g(2^j r)$ for $r>0$ using real arguments. Thus $2\Psi(r)-\Psi(2r)=g(r)$, and the derivative bounds remain $O(r^{-1/2-m})$ because each summand gains the summable factor $2^{-3j/2}$. Smoothly cut $\Psi$ to zero for $r\le h/2$, with no change for $r\ge h$, and denote the resulting periodic test by $\psi_G$. Then $2\psi_G(r)-\psi_G(D r)=g(r)$ for cap remainders $r\ge h$. The doubling branch agrees with real doubling on this small band. All outside responses vanish by the support choice and the exclusion of incoming aliases. As above the score $-\Delta\psi_G''(U)\mathbf1_{Y\ge(k+1)\Delta}$ fills the residual up to error on $\gamma>G$.

### Variance and deterministic error

In both cases $\|\psi_G''\|_2=O_{B,\Delta}(G^4)$ and $\|\psi_G''\|_1=O_{B,\Delta}(G^3)$ on the phase circle. On the cutoff region the second derivative is $O(h^{-5/2})$ over width $O(h)$, and beyond it use the bound $O(r^{-5/2})$ in distance from the cap remainder. The finite scores contribute bounded error constants. With $\gamma>G$ the score error is at most a constant times $\gamma$ because the corrected score has size $O(G)$ and $f(W)\le\gamma$. Its bias against $\nu$ is at most $C LG^{-\alpha}$.

The uniform phase law and the bounded outcome indicator give sample-mean fluctuation $O(G^4/\sqrt n)$ from the $L^2$ bound. The phase-curve error costs $O(\epsilon G^3)$ by the $L^1$ bound, plus $O(\epsilon)$ for the fixed head score using the differences of adjacent thresholds. Center at the reference expectations and multiply by $M$. Balancing each of these terms with $LG^{-\alpha}$ gives the stated upper rates.

### A lower bound uniform as the grid shrinks

Suppose $\Delta\downarrow0$ and the cell immediately above $a$ extends at least $c\Delta$ above $a$ for a fixed $c>0$. This includes the aligned grids. If $G\ge C_{B,c}\Delta^{-1/2}$, the three perturbed ordinate blocks lie in that cell. A reference duration band in the interior of the cell with $W-a\asymp_{B,c}\Delta$ has mass $\asymp_{B,c}\sqrt\Delta\log(1/\Delta)$ by the positive ordinate tail. It can be chosen with remainders separated from either cell boundary by a fixed fraction of $\Delta$. On this band the two conditional outcome probabilities have uniform positive lower bounds since $kr/w$ and $k(\Delta-r)/w$ have that property. Thus the baseline probabilities of both outcomes, at every phase, are bounded below by a constant times $\sqrt\Delta\log(1/\Delta)$.

The moment constraints still localize the phase change to total length $O_B(G^{-2})$ and amplitude $O_B(\delta G^{-2})$. The uniform phase density is $1/\Delta$. The single-run squared Hellinger distance is now bounded by $C_{B,c}\delta^2G^{-6}/[\Delta^{3/2}\log(1/\Delta)]$. For $\ell_\Delta=\log(1/\Delta)$ choose $G$ of the order of the larger of $\Delta^{-1/2}$ and $(nL^2/(\Delta^{3/2}\ell_\Delta))^{1/(2\alpha+8)}$, with a sufficiently large constant. Two-point testing gives the uniform lower bound
$$
c_{B,c,\alpha}ML\min\!\left\{
\Delta^{\alpha/2},
  \left(\frac{\Delta^{3/2}\ell_\Delta}{nL^2}\right)^{\alpha/(2\alpha+8)}
\right\}.
$$
The sampling lower bound from the exact two-transition experiment also applies by data processing. The fixed-grid upper calibration uses constants depending on $\Delta$.
