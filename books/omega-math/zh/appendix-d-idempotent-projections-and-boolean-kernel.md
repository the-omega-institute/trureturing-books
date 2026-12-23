# 幂等投影、布尔八元核与逻辑支柱 {#sec-om-appd-idempotent-logic}

经典集合论把“哪些点满足一个条件”和“怎样把一个点送到另一个点”分开存放：前者是子集，后者是函数，而函数又被编码为有序对的子集。[第一章](ch01-axiom-omega-and-cic.md#sec-ch01-bare-cic)从另一端审视这套装置，追问裸内核在不添加选择、商与命题外延性时还剩下什么。本页给出一个可以整个枚举的有限模型。模型只有 4096 个操作，其中 125 个做第二遍等于没做。每个这样的操作同时扮演两个角色：它是一条断言，又以自己的像给出满足这条断言的点集。

载体沿用[附录 D 总览](appendix-d.md#sec-om-appd-carrier)的约定。四元域 $\mathbb F_4$ 的元素写作 $0,1,2,3$，加法 $\oplus$ 是按位异或，乘法 $\odot_4$ 满足 $2\odot_4 2=3$、$2\odot_4 3=1$、$3\odot_4 3=2$。六位字 $x\in\{0,\dots,63\}$ 按四进制拆成三根轴，记 $x=(x_1,x_2,x_3)$，数值为 $x_1+4x_2+16x_3$。十二位字 $H=64a+b$ 记作 $(a,b)$，它的作用与复合逐轴计算：

$$
\begin{aligned}
T_{(a,b)}(x)&=(a\odot_4 x)\oplus b,\\
(a,b)\star(c,d)&=\bigl(a\odot_4 c,\;(a\odot_4 d)\oplus b\bigr).
\end{aligned}
$$

于是 $T_{H\star K}=T_H\circ T_K$，幺元是 $1344=(21,0)$，因为 $21=(1,1,1)$。这个闭合幺半群记作 $\mathcal M_{4096}$，它的来历见[姊妹卷 §38.58](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s58-closed-4096-transformation-monoid-and-data-operation-homoiconicity.md)。

## 做两遍等于做一遍 {#sec-om-appd-assertion-as-operation}

“把一个点压到地板上”是一个动作。已经躺在地板上的点再压一次，位置不变。所以只要知道这个动作，就能反过来认出地板：它恰是那些被压之后不动的点。

这句话对任何满足 $T\circ T=T$ 的映射都成立。若 $x=T(y)$ 落在像里，则 $T(x)=T(T(y))=T(y)=x$；反过来，若 $T(x)=x$，则 $x$ 当然是像点。因此

$$
\operatorname{im}T=\{x:T(x)=x\}.
$$

等式右端是一次检验，左端是一个集合。检验“$x$ 是否属于这个集合”，只需执行 $T$ 一次，再比较两个六位字。

::: {.definition #def-om-appd-idempotent-assertion title="幂等断言、像与秩"}
称 $P\in\mathcal M_{4096}$ 为**幂等断言**，若 $P\star P=P$。它的**像**为 $\operatorname{im}P=\{T_P(x):0\le x\le63\}$，也就是 $T_P$ 的不动点集。对 $P=(a,b)$，记 $r(P)$ 为 $a$ 的非零坐标个数，称为 $P$ 的**秩**。全体幂等断言记作 $\mathcal E_{125}$。
:::

## 单轴：十六个映射里的五个 {#sec-om-appd-axis-idempotents}

三根轴互不干扰，先看一根。单轴映射 $x\mapsto(a\odot_4 x)\oplus b$ 有 $4\times4=16$ 个。它的平方是 $(a\odot_4 a,\;(a\odot_4 b)\oplus b)$，所以幂等等价于两个条件：$a\odot_4 a=a$，且 $a\odot_4 b=0$。逐个乘子查过去便得到全部答案。

| 乘子 $a$ | $a\odot_4 a$ | 做两遍会怎样 | 幂等的平移 $b$ |
| :---: | :---: | :--- | :--- |
| $0$ | $0$ | 任何点都落到 $b$，再做一遍仍是 $b$ | $0,1,2,3$，共四个 |
| $1$ | $1$ | 平移两次，$b\oplus b=0$，回到原处 | 只有 $b=0$ |
| $2$ | $3$ | 乘子已变成 $3$，不可能相同 | 无 |
| $3$ | $2$ | 乘子已变成 $2$，不可能相同 | 无 |

五个幂等映射恰好对应轴上的两类断言：不作限制（保留整根轴），或者把坐标钉死为某个 $b$。平移 $x\mapsto x\oplus1$ 值得多看一眼：它的平方是恒等，做两遍不是没做，而是撤销了第一遍。

表中的论证只用到一件事：$a\odot_4 a=a$ 迫使 $a=0$ 或 $a=1$。任何整环都有这条性质，因为 $a(a-1)=0$ 没有别的解。分类因此与三根轴、十二位都无关，也不限于四元域；这条性质恰好就是它成立的条件。

::: {.remark #rem-om-appd-idempotent-classification title="逐轴仿射幺半群的幂等元（手工推导）"}
设 $K$ 为非零交换环，$n\ge1$。在 $K^n\times K^n$ 上逐坐标定义 $(a,b)\star(c,d)=(ac,\;ad+b)$。

1. $(a,b)\star(a,b)=(a,b)$ 当且仅当对每个坐标 $i$ 有 $a_i^2=a_i$ 且 $a_ib_i=0$。
2. 若 $K$ 中满足 $e^2=e$ 的元素只有 $0$ 与 $1$，则幂等元恰是逐坐标满足 $(a_i,b_i)=(1,0)$ 或 $a_i=0$ 的那些 $(a,b)$。反过来，若幂等元都有这种形状，则 $K$ 中满足 $e^2=e$ 的元素只有 $0$ 与 $1$。
3. 在第 2 条的条件下，若 $K$ 还有限，则恰有 $r$ 个坐标满足 $a_i=1$ 的幂等元有 $\binom nr\lvert K\rvert^{\,n-r}$ 个，总数为 $(1+\lvert K\rvert)^n$。

**论证。** $(a,b)\star(a,b)=(a^2,\;ab+b)$，与 $(a,b)$ 比较并在第二个分量消去 $b$，便得第 1 条。

设 $K$ 中满足 $e^2=e$ 的元素只有 $0$ 与 $1$。由第 1 条，$a_i$ 为 $0$ 或 $1$；$a_i=1$ 时 $a_ib_i=0$ 迫使 $b_i=0$，$a_i=0$ 时 $b_i$ 不受限制。这样的 $(a,b)$ 又显然满足第 1 条的两个等式。反过来，若某个 $e\ne0,1$ 满足 $e^2=e$，取 $a=(e,0,\dots,0)$、$b=0$，由第 1 条它是幂等元，而第一个坐标既不是 $(1,0)$，也没有 $a_1=0$。这就证明了第 2 条。

计数时先从 $n$ 根轴里选出 $r$ 根令 $(a_i,b_i)=(1,0)$，再为其余 $n-r$ 根轴各选一个 $b_i\in K$。因为 $1\ne0$，不同的选法给出不同的幂等元。对 $r$ 求和，二项式定理给出 $\sum_r\binom nr\lvert K\rvert^{\,n-r}=(1+\lvert K\rvert)^n$。

**三根四元轴。** 域中 $e(e-1)=0$ 只有 $0$ 与 $1$ 两解，所以第 2、3 条适用于 $K=\mathbb F_4$、$n=3$：$\mathcal M_{4096}$ 有 $5^3=125$ 个幂等元，秩 $0,1,2,3$ 的个数依次为

$$
4^3=64,\qquad 3\cdot4^2=48,\qquad 3\cdot4=12,\qquad 1.
$$
:::

这个条件比整环宽：$\mathbb Z/4\mathbb Z$ 有零因子 $2$，但 $0,1,2,3$ 的平方依次是 $0,1,0,1$，平方等于自身的只有 $0$ 与 $1$，逐轴分类照样成立。换成 $\mathbb Z/6\mathbb Z$ 就不行了。在 $\mathbb Z/6\mathbb Z$ 上取 $a=3$、$b=2$，则 $a^2=9=3$、$ab=6=0$，得到一个既不保留轴、也不把轴压成一点的幂等映射 $x\mapsto3x+2$，它的像是两个点 $\{2,5\}$（`手工推导`）。

## 拆开四个字 {#sec-om-appd-four-words}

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

## 断言由它的像完全决定 {#sec-om-appd-extension}

一条断言的外延就是它的像。两个不同的十二位字会不会有相同的外延？在一般的线性代数里会：把平面投到横轴，可以沿竖直方向投，也可以沿 $45^\circ$ 方向投，像相同而操作不同。逐轴的结构排除了这种自由，被压掉的方向只能是坐标轴本身。

::: {.remark #rem-om-appd-idempotent-images title="幂等断言由像决定，复合构成左正则带（手工推导）"}
沿用 [@rem-om-appd-idempotent-classification] 的记号，令 $T_{(a,b)}(x)=ax+b$。设 $P=(a,b)$ 与 $Q=(a',b')$ 都是幂等元。

1. $\operatorname{im}P=\{x:T_P(x)=x\}=b+aK^n$，并且 $\operatorname{im}P=\operatorname{im}Q$ 推出 $P=Q$。
2. $P\star Q$ 仍是幂等元，$P\star Q\star P=P\star Q$，并且 $P\star Q=P$ 当且仅当 $aa'=a$。
3. 若 $K$ 中满足 $e^2=e$ 的元素只有 $0$ 与 $1$，则 $\operatorname{im}P=\{x:\text{凡 }a_i=0\text{ 的坐标都有 }x_i=b_i\}$；$P\mapsto\operatorname{im}P$ 是从幂等元到全体形如 $A_1\times\dots\times A_n$ 的子集的双射，其中每个 $A_i$ 或为 $K$，或为单点集。此时 $P\star Q=P$ 当且仅当 $P$ 保留的轴 $Q$ 也都保留，即 $\{i:a_i=1\}\subseteq\{i:a'_i=1\}$。

**论证。** 像等于不动点集，本页开头已对一切满足 $T\circ T=T$ 的映射证明；像写成 $b+aK^n$ 只是定义。设 $b+aK^n=b'+a'K^n$。同一集合中两点之差组成的集合相同，所以 $aK^n=a'K^n$。于是 $a=a'c$，从而 $a'a=a'^2c=a'c=a$；对称地 $aa'=a'$，故 $a=a'$。又 $b-b'\in aK^n$，而 $a$ 在 $aK^n$ 上按恒等作用，所以 $b-b'=a(b-b')=ab-a'b'=0$。

第 2 条用 $a^2=a$、$ab=0$、$a'^2=a'$、$a'b'=0$ 直接计算。$P\star Q=(aa',\;ab'+b)$ 满足 $(aa')^2=aa'$ 与 $aa'(ab'+b)=a(a'b')+a'(ab)=0$，所以幂等。再复合 $P$，

$$
P\star Q\star P=\bigl(aa'a,\;aa'b+ab'+b\bigr)=(aa',\;ab'+b)=P\star Q.
$$

$P\star Q=P$ 等价于 $aa'=a$ 且 $ab'=0$；前者成立时 $ab'=aa'b'=0$，后者便自动成立。

在第 3 条的条件下，$a_i=1$ 的轴上映射为恒等，像是 $K$；$a_i=0$ 的轴上映射为常值，像是 $\{b_i\}$。$K$ 至少有两个元素，这两类集合互不相同，每一种又恰由一个 $(a_i,b_i)$ 得到，逐轴相乘即得双射。最后，$a_i,a'_i\in\{0,1\}$ 时，$a_ia'_i=a_i$ 说的正是 $a_i=1$ 推出 $a'_i=1$。

**三根四元轴。** 称 $\mathbb F_4^3$ 中形如 $A_1\times A_2\times A_3$ 的上述子集为**轴平行仿射子空间**。它们共有 $(1+4)^3=125$ 个，与 $\mathcal E_{125}$ 中的断言一一对应。乘子相同的两条断言总满足 $(a,b)\star(a,c)=(a,b)$。
:::

这给[第一章的可判定相等性](ch01-axiom-omega-and-cic.md#def-ch01-zero-axiom-core)提供了一个具体的样子。判断两条断言外延是否相同，本来要逐一比较 $64$ 个点；双射把它化为比较两个十二位字。外延相同推出断言相同，在这里由 [@rem-om-appd-idempotent-images] 的短短几行计算得到，无须作为公理加入。这个对照只涉及本模型中的断言，不改变 `propext` 在一般命题上的地位。

双射也精确说明了复合在做什么。由 $T_{P\star Q}=T_P\circ T_Q$，恒有 $\operatorname{im}(P\star Q)=T_P(\operatorname{im}Q)$：先取满足 $Q$ 的点，再把它们压到 $P$ 的像里。

::: {.example #ex-om-appd-commuting-idempotents title="复合何时等于合取（手工推导 / NUM）"}
由 [@rem-om-appd-idempotent-images]，$\mathcal E_{125}$ 对 $\star$ 封闭。对 $P,Q\in\mathcal E_{125}$，以下三条等价：

1. $P\star Q=Q\star P$；
2. $\operatorname{im}P\cap\operatorname{im}Q\ne\varnothing$；
3. $\operatorname{im}(P\star Q)=\operatorname{im}P\cap\operatorname{im}Q$。

逐轴验证即可。若某根轴上有一个映射是恒等，三条在该轴上都成立。若两个都是常值 $b_i,c_i$，则复合分别为 $b_i$ 与 $c_i$；$b_i=c_i$ 时三条都成立，$b_i\ne c_i$ 时交集为空，而复合的像非空，三条都不成立。

单轴的 $25$ 对中，可交换的有 $9+4=13$ 对，所以 $125^2=15625$ 对里有 $13^3=2197$ 对可交换。不论是否可交换，恒有 $P\star P=P$ 与 $P\star Q\star P=P\star Q$。在半群理论中，满足这两条的半群叫左正则带（`文献结果`，K. S. Brown, “Semigroups, Rings, and Markov Chains”, *J. Theoret. Probab.* **13**(3), 871–938, 2000, [10.1023/A:1007822931408](https://doi.org/10.1023/A:1007822931408)）。
:::

现在可以回答平行平面的谜题。空集不在 $125$ 个像之中，所以两条矛盾的断言找不到一个字来表示它们的合取。此时复合逐轴让左边优先：左边钉死的轴听左边的，左边不管的轴才听右边的。因此 $P\star Q=P$ 当且仅当 $P$ 保留的轴 $Q$ 也都保留，平行平面正是这种情形。右边若还钉死了别的轴，结果便是第三条断言：$1030=(16,6)$ 断言 $x_1=2$ 且 $x_2=1$，而 $1280\star1030=1028=(16,4)$ 断言 $x_1=0$ 且 $x_2=1$。要得到完整的布尔运算，应当让所有断言至少共享一个点。

## 过原点的八条断言 {#sec-om-appd-boolean-kernel}

最省事的公共点是原点。通过原点的幂等断言满足 $b=0$，只剩下“每根轴保留还是压零”三个开关，一共八条：

$$
\mathcal B_8=\{(a,0):a_i\in\{0,1\}\}=\{0,64,256,320,1024,1088,1280,1344\}.
$$

记 $\operatorname{supp}(a,0)=\{i:a_i=1\}$ 为保留的轴。定义

$$
P\land Q=P\star Q,\qquad \neg(a,0)=(a\oplus21,0),\qquad P\lor Q=\neg(\neg P\star\neg Q).
$$

$21=(1,1,1)$，所以 $a\oplus21$ 把三个开关同时拨反。

::: {.remark #rem-om-appd-boolean-kernel title="坐标开关的布尔代数与三轴八元核（手工推导）"}
设 $K$ 为非零交换环，$\mathcal I$ 为任意指标集，$\star$ 逐坐标定义在 $K^{\mathcal I}\times K^{\mathcal I}$ 上。对 $S\subseteq\mathcal I$，令 $1_S$ 在 $S$ 上取 $1$、在别处取 $0$，并记 $\beta(S)=(1_S,0)$。再对形如 $(a,0)$ 的元素令 $\neg(a,0)=(1-a,0)$。则 $\beta$ 是单射，$\beta(\mathcal I)$ 是 $\star$ 的幺元，并且对一切 $S,T\subseteq\mathcal I$，

$$
\beta(S)\star\beta(T)=\beta(S\cap T),\qquad
\neg\beta(S)=\beta(\mathcal I\setminus S),\qquad
\neg\bigl(\neg\beta(S)\star\neg\beta(T)\bigr)=\beta(S\cup T).
$$

所以 $\beta$ 的像在这三种运算下是布尔代数，与 $\mathcal I$ 的幂集同构，底为 $\beta(\varnothing)$，顶为 $\beta(\mathcal I)$。这些元素的像满足

$$
\operatorname{im}\beta(S\cap T)=\operatorname{im}\beta(S)\cap\operatorname{im}\beta(T),\qquad
\operatorname{im}\beta(S\cup T)=\operatorname{im}\beta(S)+\operatorname{im}\beta(T),
$$

其中 $+$ 是 $K^{\mathcal I}$ 中的子模和。并集 $\operatorname{im}\beta(S)\cup\operatorname{im}\beta(T)$ 等于这个和，当且仅当 $S\subseteq T$ 或 $T\subseteq S$。

**论证。** 因为 $1\ne0$，由 $1_S$ 可以读回 $S$，所以 $\beta$ 是单射。逐坐标看，$1_S1_T$ 只在 $S$ 与 $T$ 都取 $1$ 处为 $1$，$1-1_S$ 恰把 $0$ 与 $1$ 对调；平移部分始终是 $0$。这给出前两个等式，第三个等式来自集合的德摩根律。$1_{\mathcal I}$ 处处为 $1$，所以 $\beta(\mathcal I)$ 是幺元。

$\operatorname{im}\beta(S)=\{x:x_i=0\text{ 对一切 }i\notin S\}$。两组“坐标为零”的条件同时成立，就是在 $S\cap T$ 之外全为零，这是交的等式。两个像中元素之和在 $S\cup T$ 之外为零；反过来，若 $x$ 在 $S\cup T$ 之外为零，则 $x=1_Sx+1_{T\setminus S}x$ 分属两个像，这是和的等式。若 $S\subseteq T$ 或 $T\subseteq S$，和就是较大的那个像。若两者都不成立，取 $i\in S\setminus T$ 与 $j\in T\setminus S$，在这两个坐标取 $1$、其余取 $0$ 的向量属于和，却不在任何一个像中。

**三轴八元核。** 取 $K=\mathbb F_4$，$\mathcal I$ 为三根坐标轴。此时 $1-a=a\oplus21$，$\beta$ 的像就是 $\mathcal B_8$，$\operatorname{supp}$ 是 $\beta$ 的逆映射。底为 $0$，顶为 $1344$，对一切 $P\in\mathcal B_8$ 有 $P\land\neg P=0$ 与 $P\lor\neg P=1344$；对一切 $P,Q\in\mathcal B_8$，

$$
\operatorname{im}(P\land Q)=\operatorname{im}P\cap\operatorname{im}Q,\qquad
\operatorname{im}(P\lor Q)=\operatorname{im}P+\operatorname{im}Q.
$$
:::

::: {.example #ex-om-appd-boolean-hand-check title="两根轴张成的平面与它们的并集（手工推导 / NUM）"}
取 $P=64=(1,0)$ 与 $Q=256=(4,0)$，像分别是第一、第二坐标轴：

$$
\operatorname{im}64=\{0,1,2,3\},\qquad \operatorname{im}256=\{0,4,8,12\}.
$$

合取为 $64\star256=0$，像是 $\{0\}$。析取按定义计算：$\neg64=1280$，$\neg256=1088$，$1280\star1088=1024$，再取否定得 $320=(5,0)$。它的像是整张坐标平面 $\{0,1,\dots,15\}$，有 $16$ 个点，而两条轴的并集只有 $4+4-1=7$ 个点。点 $5=(1,1,0)$ 属于和空间，却不在任何一条轴上。

支撑有公共轴时也一样。$320\star1088=(5\odot_4 17,0)=64$，两张坐标平面交于第一轴；$320\lor1088=1344$，两张平面合起来张成全空间。

$64$ 个有序对中，$27$ 对支撑不相交，此时和是直和。像的并集恰好等于 $\operatorname{im}(P\lor Q)$ 的有 $46$ 对，正是支撑可比较的那些，个数为 $2\cdot27-8$。
:::

所以要小心读“排中律”。$P\lor\neg P=1344$ 说的是两组坐标轴合起来张成全空间，没有说每个点必居其一。取 $P=64$，$\operatorname{im}P$ 有 $4$ 点，$\operatorname{im}\neg P$ 有 $16$ 点，公共点是原点，并集只有 $19$ 点，点 $5$ 两边都不在。若问的是“点 $x$ 是否属于 $\operatorname{im}P$”，答案对全部 $125$ 条断言都能在一步之内判定；但“不属于”的那些点从不构成某条断言的像：像有 $1,4,16$ 或 $64$ 个点，补集却有 $63,60,48$ 或 $0$ 个。底元也值得留意：$\mathcal B_8$ 的“假”是只含原点的断言，它的像不是空集。

::: {.example #ex-om-appd-sixty-four-kernels title="每个点都有自己的八元核（手工推导）"}
原点没有特权。对任意 $c\in\mathbb F_4^3$，令

$$
\mathcal B(c)=\{P\in\mathcal E_{125}:c\in\operatorname{im}P\}.
$$

每根轴只能取恒等或常值 $c_i$，所以 $\mathcal B(c)$ 也有八个元素，两两可交换。用平移 $x\mapsto x\oplus c$ 共轭，它同构于 $\mathcal B_8=\mathcal B(0)$，底元是 $c$，顶元仍是 $1344$。例如 $42,104,1282,1344$ 都在 $\mathcal B(42)$ 中，$104$ 与 $1282$ 在那里互为补元。

任意一族两两可交换的断言都包含在某个 $\mathcal B(c)$ 里：每根轴上出现的常值必须一致，把它取作 $c_i$；没有常值的轴任取 $c_i$。因此 $\mathcal E_{125}$ 的极大可交换子集恰是这 $64$ 个八元布尔代数。跨出单个核便没有公共的“假”：$42$ 与 $21$ 是两个不同的单点，不存在像同时包含于 $\{42\}$ 与 $\{21\}$ 的断言。
:::

于是得到这个模型里关于经典逻辑的准确图景。把全部 $125$ 条断言放在一起，得不到布尔代数：有限布尔代数的元素个数必是 $2$ 的幂，$125$ 却不是；而且这些断言按像的包含关系没有最小元。选定一个点之后，经过它的八条断言服从完整的布尔演算，补元、分配律与 $P\lor\neg P=1344$ 一应俱全。$\mathcal B_8$ 就是选定原点的那一份。

## 四值轴与 $\kappa_6$ 的八个不动点 {#sec-om-appd-kappa-fixed-points}

上面的否定作用在高六位，每根轴只有 $0,1$ 两种开关。低六位的每根轴有四种状态，可以装下更细的否定。把一根轴的两个比特写成 $(g_i,p_i)$，数值为 $2g_i+p_i$，令 $\kappa_6$ 逐轴执行

$$
(g_i,p_i)\longmapsto(1-p_i,\;1-g_i).
$$

它先把两个比特取反，再交换位置。于是 `00` 与 `11` 互换；`01` 取反得 `10`，交换后又回到 `01`；`10` 同理不动。

::: {.remark #rem-om-appd-kappa-fixed-points title="逐轴德摩根对合与它的不动点（手工推导）"}
设 $\mathcal I$ 为任意指标集。在 $(\{0,1\}^2)^{\mathcal I}$ 上逐轴定义 $\kappa(g,p)=(1-p,\;1-g)$，并记 $\sqcap$、$\sqcup$ 为逐比特的与、或，$\le$ 为逐比特的大小关系。则：

1. $\kappa\circ\kappa$ 是恒等映射，并且 $x\le y$ 当且仅当 $\kappa(y)\le\kappa(x)$；
2. $\kappa(x\sqcap y)=\kappa(x)\sqcup\kappa(y)$，$\kappa(x\sqcup y)=\kappa(x)\sqcap\kappa(y)$；
3. $\kappa(x)=x$ 当且仅当每根轴都有 $g_i\ne p_i$；$x\sqcup\kappa(x)$ 的各比特全为 $1$，当且仅当每根轴都有 $g_i=p_i$。若 $\mathcal I$ 有限，这两类元素各有 $2^{\lvert\mathcal I\rvert}$ 个。

**论证。** 只需看一根轴。$\kappa(\kappa(g,p))=(1-(1-g),\;1-(1-p))=(g,p)$。逐比特取反颠倒大小关系，并把与、或互换；对两边的两个比特同样换位，则保持大小关系与两种运算。$\kappa$ 是二者的复合，于是得到 $x\le y\Rightarrow\kappa(y)\le\kappa(x)$ 与第 2 条；再施行一次 $\kappa$ 便得反向蕴含。

方程 $(g,p)=(1-p,1-g)$ 的两个分量都等价于 $g+p=1$，在 $\{0,1\}$ 中即 $g\ne p$，解为 `01` 与 `10`。另一方面，$(g,p)\sqcup(1-p,1-g)$ 的两个比特都为 $1$，要求“$g=1$ 或 $p=0$”与“$p=1$ 或 $g=0$”同时成立，即 $g=p$，解为 `00` 与 `11`。两种情形每根轴都恰有两解，轴与轴之间独立选取，得到计数。

**三根轴。** $\kappa_6$ 是 $\lvert\mathcal I\rvert=3$ 的情形。每根轴取数值 $1$ 或 $2$，便得到它的全部 $2^3=8$ 个不动点：

$$
\operatorname{Fix}(\kappa_6)=\{21,22,25,26,37,38,41,42\}.
$$
:::

$42=(2,2,2)$ 的三根轴都是 `10`，$21=(1,1,1)$ 的三根轴都是 `01`。两者都是不动点，其余六个字混用两种状态。把 $42$ 选作喉口是附录 D 的建模约定，$\kappa_6$ 本身不区分这八个字。

为什么取反之后还要换位？贝尔纳普的四值逻辑给出一种自然读法。分别记录两件事：$g=1$ 表示“有人告知为真”，$p=1$ 表示“无人告知为假”。四种状态便有了名字。

| 状态 $(g,p)$ | 告知为真 | 告知为假 | 读法 | 否定后 |
| :---: | :---: | :---: | :--- | :---: |
| `00` | 否 | 是 | 假 | `11` |
| `01` | 否 | 否 | 既非真也非假 | `01` |
| `10` | 是 | 是 | 亦真亦假 | `10` |
| `11` | 是 | 否 | 真 | `00` |

否定要交换“告知为真”与“告知为假”两栏。用 $(g,p)$ 写出来，新的 $g$ 是原来的“告知为假”，即 $1-p$；新的 $p$ 是“没有告知原命题为真”，即 $1-g$。这正是 $\kappa_6$ 的单轴公式。

::: {.example #ex-om-appd-demorgan-words title="六位字上的德摩根律与失效的矛盾律（手工推导 / NUM）"}
把 $\sqcap$ 与 $\sqcup$ 用作六位字的按位与、按位或，[@rem-om-appd-kappa-fixed-points] 第 2 条便给出，对一切六位字 $x,y$，

$$
\kappa_6(x\sqcap y)=\kappa_6(x)\sqcup \kappa_6(y),\qquad
\kappa_6(x\sqcup y)=\kappa_6(x)\sqcap \kappa_6(y).
$$

六位字因此构成三份四值格的乘积，$\kappa_6$ 是其中的德摩根否定。它不是布尔补：

$$
42\sqcap \kappa_6(42)=42\ne0,\qquad 42\sqcup \kappa_6(42)=42\ne63.
$$

$x\sqcup \kappa_6(x)=63$ 逐轴要求状态为 `00` 或 `11`，所以恰对 $\{0,3,12,15,48,51,60,63\}$ 这八个字成立。八个字服从排中律，另外八个字被否定固定，剩下的 $48$ 个字在有的轴上取经典值，在有的轴上取不动状态。
:::

::: {.remark #rem-om-appd-paraconsistent-reading title="次协调读法的身份（MODEL 与文献结果）"}
“$42$ 是一条亦真亦假的断言”是诠释（`MODEL`），[@rem-om-appd-kappa-fixed-points] 只涉及对合、德摩根律与不动点。连“亦真亦假”这个名字也取决于赋值约定：若改让 $g=1$ 表示“无人告知为假”、$p=1$ 表示“有人告知为真”，否定的公式不变，$42$ 却读成“既非真也非假”，亦真亦假的换成 $21$（`手工推导`）。

单轴上的后承语义已有经典文献（`文献结果`）。取“告知为真”的状态 `10`、`11` 为指定值，要求前提都取指定值时结论也取指定值，便得到一级衍推的四值语义，见 J. M. Dunn（“Intuitive Semantics for First-Degree Entailments and ‘Coupled Trees’”, *Philos. Stud.* **29**, 149–168, 1976, [10.1007/BF00373152](https://doi.org/10.1007/BF00373152)）与 N. D. Belnap Jr.（“A Useful Four-Valued Logic”, in *Modern Uses of Multiple-Valued Logic*, Reidel, 5–37, 1977, [10.1007/978-94-010-1161-7_2](https://doi.org/10.1007/978-94-010-1161-7_2)）。它不会由矛盾推出一切：$A$ 取 `10` 时 $A$ 与 $\neg A$ 都取指定值，而另一命题 $B$ 可以取 `00`。去掉 `01` 后，三值片段给出 G. Priest 的悖论逻辑的语义（“The Logic of Paradox”, *J. Philos. Logic* **8**(1), 219–241, 1979, [10.1007/BF00258428](https://doi.org/10.1007/BF00258428)）。

尚缺的是把两处否定放进同一个系统。$\neg$ 作用于高六位的投影开关，$\kappa_6$ 作用于低六位的状态，两者的定义域不同。怎样的后承关系能同时尊重 $\mathcal B_8$ 的布尔运算、$\star$ 的复合与 $\kappa_6$ 的否定，列入[总览页的开放问题](appendix-d.md#sec-om-appd-open)。
:::

## 这个模型在哪里止步 {#sec-om-appd-logic-boundary}

$\mathbb F_4^3$ 中的直线与平面远多于坐标轴方向。过原点的直线有 $(64-1)/(4-1)=21$ 条，每个方向有 $16$ 条平行线，共 $336$ 条；过原点的平面也有 $21$ 张，每张有 $4$ 张平行平面，共 $84$ 张。

::: {.example #ex-om-appd-oblique-flats title="斜交子空间与失效的分配律（手工推导 / NUM）"}
坐标轴方向的直线有 $3\times16=48$ 条，坐标平面方向的平面有 $3\times4=12$ 张。余下的 $288$ 条直线与 $72$ 张平面都不是 $\mathcal E_{125}$ 中断言的像。放宽到 $\mathcal M_{4096}$ 的全部 $4096$ 个操作也无济于事：每根轴上，非零乘子的像是整根轴，零乘子的像是一点，所以任何操作的像都是轴平行的，恰好还是那 $125$ 个集合。

斜线 $D=\{(t,t,0):t\in\mathbb F_4\}=\{0,5,10,15\}$ 显示了丢掉的是什么。记 $X=\operatorname{im}64$、$Y=\operatorname{im}256$ 为前两根坐标轴，则

$$
D\cap(X+Y)=D,\qquad (D\cap X)+(D\cap Y)=\{0\}.
$$

一旦接纳斜线，交与和便不再满足分配律，布尔演算随之失效。线性子空间仍构成模格，但其中没有正交补，量子逻辑的正交模结构也不能照搬，理由见[总览 D.7](appendix-d.md#sec-om-appd-open)（`手工推导`）。八元核能服从经典逻辑，靠的正是只用彼此独立的坐标开关。
:::

::: {.remark #rem-om-appd-logic-literature title="文献归属与证据分层"}
本页关于幂等元、像、布尔核与对合的陈述，以及各处的计数与等价，均为 `手工推导`；有限情形同时可按 `NUM` 穷举复核。把逻辑写成类的代数演算，见 G. Boole（*An Investigation of the Laws of Thought*, 1854, [10.5962/bhl.title.29413](https://doi.org/10.5962/bhl.title.29413)），布尔代数由集合域表示的定理归属 M. H. Stone（“The Theory of Representations for Boolean Algebras”, *Trans. Amer. Math. Soc.* **40**(1), 37–111, 1936, [10.1090/S0002-9947-1936-1501865-8](https://doi.org/10.1090/S0002-9947-1936-1501865-8)）。$\mathcal B_8$ 同构于三元集的幂集，是有限情形的直接计算，用不到斯通定理。限制概括以避开罗素悖论的分离公理归属 E. Zermelo（“Untersuchungen über die Grundlagen der Mengenlehre. I”, *Math. Ann.* **65**, 261–281, 1908, [10.1007/BF01449999](https://doi.org/10.1007/BF01449999)）。

“以幂等操作取代集合容器”是 `MODEL`。它在本页的数学内容是 $125$ 个轴平行子空间与 $125$ 个操作的双射，不为 ZFC 中的任意子集、幂集或无穷集合提供表示。
:::

因此，“逻辑与集合”这根支柱在有限模型内的承诺很明确：轴平行的断言可以直接执行，外延相等可以按字判定，每个选定的点都带着一份八元经典逻辑。用字的复合实现斜交子空间的交与和、与两种否定相容的后承关系，以及这套构造在带载荷余代数一侧的幂对象，都留在[附录 D 总览](appendix-d.md#sec-om-appd-open)的开放问题中。下一页换用同一批十二位编码的另一种代数，从[模 2730 的中国剩余环](appendix-d-crt-2730-and-limb-streams.md)进入算术。
