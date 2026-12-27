# 第十九章 闭合 4096 与 42 喉口余归纳：传统数学五大支柱的有限见证

> *“传统数学能否用这个闭合的4096重构呢?”*
>
> ——《量子计算的几何直觉》[§38.59](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)

六卷正文已经撤去实无穷、超越常数与隐藏公理，也为逻辑、算术、实数、拓扑与微积分各备下了可以承接的章节。走完这一程，正好回头对照传统数学，问一句：剩下的东西有多大？续编的六章把这个问题问到底：能不能选定一个小到可以整个列在一张表里的载体，再配一条按需展开的流，让逻辑、算术、实数、拓扑与微积分各自在上面留下一件可以亲手核对的见证？

载体取自姊妹卷[《量子计算的几何直觉》§38.58](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s58-closed-4096-transformation-monoid-and-data-operation-homoiconicity.md)与[§38.59](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)：一枚 12 位二进制字，全部只有 $2^{12}=4096$ 个取值。本章交代这枚字怎样运算、流怎样展开、五件见证如何分工，以及它们止步于何处；各支柱的结论与论证留给随后的五章。

## 19.1 一枚字加一条流，够不够 {#sec-om-appd-question}

先试着只用一枚字。4096 个取值配上一个封闭的运算，全部乘积可以逐一算出，结合律可以逐组检查，没有任何东西藏在“以此类推”里。代价同样明显：自然数没有最大者，$\sqrt2$ 的有理夹逼没有最后一步，它们都放不进一张有限的表。

