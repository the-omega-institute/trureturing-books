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

For positive integers \(M,N\) and a rational total angle \(\theta=a/b\) with \(b>0\), three ordered instructions generate the balanced schedule and multiply the spinor by its Cayley factors. The program uses the first-enabled model of [quaternion Ω-FRACTRAN](https://books.trureturing.org/omega-math/en/ch16-omega-fractran-and-nonabelian-stack.html). In the Gaussian integer plane inside the integer quaternions, \((A,p)\) sends \(X\) to \(XA/p\) when \(p\) divides both coordinates of \(XA\).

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

### Farey calibration on a retained zero window {#cayley-farey-calibration}

Use \(K\) equal active steps in the three-instruction clock. For example, \(M=N=K\) gives one tick per slot. An input \(\widehat\theta=2K v\) produces the unwrapped terminal phase \(F_K(v)=2K\arctan v\). Allow reduced fractions \(v\in[-1,1]\) with denominator at most \(B\), where \(B\) is an integer. Their primitive Gaussian rotors have integer numerator and norm at most \(2B^2\). The height cap here applies to the half-angle parameter of a single gate.

Take a frequency \(\omega\) uniformly in a fixed interval \([a,b]\subset(0,\infty)\), independently of the signed retained-zero draw \(\Gamma\) with law \(\mu_H\). Put \(t=\omega\Gamma/(2K)\), so the ideal terminal phase is \(2Kt\). Let \(K,H\to\infty\), \(H=o(K)\) and \(B/K\to\infty\). The minimum mean squared unwrapped calibration error relative to \(F_K(t)\) is
\[
 L_{K,H,B}\sim
 \frac{A(a+b)\zeta(2)}{12\pi\,\zeta(3)}
 \frac{K(\log H)^2}{B^3},
\]
where \(A\) is the tail weight constant of the preceding signed zero law. Each pair \((\omega,\Gamma)\) is allowed its own nearest available unwrapped phase.

To prove the coefficient, let \(d_B(x)\) denote the distance to the Farey fractions of order \(B\) in \([0,1]\). For any fixed \(0<a<b\), as \(\delta\to0\) and \(B\delta\to\infty\),
\[
 \int_{a\delta}^{b\delta}d_B(x)^2\,dx
 \sim \frac{(b^2-a^2)\zeta(2)}{12\zeta(3)}\frac{\delta^2}{B^3}.
\]
A full gap of length \(l\) contributes \(l^3/12\). Consecutive fractions with denominators \(q,q'\) have gap \(1/(qq')\) and \(q+q'>B\). Assign each gap to the endpoint with smaller denominator. The mesh is at most \(1/B\), since all \(j/B\) are present. Every endpoint of a gap meeting the window therefore lies in \([a\delta/2,2b\delta]\) for all sufficiently large \(B\delta\). A fraction there has denominator at least \(1/(2b\delta)\). For a fixed denominator \(q\) there are \(O(\delta q)\) such fractions. At most two gaps attach to each, and each gap has length at most \(2/(qB)\). Consequently the contribution of assigned denominators greater than \(R/\delta\) is \(O(\delta^2/(RB^3))\).

For \(q\le R/\delta\), with \(R\) fixed, both neighbors have denominator \(B(1+o(1))\) uniformly. The two gaps attached to such a fraction contribute \((1+o(1))/(6q^3B^3)\) when they are inside the window. For any fixed \(\eta\in(0,\min(a,(b-a)/2))\), use endpoints in \([(a+\eta)\delta,(b-\eta)\delta]\) for a lower bound and in \([(a-\eta)\delta,(b+\eta)\delta]\) for an upper bound. Since the gap mesh is \(o(\delta)\), these bounds include the clipped boundary gaps. The required endpoint sum is
\[
 \sum_{\substack{p/q\in[a\delta,b\delta]\\(p,q)=1}}q^{-3}
 \sim \frac{(b^2-a^2)\delta^2}{2}\sum_{p\ge1}\frac{\varphi(p)}{p^3}.
\]
Indeed, at fixed \(p\) the coprime denominators between \(p/(b\delta)\) and \(p/(a\delta)\) have density \(\varphi(p)/p\), and the Riemann sum of \(q^{-3}\) gives the displayed term. Before imposing coprimality the sum for each \(p\) is at most \(C\delta^2/p^2\), so dominated convergence applies. The tail \(q>R/\delta\) costs \(O(\delta^2/R)\) by the same count per denominator. Let \(R\to\infty\) and \(\eta\to0\). The identity \(\sum_p\varphi(p)p^{-3}=\zeta(2)/\zeta(3)\) follows from \(\sum_{d\mid n}\varphi(d)=n\).

For a fixed absolute ordinate \(g=|\Gamma|\), use \(\delta=g/(2K)\). The two bracketing Farey fractions suffice for the nearest phase because \(F_K\) is increasing. Their phase distances equal \(2K(1+o(1))\) times their parameter distances, since \(H=o(K)\). The frequency average of the squared phase distance is therefore asymptotic to \(K g(a+b)\zeta(2)/(6B^3\zeta(3))\). The estimates are uniform in the retained ordinates, since \(g\ge\gamma_1>0\), \(H/K\to0\) and \(B/K\to\infty\). The paired spectral weights and Riemann–von Mangoldt partial summation give \(\mathbb E_{\mu_H}|\Gamma|\sim A(\log H)^2/(2\pi)\). This proves the formula for \(L_{K,H,B}\). Every chosen unwrapped displacement is \(O(H/B)=o(1)\) by the maximum local Farey gap \(O(\delta/B)\). The signed squared chord has the same leading term.

In the small-cutoff regime \(H=o(K^{2/3})\), the uncalibrated endpoint mean squared chord is asymptotic to \(AH^5\log H\,\mathbb E[\omega^6]/(720\pi K^4)\). Thus \(B^3\gg K^5\log H/H^5\), in the sense that the ratio tends to infinity, is exactly the condition for the calibration error norm to be of smaller order than the uncalibrated error norm within this height regime. The \(L^2\) triangle inequality then preserves the uncalibrated leading term.

There is also a direct calibration to the ideal phase. Round to the nearest unwrapped phase for the parameter \(u=\tan t\). The clock now approximates \(F_K(u)=2Kt\) directly. At each \(g\) the positive parameter window is \([\tan(a\delta),\tan(b\delta)]\), and the frequency integration adds a density factor \(1/(1+u^2)=1+o(1)\). Fixed inner and outer intervals with endpoints \((a\pm\eta)\delta,(b\pm\eta)\delta\) squeeze the same Farey constant. The resulting endpoint mean squared chord is asymptotic to \(L_{K,H,B}\) throughout \(H=o(K)\). At each return the unwrapped phase error is the terminal error multiplied by the fraction of completed active steps. Each rational parameter chosen by this calibration compiles into the same three-instruction clock.

The direct calibration also gives a bound for each fixed \(\omega\in[a,b]\). Suppose \(B\ge C K\) for a sufficiently large constant depending on \(a,\gamma_1\). Then \(1/B\le|\tan t|/2\) on the whole retained support. For \(u=|\tan t|\), both bracketing fractions lie in \([u/2,2u]\), so their smaller denominator is at least \(1/(2u)\). Their larger denominator exceeds \(B/2\), giving a gap at most \(4u/B\). Hence the squared endpoint error is \(O(g^2/B^2)\). Partial summation gives \(\mathbb E_{\mu_H}\Gamma^2=O(H\log H)\), so the conditional mean squared error is \(O(H\log H/B^2)\), uniformly in \(\omega\). In particular this is smaller than the uncalibrated error by a factor tending to zero when \(\sqrt K=o(H)\) and \(H=o(K)\), by the two cutoff regimes above. Conversely if \(B=o(K)\), every nonzero parameter produces an absolute unwrapped phase of at least \(2K\arctan(1/B)\to\infty\). The fixed positive first ordinate then selects zero phase and contributes a positive lower bound to the conditional unwrapped error. Thus \(B\) of order \(K\) is the sharp growth order for vanishing conditional unwrapped error in this cutoff range.

At the linear scale \(B/K\to\beta\in(0,\infty)\), the first positive reachable phase tends to \(2/\beta\). For a fixed input magnitude \(\theta=|\omega\Gamma|>2/\beta\), rounding \(\cot(\theta/(2K))\) to an integer denominator for a unit numerator gives phase \(\theta+o(1)\). Equality uses the fraction \(1/B\). Below \(2/\beta\), the nearest phase is either zero or the first positive phase, giving limiting squared error \(\min(\theta,2/\beta-\theta)^2\). For \(g\) above a fixed sufficiently large height, the bracketing estimate applies and the total contribution is \(O(H\log H/K^2)=o(1)\). The other ordinates form a finite set, so the conditional mean squared error converges to the average of this limiting error under the full signed zero law, with zero contribution for \(\theta\ge2/\beta\). The sharp convergence condition is \(\liminf B/K\ge 2/(\omega\gamma_1)\) for fixed \(\omega\), or \(\liminf B/K\ge 2/(a\gamma_1)\) for the uniform frequency average.

### Simultaneous denominator limits for two tick sizes {#cayley-two-tick-denominator}

Suppose \(M=Nq+r\) with \(q\ge1\) and \(0<r<N\). Let \(z=\widehat\theta/(2M)\) be the common rational parameter, and apply the same reduced denominator bound \(B\) to \(qz\) and \((q+1)z\). The largest admissible reduced denominator of \(z\) is exactly
\[
 d_{\max}(B,q)=
 \max_{\substack{u\mid q\\v\mid q+1}}
 uv\left\lfloor\frac{B}{\max(u,v)}\right\rfloor .
\]
Indeed for a reduced denominator \(d\), put \(u=\gcd(d,q)\), \(v=\gcd(d,q+1)\). They are coprime and \(d=uvc\) for an integer \(c\). The two reduced denominators are \(vc\) and \(uc\), so \(c\le B/\max(u,v)\). Conversely every positive \(d=uvc\) in the stated range is admissible, since multiplying \(1/d\) by \(q\) cancels at least \(u\), and multiplying by \(q+1\) cancels at least \(v\). In particular, if \(P\) is the smaller of the largest divisors of \(q\) and \(q+1\) at most \(B\), then \(BP/2\le d_{\max}\le BP\).

The smallest positive unwrapped terminal phase is obtained by \(z=1/d_{\max}\) in \(F(z)=2[(N-r)\arctan(qz)+r\arctan((q+1)z)]\). If \(d_{\max}/M\to0\) and \(N\to\infty\), this phase tends to infinity. It follows that any fixed first positive ordinate has a nonvanishing unwrapped calibration error. If \(d_{\max}/M\to\infty\) and \(H=o(N)\), invert \(F\) on the target window and round to the grid of spacing \(1/d_{\max}\). Every grid point still satisfies both denominator limits after reduction. Since \(F'\le 2M\), the uniform endpoint phase error is at most \(M/d_{\max}\to0\). For example, a prime \(q>B\) forces \(d_{\max}=B\) and rules out a denominator budget of order \(N\) when \(q/N\to\infty\), despite that budget sufficing for equal steps.

### The critical denominator budget can leave a phase lattice {#cayley-critical-two-tick}

Keep two active tick sizes \(q,q+1\), with \(M=Nq+r\), \(0<r<N\), and bound the reduced denominators of \(qz,(q+1)z\) by \(B\). The terminal phase is
\[
 F_N(z)=2\bigl[(N-r)\arctan(qz)+r\arctan((q+1)z)\bigr].
\]
Use nearest unwrapped phase to the signed target \(\theta=\omega\Gamma\). The following limits use a fixed positive frequency, \(H,N\to\infty\), and \(H=o(N)\).

If \(q=o(N)\), \(B/N\to\beta>0\), and \(M/(Nq)\to s\), the limiting phase set on bounded intervals is
\[
 S=\{0\}\cup(-\infty,-2s/\beta]\cup[2s/\beta,\infty).
\]
Indeed, the maximum common denominator is at most \(qB\). The admissible grids with denominators \(q(q+1)c\), \(1\le c\le\lfloor B/(q+1)\rfloor\), show that this maximum is asymptotic to \(qB\). The first positive phase therefore tends to \(2s/\beta\). For a fixed \(\theta>2s/\beta\), round \(2M/[\theta q(q+1)]\) to an integer \(c\) in the admissible range. This number tends to infinity and stays a fixed relative distance below the upper bound. The choice \(z=1/[q(q+1)c]\) gives \(F_N(z)=\theta+o(1)\), since the step angles are \(O(1/N)\). At the boundary use the first positive phase and reflect the construction for negative targets.

The behavior changes when both tick sizes grow with \(N\). Fix \(\lambda>0\) and choose increasing primes \(p_j\equiv1\pmod{j!}\) by Dirichlet's theorem. Set \(q=p_j\), \(q/N\to\lambda\), and let \(0<r<N\) be arbitrary. At \(B=p_j\), the limiting signed phase set on bounded intervals is the lattice \((4/\lambda)\mathbb Z\). At \(B=p_j+1\) it is \((2/\lambda)\mathbb Z\). At \(B=p_j-1\) all nonzero phases leave every bounded interval.

Write \(p=p_j\) and let \(d\) be the reduced denominator of \(z\). A denominator \(d\le B\) has \(|z|\ge1/B\) when \(z\ne0\), and thus gives an absolute phase at least \(2N\arctan(p/B)\). For \(d>B\), the bound on the denominator of \(pz\) requires \(p\mid d\). Write \(d=pvc\) with \(v=\gcd(d,p+1)\). The denominator of \((p+1)z\) is \(pc\). At \(B=p-1\) this is impossible. At \(B=p\) or \(p+1\), it forces \(c=1\), and \(v\mid p+1\) with \(v\le B\). Thus a nonzero magnitude is of the form \(z=m/[p(p+1)]\), where \(m\) is a positive integer multiple of \(k=(p+1)/v\). A bounded phase forces \(m\) bounded because the smaller step angle is \(\arctan(m/(p+1))\). For bounded \(m\), the phase converges uniformly to \(2m/\lambda\).

When \(B=p\), one has \(k\ge2\). Each bounded \(k\) eventually divides \(j!\), so \(k\mid p+1\) and \(p\equiv1\pmod{j!}\) force \(k\mid2\). The grid with \(v=(p+1)/2\) realizes every even \(m\), as reducing the common parameter can only decrease either rotor denominator. When \(B=p+1\), take \(v=p+1\) to realize every integer \(m\). These local limits determine the distance from every fixed input to the nearest phase because zero is always available and only bounded phases can improve its error.

In the sublinear case and in both lattice cases, one admissible grid has denominator comparable to \(M\). On the retained window \(H=o(N)\), invert \(F_N\), whose range is \((-\pi N,\pi N)\), and round to this grid. The derivative \(F_N'\le2M\) bounds the nearest unwrapped error uniformly by a constant. Dominated convergence with the full signed zero law therefore gives limits equal to the expectations of squared distance to the respective sets. Here the retained measure is the full law conditioned on \(|\Gamma|\le H\), with conditioning mass tending to one. The RH-based Littlewood remainder in the preceding chapter gives an actual ordinate arbitrarily close to every sufficiently large target height. Take targets \((4/\lambda)(n+1/2)/\omega\) to see that the expectation for \((4/\lambda)\mathbb Z\) is strictly larger than that for \((2/\lambda)\mathbb Z\). Take midpoints of the finer lattice for a strictly positive expectation there as well. Every actual occurrence has positive mass.

For \(B=p-1\), the nearest phase to every retained target is zero because \(H=o(N)\) and all nonzero phases have magnitude at least \(2N\arctan(p/(p-1))\). The unwrapped mean squared error is then \(\omega^2\mathbb E_{\mu_H}\Gamma^2\sim (A/\pi)\omega^2H\log H\) by the paired zero weights. A one-unit change of the denominator budget at this critical scale can therefore change unwrapped error from divergent to bounded, and the next unit gives a strictly smaller limiting error.

The signed unit-circle projection of the reachable phases at \(B=p\) and \(B=p+1\) becomes dense uniformly on the circle for every \(\lambda>0\). In either case use the admissible grid \(z=2n/[p(p+1)]\). For \(2n/p\to x\in(0,1)\), the phase difference from \(n\) to \(n+1\) tends to \(4/[\lambda(1+x^2)]\), by differentiating the two arctangents. Choose \(x\) so that this limit divided by \(2\pi\) is irrational. For every fixed length, the block of that many consecutive phases starting near \(xp/2\) approaches a translate of the corresponding irrational rotation block. Arbitrarily fine finite nets of the circle result. Thus optimizing the signed chord directly on the terminal projection gives vanishing error uniformly in the target. This change of readout can hide the positive unwrapped timing error even for a lattice spacing commensurate with \(2\pi\).

For the balanced order, the prefix after \(j\) slots has \(\lfloor jr/N\rfloor\) larger ticks. Its phase minus \(j F_N(z)/N\) is exactly
\[
 -2\{jr/N\}\,[\arctan((q+1)z)-\arctan(qz)],
\]
of magnitude at most \(2|z|\). For nearest unwrapped calibration in the three bounded-error regimes above, \(q|z|=O((H+1)/N)\) uniformly, by the lower bound \(2N\arctan(q|z|)\) for the terminal magnitude. The extra path discrepancy tends uniformly to zero.

For the prime sequences there is also a bound uniform in all \(z\). The derivative of \(\arctan(kz)\) with respect to \(k\) has absolute value at most \(1/(2k)\), so the prefix discrepancy is at most \(1/q\). At a fixed input \(\theta\), write \(D=|F_N(z)-\theta|\). When \(D\le\pi\), the final return has signed chord error \(2\sin(D/2)\). When \(D>\pi\), choose \(j\) nearest to \(\pi N/D\), which lies within half a slot of \([1,N]\) for large \(N\) since \(D\le\pi N+|\theta|\). The uniform-clock phase difference at that return lies within \(D/(2N)\le\pi/2+o(1)\) of a half turn. Including the prefix discrepancy, the signed chord there is at least \(\sqrt2-o(1)\). Thus the maximum signed chord over the returns can tend to zero only when the unwrapped terminal distance tends to zero. Under the signed zero law some fixed ordinate has positive distance to each limiting lattice, so the optimal mean squared maximum chord over returns has a strictly positive lower limit. This supplies two different error limits for the terminal-only and all-return observations of the same clock.

It suffices to observe the returns at slot numbers \(1,2,4,\ldots\) up to \(N\), including the last return. For \(D>\pi\), use the first observed slot with \(jD/N\ge\pi/2\). Consecutive slot numbers have ratio at most two and \(D/N\le\pi+o(1)\), hence the observed phase difference is in \([\pi/2,\pi+o(1)]\) up to the prefix discrepancy. The spectral lower bound persists with these logarithmically many observations.

The logarithmic order is sharp for uniform pairwise discrimination at a fixed positive terminal separation and a sufficiently small fixed chord tolerance. Restrict the two compared clock programs to \(|(p+1)z|\le1\), so their terminal phase difference is at most \(\pi N\). The same geometric slot sequence detects the prescribed separation, using the last return for differences at most \(\pi\). Conversely, the admissible even grid with \(2n/p\in[1/4,1/2]\) has order \(N\) distinct clocks whose adjacent terminal phases differ by at least a fixed positive constant. Taking every fixed number of grid points gives the prescribed separation and keeps order \(N\) clocks. For each sampled return partition the signed circle into a fixed number \(L\) of arcs of chord diameter below the tolerance. A set of \(m\) deterministic returns assigns at most \(L^m\) records. If this is smaller than the number of clocks, two terminal-separated programs fall in the same record. Uniform stable discrimination on this chart therefore needs order \(\log N\) returns.

### Precision of a fixed number of signed return observations {#cayley-return-precision}

Use the prime two-tick clock with \(q=p\), \(p/N\to\lambda\in(0,\infty)\), \(B\in\{p,p+1\}\), and restrict the common parameter to \(|(p+1)z|\le1\). Write \(Y_j(z)=e^{i\Phi_j(z)}\) for the signed spinor after return \(j\), with \(\Phi_N(z)=F_N(z)\). The preparation has unit spinor \(1\). An unknown reference phase multiplies every observed \(Y_j\) in one run by the same unit complex number.

An exact pair of adjacent signed observations determines the entire unwrapped clock even with an unknown reference. The quotient \(C=Y_{j+1}/Y_j\) is the Cayley factor for the known tick size \(k_j\in\{p,p+1\}\) at that step. Consequently
\[
 z=\frac{\operatorname{Im} C}{k_j(1+\operatorname{Re} C)}.
\]
The chart gives \(\operatorname{Re} C\ge0\). With a known preparation phase, the first return determines the parameter by the same formula. For an adjacent pair of measured unit spinors with chord errors at most \(\varepsilon\), their quotient has chord error at most \(2\varepsilon\). The map \(w\mapsto\operatorname{Im}w/(1+\operatorname{Re}w)\) is Lipschitz on the chart and a fixed neighborhood of it. Truncating the estimated parameter to the chart and using \(F_N'\le2M\) bounds the recovered unwrapped terminal phase error by \(O(N\varepsilon)\).

Fix a positive terminal separation \(d_*\). For \(k\) deterministic return slots, measure the smallest maximum observed chord between two admissible programs whose unwrapped terminal phases differ by at least \(d_*\). The largest achievable value over choices of slots is of order \(N^{-1/k}\) with a known phase reference. With an unknown common reference and \(k\ge2\), define the observed chord by minimizing over the common phase factor between the two records. The sharp order is then \(N^{-1/(k-1)}\). A single observation with an unknown reference has zero such separation.

For a known reference use \(k\) slots \(j_i=\lfloor N^{i/k}\rfloor\), \(0\le i<k\). Let \(D=|F_N(z)-F_N(z')|\). Both programs lie in the chart, so \(D\le\pi N\). At every slot the phase difference differs from the linear expression \(jD/N\), in magnitude, by at most \(2/p\) using the balanced prefix formula. Choose the largest sampled slot with \(jD/N\le\pi\). If it is the last sampled slot, then \(jD/N\ge c(d_*)N^{-1/k}\). Otherwise the next slot exceeds the half turn, and the adjacent slot ratio \(O(N^{1/k})\) gives the same lower bound. On this interval chord and angle are comparable. For \(k\ge2\), the \(O(N^{-1})\) prefix correction is of smaller order. For \(k=1\), use the first step directly. Any single-step phase derivative on the chart is at least \(p\), and \(F_N'\le2N(p+1)\). The first-step angle separation is therefore at least \(pD/[2N(p+1)]\), with absolute separation at most \(\pi\).

For the unknown reference, divide every observed spinor by the first observed spinor. If \(\rho\) is the maximum chord between these relative observations, the minimum maximum chord over a common phase factor lies between \(\rho/2\) and \(\rho\). The upper bound aligns the first observations, and the lower bound follows from the triangle inequality for quotients of unit complex numbers. Use first slot \(1\) and relative slot differences \(\lfloor N^{i/(k-1)}\rfloor\), \(0\le i<k-1\). The two-prefix correction is \(O(1/p)\); for \(k=2\) the quotient gives one step, to which the same derivative bound applies.

For the matching upper bounds over all slot choices, the admissible grid \(z=2n/[p(p+1)]\) with \(2n/p\in[1/4,1/2]\) has order \(N\) members. The terminal phase separation of adjacent members is bounded below by a positive constant. Taking every fixed number of members gives separation at least \(d_*\), still with order \(N\) members. Exact observations give points in the product of \(k\) signed circles. Divide each circle into \(L\) arcs of equal length. Choosing \(L\) of order \(N^{1/k}\) so that the number of cells is less than the number of programs gives a colliding pair with maximum chord \(O(N^{-1/k})\). For an unknown reference, apply the argument to the \(k-1\) relative circles. This also gives an \(O(N^{-1})\) upper bound on uniform stable separation for any pair of observations with the unknown reference, matching adjacent observations.

Use now the retained signed zero law, fixed \(\omega>0\) and \(H=o(N)\), along the prime congruence sequence of the preceding result. For an input \(\theta=\omega\Gamma\), compare the geometric-slot record to \(e^{ij\theta/N}\), and minimize its maximum chord over admissible \(z\). For the known-reference design the mean square of this optimal maximum chord is of order \(N^{-2/k}\). For the relative design it is of order \(N^{-2/(k-1)}\). To bound it above, invert \(F_N\) on the target window and round to the admissible even grid within the chart. This gives \(|F_N(z)-\theta|=O(1)\) uniformly. At the chosen return slots, the time fractions are \(O(N^{-1/k})\), or \(O(N^{-1/(k-1)})\) for the relative slot differences. The uniform prefix corrections preserve these orders.

For the lower bound, take one fixed actual ordinate for which \(\theta\) is outside the corresponding limiting unwrapped lattice. Its existence follows from the RH-based Littlewood estimate used above, and it has positive mass. On this ordinate \(|F_N(z)-\theta|\) has a fixed positive lower bound for every admissible program when \(N\) is large. Compare each program to the real chart parameter \(z_\theta=F_N^{-1}(\theta)\). The geometric-slot separation proofs apply to this pair, since the derivative and prefix estimates hold throughout the real chart. Also \(|z_\theta|=O((Np)^{-1})\) for this fixed \(\theta\), so the spinor from \(z_\theta\) differs from the target record by \(O((Np)^{-1})\) uniformly, by the exact prefix correction. This is smaller than the separation in each design, including one anchored return or two adjacent relative returns. The fixed atom then yields the claimed mean-square lower bounds.

### Projective axes and a boundary ambiguity {#cayley-projective-return-precision}

In the clock's fixed rotation plane, a spinor \(Y=e^{i\phi}\) gives the axes \(Yi\overline Y=i\) and \(Yk\overline Y=\cos(2\phi)k-\sin(2\phi)j\). The transverse axis alone determines the projective value \(Y^2\). A pair of time observations gives the squared Cayley factor \(C^2\) when it straddles one step, even with an unknown common phase reference. If \(C\) has positive real part, take the unique square root with positive real part and then recover \(z\) by the preceding formula. [Oriented-axis readout](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md)

Across a tick of size \(p\), the chart gives \(|pz|\le p/(p+1)<1\), so this inverse is unique throughout the chart. For the projective chord \(|C^2-(C')^2|=2|\sin(\arg C-\arg C')|\), the angle difference is at least \(pD/[2N(p+1)]\) and at most \(4\arctan(p/(p+1))=\pi-4\arctan(1/(2p+1))\). Hence a terminal separation \(D\ge d_*\) gives projective chord \(\Omega(N^{-1})\) when \(p/N\to\lambda\). Circle packing gives the matching \(O(N^{-1})\) limit for a single relative projective observation. The first step always has size \(p\), so one anchored projective return is sufficient. With an unknown phase and observations starting at slot \(1\), a later step of size \(p\) is available whenever \(N-r\ge2\).

Across a step of size \(p+1\), the ambiguity on the closed real chart is exactly its pair of endpoints \(z=\pm1/(p+1)\). The corresponding step factors are \(i,-i\) and have the same square. Both endpoints are admissible at \(B=p+1\). At \(B=p\) they are excluded, and the admissible chart parameters have \(|z|\le(p-1)/[p(p+1)]\). Indeed a reduced denominator at most \(p\) gives only zero on the chart. Any larger admissible denominator is \(pv\) for a proper divisor \(v\) of \(p+1\), so \(z=m/[p(p+1)]\) with \(m\) a multiple of \((p+1)/v\ge2\). Equality \(|m|=p\) would require that divisor of \(p+1\) to divide \(p\). The resulting margin for \(B=p\) gives the same order \(N^{-1}\) projective chord separation across either tick size.

At \(B=p+1\) and \(r=N-1\), all steps after the first are of size \(p+1\). For the two boundary parameters, the projective records of all returns after the preparation agree up to one common projective phase factor, since their ratios at every later step coincide. Their unwrapped terminal phases are \(F_N(1/(p+1))\) and its negative, with separation of order \(N\). This is an exact ambiguity for all axis observations in this setting. The signed ratio of two adjacent returns resolves the two programs.

### Recovering the unwrapped clock from noisy signed returns {#cayley-noisy-return-recovery}

Use the preceding prime two-tick chart, with \(B=p\) or \(p+1\), \(p/N\to\lambda>0\), and \(|(p+1)z|\le1\). Each signed observation lies on the unit circle and has adversarial angular error at most \(\eta\), measured modulo \(2\pi\). An unknown reference is one common circle factor for all observations of the run. Allow observations at successive, possibly adaptively chosen return slots. Write \(\ell=k\) for \(k\) observations with a known preparation phase, and \(\ell=k-1\) when a common reference phase is unknown.

For each fixed \(k\), the minimax expected absolute error of reconstructing the unwrapped terminal phase on the continuous real chart is
\[
 \Theta\bigl(\max\{\eta,N\eta^\ell\}\bigr).
\]
The lower bound allows randomized adaptive policies. On the finite admissible rational chart, the number of observations for exact reconstruction with worst-case success probability at least \(2/3\) is
\[
 \Theta\left(1+\frac{\log N}{\log(1/\eta)}\right).
\]
An unknown reference costs a baseline observation. The estimates hold for \(\eta>0\) below a fixed sufficiently small constant, which may depend on \(\lambda\) for exact reconstruction. A deterministic schedule with the same asymptotic cost succeeds on every admissible error sequence, and reconstruction determines every unwrapped return.

Use the terminal angle \(x=F_N(z)\) as the real parameter. For a block of \(m\) slots starting after return \(a\), let \(G_{a,m}(x)=\Phi_{a+m}(z)-\Phi_a(z)\). Each step derivative with respect to \(z\) lies between \(p\) and \(2(p+1)\), as does the average derivative \(F_N'(z)/N\). Therefore
\[
 \frac{m}{4N}\le G_{a,m}'(x)\le\frac{4m}{N}.
\]
With known preparation phase take \(a=0\), using angular error bound \(\beta=\eta\). With an unknown reference first read slot \(a=1\) and divide all later readings by it, using \(\beta=2\eta\). The latter uses one fixed baseline for all subsequent blocks. Correlation of the relative errors leaves the pointwise error bound intact. With zero effective reads the midpoint of the initial interval gives error \(O(N)\).

First read the block of length one. The true angle of one step ranges over an interval of length at most \(\pi\). A report with error at most \(\beta\) has a unique lift near this interval, as its \(\beta\)-neighborhood has length less than \(2\pi\). Inverting the allowed angle interval leaves an interval of possible \(x\) of width \(W\le8N\beta\). For a subsequent read, set
\[
 m=\min\left(N-a,\left\lfloor\frac{N}{16W}\right\rfloor\right).
\]
If the width is zero, the parameter is known. Otherwise the true block angle varies across the current interval by at most \(1/4\) radian, so again there is a unique lift. Intersecting the corresponding inverse interval with the prior interval leaves width at most \(8N\beta/m\). If the last read used length \(m_{\rm old}\) and the end of the clock has yet to be read, the next length is at least \(m_{\rm old}/(256\beta)\), unless it reaches \(N-a\). Indeed \(N/(16W)\ge m_{\rm old}/(128\beta)\), and for \(\beta\le1/512\) the floor loses at most a factor two. The chosen lengths are therefore positive and increasing. At length \(N-a\), the final width is at most \(16\beta\). Otherwise after \(\ell\) reads it is at most \(N(256\beta)^\ell/32\). The same guarantees use a predetermined schedule by substituting the upper width bound \(8N\beta/m_{\rm old}\) at each step. This gives the upper continuous error bound for fixed \(\ell\), with the center of the remaining interval as estimate.

For the information lower bound, have the error source round every clean angle to the nearest of \(Q=\lceil\pi/\eta\rceil\) evenly spaced circle points. Its angular error is at most \(\eta\), and each read has at most \(Q\) outputs. Fix the random seed of any policy. With a known reference there are at most \(Q^k\) transcripts. With an unknown reference take a uniform independent common phase in the input prior. Conditional on the first quantized reading, the prior of \(x\) is still unchanged, because the first queried slot is fixed given the seed and its clean phase is rotated by that uniform phase. Each first-reading branch has at most \(Q^{k-1}\) transcripts. Thus for a uniform prior on any \(T\) sufficiently separated phases, average success within less than half their spacing is at most \(Q^\ell/T\). Averaging the bound over policy seeds proves it for randomized policies. The continuous chart has terminal interval of length proportional to \(N\). Take \(2Q^\ell\) equally spaced phases to get a worst-case expected error of at least \(cN/Q^\ell\). Two phases separated by a small constant times \(\eta\) also have at most \(2\eta\) angle separation at every return by the derivative bound. Their coordinatewise midpoint reports are admissible for both and give the same transcript under every seed. This gives the \(\eta\) lower bound.

For the finite chart, a nonzero \(z\) with reduced denominator \(d\le B\) has \(|z|\ge1/B\). This leaves only the boundary \(|z|=1/(p+1)\) at \(B=p+1\). For \(d>B\), the prime divisor argument gives \(d=pv\) with \(v\mid p+1\). All these values lie on the grid of spacing \(1/[p(p+1)]\). Thus distinct chart parameters have terminal phases separated by at least \(N/(p+1)\), using \(F_N'\ge Np\). The admissible even grid already provides order \(N\) distinct phases. The quantized-transcript bound with the uniform prior on this grid gives the logarithmic lower query bound. The interval procedure gives the upper bound by stopping once its width is less than the minimum phase separation. Since \(p/N\to\lambda\), the width at full length is below that separation for sufficiently small fixed \(\eta\). The arithmetic parameter can then be recovered by the unique admissible grid member in the interval.

For a continuous parameter estimate, the same derivative bound at \(a=0\) gives \(\max_{j\le N}|\Phi_j(z)-\Phi_j(\widehat z)|\le4|x-\widehat x|\). Exact finite recovery therefore recovers the full unwrapped path. For calibration against the actual signed zero law, the interval procedure can distinguish the fixed positive terminal lattice gap proved under RH whenever the terminal uncertainty is below that gap.

### Noise thresholds for oriented-axis returns {#cayley-projective-noise-threshold}

Keep the prime two-tick chart \(|(p+1)z|\le1\), with \(p/N\to\lambda\in(0,\infty)\), \(B=p\) or \(p+1\), and \(L=N-r\) low ticks of size \(p\). At each return the transverse oriented axis reports the projective phase \(e^{2i\Phi_j(z)}\). Noise of radius \(\eta\) is measured in angular distance on this reported circle. With a known preparation reference, return zero has fixed phase. With an unknown common reference, measurements start at return one and share an unknown rotation of the reported circle.

For \(B=p+1\) the exact-recovery noise threshold is of order \(\min(1,L/p)\) with a known reference. It is of order \(\min(1,(L-1)/p)\) with an unknown reference and \(L\ge2\). At \(L=1\) and unknown reference there is an exact collision. When \(L=o(p)\), the thresholds are exactly
\[
 \eta_{\rm known}=\frac{L\,\delta_p}{2},\qquad
 \eta_{\rm unknown}=\frac{(L-1)\,\delta_p}{4},\qquad
 \delta_p=8\arctan\frac{1}{2p+1}.
\]
Uniform identification is possible strictly below each positive threshold. A common noisy record exists at the threshold. Both the sharp sparse-low-tick thresholds and the orders above hold using logarithmically many returns. At \(B=p\), a fixed positive noise radius is tolerable uniformly in \(L\), with either reference convention.

For a fixed list of slots, compare clean records by maximum circular angular distance. With unknown reference minimize this maximum over a common rotation of one record. Denote the resulting distance for a pair by \(R\). The clean records admit a common noisy record of radius \(\eta\) exactly when \(R\le2\eta\). The triangle inequality proves necessity and the coordinatewise angular midpoints prove sufficiency. Therefore exact identification below half the minimum pair distance follows by selecting the only compatible parameter from the finite chart. If a pair has common reports at every slot, these reports also defeat any adaptive selection of slots.

Use \(a=0\) for the known reference and \(a=1\) for the unknown reference, and write \(T=N-a\). Include the baseline \(a\) in the comparison, with return zero supplied by the known preparation. Observe the additional slots \(a+m\) for \(m=1,2,4,\ldots\) up to \(T\), including \(m=T\). For two distinct parameters \(z>z'\), the doubled phase differences per tick have values
\[
 b_k=4\bigl(\arctan(kz)-\arctan(kz')\bigr)\in[0,2\pi],
 \qquad k=p,p+1.
\]
Since \(|\partial_k(4\arctan(kz))|\le2/k\), the two values differ by at most \(4/p\). If the sampled pair has very small \(R\), comparing the first post-baseline slot to the baseline shows that its \(b_k\) lies within \(2R\) of zero modulo \(2\pi\). Consequently both \(b_k\) are close to zero, or both are close to \(2\pi\). In the latter case use the nonnegative deficits \(2\pi-b_k\). In either case denote the selected nonnegative increments by \(u_p,u_{p+1}\). Both are at most \(2R+4/p\) and their difference is at most \(4/p\).

Let \(S_m\) be their sum over the first \(m\) slots after the baseline, and \(S=S_T\). The cumulative low-tick count at return \(j\) is \(\lceil jL/N\rceil\). Subtracting the baseline count gives a count within two of \(m/T\) times the full low count after the baseline. Thus \(|S_m-(m/T)S|\le8/p\). If \(S\ge\pi/4\), the first sampled block with \((m/T)S\ge\pi/8\) has \((m/T)S\le\pi/4\) by the dyadic ratios. The first block is below \(\pi/8\) because \(S/T\le2R+4/p\) for sufficiently small \(R\) and large \(p\). Its sampled relative difference is then bounded away from zero modulo \(2\pi\), contradicting small \(R\). Therefore \(S<\pi/4\) for every sufficiently close pair. In this case the sampled differences lie in a short monotone arc with both endpoints observed. The maximum distance to zero in the known-reference model is \(S\). The optimal rotation radius in the unknown-reference model is \(S/2\).

All finite chart parameters lie on the grid of spacing \(1/[p(p+1)]\), and their unwrapped terminal phases differ by at least \(N/(p+1)\). If the increments used above are \(b_k\) themselves, \(S\) is twice that terminal difference with the initial step removed when \(a=1\). The removed step is at most \(4/N\) of the full doubled difference by the derivative bounds. This gives a uniform positive lower bound on \(S\). Hence sufficiently close pairs must use the deficit branch.

At \(B=p+1\), the low-tick deficit is at least \(\delta_p\), and each high-tick deficit is nonnegative. With baseline zero the deficit sum is at least \(L\delta_p\). With baseline one the first low tick is removed, so the sum is at least \((L-1)\delta_p\). The two endpoint parameters \(z=\pm1/(p+1)\) attain these deficit sums since the high-tick deficit is zero. When \(L=o(p)\) they lie in a short arc, giving the stated exact minimum distances for both the sparse record and the full record. For general \(L\), the same lower bound for sufficiently close pairs and the circular upper bound of \(\pi\) prove the stated orders. At \(B=p\), the chart restricts \(|(p+1)z|\le1-1/p\). Every deficit is then at least \(8\arctan(1/(2p-1))\), so the total over \(N-a\) slots is bounded below by a positive constant. This proves constant noise tolerance in that case.

One signed step angle, measured across the first block after the baseline, gives constant noise tolerance also at \(B=p+1\). It can be obtained from the first signed return with a known preparation or from two consecutive signed returns with a shared unknown phase. For sufficiently close projected records in the deficit branch, that signed angle differs by \(b_k/2\), which is near \(\pi\). A bounded signed error of sufficiently small fixed radius separates the pair. The other branch already has a uniform positive separation on the dyadic projective record. This gives a concrete timing consequence of retaining the sign of the spinor for one step.

### Timing recovery with one signed step or one sign bit {#cayley-sign-assisted-recovery}

Use the prime two-tick chart with \(B\in\{p,p+1\}\), \(p/N\to\lambda>0\), and \(|(p+1)z|\le1\). Write \(x=F_N(z)\) for the unwrapped terminal phase. Supply one signed step angle with angular error at most \(\sigma\). With a known preparation phase this is the first return. With an unknown common phase it is the signed ratio of returns one and two. Subsequent oriented-axis reports have angular error at most \(\eta\) on the doubled-angle circle. With an unknown reference also take a projective reading at return two with this same accuracy. Later readings are compared to that baseline. With a known reference use the preparation as the projective baseline. Here \(k\) counts the later projective readings.

For fixed \(k\), on the continuous real chart the minimax expected absolute error for \(x\) has order
\[
 \min\{N\sigma,\ \max(\eta,N\sigma\eta^k)\}.
\]
On the finite admissible chart, exact recovery with worst-case success probability at least \(2/3\) takes, including the signed step and any baseline, order
\[
 1+\frac{\log(\max\{1,N\sigma\})}{\log(1/\eta)}
\]
readings. These statements use positive \(\sigma,\eta\) below fixed sufficiently small constants. For the finite result the constants may depend on \(\lambda\). If \(N\sigma\) is sufficiently small, the signed step by itself resolves the arithmetic grid. The error bounds are uniform over the low-tick count \(L=N-r\), including \(L=1\).

The signed step lives in \([-\pi/2,\pi/2]\). Its report has a unique lift near this interval. Inverting the step on the real chart restricts \(x\) to an interval of width \(W_0\le8N\sigma\), by the single-step derivative bound. Let \(a=0\) for known reference and \(a=2\) for unknown reference. For a later block of \(m\) slots let
\[
 G_{a,m}(x)=2(\Phi_{a+m}(z)-\Phi_a(z)).
\]
The signed-clock derivative bounds give \(m/(2N)\le G_{a,m}'\le8m/N\). The relative projective angular error is bounded by \(\beta=\eta\) or \(2\eta\), respectively. At each step, with current terminal interval width \(W>0\), take
\[
 m=\min\left(N-a,\left\lfloor\frac{N}{32W}\right\rfloor\right).
\]
For \(\sigma\le1/512\) the first offset is at least two for large \(N\), so the later reads occur after the signed step. The image of the current interval has length at most \(1/4\), giving a unique lift. Inversion and intersection reduce the width to at most \(4N\beta/m\). Before the horizon a subsequent offset grows by a factor of at least \(1/(256\beta)\). Equivalently each width is bounded by the larger of \(8\beta\) and \(256\beta\) times the preceding width, using the lower bound \(\min(N-a,N/(64W))\) for the chosen length. At the horizon it suffices to stop with width at most \(8\beta\). The same construction works with a fixed schedule using certified width upper bounds. Together with the original signed interval this proves the continuous upper bound for fixed \(k\). The distinct finite-grid phases are separated by at least \(N/(p+1)\), so the interval can be stopped once it contains a unique grid phase. This gives the logarithmic count.

For the continuous lower bound restrict \(x\) to a centered interval of length \(cN\sigma\) for a sufficiently small constant \(c\). The derivative bounds allow a constant signed-step report throughout that interval. Quantize every projective report to \(Q=\lceil\pi/\eta\rceil\) equally spaced circle values. With unknown reference, use an independent uniform common phase in the input prior. The projective baseline then has the same distribution for every \(x\) after the constant signed report. Conditioning on its quantized value keeps the clock prior uniform. Thus after the signed report, and after the baseline if present, \(k\) projective readings have at most \(Q^k\) possible transcripts for each fixed random seed. A uniform prior on \(2Q^k\) equally spaced terminal phases gives expected error \(\Omega(N\sigma\eta^k)\). A pair of phases at separation \(c'\min(N\sigma,\eta)\) can also use identical midpoint projective reports at every possible slot, by the derivative bound, while sharing the constant signed report. This gives the other lower bound, including for randomized adaptive choices. On the finite chart the local interval already contains order \(N\sigma\) members of the even grid when \(N\sigma\) grows. Applying the same transcript bound to them gives the finite lower count.

The signed instrument can supply just one bit. Let \(\alpha\) be the signed angle of the first step used for calibration. Require the bit to give its sign for \(|\alpha|>\pi/4\), with either value allowed inside the central band. Read this bit and one projective measurement of the same step. For an unknown reference obtain that measurement by taking the projective ratio across the step. The positive bit restricts \(\alpha\) to \([-\pi/4,\pi/2]\), and the negative bit to \([-\pi/2,\pi/4]\). In either case \(2\alpha\) lies in an arc of length \(3\pi/2\), which has a unique lift with sufficiently small angular noise. The initial inverse interval now has width \(O(N\eta)\). The subsequent interval scheme gives the same rate as if this first projective read used a known lift. For known reference the preparation is the baseline. For unknown reference retain the projective reading immediately before this step as the baseline. The number of projective readings, including the first and any baseline, is of order \(1+\log N/\log(1/\eta)\). The bit increases the number of finite transcripts by at most two, so phase quantization on an order-\(N\) grid gives the corresponding lower bound. When \(B=p+1\) and \(L=1\) with unknown reference, the previously established exact boundary collision gives a case requiring additional information, and this bit is sufficient even with bounded measurement noise.

### A native quadrature reference supplies the clock sign bit {#cayley-native-sign-readout}

Let \(u\) be the unit spinor before a clock step, and let \(v=u e^{i\alpha}\) be the spinor after it, with \(|\alpha|\le\pi/2\). Split the same preparation into two coherent arms. Apply the clock step in one arm and prepare the quadrature \(r=ui\) in the reference arm. This model uses the coherent recombination of signed amplitudes. It allows an arbitrary common starting frame \(u\). The two balanced ports have probabilities \(P_\pm=\|r\pm v\|^2/4\). Their difference is the real inner product of the unit amplitudes,
\[
 C=P_+-P_-=\langle ui,u e^{i\alpha}\rangle=\sin\alpha .
\]
The phase common to the two arms cancels. The sign of this contrast yields the bit required by the preceding interval decoder. [Coherent reference-arm model](appendix-g-s-arc-common-native-readout.md)

The reference can be prepared with the native 64 bilateral gates. Write \(G_d(q)=L_dq\overline{R_d}\), using the sign-prime address of the gate catalog. At the known preparation \(1\), gate \(G_{1430}\) sends \(1\) to \(i\), since its left and right factors are \((1+i-j+k)/2\) and \((1-i+j+k)/2\). For an arbitrary \(u\), apply \(G_{4290}\) and then \(G_{13}\). Their left factors are \((1+i+j+k)/2\) and its conjugate. Their right factors are \(R_1=(1-i+j+k)/2\) and \(R_2=(1-i-j+k)/2=(-i)\overline{R_1}\). Hence
\[
 G_{13}\bigl(G_{4290}(u)\bigr)=u\,\overline{R_2R_1}=ui .
\]
The depth of the right multiplication as an operator on the whole carrier is exactly two. If \(Lq\overline R=qi\) for every \(q\), setting \(q=1\) gives \(\overline R=L^{-1}i\). Substitution implies that \(L\) commutes with every quaternion, so \(L\) is real. Each single native left factor has nonzero imaginary part. [Native addresses and signed actions](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md)

There are four one-gate preparations of \(i\) from \(1\). The condition \(L=iR\) forces the \(i\) coordinate of \(R\) to be \(-1/2\), and its other two imaginary signs are free. There are 32 shortest words for the operator \(q\mapsto qi\). The product of their left factors must be real, and is \(1\) because both factors have scalar part \(1/2\). Thus the first left factor has eight choices and the second is its conjugate. The second right factor is \((-i)\overline{R_1}\), which is native exactly when the \(i\) coordinate of the first right factor is \(-1/2\), leaving four choices. Exact enumeration of all 64 gates and 4,096 pairs gives the same counts.

Fix a closed sign test band \(a\le|\alpha|\le\pi/2\), where \(0<a\le\pi/2\). Let the actual reference be a unit spinor within angular distance \(\Delta\) of the chosen nominal reference, using the round metric on the unit spinors. Let the measured population contrast be \(V\langle r_{\rm actual},v\rangle\) with unknown visibility \(V\in[V_0,1]\), where \(V_0>0\), plus an additive error of magnitude at most \(\varepsilon\). For \(0\le\Delta<a\), the optimal threshold for one such contrast, over all fixed unit reference choices and all decision rules, is
\[
 \varepsilon_* = V_0\sin(a-\Delta).
\]
Strictly below it the sign is determined for every input in the band. A common report is possible at equality. In the sign-assisted clock take \(a=\pi/4\). On the open band \(|\alpha|>\pi/4\) the same supremal threshold can be attained, because the actual margin is strictly larger for each permitted angle.

For the upper guarantee with nominal \(ui\), the spherical distance from this reference to \(\operatorname{sgn}(\alpha)v\) is \(\pi/2-|\alpha|\). By the triangle inequality the signed contrast from the actual reference is at least \(V_0\sin(a-\Delta)\). For sharpness take \(\alpha=a\) and \(-a\), and let \(r_0\) be any nominal reference. Allow actual references \(r_0 e^{i\Delta}\) and \(r_0 e^{-i\Delta}\), respectively. Their angular errors are exactly \(\Delta\). By invariance of the inner product under simultaneous right rotation, the two resulting contrasts at visibility \(V_0\) are the projections of \(u e^{i(a-\Delta)}\) and \(u e^{-i(a-\Delta)}\) on \(r_0\), times \(V_0\). Their difference is at most \(2V_0\sin(a-\Delta)\) in absolute value. The midpoint of the two reports is allowed at error \(\varepsilon_*\). When \(\Delta\ge a\), taking the two reference rotations to have magnitudes \(a\) gives an identical contrast for the closed-band pair, even at zero additive error.

Under the coherent two-port sampling model, interpreting a single click as a sign gives success probability at least \((1+\varepsilon_*)/2\) in the closed band before additive readout error. Independent clicks at the same input reduce the sign error by majority vote, with probability at most \(\exp(-m\varepsilon_*^2/2)\) after \(m\) clicks. These bounds follow from the contrast and Hoeffding's inequality.

Oriented-axis records have an exact antipodal invariance. Every native operation is linear, and each axis \(qb\overline q\) is unchanged by \(q\mapsto-q\). Therefore an adaptive sequence of these operations and axis readouts has the same record on antipodal spinors. In particular the signed increments \(i,-i\) agree for this axis instrument. The shared coherent reference supplies the sign-sensitive cross term in the displayed contrast. The bounded-error threshold above refers to this coherent population readout.
