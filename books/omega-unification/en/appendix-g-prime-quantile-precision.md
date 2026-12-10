# Precision of prime-data gap reconstruction {#ou-zeta-prime-quantile-precision}

The [direct gap-law reconstruction](appendix-g-paired-reciprocity-spectral-bands.md#ou-zeta-joint-gap-prime-quantiles) uses the nonnegative kernel $K_A(v)=3A\operatorname{sinc}^4(Av/4)/(8\pi)$ with $A=\log T/\eta$, $T^{-1/2}\le\eta\le1$. It obtains the cell-normalized actual joint law $\mu_T^*$ from the smoothed count density $S_A(t)=\sum_\gamma K_A(t-\gamma)$ under classical RH. If the cumulative mass on the random reconstruction window is supplied to uniform absolute accuracy $\sigma$, the expected joint $W_1$ error is $O(\eta+\sigma)$. For this kernel, independent componentwise relative errors of magnitude at most $\varepsilon_p$ in the numerical prime weights have sharp worst-case cumulative-readout sensitivity of order $\varepsilon_p e^{A/2}/A^4$. This quantifies the precision of the linear arithmetic readout used by the reconstruction.

## Monotone correction and quantile stability

Let $I=[U,V]$ be the reconstruction window chosen as in the direct theorem and $F(t)=\int_U^t S_A(v)\,dv$. Suppose the observed cumulative function $F_{\rm obs}$ is uniformly within $\sigma$ of $F$. On $I$ put $G_0(t)=\max(0,\sup_{U\le y\le t} F_{\rm obs}(y))$. One can use a countable dense fractional mesh of $I$ with both endpoints in this supremum: continuity of $F$ gives the same error bound. Assume the evaluated values on that mesh are measurable in the random inputs. The right-continuous version $G(t)$ for $t<V$ with $G(V)=G_0(V)$ satisfies $|G(t)-F(t)|\le\sigma$, since $F$ is continuous, nonnegative and nondecreasing. Extend it by zero before $U$ and by $G(V)$ after $V$. It is the cumulative function of a nonnegative finite measure $\nu_G$ supported on $I$.

Write $n$ for the actual zero count in $I$, $M=F(V)$, $M_G=G(V)$, and $Q$ for the crossing mass of the direct theorem. There $n\asymp T\log T$, $\mathbb E Q\le C\eta$ and $|M-n|\le Q$. Round $M_G$ to the nearest nonnegative integer $n_G$ with fixed ties. For $\sigma\le1/4$, wrong count requires $Q\ge1/4$, giving probability $O(\eta)$. On correct count, $M_G\ge n-1/2$ and $M\ge n-3/4$. Since $|M_G-M|\le\sigma$ and $0\le F(t)\le M$, the normalized cumulative functions satisfy
$$
 \sup_{t\in I}\left|\frac{G(t)}{M_G}-\frac{F(t)}M\right|\le\frac{2\sigma}{M_G}.
$$
The one-dimensional $W_1$ formula integrating absolute cumulative difference therefore gives $W_1(\nu_G/M_G,\nu/M)\le C\sigma/\log T$, where $\nu=S_A\mathbf1_I\,dt$.

Project $\nu_G/M_G$ onto $n_G$ equal masses by midpoint quantiles when $n_G\ge2$ and $M_G>0$. On correct count the true empirical occurrence law is admissible for the quantile minimization. The clipping comparison holds for any $M>0$, since $\|\nu_0/n-\nu/M\|_{\rm TV}\le(\|\nu_0-\nu\|_{\rm TV}+|M-n|)/n\le2Q/n$. Combining $W_1(\mu_0/n,\nu/M)\le C/A+CQ/\log T$ with the new estimate yields total ordered scaled displacement $S=\sum_j|h_j-\widehat h_j|\le C(\log T/A+Q+\sigma)$. The weighted joint gap comparison of the direct theorem gives loss $CS+CT^{-1/2}$, including the correct-count fallback by its mass-deficit argument, and bounded loss on wrong-count events. Thus the expected loss is $O(\eta+\sigma)$. For $\sigma>1/4$ one may return uniform scale and gap one, whose $W_1$ distance is at most two from the unit-mean target.

## Sensitivity of the arithmetic cumulative mass

In angular Fourier convention let $H_{U,t}(z)=\int_U^t (K_A(z-y)+K_A(z+y))/2\,dy$. Writing $F_A(u)=\widehat K_A(u)$, the Fourier rule for shifts gives
$$
 \widehat H_{U,t}(u)=F_A(u)\frac{\sin(tu)-\sin(Uu)}u\quad (u\ne0).
$$
The explicit formula's arithmetic contribution is $-\pi^{-1}\sum_{2\le n\le e^A}\Lambda(n)n^{-1/2}\widehat H_{U,t}(\log n)$. The kernel transform is nonnegative, supported on $[-A,A]$, and bounded by one. It equals the density of the sum of four independent uniforms on $[-A/4,A/4]$, divided by the value at zero. For $A/2\le u\le A$ the four deficits from the upper endpoints have sum $A-u\le A/2$. Their simplex-volume density is $8(A-u)^3/(3A^4)$, and the value at zero is $4/(3A)$. Consequently
$$
 F_A(u)=2(1-u/A)^3\quad(A/2\le u\le A),\qquad 0\le F_A(u)\le C(1-u/A)^3\quad(0\le u\le A).
$$
The second bound also uses $F_A\le1$ for $u\le A/2$.

Suppose the numerical error in each prime-power Mangoldt value is at most $\varepsilon_p\Lambda(n)$ in magnitude, with non-prime-power terms zero. The arithmetic error in every cumulative interval mass is at most $(2\varepsilon_p/\pi)S(A)$, where
$$
 S(A)=\sum_{2\le n\le e^A}\frac{\Lambda(n)F_A(\log n)}{\sqrt n\log n}.
$$
By the Chebyshev bound $\sum_{n\le x}\Lambda(n)\le Cx$, the part with $\log n\le A/2$ is $O(e^{A/4})$ on summing unit logarithmic bins. In the high part use bins $A-r-1\le\log n\le A-r$ for nonnegative integers $r$, restricted to $\log n>A/2$. The summed $\Lambda(n)n^{-1/2}$ in each is $O(e^{(A-r)/2})$. The other factors are bounded by $C(r+1)^3/A^4$, from the cubic edge and $1/\log n$. Summing the convergent series $\sum_{r\ge0}(r+1)^3e^{-r/2}$ gives $S(A)\le Ce^{A/2}/A^4$ for large $A$.

For a matching order consider primes with $A-2\le\log p\le A-1$. The prime number theorem gives total log weight at least $ce^A$ in this fixed logarithmic interval for sufficiently large $A$. The kernel factor is at least $c/A^3$ and the remaining weight factor at least $ce^{-A/2}/A$. Hence their positive coefficient sum before the sine difference is at least $ce^{A/2}/A^4$. Independently choose $U,t$ uniformly in disjoint scaled height intervals of lengths comparable to $T$, with $U<t$. For such frequencies both phases traverse many periods as $A,T\to\infty$. Each sine has probability bounded below of exceeding $1/2$ or falling below $-1/2$, by counting complete periods. Independence bounds the mean absolute sine difference below by a positive constant. Thus some such interval has absolute coefficient sum at least $ce^{A/2}/A^4$ after including the sine difference. There exist admissible signed relative perturbations of those prime weights aligning with the sine differences, attaining absolute arithmetic error at least $c\varepsilon_p e^{A/2}/A^4$. Even with the constraint that every power of a prime shares its perturbed log weight, this choice is valid, since the selected primes have $p^2>e^A$ when $A>4$. This proves sharp worst-case order for the cumulative linear readout.

If the uniform absolute error of the other analytic and evaluation terms is $\sigma_{\rm an}$, the total cumulative error is at most $\sigma_{\rm an}+C\varepsilon_p e^{A/2}/A^4$. The monotone quantile estimate therefore gives the robust upper guarantee
$$
 \mathbb E W_1(\widehat\mu_T,\mu_T^*)\le C\left(\eta+\sigma_{\rm an}+\varepsilon_p\frac{e^{A/2}}{A^4}\right),\qquad A=\frac{\log T}{\eta}.
$$
The sharp lower estimate is for the cumulative arithmetic functional at the specified cutoff and kernel. The nonlinear reconstruction estimate is an upper error bound.
