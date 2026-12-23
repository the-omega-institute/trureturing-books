# O.2.7.1 Scalar evaluation of the typical midpoint entropy coefficient {#sec-ch39-s05-s08-s07-midpoint-coefficient}

**Manual derivation.** Take $2n$ consecutive sites from the Tribonacci chain starting at an integer site $s\geq 0$. Keep its $2n-1$ internal bonds, with hopping magnitudes $\rho^2,\rho,1$ on $A,B,C$, respectively. Fix $0<\rho<1$ and let $E_s(n)$ be the von Neumann entropy of the left half in the half-filled ground state. We evaluate the typical coefficient $c(\rho)$ of $E_s(n)/\log n$. For every $\varepsilon>0$, the fraction of integer half-lengths $M\leq n<2M$ that deviate from this coefficient by more than $\varepsilon$ tends to zero as $M\to\infty$, uniformly in $s$. All logarithms are natural. Five scalar updates and a one-dimensional integral determine the coefficient. The error from stopping the recursion after $D$ levels decreases exponentially in $D$. [The typical-length result in Appendix O.2.7](ch39-s05-s08-s07-entanglement-lower-bounds.md#rem-ch39-p2e-tribonacci-typical-entropy-coefficient)

## The conditional entropy of a slice

At zero energy, the determinant of the even open chain has a single nonzero matching term. Chiral symmetry pairs the positive and negative energies, so the half-filled occupied projection is $(I-\operatorname{sgn}H)/2$. The coarse model preserves this pure-state structure. Write $\Sigma$ for the chiral sign at a coarse level, with $\Sigma^*=\Sigma$ and $\Sigma^2=I$. One refinement gives the unrotated sign $D_0+B_0\Sigma B_0^*$, where $D_0$ is the direct sum of local component signs with zero on their kernels, and $B_0$ embeds coarse sites in those kernels. In a whole component, the nonzero local sign modes have occupancies $0$ or $1$ and contribute zero entropy. [The finite model in Appendix O.2.8](ch39-s05-s08-s08-maximal-cut-entropy.md#sec-ch39-s05-s08-s08-maximal-cut-entropy)

The five-site component $BAAB$ has kernel vector $(\alpha,0,q,0,\alpha)^{\mathsf T}$ on sites $0,\ldots,4$. Set

$$
q=(1+2\rho^2)^{-1/2},\qquad \alpha=\rho q,\qquad
A_0=\alpha^2,\qquad a=(1+q)/2,\qquad b=1-a,\qquad a_4=\frac{2}{\sqrt{4+\rho^2}}.
$$

When the cut splits $BAAB$, compute the entropy on the **side that omits its central coarse seed $g$**, using purity to equate the two sides. The whole components on this side already contain exactly the kernel coordinates of the corresponding coarse side. Refinement adds just the one or two sites of the slice to those coordinates. The increase is therefore the slice entropy minus its mutual information with the coarse coordinates on the same side. This is the quantum conditional entropy of the slice given those coordinates. The coarse seed $g$ lies across the cut. Its correlations with the retained coarse coordinates determine how the slice couples to its environment. [The conditional entropy formula in Appendix O.2.9](ch39-s05-s08-s09-midpoint-tail-exponents.md#rem-ch39-p2e-tribonacci-strong-modulation-coefficient)

Let $O$ be the coarse side containing $g$ and $W$ the opposite side. Write $C=\Sigma|_O$ and $S=\Sigma|_W$ for the principal compressions, $R=P_W\Sigma P_O$, and $r=Re_g$. For $t>1$, put $u=t^{-2}$ and define the scalar response of the boundary Green function by

$$
G=\langle e_g,(tI-C)^{-1}e_g\rangle,\qquad
z=t^2-t(t^2-1)G
  =\langle e_g,(I-C^2)(I-uC^2)^{-1}e_g\rangle .
$$

Chirality makes the diagonal odd moments of $C$ vanish. The bound $-I\le C\le I$ gives $0\le z\le 1$. The identity $\Sigma^2=I$ gives $SR=-RC$ and $R^*R=I-C^2$, so the same scalar determines the response on the other side,

$$
r^*(tI-S)^{-1}r=\langle e_g,(I-C^2)(tI+C)^{-1}e_g\rangle=z/t.
$$

Only the outermost site of the added slice couples to the environment, through $\alpha r$. The two-site slice also has a sign matrix entry of magnitude $a$ between its sites. Let $J$ be the augmented sign compression and $l$ the size of the slice. Taking the Schur complement in $tI-J$ gives

$$
\frac{\det(tI-J)}{t^l\det(tI-S)}
=\begin{cases}
1-uA_0z & l=1,\\
1-u(a^2+A_0z) & l=2.
\end{cases}
$$

Write $h(x)=-x\log x-(1-x)\log(1-x)$ for the binary entropy with continuous endpoint values. A chiral compression pairs its nonzero eigenvalues as $\pm\lambda$. For each pair,
$\int_1^\infty\log(1-\lambda^2/t^2)\,dt=2h((1-\lambda)/2)-2\log 2$.
The one- and two-site increments are thus

$$
\begin{aligned}
\Delta_B&=\log 2+\int_1^\infty\log(1-uA_0z)\,dt,\\
\Delta_A&=2\log 2+\int_1^\infty\log(1-u(a^2+A_0z))\,dt .
\end{aligned}
$$

Both increments lie in $[0,\log 2]$. For the singleton, evaluating at $z\equiv1$ bounds the increment below by $(1-2A_0)\log 2$, using $h((1-x)/2)\ge(1-x^2)\log 2$. This binary entropy inequality follows from the even power series of $\log 2-h((1-x)/2)$, whose coefficients are nonnegative and sum to $\log 2$. For the pair, the lower bound follows from $a^2+A_0=1-b^2<1$ and the upper bound is $2h((1-a)/2)\le 2h(3/28)<\log 2$. A dimer gives a small check of the conditioning. If $g$ belongs to an isolated dimer on its own side, $z=0$ and the singleton contributes $\log 2$. If $g$ forms an isolated dimer across the coarse cut, $z=1$ and adding the singleton contributes $2h((1-\alpha)/2)-\log 2$. The singleton itself has occupancy $1/2$ in both cases.

## Updating the endpoint under refinement

Write $R(A)=ABACABABACABA$, $R(B)=ABACABACABA$, and $R(C)=ABACABA$. Number the bonds of a parent image from zero. A left endpoint query uses the left compression at the cut and reads its last site. For an image of $d$ bonds, the indices $0,1,2,d-2,d-1$ are the only ones that require a coarse response. The first three retain the first three, the first four, or all five sites of the left $BAAB$, querying sites $2,3,4$ respectively. The last two retain the first site or the first two sites in the right $BAAB$, querying sites $0,1$. The first three read the coarse endpoint on the left, and the last two switch to the coarse endpoint on the right. Reflecting the image gives the right query.

Let $T$ be the local sites retained on the query side, $b_T$ the restricted kernel column, and $D_T$ the local sign compression. Remove the pure modes of the whole components and take the Schur complement over their coarse coordinates. The queried Green function is then the corresponding diagonal entry of $(tI-D_T-m b_T b_T^*)^{-1}$. If the query side omits $g$, then $m=z/t$. If it contains $g$, first remove $g$ from that coarse side. The identity $G=(t-m)^{-1}$ gives $m/t=u(1-z)/(1-uz)$. Taking the polar factor of the hopping block gives the even-row, odd-column sign block of $BAAB$, up to an overall sign,

$$
\begin{pmatrix}a&b\\-\alpha&\alpha\\-b&-a\end{pmatrix}.
$$

For the first three sites, put $v_0=(\alpha,q)^{\mathsf T}$, $f=(b,\alpha)^{\mathsf T}$, and $K=I+uzv_0v_0^*/(1-uz)$. Eliminate the retained odd site after factoring $t$ out of $tI-D_T-m b_Tb_T^*$. The even block becomes $(1-u)K+uff^*$. The fine response is $\bigl[1-(K+uff^*/(1-u))^{-1}_{22}\bigr]/u$. Inverting the two-by-two matrix gives $F_0$ below. For the first four sites, eliminating both odd sites gives the even block $(1-u)K$. The diagonal at odd site $3$ gives $1-f^*K^{-1}f$, with $f^*v_0=\alpha a$. For all five sites, the pure modes give zero response and the squared weight of the queried site on the kernel is $A_0$. The final two cases require inverting a singleton and a two-by-two block with self-energy. The resulting updates are

$$
\begin{aligned}
F_0(z)&=\frac{A_0+(q^2-ua^2)z}{1-u(a^2+A_0z)},&
F_1(z)&=\frac{a^2}{1-uA_0z},&
F_2(z)&=A_0z,\\
F_3(z)&=\frac{1-A_0z}{1-uA_0z},&
F_4(z)&=\frac{1-a^2-uA_0z}{1-u(a^2+A_0z)} .
\end{aligned}
$$

All five maps send $[0,1]$ into $[0,1]$. Their denominators are positive, so it suffices to check the endpoint values. At all remaining indices the queried site belongs to a kernel-free component, so the response is independent of the coarse level. A singleton compression gives $1$, and a whole component gives $0$. The two- and three-site left slices of $BAB$ give $(1-a_4^2)/(1-ua_4^2)$ and $a_4^2$ respectively. The square of the two-site sign compression is $a_4^2 I$. The squared eigenvalues in the three-site compression are $0,1,1$, with squared weight $a_4^2$ on the kernel at the queried endpoint. The table lists the left query indices.

| Parent image | Response $1$ | Response $0$ | Two-site $BAB$ | Three-site $BAB$ |
| --- | --- | --- | --- | --- |
| $R(A)$ | $3,5,9$ | $4,8,10$ | $6$ | $7$ |
| $R(B)$ | $3,5,7$ | $4,6,8$ | — | — |
| $R(C)$ | $3$ | $4$ | — | — |

## The stationary average on actual open chains

Let $\beta>1$ satisfy $\beta^3=\beta^2+\beta+1$, and put $\Lambda=\beta^4$. The left and right Perron vectors of the parent-to-child count matrix are $v=(1,\beta^{-1},\beta^{-2})$ and $w=(1,\beta-1,\beta^{-1})^{\mathsf T}$. Put $p=1/(\Lambda v\cdot w)$. In a stationary address, each specific index from parent type $Y$ to child type $X$ has probability $p v_Y w_X$. Conditional on the child type $X$, the reverse probability of that parent and index is $v_Y/(\Lambda v_X)$. Mixing query types with weights $v_X/\beta$ therefore gives each index in parent $Y$ weight $v_Y/(\Lambda\beta)$, since $\sum_X v_X=\beta$. Each parent has one index for each of the five updates, and conditional on the update the older parent has the same mixture $v_Y/\beta$. Reflecting indices preserves the child type and parity update and exchanges the two query sides. The same mixture thus applies when the query switches sides.

Let $\delta_z$ denote a point mass at $z$ and $(F_i)_*$ the pushforward by $F_i$. The table gives the reset measure $\omega_t$, and the updates define the operator $\mathcal T_t$. The stationary distribution of the boundary response is

$$
\begin{aligned}
\omega_t&=\frac{(3v_A+3v_B+v_C)(\delta_0+\delta_1)
 +v_A\bigl(\delta_{(1-a_4^2)/(1-ua_4^2)}+\delta_{a_4^2}\bigr)}{\Lambda\beta},\\
\mathcal T_t\nu&=\Lambda^{-1}\sum_{i=0}^4(F_i)_*\nu,\qquad
\nu_t=\sum_{j\ge0}\mathcal T_t^j\omega_t .
\end{aligned}
$$

Term $j$ applies exactly $j$ updates towards finer levels from a reset. The reset mass is $1-5/\Lambda$, so $\nu_t$ is a probability measure and histories requiring at least $D$ lookback steps have mass $(5/\Lambda)^D$.

Let $I_B,I_A$ be the increments obtained by averaging the logarithmic integrands of $\Delta_B,\Delta_A$ against $\nu_t$. Set $H_4=2h((1-a_4)/2)$ and

$$
p_{\rm even}=p\bigl[w_C(2v_A+2v_B+v_C)+w_B(2v_A+v_B)\bigr].
$$

Each parent image has two outer $B$ bonds that cut off a singleton and two endpoint $A$ bonds that cut off a pair. The corresponding weights are $2\beta p w_B$ and $2\beta p$, with the parent types mixed as above. A split through a $C$ dimer, the intact $B$ dimer of $R(B)$, or either outer bond of the $BAB$ in $R(A)$ contributes $\log 2$. Their total weight is $p_{\rm even}$. The middle bond of $BAB$ contributes $H_4$ with weight $p$. Detached attachments contribute zero. Thus

$$
c(\rho)=\frac{p_{\rm even}\log 2+pH_4+2\beta p(w_B I_B+I_A)}{\log\Lambda}.
$$

This stationary average applies to the actual half-filled open chain. Set $K=\lfloor\log_\Lambda((M-1)/16)\rfloor$. Take the whole level-$K$ tile containing the physical midpoint and its two whole neighbors as a buffer within the actual chain, retaining all exterior sites and hoppings. Let $Z=Q\operatorname{sgn}(H)Q^\perp$ use the two sides of the actual open chain. For the rotated seed sign $\Sigma_{k_0}$ and its clipped isometric lift $\widehat V$, the three-tile comparison in Appendix O.2.8 gives $\|Z-Q\widehat V\Sigma_{k_0}\widehat V^*Q^\perp\|_1\le C_\rho$. The buffer contains the complete neighbors used at each level. Its extent on either side is at most $4\Lambda^K\le n-1$, so the estimate retains both physical endpoints and has the same constant for all starts, lengths and midpoint positions in the tile. The lift preserves the nonzero cross singular values. The entropy is the sum of the same $1$-Lipschitz function of those singular values for both signs, so the absolute entropy difference is at most $C_\rho$. Telescoping the seed entropies costs a summable rotation error, and the top entropy is bounded. The result is the sum of unrotated increments on the coarse signs of the rotated three-tile model of Appendix O.2.8 up to $O_\rho(1)$.

Fix $D$ and keep the increments with a reset among the preceding $D$ coarser steps. Every parent image used in the recursion belongs to the central tile, and the buffer supplies a complete neighboring image on either side. In particular, the queried $BAAB$ is an interior five-site component even along successive first or last bonds. The top $O(D+1)$ steps may be dropped. Turning off the $D$ rotations in the queried coarse sign while keeping the same sign at the top of the window changes the sign by at most twice the sum of the rotation errors in the window in operator norm. This bound tends to zero as the level grows. At each $t>1$ the difference of compressed resolvents is bounded by the sign error divided by $(t-1)^2$. The two logarithmic losses are bounded by $-\log(1-t^{-2})$, which grows like $|\log(t-1)|$ at $1$ and decays as $O(t^{-2})$ at infinity. This common integrable bound applies also to the supremum of the errors up to a factor of two. Dominated convergence gives uniform convergence of the increment errors to zero, hence their level average tends to zero as well.

The truncated scores and the indicators of missing a reset depend on finite address windows. For a complete address from a root of type $X$ to a bond of type $Y$, its uniform physical probability is $1/\ell_K(X)$ and its indexed Markov probability is $w_Y/(\Lambda^K w_X)$. Their ratio lies in $[\beta^{-1},\beta]$. For each fixed window score and fixed positive tolerance, the concentration estimate in Appendix O.2.7 bounds the exceptional Markov probability by $C e^{-\kappa K}$ from every root and parity. Cover the physical midpoint interval by the complete tiles it meets. Their total length is at most $M+2\max_X\ell_K(X)\le2M$, so at most $2\beta C M e^{-\kappa K}$ of the sampled lengths are exceptional, uniformly in the start. First take $M\to\infty$, using $K=\log n/\log\Lambda+O(1)$ for the number of levels, and then take $D\to\infty$. More explicitly, replace $\nu_t$ by $\sum_{j<D}\mathcal T_t^j\omega_t$ and multiply the two constants inside $I_B,I_A$ by its mass $1-(5/\Lambda)^D$. The resulting $c_D$ satisfies

$$
0\le c(\rho)-c_D(\rho)\le
\frac{2\beta p(w_B+1)\log 2}{\log\Lambda}\left(\frac5\Lambda\right)^D.
$$

## A reproducible numerical enclosure

Set $y=1/t$, so $u=y^2$. The weighted logarithmic loss to subtract from the entropy constants has integrand

$$
g_y(z)=\frac{-w_B\log(1-y^2 A_0z)-\log(1-y^2(a^2+A_0z))}{y^2}.
$$

Use its continuous value at $y=0$. For each fixed $y$, start at $L_0=0$ and iterate

$$
L_{j+1}(z)=g_y(z)+\Lambda^{-1}\sum_{i=0}^4 L_j(F_i(z)).
$$

Weight $L_D$ at the four reset values by $\omega_{1/y}$ to obtain $f_D(y)$. Its integral on $[0,1]$ gives the loss in $c_D$. Evaluation on a one-dimensional grid in $z$ only needs two consecutive iterates. If the linear interpolation error for each $L_j$ is at most $e$, the total interpolation error, including evaluation at the reset values, is at most $e/(1-5/\Lambda)$ because the transfer part contracts the supremum norm by $5/\Lambda$.

At $\rho=1/2$, using $D=18$, $1024$ equally spaced grid intervals in $z$, and $22$ dyadic integration panels gives

$$
0.12149194<c(1/2)<0.12149226 .
$$

The companion certificate [tribonacci-midpoint-coefficient.py](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/tribonacci-midpoint-coefficient.py) runs with Python 3.10 or later. It uses $L_{j+1}=g_y+\mathcal P L_j$ to bound first derivatives, where $\mathcal P L=\Lambda^{-1}\sum_i L\circ F_i$. It then uses $L_{j+2}=g_y+\mathcal P g_y+\mathcal P^2L_j$ to bound second derivatives. The first and second derivatives of a fractional-linear map $(az+b)/(cz+d)$ are bounded in absolute value by $|ad-bc|/\min(d,c+d)^2$ and $2|c||ad-bc|/\min(d,c+d)^3$, respectively. Two-by-two coefficient matrices multiply under composition. The interpolation error is at most the curvature bound times the squared grid spacing divided by $8$. For quadrature, each finite history gives $z(y)$ from a single finite chiral compression. Expanding $(I-y^2C^2)^{-1}$ shows that $z(y)$ has nonnegative coefficients, and the logarithmic loss series gives the same property for $f_D(y)$. At $\rho=1/2$, the bounds $0\le z\le1$ give $0\le f_D(y)<5$. On each panel $[1-2^{-j},1-2^{-j-1}]$, the half-width divided by the distance of the midpoint from $1$ is $1/3$. The Taylor remainder after order $15$ is therefore at most $5/3^{16}$. The eight rational nodes and their positive weights reproduce the odd moments exactly by symmetry. For degrees through $15$, the largest even-moment residual $\varepsilon_{\rm mom}$ is less than $10^{-14}$ by rational arithmetic. In the rescaled panel coordinate, the Taylor coefficients are nonnegative and sum to at most $5$. The moment residual therefore contributes at most $5\varepsilon_{\rm mom}$. The integral and the positive-weight rule each contribute at most $5/3^{16}$ in Taylor error. The omitted interval next to $1$ contributes at most $5\cdot 2^{-22}$. The enclosure includes outward rounding and the omitted address histories.

This gives a convergent evaluation at fixed positive hopping ratio. Taking the length limit first and then $\rho\downarrow0$ gives $c(0^+)=(1-1/(v\cdot w))\log 2/\log\Lambda$ by dominated convergence at each finite history and the uniform history tail. In this limit exactly the $B,C$ bonds contribute $\log 2$. The same argument gives the iterated limit $c(1^-)$ by evaluation of the scalar formula at $\rho=1$. Whether the stationary integral for fixed $0<\rho<1$ admits a finite elementary expression remains open. An individual increment can depend on arbitrarily old history. In $R(A)$, precede index $1$ by $D$ copies of index $2$. An earlier index $4$ or $6$ resets the response to zero or to a positive value, respectively. The $D$ applications of $F_2$ preserve this distinction, so the two histories give different singleton increments.
