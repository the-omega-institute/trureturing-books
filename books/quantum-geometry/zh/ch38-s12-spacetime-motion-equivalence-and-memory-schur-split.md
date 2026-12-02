# 38.12 时空运动的本体等效与观察者记忆舒尔补强行分类：无标签三元圆弧、勾股移项生闵氏减号与记忆容量三态相变 {#sec-ch38-spacetime-motion-equivalence-and-memory-schur-split}

> *“在空间中的运动跟在时间中的运动是等效的，观察者的分辨能力只是凭借观察者记忆强行分类”*

在 [§38.1–§38.11](ch39-s01-substrate-free-self-reference.md) 从全域自指 $p \equiv \text{*}p$、$720^\circ$ 旋量织空（[§38.3](ch39-s03-spinors-and-spacetime.md)）推进至因陀罗网与清明整合（[§38.11](ch39-s18-psychology-of-god.md)），并结合[第三十二章](ch32-inexpressible-ternions-and-three-dimensional-field.md)在紧致三元数球面 $\mathbb{T}_3 \cong S^3(1)$ 上确立的无无穷有限有理数学 $\mathbf{Math}_\Omega$（[§32.7](ch39-s35-infinity-free-transcendental-free-rational-mathematics.md)）与 Lean 4 零公理基座 `OmegaMath`（[§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md)）之后，回望物理学自牛顿绝对时空至爱因斯坦—闵可夫斯基四维流形的百年演进，一道被默认接受却从未从第一性原理拆穿的底层假设浮出水面：即便狭义相对论把空间与时间并入同一张四维流形，教科书依然先验假定宇宙在几何底层分设了带正号的**时间坐标**（$+c^2 dt^2$）与带负号的**空间坐标**（$-dx^2$）两种异质维度。然而，站在[第三十九章](ch39-axiom-omega-grand-unification.md)母公理 $\mathrm{AXIOM}\text{-}\Omega$ 的无源三元流形本体上：**宇宙底层根本不存在“时间轴”与“空间轴”这两种异质维度，只有唯一一种各向同性的三元极小圆弧迁移 $[x, y, z]$；所谓“在时间中流逝”与“在空间中移动”，完全是受限于有限记忆窗口 $\mathcal{W}_M$ 的观察者，拿自身保存的 `0` 阶过去锚点对同一段无标签圆弧做正交舒尔补投影，将落入记忆寄存器的投影认领为“时间”、将溢出记忆寄存器的正交残差外推为“空间”的强行分类结果（`MODEL`）！**

---

## 38.12.1 本体层的绝对等效：圆弧无标签，运动只有一种 {#sec-ch38-12-1}

