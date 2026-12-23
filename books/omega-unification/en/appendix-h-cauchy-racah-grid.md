# The Racah Grid of a Finite Legendre Cut {#sec-ou-cauchy-racah-grid}

The [Cauchy corner with unequal sides](appendix-h-cauchy-unequal-corner.md#sec-ou-cauchy-unequal-corner) and the finite Legendre tail describe different features of a cut. For the finite Legendre tail, let $k\ge1$ be the rank and let $X,Y$ be the distances from the right endpoint in the scaled tail coordinates. With $P_i(1)=1$, the positive kernel is

$$
K_k(X,Y)=\sum_{i=0}^{k-1}\frac{2i+1}{k^2}\,
P_i(1-2X/k^2)P_i(1-2Y/k^2).
$$

This mode sum also has an [exact integral pairing](#sec-ou-cauchy-finite-legendre-pairing). The same degree cutoff fixes the order of the modes in the [endpoint and tilt response](#sec-ou-cauchy-interior-endpoint-tilt).

## From the tail Gram matrix to the spatial compression {#sec-ou-cauchy-scaled-compression}

Put $u_j(r)=\sqrt{2j+1}\,P_j(1-2r)$ and $c_{k,j}(X)=u_j(X/k^2)/k$ for $0\le j<k$. Then $K_k(X,Y)=\sum_{j<k}c_{k,j}(X)c_{k,j}(Y)$. The tail Gram matrix in the original coordinate and the Gram matrix in the scaled window are

$$
T_{ij}(a)=\int_a^1 u_i(r)u_j(r)\,dr,\qquad
G_{ij}(h)=\int_0^h c_{k,i}(X)c_{k,j}(X)\,dX.
$$

The integrals are oriented, so both matrices are defined for all real endpoints.

::: {.theorem #thm-ou-cauchy-scaled-tail-gram lean="D5/S3/Analytic/Fourier/CauchyCompound/ScaledLegendre.tail_gram_readout" title="Exact Gram matrix of the finite Legendre tail"}

Let $k\ge1$ and $a\in\mathbb R$, and put $h=k^2(1-a)$. For every $0\le i,j<k$, one has $T_{ij}(a)=(-1)^{i+j}G_{ij}(h)$. At $a=1$, $G(h)=0$. If $a<1$, then $G(h)$ is positive definite. If also $0<a$, every nonzero $v\in\mathbb R^k$ satisfies $v^{\mathsf T}G(h)v<\sum_{j<k}v_j^2$.

:::

::: {.proof #pf-ou-cauchy-scaled-tail-gram}

Change variables in $T(a)$ by $X=k^2(1-r)$. Legendre parity gives $u_j(1-r)=(-1)^ju_j(r)$, and the factor $k^{-2}$ from the substitution is split between the two columns. At $a=1$ the interval collapses. For $a<1$, a nonzero linear combination $\sum_{j<k}v_jc_{k,j}$ is a nonzero polynomial because the column degrees are distinct. Its square has strictly positive integral on $(0,h)$. If $0<a<1$, the same argument for the signed coefficients $((-1)^jv_j)_j$ in the original coordinate gives a strictly positive square integral on the omitted interval $(0,a)$. Orthonormality gives the full unit-interval integral as $\sum_{j<k}v_j^2$.

The full proof is checked by the Lean kernel.

:::

Let $\mathcal H_h=L^2(\mathbb R,\mathbf 1_{(0,h)}\,dX;\mathbb C)$, and write $c_j$ for the class of $c_{k,j}$ in this space. Let $A_{k,h}$ be the integral operator on this space with kernel $K_k$. At $k=0$, define the kernel by the empty sum.

::: {.theorem #thm-ou-cauchy-spatial-compression-factorization lean="D5/S3/Analytic/Fourier/CauchyCompound/ScaledLegendre.spatial_compression_factorization" title="Spatial compression on the scaled window"}

For every natural number $k$ and real $h$, one has

$$
A_{k,h}f=\sum_{j<k}c_j\langle c_j,f\rangle_{\mathcal H_h}.
$$

The inner product is linear in its second argument. If $h\ge0$, then $\langle c_i,c_j\rangle_{\mathcal H_h}=G_{ij}(h)$, with the right-hand side viewed in $\mathbb C$. At $h=0$, $A_{k,0}=0$.

:::

::: {.proof #pf-ou-cauchy-spatial-compression-factorization}

Substitute the finite sum of column products into the integral operator and take the sum outside the integral. The columns are real, so for almost every $X$ the $j$th term is $c_j(X)\langle c_j,f\rangle_{\mathcal H_h}$. For $h\ge0$, including or excluding the window endpoints has no effect on the Lebesgue integral, and the column inner product is the corresponding Gram entry. At $h=0$ the restricted measure is zero, so the operator is zero.

The full proof is checked by the Lean kernel.

:::

## The stripe model on the open disk {#sec-ou-cauchy-disk-stripe-fibers}

The spatial compression above uses finitely many Legendre modes. In the frequency model for stripe compression, the open disk cuts each horizontal lattice down to a finite set. For $b>0$, take the band $B_b=\{(\xi_1,v)\in\mathbb R^2:\xi_1^2+v^2<b^2\}$. With the Fourier phase $e^{-iy\cdot\xi}$, the stripe period $T=\pi/2$ gives angular frequency spacing $2\pi/T=4$. Harmonic $j$ multiplies by $e^{4ijy_1}$ and shifts frequencies by $4j$ horizontally. If $4|j|\ge 2b$, the two ends of the shift cannot both lie in the open disk, so only harmonics with $4|j|<2b$ can connect points within the band.

Write each horizontal coordinate uniquely as $u+4j$ with $0\le u<4$ and $j\in\mathbb Z$. For any real $u,v$, let $r(v)=\sqrt{\max\{0,b^2-v^2\}}$. The indices inside the disk form the finite fiber

$$
\begin{aligned}
J_b(u,v)
  &= \{j\in\mathbb Z:(u+4j)^2+v^2<b^2\}\\
  &= \mathbb Z\cap
     \left[\left\lfloor\frac{-r(v)-u}{4}\right\rfloor+1,\,
           \left\lceil\frac{r(v)-u}{4}\right\rceil\right).
\end{aligned}
$$

When $|v|<b$, the slice condition is $-r(v)<u+4j<r(v)$. The interval starts at the first integer strictly above the lower bound and excludes the ceiling of the upper bound. A nonempty fiber consists of consecutive integers. At $|v|\ge b$ the fiber is empty.

::: {.corollary #thm-ou-cauchy-disk-stripe-fiber-cap lean="D5/S3/Fourier/DiskStripeFiber.card_fiber_le" title="Upper bound on disk fiber size"}

Let $b>0$. For all $u,v\in\mathbb R$, we have $|J_b(u,v)|\le \lceil b/2\rceil$.

:::

::: {.proof #pf-ou-cauchy-disk-stripe-fiber-cap}

If a fiber has $n\ge1$ indices, its first and last frequencies are $4(n-1)$ apart, strictly less than the slice length $2r(v)\le 2b$. Thus $n-1<b/2$, or equivalently $n\le\lceil b/2\rceil$. In particular, at $b=2m$ for a positive integer $m$, a fiber of size $m+1$ would span the full diameter $2b$. The open boundary rules this out.

The full proof is checked by the Lean kernel.

:::

Every admissible positive size can be realized by the same block of indices throughout a region of parameters.

::: {.corollary #thm-ou-cauchy-disk-stripe-fiber-rectangle lean="D5/S3/Fourier/DiskStripeFiber.exists_rectangle_fiber_eq" title="Fixed index block on an open rectangle"}

Let $b>0$ and let $m$ be a natural number with $1\le m\le\lceil b/2\rceil$. There exist an integer $a$ and real numbers $u_-,u_+,v_-,v_+$ with $0<u_-<u_+<4$ and $-b<v_-<v_+<b$ such that at every point of the open rectangle $(u_-,u_+)\times(v_-,v_+)$,

$$
J_b(u,v)=\mathbb Z\cap[a,a+m).
$$

:::

::: {.proof #pf-ou-cauchy-disk-stripe-fiber-rectangle}

Set $L=2(m-1)$ and denote the midpoint of $L$ and $\min\{b,L+2\}$ by $r_0$. Choose $v_0=\sqrt{b^2-r_0^2}$, $a=-\lfloor m/2\rfloor$, and $s=(m-1)\bmod 2$. Set $\theta=(r_0-L)/2$ and $u_0=2s+\theta$. Then $0<\theta<1$, and the block runs from frequency $-L+\theta$ to $L+\theta$, both strictly inside $(-r_0,r_0)$. The immediate neighbors, four units farther out on each side, lie strictly outside the slice. Continuity preserves these strict inequalities throughout an open rectangle around $(u_0,v_0)$.

The full proof is checked by the Lean kernel.

:::

The open inequality for each index makes the sets of parameters of a given size measurable. The rectangle has Lebesgue area $(u_+-u_-)(v_+-v_-)>0$. Thus the positive fiber sizes are exactly $1,\ldots,\lceil b/2\rceil$, each attained on a set of positive parameter measure. At $b=2m$, this includes the largest size $m$.

The measurable unitary decomposition, the Toeplitz matrices obtained by reindexing the fibers, the stripe operator's spectrum and essential spectrum, and the spectral claims for the Bessel annulus compression remain open for formalization. [Formalization request #2119](https://github.com/the-omega-institute/trureturing-requests/issues/2119)

## Exact finite Legendre pairing {#sec-ou-cauchy-finite-legendre-pairing}

For $k\ge1$, define the terminating polynomial

$$
\phi_k(s)=\sum_{m=0}^{k-1}\frac{(-1)^m s^m}{(m!)^2}
  \prod_{j=1}^{m}\left(1-\frac{j^2}{k^2}\right),
$$

where the empty product is one.

::: {.theorem #thm-ou-cauchy-finite-legendre-pairing lean="D5/S3/Analytic/Fourier/CauchyCompound/FiniteLegendrePairing.scaledKernel_eq_integral" title="Exact integral pairing for the finite Legendre kernel"}

For every integer $k\ge1$ and all $X,Y\in\mathbb R$,

$$
K_k(X,Y)=\int_0^1\phi_k(tX)\phi_k(tY)\,dt.
$$

The formula holds on the diagonal and when either argument is zero, with $\phi_k(0)=1$. At rank one, $\phi_1=1$ and hence $K_1(X,Y)=1$.

:::

::: {.proof #pf-ou-cauchy-finite-legendre-pairing}

Set $L_j(s)=P_j(1-2s/k^2)$. In terms of $L_j$, the recurrence for adjacent normalized modes reads $(2j+1)(1-2s/k^2)L_j(s)=(j+1)L_{j+1}(s)+jL_{j-1}(s)$, with the last term omitted at $j=0$. Apply the recurrence at $X$ and $Y$, multiply each by $L_j$ at the other argument, subtract, and sum over $0\le j<k$. Adjacent terms cancel, leaving the Christoffel–Darboux identity

$$
2(Y-X)K_k(X,Y)=k\bigl(L_k(X)L_{k-1}(Y)-L_{k-1}(X)L_k(Y)\bigr).
$$

Write $D=s\,d/ds$ and set $S(s)=(1-s/k^2)\phi_k(s)$. Matching coefficients gives $L_k=S+DS/k$, $L_{k-1}=S-DS/k$, and $D^2S(s)=-s\phi_k(s)$. Substituting the first two identities into the boundary term gives $(X-Y)K_k(X,Y)=W(1)$ with the Wronskian

$$
W(t)=S(tX)(DS)(tY)-(DS)(tX)S(tY).
$$

In $tW'(t)$, the terms containing two $DS$ factors cancel. Substitute $D^2S(s)=-s\phi_k(s)$ and the definition of $S$, then cancel the common polynomial factor $t$ to obtain $W'(t)=(X-Y)\phi_k(tX)\phi_k(tY)$. Since $W(0)=0$, integration gives the pairing after cancelling $X-Y$ for distinct arguments. For fixed $X$, both sides are continuous in $Y$, so the equality extends to $Y=X$.

The full proof is checked by the Lean kernel.

:::

[Formalization request #2093](https://github.com/the-omega-institute/trureturing-requests/issues/2093) tracks the remaining formalization work on the first trace-class correction, sharp trace-norm estimates, and exact inertia.

## Weighted orthogonality {#sec-ou-cauchy-racah-orthogonality}

The weights in the mode sum for $K_k$ define the probability measure $\nu_k=\sum_{i=0}^{k-1}w_i\delta_{z_i}$ on the grid $z_i=i(i+1)/k^2$, where $w_i=(2i+1)/k^2$ and $\delta_{z_i}$ denotes the unit atom at $z_i$. In the Newton basis $\prod_{j<r}(z-z_j)$, the finite factor kernel has polynomial dependence on $z$. Its Gram determinants therefore use monic polynomials orthogonal for $\nu_k$.

Put $N_{k,r}(z)=\prod_{j=0}^{r-1}(z-z_j)$ and $D_{k,r}=\prod_{j=1}^r(1-j^2/k^2)$, with both products equal to one for $r=0$. For $0\le n<k$ define

$$
R_n(z)=\sum_{r=0}^n(-1)^r\binom nr\binom{n+r}{r}
                  \frac{N_{k,r}(z)}{D_{k,r}} .
$$

At the grid values this is exactly the rational function of the three natural indices used in [the Lean definition of the Racah values](lean:D5/S3/Quantum/Algebra/ZeitlinSixJ/Racah.racahPolynomial). Indeed $k^{2r}N_{k,r}(z_i)$ is $\prod_{j=0}^{r-1}(i-j)(i+j+1)$. It equals $(i+r)!/(i-r)!$ for $i\ge r$ and is zero for $i<r$. Also $1/(k^{2r}D_{k,r})=k(k-r-1)!/(k+r)!$ for $r<k$.

For $k\ge2$, this family is the classical Racah specialization with parameters $(-k,k,0,0)$, size $N=k-1$ and unscaled argument $i(i+1)$. The terminating series and the classical discrete norms give an independent normalization. [DLMF formula for Racah polynomials](https://dlmf.nist.gov/18.26.E3) · [DLMF equations 18.25.9–12 on discrete weights and norms](https://dlmf.nist.gov/18.25#iii)

::: {.theorem #thm-ou-cauchy-racah-grid-orthogonality lean="D5/S3/Quantum/Algebra/ZeitlinSixJ/GridNormalization.racah_grid_orthogonality" title="Racah orthogonality on the finite grid"}

For natural $k,n,m$ with $n,m<k$, the exact rational grid values satisfy

$$
\sum_{i=0}^{k-1}(2i+1)R_n(z_i)R_m(z_i)
=\begin{cases}
  k^2/(2n+1),&n=m,\\
  0,&n\ne m.
\end{cases}
$$

:::

::: {.proof #pf-ou-cauchy-racah-grid-orthogonality}

Write $c_i=i(k^2-i^2)$ and $f_i=R_n(z_i)$. In the [finite polynomial recurrence](lean:D5/S3/Quantum/Algebra/ZeitlinSixJ/Expansion.racah_polynomial_recurrence), the expression $c_{i+1}(f_i-f_{i+1})+c_i(f_i-f_{i-1})$ equals $2(2i+1)n(n+1)f_i$. The factors $c_0=c_k=0$ remove the two terms that would leave the grid. Multiply the respective recurrences for degrees $n$ and $m$ by the values for the other degree, subtract and sum over $i$. The differences at adjacent edges cancel, and the boundary terms vanish. For $n\ne m$, the factor $n(n+1)-m(m+1)$ is nonzero, so the weighted inner product is zero.

For the diagonal, use $M_{ni}=R_n(z_i)$ and the diagonal matrix $W$ with entries $2i+1$. The identity $\binom nr\binom{n+r}{r}=k^{2r}N_{k,r}(z_n)/(r!)^2$ shows that $M$ is symmetric. Its zeroth row and column are one. Let $H=MWM$, which is diagonal by the first part of the argument. The square of $W^{1/2}MW^{1/2}$ is $WH$. Commuting a matrix with its square shows, in entry $(0,n)$, that $(WH)_{nn}=(WH)_{00}$ because the original entry there is nonzero. The latter value is $\sum_{i<k}(2i+1)=k^2$. Division by $2n+1$ proves the diagonal claim. The Lean proof uses the rational matrix $MW$ for the same commutation argument.

The full proof is checked by the Lean kernel.

:::

In the probability measure $\nu_k$, the weighted squared norm of $R_n$ is $1/(2n+1)$. At $k=1$ the grid consists of a single unit atom and $R_0=1$. Since $N_{k,n}$ is monic, the leading coefficient of $R_n$ is $(-1)^n\binom{2n}{n}/D_{k,n}$. The monic grid polynomial thus has squared norm

$$
\frac{D_{k,n}^{\,2}}{(2n+1)\binom{2n}{n}^2}.
$$

For the continuous probability measure on $[0,1]$, the corresponding monic norm follows from the shifted Legendre polynomial $P_n(1-2z)$. It is the same expression with $D_{k,n}$ replaced by one. The ratio of the finite and continuous monic squared norms is $D_{k,n}^2$. This ratio provides the grid normalization for a subsequent comparison of the two window operators.

## Endpoint and tilt in finite Legendre modes {#sec-ou-cauchy-interior-endpoint-tilt}

The Racah grid uses degrees below $k$. The finite response across the cut pairs these degrees with degrees at least $k$. In monic Legendre coordinates on a real interval, each endpoint contributes one outer product, and the tilt is supported at the intersection of the first row and column.

Let $L<U$ be real. For each natural number $s$, write $E_s$ for the upper endpoint value and $N_s$ for the squared norm of the monic mode $p_s$. Here $P_s$ is the Legendre polynomial with $P_s(1)=1$.

$$
\begin{aligned}
E_s &= \frac{(U-L)^s}{\binom{2s}{s}},\\
N_s &= \frac{(U-L)^{2s+1}}{(2s+1)\binom{2s}{s}^2},\\
p_s(y) &= (-1)^s E_s P_s\!\left(1-2\frac{y-L}{U-L}\right).
\end{aligned}
$$

For natural numbers $k,m,n$, the real response matrix $A\in\mathbb R^{m\times n}$ has row degrees $k+i$ for $0\le i<m$ and descending column degrees $d_j=k-1-j$ for $0\le j<n$. Subtraction in the degrees is natural-number subtraction. Write $\langle f,g\rangle_{L,U}=\int_L^U f(y)g(y)\,dy$, let $yp$ denote the function $y\mapsto yp(y)$, and let $\delta_{ab}$ be the Kronecker delta.

We say that $A$ satisfies the normal equations if the following Gram, tilt, and response identities hold for the indicated indices. The first two specify the integrated moments. The third specifies the linear equation for the response.

$$
\begin{aligned}
\langle p_{d_\ell},p_{d_j}\rangle_{L,U}
  &= \delta_{\ell j}N_{d_j} &&(0\le \ell,j<n),\\
\langle p_{k+i},yp_{d_j}\rangle_{L,U}
  &= \delta_{i0}\delta_{j0}N_k &&(0\le i<m,\ 0\le j<n),\\
\sum_{\ell=0}^{n-1} A_{i\ell}\langle p_{d_\ell},p_{d_j}\rangle_{L,U}
  &= 2U^2 p_{k+i}(U)p_{d_j}(U)\\
  &\quad -2L^2 p_{k+i}(L)p_{d_j}(L)\\
  &\quad -\frac{k}{2}\langle p_{k+i},yp_{d_j}\rangle_{L,U}
     &&(0\le i<m,\ 0\le j<n).
\end{aligned}
$$

Define row $i$ of $\mathcal O_m\in\mathbb R^{m\times3}$ and column $j$ of $\mathcal I_n\in\mathbb R^{3\times n}$ by

$$
\begin{aligned}
(\mathcal O_m)_{i,:}
  &= \begin{pmatrix} E_{k+i} & (-1)^iE_{k+i} & \delta_{i0} \end{pmatrix},\\
(\mathcal I_n)_{:,j}
  &= \begin{pmatrix}
        2U^2 E_{d_j}/N_{d_j}\\
        2L^2(-1)^j E_{d_j}/N_{d_j}\\
        -\delta_{j0}\dfrac{k}{2}\dfrac{N_k}{N_{k-1}}
     \end{pmatrix}.
\end{aligned}
$$

::: {.theorem #thm-ou-cauchy-endpoint-tilt-factorization lean="D5/S3/Analytic/Fourier/CauchyCompound/InteriorEndpointTilt.endpoint_tilt_factorization" title="Endpoint and tilt factorization of the normal equations"}

Let $L,U\in\mathbb R$ with $L<U$, let $k,m,n$ be natural numbers with $n\le k$, and let $A\in\mathbb R^{m\times n}$ satisfy the normal equations above. Then $A=\mathcal O_m\mathcal I_n$.

:::

::: {.proof #pf-ou-cauchy-endpoint-tilt-factorization}

The Gram identity reduces the left side of the response equation to $A_{ij}N_{d_j}$, where $N_{d_j}>0$. The endpoint values are $p_s(U)=E_s$ and $p_s(L)=(-1)^sE_s$. Since $j<k$, we have $k+i+d_j=2k-1+i-j$, so the lower endpoint contributes the sign $-(-1)^i(-1)^j$. Its minus sign cancels the minus sign before the lower endpoint term. The tilt contributes only at $(0,0)$, where $d_0=k-1$. Dividing each column by $N_{d_j}$ gives the product.

The full proof is checked by the Lean kernel.

:::

The signed hook coefficients also use two basis changes and separate sign and scale factors for rows and columns. Put $\kappa_s=\sqrt{2s+1}\binom{2s}{s}$, the positive leading coefficient of the degree-$s$ orthonormal Legendre polynomial on $(1,2)$. For real square matrices $R\in\mathbb R^{m\times m}$ and $C\in\mathbb R^{n\times n}$, define

$$
\begin{aligned}
D_{\mathrm{out}} &= \operatorname{diag}_{0\le i<m}\!\left(\frac{(-1)^i}{\kappa_{k+i}}\right),\\
D_{\mathrm{in}} &= \operatorname{diag}_{0\le j<n}\!\left((-1)^j\kappa_{d_j}\right),\\
G_k(R,A,C) &= D_{\mathrm{out}}(RAC)D_{\mathrm{in}}.
\end{aligned}
$$

::: {.theorem #thm-ou-cauchy-signed-third-minor lean="D5/S3/Analytic/Fourier/CauchyCompound/InteriorEndpointTilt.signed_third_minor" title="Value and sign of the leading third minor"}

Let $0<L<U$ and let $k\ge3$ be natural. Let $A\in\mathbb R^{3\times3}$ be an initial corner satisfying the normal equations above, with row and column indices $0,1,2$. For any $a,b,c,d,e,f\in\mathbb R$, take the unit lower triangular residual change and unit upper triangular coefficient change

$$
R=\begin{pmatrix}1&0&0\\a&1&0\\b&c&1\end{pmatrix},
\qquad
C=\begin{pmatrix}1&d&e\\0&1&f\\0&0&1\end{pmatrix}.
$$

Put $G=G_k(R,A,C)$. Then

$$
\det G
=-\frac{8kU^2L^2N_k\, E_{k+1}E_{k+2}E_{k-2}E_{k-3}}
        {N_{k-1}N_{k-2}N_{k-3}}\,
  \prod_{i=0}^2\frac{\kappa_{k-1-i}}{\kappa_{k+i}}
<0.
$$

:::

::: {.proof #pf-ou-cauchy-signed-third-minor}

Expand $\det\mathcal O_3$ along the last column and $\det\mathcal I_3$ along the last row. Each has its sole nonzero entry at index $0$, with positive cofactor sign. The two determinants are

$$
\begin{aligned}
\det\mathcal O_3 &= 2E_{k+1}E_{k+2},\\
\det\mathcal I_3 &=
 -\frac{4kU^2L^2N_k\,E_{k-2}E_{k-3}}
        {N_{k-1}N_{k-2}N_{k-3}}.
\end{aligned}
$$

Both triangular changes have determinant one. The row and column signs have combined product one, leaving the leading-coefficient ratios. Multiplying these factors by $\det\mathcal O_3\det\mathcal I_3$ gives the formula. Every factor after the minus sign is positive because $0<L<U$ and $k\ge3$.

The full proof is checked by the Lean kernel.

:::

The same moment factors control the rank of a larger rectangular block.

::: {.theorem #thm-ou-cauchy-signed-hooks-rank lean="D5/S3/Analytic/Fourier/CauchyCompound/InteriorEndpointTilt.signed_hooks_rank" title="Rank of a finite signed hook block"}

Let $0<L<U$ and let $k,m,n$ be natural numbers with $3\le m$ and $3\le n\le k$. Let $A\in\mathbb R^{m\times n}$ satisfy the normal equations above. If $R\in\mathbb R^{m\times m}$ and $C\in\mathbb R^{n\times n}$ satisfy $\det R\ne0$ and $\det C\ne0$, then $\operatorname{rank}G_k(R,A,C)=3$.

:::

::: {.proof #pf-ou-cauchy-signed-hooks-rank}

The factorization passes through a three-dimensional space, so $\operatorname{rank}A\le3$. Restricting $A$ to its first three rows and columns gives the submatrix $\mathcal O_3\mathcal I_3$. The two determinants computed above are nonzero, so $\operatorname{rank}A\ge3$. Both signed diagonal matrices and the full matrices $R,C$ are invertible, so the rank stays three.

The full proof is checked by the Lean kernel.

:::

These three results apply to the finite Legendre readout. The physical moving-window identities, the joint asymptotic spectrum, and the remaining criteria are open for formalization. [Formalization request #2078](https://github.com/the-omega-institute/trureturing-requests/issues/2078)

## Strict spectral comparison for a coupled rank-one pencil {#sec-ou-cauchy-coupled-rank-one-comparison}

If the finite Gram family of a moving cut reduces to a fixed rank-one term plus a positive semidefinite term scaled by a real parameter, one can compare eigenvalues at the same ordered index. Strictness depends on whether the positive semidefinite operator acts nontrivially on the vector generating the rank-one term. For example, in $\mathbb C^2$, take $a=(1,0)$ and $B=\operatorname{diag}(0,1)$. Then $Ba=0$ and the largest eigenvalue of $aa^*+uB$ stays at $1$ for $0\le u<1$.

::: {.theorem #thm-ou-cauchy-coupled-rank-one-comparison lean="D5/S3/SpectralTopology/HermitianRankOneStrictMonotonicity.eigenvalue_lt_of_pos" title="Strict eigenvalue comparison for a coupled rank-one pencil"}

Let $E$ be an $n$-dimensional complex inner-product space, let $a\in E$, and let $B$ be a positive semidefinite complex-linear operator on $E$ with $Ba\ne0$. For $u\in\mathbb R$, put $H(u)=aa^*+uB$, where $a^*$ is the adjoint of the map $z\mapsto za$. Write $\lambda_k(u)$ for the eigenvalues of the Hermitian operator $H(u)$ in decreasing order, counted with multiplicity and indexed from zero. Fix $0\le k<n$. For real $s<t$, if $\lambda_k(t)>0$, then $\lambda_k(s)<\lambda_k(t)$.

:::

::: {.proof #pf-ou-cauchy-coupled-rank-one-comparison}

Take the span of the first $k+1$ orthonormal eigenvectors of $H(s)$ and the span of the last $n-k$ orthonormal eigenvectors of $H(t)$. Their dimensions sum to $n+1$, so their intersection contains a unit vector $x$. Write $q_u(x)=\langle x,H(u)x\rangle$. The spectral expansions give the min–max comparison

$$
\lambda_k(s)\le q_s(x)\le q_t(x)\le\lambda_k(t).
$$

If the endpoints are equal, then $(t-s)\langle x,Bx\rangle=0$. Since $t-s>0$ and $B$ is positive semidefinite, expanding in an eigenbasis of $B$ gives $Bx=0$. In the first span, every eigenvalue is at least $\lambda_k(s)$, and $q_s(x)=\lambda_k(s)$, so $x$ lies in the $\lambda_k(s)$ eigenspace of $H(s)$. Thus $aa^*x=H(s)x=\lambda_k(s)x$. The common eigenvalue is positive, so $x$ is a nonzero multiple of $a$, contradicting $Bx=0$ and $Ba\ne0$.

The full proof is checked by the Lean kernel.

:::

For the moving cut, first identify the high-subspace Gram operators being compared with this pencil on a common inner-product space, with fixed $a$ and $B$, and verify that $B$ is positive semidefinite and $Ba\ne0$. The theorem then gives strict comparison at each fixed index whose eigenvalue at the larger parameter is positive. The moving high-subspace Gram identification, eigenvalue simplicity, cubic-scale asymptotics, and two-mode insertion remain open steps. [Formalization request #2082](https://github.com/the-omega-institute/trureturing-requests/issues/2082)
