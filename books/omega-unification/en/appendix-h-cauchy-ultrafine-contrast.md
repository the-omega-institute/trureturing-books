# Order-Two Cauchy Contrast at Ultrafine Spacing

Pinching in logarithmic depth changes both the normalized crossing defect state $\eta_2$ and the full-line reference state $\sigma_2$. When $A\ell$ is small, each ordinary cell is shorter in physical coordinates than the width of the Cauchy kernel. Before pinching, a common finite-dimensional input space approximates both states. Pinching then spreads their trace across many small blocks. A sign operator adapted to the endpoints and the interior detects both changes at once.

## A Common Polynomial Subspace {#sec-ou-cauchy-common-input-projection}

::: {.lemma #lem-ou-cauchy-input-projection title="A common input projection for Cauchy kernel restrictions" lean="D5/S3/Analytic/Fourier/CauchyInputProjection.cauchy_input_projection"}
Fix $a>0$ and an input interval $[l,h]$. Suppose $n$ measurable sets $I_j$ partition the interval almost everywhere and satisfy $|v-c_j|\le a/2$ on each $I_j$. On $L^2(\mathbb R;\mathbb C)$ let $J$ be the orthogonal projection onto the span of $\mathbf 1_{I_j}(v)(v-c_j)^k$ for $0\le k<m$, where $m$ is a natural number. Then $\operatorname{rank}J\le mn$.

For any output set $O$ for which the kernel

$$
K_O(u,v)=\frac{\mathbf 1_{O\times[l,h]}(u,v)}{2\pi[a-i(u-v)]}
$$

is square integrable, let $L_O$ be its integral operator. The same projection satisfies

$$
\|L_O(1-J)\|_2^2\le 4^{-m}\|L_O\|_2^2,
$$

where $\|\cdot\|_2$ is the Hilbert–Schmidt norm.
:::

::: {.proof #pf-ou-cauchy-input-projection}
Fix an output point $u$ and a cell center $c_j$. Set $D_0=a-i(u-c_j)$ and $q=-i(v-c_j)/D_0$. Since $|q|\le1/2$, truncating the geometric series after $m$ terms leaves the original kernel multiplied by $q^m$. Orthogonal projection gives at most this polynomial error on each input row. The subspace is closed under conjugation, so the same estimate applies to the conjugate kernel vectors representing the rows of the integral operator. Integration over input and output gives the relative squared-norm estimate. The full proof is checked by the Lean kernel.
:::

## Pinching the Two States {#sec-ou-order-two-ultrafine-contrast}

Write $H=\log A$, $a=2/A$, and $I=(-1,1)$, and rescale the physical interval to $I$. Use the cutoff order and the operator notation of [Fractional Trace Distance and Endpoint Depth](appendix-h-gaussian-fractional-distance.md#sec-ou-gaussian-tail-critical-depth-lattice). Let $P$ be the interval projection and let $K_A$ have convolution kernel $[2\pi(a-iw)]^{-1}$. Put $L_0=K_AP$, $C=(1-P)K_AP$, $X=L_0^*L_0$, and $G=C^*C$. Write $W=\operatorname{Tr}X$, $g=\operatorname{Tr}G$, and $T_2=W-g$. Then $\eta_2=G/g$, $\sigma_2=X/W$, and $D_2=(g/T_2)(\eta_2-\sigma_2)$. Let $\Pi_{A,\ell}$ be the block-diagonal compression for the endpoint depth cells and $\Delta_Y=\|(1-\Pi_{A,\ell})Y\|_1$ the full trace-norm disturbance.

::: {.theorem #thm-ou-order-two-ultrafine-contrast title="Ultrafine order-two contrast and uniform discrepancy" status="written-proof" proof="pf-ou-order-two-ultrafine-contrast" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.2.3, Ultrafine order-two contrast and uniform discrepancy" request="https://github.com/the-omega-institute/trureturing-requests/issues/1988"}
Use the single, full-weight positive Cauchy model, removing the Gaussian cutoff and the carrier at fixed window width first. Suppose $H\ge6$, and take $n=\lfloor(H-\log 2)/\ell\rfloor$ or $n=\lfloor H/\ell\rfloor$ ordinary depth cells on each side, followed by one tail cell on each side. Let $d_\ell$ be the defect-state coefficient from [@thm-ou-order-two-uniform-width-small-spacing]. The following bounds hold for both floor conventions with an absolute constant $c$. For $x=A\ell\in(0,1]$,

$$
\left|\frac AH\Delta_{D_2}-\frac8\pi\right|
\le c\left[\frac{\log(eH)}H+x\log\frac e x\right].
$$

Over the full spacing range,

$$
\begin{aligned}
\frac4\pi-c\frac{\log(eH)}H
&\le \sup_{0<\ell\le1}\left|\frac AH\Delta_{D_2}-\frac2\pi d_\ell\right|\\
&\le \frac4\pi+\frac cH .
\end{aligned}
$$

Consequently $A\ell\to0$ gives the limit $8/\pi$ as $A\to\infty$. Taking $A\to\infty$ first and then $\ell\downarrow0$ gives $4/\pi$. The half trace-norm convention halves both limits, the discrepancy bounds, and the errors.
:::

::: {.proof #pf-ou-order-two-ultrafine-contrast}
The proof is due to loning. Let $H=\log A\ge6$ and $0<\ell\le1$. Take $n=\lfloor(H-\log 2)/\ell\rfloor$ or $n=\lfloor H/\ell\rfloor$, and write $T=n\ell$ and $b=e^{-T}$. On each half of $I=(-1,1)$, use depth $s=-\log(1-|v|)$. Each half has $n$ ordinary cells $j\ell\le s<(j+1)\ell$ ($0\le j<n$) and its own tail cell consisting of the points on that half with $s\ge T$.

Let $\Pi=\Pi_{A,\ell}$ be the block-diagonal compression for these cells, and use the full trace-norm disturbance $\Delta_Y=\|(1-\Pi)Y\|_1$. Write $\eta=\eta_2$ and $\sigma=\sigma_2$. All comparison constants are absolute. The integral of the squared kernel over the full output line is independent of the input point. Over interval outputs, the overlap length at displacement $w$ is $2-|w|$. Integrating gives

$$
\begin{aligned}
W&=\frac A{4\pi},\qquad
T_2=\frac{A\arctan A-\tfrac12\log(1+A^2)}{2\pi^2},\\
g&=\frac{A\arctan(1/A)+\tfrac12\log(1+A^2)}{2\pi^2}
 =\frac{H+1+O(A^{-2})}{2\pi^2},\\
r_A&=\frac AH\frac g{T_2}=\frac2\pi+O(H^{-1}).
\end{aligned}
$$

**Trace near the endpoints and within the cells.** Write $d(v)=1-|v|$. For a projection $P_S$ onto an input set $S$, trace cyclicity gives $\operatorname{Tr}(P_SG)=\|CP_S\|_2^2$ and $\operatorname{Tr}(P_S\sigma)=|S|/2$. Integrating the squared kernel over the two exterior rays gives the input density of $G$,

$$
\rho_G(v)=\frac{1}{4\pi^2}
\left[\int_{1+v}^\infty\frac{dw}{a^2+w^2}
     +\int_{1-v}^\infty\frac{dw}{a^2+w^2}\right]
\lesssim\frac1{a+d(v)} .
$$

Let $r=\ell\lceil\log H/\ell\rceil$ and let $E$ be the multiplication projection for $d(v)\le e^{-r}$. Since $H\ge6$ and $\ell\le1$, both floors give $r<T$ and $b\le ea$. Thus $E$ is a union of whole cells, and $\Pi$ preserves the trace paired with $E$ and $1-E$. The density bound and $g\ge H/(2\pi^2)$ give $\operatorname{Tr}((1-E)\eta)\lesssim r/H$, while $\operatorname{Tr}(E\sigma)=e^{-r}\le H^{-1}$.

An ordinary cell with lower endpoint distance $d_{\min}$ has length $(e^\ell-1)d_{\min}$. Its $\eta$ block has trace $O(\ell/H)$ and its $\sigma$ block has trace $O(\ell)$. Each positive block has operator norm at most its trace. The combined tail trace for $\eta$ is $O(H^{-1}\log(1+b/a))=O(H^{-1})$, and for $\sigma$ it is $b=O(A^{-1})$. Hence every finite-rank orthogonal projection $J$ satisfies

$$
\begin{aligned}
\operatorname{Tr}(J\Pi(\eta+\sigma))&\lesssim\ell\operatorname{rank}J+H^{-1},\\
\operatorname{Tr}(J\Pi\sigma)&\lesssim\ell\operatorname{rank}J+A^{-1}.
\end{aligned}
$$

**A single test for four positive operators.** Divide $I$ into $\lceil A\rceil$ equal intervals and subdivide at the two interior boundary points of $E$. Take the piecewise polynomial projection $J=J_m$ of [@lem-ou-cauchy-input-projection]. Each piece has length at most $a$. Both restricted kernels are square integrable, so the same $J$ applies to $L_0$ and $C$. Up to null endpoints, the projection on $I$ is the restriction of the projection on the zero-extended space. The function defining $E$ is constant on each piece, which gives $EJ=JE$. Also $\operatorname{rank}J\le m(\lceil A\rceil+2)$. Trace cyclicity for the two Gram operators and the residual bound give

$$
\operatorname{Tr}((1-J)(\eta+\sigma))\le2\cdot4^{-m} .
$$

Set $M=EJ+(1-E)(1-J)$ and $V=\eta+\Pi\sigma-\sigma-\Pi\eta$. The operator $M$ is an orthogonal projection and each of the four positive terms has trace one. The triangle inequality gives $\|V\|_1\le4$. Testing trace duality with the self-adjoint unitary $2M-1$ gives

$$
\begin{aligned}
4-\|V\|_1&\le 2w,\\
w&=\operatorname{Tr}((1-M)\eta)+\operatorname{Tr}((1-M)\Pi\sigma)\\
 &\qquad+\operatorname{Tr}(M\sigma)+\operatorname{Tr}(M\Pi\eta).
\end{aligned}
$$

On the four joint ranges of $E$ and $J$, the test projections in these four terms are bounded above by $(1-E)+(1-J)$, $E+J$, $E+(1-J)$, and $(1-E)+J$, respectively. Pair these bounds with the positive operators and use trace preservation on the depth cells to obtain

$$
\begin{aligned}
w&\le 2\operatorname{Tr}((1-E)\eta)+2\operatorname{Tr}(E\sigma)\\
&\qquad+\operatorname{Tr}((1-J)(\eta+\sigma))
          +\operatorname{Tr}(J\Pi(\eta+\sigma))\\
&\lesssim\frac{\log(eH)}H+4^{-m}+xm.
\end{aligned}
$$

Choose $m=\max(1,\lceil\log(1/x)/\log4\rceil)$. Then $4^{-m}\le x$ and $m\le 1+\log(1/x)/\log4$. Substitution into $(A/H)\Delta_{D_2}=r_A\|V\|_1$ proves the ultrafine bound. Testing $\sigma-\Pi\sigma$ alone with $2J-1$ gives $0\le2-\Delta_\sigma\lesssim x\log(e/x)+A^{-1}$.

**Discrepancy over all spacings.** By [@thm-ou-order-two-uniform-width-small-spacing], $0\le d_\ell\le2$ and $|\Delta_\eta-d_\ell|\lesssim H^{-1}$. The reverse triangle inequality gives $|(A/H)\Delta_{D_2}-r_A\Delta_\eta|\le r_A\Delta_\sigma\le2r_A$, so the discrepancy is at most $4/\pi+O(H^{-1})$. Taking $\ell=A^{-2}$ gives $(A/H)\Delta_{D_2}\ge 8/\pi-O(\log(eH)/H)$, and $(2/\pi)d_\ell\le4/\pi$ supplies the lower bound. At fixed $\ell$, the same uniform comparison theorem gives the width limit $(2/\pi)d_\ell$. The limit $d_\ell\to2$ in [@thm-ou-order-two-small-spacing-expansion] then gives the iterated limit.
:::
