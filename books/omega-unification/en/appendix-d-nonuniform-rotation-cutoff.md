# Spectral Cutoffs for Nonuniform Rotation Steps

The [signed zero preparation](appendix-a-window-cutoffs-and-path-memory.md#ou-app-pade-arc-error) supplies a paired weight \(q(t)=2A/t^2+O(t^{-4})\), \(A>0\), and the [right-closed positive zero count](appendix-c-effective-zero-occurrence-sampling.md) is \(n(t)=L(t)+O(\log t)\), with \(L'(t)=\log(t/(2\pi))/(2\pi)\). Retain all analytic multiplicities. Draw one signed ordinate \(\Gamma\) from the law conditioned on \(|\Gamma|\le H\), and use it for every step. The conditioning mass tends to one.

## Euler accumulation

Fix \(\omega\ne0\). For each cutoff \(H\), take any predetermined finite list \(w_j\ge0\) with \(\sum_j w_j=1\). The Euler endpoint is \(E=\prod_j(1+i\omega\Gamma w_j)\) and the exact endpoint is \(X=e^{i\omega\Gamma}\). Put
\[
 z_j=(\omega H w_j)^2,\qquad B_H=\sum_j\log(1+z_j),\qquad K_H=\sum_j\frac{z_j}{1+z_j}.
\]
If \(K_H\to\infty\) and \(K_H=o(H)\), then for the conditional law \(\mu_H\)
\[
 \mathbb E_{\mu_H}|E-X|^2
 \sim \mathbb E_{\mu_H}(|E|^2-1)
 \sim \frac{A}{2\pi}\frac{e^{B_H}\log H}{HK_H}.
\]
In particular, if \(B_H-\log H+\log(\log H/K_H)\to s\), the mean squared error tends to \(Ae^s/(2\pi)\).

For the radial estimate put \(F(x)=\prod_j(1+z_jx^2)\) and \(p_j=z_j/(1+z_j)\). The exact identity \(F(x)e^{-B_H}=\prod_j(1-p_j(1-x^2))\) bounds the ratio above by \(e^{-K_H(1-x^2)}\). At \(x=1-u/K_H\) its logarithm is \(-2u+O(u^2/K_H)\) for fixed \(u\), since \(\sum p_j^2\le K_H\). On the upper half of the interval, \(x^{-2}\le4\) and the ratio is at most \(e^{-3u/2}\) in this variable. Dominated convergence gives
\[
 \int_{1/2}^1 F(x)x^{-2}\,dx\sim e^{B_H}/(2K_H).
\]
The positive coefficients of the product make \(G(t)=(F(t/H)-1)/t^2\) nondecreasing. On \(t\le H/2\), it is bounded by \(4e^{B_H-3K_H/4}/H^2\). Since \(q(t)t^2\) is bounded and \(n(H)=O(H\log H)\), the lower-half sum is negligible. On \(H/2<t\le H\), the paired weight can be replaced by \(2A/t^2\) with relative error \(O(H^{-2})\). Stieltjes integration by parts against \(n-L\) costs \(O(\log H\,G(H))\), which is a relative \(O(K_H/H)\). The smooth density is \((\log H+O(1))/(2\pi)\) on this interval. Combining it with the integral gives the claimed radial equivalent.

Write \(r=|E|\) and \(\delta=\omega\Gamma-\sum_j\arctan(\omega\Gamma w_j)\). The mean of \(r-1\) is negligible. On the lower half it is bounded by the corresponding \(r^2-1\), and on the upper half concavity gives \(r\ge e^{B_H/8}\), so \((r-1)/(r^2-1)\le e^{-B_H/8}\). The chord square is \((r-1)^2+2r(1-\cos\delta)\). In the phase term the factor \(r-1\) is negligible by the same bound. The factor one is controlled by
\[
 |\delta|\le (|\Gamma|/H)^3\sum_j z_j^{3/2}/3
 \le (|\Gamma|/H)^3 e^{3B_H/2}/3 .
\]
For \(T=He^{-B_H/2}\ge1\), the unconditioned truncated sixth moment and the tail above \(T\) give \(\mathbb E\min(1,(|\Gamma|/T)^6)=O(\log(e+T)/T)\). For \(T<1\), use the bound one. In either case the phase contribution has relative size \(O(K_He^{-B_H/2})\). The identity \((r-1)^2=r^2-1-2(r-1)\) finishes the comparison. Equal steps recover \(B_H,K_H=\omega^2H^2/N+o(1)\) when \(\omega^2H^2/N\asymp\log H\).

### The coefficient when \(K_H\) stays bounded

More generally, suppose \(B_H\to\infty\) and \(K_H=o(H)\), and set \(I_H=\int_0^1 (F(x)-1)e^{-B_H}\,dx/x^2\). Both Euler expectations above are equivalent to \((A/\pi)e^{B_H}(\log H)I_H/H\). If \(S_H\) is a sum of independent Bernoulli variables with parameters \(p_j\), then \(F(x)e^{-B_H}=\mathbb E x^{2S_H}\) and
\[
 I_H=\mathbb E\left[\frac{\mathbf 1_{\{S_H\ge1\}}}{2S_H-1}\right].
\]
By Cauchy–Schwarz, \(I_H\ge (1-e^{-B_H})^2/[2K_H-(1-e^{-B_H})]\). For bounded \(K_H\), the laws of \(S_H\) are tight and any limit is supported on the positive integers. Its corresponding reciprocal moment gives the limiting coefficient along that subsequence. For \(K_H\to\infty\), the previous Laplace integral gives \(I_H\sim1/(2K_H)\).

For the general estimate, the integrand defining \(I_H\) is a nondecreasing polynomial with nonnegative coefficients and value at most one at \(x=1\). Multiplying it by \(|\log x|\) and integrating increases no monomial's integral, because \(\int_0^1 x^a|\log x|\,dx=(a+1)^{-2}\). This controls the logarithm in the smooth counting density on the entire interval. Replacing the paired weights in the sum costs \(O(e^{B_H}/H^2)\), by the bound \(G(t)\le e^{B_H}/H^2\) and summability of \(t^{-2}\) over positive zero occurrences. The Stieltjes error costs \(O(e^{B_H}\log H/H^2)\), a relative \(O((1+K_H)/H)\). These estimates prove the radial equivalent.

For the chord comparison use \(r-1\le\min((|\Gamma|/H)^2e^{B_H},e^{B_H/2})\). Splitting at \(He^{-B_H/4}\) and applying the truncated second moment and tail bounds gives a contribution \(O(e^{3B_H/4}\log(e+H)/H)\). The phase bound above is smaller still. Their relative size tends to zero by the lower bound on \(I_H\).

In the critical window where \(B_H-\log H+\log(\log H\,I_H)\) stays bounded, the logarithmic correction is explicit. Put \(I_{2,H}=\mathbb E[\mathbf 1_{\{S_H\ge1\}}/(2S_H-1)^2]\). Termwise integration gives \(\int_0^1(F(x)-1)e^{-B_H}x^{-2}\log x\,dx=-I_{2,H}\). Hence
\[
 \mathbb E_{\mu_H}|E-X|^2 =
 \frac{Ae^{B_H}}{\pi H}
 \bigl[(\log H-\log(2\pi))I_H-I_{2,H}+o(I_{2,H})\bigr].
\]
In this window \(B_H=\log H+O(\log\log H)\) and \(I_{2,H}\ge I_H^2\). The counting, weighting, conditioning and chord-comparison errors above are consequently little-o of \(e^{B_H}I_{2,H}/H\).

For example, give one step \(z_0\sim cH/\log H\), \(c>0\), and divide the remaining weight into equal steps whose squared inputs at the cutoff sum to \(\lambda+o(1)\), with each input tending to zero. For \(\lambda>0\) take their number asymptotic to \(\omega^2H^2/\lambda\). Their Bernoulli sum converges to a Poisson variable of mean \(\lambda\), and the large step contributes one in the limit. Here \(K_H\to1+\lambda\), and the Euler mean squared error tends to \((Ac/\pi)\int_0^1 e^{\lambda x^2}\,dx\).

For every bounded-\(K_H\) subsequence one can extract limits \(K_H\to K\) and \(p_{H,j}\to p_j\) after sorting the parameters and padding with zero. The limit law of \(S_H\) is the sum of independent Bernoulli variables with parameters \(p_j\) and an independent Poisson variable of mean \(K-\sum_jp_j\). At least one \(p_j=1\), since an upper bound \(p_{H,1}\le1-\eta\) would bound \(B_H\) by \(K_H/\eta\). For the law, take the logarithm of the generating product beyond index \(m\). On \(0\le x\le1\), it differs from \(-(1-x)\sum_{j>m}p_{H,j}\) by \(O(1/m)\), since \(p_{H,j}\le K_H/j\). Pass first to the subsequence limit and then to \(m\to\infty\). Conversely, realize any such summable sequence of Bernoulli parameters by assigning angular sizes \(\sqrt{p_j/(1-p_j)}\) to a growing finite subset of the parameters below one. Take the subset slowly enough that these sizes sum to \(o(H)\). Use \(\sqrt H\) for the finitely many parameters equal to one, and divide the remaining budget \(|\omega|H\) into equal steps as in the preceding example to realize the Poisson mean.

### Optimal allocations at a fixed step count

For a prescribed total angle \(P>0\) and \(N\ge3\), the minimum of \(\prod_{j=1}^N(1+x_j^2)\) over \(x_j\ge0\), \(\sum_j x_j=P\), has a unique transition \(P_N>2\sqrt{N-1}\). Below \(P_N\) the minimum uses equal increments. Above it the minimum, up to permutation, uses
\[
 (b,1/b,\ldots,1/b),\qquad b=\frac{P+\sqrt{P^2-4(N-1)}}{2}.
\]
Both allocations minimize at equality. For \(N=2\) the branches meet at \(P=2\).

Write \(f(x)=\log(1+x^2)\). A minimizer has positive coordinates, since transferring a little mass from a positive coordinate to a zero one decreases the objective to first order. At a stationary point all \(f'\) values agree, so unequal positive coordinates are reciprocal \(a=1/b<1<b\). The second variation excludes two large coordinates. Varying a single \(b\) against all small coordinates gives \(f''(b)+f''(a)/(N-1)\ge0\). Since \(f''(b)=-a^2f''(a)\), this selects \(b^2\ge N-1\). Along that branch the derivative of the mixed logarithmic gain is \(f'(b)\). The difference between the equal and mixed gains therefore increases strictly, since \(a<P/N<b\) and \(f'(P/N)>f'(b)\). At the branch birth, the path \(t\mapsto f(t)+(N-1)f((P-t)/(N-1))\) is strictly increasing from \(P/N\) to \(\sqrt{N-1}\) for \(N\ge3\), by the sign of \(1-t(P-t)/(N-1)\). Thus the equal gain is smaller there. Its growth as \(P\to\infty\) is \(2N\log P+O(1)\), compared with \(2\log P+o(1)\) for the mixed branch. This proves the single transition.

Writing \(s=P^2/N\), for \(s\asymp\log N\) the two costs are \(s+O(s^2/N)\) and \(2\log P-1/s+O(s^{-2}+N^{-1})\). The expressions bracket the crossing between \(s=(\log N)/2\) and \(s=2\log N\). Equating them gives \(P_N^2/N=\log N+\log\log N+o(1)\).

In the signed spectral problem put \(a_H=\omega^2H^2/N\). If \(a_H/\log H\to c\in(0,\infty)\), the minimum conditional Euler chord mean squared error over all deterministic \(N\)-step partitions satisfies
\[
 \inf\mathbb E_{\mu_H}|E-X|^2\sim\min\{R_H,C_H\},\qquad
 R_H=\frac{A}{2\pi}\frac{\log H}{a_H}\frac{e^{a_H}}{H},\qquad
 C_H=\frac{A\omega^2}{\pi}H\log H.
\]
Equal steps attain \(R_H\) asymptotically. One active step attains \(C_H\), because its squared chord is \((\omega\Gamma)^2+O(|\Gamma|+1)\) and the truncated second moment is asymptotic to \(AH\log H/\pi\).

For \(c<2\) the equal allocation minimizes the radius pointwise through the cutoff. Since every squared chord is at least \((|E|-1)^2\), this gives the equal-schedule lower bound. For \(c=2\), consider first schedules with every weight at most \(1/2\). At total angle \(P\le P_N\), equal steps again minimize the radius. At \(P>P_N\), the mixed interior solution exceeds the cap \(P/2\). A saturated coordinate costs \(2\log H+O(1)\) and the remaining half of the angle has uncapped minimum cost \((1/2+o(1))\log H\). The saturated pattern thus costs more than the equal allocation, uniformly up to the cutoff. For \(c>2\), choose a fixed interval of \(t/H\) inside \((0,1)\) with \(c(t/H)^2>2\). The same capped enumeration gives cost at least \((2+\eta)\log H\) there for some \(\eta>0\). The interval has spectral mass comparable to \(\log H/H\), so these capped schedules have error larger than \(H\log H\) by a diverging factor.

For \(c\ge2\), a minimizing schedule has error \(O(H\log H)\) by the one-step upper bound. Along any subsequence with a weight larger than \(1/2\), its largest weight tends to one. If a fixed positive fraction of the angle remained outside that step, the step itself would cost \(2\log H+O(1)\) on any fixed macroscopic height interval. The uncapped minimum for the remaining fraction costs \(\Omega(\log H)\), again contradicting the spectral-mass bound. The largest step alone therefore gives the lower coefficient \(C_H\). This establishes the minimum formula.

Consequently, a deterministic schedule can converge in mean square exactly when \(a_H-\log H\to-\infty\). For necessity, pad any coarser schedule by zero steps up to a count with \(a_H'=\log H+s+o(1)\) on a subsequence. The equal-radius lower bound in that window tends to \(Ae^s/(2\pi)>0\). For sufficiency, equal steps use the uniform boundary-layer estimate when \(a_H\ge(\log H)/2\). Below that range, the radial gain increment is at most \(a_H e^{a_H}(\Gamma/H)^2\) and the phase deficit is \(O(a_H^2/H)\) uniformly on the cutoff, which give convergence using the truncated second moment. In the higher-error window \(a_H=2\log H+\log\log H+s+o(1)\), the optimal error divided by \(H\log H\) tends to \(\min\{Ae^s/(4\pi),A\omega^2/\pi\}\).

## Cayley phase scale

Replace the Euler factors with \((1+i\omega\Gamma w_j/2)/(1-i\omega\Gamma w_j/2)\). This keeps the norm equal to one. Put \(s_3=\sum_jw_j^3\), \(m=\max_jw_j\), and \(T=(|\omega|s_3^{1/3})^{-1}\). If \(T\to\infty\) and \(m/s_3^{1/3}\to0\), then for \(H/T\to\ell\in(0,\infty]\) the conditional Cayley chord error satisfies
\[
 \mathbb E_{\mu_H}|C-X|^2
 \sim \frac{A}{\pi}\frac{\log T}{T}
 \int_0^\ell 4\sin^2(x^3/24)\,\frac{dx}{x^2}.
\]
For \(H/T\to0\) it is asymptotic to \(AH^5\log H/(720\pi T^6)\).

Indeed \(y-2\arctan(y/2)=y^3/12+O(y^5)\) and its magnitude is at most \(|y|^3/12\). On the scale \(|\Gamma|=Tx\) the total phase deficit converges in magnitude to \(x^3/12\), uniformly on compact \(x\)-intervals, because \(\sum w_j^5\le m^2s_3\). The squared chord is bounded by a constant times \(\min(x^6,1)\). The paired weights and zero count give the limiting rescaled measure \((A/\pi)x^{-2}dx\) off zero. Partial summation bounds the contributions from \(x\le\delta\) and \(x\ge M\) by \(O(\delta^5)+o(1)\) and \(O(1/M)\). For a finite positive cutoff ratio the limiting measure gives no mass to the cutoff point. If \(H/T\to0\), the uniform small-angle formula is \((|\Gamma|/T)^6(1+o(1))/144\). The sixth moment truncated at \(H\) is asymptotic to \(AH^5\log H/(5\pi)\).

### Optimality on the actual zero spectrum

For the actual signed zero law, the equal-step Cayley schedule asymptotically minimizes the conditional chord mean squared error among deterministic \(N\)-step partitions as \(H,N\to\infty\) at every relative cutoff scale. A sequence attains the optimal ratio one exactly when \(N^2\sum_j w_j^3\to1\). Use the same [Littlewood remainder under RH](appendix-a-window-cutoffs-and-path-memory.md) as in the actual-ordinate construction there.

Write \(T_0=N^{2/3}/|\omega|\) and keep \(T=(|\omega|s_3^{1/3})^{-1}\), so \(T\le T_0\). Put \(d(y)=y-2\arctan(y/2)\) for \(y\ge0\). On \(0\le t\le T\), each step input is at most one, and \(d(y)\) is bounded above and below by positive constant multiples of \(y^3\) on that range. The total phase is at most \((t/T)^3/12\), and the chord square is bounded below by a positive multiple of \((t/T)^6\). A competing sequence with error tending to zero must have \(T\to\infty\). Otherwise sort its weights and extract limits \(w_j\to p_j\) with \(p_1>0\), using \(s_3\le(\max w_j)^2\). The cubic weight in the tail after \(m\) is at most \((m+1)^{-2}\), giving uniform convergence of the phase on compact height intervals. Its limit \(\sum_j d(|\omega|t p_j)\) is strictly increasing and Lipschitz with constant \(|\omega|\). Vanishing error places every fixed actual positive ordinate at a multiple of \(2\pi\) for this phase. Their spacing would be at least \(2\pi/|\omega|\), whereas the Littlewood remainder supplies distinct actual ordinates at arbitrarily small separation.

If \(H/T_0\to0\), a bounded ratio \(T/H\) gives too large an error on a fixed fraction of \(\min(T,H)\), by the cubic lower bound and the spectral mass there. Thus an asymptotically optimal sequence has \(H/T\to0\), where the uniform small-angle formula gives error ratio asymptotic to \((T_0/T)^6\). If \(H/T_0\) tends to a positive limit, allowing infinity, a sequence with \(T/T_0\to0\) gives error at least of order \(\log T/T\) on \([T/2,T]\), larger than the equal-step scale \(\log T_0/T_0\) by a diverging factor.

It remains to consider \(H/T_0\to\ell>0\) with \(T/T_0\) bounded below. Sort \(v_j=N^{2/3}w_j\). Along a subsequence the entries tend to \(u_j\), and their bounded cube sum has a limit. The cube mass \(\lambda\) outside the fixed coordinates satisfies \(\lambda\ge1\), since for each fixed \(m\) Jensen bounds the tail cube sum below by \((N^{2/3}-\sum_{j\le m}v_j)^3/(N-m)^2\). On the scale \(t=T_0x\) the phase converges to \(D(x)=\lambda x^3/12+\sum_jd(u_jx)\). The Taylor error after \(m\) is \(O_x(\sum_{j>m}v_j^5)=O_x(m^{-2/3})\), so the convergence is uniform on compact intervals. The rescaled spectral measure therefore gives the limiting error coefficient \(\int_0^\ell4\sin^2(D(x)/2)\,dx/x^2\) in units \((A/\pi)\log T_0/T_0\), with the same tail bounds as above.

The phase satisfies \(D(x)\ge x^3/12\) and \(D'(x)\le3D(x)/x\), because \(d(y)/y^3=\int_0^1u^2/(4+y^2u^2)\,du\) decreases. Change variables to \(y=D(x)\), writing \(x(y)\) for its inverse. The density is
\[
 \frac{1}{x(y)^2D'(x(y))}\ge\frac{1}{3y\,x(y)}
 \ge\frac{1}{3y(12y)^{1/3}} .
\]
The last expression is the equal-step density and \(D(\ell)\ge\ell^3/12\), so integration against the nonnegative squared chord proves optimality even across full phase turns. The bound is strict on a set of positive measure if \(\lambda>1\) or any \(u_j>0\). This gives the stated cubic condition for ratio one. Conversely that condition forces \(T/T_0\to1\), \(\lambda=1\), and all \(u_j=0\) in each such subsequence, and the small-cutoff ratio also tends to one.

### Indivisible clock ticks

Suppose \(M\) integer ticks are assigned to \(N\) step slots, with \(w_j=n_j/M\), \(n_j\ge0\), and \(\sum_j n_j=M\). Write \(M=Nq+r\), \(0\le r<N\). The balanced allocation gives \(q+1\) ticks to \(r\) slots and \(q\) to the others. Put \(s_b=[(N-r)q^3+r(q+1)^3]/M^3\) and \(T_b=(|\omega|s_b^{1/3})^{-1}\). As \(H,N,M\to\infty\), the balanced allocation is asymptotically optimal in every cutoff regime, with the Cayley formulas above evaluated at \(T_b\). A sequence attains ratio one exactly when \(\sum_j w_j^3/s_b\to1\).

Integer convexity gives the exact cube minimum \(s_b\) by moving a tick from a larger count to a smaller count whenever they differ by at least two. The balanced maximum weight in units \(s_b^{1/3}\) tends to zero. For \(M\le N\) it equals \(M^{-1/3}\), and for \(M>N\) it is at most \(2N^{-1/3}\). The small-cutoff comparison and the bounds for \(T/T_b\to0\) therefore follow as before. For the compact phase limits at \(t=T_bx\), the only new step is the lower bound on the diffuse cube mass. Let \(G\) interpolate the integer cubes linearly. After removing finitely many of the largest coordinates in units \(s_b^{1/3}\), the remaining counts sum to \(M'=M(1+o(1))\) across \(N-m\) slots. Their normalized cube mass is at least
\[
 \frac{(N-m)G(M'/(N-m))}{N G(M/N)}\longrightarrow1 .
\]
Use continuity for a positive finite limit of \(M/N\), \(G(x)=x\) near zero, and \(G(x)/x^3\to1\) for divergence. Thus the phase density comparison with \(x^3/12\) applies at scale \(T_b\). Its strictness supplies the criterion for ratio one.

### Three quaternion instructions for the balanced Cayley clock {#balanced-cayley-quaternion-clock}

For positive integers \(M,N\) and a rational total angle \(\theta=a/b\) with \(b>0\), three ordered instructions generate the balanced schedule and multiply the spinor by its Cayley factors. The program uses the first-enabled model of [quaternion Ω-FRACTRAN](../../omega-math/en/ch16-omega-fractran-and-nonabelian-stack.md). In the Gaussian integer plane inside the integer quaternions, \((A,p)\) sends \(X\) to \(XA/p\) when \(p\) divides both coordinates of \(XA\).

Write \(M=Nq+r\) with \(0\le r<N\). For a tick count \(k\in\{q,q+1\}\), reduce the pair \((2bM,ak)\) to coprime integers \((x_k,y_k)\) with \(x_k>0\). Set \(h_k=2\) when both are odd and \(h_k=1\) otherwise, and put
\[
 V_k=\frac{(x_k+i y_k)^2}{h_k},\qquad
 D_k=\frac{x_k^2+y_k^2}{h_k}.
\]
Then \(V_k\) has integral coordinates, \(|V_k|=D_k>0\), and \(V_k/D_k\) is the Cayley factor for the angle \(\theta k/M\). Each \(D_k\) is odd by the parity reduction. Every prime \(p\equiv3\pmod4\) is coprime to \(D_k\). Indeed, \(p\mid x_k^2+y_k^2\) would force either a square root of \(-1\) modulo \(p\) or a common divisor of \(x_k,y_k\). This permits the fixed register primes \(2,3,7,11,19\) for all rational angles.

Start at \(2\cdot19^N\) and use the ordered list
\[
 (3\cdot7^r11^q,38),\qquad
 (22V_{q+1},3\cdot7^N),\qquad
 (2V_q,3).
\]
Let \(J_j=\lfloor jM/N\rfloor\), \(k_j=J_j-J_{j-1}\) and \(W_j=\prod_{\ell=1}^{j}V_{k_\ell}\), with \(W_0=1\). After \(j\) returns to control prime 2, the state is
\[
 X_j=2\cdot19^{N-j}\cdot7^{jr\bmod N}\cdot11^{J_j} W_j .
\]
The squared norms of \(W_j\) and each \(V_k\) are coprime to all register primes. For each register prime, the quaternion payload therefore has a coordinate coprime to that prime, and the exponent in the scalar registers determines coordinatewise divisibility by any power of that prime.

For \(j<N\) the first instruction consumes one factor of 19 and sets control prime 3. It adds \(r\) to the exponent of 7 and \(q\) to the tick count at 11. The second instruction opens exactly when the new exponent of 7 reaches \(N\), in which case it subtracts \(N\), adds one tick, and appends \(V_{q+1}\). Otherwise the third instruction appends \(V_q\) with no carry. Both instructions return to control prime 2. This proves the invariant by induction. At \(j=N\), the first instruction lacks a factor of 19 and the other two lack control prime 3, so the run halts after exactly \(2N\) transitions. At each return half the exponent of 11 in \(|X_j|^2\) is \(J_j\), and \(X_j/|X_j|=\prod_{\ell\le j} V_{k_\ell}/D_{k_\ell}\) gives the signed spinor.

The prime 19 matters for this choice of registers. If it is replaced by 5, take \(M=7,N=3,\theta=4\). Then \(V_2=33+56i\) and \(V_3=13+84i\), so \(V_2V_3\) has both coordinates divisible by 5. The intended terminal payload \(V_2^2V_3\) lets the first instruction fire again. An exact coordinatewise replay with prime 19 checked all returns and halting for 9,216 clocks and 230,400 transitions, including zero ticks and signed rational angles.

Put \(w_\ell=k_\ell/M\) and let \(\Phi_j=\sum_{\ell\le j}2\arctan(\theta w_\ell/2)\) be the unwrapped angle of the return. Its deviation from the uniform clock is
\[
 \theta j/N-\Phi_j
 =\frac{\theta}{M}\{jM/N\}
   +\sum_{\ell\le j}\bigl(\theta w_\ell-2\arctan(\theta w_\ell/2)\bigr).
\]
Each nonzero term has the sign of \(\theta\). For real \(y\), the absolute value of \(y-2\arctan(y/2)\) is at most \(|y|^3/12\), by integrating \(t^2/(4+t^2)\). The largest fractional part over the returns is \((N-\gcd(M,N))/N\). Thus the supremum of the absolute deviation at all returns, and on the affine interpolation of the unwrapped phase between successive returns, is bounded by
\[
 \frac{|\theta|(N-\gcd(M,N))}{MN}
 +\frac{|\theta|^3}{12}s_b .
\]
The first term vanishes at the final return. The signed spinor chord is at most the absolute phase error.

For a real input angle, use a rational calibration \(\widehat\theta\). Each Cayley angle as a function of its input has derivative \(w_\ell/(1+(\theta w_\ell/2)^2)\), and the prefix weights sum to at most one. The calibration therefore changes any return phase and its affine interpolation by at most \(|\widehat\theta-\theta|\). On a retained zero window with \(\theta=\omega\Gamma\), uniform calibration error \(\varepsilon\) changes the square root of the conditional mean squared endpoint chord error by at most \(\varepsilon\), by the \(L^2\) triangle inequality. The exact arithmetic applies to the calibrated input. The actual-ordinate asymptotics above supply the spectral estimate under RH.
