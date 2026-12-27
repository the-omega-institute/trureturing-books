# C.13 The Canonical Sentence for the First Red Line and Its Rational Certificates {#sec-ou-appc-red-line-one-rational}

The first red line of [@prob-ou-ch15-three-unclosed-red-lines] asks for a purely arithmetic sentence, as strong as the classical Riemann hypothesis, stated and proved in a library with `axioms = []`. [Section 15.5.4](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-arbitrary-prime-rank-rational-bound) gives a rational divisor-sum bound valid for every prime rank, and [Appendix C.1](appendix-c.md#sec-ou-appc-robin-explicit-precision) gives a predetermined success index for the Robin judge. This section adds four things: a canonical sentence that mentions only natural numbers and is interderivable with the Riemann hypothesis on the classical stack, together with an equivalent form written in the prime product $\prod_pp/(p-1)$; its extension to all Dirichlet $L$-functions, with the explicit bound in arithmetic progressions, uniform in the modulus, that the extension needs; a smaller constant for the arbitrary-rank bound, together with a primorial ruler that contains no constant at all; and, for bounded prime rank, a Robin-type sentence free of real numbers with its finite certificate. All four are hand derivations (`ARGUED`) with exact or interval recomputation (`CERT`), and none has yet entered the zero-axiom library. The closing subsection [C.13.7](#ou-red-line-one-conditional-metatheorem) records, in addition, a conditional metatheorem: if the canonical sentence is provable in one fixed classical first-order theory, zero-axiom Lean has a closed term for it; the theory may include choice in a well-order form, and the type tower it describes may be made longer.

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

**Hand derivation (`ARGUED`).** Write $\psi(m)=\log\operatorname{lcm}(1,\dots,m)$. This is the value at integers of the Chebyshev function $\psi(x)=\sum_{n\le x}\Lambda(n)$: the exponent of a prime $p$ in $\operatorname{lcm}(1,\dots,m)$ is the largest $k$ with $p^k\le m$, so $\log\operatorname{lcm}(1,\dots,m)=\sum_{p^k\le m}\log p=\sum_{n\le m}\Lambda(n)$; the frozen theorems cited below are stated for this Chebyshev function. After division by $(2E)!$, the right-hand side of $R_\psi(m)$ is the sum of the first $2E+1$ terms of the power series of $e^E$, which is less than $e^E$. Hence $R_\psi(m)$ implies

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

so $\sum_{j\le2E}E^j/j!>e^E/2\ge\operatorname{lcm}(1,\dots,m)$, which is $R_\psi(m)$. The remaining range $1\le m<5000$ is a finite integer check. The term $j=E$ of the right-hand sum is $E^E(2E)!/E!$, and induction with $(1+1/E)^E\ge2$ gives $E!\cdot2^{E-1}\le E^E$, so $\operatorname{lcm}(1,\dots,m)\le2^{E(m)-1}$ already implies $R_\psi(m)$. This integer inequality was verified for each $1\le m\le6000$; for $1\le m\le200$ the original form was also evaluated term by term, and it holds in every case ([replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/4e301fac2c5d313836ab1f882d4c9d50b310716a/experiments/ch39-omega-research/replay/canonical-sentence-finite-check.py)).

On the classical stack the critical-line theorem is frozen, so the canonical sentence is a theorem, and the second paragraph above is its proof. The first paragraph shows that nothing is lost: a proof of the sentence in the zero-axiom library, carried back to the classical stack, yields the Riemann hypothesis again. The sentence does not involve the sharp constant $e^\gamma$ of Robin's inequality; the pointwise Robin statement remains the task of the [judge of Appendix C.1](appendix-c.md#sec-ou-appc-robin-explicit-precision).

**Euler-product form.** The canonical sentence can be rewritten in the quantity that [C.13.4](#ou-arbitrary-rank-sharper-constant) estimates; the bound that C.13.4 proves with rational arithmetic alone and the bound the red line asks for are then two right-hand sides for one quantity. The notation that follows is used only in the rest of this subsection. For a real number $y\ge1$ write $P(y)=\prod_{p\le y}\frac p{p-1}$ (the empty product is $1$), and for an integer $K\ge1$ write $P_K=P(2^K-1)$, which is the $\prod_{p<2^K}p/(p-1)$ of C.13.4. For an integer $x\ge2$ take $q=2^{b(x)}$ and put $\ell(x)=m/q$, where $m$ is the least integer with $x^q\le2^m$; then $\log_2x\le\ell(x)<\log_2x+\frac1x$ and $b(x)-1\le\ell(x)\le b(x)$. The Euler-product form is "for every integer $x\ge2$ and every integer $K$ with $2^K>x$, $R_P(x,K)$ holds", where

$$
R_P(x,K):\qquad \lfloor\sqrt x\rfloor\cdot\bigl\lvert\ell(x)\,P_K-K\,P(x)\bigr\rvert\ \le\ K\,b(x)^3 .
$$

Both sides are rational numbers, and clearing denominators turns the inequality into a comparison of natural numbers. The sentence contains no logarithm, no exponential and no factorial, and it does not contain the constant $e^\gamma$ of Mertens' product theorem: the ratio between $P(x)$ and $\log_2x$ is supplied by the same product at a second depth $K$. Write $D_P(x,K)=\lvert\ell(x)P_K-K\,P(x)\rvert/K$; then $R_P(x,K)$ says $D_P(x,K)\le b(x)^3/\lfloor\sqrt x\rfloor$, and the right-hand side does not depend on $K$. On the classical stack this sentence, too, is interderivable with the Riemann hypothesis.

**Hand derivation (`ARGUED`) with interval recomputation (`CERT`).** Both directions pass through $A(y)=\sum_{p^k\le y}\frac1{k\,p^k}$. The difference $\log P(y)-A(y)$ is the sum of the terms $\frac1{k\,p^k}$ with $p\le y<p^k$. Each prime $p>\sqrt y$ contributes at most $\frac1{2p(p-1)}$, and the sum of $\frac1{n(n-1)}$ over the integers $n>\sqrt y$ is $\frac1{\lfloor\sqrt y\rfloor}$; each prime $p\le\sqrt y$ contributes at most $\frac2{3y}$, and for $y\ge81$ there are at most $\frac{\sqrt y}2$ such primes. Hence for $y\ge81$

$$
0\ \le\ \log P(y)-A(y)\ \le\ \frac1{2\lfloor\sqrt y\rfloor}+\frac1{3\sqrt y}\ \le\ \frac1{\sqrt y}.
$$

At a prime power $n$ the jump of $A$ is $\Lambda(n)/(n\log n)$ and the jump of $\psi$ is $\Lambda(n)$. Write $\Delta_\psi(t)=\psi(t)-t$ and, for a constant $c_0$, $r(t)=A(t)-\log\log t-c_0$; the value of $c_0$ is fixed separately in each direction. Partial summation gives, for $y>y_0\ge2$,

$$
\begin{aligned}
r(y)-r(y_0)&=\Bigl[\frac{\Delta_\psi(t)}{t\log t}\Bigr]_{y_0}^{y}+\int_{y_0}^{y}\Delta_\psi(t)\,\frac{\log t+1}{t^2\log^2t}\,dt,\\
\Delta_\psi(y)-\Delta_\psi(y_0)&=\Bigl[t\log t\;r(t)\Bigr]_{y_0}^{y}-\int_{y_0}^{y}r(t)\,(\log t+1)\,dt .
\end{aligned}
$$

*From the Riemann hypothesis to the Euler-product form.* As above, the frozen critical-line theorem and the Schoenfeld-type bound give $\lvert\Delta_\psi(t)\rvert\le\frac78\sqrt t\log^2t$ for $t\ge5000$. The integrand of the first identity is then at most $\frac78(\log t+1)\,t^{-3/2}$, the integral converges, $c_0$ can be chosen so that $r(y)\to0$, and for $y\ge5000$

$$
\lvert r(y)\rvert\le\frac78\cdot\frac{\log y}{\sqrt y}+\frac78\cdot\frac{2\log y+6}{\sqrt y},\qquad
\bigl\lvert\log P(y)-\log\log y-c_0\bigr\rvert\le\epsilon(y)=\frac{21\log y+50}{8\sqrt y}.
$$

The function $\epsilon$ decreases and $\epsilon(5000)<\frac{41}{100}$. Put $a_\infty=e^{c_0}\log2$; the last bound says that for $y\ge5000$ the quotient $P(y)/(a_\infty\log_2y)$ lies between $e^{-\epsilon(y)}$ and $e^{\epsilon(y)}$. Since $P_K$ is the value of $P(y)$ as $y$ tends to $2^K$ from below, $P_K/(a_\infty K)$ lies between $e^{-\epsilon(2^K)}$ and $e^{\epsilon(2^K)}$ for $K\ge13$. A direct computation at $K=22$ gives $P_{22}/22=1.23458\ldots$, whence $\frac65<a_\infty<\frac{13}{10}$. Let $x\ge5000$ and $2^K>x$, and write $v=\log_2x$ and $\epsilon=\epsilon(x)$. Then $\epsilon(2^K)<\epsilon$ and $0\le\ell(x)-v<\frac1x$, so

$$
\Bigl\lvert\ell(x)\frac{P_K}K-P(x)\Bigr\rvert\ \le\ a_\infty\Bigl(v\,(e^{\epsilon}-e^{-\epsilon})+\frac{e^{\epsilon}}x\Bigr)\ \le\ a_\infty\Bigl(\frac{21}{10}v\,\epsilon+\frac8{5x}\Bigr),
$$

where the second step uses $\epsilon\le\frac{41}{100}$. Multiply by $\sqrt x$, insert $\epsilon$ and $a_\infty<\frac{13}{10}$, and use $\frac8{5\sqrt x}<\frac1{40}$ for $x\ge5000$: the right-hand side is at most $\frac{13}{10}\bigl(\frac{21}{80}v(21\log2\cdot v+50)+\frac1{40}\bigr)<5v^2+18v$, and $5v^2+18v<v^3<b(x)^3$ for $v>12$. So $R_P(x,K)$ holds for $x\ge5000$. There remains $2\le x<5000$. For $K\le22$ each pair is computed. For $K\ge23$ the ratio $P_K/K$ lies between $\frac{P_{22}}{22}\,e^{-\epsilon(2^{22})-\epsilon(2^{23})}$ and $\frac{P_{22}}{22}\,e^{\epsilon(2^{22})+\epsilon(2^{23})}$, that is, inside $(1.187,\,1.284)$; $D_P(x,K)=\bigl\lvert\ell(x)\frac{P_K}K-P(x)\bigr\rvert$ is a convex function of $P_K/K$, and the bound $b(x)^3/\lfloor\sqrt x\rfloor$ it is compared with does not depend on $K$, so it is enough to check the two ends of that interval. Every case holds; the ratio of $D_P(x,K)$ to $b(x)^3/\lfloor\sqrt x\rfloor$ is always below $0.116$, and it is largest at $x=3$.

*From the Euler-product form to the Riemann hypothesis.* Assume the sentence. Apply $R_P$ once at each of two depths with $2^K>x$ and $2^{K'}>x$, and use $\ell(x)\ge1$: this gives $\bigl\lvert\frac{P_K}K-\frac{P_{K'}}{K'}\bigr\rvert\le\frac{2\,b(x)^3}{\lfloor\sqrt x\rfloor}$. For an integer $n\ge2$ take $x=2^{n-1}$; then $b(x)=n$, every pair $K,K'\ge n$ qualifies, and the right-hand side is $2n^3/\lfloor2^{(n-1)/2}\rfloor$, which tends to zero with $n$. So $P_K/K$ is a Cauchy sequence; call its limit $a_\infty$. Fixing $x$ and letting $K$ grow gives $\lvert a_\infty\,\ell(x)-P(x)\rvert\le b(x)^3/\lfloor\sqrt x\rfloor$ for $x\ge2$. At $x=2^{30}$ the right-hand side is $31^3/2^{15}<1$, while $P(x)\ge2$, so $a_\infty>0$. For real $y\ge2$ take $x=\lfloor y\rfloor$; then $P(y)=P(x)$ and $\lvert\ell(x)-\log_2y\rvert\le\frac3x$, so $P(y)=a_\infty\log_2y+O(\log^3y/\sqrt y)$ and $\log P(y)=\log\log y+\log\frac{a_\infty}{\log2}+O(\log^2y/\sqrt y)$. With $c_0=\log\frac{a_\infty}{\log2}$ the bound on $\log P-A$ yields $r(y)=O(\log^2y/\sqrt y)$, and the second identity gives $\Delta_\psi(y)=O(\sqrt y\log^3y)$. If $\zeta$ had a zero $\rho$ with $1/2<\operatorname{Re}\rho<1$, take $\sigma=(1/2+\operatorname{Re}\rho)/2$; the frozen excursion theorem used above supplies arbitrarily large $u$ with $\psi(u)-u>u^\sigma$, whereas $\sqrt u\log^3u$ divided by $u^\sigma$ tends to zero, a contradiction. Hence there is no zero in the right half of the critical strip, and the same [`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh) gives the Riemann hypothesis. This direction uses neither the numerical value of $a_\infty$ nor C.13.4.

*Three levels of one quantity.* Three right-hand sides for $D_P(x,K)$ correspond to three levels of result. The first level is boundedness: $D_P(x,K)<27$ for every integer $x\ge2$ and every $K$ with $2^K>x$; it uses only the two lines of C.13.4 and the rate of convergence stated there: for $K'>K\ge7$, $\frac{P_{K'}}{K'}$ and $\frac{P_K}K$ differ in absolute value by less than $\frac{P_K}K\cdot\frac{173}{28K-173}$. Write $b=b(x)$; then $P_{b-1}\le P(x)\le P_b$, $b-1\le\ell(x)\le b$ and $K\ge b$. Let $b\ge14$. On the upper side take $b-1$ as the reference depth: $\ell(x)\frac{P_K}K-P(x)\le b\,\frac{P_K}K-P_{b-1}$ is less than $\bigl(\frac{6173}{5000}+\frac9{b-1}\bigr)\bigl(1+\frac{173\,b}{28b-201}\bigr)$. On the lower side take $b$ as the reference depth: for $K>b$, $P(x)-\ell(x)\frac{P_K}K\le P_b-(b-1)\frac{P_K}K$ is less than $\bigl(\frac{6173}{5000}+\frac9b\bigr)\bigl(1+\frac{173(b-1)}{28b-173}\bigr)$, and for $K=b$ it is at most $P_b/b$, which is still within this bound. Both bounds decrease with $b$, are below $27$ at $b=14$, and tend to $\frac{6173}{5000}\cdot\frac{201}{28}<9$ as $b\to\infty$. For $b\le13$ each pair with $K\le22$ is computed; for $K\ge23$ the two lines place $P_K/K$ between $\frac{2469}{2000}-\frac8{23}$ and $\frac{6173}{5000}+\frac9{23}$, and a check at the two ends gives $D_P<6$.

The second level is convergence to zero: $D_P(x,K)\to0$ as $x\to\infty$, uniformly in $K$. The frozen [`MediumPNT`](lean:D5/S3/Weil/PrimeNumberTheorem/MediumPNT.MediumPNT) gives a constant $c_\ast>0$ with $\Delta_\psi(t)=O\bigl(t\,e^{-c_\ast(\log t)^{1/10}}\bigr)$. Insert this into the first identity and substitute $w=\log t$: the integrand becomes $O\bigl(e^{-c_\ast w^{1/10}}(w+1)/w^2\bigr)$, and $e^{-c_\ast w^{1/10}}=O(w^{-2})$, so the integral converges, $c_0$ can be chosen so that $r(y)\to0$, and both the boundary term and the tail of the integral are $o(1/\log y)$. Thus $r(y)=o(1/\log y)$, $P(y)=a_\infty\log_2y+o(1)$ and $P_K=a_\infty K+o(1)$; with $\ell(x)\le b(x)\le K$ this gives $D_P(x,K)\to0$. Conversely, suppose that $D_P(x,K)\to0$ as $x\to\infty$, uniformly in $K$. The Cauchy argument of the previous paragraph again produces a limit $a_\infty>0$ and $P(y)=a_\infty\log_2y+o(1)$; hence $r(y)=o(1/\log y)$, and the second identity gives $\Delta_\psi(y)=o(y)$, that is, $\psi(y)\sim y$. The second level is therefore interderivable with the prime number theorem.

The third level is $R_P$ itself, which is interderivable with the Riemann hypothesis. The proof of the first level uses rational arithmetic only. The second level lies in between. It implies that for every $\varepsilon>0$ there is a $K_0$ with $\lvert K\,P_{K'}-K'\,P_K\rvert\le\varepsilon K'$ for all $K'>K\ge K_0$. For each fixed $\varepsilon$ this statement can be proved by rational arithmetic from a finite pair of coefficient tables, and every $\varepsilon$ has such a pair (end of C.13.4); but the proof that every $\varepsilon$ has a pair uses the prime number theorem with a remainder term, not rational arithmetic. The third level can also be read on the same family of tables: the Riemann hypothesis is interderivable with the statement that for every $\varepsilon>0$, every sufficiently large length $\mathcal L$ carries a pair of coefficient tables whose limiting width is at most $\mathcal L^{-1/2+\varepsilon}$ and whose sum of absolute coefficients is at most $\mathcal L^{1/2+\varepsilon}$, and it remains so when "every sufficiently large length" is weakened to "from some $X$ on, some length in every interval $[X,2X]$" (notation and proof at the end of C.13.4); the proof that the Riemann hypothesis yields these tables uses two analytic estimates for $\zeta$ (literature results, not formalized in this book), not rational arithmetic. A proof of the third level in the zero-axiom library is what the first red line asks for. [Verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/euler-product-sentence-certificate.py)

Neither form involves Dirichlet $L$-functions; those are the task of the sentence in the next subsection.

## C.13.2 The canonical sentence for Dirichlet GRH {#ou-dirichlet-grh-canonical-sentence}

$R_\psi$ speaks only about $\zeta$. Replace the least common multiple by the product of the prime powers in one residue class, and the one-sided condition by a two-sided one, and the same format covers every Dirichlet $L$-function. Take integers $q\ge1$, $m\ge1$ and $1\le a\le q$ with $\gcd(a,q)=1$, and put $F=\varphi(q)$,

$$
P=\prod_{\substack{p^k\le m\\ p^k\equiv a\pmod q}}p,\qquad
D=\lfloor\sqrt m\rfloor\,b(qm)^2,\qquad
E^{+}=m+FD,\qquad
E^{-}=\max(m-FD,\,0).
$$

The product runs over the prime powers $p^k$ ($k\ge1$) that are at most $m$ and lie in the residue class, each contributing one factor $p$, so $\log P$ is $\psi(m;q,a)=\sum_{n\le m,\ n\equiv a\ (\mathrm{mod}\ q)}\Lambda(n)$. For a natural number $n$ write $T(n)=\sum_{j=0}^{2n}n^j\,(2n)!/j!$, with the convention $0^0=1$. The sentence $S_{\mathrm{GRH}}$ reads "for every triple $(q,a,m)$, both of the following hold":

$$
\begin{aligned}
(2E^{+})!\cdot P^{F}&\ \le\ T(E^{+}),\\
(2E^{-}+1)\,T(E^{-})+2\,(E^{-})^{2E^{-}+1}&\ \le\ (2E^{-}+1)!\cdot P^{F}.
\end{aligned}
$$

All four sides are natural numbers. For $q=1$ we have $P=\operatorname{lcm}(1,\dots,m)$ and $E^{+}=E(m)$, and the first line is $R_\psi(m)$.

**Hand derivation (`ARGUED`).** *What the sentence says.* Divide the first line by $(2E^{+})!$: the right-hand side is less than $e^{E^{+}}$, so $F\psi(m;q,a)<m+FD$. Divide the second line by $(2n+1)!$ with $n=E^{-}$: the left-hand side becomes $\sum_{j\le2n}n^j/j!+2t$, where $t=n^{2n+1}/(2n+1)!$. In the power series of $e^n$, the terms with $j\ge2n+1$ have consecutive ratios at most $1/2$, so their sum is at most $2t$; the left-hand side is therefore at least $e^n$, which gives $F\psi(m;q,a)\ge E^{-}\ge m-FD$. Together,

$$
-D\ \le\ \psi(m;q,a)-\frac{m}{\varphi(q)}\ <\ D .
$$

Conversely, both lines hold as soon as

$$
\Bigl\lvert\psi(m;q,a)-\frac{m}{\varphi(q)}\Bigr\rvert\ \le\ D-\log2 .
$$

For the first line: then $P^F\le e^{E^{+}}/2$, and C.13.1 showed $\sum_{j\le2E}E^j/j!>e^E/2$ for every integer $E\ge1$. For the second: when $n=0$ it reads $1\le P^F$; when $n\ge1$ the terms $n^j/j!$ do not increase for $j\ge n$, so $t$ is at most each of the two terms before it, the three terms add up to less than $e^n$, and $t<e^n/3$. The left-hand side divided by $(2n+1)!$ is then less than $e^n+t<2e^n$, while the condition gives $P^F\ge2e^n$.

*From the sentence to Dirichlet GRH.* Let $\chi$ be a character modulo $N$, with $\delta=1$ for the principal character and $\delta=0$ otherwise. Then $\psi(x,\chi)=\sum_{n\le x}\chi(n)\Lambda(n)=\sum_a\chi(a)\,\psi(x;N,a)$, the sum running over the reduced residue classes, and $\sum_a\chi(a)=\delta\varphi(N)$. Applying the sentence at $m=\lfloor x\rfloor$ gives

$$
\lvert\psi(x,\chi)-\delta x\rvert\ \le\ \varphi(N)\bigl(\lfloor\sqrt m\rfloor\,b(Nm)^2+1\bigr)=O_N\bigl(\sqrt x\log^2x\bigr).
$$

For $\operatorname{Re}s>1$, partial summation gives $-\frac{L'}{L}(s,\chi)-\frac{\delta s}{s-1}=s\int_1^\infty\bigl(\psi(x,\chi)-\delta x\bigr)x^{-s-1}\,dx$. By the estimate above, the integral on the right converges absolutely and locally uniformly in $\operatorname{Re}s>1/2$ and is holomorphic there; $L(s,\chi)$ is meromorphic in the plane, so the identity extends to this half-plane, $L'/L$ has no pole in it apart from $s=1$ for the principal character, and $L(s,\chi)$ has no zero in it. This is the statement of [`LFunction_ne_zero_of_half_lt_re`](lean:D5/S3/Zeros/GRH.LFunction_ne_zero_of_half_lt_re). The left half of the open critical strip is then free of zeros as well: the functional equation of a primitive character sends a zero $\rho$ to the zero $1-\bar\rho$ of the same function, and an imprimitive character differs from the primitive character inducing it only by finitely many Euler factors, whose zeros all lie on $\operatorname{Re}s=0$. This gives the statement of [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re). The meromorphic continuation, the functional equation and the relation between a character and its inducing primitive character are literature results, not formalized in this book; see the chapters of Davenport's *Multiplicative Number Theory* on the functional equation of the $L$-functions and on primitive characters. Unlike C.13.1, this direction has no frozen declaration to cite: at the pinned commit the statement that an off-line zero forces an excursion of $\psi$ exists for $\zeta$ only.

*From Dirichlet GRH to the sentence.* There are two ranges. For $1\le m\le65280$ no hypothesis is needed: with $D_1=\lfloor\sqrt m\rfloor\,b(m)^2$, a check of every $m$ gives $D_1\ge m$ and $\psi(m)\le D_1$ (equality $D_1=m$ occurs at $m=1,65024,65280$, and $D_1<m$ at $m=65281$). Hence $FD\ge D_1\ge m$, so $E^{-}=0$ and the second line holds; moreover $F\psi(m;q,a)\le F\psi(m)\le FD=E^{+}-m\le E^{+}-1$, that is, $P^F\le e^{E^{+}-1}<e^{E^{+}}/2$, and the first line holds. For $m\ge65280$, the [frozen Dirichlet GRH](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re) supplies the hypothesis of C.13.3, which gives $\lvert\psi(m;q,a)-m/\varphi(q)\rvert\le\tfrac{19}{25}\sqrt m\log^2(qm)$ uniformly in $q\ge1$. On the other hand $\lfloor\sqrt m\rfloor\ge(1-65280^{-1/2})\sqrt m$ and $b(qm)>\log_2(qm)$, so

$$
D-\log2\ \ge\ \frac{1-65280^{-1/2}}{(\log2)^2}\,\sqrt m\log^2(qm)-\log2\ >\ 2.07\,\sqrt m\log^2(qm)-\log2\ >\ \tfrac{19}{25}\sqrt m\log^2(qm),
$$

and the sufficient condition is met.

On the classical stack $S_{\mathrm{GRH}}$ is therefore a theorem, resting on the frozen critical-line theorem, the hand derivation of C.13.3 and the literature inputs listed there; the converse direction shows that it is as strong as the Dirichlet part of [@thm-ou-ch03-imported-rh]. For $\zeta$, both steps have frozen declarations at the pinned commit (the Schoenfeld-type bound cited in C.13.1 and the [integrated explicit formula](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)); the explicit bound in arithmetic progressions and the excursion theorem for characters have none, so both directions stop at `ARGUED` here. `CERT` The verification program checks, in interval arithmetic, $D_1\ge m$ and $\psi(m)\le D_1$ on the finite range, and every numerical constant used in this subsection and the next. [Verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/dirichlet-grh-sentence-certificate.py)

## C.13.3 An explicit bound in arithmetic progressions from Dirichlet GRH, uniform in the modulus {#ou-explicit-grh-progression-bound}

$S_{\mathrm{GRH}}$ places no restriction on $q$, which may be far larger than $m$. The bound it needs must therefore be uniform in the modulus and come with constants that can be compared with $D$ directly.

**Hand derivation (`ARGUED`).** Suppose that the zeros of every Dirichlet $L$-function (including $\zeta$) in $0<\operatorname{Re}s<1$ lie on the critical line. Then for real $x\ge65280$, integers $q\ge1$ and $\gcd(a,q)=1$, with $X=\log x$ and $Q=\log q$,

$$
\Bigl\lvert\psi(x;q,a)-\frac{x}{\varphi(q)}\Bigr\rvert\ \le\ \sqrt x\,\bigl(c_1X^2+c_2XQ+c_3X+c_4Q+c_5\bigr)\ \le\ \tfrac{19}{25}\,\sqrt x\,\log^2(qx),
$$

where $c_1\le0.20875$, $c_2\le0.83497$, $c_3\le2.8605$, $c_4\le7.4084$ and $c_5\le28.030$. The hypothesis is supplied by [@thm-ou-ch03-imported-rh]. The derivation has five steps; $\chi$ is a primitive character modulo $k$ (for $k=1$ it is $\zeta$, and then $\delta=1$; otherwise $\delta=0$), $\rho=\tfrac12+i\gamma$ runs over its non-trivial zeros, and $\psi_\Gamma=\Gamma'/\Gamma$.

*Step 1: local zero counts.* The literature input is the partial-fraction expansion of $L'/L$ (not formalized in this book; see the chapter of the same book by Davenport on the infinite products for $\xi(s,\chi)$):

$$
\frac{L'}{L}(s,\chi)=-\frac{\delta}{s-1}-\frac12\log\frac k\pi-\frac12\psi_\Gamma(w)+B(\chi)+\sum_\rho\Bigl(\frac1{s-\rho}+\frac1\rho\Bigr),\qquad \operatorname{Re}B(\chi)=-\sum_\rho\operatorname{Re}\frac1\rho ,
$$

where $w=s/2$ for an even character, $(s+1)/2$ for an odd one, and $s/2+1$ for $\zeta$. Take real parts at $s=2+it$. The zero side is $M(t)=\sum_\rho\frac{3/2}{9/4+(t-\gamma)^2}$, a sum of positive terms. On the other side, $\lvert L'/L(s,\chi)\rvert\le\lambda_2=\sum_n\Lambda(n)n^{-2}\le0.569975$; the series of $\psi_\Gamma$ gives $\operatorname{Re}\psi_\Gamma(u+iv)\le\log\lvert u+iv\rvert+\psi_\Gamma(u)+1/u-\log u$ for $u>0$, and at $u=1,\tfrac32,2$ the constant on the right is at most $1-\gamma$; and $\lvert w\rvert\le(4+\lvert t\rvert)/2$. Hence

$$
M(t)\le\tfrac12\log\bigl(k(4+\lvert t\rvert)\bigr)+\lambda_2-\tfrac12\log\pi+\tfrac12(1-\gamma-\log2)+1 .
$$

Each zero with $\lvert\gamma-t\rvert\le\tfrac12$ contributes at least $3/5$, so there are at most $\bar n(t)=\tfrac56\log\bigl(k(4+\lvert t\rvert)\bigr)+c_n$ such zeros, with $c_n\le1.43739$.

*Step 2: the constants at $s=0$.* Let $k\ge3$. Subtracting the partial fractions at $s=0$ and at $s=2$ turns the zero terms into $-\sum_\rho2/(\rho(2-\rho))$, whose absolute value is at most $4M(0)$ because $\tfrac94+\gamma^2\le9(\tfrac14+\gamma^2)$. At $t=0$ the point $w$ is real, and the identity of Step 1 gives directly $M(0)\le\lambda_2+\tfrac12\log(k/\pi)+\tfrac12\psi_\Gamma(w)$ with $w=1$ (even) or $\tfrac32$ (odd). For an odd character the two $\psi_\Gamma$ terms differ by $1$, so $\lvert L'/L(0,\chi)\rvert\le\lambda_2+1+4M(0)\le2\log k+1.6334$. An even character has a simple zero at $s=0$, $L'/L=1/s+b_0+O(s)$, the constant terms of the two $\psi_\Gamma$ contributions agree, and $\lvert b_0\rvert\le\lambda_2+4M(0)\le2\log k$.

*Step 3: the smoothed explicit formula.* Write $\psi_1(x,\chi)=\int_0^x\psi(t,\chi)\,dt$. Adding the residues of $-\frac{L'}{L}(s,\chi)\,x^{s+1}/(s(s+1))$ (a literature result, not formalized in this book; for $\zeta$ see the explicit formula for $\psi_1$ in Ingham's *The Distribution of Prime Numbers*, and for primitive characters the [integrated explicit formula cited in Appendix A](appendix-a-native-gate-calibration-and-clocks.md#ou-smoothed-prime-power-native-scheduling)) gives, for $x>1$,

$$
\psi_1(x,\chi)=\delta\,\frac{x^2}2-\sum_\rho\frac{x^{\rho+1}}{\rho(\rho+1)}+R(x),
$$

with an absolutely convergent sum over zeros. $R$ comes from $s=0$, $s=-1$ and the trivial zeros. For an even character $s=0$ is a double pole and $R'(x)=-\log x-b_0+\sum_{r\ge1}x^{-2r}/(2r)$; for an odd character $R'(x)=-L'/L(0,\chi)+1/x+\sum_{r\ge1}x^{-2r-1}/(2r+1)$; for $\zeta$, $R'(x)=-\log2\pi+\sum_{r\ge1}x^{-2r}/(2r)$. With Step 2, all three cases satisfy $\lvert R'(x)\rvert\le\log x+2\log k+1.64$ for $x>2$.

*Step 4: differencing and sums over zeros.* Take $2<x_1<x_2$, $h=x_2-x_1$ and $T\ge2$. In the difference quotient $\Delta=(\psi_1(x_2,\chi)-\psi_1(x_1,\chi))/h-\delta(x_1+x_2)/2$, each zero contributes $\frac1{h\rho}\int_{x_1}^{x_2}t^\rho\,dt$, whose absolute value is at most $x_2^{1/2}/\lvert\rho\rvert$ and also at most $2x_2^{3/2}/(h\lvert\rho\rvert^2)$. Using the first bound for $\lvert\gamma\rvert\le T$ and the second for $\lvert\gamma\rvert>T$,

$$
\lvert\Delta\rvert\le x_2^{1/2}Z_1+\frac{2x_2^{3/2}}{h}Z_2+\log x_2+2\log k+1.64,\qquad Z_1=\sum_{\lvert\gamma\rvert\le T}\frac1{\lvert\rho\rvert},\quad Z_2=\sum_{\lvert\gamma\rvert>T}\frac1{\lvert\rho\rvert^2}.
$$

For a non-negative function $g$ we have $\sum_\rho g(\gamma)\le\int\bar n(t)\,\sup_{\lvert u-t\rvert\le1/2}g(u)\,dt$, because each zero satisfies $\lvert t-\gamma\rvert\le\tfrac12$ for a set of $t$ of length exactly $1$. Applying this to $g(u)=\mathbf 1[\lvert u\rvert\le T]/\max(\tfrac12,\lvert u\rvert)$ and to $g(u)=\mathbf 1[\lvert u\rvert>T]\,u^{-2}$, and enlarging the $k$ inside $\bar n$ to $q$, gives

$$
\begin{aligned}
Z_1&\le4\bigl(\tfrac56(Q+\log5)+c_n\bigr)+2\bigl(\tfrac56Q+c_n\bigr)\log(2T)+\tfrac56\bigl(\log^2T-\log^22\bigr)+\tfrac53I,\\
Z_2&\le\frac2U\Bigl(\tfrac56Q+c_n+\tfrac56(\log U+1)+\frac{15}{8U}\Bigr),
\end{aligned}
$$

where $U=T-1$ and $I=\int_0^9\log(1+v)\,dv/v\le3.95067$.

*Step 5: back to residue classes.* A character $\chi$ modulo $q$ is induced by a primitive character $\chi^*$ modulo some $k\mid q$; $\psi(t,\chi)$ and $\psi(t,\chi^*)$ differ only in the powers of the primes $p\mid q$, by at most $(Q/\log2)\log t$ in absolute value. Since $\psi(\cdot\,;q,a)$ is non-decreasing, its value at $x$ lies between its averages over $[x-h,x]$ and over $[x,x+h]$; expanding the averages over characters, the principal character gives $(x\mp h/2)/\varphi(q)$ and the remaining terms are controlled by $\max_\chi\lvert\Delta_\chi\rvert$. With $h=\sqrt x$, $y=x+h$ and $T=2\sqrt x+2$,

$$
\Bigl\lvert\psi(x;q,a)-\frac{x}{\varphi(q)}\Bigr\rvert\le\frac h2+y^{1/2}Z_1+\frac{2y^{3/2}}{h}Z_2+\log y+2Q+1.64+\frac{Q}{\log2}\log y .
$$

Enlarging each term on the right into a polynomial in $X$ and $Q$, uniformly for $x\ge65280$, produces $c_1,\dots,c_5$; for example $c_1=\tfrac5{24}\sqrt{1+65280^{-1/2}}$. The last inequality of the statement is equivalent to

$$
\bigl[(C-c_1)X^2-c_3X-c_5\bigr]+\bigl[(2C-c_2)X-c_4\bigr]Q+CQ^2\ \ge\ 0,\qquad C=\tfrac{19}{25}.
$$

The first bracket is an upward-opening quadratic in $X$ whose value at $X_0=\log65280$ is at least $8.01$ and whose derivative there is at least $9.36$; the second bracket increases with $X$ and is at least $0.186$ at $X_0$. All three terms are non-negative for $X\ge X_0$ and $Q\ge0$.

The numbers $\lambda_2$, $c_n$, $I$, the five coefficients and the three values at $X_0$ come from the verification program of the previous subsection, in interval arithmetic. For explicit bounds of the same kind see the [paper of Ernvall-Hytönen and Palojärvi cited in Chapter 3](ch03-s04-s06-periodic-probes-and-rotation-axes.md) (a literature result, not formalized in this book); the bound is derived afresh here because the sentence needs one that holds for every $q\ge1$ and whose constants carry their own derivation. The constant $19/25$ is far from optimal: for $1\le q\le13$ and $q=30,210,2310$, a computation at every jump in $65280\le x\le10^7$ (`NUM`) finds that the largest value of $\lvert\psi(x;q,a)-x/\varphi(q)\rvert/(\sqrt x\log^2(qx))$ is about $0.0051$, attained for $q=3$, $a=1$ as $x$ approaches $69991$ from the left.

## C.13.4 The arbitrary-rank divisor-sum bound with a smaller constant {#ou-arbitrary-rank-sharper-constant}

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

$A_j$ decreases strictly in $j$. Classical analysis gives $h_j\to\log2$, so the infimum of this family of multiplicative constants is $2\log2\approx1.3863$, attained by no $j$. The loss sits in the harmonic comparison, which replaces the $S$-smooth numbers below $2^{\lfloor t/q\rfloor+1}$ by all integers; an $S$-smooth number is a positive integer whose prime factors all lie in $S$. Subtracting some integers that are certainly not smooth brings the constant below $2\log2$.

**Hand derivation (`ARGUED`) with exact recomputation (`CERT`).** For every integer $n\ge16$,

$$
\frac{\sigma_1(n)}{n}<\frac54L+11 .
$$

For every $L$ this is stronger than $\frac32L+22$. It follows from a general inequality. Write $R=L+1$, $\lambda=h_{10}-2^{-11}$ and $\delta=\frac{145}{28}+\frac Lq$. Take an integer $r$ with $R\le r\le(3R+2)/2$, use the averaging length $M=2r$, and put

$$
I(k)=\sum_{d=1}^{M-1-k}\min(d,k),\qquad \psi(k)=\frac{I(k)}{k+1},\qquad \Xi=\sum_{k=R}^{M-2}\psi(k),
$$

$$
\gamma(d)=\alpha d-\alpha_0-\frac{\theta_2d^2+\theta_1d+\theta_0}{R},\qquad \Phi(k)=\frac1{k+1}\sum_{d=1}^{M-1-2k}\max\bigl(\gamma(d),0\bigr),\qquad \Xi'=\sum_{k=R}^{r-1}\Phi(k),
$$

where $\alpha=\lambda-h_j/q$, $\alpha_0=g_j/q$, $\theta_2=\frac12\bigl(1+\frac1q\bigr)h_j$, $\theta_1=\bigl(1+\frac1q\bigr)\bigl(\frac12h_j+g_j\bigr)+\frac{145}{28}h_j$ and $\theta_0=\frac{145}{28}g_j$. Then, for every integer $j\ge1$,

$$
P_S\,(2r-\mu)<h_j\,r(2r+1)+2g_jr-\lambda\bigl(\Xi-\psi(R)\,\delta\bigr)-\bigl(\Xi'-\Phi(R)\,\delta\bigr).
$$

The terms with $\Xi$ and with $\Xi'$ come from the first and the second layer of removal below. The proof keeps the weights, the averaging step and the upper bound for $\mu$ from above. The first six steps prove the general inequality, and the last two derive $\frac54L+11$ from it.

*A two-sided dyadic estimate.* Write $\beta_K=\sum_{p<2^{K+1}}w(p)/p$. For every integer $K\ge2$,

$$
K-\frac{11}4<\beta_K<\Bigl(1+\frac1q\Bigr)K+\frac{17}7 .
$$

Take $N=2^{K+1}-1$ and let $v_p$ be the exponent of $p$ in $N!$. Here $\sum_{u\le N}c(u)=(K-1)(N+1)+2$. The upper bound repeats the first three items of the bound for $\mu$: $N!<2^{K(N+1)+1}$, $\sum_pv_p\le(K-1)(N+1)+2$ and $\sum_{p\le N}m_p<2qN+(N+1)/2$, and then $v_p>N/p-1$ gives

$$
\beta_K<\Bigl(1+\frac1q\Bigr)K+2+\frac{K+1}N+\frac1q\Bigl(\frac{2K+3}{2N}-\frac12\Bigr).
$$

For $K=2$ the last two terms are $3/7$ and $0$; for $K\ge3$ we have $(K+1)/N\le4/15$ and the bracket is negative. The lower bound uses the facts in the opposite direction: $u\ge2^{c(u)}$ gives $N!\ge2^{(K-1)(N+1)+2}$, then $p^q\le2^{m_p}$ gives $\sum_pm_pv_p\ge q\bigl((K-1)(N+1)+2\bigr)$, and $v_p=\sum_{i\ge1}\lfloor N/p^i\rfloor<N/(p-1)$. Hence $\sum_{p\le N}w(p)/(p-1)>K-1$, and subtracting the $7/4$ of item 4 gives the lower bound.

*Removal.* Let $\tau=\lfloor t/q\rfloor$ and $k\ge R$. Every prime $p$ in the binary block $[2^k,2^{k+1})$ exceeds $x$. Take such a $p$ and an integer $1\le e<2^{\tau-k}$ whose prime factors are all below $2^k$. The product $d=pe$ is below $2^{\tau+1}$ and is not $S$-smooth. The prime $p$ is the largest prime factor of $d$ and $e=d/p$, so distinct pairs $(p,e)$ give distinct $d$ and nothing is removed twice. With $W_k=\sum_{2^k\le p<2^{k+1}}1/p$ and $E(\tau,k)$ the sum of the reciprocals of these $e$, this gives

$$
T(t)\le\sum_{i\le\tau}h_i-\sum_{k=R}^{\tau-1}W_k\,E(\tau,k) .
$$

*Two layers.* Write $n=\tau-k$. Every integer below $2^k$ has all its prime factors below $2^k$, so $E(\tau,k)\ge\sum_{i<\min(n,k)}h_i$; this is the first layer. For $n>k$, an integer below $2^n$ with a prime factor at least $2^k$ can be written as $p'e'$, where $p'$ is its largest prime factor, lying in a block $[2^{k'},2^{k'+1})$ with $k\le k'<n$, and $1\le e'<2^{n-k'}$. The reciprocals of these integers sum to at most $\sum_{k'=k}^{n-1}W_{k'}\sum_{i<n-k'}h_i$, and subtracting this from $\sum_{i<n}h_i$ gives a second lower bound for $E(\tau,k)$. The two lower bounds together are

$$
E(\tau,k)\ge\sum_{i<\min(n,k)}h_i+\max\bigl(G(n,k),0\bigr),\qquad G(n,k)=\sum_{i=k}^{n-1}h_i-\sum_{k'=k}^{n-1}W_{k'}\sum_{i<n-k'}h_i ,
$$

where for $n\le k$ both sums are empty and $G(n,k)=0$. The term $G$ is the second layer.

*A rational lower bound for $h_i$.* Write $\eta_N=\sum_{d=N+1}^{2N}1/d$. Then $\eta_{N+1}-\eta_N=1/((2N+1)(2N+2))>0$, $h_i=\eta_{2^i}+2^{-i-1}$ and $\lambda=\eta_{2^{10}}$. So $h_i>\eta_{2^i}\ge\lambda$ for $i\ge10$, and $h_i\ge h_{10}>\lambda$ for $i<10$. Moreover $1/((2u+1)(2u+2))<\frac14\bigl(\frac1u-\frac1{u+1}\bigr)$, so $\lambda-\eta_N<\frac14\bigl(\frac1N-2^{-10}\bigr)$ for $N<2^{10}$. Therefore $\eta_N>\lambda-1/(4N)$ for every $N\ge1$.

*A lower bound for the second layer.* Let $n>k\ge R$ and $d=n-k$. Since $p^q\le2^{m_p}$, every prime in the block $[2^{k'},2^{k'+1})$ has $w(p)\ge k'$, so $W_{k'}\le(\beta_{k'}-\beta_{k'-1})/k'$. The harmonic comparison gives $\sum_{i<u}h_i\le uh_j+g_j$ for every integer $u\ge1$. Put $F(k')=\bigl((n-k')h_j+g_j\bigr)/k'$, which is positive and decreases in $k'$. Sum by parts in $k'$, then use the upper bound for $\beta_{k'}$ with $k'\ge k$ and the lower bound for $\beta_{k-1}$:

$$
\sum_{k'=k}^{n-1}W_{k'}\sum_{i<n-k'}h_i\le\sum_{k'=k}^{n-1}\bigl(\beta_{k'}-\beta_{k'-1}\bigr)F(k')<\Bigl(1+\frac1q\Bigr)\sum_{k'=k}^{n-1}F(k')+\Bigl(\frac{145}{28}+\frac{k-1}q\Bigr)F(k) .
$$

Since $1/k'\le1/k$, the right-hand side is less than $(\theta_2d^2+\theta_1d+\theta_0)/k+(dh_j+g_j)/q$. With $\sum_{i=k}^{n-1}h_i>\lambda d$ and $k\ge R$ this gives

$$
G(n,k)>\gamma(n-k) .
$$

*Summation by parts.* Sum over $\tau<M$. In the first layer, $h_i>\lambda$ shows that the amount removed exceeds $\lambda\sum_{k=R}^{M-2}W_kI(k)$. In the second layer $\tau=2k+d$ with $1\le d\le M-1-2k$, and the amount removed is at least $\sum_{k=R}^{r-1}W_k\,(k+1)\,\Phi(k)$. From $w(p)\le c(p)+1$ we get $W_k\ge(\beta_k-\beta_{k-1})/(k+1)$. Comparing the two sums term by term gives $I(k)-I(k+1)=\min(M-1-k,k)-\max(0,M-2-2k)$, which is nonnegative for $k\ge R$ and $M\le3R+2$, so $\psi$ does not increase on $R\le k\le M-1$, and $\psi(M-1)=0$. With $\varepsilon_k=\beta_k-k$,

$$
\sum_{k=R}^{M-2}\psi(k)\bigl(\beta_k-\beta_{k-1}\bigr)=\Xi+\psi(M-2)\,\varepsilon_{M-2}-\psi(R)\,\varepsilon_{L}+\sum_{k=R}^{M-3}\bigl(\psi(k)-\psi(k+1)\bigr)\varepsilon_k .
$$

Use $\varepsilon_k>-11/4$ for $k\ge R$ and the upper bound $L/q+17/7$ for $\varepsilon_L$: the right-hand side exceeds $\Xi-\psi(R)\,\delta$. The function $\Phi$ is nonnegative, does not increase on $R\le k\le r$, and $\Phi(r)=0$; with $\Phi$ and $r$ in place of $\psi$ and $M-1$, the same identity gives $\sum_{k=R}^{r-1}\Phi(k)(\beta_k-\beta_{k-1})\ge\Xi'-\Phi(R)\,\delta$. Combined with the averaging step and the harmonic comparison, this is the general inequality.

*The main term.* Insert $I(k)=k\bigl(M-\frac{3k+1}2\bigr)+\frac12(2k+1-M)_+(2k-M)_+$, where $t_+=\max(t,0)$, and sum:

$$
\Xi=\frac{(2r-R-1)(2r-3R+10)}4-(r-1)(r+3)+(2r+1)\Bigl(r\,\eta_r-\frac12-\sum_{u=R+1}^{r}\frac1u\Bigr),\qquad \psi(R)=\frac{R(4r-3R-1)}{2(R+1)} .
$$

From $\eta_r>\lambda-1/(4r)$ and $\sum_{u=R+1}^{r}1/u\le(r-R)/(R+1)$,

$$
\Xi>2\lambda r^2-2rR+\frac34R^2+(1+\lambda)r-\frac74R-\frac14-\frac{(2r+1)(r-R)}{R+1} .
$$

For $\Xi'$, write $m=r-R$ and $Q(D)=\sum_{d=1}^{D}\gamma(d)$. Both $(k+1)\Phi(k)$ and $1/(k+1)$ are non-increasing in $k$. Two sequences $u_k$, $v_k$ that are monotone in the same direction satisfy $m\sum u_kv_k\ge\sum u_k\sum v_k$, as the expansion of $\sum_{k,k'}(u_k-u_{k'})(v_k-v_{k'})\ge0$ shows; and $\sum_{k=R}^{r-1}1/(k+1)\ge m^2/\sum_{k=R}^{r-1}(k+1)=2m/(R+r+1)$. Since $\max(\gamma,0)\ge\gamma$,

$$
\Xi'\ge\frac{2}{R+r+1}\sum_{i=0}^{m-1}Q(2i+1)=\frac{2}{R+r+1}\Bigl[\Bigl(\alpha-\frac{\theta_1}R\Bigr)\frac{m(m+1)(4m-1)}6-\frac{\theta_2}R\cdot\frac{m(m+1)(4m^2-1)}6-\Bigl(\alpha_0+\frac{\theta_0}R\Bigr)m^2\Bigr].
$$

*Choice of $r$.* Take $j=9$ and $r=\lceil3R/2\rceil$, so that $2m-1\le R$. The function $\gamma$ is concave in $d$; since $\alpha>\alpha_0$ and $\alpha>\theta_2$, both $R\,\gamma(1)$ and $\gamma(R)$ increase with $R$, and both are positive at $R=16$. Hence for $R\ge16$ the function $\gamma$ is positive on $1\le d\le R$, and $\Phi(R)=Q(2m-1)/(R+1)$. The `CERT` program checks three things in exact rational arithmetic. First, for $R\ge16$, with $\Xi$ and $\Xi'$ replaced by the lower bounds above, the right-hand side of the general inequality is at most $\bigl(\frac54L+9\bigr)(2r-\bar\mu)$: after multiplication by $R(R+1)(R+r+1)$ the difference of the two sides is a polynomial of degree five on each parity class of $R$, and the program checks that its value and its differences of every order at the starting point are nonnegative. So $P_S<\frac54L+9$ for $L\ge15$, and after multiplication by $L/(L-1)$ this is at most $\frac54L+11$. Second, for $2\le L\le14$ it computes $\prod_{p<2^{L+1}}p/(p-1)$ directly, and the product times $L/(L-1)$ is less than $\frac54L+11$. Third, for $L=3,4,5$ with $S$ the set of all primes below $2^{L+1}$, every intermediate inequality from $P_S(M-\mu)$ to the right-hand side of the general inequality holds; the two-sided dyadic estimate holds for $q=512$ and $2\le K\le17$; and for $q=512$ and $16\le k<n\le20$, the value of $G(n,k)$ computed from the primes below $2^{20}$ exceeds the value of $\gamma(n-k)$ with $R$ replaced by $k$, which is the form of the second-layer lower bound before $k\ge R$ is used. [Verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/large-prime-removal-certificate.py)

The second layer cannot be dropped. With the first layer alone and $r/R$ close to a fixed value $\kappa$, the right-hand side divided by $2r-\bar\mu$ has the leading coefficient, as a function of $L$,

$$
a_j(\kappa)=\frac{2(h_j-\lambda^2)\kappa^2+2\lambda\kappa-\frac34\lambda+\frac{\lambda}{q}\bigl(2\kappa-\frac32\bigr)}{2\kappa-1-\frac1q}.
$$


The same argument gives the lower bound $h_i-2^{-i-1}$ for every $i$, and it can replace $\lambda$. Letting $i\to\infty$ and $j\to\infty$, classical analysis gives $a_j(\kappa)\to\log2\cdot\frac{2(1-\log2)\kappa^2+2\kappa-3/4}{2\kappa-1}$. This is smallest at $\kappa=\frac12+\frac12\sqrt{1+\frac1{2(1-\log2)}}\approx1.3108$, so with the first layer alone the infimum of the multiplicative constant is

$$
\log2\cdot\Bigl(2-\log2+\sqrt{(1-\log2)\bigl(\tfrac32-\log2\bigr)}\Bigr)\approx1.2507>\frac54 .
$$

With the second layer and $r=\lceil3R/2\rceil$, the leading coefficient is below $1.2452$ for $j=9$; in the same limit it tends to $\log2\cdot\bigl(\frac{67}{20}-\frac94\log2\bigr)\approx1.2410$.

In the other direction, [`gronwall_envelopes`](lean:D5/S3/Weil/GronwallLowerEnvelope.gronwall_envelopes) shows that for every $\varepsilon>0$ there are arbitrarily large $n$ with $\sigma_1(n)\ge(1-\varepsilon)e^\gamma n\log\log n$, while $\log\log n\ge L\log2+\log\log2$. Any bound $\sigma_1(n)/n\le aL+b$ valid for all $n$ must therefore have $a\ge e^\gamma\log2\approx1.2345$. The constant $\frac54$ differs from this lower bound by the factor $1.013$ only; without removal the factor is $2/e^\gamma\approx1.123$.

That lower bound needs real numbers, $e^\gamma$ and $\log\log n$. Integers and finite rational facts alone also bound the multiplicative constant from below.

**Hand derivation (`ARGUED`) with exact recomputation (`CERT`).** For every integer $L\ge2$ there is an integer $n$ with $c(c(n))=L$ and

$$
\frac{\sigma_1(n)}{n}>\max\Bigl(\frac76L-13,\ \frac65L-18\Bigr).
$$

Hence any bound $\sigma_1(n)/n\le aL+b$ valid for all $n\ge16$ has $a\ge\frac65$, while $a=\frac54$ was shown above to suffice. The end of this subsection changes the weight and improves these two numbers to $1.2345$ and $1.2346$. Only finitely many $n$ satisfy $c(c(n))=L$; take one with the largest $\sigma_1(n)/n$, so it is enough to produce an $n$ for each of the two bounds separately. The first bound is the larger one for $L<150$; it subtracts a single sum, and its proof has six steps. The second bound adds one sum back and takes five more steps. The primes still enter only through the two-sided dyadic estimate.

*Construction.* Take an integer $m\ge3$ and put $k=3m$, $D=8m$,

$$
n_m=\prod_{p<2^k}p^{a_p},\qquad p^{a_p}<2^D\le p^{a_p+1}.
$$

Let $\Psi(D,k)$ be the sum of $1/e$ over the integers $1\le e<2^D$ whose prime factors are all below $2^k$. Every prime power in such an $e$ is below $2^D$, so $e$ divides $n_m$, and therefore $\sigma_1(n_m)/n_m=\sum_{d\mid n_m}1/d\ge\Psi(D,k)$.

*Size.* Let $i\ge2$. A prime in the block $[2^i,2^{i+1})$ has exponent $1$ in $(2^{i+1})!$ and exponent $0$ in $(2^i)!$, so the product of these primes divides $\binom{2^{i+1}}{2^i}$ and is below $4^{2^i}$. Each of them exceeds $2^i$, so there are fewer than $2^{i+1}/i$ of them. The block $[2,4)$ holds two primes. There are thus at most $s_k=\sum_{i=1}^{k-1}2^{i+1}/i$ primes below $2^k$. Now $s_6=512/15<128/3$ and $s_{k+1}=s_k+2^{k+1}/k$; the induction step is equivalent to $(2k-3)(k-2)\le2k(k-3)$, that is, to $k\ge6$, so $s_k\le2^{k+1}/(k-3)$ for $k\ge6$. From $p^{a_p}<2^D$ we get $n_m<2^{Ds_k}$, and for $k\ge9$ we have $Ds_k\le\frac{8k}3\cdot\frac{2^{k+1}}{k-3}\le2^{k+3}$. Hence $c(c(n_m))\le k+2$.

*One layer.* The quantity $E(\tau,k)$ of the upper proof is $\Psi(\tau-k,k)$. The second lower bound of the step "Two layers" and the summation by parts in "A lower bound for the second layer" use only the two-sided dyadic estimate for $K\ge2$ and do not depend on $R$. For $D>k\ge3$ they give

$$
\Psi(D,k)\ \ge\ \sum_{i<D}h_i-\sum_{k'=k}^{D-1}W_{k'}\sum_{i<D-k'}h_i\ >\ \lambda D-\Bigl(1+\frac1q\Bigr)\sum_{k'=k}^{D-1}F(k')-\Bigl(\frac{145}{28}+\frac{k-1}q\Bigr)F(k),
$$

where $F(k')=\bigl((D-k')h_j+g_j\bigr)/k'$. At this point the upper proof enlarges $1/k'$ to $1/k$. The lower side needs a sharper estimate of the subtracted sum, so it keeps $\sum1/k'$.

*Chords.* For integers $a<b$ and $a\le x\le b$, the inequality $(x-a)(x-b)\le0$ gives $1/x\le(a+b-x)/(ab)$. Summing over $x$, $\sum_{x=a}^{b-1}1/x\le\frac12\bigl(\frac ba-\frac ab\bigr)+\frac12\bigl(\frac1a-\frac1b\bigr)$. Split $3m\le k'<8m$ into the five pieces $im\le k'<(i+1)m$, $3\le i\le7$:

$$
\sum_{k'=3m}^{8m-1}\frac1{k'}\ \le\ \frac12\sum_{i=3}^{7}\Bigl(\frac{i+1}i-\frac i{i+1}\Bigr)+\frac12\Bigl(\frac1{3m}-\frac1{8m}\Bigr)=\frac{1661}{1680}+\frac5{48m}.
$$

*Constants.* We have $\sum_{k'=k}^{D-1}F(k')=(Dh_j+g_j)\sum_{k'=k}^{D-1}1/k'-(D-k)h_j$. Inserting the chord bound and collecting powers of $m$,

$$
\Psi(8m,3m)>\Bigl[8\lambda-\Bigl(1+\frac1q\Bigr)\frac{611}{210}h_j-\frac5qh_j\Bigr]m-\Bigl(1+\frac1q\Bigr)\Bigl(\frac56h_j+\frac{1661}{1680}g_j+\frac{5g_j}{48m}\Bigr)-\Bigl(\frac{145}{28}-\frac1q\Bigr)\Bigl(\frac53h_j+\frac{g_j}{3m}\Bigr)-\frac{g_j}q .
$$

Take $j=9$. `CERT` The bracket exceeds $\frac72$; the sum of the three subtracted terms decreases as $m$ grows and is below $\frac{15}2$ at $m=3$. Hence $\sigma_1(n_m)/n_m>\frac72m-\frac{15}2$ for $m\ge3$.

*Passing to $L$.* Let $L\ge11$ and $m=\lfloor(L-2)/3\rfloor$. Then $m\ge3$, $3m\ge L-4$ and $c(c(n_m))\le3m+2\le L$. Take $n=n_m$ if $c(n_m)\ge2^L$, and $n=2^sn_m$ with $s=2^L-c(n_m)$ otherwise; in both cases $c(c(n))=L$. Every divisor of $n_m$ divides $n$, so

$$
\frac{\sigma_1(n)}{n}\ge\frac{\sigma_1(n_m)}{n_m}>\frac72m-\frac{15}2\ge\frac76(L-4)-\frac{15}2>\frac76L-13 .
$$

For $L\le12$ we have $\frac76L-13\le1$, while $\sigma_1(n)/n>1$ for $n\ge2$.

`CERT` Part 4 of the same verification program checks the number of primes in every block below $2^{24}$, $s_k$ for $6\le k\le200$ and $c(c(n_m))$ for $m\le4$; the chord bound for $m\le120$; on actual primes, every intermediate inequality from $\sigma_1(n_m)/n_m$ down to the summation by parts for $m=1,2$, and the summation by parts itself for $m=1,2,3$; and finally the constants above.

*Adding one sum back.* Let $k\ge3$ and $k<D\le3k+3$, and write $S(m)=\sum_{i<m}h_i$. The step "Two layers" enlarges $e'$ to all integers below $2^{D-k'}$. In fact no prime factor of $e'$ exceeds $p'$, so the subtracted sum of reciprocals is at most $\sum_{k'=k}^{D-1}W_{k'}\Psi(D-k',k'+1)$. Write $m=D-k'$. The step "Removal" bounds $\Psi(m,k'+1)$ from above: take a prime $p''$ in a block $[2^{\kappa},2^{\kappa+1})$ with $\kappa\ge k'+1$ and an integer $1\le e''<2^{m-\kappa-1}$ whose prime factors are all below $2^{\kappa}$. The products $p''e''$ are below $2^m$, pairwise distinct, and each has a prime factor at least $2^{k'+1}$. From $D\le3k'+3$ we get $m-\kappa-1\le\kappa$, so every $e''<2^{m-\kappa-1}$ qualifies and their reciprocals sum to $S(m-\kappa-1)$. Hence $\Psi(D-k',k'+1)\le S(D-k')-G(k')$, where

$$
G(k')=\sum_{\kappa=k'+1}^{D-k'-2}W_{\kappa}\,S(D-k'-\kappa-1).
$$

Let $K=\lfloor(D-3)/2\rfloor$; for $k'>K$ the sum $G(k')$ is empty. Therefore

$$
\Psi(D,k)\ \ge\ S(D)-\sum_{k'=k}^{D-1}W_{k'}S(D-k')+\sum_{k'=k}^{K}W_{k'}G(k').
$$

The subtracted sum is handled as in "One layer"; the next steps estimate the sum that is added back.

*Inner sum.* Fix $k\le k'\le K$. For every nonnegative nonincreasing $\varphi$ and integers $3\le a\le b$, the identity of the step "Summation by parts" gives

$$
\sum_{\kappa=a}^{b}\varphi(\kappa)\bigl(\beta_\kappa-\beta_{\kappa-1}\bigr)\ \ge\ \sum_{\kappa=a}^{b}\varphi(\kappa)-\delta_a\,\varphi(a),\qquad \delta_a=\frac{145}{28}+\frac{a-1}q .
$$

Since $W_{\kappa}\ge(\beta_{\kappa}-\beta_{\kappa-1})/(\kappa+1)$, we may take $\varphi(\kappa)=S(D-k'-1-\kappa)/(\kappa+1)$ and $a=k'+1$. Use $S(m)\ge\lambda m$ in the sum, and $S(m)\le mh_j+g_j$ with $\delta_{k'+1}\le\delta^*=\frac{145}{28}+\frac Kq$ in the subtracted term:

$$
\begin{aligned}
G(k')&\ \ge\ \lambda J(k')-B(k'),\\
J(k')&=\sum_{x=k'+2}^{D-k'-1}\frac{D-k'-x}{x},\qquad B(k')=\delta^*\,\frac{(D-2k'-2)h_j+g_j}{k'+2}.
\end{aligned}
$$

*Outer sum.* Here $J$ is nonnegative, $B$ is positive, and neither $J(k')/(k'+1)$ nor $B(k')/k'$ increases with $k'$. The positive part and the negative part are each monotone, so they are estimated separately. The sum with $J$ uses $W_{k'}\ge(\beta_{k'}-\beta_{k'-1})/(k'+1)$ and the inequality of the previous step; the sum with $B$ uses $W_{k'}\le(\beta_{k'}-\beta_{k'-1})/k'$ and the summation by parts of "A lower bound for the second layer":

$$
\sum_{k'=k}^{K}W_{k'}G(k')\ \ge\ \lambda\Bigl(\mathcal D-\delta_k\frac{J(k)}{k+1}\Bigr)-\Bigl(1+\frac1q\Bigr)\sum_{k'=k}^{K}\frac{B(k')}{k'}-\delta_k\frac{B(k)}{k},
$$

where

$$
\mathcal D=\sum_{k'=k}^{K}\frac{J(k')}{k'+1}=\sum_{k<a<b\le D-a}\frac{D+1-a-b}{ab}.
$$

Two denominators are then enlarged: $J(k)\le\frac{(D-2k-2)(D-2k-1)}{2(k+2)}$ and $\sum_{k'=k}^{K}B(k')/k'\le\frac{\delta^*}{k(k+2)}\sum_{k'=k}^{K}\bigl((D-2k'-2)h_j+g_j\bigr)$.

*Tangents.* Take $D=3k$ and $k=4s$. Then $K=6s-2$, the last sum of the previous step has $\frac12(k-2)$ terms, and $\sum_{k'=k}^{K}(D-2k'-2)=\frac14k(k-2)$. Eight chords give $\sum_{x=4s}^{12s-1}1/x\le\frac{30581}{27720}+\frac1{12s}$. The sum $\mathcal D$ has to be bounded from below, which calls for tangents: for $c>0$ and $x>0$, the inequality $(x-c)^2\ge0$ gives $1/x\ge(2c-x)/c^2$. Take $c=(i+\frac12)s$ for $is\le a<(i+1)s$ and $c=(i'+\frac12)s$ for $i's<b\le(i'+1)s$. Both tangent values are positive, and so is the weight $D+1-a-b$; replacing $1/(ab)$ by the product of the two tangent values therefore gives a lower bound $\mathcal D^-$ of $\mathcal D$. Only six pairs $(i,i')$ occur in the range of summation, and on each of them the limits of summation are linear in $s$, so $s^4\mathcal D^-$ is a polynomial in $s$ of degree at most five.

*Assembly.* The steps above combine to $\Psi(12s,4s)>\Lambda(s)$, where

$$
\begin{aligned}
\Lambda(s)={}&\lambda D-\Bigl(1+\frac1q\Bigr)\Bigl[(Dh_j+g_j)\Bigl(\frac{30581}{27720}+\frac1{12s}\Bigr)-2kh_j\Bigr]-\delta_k\,\frac{2kh_j+g_j}{k}\\
&+\lambda\Bigl(\mathcal D^--\delta_k\,\frac{(k-2)(k-1)}{2(k+1)(k+2)}\Bigr)\\
&-\frac{\delta^*}{k(k+2)}\Bigl[\Bigl(1+\frac1q\Bigr)\Bigl(\frac{k(k-2)}4h_j+\frac{k-2}2g_j\Bigr)+\delta_k\bigl((k-2)h_j+g_j\bigr)\Bigr].
\end{aligned}
$$

The first line is "One layer", and the other two are the sum that is added back. After multiplication by $s^4(4s+1)(4s+2)$, $\Lambda(s)$ becomes a polynomial in $s$ of degree at most seven. Take $j=9$. `CERT` The polynomial $s^4(4s+1)(4s+2)\bigl(\Lambda(s)-\frac65\cdot4s+12\bigr)$ is positive at $s=3$, and its first seven differences there are nonnegative. Hence $\Psi(3k,k)>\frac65k-12$ for $k=4s\ge12$. The limit of $\Lambda(s)/(4s)$ is about $1.2027$ (`NUM`).

For $D=3k$ the step "Size" gives $Ds_k\le3k\cdot\frac{2^{k+1}}{k-3}\le2^{k+3}$ as soon as $k\ge12$. The integer $n'_k$ obtained from "Construction" with $D$ replaced by $3k$ therefore satisfies $c(c(n'_k))\le k+2$ and $\sigma_1(n'_k)/n'_k\ge\Psi(3k,k)$. Let $L\ge14$ and $k=4\lfloor(L-2)/4\rfloor$. Then $k\ge12$, $k\ge L-5$ and $k+2\le L$. As in "Passing to $L$", multiplying by a power of $2$ if necessary gives an $n$ with $c(c(n))=L$ and

$$
\frac{\sigma_1(n)}{n}>\frac65k-12\ge\frac65(L-5)-12=\frac65L-18 .
$$

For $L\le15$ we have $\frac65L-18\le0$.

`CERT` Part 5 of the verification program checks, by exact term-by-term rational sums for $s\le12$, the chord bound, the tangent lower bound with every tangent value positive, and the upper bounds for $J(k)$ and $\sum B(k')/k'$; the size condition for $12\le k\le200$; on actual primes, the final inequality of "Adding one sum back" for $(k,D)=(3,9),(3,12),(4,12),(4,15),(5,15)$; for $s=1,2$, on the actual primes below $2^{24}$, that the subtracted sum lies below and the added sum lies above the corresponding parts of $\Lambda(s)$; and finally the polynomial and the constants above.

**Hand derivation (`ARGUED`).** The layers of the upper side and of the lower side come from one identity: among the integers $d=pe$ with largest prime factor $p$, the cofactor $e$ runs over all integers whose prime factors do not exceed $p$. Expanding it layer by layer produces upper and lower bounds in turn. After the sums of prime reciprocals are replaced by integrals, the expansion of the upper side to layer $s$ yields the multiplicative constant $c_s\log2$, where

$$
e^\gamma\le c_s\le e^\gamma+\frac1s\int_{s+1}^\infty(u-s-1)\,\rho(u)\,du ,
$$

with $\rho$ the Dickman function; the derivation uses $\int_0^\infty\rho=e^\gamma$ (literature result, not formalized in this book). The right-hand side tends to $e^\gamma$. The expansion of the lower side to layer $s$ is an equality for $D\le(s+1)k$, and its multiplicative constant is at least $\log2\cdot\int_0^{s+1}\rho$, which increases with $s$ and tends to $e^\gamma\log2$. In this limit the multiplicative constants of both sides therefore tend to $e^\gamma\log2$ as the layers deepen. Numerically (`NUM`), $c_1\log2\approx1.25074$, $c_2\log2\approx1.23490$, $\log2\cdot\int_0^2\rho\approx1.11854$ and $\log2\cdot\int_0^3\rho\approx1.21961$, while $e^\gamma\log2\approx1.23455$. For $D>2k$ the one-layer lower bound is no longer an equality, but it still holds: with $u=D/k$ its leading term is $\log2\cdot(2u-1-u\log u)$, largest at $u=e$ with value $(e-1)\log2\approx1.19102$, so one layer cannot reach $\frac65$. The rational proofs above reach $\frac54$ with two layers on the upper side, and on the lower side $\frac76$ with one layer and $\frac65$ with two; this book does not give rational proofs for deeper layers.

Each further layer of the expansion moves the multiplicative constant only a little. A different route pins both sides to four decimal places at once: weight every integer by a factor that decays geometrically with its size. The Euler product then splits into two factors, one compared with a weighted harmonic sum and the other with a truncated exponential sum, and both can be estimated from the two sides by finite rational facts. The same dyadic estimates also bound the ratio of the products at two different depths, which carries the result to every depth.

**Hand derivation (`ARGUED`) with exact recomputation (`CERT`).** Write $P_K=\prod_{p<2^K}p/(p-1)$. For every integer $K\ge1$,

$$
\frac{2469}{2000}K-8<P_K<\frac{6173}{5000}K+9 .
$$

Consequently, for every integer $n\ge16$,

$$
\frac{\sigma_1(n)}{n}<\frac{6173}{5000}L+12 ,
$$

and for every integer $L\ge2$ there is an integer $n$ with $c(c(n))=L$ and

$$
\frac{\sigma_1(n)}{n}>\frac{2469}{2000}L-11 .
$$

Hence any bound $\sigma_1(n)/n\le aL+b$ valid for all $n\ge16$ has $a\ge1.2345$, while $a=1.2346$ suffices; the value $e^\gamma\log2\approx1.234545$ obtained above with real numbers lies between the two. The upper bound is stronger than $\frac54L+11$ for $L\ge65$, and the lower bound is stronger than both $\frac76L-13$ and $\frac65L-18$ for every $L$. The proof has sixteen steps, and the primes still enter only through the two-sided dyadic estimate.

*Multiplicative weights.* Take an integer $j\ge1$, $q=2^j$ and a rational number $0<y<1$, and set $\xi=y^q$, $\xi_1=y^{q+1}$. Let $v_p(e)$ be the exponent of the prime $p$ in the integer $e$, and extend $w$ to the positive integers by $w(e)=\sum_pv_p(e)\,w(p)$. Then $w(de)=w(d)+w(e)$, and $\xi^{w(e)}=y^{qw(e)}$ is a rational number. Let $2^i\le e<2^{i+1}$. From $p^q\le2^{m_p}$ we get $e^q\le2^{qw(e)}$, so $w(e)\ge i$. From $2^{m_p-1}<p^q$ we get $2^{qw(e)-\Omega(e)}\le e^q<2^{q(i+1)}$, and $\Omega(e)\le i$, so $qw(e)<(q+1)(i+1)$. Therefore

$$
\xi_1^{\,i+1}\le\xi^{w(e)}\le\xi^{i}.
$$

*Splitting the product.* For each prime $p$ write $y_p=\bigl(1-\xi^{w(p)}\bigr)/(p-1)$; then $p/(p-1)=\bigl(1-\xi^{w(p)}/p\bigr)^{-1}(1+y_p)$. Hence

$$
P_K=Z\prod_{p<2^K}(1+y_p),\qquad Z=\prod_{p<2^K}\Bigl(1-\frac{\xi^{w(p)}}p\Bigr)^{-1}.
$$

*Upper side of $Z$.* Write $u_p=\xi^{w(p)}/p$, which is below $\frac12$. For an integer $A\ge1$ put $Z_A=\prod_{p<2^K}(1+u_p+\dots+u_p^A)$. Expanded, it is the sum of $\xi^{w(e)}/e$ over pairwise distinct integers $e$: those with all prime factors below $2^K$ and all exponents at most $A$. All of them are below some $2^{I+1}$, and $\xi^{w(e)}\le\xi^{c(e)}$, so

$$
Z_A\le\sum_{i\le I}\xi^ih_i\le\sum_{i<j}(h_i-h_j)+h_j\sum_{i\le I}\xi^i<g_j+\frac{h_j}{1-\xi}.
$$

Moreover $Z_A=Z\prod_p\bigl(1-u_p^{A+1}\bigr)\ge Z\bigl(1-\pi_K2^{-A-1}\bigr)$, where $\pi_K$ is the number of primes below $2^K$. Since $A$ is arbitrary, $Z\le g_j+h_j/(1-\xi)$.

*Lower side of $Z$.* Let $K\ge3$ and $n>K$. In an integer below $2^n$ every prime has exponent below $n$, so $Z\ge Z_n\ge\Sigma_n-\Sigma_n^*$, where $\Sigma_n=\sum_{e<2^n}\xi^{w(e)}/e$ and $\Sigma_n^*$ is the sum of its terms with a prime factor at least $2^K$. Such an $e$ can be written as $pe'$ with a prime $p\ge2^K$ and $e'<2^n$, and $\xi^{w(pe')}=\xi^{w(p)}\xi^{w(e')}$, so $\Sigma_n^*\le\Sigma_n\sum_{2^K\le p<2^n}\xi^{w(p)}/p$. A prime in the block $[2^k,2^{k+1})$ has $w(p)\ge k$, hence $\xi^{w(p)}/p\le\frac{\xi^k}k\cdot\frac{w(p)}p$. Since $\xi^k/k$ is positive and decreasing in $k$, the summation by parts in the lower bound for the second layer gives

$$
\sum_{2^K\le p<2^n}\frac{\xi^{w(p)}}p\le\sum_{k=K}^{n-1}\frac{\xi^k}k\bigl(\beta_k-\beta_{k-1}\bigr)<\Bigl(1+\frac1q\Bigr)\sum_{k=K}^{n-1}\frac{\xi^k}k+\delta_K\,\frac{\xi^K}K\le\bar\omega,
$$

$$
\omega=\frac{\xi^K}{K(1-\xi)},\qquad\bar\omega=\Bigl(1+\frac1q\Bigr)\omega+\delta_K\,\frac{\xi^K}K,\qquad\delta_K=\frac{145}{28}+\frac{K-1}q .
$$

On the other hand, the step on multiplicative weights gives $\Sigma_n\ge\sum_{i<n}\xi_1^{\,i+1}h_i$. Write $\lambda_j=h_j-2^{-j-1}$; the argument of the rational lower bound for $h_i$ gives $h_i>\lambda_j$ for every $i\ge0$. So when $\bar\omega<1$, for every $n>K$,

$$
Z\ \ge\ \lambda_j\,\xi_1\,\frac{1-\xi_1^{\,n}}{1-\xi_1}\,(1-\bar\omega).
$$

Since $\xi_1^{\,n}$ falls below every positive rational number, $Z\ge\lambda_j\,\frac{\xi_1}{1-\xi_1}\,(1-\bar\omega)$.

*The prime sum.* For a positive integer multiple $t$ of $1/q$ write $f(t)=(1-\xi^t)/t$. Since $f(m/q)=q(1-y)\,(1+y+\dots+y^{m-1})/m$ is the mean of a decreasing list of terms, $f$ is non-increasing, and $f(t)\le f(1)=1-\xi$ for $t\ge1$. We have $y_p=f(w(p))\cdot\frac{w(p)}{p-1}$, and a prime in the block $[2^k,2^{k+1})$ has $k\le w(p)\le k+1$. Write $\mu_k=\sum_{p<2^{k+1}}w(p)/(p-1)$ and $\mu_0=0$. For every integer $k\ge1$,

$$
k-1<\mu_k<\Bigl(1+\frac1q\Bigr)k+\frac{117}{28}.
$$

For $k\ge2$ the lower bound was proved in the two-sided dyadic estimate, and the upper bound is the upper bound for $\beta_k$ plus the $\frac74$ of item 4; for $k=1$ we have $\mu_1=1+w(3)/2$ and $1<w(3)\le2$. Write $Y_1=\sum_{p<2^K}y_p$. Summing block by block gives $\sum_{k=1}^{K-1}f(k+1)(\mu_k-\mu_{k-1})\le Y_1\le\sum_{k=1}^{K-1}f(k)(\mu_k-\mu_{k-1})$; summing by parts in $k$ and replacing $\mu_k$ by its lower or upper bound,

$$
U'\le Y_1\le\Bigl(1+\frac1q\Bigr)U+\frac{117}{28}(1-\xi),\qquad U=\sum_{k=1}^{K-1}f(k),\quad U'=\sum_{k=3}^{K}f(k).
$$

*The sum of squares.* We have $1-\xi^{w(p)}\le1-\xi^{c(p)+1}\le(c(p)+1)(1-\xi)$. Write $Y_2=\sum_{p<2^K}y_p^2$; then

$$
Y_2\le(1-\xi)^2\sum_{d=2}^{2^K-1}\frac{(c(d)+1)^2}{(d-1)^2}<12\,(1-\xi)^2 .
$$

In the sum on the right, the part with $d<2^{10}$ is summed exactly and is below $10.95$. For $i\ge10$, by $1/(d-1)^2<1/(d-2)-1/(d-1)$ the sum of $1/(d-1)^2$ over the block $[2^i,2^{i+1})$ is below $\frac1{2^i-2}-\frac1{2^{i+1}-2}\le2^{-i}$, so the part of this block is at most $(i+1)^2/2^i$. And $(i+1)^2/2^i=t_i-t_{i+1}$ with $t_i=(i^2+4i+6)/2^{i-1}$, so these blocks together contribute less than $t_{10}=\frac{146}{512}$.

*Truncated exponential sums.* For an integer $M\ge0$ and a rational number $s\ge0$ write $E_M(s)=\sum_{m=0}^{M}s^m/m!$, and write $H_n=\sum_{k=1}^{n}1/k$ and $\ell_n=\sum_{k=1}^{n}\xi^k/k$. The following three statements are finite facts. (i) Comparing the expansions term by term, for $a,b\ge0$ we have $E_M(a)\,E_{M'}(b)\le E_{M+M'}(a+b)$ and $E_M(a+b)\le E_M(a)\,E_M(b)$; and $E_M(u)\le1/(1-u)$ for $0\le u<1$. (ii) When $E_M(\ell_n)$ is expanded in powers of $\xi$, the coefficient of $\xi^m$ equals the proportion, among all permutations of $m$ elements, of those with at most $M$ cycles, all of length at most $n$: there are $m!/(k_1\cdots k_r)$ ordered lists of cycles with lengths $k_1,\dots,k_r$ in this order, and a permutation with exactly $r$ cycles corresponds to $r!$ of these lists. So every coefficient lies between $0$ and $1$ and equals $1$ for $m\le\min(M,n)$, whence

$$
\frac{1-\xi^{\min(M,n)+1}}{1-\xi}\le E_M(\ell_n)\le\frac1{1-\xi}.
$$

(iii) By (i), $E_M(H_{n+1})\le\frac{n+1}n\,E_M(H_n)$ and $E_{M+1}(H_{n+1})\ge\frac{n+2}{n+1}\,E_M(H_n)$. Let $\Gamma^-<\Gamma^+$ be rational numbers such that $E_M(H_q)\le\Gamma^+q$ for every $M$ and $E_M(H_q)\ge\Gamma^-(q+1)$ for some $M$. For $n\ge q$ the first inequality shows that $E_M(H_n)/n$ is non-increasing in $n$, and the second gives $E_{M+n-q}(H_n)/(n+1)\ge E_M(H_q)/(q+1)$; for $n<q$ they are used the other way round, $E_M(H_n)/(n+1)\le E_{M+q-n}(H_q)/(q+1)$ and $E_M(H_n)/n\ge E_M(H_q)/q$. Hence for every $n\ge1$: every $M$ satisfies $E_M(H_n)\le\Gamma^+(n+1)$, and some $M$ satisfies $E_M(H_n)\ge\Gamma^-n$.

*Product and sum.* Expand $\prod_{p<2^K}(1+y_p)$ and let $\Pi_m$ be the sum of the products of $y_p$ over $m$ distinct primes. The power $Y_1^m$ is the sum over all ordered $m$-tuples: the tuples with pairwise distinct entries contribute $m!\,\Pi_m$, and those with equal entries in some two positions contribute at most $\binom m2Y_2Y_1^{m-2}$. So $\frac{Y_1^m}{m!}-\frac{Y_2}2\cdot\frac{Y_1^{m-2}}{(m-2)!}\le\Pi_m\le\frac{Y_1^m}{m!}$, without the subtracted term when $m<2$. Summing over $m$, for every integer $M\ge0$,

$$
\Bigl(1-\frac{Y_2}2\Bigr)E_M(Y_1)\le\prod_{p<2^K}(1+y_p)\le E_{\pi_K}(Y_1).
$$

*Parameters.* Take a rational number $0<\vartheta<qK$ and $y=1-\frac{\vartheta}{qK}$. For $0\le u<1$ we have $1-qu\le(1-u)^q\le(1+u)^{-q}\le(1+qu)^{-1}$, so

$$
\frac{\vartheta}{K+\vartheta}\le1-\xi\le\frac{\vartheta}K .
$$

Hence $U\le(K-1)(1-\xi)<\vartheta$, $\xi^K\le\bigl(\frac K{K+\vartheta}\bigr)^K$ and $\omega\le\frac1{\vartheta}\bigl(\frac K{K+\vartheta}\bigr)^{K-1}$.

*Upper side.* Let $n\ge K$. Then $U+\ell_n=H_{K-1}+\sum_{k=K}^{n}\xi^k/k\le H_{K-1}+\omega$. Assume $\omega<1$. By (i), (ii) and (iii),

$$
E_{\pi_K}(U)\,\frac{1-\xi^{n+1}}{1-\xi}\le E_{\pi_K}(U)\,E_n(\ell_n)\le E_{\pi_K+n}(H_{K-1}+\omega)\le\frac{\Gamma^+K}{1-\omega}.
$$

Since $n$ is arbitrary, $E_{\pi_K}(U)\le\Gamma^+K(1-\xi)/(1-\omega)$. By the step on the prime sum and (i), $E_{\pi_K}(Y_1)\le E_{\pi_K}(U)\,E_{\pi_K}\bigl(\frac Uq+\frac{117}{28}(1-\xi)\bigr)\le E_{\pi_K}(U)/\bigl(1-\frac{\vartheta}q-\frac{117}{28}\cdot\frac{\vartheta}K\bigr)$. Multiplying by the upper side of $Z$ and using $K(1-\xi)\le\vartheta$,

$$
P_K\le\frac{\Gamma^+\bigl(h_jK+g_j\vartheta\bigr)}{(1-\omega)\bigl(1-\frac{\vartheta}q-\frac{117}{28}\cdot\frac{\vartheta}K\bigr)},
$$

provided both factors of the denominator are positive.

*Lower side.* We have $U'=H_K-\ell_K-f(1)-f(2)$, and $f(1)+f(2)\le2(1-\xi)\le2\vartheta/K$. By (i) and (ii), every $M$ satisfies $E_M(H_K)\le E_M(U')\,E_M(\ell_K)\,E_M\bigl(f(1)+f(2)\bigr)\le E_M(U')/\bigl((1-\xi)(1-2\vartheta/K)\bigr)$; by (iii) choose $M$ with $E_M(H_K)\ge\Gamma^-K$. Moreover $\frac{1-\xi}{1-\xi_1}=\frac{1+y+\dots+y^{q-1}}{1+y+\dots+y^{q}}\ge\frac q{q+1}$ and $\xi_1=\xi y\ge\bigl(1-\frac{\vartheta}K\bigr)\bigl(1-\frac{\vartheta}{qK}\bigr)$, so $(1-\xi)\frac{\xi_1}{1-\xi_1}\ge\frac q{q+1}-\frac{\vartheta}K$. Combining the lower side of $Z$, the lower side of the step on product and sum, $Y_1\ge U'$ and $Y_2\le12\vartheta^2/K^2$,

$$
P_K\ge\lambda_j\,\Gamma^-K\Bigl(\frac q{q+1}-\frac{\vartheta}K\Bigr)(1-\bar\omega)\Bigl(1-\frac{6\vartheta^2}{K^2}\Bigr)\Bigl(1-\frac{2\vartheta}K\Bigr),
$$

provided all four brackets are positive.

*Uniformity in $K$.* By the inequality of arithmetic and geometric means, $(1+\vartheta/K)^K$ and $(1+\vartheta/K)^{K-1}$ are non-decreasing in $K$. Take an integer $K_0\ge3$. For $K\ge K_0$ we then have $\xi^K\le\nu_0$, $\omega\le\omega_0$ and $\bar\omega\le\bar\omega_0+\frac{145}{28}\cdot\frac{\nu_0}K$, where

$$
\nu_0=\Bigl(\frac{K_0}{K_0+\vartheta}\Bigr)^{K_0},\qquad\omega_0=\frac1{\vartheta}\Bigl(\frac{K_0}{K_0+\vartheta}\Bigr)^{K_0-1},\qquad\bar\omega_0=\Bigl(1+\frac1q\Bigr)\omega_0+\frac{\nu_0}q .
$$

The second denominator of the upper side equals $(1-\vartheta/q)(1-\chi_1/K)$ with $\chi_1=\frac{117}{28}\vartheta/(1-\vartheta/q)$, and $1/(1-\chi_1/K)\le1+\chi_2/K$ with $\chi_2=\chi_1K_0/(K_0-\chi_1)$. For the lower side, first replace $1-\bar\omega$ by its lower bound $(1-\bar\omega_0)-\frac{145}{28}\cdot\frac{\nu_0}K$, then use $(1-r_2)(1-r_3)\ge1-r_2-r_3$ with $r_2=6\vartheta^2/K^2$ and $r_3=2\vartheta/K$; in the expansion drop the non-negative product term $\frac{145}{28}\cdot\frac{\vartheta\nu_0}K$, and in the subtracted term enlarge the first two brackets to $\frac q{q+1}$ and $1-\bar\omega_0$. Assume $\vartheta<q$, $\omega_0<1$, $\chi_1<K_0$, and that the four brackets of the lower side are positive at $K=K_0$ after $\bar\omega$ is replaced by $\bar\omega_0+\frac{145}{28}\cdot\frac{\nu_0}{K_0}$. Then for every integer $K\ge K_0$,

$$
a^-K-b^-\le P_K\le a^+K+b^+ ,
$$

$$
a^+=\frac{\Gamma^+h_j}{(1-\omega_0)(1-\vartheta/q)},\qquad b^+=\frac{\Gamma^+\bigl(g_j\vartheta+h_j\chi_2+g_j\vartheta\chi_2/K_0\bigr)}{(1-\omega_0)(1-\vartheta/q)},
$$

$$
a^-=\lambda_j\Gamma^-\frac q{q+1}(1-\bar\omega_0),\qquad b^-=\lambda_j\Gamma^-\Bigl[\vartheta(1-\bar\omega_0)+\frac q{q+1}\cdot\frac{145}{28}\nu_0+\frac q{q+1}(1-\bar\omega_0)\Bigl(\frac{6\vartheta^2}{K_0}+2\vartheta\Bigr)\Bigr].
$$

*Numbers.* Take $j=20$, $\vartheta=\frac{17}2$ and $K_0=512$. `CERT` Part 6 of the verification program rounds every division to $2^{-256}$ in the unfavourable direction and obtains admissible $\Gamma^->1.781071$ and $\Gamma^+<1.781074$, together with

$$
a^->1.23451,\qquad b^-<32.6,\qquad a^+<1.23459,\qquad b^+<56.6 .
$$

So $\frac{2469}{2000}K-33<P_K<\frac{6173}{5000}K+57$ for $K\ge512$.

*Ratios.* These two lines only cover $K\ge512$. Applying the same dyadic estimates to a stretch of primes compares any two values of $K$. Let $K'>K\ge2$, and write $\delta_*=\frac{145}{28}$ and $T_{K,K'}=\sum_{2^K\le p<2^{K'}}1/(p-1)$. The primes of the block $[2^k,2^{k+1})$ satisfy $k\le w(p)\le k+1$, so $\frac1{k+1}\cdot\frac{w(p)}{p-1}\le\frac1{p-1}\le\frac1k\cdot\frac{w(p)}{p-1}$. Summing block by block,

$$
\sum_{k=K}^{K'-1}\frac{\mu_k-\mu_{k-1}}{k+1}\le T_{K,K'}\le\sum_{k=K}^{K'-1}\frac{\mu_k-\mu_{k-1}}{k}.
$$

Sum by parts in $k$. In both outer sums the coefficients of $\mu_k$ for $k\ge K$ are positive and the coefficient of $\mu_{K-1}$ is negative; replace each by the bound of the prime-sum step on the appropriate side. After recombining, only the difference $\delta_K$ of the two bounds of $\mu_{K-1}$ remains:

$$
H_{K'}-H_K-\frac{\delta_K}{K+1}<T_{K,K'}<\Bigl(1+\frac1q\Bigr)\bigl(H_{K'-1}-H_{K-1}\bigr)+\frac{\delta_K}K .
$$

$T_{K,K'}$ does not depend on $j$, and $j$ can be arbitrarily large, so

$$
H_{K'}-H_K-\frac{\delta_*}{K+1}\le T_{K,K'}\le H_{K'-1}-H_{K-1}+\frac{\delta_*}K .
$$

Now $P_{K'}/P_K=\prod_{2^K\le p<2^{K'}}\bigl(1+\frac1{p-1}\bigr)$. The two inequalities of the step on product and sum hold for any finite family of non-negative rationals; apply them to these numbers $1/(p-1)$, and let $\pi$ be how many there are. Upper side: let $K\ge6$, so that $\delta_*/K<1$. By (i),

$$
\frac{P_{K'}}{P_K}\le E_\pi\bigl(T_{K,K'}\bigr)\le E_\pi\Bigl(\frac{\delta_*}K\Bigr)\prod_{k=K}^{K'-1}E_\pi\Bigl(\frac1k\Bigr)\le\frac1{1-\delta_*/K}\prod_{k=K}^{K'-1}\frac k{k-1}=\frac{K'-1}{K-1}\cdot\frac1{1-\delta_*/K}.
$$

Lower side: $1/(p-1)^2<\frac1{p-2}-\frac1{p-1}$, so the sum of $1/(p-1)^2$ over this stretch is below $1/(2^K-2)$, and half of it is at most $2^{-K}$. Write $G=H_{K'}-H_K$, $M=K'-K$ and $\delta'=\delta_*/(K+1)$. Expanding $\prod_{k=K+1}^{K'}\bigl(1+\frac1k\bigr)=\frac{K'+1}{K+1}$ and comparing term by term gives $E_M(G)\ge\frac{K'+1}{K+1}$. If $G\ge\delta'$, then by (i) $E_M(G)\le E_M(G-\delta')\,E_M(\delta')\le E_M(G-\delta')/(1-\delta')$, so

$$
\frac{P_{K'}}{P_K}\ge\bigl(1-2^{-K}\bigr)E_M\bigl(T_{K,K'}\bigr)\ge\bigl(1-2^{-K}\bigr)E_M(G-\delta')\ge\bigl(1-2^{-K}\bigr)(1-\delta')\,\frac{K'+1}{K+1}.
$$

If $G<\delta'$, then $\frac{K'+1}{K+1}\le E_M(G)\le\frac1{1-G}<\frac1{1-\delta'}$, the right-hand side above is below $1$, and the inequality holds all the same. Therefore, for $K'>K\ge6$,

$$
\frac{K'+1}{K+1}\Bigl(1-\frac{\delta_*}{K+1}\Bigr)\bigl(1-2^{-K}\bigr)\le\frac{P_{K'}}{P_K}\le\frac{K'-1}{K-1}\cdot\frac1{1-\delta_*/K}.
$$

*Transfer to every $K$.* Let $K_0$, $a^\pm$ and $b^\pm$ satisfy the conclusion of the uniformity step. Fix $K\ge6$ and take $K'>\max(K,K_0)$. The upper side of the ratio gives $P_K\ge\frac{a^-K'-b^-}{K'-1}\,(K-1)\bigl(1-\frac{\delta_*}K\bigr)$, and the lower side gives $P_K\le\frac{a^+K'+b^+}{K'+1}\,\Theta_K$, where

$$
\Theta_K=\frac{(K+1)^2}{(K+1-\delta_*)\bigl(1-2^{-K}\bigr)},\qquad\Theta_K-K=\frac1{1-2^{-K}}\Bigl(1+\delta_*+\frac{\delta_*^2}{K+1-\delta_*}+\frac K{2^K}\Bigr).
$$

Since $K'$ can be arbitrarily large, the two fractions come arbitrarily close to $a^-$ and $a^+$. Hence for every $K\ge6$,

$$
a^-(K-1)\Bigl(1-\frac{\delta_*}K\Bigr)\le P_K\le a^+\Theta_K ,
$$

and $b^\pm$ no longer appear. The left-hand side exceeds $a^-(K-1-\delta_*)$, and $1+\delta_*=\frac{173}{28}$. Take $a^->\frac{2469}{2000}$ and $a^+<\frac{6173}{5000}$ from the numbers step. For $K\ge7$ we get $P_K>\frac{2469}{2000}\bigl(K-\frac{173}{28}\bigr)>\frac{2469}{2000}K-8$, and for $K\le6$ we have $\frac{2469}{2000}K-8<0$. The difference $\Theta_K-K$ decreases in $K$, and $\frac{6173}{5000}(\Theta_K-K)<9$ at $K=29$, so $P_K<\frac{6173}{5000}K+9$ for $K\ge29$. For $K\ge16$, the conclusion $P_S<\frac54L+9$ proved above for $L\ge15$, applied with $B=2^K-1$ (so that $L=K-1$ and $S$ consists of all primes below $2^K$), gives $P_K<\frac54K+8$; for $16\le K\le28$ this does not exceed $\frac{6173}{5000}K+9$; for $K\le15$ compute directly. The two lines stated at the beginning therefore hold for every $K\ge1$.

*Back to $L$.* Upper side: the primes in $S$ are below $2^{L+1}$, so $\sigma_1(n)/n<P_{L+1}\cdot L/(L-1)$. Write $a=\frac{6173}{5000}$. For $L\ge23$,

$$
\frac{\sigma_1(n)}n<\bigl(a(L+1)+9\bigr)\frac L{L-1}=aL+2a+9+\frac{2a+9}{L-1}<aL+12 .
$$

For $L\le22$ we have $\frac54L+11\le aL+12$. Lower side: let $K\ge6$ and take $n_K=\prod_{p<2^K}p^{a_p}$ with $p^{a_p}<2^{2K}\le p^{a_p+1}$. Apart from $2$, the primes below $2^K$ are odd, so $\pi_K\le2^{K-1}$ and

$$
\frac{\sigma_1(n_K)}{n_K}=\prod_{p<2^K}\frac p{p-1}\Bigl(1-\frac1{p^{a_p+1}}\Bigr)\ge P_K\bigl(1-\pi_K2^{-2K}\bigr)\ge P_K\bigl(1-2^{-K-1}\bigr).
$$

The size step gives $n_K<2^{2Ks_K}$ and $2Ks_K\le2K\cdot\frac{2^{K+1}}{K-3}\le2^{K+3}$, so $c(c(n_K))\le K+2$. Let $L\ge10$ and $K=L-2$. As in the step passing to $L$, multiplying by a power of $2$ if necessary gives an $n$ with $c(c(n))=L$. By the upper line, $P_{L-2}<2L$, so

$$
\frac{\sigma_1(n)}n\ge P_{L-2}\bigl(1-2^{-L+1}\bigr)>\frac{2469}{2000}(L-2)-8-\frac{2L}{2^{L-1}}>\frac{2469}{2000}L-11 .
$$

For $L\le9$ we have $\frac{2469}{2000}L-11<1$, and $n=2^{2^L}$ satisfies $c(c(n))=L$.

`CERT` Part 6 of the verification program checks: the inequalities and coefficients of (i), (ii) and (iii) on small exact cases; that the sum of squares is below $12$; the two bounds for $\mu_k$ for $q=2,4$ and $k\le9$; for $q=2,4$, $K=3,5,8$ and $\vartheta=\frac34,1,\frac52$, the inequalities of each step from the splitting of the product to the lower side on actual primes, where the lower side of $Z$ takes the primes up to $2^{11}$, the three inequalities of the upper side are taken at $n=K$, and the final bounds of the two steps are checked for the parameters that meet their conditions; the six numbers of the numbers step; that for seven values $K\ge512$ the bounds at the end of the upper-side and lower-side steps lie between the two lines given by the closed forms; that with $\vartheta$ and $K_0$ replaced by $2$ and $16$ the closed forms give two lines close to $1.1291K-9.44$ and $1.3499K+28.32$, and that for $16\le K\le22$ the value of $P_K$ computed from the actual primes below $2^{22}$ lies between them, for instance $P_{22}\approx27.161$. Part 7 checks: on the actual primes below $2^{22}$, the two conclusions of the ratio step about $T_{K,K'}$ and $P_{K'}/P_K$; for $q=2,4$ and the primes below $2^{10}$, every intermediate inequality of that step, where the splitting of $E_M(G)$ on the lower side involves no primes and is checked separately for $6\le K\le12$ and $K<K'\le40$, with both cases $G\ge\delta'$ and $G<\delta'$ occurring; that the values $P_K$ computed for $K\le22$ satisfy the two bounds of the transfer step and the two lines stated at the beginning, together with the two comparisons used there at $K=29$ and for $16\le K\le28$; the inequalities of the step back to $L$, and the integers $n_K$ for $6\le K\le9$; and the numerical comparisons behind the statements below on the rate of convergence and on the admissible slopes.

**Hand derivation (`ARGUED`) with exact recomputation (`CERT`).** These steps hold for every choice of the parameters, so the slopes of the two lines can be brought arbitrarily close without any growth of the additive constants. For every integer $j\ge8$ take $q=K_0=2^j$ and $\vartheta=j$. The sums $E_M(H_q)$ are non-decreasing in $M$, and beyond $M>2H_q$ every term is at most half of the previous one, so $\Gamma^\pm$ can be chosen with $\Gamma^+/\Gamma^-\le\bigl(1+\frac1q\bigr)\bigl(1+\frac1{100(q+1)}\bigr)$. Write $a_j^\pm$ for the two resulting slopes. Then for every integer $K\ge6$,

$$
a_j^-(K-1)\Bigl(1-\frac{\delta_*}K\Bigr)\le P_K\le a_j^+\Theta_K,\qquad a_j^+-a_j^-<\frac{2j+6}{2^j}.
$$

The first statement is the transfer step, which only needs the conditions of the uniformity step; the second estimates the factors of the closed forms one by one. Since $h_j>\frac12$, we have $h_j/\lambda_j\le1/(1-\frac1q)$. For $j\ge8$ we have $j/q\le\frac1{32}$ and $j^2/q\le\frac14$. With $s=\lceil q/j\rceil$, the inequalities $(1+\frac1s)^s\ge2$ and $(1+\frac jq)^{-j}\ge1-\frac{j^2}q$ give $(1+\frac jq)^q\ge(1+\frac1s)^{j(s-1)}\ge2^j(1+\frac jq)^{-j}\ge\frac34\,2^j$, so $\nu_0\le\frac4{3q}$, $\omega_0\le\frac{11}{8jq}$ and $\bar\omega_0\le\frac1{5q}$. The conditions therefore hold: $\vartheta<q$, $\omega_0<1$, $\chi_1\le\frac{117}{28}\cdot\frac{32}{31}\,j<2^j$, and each of the four brackets exceeds $\frac12$ at $K=K_0$. Moreover

$$
\frac{a_j^+}{a_j^-}=\frac{\Gamma^+}{\Gamma^-}\cdot\frac{h_j}{\lambda_j}\cdot\frac{1+1/q}{(1-\omega_0)(1-j/q)(1-\bar\omega_0)}\le1+\frac{1.04\,j+3.6}{q}.
$$

Here $1/(1-j/q)\le1+\frac{32}{31}\cdot\frac jq$; the remaining factors together are at most $(1+x)^2\bigl(1+\frac x{100}\bigr)/\bigl((1-x)(1-\frac{11}{64}x)(1-\frac x5)\bigr)$ with $x=\frac1q$, and for $0\le x\le\frac1{256}$ this rational function is at most $1+3.41x$. The step on transfer to every $K$ gives $P_K<\frac54K+8$ for $K\ge16$, so $a_j^-\le\frac54$, $a_j^+-a_j^-\le\frac54\cdot\frac{1.04j+3.6}q$ and $a_j^+<\frac{67}{50}$. Hence $a_j^-K-8<P_K<a_j^+K+10$ for $K\ge29$: the slopes come arbitrarily close, and the additive constants do not depend on $j$. For $8\le j\le16$ the verification program computes the two slopes directly and checks the conditions and the second statement; for instance $a_{16}^->1.2345$ and $a_{16}^+<1.2349$.

The ratio step also gives the rate of convergence. For $K'>K\ge7$ it places $\frac{P_{K'}/K'}{P_K/K}$ between $\frac K{K+1}\bigl(1-\frac{\delta_*}{K+1}\bigr)\bigl(1-2^{-K}\bigr)$ and $\frac K{K-1}\cdot\frac1{1-\delta_*/K}$, and both differ from $1$ by less than $\frac{1+\delta_*}{K-1-\delta_*}=\frac{173}{28K-173}$: over a common denominator the two sides differ by a single positive term. Hence

$$
\Bigl\lvert\frac{P_{K'}}{K'}-\frac{P_K}K\Bigr\rvert<\frac{P_K}K\cdot\frac{173}{28K-173}\qquad(K'>K\ge7),
$$

and, by $P_K<\frac{6173}{5000}K+9$, the right-hand side is below $10/K$ for $K\ge50$: the rational sequence $P_K/K$ converges with an explicit rational error, and no real number is needed.

This determines the admissible slopes completely. For a rational number $a$ the following three statements are equivalent: (A) there is a rational $b$ such that $\sigma_1(n)/n\le aL+b$ for all $n\ge16$; (B) $P_K\le a\,\Theta_K$ for every integer $K\ge6$; (C) $\sigma_1(n)/n<aL+12$ for all $n\ge16$. Clearly (C) implies (A). Suppose (B) fails at some $K$, and put $a'=P_K/\Theta_K>a$. The lower side of the ratio gives $P_{K'}\ge a'(K'+1)$ for $K'>K$, so the construction of the step back to $L$ yields, for every $L\ge K+3$, an $n$ with $c(c(n))=L$ and $\sigma_1(n)/n\ge a'(L-1)\bigl(1-2^{-L+1}\bigr)\ge a'(L-2)$; since $a'>a$, every $b$ is exceeded and (A) fails. Suppose (B) holds. For $K\ge7$ we have $a\,\Theta_K\ge P_K>\frac{2469}{2000}\bigl(K-\frac{173}{28}\bigr)$, and $\bigl(K-\frac{173}{28}\bigr)/\Theta_K$ comes arbitrarily close to $1$, so $a\ge\frac{2469}{2000}$. If $a\ge\frac54$, then (C) follows from $\frac54L+11$. If $a<\frac54$, use $\sigma_1(n)/n<P_{L+1}\cdot\frac L{L-1}\le a\,\Theta_{L+1}\frac L{L-1}<aL+12$ for $L\ge40$, where $\Theta_{L+1}\frac L{L-1}-L=\bigl(\Theta_{L+1}-L-1\bigr)\frac L{L-1}+\frac{2L}{L-1}$ decreases in $L$ and is below $\frac{48}5$ at $L=40$, and $\frac54L+11\le aL+12$ for $L\le39$.

So the admissible slopes are exactly the rationals that are at least every $P_K/\Theta_K$: $\frac{6173}{5000}$ and every $a_j^+$ are admissible, no number below some $a_j^-$ is, and an admissible slope always works with the additive constant $12$. Classical analysis identifies the supremum of these lower bounds as $e^\gamma\log2$ (Mertens' third theorem; literature result, not formalized in this book). All additive constants above scale with $\delta_*=\frac{145}{28}$, the difference between the upper and lower bounds of $\mu_k$; the margins that the verification program finds on the primes below $2^{22}$ show that, for $2\le K<K'\le22$, the conclusion of the ratio step about $T_{K,K'}$ still holds with $\delta_*$ replaced by $\frac3{10}$. The difference is narrowed to $\frac{239}{500}$ below, and longer coefficient tables are shown to make it arbitrarily small. So for each fixed $\varepsilon>0$ the statement that $K\,\lvert P_{K'}/K'-P_K/K\rvert\le\varepsilon$ from some $K$ on has a proof by rational arithmetic alone; that it holds for every $\varepsilon$, which says that this quantity tends to zero, follows in the classical stack from the prime number theorem, see the second level in [C.13.1](#ou-red-line-one-canonical-sentence).

**Hand derivation (`ARGUED`) with interval recomputation (`CERT`).** The gap between the two bounds for $\mu_k$ can be narrowed. Chebyshev estimated the primes through integer combinations of factorials; with fractional steps in the combination, the same method gives bounds much closer together than those of the "prime sum" step, and they hold at every fine depth. Here $q$ may be any positive integer, with $m_p$ and $w(p)$ defined as before. For an integer $M\ge1$ write $\Upsilon_M=\sum_{p^q\le2^M}w(p)/(p-1)$, so that $\mu_k=\Upsilon_{q(k+1)}$ for $k\ge1$. For every positive integer $q$ and every integer $M\ge7q$,

$$
\frac Mq-\frac{261}{250}\ \le\ \Upsilon_M\ \le\ \Bigl(1+\frac1q\Bigr)\frac Mq-\frac{283}{500}.
$$

The two constants differ by $\varsigma=\frac{239}{500}$. At $M=q(k+1)$ this reads $k-\frac{11}{250}\le\mu_k\le\bigl(1+\frac1q\bigr)k+\frac1q+\frac{217}{500}$ for $k\ge6$. It yields the ratio at fine depth: for $K'>K\ge7$,

$$
\Bigl(1-\frac{\varsigma}K\Bigr)\bigl(1-2^{-K}\bigr)\ \le\ \frac{K\,P_{K'}}{K'\,P_K}\ \le\ \frac1{1-\varsigma/K},
\qquad\text{hence}\qquad
\bigl\lvert K\,P_{K'}-K'\,P_K\bigr\rvert\ \le\ K'\,P_K\Bigl(\frac{239}{500K-239}+2^{-K}\Bigr).
$$

With $P_K<\frac{6173}{5000}K+9$, both summands of $\bigl(\frac{6173}{5000}K+9\bigr)\bigl(\frac{239}{500K-239}+2^{-K}\bigr)$ decrease with $K$; the product is at most $1$ at $K=12$ and at most $\frac35$ at $K=466$. So $\lvert K\,P_{K'}-K'\,P_K\rvert\le K'$ for $K'>K\ge12$, and it is at most $\frac35K'$ for $K'>K\ge466$. Multiplied by $KK'$, the earlier rate of convergence gives $K'$ the coefficient $\bigl(\frac{6173}{5000}K+9\bigr)\frac{173}{28K-173}$, about $133$ at $K=7$ and about $7.63$ for large $K$.

*Reduction.* Logarithms here are to base $2$. For a positive rational $X$ and a rational $\frac ab$ with $b>0$, "$\log_2X\le\frac ab$" is a way of writing the integer fact $X^b\le2^a$; the derivation only adds such inequalities or multiplies them by positive rationals. Let $N$ be the largest integer with $N^q\le2^M$; then $N\ge2^7$ when $M\ge7q$. We have $p^q\le2^M$ exactly when $p\le N$, and $\log_2p\le w(p)<\log_2p+\frac1q$. Write $\mathcal S(N)=\sum_{p\le N}\frac{\log_2p}{p-1}$; then $\mathcal S(N)\le\Upsilon_M<\mathcal S(N)+\frac1q\sum_{p\le N}\frac1{p-1}$. For an odd prime $p$ the number $p-1$ is a positive even number not exceeding $N-1$, and $H_r\le\log_2r+1$, so $\sum_{p\le N}\frac1{p-1}\le1+\frac12H_r\le\log_2N$ for $N\ge4$, where $r=\lfloor\frac{N-1}2\rfloor\le\frac{N^2}8$. Moreover $\log_2N\le\frac Mq<\log_2(N+1)$. It therefore suffices to prove, for every integer $N\ge2^7$,

$$
\log_2(N+1)-\frac{261}{250}\ \le\ \mathcal S(N)\ \le\ \log_2N-\frac{283}{500}.
$$

*Factorials.* $\prod_{n=1}^{X-1}\bigl(1+\frac1n\bigr)^n=X^X/X!$. The binomial expansion gives $\bigl(1+\frac1n\bigr)^n\le\sum_{i\le16}\frac1{i!}+\frac{18}{17\cdot17!}$. By the inequality of arithmetic and geometric means, $\bigl(1+\frac1n\bigr)^n$ does not decrease with $n$ and $\bigl(1+\frac1n\bigr)^{n+1}$ does not increase, so every $\bigl(1+\frac1n\bigr)^{n+1}$ is at least $(1+10^{-7})^{10^7}$, which in turn is at least the sum of the first $17$ terms of its binomial expansion. Take $\varpi^+=\frac{189097}{131072}$ and $\varpi^-=\frac{756387}{524288}$: the $\log_2$ of the first upper bound is at most $\varpi^+$, and the $\log_2$ of that sum of $17$ terms is at least $\varpi^-$. Summing $n\log_2\bigl(1+\frac1n\bigr)\le\varpi^+$ and $n\log_2\bigl(1+\frac1n\bigr)\ge\varpi^--\log_2\frac{n+1}n$ over $n<X$ gives, for an integer $X\ge1$,

$$
X\log_2X-(X-1)\varpi^+\ \le\ \log_2X!\ \le\ X\log_2X-(X-1)\varpi^-+\log_2X .
$$

For a rational $y\ge1$ and $X=\lfloor y\rfloor$ this gives $y\log_2y-y\varpi^+-\log_2y\le\log_2X!\le y\log_2y-(y-2)\varpi^-+\log_2y$; the lower side uses $X\log_2\frac yX\le X\log_2\bigl(1+\frac1X\bigr)\le\varpi^+$ and $X>y-1$.

*Staircase.* Take rationals $\varrho_1,\dots,\varrho_{36}$ with $\sum_mm\,\varrho_m=36$ and put $\mathcal H(z)=\sum_m\varrho_m\lfloor mz\rfloor$. Then $\mathcal H(z)=0$ for $0\le z<\frac1{36}$, and $\mathcal H(z+1)=\mathcal H(z)+36$. $\mathcal H$ jumps only at fractions with denominator at most $36$; the interval $[\frac1{36},1)$ contains $395$ of them, written $z_1<\dots<z_{395}$, and we put $z_{396}=1$. The coefficients $\varrho^-$ used for the lower side satisfy $\mathcal H(z_i)\le36z_i$ at every $z_i$, and the coefficients $\varrho^+$ used for the upper side satisfy $\mathcal H(z_i)\ge36z_{i+1}$. $\mathcal H$ is constant on each $[z_i,z_{i+1})$, so for $\frac1{36}\le z<1$ the lower staircase satisfies $\mathcal H(z)\le36z$ and the upper staircase satisfies $36z\le\mathcal H(z)$. For $z\ge1$ use $\mathcal H(z+1)=\mathcal H(z)+36$ to pass to the fractional part of $z$: if it is at least $\frac1{36}$, both inequalities persist; if it is smaller, then $\mathcal H(z)=36\lfloor z\rfloor$, the lower staircase still satisfies $\mathcal H(z)\le36z$, and the upper one satisfies only $36z<\mathcal H(z)+1$. Legendre's formula $\log_2X!=\sum_{p^i\le X}\lfloor X/p^i\rfloor\log_2p$ and $\bigl\lfloor\lfloor mN/36\rfloor/p^i\bigr\rfloor=\lfloor mN/(36p^i)\rfloor$ give $\sum_m\varrho_m\log_2\lfloor mN/36\rfloor!=\sum_{p^i\le N}\mathcal H\bigl(\frac N{36p^i}\bigr)\log_2p$; the terms with $p^i>N$ vanish. Write $\mathcal T(N)=\sum_{p^i\le N}\frac{\log_2p}{p^i}$; then $N\,\mathcal T(N)=\sum_{p^i\le N}36\cdot\frac N{36p^i}\log_2p$. Comparing term by term, and noting that $\frac N{36p^i}\ge1$ means $p^i\le\frac N{36}$,

$$
\sum_m\varrho^-_m\log_2\Bigl\lfloor\frac{mN}{36}\Bigr\rfloor!\ \le\ N\,\mathcal T(N)\ \le\ \sum_m\varrho^+_m\log_2\Bigl\lfloor\frac{mN}{36}\Bigr\rfloor!+\sum_{p^i\le N/36}\log_2p .
$$

The denominators of both coefficient lists divide $2^{34}$, so after clearing denominators this compares integer powers of factorials with integer powers of primes.

*Main term and remainders.* Let $N\ge36$. Insert the factorial bounds into the last display with $y=mN/36$, using one side for positive coefficients and the other for negative ones. For a coefficient list write $\mathcal C=\sum_m\lvert\varrho_m\rvert$ and $\mathcal N=-\sum_{\varrho_m<0}\varrho_m\frac m{36}$, and put

$$
\eta^-=\sum_m\varrho^-_m\frac m{36}\log_2\frac m{36}-\varpi^+-(\varpi^+-\varpi^-)\,\mathcal N^-,\qquad
\eta^+=\sum_m\varrho^+_m\frac m{36}\log_2\frac m{36}-\varpi^-+(\varpi^+-\varpi^-)\,\mathcal N^+ .
$$

Since $\sum_m\varrho_m\frac m{36}=1$, this gives $\mathcal T(N)\ge\log_2N+\eta^--\mathcal C^-(\log_2N+2\varpi^+)/N$ and $\mathcal T(N)\le\log_2N+\eta^++\mathcal C^+(\log_2N+2\varpi^+)/N+\frac1N\sum_{p^i\le N/36}\log_2p$. Three estimates remain. By induction on $n$, $\prod_{p\le n}p\le4^{n-1}$ (for $n=2r+1$ the primes in $(r+1,2r+1]$ all divide $\binom{2r+1}r\le4^r$), so $\sum_{p\le n}\log_2p\le2n$. Each $p\le\sqrt y$ adds at most $\log_2y$ more, so $\sum_{p^i\le y}\log_2p\le2y+\lfloor\sqrt y\rfloor\log_2y$. Finally $\mathcal S(N)-\mathcal T(N)=\sum_{p\le N}\log_2p\sum_{p^i>N}p^{-i}$; split it according to whether $p\le\lfloor\sqrt N\rfloor$. In the first part each prime contributes at most $\frac2N\log_2p$, in total at most $\frac4{\lfloor\sqrt N\rfloor}$; the second part is $\sum\frac{\log_2p}{p(p-1)}$, which partial summation with $\sum_{p\le n}\log_2p\le2n$ bounds by $\frac4{\lfloor\sqrt N\rfloor}+\frac2{N-1}$. Hence $0\le\mathcal S(N)-\mathcal T(N)\le\frac8{\lfloor\sqrt N\rfloor}+\frac2{N-1}$.

*Assembly.* Let $N\ge2^{26}$ and $2^\nu\le N<2^{\nu+1}$. On this block each remainder above is at most a quantity that decreases with $\nu$; taking $\nu=26$,

$$
\mathcal S(N)-\log_2(N+1)\ \ge\ \eta^--\mathcal E^-,\qquad \mathcal S(N)-\log_2N\ \le\ \eta^++\frac1{18}+\mathcal E^+,
$$

where $\mathcal E^-=\bigl(27\,\mathcal C^-+2\varpi^+\mathcal C^-+\varpi^+\bigr)/2^{26}$ and $\mathcal E^+=\bigl(27\,\mathcal C^++2\varpi^+\mathcal C^+\bigr)/2^{26}+\frac{27}{6\cdot2^{13}}+\frac8{2^{13}}+\frac2{2^{26}-1}$; the $\frac1{18}$ comes from $\frac2{36}$. The `CERT` program checks the slopes of both coefficient lists and the $395$ staircase conditions exactly, checks $\varpi^\pm$, and obtains $\eta^--\mathcal E^-\ge-\frac{261}{250}$ and $\eta^++\frac1{18}+\mathcal E^+\le-\frac{283}{500}$ with margins of about $4\times10^{-4}$ and $9\times10^{-4}$. For $2^7\le N<2^{26}$, $\mathcal S$ is constant between consecutive primes, and the program checks both sides directly on all $3\,957\,779$ stretches. The condition $M\ge7q$ cannot be relaxed to $M\ge6q$: for $q=474$ and $M=2934$ we have $N=73$ and the upper side fails, which the program checks exactly.

*Ratio at fine depth.* Let $K'>K\ge7$. A prime $p$ satisfies $2^K\le p<2^{K'}$ exactly when $qK<m_p\le qK'$, and $\frac1{p-1}=\frac q{m_p}\cdot\frac{w(p)}{p-1}$ is an identity, so $T_{K,K'}=\sum_{m=qK+1}^{qK'}\frac qm\bigl(\Upsilon_m-\Upsilon_{m-1}\bigr)$: summing layer by layer loses no factor. Sum by parts in $m$: each $\Upsilon_m$ with $m>qK$ has a positive coefficient and $\Upsilon_{qK}$ a negative one; replacing each by the bound on the appropriate side gives

$$
H_{qK'}-H_{qK}-s\ \le\ T_{K,K'}\ \le\ \Bigl(1+\frac1q\Bigr)\bigl(H_{qK'}-H_{qK}\bigr)+s,\qquad s=\frac{q\varsigma+K}{qK+1}<1 .
$$

The rest follows the "ratio" step, with the products now taken over $m=qK+1,\dots,qK'$. Upper side: $\frac{P_{K'}}{P_K}\le E_\pi(T_{K,K'})\le\frac1{1-s}\prod_m\frac1{1-(1+\frac1q)\frac1m}$, where $\prod_m\frac m{m-1}=\frac{K'}K$ and, when $qK>K'-K$, the product of the remaining factors is at most $1/\bigl(1-\frac{K'-K}{qK}\bigr)$. Lower side: with $G=H_{qK'}-H_{qK}$ we have $E_{q(K'-K)}(G)\ge\prod_m\bigl(1+\frac1m\bigr)=\frac{qK'+1}{qK+1}$, hence $\frac{P_{K'}}{P_K}\ge\bigl(1-2^{-K}\bigr)(1-s)\frac{qK'+1}{qK+1}$ when $G\ge s$; when $G<s$ the right-hand side is below $1$ and the inequality holds as well. The quotient $P_{K'}/P_K$ does not depend on $q$, and $q$ can be arbitrarily large; then $s$ tends to $\varsigma/K$ and the two bounds tend to the two ends displayed. The program checks the two steps at finite $q$ and the two final ends on the actual primes.

The same argument applies to other lengths and other coefficient tables. Take an integer $\mathcal L\ge2$ and rationals $\varrho_1,\dots,\varrho_{\mathcal L}$ with $\sum_mm\,\varrho_m=\mathcal L$, and replace $36$ by $\mathcal L$ throughout: the staircase conditions are stated at the fractions in $[\frac1{\mathcal L},1)$ with denominator at most $\mathcal L$, the step on the main term and remainders holds as before for $N\ge\mathcal L$, and the extra term on the upper side, $\frac1N\sum_{p^i\le N/\mathcal L}\log_2p$, is at most $\frac2{\mathcal L}+\frac{\log_2N}{\sqrt{N\mathcal L}}$. The constants $\varpi^\pm$ can be taken arbitrarily close to $\log_2e$, and then the $\eta^\pm$ of a table tend to $\eta_\infty=\sum_m\varrho_m\frac m{\mathcal L}\log_2\frac m{\mathcal L}-\log_2e$. The limiting width of a pair of tables is $\mathcal W=\eta^+_\infty+\frac2{\mathcal L}-\eta^-_\infty$, where $\eta^\pm_\infty$ are the values of $\eta_\infty$ for the upper and the lower table. For every rational $\varsigma'>\mathcal W$ the same finite checks give a band of width $\varsigma'$ from some $N$ on; the starting point is computed from the remainders, and no segment has to be checked case by case. The step on the ratio at fine depth goes through with $\varsigma'$ in place of $\varsigma$ and the corresponding starting point in place of $K\ge7$, so from some $K$ on, for all $K'>K$, $\lvert K\,P_{K'}-K'\,P_K\rvert\le K'\,P_K\bigl(\frac{\varsigma'}{K-\varsigma'}+2^{-K}\bigr)$, where the factor of $K'$ is, from some $K$ on, below any given number larger than $\frac{6173}{5000}\varsigma'$. [Verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/narrow-band-certificate.py)

**Hand derivation (`ARGUED`).** The limiting width can be made arbitrarily small, with a rate: there are constants $c,C>0$ such that for every sufficiently large integer $\mathcal L$ there is a pair of tables of length $\mathcal L$ with

$$
\mathcal W\ \le\ C\exp\bigl(-c\,(\log\mathcal L)^{1/20}\bigr).
$$

Hence every positive width is proved by some pair of tables. Conversely, if every positive width has a pair of tables, these bands squeeze $\mathcal S(N)-\log_2N$ ever more tightly, so it converges; this direction uses only the finite checks of each pair. The proof of the first direction follows. It uses the frozen [`MediumPNT`](lean:D5/S3/Weil/PrimeNumberTheorem/MediumPNT.MediumPNT), that is, the prime number theorem with a remainder term.

*Construction.* Below, $\mu(j)$ is the Möbius function (written with parentheses; it is unrelated to the subscripted $\mu_k$), $\mathcal M(t)=\sum_{j\le t}\mu(j)/j$, $\mathcal M^\ast(x)=\sup_{t\ge x}\lvert\mathcal M(t)\rvert$, and $\log$ without a subscript is the natural logarithm. Read a table as a signed mass distribution $\sigma$ that puts mass $\varrho_m$ at $n=\mathcal L/m$. Put $\mathcal G_\sigma(y)=\int\{y/n\}\,d\sigma(n)$, where $\{\cdot\}$ is the fractional part. The normalization is $\int\frac{d\sigma}n=1$, and then $\mathcal G_\sigma(\mathcal Lz)=\mathcal Lz-\mathcal H(z)$, so the staircase condition on the lower side says $\mathcal G_\sigma(y)\ge0$ for $1\le y<\mathcal L$, and the one on the upper side says $\mathcal G_\sigma(y)\le0$. Start from a distribution $\sigma_\infty$ that is not on the grid: mass $\mu(j)$ at every integer $j\ge1$, together with the density $\mathcal M(t)\,dt$ on $[1,\infty)$. Its total mass on $[1,t]$ is $t\,\mathcal M(t)$, and for $y\ge1$ we have $\sum_{k\le y}\frac yk\,\mathcal M\bigl(\frac yk\bigr)=y\sum_{n\le y}\frac1n\sum_{i\mid n}\mu(i)=y$, that is, $\int\lfloor y/n\rfloor\,d\sigma_\infty(n)=y$: its staircase coincides with the line everywhere. Three steps turn it into a table; take the lower side. Truncation: keep only the part $\sigma_0$ with $n\le x_0=\lfloor\sqrt{\mathcal L}\rfloor$, and put $\phi=\int\frac{d\sigma_0}n-1$. For $y\le x_0$ we have $\mathcal G_{\sigma_0}(y)=\phi\,y$; for $y>x_0$ we have $\mathcal G_{\sigma_0}(y)=\phi\,y+\sum_{k<y/x_0}\bigl[\frac yk\,\mathcal M\bigl(\frac yk\bigr)-x_0\,\mathcal M(x_0)\bigr]$, and each bracket is at most $\frac{2y}k\,\mathcal M^\ast(x_0)$ in absolute value, so $\lvert\mathcal G_{\sigma_0}(y)\rvert\le y\bigl(\lvert\phi\rvert+2\mathcal M^\ast(x_0)\bigl(1+\log\frac y{x_0}\bigr)\bigr)$. Rounding: move every piece of mass to a neighbouring grid point $\mathcal L/m$, positive mass towards larger $n$ and negative mass towards smaller $n$. Moving a mass $a$ from $n$ to $n'$ changes $\mathcal G$ by $a\bigl(\lfloor y/n\rfloor-\lfloor y/n'\rfloor\bigr)-a\,y\bigl(\frac1n-\frac1{n'}\bigr)$, and the first term is nonnegative for the chosen direction; the grid spacing of $\frac1n$ is $\frac1{\mathcal L}$ and the total mass is at most $2x_0$ (because $\lvert\mathcal M\rvert\le1$, by the frozen [`abs_reciprocalSum_le_one`](lean:D5/S3/Arith/MoebiusLogarithmic/ReciprocalBound.abs_reciprocalSum_le_one)), so $\mathcal G$ drops by at most $\frac{2x_0}{\mathcal L}\,y$. Since $\mathcal M$ is a step function with rational values, the masses after the move are rational. Buffer: add mass $\Delta\,\mathcal L$ at $n=\mathcal L$, which adds $\Delta\,y$ to $\mathcal G$ on $0\le y<\mathcal L$. With a rational $\Delta\ge\lvert\phi\rvert+\frac{2x_0}{\mathcal L}+2\mathcal M^\ast(x_0)\bigl(1+\log\frac{\mathcal L}{x_0}\bigr)$ we get $\mathcal G\ge0$ for $1\le y<\mathcal L$; finally divide by $\int\frac{d\sigma}n$ to normalize, a number that is at least $\frac12$ for large $\mathcal L$. On the upper side both directions of the move and the sign of the buffer are reversed.

*Loss.* For $n\ge1$, $\int_1^\infty\{y/n\}\,y^{-2}dy=\frac{\log n+1-\gamma}n$, where $\gamma$ is Euler's constant. Summing over a table, $\log_2e\int_1^\infty\mathcal G_\sigma(y)\,y^{-2}dy=-\gamma\log_2e-\eta_\infty$. The limit of $\mathcal S(N)-\log_2N$ is $-\gamma\log_2e$ (see the next step), so the distance of the lower table from the limit is the left-hand side above, that of the upper table is $\frac2{\mathcal L}$ minus its own left-hand side, and $\mathcal W$ is the sum of the two. For $\sigma_0$, $\int_1^\infty\mathcal G_{\sigma_0}(y)\,y^{-2}dy=\mathcal M(x_0)(\log x_0+1-\gamma)-\int_{x_0}^\infty\mathcal M(t)(\log t-\gamma)\frac{dt}t$; this uses $\int_1^\infty\mathcal M(t)\frac{dt}t=1$ and $\int_1^\infty\mathcal M(t)\log t\,\frac{dt}t=\gamma$, which come from the value and the derivative at $s=1$ of $\int_1^\infty\mathcal M(t)\,t^{-s}dt=\frac1{(s-1)\zeta(s)}$. Rounding changes this integral by at most $\frac{2x_0}{\mathcal L}(\log(2x_0)+1)$, and the buffer increases it by $\Delta(\log\mathcal L+1-\gamma)$. Altogether $\mathcal W$ is at most a constant multiple of the sum of $\mathcal M^\ast(x_0)(\log\mathcal L)^2$, $\int_{x_0}^\infty\mathcal M^\ast(t)(\log t+1)\frac{dt}t$ and $\frac{x_0}{\mathcal L}\log\mathcal L$.

*Rate.* The frozen [`MediumPNT`](lean:D5/S3/Weil/PrimeNumberTheorem/MediumPNT.MediumPNT) gives a constant $c_\ast>0$ with $\psi(x)-x=O\bigl(x\,e^{-c_\ast(\log x)^{1/10}}\bigr)$. Partial summation gives $\mathcal T(y)=\log_2y-\gamma\log_2e+R(y)$ with $R(y)=O\bigl(e^{-c'(\log y)^{1/10}}\bigr)$, the constant term being identified from the expansion of $\zeta$ at $s=1$; since $\mathcal S-\mathcal T$ tends to zero, the limit of $\mathcal S(N)-\log_2N$ is $-\gamma\log_2e$ as well. The identity $\mu(n)\log n=-\sum_{d\mid n}\mu(d)\Lambda(n/d)$, with $\Lambda$ the von Mangoldt function, gives $\mathcal M(x)(\log x-\gamma)=-\log2\sum_{d\le x}\frac{\mu(d)}d\,R\bigl(\frac xd\bigr)$. Split the right-hand side at $d\le x/U$ with $U=e^{\sqrt{\log x}}$: the first part is at most $(\log x+1)\sup_{y\ge U}\lvert R(y)\rvert$ in absolute value; in the second part write $R$ back by its definition, interchange the sums and sum by parts, which bounds it by $O(\log U)$ times $\mathcal M^\ast(x/U)$. Hence $\mathcal M^\ast(x)$ is at most a constant multiple of $\sup_{y\ge U}\lvert R(y)\rvert$ plus $O\bigl((\log x)^{-1/2}\bigr)$ times $\mathcal M^\ast(x/U)$; iterating about $\frac12\sqrt{\log x}$ times gives $\mathcal M^\ast(x)=O\bigl(e^{-c''(\log x)^{1/20}}\bigr)$. With $x_0=\lfloor\sqrt{\mathcal L}\rfloor$ the three terms of the previous step are all $O\bigl(e^{-c(\log\mathcal L)^{1/20}}\bigr)$.

*What the rate means.* For a pair of tables of length $\mathcal L$ and an integer $N\ge2$, the step on the main term and remainders reads, as $\varpi^\pm$ tend to $\log_2e$, $\bigl\lvert\mathcal T(N)-\log_2N+\gamma\log_2e\bigr\rvert\le\mathcal W+\frac{\mathcal C(\log_2N+3)}N+\frac{\log_2N}{\sqrt{N\mathcal L}}$, with $\mathcal C$ the larger of the two tables' values; the limit lies between the bounds given by the two tables, so the distance of each table from the limit is at least zero and at most $\mathcal W$. It also holds for $N<\mathcal L$: in the terms with $y=mN/\mathcal L<1$ we have $\lfloor y\rfloor!=1$, while $y\log_2y-y\varpi^+\le0\le y\log_2y-(y-2)\varpi^-$ for $0<y<1$; the extra term on the upper side is then zero. So the way the tables grow with their length decides which remainder term they prove. Let $A,B\ge0$ and $0<\theta\le1$, and suppose that from some $X$ on every interval $[X,2X]$ contains a length $\mathcal L$ carrying a pair of tables with $\mathcal W\le A\,\mathcal L^{-\theta}$ and $\mathcal C\le\mathcal L^B$. For a given $N$, taking such an $\mathcal L$ at $X=N^{1/(B+\theta)}$ (it may exceed $N$) gives $\mathcal T(N)-\log_2N+\gamma\log_2e=O\bigl(N^{-h}\log N\bigr)$ with $h=\frac\theta{B+\theta}$. For $h<1$, partial summation gives $\psi(x)-x=O\bigl(x^{1-h}\log x\bigr)$, so the right-hand side of $-\frac{\zeta'}{\zeta}(s)-\frac s{s-1}=s\int_1^\infty(\psi(x)-x)\,x^{-s-1}dx$ is holomorphic in $\operatorname{Re}s>1-h$, and $\zeta$ has no zeros in that half-plane.

*Envelope.* The loss of a table reduces to the oscillation of $t\,\mathcal M(t)$ on the grid. Put $\mathcal V(t)=t\,\mathcal M(t)$ for $t\ge1$ and $\mathcal V(t)=0$ for $t<1$; for a normalized table let $\mathcal F_\sigma(t)$ be the total mass of $\sigma$ on $[1,t]$. We have $\int\lfloor y/n\rfloor\,d\sigma(n)=\sum_{k\ge1}\mathcal F_\sigma(y/k)$, and the construction step already gave $\sum_{k\ge1}\mathcal V(y/k)=y$, so for $y\ge1$

$$
\mathcal G_\sigma(y)\ =\ \sum_{k\ge1}\Bigl[\mathcal V\Bigl(\frac yk\Bigr)-\mathcal F_\sigma\Bigl(\frac yk\Bigr)\Bigr].
$$

For $y<\mathcal L$ the right-hand side involves $\mathcal F_\sigma(t)$ only at $t<\mathcal L$, and the mass $\varrho_1$ at $n=\mathcal L$ does not enter. So the staircase condition on the upper side holds as soon as $\mathcal F_\sigma(t)\ge\mathcal V(t)$ for $1\le t<\mathcal L$, and the one on the lower side as soon as $\mathcal F_\sigma(t)\le\mathcal V(t)$. The function $\mathcal F_\sigma$ is constant on each $\bigl[\frac{\mathcal L}{m+1},\frac{\mathcal L}m\bigr)$. For $1\le m<\mathcal L$ let $\mathcal V^+_m$ and $\mathcal V^-_m$ be the supremum and the infimum of $\mathcal V$ on the closed interval $\bigl[\frac{\mathcal L}{m+1},\frac{\mathcal L}m\bigr]$; between consecutive integers $\mathcal V$ is a linear function with rational coefficients, so both are rational. The upper table makes $\mathcal F_\sigma$ equal to $\mathcal V^+_m$ on the $m$-th interval: $\varrho_{\mathcal L}=\mathcal V^+_{\mathcal L-1}$, $\varrho_m=\mathcal V^+_{m-1}-\mathcal V^+_m$ for $2\le m<\mathcal L$, and $\varrho_1$ is chosen so that $\sum_mm\,\varrho_m=\mathcal L$. The lower table uses $\mathcal V^-_m$. Put $\mathcal A_{\mathcal L}=\sum_{m<\mathcal L}\bigl(\mathcal V^+_m-\mathcal V^-_m\bigr)$, the sum of the oscillations over the intervals. This pair of tables satisfies

$$
\mathcal W\ \le\ \frac{3+4\,(1+\log\mathcal L)\,\mathcal A_{\mathcal L}}{\mathcal L},\qquad\mathcal C\ \le\ 3+4\,\mathcal A_{\mathcal L}.
$$

Coefficient sum: two neighbouring closed intervals share an endpoint, so for $2\le m<\mathcal L$ the value $\lvert\varrho_m\rvert$ is at most the sum of the oscillations on the $(m-1)$-th and the $m$-th interval; $\mathcal V(1)=1$ lies in the $(\mathcal L-1)$-th interval, so $\lvert\varrho_{\mathcal L}\rvert$ is at most $1$ plus the oscillation there; $\sum_{m\ge2}m\,\varrho_m=\mathcal V^\pm_1+\sum_{m<\mathcal L}\mathcal V^\pm_m$, and comparing with $\sum_{m<\mathcal L}\mathcal V(\mathcal L/m)=\mathcal L-1$ gives $\lvert\varrho_1\rvert\le1+\lvert\mathcal V^\pm_1\rvert+\mathcal A_{\mathcal L}$, where $\lvert\mathcal V^\pm_1\rvert$ is at most $\lvert\mathcal V(\mathcal L)\rvert$ plus the oscillation on the first interval and $\lvert\mathcal V(\mathcal L)\rvert\le1+\mathcal A_{\mathcal L}$ (go from $\mathcal V(1)=1$ to $\mathcal L$ through the shared endpoints of neighbouring intervals). Altogether, the terms with $m\ge2$ add up to at most $1+2\mathcal A_{\mathcal L}$ minus the oscillation on the first interval, and $\lvert\varrho_1\rvert$ is at most $2+2\mathcal A_{\mathcal L}$ plus that oscillation. Width: $\mathcal G_\sigma(y+\mathcal L)=\mathcal G_\sigma(y)$ and $\mathcal G_\sigma(y)=y$ for $0\le y<1$, so $\int_1^\infty\mathcal G_\sigma(y)\,y^{-2}dy=\sum_{k\ge0}\int_1^{\mathcal L}\mathcal G_\sigma(y)\,(y+k\mathcal L)^{-2}dy+\sum_{k\ge1}\int_0^1y\,(y+k\mathcal L)^{-2}dy$; the second sum lies between $0$ and $\frac{\zeta(2)}{2\mathcal L^2}$, and the first is at most $(1+\zeta(2))\int_1^{\mathcal L}\lvert\mathcal G_\sigma(y)\rvert\,y^{-2}dy$ in absolute value. Substituting $t=y/k$ in the identity above, $\int_1^{\mathcal L}\lvert\mathcal G_\sigma(y)\rvert\,y^{-2}dy\le\sum_{k\le\mathcal L}\frac1k\int_1^{\mathcal L}\lvert\mathcal V-\mathcal F_\sigma\rvert\,t^{-2}dt\le(1+\log\mathcal L)\int_1^{\mathcal L}\lvert\mathcal V-\mathcal F_\sigma\rvert\,t^{-2}dt$. On each interval $\int t^{-2}dt=\frac1{\mathcal L}$, and the functions $\mathcal F_\sigma$ of the two tables differ by $\mathcal V^+_m-\mathcal V^-_m$ on the $m$-th interval, so the last integrals of the two tables add up to at most $\mathcal A_{\mathcal L}/\mathcal L$. Inserting this into the distances of the two tables from the limit in the loss step, $\mathcal W\le\frac2{\mathcal L}+\log_2e\,\bigl[(1+\zeta(2))(1+\log\mathcal L)\frac{\mathcal A_{\mathcal L}}{\mathcal L}+\frac{\zeta(2)}{2\mathcal L^2}\bigr]$, and $\log_2e\,(1+\zeta(2))<4$, while $\log_2e\,\frac{\zeta(2)}{2\mathcal L^2}<\frac1{\mathcal L}$ for $\mathcal L\ge2$.

*Lower bound.* Conversely, the width is never below a fixed multiple of $\mathcal L^{-1/2}$, and the coefficient sum cannot be small together with the width: for $\mathcal L\ge1000$, every pair of tables of length $\mathcal L$ satisfies $\mathcal W\ge\frac1{45\sqrt{\mathcal L}}$ and $\mathcal C\,\mathcal W\ge\frac1{700}$. Hence the numbers $\theta$ and $B$ of the step on what the rate means must satisfy $\theta\le\frac12$ and $B\ge\theta$, so that $h=\frac\theta{B+\theta}\le\frac12$: the remainder exponent read off from tables never exceeds $\frac12$, and this does not use the zeros of $\zeta$. Proof: for every normalized table, Möbius inversion turns the identity of the envelope step around, $\mathcal V(t)-\mathcal F_\sigma(t)=\sum_{d\le t}\mu(d)\,\mathcal G_\sigma(t/d)$ for $1\le t<\mathcal L$. For a real number $X$ with $X\ge32$ and $2X\le\mathcal L$ put $\mathcal I_\sigma(X)=\int_X^{2X}\lvert\mathcal V-\mathcal F_\sigma\rvert\,t^{-2}dt$. Substituting $t=dy$ term by term, $\mathcal I_\sigma(X)\le\int_1^{2X}\lvert\mathcal G_\sigma(y)\rvert\,y^{-2}\Bigl(\sum_{X\le dy<2X}\frac1d\Bigr)dy$, the sum in brackets being over integers $d\ge1$. This sum is at most $1$: put $z=X/y$, so that $d$ runs over the integers of $[z,2z)$; for $z\le3$, listing the cases $z$ in $(0,\frac12]$, $(\frac12,1]$, $(1,\frac32]$, $(\frac32,2]$, $(2,\frac52]$, $(\frac52,3]$ gives the sums $0$, $1$, $\frac12$, $\frac56$, $\frac7{12}$, $\frac{47}{60}$ in turn; for $z>3$, since $\frac1d\le\int_{d-1/2}^{d+1/2}\frac{dt}t$, the sum is at most $\log\frac{2z+1/2}{z-1/2}<\log\frac{13}5<1$. Hence $\mathcal I_\sigma(X)\le\int_1^{\mathcal L}\lvert\mathcal G_\sigma(y)\rvert\,y^{-2}dy$. Integrating only over the stretch $[X,2X)$ keeps the sum of the $\frac1d$ attached to each $y$ bounded, which is why no $\log\mathcal L$ appears here. By the decomposition of $\int_1^\infty\mathcal G_\sigma\,y^{-2}dy$ in the envelope step, the distance of a lower table from the limit is at least $\log_2e\int_1^{\mathcal L}\lvert\mathcal G_\sigma\rvert\,y^{-2}dy$, and so is that of an upper table (using $\frac2{\mathcal L}\ge\log_2e\,\frac{\zeta(2)}{2\mathcal L^2}$); so each table is at distance at least $\log_2e\cdot\mathcal I_\sigma(X)$ from the limit, and $\log_2e>\frac{36}{25}$. The width $\mathcal W$ is the sum of the distances of the two tables from the limit, and the $\mathcal C$ of the statement is the larger of the two; from here on $\mathcal C$ is the sum of the absolute values of the coefficients of the table under discussion. It suffices to prove for each table that $\mathcal I_\sigma(X)\ge\frac1{125\sqrt{\mathcal L}}$ at $X=2\sqrt{\mathcal L}$, and that $\mathcal C\,\mathcal I_\sigma(X)\ge\frac1{2000}$ for one such $X$; each table is then at distance at least $\frac1{90\sqrt{\mathcal L}}$ from the limit, this distance times the $\mathcal C$ of the table is at least $\frac1{1400}$, and adding the two tables gives the two bounds stated. Let $j\ge2$ be a squarefree integer, and let $a_j$ be the sum of the absolute values of the masses of $\sigma$ inside the open interval $(j-\frac12,j+\frac12)$. For $0<u<\frac12$ we have $\mathcal V(j+u)-\mathcal V(j-u)=\mu(j)+u\bigl(\mathcal M(j)+\mathcal M(j-1)\bigr)$, which is at least $1-2u$ in absolute value because $\lvert\mathcal M\rvert\le1$, while $\mathcal F_\sigma(j+u)-\mathcal F_\sigma(j-u)$ is at most $a_j$ in absolute value; so the values of $\lvert\mathcal V-\mathcal F_\sigma\rvert$ at $j+u$ and at $j-u$ add up to at least $1-2u-a_j$, and integrating over $u$ from $0$ to $\frac12$ gives $\int_{j-1/2}^{j+1/2}\lvert\mathcal V-\mathcal F_\sigma\rvert\,dt\ge\frac14-\frac{a_j}2$. Let $X\ge32$ be real with $2X\le\mathcal L$, and let $\mathcal N(X)$ be the number of squarefree integers in $[X+\frac12,2X-\frac12]$; the open intervals of these integers are pairwise disjoint and lie in $(X,2X)$. This stretch contains at least $X-2$ integers, of which at most $\sum_{p\le\sqrt{2X}}\bigl(\frac{X-1}{p^2}+1\bigr)$ are divisible by the square of a prime. Here $\sum_pp^{-2}<\frac14+\frac19+\frac1{25}+\frac1{49}+\frac1{20}<\frac{12}{25}$: the terms with $p\ge11$ add up to at most $\sum_{k\ge5}(2k+1)^{-2}<\int_{9/2}^\infty(2x+1)^{-2}dx=\frac1{20}$. There are at most $\frac12\sqrt{2X}$ primes up to $\sqrt{2X}$: we have $\sqrt{2X}\ge8$, every prime other than $2$ is odd, and $1$ and $9$ are not primes. Hence $\mathcal N(X)\ge\frac{13}{25}X-\sqrt{X/2}-2$. Adding the integrals over the various $j$ and using $t^{-2}\ge(2X)^{-2}$ gives two bounds. First, at most $\frac{\mathcal L}{2X}+1$ grid points $\mathcal L/m$ lie in $(X,2X)$, each in at most one open interval, and $a_j=0$ on an open interval without grid points, so $\mathcal I_\sigma(X)\ge\frac1{16X^2}\bigl(\mathcal N(X)-\frac{\mathcal L}{2X}-1\bigr)$. Second, the $a_j$ add up to at most $\mathcal C$, so $\mathcal I_\sigma(X)\ge\frac1{16X^2}\bigl(\mathcal N(X)-2\,\mathcal C\bigr)$. In the first bound take $X=2\sqrt{\mathcal L}$ (for $\mathcal L\ge1000$ it satisfies $X\ge32$ and $2X\le\mathcal L$): the bracket is at least $\frac{79}{100}\sqrt{\mathcal L}-\mathcal L^{1/4}-3$, and for $\mathcal L\ge1000$ we have $\mathcal L^{1/4}<\frac{18}{100}\sqrt{\mathcal L}$ and $3<\frac{19}{200}\sqrt{\mathcal L}$, so the bracket exceeds $\frac{103}{200}\sqrt{\mathcal L}$ and $\mathcal I_\sigma(X)>\frac{103}{12800\sqrt{\mathcal L}}>\frac1{125\sqrt{\mathcal L}}$. Finally, $\sum_mm\,\varrho_m=\mathcal L$ gives $\mathcal C\ge1$; in the second bound take $X=\max(32,8\,\mathcal C)$. Suppose $2X\le\mathcal L$. If $\mathcal C\ge4$ then $X=8\,\mathcal C$ and $\mathcal N(X)-2\,\mathcal C\ge\frac{54}{25}\mathcal C-2\sqrt{\mathcal C}-2\ge\frac{33}{50}\mathcal C$, so $\mathcal C\,\mathcal I_\sigma(X)\ge\frac{33}{51200}>\frac1{2000}$; if $\mathcal C<4$ then $X=32$ and $\mathcal N(32)\ge\frac{266}{25}$, and on $1\le\mathcal C\le4$ the product $\mathcal C\bigl(\frac{266}{25}-2\,\mathcal C\bigr)$ is at least the smaller of its two endpoint values, namely $\frac{216}{25}$, so $\mathcal C\,\mathcal I_\sigma(32)\ge\frac{216}{25\cdot16384}>\frac1{2000}$. If instead $2X>\mathcal L$, then $X=8\,\mathcal C$ and $\mathcal C>\frac{\mathcal L}{16}$, and the bound $\frac1{125\sqrt{\mathcal L}}$ already proved at $2\sqrt{\mathcal L}$ gives $\mathcal C\,\mathcal I_\sigma>\frac{\sqrt{\mathcal L}}{2000}>\frac1{2000}$ there.

*The critical-line level.* The Riemann hypothesis is the [frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis). Two of its consequences are used below, each for every $\varepsilon>0$. The first has a frozen source: the nontrivial zeros lie on the critical line and the trivial zeros have negative real part, so $\zeta$ does not vanish for $\operatorname{Re}s>\frac12$, $s\ne1$; with $\theta=\frac12$, [`ordinary_mobius_prefix_of_zero_free`](lean:D5/S3/Weil/ZetaPntBounds/MobiusShortAverage.ordinary_mobius_prefix_of_zero_free) then gives a constant $D$ such that $\bigl\lvert\sum_{j\le N}\mu(j)\bigr\rvert\le D\,N^{1/2+\varepsilon}$ for all integers $N\ge1$. The second is a literature result, not formalized in this book: $\frac1{\zeta(s)}=O\bigl((1+\lvert\operatorname{Im}s\rvert)^\varepsilon\bigr)$ uniformly in $\operatorname{Re}s\ge\frac12+\varepsilon$; see the chapter of Titchmarsh's *The Theory of the Riemann Zeta-function* on consequences of the Riemann hypothesis. By partial summation, together with $\mathcal M(t)\to0$ from the step on the rate, the first one gives $\mathcal M(x)=O(x^{-1/2+\varepsilon})$; this is the form meant by the first estimate below. The first estimate alone already gives $\mathcal A_{\mathcal L}=O(\mathcal L^{2/3+\varepsilon})$: by the first step of the proof below, the intervals with $m\ge\sqrt{\mathcal L}$ contribute at most $3\sqrt{\mathcal L}$; for $m<\sqrt{\mathcal L}$ the $m$-th interval has length $\frac{\mathcal L}{m(m+1)}$, and the oscillation on it is at most $2\sup\lvert\mathcal V\rvert=O\bigl((\mathcal L/m)^{1/2+\varepsilon}\bigr)$ and also at most $\frac{2\mathcal L}{m(m+1)}+1$, because slopes and jumps are at most $1$ in absolute value; use the former bound for $m\le\mathcal L^{1/3}$ and the latter for the remaining $m$, and both parts are $O(\mathcal L^{2/3+\varepsilon})$. For all sufficiently large $\mathcal L$ the envelope tables then have $\mathcal W\le\mathcal L^{-1/3+2\varepsilon}$ and $\mathcal C\le\mathcal L^{2/3+2\varepsilon}$, so $h$ can be any number below $\frac13$; this step uses no literature result: its inputs are the frozen declarations above and the hand derivations of this subsection. The two estimates together give: for every $\varepsilon>0$, every sufficiently large $\mathcal L$ satisfies $\mathcal A_{\mathcal L}\le\mathcal L^{1/2+\varepsilon}$. The envelope tables then have $\mathcal W\le\mathcal L^{-1/2+2\varepsilon}$ and $\mathcal C\le\mathcal L^{1/2+2\varepsilon}$, so $h$ can be any number below $\frac12$; together with the lower bound, for all sufficiently large $\mathcal L$ the infimum of the widths of pairs of tables of length $\mathcal L$ lies between $\frac1{45\sqrt{\mathcal L}}$ and $\mathcal L^{-1/2+2\varepsilon}$, and the supremum of the exponents read off from tables is $\frac12$. Conversely, suppose that for every $\varepsilon>0$, from some $X$ on, every $[X,2X]$ contains a length $\mathcal L$ carrying a pair of tables with $\mathcal W\le\mathcal L^{-1/2+\varepsilon}$ and $\mathcal C\le\mathcal L^{1/2+\varepsilon}$; then $h=\frac12-\varepsilon$, $\zeta$ has no zeros in $\operatorname{Re}s>\frac12$, and [`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh) turns this into the Riemann hypothesis. So the following three statements are interderivable: the Riemann hypothesis; for every $\varepsilon>0$, every sufficiently large $\mathcal L$ carries such a pair of tables; for every $\varepsilon>0$, from some $X$ on, every $[X,2X]$ contains an $\mathcal L$ carrying such a pair of tables. The direction from the Riemann hypothesis to the tables depends on the second estimate, which is a literature result. Here is the proof of that direction. The intervals with $m\ge\sqrt{\mathcal L}$ all lie in $t\le\sqrt{\mathcal L}$: the slope of $\mathcal V$ and its jumps at the integers are at most $1$ in absolute value, and each integer lies in at most two of the closed intervals, so their oscillations add up to at most $3\sqrt{\mathcal L}$. Now take the intervals with $m<\sqrt{\mathcal L}$ and group them by $M\le m<2M$, where $M$ is a power of $2$; the letters $M$, $F$, $r$, $u$, $n$ are local to this step and unrelated to quantities of the same name above. The intervals of one group all lie in $[\frac{\mathcal L}{2M},\frac{\mathcal L}M]$, each is longer than $\frac{\mathcal L}{4M^2}$, and the ratio of two points of the same interval lies in $[\frac M{M+1},\frac{M+1}M]$. For $r>0$ put $F(r)=\sup_u\lvert\mathcal V(ur)-\mathcal V(r)\rvert$, with $u$ running over $[\frac M{M+1},\frac{M+1}M]$; since $\mathcal V$ is right-continuous, the supremum may be taken over countably many $u$, so $F$ is measurable. The oscillation on the $m$-th interval is at most $2F(r)$ for any point $r$ of that interval; squaring this inequality, averaging over $r$ in the interval and summing over the group shows that the squares of the oscillations of the group add up to at most $\frac{16M^2}{\mathcal L}\int_0^{\mathcal L/M}F(r)^2dr$. This integral is estimated next. Let $\frac M{M+1}\le u_1<u_2\le\frac{M+1}M$ and $\delta=u_2-u_1$, and for real $x>0$ put $f(x)=\mathcal V(u_2x)-\mathcal V(u_1x)$. The integral of the loss step gives $\int_0^\infty f(x)\,x^{-s-1}dx=\frac{u_2^s-u_1^s}{(s-1)\zeta(s)}$ for $\operatorname{Re}s>1$; by the first estimate the left-hand side converges absolutely in $\operatorname{Re}s>\frac12$, and by the critical-line theorem the right-hand side is holomorphic there, so the equality holds on the line $\operatorname{Re}s=\frac12+\varepsilon$, and Plancherel's identity gives $\int_0^\infty\lvert f(x)\rvert^2x^{-2-2\varepsilon}dx=\frac1{2\pi}\int\bigl\lvert\frac{u_2^s-u_1^s}{(s-1)\zeta(s)}\bigr\rvert^2\lvert ds\rvert$, the integral being taken along this line. By $\lvert u_2^s-u_1^s\rvert\le\min\bigl(2u_2^{1/2+\varepsilon},\,\lvert s\rvert\,\delta\,u_1^{-1/2+\varepsilon}\bigr)$, $\frac12\le u_1<u_2\le2$ and the second estimate, splitting at $\lvert\operatorname{Im}s\rvert=\frac1\delta$, the right-hand side is $O(\delta^{1-2\varepsilon})$ with a constant depending only on $\varepsilon$; hence $\int_0^{\mathcal L/M}\lvert f(x)\rvert^2dx=O\bigl((\mathcal L/M)^{2+2\varepsilon}\delta^{1-2\varepsilon}\bigr)$. The function $F$ is controlled by repeated bisection: the interval $[\frac M{M+1},\frac{M+1}M]$ is shorter than $\frac2M$; bisect it $n$ times, where $n$ is the least integer with $2^n\ge2\mathcal L$, so that $n\le\log_2\mathcal L+2$ and every piece has length less than $1$ after multiplication by $\frac{\mathcal L}M$; for $r\le\frac{\mathcal L}M$, the increment from $\frac{Mr}{M+1}$ to any point of $[\frac{Mr}{M+1},\frac{(M+1)r}M]$ is a sum of increments over at most one piece of each level, plus the increment over a remaining stretch of length less than $1$, which is at most $2$ in absolute value. Writing $f_{i,k}$ for the function $f$ of the $k$-th piece of level $i$, we get $F(r)\le2\sum_i\max_k\lvert f_{i,k}(r)\rvert+4$, and $\bigl(\sum_i\max_k\lvert f_{i,k}\rvert\bigr)^2\le n\sum_{i,k}\lvert f_{i,k}\rvert^2$. Level $i$ has $2^i$ pieces, each shorter than $\frac2{M2^i}$, so the integrals $\int_0^{\mathcal L/M}\lvert f_{i,k}(r)\rvert^2dr$ of one level add up to $O\bigl(2^i(\mathcal L/M)^{2+2\varepsilon}(M2^i)^{-1+2\varepsilon}\bigr)$, which is $O\bigl(\mathcal L^{2+4\varepsilon}M^{-3}\bigr)$ because $2^i<4\mathcal L$; summing over the levels, and noting that $\frac{\mathcal L}M<\mathcal L^2M^{-3}$ when $M^2<\mathcal L$, we get $\int_0^{\mathcal L/M}F(r)^2dr=O\bigl(\mathcal L^{2+5\varepsilon}M^{-3}\bigr)$, so the squares of the oscillations of the group add up to $O\bigl(\mathcal L^{1+5\varepsilon}M^{-1}\bigr)$. The group has at most $M$ intervals, so by the Cauchy–Schwarz inequality its oscillations add up to $O\bigl(\mathcal L^{1/2+3\varepsilon}\bigr)$; $M$ takes at most $\log_2\mathcal L$ values, so $\mathcal A_{\mathcal L}=O\bigl(\mathcal L^{1/2+4\varepsilon}\bigr)$, and replacing $\varepsilon$ by $\frac\varepsilon5$ gives the bound as stated. Nothing in the proof is averaged over $\mathcal L$; what is averaged is the reference point $r$ inside each interval. Upstream also has a rational criterion with both directions frozen, built on the same $\mathcal M$: with $\Delta_j=\mathcal M(j)-\mathcal M(\lfloor j/2\rfloor)$, [`riemannHypothesis_iff_cofinal_energy_pow`](lean:D5/S3/Weil/ZetaPntBounds/FiniteDyadicMobiusEnergy.riemannHypothesis_iff_cofinal_energy_pow) says that the Riemann hypothesis holds if and only if for every positive integer $k$ and every natural number $N$ there is an integer $P\ge N$ with $\bigl(\sum_{1\le j<P}\Delta_j^2\bigr)^k\le P$. The equivalence is a theorem on the classical stack, and its right-hand side uses rational arithmetic only.

*Zero moments.* A zero of $\zeta$ raises the constant of the lower bound more than tenfold, and the result holds for every $\mathcal L\ge2$. For $\operatorname{Re}s>1$, partial summation gives $\zeta(s)=\frac s{s-1}-s\int_1^\infty\{u\}\,u^{-s-1}du$; the right-hand side is holomorphic in $\operatorname{Re}s>0$, so the identity holds there as well. Hence, for real $n\ge1$ and $\operatorname{Re}s>0$, $s\ne1$, we have $\int_1^\infty\{y/n\}\,y^{-s-1}dy=\frac1{(s-1)n}-\frac{\zeta(s)}{s\,n^s}$; as $s\to1$ this becomes the integral of the loss step. Let $\zeta(\rho)=0$ with $0<\operatorname{Re}\rho<1$. Then the second term vanishes, and integrating over a normalized table gives

$$
\int_1^\infty\mathcal G_\sigma(y)\,y^{-\rho-1}dy\ =\ \frac1{\rho-1}.
$$

The right-hand side does not depend on the table. Write $\zeta(s,x)=\sum_{k\ge0}(k+x)^{-s}$ for the Hurwitz zeta function, and put $x_u=u/\mathcal L$ for $1\le u<\mathcal L$ and $x_u=1+u/\mathcal L$ for $0\le u<1$. Applying the decomposition by the period $\mathcal L$ from the envelope step to $y^{-\rho-1}$ and to $y^{-2}$ gives $\int_1^\infty\mathcal G_\sigma\,y^{-\rho-1}dy=\mathcal L^{-\rho-1}\int_0^{\mathcal L}\mathcal G_\sigma(u)\,\zeta(\rho+1,x_u)\,du$ and $\int_1^\infty\lvert\mathcal G_\sigma\rvert\,y^{-2}dy=\mathcal L^{-2}\int_0^{\mathcal L}\lvert\mathcal G_\sigma(u)\rvert\,\zeta(2,x_u)\,du$; for $\mathcal L\ge2$ we have $0<x_u\le\frac32$. Let $\kappa_\rho$ be the infimum of $\zeta(2,x)/\lvert\zeta(\rho+1,x)\rvert$ over $0<x\le\frac32$. Since $\lvert\zeta(\rho+1,x)\rvert\le\zeta(1+\operatorname{Re}\rho,x)$ and the ratio tends to infinity as $x\to0$, $\kappa_\rho$ is positive. Taking absolute values in the identity above gives

$$
\int_1^\infty\lvert\mathcal G_\sigma\rvert\,y^{-2}dy\ \ge\ \frac{\kappa_\rho\,\mathcal L^{\operatorname{Re}\rho-1}}{\lvert\rho-1\rvert}.
$$

For $\mathcal L\ge2$, each table is at distance at least $\log_2e\int_1^\infty\lvert\mathcal G_\sigma\rvert\,y^{-2}dy$ from the limit. For a lower table $\mathcal G_\sigma\ge0$ on $[1,\infty)$, and the two are equal. For an upper table, by the decomposition of the envelope step, the difference is $\frac2{\mathcal L}$ minus $2\log_2e\sum_{k\ge1}\int_0^1y\,(y+k\mathcal L)^{-2}dy$, and the latter is at most $\log_2e\,\frac{\zeta(2)}{\mathcal L^2}<\frac2{\mathcal L}$. Now use one concrete zero. Hardy's function $Z(t)=e^{i\vartheta(t)}\zeta(\frac12+it)$, with $\vartheta(t)=\operatorname{Im}\log\Gamma(\frac14+\frac{it}2)-\frac t2\log\pi$, is real and continuous for real $t$; ball arithmetic shows that it is negative at $t=14.1347$ and positive at $t=14.1348$, so there is a zero $\rho_0=\frac12+i\gamma_0$ with $14.1347<\gamma_0<14.1348$, and $\lvert\rho_0-1\rvert<14.1437$. Using $\zeta(2,x)\ge x^{-2}$ and $\lvert\zeta(\rho_0+1,x)\rvert\le x^{-3/2}+\zeta(\frac32)$ on $(0,\frac1{10}]$, and a grid of step $10^{-4}$ together with $\partial_x\zeta(s,x)=-s\,\zeta(s+1,x)$ on $[\frac1{10},\frac32]$, ball arithmetic gives $\kappa_{\rho_0}>1.198$. Hence, for every $\mathcal L\ge2$, every table of length $\mathcal L$ is at distance more than $\frac5{41\sqrt{\mathcal L}}$ from the limit, and every pair of tables satisfies $\mathcal W>\frac{10}{41\sqrt{\mathcal L}}$. This bound does not involve $\mathcal C$; the bound on $\mathcal C\,\mathcal W$ still comes from the lower-bound step. If $\zeta$ had a zero $\rho$ with $\frac12<\operatorname{Re}\rho<1$, the same inequality would give $\mathcal W\ge2\log_2e\,\kappa_\rho\,\mathcal L^{\operatorname{Re}\rho-1}/\lvert\rho-1\rvert$ for every pair of tables of every length $\mathcal L\ge2$. So if, for every $\varepsilon>0$, infinitely many lengths $\mathcal L$ carry a pair of tables with $\mathcal W\le\mathcal L^{-1/2+\varepsilon}$, then $\zeta$ has no zeros in $\frac12<\operatorname{Re}s<1$, and the same [`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh) gives the Riemann hypothesis; the three interderivable statements above are therefore also interderivable with this one, which asks for no bound on the coefficient sum. Like the lower-bound step, this argument gives only the order $\mathcal L^{-1/2}$; using a fixed finite set of zeros, arguments of this kind cannot go beyond this order. [Proof](https://github.com/the-omega-institute/trureturing-experiments/blob/cfbf1f1d008383a7fd68573b16a2fc8374065646/experiments/ch39-omega-research/replay/optimal-table-width-zero-moment.md) · [Replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/cfbf1f1d008383a7fd68573b16a2fc8374065646/experiments/ch39-omega-research/replay/optimal-table-width-zero-moment-certificate.py)

**Relation to the Diamond–Erdős theorem (literature result, not formalized in this book).** Bounding the primes by integer combinations of factorials goes back to Chebyshev's *Mémoire sur les nombres premiers* (1852). The upper and lower constants given by such combinations can be brought arbitrarily close to $1$. Erdős and Kalmár found this in 1937, and Rosser found it independently at about the same time; Erdős and Kalmár did not publish it then, and Diamond and Erdős reconstructed the proof in *On sharp elementary prime number estimates* (L'Enseignement Mathématique 26, 1980, pp. 313–321). This existence proof uses the prime number theorem; conversely, if such combinations exist for every $\varepsilon>0$, the upper and lower limits of $\psi(x)/x$ both equal $1$, which is the prime number theorem. The tables here are in the same position: the width of each pair is proved by finite checks; that every positive width has tables is proved above with the prime number theorem with a remainder term, and in turn it implies that $\mathcal S(N)-\log_2N$ converges. The two objects differ in two ways. First, the steps here are the fractions $\mathcal L/m$, while Chebyshev's steps are integers. Second, read Chebyshev's combination $\sum_\nu\alpha_\nu\log\lfloor x/\nu\rfloor!$ as the distribution with mass $\alpha_\nu$ at each integer $\nu$; it satisfies $\int\frac{d\sigma}n=\sum_\nu\alpha_\nu/\nu=0$ and bounds $\psi(x)/x$, whereas here $\int\frac{d\sigma}n=1$ and the tables bound $\mathcal S(N)-\log_2N$. The rate, the lower bound, the interderivability at the critical-line level and the zero moments above are hand derivations of this section; the two constants of the step on zero moments are certified in ball arithmetic.

**Certificates for the optimal width (`CERT`).** Write $\mathcal W_{\min}(\mathcal L)$ for the infimum of the limiting widths $\mathcal W$ of pairs of tables of length $\mathcal L$. By the normalization, $\eta_\infty=\frac1{\mathcal L}\sum_m\varrho_m\,m\log_2m-\log_2\mathcal L-\log_2e$, so the lower table has to maximize $\sum_m\varrho_m\,m\log_2m$ and the upper table has to minimize it; both are linear programs whose constraints are the normalization and the staircase conditions above. Hence $\mathcal W_{\min}(\mathcal L)$ can be enclosed from both sides: a concrete pair of tables gives an upper bound, for which one only checks the staircase conditions one by one; a family of nonnegative multipliers gives a lower bound through weak duality of the linear programs, with no need to know an optimal solution. For $\mathcal L=360$, $720$, $1024$, $1440$, $2003$ and $3000$, $\mathcal W_{\min}(\mathcal L)$ lies in $[0.1896338,0.1896342]$, $[0.1454710,0.1454714]$, $[0.1371134,0.1371139]$, $[0.1132275,0.1132280]$, $[0.1143491,0.1143497]$ and $[0.0879400,0.0879406]$ respectively. At length $36$ the pair of tables that proves the narrow band above has limiting width $0.47509$ (to five decimals), within $10^{-5}$ of $\mathcal W_{\min}(36)$; $\varsigma=\frac{239}{500}$ is slightly larger because it is the width of a band that holds from $N=2^7$ on. The tables and the multipliers are checked with integers only, and the logarithms are evaluated in ball arithmetic. [Proof](https://github.com/the-omega-institute/trureturing-experiments/blob/a157fc65b7e30f8958e0b86f9639522f22331f5e/experiments/ch39-omega-research/replay/optimal-table-width.md) · [Replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/a157fc65b7e30f8958e0b86f9639522f22331f5e/experiments/ch39-omega-research/replay/optimal-table-width-certificate.py)

**How the optimal width varies with the length (`NUM`).** What follows are double-precision solutions of the linear programs, without certificates. Solving them for $23$ lengths with $96\le\mathcal L\le3000$ ($7$ multiples of $360$, $5$ powers of $2$, $7$ primes and $4$ further multiples of $12$) gives values of $\mathcal W_{\min}(\mathcal L)\sqrt{\mathcal L}$ between $3.2$ and $5.4$. Over this range the product is not constant: it rises overall with the length and depends on the arithmetic of $\mathcal L$. For multiples of $360$ it goes from $3.60$ at $\mathcal L=360$ to values between $4.50$ and $4.63$ for $1800\le\mathcal L\le2520$, for powers of $2$ from $3.70$ at $\mathcal L=128$ to $4.75$ at $\mathcal L=2048$, and for primes from $4.55$ at $\mathcal L=359$ to $5.31$ at $\mathcal L=2999$; at comparable sizes, a prime length gives a value $12\%$ to $26\%$ above that of a multiple of $360$. Whether the rise goes like $\log\mathcal L$, like a power of $\log\mathcal L$, or levels off near $5$ to $5.5$, these data cannot tell, so they do not decide whether $\mathcal W_{\min}(\mathcal L)\sqrt{\mathcal L}$ stays bounded. On the $13$ lengths with $\mathcal L\ge1000$, $\mathcal W_{\min}(\mathcal L)$ is about $17$ to $22$ times the lower bound $\frac{10}{41\sqrt{\mathcal L}}$ of the step on zero moments.

::: {.problem #prob-ou-optimal-table-width-log-factor title="Does the optimal width of coefficient tables differ from $\mathcal L^{-1/2}$ by a logarithmic factor?"}
For every $\mathcal L\ge2$, $\mathcal W_{\min}(\mathcal L)>\frac{10}{41\sqrt{\mathcal L}}$ (the step on zero moments); for every $\varepsilon>0$ and all sufficiently large $\mathcal L$, $\mathcal W_{\min}(\mathcal L)\le\mathcal L^{-1/2+\varepsilon}$ (the critical-line level; the direction from the Riemann hypothesis to the tables uses a literature result). The arguments of the lower-bound step and of the step on zero moments both give only the order $\mathcal L^{-1/2}$. Is $\mathcal W_{\min}(\mathcal L)\sqrt{\mathcal L}$ bounded? If not, is it of the order of $\log\mathcal L$? The values in the previous paragraph rise with the length but cannot tell these cases apart.
:::

## C.13.5 The primorial ruler {#ou-primorial-ruler}

The bound of the previous subsection holds uniformly in $n$, at the price of a large additive constant. Once we know between which two consecutive primorials $n$ lies, there is a ruler with no constant at all.

**Hand derivation (`ARGUED`).** Let $p_1<p_2<\cdots$ be the primes. If $k\ge1$ and $p_1\cdots p_k\le n<p_1\cdots p_{k+1}$, then $\omega(n)\le k$ and

$$
\frac{\sigma_1(n)}n<\prod_{p\mid n}\frac{p}{p-1}\le\prod_{i\le k}\frac{p_i}{p_i-1}.
$$

If $n$ had $k+1$ distinct prime factors $q_1<\dots<q_{k+1}$, then $q_i\ge p_i$ and $n\ge p_1\cdots p_{k+1}$, a contradiction. The first inequality comes from the finite geometric sum at each prime power. For the second, the $i$-th smallest prime factor of $n$ is at least $p_i$, the quantity $p/(p-1)$ decreases in $p$, and every factor that is filled in exceeds $1$.

In an exact recomputation over $16\le n\le10^6$, the ratio of $\sigma_1(n)/n$ to this ruler is at most $0.842$, attained at $n=27720$; the ratio to the $j=2$ bound of the previous subsection is at most $0.193$, attained at $n=720720$.

## C.13.6 A rational Robin-type sentence for bounded prime rank {#ou-bounded-rank-rational-robin}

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

**Hand derivation (`ARGUED`): $T_{22}(177/100,1024)$ holds and $T_{23}(177/100,1024)$ fails.** Write $h(n)=\sigma_1(n)/n$. Call an integer $n\ge2$ a violator when the three conditions do not all hold for it, whether or not it exceeds $5040$. $U_K$ is increasing, so the test is monotone: if every member of a family of integers satisfies $h(n)\le H$ and $n\ge N$, and $y=H/g$ satisfies $y<K$, $U_K(y)<K$ and $U_K(U_K(y))\le N$, then the family contains no violator. In that case the pair $(H,N)$ is said to pass.

*Compression.* Let $n$ have exactly $m$ distinct prime factors. Replace them in order by the first $m$ primes $p_1<\dots<p_m$, then hand the exponents to $p_1,\dots,p_m$ in non-increasing order, and call the result $n'$. Then $\omega(n')=m$, $n'\le n$ and $h(n')\ge h(n)$. There are two reasons. First, $h(p^a)=1+p^{-1}+\dots+p^{-a}$ decreases in $p$. Second, for primes $p<q$ and exponents $a<b$ one has $p^bq^a<p^aq^b$ and $h(p^b)h(q^a)\ge h(p^a)h(q^b)$, because $h(p^b)/h(p^a)$ decreases in $p$. Hence if $n'$ is not a violator, the pair $(h(n'),n')$ passes and $n$ is not a violator either; the compressed form of a violator is again a violator. A rank with no compressed violator therefore has no violator at all. If it has some, every violator of that rank is at least the smallest compressed one.

