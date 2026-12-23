# Pell Nested-Interval Streams and Computable Reals {#sec-om-appd-pell-streams}

[Chapter 12](ch12-algebraic-extensions-and-schur-positivity.md#sec-ch12-qsqrt2-chsh) turned $\sqrt2$ into an algebraic rule, $\delta^2=2$, on ordered pairs $(p,q)$. Inversion, spinor closure and the Bell extremum were all settled by that rule, and nobody ever asked what $\delta$ is "equal to". This page answers the other half of the question. If someone insists on rational readings that keep getting sharper, what do we hand over?

The answer is a very small machine. Its memory holds two positive integers. Each step performs two integer additions (first $q'=p+q$, then $p'=q'+q$) and outputs a closed interval with rational endpoints that traps $\sqrt2$. The intervals shrink one inside another, and everything that guarantees this is an integer identity. We first run the machine for eight steps, then prove that it never goes wrong, and finally ask which real numbers machines of this kind can hold and which they cannot.

## Eight Steps by Hand: A Number That Only Flips Between Plus and Minus One

Start from $(p_0,q_0)=(1,1)$ and repeat

$$
(p_{k+1},\,q_{k+1})\;=\;(p_k+2q_k,\;p_k+q_k).
$$

In the ordered pairs of Chapter 12 this step is multiplication by $1+\delta$: $(p+q\delta)(1+\delta)=(p+2q)+(p+q)\delta$. The initial pair $(1,1)$ is itself $1+\delta$, so

$$
p_k+q_k\delta\;=\;(1+\delta)^{k+1}.
$$

::: {.example #ex-om-appd-pell-first-eight title="The First Eight Steps of the Pell Machine (Exact Integer Arithmetic by Hand, NUM)"}
The last two columns use consecutive steps to form the closed interval $I_k$ with endpoints $p_k/q_k$ and $p_{k+1}/q_{k+1}$. The interval in the final row also uses the next pair, $(1393,985)$.

| $k$ | $(p_k,q_k)$ | $p_k^2-2q_k^2$ | $I_k$ | Width of $I_k$ |
| ---: | :---: | :---: | :---: | :---: |
| $0$ | $(1,1)$ | $1-2=-1$ | $[1,\,3/2]$ | $1/2$ |
| $1$ | $(3,2)$ | $9-8=+1$ | $[7/5,\,3/2]$ | $1/10$ |
| $2$ | $(7,5)$ | $49-50=-1$ | $[7/5,\,17/12]$ | $1/60$ |
| $3$ | $(17,12)$ | $289-288=+1$ | $[41/29,\,17/12]$ | $1/348$ |
| $4$ | $(41,29)$ | $1681-1682=-1$ | $[41/29,\,99/70]$ | $1/2030$ |
| $5$ | $(99,70)$ | $9801-9800=+1$ | $[239/169,\,99/70]$ | $1/11830$ |
| $6$ | $(239,169)$ | $57121-57122=-1$ | $[239/169,\,577/408]$ | $1/68952$ |
| $7$ | $(577,408)$ | $332929-332928=+1$ | $[1393/985,\,577/408]$ | $1/401880$ |

Three patterns stand out. The third column takes only the values $\pm1$ and flips at every step. Each interval keeps one endpoint of its predecessor and pushes the other inward. The denominator of each width is exactly the product of two consecutive values of $q$; for example, $11830=70\times169$.
:::

The flipping in the third column is no accident. In `QSqrt2` the norm is $N(p,q)=p^2-2q^2$, so $N(1+\delta)=1-2=-1$. Item 1 of [@thm-ch12-zero-axiom-quadpoly-qsqrt2] says that the norm respects multiplication, so one more factor of $1+\delta$ multiplies the norm by $-1$. Applied to the power formula above, this gives the reading $(-1)^{k+1}$ (the combining step is `ARGUED`). Written as an integer recurrence, it is the following theorem.

::: {.theorem #thm-om-appd-pell-norm title="Signed Norm Identity for the Pell Sequence" lean="PENDING/P3a"}
Let integer sequences satisfy $(p_0,q_0)=(1,1)$ and $(p_{k+1},q_{k+1})=(p_k+2q_k,\;p_k+q_k)$. Then for every natural number $k$,

$$
p_k^2-2q_k^2\;=\;(-1)^{k+1}.
$$

:::

::: {.proof}
The base case is $1-2=-1$. The induction step is a single expansion, $(p+2q)^2-2(p+q)^2=-(p^2-2q^2)$, so the reading changes sign exactly once per step. The full proof is checked by the Lean kernel.
:::

This identity already says how close each convergent comes to the target. Dividing by $q_k^2$ gives $(p_k/q_k)^2-2=(-1)^{k+1}/q_k^2$. The square is below $2$ for even $k$ and above $2$ for odd $k$, and in both cases it differs from $2$ by exactly $1/q_k^2$. The real number $\sqrt2$ never enters; only squares of rationals are compared.

## How Two Consecutive Steps Trap an Interval

The width of an interval is the difference of two consecutive fractions, whose numerator over the common denominator is the cross product $p_{k+1}q_k-p_kq_{k+1}$. Substituting one step of the recurrence gives

$$
(p+2q)q-p(p+q)\;=\;-(p^2-2q^2),
$$

so the cross product is the norm reading of the previous theorem with its sign reversed, and it too takes only the values $\pm1$.

::: {.theorem #thm-om-appd-pell-cross-determinant title="Cross Determinant of Consecutive Pell Convergents" lean="PENDING/P3b"}
For the sequences above and every natural number $k$,

$$
p_{k+1}q_k-p_kq_{k+1}\;=\;(-1)^k.
$$

:::

::: {.proof}
Substitute $p_{k+1}=p_k+2q_k$ and $q_{k+1}=p_k+q_k$ on the left to obtain $-(p_k^2-2q_k^2)$, then apply [@thm-om-appd-pell-norm]. The full proof is checked by the Lean kernel.
:::

[Chapter 13](ch13-computable-arithmetic-horizon.md) has already told this story in another form. Applying the recurrence twice gives $p_{k+2}=2p_{k+1}+p_k$ and $q_{k+2}=2q_{k+1}+q_k$, the Euler–Wallis recurrence with every partial quotient equal to $2$. With the initial values $1/1$ and $3/2$, the fraction $p_k/q_k$ is the finite continued fraction $[1;2,\dots,2]$ containing $k$ copies of $2$. For a list of $k+2$ partial quotients, [@thm-ch13-cf-convergent-determinant] gives $(-1)^{k+2}=(-1)^k$, in agreement with the result above (the comparison step is `ARGUED`). One customarily writes $\sqrt2=[1;2,2,2,\dots]$. The theorem of Chapter 13 concerns finite prefixes only, and only finite prefixes are used here; the nested intervals below supply the meaning of the ellipsis.

The classical layer offers an independent cross-check. The Pell numbers starting from $P_0=0,\ P_1=1$ and the companion Pell numbers starting from $Q_0=Q_1=1$ satisfy $P_{n+1}=P_n+Q_n$ and $Q_{n+1}=2P_n+Q_n$ ([`pell_companion_step`](lean:D5/S1/Recurrence/PellCompanionGcd.pell_companion_step)). This is the same machine, under the dictionary $p_k=Q_{k+1}$ and $q_k=P_{k+1}$. The frozen identity $P_{n+2}P_n-P_{n+1}^2=(-1)^{n+1}$ ([`silverPell_determinant`](lean:D5/S1/Words/Mechanical/SilverSlopeAbelianPellArithmetic.silverPell_determinant)), taken at $n=k+1$, reads $q_{k+2}q_k-q_{k+1}^2=(-1)^k$. Substituting $q_{k+2}=p_{k+1}+q_{k+1}$ and $q_{k+1}=p_k+q_k$ on the left gives the same cross determinant (the renaming and the substitution are `ARGUED`).

Besides the width, we need to know which way the intervals shrink. Write the second-order recurrence as

$$
\frac{p_{k+2}}{q_{k+2}}\;=\;\frac{p_k+2p_{k+1}}{q_k+2q_{k+1}}.
$$

The right-hand side is the weighted average of $p_k/q_k$ and $p_{k+1}/q_{k+1}$ with positive weights $q_k$ and $2q_{k+1}$, so it lies strictly between them. The new interval $I_{k+1}$ keeps the endpoint $p_{k+1}/q_{k+1}$ and replaces the other endpoint by this interior point. It is therefore strictly smaller.

::: {.theorem #thm-om-appd-pell-nesting title="Strict Nesting, Exact Width and Squeezed Squares for the Pell Intervals" lean="PENDING/P3c"}
Write $x_k=p_k/q_k$ and $I_k=[\min(x_k,x_{k+1}),\,\max(x_k,x_{k+1})]$. For every natural number $k$:

1. **Strict nesting**: $I_{k+1}\subsetneq I_k$;
2. **Exact width and explicit modulus of convergence**:

   $$
   \max I_k-\min I_k\;=\;\frac{1}{q_kq_{k+1}}\;\le\;\frac{1}{2\cdot4^k}\;<\;2^{-k};
   $$

3. **Squeezed squares**: $(\min I_k)^2<2<(\max I_k)^2$.
:::

::: {.proof}
Item 1 is the weighted average above: $x_{k+2}$ lies strictly between $x_k$ and $x_{k+1}$. The equality in item 2 comes from [@thm-om-appd-pell-cross-determinant]. For the inequality, $p_0=q_0$ and $p_{k+1}-q_{k+1}=q_k>0$ give $p_k\ge q_k$, hence $q_{k+1}=p_k+q_k\ge2q_k$, so $q_k\ge2^k$ and $q_kq_{k+1}\ge2q_k^2\ge2\cdot4^k$. Item 3 follows from [@thm-om-appd-pell-norm], since $x_k^2-2=(-1)^{k+1}/q_k^2$ has opposite signs at consecutive steps. The full proof is checked by the Lean kernel.
:::

The rate of contraction can be pinned down more closely. From $q_{k+1}\ge2q_k$ we get $q_{k+2}=2q_{k+1}+q_k\ge5q_k$, so the ratio $q_k/q_{k+2}$ of each width to the one before it is at most $1/5$. Hence

$$
\max I_k-\min I_k\;\le\;\frac{1}{2\cdot5^k},
$$

with equality at $k=0,1$. Among bounds of the form $1/(2c^k)$, the base $c=5$ is therefore the largest possible (`ARGUED`). Moreover, each step moves only one endpoint. After two steps both ends have moved inward, so $I_{k+2}$ lies in the open interior of $I_k$.

Within the rationals, these intervals end up trapping nothing at all. Suppose $r=m/n$ ($n\ge1$) belonged to every $I_k$. Then $r^2$ and $2$ would both lie between the squares of the endpoints of $I_k$. Both endpoints are at most $3/2$, so $\lvert r^2-2\rvert\le3/(2\cdot5^k)$, while $m^2\ne2n^2$ forces $\lvert r^2-2\rvert\ge1/n^2$. These are incompatible as soon as $2\cdot5^k>3n^2$ (`ARGUED`). Every fraction is expelled at a depth that can be computed in advance. So $\sqrt2$ is no rational number hiding somewhere; it is the reading delivered by this chain of contractions itself.

## From One Machine to a Class of Machines

Three features of the Pell machine carry over unchanged: at every moment its state can be written down in finitely many bits, a program determines the next step, and the error has a bound written down in advance. Forget the particular recurrence, and what remains is a general interval stream.

::: {.definition #def-om-appd-interval-stream title="Nested Rational Interval Streams with an Explicit Modulus"}
A **nested rational interval stream** is a sequence of closed rational intervals $I_k=[a_k,b_k]$ ($k\in\mathbb{N}$, $a_k,b_k\in\mathbb{Q}$) satisfying

$$
a_k\le a_{k+1}\le b_{k+1}\le b_k,\qquad b_k-a_k\le2^{-k}.
$$

The stream is **computable** if some program, halting on every input, computes $(a_k,b_k)$ from $k$. Equivalently, it is generated by a pointed transition system $(S,s_0,\gamma)$, where $S$ is a set of finitely encoded states and $\gamma$ is a total computable function whose value $\gamma(s)=(I,s')$ outputs an interval together with the next state, and the two conditions above hold along the orbit of $s_0$.

Two streams $I$ and $J$ **meet at every level**, written $I\sim J$, if $I_k\cap J_k\ne\varnothing$ for every $k$.
:::

The two descriptions are indeed equivalent. Given a program that computes from $k$, take $S=\mathbb{N}$, $s_0=0$ and $\gamma(k)=(I_k,k+1)$; conversely, following the orbit for $k$ steps yields the $k$-th interval. Nesting and width are required only along the orbit from $s_0$, not at every state of $S$. The Pell machine takes $S=\mathbb{Z}_{>0}^2$ and $s_0=(1,1)$, and [@thm-om-appd-pell-nesting] verifies every condition. Started from $(1,100)$ instead, its very first interval $[1/100,\,201/101]$ would be wider than $1$.

Each state can be written out in full, but the number of states must be unbounded. If $S$ had only finitely many elements, the orbit would eventually cycle, and the output intervals with it. A nested sequence that cycles no longer changes, and since its widths tend to zero, from some level on it is a single point $[r,r]$ with $r$ rational. Conversely, any rational $r$ needs just one state that always outputs $[r,r]$. Finite-state machines therefore deliver exactly the rational numbers (`ARGUED`). To trap $\sqrt2$, the two integers in the memory of the Pell machine have no choice but to keep growing.

The bound $2^{-k}$ is chosen only for uniformity. Whenever the widths of a computable sequence of nested rational intervals tend to zero, one can search, for each $m$, for the first $k\ge m$ whose width is at most $2^{-m}$. Comparing widths means comparing rationals, and the search must stop. Resampling along these values of $k$ satisfies the definition (`ARGUED`).

Two different machines may be describing the same number, which is why the relation "meet at every level" is needed. Two closed intervals $[a,b]$ and $[c,d]$ meet exactly when $a\le d$ and $c\le b$, so checking one level takes two rational comparisons. Reflexivity and symmetry are immediate. Transitivity needs an argument: $I_k$ touches $J_k$ and $J_k$ touches $K_k$, but at that single level $I_k$ and $K_k$ may well sit at opposite ends of $J_k$.

::: {.theorem #thm-om-appd-stream-equivalence title="Meeting at Every Level Is an Equivalence Relation on Interval Streams" lean="PENDING/P3d"}
On nested rational interval streams satisfying $a_k\le a_{k+1}\le b_{k+1}\le b_k$ and $b_k-a_k\le2^{-k}$, the relation

$$
I\sim J\quad:\Longleftrightarrow\quad\forall k\in\mathbb{N},\;\;I_k\cap J_k\ne\varnothing
$$

is an equivalence relation: it is reflexive, symmetric and transitive.
:::

::: {.proof}
Only transitivity needs proof. Let $I\sim J$ and $J\sim K$, and suppose $I_k\cap K_k=\varnothing$ at some level. Two disjoint closed rational intervals are separated by a positive rational gap $\delta$. Choose $m\ge k$ with $2^{-m}<\delta$. At level $m$, the interval $J_m$ contains some $x\in I_m\subseteq I_k$ and some $y\in K_m\subseteq K_k$, so $\lvert x-y\rvert\ge\delta$. But $J_m$ has width at most $2^{-m}<\delta$, a contradiction. The full proof is checked by the Lean kernel.
:::

The proof does not use every hypothesis in full. The middle stream $J$ only needs arbitrarily narrow intervals at arbitrarily deep levels; neither the particular rate $2^{-k}$ nor the nesting of $J$ itself is used. The outer streams $I$ and $K$ only need nesting. Each of the two remaining conditions has an example that fails without it. Without the modulus on $J$, take $I_k=[0,0]$, $J_k=[0,1]$ and $K_k=[1,1]$; then $I\sim J\sim K$ but $I\not\sim K$. Without nesting of $K$, take $I_0=[0,0]$, $J_0=[0,1]$ and $K_0=[1,1]$, and let every later interval be $[0,0]$; $I$ and $J$ are still nested and all three width bounds hold, but $I\sim J\sim K$ while $I_0\cap K_0=\varnothing$.

With this relation in hand, the "reading of a stream" can be used the way `Omega.FiniteRatio.Equivalent` is used for fractions: compute while carrying the equivalence along, with no need to construct a quotient type.

## Introducing the Two Square Roots of Two

The algebraic $\delta$ satisfies $\delta^2=2$. We can now ask whether squaring the readings of the Pell machine gives $2$, and answer using rationals alone.

::: {.example #ex-om-appd-stream-square title="The Square of the Pell Stream Meets the Constant Stream 2 at Every Level (Argued)"}
Write the Pell intervals as $I_k=[a_k,b_k]$, where $1\le a_k<b_k\le3/2$. Squaring the endpoints gives nested intervals $[a_k^2,b_k^2]$ of width

$$
b_k^2-a_k^2\;=\;(b_k+a_k)(b_k-a_k)\;\le\;\frac{3}{2\cdot5^k}.
$$

Level $0$ is $[1,\,9/4]$, whose width $5/4$ exceeds the $1$ allowed by the definition. Shifting the index by one repairs this. Let $S_k=[a_{k+1}^2,\,b_{k+1}^2]$; its width is at most $\dfrac{3}{10\cdot5^k}\le2^{-k}$, so $S$ is a valid interval stream. Item 3 of [@thm-om-appd-pell-nesting] says that $2$ belongs to every $S_k$, so $S$ meets the constant stream $[2,2],[2,2],\dots$ at every level. For example, $S_0=[49/25,\,9/4]$ and $S_1=[49/25,\,289/144]$ both contain $2$.
:::

Chapter 12 laid down $\delta^2=2$ as a rule; here a chain of intervals computes the $2$. The index shift also previews the general case. Adding intervals adds their errors, and multiplying intervals scales the errors by the size of the endpoints, so every operation must first unfold its inputs a few levels deeper before it can deliver a valid output. Taking a reciprocal requires, in addition, evidence that some interval of the denominator stream excludes zero.

## What the Model Can and Cannot Hold

The boundary can now be drawn. At every step a pointed transition system outputs an interval and moves to its next state. With $O$ taken to be the closed rational intervals, this is precisely a coalgebra for the payload-carrying throat endofunctor $F_O(X)=O\times(\mathbf{1}\sqcup X_{42})$ of the [Appendix D overview](appendix-d.md): the state $s'$ in $\gamma(s)=(I,s')$ enters the throat branch, and the terminating branch is never taken. The program of the Pell machine has fixed length, and at step $k$ it needs only $O(k)$ bits to store $p_k$ and $q_k$, because $q_k<(1+\sqrt2)^{k+1}$.

::: {.remark #rem-om-appd-computable-reals title="Computable Reals, Testing Equality, and Two Excluded Cases (Argued, Literature Results and MODEL)"}
**What fits is exactly the computable reals (argued).** Call a real $x$ computable if a program computes from $j$ a rational $r_j$ with $\lvert x-r_j\rvert\le2^{-j-1}$. Then let $I_k$ be the intersection of $[r_j-2^{-j-1},\,r_j+2^{-j-1}]$ over $j\le k$. It contains $x$ and is therefore nonempty; the intervals are nested, have width at most $2^{-k}$, and can be computed from $k$. Conversely, a computable stream traps a unique point of the classical reals, and $r_j=a_{j+1}$ shows that this point is computable. Two streams meet at every level exactly when they trap the same point. Computable streams modulo $\sim$ thus correspond one-to-one with computable reals. The word "exactly" rests on the widths tending to zero: if only computability and nesting were required, $[\Omega_s,1]$ below would slip in as well. There are only countably many programs, so the overwhelming majority of real numbers in the classical continuum are absent.

**Inequality can be detected; equality in general cannot be decided (argued from a literature result).** If $I\not\sim J$, checking level by level eventually reaches a level where they are disjoint. Equality has no general decision procedure. For an arbitrary machine $M$, let $Z_k=[0,2^{-k}]$ until $M$ halts, and if it halts at exactly step $h$, let $Z_k=[2^{-h},2^{-h}]$ from $k=h$ onward. This is a computable interval stream, and it is equivalent to the constant zero stream if and only if $M$ never halts. A procedure deciding equivalence for all computable interval streams would decide the halting problem, which is undecidable.

**Chaitin's constant $\Omega$ has no such stream (literature result).** $\Omega$ is the halting probability of a fixed universal prefix-free machine. It can be approximated from below: accumulating the weights of programs that have already halted gives a computable, nondecreasing sequence of rationals $\Omega_s\to\Omega$. What is missing is a matching computable sequence of upper bounds converging to $\Omega$. The intervals $[\Omega_s,1]$ are nested, but their widths do not tend to zero. If some computable interval stream trapped $\Omega$, then $\Omega$ would be a computable real, contradicting its algorithmic randomness.

**Specker sequences have no recursive modulus of convergence (literature result).** Specker constructed computable, bounded, monotone sequences of rationals whose classical limits are not computable reals. The sequence $\Omega_s$ above is another instance. In the classical reals, monotonicity and boundedness suffice for a limit to exist, but they supply no program saying how far to go for a given accuracy. What is excluded is the limit, not the sequence, whose every term can be computed. The definition on this page demands a modulus and therefore does not accept a claim that a limit exists on the strength of monotonicity and boundedness alone.

**Status of the reading (MODEL).** Reading a throat coalgebra as "a real number", or one unfolding as "one step of attention", is a constructive interpretation, not a consequence of the theorems above.
:::

The sources are as follows. For computable reals, and for the origin of undecidability results such as that of the halting problem, see A. M. Turing, *On Computable Numbers, with an Application to the Entscheidungsproblem* (1936, *Proc. London Math. Soc.* (2) 42, 230–265, [10.1112/plms/s2-42.1.230](https://doi.org/10.1112/plms/s2-42.1.230)), and the subsequent *A Correction* (1938, same journal 43, 544–546, [10.1112/plms/s2-43.6.544](https://doi.org/10.1112/plms/s2-43.6.544)). For the halting probability $\Omega$ and its randomness, see G. J. Chaitin, *A Theory of Program Size Formally Identical to Information Theory* (1975, *J. ACM* 22(3), 329–340, [10.1145/321892.321894](https://doi.org/10.1145/321892.321894)). For bounded monotone sequences without computable limits, see E. Specker, *Nicht konstruktiv beweisbare Sätze der Analysis* (1949, *J. Symb. Logic* 14(3), 145–158, [10.2307/2267043](https://doi.org/10.2307/2267043)). For a systematic development of real analysis from rational approximations with moduli, see E. Bishop, *Foundations of Constructive Analysis* (McGraw-Hill, 1967).

One task remains unfinished. Addition and multiplication of interval streams, and inversion given evidence of being bounded away from zero, are well understood mathematically; Bishop's book builds the arithmetic of the reals on sequences of rational approximations. What is missing is to write them as programs on interval streams inside `OmegaInit` and `OmegaMath`, and to prove that they respect $\sim$ and satisfy the field laws without any quotient axiom. This book marks that formalization `OPEN` and lists it as item 2 of [@prob-om-appd-open-frontiers] on the overview page; [@ex-om-appd-stream-square] is its smallest hand-worked sample.

In retrospect, the two versions of $\sqrt2$ divide the work. When exact equality, inversion or an extremum is needed, use the ordered pairs of Chapter 12 and finish in one step. When the number must be compared with others, or an instrument needs a reading, start the Pell machine and unfold as many levels as the task requires. What joins them is a single norm equal to $-1$.
