# 第二十章 幂等投影、布尔八元核与逻辑支柱 {#sec-om-appd-idempotent-logic}

经典集合论把“哪些点满足一个条件”和“怎样把一个点送到另一个点”分开存放：前者是子集，后者是函数，而函数又被编码为有序对的子集。[第一章](ch01-axiom-omega-and-cic.md#sec-ch01-bare-cic)从另一端审视这套装置，追问裸内核在不添加选择、商与命题外延性时还剩下什么。本章给出一个可以整个枚举的有限模型。模型只有 4096 个操作，其中 125 个做第二遍等于没做。每个这样的操作同时扮演两个角色：它是一条断言，又以自己的像给出满足这条断言的点集。

载体沿用[第十九章](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-carrier)的约定。四元域 $\mathbb F_4$ 的元素写作 $0,1,2,3$，加法 $\oplus$ 是按位异或，乘法 $\odot_4$ 满足 $2\odot_4 2=3$、$2\odot_4 3=1$、$3\odot_4 3=2$。六位字 $x\in\{0,\dots,63\}$ 按四进制拆成三根轴，记 $x=(x_1,x_2,x_3)$，数值为 $x_1+4x_2+16x_3$。十二位字 $H=64a+b$ 记作 $(a,b)$，它的作用与复合逐轴计算：

$$
\begin{aligned}
T_{(a,b)}(x)&=(a\odot_4 x)\oplus b,\\
(a,b)\star(c,d)&=\bigl(a\odot_4 c,\;(a\odot_4 d)\oplus b\bigr).
\end{aligned}
$$

于是 $T_{H\star K}=T_H\circ T_K$，幺元是 $1344=(21,0)$，因为 $21=(1,1,1)$。这个闭合幺半群记作 $\mathcal M_{4096}$，它的来历见[姊妹卷 §38.58](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s58-closed-4096-transformation-monoid-and-data-operation-homoiconicity.md)。

## 20.1 做两遍等于做一遍 {#sec-om-appd-assertion-as-operation}

“把一个点压到地板上”是一个动作。已经躺在地板上的点再压一次，位置不变。所以只要知道这个动作，就能反过来认出地板：它恰是那些被压之后不动的点。

这句话对任何满足 $T\circ T=T$ 的映射都成立。若 $x=T(y)$ 落在像里，则 $T(x)=T(T(y))=T(y)=x$；反过来，若 $T(x)=x$，则 $x$ 当然是像点。因此

$$
\operatorname{im}T=\{x:T(x)=x\}.
$$

等式右端是一次检验，左端是一个集合。检验“$x$ 是否属于这个集合”，只需执行 $T$ 一次，再比较两个六位字。

::: {.definition #def-om-appd-idempotent-assertion title="幂等断言、像与秩"}
称 $P\in\mathcal M_{4096}$ 为**幂等断言**，若 $P\star P=P$。它的**像**为 $\operatorname{im}P=\{T_P(x):0\le x\le63\}$，也就是 $T_P$ 的不动点集。对 $P=(a,b)$，记 $r(P)$ 为 $a$ 的非零坐标个数，称为 $P$ 的**秩**。全体幂等断言记作 $\mathcal E_{125}$。
:::

## 20.2 单轴：十六个映射里的五个 {#sec-om-appd-axis-idempotents}

三根轴互不干扰，先看一根。单轴映射 $x\mapsto(a\odot_4 x)\oplus b$ 有 $4\times4=16$ 个。它的平方是 $(a\odot_4 a,\;(a\odot_4 b)\oplus b)$，所以幂等等价于两个条件：$a\odot_4 a=a$，且 $a\odot_4 b=0$。逐个乘子查过去便得到全部答案。

| 乘子 $a$ | $a\odot_4 a$ | 做两遍会怎样 | 幂等的平移 $b$ |
| :---: | :---: | :--- | :--- |
| $0$ | $0$ | 任何点都落到 $b$，再做一遍仍是 $b$ | $0,1,2,3$，共四个 |
| $1$ | $1$ | 平移两次，$b\oplus b=0$，回到原处 | 只有 $b=0$ |
| $2$ | $3$ | 乘子已变成 $3$，不可能相同 | 无 |
| $3$ | $2$ | 乘子已变成 $2$，不可能相同 | 无 |

五个幂等映射恰好对应轴上的两类断言：不作限制（保留整根轴），或者把坐标钉死为某个 $b$。平移 $x\mapsto x\oplus1$ 值得多看一眼：它的平方是恒等，做两遍不是没做，而是撤销了第一遍。

::: {.figure src="ch20-axis-idempotents"}
**做两遍等于做一遍的，十六个里只有五个。** 每格画出 $x\mapsto(a\odot_4 x)\oplus b$ 怎样移动 $0,1,2,3$ 四个点，行是乘子 $a$，列是平移 $b$。青色的五格里，每个箭头一步就落到带自环的点上，第二遍便不再移动；它们是 $a=0$ 的一整行，加上 $a=1,b=0$ 的恒等。灰色的十一格里，总有点在两两互换或三点轮转。判据见 [@thm-om-appd-idempotent-classification]，计数见 [@thm-om-appd-idempotent-count]。
:::

表中的论证只用到一件事：$a\odot_4 a=a$ 迫使 $a=0$ 或 $a=1$。任何整环都有这条性质，因为 $a(a-1)=0$ 没有别的解。分类因此与三根轴、十二位都无关，也不限于四元域；这条性质恰好就是它成立的条件。

换一格，再做两遍，就能看见这个条件在挑什么。

::: {.viz src="omega-word-stream-lab" preset="second-pass" height="520"}
**第二遍不动任何点的，十六格里只有五格。** 左边每一格是一个映射 $x\mapsto(a\odot_4x)\oplus b$，格里的数字是第二遍还在动的点数，青色的五格都是 $0$。右边把选中的映射做两遍。图中 $a=0,b=2$，第一遍四个点都落到 $2$，第二遍的青色箭头原地不动（`NUM`，判据见 [@thm-om-appd-idempotent-classification]）。
:::

三根轴合在一起的样子，见姊妹卷 §38.59 的[幂等投影实验卡](https://books.trureturing.org/quantum-geometry/viz/closed-4096-math-pillars-reconstruction-sandbox/?preset=idempotent-125-flats-and-boolean-8-lattice&lang=zh)，那里把 $125$ 枚幂等字逐枚画成 $64$ 个格点上的投影。

先把舞台放宽。设 $K$ 为任意含幺环，乘法不必交换；$\mathcal I$ 为指标集，每个指标是一根轴。对 $a,b\in K^{\mathcal I}$，操作 $P=(a,b)$ 逐轴作用为 $T_P(x)=ax+b$，复合为 $(a,b)\star(c,d)=(ac,\;ad+b)$，仍有 $T_{P\star Q}=T_P\circ T_Q$（[`act_comp`](lean:D5/S3/Algebra/AxiswiseAffineIdempotents.act_comp)）。$P\star P=P$ 时称 $P$ 为幂等操作，$K$ 中满足 $e^2=e$ 的元素称为**幂等标量**。本章的十二位字是 $K=\mathbb F_4$、三根轴的情形。

::: {.theorem #thm-om-appd-idempotent-classification title="逐轴仿射操作的幂等判据" lean="D5/S3/Algebra/AxiswiseAffineIdempotents.idempotent_iff D5/S3/Algebra/AxiswiseAffineIdempotents.keep_or_pin_iff"}
1. $P=(a,b)$ 满足 $P\star P=P$，当且仅当对每个 $i\in\mathcal I$ 有 $a_i^2=a_i$ 且 $a_ib_i=0$。
2. 设 $\mathcal I$ 非空。“对每个 $P=(a,b)$，$P\star P=P$ 当且仅当每根轴都有 $(a_i,b_i)=(1,0)$ 或 $a_i=0$”这一分类成立，当且仅当 $K$ 的幂等标量只有 $0$ 与 $1$。
:::

::: {.proof}
展开 $(a,b)\star(a,b)=(a^2,\;ab+b)$ 并消去 $b$，便得第 1 条。若幂等标量只有 $0$ 与 $1$，则 $a_i=1$ 迫使 $b_i=0$，$a_i=0$ 时 $b_i$ 自由。反过来，另一个幂等标量 $e$ 会给出每根轴都是 $(e,0)$ 的幂等操作，它既不保留轴，也不把轴压成一点。完整证明由 Lean 内核检查。
:::

保留还是钉死，逐轴只有这两种选择，个数便可以数出来：先选出 $r$ 根保留的轴，再为其余每根轴选一个钉死的值。

::: {.theorem #thm-om-appd-idempotent-count title="幂等操作的计数" lean="D5/S3/Algebra/AxiswiseAffineIdempotents.card_idempotents_of_rank D5/S3/Algebra/AxiswiseAffineIdempotents.card_idempotents_eq_iff"}
设 $K$ 为有限环，$\lvert\mathcal I\rvert=n$ 有限。

1. 若 $K$ 非零且幂等标量只有 $0$ 与 $1$，则对每个自然数 $r$，恰有 $r$ 根轴满足 $a_i=1$ 的幂等操作有 $\binom nr\lvert K\rvert^{\,n-r}$ 个。
2. 若 $n\ge1$，则幂等操作的总数等于 $(1+\lvert K\rvert)^n$，当且仅当 $K$ 非零且幂等标量只有 $0$ 与 $1$。
:::

::: {.proof}
第 1 条把幂等操作对应到“保留轴的集合，加上其余轴的取值”。第 2 条逐轴计数：$1+\lvert K\rvert$ 个操作 $(1,0)$ 与 $(0,b)$ 在非零环上两两不同，每多一个幂等标量 $e$ 就多出 $(e,0)$，总数随之变大；零环则只有一个操作。完整证明由 Lean 内核检查。
:::

域中 $e(e-1)=0$ 只有 $0$ 与 $1$ 两解。取 $K=\mathbb F_4$、$n=3$ 即得：$\mathcal M_{4096}$ 有 $(1+4)^3=125$ 个幂等元，秩 $0,1,2,3$ 的个数依次为

$$
4^3=64,\qquad 3\cdot4^2=48,\qquad 3\cdot4=12,\qquad 1.
$$

下面的影片从一根轴上的十六个映射数起，一直数到这 $125$ 个。

::: {.film src="twice-is-the-same-as-once"}
**第二遍什么也不改变的映射，一根轴上恰有五个，三根轴合起来 $125$ 个。** 影片先把 $x\mapsto0\odot_4x\oplus2$、$x\mapsto1\odot_4x\oplus1$、$x\mapsto2\odot_4x\oplus0$ 各做两遍，第二遍还在动的点依次有 $0,4,3$ 个。十六格的表里，青色的五格通过 $a\odot_4a=a$ 与 $a\odot_4b=0$ 两道检验，每格要么保留整根轴，要么把它钉在一点。随后的五片 $5\times5$ 方格是三根轴的全部选择，按保留的轴数着色，依次有 $64,48,12,1$ 格。绿色标签只在说到一般环上的判据（[@thm-om-appd-idempotent-classification]）与总数（[@thm-om-appd-idempotent-count] 第 2 条）时亮起，其余数字都是屏幕上的计算（`NUM`）。
:::

“幂等标量只有 $0$ 与 $1$”这个条件比整环宽：$\mathbb Z/4\mathbb Z$ 有零因子 $2$，但 $0,1,2,3$ 的平方依次是 $0,1,0,1$，平方等于自身的只有 $0$ 与 $1$，逐轴分类照样成立。换成 $\mathbb Z/6\mathbb Z$ 就不行了。在 $\mathbb Z/6\mathbb Z$ 上取 $a=3$、$b=2$，则 $a^2=9=3$、$ab=6=0$，得到一个既不保留轴、也不把轴压成一点的幂等映射 $x\mapsto3x+2$，它的像是两个点 $\{2,5\}$（`手工推导`）。

## 20.3 拆开四个字 {#sec-om-appd-four-words}

::: {.example #ex-om-appd-four-words title="42、104、1282 与 1344 的逐位核对（手工推导 / NUM）"}
先做带余除法 $H=64a+b$，再把 $a,b$ 写成三位四进制坐标（低位在前）。

| $H$ | $(a,b)$ | $a$ 的坐标 | $b$ 的坐标 | 秩 | 断言 | 像 |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| $42$ | $(0,42)$ | $(0,0,0)$ | $(2,2,2)$ | $0$ | $x_1=x_2=x_3=2$ | $\{42\}$ |
| $104$ | $(1,40)$ | $(1,0,0)$ | $(0,2,2)$ | $1$ | $x_2=x_3=2$ | $\{40,41,42,43\}$ |
| $1282$ | $(20,2)$ | $(0,1,1)$ | $(2,0,0)$ | $2$ | $x_1=2$ | $\{2,6,10,\dots,62\}$，共 $16$ 点 |
| $1344$ | $(21,0)$ | $(1,1,1)$ | $(0,0,0)$ | $3$ | 无条件 | 全部 $64$ 点 |

每一行里，$a$ 坐标为 $1$ 处 $b$ 坐标都是 $0$，其余坐标的 $a$ 都是 $0$，四个字因此都幂等。

现在让两条断言相遇。把 $104$ 与 $1282$ 复合，两种次序各算一遍：

$$
\begin{aligned}
104\star1282&=\bigl((1,0,0)\odot_4 (0,1,1),\;(1,0,0)\odot_4 (2,0,0)\oplus(0,2,2)\bigr)=\bigl((0,0,0),(2,2,2)\bigr)=42,\\
1282\star104&=\bigl((0,1,1)\odot_4 (1,0,0),\;(0,1,1)\odot_4 (0,2,2)\oplus(2,0,0)\bigr)=\bigl((0,0,0),(2,2,2)\bigr)=42.
\end{aligned}
$$

“第二、三坐标为 $2$”与“第一坐标为 $2$”同时成立，恰好剩下一个点 $42$。这里的复合正是逻辑上的“并且”。
:::

不过，“复合就是并且”并不总成立。取两张平行的平面 $1280=(20,0)$ 与 $1282=(20,2)$，它们分别断言 $x_1=0$ 与 $x_1=2$，没有公共点。复合却给出 $1280\star1282=1280$、$1282\star1280=1282$：后执行的那个操作胜出。何时能把复合读作合取，要先弄清断言与点集究竟怎样对应。

## 20.4 断言由它的像完全决定 {#sec-om-appd-extension}

一条断言的外延就是它的像。两个不同的十二位字会不会有相同的外延？在一般的线性代数里会：把平面投到横轴，可以沿竖直方向投，也可以沿 $45^\circ$ 方向投，像相同而操作不同。逐轴的结构排除了这种自由，被压掉的方向只能是坐标轴本身。

::: {.theorem #thm-om-appd-idempotent-images title="像、包含与固定若干坐标的子集" lean="D5/S3/Algebra/AxiswiseAffineIdempotents.mem_range_act_iff D5/S3/Algebra/AxiswiseAffineIdempotents.range_subset_iff D5/S3/Algebra/AxiswiseAffineIdempotents.range_bijOn_axis_flats_iff"}
设 $K$ 为环，$P$、$Q$ 为 $K^{\mathcal I}$ 上的逐轴仿射操作。

1. 若 $P$ 幂等，则 $x\in\operatorname{im}P$ 当且仅当 $T_P(x)=x$。
2. 若 $Q$ 幂等，则 $\operatorname{im}P\subseteq\operatorname{im}Q$ 当且仅当 $Q\star P=P$；这里 $P$ 可以是任意操作。
3. 设 $\mathcal I$ 非空。$P\mapsto\operatorname{im}P$ 是从全体幂等操作到全体形如 $\{x:x_i=c_i\text{ 对一切 }i\in J\}$（$J\subseteq\mathcal I$，$c\in K^{\mathcal I}$）的子集的双射，当且仅当 $K$ 的幂等标量只有 $0$ 与 $1$。
:::

::: {.proof}
第 1 条就是本章开头关于地板的论证。第 2 条是说：$P$ 的每个像点都已被 $Q$ 固定，等价于先做 $P$ 再做 $Q$ 与只做 $P$ 相同。第 3 条中，被钉死的轴组成 $J$，钉死的值就是 $c_i$；若另有幂等标量 $e$，每根轴都是 $(e,0)$ 的操作，其像既不是整个空间，也不能靠固定若干坐标得到。完整证明由 Lean 内核检查。
:::

取 $K=\mathbb F_4$ 与三根轴，第 3 条中的子集就是 $A_1\times A_2\times A_3$，其中每个 $A_i$ 或为 $\mathbb F_4$，或为单点集。称它们为**轴平行仿射子空间**，共有 $(1+4)^3=125$ 个，与 $\mathcal E_{125}$ 中的断言一一对应。

这给[第一章的可判定相等性](ch01-axiom-omega-and-cic.md#def-ch01-zero-axiom-core)提供了一个具体的样子。判断两条断言外延是否相同，本来要逐一比较 $64$ 个点；双射把它化为比较两个十二位字。外延相同推出断言相同，在这里是 [@thm-om-appd-idempotent-images] 第 3 条的内容，不是外加的约定。这个对照只涉及本模型中的断言，不改变 `propext` 在一般命题上的地位。

双射也精确说明了复合在做什么。由 $T_{P\star Q}=T_P\circ T_Q$，恒有 $\operatorname{im}(P\star Q)=T_P(\operatorname{im}Q)$：先取满足 $Q$ 的点，再把它们压到 $P$ 的像里。

::: {.theorem #thm-om-appd-commuting-ranges title="复合何时等于合取" lean="D5/S3/Algebra/AxiswiseAffineIdempotents.commute_tfae"}
设 $P=(a,b)$ 与 $Q=(a',b')$ 是环 $K$ 上的幂等操作，且每根轴上 $a_ia'_i=a'_ia_i$。则以下三条等价：

1. $P\star Q=Q\star P$；
2. $\operatorname{im}P\cap\operatorname{im}Q\ne\varnothing$；
3. $\operatorname{im}(P\star Q)=\operatorname{im}P\cap\operatorname{im}Q$。
:::

::: {.proof}
可交换时，两者的复合恰好固定两个像的公共点，所以由第 1 条得第 3 条。复合的像总不空，所以由第 3 条得第 2 条。若有公共不动点 $c$，则平移部分可写成 $b=c-ac$ 与 $b'=c-a'c$，乘子可交换便使两种次序的复合相等。完整证明由 Lean 内核检查。
:::

四元域的乘法可交换，盒中的前提对 $\mathcal E_{125}$ 里任意两条断言都成立：有公共点，复合就是“并且”；没有公共点，两种次序便给出不同的结果。

换成一般的环，情形就不同了。下面的定理说明，像能决定操作、有公共点便可交换、复合保持幂等，这几件事其实是同一件事。

::: {.theorem #thm-om-appd-central-idempotents title="幂等标量居中的五种说法" lean="D5/S3/Algebra/AxiswiseAffineIdempotents.central_idempotents_tfae"}
设 $K$ 为环，$\mathcal I$ 非空。以下五条等价：

1. $K$ 的每个幂等标量与 $K$ 的一切元素可交换；
2. 对幂等操作 $P,Q$，由 $\operatorname{im}P=\operatorname{im}Q$ 推出 $P=Q$；
3. 对幂等操作 $P,Q$，由 $\operatorname{im}P\cap\operatorname{im}Q\ne\varnothing$ 推出 $P\star Q=Q\star P$；
4. 两个幂等操作的复合总是幂等操作；
5. 对一切幂等操作 $P,Q$ 有 $P\star Q\star P=P\star Q$。
:::

::: {.proof}
第 1 条成立时，乘子可以在乘积里自由换位，其余各条都由此算出。反过来，若幂等标量 $e$ 与某个 $x$ 不可交换，则用 $e+ex(1-e)$ 一类的幂等标量可以造出违反其余各条的操作。完整证明由 Lean 内核检查。
:::

交换环自动满足第 1 条，所以五条对 $\mathcal E_{125}$ 全部成立。第 1 条确实可能落空（`手工推导`）。取二元域上的 $2\times2$ 矩阵环与单独一根轴，令

$$
p=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad
p'=\begin{pmatrix}1&1\\0&0\end{pmatrix},\qquad
pp'=p',\quad p'p=p.
$$

$(p,0)$ 与 $(p',0)$ 是两个不同的幂等操作，由 $pp'=p'$ 与 $p'p=p$ 知它们的像相同，却不可交换。这正是沿竖直方向与沿 $45^\circ$ 方向投到同一条横轴的两种投影。

::: {.example #ex-om-appd-commuting-idempotents title="可交换的 2197 对与左正则带（手工推导 / NUM）"}
在一根四元轴上，两条幂等断言没有公共点，只可能因为两者都是常值而常值不同。单轴的 $25$ 对中，含有恒等的有 $9$ 对，常值相同的有 $4$ 对，可交换的便有 $9+4=13$ 对。三轴独立，所以 $125^2=15625$ 对里有 $13^3=2197$ 对可交换。

不论是否可交换，$\mathcal E_{125}$ 中恒有 $P\star P=P$ 与 $P\star Q\star P=P\star Q$。在半群理论中，满足这两条的半群叫左正则带（`文献结果`，K. S. Brown, “Semigroups, Rings, and Markov Chains”, *J. Theoret. Probab.* **13**(3), 871–938, 2000, [10.1023/A:1007822931408](https://doi.org/10.1023/A:1007822931408)）。
:::

现在可以回答平行平面的谜题。空集不在 $125$ 个像之中，所以两条矛盾的断言找不到一个字来表示它们的合取。此时复合逐轴让左边优先：左边钉死的轴听左边的，左边不管的轴才听右边的。因此对两条断言，也就是两枚幂等字 $P$、$Q$，$P\star Q=P$ 当且仅当 $P$ 保留的轴 $Q$ 也都保留（冻结声明 [`idempotent_absorption_iff`](lean:D5/S3/Algebra/ThreeAxisWords.idempotent_absorption_iff)）。理由是：$P=(a,b)$、$Q=(a',b')$ 时，$P\star Q=P$ 等价于 $aa'=a$ 且 $ab'=0$，而前者成立时 $ab'=aa'b'=0$ 自动成立。乘子相同的两条断言总满足这一条，平行平面正是这种情形。右边若还钉死了别的轴，结果便是第三条断言：$1030=(16,6)$ 断言 $x_1=2$ 且 $x_2=1$，而 $1280\star1030=1028=(16,4)$ 断言 $x_1=0$ 且 $x_2=1$。要得到完整的布尔运算，应当让所有断言至少共享一个点。

## 20.5 过原点的八条断言 {#sec-om-appd-boolean-kernel}

最省事的公共点是原点。通过原点的幂等断言满足 $b=0$，只剩下“每根轴保留还是压零”三个开关，一共八条：

$$
\mathcal B_8=\{(a,0):a_i\in\{0,1\}\}=\{0,64,256,320,1024,1088,1280,1344\}.
$$

记 $\operatorname{supp}(a,0)=\{i:a_i=1\}$ 为保留的轴。定义

$$
P\land Q=P\star Q,\qquad \neg(a,0)=(a\oplus21,0),\qquad P\lor Q=\neg(\neg P\star\neg Q).
$$

$21=(1,1,1)$，所以 $a\oplus21$ 把三个开关同时拨反。

这三个开关的背后是一条一般事实。交换环 $K$ 的幂等标量在

$$
e\wedge f=ef,\qquad e\vee f=e+f-ef,\qquad e^{\mathsf c}=1-e
$$

下构成布尔代数，记作 $E(K)$；逐轴取用，$E(K)^{\mathcal I}$ 也是布尔代数。给定一点 $c$，每个 $e\in E(K)^{\mathcal I}$ 都对应一个不动 $c$ 的操作：保留 $e$ 指出的部分，其余部分压到 $c$ 上。

::: {.theorem #thm-om-appd-boolean-kernel title="过同一点的幂等操作构成布尔代数" lean="D5/S3/Algebra/AxiswiseAffineIdempotents.through_boolean"}
设 $K$ 为交换环，$c\in K^{\mathcal I}$。对 $e\in E(K)^{\mathcal I}$ 令 $P_c(e)=(e,\;(1-e)c)$。则 $e\mapsto P_c(e)$ 是从 $E(K)^{\mathcal I}$ 到 $\{P:P\star P=P,\;T_P(c)=c\}$ 的双射，并且对一切 $e,f\in E(K)^{\mathcal I}$：

1. $P_c(e\wedge f)=P_c(e)\star P_c(f)$，且 $P_c(e^{\mathsf c})=(1-e,\;ec)$；
2. $e\le f$ 当且仅当 $\operatorname{im}P_c(e)\subseteq\operatorname{im}P_c(f)$；
3. $\operatorname{im}P_c(e\wedge f)=\operatorname{im}P_c(e)\cap\operatorname{im}P_c(f)$；
4. $\operatorname{im}P_c(e\vee f)=\{x+y-c:x\in\operatorname{im}P_c(e),\;y\in\operatorname{im}P_c(f)\}$。
:::

::: {.proof}
$T_P(c)=c$ 说的就是 $b=(1-a)c$，所以操作由乘子唯一决定。像点的条件可写成 $(1-e)(x-c)=0$；把以 $c$ 为原点的位移 $x-c$ 拆成 $e(x-c)$ 与 $(1-e)(x-c)$ 两份，交、包含与和的等式逐轴可得。完整证明由 Lean 内核检查。
:::

取 $K=\mathbb F_4$、三根轴与 $c=0$。幂等标量只有 $0$ 与 $1$，$E(\mathbb F_4)^3$ 就是三个开关的全部八种位置，$P_0(e)=(e,0)$ 取遍 $\mathcal B_8$。定理中的交与补正是上面定义的 $\land$ 与 $\neg$；由德摩根律，定理中的 $\vee$ 也就是上面的 $\lor$。$\operatorname{supp}$ 把 $\mathcal B_8$ 同构地送到三元集的幂集。底为 $0$，顶为 $1344$，对一切 $P,Q\in\mathcal B_8$ 有 $P\land\neg P=0$、$P\lor\neg P=1344$，以及

$$
\operatorname{im}(P\land Q)=\operatorname{im}P\cap\operatorname{im}Q,\qquad
\operatorname{im}(P\lor Q)=\operatorname{im}P+\operatorname{im}Q,
$$

其中 $+$ 是 $\mathbb F_4^3$ 中的子空间和。

::: {.example #ex-om-appd-boolean-hand-check title="两根轴张成的平面与它们的并集（手工推导 / NUM）"}
取 $P=64=(1,0)$ 与 $Q=256=(4,0)$，像分别是第一、第二坐标轴：

$$
\operatorname{im}64=\{0,1,2,3\},\qquad \operatorname{im}256=\{0,4,8,12\}.
$$

合取为 $64\star256=0$，像是 $\{0\}$。析取按定义计算：$\neg64=1280$，$\neg256=1088$，$1280\star1088=1024$，再取否定得 $320=(5,0)$。它的像是整张坐标平面 $\{0,1,\dots,15\}$，有 $16$ 个点，而两条轴的并集只有 $4+4-1=7$ 个点。点 $5=(1,1,0)$ 属于和空间，却不在任何一条轴上。

支撑有公共轴时也一样。$320\star1088=(5\odot_4 17,0)=64$，两张坐标平面交于第一轴；$320\lor1088=1344$，两张平面合起来张成全空间。

$64$ 个有序对中，$27$ 对支撑不相交，此时和是直和。像的并集恰好等于 $\operatorname{im}(P\lor Q)$ 的有 $46$ 对，正是支撑可比较的那些，个数为 $2\cdot27-8$。支撑不可比较时，各取一根对方没有的轴，在这两根轴上取 $1$、其余取 $0$ 的点属于和空间，却不在任何一个像中。
:::

所以要小心读“排中律”。$P\lor\neg P=1344$ 说的是两组坐标轴合起来张成全空间，没有说每个点必居其一。取 $P=64$，$\operatorname{im}P$ 有 $4$ 点，$\operatorname{im}\neg P$ 有 $16$ 点，公共点是原点，并集只有 $19$ 点，点 $5$ 两边都不在。若问的是“点 $x$ 是否属于 $\operatorname{im}P$”，答案对全部 $125$ 条断言都能在一步之内判定；但“不属于”的那些点从不构成某条断言的像：像有 $1,4,16$ 或 $64$ 个点，补集却有 $63,60,48$ 或 $0$ 个。底元也值得留意：$\mathcal B_8$ 的“假”是只含原点的断言，它的像不是空集。

原点没有特权。[@thm-om-appd-boolean-kernel] 对每一点 $c$ 都给出一份布尔代数。这些布尔代数是否已经穷尽了能够和睦相处的断言族？

::: {.theorem #thm-om-appd-maximal-commuting title="极大可交换族与点的对应" lean="D5/S3/Algebra/AxiswiseAffineIdempotents.maximal_commuting_bijOn_iff"}
设环 $K$ 只有有限多个幂等标量，$\mathcal I$ 非空。对 $c\in K^{\mathcal I}$ 令 $\mathcal B(c)=\{P:P\star P=P,\;T_P(c)=c\}$。则 $c\mapsto\mathcal B(c)$ 是从 $K^{\mathcal I}$ 到两两可交换的幂等操作族中全体极大者的双射，当且仅当 $K$ 的每个幂等标量与 $K$ 的一切元素可交换。
:::

::: {.proof}
幂等标量居中时，有公共不动点的幂等操作两两可交换。两两可交换的一族在每根轴上只涉及有限多个幂等标量，逐个施行便得到一个公共不动点 $c$，整族落在 $\mathcal B(c)$ 里。$\mathcal B(c)$ 含有把一切压到 $c$ 的常值操作，因此它读得出 $c$，也不能再扩大。若有幂等标量不居中，则由 [@thm-om-appd-central-idempotents]，有两个过同一点 $c$ 的幂等操作不可交换，$\mathcal B(c)$ 便不是可交换族。完整证明由 Lean 内核检查。
:::

::: {.example #ex-om-appd-sixty-four-kernels title="每个点都有自己的八元核（手工推导）"}
取 $K=\mathbb F_4$ 与三根轴，$\mathcal E_{125}$ 的极大可交换子集便恰是 $64$ 个 $\mathcal B(c)$，每个点一份。每根轴只能取恒等或常值 $c_i$，所以每份有八个元素；底元是 $c$，顶元仍是 $1344$，而 $\mathcal B(0)=\mathcal B_8$。

例如 $42,104,1282,1344$ 都在 $\mathcal B(42)$ 中，$104$ 与 $1282$ 在那里互为补元：$104=(1,40)$ 的乘子 $e=(1,0,0)$ 给出 $(1-e,\;ec)=(20,2)=1282$。跨出单个核便没有公共的“假”：$42$ 与 $21$ 是两个不同的单点，不存在像同时包含于 $\{42\}$ 与 $\{21\}$ 的断言。
:::

于是得到这个模型里关于经典逻辑的准确图景。把全部 $125$ 条断言放在一起，得不到布尔代数：有限布尔代数的元素个数必是 $2$ 的幂，$125$ 却不是；而且这些断言按像的包含关系没有最小元。选定一个点之后，经过它的八条断言服从完整的布尔演算，补元、分配律与 $P\lor\neg P=1344$ 一应俱全。$\mathcal B_8$ 就是选定原点的那一份。

## 20.6 四值轴与 $\kappa_6$ 的八个不动点 {#sec-om-appd-kappa-fixed-points}

上面的否定作用在高六位，每根轴只有 $0,1$ 两种开关。低六位的每根轴有四种状态，可以装下更细的否定。把一根轴的两个比特写成 $(g_i,p_i)$，数值为 $2g_i+p_i$，令 $\kappa_6$ 逐轴执行

$$
(g_i,p_i)\longmapsto(1-p_i,\;1-g_i).
$$

它先把两个比特取反，再交换位置。于是 `00` 与 `11` 互换；`01` 取反得 `10`，交换后又回到 `01`；`10` 同理不动。

把六个比特的位置看成一个六元集，一个六位字就是取值为 $1$ 的位置组成的子集。$\kappa_6$ 于是分成两步：先把每根轴的两个位置对调，再取补集。凡是颠倒包含关系的对合，都只能是这样造出来的。

::: {.theorem #thm-om-appd-demorgan-involution title="幂集上反序对合的形状" lean="D5/S3/Algebra/DeMorganInvolutions.antitone_involutive_iff"}
设 $X$ 为任意集合，$\kappa$ 是 $X$ 的幂集到自身的映射。以下两条等价：

1. $\kappa$ 颠倒包含关系（$S\subseteq T$ 推出 $\kappa(T)\subseteq\kappa(S)$），且 $\kappa\circ\kappa$ 是恒等映射；
2. 存在 $X$ 上的对合 $\sigma$，使对一切 $S\subseteq X$ 有 $\kappa(S)=X\setminus\sigma^{-1}(S)$，并且满足这个公式的映射 $\sigma\colon X\to X$ 只有一个。
:::

::: {.proof}
反序的对合把“只缺一点”的子集送成单点集，于是 $\kappa(X\setminus\{x\})=\{\sigma(x)\}$ 读出 $\sigma$；再由反序性，$\sigma(x)\in S$ 等价于 $x\notin\kappa(S)$，这就是所求的公式。反方向直接代入。完整证明由 Lean 内核检查。
:::

$\kappa_6$ 的点对合 $\sigma$ 对调同一根轴的两个位置。它没有不动点，这一点决定了 $\kappa_6$ 有多少个不动的字。

::: {.theorem #thm-om-appd-kappa-fixed-points title="反序对合的不动集" lean="D5/S3/Algebra/DeMorganInvolutions.exists_fixed_iff D5/S3/Algebra/DeMorganInvolutions.card_fixed_sq_iff"}
设 $\kappa$ 是 $X$ 的幂集上颠倒包含关系的对合。

1. 存在 $S\subseteq X$ 使 $\kappa(S)=S$，当且仅当对每个 $x\in X$ 有 $\kappa(\{x\})\ne X\setminus\{x\}$。
2. 若 $X$ 有限，则 $\bigl\lvert\{S:\kappa(S)=S\}\bigr\rvert^2=2^{\lvert X\rvert}$，当且仅当对每个 $x\in X$ 有 $\kappa(\{x\})\ne X\setminus\{x\}$。
:::

::: {.proof}
条件 $\kappa(\{x\})\ne X\setminus\{x\}$ 说的就是 $\sigma(x)\ne x$。不动的集合恰从每一对 $\{x,\sigma(x)\}$ 中取一点；若某点被 $\sigma$ 固定，它既不能在集合里，也不能在集合外。$X$ 有限时，$\lvert X\rvert/2$ 对各有两种取法。完整证明由 Lean 内核检查。
:::

取 $\lvert X\rvert=6$，便得 $\kappa_6$ 的不动点恰有 $\sqrt{2^6}=8$ 个。

::: {.remark #rem-om-appd-kappa-fixed-points title="$\kappa_6$ 的德摩根律与不动点清单"}
记 $\sqcap$、$\sqcup$ 为按位与、按位或，即子集的交与并。原像保持交与并，补集把两者互换，所以对一切六位字 $x,y$，

$$
\kappa_6(x\sqcap y)=\kappa_6(x)\sqcup\kappa_6(y),\qquad
\kappa_6(x\sqcup y)=\kappa_6(x)\sqcap\kappa_6(y).
$$

这两条与 $\kappa_6\circ\kappa_6=\mathrm{id}$ 同属冻结声明 [`involution_exchanges_and_or`](lean:D5/S3/Algebra/SignedBitComplement.involution_exchanges_and_or)。

方程 $(g,p)=(1-p,1-g)$ 的两个分量都等价于 $g+p=1$，解为 `01` 与 `10`。每根轴取数值 $1$ 或 $2$，便列出全部八个不动点（冻结声明 [`fixed_iff`](lean:D5/S3/Algebra/SignedBitComplement.fixed_iff)）：

$$
\operatorname{Fix}(\kappa_6)=\{21,22,25,26,37,38,41,42\}.
$$

另一方面，$(g,p)\sqcup(1-p,1-g)$ 的两个比特都为 $1$，要求“$g=1$ 或 $p=0$”与“$p=1$ 或 $g=0$”同时成立，即 $g=p$，解为 `00` 与 `11`（冻结声明 [`join_full_iff`](lean:D5/S3/Algebra/SignedBitComplement.join_full_iff)）。
:::

$42=(2,2,2)$ 的三根轴都是 `10`，$21=(1,1,1)$ 的三根轴都是 `01`。两者都是不动点，其余六个字混用两种状态。把 $42$ 选作喉口是第十九章的建模约定，$\kappa_6$ 本身不区分这八个字。

为什么取反之后还要换位？贝尔纳普的四值逻辑给出一种自然读法。分别记录两件事：$g=1$ 表示“有人告知为真”，$p=1$ 表示“无人告知为假”。四种状态便有了名字。

| 状态 $(g,p)$ | 告知为真 | 告知为假 | 读法 | 否定后 |
| :---: | :---: | :---: | :--- | :---: |
| `00` | 否 | 是 | 假 | `11` |
| `01` | 否 | 否 | 既非真也非假 | `01` |
| `10` | 是 | 是 | 亦真亦假 | `10` |
| `11` | 是 | 否 | 真 | `00` |

否定要交换“告知为真”与“告知为假”两栏。用 $(g,p)$ 写出来，新的 $g$ 是原来的“告知为假”，即 $1-p$；新的 $p$ 是“没有告知原命题为真”，即 $1-g$。这正是 $\kappa_6$ 的单轴公式。

::: {.example #ex-om-appd-demorgan-words title="六位字上的德摩根律与失效的矛盾律（手工推导 / NUM）"}
由 [@rem-om-appd-kappa-fixed-points] 的两条德摩根律，六位字构成三份四值格的乘积，$\kappa_6$ 是其中的德摩根否定。它不是布尔补：

$$
42\sqcap \kappa_6(42)=42\ne0,\qquad 42\sqcup \kappa_6(42)=42\ne63.
$$

$x\sqcup \kappa_6(x)=63$ 逐轴要求状态为 `00` 或 `11`，所以恰对 $\{0,3,12,15,48,51,60,63\}$ 这八个字成立（同一条 [`join_full_iff`](lean:D5/S3/Algebra/SignedBitComplement.join_full_iff)）。八个字服从排中律，另外八个字被否定固定，剩下的 $48$ 个字在有的轴上取经典值，在有的轴上取不动状态。
:::

::: {.remark #rem-om-appd-paraconsistent-reading title="次协调读法的身份（MODEL 与文献结果）"}
“$42$ 是一条亦真亦假的断言”是诠释（`MODEL`），[@rem-om-appd-kappa-fixed-points] 只涉及对合、德摩根律与不动点。连“亦真亦假”这个名字也取决于赋值约定：若改让 $g=1$ 表示“无人告知为假”、$p=1$ 表示“有人告知为真”，否定的公式不变，$42$ 却读成“既非真也非假”，亦真亦假的换成 $21$（`手工推导`）。

单轴上的后承语义已有经典文献（`文献结果`）。取“告知为真”的状态 `10`、`11` 为指定值，要求前提都取指定值时结论也取指定值，便得到一级衍推的四值语义，见 J. M. Dunn（“Intuitive Semantics for First-Degree Entailments and ‘Coupled Trees’”, *Philos. Stud.* **29**, 149–168, 1976, [10.1007/BF00373152](https://doi.org/10.1007/BF00373152)）与 N. D. Belnap Jr.（“A Useful Four-Valued Logic”, in *Modern Uses of Multiple-Valued Logic*, Reidel, 5–37, 1977, [10.1007/978-94-010-1161-7_2](https://doi.org/10.1007/978-94-010-1161-7_2)）。它不会由矛盾推出一切：$A$ 取 `10` 时 $A$ 与 $\neg A$ 都取指定值，而另一命题 $B$ 可以取 `00`。去掉 `01` 后，三值片段给出 G. Priest 的悖论逻辑的语义（“The Logic of Paradox”, *J. Philos. Logic* **8**(1), 219–241, 1979, [10.1007/BF00258428](https://doi.org/10.1007/BF00258428)）。

尚缺的是把两处否定放进同一个系统。$\neg$ 作用于高六位的投影开关，$\kappa_6$ 作用于低六位的状态，两者的定义域不同。怎样的后承关系能同时尊重 $\mathcal B_8$ 的布尔运算、$\star$ 的复合与 $\kappa_6$ 的否定，列入[第十九章的开放问题](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-open)。
:::

## 20.7 这个模型在哪里止步 {#sec-om-appd-logic-boundary}

$\mathbb F_4^3$ 中的直线与平面远多于坐标轴方向。过原点的直线有 $(64-1)/(4-1)=21$ 条，每个方向有 $16$ 条平行线，共 $336$ 条；过原点的平面也有 $21$ 张，每张有 $4$ 张平行平面，共 $84$ 张。

$\mathcal M_{4096}$ 里不幂等的操作会不会带来新的像？先看一般环上的判据。

::: {.proposition #prop-om-appd-regular-ranges title="哪些操作的像也是幂等操作的像" lean="D5/S3/Algebra/AxiswiseAffineIdempotents.exists_idempotent_range_iff"}
设 $K$ 为环，$P=(a,b)$ 为 $K^{\mathcal I}$ 上的逐轴仿射操作。存在幂等操作 $E$ 使 $\operatorname{im}E=\operatorname{im}P$，当且仅当对每根轴 $i$ 都有 $x\in K$ 使 $a_ixa_i=a_i$。
:::

::: {.proof}
若 $a_ixa_i=a_i$，则 $a_ix$ 是幂等标量，以它为乘子、把平移中多余的部分去掉，便得到同像的幂等操作。反过来，$E$ 固定 $P$ 的一切像点；比较 $0$ 与 $1$ 处的取值，就能解出所需的 $x$。完整证明由 Lean 内核检查。
:::

::: {.example #ex-om-appd-oblique-flats title="斜交子空间与失效的分配律（手工推导 / NUM）"}
坐标轴方向的直线有 $3\times16=48$ 条，坐标平面方向的平面有 $3\times4=12$ 张。余下的 $288$ 条直线与 $72$ 张平面都不是 $\mathcal E_{125}$ 中断言的像。放宽到 $\mathcal M_{4096}$ 的全部 $4096$ 个操作也无济于事：域中取 $x=a_i^{-1}$ 或 $x=0$，[@prop-om-appd-regular-ranges] 的条件总成立，所以任何操作的像都已是某条断言的像，恰好还是那 $125$ 个集合。

斜线 $D=\{(t,t,0):t\in\mathbb F_4\}=\{0,5,10,15\}$ 显示了丢掉的是什么。记 $X=\operatorname{im}64$、$Y=\operatorname{im}256$ 为前两根坐标轴，则

$$
D\cap(X+Y)=D,\qquad (D\cap X)+(D\cap Y)=\{0\}.
$$

一旦接纳斜线，交与和便不再满足分配律，布尔演算随之失效。线性子空间仍构成模格，但其中没有正交补：由 [@thm-om-appd-orthocomplement-classification]，有限域上维数大于 $2$ 的空间都没有正交补，这里的维数是 $3$（模律与这一步代入为 `手工推导`）。量子逻辑的正交模结构因此也不能照搬，详见[第 19.7 节](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-open)。八元核能服从经典逻辑，靠的正是只用彼此独立的坐标开关。
:::

::: {.remark #rem-om-appd-logic-literature title="文献归属与证据分层"}
本章的定理盒与命题盒以所链接的 Lean 冻结声明为准，这些声明在 Mathlib 上陈述，所用公理不出 `propext`、`Classical.choice` 与 `Quot.sound` 三条。盒外关于三根轴的吸收判据、$\kappa_6$ 的德摩根律、不动点与服从排中律的字，由行内链接的冻结声明给出，它们只用 `OmegaInit` 与 `OmegaMath`，严格端公理记录为 `[]`。盒外的反例与其余清单为 `手工推导`，有限情形同时可按 `NUM` 穷举复核。把逻辑写成类的代数演算，见 G. Boole（*An Investigation of the Laws of Thought*, 1854, [10.5962/bhl.title.29413](https://doi.org/10.5962/bhl.title.29413)），布尔代数由集合域表示的定理归属 M. H. Stone（“The Theory of Representations for Boolean Algebras”, *Trans. Amer. Math. Soc.* **40**(1), 37–111, 1936, [10.1090/S0002-9947-1936-1501865-8](https://doi.org/10.1090/S0002-9947-1936-1501865-8)）。$\mathcal B_8$ 同构于三元集的幂集，是有限情形的直接计算，用不到斯通定理。限制概括以避开罗素悖论的分离公理归属 E. Zermelo（“Untersuchungen über die Grundlagen der Mengenlehre. I”, *Math. Ann.* **65**, 261–281, 1908, [10.1007/BF01449999](https://doi.org/10.1007/BF01449999)）。

“以幂等操作取代集合容器”是 `MODEL`。它在本章的数学内容是 $125$ 个轴平行子空间与 $125$ 个操作的双射，不为 ZFC 中的任意子集、幂集或无穷集合提供表示。
:::

因此，“逻辑与集合”这根支柱在有限模型内的承诺很明确：轴平行的断言可以直接执行，外延相等可以按字判定，每个选定的点都带着一份八元经典逻辑。用字的复合连同一个统一的否定实现斜交子空间的交与和、与两种否定相容的后承关系，以及这套构造在带载荷余代数一侧的幂对象，都留在[第十九章](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-open)的开放问题中。下一章换用同一批十二位编码的另一种代数，从[模 2730 的中国剩余环](ch21-crt-2730-and-limb-streams.md)进入算术。
