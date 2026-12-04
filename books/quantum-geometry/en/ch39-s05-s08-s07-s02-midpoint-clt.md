# O.2.7.2 Gaussian fluctuations of half-filled midpoint entropy {#sec-ch39-s05-s08-s07-s02-midpoint-clt}

::: {.remark #rem-ch39-p2e-tribonacci-midpoint-clt title="A Uniform Midpoint Central Limit Law for Actual Open Chains"}
**Manual derivation.** Fix $0<\rho<1$. On the actual $2n$-site open chain from integer site $s\ge0$, the bonds are consecutive letters of the infinite Tribonacci word $W$, with hoppings $\rho^2,\rho,1$ on $A,B,C$. Let $E_s(n)$ be the entropy of the first $n$ sites at half filling, and $c(\rho)$ the typical coefficient of O.2.7. Write $\beta^3=\beta^2+\beta+1$ with $\beta>1$, $\Lambda=\beta^4$, and let $\Phi$ be the standard normal distribution function. All logarithms are natural. There is a finite $V_\rho>0$ such that for all sufficiently large integers $M$, [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]

$$
\sup_{s\in\mathbb Z_{\ge0}}\ \sup_{x\in\mathbb R}
\left|
\frac1M\#\left\{M\le n<2M:\frac{E_s(n)-c(\rho)\log n}{\sqrt{V_\rho\log n}}\le x\right\}
-\Phi(x)
\right|
\le \frac{C_\rho}{\sqrt{\log M}} .
\tag{1}
$$

For $n$ uniform on the integers in this window, the variance of $(E_s(n)-c(\rho)\log n)/\sqrt{\log n}$ also tends to $V_\rho$, uniformly in $s$. The proof gives a convergent first-return formula for $V_\rho$.

### Physical comparison and local entropy increments

Set $b_0=\log 2$ and $K=\lfloor\log_\Lambda((M-1)/16)\rfloor$. The midpoint bonds $s+n-1$ lie beyond the initial prefix $D_K$ of $W=D_K R^K(W)$. Here $|D_K|<3\Lambda^K$ and the three images are $R(A)=ABACABABACABA$, $R(B)=ABACABACABA$, and $R(C)=ABACABA$. The regular depth-$K$ tile containing a midpoint and both its neighbors fit in the corresponding physical chain. Every midpoint is at least $M-1\ge16\Lambda^K$, and the first regular tile ends before $5\Lambda^K$, so both neighbors are regular. Throughout the window $\log n=K\log\Lambda+O(1)$, uniformly in $s$. The O.2.8 comparison can use this common $K$ since the buffer fits and the shorter side has $n=O(\Lambda^K)$ sites. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient] [@rem-ch39-p2e-tribonacci-midpoint-tail-exponents]

The three-tile cross-block estimate and clipped isometries of O.2.8 give an **absolute** $O_\rho(1)$ entropy difference between the physical midpoint and the rotated pure sign model at the seed cut on grid $k_0$, for fixed $k_0=k_0(\rho)$. For the physical sign cross block $Z=Q\operatorname{sgn}(H)Q^\perp$, its clipped model counterpart differs by at most $C_\rho$ in trace norm for all buffered positions and lengths. A cross singular value $z$ contributes $\varphi(z)=h((1+\sqrt{1-z^2})/2)$ to the entropy, where $h$ is the binary entropy in nats. With $u=\sqrt{1-z^2}$, the derivative $z\operatorname{atanh}(u)/u$ is at most one because $\operatorname{atanh}(u)\le u/\sqrt{1-u^2}$. The endpoint bounds follow by continuity. Thus the singular-value variation inequality bounds the absolute entropy error by the same $C_\rho$. We can remove all the rotations at an additional $O_\rho(1)$ cost. Remove them from fine to coarse. At grid $k$ let $J$ be the product of the finer, now unrotated, kernel isometries into grid $k_0$. The lower local sign modes are orthogonal to $\operatorname{ran}J$, so the conjugation induced by $E_k$ on grid $k_0$ is $I+J(E_k-I)J^*$. Each seed column of $J$ stays in the two incident grid-$k$ spans. Indeed, each kernel column reaches only within its incident finer spans, and refinement of a span retains its endpoints. The lifted disjoint rotation supports are still orthogonal. Supports confined to one side preserve the entropy. If the seed cut crosses the grid-$k$ bond $p,p+1$, columns with indices $\le p-1$ or $\ge p+2$ lie on their respective sides. A rotation support of diameter at most $24$ whose lift meets both sides therefore uses only a bounded number of coordinates near $p,p+1$. The crossing conjugation differs from identity by bounded rank and operator norm at most $\epsilon_k$. Expanding its conjugation of a sign bounds the change in cross trace norm by $O(\epsilon_k)$. The sum is finite by O.2.8. [@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient]

With rotations removed, write the fine sign as $X=D+B\Sigma B^*$, with $\Sigma$ the coarse sign, $D$ the local component signs, and $B$ the kernel isometry. Each is in the parity gauge of O.2.8. At each coarse cut keep two functions, one for each boundary seed $g$ in its own side. If $C$ is the compression of $\Sigma$ to that side, write $G_g(u)=\langle g,(uI-C)^{-1}g\rangle$ for $u>1$. Detaching the $A$ attachments of the $C$ dimers leaves $C,B,BAB,BAAB$ in the interior. The middle site of each $BAAB$ is a coarse seed. If a fine cut touches such a component, that seed is one of the two endpoints of the parent bond. The common ends $ABACABA$ of the neighboring images determine the slices across the parent junctions, including for the first or last child. Thus the indexed child and parent parity determine the signed local matrices for both endpoint queries. [@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient]

For either fine endpoint in a kernel-free component its diagonal resolvent is local. In a $BAAB$ component let $U$ be its slice on the queried side, $D_U$ the compressed local sign, and $v_U$ the slice of its unit kernel vector. Removing pure modes of whole components and eliminating the remaining whole kernel coordinates shows that the fine endpoint diagonal is the corresponding diagonal of $(uI-D_U-mv_Uv_U^*)^{-1}$. Writing $\mathcal S$ for the queried side, the scalar is

$$
m=
\begin{cases}
u-1/G_g(u),&g\in\mathcal S,\\
u-(u^2-1)G_g(u),&g\notin\mathcal S .
\end{cases}
\tag{2}
$$

In the first case, $\Sigma_{gg}=0$ and the Schur complement at $g$ gives the formula. In the second, write $\Sigma=\left(\begin{smallmatrix}S&A\\ A^*&C\end{smallmatrix}\right)$ with $g$ on the $C$ side. The identities $SA=-AC$ and $A^*A=I-C^2$ give $m=\langle g,(I-C^2)(uI+C)^{-1}g\rangle$. Chirality gives $\langle g,Cg\rangle=0$ and identifies the diagonal resolvents of $C$ and $-C$, yielding (2).

Let $r$ be the fine entropy minus the coarse entropy. A cut between components has $r=0$. A split kernel-free component contributes its fixed slice entropy. For a split $BAAB$ choose the side omitting $g$. On this side the whole local modes contribute zero entropy and the whole kernel coordinates have compression $S$. Schur elimination gives the determinant ratio $\det(uI-D_U-mv_Uv_U^*)/u^{|U|}$ after dividing the normalized fine determinant by the normalized coarse one. For any chiral compressed sign $C$ of dimension $d$, with $h(p)=-p\log p-(1-p)\log(1-p)$, its entropy minus $db_0$ is $\int_1^\infty\log\big(\det(uI-C)/u^d\big)\,du$. In fact each eigenvalue pair $\pm\lambda$ uses $\int_1^\infty\log(1-\lambda^2/u^2)\,du=2h((1-\lambda)/2)-2b_0$, including $\lambda=1$ by integrability. It follows that

$$
r=|U|b_0+\int_1^\infty
\log\!\left(\frac{\det(uI-D_U-mv_Uv_U^*)}{u^{|U|}}\right)\,du
.
\tag{3}
$$

For a split component the difference from the whole-component marginal entropy has absolute value bounded by the slice marginal entropy, by subadditivity and the entropy triangle inequality. The one- and two-site slice bounds of O.2.8 give $|r|\le b_0$. Equations (2) and (3) therefore give a bounded reward and exact boundary update from the two incoming functions and one indexed edge. [@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient]

Fix the unrotated model separately on each three-tile buffer, with the fixed pair sign at grid $K-1$ of O.2.8. Extend the same unrotated component recursion below $k_0$ through grid zero. This adds only $k_0$ bounded increments. A subtile of depth $L\le K-1$ inside the central tile fixes its seed cut at grid $L$, hence fixes both incoming functions for all its physical bonds. Write $S_L=\sum_{j=1}^L r_j$ for its internal score, taken in order from coarse to fine. The omitted entropy at grid $L$ is at most the bounded terminal entropy plus $(K-1-L)b_0$. We have the pointwise comparison

$$
|E_s(n)-S_L|\le C_\rho(1+K-L)
\tag{4}
$$

whenever the midpoint lies in that subtile. The comparison uses the true exterior in the physical estimate and holds for every such midpoint.

### Address law, returns, and variance

Use the vertex $x=(X,e)$ of type $X$ and first-site parity $e$. An indexed child $i$, starting at zero, goes to $(R(X)_i,e+i\bmod 2)$ with probability $w_{R(X)_i}/(\Lambda w_X)$, where $w=(1,\beta-1,\beta^{-1})^{\mathsf T}$. Write $X_j$ for the vertex after $j$ choices and $P$ for the vertex transition. The two-step choices $(0,0),(1,0),(1,1),(0,1),(1,3),(0,3)$ reach all six vertices from each root, so $P^2$ is positive. With $v=(1,\beta^{-1},\beta^{-2})$, the stationary law is $\pi(X,e)=v_X w_X/(2vw)$. The two-sided law $\Pi$ has these starting weights and the indexed transition products on every finite interval. A full depth-$L$ tile with root $x$ gives the exact path law

$$
\frac{d\mathbb U_{x,L}}{d\mathbb P_x}
=\frac{g(X_L)}{(P^L g)(x)},\qquad g(Y,e)=1/w_Y .
\tag{5}
$$

Indeed the path probabilities telescope, and each indexed path corresponds to one physical bond. For a block of edges with $a$ steps before it and $b$ after it, summing the last $b$ replaces $g(X_L)$ by $P^bg$ at the block's end. Positivity of $P^2$ gives $\|P^jg-\pi g\|_\infty=O(\theta^j)$ and the corresponding total variation mixing for root distributions, for some $\theta<1$. Thus the block law differs from its stationary law by $O(\theta^a+\theta^b)$ in total variation, uniformly in the root and block length. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]

Mark index $4$ from $(A,0)$ to itself. It cuts a detached $A$ attachment between a whole $C$ dimer and a whole $BAB$, giving zero reward and both new functions $u/(u^2-1)$. Use a two-edge path to $(A,0)$ and then the marked edge. The probability of this prescribed triple is at least $p=(\min w/(\Lambda\max w))^3>0$, so the chance of waiting more than $3j$ steps for a mark is at most $(1-p)^j$, uniformly in the initial vertex. The past of a stationary path almost surely contains a mark. Starting just after its last mark defines the stationary reward at the next step, because every occurrence fixes the vertex and both entire boundary functions. From the marked state let $T$ be the time to the next mark and $R_T$ its accumulated reward including that mark. Successive pairs $(T,R_T)$ are independent copies under the indexed Markov law, and $|R_T|\le b_0 T$. Set

$$
\mu=\frac{\mathbb E R_T}{\mathbb E T},\qquad
\sigma^2=\frac{\mathbb E(R_T-\mu T)^2}{\mathbb E T},\qquad
V_\rho=\frac{\sigma^2}{\log\Lambda}.
\tag{6}
$$

These expectations can be taken over first-return words, each of probability $\Lambda^{-T}$. Truncation at length $d$ in the moments through degree two costs $O_\rho((d+1)^2\theta_0^d)$ for some $\theta_0<1$, by the exponential tail.

