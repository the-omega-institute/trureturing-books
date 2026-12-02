# O.2.7.3 Midpoint entropy near the homogeneous chain {#sec-ch39-s05-s08-s07-s03-weak-modulation-entropy}

::: {.remark #rem-ch39-p2e-weak-modulation-midpoint-edge title="A Sharp Uniform Entropy Lower Bound near the Homogeneous Chain"}
**Manual derivation.** Consider an actual half-filled open path of $2n$ sites, zero on-site terms and nearest-neighbor hopping magnitudes in $[\rho^2,1]$. A diagonal gauge makes every hopping positive. Let $E_\alpha(n)$ be the Rényi entropy of the first $n$ sites in nats, with $\alpha=1$ denoting von Neumann entropy. As $n\to\infty$ and $\rho\uparrow1$, with arbitrary relative speeds, put $L=\min(n,(1-\rho)^{-1})$. Uniformly over the hopping words,

$$
 \liminf\frac{E_\alpha(n)}{\log L}\ \ge\ \frac{1+1/\alpha}{12}\qquad (0<\alpha\le\infty),
$$

with $1/\infty=0$. If $n(1-\rho)=o(\log n)$, the ratio converges to the displayed coefficient for each fixed order, uniformly over all hopping words. For example, every Tribonacci start attains it when $1-\rho=(\log\log n)/n$. For the actual Tribonacci chains put $\eta=-\log\rho$. Whenever $\eta\log n\to0$, one has $E_\alpha(n)/\log n\to(1+1/\alpha)/12$. Taking the long-chain limit first, their lowest midpoint entropy grows on the scale $1/\eta$. More precisely, if $E_{\alpha,s}(n)$ denotes the entropy at starting site $s$, then $E_{\alpha,s}(n)\ge c\min(\log n,1/\eta)-C$ for every start and half-length. For each fixed order the minimum over $M\le n<2M$ has order $\min(\log M,1/\eta)$ at every start. The constants are uniform for small $\eta$ and independent of the starting site. Subtracting $(n\bmod 2)\log2$ preserves these asymptotics.

**A clean block within the physical cut.** Let $H_0$ be the homogeneous path, $H$ the given path, $N=2n+1$, and $\epsilon=2(1-\rho^2)$. Row sums give $\|H-H_0\|\le\epsilon$. Write $S=\operatorname{sgn}H$, $S_0=\operatorname{sgn}H_0$. For small $\epsilon>0$ every coordinate vector satisfies

$$
 \|(S-S_0)e_i\|\le C(N^{-1/2}+\sqrt\epsilon).
$$

Indeed the clean eigenvalues are $2\cos(\pi k/N)$ and the squared coordinate weights are at most $2/N$. Their absolute energies are at least $4|k-N/2|/N$. Thus for $R_0(t)=(H_0-it)^{-1}$,

$$
 t^2\|R_0(t)e_i\|^2\le \frac4N\sum_{a=0}^{n-1}
 \frac{t^2}{t^2+[4(a+1/2)/N]^2}\le C(N^{-1}+t).
$$

The second bound follows by comparison with the integral of the decreasing summand. In the integral $S=(2/\pi)\int_0^\infty\operatorname{Re}(H-it)^{-1}\,dt$ the part below $\epsilon$ has multiplier of absolute value at most $\epsilon/\sqrt{\lambda^2+\epsilon^2}$, since $(2/\pi)\arcsin x\le x$. The resolvent identity at $t=\epsilon$ bounds the perturbed column norm there by twice the clean one. Above $\epsilon$ the column difference is bounded by $(\epsilon/t)\|R_0(t)e_i\|$, also for the conjugate resolvents. Integration over $[\epsilon,1]$ uses the displayed bound, and over $[1,\infty)$ it uses $\|R_0(t)\|\le1/t$. This proves the column estimate.

Use $r=2\lfloor\min(n,\epsilon^{-1})/4\rfloor$ sites on either side of the cut. On this rectangle the sign difference has Hilbert–Schmidt norm $O(1)$, since $r/N+r\epsilon=O(1)$. Write the distances of the row and column from their respective boundary sites as $p,q=0,\ldots,r-1$, so $i=n-p$ and $j=n+1+q$. Summing the clean sine eigenvectors gives

$$
 (S_0)_{ij}=\frac1N\left[
 \frac{\sin(\pi(i-j)/2)}{\sin(\pi(i-j)/(2N))}
 -
 \frac{\sin(\pi(i+j)/2)}{\sin(\pi(i+j)/(2N))}\right].
$$

Even on the full $n$ by $n$ cut this differs entrywise from $2\sin(\pi(i-j)/2)/(\pi(i-j))$ by $O(1/N)$. The function $\csc z-1/z$ stays bounded for $|z|\le\pi/2$, and $|\sin(\pi(i+j)/(2N))|\ge1/2$. Thus replacing the physical rectangle by this last kernel costs $O(1)$ in Hilbert–Schmidt norm. After diagonal sign changes its two nonzero parity blocks, with $m=r/2$, are

$$
 \left[\frac1{\pi(a+b+\nu)}\right]_{0\le a,b<m},\qquad
 \nu=\tfrac12,\ \tfrac32 .
$$

**Moments of the cross singular values.** Embed either block as a step kernel on unit cells in $[1,m+1]$. It differs from the integral kernel $1/[\pi(x+y)]$ by at most $C/(1+a+b)^2$ on cell $(a,b)$, so their Hilbert–Schmidt distance is bounded. The unitary change $x=e^s$ sends this integral operator to convolution by $k(t)=1/[2\pi\cosh(t/2)]$ restricted to $[0,\ell]$, $\ell=\log(m+1)$. Its norm is at most one by $\int k=1$. Its Hilbert–Schmidt norm is $O(\sqrt\ell)$, as is that of the step kernels. The physical cross rectangle is a contraction. For two such bounded operators at Hilbert–Schmidt distance $O(1)$, the traces of $(X^*X)^a$, $a\ge1$ integral, differ by $O_a(\sqrt\ell)$. Indeed $\|X^*X-Y^*Y\|_1\le(\|X\|_2+\|Y\|_2)\|X-Y\|_2$, and the higher powers telescope.

For the restricted convolution the trace of the $2a$th power divided by $\ell$ tends to $k^{*2a}(0)$. In the cyclic integral fix the $2a-1$ relative positions and integrate the common translation. Its allowed length divided by $\ell$ tends to one and is bounded by one. The product of kernels is integrable since $k$ is bounded and integrable. Its Fourier transform is $\widehat k(t)=\operatorname{sech}(\pi t)$, by $\int_0^\infty x^{-1/2-it}/(1+x)\,dx=\pi/\cosh(\pi t)$. Thus for any polynomial $P$ with $P(0)=0$, the two parity blocks give

$$
 \lim \frac{\operatorname{Tr}P(Z_r^*Z_r)}{\log L}
 =\frac1\pi\int_{\mathbb R}P(\operatorname{sech}^2(\pi t))\,dt ,
$$

where $Z_r$ is the actual cross rectangle. Here $\ell=\log L+O(1)$.

A cross singular value $z$ contributes $\varphi_\alpha(z)=h_\alpha((1-\sqrt{1-z^2})/2)$, where $h_\alpha(p)=\log(p^\alpha+(1-p)^\alpha)/(1-\alpha)$ with the continuous limits at one and infinity. This follows by diagonalizing the reduced Slater correlation matrix, since $C(I-C)=ZZ^*/4$ for the full sign cross block $Z$. Compressing $Z$ decreases each singular value, and $\varphi_\alpha$ is increasing. To approximate from below, truncate $\varphi_\alpha(\sqrt x)/x$ at height $B$ and extend the truncated function continuously to zero. Approximate it uniformly from below by polynomials, then multiply by $x$. Apply the moment limit and send the approximation error to zero and $B$ to infinity. The limiting lower coefficient is

$$
 \frac1\pi\int_{\mathbb R}\varphi_\alpha(\operatorname{sech}(\pi t))\,dt
 =\frac1{\pi^2}\int_0^\infty h_\alpha\bigl((1+e^v)^{-1}\bigr)\,dv
 =\frac{1+1/\alpha}{12}.
$$

For $\alpha\ne1,\infty$ the last integrand is $[\log(1+e^{-\alpha v})-\alpha\log(1+e^{-v})]/(1-\alpha)$, and $\int_0^\infty\log(1+e^{-v})\,dv=\pi^2/12$ by its alternating series. At $\alpha=1$ the integrand is $\log(1+e^{-v})+v/(1+e^v)$, whose two terms each integrate to $\pi^2/12$. At $\alpha=\infty$ only the first term remains.

**When the whole cut has the homogeneous coefficient.** Suppose $n(1-\rho)=o(\log n)$. The full cross block $Z$ is within Hilbert–Schmidt distance $O(\sqrt{1+n\epsilon})=o(\sqrt{\log n})$ of the clean one by the column estimate. For odd $n$, omitting one row and one column costs $O(1)$ in this norm because the block is a contraction. The same two parity kernels on the full clean cut have $\ell=\log n+O(1)$ and Hilbert–Schmidt norm $O(\sqrt{\log n})$. The trace-norm inequality above now gives the same polynomial moment limit for the full physical cut, with denominator $\log n$.

Small singular values matter particularly at low Rényi orders. For every $p>0$ the full cut satisfies

$$
 \sum_i s_i(Z)^p\le C_p\bigl(1+\log n+n\log(1/\rho)\bigr).
$$

To see this, order the sites by parity. The off-diagonal block of $H$ is bidiagonal, and its inverse entries are products of at most $n-1$ off-diagonal hoppings divided by at most $n$ diagonal hoppings. Thus their magnitudes are at most $\rho^{-2n}$, and all absolute energies lie in $[g,2]$ for $g=\rho^{2n}/n$.

In the sign integral, approximate each scalar integrand $\lambda/(\lambda^2+t^2)$ over $[0,g]$, over dyadic intervals $[a,2a]$ starting at $g$ up to a final endpoint $T\in[4,8)$, and over $[T,\infty)$. On each finite interval let $b$ be the midpoint of its range of $t^2$. Expand about the denominator $\lambda^2+b$, keeping $k$ terms of the geometric series. The error divided by the absolute original integrand is at most $(3/5)^k$, since $|t^2-b|/(\lambda^2+b)\le3/5$, also on the first interval by $|\lambda|\ge g$. On the last interval expand in $\lambda^2/t^2\le1/4$. Because the scalar integrand has constant sign, integration and the spectral theorem give operator error at most $(3/5)^k$ for the sign itself.

After integration, each finite interval gives a rational function of $H$ with poles at $\pm i\sqrt b$ of orders at most $k$. For either pole $z$ the cross block of $R=(H-z)^{-1}$ has rank at most one by Schur inversion across the single connecting bond. If $Q$ projects onto the left half, the ranges of $QR^j(1-Q)$ for $1\le j\le k$ lie in the span of $(QRQ)^h\operatorname{ran}(QR(1-Q))$, $0\le h<k$, by multiplying out once at each step. Partial fractions therefore give cross rank at most $2k$ per interval. The tail gives a polynomial of degree at most $2k-1$ in the tridiagonal $H$ and has cross rank at most $2k$ by bandwidth. With $D=O(1+\log(1/g))$ intervals, all singular values beyond index $2kD$ are at most $(3/5)^k$. Summing in groups of $2D$ proves the bound.

Under the stated growth condition the right side is $O_p(\log n)$. Choose $0<p<\min(2,2\alpha)$, so $\varphi_\alpha(z)=o(z^p)$ at zero, including the logarithm at order one. For every $\eta>0$ the truncated-ratio approximation above gives a polynomial $P(0)=0$ with $|\varphi_\alpha(z)-P(z^2)|\le\eta z^p$ on $[0,1]$. Indeed a large truncation height affects only small $z$, and the uniform approximation to the truncated ratio contributes an error times $z^2$. The resulting trace error is $O_p(\eta\log n)$, and $\operatorname{sech}^p(\pi t)$ is integrable on the limiting side. Sending $\eta$ to zero gives the stated coefficient for every hopping word in this regime, including every Tribonacci start. Here $\log L/\log n\to1$. [Cross singular values and midpoint entropy](ch39-s05-s08-s07-s02-midpoint-clt.md)

**Pointwise comparison of the diagonal factors.** Write $\eta=-\log\rho$. On any segment of $m$ bonds choose positive numbers $d_i$ by taking $d_1=1$ at its first site and $d_{i+1}=t_i/d_i$ for hopping $t_i$. Each $\log d_i$ is, up to sign, $\eta$ times the alternating charge of a prefix of the segment. The frozen interval bound gives $|\log d_i|\le C\eta\log^2(m+2)$ at every start. [@thm-ch39-p2e-tribonacci-uniform-log-squared]

On the full chain this writes $H=D H_0 D$, $D=\operatorname{diag}(d_i)$. Suppose $\delta=C\eta\log^2(2n+2)\to0$. Then $\|D^{\pm1}-I\|=O(\delta)$ and the gap is at least $c/n$ by $H^{-1}=D^{-1}H_0^{-1}D^{-1}$. In the preceding rational approximation use $g=c/n$, giving $\sum_i s_i(Z)^p=O_p(\log n)$ for every $p>0$. The two full cross blocks now differ in trace norm by $O(1+\delta\log n)$. Indeed

$$
 (H-it)^{-1}=D^{-1}(H_0-itD^{-2})^{-1}D^{-1}.
$$

On $1/n\le t\le1$ the middle inverse has norm at most $\|D\|^2/t$ by its imaginary part. The resolvent identity bounds the difference from the clean resolvent by $O(\delta/t)$, including the two outer factors. The real cross blocks have rank at most two each. Below $1/n$ the gaps bound both resolvent norms by $O(n)$, and above one their real parts have norm at most $2/t^2$. Integrating proves the trace-norm estimate. Telescoping moments of the two contractions now costs $o(\log n)$, so the entropy approximation gives $E_\alpha(n)/\log n\to(1+1/\alpha)/12$ uniformly in the start whenever $\eta\log^2 n\to0$.

**The Tribonacci coefficient up to logarithmic length.** The diagonal factors may vary greatly even when the two parities carry almost the same mass on long intervals. It is the latter property that gives
$$
 \frac{E_{\alpha,s}(n)}{\log n}\longrightarrow \frac{1+1/\alpha}{12}
 \qquad\text{when }\eta\log n\to0 .
$$
The convergence holds for every fixed positive order, including infinity, uniformly over the start. For example, it applies at $\eta=(\log n)^{-3/2}$. At sufficiently large fixed $\lambda>0$ the coefficient can already be smaller along lengths with $\eta\log n\to\lambda$.

To compare the two parities use the odd tiles of $\theta=\sigma^8$ from Section O.2.5. Their level-$k$ lengths $L_k(X)$ are comparable across the three letters and grow exponentially. Their complete alternating charges are $2,1,-4k$. In a tile of type $X$ let $S(i)$ be its local prefix charge at offset $0\le i<L_k(X)$. For $p=\pm1$ define the parity mass per site by
$$
 v_k(X,p)=\frac{2}{L_k(X)}\sum_{(-1)^i=p}e^{-2\eta p S(i)} .
$$
If $Y_a$ is child $a$, counted from zero, its summand in the recursion for $v_{k+1}(X,p)$ is $[L_k(Y_a)/L_{k+1}(X)]e^{-2\eta p g_a}v_k(Y_a,p(-1)^a)$, where $g_a$ is the charge of all preceding children. There are at most 149 children, so $|g_a|\le C(k+1)$. Without the exponential factors this is a stochastic matrix on six states with every entry bounded below by some $d>0$. Indeed each of the three substitution images contains each letter on both parities (the smallest count in $\sigma^8(C)$ is six), and tile length ratios are bounded. Such a matrix multiplies the largest minus smallest value by a factor at most $1-6d$ while preserving a lower bound by the minimum. Thus the maximum-to-minimum ratio minus one obeys
$$
 D_{k+1}\le e^{C\eta(k+1)}[1+(1-6d)D_k]-1.
$$
The six level-one masses are bounded above and below uniformly for small $\eta$. For $k\le C_0\log n$ with $\eta\log n\to0$, iteration gives $D_k\le C(q^k+\eta(k+1))$, $q<1$. Writing $m_k=v_k(A,+1)$ gives $|\log(m_{k+1}/m_k)|\le C(q^k+\eta(k+1))$ and $|\log m_k|\le C(1+\eta k^2)$.

Fix a length scale $r\to\infty$ with $r/n\to0$, and choose the largest level $k$ with $\min_X L_k(X)\le r$. Every level-$k$ tile has length comparable to $r$. Anchor $d=1$ at the left end of the tile containing the midpoint bond and propagate $d_i d_{i+1}=t_i$. Extend the word within the two-sided hull if necessary. Put $M_i=d_i^{-2}$, $x_i=(i-n)/r$. For either parity and each interval $J$ in any fixed bounded window,
$$
 \frac{1}{r m_k}\sum_{x_i\in J,\ (-1)^i=p}M_i=\frac{|J|}{2}+o(1).
$$
The error is uniform in $J$, in the start and in these scale limits. Subdivide into level-$(k-h)$ tiles at fixed depth difference $h$. The charge from the anchor to any such origin in the window is $O_h(k+1)$, by crossing boundedly many large tiles and at most 149 children at each descent. Thus the boundary normalization changes each parity mass by a factor $1+o(1)$ and $m_{k-h}/m_k\to1$. The two partial end tiles contribute at most $C81^{-h}$ after normalization, since every substitution image has at least 81 letters and level lengths have bounded ratios. Let $h\to\infty$. In particular the largest individual normalized mass in the window tends to zero.

For frequency $t=w/(r m_k)$, with $w$ in a compact positive interval, let $G=(H_0-it\operatorname{diag}M)^{-1}$. On bounded windows the magnitude of $G_{ij}$ tends uniformly to $\tfrac12 e^{-w|x_i-x_j|/2}$. To see how the open ends enter, write $A(a)=\left(\begin{smallmatrix}a&1\\1&0\end{smallmatrix}\right)$ for the positive continuant transfer with $a=tM_i$. Then $A(b)A(a)=I+\left(\begin{smallmatrix}ab&b\\a&0\end{smallmatrix}\right)$. On a rescaled interval of length $s$ the two off-diagonal sums tend to $ws/2$, while $\sum ab=o(1)$ by the vanishing largest mass. Partition the interval at mesh size $\varepsilon$. On a mesh element the product equals the identity plus the sum of its increments with error $O(\varepsilon^2)+o(1)$, by expanding the product and bounding the higher terms with the exponential series. The paired transfer therefore tends to $\exp(wsJ_0/2)$ for $J_0=A(0)$, with one extra swap for odd length. Either exterior supplies a nonzero nonnegative continuant vector. A buffer of rescaled length $B$ sends every such vector, normalized by its coordinate sum, to coordinate ratio $1+O(e^{-wB})$ in the limit. Both buffers exist since $n/r\to\infty$. Let $B\to\infty$. If the adjacent lead ratios are $b_-,b_+$, the diagonal Green entry has magnitude $1/(tM_j+b_-+b_+)$. The limit is $1/2$. For $i\le j$ the remaining factor is the left continuant at $i-1$ divided by its value at $j-1$, which tends to $e^{-w(x_j-x_i)/2}$. The cofactor phase is $\mathrm i^{1+i-j}$, the same as on the uniform chain.

To combine scales, put $L=\log n$ and fix $R>B^2>1$. Use disjoint distance shells $[r,Rr)$ on each side of the cut, with successive radii in ratio $R$, between $e^{\sqrt L}$ and $ne^{-\sqrt L}$. Attach to a shell the frequency interval between $1/(r m_{k(r)})$ and $1/(Rr m_{k(Rr)})$. For fixed $R$ the level difference is bounded, so the mass ratio tends uniformly to one. Outside all these bands the sign integral costs $O_R(1+\sqrt L+\eta L^2)=o(L)$ in cross trace norm. Indeed the full-chain diagonal factorization gives a gap $g\ge c n^{-1}e^{-C\eta(1+L)^2}$. The complex cross resolvent has rank one and norm at most $\min(1/t,1/g)$, and above one its real part has norm at most $2/t^2$. The bound on $\log m_k$ controls the two endpoint frequencies. Within each band retain $B/R\le w\le1/B$ at discarded trace cost $O(\log B)+o(1)$.

The matching spatial shell captures most of this frequency band. Write $R_t=(H-it)^{-1}$, so $(R_t)_{ij}=\sqrt{M_iM_j}\,G_{ij}$. For either cut site $j$, the resolvent identity gives $t\|R_t D e_j\|^2=\operatorname{Im}G_{jj}\to1/2$. The squared norm times $t$ on a rescaled interval tends to $(w/4)\int e^{-w|x|}dx$ by the local kernel and parity masses. The fraction of the norm squared inside distance $r$ is $O(w)+o(1)$ and that beyond $Rr$ is $O(e^{-wR})+o(1)$, by subtracting the measured central interval from the exact total. Across the cut the continuant formula factors the resolvent into the two opposite cut columns $R_t D e_{n+1}$ and $R_t D e_n$, restricted to the respective halves, divided by $G_{n,n+1}$ whose modulus tends to $1/2$. Clipping to the two matching shells thus costs at most $[C(B^{-1/2}+e^{-B/2})+o(1)]/t$ in trace norm. The clean chain satisfies the same estimate.

Compare the clipped matrices on each side and parity by sending its successive site basis vectors to normalized indicators of consecutive cells of width $2M_i/(r m_k)$ starting at distance coordinate one. Use widths $2/r$ for the uniform chain. Cumulative parity masses put both cell endpoints at their rescaled site positions up to $o(1)$ and the final endpoint at $R+o(1)$. After removing alternating signs on each parity, the real cross kernel times $t$ on opposite parities tends to $\pm(w/4)e^{-w(x+y)/2}$ on $[1,R]^2$, with $x,y$ now distances. The factors $\sqrt{M_iM_j}$ cancel against the square roots of the cell widths. Equal parities have zero real part. Embedding both matrices in a common interval therefore gives Hilbert–Schmidt error $o(1)$, also at the end cells by boundedness. Their ranks are bounded, so the trace-norm error is $o(1)$. The embeddings are independent of $w$. Compare the physical frequency $t=w/(r m_k)$ to the clean frequency $t_0=w/r$. Both normalized kernels integrate against $dw/w$ on the same trimmed interval. Distinct shells occupy orthogonal spaces, and all shell embeddings extend to isometries of the original halves by adjoining unused dimensions. The normalized total trace error in the embedded cuts has upper limit at most $C(\log B/\log R+B^{-1/2}+e^{-B/2})$. Let $B\to\infty$ with $\log R/\log B\to\infty$. Telescoping each polynomial moment of $Z^*Z$ now costs $o(L)$. The gap bound gives $\sum s_i^p=O_p(L)$ for each $p>0$ by the rational approximation above. The same weighted polynomial approximation to $\varphi_\alpha$ yields the homogeneous coefficient for the full entropy.

To see the limitation at a finite positive scale, fix $\lambda$ large and put $\eta=\lambda/\log M$. At every start the $2^K$ detached addresses below, with $\Lambda^K\asymp M$, give at least $cM^{\log2/\log\Lambda}$ distinct half-lengths $M\le n<2M$ with $E_{\alpha,s}(n)\le C_\alpha/\eta$. Then $\eta\log n\to\lambda$ and $\limsup E_{\alpha,s}(n)/\log n\le C_\alpha/\lambda$, strictly below $(1+1/\alpha)/12$ for sufficiently large $\lambda$. The dependence on an arbitrary fixed $\lambda>0$ remains open.

**Mass on a complete tile.** Use the odd palindromes $R^k(X)$ and exponents $a_k=c_k+2k+2,b_k=c_k+2k+1,c_k=2k^2+4k$ of O.2.7. Write $A_k(X)=1+h_k(X)$ for the squared mass of the harmonic column seeded at the left endpoint of this span, including the seed. [@rem-ch39-p2e-tribonacci-log-entropy-lower] Reflection gives the corresponding right mass. In the diagonal normalization $t_i=d_i d_{i+1}$, the weights $d_i^{-2}$ on sites of either fixed parity of this span sum to $d_{\rm seed}^{-2}A_k(X)$, where the seed is the endpoint of that parity. Indeed moving two sites multiplies $d_i^{-1}$ by the same hopping ratio as the absolute harmonic extension. At successive level-$k$ seeds the product of the two $d$ values is the effective hopping $\rho^{a_k},\rho^{b_k}$ or $\rho^{c_k}$, by the alternating product on the odd span.

The ratios of the three $A_k$ are bounded by an absolute constant for all $k,\rho$. Normalize the left seed in $R(X)$ at grid $k$ to amplitude one. The successive even junction amplitudes are nonincreasing products of the ratios $t_A^{(k)}/t_{B,C}^{(k)}$. Each child contributes its one-parity mass $A_k(Y)$ times the square of its incident even junction amplitude. Summing counts each internal even junction twice and every other included site once, so the sum is between $A_{k+1}(X)$ and $2A_{k+1}(X)$. Every image starts $ABAC$. The first occurrence of each type uses its largest incident even-junction amplitude among occurrences of that type (adjacent children can use the same junction). These first three weights, one per type, are identical in every image. Thus all three parent masses lie between half the same sum and thirteen times that sum. Also $A_{k+1}(A)\ge A_k(A)$ by the first complete child. The interior seed masses, and masses including just one neighboring tile at an endpoint, are all comparable to $A_k(A)$, uniformly. Both $A_{k+1}(A)/A_k(A)$ and its reciprocal are bounded, and $A_k(A)\le 13^k+1$ by monotonicity of the raw harmonic amplitudes (or the physical span length).

**One lower contribution per scale.** Take $k$ such that $\eta k\le1$ and $\Lambda^k\le c_1 n$ for a sufficiently small absolute $c_1$. Tile lengths are comparable to $\Lambda^k$ and $|D_k^{\rm prefix}|=O(\Lambda^k)$. Thus the midpoint is surrounded within the physical chain by a fixed number of complete tiles on each side. With the midpoint in tile 0 take tiles $-3,+3$ for the measured sites and extend the segment far enough to include tiles $-5,+5$ strictly inside the two exterior buffers. If the cut is on a tile edge use its bond's tile. Choose $d$ at the first seed to be $\rho^{c_k/2}$. Since neighboring seed products are $\rho^{c_k}$ times either $1,\rho^{2k+1}$ or $\rho^{2k+2}$, throughout these finitely many tiles the seed values are comparable to $\rho^{c_k/2}$ with absolute constants. Put $M=\rho^{-c_k}A_k(A)$. Each full tile carries weight comparable to $M$ on each physical parity, and the total weight $\sum d_i^{-2}$ in the whole segment is $O(M)$.

Use $M^{-1}\le t\le2M^{-1}$ in the diagonal change and extend $D$ by the identity outside this segment. Eliminating the exterior adds a nonnegative imaginary mass at each end, since each nonnegative endpoint response $v$ is updated across a bond of magnitude $b$ to $b^2/(t d_i^{-2}+v)$. The sum of the imaginary masses $\tau_i=t d_i^{-2}$ is bounded, while each buffer has both parity sums bounded below. Products of the unit-bond transfer matrices $\left(\begin{smallmatrix}0&1\\1&\tau_i\end{smallmatrix}\right)$ for $v\mapsto1/(v+\tau_i)$ have norm bounded by $\prod(1+\tau_i)\le\exp(\sum\tau_i)$. Pairing adjacent factors gives diagonal entries at least one, so the off-diagonals of the product dominate the two sums of alternating masses. Choose a full buffer tile strictly inside the eliminated sites so an unpaired end cannot remove its mass. All four product entries are then bounded below, even with a leftover swap. The product sends every nonnegative input ratio to a bounded ratio. Thus the two additional masses induced at measured sites $x,y$ are bounded. The intervening positive determinant is bounded above by the same product estimate for the continuant matrices $\left(\begin{smallmatrix}\tau_i&1\\1&0\end{smallmatrix}\right)$, with two bounded endpoint factors. Unit bonds give the transformed endpoint cofactor magnitude one. For opposite parities the real resolvent entry has constant sign over all positive frequencies by the physical cofactor formula [@rem-ch39-p2e-tribonacci-centered-palindrome-entropy]. It follows that $|S_{xy}|\ge c/(M d_x d_y)$ after integrating over this band. Sum the squares over one parity on the selected left tile and the opposite parity on the selected right tile. The two complete-tile sums give a positive absolute lower bound. The selected sites lie between $c_2\Lambda^k$ and $C_2\Lambda^k$ from the cut on both sides. Using every $q$th level for fixed $\Lambda^q>C_2/c_2$ yields disjoint matrix rectangles. Adding their squared norms gives the asserted lower bound by $\varphi_\alpha(z)\ge z^2/4$. Frequency bands of different rectangles need not be disjoint.

**Uniform upper estimate on the detached addresses.** For each start choose the witnesses of half-length $n\asymp\Lambda^K$ whose midpoint follows child $4$ or $8$ in a full $R^K(A)$ tile. [@rem-ch39-p2e-tribonacci-bounded-midpoints] Write $M_k=A_k(A)$ in this argument and set $t_k=\rho^{c_k-k}/M_k$. The inverse of a removed even component at a single coarse step has norm at most $6\rho^{-b_j}$. Indeed the bidiagonal inverse has at most six diagonals, with shift-to-diagonal ratios at most one. In the cumulative inverse sum from O.2.7 each lift costs the square of its norm, at most $C M_j$. Thus when $k\eta\ge H$ for a fixed sufficiently large $H$ the inverse of the interior of any complete level-$k$ span has norm at most $C M_k\rho^{-b_{k-1}}$, also for a union of such interiors. Indeed $M_j\le M_k$ and $b_{k-1}-b_j\ge2k(k-1-j)$. These constants are absolute. On the detached bands the normalized dimer hopping and attachments satisfy $f\asymp\rho^{c_k}/M_k$, $d\le C\rho^{a_k}/M_k$, and the squared clipping error is at most $C\rho^{4k+2}M_{k-1}/M_k$. Consequently O.2.7's Schur and dimer estimates give

$$
 t\|Q(H-it)^{-1}(1-Q)\|\le C\rho^{k-1},\qquad t_{k+1}\le t\le t_k,\quad \lceil H/\eta\rceil=k_0\le k<K .
$$

Here $t_k\|D^{-1}\|\le C\rho^{k+3}\le1/2$ and $d^2/(f t_{k+1})\le C\rho^{k-1}$. Each such band can be split into $O(1+\eta k)$ intervals of frequency ratio at most two, because the mass ratio is bounded. Above $t_{k_0}$ up to 4 there are $O(1/\eta)$ such intervals since $\log(1/t_{k_0})\le(2k_0^2+3k_0)\eta+O(k_0)$. Beyond 4 use the polynomial tail approximation of this section.

For $0<p\le1$ an interval of ratio at most two on which the above cross-resolvent bound is $B$ contributes at most $C_p B^{p/2}$ to the sum of $p$th powers of the singular values of its normalized sign integral ($B\le1$ can always be used by the resolvent norm). Its operator norm is $O(B)$ by integration. The geometric rational approximation of the same scalar integrand has cross rank $2j$ and operator error $C(3/5)^j$, by the relative error estimate. Hence its singular values are bounded by the minimum of $C B$ and $C(3/5)^{\lfloor (i-1)/2\rfloor}$. Bound the minimum by the geometric mean and sum. The tail above 4 similarly costs $O_p(1)$. The Schatten inequality $\|X+Y\|_p^p\le\|X\|_p^p+\|Y\|_p^p$ and the sum $\sum_{k\ge k_0}(1+\eta k)e^{-p\eta(k-1)/2}=O_p(1/\eta)$ give the total upper bound above $t_K$.

For the remaining frequencies define $g_k=c\rho^{b_{k-1}}/M_k$ with $c>0$ small. The number of eigenvalues of the full chain in $[-g_k,g_k]$ is at most $C(1+n/\Lambda^k)$ when $\eta k\ge H$. Place an occurrence of its bond word beyond the initial prefix of the level-$k$ tiling (the primitive substitution is uniformly recurrent). Extend it to complete tiles on both ends. Deleting the two boundary bonds separates the chain, a perturbation of rank at most four. In the extended path, zeroing the rows and columns of all level-$k$ seeds has rank cost at most twice their number. Their number is $O(1+n/\Lambda^k)$ and every remaining even span interior has gap greater than $g_k$ by the cumulative inverse estimate. Eigenvalue interlacing at both ends of the interval proves the count.

The entire filter below $t_K$ has singular values bounded by $\min(1,Ct_K/|\lambda|)$ in the energy basis. Assume $K\to\infty$ at fixed $\eta$. Energies below $g_K$ cost $O(1)$. For $K/2\le k<K$, those between $g_{k+1}$ and $g_k$ cost at most $C(1+\Lambda^{K-k})(C t_K/g_{k+1})^p$. Now $M_{k+1}\le M_K$, and $c_K-K-b_k=K+3+(K-1-k)(2(K-1+k)+6)\ge K+2K(K-1-k)$. These costs have bounded sum for all sufficiently large $K$ with an absolute bound for each fixed $p$. Write $h=\lceil K/2\rceil$. For $|\lambda|>g_h$ the exponent $c_K-K-b_{h-1}\ge K^2$ gives a total cost at most $C_p\exp(K\log\Lambda-p\eta K^2)$ for the remaining modes. Compression can only decrease singular values. Finally take $p=\min(1,\alpha)$ for finite order and $p=1$ at infinity, so $\varphi_\alpha(z)\le C_\alpha z^p$. This gives $E_\alpha(n)\le C_\alpha/\eta$ on the selected arbitrarily long chains, uniformly in the start and for small $\eta$.

**The minimum in a prescribed length window.** In fact at every start $s$, every sufficiently large $M$ and all sufficiently small $\eta$,

$$
 \min_{M\le n<2M} E_{\alpha,s}(n)\ \asymp_\alpha\
 \min\{\log M,\eta^{-1}\}.
$$

At least $c M^{\log 2/\log\Lambda}$ distinct half-lengths in the window meet the upper bound, with uniform constants. To locate them choose $K=\lfloor\log_\Lambda(M/C_*)\rfloor$ with a sufficiently large absolute $C_*$. The window of midpoint bonds begins beyond $D_K$. Every non-$A$ root is followed by $A$, and all root tiles have length $O(\Lambda^K)$, so after the initial fragment there is room for an entire $R^K(A)$ tile. Its $2^K$ addresses using only $4,8$ give distinct midpoints. Each selected chain contains the entire tile, since the two physical ends are at distance at least $M-1$ from its midpoint bond.

If $K\eta\ge B_p$ for a sufficiently large constant, every estimate above is uniform already at that $K$. Indeed at levels $k\ge K/2$ one has $\eta k\ge H$, and $2p\eta K>\log\Lambda+1$ makes the low-frequency sum geometric. Taking $pB_p\ge\log\Lambda+1$ bounds the remaining cost by $C_p e^{-K}$. Thus the selected entropies are $O_\alpha(1/\eta)$. If $K\eta<B_p$, use the full-chain diagonal factorization and the frozen charge bound. They give $\|H^{-1}\|\le Cn\exp(C\eta\log^2(2n+2))$. The rational cross-rank estimate with $g=\|H^{-1}\|^{-1}$ therefore bounds the full entropy by $C_\alpha(1+\log n+\eta\log^2(2n+2))=O_\alpha(\log M)$ for every $n$ in the window. In this regime $\log M\le C_\alpha/\eta$, so this estimate also gives the claimed minimum of the two scales. The lower bound holds for every half-length by the disjoint rectangles. For von Neumann entropy the coefficient of $1/\eta$ is determined below.

## The leading minimum of the midpoint entropy near the homogeneous chain

Let $W$ be the fixed word beginning in $A$ of $\sigma(A)=AB,\ \sigma(B)=AC,\ \sigma(C)=A$. On sites $s,\ldots,s+2n-1$, use the open zero-diagonal Jacobi matrix with hoppings $(\rho^2,\rho,1)$ on the bonds of types $A,B,C$. Let $E_s(n)$ be the half-filled von Neumann entropy across bond $s+n-1$, in nats. Write $\eta=-\log\rho$ and $\Lambda=\beta^4$, where $\beta>1$ solves $\beta^3=\beta^2+\beta+1$. There is a finite, strictly positive constant $C_*$ such that, for each fixed $\delta>0$,
$$
 \lim_{\eta\downarrow0}\limsup_{M\to\infty}
 \sup_{s\ge0}\left|\eta\min_{M\le n<(1+\delta)M}E_s(n)-C_*\right|=0 .
$$
The expression inside the limits also tends to zero along any sequence with $\eta\downarrow0$ and $\eta\log M\to\infty$. The same coefficient holds for $\eta\liminf_{n\to\infty}E_s(n)$, uniformly in $s$, and for $\eta\liminf_{n\to\infty}\inf_{s\ge0}E_s(n)$. All these conclusions survive subtraction of $(n\bmod 2)\log2$.

### The finite matrices defining the coefficient

Use the substitution
$$
 R(A)=ABACABABACABA,\qquad R(B)=ABACABACABA,\qquad R(C)=ABACABA.
$$
A state is a legal nine-letter word centered on a tile. An edge takes the center to one indexed child in its $R$-image and retains the nine-letter word around that child. The indices start at zero. Given a path $p$ of $L$ edges, expand the initial state by $R^L$, using its junctions as matrix sites. In this expanded word $J_L$ consists of the middle parent and its two immediate neighbors, and $J_0$ consists of the final selected span and its two immediate neighbors. Interpret intervals of spans as half-open site intervals from the left terminal seed up to, excluding, the right terminal seed.

For $x\ge0$ put $v=e^{-4x}$ and use the positive matrix
$$
 P(v)=
 \begin{pmatrix}
 2+3v+2v^2&1+2v+v^2&v+v^2\\
 2+2v+2v^2&1+v+v^2&v+v^2\\
 2+2v&1+v&v
 \end{pmatrix}.
$$
Write $\mu(x)$ for its Perron root, $r(x)$ for its positive right eigenvector with $2r_C=1$, and $q(x)=v/\mu(x)$. At junction $i$ let $g_i$ be the sum of $r_X$ over its incident spans, with one term at the outer endpoints. Let $T$ have zero diagonal and the positive hopping on span $X$ between sites $i,i+1$ given by
$$
 T_{i,i+1}=\frac{e^{-3x}\mathbf1_{X\in\{A,B\}}+e^{-x}\mathbf1_{X=C}}{\sqrt{g_i g_{i+1}}}.
$$
Let $D_-$ and $D_+$ be diagonal with entry $\sqrt{m_i^\pm/g_i}$, where $m_i^\pm$ sums $r_X$ over the incident spans whose interiors belong to the left or right component of $J_L\setminus J_0$, respectively. With $h(u)=-u\log u-(1-u)\log(1-u)$ and $\phi(z)=h((1-\sqrt{1-z^2})/2)$, define
$$
 \Psi_L(x,p)=\sum_i\phi\!\left(s_i\!\left[
 D_-\left(\frac2\pi\int_{q(x)^L}^{1}\operatorname{Re}(T-iy)^{-1}\,dy\right)D_+
 \right]\right),\qquad f_L(x)=\min_p\Psi_L(x,p).
$$
Here $s_i$ are singular values, and the filter vanishes at a zero eigenvalue. There is a continuous function $f$ with
$$
 \sup_{0\le x\le B}|f_L(x)/L-f(x)|\le K_B/L,\qquad
 f(0)=\frac{\log\Lambda}{6},\qquad
 0\le f(x)\le C(1+x)e^{-x}\quad(x\ge B_0).
$$
The constants $C,B_0$ are absolute and $K_B$ depends only on $B$. In particular $C_*=\int_0^\infty f(x)\,dx$.

### Tile geometry and harmonic masses

With $P_0=ABACABA$, the three image identities $\sigma^4(X)P_0=P_0R(X)$ give $W=D_jR^j(W)$, where $D_j=P_0R(P_0)\cdots R^{j-1}(P_0)$. The tile lengths are between absolute positive multiples of $\Lambda^j$ and $|D_j|=O(\Lambda^j)$. Indeed the total of the letter weights $(1,\beta-1,\beta^{-1})$ scales by $\beta$ under $\sigma$, and $R$ has the same letter counts as $\sigma^4$. The identity also gives compatible partitions beyond the relevant prefixes. Any factor of $W$ occurs in some $\sigma^h(A)$, hence in every $\sigma^{h+1}(X)$. This gives uniform recurrence.

For reproducibility, the nine-letter states and the two-step connection can be checked by the following finite enumeration. Each indexed edge is counted separately.
~~~
image(w) = concatenate R(X) for the letters X in w
fac(w) = the set of length-nine consecutive factors of w
S = fac(image(R(A)))
assert |S| = 19
assert fac(image(R(X))) = S for X = A,B,C
assert union(fac(image(w)) for w in S) = S
for w in S:
    d = length(image(w[0:4]))
    G(w) = [image(w)[d+i-4:d+i+5] for 0 <= i < length(R(w[4]))]
    assert set(G(w)) is contained in S
assert sum(length(G(w)) for w in S) = 207
assert union(set(G(u)) for u in G(w)) = S for every w in S
~~~
The nine-letter windows in any $R^j(X)$, $j\ge2$, belong to $S$ by induction. A window meets at most three images and the corresponding parent subword extends within $R^{j-1}(X)$ to a nine-letter window. Uniform recurrence ensures every legal word occurs in a sufficiently large $R^j(A)$, and these tiles occur in $W$. This identifies $S$ with the legal language. The equality for all $R^2(X)$ also places each prescribed collar wholly inside a tile two levels higher.

When eliminating the interior of an odd span, its zero-energy lift from either endpoint occupies the parity of that seed. Along the span successive nonzero amplitudes multiply by the signed negative ratio of the even-index to the odd-index hopping. The effective hopping magnitude is the alternating product of hoppings. Applying this in each image gives the level-$j$ exponents
$$
 c_j=2j^2+4j,\quad b_j=c_j+2j+1,\quad a_j=b_j+1
$$
on $C,B,A$, respectively. In fact the next exponents are $4a_j-2b_j-c_j,\ 6a_j-3b_j-2c_j,\ 7a_j-4b_j-2c_j$ in that order.

Let $A_j(X)=1+h_j(X)$ be the squared mass from one end of $R^j(X)$, with seed weight one and interior weight $h_j(X)$. The spans are palindromes so the masses agree at the two ends. Put $u_j(X)=A_j(X)-1/2$. The lift columns on the physical sites have disjoint supports, since inside any span adjacent columns occupy opposite parities. A junction of types $U,V$ has squared mass $u_j(U)+u_j(V)$, and a one-sided endpoint has mass $1/2+u_j(U)$.

In a parent image the first $A$ contributes $u_j(A)$ to the shifted one-sided mass. Each following pair $YA$, $Y=B,C$, contributes $u_j(Y)+u_j(A)$ times the squared amplitude at their common seed. In this order the squared amplitudes start from one and successively multiply by $\rho^2$ on a $B$ pair and by $\rho^{4j+4}$ on a $C$ pair. The shift by $1/2$ exactly accounts for the shared seeds. The lists of pairs are given by $BCBBCB,\ BCBCB,\ BCB$ in the three images. This is an exact positive matrix recurrence with $u_0=(1/2,1/2,1/2)$, and its matrix is $P(e^{-4\eta j})+O_B(\eta)$ for $\eta j\le B$. The common first three pairs give the entire $C$ row and the first occurrences of all three masses. The later weights are no larger than those first weights. Consequently $u_j(C)=\min_X u_j(X)$, and $m_j=2u_j(C)$ is comparable to every squared junction and endpoint mass by absolute constants. Also
$$
 (1+2\rho^2)m_j\le m_{j+1}\le C m_j .
$$
The lower bound uses the first $A$ and the first $BA$ pair.

On each compact $x$-interval the recurrence matrices have entries bounded above and below by positive constants. For a positive matrix with entries in $[c,C]$, the derivative of $y\mapsto\log(Pe^y)$ has rows of probability weights, each dominating $(c/C)e^{y_i}/\sum_\ell e^{y_\ell}$. Integration along a line therefore contracts the oscillation of log ratios by at least the factor $1-c/C$. This gives uniform contraction on rays. The normalized Perron vector is smooth on the compact interval by simplicity of its eigenvalue. Comparing each iterate with the moving Perron ray gives $u_j/m_j=r(\eta j)+O_B(\eta+\theta_B^j)$, with $\theta_B<1$. This also holds at $\eta=0$ with $r(0)$. Define
$$
 t_j=\rho^{c_j-j}/m_j .
$$
Then $t_0=1$ and $2\le t_j/t_{j+1}\le R_B$ for small $\eta$ on $\eta j\le B$. The lower bound holds at all scales. The ratio $t_{j+1}/t_j$ tends uniformly to $q(\eta j)$ as $\eta\to0,\ j\to\infty$ on compact intervals, since the exponent difference is $4j+5$. In units of $t_j$, the normalized hoppings have exponents $j,3j+1,3j+2$ for $C,B,A$ and the corresponding normalized mass denominators. These give the entries of $T$ in the limit. A diagonal sign gauge on the coarse path makes the hoppings positive and commutes with diagonal compression weights.

### Resolvent comparison and localization

Write $\mathcal H(X)=\sum_i\phi(s_i(X))$ for a contraction $X$. For the full cross block $Z=Q\,\operatorname{sgn}(H)(1-Q)$, where $Q$ projects onto the first $n$ sites, $E_s(n)=\mathcal H(Z)$. Indeed the occupied projection is $(1-\operatorname{sgn}H)/2$ and its left compression $C_Q$ satisfies $C_Q(1-C_Q)=ZZ^*/4$. The even open chain is invertible by the nonzero alternating matching. For $z=\operatorname{sech}u$ one has $\phi'(z)=u/\sinh u\in[0,1]$, with endpoint limits. The singular-value variation inequality of Mirsky gives
$$
 |\mathcal H(X)-\mathcal H(Y)|\le\|X-Y\|_1.
$$
Compressing both sides of $Z$ decreases each singular value. For an interval of positive frequencies the filter is $(2/\pi)\int\operatorname{Re}(H-it)^{-1}\,dt$. Each filter is a contraction by spectral calculus, and their full integral is $\operatorname{sgn}H$. The eigenvalue multiplier on $[l,h]$ is $(2/\pi)(\arctan(\lambda/l)-\arctan(\lambda/h))$.

Eliminate complete level-$j$ span interiors in a regular segment and retain its terminal seeds and every physical exterior site. Write $D$ for the removed block, $E$ for its coupling to retained sites and $A_0$ for the retained block. At each step $i<j$ the pivot $B_i$ is a direct sum of even paths. Its even–odd bidiagonal inverse has at most six diagonals of entries bounded in magnitude by $\rho^{-b_i}$, since the ratios of shift hoppings to diagonal hoppings are at most one. Thus $\|B_i^{-1}\|\le6\rho^{-b_i}$. The zero-energy inverse identity at each step expresses $D^{-1}$ as $\sum_{i<j}W_i B_i^{-1}W_i^*$, with $W_i$ the lift restricted to the pivot columns and removed rows. Restricting to those rows leaves the same earlier pivots, since each Schur complement uses only the eliminated pivot. By disjointness and the mass bound $\|W_i\|^2\le C m_i$, so
$$
 \|D^{-1}\|\le C m_j\rho^{-b_{j-1}},\qquad
 t_j\|D^{-1}\|\le C\rho^{j+3}.
$$
The first bound sums a geometric series using mass growth and monotonicity of $b_i$. Level zero has no removed block.

Put $G=I+E^*D^{-2}E,\ V=\binom{-D^{-1}E}{I}G^{-1/2}$, and $T_j=G^{-1/2}(A_0-E^*D^{-1}E)G^{-1/2}$. For $z=it$, exact inversion gives a direct removed resolvent plus $V_zM(z)^{-1}V_{\bar z}^*$, where $V_z$ is obtained from $V$ by replacing $D^{-1}$ in the upper component with $(D-z)^{-1}$. With $F=D^{-1}EG^{-1/2}$ one has $\|F\|\le1$ and $M(z)=T_j-z-z^2F^*(D-z)^{-1}F$. These formulas follow by expanding $(D-z)^{-1}$ through its linear term. Thus $\|V_z-V\|\le t\|D^{-1}\|$. When $t\|D^{-1}\|\le1/2$, inversion around $T_j-z$ bounds $\|M(z)^{-1}\|\le2/t$ and the difference of the two coarse inverses by $2\|D^{-1}\|$. Including the direct removed resolvent gives
$$
 \|(H-it)^{-1}-V(T_j-it)^{-1}V^*\|\le C\|D^{-1}\|.
 \tag{1}
$$

The physical complex cross resolvent has rank at most one by block inversion across its single cut bond. For a lifted coarse resolvent, first clip each lift column to the side of its seed. The coarse matrix is a path and its clipped cross resolvent also has rank at most one. Restoring the clipped pieces adds at most four to the rank, because at most two columns straddle the physical cut. Side compression preserves these bounds and taking real parts at most doubles them. The bounds also apply if coarse edges have been removed. Thus differences of such cross resolvents have trace norm bounded by an absolute multiple of their operator norm. In particular a band $[t_{k+1},t_k]$ costs $O_B(1)$ in trace norm on compact scaling intervals.

At each level $i$ write $J_i$ for the crossed tile and its immediate neighbor on each side, using the half-open site convention above. The intervals are nested, since the two neighbors of a child can lie only in its parent or the parent's immediate neighbors. Each outer endpoint is at distance comparable to $\Lambda^i$ from the cut. Consider a block of scales $[a,b)$ and its nine level-$b$ tiles centered at the crossed tile. There are three spare tiles on each side of $J_b$. Compare the physical path with this isolated nine-tile interval, including both terminal sites for the isolated Hamiltonian. In both paths eliminate level-$j$ interiors in the same nine tiles. For the band at $k\in[a,b)$ put $d=\min(k-a,b-k)$ and, for large $d$, take $j=k-h$ with $h=\lfloor\kappa_B d\rfloor$, $0<\kappa_B<1/2$ and $R_B^{\kappa_B}\le\sqrt\Lambda$. Then $t\|D^{-1}\|\le C2^{-h}$ on the band, so (1) costs $O(2^{-h})$ after multiplication by $t$.

Only a bounded number of level-$a$ columns meet $J_a$. A level-$j$ column expands in level-$a$ columns with raw ancestry coefficients of magnitude at most one, because each step has disjoint supports and uses only the ratios of the zero-energy lift. The normalized squared contribution of each such column is at most $C m_a/m_j$. Consequently $\|\mathbf1_{J_a}V\|\le C2^{-(k-a-h)/2}$, which bounds the scaled resolvent error for deleting $J_a$ from either side of the cross block.

For the outer deletion, all level-$j$ coarse edges in the regular buffer have magnitudes at most $C t_j$. Across a stretch of those edges choose a positive diagonal weight with logarithmic slope $c\,t/t_j$, flat elsewhere. Conjugation changes the Jacobi matrix by at most $t/2$ in norm by row and column sums for sufficiently small $c$. The conjugated resolvent has norm at most $2/t$. Between the cut and the outside of $J_b$ there are at least $c'\Lambda^{b-j}$ regular edges available, allowing one span at each end for the lift supports. Choose the direction of the weight separately on each side. This gives a scaled operator error $C\exp[-c'(t/t_j)\Lambda^{b-j}]$ for the outer deletion.

