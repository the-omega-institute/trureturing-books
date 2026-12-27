# 第二十一章 模 2730 五素数中国剩余环与肢节流 {#sec-om-appd-crt-2730}

[第十三章](ch13-computable-arithmetic-horizon.md)用带余除法与裴蜀恒等式把整数算术写成有限、可终止的构造。本章在一个 12-bit 字的尺度上把这两件工具各用一次：带余除法把整数拆成**肢节**，裴蜀恒等式把一个肢节再拆成五条互不通信的**余数通道**。要回答的问题是：加、减、乘能不能不跨位传递进位？能的话，省下的代价转移到了哪里？数超出一个字时又怎么办？

题材来自姊妹卷[§38.59](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)的算术支柱。12-bit 载体有 $4096$ 个码位，这里只用前 $2730$ 个，即 $\{0,1,\dots,2729\}$，并在上面做模 $2730$ 的加法与乘法。这与[第十九章](ch19-closed-4096-and-throat42-coinduction.md)中仿射映射的复合 $\star$ 只共用编码，不是同一种运算；前 $2730$ 个码位对 $\star$ 甚至不封闭，例如 $2688\star2688=4032$。

## 21.1 进位为什么要跨数位 {#sec-om-appd-carry-chain}

在通常的二进制里比较两次加法：

$$
\begin{aligned}
1111\,1111\,1111_2 + 0 &= 0\,1111\,1111\,1111_2,\\
1111\,1111\,1111_2 + 1 &= 1\,0000\,0000\,0000_2 .
\end{aligned}
$$

两次输入只在加数的最低位上相差 $1$，和的十三位却全部改变，最高位的输出因此依赖最低位的输入。把加数里的 $1$ 换成 $2,4,\dots,2^{11}$ 中的任何一个，最高位同样由 $0$ 变 $1$，所以它依赖加数的每一位。任何正确的加法器都必须让信息从最低位走到最高位。逐位传递要走十二步；超前进位树把这段路折成对数深度，但折不掉依赖本身。这是**非冗余位置进位制**的性质。冗余记数法允许同一个数有多种写法，可以把加法中的进位传播限制在邻近几位之内，代价是比较大小与化回标准写法时仍要付账（`文献结果`，见 [@rem-om-appd-crt-literature]）。

中国剩余的办法是换掉坐标。不记“个位、十位、百位”，改记同一个数除以几个互素模数所得的余数。余数之间没有高低之分，也就没有谁要等谁。

## 21.2 为什么是这五个素数 {#sec-om-appd-five-primes}

模数取自一个指数。固定指数 $12$，问哪些素数 $p$ 满足 $(p-1)\mid 12$。$12$ 的正因数是 $1,2,3,4,6,12$，各加 $1$ 得 $2,3,4,5,7,13$，其中只有 $4$ 不是素数。所以答案恰是 $2,3,5,7,13$（`手工推导`），它们的乘积是

$$
2\cdot 3\cdot 5\cdot 7\cdot 13 = 2730 = 64\cdot 42+42 .
$$

后一个等号说明 $2730$ 的 12-bit 写法是把 6-bit 字 $42=101010_2$ 连写两次，即 $\mathtt{0xAAA}$。

条件 $(p-1)\mid12$ 有直接的算术含义。由费马小定理，对这五个素数中的每一个和任意整数 $n$ 都有 $n^{13}\equiv n\pmod p$，于是

$$
n^{13}\equiv n \pmod{2730}\qquad(n\in\mathbb Z).
$$

