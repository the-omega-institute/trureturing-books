# C.13 The Canonical Sentence for the First Red Line and Its Rational Certificates {#sec-ou-appc-red-line-one-rational}

The first red line of [@prob-ou-ch15-three-unclosed-red-lines] asks for a purely arithmetic sentence, as strong as the classical Riemann hypothesis, stated and proved in a library with `axioms = []`. [Section 15.5.4](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-arbitrary-prime-rank-rational-bound) gives a rational divisor-sum bound valid for every prime rank, and [Appendix C.1](appendix-c.md#sec-ou-appc-robin-explicit-precision) gives a predetermined success index for the Robin judge. This section adds three things: a canonical sentence that mentions only natural numbers and is interderivable with the Riemann hypothesis on the classical stack; a smaller constant for the arbitrary-rank bound, together with a primorial ruler that contains no constant at all; and, for bounded prime rank, a Robin-type sentence free of real numbers with its finite certificate. All three are hand derivations (`ARGUED`) with exact recomputation, and none has yet entered the zero-axiom library.

## C.13.1 A canonical sentence in natural numbers only {#ou-red-line-one-canonical-sentence}

For a positive integer $m$, let $b(m)$ be the number of binary digits of $m$, let $\lfloor\sqrt m\rfloor$ be the integer square root, and put

$$
E(m)=m+\lfloor\sqrt m\rfloor\,b(m)^2 .
$$

The canonical sentence says that $R_\psi(m)$ holds for every positive integer $m$, where

$$
R_\psi(m):\qquad (2E)!\cdot\operatorname{lcm}(1,2,\dots,m)\ \le\ \sum_{j=0}^{2E}E^j\,\frac{(2E)!}{j!},\qquad E=E(m).
$$

Both sides are natural numbers, so $R_\psi(m)$ is decided by finitely many integer operations. The sentence contains no $e$, no $\gamma$, no logarithm, and no precision index.

**Hand derivation (`ARGUED`).** Write $\psi(m)=\log\operatorname{lcm}(1,\dots,m)$. After division by $(2E)!$, the right-hand side of $R_\psi(m)$ is the sum of the first $2E+1$ terms of the power series of $e^E$, which is less than $e^E$. Hence $R_\psi(m)$ implies

$$
\psi(m)<m+\lfloor\sqrt m\rfloor\,b(m)^2 .
$$

*From the canonical sentence to the Riemann hypothesis, without the critical-line theorem.* Suppose $\zeta$ has a zero $\rho$ with $1/2<\operatorname{Re}\rho<1$, and take $\sigma=(1/2+\operatorname{Re}\rho)/2$. [`psi_two_sided_power_excursions_of_off_line_zero`](lean:D5/S3/Weil/Mertens/PsiPowerExcursions.psi_two_sided_power_excursions_of_off_line_zero) supplies arbitrarily large real $u$ with $\psi(u)-u>u^\sigma$. Put $m=\lfloor u\rfloor$; then $\psi(m)=\psi(u)$, so $\psi(m)-m>u^\sigma$. On the other hand $\lfloor\sqrt m\rfloor\,b(m)^2\le\sqrt u\,(\log_2u+1)^2$, and since $\sigma>1/2$ this is smaller than $u^\sigma$ once $u$ is large, contradicting the inequality above. The right half of the critical strip therefore contains no zero, and [`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh) turns that into the Riemann hypothesis. A one-sided upper bound on $\psi$ is enough here because the frozen theorem produces arbitrarily large witnesses for excursions in both directions.

*From the Riemann hypothesis to the canonical sentence.* The [frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies the hypothesis of [`abs_psi_sub_self_le_seven_eighths_of_five_thousand_le`](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le), which gives $\lvert\psi(x)-x\rvert\le\tfrac78\sqrt x\log^2x$ for real $x\ge5000$. For $m\ge5000$ we have $\lfloor\sqrt m\rfloor\ge(1-5000^{-1/2})\sqrt m$ and $b(m)>\log_2m$, so

$$
\lfloor\sqrt m\rfloor\,b(m)^2\ \ge\ \frac{1-5000^{-1/2}}{(\log2)^2}\,\sqrt m\log^2m\ >\ 2\sqrt m\log^2m\ >\ \tfrac78\sqrt m\log^2m+\log2 ,
$$

that is, $2\operatorname{lcm}(1,\dots,m)\le e^{E}$. Moreover, for every integer $E\ge1$,

$$
\sum_{j>2E}\frac{E^j}{j!}\ \le\ \frac1{2E+1}\sum_{j\ge0}j\,\frac{E^j}{j!}=\frac{E}{2E+1}\,e^E<\frac{e^E}2 ,
$$

so $\sum_{j\le2E}E^j/j!>e^E/2\ge\operatorname{lcm}(1,\dots,m)$, which is $R_\psi(m)$. The remaining range $1\le m<5000$ is a finite integer check. The term $j=E$ of the right-hand sum is $E^E(2E)!/E!$, and induction with $(1+1/E)^E\ge2$ gives $E!\cdot2^{E-1}\le E^E$, so $\operatorname{lcm}(1,\dots,m)\le2^{E(m)-1}$ already implies $R_\psi(m)$. This integer inequality was verified for each $1\le m\le6000$; for $1\le m\le200$ the original form was also evaluated term by term, and it holds in every case.

On the classical stack the critical-line theorem is frozen, so the canonical sentence is a theorem, and the second paragraph above is its proof. The first paragraph shows that nothing is lost: a proof of the sentence in the zero-axiom library, carried back to the classical stack, yields the Riemann hypothesis again. The sentence does not involve the sharp constant $e^\gamma$ of Robin's inequality; the pointwise Robin statement remains the task of the [judge of Appendix C.1](appendix-c.md#sec-ou-appc-robin-explicit-precision). Nor does it involve Dirichlet $L$-functions.

## C.13.2 The arbitrary-rank divisor-sum bound with a smaller constant {#ou-arbitrary-rank-sharper-constant}

Keep the notation of [Section 15.5.4](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-arbitrary-prime-rank-rational-bound): $c(x)$ is the binary depth, $B=c(n)$, $L=c(B)$, and $h_i=\sum_{d=2^i}^{2^{i+1}-1}1/d$.

**Hand derivation (`ARGUED`).** For every integer $j\ge1$ and every integer $n\ge16$,

$$
\frac{\sigma_1(n)}{n}<\bigl(A_jL+D_j\bigr)\frac{L}{L-1},\qquad
A_j=2h_j\bigl(1+2^{-j}\bigr),\qquad
D_j=2h_j\Bigl(\frac92+\frac{3}{2^{j+3}}\Bigr)+3h_j+2\sum_{i<j}(h_i-h_j).
$$

Both $A_j$ and $D_j$ are rational. For $j=2$ they are $A_2=319/168$ and $D_2=22143/2240$. For $j=5$ we have $A_5<1.446$ and $D_5<9.474$, and therefore, for every $n\ge16$,

$$
\frac{\sigma_1(n)}{n}<\frac32L+22 .
$$

The bound $6L^2/(L-1)$ of the main text is weaker than this from $L=3$ on.

The proof has five steps. Take $q=2^j$ and $x=B\ge4$, let $S$ be the set of all primes not exceeding $x$, and write $P_S=\prod_{p\in S}p/(p-1)$. The main text already shows that the prime factors larger than $B$ contribute less than $L/(L-1)$ to the Euler product, so $\sigma_1(n)/n<P_S\cdot L/(L-1)$ and it suffices to prove $P_S<A_jL+D_j$.

*Weights.* For a prime $p$, let $m_p$ be the least integer $m$ with $p^q\le2^{m}$, and put $w(p)=m_p/q$. Then $2^{m_p-1}<p^q\le2^{m_p}$ and $w(p)\le c(p)+1$.

*Averaging.* Use the truncated geometric variables $J_p$ of the main text, truncated at $qM$ for a positive integer $M$ to be chosen, and the integer weight $V=\sum_{p\in S}m_pJ_p$. For $0\le t<qM$ the event $V\le t$ has weight exactly $T(t)/P_S$, where $T(t)$ is the sum of $\prod_pp^{-a_p}$ over the exponent vectors with $\sum_pm_pa_p\le t$. From $\sum_{t<qM}1_{V>t}=\min(V,qM)$ and $\mathbb EJ_p\le1/(p-1)$ we get

$$
P_S\,(M-\mu)\ \le\ \frac1q\sum_{t=0}^{qM-1}T(t),\qquad \mu=\sum_{p\in S}\frac{w(p)}{p-1}.
$$

*Harmonic comparison.* Distinct exponent vectors with $\sum_pm_pa_p\le t$ give distinct integers $d=\prod_pp^{a_p}$, and $d^q\le2^t$, so $d<2^{\lfloor t/q\rfloor+1}$ and $T(t)\le\sum_{i\le\lfloor t/q\rfloor}h_i$. Since $h_{i+1}\le h_i$, every $i\ge0$ satisfies $\sum_{i'\le i}h_{i'}\le(i+1)h_j+g_j$ with $g_j=\sum_{i<j}(h_i-h_j)$. Substituting and summing over $t$:

$$
P_S\,(M-\mu)\ \le\ h_j\,\frac{M(M+1)}2+g_jM .
$$

*A rational upper bound for $\mu$.* Let $v_p$ be the exponent of $p$ in $x!$. The following four items are integer or finite rational facts.

1. $u<2^{c(u)+1}$, and $\sum_{u\le x}(c(u)+1)=(L+1)x-2^{L+1}+L+2\le Lx+L+1$, so $x!<2^{Lx+L+1}$. With $2^{m_p-1}<p^q$ this gives $\sum_p(m_p-1)v_p<q(Lx+L+1)$.
2. Let $\Omega(u)$ count the prime factors of $u$ with multiplicity. Then $2^{\Omega(u)}\le u$, so $\sum_pv_p=\sum_{u\le x}\Omega(u)\le\sum_{u\le x}c(u)\le(L-1)x+L+1$.
3. The product of the primes not exceeding $x$ is less than $4^x$ (by induction from $\binom{2m+1}{m}<4^m$), and there are at most $(x+1)/2$ such primes, so $\sum_{p\le x}m_p<2qx+(x+1)/2$.
4. $\sum_p(c(p)+1)/(p(p-1))<7/4$. The exact sum over the $172$ primes $p<2^{10}$ is less than $1.713$; the rest is summed over binary blocks with $\sum_{d=2^i}^{2^{i+1}-1}1/(d(d-1))=1/(2^i-1)-1/(2^{i+1}-1)$ and is at most $11/1023+2/1024<0.013$.

From $v_p\ge\lfloor x/p\rfloor>x/p-1$ we get $x\sum_pw(p)/p<\sum_pw(p)v_p+\sum_pw(p)$. Insert the first three items, divide by $x$, and use $(L+1)/x\le3/4$ and $x\ge4$:

$$
\sum_{p\le x}\frac{w(p)}p<\Bigl(1+\frac1q\Bigr)L+\frac{11}4+\frac3{8q}.
$$

Then $w(p)/(p-1)=w(p)/p+w(p)/(p(p-1))$, $w(p)\le c(p)+1$ and item 4 give

$$
\mu<\bar\mu:=\Bigl(1+\frac1q\Bigr)L+\frac92+\frac3{8q}.
$$

*Choice of $M$.* With $M=2\lceil\bar\mu\rceil$ we have $M-\mu>M/2$, and the harmonic comparison yields $P_S<h_j(M+1)+2g_j<2h_j\bar\mu+3h_j+2g_j=A_jL+D_j$.

$A_j$ decreases strictly in $j$. Classical analysis gives $h_j\to\log2$, so the infimum of this family of multiplicative constants is $2\log2\approx1.3863$, attained by no $j$. In the other direction, [`gronwall_envelopes`](lean:D5/S3/Weil/GronwallLowerEnvelope.gronwall_envelopes) shows that for every $\varepsilon>0$ there are arbitrarily large $n$ with $\sigma_1(n)\ge(1-\varepsilon)e^\gamma n\log\log n$, while $\log\log n\ge L\log2+\log\log2$. Any bound $\sigma_1(n)/n\le aL+b$ valid for all $n$ must therefore have $a\ge e^\gamma\log2\approx1.2345$. The infimum of the averaging method and this lower bound still differ by the factor $2/e^\gamma\approx1.123$.

## C.13.3 The primorial ruler {#ou-primorial-ruler}

The bound of the previous subsection holds uniformly in $n$, at the price of a large additive constant. Once we know between which two consecutive primorials $n$ lies, there is a ruler with no constant at all.

**Hand derivation (`ARGUED`).** Let $p_1<p_2<\cdots$ be the primes. If $k\ge1$ and $p_1\cdots p_k\le n<p_1\cdots p_{k+1}$, then $\omega(n)\le k$ and

$$
\frac{\sigma_1(n)}n<\prod_{p\mid n}\frac{p}{p-1}\le\prod_{i\le k}\frac{p_i}{p_i-1}.
$$

If $n$ had $k+1$ distinct prime factors $q_1<\dots<q_{k+1}$, then $q_i\ge p_i$ and $n\ge p_1\cdots p_{k+1}$, a contradiction. The first inequality comes from the finite geometric sum at each prime power. For the second, the $i$-th smallest prime factor of $n$ is at least $p_i$, the quantity $p/(p-1)$ decreases in $p$, and every factor that is filled in exceeds $1$.

In an exact recomputation over $16\le n\le10^6$, the ratio of $\sigma_1(n)/n$ to this ruler is at most $0.842$, attained at $n=27720$; the ratio to the $j=2$ bound of the previous subsection is at most $0.193$, attained at $n=720720$.

## C.13.4 A rational Robin-type sentence for bounded prime rank {#ou-bounded-rank-rational-robin}

For a positive integer $K$ and a rational $0\le y<K$, put

$$
U_K(y)=\Bigl(\frac{K}{K-y}\Bigr)^{K}.
$$

It is rational, it increases in $y$, and $U_K(y)\ge e^y$ because $1-y/K\le e^{-y/K}$. For a rational $g>0$ and a positive integer $k$, let $T_k(g,K)$ be the following sentence: for every integer $n>5040$ with $\omega(n)\le k$, the number $y=\sigma_1(n)/(gn)$ satisfies

$$
y<K,\qquad U_K(y)<K,\qquad U_K\bigl(U_K(y)\bigr)\le n .
$$

The sentence uses only the four operations on natural and rational numbers and integer powers.

**Relation to Robin's inequality (classical reasoning).** If $T_k(g,K)$ holds and $g<e^\gamma$, then $e^{e^{y}}\le U_K(U_K(y))\le n$, that is, $\sigma_1(n)\le g\,n\log\log n<e^\gamma n\log\log n$. For $g=177/100$ the inequality $g<e^\gamma$ has a rational certificate. $H_N-\log(N+1)$ increases to $\gamma$, so $e^\gamma>e^{H_N}/(N+1)\ge\prod_{j\le N}E_4(1/j)/(N+1)$ with $E_4(x)=\sum_{i\le4}x^i/i!$. For $N=211$, exact rational arithmetic gives $\prod_{j\le211}E_4(1/j)>\tfrac{177}{100}\cdot212$; and $211$ is the least $N$ for which this inequality holds.

**Hand derivation (`ARGUED`): $T_{11}(177/100,1024)$ holds.** For a set $S$ of primes, every $n$ whose set of prime factors is exactly $S$ satisfies $y<Y(S)$ and $n\ge\operatorname{rad}(S)$, where

$$
Y(S)=\frac1g\prod_{p\in S}\frac{p}{p-1},\qquad \operatorname{rad}(S)=\prod_{p\in S}p .
$$

$U_K$ is increasing, so $U_K\bigl(U_K(Y(S))\bigr)\le\operatorname{rad}(S)$ is enough for all these $n$ to satisfy the sentence. Replacing a prime of $S$ by a larger prime does not increase $Y(S)$ and does increase $\operatorname{rad}(S)$, so the test is monotone: choose the primes one at a time in increasing order, and as soon as the completion by the smallest primes still available passes the test, every remaining set in that branch passes too. All sets with $\lvert S\rvert\le11$ are thereby reduced to finitely many sets that fail the test. For each of those, enumerate the integers whose set of prime factors is exactly $S$ and which satisfy $n<U_K(U_K(Y(S)))$, and decide each one.

Result of the recomputation: $701637$ sets fail the test, and $6079034$ integers $n>5040$ have to be decided one by one, all of them below $2^{60}$. Every one of them satisfies the sentence, and none falls into the undecided band of 256-bit interval arithmetic. The tightest case is $n=10080$, where $U_K(U_K(y))/n\approx0.904$. The same decision procedure reports that $n=5040$ and $n=2520$ do not satisfy the sentence, in agreement with the fact that these two numbers are exceptions to Robin's inequality. The part with $\lvert S\rvert\le8$ ($12280$ sets and $102360$ integers, all below $2^{40}$) was recomputed by a second, independent program that enumerates exponent-exchange normal forms, with the same conclusion.

The classical stack already contains [`robin_of_card_primeFactors_le_eight`](lean:D5/S3/Arith/Robin/FewDistinctPrimes.robin_of_card_primeFactors_le_eight), which gives Robin's inequality when $\omega(n)\le8$. $T_{11}$ is a strengthened statement over a larger range that avoids real numbers; its proof uses only finite geometric sums, the monotonicity of $U_K$ and a finite enumeration, and does not pass through the Riemann hypothesis. With $g=177/100$ fixed, the sentence cannot hold for every $k$, since that would contradict the Gronwall lower envelope cited above; raising $k$ requires moving $g$ closer to $e^\gamma$ at the same time.

These results split the obligation of the first red line into two layers. The proof of $T_{11}$ is finite, and writing it into the zero-axiom library needs only the basic lemmas on divisor sums, prime factorization and rational powers. The canonical sentence, by contrast, is as strong as the Riemann hypothesis: proving it under `axioms = []` amounts to a proof that avoids the axiom of choice and the real continuum, and this remains the `OPEN` item of [@prob-ou-ch15-three-unclosed-red-lines].
