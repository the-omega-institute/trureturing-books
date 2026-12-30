# Clock Tolerances and Spin Agreement

## Joint proper-time and transport tolerances {#ou-rh-thin-native-proper-budget}

Keep the explicit thin RH signed endpoints and exact full-span reset clock. Write $t=x_0$ for half the direct chord, $\beta$ for the source middle angle, $k=k(2/3)$ for the continuous middle stretch, $R=6+4\sqrt2$, $\mu=1/\sqrt2-1/2$ and $\lambda=1/\sqrt2$. Traverse each route at constant induced body arclength speed in the ultrastatic metric $-du^2+g_B$, with common arrival time $\mathcal T$. Let $L_c$ and $L_n$ denote the continuous and native body lengths. For a fixed dimensionless tolerance $d\ge0$, minimize either the registered relative tangent angle or the full raw prime common-report radius under
$$
|L_n-L_c|\le d\,\mu\beta .
$$
On competitors at the optimal transport scale this is asymptotically the same as a proper-time tolerance $2d\mu\sqrt{\lambda^2+\mu^2}\,t\beta/\mathcal T$. This follows by rationalizing $\sqrt{\mathcal T^2-L_n^2}-\sqrt{\mathcal T^2-L_c^2}$, using $L_n+L_c\sim4\sqrt{\lambda^2+\mu^2}\,t$. The statements below give pointwise limits for fixed $d$ after division by $t\beta$. The same limits hold with the corresponding proper-time tolerance for sampled routes. For the raw panel the two observation rolls are independent and fix the common departure axis.

Define the first middle-collapse length function and its two transport costs by
$$
\begin{aligned}
q&=(R-1)/\sqrt{R+1},&
f(b)&=\sqrt{b^2+R(b-1)^2}-k-q(b-1),\\
S(b)&=\sqrt{(b-1)^2+(b-k)^2/4},&
E(b)&=\Phi(|b-1|/2,|b-k|/4),
\end{aligned}
$$
for $b\ge0$. Here $\Phi(g,z)=2z$ if $g\le z$, and $\Phi(g,z)=z+\sqrt{2g^2-z^2}$ if $g\ge z$. Write $b_-(d)<b_+(d)$ for the roots of $f(b)=-d$ when used below. They are
$$
b_\pm(d)=1+\frac{q(k-d)-1\pm\sqrt{(1-q(k-d))^2-A(1-(k-d)^2)}}{A},
\qquad A=R+1-q^2 .
$$
In the second outer-collapse chart put
$$
z_d=\frac{\max\{0,k-\sqrt{(k+d)^2-1}\}}4,qquad
d_o=\sqrt{k^2+1}-k=0.1643907579\ldots .
$$
The optimal outer-chart angle and panel coefficients are $\sqrt{1+4z_d^2}$ and $z_d+\sqrt{1/2-z_d^2}$, respectively. They become $1$ and $1/\sqrt2$ from $d_o$ onward.

### Sampled three-arc routes

For the full prime panel set $b_E=(k+2)/3$, $d_E=-f(b_E)$, and let $b_\times\in(b_E,k)$ be the unique solution of $E(b_\times)=1/\sqrt2$. Put $d_\times=-f(b_\times)$. The sharp panel coefficient is
$$
\begin{cases}
z_d+\sqrt{1/2-z_d^2},&0\le d\le d_o,\\
1/\sqrt2,&d_o\le d\le d_\times,\\
E(b_+(d)),&d_\times\le d\le d_E,\\
(k-1)/3,&d\ge d_E,
\end{cases}
$$
where $d_\times=2.1188465902\ldots$ and $d_E=2.1399193737\ldots$.

For the registered angle put $b_S=(k+4)/5$, $C_S=(k-1)/\sqrt5$ and
$$
b_L=b_S-\frac2{\sqrt5}\sqrt{1-C_S^2},\qquad
d_L=-f(b_L),\qquad
d_M=k-\frac{1+A(b_S-1)}q,\qquad
d_S=-f(b_S).
$$
The sharp angle coefficient is
$$
\begin{cases}
\sqrt{1+4z_d^2},&0\le d\le d_o,\\
1,&d_o\le d\le d_L,\\
S(b_-(d)),&d_L\le d\le d_M,\\
S(b_+(d)),&d_M\le d\le d_S,\\
C_S,&d\ge d_S,
\end{cases}
$$
with $d_L=1.8720116050\ldots$, $d_M=2.1435662013\ldots$ and $d_S=2.2025409167\ldots$.