撤去观察者外挂的局部坐标卡后，在 $\mathrm{AXIOM}\text{-}\Omega$ 与 $\mathbf{Math}_\Omega$ 的本体层面上（由无常数三元比较向单位四元数球面的保结构双射 [`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv)、弦距保真核 [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq) 与定基流群逆乘分解 [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul) 锚定，`LEAN ✓`），宇宙的每一次主频节拍 $\nu_0$ 只执行唯一一种几何操作——状态沿紧致三元球面跨出一段有理保真度为 $\kappa \in \mathbb{Q} \cap [0, 1]$（弦距失准度 $s = 1 - \kappa \in \mathbb{Q} \cap [0, 1]$）的极小圆弧 $\Gamma$：

1. **算子层面的完全同一**：无论是观察者口中的“同一颗粒子在原位置从上一拍延续到下一拍”，还是“同一瞬间从此处比对到彼处”，底层调用的代数原语分毫不差，全都是无源普吕弗—贝尔流群迁移 $[x, y, z]$、流群反射幂次律 [`reflectionSeq_eq_pow`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow)、平移不变保真核 [`kappa_reflectionSeq_add`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add) 与切比雪夫整系数递推 [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev)（`LEAN ✓`），并在 `{0, 1/2, 1}` 纯有理因果射流阶梯（[§39.6](ch39-s30-past-present-future-rational-jet-triad.md)，`MODEL`）与时间双圆弧闭合原初时空体 $\mathcal{B}_\Omega$（[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md#sec-ch30-dual-arc-time-and-causal-diamond-envelope)）上一步闭合；
2. **比较主频预算的绝对等权**：在三元流形 $\mathbb{T}_3$ 自身看来，客观迁移圆弧 $\Gamma$ 上既没有刻着“秒”，也没有刻着“米”——在时间中驻留刷新一拍与在空间中横跨寻址一步，消耗的是完全等量的归一化普适比较主频预算 $\mathbf{1}$（对接 [§33.2](ch34-s14-lorentz-and-standard-model-octave.md) 与 [§39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md) 的等钟主频读法，`MODEL`）。

---

## 38.12.2 记忆如何强行造出“时空分野”：格拉姆记忆窗的舒尔补正交切割 {#sec-ch38-12-2}

既然底层客观圆弧完全各向同性，观察者凭什么在主观体验中泾渭分明地分辨“我在变老（时间运动）”与“我在走动（空间运动）”？唯一的分类解剖刀，正是**观察者的有限记忆窗口 $\mathcal{W}_M$**。

在 `{0, 1/2, 1}` 纯有理因果架构下，“记忆”并非模糊的心理学修辞，而是观察者为维持自我连续性而在状态内积空间 $\mathcal{H}$ 中圈定并冻结的一组维数（槽位容量）为 $M = \dim\mathcal{W}_M$ 的 **`0` 阶过去态寄存器子空间** $\mathcal{W}_M = \operatorname{span}\{m_1, m_2, \dots, m_M\}$（物理上对应局域束缚态的内部自由度，计算架构上对应固定槽位长度的 `KV-Cache` 历史窗口，`MODEL`）。当新的一拍比较发生、归一化总状态矢 $\psi$（$\lVert\psi\rVert^2 = 1$）跨出一步圆弧时，闭子空间正交补投影恒等式 [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)、互补语境概率勾股定理 [`complementary_context_probability_pythagoras`](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras) 以及记录捏合希尔伯特—施密特勾股分解 [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) 与丢弃相干质量恒等式 [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)（配分块厄米矩阵舒尔补二次型最小元定理 [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)，`LEAN ✓`）保证正交投影对 $(P_{\mathcal{W}_M}, P_{\mathcal{W}_M^\perp}) = (P_{\mathcal{W}_M}, I - P_{\mathcal{W}_M})$ 满足 $P_{\mathcal{W}_M}^2 = P_{\mathcal{W}_M}$、$P_{\mathcal{W}_M} P_{\mathcal{W}_M^\perp} = 0$，从而把同一段客观圆弧零损耗地正交劈成两半（底层范数分解属 `手工推导` + `LEAN ✓`，将两项分别命名为“时间运动”与“空间运动”属 `MODEL`）：

$$
\underbrace{\kappa_{\mathrm{mem}} := \lVert P_{\mathcal{W}_M}\psi\rVert^2}_{\substack{\text{投影入记忆窗 }\mathcal{W}_M\text{ 内}\\\textbf{被分类为「时间运动」}}} \;+\; \underbrace{\bigl(1 - \kappa_{\mathrm{mem}}\bigr) = \lVert P_{\mathcal{W}_M^\perp}\psi\rVert^2}_{\substack{\text{正交溢出记忆窗 }\mathcal{W}_M\text{ 外}\\\textbf{被分类为「空间运动」}}} \;\equiv\; \mathbf{1}.
$$

把窗内和窗外接到两盏相同的灯，读出亮度，再拿掉灯的标签。实平面上，记忆窗的轴向为 $\alpha$，输入的方位为 $\phi$，较暗的灯给出 $m_\alpha(\phi)=\min\{\cos^2(\phi-\alpha),\sin^2(\phi-\alpha)\}$。转动输入 $90^\circ$ 只会交换两灯。即使转动 $45^\circ$，也有两扇不同的窗在两次观察中都给出相同结果。例如轴向分别取 $-\pi/16$ 和 $\pi/16$，在 $\phi=0$ 和 $\phi=\pi/4$ 都无法辨别它们。改在 $\phi=\pi/8$ 复测，这对窗给出的较小份额分别为 $\sin^2(3\pi/16)$ 和 $\sin^2(\pi/16)$。

这个 $22.5^\circ$ 间隔也使两次观察的最坏分辨能力达到最大。设两扇窗在允许交换正交补后相差 $h\in[0,\pi/4]$，以 $s=\sin h$ 衡量距离。只要两次输入的相对方位是 $\pi/8$，两次较暗读数中至少有一次相差 $s\sin(\pi/8)$ 或更多。取窗轴 $-\pi/16$ 与 $3\pi/16$ 就能达到等号。若用第一个正零点纵坐标 $\gamma_1$ 的归一化相位驱动平面探针，$\phi=\gamma_1 t$，那么两次采样的最短最优对数时间间隔为 $\pi/(8\gamma_1)\approx0.02778257644$。这里的误差系数对应这个平面实验；把互补的读数命名为空间和时间仍属于本节的观察者模型。[最坏情形的推导和零点复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264050619)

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
两个零点的相位平均在原点光滑。完整正谱的高频尾部使 $1-\operatorname{Re}F(t)$ 的首项变为 $t\log(1/t)/(4W)$。四个采样位置共用的线性变化消去后，四点相对直线的偏离决定最难分辨的窗对。因此在短时间距下，把间隔减半，两零点实验的最小读数差相对于窗距约缩至四分之一，全正谱实验则约缩至一半。[两零点算例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264136371) · [全正谱推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264561982)
:::

在 $\mathbf{Math}_\Omega$ 的有理射线载体 $\mathbb{Q}^d$ 上，若取 $\mathcal{W}_M$ 的一组两两正交有理基 $\{u_1, \dots, u_M\}$（$i \neq j \implies \langle u_i, u_j\rangle = 0$，$u_j \neq 0$），则窗内投影分量 $P_{\mathcal{W}_M}\psi = \sum_{j=1}^M \frac{\langle \psi, u_j\rangle}{\langle u_j, u_j\rangle} u_j$ 与归一化记忆份额

$$
\kappa_{\mathrm{mem}}(\psi \mid \mathcal{W}_M) \;=\; \sum_{j=1}^M \frac{\langle \psi, u_j\rangle^2}{\langle u_j, u_j\rangle\,\langle \psi, \psi\rangle} \;\in\; \mathbb{Q} \cap [0, 1]
$$

全程仅含整数与有理数四则运算，**无需半个平方根或超越函数**（`手工推导`）：

1. **窗内投影 $\kappa_{\mathrm{mem}} \longrightarrow$ 被观察者命名为“时间”（纵向自指覆写）**：变化圆弧中能够与既有记忆链 $\{m_k\}$ 共轴衔接（满足流群自平行递推 $[m_t, m_{t-1}, m_t]$）、并成功写入内部寄存器覆写“自我历史状态”的份额 $\kappa_{\mathrm{mem}}$，被观察者体验为“主体留在原位，内在固有时往前跳了一拍（$\Delta\tau$）”。若无前后记忆帧的比对核验，根本无从产生“时间流逝感”；
2. **窗外舒尔残差 $1 - \kappa_{\mathrm{mem}} \longrightarrow$ 被观察者命名为“空间”（横向地址切换）**：变化圆弧中与观察者内部记忆子空间 $\mathcal{W}_M$ 呈 $90^\circ$ 正交、无法被吸收为“内在自我状态改变”的舒尔补残差 $\psi_\perp = (I - P_{\mathcal{W}_M})\psi \in \mathcal{W}_M^\perp$，由于总比较预算恒为 $\mathbf{1}$ 不可凭空抹除，观察者只能将其外推归因为“我自身没变，但我相对于外部环境节点的位置地址变了（$\Delta x$）”。

一句话道破天机：**时间是“向内写进记忆的变化”，空间则是“记忆装不下而被迫推到门外的变化”（`MODEL`）！**

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="isotropic-arc-memory-schur-split" height="540"}
**无标签客观圆弧与观察者记忆窗舒尔补二分实验卡（`isotropic-arc-memory-schur-split`）。** 紫色三元数真球 $\mathbb{T}_3 \cong S^3(1)$ 上不标任何先验时间轴或空间轴，仅静置一段归一化总预算恒为 $\mathbf{1}$ 的客观比较圆弧 $\Gamma$；拖动琥珀手柄或点选有理斜率 $p/q$ 倾斜青色观察者记忆子空间 $\mathcal{W}_M$，见证纹丝不动的同一段圆弧如何按 $\kappa_{\mathrm{time}} = \frac{q^2}{p^2+q^2}$（青色窗内记忆覆写）与 $\kappa_{\mathrm{space}} = \frac{p^2}{p^2+q^2}$（品红窗外正交溢出）此消彼长地守恒相加为 $\mathbf{1} = 1.0000$（如 $p/q = 3/4$ 给出 $\frac{16}{25} + \frac{9}{25} = 1$，`orthogonal_complement_projection_identities` 与 `schur_quadratic_is_least` 标绿色 `LEAN ✓`）。
:::

---

### 单个正交记忆窗与连续两个记忆窗 {#sec-ch38-12-memory-window-composition}

`ARGUED` 在实有限维内积空间取两个记忆窗的正交投影 $P,Q$。对同一单位输入比较单窗保留能量 $\|Rx\|^2$ 与双窗保留能量 $\|QPx\|^2$。对所有输入相等当且仅当 $R=PQP$。记 $T=PQP$，则 $T-T^2=[(I-P)QP]^\top[(I-P)QP]$，因此 $T$ 是投影当且仅当 $PQ=QP$。此时 $R=PQ$ 投影到两窗交集，两个向量读数也相等。

在实正交投影中，最佳一致能量误差为

$$
\inf_R\|PQP-R\|_{\rm op}
=\max_{\lambda\in\sigma(PQP)}\min(\lambda,1-\lambda)
=\frac{1-\sqrt{1-4\|PQ-QP\|_{\rm op}^2}}2.
$$

按 $1/2$ 截断 $PQP$ 的谱即达到按特征值的误差。其他投影的特征值均为零或一，Weyl 不等式给出相同下界。在 $\operatorname{ran}P\oplus\ker P$ 中，对易子的非对角块是 $PQ(I-P)$ 及其负转置，故其范数平方等于 $\|T-T^2\|_{\rm op}$，得到最后一个等式。

对平面两条实射线的单位生成元 $u,v$，选符号使 $c=u^\top v\ge0$，记 $s=\sqrt{1-c^2}$。向量读数满足 $\inf_R\|QP-R\|_{\rm op}=\min\{c,\sqrt{(1-c)(1+s)/2}\}$。零投影达到 $c$。对秩一候选 $ww^\top$，记 $x=w^\top(QP+PQ)w/2$，误差矩阵的 Frobenius 范数平方为 $c^2+1-2x$，行列式为 $x-c^2$。于是其最大奇异值平方为 $(c^2+1-2x+\sqrt{(1-c^2)(1+3c^2-4x)})/2$，随 $x$ 递减。角平分线在 $c(1+c)/2$ 取到 $x$ 的最大值，给出第二项。恒等投影在 $\ker P$ 上误差至少为一。两项在 $c=3/5$ 并列。夹角 $\theta$ 趋零时，向量误差为 $\theta/2+O(\theta^2)$，能量误差为 $\theta^2+O(\theta^4)$。各秩的有理投影稠密，所以限制 $R$ 的系数为有理数时下确界相同。$c=3/5$ 的有理生成元 $(1,0),(3/5,4/5)$ 有有理角平分线 $(2,1)$。

将输入限制在子空间 $K$，单个投影能复现向量读数 $M=QP|_K$ 的充要条件是对所有 $x\in K$，$x-Mx$ 与 $M(K)$ 正交。此时投影到 $M(K)$ 即可。只读能量时，令 $A=P_KPQP|_K$。在 $K\oplus L$ 上存在压缩为 $A$ 的正交投影，当且仅当存在 $B:L\to K$ 使 $A(I-A)=BB^\top$。必要性来自幂等矩阵的左上块。反之可取

$$
R=\begin{pmatrix}A&B\\B^\top&B^\top A^+ B\end{pmatrix}.
$$

令 $V=\binom{A^{1/2}}{B^\top(A^+)^{1/2}}$，则 $R=VV^\top$。由 $BB^\top=A(I-A)$，$V^\top V$ 是到 $\operatorname{ran}A$ 的投影，故 $R$ 幂等。实数辅助空间最小维数是缺陷矩阵秩。在有理标准正交坐标中，$A^+$ 也是有理的，最小辅助维数等于最短有理 Gram 因子的列数。有理 $LDL^\top$ 分解与四平方定理给出实数最小维数的四倍上界。$A=1/8$ 时四倍达到。此时 $A(I-A)=7/64$，可用 $(2,1,1,1)/8$ 的四个有理平方表示。若能用三个平方表示，清除分母并逐次约掉四的因子后，会得到模八为七的三个整数平方和，这是不可能的。先投影到 $e_1$，再投影到有理射线 $(1,2,1,1,1)$，即在首坐标射线得到 $1/8$ 的能量。

### 有理辅助维数的准确最坏上界 {#sec-ch38-12-rational-memory-overhead}

`ARGUED` 记 $r=\operatorname{rank}(A(I-A))>0$。最小有理辅助维数至多为 $r+3$，且每个正秩都可达到这个上界。在缺陷的有理 $LDL^\top$ 分解中，设正对角部分为 $r$ 阶矩阵 $H$。二次型 $\langle1\rangle^{r+3}\oplus(-H)$ 的签名为 $(r+3,r)$。Meyer 定理保证维数至少五的不定有理二次型有非零有理各向同性向量。每去掉一个有理双曲平面，剩余签名为 $(r+3-j,r-j)$，最后一次之前恰为 $(4,1)$。这 $r$ 条两两正交的各向同性方向张成一个子空间。它到负分量的投影是单射，因为正分量没有非零各向同性向量。因此该子空间是有理线性映射 $J$ 的图，满足 $J^\top J=H$，进而给出列数至多 $r+3$ 的缺陷有理 Gram 因子。

取 $r$ 阶 $A=\operatorname{diag}(1/2,\ldots,1/2,1/8)$，则缺陷为 $\operatorname{diag}(1/4,\ldots,1/4,7/64)$。任一 Gram 因子的前 $r-1$ 行乘二后是两两正交的有理单位向量。有理 Householder 反射把它们依次送到前 $r-1$ 个坐标轴，保持长度与内积。由 $7/64$ 的三平方障碍，最后一行在其余坐标中至少需要四维，故任何有理因子至少有 $r+3$ 列。该 $A$ 由双窗块直和产生。对各 $1/2$ 块先作坐标投影，再投影到 $(1,1)$。末块的第二个投影取射线 $(1,2,1,1,1)$。

### 固定辅助维数下的保留能量误差 {#sec-ch38-12-memory-window-budget}

`ARGUED` 设 $A=P_KPQP|_K$ 是实输入空间 $K$ 上的双窗保留能量读数。把其特征值到 $\{0,1\}$ 的距离按重数递减排序为 $d_1\ge\cdots\ge d_n$，末尾补零。在 $K\oplus\mathbb R^k$ 上，单窗投影对 $K$ 中单位输入的最佳一致误差为 $d_{k+1}$。

正收缩 $C$ 能作为这类投影的压缩，当且仅当 $\operatorname{rank}(C(I-C))\le k$。左上块的幂等关系给出维数下界，谱 Gram 因子达到它。若 $\|A-C\|\le e$，Weyl 不等式使两组按序配对的特征值相差至多 $e$。$A$ 中距两个端点都超过 $e$ 的特征值必配到 $C$ 的严格内点，而这样的内点至多有 $k$ 个。要达到 $d_{k+1}$，就在 $A$ 的特征基内保留离端点最远的 $k$ 个特征值，将其余取为较近端点。双窗使用整个输入空间时 $A=PQP$。若 $s_j$ 是 $PQ(I-P)$ 的递减奇异值，缺陷恒等式给出 $d_j=(1-\sqrt{1-4s_j^2})/2$。

在标准有理坐标下，下确界仍为 $d_{k+1}$。用有理的满列秩矩阵 $V$ 逼近任一实投影像空间的基，投影矩阵 $V(V^\top V)^{-1}V^\top$ 随 $V$ 连续变化。对 $A=1/8$ 且 $1\le k\le3$，下确界为零。由 $7/64$ 的三平方障碍，有理投影无法达到它。

在该标量例中，把单窗限制为高度至多 $H$ 的本原整数射线 $(q,p_1,\ldots,p_k)$。误差为 $|7q^2-\sum_i p_i^2|/[8(q^2+\sum_i p_i^2)]$，当 $1\le k\le3$ 时至少是 $1/[8(k+1)H^2]$。匹配的上界取 $p_j+q_j\sqrt7=(8+3\sqrt7)^j$，其余辅助坐标置零。射线高度为 $p_j$，且 $p_{j+1}<16p_j$，误差恰为 $1/[8(p_j^2+q_j^2)]$。因此 $1\le k\le3$ 时最优误差是 $H^{-2}$ 量级，而 $k=4$ 时高度二的射线 $(1,2,1,1,1)$ 即给出精确读数。

### 有理辅助维数的四种开销 {#sec-ch38-12-rational-overhead-classes}

`ARGUED` 设 $H=\langle h_1,\ldots,h_r\rangle$ 为能量缺陷 $A(I-A)$ 的有理对角化中的正定部分。最少有理 Gram 列数是 $r+s$，其中 $s$ 是使 $H\oplus W\simeq\langle1\rangle^{r+s}$ 成立的正定有理二次型 $W$ 的最小维数。有理等距嵌入给出有理正交补，反向由直和等距映射得到。

令 $d$ 为 $H$ 的行列式平方类的正代表。在每个赋值处 $v$，用 $(\cdot,\cdot)_v$ 表示 Hilbert 符号，并记 $\epsilon_v(H)=\prod_{i<j}(h_i,h_j)_v$、$\tau_v=\epsilon_v(H)(d,d)_v$。依次检验下列情形。

1. $s=0$ 可行，当且仅当 $d$ 是平方且每个 $\epsilon_v(H)=1$。
2. $s=1$ 可行，当且仅当每个 $\tau_v=1$，因为一维补空间必等距于 $\langle d\rangle$。
3. $s=2$ 可行，当且仅当所有使 $-d$ 成为平方的赋值处均有 $\tau_v=1$。
4. 前面的 Meyer 论证保证 $s=3$ 可行。

前两项由标准有理二次型的行列式与 Hasse 不变量得到。第三项中，行列式平方类为 $d$ 的二元局部补空间可写成 $\langle a,d/a\rangle$，其 Hasse 符号为 $(a,-d)_v$。分裂处只能取 $1$，而其余有限处由 Hilbert 配对的非退化性可取任一符号。实处取正定补空间。$\tau_v$ 只在有限多个赋值处非平凡，且乘积由 Hilbert 互反律知为一。有理二次型的存在定理于是给出具有这些不变量的正定二元补空间。直和的行列式为平方且 Hasse 符号全为一，故由 Hasse–Minkowski 与标准型等距。有限处只需检查 $2$ 以及 $h_i$ 分子或分母出现的奇素数。

对每个正秩 $r$，取 $r-1$ 个标量能量 $1/2$，最后一个取 $1/2,1/3,1/4,1/8$ 之一。最后的缺陷 $1/4,2/9,3/16,7/64$ 分别至少需要一、二、三、四个有理平方。$3/16$ 的二平方障碍由模三下降得到，$7/64$ 的三平方障碍见上。用有理 Householder 反射把前 $r-1$ 个缩放后的单位行对齐到坐标轴，最后一个缺陷即给出准确开销。先投到坐标轴，再投到 $\mathbb Q^j$ 的全一射线，就产生能量 $1/j$。因此四种开销都能在双窗模型中出现。

### 从交叉块读数反演能量误差 {#sec-ch38-12-memory-cross-block}

**有限投影模型（`MODEL`）。** 将全空间输入分为 $U=\operatorname{ran}P$ 和 $V=\ker P$，按这个次序将第二个投影写成 $Q=\bigl(\begin{smallmatrix}A&B\\ B^*&D\end{smallmatrix}\bigr)$。能量算子 $PQP$ 在 $U$ 上为 $A$，在 $V$ 上为零。设观察者仅读取交叉块 $B\colon V\to U$。在正奇异值 $s$ 处，以 $J_s=B|_{V_s}/s$ 等距识别左右奇异子空间。读数纤维由下式给出。

$$
A_s=\tfrac12 I+\sqrt{\tfrac14-s^2}\,H_s,\qquad D_s=I-J_s^*A_sJ_s,
$$

其中 $H_s$ 是 $U_s$ 上任意自伴对合。展开 $Q^2=Q$ 得 $A(I-A)=BB^*$、$D(I-D)=B^*B$ 与 $AB+BD=B$。两个对角块均保持各自的奇异子空间。上式在每个正奇异值的配对空间上解出这三条恒等式。两侧零空间可各自选择正交投影，因此任何算子范数至多为 $1/2$ 的矩形矩阵 $B$ 都可实现。当 $0<s<1/2$ 且重数为 $r$ 时，可任取 $H_s$ 的正特征子空间。完整能量唯一的充要条件是 $\ker B^*=0$ 且所有正奇异值都等于 $1/2$。

给定 $k$ 个辅助坐标，最佳能量误差在该纤维上恒定。若 $k<\min(\dim U,\dim V)$，则 $E_k(B)=f(\sigma_{k+1}(B))$，其中 $f(s)=(1-\sqrt{1-4s^2})/2$。更大的 $k$ 对应零误差。当交叉块读数的算子范数扰动至多为 $\delta\in[0,1/2]$ 时，$E_k$ 的锐连续模为 $\sqrt{\delta(1-\delta)}$。奇异值至多移动 $\delta$。由 $f$ 的凸性，最大增量出现在 $1/2-\delta$ 与 $1/2$ 之间。两端分别在同一组奇异方向取 $k+1$ 个相同值即可达到上界。取有理参数 $t\in[0,1]$，单方向的 $s=(1-t^2)/(2(1+t^2))$ 与 $A_s=1/2\pm t/(1+t^2)$ 给出有理投影，并在 $\delta=t^2/(1+t^2)$ 时达到同一上界。

若相容观测 $\widetilde B$ 的算子范数误差至多为 $\varepsilon$，记 $\tilde s=\sigma_{k+1}(\widetilde B)$。相容的能量区间恰为

$$
\left[f\bigl(\max(0,\tilde s-\varepsilon)\bigr),f\bigl(\min(1/2,\tilde s+\varepsilon)\bigr)\right].
$$

应用 $f$ 之前任选区间中的目标奇异值。保留观测的奇异向量，把奇异值截到 $[0,1/2]$。将目标放在第 $k+1$ 位，必要时抬高前项或压低后项。原奇异值的顺序保证每项改变量都至多为 $\varepsilon$。所得矩阵可实现为交叉块，故区间内每个值均可取到。绝对损失下的极小极大估计量是区间中点。其在所有相容观测上的最坏误差为 $\tfrac12\sqrt{w(1-w)}$，其中 $w=\min(2\varepsilon,1/2)$。取相距 $w$ 的两组同方向取等报告，以其中点作为观测即可达到该界。

### 记忆窗移动时的锐能量变化 {#sec-ch38-12-memory-window-motion}

**有限投影模型（`MODEL`）。** 设 $P,Q$ 是 $\mathbb R^n$ 上秩分别为 $p,q$ 的正交投影，$E_k(P,Q)$ 表示单窗在有 $k$ 个辅助坐标时的最佳一致保留能量误差。记 $m=\min(p,n-p,q,n-q)$。若 $k\ge m$，则 $E_k=0$，因为 $B=PQ(I-P)|_{\ker P}$ 的秩至多为 $m$。其中 $n-q$ 的上界来自 $PQ(I-P)=-P(I-Q)(I-P)$。

若 $k<m$，在秩固定下移动两个窗，算子范数预算分别为 $\|P-P'\|\le\delta_P$ 和 $\|Q-Q'\|\le\delta_Q$，两预算均在 $[0,1]$ 内。$E_k$ 的最大变化恰为

$$
\tfrac12\sin(2\alpha),\qquad \alpha=\min\{\arcsin\delta_P+\arcsin\delta_Q,\pi/4\}.
$$

为证上界，记 $U=\operatorname{ran}P$、$W=\operatorname{ran}Q$。单位向量 $x$ 到 $W$ 的夹角为 $\arccos\|Qx\|$，当 $W=0$ 时取 $\pi/2$。由 Rayleigh 极小极大原理，第 $j$ 小的主角等于在 $U$ 的 $j$ 维子空间之间，对各子空间最大的向量夹角取最小。移动 $W$ 时，$W$ 的任一单位向量与 $W'$ 的某个单位向量相距至多 $\arcsin\delta_Q$，因为它到 $W'$ 的正交残差至多为 $\delta_Q$。取最近的单位向量并双向应用球面三角不等式，得向量夹角亦受同一上界控制。移动 $U$ 时，若 $\delta_P<1$，则 $P'|_U$ 的极分解等距映射 $T$ 识别 $U$ 与 $U'$。在任一单位向量 $x\in U$ 上，$\langle x,Tx\rangle=\langle x,(PP'P|_U)^{1/2}x\rangle\ge\sqrt{1-\delta_P^2}$，所以移动角至多为 $\arcsin\delta_P$。以 $T$ 输运试验子空间，得每个主角的变化至多为两角度预算之和。若任一预算为 $1$，直接由夹角的取值范围得到所需上界。

将每个主角 $\theta$ 折到 $\min(\theta,\pi/2-\theta)$。折叠是 1-Lipschitz，值域为 $[0,\pi/4]$。对应谱端点距为折后夹角的正弦平方。此区间内正弦平方的导数递增，所以折后相距至多 $\alpha$ 的最大变化发生于 $\pi/4-\alpha$ 与 $\pi/4$ 之间。重排谱端点距仍保持同一界。为达到上界，取 $k+1$ 个正交平面，每个平面中的两条初始直线夹角为 $\pi/4$。将两线相向旋转，合计转角 $\alpha$，并分配在各自的转动预算内。平面中转过 $\beta$ 使直线投影的算子范数变化为 $\sin\beta$。剩余坐标用固定的坐标子空间补足所需秩，其投影对易，谱端点距均为零。前述 $k+1$ 个平面达到上界。

固定 $P$ 而只移动第二窗时，取等构造的交叉块扰动为 $\sin^2\alpha$，$E_k$ 变化为 $\sin\alpha\cos\alpha$。能量误差随窗的角度一阶变化，由交叉块反演时则服从平方根误差律。

### 以临界线的 Cayley 相位作为记忆窗输入 {#sec-ch38-12-memory-rh-cayley}

**条件有限投影模型（`MODEL`）。** 假设经典黎曼猜想。对正零点高度 $\gamma>1/2$，记 $\rho=1/2+i\gamma$，采用 [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) 的相位 $\arg((\rho-1)/\rho)=2\arctan(1/(2\gamma))$。在实欧氏平面中取两条窗直线，夹角为此相位的一半。谱端点距离与交叉块的正奇异值分别为

$$
d(\gamma)=\frac{1}{1+4\gamma^2},\qquad s(\gamma)=\frac{2\gamma}{1+4\gamma^2}.
$$

两读数均随 $\gamma$ 递减。对有限个此类平面取正交直和，若序号存在，最佳辅助误差 $E_k$ 对应第 $k+1$ 小的输入高度，计入重数。在 $T\ge1$ 的 $[T,2T]$ 上，两导数绝对值分别为 $T^{-3}$ 与 $T^{-2}$ 量级。因此高度差 $h$ 分别给出 $hT^{-3}$ 与 $hT^{-2}$ 量级的读数间隔。若连续带上的绝对噪声至多为 $\varepsilon$，反演高度的最坏误差分别为 $\min(T,\varepsilon T^3)$ 和 $\min(T,\varepsilon T^2)$ 量级。上界由相容区间的单调反演给出。下界取间隔为相应量级的小常数倍的两个高度，以读数中点作为共同含噪值。已知离散列表有自身的分辨门槛。两个不同候选高度可在任意容许噪声下区分，当且仅当其标量读数相距大于 $2\varepsilon$。

相位在离开临界线时有精确纤维。取 $\sigma=1/2+u$、$|u|<1/2$，令 $z=(\sigma-1+i\gamma)/(\sigma+i\gamma)$。对固定临界线高度 $\gamma_0>1$，记 $r=\gamma_0-1/(4\gamma_0)$。乘以 $\sigma-i\gamma$ 得实部与虚部之比 $(\gamma^2+u^2-1/4)/\gamma$。因此下式的唯一正根重现临界线输入的相位。

$$
\gamma^2-r\gamma+u^2-\tfrac14=0,\qquad \gamma_0-\gamma=\frac{u^2}{\gamma+1/(4\gamma_0)}.
$$

在第一象限相位分支上，这些比较输入的两项记忆读数相同。复模长给出补充信息，$|z|^2-1=(1-2\sigma)/(\sigma^2+\gamma^2)$ 恰在临界线上为零。

取原生双侧门 $a=b=(1+i+j+k)/2$。它以四元数共轭固定 $1$ 并将 $i$ 送到 $j$。另行制备实单位输入 $v_\gamma=\sqrt c+\sqrt{1-c}\,i$，其中 $c=\cos(\tfrac12\arg((\rho-1)/\rho))$。输入与门作用后向量的内积恰为 $c$，两条直线实现所需半角。构造依赖随高度改变的制备、每个输入出现一次所用的一份正交副本，以及对两条直线投影的能力。若采用有理射影制备，射线与原生门像的重叠量必须为有理数。该设定下精确实现要求 $\gamma^2\in\mathbb Q$。仅靠原生门提供高度制备及全部记忆读数，仍是 `OPEN`。

### 测量相位读数遗漏的径向信息 {#sec-ch38-12-reciprocal-cayley-radii}

**有限径向读出（`MODEL`）。** 记 $z=(\rho-1)/\rho=Re^{i\alpha}$、$r=\log R$。反射 $\rho\mapsto1-\bar\rho$ 将 $z$ 送到 $1/\bar z$，保留 $\alpha$ 并将 $r$ 变为 $-r$。ζ 函数的函数方程与共轭在完整有限高度带内给出此对称性，并保持重数。若经典黎曼猜想成立，对数半径列表恒为零。上文的直线比较使用 $\alpha$。要测得径向信息，须在归一化旋子制备中另行保留 $R$。

设仪器报告 $y_i=g+r_i+e_i$，其中 $g$ 为共同的未知对数增益，且 $|e_i|\le\eta$。对非空的对称无噪列表，记 $a=\max_i|r_i|$。若 $M=\max_i y_i$、$m=\min_i y_i$，则

$$
\left|\frac{M+m}{2}-g\right|\le\eta,\qquad
\left|\frac{M-m}{2}-a\right|\le\eta.
$$

无噪读数的两个极值是 $g+a$ 与 $g-a$，各自最多移动 $\eta$。取同一半径列表和相差 $2\eta$ 的两个增益，可证增益的极小极大误差达到上界。对振幅，固定增益并取振幅分别为 $a$ 与 $a+2\eta$ 的两个对称列表。两种情形都用两组无噪读数的中点构造共同报告。振幅的取等例属于连续模型类。

在给定对称列表与共同增益未知的零半径列表之间，保证区分的精确条件为 $a>2\eta$。零列表当且仅当读数极差至多为 $2\eta$ 时能产生该报告。若 $a>2\eta$，替代列表的任一报告极差都更大。若 $a\le2\eta$，则 $g+r_i/2$ 是两种假设均容许的报告。这里仅需无序多重集。对单独配对的互反半径，两项读数还给出带符号的对比值 $(y_1-y_2)/2$，误差至多为 $\eta$，并消去该对共有的任意增益。

对 $\rho=1/2+u+i\gamma$，

$$
r=-\operatorname{artanh}\!\left(\frac{u}{\gamma^2+u^2+1/4}\right).
$$

在正高度条带内，绝对值随 $|u|$ 增大而增大，随 $\gamma$ 增大而减小。设 $T\ge1$ 且 $0<\delta<1/2$，在 $[T,2T]$ 上，偏移量 $|u|\ge\delta$ 的反射比较对可达到的最小振幅为

$$
a_*(T,\delta)=\operatorname{artanh}\!\left(\frac{\delta}{4T^2+\delta^2+1/4}\right).
$$

高度 $2T$、偏移 $\pm\delta$ 的点对取等。因此连续比较族的径向误差容限为 $\eta<a_*(T,\delta)/2$。固定 $\delta$ 时，其上端点渐近于 $\delta/(8T^2)$。给定实际零点目录时，精确判据采用其实际振幅 $a$。ζ 零点目录能否实现连续模型的取等构造，仍为开放问题。

#### 有漏报及异常值时的径向判别 {#sec-ch38-12-reciprocal-radii-outliers}

**有限径向读出（`MODEL`）。** 令 $W_h(r)$ 为包含对数半径列表 $r$ 至少 $h$ 项的最窄区间宽度，计入重数，并取 $W_0=0$。容许至多 $e$ 项漏报，以及至多 $k$ 项留存读数被任意替换。两种假设各有一个未知共同增益。长度为 $\ell$ 的实测报告与零列表相容，当且仅当 $\max(0,n-e)\le\ell\le n$ 且 $W_{\max(0,\ell-k)}(y)\le2\eta$。

记 $q=e+2k$、$h=\max(0,n-q)$。零列表与 $r$ 可以给出同一报告，当且仅当

$$
W_h(r)\le4\eta.
$$

两个解释共有至少 $h$ 个正常位置。这些位置的无噪半径与增益差相距至多 $2\eta$。反过来，在一个最窄区间内选 $h$ 项，取区间中点作为增益差，在这些位置报告两组增益校正后无噪值的中点。另删去至多 $e$ 项，把剩余位置分为两组，各组至多 $k$ 项。在每组采用承认为正常的假设所给无噪值。若已知具体漏报位置，把列表限制到留存项，以留存数取代 $n$，且不再容许额外漏报。

设完整列表关于零对称，且至少有 $m$ 对的幅度达到 $a>0$。此类列表上的 $W_h(r)$ 最小值恰为

$$
\begin{cases}
2a & q<m,\\
a & m\le q<\min(2m,\lceil n/2\rceil),\\
0 & q\ge\min(2m,\lceil n/2\rceil).
\end{cases}
$$

舍去少于 $m$ 项时两侧极端值均有留存，舍去少于 $2m$ 项时至少保有一侧极端值。若只可舍去少于 $\lceil n/2\rceil$ 项，共同正常子集的大小大于 $\lfloor n/2\rfloor$，无法全处在零的同一严格侧，所以留下的极端值给出至少 $a$ 的宽度。前两支的取等列表在 $-a,a$ 各取 $m$ 项，其余填零，第二支可舍去一侧极端值。第三支在 $q\ge2m$ 时可只保留零，在 $q\ge\lceil n/2\rceil$ 时可将 $\lfloor n/2\rfloor$ 项放在各侧，再只保留一侧。因此，保证区分的精确条件是式中宽度大于 $4\eta$。连续条带取 $a=a_*(T,\delta)$ 时仍取等，模型点对置于高度 $2T$。给定 ζ 零点目录时，判据采用该目录自己的最窄区间宽度。

#### 增益随高度漂移时的径向标定 {#sec-ch38-12-reciprocal-radii-gain-drift}

**有限径向读出（`MODEL`）。** 保留每项高度标签 $t_i$。正常报告为 $y_i=r_i+g(t_i)+e_i$，其中 $|e_i|\le\eta$ 且 $|g(t)-g(u)|\le L|t-u|$。对固定模板，在候选正常集合 $S$ 上写 $z_i=y_i-r_i$。存在相容增益的充要条件为

$$
|z_i-z_j|\le L|t_i-t_j|+2\eta\qquad(i,j\in S).
$$

将两项正常读数相减即得必要性。$S$ 非空时，取 $g(t)=\max_{i\in S}(z_i-\eta-L|t-t_i|)$ 即得充分性。它是 $L$-Lipschitz 函数，且两两不等式保证 $g(t_j)\in[z_j-\eta,z_j+\eta]$。空集不施加约束。

对具有相同标签的两个模板 $r,s$，记 $d_i=r_i-s_i$、$q=e+2k$ 和 $h=\max(0,n-q)$。两种假设各容许至多 $e$ 项漏报与 $k$ 项留存读数被替换。定义

$$
D_L(S)=\max\left(\{0\}\cup
\bigl\{|d_i-d_j|-2L|t_i-t_j|:i,j\in S\bigr\}\right).
$$

两种假设具有共同的容许报告，当且仅当 $\min_{|S|=h}D_L(S)\le4\eta$。共同报告至少有 $h$ 个标签在两种解释下都正常。这些标签上的 $d_i$ 与增益差相距至多 $2\eta$，且增益差是 $2L$-Lipschitz 的。反过来，用前式构造这一增益差，并将其正、负两半分别分配给两个增益。在共同正常的标签上，取两组增益校正值的中点。另删去至多 $e$ 项，将其余标签分为各至多 $k$ 项的两组。每组采用将它视为正常的那个假设给出的增益校正值。若已知具体的漏报位置，用留存列表，并在该列表上令 $e=0$。

完整互反目录中，反射点对的两项高度相同。与零模板比较时，最大幅度的点对使全列表的 $D_L$ 恰为 $2a$，其中 $a=\max_i|r_i|$。因此任意 $L$ 下，共同报告的门槛均为 $a\le2\eta$。考察一次漏报，将 $\pm a$ 放在高度 $2T$，其余至少一项放在高度 $T$ 且对数半径为零。漏掉点对一项使精确最小值为 $\max(0,a-2LT)$。漏掉一个零则保留两侧极值，给出 $2a$。连续 Cayley 比较取 $a=a_*(T,\delta)$ 时，若 $L\ge a_*(T,\delta)/(2T)$，则一次漏报后即使读数噪声为零也可产生共同报告。固定 $\delta$ 时，此漂移门槛为 $T^{-3}$ 量级。

### 连续高度带与零点目录的精确反演 {#sec-ch38-12-memory-rh-zero-catalogue}

**条件有限投影模型（`MODEL`）。** 在经典 RH 条件下，取上面的任一标量读数 $f=d$ 或 $f=s$。若真实高度属于非空紧集 $X\subseteq[T,2T]$，读数绝对误差至多为 $\varepsilon$，则高度的确定性极小极大误差为

$$
R_X(f,\varepsilon)=\tfrac12\max\bigl\{|x-x'|:x,x'\in X,\ |f(x)-f(x')|\le2\varepsilon\bigr\}.
$$

对每个相容观测取相容高度极值的中点即可达到该界，因为两项读数均在观测的 $\varepsilon$ 邻域内。反过来，最大化高度对的两项读数中点与两个真实高度都相容，故任何估计的最坏误差至少为该高度差的一半。

在 $T\ge1$ 的 $I=[T,2T]$ 上，两导数的绝对值均递减。给定相同高度间距时，高端一对的读数间距最小，因此精确半径为

$$
R_I(f,\varepsilon)=\tfrac12\bigl[2T-f^{-1}(\min\{f(T),f(2T)+2\varepsilon\})\bigr].
$$

对 $d$ 取 $\varepsilon=\kappa/T^2$，对 $s$ 取 $\varepsilon=\kappa/T$，则 $R_I/T$ 分别趋向

$$
\min\{1/2,1-(1+32\kappa)^{-1/2}\},\qquad \min\{1/2,8\kappa/(1+8\kappa)\}.
$$

在 $1\le x\le2$ 上，两读数分别作一致重标得到 $1/(4x^2)$ 和 $1/(2x)$，求解反演方程即得极限。若重标后的正噪声趋零，由 $2T$ 处的导数得到首阶半径 $16\varepsilon T^3$ 和 $8\varepsilon T^2$。

对于实际不同零点高度组成的集合 $Z_T$，在 Riemann–von Mangoldt 公式中使用 RH 余项界 $S(t)=O(\log t/\log\log t)$。宽度 $b_T=C/\log\log T$ 的区间主计数为 $b_T\log T/(2\pi)+O(b_T)$，两端误差为 $O(\log T/\log\log T)$。取足够大的绝对常数 $C$，则在充分大的高度上，$I$ 内每个这般宽的区间都有正计数。 [Carneiro、Chandee 与 Milinovich，定理 1](https://arxiv.org/abs/1503.00955)

若连续带上达到极大的高度对相距超过 $2b_T$，将两个端点各向内移至相距至多 $b_T$ 的目录高度。单调性使对应读数间距至多保持原值。因此

$$
\max\{0,R_I(f,\varepsilon)-b_T\}\le R_{Z_T}(f,\varepsilon)\le R_I(f,\varepsilon).
$$

归一化极限传到真实目录。首阶估计在相应的高度误差尺度大于 $b_T$ 且比值发散时传递。更细尺度由目录的实际读数间距决定。重零点在同一高度的各次出现共用同一标量读数。

### 原生双侧门下的有理制备 {#sec-ch38-12-memory-native-overlap}

**有限门与投影模型（`MODEL`）。** 对非零有理四元数 $v$，记原生门像的有向重叠为 $s_G(v)=\langle v,Gv\rangle/\langle v,v\rangle$。无向直线的夹角余弦为 $c=|s_G(v)|$。取 [§38.18.3](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3) 的共轭门 $G(v)=ava^*$，其中 $a=(1+i+j+k)/2$。它逐点固定由正交基 $1,i+j+k$ 张成的平面，两基向量平方长度为 $1,3$。另一平面的正交基为 $i-j,i+j-2k$，平方长度为 $2,6$。该平面上的旋转周期为三且无非零不动矢，所以 $G$ 的对称部分为 $-I/2$。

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

### 全角域的有理重叠判据 {#sec-ch38-12-memory-native-mixed-overlap}

**有限门与投影模型（`MODEL`）。** 若字作用有一个纯因子与一个半标量因子，有理相似与四元数共轭可把有向重叠化为 $a=i$、$b=(1+i+j+k)/2$。在坐标 $u_1+u_2i+w_1j+w_2k$ 中，对称部分的两倍为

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

### 哪些原生作用保持重叠读出的等价关系？ {#sec-ch38-12-memory-native-overlap-equivalence}

**有限门与投影模型（`MODEL`）。** 固定 64 个双侧单门中的任意一个 $G(v)=avb^*$。当两条制备射线的锐角重叠读数 $F_G(v)=|\langle v,Gv\rangle|/\|v\|^2$ 相同时，将二者视为等价。正交映射 $H$ 保持此等价关系，当且仅当它保持 $G$ 的不动二平面。此时每个锐角重叠值都保持。结论适用于实制备，也适用于有理 $H$ 下的有理制备。

记 $M=(G+G^*)/2$、$N=H^*MH$。$M$ 在不动平面与其正交补上的特征值分别为 $1$ 与 $-1/2$。在单位球上，$M$ 的每个有向 Rayleigh 纤维都连通。内部纤维是两个固定正半径圆周的乘积，端点纤维是单个圆周。若 $N$ 的 Rayleigh 读数绝对值在各纤维上恒定，则其有向值也由连续性恒定。在正交特征基中变换单个坐标的符号，可推出 $N$ 的非对角项均为零。平面内有向值相同，迫使每个限制为标量。因 $N$ 正交相似于 $M$，只能有 $N=M$ 或 $N=\tfrac12 I-M$。

对有理制备，两特征平面有有理基，且各平面的有理旋转群在其对应实旋转群中稠密。在有理平面基中取非零的有理斜自伴算子 $J$，用 $t\in\mathbb Q$ 时 $tJ$ 的 Cayley 变换得到稠密旋转。固定有理输入，$N$ 读数绝对值沿有理旋转不变，因此沿两实平面旋转群的连通乘积也不变，其有向值随之恒定。用有理输入逼近任意实输入，可把有向不变性延至全部实纤维。于是仍得同一对 $N$ 的标量可能。

为用有理输入区分两种可能，以有理左右相似化为 $(1+i+j+k)/2$ 的共轭作用。输入 $v_+=1+(i+j-2k)/3$ 与 $v_-=1+3i-j-2k$ 的有向读数为 $2/5$ 与 $-2/5$。交换标量会把它们变为 $1/10$ 与 $9/10$。施加 $H$ 前两者具有相同锐角重叠。把同一有理见证对输运到任意一个原生单门即可排除交换，故 $N=M$。

对原生字 $H(v)=cvd^*$，可按两个因子给出判据。不动平面为 $E=\{v:av=vb\}$。取非零 $v_0\in E$，可写 $E=v_0K_b=K_a v_0$，其中 $K_a,K_b$ 是两旋子各自生成的实四元数代数平面。若 $v_1=H(v_0)\in E$，则 $H(v_0z)=v_1(dzd^*)$ 表明 $d$ 必须归一化 $K_b$，左因子 $c$ 同理。Hurwitz 共轭保持由对角方向组成的两个定向四面体，所以无向轴的稳定子固定其方向，恰由对应旋子的六个幂组成。反之，两因子与各自的轴对易，即保持不动平面方程。因此精确稳定子为 $c\in\langle a\rangle$ 与 $d\in\langle b\rangle$。稳定子有 18 个有符号线性作用、9 个射影作用，并包含原来 64 个单门中的 4 个。精确乘法已核对全部 $64\times288$ 个门与作用组合。

### 用一对有理输入判定原生作用 {#sec-ch38-12-memory-native-single-comparison}

**有限门与投影模型（`MODEL`）。** 对 $(1+i+j+k)/2$ 的共轭作用，取两组制备四元数坐标

$$
x=(-429,979,-53,1882),\qquad y=(1,-11,-18,17).
$$

其有向重叠为 $2/5$ 与 $-2/5$。对每个原生单门，使用范数推导中的有理左右相似输运该对输入。每侧取标准与目标的体对角向量之和，二者反足时改用 $(0,1,-1,0)$。

对全部 $64\times288$ 个单门及有符号作用组合作精确乘法，输运后的两项锐角读数恰在该单门的稳定子上相同。在每个作用后的向量上用有理式 $|\langle v,avb^*\rangle|/\|v\|^2$ 计算读数。保持等价的作用给出的两项读数都为 $2/5$。其余作用中，两项读数的绝对差最小为 $g=14525032/689020605$，有序读数对到 $(2/5,2/5)$ 的上确界范数距离最小为 $d=48821/1562405$。

设每项锐角读数可独立承受至多 $\eta$ 的绝对误差。仅凭观测差分类的充要条件为 $4\eta<g$。保持等价时观测差至多为 $2\eta$，其余作用则至少给出 $g-2\eta$，在取等点两个可达区间接触。若观察者保留两项观测且已知规定的读数对，锐条件为 $2\eta<d$。以规定读数对和一个最近的不保持输出为中心的两个闭测量盒，恰在各自半径达到上确界范数间距的一半时相交。这些界对应所给制备对与有限原生作用集。

### 有限有理重叠测验的线性稳定性 {#sec-ch38-12-memory-native-overlap-stability}

**有限投影模型（`MODEL`）。** 对任意实正交作用 $H$，记 $N=H^*MH$，并以 $P$ 投影到单门不动平面。记 $\delta=\|H^*PH-P\|$。把有理基 $e_1=1$、$e_2=i+j+k$、$e_3=i-j$、$e_4=i+j-2k$ 如前输运到该单门。共同相似尺度在所有比较中消去，平方长度 $w_i$ 可取 $1,3,2,6$。采用以下 29 对原始锐角读数相等的输入。

- 对每个 $i<j$，在 $t=1,2$ 时比较 $e_i+t e_j$ 与 $e_i-t e_j$。
- 对每个 $i<j$ 与 $\ell\notin\{i,j\}$，比较 $e_i+e_j+e_\ell$ 与 $e_i-e_j+e_\ell$。
- 在每个平面内分别以 $e_i$ 比较 $e_j$ 和 $e_i+e_j$。
- 比较输运后的有向读数为 $2/5$ 与 $-2/5$ 的一对 $v_+,v_-$。

设 $\varepsilon$ 为应用 $H$ 后在这些输入对上最大的锐角读数差，则

$$
\varepsilon\le3\delta,\qquad \delta\le1000\varepsilon.
$$

当 $\varepsilon\le10^{-3}$ 时，反演界可收紧为 $\delta\le(400/3)\varepsilon$。第一条不等式来自每项读数至多变化 $\|N-M\|=(3/2)\delta$。

为证反演界，记 $A_i=\langle e_i,Ne_i\rangle$ 与 $B_{ij}=\langle e_i,Ne_j\rangle$。变号比较及 $||u+v|-|u-v||=2\min(|u|,|v|)$ 给出

$$
\min(|A_i+t^2A_j|,\ 2t|B_{ij}|)\le\tfrac12\varepsilon(w_i+t^2w_j),\qquad t=1,2.
$$

若 $|B_{ij}|>(15/4)\varepsilon$，由两个 $t$ 得 $|A_i|,|A_j|\le13\varepsilon$。因 $\sum_i A_i/w_i=1$，在所述小误差下有另一指标 $\ell$ 满足 $A_\ell\ge1/4$。同样的对比较迫使通向此指标的两项非对角元绝对值均至多为 $(15/4)\varepsilon$。在三项比较中，共同项至少为 $1/4-(67/2)\varepsilon>9\varepsilon$，故 $2|B_{ij}+B_{j\ell}|\le9\varepsilon$。于是每项 $|B_{ij}|$ 至多为 $(33/4)\varepsilon$。

同平面两项比较使归一化对角值 $C_i=A_i/w_i$、$C_j=A_j/w_j$ 相差至多 $75\varepsilon$。若同号，第一项比较已给 $\varepsilon$ 的上界。若异号，写 $C_j=-C_i+\Delta$、$|\Delta|\le\varepsilon$。由不等长度权和非对角界，$e_i+e_j$ 的有向值绝对值至多为 $(5/7)|C_i|+(37/4)\varepsilon$。第二项比较给出 $|C_i|$ 至多 $36\varepsilon$、$|C_j|$ 至多 $37\varepsilon$。因而由正交归一基中的行和界，$N$ 距一个分块标量矩阵至多 $100\varepsilon$。特征值扰动再使此块矩阵距 $M$ 或 $\tfrac12 I-M$ 至多 $100\varepsilon$。若为交换情形，有向碰撞对留下至少 $4/5-400\varepsilon$ 的锐角读数差，大于 $\varepsilon$。故 $\|N-M\|\le200\varepsilon$。更大 $\varepsilon$ 时用 $\delta\le1$。

这些常数给出线性反演指数。将一条线转入正交补便可产生任意小的正 $\delta$，仍满足 $\varepsilon\le3\delta$，所以该指数为锐。

### 十次等价比较及其两种误差尺度 {#sec-ch38-12-memory-native-ten-comparisons}

**有限投影模型（`MODEL`）。** 在同一单门的两有理特征平面上使用前述基 $e_i$。在每个平面内以 $e_i$ 分别比较 $e_j$、$e_i+e_j$ 与 $e_i-e_j$。设 $C_i,C_j$ 为 $N=H^*MH$ 的归一化对角值，第一项比较给出共同绝对值 $r$。其余两项要求 $|D+w|=|D-w|=r$，其中 $D$ 为按长度加权的对角平均，$w$ 为归一化交叉项。由此 $Dw=0$。若 $r=0$，两项均为零。若 $r>0$，基向量长度不同，$r$ 与 $-r$ 的加权平均无法为零，故 $w=0$。再由 $|D|=r$ 得两值同号。六次比较使 $N$ 的两个对角块均为标量，记为 $aI_2$ 与 $dI_2$。

由迹得 $a+d=1/2$。谱恒等式 $N^2-\tfrac12N-\tfrac12I=0$ 给交叉块 $BB^*=(1-a)(a+1/2)I_2$。若 $B$ 非零则可逆。再对 $q=e_3,e_4,e_3+e_4$ 分别比较 $e_1+q$ 与 $e_1-q$。三个共同项分别为 $a+2d$、$a+6d$ 与 $a+8d$，至多一项为零。其余各项的相等性迫使 $\langle e_1,Nq\rangle=0$。三个 $q$ 中任两个张成正交补平面，故交叉块首行归零，并有 $B=0$。第十次比较采用上面的有向碰撞对，排除两个标量互换。因而十次比较即可对任意实正交作用 $H$ 核验 $N=M$。

记 $Q=H^*PH$，令这些输入对的最大锐角余弦差为 $\varepsilon$。由紧性及精确判据，充分小的 $\varepsilon$ 迫使 $N$ 接近 $M$。在正交归一特征基中，借两项与 $e_1$ 的比较对照 $e_1+e_2$ 和 $e_1-e_2$。两项在 $M$ 附近的有向读数均为正，给出 $N_{12}=O(\varepsilon)$。$q=e_4,e_3+e_4$ 的两个跨平面比较在该邻域内均有负的有向读数，给出两个独立线性界，故 $N_{13},N_{14}=O(\varepsilon)$。谱恒等式的首对角元给出

$$
(1-N_{11})(N_{11}+1/2)=\sum_{j=2}^4|N_{1j}|^2.
$$

因此 $1-N_{11}=O(\varepsilon^2)$。与 $e_2$ 的比较给出 $1-N_{22}=O(\varepsilon)$。由 $\|Q-P\|_{\mathrm F}^2=(4/3)((1-N_{11})+(1-N_{22}))$ 得平方根反演。为达到指数，将 $e_2$ 的直线朝 $e_3$ 的直线转过小角 $\theta$。$e_1$ 的跨平面比较仍相等，其余各差均为 $O(\theta^2)$。第一对恰相差 $(3/2)\sin^2\theta$，而平面移动量为 $|\sin\theta|$。

若最大误差改作锐角的弧度差 $\eta$，则 $\varepsilon\le\eta$。首行估计给出 $\arccos N_{11}=O(\eta)$，第一项角度比较给出 $\arccos N_{22}=O(\eta)$。两项对角亏量均为 $O(\eta^2)$，同一投影恒等式给出线性反演界。在取等指数的转动族中，第一项角度差为 $2\arcsin((\sqrt3/2)|\sin\theta|)$，其余角度差均为 $O(|\theta|)$。故角误差的线性指数为锐。

### 全部原生门字作用的读出等价 {#sec-ch38-12-memory-native-word-stabilizers}

**有限投影模型（`MODEL`）。** 对 §38.18 的原生测试门字 $G(x)=ax\bar b$，写 $a=s+A$、$b=t+B$，其中 $A,B$ 为纯四元数。带符号重叠是 $M=(G+G^*)/2=stI-L_A R_B$ 的归一化二次型，$L_A$、$R_B$ 分别表示左乘和右乘。读数取其绝对值。若有标量因子，读数恒定。否则 $M$ 的两个特征空间各为二维，特征值分别是跨越零的 $st\pm\|A\|\|B\|$。

**等价判据（`ARGUED`）。** 若实正交作用 $H$ 保持读数相等，则 $H^*MH$ 的带符号商在 $M$ 的每条带符号纤维上连续且取绝对值后恒定。单位球面上的纤维为两个圆的直积，端点处为单个圆，故带符号商本身恒定。两平面内各自旋转的不变性使 $H^*MH$ 在每个平面上为标量，并保有原谱。两种分配是 $M$ 和 $2stI-M$。$st=0$ 时两者都保持绝对值。$st\ne0$ 时，取原商为充分小的 $u,-u$，其中 $u>0$，交换后绝对值不同，所以只保留 $M$。

只对有理射影输入要求等价、在实环境空间读取变换后射线时，同一判据仍成立。与有理矩阵 $M$ 对易的斜对称矩阵由有理线性方程定义。其有理解的 Cayley 变换作用于有理射线，并在两平面的独立旋转中稠密。由连续性把有理射线上的不变性延至实射线。两个半标量因子的情形先选择测试门字符号使 $st=1/4$，再把带符号读数为 $2/5,-2/5$ 的有理碰撞输运至两条轴。交换后绝对值为 $1/10,9/10$。

对原生载运 $H(x)=cx\bar d$，共轭将两轴变为 $\bar c A c,\bar d B d$。两个非零 $L_XR_Y$ 算子相等时，因子至多相差互为倒数的实倍数，因为同为左乘与右乘的算子只能乘实标量。轴长固定，载运只能逐轴保持或反向。保住一条无向坐标轴的 Hurwitz 单位有八个，保住一条无向体对角线的有六个，后六者全都保住定向。这来自四面体旋转作用在三条坐标轴与四条无向体对角线上的稳定子。因此 $st\ne0$ 时的附加符号条件在原生作用中自动满足。

| 测试门字的因子类型 | 签名测试门字 | 保持等价的签名作用 | 保持等价的射影作用 | 保持等价的单步字母 |
| --- | ---: | ---: | ---: | ---: |
| 至少一个标量 | 46 | 288 | 144 | 64 |
| 两个纯因子 | 18 | 32 | 16 | 0 |
| 一个纯因子与一个半标量 | 96 | 24 | 12 | 0 |
| 两个半标量 | 128 | 18 | 9 | 4 |

签名计数将两因子同时取负视为同一个作用。射影计数再将 $H$ 与 $-H$ 等同。单步字母由半标量因子组成，每个因子循环置换坐标轴，并保住自身的体对角线，得到末列。**有限复放（`CERT`）。** 将 Hurwitz 因子加倍，用整数组枚举八个带符号坐标单位和半标量单位的十六种符号组合。两侧因子作用于坐标基得到整数载运矩阵 $4H$。令 $C=8(M-stI)$，判断 $(4H)^\top C(4H)$ 是否等于 $16C$，并在 $st=0$ 时也接受 $-16C$。整数矩阵共轭与四元数共轭在全部 82,944 个有序测试与载运对上逐项吻合。

将制备域限制为一条门轨道可能扩大稳定子。在 $[1]$ 的轨道上，测试 $x\mapsto ix\bar i$ 对四条坐标射线读一，对八条半单位射线读零。由 $(1+i+j+k)/2$ 给出的共轭保持这两个集合。在完整有理制备域中，$[1]$ 和 $[1+i]$ 均读一，而共轭后的两条射线分别读一和零。

### 射影刚性所需的最少测试门字 {#sec-ch38-12-memory-native-three-word-rigidity}

**有限投影模型（`MODEL`）。** 取三个单步门字，因子对为 $(u,u),(v,u),(w,v)$，其中 $u=(1+i+j+k)/2$、$v=(1+i-j-k)/2$、$w=(1+i+j-k)/2$。令 $A=i+j+k$、$B=i-j-k$、$C=i+j-k$。三个对称部去掉标量中心之后分别正比于 $L_AR_A,L_BR_A,L_CR_B$。各测试的标量中心非零，因此保持其读出等价的载运与其对称部对易。

**共同交换子代数（`ARGUED`）。** 令 $n=A\times B$。与前两个测试对易的算子也与 $L_n$ 对易，后者来自两测试乘积的纯四元数左因子。$e,f\in\{1,i,j,k\}$ 时，$L_eR_f$ 构成实自同态空间的一组正交基，这由 $\operatorname{tr}(L_pR_q)=4\operatorname{Re}(p)\operatorname{Re}(q)$ 得出。与 $n$ 对易的左因子由 $1,n$ 张成，故算子可写为 $X=R_q+L_nR_r$。与 $L_AR_A$ 对易给出 $Aq=qA$ 和 $Ar=-rA$，因为 $nA=-An$，且左因子 $A,nA$ 独立。

写 $C=an+p$，其中 $p\perp n$，本例中 $a,p$ 均非零。与 $L_CR_B$ 的对易子含三个独立左因子 $C,1,np$，相应右系数为 $Bq-qB$、$-a\|n\|^2(Br-rB)$ 和 $Br+rB$。于是 $r=0$，而 $q$ 与 $A,B$ 均对易，故为实数。正交载运只剩 $I,-I$。前述有理输入的等价判据给出相同结论。

为证明两个测试门字不足以在 $O(4)$ 上达到这一结论，取一个非常值测试的谱平面投影 $P$，另取对称对合 $J$，其两个特征平面取自第二个测试。在 $\operatorname{ran}P$ 选压缩 $PJP$ 的单位特征向量 $x$。由 $PJx$ 是 $x$ 的倍数、$J^2=I$，$x,Jx$ 张成的空间对 $P,J$ 均不变。该空间非零且至多二维。在此空间取负、在其正交补取恒等的正交作用，与两个对称部均对易，并且与 $I,-I$ 均不同。常值读数允许所有正交载运。因此完整正交群至少需要三次门字测试。

在原生群中用 $(u,u)$ 与 $(w,v)$ 即可。每侧的两条体对角线不同，其阶为三的四面体稳定子交为平凡群。两侧提升仅余中心单位，所得作用为 $I,-I$。前表表明任一单词测试至少留下九个原生射影作用，故原生群至少需要两次门字测试。

**有限复放（`CERT`）。** 对三个对称部 $M_i$，在矩阵单位基上构造 $\mathcal C(X)=([M_i,X])_{i=1}^3$，各项取 Frobenius 范数。$\Pi_I$ 表示到标量直线的投影。有理复算给出 $\mathcal C^*\mathcal C+\Pi_I-(7/16)I_{16}$ 从一阶到十六阶的顺序主子式均为正，故在迹为零的子空间中 $\mathcal C^*\mathcal C\ge 7/16$。由此

$$
\min_{\sigma=\pm1}\|H-\sigma I\|_{\rm op}
\le \frac8{\sqrt7}\left(\sum_{i=1}^3\|H^*M_iH-M_i\|_{\rm F}^2\right)^{1/2}.
$$

令 $\alpha=\operatorname{tr}(H)/4$。因 $\|H-\alpha I\|_{\rm op}\ge1-|\alpha|$，离较近标量符号的距离至多为 $2\|H-\alpha I\|_{\rm F}$。每项共轭误差的 Frobenius 范数等于对应对易子的范数。

### 临界线 Cayley 制备的坐标预算 {#sec-ch38-12-memory-rh-rational-preparation}

**条件投影模型（`MODEL`）。** 零点目录以经典 RH 为条件。高度 $\gamma>0$ 的理想锐角重叠为 $c(\gamma)=2\gamma/\sqrt{1+4\gamma^2}$。令 $u=(1+i+j+k)/2$，原生字母 $x\mapsto ux\bar u$ 固定 $1$，将 $i$ 送到 $j$。对正整数 $p,q$，在 $q+pi$ 上的重叠为 $q^2/(p^2+q^2)$。原始整数坐标的上界为 $B$ 时，从该重叠恢复的理想高度属于有限集合 $D_B$，其值为

$$
F(q/p),\qquad F(r)=\frac{r^2}{2\sqrt{1+2r^2}},\qquad 1\le p,q\le B.
$$

**舍入估计（`ARGUED`）。** 对 $T\ge2$ 与整数 $B\ge16T$，在 $[T,2T]$ 上距 $D_B$ 的最坏误差介于 $(\sqrt2/6)T/B$ 与 $8\sqrt3 T/B$ 之间。令 $r_-=F^{-1}(T)$、$r_+=F^{-1}(2T)$。当 $r\ge1$ 时，$r/(2\sqrt3)\le F(r)\le r/(2\sqrt2)$ 且 $1/6<F'(r)<1$。取 $p=\lfloor B/(2r_+)\rfloor$，对任一 $r\in[r_-,r_+]$ 将 $pr$ 舍入为最近整数 $q$。于是 $p\ge B/(4r_+)$、$q\le B$，并且 $|q/p-r|\le2r_+/B$，得到上界。

求下界时令 $m=\lceil r_-\rceil$、$K=\lfloor(B-1)/m\rfloor$。由于 $[r_-,r_+]$ 长度大于 $T$，它包含 $[m,m+1/K]$。合规的 $q/p>m$ 满足 $q\ge mp+1$，故 $p\le K$ 且 $q/p\ge m+1/K$。两端点均可制备。对应高度缺口的中点与 $D_B$ 的距离至少为 $1/(12K)\ge m/(12B)\ge(\sqrt2/6)T/B$。

允许任意原生门字 $G$ 与四个绝对值不超过 $B$ 的整数坐标时，非零输入 $x$ 的锐角读出亏量为 $\min_\pm\|Gx\pm x\|^2/(2\|x\|^2)$。两个差向量均在 Hurwitz 整环内，因此正亏量至少为 $1/(8B^2)$。带上的理想亏量满足 $1-c(\gamma)\le1/(8T^2)$。若误差不超过理想亏量的一半，则 $B\ge\sqrt{2/3}\,T$。为达到此相对精度，取 $p=1$，将 $F^{-1}(\gamma)$ 舍入为 $q$，线性于 $T$ 的预算即足够。所得 $q$ 偏离 $r=F^{-1}(\gamma)$ 至多一成，制备亏量与理想亏量之比 $(1+r^2)/(1+q^2)$ 介于 $100/121$ 和 $100/81$ 之间。

对充分大的 $T$，完整 RH 零点高度目录 $Z_T$ 具有前述覆盖半径 $b_T=C/\log\log T$。到 $D_B$ 的距离是 $1$-Lipschitz，故目录最坏误差与连续带误差相差至多 $b_T$。当 $b_T=o(T/B)$ 时，误差的 $T/B$ 阶转移到目录。分辨率更细时，误差取决于实际零点相对 $D_B$ 的位置。上述依赖高度的舍入给出原生字母所用的制备。

### 四个整数四元数坐标的高度精度 {#sec-ch38-12-memory-rh-four-coordinate-budget}

**条件投影模型（`MODEL`）。** 在实高度带 $[T,2T]$ 上，令 $E(T,B)$ 为目标高度到可制备高度有限集的最大距离。允许任意原生门字和每个坐标绝对值不超过 $B$ 的整数输入。目标取实际零点时使用经典 RH。对 $T\ge2$ 与整数 $B\ge96T$，

$$
\frac{T}{72B^2}\le E(T,B)\le\frac{4608T}{B^{3/2}}.
$$

**纵向舍入（`ARGUED`）。** 用 $(1+i+j+k)/2$ 对 $x=q+b(i+j+k)+p(i-j)$ 作共轭。固定平面上的平方范数为 $q^2+3b^2$，正交补上的为 $2p^2$。令 $r=(q^2+3b^2)/p^2$。$r>1$ 时重叠为 $(r-1)/(r+2)$，解码高度是 $G(r)=(r-1)/(2\sqrt{6r+3})$。

对目标 $\gamma$ 取 $r=G^{-1}(\gamma)$。$r\ge2$ 时有 $\sqrt r/12\le G(r)\le\sqrt r/(2\sqrt6)$，故 $24T^2\le r\le576T^2$。取 $p=\lfloor B/(96T)\rfloor$，令 $R=p\sqrt r$、$q=\lfloor R\rfloor$。对于 $D=R^2-q^2\le2R$，将 $\sqrt{D/3}$ 舍为最近整数 $b$，给出 $|q^2+3b^2-R^2|\le4\sqrt R$。由于 $R\le B/4$、$0\le b\le R$ 且 $q^2+3b^2\ge R^2/2$，四个坐标均在预算内。新比值至少为 $r/2$，两比值之间 $G'\le1/(16T)$。高度误差至多 $\sqrt B/(8Tp^2)\le4608T/B^{3/2}$。

**分母缺口（`ARGUED`）。** 原生门字矩阵的每列都是 Hurwitz 单位，元素均为半整数。有限制备高度的锐角亏量倒数是 $z=2\|x\|^2/K$，其中 $K=2(\|x\|^2-|\langle x,Gx\rangle|)$ 为正整数。带上亏量至多 $1/(8T^2)$，故 $K\le B^2/T^2$。令 $K_0=\lfloor B^2/T^2\rfloor$。对任一整数 $n$，这样的有理数 $z$ 无法落在 $(n,n+1/K_0)$。理想值 $z(\gamma)=1+4\gamma^2+2\gamma\sqrt{1+4\gamma^2}$ 在带上的导数介于 $8\gamma$ 与 $18\gamma$ 之间，其值域包含完整的此类缺口。拉回的高度缺口长度至少为 $1/(36TK_0)$，中点给出下界。

上界适用于实际 RH 目录。由 $O(T\log T)$ 的零点计数，长度为 $T$ 的带上目录覆盖半径至少为 $1/\log T$ 阶。$B\ge96T$ 时，此处连续带误差是 $O(T^{-1/2})$，故仅凭覆盖半径比较，渐近下界为零。连续带的锐指数及实际零点的定量正下界仍待确定。

### 三门字测试的线性余弦稳定性 {#sec-ch38-12-memory-native-three-word-cosine}

**有限投影模型（`MODEL`）。** 对前文的三个门字 $(u,u),(v,u),(w,v)$，以 $x\mapsto cx\bar d$ 将 $(u,u)$ 的十对比较输运过去，因子对取 $(c,d)=(1,1),(i,1),(i+j,i)$。这些有理相似变换把原特征空间送到相应的特征空间，保持平方长度比例 $1,3,2,6$。结合单词十对判据和共同交换子代数，三十对比较的精确零集为 $\{I,-I\}$。

**切空间判据（`ARGUED`）。** 对每个门字，在输运后的基中取 $q=e_4,e_3+e_4$，比较 $e_1+q$ 与 $e_1-q$。两个比较的带符号参考值分别为 $-2/7,-1/3$。若 $X$ 是载运在恒等作用处的斜对称切向量，两绝对读数之差的导数为

$$
\frac{6\langle q,Xe_1\rangle}{\|e_1\|^2+\|q\|^2}.
$$

对称部的变化率为 $[M,X]$，两平面的特征值之差为 $3/2$。参考载运附近的两个带符号读数为负，从而确定导数的符号。

**有限复放（`CERT`）。** 在坐标 $X_{01},X_{02},X_{03},X_{12},X_{13},X_{23}$ 下，三个基中 $q=e_3,e_4$ 给出的六条未加权线性式的矩阵为

$$
\begin{pmatrix}
-1&1&0&0&0&0\\
-1&-1&2&0&0&0\\
-1&0&0&0&1&0\\
-1&0&0&-2&-1&0\\
0&-2&0&0&0&2\\
-2&0&-4&0&2&0
\end{pmatrix}.
$$

该矩阵的行列式为 $32$，归一化比较导数的行列式为 $-512/343$。逆函数定理给出恒等作用附近的线性反演，误差取这六对中最大的余弦差。整体取负不改变读数，故 $-I$ 附近也成立。由紧性与三十对比较的精确零集，估计可扩展到整个 $O(4)$。每对比较的残差也由到两个标量符号的距离线性控制。

固定 $1,i,k$、反向 $j$ 的反射也使六对局部比较的残差归零。它固定输运后的首射线 $[1],[i],[1+k]$，三者是对应门字的正特征射线。所选的补平面方向经反射后仍与各自固定首射线正交，因此两个镜像读数仍相等。

### 七对比较的线性余弦反演 {#sec-ch38-12-memory-native-seven-linear-cosine}

**有限比较设计（`MODEL`）。** 在平方长度比例为 $1,3,2,6$ 的有理特征基中，比较 $e_1$ 与 $e_2,e_1+e_2,e_1-e_2$。再分别比较 $3e_1\pm2e_3$、$5e_1\pm2e_4$ 与 $e_2\pm e_3$ 的两个符号。末对是 $2e_2+e_4$ 与 $e_4$，带符号参考值为 $1/2,-1/2$。令 $\varepsilon$ 为各对绝对重叠之差的最大值，$\delta$ 为共轭后的正特征平面投影与原投影的算子距离。

**对角块谱配对（`ARGUED`）。** 把 $N=H^*MH$ 的正平面投影写成 $UU^*$，其中 $U=\binom{X}{Y}$ 为二列等距矩阵。对角块是 $XX^*,YY^*$。方阵 $XX^*,X^*X$ 有相同的谱，$YY^*,Y^*Y$ 亦然，故 $X^*X+Y^*Y=I$ 使两块按 $\lambda\mapsto1-\lambda$ 配对。于是 $N$ 的对角块 $A,D$ 与各自标量均值 $a,d$ 的算子偏差相等。

第一平面的三次比较给出 $||C_j|-r|\le\varepsilon$ 和 $||m\pm v|-r|\le\varepsilon$，其中 $r=|C_i|$、$m=(C_i+3C_j)/4$、$v=(\sqrt3/2)A_{12}$，矩阵元素取自标准正交基。故 $\min(|m|,|v|)\le\varepsilon$，且 $r-\varepsilon\le |m|+|v|\le r+\varepsilon$。对角项同号时 $|m|\ge r-3\varepsilon/4$，异号时 $||m|-r/2|\le3\varepsilon/4$。若 $|m|>\varepsilon$，第一式给 $|v|\le\varepsilon$，异号时再得 $r\le11\varepsilon/2$。若 $|m|\le\varepsilon$，两种符号下都由 $|m|$ 的下界得 $r\le7\varepsilon/2$。于是 $|C_i-C_j|\le12\varepsilon$、$|A_{12}|\le3\sqrt3\varepsilon$，两个对角块的偏差均至多 $8\varepsilon$。

$\varepsilon\le10^{-3}$ 时，三对混合读数的中点为正。正平面权重为 $9/17,25/49,3/5$，结合 $a+d=1/2$ 与 $|a-d|\le3/2$，标量均值至少为 $1/10$，偏差至多 $8\varepsilon$。三对绝对读数之差将元素 $13,14,23$ 的绝对值限制在 $\varepsilon$ 内。对交叉块 $B$，谱恒等式 $BB^*=(I-A)(A+I/2)$ 结合其首行与二次多项式在 $[-1/2,1]$ 上的 $3/2$ Lipschitz 界，给出 $\|B\|^2\le24\varepsilon+2\varepsilon^2$。两个均值各距一个谱端点至多 $17\varepsilon$。故 $N$ 距 $M$ 或 $I/2-M$ 小于 $0.181$。交换后的谱分配在末对上给出单位间隙，所以小误差时选择 $M$。

$M$ 附近末对的带符号和为 $(2/3)N_{22}+(4/3)N_{44}+(2\sqrt2/3)N_{24}$，其绝对值至多 $\varepsilon$。两对角项各距参考值至多 $23\varepsilon$，先得 $\delta\le51\varepsilon$。进一步，$(Q-P)^2$ 的两个对角块是 $I-Q_{++}$ 与 $Q_{--}$，加权对角项因此至多 $2\delta^2$。用三对混合比较的精确权重，交叉块逐项满足

$$
|B|\le \varepsilon
\begin{pmatrix}
17/(24\sqrt2)&49/(40\sqrt6)\\
5/(4\sqrt6)&3/(2\sqrt2)
\end{pmatrix}
+\frac3{\sqrt2}\delta^2 E_{22}.
$$

记矩阵为 $C$。逐项非负上界控制算子范数，故 $\delta\le(2/3)\|C\|_{\rm op}\varepsilon+(1+\sqrt2)\delta^2$。由于 $(2/3)\|C\|_{\rm op}<0.906$，以初步上界先后代入两次可得 $\delta\le0.909\varepsilon$。超过小误差阈值时由 $\delta\le1$ 得全局上界 $\delta\le1000\varepsilon$。正向上界为 $\varepsilon\le3\delta$。交叉导数为 $C$ 的切向量使三对混合比较和末对的导数绝对值均为一，平面内比较的导数为零。该方向达到锐极限反演因子 $(2/3)\|C\|_{\rm op}$。

### 六对全局等价比较及其反演指数 {#sec-ch38-12-memory-native-six-exact-cosine}

在七对设计中移去 $e_2+e_3$ 与 $e_2-e_3$ 的混合比较。第一平面三对读数精确相等，仍令第一对角块为标量，配对的另一块也是标量。余下两对混合读数的中点为正，绝对读数相等迫使 $B$ 的首行为零。恒等式 $BB^*=(1-a)(a+1/2)I$ 给出 $B=0$。末对排除交换后的谱分配，故精确零集仍为 $N=M$。

当 $\varepsilon\le10^{-3}$ 时，前述对角偏差与交叉块首行估计仍给出

$$
\delta\le\frac23\bigl(25\varepsilon+\sqrt{24\varepsilon+2\varepsilon^2}\bigr)
\le4\sqrt\varepsilon.
$$

为达到该指数，将 $e_2$ 所在直线向 $e_3$ 旋转 $\theta$。令 $s=\sin\theta$。当 $|s|$ 足够小时，三个平面内残差分别为 $(3/2)s^2,(9/8)s^2,(9/8)s^2$，两对混合比较保持相等。末对带符号值为 $1/2-s^2,-1/2$，绝对差为 $s^2$。故 $\varepsilon=(3/2)s^2$，而 $\delta=|s|$。这六对比较的平方根反演指数是锐的。

## 38.12.3 破解闵可夫斯基负号之谜：正定勾股移项求余与记忆分类切面旋转 {#sec-ch38-12-3}

这套记忆舒尔补分类机制，一举解开了现代物理学最令人费解的形式谜团之一：**为什么欧氏几何与希尔伯特内积空间的毕达哥拉斯定理全是加号 `+`，而爱因斯坦—闵可夫斯基时空度规 $d\tau^2 = dt^2 - dx^2$（自然单位制 $c = 1$）里却冒出一个减号 `-`？**

放回 $\mathrm{AXIOM}\text{-}\Omega$ 与 $\mathbf{Math}_\Omega$ 的有理保正账本中，这个困扰学界百年的减号并非宇宙在本体层长着怪异的不定号双曲马鞍，而仅仅是一次**正定总预算移项求余减法**（代数移项与有理参数化属 `手工推导`，闵氏零光锥唯一性与双曲范数恒等式由 `LEAN ✓` 锁定，与狭义/广义相对论的物理对应及双曲助推边界见文末文献注记）：

1. **宇宙底层的真实主频守恒式全是加号**：设系统走过 $\Delta N$ 拍公共比较主频（在共享比较节拍账本下记参考钟总步数为 $\Delta t \equiv \Delta N > 0$），其中投影入内部记忆窗用于刷新自我状态的等效步数为 $\Delta\tau$（占比 $\kappa_{\mathrm{mem}} = \frac{\Delta\tau^2}{\Delta t^2}$），溢出至正交补空间用于切换外部地址的等效步数为 $\Delta x$（占比 $1 - \kappa_{\mathrm{mem}} = \frac{\Delta x^2}{\Delta t^2}$）。由正交补勾股正定律，两项非负平方和严格等于总比较节拍平方：
   $$
   \Delta\tau^2 + \Delta x^2 \;\equiv\; \Delta t^2.
   $$
2. **主观记忆求余一步生出闵氏负号**：由于受限观察者只能凭自身内部记忆寄存器的刷新帧数来感知固有时 $\Delta\tau$，观察者向总账发出的提问天然是求余式的——*“在总主频预算 $\Delta t^2$ 中，扣掉被外部空间寻址分流掉的份额 $\Delta x^2$，留给我刷新自身记忆的净额度还剩多少？”* 将 $+\Delta x^2$ 移至等号右侧，正定圆方程当场化作闵可夫斯基不变量二次型：
   $$
   \Delta\tau^2 \;=\; \Delta t^2 - \Delta x^2 \;=\; \Delta t^2\bigl(1 - v^2\bigr), \qquad v := \frac{\Delta x}{\Delta t}.
   $$
   固定非零固有时记忆净额 $\Delta\tau = 1$ 时，不同外部运动分流下的 $(\frac{\Delta t}{\Delta\tau}, \frac{\Delta x}{\Delta\tau}) = (\cosh r, \sinh r)$ 落在博戈留波夫双曲范数守恒曲线 [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation)（$\lvert\cosh r\rvert^2 - \lvert\sinh r\rvert^2 = 1$）与闵可夫斯基零光锥刚性 [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)（凡在零光锥 $\Delta t^2 - \lVert\Delta\mathbf{x}\rVert^2 = 0$ 上恒为零的实二次型必为标准闵氏二次型的标量倍，`LEAN ✓`）之上；在 $\mathbf{Math}_\Omega$ 中代入有理半切参数 $u = \frac{m}{n} \in \mathbb{Q} \cap [0, 1)$（对应斜率比 $[p : q] = [\Delta x : \Delta\tau] = [2mn : n^2 - m^2]$），无需任何双曲超越函数即可同时有理化圆周分账与双曲洛伦兹因子：
   $$
   v = \frac{2u}{1 + u^2} \in \mathbb{Q}, \qquad \frac{\Delta\tau}{\Delta t} = \frac{1 - u^2}{1 + u^2} \in \mathbb{Q}, \qquad \gamma = \cosh r = \frac{1 + u^2}{1 - u^2} \in \mathbb{Q}, \qquad \gamma v = \sinh r = \frac{2u}{1 - u^2} \in \mathbb{Q}, \qquad \gamma^2 - (\gamma v)^2 \equiv \mathbf{1}.
   $$

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="minkowski-minus-from-pythagorean-budget" height="540"}
**正定勾股预算移项生出闵可夫斯基减号实验卡（`minkowski-minus-from-pythagorean-budget`）。** 同台对照三元球面上的正定加号总账 $\Delta\tau^2 + \Delta x^2 = \Delta t^2$ 与观察者求余移项后的闵氏双曲轨迹 $\cosh^2 r - \sinh^2 r = 1$（有理参数 $u = 1/2$ 时给出精确分数 $\gamma = 5/3$、$\gamma v = 4/3$，$(5/3)^2 - (4/3)^2 = 9/9 = 1$），并可拨动视界负载滑杆观察 $\eta_{\mathrm{load}} = 1/2$ 分水岭与 $\eta_{\mathrm{load}} \to 1$ 的 $90^\circ$ 归档翻转（`eq_smul_minkowski_of_null` 与 `bogoliubov_norm_conservation` 标绿色 `LEAN ✓`）。
:::

**从钟史反演空间速率（手工推导）。** 在共同坐标钟下，取两条值域在 $[p,q]$ 内的无量纲速率曲线，其中 $0\le p\le q<1$。两路在起点同速，在终点也同速。设 $A>0$，两条曲线均为 $A$-Lipschitz，等价地，均绝对连续且几乎处处满足 $|u_i'|\le A$。若 $A=0$，共同起始速率使两条曲线完全重合。令 $h=\|u_1-u_0\|_\infty$、$m=p+h/2$，并记钟亏率 $F(u)=1-\sqrt{1-u^2}$。两条累计固有时曲线的最大绝对差至少为
$$
C_p(h)=\frac{1}{2A}\int_0^h [F(m+r/2)-F(m-r/2)]\,dr.
$$
在最大速差时刻的两侧，速率包络迫使累计钟差至少变化 $2C_p(h)$。若 $T\ge4h/A$，可用三个交替的三角速差脉冲与共同斜坡，使最大钟差等于 $C_p(h)$，同时保持两路等长、同终钟且起止速率均为 $p$。两条候选若都在累计误差 $\eta$ 内拟合同一记录，须满足 $C_p(h)\le2\eta$。当 $p=0$ 时，$C_0(h)=h^3/(8A)+O(h^5/A)$。固定 $p>0$ 时，首项为 $ph^2/(4A\sqrt{1-p^2})$。因此允许静止会把最坏速率反演的误差阶从平方根变成立方根。这个读数条件也适用于 [§29.5.1 的两条正交路径](ch34-s04-infinitesimal-trihedron.md#sec-ch34-4-1) 所用的超静态圆球时钟。 [锐界构造与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7271281653)

进一步审视**双观察者同时性错位与引力视界翻转（`MODEL` 对照经典相对论边界）**：携带着不同运动状态的观察者 $A$ 与 $B$，在本书模型中对应三元流形上相差一枚有理凯莱旋子 $\mathbf{R}(\boldsymbol{\sigma}_{AB}) \in \mathrm{SO}(3, \mathbb{Q})$ 的两套记忆子空间 $\mathcal{W}_A$ 与 $\mathcal{W}_B = \mathbf{R}(\boldsymbol{\sigma}_{AB})\mathcal{W}_A$。对宇宙中完全相同的两起事件圆弧 $\Gamma$，落入 $\mathcal{W}_A^\perp$ 正交盲区的分量被 $A$ 归类为“同时并存的纯空间距离”（$\kappa_{\mathrm{time}}^{(A)} = 0,\; \kappa_{\mathrm{space}}^{(A)} = 1$），而同一段圆弧斜切入 $\mathcal{W}_B$ 的记忆槽内，立即被 $B$ 归类为“先后演化的时间历史”（$\kappa_{\mathrm{time}}^{(B)} > 0$）。注意数学精度边界：在共享节拍圆 $\Delta\tau^2 + \Delta x^2 = \Delta t^2$（爱泼斯坦时空图）上旋转记忆切面是紧致正交变换，而物理惯性系之间的亚光速洛伦兹助推 $\mathrm{SO}^+(1,3)$（$u \in [0, 1),\; \lvert v\rvert < 1$）是严格保持不定间隔符号 $\operatorname{sgn}(\Delta t^2 - \Delta x^2)$ 不变的非紧双曲变换（对类空间隔产生同时性相对性 $\Delta t_B \neq 0$，但不会将类空间隔翻转为类时因果序；紧致 `MODEL` 中完整的 $90^\circ$ 空时互换 $\sigma = 1$ 则对应超出亚光速 $\mathrm{SO}^+(1,3)$ 的光锥／视界极限 $u \to 1$）；同样地，在史瓦西外度规 $ds^2 = -(1 - r_s/r)dt^2 + (1 - r_s/r)^{-1}dr^2 + r^2 d\Omega^2$ 中，全息负载比 $\eta_{\mathrm{load}}(r) := \frac{r_s}{r}$ 在 $r = 2r_s$ 处跨过 `1/2` 半载分水岭（$\kappa_{\mathrm{time}} = \kappa_{\mathrm{space}} = \frac{1}{2}$），并在视界 $r = r_s$（$\eta_{\mathrm{load}} = 1$）处达到满载饱和，越过视界进入 $r < r_s$ 后渐近平直时间基灵矢量 $\partial_t$ 转为类空、径向向内递减方向转为类时（克鲁斯卡尔—塞凯赖什延拓消除 $r = r_s$ 坐标奇点但保留内部因果锥倾倒，`文献结果`；从离散记忆窗完整导出 $3+1$ 维爱因斯坦场方程与视界幺正性仍属 `OPEN`：[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）。

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="dual-observer-simultaneity-rotor-tilt" height="540"}
**双观察者有理旋子记忆错位与同时性相对性实验卡（`dual-observer-simultaneity-rotor-tilt`）。** 在同一段固定不动的三元宇宙圆弧 $\Gamma$ 上并置观察者 $A$ 与观察者 $B$ 的两片记忆切面 $\mathcal{W}_A$ 与 $\mathcal{W}_B = \mathbf{R}(\boldsymbol{\sigma}_{AB})\mathcal{W}_A$：当舞台绕 $\mathbf{i}$ 轴的有理旋子取 $\sigma = 1$ 正交半转 `pHalf = (1, 1, 0, 0)`（$90^\circ$）时，$A$ 将 $\Gamma$ 100% 分类为“同时存在的纯空间距离”（$\kappa_{\mathrm{time}}^A = 0,\; \kappa_{\mathrm{space}}^A = 1$），而 $B$ 将同一段 $\Gamma$ 100% 分类为“先后发生的时间历史”（$\kappa_{\mathrm{time}}^B = 1,\; \kappa_{\mathrm{space}}^B = 0$）。
:::

---

## 38.12.4 记忆容量 $M$ 的三态相变：从光子无时、本体无空到遗忘生时空与 `KV-Cache` 互换 {#sec-ch38-12-4}

既然时空分野取决于观察者记忆窗口的维数容量 $M = \dim\mathcal{W}_M$（设总载体可分辨模态上限为 $M_\Omega$），沿着 $M$ 的三个边界取值，可以直接推导出三类截然不同的物理与智能存在相态（`MODEL`）：

| 记忆窗口容量 $M$ | 对应物理 / 认知系统（`MODEL`） | 时间份额 $\kappa_{\mathrm{time}}$ | 空间份额 $\kappa_{\mathrm{space}}$ | 记忆分类下的时空体验 |
| :--- | :--- | :---: | :---: | :--- |
| **$M = 0$（零记忆极限）** | **光子 / 无质量纯规范零模** | **`0`**（固有时冻结 $\Delta\tau = 0$） | **`1`**（光速满载 $v = 1$） | **纯空间无时间**：无任何 `0` 阶过去寄存器（$\mathcal{W}_0 = \{0\}$），出发与抵达缩为永恒当下 |
| **$1 \le M < M_\Omega$（有限记忆）** | **有质量粒子 / 生命体 / 有限观察者** | **$\kappa \in (0, 1) \cap \mathbb{Q}$** | **$1 - \kappa \in (0, 1) \cap \mathbb{Q}$** | **时空二元分立**：窗内留存化作固有时流逝，窗外正交溢出与遗忘凝结为广延空间 |
| **$M = M_\Omega$（全载体记忆）** | **自包含三元场本体（无外宇宙）** | **`1`**（全内禀相位重排） | **`0`**（零窗外“他处”） | **纯内景无外部空间**：$\mathcal{W}_{M_\Omega}^\perp = \{0\}$，万物皆在内部核与视界之中，外部空间归零 |

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="memory-capacity-three-regime-phase" height="540"}
**记忆容量 $M$ 三态相变与静质量自刷新税实验卡（`memory-capacity-three-regime-phase`）。** 在 $M_\Omega = 8$ 维有理正交模态载体上连续拨动观察者记忆槽位容量 $M \in \{0, 1, \dots, 8\}$：$M = 0$ 时固有时归零（光子纯空间极限 $\kappa_{\mathrm{time}} = 0, \kappa_{\mathrm{space}} = 1$），$1 \le M \le 7$ 时窗内 `0` 阶自循环结与窗外空间溢出并存，推满至 $M = 8 = M_\Omega$ 时外部空间彻底归零（$\kappa_{\mathrm{time}} = 1, \kappa_{\mathrm{space}} = 0$）。
:::

审视上表与三态相变实验卡，并结合内核冻结的**富比尼—施图迪正交记录翻转最短时间下界** [`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound)（在能量速度界前提 $\theta_{\mathrm{FS}}(a, m_i) \le E\tau/\hbar$ 与 $E > 0,\; \hbar > 0$ 下，从单位初态 $a$ 区分正交单位记录对 $m_0 \perp m_1$ 必耗费 $\tau \ge \frac{\pi\hbar}{4E}$）、**幸存环境副本阻断局域相干逆转定理** [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal)（在有限副本集上其余副本 $l \neq k$ 满足单位模重叠 $\overline{o_l(i,j)}\,o_l(i,j) = 1$ 而幸存副本 $k$ 满足 $o_k(i,j) \neq 1$ 时阻断恢复 $\rho_{ij} \neq 0$）与**可观测克雷洛夫子空间一旦单步稳定即永久稳定定理** [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently)（`LEAN ✓`），三条贯通物理学与序列架构的推论水落石出：

