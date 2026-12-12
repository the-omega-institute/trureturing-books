# Sharp Weak-Gap Curvature at a Fixed Cap

The pure-anchor calculation gives the best curvature bound at zero gap weights. With positive total gap weight, collisions incur a singular cost. Its balance with the anchor curvature depends on whether the pure-anchor minimum occurs at the cap with a nonzero slope, at the threshold, or in the interior. [Pure-anchor infimum](appendix-m-nyman-weighted-sampling.md#thm-app-m-nyman-fixed-cap-radial-threshold)

::: {.theorem #thm-app-m-nyman-fixed-cap-weak-gap title="Sharp curvature correction for vanishing gap weights" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FixedCapWeakGap.fixed_cap_weak_gap_asymptotic"}
Fix $0<c<1$ and normalize the anchor weight to one. For each $\varepsilon>0$ close to zero, give the inner and outer gap terms weights $\varepsilon s(\varepsilon)$ and $\varepsilon(1-s(\varepsilon))$, where $s(\varepsilon)\in[0,1]$. Let $Q_c(\varepsilon)$ be the infimum of the normalized cost Hessian over $0<u<v\le1$ and Euclidean unit directions. Here $(u,v)$ are the transformed depths divided by $c$, and the normalized cost is $c^3F(cu,cv)$.

Let $\rho$ be the root in $(0.82224,0.82225)$ of $P(x)=40-76x+53x^2-24x^3$, set $m_*=\min(1,\rho/c)$ and $x=cm_*$, and use
$$
q_c(m)=\frac{8-7cm+6(cm)^2}{2(1-cm)m^5}.
$$

Define the gap coefficient $b$ and the quadratic anchor coefficient $A$ by
$$
b=\frac{x^2-2x+4}{4m_*^2(2-x)(1-x)},
\qquad
A=\frac{30x^2-33x+36}{(1-x)m_*^7}.
$$
The order $n$ and the effective anchor coefficient $a$ satisfy
$$
(n,a)=
\begin{cases}
(1,P(c)/(2(1-c)^2)),& c<\rho,\\
(2,A+c(76-106c+72c^2)/(4(1-c)^2)),& c=\rho,\\
(2,A),& c>\rho .
\end{cases}
$$
Then $a,b>0$. With $k=(3b/(na))^{1/(n+3)}$,
$$
\lim_{\varepsilon\downarrow0}
\frac{Q_c(\varepsilon)-q_c(m_*)}{\varepsilon^{n/(n+3)}}
=\left(1+\frac n3\right)ak^n.
$$
:::

::: proof
On near-minimizing curvature levels, the anchor Hessian keeps the smaller depth away from zero. Its equality case then forces both depths toward $m_*$ and the sum of the unit-direction coordinates toward zero. With $g=(v-u)/2$, multiplying each gap Hessian by $g^3$ gives the same limiting coefficient $b$. A smooth numerator divided by the line's gap yields this coefficient, so the mixture also converges when the share has no limit.

For $c<\rho$, the mean $m=(u+v)/2$ must satisfy $1-m\ge g$, and the inward slope contributes $ag$. At $c=\rho$, the slope vanishes and the radial quadratic term contributes $q_c''(1)g^2/2$ in addition to the half-gap term. At $c>\rho$, the recovery samples fit at mean $m_*$ and require only the half-gap term. At and above the threshold the cleared linear mixed entry vanishes at $x=\rho$, so optimizing the direction preserves the quadratic coefficient.

Putting $g=y\varepsilon^{1/(n+3)}$ reduces the comparison to minimizing $ay^n+b/y^3$ over $y>0$. Multiplying by a positive cube reduces the lower bounds to polynomial inequalities. The trial uses $y=k$ and the unit anti-diagonal direction. Its mean is $m_*$ for $c>\rho$ and $1-g$ for $c\le\rho$. The full proof is checked by the Lean kernel.
:::

The curvature excess has order $\varepsilon^{1/4}$ below the threshold and $\varepsilon^{2/5}$ at or above it. The statement allows either endpoint share and holds at each fixed $c\in(0,1)$. A limit with $c$ varying with $\varepsilon$ would need estimates uniform in $c$, including across the threshold. [Joint weak-gap and small-cap curvature](appendix-m-nyman-weighted-sampling.md#thm-app-m-nyman-joint-curvature-limit)