To prove these formulas, the exact-clock construction in the second outer chart supplies the finite upper scale. Thus every competitive sequence is covered by the full registered Spin exhaustion. For the panel this follows from its three doubled rows, since the lifts are near the identity. The first outer chart has a larger-scale transverse discrepancy. In the second middle chart the length residual has magnitude at least $\sqrt R-k+q>d_S$, so this chart is excluded throughout the constrained ranges below the unconstrained optima. In the remaining charts, the length residuals in units $\mu\beta$ are $f(b)$ in the first middle chart and $\sqrt{1+a^2}-k$ in the second outer chart, where $|a|$ is the signed transverse small chord parameter in absolute value. The second outer chart has normalized transverse weighted difference $1/2$ and smallest axial difference $||a|-k|/4$. Both costs improve when this axial difference decreases. The allowable $|a|$ nearest $k$ is $\min(k,\sqrt{(k+d)^2-1})$, which gives the outer expressions.

For $d\le d_S$ the first middle chart has no feasible $b\le0$, since $f$ decreases on that half-line and $f(0)>d_S$. A reversed axial sign increases the absolute axial mismatch, while the transverse mismatch stays the same. The matched sign therefore gives the lower costs $S(b)$ and $E(b)$, attainable by the existing exact-clock and roll constructions. The function $f$ is strictly convex, since the second derivative of its square-root term is $R/[b^2+R(b-1)^2]^{3/2}$. The negative level $-d$ has two roots in each range where they are used. Both roots satisfy the unsquared equation, by strict convexity and the positive limits of $f$ for large $|b|$. Squaring gives the displayed quadratic solutions. The allowed set $|f|\le d$ lies on the two outer sides of the roots and contains both roots at leading order. In each right or left side where the claimed minimizer lies, one can use lengths strictly inside a positive budget by small moves away from the roots.

For the panel, $E$ decreases on $[0,b_E]$ and increases on $[b_E,\infty)$. The left root satisfies $b_-(d)\le b_-(d_E)<1.14$. Its cost is consequently greater than $0.90$, while the outer chart always costs less than $0.75$. The right root decreases strictly with $d$, so its cost decreases until it reaches $E(b_E)$. The crossing at $b_\times$ is unique. It lies in the outer plateau range, as is verified by isolating $d_\times$ in $(2.11884,2.11885)$. Above $d_E$ the unconstrained minimizer is allowed in the limiting problem.

For the angle, completing the square gives $S(b)^2=C_S^2+5(b-b_S)^2/4$. Up to $d_S$ the closest eligible stretch on either side is its level root. The left root first reaches unit cost at $b_L$ and $d_L$, strictly after $d_o$. Indeed both middle costs exceed the outer coefficient on $[0,d_o]$, as follows from their monotonicity there and the bounds at $d_o$. On the plateau the first switch occurs on the left branch. The left and right root costs become equal precisely at $b_-(d)+b_+(d)=2b_S$. Their sum is $2+2(q(k-d)-1)/A$, strictly decreasing in $d$. This gives the displayed crossing $d_M\in(d_L,d_S)$, after which the right branch has smaller cost. At $d_S$ that branch reaches the unconstrained minimum. The interval comparisons for this proof use only the constants above and the explicit quadratic roots.

For every positive budget, a limiting optimum on its boundary is approached by the same geometric construction with strict budget slack. Its exact body length and transport have the desired asymptotic coefficients. At $d=0$ use the earlier exact length-matching outer lift. This proves attainment as a sharp asymptotic infimum under the exact clock and also yields the proper-time version, since on these competitors the normalized length and proper-time errors differ by $o(1)$.

### Primitive gate words

For a fixed $d<k$, all exact-clock primitive competitors satisfying the length budget have relative registered angle and full-panel radius at least a positive multiple of $t^2$. Otherwise their leading Spin would match, forcing two letters. The upper bound on the length of every such two-letter path is the balanced long-leg length plus $o(\beta)$, while the continuous repair adds $(\mu k+o(1))\beta$. The gap contradicts $d<k$. For $d>k$, the balanced two-letter lift lies within budget and gives the sharp angle coefficient $k/2$, and the exact primitive full-panel radius remains $2|Z_c|$. These strict comparisons leave the finite-span behavior at the critical tolerance $d=k$ dependent on the next terms of the actual profile.