再加一条流：每次吐出一段结果，同时交出“下一段从哪里接着算”。整数由此可以任意长，区间可以任意窄，而每一时刻手里仍然只有有限的数据。这里有一个容易忽略的条件：**交出去的状态不能也限定为一枚 12 位字。** 状态若只有 $n$ 种，至多 $n$ 步便会停机或进入循环，输出从此周而复始；一列循环的嵌套区间只能逐级相等，宽度又趋于零，于是缩成一个有理点。换言之，逐级输出区间时，状态有限的生成器只写得出有理数（冻结声明 [`finite_states_iff_rational`](lean:D5/S3/Analysis/IntervalStreams/FiniteStateStreams.finite_states_iff_rational)，论证见[第二十二章](ch22-pell-interval-streams.md#sec-om-appd-stream-class)），$\sqrt2$ 必须由能够不断变长的状态来写。改让流输出连分数的部分商也绕不过去：$\sqrt2=[1;2,2,\dots]$ 只需两个状态，但把部分商换算成区间，仍要保存越来越长的整数。12 位字是砖，不是整座房子。

所以答案有明确的形状。一枚字加一条流，再配上各根支柱自己的运算，装得下五根支柱中有限可判定的部分和能由有限程序逐段生成的部分；它装不下已经完成的不可数对象，也不打算装下。两侧的分界在 [第 19.5 节](#sec-om-appd-demarcation) 逐项列出。

## 19.2 载体：三根轴、四个数、一种复合 {#sec-om-appd-carrier}

把 12 位字从中间切开，前 6 位记作 $a$，后 6 位记作 $b$，每 6 位再分成三个 2 位码元，各占一根坐标轴。2 位码元恰好写下四元域

$$
\mathbb F_4=\{0,1,\omega,\omega+1\}\quad\text{（依次编码为 }0,1,2,3\text{）},\qquad \omega^2=\omega+1.
$$

在这套编码下，加法就是按位异或 $\oplus$（冻结声明 [`addition_is_bitwise`](lean:D5/S3/Algebra/FourElementField.addition_is_bitwise)）；乘法 $\odot_4$ 使三个非零元构成三阶循环群，除去 $0$ 与 $1$ 的平凡乘法，只需记住 $2\odot_4 2=3$、$2\odot_4 3=1$、$3\odot_4 3=2$。两种运算满足域的全部运算律，而且 $a\odot_4 a\odot_4 a=1$ 恰在 $a\ne0$ 时成立（冻结声明 [`field_laws`](lean:D5/S3/Algebra/FourElementField.field_laws)）。整数 $x=x_1+4x_2+16x_3$ 代表向量 $(x_1,x_2,x_3)\in\mathbb F_4^3$，$\oplus$ 与 $\odot_4$ 都逐轴进行，轴与轴之间没有进位。

::: {.definition #def-om-appd-carrier title="闭合 4096 变换幺半群"}
对 $a,b\in\{0,\dots,63\}$，把整数 $H=64a+b\in\{0,\dots,4095\}$ 记作 $(a,b)$，并令它作用在 $\{0,\dots,63\}\cong\mathbb F_4^3$ 上：

$$
T_{(a,b)}(x)=(a\odot_4 x)\oplus b .
$$

两枚字的复合定义为

$$
(a,b)\star(c,d)=\bigl(a\odot_4 c,\;(a\odot_4 d)\oplus b\bigr),
$$

即先施行右边的字，再施行左边的字。记 $\mathcal M_{4096}=(\{0,\dots,4095\},\star)$，其幺元为 $(21,0)=1344$。
:::

框中的作用、复合与整数编码都是本书给出的定义，它们的性质由冻结声明证明，上文引了两条，下文引四条。六条在严格端都只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`；在官方端，只有 `codes_below_4096` 记有 `propext`，其余五条不记公理。

定义里需要核对的有三件事。其一，复合确实是先后施行两次作用：分配律给出 $a\odot_4\bigl((c\odot_4 x)\oplus d\bigr)\oplus b=\bigl((a\odot_4 c)\odot_4 x\bigr)\oplus(a\odot_4 d)\oplus b$，所以 $T_{(a,b)\star(c,d)}=T_{(a,b)}\circ T_{(c,d)}$；复合满足结合律，幺元从哪一侧复合都不改变一枚字（冻结声明 [`monoid_of_actions`](lean:D5/S3/Algebra/ThreeAxisWords.monoid_of_actions)）。轴集换成任意集合、$\mathbb F_4$ 换成任意含幺环，这条复合律与结合律照样成立（冻结声明 [`composition_of_actions`](lean:D5/S3/Algebra/AxisAffineMaps/IdempotentCriterion.composition_of_actions)）。其二，不同的字给出不同的映射：$T_{(a,b)}(0)=b$，$T_{(a,b)}(21)\oplus T_{(a,b)}(0)=a$，试两个点就能把整枚字读回（冻结声明 [`word_determined_by_two_values`](lean:D5/S3/Algebra/ThreeAxisWords.word_determined_by_two_values)）。其三，编码不重不漏：两枚字的编码相同，当且仅当它们相等；每个小于 $4096$ 的自然数都是一枚字的编码，幺元的编码是 $1344$（冻结声明 [`codes_below_4096`](lean:D5/S3/Algebra/ThreeAxisWords.codes_below_4096)）。逐轴展开还可看出（手工推导），$\mathcal M_{4096}$ 恰是三份“单轴仿射映射”幺半群的直积，可写成 $(\mathbb F_4\rtimes\mathbb F_4)^3$，这里平移部分用 $\mathbb F_4$ 的加法，乘子部分用 $\mathbb F_4$ 的乘法。乘子允许为零，所以它是幺半群而不是群。

::: {.example #ex-om-appd-word-by-hand title="把两枚字逐位拆开（NUM）"}
取 $H=2730$。它等于 $64\cdot42+42$，二进制是 $101010\,101010$，所以 $a=b=42=(2,2,2)$：每根轴先乘 $2$，再异或 $2$。作用在 $42=(2,2,2)$ 上，每轴得 $(2\odot_4 2)\oplus 2=3\oplus 2=1$，故 $T_{2730}(42)=(1,1,1)=21$。

取 $K=1282=64\cdot20+2$。这里 $a=20=(0,1,1)$，$b=2=(2,0,0)$：第一轴无论原来是什么都改写为 $2$，另外两轴不动。例如 $39=(3,1,2)$ 被送到 $(2,1,2)=38$。再作用一次仍是 $38$，因为 $K\star K=K$；这样的字是一枚投影。

两枚字按两种次序复合，结果不同：

$$
K\star H=1282\star2730=(40,42)=2602,\qquad
H\star K=2730\star1282=(40,41)=2601 .
$$

从 $39$ 出发验算：$T_{2730}(39)=19$、$T_{1282}(19)=18=T_{2602}(39)$；反过来 $T_{1282}(39)=38$、$T_{2730}(38)=17=T_{2601}(39)$。
:::

四条作用逐轴拆开，差别只出在第一根轴上：$1282$ 不管原来是什么都把它改写为 $2$，放在后面就留下 $2$，放在前面还要再被 $2730$ 改成 $1$。

::: {.viz src="omega-word-stream-lab" preset="swap-two-words" height="520"}
**同一个起点，两枚字换个次序就落在不同的地方。** 上行先做 $H=2730$ 再做 $K=1282$，下行反过来；每组方格是三根轴，亮着的格子是该轴的值。从 $39$ 出发，上行落在 $18$，下行落在 $17$。青色的两根轴落点相同，品红的第一根轴不同（`NUM`，[@ex-om-appd-word-by-hand]）。点字里的数字可以改 $a$、$b$，点方格可以换起点。
:::

最低的 64 枚字 $(0,x)$ 有一个有用的性质：$(a,b)\star(0,x)=\bigl(0,T_{(a,b)}(x)\bigr)$。数据 $x$ 也是一枚字，“把操作用在数据上”与“复合两枚字”是同一次计算。姊妹卷把它读作数据与操作同像；在这里它只是上面公式取 $c=0$ 的特例。

下面的影片从 $39$ 出发，把两种次序逐位算完，再把两枚字并成一枚。

::: {.film src="two-orders-two-landings"}
**同样两枚字，换个次序就换了落点。** 影片先把 $39$、$2730$ 与 $1282$ 拆成三根轴上的两位码元，再逐轴手算：先做 $2730$ 落在 $18$，先做 $1282$ 落在 $17$。两种次序里青色的后两根轴落点相同，差别只在品红的第一根轴：最后写下的 $2$ 留得住，先写下的 $2$ 又被改成 $1$。末段把 $a\odot_4\bigl((c\odot_4 x)\oplus d\bigr)\oplus b$ 乘开，得到 [@def-om-appd-carrier] 的复合公式，并算出 $2602$ 与 $2601$。片中数字都是屏幕上的计算（`NUM`），公式的展开是手工推导。
:::

还要记下一个约定。后面几章会在同一个集合 $\{0,\dots,4095\}$ 或它的一段上使用别的运算：六位字上的否定 $\kappa_6$ 与按位与、按位或，模 $2730$ 的加法与乘法，或十二条棱上的按位异或。它们与 $\star$ 共用编码，却不是同一种代数。“同一载体”说的是同一批码字，不是说五根支柱都由 $\star$ 推出。

## 19.3 喉口与流：按需吐出下一段的有限程序 {#sec-om-appd-throat-stream}

姊妹卷 [§38.56](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s56-layerless-timeless-coinductive-ontology-and-finite-window-projections.md) 在 64 个地址中指定 $42$（二进制 $101010$）作为通向下一层的入口，称为**喉口**；其余 63 个地址是不再展开的叶。选 $42$ 作喉口是建模约定。写成函子就是 $F(X)=\mathbf{63}\sqcup X_{42}$，下标只记录 $X$ 挂在哪个地址上，对集合本身没有影响。

这个函子只会指路，不会输出。要让它写出数字或区间，得给每一步添上一份载荷，并把 63 片叶合并为一个停机标记。

::: {.definition #def-om-appd-throat-coalgebra title="带载荷喉口自函子与带点余代数（MODEL）"}
设 $O$ 为载荷集合，$\mathbf1=\{*\}$。**带载荷喉口自函子**在集合上定义为

$$
F_O(X)=O\times(\mathbf1\sqcup X_{42}).
$$

一个**带点 $F_O$-余代数**是三元组 $(S,s_0,\gamma)$，其中 $S$ 为状态集，$s_0\in S$ 为初态，$\gamma\colon S\to F_O(S)$ 为转移。若 $\gamma(s)=(o,*)$，则输出 $o$ 后停止；若 $\gamma(s)=(o,s')$，则输出 $o$，并以 $s'$ 为下一状态。从 $s_0$ 反复施行 $\gamma$，得到一列有限或无穷的载荷，称为它的**读出**。

续编只使用**有效**的余代数：$S$ 与 $O$ 的元素都有有限编码，$\gamma$ 是处处有定义的可计算函数。
:::

余代数的名字听来抽象，拆开只有两样东西：一段写得完的程序 $\gamma$，一个起始数据 $s_0$。它与归纳定义的差别在方向上。归纳从最小元素往上搭，余归纳从一个状态往外拆；拆到哪一步，由取用的人决定。严格库把这个三元组写成结构 [`Omega.Machine`](https://github.com/the-omega-institute/omegamath/blob/4c4e845e628f5b407d11700faf2b040c238c1c92/src/OmegaMath/Computability/Machine.lean#L28-L56)，其中不要求编码有限、转移可计算；下文所引的机器定理都对它陈述。

证明两条流相同的办法也随之改变。两个余代数的状态可以毫无共同之处，所以不去比较状态集，只找状态之间的一个关系：它联系两个初态，只联系输出相同的状态，并且从相联系的两个状态各走一步，两边或者同时停止，或者交出仍有这一关系的下一状态。[两边的读出逐项相同，当且仅当有这样的关系](lean:D5/S3/Combinatorics/AutomataCircuits/PointedMachineReadouts.agreement_iff_simulation)。展开的方式只有一种：[一个把状态送到载荷列的映射与转移相容，当且仅当它把每个状态送到从该状态开始的读出](lean:D5/S3/Combinatorics/AutomataCircuits/PointedMachineReadouts.readout_is_only_unfolding)。这两条对任意的状态与载荷都成立，不要求余代数有效。它们在严格端只用 `OmegaInit` 与 `OmegaMath`，两端的公理记录都是 `[]`。

::: {.example #ex-om-appd-limb-unfolding title="把 8255 拆成两段（NUM）"}
取 $S=\mathbb Z_{\ge0}$、$O=\{0,\dots,2729\}$，令 $\gamma(N)$ 输出 $N\bmod2730$；若 $\lfloor N/2730\rfloor=0$ 则停止，否则以这个商为下一状态。从 $8255$ 出发，$8255=3\cdot2730+65$，第一步输出 $65$ 并交出状态 $3$；第二步输出 $3$ 并停止。读出是 $(65,3)$，而 $65+3\cdot2730=8255$。
:::

$2730$ 与 $8255$ 都没有特别之处。对任何底数 $B\ge2$ 与任何起点 $N$，[读出恰是 $N$ 的基 $B$ 各位，从低到高](lean:D5/S3/Combinatorics/AutomataCircuits/PointedMachineReadouts.repeated_division_readout)，$N=0$ 时是一位 $0$，此后停止。这一条在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext`。

把 $\gamma$ 换成“输出相邻两个佩尔分数围成的区间，并把下一对整数交出去”，永不停止的流便夹住 $\sqrt2$。两种情形里，有限的是程序和每一时刻的状态，没有上界的是步数。“无穷”在这里只表示总能再走一步，也就是潜无穷。

这一解读需要守住一条边界。在经典集合论中，若不要求余代数有效，全部可能的读出同样构成一个集合，即 $O$ 上非空有限列与无穷列之并（[一列可有空缺的载荷是某个余代数的读出，当且仅当首项存在，且空缺之后再无载荷](lean:D5/S3/Combinatorics/AutomataCircuits/PointedMachineReadouts.readout_iff_no_item_after_missing)）；只要 $O$ 有两个元素，它就不可数。续编不把这个整体当作对象，只处理一个一个带点的有效余代数。代码只有可数多份，但“哪些代码处处停机并满足所需性质”没有判定程序，所以每一条流都须附上自己的证明。

## 19.4 五根支柱的导图 {#sec-om-appd-pillar-map}

载体与流备齐之后，五根支柱各取所需。下表给出随后每一章的核心见证和它所承接的六卷章节。

| 支柱 | 有限见证 | 用到的工具 | 所在章 | 承接的六卷章节 |
| :--- | :--- | :--- | :--- | :--- |
| **逻辑与集合** | 满足 $P\star P=P$ 的字恰有 $5^3=125$ 枚，与 $\mathbb F_4^3$ 中轴平行的仿射子空间一一对应；其中八枚构成布尔代数，同构于三元集的幂集 | [第 19.2 节](#sec-om-appd-carrier) 的复合 $\star$ | [幂等投影、布尔八元核与逻辑支柱](ch20-idempotent-projections-and-boolean-kernel.md#sec-om-appd-idempotent-logic) | [第一章](ch01-axiom-omega-and-cic.md) |
| **算术与数论** | $2730=2\cdot3\cdot5\cdot7\cdot13$，模 $2730$ 的加法与乘法拆到五个互不进位的余数通道；更大的整数逐段展开 | 码字 $0$ 至 $2729$；[第 19.3 节](#sec-om-appd-throat-stream) 中会停止的流 | [模 2730 五素数中国剩余环与肢节流](ch21-crt-2730-and-limb-streams.md#sec-om-appd-crt-2730) | [第十三章](ch13-computable-arithmetic-horizon.md)、[第十四章](ch14-adelic-closure-and-hurwitz-primes.md) |
| **构造性实数** | $p_k^2-2q_k^2=(-1)^{k+1}$ 使相邻佩尔分数围成的区间逐级收紧，夹住 $\sqrt2$ | [第 19.3 节](#sec-om-appd-throat-stream) 中不停止的流 | [佩尔嵌套区间流与可计算实数](ch22-pell-interval-streams.md#sec-om-appd-pell-streams) | [第十二章](ch12-algebraic-extensions-and-schur-positivity.md)、[第十三章](ch13-computable-arithmetic-horizon.md) |
| **几何与拓扑** | 整数对的乘法给出有理单位圆群；正八面体的 $2^6\to2^{12}\to2^8$ 上链判断有没有绕不开的环道 | 齐次整数对；十二条棱上的按位异或 | [有理圆群与八面体模 2 上链复形](ch23-rational-circle-and-octahedral-cochains.md#sec-om-appd-circle-and-cochains) | [第二章](ch02-homogeneous-projective-line.md)、[第九章](ch09-telescoping-stokes-and-arc-manifold.md) |
| **微积分** | 在 $\eta^3=0$ 的环里代入 $x+\eta$，一次求值同时读出 $P$、$P'$ 与除幂二阶导数 $P^{[2]}$ | 任意含幺交换环，包括 $\mathbb F_4$ | [幂零射流环上的除幂导数](ch24-divided-power-jets.md#sec-om-appd-divided-power-jets) | [第七章](ch07-second-order-jet-calculus.md) |

从左往右看“用到的工具”一栏，可以看出五章并不等距地依赖这枚 12 位字。第二十章的十二位断言都取自 $\mathcal M_{4096}$，定理则对一般的环陈述，末尾的 $\kappa_6$ 与按位运算是六位字上的另一套运算；它应当最先读。第二十一章改用同一批码字上的模 $2730$ 算术，并第一次启用流；第二十二章让流不再停止，接着第二十一章读最顺。第二十三章的有理圆群不依赖前面三章，只承接第二章；它的上链复形则重新用到 4096 个码字，不过换成了棱上的异或。第二十四章对环没有特别要求，取 $\mathbb F_4$ 时又回到 [第 19.2 节](#sec-om-appd-carrier) 的四个数：$\mathbb F_4[\eta]/(\eta^3)$ 恰有 $4^3=64$ 个元素，一个射流正好写进 6 位。

::: {.figure src="ch19-five-pillar-map"}
**一枚字、一条流，五根支柱各取所需。** 左上是 [@def-om-appd-carrier] 的 12 位字，$a$、$b$ 两半各有三根轴，每轴两位，共 $2^{12}=4096$ 个取值；右上是 [@def-om-appd-throat-coalgebra] 的喉口流（`MODEL`），每步吐出一段，再交出下一状态。青色竖线从字出发，接到第二十、二十一、二十三章；紫色竖线从流出发，接到第二十一、二十二章。第二十三章接到字的只是上链那一半；第二十四章的青色虚线只在环取 $\mathbb F_4$ 时成立。
:::

五章之间还有两处呼应，值得边读边找。第二十章的幂等字与第二十一章的中国剩余基都解方程 $e^2=e$，前者切出子空间，后者切出素数通道。第二十二章的佩尔范数与第二十三章的圆群都靠二次型的乘性推进，前者守住 $p^2-2q^2$，后者守住 $p^2+q^2$。只关心某一分支的读者，读完 [第 19.2 节](#sec-om-appd-carrier) 或 [第 19.3 节](#sec-om-appd-throat-stream) 便可直接进入相应的一章。

## 19.5 六元组模型与 ZFC 的分界 {#sec-om-appd-demarcation}

五件见证可以收成一个总名。这一步是归类而不是推理：把它们并列在一起，不会产生任何单独一章没有论证的结论。

::: {.definition #def-om-appd-six-tuple title="闭合 4096 与 42 喉口的六元组模型（MODEL）"}
五支柱重构模型是六元组

$$
\mathfrak F_{4096}=\Bigl((\mathcal E_{125},\mathcal B_8,\kappa_6),\;(\mathbb Z/2730\mathbb Z,\Phi,\gamma_{\mathrm{limb}}),\;\mathcal S^{\mathrm{real}}_{42},\;(\mathbb{QP}^1,\odot,C),\;(C^\bullet(\mathcal O;\mathbb F_2),d_0,d_1,d_1^{\mathrm{wh}}),\;R[\eta]/(\eta^3)\Bigr),
$$

其分量依次为：

1. $\mathcal E_{125}$ 是 $\mathcal M_{4096}$ 的幂等元集，$\mathcal B_8=\{(a,0)\colon a_i\in\{0,1\}\}$ 是其中的八元布尔代数，$\kappa_6$ 是 6 位字上的对合，在每根轴的两位上互换 `00` 与 `11`，固定 `01` 与 `10`；
2. $\Phi$ 是 $\mathbb Z/2730\mathbb Z$ 到 $\mathbb Z/2\times\mathbb Z/3\times\mathbb Z/5\times\mathbb Z/7\times\mathbb Z/13$ 的取余同构，$\gamma_{\mathrm{limb}}$ 是 $\mathbb Z_{\ge0}$ 上的取余—取商余代数；
3. $\mathcal S^{\mathrm{real}}_{42}$ 是有效的带点余代数之族，其载荷为有理闭区间，读出永不停止，且第 $k$ 个区间 $I_k$ 满足 $I_{k+1}\subseteq I_k$ 与宽度不超过 $2^{-k}$；
4. $C([p:q])=\bigl(\frac{q^2-p^2}{p^2+q^2},\frac{2pq}{p^2+q^2}\bigr)$ 是由 $\mathbb{QP}^1$ 到有理单位圆 $S^1(\mathbb Q)$ 的凯莱映射，$[p_1:q_1]\odot[p_2:q_2]=[p_1q_2+q_1p_2:q_1q_2-p_1p_2]$；
5. $C^\bullet(\mathcal O;\mathbb F_2)$ 是正八面体的模 2 上链复形，$d_1^{\mathrm{wh}}$ 是删去一对对径面后的上边缘；
6. $R[\eta]/(\eta^3)$ 是有效表示的含幺交换环 $R$ 上的二阶射流环。
:::

第 4 项沿用[第二章](ch02-homogeneous-projective-line.md#sec-ch02-circle-multiplication)的记号，姊妹卷把同一运算与映射写作 $\boxplus$ 与 $\Psi_{\mathrm{Cay}}$。第 6 项沿用[第七章](ch07-second-order-jet-calculus.md)的叫法。姊妹卷按 $\eta^3=0$ 称它“三阶幂零”，第七章按保留到 $\eta^2$ 称它“二阶”，说的是同一个环。

把六元组放到经典集合论 ZFC 旁边，要先说清比较的是什么。上面每个对象在 ZFC 里都存在，关于它们的有限计算在两边也没有分歧。差别只在允许哪些对象登场：ZFC 接纳已完成的无穷集合及其幂集，这里只接纳有限数据和逐段生成它们的程序。六元组里的 $\mathbb Z_{\ge0}$、$\mathbb{QP}^1$ 与 $\mathcal S^{\mathrm{real}}_{42}$ 因此读作有限编码的类型：每次取用其中一个对象，不要求先有一份列完的清单。这是读法（`MODEL`），它既不消去自然数，也不否证实无穷。下表逐个分支写出见证的覆盖范围，以及明确留在外面的东西。

| 分支 | ZFC 的通常做法 | 续编的见证 | 覆盖到哪里 | 留在外面的 |
| :--- | :--- | :--- | :--- | :--- |
| **逻辑与集合** | 一阶逻辑与分离公理，由性质从既有集合中取出子集 | 125 枚幂等字与八元布尔代数 $\mathcal B_8$ | 三根轴上的有限命题运算；子空间与取出它的操作由同一枚字表示；逐点后承由全部右乘与幂等字的左乘保持 | 量词与一般集合构造；$\mathbb F_4^3$ 中 288 条斜线与 72 张斜面，其中过原点的各 18 个要改用 $3\times3$ 矩阵，才由两个固定的词给出交与和（[第 19.7 节](#sec-om-appd-open)）；斜交投影下的后承 |
| **自然数与算术** | 无穷公理给出已完成的 $\omega$ | 模 $2730$ 的五通道环与肢节展开 | 模 $2730$ 的加、减、乘无跨通道进位；每个非负整数经有限步写成基 $2730$ 的肢节 | 跨肢节的进位、越界与大小比较仍须另算；全体自然数只作状态的类型，不当作已完成的对象 |
| **实数** | 戴德金分割或柯西列给出不可数的 $\mathbb R$ | 带收敛模的有理区间流，以 $\sqrt2$ 为例 | 建模的对象恰是可计算实数 | 不可计算实数，例如蔡廷的 $\Omega$ 与施佩克尔序列的极限；两个流是否相等一般不可判定 |
| **几何与拓扑** | 流形、弧长与角度，常用 $\sin$、$\cos$ 与 $\pi$ | 有理单位圆群与八面体模 2 上链 | 有理点的旋转精确封闭；球壳与环筒的一阶上同调可以数完，在双棱锥剖分上还对任意系数群定出 | 弧长与坐标为无理数的角，如 $60^\circ$；一般流形；双棱锥以外的曲面的整系数上同调 |
| **微积分** | $\mathbb R$ 上的 $\varepsilon$–$\delta$ 极限 | $R[\eta]/(\eta^3)$ 中的一次求值 | 多项式，以及分母在该点可逆的有理式 | 一般连续或可微函数；多项式以外由导数反推函数的积分理论 |
| **高阶非构造对象** | 反复取幂集，使用完全选择公理 | 不设对应物 | 模型在定义上只收有效编码的对象 | 不可数幂集、巴拿赫—塔斯基分球所用的不可测集 |

有三格值得多说一句。

**“恰是可计算实数”靠的是宽度趋于零。** 宽度不超过 $2^{-k}$ 的可计算嵌套区间确定唯一的实数，取 $I_k$ 的端点即可把它算到任意精度。反过来，若 $x$ 可计算，取有理数 $r_k$ 使 $\lvert x-r_k\rvert\le2^{-k-1}$，令 $I_k=\bigcap_{j\le k}[r_j-2^{-j-1},\,r_j+2^{-j-1}]$，便得到合格的流（手工推导）。界 $2^{-k}$ 只是统一的写法：可计算的嵌套有理区间只要宽度趋于零，逐项搜索就能为每个 $k$ 找到宽度不超过 $2^{-k}$ 的一级 $f(k)$，把第 $\max(f(0),\dots,f(k))$ 级编为新的第 $k$ 级，便满足它（冻结声明 [`sampling_reaches_dyadic_rate`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.sampling_reaches_dyadic_rate) 由给定的 $f$ 得出这一步）。真正不能少的是宽度趋于零。施佩克尔构造了一列可计算、单调、有界的有理数，极限却不可计算；给它配上一个固定的上界，得到的区间仍然可计算、仍然嵌套，宽度却停在正数上。被排除的是这个极限，不是那列有理数。

**“无进位”只在一个肢节之内。** 模 $2730$ 时五个通道互不干扰，但读出的是余数。$777+2026=2803$ 已经越过一圈，通道里只剩 $73$；单看这组余数，分不清和是 $73$ 还是 $2803$。把加数也重构成整数来比较，由 $73<777$ 才知道越过了一圈；否则就要在相加时另存进位。

**最后一行是选择，不是反驳。** 模型没有证明不可数集合不存在，也没有证明选择公理有矛盾；它只是不把这些对象列入自己的定义域。与[第十八章](ch18-zero-axiom-kernel-and-shadow-bridge.md)的单向阴影函子一样，经典分析仍可在外层照常使用。

## 19.6 证据分层与文献归属 {#sec-om-appd-evidence}

随后五章混用了几种不同强度的证据，下面按[附录 B.2](appendix-b.md#sec-om-appb-epistemic-ledger) 的六层分法说明各自的位置。

::: {.remark #rem-om-appd-evidence-and-literature title="证据分层与文献归属（手工推导、NUM、MODEL 与文献结果）"}
**证据分层。**

- **Lean 冻结定理。** 凡带 Lean 链接的定理盒与行内引用，以所链接的冻结声明为准，不多说一句。公理口径由声明行的记录决定，不因列入续编而改变：严格端记录为 `strict_omega.axioms: []` 的声明属于第 1 层；其余声明建立在 Mathlib 之上，不计入零公理，其中声明行记有官方 `axioms` 的不出标准三公理，缺这一字段的只能给出标准三公理这一许可上界。续编的声明与六卷正文的声明按同一口径计入附录 B 的总账，其中建立在 Mathlib 上的归入第 3 层。续编所引的冻结定理与冻结定义都列在[附录 A 的续编索引](appendix-a.md#sec-om-appa-continuation-index)，并注明各自的公理记录。
- **手工推导与文献结果（第 4 层）。** 本章对直积分解与可计算实数的论证，以及各章标明“手工推导”的部分，都在续编内给出完整论证，由作者与评审负责，不计入 Lean 验证。标明“文献结果”的部分以所引文献为准。
- **精确算术（第 5 层，`NUM`）。** 标有 `NUM` 的算例与计数只涉及整数、分数与有限集合，可逐行复算或逐个枚举。有限枚举只说明枚举到的情形。
- **模型与开放问题（第 6 层）。** [@def-om-appd-throat-coalgebra]、[@def-om-appd-six-tuple]，以及“喉口”“潜无穷”“数据即操作”等读法属 `MODEL`；[@prob-om-appd-open-frontiers] 中的问题属 `OPEN`。

**文献归属。** 各支柱所用的经典结果均非本书首创。

- **集合论与选择公理。** E. Zermelo，“Untersuchungen über die Grundlagen der Mengenlehre. I”（*Math. Ann.* **65**, 261–281, 1908, [10.1007/BF01449999](https://doi.org/10.1007/BF01449999)）；A. Fraenkel，“Zu den Grundlagen der Cantor-Zermeloschen Mengenlehre”（*Math. Ann.* **86**, 230–237, 1922, [10.1007/BF01457986](https://doi.org/10.1007/BF01457986)）；S. Banach 与 A. Tarski，“Sur la décomposition des ensembles de points en parties respectivement congruentes”（*Fund. Math.* **6**, 244–277, 1924, [10.4064/fm-6-1-244-277](https://doi.org/10.4064/fm-6-1-244-277)）。
- **布尔代数与多值逻辑。** G. Boole，*An Investigation of the Laws of Thought*（1854，[10.5962/bhl.title.29413](https://doi.org/10.5962/bhl.title.29413)）；M. H. Stone，“The theory of representations for Boolean algebras”（*Trans. Amer. Math. Soc.* **40**, 37–111, 1936, [10.1090/S0002-9947-1936-1501865-8](https://doi.org/10.1090/S0002-9947-1936-1501865-8)）；J. M. Dunn，“Intuitive semantics for first-degree entailments and ‘coupled trees’”（*Philos. Stud.* **29**, 149–168, 1976, [10.1007/BF00373152](https://doi.org/10.1007/BF00373152)）；N. D. Belnap，“A useful four-valued logic”（载 *Modern Uses of Multiple-Valued Logic*, 5–37, 1977, [10.1007/978-94-010-1161-7_2](https://doi.org/10.1007/978-94-010-1161-7_2)）；G. Priest，“The logic of paradox”（*J. Philos. Logic* **8**, 219–241, 1979, [10.1007/BF00258428](https://doi.org/10.1007/BF00258428)）。
- **同余与潜无穷。** 《孙子算经》卷下第二十六题“物不知数”；C. F. Gauss，*Disquisitiones Arithmeticae*（1801，第 36 条，[10.5479/sil.324926.39088000932822](https://doi.org/10.5479/sil.324926.39088000932822)），以及他 1831 年 7 月 12 日致 H. C. Schumacher 的信（*Briefwechsel zwischen C. F. Gauss und H. C. Schumacher*, C. A. F. Peters 编, 第 2 卷, 第 396 号, Altona, 1860）。
- **余代数。** J. J. M. M. Rutten，“Universal coalgebra: a theory of systems”（*Theoret. Comput. Sci.* **249**, 3–80, 2000, [10.1016/S0304-3975(00)00056-6](https://doi.org/10.1016/S0304-3975%2800%2900056-6)）。
- **可计算与构造性分析。** A. M. Turing，“On computable numbers, with an application to the Entscheidungsproblem”（*Proc. London Math. Soc.* (2) **42**, 230–265, 1936, [10.1112/plms/s2-42.1.230](https://doi.org/10.1112/plms/s2-42.1.230)）；E. Specker，“Nicht konstruktiv beweisbare Sätze der Analysis”（*J. Symb. Logic* **14**, 145–158, 1949, [10.2307/2267043](https://doi.org/10.2307/2267043)）；E. Bishop，*Foundations of Constructive Analysis*（1967）；G. J. Chaitin，“A theory of program size formally identical to information theory”（*J. ACM* **22**, 329–340, 1975, [10.1145/321892.321894](https://doi.org/10.1145/321892.321894)）。
- **有理几何与上同调。** A. Cayley，“Sur quelques propriétés des déterminants gauches”（*J. Reine Angew. Math.* **32**, 119–123, 1846, [10.1515/crll.1846.32.119](https://doi.org/10.1515/crll.1846.32.119)）；N. J. Wildberger，*Divine Proportions*（2005）；H. Poincaré，“Analysis Situs”（*J. Éc. Polytech.* (2) **1**, 1895）；J. W. Alexander，“On the chains of a complex and their duals”（*Proc. Natl. Acad. Sci. USA* **21**, 509–511, 1935, [10.1073/pnas.21.8.509](https://doi.org/10.1073/pnas.21.8.509)）；A. N. Hirani，*Discrete Exterior Calculus*（加州理工学院博士论文，2003，[10.7907/ZHY8-V329](https://doi.org/10.7907/ZHY8-V329)）。
- **除幂导数与幂零射流。** H. Hasse 与 F. K. Schmidt，“Noch eine Begründung der Theorie der höheren Differentialquotienten in einem algebraischen Funktionenkörper einer Unbestimmten”（*J. Reine Angew. Math.* **177**, 215–237, 1937, [10.1515/crll.1937.177.215](https://doi.org/10.1515/crll.1937.177.215)）；A. Weil，“Théorie des points proches sur les variétés différentiables”（载 *Géométrie différentielle*, Colloques Internationaux du CNRS **52**, 111–117, Strasbourg, 1953）；A. Kock，*Synthetic Differential Geometry*（第二版，2006，[10.1017/CBO9780511550812](https://doi.org/10.1017/CBO9780511550812)）。
:::

## 19.7 仍然开放的三个方向 {#sec-om-appd-open}

分界表右侧的几格并非都同样遥远。有些已有现成答案，只是尚未接进这枚 12 位字；有些被一处已知的障碍挡住；余下的才是问题。下面每一项都先把已知的部分划出去。

::: {.problem #prob-om-appd-open-frontiers title="仿射子空间与幂对象、区间流的内生分析、射流网格的收敛界（OPEN）"}
1. **仿射子空间与幂对象。** 允许轴与轴混合，把乘子换成 $3\times3$ 的 $\mathbb F_4$ 矩阵，一枚变换便占 $18+6=24$ 位，此时每个非空仿射子空间都是某个幂等仿射映射的像。代价是投影不再唯一，而且即使两个像相交，乘积也未必给出交集：$Q(x)=(x_1+x_2,\,0,\,0)$ 与 $R(x)=(0,\,x_1+x_2,\,0)$ 都幂等，两个像只交于原点，$Q\circ R$ 的像却是整条第一轴（手工推导）。逐轴的情形则不同，像相交时乘积恰给出交集（见[第二十章](ch20-idempotent-projections-and-boolean-kernel.md#sec-om-appd-idempotent-logic)）。$\mathbb F_4^3$ 的线性子空间格不存在正交补（由 [@thm-om-appd-orthocomplement-classification] 代入维数 $3$，见本题之后），因而不能照搬量子逻辑的正交模结构。线性子空间的交与和已能由两个固定的词给出，$\mathcal B_8$ 的否定、$\kappa_6$ 与复合 $\star$ 共用一个后承关系时能做到哪一步也已算清，都见本题之后。幂对象则不会现成出现：以带载荷喉口流为实现子的组装范畴，每个点配一个非空的实现子集，态射须由同一枚变换统一实现；只要实现子不少于两个，它就没有子对象分类子，也就是终对象没有幂对象，与是否借用外部幂集无关；空对象仍有幂对象，即终对象，所以缺的是“每个对象都有幂对象”（手工推导，见姊妹卷[§38.59.1.1](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md#sec-ch38-59-1-1)）。待解决的是：能否用同一个否定与固定的词，对任意两个有公共点的仿射子空间给出它们的交，以及包含两者的最小仿射子空间；命题中含有斜交投影时，怎样扩展逐轴的后承；以及能否不借用外部幂集，把这样的组装范畴扩充成每个对象都有幂对象的范畴。有效拓扑斯的经典构造（J. M. E. Hyland，“The effective topos”，载 *The L. E. J. Brouwer Centenary Symposium*, 165–216, 1982, [10.1016/S0049-237X(09)70129-6](https://doi.org/10.1016/S0049-237X%2809%2970129-6)）是对照的基准，不是答案。
2. **区间流上的内生分析。** 可计算实数的四则运算与远离零的求逆在可计算分析中早有标准做法。有理区间流的加、乘与避零求逆已有冻结定理，都直接在流上陈述，等价用逐级相交表达，不对流取商：一般有序环、有序域上的版本建立在 Mathlib 上；有理端点的版本在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext`；运算结果按规定的速率重新编号时各该取哪一级，也已在同一严格库内证明（见[第二十二章](ch22-pell-interval-streams.md#sec-om-appd-stream-arithmetic)）。这些运算已经落到带起点的机器上，积分与谱理论也有了第一部分，都见本题之后。待完成的是，仍在这个严格库内，并且只用流与逐级相交关系，给出以下各项的形式化证明：这些机器的编码有限、转移可计算，从而落进 $\mathcal S^{\mathrm{real}}_{42}$；在有理点取无理值的函数的积分，指数、正弦与平方根都在其中；端点由流给出的积分；任意阶矩阵乃至算子的谱理论。收敛定理必须带显式的模；施佩克尔的例子表明，单调有界本身不足以给出可计算的极限。拓扑一侧，固定环筒的整系数一阶上同调就是 $\mathbb Z$，它模 $2$ 取余便给出 $\mathbb F_2$，细分不改变结果；待定的是每一层都开出新孔、空间随层数变化时的极限。
3. **射流网格与连续方程。** [第八章](ch08-dfinite-jets-and-cayley-unification.md)已给出任意阶射流环中的指数、三角与凯莱射流及其形式复合。有理系数多项式的射流已经与带误差界的区间流接上，见本题之后。待完成的是把这种耦合推广成对可计算初等函数与特殊函数封闭的求导演算。对偏微分方程，线性差分格式的稳定性与收敛已有经典理论（P. D. Lax 与 R. D. Richtmyer，“Survey of the stability of linear finite difference equations”，*Comm. Pure Appl. Math.* **9**, 267–293, 1956, [10.1002/cpa.3160090206](https://doi.org/10.1002/cpa.3160090206)）；由 $R[\eta]/(\eta^3)$ 网格构造的具体格式能否对波动方程，特别是对非线性曲率流，给出显式误差界，仍待证明。
:::

先说后两项中已经完成的部分，再回到第 1 项。

第 2 项中，运算已经落到带起点的机器上，也就是 [@def-om-appd-throat-coalgebra] 的三元组，只是不要求编码有限、转移可计算。搭和与积只用两种部件。一种把两台机器的状态配成一对，每走一步，对两份输出施行同一个运算：[第 $k$ 项就是两个第 $k$ 项的运算结果，只要有一台已经停下就没有这一项](lean:D5/S3/Combinatorics/AutomataCircuits/PointedMachineReadouts.pair_machine_readout)，所以它永不停止当且仅当两台都永不停止。另一种改换读取的步数：[从第 $m$ 项起读，或沿一列不减的步数挑着读，仍由一台机器完成](lean:D5/S3/Combinatorics/AutomataCircuits/PointedMachineReadouts.later_start_and_chosen_indices)，只要开始读的那一项还在。用它们搭出的[和](lean:D5/S3/Analysis/IntervalStreams/PointedIntervalMachines.sum_machine)与[积](lean:D5/S3/Analysis/IntervalStreams/PointedIntervalMachines.product_machine)各是一台机器，[避零的逆](lean:D5/S3/Analysis/IntervalStreams/PointedIntervalMachines.inverse_machine)只需改换起点，再把每份输出取倒数，也是一台机器，不过须先给出一个区间已经避开零的步数；已知收敛模时，[按模重新编号](lean:D5/S3/Analysis/IntervalStreams/PointedIntervalMachines.reindexed_machine)也由一台机器给出。起点各后移多少步，[源定义](https://github.com/the-omega-institute/omegamath/blob/4c4e845e628f5b407d11700faf2b040c238c1c92/src/OmegaMath/Computability/IntervalMachine/Arithmetic.lean#L202-L322)写得明白：和的第 $k$ 项读两台[机器](https://github.com/the-omega-institute/omegamath/blob/4c4e845e628f5b407d11700faf2b040c238c1c92/src/OmegaMath/Computability/Machine.lean#L28-L56)的第 $k+1$ 项；积在两台所读的区间大小分别不超过 $2^s$ 与 $2^t$ 时，读第 $k+t+1$ 项与第 $k+s+1$ 项；逆在第 $n$ 项的区间离零至少 $2^{-t}$ 时，读第 $k+\max(n,2t)$ 项。[第 22.5 节](ch22-pell-interval-streams.md#sec-om-appd-stream-arithmetic)对流求逆，只读到第 $\max(n,k+2t)$ 级；机器不数自己走过几步，只把起点后移一次，所以可能多读几项。原来的机器若永不停止，读出的有理区间逐级嵌套，第 $k$ 个的宽度不超过 $2^{-k}$，那么和、积与逆的机器也是如此；重新编号则让区间已逐级嵌套、宽度却只由收敛模控制的机器达到这一速率。两台这类机器写的是同一个数，指的就是它们逐级相交；[逐级相交在它们之间是等价关系](lean:D5/S3/Analysis/IntervalStreams/PointedIntervalMachines.overlap_is_equivalence)，和、积、逆都与它相容，状态与分数仍不必取商。除有效性以外，$\mathcal S^{\mathrm{real}}_{42}$ 的条件至此全部满足。

积分已有第一部分。设一个函数在有理点取有理值，并有一个区间延拓：它把某个定义区间内的有理区间送到有理区间，在每个有理点上的值含有函数值，输入缩小时值也缩在原来的值之内，并附有宽度的模。取这个定义区间内的有理端点 $a\le b$，把 $[a,b]$ 等分成 $2^n$ 段，每段的长度乘以延拓在这一段上的值，逐段相加，便是第 $n$ 层的和。[各层的和一层套一层；延拓的值若至多是输入的 $M$ 倍宽，第 $n$ 层的宽度便不超过 $M(b-a)^2/2^n$](lean:D5/S3/Analysis/IntervalIntegral/ExtensionIntegrals.enclosures_nested_and_narrow)。一般的延拓则由那个模算出该读哪些层，读出的[积分是区间流](lean:D5/S3/Analysis/IntervalIntegral/ExtensionIntegrals.integral_is_interval_stream)，第 $k$ 个区间的宽度不超过 $2^{-k}$。按逐级相交理解，积分[是线性的](lean:D5/S3/Analysis/IntervalIntegral/ExtensionIntegrals.integral_linear)，并且[可以在有理点处拆开](lean:D5/S3/Analysis/IntervalIntegral/ExtensionIntegrals.integral_additive)；它也[是单调的](lean:D5/S3/Analysis/IntervalIntegral/ExtensionIntegrals.integral_monotone)。同一个函数可以有许多种延拓，积分却只认函数：[两个延拓在 $[a,b]$ 的每个有理点都含有它的值，两个积分便逐级相交](lean:D5/S3/Analysis/IntervalIntegral/ExtensionIntegrals.integral_depends_on_point_values)。边界也在这里：附有宽度模的延拓[在每个有理点上只取单独一个有理数](lean:D5/S3/Analysis/IntervalIntegral/ExtensionIntegrals.extension_has_rational_point_values)，指数函数这样在有理点取无理值的函数便不在其列。

具体的函数可以把速率写明。对有理系数多项式 $p$，按霍纳格式逐步作区间运算就是一个延拓，倍数 $M$ 由系数与端点算出，[每一层的和都含有 $Q(b)-Q(a)$](lean:D5/S3/Analysis/IntervalIntegral/ComputedIntegrals.polynomial_enclosures)，$Q$ 是逐项写出的原函数；[落在积分全部区间里的有理数也恰有这一个](lean:D5/S3/Analysis/IntervalIntegral/ComputedIntegrals.polynomial_integral)，[换用在 $[a,b]$ 的有理点上含有 $p$ 值的任何延拓，它仍是唯一的一个](lean:D5/S3/Analysis/IntervalIntegral/ComputedIntegrals.extension_of_polynomial_integral)。多项式并不是必需的。设 $f$ 在 $[a,b]$ 的有理点上取有理值，且 $\lvert f(x)-f(y)\rvert\le L\lvert x-y\rvert$，$L\ge0$，那么在每段 $[u,v]$ 上取以 $(f(u)+f(v))/2$ 为中心、宽 $L(v-u)$ 的区间，[便得到一个延拓，第 $n$ 层的宽度恰为 $L(b-a)^2/2^n$](lean:D5/S3/Analysis/IntervalIntegral/ComputedIntegrals.lipschitz_function_integral)。反过来，[值至多是输入 $M$ 倍宽的延拓，所代表的函数必以 $M$ 为利普希茨常数](lean:D5/S3/Analysis/IntervalIntegral/ComputedIntegrals.lipschitz_condition_of_linear_width)，所以恰是利普希茨函数才有这样的延拓。$1/x$ 是一个现成的例子：$0<a\le b$ 时[它的积分是区间流，第 $n$ 层的宽度恰为 $(b-a)^2/(ab\,2^n)$](lean:D5/S3/Analysis/IntervalIntegral/ComputedIntegrals.reciprocal_integral)。

谱的一侧只到二阶与三阶，它建立在多项式的零点上。设 $p$ 是有理系数多项式，$l\le r$ 为有理数，$p(l)\le0\le p(r)$。[逐次取半得到一列嵌套区间，第 $k$ 个的宽度恰为 $(r-l)/2^k$，$p$ 在每个区间的左端不为正、右端不为负](lean:D5/S3/Analysis/IntervalStreams/PolynomialZeros.halving_encloses_zero)。本段与下段说多项式在区间两端“变号”，指它在一端不为正、在另一端不为负，取零时两边都算；说区间“夹住”一个数，指的就是多项式在它的两端这样变号，不另造实数。夹住的是不是同一个零点，看导数：若 $p$ 的导数在一个有理区间的每个有理点上都为正，或都为负，[其中任意两列这样的区间都逐级相交](lean:D5/S3/Analysis/IntervalStreams/PolynomialZeros.zero_enclosures_overlap)。二次多项式 $x^2-tx+d$ 可以说得更全。[它在某个有理区间的两端变号，当且仅当判别式 $t^2-4d$ 非负，此时两列区间分别在 $t/2$ 的左右夹住较小与较大的零点](lean:D5/S3/Analysis/IntervalStreams/PolynomialZeros.quadratic_zeros)；[在 $t/2$ 同一侧夹住零点的任意两个区间相交，重根也不例外](lean:D5/S3/Analysis/IntervalStreams/PolynomialZeros.quadratic_enclosures_overlap)；[从一个可以算出的级数起，左右两列彼此分开，当且仅当判别式不为零](lean:D5/S3/Analysis/IntervalStreams/PolynomialZeros.quadratic_zeros_separate_iff)。

特征值就是特征多项式的零点。设二阶有理矩阵 $A$ 的第一行为 $a,b$，第二行为 $c,d$。[对有理数 $x$，$Av=xv$ 有非零的有理解 $v$，当且仅当特征多项式在 $x$ 处为零；对称矩阵的判别式总不为负](lean:D5/S3/LinearAlgebra/Matrix/RationalEigenvalueEnclosures.eigenvalue_criteria)。判别式非负时，不论 $A$ 是否对称，[都有两列有理区间分别夹住两个特征值](lean:D5/S3/LinearAlgebra/Matrix/RationalEigenvalueEnclosures.eigenvalue_enclosures)。对称时可以从对角元出发二分，[第 $k$ 级的宽度恰为 $\lvert b\rvert/2^k$，得到的区间与前面两列逐级相交](lean:D5/S3/LinearAlgebra/Matrix/RationalEigenvalueEnclosures.symmetric_eigenvalue_enclosures)；从第一级起，两列区间[至少相隔 $\max(\lvert a-d\rvert,\lvert b\rvert)$](lean:D5/S3/LinearAlgebra/Matrix/RationalEigenvalueEnclosures.symmetric_eigenvalue_gap)。特征向量也随之有了近似：在夹住特征值的区间里任取有理数 $x$，若 $b\ne0$，向量 $v=(1,(x-a)/b)$ 使 $Av=xv$ 的第一个分量精确成立，[第二个分量的误差不超过区间的宽度乘以一个由矩阵与起始区间算出的常数](lean:D5/S3/LinearAlgebra/Matrix/RationalEigenvalueEnclosures.approximate_eigenvectors)；$c\ne0$ 时对调两个坐标即可，$b=c=0$ 时两个坐标向量就是特征向量。对三阶有理矩阵，须先给出三个从左到右严格分开的有理区间，即每个的右端小于下一个的左端，特征多项式在其上依次上升、下降、上升地穿过零，此后[逐次二分便夹住三个特征值](lean:D5/S3/LinearAlgebra/Matrix/RationalEigenvalueEnclosures.three_isolated_eigenvalues)。只有三个特征值是互不相同的实数时才有这样三个区间；怎样找到它们，定理没有说。

第 3 项中，设 $p$ 是有理系数多项式，$x$、$h$ 为有理数。二阶射流在步长 $h$ 处预测的值是 $p(x)+p'(x)h+p^{[2]}(x)h^2$。只要区间 $J$ 含有三阶除幂导数在 $x$ 与 $x+h$ 之间每个有理点上的值，[$p(x+h)$ 减去预测便落在 $h^3J$ 中](lean:D5/S3/Analysis/PolynomialTaylorIncrement.jet_prediction_enclosure)。一般地，若 $J$ 含有 $n$ 阶除幂导数在这些点上的值，只留次数小于 $n$ 的各项的泰勒多项式[误差便落在 $h^nJ$ 中](lean:D5/S3/Analysis/PolynomialTaylorIncrement.taylor_error_enclosure)。条件不能放宽：区间 $I$ 的两端不同时，$J$ 对 $I$ 中所有的 $x$、$x+h$（$h\ne0$）都适用，[当且仅当它含有该阶除幂导数在 $I$ 的每个有理点上的值](lean:D5/S3/Analysis/PolynomialTaylorIncrement.taylor_error_enclosure_iff)。不想逐点查导数，也可以只看系数：$\lvert x\rvert$ 与 $\lvert x+h\rvert$ 都不超过 $R$ 时，把 $p$ 的系数换成各自的绝对值，取所得多项式的 $n$ 阶除幂导数在 $R$ 处的值 $C$，[误差的绝对值便不超过 $C\lvert h\rvert^n$，单项式 $cx^n$ 的误差则恰为 $ch^n$](lean:D5/S3/Analysis/PolynomialTaylorIncrement.taylor_error_bound)。换到区间流上，[多项式把逐级相交的区间流送到逐级相交的区间流](lean:D5/S3/Analysis/IntervalStreams/PolynomialEvaluation.polynomial_respects_overlap)，因而是流所代表的数的函数，[各阶除幂导数也把区间流送到区间流](lean:D5/S3/Analysis/IntervalStreams/PolynomialEvaluation.derivative_streams)；两处都从算出的一级读起，速率便仍是 $2^{-k}$。导数与差商的关系不必经过极限：[在每一级读入的区间里任取两个不同的有理点，它们的差商都落在一阶导数的区间值中](lean:D5/S3/Analysis/IntervalStreams/PolynomialEvaluation.difference_quotient_in_derivative_stream)。点与步长都只由区间流给出时，[带余项的泰勒公式逐级成立](lean:D5/S3/Analysis/IntervalStreams/PolynomialEvaluation.taylor_formula_along_streams)。中心二阶差商与二阶导数之差也有[以 $h^2$ 计的显式界](lean:D5/S3/Analysis/PolynomialTaylorIncrement.second_difference_error)。第 2、3 项引用的这些定理在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`；官方端除配对机器一条也为 `[]` 外，都记有 `propext`。

回到第 1 项。线性子空间的交与和能不能用固定的词写出，取决于两个选择：否定在不是投影的矩阵上取什么值，每个子空间由哪一枚投影代表。选得合适，两个词就够了。

::: {.theorem #thm-om-appd-subspace-words title="两个固定的词给出线性子空间的交与和" lean="D5/S3/LinearAlgebra/ChosenProjectionWords.negation_laws D5/S3/LinearAlgebra/ChosenProjectionWords.linear_subspace_has_one_chosen_projection D5/S3/LinearAlgebra/ChosenProjectionWords.words_give_intersection_and_sum"}
$\mathbb F_4$ 上的 $3\times3$ 矩阵 $P$ 满足 $P^2=P$ 时称为投影，不要求它对称。对每个 $3\times3$ 矩阵 $X$，令 $N(X)=1-X$，若 $X$ 是投影；令 $N(X)=X$，若 $X$ 不是投影。

1. 对每个 $X$ 有 $N(N(X))=X$，$N(X^{\mathsf T})=N(X)^{\mathsf T}$，且对每个可逆矩阵 $g$ 有 $N(gXg^{-1})=g\,N(X)\,g^{-1}$；$X$ 是投影时，$N(X)$ 也是投影。
2. 可以选定 $44$ 枚投影，使 $\mathbb F_4^3$ 中每个可以判定向量是否属于它的线性子空间，都恰是其中一枚的像；选定了 $P$，也就选定了 $1-P$。
3. 对其中任意两枚 $P$、$Q$，令 $W=N(P)\,QPQ$。则 $QPQ\,N(W)$ 是投影，像为 $\operatorname{im}P\cap\operatorname{im}Q$；$N\bigl(N(W)\,N(P)\,N(Q)\,N(P)\bigr)$ 也是投影，像为 $\operatorname{im}P+\operatorname{im}Q$。
:::

::: {.proof}
关键在中间的词 $W$。若 $W^2=W$，则 $W\,N(W)=N(W)\,W=0$。前一个等式说明 $QPQ\,N(W)$ 的值同时落在两个像里，而两个像的公共点都被它固定；后一个等式说明 $Y=N(W)N(P)N(Q)N(P)$ 在两个像上都取零。另一方面，$N(P)$、$N(Q)$、$N(W)$ 每作用一次，向量只改变 $\operatorname{im}P+\operatorname{im}Q$ 中的一个向量，所以 $v-Yv$ 总在这个和里。两件事合起来，$Y$ 是投影，它的补 $1-Y$ 的像恰是和。投到两条不同直线的 $P$、$Q$ 总满足 $W^2=m(1-m)W$，其中 $m=\operatorname{tr}(PQ)$，而 $m(1-m)$ 在 $\mathbb F_4$ 中只能是 $0$ 或 $1$。$m=0$ 时 $QPQ=mQ=0$，从而 $W=0$，等式 $W^2=W$ 仍成立，所以只有 $m=1$ 可能出错；两张不同平面则看补投影之积的迹。一条直线配一张平面时，$W^2$ 等于 $W$ 或为零；$W^2=0$ 而 $W\ne0$ 时，两个像只交于原点、和为全空间，两个词直接算出 $0$ 与 $1$，仍然正确。选法如下：把 $\mathbb F_4^3$ 看作六十四元域 $\mathbb F_4[t]/(t^3-\omega)$，记 $\operatorname{Tr}$ 为取常数项系数，过 $p$ 的直线选投影 $x\mapsto p\operatorname{Tr}(x/p)$，平面选这些投影的补，零空间与整个空间选 $0$ 与 $1$。逐对检查可知，两条不同直线的 $\operatorname{tr}(PQ)$ 总不为 $1$。完整证明由 Lean 内核检查。
:::

把 $(a,0)\in\mathcal B_8$ 看作对角矩阵，它是投影，$N$ 在其上就是原来的 $\neg$（手工推导）。和必须借否定得到：乘积的像总含于最左因子的像，所以除非一个像包含另一个，单凭复合两枚给定的投影得不到它们的和，而包含时和就是较大的那个像，用不着复合；$\mathcal B_8$ 的并也是借否定得到的（手工推导）。12 位字本身写不出斜子空间的交与和，因为它们的像都与坐标轴平行（[@ex-om-appd-oblique-flats]）。

这两个词也有明确的限度。它们给出的投影有正确的像，却未必是选定的那一枚，所以[不能直接嵌套](lean:D5/S3/LinearAlgebra/ChosenProjectionWords.words_cannot_be_nested)：有选定的 $P$、$Q$、$R$，把求和的词用在求交的结果与 $R$ 上，得不到到两者之和的投影。换一种选法也无济于事。[只要 $1-P$ 总随 $P$ 一起被选定，那么不论 $N$ 换成哪个与坐标变换相容的运算，由它与积、和、数乘写成的任何一个固定式子，都不能对每一对选定的投影给出选定的那枚到和的投影，对交也是如此](lean:D5/S3/LinearAlgebra/ChosenProjectionWords.no_complemented_choice_is_closed)。若 $P$、$Q$ 是任意两枚投影，[两个词何时成立有准确的条件](lean:D5/S3/LinearAlgebra/ChosenProjectionWords.words_valid_iff_trace_condition)：求交的词失效，恰在 $P$、$Q$ 投到两张不同的平面且 $\operatorname{tr}\bigl((1-P)(1-Q)\bigr)=1$ 时；求和的词失效，恰在它们投到两条不同的直线且 $\operatorname{tr}(PQ)=1$ 时。[@thm-om-appd-subspace-words] 所引的三条与这一段所引的三条声明，在严格端都只用 `OmegaInit` 与 `OmegaMath`，两端的公理记录都是 `[]`。

至于后承，单轴四态上可取贝尔纳普的定义，它在 `00`、`11` 上还原为经典后承。$\mathcal B_8$ 的否定、$\kappa_6$ 与复合 $\star$ 可以共用一个后承关系：两种否定都把它颠倒，右乘任何字都保持它，左乘则只有幂等字保持它。论证是手工推导，写在[第 20.6.1 节](ch20-idempotent-projections-and-boolean-kernel.md#sec-om-appd-pointwise-consequence)。

第 1 项还说 $\mathbb F_4^3$ 的线性子空间格没有正交补。所谓正交补，是一个颠倒包含关系的对合 $U\mapsto U^\perp$，满足 $U\cap U^\perp=0$ 与 $U+U^\perp=V$，这里 $V$ 是整个空间。标量只有有限多个时，哪些空间有正交补，答案是完整的。

::: {.theorem #thm-om-appd-orthocomplement-classification title="有限除环上正交补的存在" lean="D5/S3/Geometry/FiniteGeometry/SubspaceOrthocomplements.exists_orthocomplement_iff"}
设 $K$ 是有限除环，$V$ 是 $K$ 上的向量空间，不要求维数有限。$V$ 的子空间格上存在映射 $U\mapsto U^\perp$，使得

1. $U\subseteq W$ 蕴含 $W^\perp\subseteq U^\perp$；
2. $(U^\perp)^\perp=U$；
3. $U\cap U^\perp=0$ 且 $U+U^\perp=V$，

当且仅当 $\dim V\le1$，或者 $\dim V=2$ 且 $\lvert K\rvert$ 为奇数。
:::

::: {.proof}
维数大于 $2$ 时，总有一维子空间 $U\subseteq U^\perp$，与第 3 条矛盾。维数为 $2$ 时，$U\mapsto U^\perp$ 把 $\lvert K\rvert+1$ 个一维子空间两两配对，没有一个留在原处，所以 $\lvert K\rvert+1$ 是偶数；反过来，个数为偶数时任意配对，再互换 $0$ 与 $V$，便得到所求的映射。维数不超过 $1$ 时，互换 $0$ 与 $V$ 即可。完整证明由 Lean 内核检查。
:::

$V=K^d$ 只有有限多个坐标，并且子空间由布尔函数给出时，同一分类另有声明 [`orthocomplement_iff`](lean:D5/S3/Geometry/FiniteGeometry/CoordinateSpaceOrthocomplements.orthocomplement_iff)，它在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext`、`Classical.choice` 与 `Quot.sound`。

代入 $K=\mathbb F_4$（手工推导）：$\mathbb F_4^3$ 的维数是 $3$，没有正交补；$\mathbb F_4^2$ 也没有，因为 $4$ 是偶数。

维数大于 $2$ 时，障碍不只针对正交补。只要 $K$ 有限、$\dim V>2$，子空间格的每个反自同构，即自身与逆都颠倒包含关系的可逆映射 $U\mapsto U^\perp$，都有一维子空间 $U\subseteq U^\perp$，既不必假设它是对合，也不必假设它取补（[`exists_self_orthogonal`](lean:D5/S3/Geometry/FiniteGeometry/SubspaceOrthocomplements.exists_self_orthogonal)）。$V=K^d$、$3\le d<\infty$ 且子空间由布尔函数给出时，这一条也另有声明 [`self_orthogonal_line`](lean:D5/S3/Geometry/FiniteGeometry/CoordinateSpaceOrthocomplements.self_orthogonal_line)，两端的公理记录与 `orthocomplement_iff` 相同。

三维时，若 $U\mapsto U^\perp$ 还是对合，这样的子空间可以数出来。$n$ 阶有限射影平面的每条直线上有 $n+1$ 个点，阶至少为 $2$；$\mathbb F_4^3$ 的 $21$ 个一维子空间与 $21$ 个二维子空间就是一个四阶射影平面的点与直线。平面的**配极**把点送到直线，并且 $p$ 落在 $q$ 的像上时，$q$ 也落在 $p$ 的像上；落在自己的像上的点称为**绝对点**。

::: {.theorem #thm-om-appd-polarity-absolute-points title="配极的绝对点个数" lean="D5/S3/Geometry/FiniteGeometry/PolarityAbsolutePoints.absolute_point_count"}
设 $n$ 是一个有限射影平面的阶，$\varphi$ 把每个点送到一条直线，且对任意两点 $p,q$，由 $p\in\varphi(q)$ 可推出 $q\in\varphi(p)$。记 $N$ 为满足 $p\in\varphi(p)$ 的点 $p$ 的个数。

1. 若 $n$ 不是平方数，则 $N=n+1$。
2. 若 $n=s^2$，$s$ 为自然数，则有自然数 $k$ 使 $N=s^2+1+2ks$，且 $2k+s\le s^2$。
:::

::: {.proof}
数一次迹。对称性迫使 $\varphi$ 为双射。令 $A_{pq}=1$ 当 $p\in\varphi(q)$，否则为 $0$，则 $A$ 对称，且 $A^2=nI+J$，$J$ 是全一矩阵。$A$ 在全一向量上的特征值是 $n+1$，在与它正交的向量上只能是 $\pm\sqrt n$，两者的重数之和 $n^2+n$ 是偶数，重数之差也就是偶数 $2k$，所以 $N=\operatorname{tr}A=n+1+2k\sqrt n$，$k$ 是整数。$\sqrt n$ 为无理数时，$k$ 只能是 $0$；$n=s^2$ 时，逐条直线清点绝对点，便得到 $k$ 的上下界。完整证明由 Lean 内核检查。
:::

所以每个配极至少有 $n+1$ 个绝对点。在 $\mathbb F_4^3$ 的平面上，$n=4$、$s=2$，条件 $2k+2\le4$ 只留下 $k=0,1$，绝对点必是 $5$ 个或 $9$ 个（手工推导）。两种都会出现（手工推导，并经 `NUM` 枚举全部 $21$ 个点）：由 $x_1y_1+x_2y_2+x_3y_3=0$ 给出的配极，绝对点满足 $x_1^2+x_2^2+x_3^2=(x_1+x_2+x_3)^2=0$，恰是一条直线上的 $5$ 个点；由 $x_1y_1^2+x_2y_2^2+x_3y_3^2=0$ 给出的配极，绝对点满足 $x_1^3+x_2^3+x_3^3=0$，而非零元的立方都是 $1$，所以恰有两个坐标非零，共 $3\cdot3=9$ 个点。

去掉对称性，仍留下一条同余式。设 $\varphi,\psi$ 都把点送到直线，且 $p\in\varphi(q)$ 蕴含 $q\in\psi(p)$，这样的 $\varphi$ 称为**对射**。它的绝对点个数 $a$ 满足 $n\mid(a-1)^2$（[`correlation_absolute_point_count`](lean:D5/S3/Geometry/FiniteGeometry/PolarityAbsolutePoints.correlation_absolute_point_count)）。因为 $n\ge2$ 不整除 $1$，$a$ 不会是 $0$；当 $n=4$ 时，这条同余式只说明 $a$ 是奇数（手工推导）。

关于正交补、反自同构与绝对点，上文所引的四条一般声明都建立在 Mathlib 上，冻结记录的公理为 `propext`、`Classical.choice` 与 `Quot.sound`，不计入零公理。`orthocomplement_iff` 与 `self_orthogonal_line` 只讲 $V=K^d$、子空间由布尔函数给出的情形；说 $\mathbb F_4^2$ 与 $\mathbb F_4^3$ 没有正交补，用这一情形就够了。这些声明形式化的是经典结果（`文献结果`）。关于绝对点，P. Dembowski 的 [*Finite Geometries*](https://link.springer.com/book/10.1007/978-3-642-85820-6)（Springer, 1968，第 3.3 节，151–153 页）把上面的同余式和配极的一般计数式 $n+1+2r\sqrt n$（整数 $r\ge0$）归于 R. W. Ball（“Dualities of finite projective planes”，*Duke Math. J.* **15**, 929–940, 1948）与 Hoffman、Newman、Straus、Taussky（1956）；据同一节，配极至少有 $n+1$ 个绝对点、$n$ 不是平方数时恰有 $n+1$ 个，首先由 R. Baer 证明（“Polarities in finite projective planes”，*Bull. Amer. Math. Soc.* **52**, 77–93, 1946, [10.1090/S0002-9904-1946-08506-7](https://doi.org/10.1090/S0002-9904-1946-08506-7)）。平方阶的上界 $n\sqrt n+1$ 归于 M. Seib（“Unitäre Polaritäten endlicher projektiver Ebenen”，*Arch. Math.* **21**, 103–112, 1970, [10.1007/BF01220887](https://doi.org/10.1007/BF01220887)），据 A. Bishnoi、S. Mattheus 与 J. Schillewaert，“Minimal multiple blocking sets”（[arXiv:1703.07843v3](https://arxiv.org/abs/1703.07843v3)）。

关于子空间格，C. Herrmann 与 M. S. Roddy 的定理 2.10（“Proatomic modular ortholattices: Representation and equational theory”，[arXiv:1501.02477v1](https://arxiv.org/abs/1501.02477v1)）描述了全部有限模正交格，有限维空间何时有正交补可由它推出；该文把这一描述归于 Baer 以及 G. Birkhoff 与 J. von Neumann。

至于反自同构总有一维子空间 $U\subseteq U^\perp$，三维情形即有限射影平面的对射必有绝对点（据 Dembowski 第 3.3 节结果 1）；更高的有限维情形是 A. Devillers、J. Parkinson 与 H. Van Maldeghem 关于球面建筑的一条定理的特例（“Automorphisms and opposition in twin buildings”，[arXiv:1203.6172v1](https://arxiv.org/abs/1203.6172v1)，定理 1.2 与摘要）；所引声明的证明直接归约到一个三维子空间。

这三个方向都从同一处边界出发：有限数据可以完整核对，生成规则可以逐步执行，而从规则通向极限的那一段必须另交证明。随后五章要做的，就是先把前两件事做扎实。第二十章从最简单的方程 $P\star P=P$ 开始。
