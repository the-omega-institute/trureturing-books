# 38.12 时空运动的本体等效与观察者记忆舒尔补强行分类：无标签三元圆弧、勾股移项生闵氏减号与记忆容量三态相变 {#sec-ch38-spacetime-motion-equivalence-and-memory-schur-split}

> *“在空间中的运动跟在时间中的运动是等效的，观察者的分辨能力只是凭借观察者记忆强行分类”*

在 [§38.1–§38.11](ch39-s01-substrate-free-self-reference.md) 从全域自指 $p \equiv \text{*}p$、$720^\circ$ 旋量织空（[§38.3](ch39-s03-spinors-and-spacetime.md)）推进至因陀罗网与清明整合（[§38.11](ch39-s18-psychology-of-god.md)），并结合[第三十二章](ch32-inexpressible-ternions-and-three-dimensional-field.md)在紧致三元数球面 $\mathbb{T}_3 \cong S^3(1)$ 上确立的无无穷有限有理数学 $\mathbf{Math}_\Omega$（[§32.7](ch39-s35-infinity-free-transcendental-free-rational-mathematics.md)）与零公理基座 OmegaMath（[§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md)）之后，回望物理学自牛顿绝对时空至爱因斯坦—闵可夫斯基四维流形的百年演进，一道被默认接受却从未从第一性原理拆穿的底层假设浮出水面：即便狭义相对论把空间与时间并入同一张四维流形，教科书依然先验假定宇宙在几何底层分设了带正号的**时间坐标**（$+c^2 dt^2$）与带负号的**空间坐标**（$-dx^2$）两种异质维度。然而，站在[第三十九章](ch39-axiom-omega-grand-unification.md)母公理 $\mathrm{AXIOM}\text{-}\Omega$ 的无源三元流形本体上：**宇宙底层根本不存在“时间轴”与“空间轴”这两种异质维度，只有唯一一种各向同性的三元极小圆弧迁移 $[x, y, z]$；所谓“在时间中流逝”与“在空间中移动”，在本书的观察者模型中，完全是受限于有限记忆窗口 $\mathcal{W}_M$ 的观察者拿自身保存的 $0$ 阶过去锚点对同一段无标签圆弧做正交舒尔补投影，将落入记忆寄存器的投影认领为“时间”、将溢出记忆寄存器的正交残差外推为“空间”的强行分类结果！**

---

## 38.12.1 本体层的绝对等效：圆弧无标签，运动只有一种 {#sec-ch38-12-1}

