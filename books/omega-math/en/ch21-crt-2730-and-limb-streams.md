# Chapter 21 The Five-Prime Chinese Remainder Ring Modulo 2730 and Limb Streams {#sec-om-appd-crt-2730}

[Chapter 13](ch13-computable-arithmetic-horizon.md) uses Euclidean division and Bézout's identity to write integer arithmetic as finite, terminating constructions. This chapter uses each tool once at the scale of a single 12-bit word. Euclidean division cuts an integer into **limbs**; Bézout's identity splits one limb into five **residue channels** that never talk to each other. The questions are these. Can we add, subtract and multiply without passing carries between positions? If so, where does the saved cost go? And what happens when a number no longer fits in one word?

The subject comes from the arithmetic pillar of [§38.59](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md) in the companion volume. The 12-bit carrier has $4096$ codes. We use only the first $2730$ of them, $\{0,1,\dots,2729\}$, with addition and multiplication modulo $2730$. This arithmetic shares only its encoding with the composition $\star$ of affine maps in [Chapter 19](ch19-closed-4096-and-throat42-coinduction.md); it is a different operation. The first $2730$ codes are not even closed under $\star$: for example, $2688\star2688=4032$.

## 21.1 Why Carries Cross Positions {#sec-om-appd-carry-chain}

Compare two additions in ordinary binary:

$$
\begin{aligned}
1111\,1111\,1111_2 + 0 &= 0\,1111\,1111\,1111_2,\\
1111\,1111\,1111_2 + 1 &= 1\,0000\,0000\,0000_2 .
\end{aligned}
$$

The inputs differ by $1$ in the lowest bit of the addend, yet all thirteen bits of the sum change, so the top output bit depends on the lowest input bit. Replace the addend $1$ by any of $2,4,\dots,2^{11}$ and the top bit again flips from $0$ to $1$, so it depends on every bit of the addend. Any correct adder must carry information from the lowest position to the highest. Position by position this takes twelve steps. A carry-lookahead tree folds the path to logarithmic depth but cannot remove the dependence. This is a property of **nonredundant positional notation**. Redundant notations, which allow several spellings of one number, can confine carry propagation during addition to a few neighbouring positions, but the bill still arrives when numbers are compared or converted back to standard form (`literature result`; see [@rem-om-appd-crt-literature]).

The Chinese remainder method changes coordinates instead. Rather than recording units, tens and hundreds, it records the remainders of one number under several coprime moduli. No remainder ranks above another, so none has to wait for another.

## 21.2 Why These Five Primes {#sec-om-appd-five-primes}

The modulus comes from an exponent. Fix the exponent $12$ and ask which primes $p$ satisfy $(p-1)\mid 12$. The positive divisors of $12$ are $1,2,3,4,6,12$. Adding $1$ to each gives $2,3,4,5,7,13$, of which only $4$ is not prime. The answer is therefore exactly $2,3,5,7,13$ (`by direct algebraic derivation`), and their product is

$$
2\cdot 3\cdot 5\cdot 7\cdot 13 = 2730 = 64\cdot 42+42 .
$$

The second equality says that the 12-bit form of $2730$ is the 6-bit word $42=101010_2$ written twice, that is, $\mathtt{0xAAA}$.

The condition $(p-1)\mid12$ has a direct arithmetic meaning. By Fermat's little theorem, each of the five primes satisfies $n^{13}\equiv n\pmod p$ for every integer $n$, so

$$
n^{13}\equiv n \pmod{2730}\qquad(n\in\mathbb Z).
$$

