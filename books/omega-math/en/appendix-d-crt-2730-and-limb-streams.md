# The Five-Prime Chinese Remainder Ring Modulo 2730 and Limb Streams {#sec-om-appd-crt-2730}

[Chapter 13](ch13-computable-arithmetic-horizon.md) uses Euclidean division and Bézout's identity to write integer arithmetic as finite, terminating constructions. This section uses each tool once at the scale of a single 12-bit word. Euclidean division cuts an integer into **limbs**; Bézout's identity splits one limb into five **residue channels** that never talk to each other. The questions are these. Can we add, subtract and multiply without passing carries between positions? If so, where does the saved cost go? And what happens when a number no longer fits in one word?

The subject comes from the arithmetic pillar of [§38.59](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md) in the companion volume. The 12-bit carrier has $4096$ codes. We use only the first $2730$ of them, $\{0,1,\dots,2729\}$, with addition and multiplication modulo $2730$. This is a different operation from the composition $\star$ of affine maps in the [Appendix D overview](appendix-d.md), even though both act on the same codewords.

## Why Carries Cross Positions {#sec-om-appd-carry-chain}

Compare two additions in ordinary binary:

$$
\begin{aligned}
1111\,1111\,1111_2 + 0 &= 0\,1111\,1111\,1111_2,\\
1111\,1111\,1111_2 + 1 &= 1\,0000\,0000\,0000_2 .
\end{aligned}
$$

The inputs differ by $1$ in the lowest bit of the addend, yet all thirteen bits of the sum change. The top output bit therefore depends on every lower input bit, and any correct adder must carry information from the lowest position to the highest. Position by position this takes twelve steps. A carry-lookahead tree folds the path to logarithmic depth but cannot remove the dependence. This is a property of **nonredundant positional notation**. Redundant notations, which allow several spellings of one number, can confine carry propagation during addition to a few neighbouring positions, but the bill still arrives when numbers are compared or converted back to standard form (`literature result`; see [@rem-om-appd-crt-literature]).

The Chinese remainder method changes coordinates instead. Rather than recording units, tens and hundreds, it records the remainders of one number under several coprime moduli. No remainder ranks above another, so none has to wait for another.

## Why These Five Primes {#sec-om-appd-five-primes}

The modulus comes from an exponent. Fix the exponent $12$ and ask which primes $p$ satisfy $(p-1)\mid 12$.

