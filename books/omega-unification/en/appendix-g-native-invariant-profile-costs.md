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
\qquad\text{(2)}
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

## Exact leading coefficient for stopped rare-bit scores {#ou-rare-bit-survival-exact-leading-cost}

**MODEL / ARGUED** For the same signed arithmetic law write $w_o=A/(b^2+\gamma_o^2)$ for the occurrence mass and $p_o$ for the conditional leakage probability of a counted independent bit. Suppose $0<p_o<1$ and $p_o=h(|\gamma_o|)$, with $h$ eventually strictly decreasing and $h(t)=\kappa/t^2+O(t^{-4})$, $\kappa>0$. A single parameter-independent causal algorithm at any fixed target scale is allowed arbitrary private randomness, an almost-sure finite stopping time and a real numerical output. It must have exact conditional mean at every occurrence. No occurrence label is supplied. Define

$$
U_k=\sum_o w_o(1-p_o)^k,\qquad K_k=\sum_{j=0}^{k-1}U_j,\qquad
D=\frac{A}{4\pi\sqrt\kappa},\qquad G=2\pi D^2=\frac{A^2}{8\pi\kappa},
$$

with $U_0=1$ and $K_0=0$. The exact unrestricted signed-score leading optimum for this bit interface is $G\log^2 M$ for direct survival $(1-p_o)^M$. The same conclusion holds for the survival targets of the preceding section, with their respective scales and source units. The proof below gives a uniform lower bound over all admissible stopped algorithms, using the original discrete occurrence law alone.

### A finite-sum inequality on all-zero histories

Include the entire independent private randomness in a seed. On the hypothetical all-zero bit history this seed specifies a count $J$ and terminal score $Y_0$, with $J$ initially allowed to be infinite. Let $C=\mathbb E_w T$, $S=\mathbb E_wY^2$ and $V=\operatorname{Var}_wY$ be finite. The survival asymptotic above yields $U_k\sim D\sqrt\pi\log k/\sqrt k$, $K_k\sim2D\sqrt\pi\sqrt k\log k$. In particular $K_kU_k\sim G\log^2 k$ and, for a positive constant $c$, $U_k\ge c/(1+\sqrt k)$ and $K_k\ge c\sqrt k$ for $k\ge1$.

For every actual $p$ the expected number of requests before or at the first one, stopped by $J$, is $\mathbb E_R\sum_{j<J}(1-p)^j$, where $R$ denotes the seed law. It is bounded by the full count. Summing over occurrences gives $C\ge\mathbb E_R K_J$. Thus $J<\infty$ almost surely and $\mathbb E_R\sqrt J<\infty$. The all-zero terminal contribution similarly gives $S\ge\mathbb E_R[Y_0^2 U_J]$. Cauchy–Schwarz with the bound on $U_J$ shows $\mathbb E_R|Y_0|<\infty$, including seeds with $J=0$.

If the exact target has boundary value $a$ as $p_o\to0$, then $\mathbb E_RY_0=a$. To prove this solely from actual-input exactness, note that $\sum_{p_o<\epsilon}w_o/\sqrt{p_o}=\infty$ for every $\epsilon>0$, by partial summation of the zero count and $w_o/\sqrt{p_o}\sim A/(\sqrt\kappa|\gamma_o|)$. Finiteness of $S$ therefore supplies a sequence of actual $p_o\to0$ along which $\sqrt{p_o}\mathbb E_oY^2\to0$. The probability of ever requesting a one is $\mathbb E_R[1-(1-p_o)^J]\le\sqrt{p_o}\mathbb E_R\sqrt J$ because $1-(1-p)^j\le\min(1,jp)\le\sqrt{jp}$. The mean contribution from these histories tends to zero along the selected sequence by Cauchy–Schwarz. The all-zero history mean $\mathbb E_R[Y_0(1-p_o)^J]$ tends by dominated convergence to $\mathbb E_RY_0$. Exactness on the sequence proves the boundary identity.

Define for any $p\in(0,1)$

$$
H(p)=\sup_{k\ge1}\frac{[1-(1-p)^k]^2}{K_kU_k}.
$$

For any finite subset $\mathcal B$ of actual occurrences put

$$
L_{\mathcal B}=\sum_{o\in\mathcal B}\frac{w_o|a-f_o|}{\sqrt{p_o}},
\qquad W_{\mathcal B}=\sum_{o\in\mathcal B}\frac{w_o\sqrt{H(p_o)}}{\sqrt{p_o}}.
$$

Then every exact finite-cost finite-variance algorithm satisfies

$$
CV\ \ge\ \left(\frac{L_{\mathcal B}}{1+W_{\mathcal B}}\right)^2.
\tag{R1}
$$

To see this, center by the actual global mean $\mu=\mathbb E_wY$, setting $Z=Y-\mu$, $Z_0=Y_0-\mu$ and $v_o=\mathbb E_oZ^2$. The preceding positive contributions give $C\ge\mathbb E_R K_J$ and $V\ge\mathbb E_R[Z_0^2 U_J]$. Hence $\Delta(p)=\mathbb E_R[Z_0(1-(1-p)^J)]$ satisfies $|\Delta(p)|^2\le CV H(p)$ by Cauchy–Schwarz, omitting the zero-count terms. Let $E$ be the event that at least one one has been requested before stopping, and $e_o=\mathbb E_o[Z\mathbf1_E]$. Causality and independent bits give $\Pr_o(E)\le p_o \mathbb E_oT$ by bounding it with the expected number of ones. Consequently

$$
\sum_o w_o\frac{|e_o|}{\sqrt{p_o}}\le
\sum_o w_o\sqrt{v_o\mathbb E_oT}\le\sqrt{CV}.
$$

The exact mean is $f_o-\mu=\mathbb E_R[Z_0(1-p_o)^J]+e_o$. Using $\mathbb E_RZ_0=a-\mu$ gives $\Delta(p_o)=a-f_o+e_o$. Multiplication of the resulting absolute value bound by $w_o/\sqrt{p_o}$ and summation over $\mathcal B$ prove (R1).

### Sharp small-probability kernel and asymptotic optimum

The survival count implies

$$
H(p)\sim\frac1{G\log^2(1/p)}\qquad(p\downarrow0).
\tag{R2}
$$

Indeed $\inf_{k\ge1}K_kU_k>0$. For any fixed $0<\delta<1$ and $k\le p^{-(1-\delta)}$, the numerator of the defining ratio is at most $p^{2\delta}$. For larger $k$, $K_kU_k\ge(G-o(1))(1-\delta)^2\log^2(1/p)$ uniformly and the numerator is at most one. This gives the upper asymptotic after $\delta\downarrow0$. Taking $k=\lceil\log(1/p)/p\rceil$ proves the matching lower asymptotic, since $(1-p)^k\le p$ and $\log k/\log(1/p)\to1$.

Consider any family of exact targets $f_{M,o}$ whose zero-limit value is one at each fixed $M$ and which tend uniformly to zero on actual bands $M^{-\beta}\le p_o\le M^{-\alpha}$ for every fixed $0<\alpha<\beta<1$. Let $R(M)$ be the infimum of the original $CV$ over its exact stopped algorithms. Then

$$
\liminf_{M\to\infty}\frac{R(M)}{\log^2 M}\ge G .
\tag{R3}
$$

For the finite band $\mathcal B_M$ above, partial summation gives

$$
T_M=\sum_{o\in\mathcal B_M}\frac{w_o}{\sqrt{p_o}}
\sim\frac{D}{2}(\beta^2-\alpha^2)\log^2 M.
$$

Indeed the absolute-height endpoints are $\sqrt\kappa M^{\alpha/2}(1+o(1))$ and $\sqrt\kappa M^{\beta/2}(1+o(1))$. On this band $w_o/\sqrt{p_o}\sim A/(\sqrt\kappa|\gamma_o|)$ uniformly. Integrating against the smooth signed count density $\log(t/(2\pi))/\pi$ gives the displayed coefficient, and its $O(\log H)$ count remainder contributes a lower-order term by partial summation, including endpoints. Thus $T_M/\log M\to\infty$. The target condition gives $L_{\mathcal B_M}=(1-o(1))T_M$, and (R2) gives $W_{\mathcal B_M}\le(1+o(1))T_M/(\sqrt G\,\alpha\log M)$. Inserting into (R1) yields $\liminf\sqrt{R(M)}/\log M\ge\sqrt G\,\alpha$ because every error term is independent of the algorithm. Take $\alpha\uparrow1$ with $\alpha<\beta<1$ to obtain (R3).

For direct survival $(1-p)^M$ the upper bound is $K_MU_M(1-U_M)$ by capped survival, hence (R3) is exact. In the X/Z coordinate notation above, the targets $(1-x)^n$ and $(1-u^2)^n=(1-2x)^{2n}$ from Z-erased access satisfy the band condition with $M=n$ and $M=4n$ respectively. The mismatch target $(1-u^2)^n=(1-2r)^n$ has $M=2n$. Their values lie between zero and $e^{-Mp_o}$. The exact upper-score constructions of the preceding section attain their respective leading coefficients and $\log M/\log n\to1$. Thus, writing each infimum in its own counted interface units,

$$
\begin{aligned}
R_Z(n;(1-x)^n)&\sim \frac{A^2}{2\pi}\log^2 n,\\
R_Z(n;(1-u^2)^n)&\sim \frac{A^2}{2\pi}\log^2 n,\\
R_{\mathrm{mismatch}}(n;(1-u^2)^n)&\sim \frac{A^2}{4\pi}\log^2 n .
\end{aligned}
$$

Arbitrary operations on the commuting decoded Z-erased states are included, since sampling their basis bits and supplying the sampled basis states exactly simulates their density operators on each independent request. The full quantum pure-copy and common-history pair optima still have their distinct bounds from the preceding sections. The new leading constants concern the commuting or explicitly measured bit interfaces.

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

## Exact classification of pure invariant rays {#ou-native-rational-invariant-classification}

**MODEL / ARGUED** Keep the independent common-history source above, with $u$ varying over the actual signed zero occurrences. Fix a finite-dimensional target Hilbert space and require a parameter-independent quantum procedure to return its exact pure ray upon heralded success. The attainable families with positive success at every occurrence are exactly the rational projective functions of $u$. They are also exactly the families attainable by almost-sure finite-stopping recovery. For a nonzero primitive polynomial representative $P(u)=\sum_{j=0}^d p_j u^j$, where the coordinate polynomials have greatest common divisor one and $p_d\ne0$, the minimum cap allowing positive exact success at every occurrence is $d$ supplied $\chi_u$ carriers or $d$ common-history pairs. Constant rays have $d=0$ and require no input.

To prove the classification, write the unnormalized symmetric input vector of $N$ extracted carriers as

$$
V_N(u)=\sum_{j=0}^N\sqrt{\binom Nj}u^j|D_j^N\rangle,\qquad
|\chi_u\rangle^{\otimes N}=\frac{V_N(u)}{(1+u^2)^{N/2}},
$$

where $D_j^N$ are normalized Dicke vectors. Every fixed success Kraus operator maps $V_N(u)$ to a polynomial vector of degree at most $N$. For pairs, first dephase in the good and bad flag blocks of the common-history density. This leaves the input unchanged. A pattern with $k$ good flags has polynomial input $V_k(u)$ in its good factors and fixed bad factors. Its restricted Kraus outputs have degree at most $k$. At every actual occurrence all successful polynomial vectors are collinear by positivity of the output and its required purity, including when some outputs are zero. Their pairwise wedge products vanish on infinitely many distinct $u$, so each wedge component vanishes identically. Take one nonzero output and divide by the greatest common divisor of its coordinates to get $P$. Every remaining output equals $H(u)P(u)$ over the rational function field. Since the primitive coordinates admit polynomial Bézout coefficients summing to one, $H$ is polynomial. Nonzero outputs of degree at most $k$ therefore require $k\ge d$. Positive success everywhere forces the target to be $[P(u)]$ everywhere, since $P$ has no common finite zero. Success by any finite horizon of an adaptive procedure is a CP map on the padded input. Its polynomial outputs have the same wedge identities with every other horizon. If finite-stopping success is almost sure, at least one such nonzero output exists, and at each promised occurrence some horizon succeeds with positive probability. Thus the same $P$ describes the whole target.

For sufficiency and the optimum at the minimum cap, define $B_P|D_j^d\rangle=p_j/\sqrt{\binom dj}$ and $\varepsilon=\|B_P\|_{\mathrm{op}}^{-2}$. The success contraction $\sqrt{\varepsilon}B_P$ maps the $d$ extracted copies to the required ray. Its exact success probabilities for the two minimum caps are respectively

$$
q_{\chi,d}(u)=\frac{\varepsilon\|P(u)\|^2}{(1+u^2)^d},\qquad
q_{\mathrm{pair},d}(u)=\frac{\varepsilon\|P(u)\|^2}{2^d}.
$$

Indeed for $d$ pairs require all $d$ good flags and use the contraction. At cap $d$ every nonzero polynomial multiplier is constant, so all successful Kraus restrictions on the symmetric subspace are scalar multiples of $B_P$. Their squared scalar coefficients sum to at most $\varepsilon$ by trace nonincrease. This proves both simultaneous optima. Repeating independent $d$-carrier blocks gives mean extracted count $d/q_{\chi,d}(u)$ and, by the exact extraction cost, mean pair count $d/[s(u)q_{\chi,d}(u)]$, where $s(u)=(1+u^2)/2$. The primitive polynomial has no common zero, so $q_{\chi,d}$ has a positive minimum on the compact interval $[-8/17,8/17]$ containing the actual support. This proves the uniform finite-mean construction.

### Complete finite-cap probability profiles

Use formal independent variables $z,w$, and let $\overline P(z)$ conjugate the coefficients. Set $G_P(z,w)=\overline P(z)^{\mathsf T}P(w)$ and $D_N=\operatorname{diag}(\binom N0,\ldots,\binom NN)$. For a kernel $K(z,w)$ of bidegrees at most $N$ let $[K]_N$ be its coefficient matrix indexed by powers $0,\ldots,N$. At cap $N\ge d$, all feasible extracted-carrier success probabilities have the form

$$
q_{\chi,N}(u)=\frac{\|P(u)\|^2 H(u,u)}{(1+u^2)^N},
\qquad [H]_{N-d}\succeq0,\quad D_N-[G_PH]_N\succeq0 ,
$$

where $H$ has bidegrees at most $N-d$. In fact positive semidefiniteness of its coefficients is equivalent to $H(z,w)=\sum_\ell\overline{h_\ell}(z)h_\ell(w)$ for polynomial multipliers $h_\ell$ of degree at most $N-d$. The success output Gram kernel is $G_PH$, and the input Gram kernel is $(1+zw)^N$. Conjugating the coefficient inequality by $D_N^{-1/2}$ gives precisely $I-\sum_\ell A_\ell^\dagger A_\ell\succeq0$ for the Kraus maps sending the input coefficients into those of $h_\ell P$. This proves necessity and sufficiency, including a trace-preserving completion by a failure outcome.

For $N$ full pairs the complete class is

$$
q_{\mathrm{pair},N}(u)=2^{-N}\|P(u)\|^2
\sum_{k=d}^N\binom Nk(1-u^2)^{N-k}H_k(u,u),
$$