1. **静止质量即“原地刷新身份记忆”的主频税（`MODEL`）**：为何有质量粒子哪怕在外部空间原地静止（$\Delta x = 0,\; \kappa_{\mathrm{space}} = 0$），依然携带着庞大的静止能量 $E_0 = m_0 c^2$？因为在空间静止态下，它必须把 $100\%$ 的比较主频预算（$\kappa_{\mathrm{time}} = 1$）持续投入内部三元拓扑结的自循环，一拍不落地覆写维持“我是这颗粒子”的 `0` 阶身份记忆；一旦撤去内部记忆自循环（$M = 0$），静止质量归零，全部主频瞬间倾泻为光速空间传播（$v = c$）；
2. **遗忘即造空（滑动窗口淘汰与空间广延涌现）**：由于有限观察者的记忆槽位 $M$ 有严格上限，每吸收一拍新现在，最旧的一帧过去记录便滑出窗口 $\mathcal{W}_M$，其未被局域抹平的幸存记录副本（`surviving_copy_blocks_reversal`）与丢弃相干质量（`pinching_discarded_coherence_mass`）旋转 $90^\circ$ 沉淀入正交补空间 $\mathcal{W}_M^\perp$——**被记住的因果链条显影为纵贯前后的“时间”，而被遗忘剥离的历史复杂度则沉淀为环绕四周、可供重新寻址探索的“外部空间”**；
3. **测地计算中的“序列时间 $\leftrightarrow$ 通道空间”守恒互换**：在[第三十七章](ch37-ternion-field-transformer-and-geodesic-intelligence.md)三元数场 Transformer（TFT）与状态空间序列架构中，把一段三元关系保留在纵向显式 `KV-Cache` 历史槽位（容量 $K_{\mathrm{seq}}$）里，它就表现为跨词元的**序列时间注意力**；把同一段关系压缩进横向平行场丛 $(\mathbb{T}_3)^{K - K_{\mathrm{seq}}}$ 的固定旋子通道权重里，它就表现为单步内的**特征空间几何**——序列时间维与通道空间维本就是同一笔三元比较预算在“显式记忆窗 vs. 正交场权重”之间的自由调配。

