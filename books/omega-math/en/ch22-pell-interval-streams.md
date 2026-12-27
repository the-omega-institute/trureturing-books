# Chapter 22 Pell Nested-Interval Streams and Computable Reals {#sec-om-appd-pell-streams}

[Chapter 12](ch12-algebraic-extensions-and-schur-positivity.md#sec-ch12-qsqrt2-chsh) turned $\sqrt2$ into an algebraic rule, $\delta^2=2$, on ordered pairs $(p,q)$. Inversion, spinor closure and the Bell extremum were all settled by that rule, and nobody ever asked what $\delta$ is "equal to". This chapter answers the other half of the question. If someone insists on rational readings that keep getting sharper, what do we hand over?

The answer is a very small machine. Its memory holds two positive integers. Each step performs two integer additions (first $q'=p+q$, then $p'=q'+q$) and outputs a closed interval with rational endpoints that traps $\sqrt2$. The intervals shrink one inside another, and everything that guarantees this is an integer identity. We first run the machine for eight steps, then prove that it never goes wrong. After that we let machines of this kind add, multiply and invert, and finally ask which real numbers they can hold and which they cannot.

## 22.1 Eight Steps by Hand: A Number That Only Flips Between Plus and Minus One {#sec-om-appd-pell-eight-steps}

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

## 22.2 How Two Consecutive Steps Trap an Interval {#sec-om-appd-pell-interval-trap}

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

[Chapter 13](ch13-computable-arithmetic-horizon.md) has already told this story in another form. Applying the recurrence twice gives $p_{k+2}=2p_{k+1}+p_k$ and $q_{k+2}=2q_{k+1}+q_k$, the Euler–Wallis recurrence with every partial quotient equal to $2$. With the initial values $1/1$ and $3/2$, the fraction $p_k/q_k$ is the finite continued fraction $[1;2,\dots,2]$ containing $k$ copies of $2$ (frozen declaration [`one_plus_root_two_powers`](lean:D5/S3/Arith/ContinuedFractions/PellCompanions.one_plus_root_two_powers)). For a list of $k+2$ partial quotients, [@thm-ch13-cf-convergent-determinant] gives $(-1)^{k+2}=(-1)^k$, in agreement with the result above (the comparison step is `ARGUED`). One customarily writes $\sqrt2=[1;2,2,2,\dots]$. The theorem of Chapter 13 concerns finite prefixes only, and only finite prefixes are used here; the nested intervals below supply the meaning of the ellipsis.

The same machine goes by a second pair of names. The Pell numbers starting from $P_0=0,\ P_1=1$ and the companion Pell numbers starting from $Q_0=Q_1=1$ satisfy $P_{n+1}=P_n+Q_n$ and $Q_{n+1}=2P_n+Q_n$, and $P_n$ and $Q_n$ are coprime (frozen declaration [`companion_step`](lean:D5/S3/Arith/ContinuedFractions/PellCompanions.companion_step)). The dictionary $p_k=Q_{k+1}$ and $q_k=P_{k+1}$ is part of [`one_plus_root_two_powers`](lean:D5/S3/Arith/ContinuedFractions/PellCompanions.one_plus_root_two_powers) above. In these names the frozen declaration [`companion_determinants`](lean:D5/S3/Arith/ContinuedFractions/PellCompanions.companion_determinants) reads $Q_{n+1}P_n-Q_nP_{n+1}=(-1)^{n+1}$ and $Q_n^2-2P_n^2=(-1)^n$; at $n=k+1$ these are the same cross determinant $(-1)^k$ and the same norm reading $(-1)^{k+1}$. The denominators alone satisfy an identity of this kind too, $P_{n+2}P_n-P_{n+1}^2=(-1)^{n+1}$, and it remains true when the $2$ in the recurrence is replaced by any natural number (frozen declaration [`recurrence_determinant`](lean:D5/S3/Arith/ContinuedFractions/PellCompanions.recurrence_determinant)).

Besides the cross determinant, we need to know which way the intervals shrink. Write the second-order recurrence as

$$
\frac{p_{k+2}}{q_{k+2}}\;=\;\frac{p_k+2p_{k+1}}{q_k+2q_{k+1}}.
$$

The right-hand side is the weighted average of $p_k/q_k$ and $p_{k+1}/q_{k+1}$ with positive weights $q_k$ and $2q_{k+1}$, so it lies strictly between them. The new interval $I_{k+1}$ keeps the endpoint $p_{k+1}/q_{k+1}$ and replaces the other endpoint by this interior point. It is therefore strictly smaller.

::: {.figure src="ch22-pell-nested-intervals"}
**Consecutive steps trap intervals that sit one inside another.** The four rows are $I_0$ to $I_3$ from [@ex-om-appd-pell-first-eight], with their exact widths on the right. The thick blue segment in each row is the next interval, and slanted lines magnify it to fill the row below. Proportions within each row are true, and the total magnifications are $1,5,30,174$. Cyan fractions have square below $2$ and magenta fractions have square above $2$; the color changes each time $k$ grows by one. The dashed line marks the position of $\sqrt2$, and in every row it crosses the blue segment.
:::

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

Advance $k$ and watch the two ends move inward in turn.

::: {.viz src="omega-word-stream-lab" preset="pell-squeeze" height="520"}
**Each step replaces one end, left and right in turn, with $\sqrt2$ always between them.** The top row is the current interval $I_k$, and the rows below are the next few levels. Cyan ends have square below $2$, magenta ends have square above $2$, and the amber ring marks the end replaced at this step. Here $k=5$ and the interval is $[239/169,\,99/70]$, of width $1/11830$. The view is magnified afresh at every step, so the funnel always looks the same size (`NUM`, [@thm-om-appd-pell-norm], [@thm-om-appd-pell-nesting]).
:::

The [contracting-tunnel card](https://books.trureturing.org/quantum-geometry/viz/closed-4096-math-pillars-reconstruction-sandbox/?preset=throat42-pell-sqrt2-contraction-stream&lang=en) of §38.59 in the companion volume does not rescale. It sets the eight levels from $k=0$ to $7$ on a logarithmic scale, as a tunnel that keeps narrowing.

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

::: {.remark #rem-om-appd-pell-nesting title="Reading the Exact Width from the Product of Denominators"}
Let $a>0$, $a^2<Db^2$ and $c=Db^2-a^2$, and write $I_k=[\min(x_k,x_{k+1}),\,\max(x_k,x_{k+1})]$. Divide [@thm-om-appd-pell-cross-determinant] by $q_kq_{k+1}$ and insert item 1 of [@thm-om-appd-pell-width-bounds] to obtain

$$
\max I_k-\min I_k\;=\;\frac{b\,c^{k+1}}{q_kq_{k+1}}\;\le\;\frac{c}{2ab}\Bigl(\frac{c}{4a^2+c}\Bigr)^k,
$$

with equality exactly at $k=0,1$ (frozen declarations [`nested_with_exact_widths`](lean:D5/S3/Arith/DiophantineApproximation/QuadraticPowerWidths.nested_with_exact_widths) and [`width_upper_bound`](lean:D5/S3/Arith/DiophantineApproximation/QuadraticPowerWidths.width_upper_bound)). The ratio on the right is less than $1$, so the widths tend to zero (`ARGUED`). Inserting item 2 instead gives a lower bound from the next level on,

$$
\frac{c^2}{2ab\,(4a^2+c)}\Bigl(\frac{c}{4a^2+2c}\Bigr)^k\;\le\;\max I_{k+1}-\min I_{k+1},
$$

again with equality exactly at $k=0,1$ (frozen declaration [`width_lower_bound`](lean:D5/S3/Arith/DiophantineApproximation/QuadraticPowerWidths.width_lower_bound)).

The Pell machine has $D=2,\ a=b=c=1$. Then $q_kq_{k+1}\ge2\cdot5^k$ and $q_{k+1}q_{k+2}\le10\cdot6^k$, so

$$
\max I_k-\min I_k\;=\;\frac{1}{q_kq_{k+1}}\;\le\;\frac{1}{2\cdot5^k}\;<\;2^{-k}\quad(k\ge0),\qquad
\frac{1}{10\cdot6^{k-1}}\;\le\;\frac{1}{q_kq_{k+1}}\quad(k\ge1).
$$

The exact widths and the rate $2^{-k}$ are the frozen declaration [`dyadic_with_exact_widths`](lean:D5/S3/Arith/DiophantineApproximation/PellIntervalStream.dyadic_with_exact_widths), and the two bounds with their cases of equality are the frozen declaration [`width_bounds`](lean:D5/S3/Arith/DiophantineApproximation/PellIntervalStream.width_bounds): the upper bound is an equality exactly at $k=0,1$ and the lower bound exactly at $k=1,2$. So for bounds written in these two forms the base $5$ cannot be raised and the base $6$ cannot be lowered. The actual contraction factor settles between them: by $q_k=\bigl((1+\sqrt2)^{k+1}-(1-\sqrt2)^{k+1}\bigr)/(2\sqrt2)$, the reciprocal $q_{k+2}/q_k$ of the ratio of consecutive widths tends to $(1+\sqrt2)^2=3+2\sqrt2\approx5.83$ (`ARGUED`).
:::

Each step moves only one endpoint. After two steps both ends have moved inward, so $I_{k+2}$ lies in the open interior of $I_k$.

Within the rationals, these intervals end up trapping nothing at all. Suppose $r=m/n$ ($n\ge1$) belonged to every $I_k$. Then $r^2$ and $2$ would both lie between the squares of the endpoints of $I_k$. Both endpoints are at most $3/2$, so $\lvert r^2-2\rvert\le3/(2\cdot5^k)$, while $m^2\ne2n^2$ (frozen declaration [`nonsquare_iff_no_fraction`](lean:D5/S3/Arith/EuclideanDivision/ReducedFractions.nonsquare_iff_no_fraction)) forces $\lvert r^2-2\rvert\ge1/n^2$. These are incompatible as soon as $2\cdot5^k>3n^2$, and then $r$ is no longer in $I_k$. The same holds when $n<q_k$, and hence whenever $n\le k$ (frozen declaration [`rational_leaves`](lean:D5/S3/Arith/DiophantineApproximation/PellIntervalStream.rational_leaves)). That fractions with a denominator below $q_k$ stay out of $I_k$ is not special to the Pell machine: for $c=1$ in [@rem-om-appd-pell-nesting], every fraction in $I_k$ has a denominator of at least $q_k$, and the endpoint $p_k/q_k$ attains it (frozen declaration [`least_denominator_in_interval`](lean:D5/S3/Arith/DiophantineApproximation/QuadraticPowerWidths.least_denominator_in_interval)). Every fraction is expelled at a depth that can be computed in advance from its denominator. So $\sqrt2$ is no rational number hiding somewhere; it is the reading delivered by this chain of contractions itself.

The film below starts from $(1,1)$ and ties the alternating sign, the trap and the contraction into one line, then returns to general $D,a,b$.

::: {.film src="squeezing-root-two"}
**Two whole numbers, two additions per step, one endpoint replaced at a time.** The difference $p^2-2q^2$ bounces between $-1$ and $+1$; fractions whose square is below $2$ are cyan, those above are magenta (computed on screen), and the green panel states [@thm-om-appd-pell-norm]. Four intervals are then magnified row by row to the same width, with an amber ring on the endpoint just replaced ([@thm-om-appd-pell-nesting]). The widths $1/2,1/10,1/60,1/348,1/2030$ are drawn as bars to one scale and fall below $1/1000$ at $k=4$ ([@thm-om-appd-pell-width-bounds]). Three number lines at the end compare $1+\sqrt2$, $1+\sqrt3$ and $2+\sqrt2$: the first two alternate around their targets, the last stays on one side.
:::

## 22.3 From One Machine to a Class of Machines {#sec-om-appd-stream-class}

Three features of the Pell machine carry over unchanged: at every moment its state can be written down in finitely many bits, a program determines the next step, and the error has a bound written down in advance. Forget the particular recurrence, and what remains is a general interval stream.

::: {.definition #def-om-appd-interval-stream title="Nested Rational Interval Streams with an Explicit Modulus"}
A **nested rational interval stream** is a sequence of closed rational intervals $I_k=[a_k,b_k]$ ($k\in\mathbb{N}$, $a_k,b_k\in\mathbb{Q}$) satisfying

$$
a_k\le a_{k+1}\le b_{k+1}\le b_k,\qquad b_k-a_k\le2^{-k}.
$$

The stream is **computable** if some program, halting on every input, computes $(a_k,b_k)$ from $k$. Equivalently, it is generated by a pointed transition system $(S,s_0,\gamma)$, where $S$ is a set of finitely encoded states and $\gamma$ is a total computable function whose value $\gamma(s)=(I,s')$ outputs an interval together with the next state, and the two conditions above hold along the orbit of $s_0$.

Two streams $I$ and $J$ **meet at every level**, written $I\sim J$, if $I_k\cap J_k\ne\varnothing$ for every $k$.
:::

The two descriptions are indeed equivalent. Given a program that computes from $k$, take $S=\mathbb{N}$, $s_0=0$ and $\gamma(k)=(I_k,k+1)$; conversely, following the orbit for $k$ steps yields the $k$-th interval. Leaving computability aside, this holds for sequences of any data. Every sequence is read out by such a machine, and a machine never stops if and only if it reads out some infinite sequence, which is then the only one (frozen declaration [`sequences_are_readouts`](lean:D5/S3/Combinatorics/AutomataCircuits/PointedMachineReadouts.sequences_are_readouts)). Nesting and width are required only along the orbit from $s_0$, not at every state of $S$ (apart from computability this is the frozen declaration [`class_depends_on_reached_states`](lean:D5/S3/Analysis/IntervalStreams/PointedIntervalMachines.class_depends_on_reached_states)). The Pell machine takes $S=\mathbb{Z}_{>0}^2$ and $s_0=(1,1)$, with nesting supplied by [@thm-om-appd-pell-nesting] and the width by [@rem-om-appd-pell-nesting], so every condition holds. For the other $D,a,b$ of [@rem-om-appd-pell-nesting] the intervals are still nested, and the bound $2^{-k}$ on the widths needs checking at the first two levels only: it holds at every level if and only if $c\le2ab$ and $c^2\le ab(4a^2+c)$, and for $D\ge2$ the first inequality alone decides (frozen declaration [`dyadic_rate_iff`](lean:D5/S3/Arith/DiophantineApproximation/QuadraticPowerWidths.dyadic_rate_iff)). With $a=b=1$, for instance, $D=3$ qualifies, while for $D=5$ the first interval $[1,3]$ is already too wide. Nor can the initial values be changed at will. Started from $(p,q)$ with $q>0$, the Pell machine reads out a stream that meets all conditions if and only if $\lvert p^2-2q^2\rvert\le q(p+q)$ (frozen declaration [`quadratic_machine_starts`](lean:D5/S3/Analysis/IntervalStreams/PointedIntervalMachines.quadratic_machine_starts)). The start $(1,100)$ fails: the very first interval $[1/100,\,201/101]$ is wider than $1$.

Each state can be written out in full, but the number of states must be unbounded. If $S$ has only $n$ elements, counting the initial state, the frozen declaration [`orbit_and_readout_period`](lean:D5/S3/ObserverMemory/Prediction/ListedOrbitPeriod.orbit_and_readout_period) supplies $\mu\ge0$ and $p\ge1$ with $\mu+p\le n$ such that both the orbit and the output intervals have period $p$ from level $\mu$ on. A nested sequence that cycles no longer changes, because $I_t\supseteq I_{t+1}\supseteq I_{t+p}=I_t$ for $t\ge\mu$. Since its widths tend to zero, from level $n-1$ on at the latest it is a single point $[r,r]$ with $r$ rational. Conversely, any rational $r$ needs just one state that always outputs $[r,r]$. Finite-state machines therefore deliver exactly the rational numbers (frozen declaration [`finite_states_iff_rational`](lean:D5/S3/Analysis/IntervalStreams/FiniteStateStreams.finite_states_iff_rational)). When the widths shrink like $2^{-k}$, this $r$ is also the only rational number that lies in the interval of every level (frozen declaration [`finite_state_limit`](lean:D5/S3/Analysis/IntervalStreams/FiniteStateStreams.finite_state_limit)). To trap $\sqrt2$, the two integers in the memory of the Pell machine have no choice but to keep growing.

The level $n-1$ keeps an exact account of the number of states. Leaving widths aside, a nested sequence of rational intervals can be generated with $n$ states if and only if it is constant from level $n-1$ on (frozen declaration [`generated_iff_settled`](lean:D5/S3/Analysis/IntervalStreams/FiniteStateStreams.generated_iff_settled)). Necessity was just shown. Conversely, take the states $0,1,\dots,n-1$ and let state $j$ output $I_j$ and move to $\min(j+1,n-1)$. Being generated with $n$ states is a statement about machines: a sequence of rational intervals is generated with at most $n$ states if and only if it agrees, with endpoints compared by value, with the readout of a machine that never stops and has at most $n$ states (frozen declaration [`finite_state_sequences_are_machine_readouts`](lean:D5/S3/Analysis/IntervalStreams/PointedIntervalMachines.finite_state_sequences_are_machine_readouts)). For $n\ge2$ the bound $n-1$ cannot be lowered: put $I_k=[0,2^{-k}]$ for $k\le n-2$ and $[0,0]$ from then on. This is a legitimate interval stream generated with $n$ states, it settles only at level $n-1$, and one state fewer is not enough (frozen declaration [`state_count_sharp`](lean:D5/S3/Analysis/IntervalStreams/FiniteStateStreams.state_count_sharp)). Consequently, three properties of a nested sequence of intervals are equivalent: it can be generated with finitely many states, it is eventually constant, and it takes only finitely many distinct intervals (the equivalence of the last two is the frozen declaration [`settles_iff_finitely_many_values`](lean:D5/S3/Analysis/IntervalStreams/FiniteStateStreams.settles_iff_finitely_many_values)). The last implies the second because one of finitely many intervals must occur infinitely often, and every level between two of its occurrences contains it and is contained in it, hence equals it. The argument uses the fact that two intervals containing each other are equal, and the cited declarations likewise compare endpoints by value. If endpoints are written as unreduced fractions and different spellings count as different endpoints, this fails: $[1/2,1/2]$ and $[2/4,2/4]$ contain each other, and alternating them still gives a nested sequence, one with only two spellings that nevertheless changes forever. An $n$-state machine then still ends up cycling, but "constant" weakens to "from level $n-1$ on, the intervals contain one another" (`ARGUED`).

The bound $2^{-k}$ is chosen only for uniformity. Whenever the widths of a computable sequence of nested rational intervals tend to zero, one can search, for each $m$, for a level $f(m)$ whose width is at most $2^{-m}$. Comparing widths means comparing rationals, and the search must stop (`ARGUED`). Taking the level $\max(f(0),\dots,f(m))$ as the new level $m$ then satisfies the definition, and $f$ itself need not be increasing (frozen declaration [`sampling_reaches_dyadic_rate`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.sampling_reaches_dyadic_rate)).

Two different machines may be describing the same number, which is why the relation "meet at every level" is needed. Two closed intervals $[a,b]$ and $[c,d]$ meet exactly when $a\le d$ and $c\le b$, so checking one level takes two rational comparisons. Reflexivity and symmetry are immediate. Transitivity is another matter: $I_k$ touches $J_k$ and $J_k$ touches $K_k$, but at that single level $I_k$ and $K_k$ may well sit at opposite ends of $J_k$.

Repairing this needs neither the width bound $2^{-k}$ nor the full strength of nesting. We first spell out the few notions that are really used.

::: {.definition #def-om-appd-overlap-streams title="Overlap, Kept Bounds and Trapped Gaps for General Interval Streams" lean="D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.Stream D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.Ordered D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.Nested D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.Keeps D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.Traps D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.Overlap"}
Let $X$ be a set with a relation $\le$ that is transitive and under which any two elements are comparable. We do not require $x=y$ when both $x\le y$ and $y\le x$ hold, so two fractions representing the same number may count as two elements. Write $x<y$ when $y\le x$ fails. An **interval stream** $I$ consists of lower endpoints $a_k\in X$ and upper endpoints $b_k\in X$ for $k\in\mathbb N$, with no further requirement.

- $I$ has **ordered endpoints** if $a_k\le b_k$ for every $k$.
- $I$ is **nested** if $a_k\le a_m$ and $b_m\le b_k$ whenever $k\le m$.
- $I$ **keeps its bounds** if for every $k$ and every $x\in X$: when $x<a_k$, then $x<a_m$ for all $m$ from some level on; and when $b_k<x$, then $b_m<x$ for all $m$ from some level on.
- $I$ **traps** $(x,y)$ if $a_m\le x$ and $y\le b_m$ for all $m$ from some level on. If every trapped $(x,y)$ satisfies $y\le x$, we say that $I$ **traps no gap**.
- A stream $I$ with endpoints $a_k,b_k$ and a stream $J$ with endpoints $c_k,d_k$ **meet at every level**, written $I\sim J$, if $a_k\le d_k$ and $c_k\le b_k$ for every $k$.

When endpoints are ordered, the last item is exactly the levelwise intersection of closed intervals in [@def-om-appd-interval-stream].
:::

The cited frozen definitions are written for an arbitrary set with an arbitrary relation; transitivity and comparability enter as hypotheses of the two theorems later in this section that are stated for general $X$. Trapping no gap has no name of its own there, and the theorems spell the condition out with `Traps`. On the strict backend these definitions use only `OmegaInit`, with record `strict_omega.axioms: []`; the official record is `[]` as well.

Keeping bounds is looser than nesting. It lets endpoints retreat a little, asking only that each strict bound eventually hold again for good. A nested stream always keeps its bounds, since they hold from level $k$ on.

::: {.theorem #thm-om-appd-stream-equivalence title="Three Laws of Meeting at Every Level for Rational Interval Streams" lean="D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.rational_overlap_laws"}
Let all endpoints be rational fractions, that is, integer numerators over positive integer denominators, compared by cross multiplication. Then:

1. $I\sim I$ if and only if $I$ has ordered endpoints;
2. if $I\sim J$, then $J\sim I$;
3. let $I$ and $K$ keep their bounds, and let $J$ have no positive lower bound on its widths at arbitrarily deep levels: for every rational $e>0$ and every $k$, it is not the case that the width of $J$ at level $m$ is at least $e$ for all $m\ge k$. If $I\sim J$ and $J\sim K$, then $I\sim K$.
:::

::: {.proof}
The first two items only rearrange the definitions. For item 3, if $I$ and $K$ came apart at some level, the kept bounds would leave a gap between them from then on, and meeting at every level would force $J$, caught in the middle, to span that gap each time. The widths of $J$ would then be at least the length of the gap from some level on, contrary to the hypothesis. The full proof is checked by the Lean kernel.
:::

In item 3, $J$ need not be nested, and no rate of contraction is prescribed. The width bound $2^{-k}$ is just one way to satisfy the hypothesis: given $e>0$, take $m$ large enough that $2^{-m}<e$. Taken together, the three items make $\sim$ an equivalence relation on nested rational interval streams with ordered endpoints whose widths tend to zero, and the streams defined in this chapter are a special case (the combining step is `ARGUED`).

The demand on $J$ must hold at arbitrarily deep levels, and this cannot be waived. Take the constant streams $[0,0]$, $[0,1]$ and $[1,1]$. All three are nested, the first two meet, the last two meet, and yet the first and last do not. Being narrow once at the start is not enough either. Let $I$ be constantly $[0,0]$, let $J$ be $[0,0]$ and then constantly $[0,1]$, and let $K$ be $[0,1]$ and then constantly $[1,1]$. Then $I\sim J\sim K$, but $I$ and $K$ are apart at level $1$ (both examples are `ARGUED`). The demand on the outer two streams cannot simply be omitted either, and counterexamples are everywhere.

::: {.theorem #thm-om-appd-stream-outer-hypothesis title="The Kept Bounds of the Outer Streams Cannot Simply Be Omitted" lean="D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.outer_hypothesis_not_removable"}
Let $\le$ on $X$ be transitive with any two elements comparable, and let $x,y\in X$ satisfy $x<y$. Then there are interval streams $I,J,K$ such that:

1. $I$ has ordered endpoints but does not keep its bounds;
2. $J$ is nested with ordered endpoints and traps no gap;
3. $K$ is nested with ordered endpoints;
4. $I\sim J$ and $J\sim K$, but $I\sim K$ fails.
:::

::: {.proof}
Let $I$ be $[x,x]$ and then constantly $[y,y]$, let $J$ be $[x,y]$ and then constantly $[y,y]$, and let $K$ be constantly $[y,y]$. After one step $J$ has shrunk to a point, whereas $I$ has lost the bound "upper endpoint below $y$" that held at level $0$. The first two streams meet at every level, as do the last two, while $I$ and $K$ are apart at level $0$. The full proof is checked by the Lean kernel.
:::

By symmetry, the hypothesis on $K$ cannot simply be omitted either. Keeping bounds is thus sufficient for the outer streams and cannot be dropped for free; the theorem does not say that it is necessary for each particular triple of streams.

Now back to the stream in the middle. What exactly must it satisfy for transitivity to hold for all outer streams? The answer is not "being narrow" but "trapping no gap", and it needs neither rational numbers nor subtraction.

::: {.theorem #thm-om-appd-stream-middle-criterion title="The Exact Criterion for the Middle Stream, and Stability of the Order" lean="D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.transitive_middle_iff"}
Let $\le$ on $X$ be transitive with any two elements comparable.

1. For any interval stream $J$, the following two conditions are equivalent:
   - $J$ traps no gap;
   - for any two nested streams $I,K$ with ordered endpoints, $I\sim J$ and $J\sim K$ imply $I\sim K$.
2. The following two conditions are equivalent:
   - $\le$ is **stable**: for all $x,y$, $\neg\neg(x\le y)$ implies $x\le y$;
   - for every interval stream $J$, the same equivalence as in item 1 still holds when the outer streams $I,K$ are allowed to be any streams that keep their bounds.
:::

::: {.proof}
If the outer two are nested and come apart at level $k$, then $J$ traps the gap from level $k$ on. Conversely, let $J$ trap $(x,y)$ from some level on, with $x\le y$. Since any two elements are comparable, finitely many earlier endpoints have a common bound, so one can build a nested stream with ordered endpoints that first uses one large interval to meet the early levels of $J$ and then stays at $[x,x]$. Build another in the same way for $y$. Transitivity forces the two to meet at that level, that is, $y\le x$. In item 2, stability is what turns the kept bounds into an inequality by contradiction. In the other direction, transitivity for streams that keep their bounds, applied to streams pieced together from two elements whose comparison cannot be refuted, returns exactly stability. The full proof is checked by the Lean kernel.
:::

Item 1 asks nothing at all of $J$. Stability is automatic in classical logic, and under a constructive reading it holds as soon as comparisons are decidable, as they are for rational numbers; item 2 says that this is precisely the price of relaxing the outer streams. "Trapping no gap" really is weaker than "narrow": the stream $[k,k+1]$ always has width $1$, yet it keeps moving upward and traps no gap (`ARGUED`). Once a rational middle stream itself keeps its bounds, however, the two notions become one.

::: {.theorem #thm-om-appd-stream-shrinking title="For Rational Streams That Keep Their Bounds, Shrinking Is Equivalent to Transitivity" lean="D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.rational_shrinking_iff_transitive"}
Let $J$ be a rational interval stream that keeps its bounds. The following two conditions are equivalent:

1. no positive rational is a lower bound for all widths of $J$: for every rational $e>0$, it is not the case that every width of $J$ is at least $e$;
2. for any two nested rational interval streams $I,K$ with ordered endpoints, $I\sim J$ and $J\sim K$ imply $I\sim K$.

Here $J$ is required neither to be nested nor to have ordered endpoints.
:::

::: {.proof}
By [@thm-om-appd-stream-middle-criterion], condition 2 says that $J$ traps no gap. A stream that keeps its bounds and traps $x<y$ from some level on traps it at every level, so its widths are always at least $y-x$. Conversely, suppose the widths are always at least $e>0$ while $J$ traps no gap. Take as step a unit fraction not exceeding $e/2$. The lower endpoints then climb past every multiple of it in turn, whereas the kept bounds prevent them from rising much above the upper endpoint at level $0$, a contradiction. The full proof is checked by the Lean kernel.
:::

For a nested $J$ with ordered endpoints, condition 1 says classically that the widths tend to zero. Shrinking widths are therefore not a convenience: for such rational streams, they are exactly what lets the relation pass through $J$. Ordered endpoints cannot be dropped here: the stream with lower endpoint constantly $1$ and upper endpoint constantly $0$ keeps its bounds and lets the relation pass through, yet its width is constantly $-1$ (`ARGUED`). Condition 1 is phrased as the absence of a positive lower bound and does not directly hand over a level that is narrow enough. The two phrasings agree classically. But if such a level could be constructed from transitivity for every nested stream with ordered endpoints, Markov's principle would follow: given a sequence of zeros and ones that cannot be all zeros, keep the lower endpoint at $0$, and let the upper endpoint be $1$ until the first $1$ appears and $0$ from then on. This stream is nested with ordered endpoints, and its width cannot be constantly $1$, so condition 1 holds and transitivity follows. Finding a level of width less than $1$ then amounts to finding a $1$ (`ARGUED`). This is also why [@def-om-appd-interval-stream] demands an explicit modulus: it states outright how deep one must go for a given width.

The strict versions of the declarations cited in these four theorems use only `OmegaInit` and `OmegaMath`, with record `strict_omega.axioms: []`; on the official backend, the declarations cited in [@thm-om-appd-stream-equivalence] and [@thm-om-appd-stream-shrinking] record `propext`, and the other two record `[]`. No real numbers appear in the arguments.

With this relation in hand, the "reading of a stream" can be used the way `Omega.FiniteRatio.Equivalent` is used for fractions: compute while carrying the equivalence along, with no need to construct a quotient type.

## 22.4 Introducing the Two Square Roots of Two {#sec-om-appd-stream-two-roots}

The algebraic $\delta$ satisfies $\delta^2=2$. We can now ask whether squaring the readings of the Pell machine gives $2$, and answer using rationals alone.

::: {.example #ex-om-appd-stream-square title="The Square of the Pell Stream Meets the Constant Stream 2 at Every Level"}
Write the Pell intervals as $I_k=[a_k,b_k]$, where $1\le a_k<b_k\le3/2$. Squaring the endpoints gives nested intervals $[a_k^2,b_k^2]$ of width

$$
b_k^2-a_k^2\;=\;(b_k+a_k)(b_k-a_k)\;\le\;\frac{3}{2\cdot5^k}.
$$

Level $0$ is $[1,\,9/4]$, whose width $5/4$ exceeds the $1$ allowed by the definition. Shifting the index by one repairs this. Let $S_k=[a_{k+1}^2,\,b_{k+1}^2]$; its width is at most $\dfrac{3}{10\cdot5^k}\le2^{-k}$, so $S$ is a valid interval stream, while without the shift the squares are not one. By [@thm-om-appd-pell-nesting], the left endpoint of every $I_k$ has square below $2$ and the right endpoint has square above $2$. Hence $2$ belongs to every $S_k$, and $S$ meets the constant stream $[2,2],[2,2],\dots$ at every level (frozen declaration [`square_meets_two`](lean:D5/S3/Arith/DiophantineApproximation/PellIntervalStream.square_meets_two)). For example, $S_0=[49/25,\,9/4]$ and $S_1=[49/25,\,289/144]$ both contain $2$ (`NUM`).
:::

Chapter 12 laid down $\delta^2=2$ as a rule; here a chain of intervals computes the $2$. The index shift also previews the general case. Adding intervals adds their errors, and multiplying intervals scales the errors by the size of the endpoints, so in general an operation must first unfold its inputs a few levels deeper before it can deliver a valid output. Taking a reciprocal requires, in addition, evidence that some interval of the denominator stream excludes zero. How many levels to unfold, and what evidence is enough, is answered for arbitrary streams in the next section.

## 22.5 Addition, Multiplication and Inversion in General {#sec-om-appd-stream-arithmetic}

When the Pell stream is multiplied by itself, left endpoint meets left endpoint and right meets right, because both are positive. A general interval may straddle zero, and negative numbers exchange left and right. So the operations must first be written in a form that makes sense for any endpoints. Three questions then follow. Are they compatible with meeting at every level? Which laws of arithmetic survive? How do errors propagate?

::: {.definition #def-om-appd-stream-operations title="Operations on Interval Streams, Magnitude, Width and Moduli" lean="D5/S3/Analysis/IntervalStreams/Arithmetic.instAdd D5/S3/Analysis/IntervalStreams/Arithmetic.instNeg D5/S3/Analysis/IntervalStreams/Arithmetic.instMul D5/S3/Analysis/IntervalStreams/Arithmetic.const D5/S3/Analysis/IntervalStreams/Arithmetic.width D5/S3/Analysis/IntervalStreams/Arithmetic.magnitude D5/S3/Analysis/IntervalStreams/Arithmetic.Modulus D5/S3/Analysis/IntervalStreams/Inverse.instInv D5/S3/Analysis/IntervalStreams/Inverse.AvoidsZero"}
Let $X$ be a linearly ordered commutative ring: $\le$ is a total order, addition preserves it, products of nonnegative elements are nonnegative, and $0\le1$. Let the streams $I$ and $J$ have intervals $[a_k,b_k]$ and $[c_k,d_k]$ at level $k$, with endpoints in $X$ that need not be in order. The operations are given level by level:

$$
\begin{aligned}
(I+J)_k&=[a_k+c_k,\;b_k+d_k],\\
(-I)_k&=[-b_k,\;-a_k],\\
(I\cdot J)_k&=[\min E_k,\;\max E_k],\qquad E_k=\{a_kc_k,\,a_kd_k,\,b_kc_k,\,b_kd_k\}.
\end{aligned}
$$

When $X$ is an ordered field, put $(I^{-1})_k=[1/b_k,\;1/a_k]$ as well, with the convention that division by zero gives zero. The constant stream whose every level is $[c,c]$ is again written $c$.

- The **width** at level $k$ is $w_k(I)=b_k-a_k$, which is negative when the endpoints are reversed. The **magnitude** is $m_k(I)=\max(\lvert a_k\rvert,\lvert b_k\rvert)$.
- A function $\mu:X\to\mathbb N$ is a **modulus** of $I$ if $\lvert w_k(I)\rvert\le\varepsilon$ for every $\varepsilon>0$ and every $k\ge\mu(\varepsilon)$.
- $I$ **avoids zero at every level** if, at each level, its two endpoints are both positive or both negative.
:::

Meeting at every level, ordered endpoints, nesting and keeping bounds have the meanings given in [@def-om-appd-overlap-streams]; in particular, meeting always refers to the two inequalities. The theorems newly cited in this section and the next, apart from the rational versions listed at the end of this section, the criterion for moduli at the rate $2^{-k}$ and the declarations cited in the discussion of renumbering, are built on Mathlib. Their frozen records list the axioms `propext`, `Classical.choice` and `Quot.sound`, so they are not among the strict-library results of Section 22.3. The definitions cited in [@def-om-appd-stream-operations] live in the same modules and have no strict-backend record either: the rows for the product, the magnitude and the modulus list `propext`, and the others list no axioms.

The first question matters most. Different streams can represent the same number, and the operations must not care which one is used.

::: {.theorem #thm-om-appd-stream-congruence title="Addition, Multiplication and Negation Respect Meeting at Every Level" lean="D5/S3/Analysis/IntervalStreams/Arithmetic.overlap_congruence"}
Let the endpoints of all streams lie in a linearly ordered commutative ring; they need not be in order. Then:

1. $-I\sim-J$ if and only if $I\sim J$;
2. if $I\sim I'$ and $J\sim J'$, then $I+J\sim I'+J'$ and $I\cdot J\sim I'\cdot J'$.
:::

::: {.proof}
When two streams meet at some level, there is always a point lying between both pairs of endpoints, even if endpoints are reversed. Take such a point $x$ for $I,I'$ and a point $y$ for $J,J'$. The product $xy$ lies in both product intervals, so these meet. For sums and negatives, just add the inequalities or change their signs. The full proof is checked by the Lean kernel.
:::

The Pell stream may therefore be replaced by any stream that meets it at every level, and the new square will still meet the old one.

The second question concerns the laws of arithmetic. Some do better than expected: they are equalities of streams, meaning that both endpoints agree at every level. Some hold only in the sense of meeting. And two of them turn around and test the order of the endpoints.

::: {.theorem #thm-om-appd-stream-ring-laws title="Laws of Arithmetic That Hold Without a Quotient" lean="D5/S3/Analysis/IntervalStreams/Arithmetic.ring_laws"}
Let the endpoints of all streams lie in a linearly ordered commutative ring; they need not be in order. Then for all $I,J,K$:

1. $I+J=J+I$, $I\cdot J=J\cdot I$ and $(-I)\cdot J=-(I\cdot J)$;
2. $(I+J)+K=I+(J+K)$ and $(I\cdot J)\cdot K=I\cdot(J\cdot K)$;
3. $0+I=I$ and $0\cdot I=0$;
4. $1\cdot I=I$ if and only if $I$ has ordered endpoints;
5. $I+(-I)\sim0$ if and only if $I$ has ordered endpoints.
:::

::: {.proof}
The laws for addition hold endpoint by endpoint. Multiplication is associative because either way of placing the parentheses yields the least and the greatest of the eight triple products of endpoints. Multiplying by $1$ sorts the two endpoints, so it leaves exactly the streams with ordered endpoints unchanged. Level $k$ of $I+(-I)$ is $[a_k-b_k,\;b_k-a_k]$, which contains zero precisely when $a_k\le b_k$. The full proof is checked by the Lean kernel.
:::

Item 5 cannot be sharpened to an equality. Take level $0$ of the Pell stream, $[1,3/2]$, and subtract it from itself: the result is $[-1/2,1/2]$. Interval arithmetic does not remember that both terms came from the same place. For the same reason only half of distributivity survives. The frozen theorem [`distributivity`](lean:D5/S3/Analysis/IntervalStreams/Arithmetic.distributivity) says that each level of $I\cdot(J+K)$ lies inside the same level of $I\cdot J+I\cdot K$, so the two meet at every level. Equality holds for all $J,K$ with ordered endpoints if and only if every level of $I$ is a single point. With $[1,3/2]$ again, $J=1$ and $K=-1$, the left side is $[0,0]$ while the right side is $[-1/2,1/2]$.

Nor is the product interval inflated for nothing. Over an ordered field, [`product_range`](lean:D5/S3/Analysis/IntervalStreams/Arithmetic.product_range) shows that the product interval at level $k$ consists exactly of the products of a point between $a_k$ and $b_k$ with a point between $c_k$ and $d_k$. Neither completeness nor ordered endpoints are needed. Over the integers this fails: $[2,2]\cdot[0,1]=[0,2]$ contains $1$, whereas products of integer points give only $0$ and $2$ (`ARGUED`).

Does an operation return a well-behaved stream? [`structure_preserved`](lean:D5/S3/Analysis/IntervalStreams/Arithmetic.structure_preserved) answers item by item. Negation preserves and reflects ordered endpoints, nesting and kept bounds, and addition preserves all three. A product always has ordered endpoints, and it is nested when both factors are nested with ordered endpoints. For a nested stream with ordered endpoints, the magnitudes never increase from one level to the next. Over an ordered field, [`product_keeps_bounds`](lean:D5/S3/Analysis/IntervalStreams/Arithmetic.product_keeps_bounds) adds that the product of two streams with ordered endpoints that keep their bounds also keeps its bounds. For multiplication the condition on the order cannot be dropped. By [`order_not_removable`](lean:D5/S3/Analysis/IntervalStreams/Arithmetic.order_not_removable), for any $x<y$ there is a stream that starts with the reversed interval $[y,x]$, is nested and keeps its bounds, yet after multiplication by $1$ is neither nested nor keeps its bounds. For example, the stream that is $[1,0]$ and then constantly $[2,-1]$ becomes, after multiplication by $1$, first $[0,1]$ and then $[-1,2]$: it swells instead of shrinking (`ARGUED`).

The third question is about errors, and here there is an exact formula. Abbreviate $\lvert w_k(I)\rvert$ to $u$ and $\lvert w_k(J)\rvert$ to $v$. For any two streams over a linearly ordered commutative ring, [`magnitude_width_mul`](lean:D5/S3/Analysis/IntervalStreams/Arithmetic.magnitude_width_mul) gives

$$
\begin{aligned}
m_k(I\cdot J)&=m_k(I)\,m_k(J),\\
w_k(I\cdot J)&=\max\bigl(m_k(I)\,v,\;\;m_k(J)\,u,\;\;m_k(I)\,v+m_k(J)\,u-uv\bigr).
\end{aligned}
$$

Use it to recompute [@ex-om-appd-stream-square]. Both factors are the Pell interval, with magnitude $b_k$ and width $b_k-a_k$. Since $a_k>0$, the third of the three terms is the largest, and it equals $2b_k(b_k-a_k)-(b_k-a_k)^2=(b_k+a_k)(b_k-a_k)$, the same as squaring the endpoints (the substitution is `ARGUED`). The width in the formula never exceeds $m_k(I)\,v+m_k(J)\,u$. Allot half of the permitted error to each term, and a modulus appears.

::: {.theorem #thm-om-appd-stream-moduli title="Explicit Moduli for Sums and Products" lean="D5/S3/Analysis/IntervalStreams/Arithmetic.explicit_moduli"}
Let the endpoints of $I$ and $J$ lie in an ordered field, and let $\mu$ and $\nu$ be moduli of $I$ and $J$ respectively. Then:

1. $\varepsilon\mapsto\max\bigl(\mu(\varepsilon/2),\,\nu(\varepsilon/2)\bigr)$ is a modulus of $I+J$;
2. if $A$ and $B$ satisfy $m_k(I)\le A$ and $m_k(J)\le B$ for every $k$, then

   $$
   \varepsilon\mapsto\max\Bigl(\mu\Bigl(\frac{\varepsilon}{2B}\Bigr),\;\nu\Bigl(\frac{\varepsilon}{2A}\Bigr)\Bigr)
   $$

   is a modulus of $I\cdot J$, where division by zero is taken to give zero.
:::

::: {.proof}
The width of a sum is the sum of the widths, and each takes half of the error. The width of a product is at most $m_k(I)\,v+m_k(J)\,u$. After the magnitudes are replaced by $A$ and $B$, each term again takes half, and when one of the bounds is zero, the corresponding term is already zero. The full proof is checked by the Lean kernel.
:::

For nested streams with ordered endpoints the magnitudes never increase, so the magnitudes at level $0$ serve as $A$ and $B$. A modulus is ready-made as well: $\mu$ is a modulus of every rational stream whose widths have absolute value at most $2^{-k}$ if and only if $2^{-\mu(\varepsilon)}\le\varepsilon$ for every $\varepsilon>0$, and when $\varepsilon$ is written as a fraction with denominator $n$, $\mu(\varepsilon)=n-1$ will do (frozen declaration [`dyadic_rate_moduli`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.dyadic_rate_moduli)).

Returning the result of an operation to the rate $2^{-k}$ required by [@def-om-appd-interval-stream] also takes a renumbering. For interval streams $I,J$ in the sense of that definition, the number of extra levels each operation needs is known exactly.

- Level $k$ of a **sum** is taken from level $k+1$ of the two inputs; constant streams and negatives need no shift. Neither summand can do without its shift: when $[0,2^{-k}]$ is added to itself and one summand is read at level $k$ or earlier, the sum is wider than $2^{-k}$, however deep the other summand is read (frozen declaration [`sum_level_shift`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.sum_level_shift)).
- For a **product**, the shift of one factor depends on the size of the other. If the magnitudes of $I$ are at most $2^s$ and those of $J$ at most $2^t$, with natural numbers $s,t$, then level $k$ of the product is level $k+t+1$ of $I$ times level $k+s+1$ of $J$. The magnitudes need checking only at level $t+1$ of $I$ and level $s+1$ of $J$, and suitable $s,t$ can always be read off level $0$ of the two streams (frozen declaration [`product_level_shift`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.product_level_shift)). These two levels cannot be lowered either. For every pair $s,t$ the streams $[2^s-2^{-k},\,2^s]$ and $[2^t-2^{-k},\,2^t]$ satisfy these bounds on the magnitudes, and apart from the case $k=s=t=0$, reading the first at level $k+t$ or earlier, or the second at level $k+s$ or earlier, makes the product wider than $2^{-k}$, however deep the other factor is read (frozen declaration [`product_shift_sharp`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.product_shift_sharp)).

Renumbering does not interfere with exchanging streams: two nested streams that meet at every level still do so when each is sampled at any levels of its own (frozen declaration [`overlap_after_sampling`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.overlap_after_sampling)). The magnitudes of the Pell stream are at most $3/2$, so $s=t=1$ is allowed and this general rule calls for a shift by two. The stream itself shrinks faster than $2^{-k}$, which is why the previous section got by with a shift by one.

Inversion remains. Taking reciprocals exchanges the endpoints, and an interval that contains zero, unless it is $[0,0]$, always has a reversed inverse: the inverse of $[-1,1]$ is $[1,-1]$, and that of $[0,2]$ is $[1/2,0]$. Avoiding zero at every level rules out exactly such cases.

::: {.theorem #thm-om-appd-stream-inverse title="Away from Zero, Inversion Preserves and Reflects the Structure of Streams" lean="D5/S3/Analysis/IntervalStreams/Inverse.inverse_laws"}
Let the endpoints of all streams lie in an ordered field. Then:

1. let $I$ have ordered endpoints; $I^{-1}$ has ordered endpoints if and only if, at each level, the two endpoints of $I$ are both positive, both negative or both zero;
2. for any $I$, $I\cdot I^{-1}\sim1$ if and only if no level of $I$ is $[0,0]$;
3. if $I$ and $J$ avoid zero at every level, then $I^{-1}\sim J^{-1}$ if and only if $I\sim J$;
4. if $I$ avoids zero at every level, then $I^{-1}$ has ordered endpoints, is nested or keeps its bounds if and only if $I$ has ordered endpoints, is nested or keeps its bounds, respectively.
:::

::: {.proof}
Among numbers of one sign, taking reciprocals exactly reverses the order, and the endpoints are exchanged along with it, so each property is preserved. Inverting once more returns the original stream, which gives the converse. As for item 2, as soon as one endpoint is nonzero, its product with its own reciprocal is $1$, and this is one of the four endpoint products. The full proof is checked by the Lean kernel.
:::

Item 2 is a little surprising. Multiplying $[-1,1]$ by its reversed "inverse" gives $[-1,1]$, which contains $1$ all the same. Hitting $1$ in the product is thus no proof that the inversion made sense; avoiding zero is the evidence that counts. How strong this evidence is also sets the price. By [`inverse_modulus`](lean:D5/S3/Analysis/IntervalStreams/Inverse.inverse_modulus), if $\mu$ is a modulus of $I$, $\delta>0$, and from level $N$ on both endpoints have absolute value at least $\delta$, then $\varepsilon\mapsto\max\bigl(N,\,\mu(\delta^2\varepsilon)\bigr)$ is a modulus of $I^{-1}$. The closer to zero, the more levels must be unfolded. For nested rational interval streams in the sense of [@def-om-appd-interval-stream] this price, too, is an exact number. If level $N$ lies entirely on one side of zero, at distance at least $2^{-t}$ from it, take the inverse of level $\max(N,k+2t)$ of $I$ as level $k$: the resulting stream avoids zero at every level and has the required rate. If level $N$ is only known to avoid zero, a suitable $t$ can be computed from its two endpoints (frozen declaration [`inverse_level_shift`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.inverse_level_shift)). The $2t$ cannot be saved: the stream $[2^{-t},\,2^{-t}+2^{-k}]$ has distance $2^{-t}$ from zero at every level, and for $k+t\ge2$ the inverse of each of its levels before $k+2t$ is wider than $2^{-k}$ (frozen declaration [`inverse_shift_sharp`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.inverse_shift_sharp)).

The Pell stream is the easiest case. Its endpoints are at least $1$, so with $N=0$ and $\delta=1$ the modulus stays as it was, and no shift is needed. The inverse at level $0$ is $[2/3,1]$, of width $1/3$, and its product with $[1,3/2]$ is $[2/3,3/2]$, which contains $1$ (`ARGUED`).

The results above are stated for general ordered rings and fields. The streams this book computes with have rational endpoints, and for them the same results have separate proofs in the strict library. No real numbers appear. A fraction is kept as the numerator and denominator it was written with, fractions of equal value are not identified by a quotient, and two streams count as equal when their endpoints at every level are fractions of equal value. Sums, negatives, products and inverses follow the formulas of [@def-om-appd-stream-operations] level by level on fractions, as [`add`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.add), [`neg`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.neg), [`mul`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.mul) and [`inv`](lean:D5/S3/Analysis/IntervalStreams/RationalInverse.inv); width, magnitude, modulus and avoiding zero are [`width`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.width), [`magnitude`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.magnitude), [`Modulus`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.Modulus) and [`AvoidsZero`](lean:D5/S3/Analysis/IntervalStreams/RationalInverse.AvoidsZero). For compatibility with meeting at every level, the laws and distributivity, see [`overlap_congruence`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.overlap_congruence), [`ring_laws`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.ring_laws) and [`distributivity`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.distributivity); for the range, magnitude and width of a product, [`product_range`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.product_range) and [`magnitude_width_mul`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.magnitude_width_mul); for preserved structure, kept bounds of products and the order condition that cannot be dropped, [`structure_preserved`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.structure_preserved), [`product_keeps_bounds`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.product_keeps_bounds) and [`order_not_removable`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.order_not_removable); for the moduli of sums and products, [`explicit_moduli`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.explicit_moduli); for the clauses on inversion and the modulus of an inverse, [`inverse_laws`](lean:D5/S3/Analysis/IntervalStreams/RationalInverse.inverse_laws) and [`inverse_modulus`](lean:D5/S3/Analysis/IntervalStreams/RationalInverse.inverse_modulus). A modulus is here a function of the fraction as written, and it need not take the same value on two fractions of equal value. The strict versions of these eight definitions and eleven theorems use only `OmegaInit` and `OmegaMath`, with record `strict_omega.axioms: []`; on the official backend, the theorems record `propext` and the definitions `[]`. The proofs are written in the OmegaMath library, and the theorems cited here apply them one by one. The same holds for the criterion for moduli at the rate $2^{-k}$ and for the declarations cited above on renumbering.

## 22.6 What the Model Can and Cannot Hold {#sec-om-appd-stream-boundary}

With the operations in place, the boundary can now be drawn. At every step a pointed transition system outputs an interval and moves to its next state. With $O$ taken to be the closed rational intervals, this is precisely a coalgebra for the payload-carrying throat endofunctor $F_O(X)=O\times(\mathbf{1}\sqcup X_{42})$ of [Chapter 19](ch19-closed-4096-and-throat42-coinduction.md): the state $s'$ in $\gamma(s)=(I,s')$ enters the throat branch, and the terminating branch is never taken. The program of the Pell machine has fixed length, and at step $k$ it needs only $O(k)$ bits to store $p_k$ and $q_k$, because $q_k<(1+\sqrt2)^{k+1}$.

So far no theorem has needed the real numbers in its statement. If we are willing to use the classical reals in an outer layer, meeting at every level has a direct reading: the streams have all trapped the same number.

::: {.theorem #thm-om-appd-stream-common-real title="Meeting at Every Level and Common Real Numbers" lean="D5/S3/Analysis/IntervalStreams/CommonReal.overlap_iff_common_real D5/S3/Analysis/IntervalStreams/CommonReal.shrinking_tfae"}
1. Let $(I_i)_{i\in T}$ be any family of rational interval streams that keep their bounds, with an index set $T$ of any size. Then $I_i\sim I_j$ for all $i,j\in T$ (including $i=j$) if and only if some real number belongs to every interval of every $I_i$.
2. Let $J$ be a rational interval stream that keeps its bounds and has ordered endpoints. The following three conditions are equivalent:
   - for every rational $\varepsilon>0$, $J$ has some level of width less than $\varepsilon$;
   - exactly one real number belongs to every interval of $J$;
   - for any two nested rational interval streams $I,K$ with ordered endpoints, $I\sim J$ and $J\sim K$ imply $I\sim K$.
:::

::: {.proof}
Item 1: pairwise meeting together with the kept bounds puts every lower endpoint below or at every upper endpoint, and the supremum of all lower endpoints is a common real number; the converse just compares endpoints. Item 2: when widths become arbitrarily small, $J$ traps no gap, and transitivity follows. Under transitivity, two different common reals would have a trapped rational gap between them, so the common real is unique. If the widths were always at least some $\varepsilon>0$, the supremum of the lower endpoints and that supremum plus $\varepsilon$ would be two common reals. The full proof is checked by the Lean kernel.
:::

This theorem uses the classical reals. It belongs to the outer layer resting on the three standard axioms and is counted separately from the strict-library results of Section 22.3. It says two things: a rational stream that keeps its bounds, has ordered endpoints and has arbitrarily small widths specifies exactly one real number, and two such streams meet at every level exactly when they specify the same one.

Do the operations of the previous section compute the sums, products and reciprocals of these real numbers? They do, and conversely every real number has such a stream.

::: {.theorem #thm-om-appd-stream-regular-reals title="Regular Rational Streams and the Arithmetic of the Reals" lean="D5/S3/Analysis/IntervalStreams/RealArithmetic.regular_streams_are_reals"}
Call a rational interval stream $I$ **regular** if it keeps its bounds, has ordered endpoints and, for every rational $\varepsilon>0$, has some level of width less than $\varepsilon$. Say that a real number $x$ is in $I$ if $x$ belongs to every interval of $I$. Then:

1. every real number is in some regular stream, and this stream can be chosen nested with width exactly $2^{-k}$ at level $k$;
2. exactly one real number is in each regular stream;
3. let $I$ be regular and let the real number $x$ be in $I$. Then:
   - $-I$ is regular and $-x$ is in $-I$;
   - $x\ne0$ if and only if, from some level on, the two endpoints of $I$ at each level are both positive or both negative;
   - if $I$ avoids zero at every level, then $I^{-1}$ is regular and $x^{-1}$ is in $I^{-1}$;
4. let $I$ and $J$ be regular, and let the real numbers $x$ and $y$ be in $I$ and $J$ respectively. Then:
   - $I\sim J$ if and only if $x=y$;
   - $I+J$ is regular and $x+y$ is in $I+J$;
   - $I\cdot J$ is regular and $xy$ is in $I\cdot J$.
:::

::: {.proof}
For item 1 take the intervals $[\lfloor2^kx\rfloor/2^k,\;(\lfloor2^kx\rfloor+1)/2^k]$, which lie one inside another. Item 2 and the criterion for $I\sim J$ come from [@thm-om-appd-stream-common-real]. For the operations, pass to the limits of the endpoints: the only real number in the resulting stream is the corresponding sum, product, negative or reciprocal. By the previous section the resulting stream keeps its bounds and has ordered endpoints; since the real number in it exists and is unique, the stream is regular. If $x\ne0$, some interval has width less than $\lvert x\rvert$ and already lies on one side of zero, and the kept bounds hold all sufficiently late levels on that side. The full proof is checked by the Lean kernel.
:::

Taken together, regular rational streams modulo $\sim$ correspond one to one to the real numbers. Addition, subtraction and multiplication of streams compute those of the reals, and to divide by a nonzero number one first makes the divisor avoid zero at every level and then inverts it (combining these statements is `ARGUED`). On the side of the streams no quotient set ever has to be built; the real numbers they are compared with are the classical reals of the outer layer. The square of the Pell stream can now be read again. Let $r$ be the real number in the Pell stream. Then $r\cdot r$ is in the squared stream, and the squared stream meets the constant stream $2$ at every level, so $r^2=2$; since $r\ge1$, this $r$ is $\sqrt2$ (`ARGUED`). Inversion requires that zero be avoided from level $0$ on. When $x\ne0$, dropping finitely many initial levels achieves this (`ARGUED`), but the theorem supplies no program for finding how many to drop. It says nothing about computability either.

The operations remain exact even when the widths do not tend to zero. By [`lies_in_operations`](lean:D5/S3/Analysis/IntervalStreams/RealArithmetic.lies_in_operations), for two rational streams with ordered endpoints that keep their bounds, the real numbers in the product (or sum) are exactly the products (or sums) of a real number in one and a real number in the other. The same correspondence holds for negatives of arbitrary rational streams, and for reciprocals of arbitrary rational streams that avoid zero at every level.

::: {.remark #rem-om-appd-computable-reals title="Computable Reals, Testing Equality, and Two Excluded Cases (Argued, Literature Results and MODEL)"}
**What fits is exactly the computable reals (argued).** Call a real $x$ computable if a program computes from $j$ a rational $r_j$ with $\lvert x-r_j\rvert\le2^{-j-1}$. Then let $I_k$ be the intersection of $[r_j-2^{-j-1},\,r_j+2^{-j-1}]$ over $j\le k$. It contains $x$ and is therefore nonempty; the intervals are nested, have width at most $2^{-k}$, and can be computed from $k$. Conversely, by item 2 of [@thm-om-appd-stream-common-real], a computable stream traps a unique point of the classical reals, and $r_j=a_{j+1}$ shows that this point is computable. By item 1 of the same theorem, two streams meet at every level exactly when they trap the same point. Computable streams modulo $\sim$ thus correspond one-to-one with computable reals. The word "exactly" rests on the widths tending to zero: if only computability and nesting were required, $[\Omega_s,1]$ below would slip in as well. There are only countably many programs, so the overwhelming majority of real numbers in the classical continuum are absent.

**Inequality can be detected; equality in general cannot be decided (argued from a literature result).** If $I\not\sim J$, checking level by level eventually reaches a level where they are disjoint. Equality has no general decision procedure. For an arbitrary machine $M$, let $Z_k=[0,2^{-k}]$ until $M$ halts, and if it halts at exactly step $h$, let $Z_k=[2^{-h},2^{-h}]$ from $k=h$ onward. This is a computable interval stream, and it is equivalent to the constant zero stream if and only if $M$ never halts. A procedure deciding equivalence for all computable interval streams would decide the halting problem, which is undecidable.

**Chaitin's constant $\Omega$ has no such stream (literature result).** $\Omega$ is the halting probability of a fixed universal prefix-free machine. It can be approximated from below: accumulating the weights of programs that have already halted gives a computable, nondecreasing sequence of rationals $\Omega_s\to\Omega$. What is missing is a matching computable sequence of upper bounds converging to $\Omega$. The intervals $[\Omega_s,1]$ are nested, but their widths do not tend to zero. If some computable interval stream trapped $\Omega$, then $\Omega$ would be a computable real, contradicting its algorithmic randomness.

**Specker sequences have no recursive modulus of convergence (literature result).** Specker constructed computable, bounded, monotone sequences of rationals whose classical limits are not computable reals. The sequence $\Omega_s$ above is another instance. In the classical reals, monotonicity and boundedness suffice for a limit to exist, but they supply no program saying how far to go for a given accuracy. What is excluded is the limit, not the sequence, whose every term can be computed. The definition in this chapter demands a modulus and therefore does not accept a claim that a limit exists on the strength of monotonicity and boundedness alone.

**Status of the reading (MODEL).** Reading a throat coalgebra as "a real number", or one unfolding as "one step of attention", is a constructive interpretation, not a consequence of the arguments above.
:::

The sources are as follows. For computable reals, and for the origin of undecidability results such as that of the halting problem, see A. M. Turing, *On Computable Numbers, with an Application to the Entscheidungsproblem* (1936, *Proc. London Math. Soc.* (2) 42, 230–265, [10.1112/plms/s2-42.1.230](https://doi.org/10.1112/plms/s2-42.1.230)), and the subsequent *A Correction* (1938, same journal 43, 544–546, [10.1112/plms/s2-43.6.544](https://doi.org/10.1112/plms/s2-43.6.544)). For the halting probability $\Omega$ and its randomness, see G. J. Chaitin, *A Theory of Program Size Formally Identical to Information Theory* (1975, *J. ACM* 22(3), 329–340, [10.1145/321892.321894](https://doi.org/10.1145/321892.321894)). For bounded monotone sequences without computable limits, see E. Specker, *Nicht konstruktiv beweisbare Sätze der Analysis* (1949, *J. Symb. Logic* 14(3), 145–158, [10.2307/2267043](https://doi.org/10.2307/2267043)). For a systematic development of real analysis from rational approximations with moduli, see E. Bishop, *Foundations of Constructive Analysis* (McGraw-Hill, 1967).

One task remains unfinished. Addition and multiplication of interval streams, and inversion given evidence of being bounded away from zero, are well understood mathematically; Bishop's book builds the arithmetic of the reals on sequences of rational approximations. [Section 22.5](#sec-om-appd-stream-arithmetic) formalizes them at two levels. The theorems for general ordered rings and fields are built on Mathlib and use the three standard axioms. On the strict backend the versions for rational endpoints stay inside `OmegaInit` and `OmegaMath`: the operations are written level by level, they respect $\sim$, the laws, the moduli and inversion away from zero are all proved, the levels to read when renumbering to the rate fixed in [@def-om-appd-interval-stream] are determined, the axiom record is `[]` while the official backend records `propext`, and neither fractions nor streams are passed to a quotient. [@ex-om-appd-stream-square] is the smallest hand-worked sample. [@thm-om-appd-stream-regular-reals], which reads streams as real numbers, concerns the classical reals and stays in the outer layer that uses the three standard axioms. The same strict library contains a few further steps. The operations have been carried onto pointed machines, although finite encodings and computable transitions are not part of those theorems. The integral of a polynomial with rational coefficients between rational endpoints, one zero in each interval between whose ends it changes sign, and the eigenvalues of a rational $2\times2$ matrix with nonnegative discriminant are given as streams of rational intervals (see [Section 19.7](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-open)). What is still missing lies further on: a formal proof that the encodings and transitions of these machines are computable, the integral of functions with irrational values at rational points, integrals between endpoints given as streams, and a spectral theory for matrices of any size and for operators, all from streams and $\sim$ alone and inside the same strict library. This book marks that work `OPEN` and lists it as item 2 of [@prob-om-appd-open-frontiers] in Chapter 19.

In retrospect, the two versions of $\sqrt2$ divide the work. When exact equality, inversion or an extremum is needed, use the ordered pairs of Chapter 12 and finish in one step. When the number must be compared with others, or an instrument needs a reading, start the Pell machine and unfold as many levels as the task requires. What joins them is a single norm equal to $-1$.