with independent feasible kernels $H_k$ as above at cap $k$. For a fixed pattern of $k$ good flags the unnormalized good vector projector is weighted by $2^{-N}(1-u^2)^{N-k}$. Averaging the feasible kernels over the equally weighted flag patterns of size $k$ preserves their coefficient constraints. Conversely measuring flags and applying the corresponding $k$-carrier map realizes the expression. This is a finite semidefinite description of all success profiles, with any one choice of kernels valid at every occurrence.

In particular every exact degree-$d$ protocol satisfies

$$
q_{\mathrm{pair},N}(u)\le\Pr\{\operatorname{Bin}(N,s(u))\ge d\},\qquad
\mathbb E_u T_{\mathrm{pair}}\ge\frac d{s(u)}
$$

for almost-sure recovery in the mean bound. The cap follows because all sectors with fewer than $d$ good flags have zero success. Summing the corresponding failure tails gives the negative-binomial mean bound. For the target $\chi_u^{\otimes d}$ or an isometric image of its symmetric subspace, retaining the first $d$ good flags attains both simultaneously. General rational targets need a further contraction. For example $P(u)=(1,u^2)$ has $d=2$, $\|B_P\|_{\mathrm{op}}=1$, and its minimum-cap pair probability $(1+u^4)/4$ is strictly below $s(u)^2$ when $u\ne0$.

Deterministic exact output on all actual inputs from extracted carriers with any finite cap $N$ is possible precisely when $d\le N$ and $G_P(z,w)=c(1+zw)^d$ for a constant $c>0$. If failure probability is zero, its positive effect annihilates all $V_N(u)$. These span the symmetric subspace by the polynomial root criterion, so the coefficient contraction above is equality and $(1+zw)^N=G_PH$. Unique factorization and the irreducibility of $1+zw$ in $\mathbb C[z,w]$ force $G_P=c(1+zw)^d$, using the nonzero highest-degree coefficient $\|p_d\|^2$. Conversely the coefficient identities $\langle p_i,p_j\rangle=c\binom di\delta_{ij}$ make $B_P/\sqrt c$ an isometry on the symmetric $d$-carrier subspace. Discarding the extra inputs then supplies the deterministic target. In particular a nonconstant qubit target is deterministically obtainable at a finite extracted-carrier cap exactly when it is a fixed unitary image of $\chi_u$. Full pairs have no deterministic finite-cap recovery of a nonconstant target, because their strictly positive all-bad probability already excludes success.

This rational classification is the fixed field of the original phase alias. Put $z=2\gamma$, so $u=2z/(1+z^2)$ and the alias sends $z$ to $1/z$. The extension $\mathbb C(z)/\mathbb C(u)$ has degree two because $uz^2-2z+u=0$ and the alias is nontrivial. Every field element is $a(u)+zb(u)$, and the alias replaces $z$ by $2/u-z$. Thus an invariant rational function is precisely a member of $\mathbb C(u)$. A rational projective target in $\gamma$ is reachable exactly when its coordinate ratios are invariant under $\gamma\mapsto1/(4\gamma)$, since equality on infinitely many actual heights implies the rational identity. The original ray and nonzero original-phase harmonics fail this condition as proved above. General invariant functions may fail rationality. For example $[1:\sqrt{1-u^2}]$ with the positive branch on the actual support cannot be attained, because a rational square agreeing with $1-u^2$ on infinitely many $u$ would have odd-order zeros at $\pm1$. This obstruction remains valid for almost-sure variable-count recovery.

## Exact expected-count optimization for invariant rays {#ou-native-invariant-expected-count}

For a nonconstant primitive polynomial target $P(u)$ of degree $d$, let $L(u)=1+u^2$, $K(z,w)=1+zw$ and $G(z,w)=\overline P(z)^{\mathsf T}P(w)$, conjugating coefficients in the first factor. The finite-cap description above extends to the complete expected-count optimization, including protocols that retain quantum memory from unsuccessful histories.

### Compatible positive kernels for stopping

For extracted-carrier access, all exact stopping policies are described by coefficient-positive kernels $R_0=1$, $R_n,H_n$ satisfying

$$
K R_{n-1}=G H_n+R_n,\qquad
\deg_{\mathrm{bi}} R_n\le n,\quad
\deg_{\mathrm{bi}} H_n\le n-d,
$$

where $H_n=0$ for $n<d$. Coefficient-positive means that the Hermitian matrix of coefficients of the bivariate polynomial is positive semidefinite. Write $c_n(u)=R_n(u,u)/L(u)^n$. These are the continuation probabilities, and stopping exactly at $n$ has probability $\|P(u)\|^2H_n(u,u)/L(u)^n$. Almost-sure recovery at every promised $u$ is equivalent to $c_n(u)\to0$. Its expected count is $\sum_{n\ge0}c_n(u)$.

For necessity purify every instrument in the analysis, including discarded environments, and keep orthogonal history flags. After $n$ consumed carriers the unnormalized continuation vector, multiplied by $L(u)^{n/2}$, is a vector polynomial of degree at most $n$ with Gram kernel $R_n$. Appending the next unnormalized input multiplies the kernel by $K$. Each success Kraus vector has the form $P h$ with polynomial $h$ of degree at most $n-d$, by the primitive polynomial argument above. The aggregate kernel of these scalar multipliers is $H_n$. Orthogonal stop and continuation flags give the recurrence. Conversely factor the positive kernels as vector-polynomial Grams. Both sides of the recurrence express the Gram kernels of, respectively, the previous continuation vector tensored with $(1,u)$, and the direct sum of the target times its multiplier vector with the new continuation vector. Equality gives an isometry between their spans: every linear combination has the same norm on both sides. Extend it with a fixed ancilla to an instrument and read the flag. This constructs exactly the compatible policy. The probability and mean-count formulas follow by normalizing each kernel and summing continuation probabilities. Only finite-dimensional factorizations are needed at each step because the polynomial degree is finite.

For full-pair access index a binary tree by good/bad flag strings $\sigma$. Reading these orthogonal flags leaves the input density unchanged. Write $k(\sigma),b(\sigma)$ for their two counts, set $R_{\emptyset}=1$, and require coefficient-positive kernels on the two edges out of each continuing node:

$$
K R_\sigma=G H_{\sigma g}+R_{\sigma g},\qquad
R_\sigma=G H_{\sigma b}+R_{\sigma b}.
$$

Here $g,b$ denote the next good and bad flags. For each resulting string the bidegree of its continuation kernel is at most its good count $k$, and that of its success multiplier at most $k-d$, with zero success kernel when $k<d$. At node $\sigma$ the continuation probability is $2^{-|\sigma|}(1-u^2)^{b(\sigma)}R_\sigma(u,u)$. A good input appends $(1,u)$ with its unnormalized factor $1/\sqrt2$, while a bad input contributes only a fixed vector and scalar $\sqrt{1-u^2}/\sqrt2$. Stripping those scalar weights gives exactly the two recurrences, and their diagonal probabilities sum to the preceding continuation probability because $(L+1-u^2)/2=1$. The polynomial purity and Gram isometry arguments prove necessity and sufficiency branchwise. The expected pair count is the sum of all continuing node probabilities. Almost-sure recovery holds if their total at depth $N$ tends to zero at every promised input.

These descriptions give finite semidefinite approximations to the exact infimum of the expected count, either pointwise at any promised $u$ or averaged over its original law. At depth $N$ minimize the sum of continuation probabilities through depth $N-1$, plus the depth-$N$ continuation probability times the independent fallback cost. Use the earlier repeated minimum-cap construction, of cost $C_{0,\chi}=d/q_{\chi,d}(u)$ or $C_{0,\mathrm{pair}}=d/[s(u)q_{\chi,d}(u)]$. For the tree sum the depth-$N$ masses. The objective is linear in the kernel coefficients, including when averaged over the known law. Every feasible point defines an exact complete policy by discarding continuation memory at the cutoff and using that fallback. Its infinite expected count is the displayed objective. The fallback is uniformly bounded on the compact actual support. For any exact finite-mean policy, truncation gives cost $\mathbb E_u\min(T,N)+C_0(u)\Pr_u(T>N)$, which tends to its mean. For the law average use monotone convergence of the first term and dominated convergence of the second. Taking near-optimal policies proves convergence of the finite semidefinite minima to the unrestricted infimum. The pair tree retains the information in bad flags when choosing future operations.

### Local derivative energy and an exact harmonic class

Set

