# The Racah Grid of a Finite Legendre Cut {#sec-ou-cauchy-racah-grid}

The [Cauchy corner with unequal sides](appendix-h-cauchy-unequal-corner.md#sec-ou-cauchy-unequal-corner) and the finite Legendre tail describe different features of a cut. For the finite Legendre tail, let $k\ge1$ be the rank and let $X,Y$ be the distances from the right endpoint in the scaled tail coordinates. With $P_i(1)=1$, the positive kernel is

$$
K_k(X,Y)=\sum_{i=0}^{k-1}\frac{2i+1}{k^2}\,
P_i(1-2X/k^2)P_i(1-2Y/k^2).
$$

The weights in this kernel define the probability measure $\nu_k=\sum_{i=0}^{k-1}w_i\delta_{z_i}$ on the grid $z_i=i(i+1)/k^2$, where $w_i=(2i+1)/k^2$ and $\delta_{z_i}$ denotes the unit atom at $z_i$. In the Newton basis $\prod_{j<r}(z-z_j)$, the finite factor kernel has polynomial dependence on $z$. Its Gram determinants therefore use monic polynomials orthogonal for $\nu_k$.

## Weighted orthogonality {#sec-ou-cauchy-racah-orthogonality}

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
