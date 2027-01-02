# Fourier resolution of joint orthogonal-clock replay {#sec-ou-orthogonal-clock-fourier-resolution}

How many Fourier moments of the common phase determine the optimal probability of certified joint replay? Fix the denominator-prime count $p\ge2$ and put $k=p-1$. At the optimal first-order Hopf midpoint budget, a band through order $H$ determines the uniform-phase optimum for every law with the prescribed moments exactly when $H/n^k\to\infty$. For the underlying event of at most $k$ returns, that band leaves an uncertainty of order $\min(1,n^k/H)$, even among positive densities of uniformly bounded size. At the logarithmic height boundary the comparison laws can share the actual Fourier coefficients in the band supplied by the Landau estimate.

## Phase model and statement

Use the [joint orthogonal-clock model](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/en/appendix-g-joint-clock-replay.md#sec-ou-joint-clock-replay) and the [randomized Hopf midpoint theorem](https://github.com/the-omega-institute/trureturing-books/blob/90b04495b7eb26e9870090d8d57ce854620921b8/books/omega-unification/en/appendix-g-random-hopf-midpoint-budget.md#thm-ou-random-hopf-midpoint-budget). There are $m=n+2$ paired increments and $L=2m-2$ fine decisions after an ordered initial pair. The six ordered pairs partition the circle into equal half-open intervals. At each decision the initial fraction $r$ of the current cylinder gives a return and its remaining fraction $s=1-r$ gives a switch. Suppose $nr\to\lambda\in(0,\infty)$. Set $F_k=\Pr\{\operatorname{Pois}(2\lambda)\le k\}$. As in the midpoint theorem, work under strict report separation, with an independent private seed and one fixed rule list for both clocks.

Let $w_n$ be probability densities on $\mathbb R/\mathbb Z$ with $\epsilon_n=\|w_n-1\|_\infty\to0$. Write $\widehat\nu(j)=\int e^{-2\pi i j x}\,d\nu(x)$, and let $H_n\ge1$ be integer band limits. A law matches the band when $\widehat\nu(j)=\widehat{w_n}(j)$ for $|j|\le H_n$.

::: {.theorem #thm-ou-orthogonal-clock-fourier-resolution title="Fourier resolution of joint orthogonal-clock replay" status="written-proof" proof="pf-ou-orthogonal-clock-fourier-resolution" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4846"}

There exists one fixed list and a policy with pathwise budget $\lceil m/8\rceil$ whose certified probability tends to $F_k$ for all sequences of band-matching laws and all admissible replies if and only if $H_n/n^k\to\infty$.

Over the band-matching laws, the difference between the largest and smallest probabilities of the event of at most $k$ total returns, understood as a supremum minus an infimum, is bounded above and below by constant multiples of $\min(1,n^k/H_n)$. The lower bound holds among densities bounded above and below uniformly in $n$ and $H_n$.

On any subsequence with $H_n\le A n^k$ for a fixed $A$, two such laws can be chosen with densities bounded above and below by positive constants, with circular interval discrepancy $O(n^{-k})$ relative to $w_n\,dx$, and with certified probabilities separated by a positive constant. The laws can be chosen without reference to the list, queries or seed. This separation holds with exact replies for every fixed list and policy that attains $F_k$ under Haar phase with exact replies, regardless of its query budget.

:::

::: {.proof #pf-ou-orthogonal-clock-fourier-resolution}

**Sufficiency and measured moments**

Let $\Delta=\sup_I|\nu(I)-\int_I w_n(x)\,dx|$, with $I$ a half-open circular interval. For any $H\ge1$, the [interval majorants and minorants in Ford, Soundararajan and Zaharescu, Section 2](https://arxiv.org/html/0805.2745v3#S2.p2) have degree $H$, excess or deficit mean $1/(H+1)$ and Fourier coefficients bounded by $1/|j|$ at nonzero orders. The inequalities apply at interval endpoints by continuity from the two sides, where the upper polynomial is at least one and the lower polynomial is at most zero. Integrating the two polynomials against $\nu$ and $w_n\,dx$ gives

$$
\Delta\le\frac{\|w_n\|_\infty}{H+1}
    +2\sum_{j=1}^{H}\frac{|\widehat\nu(j)-\widehat w_n(j)|}{j}.
$$

The reference density can be removed without an interval-by-interval comparison of the replay proof. Write $\epsilon=\|w_n-1\|_\infty$ and form the probability measure

$$
\widetilde\nu=\frac{\nu+(1+\epsilon-w_n)\,dx}{1+\epsilon}.
$$

The added density is nonnegative and has integral $\epsilon$. The circular discrepancy of $\widetilde\nu$ relative to Haar is exactly $\Delta/(1+\epsilon)$. Also, for every measurable acceptance probability $a$ between zero and one, $|\int a\,d\widetilde\nu-\int a\,d\nu|\le\epsilon/(1+\epsilon)$. One may apply the midpoint theorem with the same policy and reply rule under either law. Equivalently, its uniform bounds cover any admissible conditional reply mechanism for each law.

The set of at most $k$ returns is a disjoint union of at most $6\sum_{j=0}^k\binom Lj=O(n^k)$ half-open intervals. Its mass therefore differs from the reference mass by $O(n^k/(H_n+1))$ under exact moment matching. Since the difference of any two probabilities is at most one, this gives the event's upper bound.

At $K=\lceil m/8\rceil$ the midpoint deficit $(m-1-\lceil m/2\rceil-2-4K)_+$ vanishes. The midpoint theorem then needs $n^k\Delta\to0$. Exact moments give this when $H_n/n^k\to\infty$. More generally the same argument transfers the actual law whenever for an integer sequence $H_n$ satisfying $H_n/n^k\to\infty$,

$$
n^k\sum_{j=1}^{H_n}
   \frac{|\widehat\nu(j)-\widehat w_n(j)|}{j}\longrightarrow0 .
$$

**The jumps of the rare-return set**

Let $f_n$ be the indicator of at most $k$ returns in all $L$ fine decisions. Pick each stopping prefix at its $k$th return if that return is at decision $q\le\lfloor L/2\rfloor$. There are $6\binom{\lfloor L/2\rfloor}{k}\ge b n^k$ distinct prefixes for some $b>0$. The cylinders of these stopped prefixes are disjoint. The unique continuation with no further return is the last subinterval of its cylinder. It has length $\ell=r^k s^{L-k}/6$. The preceding portion of the cylinder has length $\ell(s^{-(L-q)}-1)$ and consists of words with more than $k$ returns. Both lengths are bounded below by $d n^{-k}$ for some $d>0$, uniformly over the selected prefixes. Indeed $r^k$ is comparable to $n^{-k}$, $s^{L-k}\to e^{-2\lambda}$, and $s^{-(L-q)}\ge e^{r(L-q)}$ with $r(L-q)$ bounded below.

At the start of each last subinterval, $f_n$ has a jump from zero to one. It is constant on both sides out to distance $d n^{-k}$. The resulting neighborhoods from distinct prefixes have disjoint interiors.

**Positive laws with identical moments and separated replay probabilities**

Choose an even real $C^3$ function $\chi$ on the line with values in $[0,1]$, with $\chi=1$ on $[-1,1]$ and $\chi=0$ outside $[-2,2]$. Put

$$
V_M(x)=\sum_{j\in\mathbb Z}\chi(j/M)e^{2\pi i jx}.
$$

It has integral one. Uniformly in $M\ge1$, $|V_M(x)|\le C M(1+M\|x\|_{\mathbb T})^{-3}$, where $\|x\|_{\mathbb T}$ is distance to the nearest integer. For small $\|x\|_{\mathbb T}$ use the $O(M)$ terms in the sum. Away from zero multiply the sum by $(1-e^{2\pi i x})^3$ and shift indices. The new coefficients are third differences of $\chi(j/M)$. Each is $O(M^{-3})$ by the bound on $\chi'''$, and only $O(M)$ can be nonzero. Divide by $|1-e^{2\pi i x}|^3$ and combine the two estimates. Apply the same argument to the derivative coefficients, for which $j\chi(j/M)=M\psi(j/M)$ with $\psi(t)=t\chi(t)$. This gives $|V'_M(x)|\le C' M^2(1+M\|x\|_{\mathbb T})^{-3}$. In particular $\|V_M\|_1=O(1)$, $\|V'_M\|_1\le C_1 M$ and $\int \|x\|_{\mathbb T}|V_M(x)|\,dx=O(M^{-1})$.

Set $M_n=\max(H_n,n^k)$, $P_n=V_{M_n}*f_n$ and $g_n=f_n-P_n$. Then $\|g_n\|_\infty\le 1+\|V_{M_n}\|_1$ and every coefficient through $M_n$, including order zero, vanishes. Also $\|P'_n\|_\infty\le C_1 M_n$. At each selected jump, $P_n$ differs by at least $1/2$ from one of the two one-sided values of $f_n$. Let $c=\min(d,1/(4\max(1,C_1)))$. On that side of the jump, throughout an interval of length $c/M_n$, the discrepancy $|f_n-P_n|$ is at least $1/4$ by the derivative bound. These intervals are disjoint. Hence $\|g_n\|_2^2\ge bc n^k/(16M_n)$. Since $0\le\chi\le1$, Parseval gives

$$
\int f_n g_n\,dx
=\sum_{j\in\mathbb Z}(1-\chi(j/M_n))|\widehat f_n(j)|^2
\ge\|g_n\|_2^2
\ge \frac{bc\,n^k}{16M_n}.
$$

For each interval $I$, $\int_I g_n=\int V_{M_n}(y)(\int_I f_n-\int_{I-y} f_n)\,dy$. The measure of the symmetric difference of $I$ and $I-y$ is at most $2\|y\|_{\mathbb T}$. Thus $\sup_I|\int_I g_n|=O(M_n^{-1})=O(n^{-k})$. For a sufficiently small fixed $\theta>0$, the densities $w_n\pm\theta g_n$ are positive and uniformly bounded for all sufficiently large $n$. Their masses are one, their moments match through $H_n$, and they have the stated interval discrepancy. Their probabilities for the event differ by $2\theta\int f_n g_n\,dx$, which proves its lower bound for every $H_n$.

For each fixed rule list with $p$ denominator primes, the [Haar upper bound from the stopped replay records](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/en/appendix-g-joint-clock-replay.md#pf-ou-joint-clock-resolution) bounds projected success outside the set of at most $k$ total returns by $O(n^{-1})$. This uses the three covers for more than $k$ returns with $D=0$. Certification, for any query budget, still requires projected success. If the chosen policy attains $F_k$ under Haar with exact reports, and $a_n$ is its acceptance probability after averaging over the private seed, then $\int a_n\,dx\to F_k$ and $\int a_n(1-f_n)\,dx=O(n^{-1})$. Also $\int f_n\,dx\to F_k$ by the binomial limit on $L$ decisions. Hence $\|a_n-f_n\|_1\to0$. Uniform boundedness of $g_n$ now gives

$$
\int a_n (w_n\pm\theta g_n)\,dx
=F_k\ \pm\ \theta\int f_n g_n\,dx+o(1).
$$

The two signs stay separated from $F_k$ in the stated directions. Use $w_n$ on other horizons if the bounded-ratio comparison holds only along a subsequence. Since $\widetilde\nu$ above also compares $w_n\,dx$ to Haar in total variation, a policy that transfers for all band-matching laws must itself attain $F_k$ under Haar for exact replies. The separated laws therefore give necessity for the universal transfer claim.

For the explicit $11p-8$-rule list, the existence-of-a-witness certificate succeeds on every good word with at most $k$ returns. The [good-word count](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/en/appendix-g-joint-clock-replay.md#pf-ou-joint-clock-critical) excludes only $O(n^{j-1})$ intervals at each fixed level $1\le j\le k$, each of length $O(n^{-j})$. Coupled with the stopped-record bound, this gives $\|a_n-f_n\|_1=O(n^{-1})$ for the explicit midpoint construction. The two laws then give a certified probability difference of at least $c_2\min(1,n^k/H_n)-C_2/n$ for positive constants $c_2,C_2$. In particular the lower bound retains its order for that policy throughout $H_n=o(n^{k+1})$.

:::

## Matching the actual prime-2 band

Let $\mu_T$ be the empirical law of $\{\gamma\log2/(2\pi)\}$ over $0<\gamma\le T$ with analytic multiplicity. Use the frozen classical RH premise and put

$$
w_T(x)=1+\frac{T}{N(T)}\frac{\log2}{2\pi}
     (1-P_{2^{-1/2}}(2\pi x)),
$$

where $P_\rho(t)=(1-\rho^2)/(1-2\rho\cos t+\rho^2)$. Take $H_T=\lfloor 2(\log T-3\log\log T)/\log2\rfloor$ for sufficiently large $T$. At $x=2^j$, the [explicit-formula estimate (1.6) of Ford, Soundararajan and Zaharescu](https://arxiv.org/html/0805.2745v3#S1.E6) has main term $-T\log2/(2\pi)$. Under RH divide by $\sqrt{x}N(T)$ and take the complex conjugate to use the negative-frequency convention. The main term becomes $\widehat w_T(j)$ by the Poisson expansion. Since $N(T)\asymp T\log T$ and $x\le T^2/(\log T)^6$, summing the remainder and its negative orders yields

$$
\sum_{0<|j|\le H_T}|\widehat\mu_T(j)-\widehat w_T(j)|
\ll (\log T)^{-2}.
$$

In the first remainder term use the geometric sum of $2^{j/2}$, which is $O(T/(\log T)^3)$ on this band, and $\log(Tx)=O(\log T)$. The second term, after division, sums to $O(T^{-1})$. Adding the real trigonometric polynomial with these Fourier coefficient differences and zero constant term to $w_T$ produces a density $w_T^*$ with the exact empirical moments on the band and $\|w_T^*-w_T\|_\infty=O((\log T)^{-2})$.

If $n^k\asymp\log T$, apply the construction to $w_n=w_T^*$ and $H_n=H_T$ along the corresponding height sequence. The two positive laws match all actual coefficients on that band and each has residual circular discrepancy $O(1/\log T)$ from $w_T\,dx$. Nevertheless their certified probabilities differ by a positive amount. The empirical zero law itself remains an arithmetic question at this boundary.

## A sufficient high-frequency estimate in terms of zero differences

Put $\mathcal L=\log T$, $h=H_T$ from the explicit-formula band and $x_\gamma=\{\gamma\log 2/(2\pi)\}$. Let $K_b(u)=(b+1)^{-1}|\sum_{j=0}^b e^{2\pi i j u}|^2$ be the Fejér kernel of degree $b$. For an integer $B=B_T$ with $B/\mathcal L\to\infty$, a sufficient condition for actual-law transfer at $n^k\asymp\mathcal L$ is

$$
\frac{1}{N(T)^2}\sum_{0<\gamma,\gamma'\le T}
   K_{2B}(x_\gamma-x_{\gamma'})
     = 1+o(\mathcal L^{-1}).
$$

The sum runs over ordered pairs of occurrences and includes the diagonal. To prove the implication write $e_j=\widehat\mu_T(j)-\widehat w_T(j)$ and $a_j=(1-|j|/(2B+1))_+$. The left side of the condition equals $\sum_j a_j|\widehat\mu_T(j)|^2$ by the Fourier expansion of $K_{2B}$. Its constant term is one. Since $\sum_{j\ne0}|\widehat w_T(j)|^2=O(\mathcal L^{-2})$, the condition implies

$$
E_B:=\sum_{j\ne0}a_j|e_j|^2
   \le 2\left(\sum_{j\ne0}a_j|\widehat\mu_T(j)|^2+
                  \sum_{j\ne0}a_j|\widehat w_T(j)|^2\right)
   =o(\mathcal L^{-1}).
$$

Conversely $E_B=o(\mathcal L^{-1})$ implies the displayed condition by exchanging $\widehat\mu_T$ and $e$ in the same inequality. For $h<j\le B$ one has $a_j\ge1/2$. Symmetry of the two laws' Fourier coefficients and Cauchy–Schwarz give

$$
\sum_{j=h+1}^{B}\frac{|e_j|}{j}
 \le \sqrt{E_B}\left(\sum_{j>h}j^{-2}\right)^{1/2}
 \le \sqrt{E_B/h}.
$$

The orders $1\le j\le h$ contribute at most $O(\mathcal L^{-2})$ by the earlier arithmetic bound. Since $h\asymp\mathcal L$ and $n^k\asymp\mathcal L$, multiplication by $n^k$ makes the total tend to zero, and $B/n^k\to\infty$. This is the measured-moment sufficient condition with degree $B$. It isolates a statistic of differences of the same sampled ordinates taken modulo the phase period $2\pi/\log 2$. The required asymptotic estimate for that statistic remains open here.

Equivalently, the same pair-average condition can be required separately for every fixed $A\ge1$ at $B=\lfloor A\mathcal L\rfloor$. Its excess over one is a nonnegative sum whose weights increase with $B$. Thus any growing-band estimate implies the estimates at fixed multiples. In the other direction, for each integer $a\ge1$ take a height threshold beyond which $\mathcal L$ times the excess for $B=\lfloor a\mathcal L\rfloor$ is at most $1/a$. Choosing the thresholds strictly increasing and using bandwidth $B=\lfloor a\mathcal L\rfloor$ between the corresponding successive thresholds gives $B/\mathcal L\to\infty$ and the required vanishing excess.