**Four choices by hand.** From either parity of $A$, $4444$ always cuts the detached attachment and earns zero. The word $3344$ follows $A\to C\to C\to A\to A$. The first two cuts split isolated $C$ dimers and each earns $b_0$. The third is the detached attachment after the central dimer of $R(C)$, and the fourth is the marked type of attachment in $R(A)$. Both earn zero. Both words preserve terminal parity, end at $A$, and leave both functions equal to $u/(u^2-1)$. The reward difference is $2b_0$ even with any common continuation. In (6), the one-step return $4$ and the four-step return $3344$ from $(A,0)$ have respectively $(T,R_T)=(1,0)$ and $(4,2b_0)$ with positive probabilities. Thus $\sigma^2>0$.

For a physical four-site example, the triples $ABA$ and $ACA$ both occur in $R(A)$. With outer hopping $a=\rho^2$ and central hopping $b=\rho$ or $1$, the even-to-odd hopping block has rows $(a,0)$ and $(b,a)$. Its orthogonal polar factor has diagonal $2a/\sqrt{4a^2+b^2}$, so the left two sites have entropy $2h((1-2a/\sqrt{4a^2+b^2})/2)$. The midpoint with central $C$ has strictly larger entropy at this length.

### Complete-tile estimate with the endpoint weight

Let $t$ be a complex moment parameter and $z$ mark the number of steps. From the reset state put $F(z,t)=\mathbb E[z^T e^{tR_T}]$, and let $B(z,t)$ have coefficient at $z^m$ equal to $\mathbb E[e^{t S_m}g(X_m);T>m]$. From an admissible initial state $\xi$ (vertex and two boundary functions), use its first mark time $D_\xi$ and define $A_\xi(z,t)=\mathbb E_\xi[z^{D_\xi}e^{tS_{D_\xi}}]$. Define $B_\xi$ as $B$ with this initial state and with $D_\xi$ in place of $T$. A state coming from a finite buffer can be continued for any number of steps by refining its grids. The local rules depend on the incoming functions and indexed edge only, and the mark makes every such continuation agree with the same reset dynamics. The generating function of the endpoint-weighted moment from $\xi$ is

$$
U_\xi(z,t)=\sum_{m\ge0}z^m\mathbb E_\xi[e^{tS_m}g(X_m)]
=B_\xi(z,t)+\frac{A_\xi(z,t)B(z,t)}{1-F(z,t)} .
\tag{7}
$$

Condition on the first mark and use its fixed outgoing data to obtain (7). Uniform exponential tails and $|S_m|\le b_0m$ give absolutely convergent series for $F,A_\xi,B,B_\xi$, uniformly bounded and holomorphic on the interior of a closed product of disks $|z|\le r_0$ and $|t|\le\delta_0$, for some $r_0>1$ and $\delta_0>0$. This applies also to all initial states in (4). At $t=0$, $F(1,0)=1$ and $F_z(1,0)=\mathbb E T>0$. For $|z|<1$ its modulus is less than one. On $|z|=1$, equality $F(z,0)=1$ would require $z^T=1$ on the support, and $T=1$ has positive probability. Hence $1$ is the only zero of $1-F(z,0)$ on the closed unit disk. Isolation of the simple zero and compactness allow a circle of radius $r\in(1,r_0)$ enclosing this zero alone. By the implicit function theorem and Rouché's theorem, for a smaller disk in $t$ the sole zero inside this circle is simple and has the form $z_0(t)=e^{-\psi(t)}$ with $\psi(0)=0$. Implicit differentiation of $\mathbb E e^{tR_T-\psi(t)T}=1$ gives $\psi'(0)=\mu$ and $\psi''(0)=\sigma^2$.

Subtract from (7) the pole term $\kappa_\xi(t)/(1-z/z_0(t))$, where $\kappa_\xi=A_\xi(z_0,t)B(z_0,t)/(z_0F_z(z_0,t))$. The remainder is holomorphic inside the circle and uniformly bounded on it, since its denominators stay away from zero there. Cauchy's estimate yields coefficients bounded by $C r^{-L}$. Shrink the disk so $|z_0(t)|<\sqrt r$. Dividing the coefficient by the exact denominator in (5), which is bounded above and away from zero, gives

$$
\mathbb E_{\mathbb U_{x,L}} e^{tS_L}
=e^{L\psi(t)}a_{\xi,L}(t),\qquad
a_{\xi,L}(0)=1,\qquad |a_{\xi,L}(t)-1|\le C_\rho |t| .
\tag{8}
$$

Indeed the amplitude after factoring out $e^{L\psi(t)}$ is uniformly bounded and holomorphic on a fixed disk. Cauchy estimates on a smaller disk give the stated bound and uniformly bounded first and second derivatives at zero. A further fixed shrink makes its logarithm holomorphic. Thus the mean is $L\mu+O_\rho(1)$ and the variance $L\sigma^2+O_\rho(1)$, uniformly in $\xi$. The same proof with terminal observable identically one gives those moment estimates under the Markov law. It applies to the stationary reward by conditioning on its past and averaging the uniformly bounded amplitudes.

This gives a second variance bound from the two equal-terminal words. For $4m$ stationary steps, condition on the preceding past and on the endpoints of successive four-edge blocks. For blocks equal to $4444$ or $3344$ starting at $A$, reveal only membership in that pair, and reveal every other word. Each eligible block has two equally likely choices, independently conditioned on this record, by the Markov product and equal endpoints. Changing one choice leaves all other block rewards fixed and changes the total by $2b_0$. The expected number of eligible blocks is $2m\,\pi_A\Lambda^{-4}$, where $\pi_A=\pi(A,0)+\pi(A,1)$. Total variance and the stationary moment estimate from (8) give

$$
\sigma^2\ \ge\ \frac{\pi_A b_0^2}{2\Lambda^4}.
\tag{9}
$$

For the tile normal approximation let $\sigma=\sqrt{\sigma^2}$. Use $t=iy/(\sigma\sqrt L)$ in (8). Taylor expansion of $\psi$ through order two gives a remainder at most $C_\rho|y|^3/\sqrt L$ in the centered exponent. For $|y|\le\delta\sqrt L$ with fixed sufficiently small $\delta>0$, that exponent has real part at most $-y^2/4$. Integrating the exponential along the segment between that exponent and $-y^2/2$, and using (8), bounds the characteristic function difference by $C_\rho (|y|+|y|^3)e^{-y^2/4}/\sqrt L$. Esseen's smoothing inequality bounds the Kolmogorov distance by a constant times the integral of this difference divided by $|y|$ over that interval, plus $C/(\delta\sqrt L)$ for the bounded normal density. This proves a uniform $C_\rho/\sqrt L$ bound for $(S_L-\mu L)/(\sigma\sqrt L)$.

### From complete tiles to arbitrary physical windows

Start by subdividing the intersected depth-$K$ tiles once, so every retained root has depth at most $K-1$. Recursively subdivide only fragments straddling an endpoint of the physical window, retaining complete tiles at their first eligible depth. At most two fragments need subdivision at any depth, and each has at most thirteen children. The initial number of intersected tiles is bounded because each depth-$K$ length is comparable to $\Lambda^K$. Treat a single bond as a depth-zero tile. If $p_i$ is the fraction of sampled bonds in retained depth $L=K-i$ tiles, there are boundedly many at each depth and

$$
p_i\le C\Lambda^{-i},\qquad
\sum_i p_i(1+i)^2\le C,\qquad 1\le i\le K .
\tag{10}
$$

All bounds are uniform in the start. In each retained tile the conditional sampling law is exactly (5). The same decomposition gives the two-sided stationary law in the interior of a physical address. A fixed block far from both ends has the tile mixing estimate above unless its coarse position fell in the omitted prefix. The fraction with omitted prefix longer than $i$ is $O(\Lambda^{-i})$, so the block law converges uniformly to $\Pi$ as its distances to the ends grow.

For $L\ge K/2$, the tile estimate compares $(S_L-\mu L)/(\sigma\sqrt L)$ to $\Phi$. The scale change to $\sqrt K$ changes the normal distribution function by $O(i/K)$ uniformly in its argument, using boundedness of $|x|\Phi'(x)$. The center change and the deterministic comparison (4) shift the normalized variable by at most $C_\rho(1+i)/\sqrt K$. Bounding the distribution of a pointwise perturbed variable between the two shifted distributions and using the bounded normal density gives a conditional error $C_\rho(1+i)/\sqrt K$ for $(E_s(n)-\mu K)/(\sigma\sqrt K)$. The total weight of $L<K/2$ is exponentially small. Summing by (10) gives $C_\rho/\sqrt K$.

For the second moment, (8) and (10) give mean $O_\rho(1)$ and second moment $K\sigma^2+O_\rho(1)$ for the mixture of $S_L-\mu K$. The mean within depth $L$ is $-\mu i+O_\rho(1)$, and its conditional variance is $L\sigma^2+O_\rho(1)$. The difference in (4) has bounded $L^2$ norm under the mixture, so by Cauchy–Schwarz the physical second moment differs by $O_\rho(\sqrt K)$ and its mean is still $O_\rho(1)$. These bounds also imply $E_s(n)/\log n\to\mu/\log\Lambda$ in probability uniformly over starts. The density limit in O.2.7 identifies this with $c(\rho)$. Finally, $\log n=K\log\Lambda+O(1)$ and $E_s(n)=O_\rho(K)$ give a uniform pointwise difference $O_\rho(K^{-1/2})$ upon changing the normalization and center to those in (1). The same change preserves the second-moment limit. This proves (1) and the variance claim. The bounded mean correction is analyzed below. The order-one fluctuation law remains open. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]

### A logarithmic cusp in the mean as the length window moves

Write $M_j(u)=\lceil u\Lambda^j\rceil$, $20\le u\le30$, and average the residual entropy over the actual chains in that window,

$$
H_{s,j}(u)=\frac{1}{M_j(u)}\sum_{M_j(u)\le n<2M_j(u)}
                    [E_s(n)-c(\rho)\log n].
$$

At every fixed start $s$, these functions have uniformly convergent subsequences as $j\to\infty$. Every limit $H_s$ has the same leading change at the phase

$$
\kappa=\frac{v\cdot\mathbf{1}}{v\cdot w},\qquad
u_*=\kappa(2+7\beta/2+4\beta^2)=24.9891\ldots .
$$

Put $a_5=(1+(1+2\rho^2)^{-1/2})/2$, $P_\rho=2h((1-a_5)/2)$ with $h$ the binary entropy, and $\mu=c(\rho)\log\Lambda$. For either sign of $\delta$,

$$
H_s(u_*+\delta)-H_s(u_*)=
\frac{2(b_0+P_\rho)/3-\mu}{u_*\log\Lambda}\,
              \delta\log(1/|\delta|)+O_\rho(|\delta|).
$$

The coefficient is positive. Thus even after subtracting the logarithmic mean, arbitrarily close phases give different limiting offsets. The existence of a single limiting profile along all depths remains open.

**Control on short intervals.** Throughout $20\Lambda^j\le n\le 61\Lambda^j$ we can use the common buffer depth $K=j$ in (4). Write $F_s(n)=E_s(n)-c(\rho)\log n$. Any interval of $m$ successive half-lengths in this range, with $1\le m\le\Lambda^j$, has

$$
\left|\operatorname{avg} F_s\right|\le C_\rho[1+\log(\Lambda^j/m)] .
$$

Indeed, begin with tiles of depth $L=\min(j-1,\lfloor\log_\Lambda m\rfloor)$. Boundedly many meet the interval since $\ell_L(X)\asymp\Lambda^L$. Retain complete tiles and subdivide the two endpoint fragments as in (10). At depth $L-i$ their total retained fraction is $O(\Lambda^{-i})$. The mean internal score on each complete tile is $\mu(L-i)+O_\rho(1)$ by (8), uniformly in its incoming state. Formula (4) costs $O_\rho(1+j-L+i)$, and $c(\rho)\log n=\mu j+O_\rho(1)$. Summation gives the bound.

For integers $M<N<2M$, shifting $[M,2M)$ to $[N,2N)$ removes $[M,N)$ and adds $[2M,2N)$. If their respective averages of $F_s$ are $A_I,A_J$, and $H(M)$ denotes the original full-window average, the change is

$$
H(N)-H(M)=\frac{N-M}{N}\,[2A_J-A_I-H(M)] .
$$

Here $H(M)=O_\rho(1)$ by (8)–(10). The short-interval estimate bounds the modulus at grid phase separation $\eta\le1/2$ by $C_\rho\eta(1+\log(1/\eta))$. Linear interpolation on the mesh $\Lambda^{-j}$ has the same bound up to a constant, by concavity, and changes the step functions by $O_\rho((j+1)\Lambda^{-j})$. Arzelà–Ascoli gives the claimed subsequences. One can take the same subsequence for all integer starts by diagonal extraction.

