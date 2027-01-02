# Prime-power windows for the critical orthogonal-clock scale {#sec-ou-orthogonal-clock-dyadic-prime-windows}

Under the frozen classical RH premise, the pair-average criterion for replay from the actual prime-$2$ phase is equivalent to a mean-square estimate for signed prime sums in windows centered at $2^j$. The coefficient formula subtracts the smooth density and the resonant prime power exactly. The Brun–Titchmarsh inequality shows that the centers $2^j\le T^2(\log T)/(\log\log T)^3$ have vanishing contribution to the normalized mean square. An absolute first-moment condition suffices for replay and gives a larger range of vanishing contributions. For $K=(\log T)^2$, these windows have relative width $O((\log T)^2/T)$.

## Statement

Use the [frozen classical RH premise](https://github.com/the-omega-institute/trureturing-books/blob/4ca5b428f3fe9ca72341491f45c74fd49ba4cc6e/books/omega-unification/en/ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). Let $\mathcal L=\log T$ and let $N(T)$ count the positive ordinates $0<\gamma\le T$ with analytic multiplicity. Set $x_\gamma=\{\gamma\log 2/(2\pi)\}$, let $\mu_T$ be their empirical phase law, and put $a_T=T/(2\pi N(T))$. The [Fourier resolution theorem for joint replay](https://github.com/the-omega-institute/trureturing-books/blob/6e563c4913d1515d304e1470320823c9598f2044/books/omega-unification/en/appendix-g-orthogonal-clock-fourier-resolution.md#sec-ou-orthogonal-clock-fourier-resolution) uses the reference density $w_T$ whose Fourier coefficients are $\widehat w_T(0)=1$ and $\widehat w_T(j)=-a_T(\log 2)2^{-|j|/2}$ for $j\ne0$. We use the Fourier convention $e^{-2\pi i j x}$ for phase laws.

Fix an even nonnegative Schwartz function $\phi$ on $\mathbb R$ of integral one whose Fourier transform is smooth and supported in $[-1,1]$. Such a function is obtained by squaring the inverse transform of a nonzero real even smooth bump supported in $[-1/2,1/2]$ and normalizing. On the real line use $\widehat f(v)=\int f(y)e^{-2\pi i v y}\,dy$. Let $K=K_T$ satisfy $K/\mathcal L\to\infty$ and $K/T\to0$. Define $\phi_K(y)=K\phi(Ky)$, $F_K=\mathbf 1_{[0,1]}*\phi_K$, and $\Phi_K=\widehat F_K$, so $\Phi_K(0)=1$ and $\Phi_K$ is supported in $[-K,K]$.

For $j\ge1$, let $X=2^j$ and define the centered prime-power sum

$$
P_T(j)=\int_{[1,\infty)} \frac{1}{\sqrt u}\,
\Phi_K\!\left(\frac{T}{2\pi}\log\frac{u}{X}\right)
\bigl(d\psi(u)-du\bigr)-\frac{\log 2}{\sqrt X},
\qquad
\psi(u)=\sum_{n\le u}\Lambda(n).
$$

Only $Xe^{-2\pi K/T}\le u\le Xe^{2\pi K/T}$ contributes. The terminal subtraction removes the atom $n=X$.

**Theorem.** For all sufficiently large $T$ and uniformly over the integers $j\ge1$,

$$
\widehat\mu_T(j)-\widehat w_T(j)
   =-a_T\,\overline{P_T(j)}+O_\phi(K^{-1}+T^{-1}).
$$

In particular, the following statements are equivalent.

1. For every fixed $A\ge1$, with $B=\lfloor A\mathcal L\rfloor$, the ordered zero-pair average of the Fejér kernel of degree $2B$ is
   $N(T)^{-2}\sum_{0<\gamma,\gamma'\le T} K_{2B}(x_\gamma-x_{\gamma'})=1+o(\mathcal L^{-1})$, where $K_b(u)=(b+1)^{-1}|\sum_{\ell=0}^b e^{2\pi i\ell u}|^2$.
2. For every fixed $A\ge1$,

   $$
   \frac1{\mathcal L}\sum_{1\le j\le A\mathcal L}|P_T(j)|^2\longrightarrow0 .
   $$

Any two choices of $\phi,K$ satisfying the stated hypotheses give the same vanishing criterion. The pair-average condition suffices for actual-law transfer at $n^{p-1}\asymp\mathcal L$ in the prescribed midpoint model.

**Proven band.** Take $K=\mathcal L^2$. For any integer cutoff $M_T\ge0$ with $2^{M_T}=o(T^2\mathcal L/(\log\mathcal L)^2)$, the normalized sum $\mathcal L^{-1}\sum_{1\le j\le M_T}|P_T(j)|^2$ tends to zero. One may therefore start the second condition above at $j>M_T$, for example with

$$
M_T=\left\lfloor
\frac{2\mathcal L+\log\mathcal L-3\log\log\mathcal L}{\log 2}
\right\rfloor .
$$

**Replay criterion using a first moment.** At the same critical scale and with $K=\mathcal L^2$, it suffices to have

$$
\frac1{\mathcal L}\sum_{J_T<j\le A\mathcal L}|P_T(j)|\longrightarrow0
\qquad\text{for every fixed } A\ge1,
\qquad
J_T=\left\lfloor
\frac{2\mathcal L+2\log\mathcal L-3\log\log\mathcal L}{\log 2}
\right\rfloor .
$$