而且具有这个性质的自然数模数恰是 $2730$ 的全部因数，$2730$ 是其中最大的（冻结声明 [`thirteenth_power_moduli`](lean:D5/S3/Arith/EuclideanDivision/ThirteenthPowerModulus.thirteenth_power_moduli)，模数 $0$ 也计入考察，此时同余就是相等）。因数显然都行；反过来，设 $g$ 整除所有 $n^{13}-n$。若素数 $p\mid g$，取 $n$ 为模 $p$ 的原根，得 $n^{12}\equiv1$，故 $(p-1)\mid12$；又 $p^{13}-p$ 不被 $p^2$ 整除，所以 $g$ 无平方因子。因此 $g\mid2730$。把 $12$ 换成任意 $k\ge1$，论证一字不改（`手工推导`）：对每个自然数 $g$，$n^{k+1}\equiv n\pmod g$ 对一切整数 $n$ 成立，当且仅当 $g$ 无平方因子且它的每个素因子 $p$ 都满足 $(p-1)\mid k$。$g=0$ 时同余就是相等，而 $0$ 被每个平方数整除，所以两边都不成立，不必另设 $g\ge1$。$k\ge1$ 却不可去：$k=0$ 时同余恒成立，$g=4$ 却有平方因子。论证的两处关键在固定版本的 Mathlib 中各有证明，不计入本书的 Lean 验证：由 $(p-1)\mid k$ 推出模 $p$ 的同余是 [`Int.ModEq.pow_eq_pow`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/FieldTheory/Finite/Basic.lean#L660)；模 $p$ 的非零元全都满足 $x^k=1$ 当且仅当 $(p-1)\mid k$，是 [`FiniteField.forall_pow_eq_one_iff`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/FieldTheory/Finite/Basic.lean#L278) 的素数域情形。

指数为偶数时，这样得到的最大模数还有另一个身份：它是伯努利数的分母。

::: {.theorem #thm-om-appd-bernoulli-denominator title="伯努利数的分母公式" lean="D5/S3/Arith/McKeanTodaPrimes/Result.denominatorFormula"}
对每个整数 $k\ge1$，伯努利数 $B_{2k}$ 写成既约分数时的分母为

$$
\operatorname{den}(B_{2k})=\prod_{\substack{p\text{ 为素数}\\(p-1)\mid 2k}}p .
$$
:::

::: {.proof}
关键是 $B_{2k}$ 与各个 $1/p$（$p$ 为素数且 $(p-1)\mid2k$）之和是整数。因此 $B_{2k}$ 的分母就是这个倒数和的分母；不同素数的倒数相加，通分后分子不被其中任何一个素数整除，没有可约的因子，分母恰是这些素数之积。完整证明由 Lean 内核检查。
:::

取 $2k=12$，右端就是上面的五个素数之积，所以 $\operatorname{den}(B_{12})=2730$，与 $B_{12}=-691/2730$ 相符。

冯·施陶特—克劳森定理的整数性陈述比分母公式多说一层，本书按 `文献结果` 引用，没有对应的冻结声明；固定版本的 Mathlib 另有它的形式化证明 [`vonStaudt_clausen`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/Bernoulli.lean#L663)，不计入本书的 Lean 验证。对每个 $k\ge1$，

$$
B_{2k}+\sum_{\substack{p\text{ 为素数}\\(p-1)\mid 2k}}\frac1p\in\mathbb Z .
$$

$2k=12$ 时可以手算核对：五个倒数通分后分子为 $1365+910+546+390+210=3421$，而 $3421-691=2730$，所以上式左端恰为 $1$。

## 21.3 五条余数通道与五个幂等基元 {#sec-om-appd-idempotent-basis}

::: {.definition #def-om-appd-crt-channels title="余数通道映射"}
令 $M=2730$，$\mathcal P=\{2,3,5,7,13\}$，以 $\mathbb Z_p$ 记 $\mathbb Z/p\mathbb Z$。定义

$$
\Phi:\mathbb Z/M\mathbb Z\longrightarrow
\mathbb Z_2\times\mathbb Z_3\times\mathbb Z_5\times\mathbb Z_7\times\mathbb Z_{13},
\qquad
\Phi(n)=(n\bmod p)_{p\in\mathcal P},
$$

右端按分量做加法与乘法。
:::

因为每个 $p$ 都整除 $M$，$\Phi$ 与代表元的选取无关；取余数与加、减、乘相容，所以 $\Phi$ 是环同态。

整除这个条件不能放宽。拿不整除 $2730$ 的 $4$ 来试：$0$ 与 $2730$ 模 $2730$ 的余数都是 $0$，模 $4$ 的余数却是 $0$ 与 $2$。因此没有任何规则能从模 $2730$ 的余数得出模 $4$ 的余数，连 $4$ 是否整除这个数也判断不了。对任意两个正模数，界线都恰好画在整除上：

::: {.theorem #thm-om-appd-remainder-readout title="一个余数何时决定另一个余数" lean="D5/S3/Arith/EuclideanDivision/DivisibilityObstructions.remainder_determined_iff_dvd D5/S3/Arith/EuclideanDivision/DivisibilityObstructions.zero_remainder_testable_iff_dvd"}
设 $m,d$ 为正整数。下面三件事等价：

1. $d\mid m$；
2. 存在函数 $f:\mathbb N\to\mathbb N$，使得对每个自然数 $t$ 都有 $f(t\bmod m)=t\bmod d$；
3. 存在自然数上的谓词 $A$，使得对每个自然数 $t$，$A(t\bmod m)$ 成立当且仅当 $t\bmod d=0$。
:::

::: {.proof}
若 $d\mid m$，则 $(t\bmod m)\bmod d=t\bmod d$，再取一次余数就得到所求的 $f$ 与 $A$。反过来，$0$ 与 $m$ 模 $m$ 的余数都是 $0$，所以 $f$ 或 $A$ 对二者给出同样的回答；而 $d\mid0$，于是 $d\mid m$。完整证明由 Lean 内核检查。
:::

第 3 款只要求回答“余数是不是零”，比第 2 款要求得少，条件却没有放宽。所引两条声明在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext`。用在素数上，能由模 $2730$ 的余数得出其余数的素模数，恰好就是 $\mathcal P$ 中的五个（由 $2730$ 的素因子分解得出，`手工推导`）。

回到 $\Phi$。真正要解决的是它的反方向：任意给出五个余数，有没有整数 $n$ 恰好给出它们，在模 $2730$ 下有几个？这个问题对任意有限个模数都有完整答案。

::: {.theorem #thm-om-appd-crt-gluing title="有限族同余的粘合" lean="D5/S3/Arith/EuclideanDivision/CongruenceSystems.finite_gluing"}
设 $I$ 为有限指标集，对每个 $i\in I$ 给定自然数模数 $m_i$ 与整数 $a_i$，其中 $\mathbb Z/0\mathbb Z$ 理解为 $\mathbb Z$。则：

1. 若 $m_i$ 两两互素，则存在唯一的 $z\in\mathbb Z/\bigl(\prod_{i\in I}m_i\bigr)\mathbb Z$，它在每个 $\mathbb Z/m_i\mathbb Z$ 中的像都等于 $a_i$ 的剩余类；
2. 不设互素条件，下面两件事等价：对一切 $i,j\in I$ 有 $a_i\equiv a_j\pmod{\gcd(m_i,m_j)}$；存在整数 $x$，使得对每个整数 $y$，“$y\equiv a_i\pmod{m_i}$ 对一切 $i\in I$ 成立”当且仅当 $y\equiv x\pmod{\operatorname{lcm}_{i\in I}m_i}$；
3. $m_i$ 全不为零，当且仅当对每个整数 $x$ 都存在整数 $y\ne x$，使 $y\equiv x\pmod{m_i}$ 对一切 $i\in I$ 成立。
:::

::: {.proof}
互素时，模 $\prod_im_i$ 的剩余环经取余数同构于各 $\mathbb Z/m_i\mathbb Z$ 之积，余数组的原像就是所求的唯一剩余类。一般情形先处理两个模数：余数在最大公约数上一致时，两条同余式粘成模最小公倍数的一条；再逐个并入其余模数，相容条件由 $\gcd$ 对 $\operatorname{lcm}$ 的分配律保持。最后，模数全不为零时，给 $x$ 加上全体模数之积，余数不变而整数已经不同；若有 $m_i=0$，这一条同余就是相等，迫使 $y=x$。完整证明由 Lean 内核检查。
:::

第 1 款用在本章的五个素数上，说明 $\Phi$ 既单又满。模数非零时，这个剩余类在 $0\le n<\prod_im_i$ 中有唯一代表（[`unique_solution_below_product`](lean:D5/S3/Arith/EuclideanDivision/CongruenceSystems.unique_solution_below_product)），所以每组余数恰对应一个有界的自然数。要让每一组余数都有解，互素不可少：这件事成立，当且仅当模数两两互素（[`every_choice_solvable_iff`](lean:D5/S3/Arith/EuclideanDivision/CongruenceSystems.every_choice_solvable_iff)）。

模数不互素时，第 2 款说明哪些余数组仍有解：$x\equiv1\pmod4$ 与 $x\equiv3\pmod6$ 在 $\gcd(4,6)=2$ 上一致，解恰为 $x\equiv9\pmod{12}$。只要模数全不为零，相容的余数组在 $0\le n<\operatorname{lcm}_im_i$ 中恰有一个解（[`unique_solution_below_lcm`](lean:D5/S3/Arith/EuclideanDivision/CongruenceSystems.unique_solution_below_lcm)），这里就是 $9$。第 3 款提醒读者，余数只认剩余类，不认具体是哪一个整数；[后文](#sec-om-appd-crt-cost)察觉不到溢出，根源就在这里。这条定理与本节以下行内所引的声明在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext`。

知道恰有一个 $n$ 之后，还要把它算出来。办法是先造五个“开关” $e_p$，使 $e_p$ 在通道 $p$ 上读作 $1$，在其余四条通道上读作 $0$。有了开关，任何余数组都由 $\sum_p r_pe_p$ 给出。

开关来自裴蜀恒等式。整数 $M/p$ 是其余四个素数之积，所以在那四条通道上已经是 $0$，并与 $p$ 互素。由 [@thm-ch13-bezout-identity] 取整数 $x_p,y_p$ 使 $(M/p)x_p+p\,y_p=1$，再令 $e_p=(M/p)x_p$，它在通道 $p$ 上就读作 $1$。逐个算出来：

| $p$ | $M/p$ | $(M/p)\bmod p$ | $x_p$ | 裴蜀证书 | $e_p$ |
| :---: | ---: | :---: | :---: | :--- | ---: |
| $2$ | $1365$ | $1$ | $1$ | $1365\cdot1-2\cdot682=1$ | $1365$ |
| $3$ | $910$ | $1$ | $1$ | $910\cdot1-3\cdot303=1$ | $910$ |
| $5$ | $546$ | $1$ | $1$ | $546\cdot1-5\cdot109=1$ | $546$ |
| $7$ | $390$ | $5$ | $3$ | $390\cdot3-7\cdot167=1$ | $1170$ |
| $13$ | $210$ | $2$ | $7$ | $210\cdot7-13\cdot113=1$ | $1470$ |

前三行的 $M/p$ 碰巧已经余 $1$，后两行才需要乘上 $3$ 与 $7$ 校正。

::: {.example #ex-om-appd-crt-ring-iso title="模 2730 的五通道环同构与幂等基元"}
[@def-om-appd-crt-channels] 中的 $\Phi$ 是环同态，由 [@thm-om-appd-crt-gluing] 第 1 款又是双射，所以是环同构。其逆映射为

$$
\Phi^{-1}(r_2,r_3,r_5,r_7,r_{13})
\equiv 1365r_2+910r_3+546r_5+1170r_7+1470r_{13}\pmod{2730},
$$

因为右端在通道 $p$ 上恰读作 $r_p$。

记 $(e_2,e_3,e_5,e_7,e_{13})=(1365,910,546,1170,1470)$，则在模 $2730$ 下

$$
e_p^2\equiv e_p,\qquad
e_pe_q\equiv0\quad(p\ne q),\qquad
\sum_{p\in\mathcal P}e_p=5461\equiv1 .
$$

核对很短：$e_p$ 被 $M/p$ 整除而 $e_p-1$ 被 $p$ 整除，所以 $e_p(e_p-1)$ 被 $M$ 整除；$p\ne q$ 时 $e_pe_q$ 被 $(M/p)(M/q)$ 整除，后者是 $M$ 的倍数；$5461=2\cdot2730+1$。

环同构、逆映射的公式与三条同余式都有冻结声明（[`five_channel_ring_isomorphism`](lean:D5/S3/Arith/EuclideanDivision/FiveResidueChannels.five_channel_ring_isomorphism)、[`residues_iff_combination`](lean:D5/S3/Arith/EuclideanDivision/FiveResidueChannels.residues_iff_combination)、[`five_switches_are_orthogonal_idempotents`](lean:D5/S3/Arith/EuclideanDivision/FiveResidueChannels.five_switches_are_orthogonal_idempotents)）。声明以整数及其同余关系写出，代替剩余类环。
:::

换成任意有限多个两两互素的模数，同样的话仍然成立。取余数是环同构（[`channel_ring_isomorphism`](lean:D5/S3/Arith/EuclideanDivision/ResidueChannelRing.channel_ring_isomorphism)）；开关总是存在，任取一组开关 $e_i$，余数为 $a_i$ 的整数恰是模 $\prod_im_i$ 同余于 $\sum_ia_ie_i$ 的那些（[`switches_invert_channels`](lean:D5/S3/Arith/EuclideanDivision/ResidueChannelRing.switches_invert_channels)）；这些开关在同一模数下各自幂等，两两之积为 $0$，总和为 $1$（[`switches_are_orthogonal_idempotents`](lean:D5/S3/Arith/EuclideanDivision/ResidueChannelRing.switches_are_orthogonal_idempotents)）。

《孙子算经》的“物不知数”是同一办法最早的著名算例：三三数之剩二，五五数之剩三，七七数之剩二。模 $105$ 的三个开关是 $70,21,15$，于是

$$
2\cdot70+3\cdot21+2\cdot15=233\equiv23\pmod{105}.
$$

模 $2730$ 只是把三个开关换成五个。

## 21.4 三组算例：各算各的，再拼回来 {#sec-om-appd-crt-worked}

::: {.example #ex-om-appd-crt-three-pairs title="三对整数的模 2730 加法与乘法（手工推导）"}
余数组一律按 $(2,3,5,7,13)$ 的次序书写。加、乘都在每条通道内单独完成，最后一步才用 [@ex-om-appd-crt-ring-iso] 重构。

| 数对 $(a,b)$ | $\Phi(a)$ | $\Phi(b)$ | 通道内的和 | 通道内的积 |
| :---: | :---: | :---: | :---: | :---: |
| $(42,65)$ | $(0,0,2,0,3)$ | $(1,2,0,2,0)$ | $(1,2,2,2,3)$ | $(0,0,0,0,0)$ |
| $(1365,1999)$ | $(1,0,0,0,0)$ | $(1,1,4,4,10)$ | $(0,1,4,4,10)$ | $(1,0,0,0,0)$ |
| $(777,2026)$ | $(1,0,2,0,10)$ | $(0,1,1,3,11)$ | $(1,1,3,3,8)$ | $(0,0,2,0,6)$ |

把和拼回去：

$$
\begin{aligned}
1365+2\cdot910+2\cdot546+2\cdot1170+3\cdot1470&=11027\equiv\mathbf{107},\\
910+4\cdot546+4\cdot1170+10\cdot1470&=22474\equiv\mathbf{634},\\
1365+910+3\cdot546+3\cdot1170+8\cdot1470&=19183\equiv\mathbf{73}.
\end{aligned}
$$

三个积分别拼回 $\mathbf0$、$\mathbf{1365}$ 和 $2\cdot546+6\cdot1470=9912\equiv\mathbf{1722}$。

直接相加、相乘再取余，得到同样的结果：

$$
\begin{aligned}
42+65&=107, & 42\cdot65&=2730=1\cdot2730+0,\\
1365+1999&=3364=2730+634, & 1365\cdot1999&=2728635=999\cdot2730+1365,\\
777+2026&=2803=2730+73, & 777\cdot2026&=1574202=576\cdot2730+1722.
\end{aligned}
$$

减法同理。例如 $42-65$ 的通道差是 $(1,1,2,5,3)$，重构得 $13627\equiv2707=2730-23$。
:::

::: {.figure src="ch21-crt-five-channels"}
**五条通道各算各的，再拼回同一个数。** 图中是 [@ex-om-appd-crt-three-pairs] 第三行的加法。$777$ 与 $2026$ 经 [@def-om-appd-crt-channels] 拆进五条通道；每条通道的一圈点是余数，$0$ 在最上方，从空心点（$777$ 的余数）出发，沿青色箭头顺时针走 $2026$ 的余数那么多步，落在青色点上。模 $2$ 通道走零步，两点重合。五个落点乘以各自的开关再相加（[@ex-om-appd-crt-ring-iso]），得 $19183\equiv73\pmod{2730}$，与直接相加后取余相同。
:::

第二行可以不算就看出答案。$1365=e_2$ 是通道 $2$ 的开关，乘以 $1999$ 只读出 $1999$ 的奇偶性，所以积必是 $1365$ 或 $0$；$1999$ 是奇数，积就是 $1365$。

三对数都可以在姊妹卷 §38.59 的[五枚齿轮实验卡](https://books.trureturing.org/quantum-geometry/viz/closed-4096-math-pillars-reconstruction-sandbox/?preset=crt-2730-five-prime-carryfree-gears&lang=zh)上逐个对照，那里的每枚齿轮同时用两根指针标出和与积。

对全部 $2730^2=7{,}452{,}900$ 个有序对逐一比较“先算后取通道”与“先取通道后算”，加、减、乘三种运算无一不符（`NUM`）。这个穷举只是对 [@ex-om-appd-crt-ring-iso] 的独立复核；定理本身不依赖它。

## 21.5 省下的代价去了哪里 {#sec-om-appd-crt-cost}

在余数坐标里，每条通道最宽 $4$ 位，输出的任何一位最多读两个输入的 $8$ 位；这里不存在横跨整个字的进位链。通道内部仍有小范围的进位与约化，“零进位”只指**通道之间**没有进位。

代价转移到了三处。

第一是**比较大小**。$1365$ 与 $1366$ 相邻，余数组却是 $(1,0,0,0,0)$ 与 $(0,1,1,1,1)$，五条通道全部不同。余数组不按大小排列，逐通道对照判断不出谁大谁小；要比较，就得先把五个余数合起来换算成有大小次序的写法，例如重构出整数。

第二是**察觉溢出**。$1365+1999=3364$ 与 $634$ 的余数组完全一样，仅凭五条结果通道看不出这次加法是否达到或超过 $2730$。只读两个加数的一部分通道也不行。设两个加数都小于 $2730$，读到的余数能判定它们的和是否达到或超过 $2730$，当且仅当读到的通道之积不小于 $2730$（[`overflow_is_readable_iff`](lean:D5/S3/Arith/Coding/ResidueWordRedundancy.overflow_is_readable_iff)），也就是五条全读。反例很具体（[`partial_reading_misses_overflow`](lean:D5/S3/Arith/Coding/ResidueWordRedundancy.partial_reading_misses_overflow)）：设读到的通道之积为 $P<2730$，则 $0$ 与 $P$ 在这些通道上读数相同，可是分别加上 $2730-P$ 后，前者没有越界，后者恰好越界。

第三是**检错能力**。五条通道恰好够用，没有冗余：少掉任何一条，就有两个数分不清。一般地，一组正模数的余数能分清 $0,\dots,N-1$，当且仅当 $N$ 不超过它们的最小公倍数（[`separates_iff_lcm`](lean:D5/S3/Arith/EuclideanDivision/ResidueWindows.separates_iff_lcm)）；这个界能换成模数之积，当且仅当模数两两互素（[`coprime_iff_window_is_product`](lean:D5/S3/Arith/EuclideanDivision/ResidueWindows.coprime_iff_window_is_product)）。不同素数的幂便是如此（[`prime_power_window_iff`](lean:D5/S3/Arith/EuclideanDivision/ResidueWindows.prime_power_window_iff)），五个素数是指数全为 $1$ 的情形。另一方面，任何一条的余数错成同一通道的另一个余数，得到的必是另一个合法数的余数词（[`single_change_is_a_word`](lean:D5/S3/Arith/Coding/ResidueWordRedundancy.single_change_is_a_word)），因为每一种余数组合都已对应一个数。下面的定理对一般的互素模数给出相应的精确计数与最小距离。本节所引的声明在严格端都只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext`。

::: {.theorem #thm-om-appd-crt-no-redundancy title="满量程余数码的盲通道数与最小距离" lean="D5/S3/Arith/Coding/ResidueWordRedundancy.blind_selections_and_distance"}
设自然数模数 $m_0,m_1,\dots,m_{n-1}$ 两两互素，$M=\prod_{i<n}m_i>1$。对 $0\le x<M$ 记余数词 $w(x)=(x\bmod m_i)_{i<n}$。则：

1. 满足 $\prod_{i\in A}m_i<M$ 的指标子集 $A$ 中，元素个数的最大值恰为 $n-1$；
2. 不同的 $x,y\in\{0,\dots,M-1\}$ 的余数词之间，汉明距离的最小值恰为 $1$；
3. $w$ 在 $\{0,\dots,M-1\}$ 上是单射；
4. 存在 $0\le x<y<M$，使 $w(x)$ 与 $w(y)$ 恰在一个坐标上不同。
:::

任选一部分通道，它们不能把 $\{0,\dots,M-1\}$ 中的数全部分清，当且仅当所选模数之积小于 $M$（[`selection_is_blind_iff`](lean:D5/S3/Arith/Coding/ResidueWordRedundancy.selection_is_blind_iff)）。用本章的五个素数看：删去通道 $13$，剩下四条通道的积只有 $210$，于是 $0$ 与 $210$ 不可区分；而 $0$ 与 $1365$ 的余数词只在通道 $2$ 上不同，这条通道翻转一位，$0$ 就变成 $1365$，没有任何迹象。若以“是否为某个小于 $N$ 的数的余数词”作检验，那么有余数词通不过，当且仅当 $N$ 小于全部模数之积（[`every_word_passes_iff`](lean:D5/S3/Arith/Coding/ResidueWordRedundancy.every_word_passes_iff)）。要检错，必须缩小所用的数值范围，或另加通道而不扩大范围。

## 21.6 哪些数可以做除法 {#sec-om-appd-crt-units}

除法也逐通道进行，但要求除数在每条通道上都不为零。这样的除数有多少，由欧拉函数计数：$\varphi(n)$ 是 $0,1,\dots,n-1$ 中与 $n$ 互素的数的个数（[`totient_counts_coprime_numbers`](lean:D5/S3/Factorization/PrimeExponents/SquarefreeTotient.totient_counts_coprime_numbers)）。$n$ 无平方因子时，它就是各素数通道上非零余数个数之积，而且只有这时如此。这条计数与下面定理所引的声明在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext`。

::: {.theorem #thm-om-appd-squarefree-totient title="无平方因子数的欧拉函数" lean="D5/S3/Factorization/PrimeExponents/SquarefreeTotient.squarefree_iff_totient_is_product"}
正整数 $d$ 无平方因子，当且仅当

$$
\varphi(d)=\prod_{\substack{p\text{ 为素数}\\p\mid d}}(p-1).
$$
:::

::: {.proof}
一般的欧拉函数满足 $\varphi(d)\prod_{p\mid d}p=d\prod_{p\mid d}(p-1)$。右边的 $\prod_{p\mid d}(p-1)$ 不为零，所以 $\varphi(d)$ 等于它，当且仅当 $d=\prod_{p\mid d}p$，也就是 $d$ 无平方因子。完整证明由 Lean 内核检查。
:::

取 $d=2730$，得 $\varphi(2730)=1\cdot2\cdot4\cdot6\cdot12=576$（`手工推导`）。用通道的话说，由 [@ex-om-appd-crt-ring-iso]，一个元素可逆当且仅当它的五个余数都非零，而通道 $p$ 恰有 $p-1$ 个非零余数。

举一个求逆的例子（`手工推导`）。$1999$ 的余数组是 $(1,1,4,4,10)$，无零分量；逐通道求逆得 $(1,1,4,2,4)$，重构为 $1365+910+4\cdot546+2\cdot1170+4\cdot1470=12679\equiv1759$。核对：$1999\cdot1759=3516241=1288\cdot2730+1$。

反过来，$42=2\cdot3\cdot7$ 与 $65=5\cdot13$ 各有零通道，而且零通道正好互补，所以 $42\cdot65\equiv0$。$\mathbb Z/2730\mathbb Z$ 是五个域的乘积，本身不是域。

## 21.7 装不下时再取一节 {#sec-om-appd-limb-expansion}

$2730$ 以内的事到此为止。更大的数回到带余除法：以 $B=2730$ 为底，余数留作一个**肢节**，商交给下一节。

::: {.remark #rem-om-appd-limb-expansion title="肢节展开的步数、重构与唯一性"}
设自然数 $B\ge2$、$N>0$。令 $q_0=N$，$\ell_i=q_i\bmod B$，$q_{i+1}=\lfloor q_i/B\rfloor$，并记

$$
K=\lfloor\log_BN\rfloor+1 .
$$

则 $q_i>0$ 当且仅当 $i<K$，所以展开恰经 $K$ 步终止，$K$ 也是满足 $B^{K-1}\le N<B^K$ 的唯一自然数（冻结声明 [`digit_count`](lean:D5/S3/Arith/EuclideanDivision/BaseExpansion.digit_count)）；每节满足 $0\le\ell_i<B$，最高节 $\ell_{K-1}\ne0$，并且

$$
\sum_{i=0}^{K-1}\ell_iB^i=N .
$$

各节的范围、最高节非零与这条重构式是冻结声明 [`digits_reconstruct`](lean:D5/S3/Arith/EuclideanDivision/BaseExpansion.digits_reconstruct)。满足 $0\le\ell_i<B$ 且最高节非零的写法只有这一种（冻结声明 [`expansion_unique`](lean:D5/S3/Arith/EuclideanDivision/BaseExpansion.expansion_unique)，它把下面 $N=0$ 的约定也计入）。$N=0$ 单独约定：输出一个肢节 $0$ 后停止。

理由如下。对 $i$ 归纳得 $q_i=\lfloor N/B^i\rfloor$；它为正当且仅当 $B^i\le N$，即 $i\le\lfloor\log_BN\rfloor$，这给出步数。每一步都有 $q_i=\ell_i+Bq_{i+1}$，从 $q_0=N$ 逐层代入直到 $q_K=0$，即得重构式；在 $i=K-1$ 处它给出 $\ell_{K-1}=q_{K-1}>0$。唯一性也由带余除法得到：任何这样的写法，最低节只能是 $N\bmod B$，其余各节写出 $\lfloor N/B\rfloor$；对商重复这一论证，各节逐一被确定，并在商首次为 $0$ 时同时结束。
:::

::: {.example #ex-om-appd-limb-worked title="十的六次方与十的十二次方的肢节（手工推导）"}
由 $10^6=366\cdot2730+820$ 得肢节 $(\ell_0,\ell_1)=(820,366)$，恰两节，与 $2730\le10^6<2730^2$ 相符。

对 $10^{12}$ 连除四次：

$$
\begin{aligned}
10^{12}&=366300366\cdot2730+820,\\
366300366&=134175\cdot2730+2616,\\
134175&=49\cdot2730+405,\\
49&=0\cdot2730+49 .
\end{aligned}
$$

肢节为 $(820,2616,405,49)$，恰四节，与 $2730^3=20{,}346{,}417{,}000\le10^{12}<2730^4$ 相符。

两个数的最低肢节都是 $820$，这不是巧合。$10^6$ 的余数组是 $(0,1,0,1,1)$，所以 $820\equiv e_3+e_7+e_{13}=3550-2730$ 是幂等元，$10^6$ 的每个正整数次幂都余 $820$。
:::

余数通道与肢节可以叠用，但跨肢节时进位又回来了。计算 $1365+1999$ 时，最低肢节是 $634$，还要向下一节送出进位 $1$；[上文](#sec-om-appd-crt-cost)已经说明，这个 $1$ 不能从五条结果通道直接读出，必须比较大小或另存信息。准确的说法是：**肢节之内加、减、乘没有跨通道进位；肢节之间仍有进位。**

::: {.viz src="omega-word-stream-lab" preset="five-rings-one-carry" height="520"}
**五个环照样拼回 $634$，越过 $2730$ 的那一圈只记在下面的尺上。** 每个环是一条余数通道，空心点是 $1365$ 的余数，青色弧是加上 $1999$ 时走过的步数（整圈略去）。尺上灰色是 $1365$，青色与品红合起来是 $1999$，品红是越过一节的 $634$。五个环的读数与直接写 $634$ 时完全相同，进位 $1$ 要另记（`NUM`）。拖动琥珀色的和，可以看它越过 $2730$ 的一刻。
:::

把本章走过的路连起来，从 $777+2026$ 的五条通道一直看到 $10^{12}$ 的四节，见下面的影片。

::: {.film src="one-lap-past-2730"}
**五只钟照样把余数拼回 $73$，越过 $2730$ 的那一圈要另开一节来记。** 影片把 $777$ 与 $2026$ 拆到刻度为 $2,3,5,7,13$ 的五只钟上：空心点是 $777$ 的余数，青色弧是加上 $2026$ 的余数时走过的步数，落点依次读作 $1,1,3,3,8$。余数乘以各自的开关再相加，得 $19183=7\cdot2730+73$；绿色标签只在说到一般模数的粘合定理（[@thm-om-appd-crt-gluing] 第 1 款）时亮起。随后的长尺上，品红的 $73$ 越过了琥珀色的 $2730$ 线，而 $73$ 与 $2803$ 在五只钟上的读数完全相同，所以那一圈写进下一节。末段把 $10^{12}$ 连除四次，得到肢节 $820,2616,405,49$。片中数字都是屏幕上的计算（`NUM`）。
:::

::: {.remark #rem-om-appd-limb-coalgebra title="肢节余代数与潜无穷读法（MODEL）"}
把“输出一节，然后停止或继续”写成一个映射。取输出集 $O=\{0,\dots,2729\}$ 与第十九章中的自函子 $F_O(X)=O\times(\mathbf1\sqcup X_{42})$，定义

$$
\gamma(N)=
\begin{cases}
(N\bmod2730,\ \mathrm{inl}(*)), & \lfloor N/2730\rfloor=0,\\
(N\bmod2730,\ \mathrm{inr}(\lfloor N/2730\rfloor)), & \lfloor N/2730\rfloor>0 .
\end{cases}
$$

它是一个 $F_O$-余代数。由 [@rem-om-appd-limb-expansion]，从任一给定的 $N$ 出发，第二分支只走有限次；$N>0$ 时共输出 $\lfloor\log_{2730}N\rfloor+1$ 节。把第二分支读作“穿过 $42$ 喉口唤醒下一个子胞”，是本书的模型语言（`MODEL`）。

由此得到的是一种**潜无穷**读法：每个具体的数只动用有限节，节数没有预先规定的上限，需要时总能再取一节；任何时刻都没有一张写满全部自然数的表。这一读法有清楚的边界。$\gamma$ 的状态仍取自自然数类型，[@rem-om-appd-limb-expansion] 也是对每个 $N$ 陈述的全称命题；它由归纳法证明，不需要先承认已完成的无穷集合，但同样是 ZFC 中的定理。肢节展开因此示范了怎样只用有限步骤处理任意大的数，并没有否证实无穷，也没有消去自然数这个概念。
:::

## 21.8 阿代尔乘积的一个有限窗口 {#sec-om-appd-adelic-window}

[第十四章](ch14-adelic-closure-and-hurwitz-primes.md)同时用全部素数的尺子量一个有理数。模 $2730$ 只装了其中五把尺，而且每把只刻了第一格。

对非零整数 $n$ 与 $p\in\mathcal P$，通道 $p$ 读作 $0$ 当且仅当 $p\mid n$，即 $\lvert n\rvert_p<1$。所以 $n$ 模 $2730$ 可逆，当且仅当五个 $\lvert n\rvert_p$ 都等于 $1$（`手工推导`）。下面几个数足以看出这个窗口能看见什么、漏掉什么：

- $n=42$：通道 $2,3,7$ 读作零，恰对应 $\lvert42\rvert_2=\tfrac12$、$\lvert42\rvert_3=\tfrac13$、$\lvert42\rvert_7=\tfrac17$，它们与平直绝对值 $42$ 相乘得 $1$。
- $n=2$ 与 $n=2732=2^2\cdot683$：两者相差 $2730$，余数组都是 $(0,2,2,2,2)$，而 $\lvert2\rvert_2=\tfrac12$、$\lvert2732\rvert_2=\tfrac14$。窗口只能看出 $2$ 是否整除 $n$，定不出整除的阶数。
- $n=31$：余数组 $(1,1,1,3,5)$ 无零分量，五个范数全为 $1$；真正与 $31$ 配平的 $\lvert31\rvert_{31}=\tfrac1{31}$ 落在窗口之外。

窗口的边界可以准确写出。取 $m=2730$，[@thm-om-appd-remainder-readout] 说明，对正整数 $d$，只凭自然数 $n$ 模 $2730$ 的余数能判定 $d$ 是否整除 $n$，当且仅当 $d\mid2730$。五个余数与模 $2730$ 的余数又互相决定（[@ex-om-appd-crt-ring-iso]），所以只凭五个余数能判定 $d\mid n$，同样当且仅当 $d\mid2730$（两步合起来为 `手工推导`）。看得出 $2\mid n$ 与 $42\mid n$，看不出 $4\mid n$ 与 $31\mid n$。

::: {.remark #rem-om-appd-adelic-window title="有限特例与阿代尔陈述之间的界线"}
设 $\widehat{\mathbb Z}=\prod_p\mathbb Z_{(p)}^\wedge$ 为全体 $p$-进整数环 $\mathbb Z_{(p)}^\wedge$ 之积，其中 $p$ 遍历一切素数。标准事实（`文献结果`）给出 $\widehat{\mathbb Z}/2730\widehat{\mathbb Z}\cong\mathbb Z/2730\mathbb Z$，再由 [@ex-om-appd-crt-ring-iso] 分成五个有限域。在这个意义下，五通道环是有限阿代尔整环的一个有限商。

它与乘积公式 [@thm-ch14-adelic-product-formula] 的关系只到类比与局部对应为止。乘积公式还需要平直绝对值、全部素数以及每个素数的完整整除阶数，五个余数不含这些信息，不能推出它；反过来，[@ex-om-appd-crt-ring-iso] 只需带余除法、裴蜀恒等式与元素计数，也不依赖它。
:::

::: {.remark #rem-om-appd-crt-literature title="文献归属与证据分层（文献结果）"}
两两互素模数的同余组见《孙子算经》卷下第 26 题“物不知数”；一般解法及本章所用的重构系数见 C. F. Gauss，*Disquisitiones Arithmeticae*，Fleischer，1801，第 36 条，[10.5479/sil.324926.39088000932822](https://doi.org/10.5479/sil.324926.39088000932822)。伯努利数分母的定理见 K. G. C. von Staudt，“Beweis eines Lehrsatzes, die Bernoullischen Zahlen betreffend”，*J. Reine Angew. Math.* **21**，372–374，1840，[10.1515/crll.1840.21.372](https://doi.org/10.1515/crll.1840.21.372)，以及 T. Clausen，“Theorem”，*Astron. Nachr.* **17**，351–352，1840，[10.1002/asna.18400172204](https://doi.org/10.1002/asna.18400172204)。用余数坐标做机器算术见 H. L. Garner，“The Residue Number System”，*IRE Trans. Electron. Comput.* **EC-8**(2)，140–147，1959，[10.1109/TEC.1959.5219515](https://doi.org/10.1109/TEC.1959.5219515)；进位传播受限的冗余记数法见 A. Avizienis，“Signed-Digit Number Representations for Fast Parallel Arithmetic”，*IRE Trans. Electron. Comput.* **EC-10**(3)，389–400，1961，[10.1109/TEC.1961.5219227](https://doi.org/10.1109/TEC.1961.5219227)。

潜无穷与实无穷的区分可追溯到亚里士多德《物理学》第三卷；反对把无穷大量当作已完成之物来用，见 Gauss 1831 年 7 月 12 日致 H. C. Schumacher 的信（*Briefwechsel zwischen C. F. Gauss und H. C. Schumacher*，C. A. F. Peters 编，第 2 卷，第 396 号，268–271，Altona，1860）。那封信反驳的是一个借助无穷大三角形的平行线论证，谈的不是集合论。本章对潜无穷的使用是 `MODEL` 读法，不把它归给上述算术文献。
:::

本章处理的都是整数，每次展开都会停止。下一章[佩尔嵌套区间流与可计算实数](ch22-pell-interval-streams.md#sec-om-appd-pell-streams)转向不会停止的展开：每一步仍是有限的有理算术，输出的区间却一层套一层地收缩。