**Two periodic addresses.** Measure length in units of $\kappa\Lambda^j$. Perron convergence gives $\ell_j(X)/(\kappa\Lambda^j)\to w_X$ and $|D_j|/(\kappa\Lambda^j)\to d=w_C\Lambda/(\Lambda-1)=(\beta^2-1)/4$. In these coordinates child $i$ of $X$ sends the coordinate $x$ relative to its parent to $\Lambda x-\sum_{h<i}w_{R(X)_h}$. Put $y=u_*/\kappa$, $a=(1+2\beta-\beta^2)/4$, $b=(-3+4\beta-\beta^2)/4$. Counting from zero, $W_{24}=A$, $W_{49}=B$, and

$$
y=d+\sum_{i<24}w_{W_i}+a,\qquad 2y=d+\sum_{i<49}w_{W_i}+b .
$$

These equalities follow by summing the first $24$ and $49$ letters of $W$ and using $\beta^3=\beta^2+\beta+1$. From $(A,a)$, index $4$ returns to $(A,a)$. From $(B,b)$, indices $2,12,5$ pass through $(A,(1-4\beta+3\beta^2)/4)$ and $(A,(5-\beta^2)/4)$ and return to $(B,b)$. In particular $a$ and $b$ are more than $2/100$ from the ends of their respective tiles, as follows from $1.83928<\beta<1.83929$.

For small $|\delta|>0$ let $r$ be the largest multiple of three with $|\delta|\Lambda^r\le\kappa/100$. At phases $u_*$ and $2u_*$ both displaced endpoints by $\delta$ and $2\delta$ lie strictly inside the same respective depth-$r$ address cylinders. Fix $\delta$ first. Physical endpoints and their fixed-depth descendant boundaries converge in the scaled coordinates, including the shift $(s-1)/(\kappa\Lambda^j)$ and the integer rounding. Thus for all large $j$ each of the two short intervals lies in a single depth-$(j-r)$ tile. Its relative length there is bounded below independently of $r$, since $|\delta|\Lambda^r>\kappa/(100\Lambda^3)$. Decomposing either interval into complete descendants as above, the mean of the remaining $j-r$ score steps is $\mu(j-r)+O_\rho(1)$. A retained tile reached after $i$ extra steps contributes at most $ib_0$ before its internal score, and the weights $O(\Lambda^{-i})$ make this error summable.

Use (4) at $L=j-1$ to keep the $r-1$ known prefix rewards with a bounded physical error. At the lower endpoint child $4$ is a detached $A$ at every step, with reward zero. Each upper cycle begins with the detached child $2$ of $B$. Its right endpoint response is zero, since the reflected index $8$ in $R(B)$ is a whole-component query. Child $12$ of $A$ then cuts the final $A$ bond and queries that right endpoint. Its pair increment is exactly $\Delta_A(0)=P_\rho$. Child $5$ cuts an outer $BAB$ bond and contributes $b_0$. The first step omitted at grid $j$ affects only a bounded number of rewards, since the next detached child $2$ fixes the needed right response again. The lower and upper interval averages are consequently $-\mu r+O_\rho(1)$ and $[(b_0+P_\rho)/3-\mu]r+O_\rho(1)$, respectively. [Boundary queries and slice increments in O.2.7.1](ch39-s05-s08-s07-s01-midpoint-coefficient.md)

For $\delta<0$ the same interval identity uses the two strips to the left of the endpoints with the opposite sign. Pass to any uniformly convergent subsequence at fixed $\delta$, use $r=\log(1/|\delta|)/\log\Lambda+O(1)$ and $1/(u_*+\delta)=1/u_*+O(\delta)$. This gives the stated expansion. Finally, the detached indices of $A,B,C$ number $4,4,2$, respectively. Each has stationary weight $v_X/(\Lambda\,v\cdot w)$ in parent $X$, and every reward is at most $b_0$. Therefore

$$
\frac23-\frac{\mu}{b_0}\ \ge\
\frac{4v_A+4v_B+2v_C}{\Lambda\,v\cdot w}-\frac13
=\frac{3\beta^2-4\beta-1}{3\Lambda\,v\cdot w}>0 .
$$

**Which part of a profile can depend on the subsequence?** Consider two uniform phase limits along independently chosen depths. Even the starting sites may move, provided both normalized starts $s_j/\Lambda^j$ tend to the same finite value $\xi$. The two profiles then differ by a Lipschitz function on $[20,30]$. In particular this holds for any two fixed starting sites.

To see this, form the primitives $G_j(x)=\Lambda^{-j}\sum_{M_j(20)\le n<M_j(x)}F_{s_j}(n)$ on $[20,60]$. The short-interval estimate gives uniform boundedness and the same modulus of continuity up to a vanishing mesh error. Extract uniformly convergent primitives along further subsequences, without changing the prescribed profile limits. For a limiting primitive $G$, its phase profile is $[G(2u)-G(u)]/u$. The integer endpoints $2M_j(u)$ and $M_j(2u)$ differ by at most one, costing $O_\rho(j\Lambda^{-j})$.

In the half-length coordinate the limiting root tiles start at $\kappa(d+\sum_{i<k}w_{W_i})-\xi$. Fix any complete cylinder $C=[a,b)$ of relative depth $r\ge1$ inside $(20,60)$. The corresponding finite tiles have endpoints tending to $a,b$ in both sequences. The three-tile model in (4) starts with the fixed pair sign on grid $j-1$. Its cut index after the first child $i_1$ is $|R(W_{k-1})|+i_1$ measured from the start of that buffer. The pair is cut at even index and whole at odd index, giving both input responses $1$ or both $0$, respectively. All three images have odd length. Thus the next $r-1$ indexed rewards have the same sum $P_C$ in both sequences, using the scalar updates of O.2.7.1. On the complete tile the mean suffix is $\mu(j-r)+O_\rho(1)$ by (8). Using (4) with $L=j-1$ gives mean residual $P_C-\mu r+O_\rho(1)$ with a constant uniform in $r$ and $C$. The modulus of continuity allows the rescaled finite endpoints to be replaced by $a,b$ in each primitive limit. For the difference $B$ of the two limits it follows that $|B(b)-B(a)|\le C_\rho(b-a)$. In an arbitrary interior interval sum this estimate over its complete depth-$r$ cylinders and let $r\to\infty$. The two endpoint fragments shrink to zero, so continuity gives the Lipschitz bound everywhere. It passes to $[B(2u)-B(u)]/u$.

The normalized start matters. Take $\xi=\kappa(5+4\beta+7\beta^2)/4$ and $s_j=\lfloor\xi\Lambda^j\rfloor$. With $\tau=\xi/\kappa$, the phase endpoints now have bond coordinates $y+\tau$ and $2y+\tau$. Their root indices are $34$ of type $C$ and $59$ of type $A$. The two prefix counts of $(A,B,C)$ are $(19,10,5)$ and $(32,18,9)$. Subtracting the root origins gives local coordinates $w_C/2$ and $z=(1-2\beta+\beta^2)/2$. In the first tile child $3$ fixes $w_C/2$ and cuts a dimer with reward $b_0$. In the second, children $4,8$ alternate between $z$ and $1-z$, each with reward zero. These identities follow from the child coordinate formula, and all three positions are more than $2/100$ from the tile ends. Repeating the two-strip argument with $r$ even gives the cusp coefficient $(-b_0-\mu)/(u_*\log\Lambda)$ for this moving start. It has the opposite sign to the fixed-start coefficient, even on a common depth subsequence.

**How rough is a typical phase?** Fix $\rho$ and a finite normalized start $\xi$, and let $H$ be any physical limit profile above. Put $h_m=\Lambda^{-m}$. For a given increment $h$ write $m=\lfloor\log_\Lambda(1/|h|)\rfloor$ and $D_hH(u)=[H(u+h)-H(u)]/h$. For Lebesgue-almost every $u\in(20,30)$ and each sign $q=\pm1$,

$$
 \frac{\sigma}{u}\ \le\ \limsup_{h\to0}
 \frac{q\,D_hH(u)}{\sqrt{2m\log\log m}}\ \le\ \frac{3\sigma}{u}.
$$

Thus at a typical phase the slopes oscillate in both directions on the indicated iterated-logarithm scale. At almost every phase the coefficient on the larger $|h|\log(1/|h|)$ scale is zero. For every fixed $\varepsilon>0$ the phases with $\limsup_{h\to0}|H(u+h)-H(u)|/(|h|\log(1/|h|))\ge\varepsilon$ have Hausdorff dimension strictly below one. These conclusions hold simultaneously for all limit profiles at the given $\xi$, since their differences are Lipschitz.

Let $T_m(x)=P_C-m\mu$ on each depth-$m$ cylinder $C$ of the limiting tape. Its length is $\kappa w_X\Lambda^{-m}$ for its last type $X$. The preceding estimate for the primitive $G$ gives mean slope $T_m+O_\rho(1)$ on every complete cylinder. Linear interpolation of $G$ at the depth-$m$ endpoints therefore has uniform error $O_\rho(\Lambda^{-m})$ on compact interior intervals. Indeed a child adds one bounded centered reward to $T_m$, so its interpolation slope differs from its parent's by $O_\rho(1)$. Consecutive interpolants coincide at the parent endpoints, differ by $O_\rho(\Lambda^{-m})$ inside, and converge to $G$ by continuity. Summing this geometric bound proves the error estimate. Consequently an increment of $G$ across any strip of length $O(h_m)$ equals the integral of $T_m$ there up to $O_\rho(h_m)$.