The contributions through $J_T$ tend to zero in this normalized first moment. For each criterion the remaining band may use the centered weighted sum over primes alone, with the same continuous subtraction in the definition of $P_T(j)$. The approach follows the smooth-window analysis of [Ford, Soundararajan and Zaharescu, §2](https://arxiv.org/html/0805.2745v3#S2.p5). The equivalence here uses the energy over the discrete centers $2^j$ and the proven bands use their geometric spacing.

## From the sharp zero cutoff to the local prime sum

Write $\xi=\log X$ and $H(t)=F_K(t/T)e^{i\xi t}$. The zero count on intervals of length $v\ge1$ has upper bound $O((v+1)\log(2+|t|+v))$ for an interval starting at $t$, by the Riemann–von Mangoldt formula and symmetry. The difference between $F_K(t/T)$ and $\mathbf 1_{(0,T]}(t)$ is at most

$$
C_{\phi,N}\left[(1+K|t|/T)^{-N}
               +(1+K|t-T|/T)^{-N}\right]
$$

for every fixed $N$. Indeed the convolution error is bounded by the tail of $\phi$ past the nearer endpoint of the indicator interval. Summing over signed zeros on successive dyadic shells about each endpoint, of innermost radius $T/K\ge1$, gives $O_\phi(T\mathcal L/K)$. For example the shell at distance comparable to $2^dT/K$ contributes at most a constant times $2^{-Nd}(2^dT/K+1)(\mathcal L+d+1)$, and the sum converges. Endpoint zeros counted in the prescribed half-open interval obey the same estimate. This proves

$$
\sum_{0<\gamma\le T}e^{i\xi\gamma}
 =\sum_\gamma H(\gamma)+O_\phi(T\mathcal L/K).
$$

For the explicit formula use the angular transform $\mathscr H(v)=\int H(t)e^{-ivt}\,dt$. Then $\mathscr H(v)=T\Phi_K(T(v-\xi)/(2\pi))$ and its support is entirely positive for all $j\ge1$ once $2\pi K/T<\log2$. The compact smooth support makes $H$ entire with rapid decay along each fixed horizontal strip. Substitution in [Carneiro and Milinovich, Lemma 4](https://arxiv.org/pdf/2403.17803v1#page=5), using the frozen RH input and converting their transform to angular frequency, gives

$$
\sum_\gamma H(\gamma)
=H(-i/2)+H(i/2)
 +\frac1{2\pi}\int_{\mathbb R} H(t)G_\Gamma(t)\,dt
 -\frac1{2\pi}\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\mathscr H(\log n),
$$

where $G_\Gamma(t)=\Re(\Gamma'/\Gamma)(1/4+it/2)-\log\pi$. The reflected prime term vanishes by positive support. The same angular formula is used in the [Books prime-power evaluation of a complex Hopf reading](https://github.com/the-omega-institute/trureturing-books/blob/4ca5b428f3fe9ca72341491f45c74fd49ba4cc6e/books/omega-unification/en/appendix-g-native-path-mixture-recovery.md).

Fourier inversion at $-i/2$ gives $H(-i/2)=(2\pi)^{-1}\int_0^\infty e^{v/2}\mathscr H(v)\,dv$. The substitution $u=e^v$ makes this exactly $(2\pi)^{-1}\int_1^\infty u^{-1/2}\mathscr H(\log u)\,du$. Thus this pole cancels the continuous part of the prime sum with its full normalization. The other pole satisfies $|H(i/2)|\ll_\phi X^{-1/2}\log(2K)$, by Fourier inversion and $\int |\Phi_K|\ll\log(2K)$. This latter bound follows from $|\widehat{\mathbf 1}_{[0,1]}(v)|\le\min(1,1/(\pi |v|))$ and $|\widehat\phi|\le1$.

For the gamma integral, Stirling's estimates and smoothness on the line $\Re z=1/4$ give $|G_\Gamma(t)|\ll\log(2+|t|)$ and $|G_\Gamma'(t)|\ll(1+|t|)^{-1}$. The derivative of the window $F_K(t/T)$ is $(K/T)[\phi(Kt/T)-\phi(K(t-T)/T)]$, so its absolute integral with weight $\log(2+|t|)$ is $O_\phi(\mathcal L)$. The product of the window with $G_\Gamma'$ also has absolute integral $O_\phi(\mathcal L)$, using $0\le F_K\le1$ up to height $2T$ and rapid decay farther out. Integration by parts in $e^{i\xi t}$ bounds the archimedean integral by $O_\phi(\mathcal L/\xi)$, uniformly in $\xi\ge\log2$.

The resulting prime term is $-T/(2\pi)$ times $P_T(j)+(\log2)/\sqrt X$. Divide the sharp sum by $N(T)$ and conjugate it to obtain $\widehat\mu_T(j)$. The $X$ term is $\widehat w_T(j)$ after this normalization. The sharp cutoff error becomes $O_\phi(K^{-1})$. The two remaining archimedean contributions are $O_\phi(T^{-1})$ by $N(T)\asymp T\mathcal L$, $\xi\ge\log2$ and $K<T$ eventually. This proves the coefficient formula with its stated sign and error.

## From the coefficients to the pair average

Put $e_T(j)=\widehat\mu_T(j)-\widehat w_T(j)$. The coefficient formula implies, for each fixed $A$,

$$
\left|\left(\mathcal L\sum_{1\le j\le A\mathcal L}|e_T(j)|^2\right)^{1/2}
 -(\mathcal L a_T)\left(
       \frac1{\mathcal L}\sum_{1\le j\le A\mathcal L}|P_T(j)|^2
       \right)^{1/2}\right|
 \ll_{\phi,A} \frac{\mathcal L}{K}+\frac{\mathcal L}{T}.
$$

This is the reverse triangle inequality for the Euclidean norm. Since $\mathcal L a_T\to1$, it gives equivalence of the two vanishing square-sum conditions. Comparing the coefficient formula for two admissible smoothings also bounds their difference in the same normalized prime-sum norm by $O_{\phi_1,\phi_2,A}(\mathcal L/K_1+\mathcal L/K_2+\mathcal L/T)$.

The Fejér excess over one at $B$ is the sum of $|\widehat\mu_T(j)|^2$ over nonzero frequencies with weights $(1-|j|/(2B+1))_+$. The reference density has $\sum_{j\ne0}|\widehat w_T(j)|^2=O(\mathcal L^{-2})$. Thus replacing the empirical coefficients by $e_T(j)$ preserves the assertion that $\mathcal L$ times the weighted energy tends to zero, by the triangle inequality in the weighted Euclidean norm. The weights are at least $1/2$ through $|j|\le B$ and vanish past $2B$. Taking every fixed multiple of $\mathcal L$ and using conjugate symmetry gives equivalence with the unweighted condition above.

## A band with a vanishing mean square

Put $h_T=\lfloor2(\mathcal L-3\log\mathcal L)/\log2\rfloor$. The [existing Landau estimate](https://github.com/the-omega-institute/trureturing-books/blob/6e563c4913d1515d304e1470320823c9598f2044/books/omega-unification/en/appendix-g-orthogonal-clock-fourier-resolution.md#sec-ou-orthogonal-clock-fourier-resolution) gives $\sum_{1\le j\le h_T}|e_T(j)|=O(\mathcal L^{-2})$. Squaring this bound controls the sum of the squares, so $\mathcal L\sum_{1\le j\le h_T}|e_T(j)|^2\to0$. The Euclidean norm comparison gives the same vanishing contribution for $\mathcal L^{-1}\sum_{1\le j\le h_T}|P_T(j)|^2$. This also covers the case $M_T\le h_T$.

For the rest fix $A\ge1$ and let $h_T<j\le A\mathcal L$. In particular $X>T^2/\mathcal L^6$ and $\log X\le A\mathcal L\log2$. Write $v(u)=(T/(2\pi))\log(u/X)$. Partition the support of $\Phi_K$ into $|v|\le1$ and the shells $V/2<|v|\le V$ for $V=2,4,\ldots$, stopping when $V\ge K$. In each block the absolute value of the kernel is $O(X^{-1/2}/V)$, using $V=1$ for the first block and $|\Phi_K(v)|\le\min(1,1/(\pi|v|))$. The enclosing interval $[Xe^{-2\pi V/T},Xe^{2\pi V/T}]$ has length $Y\asymp XV/T$ and lies in $[X/2,2X]$ for large $T$.

For each exponent $m\ge2$, the number of integral $m$th powers in this interval is at most $1+O(VX^{1/m}/T)$ by the mean-value theorem applied to $u^{1/m}$. There are $O_A(\mathcal L)$ possible exponents and each von Mangoldt weight is $O_A(\mathcal L)$. Summing the block bounds shows that the contribution from proper prime powers, including the resonant atom before its subtraction, is

$$
O_A\!\left(\mathcal L^2\left(\frac{\log(2K)}{T}+\frac1{\sqrt X}\right)\right).
$$

The bound also covers the contribution after that atom is removed, since it bounds the sum of absolute values on the whole block. It tends to zero uniformly for $h_T<j\le A\mathcal L$. Thus replacing $P_T(j)$ by the prime-only sum minus the continuous integral changes the normalized high-band Euclidean norm by $o(1)$.

For the prime terms use the [Brun–Titchmarsh inequality in intervals](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/#bti) in the form $\pi(x+y)-\pi(x)\ll y/\log y$. Here $Y\gg T/\mathcal L^6$ and $\log Y\gg\mathcal L$. The sum of $\log p$ in the enclosing interval is $O_A(Y)$, since each $\log p=O_A(\mathcal L)$. An endpoint prime contributes at most $O_A(\mathcal L)$ and is absorbed in this bound. The continuous measure has mass $Y$. Consequently the total absolute contribution of the primes and the continuous measure on the block is $O_A(\sqrt X/T)$. There are $O(\log(2K))$ blocks. With $K=\mathcal L^2$ this gives $|P_T(j)|\ll_A \sqrt X\log\mathcal L/T+o(1)$ uniformly on the band. Summing squares gives

$$
\frac1{\mathcal L}\sum_{h_T<j\le M_T}|P_T(j)|^2
\ll_A \frac{2^{M_T}(\log\mathcal L)^2}{T^2\mathcal L}+o(1).
$$

Indeed $M_T\le A\mathcal L$ for some fixed $A$ by its growth hypothesis, and summing $2^j$ through $M_T$ gives at most $2^{M_T+1}$. This proves the stated band. The estimate still leaves a band of growing length when $A>2/\log2$ is fixed.

## An absolute first-moment condition for replay

On $1\le j\le h_T$ the normalized first moment tends to zero by Cauchy–Schwarz and the mean-square bound there. On $h_T<j\le J_T$, the same per-center estimate, with the proper prime-power bound, gives

$$
\frac1{\mathcal L}\sum_{h_T<j\le J_T}|P_T(j)|
\ll \frac{2^{J_T/2}\log\mathcal L}{T\mathcal L}+o(1)
=o(1).
$$

Here the geometric sum has ratio $\sqrt2$, and $2^{J_T}\le T^2\mathcal L^2/(\log\mathcal L)^3$. The first-moment criterion on the stated tail is therefore equivalent to its version starting at $j>h_T$.

For $n^{p-1}\asymp\mathcal L$ and any fixed $A\ge1$, consider the measured-moment expression $n^{p-1}\sum_{j\le A\mathcal L}|e_T(j)|/j$ over positive $j$. The terms through $h_T$ contribute $O(\mathcal L^{-1})$ by the Landau bound. On the rest, $n^{p-1}/j$ is bounded above and below by positive constants depending on the scale bounds and $A$. The coefficient identity shows that the contribution differs from $a_T n^{p-1}\sum_{h_T<j\le A\mathcal L}|P_T(j)|/j$ by at most $O_{\phi,A}(\mathcal L/K+\mathcal L/T)$. Since $a_T\asymp\mathcal L^{-1}$, this proves equivalence with vanishing of the normalized first moment through each fixed multiple. For integer $A$ choose strictly increasing thresholds tending to infinity so that the measured-moment expression is at most $1/A$ for all heights past the $A$th threshold. Use the corresponding degrees $\lfloor A\mathcal L\rfloor$ between thresholds. Their ratio to $n^{p-1}$ tends to infinity. Conversely, if the measured-moment expression vanishes for some bandwidth with this ratio tending to infinity, it vanishes at each fixed multiple by nonnegativity. The measured-moment implication in the Fourier resolution theorem now transfers the uniform-phase optimum to the actual law at the prescribed midpoint budget. The mean-square criterion implies the first-moment criterion by Cauchy–Schwarz.

## A sufficient estimate for ordinary short prime intervals

Let $G(u)=\psi(u)-u$. Stieltjes integration by parts in $v=(T/(2\pi))\log(u/X)$ rewrites the prime integral as

$$
-X^{-1/2}\int_{-K}^K
 e^{-\pi v/T}\left(\Phi'_K(v)-\frac{\pi}{T}\Phi_K(v)\right)
       \bigl(G(Xe^{2\pi v/T})-G(X)\bigr)\,dv.
$$

The integration by parts uses the right-continuous $G$ across the central jump as a single Stieltjes measure. Subtracting the constant $G(X)$ leaves that measure unchanged. There is no endpoint term because $\Phi_K$ vanishes at the edges of its support. The derivative has size $O_\phi((1+|v|)^{-1})$ on that support. This follows by differentiating the product that defines $\Phi_K$ and integrating $\int_0^1(-2\pi i y)e^{-2\pi i v y}\,dy$ once by parts in $y$ for $|v|\ge1$. Consequently Cauchy–Schwarz proves that the following condition for each fixed $A\ge1$ suffices on the remaining band for $K=\mathcal L^2$ and the displayed choice of $M_T$:

$$
\frac{\log(2K)}{\mathcal L}\!
\sum_{M_T<j\le A\mathcal L}2^{-j}
 \int_{-K}^{K}
 \frac{|G(2^j e^{2\pi v/T})-G(2^j)|^2}{1+|v|}\,dv
 \longrightarrow 0 .
$$

The removed center atoms have normalized square sum tending to zero because $\sum_{j>M_T}2^{-j}\to0$. The uniform short-interval hypothesis in [Ford, Soundararajan and Zaharescu, Conjecture 4](https://arxiv.org/html/0805.2745v3#Thmconjecture4) implies the displayed sufficient condition. For $j\le A\mathcal L$ take $0<\varepsilon<1/(A\log2)$ so that $\mathcal L^2/T=o(X^{-\varepsilon})$ uniformly. The smaller endpoint is comparable to $X$ and serves as the base point when $v<0$. On this band $\log\log X=\log\mathcal L+O_A(1)$. The hypothesis therefore bounds each centered increment divided by $2^{j/2}$ by $o(1/\log\mathcal L)$ uniformly. The weighted integration and the factor $\log(2K)$ cost $O((\log\mathcal L)^2)$ in total, and there are $O_A(\mathcal L)$ centers.

Ford, Soundararajan and Zaharescu's [Conjecture 3](https://arxiv.org/html/0805.2745v3#Thmconjecture3) also implies the mean-square criterion directly. It bounds the sharp exponential sum by $o(T)$ uniformly for $T^2/\mathcal L^5\le X\le T^{A'}$ for each fixed $A'>1$. This contains the entire remaining band on taking $A'>\max(1,A\log2)$. After division by $N(T)$ and subtraction of the reference coefficient the bound is $o(\mathcal L^{-1})$ uniformly. Summing its square over $O_A(\mathcal L)$ centers gives the assertion. Establishing the needed estimate on the sampled centers remains open here. The continuous center integrals in the [Goldston–Montgomery pair-correlation framework](https://doi.org/10.1007/978-1-4612-4816-3_10), as set out in [Chan, §1](https://arxiv.org/pdf/math/0206292#page=1), require a sampling estimate to be used at the discrete centers $2^j$.

## A pair-correlation criterion at the same height

For real $X>0$ put $S_T(X)=\sum_{0<\gamma\le T}X^{i\gamma}$. For $\beta\ge1$ use the form factor of [Ford, Soundararajan and Zaharescu, §2, Lemma 1](https://arxiv.org/html/0805.2745v3#Thmlemma1),

$$
G_\beta(X,T)=
\sum_{0<\gamma,\gamma'\le T}
\frac{4\beta^2 X^{i(\gamma-\gamma')}}{4\beta^2+(\gamma-\gamma')^2}.
$$

Their bound (2.5) takes a maximum over heights for all $1\le\beta\le T$. The following estimate uses just the original sample at height $T$, with an error term that is $o(T)$ for $\beta=o(T/\mathcal L)$.

$$
|S_T(X)|\le
\left(\frac{3T}{2\pi\beta}G_\beta(X,T)\right)^{1/2}
+\frac{2N(T)\beta}{\pi T}.
$$

In fact set $q_\beta(y)=\beta/(\pi(\beta^2+y^2))$ and $f(y)=\sum_{0<\gamma\le T}X^{i\gamma}q_\beta(y-\gamma)$. Since $q_\beta*q_\beta=q_{2\beta}$ by the Fourier transform of the Poisson kernel, expanding the squared norm gives $\|f\|_2^2=G_\beta(X,T)/(2\pi\beta)$. In particular the form factor is nonnegative. Integrate $f$ on $[-T,2T]$. For each ordinate both omitted tails of its translated kernel start at distance at least $T$. Each has mass at most $\beta/(\pi T)$ by integration of $\beta/(\pi y^2)$. The integral therefore differs from $S_T(X)$ by at most $2N(T)\beta/(\pi T)$. Cauchy–Schwarz on the interval of length $3T$ gives the bound. The argument works with repetitions and includes the upper endpoint.

Consequently, for each fixed $A\ge1$, the following bound for some $\beta=\beta(T,A)\ge1$ with $\beta\mathcal L/T\to0$ suffices on the indicated band:

$$
\frac{1}{\mathcal L}\sum_{M_T<j\le A\mathcal L}
\frac{G_\beta(2^j,T)}{\beta T}\longrightarrow0 .
$$

Indeed the bound for $S_T$ gives $\mathcal L^{-1}\sum_{M_T<j\le A\mathcal L}|S_T(2^j)/T|^2=o(1)$. Since $T/N(T)\asymp\mathcal L^{-1}$, subtracting the reference coefficient and restoring the low band gives the mean-square criterion. For the first-moment replay criterion it suffices to put the square root of $G_\beta(2^j,T)/(\beta T)$ inside the sum and start at $J_T$. Then the same inequality gives the required average of $|S_T(2^j)|/T$. The coefficient formula transfers it to $|P_T(j)|$ because the contribution of $(\log2)2^{-j/2}$ there tends to zero and the error divided by $a_T$ is $O_\phi(\mathcal L/K+\mathcal L/T)$ per term.

These conditions can use the usual form factor $\mathscr D(X,T)=G_1(X,T)/N(T)$, with variation in the center at the same height. The exponential integral of $e^{iu(\gamma-\gamma')}$ gives

$$
\begin{aligned}
\frac{G_\beta(X,T)}{N(T)}
&=\mathscr D(X,T)+(1-\beta^2)\beta\int_0^\infty
   e^{-2\beta u}\,\Delta_u\mathscr D(X,T)\,du,\\
\Delta_u\mathscr D(X,T)&=\mathscr D(Xe^u,T)+\mathscr D(Xe^{-u},T)-2\mathscr D(X,T).
\end{aligned}
$$

To check the factor $1-\beta^2$, for a difference $d=\gamma-\gamma'$ integrate $e^{iud}$ on the whole line against $\beta e^{-2\beta|u|}$. The result is $4\beta^2/(4\beta^2+d^2)$. Multiplying by $4/(4+d^2)$ and combining with the center term gives this same $\beta$-weight in the displayed identity. Let $\langle\cdot\rangle_A$ denote the sum over $M_T<j\le A\mathcal L$ evaluated at $X=2^j$ and divided by $\mathcal L$. If $\beta/\mathcal L\to\infty$, $\beta\mathcal L/T\to0$, and

$$
\big\langle\mathscr D(X,T)\big\rangle_A=O_A(1),
\qquad
\left\langle\beta\int_0^\infty e^{-2\beta u}
         (-\Delta_u\mathscr D(X,T))_+\,du\right\rangle_A
         =o\big((\beta\mathcal L)^{-1}\big),
$$

then the identity gives the required upper bound for $G_\beta$ after multiplication by $N(T)/(\beta T)\asymp\mathcal L/\beta$. The sign $1-\beta^2\le0$ means the condition only uses downward symmetric differences. It suffices to control the integral through $r=\log(\beta\mathcal L)/\beta$. Beyond $r$, nonnegativity of $\mathscr D$ gives $(-\Delta_u\mathscr D(X,T))_+\le2\mathscr D(X,T)$, so the omitted contribution is at most $(\beta\mathcal L)^{-2}\langle\mathscr D(X,T)\rangle_A$.

For instance, an averaged maximum of the downward differences over $0\le u\le 3\log\mathcal L/\mathcal L$ of order $o(\mathcal L^{-2})$ suffices together with the stated average bound on $\mathscr D(X,T)$. Take $\beta/\mathcal L$ tending to infinity slowly enough that $\beta\mathcal L$ times that averaged maximum tends to zero and $\beta\le\mathcal L^2$. Then $r\le3\log\mathcal L/\mathcal L$. The leading-order relation $\mathscr D\sim1$ alone supplies no such rate.

## Averaging near each dyadic center

Put $K=\mathcal L^2$. For $|v|\le1$ replace the center $X=2^j$ in the transform argument by $Xe^{v/T}$. Remove the atom at $X$ with its shifted value. This defines

$$
P_T(j;v)=
\int_{[1,\infty)}u^{-1/2}\Phi_K\!\left(\frac{T}{2\pi}\log\frac{u}{X}-\frac{v}{2\pi}\right)(d\psi(u)-du)
-\frac{\log2}{\sqrt X}\Phi_K\!\left(-\frac{v}{2\pi}\right).
$$

In particular $P_T(j;0)=P_T(j)$. For $q=1$ or $q=2$, each of the next three conditions is equivalent to the other two, with limits required for every fixed $A\ge1$:

$$
\begin{aligned}
&\frac1{\mathcal L}\sum_{1\le j\le A\mathcal L}|P_T(j;0)|^q\longrightarrow0,\\
&\frac1{\mathcal L}\sum_{1\le j\le A\mathcal L}\frac12\int_{-1}^{1}|P_T(j;v)|^q\,dv\longrightarrow0,\\
&\frac1{\mathcal L}\sum_{1\le j\le A\mathcal L}
   \left|\frac12\int_{-1}^{1}P_T(j;v)\,dv\right|^q\longrightarrow0.
\end{aligned}
$$

The multiplicative range of the centers has relative width $O(1/T)$. The last condition uses the complex average before taking an absolute value. It can be evaluated with a single Fourier kernel: the average of $\Phi_K(w-v/(2\pi))$ for $-1\le v\le1$ is the Fourier transform at $w$ of $F_K(y)k(y)$, where $k(y)=\sin y/y$ with $k(0)=1$. This follows by integrating $e^{ivy}$ against $dv/2$ in the real-line Fourier convention above. The same averaged kernel evaluates the subtracted atom at $w=0$.

To prove this, write $c_j=(\log2)/(2\pi\sqrt{2^j})$ and define the right-continuous cumulative sum $Z_j(t)=S_t(2^j)+c_j t$, where $S_t(X)=\sum_{0<\gamma\le t}X^{i\gamma}$. Its modulated sum is

$$
U_t(j,v)=\int_{(0,t]}e^{ivs/t}\,dZ_j(s).
$$

The proof of the coefficient formula with frequency $\log X+v/T$ yields $U_T(j,v)/T=-P_T(j;v)/(2\pi)+O_\phi(\mathcal L/K+\mathcal L/T)$ uniformly in $|v|\le1$ and $j\ge1$. Indeed the support stays in positive angular frequency and the cutoff and archimedean bounds still hold. The term from the atom in the smoothed sum uses $\Phi_K(-v/(2\pi))=(\int_0^1 e^{ivs}\,ds)\widehat\phi(-v/(2\pi K))$. As $\widehat\phi(0)=1$ and $\widehat\phi$ is smooth, replacing that last factor by one costs $O_\phi(K^{-1})$ after division by $T$. This gives the stated error. It tends to zero and changes all three normalized norms by $o(1)$.

For the implication from the point condition to the absolute average, fix $A$ and let $\|a\|_{q,T}=(\mathcal L^{-1}\sum_{1\le j\le A\mathcal L}|a_j|^q)^{1/q}$. Put $t_0=T/\mathcal L$. The point condition implies $\|Z(t)\|_{q,T}=o(t)$ uniformly for $t_0\le t\le T$: use the condition at height $t$ with multiple $2A$, since $A\log T\le2A\log t$. For small $t$ the zero count gives $\|Z(t)\|_{q,T}\ll_A t\log(2+t)$, including $0<t<1$, where only the linear term occurs. Stieltjes integration by parts gives

$$
U_T(j,v)=e^{iv}Z_j(T)-\frac{iv}{T}\int_0^T e^{ivs/T}Z_j(s)\,ds.
$$

Splitting the integral at $t_0$ bounds its norm by $O_A(t_0^2\log(2+t_0))+o(T^2)=o(T^2)$. Thus the integral term contributes $o(T)$ to $\|U_T(\cdot,v)\|_{q,T}$ uniformly for $|v|\le1$. Jensen's inequality then gives the implication from the absolute average to the complex average.

For the converse let $k(s)=\frac12\int_{-1}^{1}e^{ivs}\,dv$ and $\bar U_t(j)=\frac12\int_{-1}^{1}U_t(j,v)\,dv$. Then

$$
\bar U_t(j)=k(1)Z_j(t)-\frac1t\int_0^t k'(s/t)Z_j(s)\,ds .
$$

Here $k(1)=\sin1>1/2$, and $\sup_{0\le s\le1}|k'(s)|\le\frac12\int_{-1}^1|v|\,dv=1/2$. Put $b=(2\sin1)^{-1}<1$ and $F(t)=\int_0^t\|Z(s)\|_{q,T}\,ds$. The complex-average condition gives $\|\bar U_t\|_{q,T}=o(t)$ uniformly for $t_0\le t\le T$, by the same band comparison. The triangle inequality yields $\|Z(t)\|_{q,T}\le\epsilon_T t+bF(t)/t$ there with $\epsilon_T=k(1)^{-1}\sup_{t_0\le t\le T}\|\bar U_t\|_{q,T}/t\to0$. In particular,

$$
F'(t)\le\epsilon_T t+\frac{bF(t)}t.
$$

The inequality for $F'$ holds almost everywhere. Integrating $(t^{-b}F(t))'\le\epsilon_Tt^{1-b}$ gives

$$
\frac{F(T)}{T^2}\le
\frac{F(t_0)}{T^2}\left(\frac{T}{t_0}\right)^b+\frac{\epsilon_T}{2-b}
\ll_A\mathcal L^{b-1}+\epsilon_T.
$$

The last bound uses $F(t_0)=O_A(t_0^2\log(2+t_0))$. Applying the pointwise norm inequality from the formula for $\bar U_T$ gives $\|Z(T)\|_{q,T}/T\ll_A\mathcal L^{b-1}+\epsilon_T=o(1)$ even if $T$ is a zero ordinate. Thus the converse only uses height cutoffs from $T/\log T$ to $T$.

In these equivalences one may omit $j\le J_T$ for $q=1$ and $j\le M_T$ for $q=2$, using the explicit cutoffs above. For the converse take the norm over just the remaining indices at height $T$. Both cutoff functions are eventually nondecreasing, so each retained $j$ at $T$ is on the corresponding tail at all $t_0\le t\le T$. The same proof recovers the point condition on that tail. The already controlled point contributions then restore the full norm. The estimates for proper prime powers also hold throughout $|v|\le1$: the support expands in the original transform variable by at most $1/(2\pi)$, and the bound by a constant times $(1+|w|)^{-1}$ is uniform there. The remaining windows and their average may therefore use primes alone and the same continuous subtraction.

## Additive prime windows at the same centers

Write $\Theta_K=\widehat{F_K k}$ for the averaged kernel and let $X=2^j$. The complex-average criterion can use ordinary additive intervals. More precisely, uniformly for $1\le j\le A\mathcal L$ with $A$ fixed,

::: {.theorem #thm-ou-dyadic-additive-prime-windows title="Additive prime windows at dyadic centers" status="written-proof" proof="pf-ou-dyadic-additive-prime-windows" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4853"}

Use the frozen classical RH premise, $K=\mathcal L^2$ and the window and Fourier conventions above. For each fixed $A\ge1$, the following estimate is uniform for $1\le j\le A\mathcal L$.

$$
\begin{aligned}
\frac12\int_{-1}^1 P_T(j;v)\,dv
&=C_T(j)+O_{A,\phi}(\mathcal L^2 K^2/T),\\
C_T(j)
&=\frac1{\sqrt X}\sum_{m\ge2}\Lambda(m)
    \Theta_K\!\left(\frac{T(m-X)}{2\pi X}\right)
-\frac{2\pi\sqrt X}{T}F_K(0)
-\frac{\log2}{\sqrt X}\Theta_K(0).
\end{aligned}
$$

Moreover, for $q=1$ or $q=2$, vanishing of the normalized $q$th power sum of $P_T(j;0)$ is equivalent to vanishing of that of $C_T(j)$, each required for every fixed $A\ge1$.

:::

::: {.proof #pf-ou-dyadic-additive-prime-windows}

The error is $o(1)$ for $K=\mathcal L^2$. On the relevant tails, the bound for proper prime powers again applies, so one may sum over primes and omit the last term. The support interval then has length $O(XK/T)$. The continuous term above retains the exact value $F_K(0)=\int_0^K\phi(y)\,dy$.

Here is the uniform comparison. Use the additive variable $z=(u-X)/(\alpha X)$ with $\alpha=2\pi/T$ and put

$$
g(z)=\alpha^{-1}\log(1+\alpha z),\qquad
a(z)=(1+\alpha z)^{-1/2},\qquad
D(z)=a(z)\Theta_K(g(z))-\Theta_K(z).
$$

Both terms are supported in $|z|\le2K$ for sufficiently large $T$, and this range corresponds to $u>1$ since $X\ge2$. For $0\le m\le2$, the function $y^mF_K(y)k(y)$ and its first derivative have uniformly bounded $L^1$ norms. For the derivative use $F_K'(y)=\phi_K(y)-\phi_K(y-1)$, the boundedness of $k,k'$, and the bounded moments of the two translated kernels. Fourier integration by parts gives $|\Theta_K^{(m)}(z)|\ll_\phi(1+|z|)^{-1}$. On $|z|\le2K$, one has $|g(z)-z|\ll z^2/T$, $|a(z)g'(z)-1|\ll |z|/T$, and $|a'(z)|\ll1/T$. On the line segment from $z$ to $g(z)$, the factor $1+|z|$ changes by at most an absolute constant ratio. Differentiating the difference and using the mean-value bound on $\Theta_K'$ then gives $|D'(z)|\ll_\phi(1+|z|)/T$ and $\int|D'(z)|\,dz\ll_\phi K^2/T$.

The difference of the two centered integrals is $X^{-1/2}\int D(z)\,dG(X(1+\alpha z))$ with $G(u)=\psi(u)-u$. The RH bound $|G(u)|\ll\sqrt u\log^2(2u)$ and comparability of $u$ and $X$ on the support allow Stieltjes integration by parts, giving $O_A(\mathcal L^2\int|D'(z)|\,dz)$. Compact support removes the boundary term. Finally the continuous integral of the additive kernel equals $2\pi\sqrt X/T$ times $\int\Theta_K(z)\,dz=F_K(0)k(0)=F_K(0)$ by Fourier inversion. The removed atom has the same kernel value at $z=0$ in both variables.

The asserted equivalence follows from the preceding local-average equivalence and the uniform error, which tends to zero in the normalized norms.

:::

## What a continuous interval variance can miss

The example can use the actual prime support. Put $X_j=2^j$ and $D_j=\sqrt{X_j}(\log X_j)^3$. On each interval $(X_j,X_j+D_j]$ let $W_j=\sum_p\log p$, where the sum is over its primes. Under RH, $W_j=D_j+O(\sqrt{X_j}(\log X_j)^2)>0$ for all sufficiently large $j$. Indeed $\psi(u)=u+O(\sqrt u\log^2 u)$ by the [classical von Koch bound](https://arxiv.org/html/0805.2745v3#Thmconjecture4). The difference $\psi(u)-\sum_{p\le u}\log p$ is $O(\sqrt u\log^2 u)$ by counting at most $\sqrt u$ bases for each of $O(\log u)$ exponents $m\ge2$ and bounding each weight by $\log u$. Apply the resulting prime bound at both interval endpoints. For large enough $j_0$, set

$$
\eta=\sum_{j\ge j_0}\frac{\sqrt{X_j}}{W_j}
\sum_{X_j<p\le X_j+D_j}(\log p)\,\delta_p .
$$

Adding $\eta$ to $d\psi$ multiplies the weights of those primes by $1+O((\log p)^{-3})$ and leaves the prime-power weights for exponents at least two unchanged. The perturbation satisfies

$$
\eta([1,Y])=O(\sqrt Y),\qquad
\int_1^Y\eta((x,(1+\delta)x])^2\,dx\ll\delta Y^2
\quad(0<\delta\le1/2).
$$

The first estimate sums the block masses $\sqrt{X_j}$ geometrically. Write $f_j(x)$ for the $j$th block's contribution to the interval $(x,(1+\delta)x]$. Its support in $x$ lies in $[X_j/(1+\delta),X_j+D_j]$. For large enough $j_0$, $D_j\le X_j/4$, so these ranges are disjoint for $0<\delta\le1/2$. Each atom $p$ contributes for a set of $x$ of length $p\delta/(1+\delta)\ll\delta X_j$, and the block has mass $\sqrt{X_j}$. Thus $\int f_j(x)\,dx\ll\delta X_j\sqrt{X_j}$. As $0\le f_j(x)\le\sqrt{X_j}$, one has $\int f_j(x)^2\,dx\ll\delta X_j^2$. Only $X_j\le(1+\delta)Y$ contribute on $[1,Y]$, and their squared centers sum to $O(Y^2)$.

In particular, if a positive measure has a continuous-center increment variance asymptotic to $\tfrac12\delta Y^2\log(1/\delta)$ in a range with $\delta\to0$, adding $\eta$ preserves that asymptotic. The square-root difference between the old and new variances is at most $O(\sqrt\delta\,Y)$ by the reverse triangle inequality in $L^2(dx)$.

The dyadic windows detect this perturbation. With $K=\mathcal L^2$, for each fixed $\varepsilon>0$ one has

$$
\int u^{-1/2}\Phi_K\!\left(\frac{T}{2\pi}\log\frac{u}{X_j}\right)d\eta(u)
=1+o(1)
\qquad(X_j\ge T^{2+\varepsilon}),
$$

uniformly in $j$ there. The window misses every other block since its relative width tends to zero. For atoms in the $j$th block the argument has size $O(T(\log X_j)^3/\sqrt{X_j})$. The function $(\log X)^3/\sqrt X$ decreases for $\log X>6$, so the bound is $O_\varepsilon(\mathcal L^3 T^{-\varepsilon/2})=o(1)$ throughout the stated range. The product formula gives $\Phi_K(v)=1+O_\phi(|v|)$ uniformly near zero for $K\ge1$. Each factor $u^{-1/2}$ is $X_j^{-1/2}(1+O(D_j/X_j))$, and the mass of the block is $\sqrt{X_j}$. Fix $A>(2+\varepsilon)/\log2$. On $T^{2+\varepsilon}\le X_j\le 2^{A\mathcal L}$, both the sum of absolute differences of the readings and the sum of their squared moduli, divided by $\mathcal L$, tend to $A-(2+\varepsilon)/\log2$. Thus an arbitrarily small relative reweighting on the same prime support can preserve the leading continuous-center variance while changing the sampled readings at the scale of both criteria. Establishing the estimate for the exact von Mangoldt weights requires information beyond that variance asymptotic.