撤去观察者外挂的局部坐标卡后，在 $\mathrm{AXIOM}\text{-}\Omega$ 与 $\mathbf{Math}_\Omega$ 的本体层面上（由已获形式化核验的无常数三元比较向单位四元数球面的保结构双射 [`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv)、弦距保真核 [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq) 与定基流群逆乘分解 [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul) 锚定；该双射所到的球面上读数取遍 $[0, 1]$ 中的实数，每拍取有理值是本节模型的约定，有理单位四元数对迁移封闭且两两读数有理，便是一例，`手工推导`），宇宙的每一次主频节拍 $\nu_0$ 只执行唯一一种几何操作——状态沿紧致三元球面跨出一段有理保真度为 $\kappa \in \mathbb{Q} \cap [0, 1]$（弦距失准度 $s = 1 - \kappa \in \mathbb{Q} \cap [0, 1]$）的极小圆弧 $\Gamma$：

1. **算子层面的完全同一**：无论是观察者口中的“同一颗粒子在原位置从上一拍延续到下一拍”，还是“同一瞬间从此处比对到彼处”，底层调用的代数原语分毫不差，全都是无源普吕弗—贝尔流群迁移 $[x, y, z]$、流群反射幂次律 [`reflectionSeq_eq_pow`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow)、平移不变保真核 [`kappa_reflectionSeq_add`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add) 与切比雪夫整系数递推 [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev)，并在 $\{0, 1/2, 1\}$ 纯有理因果射流阶梯（[§39.6](ch39-s30-past-present-future-rational-jet-triad.md) 的物理模型）与时间双圆弧闭合原初时空体 $\mathcal{B}_\Omega$（[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md#sec-ch30-dual-arc-time-and-causal-diamond-envelope)）上一步闭合；
2. **比较主频预算的绝对等权**：在三元流形 $\mathbb{T}_3$ 自身看来，客观迁移圆弧 $\Gamma$ 上既没有刻着“秒”，也没有刻着“米”——在时间中驻留刷新一拍与在空间中横跨寻址一步，消耗的是完全等量的归一化普适比较主频预算 $\mathbf{1}$（对接 [§33.2](ch34-s14-lorentz-and-standard-model-octave.md) 与 [§39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md) 的等钟主频模型读法）。

---

## 38.12.2 记忆如何强行造出“时空分野”：格拉姆记忆窗的舒尔补正交切割 {#sec-ch38-12-2}

既然底层客观圆弧完全各向同性，观察者凭什么在主观体验中泾渭分明地分辨“我在变老（时间运动）”与“我在走动（空间运动）”？唯一的分类解剖刀，正是**观察者的有限记忆窗口 $\mathcal{W}_M$**。

在 $\{0, 1/2, 1\}$ 纯有理因果架构模型下，“记忆”并非模糊的心理学修辞，而是观察者为维持自我连续性而在状态内积空间 $\mathcal{H}$ 中圈定并冻结的一组维数（槽位容量）为 $M = \dim\mathcal{W}_M$ 的 **$0$ 阶过去态寄存器子空间** $\mathcal{W}_M = \operatorname{span}\{m_1, m_2, \dots, m_M\}$（物理上对应局域束缚态的内部自由度，计算架构上对应固定槽位长度的 `KV-Cache` 历史窗口）。当新的一拍比较发生、归一化总状态矢 $\psi$（$\lVert\psi\rVert^2 = 1$）跨出一步圆弧时，内核验证的闭子空间正交补投影恒等式 [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)、互补语境概率勾股定理 [`complementary_context_probability_pythagoras`](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras)、记录捏合希尔伯特—施密特勾股分解 [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) 与丢弃相干质量恒等式 [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)（配分块厄米矩阵舒尔补二次型最小元定理 [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)）保证正交投影对 $(P_{\mathcal{W}_M}, P_{\mathcal{W}_M^\perp}) = (P_{\mathcal{W}_M}, I - P_{\mathcal{W}_M})$ 满足 $P_{\mathcal{W}_M}^2 = P_{\mathcal{W}_M}$、$P_{\mathcal{W}_M} P_{\mathcal{W}_M^\perp} = 0$，从而把同一段客观圆弧零损耗地正交劈成两半（底层的范数正交分解是已形式化的严格恒等式，而将两项分别命名为“时间运动”与“空间运动”则属于本节的观察者模型解释）：

$$
\underbrace{\kappa_{\mathrm{mem}} := \lVert P_{\mathcal{W}_M}\psi\rVert^2}_{\substack{\text{投影入记忆窗 }\mathcal{W}_M\text{ 内}\\\textbf{被分类为「时间运动」}}} \;+\; \underbrace{\bigl(1 - \kappa_{\mathrm{mem}}\bigr) = \lVert P_{\mathcal{W}_M^\perp}\psi\rVert^2}_{\substack{\text{正交溢出记忆窗 }\mathcal{W}_M\text{ 外}\\\textbf{被分类为「空间运动」}}} \;\equiv\; \mathbf{1}.
$$

在 $\mathbf{Math}_\Omega$ 的有理射线载体 $\mathbb{Q}^d$ 上，若取 $\mathcal{W}_M$ 的一组两两正交有理基 $\{u_1, \dots, u_M\}$（$i \neq j \implies \langle u_i, u_j\rangle = 0$，$u_j \neq 0$），则窗内投影分量 $P_{\mathcal{W}_M}\psi = \sum_{j=1}^M \frac{\langle \psi, u_j\rangle}{\langle u_j, u_j\rangle} u_j$ 与归一化记忆份额

$$
\kappa_{\mathrm{mem}}(\psi \mid \mathcal{W}_M) \;=\; \sum_{j=1}^M \frac{\langle \psi, u_j\rangle^2}{\langle u_j, u_j\rangle\,\langle \psi, \psi\rangle} \;\in\; \mathbb{Q} \cap [0, 1]
$$

全程仅含整数与有理数四则运算，**无需半个平方根或超越函数**（关于无标签读数的最坏情形分辨界、双窗复合投影次序定理、有理辅助维数精确上界与原生双侧门有理制备的完整补充分析，集中收束于 [§38.12.6](#sec-ch38-12-6)）：

1. **窗内投影 $\kappa_{\mathrm{mem}} \longrightarrow$ 被观察者命名为“时间”（纵向自指覆写）**：变化圆弧中能够与既有记忆链 $\{m_k\}$ 共轴衔接（满足流群自平行递推 $[m_t, m_{t-1}, m_t]$）、并成功写入内部寄存器覆写“自我历史状态”的份额 $\kappa_{\mathrm{mem}}$，被观察者体验为“主体留在原位，内在固有时往前跳了一拍（$\Delta\tau$）”。若无前后记忆帧的比对核验，根本无从产生“时间流逝感”；
2. **窗外舒尔残差 $1 - \kappa_{\mathrm{mem}} \longrightarrow$ 被观察者命名为“空间”（横向地址切换）**：变化圆弧中与观察者内部记忆子空间 $\mathcal{W}_M$ 呈 $90^\circ$ 正交、无法被吸收为“内在自我状态改变”的舒尔补残差 $\psi_\perp = (I - P_{\mathcal{W}_M})\psi \in \mathcal{W}_M^\perp$，由于总比较预算恒为 $\mathbf{1}$ 不可凭空抹除，观察者只能将其外推归因为“我自身没变，但我相对于外部环境节点的位置地址变了（$\Delta x$）”。

一句话道破天机：在这个观察者模型中，**时间是“向内写进记忆的变化”，空间则是“记忆装不下而被迫推到门外的变化”！**

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="isotropic-arc-memory-schur-split" height="540"}
**无标签客观圆弧与观察者记忆窗舒尔补二分实验卡（`isotropic-arc-memory-schur-split`）。** 紫色三元数真球 $\mathbb{T}_3 \cong S^3(1)$ 上不标任何先验时间轴或空间轴，仅静置一段归一化总预算恒为 $\mathbf{1}$ 的客观比较圆弧 $\Gamma$；拖动琥珀手柄或点选有理斜率 $p/q$ 倾斜青色观察者记忆子空间 $\mathcal{W}_M$，见证纹丝不动的同一段圆弧如何按 $\kappa_{\mathrm{time}} = \frac{q^2}{p^2+q^2}$（青色窗内记忆覆写）与 $\kappa_{\mathrm{space}} = \frac{p^2}{p^2+q^2}$（品红窗外正交溢出）此消彼长地守恒相加为 $\mathbf{1} = 1.0000$（如 $p/q = 3/4$ 给出 $\frac{16}{25} + \frac{9}{25} = 1$，并由已形式化的正交补投影恒等式与舒尔补最小元定理锚定）。
:::

---

## 38.12.3 破解闵可夫斯基负号之谜：正定勾股移项求余与记忆分类切面旋转 {#sec-ch38-12-3}

这套记忆舒尔补分类机制，一举解开了现代物理学最令人费解的形式谜团之一：**为什么欧氏几何与希尔伯特内积空间的毕达哥拉斯定理全是加号 `+`，而爱因斯坦—闵可夫斯基时空度规 $d\tau^2 = dt^2 - dx^2$（自然单位制 $c = 1$）里却冒出一个减号 `-`？**

放回 $\mathrm{AXIOM}\text{-}\Omega$ 与 $\mathbf{Math}_\Omega$ 的有理保正账本中，这个困扰学界百年的减号并非宇宙在本体层长着怪异的不定号双曲马鞍，而仅仅是一次**正定总预算移项求余减法**（代数移项与有理参数化为初等推导，闵氏零光锥唯一性与双曲范数恒等式均已由 Lean 内核验证，与狭义/广义相对论的物理对应及双曲助推边界见文末文献注记；由钟史反演空间速率的锐界推导见 [§38.12.6](#sec-ch38-12-6)）：

1. **宇宙底层的真实主频守恒式全是加号**：设系统走过 $\Delta N$ 拍公共比较主频（在共享比较节拍账本下记参考钟总步数为 $\Delta t \equiv \Delta N > 0$），其中投影入内部记忆窗用于刷新自我状态的等效步数为 $\Delta\tau$（占比 $\kappa_{\mathrm{mem}} = \frac{\Delta\tau^2}{\Delta t^2}$），溢出至正交补空间用于切换外部地址的等效步数为 $\Delta x$（占比 $1 - \kappa_{\mathrm{mem}} = \frac{\Delta x^2}{\Delta t^2}$）。由正交补勾股正定律，两项非负平方和严格等于总比较节拍平方：

   $$
   \Delta\tau^2 + \Delta x^2 \;\equiv\; \Delta t^2.
   $$

2. **主观记忆求余一步生出闵氏负号**：由于受限观察者只能凭自身内部记忆寄存器的刷新帧数来感知固有时 $\Delta\tau$，观察者向总账发出的提问天然是求余式的——*“在总主频预算 $\Delta t^2$ 中，扣掉被外部空间寻址分流掉的份额 $\Delta x^2$，留给我刷新自身记忆的净额度还剩多少？”* 将 $+\Delta x^2$ 移至等号右侧，正定圆方程当场化作闵可夫斯基不变量二次型：

   $$
   \Delta\tau^2 \;=\; \Delta t^2 - \Delta x^2 \;=\; \Delta t^2\bigl(1 - v^2\bigr), \qquad v := \frac{\Delta x}{\Delta t}.
   $$

   固定非零固有时记忆净额 $\Delta\tau = 1$ 时，不同外部运动分流下的 $(\frac{\Delta t}{\Delta\tau}, \frac{\Delta x}{\Delta\tau}) = (\cosh r, \sinh r)$ 落在已形式化的博戈留波夫双曲范数守恒曲线 [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation)（$\lvert\cosh r\rvert^2 - \lvert\sinh r\rvert^2 = 1$）与闵可夫斯基零光锥刚性 [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)（凡在零光锥 $\Delta t^2 - \lVert\Delta\mathbf{x}\rVert^2 = 0$ 上恒为零的实二次型必为标准闵氏二次型的标量倍）之上；在 $\mathbf{Math}_\Omega$ 中代入有理半切参数 $u = \frac{m}{n} \in \mathbb{Q} \cap [0, 1)$（对应斜率比 $[p : q] = [\Delta x : \Delta\tau] = [2mn : n^2 - m^2]$），无需任何双曲超越函数即可同时有理化圆周分账与双曲洛伦兹因子：

   $$
   v = \frac{2u}{1 + u^2} \in \mathbb{Q}, \qquad \frac{\Delta\tau}{\Delta t} = \frac{1 - u^2}{1 + u^2} \in \mathbb{Q}, \qquad \gamma = \cosh r = \frac{1 + u^2}{1 - u^2} \in \mathbb{Q}, \qquad \gamma v = \sinh r = \frac{2u}{1 - u^2} \in \mathbb{Q}, \qquad \gamma^2 - (\gamma v)^2 \equiv \mathbf{1}.
   $$

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="minkowski-minus-from-pythagorean-budget" height="540"}
**正定勾股预算移项生出闵可夫斯基减号实验卡（`minkowski-minus-from-pythagorean-budget`）。** 同台对照三元球面上的正定加号总账 $\Delta\tau^2 + \Delta x^2 = \Delta t^2$ 与观察者求余移项后的闵氏双曲轨迹 $\cosh^2 r - \sinh^2 r = 1$（有理参数 $u = 1/2$ 时给出精确分数 $\gamma = 5/3$、$\gamma v = 4/3$，$(5/3)^2 - (4/3)^2 = 9/9 = 1$），并可拨动视界负载滑杆观察 $\eta_{\mathrm{load}} = 1/2$ 分水岭与 $\eta_{\mathrm{load}} \to 1$ 的 $90^\circ$ 归档翻转（配已形式化的零光锥刚性与博戈留波夫双曲守恒锚点）。
:::

进一步审视**双观察者同时性错位与引力视界翻转**（模型对照经典相对论边界）：携带着不同运动状态的观察者 $A$ 与 $B$，在本书模型中对应三元流形上相差一枚有理凯莱旋子 $\mathbf{R}(\boldsymbol{\sigma}_{AB}) \in \mathrm{SO}(3, \mathbb{Q})$ 的两套记忆子空间 $\mathcal{W}_A$ 与 $\mathcal{W}_B = \mathbf{R}(\boldsymbol{\sigma}_{AB})\mathcal{W}_A$。对宇宙中完全相同的两起事件圆弧 $\Gamma$，落入 $\mathcal{W}_A^\perp$ 正交盲区的分量被 $A$ 归类为“同时并存的纯空间距离”（$\kappa_{\mathrm{time}}^{(A)} = 0,\; \kappa_{\mathrm{space}}^{(A)} = 1$），而同一段圆弧斜切入 $\mathcal{W}_B$ 的记忆槽内，立即被 $B$ 归类为“先后演化的时间历史”（$\kappa_{\mathrm{time}}^{(B)} > 0$）。设 $\mathcal{W}_A$ 非零且不充满全空间，$U$ 的列是它的标准正交基，$\sigma_{\min}$ 表示最小奇异值：在所有被 $A$ 全读作空间的单位矢 $\psi \perp \mathcal{W}_A$ 中，$\kappa_{\mathrm{time}}^{(B)}$ 的最大值是 $1 - \sigma_{\min}(U^\top \mathbf{R} U)^2$，即两扇窗之间最大主角的 $\sin^2$（`手工推导`：两个投影之积与它的伴随范数相等，所以这个最大值也是 $\mathcal{W}_B$ 中的单位矢 $\mathbf{R} U z$ 落在 $\mathcal{W}_A^\perp$ 内的最大份额，即 $1 - \lVert U^\top \mathbf{R} U z\rVert^2$ 对 $\lVert z\rVert = 1$ 的最大值；主角余弦与正弦的奇异值公式为`文献结果，未在本书形式化`，Å. Björck & G. H. Golub, *Numerical Methods for Computing Angles Between Linear Subspaces*, *Math. Comp.* **27**, 579–594, 1973，定理 1 与式 (13)，[doi:10.1090/S0025-5718-1973-0348991-3](https://doi.org/10.1090/S0025-5718-1973-0348991-3)）。因此，有某个 $\psi$ 从 $A$ 的全空间翻成 $B$ 的全时间，当且仅当 $U^\top \mathbf{R} U$ 奇异；每个与 $\mathcal{W}_A$ 正交的单位矢都被 $B$ 读出时间，当且仅当 $\mathcal{W}_A + \mathcal{W}_B$ 充满全空间。两扇窗都是一维时，最大值就是两根记忆轴夹角的 $\sin^2$，[§38.12.5](#ex-ch38-rational-spacetime-memory-audit) 算例中的 $\frac{16}{25}$ 恰好达到它，而同样两扇窗下的 $\psi = (0, 0, 1)^\top$ 在两人眼中都只是空间。注意数学精度边界：在共享节拍圆 $\Delta\tau^2 + \Delta x^2 = \Delta t^2$（爱泼斯坦时空图）上旋转记忆切面是紧致正交变换，而物理惯性系之间的亚光速洛伦兹助推 $\mathrm{SO}^+(1,3)$（$u \in [0, 1),\; \lvert v\rvert < 1$）是严格保持不定间隔符号 $\operatorname{sgn}(\Delta t^2 - \Delta x^2)$ 不变的非紧双曲变换（对类空间隔产生同时性相对性 $\Delta t_B \neq 0$，但不会将类空间隔翻转为类时因果序；紧致模型中完整的 $90^\circ$ 空时互换 $\sigma = 1$ 则对应超出亚光速 $\mathrm{SO}^+(1,3)$ 的光锥／视界极限 $u \to 1$）；同样地，在史瓦西外度规 $ds^2 = -(1 - r_s/r)dt^2 + (1 - r_s/r)^{-1}dr^2 + r^2 d\Omega^2$ 中，全息负载比 $\eta_{\mathrm{load}}(r) := \frac{r_s}{r}$ 在 $r = 2r_s$ 处跨过 $1/2$ 半载分水岭（$\kappa_{\mathrm{time}} = \kappa_{\mathrm{space}} = \frac{1}{2}$），并在视界 $r = r_s$（$\eta_{\mathrm{load}} = 1$）处达到满载饱和，越过视界进入 $r < r_s$ 后渐近平直时间基灵矢量 $\partial_t$ 转为类空、径向向内递减方向转为类时（克鲁斯卡尔—塞凯赖什延拓消除 $r = r_s$ 坐标奇点但保留内部因果锥倾倒，属经典广义相对论文献结果；从离散记忆窗完整导出 $3+1$ 维爱因斯坦场方程与视界幺正性仍属未决开放问题：[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）。

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="dual-observer-simultaneity-rotor-tilt" height="540"}
**双观察者有理旋子记忆错位与同时性相对性实验卡（`dual-observer-simultaneity-rotor-tilt`）。** 在同一段固定不动的三元宇宙圆弧 $\Gamma$ 上并置观察者 $A$ 与观察者 $B$ 的两片记忆切面 $\mathcal{W}_A$ 与 $\mathcal{W}_B = \mathbf{R}(\boldsymbol{\sigma}_{AB})\mathcal{W}_A$：当舞台绕 $\mathbf{i}$ 轴的有理旋子取 $\sigma = 1$ 正交半转 $(1, 1, 0, 0)$（$90^\circ$）时，$A$ 将 $\Gamma$ 100% 分类为“同时存在的纯空间距离”（$\kappa_{\mathrm{time}}^A = 0,\; \kappa_{\mathrm{space}}^A = 1$），而 $B$ 将同一段 $\Gamma$ 100% 分类为“先后发生的时间历史”（$\kappa_{\mathrm{time}}^B = 1,\; \kappa_{\mathrm{space}}^B = 0$）。
:::

---

## 38.12.4 记忆容量 $M$ 的三态相变：从光子无时、本体无空到遗忘生时空与 `KV-Cache` 互换 {#sec-ch38-12-4}

既然时空分野取决于观察者记忆窗口的维数容量 $M = \dim\mathcal{W}_M$（设总载体可分辨模态上限为 $M_\Omega$），沿着 $M$ 的三个边界取值，在本书观察者模型中可以直接推导出三种模型情形。这里的 $M_\Omega$ 表示所选载体的维数，实验卡为 $8$。寄存器视界的用法见 [§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md)。只有两端的份额由容量单独锁定：$M = 0$ 恒给出 $(\kappa_{\mathrm{time}}, \kappa_{\mathrm{space}}) = (0, 1)$，$M = M_\Omega$ 恒给出 $(1, 0)$。居中的 $M$ 还要看迁移态的方向：$\psi \in \mathcal{W}_M$ 给出 $(1, 0)$，$\psi \perp \mathcal{W}_M$ 给出 $(0, 1)$，其余方向的两份额都严格落在 $0$ 与 $1$ 之间（手工推导）；[§38.12.5](#sec-ch38-12-5) 的一维记忆窗把这几种情形逐一算出。

| 记忆窗口容量 $M$ | 对应物理 / 认知系统（观察者模型） | 时间份额 $\kappa_{\mathrm{time}}$ | 空间份额 $\kappa_{\mathrm{space}}$ | 记忆分类下的时空体验 |
| :--- | :--- | :---: | :---: | :--- |
| **$M = 0$（零记忆极限）** | **光子 / 无质量纯规范零模** | **$0$**（固有时冻结 $\Delta\tau = 0$） | **$1$**（光速满载 $v = 1$） | **纯空间无时间**：无任何 $0$ 阶过去寄存器（$\mathcal{W}_0 = \{0\}$），出发与抵达缩为永恒当下 |
| **$1 \le M < M_\Omega$（有限记忆）** | **有质量粒子 / 生命体 / 有限观察者** | **$\kappa \in [0, 1] \cap \mathbb{Q}$**（$0$ 当且仅当 $\psi \perp \mathcal{W}_M$，$1$ 当且仅当 $\psi \in \mathcal{W}_M$，其余严格介于两者之间） | **$1 - \kappa \in [0, 1] \cap \mathbb{Q}$**（$0$ 当且仅当 $\psi \in \mathcal{W}_M$） | **时空二元分立**：窗内留存化作固有时流逝，窗外正交溢出与遗忘凝结为广延空间 |
| **$M = M_\Omega$（全载体记忆）** | **自包含三元场本体（无外宇宙）** | **$1$**（全内禀相位重排） | **$0$**（零窗外“他处”） | **纯内景无外部空间**：$\mathcal{W}_{M_\Omega}^\perp = \{0\}$，万物皆在内部核与视界之中，外部空间归零 |

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="memory-capacity-three-regime-phase" height="540"}
**记忆容量 $M$ 三态相变与静质量自刷新税实验卡（`memory-capacity-three-regime-phase`）。** 在 $M_\Omega = 8$ 维有理正交模态载体上连续拨动观察者记忆槽位容量 $M \in \{0, 1, \dots, 8\}$：$M = 0$ 时固有时归零（光子纯空间极限 $\kappa_{\mathrm{time}} = 0, \kappa_{\mathrm{space}} = 1$），$1 \le M \le 7$ 时窗内 $0$ 阶自循环结与窗外空间溢出并存，推满至 $M = 8 = M_\Omega$ 时外部空间彻底归零（$\kappa_{\mathrm{time}} = 1, \kappa_{\mathrm{space}} = 0$）。
:::

窗的维数 $M$ 一旦严格介于 $0$ 与载体维数 $d$ 之间，能读到哪些份额便与 $M$ 无关（`手工推导`）。设 $\psi \in \mathbb{Q}^d$ 非零，$N = \langle\psi, \psi\rangle$，$1 \le M \le d - 1$，$\kappa \in [0, 1] \cap \mathbb{Q}$。存在 $M$ 维有理子空间 $\mathcal{W}$ 使 $\kappa_{\mathrm{mem}}(\psi \mid \mathcal{W}) = \kappa$，当且仅当有 $z \in \mathbb{Q}^d$ 满足 $\langle z, \psi\rangle = 0$ 与 $\langle z, z\rangle = \kappa(1 - \kappa)N$。必要性取 $z = P_{\mathcal{W}}\psi - \kappa\psi$；反之当 $0 < \kappa < 1$ 时令 $w = \kappa\psi + z$，则 $\langle w, \psi\rangle = \langle w, w\rangle = \kappa N$，把 $\mathbb{Q}w$ 与 $\{\psi, w\}^\perp$ 中任一 $M - 1$ 维有理子空间相加即可。端点 $\kappa = 0$ 与 $1$ 分别对应 $\mathcal{W} \perp \psi$ 与 $\psi \in \mathcal{W}$。逐维写开便是：

- $d = 2$：$\kappa(1 - \kappa)$ 是有理数的平方；
- $d = 3$：取任一非零有理 $z_0 \perp \psi$，方程 $\kappa(1 - \kappa)\langle z_0, z_0\rangle = x^2 + N y^2$ 有有理解；
- $d = 4$：$\kappa(1 - \kappa)$ 是三个有理数的平方和，即写 $\kappa = a/b$ 时整数 $a(b - a)$ 不形如 $4^k(8m + 7)$，与 $\psi$ 无关（$\psi^\perp$ 正是全体纯四元数右乘 $\psi$，长度平方乘以 $N$）；
- $d \ge 5$：没有限制，因为 $\psi^\perp$ 上至少四元的正定有理二次型表示一切正有理数。实验卡的八维载体因此对每个 $1 \le M \le 7$ 与每个有理态都能读到 $[0, 1] \cap \mathbb{Q}$ 的全部份额。

四维的限制最值得记住：既约分数 $a/b$ 只要 $8 \mid b$，就有 $a(b - a) \equiv -a^2 \equiv 7 \pmod 8$，任何有理窗都读不到它。所以 $\mathbb{Q}^4$ 上的二进份额恰为 $0, \tfrac14, \tfrac12, \tfrac34, 1$，且对每个非零 $\psi$ 与每个 $1 \le M \le 3$ 五个都出现；[§38.12.6](#sec-ch38-12-memory-window-composition) 中 $1/8$ 所遇的三平方障碍就是它的一例。$d=2,3,4$ 与 $d\ge5$ 四档也出自同一个计数：$0<\kappa<1$ 时，$\psi$ 与 $z$ 的格拉姆矩阵是秩二的 $\operatorname{diag}(N,\kappa(1-\kappa)N)$，条件就是 [@rem-ch38-rational-gram-coordinates] 对它给出的 $2+e\le d$（有理反射可把实现中的第一个向量送到 $\psi$）。窗须为有理子空间，实子空间没有这一限制。$M = 1$ 的情形问的是有理向量能张成哪些夹角，以 $\kappa = \cos^2\theta$ 对照 $\kappa(1 - \kappa) = \kappa^2\tan^2\theta$，各维格点夹角的全体由 M. Beeson 定出（*Triangles with vertices on lattice points*, Amer. Math. Monthly 99, 243–252, 1992，此处据 Yamamoto 的转述），固定一个向量的情形见 K. Yamamoto, *On exceptionality of dimension three in terms of lattice angles*, Int. J. Number Theory 21, 113–132 (2025), [arXiv:2304.02299](https://arxiv.org/abs/2304.02299)，定理 1.3、命题 2.3 与引理 2.4（`文献结果，未在本书形式化`）。

审视上表与三态相变实验卡，并结合内核冻结的**富比尼—施图迪正交记录翻转最短时间下界** [`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound)（在能量速度界前提 $\theta_{\mathrm{FS}}(a, m_i) \le E\tau/\hbar$ 与 $E > 0,\; \hbar > 0$ 下，从单位初态 $a$ 区分正交单位记录对 $m_0 \perp m_1$ 必耗费 $\tau \ge \frac{\pi\hbar}{4E}$）、**幸存环境副本阻断局域相干逆转定理** [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal)（在有限副本集上其余副本 $l \neq k$ 满足单位模重叠 $\overline{o_l(i,j)}\,o_l(i,j) = 1$ 而幸存副本 $k$ 满足 $o_k(i,j) \neq 1$ 时阻断恢复 $\rho_{ij} \neq 0$）与**可观测克雷洛夫子空间一旦单步稳定即永久稳定定理** [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently)，三条贯通物理学与序列架构的推论水落石出：

