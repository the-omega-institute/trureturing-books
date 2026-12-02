# C.12 First-Band Stability, Second-Band Hit Minimum, and Directional Flux {#sec-ou-appc-band2-and-flux}

This continuation records the sharpened directional flux enclosure and the first- and second-band sampling theorems extending [Appendix C.2](appendix-c.md#bounds-for-the-brackets-and-fourier-sums) and [Appendix C.4](appendix-c.md#sec-ou-appc-first-band-samples).

## Directional slab flux enclosure {#sec-ou-appc-directional-flux-enclosure}

**Directional flux enclosure (CERT).** Analytic averaging in the third base coordinate followed by directed integration of the equal-weight average of the two cross-term signs, each over a full first-quadrant square, gives $\mathcal J/(8\pi)\in(0.05926775416,0.05926775994)$. The integration uses a pointwise bound on cells meeting the amplitude threshold and a fourth-derivative Simpson bound on smooth cells. [#3886](https://github.com/the-omega-institute/trureturing-books/issues/3886#issuecomment-7338752383)

## First-band classification and irrational second-band hit minimum {#sec-ou-appc-second-band-minimum}

**First-band equality and the second-band minimum (PROVED / CERT).** At $N=12k-1$, every first-band zero-error sample with $k$ hits in the open centered side-$2/3$ window has $k$ origins and $3k-1$ copies of $(\pi,\pi)$ in angular coordinates. Each of the four sides contains $2k$ points; their free-angle cosine sums equal $2k-1/2$ and the sine sums on the right, left, top, and bottom are $s,-s,-s,s$. The sharp bottleneck exponent is $1/4$ uniformly and $1/2$ away from coincident side lists. At $N=12k$, the constant in the square-root bound grows as $\Theta(k)$ globally and as $\Theta(\sqrt{k})$ in the small-error regime. For probability measures whose 24 nonconstant second-band Fourier coefficients ($\max(|m_1|,|m_2|)\le2$, $(m_1,m_2)\ne(0,0)$) all vanish, the minimum hit mass of the open centered side-$2/3$ window is $(4-4v-3v^2)/48$, where $v$ is the unique real root of $3v^3+v^2+v+1=0$. A finite weighted measure attains this irrational value, which precludes equality for every finite equal-weight sample. [#3886](https://github.com/the-omega-institute/trureturing-books/issues/3886#issuecomment-7338752383)

## Uniform Landau remainder for the folded-route phase margin {#ou-appc-uniform-landau-fold-margin}

Use the phase reference, angle interval and two squared sinc windows of the main Appendix C argument. [Folded-route phase margin](appendix-c.md#ou-fold-phase-reference-margin)

The two squared sinc windows give a uniformly bounded third derivative on $[-1,1]$. Put $v=\gamma-Y$ and use $d=6g$ and $s(x)=\log2+3g+gx$. The third derivative introduces $g^3v^3\sin(s(x)v)$. Multiplying by the windows turns it into a linear combination of $\sin(tv)/v$, with $t=s(x)+jd+kg$ and $j,k\in\{-1,0,1\}$. The frequencies lie strictly between $\log(3/2)$ and $\log3$ and stay at least $g$ from $\log2$. The uniform Landau formula and classical RH therefore give $\sum_{0<\gamma\le T}e^{it\gamma}=O(\log(eT))$ on these bands. Summation by parts against $(\gamma-Y)^{-1}$, and conjugation for negative ordinates, bound the third derivative uniformly and give its cutoff tail $O(\log(eQ)/Q)$. Terms with $\gamma$ near $Y$ are evaluated before expanding the sinc windows.

By the chain rule, $F_{\phi,Q}'''$ is uniformly bounded. At the maximizing axis, integrating from $F_{\phi,Q}''(0)=0$ bounds the slope loss by $C\psi^2$. For sufficiently small $D$, the smallest score gap is attained at one of the two adjacent pairs. It integrates the slope over $[\eta,m-\eta]$ or $[-m+\eta,-\eta]$. The mean of $\psi^2$ on either interval equals $(m^2-m\eta+\eta^2)/3$. Consequently,
$$
0\le K_Q-\frac{\Delta_Q}{G}\le C'(m^2-m\eta+\eta^2).
$$
This estimate is uniform for $Q\ge4096$, including $Q=\infty$, and for $G>0$ arbitrarily close to zero.

The same bound holds for every $m\le1/16$ and $m\le M<\pi/2$. In units of the prime-term slope $q_0$, the background slope contributes less than $0.07025$ on $[-1,1]$. The cutoff contributes less than $0.08457$ for $Q\ge4096$. The background estimate expands $B(u)$ into real exponentials and evaluates their complex moments under both tents. Hence $|R_Q'/q_0-1|<31/200$. At a maximizing axis, comparison with $\phi=\pi/2$ gives $\sin\phi\ge169/231>\sin(\pi/4+1/32)$. Thus both $\phi$ and $\pi-\phi$ are above the midpoint $(m+M)/2$ of the positive fold interval. The two folds have their nearest scores at the inner endpoints, and the direct score increases on its interval. The same two adjacent integrals control the gap with $M$ anywhere in the stated range. [Slope bounds, interval replay and endpoint comparison](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298977368)

The absolute reporting error must be less than $\Delta_Q/2$ to guarantee classification. At equality the midpoint score makes the closest labels ambiguous. The earlier derivative tail gives $|K_Q-K_\infty|=O(Q^{-2}\log Q)$. The prime window uses the frozen classical RH theorem. The spherical lift, oriented reference, and projection-to-lag conversion are model data. [Original gap comparison](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298470481) · [Landau estimate and cutoff proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298792066)
