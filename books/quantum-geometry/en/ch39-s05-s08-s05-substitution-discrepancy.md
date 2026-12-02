# O.2.5 Alternating substitution discrepancy and log-squared bounds {#sec-ch39-s05-s08-s05-substitution-discrepancy}

For the Tribonacci word, ordinary letter-count balance and a sum weighted by position parity are different observables. Retain the letter encoding $A=0$, $B=1$, $C=2$ and take integer weights

$$
\begin{aligned}
w(A)&=2,\qquad w(B)=1,\qquad w(C)=0,\\
F(v)&=\sum_{r=0}^{|v|-1}(-1)^r w(v_r),\\
W_{[s,s+m)}&=W_sW_{s+1}\cdots W_{s+m-1}.
\end{aligned}
$$

Here $s,m\in\mathbb N$, positions start at zero, and the empty word $\varepsilon$ has $F(\varepsilon)=0$. Each interval starts with a positive sign, independently of the parity of its global start $s$. The preceding hoppings are exactly $t_X=\rho^{w(X)}$, so finite products satisfy

$$
\prod_{r=0}^{m-1}t_{W_{s+r}}^{\,(-1)^r}
=\rho^{F(W_{[s,s+m)})}.
$$

This explains why alternating charge enters estimates of hopping ratios, without yet giving a spectral bound. The exact statement and construction below come from the [source proof of the Tribonacci prefix refutation](https://github.com/the-omega-institute/trureturing/pull/30577).

::: {.theorem #thm-ch39-p2e-tribonacci-prefix-log-refutation title="Failure of a Uniform Logarithmic Interval Bound for the Actual Tribonacci Word" lean="D5/S1/Words/TribonacciPrefixRefutation.result"}
For the fixed actual word $W$ and integer weights $w$ above,

$$
\neg\left(
\begin{aligned}
&\exists K\in\mathbb R,\quad 0<K\ \land\\
&\forall s,m\in\mathbb N,\quad
\left|F(W_{[s,s+m)})\right|
\le K\log(m+2)
\end{aligned}
\right).
$$

In this inequality, the integer charge and natural-number length are viewed as real numbers, and $\log$ is the natural logarithm. The quantifiers include $m=0$, with no lower length cutoff or restriction on the start.
:::

::: proof
Set $\tau=\sigma^4$ and extend it to finite words by concatenation. Four literal substitution steps give

$$
\begin{aligned}
\tau(A)&=ABACABAABACAB,&|\tau(A)|&=13,\\
\tau(B)&=ABACABAABAC,&|\tau(B)|&=11,\\
\tau(C)&=ABACABA,&|\tau(C)|&=7.
\end{aligned}
$$

Every $\tau^n(X)$ has odd length: at $n=0$ its length is one, and the next level concatenates $13$, $11$, or $7$ preceding-level blocks of odd length. This proves the assertion simultaneously for all letters by induction. For arbitrary finite words, concatenation satisfies

$$
F(uv)=F(u)+(-1)^{|u|}F(v).
$$

Thus, when expanding $\tau^{n+1}(X)$, each preceding-level block reverses the sign of the next block. Write $a_n=F(\tau^n(A))$, $b_n=F(\tau^n(B))$, and $c_n=F(\tau^n(C))$. Alternating block signs in the three literal images above gives the recurrence, valid for every $n\in\mathbb N$,

$$
\begin{aligned}
(a_0,b_0,c_0)&=(2,1,0),\\
a_{n+1}&=a_n,\\
b_{n+1}&=2a_n-b_n,\\
c_{n+1}&=4a_n-2b_n-c_n.
\end{aligned}
$$

The recurrence $a_{n+1}=a_n$ and its initial value give $a_n=2$, so the recurrence for $b$ becomes $b_{n+1}-2=-(b_n-2)$. Set $d_n=(-1)^n(c_n-2)$; the recurrence for $c$ becomes $d_{n+1}=d_n-2$, with $d_0=-2$. The solution at every level is therefore

$$
\begin{aligned}
a_n&=2,\\
b_n&=2-(-1)^n,\\
c_n&=2-(2n+2)(-1)^n.
\end{aligned}
$$

The charge of a whole $A$ image remains $2$, but this does not control its internal prefixes. Define the explicit finite-word family

$$
U_0=\varepsilon,\qquad
U_{n+1}=\tau^{n+1}(C)U_n,\qquad m_n=|U_n|.
$$

The new block is prepended. The literal identity $\tau(A)=\tau(C)\,A\,BACAB$ gives

$$
\tau^{n+1}(A)=
\tau^{n+1}(C)\,\tau^n(A)\,\tau^n(BACAB).
$$

The empty word $U_0$ is a prefix of $A$. If $\tau^n(A)=U_nR_n$, the identity becomes

$$
\tau^{n+1}(A)=
U_{n+1}R_n\,\tau^n(BACAB).
$$

Inductively, $U_n$ is a literal prefix of $\tau^n(A)=\sigma^{4n}(A)$, hence

$$
W_{[0,m_n)}=U_n.
$$

This uses the original infinite word starting from $A$, with no additional occurrence assumption, cyclic closure, or position shift. All three fourth images are nonempty, so $m_n>0$ for $n\ge1$. Simultaneous induction over all letters uses at most thirteen preceding-level images at each step and gives $|\tau^n(X)|\le13^n$. Prefix containment then yields

$$
0<m_n\le|\tau^n(A)|\le13^n\qquad(n\ge1).
$$

Let $q_n=F(U_n)$. The prepended block $\tau^{n+1}(C)$ has odd length, so

$$
q_0=0,\qquad q_{n+1}=c_{n+1}-q_n.
$$

To solve this accumulation explicitly, set $r_n=(-1)^n(q_n-1)$. Substitution of the formula for $c_{n+1}$ gives $r_0=-1$ and $r_{n+1}=r_n-(2n+4)$. Summation yields

$$
\begin{aligned}
q_n&=1-(-1)^n(n^2+3n+1)\\
&=\begin{cases}
-n(n+3),&n\text{ even},\\
(n+1)(n+2),&n\text{ odd}.
\end{cases}
\end{aligned}
$$

Consequently $|q_n|\ge n^2$, including $n=0$. For $n\ge1$, we have $13^n\ge1$ and $3\le3^n$, so the length bound gives $m_n+2\le13^n+2\le3\cdot13^n\le39^n$, and therefore

$$
\log(m_n+2)\le n\log39.
$$

Now suppose the uniform bound negated in the theorem holds. Take its constant $K>0$ and choose a natural number $n>K\log39$. Since $K\log39>0$, we have $n\ge1$. On an actual prefix starting at zero,

$$
\begin{aligned}
\left|F(W_{[0,m_n)})\right|
&=|q_n|\ge n^2\\
&>Kn\log39
\ge K\log(m_n+2),
\end{aligned}
$$

contradicting the uniform bound at $s=0$, $m=m_n$. This contradiction covers every positive real $K$. The explicit family starting at zero is a construction within the proof, with no extra hypothesis and no extrapolation from finite samples. The full proof is checked by the Lean kernel.
:::

The counterexample family shows how charge can accumulate across levels in certain actual prefixes. Controlling intervals of every length at every start also requires control of all prefixes inside each level's blocks. A reusable estimate, independent of the Tribonacci alphabet, supplies this step: at each level, at most one child block remains unfinished, while the charges of the complete children contribute a sum over levels.

The prefix envelope controls every truncated prefix of a general substitution word, and the uniform squared-logarithmic bound controls every interval of the actual Tribonacci word. The later convergence theorem [@thm-ch39-p2e-tribonacci-open-chain-zero-gap] gives convergence to zero of the minimum absolute eigenvalue along the full sequence of specified even open prefixes for each fixed $0<\rho<1$. Appendix O.2.6 gives two quantitative spectral estimates by hand. The bound for the specified even open prefixes is uniform in the hopping parameter, and the sharp asymptotic at fixed coupling is uniform over starts. See [@ex-ch39-p2e-tribonacci-prefix-rate] and [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic].

::: {.lemma #lem-ch39-p2e-substitution-prefix-envelope title="A Level Prefix Envelope for Substitution Words" lean="D5/S1/Words/SubstitutionPrefixEnvelope.prefix_envelope"}
Let $\mathcal A$ be any alphabet, let $w:\mathcal A\to\mathbb Z$ be an integer weight, and let $f$ send each letter to a finite word, extended to finite words by concatenation. Take $f^0(a)$ to be the one-letter word $a$, and set

$$
Q(v)=\sum_{r=0}^{|v|-1}(-1)^r w(v_r).
$$

Suppose $M\in\mathbb Z$, $B\in\mathbb N$, and $H:\mathbb N\to\mathbb Z$ satisfy

$$
\begin{aligned}
&0\le M,\qquad 0\le H(i)
&&\text{for every }i\in\mathbb N,\\
&|w(a)|\le M,\qquad |f(a)|\le B
&&\text{for every }a\in\mathcal A,\\
&|Q(f^i(a))|\le H(i)
&&\text{for every }i\in\mathbb N,\ a\in\mathcal A.
\end{aligned}
$$

Then, for every $j,t\in\mathbb N$ and $a\in\mathcal A$,

$$
\left|Q\bigl(\operatorname{take}_t(f^j(a))\bigr)\right|
\le P(j):=M+B\sum_{i=0}^{j-1}H(i).
$$

Here $\operatorname{take}_t$ takes the first $\min(t,|f^j(a)|)$ letters, and the sum is empty at $j=0$. The conclusion includes empty prefixes, whole images, and indices beyond the word's end. It requires neither a finite alphabet, nonempty images, nor any prescribed parity of image lengths.
:::

::: {.proof #pf-ch39-p2e-substitution-prefix-envelope}
This proof follows the statement and argument of [the source declaration `prefix_envelope`](lean:D5/S1/Words/SubstitutionPrefixEnvelope.prefix_envelope).

The alternating charge with a local positive first sign satisfies $Q(uv)=Q(u)+(-1)^{|u|}Q(v)$, hence $|Q(uv)|\le|Q(u)|+|Q(v)|$. A level-zero image is a single letter, so every prefix has absolute charge at most $M$. Write $f^{j+1}(a)$ as the concatenation of at most $B$ level-$j$ children specified by $f(a)$. Each prefix consists of complete children followed by at most one child's prefix. The complete part contributes at most $BH(j)$, and induction bounds the unfinished part by $P(j)$, giving $P(j)+BH(j)=P(j+1)$. An index beyond the total length leaves only complete blocks; empty images add no charge. This induction uses absolute values while retaining the exact concatenation phase.

The full proof is checked by the Lean kernel.
:::

For the literal Tribonacci word, the complete-block charge formulas give a linear $H(j)$, so this estimate yields a quadratic $P(j)$. To obtain a bound independent of the start, we must also place each actual interval inside blocks at a suitable level.

::: {.theorem #thm-ch39-p2e-tribonacci-uniform-log-squared title="A Uniform Squared-Logarithmic Interval Bound for the Actual Tribonacci Word" lean="D5/S1/Words/TribonacciUniformLogSquared.uniform_log_squared"}
Take $\sigma(A)=AB$, $\sigma(B)=AC$, and $\sigma(C)=A$, and let $W=\lim_{n\to\infty}\sigma^n(A)$ be the infinite word starting from $A$, indexed from zero. Assign integer weights $w(A)=2$, $w(B)=1$, and $w(C)=0$, and define the charge with a positive first sign within each interval:

$$
F(W_{[s,s+m)})=\sum_{r=0}^{m-1}(-1)^r w(W_{s+r}).
$$

There exists a real constant $C>0$, independent of both start and length, such that

$$
\forall s,m\in\mathbb N,\qquad
\left|F(W_{[s,s+m)})\right|
\le C\bigl(\log(m+2)\bigr)^2.
$$

The integer charge and natural-number length are viewed as real numbers in this inequality, and $\log$ is the natural logarithm. The quantifiers include $m=0$, when the charge is zero. The first sign remains positive even when $s$ is odd.
:::

::: {.proof #pf-ch39-p2e-tribonacci-uniform-log-squared}
This proof follows the statement and argument of [the source declaration `uniform_log_squared`](lean:D5/S1/Words/TribonacciUniformLogSquared.uniform_log_squared).

**From complete blocks to prefixes.** Retain $\tau=\sigma^4$, whose three image lengths are $13,11,7$. The complete-block charges computed above are $2$, $2-(-1)^j$, and $2-(2j+2)(-1)^j$. Thus, for every letter $X$ and level $j$,

$$
|F(\tau^j(X))|\le H(j):=2j+4.
$$

Apply [@lem-ch39-p2e-substitution-prefix-envelope] with $M=2$, $B=13$, and this $H$. Every prefix of every level-$j$ image has the common envelope

$$
\begin{aligned}
P(j)&=2+13\sum_{i=0}^{j-1}(2i+4)\\
&=2+13j^2+39j.
\end{aligned}
$$

This controls every truncation position; the constant charge $2$ of a complete $A$ block cannot replace it.

**From prefixes to local intervals.** Let $v$ be a contiguous subword of $T=\tau^j(X)\tau^j(Y)$. Each prefix of $T$ is the concatenation of at most one prefix from each block, so its absolute charge is at most $2P(j)$. If $R$ is the prefix preceding $v$, then both $R$ and $Rv$ are prefixes of $T$, and

$$
F(Rv)-F(R)=(-1)^{|R|}F(v).
$$

Taking absolute values gives

$$
|F(v)|\le4P(j)\le156(j+1)^2\qquad(j\in\mathbb N).
$$

This two-block estimate requires no odd-length hypothesis and assumes no occurrence of these blocks in the infinite word. An interval contained in a single block also qualifies, since it is a contiguous subword of $\tau^j(X)\tau^j(X)$.

**Containment in the actual word.** Each $\tau$ image has length at least $7$. Starting with length one at level zero, simultaneous induction over all letters concatenates at least seven preceding-level images at every step, giving

$$
|\tau^j(X)|\ge7^j\qquad\text{for every }j\in\mathbb N,\ X\in\{A,B,C\}.
$$

Now fix any $s$ and $m>0$. Take $k=\lfloor\log_7 m\rfloor$ and $j=k+1$, so $7^k\le m<7^j$. Choose $N\ge j$ large enough that $s+m\le|\tau^N(A)|$. These $A$ images are actual prefixes of $W$, so $W_{[s,s+m)}$ is exactly the word obtained by dropping the first $s$ letters of $\tau^N(A)$ and taking the next $m$. The concatenation identity for substitution iterates gives

$$
\tau^N(A)=\tau^j\bigl(\tau^{N-j}(A)\bigr).
$$

The right side is a concatenation of level-$j$ blocks in their actual order, each strictly longer than $m$. Starting in the block containing its first letter, an interval of length $m$ either stays there or enters the immediately following block. In the latter case its remaining length is less than $m$, so it cannot cross the entire second block. If the starting block is already the last one, the total-length condition ensures that the interval ends inside it. Thus the whole actual interval lies in one block or two adjacent blocks, and the bound $156(j+1)^2$ applies. The higher level $N$ merely accommodates the start $s$; the level $j$ determining the bound depends only on $m$.

**From level to length.** Since $2^k\le7^k\le m$, monotonicity of the logarithm gives

$$
\begin{aligned}
k\log2&\le\log(m+2),\\
\log2&\le\log(m+2),\\
(j+1)\log2=(k+2)\log2&\le3\log(m+2).
\end{aligned}
$$

Both sides are nonnegative and $\log2>0$. Squaring and inserting the interval estimate yields

$$
\begin{aligned}
|F(W_{[s,s+m)})|
&\le156(j+1)^2\\
&\le\frac{1404}{(\log2)^2}\bigl(\log(m+2)\bigr)^2.
\end{aligned}
$$

An empty interval has zero charge and satisfies the same inequality directly. Hence $C=1404/(\log2)^2>0$ is one sufficient witness for the existential statement; no optimization of this constant is asserted.

The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-ch39-p2e-tribonacci-refutation-boundaries title="Alternating Discrepancy, Spectral Literature, and Physical Scope"}
**Literature background and scope, not a formalized physical conclusion of this book.** The square in the prefix estimate $|q_n|\ge n^2$ is a square of the substitution level $n$, but the existing length estimates also determine the worst-case order. In this remark, write $Q(s,m)=F(W_{[s,s+m)})$, with charges and lengths viewed as real numbers in the following inequalities. For $n\ge1$, we already have $0<\log(m_n+2)\le n\log39$. Both sides are nonnegative and $\log39>0$, so squaring and applying [@thm-ch39-p2e-tribonacci-uniform-log-squared] gives, with one $C>0$,

$$
\begin{aligned}
\frac{(\log(m_n+2))^2}{(\log39)^2}
&\le n^2\le|q_n|=|Q(0,m_n)|\\
&\le C(\log(m_n+2))^2.
\end{aligned}
$$

The recursion gives $m_{n+1}=|\sigma^{4(n+1)}(C)|+m_n>m_n$, since every letter image is nonempty. These actual prefix lengths therefore increase strictly and are unbounded, giving matching squared-logarithmic bounds along this sequence. At $n=0$, we have $m_0=q_0=0$, outside the scope of this positive lower bound.

To distinguish a length cutoff from an exact length, define in this remark

$$
\begin{aligned}
P(M)&=\max_{\substack{m\in\mathbb N\\0\le m\le M}}|Q(0,m)|,\\
R(M)&=\sup_{\substack{s\in\mathbb N\\m\in\mathbb N,\ m\le M}}|Q(s,m)|.
\end{aligned}
$$

Here $M\in\mathbb N$; in $R(M)$, the start $s$ ranges over all natural numbers, without a restriction by $M$. The maximum defining $P(M)$ is over a nonempty finite set, and the uniform upper bound makes the nonempty set defining $R(M)$ bounded above. For every positive natural $M$, the same constant $C>0$ satisfies

$$
\begin{aligned}
\frac{(\log(M+2))^2}{4(\log39)^2}
&\le P(M)\le R(M)\\
&\le C(\log(M+2))^2.
\end{aligned}
$$

The lower bound follows directly from the existing prefix estimates. For $M\ge13$, take $n=\lfloor\log_{13}M\rfloor\ge1$. Then $13^n\le M<13^{n+1}$ and $m_n\le13^n\le M$, so $P(M)\ge|Q(0,m_n)|\ge n^2$. Also, $M+2\le3M$ gives

$$
\begin{aligned}
\log(M+2)&\le\log3+\log M\\
&\le\log3+(n+1)\log13\\
&\le(n+1)\log39\le2n\log39.
\end{aligned}
$$

Squaring and dividing by the positive number $4(\log39)^2$ proves the required lower bound. For $1\le M\le12$, use the actual one-letter prefix $W_{[0,1)}=A$, whose charge is $Q(0,1)=2$, so $P(M)\ge2$. Meanwhile, $\log(M+2)\le\log14<\log39$, so the required lower bound's left side is less than $1/4$. For the upper bound, for every $m\le M$ and arbitrary $s\in\mathbb N$, apply the uniform estimate and $0<\log(m+2)\le\log(M+2)$, then take the maximum or supremum. Taking $s=0$ gives $P(M)\le R(M)$. Thus the prefix running maximum and the running supremum over all starts both have squared-logarithmic order: the uniform upper bound has sharp worst-case order. The displayed two-sided bounds use coarse constants. At $M=0$, we have $P(0)=R(0)=0$, so the displayed positive lower bound fails.

Statements at every exact length require a separate distinction. Complete $A$ images supply another family of actual prefixes: put $\ell_n=|\sigma^{4n}(A)|$. The preceding identity $a_n=2$ and actual prefix containment give

$$
Q(0,\ell_n)=2,\qquad \ell_n\ge4n+1\qquad(n\in\mathbb N).
$$

The length bound follows from $\sigma^{k+1}(A)=\sigma^k(A)\sigma^k(B)$ for $k\ge0$: every $B$ image is nonempty, so the length starts at one and increases by at least one per step. Hence $\ell_n\to\infty$, while $|Q(0,\ell_n)|/(\log(\ell_n+2))^2\to0$. There are no $c>0$ and $m_0\in\mathbb N$ such that every $m\ge m_0$ satisfies $|Q(0,m)|\ge c(\log(m+2))^2$. Requiring this lower bound simultaneously at all starts also fails, since it includes start zero.

**Manual derivation.** Fix the exact length before taking the supremum over starts, and write $E(m)=\sup_{s\in\mathbb N}|Q(s,m)|$. The proof of the frozen prefix refutation supplies the words $U_n$ and their charges $q_n$. The frozen uniform squared-logarithmic bound makes each $E(m)$ finite, so $R(M)=\max_{0\le m\le M}E(m)$. Put $D_n=n^2+3n+1$. Then for every $n\in\mathbb N$,

$$
E(\ell_n)=\max_{0\le m\le\ell_n}E(m)=2D_n.
$$

The proof uses the charges of complete blocks and the prefix charges at the two endpoints. At $n=0$, we have $\ell_0=1$. The empty interval has zero charge and the largest single-letter charge is $2$, attained by the initial $A$.

Write $h_n(X)=|\tau^n(X)|$ and $\epsilon_n=(-1)^n$. The literal images show that $\tau(C)$ is a proper prefix of $\tau(B)$, which is a proper prefix of $\tau(A)$. Applying $\tau^{n-1}$ preserves these proper inclusions because every letter image under $\tau$ is nonempty. Thus $h_n(C)<h_n(B)<h_n(A)=\ell_n$ for $n\ge1$. For each block $\tau^n(X)$, its prefix charge at an offset $0\le t<h_n(X)$ is $S(t)=Q(0,t)$. At level zero the only offset in each block is zero, giving the empty prefix. For every $n\ge0$, the complete-block formulas above give $F(\tau^n(X))=2-\epsilon_n d_n(X)$, where $(d_n(A),d_n(B),d_n(C))=(0,1,2n+2)$.

Put $Z_n(t)=\epsilon_n(S(t)-1)$ and $D_{-1}=-1$. We prove the bound for $0\le t<\ell_n$ in the $A$ block, which covers the offset range of each of the three blocks.

$$
-D_n\le Z_n(t)\le D_{n-1}.
$$

At level zero the only offset is $t=0$, with $Z_0(0)=-1$. For $n\ge1$, write $\tau(A)=Y_0\cdots Y_{12}=ABACABAABACAB$. If $t$ falls at offset $u$ in child block $\tau^{n-1}(Y_i)$, then

$$
\begin{aligned}
Z_n(t)&=K_i-(-1)^i Z_{n-1}(u),\\
K_i&=\sum_{h=0}^{i-1}(-1)^h d_{n-1}(Y_h).
\end{aligned}
$$

In a level-zero child, the only proper offset gives the empty prefix. Each of the $i$ preceding odd-length children reverses the sign. Their constant charge terms contribute $2\sum_{h<i}(-1)^h$, and the child prefix contributes a constant term $(-1)^i$. These sum to $1$, which cancels in $S(t)-1$. Reading off the alternating partial sums of the weights $(0,1,2n)$ in the literal image gives

$$
\begin{aligned}
(K_i)_{i=0}^{12}&=\bigl(0,0,-1,-1,-2n-1,-2n-1,-2n-2,\\
&\qquad -2n-2,-2n-2,-2n-1,-2n-1,-1,-1\bigr).
\end{aligned}
$$

By induction, $\lvert Z_{n-1}(u)\rvert\le D_{n-1}$. For either parity of $i$, the recurrence gives the upper bound $D_{n-1}$ and the lower bound $-(2n+2)-D_{n-1}=-D_n$.

For $n\ge1$, decompose the actual word into level-$n$ blocks using $W=\tau^n(W)$. The letter counts of $\tau(A)$ and $\tau(C)$ are $(7,4,2)$ and $(4,2,1)$, so $2h_n(C)=\ell_n+\ell_{n-1}>\ell_n$. Since the $C$ block is shortest, any two blocks have combined length at least $2h_n(C)$. An interval of length $m\le\ell_n$ crosses at most two block boundaries, because three crossings would contain at least two complete intervening blocks.

Assign an endpoint at a boundary to offset zero in the block that follows it. Suppose the interval starts at offset $t$ in block $X_0$, crosses $j$ boundaries, and ends at offset $r$ in block $X_j$, where the $X_i$ are the letters that label the blocks. Each block has odd length, and the factor $(-1)^t$ restores the local sign at the start. The concatenation formula subtracts the starting prefix and adds the ending prefix, giving

$$
\begin{aligned}
\epsilon_n(-1)^t Q(s,m)
&=-\sum_{i=0}^{j-1}(-1)^i d_n(X_i)+(-1)^j Z_n(r)-Z_n(t).
\end{aligned}
$$

The constant terms of the alternating complete blocks cancel those of the two endpoint prefixes. The prefix bounds give the following estimates for the right-hand side.

$$
\begin{aligned}
j=0:\quad &|Z_n(r)-Z_n(t)|\le D_n+D_{n-1}\le2D_n,\\
j=1:\quad &-(2n+2)-2D_{n-1}\le -d_n(X_0)-Z_n(r)-Z_n(t)\le2D_n,\\
j=2:\quad
&|d_n(X_1)-d_n(X_0)+Z_n(r)-Z_n(t)|\\
&\hspace{2em}\le 2n+2+D_n+D_{n-1}=2D_n.
\end{aligned}
$$

Since $2n+2=D_n-D_{n-1}$, the lower bound for $j=1$ is also at least $-2D_n$. This bounds the absolute charge for every start and every $m\le\ell_n$.

For equality, take the adjacent $AA$ at zero-based positions $6$ and $7$ in $\tau(A)$. Applying $\tau^n$ gives adjacent copies of $\tau^n(A)$ in the actual word. Use offset $m_n=|U_n|$ in both copies, so that the interval has length exactly $\ell_n$. The offset is strictly less than the block length. In the prefix construction, $\tau^0(A)=U_0 A$, and if $\tau^n(A)=U_n R_n$, the next remainder is $R_{n+1}=R_n\tau^n(BACAB)$, which stays nonempty. Since $U_n$ is a concatenation of $n$ odd-length blocks, $(-1)^{m_n}=\epsilon_n$. The proof of [@thm-ch39-p2e-tribonacci-prefix-log-refutation] gives $q_n=1-\epsilon_n D_n$. With the sign reset at the start, the interval has charge

$$
Q\bigl(|\tau^n(ABACAB)|+m_n,\ell_n\bigr)
=(-1)^{m_n}(2-2q_n)=2D_n.
$$

The same $m_n$ gives $Z_n(m_n)=-D_n$, and for $n\ge1$ the offset $u=m_{n-1}$ in the first child gives $D_{n-1}$. The first three positive levels give $E(13)=10$, $E(149)=22$, and $E(1705)=38$, in agreement with the independent finite calculation. [Upstream finite certificate](https://github.com/the-omega-institute/trureturing/issues/30692#issuecomment-6889220282)

Let $\beta>1$ satisfy $\beta^3=\beta^2+\beta+1$, and put $\Lambda=\beta^4$. The literal identity $\sigma^3(A)=\sigma^2(A)\sigma(A)A$ gives $L_{k+3}=L_{k+2}+L_{k+1}+L_k$ for $L_k=|\sigma^k(A)|$. The minimum and maximum of $L_k/\beta^k$ for $k=0,1,2$ give positive bounds, which the recurrence propagates to every $k$. Since $\ell_n=L_{4n}$, we have $\log(\ell_n+2)=n\log\Lambda+O(1)$ and the ratio of the logarithms at adjacent cutoffs tends to $1$. For $\ell_n\le M<\ell_{n+1}$, we have $2D_n\le R(M)\le2D_{n+1}$. It follows that

$$
\lim_{M\to\infty}\frac{R(M)}{(\log(M+2))^2}
=\limsup_{m\to\infty}\frac{E(m)}{(\log(m+2))^2}
=\frac{2}{(\log(\beta^4))^2}.
$$

The upper bound on the exact-length limsup follows from $E(m)\le R(m)$, with equality in the limit along $m=\ell_n$.

**How many lengths approach the peak?** Write $\log_\Lambda x=\log x/\log\Lambda$. For $0\le\gamma<1$ put

$$
A_\gamma(M)=\#\{1\le m\le M:E(m)\ge(2-\gamma)(\log_\Lambda(m+2))^2\}.
$$

With $d=\log_\Lambda5$, uniformly for $0\le\gamma<1$ and all sufficiently large $M$,

$$
\log A_\gamma(M)=d\log M+
  \Theta\!\left(\sqrt{\log M+\gamma(\log M)^2}\right).
$$

Here the second term lies between two positive absolute constants times the displayed square root. In particular the count at the peak coefficient is $M^d\exp(\Theta(\sqrt{\log M}))$. The exponent tends to $d$ along every sequence $\gamma(M)\to0$.

First fix $\ell_{n-1}<m\le\ell_n$, so $\log_\Lambda(m+2)=n+O(1)$. The formula above for crossing at most two block boundaries gives $|Q(s,m)|\le |Z_n(t)|+|Z_n(u)|+O(n)$ at the two endpoint offsets $t,u$. For a length counted by $A_\gamma$ choose a factor attaining $E(m)$. Since each endpoint has $|Z_n|\le n^2+O(n)$, both must have $|Z_n|\ge(1-\gamma)n^2-O(n)$.

Expand $Z_r=K_i-(-1)^i Z_{r-1}$ along each endpoint address, choosing the initial sign to expand $|Z_n|$. With $r$ levels remaining, the table gives $K_i=-2r\,\mathbf1_{\{4\le i\le10\}}+O(1)$. Write the leading contribution as $2r c_r$, where $c_r\in\{-1,0,1\}$. A level with $c_r=1$ enters with a negative sign and has index between $4$ and $10$. The two endpoint expansions together can lose at most $\gamma n^2+O(n)$ from $2\sum_{r=1}^n2r$, by the bound on $|Q|$ and the uniform $O(n)$ total error. At a level with $c_r<1$ the loss is at least $2r$. Let $B$ be the union for both endpoints of these deficient levels and their immediately coarser neighbors when present, together with level $1$. Each deficient level and its neighbor contribute at most $2r+1$, giving $\sum_{r\in B}r\le\gamma n^2+Cn$. At every level outside $B$, the coefficients here and at the next finer level are both one on both addresses. The sign must stay negative, forcing each index to be odd. Both indices belong to $\{5,7,9\}$.

Write $a_r=|\tau^r(A)|,\ b_r=|\tau^r(B)|,\ c'_r=|\tau^r(C)|$. In each parent admitting the index, the lengths skipped before children $5,7,9$ are respectively $g_r,g_r+u_r,g_r+2u_r$, where

$$
g_r=3a_{r-1}+b_{r-1}+c'_{r-1},\qquad u_r=a_{r-1}+b_{r-1}.
$$

All parent images are prefixes of $\tau(A)$, and between indices $5$ and $7$ and again between $7$ and $9$ one skips one $A$ and one $B$. The difference of the two endpoint contributions at this level has just five possible values $d_ru_r$, $-2\le d_r\le2$. At a level in $B$ each index still determines the skipped prefix, so there are at most $13^2$ differences. The length $m$ is the terminal offset minus the initial offset plus the lengths of zero, one or two crossed blocks. The latter sum has boundedly many choices. For $W_n=\gamma n^2+Cn$ and $y=13^2/5$, the count in this range is therefore at most $O(5^n)$ times

$$
\sum_{\sum_{r\in B}r\le W_n}y^{|B|}
 \le e^{\lambda W_n}\prod_{r=1}^n(1+y e^{-\lambda r})
 \le \exp(\lambda W_n+y/\lambda)\qquad(\lambda>0).
$$

The last inequality uses $\sum_{r\ge1}e^{-\lambda r}=1/(e^\lambda-1)\le1/\lambda$. Taking $\lambda=\sqrt{y/W_n}$ and summing the shells up to $M$ gives $A_\gamma(M)\le C M^{\log_\Lambda5}\exp(C[\sqrt\gamma\log M+\sqrt{\log M}])$ for $M\ge2$, uniformly in $0\le\gamma<1$. Here $\log\ell_n=n\log\Lambda+O(1)$ and the factor $5^n$ grows geometrically.

For the lower bound, choose one offset in each of the actual adjacent blocks $\tau^n(AA)$, using $5,7,9$ independently at each level on each side. Starting in $A$, these choices always lead to $B,A,A$, so all are admissible. For these odd indices $K_i=-2r-1-\mathbf1_{\{i=7\}}$. Starting from $Z_0=-1$, each endpoint has $Z_n=-(n+1)^2-v_7$, where $v_7$ counts its choices of index $7$. The one-boundary formula across the first $A$ block gives $|Q|\ge2(n+1)^2$. The resulting lengths are $\ell_n+\sum_{r=1}^n d_ru_r$ with five independent difference digits at each level. Every $\tau$ image has length at least seven, so $u_{r+1}\ge7u_r$ and hence $u_r>4\sum_{i<r}u_i$. The largest differing digit distinguishes any two sums. Thus these are $5^n$ distinct lengths between $1$ and $2\ell_n$. The length recurrence gives $|\sigma^k(A)|\le2\beta^k$ by induction from $k=0,1,2$. Since $\beta>\sqrt3$, we have $2\ell_n+2\le6\Lambda^n<\Lambda^{n+1}$. Every one of these lengths therefore lies strictly above the threshold even at $\gamma=0$.

To get more distinct lengths, fix $0\le k<n$. At levels $n$ down to $k+1$ choose the same three odd indices on both sides, independently. In the remaining two level-$k$ blocks choose index $7$ at every remaining left step and any offset $0\le v<h_k(C)$ on the right. The left offset is the same for either possible parent $A,B$ and has $Z_k=-D_k$ by the exact formula above. With $Z_k(v)\le D_{k-1}$, the one-boundary formula gives

$$
|Q|\ge 2[(n+1)^2-(k+1)^2]+D_k-D_{k-1}
      =2(n+1)^2-2k(k+1) .
$$

Distinct high-level sums are separated by at least $u_{k+1}$, since $u_r-4\sum_{k<i<r}u_i\ge u_{k+1}$ by the same growth bound. The added offsets range over at most $u_{k+1}$ consecutive integers. Therefore there are $5^{n-k}h_k(C)$ distinct lengths. Here $h_k(C)\asymp\Lambda^k$ by the block-length identity above.

For a lower estimate uniform down to $\gamma=0$, keep $c=\log_\Lambda6<1$. All constructed lengths satisfy $\log_\Lambda(m+2)\le n+c$ by the same length bound. The excess of $2(n+1)^2$ over $(2-\gamma)(n+c)^2$ is at least $4(1-c)n+\gamma n^2$. Thus $k=\lfloor\delta\sqrt{n+\gamma n^2}\rfloor$ for a sufficiently small absolute $\delta>0$ satisfies $2k(k+1)<4(1-c)n+\gamma n^2$ and $k<n$ for all sufficiently large $n$. Taking the largest $n$ with $2\ell_n\le M$ gives $\log M=n\log\Lambda+O(1)$. The $5^{n-k}h_k(C)$ distinct witnesses give a log count of at least $n\log5+k\log(\Lambda/5)-O(1)$. This proves the lower estimate, including its positive correction at $\gamma=0$. For fixed $\gamma>0$ one may take $k/n\to\alpha$ for any $0<\alpha<\sqrt{\gamma/2}$, giving lower counting exponent at least $d+(1-d)\sqrt{\gamma/2}$.

**The exponent at fixed positive loss.** For each fixed $0<\gamma<1$ the limit $d(\gamma)=\lim_{M\to\infty}\log A_\gamma(M)/\log M$ exists. It can be obtained from finite sums over distinct endpoint displacements. With the pressure $P$ defined below and $I=\int_0^\infty(P(t)-\log5)\,dt$,

$$
d(\gamma)=\frac1{\log\Lambda}\inf_{s\ge0}
\left[s\gamma+\int_0^1P(2sx)\,dx\right],
\qquad
\lim_{\gamma\downarrow0}\frac{d(\gamma)-\log_\Lambda5}{\sqrt\gamma}
=\frac{\sqrt{2I}}{\log\Lambda},\qquad 0<I<\infty .
$$

**Counting distinct displacements.** Give tiles the lengths $v=(1,\beta-1,\beta^{-1})^{\mathsf T}$, so the incidence matrix of $\tau$ satisfies $Mv=\Lambda v$. Let $P_i$ count the first $i$ letters of $\tau(A)$, and let $\chi_i=\mathbf1_{\{4\le i\le10\}}$. In a pair of endpoint addresses a move to indices $i,j$ has displacement digit $(P_j-P_i)v$. A word of $n$ moves gives $z=\sum_{r=1}^n\Lambda^{r-1}(P_{j_r}-P_{i_r})v$, reading levels from $n$ down to one. Each endpoint carries its tile type and the sign $a=\pm1$ in the expansion of $Z_k$. Its move contributes $2r c+O(1)$ with $c=-a\chi_i$, updating the sign to $a(-1)^{i+1}$. For a pair put $e=2-c_{\rm left}-c_{\rm right}\in\{0,1,2,3,4\}$. At depths $n$ allow all initial signs and types and all legal indexed moves. Let $g_n(z)$ be the minimum $\sum e_r$ among the paths giving $z$. Define

$$
S_n(t)=\sum_z e^{-t g_n(z)},\qquad
P(t)=\inf_{n\ge1}\frac{\log S_n(t)}n,\qquad t\ge0 .
$$

All $z$ are algebraic integers in $\mathbb Z[\beta]$ since $\beta^{-1}=\beta^2-\beta-1$. Under either nonreal embedding the conjugate of $\Lambda$ has modulus $\beta^{-2}<1$. The finite digit alphabet and the geometric sum bound $|z'|$ by a constant $B$ independent of depth. A nonzero difference has nonzero integer norm, hence distinct real $z$ are separated by at least $(2B)^{-2}$. Each integer offset difference is the image of $z$ under the linear map $L(a+b\beta+c\beta^2)=a+2b+4c$ on $\mathbb Z[\beta]$. Indeed $L$ sends each of the three tile lengths to one and replacing any tile by its image multiplies its algebraic length by $\Lambda$. Write $f(x)=x^3-x^2-x-1$. Lagrange interpolation at its three roots gives $L(z)=\operatorname{Tr}_{\mathbb Q(\beta)/\mathbb Q}(\beta^3 z/f'(\beta))$. Indeed $\operatorname{Tr}(g(\beta)/f'(\beta))$ is the quadratic coefficient of the remainder of $g$ modulo $f$. For $x^3,x^4,x^5$ the respective coefficients are $1,2,4$. Hence $L(z)=\beta^3 z/f'(\beta)+O(1)$ uniformly because the other conjugates of $z$ are bounded. A given integer difference corresponds to boundedly many algebraic displacements. Within a fixed configuration of crossed blocks the change from difference to length is a fixed translation.

Splitting a minimizing representative of each $z$ gives $S_{b+c}(t)\le S_b(t)S_c(t)$ because the two displacements determine the full one. Thus $n^{-1}\log S_n(t)\to P(t)$ by subadditivity. These functions are convex, nonincreasing and $4$-Lipschitz. All depth-$n$ displacements have $|z|\le C\Lambda^n$ and uniform separation. Conversely, taking every offset in a complete $\tau^n(A)$ against offset zero gives $\ell_n$ different integer differences of bounded multiplicity per $z$. Hence $P(0)=\log\Lambda$.

**The depth-dependent weights.** Write $X_n(z)=\min 2\sum r e_r/n^2$ over paths giving $z$, and define $F_n(s)=n^{-1}\log\sum_z\exp(-ns X_n(z))$. We claim $F_n(s)\to F(s)=\int_0^1P(2sx)\,dx$. Divide the levels into $k$ consecutive blocks of sizes $n/k+O_k(1)$ with $k$ fixed. Replacing $2sr/n$ within each block by $t_j=2s(j-1/2)/k$, numbering blocks from finest to coarsest, changes the exponent in each weight by $O(sn/k)+O_{s,k}(1)$. Cutting a minimizing path gives the product of its blocks' sums $S_b(t_j)$ as an upper bound with this error in the logarithm.

For the reverse inequality choose, in each block, one minimizing representative for every displacement. Among the at most $36^2$ initial and terminal pair-state combinations, retain one carrying at least $1/36^2$ of the total weight. Any given endpoint state reaches any other in exactly two steps. Index $0$ reaches $A$, whose image contains each target letter at both parities. Apply this separately at both endpoints. Reserve two levels between consecutive blocks to connect their fixed states. This changes individual block sizes by $O_k(1)$ and the exponent contributed by all connecting edges by $O_{s,k}(1)$. In a block of length $b$, $|z|\le C\Lambda^b$. When two adjacent blocks are joined, the total is $\Lambda^{b+2}z_1+\Lambda^b z_{\rm link}+z_2$, with a fixed link digit sum $z_{\rm link}$. For a given total, $z_1$ ranges in an interval of bounded length, hence has at most $D$ possible values by uniform separation. Each choice determines $z_2$. Repeating the argument with the entire finer suffix, whose displacement obeys the same size bound, costs at most $D^{k-1}$ in multiplicity. The full minimum costs no more than that of the joined path. The lower product bound therefore loses at most $k\log(36^2D)+O(sn/k)+O_{s,k}(1)$ in its logarithm. One can also use an initial two-step link from the prescribed types $A,A$ with both signs negative. The lower bound then holds for that restricted initial state. Let $n\to\infty$ and then $k\to\infty$ to obtain the integral for both the unrestricted and the restricted partition sums.

The same joins provide finite enclosures for $P(t)$. Concatenate arbitrarily many blocks of a fixed size $b$, with a two-step link between successive blocks. Each link costs at most eight, the chosen classes retain a fraction $1/36^2$ of the weight per block, and the multiplicity costs at most $D$ per join. Subadditivity then gives

$$
\frac{\log S_b(t)-\log(36^2D)-8t}{b+2}\le P(t)\le\frac{\log S_b(t)}b.
$$

**From the pressure to a physical length.** For $s>0$, $F(s)=(2s)^{-1}\int_0^{2s}P(t)\,dt$ is differentiable and convex. Put $a(s)=-F'(s)$. Under the probabilities proportional to $\exp(-nsX_n)$, the mass outside $|X_n-a(s)|<\epsilon$ tends to zero exponentially. Apply the exponential bound to the two tails using $F_n(s-h)$ and $F_n(s+h)$ with $0<h<s$, then use differentiability to choose $h$ small. This also holds for the initial $A,A$ state with its restricted minimum. Thus the number of restricted displacements with $X_n<\gamma$ has lower exponential rate at least $F(s)+sa(s)$ for each $a(s)<\gamma$, by first counting the typical interval and then sending $\epsilon$ to zero. The elementary upper bound at any $s\ge0$ gives rate at most $F(s)+s\gamma$ even for the unrestricted count. The continuous nonincreasing function $a(s)$ tends to zero since $F$ is bounded below. Use the normalization $F_n$ associated with each respective path set. Let $s$ decrease to $\inf\{s>0:a(s)<\gamma\}$. At a positive endpoint $a(s)=\gamma$ gives a minimizer, while at zero the value tends to $F(0)$. This gives the common rate $\inf_{s\ge0}(F(s)+s\gamma)$ for every $\gamma>0$.

In a shell $\ell_{n-1}<m\le\ell_n$ each counted length has two signed endpoints with $X_n\le\gamma+O(1/n)$ by the endpoint formula for zero, one or two crossed boundaries. There are boundedly many block translations. Conversely a path starting at $A,A$ with both signs negative is realized by the actual two $\tau^n(A)$ blocks in $AA$. Its charge up to sign is $2n(n+1)-n^2X_n+O(n)$ for a minimizing representative. With any fixed strict margin below $\gamma$, it gives a qualifying length $m\le2\ell_n$. Bounded multiplicity preserves the exponential rates in both directions. The shell sum for the upper bound and the largest $n$ with $2\ell_n\le M$ for the lower bound convert rates per level to rates per $\log M$. The infimum formula is finite and concave in $\gamma>0$, hence continuous there, so the strict margin can tend to zero.

Finally the zero-loss choices $5,7,9$ give $5^n$ distinct displacements. For a minimizing representative let $T$ be its set of positive-loss levels. Outside $T$, their immediately coarser neighbors and level one, each difference digit has five possibilities as above. For fixed $T$ there are at most $2|T|+1$ exceptional levels, and the cost is at least $|T|$. Summing over $T$, with $y=169/5$, gives

$$
0\le P(t)-\log5\le\log(1+y^2e^{-t}).
$$

Thus $I$ is finite and is positive by continuity and $P(0)>\log5$. Write $J(u)=\int_0^u(P(t)-\log5)\,dt$. The objective above $\log5$ is $s\gamma+J(2s)/(2s)$. Testing $s=\sqrt{I/(2\gamma)}$ bounds its minimum by $\sqrt{2I\gamma}$. Every minimizer tends to infinity as $\gamma\downarrow0$ because the excess stays positive on finite $s$-intervals. There $J(2s)\to I$, and the arithmetic-geometric mean inequality gives the matching lower asymptotic $\sqrt{2I\gamma}$.

**The peak count and the moving threshold.** Put $N=\log_\Lambda M$ and $I=\int_0^\infty(P(t)-\log5)\,dt$, with the displacement pressure $P$ above. At the exact peak coefficient, the count satisfies

$$
\log A_0(M)=N\log5+\sqrt{2IB_*N}+o(\sqrt N),
$$

where $B_*>0$ is given below. More generally, for every $0\le\gamma=\gamma(M)<1$ with $\gamma(M)\to0$,

$$
\log A_\gamma(M)
=N\log5+\sqrt{2I N(B_*+\gamma N)}
  +o\!\left(\sqrt{N(1+\gamma N)}\right).
$$

The critical window is $\gamma$ of order $1/N$. If $\gamma N\to u<\infty$, the excess over $N\log5$, divided by $\sqrt N$, tends to $\sqrt{2I(B_*+u)}$. If $\gamma N\to\infty$, the excess is asymptotic to $\sqrt{2I\gamma}\,N$.

Let $\kappa=\lim_n\ell_n/\Lambda^n=\beta^3/f'(\beta)$. The trace formula gives $h_n(X)=\kappa\Lambda^n v(X)+O(\beta^{-2n})$, with $0<\kappa\le2$ by the block-length bounds. Choose an actual factor $X_0\cdots X_j$ of $W$ with $0\le j\le2$, and an overall sign $\eta\in\{-1,1\}$. Give the left and right endpoints the initial signs $-\eta$ and $\eta(-1)^j$ in their $Z_n$ expansions. Follow two legal infinite addresses starting in $X_0$ and $X_j$. At step $q$ from the coarse end write $\delta_q=(P_{j_q}-P_{i_q})v$ for their displacement digit and $e^{(q)}$ for their deficit. Set

$$
x=\kappa\left(\sum_{i<j}v(X_i)+\sum_{q\ge1}\Lambda^{-q}\delta_q\right),
\qquad
b=-2\eta\sum_{i<j}(-1)^i\mathbf1_{\{X_i=C\}} .
$$

The variational constant is

$$
B_*=\max_{\kappa/\Lambda\le x\le\kappa}
\left(\frac{24}{5}+b-4\log_\Lambda x-2\sum_{q\ge1}e^{(q)}\right).
$$

An infinite deficit gives value $-\infty$. The legal address space is compact, $x$ is continuous, and the sum of deficits is lower semicontinuous, so the maximum is attained. In the actual factor $AA$, take $\eta=1$ and identical addresses using only $5,7,9$. Then $x=\kappa$, $b=0$, and every deficit vanishes, giving $B_*\ge24/5-4\log_\Lambda\kappa>0$.

For a finite enclosure, truncate $x$ after $J$ moves to obtain $x_J$ and set $\delta=C\Lambda^{-J}$, with $C$ strictly larger than $\kappa\max_{i,k}|(P_k-P_i)v|/(\Lambda-1)$. Maximize the same expression with the first $J$ deficits and with $x$ in $[x_J-\delta,x_J+\delta]\cap[\kappa/\Lambda-\delta,\kappa+\delta]$, taking $J$ large enough that the enlarged shell is positive. These upper bounds converge to $B_*$ by taking a limit of maximizing prefixes and using lower semicontinuity. The actual factors of length at most three are obtained by taking subwords of the three letter images and of $\tau(X)\tau(Y)$ for the five actual pairs $AA,AB,AC,BA,CA$, since a triple crosses at most one boundary between images.

The coarse maximum has a closed form. Write $y=x/\kappa$, $D=\sum_q e_q$ and $g=D-b/2$. Maximizing the surplus is equivalent to minimizing $y\beta^{2g}$ on $\Lambda^{-1}\le y\le1$. Here $g$ is an integer and $g\ge0$. A negative value would require $D=0$, $b=2$. Infinite zero loss forces both initial signs negative, which requires one crossing with $\eta=+1$, giving $b\le0$. If $g\ge2$, the objective is at least one. With two crossings there is a full middle block, so $y\ge\beta^{-1}>0.49>y_*$.

Let $p_i=P_i v$. At zero loss the infinite address must keep a negative sign and use odd indices $5,7,9$. In any of the three initial types the smallest fractional offset is $t=p_5/(\Lambda-1)$. The largest is $T_A=T_B=p_9/(\Lambda-1)$, while $T_C=(p_5+T_B)/\Lambda$, since $C$ admits only $5$. For $g=0$ and at most one crossing, $D=1,b=2$ would require crossing a $C$ with $\eta=-1$. Both initial signs are then positive, costing at least two. Thus $g=0$ requires zero loss and a crossing of $A$ or $B$. The unique minimum is on $BA$, with the left index always $9$ and the right always $5$. Its value is $y_*=(\beta-1)+t-T_B=(\beta^2-2)/(\beta+1)$, between $\Lambda^{-1}$ and $0.49$.

For $g=1$ the following finite comparison eliminates all competitors after one move. Start in each of $A,B,C,AA,AB,AC,BA,CA$ and each orientation. Set $D=1+b/2$. For each legal first pair $i,j$, let $d=D-e_1$ and discard it if $d$ is smaller than the number of positive child signs. Put $a=y_0+(p_j-p_i)/\Lambda$, where $y_0=0$ in one block and $y_0=v(X_0)$ across a boundary. With child types $X,Y$, bound $y$ by the interval

$
a+\Lambda^{-1}
\begin{cases}
[t-T_X,T_Y-t],&d=0,\\
[-v(X),v(Y)],&d>0.
\end{cases}
$

Substitution leaves 212 pairs. For 17 of them the upper endpoint is negative. For the other 195 the lower endpoint exceeds $19/100$. These strict comparisons follow by interval arithmetic with $1.839286755<\beta<1.839286756$, obtained by evaluating $f$ at the two rationals. Thus $y\beta^2>(19/100)\beta^2>0.49$ for every admissible competitor. The maximizing physical length ratio is $x_*=\kappa y_*$, giving $B_* = 24/5-4\log_\Lambda x_*$.

For a depth-$n$ realization write $x_n=m/\Lambda^n$, $w=2\sum_{r=1}^n r e_r$, and $H=\sqrt{n(1+\gamma n)}$. The signed charge from the crossing formula is $2n^2+(2+b)n-w$ plus the sum of the bounded residuals of the moves and a bounded terminal term. For $x_n$ in a compact positive interval the threshold is

$$
(2-\gamma)(\log_\Lambda(m+2))^2
=2n^2+(4\log_\Lambda x_n-\gamma n)n+O(1+\gamma n).
$$

A qualifying representative in $\ell_{n-1}<m\le\ell_n$ therefore has $w=O(H^2)$. Since a positive deficit at level $r$ costs at least $2r$, there are $O(H)$ such levels. Mark them, their immediately coarser neighbors, and level one. At every unmarked level both endpoint signs are negative and both indices belong to $\{5,7,9\}$. For a given difference $d_r=(j_r-i_r)/2$, the largest pair residual from the $K_i$ table is $2+(2-|d_r|)$, attained for each of the five digits. Its uniform mean is $14/5$.

Fix $\varepsilon>0$. At most $5^n\exp(-c_\varepsilon n+o(n))$ lengths have a qualifying representative whose unmarked residual bounds sum to more than $(14/5+\varepsilon)n$. For any fixed marked set, the uniform independent five-digit choices have a bounded-variable exponential tail at that threshold. Choosing the $O(H)$ marked levels and their at most $169$ digits per level costs $\exp(o(n))$ since $H=o(n)$. For each crossed-block configuration a digit word determines a physical length. For the other lengths the residual sum is at most $(14/5+\varepsilon)n+O(H)$. The cost of the first $J$ coarse moves is $2n\sum_{q\le J}e^{(q)}+O(J^2)$. The trace formula gives $x_n=x_J+\kappa\sum_{q=J+1}^{n}\Lambda^{-q}\delta_q+O(\Lambda^{-n})$, so for fixed $J$ and large $n$, $x_n$ belongs to both intervals in the finite enclosure. The residual bound, threshold expansion and enclosure thus leave a cost budget of at most $\gamma n^2+(B_*+3\varepsilon)n$ after a sufficiently long fixed prefix, for all sufficiently large $n$ along $\gamma\to0$.

To count with this budget, put $w_h(z)=h^2 X_h(z)$ for the minimum cost at depth $h$ and let $\mathcal Z_{h,H}(\lambda)=\sum_z e^{-\lambda w_h(z)/H}$. Use either the unrestricted initial states or the restriction to $A,A$ with both signs negative, defining the minimum within the chosen set. For each $\lambda>0$, as $H\to\infty$ and $h/H\to\infty$, the depth-dependent pressure yields

$$
\frac{\log\mathcal Z_{h,H}(\lambda)-h\log5}{H}
\longrightarrow \frac{I}{2\lambda}.
$$

Indeed, split the finest $k=\lfloor KH\rfloor$ levels from the rest with fixed $K>0$. Their pressure excess divided by $H$ tends to
$(2\lambda)^{-1}\int_0^{2\lambda K}(P(t)-\log5)\,dt$ by $F_k(\lambda k/H)\to F(\lambda K)$, using the uniform Lipschitz bound from $0\le X_k\le4(1+1/k)$. Cutting a minimizing representative bounds the full sum above by the product of the two parts' sums. To bound the coarser sum, mark positive-deficit levels, their coarser neighbors, and the finest level of that part. The sum of weights there is bounded by $y5^{h-k}\prod_{r>k}(1+y^2 e^{-2\lambda r/H})$, where $y=169/5$ and the product can extend to infinity. Its excess over $(h-k)\log5$, divided by $H$, is at most $y^2e^{-2\lambda K}/(2\lambda)+o(1)$. For the lower bound use all five zero-loss digits at each coarser level except two for a fixed link into the restricted fine initial state. Starting in the restricted state at depth $h$, one terminal state of the zero-loss part retains a constant fraction of its distinct displacements. The fixed link costs $O(KH)$ in $w_h$, and a joined displacement has bounded multiplicity by the separation of coarse displacements and the bound $|z|\le C\Lambda^k$ on the fine displacement. Letting $K\to\infty$ proves the pressure limit for both initial-state choices.

Exponential tilting gives a log count of $h\log5+H\sqrt{2Ia}+o(H)$ under a budget $aH^2$, for $a>0$. For the upper bound use $\lambda a+I/(2\lambda)$ and minimize in $\lambda$. Under the restricted weights with parameter $\lambda$, the bounds from parameters $\lambda\pm t$ for small $t>0$ concentrate $w_h/H^2$ exponentially near $I/(2\lambda^2)$, the negative derivative of the limiting pressure. Counting a small interval about this value gives excess rate at least $I/(2\lambda)+\lambda(I/(2\lambda^2)-\varepsilon)$ when the interval of radius $\varepsilon$ lies strictly below $a$. Shrink the interval and let $\lambda$ decrease to $\sqrt{I/(2a)}$. The same asymptotic bounds hold for a varying $a$ in a compact positive interval by taking subsequences on which $a$ converges.

Here the normalized physical budget is

$$
B(\rho)=(1-\rho)B_*+\rho,\qquad
\rho=\frac{\gamma n}{1+\gamma n},\qquad
H^2B(\rho)=n(B_*+\gamma n).
$$

For each fixed prefix, the remaining displacement determines the length. Apply the count to depth $n-J$ with budget $(B(\rho)+3\varepsilon)H^2$ and sum over the finitely many prefixes for the shell upper bound. For a lower bound, fix a maximizing address through a sufficiently long prefix, past its last positive deficit. For sufficiently large $n$, every completion satisfies $|4\log_\Lambda x_n-4\log_\Lambda x|\le\varepsilon$. With $H\ll k\ll n$, fill the $n-J-k-2$ intervening levels by the five zero-loss digits, choosing a pair that attains the residual bound at each level. Both parent types are $A$ or $B$ and both signs stay negative, so these choices remain legal. A fraction tending to one has residual sum at least $(14/5-\varepsilon)n$. Retain a common terminal pair state at constant cost and use a fixed two-step link into $A,A$ with both signs negative. The link costs $O(k)$ and the residuals of the last $k+2$ levels are $O(k)$. With $\varepsilon$ small enough that $B(\rho)-4\varepsilon>0$, any restricted fine displacement with cost at most $(B(\rho)-4\varepsilon)H^2$ can now be used. Its realizing path gives an actual interval in $\tau^n(X_0\cdots X_j)$, of positive length at most $3\ell_n$. The signed charge exceeds the threshold strictly, since the margin $4\varepsilon H^2$ absorbs the two errors of size $\varepsilon n$ and the $o(n)$ terms.

The coarse zero-loss digits are $d_r\beta$, whose sums distinguish their words since $\Lambda>5$. For a fixed joined displacement, subtract the fixed prefix and link contributions and divide by $\Lambda^{k+2}$. The bound on the depth-$k$ displacement confines the coarse sum to a bounded interval with boundedly many values by algebraic separation, and each value fixes the fine displacement. Finally, the translation by crossed block lengths and the trace formula give bounded multiplicity from displacements to integer lengths for each configuration. Thus the lower count has logarithm at least $n\log5+H\sqrt{2I(B(\rho)-4\varepsilon)}+o(H)$, while the shell upper bound has $B(\rho)+3\varepsilon$ in the square root. Sending $\varepsilon\downarrow0$ gives the same leading correction in both bounds.

For the lower count choose the largest $n$ with $3\ell_n\le M$. For the upper count sum shells through the least depth with $\ell_n\ge M$, using the same $\gamma(M)$ in each. Both cutoff depths are $N+O(1)$. The shell correction $\sqrt{2In(B_*+\gamma n)}$ increases with $n$, the errors divided by $H$ vanish in the joint limit $n\to\infty$, $\gamma\to0$, and the factors $5^n$ sum geometrically. Replacing either cutoff depth by $N$ gives the stated estimate. The next-order term within the stated error remains open.

**An explicit sequence below the peak.** Let $m_n=h_n(A)+h_n(C)$ with $h_n(X)=|\tau^n(X)|$. For the actual fixed word,

$$
E(m_n)=\tfrac23n^2+O(n),\qquad
\lim_{n\to\infty}\frac{E(m_n)}{(\log(m_n+2))^2}
=\frac1{24(\log\beta)^2}.
$$

These lengths have one third of the leading coefficient at the peaks $\ell_n$. To bound all starts we follow the two endpoint offsets together.

Write $h_k$ as a column in the order $A,B,C$, and let $P_i$ be the row of letter counts in the first $i$ letters of $\tau(A)=\mathtt{ABACABAABACAB}$. The same prefix occurs in every parent admitting child $i$. The matrix $M$ taking $h_k$ to $h_{k+1}$ has rows $(7,4,2),(6,3,2),(4,2,1)$. Every adjacent pair of letters in $W$ contains an $A$ because a non-$A$ ends a $\sigma$ image and the next image starts with $A$. Thus two consecutive level-$n$ blocks have combined length at least $m_n$. A length-$m_n$ interval crosses one or two boundaries. It exceeds the longest block, and three crossings would also include a positive suffix before two full blocks. At the top level let $d=(1,0,1)$ minus the count row of the blocks whose right boundaries were crossed. With endpoints on boundaries assigned to the following block, their proper offsets $t,v$ satisfy $v-t=d h_n$.

For left and right child indices $i,j$ the row at the next level and the left endpoint sign are

$$
d'=dM+P_i-P_j,\qquad p'=p(-1)^{i+1}.
$$

Indeed the skipped prefix lengths are subtracted from the respective offsets. Write $T_k=-Z_k$ and $\chi_i=\mathbf1_{\{4\le i\le10\}}$. The recursion above gives $T_k=2k\chi_i+(-1)^{i+1}T_{k-1}+O(1)$. Up to an overall sign and the whole-block terms of size $O(n)$, the interval charge is $pT_n(t)+qT_n(v)$, where $p=\pm1$ and $q=-p(-1)^{\sum d}$. Here $\sum d$ denotes the sum of the three coordinates. Its parity is that of the number of crossed blocks, since the initial row sums to two before subtracting those blocks. The odd row sums of $M$ and $\sum P_i=i$ preserve this relation after descent. The leading contribution at level $k$ is therefore $2k w$, with $w=p\chi_i-p(-1)^{\sum d}\chi_j$.

The following finite table bounds the sum along every possible address. For $k\ge1$, $h_k(B)/h_k(A)\in[3/4,1]$ and $h_k(C)/h_k(A)\in[1/2,2/3]$. In fact $4M_B-3M_A=(3,0,2)$, $2M_C-M_A=(1,0,0)$ and $2M_A-3M_C=(2,2,1)$ for the named rows. Put $\mathcal V=\{(12,b,c)^{\mathsf T}: b\in\{9,12\},\ c\in\{6,8\}\}$. At level $k\ge1$ a necessary condition for a row $z$ is

$$
\min_{V\in\mathcal V}zV\le12,\qquad \max_{V\in\mathcal V}zV\ge-12 .
$$

Indeed the difference of two proper offsets has absolute value less than $h_k(A)$, and a linear function attains its extremes at corners of the ratio rectangle. Use the same table row for $d$ and $-d$.

| $d$ up to sign | $H(d,+1)$ | $H(d,-1)$ |
|---|---:|---:|
| $(0,0,0)$ | 1 | 1 |
| $(1,0,0)$ | 0 | 0 |
| $(0,1,0)$ | 1 | 0 |
| $(0,0,1)$ | 4 | 0 |
| $(1,-1,0)$ | 3 | 3 |
| $(1,0,-1)$ | 4 | 4 |
| $(0,1,-1)$ | 2 | 2 |
| $(1,-1,1)$ | 2 | 0 |

Here are finite checks for the table. For the initial row subtract the counts of one of $A,B,C,AA,AB,AC,BA,CA$ and apply the corner test. This leaves $(1,0,0),(0,0,1),(1,-1,1),(-1,0,1),(0,-1,1),(0,0,0)$. For each signed representative and each $p$, form $d',p',w$ above for $0\le i,j\le12$, keeping $d'$ when it passes the two corner inequalities. All retained rows appear in the table. Taking the maximum of zero and all $3w-2+H(d',p')$ for each $(d,p)$ reproduces its displayed entry. For example from $(d,p)=((0,-1,1),-1)$ the pair $(8,4)$ gives $d'=(1,0,-1)$, $p'=+1$ and $w=0$, hence $3w-2+H(d',p')=2$. The 30 signed states have 284 distinct directed pairs of states in this check; when a pair repeats, its largest gain suffices. This includes every actual descent from $k$ to $k-1\ge1$. The last step contributes $O(1)$. Multiplying $3w-2\le H(d,p)-H(d',p')$ by $2k/3$ and summing leaves an $O(n)$ boundary and telescoping term because $0\le H\le4$. The bounded single-level errors also sum to $O(n)$. This gives $E(m_n)\le(2/3)n^2+O(n)$.

For a matching factor start from the actual top triple $ABA$, with its endpoints in the two $A$ blocks. The row is $d=(0,-1,1)$ and take $p=-1$. Repeat the successive index pairs $(8,4),(6,12),(11,9)$. Before these three steps the endpoint types, row and left sign are respectively $(AA,(0,-1,1),-1)$, $(BA,(1,0,-1),+1)$ and $(AB,(-1,1,0),-1)$. All indices exist in their parents. The third step returns to the first state, and the gains repeat $0,1,1$. Stop after exactly $n$ steps. Every one of the three rows has coordinate sum zero, so the two zero offsets at level zero have exactly the required displacement. Lifting through the chosen children gives proper offsets with $v-t=d h_n$ at the two top endpoints. The interval crosses the first $A,B$ blocks and has length exactly $m_n$. The sum of $2k w$ differs by $O(n)$ from $(2/3)\sum_{k=1}^n2k$ by grouping complete triples. This proves the lower bound for every residue of $n$ modulo three. Finally $\log(m_n+2)=n\log\Lambda+O(1)$.

**One quarter of an even-level $C$ block.** In the actual word the prefix of length $20$ has charge $-4$, and every factor of length $20$ has absolute charge at most $4$. The same agreement between a prefix and the maximum over all starts holds at every length

$$
L_r=\frac{h_{2r}(C)-1}{4},\qquad E(L_r)=2r(r+1)\qquad(r\ge1).
$$

To locate the prefix endpoint inside the initial $\tau^{2r}(A)$, repeat the two child indices $1,7$ from the top down and end at offset zero. These children take $A$ to $B$ and back to $A$. With $e_X$ the coordinate row for $X$, direct multiplication gives $P_1M+P_7=(11,6,3)=e_C(M^2-I)/4$. Summing the skipped lengths over the $r$ pairs telescopes to $L_r$, proving integrality as well. Both indices preserve the sign in the recursion for $Z$. Index $1$ adds zero, and at index $7$ with $k=2j-1$ levels remaining the increment is $-2k-2=-4j$. Since $Z_0=-1$ and the top level is even, the prefix charge is $-2r(r+1)$.

For the upper bound let $n=2r$. Since $L_r<h_n(C)$, every interval crosses zero or one boundary. Use the preceding endpoint formula with $T_k=-Z_k$ and assign a boundary to the following block. For proper offsets $t,v$, keep a row $z$ and signs $p,q$ with $4(v-t)=zh_k-1$. At a common block the roots $(z,p,q)=(e_C,p,-p)$, $p=\pm1$, give the two orientations of the endpoint difference. Crossing a block $X$ gives roots $(e_C-4e_X,p,p)$ and adds the correction $-p d_n(X)$ to $pT_n(t)+qT_n(v)$.

Here is a finite recursion for the upper bounds. Write $-K_i=2k\chi_i+c_i$ with $c=(0,0,1,1,1,1,2,2,2,1,1,1,1)$. From $u=(z,p,q)$ take every $0\le i,j\le12$, including choices unavailable in shorter parents to obtain an upper bound. Form

$$
v'=(z',p',q')=(zM+4(P_i-P_j),\,p(-1)^{i+1},\,q(-1)^{j+1}),
\qquad w=p\chi_i+q\chi_j,\quad c'=pc_i+qc_j .
$$

The two prefix terms contribute $2kw+c'$ before descent. From each root generate successive states, retaining a child at a positive level only if

$$
\min_{1\le a\le3}(z'h_a-4h_a(A))<0,\qquad
\max_{1\le a\le3}(z'h_a+4h_a(A))>0 .
$$

Indeed proper integer offsets give $-4h_k(A)<zh_k<4h_k(A)$. The characteristic polynomial of $M$ is $x^3-11x^2-5x-1$, so each $h_k$ with $k\ge1$ is a nonnegative combination of $h_1,h_2,h_3$. The two tests therefore retain every physical pair. A state at parity $\eta=k\bmod2$ has $z\bmod4=(0,2\eta,1)$, which flips to the opposite phase under the row update.

For reproducibility, the following maxima specify the entire finite calculation. At level one use every index pair with $\sum_X z'_X=1$, without the positive-level test. Both leaf offsets are zero and $T_0=1$, so set $V_1(u)=\max(2w+c'+p'+q')$ over these pairs for odd-phase $u$. For $k=2,3,4,5$, take $V_k(u)=\max_{u\to v'}(2kw+c'+V_{k-1}(v'))$ at the appropriate parity, with an empty maximum equal to $-\infty$. Closing the eight roots under the positive-level tests gives 40 states, 514 retained index pairs counted by source, and 112 terminal pairs. The numbers of finite values at levels one through five are $18,20,20,20,20$.

Put $B_k=\lfloor(k+1)^2/2\rfloor$. For each $u$ take $j=2+\eta$, $D_j(u)=V_j(u)-B_j$ and $a_u=(D_{j+2}(u)-D_j(u))/2$, where $D_{j+2}$ is defined in the same way. Bound the value at later levels of this parity by $U_k(u)=B_k+D_j(u)+(k-j)a_u$. Substitution in the 514 index pairs above gives

$$
\min_{u\to v'}(2w+a_{v'}-a_u-1)=-8,\qquad
\max_{u\to v'}(2w+a_{v'}-a_u-1)=0 .
$$

At $k=4,5$ the inequality $2kw+c'+U_{k-1}(v')\le U_k(u)$ holds by the defining maxima and interpolation. Its left side minus its right side has slope $2w+a_{v'}-a_u-1$ on each parity, since $B_k-B_{k-1}=k+\eta$. This proves the bound by induction from levels two and three. At the eight roots, take the common-block case first, then crossings of $A,B,C$, using $p=-1,+1$ in each pair. The slopes $a_u$ are respectively $0,0,0,0,0,0,-2,2$, exactly canceled by the whole-block corrections. Subtracting $B_2$ from the corrected $V_2$ gives $0,0,-2,0,-2,0,0,0$. Thus every physical interval has absolute charge at most $B_{2r}=2r(r+1)$. With $\log(L_r+2)=2r\log\Lambda+O(1)$, the subsequence has normalized coefficient $1/[32(\log\beta)^2]$.

**Manual derivation.** A lower bound between the peaks also holds at almost every length. For each fixed $0<c<4/(8\log\beta)^2$, there is some $\delta>0$ such that, as the integer $M\to\infty$,

$$
\#\{m\in\mathbb N:m\le M,\ E(m)<c(\log(m+2))^2\}
=O_c(M^{1-\delta}).
$$

Put $\eta=\sigma^8=\tau^2$ and $H_j=|\eta^j(A)|=\ell_{2j}$. Expanding eight substitution steps gives image lengths $149,125,81$, with the same first eight letters $ABACABAA$ in $\eta(A),\eta(B),\eta(C)$. The complete-block formulas above give charges $2,1,-4j$ at level $j$, and every block has odd length. For a fixed block $\eta^j(X)$, sample an integer offset uniformly from $0\le t<|\eta^j(X)|$. Let $\mu_j(X)$ be the mean of the local prefix charge $S(t)$ and put $B_j=\max_X|\mu_j(X)|$.

Write $\eta(X)=Y_0Y_1\cdots$. With $j\ge1$ levels remaining, the sampled offset lies in child $i$ with probability $p_i=|\eta^{j-1}(Y_i)|/|\eta^j(X)|$. Conditional on that child, the residual offset is again uniform. Let $g_i$ be the alternating charge of the first $i$ complete children, so that $|g_i|\le596j$. The children all have odd length, so the local prefix charge is $g_i+(-1)^iS(t')$, where $t'$ is the offset within the child. Children $0$ and $7$ are both of type $A$, with equal probabilities at least $1/149$ because $|\eta^j(X)|\le149H_{j-1}$. Their mean terms cancel with opposite signs. Hence

$$
\begin{aligned}
\mu_j(X)&=\sum_i p_i\bigl(g_i+(-1)^i\mu_{j-1}(Y_i)\bigr),\\
B_j&\le596j+(1-2/149)B_{j-1}.
\end{aligned}
$$

Starting with $B_0=0$, induction gives $B_j=O(j)$. Reveal the child indices one at a time, starting at level $k$. The conditional expectations of the prefix charge form a Doob martingale. When the first index of the remaining $j$ levels is revealed, the change in conditional expectation is $g_i+(-1)^i\mu_{j-1}(Y_i)-\mu_j(X)$ multiplied by the sign inherited from previous levels. Its absolute value is therefore at most $C_0j$ for an absolute constant $C_0$. At level zero the only offset is zero, and the terminal martingale value is the sampled prefix charge itself. For this finite martingale, the Azuma–Hoeffding inequality bounds the two-sided probability of a deviation of at least $a>0$ from the initial value by $2\exp(-a^2/(2\sum_{j=1}^k(C_0j)^2))$. [Azuma, *Weighted sums of certain dependent random variables* (1967)](https://doi.org/10.2748/tmj/1178243286)

For any fixed $\varepsilon>0$, sufficiently large $k$ satisfies $B_k\le\varepsilon k^2/2$. Setting $a=\varepsilon k^2/2$, using $\sum_{j=1}^k j^2\le k^3$, and multiplying the probability bound by the block length (at most $H_k$) shows that each type of level-$k$ block has at most $O_\varepsilon(H_ke^{-\gamma_\varepsilon k})$ offsets with $|S(t)|>\varepsilon k^2$, where $\gamma_\varepsilon=\varepsilon^2/(8C_0^2)>0$. Uniform sampling thus counts a finite set of actual offsets.

Use the constructed pair of prefixes to fix two starts $u=|U_{2k-1}|$ and $v=|U_{2k}|$ for $k\ge1$. The formula for $q_n$ and the recursion for $U_n$ give

$$
S(u)-S(v)=8k(k+1),\qquad v-u=|\eta^k(C)|.
$$

For every $m\ge0$, the two actual intervals of length $m$ have absolute charges $|S(u+m)-S(u)|$ and $|S(v+m)-S(v)|$. Subtracting the increments and applying the triangle inequality gives

$$
2E(m)\ge8k(k+1)-|S(v+m)-S(u+m)|.
$$

Decompose $W$ using $W=\eta^k(W)$. We showed above that the $C$ block is shortest and $2|\eta^k(C)|>H_k$. Assigning boundary points to the following block, the translated endpoints $u+m$ and $v+m$ are separated by the shortest block length, so they lie in the same block or in adjacent blocks. The global prefix charges at their block origins differ by at most $4k$ in absolute value. Moreover, as $0\le m\le M\le H_k$, each translated endpoint visits at most three blocks (two complete intervening blocks would already exceed $H_k$ in length), with distinct offsets within each block. Consequently, except for $O_\varepsilon(H_ke^{-\gamma_\varepsilon k})$ lengths, both local endpoint prefix charges have absolute value at most $\varepsilon k^2$. Restoring the global parity signs and accounting for the difference between the block origins gives

$$
2E(m)\ge8k(k+1)-2\varepsilon k^2-O(k).
$$

For $M\ge2$, choose the least $k$ with $H_k\ge M$. Then $M\le H_k<149M$, and the length recurrence above gives $\log H_k=8k\log\beta+O(1)$. Choose $\varepsilon>0$ so that $c(8\log\beta)^2<4-\varepsilon$. For sufficiently large $M$, every remaining $m\le M$ satisfies $E(m)\ge(4-\varepsilon)k^2-O(k)\ge c(\log(m+2))^2$. Taking $\delta=\min\{1/2,\gamma_\varepsilon/(8\log\beta)\}>0$ bounds the exceptional count by $O_c(M^{1-\delta})$. Randomness serves only to count offsets within blocks, and the resulting exceptional set of lengths is deterministic for the fixed actual word.

**Manual derivation.** At every sufficiently large exact length, $E(m)$ has squared-logarithmic order. In fact,

$$
\liminf_{m\to\infty}\frac{E(m)}{(\log(m+2))^2}
 \ \ge\ \frac{1}{48(\log\beta)^2}.
$$

To keep a charge difference when extending two intervals to a prescribed length, we use two suffixes of equal length followed by the same word. Set $\theta=\sigma^{12}$. The last fourteen letters of $\theta(A)$ and $\theta(C)$ are respectively $A P_A$ and $C P_C$, where

$$
P_A=\mathtt{ABACABABACABA},\qquad P_C=\mathtt{ABABACABAABAC}.
$$

These endings follow by applying $\sigma(A)=AB,\ \sigma(B)=AC,\ \sigma(C)=A$ twelve times, keeping the last fourteen letters after each substitution. Both $P_X$ have letter counts $(7,4,2)$ in the order $A,B,C$. Counting with signs $+,-,+,\ldots$ instead gives $(7,-4,-2)$ for $P_A$ and $(3,-2,0)$ for $P_C$.

For $X=A,C$, start with the empty suffix $V_0^X$ and put $V_{j+1}^X=V_j^X\theta^j(P_X)$. Since $\theta(X)$ ends in $X P_X$, induction makes $V_j^X$ a suffix of $\theta^j(X)$. The ordinary letter counts of the two $P_X$ agree, so $t_j=|V_j^A|=|V_j^C|$. All three $\theta^j$ letter images have odd length. Thus each appended word consists of thirteen odd-length blocks and $t_j\equiv j\pmod2$.

The complete-block charge formula above at level $n=3j$ gives $F(\theta^j(Y))=2-(-1)^j d_{3j}(Y)$, with $d_{3j}=(0,1,6j+2)$. The difference of the signed count vectors is $(4,-2,-2)$. It has sum zero and dot product $-12j-6$ with $d_{3j}$. Concatenating the odd-length blocks therefore gives

$$
F(\theta^j(P_A))-F(\theta^j(P_C))=(-1)^j(12j+6).
$$

In the suffixes this difference is multiplied by $(-1)^{t_j}=(-1)^j$. Starting from zero and summing the increments $12j+6$ gives $F(V_j^A)-F(V_j^C)=6j^2$.

Fix $m\ge t_j$. Choose $L\ge j$ so large that $|\theta^L(A)|\ge m-t_j$. The letters at the ends of $\theta(A),\theta(C)$ are $A,C$, respectively, so $\theta^L(X)$ ends in $\theta^j(X)$ for $X=A,C$. Both $AA$ and $CA$ occur in the prefix $\sigma^4(A)=\mathtt{ABACABAABACAB}$. Since $W=\theta^L(W)$, each of the two suffixes $V_j^X$ occurs immediately before a copy of $\theta^L(A)$ in $W$. Append the first $m-t_j$ letters of that copy to each suffix. The appended charge has the same initial sign in both intervals. Their length-$m$ charges still differ by $6j^2$, so at least one has absolute value at least $3j^2$.

Indeed the witnesses can be placed in every interval of $O(m)$ letters in the following precise sense. Choose $j$ maximal with $|\theta^j(A)|\le m$ and take $L=j+1$ in the construction. Every $\sigma^5(Y)$ starts with $\sigma^4(A)$. Each block in $W=\theta^{j+1}\sigma^5(W)$ therefore contains both witnesses and has length at most $|\sigma^{12j+17}(A)|\le C_1m$ for an absolute $C_1$, by the length recurrence and the fact that $A$ has a longest image at every level. Every interval of $\lceil 2C_1m\rceil$ letters contains a complete block. From $|\theta^j(A)|\le m<|\theta^{j+1}(A)|$ we have $j=\log m/(12\log\beta)+O(1)$, proving the bound. The preceding almost-everywhere estimate gives a larger coefficient outside its exceptional set. [Upstream question](https://github.com/the-omega-institute/trureturing/issues/30692)

The bond-word prefix length $m_n$ cannot be identified directly with the specified even site count $N_j$.

Adamczewski, *Symbolic discrepancy and self-similar dynamics* ([10.5802/aif.2079](https://doi.org/10.5802/aif.2079), Theorem 1 and Propositions 10–11), provides a general framework for substitution discrepancy and cancellation in the critical spectrum. The existence of a suitable zero-mean letter weight in its weighted lower bounds does not automatically select the position-alternating weight here. Encoding position parity in an enlarged alphabet would require separate checks of primitivity, frequencies, weights, and cancellation conditions. The proof above computes directly on the original word; it neither uses that existence statement to select its weights nor claims literature novelty for the mechanism or explicit formula.

For physical spectral quantities, Juhász derives an auxiliary-matrix method from an open transverse-field Ising chain ([10.1103/PhysRevB.106.064204](https://doi.org/10.1103/PhysRevB.106.064204), [arXiv:2206.11575v2](https://arxiv.org/abs/2206.11575v2)). The positive eigenvalues of the $2L\times2L$ zero-diagonal path matrix in Eq. (6), with $L>1$ and all adjacent couplings nonzero, are the singular values of the bidiagonal matrix in Eq. (7). Equations (18) and (28) give finite-chain lower and upper bounds on the smallest positive value. Appendix B, Eq. (B4), places a commonly used approximate gap below the rigorous lower bound, so that approximation cannot serve as an upper bound on the true gap. The comparison concerns the auxiliary matrix's spectrum; it does not identify the original Ising many-body gap with a many-body gap of this hopping chain.

Hermisson's discussion of multi-letter substitutions with marginal renormalization eigenvalues and infinite dynamical exponent ([10.1088/0305-4470/33/1/304](https://doi.org/10.1088/0305-4470/33/1/304), [arXiv:cond-mat/9808238](https://arxiv.org/abs/cond-mat/9808238), p. 11) gives no specific scaling for this word in that passage. In Hida's Fibonacci XXZ analysis ([10.1143/JPSJ.73.2296](https://doi.org/10.1143/JPSJ.73.2296), [arXiv:cond-mat/0404606v2](https://arxiv.org/abs/cond-mat/0404606v2)), the scale $\Delta E\sim\exp[-\kappa(\log N)^2]$ in Eq. (38) comes from perturbative renormalization of the interacting isotropic model with separated strong and weak couplings. The free XY case in Eq. (28) instead gives a finite power-law exponent, $\Delta E\sim N^{-z}$. These conclusions do not replace checks of this chain's actual finite matrices, endpoints, parity truncations, and spectral quantity.

[@thm-ch39-p2e-tribonacci-prefix-log-refutation] rules out using the uniform logarithmic interval bound as a premise for an inverse-matrix estimate. [@thm-ch39-p2e-tribonacci-uniform-log-squared] supplies control of alternating charge on the actual word, uniformly over starts. Together with the finite-product identity above, it provides a combinatorial input for analyzing hopping ratios. Estimating the full-inverse mass on actual odd repeated windows gives the parameter-uniform bound $73728/N_j$ for the specified prefixes. See [@ex-ch39-p2e-tribonacci-prefix-rate]. At an arbitrary start, the bidiagonal inverse relates the spectral distance to the maximum signed charge among odd-length intervals starting at locally even bonds. For fixed $0<\rho<1$, the sharp asymptotic shows that the zero-energy spectral distance decays faster than any inverse power. The length of the internal interval is free to vary, while $E(m)$ above prescribes an exact length $m$. See [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic]. At half filling, the alternating-charge bound controls the local inverse on an even interval. This in turn controls the spatial compression of the full negative-energy projection and gives a squared-logarithmic interval entropy bound. [@rem-ch39-p2e-tribonacci-half-filled-interval] The relation between the spatial cut of the chain and its internal window remains to be established. At half filling, the half-lengths $n$ for which the midpoint entropy of the $2n$-site chain exceeds any fixed threshold have natural density one, uniformly over starts. At every start a subsequence has bounded midpoint entropy. [@rem-ch39-p2e-tribonacci-bounded-midpoints] At typical half-lengths the midpoint entropy has logarithmic order. [@rem-ch39-p2e-tribonacci-typical-midpoint-order] Stationary moments determine the typical coefficient. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient] [@prob-ch39-p2e-fractal-horizon]
:::

::: {.remark #prob-ch39-p2e-tribonacci-exact-length-lower-bound title="The Sharp Lower Coefficient at Exact Tribonacci Lengths"}
**Manual derivation.** What is the sharp lower coefficient of $E(m)$ when the length is fixed before taking the supremum over starts? For the actual Tribonacci word,

$$
\begin{aligned}
\liminf_{m\to\infty}\frac{E(m)}{(\log_\Lambda(m+2))^2}
&=\frac12,\\
\liminf_{m\to\infty}\frac{E(m)}{(\log(m+2))^2}
&=\frac{1}{32(\log\beta)^2}.
\end{aligned}
$$

For every integer $m\ge1$, take $n=\min\{k\ge0:m<h_k(A)\}$. There is a length-$m$ interval starting at $s$ and contained in the actual prefix $\tau^{n+1}(A)$ such that

$$
\bigl|F(W_{[s,s+m)})\bigr|\ge\frac{n(n+1)}2-7n-4.
$$

The empty interval gives $E(0)=0$.

Let $I(X)=\{0,\ldots,|\tau(X)|-1\}$, and write $X[i]$ for letter $i$ of $\tau(X)$, numbered from zero. Let $P_i$ count the first $i$ letters of $\tau(A)$ as a row, and let $h_k$ be the length column, both in the order $A,B,C$. The finite calculation uses

$$
\begin{aligned}
(\tau(A),\tau(B),\tau(C))
&=(\mathtt{ABACABAABACAB},\mathtt{ABACABAABAC},\mathtt{ABACABA}),\\
h_0&=(1,1,1)^{\mathsf T},\qquad h_k=Mh_{k-1},\\
M&=\begin{pmatrix}7&4&2\\6&3&2\\4&2&1\end{pmatrix}.
\end{aligned}
$$

Locate $m$ as an offset in $\tau^n(A)$ by following the child containing it at each level. The resulting address is $g_n,\ldots,g_1$, and the residual offsets $R_k$ satisfy

$$
R_n=m,\qquad R_k=P_{g_k}h_{k-1}+R_{k-1},\qquad R_0=0.
$$

Minimality of $n$ gives $m\ge h_{n-1}(A)$, so $g_n\in\{1,\ldots,12\}$.

At level $k$, write the state as $u=(c,a,b,d,p,q)$. The letters $c,a,b$ label the target block and the left and right endpoint blocks, $d\in\mathbb Z^3$ is the displacement row, and $p,q\in\{-1,1\}$ are the endpoint signs. The proper endpoint offsets $t,v$ must satisfy $v-t=R_k+d h_k$. For a root take a factor $Y=X_0\cdots X_J\in\{\mathtt A,\mathtt{CA},\mathtt{AA},\mathtt{ACA}\}$ of $\tau(A)$. Set $(c,a,b)=(A,X_0,X_J)$ and let $d$ be the negative count row of $X_0\cdots X_{J-1}$. For each $Y$ take both signs $p$ and set $q=-p(-1)^J$. Then adding the lengths of the $J$ crossed blocks back to $v-t$ gives $m$.

Given $g=g_k\in I(c)$, for each $i\in I(a)$ and $j\in I(b)$ subtract the skipped prefix lengths from their respective offsets. The successor state $u'=(c',a',b',d',p',q')$ is given by

$$
\begin{aligned}
d'&=dM+P_g+P_i-P_j,\\
(c',a',b')&=(c[g],a[i],b[j]),\\
(p',q')&=\bigl(p(-1)^{i+1},q(-1)^{j+1}\bigr).
\end{aligned}
$$

At level one the terminal condition is $\sum_X d'_X=0$, since all three proper offsets at level zero are zero.

In the notation $T_k=-Z_k$, the concatenation formula for the resulting interval reads

$$
p\epsilon_n(-1)^t Q(s,m)
=pT_n(t)+qT_n(v)-p\sum_{\ell=0}^{J-1}(-1)^\ell d_n(X_\ell).
$$

The complete-block correction has absolute value at most $2n+2$. Its sum has zero, one or two terms, with all $d_n(X)$ in $[0,2n+2]$ and opposite signs in the two-term case. Put $\chi_i=\mathbf1_{\{4\le i\le10\}}$. Descent through child $i$ gives

$$
\begin{aligned}
T_k &=2k\chi_i+c_i+(-1)^{i+1}T_{k-1},\qquad T_0=1,\\
(c_i)_{i=0}^{12}&=(0,0,1,1,1,1,2,2,2,1,1,1,1).
\end{aligned}
$$

The two endpoints contribute $2kw+pc_i+qc_j$ at level $k$, where $w=p\chi_i+q\chi_j$. Assign this move the cost $1-2w$ in the finite calculation.

Starting from the eight roots, enumerate all the pairs $(i,j)$ above for every state $u$ reached and each $g\in I(c)$. Let $D(u,g)$ be the minimum cost among moves satisfying the terminal condition. Record terminal moves before closing the state set under successors satisfying both tests

$$
\begin{aligned}
\max_{1\le r\le3}\bigl(d'h_r+h_r(a')+h_r(c')\bigr)&>0,\\
\min_{1\le r\le3}\bigl(d'h_r-h_r(b')\bigr)&<0.
\end{aligned}
$$

Here $h_1,h_2,h_3$ are $(13,11,7)^{\mathsf T}$, $(149,125,81)^{\mathsf T}$ and $(1705,1431,927)^{\mathsf T}$, respectively. Write $(u,g)\to u'$ for a retained transition and keep the least cost $C(u,g,u')$ when transitions coincide. The tests restrict the enumeration. The interval construction uses the legal child indices and the terminal equality.

Every empty minimum is $6$. Initialize $B_0(u,g)=\max\{0,D(u,g)\}$ on entries with $D(u,g)\le5$, leaving the other entries undefined. For $r=0,\ldots,6$, update synchronously. For every $(u,g)$ in the domain of $B_r$, compute

$$
\begin{aligned}
N_r(u,g;g')
&=\min_{\substack{u':\ (u,g)\to u'\\ (u',g')\in\operatorname{dom} B_r}}
\bigl(C(u,g,u')+B_r(u',g')\bigr),\\
\widetilde B_{r+1}(u,g)
&=\max\left\{B_r(u,g),\ \max_{g'\in I(c[g])}N_r(u,g;g')\right\}.
\end{aligned}
$$

Store $\widetilde B_{r+1}(u,g)$ in $B_{r+1}$ if it is at most $5$. Leave all other entries of $B_{r+1}$ undefined. The closure has $948$ states and $80\,256$ transitions. With $H=B_7$, the counts for budgets $0,1,2,3,4,5$ are $2094,952,1068,494,619,3$, totaling $5230$. Direct checks on every retained entry give $D(u,g)\le H(u,g)$ and $N_7(u,g;g')\le H(u,g)$ for each $g'\in I(c[g])$. Among the eight roots there is no retained entry for $g=0$. The minimum root budget is $1$ for $g=1$ and $0$ for each $g=2,\ldots,12$.

For a given target address, choose a root with budget at most $1$ after reading $g_n$. At each $k>1$, use the next digit $g_{k-1}$ to choose a pair of endpoint children satisfying the successor inequality. At level one take a terminal move. Starting from the two zero offsets at level zero, add back the skipped prefix lengths at each level. The recovered offsets lie in their chosen parent blocks, and the displacement relation lifts at each step. If $\tau(A)=UYV$, take $s=|\tau^n(U)|+t$, where $t$ is the recovered left offset at level $n$. Both endpoints lie within $\tau^n(Y)$, and their displacement plus the crossed-block lengths is exactly $m$.

Write $H_k$ for the budget along the chosen path at level $k$ and put $H_0=0$. Each step satisfies $2w_k-1\ge H_{k-1}-H_k$. Multiplying by $k$ and summing gives

$$
\begin{aligned}
\sum_{k=1}^n2k w_k
&\ge\frac{n(n+1)}2-nH_n+\sum_{k=0}^{n-1}H_k\\
&\ge\frac{n(n+1)}2-n .
\end{aligned}
$$

The endpoint constants cost at most $4n$ in total, level zero at most $2$, and the complete blocks at most $2n+2$. This gives the stated charge bound. Since $h_{n-1}(A)\le m<h_n(A)$, we have $\log_\Lambda(m+2)=n+O(1)$, so the base-$\Lambda$ lower limit is at least $1/2$. The even-level quarter-$C$ lengths $L_r=(h_{2r}(C)-1)/4$ above satisfy $E(L_r)=2r(r+1)$ and $\log_\Lambda(L_r+2)=2r+O(1)$, giving equality.

**A typical exact length.** For the actual Tribonacci word there is a computable constant $1.1742<g<1.63842$ such that, for every $\varepsilon>0$,

$$
\#\left\{1\le m\le M:
\left|\frac{E(m)}{(\log_\Lambda(m+2))^2}-g\right|>\varepsilon\right\}=o(M).
$$

In particular, the ratio converges to $g$ along a set of natural density one. An exact evaluation of $g$ remains open.

Fix $n\ge1$ and locate $0\le m<h_n(A)$ by its address $l_n,\ldots,l_1$ in $\tau^n(A)$. At level $k$ let $x$ be its residual offset in input type $c$. A state $(c,a,b,d,p,q)$ records the endpoint types $a,b$, their signs $p,q\in\{-1,1\}$, and the integer carry row $d$ in $v-t-x=d h_k$ for the proper endpoint offsets $t,v$. Use the $M,h_k,P_i,I(X),X[i]$ of the preceding proof. The root contexts are all factors $X_0\cdots X_J$ of $W$ of lengths one through three. Their list is

$$
A,\ B,\ C,\ AA,\ AB,\ AC,\ BA,\ CA,\ AAB,\ ABA,\ ACA,\ BAA,\ BAB,\ BAC,\ CAB.
$$

To reproduce it, start with $\{A\}$ and repeatedly take all factors of lengths one through three of the $\tau$-images of the current factors until the set is unchanged. Each output factor meets at most three nonempty letter images, so the iteration gives exactly the short factors of the nested prefixes $\tau^k(A)$. For each context take $(c,a,b)=(A,X_0,X_J)$, let $d$ be minus the count row of $X_0\cdots X_{J-1}$, and use both signs $p$ with $q=-p(-1)^J$.

For a label $l\in I(c)$ and endpoint children $i\in I(a)$, $j\in I(b)$, form the successor and its gain

$$
\begin{aligned}
d'&=dM+P_l+P_i-P_j,& (c',a',b')&=(c[l],a[i],b[j]),\\
(p',q')&=(p(-1)^{i+1},q(-1)^{j+1}),&
w&=p\,\mathbf1_{\{4\le i\le10\}}+q\,\mathbf1_{\{4\le j\le10\}} .
\end{aligned}
$$

Keep a root or successor with coordinates $(c,a,b,d,p,q)$ precisely when

$$
\min_{0\le r\le3}(d h_r-h_r(b))<0,\qquad
\max_{0\le r\le3}(d h_r+h_r(a)+h_r(c))>0.
$$

Here the test columns are $(1,1,1)^{\mathsf T}$, $(13,11,7)^{\mathsf T}$, $(149,125,81)^{\mathsf T}$ and $(1705,1431,927)^{\mathsf T}$. The polynomial $X^3-11X^2-5X-1$ annihilates $M$, so every length column is a nonnegative combination of the test columns. Thus the proper-offset inequalities $-h_k(a)-h_k(c)<d h_k<h_k(b)$ imply both tests. Adjoin all retained destinations until the state set closes. Keep the largest gain for each (source, label, destination). This gives 20 roots, 948 states on 32 distinct carry rows and 80,256 labelled edges. Exactly 356 states satisfy the acceptance condition $\sum_X d_X=0$ at level zero.

Let $V_n$ be the maximum of $\sum_{k=1}^n 2kw_k$ along a path from a root to an accepting state on the given address. The decomposition $W=\tau^n(W)$ and $2h_n(C)>h_n(A)$ place every interval of length $m$ in one of the root contexts, with boundary offsets assigned to the following block. Its offsets descend along retained edges. Conversely, all three offsets at level zero are zero, so the acceptance equation gives the required displacement there. Adding back the skipped prefix lengths lifts it at each level, with the recovered offsets inside the chosen children. The root row then gives length $m$ in an actual occurrence of its context. Maximizing over both root signs takes the absolute charge. Each edge retained at its largest gain has a realizing pair of children, so this maximization also justifies the edge deduplication. The recursion for $T_k=-Z_k$ above gives the leading term $2kw_k$ at level $k$ and an error of at most $4$ from the two endpoint constants. The leaf terms cost at most $2$ and the top complete blocks at most $2n+2$. Thus $|E(m)-V_n|\le6n+4$, uniformly over the length range.

Set $\iota=pq(-1)^{\sum_X d_X}$. It equals $-1$ at every root and changes to $\iota(-1)^l$ under label $l$, since the rows of $M$ have odd sums and $\sum_X(P_i)_X=i$. The word $3333$ has the following Boolean reset property. For each state $s$, start with $R_0(s)=\{s\}$ and form $R_{k+1}(s)$ by taking the union of all label-$3$ destinations from $R_k(s)$. In each source phase, the numbers of distinct nonempty sets for $k=1,2,3,4$ are $100,56,13,1$. At $k=4$ the one nonempty set has size 48 and occurs for 342 sources in each phase. Therefore two paths reading the same four labels with the same incoming phase can be joined across those labels, using the source of the first and the destination of the second.

Choose each input child $l$ from $(c,\iota)$ with probability $r_{c[l]}/(\Lambda r_c)$ and move to $(c[l],\iota(-1)^l)$, where $r=(1,\beta-1,\beta^{-1})^{\mathsf T}$ is the right Perron vector of $M$. The chain is irreducible since labels $0,1,3$ reach $A,B,C$ from every type, and $1,0$ changes the phase at $A$. The loop at $A$ on label $0$ gives aperiodicity, so the stationary input is ergodic. The stationary mass of $(c,\iota)$ is $u_cr_c/(2u^{\mathsf T}r)$, with left Perron vector $u^{\mathsf T}=(1,\beta^{-1},\beta^{-2})$. Indeed each child label acts bijectively on the two phases, and $u^{\mathsf T}M=\Lambda u^{\mathsf T}$. Every legal finite input from a given type and phase admits a path with these input coordinates and unrestricted endpoints, which we call a free path. To see this, prepend an address reaching the given type and phase from $(A,-1)$. The resulting address has a rooted accepted path supplied by the interval from zero to its offset in the initial $A$ block. Restrict that path to the original input.

On a stationary input let $G_{i,j}$ be the maximum unweighted gain of a free path on steps $i$ through $j-1$, with $G_{i,i}=0$. It has $|G_{i,j}|\le2(j-i)$ and is subadditive, since any path splits at the join. Kingman's subadditive ergodic theorem gives $G_{0,n}/n\to g$ in $L^1$, with $g=\inf_{j\ge1}a_j/j$ and $a_j=\mathbb E G_{0,j}$. Let $U_n$ be the corresponding weighted free maximum, with weights $2n,2(n-1),\ldots,2$. On any path the weighted sum equals twice the sum of its prefix gains. On a path attaining $G_{0,n}$ the prefix of length $j$ gains at least $G_{0,n}-G_{j,n}$. Consequently

$$
2nG_{0,n}-2\sum_{j=1}^n G_{j,n}\le U_n\le2\sum_{j=1}^n G_{0,j}.
$$

After division by $n^2$, both bounds tend to $g$ in $L^1$ by stationarity and the limit for $G_{0,j}/j$.

Each disjoint four-step block has conditional probability at least $\delta=\min_c r_C/(\Lambda^4 r_c)>0$ of reading $3333$, since label $3$ always leads to $C$. For an input starting at $(A,-1)$, take a rooted accepted path and splice the weighted free optimizer into it at the first and last distinct reset blocks on the four-step grid. The probability that any specified run of $s$ grid blocks contains no reset is at most $(1-\delta)^s$, by conditioning in chronological order. Hence with probability tending to one the two splices exist, and the replaced prefix and suffix, including the splice blocks, have total length $b=o(n)$ in probability. Each replaced step changes the weighted gain by at most $8n$. The rooted accepted maximum is bounded above by $U_n$ and below by $U_n-8nb$ on this event. Conditioning the stationary limit on $(A,-1)$ preserves convergence in probability because this state has positive mass. The splice and the uniform charge error therefore give $E(m)/n^2\to g$ in probability for the address law from $(A,-1)$.

For an effective lower bound on $g$, take free optimizers on two adjacent blocks and an arbitrary free path on their union. On each side of the join, use the nearest reset on the respective grid of disjoint four-step blocks counted from the join. Keep the two optimizers outside these resets and use the full path in between. If a side has no reset, use the full path on that side. The discarded length per side, including the reset itself, has expectation at most $4/\delta$ by summing the geometric tail, with any leftover steps counted if all full grid blocks fail. Each discarded step loses at most four unweighted gain units. It follows that

$$
a_j+a_k-32/\delta\le a_{j+k}\le a_j+a_k,\qquad
\frac{a_j}{j}-\frac{32}{\delta j}\le g\le\frac{a_j}{j}.
$$

The second pair follows by iterating on equal blocks and taking the limit. For fixed $j$, propagate maximum gains from all states of the initial type and phase along every legal $j$-step address and average over its stationary probability. This computes $a_j$ by a finite algebraic sum. The bracket and rational interval arithmetic for $\beta$ give any prescribed accuracy.

Five input steps give a numerical upper bound. For a legal five-digit word from type $c$ to type $y$, compute the free maximum $G$ by propagating the best gain along edges with the prescribed labels, once for each incoming phase. Sum these two values over words from $c$ to $y$ to form the entry $N_{cy}$. With types in the order $A,B,C$ this gives

$$
N=\begin{pmatrix}1997625&1079787&585669\\1676351&906129&491468\\1067640&577181&312803\end{pmatrix},\qquad
g\le\frac{a_5}{5}=\frac{u^{\mathsf T} N r}{10\Lambda^5u^{\mathsf T}r}.
$$

Indeed each address from $c$ to $y$ has conditional probability $r_y/(\Lambda^5r_c)$, and each incoming phase has half of the stationary mass of $c$.

For a lower bound start at the offset with address $7^n$ in the initial $A$ block. At a given length $m<h_n(A)$ its right endpoint lies in one of the first three blocks. The left sign in the $T$ recursion is $+1$, and the initial right sign is $q=-(-1)^J$ at $J$ crossings. For a legal triple of child indices $w=(i,j,l)$ write

$$
R(w)=P_i M^2+P_j M+P_l,\quad s(w)=s_i s_j s_l,\quad H(w)=\chi_i+s_i\chi_j+s_i s_j\chi_l,\qquad s_i=(-1)^{i+1}.
$$

On each disjoint group of three steps let the original paths be $777$ on the left and $w$ on the right. Among replacements $(b,w')$ with the same respective final types and signs, retain those satisfying $R(b)-R(777)=R(w')-R(w)$. Both endpoints have then moved by precisely the same integer length, and the next group of steps still starts with the same types and signs. Maximize the gain $D(c,q,w)=H(b)-3+q(H(w')-H(w))$, including the original pair so the maximum is nonnegative. Summing $D$ over both initial right signs and every triple from right type $c$ to $y$ gives

$$
K=\begin{pmatrix}1062&578&230\\714&390&134\\552&300&116\end{pmatrix},\qquad
g\ge 1+\frac{u^{\mathsf T}Kr}{6\Lambda^3u^{\mathsf T}r}.
$$

For this right endpoint the sign updates by $s_i$ and both signs again have equal stationary mass. Index $0$ reaches $A$ and flips the sign, $7$ loops at $A$ with its sign unchanged, and $1,3$ from $A$ reach $B,C$. Thus the chain and its three-step sampling are ergodic. The original right gain $qH(w)$ has mean zero. The left gain is three per triple, and the stationary mean of $D$ is $u^{\mathsf T}Kr/(2\Lambda^3u^{\mathsf T}r)$. Weighting each triple by twice its starting level changes the total by $O(n)$ and the sum of the triple weights is $n^2/3+O(n)$. Summation by parts applies the ergodic mean with these weights. In each of the at most three right blocks the map from $m$ to its proper offset is injective, and its starting sign is fixed. The uniform-address comparison below transfers the lower bound to a set of lengths of proportion tending to one. Comparing with convergence to $g$ proves the inequality. Substitution of the rational bracket $1.83928675521416<\beta<1.83928675521417$ into the two matrix bounds gives $1.1742<g<1.63842$.

A depth-$n$ address ending at $y$ has probability $r_y/(\Lambda^n r_A)$. Its ratio to the uniform mass $1/h_n(A)$ on integer offsets stays between positive constants independent of $n$, since $h_n(A)/\Lambda^n$ does. Under this uniform law, $\log_\Lambda(m+2)/n\to1$ in probability. The upper deviation is ruled out by $\log_\Lambda(h_n(A)+2)=n+O(1)$, and for any fixed $0<\eta<1$ the proportion with $m+2<\Lambda^{(1-\eta)n}$ is $O(\Lambda^{-\eta n})$. Thus the normalized discrepancy converges in probability to $g$ for uniform offsets as well. For arbitrary integer $M\ge1$ take the least $n$ with $h_n(A)>M$. Then $h_n(A)\le13 h_{n-1}(A)\le13M$, which gives the claimed $o(M)$ count at every fixed tolerance.

Finally choose increasing $M_j$ so that, for every $M\ge M_j$, the exceptional fraction at tolerance $1/j$ is at most $1/j$. In each band $[M_j,M_{j+1})$ exclude the lengths exceptional at that band's tolerance. For $M$ in band $j$, all excluded lengths up to $M$ are exceptional at tolerance $1/j$, so the excluded fraction tends to zero. Along the remaining lengths the ratio tends to $g$. By the hopping product at the start of this section, for any fixed $0<\rho<1$ the maximum absolute log of the alternating hopping product over all starts at length $m$ equals $|\log\rho|E(m)$. Its density-one coefficient on the same set of lengths is therefore $|\log\rho|g$.
:::
