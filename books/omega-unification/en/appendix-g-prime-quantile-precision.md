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

## Optimal precision exponent over positive bandlimited kernels {#ou-zeta-optimal-prime-readout-precision}

Fix disjoint positive compact intervals $J_0,J_1$ of positive length with $\max J_0<\min J_1$. Let $T\ge1$ and call an even nonnegative Schwartz kernel $K$ admissible if $\int K=1$ and its angular Fourier transform $F(u)=\int K(v)e^{-iuv}\,dv$ is compactly supported. Its bandwidth may vary and its resolution cost is $m(K)=\int |v|K(v)\,dv$. Under classical RH, the arithmetic contribution to the smoothed count mass on $[U,t]$ is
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

Let $C_A,C_B$ be the right-continuous cumulative counts of the full finite spectra in ordinate coordinates. Interlacing $\gamma_j^A\le\gamma_j^B<\gamma_{j+1}^A$ gives $0\le C_A-C_B\le1$ everywhere. For any nonnegative probability smoothing density $K$, the smoothed full cumulative difference equals $(C_A-C_B)*K$ by Fubini and remains in $[0,1]$. Subtracting its value at the left endpoint $U$ gives $|F_A^U(t)-F_B^U(t)|\le1$ for every $U\le t$. The common readout $(F_A^U+F_B^U)/2$ is therefore within absolute error $1/2$ of both exact cumulative functions on every possible window. For any estimator using this observed information, the joint distribution of the inputs including the random window is identical in the two models. The triangle inequality then bounds its maximum expected $W_1$ loss below by half the distance of the target laws, which stays positive. For finite positive spectra with the same local count bounds and fixed enclosing compact, the upper argument uses the same crossing estimate: summing the expected endpoint-crossing probabilities $O(r/T)$ over $O(T\log T)$ occurrences gives $\mathbb E Q=O(\eta)$. Thus the half-occurrence threshold applies to this unknown-spectrum model as well as the upper rank guarantee for actual signed-zero smoothing under RH.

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