::: {.viz src="spacetime-memory-schur-split-sandbox" preset="forgetting-generates-space-and-kv-cache" height="540"}
**滑动窗口遗忘生空与 `KV-Cache` 序列时间 $\leftrightarrow$ 通道空间互换实验卡（`forgetting-generates-space-and-kv-cache`）。** 追踪有限容量 $M$ 的记忆环在 $12$ 拍因果演化中逐拍滑落旧记录、将其 $90^\circ$ 正交排入外部空间环境，并调节纵向 `KV-Cache` 槽位数 $K_{\mathrm{seq}}$ 与横向 $(\mathbb{T}_3)^{K-K_{\mathrm{seq}}}$ 旋子通道数之间的等预算互换（`record_time_lower_bound`、`surviving_copy_blocks_reversal` 与 `observable_krylov_once_stable_permanently` 标绿色 `LEAN ✓`）。
:::

---

## 38.12.5 形式化定义、文献与开放问题边界及十六项冻结定理对账 {#sec-ch38-12-5}

我们将无标签圆弧记忆舒尔补分类模型、十六条冻结内核定理及有理勾股数值基准正式汇总如下：

::: {.definition #def-ch38-memory-schur-spacetime-split title="观察者记忆窗口舒尔补时空分类映射（MODEL）"}
设 $(\mathbb{T}_3, [-,-,-], \kappa)$ 为满足母公理 $\mathrm{AXIOM}\text{-}\Omega$ 的紧致三元比较流形，$\mathcal{H}$ 为其关联有限维或完备内积读数空间，$\mathcal{W}_M \subset \mathcal{H}$ 为观察者持有的维数为 $M$ 的闭记忆子空间（正交投影算子为 $P_{\mathcal{W}_M}$，正交补投影为 $P_{\mathcal{W}_M^\perp} = I - P_{\mathcal{W}_M}$）。定义观察者对任一归一化状态迁移矢 $\psi \in \mathcal{H}$（$\lVert\psi\rVert^2 = 1$）的**记忆时空分类映射**（`MODEL`）为

$$
\mathcal{C}_{\mathcal{W}_M}(\psi) \;:=\; \bigl(\kappa_{\mathrm{time}}(\psi),\; \kappa_{\mathrm{space}}(\psi)\bigr) \;=\; \bigl(\lVert P_{\mathcal{W}_M}\psi\rVert^2,\; \lVert(I - P_{\mathcal{W}_M})\psi\rVert^2\bigr),
$$

满足恒等守恒律 $\kappa_{\mathrm{time}}(\psi) + \kappa_{\mathrm{space}}(\psi) \equiv 1$，以及在共享比较节拍预算 $\Delta t > 0$ 下的求余度规关系 $\Delta\tau^2 := \kappa_{\mathrm{time}}\Delta t^2 = \Delta t^2 - \Delta x^2$（其中 $\Delta x^2 := \kappa_{\mathrm{space}}\Delta t^2$）。
:::

::: {.theorem #thm-ch38-spacetime-memory-schur-anchors title="三元圆弧同构、流群反射平移、正交补投影与舒尔补极小、捏合勾股、零光锥刚性、博戈留波夫双曲守恒与有限记忆记录界定理组" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq,D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul,D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev,D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow,D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add,D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities,D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least,D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null,D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation,D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound,D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal,D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently"}
在三元比较球面几何、希尔伯特正交投影代数、洛伦兹二次型刚性与观察者记忆动力学下，以下十六项命题严格成立：

1. **无标签三元圆弧同构、弦距核、定基流群分解、切比雪夫递推与反射平移不变性（`exists_unitQuaternion_equiv`、`kappa_eq_one_sub_dist_sq`、`tri_eq_mul_inv_mul`、`normSq_and_chebyshev`、`reflectionSeq_eq_pow`、`kappa_reflectionSeq_add`）**：非交换、链连通、触零、特征秩五且读数完备的三元比较结构对任一基点 $o$ 保结构双射同构于单位四元数群 $\mathrm{U}(\mathbb{H})$，满足 $\kappa(a,b) = 1 - \frac{1}{4}\operatorname{dist}(a,b)^2$ 与 $[x,y,z] = x \cdot_o y^{-1_o} \cdot_o z$；单位初值四元数流群递推 $\forall n,\, x_{n+2} = x_{n+1}x_n^* x_{n+1}$ 与全序列单位模方 $\operatorname{normSq}(x_n) = 1$、第二类切比雪夫向量展开 $x_{n+1} = U_n(c)\,x_1 - U_{n-1}(c)\,x_0$（$c = \langle x_0, x_1\rangle,\; U_{-1} = 0$）及第一类切比雪夫内积 $\langle x_0, x_n\rangle = T_n(c)$ 三联条件充要等价；反射序列 `reflectionSeq C a b n` 在 `groupAt a` 中等于 $b^n$ 且满足保真间距平移不变律 $\kappa(r_m, r_{m+n}) = \kappa(a, r_n)$；
2. **闭子空间正交补投影六联恒等式、分块舒尔补最小元与互补语境/捏合勾股守恒（`orthogonal_complement_projection_identities`、`schur_quadratic_is_least`、`complementary_context_probability_pythagoras`、`pinching_hilbert_schmidt_pythagorean`、`pinching_discarded_coherence_mass`）**：完备内积空间 $E$ 中任一闭子空间 $M$ 的星投影满足 $P_{M^\perp} = I - P_M$、$P_M^2 = P_M$、$P_{M^\perp}^2 = P_{M^\perp}$、$P_M P_{M^\perp} = P_{M^\perp} P_M = 0$ 及 $P_M + P_{M^\perp} = I$；分块矩阵 $\bigl[\begin{smallmatrix}A & B\\ B^{\mathrm{H}} & C\end{smallmatrix}\bigr]$（$A$ 厄米、$C \succ 0$）在固定外变量 $x$ 下对内变量 $y$ 求极小，精确取到舒尔补二次型 $x^* (A - B C^{-1} B^{\mathrm{H}}) x$；完备实内积空间 $E$ 的闭子空间 $\mathrm{visible}$ 上（非空有限维指标 $d$ 与有限语境集 $L$），若满足纯度链接 $\operatorname{Re}\operatorname{Tr}(\rho^2) - \lvert d\rvert^{-1} = \lVert s\rVert^2$ 与可见坐标平方和链接 $\lVert P_{\mathrm{visible}} s\rVert^2 = \sum_{l,j}(p_{l,j} - \lvert d\rvert^{-1})^2$，则总态纯度盈余精确分解为可见子空间坐标偏离平方和加正交残差质量 `residualMass visible state`，且单比特记录捏合满足 $\langle \rho, \rho\rangle_{\mathrm{HS}} = \langle\mathcal{P}(\rho), \mathcal{P}(\rho)\rangle_{\mathrm{HS}} + \langle \rho - \mathcal{P}(\rho), \rho - \mathcal{P}(\rho)\rangle_{\mathrm{HS}}$，丢弃相干质量精确等于 $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$；
3. **闵可夫斯基零光锥二次型刚性与博戈留波夫双曲范数守恒（`eq_smul_minkowski_of_null`、`bogoliubov_norm_conservation`）**：空间维数 $d \in \mathbb{N}$ 上任意实二次型 $S$ 若在全部闵可夫斯基零光锥向量 $\operatorname{minkowski}_d(v) = 0$ 上取零，则恒有 $S = S(1, 0)\cdot\operatorname{minkowski}_d$；对一切实快度参数 $r \in \mathbb{R}$，双曲余弦与双曲正弦严格满足 $\lvert\cosh r\rvert^2 - \lvert\sinh r\rvert^2 = 1$；
4. **正交记录写入时间下界、幸存副本阻断相干逆转与克雷洛夫子空间永久稳定（`record_time_lower_bound`、`surviving_copy_blocks_reversal`、`observable_krylov_once_stable_permanently`）**：对 $E > 0,\; \hbar > 0$，将单位初态 $a$ 在两项富比尼—施图迪位移速度界假设 $\theta_{\mathrm{FS}}(a, m_i) \le E\tau/\hbar$（$i \in \{0,1\}$）下驱动至正交单位记录对 $\langle m_0, m_1\rangle = 0$ 必满足 $\tau \ge \frac{\pi\hbar}{4E}$；有限副本集 `Copy` 的多副本环境记录信道中，若其余副本 $l \neq k$ 均满足单位模重叠 $\overline{\operatorname{recordOverlap}(l)_{ij}}\,\operatorname{recordOverlap}(l)_{ij} = 1$，而未逆转幸存副本 $k$ 满足 $\operatorname{recordOverlap}(k)_{ij} \neq 1$（且 $\rho_{ij} \neq 0$），则在 `univ.erase k` 上执行局域逆转必无法恢复非对角相干元 $\rho_{ij}$；$\mathbb{R}$ 或 $\mathbb{C}$ 上有限维内积空间 $V, Y$ 的可观测克雷洛夫子空间 $\mathcal{K}_m = \operatorname{span}\{(T^*)^k(C^* y) : k \le m,\, y \in Y\}$ 一旦满足 $\mathcal{K}_m = \mathcal{K}_{m+1}$，则对一切 $r \in \mathbb{N}$ 永久满足 $\mathcal{K}_{m+r} = \mathcal{K}_m$。
:::

::: proof
第 1 组由秩五格拉姆表示与双侧四元数等距同构、切比雪夫多项式双归纳及 `groupAt a` 结合律归纳给出；第 2 组由正交补分解 $x = P_M x + P_{M^\perp} x$、矩阵配方法 $(y + C^{-1}B^{\mathrm{H}}x)^{\mathrm{H}} C (y + C^{-1}B^{\mathrm{H}}x) \ge 0$ 与对角/非对角希尔伯特—施密特内积正交展开证得；第 3 组由光锥生成元方向极化恒等式与双曲函数平方差恒等式给出；第 4 组由富比尼—施图迪角三角不等式 $\frac{\pi}{2} = \theta_{\mathrm{FS}}(m_0,m_1) \le \theta_{\mathrm{FS}}(a,m_0)+\theta_{\mathrm{FS}}(a,m_1) \le \frac{2E\tau}{\hbar}$、单幸存重叠因子乘法非退化性及线性算子原像步进归纳证得。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch38-minkowski-epstein-horizon-literature title="闵可夫斯基度规、爱泼斯坦时空图、史瓦西—克鲁斯卡尔视界与记忆擦除文献及开放边界（文献结果 / OPEN）"}
**文献结果，未在本书形式化（兼列开放问题边界）。** 四维时空几何表述源于 H. Minkowski（1908），零光锥因果同构刚性参见 E. C. Zeeman（*J. Math. Phys.* **5**, 490–493, 1964）与 A. D. Alexandrov（1967）；将 $\Delta\tau^2 + \Delta x^2 = \Delta t^2$ 画作共享坐标钟下的欧氏圆弧分账（空间—固有时图）在相对论几何教学文献中参见 L. C. Epstein（*Relativity Visualized*, Insight Press, 1981），须与保持不定二次型 $\Delta t^2 - \Delta x^2$ 的物理惯性系非紧洛伦兹群 $\mathrm{SO}^+(1,3)$ 严格区分；球对称真空外解与视界坐标延拓见 K. Schwarzschild（1916）与 M. D. Kruskal（*Phys. Rev.* **119**, 1743–1745, 1960）；有限记忆擦除的热力学代价见 R. Landauer（1961）与 C. H. Bennett（1982），状态空间与线性注意力对 `KV-Cache` 的压缩对比见 A. Gu & T. Dao（2023）。从离散三元比较与观察者记忆窗口动力学严格导出 $3+1$ 维洛伦兹爱因斯坦场方程完整空间曲率分量及黑洞视界量子信息幺正恢复，仍属本书显式列出的未决开放问题（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]，`OPEN`）。
:::

