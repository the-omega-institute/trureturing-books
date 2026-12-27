# Precision of prime-data gap reconstruction {#ou-zeta-prime-quantile-precision}

The [direct gap-law reconstruction](appendix-g-paired-reciprocity-spectral-bands.md#ou-zeta-joint-gap-prime-quantiles) uses the nonnegative kernel $K_A(v)=3A\operatorname{sinc}^4(Av/4)/(8\pi)$ with $A=\log T/\eta$, $T^{-1/2}\le\eta\le1$. It obtains the cell-normalized actual joint law $\mu_T^*$ from the smoothed count density $S_A(t)=\sum_\gamma K_A(t-\gamma)$, with the zeros located at $1/2+i\gamma$ by classical RH [@thm-ou-ch03-imported-rh]. If the cumulative mass on the random reconstruction window is supplied to uniform absolute accuracy $\sigma$, the expected joint $W_1$ error is $O(\eta+\sigma)$. For this kernel, independent componentwise relative errors of magnitude at most $\varepsilon_p$ in the numerical prime weights have sharp worst-case cumulative-readout sensitivity of order $\varepsilon_p e^{A/2}/A^4$. This quantifies the precision of the linear arithmetic readout used by the reconstruction.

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

## Optimal precision exponent over positive bandlimited kernels {#ou-zeta-optimal-prime-readout-precision}

Fix disjoint positive compact intervals $J_0,J_1$ of positive length with $\max J_0<\min J_1$. Let $T\ge1$ and call an even nonnegative Schwartz kernel $K$ admissible if $\int K=1$ and its angular Fourier transform $F(u)=\int K(v)e^{-iuv}\,dv$ is compactly supported. Its bandwidth may vary and its resolution cost is $m(K)=\int |v|K(v)\,dv$. By classical RH and the explicit formula, the arithmetic contribution to the smoothed count mass on $[U,t]$ is
$$
 -\frac1\pi\sum_{n\ge2}\frac{\Lambda(n)F(\log n)}{\sqrt n\log n}\big(\sin(t\log n)-\sin(U\log n)\big).
$$
This is a finite sum. For $U\in TJ_0,t\in TJ_1$ define $M_T(K)$ as the supremum over these endpoints and over componentwise signed relative perturbations of magnitude at most one in the nonzero Mangoldt inputs of the absolute error of this expression. We also allow the alternative perturbation model in which every power of a prime has the same relative perturbation.

Let $c_*$ be the minimum first absolute moment of an even probability law on $\mathbb R$ whose characteristic function is supported in $[-1,1]$. The minimum exists, $1\le c_*\le12\log 2/\pi$, and in either perturbation model,
$$
 \lim_{r\downarrow0}r\log\left(1+\inf_{K\text{ admissible},\,m(K)\le r}M_T(K)\right)=\frac{c_*}{2},
$$
uniformly for $T\ge1$. Moreover, with $\mathcal F$ the unitary angular Fourier transform,
$$
 c_*=\inf_{\substack{\|g\|_2=1\\\operatorname{supp}g\subset[-1/2,1/2]}}\int_{\mathbb R}|x|\,|\mathcal F^{-1}g(x)|^2\,dx.
$$
This is the lowest quadratic-form eigenvalue of $|D|$ on an interval of length one, with the function extended by zero outside the interval. Thus the precision exponent of the linear cumulative prime readout is an intrinsic positive-bandwidth resolution constant. At $r=\eta/\log T$ the optimal logarithmic amplification is $(c_*/2+o(1))\log T/\eta$.

### The moment constant

A law with characteristic function supported in $[-1,1]$ has a continuous density $K(x)=(2\pi)^{-1}\int_{-1}^1F(u)e^{iux}\,du$ by Fourier inversion for finite measures. All derivatives of this density are bounded. Continuity gives $F(1)=0$, so $1=|1-F(1)|\le m(K)$. The bandwidth-one sinc-fourth-power kernel above has moment $(12/\pi)\int_0^\infty \sin^4(v)/v^3\,dv=12\log 2/\pi$. Two integrations by parts reduce the integral to $\int_0^\infty(\cos(2v)-\cos(4v))/v\,dv=\log2$. A minimizing sequence of laws is tight by its bounded first moments. A weakly convergent subsequence retains evenness and characteristic support, and its limit has moment at most the limit inferior by lower semicontinuity. The limit attains the minimum.

The same infimum holds over Schwartz densities of bandwidth one. Choose an even smooth nonnegative frequency bump $\phi$ supported in $[-1,1]$ with integral one, and put $\psi(x)=\int\phi(u)e^{iux}\,du$. Then $\psi$ is real, even and Schwartz, $\psi(0)=1$ and $|\psi|\le1$. Multiply any density in the class by $\psi(\delta x)^2$, normalize to unit mass and dilate its random variable by $1+2\delta$. The product is Schwartz since the original density has bounded derivatives of all orders. Its Fourier support before dilation lies in $[-1-2\delta,1+2\delta]$, and after dilation in $[-1,1]$. Dominated convergence gives convergence of normalization and first absolute moment as $\delta\downarrow0$.

### The upper and lower exponents

For any admissible bandwidth $A\ge1$, $|F|\le1$ and the Chebyshev bound on $\sum_{n\le x}\Lambda(n)$ give by partial summation
$$
 M_T(K)\le\frac2\pi\sum_{n\le e^A}\frac{\Lambda(n)}{\sqrt n\log n}\le C e^{A/2}.
$$
Take a fixed smooth bandwidth-one kernel $K_0$ with moment $m_0\le c_*+\delta$. The kernel $(m_0/r)K_0(m_0x/r)$ has moment $r$ and bandwidth $m_0/r$. This proves the upper limit $\le(c_*+\delta)/2$ uniformly in $T$. Let $\delta\downarrow0$.

For the reverse bound, suppose $m(K)\le r$, $u_0\to\infty$, $r\to0$, and $|F(u_0)|\ge a>0$. The characteristic function is Lipschitz with constant at most $r$. Hence $|F(\log p)|\ge a/2$ throughout the prime band $u_0-1\le\log p\le u_0$ for small enough $r$. Write $d_u(U,t)=\sin(tu)-\sin(Uu)$. For independent uniform endpoints in $TJ_0,TJ_1$, $\mathbb E|d_u|\ge c>0$ for all sufficiently large $u$, uniformly in $T\ge1$. Each phase traverses many periods and the event of one sine being at least $1/2$ and the other at most $-1/2$ has probability bounded below. By the prime number theorem the band has at least $ce^{u_0}/u_0$ primes. Independent signed perturbations of the band prime weights can align with their coefficients $p^{-1/2}F(\log p)d_{\log p}$ at the selected endpoints. Averaging the sum of their absolute values gives
$$
 M_T(K)\ge c'a e^{u_0/2}/u_0.
$$
In the shared-prime model the full coefficient of a prime, apart from $\pi^{-1}$, is $\sum_{k\ge1}p^{-k/2}F(k\log p)d_{k\log p}/k$. The terms with $k\ge2$ have absolute sum at most $C/p$, uniformly in bandwidth. The expected absolute value of the first term is at least $ca p^{-1/2}$. The reverse triangle inequality gives the same lower bound for the expectation of the absolute coefficient sum after choosing signs for the full coefficients.

To finish, take any sequences $r_j\downarrow0$, $T_j\ge1$ and admissible $K_j$ with $m(K_j)\le r_j$. Let $L=\liminf_j r_j\log(1+M_{T_j}(K_j))$. The assertion is immediate if $L=\infty$, so take a subsequence realizing a finite limit. If $X_j$ has density $K_j$, the laws of $X_j/r_j$ have first moment at most one. They have a weakly convergent subsequence with even limit $P$ of moment at most one. Its characteristic function is the pointwise limit of $F_j(s/r_j)$. If it were nonzero at some $s>2L$, the band lower bound with $u_0=s/r_j$ would give $L\ge s/2$, a contradiction. By evenness and continuity the characteristic support is therefore contained in $[-2L,2L]$. Continuity at zero forces $L>0$. Dilation of $P$ by $2L$ gives a law of bandwidth one and moment at most $2L$, so $c_*\le2L$. For each $r_j,T_j$ choose a kernel whose $M_{T_j}$ is within one of the infimum. Its logarithmic objective differs from that infimum's by at most $r_j\log2$. The sequence argument now proves the uniform lower limit for the infima, completing the exponent theorem.

### Identification by spectral factorization

For any probability density $K$ supported in angular Fourier frequency on $[-1,1]$, we show $K=|f|^2$ for an $L^2$ function $f$ of norm one with frequency support $[-1/2,1/2]$. For a positive integer $N$, periodize $K$ on period $2\pi N$. Its Fourier coefficients are $F(k/N)/(2\pi N)$, which vanish for $|k|>N$. Uniqueness of Fourier coefficients in $L^1$ identifies the periodization almost everywhere with a nonnegative trigonometric polynomial $P_N$ of degree at most $N$. The finite Fejér–Riesz theorem gives
$$
 P_N(x)=\left|\sum_{k=0}^N a_{N,k}e^{ikx/N}\right|^2,\qquad \sum_{k=0}^N|a_{N,k}|^2=\frac1{2\pi N}.
$$
Put $f_N(z)=e^{-iz/2}\sum_{k=0}^N a_{N,k}e^{ikz/N}$. Cauchy–Schwarz gives $|f_N(z)|\le\sqrt{(N+1)/(2\pi N)}e^{|\operatorname{Im}z|/2}$, so by Montel a subsequence converges locally uniformly to an entire $f$. For each fixed $R$ and sufficiently large $N$, the shifted intervals in the periodization are disjoint and
$$
 \int_{-R}^R |P_N(x)-K(x)|\,dx\le\int_{|y|\ge2\pi N-R}K(y)\,dy\longrightarrow0.
$$
Thus $|f|^2=K$ almost everywhere and $\|f\|_2=1$. Each $f_N$ has distributional Fourier support in $[-1/2,1/2]$. Its common real-axis bound and local convergence imply convergence against Schwartz tests by dominated convergence. The support property passes to the limit and to its $L^2$ Fourier transform. Conversely for $g$ of norm one supported in this frequency interval, $|\mathcal F^{-1}g|^2$ has characteristic function given by the $L^2$ autocorrelation of $g$ and thus vanishes outside $[-1,1]$. Symmetrizing the density preserves the moment. This proves the variational identity. The displayed quadratic form is that of $|D|$ by Plancherel, and the attained minimum yields the weak ground-state eigenfunction equation by variation in its supported form domain.

For the actual gap-law reconstruction, take any fixed smooth bandwidth-one $K_0$ with $m_0$ arbitrarily close to $c_*$, and dilate it to moment $r=\eta/\log T$. The same random-window and quantile proof uses mean displacement $r$ and expected crossing mass $O(\eta)$: the remote-zero estimate follows from Schwartz decay of the fixed shape at scale $r$. Hence for $T^{-1/2}\le\eta\le1$ the cutoff $e^{m_0/r}$ permits expected joint $W_1$ error $O(\eta)$, with a constant depending on that fixed shape. Under componentwise relative errors of magnitude $\varepsilon_p$, the worst-case error on the stated endpoint intervals equals $\varepsilon_p M_T(K)$. The coefficient-sum upper bound $C\varepsilon_p e^{m_0/(2r)}$ holds on every interval needed by the cumulative reconstruction, and analytic evaluation errors enter its accuracy additively. The optimal exponent concerns this linear functional with a first-moment resolution constraint. The gap-law reconstruction retains its upper error guarantee.

## Rigidity of the optimal smoothing profile {#ou-zeta-optimal-prime-kernel-rigidity}

The bandwidth-one moment minimum $c_*$ has a unique minimizing probability density $K_*$, which is even. There is a constant $C$ such that every nonnegative probability density $K$ whose characteristic function is supported in $[-1,1]$, with $m(K)\le c_*+\delta$ and $0\le\delta\le1$, satisfies
$$
 \|K-K_*\|_1+W_1(K\,dx,K_*\,dx)\le C\sqrt\delta.
$$
For the unrestricted-bandwidth arithmetic optimization, let $r_j\downarrow0$, $T_j\ge1$ and admissible $K_j$ satisfy $m(K_j)\le r_j$ and $r_j\log(1+M_{T_j}(K_j))\to c_*/2$. If $X_j$ has density $K_j$, then the law of $c_*X_j/r_j$ converges in $W_1$ to $K_*\,dx$, and $m(K_j)/r_j\to1$. This holds for both perturbation models of the exponent theorem.

### The ground state and its gap

Put $I=[-1/2,1/2]$, $E(g)=\int |x||\mathcal F^{-1}g(x)|^2\,dx$ and $\mathcal H=\{g\in L^2(\mathbb R):\operatorname{supp}g\subset I,E(g)<\infty\}$. The preceding factorization identifies $c_*$ with the infimum of $E$ on norm-one functions in $\mathcal H$, with attainment. For arbitrary $g\in L^2(\mathbb R)$ the identity of extended nonnegative quantities
$$
 E(g)=\frac1{2\pi}\iint_{\mathbb R^2}\frac{|g(x)-g(y)|^2}{|x-y|^2}\,dx\,dy
$$
follows by setting $y=x+h$, applying Plancherel to the integral over $x$, then using Tonelli and $\int_{\mathbb R}(1-\cos(\xi h))/h^2\,dh=\pi|\xi|$. Replacing $g$ by $|g|$ preserves norm and support and reduces energy weakly. Equality of finite energies forces $\operatorname{Re}(g(x)\overline{g(y)})=|g(x)||g(y)|$ for almost all pairs. By Fubini, using one nonzero value fixes a common phase almost everywhere on the nonzero set. Consequently every minimizer is a phase multiple of a nonnegative function.

Choose a nonnegative normalized minimizer $g_*$. Polarize the form as $E(g,h)=\int |x|(\mathcal F^{-1}g)(x)\overline{(\mathcal F^{-1}h)(x)}\,dx$. Variation in real and imaginary directions gives $E(g,h)=c_*\langle g,h\rangle$ for every normalized minimizer $g$ and $h\in\mathcal H$. Any nonzero linear combination of minimizers is therefore itself a minimizer upon normalization. If the ground-state space had dimension at least two, there would be a normalized minimizer orthogonal to $g_*$. After phase adjustment it would be nonnegative, so orthogonality implies disjoint nonzero supports almost everywhere. The difference of these two functions changes sign on sets of positive measure, contradicting the constant-phase property. Thus the space is one-dimensional, and reflection symmetry makes $g_*$ even.

The infimum of $E$ over norm-one members of $\mathcal H$ orthogonal to $g_*$ is attained. This class is nonempty since smooth functions compactly supported inside $I$ form an infinite-dimensional subspace. Bounded-energy normalized sequences have fixed compact support and, by Plancherel,
$$
 \|g(\cdot+h)-g\|_2^2\le C|h|E(g).
$$
The translation estimate follows from $|e^{i\xi h}-1|^2\le C|\xi h|$. The Kolmogorov–Riesz criterion gives an $L^2$ convergent subsequence. Support, norm and orthogonality are closed conditions. Lower semicontinuity of $E$ follows by truncating the frequency weight and taking the supremum of the bounded continuous quadratic forms. The orthogonal minimum is strictly above $c_*$ by uniqueness. Denote their positive difference by $\lambda$. This proves the needed gap. For the numerical scale, the enclosure (11.1) of Kulczycki, Kwaśnicki, Małecki and Stós for the Dirichlet-exterior Cauchy operator on $(-1,1)$ gives $1.1577<\lambda_1<1.1578$. Scaling to the interval of length one doubles this eigenvalue, so $1.1577<c_*/2<1.1578$. [Spectral properties of the Cauchy process on half-line and interval](https://arxiv.org/abs/0906.3113).

### Stability of the moment minimizer

Write $f_*=\mathcal F^{-1}g_*$ and $K_*=|f_*|^2$. It is even, has unit mass and characteristic support in $[-1,1]$, and $m(K_*)=c_*$. Any density attaining the moment minimum factors as $K=|\mathcal F^{-1}g|^2$ by the preceding bandwidth-one factorization, with $\|g\|_2=1$ and $E(g)=c_*$. Ground-state uniqueness implies equality of the densities. The factorization works for non-even densities as well.

For any such density $K$ with $d=m(K)-c_*\le\delta$, factor it using a norm-one $g$, adjust its phase so $a=\langle g,g_*\rangle\ge0$, and write $g=a g_*+h$ with $h\perp g_*$. Then $1=a^2+\|h\|_2^2$ and $E(g)=a^2c_*+E(h)$ by the weak ground-state equation. The gap gives $d\ge\lambda\|h\|_2^2$, so
$$
 \|g-g_*\|_2^2=2(1-a)\le2d/\lambda,\qquad E(g-g_*)=d+2c_*(1-a)\le(1+2c_*/\lambda)d.
$$
With $f=\mathcal F^{-1}g$, the inequality $\big||f|^2-|f_*|^2\big|\le |f-f_*||f+f_*|$, Cauchy–Schwarz and Plancherel yield $\|K-K_*\|_1\le2\|g-g_*\|_2$ and
$$
 \int|x||K(x)-K_*(x)|\,dx\le\sqrt{E(g-g_*)E(g+g_*)}\le C\sqrt\delta.
$$
Here $E(g+g_*)\le2E(g)+2E(g_*)\le4c_*+2\delta$. By Kantorovich duality with one-Lipschitz tests vanishing at zero, the last weighted integral bounds the $W_1$ distance. This gives the asserted estimate, including equality at $\delta=0$.

### The rescaled arithmetic optimizer

For the asymptotically optimal kernels $K_j$, the laws of $X_j/r_j$ are tight by their moments at most one. Every weak limit $P$ is even and has first absolute moment at most one. If its characteristic function were nonzero at any $s>c_*$, the prime-band lower bound of the exponent theorem with $u_0=s/r_j$ would force a lower exponent at least $s/2>c_*/2$ along that subsequence. Hence the characteristic support of $P$ lies in $[-c_*,c_*]$. Its dilation by $c_*$ has characteristic support in $[-1,1]$ and moment at most $c_*$. Fourier inversion gives its continuous density. The unique moment minimizer therefore identifies this dilation with $K_*\,dx$. Every convergent subsequence has this same rescaled limit, yielding weak convergence of the laws of $c_*X_j/r_j$. Lower semicontinuity of the moment and the common upper bound $c_*$ give moment convergence to $c_*$. Weak convergence together with first moment convergence implies $W_1$ convergence. Thus the optimum exponent selects a unique limiting kernel profile and asymptotic saturation of the mean-displacement constraint.

## The half-occurrence threshold for cumulative readouts {#ou-zeta-half-occurrence-robustness}

Use the random-window reconstruction of the actual joint law $\mu_T^*$ with a fixed-shape nonnegative smoothing kernel scaled to first absolute moment $r\le C\eta/\log T$ and sufficiently rapid fixed-shape tails as in the direct theorem. Let $T^{-1/2}\le\eta\le1$. Suppose the cumulative mass $F(t)=\int_U^t S(v)\,dv$ on every realized window $I=[U,V]$ is supplied to uniform absolute error $\sigma<1/2$, with the same measurability assumption as the monotone correction above. Using unnormalized ranks yields an estimator satisfying
$$
 \mathbb E W_1(\widehat\mu_T,\mu_T^*)\le C\min\left(1,\frac{\eta}{1-2\sigma}\right),\qquad 0\le\sigma<1/2.
$$
In particular each fixed error tolerance below half an occurrence preserves the $O(\eta)$ reconstruction rate as $T\to\infty$. The threshold is sharp for the associated unknown positive-spectrum model with cumulative smoothing data: at error $1/2$ two spectra with the same local count and gap bounds can have identical observed data on all windows and separated joint gap laws.

### Integer ranks and transport

For a realized window, let $\mu_0=\sum_{j=1}^n\delta_{\gamma_j}$ be the actual ordered occurrence measure, with multiplicity. Let $\nu_0$ be the jitter-and-clipping count measure from the direct proof, of mass $n$, and put $H(t)=\nu_0([U,t])$. The crossing comparison with crossing mass $Q$ gives $\sup_I|H-F|\le Q$ including clipped endpoint atoms. Recall $\mathbb E Q\le C\eta$, $n\asymp T\log T$ and $W_1(\mu_0/n,\nu_0/n)\le r$.

Take the nonnegative monotone correction $G$ of the observed cumulative function as above, so $|G-F|\le\sigma$ and $|G-H|\le\sigma+Q$. Let $n_G$ be the nearest nonnegative integer to $G(V)$ with fixed ties. If $n_G\ge2$, reconstruct $n_G$ ordered ordinates by unnormalized ranks
$$
 \widehat\gamma_j=\inf\{t\in I:G(t)\ge j-1/2\},\qquad j=1,\ldots,n_G.
$$
Each threshold is positive and at most $G(V)$ by rounding. If $n_G<2$, use the unit-gap fallback. Apply the same weighted ordered-gap model and normalization threshold as in the direct proof. The first gap moment of every returned law is bounded by telescoping of the ordered points in the fixed enclosing scaled compact (or by the fallback), so its $W_1$ loss against the unit-mean target is uniformly bounded.

Put $b_0=1/2-\sigma>0$ and first consider the event $Q\le b_0/2$. Then $e=\sigma+Q\le1/2-b_0/2<1/2$, so $|G(V)-n|\le e$ and $n_G=n$. Define the unnormalized quantile functions $q_H(v)=\inf\{t\in I:H(t)\ge v\}$ and $q_0(v)=\gamma_j$ for $j-1<v<j$. For $p_j=j-1/2$, the uniform cumulative error yields
$$
 q_H(p_j-e)\le\widehat\gamma_j\le q_H(p_j+e).
$$
Indeed before $q_H(p_j-e)$ one has $H<p_j-e$ and hence $G<p_j$. At $q_H(p_j+e)$, right-continuity gives $H\ge p_j+e$ and hence $G\ge p_j$. Both bounding mass coordinates are strictly inside the $j$-th unit bin. If $\widehat\gamma_j\ge\gamma_j$, monotonicity implies $q_H(v)\ge\widehat\gamma_j$ for $p_j+e\le v<j$. If $\widehat\gamma_j\le\gamma_j$, use $j-1<v\le p_j-e$ instead. Integrating each inequality and summing gives
$$
 \sum_{j=1}^n|\widehat\gamma_j-\gamma_j|\le\frac{\int_0^n|q_H(v)-q_0(v)|\,dv}{1/2-e}=\frac{n W_1(\nu_0/n,\mu_0/n)}{1/2-e}\le\frac{2nr}{b_0}.
$$
This also covers repeated true or reconstructed ordinates. The scaled displacement $\sum_j|\widehat\gamma_j/T-\gamma_j/T|$ is at most $C\eta/b_0$. On correct count the weighted gap comparison of the direct proof bounds the loss by this displacement times a constant plus $CT^{-1/2}$, including the low-mass fallback. On the complement event $Q>b_0/2$, Markov gives probability at most $C\eta/b_0$. The bounded loss there and the constraint $\eta\ge T^{-1/2}$ give the claimed rate after combining with the uniform loss bound.

### Sharpness for unknown positive spectra

Fix a positive scaled compact $[h_0,h_1]$ with margins around all target and reconstruction windows. For $\rho_T(h)=1+\log(h/(2\pi))/\log T$ and $D_T=T\log T/(2\pi)$, let $\Phi_T(h)=D_T\int_{h_0}^h\rho_T(v)\,dv$. It is strictly increasing for large $T$. For $j=0,\ldots,N_T-1$, $N_T=\lfloor\Phi_T(h_1)\rfloor$, define two finite positive spectra by clock coordinates
$$
 a_j=j+1/4,\qquad b_j=j+1/4+\tfrac12\mathbf1_{j\text{ odd}},\qquad \gamma_j^{A}=T\Phi_T^{-1}(a_j),\quad \gamma_j^{B}=T\Phi_T^{-1}(b_j).
$$
Both are simple and have one point per whole clock cell. On subintervals of the enclosing compact their counts differ from $D_T\int\rho_T$ by $O(1)$, and their consecutive scaled $h$ gaps are $O(1/D_T)$. The clock gaps of the first spectrum are identically one, and those of the second alternate $3/2$ and $1/2$. On each target cell of size comparable to $\ell=T^{-1/2}$ there are $n_A\asymp D_T\ell$ starting occurrences. By the mean-value theorem the scaled gaps $D_T(h_{j+1}-h_j)$ are the clock gaps divided by the intermediate density $\rho_T$, which varies relatively by $O(\ell+1/D_T)$ within a cell including the final successor. The alternating gaps have proportions $1/2+O(1/n_A)$ and clock mean $1+O(1/n_A)$ there. After cell mean normalization and uniform $x$ weighting, the joint laws converge in $W_1$ to uniform $x$ times $\delta_1$ and uniform $x$ times $(\delta_{1/2}+\delta_{3/2})/2$, respectively. In particular the one-Lipschitz test $|s-1|$ separates them by a quantity tending to $1/2$.

Let $C_A,C_B$ be the right-continuous cumulative counts of the full finite spectra in ordinate coordinates. Interlacing $\gamma_j^A\le\gamma_j^B<\gamma_{j+1}^A$ gives $0\le C_A-C_B\le1$ everywhere. For any nonnegative probability smoothing density $K$, the smoothed full cumulative difference equals $(C_A-C_B)*K$ by Fubini and remains in $[0,1]$. Subtracting its value at the left endpoint $U$ gives $|F_A^U(t)-F_B^U(t)|\le1$ for every $U\le t$. The common readout $(F_A^U+F_B^U)/2$ is therefore within absolute error $1/2$ of both exact cumulative functions on every possible window. For any estimator using this observed information, the joint distribution of the inputs including the random window is identical in the two models. The triangle inequality then bounds its maximum expected $W_1$ loss below by half the distance of the target laws, which stays positive. For finite positive spectra with the same local count bounds and fixed enclosing compact, the upper argument uses the same crossing estimate: summing the expected endpoint-crossing probabilities $O(r/T)$ over $O(T\log T)$ occurrences gives $\mathbb E Q=O(\eta)$. Thus the half-occurrence threshold applies to this unknown-spectrum model as well as the upper rank guarantee for actual signed-zero smoothing, whose ordinates are real by RH.

## Precision-limited resolution {#ou-zeta-prime-precision-resolution}

For a fixed tolerated arithmetic cumulative error $0<\sigma<1/2$ and relative prime-weight error $0<\varepsilon_p<1$, define
$$
 R_T(\varepsilon_p,\sigma)=\inf\{m(K): K\ \text{admissible},\ \varepsilon_p M_T(K)\le\sigma\}.
$$
This is the best mean-displacement resolution under the specified linear readout error budget. In either perturbation model the exact leading tradeoff is
$$
 \lim_{\varepsilon_p\downarrow0}\log(1/\varepsilon_p)R_T(\varepsilon_p,\sigma)=\frac{c_*}{2},
$$
uniformly for $T\ge1$. To prove the upper bound, let $L=\log(1/\varepsilon_p)$ and choose a fixed smooth bandwidth-one kernel $K_0$ of moment $m_0\le c_*+\delta$. Scale it to moment $r=m_0/[2(L-d_0)]$ for sufficiently large $L$, with fixed $d_0>0$ chosen so that the earlier coefficient-sum estimate gives $\varepsilon_p M_T(K)\le C e^{-d_0}\le\sigma$. Thus $\limsup L R_T\le(c_*+\delta)/2$, and let $\delta\downarrow0$. For the lower bound, suppose along some sequence with $L\to\infty$ and $T\ge1$ one had $L R_T\le c_*/2-\delta$. By the definition of infimum there would be a feasible kernel with $m(K)\le r=(c_*/2-\delta/2)/L$ (take $0<\delta<c_*/2$). The uniform exponent theorem gives $r\log(1+M_T(K))\ge c_*/2-o(1)$. Feasibility instead gives $\log(1+M_T(K))\le\log(1+\sigma e^L)=L+O(1)$, a contradiction. This proves the limit. If a sequence of kernels has $Lm(K)\to c_*/2$ and meets the error budget, its exponent at $r=m(K)$ converges to $c_*/2$ by the same bounds, so its rescaled profile converges to $K_*$ by rigidity.

For the actual gap-law reconstruction, allocate fixed error budgets to the arithmetic and analytic terms whose sum is less than $1/2$. The fixed-shape upper construction bounds the arithmetic error on every cumulative interval, and the half-occurrence theorem applies. For $L/\log T\to\infty$, choosing $r=m_0/[2(L-d_0)]$ and $\eta=\max(T^{-1/2},r\log T)$ gives expected error $O_{K_0,\sigma}(T^{-1/2}+\log T/L)$. Thus exponential precision of linear prime data and integer-rank stability together give a consistent reconstruction with the stated rate. The sharp resolution limit refers to the positive bandlimited cumulative readout contract.

### Relation to established results

The compact-bandwidth use of Guinand–Weil and the exponential absolute prime-sum estimate are classical ingredients, as in Goldston–Gonek, Lemmas 1–2 and equations (14)–(15), and Carneiro–Chandee–Milinovich, Lemmas 5–6 and equation (15). The cutoff and the ordered-gap reconstruction here use that machinery with positive smoothing, random windows and quantile transport. [Goldston–Gonek](https://arxiv.org/abs/math/0511092v1) · [Carneiro–Chandee–Milinovich](https://doi.org/10.1007/s00208-012-0876-z).

Büthe's completeness method uses positivity to certify a supplied list of zeros when the residual is less than a specified fraction of one zero (Theorem 3.2 and the finite zeta certificate in Theorem 4.3). The rank theorem here addresses position and gap-law recovery from uniformly perturbed cumulative data, including the two-spectrum threshold. [Büthe](https://doi.org/10.1090/S0025-5718-2015-02922-6).

The bandwidth-halving factorization also follows from Carneiro–Littmann, Lemma 14, with the Hermite–Biehler function $E(z)=e^{-iz/2}$ and the corresponding Paley–Wiener space. The Cauchy interval spectrum and its simplicity are treated by Kulczycki–Kwaśnicki–Małecki–Stós, Theorem 6 and equation (11.1). The arithmetic exponent theorem uses these spectral structures through the prime-band lower bound and compactness, and the profile and precision-resolution conclusions follow from the stated variational argument. [Carneiro–Littmann](https://arxiv.org/abs/1406.5456v1) · [Kulczycki–Kwaśnicki–Małecki–Stós](https://arxiv.org/abs/0906.3113v2).

## The sharp logarithmic correction {#ou-zeta-prime-subleading-precision}

In either arithmetic perturbation model above, put $I_T(r)=\inf_{K\text{ admissible},\,m(K)\le r}M_T(K)$. There are positive constants $c,C,r_0$, independent of $T\ge1$ and of the bandwidth of the competing kernels, for which
$$
 c r^3 e^{c_*/(2r)}\le I_T(r)\le C r^3 e^{c_*/(2r)},\qquad 0<r<r_0.
$$
In particular $\log I_T(r)=c_*/(2r)-3\log(1/r)+O(1)$. The upper order is attained by strictly positive Schwartz kernels. Moreover, for any fixed $C_0$, if $X$ has an admissible density $K$ with $m(K)\le r$ and $M_T(K)\le C_0r^3e^{c_*/(2r)}$, then
$$
 W_1(\mathcal L(c_*X/r),K_*\,dx)\le C_{C_0}\sqrt r.
$$
For fixed $0<\sigma<1/2$, the inverse resolution consequently satisfies, uniformly for $T\ge1$ and $L=\log(1/\varepsilon_p)\to\infty$,
$$
 R_T(\varepsilon_p,\sigma)=\frac{c_*}{2(L+3\log L+O(1))}.
$$
The power three comes from a quadratic Fourier edge of the Cauchy ground state together with the inverse logarithmic prime weight. To establish its optimality over unrestricted bandwidth, we control the integrated Fourier tail and repair positivity at a proposed cutoff.

### Arithmetic sampling of the Fourier tail

Write $F=\widehat K$, and for sufficiently large $a$ put $S_a=\sum_{\log p\ge a}p^{-1/2}|F(\log p)|$. In the shared-prime model, define the real trigonometric polynomial
$$
 H_p(\theta)=\sum_{k\ge1}p^{-k/2}F(k\log p)\sin(k\theta)/k.
$$
For independent uniform phases $\theta,\phi$ on $[0,2\pi]$, orthogonality gives $\mathbb E[(H_p(\theta)-H_p(\phi))\sin\theta]=p^{-1/2}F(\log p)/2$. Thus the mean absolute difference is at least $p^{-1/2}|F(\log p)|/2$. At endpoints $U\in TJ_0,t\in TJ_1$, the norm over shared errors is $\pi^{-1}\sum_p|H_p(t\log p)-H_p(U\log p)|$. Each phase interval contains a fixed fraction of complete periods for $\log p\ge a$ sufficiently large, uniformly in $T\ge1$. Averaging the nonnegative difference over those periods and summing gives $M_T(K)\ge cS_a$. Independent prime-power perturbations include the shared ones, so the same lower bound holds for both.

Let $\vartheta(x)=\sum_{p\le x}\log p$ and $q(u)=e^{-u}\vartheta(e^u)-1$. The quantitative prime number theorem gives $q(u)=O(e^{-\gamma\sqrt u})$ for some $\gamma>0$ (the RH error also suffices). For $d\mu=\sum_p(\log p)/p\,\delta_{\log p}$ one has $d\mu-du=dq+q\,du$. The function $h=|F|$ is compactly supported, bounded by one and Lipschitz with constant at most $r$. Integration by parts on $[a,\infty)$ thus bounds $|\int h\,d\mu-\int h\,du|$ there by
$$
 C\big(e^{-\gamma\sqrt a}+(1+r)\int_a^\infty e^{-\gamma\sqrt u}\,du\big)\le C e^{-\kappa\sqrt a}
$$
for $r\le1$ and a possibly smaller $\kappa>0$. Endpoint atoms obey the same bound. Since $u e^{-u/2}$ decreases for $u\ge3$, $\int_a^\infty |F(u)|\,du\le a e^{-a/2}S_a+Ce^{-\kappa\sqrt a}$. The density $p_a(y)=K(y/a)/a$ of $aX$ has moment at most $ar$ and Fourier transform $F(as)$. Hence
$$
 D_a=\int_{|s|>1}|F(as)|\,ds\le C e^{-a/2}M_T(K)+Ce^{-\kappa'\sqrt a}.
$$
All bounds are independent of the upper frequency support.

### A positivity repair at a proposed bandwidth

For every even bandlimited nonnegative probability density $p$ with $m(p)\le M_0$, write $f=\widehat p$ and $D=\int_{|s|>1}|f(s)|\,ds$. We prove $c_*\le m(p)+C_{M_0} D^{1/3}$. Choose an even smooth nonnegative bump $\zeta$ supported on $[-1/2,1/2]$, with integral one. Its inverse angular transform without the $2\pi$ factor is $\psi(x)=\int\zeta(s)e^{isx}\,ds$. Put $w=\psi^2$. It is even, Schwartz, $0\le w\le1$, $w(0)=1$, $1-w(x)\le C|x|$, and $\widehat w/(2\pi)=\phi$ is a smooth probability density supported in $[-1,1]$. For $0<\epsilon$ small, $p_{\epsilon}=pw(\epsilon\cdot)$ has mass $Z_{\epsilon}\ge1-C\epsilon M_0$, moment at most $m(p)$, and Fourier transform $f_{\epsilon}=f*\phi_{\epsilon}$, where $\phi_{\epsilon}(s)=\epsilon^{-1}\phi(s/\epsilon)$.

Choose a smooth even cutoff $\chi_{\epsilon}=1$ on $[-1-\epsilon,1+\epsilon]$, supported on $[-1-2\epsilon,1+2\epsilon]$, with derivatives of order $j$ bounded by $C_j \epsilon^{-j}$. Define $R_{\epsilon}=(1-\chi_{\epsilon})f_{\epsilon}$ and $E_{\epsilon}(x)=(2\pi)^{-1}\int R_{\epsilon}(s)e^{isx}\,ds$. Since the convolution of the part of $f$ supported on $[-1,1]$ with $\phi_{\epsilon}$ is killed by $1-\chi_{\epsilon}$, Young's inequality and the product rule give $\|R_{\epsilon}^{(j)}\|_1\le C_j D \epsilon^{-j}$ for $j=0,4$. By integration by parts,
$$
 |E_{\epsilon}(x)|\le\frac{CD}{1+(\epsilon x)^4},\qquad \int|x||E_{\epsilon}(x)|\,dx\le CD/\epsilon^2,
$$
and $\int E_{\epsilon}=0$ since $R_{\epsilon}(0)=0$. The function $p_{\epsilon}-E_{\epsilon}$ has support of its Fourier transform inside $[-1-2\epsilon,1+2\epsilon]$.

Let $B(x)=\operatorname{sinc}^4 x+\operatorname{sinc}^4(x+\pi/2)+\operatorname{sinc}^4(x-\pi/2)$ with $\operatorname{sinc} x=\sin x/x$ continuously extended. Its even nonnegative envelope satisfies $B(x)\ge b/(1+x^4)$ for some $b>0$ since the sine and cosine numerators have no common zero and their denominators are comparable at infinity. It has finite first absolute moment and bandwidth four. For a fixed sufficiently large $b_1$, $Q=p_{\epsilon}-E_{\epsilon}+b_1 D B(\epsilon\cdot)$ is nonnegative, has bandwidth at most $1+2\epsilon$ for small $\epsilon$, and mass $N=Z_{\epsilon}+b_1D \epsilon^{-1}\int B\ge1-C\epsilon M_0$. Its moment is at most $m(p)+CD/\epsilon^2$. Normalize $Q$ by $N$ and dilate its random variable by $1+2\epsilon$ to obtain bandwidth one. The defining moment minimum gives
$$
 c_*\le(1+2\epsilon)\frac{m(p)+CD/\epsilon^2}{1-C\epsilon M_0}\le m(p)+C(\epsilon+D/\epsilon^2).
$$
For positive small $D$ choose $\epsilon=D^{1/3}$. At $D=0$ the original density already has bandwidth one, and for $D$ bounded away from zero the inequality follows by increasing the constant. This proves the repair estimate. Apply it to $p_a$ at $a=c_*/r-1$, so $m(p_a)\le c_*-r$ and $D_a\ge c r^3$. The arithmetic tail bound has residual $e^{-\kappa'\sqrt a}=o(r^3)$ and gives $M_T(K)\ge c r^3e^{c_*/(2r)}$ for every competitor.

### The Cauchy edge and the matching smooth kernels

To bound the nonnegative ground state $g_*$ on $I=[-1/2,1/2]$, use domination of the killed Cauchy semigroup on $I$ by the free Poisson semigroup with kernel $t/[\pi(t^2+x^2)]$. The eigenfunction identity $g_*=e^{tc_*}P_t^I g_*$ and Cauchy–Schwarz for any $t>0$ give $\|g_*\|_\infty\le e^{tc_*}\|t/[\pi(t^2+x^2)]\|_2$. The interval torsion function $\tau(s)=\sqrt{(1/4-s^2)_+}$ satisfies $|D|\tau=1$ on $I$. Comparison with $c_*\|g_*\|_\infty\tau$ by the weak maximum principle (test the difference with its negative part) yields $g_*(s)\le C\sqrt{\operatorname{dist}(s,\partial I)}$. These semigroup and torsion formulas appear in the Cauchy spectral and fractional Dirichlet literature. [Kulczycki et al., §2](https://arxiv.org/abs/0906.3113v2) · [Ros-Oton and Serra, Eq. (1.4)](https://arxiv.org/abs/1207.5985v1).

The transform $F_*=\widehat K_*$ is the autocorrelation of $g_*$. At $s=1-h$, $0\le h\le1$, the autocorrelation $\int_0^h g_*(-1/2+v)g_*(1/2-h+v)\,dv$ is bounded by $C\int_0^h\sqrt{v(h-v)}\,dv=Ch^2$. Thus $0\le F_*(s)\le C(1-|s|)_+^2$ on the real line. With the window above, take $K_{\epsilon}=K_*w(\epsilon\cdot)/Z_{\epsilon}$ with normalization $Z_{\epsilon}\ge1-C\epsilon$. Bounded derivatives of $K_*$ make this a Schwartz density, of moment $\mu_{\epsilon}\le c_*+C\epsilon$ and bandwidth at most $B_{\epsilon}=1+\epsilon$. Convolution with $\phi_{\epsilon}$ gives $|\widehat K_{\epsilon}(s)|\le C(B_{\epsilon}-|s|)_+^2$. Strict positivity can be achieved by replacing $K_{\epsilon}$ with $(K_{\epsilon}(x)+\epsilon K_{\epsilon}(x-b_{\epsilon})+\epsilon K_{\epsilon}(x+b_{\epsilon}))/(1+2\epsilon)$, choosing $b_{\epsilon}\in[1,2]$ outside the countable set of differences of real zeros of the nonzero entire density. The added moment is at most $4\epsilon$ and the Fourier multiplier has absolute value at most one. Keep the notation $K_{\epsilon},\mu_{\epsilon}$ for this positive density and its moment. By cutoff normalization, $B_{\epsilon}\mu_{\epsilon}\ge c_*$.

Set $\epsilon=r$ and dilate the density by $\mu_r/r$ in its argument so the moment equals $r$. Call the resulting kernel $K^{(r)}$. It has bandwidth at most $A_r=B_r\mu_r/r$ with $c_*/r\le A_r\le c_*/r+C$ and transform bounded by $Cr^2(A_r-|u|)_+^2$. For $\log n>A_r/2$, partition the prime powers into unit logarithmic bins $A_r-j-1\le\log n\le A_r-j$. The Chebyshev estimate for $\sum_{n\le x}\Lambda(n)$ gives a contribution to the absolute coefficient sum bounded by $Cr^2e^{A_r/2}A_r^{-1}\sum_{j\ge0}(j+1)^2e^{-j/2}$. The lower frequencies contribute $O(e^{A_r/4})$. Thus $M_T(K^{(r)})\le Cr^3e^{c_*/(2r)}$ for either model.

### Exact edge of the canonical profile

The boundary quotient theorem of Ros-Oton and Serra gives $g_*/\sqrt d\in C^\alpha(\overline I)$ for some $0<\alpha<1/2$, where $d(s)=\operatorname{dist}(s,\partial I)$. Its hypotheses hold by the boundedness above and the equation $|D|g_*=c_*g_*$ with zero exterior data. Evenness gives a common nonnegative endpoint trace $b$. In the fractional Pohozaev identity take dimension one, exponent $1/2$ and nonlinearity $f(z)=c_*z$. The energy term multiplied by $2s-n$ vanishes, and each endpoint contributes $x\nu=1/2$ to the boundary integral. Since $\|g_*\|_2=1$ and $\Gamma(3/2)^2=\pi/4$, the identity is $c_*=(\pi/4)b^2$. Thus
$$
 g_*(1/2-d)=2\sqrt{c_*/\pi}\sqrt d+O(d^{1/2+\alpha}),\qquad F_*(1-h)=\frac{c_*}{2}h^2+O(h^{2+\alpha}).
$$
The second equation follows by substituting the two endpoint expansions into the overlap integral above, since $\int_0^h\sqrt{v(h-v)}\,dv=\pi h^2/8$. [Ros-Oton and Serra, Theorem 1.2](https://arxiv.org/abs/1207.5985v1) · [Pohozaev identity, Theorem 1.1](https://arxiv.org/abs/1207.5986v2).

For the canonical dilation with transform $F_*(u/A)$ its prime-only amplitude before the endpoint sine differences is
$$
 \sum_{p\le e^A}p^{-1/2}F_*(\log p/A)=8c_* e^{A/2}A^{-3}(1+O(A^{-\alpha})).
$$
Indeed the part with $u=\log p<A/2$ is $O(e^{A/4})$. On $[A/2,A]$ write the sum as the integral of $e^{u/2}F_*(u/A)/u$ against $d\mu$ above. The test's absolute value and Lipschitz bound are $O(e^{A/2})$, since $F_*$ has Lipschitz constant $c_*$. Using $d\mu-du=dq+q\,du$ and integration by parts, the discrepancy is $O((1+A)e^{A/2}e^{-\kappa\sqrt A})$ for some $\kappa>0$. The main integral, with $v=A-u$, has leading coefficient $(c_*/2)\int_0^\infty v^2e^{-v/2}\,dv=8c_*$ after taking out $e^{A/2}A^{-3}$. The edge remainder contributes a relative $O(A^{-\alpha})$, while replacing $1/(A-v)$ by $1/A$ on $0\le v\le A/2$ contributes a relative $O(1/A)$ by exponential integrability. Extending the integral to infinity has exponentially small error. This coefficient describes the canonical prime amplitude. The variational theorem above determines the uniform logarithmic order of the full arithmetic functional.

### Stability and inverse precision

For a kernel with $M_T(K)\le C_0 r^3e^{c_*/(2r)}$ and $m(K)\le r$, the tail bound at $a=c_*/r-1$ gives $D_a=O(r^3)$. Repair $p_a$ with $\epsilon=r$. Then $N=1+O(r)$ and $\int|x||Q-p_aw(r\cdot)|\,dx=O(r)$. The moment minimum for the normalized dilated repair gives $m(Q)\ge N c_* /(1+2r)=c_*-O(r)$, whereas $m(p_a)\le c_*-r$. Subtracting the moment contribution of the repair terms shows $\int|x|p_a(x)(1-w(rx))\,dx=O(r)$. Normalization therefore yields $W_1(p_a\,dx,Q\,dx/N)=O(r)$ by the weighted density difference bound from the rigidity proof. Dilation to bandwidth one costs $O(r)$ in $W_1$ and leaves a moment in $[c_*,c_*+O(r)]$. The rigidity estimate gives distance $O(\sqrt r)$ from $K_*\,dx$, and replacing $aX$ by $c_*X/r$ costs at most $r$. This proves the stated quantitative stability.

For the inverse, set $x=c_*/(2r)$ so $r^3e^{c_*/(2r)}=(c_*/2)^3e^x/x^3$. For all large $x$ this expression strictly increases in $x$. At $x=L+3\log L\pm C_1$ the ratio $e^{x-L}/x^3$ tends to $e^{\pm C_1}$. A sufficiently large fixed $C_1$ gives feasibility at the minus sign by the explicit upper construction and impossibility at the plus sign, including every smaller $r$, by the lower bound. This gives the claimed uniform inverse formula. All three conclusions use the original unrestricted admissible class. The order also admits arbitrarily large actual bandwidth. Mix the upper kernel with mass $e^{-B}$ of a fixed smooth positive kernel dilated to actual bandwidth $B$ much larger than $1/r$. Its moment is $O(1/B)$ and its upper coefficient bound is $O(e^{B/2})$, so the mixture retains the same precision order while its Fourier support reaches $B$.

## Sharp profile stability and direct optimal-resolution reconstruction {#ou-zeta-sharp-prime-profile-stability}

The $O(\sqrt r)$ stability rate at the sharp arithmetic order is attained. For each fixed $\kappa>0$ there are strictly positive admissible kernels $K_r$ with $m(K_r)=r$, $\sup_{T\ge1}M_T(K_r)\le C_\kappa r^3e^{c_*/(2r)}$ in either model, and a constant $d>0$ for which
$$
 W_1(\mathcal L(c_*X_r/r),K_*\,dx)=d\sqrt r+O(r),\qquad X_r\sim K_r\,dx.
$$
The original smooth upper witnesses have rescaled distance $O(r)$. Both families provide the uniform endpoint-crossing estimates needed for actual gap-law reconstruction.

### A first-order profile perturbation

Choose a real even $h\in C_c^\infty((-1/2,1/2))$ of norm one orthogonal to $g_*$. Put $g_t=(g_*+th)/\sqrt{1+t^2}$, $f_h=\mathcal F^{-1}h$, and $k_t=|\mathcal F^{-1}g_t|^2$. The eigenfunction equation gives $m(k_t)=c_*+(E(h)-c_*)t^2/(1+t^2)$, with $E(h)>c_*$ by the gap. The signed first variation $H=2f_*f_h$ is real, even and Schwartz, with integral zero and $\int |x|H(x)\,dx=0$. It is nonzero because $f_*,f_h$ are nonzero real entire functions. Thus its Kantorovich–Rubinstein norm $D_h=\sup_{\operatorname{Lip}(\varphi)\le1,\,\varphi(0)=0}|\int\varphi H|$ is finite and positive (a compact Lipschitz test detects a nonzero sign interval). Expanding the density and using finite first moments gives $\int|x||k_t-K_*-tH|\,dx=O(t^2)$, and hence $W_1(k_t\,dx,K_*\,dx)=|t|D_h+O(t^2)$.

Use $t=\kappa\sqrt r$ and the window $w$ above. Write $S_r=k_tw(r\cdot)/Z_r$ with $Z_r\ge1-Cr$, and $\mu_r^0=m(S_r)$. Its bandwidth is at most $1+r$, so $\mu_r^0\ge c_* /(1+r)$ and $\mu_r^0\le m(k_t)/Z_r=c_*+O(r)$. In particular
$$
 \int|x|k_t(x)(1-w(rx))\,dx=m(k_t)-Z_r\mu_r^0=O(r).
$$
Weighted density comparison gives $W_1(S_r\,dx,k_t\,dx)=O(r)$. Apply the previous symmetric shift mixture of mass weights $1,r,r$ with $b_r\in[1,2]$ to obtain a strictly positive even Schwartz density $P_r$. The shift coupling costs at most $4r$, and its moment $\mu_r=c_*+O(r)$ satisfies $(1+r)\mu_r\ge c_*$. Dilate by $q_r=\mu_r/r$ in the argument to get $K_r(x)=q_rP_r(q_rx)$. The rescaling by $c_*/\mu_r$ of the law of $P_r$ costs $|c_* -\mu_r|=O(r)$ in $W_1$. This gives the stated distance with $d=\kappa D_h$; at $\kappa=0$ it gives $O(r)$.

The factor $g_t$ has uniform bound $C\sqrt{\operatorname{dist}(s,\partial I)}$ on $I$, since $h$ has compact interior support. The autocorrelation is therefore bounded in absolute value by $C(1-|s|)_+^2$. The positive-window convolution and shift multiplier preserve the edge estimate as above. Thus the physical cutoff $A_r=(1+r)\mu_r/r=c_*/r+O(1)$ has $|\widehat K_r(u)|\le Cr^2(A_r-|u|)_+^2$. The same Chebyshev bin sum bounds the absolute coefficient norm $\mathfrak M(K_r)=\frac2\pi\sum_{n\ge2}\Lambda(n)n^{-1/2}|\widehat K_r(\log n)|/\log n$ by $Cr^3e^{c_*/(2r)}$, uniformly over all real pairs of cumulative endpoints. The sharpness assertion applies with a sufficiently large fixed amplification constant depending on $h,\kappa$.

### Uniform tails and the rank estimator

For the unperturbed $K_*$, the preceding window moment estimate at $t=0$ holds with any small window parameter $\epsilon$ in place of $r$. Since $w(z)\le1/2$ for $|z|\ge a_0$ with fixed large $a_0$, choose $\epsilon=a_0/R$ to obtain $\int_{|x|>R}|x|K_*(x)\,dx\le C/R$ and $\mathbb P_{K_*}(|x|>R)\le C/R^2$ for $R\ge1$. The raw perturbed densities $k_t\le2K_*+2t_0^2|f_h|^2$ obey the same tail uniformly for $|t|\le t_0$. In each shifted component of the final law, the physical displacement is $(Y+b)/q_r$ for $Y$ of density $S_r$ and $|b|\le2$. For $q_r R\ge4$, the event $|Y+b|>q_r R$ requires $|Y|>q_r R/2$. On that event $w(rY)\le C_N(1+R)^{-N}$, since $rq_r=\mu_r$ is bounded above and below. The raw tail bound and normalization imply, for all $R>0$ and fixed $N\ge1$ (enlarging the constant for $q_r R<4$),
$$
 \mathbb P(|X_r|>R)\le C_N\min\{1,(r/R)^2\}(1+R)^{-N}.
$$
This holds for both families. The exact trace of $g_*$ implies $\int x^2K_*(x)\,dx=\infty$. Otherwise Plancherel gives $g_*\in H^1(\mathbb R)$ and its zero extension would satisfy $|g_*(1/2-d)|\le\sqrt d(\int_{1/2-d}^{1/2}|g_*'|^2)^{1/2}=o(\sqrt d)$. Consequently a common cubic tail bound $C\min(1,(r/R)^3)$ at all scaled displacements would contradict bounded second moments of the weak rescaled limit.

With classical RH as input, use the same random windows and cell-normalized target as in the half-occurrence theorem. For the $O(T\log T)$ signed occurrences with $|\gamma|\le C_1T$, averaging a fixed displacement over an endpoint window gives crossing probability at most $Cr/T$. For remote occurrences a crossing requires $|X_r|\ge |\gamma|/2$ for large fixed $C_1$. The global zero count and dyadic shells give $\sum_{|\gamma|>C_1T}|\gamma|^{-q}\le C_q T^{1-q}\log T$ for $q>1$. The tails above bound the entire remote mass by $C_N r^2T^{-N-1}\log T$. Thus $\mathbb E Q\le Cr\log T$. The jitter coupling costs at most $r$, and the half-occurrence rank proof then gives, for each uniformly accurate measurable cumulative observation with $0\le\sigma<1/2$,
$$
 \mathbb E W_1(\widehat\mu_T,\mu_T^*)\le C\min\left(1,\frac{T^{-1/2}+r\log T}{1-2\sigma}\right).
$$
On $Q\le(1/2-\sigma)/2$ the total scaled rank displacement is at most $Cr\log T/(1/2-\sigma)$, while the weighted gap comparison adds $O(T^{-1/2})$. The complement has probability at most $Cr\log T/(1/2-\sigma)$, with bounded fallback loss.

Choose fixed arithmetic and analytic budgets $\sigma_{\rm ar}>0$, $\sigma_{\rm an}\ge0$ whose sum $\sigma<1/2$, and put $L=\log(1/\varepsilon_p)$. For a sufficiently large fixed $d_0$ take $r_L=c_*/[2(L+3\log L-d_0)]$. The global coefficient bound gives $\varepsilon_p\mathfrak M(K_{r_L})\le C(c_*/2)^3 e^{-d_0}[L/(L+3\log L-d_0)]^3\le\sigma_{\rm ar}$. Hence this resolution is attained directly for the cumulative ranks at logarithmic input cutoff $A_{r_L}=2L+6\log L+O(1)$. The preceding expected risk tends to zero when $T\to\infty$ and $L/\log T\to\infty$ with fixed $\sigma$.

## Strict improvement of the canonical precision prefactor {#ou-zeta-prime-prefactor-gap}

Write $c=c_*$, $S(r)=r^3e^{c/(2r)}$, and $I_T^{\rm ind},I_T^{\rm sh}$ for the two perturbation models. The canonical dilation is $K_A(x)=AK_*(Ax)$, $A=c/r$, and its norm is defined by the finite arithmetic coefficient sum. For a nonnegative integrable weight $w_0$ on the positive half-line define
$$
 \mathcal V_T(w_0)=\sup_{U\in TJ_0,\,t\in TJ_1,\,\alpha,\beta\in\mathbb R/(2\pi\mathbb Z)}\int_0^\infty w_0(v)|\sin(\alpha-tv)-\sin(\beta-Uv)|\,dv.
$$
Put $\rho(v)=v^2e^{-v/2}/16$ for $v\ge0$ and $H_T=\mathcal V_T(\rho)$. For either model $m$, the canonical dilation satisfies for each fixed $T\ge1$
$$
 \lim_{r\downarrow0}\frac{M_T^m(K_{c/r})}{S(r)}=C_T^{\rm can}=\frac{8H_T}{\pi c^2}.
$$
The supremum over $T\ge1$ of the canonical norm divided by $S(r)$ tends to $16/(\pi c^2)$. There are admissible kernels of the same moment that improve its leading coefficient. In fact
$$
 \limsup_{r\downarrow0}\frac{I_T^m(r)}{S(r)}\le \frac{499}{500}C_T^{\rm can},\qquad \limsup_{r\downarrow0}\frac{\sup_{T\ge1}I_T^m(r)}{S(r)}\le\frac{499}{500}\frac{16}{\pi c^2}.
$$
The first upper bound has a remainder uniform on each fixed compact $T$ interval. In addition $0\le I_T^{\rm ind}(r)-I_T^{\rm sh}(r)\le C\log(1/r)$ uniformly in $T\ge1$ for small $r$. Thus the normalized infima have the same lower and upper limits in the two models.

### Boundary variation and its limiting norm

Choose real $\eta\in H^{1/2}(\mathbb R)$ supported in $[0,L_0]$ for finite $L_0$, with $0\le\eta(y)\le k\sqrt y$ for $y\ge0$ and $k<1$. Write $\psi_\eta(y)=\sqrt y-\eta(y)$ on $y\ge0$, $J_\eta(v)=\int_0^v\psi_\eta(y)\psi_\eta(v-y)\,dy$, and recall $b=2\sqrt{c/\pi}$. With $\epsilon=r/c$, subtract from $g_*$ the two boundary terms
$$
 h_\epsilon(s)=b\sqrt\epsilon\left[\eta((s+1/2)/\epsilon)+\eta((1/2-s)/\epsilon)\right],\qquad G_\epsilon=(g_*-h_\epsilon)/\|g_*-h_\epsilon\|_2.
$$
For small $\epsilon$ the supports are disjoint, and the boundary quotient ensures $0\le g_*-h_\epsilon\le g_*$. We have $N_\epsilon=\|g_*-h_\epsilon\|_2^2=1+O(\epsilon^2)$ since the squared norm of each bump and its inner product with $g_*$ are $O(\epsilon^2)$. Scaling the form $E$ gives energy $b^2\epsilon E(\eta)$ for each bump. The cross term between the bumps is $O(\epsilon^3)$ by the form integral, as their separation tends to one and their $L^1$ norms are $O(\epsilon^{3/2})$. The weak eigenfunction equation gives
$$
 \mu_\epsilon=E(G_\epsilon)=c+\frac{E(h_\epsilon)-c\|h_\epsilon\|_2^2}{N_\epsilon}=c+2b^2\epsilon E(\eta)+o(\epsilon).
$$
The density $P_\epsilon=|\mathcal F^{-1}G_\epsilon|^2$ has moment $\mu_\epsilon$. Its moment-$r$ dilation has frequency cutoff $q_\epsilon=\mu_\epsilon/r=A+8 E(\eta)/\pi+o(1)$. Call it $K_r^\eta$. In the overlap integral for the transform of $P_\epsilon$, use the boundary expansion of $g_*$ and $v$ in compact positive intervals. The uniform boundary quotient estimate gives $\epsilon^{-2}\widehat P_\epsilon(1-\epsilon v)\to b^2J_\eta(v)$ locally uniformly, by dominated convergence with the factors bounded by $C\sqrt y$ and $C\sqrt{v-y}$. Also $0\le\widehat P_\epsilon(s)\le C(1-|s|)_+^2$ on the real line. The overlap function $J_\eta$ is continuous because on any compact $v$ interval it is the convolution of square-integrable compactly truncated factors. Since $q_\epsilon\epsilon\to1$, we obtain $A^2\widehat K_r^\eta(q_\epsilon-v)\to b^2J_\eta(v)$ with the same local uniformity.

The primes-only norm is the supremum of the sum of absolute sine differences against $p^{-1/2}\widehat K_r^\eta(\log p)/\pi$. For $u=\log p<q_\epsilon/2$ its contribution is $O(e^{q_\epsilon/4})$. On the remaining interval integrate the test $e^{u/2}\widehat K_r^\eta(u)|\sin(tu)-\sin(Uu)|/u$ against $d\mu$ from the Fourier-tail proof. For fixed $T$, the test and its Lipschitz constant are $O_T(e^{q_\epsilon/2})$, using the moment bound and $U,t=O(T)$. Integration against $d\mu-du=dq+q\,du$ gives error $o(e^{A/2}A^{-3})$, uniformly over endpoints and over compact $T$ intervals. Changing variables $v=q_\epsilon-u$, the quadratic bound supplies the integrable envelope $C v^2e^{-v/2}$ after extracting $e^{q_\epsilon/2}A^{-3}$. Dominated convergence then gives the integral with weight $e^{-v/2}J_\eta(v)$ and phases $tq_\epsilon,Uq_\epsilon$ modulo $2\pi$. Each endpoint can move within its window by at most $2\pi/q_\epsilon$ to realize any prescribed phase. The slope change in the integral costs $O(1/q_\epsilon)$ by the finite first moment of the weight. The higher prime-power amplitude is $O(\log(2+q_\epsilon))$, uniformly in $T$, since the square terms are bounded by the reciprocal-prime sum and all higher powers have a bounded total. Hence in both models
$$
 \lim_{r\downarrow0}\frac{M_T^m(K_r^\eta)}{S(r)}=\frac4{\pi^2c^2}\exp(4 E(\eta)/\pi)\mathcal V_T(e^{-v/2}J_\eta(v)).
$$
At each fixed $r$, window multiplication with shrinking Fourier width, normalization and dilation to restore moment $r$ approximate this density by admissible Schwartz kernels. Bounded derivatives of the original density and dominated convergence justify this step. The approximating bandwidths tend to $q_\epsilon$, so the finite coefficient vectors converge on a common set of prime powers and the norm difference tends to zero uniformly in $T$. The infimum of the displayed limiting coefficients over such $\eta$ is therefore an upper bound for the unrestricted normalized limsup.

For $\eta=0$, the overlap equals $\pi v^2/8$. Its weighted integral is $2\pi$, giving the stated canonical coefficient. The canonical supremum over $T$ uses the upper bound twice the prime amplitude divided by $\pi$. It is asymptotically attainable as a supremum over $T$ by rational independence of the finitely many $\log p$. The continuous torus flow is dense by the character criterion, and returns to any open phase box are relatively dense by compactness. Both endpoint intervals become arbitrarily long as $T$ grows, so they admit phases arbitrarily close to the simultaneous sine values $+1,-1$ on all supported primes. The higher powers contribute at most $O(\log A)$. The exact canonical prime amplitude above gives the asserted limit for the supremum.

### An explicit improvement

Take $Q(y)=\sqrt{y_+}(1-y/24)_+$ and $\eta=\theta Q$ with $\theta=1/100$. To bound its energy, use $Q_1(x)=\sqrt{x}(1-x)$ on $[0,1]$ and zero elsewhere. The exterior contribution to $E(Q_1)$ is $\pi^{-1}\int_0^1 Q_1(x)^2(1/x+1/(1-x))\,dx=1/(2\pi)$. In the interior double integral put $x=s^2,y=t^2$. Its integrand with Jacobian is $4st(1-s^2-st-t^2)^2/(s+t)^2\le4$ on $[0,1]^2$. Thus $E(Q_1)\le5/(2\pi)$ and $E(Q)=24E(Q_1)\le60/\pi$ by scaling.

Set $w_0(v)=(\pi/8)v^2e^{-v/2}$ and $w_\theta(v)=e^{-v/2}J_\eta(v)$. Globally $w_\theta\le w_0$, and on $v\le12$ we have $w_\theta\le(1-\theta/2)^2 w_0$. The tail fraction of $w_0$ past 12 is $\tau=25e^{-6}<1/8$. The mean absolute difference of two independent uniform sines is $8/\pi^2$, by the product identity $\sin x-\sin y=2\cos((x+y)/2)\sin((x-y)/2)$ and Haar averaging. Hence $\mathcal V_T(w_0)\ge (8/\pi^2)\int w_0$. Writing $s_\theta=1-(1-\theta/2)^2$, the pointwise comparison gives
$$
 \frac{\mathcal V_T(w_\theta)}{\mathcal V_T(w_0)}\le1-s_\theta(1-\pi^2\tau/4)\le1-\theta/2.
$$
The last step uses $s_\theta\ge3\theta/4$, $\pi^2<10$ and $\tau<1/8$. The exponential penalty is at most $\exp(240\theta^2/\pi^2)<\exp(1/375)$. Therefore the limiting norm ratio is at most $(199/200)(375/374)=1-7/2992<499/500$. This establishes the strict improvement. For the supremum over all heights use the same candidate and twice the prime amplitude instead of the sine-difference norm. The nonoscillatory integral limit follows from the same PNT estimate and $\int w_\theta/\int w_0\le1-s_\theta(1-\tau)\le1-\theta/2$. This gives the stated worst-height bound uniformly. The unrestricted fixed-height limit is identified below by a boundary variational problem.

### Equality of normalized limits in the two error models

For any competitor $K$, let $R(K)=\sum_{p,k\ge2}p^{-k/2}|F(k\log p)|/k$, where the sum is over primes and integers $k\ge2$. The pointwise triangle inequality and comparison with the primes-only norm give $0\le M_T^{\rm ind}(K)-M_T^{\rm sh}(K)\le4R(K)/\pi$. The powers $k\ge3$ have bounded amplitude, and squares with $\log p<a/2$ contribute $O(\log a)$. For the remaining squares integrate $H(u)=|F(2u)|/u$ against $d\mu$ on $[a/2,\infty)$. The bounds $H\le1/u$ and $|H'|\le2r/u+1/u^2$ and the PNT discrepancy estimate give
$$
 \sum_{\log p\ge a/2}\frac{|F(2\log p)|}{p}\le\int_a^\infty |F(v)|/v\,dv+Ce^{-\kappa\sqrt a}\le D_a/2+Ce^{-\kappa\sqrt a}.
$$
The earlier shared-prime harmonic estimate gives $D_a\le Ce^{-a/2}M_T^{\rm sh}(K)+Ce^{-\kappa'\sqrt a}$. Taking an infimizing sequence for $I_T^{\rm sh}(r)$ yields $I_T^{\rm ind}(r)\le(1+Ce^{-a/2})I_T^{\rm sh}(r)+C\log a$. Set $a=c/r-1$ and use the uniform sharp upper bound $I_T^{\rm sh}(r)\le CS(r)$. The added multiplicative term is $O(r^3)$, which proves the claimed difference bound and equality of normalized lower and upper limits.

## An explicit unrestricted lower coefficient and duality {#ou-zeta-prime-explicit-prefactor-lower}

With $c=c_*$ and $S(r)=r^3e^{c/(2r)}$, both perturbation models satisfy
$$
 \liminf_{r\downarrow0}\inf_{T\ge1}\frac{I_T^m(r)}{S(r)}\ge\frac{32}{9\pi^2c^2}>\frac1{15}.
$$
Thus $I_T^m(r)\ge S(r)/15$ for all sufficiently small $r$, uniformly in height and actual bandwidth. The lower coefficient follows from an explicit positive-law estimate across all nearby frequency cutoffs.

### Scalar positivity modulus

For $0<\Delta<c$ set $d(\Delta)=\inf_P D(P)$ over even probability laws of first absolute moment at most $c-\Delta$, where $D(P)=\int_{|s|>1}|F_P(s)|\,ds$ and infinite values are allowed. Weak compactness from the moment bound and Fatou's lemma give attainment (a small-moment Gaussian has finite tail). Denote $\kappa_*=\liminf_{\Delta\downarrow0}d(\Delta)/\Delta^3$. We prove
$$
 \frac\pi{54c^2}\le\kappa_*\le\frac1{3c^2}.
$$
Use the torsion function $\tau(s)=\sqrt{(1/4-s^2)_+}$ on $I$, with $|D|\tau=1$, $\int\tau=E(\tau)=\pi/8$. Define $g_0=8\sqrt{2\pi}\tau/\pi$ and the auxiliary window $w_{\rm tor}=|\mathcal F^{-1}g_0|^2$. Its inverse-transform factor is the characteristic function of $8\tau/\pi$, so $0\le w_{\rm tor}\le1$, $w_{\rm tor}(0)=1$. Its Fourier transform divided by $2\pi$ is a nonnegative probability density $\phi$ of support $[-1,1]$ (the convolution of two copies of $8\tau/\pi$), of variance $1/8$ by integrating the semicircle density. Thus $1-w_{\rm tor}(x)\le\min(1,x^2/16)\le |x|/4$. The form and norm give $\int|x|w_{\rm tor}(x)\,dx=16$, $\int w_{\rm tor}=64/(3\pi)$. The moment 16 is optimal among integrable nonnegative bandwidth-one functions $v$ with $v(0)=1$ and finite first moment. Factor $v=|\mathcal F^{-1}g|^2$ with factor support in $I$, so $|\int g|^2=2\pi$. The torsion equation gives $2\pi=|E(g,\tau)|^2\le E(g)E(\tau)=(\pi/8)m(v)$, with equality for $g_0$ up to phase.

For a law $P$ of moment $m\le c$ and finite $D=D(P)$, $f=F_P$ is integrable and the law has a continuous density $p$. Let $e(x)=(2\pi)^{-1}\int_{|s|>1} f(s)e^{isx}\,ds$ and $q=p-e$. Then $|e|\le D/(2\pi)$, $\widehat q$ is supported on $[-1,1]$, and $Q_\epsilon=(q+D/(2\pi))w_{\rm tor}(\epsilon\cdot)$ is nonnegative with bandwidth at most $1+\epsilon$ for $0<\epsilon<1$. Its mass is $N_\epsilon=Z_\epsilon+(D/(2\pi\epsilon))\int w_{\rm tor}$, where $Z_\epsilon=\int pw_{\rm tor}(\epsilon\cdot)\ge1-\epsilon m/4$. The integral of $ew_{\rm tor}(\epsilon\cdot)$ vanishes by disjoint Fourier supports. For the signed error in the moment, the distributional identity $\widehat{|x|}=-2\operatorname{Fp}(1/s^2)$ gives, outside $[-\epsilon,\epsilon]$,
$$
 \widehat{|x|w_{\rm tor}(\epsilon\cdot)}(s)=-2\int_{-\epsilon}^{\epsilon}\frac{\phi_\epsilon(y)}{(s-y)^2}\,dy,\qquad \phi_\epsilon(y)=\epsilon^{-1}\phi(y/\epsilon).
$$
The finite-part convolution is an ordinary integral on this separated set (one may also regularize $|x|$ by a decaying exponential). Fubini yields $|\int |x|e(x)w_{\rm tor}(\epsilon x)\,dx|\le D/[\pi(1-\epsilon)^2]$. Thus
$$
 m(Q_\epsilon)\le m+\frac{8D}{\pi\epsilon^2}+\frac{D}{\pi(1-\epsilon)^2},\qquad c\le\frac{1+\epsilon}{N_\epsilon}m(Q_\epsilon).
$$
Here $m(Q_\epsilon)$ denotes the unnormalized first absolute moment. The second inequality normalizes the density and dilates its variable by $1+\epsilon$ to bandwidth one.

Along any sequence $\Delta\downarrow0$ with $m(P)\le c-\Delta$ and $D(P)=O(\Delta^3)$, every weak limit has characteristic support in $[-1,1]$ by Fatou and moment at most $c$. It has moment $c$ by extremality, which forces moment convergence to $c$ and uniform integrability of $|x|$ along the sequence. For fixed $t>0$ put $\epsilon=t\Delta$. On compact sets $(1-w_{\rm tor}(\epsilon x))/\epsilon$ tends uniformly to zero, and it is bounded by $|x|/4$. Consequently $1-Z_\epsilon=o(\Delta)$ and $N_\epsilon=1+o(\Delta)$, since the added mass is $O(D/\epsilon)=O(\Delta^2)$. Substitution into the preceding moment inequality gives $\Delta\le ct\Delta+8D/(\pi t^2\Delta^2)+o(\Delta)$, hence $\liminf D/\Delta^3\ge(\pi/8)t^2(1-ct)$. At $t=2/(3c)$ this is $\pi/(54c^2)$. Every bounded subsequence realizing a finite scalar lower limit obeys this argument, and an infinite lower limit satisfies the bound.

For the opposite bound use the dilated canonical law $p_\delta(x)=(1+\delta)K_*((1+\delta)x)$, whose deficit is $\Delta=c\delta/(1+\delta)$. Its exact quadratic edge gives $D(p_\delta)=2(1+\delta)\int_{1/(1+\delta)}^1F_*(s)\,ds=\Delta^3/(3c^2)(1+o(1))$. In particular a bandwidth-one repair of this family must raise its first moment by at least $\Delta$ and incur $W_1$ cost at least $\Delta$. This gives a sharp obstruction to a repair with moment error $o(D^{1/3})$.

### Integration over nearby prime cutoffs

For an admissible competitor of moment at most $r$ write $A=c/r$, $h(u)=|F(u)|$, and $H(a)=\int_{[a,\infty)}h\,d\mu$ with the prime measure $d\mu$ above. The quantitative PNT discrepancy gives $H(a)=\int_a^\infty h(u)\,du+O(e^{-\gamma_0\sqrt a})$ uniformly in bandwidth. At $a=A-z$ the law of $aX$ has moment at most $c-zr$, giving $\int_a^\infty h(u)\,du\ge(a/2)d(zr)$. Fix $R>0$ and $0<\kappa<\kappa_*$. Uniformly for $0\le z\le R$, $H(A-z)\ge(\kappa/2)(A-z)z^3r^3-o(r^N)$ for any fixed $N$, using nonnegativity at $z=0$. With $W(a)=e^{a/2}/a$ increasing for $a>2$, Tonelli gives
$$
 \sum_{\log p\ge A-R}p^{-1/2}h(\log p)=W(A-R)H(A-R)+\int_{A-R}^\infty W'(a)H(a)\,da.
$$
Keep the integral up to $A$ and substitute the lower bound. Dividing by $S(r)$ yields a uniform lower limit $(\kappa/2)R^3e^{-R/2}+(\kappa/4)\int_0^R z^3e^{-z/2}\,dz$. As $R\to\infty$ and $\kappa\uparrow\kappa_*$ this is $24\kappa_*$. Each frequency $u\ge A-R$ has two independent uniform endpoint phases whose average absolute sine difference tends uniformly to its Haar value $8/\pi^2$ for $T\ge1$ by the complete-period fractions. Thus the independent arithmetic norm divided by $S(r)$ has uniform lower limit at least $192\kappa_*/\pi^3$. The previously proved difference of the infima of the two models is $O(\log(1/r))$, so the same lower limit holds for the shared model. Substituting $\kappa_*\ge\pi/(54c^2)$ proves the stated explicit bound. The inequality $32/(9\pi^2c^2)>1/15$ follows from $\pi<22/7$ and $c<2.3156$.

### Exact convex duals

For $m>0$ let $\mathcal P_m$ be the weakly compact convex set of even probability laws of moment at most $m$. When $0<m<c$, the scalar tail problem has the exact dual
$$
 d(c-m)=\sup_{R>1,\,q,\,\lambda\ge0}\left\{\inf_x\left[\int q(s)\cos(sx)\,ds+\lambda|x|\right]-\lambda m\right\},
$$
where $q$ is real, even, measurable, supported in $1<|s|<R$, and $|q|\le1$. For finite $R$ the truncated tail is the supremum of these linear Fourier tests and is continuous on $\mathcal P_m$ by dominated convergence. Sion's minimax theorem interchanges the infimum over laws with the supremum over $q$. For any bounded continuous even $V$, the one-moment dual is $\inf_{P\in\mathcal P_m}\int V\,dP=\sup_{\lambda\ge0}\{\inf_x(V(x)+\lambda|x|)-\lambda m\}$. Indeed the left side as a function of $m>0$ is finite, convex and nonincreasing. A supporting slope $-\lambda\le0$ at $m$ and the test law equally supported at $\pm x$ give the reverse of weak duality (at $x=0$ use continuity and the limit of the same test laws). For increasing $R$ the minima of the truncated functionals converge to the minimum of their supremum, by weak compactness and testing each fixed truncated functional at a subsequential limit of minimizers. This proves the dual.

For an even probability law $P$ extend the independent arithmetic norm $\mathscr J_T(P)$ by the same endpoint supremum of the sum of absolute coefficients over all prime powers, with infinite cost allowed. The unrestricted infimum is exactly $I_T^{\rm ind}(r)=\min_{P\in\mathcal P_r}\mathscr J_T(P)$. Existence follows from weak compactness and lower semicontinuity as a supremum of continuous finite tests; there is finite cost by an admissible kernel. To approximate any finite-cost law, first mix in a small mass of an admissible law of strictly smaller moment, creating strict slack and increasing the cost by at most a vanishing amount by convexity. Convolve with a bandlimited Schwartz probability approximate identity of sufficiently small moment. This respects the moment constraint and decreases each independent coefficient by a Fourier multiplier of absolute value at most one. Now the density has finite bandwidth and bounded derivatives. Multiply it by a shrinking-frequency nonnegative Schwartz window tending to one, then normalize. Dominated convergence gives moment convergence, and the finite coefficient vectors converge on a common set, uniformly in endpoints. The resulting admissible kernels retain moment below $r$ and approximate the cost from above. This proves the equality.

Let $\mathcal B_T$ be the set of all finite convex mixtures of the trigonometric polynomials
$$
 b(x)=\frac1\pi\sum_{p^k\le N}\frac{p^{-k/2}\xi_{p,k}}k|\sin(tk\log p)-\sin(Uk\log p)|\cos(k\log p\,x),\qquad |\xi_{p,k}|\le1,
$$
for finite $N$ and allowed endpoints. Then $\mathscr J_T(P)=\sup_{b\in\mathcal B_T}\int b\,dP$. Sion on $\mathcal P_r$ and $\mathcal B_T$ followed by the one-moment dual gives the exact identity
$$
 I_T^{\rm ind}(r)=\sup_{b\in\mathcal B_T,\,\lambda\ge0}\{\inf_x[b(x)+\lambda|x|]-\lambda r\}.
$$
Hence finite polynomial mixtures with $b(x)+\lambda|x|\ge a$ for all $x$ certify $I_T^{\rm ind}(r)\ge a-\lambda r$. The normalized lower limit is equivalently the supremum over feasible $r$-dependent certificate families of their normalized lower limits, by choosing each certificate within $o(S(r))$ of its optimum.

Two attainment restrictions follow. A finite signed exterior Fourier measure $\nu$, supported in $|s|\ge1$, cannot certify $|x|-c+\int\cos(sx)\,d\nu(s)\ge0$ everywhere. Integrating against $K_*$ would give equality because its characteristic function vanishes on the exterior and $K_*>0$ almost everywhere by its entire factor. Continuity would force equality everywhere, contrary to boundedness of the Fourier potential. Also a finite arithmetic polynomial cannot attain a positive dual optimum. A finite-cost minimizing law has integrable characteristic function by endpoint average sampling and the PNT discrepancy (apply it first on bounded intervals and pass monotonically to infinity). It has continuous density positive on some open interval. Complementary slackness would give $b(x)+\lambda|x|$ constant there. On one half-line analyticity and boundedness force $b$ constant and $\lambda=0$, and the absence of zero frequency gives $b=0$, a zero dual value. The limiting optimal coefficient is identified below.

## Complete boundary profiles at bounded cutoff shift {#ou-zeta-finite-cutoff-profiles}

The leading coefficient at an actual bandwidth $A=c/r+O(1)$ has a two-profile variational characterization. Let $\mathcal X$ be the complex measurable functions zero almost everywhere on the negative half-line with finite homogeneous form $E$ defined above. Exterior integration gives
$$
 \frac1\pi\int_0^\infty |h(y)|^2\frac{dy}{y}\le E(h),\qquad h\in\mathcal X.
$$
For $h_-,h_+\in\mathcal X$ let $P_\pm(y)=b\sqrt y+h_\pm(y)$ on $y\ge0$, where $b=2\sqrt{c/\pi}$, and put
$$
 Q_h(v)=\int_0^v P_+(v-y)\overline{P_-(y)}\,dy\quad(v\ge0),\qquad Q_h(v)=0\quad(v<0).
$$
The factors are locally square integrable and $Q_h$ is continuous. Hardy's bound and Cauchy–Schwarz imply $|Q_h(v)|\le C_b(v^2+v[E(h_-)+E(h_+)])$ for $v\ge0$.

Consider any sequence of even nonnegative probability densities $K_n$ with first moments $m_n\le r_n\downarrow0$, and actual bandwidths $A_n=c/r_n+\delta_n$ with $\delta_n$ bounded. Along a subsequence $\delta_n\to\delta\ge0$ and $\nu_n=A_n(A_nm_n-c)\to\nu\in[0,c\delta]$. There are $h_\pm\in\mathcal X$ and a supported form-domain vector $w\perp g_*$ such that
$$
 E(h_-)+E(h_+)+E(w)-c\|w\|_2^2\le\nu,\qquad A_n^2F_n(A_n-v)\longrightarrow Q_h(v)
$$
locally uniformly in $v$. Here $Q_h$ is real and $A_n^2(r_n-m_n)\to c\delta-\nu$. Conversely, every such real profile $Q_h$ with $E(h_-)+E(h_+)\le\nu\le c\delta$ is realized by Schwartz admissible densities with these limiting parameters. In particular one may prescribe exact moments $m_n=r_n$ when $\nu=c\delta$. For each fixed $T$ the normalized arithmetic norm along the subsequence has limit
$$
 \frac{e^{\delta/2}}{\pi c^3}\mathcal V_T(e^{-v/2}|Q_h(v)|).
$$
All these are statements about bounded actual cutoff shifts.

### Compactness and energy at the two endpoints

The law of $A_nX_n$ has unit cutoff and moment $\mu_n=A_nm_n\ge c$ by extremality. Thus $\delta_n\ge0$ and $0\le\nu_n\le A_nr_n\delta_n=c\delta_n+o(1)$. Factor that law by a complex norm-one factor $f_n$ supported in $I$. Align the constant phase and write $f_n=a_ng_*+A_n^{-1/2}z_n$ with $a_n\ge0$, $z_n\perp g_*$. The weak eigenfunction equation and spectral gap $\lambda>0$ give $\nu_n=E(z_n)-c\|z_n\|_2^2$, $\lambda\|z_n\|_2^2\le\nu_n$ and $E(z_n)\le(1+c/\lambda)\nu_n$. Hence $a_n\to1$. By compactness in the supported form domain, pass to $z_n\rightharpoonup w$ in that domain and $z_n\to w$ in $L^2(I)$.

The two functions $H_{-,n}(y)=z_n(-1/2+y/A_n)$ and $H_{+,n}(y)=z_n(1/2-y/A_n)$ have energy $E(z_n)$ by critical scaling, and vanish outside $[0,A_n]$. The half-line Hardy bound and local half-order seminorm bound give compactness in local $L^2$ by Rellich's theorem. Along a diagonal subsequence $H_{\pm,n}\to h_\pm$ in every bounded $L^2$ interval, and Fatou gives finite energy. For the fixed interior limit $w$, exterior integration gives $\int_I|w(s)|^2/\operatorname{dist}(s,\partial I)\,ds<\infty$. In particular $\int_0^R|w(-1/2+y/A_n)|^2dy\le R\int_0^{R/A_n}|w(-1/2+d)|^2\,dd/d\to0$, and likewise at the other endpoint. Thus the rescalings of $z_n-w$ have the same local limits. Restrict the nonnegative form integral of $z_n-w$ to the two disjoint squares centered at the endpoints of radius $R/A_n$. After changing variables and applying Fatou, its lower limit is at least the sum of the energies of $h_\pm$ restricted to $[-R,R]^2$. Let $R\to\infty$. Weak form convergence and strong $L^2$ convergence give the desired energy bound $\nu=E(w)-c\|w\|_2^2+\lim E(z_n-w)\ge E(w)-c\|w\|_2^2+E(h_-)+E(h_+)$. The interior contribution is nonnegative.

Put $P_{-,n}(y)=\sqrt{A_n}f_n(-1/2+y/A_n)$ and $P_{+,n}(y)=\sqrt{A_n}f_n(1/2-y/A_n)$. The square-root boundary expansion and local $L^2$ convergence imply $P_{\pm,n}\to P_\pm$ strongly on each compact interval of the half-line. The exact overlap formula for $0\le v\le A_n$ is
$$
 A_n^2F_n(A_n-v)=\int_0^v P_{+,n}(v-y)\overline{P_{-,n}(y)}\,dy.
$$
Cauchy–Schwarz bounds the supremum of convolution differences on $[0,R]$ by the products of the two local $L^2$ errors and bounded $L^2$ norms, proving local uniform convergence. Negative $v$ gives zero on both sides, and evenness of the density implies real $Q_h$. In canonical coordinates $(c/r_n)^2F_n(c/r_n+v)\to Q_h(\delta-v)$. The moment slack identity follows from $A_n^2(r_n-m_n)=A_nr_n\delta_n-\nu_n$. The global square-root bound for $g_*$ and the Hardy estimates for $H_{\pm,n}$ give $\|P_{\pm,n}\|_{L^2(0,v)}^2\le C(v^2+v)$, hence $A_n^2|F_n(A_n-v)|\le C(v^2+v)$ for $0\le v\le A_n$.

For the arithmetic passage use the primes-only absolute coefficient norm. The part $u=\log p<A_n/2$ is $O(e^{A_n/4})$. On the remaining interval integrate $e^{u/2}|F_n(u)||\sin(tu)-\sin(Uu)|/u$ against the prime measure. Its magnitude and Lipschitz constant are $O_T(e^{A_n/2})$, so the PNT discrepancy is $o(e^{A_n/2}A_n^{-3})$ uniformly in endpoints and compact $T$ intervals. After extracting that scale, the weights $e^{-v/2}A_n^2|F_n(A_n-v)|A_n/(A_n-v)$ on $0\le v\le A_n/2$ converge in $L^1((1+v)dv)$ to $e^{-v/2}|Q_h(v)|$ by the global envelope. Relax the two phases using the endpoint movements of size $2\pi/A_n$ as in the canonical calculation. Higher prime powers contribute $O(\log A_n)$. Since $e^{A_n/2}A_n^{-3}/S(r_n)\to e^{\delta/2}/c^3$, the claimed arithmetic limit follows.

### Recovery and minimum energy penalty

Smooth functions with compact support in $(0,\infty)$ are energy-dense in $\mathcal X$. To verify this, choose a smooth cutoff $\chi$ equal to one on $[-1,1]$, zero off $[-2,2]$, and $0\le\chi\le1$. For a multiplier $a$, the product difference inequality gives
$$
 E(ah)\le\frac1\pi\iint |a(x)|^2\frac{|h(x)-h(y)|^2}{|x-y|^2}\,dxdy+\frac1\pi\int |h(y)|^2 B_a(y)\,dy,\quad B_a(y)=\int\frac{|a(x)-a(y)|^2}{|x-y|^2}\,dx.
$$
For $a=\chi(\cdot/L)$ or $1-\chi(\cdot/L)$, scaling and the Lipschitz bound on the compact support give $B_a(y)\le CL/(L+|y|)^2\le C/y$ for $y>0$. Taking $L\to\infty$ for $1-\chi(\cdot/L)$ and $L\downarrow0$ for $\chi(\cdot/L)$ makes both terms tend to zero by dominated convergence and Hardy's bound. Truncate first at infinity and then near zero, and mollify the resulting ordinary $H^{1/2}$ functions with support separated from zero. This yields energy approximation and local $L^2$ convergence.

First take smooth compactly supported $h_\pm$ in the positive half-line, and choose real smooth interior $w\perp g_*$ with $E(w)-c\|w\|_2^2=\nu-E(h_-)-E(h_+)$, using a scaled nonzero orthogonal function and the gap (or zero if the right side vanishes). Set $\epsilon=r/c$ and
$$
 k_\epsilon(s)=\sqrt\epsilon\left[w(s)+h_-((s+1/2)/\epsilon)+h_+((1/2-s)/\epsilon)\right],\qquad f_\epsilon=(g_*+k_\epsilon)/\|g_*+k_\epsilon\|_2.
$$
Their three supports are disjoint for small $\epsilon$. The endpoint terms have squared norms and ground-state pairings $O(\epsilon^2)$, hence $\|g_*+k_\epsilon\|_2^2=1+\epsilon\|w\|_2^2+O(\epsilon^2)$. Their energies are $\epsilon E(h_\pm)$ by scaling. Cross form pairings of disjoint supports are bounded by their $L^1$ norm products divided by $\pi$ times their squared separation. These costs are $O(\epsilon^3)$ between the two endpoints and $O(\epsilon^2)$ with the interior vector. The exact identity $E(f_\epsilon)-c=(E(k_\epsilon)-c\|k_\epsilon\|_2^2)/\|g_*+k_\epsilon\|_2^2$ therefore gives $\mu_\epsilon=c+\nu\epsilon+o(\epsilon)$.

The density from this factor may be asymmetric. Symmetrization in physical space preserves moment and replaces its characteristic function by its real part. Near the extreme frequency edge the factors still equal the positive ground state divided by their normalizer, since the endpoint corrections vanish on a small neighborhood of zero. Hence the symmetrized transform is positive immediately below one and its actual cutoff is one. Dilate in the argument by $q_\epsilon=\mu_\epsilon/r+\delta-\nu/c=c/r+\delta+o(1)$. Its moment is $\mu_\epsilon/q_\epsilon\le r$, with equality if $\nu=c\delta$. Since $q_\epsilon\epsilon\to1$, the overlap formula yields the real profile $Q_h$, the specified energy limit and slack. For general $h_\pm$, approximate in energy by the above density lemma. Convolution converges locally uniformly by local $L^2$ convergence. Keep the interior vector corresponding to the original prescribed $\nu$ and choose the approximation index tending to infinity sufficiently slowly that the fixed-index errors in normalized energy and local profiles tend to zero; the limiting shifts converge to $\delta$. This diagonal recovery retains the global envelope by the gap and Hardy estimates.

To arrange Schwartz regularity at each fixed physical cutoff, multiply the density by $w(\tau\cdot)$ with a nonnegative window from an even smooth frequency bump positive in its interior, normalize, and dilate to restore its moment. The transform of the window is positive throughout its open support, so convolution extends the actual edge by exactly its width: immediately below the new edge only the positive near-edge part of the original transform contributes. The first moment and normalization converge and the absolute uniform Fourier error tends to zero. Choose $\tau$ small enough at each fixed $r$ that the cutoff change is $o(1)$, the uniform Fourier error is $o(A_r^{-2})$, and the arithmetic norm changes by $o(S(r))$ (finite coefficient convergence on a common prime-power set holds at that fixed $r$). This preserves the local edge limit and the stated slack and energy limits. The recovery proof is complete.

For continuous real $Q$ define $\mathcal D(Q)=\inf\{E(h_-)+E(h_+):h_\pm\in\mathcal X,\ Q_h=Q\}$, with value $+\infty$ for an empty representation class. A bounded-energy minimizing sequence has local $L^2$ compactness, and Fatou with local uniform convolution convergence gives attainment whenever finite. Hence the possible $(\delta,Q,\nu)$ are exactly those with $\mathcal D(Q)\le\nu\le c\delta$. The infimum of all obtainable normalized arithmetic subsequential limits over families with bounded actual shifts is
$$
 \mathcal C_T^{\rm finite}=\inf_{h_\pm\in\mathcal X,\,Q_h\ {\rm real}}\frac{\exp((E(h_-)+E(h_+))/(2c))}{\pi c^3}\mathcal V_T(e^{-v/2}|Q_h(v)|).
$$
The lower bound follows from the energy penalty and the limit formula, and recovery with $\nu=c\delta=E(h_-)+E(h_+)$ gives the upper bound.

### The subclass with real even nonnegative factors

Suppose the cutoff-one spectral factors can be chosen real, even and nonnegative. Their endpoint limits then coincide with a real $h$, with $P=b\sqrt y+h\ge0$. Replacing $h$ by $h_0=\min(h,0)$ contracts the energy and gives $0\le P_0=b\sqrt y+h_0\le P$, so the nonnegative convolution $P_0*P_0$ decreases pointwise. Since $c\delta\ge2E(h)$, the limiting coefficient is bounded below by $e^{E(h_0)/c}\mathcal V_T(e^{-v/2}(P_0*P_0)(v))/(\pi c^3)$, where the weight is the pointwise product of $e^{-v/2}$ with the convolution. Put $\eta=-h_0/b$ so $0\le\eta\le\sqrt y$ and $\eta\in\mathcal X$. The compact truncations $(1-1/j)\chi(\cdot/L_j)\eta$ with $L_j\to\infty$ converge in energy by the truncation lemma, satisfy the strict barrier of the preceding boundary-variation class and have ordinary $H^{1/2}$ regularity. Their weighted convolutions converge by the local bounds and domination. Therefore the restricted variational upper bound in the preceding section is also a lower bound within this factor subclass. Conversely those earlier boundary-subtraction witnesses admit real even nonnegative factors and retain this property under window convolution and dilation. The resulting subclass optimum equals the restricted infimum.

In the general class, evenness of the density forces reality of $Q_h$. A real even signed factor can already produce negative values. For example on $y\ge0$ choose smooth $m$ with $|m|\le1$, equal to $-1$ on $[0,9/10]$ and $1$ on $[11/10,\infty)$. The common correction $h=b\sqrt{y_+}(m(y)-1)$ has finite energy: its exterior term is integrable and the interior square-root difference reduces to a bounded-domain integral of $C/(\sqrt x+\sqrt y)^2$, which is finite. At $v=2$ the product $m(y)m(2-y)=-1$ outside $[9/10,11/10]$, so $Q_h(2)/b^2\le-\pi/2+2/5<0$. Recovery realizes this signed profile with a bounded cutoff shift. Equality between the complex two-profile optimum and the restricted nonnegative-factor optimum remains open.

## Exact unrestricted leading coefficient at fixed height {#ou-zeta-unrestricted-leading-coefficient}

The bounded-shift characterization determines the unrestricted asymptotic coefficient as well. A positive frequency truncation reduces every sharp-order competitor to bounded actual cutoff shift with arbitrarily small relative loss. Keep $T$ fixed and write $M_T$ for the independent error norm. Set $A=c/r$ and $S(r)=r^3e^{A/2}$.

**Localization.** Suppose $K=K_r$ is admissible, $m(K)\le r$, and $M_T(K)\le C_0 S(r)$. For each fixed $R\ge1$, let $\omega=e^{-R/6}$. There exist admissible $K'_r$ of moment at most $r$ and actual bandwidth at most $A+R+C_1\omega+o(1)$ such that
$$
 M_T(K'_r)\le e^{C_1\omega} M_T(K_r)+o_{R,T}(S(r)).
$$
The constant $C_1$ can depend on $C_0,c$ and the fixed intervals, but not on $R$. The error tends to zero after division by $S(r)$ for each fixed $R,T$, uniformly over the indicated competitors. The argument also gives locally uniform errors in $T$.

Take $a=A+R$. The Fourier-tail estimate in the sharp-order proof above at $a$, before rescaling the frequency variable by $a$, gives
$$
 D=\int_{|u|>a}|F(u)|\,du
 \le C a e^{-a/2} M_T(K)+C e^{-\gamma\sqrt a}.
$$
Here the measure is $d\mu=\sum_p(\log p)/p\,\delta_{\log p}$. The estimate uses $M_T(K)\ge C^{-1}\sum_{\log p\ge a}p^{-1/2}|F(\log p)|$ and the prime-number-theorem discrepancy for $d\mu$. Thus $D\le C r^2e^{-R/2}=Cr^2\omega^3$ for all sufficiently small $r$ at fixed $R$, with $C$ independent of $R$.

Use the smooth nonnegative window $w$ of the positivity repair above, with $w(0)=1$, $0\le w\le1$, $1-w(x)\le C|x|$ and $\widehat w/(2\pi)=\phi$ a smooth probability density on $[-1,1]$. Multiplication by $w(\omega x)$ gives transform $G=F*\phi_\omega$. Choose an even smooth cutoff $0\le\chi\le1$, equal to one on $[-a-\omega,a+\omega]$, supported on $[-a-2\omega,a+2\omega]$, and with order-$j$ derivative $O_j(\omega^{-j})$. Only the tail of $F$ contributes to $(1-\chi)G$. Young's inequality and the derivative bounds give $\|[(1-\chi)G]^{(j)}\|_1\le C_j D\omega^{-j}$ for $j=0,4$. Its inverse transform $E$ is real even and has integral zero, $|E(x)|\le CD/(1+(\omega x)^4)$, and $\int |x||E(x)|\,dx\le CD/\omega^2$.

Let $B$ be the fixed nonnegative bandwidth-four envelope from that repair, $B(x)\ge b/(1+x^4)$. Then $Q(x)=K(x)w(\omega x)-E(x)+b_1D B(\omega x)\ge0$ for a fixed sufficiently large $b_1$. Its transform is $\chi G+b_1D\,\widehat{B(\omega\cdot)}$ and is supported on $[-a-2\omega,a+2\omega]$ for small $r$. Its mass $N$ is $1+O(\omega r+D/\omega)$, using $\int|x|K\le r$ and $\int E=0$. Its unnormalized moment is at most $r+CD/\omega^2$. For $K_0=Q/N$, put $q=\max(1,m(K_0)/r)$ and $\widetilde K(x)=qK_0(qx)$. Then $m(\widetilde K)\le r$, and
$$
 0\le q-1\le C(\omega r+D/(r\omega^2))\le C_2 r\omega,\qquad
 \operatorname{bw}(\widetilde K)\le q(a+2\omega)\le A+R+C_3\omega
$$
for sufficiently small $r$ at fixed $R$. The Fourier transform of the additive envelope vanishes for $|u|>4q\omega$.

Here is the cost comparison. Write $W(u)=e^{u/2}/u$, $g_{U,t}(u)=|\sin(tu)-\sin(Uu)|$, and $b=A-A^{1/3}$. Prime powers with exponent at least two and logarithm at most $A+R+C_3\omega$ add $O(A)$, since the prime-square sum is bounded by the ordinary harmonic sum and higher powers have bounded total. Primes below $b$ add $O(e^{b/2})=o(S(r))$ for any probability law. On the remaining finite range, the prime sum equals $\int W(u)|\widehat{\widetilde K}(u)|g_{U,t}(u)\,du$, up to $o_{R,T}(S(r))$, uniformly in endpoints. Indeed, for this and the original transform on any subinterval of $[A-2A^{1/3},A+R+C]$, the integrand and its Lipschitz constant are $O_{R,T}(e^{A/2})$, by the first-moment bound. The discrepancy identity $d\mu-du=dv+v\,du$ with $v(u)=e^{-u}\vartheta(e^u)-1=O(e^{-\gamma\sqrt u})$ and integration by parts give error $O_{R,T}((1+A^{1/3})e^{A/2}e^{-\gamma'\sqrt A})$. This bound includes endpoints of the integration interval. The same comparison with no sine factor, and the prime-only lower bound above, yield $\int_{A-2A^{1/3}}^{A+R+C}W(u)|F(u)|\,du\le C M_T(K)+o_R(S(r))$.

On the remaining range for $\widetilde K$, discard $\chi\le1$, take absolute values inside the $\phi_\omega$ convolution, and substitute $u=q(v+s)$ for each $|s|\le\omega$. The resulting integral in $v$ lies inside $[A-2A^{1/3},A+R+C]$. On this domain $|u-v|\le C\omega$, so the weight including the Jacobian satisfies $qW(u)\le e^{C\omega}(1+o(1))W(v)$. For each fixed $s$, choose allowed $U',t'$ within $O_T(1/A)$ of $qU,qt$ with $U'A\equiv qU(A+s)$ and $t'A\equiv qt(A+s)$ modulo $2\pi$. The congruence choices have spacing $2\pi/A$, and $qU,qt$ are within $O_T(1/A)$ of their respective intervals, whose lengths are fixed positive numbers at fixed $T$. This ensures the choices even at the ends of the intervals. The phase errors modulo $2\pi$ at $v$ are at most $C_T|v-A|/A=o_{R,T}(1)$. Thus $g_{U,t}(q(v+s))\le g_{U',t'}(v)+o_{R,T}(1)$. The integrable mass bound just proved controls the error uniformly. The integral of $W|F|g_{U',t'}$ on this finite interval is bounded by the original prime-only endpoint sum plus $o_{R,T}(S(r))$, hence by $\pi M_T(K)+o_{R,T}(S(r))$. Averaging the convolution offsets and using $N=1+o(1)$ gives the asserted cost bound for $\widetilde K$.

For each $r$, multiply $\widetilde K$ by a smooth bandlimited nonnegative window tending to one, normalize, and dilate by the maximum of one and the new moment divided by $r$. By dominated convergence and finite bandwidth, the moment tends to $m(\widetilde K)$, the dilation tends to one, and the Fourier coefficients converge on the finite set of prime powers through the old bandwidth plus one. The product is Schwartz, since every derivative of $\widetilde K$ is bounded by Fourier inversion on compact support. Choose the window at each $r$ so the bandwidth increase is $o(1)$ and the cost increase is $o(S(r))$. This proves the lemma while preserving the moment inequality.

**Limit.** Let $\mathcal C_T^{\mathrm{finite}}$ be the two-endpoint variational infimum established above for families of bounded actual cutoff shift. For each fixed $T$,
$$
 \lim_{r\downarrow0}\frac{I_T^{\rm ind}(r)}{r^3e^{c/(2r)}}
 =
 \lim_{r\downarrow0}\frac{I_T^{\rm sh}(r)}{r^3e^{c/(2r)}}
 = \mathcal C_T^{\mathrm{finite}}.
$$
For the lower limit take an infimizing sequence for the independent model along $r_n\downarrow0$. The sharp upper bound supplies a common $C_0$. At fixed $R$ the repaired kernels have bounded actual cutoff shift, since the minimum moment at their cutoff also gives bandwidth at least $A$. The bounded-shift theorem supplies a convergent subsequence of their normalized costs with value at least $\mathcal C_T^{\mathrm{finite}}$. Thus $\mathcal C_T^{\mathrm{finite}}\le e^{C_1e^{-R/6}}\liminf I_T^{\rm ind}(r)/S(r)$. Now let $R\to\infty$. Conversely, each finite-energy admissible pair of boundary corrections has a recovery family indexed by all sufficiently small $r$, with limiting coefficient equal to its variational value at the least allowed cutoff shift. Taking the infimum of those values bounds the unrestricted limsup. The shared error model follows from the previously proved $O(\log(1/r))$ difference of infima. The result does not assert attainment of the boundary variational infimum or uniformity as $T\to\infty$.

## Half-integral coordinates and compact energy budgets {#ou-zeta-boundary-control}

The homogeneous half-line energy has a useful causal representation. For a complex function $z$ supported on the positive half-line write
$$
 (\mathcal I z)(y)=\frac1{\sqrt\pi}\int_0^y\frac{z(t)}{\sqrt{y-t}}\,dt\quad(y>0),
 \qquad \mathcal I z=0\quad(y<0).
$$
This is an isometric bijection from $L^2(0,\infty)$ onto $\mathcal X$ with $E(\mathcal I z)=\|z\|_2^2$. Indeed, the kernel $e^{-\epsilon y}\mathbf1_{y>0}/\sqrt{\pi y}$ has Fourier multiplier $(\epsilon+i\xi)^{-1/2}$. Plancherel gives energy $\int |\xi|(\epsilon^2+\xi^2)^{-1/2}|\mathcal F z(\xi)|^2\,d\xi$. The energy multipliers $\sqrt{|\xi|}(\epsilon+i\xi)^{-1/2}$ converge boundedly almost everywhere. Dominated convergence shows that these convolutions are Cauchy in energy with limit energy $\|z\|_2^2$. The Hardy inequality gives completeness of $\mathcal X$ by local $L^2$ convergence and Fatou on differences. Local Young estimates identify the limit with $\mathcal I z$. For $h\in C_c^\infty(0,\infty)$, take $z=\mathcal I h'$, which is in $L^2$ by its $O(y^{-3/2})$ tail from $\int h'=0$. The beta integral gives $\mathcal I^2 h'=\int_0^y h'(t)\,dt=h$. Energy density of these $h$ and closedness of the isometric range prove surjectivity.

Since $\mathcal I1=2\sqrt{y/\pi}$, write $h_\pm=\sqrt c\,\mathcal I z_\pm$ and $P_\pm=\sqrt c\,\mathcal I(1+z_\pm)$ with arbitrary complex $z_\pm\in L^2(0,\infty)$. Put $B=\|z_+\|_2^2+\|z_-\|_2^2$ and
$$
 R_z(v)=\int_{\substack{x,t\ge0\\x+t\le v}}(1+z_+(x))\overline{(1+z_-(t))}\,dx\,dt
 \quad(v\ge0),\qquad R_z(v)=0\quad(v<0).
$$
Fubini and the beta integral on the intervening convolution variable give $Q_h=cR_z$. The absolute integral is finite on compact intervals by local $L^2$ integrability. Thus the unrestricted fixed-height coefficient is exactly
$$
 \mathcal C_T^{\rm finite}=\frac1{\pi c^2}\inf_{\substack{z_\pm\in L^2(0,\infty)\\R_z\ {\rm real}}}
 e^{B/2}\mathcal V_T(e^{-v/2}|R_z(v)|).
$$
Expanding the triangle integral and applying Cauchy–Schwarz to the two linear and one quadratic terms gives
$$
 |R_z(v)-v^2/2|\le\sqrt{2B/3}\,v^{3/2}+(B/2)v.
$$

For separate delays $s_\pm\ge0$ of the full profiles, the corresponding controls are $-1$ for $0<y<s_\pm$ and $z_\pm(y-s_\pm)$ thereafter. Their dimensionless energies increase by $s_\pm$ and their convolution is delayed by $S=s_++s_-$. The weighted norm decreases by $e^{-S/2}$, because substituting $v'=v-S$ in its integral changes only the two free phases. Hence the objective is exactly invariant. The same argument for a single profile gives $E(P(\cdot-s)-b\sqrt{y_+})=E(P-b\sqrt{y_+})+cs$, including orthogonality of the delayed correction and the pure delay correction.

Let $m_T(B_0)$ be the minimum of $\mathcal V_T(e^{-v/2}|R_z|)$ over real-output pairs with $B\le B_0$. This minimum exists. Under weak convergence in a bounded control ball, each linear term in $R_z(v)$ converges and its bilinear term converges by compactness of the Hilbert–Schmidt integral operator with kernel $\mathbf1_{x+t\le v}$ on the square $[0,v]^2$. These kernels are continuous in Hilbert–Schmidt norm as $v$ varies in a compact interval, as are the linear kernels in $L^2$. Thus the convergence is locally uniform and preserves reality. The polynomial envelope above gives convergence of the weighted output in $L^1$. The norm $\mathcal V_T$ is $2$-Lipschitz in this norm of the nonnegative weight. Weak compactness proves existence. For every such pair $R_z(v)/v^2\to1/2$. Averaging the free phases gives $\mathcal V_T(w)\ge (8/\pi^2)\int w$ for $w\ge0$, so the attained minimum is positive. Any minimizer saturates $B_0$, since adding a positive exact delay otherwise reduces the norm while staying feasible.

Set $g_T(B_0)=e^{B_0/2}m_T(B_0)$. Adding a delay to a minimizer proves that $g_T$ is nonincreasing. Weak compactness gives right continuity in $B_0$. For left continuity at $B_0>0$ replace $z_\pm(y)$ by $z_\pm(y/\lambda)$ with $\lambda\uparrow1$ from below. This scales the energy by $\lambda$ and gives $R_{z_\lambda}(v)=\lambda^2R_z(v/\lambda)$, preserving its reality. Weighted convergence follows from the envelope and local continuity. At zero use the expansion bound. Therefore $g_T$ is continuous and
$$
 \pi c^2\mathcal C_T^{\rm finite}=\lim_{B_0\to\infty}g_T(B_0).
$$
The infimum over unbounded energy is attained if and only if $g_T$ reaches its limiting value at finite energy; after that budget it is constant. Moreover, the localization lemma gives an exponential error estimate. For fixed $R$, take localized near minimizers with limiting shift $\delta\le B_R=R+C_1e^{-R/6}$ and normalized cost at most $e^{C_1e^{-R/6}}\mathcal C_T^{\rm finite}$. Their limiting controls have energy budget $B\le\delta$, and replacing the cutoff penalty by the exact endpoint energy only decreases the objective. Delaying them to fill $B_R$ proves
$$
 \mathcal C_T^{\rm finite}\le\frac{g_T(B_R)}{\pi c^2}
 \le e^{C_1e^{-R/6}}\mathcal C_T^{\rm finite}.
$$
Monotonicity and $R=B_0-1$ extend the relative error $O(e^{-B_0/6})$ to all sufficiently large budgets. This gives a convergent sequence of compact variational problems.

Exact delay removal does not itself give global compactness. A profile vanishes almost everywhere on $(0,s)$ if and only if its control equals $-1$ there: apply $\mathcal I$ twice and differentiate the primitive. Such delays can be removed without changing the objective. However, if $P_\pm$ have zero maximal exact delays, replace both by $(1-\theta)P_\pm(\cdot-s)+\theta P_\pm$ for $\theta=e^{-s}$. The new profiles still have zero maximal exact delays. Their convolution becomes $(1-\theta)^2R_z(\cdot-2s)+2\theta(1-\theta)R_z(\cdot-s)+\theta^2R_z$. It remains real. Their control energy is $B+2s+O(\theta(B+s))$ by the norm identity and Cauchy–Schwarz. The weighted norm divided by $e^{-s}\mathcal V_T(e^{-v/2}|R_z|)$ tends to one, using the triangle and reverse triangle inequalities and phase translation invariance; the relative error is $O(\theta+\theta e^{s/2}+\theta^2e^s)$. Taking $s\ge B+j$ along any minimizing sequence gives another minimizing sequence with divergent energies, even after exact delays have been removed. Every minimizing sequence has diverging energy by [strict budget descent](#ou-zeta-strict-budget-descent).

## Real endpoint controls and energy balance {#ou-zeta-real-boundary-controls}

Every real output $R_z$ of a complex control pair $z_\pm$ has a real control pair $w_\pm$ producing it pointwise with minimum energy. Write $B(z)=\|z_+\|_2^2+\|z_-\|_2^2$, set $F_\pm(s)=1+s\mathcal L z_\pm(s)$, and write $V^\#(s)=\overline{V(\bar s)}$. Use almost-everywhere boundary values on the imaginary axis. The minimum satisfies
$$
 B(w)= B(z)-\frac1{2\pi}\int_{\mathbb R}
 \frac{(|F_+(i\xi)|-|F_-^\#(i\xi)|)^2}{\xi^2}\,d\xi .
$$
For a prescribed output, a pair minimizes the energy if and only if its two boundary moduli agree. The fixed-height and all-height variational infima can both be taken over real controls, including at every finite energy budget. Equality of the two boundary moduli is necessary for minimizers of either penalized objective and for norm minimizers subject to a fixed energy budget.

**Balancing analytic factors.** Put $F=F_+$ and $G=F_-^\#$. The Laplace transform of the triangle integral is $FG/s^3$, hence $FG=(FG)^\#$. For an analytic factor $V$ on the right half-plane, put $D(V)=\|(V-1)/s\|_{H^2}^2$, with boundary measure $d\xi/(2\pi)$. The Laplace isometry gives $D(F)+D(G)=B(z)$.

First assume that $F,G$ extend analytically across $s=0$ and equal one there. Apply the $H^2$ inner–outer factorization to $F/(1+s)$ and $G/(1+s)$, absorbing $1+s$ into the outer factors to obtain $F=I_F O_F$ and $G=I_G O_G$. The logarithmic modulus of each Hardy outer factor is the Poisson integral of the original Hardy function's boundary logarithmic modulus. Near zero the original function has a local analytic logarithm. Subtracting its real part gives a harmonic function with zero boundary values on a small imaginary interval. Schwarz reflection followed by exponentiation of a local harmonic conjugate pair gives nonvanishing continuation of the outer factor. Division continues the inner factor, which has modulus one on the interval. A unique phase makes each factor equal one at zero. [Garcia–Ross, Theorem 2.16 and Remark 2.19](https://arxiv.org/abs/1312.5018v1).

For an inner factor $I$ normalized in this way, $(1-I)/s$ belongs to $H^2\ominus I H^2$. The evaluation kernel $1/(s+a)$ for $a>0$ projects onto this orthogonal complement as $(1-\overline{I(a)}I(s))/(s+a)$. As $a\downarrow0$ the projected kernels converge in $H^2$ to $(1-I)/s$. Near zero the numerator on the boundary is $O(a+|\xi|)$, and away from zero the quotient is bounded by $2/|\xi|$. Splitting $(IV-1)/s$ into $I(V-1)/s$ and $(I-1)/s$ now gives
$$
 D(IV)=D(I)+D(V).
$$

Take the analytic square roots $S_F=\sqrt{O_F}$ and $S_G=\sqrt{O_G}$ equal to one at zero and put $O=S_FS_G$. The five functions $O_F,O_G,S_F,S_G,O$ divided by $1+s$ are in $H^2$. For the square roots and their product this follows from Cauchy–Schwarz on each vertical line and the uniform Hardy norms of $O_F/(1+s),O_G/(1+s),(1+s)^{-1}$. For each of the five functions $V$, the quotient $(V-1)/s$ then belongs to $H^2$. It is bounded near zero by analyticity, and away from zero one uses $(V-1)/s=(1+1/s)V/(1+s)-1/s$.

Put $Q=(S_F-S_G)/s\in H^2$. Its boundary function has inverse Fourier transform in $L^2$ supported on the positive half-line, so by Plancherel its pairing with its complex-conjugate reflection vanishes. Thus $\int_{\mathbb R}Q(i\xi)^2d\xi=0$. Using $O_F+O_G-2O=(S_F-S_G)^2$, expand the three energies. The real-part cross term vanishes by this integral, leaving
$$
 D(O_F)+D(O_G)-2D(O)=
 \frac1{2\pi}\int_{\mathbb R}\frac{(|O_F(i\xi)|-|O_G(i\xi)|)^2}{\xi^2}\,d\xi .
$$
Apply uniqueness of the $H^1$ factorization to $FG/(1+s)^2$, whose inner factor is $I=I_F I_G$ and outer factor is $O^2/(1+s)^2$. Since $FG=(FG)^\#$ and the factors are normalized at zero, $I=I^\#$ and $O^2=(O^2)^\#$. The branch at zero gives $O=O^\#$. The replacement factors $IO,O$ correspond to real controls and have product $FG$. Additivity of the inner-factor energy together with $|O_F|=|F|$ and $|O_G|=|G|$ gives the stated energy difference. Their total energy $D(I)+2D(O)$ depends only on $FG$.

**Passing to arbitrary controls.** For $V=1+s\mathcal L v(s)$ use $V_\epsilon(s)=V(s+\epsilon)/V(\epsilon)$. The bound $|V(\epsilon)-1|\le\sqrt{\epsilon/2}\|v\|_2$ ensures nonzero denominators for all sufficiently small positive $\epsilon$. The control corresponding to $(V_\epsilon-1)/s$ is
$$
 v_\epsilon(t)=\frac{e^{-\epsilon t}v(t)-\epsilon\int_t^\infty e^{-\epsilon u}v(u)\,du}{V(\epsilon)}.
$$
The tail operator has $L^2$ norm at most one by domination by the one-sided convolution kernel $\epsilon e^{-\epsilon(u-t)}\mathbf1_{u\ge t}$. It tends to zero in $L^2$ on bounded-support controls and hence by density on all controls, giving $v_\epsilon\to v$ strongly.

The product $F_\epsilon G_\epsilon$ stays real-symmetric because its denominator $F(\epsilon)G(\epsilon)$ is real and nonzero. Apply the analytic case to obtain real replacement controls bounded in $L^2$. The shifted modulus difference divided by $\xi$ converges strongly in $L^2(\mathbb R)$. For each original factor $V$ this follows from
$$
 \left|\frac{|V_\epsilon(i\xi)|-|V(i\xi)|}{\xi}\right|
 \le \left|\frac{V_\epsilon(i\xi)-V(i\xi)}{\xi}\right|
$$
and strong convergence of the shifted controls. Thus the replacement energies converge to $B(z)$ minus the displayed modulus-gap integral. The shifted products depend only on $FG$, so this limit is the same for every representation of a given output. In particular every representation has energy at least that limit, with equality exactly when its modulus gap is zero.

Take a weak limit of a subsequence of the real replacement controls. Each Laplace evaluation in the open half-plane is a continuous linear functional, so the limiting factor product is $FG$. Laplace uniqueness and continuity of the triangle integral give the same output pointwise. Weak lower semicontinuity bounds the real limit's energy by the common limit of the replacement energies. The preceding lower bound forces equality, so the real limit attains the minimum energy for this output.

Each penalized objective depends only on the output and energy, and its output norm is positive. Unequal boundary moduli therefore give a strict decrease. At a fixed budget any energy saved by balancing can be filled by an exact delay of one endpoint. The delay identity then strictly reduces the output norm, which proves the necessary condition for these minimizers.

## A scalar criterion for the output and its minimum energy {#ou-zeta-scalar-output-energy}

Put $P(s)=s^3\mathcal L R_z(s)$. The minimum control energy $\mathcal E(P)=\min B$ depends only on $P$. The corresponding sum of the two boundary-profile energies is $c\mathcal E(P)$. An analytic function $P$ on the right half-plane represents an admissible real output if and only if $P^\#=P$, $P(a)\to1$ as $a\downarrow0$ on the real axis, $P/(1+s)^2\in H^1$, and the following nonnegative quantity has finite lower limit:
$$
 A_\epsilon(P)=\frac1\pi\int_{\mathbb R}
 \frac{|P(\epsilon+i\xi)|/P(\epsilon)-1}{\xi^2}\,d\xi
 -\frac{P'(\epsilon)}{P(\epsilon)},\qquad \epsilon\downarrow0 .
$$
Take $\epsilon>0$ small enough that $P(\epsilon)>0$. The full limit then exists and equals $\mathcal E(P)$. The output is feasible under budget $B_0$ exactly when the limit is at most $B_0$.

**Boundary integral.** Suppose $V=V^\#$ extends analytically across zero with $V(0)=1$ and $U=(V-1)/s\in H^2$. Then
$$
 \frac1\pi\int_{\mathbb R}\frac{\operatorname{Re}V(i\xi)-1}{\xi^2}\,d\xi=V'(0).
$$
First replace the denominator by $a^2+\xi^2$, where $a>0$. Substitute $V(i\xi)-1=i\xi U(i\xi)$ and write $i\xi/(a^2+\xi^2)$ as half the difference of $(a-i\xi)^{-1}$ and $(a+i\xi)^{-1}$. The first kernel reproduces $U(a)$ under measure $d\xi/(2\pi)$. The other integral vanishes by the causal Fourier support of the two Hardy factors in the product. Hence the regularized integral is $\operatorname{Re}U(a)$. Near zero, real symmetry gives $\operatorname{Re}V(i\xi)-1=O(\xi^2)$. The absolute tail is bounded by $|U(i\xi)|/|\xi|$. Cauchy–Schwarz and dominated convergence give the identity.

**Energy of the shifted product.** Assume the first three conditions and set $P_\epsilon(s)=P(s+\epsilon)/P(\epsilon)$. Translating and multiplying by the bounded factor $[(1+s+\epsilon)/(1+s)]^2/P(\epsilon)$ put $P_\epsilon/(1+s)^2$ in $H^1$. It is nonvanishing and analytic near zero. Factor it in $H^1$ and write $P_\epsilon=I_\epsilon O_\epsilon^2$, with $O_\epsilon/(1+s)$ the square root of the Hardy outer factor. The local continuation argument above gives factors normalized at zero and real-symmetric. The factors $F_\epsilon=I_\epsilon O_\epsilon$ and $G_\epsilon=O_\epsilon$ divided by $1+s$ are in $H^2$. Analyticity and normalization at zero give the same property for $(F_\epsilon-1)/s$ and $(G_\epsilon-1)/s$. They correspond to real controls. Each squared boundary modulus equals $|P_\epsilon|$, so these controls minimize the energy of the shifted product.

Expand the two energies and use the boundary integral on each. The derivative terms sum to $F'_\epsilon(0)+G'_\epsilon(0)=P'_\epsilon(0)=P'(\epsilon)/P(\epsilon)$, giving exactly $A_\epsilon(P)$. The integral converges absolutely, since its numerator is $O(\xi^2)$ near zero by symmetry and the $H^1$ boundary norm of $P_\epsilon/(1+s)^2$ controls the tail.

**Necessity and sufficiency.** An admitted pair gives two $H^2$ factors after division by $1+s$, so the product divided by $(1+s)^2$ lies in $H^1$. The bound $|a\mathcal L z(a)|\le\sqrt{a/2}\|z\|_2$ gives the real-axis normalization. The strong convergence of the shifted controls and divided boundary gaps in the preceding section gives $A_\epsilon(P)\to\mathcal E(P)$. Conversely, choose a subsequence attaining the finite lower limit. Its real controls have bounded energy and hence a weakly convergent subsequence. Laplace evaluation in the open half-plane is weakly continuous and $P_\epsilon(s)\to P(s)$, so the limiting real controls have product $P$. Necessity applied to this pair gives the full limit and its value. Attainment for a prescribed output then gives the budget criterion. For an exact delay $P(s)=e^{-\sigma s}$ the modulus integral is zero and the logarithmic derivative gives energy $\sigma$.

## Strict budget descent and nonattainment {#ou-zeta-strict-budget-descent}

Let $z_+,z_-\in L^2(0,\infty)$, write $f_\pm=1+z_\pm$, and let $R_z(v)=\int_{x,t\ge0,\ x+t\le v}f_+(x)\overline{f_-(t)}\,dx\,dt$ be real. Put $B(z)=\sum_\pm\|z_\pm\|_2^2$ and $w(v)=e^{-v/2}$. Take $J(R)$ to be either $\int_0^\infty w(v)|R(v)|\,dv$ or the fixed-height norm $\mathcal V_T(w|R|)$. Write $m(B)=\min_{B(z)\le B}J(R_z)$. We use finite-budget existence and positivity, the real-control reduction at the same output and no greater energy, and the exact delay identity. Both norms are convex and Lipschitz on the real space $L^1(w\,dv)$. In the fixed-height norm the defining multipliers are nonnegative and bounded by two. Translation of the output by $s\ge0$ multiplies either norm by $e^{-s/2}$. For the fixed-height norm, substitution in the integral also translates the two free phases.

**Written derivation.** For either norm, $e^{B/2}m(B)$ is strictly decreasing on $B\ge0$. Every finite budget has a minimizer. Every minimizing sequence for the unrestricted fixed-height or all-height coefficient has energy tending to infinity.

Suppose that a real budget minimizer has both $f_+$ and $f_-$ zero on $(0,s)$ for some $s>0$. Fix one endpoint and vary the other. If $z_i$ is the variable endpoint, put $b_i=\|z_i\|_2^2\ge s>0$. Let $n_i(b)$ be the infimum of the norm with the opposite endpoint fixed and the variable real control restricted to squared norm at most $b$. This is finite, nonincreasing and convex. To see convexity, mix two admissible controls and use the affinity of the output in the variable control and the convexity of both the norm and squared energy. The pair realizes $n_i(b_i)=J(R_z)>0$, since any improvement would stay within the original budget.

A supporting slope $-\lambda_i$ at $b_i>0$ gives $n_i(b)\ge n_i(b_i)-\lambda_i(b-b_i)$ for $b>0$. Monotonicity gives the same inequality at zero by passage from the right. Delaying just the variable endpoint by $h>0$ increases its energy by $h$ and reduces the norm by the factor $e^{-h/2}$. The supporting inequality then gives $\lambda_i\ge (1-e^{-h/2})J(R_z)/h$. Thus $\lambda_i\ge J(R_z)/2>0$, and $z_i$ minimizes the unconstrained convex functional consisting of the output norm plus $\lambda_i\|z_i\|_2^2$, with the opposite control fixed.

For the opposite index $j$, put $F_j(y)=\int_0^y f_j(t)\,dt$ for $y>0$, and zero for $y\le0$. Varying $z_i$ by a real $h\in L^2$ changes the output by

$$
 (A_jh)(v)=\int_0^v h(x)F_j(v-x)\,dx.
$$
The operator maps $L^2$ boundedly into $L^1(w\,dv)$ since $\|A_jh\|_{L^1(w\,dv)}\le\|wh\|_1\|wF_j\|_1$, $w\in L^2$, and $|F_j(y)|\le y+\sqrt y\|z_j\|_2$ for $y>0$. The directional derivative of the norm at $R_z$ is a continuous sublinear functional of the direction, bounded in absolute value by a constant times its $L^1(w\,dv)$ norm. By minimality it dominates the functional $A_jh\mapsto-2\lambda_i\langle z_i,h\rangle$. Considering both signs of $h$ when $A_jh=0$ proves this functional is well defined. Hahn–Banach extends it to the whole output space and $L^1$ duality represents it by $\sigma_i\in L^\infty(w\,dv)$. Fubini, justified by the same weighted bound, gives

$$
 f_i(x)=1-\frac1{2\lambda_i}\int_0^\infty w(v)\sigma_i(v)F_j(v-x)\,dv .
\tag{1}
$$

Equation (1) gives bounded continuous representatives on $[0,\infty)$ for both endpoints. The bound $v+\sqrt v\|z_j\|_2$ for $|F_j(v-x)|$ holds for all $x\ge0$, and $F_j$ is continuous. The representatives vanish on $[0,s)$. Extend them by zero to the negative half-line. The antiderivatives $F_j$ are now continuously differentiable on the line. Differentiating (1) under the integral gives a bounded continuous derivative. At every subsequent order, the zero interval makes the extension of every derivative already obtained smooth across zero to that order. Dominated differentiation gives, inductively,

$$
 \|f_i^{(k)}\|_\infty\le\frac{\|\sigma_i\|_\infty}{\lambda_i}\|f_j^{(k-1)}\|_\infty
 \qquad (k\ge1),
$$
using $\int_0^\infty w(v)\,dv=2$. Thus the order-$k$ bound is $MC^k$ for $M=\max_i\|f_i\|_\infty$ and $C=\max_i\|\sigma_i\|_\infty/\lambda_i$. All derivatives vanish at zero. Taylor's theorem gives $|f_i(x)|\le M(Cx)^k/k!$ for every $x\ge0$ and $k\ge1$. It follows that $f_i\equiv0$, contradicting $f_i-1\in L^2(0,\infty)$.

Now fix $0\le B_1<B_2$. Take a real minimizer at $B_1$. It uses all of $B_1$, since any slack could fund a positive delay that strictly lowers the norm. Delay each endpoint by $(B_2-B_1)/2$. This pair has energy $B_2$ and norm $e^{-(B_2-B_1)/2}m(B_1)$. Equality with $m(B_2)$ would make it a real minimizer with two positive delays, which the preceding argument excludes. This proves strict descent. The limit equals the unrestricted infimum by the definition of $m$ and saturation of each finite budget. For any fixed $B$ and a pair with energy $b=B(z)\le B$, its normalized norm satisfies $e^{b/2}J(R_z)\ge e^{b/2}m(b)\ge e^{B/2}m(B)$, strictly above the limit. Hence every minimizing sequence eventually exceeds each finite budget.

**Consequence for actual bandwidth.** In either error model, let $r_n\downarrow0$ and take kernels of moment at most $r_n$ whose arithmetic norms divided by $S(r_n)$ tend to the unrestricted coefficient for a fixed height or for one kernel across all heights. Their actual bandwidths $A_n$ satisfy $A_n-c/r_n\to\infty$. Otherwise a subsequence has bounded shifts, and the [bounded-shift characterization](#ou-zeta-finite-cutoff-profiles) gives a further subsequence with limiting shift $\delta<\infty$ and a real output $R_z$ with $B(z)\le\delta$. For the fixed-height objective its normalized cost limit is $e^{\delta/2}J(R_z)/(\pi c^2)$. For the [all-height objective](#ou-zeta-all-height-precision) the same formula has the prefactor $2/(\pi c^2)$ in place of $1/(\pi c^2)$. In either case $e^{\delta/2}J(R_z)\ge e^{\delta/2}m(\delta)>\lim_{B\to\infty}e^{B/2}m(B)$, a contradiction.

## The exact nonnegative Laplace extremum {#ou-zeta-nonnegative-laplace}

For real nonnegative $P(y)=b\sqrt{y_+}+h(y)$ with $h\in\mathcal X$, put $L(P)=\int_0^\infty e^{-y/2}P(y)\,dy$, $L_0=b\sqrt{2\pi}=\sqrt{8c}$ and $L_*=L_0/2$. The exact energy minimum at a prescribed $L>0$ is
$$
 \min_{P\ge0,\ L(P)=L} E(h)=
 \begin{cases}
 c(1+2\log(L_*/L)),&0<L\le L_*,\\
 (L-L_0)^2/2,&L\ge L_*.
 \end{cases}
$$
The minimizer is unique at each fixed $L$. In particular the minimum of $e^{E(h)/(2c)}L(P)$ is $\sqrt{2ec}$, with equality exactly for the nonnegative delays of
$$
 P_*(y)=b\sqrt y\left[1-\int_0^1 e^{-y(1-v^2)/2}\,dv\right]\quad(y>0),
 \qquad P_*(y)=0\quad(y\le0).
$$

To prove this use the half-integral coordinates $P=\sqrt c\,\mathcal I(1+z)$, with real $z$. Write $\psi(y)=e^{-y/2}$ on the positive half-line. The Laplace transform of the half-integral kernel at $1/2$ is $\sqrt2$, so
$$
 L(P)=L_0+\sqrt{2c}\int_0^\infty \psi(y)z(y)\,dy,\qquad
 E(h)=c\|z\|_2^2.
$$
Absolute Fubini follows from Cauchy–Schwarz since $\psi$ has norm one, and $L(P)>0$ since $P=0$ would give $z=-1$ everywhere. For $L\ge L_*$, Cauchy–Schwarz gives the displayed energy lower bound, with equality uniquely for $z=[(L-L_0)/\sqrt{2c}]\psi$. Its coefficient is at least $-1$, so $1+z\ge0$ and $P\ge0$. At $L=L_*$ this gives $z_*=-\psi$. Applying the half-integral to $1-\psi$ gives the stated $P_*$ by the substitution $t=y(1-v^2)$, with energy $c$ and Laplace value $L_*$.

For $0<L<L_*$, let $s=2\log(L_*/L)>0$ and $z_s=-1$ on $(0,s)$, $z_s(y)=-e^{-(y-s)/2}$ for $y>s$. It gives $P_s=P_*(\cdot-s)$, the required Laplace value, and energy $c(1+s)$. For any competing real $z$ of the same $L$, $\langle\psi,z-z_s\rangle=0$. Thus
$$
 \langle z_s,z-z_s\rangle
 =\int_0^s \bigl(e^{(s-y)/2}-1\bigr)(1+z(y))\,dy\ge0.
$$
The inequality uses the full positivity constraint $P\ge0$, which need not force $1+z\ge0$. To see it, denote by $\mathcal I_{s-}$ the right-sided half-integral on $(0,s)$, that is, $(\mathcal I_{s-}f)(y)=\pi^{-1/2}\int_y^s f(t)/\sqrt{t-y}\,dt$. The weight $w(y)=e^{(s-y)/2}-1$ satisfies $w=\mathcal I_{s-}\eta$ with $\eta=\mathcal I_{s-}(-w')\ge0$, by the beta integral and $w(s)=0$. Fubini then makes the last integral equal to $\int_0^s\eta(y)(\mathcal I(1+z))(y)\,dy\ge0$. All these pairings are on the bounded interval with integrable kernels, locally square-integrable controls and bounded $\eta$. Expanding squared norms now gives $E(h)\ge E(h_s)+c\|z-z_s\|_2^2$. In particular $E(h)\ge E(h_s)$ with equality only at $z_s$. This proves the two branches. On the first branch $0<L\le L_*$ the exponential Laplace objective is constant. For $L\ge L_*$ its logarithm is $(L-L_0)^2/(4c)+\log L$, with derivative $(L-L_*)^2/(2cL)$, strictly positive for $L>L_*$. This proves all equality cases.

For two nonnegative profiles, Tonelli gives $\int_0^\infty e^{-v/2}Q_h(v)\,dv=L(P_+)L(P_-)$. It follows that
$$
 \min_{P_\pm\ge0}e^{(E(h_-)+E(h_+))/(2c)}\int_0^\infty e^{-v/2}Q_h(v)\,dv=2ec,
$$
with precisely the two independently delayed copies of $P_*$. Therefore the nonnegative-profile coefficient has lower bound $16e/(\pi^3c^2)$, by the phase average. The pair $P_*=P_+=P_-$ gives an upper bound for the full fixed-height coefficient even more precisely. In the control coordinates take $z_\pm=-e^{-y/2}$ and write $R_0(v)=v^2/2$ for the canonical value. Then $R_z=R_0*k$ where $k(v)=v e^{-v/2}/4$ for $v\ge0$ (zero otherwise), since $1-e^{-y/2}$ is the convolution of the positive constant function with $(1/2)e^{-y/2}$. Consequently $e^{-v/2}R_z=(e^{-v/2}R_0)*(e^{-v/2}k)$. For nonnegative integrable $a,k$ the free-phase translation identity gives $\mathcal V_T(a*k)\le\|k\|_1\mathcal V_T(a)$ by averaging translations. Here $\|e^{-v/2}k\|_1=1/4$ and $B=2$. Thus
$$
 \mathcal C_T^{\rm finite}\le\frac e4 C_T^{\rm can}
 =\frac{2eH_T}{\pi c^2}.
$$
The two nonnegative profiles are realized by the symmetric recovery construction at minimum shift $\delta=2$. Their correction $h_*=P_*-b\sqrt{y_+}$ lies between $-b\sqrt{y_+}$ and zero. Multiplying $-h_*/b$ by compact truncations with strict barrier factor $1-1/j$ gives the nonnegative-factor witnesses of the preceding section, converging in energy. For the resulting exact-moment Schwartz recovery family, the uniform boundary polynomial envelope and the PNT without sine factors give prime amplitude divided by $S(r)$ tending to $e\,c^{-3}\int e^{-v/2}Q_h(v)dv=2e/c^2$. Each actual sine difference is bounded by two and higher prime powers contribute $O(\log A)$ uniformly in the endpoints. Hence
$$
 \limsup_{r\downarrow0}\frac{\sup_{T\ge1}I_T^m(r)}{S(r)}
 \le \frac{4e}{\pi c^2}
 =\frac e4\,\frac{16}{\pi c^2}.
$$
The lower bound from the Laplace minimum applies to the nonnegative-profile subclass. Equality of that subclass's fixed-height optimum with the full complex optimum remains open.

## One kernel across all heights {#ou-zeta-all-height-precision}

Define
$$
 J^m(r)=\inf_{\substack{K\ {\rm admissible}\\ m(K)\le r}}\sup_{T\ge1}M_T^m(K),
 \qquad C_{\rm all}=\frac2{\pi c^2}
 \inf_{\substack{z_\pm\in L^2(0,\infty)\\R_z\ {\rm real}}}
 e^{B/2}\int_0^\infty e^{-v/2}|R_z(v)|\,dv.
$$
The two error models have $\lim_{r\downarrow0}J^m(r)/S(r)=C_{\rm all}$. The infimum in the definition of $C_{\rm all}$, if restricted to two nonnegative profiles $P_\pm$, equals $4e/(\pi c^2)$ and is attained. In the full real-output complex class it is strictly smaller. Here the same kernel is used at all heights.

**Arithmetic localization.** For a fixed admissible kernel put $P(K)=\sum_p p^{-1/2}|F(\log p)|$ and $H(K)=\sum_{p,k\ge2}p^{-k/2}|F(k\log p)|/k$. Both sums are finite. Then
$$
 \frac2\pi P(K)\le \sup_T M_T^{\rm ind}(K)
 \le \frac2\pi P(K)+\frac2\pi H(K),\qquad
 \sup_T M_T^{\rm sh}(K)\ge \frac2\pi P(K)-\frac2\pi H(K).
$$
The logarithms of the finitely many primes entering $P(K)$ have no nontrivial integral relation by unique factorization. Their continuous torus flow is dense and visits any open box relatively densely by compactness. The two allowed endpoint intervals both have lengths tending to infinity as $T\to\infty$. Hence their phases on all the finitely many primes can simultaneously approach the two prescribed sine extrema $+1,-1$, giving the prime-only lower bound. In the shared model the reverse triangle inequality subtracts the higher-power amplitude. Both upper bounds follow pointwise from $|\sin a-\sin b|\le2$.

For any sharp-order competitor with $\sup_TM_T^m(K)\le C_0S(r)$, the earlier first-harmonic estimate at even one fixed height and the higher-power estimate at $a=c/r-1$ give $H(K)=O(\log(1/r))$, uniformly in the original bandwidth. Therefore its all-height norm differs from $2P(K)/\pi$ by $o(S(r))$, for either model. A near minimizer of $J^m$ is sharp-order by the already-established uniform smooth witnesses.

Apply the positive-cutoff localization proof with $A=c/r,\,a=A+R,\,\omega=e^{-R/6}$. Its tail estimate and repair are identical and yield a probability density of moment at most $r$ and actual bandwidth at most $A+R+C\omega+o(1)$. The cost comparison is simpler here. Use the same finite strip and replace the sine difference by one throughout. The convolution and dilation change the prime integral weight including its Jacobian by at most $e^{C\omega}(1+o(1))$. The positive correction has bounded low-frequency support, the low primes are $o(S(r))$, and PNT interpolation on the finite strip gives $o_R(S(r))$. This proves $P(K')\le e^{C\omega}P(K)+o_R(S(r))$, including the same final Schwartz approximation. The latter changes finitely many Fourier coefficients and so can preserve this inequality with an additional $o(S(r))$. The localized bandwidth makes its higher-power sum $O(\log A)$, so the all-height cost has the same multiplicative error bound. The comparison uses only nonoscillatory weights, uniformly over the original endpoint ranges.

The bounded-shift profile theorem, applied at a fixed cutoff shift $\delta$, gives prime amplitude normalized by $S(r)$ tending to $e^{\delta/2}c^{-3}\int e^{-v/2}|Q_h(v)|\,dv$, by the same global polynomial envelope and nonoscillatory PNT. Here $Q_h=cR_z$, and the all-height norms of both models converge to $2/\pi$ times that value by the preceding comparisons. The energy constraint gives $B\le\delta$, so every such subsequential cost is at least $C_{\rm all}$. Localizing an unrestricted near-minimizer, taking $r\to0$ at fixed $R$, and then $R\to\infty$ proves the lower limit. For the upper limit use the profile recovery for every real-output pair at $\delta=B$, for all sufficiently small $r$, and take the infimum. This proves the exact all-height coefficient for both models.

**Nonnegative versus signed profiles.** If $P_\pm\ge0$, the preceding exact Laplace theorem says $\inf e^{B/2}\int e^{-v/2}Q_h(v)\,dv=2ec$. Dividing by $c$ and inserting $2/(\pi c^2)$ proves the restricted optimum and the attained equality for the two copies of $P_*$ with delays.

### The all-height budget transition {#ou-zeta-all-height-budget-transition}

Put $m_\infty(B)=\min_{B(z)\le B}\int_0^\infty e^{-v/2}|R_z(v)|\,dv$, where the controls have real output and $B(z)$ is their total dimensionless energy. The finite-budget compactness argument also applies to this weighted $L^1$ norm.

**Budget transition.** For $0\le B\le2$,
$$
 m_\infty(B)=8(1-\sqrt{B/8})^2,
 \qquad z_+(t)=z_-(t)=-\sqrt{B/2}\,e^{-t/2}
$$
is the unique minimizing pair. As $h\downarrow0$,
$$
 m_\infty(2+h)=2-h+\frac{16\sqrt6}{5}h^{5/2}+o(h^{5/2}).
$$
For every minimizing pair at $B=2+2d^2$, the rescaled output $d^{-4}R_z(du)$ converges locally uniformly to $u^4/96-u^2/2$ on $u\ge0$.

Put $\psi(t)=e^{-t/2}$, $a_\pm=\|z_\pm\|_2$, $\ell_\pm=\int z_\pm\psi$, $\beta=a_+^2+a_-^2$, and $p=a_++a_-$. Absolute Fubini gives the signed integral
$$
 L(z)=\int_0^\infty e^{-v/2}R_z(v)\,dv
 =8(1+\ell_+/2)\overline{(1+\ell_-/2)} .
$$
For the budgets considered here $a_\pm\le\sqrt B<2$. Both factors before conjugation have positive real parts, so their real product after conjugation is positive. Using $|1+\ell_\pm/2|\ge1+\operatorname{Re}\ell_\pm/2\ge1-a_\pm/2$ gives
$$
 L(z)\ge8(1-a_+/2)(1-a_-/2)=4-\beta+(p-2)^2 .
$$
If $B\le2$, then $p\le\sqrt{2B}\le2$. Thus $L(z)\ge4-B+(2-\sqrt{2B})^2=8(1-\sqrt{B/8})^2$. Equality forces $\beta=B$, $a_+=a_-$ and $z_\pm=-a_\pm\psi$. These controls have $1+z_\pm\ge0$, so their output is nonnegative and attains the bound.

For $B=2+2d^2$ try $z_\pm=-(1\pm d)\psi$. Then $L(z)=4-B$ and $R_z=R_*-d^2U$, with $R_*$ and $U$ the triangle integrals of $(1-\psi(x))(1-\psi(t))$ and $\psi(x)\psi(t)$, respectively. For $v\le1$, $R_*(v)\ge v^4/384$ follows from $1-\psi(t)\ge t/4$, and $U(v)\le v^2/2$. For $v\ge1$, $R_*(v)\ge1/384$ and $U(v)\le4$. The negative part is therefore supported in $[0,14d]$ for small $d$. On compact $u$-intervals,
$$
 d^{-4}\bigl(R_*(du)-d^2U(du)\bigr)\longrightarrow
 q(u)=u^4/96-u^2/2.
$$
This follows by substituting $x=dx'$, $t=dt'$ in the triangle integral and expanding $\psi$. Since $\int e^{-v/2}|R_z|=L(z)+2\int e^{-v/2}(-R_z)_+$, the trial gives $m_\infty(B)\le4-B+2d^5\int_0^\infty(-q)_++o(d^5)$.

For any minimizer the same estimate shows $B-\beta=O(d^5)$, $(p-2)^2=O(d^5)$ and $L(z)-8(1-a_+/2)(1-a_-/2)=O(d^5)$, as each is a nonnegative part of the excess over $4-B$. Both lower factors stay bounded away from zero, so the product gap implies $\operatorname{Re}\ell_\pm+a_\pm=O(d^5)$. Thus $\|z_\pm+a_\pm\psi\|_2^2=2a_\pm(\operatorname{Re}\ell_\pm+a_\pm)=O(d^5)$. Also $(a_+-a_-)^2=2\beta-p^2=4d^2+O(d^{5/2})$. After interchanging the controls if needed, $a_\pm=1\pm d+o(d)$. The interchange conjugates the output and hence preserves it. Under the rescaling $x\mapsto dx$, the factors $d^{-1}(1+z_\pm(dx))$ converge in local $L^2$ to $x/2\mp1$, since their errors relative to the exponential approximations are $O(d^{-3/2}d^{5/2})$ in $L^2$ on each compact interval. Cauchy–Schwarz on the triangles yields the stated locally uniform limit.

The negative part on the rescaled interval $[0,\sqrt{48}]$ gives the matching lower limit at order $d^5$, using $L(z)\ge4-B$. Now $2\int_0^{\sqrt{48}}(-q(u))\,du=128\sqrt3/5$. Replacing $d$ by $\sqrt{h/2}$ gives the expansion.

In particular $e^{(2+h)/2}m_\infty(2+h)=2e-eh^2/4+O(h^{5/2})$. The recovery in the all-height theorem therefore gives $C_{\rm all}<4e/(\pi c^2)$.

### Exponential tails and finite grid approximation {#ou-zeta-all-height-exponential-tails}

**Written derivation.** Let $J(R)=\int_0^\infty e^{-v/2}|R(v)|\,dv$. Fix $B>0$ and let $L=6B$. Every real minimizing pair for $m_\infty(B)$ has $z_i(x)=a_i e^{-x/2}$ on $x\ge L$ in its continuous representative. Let $m_{\infty,N}(B)$ use the same energy constraint and require the controls to be constant on the $N$ equal cells of $[0,L)$ and exponential on $[L,\infty)$. With $p_B=e^{-L/2}(L^2+4L+8)/6$ and $M_B^+=2(1+(4+\sqrt{2\pi B})/p_B)/p_B$,

$$
0\le m_{\infty,N}(B)-m_\infty(B)\le4(2+\sqrt B)M_B^+(L/N)^2.
$$

For an endpoint $i$ with positive energy, the one-endpoint argument in [strict budget descent](#ou-zeta-strict-budget-descent) gives a multiplier $\lambda_i\ge J(R_z)/2$. With $F_j(y)=\int_0^y(1+z_j(t))\,dt$ on $y>0$ and zero on $y\le0$, stationarity yields

$$
z_i(x)=-(2\lambda_i)^{-1}\int_0^\infty e^{-v/2}\sigma_i(v)F_j(v-x)\,dv.
$$

The linear functional represented by $\sigma_i$ is dominated by the right directional derivative of $J$ at $R_z$. Testing both signs of every direction gives $\|\sigma_i\|_\infty\le1$. Testing $R_z$ and $-R_z$ gives $\int e^{-v/2}\sigma_i R_z=J(R_z)$, hence $\sigma_i=1$ almost everywhere on $R_z>0$. The triangle bound gives $R_z(v)\ge v^2/12$ for $v\ge L$, and integration gives $J(R_z)\ge p_B$. For $x\ge L$ only $v>x$ contributes in the identity, where $\sigma_i=1$. Substitution of $u=v-x$ gives the exponential tail. A zero-energy endpoint is zero as a control.

From the same identity and $|F_j(y)|\le y+\sqrt{By}$ for $y>0$ one obtains $\|1+z_i\|_\infty\le1+(4+\sqrt{2\pi B})/p_B$. Hence $F_j$ is Lipschitz on the line and the stationarity identity makes $z_i$ Lipschitz with constant at most $M_B^+$. Replace each control on every cell by its mean and keep its tail. This reduces energy. Each difference $h$ has primitive $H$ that vanishes at each cell boundary and beyond $L$, with $\|H\|_\infty\le M_B^+(L/N)^2$. With the other endpoint fixed, integration by parts writes the output difference as $\int_0^v H(x)(1+z_j(v-x))\,dx$. Its weighted norm is at most $2(2+\sqrt B)\|H\|_\infty$, by Fubini and Cauchy–Schwarz. The two replacements give the displayed estimate, using the same energy bound for the projected control. A minimum exists in this finite-dimensional space by compactness.

For every feasible pair the absolute objective is the signed Laplace product $2\prod_i\int_0^\infty e^{-x/2}(1+z_i(x))\,dx$ plus $2\int_0^L e^{-v/2}(-R_z(v))_+\,dv$. On $[0,L]$ the step profiles are sums of translated step functions, so $R_z$ is a sum of $(v-kL/N)_+^2/2$ terms with real coefficients. This gives a continuous piecewise quadratic function there.

### An effective enclosure of the all-height coefficient {#ou-zeta-all-height-effective}

Write $G=\pi c^2 C_{\rm all}/2$, $c=c_*$, $g(B)=e^{B/2}m_\infty(B)$. Thus $G=\inf_{B\ge0}g(B)$, with $0<G\le 2e<6$, and $1\le c<3$. Write $S(r)=r^3 e^{c/(2r)}$.

**Written derivation.** Put $C=480$. For every $R\ge1$, let $\omega=e^{-R/6}$. Whenever $B\ge R+C\omega$,

$$
 G\le g(B)\le \exp(C\omega)G.
$$

Take a sequence $r\downarrow0$ of admissible all-height near minimizers of the independent objective. The all-height coefficient theorem and the prime-power comparison imply $P(K)/S(r)\to G/c^2$, with $P(K)=\sum_p p^{-1/2}|F(\log p)|$. Hence eventually $P(K)\le6S(r)/c^2$. Put $A=c/r$, $a=A+R$ and $D=\int_{|u|>a}|F(u)|du$. Apply the Stieltjes PNT estimate from the Fourier-tail proof to $|F|$ on $[a,\infty)$, using the moment bound $|F'|\le r$ and $u e^{-u/2}\le a e^{-a/2}$ for $u\ge a\ge3$. This gives $D\le 2 a e^{-a/2}P(K)+O(e^{-\kappa\sqrt a})$ with $\kappa>0$. At fixed $R$, division by $r^2 e^{-R/2}$ gives limsup at most $12/c\le12$, so eventually $D\le16r^2\omega^3$. The PNT remainder only enters this limit with $R$ fixed.

Write $s=36\omega$ for the smoothing bandwidth. Let $w(x)=\operatorname{sinc}^4(x/4)$, where $\operatorname{sinc}x=\sin x/x$ and $\operatorname{sinc}0=1$. Its Fourier probability density $\phi$ is the convolution of four uniform densities on $[-1/4,1/4]$. Thus $0\le w\le1$ and $1-w(x)\le |x|$. For every $0\le j\le4$, the derivative $\phi^{(j)}$ is a finite measure of total variation at most $4^j$, by differentiating $j$ of the four factors. Let $\chi$ be the convolution of the indicator of $[-a-3s/2,a+3s/2]$ with four uniform probability densities on $[-s/8,s/8]$. Then $0\le\chi\le1$, it is one on $[-a-s,a+s]$, its support is inside $[-a-2s,a+2s]$, and $\|\chi^{(j)}\|_\infty\le(8/s)^j$ for $j\le4$.

For $G_0=F*\phi_s$ with $\phi_s(u)=s^{-1}\phi(u/s)$, set $E=\mathcal F^{-1}_{\rm ang}((1-\chi)G_0)$, with inverse factor $1/(2\pi)$. Since $(1-\chi)$ kills the convolution of the part of $F$ on $[-a,a]$, the residual transform has $L^1$ norm at most $D$ and fourth weak derivative $L^1$ norm at most $12^4 D/s^4$. This uses Young's inequality for finite measures and the product rule. Put $\eta=s/12=3\omega$. The two Fourier bounds give $|E(x)|\le D/[\pi(1+(\eta x)^4)]$, using $\min(1,s^{-4})\le2/(1+s^4)$. It follows that $\int|x||E(x)|dx\le D/(2\eta^2)$. The residual transform vanishes at zero, so $\int E=0$.

Use $b(x)=\operatorname{sinc}^4x+\operatorname{sinc}^4(x-\pi/2)+\operatorname{sinc}^4(x+\pi/2)$. For $|x|\ge\pi/4$, the smaller shifted absolute argument is at most $|x|$. The sine and shifted cosine terms therefore give $b(x)\ge(\sin^4x+\cos^4x)/|x|^4\ge1/(2|x|^4)$, with the continuously extended value at zero shifted argument. For $|x|\le\pi/4$, concavity of sine gives $\operatorname{sinc}^4 x\ge64/\pi^4>1/2$. Hence $b(x)\ge1/[2(1+x^4)]$. Integrating $\operatorname{sinc}^4x\le\min(1,|x|^{-4})$ gives mass at most $8/3$ and first absolute moment at most $2$ per unshifted term. The triangle inequality gives $\int |x|b(x)dx\le6+8\pi/3<17$. Its Fourier transform has support in $[-4,4]$.

The repaired density before normalization is

$$
 Q(x)=K(x)w(sx)-E(x)+D b(\eta x).
$$

It is nonnegative since $\pi>2$. Its mass $N_0$ is at least $1-rs$ and tends to one because the only positive mass correction is at most $8D/\eta$. Its unnormalized moment is at most $r+18 D/\eta^2$. Its transform is $\chi G_0+D\widehat{b(\eta\cdot)}$ and supported on $[-a-2s,a+2s]$ for small $r$. Normalize and then dilate by $q=\max(1,m(Q/N_0)/r)$ to restore the moment bound. For $rs\le1/2$,

$$
 q-1\le 2rs+36D/(r\eta^2)\le136r\omega.
$$

Consequently the bandwidth is at most $A+R+C\omega+o(1)$ at fixed $R$, because $2s=72\omega$ and $136c\le408$.

The additive term has bounded low-frequency support. The primes with $\log p<A/2$ contribute $O(e^{A/4})=o(S(r))$ for the normalized repaired law. For primes above $A/2$, use the finite-strip Stieltjes PNT comparison with $W(u)=e^{u/2}/u$. Both original and repaired laws have characteristic functions bounded by one with Lipschitz constant at most $r$. On any strip $[A/2-O_R(1),A+O_R(1)]$, the test $W|F|$ and its Lipschitz bound are $O_R(e^{A/2})$. The PNT remainder is consequently $o_R(S(r))$ on all subintervals there, using length $O_R(A)$, including endpoints. In the repaired integral discard $\chi\le1$ and then average the convolution shifts $|t|\le s$. The substitution $u=q(v+t)$ puts the original factor $|F(v)|$ on a strip of the same form, with $|u-v|\le444\omega+o(1)$. The exact Jacobian factor is $qW(u)/W(v)=(v/(v+t))\exp((u-v)/2)\le e^{C\omega}(1+o(1))$, uniformly there. Interpolating the original integral with no oscillatory factor gives at most $P(K)+o_R(S(r))$, since the summands are nonnegative. This proves $P(K')\le e^{C\omega}P(K)+o_R(S(r))$. The repaired law can be made Schwartz by multiplying it at each fixed $r$ by the positive bandlimited Schwartz window tending to one used in the original localization lemma, renormalizing and dilating to restore the moment. Choose the window parameter so that the changes in bandwidth and $P$ are $o(1)$ and $o(S(r))$, respectively. This is possible by dominated convergence, continuity of the transform and finitely many primes within a fixed enlarged cutoff at that $r$.

Apply the [bounded-shift characterization](#ou-zeta-finite-cutoff-profiles) to a subsequence of these repaired laws. It gives a limiting shift $\delta\le R+C\omega$ and output $R_z$ with energy at most $\delta$, such that the normalized prime amplitude tends to $e^{\delta/2}J(R_z)/c^2$. Thus $g(B)\le g(\delta)\le e^{\delta/2}J(R_z)\le e^{C\omega}G$ for $B\ge R+C\omega$. Here $g$ is nonincreasing by exact delay. Its limiting value is $G$.

**Finite enclosure.** For such a $B>0$, put $L=6B$, $\Delta=L/N$ and

$$
 p_B=e^{-L/2}(L^2+4L+8)/6,\qquad M_B^+=2(1+(4+\sqrt{2\pi B})/p_B)/p_B.
$$

Use the $N$ step controls and exact exponential tail from the preceding exponential-tail argument. Parametrize each step with an $L^2$-normalized cell indicator and the tail by $e^{-(x-L)/2}\mathbf1_{x\ge L}$, also of norm one. The two control vectors have total squared norm at most $B$ in dimension $d=2N+2$. Let $V=V(B,N,h)$ be the minimum of $J$ over points of $h\mathbb Z^d$ in the energy ball, with $h>0$. Then, for

$$
 \mathcal E=4(2+\sqrt B)\big(M_B^+\Delta^2+h\sqrt{2N+2}\big),
\qquad
 e^{-C\omega}e^{B/2}(V-\mathcal E)\le G\le e^{B/2}V.
$$

Indeed $0\le m_{\infty,N}(B)-m_\infty(B)\le 4(2+\sqrt B)M_B^+\Delta^2$. For two real pairs in the energy ball, telescope the difference in their triangular outputs by changing one factor at a time. The weighted $L^1$ norm of each such difference is at most $2(2+\sqrt B)\|\Delta z_i\|_2$, by absolute Fubini on the triangle, $\|e^{-x/2}\|_2=1$ and $\int e^{-x/2}|1+z_j(x)|dx\le2+\sqrt B$. Their objective values therefore differ by at most $4(2+\sqrt B)$ times the Euclidean vector distance. Rounding each coordinate of a finite-dimensional minimizer toward zero to a multiple of $h$ stays in the ball and changes its vector by at most $h\sqrt d$. Hence $m_\infty(B)\in[V-\mathcal E,V]$, and the budget bound gives the asserted enclosure.

Given rational accuracy $\varepsilon>0$, one may choose an integer $R$ with $C\omega<1$ and $6(e^{C\omega}-1)<\varepsilon/4$, take $B=R+1$, then choose $N$ and rational $h$ with $e^{B/2}\mathcal E<\varepsilon/4$. These choices use only explicit constants. The exact finite-dimensional formula in the tail proposition makes every $J$ value an elementary integral over finitely many polynomials of degree at most two and the exponential weight. Equivalently, integrate the continuous piecewise quadratic negative part on $[0,L]$ by certified quadrature with the computable Lipschitz bound from the polynomials. The signed integral is an explicit Laplace product. Thus $V$ can be evaluated to any certified accuracy by finite enumeration. If $V_-\le V\le V_+$ with $e^{B/2}(V_+-V_-)<\varepsilon/4$, replacing $V$ by these bounds gives enclosure width at most $6(e^{C\omega}-1)+e^{B/2}\mathcal E+e^{B/2}(V_+-V_-)$ before outward rounding. This proves computability of the dimensionless constant $G$.

### The Cauchy normalization is computable {#ou-zeta-cauchy-computability}

Let $I=[-1/2,1/2]$ and let $c_*$ be the infimum of $\int|\xi||\widehat u(\xi)|^2d\xi$ over unit $L^2$ functions supported on $I$, with the unitary angular Fourier transform. For $M\ge1$ replace $|\xi|$ by $\min(|\xi|,M)$, and denote the infimum by $c_M$. Then $c_M=M-\lambda_{\max}(T_M)$, where $T_M$ is the positive integral operator on $I$ with kernel

$$
 k_M(x-y)=\frac{1-\cos(M(x-y))}{\pi(x-y)^2},\qquad k_M(0)=\frac{M^2}{2\pi}.
$$

This follows by Fourier inversion of $(M-|\xi|)_+$. The kernel is Lipschitz with constant at most $M^3/(6\pi)$ by bounding the derivative of its Fourier integral. Approximate it by its values at the centers of the two cells in a uniform partition of $I$ of mesh $h$. The resulting operator differs in norm by at most $hM^3/(6\pi)$ since $|I|=1$. Its matrix in the normalized cell basis has entries $h k_M(x_i-x_j)$, and its largest eigenvalue is computable to arbitrary accuracy. For example, maximizing its quadratic form over a rational net of the unit ball with a norm error bound gives interval certificates. This computes $c_M$.

The numbers $c_M$ increase to $c_*$. To see convergence, take unit competitors $u_M$ whose clipped energy is at most $c_M+1/M$. For $M\ge K\ge1$, their Fourier tails outside $[-K,K]$ have squared mass at most $(c_*+1)/K$. Spatial support in $I$ and the Fourier tail bound give uniform continuity under translation for the sequence $M\to\infty$, by Plancherel and splitting the frequency integral at $K$. The $L^2$ compactness criterion then gives a subsequence converging strongly to a unit function supported on $I$. Finitely many initial competitors do not affect compactness. Passing to the limit in each fixed clipped form and then increasing the clipping level shows its unclipped energy is at most $\lim c_M$. This proves the convergence and supplies certified lower approximations.

For upper approximations, use nonzero finite linear combinations of the normalized sine basis with coefficients in $\mathbb Q+i\mathbb Q$ on $I$, extended by zero, and divide their energies by their squared norms. Such functions are form-dense in the supported $H^{1/2}$ space. Indeed, shrink the support by a dilation approaching the identity and then mollify. The resulting compactly supported smooth functions are approximated in $H^1_0(I)$ by finite sine sums, whose coefficients can then be approximated in $\mathbb Q+i\mathbb Q$. For each finite sine combination the Fourier integral over a bounded interval is computable, and the omitted energy outside $[-K,K]$ is at most $\|u'\|_2^2/K$ by Plancherel. Thus upper and lower approximations can be interleaved until their gap is below any prescribed rational accuracy. Together with the certified dimensionless enclosure, and $c_*\ge1$, this proves computability of $C_{\rm all}=2G/(\pi c_*^2)$ itself.

### Certified numerical bounds {#ou-zeta-all-height-numerical-bounds}

Write $G=\pi c^2 C_{\rm all}/2$ as above. The prime amplitude lower bound and an explicit trial control give

$$
\frac{4\pi}{9}\le G<\frac{53931}{10000}.
$$

For the lower bound, [integration over nearby prime cutoffs](#ou-zeta-prime-explicit-prefactor-lower) gives $\liminf P(K_r)/S(r)\ge24\kappa_*$ uniformly over admissible laws of moment at most $r$. Apply this to an all-height minimizing sequence. The all-height prime-power comparison gives $P(K_r)/S(r)\to G/c^2$. Consequently $G\ge24c^2\kappa_*\ge4\pi/9$.

For the upper bound, use the real controls $z_\pm(x)=-p_\pm(x)e^{-x/2}$. The polynomials $p_\pm$ have ascending coefficient rows

$$
10^{-5}\begin{pmatrix}
100175&84931&-20685&1915&-57\\
100149&71687&-25145&3212&-131
\end{pmatrix}.
$$

The energy is $B=22158001689/5000000000$. Since $6B<27$, the triangle bound gives $R_z(v)>0$ for $v\ge27$. Each convolution of $x^i e^{-x/2}$ and $x^j e^{-x/2}$ equals $e^{-v/2}v^{i+j+1}i!j!/(i+j+1)!$. Integrating once more and including the two linear terms writes $R_z(v)=P(v)+e^{-v/2}Q(v)$ with rational polynomials. With $W(v)=e^{-v/2}R_z(v)$, the trial cost is $e^{B/2}$ times the signed Laplace product plus $2e^{B/2}\int_0^{27}(-W(v))_+\,dv$.

On each cell $[a,b]$ of length $h=1/512$, bound $|W''|$ by $M$ using interval Horner evaluation of its polynomial factors. Linear interpolation has error at most $M(v-a)(b-v)/2$. Convexity of the negative part thus bounds its cell integral by the endpoint trapezoid plus $Mh^3/12$. The replay uses rational Taylor bounds for the exponentials and outward rounding on the scale $10^{24}$. It gives the trial cost at most $269654262960917162403479/50000000000000000000000<53931/10000$. [Rational replay](https://github.com/the-omega-institute/trureturing-experiments/blob/5f2bfb31edffc44d50899b6349186879cfa5b9f5/experiments/prime-all-height-bound/verify.py)

Using $2.3154<c<2.3156$ and $3.14159<\pi$ gives $0.16577<C_{\rm all}<0.64043$.

### Positive prime amplitude in finite frequency intervals {#ou-zeta-all-height-positive-tail}

Let $A=c/r$ and take admissible kernels $K_r$ of moment at most $r$ with $\sup_{T\ge1}M_T^m(K_r)/S(r)\to C_{\rm all}$ for either error model $m$. For every fixed $R\ge0$, there is a finite $L>R$ such that
$$
\liminf_{r\downarrow0}\frac{1}{S(r)}\sum_{A+R\le\log p<A+L}p^{-1/2}|F_r(\log p)|>0.
$$
Here $F_r=\widehat K_r$. In particular $R=1/8$ and $L=52$ give a lower bound $4e^{1/16}/(c\,3840^3)$.

Write $D_r(a)=\int_{|u|>a}|F_r(u)|\,du$ and $H_r(a)=\sum_{\log p\ge a}(\log p)p^{-1}|F_r(\log p)|$. For fixed $R,\omega$ with $\omega>0$, suppose $D_r(A+R)\le16r^2\omega^3$ along a subsequence. The [explicit positivity repair](#ou-zeta-all-height-effective) uses this tail bound with smoothing widths $36\omega$ and $3\omega$. Its estimates apply for independent $R,\omega$ once the tail bound holds. The repaired kernels have moment at most $r$, cutoff at most $A+R+480\omega+o(1)$, and prime amplitude at most $e^{480\omega}P(K_r)+o(S(r))$. The all-height prime-power comparison gives $c^2P(K_r)/S(r)\to G$. Along a further subsequence the repaired cutoff shift tends to $\delta\in[0,R+480\omega]$. Its normalized prime cost multiplied by $c^2$ tends to $e^{\delta/2}J(R_z)$ for controls of energy at most $\delta$. This cost is at least $g(\delta)\ge g(R+480\omega)$.

Consequently, if $e^{-480\omega}g(R+480\omega)>G$, then
$$
\liminf_{r\downarrow0}D_r(A+R)/r^2\ge16\omega^3.
$$
Such an $\omega$ exists since $g(R)>G$ by strict descent and $g$ is right-continuous. For continuity, scale a real minimizer at budget $B+h$ by $\sqrt{B/(B+h)}$. The pair changes in $L^2\oplus L^2$ by at most $\sqrt{B+h}-\sqrt B$, and its output norm changes by at most $4(2+\sqrt{B+h})$ times this distance. This yields right continuity of the minimum and of $g$, including at $B=0$. For rational $R$, the certified finite-budget and unrestricted enclosures allow a search over rational $\omega$ and increasing accuracy until the strict comparison is verified.

At each fixed offset $L$, the prime-measure comparison gives $H_r(A+L)=D_r(A+L)/2+o(r^2)$. Since $W(a)=e^{a/2}/a$ increases for $a>2$, $H_r(A+L)\le P(K_r)/W(A+L)$, so $\limsup D_r(A+L)/r^2\le (2G/c)e^{-L/2}$. Choose an integer $L>R$ with $12e^{-L/2}\le8\omega^3$, using $G<6$ and $c\ge1$. The Fourier mass between the two cutoffs has lower limit at least $8\omega^3$ after division by $r^2$. Subtract the two prime-measure comparisons and bound the weight ratio below by $W(A+R)$. The normalized prime sum in the displayed interval has lower limit at least $4\omega^3 e^{R/2}/c$. In particular, every vague subsequential limit of these normalized prime-amplitude measures in the coordinate $\log p-A$ has unbounded support to the right. For each threshold, test against a nonnegative compactly supported continuous function above the threshold that is one on the corresponding interval.

For $R=1/8$ and $\omega=1/3840$, the [exact budget curve](#ou-zeta-all-height-budget-transition) gives $e^{-480\omega}g(R+480\omega)=33/4-2\sqrt2>33/4-2(99/70)>5.3931>G$. For $L=52$, $e>27/10$ and $3\cdot3840^3<2(27/10)^{26}$ prove the required exponential comparison.

This also strengthens the arithmetic lower bound. The [nearby-cutoff estimate](#ou-zeta-prime-explicit-prefactor-lower) uses the boundary term at $A-U$ and the integral of $W'H_r$ from $A-U$ to $A$, giving $24\kappa_*$ after normalization and $U\to\infty$. The next interval $[A,A+R]$ contributes at least $(W(A+R)-W(A))H_r(A+R)$. The normalized lower limit of this term is $8\omega^3(e^{R/2}-1)/c$ or greater. Using the explicit $R,\omega$, $c\ge1$, and $\kappa_*\ge\pi/(54c^2)$ yields
$$
G\ge24c^2\kappa_*+8c\omega^3(e^{R/2}-1)\ge\frac{4\pi}{9}+\frac{1}{2\cdot3840^3}.
$$

### Weak limits of the prime-amplitude measures {#ou-zeta-all-height-measure-limits}

Under the near-optimality hypothesis above, put
$$
\mu_r=\frac{c^2}{S(r)}\sum_p p^{-1/2}|F_r(\log p)|\,\delta_{\log p-A},
\qquad
d\nu_z(t)=e^{t/2}|R_z(B(z)-t)|\,dt.
$$
The measures $\mu_r$ are asymptotically tight. Their possible weak limits over all near-optimal sequences are exactly the weak limits of $\nu_z$ along sequences of real-output controls with $e^{B(z)/2}J(R_z)\to G$. Every such limit has mass $G$ and unbounded support to the right. Weak convergence is tested against bounded continuous functions on $\mathbb R$.

Fix $R\ge1$, put $\omega=e^{-R/6}$, and apply the [positivity repair](#ou-zeta-all-height-effective) at $a=A+R$. Let $\mu'_r$ use the repaired law and the same center $A$. For nonnegative compactly supported Lipschitz $f$, write $f_d(t)=\sup_{|s-t|\le d}f(s)$. The repair gives
$$
\int f\,d\mu'_r\le e^{480\omega}\int f_{445\omega}\,d\mu_r+o(1).
$$
Indeed, insert $f(u-A)$ in the repaired prime integral. Its bounded Lipschitz norm preserves the $o(S(r))$ Stieltjes error on the finite strip. The low-frequency additive correction misses its support for small $r$. The substitution $u=q(v+t)$ after the convolution triangle bound moves frequencies by at most $444\omega+o(1)$, so the test is bounded by $f_{445\omega}(v-A)$. The weight ratio and normalization give at most $e^{480\omega}(1+o(1))$. The expanded test has the same Lipschitz constant bound, and the reverse Stieltjes estimate applies. At each fixed $r$, the final Schwartz approximation converges coefficientwise on a finite common prime set. Choose its parameter so that the sum of the absolute differences of the normalized weights is $o(1)$.

Take a subsequence with $\mu_r$ converging vaguely to $\mu$. At each fixed $R$, extract a further subsequence of the repaired laws. The bounded-shift profile theorem gives a limiting cutoff shift $\delta_R\in[0,R+480\omega]$ and control energy $B(z_R)\le\delta_R$. The repaired measures converge weakly to $\eta_R$ with density $e^{t/2}|R_{z_R}(\delta_R-t)|$. The local uniform Fourier-profile limit and the Stieltjes approximation give convergence on compact tests. The polynomial envelope against the exponential weight and the negligible primes below half the actual cutoff give total mass convergence. Write $\varepsilon_R=480\omega$, $m_R=\eta_R(\mathbb R)=e^{\delta_R/2}J(R_{z_R})\ge G$.

The test comparison passes to the subsequence limits. Increasing compact cutoffs to one gives $G\le m_R\le e^{\varepsilon_R}\mu(\mathbb R)$. Since $\mu_r(\mathbb R)\to G$, one also has $\mu(\mathbb R)\le G$. Sending $R\to\infty$ gives equality. If tightness failed, a subsequence would retain a fixed positive mass outside increasing compact intervals. Any vague limit of that subsequence would have mass strictly below $G$, by testing against compact cutoffs. This proves tightness.

For a compact Lipschitz test $0\le f\le1$, apply the comparison to $1-f$ by multiplying it by increasing compact Lipschitz cutoffs and using monotone convergence. Thus
$$
G-e^{\varepsilon_R}\mu((1-f)_{445\omega})
\le\eta_R(f)\le e^{\varepsilon_R}\mu(f_{445\omega}).
$$
The envelopes converge uniformly to the original tests. Along with $m_R\to G$, this gives $\eta_R\to\mu$ weakly. Let $s_R=\delta_R-B(z_R)$. The energy-centered law satisfies
$$
G\le\nu_{z_R}(\mathbb R)=e^{-s_R/2}m_R\le e^{\varepsilon_R-s_R/2}G.
$$
Since $G>0$, $0\le s_R\le2\varepsilon_R\to0$. For the translation $\tau_s(t)=t+s$, one has $\eta_R=e^{s_R/2}(\tau_{s_R})_*\nu_{z_R}$. On tests of absolute bound one and Lipschitz constant at most one the difference of their integrals is at most $m_R(1-e^{-s_R/2}+s_R)$, which tends to zero. Hence $\nu_{z_R}$ converges weakly to $\mu$, with its mass tending to $G$.

Conversely, each fixed pair $z$ has a bounded-shift recovery at $\delta=B(z)$ with exact moment $r$. Its measures converge weakly to $\nu_z$ by the same local convergence and polynomial envelope. Its normalized all-height cost converges to $2\nu_z(\mathbb R)/(\pi c^2)$. For any weakly convergent sequence of profiles with masses tending to $G$, choose decreasing $r_n\to0$ so that both the cost error and the bounded-Lipschitz distance from the corresponding profile are at most $1/n$. This realizes the prescribed weak limit by a near-optimal sequence. The right-support assertion follows by testing against a compact continuous function above each threshold that equals one on the [finite interval](#ou-zeta-all-height-positive-tail).

### Continuous densities of the limiting measures {#ou-zeta-all-height-limit-density}

Every weak limit in the preceding result has a continuous density $u$. On each compact $[-T,T]$ the densities are uniformly bounded and satisfy $|u(x)-u(y)|\le C_T h(1+\log(1/h))$ for $0<h=|x-y|\le1/2$.

Keep the preceding $\eta_R,\omega,\varepsilon_R,m_R$ and put $d=445\omega$. For a closed interval or half-line $I$, let $I^d$ be its closed $d$-neighborhood. Use $f(t)=\max(0,1-\operatorname{dist}(t,I^d)/\alpha)$ with $\alpha>0$. The envelope $(1-f)_d$ vanishes on $I$, and the test comparison applies to $1-f$ by increasing compact cutoffs. Using $m_R\ge G$ and letting $\alpha\downarrow0$ gives
$$
\mu(I)\le (1-e^{-\varepsilon_R})G+e^{-\varepsilon_R}\eta_R(I^d).
$$

Put $f_\pm=1+z_\pm$ on the positive half-line and zero elsewhere. The derivative $R_z'=f_+*\overline{f_-}$ is bounded in absolute value by $(\sqrt v+\sqrt{B(z)})^2\le2(v+B(z))$ at $v\ge0$. This follows from Cauchy–Schwarz on $[0,v]$. The function $U_R(t)=R_{z_R}(\delta_R-t)$ is therefore $O_T(1+R)$-Lipschitz on $[-T-3,T+3]$, including across the zero extension, and there its absolute integral is at most $e^{(T+3)/2}m_R$. On the smaller interval $[-T-2,T+2]$, averaging over radius $(1+R)^{-1/2}$ bounds $|U_R|$ by $O_T(\sqrt{1+R})$. Multiplication by $e^{t/2}$ gives the same supremum bound and an $O_T(1+R)$ Lipschitz bound for the density $u_R$ of $\eta_R$.

Write $F_R(t)=\eta_R((-\infty,t])$ and $F(t)=\mu((-\infty,t])$. Apply the comparison to both closed half-lines at $t$, using $F(t)\ge G-\mu([t,\infty))$ and the continuity of $F_R$. This gives
$$
e^{-\varepsilon_R}\bigl(G-m_R+F_R(t-d)\bigr)
\le F(t)\le (1-e^{-\varepsilon_R})G+e^{-\varepsilon_R}F_R(t+d).
$$
With $G\le m_R\le e^{\varepsilon_R}G$, it follows that $\|F-F_R\|_{\infty,[-T-1,T+1]}=O_T(\sqrt{1+R}e^{-R/6})$.

For consecutive integers $n,n+1$, average $u_n-u_{n+1}$ on the interval of radius $b\le1$ about a point $t\in[-T,T]$. The difference of distribution functions bounds the absolute average by $O_T(\sqrt{1+n}e^{-n/6}/b)$, and the Lipschitz bounds give a point-to-average error $O_T((1+n)b)$. Taking $b=e^{-n/12}(1+n)^{-1/4}$ yields
$$
\|u_n-u_{n+1}\|_{\infty,[-T,T]}\le C_T(1+n)^{3/4}e^{-n/12}.
$$
Summation gives local uniform convergence to a continuous $u$, and $\eta_n\to\mu$ weakly identifies $u$ as its density. The sum from $n$ onward is $O_T((1+n)^{3/4}e^{-n/12})$. For the modulus at distance $h\le1/2$, take $n=\lceil24\log(1/h)\rceil$ and use the Lipschitz bound for $u_n$ and the two uniform errors.

The tails satisfy, uniformly for $M\ge0$,
$$
\mu([M,\infty))\le C e^{-M/6},\qquad
\mu((-\infty,-M])\le C(1+M)^2 e^{-M/2}.
$$
For the right tail take $R=M-1$ for large $M$, so $[M,\infty)^d$ lies above $\delta_R$. For the left tail take $R=3M$, giving $\omega=e^{-M/2}$. The triangle bound gives $|R_{z_R}(\delta_R-t)|\le C(1+M+|t|)^2$, and integrating against $e^{t/2}$ up to $-M+d$ proves the estimate. The constants can be enlarged for bounded $M$. These tails give an analytic Laplace transform on $-1/2<\operatorname{Re}s<1/6$. A positive measure with the same moments shares the integrals of the nonnegative Taylor truncations of $\cosh(a t)$ for $0<a<1/6$, and hence its finite integral. The two Laplace transforms have the same Taylor series at zero, so they agree on the imaginary axis. Fourier uniqueness determines the measure.

[Finite moments of limiting prime amplitudes](appendix-g-prime-moment-resolution.md)
