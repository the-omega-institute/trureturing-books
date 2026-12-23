# K.3 Executable order recovery and factor certificates {#sec-ch15-s04-s03-executable-order}

**Application: halve repeatedly while preserving the same base's half-order power.** The exponent $12$ above passed the modular-power test but turned the half-order power into $1$. We can ask a smaller question: after halving the current exponent, does the same base still return to $1$? If it does, halve and ask again; otherwise stop. This step needs neither prior knowledge of the true order nor a complete prime factorization of the exponent. It removes excess factors of $2$ from a returning exponent. The odd multiple left behind can still exceed the true order.

State the rule in its full generality. Let $G$ be any monoid with decidable equality. For $x\in G$ and a natural number $m$, define

```text
stripTwos x m =
  if 0 < m ∧ m % 2 = 0 ∧ x ^ (m / 2) = 1
  then stripTwos x (m / 2)
  else m
```

Division here is natural-number quotient. All three conditions must hold for a recursive call; otherwise the current exponent is returned. The inputs are only $x,m$, with no unknown $r=\operatorname{orderOf}(x)$ supplied. A monoid needs associativity and an identity; it need not be a group, finite, commutative, or cancellative. Actual evaluation also requires computable multiplication, identity, and equality. Every recursive call has $0<m/2<m$: a positive even number is at least $2$, and division by $2$ strictly decreases a positive natural number. Thus the natural measure $m$ proves termination. At $m=0$ the first condition fails and the output is $0$. Termination alone gives no bit or gate complexity bound.