*Compressed forms.* A compressed form is given by a non-increasing exponent vector $(a_1,\dots,a_m)$. Fix the first $j$ exponents, the last of them being $b$. Every continuation by $t$ further primes satisfies

$$
h\le h\bigl(p_1^{a_1}\cdots p_j^{a_j}\bigr)\prod_{j<i\le j+t}h\bigl(p_i^{\,b}\bigr),\qquad n\ge p_1^{a_1}\cdots p_j^{a_j}\,p_{j+1}\cdots p_{j+t}.
$$

When this pair of bounds passes for every $0\le t\le k-j$, the whole branch contains no violator of rank at most $k$. The exponent $a_1$ has no upper bound: for the whole family $a_1\ge a$, use $h<\prod_{i\le1+t}p_i/(p_i-1)$ and $n\ge2^{a}p_2\cdots p_{1+t}$ with $0\le t\le k-1$. Once this passes for some $a$, it passes for every larger $a$.

*All integers.* For a rank $m$ that has compressed violators, let $\ell_m$ be the smallest of them. Choose the primes in increasing order, each with its exponent. When the part already chosen is $d$, the next prime is at least $q$ and $r$ more primes are to follow, let $Q$ be the product of $q$ and the $r$ primes right after it. The integers of the branch satisfy $h<h(d)\prod_{p\mid Q}p/(p-1)$ and $n\ge dQ$, and a violator must also satisfy $n\ge\ell_m$. Both bounds are monotone in $q$ and, for fixed $q$, in its exponent, so each level checks finitely many cases.

