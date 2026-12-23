# 第一章 量子 = 两子 = 量（liáng）子：从静态名词到比量动词的还原

> *“量子到底是什么东西呀，量子门，我虽然整天在研究这些，我却不懂。”*
>
> *“我真的不懂，我现在只能理解量子态是一个球上的向量，然后推这些。”*

如果把二十世纪物理学留给后人最大的概念迷雾压缩成一个词，这个词就是被当作静态名词来读的“**量子**（liàng zǐ）”。一听到这个词，人们的脑海里便自动浮现出一颗颗微小的能量弹丸、一袋子预先分装好的离散沙砾——仿佛微观世界是一座由乐高积木拼起来的颗粒仓库，而物理学的任务就是清点每一颗积木头上贴着什么固有标签。

然而在汉语的词源深处，“量”字原本就有两副面孔：读四声（**liàng**）时，它是已经被切分出来的静态名词——份额、刻度、计数；读二声（**liáng**）时，它却是发生在两个对象之间的动态动词——比量、权衡、拿一把尺子去试探另一件东西的深浅。

本章是全书“破妄”的第一步。我们将结合几何图像与经 Lean 内核验证的形式化定理，展开作者的诠释：**先有“两子”相遇的动态丈量（liáng），后有观测屏上蹦出的离散份额（liàng）。** 一旦把动作生成的结果倒果为因地塞回动作发生之前，把关系性的比量硬化为孤立实体的私有属性，量子力学的全部“反直觉悖论”便应运而生。

::: {.figure src="ch01-overview"}
**图 1。** 本章地图：第 I 栏，两支箭头 $x$、$y$ 之间青色的夹角 $\theta$，身后那套灰色虚线的外部坐标架 $C$ 被划掉，夹角用不着它；第 II 栏，青色的箭头 $A$ 当尺子，琥珀色的箭头 $B$ 与它张开夹角 $\theta$，理想二结果的读数只落在 $A$ 所在直线的两端 $+1$ 与 $-1$；第 III 栏，左边两个复平面上琥珀色的 $\alpha$、$\beta$ 是四个实数，右边布洛赫球上只有一支琥珀色的箭头和两个角 $\theta$、$\phi$。
:::

## 1.1 一子太少，三子多余 {#sec-ch01-1}

让我们从最朴素的思想实验开始。把整座实验室、地球、恒星乃至你手里的坐标纸统统抹去，只留下一片纯粹均匀、处处各向同性的虚空。现在，往这片虚空里放进**唯一一根**有向箭头 $A$。

请问：$A$ 指向几度？它是“朝上”还是“朝下”？它是处在“确定态”还是“叠加态”？

这个问题在几何上毫无意义。在没有任何参照对象的绝对虚空里，单根箭头既不朝上也不朝右，既不静止也不偏转。“**一子太少**”——孤立的一颗单子根本无法定义方向，更谈不上携带任何可辨识的物理状态。传统形而上学总爱追问“事物本身（Ding an sich）在未被任何他者触碰时是什么模样”，殊不知脱离了比量关系的孤立单子，在几何上连“指向哪里”都无法开口。

那么，怎样才能让方向涌现出来？只需要在这片虚空里再放进**第二根**箭头 $B$。当两子相遇的一刹那，无论外围空间怎样整体翻滚，它们之间张开的相对夹角 $\theta$ 立刻成为确凿无疑、不随视角转移的几何事实！

可叹的是，人类的笛卡尔坐标习惯偏偏在这里犯下了第二个错误：为了描述 $A$ 与 $B$ 这两根箭头的关系，教科书总忍不住从宇宙外面虚构出**第 3 个外部参考点 $C$**——先架起一套绝对原点与外部正交坐标架 $(x, y, z)$，给 $A$ 分配三个坐标 $(a_1, a_2, a_3)$，再给 $B$ 分配三个坐标 $(b_1, b_2, b_3)$，仿佛不先向某个高高在上的“外部公证人 $C$”报备户口，$A$ 与 $B$ 就无法发生物理接触。

