# 第四章 无原点流群、利雅三元曲率与有号旋量双覆叠

> *“弯曲球面拒绝的从来不是严格代数，而是强行钉死外置原点与平行四边形加法的平直执念；一旦把二元加法让位于无原点三元迁移，把单向内积让位于双覆叠旋量核，曲率与自旋便不再是附加在坐标上的补丁，而是代数自身长出的骨架。”*

满足法则 I、II 的非交换比较结构，最少需要多少个独立读数方向、多少个状态？在**全部有限非空、运算完全内闭合的有理模型**中，本章给出精确答案：全点格拉姆矩阵的有理秩至少为 $5$，点数至少为 $6$，三字母置换群 $S_3$ 上的同像读数同时达到两界，而且在同构意义下，同时达到两界的只有它。这几条都由 Lean 验证。八点正方形对称群也达到秩 $5$（手工推导），所以最小秩不唯一选定载体。这个比较把“极小”化成一个有明确量词、可证明取等与分类的数学问题；完整论证见[有限闭合比较](#sec-ch04-finite-closed-comparison)。这里的 $S_3$ 是六元群，与后文的三维球面 $S^3$ 不同。

在第一卷（[第一章](ch01-axiom-omega-and-cic.md)至[第三章](ch03-canonical-ternion-manifold.md)）中，我们已经从纯归纳构造演算出发，用齐次射影对与规范整四元组搭起了零公理、无无穷、无超越数的数系与三维本原载体。然而，一旦试图在这座弯曲的三维载体上做代数运算，传统线性代数留下的两处旧习惯立刻显得格格不入：其一，向量加法 $\mathbf{a} + \mathbf{b}$ 暗中预设了唯一的特权原点 $\mathbf{0}$ 与平直切空间叠加，对单位球面上的两点相加，除非夹角恰为 $120^\circ$，一步就会刺破球壳；其二，整四元数的射影读数把 $p$ 与 $-p$ 认成同一条射线，因而读不出有号旋量的 $720^\circ$ 周期。

本章正是在这两道分水岭上展开第二卷的非线性有理代数地基。我们将首先废除依赖原点的平直加法，建立无原点三元流群与定基群分解，并给出两个基点之间换读数的唯一位移公式，其中的乘法次序不能调换；接着从一阶换位子跨入二阶“关系之关系”——利雅三元系（亦称李三元系）括号，以仅依赖 `OmegaInit` 与 `OmegaMath` 的零公理内核定理锁死其反对称、雅可比—比安基、三元导子三条代数公理与恒常单位截面曲率 $K \equiv +1$，不经克里斯托费尔符号与局部坐标卡直接读出球面黎曼曲率；随后精确解剖射影射线特征秩 $10$ 与本原毕达哥拉斯旋量 `PythSpinor` 特征秩 $5$ 的代数分野，并用零公理内核定理锁死有号旋量核的五平方和、球极凯莱提升的毕达哥拉斯闭合、通用二次核桥与体对角旋子 `g120_spin` 的六拍 $720^\circ$ 双覆叠轨道见证，将双覆叠几何算到最后一颗整数；最后以旋量射线核、霍普夫投影与双侧两点齐性收束全章：射线核与霍普夫投影的恒等式对任意交换环上的四元数成立，双侧两点齐性在有理单位旋量上成立，都是零公理内核定理；并写出把一个非零整系数四元数转到等长且非对径的另一个的整系数双侧旋子。

## 4.1 废除平直加法：无原点流群与定基群分解

在欧氏空间 $\mathbb{R}^n$ 里，人们习以为常地把 $\mathbf{a} + \mathbf{b}$ 视为最基本的运算。但仔细追问：若不先在空白空间里钉下一根绝对原点 $\mathbf{0}$，所谓“$\mathbf{a}$ 加 $\mathbf{b}$”根本没有几何意义——改变原点 $\mathbf{0} \mapsto \mathbf{0} + \mathbf{t}$，同样两点的和点 $\mathbf{a} + \mathbf{b}$ 便会漂移 $-\mathbf{t}$ 而不再落在原来的位置上。唯有系数和为 $1$ 的组合才不随原点的选取而变；若系数只许取 $\pm1$，两点凑不出 $1$，最少要三点；恰用三点时，除点的换名外只有 $\mathbf{a} - \mathbf{b} + \mathbf{c}$ 这一种：它先把从 $\mathbf{b}$ 指向 $\mathbf{a}$ 的相对位移取出来，再原封不动地搬运到 $\mathbf{c}$ 上。

进入弯曲的非交换三维球面后，平直减法与加法退场，取而代之的正是普吕弗（H. Prüfer，1924）、贝尔（R. Baer，1929）与瑟坦（J. Certaine，1943）确立的**无原点三元流群**（heap / torsor，亦称“堆”）。在无外部参照原点的载体上，最原生的代数操作不是二元乘法，而是三元比较迁移 $[\mathbf{a}, \mathbf{b}, \mathbf{c}]$：以局部中继态 $\mathbf{b}$ 为桥，将 $\mathbf{a}$ 相对于 $\mathbf{b}$ 的弯曲比较关系无损施加于 $\mathbf{c}$。

::: {.definition #def-ch04-origin-free-heap title="无原点三元流群与比较结构"}
设 $\mathcal{M}$ 为非空集合。称三元映射 $[-, -, -] : \mathcal{M}^3 \to \mathcal{M}$ 为 $\mathcal{M}$ 上的**流群（heap）运算**，若对一切 $x, y, z, u, v \in \mathcal{M}$ 满足左、右马尔采夫消去律与外结合律：

$$
[x, x, z] = z, \qquad [x, z, z] = x, \qquad \bigl[[x, y, z],\, u,\, v\bigr] = \bigl[x,\, y,\, [z, u, v]\bigr].
$$

若 $\mathcal{M}$ 同时配备对称映射 $\kappa : \mathcal{M}^2 \to \mathbb{R}$，满足外延分离 $\kappa(x, y) = 1 \iff x = y$、非负性 $\kappa(x, y) \ge 0$、双侧迁移不变性 $\kappa([x, u, v], [y, u, v]) = \kappa([u, v, x], [u, v, y]) = \kappa(x, y)$，以及对任意有限点列与实系数成立格拉姆半正定性 $\sum_{i,j} c_i c_j \kappa(x_i, x_j) \ge 0$，则称 $(\mathcal{M}, [-, -, -], \kappa)$ 为**三元比较结构**。
:::

定义中的三元比较结构对应冻结的 Lean 结构 [`TernaryComparison`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison)：消去律、外结合律与读数的各条要求逐条相同，只是 Lean 结构不要求载体非空。它建立在 Mathlib 上，读数取实数，冻结行记有 `propext`、`Classical.choice` 和 `Quot.sound` 三条公理。

这套三元语法彻底抹除了“谁是单位元 $\mathbf{1}$”的特权：载体上的每一点都彼此平权。唯有当某位观察者临时选定一点 $o \in \mathcal{M}$ 作为自己的观测切面时，三元流群才在其脚下诱导出一座标准的群结构 `groupAt o`，并且原始三元迁移与迭代流群点反射在这座定基群里各自还原为精确的乘逆公式与整数幂次。这一步只用法则 I，不用读数，所以下面的定理不需要上述实值结构：所引两条声明对任意类型上的三元运算陈述，“相等”还可以换成任何与三元运算相容的等价关系，严格端与官方端的公理记录都是 `[]`。

::: {.theorem #thm-ch04-anchored-heap-and-reflection title="定基群分解与迭代流群反射幂次律" lean="D5/S3/Algebra/Heap/AnchoredGroup.anchored_group_laws D5/S3/Algebra/Heap/ReflectionAndFolding.reflection_iff_powers"}
设 $\mathcal{M}$ 上的三元运算 $[-, -, -]$ 满足 [@def-ch04-origin-free-heap] 的两条消去律与外结合律，不要求配有读数。任取基点 $o \in \mathcal{M}$，定义诱导二元积 $x \star_o z := [x, o, z]$ 与诱导逆元 $x^{-1_o} := [o, x, o]$。

1. **定基群分解**（[`anchored_group_laws`](lean:D5/S3/Algebra/Heap/AnchoredGroup.anchored_group_laws)）：$(\mathcal{M}, \star_o, o)$ 构成以 $o$ 为单位元的群（记为 `groupAt o`），且对一切 $x, y, z \in \mathcal{M}$，原始三元迁移精确分解为

   $$
   [x, y, z] = x \star_o y^{-1_o} \star_o z.
   $$

2. **迭代流群反射等价于定基幂次**（[`reflection_iff_powers`](lean:D5/S3/Algebra/Heap/ReflectionAndFolding.reflection_iff_powers)）：对任意 $a, b \in \mathcal{M}$ 与任意序列 $x : \mathbb{N} \to \mathcal{M}$，在以 $a$ 为基点的群 `groupAt a` 中取幂，则

   $$
   \bigl(x_0 = a,\quad x_1 = b,\quad \forall\, n \in \mathbb{N},\; x_{n+2} = [x_{n+1}, x_n, x_{n+1}]\bigr) \iff \bigl(\forall\, n \in \mathbb{N},\; x_n = b^n\bigr).
   $$
:::

::: {.proof}
先核对 `groupAt o` 的群公理：单位元由 $[o, o, z] = z$ 与 $[x, o, o] = x$ 给出；结合律由外结合律 $[[x, o, y], o, z] = [x, o, [y, o, z]]$ 直接给出；右逆与左逆分别为

$$
x \star_o x^{-1_o} = \bigl[x, o, [o, x, o]\bigr] = \bigl[[x, o, o], x, o\bigr] = [x, x, o] = o,
$$

$$
x^{-1_o} \star_o x = \bigl[[o, x, o], o, x\bigr] = \bigl[o, x, [o, o, x]\bigr] = [o, x, x] = o.
$$

由此一步导出定基群分解：

$$
x \star_o y^{-1_o} \star_o z = \bigl[x, o, [[o, y, o], o, z]\bigr] = \bigl[x, o, [o, y, [o, o, z]]\bigr] = \bigl[x, o, [o, y, z]\bigr] = \bigl[[x, o, o], y, z\bigr] = [x, y, z].
$$

对第 2 款在 `groupAt a` 上按 $n$ 施数学归纳：$n = 0$ 时 $x_0 = a = b^0$，$n = 1$ 时 $x_1 = b = b^1$；设对 $n$ 与 $n + 1$ 成立，代入第 1 款即得

$$
x_{n+2} = [x_{n+1}, x_n, x_{n+1}] = b^{n+1} \star_a (b^n)^{-1_a} \star_a b^{n+1} = b^{n+2}.
$$

反过来，若 $x_n = b^n$ 恒成立，则 $x_0 = a$、$x_1 = b$，把上面这行等式从右往左读便是递推式。完整证明由 Lean 内核检查。
:::

定基群分解说明，在哪个基点上计算都得到同一个三元迁移。反过来问：两位观察者各守一个基点，同一点的两份读数怎样互换？取群 $G$，以 $[x,y,z]=xy^{-1}z$ 作流群。守在 $p$ 的观察者把点 $x$ 读作 $f_p(x):=p^{-1}x$，自己脚下读作单位元；守在 $q$ 的观察者读到 $f_q(x)=q^{-1}x$。现在让点从 $x$ 出发向右平移 $a$，到达 $xa$，要求 $q$ 在新位置读到 $p$ 原先读到的值。由 $q^{-1}xa=p^{-1}x$，位移只能是 $a=f_q(x)^{-1}f_p(x)$。

::: {.example #ex-ch04-base-change-s3 title="在三字母置换群里换基点，次序不能调换"}
在 $S_3$ 中按从右向左的约定复合置换，取 $p=e$、$q=(12)$、$x=(23)$。两份读数是 $f_p(x)=(23)$ 与 $f_q(x)=(12)(23)=(123)$。

1. **正确的次序**：$a=f_q(x)^{-1}f_p(x)=(132)(23)=(13)$，点移到 $xa=(23)(13)=(123)$。此时 $f_q(xa)=(12)(123)=(23)$，正是 $f_p(x)$。
2. **调换次序**：$f_p(x)f_q(x)^{-1}=(23)(132)=(12)$，点移到 $(23)(12)=(132)$，读数是 $(12)(132)=(13)\ne(23)$。
3. **位移随点而变**：改取 $x=(13)$，则 $f_q(x)=(12)(13)=(132)$，位移变为 $(123)(13)=(23)$。
:::

这个算法不需要群恰好作用在自己身上。下面的 $X$ 可以是任意类型，也可以含许多条轨道。

::: {.theorem #thm-ch04-base-change-transfer title="换读数的唯一位移、复合律与往返律" lean="D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_unique D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_comp D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_equivariant D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_reverse"}
设 $A$ 为群，不要求交换，单位元记作 $e$。设 $X$ 为任意类型，$(x,a)\mapsto x\cdot a$ 为任意映射 $X\times A\to X$。若映射 $f:X\to A$ 对一切 $x\in X$、$a\in A$ 满足 $f(x\cdot a)=f(x)a$，则称 $f$ 为**读数**。对任意映射 $f,g:X\to A$，记

$$
T_{f\to g}(x):=x\cdot\bigl(g(x)^{-1}f(x)\bigr).
$$

1. **唯一位移**（[`transfer_unique`](lean:D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_unique)）：若 $g$ 是读数，$f$ 是任意映射，则对一切 $x\in X$、$a\in A$，

   $$
   g(x\cdot a)=f(x)\iff a=g(x)^{-1}f(x)\iff x\cdot a=T_{f\to g}(x).
   $$

以下三款另设 $(x\cdot a)\cdot b=x\cdot(ab)$ 对一切 $x,a,b$ 成立，不假设 $x\cdot e=x$。

2. **复合律**（[`transfer_comp`](lean:D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_comp)）：若 $g,h$ 是读数，$f$ 是任意映射，则 $T_{g\to h}\bigl(T_{f\to g}(x)\bigr)=T_{f\to h}(x)$。
3. **等变律**（[`transfer_equivariant`](lean:D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_equivariant)）：若 $f,g$ 是读数，则 $T_{f\to g}(x)\cdot a=T_{f\to g}(x\cdot a)$。
4. **往返律**（[`transfer_reverse`](lean:D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_reverse)）：若 $f,g$ 是读数，则 $T_{g\to f}\bigl(T_{f\to g}(x)\bigr)=x\cdot e$。
:::

::: {.proof}
$g(x\cdot a)=g(x)a$，在群里解方程 $g(x)a=f(x)$ 便得第 1 款。其余三款都比较两端的读数，再用第 1 款的唯一性认出终点。完整证明由 Lean 内核检查。
:::

第 1 款取 $a=g(x)^{-1}f(x)$，就得到 $g\bigl(T_{f\to g}(x)\bigr)=f(x)$（[`transfer_reads`](lean:D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_reads)）。放回上面的流群，$T_{f_p\to f_q}(x)=x(q^{-1}x)^{-1}(p^{-1}x)=qp^{-1}x=[q,p,x]$（手工推导）。原来三元迁移本身就是换基点。在任何满足法则 I 的三元运算上，$x\mapsto[q,p,x]$ 都是定基群 `groupAt p` 到 `groupAt q` 的同构，$x\mapsto[p,q,x]$ 是它的逆，所以往返律写成 $[p,q,[q,p,x]]=x$；复合律写成 $[r,q,[q,p,x]]=[r,p,x]$，中继的 $q$ 消去（[`left_change_isomorphism`](lean:D5/S3/Algebra/Heap/AnchoredGroup.left_change_isomorphism)）。向右的位移是 $x^{-1}(qp^{-1})x$，群交换时它处处等于 $qp^{-1}$，不交换时就可能像例中那样随 $x$ 而变。

知道位移，还要知道它从哪里量起。$X$ 含多条轨道时，读数 $f(x)$ 只给出轨道内的位置。沿 $f(x)^{-1}$ 退回读数为单位元的那一点，才同时记下轨道。例如取两份 $S_3$，一份涂蓝、一份涂红，令读数忽略颜色；蓝色的 $x$ 退到蓝色的单位元，红色的 $x$ 退到红色的单位元，“起点加位移”各自唯一。

::: {.theorem #thm-ch04-fixed-reading-coordinates title="单位读数起点与位移构成唯一坐标" lean="D5/S3/FiniteGroups/HeapDiscrepancy/FixedReadingCoordinates.fixed_coordinates_iff"}
沿用 [@thm-ch04-base-change-transfer] 的 $A$、$X$ 与映射 $(x,a)\mapsto x\cdot a$，设 $(x\cdot a)\cdot b=x\cdot(ab)$ 恒成立，$f:X\to A$ 是读数，并记 $o_f(x):=x\cdot f(x)^{-1}$。则对一切 $x,z\in X$、$a\in A$，

$$
\bigl(z\cdot e=z,\quad f(z)=e,\quad z\cdot a=x\cdot e\bigr)
\iff
\bigl(z=o_f(x),\quad a=f(x)\bigr).
$$
:::

若单位元不动任何点，即 $x\cdot e=x$，这条等价就说 $x\mapsto(o_f(x),f(x))$ 是 $X$ 到“读数为单位元的点与群元素之对”的双射（手工推导）。在单个群的流群里，$o_{f_p}(x)=p$，起点就是观察者自己。本小节关于换基点与唯一坐标的各条声明，严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`；官方端用 `Init` 与 `OmegaMath`，公理记录也是 `[]`。它们与 [@thm-ch04-anchored-heap-and-reflection] 的两条声明同在零公理层。

### 4.1.1 有限闭合比较：问题、模型类与精确答案 {#sec-ch04-finite-closed-comparison}

先把比较范围固定下来。令 $\mathcal C_{\mathrm{fin}}$ 包含**每一个**有限非空集合 $M$，以及其上的全函数 $[-,-,-]:M^3\to M$ 和 $\kappa:M^2\to\mathbb Q$：三元运算对所有变量满足 [@def-ch04-origin-free-heap] 的两条消去律与外结合律；读数对所有点满足对称性、$\kappa(x,y)=1\iff x=y$、非负性及双侧迁移不变性

$$
\kappa([x,u,v],[y,u,v])=\kappa([u,v,x],[u,v,y])=\kappa(x,y).
$$

此外，要求存在一对零读数，并且对**每个**有限样本 $x_1,\ldots,x_m$（允许重复）及**所有** $c_1,\ldots,c_m\in\mathbb Q$，都有 $\sum_{i,j}c_ic_j\kappa(x_i,x_j)\ge0$；还要求实际存在 $[x,y,z]\ne[z,y,x]$。这是法则 I、II 加非交换性的有限有理类，未把法则 III 的任何极小值预先当作假设。这里每次运算都留在同一个 $M$ 内，区别于运算越出当前高度后再扩大的有限视界。

记 $n=|M|$，以每个点恰好一次编成全点矩阵 $A=(\kappa(x,y))_{x,y\in M}$，定义 $r=\operatorname{rank}_{\mathbb Q}A$。分离给出对角元一，权重 $(1,-1)$ 给出 $2-2\kappa(x,y)\ge0$，故所有读数均在 $[0,1]$。在固定有限载体上，有限个读数有最小值：若最小值 $m_0>0$，就不可能有低于 $m_0/2$ 的读数。因此“可任意逼近零”在此恰等价于实际读到零。

**有限比较结论。** 在整个 $\mathcal C_{\mathrm{fin}}$ 上，$\min r=5$、$\min n=6$，并有一个对象同时达到 $(r,n)=(5,6)$。共同取等对象在保持三元运算和读数的同构下唯一：

$$
M=S_3,\qquad [g,h,k]=gh^{-1}k,\qquad
\kappa_6(g,h)=\frac{\#\operatorname{Fix}(g^{-1}h)}{3}.
$$

四个部分各有冻结声明：$r\ge5$（[`comparison_rank_ge_five`](lean:D5/S3/Quantum/AURICOmega/FiniteComparison/MinimalComparison.comparison_rank_ge_five)）、$n\ge6$（[`comparison_points_ge_six`](lean:D5/S3/Quantum/AURICOmega/FiniteComparison/MinimalComparison.comparison_points_ge_six)）、$S_3$ 配 $\kappa_6$ 满足全部要求且秩恰为 $5$（[`three_letter_comparison`](lean:D5/S3/Quantum/AURICOmega/FiniteComparison/MinimalComparison.three_letter_comparison)），以及共同取等对象的唯一性（[`minimal_comparison_unique`](lean:D5/S3/Quantum/AURICOmega/FiniteComparison/MinimalComparison.minimal_comparison_unique)）。声明中的秩是把读数写成 $\sum_{k<m}f_k(x)g_k(y)$ 所需的最少项数 $m$，它等于 $\operatorname{rank}_{\mathbb Q}A$，这一步是线性代数。声明的前提比 $\mathcal C_{\mathrm{fin}}$ 少。$n\ge6$ 完全不用读数，只要三条流群等式与一处 $[x,y,z]\ne[z,y,x]$。$r\ge5$ 与唯一性都不用格拉姆半正定；其中 $r\ge5$ 连归一、触零与非负也可以放宽，只要 $\kappa(x,y)=\kappa(x,x)$ 仅在 $x=y$ 时成立，且至少有一个 $y$ 使 $\sum_x\kappa(x,y)\ne0$。四条声明的严格端公理为 `[]`，官方端记有 `propext`。

只要求 $r=5$ 时则不唯一，下面将完整构造一个八点的取等对象（手工推导）。以下各小节用书面论证说明这些结论怎样得来，并给出声明之外的部分，即八点对象与六点读数的全部参数；顺序是流群与群的对应、全点格拉姆商代数、常数方向与非交换方向的维数下界，然后是取等构造和六点读数的完整分类。秩指读数矩阵的秩，不是物理维数、坐标数或存储位数。

### 4.1.2 从任意流群到群上的共轭不变读数

[@thm-ch04-anchored-heap-and-reflection] 只用法则 I，因而直接适用于这个有理类：任取 $o\in M$，令 $xy=[x,o,y]$、$e=o$、$x^{-1}=[o,x,o]$，便在**同一个**有限集合上得到群 $G$，且 $[x,y,z]=xy^{-1}z$。若群交换，外槽总能交换；反之，任何不交换的 $x,z$ 都在中槽 $e$ 给出 $[x,e,z]=xz\ne zx=[z,e,x]$。故这里的实际外槽非交换性恰好就是 $G$ 非阿贝尔（[`outer_order_matters_iff`](lean:D5/S3/Algebra/Heap/AnchoredGroup.outer_order_matters_iff)）。反过来，任意群的公式 $xy^{-1}z$ 都满足两条消去律，两种外结合式都等于 $xy^{-1}zu^{-1}v$。合起来，给定基点 $o$ 时，三元运算满足法则 I，当且仅当它是某个以 $o$ 为单位元的群上的 $xy^{-1}z$（[`heap_laws_iff_group`](lean:D5/S3/Algebra/Heap/AnchoredGroup.heap_laws_iff_group)）。这两条声明对任意类型成立，不要求有限，两端公理记录都是 `[]`。

两种迁移分别是同时右乘 $u^{-1}v$ 和同时左乘 $uv^{-1}$，乘数遍历整个群。令 $f(g)=\kappa(e,g)$，左不变性、对称性和右不变性依次给出

$$
\kappa(g,h)=f(g^{-1}h),\qquad
f(g^{-1})=f(g),\qquad f(a^{-1}ga)=f(g).
$$

最后一式可直接由 $\kappa(e,a^{-1}ga)=\kappa(a,ga)=\kappa(e,g)$ 核对。于是 $f(e)=1$，对 $g\ne e$ 有 $0\le f(g)<1$，且某个 $g\ne e$ 满足 $f(g)=0$。

全点矩阵的有理半正定已经包含全部有限样本检验。事实上，对重复样本把同一点的权重合并为 $b_x=\sum_{i:x_i=x}c_i$，原二次型就是 $b^{\mathsf T}Ab$；反向只需取全点样本。因而上述对应有完整逆向：给任意有限非阿贝尔群和满足这些值域条件、取逆对称、共轭不变、触零且 $A_{g,h}=f(g^{-1}h)$ 有理半正定的 $f$，便得到 $\mathcal C_{\mathrm{fin}}$ 的对象。左不变性由 $(ag)^{-1}(ah)=g^{-1}h$ 给出，右不变性由 $(ga)^{-1}(ha)=a^{-1}g^{-1}ha$ 给出，样本正性由合并权重给出。这里没有选定群族或预设表示维数。

### 4.1.3 为何每一个有限非交换对象的秩都至少为五

要证明全类下界，须让任意读数本身产生承载乘法的空间。取有理群代数 $V=\mathbb Q[G]$，即以群元为基的 $n$ 维空间，乘法由群乘法双线性延拓。定义

$$
\left(\sum_g a_g g\right)^*=\sum_g a_g g^{-1},\qquad
\tau\left(\sum_g a_g g\right)=\sum_g a_g f(g),\qquad
B(a,b)=\tau(a^*b).
$$

群取逆的公式 $(gh)^{-1}=h^{-1}g^{-1}$ 经双线性延拓给出 $(ab)^*=b^*a^*$，两次取逆给出 $(a^*)^*=a$。取逆对称给出 $\tau(a^*)=\tau(a)$；$gh$ 与 $hg$ 共轭，故 $f(gh)=f(hg)$，双线性展开后得到 $\tau(ab)=\tau(ba)$。由 $\tau(a^*b)=\tau((a^*b)^*)=\tau(b^*a)$，$B$ 对称；其群元基下的矩阵恰为 $A$，且对所有有理向量非负。

令 $N=\{a:B(a,b)=0\text{ 对所有 }b\in V\}$ 为根空间。这里 $B(a,a)=0$ 恰等价于 $a\in N$：若 $B(a,b)\ne0$，则

$$
B(b+ta,b+ta)=B(b,b)+2tB(a,b)
$$

在有理数 $t=-(B(b,b)+1)/(2B(a,b))$ 处等于 $-1$，矛盾。左右乘任意群元都保持 $B$，并且可逆，所以都保持 $N$；线性延拓后 $N$ 是双侧理想。又有 $B(a^*,a^*)=\tau(aa^*)=\tau(a^*a)=B(a,a)$，故 $N^*=N$；$\tau(a)=B(1,a)$ 还给出 $\tau(N)=0$。

商代数 $E=V/N$ 因而继承乘法、反对合与迹 $\tau$，满足

$$
\dim_{\mathbb Q}E=r,\qquad
\langle a,b\rangle=\tau(a^*b),\qquad
\langle a,a\rangle>0\quad(a\ne0).
$$

维数等式来自 $N=\ker A$ 与秩—零度公式。单位元没有消失，因为 $B(1,1)=1$。群元的像也不混同，因为 $g\ne h$ 时 $B(g-h,g-h)=2(1-\kappa(g,h))>0$。故非交换的 $G$ 忠实进入 $E$，使 $E$ 非交换。

有限性现在留下一个不可缺少的常数方向。令

$$
p_0=\frac1n\sum_{g\in G}g.
$$

左右乘法置换全体群元，所以 $gp_0=p_0g=p_0$、$p_0^*=p_0$、$p_0^2=p_0$。非负读数和 $f(e)=1$ 给出 $\tau(p_0)=n^{-1}\sum_g f(g)\ge1/n>0$，故其商像 $p$ 非零。它是中心自伴幂等元，且 $pE=\mathbb Qp$：对 $a=\sum_g a_gg$，有 $pa=(\sum_g a_g)p$。因此

$$
E=\mathbb Qp\oplus D,\qquad D=(1-p)E,\qquad
r=1+\dim_{\mathbb Q}D.
$$

两项交集为零（乘以 $p$ 即可检验），交叉乘积为零。$D$ 有自伴单位元 $t=1-p$，保持反对合与正定迹形式。若 $D$ 交换，整个 $E$ 就交换，所以 $D$ 非交换。

**四维障碍。** 任意具有上述正定迹形式的有理含幺反对合代数，只要非交换，维数就至少为四。证明如下。把代数正交分解为自伴部分 $S=\{a:a^*=a\}$ 与反自伴部分 $K=\{a:a^*=-a\}$。分解由 $(a+a^*)/2$ 与 $(a-a^*)/2$ 给出；对 $s\in S,k\in K$，$\tau(sk)=\tau((sk)^*)=-\tau(ks)=-\tau(sk)$，故二者正交。单位元 $t$ 属于 $S$。若所有齐次元素对都交换，双线性展开就使整个代数交换，因此可取齐次 $a,b$，使 $c=ab-ba\ne0$。

- 若 $a,b\in S$，则 $t,a,b$ 线性无关：否则可把其中一个非标量元素写成另一个与单位元的线性组合，迫使它们交换。$c\in K$ 非零，所以四者独立。
- 若 $a,b\in K$，则 $a,b$ 独立，$c\in K$，且循环迹给出 $\langle c,a\rangle=-\tau((ab-ba)a)=0$、$\langle c,b\rangle=-\tau((ab-ba)b)=0$。正定性使 $c$ 不在 $a,b$ 的张成内，$t\in S$ 又给出第四个方向。
- 若 $a=h\in S,b=k\in K$，则 $c=hk-kh\in S$，$\langle c,t\rangle=\tau(c)=0$、$\langle c,h\rangle=\tau(hkh-kh^2)=0$。$t,h$ 独立，否则 $h$ 为标量而与 $k$ 交换；正定性使非零 $c$ 独立于两者，非零 $k\in K$ 给出第四个方向。反向混合对只改变换位子的符号。

三种情形穷尽齐次对，障碍得证。应用于 $D$，便得到对**任意** $\mathcal C_{\mathrm{fin}}$ 对象成立的 $r\ge1+4=5$。若 $r=5$，必有一个一维常数理想和一个四维非交换正定迹代数；这项必要结构并非所有取等群与核的分类。整个下界都在 $\mathbb Q$ 上完成，没有实数完备化、谱分类或数值秩计算；触零没有参与下界，但仍是取等对象必须满足的条件。

### 4.1.4 六点共同取等与点数下界

取 $S_3$ 的全部六个置换，按从右向左的约定复合。令 $P_g e_i=e_{g(i)}$ 为有理三阶置换矩阵，则 $P_gP_h=P_{gh}$、$P_g^{\mathsf T}=P_{g^{-1}}$，并定义

$$
\kappa_6(g,h)=\frac13\operatorname{Tr}(P_g^{\mathsf T}P_h)
=\frac{\#\{i:g(i)=h(i)\}}3.
$$

这个计数对称、有理、非负，等于一恰好表示三个像全部相同，即 $g=h$。异点差若为换位，读数为 $1/3$；若为三循环，读数为零，特别是 $\kappa_6(e,(123))=0$。同时左乘只是重新标记三个输出，同时右乘只是置换三个输入，所以两种迁移对所有槽位都保读数。任意有限有理加权样本满足

$$
\sum_{i,j}c_ic_j\kappa_6(g_i,g_j)
=\frac13\sum_{a,b=1}^3\left(\sum_i c_i(P_{g_i})_{ab}\right)^2\ge0.
$$

群流群对应给出法则 I；实际外槽失败由 $[(12),e,(23)]=(123)\ne(132)=[(23),e,(12)]$ 见证。这样已在整个闭合载体上检验了全部法则 I、II 条件。

六枚特征矩阵的有理张成维数至多为五。事实上，三枚偶置换矩阵之和与三枚换位矩阵之和都等于全一矩阵 $J$：前者让每个字母遍历三个像，后者在每个对角位置恰有一次固定、每个非对角位置恰有一次交换。故

$$
P_e+P_{(123)}+P_{(132)}-P_{(12)}-P_{(13)}-P_{(23)}=0.
$$

上面的平方和还说明，格拉姆零空间恰为有理映射 $(a_g)\mapsto\sum_g a_gP_g$ 的核，所以格拉姆秩等于特征张成维数。已证全类下界给出反向不等式，故此例恰有 $r=5,n=6$。

点数下界也覆盖任意对象。有限群中子群的左陪集相交就相同，且各由乘以代表元与子群等势，所以子群阶整除群阶。因而素数阶群由任一非单位元生成，阶一、二、三、五的群都交换。四阶群若有四阶元素就循环；否则所有元素的平方都是单位元，从 $xy=(xy)^{-1}=y^{-1}x^{-1}=yx$ 得到交换性。于是六点以下没有非阿贝尔群，流群对应给出 $n\ge6$。六点构造同时达到两个分量下界。

还可完整确定 $n=6$ 时的流群。设 $G$ 非阿贝尔且阶六。元素阶整除六，不能有六阶元素；若没有三阶元素，所有元素都是自逆，又会交换。取三阶元 $a$，$H=\{e,a,a^2\}$ 的指数为二。对 $s\notin H$，左右陪集都等于 $G\setminus H$，所以 $H$ 正规，且 $s^2\in H$。共轭 $s$ 若固定 $a$，两个生成元 $a,s$ 就交换，整个群交换；因此 $sas^{-1}=a^{-1}$。写 $s^2=a^k$，由于 $s$ 固定自己的平方，$a^k=a^{-k}$，迫使 $k=0\pmod3$，即 $s^2=e$。六个元素唯一写成 $a^is^j$，乘法为

$$
(a^is^j)(a^ks^\ell)=a^{i+(-1)^jk}s^{j+\ell},
\qquad i,k\pmod3,\quad j,\ell\pmod2.
$$

置换 $a_0=(123),s_0=(12)$ 具有同样的关系与六个不同标准形，故 $a^is^j\mapsto a_0^is_0^j$ 是双射群同态，也保持 $xy^{-1}z$。所以每个六点对象的底层流群都同构于 $S_3$ 流群。若反向给定群流群间同构 $F$，令 $b=F(e)$，则 $g\mapsto b^{-1}F(g)$ 由中槽取 $e$ 保持乘法；因此这一结论不依赖所选基点。

### 4.1.5 六点读数的全部参数、半正定边界与唯一共同极小值

在 $S_3$ 上，前述对应使每个读数由 $f(e)=1$、三枚换位上的共同值 $u$、两枚三循环上的共同值 $v$ 决定：共轭重新标记换位的两个字母，三循环彼此互逆。必要的值域条件是 $u,v\in\mathbb Q$、$0\le u,v<1$；触零恰为 $u=0$ 或 $v=0$。

先按三枚偶置换、再按三枚奇置换排列。以 $J$ 表示三阶全一矩阵，则全点矩阵为

$$
A=\begin{pmatrix}B&uJ\\uJ&B\end{pmatrix},\qquad
B=(1-v)I_3+vJ.
$$

在两块各自权重和为零的四维有理空间上，$A$ 等于乘以 $1-v$；余下两条有理方向 $(\mathbf1,\mathbf1)$、$(\mathbf1,-\mathbf1)$ 的特征值依次为 $1+2v+3u$、$1+2v-3u$。这些空间相互正交，直和为 $\mathbb Q^6$。每一条方向都有非零有理向量可作检验，因此这既证明必要性，也证明充分性：在上述值域下，半正定恰好要求

$$
3u\le1+2v.
$$

这还给出完整的秩边界。由于 $1-v>0$、$1+2v+3u>0$，当 $3u=1+2v$ 时秩为五，严格小于时秩为六。连同触零条件，**全部可容许有理参数**恰为

$$
\{(0,v):0\le v<1,\ v\in\mathbb Q\}
\ \cup
\{(u,0):0\le u\le1/3,\ u\in\mathbb Q\}.
$$

逆向也已核对：每一对参数定义取逆对称、共轭不变的 $f$，值域和触零条件成立；矩阵分解保证全点正性，合并权重保证任意样本正性，群对应保证全部迁移律和非交换性。故没有遗漏的附加条件。

若秩为五，则 $u=(1+2v)/3\ge1/3>0$，触零迫使 $v=0$，从而 $u=1/3$。反之，这个端点正是已经构造的 $\kappa_6$，确实取秩五。这证明 $(r,n)=(5,6)$ 的共同极小对象在流群与读数同构下唯一，而六点的其他可容许读数均为秩六。

严格边界不能靠取极限补入。为看清被排除的退化，对闭方形 $0\le u,v\le1$ 中的有理参数暂不要求分离，同一分解仍使半正定恰等价于 $3u\le1+2v$，秩等于

$$
1+\mathbf1_{\{1+2v-3u>0\}}+4\mathbf1_{\{v<1\}}.
$$

当 $v=1,0\le u<1$ 时秩降为二；$u=v=1$ 时降为一。可是 $v=1$ 让不同偶置换彼此读一，立即违反分离；即使 $(u,v)=(0,1)$ 仍触零，也不能进入比较类。$u=1,v<1$ 则违反半正定。因此这里的五不是把低秩边界忘掉后的数值最优值。

### 4.1.6 八点取等对象与模型类的边界

取有理矩阵

$$
R=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad
T=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad
G_8=\{R^iT^j:0\le i<4,\ 0\le j<2\}.
$$

直接相乘得 $R^4=I$、$R^2=-I$、$T^2=I$、$TR=R^{-1}T$，所以

$$
(R^iT^j)(R^kT^\ell)=R^{i+(-1)^jk}T^{j+\ell},
$$

指数分别模四、模二，乘法闭合，逆元为 $R^{-(-1)^ji}T^j$。八枚矩阵恰为 $\pm I,\pm R,\pm T,\pm RT$，彼此不同；矩阵结合律给出群结合律，且每枚都正交。$RT=-TR\ne TR$，故正方形对称群的流群 $[X,Y,Z]=XY^{-1}Z$ 实际非交换。

定义 $\kappa_8(X,Y)=1/2+\operatorname{Tr}(X^{\mathsf T}Y)/4$。差 $X^{\mathsf T}Y\in G_8$ 在 $I,-I$ 及其余六元上的迹分别为 $2,-2,0$，故读数只取 $1,0,1/2$，有理、对称、非负，取一恰为 $X=Y$，且在 $(I,-I)$ 触零。正交性与迹的循环性给出

$$
\operatorname{Tr}((UX)^{\mathsf T}(UY))=\operatorname{Tr}(X^{\mathsf T}Y),\qquad
\operatorname{Tr}((XV)^{\mathsf T}(YV))=\operatorname{Tr}(X^{\mathsf T}Y),
$$

所以左右迁移对所有参数均保读数。任意有限有理加权样本满足

$$
\sum_{i,j}c_ic_j\kappa_8(X_i,X_j)
=\frac12\left(\sum_i c_i\right)^2
+\frac14\sum_{a,b=1}^2\left(\sum_i c_i(X_i)_{ab}\right)^2\ge0.
$$

群公式给出全部法则 I，$[R,I,T]=RT\ne TR=[T,I,R]$ 给出外槽失败，所以全部条件均成立。秩也可独立精确算出：特征为 $(1,X)\in\mathbb Q\oplus M_2(\mathbb Q)$，配对 $X,-X$ 的和差产生 $(2,0)$ 与 $(0,2X)$。四枚 $I,R,T,RT$ 线性无关，因为

$$
aI+bR+cT+dRT=
\begin{pmatrix}a+c&-b+d\\b+d&a-c\end{pmatrix}=0
\quad\Longrightarrow\quad a=b=c=d=0.
$$

故特征张成整个五维空间。上面平方和对应的内积严格正定，使格拉姆核等于特征和映射的核，因而 $r=5$。六点与八点间不存在双射，当然也不存在流群同构；最小秩本身无法唯一选定载体。这里无需分类所有秩五的群与读数。

这个有限结论与[《量子计算的几何直觉》§39.1.2 的模型条件](https://github.com/the-omega-institute/trureturing-books/blob/7bde7d73335f7835c7cd8569aec0afb5157bab29/books/quantum-geometry/zh/ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-2)须分别理解：那里在指定的实值比较类中另要求链连通与读数完备，秩五的完整单位四元数 $S^3$ 唯一性使用这些前提。非平凡有限分离载体有正间隙 $\delta=\min_{x\ne y}(1-\kappa(x,y))>0$。取 $\varepsilon=\delta/2$，相邻读数若要求大于 $1-\varepsilon$，相邻点就只能相同，故非平凡有限载体不链连通。其读数柯西序列倒是必然最终常值，所以读数完备；缺少的链连通前提不能由完备代替。这些有限取等对象既不实例化也不反驳那条带额外条件的唯一性结论。

有限平均元 $p_0$ 是下界的关键，不能把本节证明直接搬到无限、连续或不断扩大的视界上。对未指定模型类的法则 III 极小化及完整统一问题，仍须明确比较对象与额外条件。经典 RH 不参与本节推理。原生左右等距迁移在这里保持读数精确；这一事实不推出普遍线性误差律或物理时空解释。有限代数载体也没有自行提供六十四原生字母的执行、守卫、历史、调度、物理时钟、控制与读出机制。

### 4.1.7 反射幂次与数字编码

把流群运算写成数字时，逐位计算与整字计算可能给出不同的第四点。取两位字 $(u,b)$，先写低位，按 $W(u,b)=u+2b$ 读数。令 $x=z=(1,0)$，$y=(0,0)$。逐位异或得到 $h=x\oplus y\oplus z=(0,0)$，而按整数读数，$W(x)+W(z)=2$ 与 $W(y)+W(h)=0$ 模 $4$ 不同余。把低位权改成 $2$，左边便成了 $4$，这个三元组随即通过检验。哪些改权能保留每个三元组的检验结果？

设低位字 $u=(u_0,\ldots,u_{m-1})$ 有 $m\ge 0$ 位，$b$ 是最高位。选定开关 $f:\{0,1\}^m\to\{0,1\}$，当 $f(u)=1$ 时翻转最高位。给定整数偏移 $c$ 与整数 $a_i$，在模 $2^{m+1}$ 下读作

$$
W_{a,c,f}(u,b)=c+\sum_{i<m}2^i(2a_i+1)u_i+2^m\bigl(b\oplus f(u)\bigr).
$$

记 $W_0=W_{0,0,f}$。两种读数对同一个低位字施用同一个开关。

::: {.theorem #thm-ch04-weighted-digit-heap-agreement title="奇数倍位权保留逐点流群一致性" lean="D5/S3/FiniteGroups/HeapDiscrepancy/WeightedDigitHeap.switch_agrees_iff"}
对上述任意 $m,a,c,f$ 和任意三个字 $x,y,z$，令 $h=x\oplus y\oplus z$ 为逐位异或。以 $W=W_{a,c,f}$ 记读数，则下列两个模 $2^{m+1}$ 的同余式等价：

$$
\begin{aligned}
W(x)+W(z)&\equiv W(y)+W(h),\\
W_0(x)+W_0(z)&\equiv W_0(y)+W_0(h).
\end{aligned}
$$
:::

::: {.proof}
偏移 $c$ 在两端相消。在低位 $i$，四个比特的差 $x_i+z_i-y_i-h_i$ 只可能是 $0$ 或 $\pm2$。若最先出现非零差的位置是 $i<m-1$，这一项恰含 $i+1$ 个因子 $2$，更高位连同开关项都被 $2^{i+2}$ 整除。两种读数因此都无法通过检验。若所有这些低位的差都为零，最后一个低位的贡献是 $0$ 或 $\pm 2^m(2a_{m-1}+1)$，模 $2^{m+1}$ 只取决于乘数的奇偶性。开关在两种读数中贡献相同。$m=0$ 时低位和为空，抵消偏移后只剩开关项。完整证明由 Lean 内核检查。
:::

::: {.corollary #cor-ch04-weighted-digit-heap-score title="有限样本中的一致次数" lean="D5/S3/FiniteGroups/HeapDiscrepancy/WeightedDigitHeap.switchScore_eq"}
给定上述 $m,a,c,f$，在任意有序三元组的有限集合 $S$ 中，用 $W_{a,c,f}$ 通过流群一致性检验的三元组数等于用 $W_0$ 通过检验的三元组数。$S$ 可以是空集、单元素集或全部有序三元组的集合。
:::

::: {.proof}
由 [@thm-ch04-weighted-digit-heap-agreement]，对 $S$ 中每个三元组，两次检验的结果都相同。筛选所留下的子集相同，因而基数也相同。完整证明由 Lean 内核检查。
:::

审视 [@thm-ch04-anchored-heap-and-reflection] 第 2 款：递推式 $x_{n+1}=[x_n,x_{n-1},x_n]$ 不用坐标、角度、求导或外部原点，就把单步关系延拓成精确幂轨道 $b^0,b^1,b^2,\dots$。在单位四元数的球面模型中，它还给出沿同一大圆的等步长离散测地轨道。此处须区分三个层次：有号有理单位四元数以 $[a,b,c]=a\bar bc$ 严格满足流群等式，正负号也计入（[`signed_group_and_heap_laws`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/SignedGroup.signed_group_and_heap_laws)，严格端公理为 `[]`，官方端记有 `propext`）；`ProjTernion` 以同一公式的射影类计算，消去与外结合按射线等价理解（见 [@thm-ch03-quaternion-norm-and-heap-laws]）；未归一化的非零整数代表元则只保证乘积仍非零，其整数计算满足 $\lVert\mathbf a\bar{\mathbf b}\mathbf c\rVert^2=\lVert\mathbf a\rVert^2\lVert\mathbf b\rVert^2\lVert\mathbf c\rVert^2\ge1$，不能据此把代表元层面的等价写成相等。

在有号单位层，$\mathbf i=(0,1,0,0)$、$\mathbf j=(0,0,1,0)$、$\mathbf1=(1,0,0,0)$ 给出 $[\mathbf i,\mathbf1,\mathbf j]=+\mathbf k\ne-\mathbf k=[\mathbf j,\mathbf1,\mathbf i]$。射影层却把这两个输出认作同一射线，因此这组三元组不是射影非交换性的见证。射影层可改取 $a=1+\mathbf i,c=1+\mathbf j$：两个次序的整数输出为 $(1,1,1,1)$ 与 $(1,1,1,-1)$，不成非零比例，才给出不同的射影类（见 [@thm-ch03-phalf-qhalf-noncommutative]）。无原点与非交换性在两层均有精确意义，但所比较的相等关系不同。

这条幂次律也能检验姿态测量中的误差会不会逐步放大（手工推导）。设最初两次读数为 $A,B\in\mathrm{SO}(3)$，之后的反射运算均精确。第 $n\ge1$ 个姿态可以写成 $(BA^{-1})^{n-1}B$。若同一标架偏转 $H$ 把两个初值都左乘 $H$，第 $n$ 个输出也只左乘一次 $H$，转角误差与 $n$ 无关。换一个制备：令 $A=I$、$B$ 绕同一条轴转过 $E$，并令两次读数沿该轴各偏转 $-\delta$ 和 $+\delta$。输出的有向角偏差便是 $(2n-1)\delta$。以最短转角计，在 $(2n-1)\delta\le\pi$ 时恰好达到这个值。乘法和取逆都保持这套旋转距离，因而两个初值各有至多 $\delta$ 的任意误差时，$n$ 份 $B$ 和 $n-1$ 份 $A^{-1}$ 也给出相同的上界。共同标架与相反的轴向偏差经历同一套反射运算，保留下来的误差关系取决于两次初值怎样偏离。

## 4.2 从一阶换位子到利雅三元系曲率括号

现在专门进入单位四元数模型：单位元处的有理切方向为三维纯虚空间 $\operatorname{Im}\mathbb{H}(\mathbb{Q})\cong\mathbb Q^3$，可用左乘搬到任一基点。这里的微分几何解释使用实单位四元数群的切空间及其中的有理方向；任意流群，尤其有限流群，并不因此自动具有三维切空间。两个纯虚元 $\mathbf{u}, \mathbf{v} \in \mathbb{Q}^3$ 的四元数乘积把对称内积与反对称叉乘熔于一炉：

$$
\mathbf{u}\mathbf{v} = -\langle\mathbf{u}, \mathbf{v}\rangle\,\mathbf{1} + \mathbf{u} \times \mathbf{v}.
$$

这一式子说明纯虚空间对普通二元乘法并不封闭——标量实部 $-\langle\mathbf{u}, \mathbf{v}\rangle$ 会把乘积拉出切空间之外。然而，只需做一次反对称差，标量部便精确抵消，生出严格闭合于三维切空间内的**一阶换位子**（Lie bracket）：

$$
[\mathbf{u}, \mathbf{v}] := \mathbf{u}\mathbf{v} - \mathbf{v}\mathbf{u} = 2(\mathbf{u} \times \mathbf{v}) \in \mathbb{Q}^3.
$$

几何上，$[\mathbf{u}, \mathbf{v}]$ 同时垂直于 $\mathbf{u}$ 与 $\mathbf{v}$（$\langle[\mathbf{u}, \mathbf{v}], \mathbf{u}\rangle = \langle[\mathbf{u}, \mathbf{v}], \mathbf{v}\rangle = 0$），捕捉了两支不共线方向之间“交换次序所涌现的第三维正交面积关系”。但是，单凭一阶换位子只记录了无穷小环路闭合时的面积扭转方向，尚未把这一面积关系重新作用回第三支待输运向量 $\mathbf{w}$ 之上。

把一阶关系 $[\mathbf{u}, \mathbf{v}]$ 再与第三支切方向 $\mathbf{w}$ 做一次换位比较——即构造二阶的**“关系之关系”**——便直接诞生了嘉当（É. Cartan，1926）与雅各布森（N. Jacobson，1949）确立的**利雅三元系括号**（Lie triple system bracket，亦称李三元系括号）。

::: {.definition #def-ch04-lie-triple-bracket title="利雅三元系曲率括号"}
在装备标准内积 $\langle\cdot, \cdot\rangle$ 与叉乘 $\times$ 的三维有理切空间 $\mathbb{Q}^3$ 上，定义三元映射 $\{\cdot, \cdot, \cdot\} : (\mathbb{Q}^3)^3 \to \mathbb{Q}^3$ 为归一化的二重换位子：

$$
\{\mathbf{u}, \mathbf{v}, \mathbf{w}\} := \frac{1}{4}\bigl[[\mathbf{u}, \mathbf{v}],\, \mathbf{w}\bigr] = (\mathbf{u} \times \mathbf{v}) \times \mathbf{w} = \langle\mathbf{u}, \mathbf{w}\rangle\,\mathbf{v} - \langle\mathbf{v}, \mathbf{w}\rangle\,\mathbf{u}.
$$
:::

所引 D5 声明的严格端记录为 `strict_omega.axioms: []`。纯虚切方向编码为整三维向量 `Vec3`（$\mathbb{Z}^3$），一阶换位子写为 `commutator u v` $= 2(\mathbf{u} \times \mathbf{v})$，而利雅三元括号定义为纯整系数三元映射 `lieTriple u v w` $:= \langle\mathbf{u}, \mathbf{w}\rangle\mathbf{v} - \langle\mathbf{v}, \mathbf{w}\rangle\mathbf{u}$。无需任何连续微积分或实数公理，嘉当与雅各布森刻画利雅三元系的全部三条核心代数公理便在裸 CIC 内核中直接闭合。

::: {.theorem #thm-ch04-lie-triple-axioms title="利雅三元系曲率括号的三条代数公理" lean="D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_antisymm D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_jacobi D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_derivation"}
所引 D5 声明的严格端记录为 `strict_omega.axioms: []`。记整三维向量空间 `Vec3` 上的利雅三元括号为 $\{\mathbf{u}, \mathbf{v}, \mathbf{w}\} := \operatorname{lieTriple}(\mathbf{u}, \mathbf{v}, \mathbf{w}) = \langle\mathbf{u}, \mathbf{w}\rangle\,\mathbf{v} - \langle\mathbf{v}, \mathbf{w}\rangle\,\mathbf{u}$。则对一切 $\mathbf{x}, \mathbf{y}, \mathbf{u}, \mathbf{v}, \mathbf{w} : \mathrm{Vec3}$，以下三条精确等式无条件成立：

1. **前两元反对称律**（[`lieTriple_antisymm`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_antisymm)）：

   $$
   \{\mathbf{u}, \mathbf{v}, \mathbf{w}\} = -\{\mathbf{v}, \mathbf{u}, \mathbf{w}\}.
   $$

2. **轮换雅可比—比安基恒等式**（[`lieTriple_jacobi`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_jacobi)）：

   $$
   \{\mathbf{u}, \mathbf{v}, \mathbf{w}\} + \{\mathbf{v}, \mathbf{w}, \mathbf{u}\} + \{\mathbf{w}, \mathbf{u}, \mathbf{v}\} = \mathbf{0}.
   $$

3. **三元导子律**（[`lieTriple_derivation`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_derivation)）：

   $$
   \bigl\{\mathbf{x}, \mathbf{y}, \{\mathbf{u}, \mathbf{v}, \mathbf{w}\}\bigr\}
   = \bigl\{\{\mathbf{x}, \mathbf{y}, \mathbf{u}\}, \mathbf{v}, \mathbf{w}\bigr\}
   + \bigl\{\mathbf{u}, \{\mathbf{x}, \mathbf{y}, \mathbf{v}\}, \mathbf{w}\bigr\}
   + \bigl\{\mathbf{u}, \mathbf{v}, \{\mathbf{x}, \mathbf{y}, \mathbf{w}\}\bigr\}.
   $$
:::

::: {.proof}
几何上看，固定 $(\mathbf{x}, \mathbf{y})$ 诱导的线性映射 $D_{\mathbf{x}, \mathbf{y}}(\mathbf{w}) := \{\mathbf{x}, \mathbf{y}, \mathbf{w}\}$ 关于标准内积严格反对称：$\langle D_{\mathbf{x}, \mathbf{y}}\mathbf{a}, \mathbf{b}\rangle = \langle\mathbf{x}, \mathbf{a}\rangle\langle\mathbf{y}, \mathbf{b}\rangle - \langle\mathbf{y}, \mathbf{a}\rangle\langle\mathbf{x}, \mathbf{b}\rangle = -\langle\mathbf{a}, D_{\mathbf{x}, \mathbf{y}}\mathbf{b}\rangle$，因此 $D_{\mathbf{x}, \mathbf{y}} \in \mathfrak{so}(3)$ 保持内积无穷小不变，从而自动成为由内积构造的三元括号的导子。在 `OmegaMath` 零公理内核中，三条等式均通过整系数多变量多项式正规化反射（`PolyVec` 与 `Expr.sound`）在三个分量上逐位归约为 `Eq.refl`，传递公理闭包为空集。完整证明由 Lean 内核检查。
:::

这枚纯粹由整数加减乘写出的三元括号与单位三维球面的黎曼曲率张量字面重合（手工推导）：在 $S^3 \cong \mathrm{SU}(2)$ 上，左不变向量场的双不变列维—奇维塔联络满足 $\nabla_X Y = \frac{1}{2}[X, Y]$。取曲率约定 $R(X, Y)Z := \nabla_{[X, Y]}Z - [\nabla_X, \nabla_Y]Z$，展开并代入雅可比恒等式 $-[X, [Y, Z]] + [Y, [X, Z]] = -[[X, Y], Z]$，立得

$$
R(X, Y)Z = \frac{1}{2}\bigl[[X, Y], Z\bigr] - \frac{1}{4}\bigl[X, [Y, Z]\bigr] + \frac{1}{4}\bigl[Y, [X, Z]\bigr] = \frac{1}{4}\bigl[[X, Y], Z\bigr] = \{X, Y, Z\}.
$$

若改采微分几何中同样常见的反向曲率约定 $R_{\mathrm{alt}}(X, Y)Z := [\nabla_X, \nabla_Y]Z - \nabla_{[X, Y]}Z = -\{X, Y, Z\}$，则截面曲率分子需对调末两位，写为 $\langle R_{\mathrm{alt}}(X, Y)Y, X\rangle = -\langle\{X, Y, Y\}, X\rangle = \langle\{X, Y, X\}, Y\rangle$。为了把两种符号约定以及任意非退化有理切面上的恒常单位截面曲率 $K \equiv +1$ 一并焊死在无坐标、无克氏符号的零公理层面上，下面这条冻结定理在 `Vec3` 与 `RatVec3` 上同时锁定正向缩并、反序变号与有理截面曲率比。

::: {.theorem #thm-ch04-lie-triple-sectional-curvature title="利雅三元系恒常单位截面曲率与反序变号律" lean="D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_unit_sectional_curvature D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_sectional_curvature_reversed D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_sectional_ratio"}
所引 D5 声明的严格端记录为 `strict_omega.axioms: []`。对整三维向量 $\mathbf{u}, \mathbf{v} : \mathrm{Vec3}$，定义格拉姆面积平方 $\operatorname{gramAreaSq}(\mathbf{u}, \mathbf{v}) := \langle\mathbf{u}, \mathbf{u}\rangle\langle\mathbf{v}, \mathbf{v}\rangle - \langle\mathbf{u}, \mathbf{v}\rangle^2 \in \mathbb{Z}$。对携带整分子 `u.num, v.num : Vec3` 与严格正分母 `u.den, v.den` 的有理三维向量 `u, v : RatVec3`，在 `Omega.IntRatio` 中以公共分母 $(u.\mathrm{den}\cdot v.\mathrm{den})^2$ 定义有理格拉姆面积平方 $\operatorname{rationalGramAreaSq}(\mathbf{u}, \mathbf{v})$ 与有理曲率分子 $\operatorname{rationalCurvatureNumerator}(\mathbf{u}, \mathbf{v}) := \langle\{\mathbf{u}.\mathrm{num}, \mathbf{v}.\mathrm{num}, \mathbf{u}.\mathrm{num}\}, \mathbf{v}.\mathrm{num}\rangle / (u.\mathrm{den}\cdot v.\mathrm{den})^2$。则以下三条精确关系无条件成立：

1. **正向单位截面曲率缩并**（[`lieTriple_unit_sectional_curvature`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_unit_sectional_curvature)）：对一切 $\mathbf{u}, \mathbf{v} : \mathrm{Vec3}$，

   $$
   \bigl\langle\{\mathbf{u}, \mathbf{v}, \mathbf{u}\},\, \mathbf{v}\bigr\rangle = \operatorname{gramAreaSq}(\mathbf{u}, \mathbf{v}).
   $$

2. **末两位反序变号律**（[`lieTriple_sectional_curvature_reversed`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_sectional_curvature_reversed)）：对一切 $\mathbf{u}, \mathbf{v} : \mathrm{Vec3}$，

   $$
   \bigl\langle\{\mathbf{u}, \mathbf{v}, \mathbf{v}\},\, \mathbf{u}\bigr\rangle = -\operatorname{gramAreaSq}(\mathbf{u}, \mathbf{v}).
   $$

3. **非退化有理切面恒常单位截面曲率**（[`lieTriple_sectional_ratio`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_sectional_ratio)）：对任意满足非退化条件 $\operatorname{gramAreaSq}(u.\mathrm{num}, v.\mathrm{num}) \neq 0$ 的有理向量 `u, v : RatVec3`，在 `Omega.IntRatio.Equivalent` 下成立

   $$
   \operatorname{rationalCurvatureNumerator}(\mathbf{u}, \mathbf{v}) \cdot \bigl(\operatorname{rationalGramAreaSq}(\mathbf{u}, \mathbf{v})\bigr)^{-1} \;\equiv\; 1.
   $$
:::

::: {.proof}
按三元括号定义展开，立得 $\langle\{\mathbf{u}, \mathbf{v}, \mathbf{u}\}, \mathbf{v}\rangle = \langle\langle\mathbf{u}, \mathbf{u}\rangle\mathbf{v} - \langle\mathbf{v}, \mathbf{u}\rangle\mathbf{u},\, \mathbf{v}\rangle = \langle\mathbf{u}, \mathbf{u}\rangle\langle\mathbf{v}, \mathbf{v}\rangle - \langle\mathbf{u}, \mathbf{v}\rangle^2 = \operatorname{gramAreaSq}(\mathbf{u}, \mathbf{v})$；同理对调末两位后 $\langle\{\mathbf{u}, \mathbf{v}, \mathbf{v}\}, \mathbf{u}\rangle = \langle\mathbf{u}, \mathbf{v}\rangle^2 - \langle\mathbf{v}, \mathbf{v}\rangle\langle\mathbf{u}, \mathbf{u}\rangle = -\operatorname{gramAreaSq}(\mathbf{u}, \mathbf{v})$，两式在内核中均由多变量多项式正规化一步证毕。对第 3 款，由于曲率分子与格拉姆面积平方关于两输入皆为齐二次，两者共享公共严格正分母 $(u.\mathrm{den}\cdot v.\mathrm{den})^2$；代入第 1 款使 `rationalCurvatureNumerator u v` 的分子整数与 `rationalGramAreaSq u v` 相等，再由非退化前提 $\operatorname{gramAreaSq}(u.\mathrm{num}, v.\mathrm{num}) \neq 0$ 调用分数逆消去律 `IntRatio.mul_inv_cancel`，即在 `Omega.IntRatio.Equivalent` 下零公理证得比值恒等于 $1$。完整证明由 Lean 内核检查。
:::

几何直觉上，令 $\mathbf{w} = \mathbf{u}$ 所得向量 $\{\mathbf{u}, \mathbf{v}, \mathbf{u}\} = \lVert\mathbf{u}\rVert^2\mathbf{v} - \langle\mathbf{u}, \mathbf{v}\rangle\mathbf{u}$ 自动剔除 $\mathbf{v}$ 沿当前惯性方向 $\mathbf{u}$ 的共线分量，只留下垂直于 $\mathbf{u}$ 的横向测地偏折矢；下面以一组最简非正交整向量逐项手算核验 [@thm-ch04-lie-triple-axioms] 与 [@thm-ch04-lie-triple-sectional-curvature]。

::: {.example #ex-ch04-lie-triple-sectional-curvature title="利雅三元括号与常截面曲率 K = +1 的纯有理手算"}
取 $\mathbb{Q}^3$ 中两支非正交整向量 $\mathbf{u} = (1, 1, 0)$ 与 $\mathbf{v} = (1, 0, 2)$，以及第三支检验向量 $\mathbf{w} = (0, 1, 1)$：

1. **一阶换位子**：$\mathbf{u} \times \mathbf{v} = (2, -2, -1)$，故 $[\mathbf{u}, \mathbf{v}] = (4, -4, -2)$，核验 $\langle[\mathbf{u}, \mathbf{v}], \mathbf{u}\rangle = 4 - 4 = 0$ 且 $\langle[\mathbf{u}, \mathbf{v}], \mathbf{v}\rangle = 4 - 4 = 0$；
2. **二阶利雅三元括号**：由内积 $\langle\mathbf{u}, \mathbf{w}\rangle = 1$、$\langle\mathbf{v}, \mathbf{w}\rangle = 2$ 立得

   $$
   \{\mathbf{u}, \mathbf{v}, \mathbf{w}\} = 1\cdot(1, 0, 2) - 2\cdot(1, 1, 0) = (-1, -2, 2),
   $$

   直接按叉乘验算 $(\mathbf{u}\times\mathbf{v})\times\mathbf{w} = (2, -2, -1)\times(0, 1, 1) = (-1, -2, 2)$，逐分量全同；
3. **代数比安基归零**：算得 $\{\mathbf{v}, \mathbf{w}, \mathbf{u}\} = 1\cdot(0, 1, 1) - 1\cdot(1, 0, 2) = (-1, 1, -1)$ 与 $\{\mathbf{w}, \mathbf{u}, \mathbf{v}\} = 2\cdot(1, 1, 0) - 1\cdot(0, 1, 1) = (2, 1, -1)$，三项相加 $(-1-1+2, -2+1+1, 2-1-1) = (0, 0, 0)$；
4. **有理截面曲率**：$\{\mathbf{u}, \mathbf{v}, \mathbf{u}\} = 2(1, 0, 2) - 1(1, 1, 0) = (1, -1, 4)$，与 $\mathbf{v}$ 内积得 $1 + 0 + 8 = 9$；而面积平方 $\lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2 - \langle\mathbf{u}, \mathbf{v}\rangle^2 = 2\cdot 5 - 1^2 = 9$，二者之比精确给出 $K(\mathbf{u}, \mathbf{v}) = \frac{9}{9} = 1$，全程未涉半个坐标导数或克氏符号。
:::

换位子记下的是小环路的面积。为什么最先出现的是面积，而不是各步位移之和？因为走完一圈，位移首尾相消。这件事可以全用整数检验，不取极限。在四维整格点中取同一球面上的一串点 $n_i=b+gv_i$，其中基准 $b$、偏移 $v_i$ 都是整系数四元数，步长 $g$ 是整数，且 $\lVert n_i\rVert^2=M$，$0\le i\le\ell$，$\ell\ge1$。从 $n_i$ 走到 $n_{i+1}$ 的一步记作因子 $F_i:=M+\bar n_{i+1}n_i$，后走的一步乘在左边。由 $\bar n_in_i=M$ 立得

$$
F_i=2M+g\,(\bar v_{i+1}-\bar v_i)\,n_i ,
$$

所以把 $M$ 看作固定数时，乘积中 $g$ 的一次项系数是 $(2M)^{\ell-1}$ 乘以各步偏移差之和，再右乘同一个 $b$，也就是 $(2M)^{\ell-1}(\bar v_\ell-\bar v_0)\,b$；环路闭合时它等于零（手工推导）。

::: {.theorem #thm-ch04-closed-word-congruence title="闭合词的一阶项抵消，余项被步长平方整除" lean="D5/S3/Quantum/AURICOmega/ClosedNormalWordCongruence.closed_normal_word_congruence"}
设 $b$ 为整系数四元数，$g\in\mathbb Z$，$M,\ell\in\mathbb N$，$v_0,v_1,\dots$ 为整系数四元数序列，$n_i:=b+gv_i$。设 $\lVert n_i\rVert^2=M$ 对 $0\le i\le\ell$ 成立，且 $v_\ell=v_0$。记 $F_i:=M+\bar n_{i+1}n_i$ 与下列乘积，$\ell=0$ 时约定 $W=1$：

$$
W:=F_{\ell-1}\cdots F_1F_0 .
$$

则存在整系数四元数 $\rho$，使

$$
W=(2M)^\ell+g^2\rho .
$$
:::

::: {.example #ex-ch04-closed-word-triangle title="三步环路 i、j、k 的整数账"}
取 $b=1$、$g=3$，偏移依次为 $\mathbf i,\mathbf j,\mathbf k,\mathbf i$。四个点 $1+3\mathbf i$、$1+3\mathbf j$、$1+3\mathbf k$、$1+3\mathbf i$ 的模方都是 $M=10$，$2M=20$。逐步相乘：

| 步 | 单步因子 $F_i$ | 累积乘积 | 累积乘积的虚部模 $9$ |
| :---: | :---: | :---: | :---: |
| $\mathbf i\to\mathbf j$ | $(11,3,-3,9)$ | $(11,3,-3,9)$ | $(3,6,0)$ |
| $\mathbf j\to\mathbf k$ | $(11,9,3,-3)$ | $(130,150,-90,30)$ | $(6,0,3)$ |
| $\mathbf k\to\mathbf i$ | $(11,-3,9,3)$ | $(2600,1800,720,-360)$ | $(0,0,0)$ |

半路上虚部只被 $3$ 整除，闭合那一步才全部被 $9$ 整除。标量部也对得上：$2600-20^3=-5400=9\cdot(-600)$。于是 $\rho=(-600,200,80,-40)$。
:::

余项的虚部正是这一圈留下的转向。把同一圈反着走，每个因子换成共轭，乘积成为 $\bar W=(2600,-1800,-720,360)$，虚部整体变号。标量与一切四元数交换，所以 $W$ 与任意整系数四元数 $u$ 的换位子是 $[W,u]=g^2[\rho,u]$（手工推导）。它的大小由前面的面积公式给出：以 $\operatorname{Im}$ 记虚部，对一切整系数四元数 $r,u,v$ 有（[`commutator_imaginary_gram`](lean:D5/S3/Quantum/AURICOmega/RegisteredNormalProbeGram.commutator_imaginary_gram)）

$$
\bigl\langle[r,u],[r,v]\bigr\rangle
=4\Bigl(\lVert\operatorname{Im}r\rVert^2\langle\operatorname{Im}u,\operatorname{Im}v\rangle
-\langle\operatorname{Im}r,\operatorname{Im}u\rangle\langle\operatorname{Im}r,\operatorname{Im}v\rangle\Bigr).
$$

取 $u=v$，右端就是 $4\operatorname{gramAreaSq}(\operatorname{Im}r,\operatorname{Im}u)$，与 [@thm-ch04-lie-triple-sectional-curvature] 第 1 款同一个面积平方。在例中取 $u=\mathbf i$：$[W,\mathbf i]=(0,0,-720,-1440)$，模方 $2592000$；另一边 $4g^4\operatorname{gramAreaSq}\bigl((200,80,-40),(1,0,0)\bigr)=4\cdot81\cdot8000=2592000$。这两条声明的严格端公理为 `[]`；官方端记有 `propext`，定理框的徽章显示的是官方端。

## 4.3 射影射线秩 10 与有号旋量 PythSpinor 秩 5 的精确分离

从切空间的局部曲率回到全局球面载体，我们必须正视一个在零公理有理架构中至关重要的拓扑与线性代数分野：**射影三元数 `ProjTernion` 的射线核特征秩是 $10$，而保留 $720^\circ$ 符号记忆的双覆叠旋量载体特征秩却严格压缩为 $5$。**弄清这一倍之差的代数根源，才能准确衔接[第三章](ch03-canonical-ternion-manifold.md)的规范整载体与母公理 $\mathrm{AXIOM}\text{-}\Omega$ 的极小特征秩锁定。

### 4.3.1 射影射线核与 10×10 格拉姆见证

对任意非零有理四元组 $p,q\in\mathbb{Q}^4\setminus\{\mathbf{0}\}$，在模去非零缩放与全局符号 $p \sim -p$ 后，纯有理射影保真度定义为

$$
\kappa_{\mathrm{proj}}(p, q) := \frac{\langle p, q\rangle^2}{\lVert p\rVert^2\,\lVert q\rVert^2} \in \mathbb{Q} \cap [0, 1].
$$

为读出 $\kappa_{\mathrm{proj}}$ 的精确特征秩，为每条非零射线构造 $4 \times 4$ 秩一对称正交投影矩阵 $P(p) := \frac{p p^\top}{\lVert p\rVert^2} \in \operatorname{Sym}_4(\mathbb{Q})$。直接展开矩阵迹立得线性特征表示

$$
\kappa_{\mathrm{proj}}(p, q) = \operatorname{Tr}\bigl(P(p)\,P(q)\bigr).
$$

因为有理对称矩阵空间 $\operatorname{Sym}_4(\mathbb{Q})$ 拥有 $4$ 个对角槽位与 $\binom{4}{2}=6$ 个非对角槽位，其有理维数精确为 $4+6=10$；且迹内积 $\langle A,B\rangle_{\mathrm{HS}}=\operatorname{Tr}(AB)$ 严格正定（$\operatorname{Tr}(A^2)=\sum_{i,j}A_{ij}^2>0$ 对一切非零对称阵成立）。格拉姆二次型为特征和的平方范数，零空间恰为特征和映射的核，故任意有限射线族均有 $\operatorname{rank}_{\mathbb Q}(G^{\mathrm{proj}})\le10$。

这一上界 $10$ 可以被一组最简整射线精确打满。取四条坐标轴 $e_1,e_2,e_3,e_4$ 与六条两坐标对角射线 $e_i+e_j$（$1\le i<j\le4$）。为方便计算行列式，暂在实空间 $\operatorname{Sym}_4(\mathbb R)$ 中使用标准正交归一基 $\{E_{ii}\}_{i=1}^4\cup\{(E_{ij}+E_{ji})/\sqrt2\}_{i<j}$；含 $\sqrt2$ 的基不是有理空间的基，投影矩阵 $P(p)$ 本身仍有理。前四枚投影阵恰为 $E_{11},E_{22},E_{33},E_{44}$，而后六枚投影阵写为

$$
P(e_i + e_j) = \frac{1}{2}E_{ii} + \frac{1}{2}E_{jj} + \frac{1}{\sqrt{2}}\cdot\frac{E_{ij} + E_{ji}}{\sqrt{2}}.
$$

将这 $10$ 枚投影阵按列排成 $10 \times 10$ 坐标矩阵 $M = \bigl(\begin{smallmatrix} I_4 & A \\ 0 & 2^{-1/2} I_6 \end{smallmatrix}\bigr)$：它是分块上三角阵，其前 $k$ 列的主子式平方正是 $G^{\mathrm{proj}}_{10} = M^\top M$ 的顺序主子式，因此 $10$ 个顺序主子式依次精确为 $1, 1, 1, 1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{16}, \frac{1}{32}, \frac{1}{64}$，总行列式

$$
\det G^{\mathrm{proj}}_{10} = (\det M)^2 = \left(\frac{1}{8}\right)^2 = \frac{1}{64} > 0.
$$

这里的 $G^{\mathrm{proj}}_{10}$ 仍是有理矩阵。任意有理矩阵在 $\mathbb Q$ 与 $\mathbb R$ 上的秩相同，因为秩等于最大非零子式的阶数，而有理行列式嵌入实数后是否为零不变。因此上述实正交基计算确实给出有理秩十；也可直接在有理基 $E_{ii},E_{ij}+E_{ji}$ 中检查独立性。

一旦再追加第十一条体对角射线 $p_{11} = (1, 1, 1, 1)$，因 $P(p_{11}) = \frac{1}{2}\sum_{1 \le i < j \le 4} P(e_i + e_j) - \frac{1}{2}\sum_{i=1}^4 P(e_i)$ 严格落入前十枚投影阵的线性张成之内，十一阶射影格拉姆行列式必然归零：$\det G^{\mathrm{proj}}_{11} = 0$。这就确立了 `ProjTernion` 的射影核特征秩恰为 $10$。对应的冻结声明允许两侧用不同的函数：在非零整四元组上，$\kappa_{\mathrm{proj}}(p,q)$ 能写成 $m$ 项有理值函数乘积之和 $\sum_k f_k(p)g_k(q)$，当且仅当 $m\ge10$（[`projective_fidelity_rank_ten`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/KernelRank.projective_fidelity_rank_ten)，严格端公理为 `[]`，官方端记有 `propext`）。上面的迹公式给出两侧共用投影坐标的写法，它与格拉姆行列式的数值是手工推导。实载体上的对应结论也由 Lean 验证：在实单位四元数模 $\pm1$ 上取读数 $\langle x,y\rangle^2$，它能写成 $r$ 维欧氏特征内积，当且仅当 $r\ge10$（[`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)）。

### 4.3.2 本原毕达哥拉斯旋量 PythSpinor、球极凯莱提升与秩 5 锁死

射影核的秩为 $10$，因为 $\kappa_{\mathrm{proj}}$ 是内积的二次式，把 $p$ 与 $-p$ 读成同一条射线。若要保留对径旋量的符号，可以改用 $S^3(\mathbb{Q})$ 上的有号读数。它的特征秩为 $5$，而有理单位旋量只双覆叠那些有有理单位提升的旋转。要用整数算这一层，可以把分子与正分母存成毕达哥拉斯旋量。

::: {.definition #def-ch04-pyth-spinor-and-bridge title="本原毕达哥拉斯旋量 PythSpinor、球极凯莱提升与二次核桥"}
1. **载体 `PythSpinor`**：定义为满足毕达哥拉斯模方方程与五元互素条件的有号整五元组

   $$
   (w, x, y, z;\, r) \in \mathbb{Z}^4 \times \mathbb{Z}_{>0}, \qquad w^2 + x^2 + y^2 + z^2 = r^2, \qquad \gcd(\lvert w\rvert, \lvert x\rvert, \lvert y\rvert, \lvert z\rvert, r) = 1.
   $$

   它唯一代表有理单位三维球面上的有号点 $v = \frac{1}{r}(w, x, y, z) \in S^3(\mathbb{Q})$，严格区分 $(p;\, r)$ 与对径旋量 $(-p;\, r)$（半径 $r$ 恒正），并在四元数乘法、共轭求逆与三元流群 $[a, b, c] = a\bar{b}c$（积后同除五元正最大公约数）下封闭。
2. **有理球极—凯莱提升 $\Phi$**：对任意非零整四元组 $(a, b, c, d) \in \mathbb{Z}^4 \setminus \{\mathbf{0}\}$，记 $s := b^2 + c^2 + d^2$，定义

   $$
   \Phi(a, b, c, d) := \operatorname{reduce}\bigl(a^2 - s,\; 2ab,\; 2ac,\; 2ad;\; a^2 + s\bigr) \in \mathrm{PythSpinor},
   $$

   其中 $\operatorname{reduce}$ 除以五元正最大公约数。
3. **有号旋量核与通用二次核桥**：对 $u_1 = (p_1;\, r_1)$、$u_2 = (p_2;\, r_2) \in \mathrm{PythSpinor}$，定义

   $$
   \kappa_{\mathrm{spin}}(u_1, u_2) := \frac{r_1 r_2 + \langle p_1, p_2\rangle}{2 r_1 r_2} \in \mathbb{Q} \cap [0, 1].
   $$
:::

恒等式 $(a^2 - s)^2 + 4a^2(b^2 + c^2 + d^2) = (a^2 - s)^2 + 4a^2 s = (a^2 + s)^2$ 保证了 $\Phi(a, b, c, d)$ 的像点无一例外地落在 `PythSpinor` 中。反之，对任意不等于南极 $(-1, 0, 0, 0;\, 1)$ 的旋量 $(w, x, y, z;\, r)$（故 $r + w > 0$），取 $(a, b, c, d) = (r + w, x, y, z)$ 立得 $s = r^2 - w^2 = (r - w)(r + w)$，从而 $a^2 - s = 2w(r + w)$、$a^2 + s = 2r(r + w)$，约分后精确还原 $(w, x, y, z;\, r)$；而任意满足 $a = 0$ 的非零输入均映至南极 $(-1, 0, 0, 0;\, 1)$，因此 $\Phi$ 满射覆盖整座有理单位球面 $S^3(\mathbb{Q})$（[`cayley_lift_surjective`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/CayleyLiftFibers.cayley_lift_surjective)）。两个非零输入何时得到同一枚旋量也能说准：当且仅当它们在同一条有理射线上，或者两者的 $a$ 都为零（[`cayley_lift_fibers`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/CayleyLiftFibers.cayley_lift_fibers)）。两条声明按所代表的单位四元数比较旋量，不要求约分；严格端公理为 `[]`，官方端记有 `propext`。

令 $v_i = p_i / r_i \in S^3(\mathbb{Q})$，有号旋量核立即可写成五维有理空间 $\mathbb{Q}^5$ 中的线性内积：

$$
\kappa_{\mathrm{spin}}(u_1, u_2) = \frac{1}{2}\bigl\langle (1, v_1),\, (1, v_2)\bigr\rangle_{\mathbb{Q}^5}.
$$

把 $(1, v_i)$ 排成矩阵 $V$ 的第 $i$ 行，任何有限个旋量的格拉姆矩阵就写成 $\frac{1}{2}VV^{\top}$。$V$ 只有五列，所以这些格拉姆矩阵的秩普遍封顶于 **$5$**。这个数也不能再小：在全体有理单位旋量上，$\kappa_{\mathrm{spin}}$ 能写成 $m$ 项有理值函数乘积之和，当且仅当 $m\ge5$（[`signed_fidelity_rank_five`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/KernelRank.signed_fidelity_rank_five)，严格端公理为 `[]`，官方端记有 `propext`）。同一读数在全体实单位四元数上的五维特征表示见 [`quaternionModel_hasFeatureRank_five`](lean:D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.quaternionModel_hasFeatureRank_five)。

同一个分解还把每个加权能量变成平方和。取 $\mathbf 1, -\mathbf 1, \mathbf i$ 三枚旋量，权重依次为 $1, 1, -2$。逐对相加，对角项给出 $1 + 1 + 4 = 6$，$\pm\mathbf 1$ 之间读数为 $0$，它们与 $\mathbf i$ 的读数都是 $\frac{1}{2}$，两对合计 $-4$，能量为 $2$。改用平方和只需看五个总和：权重和、标量部、$\mathbf j$ 部与 $\mathbf k$ 部都是 $0$，$\mathbf i$ 部是 $-2$，于是 $\frac{1}{2}(-2)^2 = 2$。再把 $\mathbf i$ 的权重拆成 $\pm\mathbf i$ 各 $-1$，五个总和全部归零，能量也归零。非零权重能给出零能量，却给不出负能量。

::: {.theorem #thm-ch04-spinor-five-squares title="有号旋量核的五平方和、格拉姆能量非负与六个有理坐标" lean="D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.kappa_spin_five_squares D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.kappa_spin_gram_nonnegative D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.feature_dot_eq_kappa_spin"}
这里的 `PythSpinor` 由整四元数分子 $\mathbf{p}$ 与正整数半径 $r$ 构成，满足 $\lVert\mathbf{p}\rVert^2 = r^2$，不要求既约。对 $u = (\mathbf{p};\, r)$，记 $(w_u, x_u, y_u, z_u) := \mathbf{p}/r$。

1. **五平方和**（[`kappa_spin_five_squares`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.kappa_spin_five_squares)）：对一切 $u, t : \mathrm{PythSpinor}$，

   $$
   \kappa_{\mathrm{spin}}(u, t) = K(u, t) := \frac{1}{2}\bigl(1 + w_u w_t + x_u x_t + y_u y_t + z_u z_t\bigr);
   $$

   并且对任意旋量序列 $u_0, u_1, \dots$、任意有理权重 $c_0, c_1, \dots$ 与任意 $n \in \mathbb{N}$，下列各和都取遍 $0 \le i, j < n$：

   $$
   \sum_{i, j} c_i c_j K(u_i, u_j) = \frac{1}{2}\left[\Bigl(\sum_i c_i\Bigr)^2 + \Bigl(\sum_i c_i w_{u_i}\Bigr)^2 + \Bigl(\sum_i c_i x_{u_i}\Bigr)^2 + \Bigl(\sum_i c_i y_{u_i}\Bigr)^2 + \Bigl(\sum_i c_i z_{u_i}\Bigr)^2\right].
   $$

2. **能量非负**（[`kappa_spin_gram_nonnegative`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.kappa_spin_gram_nonnegative)）：对同样任意的 $u_i$、$c_i$ 与 $n$，

   $$
   \sum_{i, j} c_i c_j\, \kappa_{\mathrm{spin}}(u_i, u_j) \ge 0.
   $$

3. **六个有理坐标**（[`feature_dot_eq_kappa_spin`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.feature_dot_eq_kappa_spin)）：令

   $$
   F(u) := \Bigl(\tfrac{1}{2},\, \tfrac{1}{2},\, \tfrac{w_u + x_u}{2},\, \tfrac{w_u - x_u}{2},\, \tfrac{y_u + z_u}{2},\, \tfrac{y_u - z_u}{2}\Bigr) \in \mathbb{Q}^6,
   $$

   则对一切 $u, t : \mathrm{PythSpinor}$，普通点积 $F(u) \cdot F(t) = \kappa_{\mathrm{spin}}(u, t)$。
:::

::: {.proof}
代入 $\mathbf{p}/r$ 即得第 1 款的第一式；$K$ 是五个乘积之和的一半，每个乘积的加权双重和都是一个总和的平方，便得第二式，能量随之非负。第 3 款用 $\frac{1}{4} + \frac{1}{4} = \frac{1}{2}$ 与 $\frac{a + b}{2}\cdot\frac{c + d}{2} + \frac{a - b}{2}\cdot\frac{c - d}{2} = \frac{1}{2}(ac + bd)$。完整证明由 Lean 内核检查。
:::

第 3 款去掉了五维公式前面的系数 $\frac{1}{2}$，代价是多用一个坐标，而且这个代价省不掉（手工推导）。若有映射 $f:\mathrm{PythSpinor}\to\mathbb{Q}^5$ 对一切 $u, t$ 都给出 $\kappa_{\mathrm{spin}}(u, t) = f(u)\cdot f(t)$，任意五枚旋量的格拉姆行列式便是一个有理数的平方；[@ex-ch04-rank10-rank5-and-720-orbit] 中五枚旋量的行列式却是 $\frac{1}{32}$，不是有理平方数。坐标更少时补零即归入五维。所以，两枚旋量用同一个有理坐标映射、对一切 $u, t$ 都以普通点积给出读数时，六是最少的坐标数。以下三种放宽中，五个坐标都够：两边可用不同的映射时，取 $\frac{1}{2}(1, v)$ 与 $(1, v)$；允许实坐标时，两边都取 $\frac{1}{\sqrt2}(1, v)$；允许带权点积时，五维公式本身就是。特征秩仍是 $5$。以上三条声明的严格端只用 `OmegaInit` 与 `OmegaMath`，公理为 `[]`；官方端记有 `propext`，定理框的徽章显示的是官方端。

再看射影层。因为 $p_i \cdot p_i = r_i^2$，线性变换 $2\kappa_{\mathrm{spin}}(u_1, u_2) - 1 = \frac{\langle p_1, p_2\rangle}{r_1 r_2}$ 的平方无需任何开方即精确连结射影层与旋量层，形成**通用二次核桥**：

$$
\kappa_{\mathrm{proj}}(p_1, p_2) = \frac{\langle p_1, p_2\rangle^2}{r_1^2 r_2^2} = \bigl(2\kappa_{\mathrm{spin}}(u_1, u_2) - 1\bigr)^2.
$$

这一简洁方程揭示了双覆叠几何的核心对照：当两枚旋量互为对径 $u_2 = -u_1$ 时，有号旋量核精确跌零 $\kappa_{\mathrm{spin}} = 0$，但经二次桥投影到射影层后 $(2\cdot 0 - 1)^2 = 1$，射影层当场将它们混同为一。

上述球极凯莱提升的模方闭合与通用二次核桥并不依赖任何实分析工具：在零公理基础库 `OmegaMath` 中，将 `PythSpinor` 形式化为携带严格正半径与毕达哥拉斯模方等式证书的有号整五元组 $(\mathbf{p};\, r)$（无需在底层结构中强加最大公约数互素约分），下面两条零公理冻结定理直接在裸 CIC 内核中将其锁死：

::: {.theorem #thm-ch04-pythspinor-lift-and-quadratic-bridge title="球极凯莱提升的毕达哥拉斯模方闭合与通用二次核桥" lean="D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lift_normSq D5/S3/Quantum/AURICOmega/OmegaTernionHeap.quadratic_kernel"}
在零公理库 `OmegaMath`（仅依赖 `OmegaInit` 与 `OmegaMath`，零公理）中，记有号毕达哥拉斯旋量 $p = (\mathbf{p};\, r_p) : \mathrm{PythSpinor}$ 由整四元数分子 $\mathbf{p} = p.\mathrm{num} : \mathrm{Quaternion}$、严格正自然数半径 $r_p = p.\mathrm{radius} \in \mathbb{N}_{>0}$ 与模方等式证书 $\lVert\mathbf{p}\rVert^2 = r_p^2$ 构成。对任意整数 $a, b, c, d \in \mathbb{Z}$，令 $s := b^2 + c^2 + d^2$，定义球极凯莱提升的未约分整四元数分子与自然数半径

$$
\operatorname{liftNum}(a, b, c, d) \;:=\; \bigl(a^2 - s,\; 2ab,\; 2ac,\; 2ad\bigr), \qquad \operatorname{liftRadius}(a, b, c, d) \;:=\; \lvert a\rvert^2 + \lvert b\rvert^2 + \lvert c\rvert^2 + \lvert d\rvert^2 \;\in\; \mathbb{N}.
$$

对任意 $p = (\mathbf{p};\, r_p)$ 与 $q = (\mathbf{q};\, r_q) : \mathrm{PythSpinor}$，在 `Omega.IntRatio` 中定义有号旋量核 $\kappa_{\mathrm{spin}}(p, q) := \operatorname{IntRatio.value}\bigl(r_p r_q + \langle\mathbf{p}, \mathbf{q}\rangle,\, 2 r_p r_q\bigr)$ 与射影射线核 $\kappa_{\mathrm{proj}}(p, q) := \kappa(\mathbf{p}, \mathbf{q}) = \operatorname{IntRatio.value}\bigl(\langle\mathbf{p}, \mathbf{q}\rangle^2,\, \lVert\mathbf{p}\rVert^2\lVert\mathbf{q}\rVert^2\bigr)$。则以下两条定理无条件成立：

1. **球极凯莱提升的毕达哥拉斯模方闭合**（[`lift_normSq`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lift_normSq)）：对一切 $a, b, c, d \in \mathbb{Z}$，在自然数中精确成立

   $$
   \bigl\lVert\operatorname{liftNum}(a, b, c, d)\bigr\rVert^2 \;=\; \bigl(\operatorname{liftRadius}(a, b, c, d)\bigr)^2.
   $$

2. **通用二次核桥**（[`quadratic_kernel`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.quadratic_kernel)）：对一切 $p, q : \mathrm{PythSpinor}$，在有号分数等价关系 `Omega.IntRatio.Equivalent` 下成立

   $$
   \kappa_{\mathrm{proj}}(p, q) \;\equiv\; \bigl(2\,\kappa_{\mathrm{spin}}(p, q) - 1\bigr)^2.
   $$
:::

::: {.proof}
第 1 款先合并三项虚部平方得 $(2ab)^2 + (2ac)^2 + (2ad)^2 = 4a^2(b^2 + c^2 + d^2) = 4a^2 s$，再以纯整数多项式展开证得 $(a^2 - s)^2 + 4a^2 s = (a^2 + s)^2$；由于每个整数绝对值平方嵌回 $\mathbb{Z}$ 等于其自身平方，借助 `Int.ofNat` 单射性即得自然数等式 $\lVert\operatorname{liftNum}(a, b, c, d)\rVert^2 = (\operatorname{liftRadius}(a, b, c, d))^2$。第 2 款记 $r := r_p r_q > 0$ 与 $d := \langle\mathbf{p}, \mathbf{q}\rangle$：将 $\kappa_{\mathrm{spin}}(p, q) = (r + d)/(2r)$ 乘以 $2$ 再减去 $1 = 2r/(2r)$，在 `IntRatio.Equivalent` 下约去公因子 $2$ 得到 $2\kappa_{\mathrm{spin}}(p, q) - 1 \equiv d/r$；另一方面，代入毕达哥拉斯证书 $\lVert\mathbf{p}\rVert^2 = r_p^2$ 与 $\lVert\mathbf{q}\rVert^2 = r_q^2$ 知 $\lVert\mathbf{p}\rVert^2\lVert\mathbf{q}\rVert^2 = (r_p r_q)^2 = r^2$，故 $\kappa_{\mathrm{proj}}(p, q) = d^2/r^2 = (d/r)^2 \equiv (2\kappa_{\mathrm{spin}}(p, q) - 1)^2$。本声明仅依赖 `OmegaInit` 与 `OmegaMath`，传递公理闭包为空集。完整证明由 Lean 内核检查。
:::

特别地，只要输入四元组 $(a, b, c, d)$ 非零，其自然数半径 $\operatorname{liftRadius}(a, b, c, d)$ 便严格大于 $0$，配合 [@thm-ch04-pythspinor-lift-and-quadratic-bridge] 第 1 款立刻保证球极凯莱提升 $\Phi(a, b, c, d)$ 精准落于有理三维单位球面 $S^3(\mathbb{Q})$ 之上；第 2 款则在不触碰任何实数公理的前提下，将秩 $5$ 有号旋量核与秩 $10$ 射影射线核永久桥接。

球极凯莱提升还能接住 4.2 节的闭合词。那里的 $W$ 有整数坐标，长度却常常不是整数，$\lVert W\rVert^2=10648000$ 就不是完全平方，单位化会引进根号。把同一圈走两遍便可避开：对 [@thm-ch04-closed-word-congruence] 中任意非零的 $W$，以它的四个坐标作提升，不约分时分子恰为 $W^2$，半径恰为 $\lVert W\rVert^2$，并且存在整系数四元数 $\rho'$ 使 $W^2=\lVert W\rVert^2+g^2\rho'$（[`repeated_closed_normal_word`](lean:D5/S3/Quantum/AURICOmega/RepeatedClosedNormalWord.repeated_closed_normal_word)，严格端公理为 `[]`，官方端记有 `propext`）。例中的 $W=40\,(65,45,18,-9)$ 约分后给出本原旋量 $(359,1170,468,-234;\,1331)$，其中 $359-1331=-972$ 与三个虚部都被 $g^2=9$ 整除。

::: {.example #ex-ch04-rank10-rank5-and-720-orbit title="秩 5 旋量格拉姆见证（det = 1/32）与 $g_{120}$ 的六拍 720° 双覆叠轨道"}
我们以全整数分数核验 `PythSpinor` 的特征秩 $5$ 锁死与 $720^\circ$ 双覆叠周期：

1. **五枚提升旋量打满秩 $5$（$\det G^{\mathrm{spin}}_5 = \frac{1}{32}$）**：用 $\Phi$ 依次提升 $(1,0,0,0)$、$(1,1,0,0)$、$(1,0,1,0)$、$(1,0,0,1)$ 与 $(3,1,1,1)$，得到前四枚坐标单位旋量 $u_1 = (1,0,0,0;\,1)$、$u_2 = (0,1,0,0;\,1)$、$u_3 = (0,0,1,0;\,1)$、$u_4 = (0,0,0,1;\,1)$ 以及体对角旋量 $u_5 = \operatorname{reduce}(6,6,6,6;\,12) = (1,1,1,1;\,2)$。令 $V \in \mathbb{Q}^{5\times 5}$ 以 $(1, v_i)$ 为第 $i$ 行：

   $$
   V = \begin{pmatrix} 1 & 1 & 0 & 0 & 0 \\ 1 & 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 & 1 \\ 1 & \frac{1}{2} & \frac{1}{2} & \frac{1}{2} & \frac{1}{2} \end{pmatrix}.
   $$

   从末行减去前四行之和的一半，末行化为 $(-1, 0, 0, 0, 0)$，按末行展开即得 $\det V = -1$。于是旋量格拉姆矩阵 $G^{\mathrm{spin}}_5 = \frac{1}{2} V V^\top$ 的行列式为

   $$
   \det G^{\mathrm{spin}}_5 = \frac{(\det V)^2}{2^5} = \frac{1}{32} > 0,
   $$

   其五个顺序主子式依次为 $1,\; \frac{3}{4},\; \frac{1}{2},\; \frac{5}{16},\; \frac{1}{32}$。若追加第六枚提升旋量 $u_6 = \Phi(1, 1, 1, 1) = (-1, 1, 1, 1;\, 2)$，直接核验 $(1, v_6) = \frac{1}{2}\bigl(-(1, v_1) + (1, v_2) + (1, v_3) + (1, v_4)\bigr)$，线性相关迫使 $\det G^{\mathrm{spin}}_6 = 0$。
2. **体对角旋子 `g120_spin = (1, 1, 1, 1; 2)` 的六拍 $720^\circ$ 轨迹**：取单位元 $e = (1, 0, 0, 0;\, 1)$ 与体对角整旋子 $g = (1, 1, 1, 1;\, 2)$，逐拍作本原四元数乘法并按 $\kappa_{\mathrm{spin}}(e, g^n) = \frac{r_n + w_n}{2 r_n}$ 与二次桥 $\kappa_{\mathrm{proj}} = (2\kappa_{\mathrm{spin}} - 1)^2$ 对账如下：

| 节拍 $n$ | 空间转角 | `PythSpinor` 幂次 $g^n$ | 有号旋量核 $\kappa_{\mathrm{spin}}(e, g^n)$ | 射影射线核 $\kappa_{\mathrm{proj}}(e, g^n)$ |
| :---: | :---: | :---: | :---: | :---: |
| $1$ | $120^\circ$ | $(1, 1, 1, 1;\, 2)$ | $\frac{3}{4}$ | $\frac{1}{4}$ |
| $2$ | $240^\circ$ | $(-1, 1, 1, 1;\, 2)$ | $\frac{1}{4}$ | $\frac{1}{4}$ |
| $3$ | $360^\circ$ | $(-1, 0, 0, 0;\, 1)$ | $0$ | $1$ |
| $4$ | $480^\circ$ | $(-1, -1, -1, -1;\, 2)$ | $\frac{1}{4}$ | $\frac{1}{4}$ |
| $5$ | $600^\circ$ | $(1, -1, -1, -1;\, 2)$ | $\frac{3}{4}$ | $\frac{1}{4}$ |
| $6$ | $720^\circ$ | $(1, 0, 0, 0;\, 1)$ | $1$ | $1$ |

在第 $3$ 拍（空间旋转满 $360^\circ$）处，射影层已读出 $\kappa_{\mathrm{proj}} = 1$ 而误以为回到起点，而 `PythSpinor` 精确落在对径负元 $(-1, 0, 0, 0;\, 1)$ 并读出 $\kappa_{\mathrm{spin}} = 0$；直至第 $6$ 拍（空间转满 $720^\circ$），旋量核按序列 $\frac{3}{4}, \frac{1}{4}, 0, \frac{1}{4}, \frac{3}{4}, 1$ 走完完整双覆叠闭环，精准归位 $+1$。
:::

不仅如此，上表第 2 款中体对角旋子 `g120_spin = (1, 1, 1, 1; 2)` 的全部六拍有号齐次轨道，连同第 $3$ 拍的精确对径归零 $\kappa_{\mathrm{spin}}(e, g^3) \equiv 0$ 与第 $6$ 拍的完整闭合 $\kappa_{\mathrm{spin}}(e, g^6) \equiv 1$，已作为零公理见证定理 `PythSpinor.SixBeatOrbit` 直接冻结在 `OmegaInit` 与 `OmegaMath` 内核之中：

::: {.theorem #thm-ch04-g120-spin-six-beat-orbit title="体对角旋子六拍双覆叠轨道与对径归零见证" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit"}
在零公理库 `OmegaMath`（仅依赖 `OmegaInit` 与 `OmegaMath`，零公理）中，记 `PythSpinor` 上的有号齐次等价关系为 $p \sim_{\mathrm{spin}} q$（`PythSpinor.Equivalent`，即 $r_q\,\mathbf{p} = r_p\,\mathbf{q}$，因半径 $r_p, r_q > 0$ 而严格区分 $+p$ 与 $-p$）。取单位旋量 $e := (1, 0, 0, 0;\, 1)$、对径旋量 $-e := (-1, 0, 0, 0;\, 1)$ 与体对角旋子 $g := (1, 1, 1, 1;\, 2)$（`g120_spin`），按 $g^0 := e$、$g^{n+1} := g^n \cdot g$ 递归定义乘幂 `g120_spin.pow n`。则六拍双覆叠轨道谓词 `PythSpinor.SixBeatOrbit` 全部八项合取同时成立：

1. 六拍有号齐次旋量轨道精确落于

   $$
   \begin{aligned}
   g^1 &\sim_{\mathrm{spin}} (1, 1, 1, 1;\, 2), & g^2 &\sim_{\mathrm{spin}} (-1, 1, 1, 1;\, 2), & g^3 &\sim_{\mathrm{spin}} (-1, 0, 0, 0;\, 1), \\
   g^4 &\sim_{\mathrm{spin}} (-1, -1, -1, -1;\, 2), & g^5 &\sim_{\mathrm{spin}} (1, -1, -1, -1;\, 2), & g^6 &\sim_{\mathrm{spin}} (1, 0, 0, 0;\, 1);
   \end{aligned}
   $$

2. 第 $3$ 拍（$360^\circ$ 对径）与第 $6$ 拍（$720^\circ$ 闭合）的有号旋量核在 `Omega.IntRatio.Equivalent` 下满足

   $$
   \kappa_{\mathrm{spin}}(e, g^3) \;\equiv\; 0, \qquad \kappa_{\mathrm{spin}}(e, g^6) \;\equiv\; 1.
   $$
:::

::: {.proof}
按未约分的 `PythSpinor.mul` 依次乘出六拍代表元：第 $1$ 至第 $6$ 拍分别为 $(1, 1, 1, 1;\, 2)$、$(-2, 2, 2, 2;\, 4)$、$(-8, 0, 0, 0;\, 8)$、$(-8, -8, -8, -8;\, 16)$、$(16, -16, -16, -16;\, 32)$ 与 $(64, 0, 0, 0;\, 64)$。交叉乘以各自正半径后，六项 `PythSpinor.Equivalent` 等式均在定义上直接化归为 `Eq.refl`。再代入有号旋量核定义式 $\kappa_{\mathrm{spin}}(e, p) = \operatorname{IntRatio.value}(r_p + w_p,\, 2 r_p)$：第 $3$ 拍给出 $\frac{8 + (-8)}{16} = \frac{0}{16} \equiv 0$，第 $6$ 拍给出 $\frac{64 + 64}{128} = \frac{128}{128} \equiv 1$，均因分母严格为正而在 `Omega.IntRatio.Equivalent` 中零公理证毕。本声明仅依赖 `OmegaInit` 与 `OmegaMath`，传递公理闭包为空集。完整证明由 Lean 内核检查。
:::

下图将 `PythSpinor` 的特征秩 $5$ 线性嵌入与特征秩 $10$ 的射影射线核并置对照，并把体对角旋子 `g120_spin = (1, 1, 1, 1; 2)` 的六拍 $720^\circ$ 双覆叠闭环完整绘出。

::: {.figure src="ch04-pythspinor-720-orbit"}
**有号毕达哥拉斯旋量 `PythSpinor`（秩 $5$）对比射影射线商（秩 $10$）与六拍 $720^\circ$ 双覆叠轨道。** 图中展示 `g120_spin = (1, 1, 1, 1; 2)` 沿六拍依次走过 $\kappa_{\mathrm{spin}} = \frac{3}{4}, \frac{1}{4}, 0, \frac{1}{4}, \frac{3}{4}, 1$ 并在第 $3$ 拍（$360^\circ$）抵达对径负元 $(-1, 0, 0, 0;\, 1)$，而二次核桥 $\kappa_{\mathrm{proj}} = (2\kappa_{\mathrm{spin}} - 1)^2$ 在第 $3$ 拍便提前折叠回 $1$；定理见 [@thm-ch04-pythspinor-lift-and-quadratic-bridge]，手算轨迹见 [@ex-ch04-rank10-rank5-and-720-orbit]。
:::

## 4.4 旋量射线核、霍普夫投影与双侧两点齐性

上面构造的代数结构与量子力学的复二维旋量、布洛赫球面霍普夫纤维以及整个三维球面的双侧对称群严丝合缝地咬合在一起，而且不必先把有理载体 `PythSpinor` 投入连续单位四元数群。以下冻结定理把三条核心纽带钉死在内核层面上。前两款是任意交换环上的多项式恒等式，不除以 $2$，也不要求模方为 $1$；第 3 款在有理单位旋量上陈述。四条声明的严格端公理都是 `[]`；官方端在前两款为 `[]`，在第 3 款记有 `propext`。

::: {.theorem #thm-ch04-ray-kernel-hopf-and-homogeneity title="旋量射线核的玻恩权重与霍普夫等同，及双侧平移两点齐性" lean="D5/S3/Quantum/Algebra/Comparison/RingRayKernel.ray_kernel_eq_spinor_pairing D5/S3/Quantum/Algebra/Comparison/RingRayKernel.spinor_projection_laws D5/S3/Quantum/Algebra/Comparison/RingRayKernel.two_ray_kernel_eq_hopf D5/S3/Quantum/AURICOmega/RationalSpinor/TwoSidedMotion.kappa_spin_eq_iff_motion"}
设 $\mathcal{A}$ 为任意交换环（载体取在最低宇宙层，即 Lean 中的 `Type`），$\mathbb{H}(\mathcal{A})$ 为坐标取自 $\mathcal{A}$ 的四元数，$\langle -, -\rangle$ 为坐标点积，$\lVert x\rVert^2 = \langle x, x\rangle$。定义霍普夫像 $h(x) := x\,\mathbf{i}\,\bar{x}$、两项射线核

$$
R(x, y) := \langle x, y\rangle^2 + \langle x, y\,\mathbf{i}\rangle^2,
$$

以及旋量 $s(q_0 + q_1\mathbf{i} + q_2\mathbf{j} + q_3\mathbf{k}) := (q_0 + q_1\hat{\mathbf{i}},\; -q_2 + q_3\hat{\mathbf{i}})$，其两个分量是实部与虚部取自 $\mathcal{A}$ 的复数（$\hat{\mathbf{i}}^2 = -1$）。记 $P_v := v v^*$，不除以模方。

1. **旋量配对与投影**（[`ray_kernel_eq_spinor_pairing`](lean:D5/S3/Quantum/Algebra/Comparison/RingRayKernel.ray_kernel_eq_spinor_pairing)、[`spinor_projection_laws`](lean:D5/S3/Quantum/Algebra/Comparison/RingRayKernel.spinor_projection_laws)）：对一切 $x, y \in \mathbb{H}(\mathcal{A})$ 有 $s(x\,\mathbf{i}) = \hat{\mathbf{i}}\,s(x)$；矩阵 $P_{s(x)}$ 是厄米的，$\operatorname{Tr} P_{s(x)} = \lVert x\rVert^2$，$P_{s(x)}^2 = \lVert x\rVert^2 P_{s(x)}$；并且

   $$
   R(x, y) = \lvert\langle s(x), s(y)\rangle\rvert^2 = \operatorname{Tr}(P_{s(x)} P_{s(y)}).
   $$

2. **霍普夫内积等同**（[`two_ray_kernel_eq_hopf`](lean:D5/S3/Quantum/Algebra/Comparison/RingRayKernel.two_ray_kernel_eq_hopf)）：对一切 $x, y \in \mathbb{H}(\mathcal{A})$，$h(x)$ 是纯虚四元数，$\lVert h(x)\rVert^2 = \lVert x\rVert^4$，并且

   $$
   2R(x, y) = \lVert x\rVert^2\lVert y\rVert^2 + \langle h(x), h(y)\rangle.
   $$

3. **有理单位旋量的双侧两点齐性**（[`kappa_spin_eq_iff_motion`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/TwoSidedMotion.kappa_spin_eq_iff_motion)）：对任意有理单位四元数 $x, y, x', y'$（以 `PythSpinor` 表示），$\kappa_{\mathrm{spin}}(x, y) = \kappa_{\mathrm{spin}}(x', y')$，当且仅当存在整四元数 $p, q$ 与非零整数 $c$，满足 $\lVert p\rVert^2\lVert q\rVert^2 = c^2$，且双侧运动 $z \mapsto \frac{1}{c}\,p z q$ 同时把 $x$ 映至 $x'$、把 $y$ 映至 $y'$：

   $$
   \frac{1}{c}\,p x q = x', \qquad \frac{1}{c}\,p y q = y'.
   $$
:::

::: {.proof}
第 1、2 款都是坐标的多项式恒等式，逐分量展开即得，只用到交换环的定律。第 3 款记 $u := y\bar{x}$ 与 $u' := y'\bar{x}'$。两个读数相等给出 $\operatorname{Re}(u) = \langle x, y\rangle = \langle x', y'\rangle = \operatorname{Re}(u')$，而 $u, u'$ 的模方都是 $1$，故虚部等长，于是有非零整四元数 $p$ 使 $p u = u' p$。取 $q$ 为 $\bar{x}\,\bar{p}\,x'$ 清去分母后的整四元数，便有 $p x q$ 与 $x'$、$p y q$ 与 $y'$ 成同一整数比例 $c$。反向由 $\langle p x q, p y q\rangle = \lVert p\rVert^2\lVert q\rVert^2\langle x, y\rangle$ 得到。完整证明由 Lean 内核检查。
:::

第 2 款取 $\lVert x\rVert = \lVert y\rVert = 1$ 并除以 $2$，便得到球面上的写法 $R(x, y) = \frac{1 + \langle h(x), h(y)\rangle}{2}$。以 $\kappa(x, y) := \frac{1 + \langle x, y\rangle}{2}$ 记实单位四元数群 $\mathrm{Sp}(1) = \{q \in \mathbb{H} : \lVert q\rVert = 1\}$ 上的旋量读数，此时 $R(x, y) = (2\kappa(x, y) - 1)^2 + (2\kappa(x, y\,\mathbf{i}) - 1)^2$。在这一实载体上另有冻结定理：秩一投影 $P_{s(x)}$ 的布洛赫向量等于 $\bigl(h(x)_{\mathbf{k}},\, h(x)_{\mathbf{j}},\, h(x)_{\mathbf{i}}\bigr)$，射线核等于玻恩配对权重 $\operatorname{Tr}(P_{s(y)} P_{s(x)})$（[`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor)、[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)）；$\kappa(x, y) = \kappa(x', y')$ 时，存在单位四元数 $p, q \in \mathrm{Sp}(1)$ 使 $p x q = x'$ 且 $p y q = y'$（[`exists_mul_mul_eq_of_kappa_eq`](lean:D5/S3/Quantum/AURICOmega/QuaternionTwoPointHomogeneity.exists_mul_mul_eq_of_kappa_eq)），反过来双侧平移 $z \mapsto pzq$ 总保持 $\kappa$（[`kappa_mul_mul`](lean:D5/S3/Quantum/AURICOmega/QuaternionTwoPointHomogeneity.kappa_mul_mul)）。因此无论在有理单位旋量上还是在实单位四元数上，读数的值都完全分类了点对在双侧运动下的轨道。这四条实载体上的声明建立在 Mathlib 上：前两条的冻结行记有 `propext`、`Classical.choice` 和 `Quot.sound`，后两条的冻结行没有公理测量，以这三条标准公理为许可上界。

有理情形的整因子 $p, q$ 不能总换成有理单位四元数，相乘的模方是完全平方，单个模方却未必（手工推导）。取 $x = x' = \mathbf 1$、$y = \frac{1}{5}(3 + 4\mathbf{i})$、$y' = \frac{3}{5} + \frac{4}{15}(\mathbf{i} + 2\mathbf{j} + 2\mathbf{k})$，两个读数都是 $\frac{4}{5}$。$p = 2 - \mathbf{j} + \mathbf{k}$、$q = \bar{p}$、$c = 6$ 就把 $(x, y)$ 送到 $(x', y')$。假若另有有理单位的 $p, q$ 满足 $pxq = x'$、$pyq = y'$，前一式给出 $q = \bar{p}$，后一式要求 $p$ 把 $\mathbf{i}$ 转到 $\frac{1}{3}(\mathbf{i} + 2\mathbf{j} + 2\mathbf{k})$，这样的有理四元数都形如 $(2 - \mathbf{j} + \mathbf{k})(\lambda + \mu\mathbf{i})$，模方为 $6(\lambda^2 + \mu^2)$。它等于 $1$ 便迫使 $6 = (6\lambda)^2 + (6\mu)^2$，而 $6$ 不是两个有理数的平方和。在实单位四元数里，$p = (2 - \mathbf{j} + \mathbf{k})/\sqrt{6}$ 就可以。

在有理单位旋量上，双侧作用可以直接在 [@thm-ch04-spinor-five-squares] 的六个坐标上执行。对任意 $h \in \mathbb{Q}^6$，前两个坐标不动；后四个坐标两两取和、差，还原成有理四元数 $q$，换成 $a q \bar b$，再两两取和、差的一半写回。记这个操作为 $A_{a, b}$，则对一切 $a, b, u : \mathrm{PythSpinor}$ 与一切 $h, h' \in \mathbb{Q}^6$ 有（[`bilateral_action_preserves_dot`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.bilateral_action_preserves_dot)）

$$
A_{a, b}F(u) = F(a u \bar b), \qquad A_{a, b}h \cdot A_{a, b}h' = h \cdot h' .
$$

例如 $a = \mathbf i$、$b = \mathbf j$ 把 $u = \mathbf 1$ 送到 $-\mathbf k$，坐标从 $\bigl(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}, 0, 0\bigr)$ 变为 $\bigl(\frac{1}{2}, \frac{1}{2}, 0, 0, -\frac{1}{2}, \frac{1}{2}\bigr)$，两者的自点积都是 $1$。第二式对全部六维有理向量成立，不限于旋量的坐标。两式与 [@thm-ch04-spinor-five-squares] 第 3 款合用，便得 $\kappa_{\mathrm{spin}}(a u \bar b, a t \bar b) = \kappa_{\mathrm{spin}}(u, t)$；这条不变性也有自己的声明 [`kappa_spin_two_sided_invariant`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/TwoSidedMotion.kappa_spin_two_sided_invariant)，右侧因子可取任意有理单位旋量。两条声明的严格端公理为 `[]`，官方端记有 `propext`；它们只谈有理旋量，与实载体上的 `kappa_mul_mul` 并列。

读者可以在下方交互实验卡中亲手拨动球极—凯莱提升 $\Phi(a, b, c, d)$ 的整数输入并逐拍推进 `g120_spin = (1, 1, 1, 1; 2)` 的六拍 $720^\circ$ 双覆叠轨道（[@thm-ch04-g120-spin-six-beat-orbit]）：实时核验每枚提升旋量均严丝合缝地满足毕达哥拉斯模方方程 $w^2 + x^2 + y^2 + z^2 = r^2$，并在第 $3$ 拍（空间旋转满 $360^\circ$）直观看到有号旋量核跌至 $\kappa_{\mathrm{spin}} = 0$ 而二次核桥 $\kappa_{\mathrm{proj}} = (2\kappa_{\mathrm{spin}} - 1)^2$ 已折回 $1$，直至第 $6$ 拍（$720^\circ$）才真正闭环回归 $+1$。

::: {.viz src="ternion-cayley-lab" preset="pythspinor-720-double-cover" height="520"}
**有理球极—凯莱提升 $\Phi(a, b, c, d)$ 与 `g120_spin = (1, 1, 1, 1; 2)` 的六拍 $720^\circ$ 双覆叠实验。** 实时调节整数输入 $(a, b, c, d)$ 观察提升像落于有理三维球面 $S^3(\mathbb{Q})$，并逐拍推进 `g120_spin` 追踪有号旋量核序列 $\kappa_{\mathrm{spin}} = \frac{3}{4}, \frac{1}{4}, 0, \frac{1}{4}, \frac{3}{4}, 1$ 与射影二次桥 $\kappa_{\mathrm{proj}} = (2\kappa_{\mathrm{spin}} - 1)^2$ 的分合；证明见 [@thm-ch04-pythspinor-lift-and-quadratic-bridge]，轨道算表见 [@ex-ch04-rank10-rank5-and-720-orbit]。
:::

两点齐性只断言有双侧运动搬运点对，没有给出因子的公式。若只要把一个整系数四元数 $n$ 转向另一个整系数四元数 $p$，旋子可以直接写出来：分子全是整数，最后只除以一个整数 $D$。只要 $D\ne0$，两者等长时，它恰好把 $n$ 送到 $p$；不等长时，$n$ 的像与 $p$ 之间差一个沿 $n+p$ 方向的精确余项。几何上只需两面镜子：先对垂直于 $n$ 的超平面反射，再对垂直于 $n+p$ 的超平面反射。两次反射合成一次转动，转动平面由 $n$ 与 $n+p$ 张成，转角是两者夹角的两倍；两者共线时就是恒等映射。当 $n$ 与 $p$ 等长时，$n+p$ 平分它们的夹角，转动便恰好把 $n$ 送到 $p$。设 $n\ne0$、$n+p\ne0$，把两次反射写成四元数乘法，得到 $q\mapsto(n+p)\,\bar n\,q\,\bar n\,(n+p)/D$，其中 $D=\lVert n\rVert^2\lVert n+p\rVert^2$（手工推导）。左右两个因子就是下面的 $L$ 与 $\Lambda$。

::: {.theorem #thm-ch04-integer-normal-rotor title="整系数双侧旋子：等距、端点误差与切方向" lean="D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_factor_norms D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_dot D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_normal_defect D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_tangent_dot"}
对任意整系数四元数 $n,p$，记

$$
\begin{aligned}
L&:=\lVert n\rVert^2+p\bar n,\qquad \Lambda:=\lVert n\rVert^2+\bar np,\\
D&:=\lVert n\rVert^2\bigl(\lVert n\rVert^2+2\langle n,p\rangle+\lVert p\rVert^2\bigr),\qquad N(q):=L\,q\,\Lambda .
\end{aligned}
$$

则对一切整系数四元数 $q,r$：

1. **因子模方**（[`rotor_factor_norms`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_factor_norms)）：$\lVert L\rVert^2=\lVert \Lambda\rVert^2=D$。
2. **内积按 $D^2$ 放大**（[`rotor_dot`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_dot)）：$\langle N(q),N(r)\rangle=D^2\langle q,r\rangle$。
3. **端点的精确误差**（[`rotor_normal_defect`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_normal_defect)）：

   $$
   N(n)=D\,p+\lVert n\rVert^2\bigl(\lVert n\rVert^2-\lVert p\rVert^2\bigr)(n+p).
   $$

4. **切方向**（[`rotor_tangent_dot`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_tangent_dot)）：若 $\lVert n\rVert^2=\lVert p\rVert^2$ 且 $D\ne0$，则 $\langle p,N(q)\rangle=D\langle n,q\rangle$。
:::

::: {.proof}
$L=(n+p)\bar n$、$\Lambda=\bar n(n+p)$，模方的乘法性给出前两款。记 $m=n+p$，则 $N(n)=\lVert n\rVert^2\,m\bar nm$；代入 $m\bar nm=2\langle m,n\rangle m-\lVert m\rVert^2n$ 与 $2\langle m,n\rangle=\lVert m\rVert^2+\lVert n\rVert^2-\lVert p\rVert^2$，即得第 3 款。等长时 $N(n)=Dp$，在第 2 款中取一个向量为 $n$，再约去 $D$，便得第 4 款。完整证明由 Lean 内核检查。
:::

等长时第 3 款的误差项消失，$N(n)=D\,p$（[`rotor_normal`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_normal)）。$D=0$ 恰在 $n=0$ 或 $p=-n$ 时发生。后一种情形里，把 $n$ 转到对径点的平面有无穷多个，公式无从选择。$D\ne0$ 时，$q\mapsto N(q)/D$ 是有理系数的等距；若还等长，它就把 $n$ 处的切方向送成 $p$ 处的切方向（手工推导）。

::: {.example #ex-ch04-integer-normal-rotor title="把 (2,1,0,0) 转到 (0,1,2,0)，再看不等长的情形"}
1. **等长**：取 $n=(2,1,0,0)$、$p=(0,1,2,0)$，模方都是 $5$，$\langle n,p\rangle=1$，故 $D=5(5+2+5)=60$。直接相乘得 $L=(6,2,4,2)$、$\Lambda=(6,2,4,-2)$，两者模方都是 $36+4+16+4=60$，而 $N(n)=(0,60,120,0)=60\,p$。单独把 $L$ 或 $\Lambda$ 单位化要除以无理数 $\sqrt{60}$，两侧合起来只除以 $60$。
2. **切方向**：$q=(1,-2,0,0)$ 与 $n$ 正交，$N(q)=(100,-80,40,0)$，与 $p$ 的内积是 $-80+80=0$；模方 $18000=60^2\cdot5$，长度按同一比例放大。垂直于 $n,p$ 的 $\mathbf k$ 不动：$N(\mathbf k)=60\,\mathbf k$。
3. **不等长**：取 $n=(1,0,0,0)$、$p=(1,1,1,0)$，模方为 $1$ 与 $3$，$D=6$。算得 $N(n)=(2,4,4,0)=6p+1\cdot(1-3)(2,1,1,0)$。除以 $6$ 得 $\bigl(\frac13,\frac23,\frac23,0\bigr)$，仍是单位长，方向却不是 $p$。$p$ 方向的单位向量含 $\sqrt3$，有理等距到不了那里。
:::

这里的 $\Lambda$ 与 4.2 节的单步因子互为共轭：从 $n$ 走到 $p$ 时，$\bar \Lambda=\lVert n\rVert^2+\bar pn$。那里的闭合词，就是把这样的旋子因子沿环路逐个乘起来。这五条声明的公理记录与 4.2 节那两条相同：严格端为 `[]`，官方端记有 `propext`。它们搬运的是单个整系数向量，与上面搬运点对的齐性定理并列，各自单独成立。

::: {.remark #rem-ch04-double-cover-summary title="三层核函数对照与向第五章的过渡"}
有号核 $\kappa_{\mathrm{spin}}=(1+\langle v_1,v_2\rangle)/2$ 区分 $+v$ 与 $-v$，在有理单位旋量上特征秩为 $5$。平方核通过 $\kappa_{\mathrm{proj}}=(2\kappa_{\mathrm{spin}}-1)^2$ 识别两枚旋量的射线，并延伸到全部有理射影旋转，特征秩为 $10$。本节的霍普夫恒等式对任意交换环上的四元数成立；取实单位四元数时，对相位圆的两项平方求和便得到 $S^2$ 上的霍普夫—玻恩射线核。双侧两点齐性在有理单位旋量上用整因子表述，在实单位四元数上可用单位因子。第五章继续使用有理坐标，分别构造普通凯莱图和有理单位旋量的双卡乘法。见[第五章](ch05-rational-cayley-rotations.md)。
:::

最后，下面这部短片沿本章的路线重走一遍：从没有原点的三元迁移出发，经过利雅三元曲率与秩 $10$、秩 $5$ 的分离，走到 $720^\circ$ 双覆叠与霍普夫投影。

::: {.film src="addition-without-an-origin"}
**平直加法离不开原点，三元括号 $[a, b, c] = a\bar{b}c$ 却不需要：它的反射之路走出六拍 $720^\circ$ 轨道（2 分 45 秒）。** 平面格点上，从跳动的琥珀色原点 $O$ 量出的品红点 $a + b$ 随之移动，青色点 $a - b + c = (1, 4)$ 纹丝不动；$\lvert i + j\rvert^2 = 2$ 刺破单位圆，$[1 + i, 1 + j, k] = (1, -1, -1, 1)$ 的模方为 $4 = 2 \cdot 2 \cdot 1$，$[i, 1, j] = k$ 而 $[j, 1, i] = -k$（屏幕计算）；绿色标签对应 [@thm-ch04-anchored-heap-and-reflection] 的定基群分解。取 $\mathbf{u} = (1, 1, 0)$、$\mathbf{v} = (1, 0, 2)$、$\mathbf{w} = (0, 1, 1)$，品红的 $\frac{1}{2}[\mathbf{u}, \mathbf{v}]$ 垂直于两者，琥珀色的 $\{\mathbf{u}, \mathbf{v}, \mathbf{w}\} = (-1, -2, 2)$，轮换和为零，$\langle\{\mathbf{u}, \mathbf{v}, \mathbf{u}\}, \mathbf{v}\rangle = 9$ 等于面积平方（[@ex-ch04-lie-triple-sectional-curvature]）；绿色标签对应 [@thm-ch04-lie-triple-axioms] 的比安基恒等式与 [@thm-ch04-lie-triple-sectional-curvature] 的 $K \equiv 1$。青色方阵给出 $\det G^{\mathrm{proj}}_{10} = \frac{1}{64}$，品红方阵给出 $\det G^{\mathrm{spin}}_5 = \frac{1}{32}$，琥珀色的第十一条射线与第六枚旋量使行列式归零（屏幕计算）；绿色标签对应 [@thm-ch04-pythspinor-lift-and-quadratic-bridge] 的二次核桥。大圆上的反射之路 $x_{n+2} = [x_{n+1}, x_n, x_{n+1}]$ 从 $e$ 经 $g = (1, 1, 1, 1;\, 2)$ 走出 $g^0$ 至 $g^6$，品红的 $x_3 = (-1, 0, 0, 0;\, 1)$ 是对径点；立方体每拍绕体对角线转 $120^\circ$，品红柱 $\kappa_{\mathrm{spin}} = \frac{3}{4}, \frac{1}{4}, 0, \frac{1}{4}, \frac{3}{4}, 1$ 与青色柱 $\kappa_{\mathrm{proj}} = \frac{1}{4}, \frac{1}{4}, 1, \frac{1}{4}, \frac{1}{4}, 1$ 并排（[@ex-ch04-rank10-rank5-and-720-orbit]）；绿色标签对应 [@thm-ch04-anchored-heap-and-reflection] 的反射幂次律与 [@thm-ch04-g120-spin-six-beat-orbit]。最后在实单位四元数上，$e$ 与 $g$ 的射线核按两种算法都是 $\frac{1}{2}$，霍普夫像 $i$ 与琥珀色的 $j$ 互相垂直，$p = i$、$q = -i$ 把 $(e, g)$ 搬到 $(e, \frac{1}{2}(1, 1, -1, -1))$（屏幕计算）；绿色标签对应 [@thm-ch04-ray-kernel-hopf-and-homogeneity]，“没有哪个点是特殊的”是对齐性的诠释（紫色）。对应 [@thm-ch04-anchored-heap-and-reflection] 与 [@thm-ch04-ray-kernel-hopf-and-homogeneity] 的绿色标签，片中显示的 `anchored_group_laws`、`reflection_iff_powers` 与 `two_ray_kernel_eq_hopf` 就是两框所引的声明；实单位四元数上的两点齐性显示建立在 Mathlib 上的 `exists_mul_mul_eq_of_kappa_eq`。
:::
