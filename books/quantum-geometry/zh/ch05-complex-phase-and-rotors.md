# 第五章 告别神秘的 $i$：复相位就是平面旋转生成元 {#ch05-complex-phase-and-rotors}

正如本书作者所言：

> *“量子态是方向,量子门是让量子态转向的,那么可以理解为一种有面积的几何结构”*
>
> *“其实点 C并不是一个已知量,而是一个相融点的投影,因为实际上一条确定的量子态只能确定一条线,一组量子态才能对应一个面积.”*

在第一部（[第一章](ch01-measurement.md)至[第四章](ch04-decoherence.md)）中，我们完成了量子几何的第一次破妄：砍掉孤立单子与外部第 3 点 $C$ 的脚手架，把单量子比特还原为三维单位球面 $S^2$ 上的一根实方向线 $\vv{a}$，并用两子内积投影 $\vv{a} \cdot \vv{b} = \cos\theta$ 解释了玻恩定则、幂等存在线 $P^2 = P$ 与退相干截短弦。

然而，只要我们的目光还停留在静态的一维线段上，量子力学里最令初学者困惑的第二座大山就依然横亘在眼前：**既然一切测量结果和概率都是实实在在的实数，为什么量子力学的状态演化与量子门非得引进虚数单位 $i = \sqrt{-1}$ 不可？** 在传统教科书里，$i$ 往往被渲染成某种不可捉摸的“纯复代数幽灵”，仿佛微观粒子天生生活在一座人类视觉无法企及的“虚数空间”里。

进入第二部《展翼·从线到面》，本章将彻底撕下虚数单位 $i$ 的神秘面纱。我们将论证：**单根量子态只能确定一条一维方向线；而量子门之所以能让量子态转向，是因为一对不共线的量子态（或一对平衡正交算子分量）张出了一块二维有向面积（二向量 bivector）！** 所谓的虚数单位 $i$，根本不是什么“虚幻的数字”，而是二维平面内**正交 $90^\circ$ 旋转生成元**的代数记号——因为在同一张平面上连续执行两次 $90^\circ$ 正交转向（$90^\circ + 90^\circ = 180^\circ$），任何向量都会严丝合缝地指向自己的反方向！

::: {.figure src="ch05-overview"}
**图 5。** 本章地图：第 I 栏，品红的小方块是单位二向量 $\vv{I}$，琥珀色的 $\vv{e}_1$ 右乘两次 $\vv{I}$，沿两段紫色的弧经 $\vv{e}_2$ 转到 $-\vv{e}_1$；第 II 栏（示意），两支互相垂直、长 $\frac{1}{\sqrt{2}}$ 的箭头 $A$、$B$ 拼出落在虚线单位圆上的紫色斜箭头 $S = A + B$，它们张出的品红方块是 $J = 2AB^*$；第 III 栏，左边是旋子，右边是旋转，平方 $z \mapsto z^2$ 把左圆送到右圆：转角从 $0^\circ$ 到 $360^\circ$，右边绕满一圈回到琥珀色的出发点，左边紫色的弧只从 $1$ 走了半圈，停在琥珀色的 $-1$（[@thm-circle-double-cover-history-lift]）。
:::

## 5.1 为什么 $i^2 = -1$？单位二向量 $I = \vv{e}_1 \wedge \vv{e}_2$ 连转两次 $90^\circ$ 的几何必然 {#sec-unit-bivector-square}

让我们从作者最初面对球面与量子门时提出的那个直击要害的追问开始：

> *“为什么是球面上的面积?而不是夹角面积?两个量子态之间只能用线连接吧在球的表面积 A B”*

这个追问一下子戳破了长达百年的教学盲区。当球面上只有孤零零的一条已知量子态 $\vv{a}$ 时，它只能确定一根一维射线，既没有左也没有右，更谈不上“往哪个平面转”。只有当**第二条**不共线的方向 $\vv{b}$ 登场——即有了一组（至少两条）量子态 $\vv{a}$ 与 $\vv{b}$ 时——这两根从球心出发的半径矢量才会在三维空间里撑开一张唯一的**过球心的二维大圆平面**，并在平面内围出一块有向平行四边形夹角面积：

$$
\vv{a} \wedge \vv{b} = \sin\theta\,\vv{I}, \qquad \vv{I} := \vv{e}_1 \wedge \vv{e}_2.
$$

这里，$\{\vv{e}_1, \vv{e}_2\}$ 是该旋转平面内的一对标准正交基（$\vv{e}_1 \cdot \vv{e}_1 = \vv{e}_2 \cdot \vv{e}_2 = 1$，$\vv{e}_1 \cdot \vv{e}_2 = 0$），而外积 $\vv{I} = \vv{e}_1 \wedge \vv{e}_2 = -\vv{e}_2 \wedge \vv{e}_1$ 则是代表这片单位有向面积的**单位二向量（unit bivector）**。

现在，看看这块单位有向面积 $\vv{I}$ 是如何像齿轮一样带动平面内的向量旋转的。在克利福德几何代数（将在[第六章](ch06-geometric-product.md)系统展开）中，正交基向量的几何积反对称（$\vv{e}_1 \vv{e}_2 = \vv{e}_1 \wedge \vv{e}_2 = -\vv{e}_2 \vv{e}_1$）且自身平方为 $1$（$\vv{e}_1^2 = \vv{e}_2^2 = 1$）。拿平面内的基准线 $\vv{e}_1$ 右乘一次单位二向量 $\vv{I}$：

$$
\vv{e}_1 \vv{I} = \vv{e}_1 (\vv{e}_1 \vv{e}_2) = (\vv{e}_1^2)\vv{e}_2 = \vv{e}_2.
$$

看！右乘一次 $\vv{I}$，刚好把水平轴 $\vv{e}_1$ 逆时针旋转了 $90^\circ$，变成了竖直轴 $\vv{e}_2$！那么，如果紧接着**再右乘一次** $\vv{I}$——也就是在同一个平面里再逆时针转第二个 $90^\circ$——会发生什么？

$$
(\vv{e}_1 \vv{I})\vv{I} = \vv{e}_2 (\vv{e}_1 \vv{e}_2) = -\vv{e}_2 (\vv{e}_2 \vv{e}_1) = -(\vv{e}_2^2)\vv{e}_1 = -\vv{e}_1!
$$

无论你选平面内的哪一根向量 $\vv{v} = x\vv{e}_1 + y\vv{e}_2$，连续作用两次 $\vv{I}$ 都会把它转过 $90^\circ + 90^\circ = 180^\circ$，变成反向的 $-\vv{v}$。抽去被作用的向量本身，算子自身的平方满足：

::: {.figure src="ch05-quarter-turns"}
**乘两次 $\vv{I}$，向量掉头。** 琥珀色的 $\vv{v}$ 右乘一次 $\vv{I}$，沿紫色的弧逆时针转 $90^\circ$ 成为灰色的 $\vv{v}\vv{I}$；再乘一次，又转 $90^\circ$，成为 $-\vv{v}$。三支箭头一样长，都落在虚线单位圆上；原点旁的品红小方块是单位二向量 $\vv{I} = \vv{e}_1 \wedge \vv{e}_2$。
:::

$$
\vv{I}^2 = (\vv{e}_1 \vv{e}_2)(\vv{e}_1 \vv{e}_2) = -\vv{e}_1 \vv{e}_1 \vv{e}_2 \vv{e}_2 = -1!
$$

真相大白！几个世纪以来被称为“虚数（imaginary number）”的 $i$，在几何上一点也不“虚”：**只要一个算子代表平面内保模长的 $90^\circ$ 正交转向（在矩阵代数中表现为反自伴性 $R^* = -R$ 与右幺正性 $R R^* = I$ 的结合），它连续作用两次就必然等于反向算子 $-I$**。

在 Lean 4 形式化库 `Quantum/Algebra/Unitary` 中，我们无需预先假定任何外加的几何公设，而是直接在复矩阵代数内从最基本的**平衡幺正分解** $S = A + B$ 出发，严格证明了这一正交转向生成元的诞生机制：当你把一个右幺正门 $S$（满足 $S S^* = I$）拆成两个各占一半模长的平衡分量 $A$ 与 $B$（即 $A A^* = \frac{1}{2}I$ 且 $B B^* = \frac{1}{2}I$，在 Lean 中记作 [`halfIdentity`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.halfIdentity)）时，幺正保模长条件会强行迫使两分量的对称交叉项归零（$A B^* + B A^* = 0$），从而使它们的交叉乘积 $A B^*$ 自动成为一个反自伴的旋转生成元！