::: {.theorem #thm-om-appd-von-staudt-primes title="Von Staudt Primes for the Exponent 12" lean="PENDING/P2a"}
Let $p$ be a prime. Then

$$
(p-1)\mid 12 \quad\Longleftrightarrow\quad p\in\{2,3,5,7,13\},
$$

and

$$
2\cdot 3\cdot 5\cdot 7\cdot 13 = 2730 = 64\cdot 42+42 .
$$
:::

::: {.proof}
The positive divisors of $12$ are $1,2,3,4,6,12$. Adding $1$ to each gives $2,3,4,5,7,13$, of which only $4$ is not prime. The product is a direct multiplication. The full proof is checked by the Lean kernel.
:::

The identity $2730=64\cdot42+42$ says that the 12-bit form of $2730$ is the 6-bit word $42=101010_2$ written twice, that is, $\mathtt{0xAAA}$.

The condition $(p-1)\mid12$ has a direct arithmetic meaning (`by direct algebraic derivation`). By Fermat's little theorem, each of the five primes satisfies $n^{13}\equiv n\pmod p$ for every integer $n$, so

$$
n^{13}\equiv n \pmod{2730}\qquad(n\in\mathbb Z).
$$

Moreover, $2730$ is the largest modulus with this property. Let $g$ divide every $n^{13}-n$. If a prime $p$ divides $g$, take $n$ to be a primitive root modulo $p$; then $n^{12}\equiv1$, so $(p-1)\mid12$. Also $p^{13}-p$ is not divisible by $p^2$, so $g$ is squarefree. Hence $g\mid2730$.

The same primes appear in the denominator of the Bernoulli number $B_{12}=-691/2730$. The von Staudt–Clausen theorem (`literature result`, not formalized in this book) states that for every positive even integer $2m$,

$$
B_{2m}+\sum_{(p-1)\mid 2m}\frac1p\in\mathbb Z,
\qquad\text{hence}\qquad
\operatorname{den}(B_{2m})=\prod_{(p-1)\mid 2m}p .
$$

For $2m=12$ this can be checked by hand. Over the common denominator, the five reciprocals have numerator $1365+910+546+390+210=3421$, and $3421-691=2730$, so the left-hand expression equals exactly $1$.

## Five Residue Channels and Five Idempotents {#sec-om-appd-idempotent-basis}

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

Since every $p$ divides $M$, the map $\Phi$ does not depend on the chosen representative, and since taking remainders respects addition, subtraction and multiplication, $\Phi$ is a ring homomorphism. The real problem is the reverse direction: given five remainders, how do we recover $n$? The answer is to build five switches $e_p$, where $e_p$ reads $1$ on channel $p$ and $0$ on the other four. Any residue tuple is then produced by $\sum_p r_pe_p$.

The switches come from Bézout's identity. The integer $M/p$ is the product of the other four primes, so it already reads $0$ on those channels, and it is coprime to $p$. By [@thm-ch13-bezout-identity] there are integers $x_p,y_p$ with $(M/p)x_p+p\,y_p=1$. Setting $e_p=(M/p)x_p$ makes it read $1$ on channel $p$. One by one:

| $p$ | $M/p$ | $(M/p)\bmod p$ | $x_p$ | Bézout certificate | $e_p$ |
| :---: | ---: | :---: | :---: | :--- | ---: |
| $2$ | $1365$ | $1$ | $1$ | $1365\cdot1-2\cdot682=1$ | $1365$ |
| $3$ | $910$ | $1$ | $1$ | $910\cdot1-3\cdot303=1$ | $910$ |
| $5$ | $546$ | $1$ | $1$ | $546\cdot1-5\cdot109=1$ | $546$ |
| $7$ | $390$ | $5$ | $3$ | $390\cdot3-7\cdot167=1$ | $1170$ |
| $13$ | $210$ | $2$ | $7$ | $210\cdot7-13\cdot113=1$ | $1470$ |

In the first three rows $M/p$ happens to leave remainder $1$ already. Only the last two need correcting, by the factors $3$ and $7$.

::: {.theorem #thm-om-appd-crt-ring-iso title="The Five-Channel Ring Isomorphism and Its Idempotents Modulo 2730" lean="PENDING/P2b"}
The map $\Phi$ of [@def-om-appd-crt-channels] is a ring isomorphism. Its inverse is

$$
\Phi^{-1}(r_2,r_3,r_5,r_7,r_{13})
\equiv 1365r_2+910r_3+546r_5+1170r_7+1470r_{13}\pmod{2730}.
$$

Writing $(e_2,e_3,e_5,e_7,e_{13})=(1365,910,546,1170,1470)$, we have modulo $2730$

$$
e_p^2\equiv e_p,\qquad
e_pe_q\equiv0\quad(p\ne q),\qquad
\sum_{p\in\mathcal P}e_p=5461\equiv1 .
$$
:::

::: {.proof}
By construction $M/p$ divides $e_p$ and $p$ divides $e_p-1$, so $M$ divides $e_p(e_p-1)$. For $p\ne q$, the product $e_pe_q$ is divisible by $(M/p)(M/q)$, which is a multiple of $M$. The sum $\sum_pe_p$ reads $1$ on every channel and is therefore $1$ modulo $M$. Consequently $\sum_pr_pe_p$ reads exactly $r_p$ on channel $p$, so $\Phi$ is surjective; both sides have $2730$ elements, so it is bijective. The full proof is checked by the Lean kernel.
:::

The method works for any finite family of pairwise coprime moduli. The upstream frozen library already contains the existence statement in this generality:

::: {.theorem #thm-om-appd-crt-finite-window title="Congruences on a Finite Coprime Window Are Simultaneously Realizable" lean="D5/S3/ArithUnits/FiniteWindowResidues.finite_window_residues_realizable"}
Let $W$ be a finite index set. For each $i\in W$ let $m_i$ be a nonzero natural modulus and $t_i$ a target natural number, with the moduli pairwise coprime. Then there is a natural number $n<\prod_{i\in W}m_i$ such that

$$
n\equiv t_i\pmod{m_i}\qquad(i\in W).
$$
:::

Its earliest famous instance is the problem of unknown quantity in the *Sunzi Suanjing*: counted by threes, two remain; by fives, three remain; by sevens, two remain. The three switches modulo $105$ are $70,21,15$, so

$$
2\cdot70+3\cdot21+2\cdot15=233\equiv23\pmod{105}.
$$

Working modulo $2730$ simply replaces three switches by five.

## Three Worked Pairs: Compute Separately, Then Reassemble {#sec-om-appd-crt-worked}

::: {.example #ex-om-appd-crt-three-pairs title="Sums and Products of Three Pairs Modulo 2730 (by Direct Algebraic Derivation)"}
Residue tuples are always written in the order $(2,3,5,7,13)$. Addition and multiplication happen inside each channel; only the last step uses the reconstruction of [@thm-om-appd-crt-ring-iso].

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

The second product can be read off without computing. Since $1365=e_2$ is the switch for channel $2$, multiplying by $1999$ reads only the parity of $1999$, so the product must be $1365$ or $0$.

For all $2730^2=7{,}452{,}900$ ordered pairs, computing first and then taking channels was compared with taking channels first and then computing. Addition, subtraction and multiplication agree without exception (`NUM`). This exhaustive run is an independent check of [@thm-om-appd-crt-ring-iso]; the theorem does not depend on it.

## Where the Saved Cost Goes {#sec-om-appd-crt-cost}

In residue coordinates the widest channel has $4$ bits, so any output bit reads at most $8$ bits of the two inputs. No carry chain spans the whole word. Small carries and reductions still occur inside a channel: carry-free means only that nothing is carried **between channels**.

The cost has moved to three places.

The first is **comparison**. The neighbours $1365$ and $1366$ have residue tuples $(1,0,0,0,0)$ and $(0,1,1,1,1)$, which differ on all five channels. Residue tuples are not ordered by size, so numbers must be reconstructed before they can be compared.

The second is **overflow detection**. The number $1365+1999=3364$ has exactly the same residue tuple as $634$. The five output channels alone cannot tell whether an addition passed $2730$.

The third is **error detection**. Five channels are exactly enough, with nothing to spare. The following frozen theorem makes this precise: with any one channel missing, two numbers can become indistinguishable, and an error in a single channel can land on another valid number.

::: {.theorem #thm-om-appd-crt-no-redundancy title="Blind Channels and Minimum Distance of a Full-Range Residue Code" lean="D5/S3/Arith/Coding/FullCRTBlindCountAndDistance.full_crt_blind_count_distance_and_detection_limit"}
Let $n\ge1$, let $2\le m_0<m_1<\dots<m_{n-1}$ be pairwise coprime natural moduli, and let $M=\prod_{i<n}m_i$. For $0\le x<M$ write $w(x)=(x\bmod m_i)_{i<n}$ for its residue word. Then:

1. among index subsets $A$ with $\prod_{i\in A}m_i<M$, the largest cardinality is exactly $n-1$;
2. the minimum Hamming distance between residue words of distinct $x,y\in\{0,\dots,M-1\}$ is exactly $1$;
3. $w$ is injective on $\{0,\dots,M-1\}$;
4. there exist $0\le x<y<M$ such that $w(x)$ and $w(y)$ differ in exactly one coordinate.
:::

For our five primes, dropping channel $13$ leaves four channels whose product is only $210$, so $0$ and $210$ become indistinguishable. Meanwhile $0$ and $1365$ differ only on channel $2$: flip that one bit and $0$ becomes $1365$ without a trace. To detect errors, one must either restrict the range of numbers used or add another channel.

## Which Numbers Can Be Divided By {#sec-om-appd-crt-units}

Division also proceeds channel by channel, provided the divisor is nonzero on every channel.

::: {.theorem #thm-om-appd-totient-2730 title="The Number of Units Modulo 2730" lean="PENDING/P2c"}
$$
\varphi(2730)=\bigl\lvert(\mathbb Z/2730\mathbb Z)^\times\bigr\rvert=576 .
$$
:::

::: {.proof}
By [@thm-om-appd-crt-ring-iso], an element is invertible exactly when its five residues are all nonzero. Channel $p$ has $p-1$ nonzero residues, so the count is $1\cdot2\cdot4\cdot6\cdot12=576$. The full proof is checked by the Lean kernel.
:::

The product formula used here holds for every squarefree $d$: $\varphi(d)=\prod_{p\mid d}(p-1)$ (frozen declaration [`totient_eq_prod_sub_one_of_squarefree`](lean:D5/S3/PrimeGaps/SieveCoefficients.totient_eq_prod_sub_one_of_squarefree)).

Here is one inverse worked out (`by direct algebraic derivation`). The residue tuple of $1999$ is $(1,1,4,4,10)$, with no zero entry. Inverting each channel gives $(1,1,4,2,4)$, which reassembles to $1365+910+4\cdot546+2\cdot1170+4\cdot1470=12679\equiv1759$. Check: $1999\cdot1759=3516241=1288\cdot2730+1$.

By contrast, $42=2\cdot3\cdot7$ and $65=5\cdot13$ both have zero channels, and those zero channels are complementary, so $42\cdot65\equiv0$. The ring $\mathbb Z/2730\mathbb Z$ is a product of five fields but is not itself a field.

## When It No Longer Fits, Take Another Limb {#sec-om-appd-limb-expansion}

That settles everything below $2730$. Larger numbers return to Euclidean division: with base $B=2730$, keep the remainder as one **limb** and hand the quotient to the next.

::: {.theorem #thm-om-appd-limb-expansion title="Exact Termination and Reconstruction of the Limb Expansion" lean="PENDING/P2d"}
Let $B\ge2$ and $N>0$ be natural numbers. Set $q_0=N$, $\ell_i=q_i\bmod B$, $q_{i+1}=\lfloor q_i/B\rfloor$, and

$$
K=\lfloor\log_BN\rfloor+1 .
$$

Then $q_i>0$ for $i<K$ and $q_K=0$; that is, the expansion terminates after exactly $K$ steps. Moreover $0\le\ell_i<B$, and

$$
\sum_{i=0}^{K-1}\ell_iB^i=N .
$$
:::

::: {.proof}
By induction $q_i=\lfloor N/B^i\rfloor$. This is positive exactly when $B^i\le N$, that is, when $i\le\lfloor\log_BN\rfloor$, which gives the step count. Each step satisfies $q_i=\ell_i+Bq_{i+1}$; substituting back level by level down to $q_K=0$ gives the reconstruction. The full proof is checked by the Lean kernel.
:::

The case $N=0$ is handled separately: by convention it outputs one limb $0$ and stops.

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

::: {.remark #rem-om-appd-limb-coalgebra title="The Limb Coalgebra and the Potential-Infinity Reading (MODEL)"}
Write "output one limb, then stop or continue" as a single map. Take the output set $O=\{0,\dots,2729\}$ and the endofunctor $F_O(X)=O\times(\mathbf1\sqcup X_{42})$ of the Appendix D overview, and define

$$
\gamma(N)=
\begin{cases}
(N\bmod2730,\ \mathrm{inl}(*)), & \lfloor N/2730\rfloor=0,\\
(N\bmod2730,\ \mathrm{inr}(\lfloor N/2730\rfloor)), & \lfloor N/2730\rfloor>0 .
\end{cases}
$$

This is an $F_O$-coalgebra. By [@thm-om-appd-limb-expansion], starting from any given $N$ the second branch is taken only finitely often, and for $N>0$ exactly $\lfloor\log_{2730}N\rfloor+1$ limbs are output. Reading the second branch as passing through throat $42$ to wake the next cell is the model language of this book (`MODEL`).

The result is a **potential-infinity** reading. Each particular number uses finitely many limbs, no bound on their number is fixed in advance, and another limb is always available on demand; at no moment does a table listing all natural numbers exist. This reading has clear limits. The states of $\gamma$ are still drawn from the type of natural numbers, and [@thm-om-appd-limb-expansion] is itself a universal statement about every $N$. It is proved by induction, without first granting a completed infinite set, but it is equally a theorem of ZFC. The limb expansion thus shows how arbitrarily large numbers can be handled in finitely many steps. It neither refutes actual infinity nor eliminates the concept of natural number.
:::

## A Finite Window onto the Adelic Product {#sec-om-appd-adelic-window}

[Chapter 14](ch14-adelic-closure-and-hurwitz-primes.md) measures one rational number with the rulers of all primes at once. Arithmetic modulo $2730$ installs only five of those rulers, each marked with only its first notch.

For a nonzero integer $n$ and $p\in\mathcal P$, channel $p$ reads $0$ exactly when $p\mid n$, that is, when $\lvert n\rvert_p<1$. So $n$ is invertible modulo $2730$ if and only if all five $\lvert n\rvert_p$ equal $1$ (`by direct algebraic derivation`). A few numbers show what this window sees and what it misses:

- $n=42$: channels $2,3,7$ read zero, matching $\lvert42\rvert_2=\tfrac12$, $\lvert42\rvert_3=\tfrac13$ and $\lvert42\rvert_7=\tfrac17$, whose product with the flat absolute value $42$ is $1$.
- $n=2$ and $n=4$: both read zero on channel $2$ only, so the window cannot separate $\lvert2\rvert_2=\tfrac12$ from $\lvert4\rvert_2=\tfrac14$.
- $n=31$: the residue tuple $(1,1,1,3,5)$ has no zero entry and all five norms equal $1$. The factor $\lvert31\rvert_{31}=\tfrac1{31}$ that actually balances $31$ lies outside the window.

::: {.remark #rem-om-appd-adelic-window title="Where the Finite Case Ends and the Adelic Statement Begins"}
Let $\widehat{\mathbb Z}=\prod_p\mathbb Z_{(p)}^\wedge$ be the product, over all primes $p$, of the rings of $p$-adic integers $\mathbb Z_{(p)}^\wedge$. A standard fact (`literature result`) gives $\widehat{\mathbb Z}/2730\widehat{\mathbb Z}\cong\mathbb Z/2730\mathbb Z$, which [@thm-om-appd-crt-ring-iso] then splits into five finite fields. In this sense the five-channel ring is one finite quotient of the ring of finite integral adeles.

Its relation to the product formula [@thm-ch14-adelic-product-formula] goes no further than analogy and local correspondence. The product formula also needs the flat absolute value, all primes, and the full order of divisibility at each prime. Five residues do not contain this information and cannot imply it. Conversely, [@thm-om-appd-crt-ring-iso] uses only Euclidean division and Bézout's identity and does not depend on the product formula.
:::

::: {.remark #rem-om-appd-crt-literature title="Attributions and Evidence Tiers (Literature Results)"}
Simultaneous congruences for pairwise coprime moduli appear in the *Sunzi Suanjing*, Book III, Problem 26. The general solution and the reconstruction coefficients used here are in C. F. Gauss, *Disquisitiones Arithmeticae*, Fleischer, 1801, Article 36, [10.5479/sil.324926.39088000932822](https://doi.org/10.5479/sil.324926.39088000932822). For the theorem on denominators of Bernoulli numbers see K. G. C. von Staudt, "Beweis eines Lehrsatzes, die Bernoullischen Zahlen betreffend", *J. Reine Angew. Math.* **21**, 372–374, 1840, [10.1515/crll.1840.21.372](https://doi.org/10.1515/crll.1840.21.372), and T. Clausen, "Theorem", *Astron. Nachr.* **17**, 351–352, 1840, [10.1002/asna.18400172204](https://doi.org/10.1002/asna.18400172204). For machine arithmetic in residue coordinates see H. L. Garner, "The Residue Number System", *IRE Trans. Electron. Comput.* **EC-8**(2), 140–147, 1959, [10.1109/TEC.1959.5219515](https://doi.org/10.1109/TEC.1959.5219515). For redundant notations with bounded carry propagation see A. Avizienis, "Signed-Digit Number Representations for Fast Parallel Arithmetic", *IRE Trans. Electron. Comput.* **EC-10**(3), 389–400, 1961, [10.1109/TEC.1961.5219227](https://doi.org/10.1109/TEC.1961.5219227).

The distinction between potential and actual infinity goes back to Aristotle, *Physics*, Book III. For the objection to using an infinite magnitude as something completed, see Gauss's letter to H. C. Schumacher of 12 July 1831 (*Briefwechsel zwischen C. F. Gauss und H. C. Schumacher*, ed. C. A. F. Peters, vol. 2, no. 396, 268–271, Altona, 1860). That letter answers an argument about parallels that uses an infinitely large triangle; it is not about set theory. The use of potential infinity in this section is a `MODEL` reading and is not attributed to the arithmetic sources above.
:::

Everything in this section is an integer, and every expansion stops. The next section, [Pell Nested-Interval Streams and Computable Reals](appendix-d-pell-interval-streams.md#sec-om-appd-pell-streams), turns to expansions that do not stop: each step is still finite rational arithmetic, while the output intervals shrink one inside another.