To compare with the isolated interval, remove two coarse edges at the same interior level-$j$ positions in the spare tiles in both paths. Both endpoints of each removed edge have their complete incident spans within the common regular region. The couplings removed have size at most $Ct_j$. The central paths and the lifts on $J_b$ agree exactly after removal. The weighted estimate between $J_b$ and the removed edges and the resolvent identity bound the scaled error on $J_b$ by
$$
 C(t_j/t)\exp[-c'(t/t_j)\Lambda^{b-j}].
$$
A weight can be flat throughout the physical exterior. Its bonds and the normalization at the auxiliary terminal seeds need no smallness estimate. Since $t/t_j\ge R_B^{-h-1}$, the exponential absorbs the prefactor and both outer errors are $O_B(e^{-c_Bd})$. Along with (1) and the inner deletion, the uniform cross ranks and integration in $dt/t$ give $O_B(e^{-c_Bd})$ trace-norm error for the band. At bounded $d$ use the $O_B(1)$ band bound. Summing over the distance from a block boundary costs $O_B(1)$ per block. This compares the physical band sum to the isolated band sum projected on the two sides of $J_b\setminus J_a$.

### Freezing a block and taking its minimum

In the isolated interval eliminate at level $a$. The first fixed number $h_0$ of bands cost $O_B(1)$ for both resolvents, by the cross-rank bound. Choose $h_0$ so $t_{a+h_0}\|D^{-1}\|\le1/2$. Over the remaining bands (1) integrates to at most $Ct_{a+h_0}\|D^{-1}\|$, also $O(1)$. The endpoints of the shells are level-$a$ seeds. Each projected lift Gram matrix is diagonal. Its numerator is the seed weight if included plus the sum of $h_a(X)$ over all incident span interiors included in the shell side. The denominator is the full squared column mass. Factoring the two projected lifts as partial isometries times the Gram square roots preserves the nonzero singular values of the compressed filter.

For fixed $L=b-a$, divide the masses by $m_a$ and the coarse matrix and frequencies by $t_a$. The single seed weight tends to zero, the mass ratios tend to $r(\eta a)$, the coarse hoppings converge to the specified $T$, and $t_b/t_a$ converges to $q(\eta a)^L$. The filter is continuous in the finite Hermitian matrix and endpoints for positive lower endpoint, including at zero eigenvalues. There are finitely many indexed paths for fixed $L$, which gives uniform convergence for $\eta b\le B,\ a\to\infty,\ \eta\to0$. The same argument works at $\eta=0$. The score on the entire shell thus differs from $\Psi_L(\eta a,p)$ by $O_B(1)+o_{B,L}(1)$. The constant in the first term is independent of $L$. For several blocks, their projected filters act on disjoint row and column shells, so their scores add exactly. The trace error in the physical cross block is the sum of the per-block errors. This argument uses the singular spectrum of each entire projected band sum.

In particular, split a frozen path of length $m+n$ into paths $p_1,p_2$ of lengths $m,n$ in descending order. Realize the finite path in a physical tile, using an enclosing $A$ tile two levels above the top collar. Such tiles occur arbitrarily far along $W$, so the collar fits around an actual midpoint. Let the bottom level grow with $\eta a\to x$ and compare a single block with the two disjoint shells for the same physical interval of frequencies. The previous bounds imply
$$
 |\Psi_{m+n}(x,p)-\Psi_m(x,p_1)-\Psi_n(x,p_2)|\le C_B\qquad(0\le x\le B).
 \tag{2}
$$
The trace bound also gives $0\le\Psi_L\le C_B L$. The lower inequality in (2) passes to the minima. For the upper inequality, connect a minimizing $m$-path by two edges to the state two steps into a minimizing $n$-path and then use its remaining edges. By (2) the replacement of its first two edges costs $O_B(1)$. When $n\le2$ an arbitrary extension of that length costs $O_B(1)$. Hence $|f_{m+n}-f_m-f_n|\le K_B$. Subadditivity of $f_L+K_B$ and superadditivity of $f_L-K_B$ give the same limiting slope, and bound its distance to $f_L/L$ by $K_B/L$. Finite minima are continuous, so convergence is uniform on compacts to a continuous nonnegative $f$.

### Actual length windows and the frequency endpoints

Fix $B$ and $N=\lfloor B/\eta\rfloor$. Denote by $K_s(M,\eta,B)$ the minimum score of the physical cross filter on $[t_N,1]$ in the stated window. For $M\gg\Lambda^{N+2}$, all midpoints have nine complete level-$N$ tiles within their actual chains, uniformly in $s$. Omit the first $\lfloor\eta^{-1/2}\rfloor$ bands and the incomplete bottom block at cost $O_B(\eta^{-1/2}+L)$. In the lower estimate partition the remaining bands into $L$-blocks and use their independent minima $f_L(\eta a)$. In the upper estimate pack $L$-blocks from the top with two bridge levels between them, each bridge costing $O_B(1)$. Choose each minimizing path at its own $\eta a$ and connect the choices by the exact two-step rule.

For physical realization, choose $K=\lfloor\log_\Lambda(c_\delta M)\rfloor$ with fixed $c_\delta>0$ sufficiently small. The midpoint bond window starts beyond $D_K$ and contains a complete $R^K(A)$ tile. Indeed all root tiles have length $O(\Lambda^K)$, and every non-$A$ root is followed by $A$ because $W=\sigma(W)$. The window contains the initial fragment and the next two complete tiles. Every midpoint in the selected tile yields a physical chain containing it, by the distance of both physical ends from the cut. Its half-length is $O_\delta(\Lambda^K)$. Take $K\ge N+3$, descend by child 4 of $A$ down to level $N+2$, and join the prescribed collar at level $N$ by two indexed steps. Child 4 is $A$, and at level $N+2$ its nine-tile collar fits within its parent. The construction works at every start. The block sums multiplied by $\eta$ have meshes $\eta L,\eta(L+2)$ and limit to $\int_0^B f_L(x)\,dx/L$ and $\int_0^B f_L(x)\,dx/(L+2)$, respectively. All block and bridge errors after rescaling are $O_B(1/L)+o_{B,L}(1)$. Letting $L\to\infty$ proves convergence of $\eta K_s(M,\eta,B)$ to $\int_0^B f$ uniformly in $s$, both with the long-chain limit first and under $\eta\log M\to\infty$. This realizes the independent block minima in a single physical address while accounting for the lengths spent on the connecting steps.

Above $1$ the cross trace integral is $O(1)$, since the real cross rank is at most two and $\|\operatorname{Re}(H-it)^{-1}\|\le2/t^2$. For a lower bound on the full entropy, compress both sides to $J_N$. All block shells are preserved. For sufficiently large absolute $B$, (1) at level $N$ applies through $t_N$ and the low-frequency cross error integrates to $O(e^{-B})$. Only a bounded number of normalized lift columns meet $J_N$, so the compressed coarse low-frequency filter is a contraction of bounded rank and costs $O(1)$. The same block lower estimate therefore applies to the rescaled full entropy.

For the upper bound use the address constructed above. On each band $k$ with $N+3\le k<K$, both the step into the crossed level-$k$ span and the step into its child are choices of child 4. In the coarse path the cut crosses the $A$ attachment immediately after the $C$ bond at index 3. The normalized $C$ dimer has hopping $f_d\asymp\rho^{c_k}/m_k$ and two attachments of norm at most $d_d=C\rho^{a_k}/m_k$. Deleting both attachments changes the resolvent, after multiplication by $t$, by at most $d_d^2/(f_dt)+2d_d/f_d+(d_d/f_d)^2$. Indeed the dimer inverse has norm at most $1/f_d$. Schur inversion in the complement creates a term of norm at most $d_d^2/f_d$. Both the detached complement resolvent and the compression of the full resolvent have norm at most $1/t$. The resolvent identity between those two complement blocks gives the first term. The mixed blocks and the dimer correction give the other terms. For $t\ge t_{k+1}$ the first term is at most $C\rho^{k-1}$, by the exponent identity $2a_k-c_k-(c_{k+1}-(k+1))=k-1$. The remaining terms and the level-$k$ Schur error satisfy the same bound.

The two straddling lift columns have first contributing finer junctions $0,2$ and $13,11$ from the respective ends of $R(A)$. Their finer lifts reach at most junction 3 from the left and at least junction 10 from the right. The other raw coefficients have magnitude at most $\rho^{2k+1}$ by the first $B,C$ ratios and their squared mass after normalization is $O(\rho^{4k+2}m_{k-1}/m_k)$. Clipping the columns to their own sides has operator cost $O(\rho^{2k+1})$ on the lifts, and the clipped detached resolvent has zero cross block. Thus the physical scaled cross norm is at most $C\rho^{k-1}$. The band log ratio is $O(1+\eta k)$ by the mass ratio and exponent difference. The rank estimate and summation show that, after multiplication by $\eta$, the entire detached tail costs at most $C(1+B)e^{-B}$. The at most three intervening bands cost $O_B(1)$ before rescaling.

To control the frequencies below $t_K$ on the full chain, put $g_k=c\rho^{b_{k-1}}/m_k$ with a sufficiently small absolute $c>0$ and $k\ge1$. There are at most $C(1+n/\Lambda^k)$ eigenvalues with $|\lambda|\le g_k$. To see this, place the physical bond word beyond $D_k$ by uniform recurrence and extend it to whole tiles. Deleting at most two bonds separates the original chain. Zeroing all seed rows and columns in the extended path is a perturbation of rank at most twice the seed count and leaves a direct sum of the even interiors and isolated zero seeds. The inverse estimate gives a gap larger than $g_k$ on those interiors. Rank interlacing at the two ends of the interval proves the count. The scalar low-frequency filter is bounded by $\min(1,Ct_K/|\lambda|)$. The energies below $g_K$ cost $O_\delta(1)$ since $n=O_\delta(\Lambda^K)$. With $h=\lceil K/2\rceil$, on $g_{k+1}<|\lambda|\le g_k$ for $h\le k<K$ the total cost is at most
$$
 C_\delta(1+\Lambda^{K-k})e^{-\eta[K+3+2K(K-1-k)]}.
$$
This uses $m_{k+1}\le m_K$ and $c_K-K-b_k\ge K+3+2K(K-1-k)$. Above $g_h$ the total cost is at most $C_\delta e^{K\log\Lambda-\eta K^2}$. The resulting bound is $O_\delta(1)$ once $\eta K$ is larger than a fixed absolute constant, by the geometric series. Compression decreases the trace norm. These estimates prove, in both limits, lower and upper bounds on the rescaled full minimum of $\int_0^B f(x)\,dx$ and $\int_0^B f(x)\,dx+C(1+B)e^{-B}$.

### The two ends of the coefficient integral

For fixed $x\ge B_0$, freeze a length-$L$ path consisting of child-4 steps, with one more such step below it for the clipping estimate. Realize it physically at bottom levels with $\eta a\to x$. The detached-band estimate bounds its physical score by $CL(1+x)e^{-x}+o_L(1)$. The freeze comparison costs $O_B(1)+o_{B,L}(1)$ for a compact interval containing $x$. Dividing by $L$ and letting $L\to\infty$ proves the claimed tail bound with absolute $C$.

At $\rho=1$ the same block comparison gives $f(0)$ as the minimum clean core score per level as $N\to\infty$. More explicitly, take length windows with $M$ a sufficiently large fixed multiple of $\Lambda^{N+2}$. For each fixed $L$ discard a fixed number of initial levels, after which the fixed-$L$ freeze error is arbitrarily small. Partition and join blocks as above, using the constant weight $f_L(0)$. The two normalized bounds differ from $f_L(0)/L$ by $O(1/L)$ as $N\to\infty$. The clean chain gap is of order $1/n$ and $t_N=1/|R^N(C)|\asymp 1/n$ in these windows. Below $t_N$ the scaled frequency range, the gap and the cross-rank bound give $O(1)$ trace norm. The upper-frequency error is also $O(1)$.

For completeness, the clean full midpoint score is $(1/6)\log n+o(\log n)$. The sine eigenvectors $\sqrt{2/(2n+1)}\sin(\pi ki/(2n+1))$ give the sign cross entries as $2\sin(\pi(i-j)/2)/(\pi(i-j))$ plus $O(1/n)$ uniformly on the cut. Summing the cosine progression gives a direct term with denominator $(2n+1)\sin(\pi(i-j)/(2(2n+1)))$ and a reflected term with $i+j$ in place of $i-j$. The reflected denominator is bounded below by a constant times $n$, and $\csc z-1/z$ is bounded there for the direct correction. After parity and sign changes the bulk entries give two blocks of the form $1/[\pi(p+q+\nu)]$, $\nu=1/2,3/2$, with row and column lengths $n/2+O(1)$. A bounded number of end rows or columns costs $O(1)$ in Hilbert–Schmidt norm. Embedding each block on unit cells of $[1,\lfloor n/2\rfloor+1]$ replaces it by the kernel $1/[\pi(x+y)]$ at $O(1)$ Hilbert–Schmidt cost, since the entrywise discrepancy on cell $(p,q)$ is $O((1+p+q)^{-2})$. The change $x=e^u$ sends this integral operator to convolution by $k(u)=1/(2\pi\cosh(u/2))$ restricted to an interval of length $\log n+O(1)$. Its norm is at most one and its Hilbert–Schmidt norm is $O(\sqrt{\log n})$. For each $a\ge1$ integral the cyclic integral for its $2a$-th power, divided by interval length, tends to $k^{*2a}(0)$. Fix the relative positions and apply dominated convergence to the common translation length, using $k\in L^1\cap L^\infty$. The Fourier transform is $\operatorname{sech}(\pi t)$ by the beta integral. The Hilbert–Schmidt comparisons change the cross moments $\operatorname{Tr}(Z^*Z)^a$ by $O_a(\sqrt{\log n})$, using the trace bound for $X^*X-Y^*Y$ and telescoping. Also $\|Z\|_1=O(\log n)$ directly from the gap, the cross-rank bound and integration in $dt/t$ between the gap and $1$. Since $\phi(z)=o(z)$ at zero, for every $\epsilon>0$ there is a polynomial $P$ with $P(0)=0$ and $|\phi(z)-P(z^2)|\le\epsilon z$. One obtains it by truncating $\phi(\sqrt y)/y$ at large height, approximating the truncated continuous ratio uniformly and multiplying by $y$. The moments and the trace bound then give the clean limit
$$
 \frac1\pi\int_{\mathbb R}\phi(\operatorname{sech}(\pi t))\,dt
 =\frac1{\pi^2}\int_0^\infty h((1+e^u)^{-1})\,du
 =\frac16 .
$$
In the last integral the terms $\log(1+e^{-u})$ and $u/(1+e^u)$ each integrate to $\pi^2/12$. As $\log n=N\log\Lambda+O(1)$ in the chosen windows, the block bounds give $f(0)=\log\Lambda/6$.

Continuity at zero gives $C_*>0$, and the tail bound gives finiteness and a truncation error $O((1+B)e^{-B})$. Sending $B\to\infty$ in the two physical bounds proves the window assertions. The lower estimate applies at every sufficiently large length, uniformly in the start. The upper estimate supplies arbitrarily large witnessing lengths for each start with the same constants. These facts give both liminf statements. The parity adjustment changes every entropy by at most $\log 2$.

### A numerical enclosure for the coefficient

Put
$$
 a_1=\frac2\pi\frac{5/e-785/e^{27}}{4\cdot27^3},\qquad
 C_-=\frac{a_1^2\log 2}{200}.
$$
Then $7.66\cdot10^{-13}<C_-\le C_*<1.417$. The bounds hold for the physical window minima and the two long-length lower envelopes above.

**Mass bounds.** Write $s_0=\rho^2$ and $v_j=\rho^{4j+4}$. In the exact recurrence for $u_j$, the extra pairs beyond $BCB$ in the $A$ row repeat the three common contributions with factor $s_0^2v_j$. The extra pairs in the $B$ row repeat the last two common contributions with factor $s_0v_j$. Hence $m_j/2=u_j(C)\le u_j(X)\le m_j$. The $C$ row gives $2\le m_{j+1}/m_j\le14$ for $\rho^2\ge1/2$. The lower bound uses the first $A$ and $BA$ pair, and the upper bound follows by bounding its four contributions in units of $u_j(C)$ by $2,4,3,4$. In particular, a two-sided junction mass lies in $[m_j,2m_j]$ and a one-sided mass in $[m_j/2,2m_j]$. The letter weights in the tile geometry bound each length between $\Lambda^j/2$ and $2\Lambda^j$, and $|D_j|<3\Lambda^j$ by summing the lengths of $R^i(P_0)=R^{i+1}(C)$.

**Lower bound.** At scale $k$, take the crossed tile and four neighbors on each side. On their segment choose positive $d_i$ with $d_i d_{i+1}$ equal to the bare hopping. If $d_*$ is the square root of the level-$k$ $C$ hopping, the signed seed deviations $\ell_i=(-1)^i\log(d_{\rm seed,i}/d_*)$ have alternating increments since the $C$ hopping is largest. Their magnitudes are bounded by the largest log ratio $\Delta$ of the three effective hoppings. Over nine steps their range is at most $5\Delta$. Adjust the initial $d$ to center this range at zero. For $D=d_*^{-2}$ this gives $|\log(d_{\rm seed,i}^{-2}/D)|\le5\Delta$. In the physical path take $4\le k\le\lfloor1/(25\eta)\rfloor$, with $\eta\le1/2048$. Then $\Delta=\eta(2k+2)$ and $5\Delta\le 2/5+10/2048<\log(3/2)$. Put $M_k'=Dm_k$ and assign half of each terminal seed's weight to its tile. The assigned weight on one parity is exactly $d_{\rm seed}^{-2}u_k(X)$.

The same estimates hold in the frozen matrix for $0\le x\le1/25$ and $2\le k\le L-2$. Write $T=G^{-1/2}B G^{-1/2}$ with $G=\operatorname{diag}g_i$ and bare hoppings $B_X=e^{-3x}$ for $A,B$ and $e^{-x}$ for $C$. Their alternating exponents in the three images are $7,7,5$, so at scale $k$ the exponents are $4k+3,4k+3,4k+1$. Take $D=e^{(4k+1)x}$ and $M_k'=D\mu^k$. Assign each elementary incident weight $r_X$ to its own tile. The mass of one parity is $d_{\rm seed}^{-2}\mu^k r_X$: at each parent the first $A$ and the subsequent $YA$ pairs give exactly $P(v)r=\mu r$, since the squared amplitude multiplier is $1$ for $B$ and $v$ for $C$. Each interior shared seed carries the two incident weights and an outer seed carries one. The largest log ratio is $2x$, so the centered seed deviation is at most $10x$. The row comparison $P_C\le P_B\le P_A\le2P_C$ gives $1/2\le r_X\le1$, and $\mu\ge3+4v\ge6$.

In either case the assigned mass per tile and parity is between $M_k'/3$ and $3M_k'/2$, and the nine-tile total is at most $27M_k'$. Omitting terminal seeds costs at most $3D/4$ per parity in the physical case and $3D/2$ in the frozen case, since the two ends have opposite parities. As $m_k\ge16$ and $\mu^k\ge36$ in the respective ranges, the interior mass per parity is at least $M_k'/4$.

Put $u=tM_k'$ and take $1/27\le u\le1$. After diagonal congruence by $d$ the internal bonds are one. The assigned imaginary masses $\tau_i$ sum to at most $27u$. Elimination adds nonnegative imaginary masses at the outer seeds, with the recursion $b^2/(\tau+w)$ across a bond of magnitude $b$. Any unassigned endpoint weight adds to this mass. Measure the interiors of tiles $-2$ and $+2$. Each lead to a measured site has two complete buffer tile interiors in its paired portion. For $U(a)=\left(\begin{smallmatrix}0&1\\1&a\end{smallmatrix}\right)$ one has $U(b)U(a)=\left(\begin{smallmatrix}1&a\\b&1+ab\end{smallmatrix}\right)$. Thus the diagonal entries of the paired product are at least one, and its off-diagonal entries dominate the two alternating mass sums, each at least $u/2$. A leftover factor dominates the coordinate swap. The full transfer sends a nonnegative input of coordinate sum one to a vector with each entry at least $u/2$ and sum at most $e^{S}$, where $S$ is the lead's total assigned mass $\sum\tau_i$. The induced mass $w$ therefore satisfies $1+w\le e^S/(u/2)$. On the intervening interval the positive continuant matrices $\left(\begin{smallmatrix}\tau_i&1\\1&0\end{smallmatrix}\right)$ have column-sum norm at most $1+\tau_i$. Including the two endpoint factors gives determinant magnitude at most $e^{27u}/(u/2)^2$. The endpoint inverse cofactor has unit magnitude.

For a positive bare path with imaginary diagonal $-itG$, the determinant on $N$ sites is $(-i)^N$ times a positive continuant, from the recurrence $F_j=tg_jF_{j-1}+b_{j-1}^2F_{j-2}$. The inverse cofactor between $i<j$ uses the two exterior determinants and the product of the intervening hoppings, giving phase $i^{1+i-j}$. Thus for opposite parities the real entry has fixed sign over all positive frequencies. Converting the determinant bound back to the original coordinates and integrating in $u$ gives entry magnitude at least $a_1\sqrt{g_i g_j}/(M_k'd_i d_j)$, with $g_i=1$ in the physical chain. Indeed $a_1=(2/\pi)\int_{1/27}^{1}(u/2)^2 e^{-27u}\,du$. The frozen filter contains the entire band because $M_k'=e^x q^{-k}\ge1$ and $q^L\le q^k/36<e^{-x}q^k/27$.

Both interiors belong to the respective sides of $J_{k+1}\setminus J_k$. Each parent has at least seven children, so the second neighbors lie in the three parent tiles making up $J_{k+1}$. The measured interiors have both incident weights in their shell, and the frozen compression weights there are one. The shells are nested and disjoint as differences, so the squares of these entries add across scales. The two opposite-parity rectangles at each scale contribute at least $2a_1^2/16$ to the squared Hilbert–Schmidt norm. The function $y\mapsto\phi(\sqrt y)$ is concave, since its derivative is $\operatorname{atanh}(\sqrt{1-y})/(2\sqrt{1-y})$. Hence $\phi(z)\ge(\log2)z^2$. This gives $\Psi_L(x,p)\ge (L-3)a_1^2\log 2/8$ for every legal $p$ when $0\le x\le1/25$. Minimize over paths, divide by $L$, pass to the limit, and integrate in $x$ over this interval to get $C_-$. For the physical estimate all the chosen collars fit once $n\ge32\Lambda^{\lfloor1/(25\eta)\rfloor+1}+2$, uniformly in the start. Summing the shell contributions and multiplying by $\eta$ gives the same lower constant in the physical limit.

The bounds $2718281828/10^9<e<2718281829/10^9$, $\pi<3141593/10^6$, and $\log2>693/1000$, with $785/e^{27}<785/2^{27}$, give $C_->7.66\cdot10^{-13}$.

**Physical witness and resolvent comparison.** Use the fixed chapter's $m_j,a_j,b_j,c_j,t_j$. For a fixed window ratio $\delta>0$, set $\kappa=\min(1,\delta)/32$, $K=\lfloor\log_\Lambda(\kappa M)\rfloor$ and $D_\delta=(1+\delta)\Lambda/\kappa$. Each window of midpoint bonds contains a full $R^K(A)$ tile uniformly in the start, since it begins beyond $D_K$ and the initial fragment and the next two tiles cost at most $6\Lambda^K$ bonds. Each non-$A$ root is followed by $A$. Follow child 4 at each descent, with indices starting at zero. The physical ends enclose the full tile, and $n\le D_\delta\Lambda^K$. At level $k$ eliminate only the complete level-$k$ tile interiors inside this root tile. Keep its terminal seeds and every physical exterior site. Use frequencies $\tau_k=2t_k$, with $\tau_0=2$.

Let $H=\left(\begin{smallmatrix} D&E\\E^*&A_0\end{smallmatrix}\right)$ in removed/retained order, $X=\operatorname{diag}(D^{-1},0)$, $G=I+E^*D^{-2}E$, $J=\binom 0I G^{1/2}$, $V=\binom{-D^{-1}E}I G^{-1/2}$, and $T=G^{-1/2}(A_0-E^*D^{-1}E)G^{-1/2}$. Then $HV=JT$, $HX+JV^*=I$ and $V^*V=I$. For $R=(H-it)^{-1}$ and $L=V(T-it)^{-1}V^*$, multiplying by $H-it$ gives
$$
 R-L=RHX(I+itL).
$$
Both outer factors have norm at most one by the spectral theorem, so $\|R-L\|\le\|D^{-1}\|$ at every $t>0$. The factor $I+itL$ acts as the identity on the orthogonal complement of $V$ and as $T(T-it)^{-1}$ in its range.

The physical complex cross resolvent has rank one, and spectral centering at $i/(2t)$ bounds its norm by $1/(2t)$. Averaging with its conjugate bounds the trace norm of the real cross resolvent by the same complex cross operator norm. Also $\phi$ is convex on $[0,1]$, since $\phi'(z)=u/\sinh u$ for $z=\operatorname{sech}u$, and hence $\phi(z)\le z\log2$. We may bound the entropy by $\log2$ times the sum of the trace norms of the frequency pieces, including the factor $2/\pi$ in the sign integral.

**Finite-scale comparison.** On the band $[\tau_{k+1},\tau_k]$ set $u=t/t_k$. For the scaling limit write $x=\eta k$, $z=e^{-x}$, $w=z^2$, $v=z^4$ and $\mu_0=3+4v$. The Perron root satisfies $\mu_0\le\mu(x)\le3+6v+4v^2\le3e^{2v}$. The mass recurrence gives $m_{k+1}/m_k\to\mu(x)$, so the band in $u$ tends to $[2q(x),2]$, where $q=v/\mu$. The exact ratio is $\tau_{k+1}/\tau_k=\rho^{4k+5}m_k/m_{k+1}$.

The repeated terms of the mass recurrence give $m_i/2\le u_i(Y)\le(1+\rho^{4i})m_i/2$. Thus a two-sided seed has squared mass in $[m_i,(1+\rho^{4i})m_i]$, and a one-sided seed obeys the same upper bound. In the bidiagonal inverse of an even pivot, after dividing by $\rho^{-b_i}$, entries are bounded by $w_i^{\#C}$, where $w_i=\rho^{2i+1}$ and $\#C$ counts the $C$'s in the corresponding segment of the diagonal pair list. The lists are $BCBBCB,BCBCB,BCB$. Both row and column sums are at most six, and at most $2+2w_i$ when $w_i\le1/2$. The additional comparison for the longest list is $1+3w_i+2w_i^2\le2+2w_i$. For $i=k-1-j$ the mass ratio tends to $\mu^{-j-1}$, the factor $\rho^{b_{k-1}-b_i}$ tends to $v^j$, and $t_km_k\rho^{-b_{k-1}}\to z$. The pivot expansion is dominated by $12\,2^{-j-1}$, so
$$
 \limsup t_k\|D^{-1}\|\le \frac{J_x(1+v)z}{\mu-v}
 \le A(x):=\frac{J_x(1+v)z}{3+3v},\qquad
 J_x=\begin{cases}2+2w,&w\le1/2,\\6,&w>1/2.\end{cases}
$$
Either one-sided value at $w=1/2$ gives the same integral.

**Weyl formula after cutting the coarse bond.** In $T/t_k$ label the crossed $A$ bond $(0,1)$ and the preceding $C$ dimer $(-1,0)$. In these units both dimer attachments have hopping at most $a_k^\circ=\rho^{3k+2}$, and the dimer hopping is at least $f_k^\circ=\rho^k/(1+\rho^{4k})$. These bounds tend to $a=z^3$ and $f=z/(1+v)$, respectively. Cut $(0,1)$ and denote the two resolvents at $\mathrm i u$ by $F_L,F_R$, with terminal diagonal entries $\mathrm i\ell,\mathrm i r$. The parity symmetry of the zero-diagonal path makes the diagonal entries purely imaginary, with $0<\ell,r\le1/u$. Eliminating sites to the left gives the recursion $h=1/(u+\gamma^2h_{\rm next})$ for the imaginary diagonal value, where $\gamma$ is the hopping in coarse units. The response at $-1$ looking left is at least $u/(u^2+(a_k^\circ)^2)$. Thus $u\ell\le d_k^2$, where
$$
 d_k^2=\frac{u^2+(a_k^\circ)^2}{u^2+(a_k^\circ)^2+(f_k^\circ)^2}.
$$
Rejoining the coarse bond adds a nonnegative term to the denominator at 0, so the joined diagonal obeys the same bound. For $\mathcal R=(T/t_k-\mathrm i u)^{-1}$ the identity $u\|\mathcal R e_j\|^2=\operatorname{Im}\mathcal R_{jj}$ gives $u\|\mathcal R e_0\|\le d_k$ and $u\|\mathcal R e_1\|\le1$.

If the restored bond has hopping $b$, the Schur equations at the two ends give
$$
 \mathcal R_{LR}=\frac{-b}{1+b^2\ell r}(F_L e_0)(e_1^*F_R).
$$
The denominator is $1-b^2(\mathrm i\ell)(\mathrm i r)$. The same resolvent identity gives the terminal column and row norms on the detached chains, so $u\|\mathcal R_{LR}\|=R_0/(1+R_0^2)$ with $R_0=b\sqrt{\ell r}\le a_k^\circ d_k/u$. Define $g(h)=h/(1+h^2)$ for $0\le h\le1$ and $g(h)=1/2$ for $h>1$. This is the maximum of the ratio on $[0,h]$.

**Lift mass on the opposite side of the cut.** Number the level-$(k-1)$ junctions of the crossed $R^k(A)$ span from 0 to 13, left to right. Repeating child 4 places the physical cut in the span between junctions 4 and 5. The left coarse seed is junction 0 and the right seed is junction 13. The raw lift magnitudes from either end tend in order to $1,1,w,w,w,v,v$. The first two finer columns from the left are at 0 and 2, reaching at most junction 3. Those from the right are at 13 and 11, reaching no farther left than junction 10. The ratio of a finer column's squared mass to its coarse seed's squared mass is at most $(1+\rho^{4(k-1)})m_{k-1}/m_k$, which tends to $(1+v)/\mu$. Disjoint supports therefore bound the squared leakage in either direction by $p$. For the right seed, the finer columns at $13,11,9,7$ all lie on the right. The column at 5 extends left only into the crossed $A$ child, where it is the right endpoint lift and the next choice is again child 4. At most a fraction $p$ of its mass can be on the left. Count all the mass at 3 and 1. The limiting squared leakage fractions from left to right and right to left are bounded, respectively, by
$$
 p=\min\!\left(1,\frac{v(3+2v)(1+v)}{\mu_0}\right),\qquad
 s_{\rm R}=\min\!\left(1,\frac{v(2v+p)(1+v)}{\mu_0}\right).
$$

Let $U_L,U_R$ be diagonal with entries equal to the square roots of the squared mass fractions of each normalized lift on the physical left and right. On each side the restricted columns have disjoint supports, so the lifted cross norm times $t$ equals $u\|U_L\mathcal R U_R\|$. First remove the part of $U_L$ at right seed 1, then remove the part of $U_R$ at left seed 0. The joined row and column bounds at 1 and 0 give limiting errors at most $\sqrt{s_{\rm R}}$ and $\sqrt p\,d$, respectively, where $d=\sqrt{(u^2+a^2)/(u^2+a^2+f^2)}$. The remaining block is bounded by the coarse cross norm. Combining the Schur comparison and the rank-one bound on the physical cross block gives the limiting upper bound on $t$ times the trace norm of its real part,
$$
 H(x,u)=\min\!\left(\tfrac12,\ A(x)u+g(ad/u)+\sqrt p\,d+\sqrt{s_{\rm R}}\right).
$$
After multiplication by $\eta$, the band sum is a Riemann sum in $x$. Within each band $dt/t=d\log u$, so the bound for $x\le B$, with $B\ge1$, is $\int_0^B\int_{2q(x)}^2 H(x,u)\,d\log u\,dx$. The mass and hopping bounds are uniform on positive compact scale intervals. Use the cap $1/2$ around the jump in $J_x$ and near zero, where the log band widths stay uniformly bounded, and shrink these intervals to zero. The first two bands also cost only $O(1)$.

**Large-scale tail.** For $x\ge B$ use the coarser comparison that detaches the whole dimer. In physical frequency units put $\alpha_k=\rho^{a_k}/m_k$ and $\gamma_k=\rho^{c_k}/[(1+\rho^{4k})m_k]$ for the attachment upper bound and dimer hopping lower bound. After both attachments are cut, the complement has zero cross block. The Schur self-energy has norm at most $\alpha_k^2/\gamma_k$, so the complement cross block is bounded by $\alpha_k^2/(\gamma_k t^2)$ and the block from the dimer to the right by $\alpha_k/(\gamma_k t)$. Clip the lifts to their seed sides. Each clipping error in operator norm has limiting bound $\xi=w\sqrt{(3+2v)(1+v)/\mu}\le w(1+v/3)$, so restoring the two sides costs at most $2\xi/t$. The limiting band integral of the complement term is at most $(1+v)(\mu-v)z/2$, using $2a_k-c_k-(c_{k+1}-(k+1))=k-1$. The dimer-to-right term and the two clipping terms together cost at most $(3+5v/3)w(4x+\log\mu)$. The pivot comparison contributes at most $4(1+w)z/3$.

Since $v\le e^{-4}<1/50$, one has $(1+v)(\mu-v)\le3+9v$ and $\log\mu\le\log3+1/25$. The sum of these three terms is bounded by
$$
 \tfrac{17}{6}e^{-x}+\tfrac43e^{-3x}+\tfrac92e^{-5x}
 +\tfrac{91}{30}e^{-2x}(4x+\log3+1/25).
$$
For the finite chains the bounds $6\rho^{-b_i}$ on the pivot norm, $2m_i$ on the lift mass and $2\le m_{i+1}/m_i\le14$ dominate each band by a constant times $(1+\eta k)e^{-\eta k}$. This bound is independent of the physical exterior and allows integration to infinity. With $z_B=e^{-B}$, the integrated tail is at most
$$
 \mathcal T(B)=\tfrac{17}{6}z_B+\tfrac49z_B^3+\tfrac9{10}z_B^5
 +\tfrac{91}{30}z_B^2(2B+1+\tfrac12\log3+\tfrac1{50}).
$$

**The two physical frequency endpoints.** Above $2$, the real trace norm bound is $\min(1/(2t),4/t^2)$, so the sign filter on this interval costs at most $(1+\log4)/\pi$ in cross trace norm. Below $\tau_K$, put $g_j=\rho^{b_{j-1}}/(24m_j)$ for $j\ge1$ and $h=\lceil K/2\rceil$. Placing a recurrent copy of the physical word inside whole level-$j$ tiles and zeroing their $l$ seeds costs rank at most $2l+4$, including the two cuts that isolate the physical chain. There are at most $l\le3+4n/\Lambda^j$ seeds. The even interiors have gap at least $2g_j$ from the bound $\|D^{-1}\|\le12m_j\rho^{-b_{j-1}}$, and there are exactly $l$ reference zeros. Two rank interlacings give at most $5l+8\le23(1+n/\Lambda^j)$ physical eigenvalues in $[-g_j,g_j]$.

The spectral multiplier of the filter below $\tau_K$ is bounded by $\min(1,\tau_K/|\lambda|)$ in absolute value. Compression decreases trace norm. The three ranges $|\lambda|\le g_K$, $g_K<|\lambda|\le g_h$ and $|\lambda|>g_h$ therefore give total cross trace norm bounded by
$$
 23(1+D_\delta)
 +\frac{1104(1+D_\delta\Lambda)e^{-\eta(K+3)}}{1-\Lambda e^{-2\eta K}}
 +96D_\delta e^{K\log\Lambda-\eta K^2},
 \qquad 2\eta K>\log\Lambda .
$$
Indeed for $g_{j+1}<|\lambda|\le g_j$ use $m_{j+1}\le m_K$ and $c_K-K-b_j\ge K+3+2K(K-1-j)$. For the last range use $2n\le2D_\delta\Lambda^K$ and $c_K-K-b_{h-1}\ge K^2$. The cross trace bounds at the two physical frequency endpoints vanish after multiplication by $\eta\log2$. In the first limit, take $M\to\infty$ at fixed $\eta$ and then $\eta\downarrow0$. In the joint limit take $\eta\downarrow0$ with $\eta\log M\to\infty$. In both, $\eta K\to\infty$. The repeated child-4 address supplies the witnesses for the bands above, uniformly in the start, so the bounds also apply to the fixed-start and moving-start long-length lower envelopes. The parity adjustment changes the rescaled value by at most $\eta\log2$. Restoring $2/\pi$ from the sign filter and $\log2$ from the entropy bound gives the upper bound in nats
$$
 C_*\le\frac{2\log2}{\pi}
 \left[\int_0^B\int_{2q(x)}^2 H(x,u)\,d\log u\,dx+\mathcal T(B)\right].
$$

**Integer certificate.** Set $\lambda=\log(129/128)$, $B=515\lambda$ and $y=u/2$. Use the grid endpoints $(128/129)^j$ for both $z=e^{-x}$ and $y$. Each rectangle has area $\lambda^2$ in the measure $dx\,d\log u$, bounded above by $(1/128-1/(2\cdot128^2)+1/(3\cdot128^3))^2$ from the alternating series. For each $x$ row, bound $q$ below by $v_{\rm lo}/(3+6v_{\rm hi}+4v_{\rm hi}^2)$ and include every whole cell whose upper $y$ endpoint bound reaches this lower bound. Round the upper bound for $H$ outward on each cell. Since $B<515/128$ and $\log3<1.10$, the tail satisfies $\mathcal T(B)\le3z_B+z_B^3+z_B^5+31z_B^2$. The inequalities $\log2<0.694$ and $\pi>3.141$ give $2\log2/\pi<442/1000$. The logarithm bounds follow from five terms of $2\operatorname{atanh}z$ and the geometric remainder. The lower bound for $\pi$ follows from the alternating series in Machin's formula.

The Python 3 certificate prints the cell count, the sum of cell bounds, the tail bound and the coefficient bound. The last three entries are scaled by $10^{16}$. The output is $611667$, $518403667425413903822$, $647641979203338$ and $14163033379204759$, giving $C_*\le1.4163033379204759<1.417$. [Integer certificate for the frequency integral](../replay/tribonacci-midpoint-weak-bounds.py)


The sharp $C_*$, the minimizing addresses at positive scales, and the crossover at bounded $\eta\log M$ remain open.
:::
