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