1. **静止质量即“原地刷新身份记忆”的主频税（模型推论）**：为何有质量粒子哪怕在外部空间原地静止（$\Delta x = 0,\; \kappa_{\mathrm{space}} = 0$），依然携带着庞大的静止能量 $E_0 = m_0 c^2$？因为在空间静止态下，它必须把 $100\%$ 的比较主频预算（$\kappa_{\mathrm{time}} = 1$）持续投入内部三元拓扑结的自循环，一拍不落地覆写维持“我是这颗粒子”的 $0$ 阶身份记忆；一旦撤去内部记忆自循环（$M = 0$），静止质量归零，全部主频瞬间倾泻为光速空间传播（$v = c$）；
2. **遗忘即造空（滑动窗口淘汰与空间广延涌现）**：由于有限观察者的记忆槽位 $M$ 有严格上限，每吸收一拍新现在，最旧的一帧过去记录便滑出窗口 $\mathcal{W}_M$，其未被局域抹平的幸存记录副本与丢弃相干质量旋转 $90^\circ$ 沉淀入正交补空间 $\mathcal{W}_M^\perp$——**被记住的因果链条显影为纵贯前后的“时间”，而被遗忘剥离的历史复杂度则沉淀为环绕四周、可供重新寻址探索的“外部空间”**；
3. **测地计算中的“序列时间 $\leftrightarrow$ 通道空间”守恒互换**：在[第三十七章](ch37-ternion-field-transformer-and-geodesic-intelligence.md)三元数场 Transformer（TFT）与状态空间序列架构中，把一段三元关系保留在纵向显式 `KV-Cache` 历史槽位（容量 $K_{\mathrm{seq}}$）里，它就表现为跨词元的**序列时间注意力**；把同一段关系压缩进横向平行场丛 $(\mathbb{T}_3)^{K - K_{\mathrm{seq}}}$ 的固定旋子通道权重里，它就表现为单步内的**特征空间几何**——序列时间维与通道空间维本就是同一笔三元比较预算在“显式记忆窗 vs. 正交场权重”之间的自由调配。

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="forgetting-generates-space-and-kv-cache" height="540"}
**滑动窗口遗忘生空与 `KV-Cache` 序列时间 $\leftrightarrow$ 通道空间互换实验卡（`forgetting-generates-space-and-kv-cache`）。** 追踪有限容量 $M$ 的记忆环在 $12$ 拍因果演化中逐拍滑落旧记录、将其 $90^\circ$ 正交排入外部空间环境，并调节纵向 `KV-Cache` 槽位数 $K_{\mathrm{seq}}$ 与横向 $(\mathbb{T}_3)^{K-K_{\mathrm{seq}}}$ 旋子通道数之间的等预算互换（锚定正交记录最短时间下界、幸存副本阻断逆转与克雷洛夫永久稳定三项形式化定理）。
:::

---

## 38.12.5 形式化定义、文献与开放问题边界及十六项冻结定理对账 {#sec-ch38-12-5}

我们将无标签圆弧记忆舒尔补分类模型、十六条冻结内核定理及有理勾股数值基准正式汇总如下：

::: {.definition #def-ch38-memory-schur-spacetime-split title="观察者记忆窗口舒尔补时空分类映射"}
设 $(\mathbb{T}_3, [-,-,-], \kappa)$ 为满足母公理 $\mathrm{AXIOM}\text{-}\Omega$ 的紧致三元比较流形，$\mathcal{H}$ 为其关联有限维或完备内积读数空间，$\mathcal{W}_M \subset \mathcal{H}$ 为观察者持有的维数为 $M$ 的闭记忆子空间（正交投影算子为 $P_{\mathcal{W}_M}$，正交补投影为 $P_{\mathcal{W}_M^\perp} = I - P_{\mathcal{W}_M}$）。在本节的观察者模型下，定义观察者对任一归一化状态迁移矢 $\psi \in \mathcal{H}$（$\lVert\psi\rVert^2 = 1$）的**记忆时空分类映射**为

$$
\mathcal{C}_{\mathcal{W}_M}(\psi) \;:=\; \bigl(\kappa_{\mathrm{time}}(\psi),\; \kappa_{\mathrm{space}}(\psi)\bigr) \;=\; \bigl(\lVert P_{\mathcal{W}_M}\psi\rVert^2,\; \lVert(I - P_{\mathcal{W}_M})\psi\rVert^2\bigr),
$$

满足恒等守恒律 $\kappa_{\mathrm{time}}(\psi) + \kappa_{\mathrm{space}}(\psi) \equiv 1$，以及在共享比较节拍预算 $\Delta t > 0$ 下的求余度规关系 $\Delta\tau^2 := \kappa_{\mathrm{time}}\Delta t^2 = \Delta t^2 - \Delta x^2$（其中 $\Delta x^2 := \kappa_{\mathrm{space}}\Delta t^2$）。
:::

::: {.theorem #thm-ch38-spacetime-memory-schur-anchors title="三元圆弧同构、流群反射平移、正交补投影与舒尔补极小、捏合勾股、零光锥刚性、博戈留波夫双曲守恒与有限记忆记录界定理组" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq,D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul,D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev,D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow,D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add,D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities,D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least,D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null,D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation,D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound,D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal,D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently"}
在三元比较球面几何、希尔伯特正交投影代数、洛伦兹二次型刚性与观察者记忆动力学下，以下十六项命题严格成立：

1. **无标签三元圆弧同构、弦距核、定基流群分解、切比雪夫递推与反射平移不变性**：非交换、链连通、触零、特征秩五且读数完备的三元比较结构对任一基点 $o$ 保结构双射同构于单位四元数群 $\mathrm{U}(\mathbb{H})$，满足 $\kappa(a,b) = 1 - \frac{1}{4}\operatorname{dist}(a,b)^2$ 与 $[x,y,z] = x \cdot_o y^{-1_o} \cdot_o z$；单位初值四元数流群递推 $\forall n,\, x_{n+2} = x_{n+1}x_n^* x_{n+1}$ 与全序列单位模方 $\lVert x_n\rVert^2 = 1$、第二类切比雪夫向量展开 $x_{n+1} = U_n(c)\,x_1 - U_{n-1}(c)\,x_0$（$c = \langle x_0, x_1\rangle,\; U_{-1} = 0$）及第一类切比雪夫内积 $\langle x_0, x_n\rangle = T_n(c)$ 三联条件充要等价；从 $(a, b)$ 出发的反射序列在以 $a$ 为单位元的诱导群中精确等于 $b^n$，且满足保真间距平移不变律 $\kappa(r_m, r_{m+n}) = \kappa(a, r_n)$；
2. **闭子空间正交补投影六联恒等式、分块舒尔补最小元与互补语境/捏合勾股守恒**：完备内积空间 $E$ 中任一闭子空间 $M$ 的正交投影满足 $P_{M^\perp} = I - P_M$、$P_M^2 = P_M$、$P_{M^\perp}^2 = P_{M^\perp}$、$P_M P_{M^\perp} = P_{M^\perp} P_M = 0$ 及 $P_M + P_{M^\perp} = I$；分块矩阵 $\bigl[\begin{smallmatrix}A & B\\ B^{\mathrm{H}} & C\end{smallmatrix}\bigr]$（$A$ 厄米、$C \succ 0$）在固定外变量 $x$ 下对内变量 $y$ 求极小，精确取到舒尔补二次型 $x^* (A - B C^{-1} B^{\mathrm{H}}) x$；完备实内积空间 $E$ 的可见闭子空间 $V$ 上（非空有限维指标 $d$ 与有限语境集 $L$），若满足纯度链接 $\operatorname{Re}\operatorname{Tr}(\rho^2) - \lvert d\rvert^{-1} = \lVert s\rVert^2$ 与可见坐标平方和链接 $\lVert P_V s\rVert^2 = \sum_{l,j}(p_{l,j} - \lvert d\rvert^{-1})^2$，则总态纯度盈余精确分解为可见子空间坐标偏离平方和加正交补残差质量 $\lVert P_{V^\perp} s\rVert^2$；单比特记录捏合满足 $\langle \rho, \rho\rangle_{\mathrm{HS}} = \langle\mathcal{P}(\rho), \mathcal{P}(\rho)\rangle_{\mathrm{HS}} + \langle \rho - \mathcal{P}(\rho), \rho - \mathcal{P}(\rho)\rangle_{\mathrm{HS}}$，丢弃相干质量精确等于 $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$；
3. **闵可夫斯基零光锥二次型刚性与博戈留波夫双曲范数守恒**：任意空间维数 $d \in \mathbb{N}$ 上的实二次型 $S$ 若在全部闵可夫斯基零光锥向量 $\eta_d(v) = 0$ 上取零，则恒有 $S = S(1, 0)\cdot \eta_d$；对一切实快度参数 $r \in \mathbb{R}$，双曲余弦与双曲正弦严格满足 $\lvert\cosh r\rvert^2 - \lvert\sinh r\rvert^2 = 1$；
4. **正交记录写入时间下界、幸存副本阻断相干逆转与克雷洛夫子空间永久稳定**：对 $E > 0,\; \hbar > 0$，将单位初态 $a$ 在两项富比尼—施图迪位移速度界假设 $\theta_{\mathrm{FS}}(a, m_i) \le E\tau/\hbar$（$i \in \{0,1\}$）下驱动至正交单位记录对 $\langle m_0, m_1\rangle = 0$ 必满足 $\tau \ge \frac{\pi\hbar}{4E}$；在有限环境副本集的多副本记录信道中，若其余副本 $l \neq k$ 均满足单位模重叠 $\overline{o_l(i,j)}\,o_l(i,j) = 1$，而未逆转幸存副本 $k$ 满足 $o_k(i,j) \neq 1$（且 $\rho_{ij} \neq 0$），则仅在剔除副本 $k$ 后的其余副本上执行局域逆转必无法恢复非对角相干元 $\rho_{ij}$；$\mathbb{R}$ 或 $\mathbb{C}$ 上有限维内积空间 $V, Y$ 的可观测克雷洛夫子空间 $\mathcal{K}_m = \operatorname{span}\{(T^*)^k(C^* y) : k \le m,\, y \in Y\}$ 一旦满足 $\mathcal{K}_m = \mathcal{K}_{m+1}$，则对一切 $r \in \mathbb{N}$ 永久满足 $\mathcal{K}_{m+r} = \mathcal{K}_m$。
:::

::: proof
第 1 组由秩五格拉姆表示、双侧四元数等距同构、切比雪夫多项式双归纳及诱导群结合律给出；第 2 组由正交补分解 $x = P_M x + P_{M^\perp} x$、矩阵配方法 $(y + C^{-1}B^{\mathrm{H}}x)^{\mathrm{H}} C (y + C^{-1}B^{\mathrm{H}}x) \ge 0$ 与对角/非对角希尔伯特—施密特内积正交展开证得；第 3 组由光锥生成元方向极化恒等式与双曲函数平方差恒等式给出；第 4 组由富比尼—施图迪角三角不等式 $\frac{\pi}{2} = \theta_{\mathrm{FS}}(m_0,m_1) \le \theta_{\mathrm{FS}}(a,m_0)+\theta_{\mathrm{FS}}(a,m_1) \le \frac{2E\tau}{\hbar}$、单幸存重叠因子乘法非退化性及线性算子原像步进归纳证得。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch38-minkowski-epstein-horizon-literature title="闵可夫斯基度规、爱泼斯坦时空图、史瓦西—克鲁斯卡尔视界与记忆擦除文献及开放边界"}
**文献结果，未在本书形式化（兼列开放问题边界）。** 四维时空几何表述源于 H. Minkowski（1908），零光锥因果同构刚性参见 E. C. Zeeman（*J. Math. Phys.* **5**, 490–493, 1964）与 A. D. Alexandrov（1967）；将 $\Delta\tau^2 + \Delta x^2 = \Delta t^2$ 画作共享坐标钟下的欧氏圆弧分账（空间—固有时图）在相对论几何教学文献中参见 L. C. Epstein（*Relativity Visualized*, Insight Press, 1981），须与保持不定二次型 $\Delta t^2 - \Delta x^2$ 的物理惯性系非紧洛伦兹群 $\mathrm{SO}^+(1,3)$ 严格区分；球对称真空外解与视界坐标延拓见 K. Schwarzschild（1916）与 M. D. Kruskal（*Phys. Rev.* **119**, 1743–1745, 1960）；有限记忆擦除的热力学代价见 R. Landauer（1961）与 C. H. Bennett（1982），状态空间与线性注意力对 `KV-Cache` 的压缩对比见 A. Gu & T. Dao（2023）。从离散三元比较与观察者记忆窗口动力学严格导出 $3+1$ 维洛伦兹爱因斯坦场方程完整空间曲率分量及黑洞视界量子信息幺正恢复，仍属本书显式列出的未决开放问题（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）。
:::

::: {.example #ex-ch38-rational-spacetime-memory-audit title="定量核验：有理勾股时空分账、双曲助推恒等与双观察者正交记忆错位对账"}
我们在纯有理数域 $\mathbb{Q}$ 上对单段无标签圆弧的记忆分类与洛伦兹因子做零根号手工核验：

1. **五档有理半切参数 $u = m/n$ 下的圆周分账与双曲助推精确对账**：
   - 静止纯时态 $u = 0$（斜率比 $[p:q] = [0:1]$）：$v = \mathbf{0}$，$\frac{\Delta\tau}{\Delta t} = \mathbf{1}$，$\kappa_{\mathrm{time}} = \mathbf{1} = 1.0000$，$\kappa_{\mathrm{space}} = \mathbf{0} = 0.0000$，$\gamma = 1$；
   - 经典三四五勾股态 $u = \frac{1}{3}$（斜率比 $[p:q] = [3:4]$）：$v = \frac{2(1/3)}{1+1/9} = \mathbf{\frac{3}{5}} = 0.6000$，$\frac{\Delta\tau}{\Delta t} = \frac{1-1/9}{1+1/9} = \mathbf{\frac{4}{5}} = 0.8000$，窗内记忆时间份额 $\kappa_{\mathrm{time}} = \mathbf{\frac{16}{25}} = 0.6400$，窗外空间溢出份额 $\kappa_{\mathrm{space}} = \mathbf{\frac{9}{25}} = 0.3600$，总和 $\frac{16}{25} + \frac{9}{25} = \mathbf{1}$；对应双曲洛伦兹对 $(\gamma, \gamma v) = (\mathbf{\frac{5}{4}}, \mathbf{\frac{3}{4}})$，验证 $(\frac{5}{4})^2 - (\frac{3}{4})^2 = \frac{25 - 9}{16} = \mathbf{1}$！
   - 对偶四三五勾股态 $u = \frac{1}{2}$（斜率比 $[p:q] = [4:3]$）：$v = \mathbf{\frac{4}{5}} = 0.8000$，$\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{3}{5}} = 0.6000$，$\kappa_{\mathrm{time}} = \mathbf{\frac{9}{25}} = 0.3600$，$\kappa_{\mathrm{space}} = \mathbf{\frac{16}{25}} = 0.6400$，$\frac{9}{25} + \frac{16}{25} = \mathbf{1}$，双曲洛伦兹对 $(\gamma, \gamma v) = (\mathbf{\frac{5}{3}}, \mathbf{\frac{4}{3}})$ 满足 $\frac{25 - 16}{9} = \mathbf{1}$；
   - 高速有理态 $u = \frac{2}{3}$（斜率比 $[p:q] = [12:5]$，$5\text{–}12\text{–}13$ 勾股组）：$v = \mathbf{\frac{12}{13}}$（值 $\approx 0.9231$），$\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{5}{13}}$（值 $\approx 0.3846$），$\kappa_{\mathrm{time}} = \mathbf{\frac{25}{169}}$（值 $\approx 0.1479$），$\kappa_{\mathrm{space}} = \mathbf{\frac{144}{169}}$（值 $\approx 0.8521$），$\frac{25}{169} + \frac{144}{169} = \mathbf{1}$，双曲对 $(\gamma, \gamma v) = (\mathbf{\frac{13}{5}}, \mathbf{\frac{12}{5}})$ 满足 $\frac{169 - 144}{25} = \mathbf{1}$；
   - 光子零记忆极限 $u \to 1$（$M = 0$）：$v = \mathbf{1}$，$\frac{\Delta\tau}{\Delta t} = \mathbf{0}$，$\kappa_{\mathrm{time}} = \mathbf{0}$，$\kappa_{\mathrm{space}} = \mathbf{1}$；