::: {.theorem #thm-shor-verified-multiple-halving title="Executable halving of a positive returning exponent" lean="D5/S3/FiniteGroups/Cyclic/VerifiedMultipleHalving.stripTwos_correct"}
Let $G$ be any monoid with decidable equality. For $x\in G$ and $m\in\mathbb N$, assume $m>0$ and $x^m=1$. Put $M=\operatorname{stripTwos}(x,m)$ and $r=\operatorname{orderOf}(x)$. Then all of the following hold:

1. $M>0$;
2. $M\mid m$;
3. $x^M=1$;
4. there is a natural number $k$ such that $m=2^kM$;
5. $M/r$ is odd;
6. if $r$ is even, then $M$ is even and $x^{M/2}=x^{r/2}$;
7. if $r$ is odd, then $M$ is odd.
:::

Here $r$ is automatically positive: the positive returning exponent and order divisibility give $r\mid m$, and zero cannot divide a positive number. The third clause similarly gives $r\mid M$, so the natural quotient in the fifth clause satisfies $M=r(M/r)$. This is not a claim about the floor of a nonintegral ratio. Zero has a defined output but lies outside the correctness statement: every element satisfies $x^0=1$, including elements with no positive returning exponent (whose order is conventionally $0$). A zeroth power therefore cannot establish positive order.

::: proof
Strong induction on the current positive exponent $n$ tracks positivity, $n=2^kM$, $x^M=1$, and oddness of $M/r$: each halving increments $k$, while at termination an even quotient $n/r=2j$ would give $x^{n/2}=(x^r)^j=1$, contradicting the stopping guard, so $M/r=2t+1$ is odd. When $r$ is even, $M$ is even and $x^{M/2}=x^{rt+r/2}=(x^r)^tx^{r/2}=x^{r/2}$; when $r$ is odd, $M$ is a product of two odd integers and hence odd. Only powers of the single element $x$ appear, requiring neither commutativity nor cancellation. The full proof is checked by the Lean kernel.
:::

**Keep the base fixed when connecting the selector.** Fix the same actual parameter record $c$ as before, with $a=c.\operatorname{base}$, $N=c.\operatorname{modulus}\ge2$, and $x=(a:\mathbb Z/N\mathbb Z)$. A return `select a N L = some m` supplies $m>0$ and $a^m\bmod N=1$. The preceding correspondence between modular exponentiation and residues turns this test directly into $x^m=1$, so the seven clauses apply to this $x,m$. The same guard can be evaluated using natural-number modular powers; for $a,m\in\mathbb N$ and $N\ge2$, Python's `pow(a,e,N)` computes $a^e\bmod N$:

```python
def strip_twos_mod(a, m, N):
    while 0 < m and m % 2 == 0 and pow(a, m // 2, N) == 1:
        m = m // 2
    return m
```

This simply expresses the same guard through modular exponentiation. A return `none` still means that the menu has no positive passing entry; it supplies no positive exponent to halve. The process always tests powers of the original base. It does not resample the base or change the controlled modular multiplication, native positive-exponent circuit, work input $|1\rangle$, or padded target carrier. For the positive-exponent experiment, both observed labels are still reflected before the original menu is formed.

If the selector returns the true order $m=r$, halving leaves it fixed. For odd $r$ the evenness test fails. For even $r$, we have $0<r/2<r$, so minimality of the true order excludes $x^{r/2}=1$ and the guard again fails. Thus `stripTwos x r = r`. The earlier exact-selection event is consequently contained in the exact-output event after halving, whose probability remains at least $8/\pi^4$. This uses the same independent-reset law as before and introduces no new joint sampling model. Halving may also recover the true order from a previously inexact return, but does not flag exactness on each output.

Return to $N=21,a=2,r=6$. Starting at $12$, the test $2^6\bmod21=1$ first reduces the exponent to $6$; then $2^3\bmod21=8\ne1$, and the process stops. Starting at $132$, it first reduces to $66$, since $2^{66}\bmod21=1$; then $2^{33}\bmod21=8\ne1$, so it stops. Hence

$$
\begin{aligned}
\operatorname{stripTwos}(2:\operatorname{ZMod}21,12)&=6,\\
\operatorname{stripTwos}(2:\operatorname{ZMod}21,132)&=66,\\
66/6&=11,\qquad 2^{33}\bmod21=2^3\bmod21=8.
\end{aligned}
$$

Both paths yield the half-power residue $8$, whose representative gives $\gcd(8-1,21)=7$ and $\gcd(8+1,21)=3$. Before halving, the half-power residue of $12$ was $1$, giving $21$ and $1$. The reduction $132\mapsto66$ retains the odd quotient $11$, making clear that a correct half-power does not imply exact order. It also tests no complete set of prime factors and cannot replace the full prime-factor certificate above.

**Preserving the half-power also preserves the need for Good.** The new interface is only $x^{M/2}=x^{r/2}$, under the even-order condition. Factor extraction still requires the same actual unit to satisfy

$$
\operatorname{Good}(x)\quad\Longleftrightarrow\quad
\operatorname{Even}(r)\ \land\ x^{r/2}\ne-1.
$$

Here powers are written after projecting the unit to $\operatorname{ZMod}N$; its order agrees with the order in the unit group. Minimality of the true order separately excludes half-order power $1$. Under the conditions $N>2$ and $\gcd(a,N)=1$ in [@ex-shor-actual-unit-factors], the existing true-order Good argument supplies two proper factors; equality of half-powers connects its certificate to the same residue of the halved output.

The halving theorem states equality of powers in a monoid. Connecting it to gcds of large natural-number powers additionally requires explicit congruence, positivity conditions for natural subtraction, and gcd invariance; a natural-number power must not be equated with its standard residue. The values $7$ and $3$ above are direct calculations on concrete residues. The halving module itself states no general natural-number gcd transport or factor probability.

Two boundaries make the scope concrete. For $N=2,a=1,m=8$, the trace is $8\mapsto4\mapsto2\mapsto1$; the true order is $1$, and the odd output supplies no even half-order extraction route. For $N=15,a=14,m=2$, we have $14^1\equiv-1\ne1\pmod{15}$, so the output remains $2$. Its order is even but the second Good condition fails; the gcds are $\gcd(13,15)=1$ and $\gcd(15,15)=15$.

This same-base halving rule also differs from Ekerå, *On completely factoring any integer efficiently in a single run of an order finding algorithm*, [arXiv:2007.10044, §3.2](https://arxiv.org/html/2007.10044), which samples new random bases and processes a squaring chain. The reference distinguishes the algorithms; its performance conclusions are not transferred here. Termination and these deterministic properties provide no efficient method for obtaining the initial $m$, complete factorization, exact-order certificate, bit or gate complexity bound, hardware success rate, guarantee for arbitrarily correlated repetitions, or Las Vegas conclusion, and no mathematical originality is claimed. The quantum product law at a fixed actual base and the Good law on uniformly sampled units remain different sampling models. Their probabilities cannot be multiplied without a common joint law and the corresponding conditional probabilities.

**One step further: cover the original exponent's prime factors and strip down to the order.** Halving removes only excess factors of $2$, so $132$ can still leave $66$. If an additional finite list contains every prime divisor of the original returning exponent, we can repeatedly test division by each entry. This additional input differs from the menu computed solely from observations: the selector does not supply it.

For any monoid $G$ with decidable equality, an element $x\in G$, and natural numbers $p,m$, define

```text
stripFactor x p m =
  if 1 < p ∧ 0 < m ∧ p ∣ m ∧ x ^ (m / p) = 1
  then stripFactor x p (m / p)
  else m

stripFactors x P m =
  P.foldl (fun n p => stripFactor x p n) m
```

Each successful division strictly decreases the current positive exponent because $p>1$. Otherwise the current value is returned and the fold moves to the next entry. The inputs are only $x,P,m$, with no true order supplied. Entries are processed in their original order, without deduplication or a requirement that every entry be prime.

::: {.theorem #thm-shor-verified-prime-stripping title="Executable order recovery from original prime-support coverage" lean="D5/S3/FiniteGroups/Cyclic/VerifiedPrimeFactorStripping.stripFactors_correct"}
Let $G$ be any monoid with decidable equality. For $x\in G$, a finite list $P$ of natural numbers, and $m\in\mathbb N$, assume

$$
m>0,\qquad x^m=1,\qquad
\forall p\in\mathbb N,\quad
\bigl(p\text{ is prime}\ \land\ p\mid m\bigr)\Longrightarrow p\in P.
$$

Put $M=\operatorname{stripFactors}(x,P,m)$. Then

$$
M>0,\qquad M\mid m,\qquad x^M=1,\qquad M=\operatorname{orderOf}(x).
$$
:::

Coverage concerns the **original input $m$**: each prime divisor must itself occur in $P$. It is a correctness premise, not a proof supplied as an additional function argument. The list may repeat entries or include extra composites, $0$, and $1$. No group, finiteness, commutativity, or cancellation assumption is required. Entries $0$ and $1$ never trigger recursion; the exponent $m=0$ always returns $0$ but lies outside this correctness statement. The case $m=1,P=[]$ is included.

::: proof
Write $r=\operatorname{orderOf}(x)>0$. Strong induction on a single divisor $p>1$ shows that the output remains a positive returning divisor with $p\nmid M/r$ (otherwise $M=p(rj)$ would satisfy all four recursion guards, contradicting termination). Inducting along $P$, subsequent returning divisors satisfy $B\mid A\Rightarrow B/r\mid A/r$, so previously excluded factors cannot reappear. Every prime divisor $p$ of the final $M$ divides $m$ and hence lies in $P$, forcing $p\nmid M/r$ and $x^{M/p}\ne 1$; the standard prime-divisor order criterion then yields $M=r$. The full proof is checked by the Lean kernel.
:::

**Continue from the same selector's return.** Suppose the preceding `select a N L = some m` holds. Keep the same actual parameters $c$, $N\ge2$, and $x=(a:\operatorname{ZMod}N)$. The return contract gives $m>0,x^m=1$. A list $P$ covering this original $m$ therefore makes `stripFactors x P m` equal the same base's true order, even if that order was absent from the original menu. A return `none` still means no positive entry passed; it supplies no positive exponent to this theorem. With the native positive circuit, continue to reflect both observed labels before constructing the original menu and selecting, then process the same base. This step does not replace the sampling law.

For $N=21,a=2$, input $m=12,P=[2,3]$ gives $6$; input $m=132,P=[2,3,11]$ also gives $6$, removing the odd excess factor $11$ left after halving. For the identity and $m=12$, the list $[2,3]$ gives $1$, whereas $[2]$ gives $3$ and $[6]$ gives $2$. In the last case, both original prime divisors $2,3$ divide a listed entry $6$, but neither occurs as an entry. Divisibility into some list member cannot replace the theorem's coverage condition.

**How many power tests does the program actually call?** Keep the original input, guards, and output, and add a count component. First check the arithmetic conditions $1<p$, $0<m$, and $p\mid m$. If any fails, no power-equality test is called and the count is $0$. If all pass, call the interface $x^{m/p}=1$ once, counting $1$ whether it succeeds or fails. Only success recurses, at the same quotient $m/p$. The corresponding computable pair is defined by

```text
stripFactorCost x p m =
  if 1 < p ∧ 0 < m ∧ p ∣ m then
    if x ^ (m / p) = 1 then
      let r := stripFactorCost x p (m / p)
      (r.1, r.2 + 1)
    else (m, 1)
  else (m, 0)

stripFactorsCost x P m =
  P.foldl (fun r p =>
    let s := stripFactorCost x p r.1
    (s.1, r.2 + s.2)) (m, 0)
```

The fold still processes the original list $P$ in its original order: the first component carries the current exponent, and the second accumulates calls. Write $\Phi(n)=\lfloor\log_2 n\rfloor$ for $n>0$, with the convention $\Phi(0)=0$.

::: {.theorem #thm-shor-prime-stripping-cost title="Exact output and a logarithmic power-test bound" lean="D5/S3/FiniteGroups/Cyclic/VerifiedPrimeFactorStrippingCost.stripFactorsCost_spec"}
For every monoid $G$ with decidable equality, every element $x\in G$, every finite list $P$ of natural numbers, and every $m\in\mathbb N$, put

$$
(M,C)=\operatorname{stripFactorsCost}(x,P,m).
$$

Then both clauses hold:

$$
\begin{aligned}
M&=\operatorname{stripFactors}(x,P,m),\\
C&\le |P|+\Phi(m).
\end{aligned}
$$
:::

This count bound requires neither $m>0$ nor $x^m=1$. It also requires no prime-factor coverage, primality of entries, absence of duplicates, finiteness, group structure, or cancellation. For $m=0$, every entry stops at the arithmetic guard and the result is $(0,0)$; an empty list returns $(m,0)$. Entries $0$ and $1$ call no power test, while arbitrary other natural entries follow the original guards. The preceding exact-order theorem still requires its original positivity, returning, and coverage conditions.

::: proof
Strong induction shows both programs stop under identical guards or recurse at the same $m/p$, establishing equality of the first components along the fold. For each entry, the potential inequality $c+\Phi(n')\le 1+\Phi(n)$ holds directly on terminal branches, while a successful test with $p\ge 2$ satisfies $\Phi(n/p)+1\le\Phi(n/2)+1=\Phi(n)$ so the drop in logarithmic potential pays the unit cost. Telescoping along $P$ and dropping the nonnegative $\Phi(M)$ yields $C\le |P|+\Phi(m)$. The full proof is checked by the Lean kernel.
:::

For example, retain $N=21,a=2,m=132,P=[2,3,11]$. The tested exponents are $66,33,22,6$, with residues $1,8,16,1$, respectively. The first and last tests succeed, and the two failed tests also count, so the returned pair is $(6,4)$. Finally $11\nmid6$: only the arithmetic guard is checked, with no additional power test.

The classical repeated-division order algorithm appears in Andrew V. Sutherland, MIT 18.783, Spring 2015, Lecture 8, §8.3, Algorithm 8.2, printed page 3 ([lecture notes](https://math.mit.edu/classes/18.783/2015/LectureNotes8.pdf)). The notes start from a returning multiple in an additive group and its prime factorization. Here multiplication and the identity replace addition and zero; the statement permits arbitrary decidable monoids and extra list entries. No algorithmic originality is claimed. The count bound above is a direct derivation for that classical algorithm; no mathematical originality is claimed.

This conditional algorithm supplies no method for acquiring $P$ or efficiently factoring the exponent. With verified coverage, a positive returning exponent is indeed processed into the true order; obtaining the information needed for coverage remains a separate task. The logarithmic bound counts only calls to the power-equality interface. It excludes acquiring $P$, evaluating arithmetic guards, and multiplications inside modular exponentiation, and supplies no running-time, bit-complexity, quantum-gate, or complete Shor complexity bound. No new quantum success probability, uniform-unit sampler, guarantee for arbitrarily correlated repetitions, hardware implementation, or complete recursive integer-factorization result follows here. Combining the classical Good law with fixed-base quantum observations still requires an explicit common joint law.

**From the true order to factors: which bases fail?** Start with $N=15$ and $a=2$. The local orders modulo $3$ and $5$ are $2$ and $4$, so the global true order is $r=\operatorname{lcm}(2,4)=4$. The half-order power $2^2$ is locally $1$ and $-1$, respectively, and therefore is neither $1$ nor $-1$ modulo $15$. What matters is how many factors of $2$ occur in each local order: here, $1$ and $2$. We first count failing tuples in an arbitrary finite family of cyclic groups, then transport the same event to the actual unit group.

::: {.theorem #thm-half-order-family-failure-count title="Half-Order Failure Count in Finite Cyclic Families" lean="D5/S3/FiniteGroups/Cyclic/HalfOrderSynchronization.failure_count_le"}
For every nonempty finite index type $I$ and every family of groups $(G_i)_{i\in I}$, assume each $G_i$ is finite and cyclic, and specify $\epsilon_i\in G_i$ with $\operatorname{ord}(\epsilon_i)=2$. Put

$$
\begin{aligned}
P&=\prod_{i\in I}G_i,\qquad k=|I|,\qquad \epsilon=(\epsilon_i)_{i\in I},\\
\operatorname{Good}_{\epsilon}(x)
&\Longleftrightarrow \operatorname{Even}(\operatorname{ord}(x))
\ \land\ x^{\operatorname{ord}(x)/2}\ne\epsilon,\\
\operatorname{Bad}&=\{x\in P:\neg\operatorname{Good}_{\epsilon}(x)\}.
\end{aligned}
$$

Here $\operatorname{ord}$ is the true group-element order, and $/2$ is natural-number division. Then

$$
|\operatorname{Bad}|\,2^{k-1}\le |P|.
$$

The factor sizes may differ, and the product $P$ need not be cyclic. The count includes every tuple, including the identity and tuples of odd order, and allows $k=1$.
:::

::: proof
Write $d_i=\operatorname{ord}(x_i)$, $r=\operatorname{lcm}_i d_i$, and let $v_2(d)$ denote the $2$-adic valuation of $d$. In each even-order cyclic factor, for any even multiple $M$ of $\operatorname{ord}(z)$ we have $z^{M/2}=1\iff v_2(\operatorname{ord} z)<v_2(M)$ and $z^{M/2}=\epsilon_i$ otherwise; hence $x\in\operatorname{Bad}$ if and only if all coordinates share a common valuation $t=v_2(d_i)$. Choosing a full-order generator $g_i$ in each factor toggles the half-power between $1$ and $\epsilon_i$ and strictly changes $v_2$. Fixing an anchor coordinate $i_0\in I$ and toggling the remaining $k-1$ coordinates by $g_i$ according to Boolean bits yields an injection $\operatorname{Bad}\times\{0,1\}^{I\setminus\{i_0\}}\hookrightarrow P$ (the anchor recovers $t$, which recovers every bit and hence $x$), giving the bound. The full proof is checked by the Lean kernel.
:::

This common-valuation count is the classical argument in Shor (1997), Section 5; no new mathematical priority is claimed. The application below derives consequences from that count together with order, congruence, and coprime-cancellation facts, without attributing an entire factoring procedure to the theorem above.

::: {.example #ex-shor-actual-unit-factors title="Actual-Unit CRT Counts and Both Factor Certificates on the Same Event"}
**Full prime powers.** Take any odd natural $N>1$. Let $I$ be its set of distinct prime factors, $k=|I|$, and put

$$
e_p=N.\operatorname{factorization}(p),\qquad
G_p=(\mathbb Z/p^{e_p}\mathbb Z)^\times,\qquad
U_N=(\mathbb Z/N\mathbb Z)^\times.
$$

The index set is nonempty, every $e_p>0$, and every $p$ is an odd prime. Each full prime-power unit group $G_p$ is cyclic. Its literal unit $-1$ squares to $1$ and differs from $1$, so has order $2$. Indeed, $p^{e_p}\ge p\ge3$, whereas $-1=1$ modulo $n$ is possible only for $n=1$ or $2$.

The Chinese remainder ring equivalence lifts to a multiplicative equivalence

$$
\mathcal E:U_N\ \simeq\ \prod_{p\in I}G_p.
$$

This isomorphism is induced directly by the Chinese remainder ring isomorphism on unit groups, identifying the units of the product ring with the product of the prime-power unit groups. It preserves true orders and every natural power, and sends literal $-1$ to coordinatewise literal $-1$. Consequently, for

$$
\operatorname{Good}(u)\ \Longleftrightarrow\
\operatorname{Even}(\operatorname{ord}(u))\ \land\
u^{\operatorname{ord}(u)/2}\ne-1,
$$

we have $\operatorname{Good}(u)\Longleftrightarrow\operatorname{Good}_{(-1)_p}(\mathcal E(u))$. Restricting $\mathcal E$ to the failure subsets gives a bijection between actual failing units and failing tuples, simultaneously preserving the cardinalities of both the failure subset and the full carrier. In particular, if

$$
\begin{aligned}
T&=|U_N|=\prod_{p\in I}|G_p|,\\
F&=|\{u\in U_N:\neg\operatorname{Good}(u)\}|,\qquad
S=|\{u\in U_N:\operatorname{Good}(u)\}|,
\end{aligned}
$$

then [@thm-half-order-family-failure-count] yields $F\,2^{k-1}\le T$. Here $T>0$ because the carrier contains the identity, $2^{k-1}>0$, and $S+F=T$. Dividing by these positive quantities in the real or rational numbers gives

$$
\Pr_{u\sim\operatorname{Unif}(U_N)}[\operatorname{Good}(u)]
=\frac ST=1-\frac FT\ge1-\frac1{2^{k-1}}.
$$

This probability uses **uniform sampling of the full actual unit group**. The identity remains sampled and has false Good, since its order is $1$. If $N$ is not a prime power, its prime-factor set is nonempty and does not have cardinality $1$, so $k\ge2$. The failure proportion is then at most $1/2$ and success at least $1/2$. Prime powers with $k=1$ remain covered by the count, which gives only the lower bound $0$ for success. Every actual exponent is retained, with no squarefree restriction.

**The same Good gives both proper factors.** This deterministic step requires only natural $N>2$ and $\gcd(a,N)=1$; it also applies to even $N$. Let $u$ be the unit represented by $a$, put $r=\operatorname{ord}(u)$, and assume $\operatorname{Good}(u)$. Finiteness gives $r>0$, and evenness gives $m=r/2$ with $0<m<r$. Minimality of the true order excludes $u^m=1$, Good excludes $u^m=-1$, and

$$
(u^m)^2=u^{2m}=u^r=1.
$$

An arbitrary even period cannot replace the true order here. Coprimality and $N>2$ exclude $a=0$, so $a\ge1$ and the natural number $x=a^m\ge1$. Coercing the unit power to $\mathbb Z/N\mathbb Z$ identifies the residue of $x$ with $u^m$. The bound $1\le x$ ensures that natural subtraction $x-1$ matches the ring difference in $\mathbb Z/N\mathbb Z$. Therefore

$$
\begin{aligned}
N&\mid(x-1)(x+1),\\
N&\nmid x-1,\qquad N\nmid x+1.
\end{aligned}
$$

The first line follows because $(x-1)(x+1)=x^2-1$ has zero residue; the second follows from $u^m\ne1$ and $u^m\ne-1$, respectively. If $\gcd(x-1,N)=1$, coprime cancellation in the product forces $N\mid x+1$, a contradiction. Symmetrically, $\gcd(x+1,N)=1$ forces $N\mid x-1$, also a contradiction. Each gcd is positive and at most $N$; equality to $N$ would force divisibility of the corresponding factor. Thus, simultaneously,

$$
\begin{aligned}
1&<\gcd(a^m-1,N)<N,\qquad \gcd(a^m-1,N)\mid N,\\
1&<\gcd(a^m+1,N)<N,\qquad \gcd(a^m+1,N)\mid N.
\end{aligned}
$$

**Changing representatives preserves the gcd pair.** Keep $N>2$. For an actual unit $u$, put $m=\operatorname{ord}(u)/2$, let $b$ be the canonical natural representative of $u$, and let $t$ be the canonical natural representative of $u^m$. Both are coprime to $N$, hence $b,t\ge1$. Every natural representative $a$ satisfying $(a:\mathbb Z/N\mathbb Z)=u$ is also coprime to $N$ and satisfies $a\ge1$. Compatibility of powers with residues gives

$$
a^m\equiv t\pmod N,\qquad b^m\equiv t\pmod N.
$$

These are congruences, not natural-number equalities. Since $a^m,b^m,t$ are all at least $1$, subtracting $1$ and adding $1$ both preserve congruence modulo $N$, and congruence modulo $N$ preserves the gcd with $N$, giving

$$
\begin{aligned}
\bigl(\gcd(a^m-1,N),\gcd(a^m+1,N)\bigr)
&=\bigl(\gcd(t-1,N),\gcd(t+1,N)\bigr),\\
\bigl(\gcd(b^m-1,N),\gcd(b^m+1,N)\bigr)
&=\bigl(\gcd(t-1,N),\gcd(t+1,N)\bigr).
\end{aligned}
$$

The two certificates therefore hold for the original representative's power, the canonical base's power, and the canonical half-power representative. Write $\operatorname{Both}_N(z)$ when each of $\gcd(z-1,N)$ and $\gcd(z+1,N)$ divides $N$ and lies strictly between $1$ and $N$. The certified event is explicitly

$$
\begin{aligned}
C(u)\ \Longleftrightarrow\ &\operatorname{Good}(u)\ \land\ \operatorname{Both}_N(b^m)\ \land\ \operatorname{Both}_N(t)\\
&\land\ \bigl(\forall a\in\mathbb N,\ (a:\mathbb Z/N\mathbb Z)=u
\Rightarrow\operatorname{Both}_N(a^m)\bigr).
\end{aligned}
$$

The deterministic argument proves $\operatorname{Good}(u)\Rightarrow C(u)$; projection to the first conjunct proves the converse. The identity map thus restricts to a bijection of the success subtypes, so

$$
|\{u\in U_N:C(u)\}|=S.
$$

Returning to uniform unit sampling for odd $N>1$, the same event with both certificates has probability exactly $S/T$. It inherits the bound $1-1/2^{k-1}$, and at least $1/2$ when $N$ is not a prime power. Adjoining certificates changes neither the success event nor its sampling carrier.
:::

Classical unit sampling and the preceding actual quantum measurement at a fixed base are different random choices. Their Good and candidate-list probabilities cannot simply be multiplied: a combination needs an explicit common sampling law and the appropriate conditional probabilities. The all-pairs least-common-multiple list-membership bound for exactly two actual observations has been derived above under an explicit independent-reset premise, and least-passing-entry selection gives the same bound for exact output. The argument still supplies no efficient uniform-unit sampler, certified exact-order selector from the full candidate least-common-multiple list, guarantee for arbitrary correlated repetitions, complete recursive prime-factorization implementation, or bit and gate complexity. Concentration of the conditional posterior comb retains its earlier literature boundary.