::: {.theorem #thm-balanced-sum-skew-adjoint title="平衡幺正和的正交交叉抵消与交叉积反自伴定理" lean="D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum"}
设 $n$ 为有限可判等指标类型，$S, A, B \in M_n(\mathbb{C})$ 为 $n \times n$ 复矩阵。记半恒等矩阵为 $H_{1/2} := \frac{1}{2}I_n$（[`halfIdentity`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.halfIdentity)）。若 $S, A, B$ 满足：

1. **平衡和分解**：$S = A + B$；
2. **合成右幺正性**：$S S^* = I_n$；
3. **双分量半模长平衡**：$A A^* = \frac{1}{2}I_n$ 且 $B B^* = \frac{1}{2}I_n$；

则对称交叉项恒等于零（$A B^* + B A^* = 0$，[`crossTerms_eq_zero`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossTerms_eq_zero)，等价地 $B A^* = -A B^*$，[`secondCross_eq_neg_first`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.secondCross_eq_neg_first)），且交叉乘积 $A B^*$ 必为反自伴矩阵（[`crossProduct_is_skewAdjoint`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint)）：

$$
(A B^*)^* = -A B^*.
$$
:::

::: proof
将平衡和 $S = A + B$ 代入右幺正条件 $S S^* = I_n$，按矩阵乘法与共轭转置的分配律展开：

$$
I_n = (A + B)(A^* + B^*) = A A^* + A B^* + B A^* + B B^*.
$$

代入双分量半模长条件 $A A^* = \frac{1}{2}I_n$ 与 $B B^* = \frac{1}{2}I_n$，主对角模长项相加恰为 $\frac{1}{2}I_n + \frac{1}{2}I_n = I_n$；两边消去 $I_n$ 即得交叉项归零恒等式 $A B^* + B A^* = 0$（[`crossTerms_eq_zero`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossTerms_eq_zero)），移项遂有 $B A^* = -A B^*$（[`secondCross_eq_neg_first`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.secondCross_eq_neg_first)）。再对交叉乘积 $A B^*$ 取共轭转置，利用 $(A B^*)^* = (B^*)^* A^* = B A^*$，立即化为 $(A B^*)^* = -A B^*$。完整证明由 Lean 内核检查。
:::

紧接着，一旦某个算子 $R$ 同时具备反自伴性（$R^* = -R$，代表 $90^\circ$ 无伸缩正交转向）与右幺正性（$R R^* = I_n$，代表单位面积模长），代数上甚至不需要出现半个虚数符号，它自己的平方就铁定等于 $-I_n$！

::: {.lemma #lemma-skew-adjoint-unitary-square title="反自伴右幺正矩阵的平方必为负恒等阵" lean="D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary"}
设 $n$ 为有限可判等指标类型。若复矩阵 $R \in M_n(\mathbb{C})$ 同时满足反自伴性 $R^* = -R$ 与右幺正性 $R R^* = I_n$，则其平方恒等于负单位矩阵：

$$
R^2 = -I_n.
$$
:::

::: proof
在右幺正等式 $R R^* = I_n$ 中直接将反自伴条件 $R^* = -R$ 代入，得 $R(-R) = -R^2 = I_n$；两边同取负号即得 $R^2 = -I_n$。完整证明由 Lean 内核检查。
:::

把 [@thm-balanced-sum-skew-adjoint] 与 [@lemma-skew-adjoint-unitary-square] 合在一起，我们便在矩阵代数内部内生构造出了由两个平衡正交分量 $A, B$ 共同张成的**相对复结构算子** $J := 2 A B^*$（Lean 中定义为 [`relativeComplexStructure`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure)）。为什么前面要乘一个系数 $2$？因为当 $A$ 满足右半模长归一 $A A^* = \frac{1}{2}I_n$ 且 $B$ 满足左半模长归一 $B^* B = \frac{1}{2}I_n$ 时，乘积 $A B^*$ 的右模长平方是 $\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}I_n$；乘上归一化因子 $2$ 之后，$J = 2 A B^*$ 恰好恢复为单位二向量右幺正性 $J J^* = 4 \cdot \frac{1}{4}I_n = I_n$（[`relativeComplexStructure_mul_conjTranspose`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_mul_conjTranspose)），从而严格满足 $J^2 = -I_n$（若同时具备对偶半模长条件 $A^* A = \frac{1}{2}I_n$ 与 $B B^* = \frac{1}{2}I_n$，则还成立左幺正性 $J^* J = I_n$，[`relativeComplexStructure_conjTranspose_mul`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_conjTranspose_mul)）！

::: {.theorem #thm-relative-complex-structure-square title="平衡正交对生成的相对复结构平方恒等式 $J^2 = -I$" lean="D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_square"}
设 $n$ 为有限可判等指标类型，$A, B \in M_n(\mathbb{C})$。定义相对复结构矩阵为

$$
J := 2 A B^*.
$$

若 $A, B$ 满足正交交叉条件 $A B^* + B A^* = 0$ 以及半模长条件 $A A^* = \frac{1}{2}I_n$ 与 $B^* B = \frac{1}{2}I_n$，则 $J$ 满足反自伴性 $J^* = -J$（仅需 $A B^* + B A^* = 0$，[`relativeComplexStructure_is_skewAdjoint`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_is_skewAdjoint)）、右幺正性 $J J^* = I_n$（仅需 $A A^* = \frac{1}{2}I_n$ 与 $B^* B = \frac{1}{2}I_n$，[`relativeComplexStructure_mul_conjTranspose`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_mul_conjTranspose)），且其平方恒等于负恒等矩阵：

$$
J^2 = -I_n.
$$
:::

::: proof
首先由 $A B^* + B A^* = 0$ 知 $(A B^*)^* = -A B^*$，数乘实标量 $2$ 后仍有 $J^* = (2 A B^*)^* = -2 A B^* = -J$（[`relativeComplexStructure_is_skewAdjoint`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_is_skewAdjoint)）。其次计算右乘积 $J J^*$：利用矩阵乘法结合律与 $B^* B = \frac{1}{2}I_n$、$A A^* = \frac{1}{2}I_n$，有

$$
J J^* = (2 A B^*)(2 B A^*) = 4 A (B^* B) A^* = 4 A \Bigl(\frac{1}{2}I_n\Bigr) A^* = 2 A A^* = 2\Bigl(\frac{1}{2}I_n\Bigr) = I_n
$$

（[`relativeComplexStructure_mul_conjTranspose`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_mul_conjTranspose)；对偶地，若 $A^* A = \frac{1}{2}I_n$ 且 $B B^* = \frac{1}{2}I_n$，则 $J^* J = 4 B(A^* A)B^* = 2 B B^* = I_n$，[`relativeComplexStructure_conjTranspose_mul`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_conjTranspose_mul)）。于是 $J$ 同时满足反自伴性 $J^* = -J$ 与右幺正性 $J J^* = I_n$，直接调用 [@lemma-skew-adjoint-unitary-square] 即得 $J^2 = -I_n$。完整证明由 Lean 内核检查。
:::

不仅如此，在同一模块中，若把这枚代表单位旋转平面的反自伴复结构 $J$ 乘上标量 $i$，就得到与之配对的**相对对合算子** $K := iJ$（[`relativeInvolution`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeInvolution)）：由于 $i$ 与 $J$ 在取伴随时双双变号（$(-i)(-J) = iJ$）且在平方时负负得正（$i^2 J^2 = (-1)(-I_n) = I_n$），$K = iJ$ 自动成为一个满足 $K^* = K$（[`relativeInvolution_isHermitian`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeInvolution_isHermitian)）且 $K^2 = I_n$（[`relativeInvolution_square`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeInvolution_square)）的厄米对合反射轴！这再次印证了[第三章](ch03-projectors-and-duality.md)揭示的霍奇对偶图景：每一张平方为 $-I$ 的旋转面积 $J$，都与一根平方为 $+I$ 的厄米可观测轴 $iJ$ 形影不离。

## 5.2 从欧拉公式 $e^{i\theta}$ 到克利福德旋子 $R(\theta) = \cos(\theta/2) - \vv{B}\sin(\theta/2)$ {#sec-euler-to-rotor}

既然单位二向量 $\vv{B}$（或矩阵层面的相对复结构 $J$）满足与虚数单位完全同构的平方律 $\vv{B}^2 = -1$，那么把复分析里大名鼎鼎的欧拉公式 $e^{i\alpha} = \cos\alpha + i\sin\alpha$ 中的虚数 $i$ 替换为具体的几何旋转平面 $-\vv{B}$，就立刻得到了无需绑定任何特定坐标基的**克利福德旋子（Clifford rotor）**：

$$
R(\theta) := \exp\Bigl(-\vv{B}\,\frac{\theta}{2}\Bigr) = \sum_{k=0}^\infty \frac{(-\vv{B}\,\theta/2)^k}{k!} = \cos\frac{\theta}{2} - \vv{B}\sin\frac{\theta}{2}.
$$

初学者第一次看到这行旋子公式时，几乎都会问同一个问题：**为什么旋转角度是半角 $\theta/2$，而不是整角 $\theta$？而且为什么旋子作用在三维布洛赫向量 $\vv{v}$ 上时，要写成左右两边夹乘的“三明治积（sandwich product）” $\vv{v}' = R(\theta)\,\vv{v}\,R(\theta)^\dagger$，而不是像平面复数那样只乘一边？**

用二向量几何来回答，只需两句话就能让人恍然大悟：

1. **为什么单边相乘在三维空间里不够用？** 当你站在二维平面 $\vv{B} = \vv{e}_1 \wedge \vv{e}_2$ 内部时，所有向量都躺在平面内，因此它们与二向量 $\vv{B}$ 满足**反对易**关系：$\vv{v}_\parallel \vv{B} = -\vv{B} \vv{v}_\parallel$。但在三维布洛赫空间 $\mathbb{R}^3$ 中，除了躺在旋转平面内的平行分量 $\vv{v}_\parallel$ 外，还有垂直于旋转平面的法向旋转轴分量 $\vv{v}_\perp$（例如沿着 $\vv{e}_3$ 的分量）！由于 $\vv{e}_3$ 与 $\vv{e}_1, \vv{e}_2$ 都正交，越过两个正交基向量会连变两次符号（$(-1)^2 = +1$），因此法向向量与旋转平面 $\vv{B}$ **可交换（对易）**：$\vv{v}_\perp \vv{B} = +\vv{B}\vv{v}_\perp$。如果你只从左边单侧乘上 $e^{-\vv{B}\theta}$，平行分量固然在平面内旋转了，但法向轴 $\vv{v}_\perp$ 却会被乘出一个脱离原三维向量空间的三向量（伪标量）项 $\vv{v}_\perp \vv{B}$！
2. **为什么双侧三明治夹乘刚好凑出整角 $\theta$ 并保护旋转轴不动？** 现在改用半角旋子 $R(\theta) = e^{-\vv{B}\theta/2}$ 与其逆（共轭反转 $R(\theta)^\dagger = e^{+\vv{B}\theta/2}$）从左右两侧同时夹住 $\vv{v} = \vv{v}_\parallel + \vv{v}_\perp$：
   - 对于**垂直于平面**的旋转轴分量 $\vv{v}_\perp$：因为它与 $\vv{B}$ 对易，右边的 $R(\theta)^\dagger$ 可以直接穿过 $\vv{v}_\perp$ 与左边的 $R(\theta)$ 相遇抵消：
     $$
     R(\theta)\,\vv{v}_\perp\,R(\theta)^\dagger = R(\theta)R(\theta)^\dagger\,\vv{v}_\perp = e^{-\vv{B}\theta/2}e^{+\vv{B}\theta/2}\vv{v}_\perp = \vv{v}_\perp!
     $$
     旋转轴纹丝不动！
   - 对于**躺在旋转平面内**的分量 $\vv{v}_\parallel$：因为它与 $\vv{B}$ 反对易（$\vv{v}_\parallel \vv{B} = -\vv{B}\vv{v}_\parallel$），当右边的 $R(\theta)^\dagger = \cos(\theta/2) + \vv{B}\sin(\theta/2)$ 穿过 $\vv{v}_\parallel$ 走到左边时，其中的 $\vv{B}$ 变号为 $-\vv{B}$，使 $R(\theta)^\dagger$ 摇身一变成了第二个同向旋转的 $R(\theta)$：
     $$
     R(\theta)\,\vv{v}_\parallel\,R(\theta)^\dagger = R(\theta)R(\theta)\,\vv{v}_\parallel = e^{-\vv{B}\theta/2}e^{-\vv{B}\theta/2}\vv{v}_\parallel = e^{-\vv{B}\theta}\vv{v}_\parallel = \bigl(\cos\theta - \vv{B}\sin\theta\bigr)\vv{v}_\parallel!
     $$
     左边半个角 $\theta/2$ 加上右边穿过来同向叠加的半个角 $\theta/2$，严丝合缝地合拢为平面内的整角旋转 $\theta$！

::: {.viz src="zyz-compile" preset="sandwich" height="500"}
**两个半角拼成一个整角。** 琥珀色的箭头 $\vv{v}$ 绕紫色的 $z$ 轴转 $90^\circ$：青色的一段是它落在转轴上的影子 $\vv{v}_\perp$，转动中纹丝不动；品红的扇形是平面里那一份 $\vv{v}_\parallel$ 扫过的面积，虚线把它分成 $45^\circ + 45^\circ$ 两半，左右两侧各一个 $\theta/2$。三维的夹乘作用是文献结果，未在本书形式化（[@rem-clifford-rotor-literature]）。
:::

这里需要严守概念与形式化边界：本书的 [@lemma-skew-adjoint-unitary-square] 与 [@thm-relative-complex-structure-square] 在 Lean 内核中严格证明的是 $n \times n$ 复矩阵层面的核心代数恒等式 $R^2 = -I_n$ 与 $J^2 = -I_n$；而将三维欧氏空间的完整克利福德代数识别为泡利复矩阵代数 $\mathrm{Cl}_{3,0}(\mathbb{R}) \cong M_2(\mathbb{C})$（实维数 $8$）、将其**偶次子代数**识别为四元数代数 $\mathrm{Cl}^+_{3,0}(\mathbb{R}) \cong \mathbb{H}$（实维数 $4$，其单位球面 $S^3 \cong \mathrm{SU}(2)$ 由旋子构成）并用三明治积 $\vv{v}' = R(\theta)\vv{v}R(\theta)^\dagger$ 导出三维罗德里格斯旋转公式的历史与经典定理，则在章末的文献注记 [@rem-clifford-rotor-literature] 中专门界定。

::: {.film src="qubit-bloch-rotor"}
**半角旋子与布洛赫球（47 秒）。** 球面上的箭头是一个纯态；几何积把它与量尺的关系分成沿线的 $\cos\theta$ 与张成面积的 $\sin\theta$；旋子从两侧各转半角，箭头转过 $360^\circ$ 回到原处时旋子差一个负号，转满 $720^\circ$ 才回来。
:::

半角还留下一个问题。$R(2\pi) = \cos\pi - \vv{B}\sin\pi = -1$：物体转回原位，旋子却没有回来。这是 $\theta/2$ 这种写法带来的记号瑕疵，换一种更聪明的参数化就能消除，还是无论怎样都躲不开？固定一个旋转平面 $\vv{B}$，这个问题可以完全回答。绕该平面的旋子 $\cos\alpha - \vv{B}\sin\alpha$ 在乘法下构成一个圆；上面的夹乘计算 $R\,\vv{v}_\parallel R^\dagger = R^2\,\vv{v}_\parallel$ 说明，旋子 $R$ 引起的平面内旋转就是 $R^2$。所以“旋子 $\mapsto$ 旋转”在一个固定平面内正是单位圆上的平方映射 $z \mapsto z^2$，而它的拓扑性质已在所钉仓库的模块 `D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift` 中冻结。

::: {.figure src="ch05-double-cover"}
**旋转转一圈，旋子只走半圈。** 左边紫色的圆是旋子 $R(\theta)$，右边是旋转；把左边的点平方（$z \mapsto z^2$）就落到右边。转角每加 $90^\circ$，右边的点走 $90^\circ$，左边的只走 $45^\circ$：第一圈（实线）右边绕满一周，左边只走了上半圆；第二圈（虚线）左边才走完下半圆。琥珀色的点是 $\theta = 360^\circ$：右边回到出发点，左边停在 $-1$。点的坐标就是 [@ex-rotor-two-turns] 的表；拓扑上的结论见 [@thm-circle-double-cover-history-lift]。
:::

::: {.theorem #thm-circle-double-cover-history-lift title="圆的二重覆盖：路径提升唯一、没有连续的整体截面、转一整圈交换两个原像" lean="D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section"}
记 $S^1$ 为复平面上的单位圆（Mathlib 的 `Circle`），$\operatorname{sq} : S^1 \to S^1$ 为平方映射 $z \mapsto z^2$，它是覆盖映射（Mathlib 的 `Circle.isQuotientCoveringMap_npow 2`）；记 $I = [0, 1]$。则：

1. **路径提升存在且唯一**：对任意连续路径 $\gamma : I \to S^1$ 与任意满足 $\gamma(0) = z_0^2$ 的 $z_0 \in S^1$，覆盖映射给出的提升 $\widetilde{\gamma} : I \to S^1$（`IsCoveringMap.liftPath`）是连续路径，满足 $\operatorname{sq}\circ\widetilde{\gamma} = \gamma$ 与 $\widetilde{\gamma}(0) = z_0$；并且任何满足 $\operatorname{sq}\circ\beta = \gamma$ 与 $\beta(0) = z_0$ 的连续路径 $\beta : I \to S^1$ 都等于 $\widetilde{\gamma}$。
2. **没有连续的整体截面**：不存在连续映射 $s : S^1 \to S^1$，使得对一切 $z \in S^1$ 有 $s(z)^2 = z$。
3. **整圈交换两个原像**：对整圈回路 $\gamma_\circ(t) = e^{2\pi i t}$（`Circle.exp (2 * π * t)`），从 $z_0 = 1$ 出发的提升 $\widetilde{\gamma_\circ}$ 满足 $\operatorname{sq}\circ\widetilde{\gamma_\circ} = \gamma_\circ$、$\widetilde{\gamma_\circ}(0) = 1$ 与 $\widetilde{\gamma_\circ}(1) = -1$。
:::

::: proof
结论 1 是覆盖映射的路径提升性质（Mathlib 的 `liftPath_lifts`、`liftPath_zero` 与 `eq_liftPath_iff'`）。结论 2：设 $s$ 连续且 $s(z)^2 = z$，对实数 $t$ 令 $r(t) = s(e^{it})\,/\,e^{it/2}$。$r$ 连续，且 $r(t)^2 = e^{it}/e^{it} = 1$，所以 $r$ 只取 $\pm 1$ 两个值；实数轴连通，$r$ 必为常值。但 $t = 0$ 与 $t = 2\pi$ 对应圆上同一点，分子相同，分母却从 $1$ 变成 $e^{i\pi} = -1$，于是 $r(2\pi) = -r(0)$，矛盾。结论 3：半角路径 $t \mapsto e^{i\pi t}$ 连续、平方等于 $\gamma_\circ$、起点为 $1$，由结论 1 的唯一性它就是提升，终点为 $e^{i\pi} = -1$。完整证明由 Lean 内核检查。
:::

把三条结论译回旋子的语言（以下对应关系是手工推导）：

- **结论 3**：把物体绕固定轴连续转一整圈，旋子从 $1$ 走到 $-1$。这与 $R(2\pi) = -1$ 一致，但内容更强：结论 1 的唯一性说，任何一条连续的旋子历史，只要起点相同、所引起的旋转历史相同，就是同一条。旋子由旋转的**历史**决定，而不由旋转的终点决定。
- **结论 2**：不存在把“旋转”（即模 $360^\circ$ 的转角）连续地换算成“旋子”的整体公式。任何给每个旋转指定一个旋子的规则，必然在圆上某处跳变。半角不是记号的瑕疵。
- **两整圈**：回路 $t \mapsto e^{4\pi i t}$ 的提升是 $t \mapsto e^{2\pi i t}$（它连续、平方正确、起点为 $1$，由结论 1 的唯一性即得），终点回到 $+1$。$720^\circ$ 之后旋子才复原。

::: {.viz src="qubit-geometry" preset="turn2" height="500"}
**一圈变号，两圈才回来。** 琥珀色的态矢量 $B$ 从 $\lvert +i\rangle$ 出发，绕 $\hat{x}$ 沿 $yz$ 平面里的大圆连转两圈（四段各 $180^\circ$）。画面停在转满第一圈的那一刻：$B$ 回到出发点，左上角读出的旋子标量部却是 $w = -1$；右下角紫色的曲线是 $w = \cos(\alpha/2)$，琥珀色的点标着此刻，曲线要到 $720^\circ$ 才回到 $+1$。矢量一圈，旋子两圈（固定旋转平面的情形见 [@thm-circle-double-cover-history-lift]）。
:::

::: {.example #ex-rotor-two-turns title="转角从 0° 到 720°：旋转走了两圈，旋子只走了一圈"}
取 $\vv{B} = \vv{e}_1 \wedge \vv{e}_2$。转角为 $\theta$ 的旋转把 $\vv{e}_1$ 送到 $\cos\theta\,\vv{e}_1 + \sin\theta\,\vv{e}_2$；对应的旋子是 $R(\theta) = \cos\frac{\theta}{2} - \vv{B}\sin\frac{\theta}{2}$。下表列出旋转的坐标 $(\cos\theta, \sin\theta)$ 与旋子的坐标 $\bigl(\cos\frac{\theta}{2}, \sin\frac{\theta}{2}\bigr)$，四舍五入到所示位数：

| 转角 $\theta$ | 旋转 $(\cos\theta,\ \sin\theta)$ | 旋子 $\bigl(\cos\frac{\theta}{2},\ \sin\frac{\theta}{2}\bigr)$ |
| :---: | :---: | :---: |
| $0^\circ$ | $(1,\ 0)$ | $(1,\ 0)$ |
| $90^\circ$ | $(0,\ 1)$ | $(0.7071,\ 0.7071)$ |
| $180^\circ$ | $(-1,\ 0)$ | $(0,\ 1)$ |
| $270^\circ$ | $(0,\ -1)$ | $(-0.7071,\ 0.7071)$ |
| $360^\circ$ | $(1,\ 0)$ | $(-1,\ 0)$ |
| $450^\circ$ | $(0,\ 1)$ | $(-0.7071,\ -0.7071)$ |
| $540^\circ$ | $(-1,\ 0)$ | $(0,\ -1)$ |
| $630^\circ$ | $(0,\ -1)$ | $(0.7071,\ -0.7071)$ |
| $720^\circ$ | $(1,\ 0)$ | $(1,\ 0)$ |

第二列在 $360^\circ$ 处已经回到出发点，第三列此时恰好走到对面；相差 $360^\circ$ 的任意两行（如 $90^\circ$ 与 $450^\circ$）旋转相同、旋子相反。把第三列的每个点平方（辐角加倍），得到的正是第二列。

**直接验算一处。** $R(90^\circ) = \frac{1}{\sqrt{2}}(1 - \vv{B})$，由 $\vv{B}^2 = -1$：$R(90^\circ)^2 = \frac{1}{2}(1 - 2\vv{B} + \vv{B}^2) = -\vv{B} = R(180^\circ)$，再平方得 $R(180^\circ)^2 = \vv{B}^2 = -1 = R(360^\circ)$。在中子干涉仪实验中，自旋进动 $360^\circ$ 时干涉条纹反相、进动 $720^\circ$ 时复原（文献结果，未在本书形式化：H. Rauch 等，*Phys. Lett. A* **54**, 425, 1975；S. A. Werner 等，*Phys. Rev. Lett.* **35**, 1053, 1975）。
:::

单独一个 $-1$ 是整体符号，按下一节的讨论它不改变任何单路测量读数；只有让转过一整圈的分支与没有转的分支重新相遇（如 [@ex-rotor-two-turns] 末尾的干涉情形），这个符号才成为可以观测的相对相位。

### 5.2.1 消掉前几阶谐波需要多少个有理平面相位因子？ {#sec-qg-dyadic-rational-planar-rule}

设相对平面相位因子 $z=x+iy$ 出现的概率为 $w$，它对第 $k$ 阶谐波的贡献为 $wz^k$。计数使用的单位圆坐标就是 $z$。所有贡献之和为零时，这一阶谐波便被消掉。这里计算互不相同的有理单位相位数，并允许各点具有不同的正权重。

::: {.proposition #prop-qg-dyadic-rational-planar-rule title="消掉二幂阶以内谐波的最小支撑" lean="D5/S3/Geometry/UnitQuaternions/RationalPlanarHarmonics/DyadicObstruction.lower D5/S3/Geometry/UnitQuaternions/RationalPlanarHarmonics/SharpSupport.attain"}
令 $m=2^a$，其中 $a\ge0$ 为整数。在有理单位圆 $C(\mathbb Q)=\{x+iy:x,y\in\mathbb Q,\ x^2+y^2=1\}$ 上，对所有满足 $M_k=\mathbb E[z^k]=0$（$1\le k\le m$）的有限支撑正概率测度，支撑点数的最小值为 $2m$。有理正权重即可达到这个下界，即使允许任意正实权重，最小值也相同。
:::

::: {.proof #pf-qg-dyadic-rational-planar-rule}
$1,z,\ldots,z^m$ 的格拉姆矩阵有矩阵元 $M_{k-j}$。由 $M_0=1$ 及 $M_{-k}=\overline{M_k}$，它是单位矩阵，故支撑点数 $n\ge m+1$。若 $m<n<2m$，设 $P(X)=\prod_{j=1}^n(X-z_j)=\sum_{j=0}^n p_j X^j$。对 $z^{-m}P(z)=0$ 取期望，除常数项外各项的指数绝对值都在 $1$ 与 $m$ 之间，故 $p_m=0$。

将每个点写为 $(A+iB)/D$，其中 $(A,B,D)$ 互素且 $D>0$。在 $A^2+B^2=D^2$ 中看模四的平方数可知，$D$ 为奇数，两个直角边长的整数坐标一奇一偶。在允许奇分母的高斯整数环中模 $1+i$ 约化，每个点在 $\mathbb F_2$ 中都变为 $1$。于是 $P(X)=(1+X)^n=(1+X^m)(1+X)^{n-m}$。因为 $n-m<m$，右边的 $X^m$ 系数为一，与 $p_m=0$ 矛盾。 [本原整数坐标](lean:D5/S3/Geometry/UnitQuaternions/RationalPlanarHarmonics/DyadicObstruction.primitive_coordinates) · [奇分母与相反奇偶性](lean:D5/S3/Geometry/UnitQuaternions/RationalPlanarHarmonics/DyadicObstruction.primitive_parity)。

为达到下界，从全部 $2m$ 次单位根上的等权测度出发，其中包括 $1,-1$。等比求和给出 $M_1=\cdots=M_m=0$。固定两个实点，用稠密的有理参数式 $z(t)=(1-t^2+2it)/(1+t^2)$，将上半圆内的 $m-1$ 个点及其共轭成对作小扰动。在 $m+1$ 个互异实部 $x_j$ 上解方程 $\sum_j W_j T_k(x_j)=\mathbf1_{k=0}$（$0\le k\le m$），其中 $T_k(\cos\theta)=\cos(k\theta)$。多项式 $T_k$ 的次数依次从零到 $m$，故求值矩阵可逆。扰动前，共轭对合并后的权重在端点为 $1/(2m)$，在每个内部横坐标为 $1/m$。解随节点连续变化，所以扰动足够小时仍为正。横坐标取有理数时，解也为有理数。把每个内部权重均分给共轭的两点，对 $1\le k\le m$，有 $\operatorname{Re}M_k=\sum_j W_jT_k(x_j)=0$，由共轭对称又有 $\operatorname{Im}M_k=0$。 [切比雪夫求值矩阵行列式](lean:D5/S3/Geometry/UnitQuaternions/RationalPlanarHarmonics/RationalPerturbation.evaluation_det_ne_zero) · [精确权重满足矩方程](lean:D5/S3/Geometry/UnitQuaternions/RationalPlanarHarmonics/RationalPerturbation.weights_solve) · [带正权的有理扰动](lean:D5/S3/Geometry/UnitQuaternions/RationalPlanarHarmonics/RationalPerturbation.rational_perturbation)。
:::

当 $m=4$ 时，给 $1,-1$ 各分配 $39/256$，给 $i,-i$ 各分配 $11/144$，再给 $(\pm3\pm4i)/5$ 的四种符号组合各分配 $625/4608$。权重和为一，前四个复矩均为零。当 $m=32$ 时，定理给出的最小带权节点数恰为 $64$。[两项算例的精确有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/3307644b12088cb7f216a75622a19f007ced919d/experiments/ch39-omega-research/replay/route-readout-certificates/dyadic_planar_phases.py)

改用等权时，即使允许重复选点，$64$ 项也无法消掉第四谐波。事实上，奇数的平方模八为一，因而本原三元组里的偶直角边一定能被四整除。由 $x=A/D$、$y=B/D$ 和 $D$ 为奇数，在奇分母有理数环中有 $\operatorname{Re}(z^4)=1-8x^2y^2\equiv1\pmod{128}$。于是 $64$ 个四次幂的实部之和模 $128$ 为 $64$。这项计算的对象是平面单位相位。Octarcon 的双侧门由一对四元数旋子作用。[Octarcon 门模型](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3) [Lean 验证](lean:D5/S3/Geometry/UnitQuaternions/RationalPlanarHarmonics/EqualWeightFourth.equal_weight_fourth)

## 5.3 全局相位与相对相位：为什么单根线的自转不可见，唯有一组线的夹角才张出面积？ {#sec-global-vs-relative-phase}

在彻底搞懂了“复相位就是二向量平面内的旋转角”之后，困扰无数学生的一道经典难题——**为什么全局相位 $e^{i\alpha}\lvert\psi\rangle$ 在物理上完全不可观测，而叠加态里的相对相位 $\lvert 0\rangle + e^{i\phi}\lvert 1\rangle$ 却能决定干涉条纹的生死？**——便迎刃而解了。

请再读一遍本章开篇引用的作者原话：*“因为实际上一条确定的量子态只能确定一条线,一组量子态才能对应一个面积.”*

- 当你手里只有**单一一条**量子态 $\lvert\psi\rangle$ 时，它在球面上只是一根孤立的一维方向线。给整条状态乘上一个全局相位因子 $\lvert\psi\rangle \mapsto u\lvert\psi\rangle$（其中 $|u| = 1$），相当于企图让一根没有厚度的几何直线绕着它自己的轴心原地自转——在[第一章](ch01-measurement.md)的射线相位刚性定理（[@thm-ray-phase-rigidity]）和[第二章](ch02-born-rule.md)的玻恩秩一投影 $\lvert\psi\rangle\langle\psi\rvert$ 中，$u\overline{u} = |u|^2 = 1$ 当场抵消，整根方向线在球面上的指向分毫不差；
- 相反，当你面对**一组（至少两条）**量子态时，固定基中的系数相对相位决定重组时的干涉；一般重叠幅 $z = \langle\phi\mid\psi\rangle \in \mathbb{C}$ 的辐角须相对于选定的相位参考来谈，而射线间的射影夹角由重叠模长决定。

::: {.viz src="qubit-geometry" preset="phase" height="500"}
**相对相位转动，影子不动。** 播放时，琥珀色箭头 $B$ 绕青色标尺 $A$ 沿赤道转动，两者的夹角始终为 $90^\circ$；青色的线保持为零，品红的面积大小不变、朝向改变。这张卡展示的是两分支之间相对相位的变化。
:::

更进一步，在干涉实验或相位锁定（phase-locked）测量中，如果我们用一枚单位相位因子 $u \in \mathbb{C}$（$\|u\| = 1$，例如双臂干涉仪的中心基准相位 $u = e^{i\phi/2}$）去校准两态之间的复内积重叠幅 $z \in \mathbb{C}$，什么时候这个看似复杂的复数重叠幅 $z$ 实际上只是一个沿着基准方向 $u$ 伸缩的**纯实数振幅** $r \in \mathbb{R}$？

在 Lean 模块 `QuantumStates/PhaseLockedOverlap` 中，下面这条命题给出了充要的相位锁定判据：只要复重叠幅 $z$ 的共轭满足相位反射对称性 $\overline{z} = (u^{-1})^2 z$，复平面上的横向虚部就会精确归零，使 $z$ 退化为单位相位方向 $u$ 与实数投影 $r = \operatorname{Re}(u^{-1}z) \in \mathbb{R}$ 的简单乘积！

::: {.proposition #prop-phase-locked-overlap title="相位锁定复重叠幅的实振幅分解定理" lean="D5/S3/QuantumStates/PhaseLockedOverlap.phase_locked_overlap_is_rotated_real"}
设单位相位因子 $u \in \mathbb{C}$ 与复重叠幅 $z \in \mathbb{C}$ 满足模长归一条件 $\|u\| = 1$ 及相位锁定共轭条件

$$
\overline{z} = (u^{-1})^2 z.
$$

则必存在实数振幅 $r \in \mathbb{R}$（显式取作 $r = \operatorname{Re}(u^{-1} z)$），使得

$$
z = u \cdot r.
$$
:::

::: proof
记去相位后的复数为 $w := u^{-1} z \in \mathbb{C}$，并取其实部 $r := \operatorname{Re}(w) \in \mathbb{R}$。因 $\|u\| = 1$，复数的模方满足 $\overline{u} u = \|u\|^2 = 1$，从而逆元恰等于共轭：$u^{-1} = \overline{u}$ 且 $\overline{u^{-1}} = u$。现计算 $w$ 的复共轭 $\overline{w}$：由共轭的乘法性质及题设相位锁定条件 $\overline{z} = (u^{-1})^2 z$，有

$$
\overline{w} = \overline{u^{-1} z} = \overline{u^{-1}}\,\overline{z} = u \cdot (u^{-1})^2 z = (u u^{-1}) u^{-1} z = u^{-1} z = w.
$$

一个复数等于其自身的复共轭（$\overline{w} = w$），意味着其虚部为零，故 $w$ 必等于其实部：$u^{-1} z = w = \operatorname{Re}(w) = r$。在等式 $u^{-1} z = r$ 两端左乘 $u$，由 $u u^{-1} = 1$（因 $\|u\| = 1 \implies u \neq 0$）立即得到 $z = u \cdot r$。完整证明由 Lean 内核检查。
:::

[@prop-phase-locked-overlap] 在几何上极其直观：在复平面上，乘以 $u^{-1}$ 相当于把坐标轴顺时针旋转到与单位向量 $u$ 对齐；条件 $\overline{z} = (u^{-1})^2 z$ 等价于 $\overline{u^{-1}z} = u^{-1}z$，说明矢量 $z$ 恰好躺成与基准射线 $u$ 共线的一维线段（外积有向面积 $u \wedge z = 0$），因此剥去方向因子 $u$ 后剩下的纯长度 $r = \operatorname{Re}(u^{-1}z)$ 自然是一个一维实数！

::: {.figure src="ch05-phase-locked"}
**锁定相位的重叠幅躺在 $u$ 的那条线上。** 青色的直线穿过原点与单位相位 $u$。琥珀色的 $z = u \cdot r$ 躺在这条线上：它在线里的镜像就是它自己，即 $\overline{z} = (u^{-1})^2 z$，与 $u$ 张开的面积为零（[@prop-phase-locked-overlap]）。灰色的 $z'$ 不在线上：它的镜像（虚线箭头）是另一个点，它与 $u$ 张开一块品红的平行四边形。
:::

有了参考方向，单个标量仪器也能测量平面内的旋转。准备正交单位指针 $w,Jw$，用参考运输确定终端基。终端坐标 $(x,y)$ 上的读数为 $z+ax+by$，三个系数固定但未知。沿参考路线送入 $w,-w,Jw$ 得到 $r_+,r_-,r_J$，沿待测路线送入 $w,Jw$ 得到 $t,t_J$。要测的是两种运输所得标架的相对旋转。

::: {.theorem #five-exposures-single-axis-phase lean="D5/S3/Geometry/AngularReadouts/SingleAxisPhaseInversion.five_exposure_inverse"}
给定任意五个实读数，令 $z=(r_++r_-)/2$、$a=(r_+-r_-)/2$、$b=r_J-z$、$u=t-z$、$v=t_J-z$、$G=a^2+b^2$、$H=u^2+v^2$。任何拟合的探测器系数均为这组 $z,a,b$。以 $(C,S)$ 表示有向旋转的余弦与正弦，它与数据相容当且仅当预计的终端读数 $(z+aC+bS,z+bC-aS)$ 等于 $(t,t_J)$。存在相容旋转当且仅当 $H=G$。相容旋转唯一当且仅当 $H=G\ne0$，此时 $(C,S)=((au+bv)/G,(bu-av)/G)$。每个旋转都相容当且仅当 $G=H=0$。
:::

::: proof
三次参考曝光直接给出 $z,a,b$。终端读数扣除 $z$ 后，从 $(C,S)$ 到 $(u,v)$ 的矩阵两行为 $(a,b)$ 和 $(b,-a)$。它的平方是单位矩阵的 $G$ 倍。$G>0$ 时由此得到反演式，所还原向量的长度平方为 $H/G$。$G=0$ 时，不论旋转为何，两项终端读数都等于零位，半周旋转亦然。完整证明由 Lean 内核检查。
:::

**已知增益能省下一次读数吗？** 设增益 $g=\sqrt{a^2+b^2}>0$ 已知，偏置 $z$ 和探测器方向仍未知。两条路线都用同一对正交指针。记两条路线的有序读数对为 $A,B$，令 $j=(1,1)$。给定偏置 $z$，两个探测向量应为 $d=A-zj$ 和 $v=B-zj$。我们要测的转动把 $v$ 送到 $d$。

::: {.theorem #thm-affine-known-gain-matched-fit title="已知增益时匹配读数的转动" lean="D5/S3/Geometry/AngularReadouts/AffineDetectorKnownGain.matched_fit_iff"}
设已知增益 $g>0$。在同一组有序标准正交基下，分别以 $A,B$ 记参考路和待测路的读数。令 $j=(1,1)$、$w=A-B$、$m=(A+B)/2$、$D=g^2-\|w\|^2/4$。

- 若 $A=B$，存在拟合当且仅当 $(A_1-A_2)^2\le 2g^2$，相容转动只有恒等转动。
- 若 $j\cdot w\ne0$，定义 $z_0=(m\cdot w)/(j\cdot w)$。存在拟合当且仅当 $\|m-z_0j\|^2=D$。此时转动唯一，余弦为 $1-\|w\|^2/(2g^2)$，正弦为 $\det(m-z_0j,w)/g^2$。
- 若 $w\ne0$ 且 $j\cdot w=0$，存在拟合当且仅当 $m\cdot w=0$ 且 $D\ge0$。在相容的情形下，余弦为 $1-\|w\|^2/(2g^2)$，可能的正弦为 $\pm\sqrt{D/2}(w_2-w_1)/g^2$。若 $D=0$，只有半圈转动。若 $D>0$，有两个互逆转动。
:::

::: {.proof #pf-affine-known-gain-matched-fit}
偏置可实现，当且仅当 $d=A-zj$ 与 $v=B-zj$ 的范数都为 $g$。公共范数为正，于是从 $v$ 到 $d$ 的转动唯一。将两个平方范数相减并取平均，得到等价条件

$$
(m-zj)\cdot w=0,\qquad \|m-zj\|^2=D.
$$

由弦长关系 $\|d-v\|^2=\|w\|^2$，转角余弦为 $1-\|w\|^2/(2g^2)$。按上面五次读数的定向，转角正弦为 $\det(v,d)/g^2=\det(m-zj,w)/g^2$。

当 $w=0$ 时，$\|A-zj\|^2$ 关于 $z$ 的最小值为 $(A_1-A_2)^2/2$。配方可得，若 $(A_1-A_2)^2\le 2g^2$，相容的偏置为 $z=(A_1+A_2)/2\pm\sqrt{g^2/2-(A_1-A_2)^2/4}$。当 $j\cdot w\ne0$ 时，第一个方程把偏置唯一确定为 $z_0$。当 $w\ne0$ 且 $j\cdot w=0$ 时，第一个方程要求 $m\cdot w=0$，于是 $m-zj$ 位于 $j$ 张成的直线上。在这条直线上，$D=0$ 时中心只能为零，$D>0$ 时有两个相反的中心。这些中心对应偏置 $z=m_1\mp\sqrt{D/2}$。当 $D=0$ 时，两式都给出 $m_1$。当 $D>0$ 时，两个中心与 $w$ 的行列式非零且异号。完整证明由 Lean 内核检查。
:::

例如 $A=(0,g)$、$B=(g,0)$ 时，偏置 $0$ 和 $g$ 分别给出正向、反向的四分之一圈。换一组指针，能否对所有探测器和转动都消除这种歧义？

::: {.theorem #thm-affine-known-gain-four-shot-collision title="四次固定曝光容许半圈歧义" lean="D5/S3/Geometry/AngularReadouts/AffineDetectorKnownGain.four_shot_collision"}
任选一个至多四次曝光的固定表，在读数前指定每次曝光的路线和单位指针。对任何给定的 $g>0$，都有两组增益等于 $g$、读数完全相同、有向转动相差半圈的参数。
:::

::: {.proof #pf-affine-known-gain-four-shot-collision}
如果某条路线的指针至多张成一条直线，就取两个垂直于该直线、长度为 $g$ 且互为相反向量的探测向量。保持另一路的探测向量和偏置固定。每个读数相同，而两个转动相差半圈。否则每条路线都有两根线性无关的指针。设 $ae$、$bf$ 分别与本路线的两根指针点积都为 $1$，其中 $a,b>0$，而 $e,f$ 是单位向量。记正向四分之一圈为 $J$，取 $t=g/\sqrt{a^2+b^2}$。令 $d_\pm=t(\pm ae+bJe)$、$v_\pm=t(\pm bf-aJf)$，对应两组的共同偏置为 $\mp t$。四个向量的长度都等于 $g$。偏置变化抵消每根指针上的投影变化。若 $U$ 是把 $f$ 转到 $e$ 的保向转动，则 $UJv_+=d_+$、$-UJv_-=d_-$。这时两个可实现转动也相差半圈。 完整证明由 Lean 内核检查。
:::

上面的五次读数达到这个下界。参考路的两根反向指针直接确定公共偏置。

## 5.4 单比特常见量子门（$X, Y, Z, H, S, T$）的纯几何旋子图鉴 {#sec-single-qubit-gates-as-rotors}

现在，我们可以把量子计算教科书里最常用的六扇单比特基础量子门——泡利三门 $X, Y, Z$、阿达马门（Hadamard gate）$H$、相位门 $S$ 与 $\pi/8$ 门 $T$——统统请下“复矩阵神坛”，还原为三维布洛赫球面上的**刚体旋子图鉴**。

在阅读任何一张量子电路图时，只要记住一条黄金换算律：若二能级幺正矩阵写成标准 $\mathrm{SU}(2)$ 旋子形式（相差一个物理上不可观测的全局相位 $e^{i\alpha}$）

$$
U = e^{i\alpha} R_{\hat{\vv{n}}}(\theta) = e^{i\alpha}\left(\cos\frac{\theta}{2}\,I_2 - i\sin\frac{\theta}{2}\,(\hat{\vv{n}}\cdot\vv{\sigma})\right),
$$

那么这扇量子门在三维空间里做的唯一一件事，就是**抓起整颗布洛赫球，绕着单位轴 $\hat{\vv{n}} \in S^2$（即霍奇对偶旋转平面 $\vv{B} = \star\hat{\vv{n}}$）右手刚体旋转整角 $\theta$**！

::: {.figure src="ch05-gate-atlas"}
**六个门，各绕一根轴转一次。** 每颗球上紫色的线是转轴 $\hat{\vv{n}}$，琥珀色的弧是转动路径，从灰点转到琥珀色的点。$X$、$Y$ 各转 $180^\circ$，都把北极 $\lvert 0\rangle$ 送到南极 $\lvert 1\rangle$，只是走的路不同；$Z$ 转 $180^\circ$，把赤道上的 $\lvert +\rangle$ 送到对面；$H$ 绕 $x$ 与 $z$ 之间的斜轴转 $180^\circ$，把北极送到 $\lvert +\rangle$；$S$、$T$ 绕同一根竖轴分别转 $90^\circ$ 与 $45^\circ$。轴与转角取自下面 [@ex-single-qubit-gate-atlas] 的表。
:::

先看阿达马门怎样把北极态带到赤道，再逐项读下面的旋子参数表。

::: {.viz src="qubit-geometry" preset="hadamard" height="500"}
**沿斜轴转半圈。** 从北极 $\lvert 0\rangle$ 出发，琥珀色箭头 $B$ 绕紫色的 $\hat h = (\vv{e}_1 + \vv{e}_3)/\sqrt{2}$ 轴转动，终点是赤道上的 $\lvert +\rangle$；青色的线从 $1$ 缩到零，品红的面积从零增到 $1$。画面停在终点：线为 $0$，面积为 $1$，走过的半圈是实线（播放途中，虚线是接下来要走的路）。
:::

::: {.example #ex-single-qubit-gate-atlas title="单比特六大基础量子门的旋子分解与阿达马门平衡复结构验算"}
我们将单比特标准门集 $\{X, Y, Z, H, S, T\}$ 的旋子参数、旋转平面二向量、球面转轴与转角汇总如下表，并对最核心的阿达马门 $H$ 做一次逐项对照 [@thm-balanced-sum-skew-adjoint] 与 [@thm-relative-complex-structure-square] 的显式验算：

| 量子门 | 标准矩阵表示 | $\mathrm{SU}(2)$ 旋子形式 $e^{i\alpha}R_{\hat{\vv{n}}}(\theta)$ | 旋转平面二向量 $\vv{B}$ | 布洛赫球转轴 $\hat{\vv{n}}$ | 球面转角 $\theta$（旋子半角 $\theta/2$） |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **$X$** | $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ | $i\bigl(\cos\frac{\pi}{2}I - i\sin\frac{\pi}{2}\sigma_x\bigr)$ | $\vv{e}_2 \wedge \vv{e}_3$（$YZ$ 平面） | $+\vv{e}_1 = (1, 0, 0)$ | $\pi = 180^\circ$（$\frac{\pi}{2} = 90^\circ$） |
| **$Y$** | $\begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}$ | $i\bigl(\cos\frac{\pi}{2}I - i\sin\frac{\pi}{2}\sigma_y\bigr)$ | $\vv{e}_3 \wedge \vv{e}_1$（$ZX$ 平面） | $+\vv{e}_2 = (0, 1, 0)$ | $\pi = 180^\circ$（$\frac{\pi}{2} = 90^\circ$） |
| **$Z$** | $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ | $i\bigl(\cos\frac{\pi}{2}I - i\sin\frac{\pi}{2}\sigma_z\bigr)$ | $\vv{e}_1 \wedge \vv{e}_2$（$XY$ 赤道面） | $+\vv{e}_3 = (0, 0, 1)$ | $\pi = 180^\circ$（$\frac{\pi}{2} = 90^\circ$） |
| **$H$** | $\frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ | $i\left(\cos\frac{\pi}{2}I - i\sin\frac{\pi}{2}\frac{\sigma_x + \sigma_z}{\sqrt{2}}\right)$ | $\frac{\vv{e}_2 \wedge \vv{e}_3 + \vv{e}_1 \wedge \vv{e}_2}{\sqrt{2}}$ | $\frac{\vv{e}_1 + \vv{e}_3}{\sqrt{2}}$（$45^\circ$ 斜轴） | $\pi = 180^\circ$（$\frac{\pi}{2} = 90^\circ$） |
| **$S$** | $\begin{pmatrix} 1 & 0 \\ 0 & i \end{pmatrix}$ | $e^{i\pi/4}\bigl(\cos\frac{\pi}{4}I - i\sin\frac{\pi}{4}\sigma_z\bigr)$ | $\vv{e}_1 \wedge \vv{e}_2$（$XY$ 赤道面） | $+\vv{e}_3 = (0, 0, 1)$ | $\frac{\pi}{2} = 90^\circ$（$\frac{\pi}{4} = 45^\circ$） |
| **$T$** | $\begin{pmatrix} 1 & 0 \\ 0 & e^{i\pi/4} \end{pmatrix}$ | $e^{i\pi/8}\bigl(\cos\frac{\pi}{8}I - i\sin\frac{\pi}{8}\sigma_z\bigr)$ | $\vv{e}_1 \wedge \vv{e}_2$（$XY$ 赤道面） | $+\vv{e}_3 = (0, 0, 1)$ | $\frac{\pi}{4} = 45^\circ$（$\frac{\pi}{8} = 22.5^\circ$） |

现在，让我们把目光聚焦在量子算法中最常用到的造波神器——**阿达马门** $H = \frac{1}{\sqrt{2}}(X + Z)$ 上，看看它是如何完美演绎 [@thm-balanced-sum-skew-adjoint] 与 [@thm-relative-complex-structure-square] 的：

1. **平衡幺正和分解**：取 $A := \frac{1}{\sqrt{2}}X$ 与 $B := \frac{1}{\sqrt{2}}Z$，则 $H = A + B$。因 $X^* = X, Z^* = Z$ 且 $X^2 = Z^2 = I_2$，两分量各自满足半模长平衡条件：
   $$
   A A^* = \frac{1}{2}X^2 = \frac{1}{2}I_2, \qquad B B^* = B^* B = \frac{1}{2}Z^2 = \frac{1}{2}I_2.
   $$
2. **正交反对易消去交叉项**：由于 $H H^* = \frac{1}{2}(X+Z)^2 = I_2$，由 [@thm-balanced-sum-skew-adjoint] 知交叉项必归零：
   $$
   A B^* + B A^* = \frac{1}{2}(XZ + ZX) = 0,
   $$
   这正是水平轴 $X$ 与竖直轴 $Z$ 在几何上正交（反对易 $XZ = -ZX$）的直接体现！
3. **相对复结构生成第三轴旋转平面 $-iY$**：按 [@thm-relative-complex-structure-square] 构造相对复结构算子 $J := 2 A B^*$：
   $$
   J = 2\Bigl(\frac{1}{\sqrt{2}}X\Bigr)\Bigl(\frac{1}{\sqrt{2}}Z\Bigr) = XZ = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = -iY!
   $$
   验算可知 $J^* = (-iY)^* = +iY = -J$（反自伴），且 $J^2 = (-iY)^2 = -Y^2 = -I_2$！更美妙的是，与之伴生的厄米对合算子 $K = iJ = i(-iY) = +Y$ 恰好就是垂直于 $XZ$ 平面的**第三根正交泡利轴 $Y$**（满足 $Y^* = Y$ 且 $Y^2 = I_2$）！请注意这里的旋量半角与布洛赫球整角的精确对应：两条正交分量 $X$ 与 $Z$ 一旦平衡相加，它们张出的有向面积 $J = XZ = -iY = \bigl(\begin{smallmatrix} 0 & -1 \\ 1 & 0 \end{smallmatrix}\bigr)$ 在**实二维状态振幅平面** $(\psi_0, \psi_1)^{\mathsf{T}}$ 上是旋转**半角 $\frac{\pi}{2} = 90^\circ$** 的正交四分之一转矩阵，恰等于旋量旋子 $R_y(\pi) = \exp(-i\frac{\pi}{2}Y)$；而当它通过双侧三明治积 $J\,\vv{v}\,J^\dagger$ 作用在**三维布洛赫球面 $S^2$** 上时，两个半角叠加为绕 $Y$ 轴旋转**整角 $\pi = 180^\circ$** 的半周翻转（将北极 $\lvert 0\rangle$ 翻转到南极 $\lvert 1\rangle$）！
:::

单个门看清之后，再依次接上 $H$、$Z$、$H$。沿着同一条时间轴，可以把三次转向一段段拆开来看。

::: {.viz src="qubit-geometry" preset="hzh" height="500"}
**三个门，三段转向。** 琥珀色箭头 $B$ 依次绕 $H$、$Z$、$H$ 对应的轴转动，紫色虚线标出当前这一步的转轴；左上角同时显示当前门、已转角度和旋子的标量部 $w$。拖动时间轴，可在每一段停下来比较青色的线与品红的面积。
:::

::: {.remark #rem-clifford-rotor-literature title="四元数、罗德里格斯半角公式与克利福德旋子双覆盖史话（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 本章的 [@thm-balanced-sum-skew-adjoint]、[@lemma-skew-adjoint-unitary-square] 与 [@thm-relative-complex-structure-square] 在 Lean 4 中形式化了一般 $n \times n$ 复矩阵上平衡幺正和生成反自伴相对复结构 $J^2 = -I_n$ 的代数定理，[@prop-phase-locked-overlap] 形式化了相位锁定复重叠幅的实数分解。关于三维旋转半角公式与克利福德几何代数的历史源流及完整三维旋子定理，来自以下经典数学物理文献：

1. **罗德里格斯半角合成公式（O. Rodrigues, 1840）与哈密顿四元数（W. R. Hamilton, 1843）**：Olinde Rodrigues 在 1840 年（*Des lois géométriques qui régissent les déplacements d'un système solide dans l'espace*, J. Math. Pures Appl. **5**, 380–440）首次发现了三维空间两次镜面反射合成一次双倍角旋转的半角切线公式；三年后，William Rowan Hamilton 在都柏林布鲁姆桥（Brougham Bridge）上刻下四元数基本关系 $\mathbf{i}^2 = \mathbf{j}^2 = \mathbf{k}^2 = \mathbf{i}\mathbf{j}\mathbf{k} = -1$。用现代外代数眼光复盘，哈密顿的 $\mathbf{i}, \mathbf{j}, \mathbf{k}$ 实际上并不是三维向量，而是三维空间中的三个正交单位**二向量（旋转平面）**：$\mathbf{i} = -\vv{e}_2 \wedge \vv{e}_3 = -i\sigma_x$，$\mathbf{j} = -\vv{e}_3 \wedge \vv{e}_1 = -i\sigma_y$，$\mathbf{k} = -\vv{e}_1 \wedge \vv{e}_2 = -i\sigma_z$！
2. **克利福德几何代数与泡利代数同构（W. K. Clifford, 1878）**：William Kingdon Clifford（*Applications of Grassmann's extensive algebra*, Amer. J. Math. **1**, 350–358, 1878）将格拉斯曼（H. Grassmann, 1844）的外积 $\vv{a}\wedge\vv{b}$ 与内积 $\vv{a}\cdot\vv{b}$ 统一为几何积 $\vv{a}\vv{b} = \vv{a}\cdot\vv{b} + \vv{a}\wedge\vv{b}$。在三维欧氏空间 $\mathbb{R}^3$ 的完整克利福德代数 $\mathrm{Cl}_{3,0}(\mathbb{R}) \cong M_2(\mathbb{C})$（实维数 $8$）中，偶次子代数 $\mathrm{Cl}^+_{3,0}(\mathbb{R}) = \mathbb{R} \oplus \Lambda^2(\mathbb{R}^3) \cong \mathbb{H}$（实维数 $4$）由标量与二向量张成，单位二向量 $\vv{B}$ 满足 $\vv{B}^2 = -1$。
3. **旋量双覆盖 $\mathrm{Spin}(3) \cong \mathrm{SU}(2) \xrightarrow{2:1} \mathrm{SO}(3)$ 与罗德里格斯展开**：对任意单位二向量 $\vv{B} = \star\hat{\vv{n}}$ 及角度 $\theta \in \mathbb{R}$，旋子 $R(\theta) = \cos(\theta/2) - \vv{B}\sin(\theta/2) \in \mathrm{Spin}(3)$ 通过双侧三明治作用 $\vv{v} \mapsto R(\theta)\vv{v}R(\theta)^\dagger$ 导出标准三维罗德里格斯旋转公式：
   $$
   \vv{v}' = R(\theta)\vv{v}R(\theta)^\dagger = \vv{v}\cos\theta + (\hat{\vv{n}}\times\vv{v})\sin\theta + \hat{\vv{n}}(\hat{\vv{n}}\cdot\vv{v})(1 - \cos\theta).
   $$
   由于 $\theta \mapsto \theta + 2\pi$ 使半角旋子变号 $R(\theta + 2\pi) = -R(\theta)$，而双侧夹乘中 $(-R)\vv{v}(-R)^\dagger = R\vv{v}R^\dagger$ 负负得正，旋子群 $\mathrm{Spin}(3) \cong \mathrm{SU}(2) \cong S^3$ 对三维正交旋转群 $\mathrm{SO}(3) \cong \mathbb{RP}^3$ 构成拓扑非平凡的 $2:1$ 泛覆盖（旋量转过 $360^\circ$ 变负号，转满 $720^\circ$ 方才回到自身）。其中固定旋转平面的情形——旋子圆到旋转圆的平方映射——已由 [@thm-circle-double-cover-history-lift] 验证：路径提升唯一、不存在连续的整体截面、整圈使旋子变号；完整的 $\mathrm{Spin}(3) \to \mathrm{SO}(3)$ 覆盖、罗德里格斯公式与 $\mathrm{SO}(3) \cong \mathbb{RP}^3$ 仍属文献结果。

上述历史脉络与三维克利福德三明治展开作为几何背景列出，不计入本书的 Lean 形式化验证账本。
:::

::: {.viz src="qubit-geometry" height="560"}
**完整实验室。** 切换实验卡、拖动 $B$ 或追加量子门，把球面上的转向与下方的探测权重、条纹和旋子曲线并排比较。
:::

告别了神秘的虚数 $i$，看清了二向量有向面积 $\vv{A} \wedge \vv{B}$ 如何驱动量子门转向之后，一个更加宏大的统一图景已经呼之欲出：既然第一部的“内积 $\vv{A}\cdot\vv{B}$”掌管着粒子的投影定音，而本章的“外积 $\vv{A}\wedge\vv{B}$”掌管着波的干涉与转向，那么把这两半拼回同一个几何积 $\vv{A}\vv{B} = \vv{A}\cdot\vv{B} + \vv{A}\wedge\vv{B}$ 里，会发生什么？让我们翻开[第六章](ch06-geometric-product.md)。
