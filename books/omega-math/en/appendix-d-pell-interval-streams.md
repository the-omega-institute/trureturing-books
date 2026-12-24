# Pell Nested-Interval Streams and Computable Reals {#sec-om-appd-pell-streams}

[Chapter 12](ch12-algebraic-extensions-and-schur-positivity.md#sec-ch12-qsqrt2-chsh) turned $\sqrt2$ into an algebraic rule, $\delta^2=2$, on ordered pairs $(p,q)$. Inversion, spinor closure and the Bell extremum were all settled by that rule, and nobody ever asked what $\delta$ is "equal to". This page answers the other half of the question. If someone insists on rational readings that keep getting sharper, what do we hand over?

The answer is a very small machine. Its memory holds two positive integers. Each step performs two integer additions (first $q'=p+q$, then $p'=q'+q$) and outputs a closed interval with rational endpoints that traps $\sqrt2$. The intervals shrink one inside another, and everything that guarantees this is an integer identity. We first run the machine for eight steps, then prove that it never goes wrong, and finally ask which real numbers machines of this kind can hold and which they cannot.

## Eight Steps by Hand: A Number That Only Flips Between Plus and Minus One {#sec-om-appd-pell-eight-steps}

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

The flipping in the third column is no accident. In `QSqrt2` the norm is $N(p,q)=p^2-2q^2$, so $N(1+\delta)=1-2=-1$. Item 1 of [@thm-ch12-zero-axiom-quadpoly-qsqrt2] says that the norm respects multiplication, so one more factor of $1+\delta$ multiplies the norm by $-1$. Applied to the power formula above, this gives the reading $(-1)^{k+1}$ (the combining step is `ARGUED`).

Nor is the flipping a privilege of $2$. Take natural numbers $D,a,b$, multiply repeatedly by $a+b\sqrt D$, and write $(a+b\sqrt D)^{k+1}=p_k+q_k\sqrt D$; the Pell machine is $D=2,\ a=b=1$. The multiplier has norm $a^2-Db^2$. When this is not positive, call it $-c$, that is, $a^2+c=Db^2$. Each step then multiplies the reading by $-c$, and for $c=1$ only the change of sign is left. The next few theorems are written entirely as equalities and inequalities between natural numbers, with no subtraction and no $\sqrt D$. The strict record of the cited declarations is `strict_omega.axioms: []`.

::: {.theorem #thm-om-appd-pell-norm title="Alternating Norm Identity for Successive Powers of a Quadratic Number" lean="D5/S3/Arith/DiophantineApproximation/QuadraticPowerIntervals.norm_alternates"}
Let natural numbers $D,a,b,c$ satisfy $a^2+c=Db^2$, and let sequences of natural numbers be given by $(p_0,q_0)=(a,b)$ and $(p_{k+1},q_{k+1})=(ap_k+Dbq_k,\;bp_k+aq_k)$. Then for every natural number $n$,

$$
p_{2n}^2+c^{2n+1}\;=\;Dq_{2n}^2,\qquad
Dq_{2n+1}^2+c^{2n+2}\;=\;p_{2n+1}^2.
$$

:::

::: {.proof}
Substitute one step of the recurrence into $p_{k+1}^2$ and $Dq_{k+1}^2$ and expand. Both contain the same cross term, and what remains differs by exactly $c$ times the previous gap between $p_k^2$ and $Dq_k^2$, with the order of the two reversed. Induction from $a^2+c=Db^2$ multiplies the gap by $c$ at each step while the two sides take turns being larger. The full proof is checked by the Lean kernel.
:::

As a single signed formula this reads $p_k^2-Dq_k^2=(-1)^{k+1}c^{k+1}$. For $D=2,\ a=b=c=1$ it is the third column of the table, $p_k^2-2q_k^2=(-1)^{k+1}$ (combining the two cases is `ARGUED`). The initial pair can be freed as well: from any integers $(p_0,q_0)$, the same expansion gives $p_k^2-2q_k^2=(-1)^k(p_0^2-2q_0^2)$ (`ARGUED`).

The case starting from $(1,1)$ already says how close each convergent comes to the target. Dividing by $q_k^2$ gives $(p_k/q_k)^2-2=(-1)^{k+1}/q_k^2$. The square is below $2$ for even $k$ and above $2$ for odd $k$, and in both cases it differs from $2$ by exactly $1/q_k^2$. The real number $\sqrt2$ never enters; only squares of rationals are compared.

## How Two Consecutive Steps Trap an Interval {#sec-om-appd-pell-interval-trap}

The width of an interval is the difference of two consecutive fractions, whose numerator over the common denominator is the cross product $p_{k+1}q_k-p_kq_{k+1}$. Substituting one step of the recurrence gives

$$
(p+2q)q-p(p+q)\;=\;-(p^2-2q^2),
$$

so the cross product is the norm reading with its sign reversed. Starting from $(1,1)$, it too takes only the values $\pm1$.

::: {.theorem #thm-om-appd-pell-cross-determinant title="Alternating Cross Determinant of Two Consecutive Steps" lean="D5/S3/Arith/DiophantineApproximation/QuadraticPowerIntervals.cross_determinant_alternates"}
Let natural numbers $D,a,b,c$ satisfy $a^2+c=Db^2$, with $p_k,q_k$ as in [@thm-om-appd-pell-norm]. Then for every natural number $n$,

$$
\begin{aligned}
p_{2n}q_{2n+1}+b\,c^{2n+1}&=p_{2n+1}q_{2n},\\
p_{2n+2}q_{2n+1}+b\,c^{2n+2}&=p_{2n+1}q_{2n+2}.
\end{aligned}
$$

:::

::: {.proof}
Under $a^2+c=Db^2$, both sequences satisfy the second-order recurrence $X_{k+2}=2aX_{k+1}+cX_k$. Substituted into the cross products, the two terms containing $2a$ cancel, leaving $c$ times the previous cross products with the two sides exchanged. Initially the two cross products differ by $bc$, and induction finishes the argument. The full proof is checked by the Lean kernel.
:::

As a single signed formula this reads $p_{k+1}q_k-p_kq_{k+1}=(-1)^k\,b\,c^{k+1}$ (combining the two cases is `ARGUED`). The Pell machine has $b=c=1$, and the right-hand side is $(-1)^k$.

[Chapter 13](ch13-computable-arithmetic-horizon.md) has already told this story in another form. Applying the recurrence twice gives $p_{k+2}=2p_{k+1}+p_k$ and $q_{k+2}=2q_{k+1}+q_k$, the Euler–Wallis recurrence with every partial quotient equal to $2$. With the initial values $1/1$ and $3/2$, the fraction $p_k/q_k$ is the finite continued fraction $[1;2,\dots,2]$ containing $k$ copies of $2$. For a list of $k+2$ partial quotients, [@thm-ch13-cf-convergent-determinant] gives $(-1)^{k+2}=(-1)^k$, in agreement with the result above (the comparison step is `ARGUED`). One customarily writes $\sqrt2=[1;2,2,2,\dots]$. The theorem of Chapter 13 concerns finite prefixes only, and only finite prefixes are used here; the nested intervals below supply the meaning of the ellipsis.

The classical layer offers an independent cross-check. The Pell numbers starting from $P_0=0,\ P_1=1$ and the companion Pell numbers starting from $Q_0=Q_1=1$ satisfy $P_{n+1}=P_n+Q_n$ and $Q_{n+1}=2P_n+Q_n$ ([`pell_companion_step`](lean:D5/S1/Recurrence/PellCompanionGcd.pell_companion_step)). This is the same machine, under the dictionary $p_k=Q_{k+1}$ and $q_k=P_{k+1}$. The frozen identity $P_{n+2}P_n-P_{n+1}^2=(-1)^{n+1}$ ([`silverPell_determinant`](lean:D5/S1/Words/Mechanical/SilverSlopeAbelianPellArithmetic.silverPell_determinant)), taken at $n=k+1$, reads $q_{k+2}q_k-q_{k+1}^2=(-1)^k$. Substituting $q_{k+2}=p_{k+1}+q_{k+1}$ and $q_{k+1}=p_k+q_k$ on the left gives the same cross determinant (the renaming and the substitution are `ARGUED`).

Besides the cross determinant, we need to know which way the intervals shrink. Write the second-order recurrence as

$$
\frac{p_{k+2}}{q_{k+2}}\;=\;\frac{p_k+2p_{k+1}}{q_k+2q_{k+1}}.
$$

The right-hand side is the weighted average of $p_k/q_k$ and $p_{k+1}/q_{k+1}$ with positive weights $q_k$ and $2q_{k+1}$, so it lies strictly between them. The new interval $I_{k+1}$ keeps the endpoint $p_{k+1}/q_{k+1}$ and replaces the other endpoint by this interior point. It is therefore strictly smaller.

::: {.theorem #thm-om-appd-pell-nesting title="Any Single Stage Decides Whether the Whole Chain of Intervals Is Strictly Nested" lean="D5/S3/Arith/DiophantineApproximation/QuadraticPowerIntervals.strict_nesting_iff"}
Let $D,a,b$ be arbitrary natural numbers, let $p_k,q_k$ be given by the initial values and recurrence of [@thm-om-appd-pell-norm], and write $x_k=p_k/q_k$. Fractions are always compared by cross multiplication: $x_i<x_j$ means $p_iq_j<p_jq_i$. Then for each natural number $n$ the following three conditions are equivalent:

1. $x_{2n}<x_{2n+2}$;
2. $q_{2n}$ and $q_{2n+1}$ are both positive, and

   $$
   x_{2n}<x_{2n+2}<x_{2n+3}<x_{2n+1},\qquad
   p_{2n}^2<Dq_{2n}^2,\qquad
   Dq_{2n+1}^2<p_{2n+1}^2;
   $$

3. $a>0$ and $a^2<Db^2$.
:::

::: {.proof}
From condition 3 to condition 2: now $c=Db^2-a^2$ and all denominators are positive, and $x_{k+2}$ is the weighted average of $x_{k+1}$ and $x_k$ with positive weights $2aq_{k+1}$ and $cq_k$. The left-right order of consecutive steps is settled by [@thm-om-appd-pell-cross-determinant], and the comparison of squares with $D$ by [@thm-om-appd-pell-norm]. Condition 2 contains condition 1. From condition 1 to condition 3: multiplying out two steps of the recurrence, $x_k<x_{k+2}$ forces $a,b>0$ and $p_k^2<Dq_k^2$, whereas $a^2\ge Db^2$ would give $p_k^2\ge Dq_k^2$ at every step by induction, a contradiction. The full proof is checked by the Lean kernel.
:::

Condition 3 does not mention $n$, so if one stage holds, every stage holds. The Pell machine has $D=2,\ a=b=1$, and the condition is $1<2$. Read off the chain of inequalities at stage $n$: $I_{2n}=[x_{2n},x_{2n+1}]$, $I_{2n+1}=[x_{2n+2},x_{2n+1}]$ and $I_{2n+2}=[x_{2n+2},x_{2n+3}]$. Each strictly contains the next, every left endpoint has square below $2$, and every right endpoint has square above $2$. The same conclusion holds for any $D\ge2$ with $a=b=1$. When the condition fails, this strict squeeze fails with it. For example, $D=2,\ a=2,\ b=1$ gives $2,\ 3/2,\ 10/7,\dots$, all on the same side of $\sqrt2$.

What remains is the speed of the contraction. The denominator of the width is $q_kq_{k+1}$, and it is caught between two geometric sequences.

::: {.theorem #thm-om-appd-pell-width-bounds title="Two-Sided Geometric Bounds for Products of Consecutive Denominators, with Equality Cases" lean="D5/S3/Arith/DiophantineApproximation/QuadraticPowerIntervals.sharp_denominator_modulus D5/S3/Arith/DiophantineApproximation/QuadraticPowerIntervals.denominator_product_upper_bound"}
Let natural numbers $D,a,b,c$ satisfy $a^2+c=Db^2$, with $q_k$ as in [@thm-om-appd-pell-norm]. Then for every natural number $k$:

1. **Lower bound**:

   $$
   2ab^2\,(4a^2+c)^k\;\le\;q_kq_{k+1},
   $$

   with equality if and only if $k\le1$ or $a=0$ or $c=0$;
2. **Upper bound**:

   $$
   q_{k+1}q_{k+2}\;\le\;2ab^2\,(4a^2+c)\,(4a^2+2c)^k,
   $$

   with equality if and only if $k\le1$ or $a=0$ or $c=0$.
:::

::: {.proof}
From $q_{k+2}=2aq_{k+1}+cq_k$ and $q_{k+1}\ge2aq_k$ we get $q_{k+2}\ge(4a^2+c)q_k$, so each step multiplies the product by at least $4a^2+c$, and induction from $q_0q_1=2ab^2$ gives the lower bound. Expanding one step further, $q_{k+3}=(4a^2+c)q_{k+1}+c\cdot2aq_k\le(4a^2+2c)q_{k+1}$, and induction from $q_1q_2=2ab^2(4a^2+c)$ gives the upper bound. When $a$ and $c$ are both positive, $q_{k+1}=2aq_k$ holds only at $k=0$, which settles the equality cases. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-om-appd-pell-nesting title="Reading the Exact Width from the Product of Denominators (Argued)"}
Let $a>0$, $a^2<Db^2$ and $c=Db^2-a^2$, and write $I_k=[\min(x_k,x_{k+1}),\,\max(x_k,x_{k+1})]$. Divide [@thm-om-appd-pell-cross-determinant] by $q_kq_{k+1}$ and insert item 1 of [@thm-om-appd-pell-width-bounds] to obtain

$$
\max I_k-\min I_k\;=\;\frac{b\,c^{k+1}}{q_kq_{k+1}}\;\le\;\frac{c}{2ab}\Bigl(\frac{c}{4a^2+c}\Bigr)^k,
$$

with equality exactly at $k=0,1$. The ratio on the right is less than $1$, so the widths tend to zero.

The Pell machine has $D=2,\ a=b=c=1$. Then $q_kq_{k+1}\ge2\cdot5^k$ and $q_{k+1}q_{k+2}\le10\cdot6^k$, so

$$
\max I_k-\min I_k\;=\;\frac{1}{q_kq_{k+1}}\;\le\;\frac{1}{2\cdot5^k}\;<\;2^{-k}\quad(k\ge0),\qquad
\frac{1}{10\cdot6^{k-1}}\;\le\;\frac{1}{q_kq_{k+1}}\quad(k\ge1).
$$

The upper bound is an equality at $k=0,1$ and the lower bound at $k=1,2$, so for bounds written in these two forms the base $5$ cannot be raised and the base $6$ cannot be lowered. The actual contraction factor settles between them: by $q_k=\bigl((1+\sqrt2)^{k+1}-(1-\sqrt2)^{k+1}\bigr)/(2\sqrt2)$, the reciprocal $q_{k+2}/q_k$ of the ratio of consecutive widths tends to $(1+\sqrt2)^2=3+2\sqrt2\approx5.83$.
:::

Each step moves only one endpoint. After two steps both ends have moved inward, so $I_{k+2}$ lies in the open interior of $I_k$.

Within the rationals, these intervals end up trapping nothing at all. Suppose $r=m/n$ ($n\ge1$) belonged to every $I_k$. Then $r^2$ and $2$ would both lie between the squares of the endpoints of $I_k$. Both endpoints are at most $3/2$, so $\lvert r^2-2\rvert\le3/(2\cdot5^k)$, while $m^2\ne2n^2$ forces $\lvert r^2-2\rvert\ge1/n^2$. These are incompatible as soon as $2\cdot5^k>3n^2$ (`ARGUED`). Every fraction is expelled at a depth that can be computed in advance. So $\sqrt2$ is no rational number hiding somewhere; it is the reading delivered by this chain of contractions itself.

## From One Machine to a Class of Machines {#sec-om-appd-stream-class}

Three features of the Pell machine carry over unchanged: at every moment its state can be written down in finitely many bits, a program determines the next step, and the error has a bound written down in advance. Forget the particular recurrence, and what remains is a general interval stream.

::: {.definition #def-om-appd-interval-stream title="Nested Rational Interval Streams with an Explicit Modulus"}
A **nested rational interval stream** is a sequence of closed rational intervals $I_k=[a_k,b_k]$ ($k\in\mathbb{N}$, $a_k,b_k\in\mathbb{Q}$) satisfying

$$
a_k\le a_{k+1}\le b_{k+1}\le b_k,\qquad b_k-a_k\le2^{-k}.
$$

The stream is **computable** if some program, halting on every input, computes $(a_k,b_k)$ from $k$. Equivalently, it is generated by a pointed transition system $(S,s_0,\gamma)$, where $S$ is a set of finitely encoded states and $\gamma$ is a total computable function whose value $\gamma(s)=(I,s')$ outputs an interval together with the next state, and the two conditions above hold along the orbit of $s_0$.

Two streams $I$ and $J$ **meet at every level**, written $I\sim J$, if $I_k\cap J_k\ne\varnothing$ for every $k$.
:::

The two descriptions are indeed equivalent. Given a program that computes from $k$, take $S=\mathbb{N}$, $s_0=0$ and $\gamma(k)=(I_k,k+1)$; conversely, following the orbit for $k$ steps yields the $k$-th interval. Nesting and width are required only along the orbit from $s_0$, not at every state of $S$. The Pell machine takes $S=\mathbb{Z}_{>0}^2$ and $s_0=(1,1)$, with nesting supplied by [@thm-om-appd-pell-nesting] and the width by [@rem-om-appd-pell-nesting], so every condition holds. Started from $(1,100)$ instead, its very first interval $[1/100,\,201/101]$ would be wider than $1$.

Each state can be written out in full, but the number of states must be unbounded. If $S$ had only finitely many elements, the orbit would eventually cycle, and the output intervals with it. A nested sequence that cycles no longer changes, and since its widths tend to zero, from some level on it is a single point $[r,r]$ with $r$ rational. Conversely, any rational $r$ needs just one state that always outputs $[r,r]$. Finite-state machines therefore deliver exactly the rational numbers (`ARGUED`). To trap $\sqrt2$, the two integers in the memory of the Pell machine have no choice but to keep growing.

The bound $2^{-k}$ is chosen only for uniformity. Whenever the widths of a computable sequence of nested rational intervals tend to zero, one can search, for each $m$, for the first $k\ge m$ whose width is at most $2^{-m}$. Comparing widths means comparing rationals, and the search must stop. Resampling along these values of $k$ satisfies the definition (`ARGUED`).

Two different machines may be describing the same number, which is why the relation "meet at every level" is needed. Two closed intervals $[a,b]$ and $[c,d]$ meet exactly when $a\le d$ and $c\le b$, so checking one level takes two rational comparisons. Reflexivity and symmetry are immediate. Transitivity needs an argument: $I_k$ touches $J_k$ and $J_k$ touches $K_k$, but at that single level $I_k$ and $K_k$ may well sit at opposite ends of $J_k$.

::: {.remark #rem-om-appd-stream-equivalence title="Transitivity of Meeting at Every Level, and the Equivalence Relation (Argued)"}
Let $I,J,K$ be three sequences of closed rational intervals such that:

- **the outer two are nested**: $I_{k+1}\subseteq I_k$ and $K_{k+1}\subseteq K_k$;
- **the middle one is arbitrarily narrow at arbitrarily deep levels**: for every rational $\varepsilon>0$ and every $k$ there is some $m\ge k$ for which $J_m$ has width less than $\varepsilon$.

If $I\sim J$ and $J\sim K$, then $I\sim K$; $J$ itself need not be nested. In particular, $\sim$ is an equivalence relation on nested rational interval streams whose widths tend to zero, and the width bound $2^{-k}$ required by [@def-om-appd-interval-stream] is one such case.

The argument runs as follows. Suppose $I_k\cap K_k=\varnothing$ at some level. Two disjoint closed rational intervals lie one to the left of the other, separated by a positive rational gap $\delta$, and any point of one is at distance at least $\delta$ from any point of the other. Choose $m\ge k$ for which $J_m$ has width less than $\delta$. Since $I\sim J$, there is some $x\in I_m\cap J_m$; since $J\sim K$, there is some $y\in J_m\cap K_m$. Nesting of the outer two gives $x\in I_k$ and $y\in K_k$, so $\lvert x-y\rvert\ge\delta$. But $x$ and $y$ both lie in $J_m$, so $\lvert x-y\rvert<\delta$, a contradiction. As for the equivalence relation, reflexivity holds because closed intervals are nonempty, symmetry because intersection ignores order, and transitivity is what was just shown.

Neither hypothesis can be dropped:

- **Without the narrowing in the middle.** Take the constant sequences $I_k=[0,0]$, $J_k=[0,1]$ and $K_k=[1,1]$. All three are nested and $I\sim J\sim K$, but $I\not\sim K$.
- **Without nesting on one side.** Take $I_0=[0,0]$, $J_0=[0,1]$ and $K_0=[1,1]$, and let every later interval be $[0,0]$. Both $I$ and $J$ are nested, all three widths are at most $2^{-k}$, and only $K$ fails to be nested; yet $I\sim J\sim K$ while $I_0\cap K_0=\varnothing$. Exchanging $I$ and $K$ shows that nesting on the other side cannot be dropped either.
:::

With this relation in hand, the "reading of a stream" can be used the way `Omega.FiniteRatio.Equivalent` is used for fractions: compute while carrying the equivalence along, with no need to construct a quotient type.

## Introducing the Two Square Roots of Two {#sec-om-appd-stream-two-roots}

The algebraic $\delta$ satisfies $\delta^2=2$. We can now ask whether squaring the readings of the Pell machine gives $2$, and answer using rationals alone.

::: {.example #ex-om-appd-stream-square title="The Square of the Pell Stream Meets the Constant Stream 2 at Every Level (Argued)"}
Write the Pell intervals as $I_k=[a_k,b_k]$, where $1\le a_k<b_k\le3/2$. Squaring the endpoints gives nested intervals $[a_k^2,b_k^2]$ of width

$$
b_k^2-a_k^2\;=\;(b_k+a_k)(b_k-a_k)\;\le\;\frac{3}{2\cdot5^k}.
$$

Level $0$ is $[1,\,9/4]$, whose width $5/4$ exceeds the $1$ allowed by the definition. Shifting the index by one repairs this. Let $S_k=[a_{k+1}^2,\,b_{k+1}^2]$; its width is at most $\dfrac{3}{10\cdot5^k}\le2^{-k}$, so $S$ is a valid interval stream. By [@thm-om-appd-pell-nesting], the left endpoint of every $I_k$ has square below $2$ and the right endpoint has square above $2$. Hence $2$ belongs to every $S_k$, and $S$ meets the constant stream $[2,2],[2,2],\dots$ at every level. For example, $S_0=[49/25,\,9/4]$ and $S_1=[49/25,\,289/144]$ both contain $2$.
:::

Chapter 12 laid down $\delta^2=2$ as a rule; here a chain of intervals computes the $2$. The index shift also previews the general case. Adding intervals adds their errors, and multiplying intervals scales the errors by the size of the endpoints, so every operation must first unfold its inputs a few levels deeper before it can deliver a valid output. Taking a reciprocal requires, in addition, evidence that some interval of the denominator stream excludes zero.

## What the Model Can and Cannot Hold {#sec-om-appd-stream-boundary}

The boundary can now be drawn. At every step a pointed transition system outputs an interval and moves to its next state. With $O$ taken to be the closed rational intervals, this is precisely a coalgebra for the payload-carrying throat endofunctor $F_O(X)=O\times(\mathbf{1}\sqcup X_{42})$ of the [Appendix D overview](appendix-d.md): the state $s'$ in $\gamma(s)=(I,s')$ enters the throat branch, and the terminating branch is never taken. The program of the Pell machine has fixed length, and at step $k$ it needs only $O(k)$ bits to store $p_k$ and $q_k$, because $q_k<(1+\sqrt2)^{k+1}$.

::: {.remark #rem-om-appd-computable-reals title="Computable Reals, Testing Equality, and Two Excluded Cases (Argued, Literature Results and MODEL)"}
**What fits is exactly the computable reals (argued).** Call a real $x$ computable if a program computes from $j$ a rational $r_j$ with $\lvert x-r_j\rvert\le2^{-j-1}$. Then let $I_k$ be the intersection of $[r_j-2^{-j-1},\,r_j+2^{-j-1}]$ over $j\le k$. It contains $x$ and is therefore nonempty; the intervals are nested, have width at most $2^{-k}$, and can be computed from $k$. Conversely, a computable stream traps a unique point of the classical reals, and $r_j=a_{j+1}$ shows that this point is computable. Two streams meet at every level exactly when they trap the same point. Computable streams modulo $\sim$ thus correspond one-to-one with computable reals. The word "exactly" rests on the widths tending to zero: if only computability and nesting were required, $[\Omega_s,1]$ below would slip in as well. There are only countably many programs, so the overwhelming majority of real numbers in the classical continuum are absent.

**Inequality can be detected; equality in general cannot be decided (argued from a literature result).** If $I\not\sim J$, checking level by level eventually reaches a level where they are disjoint. Equality has no general decision procedure. For an arbitrary machine $M$, let $Z_k=[0,2^{-k}]$ until $M$ halts, and if it halts at exactly step $h$, let $Z_k=[2^{-h},2^{-h}]$ from $k=h$ onward. This is a computable interval stream, and it is equivalent to the constant zero stream if and only if $M$ never halts. A procedure deciding equivalence for all computable interval streams would decide the halting problem, which is undecidable.

**Chaitin's constant $\Omega$ has no such stream (literature result).** $\Omega$ is the halting probability of a fixed universal prefix-free machine. It can be approximated from below: accumulating the weights of programs that have already halted gives a computable, nondecreasing sequence of rationals $\Omega_s\to\Omega$. What is missing is a matching computable sequence of upper bounds converging to $\Omega$. The intervals $[\Omega_s,1]$ are nested, but their widths do not tend to zero. If some computable interval stream trapped $\Omega$, then $\Omega$ would be a computable real, contradicting its algorithmic randomness.

**Specker sequences have no recursive modulus of convergence (literature result).** Specker constructed computable, bounded, monotone sequences of rationals whose classical limits are not computable reals. The sequence $\Omega_s$ above is another instance. In the classical reals, monotonicity and boundedness suffice for a limit to exist, but they supply no program saying how far to go for a given accuracy. What is excluded is the limit, not the sequence, whose every term can be computed. The definition on this page demands a modulus and therefore does not accept a claim that a limit exists on the strength of monotonicity and boundedness alone.

**Status of the reading (MODEL).** Reading a throat coalgebra as "a real number", or one unfolding as "one step of attention", is a constructive interpretation, not a consequence of the arguments above.
:::

The sources are as follows. For computable reals, and for the origin of undecidability results such as that of the halting problem, see A. M. Turing, *On Computable Numbers, with an Application to the Entscheidungsproblem* (1936, *Proc. London Math. Soc.* (2) 42, 230–265, [10.1112/plms/s2-42.1.230](https://doi.org/10.1112/plms/s2-42.1.230)), and the subsequent *A Correction* (1938, same journal 43, 544–546, [10.1112/plms/s2-43.6.544](https://doi.org/10.1112/plms/s2-43.6.544)). For the halting probability $\Omega$ and its randomness, see G. J. Chaitin, *A Theory of Program Size Formally Identical to Information Theory* (1975, *J. ACM* 22(3), 329–340, [10.1145/321892.321894](https://doi.org/10.1145/321892.321894)). For bounded monotone sequences without computable limits, see E. Specker, *Nicht konstruktiv beweisbare Sätze der Analysis* (1949, *J. Symb. Logic* 14(3), 145–158, [10.2307/2267043](https://doi.org/10.2307/2267043)). For a systematic development of real analysis from rational approximations with moduli, see E. Bishop, *Foundations of Constructive Analysis* (McGraw-Hill, 1967).

One task remains unfinished. Addition and multiplication of interval streams, and inversion given evidence of being bounded away from zero, are well understood mathematically; Bishop's book builds the arithmetic of the reals on sequences of rational approximations. What is missing is to write them as programs on interval streams inside `OmegaInit` and `OmegaMath`, and to prove that they respect $\sim$ and satisfy the field laws without any quotient axiom. This book marks that formalization `OPEN` and lists it as item 2 of [@prob-om-appd-open-frontiers] on the overview page; [@ex-om-appd-stream-square] is its smallest hand-worked sample.

In retrospect, the two versions of $\sqrt2$ divide the work. When exact equality, inversion or an extremum is needed, use the ordered pairs of Chapter 12 and finish in one step. When the number must be compared with others, or an instrument needs a reading, start the Pell machine and unfold as many levels as the task requires. What joins them is a single norm equal to $-1$.