::: {.example #ex-ch38-rational-spacetime-memory-audit title="定量核验：有理勾股时空分账、双曲助推恒等与双观察者正交记忆错位对账"}
我们在纯有理数域 $\mathbb{Q}$ 上对单段无标签圆弧的记忆分类与洛伦兹因子做零根号核验（`手工推导` / `NUM`）：

1. **五档有理半切参数 $u = m/n$ 下的圆周分账与双曲助推精确对账**：
   - 静止纯时态 $u = 0$（斜率比 $[p:q] = [0:1]$）：$v = \mathbf{0}$，$\frac{\Delta\tau}{\Delta t} = \mathbf{1}$，$\kappa_{\mathrm{time}} = \mathbf{1} = 1.0000$，$\kappa_{\mathrm{space}} = \mathbf{0} = 0.0000$，$\gamma = 1$；
   - 经典三四五勾股态 $u = \frac{1}{3}$（斜率比 $[p:q] = [3:4]$）：$v = \frac{2(1/3)}{1+1/9} = \mathbf{\frac{3}{5}} = 0.6000$，$\frac{\Delta\tau}{\Delta t} = \frac{1-1/9}{1+1/9} = \mathbf{\frac{4}{5}} = 0.8000$，窗内记忆时间份额 $\kappa_{\mathrm{time}} = \mathbf{\frac{16}{25}} = 0.6400$，窗外空间溢出份额 $\kappa_{\mathrm{space}} = \mathbf{\frac{9}{25}} = 0.3600$，总和 $\frac{16}{25} + \frac{9}{25} = \mathbf{1}$；对应双曲洛伦兹对 $(\gamma, \gamma v) = (\mathbf{\frac{5}{4}}, \mathbf{\frac{3}{4}})$，验证 $(\frac{5}{4})^2 - (\frac{3}{4})^2 = \frac{25 - 9}{16} = \mathbf{1}$！
   - 对偶四三五勾股态 $u = \frac{1}{2}$（斜率比 $[p:q] = [4:3]$）：$v = \mathbf{\frac{4}{5}} = 0.8000$，$\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{3}{5}} = 0.6000$，$\kappa_{\mathrm{time}} = \mathbf{\frac{9}{25}} = 0.3600$，$\kappa_{\mathrm{space}} = \mathbf{\frac{16}{25}} = 0.6400$，$\frac{9}{25} + \frac{16}{25} = \mathbf{1}$，双曲洛伦兹对 $(\gamma, \gamma v) = (\mathbf{\frac{5}{3}}, \mathbf{\frac{4}{3}})$ 满足 $\frac{25 - 16}{9} = \mathbf{1}$；
   - 高速有理态 $u = \frac{2}{3}$（斜率比 $[p:q] = [12:5]$，`5–12–13` 勾股组）：$v = \mathbf{\frac{12}{13}}$（值 $\approx 0.9231$），$\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{5}{13}}$（值 $\approx 0.3846$），$\kappa_{\mathrm{time}} = \mathbf{\frac{25}{169}}$（值 $\approx 0.1479$），$\kappa_{\mathrm{space}} = \mathbf{\frac{144}{169}}$（值 $\approx 0.8521$），$\frac{25}{169} + \frac{144}{169} = \mathbf{1}$，双曲对 $(\gamma, \gamma v) = (\mathbf{\frac{13}{5}}, \mathbf{\frac{12}{5}})$ 满足 $\frac{169 - 144}{25} = \mathbf{1}$；
   - 光子零记忆极限 $u \to 1$（$M = 0$）：$v = \mathbf{1}$，$\frac{\Delta\tau}{\Delta t} = \mathbf{0}$，$\kappa_{\mathrm{time}} = \mathbf{0}$，$\kappa_{\mathrm{space}} = \mathbf{1}$；