`CERT` The verification program uses integers only. It multiplies $K/(K-y)$ by $2^{64}$ and rounds to an integer, then squares ten times to reach the power $K=2^{10}$, dividing by $2^{64}$ and rounding after each squaring. Rounding every step up gives an upper bound of $U_K$; rounding every step down gives a lower bound. A pair $(H,N)$ is accepted as passing only on the strength of the upper bounds, and an integer is declared a violator only on the strength of the lower bounds. No case is left undecided by both. [Verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/bounded-rank-robin-certificate.py) Put

$$
n_0=2^8\cdot3^4\cdot5^3\cdot7^2\cdot11^2\cdot13\cdot17\cdots83=1776726809977614383898695466902433312000,
$$

where each of the $18$ primes from $13$ to $83$ occurs once. There are four results.

1. Compressed violators of rank at most $23$ occur only in ranks $1$ to $4$ ($22$ in total) and in rank $23$ ($3$ of them).
2. Ranks $1$ to $4$ contain $29$ violators, the largest being $5040$; $2520$ is among them, in agreement with the fact that these two numbers are exceptions to Robin's inequality. Hence $T_{22}(177/100,1024)$ holds.
3. Rank $23$ has exactly three violators: $n_0$, $\tfrac32n_0$ and $3n_0$. Their values of $U_K(U_K(y))/n$ are about $1.0772$, $1.0046$ and $1.1598$. Hence $T_{23}(177/100,1024)$ fails.
4. No integer with $5040<n<n_0$ is a violator, whatever its number of prime factors. The product of the first $27$ primes exceeds $n_0$, so $n<n_0$ forces $\omega(n)\le26$; repeating the two steps for rank at most $26$ and $n\le n_0$ leaves only the $29$ violators up to $5040$ and $n_0$ itself.