“**三子多余**”——这尊被偷偷请进物理学的外部坐标系偶像，正是冗余符号与规范假象的温床（在[第 28 章 §28.1](ch32-s01-axiom-of-comparison.md#sec-ch32-axiom-of-comparison)中，我们将把这一“砍去外部第 3 点 $C$、唯留纯粹两子比较”的原则正式升格为全书底层的**零背景比较公理 $\mathcal{A}_0$**，见 [@def-ch32-axiom-of-comparison]）。要看清两子之间根本不需要外部第 3 点 $C$，只需考察内积空间最底层的几何骨架：平行四边形范数恒等式。

::: {.theorem #thm-parallelogram-norm-law title="实内积空间的平行四边形范数律" lean="D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law"}
设 $E$ 为任意实内积空间。对任意向量 $x, y \in E$，恒有

$$
\norm{x + y}^2 + \norm{x - y}^2 = 2\bigl(\norm{x}^2 + \norm{y}^2\bigr).
$$
:::

::: proof
在实内积空间 $E$ 中，范数平方由自内积给出：$\norm{u}^2 = \langle u, u\rangle$。利用实内积的双线性与对称性分别展开两根对角线：

$$
\begin{aligned}
\norm{x + y}^2 &= \norm{x}^2 + 2\langle x, y\rangle + \norm{y}^2, \\
\norm{x - y}^2 &= \norm{x}^2 - 2\langle x, y\rangle + \norm{y}^2.
\end{aligned}
$$

将两式相加，交叉干涉项 $+2\langle x, y\rangle$ 与 $-2\langle x, y\rangle$ 精确抵消，即得 $2(\norm{x}^2 + \norm{y}^2)$。Lean 声明 [`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law) 直接调用了内积空间的这一普遍性质。完整证明由 Lean 内核检查。
:::

请仔细品味 [@thm-parallelogram-norm-law] 及其证明中那两行展开式的物理含义。在证明里，相加两根对角线的平方模消去了交叉项 $\langle x, y\rangle$，守住了总平方模预算；反过来，若把证明中的两式**相减**，外部坐标连影子都未曾出现，两子的相融内积便被两根叠加对角线的平方模之差直接锁定（极化恒等式）：

$$
\langle x, y\rangle = \frac{1}{4}\bigl(\norm{x + y}^2 - \norm{x - y}^2\bigr).
$$

在相干光学干涉中，实验家不需要一把悬浮在绝对虚空里的“上帝量角器”：对实振幅，未归一化叠加的平方模之差是内积的四倍；对复振幅，它给出的是 $4\operatorname{Re}\langle x,y\rangle$，完整复内积还需额外的相对相位设置。在选定端口相位约定的平衡无损两端口中，输出振幅为 $(x+y)/\sqrt{2}$ 与 $(x-y)/\sqrt{2}$，故实际强度 $I_\pm = \norm{x\pm y}^2/2$ 满足 $I_++I_-=\norm{x}^2+\norm{y}^2$、$I_+-I_-=2\operatorname{Re}\langle x,y\rangle$。

不妨亲手算一个最直观的数值特例：设两束等强度的单位实向量 $\norm{x} = \norm{y} = 1$ 相遇，实验家根本不知道实验室墙壁朝哪儿，只从上述两个端口读出 $I_+=3/2$、$I_-=1/2$，总输出 $2$ 等于总输入 $1+1$。对应的未归一化平方模为 $\norm{x+y}^2=3$、$\norm{x-y}^2=1$。首先核对 [@thm-parallelogram-norm-law]：$3 + 1 = 4 = 2(1^2 + 1^2)$；接着代入极化差公式，当场读出两者的内积相融度：

$$
\langle x, y\rangle = \frac{3 - 1}{4} = \frac{1}{2} = \cos 60^\circ!
$$

::: {.figure src="ch01-parallelogram"}
**不画坐标轴，两条对角线就读出夹角。** 两支单位箭头 $x$、$y$ 张开 $60^\circ$：青色实线是长对角线 $x + y$，$\norm{x + y}^2 = 3$；青色虚线是短对角线 $x - y$，$\norm{x - y}^2 = 1$。两者之和 $4 = 2(1^2 + 1^2)$（[@thm-parallelogram-norm-law]），两者之差的四分之一是 $\frac{1}{2} = \cos 60^\circ$。
:::

你看，连一根外部坐标轴都没画，两束态张开的 $60^\circ$ 倾角就已经从明暗端口的强度差里自己跳了出来。两子相遇，自带尺度；任何游离在 $x, y$ 之外的第 3 个坐标原点，都是多余的脚手架（我们将在[第二章](ch02-born-rule.md)把这副脚手架彻底拆除）。

> 一子孤悬则方向失语，三子并立则坐标生障；唯两子相逢，互为尺规，方成丈量。

## 1.2 从“量（liáng，丈量）”到“量（liàng，份额）” {#sec-ch01-2}

沿着两子之间连续几何倾角的图景，为什么我们在计数器中看到的却是离散记录，而本章理想的二结果自旋测量只报出 $+1$ 或 $-1$？

让我们借一个费曼式的机械装置打个比方。想象桌面上有一只平滑旋转的连续飞轮，轮缘可以停在 $360^\circ$ 圆周上的任意连续方位角；但你手里用来探测它的仪器，却是一道只开了一条窄缝的**一维双向分拣快门**（就像斯特恩—革拉赫非均匀磁场在竖直轴 $\vv{e}_3$ 上劈开上下两条通道）：凡是通过快门拷问的对象，要么被归入上通道记为 $+1$，要么被归入下通道记为 $-1$。

::: {.figure src="ch01-shutter"}
**连续的方向，经过二结果快门只剩两个记录。** 左边飞轮的轮缘一圈都是刻度，琥珀色的箭头可以停在任何角度；中间的快门沿 $\vv{e}_3$ 分出上下两条通道；右边只有两个青色的点，上通道记 $+1$，下通道记 $-1$。这是示意图。
:::

当你用这道一维快门去“**量**（liáng，丈量）”那只连续旋转的飞轮时，输出端自然只能吐出一份份离散的“**量**（liàng，份额）”。离散性并不意味着飞轮在被快门截断之前就已经碎成了一袋子写好 $+1$ 或 $-1$ 的小钢珠；**离散的“量子（liàng）”，是连续球面几何通过一维幂等判别狭缝时被切出来的投影回响。**

::: {.viz src="pairwise-shutter" preset="clicks" height="500"}
**箭头指向哪里都行，快门只报两端。** 琥珀色的 $B$ 离青色的 $A$ $70^\circ$；每按一次快门，读数只落在 $A$ 那条直径的一端：$A$ 这端记 $+1$“过”，对面一端记 $-1$“不过”。右上那排方块是一次次的读数，实心青色是过，空心灰色是不过；哪一次过，事先说不准。这是抽样演示。
:::

如果进一步假定：在测量发生之前，系统肚子里早就揣着一张“全能属性账本” $\chi$，给每一个复矩阵 $A$ 都预先写好了一个确定的复数值 $\chi(A)$，并且在所有矩阵上保持单位元、加法、复数数乘与乘法（包括非对易矩阵的乘积）——会发生什么？

答案不是哲学争辩，而是三行小学生都能算明白、足以否定这种全局代数账本的矩阵代数。在单量子比特的 $2\times 2$ 复矩阵代数 $M_2(\mathbb{C})$（Lean 中记作 [`QubitMatrix`](lean:D5/S3/Quantum/FiniteDimensional.QubitMatrix)）中，考察最基本的两道正交快门——泡利翻转矩阵 $X$ 与相位判别矩阵 $Z$：

$$
X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}.
$$

让我们先核实这对 Weyl 生成元自身的五条代数性质。

::: {.lemma #lem-qubit-weyl-star title="单比特泡利 X 与 Z 的反对易、自伴与对合性" lean="D5/S3/Quantum/FiniteDimensional.qubit_weyl_star"}
对 $2\times 2$ 复矩阵 $X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ 与 $Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$，记 $A^*$ 为共轭转置、$I$ 为 $2\times 2$ 单位矩阵，则同时成立：

$$
ZX = -XZ, \qquad X^* = X, \qquad Z^* = Z, \qquad X^2 = I, \qquad Z^2 = I.
$$
:::

::: proof
直接做 $2\times 2$ 矩阵乘法：

$$
ZX = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}, \qquad
XZ = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = -ZX.
$$

由于 $X$ 与 $Z$ 的矩阵元均为实数且关于主对角线对称，共轭转置保持它们不变（$X^* = X$，$Z^* = Z$）；再次自乘立即给出对角线全为 $1$ 的单位矩阵 $X^2 = Z^2 = I$。Lean 在四个下标对 $(i, j) \in \{0, 1\}^2$ 上逐项归约验证。完整证明由 Lean 内核检查。
:::

注意 $ZX = -XZ$ 这个负号！在几何上，它一点也不神秘：把实平面向量先沿水平轴（$Z$）镜像反射、再沿 $45^\circ$ 对角轴（$X$）镜像反射，合起来是一次逆时针 $90^\circ$ 旋转 $XZ$；把两次反射顺序颠倒过来，合起来就变成了顺时针 $90^\circ$ 旋转 $ZX$，两者相差整整 $180^\circ$（普通实平面向量的半周转动 $-I$）。然而，一旦你想把这对有方向的几何动作塞进一张保持全部代数运算的数值账本 $\chi : M_2(\mathbb{C}) \to \mathbb{C}$，这个负号立刻引发雪崩。

::: {.figure src="ch01-reflections"}
**同两面镜子，换一下先后，转向就反过来。** 两幅图里都有水平的 $Z$ 镜与 $45^\circ$ 斜线上的 $X$ 镜，琥珀色的箭头 $v$ 都从 $20^\circ$ 出发，虚线箭头是照过第一面镜子后的位置。左图先 $Z$ 后 $X$，紫色的弧逆时针转了 $+90^\circ$（$XZ$）；右图先 $X$ 后 $Z$，紫色的弧顺时针转了 $-90^\circ$（$ZX$）。两个结果相差 $180^\circ$，正是 $ZX = -XZ$（[@lem-qubit-weyl-star]）。
:::

::: {.theorem #thm-qubit-no-character title="单比特矩阵代数不存在代数特征标" lean="D5/S3/Quantum/FiniteDimensional.qubit_matrix_algebra_has_no_character"}
从 $2\times 2$ 复矩阵代数 $M_2(\mathbb{C})$ 到复数域 $\mathbb{C}$ 的保单位元 $\mathbb{C}$-代数同态所构成的类型为空；也就是说，不存在任何满足 $\chi(I) = 1$ 且保持加法、数乘与乘法的映射 $\chi : M_2(\mathbb{C}) \to \mathbb{C}$。
:::

::: proof
假设存在这样的保单位元 $\mathbb{C}$-代数同态 $\chi$。将其作用于 [@lem-qubit-weyl-star] 中的反对易关系 $ZX = -XZ$，并利用目标域 $\mathbb{C}$ 中复数乘法的交换律，得到

$$
\chi(X)\chi(Z) = \chi(Z)\chi(X) = \chi(ZX) = \chi(-XZ) = -\chi(X)\chi(Z).
$$

一个等于自身相反数的复数必为零，故 $\chi(X)\chi(Z) = 0$，从而 $\chi(X) = 0$ 或 $\chi(Z) = 0$。但另一方面，将 $\chi$ 作用于对合关系 $X^2 = I$ 与 $Z^2 = I$，又给出

$$
\chi(X)^2 = \chi(X^2) = \chi(I) = 1, \qquad \chi(Z)^2 = \chi(Z^2) = \chi(I) = 1.
$$

无论 $\chi(X) = 0$ 还是 $\chi(Z) = 0$，代入上式都会导出 $0 = 1$ 的荒谬矛盾。因此这样的特征标 $\chi$ 绝不存在。完整证明由 Lean 内核检查。
:::

[@thm-qubit-no-character] 刻画了一条锋利的代数边界：**非对易几何动作不可能被压缩成一张保持所有矩阵加法、复数数乘与乘法的保单位静态数值表。** 这一全局代数同态要求强于仅对相容可观测量施加赋值规则；它不排除所有隐变量模型，也不单独推出本章的本体论诠释。

也许有人会退一步问：就算不能给*所有*矩阵同时赋确定值，能不能至少找到一个特殊的量子态向量 $\psi \neq 0$，让它在 $X$ 快门和 $Z$ 快门下同时拥有确定的固有刻度 $x$ 与 $z$？下面的推论把这最后一丝侥幸也彻底封死。

::: {.corollary #cor-pauli-no-common-eigenvector title="泡利 X 与 Z 无非零公共特征向量" lean="D5/S3/Quantum/QubitWitnesses.pauli_observables_have_no_common_eigenvector"}
设 $\psi = (\psi_0, \psi_1) \in \mathbb{C}^2$，$x, z \in \mathbb{C}$。若 $X\psi = x\psi$ 且 $Z\psi = z\psi$，则必有 $\psi = 0$。
:::

::: proof
将 $X\psi = x\psi$ 与 $Z\psi = z\psi$ 按分量写出，得到四条线性方程：

$$
\psi_1 = x\psi_0, \qquad \psi_0 = x\psi_1, \qquad \psi_0 = z\psi_0, \qquad -\psi_1 = z\psi_1.
$$

若 $\psi_0 \neq 0$，则由第二式知 $\psi_1 \neq 0$（否则 $\psi_0 = x \cdot 0 = 0$），并由第三式消去非零因子 $\psi_0$ 得 $z = 1$。将 $z = 1$ 代入第四式得 $-\psi_1 = \psi_1$，即 $\psi_1 = 0$，矛盾！故必有 $\psi_0 = 0$；再代回第一式立得 $\psi_1 = x \cdot 0 = 0$，所以 $\psi = 0$。完整证明由 Lean 内核检查。
:::

在几何上，[@cor-pauli-no-common-eigenvector] 的图像透明得令人微笑：对非零纯态，$Z$ 特征态对应布洛赫球面的南北极（$\pm\vv{e}_3$），而 $X$ 特征态对应东西极（$\pm\vv{e}_1$），两组极点没有交集。线性方程仅容许的 $\psi=0$ 是希尔伯特空间中的零向量，没有纯态布洛赫像；它不是布洛赫球心的最大混合态。这里无非零公共特征向量的结论刻画的是两种理想测量的互不相容性。

两条结论连起来看，就是一张答卷从全局到单个态的两次落空：

::: {.film src="no-common-answer"}
**X 与 Z 没有共同答案（2 分 10 秒）。** 紫色的答卷是比方：它给每个 $2\times 2$ 复矩阵预先写好一个数，并保持 $1$、加法、数乘与乘法。$X$、$Z$ 自乘都得单位矩阵，所以每个答案只能是 $+1$ 或 $-1$；交换次序冒出一个负号，$ZX = -XZ$（[@lem-qubit-weyl-star]）。四行正负组合逐一填入，青色的 $xz$ 与白色的 $-xz$ 每行都不相等，没有一行能填；一般陈述是 [@thm-qubit-no-character]。布洛赫球上，青色的 $Z$ 极点在南北，白色的 $X$ 极点在东西，琥珀色的态巡游四极，停在哪一极都只确定一个答案（[@cor-pauli-no-common-eigenvector]）；零向量不是态，也不是球心的最大混合态。四行表格、$X$ 对调分量的两次乘法与极点位置都是屏幕上的计算；定理排除的是守住所有乘积的全局数表，并不排除所有隐变量模型，“答案在相遇时生成”是本书的诠释。
:::

## 1.3 告别复数列向量 {#sec-ch01-3}

既然单量子比特纯态的几何舞台是一颗三维空间里的单位球面 $S^2$，为什么几乎所有入门教材在第一页都非要塞给学生一个抽象的二维复数列向量

$$
\lvert\psi\rangle = \begin{pmatrix} \alpha \\ \beta \end{pmatrix} \in \mathbb{C}^2, \qquad \alpha = a + bi,\quad \beta = c + di \quad (a, b, c, d \in \mathbb{R})?
$$

让我们做一笔最诚实的自由度审计。表面上看，$\alpha$ 和 $\beta$ 含有 $4$ 个实参数 $(a, b, c, d) \in \mathbb{R}^4$，比三维空间还多出一维。但在这 $4$ 个实数里，混进了两层纯粹的冗余记账：

::: {.remark #rem-pure-ray-literature title="纯态射线与霍普夫相位商"}
**文献来源与已有结果的应用。** 经典背景参见 [Hopf map](https://mathworld.wolfram.com/HopfMap.html)。下面把“归一化，再除去共同相位”的几何图像写成实际的球面映射，并说明已有结果如何给出商空间的同胚。

方向比较不关心箭头画得多长。把上面的复坐标重新记作 $(a,b)=(\alpha,\beta)$，并记 $\operatorname{normSq}(z)=\operatorname{Re}(z)^2+\operatorname{Im}(z)^2=|z|^2$。归一化后，舞台是四维欧氏空间中的三维单位球面；目标是三维欧氏空间中的二维单位球面：

$$
\begin{aligned}
S^3&=\{(a,b)\in\mathbb{C}^2:\operatorname{normSq}(a)+\operatorname{normSq}(b)=1\},\\
S^2&=\{q=(q_0,q_1,q_2)\in\mathbb{R}^3:q_0^2+q_1^2+q_2^2=1\}.
\end{aligned}
$$

两者均带通常欧氏拓扑的子空间拓扑。这里 $S^3$ 的方程是两个复分量的模平方之和为 $1$，不是分别要求每个分量模长为 $1$。取霍普夫映射

$$
H(a,b)=\bigl(2\operatorname{Re}(\bar a b),\;2\operatorname{Im}(\bar a b),\;
\operatorname{normSq}(a)-\operatorname{normSq}(b)\bigr).
$$

它确实落在 $S^2$ 上：前两个坐标的平方和为 $4|a|^2|b|^2$，加上第三个坐标的平方便得到 $(|a|^2+|b|^2)^2=1$。这正是 `NumericalRange` 中原有 [`blochPure_norm`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_norm) 所处理的单位旋子布洛赫像。其具体矩阵为 $P_v=vv^*$，$v=(a,b)$；非对角元是 $a\bar b$，而 `bloch` 的虚部坐标带负号，因而恰好得到这里的正号 $2\operatorname{Im}(\bar a b)$。

每个球面点也都有原像。对 $q\in S^2$，若 $q_2\ne-1$，令

$$
\begin{aligned}
p&=\sqrt{\frac{1+q_2}{2}}>0,\\
a&=p,\qquad b=\frac{q_0+iq_1}{2p}.
\end{aligned}
$$

由 $q_0^2+q_1^2=1-q_2^2$ 得 $|b|^2=(1-q_2)/2$，所以 $(a,b)\in S^3$ 且 $H(a,b)=q$。南极 $q=(0,0,-1)$ 取 $(a,b)=(0,1)$；北极则由上式给出 $(1,0)$。这复用的是 [`blochPure_surjective`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_surjective) 原有的平方根与极点分支论证，覆盖整个球面。

现在明确要除去什么。设 $U(1)=\{c\in\mathbb{C}:\norm{c}=1\}$，在 $S^3$ 上定义

$$
\begin{aligned}
(a,b)\sim(a',b')\quad\Longleftrightarrow\quad
&\exists c\in\mathbb{C},\quad\norm{c}=1,\\
&a=ca',\qquad b=cb'.
\end{aligned}
$$

必须是**同一个**复数 $c$ 乘两个分量：它把两支箭头同步拧转，保留相对相位。代入公式立即得到 $H(cv)=H(v)$。反过来，$H(v)=H(w)$ 也强制 $v\sim w$：$P_v$ 与 $P_w$ 都是迹为 $1$ 的厄米矩阵，`bloch_geometry_of_isHermitian` 的重构式把它们各自写成 `blochMatrix` 作用于同一组迹与布洛赫坐标，故 $P_v=P_w$。把归一化坐标视为 `Ket (Fin 2)` 后，已有的 `MState.PhaseEquiv_iff_pure_eq`（等价地，`MState.pure_eq_pure_iff`）正好把纯态矩阵相等识别为上述共同单位复相位关系。因此 $H$ 的纤维恰好是这些相位圆，而不只是包含它们。

最后给 $S^3/U(1)$ **商拓扑**：令 $\pi:S^3\to S^3/U(1)$，集合 $O$ 开当且仅当 $\pi^{-1}(O)$ 在 $S^3$ 中开。$H$ 的实坐标是四个实变量的二次多项式，故连续；$H$ 的相位不变性使它诱导连续映射 $\bar H([v])=H(v)$。精确纤维保证单射，上面的全极点构造保证满射。这里还必须证明逆映射连续，不能仅凭双射就宣布同胚：$S^3$ 紧，连续商像 $S^3/U(1)$ 也紧，$S^2$ 作为欧氏子空间是 Hausdorff 空间。于是商空间的闭集是紧集，经过 $\bar H$ 的像仍紧，并在 $S^2$ 中闭；这正给出 $\bar H^{-1}$ 的连续性。因此，同一个代表元公式给出

$$
\bar H:S^3/U(1)\simeq_{\mathrm{top}}S^2,\qquad\bar H([(a,b)])=H(a,b).
$$

这一步是现有紧空间到 Hausdorff 空间结论的应用，见 Mathlib 的 [`Continuous.homeoOfEquivCompactToT2`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Topology/Homeomorph/Lemmas.lean#L474)。直觉上，归一化留下三个实参数，共同相位圆再去掉一个，球面上便留下两个独立角度；真正支撑这一图像的是上述具体映射、精确纤维与双向连续性。

标准量子力学把同一射线的归一化代表解释为同一纯态，并赋予它们相同的测量概率；这一物理约定不是由商空间的数学识别推导出来的。这里的同胚只给每个相位类一个球面点，不选择该类中的一个规范代表，也不独自证明不存在连续全局截面。整个非零向量空间按非零复数缩放的商、相位不变多项式的分类，以及态制备或压缩方案，都需要另外的论证。
:::

纯态的射线描述采用标准量子力学约定；下面的代数定理刻画保持射线的幺正变换，而不从代数导出这一物理约定。我们考察任意有限指标集 $\iota$ 上的复矩阵如何保持向量张成的复子空间不变。

::: {.definition #def-preserves-ray title="保持射线不变" lean="D5/S3/Quantum/Foundation/RayPhaseRigidity.PreservesRay"}
设 $\iota$ 为有限可判等指标类型，$A \in M_\iota(\mathbb{C})$ 为复方阵，$x : \iota \to \mathbb{C}$ 为向量。称 $A$ **保持向量 $x$ 所在的射线**（记作 `PreservesRay A x`），若乘积向量 $Ax$ 落在 $x$ 张成的复子空间内（$x\neq0$ 时为一维，$x=0$ 时为零维）：

$$
Ax \in \operatorname{span}_{\mathbb{C}}\{x\},
$$

即存在标量 $d \in \mathbb{C}$ 使得 $Ax = dx$（当 $x = 0$ 时该条件自动成立）。
:::

倘若一个幺正演化 $A$ 只保持某组孤立的标准基射线 $\{e_i\}_{i \in \iota}$ 不变，它仍然可以在不同坐标轴上偷偷乘以各自不同的相位 $e^{i\gamma_i}$（成为对角相位矩阵），从而改变叠加态的方向。但是，只要我们额外再确认 $A$ 保持一族支撑集交叠连通（[`RaySupportConnected`](lean:D5/S3/Quantum/Foundation/RayPhaseRigidity.RaySupportConnected)，即任意两个坐标下标 $i, j \in \iota$ 都可以通过一串测试向量 $x^{(1)}, \dots, x^{(m)}$ 首尾相连，每一步都有某个测试向量在相邻两个坐标上同时非零）的叠加射线，各坐标上的相位因子便都锁定为同一个全局相位 $c$，这些因子之间的相位差归零！

::: {.theorem #thm-ray-phase-rigidity title="连通射线检验下的幺正全局相位刚性" lean="D5/S3/Quantum/Foundation/RayPhaseRigidity.unitary_phase_of_connected_ray_tests"}
设 $\iota$ 为任意有限可判等指标类型（允许 $\iota$ 为空类型），$A \in U(\iota, \mathbb{C})$ 为幺正矩阵，$T \subseteq (\iota \to \mathbb{C})$ 为一族测试向量。若：

1. 对每个坐标下标 $i \in \iota$，$A$ 保持标准基向量 $e_i$（在 $i$ 处取 $1$、其余处取 $0$）所在的射线；
2. 对每个测试向量 $x \in T$，$A$ 保持 $x$ 所在的射线；
3. 测试族 $T$ 满足支撑连通性（对任意 $i, j \in \iota$，存在由关系“$\exists x \in T,\; x_i \neq 0 \land x_j \neq 0$”生成的自反传递链连接 $i$ 与 $j$）；

则存在复标量 $c \in \mathbb{C}$，使得 $\norm{c} = 1$ 且 $A = cI$。
:::

::: proof
当 $\iota$ 为空类型时，$M_\iota(\mathbb{C})$ 仅含唯一矩阵，取 $c = 1$ 即成立。当 $\iota$ 非空时，先由条件 1：对每个 $j \in \iota$，$Ae_j = d_j e_j$ 意味着 $A$ 的第 $j$ 列在一切非对角位置 $i \neq j$ 处均为 $0$，故 $A$ 是对角矩阵。再任取一步支撑重叠：若存在 $x \in T$ 使 $x_i \neq 0$ 且 $x_j \neq 0$，由条件 2 存在 $d \in \mathbb{C}$ 使 $Ax = dx$；比较第 $i$ 个与第 $j$ 个分量得 $A_{ii} x_i = d x_i$ 与 $A_{jj} x_j = d x_j$，消去非零因子 $x_i, x_j$ 即得 $A_{ii} = d = A_{jj}$。沿条件 3 的有限支撑链归纳传递，全体的对角元必彼此相等：对一切 $i \in \iota$ 均有 $A_{ii} = c$，故 $A = cI$。最后由 $A \in U(\iota, \mathbb{C})$ 知 $A^* A = I$，取任一对角元得 $\bar{c}c = 1$，即 $\norm{c} = 1$。完整证明由 Lean 内核检查。
:::

[@thm-ray-phase-rigidity] 的精妙之处还在于它对实验检验资源的极致节约：定理并不要求测试向量一次性铺满所有坐标（全支撑），甚至不需要检验无穷多条连续射线。哪怕在 $N\ge1$ 维多模光学网络里，在已经确认幺正矩阵保持全部 $N$ 条坐标射线之后，只需再确认它保持 $N - 1$ 个最近邻双模叠加态的射线

$$
T = \bigl\{\, e_0 + e_1,\; e_1 + e_2,\; \dots,\; e_{N-2} + e_{N-1} \,\bigr\}
$$

像锁链一样把相邻模式两两扣住（$A_{00} = A_{11} = \cdots = A_{N-1,N-1} = c$），局部相位差就无处藏身；反过来，倘若这张支撑图断成了两个互不连通的孤岛（例如超选定则 superselection sector 禁止两块子空间发生相干叠加），那么两块孤岛各自乘上不同的相位 $c_1 \neq c_2$ 将永远无法被允许的射线检验察觉！这再次印证了第一章的核心格言：**没有两两交叠的比量动作，相对相位本身也失去物理意义。**

::: {.figure src="ch01-phase-chain"}
**相邻两两扣住，相位就锁成一个。** 上行六个刻盘是对角幺正 $A$ 在六个模式上的相位，五条青色的边是测试射线 $e_i + e_{i+1}$，把六个模式连成一串，所有指针指同一个方向：$A = cI$（[@thm-ray-phase-rigidity]）。下行 $2$ 号与 $3$ 号之间那条边断了，左右两座孤岛的指针各指一个方向，$c_2 \neq c_1$，剩下的四条测试仍都通过；这是定理的连通前提不成立时的手算反例，不在定理之内。
:::

**相邻检验容许多大的端点相位差？** 仍假定幺正矩阵精确保持所有坐标射线。取 $N$ 条边与 $N+1$ 个坐标相位 $z_0,\dots,z_N$，其中 $|z_j|=1$。对相邻两模的归一化叠加态 $(e_j+e_{j+1})/\sqrt{2}$，测量演化后未通过原射线投影的概率。

::: {.theorem #thm-phase-chain-loss-range title="固定端点时链上总失败量的可达区间" lean="D5/S3/Quantum/Foundation/PhaseRigidity/PhaseChainObservable.balanced_failure_of_coordinate_tests D5/S3/Quantum/Foundation/PhaseRigidity/PhaseChainObservable.phase_chain_image"}
第 $j$ 条边的失败概率为 $1-|\frac{z_j+z_{j+1}}{2}|^2=|z_j-z_{j+1}|^2/4$。记这些概率之和为 $E$，两端相位的主角为 $\theta\in[0,\pi]$，并令 $C_N(t)=N\sin^2(t/(2N))$。当 $N\ge1$ 且固定两个端点时，$E$ 的可达值恰好填满闭区间

$$
[C_N(\theta),\ N-C_N(\theta')],\qquad
\theta'=\begin{cases}\theta,&N\text{ 为偶数},\\ \pi-\theta,&N\text{ 为奇数}.\end{cases}
$$
:::

::: proof
一条边上的返回振幅是两个相位的均值。各边主角之和至少为 $\theta$。若总角长超过 $\theta$，将每个绝对角长乘以 $\theta$ 与总角长之比。由于 $\sin^2(t/2)$ 在 $[0,\pi]$ 上递增，这只会减小代价。缩小后至多一个角大于 $\pi/2$。它与任一其他角之和至多为 $\pi$，由余弦和角公式可知，取这两角的平均不会增大代价，且平均后的两角均不超过 $\pi/2$。在 $[0,\pi/2]$ 上由凸性得到等步长的最小值。将最短圆弧等分即可取到该值，只有一条边时总失败量直接由端点确定。把第 $j$ 个相位乘以 $(-1)^j$，则每条边的失败概率从 $p$ 变为 $1-p$，且仅在 $N$ 为奇数时翻转末端相位，由此得到上端点。固定两端并连续移动中间各相位，可从一组取等配置走到另一组，因而取得所有中间值。完整证明由 Lean 内核检查。
:::

::: {.corollary #cor-phase-chain-loss-budget title="总失败预算给出的最坏端点误差" lean="D5/S3/Quantum/Foundation/PhaseRigidity/PhaseChainObservable.sharp_budget_attainment"}
对于 $B\ge0$，在满足 $E\le B$ 的 $N$ 边链中，端点不保真度 $|z_0-z_N|^2/4$ 的最大值在 $N=0$ 时为零。当 $N>0$ 时，最大值为

$$
\sin^2\!\left(N\arcsin\sqrt{\frac{\min\{B,C_N(\pi)\}}{N}}\right).
$$
:::

::: proof
零条边时两端是同一个相位。$N>0$ 时，下端点 $C_N(\theta)$ 在 $[0,\pi]$ 上递增。将 $B$ 截在 $C_N(\pi)$ 后反解角度，再以该角度等步长构造取等链。完整证明由 Lean 内核检查。
:::

等步长的最小值对应经典约瑟夫森环中的余弦能量。[^phase-chain-cosine-minimum] 这里对相位交替取反，得到归一化射线检验的另一端界。$B=0$ 时所有相位一致，退回图中的精确刚性检验。

[^phase-chain-cosine-minimum]: Gianluca Rastelli、Ioan M. Pop 与 Frank W. J. Hekking，*Quantum phase-slips in Josephson junction rings*，Phys. Rev. B 87（2013），174513，第 III.2 节式（5）至（8）。[期刊](https://doi.org/10.1103/PhysRevB.87.174513) · [全文](https://arxiv.org/html/1201.0539#S3.SS2)

在标准纯态射线描述下，[@thm-ray-phase-rigidity] 刻画了保持这些射线的幺正自由度。对归一化的 $\lvert\psi\rangle = \binom{\alpha}{\beta}$，我们可以直接改用外积投影算子 $\rho = \lvert\psi\rangle\langle\psi\rvert$——一旦把 $\lvert\psi\rangle$ 换成 $c\lvert\psi\rangle$（$\norm{c}=1$），就有 $(c\lvert\psi\rangle)(\bar{c}\langle\psi\rvert) = |c|^2 \lvert\psi\rangle\langle\psi\rvert = \lvert\psi\rangle\langle\psi\rvert$，全局相位自动蒸发！

更妙的是，对于单量子比特，任何一个这样的 $2\times 2$ 厄米无迹方向部分，都与三维实欧氏空间 $\mathbb{R}^3$ 中的一根普通实向量 $\vv{a} = (a_0, a_1, a_2)$ 严丝合缝地一一对应。在 Lean 模块 `QubitBloch` 中，取泡利矩阵三元组

$$
\sigma_X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad
\sigma_Y = i XZ = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \qquad
\sigma_Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix},
$$

定义实三维向量 $\vv{a} = (a_0, a_1, a_2) \in \mathbb{R}^3$ 的布洛赫线性组合 [`B`](lean:D5/S3/Quantum/Measurement/Bloch/QubitBloch.B) 为 $B(\vv{a}) = a_0 \sigma_X + a_1 \sigma_Y + a_2 \sigma_Z$。

::: {.proposition #prop-qubit-bloch-core title="单比特实布洛赫向量的矩阵显式展开" lean="D5/S3/Quantum/Measurement/Bloch/QubitBloch.B_formula_core"}
对任意三维实欧氏向量 $a = (a_0, a_1, a_2) \in \mathbb{R}^3$，其布洛赫矩阵 $B(a) = a_0 \sigma_X + a_1 \sigma_Y + a_2 \sigma_Z$ 的显式 $2\times 2$ 矩阵形式为

$$
B(a) = \begin{pmatrix} a_2 & a_0 - i a_1 \\ a_0 + i a_1 & -a_2 \end{pmatrix}.
$$
:::

::: proof
将 $a_0 \sigma_X = \begin{pmatrix} 0 & a_0 \\ a_0 & 0 \end{pmatrix}$、$a_1 \sigma_Y = \begin{pmatrix} 0 & -i a_1 \\ i a_1 & 0 \end{pmatrix}$ 与 $a_2 \sigma_Z = \begin{pmatrix} a_2 & 0 \\ 0 & -a_2 \end{pmatrix}$ 在四个矩阵元位置 $(0,0), (0,1), (1,0), (1,1)$ 上逐项相加合并即得。完整证明由 Lean 内核检查。
:::

在物理态的范围内，先取 $\norm{\vv{a}}\le1$，再给 $B(\vv{a})$ 加上单位矩阵，把整体除以 $2$，才得到密度矩阵（其特征值为 $(1\pm\norm{\vv{a}})/2$；Lean 的辅助构造 [`scalarB`](lean:D5/S3/Quantum/Measurement/Bloch/QubitBloch.scalarB) 是 $\operatorname{scalarB}(t,a)=tI+B(a)$，故这里取 $\frac12\operatorname{scalarB}(1,a)$）。以下讨论纯态，取 $\norm{\vv{a}}=1$：单量子比特的任何归一化纯态投影 $\lvert\psi\rangle\langle\psi\rvert$ 都对应三维单位球面 $S^2$ 上的一根**实单位向量** $\vv{a} = (a_0, a_1, a_2)$（满足 $a_0^2 + a_1^2 + a_2^2 = 1$）：

$$
\rho_{\vv{a}} = \frac{1}{2}\bigl(I + B(\vv{a})\bigr) = \frac{1}{2}\begin{pmatrix} 1 + a_2 & a_0 - i a_1 \\ a_0 + i a_1 & 1 - a_2 \end{pmatrix}.
$$

你看：主对角线上下两项 $\frac{1 \pm a_2}{2}$ 是由竖直高度 $a_2$ 决定的两个 $Z$ 测量概率，而副对角线上的复数 $\frac{a_0 \mp i a_1}{2}$ 编码同一根实箭头落在水平赤道面 $(\vv{e}_1, \vv{e}_2)$ 上的平面坐标！为了让你彻底摸透这本从“复列向量黑箱”翻译回“三维实球面箭头”的词典，让我们亲手把球面上最常遇到的六个极点一一算出来。

::: {.figure src="ch01-two-writings"}
**同一个态的两种写法。** 左边两个复平面上的琥珀色箭头是 $\alpha = \cos 30^\circ$ 与 $\beta = e^{i\,70^\circ}\sin 30^\circ$，一共四个实数；虚线箭头是两者同乘全局相位 $e^{i\gamma}$ 之后的样子。右边布洛赫球上只有一支琥珀色的箭头 $\vv{a}$，离北极 $\theta = 60^\circ$，方位角 $\phi = 70^\circ$：实线与虚线两种写法指的都是它。
:::

::: {.example #ex-bloch-six-poles title="布洛赫球面六大极点的显式手算与全局相位消去"}
设极角为 $\theta \in [0, \pi]$、方位角为 $\phi \in [0, 2\pi)$，取归一化列向量 $\lvert\psi(\theta, \phi)\rangle = \begin{pmatrix} \cos(\theta/2) \\ e^{i\phi}\sin(\theta/2) \end{pmatrix}$ 乘上任意全局相位 $e^{i\gamma}$（$\gamma \in \mathbb{R}$）。计算外积矩阵时，相位因子 $e^{i\gamma} e^{-i\gamma} = 1$ 当场相消：

$$
\begin{aligned}
\bigl(e^{i\gamma}\lvert\psi\rangle\bigr)\bigl(e^{-i\gamma}\langle\psi\rvert\bigr)
&= \begin{pmatrix} \cos^2(\theta/2) & e^{-i\phi}\cos(\theta/2)\sin(\theta/2) \\ e^{i\phi}\cos(\theta/2)\sin(\theta/2) & \sin^2(\theta/2) \end{pmatrix} \\
&= \frac{1}{2}\begin{pmatrix} 1 + \cos\theta & \sin\theta\cos\phi - i\sin\theta\sin\phi \\ \sin\theta\cos\phi + i\sin\theta\sin\phi & 1 - \cos\theta \end{pmatrix}.
\end{aligned}
$$

将 [@prop-qubit-bloch-core] 给出的 $B(\vv{a})$ 代入前述 $\rho_{\vv{a}}=\frac{1}{2}(I+B(\vv{a}))$ 的定义，再逐项对照，立刻读出普通三维球面坐标 $\vv{a} = (\sin\theta\cos\phi,\, \sin\theta\sin\phi,\, \cos\theta) \in S^2$！特别地，布洛赫球面上沿三条两两正交轴分布的三对对跖极点（每对对应希尔伯特空间中的正交态）如下表所示：

| 球面极点方向 $\vv{a} \in S^2$ | 常见量子记号（差任意全局相位 $e^{i\gamma}$） | 投影矩阵 $\rho_{\vv{a}} = \frac{1}{2}(I + B(\vv{a}))$ | 几何方位 |
| :---: | :---: | :---: | :--- |
| $+\vv{e}_3 = (0, 0, 1)$ | $\lvert 0\rangle = \binom{1}{0}$ | $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ | 北极（$+Z$） |
| $-\vv{e}_3 = (0, 0, -1)$ | $\lvert 1\rangle = \binom{0}{1}$ | $\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ | 南极（$-Z$） |
| $+\vv{e}_1 = (1, 0, 0)$ | $\lvert +\rangle = \frac{1}{\sqrt{2}}\binom{1}{1}$ | $\frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ | 正东（$+X$） |
| $-\vv{e}_1 = (-1, 0, 0)$ | $\lvert -\rangle = \frac{1}{\sqrt{2}}\binom{1}{-1}$ | $\frac{1}{2}\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$ | 正西（$-X$） |
| $+\vv{e}_2 = (0, 1, 0)$ | $\lvert +i\rangle = \frac{1}{\sqrt{2}}\binom{1}{i}$ | $\frac{1}{2}\begin{pmatrix} 1 & -i \\ i & 1 \end{pmatrix}$ | 正前（$+Y$） |
| $-\vv{e}_2 = (0, -1, 0)$ | $\lvert -i\rangle = \frac{1}{\sqrt{2}}\binom{1}{-i}$ | $\frac{1}{2}\begin{pmatrix} 1 & i \\ -i & 1 \end{pmatrix}$ | 正后（$-Y$） |

请留意表中最值得玩味的一个几何细节：在传统记号里正交的 $\lvert 0\rangle$ 与 $\lvert 1\rangle$（内积 $\langle 0\mid 1\rangle = 0$，希尔伯特空间夹角 $90^\circ$），在真实的三维布洛赫球面上并不是互相垂直的东极和北极，而是遥遥相对的**北极 $+\vv{e}_3$ 与南极 $-\vv{e}_3$**（球面夹角 $180^\circ$）！为什么希尔伯特夹角恰好是球面真实夹角的一半（$\theta/2$ 对 $\theta$）？这个著名的“半角之谜”，正是下一章将要揭晓的零冗余内积投影的直接推论。
:::

::: {.viz src="qubit-geometry" preset="poles" height="500"}
**六个极点：正交的两个态在球面上对跖。** 六个极点是三对对跖点：$\lvert 0\rangle$、$\lvert 1\rangle$ 在南北极，$\lvert\pm\rangle$ 在 $\pm\vv{e}_1$，$\lvert\pm i\rangle$ 在 $\pm\vv{e}_2$。青色的 $A$ 在北极 $\lvert 0\rangle$，琥珀色的 $B$ 停在正东 $\lvert +\rangle$，夹角 $90^\circ$；左上角读出 $B$ 的投影矩阵的两个对角元 $\frac{1 \pm b_2}{2}$，此刻都是 $\frac{1}{2}$（[@prop-qubit-bloch-core]）。把 $B$ 拖到南极 $\lvert 1\rangle$，夹角变成 $180^\circ$，对角元成了 $0$ 与 $1$。
:::

至此，我们已经完成了第一场大扫除：没有孤立悬浮的“量子颗粒”，只有两根方向线在球面上的比量相遇；没有不可捉摸的四维复列向量幽灵，在单量子比特纯态的范围内，只有剥去归一化与全局相位冗余后的三维实单位箭头 $\vv{a} \in S^2$（到了全书第七部收官的[第 28 章 §28.1–§28.3](ch32-s01-axiom-of-comparison.md#sec-ch32-axiom-of-comparison)与[附录 E](appendix-e.md)，我们将进一步在桥接假设之下，把整个测量与演化大厦彻底蒸馏为唯一一条零背景比较公理 $\mathcal{A}_0$ 与单指令比较原语 $\mathrm{CMP}(\mathbf{A},\mathbf{B})$）。现在，当两根这样的实箭头 $\vv{a}$ 与 $\vv{b}$ 正面相遇时，它们究竟如何不用任何外部坐标架就直接算出彼此的概率？让我们推开[第二章](ch02-born-rule.md)的大门。
