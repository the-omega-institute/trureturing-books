# 第二十二章 佩尔嵌套区间流与可计算实数 {#sec-om-appd-pell-streams}

[第十二章](ch12-algebraic-extensions-and-schur-positivity.md#sec-ch12-qsqrt2-chsh)把 $\sqrt2$ 变成了有序对 $(p,q)$ 上的一条代数规则 $\delta^2=2$。求逆、旋量闭合与贝尔极值都由这条规则算完，那里从来没有人问过 $\delta$“等于多少”。本章回答另一半问题：如果有人非要一个越来越准的有理读数，该怎样给他？

答案是一台很小的机器。它的内存里只有两个正整数，每一步只做两次整数加法（先算 $q'=p+q$，再算 $p'=q'+q$），每一步都交出一个两端为有理数、把 $\sqrt2$ 夹在中间的闭区间。区间一个套一个地收缩，而保证这一切的全是整数恒等式。先把机器开动八拍，再证明它永远不会出错；然后让它所属的那一类机器相加、相乘、求逆，最后看它们能装下哪些实数，又装不下哪些。

## 22.1 手算八拍：一个只会在正负一之间跳动的数 {#sec-om-appd-pell-eight-steps}

从 $(p_0,q_0)=(1,1)$ 出发，反复执行

$$
(p_{k+1},\,q_{k+1})\;=\;(p_k+2q_k,\;p_k+q_k).
$$

这一步就是在第十二章的有序对里乘以 $1+\delta$：$(p+q\delta)(1+\delta)=(p+2q)+(p+q)\delta$。初值 $(1,1)$ 本身也是 $1+\delta$，所以

$$
p_k+q_k\delta\;=\;(1+\delta)^{k+1}.
$$

::: {.example #ex-om-appd-pell-first-eight title="佩尔机器的前八拍（精确整数手算，NUM）"}
末两列用相邻两拍给出闭区间 $I_k$，它以 $p_k/q_k$ 与 $p_{k+1}/q_{k+1}$ 为端点；最后一行的区间还用到下一拍 $(1393,985)$。

| $k$ | $(p_k,q_k)$ | $p_k^2-2q_k^2$ | $I_k$ | $I_k$ 的宽度 |
| ---: | :---: | :---: | :---: | :---: |
| $0$ | $(1,1)$ | $1-2=-1$ | $[1,\,3/2]$ | $1/2$ |
| $1$ | $(3,2)$ | $9-8=+1$ | $[7/5,\,3/2]$ | $1/10$ |
| $2$ | $(7,5)$ | $49-50=-1$ | $[7/5,\,17/12]$ | $1/60$ |
| $3$ | $(17,12)$ | $289-288=+1$ | $[41/29,\,17/12]$ | $1/348$ |
| $4$ | $(41,29)$ | $1681-1682=-1$ | $[41/29,\,99/70]$ | $1/2030$ |
| $5$ | $(99,70)$ | $9801-9800=+1$ | $[239/169,\,99/70]$ | $1/11830$ |
| $6$ | $(239,169)$ | $57121-57122=-1$ | $[239/169,\,577/408]$ | $1/68952$ |
| $7$ | $(577,408)$ | $332929-332928=+1$ | $[1393/985,\,577/408]$ | $1/401880$ |

表中有三个规律。第三列只取 $\pm1$，并且逐拍翻号。每个区间都保留上一个区间的一个端点，把另一个端点向内推。宽度的分母恰好是相邻两个 $q$ 的乘积，例如 $11830=70\times169$。
:::

第三列翻号并非巧合。在 `QSqrt2` 里范数是 $N(p,q)=p^2-2q^2$，因此 $N(1+\delta)=1-2=-1$。[@thm-ch12-zero-axiom-quadpoly-qsqrt2] 的第 1 款说范数保乘法，乘一次 $1+\delta$ 就把范数乘上一个 $-1$；把它用到上面的幂式，读数便是 $(-1)^{k+1}$（组合一步为 `手工推导`）。

翻号也不是 $2$ 的特权。取自然数 $D,a,b$，反复乘以 $a+b\sqrt D$，并记 $(a+b\sqrt D)^{k+1}=p_k+q_k\sqrt D$；佩尔机器就是 $D=2,\ a=b=1$。乘子的范数是 $a^2-Db^2$，当它不为正时记作 $-c$，也就是 $a^2+c=Db^2$。于是读数每拍乘以 $-c$，而 $c=1$ 时只剩下翻号。下面几条定理全部写成自然数的等式与不等式，不出现减法，也不出现 $\sqrt D$；所引声明的严格端记录为 `strict_omega.axioms: []`。

::: {.theorem #thm-om-appd-pell-norm title="二次数逐次幂的交替范数恒等式" lean="D5/S3/Arith/DiophantineApproximation/QuadraticPowerIntervals.norm_alternates"}
设自然数 $D,a,b,c$ 满足 $a^2+c=Db^2$，自然数列由 $(p_0,q_0)=(a,b)$ 与 $(p_{k+1},q_{k+1})=(ap_k+Dbq_k,\;bp_k+aq_k)$ 给出。则对一切自然数 $n$，

$$
p_{2n}^2+c^{2n+1}\;=\;Dq_{2n}^2,\qquad
Dq_{2n+1}^2+c^{2n+2}\;=\;p_{2n+1}^2.
$$

:::

::: {.proof}
把一步递推代入 $p_{k+1}^2$ 与 $Dq_{k+1}^2$ 并展开。两式含有相同的交叉项，余下的部分相差恰为 $c$ 乘以上一拍 $p_k^2$ 与 $Dq_k^2$ 之差，而且大小次序对调。从 $a^2+c=Db^2$ 起归纳，差额每拍乘以 $c$，两边轮流占优。完整证明由 Lean 内核检查。
:::

合成带号的一条式子，就是 $p_k^2-Dq_k^2=(-1)^{k+1}c^{k+1}$；取 $D=2,\ a=b=c=1$，便是表中第三列的 $p_k^2-2q_k^2=(-1)^{k+1}$（合并一步为 `手工推导`）。初值也可以放开：从任意整数对 $(p_0,q_0)$ 起步，同一次展开给出 $p_k^2-2q_k^2=(-1)^k(p_0^2-2q_0^2)$（`手工推导`）。

从 $(1,1)$ 出发的情形已经说出了每个渐近分数离目标有多近。两边除以 $q_k^2$，得到 $(p_k/q_k)^2-2=(-1)^{k+1}/q_k^2$：$k$ 为偶数时平方小于 $2$，$k$ 为奇数时平方大于 $2$，平方与 $2$ 恰好相差 $1/q_k^2$。全程没有用到 $\sqrt2$ 这个实数，只比较了有理数的平方。

## 22.2 相邻两拍怎样夹出一个区间 {#sec-om-appd-pell-interval-trap}

一个区间的宽度取决于相邻两个分数之差，通分后分子是交叉积 $p_{k+1}q_k-p_kq_{k+1}$。代入一步递推，

$$
(p+2q)q-p(p+q)\;=\;-(p^2-2q^2),
$$

所以交叉积就是范数读数反号。从 $(1,1)$ 出发时，它同样只取 $\pm1$。

::: {.theorem #thm-om-appd-pell-cross-determinant title="相邻两拍的交替交叉行列式" lean="D5/S3/Arith/DiophantineApproximation/QuadraticPowerIntervals.cross_determinant_alternates"}
设自然数 $D,a,b,c$ 满足 $a^2+c=Db^2$，数列 $p_k,q_k$ 同 [@thm-om-appd-pell-norm]。则对一切自然数 $n$，

$$
\begin{aligned}
p_{2n}q_{2n+1}+b\,c^{2n+1}&=p_{2n+1}q_{2n},\\
p_{2n+2}q_{2n+1}+b\,c^{2n+2}&=p_{2n+1}q_{2n+2}.
\end{aligned}
$$

:::

::: {.proof}
在 $a^2+c=Db^2$ 之下，两列都满足二阶递推 $X_{k+2}=2aX_{k+1}+cX_k$。把它代入交叉积，含 $2a$ 的两项相消，剩下上一拍的交叉积乘以 $c$，两边次序对调。初值处两个交叉积相差 $bc$，归纳即得。完整证明由 Lean 内核检查。
:::

写成带号的一条式子，就是 $p_{k+1}q_k-p_kq_{k+1}=(-1)^k\,b\,c^{k+1}$（合并一步为 `手工推导`）；佩尔机器取 $b=c=1$，右端为 $(-1)^k$。

这也是[第十三章](ch13-computable-arithmetic-horizon.md)已经讲过的事。由递推两次相加，$p_{k+2}=2p_{k+1}+p_k$ 且 $q_{k+2}=2q_{k+1}+q_k$，恰是部分商全为 $2$ 的欧拉—沃利斯递推；配上 $1/1$ 与 $3/2$ 两个初值，$p_k/q_k$ 就是有限连分数 $[1;2,\dots,2]$，其中有 $k$ 个 $2$（冻结声明 [`one_plus_root_two_powers`](lean:D5/S3/Arith/ContinuedFractions/PellCompanions.one_plus_root_two_powers)）。[@thm-ch13-cf-convergent-determinant] 对含 $k+2$ 个部分商的列表给出 $(-1)^{k+2}=(-1)^k$，与上面的结果一致（对照一步为 `手工推导`）。习惯上写 $\sqrt2=[1;2,2,2,\dots]$；第十三章的定理只涉及有限前缀，这里也只用有限前缀，省略号的含义由下面的嵌套区间来承担。

同一台机器还有另一对名字。以 $P_0=0,\ P_1=1$ 起步的佩尔数与以 $Q_0=Q_1=1$ 起步的伴随佩尔数满足 $P_{n+1}=P_n+Q_n$、$Q_{n+1}=2P_n+Q_n$，并且 $P_n$ 与 $Q_n$ 互素（冻结声明 [`companion_step`](lean:D5/S3/Arith/ContinuedFractions/PellCompanions.companion_step)）；对应关系为 $p_k=Q_{k+1}$、$q_k=P_{k+1}$，同在上面的 [`one_plus_root_two_powers`](lean:D5/S3/Arith/ContinuedFractions/PellCompanions.one_plus_root_two_powers) 之中。用这对名字，冻结声明 [`companion_determinants`](lean:D5/S3/Arith/ContinuedFractions/PellCompanions.companion_determinants) 写作 $Q_{n+1}P_n-Q_nP_{n+1}=(-1)^{n+1}$ 与 $Q_n^2-2P_n^2=(-1)^n$；取 $n=k+1$，便是同一个交叉行列式 $(-1)^k$ 与同一个范数读数 $(-1)^{k+1}$。只看分母一列也有这样的恒等式：$P_{n+2}P_n-P_{n+1}^2=(-1)^{n+1}$，而且把递推里的 $2$ 换成任意自然数，这条恒等式照样成立（冻结声明 [`recurrence_determinant`](lean:D5/S3/Arith/ContinuedFractions/PellCompanions.recurrence_determinant)）。

有了交叉行列式，还要看区间朝哪里缩。把二阶递推写成

$$
\frac{p_{k+2}}{q_{k+2}}\;=\;\frac{p_k+2p_{k+1}}{q_k+2q_{k+1}},
$$

右边是 $p_k/q_k$ 与 $p_{k+1}/q_{k+1}$ 以正权重 $q_k$、$2q_{k+1}$ 取的加权平均，所以严格落在两者之间。新区间 $I_{k+1}$ 保留端点 $p_{k+1}/q_{k+1}$，把另一个端点换成这个内部点，因此必定严格变小。

::: {.figure src="ch22-pell-nested-intervals"}
**相邻两拍夹出的区间，一个套着一个。** 四行依次是 [@ex-om-appd-pell-first-eight] 中的 $I_0$ 到 $I_3$，右侧写出精确宽度。每行的蓝色粗线段是下一个区间，经斜线放大后占满下一行；各行内部的比例都是真实的，累计放大 $1,5,30,174$ 倍。青色分数的平方小于 $2$，品红分数的平方大于 $2$，$k$ 每加一就换一种颜色。虚线标出 $\sqrt2$ 的位置，它在每一行都穿过蓝色线段。
:::

::: {.theorem #thm-om-appd-pell-nesting title="任何一层都判定整条区间链是否严格嵌套" lean="D5/S3/Arith/DiophantineApproximation/QuadraticPowerIntervals.strict_nesting_iff"}
设 $D,a,b$ 是任意自然数，数列 $p_k,q_k$ 由 [@thm-om-appd-pell-norm] 中的初值与递推给出，记 $x_k=p_k/q_k$。分数的大小一律用交叉相乘比较：$x_i<x_j$ 指 $p_iq_j<p_jq_i$。则对每个自然数 $n$，下列三条等价：

1. $x_{2n}<x_{2n+2}$；
2. $q_{2n}$ 与 $q_{2n+1}$ 都为正，并且

   $$
   x_{2n}<x_{2n+2}<x_{2n+3}<x_{2n+1},\qquad
   p_{2n}^2<Dq_{2n}^2,\qquad
   Dq_{2n+1}^2<p_{2n+1}^2;
   $$

3. $a>0$ 且 $a^2<Db^2$。
:::

::: {.proof}
由第 3 条推第 2 条：此时 $c=Db^2-a^2$ 与各个分母都为正，$x_{k+2}$ 是 $x_{k+1}$ 与 $x_k$ 以正权重 $2aq_{k+1}$、$cq_k$ 取的加权平均，两拍的左右次序由 [@thm-om-appd-pell-cross-determinant] 决定，平方与 $D$ 的比较由 [@thm-om-appd-pell-norm] 决定。第 2 条包含第 1 条。由第 1 条推第 3 条：把两步递推乘开，$x_k<x_{k+2}$ 迫使 $a,b>0$ 且 $p_k^2<Dq_k^2$；若 $a^2\ge Db^2$，归纳可知每一拍都有 $p_k^2\ge Dq_k^2$，矛盾。完整证明由 Lean 内核检查。
:::

第 3 条里没有 $n$，所以只要有一层成立，每一层就都成立。佩尔机器取 $D=2,\ a=b=1$，条件是 $1<2$。把第 $n$ 层的不等式链逐个读出来：$I_{2n}=[x_{2n},x_{2n+1}]$，$I_{2n+1}=[x_{2n+2},x_{2n+1}]$，$I_{2n+2}=[x_{2n+2},x_{2n+3}]$，每一个都严格包含下一个，而且左端点的平方小于 $2$，右端点的平方大于 $2$。同一结论对任何 $D\ge2$ 与 $a=b=1$ 也成立。条件不满足时，这种严格夹逼就不成立。例如 $D=2,\ a=2,\ b=1$ 给出 $2,\ 3/2,\ 10/7,\dots$，全都在 $\sqrt2$ 的同一侧。

推进 $k$，可以看着两端轮流向内换。

::: {.viz src="omega-word-stream-lab" preset="pell-squeeze" height="520"}
**每一步只换一端，左右轮流，$\sqrt2$ 始终夹在中间。** 最上面一行是当前的区间 $I_k$，下面几行是随后的几级。青色端点的平方小于 $2$，品红端点的平方大于 $2$，琥珀圈标出这一步换上的端点。图中 $k=5$，区间是 $[239/169,\,99/70]$，宽 $1/11830$。画面每一步都重新放大，所以漏斗看上去总是一样大（`NUM`，[@thm-om-appd-pell-norm]、[@thm-om-appd-pell-nesting]）。
:::

姊妹卷 §38.59 的[收缩隧道实验卡](https://books.trureturing.org/quantum-geometry/viz/closed-4096-math-pillars-reconstruction-sandbox/?preset=throat42-pell-sqrt2-contraction-stream&lang=zh)不重新放大，把 $k=0$ 到 $7$ 的八级按对数尺度排成一条越走越窄的隧道。

剩下的是缩得多快。宽度的分母是 $q_kq_{k+1}$，它被两个等比数列夹在中间。

::: {.theorem #thm-om-appd-pell-width-bounds title="相邻分母乘积的两侧等比界与取等条件" lean="D5/S3/Arith/DiophantineApproximation/QuadraticPowerIntervals.sharp_denominator_modulus D5/S3/Arith/DiophantineApproximation/QuadraticPowerIntervals.denominator_product_upper_bound"}
设自然数 $D,a,b,c$ 满足 $a^2+c=Db^2$，数列 $q_k$ 同 [@thm-om-appd-pell-norm]。则对一切自然数 $k$：

1. **下界**：

   $$
   2ab^2\,(4a^2+c)^k\;\le\;q_kq_{k+1},
   $$

   等号成立当且仅当 $k\le1$ 或 $a=0$ 或 $c=0$；
2. **上界**：

   $$
   q_{k+1}q_{k+2}\;\le\;2ab^2\,(4a^2+c)\,(4a^2+2c)^k,
   $$

   等号成立当且仅当 $k\le1$ 或 $a=0$ 或 $c=0$。
:::

::: {.proof}
由 $q_{k+2}=2aq_{k+1}+cq_k$ 与 $q_{k+1}\ge2aq_k$ 得 $q_{k+2}\ge(4a^2+c)q_k$，所以乘积每拍至少乘以 $4a^2+c$，从 $q_0q_1=2ab^2$ 起归纳得下界。再展开一步，$q_{k+3}=(4a^2+c)q_{k+1}+c\cdot2aq_k\le(4a^2+2c)q_{k+1}$，从 $q_1q_2=2ab^2(4a^2+c)$ 起归纳得上界。$a,c$ 都为正时，$q_{k+1}=2aq_k$ 只在 $k=0$ 成立，取等情形由此定出。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-om-appd-pell-nesting title="由分母乘积读出精确宽度"}
设 $a>0$、$a^2<Db^2$，$c=Db^2-a^2$，记 $I_k=[\min(x_k,x_{k+1}),\,\max(x_k,x_{k+1})]$。把 [@thm-om-appd-pell-cross-determinant] 除以 $q_kq_{k+1}$，再代入 [@thm-om-appd-pell-width-bounds] 第 1 款，得

$$
\max I_k-\min I_k\;=\;\frac{b\,c^{k+1}}{q_kq_{k+1}}\;\le\;\frac{c}{2ab}\Bigl(\frac{c}{4a^2+c}\Bigr)^k,
$$

等号恰在 $k=0,1$ 成立（冻结声明 [`nested_with_exact_widths`](lean:D5/S3/Arith/DiophantineApproximation/QuadraticPowerWidths.nested_with_exact_widths) 与 [`width_upper_bound`](lean:D5/S3/Arith/DiophantineApproximation/QuadraticPowerWidths.width_upper_bound)）。右端的公比小于 $1$，所以宽度趋于零（`手工推导`）。代入第 2 款则得到从下一级起的下界

$$
\frac{c^2}{2ab\,(4a^2+c)}\Bigl(\frac{c}{4a^2+2c}\Bigr)^k\;\le\;\max I_{k+1}-\min I_{k+1},
$$

等号同样恰在 $k=0,1$ 成立（冻结声明 [`width_lower_bound`](lean:D5/S3/Arith/DiophantineApproximation/QuadraticPowerWidths.width_lower_bound)）。

佩尔机器取 $D=2,\ a=b=c=1$，此时 $q_kq_{k+1}\ge2\cdot5^k$，$q_{k+1}q_{k+2}\le10\cdot6^k$，于是

$$
\max I_k-\min I_k\;=\;\frac{1}{q_kq_{k+1}}\;\le\;\frac{1}{2\cdot5^k}\;<\;2^{-k}\quad(k\ge0),\qquad
\frac{1}{10\cdot6^{k-1}}\;\le\;\frac{1}{q_kq_{k+1}}\quad(k\ge1).
$$

精确宽度与速率 $2^{-k}$ 是冻结声明 [`dyadic_with_exact_widths`](lean:D5/S3/Arith/DiophantineApproximation/PellIntervalStream.dyadic_with_exact_widths)，两侧的界与取等条件是冻结声明 [`width_bounds`](lean:D5/S3/Arith/DiophantineApproximation/PellIntervalStream.width_bounds)：上界恰在 $k=0,1$ 取等号，下界恰在 $k=1,2$ 取等号，所以在这两种写法里，底数 $5$ 不能再大，$6$ 不能再小。实际的收缩倍数落在两者之间：由 $q_k=\bigl((1+\sqrt2)^{k+1}-(1-\sqrt2)^{k+1}\bigr)/(2\sqrt2)$，相邻两个宽度之比的倒数 $q_{k+2}/q_k$ 趋于 $(1+\sqrt2)^2=3+2\sqrt2\approx5.83$（`手工推导`）。
:::

每一拍只移动一个端点，两拍之后两端都已向内移动，因此 $I_{k+2}$ 落在 $I_k$ 的开内部。

这些区间在有理数里最终什么也没有套住。设 $r=m/n$（$n\ge1$）属于每一个 $I_k$，则 $r^2$ 与 $2$ 同在 $I_k$ 两端点平方之间。两个端点都不超过 $3/2$，因此 $\lvert r^2-2\rvert\le3/(2\cdot5^k)$；而 $m^2\ne2n^2$（冻结声明 [`nonsquare_iff_no_fraction`](lean:D5/S3/Arith/EuclideanDivision/ReducedFractions.nonsquare_iff_no_fraction)）使 $\lvert r^2-2\rvert\ge1/n^2$。只要 $2\cdot5^k>3n^2$，两者就矛盾，$r$ 已不在 $I_k$ 中；$n<q_k$ 时也是如此，因而 $n\le k$ 时总是如此（冻结声明 [`rational_leaves`](lean:D5/S3/Arith/DiophantineApproximation/PellIntervalStream.rational_leaves)）。分母小于 $q_k$ 的分数进不了 $I_k$，这一点不限于佩尔机器：在 [@rem-om-appd-pell-nesting] 中取 $c=1$，$I_k$ 里每个分数的分母都不小于 $q_k$，而端点 $p_k/q_k$ 恰好取到（冻结声明 [`least_denominator_in_interval`](lean:D5/S3/Arith/DiophantineApproximation/QuadraticPowerWidths.least_denominator_in_interval)）。每个分数都会在一个可以由分母事先算出的深度被逐出，$\sqrt2$ 不是藏在某处的一个有理数，它就是这串收缩的读数本身。

下面的短片从 $(1,1)$ 走起，把翻号、夹逼与收缩连成一条线，最后回到任意的 $D,a,b$。

::: {.film src="squeezing-root-two"}
**两个整数，每步两次加法，区间一次换一端。** $p^2-2q^2$ 在 $-1$ 与 $+1$ 之间来回跳，平方小于 $2$ 的分数画成青色，大于 $2$ 的画成品红（屏幕计算）；绿色面板写出 [@thm-om-appd-pell-norm]。随后四个区间逐行放大到同样宽，琥珀圈标出刚换上的端点（[@thm-om-appd-pell-nesting]）。宽度 $1/2,1/10,1/60,1/348,1/2030$ 按同一比例画成横条，走到 $k=4$ 时已小于 $1/1000$（[@thm-om-appd-pell-width-bounds]）。片尾三条数轴对照 $1+\sqrt2$、$1+\sqrt3$ 与 $2+\sqrt2$：前两列在目标两侧交替，后一列全在一侧。
:::

## 22.3 从一台机器到一类机器 {#sec-om-appd-stream-class}

佩尔机器的三个特征都可以照搬：每一刻的状态都能用有限多位写下，下一步由程序决定，误差有事先写明的界。把具体的递推抹掉，留下来的就是一般的区间流。

::: {.definition #def-om-appd-interval-stream title="带显式收敛模的嵌套有理区间流"}
**嵌套有理区间流**是一列有理闭区间 $I_k=[a_k,b_k]$（$k\in\mathbb{N}$，$a_k,b_k\in\mathbb{Q}$），满足

$$
a_k\le a_{k+1}\le b_{k+1}\le b_k,\qquad b_k-a_k\le2^{-k}.
$$

若有一台对每个输入都停机的程序，由 $k$ 算出 $(a_k,b_k)$，则称该流**可计算**。等价地，它由一个带初态的转移系统 $(S,s_0,\gamma)$ 生成：$S$ 是有限编码的状态集，$\gamma$ 是处处停机的可计算函数，$\gamma(s)=(I,s')$ 输出一个区间与下一个状态，而上述两条不等式沿 $s_0$ 的轨道成立。

两列区间流 $I,J$ **逐级相交**，记作 $I\sim J$，是指对每个 $k$ 都有 $I_k\cap J_k\ne\varnothing$。
:::

两种描述确实等价：给定按 $k$ 计算的程序，取 $S=\mathbb{N}$、$s_0=0$、$\gamma(k)=(I_k,k+1)$ 即可；反过来沿轨道走 $k$ 步便得到第 $k$ 个区间。不问可计算性时，这对任何一列数据都成立：每一列都由这样一台机器读出，而一台机器永不停止，当且仅当它读出某一列无穷的数据，并且只读出这一列（冻结声明 [`sequences_are_readouts`](lean:D5/S3/Combinatorics/AutomataCircuits/PointedMachineReadouts.sequences_are_readouts)）。嵌套与宽度只对从 $s_0$ 出发的轨道提要求，不对 $S$ 的每个状态提要求（可计算性之外的部分是冻结声明 [`class_depends_on_reached_states`](lean:D5/S3/Analysis/IntervalStreams/PointedIntervalMachines.class_depends_on_reached_states)）。佩尔机器取 $S=\mathbb{Z}_{>0}^2$、$s_0=(1,1)$，嵌套由 [@thm-om-appd-pell-nesting] 给出，宽度由 [@rem-om-appd-pell-nesting] 给出，满足全部条件。换成 [@rem-om-appd-pell-nesting] 里的其他 $D,a,b$，嵌套仍在，宽度界 $2^{-k}$ 只需核对头两级：它对每一级成立，当且仅当 $c\le2ab$ 且 $c^2\le ab(4a^2+c)$，$D\ge2$ 时第一条就够了（冻结声明 [`dyadic_rate_iff`](lean:D5/S3/Arith/DiophantineApproximation/QuadraticPowerWidths.dyadic_rate_iff)）。例如 $a=b=1$ 时 $D=3$ 合格，$D=5$ 的第一个区间 $[1,3]$ 就太宽。初值也不能随意换。从 $(p,q)$ 起步的佩尔机器，$q>0$，读出合格的区间流，当且仅当 $\lvert p^2-2q^2\rvert\le q(p+q)$（冻结声明 [`quadratic_machine_starts`](lean:D5/S3/Analysis/IntervalStreams/PointedIntervalMachines.quadratic_machine_starts)）。从 $(1,100)$ 起步便不合格：第一个区间 $[1/100,\,201/101]$ 就宽过 $1$。

每个状态都写得完，状态的总数却必须没有上限。若 $S$ 只有 $n$ 个元素（初态计入），冻结声明 [`orbit_and_readout_period`](lean:D5/S3/ObserverMemory/Prediction/ListedOrbitPeriod.orbit_and_readout_period) 给出 $\mu\ge0$ 与 $p\ge1$，满足 $\mu+p\le n$，使轨道与输出的区间从第 $\mu$ 级起都以 $p$ 为周期。嵌套的区间列一旦循环就不再变化，因为 $t\ge\mu$ 时 $I_t\supseteq I_{t+1}\supseteq I_{t+p}=I_t$；宽度又趋于零，于是至迟从第 $n-1$ 级起恒为一个点 $[r,r]$，$r$ 是有理数。反过来，每个有理数 $r$ 只需一个状态、恒输出 $[r,r]$ 即可。所以有限状态的机器恰好给出有理数（冻结声明 [`finite_states_iff_rational`](lean:D5/S3/Analysis/IntervalStreams/FiniteStateStreams.finite_states_iff_rational)）；宽度按 $2^{-k}$ 收缩时，这个 $r$ 还是同时落在每一级区间里的唯一一个有理数（冻结声明 [`finite_state_limit`](lean:D5/S3/Analysis/IntervalStreams/FiniteStateStreams.finite_state_limit)）。佩尔机器要夹住 $\sqrt2$，内存里的两个整数就非得一直长下去不可。

级数 $n-1$ 恰好记下了状态数。不计宽度，一列嵌套有理区间能由 $n$ 个状态生成，当且仅当它从第 $n-1$ 级起不变（冻结声明 [`generated_iff_settled`](lean:D5/S3/Analysis/IntervalStreams/FiniteStateStreams.generated_iff_settled)）。必要性已如上述；反过来取状态 $0,1,\dots,n-1$，让状态 $j$ 输出 $I_j$ 并走到 $\min(j+1,n-1)$ 即可。这里“由 $n$ 个状态生成”说的就是机器：一列有理区间由至多 $n$ 个状态生成，当且仅当它按端点的值与某台永不停止的机器的读出相同，那台机器的状态至多 $n$ 个（冻结声明 [`finite_state_sequences_are_machine_readouts`](lean:D5/S3/Analysis/IntervalStreams/PointedIntervalMachines.finite_state_sequences_are_machine_readouts)）。级数 $n-1$ 这个界在 $n\ge2$ 时不能再小：令 $I_k=[0,2^{-k}]$（$k\le n-2$），此后恒为 $[0,0]$，它是合格的区间流，用 $n$ 个状态就能生成，直到第 $n-1$ 级才停住，少一个状态便不行（冻结声明 [`state_count_sharp`](lean:D5/S3/Analysis/IntervalStreams/FiniteStateStreams.state_count_sharp)）。由此，嵌套区间列能由有限个状态生成、终将不变、只取有限多个不同的区间，三者等价（后两条的等价是冻结声明 [`settles_iff_finitely_many_values`](lean:D5/S3/Analysis/IntervalStreams/FiniteStateStreams.settles_iff_finitely_many_values)）。最后一条推出前一条，是因为有限多个区间里总有一个出现无穷多次，而夹在它两次出现之间的各级都与它互相包含，只能等于它。这里用到互相包含的两个区间必相等，所引声明也都按值比较端点。若把端点写成不约分的分数，并把不同写法算作不同的端点，这一点就不成立：$[1/2,1/2]$ 与 $[2/4,2/4]$ 互相包含，两者交替仍是嵌套列，只有两种写法却永远在变；此时 $n$ 个状态的机器仍终将循环，但“不变”要减弱为“从第 $n-1$ 级起各区间互相包含”（`手工推导`）。

宽度界选 $2^{-k}$ 只是为了统一书写。只要一列可计算的嵌套有理区间的宽度趋于零，就可以对每个 $m$ 逐项搜索，找到一个宽度不超过 $2^{-m}$ 的级数 $f(m)$；宽度比较是有理数比较，搜索必定停下（`手工推导`）。再把第 $\max(f(0),\dots,f(m))$ 级取作新的第 $m$ 级，便满足定义，$f$ 本身不必递增（冻结声明 [`sampling_reaches_dyadic_rate`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.sampling_reaches_dyadic_rate)）。

两台不同的机器可能在说同一个数，所以需要“逐级相交”这一关系。两个闭区间 $[a,b]$、$[c,d]$ 相交当且仅当 $a\le d$ 且 $c\le b$，每一级的检查都是两次有理数比较。自反与对称一目了然，传递性则不然：$I_k$ 碰到 $J_k$，$J_k$ 碰到 $K_k$，单看这一级，$I_k$ 与 $K_k$ 完全可以各在 $J_k$ 的一头。

要补上传递性，既用不到宽度界 $2^{-k}$，也用不满嵌套。先把真正用到的几个词说清楚。

::: {.definition #def-om-appd-overlap-streams title="一般区间流的相交、保界与困住间隙" lean="D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.Stream D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.Ordered D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.Nested D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.Keeps D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.Traps D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.Overlap"}
设集合 $X$ 上有关系 $\le$，它传递，并且任意两个元素都可以比较；不要求 $x\le y$ 与 $y\le x$ 同时成立时 $x=y$，所以表示同一个数的两个分数可以算作两个元素。$x<y$ 指 $y\le x$ 不成立。一列**区间流** $I$ 由下端点 $a_k\in X$ 与上端点 $b_k\in X$ 组成，$k\in\mathbb N$，除此之外没有任何要求。

- $I$ **端点有序**：对每个 $k$，$a_k\le b_k$。
- $I$ **嵌套**：$k\le m$ 时 $a_k\le a_m$ 且 $b_m\le b_k$。
- $I$ **保界**：对每个 $k$ 与每个 $x\in X$，若 $x<a_k$，则从某一级起恒有 $x<a_m$；若 $b_k<x$，则从某一级起恒有 $b_m<x$。
- $I$ **困住** $(x,y)$：从某一级起恒有 $a_m\le x$ 且 $y\le b_m$。若凡被困住的 $(x,y)$ 都满足 $y\le x$，就说 $I$ **不困住间隙**。
- 端点为 $a_k,b_k$ 的 $I$ 与端点为 $c_k,d_k$ 的 $J$ **逐级相交**，记作 $I\sim J$：对每个 $k$，$a_k\le d_k$ 且 $c_k\le b_k$。

端点有序时，最后一条就是 [@def-om-appd-interval-stream] 所说的闭区间逐级相交。
:::

所引的冻结定义对任意集合与任意关系写出，传递与两两可比是本节随后两条对一般 $X$ 陈述的定理的前提；“不困住间隙”没有单独命名，定理里用 `Traps` 直接写出这个条件。这些定义的严格端只用到 `OmegaInit`，记录为 `strict_omega.axioms: []`；官方端也为 `[]`。

保界比嵌套宽松：它允许端点小幅后退，只要求每个严格的界最终重新成立。嵌套流总是保界的，从第 $k$ 级起界就一直成立。

::: {.theorem #thm-om-appd-stream-equivalence title="有理区间流逐级相交的三条律" lean="D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.rational_overlap_laws"}
设区间流的端点都是有理分数，即整数分子配正整数分母，用交叉相乘比较大小。则：

1. $I\sim I$ 当且仅当 $I$ 端点有序；
2. 若 $I\sim J$，则 $J\sim I$；
3. 设 $I$ 与 $K$ 保界，而 $J$ 在任意深处都没有正的宽度下界：对每个有理数 $e>0$ 与每个 $k$，“对一切 $m\ge k$，$J$ 的第 $m$ 级宽度都不小于 $e$”不成立。若 $I\sim J$ 且 $J\sim K$，则 $I\sim K$。
:::

::: {.proof}
前两款只是把定义重排。第 3 款：若 $I$ 与 $K$ 在某一级分开，保界性使它们此后一直隔着一道间隙，逐级相交又迫使夹在中间的 $J$ 每一级都横跨这道间隙，于是 $J$ 的宽度从某一级起不小于间隙的长度，与假设矛盾。完整证明由 Lean 内核检查。
:::

第 3 款的 $J$ 不必嵌套，也没有规定收缩的速度。宽度界 $2^{-k}$ 只是满足假设的一种办法：给定 $e>0$，取 $m$ 足够大使 $2^{-m}<e$ 即可。把三款合起来，在端点有序、宽度趋于零的嵌套有理区间流之间，$\sim$ 是等价关系，本章定义的区间流是其中的特例（合并一步为 `手工推导`）。

对 $J$ 的要求须在任意深处成立，这一点不能省。取常值流 $[0,0]$、$[0,1]$、$[1,1]$，三列都嵌套，头两列相交，后两列也相交，头尾却不相交。只在开头窄一次也不够：令 $I$ 恒为 $[0,0]$，$J$ 先是 $[0,0]$、其后恒为 $[0,1]$，$K$ 先是 $[0,1]$、其后恒为 $[1,1]$，则 $I\sim J\sim K$，而 $I$ 与 $K$ 在第 $1$ 级分开（两例均为 `手工推导`）。对外侧两列的要求也不能直接去掉，而且反例随处都有。

::: {.theorem #thm-om-appd-stream-outer-hypothesis title="外侧流的保界假设不能直接去掉" lean="D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.outer_hypothesis_not_removable"}
设 $X$ 上的 $\le$ 传递且任意两个元素可比，$x,y\in X$ 满足 $x<y$。则存在区间流 $I,J,K$，使得：

1. $I$ 端点有序但不保界；
2. $J$ 嵌套、端点有序，并且不困住间隙；
3. $K$ 嵌套且端点有序；
4. $I\sim J$，$J\sim K$，而 $I\sim K$ 不成立。
:::

::: {.proof}
令 $I$ 先是 $[x,x]$、其后恒为 $[y,y]$，$J$ 先是 $[x,y]$、其后恒为 $[y,y]$，$K$ 恒为 $[y,y]$。$J$ 一步之后就缩成一点，$I$ 却丢掉了第 $0$ 级“上端点小于 $y$”这个界。前两列与后两列逐级相交，$I$ 与 $K$ 在第 $0$ 级分开。完整证明由 Lean 内核检查。
:::

由对称性，$K$ 一侧的假设同样不能直接去掉。所以保界对外侧流是充分的，且不能凭空省略；定理没有说它是每一组具体的流所必需的。

回到中间那一列。它究竟要满足什么，传递性才对所有外侧流成立？答案不是“窄”，而是“不困住间隙”，并且不需要有理数，也不需要减法。

::: {.theorem #thm-om-appd-stream-middle-criterion title="中间流的精确判据与序的稳定性" lean="D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.transitive_middle_iff"}
设 $X$ 上的 $\le$ 传递且任意两个元素可比。

1. 对任意区间流 $J$，下列两条等价：
   - $J$ 不困住间隙；
   - 对任意两列端点有序的嵌套流 $I,K$，由 $I\sim J$ 与 $J\sim K$ 可得 $I\sim K$。
2. 下列两条等价：
   - $\le$ 是**稳定**的：对任意 $x,y$，由 $\neg\neg(x\le y)$ 可得 $x\le y$；
   - 对每列区间流 $J$，把第 1 款里的外侧流放宽为任意保界的流 $I,K$ 之后，同样的等价仍然成立。
:::

::: {.proof}
若外侧两列嵌套而在第 $k$ 级分开，$J$ 从第 $k$ 级起就困住这道间隙。反过来，设 $J$ 从某一级起困住 $(x,y)$ 且 $x\le y$。任意两个元素可比，所以前面有限多个端点有公共的界，可以造一列端点有序的嵌套流，先用一个大区间碰到 $J$ 的前几级，再恒为 $[x,x]$；对 $y$ 同样造一列。传递性迫使这两列在那一级相交，即 $y\le x$。第 2 款里，稳定性用于从保界假设反证出不等式；反过来，对保界流的传递性用在由两个互相“否定不掉”的元素拼成的流上，正好交回稳定性。完整证明由 Lean 内核检查。
:::

第 1 款对 $J$ 毫无要求。稳定性在经典逻辑里自动成立；在构造性的读法里，只要比较可以判定它就成立，有理数正是如此；第 2 款指出，这一点恰是放宽外侧流的代价。“不困住间隙”确实比“窄”弱：区间流 $[k,k+1]$ 的宽度恒为 $1$，却一路上移，什么间隙也困不住（`手工推导`）。不过一旦有理的中间流自己也保界，两者便合而为一。

::: {.theorem #thm-om-appd-stream-shrinking title="保界的有理流：收缩等价于传递" lean="D5/S3/Analysis/IntervalStreams/LevelwiseOverlap.rational_shrinking_iff_transitive"}
设 $J$ 是保界的有理区间流。下列两条等价：

1. 没有正有理数是 $J$ 所有宽度的下界：对每个有理数 $e>0$，“$J$ 的每一级宽度都不小于 $e$”不成立；
2. 对任意两列端点有序的嵌套有理区间流 $I,K$，由 $I\sim J$ 与 $J\sim K$ 可得 $I\sim K$。

这里不要求 $J$ 嵌套，也不要求它端点有序。
:::

::: {.proof}
由 [@thm-om-appd-stream-middle-criterion]，第 2 条就是 $J$ 不困住间隙。保界的流若从某一级起困住 $x<y$，便在每一级都困住它，宽度始终不小于 $y-x$。反过来，设宽度始终不小于 $e>0$ 而 $J$ 不困住间隙。取一个不超过 $e/2$ 的单位分数作步长，下端点就会依次越过它的每一个倍数，但保界性又使下端点不能超过第 $0$ 级上端点太多，矛盾。完整证明由 Lean 内核检查。
:::

对嵌套且端点有序的 $J$，第 1 条经典地说就是宽度趋于零。所以宽度趋零不是为了方便而加的条件：对这样的有理流，恰好是它使相交关系可以经由 $J$ 传递。端点有序不能省：下端点恒为 $1$、上端点恒为 $0$ 的流保界，也让相交关系传递，宽度却恒为 $-1$（`手工推导`）。第 1 条写成“没有正的下界”，并不直接交出一个足够窄的级数。两种说法经典地等价，但若能对每列端点有序的嵌套流都从传递性构造出那一级，就会得到马尔可夫原理：给定一列不可能全为 $0$ 的 $0,1$，令下端点恒为 $0$，上端点在出现第一个 $1$ 之前取 $1$、之后取 $0$。这列流嵌套且端点有序，宽度不可能恒为 $1$，所以第 1 条成立，传递性随之成立；此时找到宽度小于 $1$ 的一级，就等于找到了一个 $1$（`手工推导`）。这也是 [@def-om-appd-interval-stream] 要求显式收敛模的理由：它直接写明走到哪一级才够窄。

以上四条定理所引声明的严格端只用到 `OmegaInit` 与 `OmegaMath`，记录为 `strict_omega.axioms: []`；官方端，[@thm-om-appd-stream-equivalence] 与 [@thm-om-appd-stream-shrinking] 所引的声明记有 `propext`，另两条为 `[]`。论证中不出现实数。

有了这条关系，“区间流的读数”就可以像 `Omega.FiniteRatio.Equivalent` 之于分数那样使用：带着等价关系计算，不必构造商类型。

## 22.4 让两种根号二见面 {#sec-om-appd-stream-two-roots}

代数里的 $\delta$ 满足 $\delta^2=2$。现在可以问，佩尔机器的读数平方之后是不是 $2$，并且只用有理数回答。

::: {.example #ex-om-appd-stream-square title="佩尔流的平方与常值流 2 逐级相交"}
记佩尔区间 $I_k=[a_k,b_k]$，其中 $1\le a_k<b_k\le3/2$。逐端点平方得到嵌套区间 $[a_k^2,b_k^2]$，宽度为

$$
b_k^2-a_k^2\;=\;(b_k+a_k)(b_k-a_k)\;\le\;\frac{3}{2\cdot5^k}.
$$

第 $0$ 级是 $[1,\,9/4]$，宽 $5/4$，超过了定义允许的 $1$。把编号后移一格就好：令 $S_k=[a_{k+1}^2,\,b_{k+1}^2]$，宽度至多 $\dfrac{3}{10\cdot5^k}\le2^{-k}$，于是 $S$ 是合格的区间流，而不移就不合格。由 [@thm-om-appd-pell-nesting]，每个 $I_k$ 的左端点平方小于 $2$、右端点平方大于 $2$，故 $2$ 属于每个 $S_k$，所以 $S$ 与常值流 $[2,2],[2,2],\dots$ 逐级相交（冻结声明 [`square_meets_two`](lean:D5/S3/Arith/DiophantineApproximation/PellIntervalStream.square_meets_two)）。例如 $S_0=[49/25,\,9/4]$，$S_1=[49/25,\,289/144]$，都含有 $2$（`NUM`）。
:::

第十二章用规则规定了 $\delta^2=2$，这里则是一串区间算出来的 $2$。后移一格也预告了一般情形：区间相加时误差相加，区间相乘时误差还要乘上端点的大小，因此一般要先把输入多展开几级，才能交出合格的输出；求倒数则还需要一份证据，表明分母的某一级区间不含零。要展开几级，怎样的证据才够，下一节对任意两列流给出答案。

## 22.5 一般的加、乘与求逆 {#sec-om-appd-stream-arithmetic}

佩尔流与自己相乘时，左端点乘左端点，右端点乘右端点，因为两端都是正数。一般的区间可能跨过零，负数又会把左右对调。所以先要把运算写成对任何端点都说得通的样子，再查三件事：它与逐级相交相容吗，还剩哪些运算律，误差怎样传递。

::: {.definition #def-om-appd-stream-operations title="区间流的运算、幅值、宽度与收敛模" lean="D5/S3/Analysis/IntervalStreams/Arithmetic.instAdd D5/S3/Analysis/IntervalStreams/Arithmetic.instNeg D5/S3/Analysis/IntervalStreams/Arithmetic.instMul D5/S3/Analysis/IntervalStreams/Arithmetic.const D5/S3/Analysis/IntervalStreams/Arithmetic.width D5/S3/Analysis/IntervalStreams/Arithmetic.magnitude D5/S3/Analysis/IntervalStreams/Arithmetic.Modulus D5/S3/Analysis/IntervalStreams/Inverse.instInv D5/S3/Analysis/IntervalStreams/Inverse.AvoidsZero"}
设 $X$ 是线性有序交换环：$\le$ 是全序，加法保持次序，非负元的积仍非负，且 $0\le1$。设区间流 $I,J$ 的第 $k$ 级分别为 $[a_k,b_k]$ 与 $[c_k,d_k]$，端点在 $X$ 中，不要求端点有序。各运算逐级给出：

$$
\begin{aligned}
(I+J)_k&=[a_k+c_k,\;b_k+d_k],\\
(-I)_k&=[-b_k,\;-a_k],\\
(I\cdot J)_k&=[\min E_k,\;\max E_k],\qquad E_k=\{a_kc_k,\,a_kd_k,\,b_kc_k,\,b_kd_k\}.
\end{aligned}
$$

$X$ 是有序域时，再令 $(I^{-1})_k=[1/b_k,\;1/a_k]$，并约定除以零得零。每一级都是 $[c,c]$ 的常值流仍记作 $c$。

- 第 $k$ 级的**宽度**是 $w_k(I)=b_k-a_k$，端点反序时它为负；**幅值**是 $m_k(I)=\max(\lvert a_k\rvert,\lvert b_k\rvert)$。
- 函数 $\mu:X\to\mathbb N$ 是 $I$ 的**收敛模**，是指对每个 $\varepsilon>0$ 与每个 $k\ge\mu(\varepsilon)$，都有 $\lvert w_k(I)\rvert\le\varepsilon$。
- $I$ **每级避零**，是指每一级的两个端点同为正或同为负。
:::

逐级相交、端点有序、嵌套与保界，沿用 [@def-om-appd-overlap-streams] 的说法；相交指的始终是那两个不等式。本节与下节新引的定理，除本节末尾列出的有理版本、速率 $2^{-k}$ 的收敛模判据与讲重新编号时所引的声明外，都建立在 Mathlib 上，冻结记录的公理为 `propext`、`Classical.choice` 与 `Quot.sound`，不属于第 22.3 节的严格库结果。[@def-om-appd-stream-operations] 所引的定义同在这些模块里，也没有严格端记录：乘法、幅值与收敛模的声明行公理为 `propext`，其余各条为空。

第一件事最要紧。同一个数可以由不同的流表示，运算必须不在乎换了哪一列。

::: {.theorem #thm-om-appd-stream-congruence title="加、乘、取负与逐级相交相容" lean="D5/S3/Analysis/IntervalStreams/Arithmetic.overlap_congruence"}
设区间流的端点取自线性有序交换环，不要求端点有序。则：

1. $-I\sim-J$ 当且仅当 $I\sim J$；
2. 若 $I\sim I'$ 且 $J\sim J'$，则 $I+J\sim I'+J'$，并且 $I\cdot J\sim I'\cdot J'$。
:::

::: {.proof}
两列流在某一级相交时，两对端点之间总有一个公共点，端点反序时也如此。取 $I,I'$ 的公共点 $x$ 与 $J,J'$ 的公共点 $y$，积 $xy$ 同时落在两个乘积区间里，所以它们相交。和与负只需把不等式相加或反号。完整证明由 Lean 内核检查。
:::

于是佩尔流可以换成任何一列与它逐级相交的流，平方之后仍与原来的平方相交。

第二件事是运算律。有些律比预想的更好，是流的等式，即每一级的两个端点都相等；有些律只在相交的意义下成立；还有两条会反过来检验端点的次序。

::: {.theorem #thm-om-appd-stream-ring-laws title="不取商时成立的运算律" lean="D5/S3/Analysis/IntervalStreams/Arithmetic.ring_laws"}
设区间流的端点取自线性有序交换环，不要求端点有序。则对任意 $I,J,K$：

1. $I+J=J+I$，$I\cdot J=J\cdot I$，$(-I)\cdot J=-(I\cdot J)$；
2. $(I+J)+K=I+(J+K)$，$(I\cdot J)\cdot K=I\cdot(J\cdot K)$；
3. $0+I=I$，$0\cdot I=0$；
4. $1\cdot I=I$ 当且仅当 $I$ 端点有序；
5. $I+(-I)\sim0$ 当且仅当 $I$ 端点有序。
:::

::: {.proof}
加法的几条逐端点成立。乘法结合律成立，是因为两种括号法给出的都是八个三重端点积的最小与最大。乘以 $1$ 会把两个端点排成从小到大，所以恰好不改动端点有序的流。$I+(-I)$ 的第 $k$ 级是 $[a_k-b_k,\;b_k-a_k]$，它含零恰好等于 $a_k\le b_k$。完整证明由 Lean 内核检查。
:::

第 5 款不能写成等式。取佩尔流的第 $0$ 级 $[1,3/2]$，减去自己得到 $[-1/2,1/2]$：区间运算不记得两个加数来自同一处。同一缘故使分配律只剩一半。冻结定理 [`distributivity`](lean:D5/S3/Analysis/IntervalStreams/Arithmetic.distributivity) 说，$I\cdot(J+K)$ 的每一级都含在 $I\cdot J+I\cdot K$ 的同一级里，所以两者逐级相交；而对一切端点有序的 $J,K$ 都取等号，当且仅当 $I$ 的每一级是单点。仍取 $[1,3/2]$，令 $J=1$、$K=-1$，左边是 $[0,0]$，右边却是 $[-1/2,1/2]$。

乘积区间也没有平白放大。在有序域上，[`product_range`](lean:D5/S3/Analysis/IntervalStreams/Arithmetic.product_range) 给出：第 $k$ 级的乘积区间，恰是 $a_k,b_k$ 之间的点与 $c_k,d_k$ 之间的点相乘所得的全部积，不需要完备性，也不需要端点有序。整数环上则不然：$[2,2]\cdot[0,1]=[0,2]$ 含有 $1$，两边各取整数点相乘却只得 $0$ 与 $2$（`手工推导`）。

运算之后是否还是好的流？[`structure_preserved`](lean:D5/S3/Analysis/IntervalStreams/Arithmetic.structure_preserved) 逐条回答：取负保持并反映端点有序、嵌套与保界，相加保持这三条；乘积总是端点有序，两个因子都嵌套且端点有序时乘积也嵌套；嵌套且端点有序的流，幅值逐级不增。在有序域上，[`product_keeps_bounds`](lean:D5/S3/Analysis/IntervalStreams/Arithmetic.product_keeps_bounds) 再补上：两个端点有序且保界的流，乘积也保界。乘法这里的次序条件去不掉。[`order_not_removable`](lean:D5/S3/Analysis/IntervalStreams/Arithmetic.order_not_removable) 说，对任意 $x<y$，都有一列以反序区间 $[y,x]$ 开头、嵌套又保界的流，乘以 $1$ 之后既不嵌套也不保界。例如先是 $[1,0]$、其后恒为 $[2,-1]$ 的流，乘以 $1$ 便先是 $[0,1]$、后是 $[-1,2]$，不缩反胀（`手工推导`）。

第三件事是误差，而它有精确的公式。把 $\lvert w_k(I)\rvert$ 简记为 $u$，$\lvert w_k(J)\rvert$ 简记为 $v$，[`magnitude_width_mul`](lean:D5/S3/Analysis/IntervalStreams/Arithmetic.magnitude_width_mul) 对线性有序交换环上的任意两列流给出

$$
\begin{aligned}
m_k(I\cdot J)&=m_k(I)\,m_k(J),\\
w_k(I\cdot J)&=\max\bigl(m_k(I)\,v,\;\;m_k(J)\,u,\;\;m_k(I)\,v+m_k(J)\,u-uv\bigr).
\end{aligned}
$$

拿它重算 [@ex-om-appd-stream-square]。两个因子都是佩尔区间，幅值为 $b_k$，宽度为 $b_k-a_k$；由 $a_k>0$，三项中最大的是第三项，即 $2b_k(b_k-a_k)-(b_k-a_k)^2=(b_k+a_k)(b_k-a_k)$，与逐端点平方所得相同（代入为 `手工推导`）。公式里的积宽从不超过 $m_k(I)\,v+m_k(J)\,u$，把容许的误差两边各分一半，就得到收敛模。

::: {.theorem #thm-om-appd-stream-moduli title="和与积的显式收敛模" lean="D5/S3/Analysis/IntervalStreams/Arithmetic.explicit_moduli"}
设区间流 $I,J$ 的端点取自有序域，$\mu,\nu$ 分别是它们的收敛模。则：

1. $\varepsilon\mapsto\max\bigl(\mu(\varepsilon/2),\,\nu(\varepsilon/2)\bigr)$ 是 $I+J$ 的收敛模；
2. 若 $A,B$ 使每个 $k$ 都有 $m_k(I)\le A$ 与 $m_k(J)\le B$，则

   $$
   \varepsilon\mapsto\max\Bigl(\mu\Bigl(\frac{\varepsilon}{2B}\Bigr),\;\nu\Bigl(\frac{\varepsilon}{2A}\Bigr)\Bigr)
   $$

   是 $I\cdot J$ 的收敛模，除以零时约定商为零。
:::

::: {.proof}
和的宽度是宽度之和，两项各占一半误差。积的宽度不超过 $m_k(I)\,v+m_k(J)\,u$，用 $A,B$ 代替幅值后同样各占一半；某个上界为零时，对应的一项本来就是零。完整证明由 Lean 内核检查。
:::

嵌套且端点有序时，幅值逐级不增，$A,B$ 取第 $0$ 级的幅值即可。收敛模也有现成的：$\mu$ 对每一列宽度的绝对值不超过 $2^{-k}$ 的有理流都是收敛模，当且仅当对每个 $\varepsilon>0$ 都有 $2^{-\mu(\varepsilon)}\le\varepsilon$；$\varepsilon$ 写成分母为 $n$ 的分数时，取 $\mu(\varepsilon)=n-1$ 即可（冻结声明 [`dyadic_rate_moduli`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.dyadic_rate_moduli)）。

要让运算的结果回到 [@def-om-appd-interval-stream] 规定的速率 $2^{-k}$，还须重新编号。对该定义下的区间流 $I,J$，每种运算要多展开几级都有准确的答案。

- **和**的第 $k$ 级取自两个输入的第 $k+1$ 级；常值流与取负不必移动。哪一个加数都不能不移：把 $[0,2^{-k}]$ 与自己相加，只要有一个加数停在第 $k$ 级或更浅，不论另一个取到多深，和都宽过 $2^{-k}$（冻结声明 [`sum_level_shift`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.sum_level_shift)）。
- **积**的一个因子要移多少，看的是另一个因子有多大。若 $I$ 的幅值不超过 $2^s$，$J$ 的幅值不超过 $2^t$，$s,t$ 为自然数，则积的第 $k$ 级由 $I$ 的第 $k+t+1$ 级与 $J$ 的第 $k+s+1$ 级相乘而得；幅值只需在 $I$ 的第 $t+1$ 级与 $J$ 的第 $s+1$ 级核对，合适的 $s,t$ 总能从两列的第 $0$ 级读出（冻结声明 [`product_level_shift`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.product_level_shift)）。这两个级数也不能再小：对每一组 $s,t$，流 $[2^s-2^{-k},\,2^s]$ 与 $[2^t-2^{-k},\,2^t]$ 都满足上述幅值界，而除去 $k=s=t=0$，只要前者停在第 $k+t$ 级或更浅，或者后者停在第 $k+s$ 级或更浅，不论另一个因子取到多深，积都宽过 $2^{-k}$（冻结声明 [`product_shift_sharp`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.product_shift_sharp)）。

重新编号不妨碍换流：两列逐级相交的嵌套流，各按任意一组级数取样，仍逐级相交（冻结声明 [`overlap_after_sampling`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.overlap_after_sampling)）。佩尔流的幅值不超过 $3/2$，可取 $s=t=1$，按这条通用规则须后移两格；它自己缩得比 $2^{-k}$ 快，所以上一节只移了一格。

剩下求逆。端点取倒数会对调次序，而含有零的区间，只要不是 $[0,0]$，逆就一定翻成反序：$[-1,1]$ 的逆是 $[1,-1]$，$[0,2]$ 的逆是 $[1/2,0]$。每级避零正好排除这些情形。

::: {.theorem #thm-om-appd-stream-inverse title="避零时求逆保持并反映流的结构" lean="D5/S3/Analysis/IntervalStreams/Inverse.inverse_laws"}
设区间流的端点取自有序域。则：

1. 设 $I$ 端点有序。$I^{-1}$ 端点有序，当且仅当 $I$ 的每一级两端点同为正、同为负，或者都是零；
2. 对任意 $I$，$I\cdot I^{-1}\sim1$ 当且仅当 $I$ 没有哪一级是 $[0,0]$；
3. 若 $I,J$ 每级避零，则 $I^{-1}\sim J^{-1}$ 当且仅当 $I\sim J$；
4. 若 $I$ 每级避零，则 $I^{-1}$ 端点有序、嵌套或保界，分别当且仅当 $I$ 端点有序、嵌套或保界。
:::

::: {.proof}
在同号的数之间取倒数恰好颠倒次序，两个端点又随之对调，于是各条性质保持；再求一次逆便回到原来的流，所以反方向也成立。至于第 2 款，只要有一个端点不为零，它与自己的倒数之积就是 $1$，恰是四个端点积之一。完整证明由 Lean 内核检查。
:::

第 2 款有点出人意料：$[-1,1]$ 与它的反序“逆”相乘得 $[-1,1]$，照样含有 $1$。所以“乘起来碰到 $1$”不能证明求逆有意义，避零才是那份证据。它的强弱还决定代价：[`inverse_modulus`](lean:D5/S3/Analysis/IntervalStreams/Inverse.inverse_modulus) 说，若 $\mu$ 是 $I$ 的收敛模，$\delta>0$，并且从第 $N$ 级起两端点的绝对值都不小于 $\delta$，则 $\varepsilon\mapsto\max\bigl(N,\,\mu(\delta^2\varepsilon)\bigr)$ 是 $I^{-1}$ 的收敛模。离零越近，要多展开的级数越多。对 [@def-om-appd-interval-stream] 的嵌套有理区间流，这笔代价同样有准确的数：若第 $N$ 级整个在零的一侧，离零至少 $2^{-t}$，则取 $I$ 的第 $\max(N,k+2t)$ 级求逆作为第 $k$ 级，得到的流每级避零，速率也合格；只知道第 $N$ 级避零时，合适的 $t$ 可以从那一级的两个端点算出（冻结声明 [`inverse_level_shift`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.inverse_level_shift)）。这个 $2t$ 也省不掉：流 $[2^{-t},\,2^{-t}+2^{-k}]$ 每一级都离零 $2^{-t}$，而 $k+t\ge2$ 时，它在第 $k+2t$ 级之前的每一级，逆都宽过 $2^{-k}$（冻结声明 [`inverse_shift_sharp`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.inverse_shift_sharp)）。

佩尔流是最省事的情形。它的端点都不小于 $1$，取 $N=0$、$\delta=1$，收敛模原封不动，一格也不用移。第 $0$ 级的逆是 $[2/3,1]$，宽 $1/3$；它与 $[1,3/2]$ 的积是 $[2/3,3/2]$，含有 $1$（`手工推导`）。

上面各条对一般的有序环与有序域陈述。本书用来计算的流，端点都是有理数；对这一情形，同样的结论在严格库中另有证明：论证不经过实数；分数按写出的分子与分母保存，值相等的分数不靠商并成一个，两条流相等，指每一级的两个端点分别是值相等的分数。加、取负、乘与求逆照 [@def-om-appd-stream-operations] 的公式对分数逐级写成 [`add`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.add)、[`neg`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.neg)、[`mul`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.mul) 与 [`inv`](lean:D5/S3/Analysis/IntervalStreams/RationalInverse.inv)，宽度、幅值、收敛模与避零写成 [`width`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.width)、[`magnitude`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.magnitude)、[`Modulus`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.Modulus) 与 [`AvoidsZero`](lean:D5/S3/Analysis/IntervalStreams/RationalInverse.AvoidsZero)。与逐级相交的相容性、运算律与分配律见 [`overlap_congruence`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.overlap_congruence)、[`ring_laws`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.ring_laws) 与 [`distributivity`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.distributivity)；乘积的值域、幅值与宽度见 [`product_range`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.product_range) 与 [`magnitude_width_mul`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.magnitude_width_mul)；结构的保持、乘积保界与次序条件不可去见 [`structure_preserved`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.structure_preserved)、[`product_keeps_bounds`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.product_keeps_bounds) 与 [`order_not_removable`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.order_not_removable)；和与积的收敛模见 [`explicit_moduli`](lean:D5/S3/Analysis/IntervalStreams/RationalArithmetic.explicit_moduli)；求逆各款与逆的收敛模见 [`inverse_laws`](lean:D5/S3/Analysis/IntervalStreams/RationalInverse.inverse_laws) 与 [`inverse_modulus`](lean:D5/S3/Analysis/IntervalStreams/RationalInverse.inverse_modulus)。收敛模在这里是分数写法的函数，不要求在值相等的分数上取同一个值。这八条定义与十一条定理的严格端只用到 `OmegaInit` 与 `OmegaMath`，记录为 `strict_omega.axioms: []`；官方端，定理记有 `propext`，定义为 `[]`。证明写在 OmegaMath 库里，这里的定理逐条套用它们。速率 $2^{-k}$ 的收敛模判据与讲重新编号时所引的声明也是如此。

## 22.6 这个模型装得下什么，装不下什么 {#sec-om-appd-stream-boundary}

运算已经齐备，现在可以给出边界。带初态的转移系统每一步都输出一个区间并进入下一状态，这正是[第十九章](ch19-closed-4096-and-throat42-coinduction.md)中带载荷喉口自函子 $F_O(X)=O\times(\mathbf{1}\sqcup X_{42})$ 在 $O$ 取有理闭区间时的一个余代数：把 $\gamma(s)=(I,s')$ 中的 $s'$ 送进喉口分支，永不进入终止分支。佩尔机器的程序长度固定，走到第 $k$ 步时只需要 $O(k)$ 位来存放 $p_k,q_k$，因为 $q_k<(1+\sqrt2)^{k+1}$。

到这里为止，没有一条定理的陈述需要实数。若愿意在外层使用经典实数，逐级相交就有一个直接的读法：大家套住了同一个数。

::: {.theorem #thm-om-appd-stream-common-real title="逐级相交与公共实数" lean="D5/S3/Analysis/IntervalStreams/CommonReal.overlap_iff_common_real D5/S3/Analysis/IntervalStreams/CommonReal.shrinking_tfae"}
1. 设 $(I_i)_{i\in T}$ 是任意一族保界的有理区间流，指标集 $T$ 不限大小。则对一切 $i,j\in T$（包括 $i=j$）都有 $I_i\sim I_j$，当且仅当存在一个实数属于每一列 $I_i$ 的每一个区间。
2. 设 $J$ 是保界且端点有序的有理区间流。下列三条等价：
   - 对每个有理数 $\varepsilon>0$，$J$ 有某一级宽度小于 $\varepsilon$；
   - 恰有一个实数属于 $J$ 的每一个区间；
   - 对任意两列端点有序的嵌套有理区间流 $I,K$，由 $I\sim J$ 与 $J\sim K$ 可得 $I\sim K$。
:::

::: {.proof}
第 1 款：两两相交加上保界，使任何一个下端点都不超过任何一个上端点，所有下端点的上确界便是公共的实数；反方向直接比较端点。第 2 款：宽度可以任意小时 $J$ 不困住间隙，于是传递；传递时两个不同的公共实数之间会夹着一道被困住的有理间隙，所以公共实数唯一；若宽度始终不小于某个 $\varepsilon>0$，下端点的上确界与它加上 $\varepsilon$ 就是两个公共实数。完整证明由 Lean 内核检查。
:::

这条定理用到经典实数，属于使用标准三公理的外层，与第 22.3 节的严格库结果分开计算。它给出两层意思：保界、端点有序且宽度可以任意小的一列有理流恰好指定一个实数；两列这样的流逐级相交，恰好说明它们指定的是同一个实数。

那么上一节的运算算出的，是不是这些实数的和、积与倒数？是的，而且反过来每个实数都有这样的流。

::: {.theorem #thm-om-appd-stream-regular-reals title="正则有理流与实数的四则运算" lean="D5/S3/Analysis/IntervalStreams/RealArithmetic.regular_streams_are_reals"}
称有理区间流 $I$ **正则**，若它保界、端点有序，并且对每个有理数 $\varepsilon>0$ 都有某一级宽度小于 $\varepsilon$。说实数 $x$ 在 $I$ 中，指 $x$ 属于 $I$ 的每一个区间。则：

1. 每个实数都在某一列正则流中，并且这列流可以取成嵌套的，第 $k$ 级宽度恰为 $2^{-k}$；
2. 每列正则流中恰有一个实数；
3. 设 $I$ 正则，实数 $x$ 在 $I$ 中。则：
   - $-I$ 正则，$-x$ 在 $-I$ 中；
   - $x\ne0$ 当且仅当从某一级起，$I$ 的每一级两端点同为正或同为负；
   - 若 $I$ 每级避零，则 $I^{-1}$ 正则，$x^{-1}$ 在 $I^{-1}$ 中；
4. 设 $I,J$ 正则，实数 $x$ 在 $I$ 中，$y$ 在 $J$ 中。则：
   - $I\sim J$ 当且仅当 $x=y$；
   - $I+J$ 正则，$x+y$ 在 $I+J$ 中；
   - $I\cdot J$ 正则，$xy$ 在 $I\cdot J$ 中。
:::

::: {.proof}
第 1 款取区间 $[\lfloor2^kx\rfloor/2^k,\;(\lfloor2^kx\rfloor+1)/2^k]$，它们一层套一层。第 2 款与 $I\sim J$ 的判据来自 [@thm-om-appd-stream-common-real]。对运算取端点的极限，便知结果流中的实数只能是对应的和、积、负或倒数。上一节已知结果流保界且端点有序，其中的实数既存在又唯一，所以它正则。若 $x\ne0$，取一级宽度小于 $\lvert x\rvert$ 的区间，它已在零的一侧，保界使后面的各级最终留在那一侧。完整证明由 Lean 内核检查。
:::

合起来说，正则有理流按 $\sim$ 归类，恰与全体实数一一对应，流上的加、减、乘算出实数的加、减、乘，除以非零数则先使除数每级避零再求逆（合并一步为 `手工推导`）。流这一侧始终不必造出商集；用来对照的实数取自外层的经典实数。佩尔流的平方可以重读一遍：设 $r$ 是佩尔流中的实数，$r\cdot r$ 便在平方流中；平方流与常值流 $2$ 逐级相交，所以 $r^2=2$，又因 $r\ge1$，$r$ 正是 $\sqrt2$（`手工推导`）。求逆要求从第 $0$ 级起就避零；$x\ne0$ 时先删去开头有限级即可做到（`手工推导`），怎样找到该删几级，定理没有给出程序。它也不谈可计算性。

宽度不趋于零时，运算仍然精确。[`lies_in_operations`](lean:D5/S3/Analysis/IntervalStreams/RealArithmetic.lies_in_operations) 说，两列端点有序且保界的有理流，积（或和）中的实数恰是两列流中各取一个实数所得的积（或和）；取负对任意有理流、求倒数对任意每级避零的有理流，也有同样的对应。

::: {.remark #rem-om-appd-computable-reals title="可计算实数、相等判定与两类被排除的对象（手工推导、文献结果与 MODEL）"}
**装得下的恰是可计算实数（手工推导）。** 称实数 $x$ 可计算，若有程序由 $j$ 算出有理数 $r_j$，使 $\lvert x-r_j\rvert\le2^{-j-1}$。此时令 $I_k$ 为 $[r_j-2^{-j-1},\,r_j+2^{-j-1}]$ 对 $j\le k$ 的交，它含有 $x$，因而非空，并且嵌套、宽度不超过 $2^{-k}$、可由 $k$ 算出。反过来，由 [@thm-om-appd-stream-common-real] 第 2 款，可计算区间流在经典实数里套住唯一一点，取 $r_j=a_{j+1}$ 就说明这一点可计算。再由该定理第 1 款，两列流逐级相交，当且仅当它们套住同一点。所以可计算区间流按 $\sim$ 分类，与可计算实数一一对应。这个“恰”字靠的是宽度趋于零：只要求可计算与嵌套，下面的 $[\Omega_s,1]$ 也会混进来。程序只有可数多个，经典连续统中绝大多数实数因此不在其中。

**不等能查出，相等一般判不了（手工推导，依赖文献结果）。** 若 $I\not\sim J$，逐级检查迟早会碰到不相交的一级。相等却没有通用的判定程序：对任意机器 $M$，在它停机之前令 $Z_k=[0,2^{-k}]$，若它恰在第 $h$ 步停机，则从 $k=h$ 起令 $Z_k=[2^{-h},2^{-h}]$。这是可计算区间流，它与常值零流等价当且仅当 $M$ 永不停机。能判定一切可计算区间流是否等价，就能判定停机问题，而后者不可判定。

**蔡廷常数 $\Omega$ 没有这样的流（文献结果）。** $\Omega$ 是固定的无前缀通用机的停机概率。它可以从下方逼近：把已经停机的程序的权重逐步累加，得到可计算的、单调不减的有理数列 $\Omega_s\to\Omega$。缺的是与之配套、收敛到 $\Omega$ 的可计算上界；$[\Omega_s,1]$ 虽然嵌套，宽度却不趋于零。假如有一列可计算区间流套住 $\Omega$，$\Omega$ 就成为可计算实数，与它的算法随机性矛盾。

**施佩克尔序列没有递归收敛模（文献结果）。** 施佩克尔构造了可计算、有界、单调的有理数列，它的经典极限不是可计算实数。上面的 $\Omega_s$ 也是一例。单调有界在经典实数里足以保证极限存在，却没有交出“走多远才够准”的程序；被排除的是那个极限，不是数列本身，后者每一项都算得出来。本章的定义要求交出收敛模，所以不接受仅凭单调有界就断言极限存在的论断。

**解读的身份（MODEL）。** 把喉口余代数读作“实数”，把展开一级读作“投入一步注意力”，是建构诠释，不是上述论证的结论。
:::

出处如下。可计算实数，以及停机问题这类不可判定性结果的源头，见 A. M. Turing，*On Computable Numbers, with an Application to the Entscheidungsproblem*（1936，*Proc. London Math. Soc.* (2) 42，230–265，[10.1112/plms/s2-42.1.230](https://doi.org/10.1112/plms/s2-42.1.230)），以及随后的 *A Correction*（1938，同刊 43，544–546，[10.1112/plms/s2-43.6.544](https://doi.org/10.1112/plms/s2-43.6.544)）。停机概率 $\Omega$ 及其随机性见 G. J. Chaitin，*A Theory of Program Size Formally Identical to Information Theory*（1975，*J. ACM* 22(3)，329–340，[10.1145/321892.321894](https://doi.org/10.1145/321892.321894)）。无可计算极限的有界单调序列见 E. Specker，*Nicht konstruktiv beweisbare Sätze der Analysis*（1949，*J. Symb. Logic* 14(3)，145–158，[10.2307/2267043](https://doi.org/10.2307/2267043)）。以带收敛模的有理逼近系统地建立实分析，见 E. Bishop，*Foundations of Constructive Analysis*（McGraw-Hill，1967）。

还剩一件没有做完的事。区间流的加法、乘法以及带远离零证据的求逆，数学上早已清楚，毕晓普的书就在有理逼近列上建立了实数的算术。[第 22.5 节](#sec-om-appd-stream-arithmetic)在两个层次上给出了形式化：一般有序环、有序域上的定理建立在 Mathlib 上，用到标准三公理；有理端点的版本在严格端留在 `OmegaInit` 与 `OmegaMath` 之内，运算逐级写出，与 $\sim$ 相容，运算律、收敛模与避零求逆各款齐备，按 [@def-om-appd-interval-stream] 规定的速率重新编号时该取哪一级也已定出，公理记录为 `[]`，官方端记有 `propext`，分数与流都不取商。[@ex-om-appd-stream-square] 是其中最小的一个手算样本。把流读成实数的 [@thm-om-appd-stream-regular-reals] 谈的是经典实数，仍属使用标准三公理的外层。同一严格库内还完成了几步：运算已经落到带起点的机器上，只是编码有限、转移可计算这一条不在定理之内；有理系数多项式在有理端点之间的积分、它在每个两端变号的区间里的一个零点，以及判别式非负的二阶有理矩阵的特征值，都已写成有理区间流（见[第 19.7 节](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-open)）。尚缺的是再往后的部分：机器的编码与转移可计算的形式化证明，在有理点取无理值的函数的积分，端点由流给出的积分，以及任意阶矩阵乃至算子的谱理论，并且都只用流与 $\sim$，在同一严格库内完成。这部分在本书标为 `OPEN`，列在第十九章的 [@prob-om-appd-open-frontiers] 第 2 项。

回头看，两种 $\sqrt2$ 各有分工。需要精确相等、求逆或极值时，用第十二章的有序对，一步到位；需要与别的数比大小，或交给仪器一个读数时，才开动佩尔机器，要几级就展开几级。连接两者的，是同一个等于 $-1$ 的范数。