Moreover, the natural numbers that have this property as a modulus are exactly the divisors of $2730$, so $2730$ is the largest (frozen declaration [`thirteenth_power_moduli`](lean:D5/S3/Arith/EuclideanDivision/ThirteenthPowerModulus.thirteenth_power_moduli); the modulus $0$ is examined too, where congruence means equality). Every divisor clearly works. Conversely, let $g$ divide every $n^{13}-n$. If a prime $p$ divides $g$, take $n$ to be a primitive root modulo $p$; then $n^{12}\equiv1$, so $(p-1)\mid12$. Also $p^{13}-p$ is not divisible by $p^2$, so $g$ is squarefree. Hence $g\mid2730$. The same argument works word for word with any $k\ge1$ in place of $12$ (`by direct algebraic derivation`): for every natural number $g$, the congruence $n^{k+1}\equiv n\pmod g$ holds for every integer $n$ if and only if $g$ is squarefree and each of its prime factors $p$ satisfies $(p-1)\mid k$. When $g=0$, congruence means equality, and $0$ is divisible by every square, so both sides fail and there is no need to assume $g\ge1$. The condition $k\ge1$, by contrast, cannot be dropped: for $k=0$ the congruence always holds, yet $g=4$ has a square factor. Two key steps of the argument have formal proofs in a fixed revision of Mathlib, which this book does not count as Lean verification. That $(p-1)\mid k$ implies the congruence modulo $p$ is [`Int.ModEq.pow_eq_pow`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/FieldTheory/Finite/Basic.lean#L660). That all nonzero elements modulo $p$ satisfy $x^k=1$ exactly when $(p-1)\mid k$ is the prime-field case of [`FiniteField.forall_pow_eq_one_iff`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/FieldTheory/Finite/Basic.lean#L278).

When the exponent is even, the largest modulus obtained this way has a second identity: it is the denominator of a Bernoulli number.

::: {.theorem #thm-om-appd-bernoulli-denominator title="The Denominator Formula for Bernoulli Numbers" lean="D5/S3/Arith/McKeanTodaPrimes/Result.denominatorFormula"}
For every integer $k\ge1$, the denominator of the Bernoulli number $B_{2k}$ in lowest terms is

$$
\operatorname{den}(B_{2k})=\prod_{\substack{p\text{ prime}\\(p-1)\mid 2k}}p .
$$
:::

::: {.proof}
The key fact is that $B_{2k}$ plus the sum of $1/p$ over the primes $p$ with $(p-1)\mid2k$ is an integer. So $B_{2k}$ has the same denominator as that sum of reciprocals. When reciprocals of distinct primes are put over a common denominator, the numerator is divisible by none of those primes, so nothing cancels and the denominator is exactly their product. The full proof is checked by the Lean kernel.
:::

For $2k=12$ the right-hand side is the product of the five primes above, so $\operatorname{den}(B_{12})=2730$, in agreement with $B_{12}=-691/2730$.

The integrality statement of the von Staudt–Clausen theorem says one thing more than the denominator formula. This book cites it as a `literature result`; it has no corresponding frozen declaration. A fixed revision of Mathlib contains a formal proof, [`vonStaudt_clausen`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/Bernoulli.lean#L663), which this book does not count as Lean verification. For every $k\ge1$,

$$
B_{2k}+\sum_{\substack{p\text{ prime}\\(p-1)\mid 2k}}\frac1p\in\mathbb Z .
$$

For $2k=12$ this can be checked by hand. Over the common denominator, the five reciprocals have numerator $1365+910+546+390+210=3421$, and $3421-691=2730$, so the left-hand expression equals exactly $1$.

## 21.3 Five Residue Channels and Five Idempotents {#sec-om-appd-idempotent-basis}

::: {.definition #def-om-appd-crt-channels title="The Residue-Channel Map"}
Let $M=2730$ and $\mathcal P=\{2,3,5,7,13\}$, and write $\mathbb Z_p$ for $\mathbb Z/p\mathbb Z$. Define

$$
\Phi:\mathbb Z/M\mathbb Z\longrightarrow
\mathbb Z_2\times\mathbb Z_3\times\mathbb Z_5\times\mathbb Z_7\times\mathbb Z_{13},
\qquad
\Phi(n)=(n\bmod p)_{p\in\mathcal P},
$$

with componentwise addition and multiplication on the right.
:::

Since every $p$ divides $M$, the map $\Phi$ does not depend on the chosen representative, and since taking remainders respects addition, subtraction and multiplication, $\Phi$ is a ring homomorphism.

The divisibility condition cannot be relaxed. Try $4$, which does not divide $2730$. The numbers $0$ and $2730$ both leave remainder $0$ modulo $2730$, but modulo $4$ they leave $0$ and $2$. So no rule can obtain the remainder modulo $4$ from the remainder modulo $2730$, or even decide whether $4$ divides the number. For any two positive moduli the line falls exactly at divisibility:

::: {.theorem #thm-om-appd-remainder-readout title="When One Remainder Determines Another" lean="D5/S3/Arith/EuclideanDivision/DivisibilityObstructions.remainder_determined_iff_dvd D5/S3/Arith/EuclideanDivision/DivisibilityObstructions.zero_remainder_testable_iff_dvd"}
Let $m,d$ be positive integers. The following three statements are equivalent:

1. $d\mid m$;
2. there is a function $f:\mathbb N\to\mathbb N$ such that $f(t\bmod m)=t\bmod d$ for every natural number $t$;
3. there is a predicate $A$ on the natural numbers such that, for every natural number $t$, $A(t\bmod m)$ holds if and only if $t\bmod d=0$.
:::

::: {.proof}
If $d\mid m$, then $(t\bmod m)\bmod d=t\bmod d$, so taking one more remainder gives the required $f$ and $A$. Conversely, $0$ and $m$ both leave remainder $0$ modulo $m$, so $f$ or $A$ gives the same answer for both. Since $d\mid0$, it follows that $d\mid m$. The full proof is checked by the Lean kernel.
:::

Part 3 asks only whether the remainder is zero, which is less than Part 2 asks, yet the condition is no weaker. On the strict backend the two cited declarations use only `OmegaInit` and `OmegaMath` and have axiom list `[]`; on the official backend they record `propext`. Applied to primes, the theorem says that the prime moduli whose remainders can be obtained from the remainder modulo $2730$ are exactly the five in $\mathcal P$ (read off from the prime factorization of $2730$, `by direct algebraic derivation`).

Return to $\Phi$. The real problem is its reverse direction: given any five remainders, is there an integer $n$ that produces them, and how many are there modulo $2730$? For any finite family of moduli this question has a complete answer.

::: {.theorem #thm-om-appd-crt-gluing title="Gluing a Finite Family of Congruences" lean="D5/S3/Arith/EuclideanDivision/CongruenceSystems.finite_gluing"}
Let $I$ be a finite index set. For each $i\in I$ let $m_i$ be a natural-number modulus and $a_i$ an integer, where $\mathbb Z/0\mathbb Z$ means $\mathbb Z$. Then:

1. if the $m_i$ are pairwise coprime, there is a unique $z\in\mathbb Z/\bigl(\prod_{i\in I}m_i\bigr)\mathbb Z$ whose image in every $\mathbb Z/m_i\mathbb Z$ is the residue class of $a_i$;
2. with no coprimality assumption, the following are equivalent: $a_i\equiv a_j\pmod{\gcd(m_i,m_j)}$ for all $i,j\in I$; there is an integer $x$ such that for every integer $y$, $y\equiv a_i\pmod{m_i}$ holds for all $i\in I$ if and only if $y\equiv x\pmod{\operatorname{lcm}_{i\in I}m_i}$;
3. every $m_i$ is nonzero if and only if for every integer $x$ there is an integer $y\ne x$ with $y\equiv x\pmod{m_i}$ for all $i\in I$.
:::

::: {.proof}
In the coprime case, taking remainders identifies the residue ring modulo $\prod_im_i$ with the product of the rings $\mathbb Z/m_i\mathbb Z$, and the preimage of the tuple of residues is the unique class required. In general, start with two moduli: when the residues agree modulo the greatest common divisor, the two congruences glue into one modulo the least common multiple. Then add the remaining moduli one at a time; compatibility survives because $\gcd$ distributes over $\operatorname{lcm}$. Finally, when no modulus is zero, adding the product of all the moduli to $x$ leaves every remainder unchanged but gives a different integer; when some $m_i=0$, that congruence is equality and forces $y=x$. The full proof is checked by the Lean kernel.
:::

Applied to the five primes of this chapter, part 1 says that $\Phi$ is both injective and surjective. When the moduli are nonzero, the class has a unique representative in $0\le n<\prod_im_i$ ([`unique_solution_below_product`](lean:D5/S3/Arith/EuclideanDivision/CongruenceSystems.unique_solution_below_product)), so each tuple of residues belongs to exactly one bounded natural number. For every tuple of residues to have a solution, coprimality is indispensable: this happens if and only if the moduli are pairwise coprime ([`every_choice_solvable_iff`](lean:D5/S3/Arith/EuclideanDivision/CongruenceSystems.every_choice_solvable_iff)).

When the moduli are not coprime, part 2 says which tuples still have a solution: $x\equiv1\pmod4$ and $x\equiv3\pmod6$ agree modulo $\gcd(4,6)=2$, and the solutions are exactly $x\equiv9\pmod{12}$. As long as no modulus is zero, a compatible tuple has exactly one solution in $0\le n<\operatorname{lcm}_im_i$ ([`unique_solution_below_lcm`](lean:D5/S3/Arith/EuclideanDivision/CongruenceSystems.unique_solution_below_lcm)), here $9$. Part 3 is a reminder that residues identify a class, not a particular integer. That is why overflow goes unnoticed [later in this chapter](#sec-om-appd-crt-cost). On the strict backend this theorem and the declarations linked in the rest of this section use only `OmegaInit` and `OmegaMath` and record the axioms `[]`; the official backend records `propext`.

Knowing that exactly one $n$ exists, we still have to compute it. The way to do so is to build five switches $e_p$, where $e_p$ reads $1$ on channel $p$ and $0$ on the other four. Any residue tuple is then produced by $\sum_p r_pe_p$.

The switches come from Bézout's identity. The integer $M/p$ is the product of the other four primes, so it already reads $0$ on those channels, and it is coprime to $p$. By [@thm-ch13-bezout-identity] there are integers $x_p,y_p$ with $(M/p)x_p+p\,y_p=1$. Setting $e_p=(M/p)x_p$ makes it read $1$ on channel $p$. One by one:

| $p$ | $M/p$ | $(M/p)\bmod p$ | $x_p$ | Bézout certificate | $e_p$ |
| :---: | ---: | :---: | :---: | :--- | ---: |
| $2$ | $1365$ | $1$ | $1$ | $1365\cdot1-2\cdot682=1$ | $1365$ |
| $3$ | $910$ | $1$ | $1$ | $910\cdot1-3\cdot303=1$ | $910$ |
| $5$ | $546$ | $1$ | $1$ | $546\cdot1-5\cdot109=1$ | $546$ |
| $7$ | $390$ | $5$ | $3$ | $390\cdot3-7\cdot167=1$ | $1170$ |
| $13$ | $210$ | $2$ | $7$ | $210\cdot7-13\cdot113=1$ | $1470$ |

In the first three rows $M/p$ happens to leave remainder $1$ already. Only the last two need correcting, by the factors $3$ and $7$.

::: {.example #ex-om-appd-crt-ring-iso title="The Five-Channel Ring Isomorphism and Its Idempotents Modulo 2730"}
The map $\Phi$ of [@def-om-appd-crt-channels] is a ring homomorphism, and part 1 of [@thm-om-appd-crt-gluing] makes it bijective, so it is a ring isomorphism. Its inverse is

$$
\Phi^{-1}(r_2,r_3,r_5,r_7,r_{13})
\equiv 1365r_2+910r_3+546r_5+1170r_7+1470r_{13}\pmod{2730},
$$

because the right-hand side reads exactly $r_p$ on channel $p$.

Writing $(e_2,e_3,e_5,e_7,e_{13})=(1365,910,546,1170,1470)$, we have modulo $2730$

$$
e_p^2\equiv e_p,\qquad
e_pe_q\equiv0\quad(p\ne q),\qquad
\sum_{p\in\mathcal P}e_p=5461\equiv1 .
$$

The check is short. Since $M/p$ divides $e_p$ and $p$ divides $e_p-1$, the product $e_p(e_p-1)$ is divisible by $M$. For $p\ne q$, the product $e_pe_q$ is divisible by $(M/p)(M/q)$, which is a multiple of $M$. And $5461=2\cdot2730+1$.

The ring isomorphism, the formula for its inverse and the three congruences all have frozen declarations ([`five_channel_ring_isomorphism`](lean:D5/S3/Arith/EuclideanDivision/FiveResidueChannels.five_channel_ring_isomorphism), [`residues_iff_combination`](lean:D5/S3/Arith/EuclideanDivision/FiveResidueChannels.residues_iff_combination), [`five_switches_are_orthogonal_idempotents`](lean:D5/S3/Arith/EuclideanDivision/FiveResidueChannels.five_switches_are_orthogonal_idempotents)). The declarations are written for integers with congruence in place of residue rings.
:::

The same holds for any finite number of pairwise coprime moduli. Taking remainders is a ring isomorphism ([`channel_ring_isomorphism`](lean:D5/S3/Arith/EuclideanDivision/ResidueChannelRing.channel_ring_isomorphism)). Switches always exist, and for any switches $e_i$ the integers with residues $a_i$ are exactly those congruent to $\sum_ia_ie_i$ modulo $\prod_im_i$ ([`switches_invert_channels`](lean:D5/S3/Arith/EuclideanDivision/ResidueChannelRing.switches_invert_channels)). For the same modulus each switch equals its square, the product of two different switches is $0$, and all of them add up to $1$ ([`switches_are_orthogonal_idempotents`](lean:D5/S3/Arith/EuclideanDivision/ResidueChannelRing.switches_are_orthogonal_idempotents)).

The earliest famous instance of the same method is the problem of unknown quantity in the *Sunzi Suanjing*: counted by threes, two remain; by fives, three remain; by sevens, two remain. The three switches modulo $105$ are $70,21,15$, so

$$
2\cdot70+3\cdot21+2\cdot15=233\equiv23\pmod{105}.
$$

Working modulo $2730$ simply replaces three switches by five.

## 21.4 Three Worked Pairs: Compute Separately, Then Reassemble {#sec-om-appd-crt-worked}

::: {.example #ex-om-appd-crt-three-pairs title="Sums and Products of Three Pairs Modulo 2730 (by Direct Algebraic Derivation)"}
Residue tuples are always written in the order $(2,3,5,7,13)$. Addition and multiplication happen inside each channel; only the last step uses the reconstruction of [@ex-om-appd-crt-ring-iso].

| Pair $(a,b)$ | $\Phi(a)$ | $\Phi(b)$ | Channelwise sum | Channelwise product |
| :---: | :---: | :---: | :---: | :---: |
| $(42,65)$ | $(0,0,2,0,3)$ | $(1,2,0,2,0)$ | $(1,2,2,2,3)$ | $(0,0,0,0,0)$ |
| $(1365,1999)$ | $(1,0,0,0,0)$ | $(1,1,4,4,10)$ | $(0,1,4,4,10)$ | $(1,0,0,0,0)$ |
| $(777,2026)$ | $(1,0,2,0,10)$ | $(0,1,1,3,11)$ | $(1,1,3,3,8)$ | $(0,0,2,0,6)$ |

Reassembling the sums:

$$
\begin{aligned}
1365+2\cdot910+2\cdot546+2\cdot1170+3\cdot1470&=11027\equiv\mathbf{107},\\
910+4\cdot546+4\cdot1170+10\cdot1470&=22474\equiv\mathbf{634},\\
1365+910+3\cdot546+3\cdot1170+8\cdot1470&=19183\equiv\mathbf{73}.
\end{aligned}
$$

The three products reassemble to $\mathbf0$, $\mathbf{1365}$ and $2\cdot546+6\cdot1470=9912\equiv\mathbf{1722}$.

Adding and multiplying directly and then reducing gives the same results:

$$
\begin{aligned}
42+65&=107, & 42\cdot65&=2730=1\cdot2730+0,\\
1365+1999&=3364=2730+634, & 1365\cdot1999&=2728635=999\cdot2730+1365,\\
777+2026&=2803=2730+73, & 777\cdot2026&=1574202=576\cdot2730+1722.
\end{aligned}
$$

Subtraction works the same way. For example, the channelwise difference for $42-65$ is $(1,1,2,5,3)$, which reassembles to $13627\equiv2707=2730-23$.
:::

::: {.figure src="ch21-crt-five-channels"}
**Five channels compute separately, and the same number comes back.** This is the addition in the third row of [@ex-om-appd-crt-three-pairs]. The map of [@def-om-appd-crt-channels] splits $777$ and $2026$ into five channels. The dots around each ring are the residues, with $0$ at the top. Start at the open dot (the residue of $777$), follow the cyan arrow clockwise for as many steps as the residue of $2026$, and land on the cyan dot. In the mod $2$ channel there are zero steps and the two dots coincide. Multiplying the five landing points by their switches and adding ([@ex-om-appd-crt-ring-iso]) gives $19183\equiv73\pmod{2730}$, the same as adding directly and then reducing.
:::

The second product can be read off without computing. Since $1365=e_2$ is the switch for channel $2$, multiplying by $1999$ reads only the parity of $1999$, so the product must be $1365$ or $0$; since $1999$ is odd, it is $1365$.

All three pairs can be checked on the [five-gear card](https://books.trureturing.org/quantum-geometry/viz/closed-4096-math-pillars-reconstruction-sandbox/?preset=crt-2730-five-prime-carryfree-gears&lang=en) of §38.59 in the companion volume, where two hands on each gear mark the sum and the product.

For all $2730^2=7{,}452{,}900$ ordered pairs, computing first and then taking channels was compared with taking channels first and then computing. Addition, subtraction and multiplication agree without exception (`NUM`). This exhaustive run is an independent check of [@ex-om-appd-crt-ring-iso]; the theorem does not depend on it.

## 21.5 Where the Saved Cost Goes {#sec-om-appd-crt-cost}

In residue coordinates the widest channel has $4$ bits, so any output bit reads at most $8$ bits of the two inputs. No carry chain spans the whole word. Small carries and reductions still occur inside a channel: carry-free means only that nothing is carried **between channels**.

The cost has moved to three places.

The first is **comparison**. The neighbours $1365$ and $1366$ have residue tuples $(1,0,0,0,0)$ and $(0,1,1,1,1)$, which differ on all five channels. Residue tuples are not ordered by size, and comparing them channel by channel does not show which number is larger. The five residues must first be combined into a form that does carry an order, for example by reconstructing the integer.

The second is **overflow detection**. The number $1365+1999=3364$ has exactly the same residue tuple as $634$. The five output channels alone cannot tell whether an addition reached $2730$. Nor is it enough to read only some channels of the two summands. For two summands below $2730$, the residues that are read decide whether the sum reaches $2730$ if and only if the product of the channels read is at least $2730$ ([`overflow_is_readable_iff`](lean:D5/S3/Arith/Coding/ResidueWordRedundancy.overflow_is_readable_iff)), that is, only when all five are read. The counterexample is concrete ([`partial_reading_misses_overflow`](lean:D5/S3/Arith/Coding/ResidueWordRedundancy.partial_reading_misses_overflow)). If the channels read have product $P<2730$, then $0$ and $P$ look the same on them, yet after adding $2730-P$ to each, the first sum stays in range and the second just leaves it.

The third is **error detection**. Five channels are exactly enough, with nothing to spare: drop any one of them and some two numbers become indistinguishable. In general, the residues for a family of positive moduli separate $0,\dots,N-1$ if and only if $N$ is at most their least common multiple ([`separates_iff_lcm`](lean:D5/S3/Arith/EuclideanDivision/ResidueWindows.separates_iff_lcm)). This bound can be replaced by the product of the moduli if and only if they are pairwise coprime ([`coprime_iff_window_is_product`](lean:D5/S3/Arith/EuclideanDivision/ResidueWindows.coprime_iff_window_is_product)). Powers of distinct primes are such a family ([`prime_power_window_iff`](lean:D5/S3/Arith/EuclideanDivision/ResidueWindows.prime_power_window_iff)), and the five primes are the case in which every exponent is $1$. On the other hand, change the residue on any one channel to another residue of that channel and the result is always the residue word of another valid number ([`single_change_is_a_word`](lean:D5/S3/Arith/Coding/ResidueWordRedundancy.single_change_is_a_word)), because every combination of residues already belongs to some number. For general coprime moduli, the following theorem gives the corresponding exact count and minimum distance. On the strict backend the declarations cited in this section all use only `OmegaInit` and `OmegaMath` and record the axioms `[]`; the official backend records `propext`.

::: {.theorem #thm-om-appd-crt-no-redundancy title="Blind Channels and Minimum Distance of a Full-Range Residue Code" lean="D5/S3/Arith/Coding/ResidueWordRedundancy.blind_selections_and_distance"}
Let $m_0,m_1,\dots,m_{n-1}$ be pairwise coprime natural moduli with $M=\prod_{i<n}m_i>1$. For $0\le x<M$ write $w(x)=(x\bmod m_i)_{i<n}$ for its residue word. Then:

1. among index subsets $A$ with $\prod_{i\in A}m_i<M$, the largest cardinality is exactly $n-1$;
2. the minimum Hamming distance between residue words of distinct $x,y\in\{0,\dots,M-1\}$ is exactly $1$;
3. $w$ is injective on $\{0,\dots,M-1\}$;
4. there exist $0\le x<y<M$ such that $w(x)$ and $w(y)$ differ in exactly one coordinate.
:::

A selection of channels fails to tell all the numbers in $\{0,\dots,M-1\}$ apart if and only if the product of the selected moduli is below $M$ ([`selection_is_blind_iff`](lean:D5/S3/Arith/Coding/ResidueWordRedundancy.selection_is_blind_iff)). For our five primes, dropping channel $13$ leaves four channels whose product is only $210$, so $0$ and $210$ become indistinguishable. Meanwhile $0$ and $1365$ differ only on channel $2$: flip that one bit and $0$ becomes $1365$ without a trace. Suppose we accept a word only if it is the residue word of some number below $N$. Then some residue word is rejected if and only if $N$ is smaller than the product of all the moduli ([`every_word_passes_iff`](lean:D5/S3/Arith/Coding/ResidueWordRedundancy.every_word_passes_iff)). To detect errors, one must either restrict the range of numbers used or add another channel without enlarging the range.

## 21.6 Which Numbers Can Be Divided By {#sec-om-appd-crt-units}

Division also proceeds channel by channel, provided the divisor is nonzero on every channel. Euler's totient counts such divisors: $\varphi(n)$ is the number of $k$ among $0,1,\dots,n-1$ that are coprime to $n$ ([`totient_counts_coprime_numbers`](lean:D5/S3/Factorization/PrimeExponents/SquarefreeTotient.totient_counts_coprime_numbers)). When $n$ is squarefree, it is the product of the numbers of nonzero residues on the prime channels, and only then. On the strict backend this declaration and the one cited for the theorem below use only `OmegaInit` and `OmegaMath` and record the axioms `[]`; the official backend records `propext`.

::: {.theorem #thm-om-appd-squarefree-totient title="Euler's Totient of a Squarefree Number" lean="D5/S3/Factorization/PrimeExponents/SquarefreeTotient.squarefree_iff_totient_is_product"}
A positive integer $d$ is squarefree if and only if

$$
\varphi(d)=\prod_{\substack{p\text{ prime}\\p\mid d}}(p-1).
$$
:::

::: {.proof}
In general $\varphi(d)\prod_{p\mid d}p=d\prod_{p\mid d}(p-1)$. The factor $\prod_{p\mid d}(p-1)$ on the right is not zero, so $\varphi(d)$ equals it if and only if $d=\prod_{p\mid d}p$, that is, if and only if $d$ is squarefree. The full proof is checked by the Lean kernel.
:::

For $d=2730$ this gives $\varphi(2730)=1\cdot2\cdot4\cdot6\cdot12=576$ (`by direct algebraic derivation`). In terms of channels, by [@ex-om-appd-crt-ring-iso] an element is invertible exactly when its five residues are all nonzero, and channel $p$ has exactly $p-1$ nonzero residues.

Here is one inverse worked out (`by direct algebraic derivation`). The residue tuple of $1999$ is $(1,1,4,4,10)$, with no zero entry. Inverting each channel gives $(1,1,4,2,4)$, which reassembles to $1365+910+4\cdot546+2\cdot1170+4\cdot1470=12679\equiv1759$. Check: $1999\cdot1759=3516241=1288\cdot2730+1$.

By contrast, $42=2\cdot3\cdot7$ and $65=5\cdot13$ both have zero channels, and those zero channels are complementary, so $42\cdot65\equiv0$. The ring $\mathbb Z/2730\mathbb Z$ is a product of five fields but is not itself a field.

## 21.7 When It No Longer Fits, Take Another Limb {#sec-om-appd-limb-expansion}

That settles everything below $2730$. Larger numbers return to Euclidean division: with base $B=2730$, keep the remainder as one **limb** and hand the quotient to the next.

::: {.remark #rem-om-appd-limb-expansion title="Step Count, Reconstruction and Uniqueness of the Limb Expansion"}
Let $B\ge2$ and $N>0$ be natural numbers. Set $q_0=N$, $\ell_i=q_i\bmod B$, $q_{i+1}=\lfloor q_i/B\rfloor$, and

$$
K=\lfloor\log_BN\rfloor+1 .
$$

Then $q_i>0$ if and only if $i<K$, so the expansion terminates after exactly $K$ steps, and $K$ is the only natural number with $B^{K-1}\le N<B^K$ (frozen declaration [`digit_count`](lean:D5/S3/Arith/EuclideanDivision/BaseExpansion.digit_count)). Every limb satisfies $0\le\ell_i<B$, the top limb $\ell_{K-1}$ is nonzero, and

$$
\sum_{i=0}^{K-1}\ell_iB^i=N .
$$

The range of the limbs, the nonzero top limb and this reconstruction are the frozen declaration [`digits_reconstruct`](lean:D5/S3/Arith/EuclideanDivision/BaseExpansion.digits_reconstruct). This is the only such expression with $0\le\ell_i<B$ and a nonzero top limb (frozen declaration [`expansion_unique`](lean:D5/S3/Arith/EuclideanDivision/BaseExpansion.expansion_unique), which also covers the convention for $N=0$ below). The case $N=0$ is a separate convention: output one limb $0$ and stop.

Here is why. By induction on $i$, $q_i=\lfloor N/B^i\rfloor$. This is positive exactly when $B^i\le N$, that is, when $i\le\lfloor\log_BN\rfloor$, which gives the step count. Each step satisfies $q_i=\ell_i+Bq_{i+1}$. Substituting level by level from $q_0=N$ down to $q_K=0$ gives the reconstruction, and at $i=K-1$ the same relation gives $\ell_{K-1}=q_{K-1}>0$. Uniqueness also comes from Euclidean division: in any such expression the lowest limb must be $N\bmod B$, and the remaining limbs express $\lfloor N/B\rfloor$. Repeating the argument on the quotient fixes the limbs one by one, and both expressions end when the quotient first becomes $0$.
:::

::: {.example #ex-om-appd-limb-worked title="Limbs of Ten to the Sixth and Ten to the Twelfth (by Direct Algebraic Derivation)"}
From $10^6=366\cdot2730+820$ we get the limbs $(\ell_0,\ell_1)=(820,366)$. There are exactly two, in agreement with $2730\le10^6<2730^2$.

For $10^{12}$, divide four times:

$$
\begin{aligned}
10^{12}&=366300366\cdot2730+820,\\
366300366&=134175\cdot2730+2616,\\
134175&=49\cdot2730+405,\\
49&=0\cdot2730+49 .
\end{aligned}
$$

The limbs are $(820,2616,405,49)$. There are exactly four, in agreement with $2730^3=20{,}346{,}417{,}000\le10^{12}<2730^4$.

Both numbers have lowest limb $820$, and this is no coincidence. The residue tuple of $10^6$ is $(0,1,0,1,1)$, so $820\equiv e_3+e_7+e_{13}=3550-2730$ is idempotent, and every positive power of $10^6$ leaves remainder $820$.
:::

Residue channels and limbs can be combined, but carries return between limbs. In $1365+1999$ the lowest limb is $634$ and a carry of $1$ must go to the next limb. As [explained above](#sec-om-appd-crt-cost), that $1$ cannot be read directly from the five output channels; it requires a comparison or extra stored information. The accurate statement is: **within a limb, addition, subtraction and multiplication carry nothing between channels; between limbs, carries remain.**

::: {.viz src="omega-word-stream-lab" preset="five-rings-one-carry" height="520"}
**The five rings still give $634$, and the lap past $2730$ is recorded only on the ruler below.** Each ring is one residue channel. The hollow point is the residue of $1365$, and the cyan arc is the number of steps taken when $1999$ is added, with full turns omitted. On the ruler, gray is $1365$, cyan and magenta together are $1999$, and magenta is the $634$ that lies past the end of the limb. The rings read exactly as they do for $634$ itself, so the carry of $1$ must be kept separately (`NUM`). Drag the amber sum to watch it cross $2730$.
:::

The film below joins up the steps of this chapter, from the five channels of $777+2026$ to the four limbs of $10^{12}$.

::: {.film src="one-lap-past-2730"}
**Five clocks still put the remainders back together as $73$, and the lap past $2730$ needs a limb of its own.** The film splits $777$ and $2026$ over five clocks with $2,3,5,7,13$ marks. The hollow point is the residue of $777$, the cyan arc is the number of steps taken when the residue of $2026$ is added, and the landing points read $1,1,3,3,8$. Multiplying each remainder by its switch and adding gives $19183=7\cdot2730+73$. The green label lights only for the gluing theorem on general moduli (part 1 of [@thm-om-appd-crt-gluing]). On the ruler that follows, the magenta $73$ lies past the amber line at $2730$. Since $73$ and $2803$ read exactly the same on all five clocks, that lap is written in the next limb. The closing part divides $10^{12}$ four times and reaches the limbs $820,2616,405,49$. The numbers in the film are computed on screen (`NUM`).
:::

::: {.remark #rem-om-appd-limb-coalgebra title="The Limb Coalgebra and the Potential-Infinity Reading (MODEL)"}
Write "output one limb, then stop or continue" as a single map. Take the output set $O=\{0,\dots,2729\}$ and the endofunctor $F_O(X)=O\times(\mathbf1\sqcup X_{42})$ of Chapter 19, and define

$$
\gamma(N)=
\begin{cases}
(N\bmod2730,\ \mathrm{inl}(*)), & \lfloor N/2730\rfloor=0,\\
(N\bmod2730,\ \mathrm{inr}(\lfloor N/2730\rfloor)), & \lfloor N/2730\rfloor>0 .
\end{cases}
$$

This is an $F_O$-coalgebra. By [@rem-om-appd-limb-expansion], starting from any given $N$ the second branch is taken only finitely often, and for $N>0$ exactly $\lfloor\log_{2730}N\rfloor+1$ limbs are output. Reading the second branch as passing through throat $42$ to wake the next cell is the model language of this book (`MODEL`).

The result is a **potential-infinity** reading. Each particular number uses finitely many limbs, no bound on their number is fixed in advance, and another limb is always available on demand; at no moment does a table listing all natural numbers exist. This reading has clear limits. The states of $\gamma$ are still drawn from the type of natural numbers, and [@rem-om-appd-limb-expansion] is itself a universal statement about every $N$. It is proved by induction, without first granting a completed infinite set, but it is equally a theorem of ZFC. The limb expansion thus shows how arbitrarily large numbers can be handled in finitely many steps. It neither refutes actual infinity nor eliminates the concept of natural number.
:::

## 21.8 A Finite Window onto the Adelic Product {#sec-om-appd-adelic-window}

[Chapter 14](ch14-adelic-closure-and-hurwitz-primes.md) measures one rational number with the rulers of all primes at once. Arithmetic modulo $2730$ installs only five of those rulers, each marked with only its first notch.

For a nonzero integer $n$ and $p\in\mathcal P$, channel $p$ reads $0$ exactly when $p\mid n$, that is, when $\lvert n\rvert_p<1$. So $n$ is invertible modulo $2730$ if and only if all five $\lvert n\rvert_p$ equal $1$ (`by direct algebraic derivation`). A few numbers show what this window sees and what it misses:

- $n=42$: channels $2,3,7$ read zero, matching $\lvert42\rvert_2=\tfrac12$, $\lvert42\rvert_3=\tfrac13$ and $\lvert42\rvert_7=\tfrac17$, whose product with the flat absolute value $42$ is $1$.
- $n=2$ and $n=2732=2^2\cdot683$: they differ by $2730$ and share the residue tuple $(0,2,2,2,2)$, yet $\lvert2\rvert_2=\tfrac12$ while $\lvert2732\rvert_2=\tfrac14$. The window shows whether $2$ divides $n$, but not to what order.
- $n=31$: the residue tuple $(1,1,1,3,5)$ has no zero entry and all five norms equal $1$. The factor $\lvert31\rvert_{31}=\tfrac1{31}$ that actually balances $31$ lies outside the window.

The boundary of the window can be stated exactly. With $m=2730$, [@thm-om-appd-remainder-readout] says that, for a positive integer $d$, the residue of a natural number $n$ modulo $2730$ alone can decide whether $d$ divides $n$ if and only if $d\mid2730$. The five residues and the residue modulo $2730$ also determine each other ([@ex-om-appd-crt-ring-iso]). So the five residues alone can decide whether $d\mid n$ under the same condition, if and only if $d\mid2730$ (combining the two steps is `by direct algebraic derivation`). They reveal whether $2\mid n$ and whether $42\mid n$, but not whether $4\mid n$ or $31\mid n$.

::: {.remark #rem-om-appd-adelic-window title="Where the Finite Case Ends and the Adelic Statement Begins"}
Let $\widehat{\mathbb Z}=\prod_p\mathbb Z_{(p)}^\wedge$ be the product, over all primes $p$, of the rings of $p$-adic integers $\mathbb Z_{(p)}^\wedge$. A standard fact (`literature result`) gives $\widehat{\mathbb Z}/2730\widehat{\mathbb Z}\cong\mathbb Z/2730\mathbb Z$, which [@ex-om-appd-crt-ring-iso] then splits into five finite fields. In this sense the five-channel ring is one finite quotient of the ring of finite integral adeles.

Its relation to the product formula [@thm-ch14-adelic-product-formula] goes no further than analogy and local correspondence. The product formula also needs the flat absolute value, all primes, and the full order of divisibility at each prime. Five residues do not contain this information and cannot imply it. Conversely, [@ex-om-appd-crt-ring-iso] needs only Euclidean division, Bézout's identity and a count of elements, and does not depend on the product formula.
:::

::: {.remark #rem-om-appd-crt-literature title="Attributions and Evidence Tiers (Literature Results)"}
Simultaneous congruences for pairwise coprime moduli appear in the *Sunzi Suanjing*, Book III, Problem 26. The general solution and the reconstruction coefficients used here are in C. F. Gauss, *Disquisitiones Arithmeticae*, Fleischer, 1801, Article 36, [10.5479/sil.324926.39088000932822](https://doi.org/10.5479/sil.324926.39088000932822). For the theorem on denominators of Bernoulli numbers see K. G. C. von Staudt, "Beweis eines Lehrsatzes, die Bernoullischen Zahlen betreffend", *J. Reine Angew. Math.* **21**, 372–374, 1840, [10.1515/crll.1840.21.372](https://doi.org/10.1515/crll.1840.21.372), and T. Clausen, "Theorem", *Astron. Nachr.* **17**, 351–352, 1840, [10.1002/asna.18400172204](https://doi.org/10.1002/asna.18400172204). For machine arithmetic in residue coordinates see H. L. Garner, "The Residue Number System", *IRE Trans. Electron. Comput.* **EC-8**(2), 140–147, 1959, [10.1109/TEC.1959.5219515](https://doi.org/10.1109/TEC.1959.5219515). For redundant notations with bounded carry propagation see A. Avizienis, "Signed-Digit Number Representations for Fast Parallel Arithmetic", *IRE Trans. Electron. Comput.* **EC-10**(3), 389–400, 1961, [10.1109/TEC.1961.5219227](https://doi.org/10.1109/TEC.1961.5219227).

The distinction between potential and actual infinity goes back to Aristotle, *Physics*, Book III. For the objection to using an infinite magnitude as something completed, see Gauss's letter to H. C. Schumacher of 12 July 1831 (*Briefwechsel zwischen C. F. Gauss und H. C. Schumacher*, ed. C. A. F. Peters, vol. 2, no. 396, 268–271, Altona, 1860). That letter answers an argument about parallels that uses an infinitely large triangle; it is not about set theory. The use of potential infinity in this chapter is a `MODEL` reading and is not attributed to the arithmetic sources above.
:::

Everything in this chapter is an integer, and every expansion stops. The next chapter, [Pell Nested-Interval Streams and Computable Reals](ch22-pell-interval-streams.md#sec-om-appd-pell-streams), turns to expansions that do not stop: each step is still finite rational arithmetic, while the output intervals shrink one inside another.
