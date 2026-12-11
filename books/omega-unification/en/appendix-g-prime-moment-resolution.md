# Finite moments of limiting prime amplitudes {#ou-zeta-all-height-finite-moments}

The [all-height prime-amplitude limits](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-measure-limits) have common total mass $G>0$. Divide each such measure by $G$ to obtain a probability. If two of these probabilities $P,Q$ have identical moments of orders $0,\ldots,n$, where $n\ge1$, then
$$
 W_1(P,Q)\le\frac{C}{\log(n+1)}.
$$
The constant is uniform over the limit class. A bound for unequal moments quantifies how errors in the scalar readings affect distributional resolution.

## The analytic moment comparison

By the [uniform exponential tails](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-limit-density), for any fixed $0<a<1/6$ the integrals of $e^{a|x|}$ are bounded uniformly over the probability class. Let $F(z)=\int e^{izx}\,d(P-Q)(x)$. It is analytic in $|\operatorname{Im}z|<a$ and bounded there by a common constant $M_a$. The conformal map $\phi(z)=\tanh(\pi z/(4a))$ sends this strip to the disk and $\phi(0)=0$. Write
$$
 E_n=\sum_{j=0}^n\left|[w^j]\sum_{k=0}^n
 \frac{i^k}{k!}\left(\int x^k\,d(P-Q)(x)\right)
 \left(\frac{4a}{\pi}\operatorname{arctanh}w\right)^k\right|.
$$
This is the sum of absolute coefficients of the degree-$n$ Taylor polynomial of $F\circ\phi^{-1}$ at zero, computed entirely from the given moment differences. Subtract that polynomial, divide the remaining function by $w^{n+1}$, and apply the maximum principle on circles of radius tending to one. Thus
$$
 |F(t)|\le E_n+(M_a+E_n)|\phi(t)|^{n+1}
$$
for real $t$. Put $T=(a/\pi)\log(n+1)$. For $|t|\le T$, $1-|\phi(t)|\ge 2/(\sqrt{n+1}+1)\ge 1/\sqrt{n+1}$. Hence the power on the right is at most $e^{-\sqrt{n+1}}$.

## From Fourier data to Wasserstein distance

Choose any fixed even nonnegative Schwartz probability density $k$ with angular Fourier support in $[-1,1]$, and let $k_T(x)=Tk(Tx)$. Coupling each probability with an independent displacement of density $k_T$ bounds its Wasserstein distance to its convolution by $\int|x|k(x)\,dx/T$. By Fourier inversion the supremum norm of the difference of the two convolved densities is at most $T\sup_{|t|\le T}|F(t)|/\pi$.

For a $1$-Lipschitz test vanishing at zero, the integral of its absolute value on $[-T,T]$ is at most $T^2$. Outside this interval the integral against the sum of the convolved laws is at most the sum of their second moments divided by $T$. For $T\ge1$ these moments are uniformly bounded by the exponential-moment bound and the second moment of $k$. Kantorovich–Rubinstein duality therefore gives
$$
 W_1(P,Q)\le C_a/T+(2/\pi)T^3 E_n,\qquad T\ge1.
$$
Here the term $T^3M_a e^{-\sqrt{n+1}}$ is absorbed into $C_a/T$. When the first $n$ moments agree, $E_n=0$. Fix $a$ and enlarge the constant for the finitely many $n$ with $T<1$, using the common first-moment bound. This proves the uniform resolution stated above.