Under uniform phase in a complete cylinder the digit transitions have exactly the indexed law, by the child lengths. For almost every $x$, the sequence $T_m(x)/\sqrt{2m\log\log m}$ has upper and lower limits $\sigma$ and $-\sigma$. Indeed after the first reset the pairs $(T,R_T)$ of (6) are independent and identically distributed. The centered cycle rewards $Y=R_T-\mu T$ have mean zero and variance $\sigma^2\mathbb E T>0$. The Hartman–Wintner law of the iterated logarithm applies to their partial sums. The time of the $j$th return is asymptotic to $j\mathbb E T$ by the strong law. The exponential tail and Borel–Cantelli give $T_j=O_\rho(\log j)$ almost surely for the $j$th cycle length, so the unfinished cycle changes the centered sum by only $O_\rho(\log m)$. The initial wait is finite almost surely. This proves the stated limits at all depths. [Hartman and Wintner, *On the Law of the Iterated Logarithm*](https://doi.org/10.2307/2371287)

On the bounded tape the indexed exponential moment in (7) with terminal observable one gives constants $C,c,a_0>0$ with

$$
 |\{x:|T_m(x)|\ge a m\}|\le C\exp(-ca^2m),\qquad 0<a\le a_0 .
$$

Indeed $\psi(t)-\mu t=O_\rho(t^2)$ near zero. Use opposite real tilts of magnitude proportional to $a$ on each of the finitely many initial cylinders.

Put $k=\lceil3\log_\Lambda m\rceil$. The phases for which $u$ or $2u$ lies within $2h_m$ of a depth-$(m-k)$ endpoint have measure $O(\Lambda^{-k})$. These measures are summable. Outside those sets, for every $h_m/\Lambda<|h|\le h_m$ both endpoint strips stay within their respective depth-$(m-k)$ cylinders. Along each strip $T_m$ therefore varies by $O_\rho(k)$. Interpolation, boundedness of $G$ and the formula for $H$ give

$$
 u\,D_hH(u)=2T_m(2u)-T_m(u)+O_\rho(\log m)
$$

for almost every $u$ and all sufficiently large $m$, uniformly within each scale. At almost every $u$ the preceding iterated-logarithm limits hold at both $u$ and $2u$. Divide by $\sqrt{2m\log\log m}$. The three terms counted with multiplicity are each bounded in absolute value by $\sigma+o(1)$. On a subsequence where the normalized score at $2u$ tends to $q\sigma$, the signed difference has upper limit at least $2\sigma-\sigma=\sigma$. Taking $h=h_m$ realizes these subsequences. At a specified normalized start the constants depend on the joint endpoint fluctuations.

For Lebesgue-almost every normalized start $\xi\ge0$ the two signed upper limits above equal $\sqrt5\,\sigma/u$ at almost every phase. In the coordinates of the original tape the two evaluation points are $x=u+\xi$ and $y=2u+\xi$. The linear change $(u,\xi)\mapsto(x,y)$ has absolute Jacobian one. On any product of initial cylinders endowed with product Lebesgue measure the digit sequences at $x$ and $y$ are independent indexed chains. Their two first-child states are fixed after conditioning on those children. Two independent copies have a simultaneous marked return with exponential tail: from every pair of vertices both copies can take the prescribed two-edge bridge and then their common mark at the third step with probability at least $p^2$. After a simultaneous mark both full states are fixed. Thus the combined reward $2r_y-r_x$ has independent return cycles, and its exponential return identity has limiting logarithmic moment per step $\psi(2t)+\psi(-t)$ by independence and (8) with terminal observable one. Its first and second derivatives at zero are $\mu$ and $5\sigma^2$, respectively. Equivalently the cycle mean and centered second moment per expected cycle length have those values, by the same differentiation as in (6). The preceding return-time proof of the iterated-logarithm law now gives limsup and liminf $\pm\sqrt5\,\sigma$ for the centered combined score, including along the return times. Countably many cylinder rectangles cover the relevant part of the tape up to endpoints. The unit-Jacobian change and Fubini give the almost-every-start statement, and the strip estimate transfers it to the physical difference quotients.

For a fixed physical starting site the normalized start is zero. The joint return law can then be found from a finite graph. In units divided by $\kappa$ let $a_i=d+\sum_{l<i}w_{W_l}$ be the root origins. For the roots of $u/\kappa$ and $2u/\kappa$ the two local coordinates satisfy $v_2=2v_1+b$ with $b=2a_i-a_j$. A state $(X,Y,b)$ represents the interval $I=[0,w_X]\cap[-b/2,(w_Y-b)/2]$ up to its endpoints. For child indices whose preceding sums of child weights are $p,q$, the next offset is $\Lambda b+2p-q$. Retain each labelled transition with positive child interval length. The probability is $|I'|/(\Lambda |I|)$ because the first local coordinate updates to $\Lambda v_1-p$.

The bounds $0\le i\le60$, $0\le j\le120$ include all roots needed on $20<u<30$, since $\kappa\ge1$, $w_X>1/2$ and $d>0$. Enumerating their full positive intersections gives a covering set of $59$ distinct seed states before clipping to the phase window. Refinement reaches $90$ states and $977$ labelled edges. Every state reaches every other, and four edges carry child index $3$ in both coordinates. The finite enumeration represents offsets in $\tfrac14\mathbb Z[\beta]$, testing signs by enclosing $\beta$ between consecutive rationals with denominator $10^{19}$. [Exact carry graph, variance, return counts, and positive endpoint certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/tribonacci-phase-slope.py)

Mark the simultaneous index-$(3,3)$ edge from $(A,A,(3,-4,1)/4)$ to $(C,C,(3,4,-3)/4)$, with triples giving coefficients of $1,\beta,\beta^2$. Both paths then end on a split $C$ dimer with response pair $(1,1)$, and the carry is fixed. By finite strong connectivity this edge is reached within bounded time with uniformly positive probability from every state. Its return time $T_*$ has an exponential tail. A complete return earns $Y=2R_y-R_x$, where the two scores follow the scalar rules of O.2.7.1 along the labelled edges. The pairs $(T_*,Y)$ of successive cycles are independent and identically distributed. Each marginal coordinate is uniform on a subinterval, so both obey the marginal strong law. Comparing with the cycle strong law yields $\mathbb E Y=\mu\mathbb E T_*$. The exact constant at every fixed starting site is therefore $\sigma_*/u$ for both signed upper limits, where

$$
 \sigma_*^2=\frac{\mathbb E[(Y-\mu T_*)^2]}{\mathbb E T_*}.
$$

The expectations are sums over first-return paths with geometric tails. The return-time iterated-logarithm argument and the strip estimate apply on every initial cell and hence on each clipped subinterval. In particular $\sigma\le\sigma_*\le3\sigma$.

The fixed-start constant differs from the generic one for all sufficiently small positive $\rho$. As $\rho\downarrow0$ each normalized reward on a fixed return word tends to the indicator of a $B$ or $C$ child, by the strong-modulation scalar limit below. The graph law is independent of $\rho$ and $|Y|\le3(\log2)T_*$. Dominated convergence reduces the limiting normalized variance $\sigma_*^2/(\log2)^2$ to the variance per step of $f(X,Y,b)=2\mathbf{1}_{Y\ne A}-\mathbf{1}_{X\ne A}$. The calculation above encloses this limit in $[1.107283,1.107284]$ and the corresponding generic limit $5\sigma^2/(\log2)^2$ in $[1.138071,1.138072]$.

For either the combined observable or the first-coordinate indicator, let $P$ be the graph transition matrix and $\pi$ its stationary law. Every row of $P^6$ has mass at least $10^{-3}$ at the same checked state. Thus $\operatorname{osc}(P^{6j}g)\le(1-10^{-3})^j\operatorname{osc}(g)$, with $\operatorname{osc}(g)=\max g-\min g$. Including the variance and twice the covariances through lag $K-1$, $K=32$, gives $\pi(f^2+2f\sum_{j=1}^{K-1}P^jf)-(2K-1)(\pi f)^2$. Absolute summability makes the full covariance sum the variance per step. The remaining sum has magnitude at most $12000\,\operatorname{osc}(f)\operatorname{osc}(P^Kf)$ by grouping lags in sixes. Each stationary mean $\pi g$ lies between the smallest and largest entries of $P^{32}g$. These bounds give the two enclosures using outward-rounded integer intervals.

For arbitrary $h$ choose $m$ with $\Lambda^{-m-1}<|h|\le\Lambda^{-m}$. Unless an endpoint strip meets a depth-$m$ cylinder with $|T_m|\ge am$, interpolation bounds the absolute profile increment by $3am|h|/u+O_\rho(|h|)$. Choose $a>0$ small enough that $a\le a_0$ and $3a/(20\log\Lambda)<\varepsilon$. The exponential bound and the minimum cylinder length give at most $C\Lambda^m e^{-ca^2m}$ exceptional cylinders. Enlarging each by $2h_m$ and taking its inverse image under either $u\mapsto u$ or $u\mapsto2u$ covers the exceptional phases at this scale by that many intervals up to a constant factor, of length $O(h_m)$. The limsup cover gives dimension at most $1-ca^2/\log\Lambda$ after decreasing $c$ if needed. The countable thresholds $\varepsilon=1/j$ give the almost-everywhere assertion. The bound applies to every finite normalized start.

**A whole interval of exact slopes.** Fix $0<\rho<1$, let $b=\log 2$, and take any limiting profile at normalized start zero. Write
$$
 E(a)=\left\{u\in(20,30)\;\middle|\;
 \lim_{h\to0}\frac{H(u+h)-H(u)}{h\log(1/|h|)}=a\right\}.
$$
For every $|a|\le b/(240\log\Lambda)$ and every nonempty open interval $J\subset(20,30)$,
$$
 \dim_{\rm H}(E(a)\cap J)>0.434 .
$$
For nonzero $a$ the preceding exceptional-set estimate also gives a strict upper bound below one. The same set works for all physical subsequential limits with normalized start zero, since Lipschitz differences disappear on this scale. This includes every fixed starting site.

The construction uses two families of return words in the joint graph of the phase $u$ and its doubled phase $2u$. Number each parent's child indices from zero. For type $A$ keep the reward-zero indices $2,4,8,10$ and the reward-$b$ indices $3,5,7,9$. For $B$ the corresponding sets are $2,4,6,8$ and $3,5,7$, and for $C$ they are $2,4$ and $3$. These are detached cuts, single dimer splits and the two outer cuts of a $BAB$ component, so their rewards are independent of the incoming response by O.2.7.1. All retained children are interior. Give an edge with respective digit rewards $bx,by$ the integer score $2y-x$.

From $S=(A,B,(-5,0,1)/4)$ count length-128 paths returning to $S$ using retained digits at both endpoints. If $C_m(v,k)$ is the number ending at $v$ with total score $k$, start with $C_0(S,0)=1$ and send each entry along each retained labelled edge to the entry with its score added. Counting labelled edges with multiplicity gives $C_{128}(S,-16)>7\cdot10^{58}$ and $C_{128}(S,104)>3\cdot10^{61}$. Thus their minimum $C_*$ satisfies $\log C_*/(128\log\Lambda)>0.434$, using $\Lambda<11.45$.

Both families consist of disjoint cylinder interiors of the same contraction $\Lambda^{-128}$ and with the same terminal joint interval. Given $J$, take any complete joint cylinder inside it and continue to $S$ by the strong connectivity above. This finite prefix fixes a cylinder in $J$ and affects asymptotic slopes by zero.

We need a physical slope, whose denominator includes the variable phase $u$. At each subsequent block boundary take any representative $v$ of the current cylinder and assign probabilities to the two families so the mean integer score per level is $(\mu+a v\log\Lambda)/b$. This lies between $-16/128$ and $104/128$ because $0\le\mu<2b/3$, $20<v<30$ and $|a|\le b/(240\log\Lambda)$. Within each family choose its return words uniformly. The representatives converge to the limiting phase $u$. Block scores minus their conditional means are bounded martingale differences, so their averages tend almost surely to zero. For example their partial sums have second moment $O(m)$; Chebyshev and Borel–Cantelli at square indices, followed by the bounded increments between squares, suffice. Consequently the joint uncentered reward per level tends to $\mu+a u\log\Lambda$. Every cylinder after $k$ returns has mass at most $C_*^{-k}$. At a fixed block depth the cylinder lengths are all a fixed multiple of $\Lambda^{-128k}$ and their interiors are disjoint. A ball of comparable radius meets only boundedly many such cylinders, giving lower local dimension at least $\log C_*/(128\log\Lambda)$ at almost every selected point.

Finally all selected children stay a fixed rescaled distance from both parent boundaries. Given $h$ of either sign, choose a block boundary depth $m=\log_\Lambda(1/|h|)+O(128+1)$ shallow enough that both endpoint strips stay in their respective depth-$m$ tiles, of lengths comparable to $\Lambda^{-m}$. The interpolation error of the limiting primitive on each strip is $O_\rho(\Lambda^{-m})=O_\rho(|h|)$, with a constant allowed to depend on the fixed block length. Thus $uD_hH=2T_m(2u)-T_m(u)+O_\rho(1)$, where the right side is the joint reward minus $m\mu$, up to the bounded prefix contribution. Dividing by $\log(1/|h|)$ gives the same $a$ for both signs. The mass estimate now applies to $E(a)\cap J$.

**Exact slope spectrum.** Let $L=\log\Lambda$ and $b=\log2$ and $d_x(a)=\lim_{r\downarrow0}\dim_{\rm H}(E(a)\cap(x-r,x+r))$ for $20<x<30$, and write $z=axL$. Fix $0<\rho<1$ and a physical limit profile at normalized start zero. The centered joint return $X=Y-\mu T_*$ defines a unique real analytic, strictly convex pressure on $\mathbb R$ by
$$
 \mathbb E e^{tX-K(t)T_*}=1,\qquad K(0)=K'(0)=0.
$$
Put $b_q=\lim_{s\to\infty}qK'(qs)$ for $q=\pm1$ and $I(z)=\sup_{t\in\mathbb R}(tz-K(t))$. The range of $K'$ is $(-b_-,b_+)$. For $a\ne0$, write $q=\operatorname{sgn}(a)$ and $c=b_q/(|a|L)$. For $20<x<30$ and $x\le c$,
$$
 d_x(a)=1-\frac{I(axL)}L .
$$
The formula at $x=c$ uses the endpoint value of $I$. For $x>c$ a neighborhood of $x$ has no points of $E(a)$. The almost-everywhere estimate above gives $d_x(0)=1$. In the interior of the derivative range, $I(z)=tz-K(t)$ with $K'(t)=z$. Since $K''(0)=\sigma_*^2$, the expansion at zero is $d_x(a)=1-x^2La^2/(2\sigma_*^2)+O_\rho(|a|^3)$, uniformly in $20<x<30$.

For the pressure, first compare full incoming histories along the same indexed suffix. For one coordinate the unrotated refinement of a coarse pure chiral sign $\Sigma$ has the form $D+J\Sigma J^*$, with $DJ=0$ and $D^2=I-JJ^*$, where $D,J$ are fixed by the refinement. The composed kernel columns have disjoint supports and nonzero entries at their seeds. Each stays inside its two original incident spans because each step retains the old seeds, each kernel column excludes all other seeds, and an interior seed reaches only into its incident subspans. Thus at most the two columns at the endpoints of the original cut bond can cross the final cut. Rotate each into its normalized restriction to its seed side. The combined orthogonal $U$ has $\operatorname{rank}(U-I)\le4$ and $\|U-I\|\le2$. Conjugation changes the cross block by at most $2\|U-I\|_1\le16$ in trace norm, hence changes the entropy by at most $16$ by the bound on $\varphi$ above. The clipped range $UJ$ and its orthogonal complement reduce the cut projection. The conjugated entropy is the coarse entropy plus the contribution of $UDU^*$ on that complement, which is independent of $\Sigma$. Telescoping the fine-minus-coarse entropy therefore bounds the change of the suffix score by $32$ on the same buffer.

For different buffers, on each use the reference chiral sign pairing the two cut endpoints across the bond and pairing the remaining sites in pairs of opposite parity. Each buffer admits this pairing since its two parity classes have equal size. Both reference responses are $1$. The scalar rules give the same reference score for the same parent type and indexed suffix, since the rules are invariant under the parity gauge. The difference is thus at most $64$ per coordinate and at most $192$ for the joint score $S_m$ obtained by accumulating $2r_y-r_x-\mu$ for $m$ steps. This comparison allows both histories to change together because their scores enter linearly. On a physical joint cell $S_m$ agrees with $2T_m(2u)-T_m(u)$ up to a uniform bounded error. Account for the first step omitted from $P_C$ and apply the same comparison to the remaining suffix.

Let $Z_m(\eta,t)=\mathbb E_\eta e^{tS_m}$, where $\eta$ specifies the carry vertex and full incoming histories and the expectation uses the interval transition probabilities. Initialize each type on a finite three-tile buffer and allow all its indexed refinements. A prescribed bounded-length bridge between vertices has probability bounded away from zero. Using that bridge, comparing at the destination by the $192$ bound, and dropping the same number of final steps in the other sum gives constant-factor comparison of $Z_m$ over all $\eta$. The bridge and the dropped steps have bounded cost because $0\le r_x,r_y,\mu\le b$ gives a centered step bound of $3b$. Shorter lengths satisfy the comparison directly. Conditioning on the first $m$ steps now bounds $Z_{m+n}$ between $C_t^{-1}Z_mZ_n$ and $C_t Z_mZ_n$ for a fixed reset initialization. Subadditivity and superadditivity after adding or subtracting $\log C_t$ give a per-step limit $K(t)$ and $Z_m(\eta,t)\asymp_t e^{mK(t)}$, uniformly in $m,\eta$, with constants bounded on compact real tilt intervals.

In the graph above, iterating the outgoing vertex sets six times from any vertex reaches all $90$ vertices. In a length-$m$ path under weights $e^{tS_m}$ times the interval probabilities, condition on the exterior labels and the entrance and exit vertices of a $13$-edge block. One filling takes six steps to the marked edge, traverses it, then takes six steps to the required exit. The path probabilities of the different fillings are equal by telescoping widths. Their block scores differ by at most $39b$ since each uncentered paired step lies in $[-b,2b]$, and even with both incoming histories changed, their common suffix scores differ by at most $192$. If $D_{\max}$ is the maximum outdegree, the specified filling has conditional probability at least $D_{\max}^{-13}e^{-(39b+192)|t|}>0$. This bound persists when conditioning on avoidance of the mark in previous disjoint blocks. Applying it to $\lfloor m/13\rfloor$ blocks bounds the no-mark weighted sum by $O_t(e^{mK(t)}\theta_t^m)$ for some $\theta_t<1$. The first-mark coefficients have the same bound by removing the last edge and using the bounded step cost.

At the reset let $F(r,t)=\mathbb E[r^{T_*}e^{tX}]$ and let $B(r,t)$ sum the weighted unfinished segments, with $r$ marking length. Both series converge on a disk larger than $r_0=e^{-K(t)}$. Decomposition at the first mark gives $\sum_m Z_m(t)r^m=B(r,t)/(1-F(r,t))$. For $0<r<r_0$ the sum is finite and $F<1$. The lower bound on $Z_m$ forces divergence as $r\uparrow r_0$, so $F(r_0,t)=1$. The exponential tail at each finite $t$ absorbs small complex variations of $t$ and of the pressure variable, since $|X|\le3bT_*$. The normalization is holomorphic there and its pressure derivative at the root is $-\mathbb E_t T_*<0$, where $\mathbb E_t$ uses the normalized tilted return law. Strict decrease gives uniqueness, and the implicit function theorem gives analyticity. Differentiation yields
$$
 K'(t)=\frac{\mathbb E_t X}{\mathbb E_t T_*},\qquad
 K''(t)=\frac{\mathbb E_t[(X-K'(t)T_*)^2]}{\mathbb E_t T_*}>0 .
$$
For strict positivity, from the reset take $(0,1)$ and then either
$
 [(5,5),(2,2),(7,2),(4,5)]\quad\text{or}\quad
 [(4,2),(2,9),(7,2),(4,5)] .
$
Both paths then finish with $(4,2),(4,12),(3,3)$, hitting the mark for the first time at step eight. The two middle portions earn $2b$ and $3b$ by the detached, dimer and outer $BAB$ rewards. Their common last pair $(4,5)$ fixes both full response pairs by the scalar table and its reflection, so the finishing scores agree. Each return has positive tilted weight. Their equal lengths and unequal scores imply the strict inequality, and centering gives $K'(0)=0$. Each first-return word $w$ has original probability $p(w)=\Lambda^{-|w|}$ by telescoping the interval widths.

For an interior point of a depth-$m$ joint cylinder choose the sign of $h$ towards its more distant boundary and $|h|$ one quarter of its width. The graph has finitely many positive widths and the primitive interpolation error is $O_\rho(\Lambda^{-m})$. The exact two-sided slope at $u$ therefore forces the centered joint reward divided by $m$ to tend to $a u\log\Lambda$. Cylinder endpoints are countable. On $(x-r,x+r)$ each such limit differs from $z$ by at most $|a|r\log\Lambda$. Every depth-$m$ cylinder has unnormalized length comparable to $\Lambda^{-m}$. Applying the moment bound with the signed tilt $t$ to the eventual reward constraint bounds the covering exponent by $1+[K(t)-tz+|ta|r\log\Lambda]/\log\Lambda$, after sending the tolerance in the eventual constraint to zero. Let $r$ tend to zero.

For the lower bound at $z=axL\in(-b_-,b_+)$, restrict the return normalization to words of length at most $M$ and call the root $K_M$. The tilted exponential tail and the nonzero pressure derivative give uniform convergence of $K_M$ and its first two derivatives on compact real tilt intervals. The exponential bound absorbs the powers of $|w|$ that arise on differentiation. On compact subintervals of $(-b_-,b_+)$, strict convexity then gives uniform convergence of the inverse tilts $t_M(z')$ to $(K')^{-1}(z')$. Choose an interval about $x$ small enough that its targets $z'=avL$ lie in such a compact subinterval. Extend a complete cylinder in the interval through the mark. At each subsequent return choose a representative $v$ of the current cylinder and sample $w$ with probability $p_{t_M}(w)=p(w)\exp(t_M(z')X(w)-K_M(t_M(z'))|w|)$. The conditional mean reward divided by the conditional mean length is $z'$. With $M$ fixed all increments are bounded. The strong law for martingale differences, applied to the lengths, scores and negative log probabilities, gives along almost every path ending at $u$
$$
 \frac{\sum X}{\sum |w|}\longrightarrow a u\log\Lambda,
 \qquad
 \frac{-\sum\log p_{t_M}(w)}{(\sum |w|)\log\Lambda}
 \longrightarrow 1-\frac{t_M(a u\log\Lambda)\,a u\log\Lambda-K_M(t_M(a u\log\Lambda))}{\log\Lambda}.
$$
Here $v\to u$ and the conditional expectations are continuous. These returns retain the physical two-sided slope. Just before each marked edge both coordinates choose the interior child $3$, so the eventual phase is separated from both parent endpoints by a fixed fraction of $\Lambda^{-m}$. The gaps between these guarded depths are at most $M$. For either sign of $h$ take the deepest such safe depth whose guaranteed interior distance exceeds $2|h|$. It differs from $\log_\Lambda(1/|h|)$ by $O(M+1)$, giving bounded error in the difference quotient after interpolation. The centered score at that depth differs from the last full-cycle score by $O(M)$. To pass from cylinder masses to balls, use the same guarded depths. The ball about the path of sufficiently small radius $c\Lambda^{-m}$ at a guard stays in its joint cylinder. The mass of that cylinder is at most that of the preceding return prefix, at most $M$ levels earlier. Successive guarded scales have bounded ratio for fixed $M$. Hence the second limit gives a lower bound for local dimension. Shrink the initial interval to $x$, then let $M$ tend to infinity. Together with the upper bound this proves the formula.

For each sign $q$, let $M_m(q)$ be the maximum $qS_m$ over depth-$m$ paths from a fixed initial state. Each such path has probability comparable to $e^{-mL}$. Hence for $s>0$,
$$
 sM_m(q)-mL-O(1)\le\log Z_m(\eta,qs)\le sM_m(q).
$$
Taking lower and upper limits in $m$, then sending $s\to\infty$, gives $M_m(q)/m\to b_q$, since convexity gives $K(qs)/s\to b_q$. The step bound and strict convexity give $0<b_q<\infty$. The lower bound also gives $K(qs)\ge sb_q-L$. Thus $I$ is infinite outside $[-b_-,b_+]$, and $I(qb_q)\le L$. Along each ray, $I(qz)=\sup_{s\ge0}(sz-K(qs))$ for $z\ge0$. Taking $z\uparrow b_q$ in this supremum gives continuity at the endpoint. In the open range $I<L$, by convexity with $I(0)=0$, and $I(qz)$ strictly increases for $0<z<b_q$.

**Positive endpoint in two hopping regimes (manual derivation).** At normalized start zero, let $r_x,r_y$ be the scalar entropy increments at $u,2u$ and $D=r_x+2(b-r_y)$ the one-step deficit from $2b$. Write $d_\rho=b-\Delta_B(1)=2[b-h((1-\sqrt{A_0})/2)]$, with $A_0=\rho^2/(1+2\rho^2)$, and $H_4=2h((1-2/\sqrt{4+\rho^2})/2)$. The minimum mean deficit $\gamma_\rho$, the centered score, and the rate satisfy
$$
\gamma_\rho=
\begin{cases}
2d_\rho/3,&0<\rho\le 2^{-27},\\
H_4/2,&99/200\le \rho\le101/200,
\end{cases}
\qquad b_+=2b-\gamma_\rho-\mu,\qquad I(b_+)=L ,
$$
where $\mu=c(\rho)L$. The residual entropy per level is $L-I(b_+)=0$.

In the first interval the carry $(A,B,(-9,-4,5)/4)$ repeats $(2,7),(8,5),(10,5)$. The lower rewards are all zero. The upper rewards are $b,b-d_\rho,b$ because the first split resets the response at the next singleton to $1$. In the second interval $(A,C,(-5,0,1)/4)$ repeats $(4,3),(6,3)$. The lower rewards are $0,H_4$ and the upper rewards are $b,b$. These indexed cycles have least periods three and two, respectively. In each certified interval the other cycle gives a strictly smaller mean.

To bound every path, use an integer weight $w_e$ on each edge of a finite graph that records the necessary preceding choices. In the strong-modulation interval, the two bits record whether the last lower cut was detached and whether the last upper cut split a dimer giving both responses $1$. Let $R$ indicate an upper outer singleton after that split, $S$ indicate a non-$A$ lower child or an $A$ upper child, and $C$ indicate, when $S=0$, a lower middle $BAB$ cut or a lower endpoint pair after a detached cut. Then $D\ge 2d_\rho R+(14d_\rho/3)(S+C)$, giving $D\ge\gamma_\rho(1+w_e)$ for $w_e=3R+7(S+C)-1$.

Indeed with $x=\rho^2$, integration of $-\log(1-z)\le z/(1-z)$ gives $d_\rho\le A_0/(1-A_0)\le x$. The scalar reward bounds give every $B,C$ cut at least $(1-2A_0)b$ and every $A$ cut at most $2h(x/4)$. For $x\le1/64$ these bounds give at least $b/2$ of deficit from $S$, separate from the $2d_\rho R$ charged by the upper singleton. After a detached cut both responses are at most $A_0$. The binary entropy arguments for $H_4$ and $\Delta_A(A_0)$ are at least $x/17$ and $x/12$, respectively. For the first use $x/[8s(1+s)]$ with $s=\sqrt{1+x/4}$. For the second, $1-(1+2x)^{-1/2}\ge 3x/4$ gives $1-a^2-A_0^2\ge x/3$ with $a=(1+(1+2x)^{-1/2})/2$ as in O.2.7.1. The inequality $h(p)\ge p\log(1/p)$ gives both rewards at least $14x/3$ for $x\le2^{-54}$, using $b\ge56/81$. The same lower bound holds for $b/2$ on this interval.

For the central interval, record the incoming parent types and both labels. Apply the corresponding response update to the two constant seeds $0,1$. Monotonicity in the seed encloses the next reward integrands, including the reflected queries. After substituting $y=1/t$, the loss integrands at either seed have nonnegative power-series coefficients in $y^2$ by the compressed-resolvent formula. A whole dimer realizes seed $0$ and a crossing dimer realizes seed $1$. The left and right sums on 512 equal panels on $[0,1]$ therefore enclose the integrals. The replay uses outward-rounded intervals for the full coupling range and logarithms. If $\ell_e,j_e$ are the resulting nonnegative integer lower bounds for $2r_x/H_4$ and $2(b-r_y)/H_4$, use $w_e=\ell_e+2j_e-1$. For a lower middle $BAB$ digit use $\ell_e=2$ exactly. Again $D\ge\gamma_\rho(1+w_e)$.

The carry-graph replay linked above checks $p(v)-p(u)\le w_e$ for each labelled edge $e:u\to v$, using seven minimum-distance updates for the 360 states and 3,908 edges in the first graph, and five updates for the 977 states and 11,229 edges in the second. Iteratively remove vertices with no incoming or no outgoing edge among edges of zero slack $s_e=w_e-p(v)+p(u)$. The remaining graph in each case is precisely the stated cycle. Thus the deficit of any length-$m$ word is at least $\gamma_\rho(m+\sum_e s_e)-O_\rho(1)$. An unrecorded first label costs only a bounded term. The periodic words give equality in the mean.

For $t>0$, sum path weights using the matrix with entries $\sum_{e:u\to v}e^{-t\gamma_\rho s_e}$. Cylinder probabilities are comparable to $e^{-mL}$ by telescoping widths. The bounded potential term disappears after division by $m$, and one repeated cycle gives the lower bound. With $A_t$ denoting the matrix and $\operatorname{spr}$ its spectral radius, this yields
$$
0\le L+K(t)-tb_+\le\log\operatorname{spr}(A_t).
$$
As $t\to\infty$, $A_t$ tends to the adjacency of the zero-slack graph, whose spectral radius is $1$. This proves the endpoint rate and the zero residual entropy.

For physical phases the first cycle starts at roots $(28,56)$ and gives $28.719513<u_3<28.719514$. For the second, roots $(19,39)$ followed by $(4,2),(4,12),(4,5),(6,7)$ give $20.003836<u_2<20.003837$. Solving the affine return for the lower coordinate and using the carry relation for the upper gives these enclosures and a guard of $\kappa\Lambda^{-m}/100$ from both tile boundaries throughout each periodic tail. Hence for either sign of $h$ a depth $m=\log(1/|h|)/L+O(1)$ keeps both strips in their tiles. The primitive interpolation gives exact slope $b_+/(u_j L)$ at the indicated phase in its interval, for every normalized-start-zero physical limit profile.

For arbitrary nonzero $h$ take $m=\lfloor\log_\Lambda(1/|h|)\rfloor$. The primitive interpolation gives
$$
 (u+h)D_hH(u)=\frac1h\int_u^{u+h}[2T_m(2v)-T_m(v)]\,dv+O_\rho(1)
$$
on compact interior intervals. The integral divided by $h$ is a positive-weight average for either sign of $h$. This follows by subtracting $H(u)=[G(2u)-G(u)]/u$, changing variables in the upper strip and absorbing the bounded term $-H(u)$. The maximum-score bound therefore gives $\limsup_{h\to0}qD_hH(u)/\log(1/|h|)\le b_q/(uL)$ at every phase, including joint cylinder endpoints. Thus $E(a)$ is confined to $u\le c$. If $x=c\in(20,30)$, the preceding upper cover can use every finite tilt. The lower bound follows by approaching $x$ through $x'<c$ and using continuity of $I$ at $qb_q$. This determines $d_c(a)$ from nearby feasible phases. The individual cutoff has an exact criterion, and both membership and nonmembership occur densely as the cutoff varies. Put $Q_m(v)=2T_m(2v)-T_m(v)$ and $h_m=\Lambda^{-m}$. For $c\in(20,30)$ let $\mathcal N_m(c)$ consist of the complete depth-$m$ joint cells whose interiors meet $(c-h_m,c+h_m)$. For $C\in\mathcal N_m(c)$ write $Q_m(C)$ for its constant score. Then, for either sign $q$,
$$
 c\in E\left(\frac{q b_q}{cL}\right)
 \quad\Longleftrightarrow\quad
 \lim_{m\to\infty}\frac1m\min_{C\in\mathcal N_m(c)}qQ_m(C)=b_q .
$$
The maximum-score bound gives $qQ_m\le m(b_q+o(1))$ uniformly on compact phase intervals. Sufficiency follows by averaging these scores across any strip of length at most $h_m$ and greater than $h_m/\Lambda$. For necessity, if one neighboring cell has $qQ_m(C)\le m(b_q-\delta)$ along infinitely many depths, take a strip from $c$, on the appropriate side, containing at least half of that cell. Its length is comparable to $h_m$ by the finite set of positive cell widths. The cell occupies a uniformly positive fraction of the strip. All other scores have the uniform upper bound, so the signed average divided by $m$ stays below $b_q$ by a fixed positive amount. Interpolation at depth $m$ has bounded difference-quotient error on this strip. This contradicts the exact two-sided slope at the cutoff, including when $c$ lies at a joint boundary.

For each sign the phases satisfying the criterion are dense. Take a joint cylinder inside any open phase interval and extend to the marked edge. From the reset use a length-$k$ word maximizing $qS_k$ and then six edges to the marked edge's source followed by the mark. Repeat with $k=1,2,\ldots$. Every block begins at the fixed reset and its signed mean tends to $b_q$, because the six-edge bridge and the mark have bounded cost. Block lengths are $k+7$, so the signed centered sum divided by depth tends to $b_q$ even at intermediate depths. Just before each final mark the selected children are interior in both coordinates. The limiting phase $c$ is separated from both parent boundaries by at least a constant times the parent scale. The gaps between these depths are $O(\sqrt m)$ at depth $m$. For an increment at scale $h_m$, take the last such depth $g\le m-C$ with $C$ a fixed sufficiently large integer. The strip lies in the same two depth-$g$ tiles, and $m-g=O(\sqrt m)$, so its depth-$m$ score differs from $Q_g(c)$ by $O(\sqrt m)$ throughout. Interpolation at depth $m$ costs $O_\rho(1)$ in the difference quotient. The physical slope at $c$ therefore equals $q b_q/(cL)$.

Almost every phase fails the criterion for both signs, since its slope is zero. A periodic address also gives an explicit example with positive slope. In the exact carry graph write $S=(A,B,(-5,0,1)/4)$ and $D=(B,B,(3,-4,1)/4)$. The two-edge return $S\xrightarrow{(5,5)}D\xrightarrow{(4,5)}S$ always earns $3b$, using only fixed slice rewards. Consequently $b_+\ge 3b/2-\mu$. From $S$ the three-edge return $(4,2),(4,12),(4,5)$ has type path $(A,B),(A,A),(A,A),(A,B)$. It earns $2(b+P_\rho)$ since the second coordinate's index $2$ in $R(B)$ resets its right response to zero, index $12$ then earns $P_\rho=\Delta_A(0)$, and index $5$ earns $b$. The first coordinate always earns zero. Repeat this return after extending any complete cylinder to $S$. At least once per period both selected children are interior, so the strip argument gives exact centered slope $[2(b+P_\rho)/3-\mu]/(cL)$ at the resulting phase. By $0<P_\rho\le b$ and $\mu<2b/3$ its numerator is positive and at least $b/6$ below $b_+$. Thus neither signed cutoff is attained at that phase. In particular the previously computed $u_*$ has exactly this repeated three-edge address, so $u_*\notin E(b_+/(u_*L))\cup E(-b_-/(u_*L))$. Both of these levels are realized at other phases. The neighboring-cell criterion leaves the membership of a general prescribed cutoff to its own address.

For $\epsilon>0$ and $q=\pm1$, put $A_q(\epsilon)=\{u\in(20,30):\limsup_{h\to0}qD_hH(u)/\log(1/|h|)\ge\epsilon\}$. If $20\epsilon L<b_q$, the full-phase dimensions are
$$
 \dim_{\rm H}E(q\epsilon)=\dim_{\rm H}A_q(\epsilon)
 =1-\frac{I(20q\epsilon L)}L .
$$
For the upper bound, fix any $\delta>0$. At each phase in $A_q(\epsilon)$, witnessing strips meet full joint cells with signed score per step at least $20\epsilon L-\delta$ at infinitely many depths. Enlarge each selected cell by $O(\Lambda^{-m})$ and use its full width even at a clipped end. The moment bound at $qs$, $s>0$, bounds their number by $O_s(\exp(m[L+K(qs)-s(20\epsilon L-\delta)]))$. Summing the covers on compact subintervals, taking $\delta\downarrow0$ and optimizing in $s$ gives the upper bound. For the lower bound, exact levels occur in every open subinterval of $(20,\min(30,c))$ with positive local dimension. Let $x\downarrow20$ there. For the local dimension of $A_q(\epsilon)$ at $x\le c$, use the infimum of the phase neighborhood in the same cover and shrink the neighborhood to $x$. The exact level provides the matching bound $1-I(q\epsilon xL)/L$, including at $x=c$. If $20\epsilon L\ge b_q$, both sets are empty, including at equality, because every phase satisfies $u>20$. Thus the realized slopes form exactly $(-b_-/(20L),b_+/(20L))$, with the zero level of full measure. The absolute threshold is the union of the two signed sets, with the larger of their dimensions whenever at least one is nonempty. All these sets are the same for the physical limit profiles at normalized start zero, because the Lipschitz differences vanish after division of the difference quotients by $\log(1/|h|)$. The positive endpoint and its residual entropy outside these two intervals, the location of changes in the maximizing address, the negative endpoint and its rate, membership at general prescribed cutoffs, and the exact spectrum at other normalized starts remain open.

### How does the variance depend on the hopping ratio?

The mean coefficient $c(\rho)$ and variance coefficient $V_\rho$ extend continuously to $0\le\rho\le1$ when the chain-length limit is taken first. In particular, both one-sided variance limits retain the strictly positive lower bound $\pi_A b_0^2/(2\Lambda^4\log\Lambda)$ of (9).

To see continuity, fix one first-return word and follow its two boundary responses from the mark. For each $t>1$, set $u=t^{-2}$. The five rational updates in O.2.7.1 have denominators at least $1-u$ throughout $0\le\rho\le1$ and $0\le z\le1$, since $a^2+A_0=1-b^2\le1$ in that section's notation. The same bound holds for the two-site $BAB$ reset denominator $1-ua_4^2$. The incoming responses after the mark are fixed. Induction therefore extends each finite history continuously to both endpoints. The one- and two-site logarithmic losses are bounded in absolute value by $-\log(1-t^{-2})$, integrable on $(1,\infty)$. The kernel-free slice contributions are continuous by continuity of the binary entropy, including pure occupancies. Thus its total reward $R_\rho$ is continuous for this return word. [Scalar updates and slice integrals in Appendix O.2.7.1](ch39-s05-s08-s07-s01-midpoint-coefficient.md)

The word probabilities $\Lambda^{-T}$ and exponential tail of $T$ are independent of $\rho$. Since $|R_\rho|\le b_0T$, the sums for $\mathbb E R_\rho$, $\mathbb E(TR_\rho)$ and $\mathbb E R_\rho^2$ converge uniformly on $[0,1]$. Truncating to $T\le d$ discards at most $C(d+1)^2\theta_0^d$ from any of these moments, for constants $C<\infty$, $\theta_0<1$ independent of $\rho$. In (6) the denominator is fixed as well. The stationary frequency of the marked transition is $\pi(A,0)/\Lambda$, and consecutive marks delimit independent cycles of mean length $\mathbb ET$, so $\mathbb ET=\Lambda/\pi(A,0)$. Formula (6) now gives the two continuous extensions, using $c(\rho)=\mu/\log\Lambda$.

At $\rho\downarrow0$ a single indexed step contributes exactly $b_0$ in the limit if its child is $B$ or $C$, and zero if it is $A$. Indeed $A_0\to0$, $a,a_4\to1$ in the slice formulas, so the singleton increment tends to $b_0$, the pair and the middle $BAB$ increments to zero. The isolated dimers and outer $BAB$ bonds contribute $b_0$ throughout. This reduces the endpoint variance to the fluctuations of a child-type count. The parent-to-child count matrix and its tilted characteristic polynomial are
$$
M=\begin{pmatrix}7&4&2\\6&3&2\\4&2&1\end{pmatrix},\qquad
P(x,z)=\det\!\bigl(xI-M\operatorname{diag}(1,z,z)\bigr)
=x^3-(7+4z)x^2-(4z+z^2)x-z^2 .
$$
Let $x(t)$ be the positive Perron root at $z=e^t$, so $x(0)=\Lambda$. The type transition is $D_w^{-1}MD_w/\Lambda$ with $D_w=\operatorname{diag}(w_A,w_B,w_C)$. Weighting each visit to $B,C$ by $e^t$ therefore gives limiting log moment per step $\log x(t)-\log\Lambda$. The eigenvalue is simple and isolated near $t=0$. Its spectral projection gives a bounded analytic prefactor nonzero at zero. Differentiating twice gives the limiting variance per step. Equivalently, the same bounded-reward path at $\rho=0$ has the first-return moment formula (6). Thus
$$
c(0^+)=\frac{b_0}{\log\Lambda}\frac{x'(0)}{\Lambda},\qquad
V_{0^+}=\frac{b_0^2}{\log\Lambda}
\left[\frac{x''(0)}{\Lambda}-\left(\frac{x'(0)}{\Lambda}\right)^2\right].
$$
For a numerical check, put $l=\Lambda$, $d=3l^2-22l-5$ and $v=x'(0)=(4l^2+6l+2)/d$. Implicit differentiation of $P(x(t),e^t)=0$ gives
$$
x''(0)=\frac{4l^2+8l+4+(16l+12)v-(6l-22)v^2}{d}.
$$
These expressions give $c(0^+)\approx0.10850868$ and $V_{0^+}\approx0.04486459$ in natural-log units.

At $\rho\uparrow1$, the limits are given by the same first-return law with $q=1/\sqrt3$, $A_0=1/3$ and $a_4=2/\sqrt5$ in its slice rewards. The return words $4$ and $3344$ still collect $0$ and $2b_0$, respectively. This is an iterated limit of coefficients measured on the physical chains at fixed $0<\rho<1$. At exactly $\rho=1$ all microscopic hoppings equal one, and the physical comparison used for the CLT assumes fixed $0<\rho<1$. At exactly $\rho=0$ only the disjoint $C$ bonds hop. For example, on $2n$ sites containing $k$ such bonds one half-filled ground state occupies each negative-energy dimer mode and any $n-k$ isolated site orbitals. In this state the physical midpoint entropy equals $b_0$ if a $C$ dimer crosses the cut and zero otherwise, uniformly in chain length.

### The first variance correction at strong modulation

Take the physical window limit at fixed $\rho>0$ as in (6), then let $\rho\downarrow0$. Set $\epsilon=\rho^2$ and $L=\rho^2\log(1/\rho)$. For all sufficiently small positive $\rho$, the variance lies below its endpoint value and satisfies

$$
V_\rho=V_{0^+}+\kappa L+O(\rho^2),\qquad
\kappa=\frac{2\log 2}{\log\Lambda}\,
\frac{58\Lambda-1003-87/\Lambda}{3872}
=-0.0509421030\ldots .
$$

On a marked return word write $k=1$ for a $B$ or $C$ child and $k=0$ for an $A$ child. At $\epsilon=0$ the two scalar responses of O.2.7.1 are bits, both zero at the mark. A $B$ or $C$ child sets both bits to one. An interior $A$ child clears both. A first or last $A$ child copies the corresponding incoming bit to the same side and clears the other. If that bit is $\eta$, this extreme edge earns the coefficient $g=1-\eta$ of $L$. Index $6$ in $R(A)$ earns $g=1/4$, and all other indices earn zero. These are the local slices used for the strong-modulation mean in O.2.9. [@rem-ch39-p2e-tribonacci-strong-modulation-coefficient]

For a return of length $T$ write $K_T=\sum k$, $G_T=\sum g$, and let $R_\rho$ be its total entropy reward. The estimate needed for the variance is

$$
|R_\rho-b_0K_T-LG_T|\le C\epsilon(T+1)^{3/2}.
$$

To prove it, set $u=t^{-2}$ for $t>1$. The five response maps tend to $z,1,0,1,0$. Uniformly in $0\le z\le1$ their errors and the reset errors are at most $C\epsilon/(1-u)$. For $F_0(z)-z$ the numerator is $A_0(1-2z+uz^2)$, and $F_4$ has numerator between zero and $1-a^2$. Both denominators are at least $1-u$. The two-site $BAB$ reset is $(1-a_4^2)/(1-ua_4^2)$, while the remaining bounds follow from $A_0=O(\epsilon)$ and $1-a^2=O(\epsilon)$. The limiting maps copy or forget, so after $j$ steps $|z-\eta|\le\min(1,C(j+1)\epsilon/(1-u))$. In a two-site $BAAB$ reward, replacing $z$ by $\eta$ thus changes the log integrand by at most $\log(1+C(j+1)\epsilon^2u/(1-u)^2)$, since both log arguments are at least $1-u$. On $1<t\le2$ its integral is $O(\epsilon\sqrt{j+1})$ by $1-u\asymp t-1$ and the integrability of $\log(1+x^{-2})$ on $(0,\infty)$. On $t\ge2$, using $|z-\eta|\le1$ costs at most $C\epsilon\int_2^\infty t^{-2}\,dt$.

The constant-bit pair reward $2h((1-\sqrt{a^2+A_0\eta})/2)$ equals $(1-\eta)L+O(\epsilon)$ because $a=1-\epsilon/2+O(\epsilon^2)$ and $1-a^2-A_0=O(\epsilon^2)$. The singleton differs from $b_0$ by $O(\epsilon)$, from its integrable bound $C\epsilon u$. The middle $BAB$ bond gives $2h((1-a_4)/2)=L/4+O(\epsilon)$ and all other slices are constant. Summation gives the word estimate. Its remainder is $O(\epsilon)$ in $L^2$ by the exponential tail of $T$.

Distinguish the four states $A_0^{\rm bit},A_1^{\rm bit},B,C$, where the subscript counts the nonzero bits. Reflecting an $A_1^{\rm bit}$ state exchanges its two extreme indices and preserves the joint reward counts. Put $z=e^t$. Counting each indexed child with weight $e^{tk+sg}$ gives

$$
N(t,s)=\begin{pmatrix}
4+2e^s+e^{s/4}&0&4z&2z\\
4+e^s+e^{s/4}&1&4z&2z\\
4&2&3z&2z\\
2&2&2z&z
\end{pmatrix},\qquad
\Psi(t,s)=\log\bigl(\lambda_{\rm PF}(N(t,s))/\Lambda\bigr).
$$

The indexed transition probabilities differ from $N/\Lambda$ by the type-weight diagonal conjugation. Equivalently the positive Perron eigenvector of $N$ gives tilted indexed probabilities proportional to $e^{tk+sg}$ times its child-to-parent ratio, normalized by $\lambda_{\rm PF}(N)$. A return to the marked edge resets the full state, so this ratio telescopes. The tilt still gives positive probability to the bounded paths to a mark, and summing the tilted return probabilities yields $\mathbb E e^{tK_T+sG_T-\Psi(t,s)T}=1$. With $m=\mathbb ET$, put $U=K_T-(\mathbb EK_T/m)T$ and $W=G_T-(\mathbb EG_T/m)T$. Differentiating this identity at zero gives $\Psi_{ts}(0,0)=\mathbb E[UW]/m$. Applying (6) to the centered return reward $b_0U+LW+O_{L^2}(\epsilon)$ and using $L^2=o(\epsilon)$ gives $\kappa=2b_0\Psi_{ts}(0,0)/\log\Lambda$.

For the explicit value, at $s=0$ the characteristic polynomial is $(x-1)P(x,z)$, where $P=x^3-(7+4z)x^2-(4z+z^2)x-z^2$. Put $H=x^2-4xz-z^2$. Differentiating the determinant in $s$ gives $12xz+4z^2-9(x-1)H/4$ at $s=0$. Thus on the Perron root $P(x,e^t)=0$ one has

$$
\Psi_s(t,0)=\frac{9(x-1)H-48xz-16z^2}{4x(x-1)P_x}.
$$

At $z=1$, $x=\Lambda$ and $x'(0)=(4\Lambda^2+6\Lambda+2)/(3\Lambda^2-22\Lambda-5)$. Differentiating the fraction and reducing by $\Lambda^3=11\Lambda^2+5\Lambda+1$ gives $\Psi_{ts}(0,0)=(-87\Lambda^2+1015\Lambda-568)/3872$. Dividing the cubic by $\Lambda$ gives the displayed form for $\kappa$, which is negative since $\Lambda<12$.

The order-$\rho^2$ remainder also has a coefficient. For each fixed return word set $x=(1-u)/\epsilon>0$ and propagate the limiting response $Z(x)$ from the two zero mark values. With $u=1-\epsilon x$ the five maps tend, in order, to

$$
z\mapsto\frac{1+(x-1)z}{x+1-z},\quad 1,\quad 0,\quad 1,\quad
z\mapsto\frac{1-z}{x+1-z}.
$$

The two- and three-site $BAB$ resets tend to $1/(1+4x)$ and $1$. These limits follow directly by dividing the vanishing numerators and denominators by $\epsilon$, with $x+1-z\ge x$. For a pair, the difference of its log integrand from the constant-bit integrand tends to $\log[(x+1-Z(x))/(x+1-\eta)]$. On $1<t\le2$, the Jacobian $dt/(\epsilon\,dx)=\tfrac12(1-\epsilon x)^{-3/2}$ is at most four and the previous log bound is at most $\log(1+C(j+1)/x^2)$. Beyond $t=2$ the integrated difference is $O((j+1)\epsilon^2)$ for a fixed word. Dominated convergence and the constant-bit entropy expansion therefore give the pair’s next coefficient

$$
J_{\rm pair}=\frac{(1-\eta)(1+\log4)}{2}
+\frac12\int_0^\infty\log\frac{x+1-Z(x)}{x+1-\eta}\,dx .
$$

For a singleton the coefficient is $-\eta$ by dominated convergence with $Ct^{-2}$, for the middle $BAB$ bond it is $(1+\log16)/8$ by binary entropy expansion, and for the constant rewards it is zero. Sum these terms over the word to obtain $J_T$. The return-word error bound already proved dominates the scaled remainder by $C(T+1)^{3/2}$, hence convergence to $J_T$ holds in $L^2$. Expanding (6) once more gives the convergent first-return expression

$$
V_\rho=V_{0^+}+\kappa L+\rho^2 V_2+o(\rho^2),\qquad
V_2=\frac{2b_0}{m\log\Lambda}
\mathbb E\!\left[U\left(J_T-\frac{\mathbb E J_T}{m}T\right)\right].
$$

**The signs of the quadratic corrections.** The same return reward $J_T$ determines the quadratic term in the mean. Write $c_L=\mathbb E G_T/(m\log\Lambda)$ for the known logarithmic coefficient. In the order of limits above,
$$
 c(\rho)=c(0^+)+c_L L+c_2\rho^2+o(\rho^2),\qquad
 0.01877420<c_2<0.01877422,\qquad
 -0.11120827<V_2<-0.11120822 .
$$
Thus the quadratic term increases the mean and decreases the variance after their respective logarithmic terms have been removed.

To evaluate both coefficients, give each $B,C$ child weight $a=e^t$ and each $A$ child weight one. Let $\lambda$ be the Perron root of $P(\lambda,a)=0$ above. The tilted return law relative to the original law has density $e^{tK_T}(\Lambda/\lambda)^T$, by cancellation of the Perron factors at successive steps. Put $j(t)=\mathbb E_t J_T/\mathbb E_t T$. For $t$ near zero the return lengths have a uniform exponential tail, while $J_T$ grows at most polynomially in $T$. Differentiating the normalization gives $\lambda'(0)/\Lambda=\mathbb E K_T/m$. Differentiating the quotient for $j$ then gives exactly the centered covariance in the displayed formula for $V_2$. The $L^2$ word expansion also gives its mean, so
$$
 c_2=j(0)/\log\Lambda,\qquad V_2=2b_0j'(0)/\log\Lambda .
$$

Normalize the left and right Perron vectors by $v_A=w_A=1$, and put $S=\sum v_i$, $p=1/\lambda$, $m_A=p/(v\cdot w)$ and $b=2m_A S$. A specified edge from $i$ to $k$ has stationary mass $m_A v_i a^{[k\ne A]}w_k$. As in O.2.7.1, the incoming type for an extreme-index query has law $v/S$. Under the reverse transition each of the two history-dependent maps on $y=1-Z(x)$ keeps this mixture and has mass $p$. The maps are $\phi_0(y)=xy/(x+y)$ and $\phi_4(y)=x/(x+y)$. The remaining indices reset to $1,4x/(1+4x),0$ with respective masses
$$
 r_0=p(4+4v_B+2v_C)/S,\quad r_M=p/S,\quad
 r_1=pa(6+5v_B+3v_C)/S .
$$
Indeed $F_2$ and the whole-component resets give the first mass, the two-site $BAB$ slice gives the second, and all $B,C$ child indices give the third. Reflection preserves these weights. The probability of the leading bit $\eta=1$ is $q=r_1/(1-p)$, since $\phi_0$ preserves the zero function and $\phi_4$ sends it to one. The two nonzero seeds therefore have masses $r_0+pq$ and $r_M$.

For either nonzero seed $i=0,M$, sum the integral of $\log[(x+1)/(x+y)]$ over $x>0$ and over the $2^d$ words of length $d$ in the two maps. Denote this sum by $I_{i,d}$. The stationary weights of the two pair indices, the two singleton indices and the middle $BAB$ bond are $b,ba w_B,m_A$. The zero function gives $\eta=1$ and zero integral correction to the pair. Inserting the other histories into $J_{\rm pair}$ yields
$$
 j=b(1-q)(1+\log4)/2 +m_A(1+\log16)/8-ba w_Bq
    -\frac12\sum_{d\ge0}p^d(W_0 I_{0,d}+W_M I_{M,d}),
 \quad W_0=b(r_0+pq),\quad W_M=br_M .
$$

Each integral reduces to a finite matrix trace. Represent $y/x=g^*(xI+BB^*)^{-1}g$ with $g$ a coordinate vector. The seed $y=1$ starts with one row and no columns, and the middle seed starts with $B=[1/2]$. Appending the column $g$ gives $\phi_0$ at the same coordinate by the rank-one inverse formula. Transposing the augmented matrix and querying the new coordinate gives $\phi_4$ by the Schur complement (permute the new row to the first position, whose Schur complement is $x+y$). For $H=BB^*$ the determinant lemma gives $x+y=x\det(xI+H+gg^*)/\det(xI+H)$. Integration of the eigenvalue logarithms gives the integral as $\operatorname{Tr} f(H+gg^*)-\operatorname{Tr} f(H)$, with $f(s)=s\log s$ and $f(0)=0$. The terms at infinity cancel since the trace increment is one.

For $s=g^*Hg$, convexity of the reciprocal gives $y\ge x/(x+s)$. Thus the integral lies between zero and $f(s+1)-f(s)\le1+\log(1+s)$. At each update $s$ becomes $s+1$ or $1$. Under uniform choices its mean stays at most two, hence $I_{i,d}\le 2^d(1+\log3)$. This majorant justifies termwise differentiation near zero. The [integer interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/tribonacci-midpoint-quadratic.py) sums $d<9$ and bounds the two tails using the geometric series in $2p$ and its derivative. For the finite traces it bisects eigenvalues of the integer-scaled bipartite matrix product $4H$ by counting negative pivots of its Schur complement. Appending a column or transposing adds one leaf to the bipartite tree, so leaf elimination uses only integer products. The thresholds are nonintegral rationals and the corresponding integer Gram submatrices have no such eigenvalues. After division by four, each center misses its eigenvalue by at most $2^{-47}$. The bound $|f'(s)|\le36$ on $[2^{-47},16]$ and $|f(s)|\le36\cdot2^{-47}$ below that interval enclose both positive and zero centers.

### Numerical intervals for the midpoint coefficients

With natural logarithms, the physical coefficients satisfy

$$
\begin{aligned}
0.0248686&<V_{1/2}<0.0248794,\\
0.0181475&<V_{1^-}<0.0181584,\qquad
0.1362718<c(1^-)<0.1362722 .
\end{aligned}
$$

Here the midpoint window tends to infinity first at each fixed $0<\rho<1$, uniformly over starting sites. The marked return time $T$ in (6) has a law independent of $\rho$ and an exponential tail. For each finite return word, the scalar maps and reward integrals in O.2.7.1 are continuous up to $\rho=1$ (the integrands after $y=1/t$ stay bounded near this endpoint). Its total reward has absolute value at most $T\log 2$. Dominated convergence in (6) therefore evaluates the two iterated limits by setting $\rho=1$ in the address process.

Write $b_0=\log 2$, $k=a_4^2$, $\tau=(1-k)/(1-ky^2)$ and $H_4=2h((1-a_4)/2)$. The scalar rules forget parity. Summing the two parities gives type mass $\pi_X=v_X w_X/(v\cdot w)$, and every specific index from $X$ to $Y$ still has probability $w_Y/(\Lambda w_X)$. For the first three indices in each image the outgoing pairs are $(F_0(L),F_4(L)),(F_1(L),F_3(L)),(F_2(L),0)$ with types $A,B,A$ and rewards $\Delta_A(L),\Delta_B(L),0$. The last three give the reflected choices using $R$. All other indices reset both functions. Below a tuple gives the child type, pair and reward, with its multiplicity in front.

| Parent | Reset outcomes |
|---|---|
| $A$ | $2(C,(1,1),b_0),\ 2(A,(0,0),0),\ (B,(1,k),b_0),\ (A,(\tau,\tau),H_4),\ (B,(k,1),b_0)$ |
| $B$ | $2(C,(1,1),b_0),\ 2(A,(0,0),0),\ (B,(1,1),b_0)$ |
| $C$ | $(C,(1,1),b_0)$ |

Keep the last reset and up to $D-1$ subsequent choices. If the last $D$ choices all read a response, evaluate just these choices from $(1/2,1/2)$. The resulting finite chain has $6\sum_{j=0}^{D-1}6^j+6^D$ states. Let $m_i$ be the stationary probability of taking reset $i$, whose child type is $X_i$. A particular word of $j<D$ choices following this reset and ending in $Y$ has mass $m_i\Lambda^{-j}w_Y/w_{X_i}$. A length-$D$ word without a remembered reset has mass $\Lambda^{-D}w_Y\sum_X\pi_X/w_X$. Both formulas telescope the indexed probabilities. They give the stationary law of the finite chain.

For a word $w$ of $D$ maps from $F_0,\ldots,F_4$, let $W_X(w)=|\Delta_X(F_w(1))-\Delta_X(F_w(0))|$ for $X=A,B$. Each $F_i$ has fixed monotonicity in its input for every $0<y<1$ (the determinant for $F_0$ is $(q-y^2a^2)^2$). The loss integrands increase in the response. Consequently these two seeds bound the entire reward even for a $y$-dependent older response. For a fixed queried side, each of the five update names occurs once per parent and fixes its child type. Reading the dependencies backwards fixes the side at each step, and reading forward from a given initial type then fixes the actual indexed edges. There are two possible queried sides for the final reward. Its $D+1$ indexed probabilities telescope to $w_X/(\Lambda^{D+1}w_{\rm initial})$. Since $1/w_{\rm initial}\le\beta$, the following bounds the conditional expected absolute difference between the true and truncated rewards given any state before these $D$ choices:

$$
\delta_D=\frac{2\beta}{\Lambda^{D+1}}\sum_{|w|=D}\bigl(W_A(w)+w_B W_B(w)\bigr).
$$

Every type admits the common reset $(C,(1,1),b_0)$ with probability at least $\epsilon=1/\Lambda$. Splitting off this same probability couples two chains from arbitrary states, leaving mismatched states after $m$ choices with probability at most $\theta^m$, $\theta=1-\epsilon$. The true stationary reward $r_j$ and the finite-history reward $r^D_j$ both lie in $[0,b_0]$. For $d_j=r_j-r^D_j$, expand the change in lag-$j$ covariance as $\operatorname{Cov}(d_0,r_j)+\operatorname{Cov}(r^D_0,d_j)$. For $j\ge1$, the first term is bounded by $b_0\delta_D\theta^{j-1}$ using the oscillation of the future conditional mean. The second is bounded by $b_0\delta_D$ for $1\le j\le D$. For $j>D$, condition before the $D$ preceding choices. The conditional expectation from there has absolute value at most $\delta_D$, so its oscillation at time zero is at most $2\delta_D\theta^{j-D-1}$. Since $\mathbb E|r^D_0-\mathbb E r^D_0|\le b_0/2$, the second term is then bounded by $b_0\delta_D\theta^{j-D-1}$. At lag zero the variance changes by at most $2b_0\delta_D$. Summing gives error $b_0[2(1+D)+4\Lambda]\delta_D/\log\Lambda$ in $V$.

The [replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/tribonacci-midpoint-variance.js) uses $D=6$, $J=200$ covariance lags and the positive-weight eight-node rule of O.2.7.1 on 26 dyadic panels. Every finite loss has nonnegative power-series coefficients by the chiral compression formula. The artificial constant response $1/2$ is realized by assigning equal spectral weights to $C^2=0,1$ at each boundary. Use one dimer across the cut and one whole dimer on each side, and mix the two same-parity sites locally with equal amplitudes. The seeds $0,1$ use only whole or crossing dimers. Finite refinements preserve chirality. The loss is bounded by $B=5$ at $\rho=1/2$ and $B=4$ at $\rho=1$ since its maximum is at most $-\log(1-a^2-A_0)$. The argument in O.2.7.1 gives single-integral error $\eta=B(2/3^{16}+10^{-14}+2^{-26})$. For each extreme-seed width the program sums absolute differences at the nodes and adds $2\eta$. Clipping the quadrature reward to $[0,b_0]$ leaves its error at most $\eta$.

For the finite chain let $P$ be its transition operator, $g(S_0)=\mathbb E[r_1\mid S_0]$, $\mu=\mathbb E g$, and let $r_0$ be the quadrature reward ending at $S_0$. Starting with $h_0=0$, iterate $h_{j+1}=g-\mu+Ph_j$. The finite sum is $[\mathbb E r_0^2-\mu^2+2\mathbb E((r_0-\mu)h_J(S_0))]/\log\Lambda$. The coupling bound ensures absolute covariance summability, so the infinite sum gives (6). The omitted tail is bounded by $b_0^2\Lambda\theta^J/\log\Lambda$. For a uniform reward error $\eta$ on the same chain, the covariance expansion above bounds the change by $b_0\eta$ at lag zero and $2b_0\eta\theta^{j-1}$ at lag $j\ge1$. Thus quadrature adds at most $b_0(1+4\Lambda)\eta/\log\Lambda$ to the variance error, and the total mean coefficient error is at most $(\eta+\delta_D)/\log\Lambda$. The outward-rounded binary64 replay verifies the rational quadrature moments and algebraic root brackets by integer arithmetic and encloses logarithms with the odd atanh series. It obtains $\delta_D<7.19\cdot10^{-8}$ for $\rho=1/2$ and $\delta_D<1.23\cdot10^{-7}$ at the endpoint.
:::