2. **双观察者有理凯莱旋子错位核验**：
   取客观迁移态矢 $\psi = (0, 1, 0)^\top$，观察者 $A$ 的一维记忆基为 $u_A = (1, 0, 0)^\top$，观察者 $B$ 经有理凯莱旋子 $\boldsymbol{\sigma}_{AB} = (0, 0, \frac{1}{2})$（旋转矩阵 $\mathbf{R}(0,0,\frac{1}{2}) = \frac{1}{5}\bigl(\begin{smallmatrix}3 & -4 & 0\\ 4 & 3 & 0\\ 0 & 0 & 5\end{smallmatrix}\bigr)$）旋转得记忆基 $u_B = (\frac{3}{5}, \frac{4}{5}, 0)^\top$：对同一客观状态 $\psi$，$A$ 测得 $(\kappa_{\mathrm{time}}^A, \kappa_{\mathrm{space}}^A) = (\mathbf{0}, \mathbf{1})$（纯同时空间），而 $B$ 测得 $(\kappa_{\mathrm{time}}^B, \kappa_{\mathrm{space}}^B) = (\mathbf{\frac{16}{25}}, \mathbf{\frac{9}{25}})$（$64\%$ 历史时间 $+ 36\%$ 空间位移）；若改取绕 $\mathbf{k}$ 轴的 $90^\circ$ 有理旋子 $\boldsymbol{\sigma}_{AB} = (0, 0, 1)$（对应齐次整三元数 `(1, 0, 0, 1)`、旋转矩阵 $\mathbf{R}(0,0,1) = \bigl(\begin{smallmatrix}0 & -1 & 0\\ 1 & 0 & 0\\ 0 & 0 & 1\end{smallmatrix}\bigr)$，即 [§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md) 与交互舞台绕 $\mathbf{i}$ 轴作用在 $(y,z)$ 平面上的 `pHalf = (1, 1, 0, 0)` 在 $(x,y)$ 平面上的正交对应元）将 $u_A$ 转至 $u_B = (0, 1, 0)^\top$，则 $B$ 测得 $(\mathbf{1}, \mathbf{0})$（$100\%$ 纯时间历史）。
