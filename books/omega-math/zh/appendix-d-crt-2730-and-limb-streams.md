# 模 2730 五素数中国剩余环与肢节流 {#sec-om-appd-crt-2730}

[第十三章](ch13-computable-arithmetic-horizon.md)用带余除法与裴蜀恒等式把整数算术写成有限、可终止的构造。本节在一个 12-bit 字的尺度上把这两件工具各用一次：带余除法把整数拆成**肢节**，裴蜀恒等式把一个肢节再拆成五条互不通信的**余数通道**。要回答的问题是：加、减、乘能不能不跨位传递进位？能的话，省下的代价转移到了哪里？数超出一个字时又怎么办？

题材来自姊妹卷[§38.59](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)的算术支柱。12-bit 载体有 $4096$ 个码位，这里只用前 $2730$ 个，即 $\{0,1,\dots,2729\}$，并在上面做模 $2730$ 的加法与乘法。这与[附录 D 总览](appendix-d.md)中仿射映射的复合 $\star$ 是同一批码字上的两种不同运算，不可混用。

## 进位为什么要跨数位 {#sec-om-appd-carry-chain}

在通常的二进制里比较两次加法：

$$
\begin{aligned}
1111\,1111\,1111_2 + 0 &= 0\,1111\,1111\,1111_2,\\
1111\,1111\,1111_2 + 1 &= 1\,0000\,0000\,0000_2 .
\end{aligned}
$$

两次输入只在加数的最低位上相差 $1$，和的十三位却全部改变。所以最高位的输出确实依赖全部低位的输入，任何正确的加法器都必须让信息从最低位走到最高位。逐位传递要走十二步；超前进位树把这段路折成对数深度，但折不掉依赖本身。这是**非冗余位置进位制**的性质。冗余记数法允许同一个数有多种写法，可以把加法中的进位传播限制在邻近几位之内，代价是比较大小与化回标准写法时仍要付账（`文献结果`，见 [@rem-om-appd-crt-literature]）。

中国剩余的办法是换掉坐标。不记“个位、十位、百位”，改记同一个数除以几个互素模数所得的余数。余数之间没有高低之分，也就没有谁要等谁。

## 为什么是这五个素数 {#sec-om-appd-five-primes}

模数取自一个指数。固定指数 $12$，问哪些素数 $p$ 满足 $(p-1)\mid 12$。

