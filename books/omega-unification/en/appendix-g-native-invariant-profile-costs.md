# Invariant Recovery and Scaled Scalar Costs under Common History {#ou-native-invariant-profile}

A common hidden history preserves an exact pure invariant and a signed phase coordinate even when the original phase ray cannot be restored. This appendix proves the optimal recovery probability for that invariant, a stronger discrete-arithmetic variance–cost lower bound, and a change of logarithmic order for smooth scaled scalar targets. Use the signed arithmetic preparation in [Conditional Li Scores](appendix-g-conditional-li-history.md#conditional-li-score), including all analytic multiplicities and the given classical RH input.

## The recoverable pure invariant of a common-history pair {#ou-common-pair-invariant-ray}

**MODEL / ARGUED** Put $x=(4\gamma^2+1)^{-1}$, $u=\gamma/(\gamma^2+1/4)=\sin\theta$, $\theta=2\arctan(1/(2\gamma))$. The pair of decoded real Cayley carriers with a shared fair erased $X$ history is

$$
\Omega_u=\tfrac12(|\Phi_+\rangle+u|\Psi_+\rangle)(\langle\Phi_+|+u\langle\Psi_+|)
+\tfrac12(1-u^2)|\Phi_-\rangle\langle\Phi_-|.
$$

Each counted request supplies a fresh independent pair at the retained occurrence. This is the [common-record producer](appendix-g-conditional-li-history.md#ou-native-common-erasure-positive). The computational-coordinate mismatch bit alone has probability $r=u^2/2$.

For the pure output $\chi_u=(|0\rangle+u|1\rangle)/\sqrt{1+u^2}$, the maximum probability of exact success by $N$ requests, simultaneously at every occurrence, is

$$
1-\left(\frac{1-u^2}{2}\right)^N .
$$

For almost-sure exact recovery the minimum conditional mean count is $2/(1+u^2)$. Indeed, project onto $\operatorname{span}\{\Phi_+,\Psi_+\}$ and decode its two orthonormal vectors to the computational basis. The probability of this outcome is $(1+u^2)/2$ and its normalized ray is precisely $\chi_u$. The other outcome is the fixed ray $\Phi_-$. Retry independently.

For the converse, write $t_u=(1-u^2)/2$. The $N$-pair density contains the positive summand $t_u^N|\Phi_-^{\otimes N}\rangle\langle\Phi_-^{\otimes N}|$. A fixed success CP map must send this fixed input into every promised target ray, by positivity and the exact pure-output constraint. Since $t_u>0$ at every actual occurrence and there are distinct target rays, this output is zero. The corresponding success effect is bounded by the orthogonal complement of this fixed line, giving the probability bound. Padding unused requests includes all protocols stopping by $N$. Summing the failure probabilities for all $N\ge0$ yields the mean-count bound. The original-law optimum is therefore $2\mathbb E_p(1+u^2)^{-1}$.

For one raw input price $c>0$ and projection-slot price $\lambda\ge0$, the native equality-test producer charges both slots for each of two instruments in an attempt, and accepts with probability $1/2$. Its price per accepted pair in conditional expectation is $4c+8\lambda$. The optimal composed conditional price is $(8c+16\lambda)/(1+u^2)$ by conditioning on each reached request. The same argument converts the original-law average, with arbitrary fresh consumer operations.

A mismatch stream, at every actual occurrence, has $0<r<1$ and its $N$-bit density is strictly positive definite. A fixed success CP map on such inputs has output support equal to the span of its Kraus ranges, independently of the input. Requiring distinct pure output rays forces this support to be zero. Padding finite stopping events and taking their countable union rules out any nonconstant pure-output family, including $\chi_u$, from mismatch-only access. The full pair also supplies the bounded one-pair scalar observable $B=|\Phi_+\rangle\langle\Psi_+|+|\Psi_+\rangle\langle\Phi_+|$, with $\mathbb E_u B=u$ and $\mathbb E_u B^2=(1+u^2)/2$. Reflected zero occurrences have the same mismatch law and opposite $u$, so mismatch-only scores cannot have mean $u$ at every occurrence.

The full pair still has the rational alias $\gamma\mapsto 1/(4\gamma)$ of the original ray. For each finite $N$ its density has rational entries in $\gamma$. An exact CP-map output collinear with the original ray or the equatorial target $(|0\rangle+e^{ih\theta}|1\rangle)/\sqrt2$ for a nonzero integer $h$ gives rational collinearity identities, since $e^{i\theta}=(\gamma+i/2)/(\gamma-i/2)$. Infinitely many actual distinct heights make these identities hold after clearing denominators for all real nonzero $\gamma$. The aliased input density is identical while $\theta$ changes to $\pi-\theta$ modulo $2\pi$. Both proposed targets differ from their aliased targets for generic $\gamma$. The positive success output must vanish on an open set and hence identically. The same padding argument rules out finite-stopping exact recovery. The ray $\chi_u$ is invariant under this alias and has the explicitly optimal construction above.

## A probability-weighted discrete phase converse {#ou-weighted-phase-comparison}

Let a parameter-independent algorithm return an occurrencewise exact numerical score of mean $f_o$, stop almost surely, and have finite original-law mean count $C$ and variance $V$. Write $C_o=\mathbb E_oT$, $S_o=\mathbb E_o(Y-\mathbb E_pY)^2$ for pure Cayley input. For any finite graph of unordered distinct-phase occurrence pairs choose weights $\ell_{ij}\ge0$ with $\sum_j\ell_{ij}\le p_i$ at each vertex. Then

$$
\sum_{\{i,j\}}\frac{2\ell_{ij}|f_i-f_j|}{|\theta_i-\theta_j|}\ \le\ \sqrt{CV}.
\tag{1}
$$

For two actual inputs, retain the stop and continuation flags at each finite horizon. Appending one fresh input on a continuing branch loses at most $(1-q)\sqrt{\Pr_i(T>k)\Pr_j(T>k)}$ in root fidelity, where $q=|\cos((\theta_i-\theta_j)/2)|$. Common processing can only increase fidelity. Sum over $k$ and use Cauchy–Schwarz to bound total loss by $(1-q)\sqrt{C_i C_j}$. At a finite horizon use the centered score clipped at magnitude $M$, with centered value zero if the algorithm has yet to stop. This is common postprocessing and its centered second moment is at most $S_i$ at each input. For classical score distributions with root fidelity $F$ the difference of means is bounded by $2\sqrt{(S_i+S_j)(1-F)}$, by applying Cauchy–Schwarz to the difference and sum of square-root densities. The finite scores converge in $L^2$ at the actual inputs as horizon and $M$ increase. Since $1-q\le|\theta_i-\theta_j|^2/8$ and $\sqrt{C_iC_j}\le(C_i+C_j)/2$, the mean difference is at most $|\theta_i-\theta_j|\sqrt{(C_i+C_j)(S_i+S_j)}/2$. Multiply by $2\ell_{ij}/|\theta_i-\theta_j|$ and sum. The endpoint constraints and a second Cauchy–Schwarz give (1). This also recovers the disjoint-pair converse. One pure input simulates a single erased carrier, and two pure inputs simulate a common-history pair. Thus (1) holds with the corresponding $\sqrt{CV}$ or $\sqrt{2CV}$ on the right in those units.

On positive heights, for fixed $0<a<d<\infty$, the rescaled weighted phase measure

$$
\frac{L}{\log L}\sum_{\gamma_o>0}p_o\,\delta_{L\theta_o}\ \longrightarrow\ \frac A{2\pi}\,dz
\tag{2}
$$

on $[a,d]$ follows from the discrete Riemann–von Mangoldt count $N_+(H)=H(\log(H/(2\pi))-1)/(2\pi)+O(\log H)$. In a fixed phase interval the corresponding height is $\gamma=L/z+O(1/L)$ uniformly. Partial summation of $p=A/(b^2+\gamma^2)$ against the smooth count gives the stated limit, with the counting remainder contributing $O(\log L/L^2)$ before rescaling, including endpoint jumps. The negative heights give the reflected limit. For any two disjoint equal-length bins in this compact scale, a finite matrix of edge weights can use the smaller total bin mass exactly: successively exhaust the remaining probability capacities at their constituent occurrences. The contribution to (1) is at least twice that smaller mass times $L$ times the infimum absolute secant slope in the scaled coordinate. Refining fixed bin partitions after the limit $L\to\infty$ yields integral bounds without assuming a continuous input law.

### Improved coefficient for a single survival power

For $f_n=(1-u^2)^n$ let $R(n)$ denote the infimum of $CV$ over exact stopped signed scores in pure-copy units. The same theorem applies to $(1-x)^n$. Then

$$
\liminf_{n\to\infty}\frac{R(n)}{\log^2 n}\ \ge\ \frac{A^2 B^2}{4\pi^2},\qquad
B=e^{-4}+\int_0^1\frac{e^{-(1-s)^2}-e^{-(1+s)^2}}s\,ds .
\tag{3}
$$

For $f_n$ use $L=\sqrt n$, so that the exact profile $\cos^{2n}(z/\sqrt n)$ converges in $C^1$ on compacts to $G(z)=e^{-z^2}$. In one sign of (2), match bins in $[\epsilon,1-\eta]$ to their equal-length reflected bins under $z\mapsto2-z$ in $[1+\eta,2-\epsilon]$. Refinement yields a contribution divided by $\log n$ at least $A/(4\pi)$ times $\int_\epsilon^{1-\eta}[G(z)-G(2-z)]/(1-z)\,dz$. Independently match adjacent halves of bins in $[2,M]$ to obtain $A/(4\pi)\int_2^M|G'(z)|\,dz$. These bin families are disjoint. Repeat on negative heights. The secant has a continuous diagonal limit, and the omitted tail variation is $e^{-M^2}$. Taking the compact endpoints to their limits gives $\liminf\sqrt{R(n)}/\log n\ge A B/(2\pi)$. All bounds precede taking the infimum over algorithms. For $(1-x)^n$ use $L=\sqrt n/2$ in (2) and the profile $\cos^{2n}(z/\sqrt n)$ again. The same coefficient follows since $\log L/\log n\to1/2$.

For a finite arithmetic certificate, write $E_m(v)=\sum_{j=0}^m(-v)^j/j!$, with odd truncations below $e^{-v}$ for $v\ge0$. On $0\le s\le1$, $E_7(s^2)>0$, and the first seven terms of $\sinh(2s)/s$ are positive. They give

$$
B\ge 2 E_{11}(1)\sum_{j=0}^7\sum_{k=0}^6
\frac{(-1)^j2^{2k+1}}{j!(2k+1)!(2j+2k+1)}+E_{25}(4)
=\frac{508210665105626980925069}{383808722388708396780000}>\frac{331}{250}.
$$

In particular the coefficient in (3) is strictly greater than the coefficient $A^2/(4\pi^2)$ from local comparisons. The integral is finite, with integrand limit $4/e$ at zero. Formula (3) is a lower benchmark for the optimum. In full-pair or mismatch-bit units divide it by two, and in single erased-copy units use the same coefficient as for pure copies.

### Attained upper coefficients on the same target

For a leakage probability $0<h(\gamma)\le1$ with $h(\gamma)=\kappa/\gamma^2+O(\gamma^{-4})$, $\kappa>0$, on the actual heights, let $U_m(h)=\mathbb E_p(1-h)^m$, $K_m(h)=\sum_{j<m}U_j(h)$. The count used in (2), now with $|\gamma|/\sqrt m$ in a fixed compact shell, gives

$$
U_m(h)\sim \frac{A}{4\sqrt{\pi\kappa}}\frac{\log m}{\sqrt m},\qquad
K_m(h)\sim \frac{A}{2\sqrt{\pi\kappa}}\sqrt m\log m.
$$

The signed counted shell density after normalization by $\sqrt m/\log m$ tends to $A t^{-2}/(2\pi)$. Integrate $e^{-\kappa/t^2}t^{-2}$ to obtain $\sqrt\pi/(2\sqrt\kappa)$. The normalized upper tail is $O(1/d)$ above $d$ in the limit, the lower dyadic shells are bounded by a summable sequence proportional to $2^j e^{-c4^j}$, and fixed low heights contribute exponentially little. This justifies shell exhaustion. The same dyadic estimate gives $\mathbb E_p[h^2e^{-am h}]=O(\log m/m^{5/2})$ for fixed $a>0$. Summation of the survival asymptotic proves the count asymptotic.

For actual Z-coordinate rare bits use $p=x\le1/17$, and for mismatch bits of common pairs use $p=r<32/289$. These bounds follow from $|\gamma|>2$ in the [native scalar proof](appendix-g-conditional-li-history.md#ou-native-common-erasure-positive). Write $q=1-p$, $h=1-(p/q)^2$. Draw $K=k\ge2$ of probability $2^{-(k-1)}$. Test independent rare bits until first failure or $k$ successes. Return $D=(k-1)2^{k-1}$ on complete success and zero otherwise. Summing the geometric series gives $\mathbb E D=(p/q)^2$, $\mathbb E D^2=2p^2(1+2p)/(1-2p)^3$, and expected count $(2+p)/(2-p)$.

First perform at most $2m$ survival tests on fresh $q$ bits, stopping at the first leakage and returning zero. On full survival draw an independent activation bit of probability $a_m=m^{-1/2}$. On nonactivation return one. Otherwise independently generate $m$ copies of $1-D$, form their product $M$, and return $1+(M-1)/a_m$. Its mean at the given occurrence is exactly $q^{2m}h^m=(1-2p)^m$. Its second moment is $q^{2m}[2h^m-1+\mathbb E(M-1)^2/a_m]$. On the two actual ranges of $p$ above, $\mathbb E D^2\le b_0p^2$ with $b_0=4,6$ respectively, and

$$
\mathbb E(M-1)^2\le b_0mp^2 e^{b_0mp^2}+2m(p/q)^2 .
$$

Indeed $\mathbb E M^2\le(1+b_0p^2)^m$ and $1-\mathbb E M=1-h^m\le m(p/q)^2$. Since $b_0p<2$ uniformly on both ranges, multiplying by $q^{2m}$ and averaging gives the second-moment correction divided by $a_m$ of order $O(\log m/m)$. Also the term from $1-h^m$ is negligible compared with $U_{2m}(p)$. The extra count is $O(a_m m U_{2m}(p))=O(\log m)$. Thus $C\sim K_{2m}(p)$ and $V\sim U_{2m}(p)$, since the squared global mean is lower order. All streams are conditional on the original occurrence.

For $f_n=(1-u^2)^n$ take $m=2n,p=x$, using $(1-2x)^2=1-u^2$. This supplies pure and Z-erased scores with attained leading product $A^2\log^2 n/(2\pi)$. Take $m=n,p=r$ to attain $A^2\log^2 n/(4\pi)$ per accepted pair, using mismatch bits alone. The X-erased source also has order $\Theta(\log^2 n)$ by the factorial score and reverse-indexed [checkpoint construction](appendix-g-native-relative-rotation.md#ou-native-erased-x-survival-cone) together with (3). For $(1-x)^n$, direct capped Z survival attains $A^2\log^2 n/(2\pi)$. The upper coefficients for the displayed protocols and the lower coefficient (3) leave a leading-constant interval for the optimum.

## Equal and unequal end values of smooth scaled profiles {#ou-scaled-phase-profile-costs}

Let $0<\beta\le1$, $F\in C^{1,\beta}(\mathbb R)$ be real and constant with values $c_+,c_-$ outside some bounded interval on the positive and negative sides. Suppose $F$ is nonconstant and consider the exact mean $F(L/\gamma_o)$ for $L\to\infty$ under the same original law. On pure, X-erased and full common-history pair sources,

$$
\inf CV=\begin{cases}
\Theta(\log^2 L),&c_+=c_-,\\
\Theta(\log^4 L),&c_+\ne c_- .
\end{cases}
\tag{4}
$$

The estimates allow signed numerical scores. The reference limit is $F(0)$, and one may subtract it at zero cost. The actual-law variation lower constant in the equal-end case is

$$
\liminf\frac{\inf CV}{\log^2 L}\ge\frac{A^2}{4\pi^2}
\left(\int_{\mathbb R}|F'(s)|\,ds\right)^2
$$

in pure-copy units. In the unequal-end case the lower constant for $\log^4 L$ is $A^2|c_+-c_-|^2/(16\pi^2)$. Both transfer to X with the same coefficient and to pairs with half the coefficient.

For the first lower bound, in (2) the actual profile is $F(2L\tan(z/(2L)))$, converging in $C^1$ on compact shells to $F(z)$. Match adjacent half-bins and refine, giving $A/(2\pi)$ times the local variation after dividing (1) by $\log L$. Exhaust the two half-lines. For unequal ends, pair every positive occurrence with its negative counterpart for $\gamma\le L/K$ with a fixed sufficiently large $K>0$ where the ends are constant. The contribution per pair is $p_\gamma |c_+-c_-|/\theta_\gamma$. Partial summation of the positive zero count gives $\sum_{0<\gamma\le L/K}p_\gamma/\theta_\gamma\sim A\log^2 L/(4\pi)$. Squaring (1) proves the second bound.

### Exact localized numerical score

For a $C^{1,\beta}$ profile $H$ supported in $[-K,K]$ with norm at most $D$, construct an exact signed score for $H(\ell/\gamma)$ at scale $\ell\ge1$ on a stream of independent signs of mean $u$. Its original-law cost and second moment satisfy

$$
C=O(\ell\log(\ell+2)),\qquad \mathbb E_pY^2=O(D^2\log(\ell+2)/\ell).
\tag{5}
$$

The fixed-law constants may depend on $\beta,K$. Indeed $1/\gamma=2u/(1+\sqrt{1-u^2})$ on the actual branch. For large $\ell$ set $g_\ell(u)=H(2\ell u/(1+\sqrt{1-u^2}))$, extending by zero outside its support within $|u|\le K/\ell$ and then to the sign-mean interval $[-1,1]$. Its derivative has $\beta$-Hölder seminorm $O(D\ell^{1+\beta})$. Choose a power of two $m_0$ between $\ell^2$ and $2\ell^2$, $m_k=2^km_0$. With sample means of independent signs form $A_0=g_\ell(M_{m_0})$. For $k\ge1$ let $M,N$ be the two half means of $m_k$ signs and $A_k=g_\ell((M+N)/2)-(g_\ell(M)+g_\ell(N))/2$. The sum of their conditional expectations telescopes to $g_\ell(u)$. Choose level $k$ of probability $\pi_k=(1-2^{-s})2^{-sk}$ with $1<s<1+\beta$.

At the early dyadic checkpoints $t_j=2^j<m_0$ let $J$ be the largest index and $S_t$ the signed partial sum. Use one independent uniform variable and retain a path only while that variable is at most the running minimum of $a_j=\min(1,(J-j+2)^2e^{-c S_{t_j}^2/t_j})$, with $c=1/1024$. If a path survives, finish the selected $m_k$ signs and divide $A_k$ by the final retention value $a=\min_j a_j$ and by $\pi_k$. On rejection return zero. With an empty checkpoint set take $a=1$. Since a latent full path survives with probability $a$, this is the exact telescoping estimator.

For $k\ge1$ the Hölder remainder bounds $|A_k|\le O(D\ell^{1+\beta}|M-N|^{1+\beta})$. Subgaussian moments of the half-mean difference yield $\mathbb E|A_k|^q=O(D^q2^{-q(1+\beta)k/2})$ for every fixed $q$. For $|u|>2K/\ell$, a nonzero $A_k$ requires at least one of the half or full means to lie within $K/\ell$ of zero, with probability at most $6e^{-m_k u^2/16}$. Combining this with the eighth moment gives $\mathbb E A_k^4=O(D^4 2^{-2(1+\beta)k}e^{-m_k u^2/32})$. At $k=0$ use the bounded score and the same localization. On $|u|\le 2K/\ell$ the same bound with $m_0$ in the exponential follows by adjusting a constant.

For each checkpoint the bounded-sign moment inequality is $\mathbb E e^{dS_t^2/t}\le(1-2d)^{-1/2}e^{dtu^2/(1-2d)}$ for $0<d<1/2$, by Gaussian integration of the centered sign moment generating bound. Since $1/a\le1+\sum_j (J-j+2)^{-2}e^{c S_{t_j}^2/t_j}$, Cauchy–Schwarz with the fourth moment above yields

$$
\mathbb E_u(A_k^2/a)=O(D^2 2^{-(1+\beta)k}e^{-a_0 m_0u^2})
$$

for some $a_0>0$. Here $c/(1-4c)=1/1020<1/64$ and $\sum_j(J-j+2)^{-2}$ is uniformly bounded. For the inner region the positive exponential factors are uniformly bounded. The discrete law gives $\Pr_p(|u|\le z)=O(z\log(e/z))$ and thus $\mathbb E_p e^{-a_0 m_0u^2}=O(\log(\ell+2)/\ell)$. Summation after division by $\pi_k$ proves the second moment in (5), since $s<1+\beta$. The conditional first-moment telescoping is absolutely summable by the Hölder remainder.

For the count, Hoeffding bounds $\mathbb E_u a_j\le\min(1,3(J-j+2)^2e^{-c t_ju^2/4})$. Splitting the original law at $|u|$ of order $\sqrt{\log(J-j+2)/t_j}$ and into doubling shells gives $\mathbb E_p a_j=O(\min(1,t_j^{-1/2}\log(t_j+2)\sqrt{\log(J-j+2)}))$. The cost to reach $m_0$ is at most one plus the sum of $t_j$ times these continuation bounds. Reverse the index at the largest $j$, using the convergent sum $\sum_{i\ge0}2^{-i/2}\sqrt{\log(i+2)}$. This costs $O(\ell\log(\ell+2))$. The probability of passing the last checkpoint is $O(\log(\ell+2)/\ell)$, hence the additional cost to reach $m_k$ is $O(2^k\ell\log(\ell+2))$. The level distribution sums these costs because $s>1$. For bounded $\ell$ a fixed smooth $C^{1,\beta}$ extension on $[-1,1]$ and the same antithetic levels without checkpoints give uniform finite count and second moment, using the Hölder remainder and geometric level probabilities. This completes (5).

If the ends of $F$ agree, apply (5) to $H=F-c_+$ at scale $L$ and add $c_+$. If they differ write $J=\lfloor\log_2 L\rfloor$, $a=L/2^J\in[1,2)$ and $D_F(v)=F(v)-F(v/2)$, which is compactly supported. The exact identity

$$
F(L/\gamma)=F(a/\gamma)+\sum_{j=1}^J D_F(a2^j/\gamma)
$$

has a base term with uniformly finite cost and second moment from the unlocalized antithetic construction. For term $j\ge1$ use (5), giving count $O(2^j(j+1))$ and second moment $O(2^{-j}(j+1))$. Choose a term with probability proportional to $2^{-j}$ and divide its estimator by that probability. Both original-law moments are $O(\sum_{j=0}^J(j+1))=O(\log^2 L)$, which proves the upper bound. A pure carrier or an X-erased carrier supplies a sign of mean $u$ by measuring $X$. A full common-history pair supplies the same sign on its first member. This proves all source statements in (4), with the simulation converse already given.

### Boundaries of the regularity and source conditions

For $0<a\le1$, a continuous even bounded profile with $F(0)=0$ and $F(s)=(\log(1/|s|))^{-a}$ near zero has no exact pure-copy estimator with finite $CV$ at any fixed $L>0$. In dyadic separated shells $H=4^j$, pair occurrences in $[H,5H/4]$ and $[7H/4,2H]$. Each contains $\Theta(H\log H)$ occurrences. Each pair has phase gap $\Theta(1/H)$, weight $\Theta(H^{-2})$ and target difference bounded below by a positive multiple of $(\log H)^{-a-1}$. Their contribution in (1) is at least a constant times $(\log H)^{-a}$ per shell. A finite truncation can grow without bound as the number of shells increases. The obstruction transfers by simulation to erased copies and common-history pairs.

For the discontinuous even step $F(s)=\mathbf1_{\{|s|\ge1\}}$, take dyadic bands at distance $d$ from height $L$ on either side, $[L-2d,L-d)$ and $(L+d,L+2d]$, where $d$ runs over sufficiently large fixed-base doubling scales up to $L/8$. The count in each band is bounded below by a constant times $d\log L$ from the counting remainder. Each paired target difference is one and the ratio of minimum weight to phase separation is at least a constant times $1/d$. Each disjoint ring contributes order $\log L$, and there are order $\log L$ rings. Thus (1) gives $\Omega(\log^4 L)$ even with equal end values. This is a lower bound for that step target.

Finally Z-erased and mismatch-only sources are invariant under $\gamma\mapsto-\gamma$. Their occurrencewise exact targets must agree on each reflected pair, so the unequal-end case in (4) is inaccessible there. For the even survival powers their exact upper constructions were supplied above. These restrictions depend on the retained physical record and the original arithmetic occurrence law.