These four results were recomputed by an independently written program that follows the same method, with the same outcome. With the integer rounding replaced by $192$-bit ball arithmetic, the same search tree gives the same results, and for $n_0$ an integer power computed without rounding confirms $U_K(U_K(y))>n_0$. That $T_{22}$ holds and that rank $23$ has these three violators was also obtained by a program that uses a different method, without compression. The part with $\omega(n)\le11$ was in addition enumerated directly by sets of prime factors, deciding $6079034$ integers $n>5040$.

The classical stack already contains [`robin_of_card_primeFactors_le_eight`](lean:D5/S3/Arith/Robin/FewDistinctPrimes.robin_of_card_primeFactors_le_eight), which gives Robin's inequality when $\omega(n)\le8$. $T_{22}$ is a strengthened statement over a larger range that avoids real numbers. By the classical reasoning above, $\sigma_1(n)\le\tfrac{177}{100}n\log\log n$ whenever $\omega(n)\le22$ and $n>5040$, and likewise for every integer with $5040<n<n_0$. The proof uses only finite geometric sums, the monotonicity of $U_K$ and finitely many comparisons, and does not pass through the Riemann hypothesis.

The sentence does not fail at $n_0$ because this inequality is tight: $\sigma_1(n_0)/(n_0\log\log n_0)\approx1.7493<g$. The loss comes from $K$ being finite. At $n_0$ one has $y\approx4.4513$ and $e^{y}\approx85.73$, while $u=U_K(y)\approx86.57$; the outer $\log U_K(u)=u+u^2/(2K)+\cdots$ then exceeds $u$ by about $3.88$. Together $\log U_K(U_K(y))\approx90.45$, which is beyond $\log n_0\approx90.38$. For $K=512$ and $K=2048$ the same program finds that the largest rank for which the sentence holds is $14$ and $29$ respectively. For any fixed $K$ the sentence cannot hold for every $k$: the three conditions require $e^y\le U_K(y)<K$, and $\sigma_1(n)/n$ is unbounded. For fixed $g<e^\gamma$ the sentence cannot hold for every $k$ either, however $K$ is increased with $k$, since that would contradict the Gronwall lower envelope cited above. So letting $k$ grow without bound requires both increasing $K$ and letting $g$ tend to $e^\gamma$.