$$
g_P(u)=\frac{\|P'(u)\|^2}{\|P(u)\|^2}
-\frac{|\langle P(u),P'(u)\rangle|^2}{\|P(u)\|^4}.
$$

At every promised input any almost-sure exact recovery obeys the conditional mean bounds

$$
C_\chi(u)\ge\max\{d+1-q_{\chi,d}(u),\,L(u)^2g_P(u)\},\qquad
C_{\mathrm{pair}}(u)\ge
\max\{[d+1-q_{\chi,d}(u)]/s(u),\,2(1-u^2)g_P(u)\}.
$$

The extracted count cannot be below $d$, and success by $d$ has probability at most $q_{\chi,d}$. For pairs let $M_g$ be the number of observed good flags by success. It is at least $d$. Predraw the flag stream through the $(d+1)$st good flag. Conditional on a fixed such finite string, success before its last good flag is a fixed CP map using at most $d$ supplied invariant carriers, with all other inputs fixed. The probability of each finite flag string is positive throughout the promised support, so the exact purity identities still apply to that conditional map. Its success probability is at most $q_{\chi,d}$. Adaptation to prior outcomes does not change this cap bound. Averaging over strings gives $\Pr(M_g=d)\le q_{\chi,d}$, hence $\mathbb E M_g\ge d+1-q_{\chi,d}$. Since each requested flag is independently good with probability $s$ at the retained occurrence, $\mathbb E M_g=s\mathbb E T$ by conditioning and nonnegative summation.

For the derivative bound the normalized input $(1,u)/\sqrt L$ has derivative perpendicular to itself of squared norm $1/L^2$. At any finite horizon use the purified protocol retaining its orthogonal history flags. Appending a fresh input on the continuing subspace increases the total squared derivative norm by exactly the continuation mass times $1/L^2$, since the cross term vanishes. Parameter-independent isometries preserve that norm. On each stopped branch exact pure output contributes target-perpendicular derivative energy equal to its mass times $g_P$. Such exact finite-horizon identities extend locally off the actual support by the polynomial wedge argument, without assuming eventual stopping there. The finite inequality is $\Pr_u(T\le N)g_P(u)\le\mathbb E_u\min(T,N)/L^2$. Send $N$ to infinity using almost-sure success at the actual input. For pairs purify the input as
$[(|\Phi_+\rangle+u|\Psi_+\rangle)|g\rangle+\sqrt{1-u^2}|\Phi_-\rangle|b\rangle]/\sqrt2$.
Its normalized derivative is perpendicular with squared norm $1/[2(1-u^2)]$. The same finite-horizon argument proves the stated pair bound.

Let $M$ be an invertible real $2$-by-$2$ matrix with singular values $\sigma_1\ge\sigma_2>0$, $y=M(1,u)^{\mathsf T}$ and $\alpha=\arg(y_0+\mathrm i y_1)$ modulo $\pi$. For the joint real-angle target $\bigotimes_j[\cos(h_j\alpha):\sin(h_j\alpha)]$, where each $h_j$ is a positive integer, set $S_h=\sum_jh_j^2$. Its primitive polynomial vector is obtained by tensoring the real and imaginary parts of $(y_0+\mathrm i y_1)^{h_j}$, with the real coefficients continued polynomially. The two conjugate linear forms are independent because $M$ is invertible; their powers have no common finite zero. The tensor degree is $\sum_jh_j$. The derivative metric is $S_h(\det M)^2/\|y\|^4$ since $\alpha'=\det M/\|y\|^2$. Thus

$$
C_\chi(u)\ge S_h(\det M)^2L^2/\|y\|^4,\qquad
C_{\chi,\mathrm{constructed}}(u)=S_h\sigma_1^2 L/\|y\|^2 .
$$

For the construction first obtain the normalized ray $[y]$ by the repeated contraction $M/\sigma_1$, at mean input count $\sigma_1^2 L/\|y\|^2$. Convert to an equatorial carrier by the fixed unitary $2^{-1/2}\begin{pmatrix}1&\mathrm i\\1&-\mathrm i\end{pmatrix}$. An equatorial accumulator of integer harmonic $k$, initially zero, undergoes a CNOT with a fresh carrier and measurement of the latter. The two equally probable results give exponent $k+1$ or $k-1$. Stop at the first hit of $\pm h_j$ and correct the negative hit by a fixed $X$. The fair walk has mean hitting time $h_j^2$ from zero, as given by $m(k)=h_j^2-k^2$ with zero endpoint values and the one-step recursion. A block of $2h_j$ steps has a uniformly positive chance of exit, so the mean recursion is justified. Convert back and use fresh streams for all factors. Conditioning at each reached image-copy request proves the upper count.

On a minimum right-singular input ray, where $\|y\|^2=\sigma_2^2L$, these bounds coincide at $S_h(\sigma_1/\sigma_2)^2$. The constructed count is at most this number throughout the real projective line, including the ray at infinity. Consequently it is the exact worst-input mean optimum for the entire real-projective promise, and also for the actual support if the minimum-singular ray lies in that support. The pointwise lower and upper bounds above hold without requiring that ray.

In particular for $M=I$ and $h=3$, $P_3(u)=(1-3u^2,3u-u^3)$ is primitive of degree three. Its minimum-cap coefficient map has rows $(1,0,-\sqrt3,0)$ and $(0,\sqrt3,0,-1)$, giving $BB^\dagger=4I$. Since $\|P_3(u)\|^2=L^3$, its cap-three probability is $1/4$ at every input. Repeating independent full three-carrier blocks has mean count twelve. One can instead abort a three-cap trial after two steps if the walk has returned to zero. This preserves the optimal cap success probability $1/4$, yet the trial mean is $2+1/2=5/2$, giving mean count ten by independent retries. The derivative bound and fair harmonic walk above instead give the exact pointwise optimum nine. This demonstrates the need for compatible sequential stopping constraints in general expected-count optimization.

## Operational degree on the Clifford–Hopf body {#ou-native-body-operational-degree}

**MODEL / ARGUED** The invariant coordinate $u=2z/(1+z^2)$ for $z=2\gamma$ identifies the two sheets of $z\mapsto1/z$. Its amplitude lift $\chi_u=[1:u]$ can be placed on the real quaternion meridian $[1+uj]$. The degree classification above gives a resource theorem for fixed body operations, separately retained Hopf spinors and prescribed native gate words.

Let $P(u)$ be a primitive polynomial vector of degree $d$. A fixed full-space unitary preserves this degree and every attainable finite-cap probability profile. The inverse unitary rules out a new common polynomial divisor and a disappearance of the leading coefficient. Conjugation transports preparations, effects and every intermediate quantum operation with identical probabilities. In particular the quaternion identification $1\mapsto1$, $(i,j,k)\mapsto(-e_2e_3,-e_3e_1,-e_1e_2)$ for Clifford generators $e_r^2=1$ preserves their multiplication table and gives a unitary on the complex amplitude spaces. This is the full body-instrument equivalence used below. [Quaternion–Clifford identification](appendix-g-finite-trigram-channel-moments.md)

For a selected word of fixed native orthogonal gates and fixed orthogonal projectors with constant product $T$, suppose $F=TP$ is not identically zero. On successful inputs the primitive representative of the target is obtained by dividing its nonzero polynomial coordinates by their greatest common divisor. Its degree is

$$
d_{\mathrm{out}}=\max_i\deg F_i-\deg\gcd_{i:F_i\ne0}F_i\ \le d.
$$

An invertible constant gate preserves degree exactly. A zero of the entire unnormalized vector is a failure of that selected path even when the primitive continuation has a well-defined value there. Conditional normalization has no effect on the projective degree. If separately retained pure outputs have primitive representatives $P_1,\ldots,P_m$ of degrees $d_1,\ldots,d_m$, their joint tensor target has primitive degree $\sum_j d_j$. Indeed its highest coefficient is the nonzero tensor of the highest coefficients. At each finite complex parameter, every factor has a nonzero coordinate, so some tensor coordinate is nonzero and the tensor coordinates have no common polynomial divisor. Its exact minimum cap in supplied invariant carriers or common-history pairs is consequently $\sum_j d_j$. A fresh invariant carrier raises this degree by at most one, followed by any fixed linear operation.

### Hopf quotient and two retained axes

Represent a real quaternion by

$$
Q(a+bi+cj+dk)=
\begin{pmatrix}
a+\mathrm i b&c+\mathrm i d\\
-c+\mathrm i d&a-\mathrm i b
\end{pmatrix}.
$$

Its directed $i$-Hopf spinor has vector $V_i P=(a+\mathrm i b,-c+\mathrm i d)^{\mathsf T}$. For real coordinates, $Q(P)Q(P)^\dagger=\|P\|^2 I_2$. Thus $\|V_iP\|^2=\|P\|^2$. The complex-linear map $V_i:\mathbb C^4\to\mathbb C^2$ obeys $V_i V_i^\dagger=2I_2$. The heralded contraction $V_i/\sqrt2$ is a rank-two orthogonal projection followed by decoding, with success probability $1/2$ on every normalized real quaternion ket. The output degree is at most $d$. The classical directed Hopf vector $Pi\overline P/\|P\|^2$ has rational coordinates with numerator and denominator degrees at most $2d$.

A bilateral unit gate $q\mapsto a q\bar b$ descends to a map of the fixed directed $i$-Hopf quotient exactly when $\bar b i b=\pm i$. In fact its $i$ reading is $a(q\,\bar b i b\,\bar q)\bar a$. Inputs in a common $i$ fiber are $q\exp(it)$. Constancy on every such fiber is equivalent to $\exp(it)\bar b i b\exp(-it)=\bar b i b$ for every real $t$. A unit imaginary quaternion commutes with $i$ exactly when it is $\pm i$. The condition is therefore necessary and sufficient. A more general gate transports the chosen fiber axis.

For two nonparallel directed Hopf axes, the ordered frame determines the projective body: if $q$ and $q'$ have equal $i$ and $k$ readings, then $\bar q q'$ commutes with $i$ and $k$, so it is real with unit norm, hence $\pm1$. Yet returning both pure spinors as separate systems has a different exact cap. In the meridian $q(u)=(1+uj)/\sqrt{1+u^2}$ the $i$-spinor and $k$-spinor are respectively $[1:-u]$ and $[1+u:1-u]$, using the $+1$ eigenvector of the corresponding Pauli axis in the matrix representation. Their joint polynomial representative is

$$
P_{ik}(u)=(1+u,\,1-u,\,-u-u^2,\,-u+u^2).
$$

The first two coordinates have greatest common divisor one and the last two have a nonzero quadratic coefficient. The degree-two theorem proves zero exact success on either single input unit, including arbitrary heralding. Two supplied invariant carriers suffice deterministically, by performing a Pauli $Z$ on the first and a Hadamard on the second. On common-history pairs retain the first two good flags. This realizes the sharp simultaneous cap probability $\Pr(\operatorname{Bin}(N,s(u))\ge2)$ and mean $2/s(u)=4/(1+u^2)$ accepted pairs, with $s(u)=(1+u^2)/2$. The exact converse follows from the degree-sum lower bound for each successful flag history. The projective body itself needs one supplied carrier or $1/s(u)$ mean pairs. This quantifies the pure-output resource cost of the geometrically complete two-axis frame.

### A native sequence of orthogonal windows

Use the computational basis ordered as $(1,i,j,k)$ for two supplied invariant qubits. Their unnormalized vector is $(1,u,u,u^2)$. The native bilateral gate $R(q)=Uq\overline U$ with $U=(1+i+j+k)/2$ cycles $i\mapsto j\mapsto k\mapsto i$. Apply in order the selected orthogonal projectors

$$
\Pi_1=\operatorname{diag}(1,1,0,1),\quad
\Pi_2=\operatorname{diag}(1,0,1,1),\quad
\Pi_3=\operatorname{diag}(1,1,1,0).
$$

They give unnormalized vectors $P_1=(1,u^2,0,u)$ after $\Pi_1R$, $P_2=(1,0,0,u)$ after $\Pi_2$, and $P_3=(1,0,0,0)$ after $\Pi_3$. Their primitive degrees are respectively two, one and zero. Each projector represents its own complete binary instrument and only the indicated result is retained. The possible cheaper direct preparations of $P_2$ and $P_3$ follow from the minimum cap theorem.

Put $S=1+u^2+u^4$. The target $[P_1]$ has minimum-cap success $S/(1+u^2)^2$ per two supplied carriers and $S/4$ per two common-history pairs. Its $i$-Hopf spinor $Z=(1+\mathrm i u^2,\mathrm i u)$ is primitive of degree two, because a common zero would force $u=0$ and its first coordinate would then equal one. Its corresponding oriented Hopf vector has coordinates $(1-u^2+u^4,2u,2u^3)/S$ in $(i,j,k)$. The degree-two coefficient map of $P_1$ in the normalized Dicke basis has mutually orthogonal columns with norms $1,1/\sqrt2,1$, hence norm one. For $Z$ its coefficient map satisfies $B_Z B_Z^\dagger=\operatorname{diag}(2,1/2)$, so its squared norm is two. The exact minimum-cap spinor successes are therefore $S/[2(1+u^2)^2]$ and $S/8$ in the same respective units. The displayed path $\Pi_1R$ attains the body bound and the additional contraction $V_i/\sqrt2$ attains the spinor bound.

In repeated two-pair trials that always purchase and read both pairs, the mean accepted-pair counts for these body and spinor targets are $8/S$ and $16/S$. Both flag measurements are charged each trial. The native rotor $R$ and the selected $\Pi_1$ slot are reached with probability $s(u)^2=(1+u^2)^2/4$ in each trial, hence have mean counts $(1+u^2)^2/S$ for the body and twice that for the spinor. The extra spinor filter is reached with probability $S/4$ per trial and has mean count two. These are attained repetition costs. For the equality-test pair producer the raw-input and native-slot component is obtained by multiplying pair counts by its conditional expected price $4c+8\lambda$.

### Addressed arithmetic execution

The quaternion matrices in this example are members of the native gate dictionary. The addressed quantum model supplies the fixed gate matrices and the specified orthogonal windows with their retained flags. The ordered integer execution of a prescribed rotor word has a separate exact guard contract. For example take $G_0(q)=Uq\overline U$ and $G_1(q)=Uq\overline V$ with $V=(1+i+j-k)/2$ and integer numerator maps $B_i=4G_i$. The native addresses are 30030 and 2310 respectively. Using the four guard primes $17,19,23,29$, the prescribed two-letter word has tags $c_0=361$, $c_1=667$, $c_2=1$ and rules

$$
Q\mapsto \frac{667 B_0Q}{1444},\qquad Q\mapsto\frac{B_1 Q}{2668}.
$$

On integer seed $(5776,0,0,0)$ the first rule alone is enabled and gives $(10672,0,0,0)$. The second rule alone is then enabled and gives $(8,8,-8,8)$. Both rules are blocked there. This is the two-letter case of the existing guarded-word compiler, whose original gate denominators are both four and coprime to the guard primes and whose nonterminal tag supports alternate. In the literal untagged first-enabled list with letters $G_0,G_1$ and denominator-cleared seed $(16,0,0,0)$, $G_0$ is enabled and fixes the seed forever. Thus the addressed rotor sequence requires scheduling information beyond denominator clearing. The compiler acts on specified integer data, and the quantum windows in the preceding construction are additional instrument operations with their own Born probabilities. [Ordered integer execution and guard tags](appendix-a-arc-body-transport.md)

## Complementary native pairs recover the original phase field {#ou-native-complementary-pure-fields}

**MODEL / ARGUED** Retain one unknown actual occurrence throughout each run. In the real coordinate basis put $z=2\gamma$, $v=(a,b)=(1,z)/\sqrt{1+z^2}$, $u=2ab$ and $h=u^2$. Supply two selectable independent common-history pair sources
$\Omega_W=(P\otimes P+WPW^\dagger\otimes WPW^\dagger)/2$, for $P=vv^\dagger$ and $W=X,Z$. The address choice is classical, and fixed consumer instruments and known decoders are supplied. In the ordered native code projection model a good $X$-type or $Z$-type address, after erasing the fair first record and retaining the final decoder, supplies the corresponding single dephased carrier. Comparing the two fair first records before their erasure gives the required common pair with probability $1/2$, independently of the occurrence. For example the right signs $(-1,-1,+1)$ with left signs $(-1,-1,+1)$ or $(-1,-1,-1)$ give respectively $W=X$ and $W=-Z$ in the good ordered instrument. [Native ordered projections and erased-record types](appendix-g-native-relative-rotation.md#ou-native-erased-scalar-trichotomy)

The $X$ pair has the good Bell-block vector $(1,u)/\sqrt2$ and a fixed bad ray, with good probability $s=(1+h)/2$. The $Z$ pair has a good block in $\operatorname{span}\{|00\rangle,|11\rangle\}$ with decoded unnormalized vector $(a^2,b^2)$ and probability $t=a^4+b^4=1-h/2$. Its bad block is the fixed ray $\Psi_+$ of probability $h/2$. This follows by expanding $v\otimes v$ and $Zv\otimes Zv$. The respective pure invariants are $[1:u]$ and $[1:z^2]$. The two aliases are $z\mapsto1/z$ and $z\mapsto-z$. Algebraically their joint field contains $z=u(1+z^2)/2$.

The following sharp cap theorem gives the operational meaning of that identity. From one $X$ and one $Z$ accepted pair, the original ray $[v]$ can be restored with probability $1/2$, simultaneously at every occurrence. The same-circle doubled ray $D(v)=(a^2-b^2,2ab)$ can instead be restored with probability $1/4$. For each target these probabilities are optimal among all protocols using at most two accepted pairs, including adaptive classical address choice. Neither target can be recovered with positive success using one pair. The joint pure target $v\otimes D(v)$ has exact minimum positive-success cap three, with the explicit probability $1/16$ at that cap.

### Cap-two recovery and optimality

Reading the good/bad flags leaves both input density operators unchanged. By positivity, every nonzero success output in a sector belongs to the specified pure target line. Finite-sector entries have rational-polynomial dependence on $z$ after clearing scalar denominators. Their pure collinearity identities hold at all actual occurrences and hence identically by the infinite-root argument. Two $X$ pairs retain the reciprocal alias and two $Z$ pairs retain the sign alias. Each of the three target rays changes under both aliases for generic $z$. Thus any such sector must have identically zero success. The same argument excludes one-source success and mixed sectors where either flag is bad, since the other good block retains one alias and a bad block supplies only a fixed ray with alias-invariant weight. It suffices to study the mixed all-good sector.

In the decoded ordered basis it has unnormalized physical vector $w/\sqrt2$ where $w=(a^2,b^2,ua^2,ub^2)$, equivalently

$$
\frac{C(z)}{\sqrt2(1+z^2)^2},\qquad
C(z)=(1+z^2,\ z^2+z^4,\ 2z,\ 2z^3).
$$

These four polynomial coordinates are independent. Their span consists exactly of degree-at-most-four polynomials whose even coefficients satisfy $c_2=c_0+c_4$, with unrestricted odd coefficients. A successful Kraus map has polynomial output in this span, and purity forces each such output to be a polynomial multiple of the primitive target.

For the target $(1,z)$ that multiplier initially has degree at most three. Write its coefficients as $h_0,h_1,h_2,h_3$. Applying the even-coefficient condition to the multiplier and to its product by $z$ gives $h_2=h_0$ and $h_3=h_1$. The only resulting Kraus maps are

$$
K_{\alpha,\beta}=
\begin{pmatrix}
\alpha&0&\beta/2&\beta/2\\
0&\beta&\alpha/2&\alpha/2
\end{pmatrix}.
$$

Their outputs on the unnormalized physical vector are $(\alpha a+\beta b)v/\sqrt2$. For real inputs and real target, average the success operation with its conjugate, which preserves its success probabilities and contraction constraints. The summed Gram of the coefficient rows $(\alpha,\beta)$ can then be taken as a real positive semidefinite matrix $H$. The summed effect on the subspace spanned by the first two coordinate vectors and the normalized sum of the last two is

$$
E=
\begin{pmatrix}
H_{00}&0&H_{01}/\sqrt2\\
0&H_{11}&H_{01}/\sqrt2\\
H_{01}/\sqrt2&H_{01}/\sqrt2&(H_{00}+H_{11})/2
\end{pmatrix}.
$$

It vanishes on the difference of the last two coordinates. With $m=(H_{00}+H_{11})/2$ and $\delta=(H_{00}-H_{11})/2$, its eigenvalues are $m$ and $m\pm\sqrt{\delta^2+H_{01}^2}$, by the sum/difference change of basis in the first two coordinates. They consist of $m$ and the eigenvalues of $H$. Thus $E\le I$ is equivalent to $H\le I$, giving success probability $v^{\mathsf T}Hv/2\le1/2$. Take the two maps $K_{1,0}$ and $K_{0,1}$, whose squared effects sum to a projection, to attain $1/2$ exactly.

For the doubled target $(1-z^2,2z)$, a multiplier has form $A+Bz+Cz^2$. Applying the even-coefficient condition to both coordinates forces $C=A$ and $B=0$. Every nonzero map is therefore proportional to $L_D$, whose rows are $(1,-1,0,0)$ and $(0,0,1,1)$. Its squared operator norm is two, so the optimal contraction is $L_D/\sqrt2$. Since $L_D w=D(v)$ is unit, its success on $w/\sqrt2$ is $1/4$.

The joint target has primitive vector $F(z)=(1-z^2,2z,z-z^3,2z^2)$. At cap two its successful polynomial output must have the form $(A+Bz)F(z)$. On the first coordinate the even-coefficient condition forces $-A=A$, and on the second it forces $2B=0$. Thus every success map vanishes. For cap three first use the original-ray module with probability $1/2$, and only on success request an additional $X$ pair. Keep its good flag and apply the contraction $M/2$, where

$$
M=\begin{pmatrix}
1&0&0&-1\\
0&1&0&0\\
0&1&-1&0\\
0&0&0&1
\end{pmatrix}.
$$

On input $v\otimes(1,u)$ the unscaled matrix $M$ outputs $v\otimes D(v)$ by $a-bu=a(a^2-b^2)$ and $au-b=b(a^2-b^2)$. Its squared norm is $(3+\sqrt5)/2<4$ by diagonalizing the two two-dimensional blocks of $M^\dagger M$. On the normalized good input the success probability is $1/[4(1+h)]$. The total is $(1/2)s/[4(1+h)]=1/16$, proving the threshold.

For adaptive cap-two protocols, condition on the occurrence-independent initial address. After $X$ all successful branches must choose $Z$, as the single-type alias argument excludes the others. The collection of $X$-then-$Z$ successful branches defines a trace-nonincreasing map on the mixed product, even with an interim measurement before selecting $Z$. The effect bounds above apply. The reversed address order is the swapped product. A randomized initial address is a convex combination. This proves the stated cap optima with classical adaptive access.

### Measurement-conditioned source choice for the joint ray {#ou-native-complementary-adaptive-joint}

For the joint pure ray $[v\otimes D(v)]$, conditioning the third address on a measurement of the first two good blocks improves the exact success probability over every fixed allocation at every actual occurrence. With a cap of three accepted pairs, every fixed allocation, including a parameter-independent mixture, has success at most $2/(7+\sqrt{17})<9/50$. A single adaptive instrument has success $25b^2/132>9/50$ on the actual support.

Put $L=1+z^2$. Write $c_X=(L,2z)^{\mathsf T}$ and $c_Z=(1,z^2)^{\mathsf T}$ for the polynomial numerators of the good inputs. For an address string $\sigma$ with $m$ letters $X$, the physical unnormalized all-good vector is $C_\sigma/(2^{m/2}L^3)$, where $C_\sigma$ is the ordered product of the three $c$ vectors. The target is $F=(1-z^2,2z,z-z^3,2z^2)^{\mathsf T}$ and $\|F\|^2=L^3$. Success requires three good flags and both addresses. Any bad flag supplies a fixed ray with a scalar weight. Removing that weight leaves at most two good inputs. A mixed two-good product has a zero success map by the cap-two multiplier calculation, while a single-type remainder retains an alias. All-one-type strings retain an alias. If the addresses depend only on flags and independent private randomness, fixing the private seed fixes the address string on the all-good branch. Hence those protocols have exactly the convex hull of fixed-string success profiles.

#### The fixed-allocation bound

For the $XZZ$ product, the even coordinate span is $L$ times the polynomials in $z^2$ of degree at most two. The odd coordinates span $z,z^3,z^5$. Polynomial purity and primitivity of $F$ express every successful polynomial vector as $g(z)F(z)$ with $\deg g\le3$. The even coordinates must vanish at the roots of $L$. At either root the even part of $g(1-z^2)$ is twice the even part of $g$, and the even part of $2zg$ is $2z$ times its odd part. Both parts of $g$ are therefore divisible by $L$, so $g=L(\alpha+\beta z)$.

In the three-qubit tensor order, the following maps produce $LF$ and $zLF$ respectively.
$$
U_0=\begin{pmatrix}
1&-1/2&-1/2&0&0&0&0&0\\
0&0&0&0&1&1/2&1/2&0\\
0&0&0&0&1/2&0&0&-1/2\\
0&1&1&0&0&0&0&0
\end{pmatrix},
\qquad
U_1=\begin{pmatrix}
0&0&0&0&1/2&0&0&-1/2\\
0&1&1&0&0&0&0&0\\
0&1/2&1/2&-1&0&0&0&0\\
0&0&0&0&0&1/2&1/2&1
\end{pmatrix}.
$$
The two repeated-coordinate relations in $C_{XZZ}$ are equality of its second and third coordinates and equality of its sixth and seventh. The six-dimensional curve span is exactly their common subspace. Both $U_i$ vanish on its orthogonal complement, so on that span every success map is $\alpha U_0+\beta U_1$.

On the all-good input the success map has input dimension eight and output dimension four, so it has a finite Kraus list. At a fixed $z$, rotate the successful Kraus list by a unitary so that the scalar evaluations $\alpha_\ell+\beta_\ell z$ are concentrated in one map. That map is a contraction and has the full original success probability at this $z$. Compress its input to the curve span, take a scalar phase so that the evaluation is real, and average the map with its complex conjugate. These operations preserve the evaluation and contractivity, so real $\alpha,\beta$ suffice for a pointwise upper bound. If both vanish, success is zero. Otherwise write $S=\alpha^2+\beta^2$ and $r=4\alpha^2\beta^2/S^2$. For $K=\alpha U_0+\beta U_1$, direct expansion gives
$$
4\det(\lambda I-KK^{\mathsf T}/S)
 =4\lambda^4-22\lambda^3+(38-5r)\lambda^2+(-23+7r)\lambda+4-r-r^2 .
$$
At $r=0$ the largest root is $\lambda_0=(7+\sqrt{17})/4$, as follows from the two $2$-by-$2$ blocks of $U_0U_0^{\mathsf T}$. At this $\lambda_0$, the displayed polynomial for any $r>0$ has value $r(-5\lambda_0^2+7\lambda_0-1)-r^2<0$ since $\lambda_0>2$. Its positive leading coefficient gives a larger real root. Thus $\|K\|^2\ge S\lambda_0$, including $r=0$. The physical success of the contraction is
$$
\frac{(\alpha+\beta z)^2}{2L}\le\frac{S}{2}\le\frac1{2\lambda_0}.
$$
The bound also applies to $XXZ$. Conjugate each source qubit by a fixed Hadamard to interchange the two addresses and send $v$ to $Hv$, with parameter $(1-z)/(1+z)$. The target transforms by $H\otimes X$ because $D(Hv)=X D(v)$. The polynomial identities for a fixed product hold on the whole real projective line, so the $XZZ$ bound applies to the transformed parameter. Permuting the three supplied blocks does not change a fixed allocation's achievable profiles. This proves the stated bound for any mixture.

#### An adaptive instrument with strict improvement

Request $X$ then $Z$, aborting on any bad flag. On the two retained good qubits use the two positive square-root Kraus operators for
$$
T_X=\operatorname{diag}(1/8,0,1/4,1/4),\qquad T_Z=I-T_X .
$$
The outcome chooses the third address. Abort on a bad third flag. For a good third flag the two paths have the following combined success maps on the three good inputs.
$$
\frac{A}{\sqrt{11}},\quad
A=\begin{pmatrix}
1&0&0&0&0&-1/2&0&-1/2\\
0&0&0&0&1&0&0&0\\
0&0&0&0&1/2&0&-1/2&0\\
0&0&0&0&0&1/2&0&1/2
\end{pmatrix},
\qquad
\frac{B}{\sqrt3},\quad
B=\begin{pmatrix}
1&-7/15&-8/15&0&0&0&0&0\\
0&0&0&0&1&1/2&1/2&0\\
0&0&0&0&1/2&0&0&-1/2\\
0&14/15&16/15&0&0&0&0&0
\end{pmatrix}.
$$
These are realizable in chronological order. On the support of the prefix effect append the inverse prefix square root to the corresponding terminal map. For $X$ use the inverse on its support, since $A$ vanishes on the kernel of $T_X\otimes I$. The row Gram of the resulting unscaled $X$ map has blocks $\left(\begin{smallmatrix}10&-2\\-2&2\end{smallmatrix}\right)$ and $\left(\begin{smallmatrix}4&2\\2&2\end{smallmatrix}\right)$, on output coordinates $(1,4)$ and $(2,3)$. Their largest eigenvalues are $6+2\sqrt5<11$ and $3+\sqrt5<11$. For $Z$ the blocks are $\left(\begin{smallmatrix}176/105&-16/15\\-16/15&32/15\end{smallmatrix}\right)$ and $\left(\begin{smallmatrix}2&2/3\\2/3&2/3\end{smallmatrix}\right)$. Subtracting either block from $3I$ gives positive diagonal entries and determinants $1/105$ and $17/9$. Hence both scaled terminal maps are contractions. The two success maps compose to the displayed actions, and failure effects complete the instruments.

The polynomial identities $AC_{XZX}=BC_{XZZ}=LF$ give unconditional successes $a^2/44$ and $a^2/6$, respectively. To favor the actual large-$|z|$ branch, transform the entire fixed instrument by the reciprocal symmetry. This leaves the $X$ good ray unchanged, swaps the computational coordinates of the $Z$ good ray and changes the target by $X\otimes Z$, up to an overall phase. Implement the swaps on each good $Z$ block and apply $X\otimes Z$ to the successful output. This gives the success $25b^2/132$. On $|z|\ge5$ it is at least $625/3432>9/50$. The certified first positive ordinate exceeds $14$, and the occurrence law pairs positive and negative ordinates. Since $z=2\gamma$, every actual $|z|$ exceeds $28$. The improvement holds on each actual occurrence and thus also for its original-law average. [Certified low ordinates](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

#### The exact set of adaptive success profiles

The shared prefix effects give a finite semidefinite description of every exact success profile at cap three. Use $C_\sigma$ and $F$ as above. A successful Kraus map on a mixed string $\sigma$ obeys
$$
 K C_\sigma=L(\alpha+\beta z)F .
$$
For $XZZ$ this is the preceding multiplier condition. For $XXZ$, the even coordinates span all even polynomials through degree six. Indeed the four even coordinates $L^2,z^2L^2,4z^2,4z^4$ are independent by their constant and leading terms. The odd coordinates span $zL,z^3L$. Thus at each root of $L$ the odd parts of $g(1-z^2)$ and $2zg$ vanish. They are $(1-z^2)g_{\rm odd}$ and $2zg_{\rm even}$, respectively, so both parts of $g$ are divisible by $L$. Conversely both vector polynomials $LF,zLF$ have all coordinates in the relevant spans for either string. Permuting the input factors covers the other mixed strings.

For every mixed $\sigma$, take two real matrices $S_{\sigma,0}, S_{\sigma,1}$ whose outputs on $C_\sigma$ are $LF,zLF$. Solving these coefficient identities gives the matrices on the six-dimensional span of $C_\sigma$. Extend them by zero on its orthogonal complement. Complete the basis by eight maps $S_{\sigma,2},\ldots,S_{\sigma,9}$ that vanish on this span and form a basis of the maps from its two-dimensional orthogonal complement to the four-dimensional output. Keeping those maps allows the terminal effects to obey bounds set by a prefix rather than by the full identity.

Let $\pi_q$ be the probability of the initial address $q\in\{X,Z\}$. Write $R_{qr}\succeq0$ for the effect on the first good qubit of choosing the second address $r$, including the factor $\pi_q$. Write $T_{qrs}\succeq0$ for the effect on the first two good qubits of choosing the third address $s$, including the earlier addresses. For a mixed string $\sigma=qrs$ take a Hermitian coefficient Gram matrix $J_\sigma\succeq0$ in its ten-map basis, with leading $2$-by-$2$ block $H_\sigma$. Set
$$
 E_\sigma=\sum_{i,j=0}^9 (J_\sigma)_{ij}S_{\sigma,i}^\dagger S_{\sigma,j}.
$$
Use zero success effects for the all-one-type strings. The constraints are
$$
 \pi_X+\pi_Z=1,\quad \pi_q\ge0,\qquad
 \sum_r R_{qr}\preceq\pi_q I_2,\qquad
 \sum_s T_{qrs}\preceq R_{qr}\otimes I_2,\qquad
 E_{qrs}\preceq T_{qrs}\otimes I_2 .
$$
The success probability on the physical input is $v^{\mathsf T}Mv$ with
$$
 M=\sum_{\sigma\ {\rm mixed}}2^{-m(\sigma)} H_\sigma,
$$
where $m(\sigma)$ counts $X$ addresses. Factoring $J_\sigma$ gives coefficients of success Kraus maps, so this formula follows from the multiplier and the physical normalization. Only the real part of $M$ contributes on real $v$.

For necessity, keep the orthogonal good/bad flags and collect every successful operation with the same address string. Pull the effect of the second-address choice back to the first good input and the third-address choice back to the first two good inputs. Completeness of the instruments, including possible aborts, gives the two sum constraints. The pulled-back success effect for a string is bounded by the third-address effect tensored with the newly supplied qubit identity. Exact polynomial purity puts each success matrix in the indicated basis, giving its positive coefficient Gram. This description allows measurements and quantum memory between requests.

For sufficiency, choose $q$ with probability $\pi_q$ and, on a first good input, take the decision Kraus operators $\sqrt{R_{qr}/\pi_q}$, omitting any address with $\pi_q=0$. After the second good input, choose $s$ with operators $\sqrt{T_{qrs}}((\sqrt{R_{qr}})^+\otimes I_2)$, where $+$ is the inverse on the support and zero on the kernel. On a good third input use $K_\ell((\sqrt{T_{qrs}})^+\otimes I_2)$ for the success matrices $K_\ell$ from $J_{qrs}$. The PSD bounds force each pulled-back effect to vanish on the kernel of its prefix effect. They also bound the sum of the displayed effects by the identity on the reached support, by conjugating the inequalities with the inverse prefix square root. Failure effects complete the instruments. Let $P_R,P_T$ be the support projectors of $R_{qr},T_{qrs}$. The kernel bounds give $\sqrt{T_{qrs}}(P_R\otimes I_2)=\sqrt{T_{qrs}}$ and $K_\ell(P_T\otimes I_2)=K_\ell$. Hence the composed operator conditional on the first address is $K_\ell/\sqrt{\pi_q}$. The initial draw of probability $\pi_q$ gives the full branch operator $K_\ell$. This proves realizability of every feasible profile.

The feasible set is compact. The prefix bounds imply $E_\sigma\preceq I_8$. For each linearly independent map basis the trace of $E_\sigma$ bounds the trace of $J_\sigma$ from below by a positive constant times that trace, using the least eigenvalue of its Hilbert–Schmidt Gram matrix. All prefix variables and all $J_\sigma$ are therefore bounded, and the constraints are closed.

For a designated occurrence $z_0$, maximizing $v(z_0)^{\mathsf T}Mv(z_0)$ gives its exact optimal probability. For a fixed distribution over occurrences the objective is $\operatorname{tr}(M\mathbb E[vv^{\mathsf T}])$. Each feasible point specifies one instrument fixed across occurrences. Both objectives are linear, and their maximizing instruments can depend on the designated occurrence or law.

#### Tail-optimal joint preparation with three accepted pairs {#ou-native-joint-tail-sdp-bracket}

Let $\tau_\infty$ be the limit of the optimal success probability for the joint ray at cap three along actual $|z|\to\infty$. The accepted-pair objective is jointly continuous on the compact feasible profile set and the real projective parameter line. Its maximum is therefore continuous and $\tau_\infty$ equals the maximum at the formal point $z=\infty$. The exact optimum is the isolated algebraic value below, approximately $0.2087107370324$. It is obtained by a protocol with a fixed $X,Z$ prefix.

**Reduction to two prefix blocks.** All success uses three good inputs and both address types. For any original first address, request $X$ then $Z$ once each, aborting on a bad flag. Keep any good input not yet required in memory. Simulate the first decision using the designated first input. If the second address differs from the first, use the stored input and choose the third address as in the original protocol. If the second address repeats the first, request the repeated type third. The other type is forced at the final logical request on success, and can be supplied from memory after the repeated input. Branches that would choose the same type three times may abort. The reordering preserves the physical success profile because the source factors are independent and every successful branch has all three flags good. This reduction is for the three-request success probability.

Reciprocity interchanges the tail and $z=0$. At $z=0$ only the constant multiplier coefficient contributes to success. Under sign reversal the good $X$ coordinate changes by $\operatorname{diag}(1,-1)$, the good $Z$ input stays fixed, and the target is conjugated by $\operatorname{diag}(1,-1,-1,1)$. Average the two instruments and use the sum and difference of their success maps. The even maps have multiplier $\alpha L$ and the odd maps have multiplier $\beta zL$. Dropping the odd maps leaves the origin probability unchanged. Mixing with the conjugate instrument preserves the probability on real inputs. Pairing conjugate Kraus maps into their real and imaginary parts gives real terminal maps and real prefix effects. The two terminal Kraus lists can then be rotated separately so that just one map per address has nonzero $\alpha$. Dropping the other maps leaves two real terminal maps with multipliers $\sqrt{x}L,\sqrt{y}L$, for third address $X,Z$. The history effect for third address $X$ is block diagonal with blocks $P,Q$, symmetric $2$-by-$2$ matrices with $P$ and $Q$ on the even and odd states of the first good $X$ qubit, respectively. The complementary effect for third address $Z$ has blocks $I-P,I-Q$. Prefix slack can be assigned to this complementary branch.

Define the following matrices and linear map:
$$
 D=\begin{pmatrix}1&0&-1/2&-1/2\\0&0&1/2&1/2\end{pmatrix},\qquad
 G=\begin{pmatrix}5/4&-1/4\\-1/4&1/4\end{pmatrix},
$$
$$
 G_e=\begin{pmatrix}1&-1&0\\-1&5&0\\0&0&0\end{pmatrix},\quad
 G_o=\begin{pmatrix}5/4&1&-1/4\\1&1&0\\-1/4&0&1/4\end{pmatrix},\quad
 \Phi\begin{pmatrix}a&b\\b&c\end{pmatrix}
 =\begin{pmatrix}a&b&0\\b&a+c&b\\0&b&c\end{pmatrix}.
$$
Then $\tau_\infty$ is the maximum of $x/4+y/2$ over $x,y\ge0$ and the four inequalities
$$
 \operatorname{diag}(P,Q)\succeq xD^{\mathsf T}D,\quad
 P+Q\succeq xG,\quad
 \Phi(I-P)\succeq yG_e,\quad
 \Phi(I-Q)\succeq yG_o .
$$

To see the four conditions, use the computational order $(000,010,101,111)$ for the even part of $XZX$. The source polynomials in that order are linearly independent, and the even output rows of the multiplier $\sqrt{x}L$ are exactly $\sqrt{x}D$. The odd order $(001,011,100,110)$ has equal pairs of coordinate polynomials. Its vector is $\binom{I_2}{I_2}f$ for a two-coordinate polynomial $f$, and the coefficient map on $f$ is $\sqrt{x}\left(\begin{smallmatrix}1&0\\1/2&-1/2\end{smallmatrix}\right)$, with unscaled Gram $G$. On either $XZZ$ parity the source polynomials have the embedding matrix $B=\left(\begin{smallmatrix}1&0&0\\0&1&0\\0&1&0\\0&0&1\end{smallmatrix}\right)$. The even and odd coefficient maps for multiplier $L$ on this three-dimensional representation have rows $(1,-1,0),(0,2,0)$ and $(1,1,0),(1/2,0,-1/2)$, respectively. Their Grams are $G_e,G_o$, and $B^{\mathsf T}(A\otimes I)B=\Phi(A)$.

An interpolation $KB=V$ with effect $K^{\mathsf T}K\preceq A$ exists exactly when $V^{\mathsf T}V\preceq B^{\mathsf T}AB$ for $A\succeq0$. Necessity follows by compression. For sufficiency the rule $A^{1/2}Br\mapsto Vr$ is a well-defined contraction, which can be extended by zero and composed with $A^{1/2}$. This proves that each parity compression can be realized on its full input. The inequalities give $P,Q\succeq0$ directly. They also give $I-P,I-Q\succeq0$, since $\Phi(A)\succeq0$ implies $A\succeq0$ by testing on $t=(r_0^2,r_0r_1,r_1^2)^{\mathsf T}$. Then $Bt=r\otimes r$ and $t^{\mathsf T}\Phi(A)t=(r^{\mathsf T}Ar)\|r\|^2$. The prefix square-root instrument and the terminal support inverses then give the ordered implementation proved above.

#### The exact algebraic tail optimum {#ou-native-joint-tail-algebraic-optimum}

The limiting optimal probability $\tau_\infty$ is algebraic. The polynomial system and rational box below specify it uniquely and give
$$
 0.2087107370316<\tau_\infty<0.2087107370332.
$$
An instrument obtained from the same root succeeds with probability $\tau_\infty b^2$ at each actual occurrence.

Use the reduced problem above. Set $P=\operatorname{diag}(a_0,0)$ and $Q=\left(\begin{smallmatrix}p&q\\q&r\end{smallmatrix}\right)$. Let $A,B,E,O$ be the four slack matrices in their displayed order, with the identically zero second row and column removed from the first and the last row and column removed from the third. The omitted coordinate in the third slack has value one and is uncoupled. Put $\theta=(a_0,p,q,r,x,y)$, $g=x/4+y/2$ and $\Delta=(\det A,\det B,\det E,\det O)$. The ten polynomial equations in $(\theta,\ell)$ are
$$
 \mathcal F(\theta,\ell)=(\Delta,\,\nabla_\theta(g+\ell\cdot\Delta))=0.
$$
Take the closed box of radius $\delta=10^{-12}$ in the maximum norm about the exact rational center
$$
\begin{aligned}
 c=(\,&0.4818593584344285,\ 0.3557595584656708,\ 0.2923510832814142,\\
 &0.4062031929128308,\ 0.3258520116014636,\ 0.2544954682640806,\\
 &3.425235176446933,\ 0.0005829268101385,\ 0.2032134735337309,\ 0.0649187974430589\,).
\end{aligned}
$$
Let $J$ be the Jacobian of $\mathcal F$ and $M=J(c)^{-1}$. Exact rational arithmetic gives the following bounds:
$$
 \|M\|_\infty<874,\qquad
 \|M\mathcal F(c)\|_\infty<10^{-14},\qquad
 \sup_{\xi\ {\text{in box}}}\max_i\sum_{j,k}
 |\partial_j\partial_k\mathcal F_i(\xi)|<100 .
$$
For the last bound, expand all ten components of $\mathcal F$ into monomials. For a coefficient $d_\alpha$ of $\xi^\alpha$, add
$|d_\alpha|\alpha_j(\alpha_k-\mathbf1_{\{j=k\}})\prod_m(|c_m|+\delta)^{\alpha_m-\mathbf1_{\{m=j\}}-\mathbf1_{\{m=k\}}}$ for each nonzero second derivative. The maximum of the ten sums is less than $78$. The first two tests use rational inversion of $J(c)$ and its product with $\mathcal F(c)$. The derivative of $\xi\mapsto\xi-M\mathcal F(\xi)$ has maximum norm below $87400\delta<10^{-7}$ on the box. The center displacement is below $10^{-14}$, so the map carries the box into itself and is a contraction. Its unique fixed point is the stated polynomial root. Since the equations and the box have rational coefficients and the real solution is unique, quantifier elimination over the real algebraic numbers gives algebraic coordinates.

At this root, $x,y$ and the four coordinates of $\ell$ are positive by the box. The proper leading principal minors of $A,B,E,O$ are all greater than $1/1000$ on the box. For any polynomial $f$ in these tests one can bound its displacement from $c$ by $\delta\sum_\alpha |d_\alpha|\sum_j\alpha_j\prod_m(|c_m|+\delta)^{\alpha_m-\mathbf1_{\{m=j\}}}$, summing only indices with $\alpha_j>0$. Since their determinants vanish, all four slacks are positive semidefinite and have corank one after the indicated deletions. This proves primal feasibility. The objective evaluated on the box gives the decimal interval.

For the lift use the trace adjoint of $\Phi$.
$$
 \Phi^*(H)=\begin{pmatrix}
 H_{00}+H_{11}&H_{01}+H_{12}\\
 H_{10}+H_{21}&H_{11}+H_{22}
 \end{pmatrix}.
$$

It remains to prove optimality in the full reduced problem with unrestricted $P$. Write $U_*=\ell_1\operatorname{adj}A$, $V=\ell_2\operatorname{adj}B$, $W=\ell_3\operatorname{diag}(\operatorname{adj}E,0)$ and $Y=\ell_4\operatorname{adj}O$. These are positive semidefinite, and each pairs to zero with its corresponding slack after the deletions. Let $H=\Phi^*(W)-V$. The same first-derivative bound on the box gives
$$
 (U_*)_{00}>1/1000,\qquad
 H_{11}(U_*)_{00}-H_{01}^2>1/1000 .
$$
In the first full slack restore its deleted coordinate last. In that order lift the first dual matrix to
$$
 U=\begin{pmatrix}
 U_* & H_{01}U_*e_0/(U_*)_{00}\\
 H_{01}e_0^{\mathsf T}U_* /(U_*)_{00} & H_{11}
 \end{pmatrix},
\qquad e_0=(1,0,0)^{\mathsf T}.
$$
It is positive semidefinite. Indeed $U_*$ has rank one, and subtracting the rank-one matrix with column factor
$\bigl(U_*e_0/\sqrt{(U_*)_{00}},\, H_{01}/\sqrt{(U_*)_{00}}\bigr)^{\mathsf T}$ leaves a nonnegative last diagonal entry. The lifted matrix still pairs to zero with the first slack at the root.

In original coordinate order, $\nabla_\theta(g+\ell\cdot\Delta)=0$ sets the coefficients of the three entries of $Q$, the first diagonal entry of $P$, and $x,y$ to zero in the sum of the objective and the four slack pairings. This uses $\mathrm d(\det A)=\operatorname{tr}(\operatorname{adj}A\,\mathrm dA)$ and the same identity for the other slacks. The two restored entries of $U$ set the remaining coefficients of $P$ to zero, since those require the corresponding entries of the top block of $U$ to equal $H$. Writing $U_{PP},U_{QQ}$ for the two diagonal blocks in original order, these identities are
$$
 U_{PP}+V=\Phi^*(W),\quad U_{QQ}+V=\Phi^*(Y),\quad
 \operatorname{tr}(UD^{\mathsf T}D+VG)=1/4,\quad
 \operatorname{tr}(WG_e+YG_o)=1/2.
$$
The affine sum is therefore constant on the full variable space. At the root it equals the root objective because the slack pairings all vanish. At every feasible point it is at least the objective, by positivity of all dual matrices. Thus the root objective is the global maximum. The interpolation construction realizes its origin-oriented profile, and reciprocity gives the claimed actual profile.

**A rational instrument close to the optimum.** Take
$$
 P=\frac{\operatorname{diag}(48185936,0)}{10^8},\quad
 Q=\frac1{10^8}\begin{pmatrix}35575956&29235108\\29235108&40620320\end{pmatrix},
 \qquad x=\frac{325852010}{10^9},\quad y=\frac{254495465}{10^9}.
$$
The first slack has a zero second row and column. Deleting it leaves a positive-definite matrix, and the other three slacks are positive definite, as verified by their leading principal minors. The objective is $41742147/200000000$. The interpolation construction followed by reciprocity gives success $(41742147/200000000)b^2$ on actual inputs.

#### Stability of the optimal tail profile {#ou-native-joint-tail-optimal-profile-stability}

The exact dual also controls finite occurrences. Let $q_3^*(z)$ be the supremum of the joint success probability at three accepted pairs. Then
$$
 \tau_\infty b^2\ \le\ q_3^*(z)\ \le\ \tau_\infty(b^2+10a^2).
$$
At the formal tail the maximizing probability profile is unique, and the finite-ordinate optimum differs from its value by at most $10\tau_\infty/(1+z^2)$.

Work first in the origin orientation. For any realized profile $v^{\mathsf T}Mv$, reorder the prefix as above and average the instrument with its sign transform and complex conjugate. This preserves the two diagonal entries of $M$. Rotate each pair of sign-related Kraus maps into even and odd maps, retaining both. For the $XZX$ path, denote the sums of squared multiplier coefficients by $x$ for the even maps with multiplier $\alpha L$ and $\tilde x$ for the odd maps with multiplier $\beta zL$. For $XZZ$ use $y,\tilde y$. Thus $M_{00}=x/4+y/2$ and $M_{11}=\tilde x/4+\tilde y/2$. Discarding the odd maps produces the four slack matrices from the reduced problem. The full instrument bounds each of those slacks below by the effect of its odd maps on the same input subspace.

For the $XZX$ even input order $(000,010,101,111)$, the two odd output rows of the unscaled $\beta$ map are $(0,0,1/2,1/2)$ and $(0,-1,1/2,1/2)$. In particular their squared norm on the second input coordinate is one. The lifted dual matrix $U$ dominates $\sigma$ times the projection onto that coordinate, where $\sigma=H_{11}-H_{01}^2/(U_*)_{00}$. The first slack therefore contributes at least $\sigma\tilde x$ to the dual gap. For the $XZZ$ even input span, the two odd output coefficient rows on the three compressed coordinates are $(0,2,0)$ and $(0,1,-1)$. The matrix $W$ vanishes on the last coordinate, so the trace of its product with this unscaled effect is $5W_{11}$. The third slack contributes at least $5W_{11}\tilde y$. Both row calculations follow by matching coefficients of $zLF$ in the same polynomial bases as in the reduced SDP.

The rational box tests in the exact proof give $(U_*)_{00}<104/1000$ and $H_{11}(U_*)_{00}-H_{01}^2>28/10000$, hence $4\sigma>1/10$. The box also gives $\ell_3>1/5$ and $E_{00}>1/4$, so $10W_{11}=10\ell_3 E_{00}>1/2$. Since the other dual slack pairings are nonnegative, every profile satisfies
$$
 M_{00}+\tfrac1{10}M_{11}\ \le\ \tau_\infty .
$$
In particular, $M_{00}=\tau_\infty$ forces $M_{11}=0$. Positivity of $M$ forces its off-diagonal entries to be zero. The exact instrument already realizes this diagonal profile, so the maximizing profile at the origin is unique. Reciprocity gives the corresponding tail assertion.

For the quantitative bound, put $J=\operatorname{diag}(1,1/10)$. The positive matrix $J^{1/2}MJ^{1/2}$ has trace at most $\tau_\infty$, so its largest eigenvalue is at most that number. Testing on $J^{-1/2}v$ gives $q_3^*(z)\le\tau_\infty(a^2+10b^2)$ in the origin orientation. Conjugating by reciprocity gives the displayed bound in the tail orientation. Its lower side comes from the exact attaining tail instrument.

The same dual inequality gives an exact finite-occurrence result. In the tail orientation it reads $M_{11}+M_{00}/10\le\tau_\infty$. At the two signed occurrences with a fixed $|z|$, the equal-weight mean of their success probabilities is $a^2M_{00}+b^2M_{11}$, since their off-diagonal contributions cancel. If $z^2>10$, this is bounded above by
$$
 \tau_\infty b^2-(b^2/10-a^2)M_{00}\ \le\ \tau_\infty b^2 .
$$
The smaller of the two success probabilities is bounded by their mean. The exact tail instrument attains the displayed upper bound on both signs. It is therefore simultaneously optimal for the equal-weight mean over the two signs and the worse-sign probability at every actual $|z|$, since the certified support has $|z|>28$. At equality $M_{00}=0$, hence $M_{11}=\tau_\infty$ and $M_{01}=0$. The same profile maximizes the arithmetic-law average for any sign-symmetric occurrence law on this support, giving optimum $\tau_\infty\mathbb E[b^2]$.
For the worst-occurrence objective over the whole signed support, let $\gamma_1$ be the first positive ordinate. The minimum of $b^2=z^2/(1+z^2)$ is attained at $|z|=2\gamma_1$, so the exact minimax success is $\tau_\infty\,4\gamma_1^2/(1+4\gamma_1^2)$.

### Reachable field and explicit expected prices

Every finite-dimensional pure output family attainable with positive success at every occurrence from these two selectable sources, or by almost-sure finite-stopping recovery, is a rational projective function of $z$. Indeed finite product sectors are generated by polynomial vectors in $z$ up to nonzero scalar normalizations, and every fixed success Kraus map gives a polynomial vector. All their wedge components vanish at the infinite promised set, even across finite stopping horizons, yielding one primitive representative as above. Conversely first obtain fresh restored $v$ copies by independent retries of the proved original-ray module. For any primitive degree-$d$ representative in $z$, the symmetric Dicke coefficient map from $d$ such carriers, scaled to a contraction, gives exact positive success. The ratio $\|P(z)\|^2/(1+z^2)^d$ is bounded below by a positive constant on the real projective line, including infinity by its nonzero leading coefficient. Repetitions have uniformly finite mean. This proves the complete reachable pure field $\mathbb C(z)$.

In an $X$-first cycle abort on its bad flag, otherwise request $Z$. The mean pair count per cycle is $1+s$, and its success probability is $1/2$ for the original target and $1/4$ for the doubled target. Independent repetition at the same occurrence therefore costs $3+h$ or $6+2h$ accepted pairs in conditional expectation. These are achieved stopping counts. Multiplying by $4c+8\lambda$ gives the raw-input and producer-slot price. Every counted request uses the accepted-pair interface, whose own equality-test retries may use an unbounded number of raw inputs. For the joint target the cap-three protocol, with both early aborts, costs $1+s+1/2$ pairs per cycle, success $1/16$, hence mean $32+8h$. Alternatively restoring five original pure carriers in conditional expectation and using the known-circle joint first/second harmonic procedure gives an achieved mean $15+5h$ pairs. [Joint harmonic resource theorem](appendix-g-finite-trigram-channel-moments.md#ou-hopf-circle-joint-harmonics)

### Expected counts when good blocks are retained {#ou-native-complementary-retained-good-count}

A single policy recovers two copies of the original ray in exactly three accepted pairs in conditional expectation at every actual occurrence. Three is the optimal worst-occurrence mean for either one or two original copies. For the doubled ray a single policy has mean six at every occurrence. Preserving the failure state gives a uniform mean at most $299/50$ over the actual occurrences.

First collect one good $X$ block and then one good $Z$ block. Keep the $X$ block through the bad $Z$ flags. Independence at the retained occurrence gives the collection cost
$$
B(h)=\frac1s+\frac1t=\frac6{(1+h)(2-h)}.
$$
In the mixed all-good coordinates $w=(a^2,b^2,ua^2,ub^2)$, apply the map
$$
T=\begin{pmatrix}
1&0&0&0\\
0&0&1/2&1/2\\
0&0&1/2&1/2\\
0&1&0&0
\end{pmatrix}.
$$
Its effect $T^\dagger T$ is the orthogonal projection onto the span of the first two input coordinates and the sum of the last two. Since $u/2=ab$, one has $Tw=v\otimes v$. The physical unnormalized two-pair good-sector vector is $w/\sqrt2$, so the success probability conditional on having collected both blocks is $1/(2st)$. For the doubled ray use the preceding filter $L_D/\sqrt2$, whose conditional probability is $1/(4st)$. Restart after filter failure. Renewal gives respective means $2(s+t)=3$ and $4(s+t)=6$. All waiting times have finite mean and each completed collection has positive success probability. Discard one output copy for the single-ray task.

Any finite success branch for either target, including the two-copy ray, must contain a good flag of both types. If there is no good $Z$ flag, all sector density operators retain the reciprocal alias. If there is no good $X$ flag, they retain the sign alias. Each target changes as a projective ray under each alias at generic $z$. For each finite branch, purity and clearing denominators extend the collinearity identities on actual occurrences to polynomial identities. The corresponding alias then forces zero probability on that branch. Thus at almost-sure successful stopping the good counts $M_X,M_Z$ are each at least one. With total requested counts $N_X,N_Z$, conditional independence gives $\mathbb E M_X=s\mathbb E N_X$ and $\mathbb E M_Z=t\mathbb E N_Z$ by summing the good-flag probability at each reached request. Hence the conditional count is at least $B(h)$. Along the unbounded actual ordinate sequence $h\to0$ and $B(h)\to3$, so every such policy has worst-occurrence mean at least three. The uniform construction attains it.

The pointwise lower bound can also charge the need for an extra good block. For analysis pre-draw independent streams of flags for the two source types. With any fixed streams, abort before using a second good block of either type. The exact success operation uses at most one normalized good block of each type, and every bad block is fixed. Every finite flag prefix has positive probability throughout the promised support. Its successful restrictions remain exact by their polynomial identities. With the two normalized good inputs provided in advance, the truncated operations constitute one trace-nonincreasing map, using a finite horizon followed by monotone exhaustion if necessary. The cap-two proof bounds its success by $q=1/(2st)$ for one original copy and $q=1/(4st)$ for the doubled ray. The same first bound holds for two originals by discarding one, and is attained by $T$. Averaging over the streams now gives $\Pr(M_X=M_Z=1)\le q$. Thus $\mathbb E[(M_X-1)+(M_Z-1)]\ge1-q$. Each extra good block costs at least $1/\max(s,t)$ in the expected-count identity. Consequently
$$
\mathbb E(N_X+N_Z)\ \ge\ B(h)+\frac{1-q}{\max(s,t)}.
$$
In particular, the optimal worst-occurrence mean for the doubled ray is at least $7/2$, the limit of this lower bound as $h\to0$. These units count accepted pairs. The corresponding raw-input and producer-slot component is the count times the conditional producer price $4c+8\lambda$.

#### A doubled-ray protocol that uses the failure state

Write $d=a^2-b^2$, so $d^2=1-h$ and $d<0$ on the actual support. Decode a good $Z$ block by a Hadamard to $(1,d)/\sqrt{2-h}$. After the first good $X$ and $Z$ blocks, the unnormalized input in their tensor basis is $(1,d,u,ud)$. Select the second and third coordinates to output $\sqrt\alpha(d,u)$, with $\alpha=1/4$. Keep the complementary Kraus state given by the filter $F=\operatorname{diag}(1,\sqrt{1-\alpha},\sqrt{1-\alpha},1)$. On failure collect another good $Z$ block.

For the expanded input use the tensor product of the $X$ basis and the normalized Dicke basis of the two $Z$ blocks. The unnormalized vector is $(1,\sqrt2d,d^2,u,\sqrt2ud,ud^2)$. On it the following maps output $(d,u)$ and $d(d,u)$, respectively:
$$
A_0=\begin{pmatrix}0&1/\sqrt2&0&0&0&0\\0&0&0&1&0&0\end{pmatrix},
\qquad
A_1=\begin{pmatrix}0&0&1&0&0&0\\0&0&0&0&1/\sqrt2&0\end{pmatrix}.
$$
The early success effect padded by the extra $Z$ input compresses to $\alpha(A_0^\dagger A_0+A_1^\dagger A_1)$. Add the late success effect $y(A_0-A_1)^\dagger(A_0-A_1)$, with $y=21/40$. The sum has two zero directions and two blocks with the same spectrum, one with diagonal $(x/2,x)$ and the other with the diagonal reversed, both with off-diagonal $-y/\sqrt2$ and $x=\alpha+y=31/40$. The identity $(1-x)(1-x/2)-y^2/2=0$ gives eigenvalues $1$ and $13/80$ for each block. The sum is therefore bounded by the identity. On the image of the expanded input space under $F\otimes I$, the map sending $(F\otimes I)\xi$ to $\sqrt y(A_0-A_1)\xi$ is well defined because $F$ is invertible. The effect bound makes it contractive. Extend it by zero on the orthogonal complement and complete it to a filter. If that filter fails, start the independent six-pair recovery.

Put $N_2=(1+h)(2-h)$ and $N_3=(1+h)(2-h)^2$. The early success probability after collecting the first two good inputs is $q_2=\alpha/N_2$. The total success probability by the third good input, conditional on the first two, is $q_3=q_2+y(1-d)^2/N_3$. Including the fallback, the mean count is
$$
C_{\rm mem}=B(h)+\frac{1-q_2}{t}+6(1-q_3).
$$
As actual $h\to0$, the probabilities tend to $1/8$ and $13/20$, so the cost tends to $239/40$. The exact difference $N_3(C_{\rm mem}-6)$ equals
$$
\frac{31}5+\frac{13}{20}h-2h^2-\frac{63}{10}\sqrt{1-h}.
$$
Since $\sqrt{1-h}\ge 1-h/2-h^2/2$ on $[0,1]$, this is bounded above by $-1/10+(19/5)h+(23/20)h^2$. The upper bound is increasing on $[0,1/40]$ and ends at $-137/32000$. The new count is therefore strictly below six for $0<h\le1/40$. The unrestricted doubled-ray optimum remains open.

The certified positive-ordinate enclosure places the first positive zero above $14$. Conjugation supplies the same lower bound on the magnitude of negative ordinates, and the original occurrence law has no zero ordinate. Thus at every actual occurrence $h=4z^2/(1+z^2)^2<1/196$. The polynomial upper bound at $h=1/196$ equals $-61913/768320<-2/25$, and $N_3=4-3h^2+h^3\le4$. The same failure-state strategy therefore has worst-occurrence mean at most $299/50$ accepted pairs. [Certified first positive ordinate](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

#### Expected cost of the joint ray using four restored carriers {#ou-native-joint-four-carrier-cost}

On the full signed occurrence support, one fixed policy restores $[v\otimes D(v)]$ with conditional mean $8/b^2$ accepted pairs, uniformly below $785/98$. In each trial use the retained-good batch twice to obtain four exact copies of $v$ in conditional mean six accepted pairs. The input coordinates in the normalized degree-four Dicke basis are $(1,2z,\sqrt6z^2,2z^3,z^4)^{\mathsf T}/L^2$, with $L=1+z^2$. Apply the success map $K=(\sqrt3/2)W$, extended by zero on the nonsymmetric subspace, where
$$
W=\begin{pmatrix}
0&1/2&0&-1/2&0\\
0&0&2/\sqrt6&0&0\\
0&0&1/\sqrt6&0&-1\\
0&0&0&1&0
\end{pmatrix}.
$$
Multiplication sends the undivided input coordinate vector to $zF(z)$, where $F(z)/L^{3/2}=v\otimes D(v)$. The output of $K$ thus has amplitude factor $(\sqrt3/2)b$ and success probability $3b^2/4$. To certify contractivity, $I_4-KK^\dagger$ has blocks on output coordinates $(1,4)$ and $(2,3)$, respectively
$$
\begin{pmatrix}5/8&3/8\\3/8&1/4\end{pmatrix},
\qquad
\begin{pmatrix}1/2&-1/4\\-1/4&1/8\end{pmatrix}.
$$
Both have positive diagonal and determinants $1/64$ and zero. Thus $K$ is a contraction and admits a complementary failure map. Discard all trial outputs on failure and start a fresh trial. Since the occurrence stays fixed and $b^2>0$, the probability of reaching trial $j+1$ is $(1-3b^2/4)^j$, and the conditional mean cost of each reached trial is six. Summing gives
$$
\mathbb E_z(N_X+N_Z)=\frac{8}{b^2}=8(1+z^{-2}).
$$
The certified inequality $|z|>28$ gives $8/b^2<785/98$. The original-law mean is $8+8\mathbb E[z^{-2}]$. Charging the producer gives the corresponding conditional raw-input and slot price $(4c+8\lambda)8/b^2$.

For a converse, any finite successful branch requires both kinds of good input and at least three good inputs in total, by the cap-two joint theorem. Arbitrarily many bad flags supply fixed states and removable scalar weights. Let $p_3(z)$ be the optimal success probability at a cap of three **normalized good blocks**, with the same permitted classical address choices. The prefix-effect feasible set above still applies. For a mixed string with $m$ letters $X$, its contribution becomes $v^{\mathsf T}H_\sigma v/D_m(h)$, where $D_m(h)=(1+h)^m(1-h/2)^{3-m}$. This follows by dividing the accepted-pair expression by $s^mt^{3-m}$. The optimum $p_3$ is continuous on the real projective line, including infinity. The denominators are strictly positive there and the objective is jointly continuous on the compact feasible set and the parameter line.

At the formal tail $z=\infty$, the good $X,Z$ states are $|0\rangle,|1\rangle$. For each of the formal comparison inputs $z=1,-1$, their overlaps with the corresponding tail states are both $1/\sqrt2$. Pad an aborting instrument to three good queries and keep orthogonal copies of its address and measurement records in a purification. At each query the overlap between the corresponding pure inputs is multiplied by $1/\sqrt2$ for either address, since the record subspaces are orthogonal and both address overlaps have that value. All intervening fixed isometries preserve this overlap. The final success states on each comparison input are orthogonal to the tail success state, since the doubled ray is along $|1\rangle$ at both comparison inputs and along $|0\rangle$ at the tail. Exactness extends to these inputs by the polynomial identity. Hence Cauchy–Schwarz on the failure components gives
$$
 (1-p)(1-p_+)\ge1/8,\qquad (1-p)(1-p_-)\ge1/8 ,
$$
where $p,p_+,p_-$ are the success probabilities of the same instrument at the tail and the two comparison inputs. At $z=\pm1$, $D_1=1/2$ and $D_2=2$. The vectors $v(1),v(-1)$ form an orthonormal basis, so
$$
 p_++p_-=\sum_\sigma\frac{\operatorname{tr}H_\sigma}{D_{m(\sigma)}(1)}
 \ge \frac12\sum_\sigma(H_\sigma)_{11}=\frac p2 ,
$$
using coefficient indices $0,1$. Adding gives $(1-p)(2-p_+-p_-)\ge1/4$, which implies $(1-p)(2-p/2)\ge1/4$, so $p_3(\infty)\le(5-\sqrt{11})/2$.

For any exact almost-sure stopping policy let $M_X,M_Z$ be its good counts. Predraw the two flag streams for analysis. For fixed streams and a finite request horizon, abort before using a fourth good block. The resulting operation uses at most three normalized good blocks and simulates the bad blocks with fixed states. Each finite successful branch stays exact by the polynomial identities after removing nonzero scalar weights. Its probability, aggregated over the branches allowed by the fixed streams, is bounded by $p_3(z)$. Exhausting the finite horizons and averaging over streams proves $\Pr(M_X+M_Z=3)\le p_3(z)$. Thus $\mathbb E_z(M_X+M_Z)\ge4-p_3(z)$. Since each good count is at least one, the conditional counting identities now give
$$
 \mathbb E_z(N_X+N_Z)\ge
 \frac1s+\frac1t+\frac{2-p_3(z)}{\max(s,t)} .
$$
Along unbounded actual ordinates $s\to1/2$, $t\to1$ and $p_3(z)\to p_3(\infty)$. Every policy therefore has worst-occurrence mean at least $(5+\sqrt{11})/2$. Together with the four-carrier construction, this bounds the optimal worst-occurrence mean among exact almost-sure stopping policies with classical adaptive addresses between $(5+\sqrt{11})/2$ and $785/98$.

#### Sharper bounds from weighted good-block counts {#ou-native-joint-weighted-stopping}

The optimal worst-occurrence mean among exact almost-sure stopping policies with classical adaptive addresses lies between $(131+5\sqrt{17})/32$ and $31/4$ accepted pairs. The upper bound uses the rational instrument from the tail section while waiting for good blocks. The lower bound distinguishes the first two attainable weights of a successful stopping path.

For the upper bound, use the rational $P,Q,x,y$ above and the reciprocal instrument. Request $X$ until a good flag, then request $Z$ until a good flag, keeping the first block. Measure the two good blocks to select the third address and wait for a good flag at that address while keeping the prefix state. Apply the corresponding terminal filter. Restart only on its failure. All good-block waiting times have their ordinary geometric means at the retained occurrence. For $e=a^2$, $J=1+h$, and $P=\operatorname{diag}(a_0,0)$, put $Q=\left(\begin{smallmatrix}p&q\\q&r\end{smallmatrix}\right)$. The third address is $X$ with probability
$$
 \rho=\frac{a_0(1-e)^2+h[p(1-e)^2+2qe(1-e)+re^2]}{Jt}.
$$
This is the effect $\operatorname{diag}(P,Q)$ on the normalized good product with coordinates $(1,u)/\sqrt J$ and $(1-e,e)/\sqrt t$. The total success probability conditional on this good-block procedure is
$$
 q_{\rm good}=(1-e)\left[\frac{x}{J^2t}+\frac{y}{Jt^2}\right].
$$
Indeed the two accepted-pair branch probabilities were $xb^2/4$ and $yb^2/2$, and waiting for good blocks divides them by $s^2t$ and $st^2$, respectively. Each cycle has mean cost $2/J+2/t+\rho(2/J-1/t)$. Because $q_{\rm good}>0$, independent cycles terminate almost surely and their total mean is the ratio of this cost to $q_{\rm good}$.

Using $h=4e(1-e)$ and the displayed rational coefficients, the ratio is $32 f(e)/D_0(e)$, where
$$
\begin{aligned}
 D_0(e)&=(1-e)[116069495+73255568e(1-e)],\\
 f(e)&=28011621+53777779e-232925800e^2+202990251e^3\\
 &\quad+312330637e^4-503732368e^5+164547880e^6 .
\end{aligned}
$$
The numerator of the bound $31/4$ is $31D_0-128f$, which expands as
$$
12666857-8210787449e+25272657184e^2-23711829520e^3
-39978321536e^4+64477743104e^5-21062128640e^6.
$$
On the actual support $0<e<1/785$. Dropping the positive nonconstant terms, using $e\le1/785$ in the negative linear term and $e^k\le1/785^2$ for each remaining negative term gives a lower bound $1275413527664/616225>0$. This proves the uniform estimate. The conditional producer price is the resulting count times $4c+8\lambda$.

For the lower bound, let $J_g=2M_X+M_Z$. The cap-two obstruction gives $J_g\ge4$ on every exact successful path. Fix the two predrawn flag streams and a finite original request horizon. Simulate the exact operation, aborting before consuming a good block that would make $J_g>5$. Bad blocks are supplied as fixed rays. Also abort any unfinished branch before a fifth good query. Five good blocks of total weight at most five would all be $Z$, and a branch without a good $X$ block has zero exact success. The resulting operation uses at most four normalized good blocks. Its finite branches remain exact on the actual support and thus also at the polynomial comparison points of the good-block argument above.

At the formal tail let $r_4$ and $p_5$ be its probabilities of success with $J_g=4$ and $J_g\le5$, respectively. Weight four requires exactly one good $X$ and two good $Z$ blocks. They can be supplied in advance and used on demand, so this success operation is a contraction on the fixed good $XZZ$ input. The fixed-allocation bound divided by $st^2$ gives at the tail
$$
 r_4\le a_*=\frac4{7+\sqrt{17}}.
$$
The coefficient Gram for weight-four success gives probability $v^{\mathsf T}Hv/D_1(h)$ on the normalized good product. At the tail this is $H_{11}=r_4$. At the two comparison points $z=1,-1$, the vectors $v$ form an orthonormal basis and $D_1=1/2$. Hence the equal-weight average success probability at those points, including all successes through weight five, is at least $\operatorname{tr}H\ge r_4$.

Pad all paths to four good queries. The final purified overlap with either comparison point is $1/4$ by the equal-address overlap calculation. Success outputs are orthogonal between the tail and either point. Average the two failure Gram matrices and use the comparison mean bound to obtain
$$
 \begin{pmatrix}1-p_5&1/4\\1/4&1-r_4\end{pmatrix}\succeq0 .
$$
In particular $p_5+r_4\le 1+r_4-1/[16(1-r_4)]$. The right side is increasing for $0\le r_4\le a_*<3/4$, so this sum is at most $\eta=(61-5\sqrt{17})/32$.

The normalized good states converge in trace distance to their respective tail states. Their distances are $\sqrt{h/(1+h)}$ and $1/\sqrt{1+z^4}$. Let $\epsilon_z$ be the larger distance. Replacing one of four supplied good blocks at a time bounds the change of either event probability by $4\epsilon_z$, uniformly over classical address decisions and retained memory. Thus the actual sum of the two event probabilities is bounded by $\eta+8\epsilon_z$, independently of fixed flag streams and the finite horizon. Exhaust the horizons monotonically and average over the actual flag law. Since $J_g\ge6-\mathbf1_{\{J_g=4\}}-\mathbf1_{\{J_g\le5\}}$ at success, we obtain $\mathbb E_z J_g\ge6-\eta-8\epsilon_z$. The weighting identities give $\mathbb E_z(N_X+N_Z)\ge\mathbb E_z J_g/(1+h)$. Along actual unbounded ordinates $h,\epsilon_z\to0$, yielding the stated lower bound.

### Minimal arcs and terminal information

On a fixed oriented imaginary axis $I$, a ray $[A:B]$ represents $[A+BI]$ and its same-circle heap double is $[A^2-B^2:2AB]$. For the invariant ray $[1:u]$ this gives $[1-u^2:2u]$, a degree-two target, while the joint retained first/double target has degree three. The normalized kernel of the doubled ray with $1$ is $(1-u^2)^2/(1+u^2)^2=(2/(1+u^2)-1)^2$. For the original ray $[1:z]$ the same identity gives $(1-z^2)^2/(1+z^2)^2=1-u^2$. At the formal specialization $z=1$, first and double overlaps with $1$ are $1/2$ and $0$, respectively. This is a circle identity at an algebraic parameter outside the actual zero support. The heap equality concerns an oriented same-circle continuation.

Use the upper circular meridian of the minimal arc body with causal coordinate $T$, transverse coordinate $W$ and slope $m\in[0,1]$:

$$
(T-\tfrac12)^2+(W+\tfrac12)^2=\tfrac12,\qquad
T=\frac{1-m}{1+m^2},\quad W=\frac{m(1-m)}{1+m^2}.
$$

The explicit labelled-point amplitude encoding $[1:T:W]=[1+m^2:1-m:m(1-m)]$ is available from the invariant source whenever $m$ is rational in $u$ and takes values on this arc. Conversely when $T\ne0$ the ratio $W/T$ recovers $m$, so this pure amplitude encoding forces $m$ to be rational in the source field. For example $m=(1+u)/2$ lies strictly between zero and one throughout the actual support. Its primitive vector is $(u^2+2u+5,2-2u,1-u^2)$, of degree two, so its exact minimum positive-success cap is two extracted carriers or two $X$ pairs. The squared Frobenius norm of its symmetric coefficient map is $36$, so scaling the map by $1/6$ gives a legitimate contraction and two-pair success $\|P_{\mathrm{arc}}(u)\|^2/144>0$. [Rational Cayley meridian](https://github.com/the-omega-institute/trureturing-books/blob/6dc954bad953333ee9e535d79dfe9dc8ed5da71a/books/quantum-geometry/en/ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)

The X alias and the meridian reflection $m\mapsto(1-m)/(1+m)$ have distinct fixed-point structures over $\mathbb Q$. No nonconstant rational map $f\in\mathbb Q(z)$ intertwines $f(1/z)=(1-f(z))/(1+f(z))$. Evaluating the projective rational map at the fixed point $z=1$ would give a rational projective fixed point of the meridian reflection. Its finite fixed points are $-1\pm\sqrt2$, and infinity is sent to $-1$. Over $\mathbb R$ the calibrated rational map $f(z)=z/(z+\sqrt2)$ does intertwine the involutions. The reachable field above uses complex coefficients and already permits such fixed calibrations.

Finally suppose two physical histories have the same retained terminal tuple of endpoint, physical length, registered signed spin transport and accumulated overlap clock. If every supplied native source and terminal decoder depends only on that tuple, the actual occurrence and the selected address, every parameter-independent source-only protocol has the same output, stopping and success laws on both histories. At each request their density operators agree, and applying a common instrument gives identical output records and conditional memory states. Induction over requests and finite-horizon exhaustion for almost-sure stopping prove the assertion. It applies to the complementary source field and any recovered first or doubled ray. The existing actual short one-join and two-join routes with equal terminal tuple have a separating Qian continuation, address $30030$, which is exactly right after the two-join route and has nonzero incoming-outgoing cosine after the one-join route. Thus exact recovery of the complete original phase field does not decide that differing continuation bit under the stipulated terminal-source contract. The incoming tangent line, or the admission mask for a fixed finite addressed alphabet, provides the relevant additional state as proved in the native continuation theorem. [Equal terminal tuple](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-all-clock-equivalence) · [Native continuation equivalence](appendix-g-native-relative-rotation.md#ou-native-qian-continuation-equivalence)

### Sharp meridian preparation with an incoming-tangent tag {#ou-native-meridian-incoming-tangent-tag}

Use the upper-meridian amplitude ray with $m=(1+u)/2$ from the preceding section, and write $P_{\rm arc}(u)=(u^2+2u+5,2-2u,1-u^2)$ and $S(u)=\|P_{\rm arc}(u)\|^2$. With a cap of two accepted pairs, the optimal exact success probability is

$$
q_{\rm arc}(u)=\frac{S(u)}{4\Lambda},\qquad
\Lambda=\lambda_{\max}
\begin{pmatrix}28&8&4\\8&6&2\\4&2&2\end{pmatrix}.
$$

This optimum is simultaneous in the actual occurrence and permits adaptive classical selection of either native source. Two extracted invariant carriers have corresponding optimum $S(u)/[\Lambda(1+u^2)^2]$.

To see why complementary access adds no success at this cap, put $D=1+z^2$. The primitive representative in $z$ is $Q=D^2P_{\rm arc}(2z/D)=A(D^2,2zD,4z^2)^{\mathsf T}$ with constant matrix $A$ whose columns are the three coefficients of $P_{\rm arc}$. Its determinant is $16$. The three arguments of $A$ have no common complex zero, and $Q$ has degree four. In a mixed all-good sector every successful polynomial output has degree at most four, so its multiplier of $Q$ is constant. Its third coordinate $(1-z^2)^2$ violates the mixed input span condition $c_2=c_0+c_4$. Thus every mixed all-good success restriction vanishes. A sector with one good block has input degree at most two after removing its scalar weight, and cannot supply the target. The two-$Z$ source has the sign alias, whereas $P_{\rm arc}(u)$ and $P_{\rm arc}(-u)$ describe different rays for actual $u\ne0$: their equal nonzero third coordinates fix the proportionality and their second coordinates differ. Therefore all success at cap two lies in the two-$X$ all-good sector, also under classical adaptive address selection by the same padded CP-map argument as above.

In the normalized Dicke basis the target coefficient map is

$$
B=
\begin{pmatrix}
5&\sqrt2&1\\
2&-\sqrt2&0\\
1&0&-1
\end{pmatrix}.
$$

Each successful Kraus restriction is a constant multiple of $B$. Since $BB^\dagger$ is the displayed matrix, the sum of the squared constants is at most $1/\Lambda$. The filter $B/\sqrt\Lambda$ attains the bound. Its eigenvalue $\Lambda$ is the largest root of $\lambda^3-36\lambda^2+152\lambda-128=0$, lying in $(31,32)$. This improves the Frobenius-norm construction by the factor $36/\Lambda$.

Now take the two fixed terminal-matched physical histories from the preceding section, indexed by their distinct Qian admission bits $j=0,1$. In addition to the common occurrence sources, supply one known normalized pure tag $\tau_j$ encoding the history, with $\kappa=\langle\tau_0,\tau_1\rangle$. The tag is independent of the occurrence conditional on the history. Require a heralded joint output $[P_{\rm arc}(u)]\otimes[j]$. The complete success region at cap two is $q_j(u)=q_{\rm arc}(u)r_j$, with constants $0\le r_j\le1$ satisfying

$$
(1-r_0)(1-r_1)\ge|\kappa|^2 .
$$

For each fixed tag, the same sector converse applies. In the two-$X$ all-good sector each success restriction $K_\ell$ sends $V_2(u)\otimes\tau_j$ to $c_{\ell j}P_{\rm arc}(u)\otimes|j\rangle$ with constant $c_{\ell j}$ and $V_2(u)=(1,\sqrt2\,u,u^2)^{\mathsf T}$. These inputs span the Dicke space in their first factor. For independent tags this forces $K_\ell=B\otimes D_\ell$ on the tag span, where $D_\ell\tau_j=c_{\ell j}|j\rangle$. Stack the $D_\ell$ into a map $E$ with an orthogonal Kraus register. Trace nonincrease is precisely $\Lambda E^\dagger E\le I$. With $r_j=\Lambda\|E\tau_j\|^2$, the input tag Gram matrix minus the success Gram matrix has diagonal $1-r_j$ and unchanged off-diagonal $\kappa$. Its positivity gives the inequality. For dependent tags linearity already forces zero success, as does the inequality. Conversely whenever the inequality holds, the map $\tau_j\mapsto\sqrt{r_j}|j\rangle$ is a contraction on their span. Apply it together with $B/\sqrt\Lambda$ to realize both rates. The best common rate is $q_{\rm arc}(u)(1-|\kappa|)$, attained when both $r_j$ equal $1-|\kappa|$.

An exact supplied classical admission bit has orthogonal tags and leaves the arc success rate $q_{\rm arc}$ attainable. Identical tags give zero joint success. If the tag is a single normalized incoming-tangent ket in the common registered frame, the overlap for the calibrated short-route witness tends to $4/5$. In the orthonormal frame of the geometric construction the two directions tend to $(C_*h-Ak)/\sqrt{A^2+C_*^2}$ and $(Ah-C_*k)/\sqrt{A^2+C_*^2}$ with $A=2/3$, $C_*=1/3$, so the limiting absolute overlap is $2AC_* /(A^2+C_*^2)$. The best common joint success then tends to $q_{\rm arc}(u)/5$ at a fixed occurrence. This is the heralded conversion for the two specified history tags. The source of the tag is part of the experiment. [Actual matched trajectories](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-all-clock-equivalence) · [Qian continued right-join test](appendix-g-native-relative-rotation.md#ou-native-qian-physical-right-guard)

#### Separating a supplied history tag from phase recovery {#ou-native-tag-gram-resource-profile}

The incoming-tangent comparison admits a general reduction. Fix a finite accepted-pair cap and a pure target ray $[\psi_z]$ with optimal exact success probability $q_*(z)$ in the common source model. Take finitely many physical histories that supply the same selected source state at each occurrence and address. All accessible history dependence is in the supplied tag. On history $j$ supply a fixed known normalized pure tag $\tau_j$, independent of the occurrence conditional on $j$. Require heralded output $[\psi_z]\otimes[j]$, with distinguishable output labels. Let $\Gamma_{jk}=\langle\tau_j,\tau_k\rangle$. At any designated actual $z$ with $q_*(z)>0$, the exact region of admissible success probabilities $p_j$ is
$$
 p_j=q_*(z)\,r_j,\qquad r_j\ge0,\qquad
 \Gamma-\operatorname{diag}(r_j)\succeq0 .
$$
Here the optimization at $z$ is over instruments whose successful outputs are exact at every actual occurrence. If $q_*(z)$ is only a supremum, the displayed region is the closure. When $q_*(z)=0$, every joint success probability is zero.

For necessity, hold the occurrence fixed and run the same instrument with a virtual tag $\sum_j c_j\tau_j$ normalized to unit length. This tag is a fixed input preparable without the physical history, since its coefficients and tag vectors are known. For any occurrence the success transformation is linear at the level of Kraus operators from the tag to output and memory. Indeed each native supply depends on the common retained tuple, occurrence and chosen address. Between successive supplies the fixed consumer instruments act linearly on the tag, and summing histories gives a completely positive success operation. The exact success outputs for $\tau_j$ and $\tau_k$ have orthogonal label factors for $j\ne k$. Thus the probability on the virtual tag is $\sum_j |c_j|^2p_j/(c^\dagger\Gamma c)$ and its phase output remains $[\psi_z]$ after discarding the label. This is a valid phase-only instrument at the same cap. Its probability at $z$ is at most $q_*(z)$. If the virtual tag is zero, linearity and orthogonality instead give $\sum_j|c_j|^2p_j=0$. The inequality for every $c$ proves the stated matrix condition.

For the supplied tags alone, the contraction below is the orthogonal-output case of the pure-state transformation criterion of Chefles, Jozsa and Winter. [Theorem 3](https://arxiv.org/abs/quant-ph/0307227)

For sufficiency, the matrix inequality means that the map $\tau_j\mapsto\sqrt{r_j}|j\rangle$ is a well-defined contraction on the tag span. Apply it independently of a phase-only instrument attaining $q_*(z)$ and herald joint success when both succeed. If only a supremum is available, take a sequence of phase-only instruments approaching it. When a single phase-only instrument is optimal for all occurrences, this construction realizes every fixed admissible normalized rate vector simultaneously.

The best common success probability is $q_*(z)\lambda_{\min}(\Gamma)$. For the two matched Qian histories the eigenvalue is $1-|\langle\tau_0,\tau_1\rangle|$, giving the earlier short-route factor $1/5$ in the geometric limit. The reduction applies also to the joint original and doubled phase ray. In particular an algebraic three-pair phase instrument can be used with the same Qian tag at both reflected occurrences, and the sharp worst-sign success probability is its sharp phase-only value times the least tag Gram eigenvalue. To prove the upper bound, average the virtual-tag success probabilities at the two signs and use the phase-only optimum of that mean. The worse-sign probability is at most the mean. The independent construction attains the bound on both signs. Thus the optimum of $\min_{j,\sigma=\pm1}p_j(\sigma z)$ equals $\tau_\infty b^2\lambda_{\min}(\Gamma)$ for the joint ray at cap three. [Finite two-sign optimum](#ou-native-joint-tail-optimal-profile-stability)

More generally the same Gram region describes attainable history-specific averages when $q_*$ is replaced by the optimal phase-only average for a prescribed occurrence law. Use the same virtual tag at every occurrence and integrate its success probability before applying the phase-only bound. It also describes simultaneous lower guarantees over the actual support if $q_*$ is the optimal phase-only minimum. For guarantees $p_j(z)\ge p_j$ at all occurrences, every virtual-tag protocol guarantees at least $\sum_j|c_j|^2p_j/(c^\dagger\Gamma c)$ on the whole support. Independent tag and phase instruments realize each feasible vector of lower guarantees whenever the phase-only optimum is attained. With a nonattained supremum the same region gives the closure for each aggregate objective.

#### Reading one addressed guard on all incoming tangent lines {#ou-native-tag-universal-right-guard}

The two-history calculation uses a finite tag promise. Consider instead all unit incoming tangents $T$ at one fixed terminal point, in a common registered real orthonormal frame. The same candidate gate has a known unit departure direction $V$. Supply $k\ge1$ copies of the real tangent ket, and require a correct heralded right-join bit. The full tangent promise holds at every actual occurrence for one instrument. All phase-only supplies are independent of $T$ conditional on the occurrence and the chosen address, with the same accepted-pair cap defining $q_*(z)$. Set $d(T)=|\langle V,T\rangle|^2$. At every finite $k$, the optimal joint probability for outputting the phase target and rejecting the right join is
$$
 q_*(z)\,[1-(1-d(T))^k]\qquad\text{when }d(T)>0.
$$
On tangents with $d(T)=0$, every exact joint instrument has zero probability of heralding admission.

To see this, regard the successful maps on the tag input as linear maps on $\operatorname{Sym}^k(\mathbb C^3)$. Exact admission maps annihilate all $T^{\otimes k}$ with $d(T)>0$. Those real powers span the symmetric space. Indeed a linear functional vanishing on them gives a homogeneous polynomial that vanishes on a nonempty real open cone, hence is identically zero. Thus every admission map vanishes on the whole possible tag input. Exact rejection maps annihilate the powers with $T\perp V$, which span $\operatorname{Sym}^k(V^\perp)$. Let $\Pi$ project onto the orthogonal complement of this subspace in the symmetric space. Therefore each rejection map acts only on $\Pi T^{\otimes k}$. Its squared norm is $1-(1-d(T))^k$, because projection of $T^{\otimes k}$ onto $\operatorname{Sym}^k(V^\perp)$ gives $(\operatorname{proj}_{V^\perp}T)^{\otimes k}$.

The normalized vector $\Pi T^{\otimes k}$, when nonzero, can serve as a fixed virtual input in a phase-only optimization at the designated occurrence. The output is still exact at every occurrence because the real tangent powers span the possible tag space, and the common phase line is preserved under their linear combinations. This gives the claimed upper bound at the same phase cap. Independently projecting the real tag onto $\Pi$ and running an optimal phase instrument realizes the bound, or approaches it when the phase optimum is a supremum. The zero admission result also holds for almost-sure finite stopping with an unbounded supply of tangent copies. For the event of admission by a finite request horizon, pad with unused copies to that horizon. The resulting aggregate CP map has the same polynomial annihilation. Exhausting the horizons gives zero admission probability.

The [finite-address extension](appendix-g-native-tangent-admission-mask.md#ou-native-tangent-mask-permanent) gives the sharp copy threshold for the full mask.

## Exact binary survival and finite coherent advantages {#ou-native-bell-binary-survival}

In the full common-history pair put $h=u^2$ and $f_n=(1-h)^n$ for $n\ge1$. The Bell outcomes $\Phi_+,\Psi_+,\Phi_-$ have probabilities $1/2,h/2,(1-h)/2$ respectively. Retry on $\Phi_+$, count $\Psi_+$ as leakage and $\Phi_-$ as nonleakage. Each decisive result is a Bernoulli($h$) trial at conditional mean count two. Stop at the first leakage returning zero, or after $n$ nonleakages returning one. This exact binary score has

$$
\mathbb E_uY=f_n,\qquad \mathbb E_uT=2\sum_{j=0}^{n-1}(1-h)^j=\frac{2(1-f_n)}h .
$$

Its conditional mean count is optimal among all exact $[0,1]$-valued almost-surely stopped scores, allowing joint and adaptive quantum operations. The limiting pair support at $u=0$ is $\operatorname{span}\{\Phi_+,\Phi_-\}$ and actual leakage outside it is $h/2$. Apply the [support-leakage bound](appendix-g-conditional-li-history.md#ou-positive-score-support-leakage) to $1-Y\ge0$, whose conditional mean tends to zero. Then $1-f_n\le\Pr(1-Y>0)\le(h/2)\mathbb E_uT$. This gives the matching lower cost pointwise.

Mismatch-only access cannot attain this count at any actual occurrence. A positive value of $1-Y$ has zero probability on finite all-zero histories, by the same zero-limit condition, so $0\le1-Y\le\mathbf1_{\{M\ge1\}}\le M$, where $M$ counts observed mismatch bits. The mean of $M$ is $r\mathbb E_uT$, $r=h/2$. Equality requires $1-Y=\mathbf1_{\{M\ge1\}}=M$ almost surely. All finite histories have positive probability at every actual $r$, so the same equality constraints hold there. They require stopping on the first mismatch, with score zero there and score one at any earlier cap. Along the all-zero history the cap $K$ depends on private randomness alone and may initially be infinite. Exactness gives $\mathbb E(1-r)^K=(1-2r)^n$ at all actual $r$. As actual $r$ decreases to zero, monotone convergence gives first $\Pr(K<\infty)=1$ and then, by dividing the failure probability by $r$, $\mathbb EK=2n$. Convexity now gives $\mathbb E(1-r)^K\ge(1-r)^{2n}>(1-2r)^n$ for $0<r<1/2$, a contradiction. This proves strict nonattainment for each mismatch protocol. The question of a uniform gap between infima remains open.

Neither interface permits an exact $[0,1]$ score for $f_n$ with any fixed finite cap $N$. For full pairs the mean of such a score is $\operatorname{Tr}(E\Omega_u^{\otimes N})$ with $0\le E\le I$. Its polynomial in $u$ agrees with $(1-u^2)^n$ at infinitely many actual $u$, hence everywhere. At $u=0$ the value one forces $E$ to be identity on the limiting support tensor power. At $u=1$ the input is the $N$-fold pure vector $((\Phi_++\Psi_+)/\sqrt2)^{\otimes N}$ with squared projection $2^{-N}$ onto that support. Its score expectation is at least $2^{-N}$, contradicting $f_n(1)=0$. Mismatch access is a measurement of the full pair, so the same impossibility applies. Unbounded numerical scores allow finite caps, for example score $2^n$ if all $n$ outcomes are $\Phi_-$ and zero otherwise.

For the exact binary protocol, $C=2K_n(h)$ and $V=U_n(h)(1-U_n(h))$. The survival asymptotic above gives its attained leading product $A^2\log^2 n/(4\pi)$ per accepted pair, equal to the earlier signed mismatch benchmark. The native equality-test producer charges $4c+8\lambda$ in expected price per accepted pair. Its attained price–variance coefficient is $(c+2\lambda)A^2/\pi$, twice that of the direct native Z-erased benchmark on the same target. The optimum over signed scores and over all producer architectures remains a separate question.

The full-pair information is strictly stronger in some finite even tasks. For one pair and target $1-u^2$, let $\eta=\mathbb E_pu^2\in(0,1)$ be supplied as a calibration value. The least literal variance is $2\eta(1-\eta)$. Indeed a POVM first-moment operator $M$ has second-moment operator at least $M^2$, and measuring $M$ attains this lower bound. On the occupied Bell basis $(\Phi_+,\Psi_+,\Phi_-)$, the affine constraints from the exact polynomial mean are $M_{00}+M_{--}=2$, $\operatorname{Re}M_{01}=0$, and $M_{11}-M_{--}=-2$. The signed original-law mean state has diagonal $(1/2,\eta/2,(1-\eta)/2)$. Off-diagonal entries only add nonnegative weighted squares. With $M_{--}=a$ the other diagonal entries are $2-a,a-2$, so the second moment is $(1+\eta)(2-a)^2/2+(1-\eta)a^2/2$. Minimize at $a=1+\eta$ and subtract $(1-\eta)^2$. A single mismatch bit instead forces conditional scores $+1,-1$ by exactness on infinitely many $r$, with variance at least $2\eta-\eta^2$. The full pair saves exactly $\eta^2$ at the same count.

There is also a coherent two-pair advantage for discriminating magnitudes when an unknown fair sign is held common across the two calls. Let

$$
Q_h=\tfrac12(\Omega_{\sqrt h}^{\otimes2}+\Omega_{-\sqrt h}^{\otimes2}),\qquad
D(\rho,\sigma)=\tfrac12\|\rho-\sigma\|_1.
$$

Against the limiting reference $Q_0$, the full source has

$$
D(Q_h,Q_0)=\frac h8(\sqrt{4+h^2}+8-3h),
$$

whereas two mismatch bits have distance $h-h^2/4$. To compute the full trace norm, separate the orthogonal good/bad flag sectors. In the two-good sector, common-sign averaging leaves the even block difference $\frac14\begin{pmatrix}0&h\\h&h^2\end{pmatrix}$ of trace norm $h\sqrt{4+h^2}/4$ and odd block $h/4$ times the two-by-two all-ones matrix of norm $h/2$. Each one-good block has diagonal difference $(-h/4,h(1-h)/4)$, giving total norm $h(2-h)/2$ across the two such blocks. The two-bad block has norm $h(2-h)/4$. Summing and dividing by two proves the formula. Mismatch distance is its probability of any mismatch, since the reference produces an all-zero string. Their difference $h(\sqrt{4+h^2}-h)/8$ is strictly positive for $h>0$. By continuity it persists when $Q_0$ is replaced by $Q_{h'}$ for sufficiently small positive actual $h'$ at a fixed actual $h>0$. The equal-prior optimal success probability is $(1+D)/2$ by the positive spectral projector of the trace-zero difference. Independently redrawing the hidden sign on every call removes the even-sector off-diagonal term and changes the joint experiment.