::: {.theorem #thm-om-appd-von-staudt-primes title="指数 12 的冯·施陶特素数" lean="PENDING/P2a"}
设 $p$ 为素数。则

$$
(p-1)\mid 12 \quad\Longleftrightarrow\quad p\in\{2,3,5,7,13\},
$$

并且

$$
2\cdot 3\cdot 5\cdot 7\cdot 13 = 2730 = 64\cdot 42+42 .
$$
:::

::: {.proof}
$12$ 的正因数是 $1,2,3,4,6,12$，各加 $1$ 得 $2,3,4,5,7,13$，其中只有 $4$ 不是素数。乘积直接相乘即得。完整证明由 Lean 内核检查。
:::

等式 $2730=64\cdot42+42$ 说明 $2730$ 的 12-bit 写法是把 6-bit 字 $42=101010_2$ 连写两次，即 $\mathtt{0xAAA}$。

条件 $(p-1)\mid12$ 有直接的算术含义（`手工推导`）。由费马小定理，对这五个素数中的每一个和任意整数 $n$ 都有 $n^{13}\equiv n\pmod p$，于是

$$
n^{13}\equiv n \pmod{2730}\qquad(n\in\mathbb Z).
$$

而且 $2730$ 是具有这个性质的最大模数。设 $g$ 整除所有 $n^{13}-n$。若素数 $p\mid g$，取 $n$ 为模 $p$ 的原根，得 $n^{12}\equiv1$，故 $(p-1)\mid12$；又 $p^{13}-p$ 不被 $p^2$ 整除，所以 $g$ 无平方因子。因此 $g\mid2730$。

同一组素数也出现在伯努利数 $B_{12}=-691/2730$ 的分母里。冯·施陶特—克劳森定理（`文献结果`，未在本书形式化）说：对每个正偶数 $2m$，

$$
B_{2m}+\sum_{(p-1)\mid 2m}\frac1p\in\mathbb Z,
\qquad\text{从而}\qquad
\operatorname{den}(B_{2m})=\prod_{(p-1)\mid 2m}p .
$$

$2m=12$ 时可以手算核对：五个倒数通分后分子为 $1365+910+546+390+210=3421$，而 $3421-691=2730$，所以上式左端恰为 $1$。

## 五条余数通道与五个幂等基元 {#sec-om-appd-idempotent-basis}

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

因为每个 $p$ 都整除 $M$，$\Phi$ 与代表元的选取无关；取余数与加、减、乘相容，所以 $\Phi$ 是环同态。真正要解决的是反方向：给出五个余数，怎样找回 $n$？答案是先造五个“开关” $e_p$，使 $e_p$ 在通道 $p$ 上读作 $1$，在其余四条通道上读作 $0$。有了开关，任何余数组都由 $\sum_p r_pe_p$ 给出。

开关来自裴蜀恒等式。整数 $M/p$ 是其余四个素数之积，所以在那四条通道上已经是 $0$，并与 $p$ 互素。由 [@thm-ch13-bezout-identity] 取整数 $x_p,y_p$ 使 $(M/p)x_p+p\,y_p=1$，再令 $e_p=(M/p)x_p$，它在通道 $p$ 上就读作 $1$。逐个算出来：

| $p$ | $M/p$ | $(M/p)\bmod p$ | $x_p$ | 裴蜀证书 | $e_p$ |
| :---: | ---: | :---: | :---: | :--- | ---: |
| $2$ | $1365$ | $1$ | $1$ | $1365\cdot1-2\cdot682=1$ | $1365$ |
| $3$ | $910$ | $1$ | $1$ | $910\cdot1-3\cdot303=1$ | $910$ |
| $5$ | $546$ | $1$ | $1$ | $546\cdot1-5\cdot109=1$ | $546$ |
| $7$ | $390$ | $5$ | $3$ | $390\cdot3-7\cdot167=1$ | $1170$ |
| $13$ | $210$ | $2$ | $7$ | $210\cdot7-13\cdot113=1$ | $1470$ |

前三行的 $M/p$ 碰巧已经余 $1$，后两行才需要乘上 $3$ 与 $7$ 校正。

::: {.theorem #thm-om-appd-crt-ring-iso title="模 2730 的五通道环同构与幂等基元" lean="PENDING/P2b"}
[@def-om-appd-crt-channels] 中的 $\Phi$ 是环同构。其逆映射为

$$
\Phi^{-1}(r_2,r_3,r_5,r_7,r_{13})
\equiv 1365r_2+910r_3+546r_5+1170r_7+1470r_{13}\pmod{2730}.
$$

记 $(e_2,e_3,e_5,e_7,e_{13})=(1365,910,546,1170,1470)$，则在模 $2730$ 下

$$
e_p^2\equiv e_p,\qquad
e_pe_q\equiv0\quad(p\ne q),\qquad
\sum_{p\in\mathcal P}e_p=5461\equiv1 .
$$
:::

::: {.proof}
由构造，$e_p$ 被 $M/p$ 整除而 $e_p-1$ 被 $p$ 整除，所以 $e_p(e_p-1)$ 被 $M$ 整除。$p\ne q$ 时 $e_pe_q$ 被 $(M/p)(M/q)$ 整除，后者是 $M$ 的倍数。和 $\sum_pe_p$ 在每条通道上都读作 $1$，因而模 $M$ 余 $1$。于是 $\sum_pr_pe_p$ 在通道 $p$ 上恰读作 $r_p$，这说明 $\Phi$ 满射；两端各有 $2730$ 个元素，满射即双射。完整证明由 Lean 内核检查。
:::

同样的办法对任意有限个两两互素的模数都有效。上游冻结库已有这一般形式的存在性：

::: {.theorem #thm-om-appd-crt-finite-window title="有限互素窗口的同余组可同时实现" lean="D5/S3/ArithUnits/FiniteWindowResidues.finite_window_residues_realizable"}
设 $W$ 为有限指标集，对每个 $i\in W$ 给定非零自然数模数 $m_i$ 与目标自然数 $t_i$，且这些模数两两互素。则存在自然数 $n<\prod_{i\in W}m_i$，使

$$
n\equiv t_i\pmod{m_i}\qquad(i\in W).
$$
:::

《孙子算经》的“物不知数”是它最早的著名算例：三三数之剩二，五五数之剩三，七七数之剩二。模 $105$ 的三个开关是 $70,21,15$，于是

$$
2\cdot70+3\cdot21+2\cdot15=233\equiv23\pmod{105}.
$$

模 $2730$ 只是把三个开关换成五个。

## 三组算例：各算各的，再拼回来 {#sec-om-appd-crt-worked}

::: {.example #ex-om-appd-crt-three-pairs title="三对整数的模 2730 加法与乘法（手工推导）"}
余数组一律按 $(2,3,5,7,13)$ 的次序书写。加、乘都在每条通道内单独完成，最后一步才用 [@thm-om-appd-crt-ring-iso] 重构。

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

第二行可以不算就看出答案。$1365=e_2$ 是通道 $2$ 的开关，乘以 $1999$ 只读出 $1999$ 的奇偶性，所以积必是 $1365$ 或 $0$。

对全部 $2730^2=7{,}452{,}900$ 个有序对逐一比较“先算后取通道”与“先取通道后算”，加、减、乘三种运算无一不符（`NUM`）。这个穷举只是对 [@thm-om-appd-crt-ring-iso] 的独立复核；定理本身不依赖它。

## 省下的代价去了哪里 {#sec-om-appd-crt-cost}

在余数坐标里，每条通道最宽 $4$ 位，输出的任何一位最多读两个输入的 $8$ 位；这里不存在横跨整个字的进位链。通道内部仍有小范围的进位与约化，“零进位”只指**通道之间**没有进位。

代价转移到了三处。

第一是**比较大小**。$1365$ 与 $1366$ 相邻，余数组却是 $(1,0,0,0,0)$ 与 $(0,1,1,1,1)$，五条通道全部不同。余数组不按大小排列，要比较就得先重构。

第二是**察觉溢出**。$1365+1999=3364$ 与 $634$ 的余数组完全一样，仅凭五条结果通道看不出这次加法是否越过了 $2730$。

第三是**纠错能力**。五条通道恰好够用，没有冗余。下面的冻结定理把这句话说到精确：任意少一条通道就可能分不清两个数，任一条通道出错也可能落到另一个合法的数上。

::: {.theorem #thm-om-appd-crt-no-redundancy title="满量程余数码的盲通道数与最小距离" lean="D5/S3/Arith/Coding/FullCRTBlindCountAndDistance.full_crt_blind_count_distance_and_detection_limit"}
设 $n\ge1$，自然数模数 $2\le m_0<m_1<\dots<m_{n-1}$ 两两互素，$M=\prod_{i<n}m_i$。对 $0\le x<M$ 记余数词 $w(x)=(x\bmod m_i)_{i<n}$。则：

1. 满足 $\prod_{i\in A}m_i<M$ 的指标子集 $A$ 中，元素个数的最大值恰为 $n-1$；
2. 不同的 $x,y\in\{0,\dots,M-1\}$ 的余数词之间，汉明距离的最小值恰为 $1$；
3. $w$ 在 $\{0,\dots,M-1\}$ 上是单射；
4. 存在 $0\le x<y<M$，使 $w(x)$ 与 $w(y)$ 恰在一个坐标上不同。
:::

用本节的五个素数看：删去通道 $13$，剩下四条通道的积只有 $210$，于是 $0$ 与 $210$ 不可区分；而 $0$ 与 $1365$ 的余数词只在通道 $2$ 上不同，这条通道翻转一位，$0$ 就变成 $1365$，没有任何迹象。要检错，必须缩小所用的数值范围或另加通道。

## 哪些数可以做除法 {#sec-om-appd-crt-units}

除法也逐通道进行，但要求除数在每条通道上都不为零。

::: {.theorem #thm-om-appd-totient-2730 title="模 2730 的可逆元个数" lean="PENDING/P2c"}
$$
\varphi(2730)=\bigl\lvert(\mathbb Z/2730\mathbb Z)^\times\bigr\rvert=576 .
$$
:::

::: {.proof}
由 [@thm-om-appd-crt-ring-iso]，一个元素可逆当且仅当它的五个余数都非零；每条通道有 $p-1$ 个非零余数，故个数为 $1\cdot2\cdot4\cdot6\cdot12=576$。完整证明由 Lean 内核检查。
:::

其中的乘积公式对一切无平方因子的 $d$ 成立：$\varphi(d)=\prod_{p\mid d}(p-1)$（冻结声明 [`totient_eq_prod_sub_one_of_squarefree`](lean:D5/S3/PrimeGaps/SieveCoefficients.totient_eq_prod_sub_one_of_squarefree)）。

举一个求逆的例子（`手工推导`）。$1999$ 的余数组是 $(1,1,4,4,10)$，无零分量；逐通道求逆得 $(1,1,4,2,4)$，重构为 $1365+910+4\cdot546+2\cdot1170+4\cdot1470=12679\equiv1759$。核对：$1999\cdot1759=3516241=1288\cdot2730+1$。

反过来，$42=2\cdot3\cdot7$ 与 $65=5\cdot13$ 各有零通道，而且零通道正好互补，所以 $42\cdot65\equiv0$。$\mathbb Z/2730\mathbb Z$ 是五个域的乘积，本身不是域。

## 装不下时再取一节 {#sec-om-appd-limb-expansion}

$2730$ 以内的事到此为止。更大的数回到带余除法：以 $B=2730$ 为底，余数留作一个**肢节**，商交给下一节。

::: {.theorem #thm-om-appd-limb-expansion title="肢节展开的精确终止步数与重构" lean="PENDING/P2d"}
设自然数 $B\ge2$、$N>0$。令 $q_0=N$，$\ell_i=q_i\bmod B$，$q_{i+1}=\lfloor q_i/B\rfloor$，并记

$$
K=\lfloor\log_BN\rfloor+1 .
$$

则 $q_i>0$ 当 $i<K$，而 $q_K=0$；即展开恰经 $K$ 步终止。并且 $0\le\ell_i<B$，

$$
\sum_{i=0}^{K-1}\ell_iB^i=N .
$$
:::

::: {.proof}
由归纳，$q_i=\lfloor N/B^i\rfloor$。它为正当且仅当 $B^i\le N$，即 $i\le\lfloor\log_BN\rfloor$，这给出步数。每一步都有 $q_i=\ell_i+Bq_{i+1}$，逐层代回直到 $q_K=0$，即得重构式。完整证明由 Lean 内核检查。
:::

$N=0$ 单独处理：约定输出一个肢节 $0$ 后停止。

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

::: {.remark #rem-om-appd-limb-coalgebra title="肢节余代数与潜无穷读法（MODEL）"}
把“输出一节，然后停止或继续”写成一个映射。取输出集 $O=\{0,\dots,2729\}$ 与附录 D 总览中的自函子 $F_O(X)=O\times(\mathbf1\sqcup X_{42})$，定义

$$
\gamma(N)=
\begin{cases}
(N\bmod2730,\ \mathrm{inl}(*)), & \lfloor N/2730\rfloor=0,\\
(N\bmod2730,\ \mathrm{inr}(\lfloor N/2730\rfloor)), & \lfloor N/2730\rfloor>0 .
\end{cases}
$$

它是一个 $F_O$-余代数。由 [@thm-om-appd-limb-expansion]，从任一给定的 $N$ 出发，第二分支只走有限次；$N>0$ 时共输出 $\lfloor\log_{2730}N\rfloor+1$ 节。把第二分支读作“穿过 $42$ 喉口唤醒下一个子胞”，是本书的模型语言（`MODEL`）。

由此得到的是一种**潜无穷**读法：每个具体的数只动用有限节，节数没有预先规定的上限，需要时总能再取一节；任何时刻都没有一张写满全部自然数的表。这一读法有清楚的边界。$\gamma$ 的状态仍取自自然数类型，[@thm-om-appd-limb-expansion] 也是对每个 $N$ 陈述的全称命题；它由归纳法证明，不需要先承认已完成的无穷集合，但同样是 ZFC 中的定理。肢节展开因此示范了怎样只用有限步骤处理任意大的数，并没有否证实无穷，也没有消去自然数这个概念。
:::

## 阿代尔乘积的一个有限窗口 {#sec-om-appd-adelic-window}

[第十四章](ch14-adelic-closure-and-hurwitz-primes.md)同时用全部素数的尺子量一个有理数。模 $2730$ 只装了其中五把尺，而且每把只刻了第一格。

对非零整数 $n$ 与 $p\in\mathcal P$，通道 $p$ 读作 $0$ 当且仅当 $p\mid n$，即 $\lvert n\rvert_p<1$。所以 $n$ 模 $2730$ 可逆，当且仅当五个 $\lvert n\rvert_p$ 都等于 $1$（`手工推导`）。三个数足以看出这个窗口能看见什么、漏掉什么：

- $n=42$：通道 $2,3,7$ 读作零，恰对应 $\lvert42\rvert_2=\tfrac12$、$\lvert42\rvert_3=\tfrac13$、$\lvert42\rvert_7=\tfrac17$，它们与平直绝对值 $42$ 相乘得 $1$。
- $n=2$ 与 $n=4$：两者都只有通道 $2$ 读作零，窗口分不出 $\lvert2\rvert_2=\tfrac12$ 与 $\lvert4\rvert_2=\tfrac14$。
- $n=31$：余数组 $(1,1,1,3,5)$ 无零分量，五个范数全为 $1$；真正与 $31$ 配平的 $\lvert31\rvert_{31}=\tfrac1{31}$ 落在窗口之外。

::: {.remark #rem-om-appd-adelic-window title="有限特例与阿代尔陈述之间的界线"}
设 $\widehat{\mathbb Z}=\prod_p\mathbb Z_{(p)}^\wedge$ 为全体 $p$-进整数环 $\mathbb Z_{(p)}^\wedge$ 之积，其中 $p$ 遍历一切素数。标准事实（`文献结果`）给出 $\widehat{\mathbb Z}/2730\widehat{\mathbb Z}\cong\mathbb Z/2730\mathbb Z$，再由 [@thm-om-appd-crt-ring-iso] 分成五个有限域。在这个意义下，五通道环是有限阿代尔整环的一个有限商。

它与乘积公式 [@thm-ch14-adelic-product-formula] 的关系只到类比与局部对应为止。乘积公式还需要平直绝对值、全部素数以及每个素数的完整整除阶数，五个余数不含这些信息，不能推出它；反过来，[@thm-om-appd-crt-ring-iso] 只用带余除法与裴蜀恒等式，也不依赖它。
:::

::: {.remark #rem-om-appd-crt-literature title="文献归属与证据分层（文献结果）"}
两两互素模数的同余组见《孙子算经》卷下第 26 题“物不知数”；一般解法及本节所用的重构系数见 C. F. Gauss，*Disquisitiones Arithmeticae*，Fleischer，1801，第 36 条，[10.5479/sil.324926.39088000932822](https://doi.org/10.5479/sil.324926.39088000932822)。伯努利数分母的定理见 K. G. C. von Staudt，“Beweis eines Lehrsatzes, die Bernoullischen Zahlen betreffend”，*J. Reine Angew. Math.* **21**，372–374，1840，[10.1515/crll.1840.21.372](https://doi.org/10.1515/crll.1840.21.372)，以及 T. Clausen，“Theorem”，*Astron. Nachr.* **17**，351–352，1840，[10.1002/asna.18400172204](https://doi.org/10.1002/asna.18400172204)。用余数坐标做机器算术见 H. L. Garner，“The Residue Number System”，*IRE Trans. Electron. Comput.* **EC-8**(2)，140–147，1959，[10.1109/TEC.1959.5219515](https://doi.org/10.1109/TEC.1959.5219515)；进位传播受限的冗余记数法见 A. Avizienis，“Signed-Digit Number Representations for Fast Parallel Arithmetic”，*IRE Trans. Electron. Comput.* **EC-10**(3)，389–400，1961，[10.1109/TEC.1961.5219227](https://doi.org/10.1109/TEC.1961.5219227)。

潜无穷与实无穷的区分可追溯到亚里士多德《物理学》第三卷；反对把无穷大量当作已完成之物来用，见 Gauss 1831 年 7 月 12 日致 H. C. Schumacher 的信（*Briefwechsel zwischen C. F. Gauss und H. C. Schumacher*，C. A. F. Peters 编，第 2 卷，第 396 号，268–271，Altona，1860）。那封信反驳的是一个借助无穷大三角形的平行线论证，谈的不是集合论。本节对潜无穷的使用是 `MODEL` 读法，不把它归给上述算术文献。
:::

本节处理的都是整数，每次展开都会停止。下一节 [佩尔嵌套区间流与可计算实数](appendix-d-pell-interval-streams.md#sec-om-appd-pell-streams)转向不会停止的展开：每一步仍是有限的有理算术，输出的区间却一层套一层地收缩。