These results split the obligation of the first red line into two layers. The proof of $T_{22}$ is finite: apart from the compression lemma it consists of $196573$ integer comparisons, each made of at most forty squarings and four divisions. Writing it into the zero-axiom library still requires the definition and multiplicativity of the divisor sum, prime factorization, the compression lemma, the statement that squaring with upward rounding preserves an upper bound, and a proof that the two-step search misses no integer. None of these has been written. The canonical sentence, by contrast, is as strong as the Riemann hypothesis: proving it under `axioms = []` amounts to a proof that avoids the axiom of choice and the real continuum, and this remains the `OPEN` item of [@prob-ou-ch15-three-unclosed-red-lines].

## C.13.7 A proof in a classical type tower yields a zero-axiom closed term {#ou-red-line-one-conditional-metatheorem}

Whether the canonical sentence has a zero-axiom proof is not known. A weaker question can be asked first: if the sentence had a proof in some classical system, could that proof be carried mechanically into Lean without axioms? For the specific system below the answer is yes (`ARGUED`, manual derivation; the accompanying Lean sketches have not been compiled).

Take a one-sorted first-order language with $\in$, two level predicates, $0$, $S$, $+$, $\cdot$ and a tagging function $\iota$. The theory $\mathcal T$ describes two towers. The first starts from the natural numbers, and each level consists of all sets of objects of the level below. The objects of all levels of the first tower, tagged with their level by $\iota$, form the bottom level of the second tower, which rises in the same way. The axioms state that every object lies in exactly one level; the successor axioms on the natural numbers and the recursion equations for addition and multiplication; comprehension at every level for arbitrary formulas, which may quantify over all objects; extensionality at successor levels; and induction on the natural numbers for arbitrary formulas. The logic is classical first-order logic with equality. $\mathcal T$ has no axiom of choice. The canonical sentence of [C.13.1](#ou-red-line-one-canonical-sentence) can be written as a sentence of $\mathcal T$ in two ways. The sentence $\Phi$ writes the graph of each of the five functions involved (powers, factorials, the sum on the right-hand side, the integer square root and the binary length) as the least set that contains the initial value and is closed under one step of the recursion, with quantifiers ranging over sets of natural numbers. The sentence $\Phi_{\mathrm{ar}}$ uses only $0$, $S$, $+$, $\cdot$ and quantifiers over natural numbers, and writes the five graphs through finite sequences coded by Gödel's $\beta$ function. In both, $\operatorname{lcm}(1,\dots,m)$ is replaced by "some positive common multiple satisfies the inequality", which is equivalent to the original in elementary arithmetic.

**Conditional metatheorem.** If $\mathcal T\vdash\Phi$ or $\mathcal T\vdash\Phi_{\mathrm{ar}}$, then Lean 4 without any axiom has a closed term of type `∀ m, Rψ m = true`. Here `Rψ : Nat → Bool` is the decision function written out term by term from $R_\psi$ using structural recursion only, and the map from derivations in $\mathcal T$ to such terms is primitive recursive.

The proof has four steps. The first is an interpretation: objects of $\mathcal T$ become indexed pairs `⟨p, v⟩`, where the index `p : Bool × Nat` records the tower and the level; the type of each level is given by large elimination of `Nat.rec` into `Type`, level $k+1$ being the type of functions from level $k$ to `Prop`; equality is interpreted as hereditary extensional equality, and quantifiers are restricted to objects that hereditarily respect it. In the second step formulas undergo the Gödel–Gentzen negative translation; every translated formula is stable under double negation and respects the equality above. The third step checks the axioms and rules one by one: the translations of the classical logical axioms are provable intuitionistically, the witness for comprehension is written down directly by the impredicativity of `Prop`, and induction becomes `Nat.rec`. Excluded middle is used only for equations in `Nat`, `Bool` and the index type, each proved by structural recursion without an axiom. The fourth step returns to Boolean values: under the interpretation the five graphs are exactly the corresponding recursive Lean functions, so the translation of the sentence gives `¬¬ (Rψ m = true)`, and since Boolean equations are decidable the double negation can be removed; for $\Phi_{\mathrm{ar}}$ this step uses only division with remainder and an induction along the coded sequence. The [full proof](https://github.com/the-omega-institute/trureturing-experiments/blob/61fbb9b2f549714bd9ab11e64cc19a0a61569f51/experiments/ch39-omega-research/replay/rh-sentence-zero-axiom-interpretation.md) writes out the theory, the interpretation, the translation of every axiom and the lemmas on natural numbers that are used. An [independent review](https://github.com/the-omega-institute/trureturing-experiments/blob/61fbb9b2f549714bd9ab11e64cc19a0a61569f51/experiments/ch39-omega-research/replay/rh-sentence-zero-axiom-interpretation-review.md) rereads its definitional equalities and elimination steps one by one, fills in five details, records fourteen attempted counterexamples, none of which succeeds, and writes the interpretation, every lemma, the translation of every axiom and the final step for both formulations as proof terms for a [small type checker](https://github.com/the-omega-institute/trureturing-experiments/blob/61fbb9b2f549714bd9ab11e64cc19a0a61569f51/experiments/ch39-omega-research/replay/rh-sentence-zero-axiom-interpretation-check/run_all.sh) written for this purpose. The checker has only $\beta$, $\delta$ and $\iota$ reduction as definitional equality and no way to add an axiom; it accepts all of these proof terms and rejects every deliberately false statement and every corrupted definition that was tried. It is not the Lean kernel, and the induction over all derivations is not mechanized.

The two formulations are equivalent in $\mathcal T$, so the two premises of the metatheorem are one premise (`ARGUED`, manual derivation): $\mathcal T\vdash\Phi\leftrightarrow\Phi_{\mathrm{ar}}$. The derivation uses only the successor axioms on the natural numbers, the recursion equations for addition and multiplication, induction on the natural numbers, and five instances of comprehension at the bottom level without set quantifiers; it uses neither extensionality, nor the tags, nor comprehension at higher levels. Passing from a code to the least set is an induction along the sequence. The converse needs an extension lemma: a finite sequence coded by the $\beta$ function can always be recoded so that its entries are kept and one prescribed value is appended. Peano arithmetic proves this from division with remainder, Bézout's identity, the pairwise coprimality of the moduli $1+(i+1)D$ and one step of the Chinese remainder theorem. There is also a shorter route that avoids the set levels: if Peano arithmetic proves $\Phi_{\mathrm{ar}}$, the negative translation of that derivation is interpreted directly in `Nat`, induction becomes `Nat.rec`, and the same closed term results. Its premise is stronger, so it does not replace the metatheorem above. The [proof of the interface](https://github.com/the-omega-institute/trureturing-experiments/blob/9575deb57d26301faca138cc67edee5677bd6b4f/experiments/ch39-omega-research/replay/rh-sentence-arithmetic-interface.md) writes out both directions of the equivalence and the shorter route. Its [checking programs](https://github.com/the-omega-institute/trureturing-experiments/blob/9575deb57d26301faca138cc67edee5677bd6b4f/experiments/ch39-omega-research/replay/rh-sentence-arithmetic-interface-check/run_all.sh) verify the whole derivation of the equivalence, together with the axiom instances it uses, in a first-order proof checker written for this purpose, and the proof terms of the shorter route in the same small type checker; every deliberately wrong statement is rejected. Neither checker is the Lean kernel, and neither has been reviewed by a third party.

The premise may include choice (`ARGUED`, manual derivation, not machine checked). Add a binary predicate $\prec$ to the language with three requirements: $\prec$ compares only objects of the same level; on every level of both towers it is a strict linear order, and every nonempty set of the next level has a $\prec$-least element; $\prec$ may occur in the formulas of comprehension and induction. Call the resulting theory $\mathcal T(\prec)+\mathrm{AC}^+$. It proves that every level can be well-ordered. It proves the choice scheme when both levels lie in the second tower at a fixed distance, or when one level lies in the first tower and the other lies in the first tower or is a fixed level of the second. When the level of the witness varies with the argument, "the $\prec$-least witness of the lowest possible level" is a choice function definable in it. **Choice elimination.** If $\mathcal T(\prec)+\mathrm{AC}^+$ proves a sentence built from $0$, $S$, $+$, $\cdot$ and quantifiers over natural numbers only, or proves $\Phi$, then $\mathcal T$ proves it as well. The premise of the conditional metatheorem can therefore be relaxed to $\mathcal T(\prec)+\mathrm{AC}^+\vdash\Phi$ or $\mathcal T(\prec)+\mathrm{AC}^+\vdash\Phi_{\mathrm{ar}}$. The proof has two steps. The first takes place outside the theory. A derivation is finite, but level numbers of the second tower may occur in it as variables; compactness and the pigeonhole principle fold these level numbers below some bound $n$, so that the derivation lands in the fragment whose second tower has only the levels numbered up to $n$. This step gives no bound for $n$. The second step takes place inside $\mathcal T$: a typed constructible hierarchy is built along one fixed well-order, condensation is proved directly from explicitly closed hulls, and the result is an inner model with full comprehension and a definable well-order of every level; the construction uses only the levels of the second tower numbered up to $n+21$. Sentences with quantifiers over natural numbers only have the same truth value inside and outside the inner model, and so does $\Phi$, because the five graphs are graphs of total functions on both sides. The [proof of choice elimination](https://github.com/the-omega-institute/trureturing-experiments/blob/24cf120f101e1b378d35dbee9598e7458b5ba3a7/experiments/ch39-omega-research/replay/rh-sentence-choice-elimination.md) writes out all lemmas. An [independent review](https://github.com/the-omega-institute/trureturing-experiments/blob/24cf120f101e1b378d35dbee9598e7458b5ba3a7/experiments/ch39-omega-research/replay/rh-sentence-choice-elimination-review.md), written to find errors, rederived every lemma and found no substantive error; the eight missing steps it listed are now part of the proof. Its [programs](https://github.com/the-omega-institute/trureturing-experiments/blob/24cf120f101e1b378d35dbee9598e7458b5ba3a7/experiments/ch39-omega-research/replay/rh-sentence-choice-elimination-check/run_all.sh) test the combinatorial parts of the folding, the translation and the condensation on small finite structures and do not replace the proof. The review also marks a boundary of use. If $\mathcal T(\prec)+\mathrm{AC}^+$ is consistent, no formula defines in it, uniformly for all level numbers, an embedding of one level of the second tower into another when the distance between the two levels is a variable. If such an embedding is added as a new symbol that may occur in comprehension and induction, and if all fragments are consistent, the new theory proves an arithmetic sentence that $\mathcal T$ does not prove, namely that all fragments are consistent, so its derivations cannot be turned into derivations in $\mathcal T$ (this last point is only sketched). A rewriting of the classical proof must therefore not code second-tower objects of variable level into one finite sequence.

The tower can be made longer (`ARGUED`, manual derivation; the proof terms were checked by two small type checkers, and the Lean sketches have not been compiled). Replace the level numbers by level notations coded as natural numbers. Four closed terms of Lean 4 without any axiom specify which numbers are notations, how they are ordered, whether a notation is the bottom, a successor or a limit, and which notation is the predecessor of a successor. This zero-axiom system must also prove that every notation is accessible for the order (`Acc` in Lean), that $0$ is the bottom, that $1$ is a successor notation with predecessor $0$, and that the predecessor of a successor notation always comes before it. Call such data a level notation system proved accessible in the zero-axiom system, written $\mathfrak N$. The theory $T_{\mathfrak N}$ describes the tower along $\mathfrak N$: the bottom level consists of the natural numbers, each successor level of all sets of objects of the level below, and each limit level of the objects of all lower levels, tagged with their levels. The axioms follow the pattern of $\mathcal T$, with comprehension and induction for arbitrary formulas; added are elementary arithmetic facts about $\mathfrak N$, each proved in the zero-axiom system, and transfinite induction along $\mathfrak N$, again for arbitrary formulas. $T_{\mathfrak N}$ has no axiom of choice. **Longer towers.** If $T_{\mathfrak N}\vdash\Phi$ or $T_{\mathfrak N}\vdash\Phi_{\mathrm{ar}}$, there is likewise a closed term of type `∀ m, Rψ m = true`. The theory $\mathcal T$ translates into the theory of a tower of length $\omega\cdot2$, so the conditional metatheorem above is a special case.

Describing such a tower by its length requires a compatibility condition (`ARGUED`; the statements in this paragraph about lengths, strength and counterexamples are manual derivations and are not covered by the machine checks): the notations are linearly ordered; the successor notations are exactly those with an immediate predecessor in the order, and that element is their designated predecessor; the limit notations are exactly the other nonzero ones. Without this condition, two notation systems of the same length can give theories of different strength; even with it, what the theory proves still depends on how the notations are written. The systems written out so far have order types $\varepsilon_0$, $\varepsilon_{\varepsilon_0}$ and $\Gamma_{\varepsilon_0}$ and satisfy the condition; their initial segments give every length from $2$ to $\Gamma_{\varepsilon_0}$. Accessibility cannot be weakened to the statement that the order is in fact a well-order: there is a computable notation system, of order type only $\omega$, whose theory proves a $\Pi^0_1$ sentence that the zero-axiom system, if consistent, does not prove. The [proof for longer towers](https://github.com/the-omega-institute/trureturing-experiments/blob/628464106c63c3e89ce311c596fa9fe1f2162542/experiments/ch39-omega-research/replay/rh-sentence-tower-generalization.md) writes formulas, derivations and axioms as inductive types inside zero-axiom Lean, so that the whole metatheorem becomes one closed term. [Two small type checkers](https://github.com/the-omega-institute/trureturing-experiments/blob/628464106c63c3e89ce311c596fa9fe1f2162542/experiments/ch39-omega-research/replay/rh-sentence-tower-generalization-check/run_all.sh) written by different authors accept this term, once for an arbitrary $\mathfrak N$ and once for each of four concrete systems, of order types $\omega$, $\varepsilon_0$, $\varepsilon_{\varepsilon_0}$ and $\Gamma_{\varepsilon_0}$; in the four concrete cases no assumption is left. Every deliberately corrupted proof, axiom and checking rule was detected. The passage from derivations with named variables to this internal form has only a manual proof. Neither checker is the Lean kernel; the kernel rules they implement, including the large elimination of `Acc` into `Type 1` and definitional proof irrelevance, were written down from memory and have not been compared with the kernel source.

Choice in the premise can also be eliminated over longer towers (`ARGUED`, manual derivation, not machine checked). Take $\mathfrak N$ and $T_{\mathfrak N}$ as above; the compatibility condition is not needed. Add a binary predicate $\prec$ that well-orders all objects (every nonempty definable class has a least element), puts the natural numbers first in their usual order, is preserved when tags for the same level are attached, and may occur in the formulas of comprehension and induction; call the resulting theory $T_{\mathfrak N}(\prec)+\mathrm{AC}^{\mathrm{gl}}$. This is stronger than the level-by-level well-orders used for two towers, so the result below also covers a premise that asks only for those. **Choice elimination over longer towers.** Let $\mathfrak N'$ be $\mathfrak N$ with one limit notation added above all its notations, followed by four successor notations; it is again a level notation system proved accessible in the zero-axiom system. If $T_{\mathfrak N}(\prec)+\mathrm{AC}^{\mathrm{gl}}$ proves a sentence built from $0$, $S$, $+$, $\cdot$ and quantifiers over natural numbers only, or proves $\Phi$, then $T_{\mathfrak N'}$, which has no choice, proves it as well. The only cost is these five extra levels at the top. The proof builds an inner model inside $T_{\mathfrak N'}$. The new limit level holds all objects of the original levels, and the four levels above it hold sets of these objects, ordered pairs, binary relations and finite sequences, and the satisfaction relation. Starting from the empty well-order, each step appends one object that is still missing: first the natural numbers, then tagged copies of objects already present, then sets definable from objects already present. Each time the candidate with the least code is taken, so no choice is used. Any two well-orders obtained in this way are comparable, and the union of all of them is again such a well-order, so it cannot be extended. That it cannot be extended means that every definable set is already present, which is comprehension, and the order in which the objects were added is the required $\prec$. The argument uses neither compactness nor the collapse and condensation of a constructible hierarchy. Sentences with quantifiers over natural numbers only, and $\Phi$, have the same truth value inside and outside the inner model, for the same reasons as with two towers. The [proof of choice elimination over longer towers](https://github.com/the-omega-institute/trureturing-experiments/blob/628464106c63c3e89ce311c596fa9fe1f2162542/experiments/ch39-omega-research/replay/rh-sentence-long-tower-choice-elimination.md) writes out all lemmas; an independent review rederived each lemma with the aim of finding errors, overturned no theorem and pointed out four missing or misstated conditions, which have been corrected; the corrected text has not been reviewed again. Longer towers also relax the boundary of use above: objects whose levels are given by a variable can be tagged for a limit level and coded into one finite sequence, provided their levels have a common limit notation as an upper bound (this point is only sketched). Combined with the result on longer towers: if $T_{\mathfrak N}(\prec)+\mathrm{AC}^{\mathrm{gl}}$ proves $\Phi$ or $\Phi_{\mathrm{ar}}$, zero-axiom Lean again has a closed term of type `∀ m, Rψ m = true`.

There is a sufficient condition, checkable step by step, for the Lean proof of the Riemann hypothesis in the classical stack to be written in $\mathcal T(\prec)+\mathrm{AC}^+$ (`ARGUED`, manual derivation, not machine checked; the description of Lean's kernel language was written from memory and has not been compared with the source). Consider a Lean 4 proof of `∀ m, Rψ m = true` that uses only the axioms `propext`, `Quot.sound` and `Classical.choice`. Assign a fixed level of the two towers to every occurrence of `Type` in the proof and in the declarations it uses, write out a declaration once for each combination of levels at which it is needed, and check the types again while keeping track of levels. The main rules are these. A function type lies at least one level above its domain and not below its codomain. `Type` itself lies one level above the level assigned to it. Structures, disjoint unions, finitely branching inductive types and quotients add nothing. If the members of a family all lie in the first tower but their levels have no common bound, the sum and the product of the family lie in the second tower. A proposition counts as lowest, whatever its quantifiers range over. Two occurrences of `Type` are equal only if their assigned levels agree. **Fragment criterion.** If some assignment passes every check, the constants used directly or indirectly in the conclusion and in the statements of the three axioms (`Nat`, `Eq`, `Rψ`, `Iff`, `Nonempty`, `Quot` and so on) are the standard ones, and the functions on natural numbers that the kernel evaluates directly, such as `Nat.div`, are proved to take their usual values, then $\mathcal T(\prec)+\mathrm{AC}^+\vdash\Phi$; by choice elimination and the conditional metatheorem the zero-axiom closed term then exists. For a fixed proof, written out in full, levels can obstruct in only one way: some occurrence of `Type` has to contain a type of the second tower and also has to be closed under a construction that raises levels, such as $X\mapsto(X\to\mathrm{Prop})$. Every `Type u` of Lean does both; no level of the two towers does. The [criterion and its soundness proof](https://github.com/the-omega-institute/trureturing-experiments/blob/36d16c0558b0795d00e8161860090ed25de4c8af/experiments/ch39-omega-research/replay/rh-sentence-lean-fragment-criterion.md) give all rules, the interpretation and the levels of common library constructions. No actual proof has been put through this check, so it remains unknown whether the proof in the classical stack can be rewritten in this way. The source of the frozen proof of the Riemann hypothesis has been surveyed once, read-only (`ARGUED`: hand computation by two readers; neither Lean nor this check was run, and library definitions were recalled from memory). As the source is written, the large categories that serve as domains in its cohomology and $p$-adic comparison parts can only sit at the bottom level of the second tower. With levels assigned to the source as it stands, four places fall under exactly the obstruction above, and a longer tower does not help. Each of the four can be rewritten locally, because the families of types that the source actually uses have a common bound, and a few neighboring places have to change with them; none of these rewrites has been written in Lean. The part on schemes lives in the library and could not be judged. The [survey](https://github.com/the-omega-institute/trureturing-experiments/blob/bc7edcdf63415cbffd78e8bccf87e753d6fff50d/experiments/ch39-omega-research/replay/rh-sentence-frozen-proof-level-survey.md) and its [review](https://github.com/the-omega-institute/trureturing-experiments/blob/bc7edcdf63415cbffd78e8bccf87e753d6fff50d/experiments/ch39-omega-research/replay/rh-sentence-frozen-proof-level-survey-review.md) give the places, the constraints and the rewrites. The levels of the criterion can also be relaxed to functions of the variables in the context (`ARGUED`: hand derivation by two readers; the sample runs and controls of the rules on a toy checker are exact computations; Lean was not run): a level may be a maximum of linear forms in natural-number terms, the level of a term of finite level may be written down, and restricted types such as "families with a common finite bound" are allowed. After this relaxation the criterion is still sound, and the examples that it has to reject are still rejected. On skeletons written from the source, three of the four places then pass with annotations alone and need no rewrite; the continuity lemma still cannot be annotated while the text of its proof is unchanged: what is missing is a common bound for a family of witnesses, supplying it changes the proof, and in the real source at least two lemmas have to be proved again or restated. Statements are then read as "for every ring of finite level", and the library instance "all small colimits exist" has to be replaced by a version for bounded families. These conclusions hold for the skeletons only; they are not a check of the source. See the [rules, soundness and the four places](https://github.com/the-omega-institute/trureturing-experiments/blob/929addb98e04b8a955d72043d5c1b4a08036a8a2/experiments/ch39-omega-research/replay/rh-sentence-level-functions.md) and the [review](https://github.com/the-omega-institute/trureturing-experiments/blob/929addb98e04b8a955d72043d5c1b4a08036a8a2/experiments/ch39-omega-research/replay/rh-sentence-level-functions-review.md).

These metatheorems move the proof obligation without discharging it. Nobody has produced a derivation of $\Phi$ or of $\Phi_{\mathrm{ar}}$ in $\mathcal T$, in $\mathcal T(\prec)+\mathrm{AC}^+$, in any $T_{\mathfrak N}$ or in any $T_{\mathfrak N}(\prec)+\mathrm{AC}^{\mathrm{gl}}$: the proof of the Riemann hypothesis in the classical stack is written in a type theory with a universe hierarchy and the axiom of choice, and rewriting it inside $\mathcal T(\prec)+\mathrm{AC}^+$ or inside some $T_{\mathfrak N}(\prec)+\mathrm{AC}^{\mathrm{gl}}$ is a separate task that has not been done. A rewriting inside the former also has to respect the boundary of use above, and one inside the latter needs a notation bound written down in advance for every family of types; apart from the hand survey above, nobody has checked whether the classical proof can meet either requirement. The accompanying Lean code has not been compiled, and `#print axioms` has not been run. Item 1 of [@prob-ou-ch15-three-unclosed-red-lines] therefore remains `OPEN`; the metatheorems show only that it would follow from provability in one of these first-order theories.
