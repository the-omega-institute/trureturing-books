# O.2.7.3 Midpoint entropy near the homogeneous chain {#sec-ch39-s05-s08-s07-s03-weak-modulation-entropy}

::: {.remark #rem-ch39-p2e-weak-modulation-midpoint-edge title="A Sharp Uniform Entropy Lower Bound near the Homogeneous Chain"}
**Manual derivation.** Consider an actual half-filled open path of $2n$ sites, zero on-site terms and nearest-neighbor hopping magnitudes in $[\rho^2,1]$. A diagonal gauge makes every hopping positive. Let $E_\alpha(n)$ be the Rényi entropy of the first $n$ sites in nats, with $\alpha=1$ denoting von Neumann entropy. As $n\to\infty$ and $\rho\uparrow1$, with arbitrary relative speeds, put $L=\min(n,(1-\rho)^{-1})$. Uniformly over the hopping words,

$$
 \liminf\frac{E_\alpha(n)}{\log L}\ \ge\ \frac{1+1/\alpha}{12}\qquad (0<\alpha\le\infty),
$$

with $1/\infty=0$. If $n(1-\rho)=o(\log n)$, the ratio converges to the displayed coefficient for each fixed order, uniformly over all hopping words. For example, every Tribonacci start attains it when $1-\rho=(\log\log n)/n$. For the actual Tribonacci chains put $\eta=-\log\rho$. Whenever $\eta\log^2 n\to0$, one has $E_\alpha(n)/\log n\to(1+1/\alpha)/12$. Taking the long-chain limit first, their lowest midpoint entropy grows on the scale $1/\eta$. More precisely, if $E_{\alpha,s}(n)$ denotes the entropy at starting site $s$, then $E_{\alpha,s}(n)\ge c\min(\log n,1/\eta)-C$ for every start and half-length. For each fixed order the minimum over $M\le n<2M$ has order $\min(\log M,1/\eta)$ at every start. The constants are uniform for small $\eta$ and independent of the starting site. Subtracting $(n\bmod 2)\log2$ preserves these asymptotics.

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

**How far the Tribonacci chain stays close to the homogeneous chain.** Write $\eta=-\log\rho$. On any segment of $m$ bonds choose positive numbers $d_i$ by taking $d_1=1$ at its first site and $d_{i+1}=t_i/d_i$ for hopping $t_i$. Each $\log d_i$ is, up to sign, $\eta$ times the alternating charge of a prefix of the segment. The frozen interval bound gives $|\log d_i|\le C\eta\log^2(m+2)$ at every start. [@thm-ch39-p2e-tribonacci-uniform-log-squared]

On the full chain this writes $H=D H_0 D$, $D=\operatorname{diag}(d_i)$. Suppose $\delta=C\eta\log^2(2n+2)\to0$. Then $\|D^{\pm1}-I\|=O(\delta)$ and the gap is at least $c/n$ by $H^{-1}=D^{-1}H_0^{-1}D^{-1}$. In the preceding rational approximation use $g=c/n$, giving $\sum_i s_i(Z)^p=O_p(\log n)$ for every $p>0$. The two full cross blocks now differ in trace norm by $O(1+\delta\log n)$. Indeed

$$
 (H-it)^{-1}=D^{-1}(H_0-itD^{-2})^{-1}D^{-1}.
$$

On $1/n\le t\le1$ the middle inverse has norm at most $\|D\|^2/t$ by its imaginary part. The resolvent identity bounds the difference from the clean resolvent by $O(\delta/t)$, including the two outer factors. The real cross blocks have rank at most two each. Below $1/n$ the gaps bound both resolvent norms by $O(n)$, and above one their real parts have norm at most $2/t^2$. Integrating proves the trace-norm estimate. Telescoping moments of the two contractions now costs $o(\log n)$, so the entropy approximation gives $E_\alpha(n)/\log n\to(1+1/\alpha)/12$ uniformly in the start whenever $\eta\log^2 n\to0$.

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

If $K\eta\ge B_p$ for a sufficiently large constant, every estimate above is uniform already at that $K$. Indeed at levels $k\ge K/2$ one has $\eta k\ge H$, and $2p\eta K>\log\Lambda+1$ makes the low-frequency sum geometric. Taking $pB_p\ge\log\Lambda+1$ bounds the remaining cost by $C_p e^{-K}$. Thus the selected entropies are $O_\alpha(1/\eta)$. If $K\eta<B_p$, use the full-chain diagonal factorization and the frozen charge bound. They give $\|H^{-1}\|\le Cn\exp(C\eta\log^2(2n+2))$. The rational cross-rank estimate with $g=\|H^{-1}\|^{-1}$ therefore bounds the full entropy by $C_\alpha(1+\log n+\eta\log^2(2n+2))=O_\alpha(\log M)$ for every $n$ in the window. In this regime $\log M\le C_\alpha/\eta$, so this estimate also gives the claimed minimum of the two scales. The lower bound holds for every half-length by the disjoint rectangles. The leading coefficient on the $1/\eta$ scale remains open.
:::