2. **双观察者有理凯莱旋子错位核验**：
   取客观迁移态矢 $\psi = (0, 1, 0)^\top$，观察者 $A$ 的一维记忆基为 $u_A = (1, 0, 0)^\top$，观察者 $B$ 经有理凯莱旋子 $\boldsymbol{\sigma}_{AB} = (0, 0, \frac{1}{2})$（旋转矩阵 $\mathbf{R}(0,0,\frac{1}{2}) = \frac{1}{5}\bigl(\begin{smallmatrix}3 & -4 & 0\\ 4 & 3 & 0\\ 0 & 0 & 5\end{smallmatrix}\bigr)$）旋转得记忆基 $u_B = (\frac{3}{5}, \frac{4}{5}, 0)^\top$：对同一客观状态 $\psi$，$A$ 测得 $(\kappa_{\mathrm{time}}^A, \kappa_{\mathrm{space}}^A) = (\mathbf{0}, \mathbf{1})$（纯同时空间），而 $B$ 测得 $(\kappa_{\mathrm{time}}^B, \kappa_{\mathrm{space}}^B) = (\mathbf{\frac{16}{25}}, \mathbf{\frac{9}{25}})$（$64\%$ 历史时间 $+ 36\%$ 空间位移）；若改取绕 $\mathbf{k}$ 轴的 $90^\circ$ 有理旋子 $\boldsymbol{\sigma}_{AB} = (0, 0, 1)$（对应齐次整三元数 $(1, 0, 0, 1)$、旋转矩阵 $\mathbf{R}(0,0,1) = \bigl(\begin{smallmatrix}0 & -1 & 0\\ 1 & 0 & 0\\ 0 & 0 & 1\end{smallmatrix}\bigr)$，即 [§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md) 与交互舞台绕 $\mathbf{i}$ 轴作用在 $(y,z)$ 平面上的正交半转 $(1, 1, 0, 0)$ 在 $(x,y)$ 平面上的正交对应元）将 $u_A$ 转至 $u_B = (0, 1, 0)^\top$，则 $B$ 测得 $(\mathbf{1}, \mathbf{0})$（$100\%$ 纯时间历史）。
:::

---

## 38.12.6 记忆窗分辨下界、双窗组合与原生门有理制备补充分析 {#sec-ch38-12-6}

本小节收束围绕观察者记忆窗分类模型展开的几组定量补充结论，包括无标签读数下的最坏分辨界、有理双窗次序定理、原生双侧门下的数论制备判据、双窗投影近似误差与有理辅助维数锐界，以及由累计固有时钟史反演空间速率的最坏误差律。

### 无标签探针分辨、三臂实验与有理双窗次序 {#sec-ch38-12-window-resolution-and-order}

把窗内和窗外接到两盏相同的灯，读出亮度，再拿掉灯的标签。实平面上，记忆窗的轴向为 $\alpha$，输入的方位为 $\phi$，较暗的灯给出 $m_\alpha(\phi)=\min\{\cos^2(\phi-\alpha),\sin^2(\phi-\alpha)\}$。转动输入 $90^\circ$ 只会交换两灯。即使转动 $45^\circ$，也有两扇不同的窗在两次观察中都给出相同结果。例如轴向分别取 $-\pi/16$ 和 $\pi/16$，在 $\phi=0$ 和 $\phi=\pi/4$ 都无法辨别它们。改在 $\phi=\pi/8$ 复测，这对窗给出的较小份额分别为 $\sin^2(3\pi/16)$ 和 $\sin^2(\pi/16)$。

对平面的暗灯读数，这个 $22.5^\circ$ 间隔使两次观察的最坏分辨能力达到最大。设两扇窗在允许交换正交补后相差 $h\in[0,\pi/4]$，以 $s=\sin h$ 衡量距离。只要两次输入的相对方位是 $\pi/8$，两次较暗读数中至少有一次相差 $s\sin(\pi/8)$ 或更多。取窗轴 $-\pi/16$ 与 $3\pi/16$ 就能达到等号。若用第一个正零点纵坐标 $\gamma_1$ 的归一化相位驱动平面探针，$\phi=\gamma_1 t$，那么两次采样的最短最优对数时间间隔为 $\pi/(8\gamma_1)\approx0.02778257644$。这里的误差系数对应这个平面实验；把互补的读数命名为空间和时间仍属于本节的观察者模型。

探针再多也有上限（`手工推导`）。事先固定 $n$ 个探针角 $\phi_1, \dots, \phi_n$，把它们在长 $\pi/4$ 的圆周 $\mathbb{R}/\tfrac{\pi}{4}\mathbb{Z}$ 上标出，记最长空弧的长度为 $G$（全部重合时 $G = \pi/4$）。对一切窗对，最大读数差与窗距 $s$ 之比的下确界恰为

$$
C \;=\; \sin\Bigl(\frac{\pi}{4} - G\Bigr) \;\le\; \sin\frac{(n-1)\pi}{4n},
$$

取等当且仅当各探针在该圆周上是 $n$ 个等距的不同点。最佳间隔于是为 $45^\circ/n$：两次 $22.5^\circ$，得 $\sin(\pi/8)$；三次 $15^\circ$，得 $1/2$。这个常数随 $n$ 严格递增趋于 $\sqrt2/2$，有限次探测永远达不到。两次读数能分开一切窗对，当且仅当两角之差不是 $45^\circ$ 的整数倍。