:::

---

**光子无忆故无时，本体无遗故无外；宇宙从未分铸“空间”与“时间”两座牢笼，只是有限记忆的观察者在铭记与遗忘的切口上，亲手裁出了似水流年与浩瀚山河！**

在下面的完整三维实验室中，盯住球面上纹丝不动的紫色客观三元圆弧，缓缓转动青色观察者记忆切面看着窗内“时间边”与窗外品红“空间边”按 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv \mathbf{1}$ 彼此消长，再切入记忆容量三态相变、双观察者旋子错位与滑动窗口遗忘生空视图逐一核对精确分数读数——横亘在相对论度规、量子退相干与序列注意力架构之间的隔墙在此豁然洞开。当空间与时间都在观察者记忆窗口的舒尔补正交切口上还原本源，下一节（[§38.13](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md)）我们将进一步把观察者所能接收的一切信息完整封闭在零外部端口五元组内部，严格定义“时间即结构信息的有理单调增长”，在原生 Lean 4 零公理内核中证成**观察者即宇宙**。

::: {.viz src="spacetime-memory-schur-split-sandbox" height="620"}
完整实验室：在“无标签圆弧本体与有理舒尔勾股账本 · $\kappa_{\mathrm{mem}} + (1 - \kappa_{\mathrm{mem}}) \equiv 1$”与“观察者记忆主观分类与闵可夫斯基减号读法（MODEL）· $\Delta\tau^2 = \Delta t^2 - \Delta x^2$”双透镜间切换（窄屏与章节嵌入视图亦可在巡览条旁一键切换透镜），依次巡览无标签圆弧与记忆窗舒尔二分、勾股正定账本移项生闵氏减号、记忆容量 $M$ 三态相变与静质量税、双观察者有理旋子错位与同时性相对性，以及滑动窗口遗忘生空与 `KV-Cache` 序列时间 $\leftrightarrow (\mathbb{T}_3)^K$ 通道空间互换五张实验卡，支持拖动记忆标架倾角、点选精确勾股有理参数 $p/q$、调节记忆槽位容量 $M \in \{0,\dots,8\}$、切换双观察者有理凯莱旋子 $\boldsymbol{\sigma}_{AB}$ 与调配 `KV-Cache` 槽位预算，并在底部两条对照小图中同步追踪正定圆周 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} = 1$、闵氏双曲线 $\cosh^2 r - \sinh^2 r = 1$ 及三态相变/遗忘累积曲线。十六条冻结 `LEAN ✓` 声明、`ARGUED` 相对论与记忆擦除文献、`MODEL` 记忆分类总表、`NUM` 大整数精确分数读数及 `OPEN` 引力动力学边界在依据栏与理论抽屉中严格分层列出。
:::
