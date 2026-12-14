# The Racah Grid of a Finite Legendre Cut {#sec-ou-cauchy-racah-grid}

The [Cauchy corner with unequal sides](appendix-h-cauchy-unequal-corner.md#sec-ou-cauchy-unequal-corner) and the finite Legendre tail describe different features of a cut. For the finite Legendre tail, let $k\ge1$ be the rank and let $X,Y$ be the distances from the right endpoint in the scaled tail coordinates. With $P_i(1)=1$, the positive kernel is

$$
K_k(X,Y)=\sum_{i=0}^{k-1}\frac{2i+1}{k^2}\,
P_i(1-2X/k^2)P_i(1-2Y/k^2).
$$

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

## Weighted orthogonality {#sec-ou-cauchy-racah-orthogonality}

The weights in this kernel define the probability measure $\nu_k=\sum_{i=0}^{k-1}w_i\delta_{z_i}$ on the grid $z_i=i(i+1)/k^2$, where $w_i=(2i+1)/k^2$ and $\delta_{z_i}$ denotes the unit atom at $z_i$. In the Newton basis $\prod_{j<r}(z-z_j)$, the finite factor kernel has polynomial dependence on $z$. Its Gram determinants therefore use monic polynomials orthogonal for $\nu_k$.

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