证明只看一对窗。设两窗轴向相差 $0 < h \le \pi/4$、中点为 $c$，令 $x = \phi - c$，由 $m_\alpha(\phi) = \tfrac12\bigl(1 - \lvert\cos2(\phi - \alpha)\rvert\bigr)$ 得读数差为 $\min\{\sin h\,\lvert\sin2x\rvert,\ \cos h\,\lvert\cos2x\rvert\}$。因 $\cos h \ge \sin h$，它至少是 $\sin h\,\sin(2\operatorname{dist}(x, \tfrac{\pi}{4}\mathbb{Z}))$，$h = \pi/4$ 时取等。余下只需选 $c$，使它到最远探针的距离最小：这段最小距离是 $\tfrac12(\tfrac{\pi}{4} - G)$，在最长空弧中点的对径点取到，而 $G \ge \pi/(4n)$。把探针转 $45^\circ$，只是让相距 $45^\circ$ 的最难窗对互换读数，所以对最坏情形毫无增益。若各读数误差至多为 $\varepsilon$ 且 $C > 0$，与数据相容的两窗满足 $s \le 2\varepsilon/C$。以 $\phi = \omega t$ 驱动时，最优的 $n$ 次读数至少历时 $(n-1)\pi/(4n\omega)$，上面的 $\pi/(8\gamma_1)$ 即 $n = 2$ 的情形。把窗轴写成双倍角的单位向量，$C$ 就是平面实相位恢复限于单位信号、以最大读数差计量时的下利普希茨常数；平方和度量下的稳定性与等距框架见 Y. Xia, Z. Xu & Z. Xu, *Stability in Phase Retrieval: Characterizing Condition Numbers and the Optimal Vector Set*, [arXiv:2404.07515](https://arxiv.org/abs/2404.07515)（`文献结果，未在本书形式化`）。

**保留安装标签的三臂实验（模型分析与手工推导）。** 沿[八分球](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#sec-ch30-7-2)从 $e_1$ 直达 $e_3$ 或经 $e_2$ 折行。连同径向一起输运，向量 $(x,y,z)$ 分别变为 $(-z,y,x)$ 和 $(-y,-z,x)$。两路的记忆份额均为 $x^2$，横向两坐标的平方恰好交换。在静态球面与时间的直积度规中，设一段边的光行时间为 $b$，折行以 $3c/5$ 匀速走两段，直达先等待 $9b/4$ 再以 $12c/13$ 走一段。两路到达时间同为 $10b/3$，钟上固有时间同为 $8b/3$。

备三个归一化探针 $A,B,C$，每组共享 $U\sim\mathrm{Uniform}[0,1]$，记 $r=U^2$、$q=1-r$。各臂方位角取 $(S+T+K+\beta+a,S-T,S)$，其中在给定 $U,K$ 后 $S,T$ 独立均匀，$\beta$ 是两路共用的未知固定安装原点，$a$ 是实验者在 $A$ 臂选取的安装偏角。给定探针后独立抽取坐标平方读数，每次记忆命中概率为 $r$，横向两种命中的概率为 $q(1\pm\cos2\theta)/2$。每组在三臂各抽 $(2,2,4)$ 次，记录各臂三种命中次数及安装标签，允许同时交换 $A,B$ 的横向标签并独立交换 $C$ 的横向标签。参考制备保留同一共享纬度，改用三个条件独立的均匀方位角。

记 $Z=e^{2iK}$、$M_j=\mathbb E[q^4r^j Z]$、$N=\mathbb E[q^8Z^2]$。当 $M_0=\cdots=M_3=0$ 时，展开八次命中的概率并对 $S,T$ 积分，只余频率 $(h,h,-2h)$ 中的 $h=\pm1,\pm2$。令 $m=|\operatorname{Re}(e^{2i(\beta+a)}M_4)|$、$n=|\operatorname{Re}(e^{4i(\beta+a)}N)|$，单一安装下相对参考的总体总变差（概率差绝对值之和的一半）为

$$
\begin{aligned}
 F(m,n)={}&\tfrac{61}{8}m+\tfrac{3}{1024}n
 +\max(\tfrac{7}{128}m,\tfrac{n}{8192})\\
 &+\max(\tfrac{m}{32},\tfrac{n}{2048})
 +\max(\tfrac{3m}{128},\tfrac{3n}{8192}).
\end{aligned}
$$

系数可由一次抽取的 Laurent 因子直接算出。记 $t=e^{2i\theta}$，一次记忆命中贡献 $r$，横向符号 $\sigma=\pm1$ 贡献 $q(2+\sigma(t+t^{-1}))/4$。逐臂展开乘积，合并同一计数及允许换标的结果。给定 $z$ 次记忆命中，一次谐波的径向权重在四个平衡条件下为 $(-1)^{4-z}M_4$，二次谐波须八次全为横向命中。仅含一种谐波的记录分别给出 $61m/8$ 和 $3n/1024$。其余六个记录成三对，每对两项的一次谐波系数相反、二次谐波系数相同。取绝对值再求半和即得三个最大值项。

独立于制备在 $a=0,\Delta$ 等概率选取安装，并保留安装标签。对任意安装原点，两个安装的总变差平均至少为 $F(|M_4|,|N|)\min(|\sin2\Delta|,|\sin4\Delta|)/2$。此界对所有所述制备的最坏情形可达。下段的多项式制备给出纯一次谐波。另取与 $r$ 独立的 $Z=\pm e^{i\psi}$，两符号各半，即得纯二次谐波。选取使对应正弦较小的纯模，再调 $\psi$ 令第一个安装的投影为零。两种谐波共同决定最佳间隔 $30^\circ$ 或 $60^\circ$（模 $90^\circ$），比例为 $\sqrt3/4$。前面的 $22.5^\circ$ 在此实验中给出 $\sqrt2/4$。若只辨认两条路线，$A$ 臂折行使 $Z$ 变号，故只读奇次谐波即可，最佳间隔为 $45^\circ$，比例为 $1/2$。

取 $f(r)=(5-340r+3230r^2-9044r^3+7429r^4)/20048$。令 $Z=\pm e^{i\psi}$ 的条件概率为 $(1\pm f(r))/4$，令 $Z=\pm i e^{i\psi}$ 各占 $1/4$。各项系数的绝对值之和为一，故 $|f(r)|\le1$。用 $\mathbb E[r^j q^k]=\sum_{i=0}^k(-1)^i\binom{k}{i}/(2(i+j)+1)$ 逐项积分，得到 $N=M_0=\cdots=M_3=0$、$M_4=\kappa e^{i\psi}$，其中 $\kappa=131072/2096515245825$。取 $\beta=0$、$\psi=60^\circ$、$\Delta=30^\circ$，两种安装的实投影恰为 $\kappa/2$ 和 $-\kappa/2$。各自相对参考的总变差均为 $1024/4235384335$，若抹去安装标签，混合分布却与参考完全相同。

再按解析重数在 $0<\gamma\le H$ 的正零点中等概率取一个共享纵坐标，独立于上述制备，在各臂方位角上分别加 $\gamma\log k_A,\gamma\log k_B,\gamma\log k_C$。由 [@conj-riemann-hypothesis] 取 $\rho=1/2+i\gamma$，记 $A_X(H)=\mathbb E X^{\rho-1/2}$。于是 $M_4,N$ 分别乘上 $A_X(H),A_{X^2}(H)$，其中 $X=(k_Ak_B/k_C^2)^2$。例如 $(k_A,k_B,k_C)=(2,16,4)$ 给出 $X=4$、$X^2=16$。此处按 $N(H)=\#\{0<\gamma\le H\}$（含重数）归一化，$k_A,k_B,k_C$ 固定为正数。在本例固定的 $Y=4,16$，兰道主项含冯·芒戈尔特函数 $\Lambda(Y)=\log2$。由固定频率兰道和及零点计数，令 $L_H=\log(H/(2\pi))-1$，两乘子的主项分别为 $-\log2/(2L_H)$ 和 $-\log2/(4L_H)$，误差均为 $O(\log H/H)$。这里的角度结论属于指定的总体概率律，从有限样本辨认路径还需控制读数误差。

::: {.example #ex-ch38-positive-spectrum-four-reads title="四次读数分辨两扇记忆窗"}
在复二维空间中，一扇秩一窗由单位布洛赫向量 $x$ 表示。交换两盏灯的标签会把 $x$ 换成 $-x$。在对数时间 $0,h,2h,3h$ 各制备一次探针，记录较暗灯的份额 $m_x(t)=(1-|a(t)\cdot x|)/2$。固定轴向分量 $3/5$，让黎曼零点的正纵坐标 $\gamma$ 驱动横向相位。由 [@conj-riemann-hypothesis]，将零点按重数计入。给定非负归一化权 $w_\gamma$，制备的布洛赫向量为

$$
F(t)=\sum_{\gamma>0}w_\gamma e^{i\gamma t},\qquad
a(t)=\bigl(\tfrac45\operatorname{Re}F(t),\tfrac45\operatorname{Im}F(t),\tfrac35\bigr).
$$

对两扇窗，取四个读数差的绝对值中的最大值，除以允许交换两灯后窗的距离 $\tfrac12\min(\lVert x-y\rVert,\lVert x+y\rVert)$。让 $y\ne\pm x$ 遍历所有不同的窗对，这个比值的下确界 $K(h)$ 衡量最难分辨的一对。

先让前两个正纵坐标 $\gamma_1,\gamma_2$ 各占一半权重。$h\downarrow0$ 时，$K(h)/h^2$ 趋于 $3(\gamma_1^2+\gamma_2^2)/50\approx38.50299632$。若改用全部正纵坐标，取 $w_\gamma=1/[W(\gamma^2+1/4)]$，其中 $W=1+\gamma_{\rm E}/2-\log(4\pi)/2$，$\gamma_{\rm E}$ 为欧拉常数，则同一组四次读数满足

$$
K(h)\sim\frac{3(3\log3-4\log2)}{100W}\,h
       \approx 0.67966930\,h .
$$

两个零点的相位平均在原点光滑。完整正谱的高频尾部使 $1-\operatorname{Re}F(t)$ 的首项变为 $t\log(1/t)/(4W)$。四个采样位置共用的线性变化消去后，四点相对直线的偏离决定最难分辨的窗对。因此在短时间距下，把间隔减半，两零点实验的最小读数差相对于窗距约缩至四分之一，全正谱实验则约缩至一半。
:::

让同一条有理射线依次通过两扇窗，再交换窗的次序。在有限维有理坐标空间内，设两窗分别投到非正交有理向量所张成的直线。记其方向向量为 $u,v$，并令 $A=u\cdot u$、$B=v\cdot v$、$k=u\cdot v$。以输入 $x$ 的平方长度归一化，记先过 $u$ 再过 $v$ 的保留能量为 $E_{uv}(x)$。

::: {.theorem #thm-rational-window-order-tie title="有理双窗的正能量同读" lean="D5/S3/Geometry/Distances/RationalWindowOrder.rational_order"}
对每个非零有理输入 $x$，

$$
E_{uv}(x)-E_{vu}(x)=\frac{k^2}{AB(x\cdot x)}
\left(\frac{(u\cdot x)^2}{A}-\frac{(v\cdot x)^2}{B}\right).
$$

存在使两次序保留相同正能量的有理输入，当且仅当 $A/B$ 是有理数的平方。
:::

::: proof
第一次投影得到 $(u\cdot x)u/A$，再投到 $v$ 得到 $k(u\cdot x)v/(AB)$。对其长度取平方，除以 $x\cdot x$，再减去交换次序后的结果，便得上式。正能量同读要求 $(u\cdot x)^2/(v\cdot x)^2=A/B$。反之，若有理数 $q$ 满足 $q^2=A/B$，取其符号使 $qk>0$。有理向量 $x=u+qv$ 满足 $u\cdot x=q(v\cdot x)=A+qk>0$，故两次序同读且能量为正。完整证明由 Lean 内核检查。
:::

取锚窗 $u=(1,0)$ 和半步窗 $v=(1,1)$。这时 $A/B=1/2$，实平面中的两条同读线斜率为 $-1\pm\sqrt2$，每条有理输入射线都能区分次序。用互素整数 $(a,b)$ 代表射线，以 $a^2+b^2$ 为其高度。下界给出高度有上限时最坏情形的分辨精度保证。

::: {.theorem #thm-rational-window-half-step title="半步窗的高度锐界" lean="D5/S3/Geometry/Distances/RationalWindowOrder.sharp_half_step"}
取非零整数输入 $(a,b)$，记 $H=a^2+b^2$。两次序的能量差绝对值至少为 $1/(4H)$。从 $(1,0)$ 出发迭代 $(a,b)\mapsto(2a+b,a)$，所得各对坐标互素，高度无界，并且每步都达到等号，有符号差依次正负交替。
:::

::: proof
此时有符号差为 $(a^2-2ab-b^2)/(4H)$。有理射线不会落在两条同读线上，故分子是非零整数。把递推代入后，分子恰好变号，而 $\gcd(2a+b,a)=\gcd(b,a)$。从 $(1,0)$ 起第一坐标每步至少翻倍，高度无界，分子则在 $1$ 与 $-1$ 间交替。完整证明由 Lean 内核检查。
:::

前三个高度 $1,5,29$ 分别给出能量差 $1/4,-1/20,1/116$。高度取这些值或递推的任一后续值时，即使允许使用高度更低的射线，也得不到更小的绝对差。

**从钟史反演空间速率（手工推导）。** 在共同坐标钟下，取两条值域在 $[p,q]$ 内的无量纲速率曲线，其中 $0\le p\le q<1$。两路在起点同速，在终点也同速。设 $A>0$，两条曲线均为 $A$-Lipschitz，等价地，均绝对连续且几乎处处满足 $|u_i'|\le A$。若 $A=0$，共同起始速率使两条曲线完全重合。令 $h=\|u_1-u_0\|_\infty$、$m=p+h/2$，并记钟亏率 $F(u)=1-\sqrt{1-u^2}$。两条累计固有时曲线的最大绝对差至少为

$$
C_p(h)=\frac{1}{2A}\int_0^h [F(m+r/2)-F(m-r/2)]\,dr.
$$

在最大速差时刻的两侧，速率包络迫使累计钟差至少变化 $2C_p(h)$。若 $T\ge4h/A$，可用三个交替的三角速差脉冲与共同斜坡，使最大钟差等于 $C_p(h)$，同时保持两路等长、同终钟且起止速率均为 $p$：主脉冲高 $h$、中心速率 $m$，两侧脉冲各高 $h/\sqrt2$，中心速率从 $m$ 上移 $\delta$ 以配平钟差。$F^{\prime}$ 递增且凸，故可取 $0\le\delta\le\tfrac12(1-\tfrac1{\sqrt2})h$ 而速率不越过 $p+h$，全程用时 $[(2+\sqrt2)h+4\delta]/A\le4h/A$，余下时间以速率 $p$ 同行。两条候选若都在累计误差 $\eta$ 内拟合同一记录，须满足 $C_p(h)\le2\eta$。当 $p=0$ 时，$C_0(h)=h^3/(8A)+O(h^5/A)$。固定 $p>0$ 时，首项为 $ph^2/(4A\sqrt{1-p^2})$。因此允许静止会把最坏速率反演的误差阶从平方根变成立方根。这个读数条件也适用于 [§29.5.1 的两条正交路径](ch34-s04-infinitesimal-trihedron.md#sec-ch34-4-1) 所用的超静态圆球时钟。

### 原生双侧门下的有理制备 {#sec-ch38-12-memory-native-overlap}

**有限门与投影模型。** 对非零有理四元数 $v$，记原生门像的有向重叠为 $s_G(v)=\langle v,Gv\rangle/\langle v,v\rangle$。无向直线的夹角余弦为 $c=|s_G(v)|$。取 [§38.18.3](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3) 的共轭门 $G(v)=ava^*$，其中 $a=(1+i+j+k)/2$。它逐点固定由正交基 $1,i+j+k$ 张成的平面，两基向量平方长度为 $1,3$。另一平面的正交基为 $i-j,i+j-2k$，平方长度为 $2,6$。该平面上的旋转周期为三且无非零不动矢，所以 $G$ 的对称部分为 $-I/2$。

两组基坐标记为 $(u_1,u_2)$ 与 $(w_1,w_2)$。有向重叠为 $(U-W)/(U+2W)$，其中 $U=u_1^2+3u_2^2$、$W=w_1^2+3w_2^2$。当 $-1/2<s<1$ 时，精确制备的充要条件是 $s$ 为有理数且

$$
\frac{1-s}{1+2s}\in N_{\mathbb Q(\sqrt{-3})/\mathbb Q}\bigl(\mathbb Q(\sqrt{-3})^\times\bigr).
$$

该比值为 $W/U$，即二次域中一个商的范数。反向取 $U=1$，用具有所需范数的元素给出 $W$。范数条件等价于每个素数 $p\equiv2\pmod3$ 处的赋值为偶数。这些素数惰性分解，只贡献偶指数。分歧素数 $3$ 有范数为 $3$ 的生成元。在欧氏 Eisenstein 整数环中，每个分裂素数 $p\equiv1\pmod3$ 的上方有范数为 $p$ 的生成元。乘积及倒数给出充分性。两个端点重叠各取一侧平面即可达到。

64 个单门皆服从同一判据。有理四元数的左右乘法是相似变换，保持归一化重叠，同时可分别共轭两侧因子。若两个有理纯部 $A,B$ 平方长度相同且 $A+B\ne0$，则 $t=A+B$ 满足 $tB=At$。若 $A+B=0$，可取与 $A$ 正交的非零有理纯四元数 $t$，同样满足该恒等式。因此每个单门的两侧因子都可分别送到 $a$。

对于 [§38.18.4](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4) 的全字作用群，高夹角余弦 $\sqrt3/2<c<1$ 可达到，当且仅当 $c$ 为有理数且下列至少一项成立。

$$
\frac{1-c}{1+c}\in N_{\mathbb Q(i)/\mathbb Q}\bigl(\mathbb Q(i)^\times\bigr),\qquad
\frac{1-c}{1+2c}\in N_{\mathbb Q(\sqrt{-3})/\mathbb Q}\bigl(\mathbb Q(\sqrt{-3})^\times\bigr).
$$

设两因子角为 $\alpha,\beta$，将虚轴分别对到 $i$。在 $z_1+z_2j$ 坐标中，两平面的转角为 $\alpha-\beta$ 和 $\alpha+\beta$，有向重叠介于二者的余弦之间。标量因子给出常值模。一个纯因子与一个半标量因子的余弦模均为 $\sqrt3/2$。两个半标量因子在选定有向符号后给出 Eisenstein 判据。两个纯因子经有理相似化为 $i$ 的共轭作用，不动平面与变号平面的范数型均为 $x^2+y^2$，平方范数之比即 $(1-c)/(1+c)$。Gaussian 范数条件是在每个素数 $p\equiv3\pmod4$ 处的赋值为偶数。恒等字达到重叠 $c=1$。

当 $c=15/16$ 时，两项比值为 $1/31$ 和 $1/46$。惰性素数 $31$ 与 $2$ 分别阻止两项成为所需范数。对临界线 Cayley 重叠 $c=2\gamma/\sqrt{1+4\gamma^2}$，该例对应模型输入 $\gamma=15/(2\sqrt{31})$。将判据用于实际零点高度时，需验证 $c$ 为有理数及相应范数赋值，其中 $c$ 有理蕴含 $\gamma^2\in\mathbb Q$。

### 单个正交记忆窗与连续两个记忆窗 {#sec-ch38-12-memory-window-composition}

以下为手工推导结果。在实有限维内积空间取两个记忆窗的正交投影 $P,Q$。取单窗正交投影 $R=R^\top=R^2$，对同一单位输入比较其保留能量 $\|Rx\|^2$ 与双窗保留能量 $\|QPx\|^2$。对所有输入相等当且仅当 $R=PQP$。记 $T=PQP$，则 $T-T^2=[(I-P)QP]^\top[(I-P)QP]$，因此 $T$ 是投影当且仅当 $PQ=QP$。此时 $R=PQ$ 投影到两窗交集，两个向量读数也相等。

在实正交投影 $R=R^\top=R^2$ 中，最佳一致能量误差为

$$
\inf_R\|PQP-R\|_{\rm op}
=\max_{\lambda\in\sigma(PQP)}\min(\lambda,1-\lambda)
=\frac{1-\sqrt{1-4\|PQ-QP\|_{\rm op}^2}}2.
$$

按 $1/2$ 截断 $PQP$ 的谱即达到按特征值的误差。若 $Tu=\lambda u$ 且 $\|u\|=1$，则任一候选投影 $R$ 都满足 $\|(T-R)u\|^2=(1-\lambda)^2\|Ru\|^2+\lambda^2\|(I-R)u\|^2\ge\min(\lambda,1-\lambda)^2$。对 $\lambda$ 取最大值即得下界。在 $\operatorname{ran}P\oplus\ker P$ 中，对易子的非对角块是 $PQ(I-P)$ 及其负转置，故其范数平方等于 $\|T-T^2\|_{\rm op}$，得到最后一个等式。

对平面两条实射线的单位生成元 $u,v$，选符号使 $c=u^\top v\ge0$，记 $s=\sqrt{1-c^2}$。向量读数在实正交投影 $R=R^\top=R^2$ 上的下确界满足 $\inf_R\|QP-R\|_{\rm op}=\min\{c,\sqrt{(1-c)(1+s)/2}\}$。零投影达到 $c$。对秩一候选 $ww^\top$，记 $x=w^\top(QP+PQ)w/2$，误差矩阵的 Frobenius 范数平方为 $c^2+1-2x$，行列式为 $x-c^2$。于是其最大奇异值平方为 $(c^2+1-2x+\sqrt{(1-c^2)(1+3c^2-4x)})/2$，随 $x$ 递减。角平分线在 $c(1+c)/2$ 取到 $x$ 的最大值，给出第二项。恒等投影在 $\ker P$ 上误差至少为一。两项在 $c=3/5$ 并列。夹角 $\theta$ 趋零时，向量误差为 $\theta/2+O(\theta^2)$，能量误差为 $\theta^2+O(\theta^4)$。各秩的有理投影稠密，所以限制 $R$ 的系数为有理数时下确界相同。$c=3/5$ 的有理生成元 $(1,0),(3/5,4/5)$ 有有理角平分线 $(2,1)$。

将输入限制在子空间 $K$，单个投影能复现向量读数 $M=QP|_K$ 的充要条件是对所有 $x\in K$，$x-Mx$ 与 $M(K)$ 正交。此时投影到 $M(K)$ 即可。只读能量时，令 $A=P_KPQP|_K$。在 $K\oplus L$ 上存在压缩为 $A$ 的实正交投影 $R=R^\top=R^2$，当且仅当存在 $B:L\to K$ 使 $A(I-A)=BB^\top$。必要性来自幂等矩阵的左上块。记 $A^+$ 为 $A$ 的 Moore–Penrose 伪逆。为证充分性，取

$$
R=\begin{pmatrix}A&B\\B^\top&B^\top A^+ B\end{pmatrix}.
$$

令 $V=\binom{A^{1/2}}{B^\top(A^+)^{1/2}}$，则 $R=VV^\top$。由 $BB^\top=A(I-A)$，$V^\top V$ 是到 $\operatorname{ran}A$ 的投影，故 $R$ 幂等。实数辅助空间最小维数是缺陷矩阵秩。讨论有理实现时，在 $K\oplus L$ 中固定标准正交坐标，假设 $A$ 的元素有理，并要求 $R$ 在这些坐标中的元素有理。由有理满秩分解得 $A^+$ 也有理，此时最小辅助维数等于有理 Gram 因子的最少列数。有理 $LDL^\top$ 分解将缺陷矩阵化为正有理主元。对正整数 $a,b$ 所给的主元 $a/b$，把 $ab$ 写成四个整数平方之和，再除以 $b^2$，可知每个主元至多用四列。$A=1/8$ 时四列一列也不能少：此时 $A(I-A)=7/64$，可用 $(2,1,1,1)/8$ 的四个有理平方表示；若能用三个平方表示，乘以 $8^2$ 后 $7$ 就是三个有理平方之和，而三个有理平方之和能表示的自然数恰是不具有 $4^a(8b+7)$ 形式的那些（[`rational_ternary_iff`](lean:D5/S3/QuadraticForms/LegendreThreeSquares.rational_ternary_iff)，`LEAN ✓`），这是不可能的。先投影到 $e_1$，再投影到有理射线 $(1,2,1,1,1)$，即在首坐标射线得到 $1/8$ 的能量（参见 [§23.5.1.1 四平方计数](ch23-s05-quaternion-diophantine-skeleton.md#sec-ch23-5-1-lipschitz-hurwitz-jacobi)）。

::: {.theorem #thm-ch38-window-compression-gram title="投影压缩与缺陷矩阵的 Gram 因子" lean="D5/S3/ObserverMemory/Dynamics/RationalCompressionDilation.RationalCompressionDilation.compression_gram_iff D5/S3/ObserverMemory/Dynamics/RationalCompressionDilation.RationalCompressionDilation.real_projection_dimension"}
设 $A$ 是线性有序域上以有限集合 $I$ 编号的对称矩阵。对任一有限辅助指标集 $J$，在 $I$ 与 $J$ 的不交和上存在以 $A$ 为 $I\times I$ 块的对称幂等矩阵，当且仅当存在 $I\times J$ 矩阵 $B$ 使 $BB^\top=A(1-A)$。在实数域上，若正半定序下 $0\le A\le 1$，则辅助维数为 $n$ 的扩张存在，当且仅当 $\operatorname{rank}(A(1-A))\le n$。
:::

::: {.proof}
幂等条件的左上块给出 Gram 因子。反过来，利用对称压缩的反身广义逆补全其余矩阵块。在实数域上，谱分解构造的 Gram 因子所用的列数等于正半定缺陷矩阵的秩。完整证明由 Lean 内核检查。
:::

### 有理辅助维数的准确最坏上界 {#sec-ch38-12-rational-memory-overhead}

手工推导表明，记 $r=\operatorname{rank}(A(I-A))>0$，最小有理辅助维数至多为 $r+3$，且每个正秩都可达到这个上界。在缺陷的有理 $LDL^\top$ 分解中，设正对角部分为 $r$ 阶矩阵 $H$。二次型 $\langle1\rangle^{r+3}\oplus(-H)$ 的签名为 $(r+3,r)$。Meyer 定理保证维数至少五的不定有理二次型有非零有理各向同性向量。每去掉一个有理双曲平面，剩余签名为 $(r+3-j,r-j)$，最后一次之前恰为 $(4,1)$。这 $r$ 条两两正交的各向同性方向张成一个子空间。它到负分量的投影是单射，因为正分量没有非零各向同性向量。因此该子空间是有理线性映射 $J$ 的图，满足 $J^\top J=H$，进而给出列数至多 $r+3$ 的缺陷有理 Gram 因子。

取 $r$ 阶 $A=\operatorname{diag}(1/2,\ldots,1/2,1/8)$，则缺陷为 $\operatorname{diag}(1/4,\ldots,1/4,7/64)$，下面的定理说明它恰需 $r+3$ 维。该 $A$ 由双窗块直和产生。对各 $1/2$ 块先作坐标投影，再投影到 $(1,1)$。末块的第二个投影取射线 $(1,2,1,1,1)$。

::: {.theorem #thm-ch38-window-rational-sharp-family title="有理对角矩阵族的精确辅助维数" lean="D5/S3/ObserverMemory/Dynamics/RationalCompressionDilation.RationalCompressionDilation.sharp_projection_dimension"}
对任意 $m,n\in\mathbb N$，设 $A$ 是 $(m+1)\times(m+1)$ 有理对角矩阵，前 $m$ 个对角元素是 $1/2$，末项是 $1/8$。存在以 $A$ 为左上块、辅助维数为 $n$ 的有理对称幂等矩阵，当且仅当 $m+4\le n$。
:::

::: {.proof}
投影判据将问题化为对角缺陷矩阵的 Gram 分解。前 $m$ 行缩放为单位向量后，可用有理反射把它们送到坐标向量。末行还需四个坐标，因为 $7/64$ 可以写成四个有理平方之和，却无法写成三个有理平方之和。完整证明由 Lean 内核检查。
:::

这只定出最坏情形。给定一个 $A$，究竟要在 $r$ 之外多付几维？一个对角元 $1/8$ 要多付三维，四个并排又要多付几维？

::: {.remark #rem-ch38-rational-gram-coordinates title="一个格拉姆矩阵恰需几个有理坐标（手工推导）"}
设 $G$ 是秩 $r>0$ 的有理半正定矩阵，$a_1,\dots,a_r$ 是它的有理 $LDL^\top$ 分解中的正主元，$d=a_1\cdots a_r$。对素数 $p$ 与非零有理数 $a,b$，若 $ax^2+by^2=1$ 在 $p$ 进数域 $\mathbb Q_p$ 中有解，记希尔伯特符号 $(a,b)_p=1$，否则记 $(a,b)_p=-1$。令 $T$ 为满足 $(d,-1)_p\prod_{i<j}(a_i,a_j)_p=-1$ 的素数 $p$ 的集合，它总是有限集。存在 $n$ 列的有理矩阵 $X$ 使 $G=XX^\top$，当且仅当 $n\ge r+e$，其中 $e$ 由以下四种情形确定。

- $e=0$：$T$ 为空，$d$ 是有理数的平方。
- $e=1$：$T$ 为空，$d$ 不是有理数的平方。
- $e=2$：$T$ 非空，且 $-d$ 在每个 $p\in T$ 处都不是 $\mathbb Q_p$ 中的平方。
- $e=3$：$-d$ 在某个 $p\in T$ 处是 $\mathbb Q_p$ 中的平方。

四种情形在每个秩 $r\ge1$ 都出现。若有理对称矩阵 $A$ 满足 $0\le A\le I$ 且不是投影，取 $G=A(I-A)$，则 $r+e$ 就是 $A$ 的最小有理辅助维数。特别地，当 $A$ 是由 $k\ge0$ 个 $1/2$ 与 $\ell\ge1$ 个 $1/8$ 组成的对角矩阵时，它等于 $k+4\lceil\ell/4\rceil$；上面的定理是 $\ell=1$ 的情形。
:::

证明的想法是看补空间。$n$ 列的有理因子就是把 $G$ 的二次型等距放进 $\mathbb Q^n$，它的 $n-r$ 维正交补因此有两样东西早已定死：行列式模平方为 $d$，希尔伯特符号之积恰在 $T$ 中为 $-1$。零维的补空间要求 $d$ 为平方且 $T$ 为空，一维仍要求 $T$ 为空，二维只在 $-d$ 为局部平方处要求符号之积为 $1$，三维起再无限制；哈塞—闵可夫斯基定理保证这些条件也充分。

一阶的 $A=1/2,1/3,1/4,1/8$ 依次走遍四档：缺陷 $1/4,2/9,3/16,7/64$ 最少要写成一、二、三、四个有理平方之和（$2/9$ 不是平方，$3$ 不是两个有理平方之和）。末项给出 $T=\{2,7\}$，而 $-7\equiv1\pmod8$ 是 $2$ 进平方，故 $e=3$。四个 $1/8$ 并排却一维也不多付：把 $(2,-1,-1,-1)$、$(1,2,-1,1)$、$(1,1,2,-1)$、$(1,-1,1,2)$ 各除以 $8$，四行两两正交，长度平方都是 $7/64$。于是一、二、三、四个 $1/8$ 依次多付三、二、一、零维。障碍属于全体输入方向，不能逐个相加。

多付的维数只为“精确”与“有理”而付：用实数坐标，或只求任意精度的近似，$r$ 维就够（见[本节末小节](#sec-ch38-12-memory-window-budget)）。若 $G$ 只须定到一个正有理倍数，还可能更省：长度平方为 $1$ 与 $3$ 的一对正交有理向量要四个坐标，长度平方同乘以 $2$ 后，$(1,1,0)$ 与 $(1,-1,2)$ 只用三个。秩二且倍数可选时，最少坐标数只会是二、三或五（`手工推导`）。乘以 $\lambda>0$ 不改变 $d$ 的平方类，只把定义 $T$ 的那个乘积在每个 $p$ 处乘以 $(\lambda,-d)_p$。$-d$ 是 $\mathbb Q_p$ 中的平方时，这个因子恒为 $1$，所以 $e=3$ 消不掉。其余情形总有一个 $\lambda$ 使 $T$ 变空，$e$ 便是 $0$ 或 $1$。因此[附录 J.7 的表](appendix-j-s07-klein64-preparation-rank-sampling.md#prop-ch39-klein64-payload-multiplicity)中三、四两行相同。

判据只断言因子存在，不直接给出 $X$。它实质上是经典的，可由局部与整体的表示定理推出（O. T. O'Meara, *Introduction to Quadratic Forms*, Springer, 1963，定理 63:21 与 66:3，[doi:10.1007/978-3-642-62031-7](https://doi.org/10.1007/978-3-642-62031-7)）；上界 $r+3$ 见 L. J. Mordell, *On the Representation of a Binary Quadratic Form as a Sum of Squares of Linear Forms*, *Math. Z.* **35**, 1–15, 1932，[doi:10.1007/BF01186544](https://doi.org/10.1007/BF01186544)（均为`文献结果，未在本书形式化`）。这个上界不能改进，见 C. Ko, *Note on the Representation of a Quadratic Form as a Sum of Squares of Linear Forms*, *Quart. J. Math.* **9**, 32–33, 1938，[doi:10.1093/qmath/os-9.1.32](https://doi.org/10.1093/qmath/os-9.1.32)；上面的 [@thm-ch38-window-rational-sharp-family] 也在每个秩给出一例。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2af907c0c87c9a8f1c58bc3206773040143d7618/experiments/quantum-geometry/ch38-structure-theorems/rational-gram-coordinates.md)

### 原生门字的最小深度与均匀转移谱 {#sec-ch38-12-memory-native-uniform-gate-walk}

**均匀门模型。** 每一步独立、等概率地从 §38.18 的 64 个双侧字母取一个。两侧因子在 24 个 Hurwitz 单位上做独立游走，每步均匀选取一个实部为 $1/2$ 的单位相乘。签名作用商识别两因子同时取负。射影作用商允许每侧独立取负。

**深度与谱（手工推导）。** 单侧两字有序分解数在 $1$ 处为 $8$，在 $-1$ 处为 $0$，每个纯坐标单位为 $4$，每个实部为正和为负的半单位分别为 $3$ 和 $1$。对半单位 $(s+m)/2$，首字 $(1+n)/2$ 留下实部为 $1/2$ 的次字，当且仅当 $n\cdot m=2-s$。纯单位固定一个符号，两个中心值由逆元给出。故签名因子对 $[a,b]$ 的两步计数为 $n_2(a)n_2(b)+n_2(-a)n_2(-b)$。唯有负恒等作用需要三步。深度 $0,1,2,3$ 上首次到达的作用数，在签名群中为 $1,64,222,1$，在射影商中为 $1,64,79,0$。

按中心取负把单侧函数分成奇偶两类，每个符号对选一个代表。偶计数矩阵的 $(g,h)$ 项将 $g^{-1}h$ 与 $-g^{-1}h$ 在字母表中的指示数相加，奇计数矩阵 $O$ 取两者的差。偶算子在四面体商中沿对角变号四元子群的两个非恒等陪集取和，在陪集常值空间的特征值为 $8,-4,-4$，其余九维取零。奇算子的平方取相反符号位置两步计数之差，得到 $O^2=8I+2O$。由零迹知特征值 $4,-2$ 的重数分别为四与八。两算子各除以八归一化。签名作用商保留偶–偶与奇–奇张量积，射影商保留偶–偶张量积。

对 $t\ge1$，相对于各作用群均匀测度 $\pi$ 的 $t$ 步密度与均匀密度之间，平方 $L^2(\pi)$ 距离为

$$
\begin{aligned}
\text{签名}\quad &4\cdot4^{-t}+20\cdot16^{-t}+64\cdot64^{-t}+64\cdot256^{-t},\\
\text{射影}\quad &4\cdot4^{-t}+4\cdot16^{-t}.
\end{aligned}
$$

游走从恒等作用出发。对称性和传递性将密度范数平方化为转移算子的 $2t$ 次幂的迹，减去常值后即得到上述谱幂之和。**有限精确复放：** 两个十二维整矩阵的特征多项式和截至八步的两条密度公式，均与四元数直接计数吻合。

### 五对显式比较与全局线性反演 {#sec-ch38-12-memory-native-five-folded}

**有理设计模型。** 对 §38.18.4 由 $(1+i+j+k)/2$ 给出的共轭字母，取有理特征基 $1,i+j+k,i-j,i+j-2k$。对称部在前两个向量上特征值为一，在后两个上为 $-1/2$。射线 $i+2j$、$i-2j$ 在此基的坐标分别为 $(0,1,-1/2,1/2)$ 和 $(0,-1/3,3/2,-1/6)$，带符号读数为 $2/5,-2/5$。在任一平面使用 $(x,y)\mapsto(cx-3dy,dx+cy)$，其中 $c=(1-3t^2)/(1+3t^2)$、$d=2t/(1+3t^2)$，保持 $x^2+3y^2$。每行的前两个参数用于第一射线的两块，后两个用于第二射线。

| 比较 | 参数 |
| ---: | --- |
| 1 | $(-4/11,0,-1/2,-1/5)$ |
| 2 | $(-1,0,4,1/12)$ |
| 3 | $(-5/4,-7/10,-7/12,1/6)$ |
| 4 | $(2/9,4/5,5/12,4/3)$ |
| 5 | $(4/3,3/10,9/4,1/3)$ |

**精确代数证书：** 由 $SO(4)$ 的双侧四元数表示，任一对称共轭写为 $I/4-(3/4)L_aR_b$，其中 $a,b$ 是单位纯四元数。与参考对称部对易的反射可改变载运的行列式符号且保持共轭结果。令 $Z=ab^\top$，记 $U_x$ 为 $x$ 在纯四元数空间的共轭作用，则 $x$ 处的带符号读数是 $1/4+(3/4)\langle Z,U_x\rangle_{\rm F}$。加入齐次坐标 $s$，使用 $Z$ 的九个二阶子式及方程 $\|Z\|_{\rm F}^2=s^2$。对每对 $(x,y)$，在以下两式中选一式

$$
\langle Z,U_x-U_y\rangle_{\rm F}=0,
\qquad
\langle Z,U_x+U_y\rangle_{\rm F}+2s/3=0.
$$

逐一考察 32 种选择，将有理系数模 $65521$ 约化。五个线性式独立，留下五个自由变量。代入十个二次式，再乘遍所有 $d-2$ 次单项式并计算系数秩。31 个含第一式的分支在四次齐次商的维数为零，全部选第二式的分支在三次齐次商的维数为一。

这些维数是特征零时相应齐次商维数的上界。消元前，齐次商由生成元的齐次单项式倍数的系数秩决定，模素数约化不能提高秩。每个射影点在所有正次数上给出非零求值，两个不同的射影点给出独立求值。所以 31 支无解，余下一支恰有已知参考点，即 $s=1$ 且 $Z$ 的每个元素均为 $1/3$。

在切基 $c a_0^\top,a_0 c^\top$ 上，其中 $a_0=(1,1,1)/\sqrt3$，$c=(1,-1,0),(0,1,-1)$，对共同尺度归一后，五个导数模同一素数的秩为四。因此实数域上的秩也是四。参考读数非零，给出控制正平面投影算子距离的局部线性反演。紧性与精确零集使线性反演扩展到全局。

这份证书只说明五对够用。少一对行不行，少两对呢？

::: {.remark #rem-ch38-least-comparisons-for-a-gate title="辨认一道门最少要几对比较（手工推导）"}
设 $\mathbb K=\mathbb R$ 或 $\mathbb C$，$H$ 是 $\mathbb K^n$ 上的自伴算子。对非零 $x$ 记读数 $r_H(x)=x^\ast Hx/x^\ast x$。一对比较 $(x,y)$ 只问 $\lvert r_H(x)\rvert$ 与 $\lvert r_H(y)\rvert$ 是否相等，其失配为 $\delta_{x,y}(H)=\bigl\lvert\lvert r_H(x)\rvert-\lvert r_H(y)\rvert\bigr\rvert$。设 $\mathcal M$ 是紧致的自伴算子族，$H_0\in\mathcal M$。说 $k$ 对比较在 $\mathcal M$ 中以指数 $\alpha>0$ 辨认 $H_0$，是指 $H_0$ 满足这 $k$ 对比较（各失配为零），并且有常数 $C$ 使每个 $H\in\mathcal M$ 都满足 $\lVert H-H_0\rVert\le C\max_{i\le k}\delta_{x_i,y_i}(H)^\alpha$；$\alpha=1$ 就是线性反演。先把四元数看作 $\mathbb R^4$ 的向量，取 $\mathcal M$ 为上文证书中的全部对称共轭 $I/4-(3/4)L_aR_b$，其中 $L_a,R_b$ 是左乘 $a$ 与右乘 $b$，$a,b$ 取遍单位纯四元数；$H_0$ 是参考对称部，即 $a=b=(i+j+k)/\sqrt3$。

1. 任意三对比较都被 $\mathcal M$ 中不可数多个元同时满足，所以三对辨认不了 $H_0$。
2. 四对比较若以指数 $\alpha$ 辨认 $H_0$，则 $\alpha\le1/2$；确有四对以指数 $1/2$ 辨认 $H_0$。
3. 有五对以指数 $1$ 辨认 $H_0$，表中的五对就是一组，由上文计算机辅助的证书核验。所以只求辨认最少要四对，求线性反演最少要五对。
4. 一般地，设 $\mathbb K=\mathbb R$ 时 $n\ge3$，$\mathbb K=\mathbb C$ 时 $n\ge2$，$H$ 不是恒等的倍数，各不同特征值的重数为 $m_1,\dots,m_r$，特征值的均值为 $\bar\lambda=\operatorname{tr}H/n$。取 $\mathcal M$ 为 $H$ 的全部正交或酉共轭，它是紧致流形，维数 $D$ 在 $\mathbb K=\mathbb R$ 时为 $\sum_{i<j}m_im_j$，在 $\mathbb K=\mathbb C$ 时为 $2\sum_{i<j}m_im_j$。若计重数的谱不关于 $\bar\lambda$ 对称，或者对称但 $\bar\lambda\ne0$ 且 $0$ 严格介于最小与最大特征值之间，则在 $\mathcal M$ 中以线性反演辨认 $H$ 的最少对数恰为 $D+1$。
:::

证明靠一个奇偶论证。设 $k$ 对比较辨认 $H_0$，为每对取符号 $e_i=\pm1$ 使 $r_{H_0}(x_i)=e_ir_{H_0}(y_i)$，令 $F_i(H)=r_H(x_i)-e_ir_H(y_i)$，失配不超过 $\lvert F_i\rvert$，所以 $H_0$ 是 $F=(F_1,\dots,F_k)$ 唯一的零点。指数大于 $1/2$ 的辨认迫使 $F$ 在 $H_0$ 处的微分是单射，否则沿微分的核走出距离 $t$，失配只有 $t^2$ 的量级。第 1 至 3 款的 $\mathcal M$ 由单位向量对 $(a,b)$ 在同时变号下等同而成，是四维紧致无边流形。从它到 $\mathbb R^4$ 的映射若只有一个零点 $H_0$，就不可能在 $H_0$ 附近是单射，这正是“零点个数模 $2$ 为偶数”的另一种说法。$k<4$ 时微分不可能是单射，$k=4$ 时单射的微分又会使 $F$ 在 $H_0$ 附近是单射，所以 $k\ge5$。三对的情形更直接：记 $N_i=U_{x_i}-U_{y_i}$，三次型 $\det(N_1b,N_2b,N_3b)$ 是 $b$ 的奇函数。若它在单位球面上只有可数个零点，挖去这些点后球面仍连通，它在上面处处非零，却因奇性必须变号，矛盾。每个零点 $b$ 都配得出与三个向量 $N_ib$ 都正交的单位向量 $a$，由上文的读数公式，$Z=ab^\top$ 对应的元在每对的两个向量上读数相等。

圆周上就能看见这个机制。圆周是一维紧致无边流形，$f(\theta)=1-\cos\theta$ 只在 $\theta=0$ 为零，却在那里不变号，所以导数在那里为零，$f$ 只像 $\theta^2/2$ 那样增长。于是 $f(0.02)\approx0.0002$：失配 $2\times10^{-4}$ 只把角度锁到 $0.02$，这就是指数 $1/2$。添上 $\sin\theta$ 后，在 $(-\pi,\pi]$ 上 $\max(\lvert\sin\theta\rvert,1-\cos\theta)\ge\lvert\theta\rvert/\pi$：一维要两个函数，正是维数加一。本节门的对称部特征值为 $1,1,-1/2,-1/2$，$D=2\cdot2=4$；谱关于 $\bar\lambda=1/4$ 对称，但 $\bar\lambda\ne0$ 且 $0$ 夹在 $-1/2$ 与 $1$ 之间，第 4 款于是又给出 $5$。

所以表中的五对一对也不多：任何四对都换不来线性反演，最好的四对也只能把失配 $\eta$ 换成 $C\sqrt\eta$ 的距离保证。64 个原生字母的对称部谱都是 $1,1,-1/2,-1/2$，都落在同一个 $\mathcal M$ 里，这些数字对每个字母都成立。第 4 款的条件不能去掉：谱关于 $\bar\lambda$ 对称，且 $\bar\lambda=0$ 或 $0$ 不严格介于最小与最大特征值之间时，任何比较都分不开 $H$ 与 $2\bar\lambda-H$，只能把两者一起辨认出来；以到两者中较近者的距离计，线性反演最少所需对数为 $D$ 或 $D+1$，两种都会出现（`手工推导`，证明见[附录 I.24](appendix-i-s24-comparisons-for-a-symmetric-spectrum.md)）。取 $\mathbb C^2$ 上的 $H=\operatorname{diag}(1,0)$，$D=2$。比较 $(1,1)$ 与 $(1,-1)$、$(1,\mathrm i)$ 与 $(1,-\mathrm i)$：共轭 $H'$ 的读数都不为负，失配是 $2\lvert\operatorname{Re}H'_{12}\rvert$ 与 $2\lvert\operatorname{Im}H'_{12}\rvert$，只在 $H'=H$ 或 $H'=1-H$ 时同为零，且 $H'$ 到较近者的距离不超过最大失配的常数倍，所以两对就够。取 $\mathbb R^4$ 上的 $H=\operatorname{diag}(-3,-1,1,3)$，$D=6$。六个非对角元在 $H'\mapsto-H'$ 下变号，它们的公共零点恰是 $24$ 个对角矩阵，即 $12$ 对 $\pm H'$，微分在每个零点都可逆。由奇偶论证，任意六个这样变号的函数，只要微分在每个零点都可逆，零点对数就同为偶数，不会只有 $\pm H$ 一对，所以要七对。一般地，只有当特征值是各出现一次的 $\bar\lambda\pm d$ 与重数为 $n-2$ 的 $\bar\lambda$，且 $n-1$ 是 $2$ 的幂时，$D$ 对才可能够；其余的谱都要 $D+1$ 对。这个条件并不充分：$\mathbb R$ 上 $\bar\lambda=0$ 时，每个这样的谱都要 $D+1$ 对。所以 $\mathbb R^3$ 上特征值为 $-d,0,d$ 时 $D=3$，却要四对；$\mathbb R^5$ 上特征值为 $-d,0,0,0,d$ 时 $D=7$，却要八对。常数 $C$ 没有算出。奇偶论证是经典事实“闭 $n$ 维流形到 $\mathbb R^n$ 的映射模 $2$ 度为零”的一种形式（J. Milnor, *Topology from the Differentiable Viewpoint*, University Press of Virginia, 1965, §4，`文献结果，未在本书形式化`）；确定纯态所需最少测量结果数的同类问题见 S. T. Flammia, A. Silberfarb & C. M. Caves, *Minimal Informationally Complete Measurements for Pure States*, *Found. Phys.* **35**, 1985–2006, 2005，[doi:10.1007/s10701-005-8658-z](https://doi.org/10.1007/s10701-005-8658-z)。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/955fe79db7aedfef00dc180b76b8ce59afd49b20/experiments/quantum-geometry/ch38-structure-theorems/comparisons-that-identify-a-gate.md)

换用另一个原生字母时，可独立输运两侧因子。令 $n_0=i+j+k$，将目标因子写为 $(1+n)/2$。若 $n\ne-n_0$，有理四元数 $p=n+n_0$ 满足 $p n_0=n p$。若 $n=-n_0$，取 $p=i-j$。对两侧分别构造，得到交织参考与目标字母的有理相似变换 $x\mapsto p x\bar q$。共同长度尺度在每个商中消去。

### 全角域的有理重叠判据 {#sec-ch38-12-memory-native-mixed-overlap}

**有限门与投影模型。** 若字作用有一个纯因子与一个半标量因子，有理相似与四元数共轭可把有向重叠化为 $a=i$、$b=(1+i+j+k)/2$。在坐标 $u_1+u_2i+w_1j+w_2k$ 中，对称部分的两倍为

$$
K=\begin{pmatrix}I_2&C\\ C^{\mathsf T}&-I_2\end{pmatrix},\qquad C=\begin{pmatrix}1&-1\\1&1\end{pmatrix}.
$$

这是 $v\mapsto-iv(i+j+k)$ 的矩阵。由 $C^{\mathsf T}C=2I_2$，有向实值域的端点为 $\pm\sqrt3/2$。有理输入的有向重叠为有理数。对区间内部的有理目标 $s$，记 $k=2s$、$a_0=1-k$。若 $k\ne1$，将 $v^{\mathsf T}(K-kI)v=0$ 配方得

$$
a_0\left\|u+\frac{Cw}{a_0}\right\|^2+\frac{k^2-3}{a_0}\|w\|^2=0.
$$

对非零解，两项正平方范数之比必须为 $(3-k^2)/a_0^2$。有理两平方和之商是 Gaussian 范数。反之，将所需范数写成两平方和，取 $w=(1,0)$，由平移后的 $u$ 逆移即得输入。由于 $a_0^2$ 自身是范数，判据等价于 $3-4s^2$ 为 Gaussian 范数。当 $k=1$ 时，输入 $v=1$ 实现目标，而 $3-k^2=2$ 是 Gaussian 范数。

合并纯因子与半标量因子两类，有理锐角重叠 $0\le c<1$ 在全字作用群中可达，当且仅当下列任一条件成立。

- $(1-c)/(1+c)$ 为 Gaussian 范数。
- $(1-c)/(1+2c)$ 为 Eisenstein 范数。
- $c<1/2$，且负有向分支的 $(1+c)/(1-2c)$ 为 Eisenstein 范数。
- $c<\sqrt3/2$，且 $3-4c^2$ 为 Gaussian 范数。

恒等字实现 $c=1$。标量因子只给出已包含的模 $0,1/2,1$。当 $c=1/4$ 时，Gaussian 候选 $3/5$ 与 $11/4$ 分别在惰性素数 $3$ 与 $11$ 处失败，Eisenstein 候选 $1/2$ 与 $5/2$ 都在 $2$ 处失败。当 $c=7/10$ 时，只有混合因子可行。输入 $v=3+5i+j$ 给出 $v^{\mathsf T}Kv=49$ 与 $\|v\|^2=35$，故精确实现 $7/10$。

### 固定辅助维数下的保留能量误差 {#sec-ch38-12-memory-window-budget}

手工推导表明，设 $A=P_KPQP|_K$ 是实输入空间 $K$ 上的双窗保留能量读数。把其特征值到 $\{0,1\}$ 的距离按重数递减排序为 $d_1\ge\cdots\ge d_n$，末尾补零。在 $K\oplus\mathbb R^k$ 上，单窗投影对 $K$ 中单位输入的最佳一致误差为 $d_{k+1}$。

正收缩 $C$ 能作为这类投影的压缩，当且仅当 $\operatorname{rank}(C(I-C))\le k$。左上块的幂等关系给出维数下界，谱 Gram 因子达到它。若 $\|A-C\|\le\varepsilon$，Weyl 不等式使两组按序配对的特征值相差至多 $\varepsilon$。$A$ 中距两个端点都超过 $\varepsilon$ 的特征值必配到 $C$ 的严格内点，而这样的内点至多有 $k$ 个。要达到 $d_{k+1}$，就在 $A$ 的特征基内保留离端点最远的 $k$ 个特征值，将其余取为较近端点。双窗使用整个输入空间时 $A=PQP$。若 $s_j$ 是 $PQ(I-P)$ 的递减奇异值，缺陷恒等式给出 $d_j=(1-\sqrt{1-4s_j^2})/2$。

在标准有理坐标下，下确界仍为 $d_{k+1}$。用有理的满列秩矩阵 $V$ 逼近任一实投影像空间的基，投影矩阵 $V(V^\top V)^{-1}V^\top$ 随 $V$ 连续变化。设 $A$ 有理且不是投影，$r$ 与 $e$ 是 [@rem-ch38-rational-gram-coordinates] 对 $A(I-A)$ 给出的秩与多付的维数。当 $r\le k<r+e$ 时，下确界为零，却没有有理投影达到它。例如 $A=1/8$ 且 $1\le k\le3$ 时，障碍就是 $7/64$ 不能写成三个有理平方之和。

在该标量例中，把单窗限制为高度至多 $H$ 的本原整数射线 $(q,p_1,\ldots,p_k)$。误差为 $|7q^2-\sum_i p_i^2|/[8(q^2+\sum_i p_i^2)]$，当 $1\le k\le3$ 时至少是 $1/[8(k+1)H^2]$。匹配的上界取 $p_j+q_j\sqrt7=(8+3\sqrt7)^j$，其余辅助坐标置零。射线高度为 $p_j$，且 $p_{j+1}<16p_j$，误差恰为 $1/[8(p_j^2+q_j^2)]$。因此 $1\le k\le3$ 时最优误差是 $H^{-2}$ 量级，而 $k=4$ 时高度二的射线 $(1,2,1,1,1)$ 即给出精确读数。

---

**光子无忆故无时，本体无遗故无外；宇宙从未分铸“空间”与“时间”两座牢笼，只是有限记忆的观察者在铭记与遗忘的切口上，亲手裁出了似水流年与浩瀚山河！**

在下面的完整三维实验室中，盯住球面上纹丝不动的紫色客观三元圆弧，缓缓转动青色观察者记忆切面看着窗内“时间边”与窗外品红“空间边”按 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv \mathbf{1}$ 彼此消长，再切入记忆容量三态相变、双观察者旋子错位与滑动窗口遗忘生空视图逐一核对精确分数读数——横亘在相对论度规、量子退相干与序列注意力架构之间的隔墙在此豁然洞开。当空间与时间都在观察者记忆窗口的舒尔补正交切口上还原本源，下一节（[§38.13](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md)）我们将进一步把观察者所能接收的一切信息完整封闭在零外部端口五元组内部，严格定义“时间即结构信息的有理单调增长”，用零公理可执行内核逐拍算出这本时间账，并说明在哪条约定下**观察者即宇宙**。

::: {.viz src="spacetime-memory-schur-split-sandbox" height="620"}
完整实验室：在“无标签圆弧本体与有理舒尔勾股账本 · $\kappa_{\mathrm{mem}} + (1 - \kappa_{\mathrm{mem}}) \equiv 1$”与“观察者记忆主观分类与闵可夫斯基减号读法 · $\Delta\tau^2 = \Delta t^2 - \Delta x^2$”双透镜间切换（窄屏与章节嵌入视图亦可在巡览条旁一键切换透镜），依次巡览无标签圆弧与记忆窗舒尔二分、勾股正定账本移项生闵氏减号、记忆容量 $M$ 三态相变与静质量税、双观察者有理旋子错位与同时性相对性，以及滑动窗口遗忘生空与 `KV-Cache` 序列时间 $\leftrightarrow (\mathbb{T}_3)^K$ 通道空间互换五张实验卡，支持拖动记忆标架倾角、点选精确勾股有理参数 $p/q$、调节记忆槽位容量 $M \in \{0,\dots,8\}$、切换双观察者有理凯莱旋子 $\boldsymbol{\sigma}_{AB}$ 与调配 `KV-Cache` 槽位预算，并在底部两条对照小图中同步追踪正定圆周 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} = 1$、闵氏双曲线 $\cosh^2 r - \sinh^2 r = 1$ 及三态相变/遗忘累积曲线。十六条冻结形式化声明、相对论与记忆擦除文献边界、观察者记忆分类模型总表、大整数精确分数读数及引力动力学开放边界在依据栏与理论抽屉中严格分层列出。
:::
