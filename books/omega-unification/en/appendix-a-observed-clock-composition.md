# Calibrating Time from Orthogonal Path Composition

## Can noisy composition readings calibrate additive time? {#ou-observed-clock-composition-inverse}

`MODEL / ARGUED`. Normalize the raw readings and the finite time band to $[0,1]$. The increasing calibration $H$ fixes $0,1$ and has uniform bi-Lipschitz bounds $0<m<1<M$. The raw report from orthogonal composition is
$$
\Phi_H(y,z)=H^{-1}\!\bigl(\min\{H(y)+H(z),1\}\bigr).
$$
Reports saturate at the end of the band. If every raw report has absolute error at most $\epsilon$, the worst uniform calibration error is $\Theta(\epsilon)$.

For two compatible calibrations put $G=H_2\circ H_1^{-1}$ and $d=1-3M\epsilon$. In the first calibration's time coordinates, if $x+y\le d$, its raw report is at least $3\epsilon$ below saturation. Both candidates are therefore unsaturated. Applying the second calibration gives $|G(x+y)-G(x)-G(y)|\le2M\epsilon$. The parent page’s [finite-band additive stability estimate](appendix-a-two-shape-tangent-clocks.md#ou-clock-free-finite-calibration) gives $|G(x)-xG(d)/d|\le4M\epsilon$. Since $G(1)=1$, its Lipschitz bound extends the uniform estimate through the endpoint. For the lower bound, use $H_1(y)=y$ and $H_2(y)=y+a y(1-y)$. Their calibration gap is $a/4$, while clipping and inverse Lipschitz continuity bound the raw discrepancy by $O(a)$. For $a$ a small fixed multiple of $\epsilon$, the candidates can give the same midpoint reports.

Equal legs give only $D_2(y)=\Phi_H(y,y)$. Assume also $[H']_\alpha\le\Lambda$ with $\Lambda>0$ and $0<\alpha\le1$. Compatible candidates satisfy $|G(2x)-2G(x)|\le2M\epsilon$ for $2x\le d$. Writing $A=G'(0)$, iterating backward $k$ times and using $G(x)=Ax+O(x^{1+\alpha})$ gives
$$
|G(x)-Ax|\le C(2^k\epsilon+2^{-k\alpha})\qquad(0\le x\le d).
$$
Taking $2^k$ comparable to $\epsilon^{-1/(1+\alpha)}$ and using endpoint normalization gives worst-case error $O(\epsilon^{\alpha/(1+\alpha)})$.

For sharpness take $H_2(y)=y+a y\chi(y/\tau)\sin(2\pi\log_2 y)$, extended continuously at zero. The smooth cutoff $\chi$ is zero on $[0,1]$ and one on $[2,\infty)$, and $a$ is a small fixed multiple of $\tau^\alpha$. The perturbation derivative has amplitude $O(a)$ and $\alpha$-Hölder seminorm $O(a\tau^{-\alpha})$, so the calibration obeys the bounds. For unsaturated inputs $y\ge2\tau$, doubling preserves the sine factor. All other doubling defects are at most $O(a\tau)$, and $H_2(1/2)=1/2$ aligns the saturation points. Against $H_1(y)=y$, the calibration gap is at least $ca$ at a fixed interior point. Taking $a\tau$ comparable to $\epsilon$ gives the matching lower bound. Under the bi-Lipschitz prior alone, removing the cutoff and keeping a fixed small amplitude gives distinct calibrations with identical exact doubling reports.

## What changes when three equal legs are also recorded? {#ou-observed-clock-two-three-multiplicity}

`ARGUED`. Use only the two maps $D_q(y)=H^{-1}(\min\{qH(y),1\})$ for $q=2,3$, with the bi-Lipschitz bounds $0<m<1<M$. Let $\omega=\log_2 3-1$ and let $q_j$ be its continued-fraction denominators. Exact data determine the calibration uniquely. For sufficiently small positive noise, take $q_j\le\epsilon^{-1/2}<q_{j+1}$. The worst uniform error has order
$$
\min\{q_j^{-1},\,\epsilon q_{j+1}\}.
$$

Use the same $G,d$. For $t\le d$ both reports are unsaturated, so $|G(t)-qG(t/q)|\le2M\epsilon$. Set $f(u)=G(d2^{-u})/(d2^{-u})$. On fixed bounded $u$ intervals, shifts by $1$ and $\log_2 3$ each change $f$ by $O(\epsilon)$. On $[0,1]$ subtract $u(f(1)-f(0))$ and extend periodically to a Lipschitz function $F$. One tripling shift followed by at most two doubling shifts gives $|F(u+\omega)-F(u)|=O(\epsilon)$. For a convergent denominator $q_i$, the first $q_i$ orbit points differ from the uniform grid by at most $1/q_{i+1}$. Thus the oscillation of $F$ is at most $C(q_i\epsilon+q_i^{-1})$. Endpoint normalization gives $F(0)=1+O(\epsilon)$. Applying the doubling estimate toward smaller scales adds only a geometric sum of order $O(\epsilon)$. For positive noise take the better bound from $q_j,q_{j+1}$. In exact data let the denominator tend to infinity, since no positive powers of two and three agree.

For the lower bound use $H_2(y)=y[1+a\sin(2\pi q_j\log_2 y)]$, with $a$ a small fixed multiple of the claimed rate. Its derivative perturbation stays bounded because $aq_j$ is small, giving the same bi-Lipschitz bounds. Its doubling reports match the identity calibration exactly. Below tripling saturation the defect is bounded by $C a\|q_j\omega\|_{\mathbb R/\mathbb Z}$. At saturation, monotonicity bounds any discrepancy by the same order at $y=1/3$. Applying the inverse map bounds the raw tripling difference by $C a/q_{j+1}$, allowing common noisy reports. At $y=2^{-1/(4q_j)}$ the calibration gap is still of order $a$.
