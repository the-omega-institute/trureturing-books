# 第二章 砍掉“第 3 点 C”：选自身为基与相融内积投影

> *“其实点 $C$ 并不是一个已知量，而是一个相融点的投影，因为实际上一条确定的量子态只能确定一条线，一组量子态才能对应一个面积。”*

在[第一章](ch01-measurement.md)末尾，我们把单量子比特从双分量复列向量（四个实坐标）的迷雾中解放出来，还原成了三维单位球面 $S^2$ 上的一根实单位向量 $\vv{a}$。现在，让我们面对量子力学最核心的定量问题：当已知状态 $\vv{a}$ 与探测方向 $\vv{b}$ 相遇时，为什么探测器报出“相符”的概率恰好等于希尔伯特空间夹角余弦的平方 $\cos^2(\theta/2)$，换算到布洛赫球面上又恰好等于 $\frac{1 + \cos\theta}{2}$？

在传统教科书里，“玻恩定则（Born's rule，$p = |\langle\phi\mid\psi\rangle|^2$）”往往被当作一条从天而降的独立公设：狄拉克与冯·诺依曼要求你先接受它，因为“实验测出来就是模平方”。本章将用奥卡姆剃刀砍掉冗余的“第 3 点 $C$”，展示玻恩法则并非外加在几何之上的突兀统计补丁，而是**两子零冗余内积投影与勾股模长守恒所诱导的典范无坐标基迹配对**（其中 [@thm-born-probability-skeleton] 严格确立迹配对满足概率公理的**充分性**，而排除其他非标准赋值所需的效应可加性**唯一性**在有限维由章末 [@thm-busch-effect-density] 给出；有限复维 $N\ge3$ 的投影格唯一性见 [@thm-gleason-finite-projection]，更广范围见 [@rem-gleason-literature]）。

::: {.figure src="ch02-overview"}
**图 2。** 本章地图：第 I 栏，灰色虚线的外部竖轴 $C$ 被划掉，青色的箭头 $A$ 自己当轴，琥珀色的箭头 $B$ 与它只隔一个角 $\theta$；第 II 栏，从琥珀色的 $\vv{b}$ 向青色的 $\vv{a}$ 线作垂线，垂足就是 $C$，青色粗线是影子 $\vv{c}$，品红虚线是垂直的剩余；第 III 栏，布洛赫球上相隔 $180^\circ$ 的 $\lvert 0\rangle$ 与 $\lvert 1\rangle$，在希尔伯特空间里只相隔 $90^\circ$。
:::

## 2.1 奥卡姆剃刀下的测量基 {#sec-ch02-1}

为什么初学者在算两个任意量子态的跃迁概率时，总觉得步骤繁琐？因为他们不自觉地供奉着那尊“外部第 3 点 $C$”偶像：先选取一套与问题毫无瓜葛的实验室标准基 $C = \{\lvert 0\rangle, \lvert 1\rangle\}$，把初态 $A$ 写成相对于 $C$ 的旋转矩阵 $U_A\lvert 0\rangle$，再把测量轴 $B$ 写成相对于 $C$ 的另一套旋转矩阵 $U_B\lvert 0\rangle$，最后再把两套庞大的坐标矩阵乘回去求 $U_B^* U_A$——就像为了量一量桌面上两支铅笔的夹角，非要先测量第一支铅笔相对于格林尼治天文台的经纬度，再测量第二支铅笔相对于格林尼治天文台的经纬度，最后作球面三角变换一样荒唐！

现在，举起奥卡姆剃刀，**当场砍掉第 3 点 $C$**。

不妨拿一道具体的课堂算例对比这两条路径的天壤之别。假设球面上在同一子午面内有两根状态箭头：初态 $A$ 偏离实验室天花板 $\theta_A = 60^\circ$，探测快门 $B$ 偏离实验室天花板 $\theta_B = 120^\circ$。

::: {.figure src="ch02-cut-c"}
**同一对箭头，量两个角还是量一个角。** 左图把灰色虚线的天花板 $Z$ 当作第 3 点 $C$：青色的 $A$ 离它 $60^\circ$，琥珀色的 $B$ 离它 $120^\circ$，两个角都要先写成坐标再相乘。右图去掉天花板，让青色的 $A$ 自己当轴：$B$ 离它只有一个角 $\theta = 60^\circ$，权重 $\cos^2 30^\circ = \frac{3}{4}$，与左边算出的一样。
:::

- **供奉“第 3 点 $C$”的迂回路线**：你得先把天花板供作外部 $Z$ 轴，写出 $\lvert\psi_A\rangle = \binom{\cos 30^\circ}{\sin 30^\circ} = \binom{\sqrt{3}/2}{1/2}$，再写出 $\lvert\psi_B\rangle = \binom{\cos 60^\circ}{\sin 60^\circ} = \binom{1/2}{\sqrt{3}/2}$，然后展开四个分量的乘积相加求 $\langle\psi_B\mid\psi_A\rangle = \frac{\sqrt{3}}{4} + \frac{\sqrt{3}}{4} = \frac{\sqrt{3}}{2}$，最后平方得到 $\frac{3}{4}$——一旦再加上方位角 $\phi_A, \phi_B$，纸上立刻塞满八项三角函数与复指数！
- **砍掉“第 3 点 $C$”的零冗余路线**：天花板跟这两根箭头有什么相干？宇宙中既然只有已知前提态 $A$ 与待比量目标态 $B$，谁最有资格充当坐标主轴？**当然是已知态 $A$ 自己！** 直接以 $A$ 所在的方向为“零度基准轴”，$B$ 相对于 $A$ 只张开了唯一的真实夹角 $\theta = 120^\circ - 60^\circ = 60^\circ$，半秒钟心算 $\cos^2(60^\circ/2) = \cos^2 30^\circ = \frac{3}{4}$！

在有限维矩阵代数中，哪一种运算天生就砍掉了外部坐标基 $C$ 的一切痕迹？答案是**矩阵的迹**（trace，$\Tr X = \sum_i X_{ii}$）。对任意可逆基变换矩阵 $U$，循环交换律保证 $\Tr(U^{-1} X U) = \Tr(X U U^{-1}) = \Tr(X)$——无论外人怎样旋转坐标架 $C$，两个算子 $\rho$ 与 $P$ 乘积的迹 $\Tr(\rho P)$ 纹丝不动！因此，在零冗余几何里，状态 $\rho$ 与判别投影 $P$ 之间的直接比量，自然采用典范无坐标基迹配对。

::: {.viz src="pairwise-shutter" preset="turn" height="500"}
**两支箭头一起转，权重不动。** 青色的 $A$ 与琥珀色的 $B$ 就是上面算例的那一对，只隔一个角 $\theta = 60^\circ$；青色虚线是权重 $\frac{3}{4}$，细曲线是“过”的比例 $k/N$，横轴是快门次数（对数刻度），开头乱跳，按得越多越贴近虚线。每按一次快门之前，$A$ 与 $B$ 绕紫色的轴一起转一点，虚线是两支箭尖走过的路，灰色虚线箭头是出发时的那一对；夹角一直是 $60^\circ$，同一串随机数数出的曲线与两支箭头不转时一模一样。抽样演示，权重的依据见 [@thm-rank-one-born-pairing]。
:::

::: {.definition #def-born-probability title="有限维玻恩迹配对权重" lean="D5/S3/Quantum/FiniteDimensional.bornProbability"}
设 $n$ 为有限指标类型。对任意复方阵 $\rho, P \in M_n(\mathbb{C})$，定义 $\rho$ 赋予 $P$ 的**玻恩迹配对权重**（Lean 中记作 `bornProbability rho P`）为乘积矩阵的迹：

$$
\operatorname{bornProbability}(\rho, P) = \Tr(\rho P) \in \mathbb{C}.
$$
:::

单看 [@def-born-probability]，$\Tr(\rho P)$ 的落点似乎还是一个一般的复数。为什么当 $\rho$ 是一个合法的物理密度态（半正定且迹为 $1$），而 $P$ 是一把合法的一维或多维判别快门（自伴且幂等）时，这个复数会自动褪去全部虚部，变成一个落在 $[0, 1]$ 区间内、严格遵守可加性与归一化的实概率测度？下面的定理给出了这一概率骨架的完整证明。

::: {.theorem #thm-born-probability-skeleton title="玻恩迹配对的概率测度骨架" lean="D5/S3/Quantum/FiniteDimensional.born_probability_skeleton"}
设 $n$ 为有限可判等指标类型，$\rho \in M_n(\mathbb{C})$ 为半正定矩阵且满足归一化条件 $\Tr(\rho) = 1$。则由 [@def-born-probability] 定义的泛函满足以下三条性质：

1. **全空间归一化**：$\operatorname{bornProbability}(\rho, I) = 1$；
2. **有限可加性**：对任意矩阵 $P, Q \in M_n(\mathbb{C})$，

   $$
   \operatorname{bornProbability}(\rho, P + Q) = \operatorname{bornProbability}(\rho, P) + \operatorname{bornProbability}(\rho, Q);
   $$

3. **投影上的实非负性**：对任意满足自伴性 $P^* = P$ 与幂等性 $P^2 = P$ 的投影矩阵 $P \in M_n(\mathbb{C})$，在复数偏序意义下成立

   $$
   0 \le \operatorname{bornProbability}(\rho, P),
   $$

   即 $\Tr(\rho P)$ 的虚部严格为 $0$ 且实部非负。
:::

::: proof
性质 1 直接由 $\rho I = \rho$ 及前提 $\Tr(\rho) = 1$ 得出。性质 2 直接由矩阵乘法对加法的分配律 $\rho(P + Q) = \rho P + \rho Q$ 与迹的线性性得出。最关键的性质 3 来自幂等性 $P = P^2$ 与迹的循环对称性的精妙配合：因 $P^* = P$ 且 $P^2 = P$，有

$$
\Tr(\rho P) = \Tr(\rho P^2) = \Tr(\rho P P^*) = \Tr(P^* \rho P) = \Tr(P \rho P^*).
$$

既然 $\rho$ 半正定，对任意向量 $v \in \mathbb{C}^n$ 均有 $\langle v, P \rho P^* v\rangle = \langle P^* v, \rho (P^* v)\rangle \ge 0$，故三明治压缩矩阵 $P \rho P^*$ 依然半正定（Lean 中对应 `PosSemidef.mul_mul_conjTranspose_same`）。半正定矩阵的对角元皆为非负实数，其迹必为非负实数。再结合性质 1 与 2，因 $I - P$ 亦满足 $(I - P)^* = I - P$ 与 $(I - P)^2 = I - P$，故 $\Tr(\rho P) = 1 - \Tr(\rho(I - P)) \le 1$。完整证明由 Lean 内核检查。
:::

请看性质 3 的证明里发生了什么：仅仅因为锐利判别快门满足“再看一眼还是它自己”的幂等律 $P = P^2 = P P^*$，原本看似不对称的单侧乘积 $\rho P$，在迹的循环移位下瞬间化作了完全对称的正定压缩 $P \rho P^*$！锐利投影测量之所以永远不会算出负数或虚数，正源于这把提问尺子 $P$ 自伴幂等的三明治正定结构。

不妨亲手试两个反例，看清 [@thm-born-probability-skeleton] 性质 3 为何在锐利投影层面上同时要求 $P^* = P$ 与 $P^2 = P$ 这两条充分条件：

- **撤掉自伴性（$P^* \neq P$）**：取幂等但非正交的斜切矩阵 $Q = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$（满足 $Q^2 = Q$，但 $Q^* \neq Q$），用正 $Y$ 纯态 $\rho_{+Y} = \frac{1}{2}\begin{pmatrix} 1 & -i \\ i & 1 \end{pmatrix}$ 去配对，迹当场冒出虚数偏离：

  $$
  \Tr(\rho_{+Y} Q) = \frac{1 + i}{2} \notin \mathbb{R}!
  $$

- **撤掉幂等性而失去正半定性（$P^2 \neq P$）**：取自伴但不幂等的泡利反射算子 $Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$（满足 $Z^* = Z$，但 $Z^2 = I \neq Z$），用南极纯态 $\rho_1 = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ 去配对，迹立刻跌入负数区间：

  $$
  \Tr(\rho_1 Z) = -1 < 0!
  $$

::: {.remark #rem-povm-effect-converse-literature title="效应界、投影极点与所选仪器的重复性"}
**既有结果的解释性应用。** 概率界、锐利性与测后重复性是三个不同层次。以下分别使用原有的迹正性、纯态迹配对、条件态定理与 Mathlib 的极点定理，并注明经典文献来源；整条注记不对应一条独立的冻结定理。

先取任意有限维复矩阵 $E \in M_n(\mathbb{C})$，令 $\mathcal D_n$ 为所有真正的密度矩阵，即正半定且 $\Tr\rho=1$ 的矩阵。那么

$$
\bigl(\forall\rho\in\mathcal D_n,\ \Tr(\rho E)\in[0,1]\subset\mathbb R\bigr)
\quad\Longleftrightarrow\quad 0\le E\le I.
$$

左边要求**复迹本身是实数且落在闭区间内**，右边要求 $E$ 与 $I-E$ 都正半定；不预先假设 $E$ 自伴。也不要求维数非零：空坐标空间没有迹为 $1$ 的密度矩阵，左边真空成立，右边两个矩阵都是唯一的空矩阵，均正半定。例如在 $n>0$ 时，无偏抛币效应 $E = \frac{1}{2}I$ 虽不幂等，$E^2 = \frac{1}{4}I \neq E$，仍对每个密度态给出 $\Tr(\rho E) = \frac{1}{2}$（另见 [@rem-gleason-literature]）。

从效应界到概率界，对 $\rho,E$ 与 $\rho,I-E$ 分别应用原有的 [`Matrix.PosSemidef.trace_mul_nonneg`](lean:D5/S3/Quantum/QuantumChannels/PositiveFilterTransposeRefutation.Matrix.PosSemidef.trace_mul_nonneg)。它给出实际复迹的非负性，后一个迹是 $1-\Tr(\rho E)$，所以同时得到实性与上下界。这个声明的源码注明其 Physlib 来源及适配方式。

反过来，对任意非零复向量 $x$，用**欧氏希尔伯特范数**归一化为 $u=x/\norm{x}$。原有定义 [`rankOneDensity`](lean:D5/S3/Quantum/PureState/PureStateHandshake.rankOneDensity) 就是外积 $uu^*$；Mathlib 的 `Matrix.posSemidef_vecMulVec_self_star` 保证正半定，`Matrix.trace_vecMulVec` 与 $u^*u=1$ 给出迹为 $1$。[`pure_state_handshake`](lean:D5/S3/Quantum/PureState/PureStateHandshake.pure_state_handshake) 的最后一个合取项给出 $u^*Eu=\Tr(Euu^*)$；再用迹交换次序，就能把全密度态假设用于这个实际纯态。上界同样给出 $u^*(I-E)u=1-u^*Eu\ge0$。乘回非负实数 $\norm{x}^2$，便得到所有 $x$ 的两个二次型都实且非负；零向量直接给出零。这里不能把欧氏范数换成裸坐标函数的上确界范数。

所钉 Mathlib 的 [`LinearMap.isPositive_iff_complex`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/InnerProductSpace/Positive.lean#L79) 从这种全向量二次型条件恢复正算子，再经 [`Matrix.isPositive_toEuclideanLin_iff`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/InnerProductSpace/Positive.lean#L211) 得到 $E$ 与 $I-E$ 正半定，自伴性因而是结论。前一个接口把算子放在内积的第一槽；共轭对称性与二次型的实性允许交换两槽。这一推导没有预设“测试密度态等价于测试射线”，也不需要额外的连续性或凸性假设。

若只检验 $\operatorname{Re}\Tr(\rho E)$，结论就错了：在 $n>0$ 时，$E=(\frac12+i)I$ 对每个密度态都给出实部 $\frac12$，却不自伴，因而不是效应。经典的正性刻画见 Watrous《The Theory of Quantum Information》[作者版 PDF](https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=28) §1.1.2，印刷页 20／PDF 页 28 的第 4、5 项（全二次型与全正矩阵迹配对）。这里是把该标准刻画用于固定的 $E$ 与 $I-E$；它不同于 [@thm-busch-effect-density] 对整个效应概率函数的密度矩阵表示，也不由此指定测量仪器或从经典本体推出矩阵模型。

效应区间 $\mathcal{E}_n = \{E \in M_n(\mathbb{C}) : 0 \le E \le I\}$ 中的序是算子序：$A \le B$ 表示 $B-A$ 自伴正半定，即对所有复向量 $x$ 都有 $x^*(B-A)x \ge 0$。因此效应本身已经自伴，且其特征值都在 $[0,1]$ 中。这里取欧氏空间 $\mathbb{C}^n$ 上的算子范数；对非负的 $E$，$\norm{E} \le 1$ 恰好等价于 $E \le I$，在正维时这是因为算子范数就是最大特征值。于是效应区间正是“非负锥与闭单位球的交集”；这里不能任意替换成逐元素范数或其他矩阵范数。

所谓 $P$ 是 $\mathcal{E}_n$ 的**极点**，是指 $P \in \mathcal{E}_n$，且对任意 $A,B \in \mathcal{E}_n$ 和任意实数 $0<t<1$，只要 $P=tA+(1-t)B$，就必有 $A=B=P$。矩阵与向量仍在复数域上；只有混合权重取实数。这一实凸意义下的极点恰好是满足 $P^*=P$、$P^2=P$ 的**锐利投影效应**，包括 $0$、$I$ 以及任意中间秩的正交投影。零维时区间只含唯一的零矩阵，刻画仍成立。

可以直接看清两方向的机制。若 $E$ 是效应，那么 $E^2$ 与 $2E-E^2$ 也都是效应：它们的特征值分别为 $\lambda^2$ 与 $2\lambda-\lambda^2$，当 $0\le\lambda\le1$ 时都在 $[0,1]$ 中。又因 $E=\frac{1}{2}E^2+\frac{1}{2}(2E-E^2)$，当 $E$ 是极点时便得到 $E^2=E$。反过来，自伴幂等矩阵 $P$ 在正交特征基下的每个特征值都满足 $\lambda^2=\lambda$，故只能是 $0$ 或 $1$，所以 $P$ 确为效应。设 $P=tA+(1-t)B$，其中 $A,B$ 是效应、$0<t<1$。对 $x\in\ker P$，非负数 $x^*Ax$ 与 $x^*Bx$ 的正权和为零，故两者都为零，进而 $Ax=Bx=0$；这里用到正半定矩阵的二次型为零时该向量就在其核中，这在非负特征值的正交特征基下立即可见。对 $x\in\operatorname{ran}P$，把同一论证用于 $I-P=t(I-A)+(1-t)(I-B)$，得到 $Ax=Bx=x$。核与像正交直和为整个空间，所以 $A=B=P$。

极值性这一句直接复用所钉上游依赖 Mathlib 的[极点定理](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/CStarAlgebra/Extreme.lean#L27)，声明名为 `isStarProjection_iff_mem_extremePoints_setOfPred_nonneg_inter_unitClosedBall`。它在更一般的复 C\*-代数中给出上述等价，文件列出的文献来源为 Sakai 的《C\*-algebras and W\*-algebras》。矩阵应用的接口分别来自[算子范数下的复矩阵 C\*-代数实例](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/CStarAlgebra/Matrix.lean#L304)、[`MatrixOrder` 的正半定序](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/Matrix/Order.lean#L44)与[非负元的范数／序等价](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/CStarAlgebra/ContinuousFunctionalCalculus/Order.lean#L247)；矩阵的星运算是[共轭转置](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/LinearAlgebra/Matrix/ConjTranspose.lean#L418)，而 [`IsStarProjection`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Algebra/Star/StarProjection.lean#L24) 的两个条件就是自伴与幂等。这是对已有上游结果的应用与解释，不是新的原创极值定理，也没有把整条注记变成本书的一条冻结定理。

测后重复性则要选定仪器。取有限、完备、两两正交的自伴投影族 $P_j$，即原有的 [`IsRecordMeasurement`](lean:D5/S3/Observer/Conditioning.IsRecordMeasurement)，以及实际正半定、迹为 $1$ 的输入态 $\rho$。写 $w_j(\tau)=\Tr(\tau P_j)$，选择 $w_k(\rho)\ne0$ 的结果 $k$，并采用本书的吕德斯（Lüders）更新 [`conditionalState`](lean:D5/S3/Observer/Conditioning.conditionalState)：

$$
\begin{aligned}
\sigma&=w_k(\rho)^{-1}P_k\rho P_k,\\
\sigma P_k&=\sigma,\qquad \sigma P_j=0\quad(j\ne k),\\
w_k(\sigma)&=1,\qquad w_j(\sigma)=0\quad(j\ne k).
\end{aligned}
$$

原有的 [`conditionalState_isState`](lean:D5/S3/Observer/Conditioning.conditionalState_isState) 直接保证这个 $\sigma$ 正半定且迹为 $1$。中间一行只需展开同一个条件态：右乘 $P_k$ 时用 $P_k^2=P_k$，右乘其他 $P_j$ 时用 $P_kP_j=0$；取迹便得最后一行。因此这里的 $\sigma$ 是所选分支的实际输出，不是任意另给的态。输入可以是混态，投影也允许简并；零权重结果不能这样归一化，定义中全函数约定的零逆元不会给它一个迹为 $1$ 的条件态。

文献对应见 Lüders《Concerning the state-change due to the measurement process》的 [Kirkpatrick 英译本](https://arxiv.org/pdf/quant-ph/0403007v2) §2 式 (2a)–(3)、(7)：式 (7) 是未归一化的所选分支 $P_k\rho P_k$，这里再除以它自身的非零迹。§3 式 (9)–(10) 用顺序分支及其他结果的零权重表达确定性。上述应用限于**同一仪器、同一投影测量、无中间演化的立即重复**；效应元只确定结果概率，不单独确定测后态，效应极值性也不唯一选出吕德斯仪器。效应区间的极点定理本身既不陈述前面的全密度态迹逆命题，也不陈述这里的所选分支重复性；未读态映射的幂等性又是另一条结论。
:::

投影测量的立即重复给出同一结果。如果测量的是一般二值效应，重复读数则提供了效应谱上的概率信息。设已知效应 $E$ 的互异本征值为 $\lambda_0<\cdots<\lambda_{r-1}$，对应谱投影为 $P_j$。固定吕德斯仪器的两个分支 $\sqrt E$ 和 $\sqrt{I-E}$，在同一输入上连续使用 $N$ 次，中间没有其他演化。记 $p_j=\Tr(\rho P_j)$。成功次数 $k$ 的分布为
$$
q_k=\sum_{j=0}^{r-1}\binom Nk\lambda_j^k(1-\lambda_j)^{N-k}p_j.
$$
两个分支可交换。同样含有 $k$ 次成功的结果串具有同一概率，合并这些结果串即得上式。[^binary-luders-repeated-measurement]

::: {.theorem #thm-binary-luders-informative-length title="首次可辨识的重复次数" lean="D5/S3/Quantum/Measurement/Instruments/BinaryLudersCountRecovery.informative_length"}
成功次数分布能唯一确定任意谱权重，当且仅当 $N+1\ge r$。若 $N+1<r$，则有两组支撑不交的谱权重给出同一次数分布。标量效应只有一个谱值，零次测量已经足够。
:::

::: proof
$N$ 次 Bernstein 基张成次数至多为 $N$ 的多项式空间，因此次数分布确定前 $N+1$ 个幂矩。当 $N+1\ge r$ 时，用 $r$ 个互异谱点组成的范德蒙德矩阵恢复谱权重。若 $N+1<r$，拉格朗日插值的首项系数公式表明，权重 $1/\prod_{i\ne j}(\lambda_j-\lambda_i)$ 消去这些幂矩。权重之和为零，将它们的正部、负部分别归一化，就得到两组支撑不交的谱权重。完整证明由 Lean 内核检查。
:::

比较两组概率 $p,q$ 时，用总变差距离 $d_{\mathrm{TV}}(p,q)=\frac12\sum_k|p_k-q_k|$。次数分布和谱布居都用这一定义。

::: {.theorem #thm-binary-luders-inverse-modulus title="次数分布误差的尖锐放大界" lean="D5/S3/Quantum/Measurement/Instruments/BinaryLudersCountRecovery.inverse_gain_and_modulus D5/S3/Quantum/Measurement/Instruments/BinaryLudersAdjacentGain.inverse_gain_eq_adjacent_max"}
记 $B$ 为 $N=r-1$ 的次数矩阵，$C=B^{-1}$。当 $r\ge2$ 时，令 $S_k=\sum_j|C_{jk}|$。谱权重相对于次数分布的最佳总变差放大倍数是
$$
A=\frac12\max_{0\le k<r-1}(S_k+S_{k+1}).
$$
若两个次数分布相差至多 $\varepsilon$，则对应谱权重最大可相差 $\min(1,A\varepsilon)$，并且每个非负 $\varepsilon$ 都有取等的输入对。
:::

::: proof
逆矩阵保持坐标和。零和子空间的总变差单位球是坐标向量差的凸包，因此逆变换的最大放大倍数就是任意两逆列间的最大距离。逆列的范数序列对数凹，因此最大的相邻范数和支配任意两列的范数和。相邻两列的对应项乘积非正，故其距离恰为相邻范数和的一半。取达到最大距离的逆列差，将它的正部、负部分别归一化，所得谱权重相距一，对应的次数分布相距 $1/A$。在这两组谱权重之间插值，即可对每个预算取等。完整证明由 Lean 内核检查。
:::

::: {.proposition #prop-binary-luders-inverse-entries title="逆矩阵的有符号公式与绝对值公式" lean="D5/S3/Quantum/Measurement/Instruments/BinaryLudersInverseCoefficients.inverse_entries"}
取 $N=r-1$。对严格递增的实节点，代数计数矩阵为 $B_{kj}=\binom Nk\lambda_j^k(1-\lambda_j)^{N-k}$，其逆矩阵满足
$$
C_{jk}=
\frac{[x^k]\prod_{i\ne j}\bigl((1-\lambda_i)x-\lambda_i\bigr)}
     {\binom Nk\prod_{i\ne j}(\lambda_j-\lambda_i)}.
$$
效应算子的谱节点都在 $[0,1]$ 内。此时，逆矩阵各项的绝对值满足
$$
|C_{jk}|=
\frac{[x^k]\prod_{i\ne j}\bigl(\lambda_i+(1-\lambda_i)x\bigr)}
     {\binom Nk\prod_{i\ne j}|\lambda_j-\lambda_i|}.
$$
这里 $[x^k]$ 表示取 $x^k$ 的系数。对 $j$ 求和，即得尖锐界中的 $S_k$。
:::

::: proof
在 $\lambda_j$ 取一、在其他节点取零的拉格朗日基多项式，分母为 $\prod_{i\ne j}(\lambda_j-\lambda_i)$。将它展开在 $N$ 次 Bernstein 基上。代入 $u=x/(1+x)$ 后乘以 $(1+x)^N$，第 $k$ 个 Bernstein 多项式变为 $\binom Nk x^k$，分子变为 $\prod_{i\ne j}((1-\lambda_i)x-\lambda_i)$。这给出实节点的有符号矩阵元。节点位于单位区间时，同一系数中的各项符号一致，取绝对值就可以把各因子中的负号换成加号。完整证明由 Lean 内核检查。
:::

上述系数计算用到 Bernstein–Vandermonde 矩阵求逆。Allen 与 Kirby 给出了计数矩阵的转置的精确求逆公式。[^binary-luders-bernstein-inverse]

::: {.corollary #cor-binary-luders-small-spectrum title="两点谱与三点谱的闭式公式" lean="D5/S3/Quantum/Measurement/Instruments/BinaryLudersSmallSpectrumGain.two_value_gain D5/S3/Quantum/Measurement/Instruments/BinaryLudersSmallSpectrumGain.three_value_gain"}
若只有两个本征值 $a<b$，则 $A=1/(b-a)$。若有三个本征值 $a<b<c$，则
$$
A=\frac{1+|a+c-1|}{2(b-a)(c-b)}.
$$
:::

::: proof
两点谱只有一对相邻列，其距离等于谱间隙的倒数。对于三点谱，由系数公式算得两对相邻列距离的共同分母是 $2(b-a)(c-b)$，分子分别为 $a+c$ 与 $2-a-c$。取较大者便得到分子 $1+|a+c-1|$。完整证明由 Lean 内核检查。
:::

即使重复次数已足以唯一恢复谱布居，恢复仍可能放大误差。较小的谱间隙可能使误差放大得更多。

[^binary-luders-repeated-measurement]: Erkka Haapasalo、Teiko Heinosaari 与 Yui Kuramochi，*Saturation of repeated quantum measurements*，J. Phys. A 49（2016），33LT01，第 6.2 节式（25）及定理 2 的证明。[期刊](https://doi.org/10.1088/1751-8113/49/33/33LT01) · [全文](https://arxiv.org/pdf/1603.04271#page=10)

[^binary-luders-bernstein-inverse]: Larry Allen, Robert C. Kirby, *Structured inversion of the Bernstein–Vandermonde matrix*, 推论 2.2 与定理 2.8. [arXiv:2005.03251](https://arxiv.org/html/2005.03251v1#S2.Thmtheorem2).

## 2.2 到底什么是“点 C”？ {#sec-ch02-2}

既然外部绝对坐标原点 $C$ 已经被奥卡姆剃刀剃除，一个有趣的问题浮出水面：为什么我们在黑板上画两个单位向量 $\vv{a}$ 与 $\vv{b}$ 的内积图解时，粉笔尖还是会自然而然地标出第三个字母 $C$——也就是从 $\vv{b}$ 的箭头顶端向 $\vv{a}$ 所在直线作垂线时落下的那个**垂足**？

这正是从“外部形而上学”跨入“内生关系几何”的顿悟时刻：**真正的“点 $C$”从来不是站在 $A$ 与 $B$ 之外裁判它们的第三个独立实体，而是 $B$ 投射在 $A$ 身上的内生相融影子！**

把单位向量 $\vv{a}$ 选作基准主轴，目标单位向量 $\vv{b}$ 沿着 $\vv{a}$ 方向切出的正交投影向量正是

$$
\vv{c} = (\vv{a} \cdot \vv{b})\,\vv{a} = (\cos\theta)\,\vv{a}.
$$

你看，$\vv{c}$ 没有一丁点独立于 $\vv{a}$ 和 $\vv{b}$ 的私有信息：它的方向完完全全借自基准态 $\vv{a}$，它的有向长度 $\vv{a} \cdot \vv{b} = \cos\theta$ 完完全全衡量着“$\vv{b}$ 里究竟含有多少与 $\vv{a}$ 同向相融的成分”（在本书受控术语中称为**相融度**）。与此同时，从垂足 $\vv{c}$ 指向 $\vv{b}$ 顶端的那根正交残差向量（垂线段）

$$
\vv{b}_\perp = \vv{b} - \vv{c} = \vv{b} - (\vv{a} \cdot \vv{b})\,\vv{a}
$$

满足 $\vv{a} \cdot \vv{b}_\perp = \vv{a}\cdot\vv{b} - (\vv{a}\cdot\vv{b})(\vv{a}\cdot\vv{a}) = 0$，其长度平方恰为 $\norm{\vv{b}_\perp}^2 = 1 - \cos^2\theta = \sin^2\theta$（在第二部第五章我们将看到，这根长度为 $\sin\theta$ 的正交残差正是撑开双矢量有向面积 $\vv{a} \wedge \vv{b}$ 的另一半翅膀）。所谓“第 3 点 $C$”，不过是两子互量时由内积运算当场孕育出来的**关系之子**；愚蠢的不是画出垂足 $\vv{c}$，而是把垂足反客为主地神化为先于 $A$ 和 $B$ 存在的绝对背景舞台！

::: {.figure src="ch02-shadow"}
**“点 $C$”是 $\vv{b}$ 落在 $\vv{a}$ 上的影子。** 琥珀色的单位箭头 $\vv{b}$ 与青色的 $\vv{a}$ 线夹角 $\theta$（图中取 $50^\circ$）；从 $\vv{b}$ 的箭尖作垂线，垂足标作 $C$。原点到 $C$ 的青色粗线是 $\vv{c} = (\vv{a}\cdot\vv{b})\vv{a}$，长 $\cos\theta$；$C$ 到箭尖的品红虚线是 $\vv{b}_\perp = \vv{b} - \vv{c}$，长 $\sin\theta$，与 $\vv{a}$ 成直角。
:::

这也顺带解开了章首题记里关于“线”与“面积”的维度之惑：单凭一条确定的量子态 $A$，只能在空间里立起一根一维射线 $\vv{a}$；即便把两个不共线的量子态 $A, B$ 放在一起，它们也只在球体内部的大圆截面上撑开一片**平坦的二维夹角扇面**（其有向双矢量面积 $\vv{a}\wedge\vv{b}$ 正是第二部第五章量子门平面旋转的舞台），而在球皮 $S^2$ 上连接 $A, B$ 的大圆劣弧仍只是一条一维曲线，围出的**球面三角形面积恒为零**（立体角 $\Omega = 0$）。唯有再引入一根不共面的第三方向——无论是强行塞进来的外部参考轴 $C$（如实验室北极 $\lvert 0\rangle$），还是真实参与多态比较的第三个量子态——三根不共面射线才会在球皮上真正围出一块非零的**球面面积（立体角 $\Omega$）**（第三部第十章将由格拉姆矩阵严格刻画这一多态球面几何）。正因如此，在纯粹的两子丈量中硬塞进外部基 $\lvert 0\rangle$，才会凭空捏造出本不存在的球面三角相位冗余！

> 世人总想在两物之外寻找第三把公证的尺，却不知当甲以自身去丈量乙时，乙落在甲身上的影子便是那第三点。

现在，让我们把“垂足投影长度的平方”放回任意有限维复希尔伯特空间 $\mathbb{C}^n$ 中核验。当准备态是一个秩一纯态投影 $\rho = \psi\psi^* = \lvert\psi\rangle\langle\psi\rvert$，而探测分支也是一根秩一纯态方向线 $P_k = \phi\phi^* = \lvert\phi\rangle\langle\phi\rvert$（Lean 中用外积 `Matrix.vecMulVec u (star u)` 表示，记记录分支权重 [`recordWeight`](lean:D5/S3/Observer/Conditioning.recordWeight) 为 `recordWeight P rho k := bornProbability rho (P k)`）时，[@def-born-probability] 中抽象的矩阵迹 $\Tr(\rho P_k)$ 会算出什么？

上述物理情形取 $\phi,\psi$ 为单位向量；下面的代数恒等式只需要两条外积等式，也允许未归一化向量和零向量。

::: {.theorem #thm-born-modulus-square title="外积矩阵的记录权重模平方归约" lean="D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction"}
设 $n$ 为有限指标类型，$\kappa$ 为结果指标类型，$P : \kappa \to M_n(\mathbb{C})$ 为矩阵族，$\rho \in M_n(\mathbb{C})$，$k \in \kappa$，$\phi, \psi \in \mathbb{C}^n$ 为任意向量。若矩阵 $P_k$ 与 $\rho$ 满足

$$
P_k = \phi\phi^* = \lvert\phi\rangle\langle\phi\rvert, \qquad \rho = \psi\psi^* = \lvert\psi\rangle\langle\psi\rvert,
$$

则该分支的记录权重精确归约为复内积 $\langle\phi\mid\psi\rangle = \phi^* \cdot \psi$ 的模平方（由实数嵌入复数）：

$$
\operatorname{recordWeight}(P, \rho, k) = \norm{\langle\phi\mid\psi\rangle}^2.
$$
:::

::: proof
将 $P_k = \lvert\phi\rangle\langle\phi\rvert$ 与 $\rho = \lvert\psi\rangle\langle\psi\rvert$ 代入 $\operatorname{recordWeight}(P, \rho, k) = \Tr(\rho P_k)$。先算两个秩一外积矩阵的乘积（Lean 中对应 `Matrix.vecMulVec_mul_vecMulVec`）：中间的行向量 $\langle\psi\rvert$ 与列向量 $\lvert\phi\rangle$ 缩并成标量内积 $\langle\psi\mid\phi\rangle$，即

$$
\rho P_k = \bigl(\lvert\psi\rangle\langle\psi\rvert\bigr)\bigl(\lvert\phi\rangle\langle\phi\rvert\bigr) = \langle\psi\mid\phi\rangle\,\lvert\psi\rangle\langle\phi\rvert.
$$

再对外积矩阵 $\lvert\psi\rangle\langle\phi\rvert$ 取迹（`Matrix.trace_vecMulVec`），对角元求和恰好给出反向内积 $\Tr(\lvert\psi\rangle\langle\phi\rvert) = \langle\phi\mid\psi\rangle$。因为 $\langle\psi\mid\phi\rangle = \overline{\langle\phi\mid\psi\rangle}$，两者相乘正是复数共轭自乘：

$$
\Tr(\rho P_k) = \overline{\langle\phi\mid\psi\rangle}\,\langle\phi\mid\psi\rangle = \norm{\langle\phi\mid\psi\rangle}^2.
$$

完整证明由 Lean 内核检查。
:::

请看 [@thm-born-modulus-square] 的证明过程是何等干净利落！为什么教科书里的概率公式 $p = |\langle\phi\mid\psi\rangle|^2$ 非要把复数幅 $\langle\phi\mid\psi\rangle$ 与它的共轭 $\overline{\langle\phi\mid\psi\rangle}$ 成对相乘？在复列向量的片面视角下，这像是一条为了凑出正实数而强行规定的权宜之计；但在零冗余投影算子 $\rho = \lvert\psi\rangle\langle\psi\rvert$ 与 $P_k = \lvert\phi\rangle\langle\phi\rvert$ 的几何视角下，“去程投影 $\langle\phi\mid\psi\rangle$”与“回程投影 $\langle\psi\mid\phi\rangle$”本就是闭环迹配对 $\Tr(\rho P_k)$ 不可分割的左右两半！

更进一步，这也从规范几何上彻底解释了为什么单独一个开环内积 $\langle\phi\mid\psi\rangle$ 不可能是可观测物理量：倘若甲把 $\lvert\psi\rangle$ 的全局标架拨转 $\alpha$ 角（$\lvert\psi'\rangle = e^{i\alpha}\lvert\psi\rangle$），乙把 $\lvert\phi\rangle$ 的全局标架拨转 $\beta$ 角（$\lvert\phi'\rangle = e^{i\beta}\lvert\phi\rangle$），根据[第一章](ch01-measurement.md)的射线冗余性，物理射线分毫未动（$\rho' = \rho$，$P_k' = P_k$），但单向内积却凭空染上了人为相位差 $\langle\phi'\mid\psi'\rangle = e^{i(\alpha - \beta)}\langle\phi\mid\psi\rangle$！唯有沿着 $\lvert\psi\rangle \to \lvert\phi\rangle \to \lvert\psi\rangle$ 走完一整圈往返闭环，去程相位 $e^{+i(\alpha - \beta)}$ 与回程相位 $e^{-i(\alpha - \beta)}$ 才严丝合缝地互逆抵消：

$$
\langle\psi'\mid\phi'\rangle\langle\phi'\mid\psi'\rangle = e^{-i(\alpha-\beta)}e^{+i(\alpha-\beta)}\norm{\langle\phi\mid\psi\rangle}^2 = \Tr(\rho P_k).
$$

（顺便剧透一笔：当往返路径不再是两点折返，而是沿着球面上三点 $\psi \to \phi \to \chi \to \psi$ 围出有向测地三角形，且相邻态的重叠均非零时，在[第三部第十章](ch10-gram-geometry-and-order.md#sec-spherical-order-and-berry)的自旋朝上与路径取向约定下，闭环迹 $\Tr(P_\psi P_\chi P_\phi)$ 的辐角模 $2\pi$ 等于有向立体角的负一半 $-\Omega/2$——这就是**几何贝里相位**！）

## 2.3 玻恩概率法则的纯几何起源 {#sec-ch02-3}

现在，把单根分支投影 $P_k$ 放进一整套正交完备的测量通道 $\{P_j\}_{j \in \kappa}$ 之中。在实验室里，一次完整的记录测量（Lean 中记作谓词 [`IsRecordMeasurement`](lean:D5/S3/Observer/Conditioning.IsRecordMeasurement)，其四条公理将在[第三章](ch03-projectors-and-duality.md)详细展开）把全空间分解成若干两两正交、幂等自伴且总和为单位阵 $I$ 的判别通道 $\sum_{j \in \kappa} P_j = I$。若测量已经发生但观察者尚未读取具体哪一路响了，系统处于各路投影之和 $\operatorname{unreadState}(P, \rho) = \sum_j P_j \rho P_j$（未读态）；一旦读取到第 $j$ 路非零响应，系统在已知该记录的条件下更新为归一化条件态 [`conditionalState`](lean:D5/S3/Observer/Conditioning.conditionalState) $\rho_{|j} = \operatorname{recordWeight}(P, \rho, j)^{-1} P_j \rho P_j$。

下面的核心定理将“模平方跃迁幅”“无基迹配对”与“未读条件系综分解”这三件事严丝合缝地熔铸在同一座桥梁之上。

::: {.theorem #thm-rank-one-born-pairing title="完备记录测量中秩一分支的玻恩配对与条件分解" lean="D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight"}
设 $n$ 与 $\kappa$ 为有限指标类型（其中 $n$ 具可判等性），$P : \kappa \to M_n(\mathbb{C})$ 构成完备正交记录测量（`IsRecordMeasurement P`），$\rho \in M_n(\mathbb{C})$ 为半正定且 $\Tr(\rho) = 1$ 的量子态。对选定分支 $k \in \kappa$ 及向量 $\phi, \psi \in \mathbb{C}^n$，若 $P_k = \lvert\phi\rangle\langle\phi\rvert$ 且 $\rho = \lvert\psi\rangle\langle\psi\rvert$，则同时成立：

1. **模平方归约**：$\operatorname{recordWeight}(P, \rho, k) = \norm{\langle\phi\mid\psi\rangle}^2$；
2. **状态—投影迹配对**：$\operatorname{recordWeight}(P, \rho, k) = \Tr(\rho P_k)$；
3. **未读态的加权条件系综恒等式**：

   $$
   \operatorname{unreadState}(P, \rho) = \sum_{j \in \kappa} \operatorname{recordWeight}(P, \rho, j)\,\operatorname{conditionalState}(P, \rho, j).
   $$

:::

::: proof
结论 1 直接调用 [@thm-born-modulus-square]（`rank_one_pure_state_modulus_square_reduction`）；结论 2 由记录权重与玻恩概率的定义相等直接给出；结论 3 对每个分支 $j \in \kappa$ 分两种情形核验：当权重 $w_j = \operatorname{recordWeight}(P, \rho, j) \neq 0$ 时，$w_j \cdot (w_j^{-1} P_j \rho P_j) = P_j \rho P_j$；当 $w_j = 0$ 时，由半正定压缩矩阵 $P_j \rho P_j$ 的迹 $\Tr(P_j \rho P_j) = \Tr(\rho P_j) = w_j = 0$ 可知矩阵本身必为零矩阵 $P_j \rho P_j = 0$，故 $0 \cdot \operatorname{conditionalState}(P, \rho, j) = 0 = P_j \rho P_j$ 依然逐项成立。对全体 $j \in \kappa$ 求和即得 $\operatorname{unreadState}(P, \rho)$。完整证明由 Lean 内核检查。
:::

为了把 [@thm-rank-one-born-pairing] 的三条结论摸得像掌纹一样清楚，让我们亲手拿一个斜向单比特纯态走一遍完整矩阵验算。取极角 $60^\circ$ 的准备态 $\lvert\psi\rangle = \binom{\sqrt{3}/2}{1/2}$，其外积密度矩阵为

$$
\rho = \lvert\psi\rangle\langle\psi\rvert = \begin{pmatrix} 3/4 & \sqrt{3}/4 \\ \sqrt{3}/4 & 1/4 \end{pmatrix} \qquad \bigl(\Tr\rho = \tfrac{3}{4} + \tfrac{1}{4} = 1\bigr),
$$

并用正东与正西两道完备正交的 $X$ 基快门 $P_+ = \lvert +\rangle\langle +\rvert = \frac{1}{2}\bigl(\begin{smallmatrix} 1 & 1 \\ 1 & 1 \end{smallmatrix}\bigr)$、$P_- = \lvert -\rangle\langle -\rvert = \frac{1}{2}\bigl(\begin{smallmatrix} 1 & -1 \\ -1 & 1 \end{smallmatrix}\bigr)$ 去丈量它：

1. **检验结论 1 与 2（模平方与迹配对完全一致）**：内积 $\langle +\mid\psi\rangle = \frac{\sqrt{3} + 1}{2\sqrt{2}}$，模平方为 $\frac{4 + 2\sqrt{3}}{8} = \frac{2 + \sqrt{3}}{4}$；直接算矩阵乘积迹 $\Tr(\rho P_+) = \frac{1}{2}\bigl(\frac{3}{4} + \frac{\sqrt{3}}{4} + \frac{\sqrt{3}}{4} + \frac{1}{4}\bigr) = \frac{2 + \sqrt{3}}{4}$，分毫不差！同理另一分支权重为 $w_- = \Tr(\rho P_-) = \frac{2 - \sqrt{3}}{4}$，两者之和 $w_+ + w_- = 1$。
2. **检验结论 3（未读态与条件系综的精确重构）**：两路归一化条件更新态恰为 $\rho_{|+} = P_+$ 与 $\rho_{|-} = P_-$。按各自权重加权求和，交叉副对角元恰剩 $\frac{w_+ - w_-}{2} = \frac{\sqrt{3}}{4}$，主对角元拉平为 $\frac{w_+ + w_-}{2} = \frac{1}{2}$：

   $$
   \operatorname{unreadState}(P, \rho) = w_+ P_+ + w_- P_- = \begin{pmatrix} 1/2 & \sqrt{3}/4 \\ \sqrt{3}/4 & 1/2 \end{pmatrix} = P_+ \rho P_+ + P_- \rho P_-!
   $$

让我们进一步追问那个困扰过无数物理学子的终极“为什么”：**在自然界里，为什么概率偏偏等于投影长度的二次方（$L^2$ 范数平方），而不是一次方 $|\cos(\theta/2)|$ 或四次方 $\cos^4(\theta/2)$？**

回看[第一章](ch01-measurement.md)的平行四边形与勾股几何（[@thm-parallelogram-norm-law]），谜底早已写在欧氏空间的直角三角形斜边上！当你用一套正交测量通道把单位状态向量 $\lvert\psi\rangle$（$\norm{\psi} = 1$）分解为沿着通道方向的相融分量 $\cos(\theta/2)$ 与垂直于通道的正交分量 $\sin(\theta/2)$ 时，什么量在任意正交旋转下永远保持总和等于 $1$？

- 一次方之和 $\cos(\theta/2) + \sin(\theta/2)$ 在 $\theta = 90^\circ$ 时等于 $\sqrt{2} \approx 1.414 \neq 1$，概率会凭空暴涨 $41\%$；
- 四次方之和 $\cos^4(\theta/2) + \sin^4(\theta/2)$ 在 $\theta = 90^\circ$ 时等于 $\frac{1}{4} + \frac{1}{4} = \frac{1}{2} \neq 1$，一半的概率凭空人间蒸发；
- **唯独二次方之和** $\cos^2(\theta/2) + \sin^2(\theta/2) \equiv 1$ 对宇宙中一切夹角 $\theta$ 恒等于 $1$！

换句话说，**玻恩概率法则在几何上体现为欧几里得—希尔伯特空间勾股定理与典范无坐标基迹配对的自然结合。** 在重叠模长的幂次候选族 $|\langle\phi\mid\psi\rangle|^p$ 之中，正交完备通道总权重恒为 $1$ 的要求唯一挑出了二次幂 $p = 2$；在一般算子层面上，[@thm-born-probability-skeleton] 严格证明了典范迹配对 $\Tr(\rho P)$ 构成合法概率赋值的**充分性**，而若要在任意一般标架函数或广义测量效应中彻底排除非玻恩赋值以获得严格的**唯一性**，则还需补充跨基正交可加或正效应可加前提（有限维效应上的唯一性见下文 [@thm-busch-effect-density]，有限复维投影格上的唯一性见 [@thm-gleason-finite-projection]，更广范围见 [@rem-gleason-literature]）。

二次幂权重还留下一道可直接在多路径干涉中核验的代数印记：拉斐尔·索金（Rafael Sorkin, 1994）提出的多缝干涉层级。当三条两两互斥的分支集合 $A, B, C$ 在同一探测点汇聚时，二次权重不仅在双缝之间产生二阶交叉项，而且使**三阶干涉余项** $I_3$ 恒等于零。不妨先用最简单的三单元狭缝算例亲手验算：取两两不交的三个单元素集合 $A = \{a\}$、$B = \{b\}$、$C = \{c\}$，令每条狭缝振幅均为单位元 $v \equiv 1$。在二次权重下，三缝全开权重为 $(1 + 1 + 1)^2 = 9$，任意两条狭缝同开权重为 $(1 + 1)^2 = 4$，单条狭缝权重为 $1^2 = 1$，七项容斥交错和当场归零：

$$
I_3 = 9 - 4 - 4 - 4 + 1 + 1 + 1 = 0.
$$

（作为对照，若把候选权重换成四次幂 $\bigl\lvert\sum_{x \in S} v(x)\bigr\rvert^4$，同一组单位振幅则会给出 $3^4 - 3 \times 2^4 + 3 \times 1^4 = 81 - 48 + 3 = 36 \neq 0$，立即冒出非零三阶干涉项。）在 Lean 模块 `Quantum/SorkinThirdOrder` 中，这一消去机制在无需预设实数序或复分析的纯环论层面上建立：设 $\alpha$ 为具可判等性（`DecidableEq α`）的分支指标类型，$R$ 为带星环对合的交换环（`CommRing R`、`StarRing R`，将星环自同态 `starRingEnd R` 记作 $r \mapsto r^*$），对振幅映射 $v : \alpha \to R$ 与有限子集 $A : \operatorname{Finset}\alpha$，定义二次振幅权重为

$$
\operatorname{amplitudeWeight}(v, A) := \left(\sum_{x \in A} v(x)\right)\left(\sum_{x \in A} v(x)\right)^*.
$$

当 $R = \mathbb{C}$ 且星运算取标准复共轭时，$\operatorname{amplitudeWeight}(v, A)$ 恰为复振幅有限和的模平方 $\bigl\lvert\sum_{x \in A} v(x)\bigr\rvert^2$。

::: {.theorem #thm-sorkin-quadratic-cancellation title="二次振幅权重的三阶干涉消去" lean="D5/S3/Quantum/SorkinThirdOrder.sorkin_third_order_cancellation"}
设 $\alpha$ 为具可判等性的类型，$R$ 为带星环结构的交换环。对任意振幅映射 $v : \alpha \to R$ 以及两两不交的有限子集 $A, B, C : \operatorname{Finset}\alpha$（满足 $\operatorname{Disjoint} A\,B$、$\operatorname{Disjoint} A\,C$ 与 $\operatorname{Disjoint} B\,C$），恒有

$$
\begin{aligned}
&\operatorname{amplitudeWeight}(v, A \cup B \cup C) - \operatorname{amplitudeWeight}(v, A \cup B) - \operatorname{amplitudeWeight}(v, A \cup C) - \operatorname{amplitudeWeight}(v, B \cup C) \\
&\qquad + \operatorname{amplitudeWeight}(v, A) + \operatorname{amplitudeWeight}(v, B) + \operatorname{amplitudeWeight}(v, C) = 0.
\end{aligned}
$$
:::

::: proof
由两两不交假设 $\operatorname{Disjoint} A\,B$、$\operatorname{Disjoint} A\,C$ 与 $\operatorname{Disjoint} B\,C$（从而 $A \cup B$ 与 $C$ 亦不交），有限集合上的加法和在不交并上拆分为子集和之和：记 $S_A = \sum_{x \in A} v(x)$、$S_B = \sum_{x \in B} v(x)$、$S_C = \sum_{x \in C} v(x)$，则并集上的振幅和依次写为 $S_A + S_B + S_C$ 以及 $S_A + S_B$、$S_A + S_C$、$S_B + S_C$。因 `starRingEnd R` 是保加法的环自同态，共轭因子同步拆为 $S_A^* + S_B^* + S_C^*$ 及相应二项和。在交换环 $R$ 中按分配律展开七个二次乘积后，每个单集对角项 $S_X S_X^*$（$X \in \{A, B, C\}$）的系数为 $1 - 1 - 1 + 1 = 0$，每对跨集交叉项 $S_X S_Y^*$ 与 $S_Y S_X^*$（$X \neq Y$）的系数为 $1 - 1 = 0$，全部项逐一抵消为环零元 $0$。完整证明由 Lean 内核检查。
:::

研读 [@thm-sorkin-quadratic-cancellation] 时须守住两条精确边界：第一，这是一条值域在任意交换星环 $R$ 中的纯代数恒等式，签名本身并未假定权重取非负实值、总概率归一化或真实物理狭缝之间不存在边值串扰；第二，它确立的是正向蕴涵“两两不交分支上的二次权重必令 $I_3 = 0$”，**不能**倒过来单凭 $I_3 = 0$ 独自推出玻恩概率规则的唯一性。

::: {.film src="three-slits-pairwise"}
**三条缝，只有两两干涉（2 分 30 秒）。** 屏上一点，每条开着的缝送来一支箭头，权重是箭头之和的长度平方；把和乘以它自己的共轭，展开成九块：对角线上三块各属一条缝，其余六块各混两条缝，没有哪一块同时装着三条缝。七项组合给每块对角块记 $1 - 2 + 1$、每块交叉块记 $1 - 1$：箭头相隔 $60^\circ$ 时 $4 - 3 - 1 - 3 + 1 + 1 + 1 = 0$，三支箭头都等于 $1$ 时 $9 - 4 - 4 - 4 + 1 + 1 + 1 = 0$；探测点滑过整块屏，三阶项一路为零。平方来自纯态配一维快门时的模平方归约（[@thm-born-modulus-square]），七项相消是 [@thm-sorkin-quadratic-cancellation]；换成四次方会剩下 $81 - 48 + 3 = 36$，而单凭 $I_3 = 0$ 挑不出玻恩规则。狭缝画面是等长箭头的远场示意模型，片中数字都是屏幕上的计算。
:::

现在，让我们用 [@prop-qubit-bloch-core] 与 [@thm-rank-one-born-pairing] 联手，兑现第一章末尾留下的承诺，亲手揭开布洛赫球面夹角 $\theta$ 与希尔伯特空间半角 $\theta/2$ 的换算关系。

::: {.figure src="ch02-half-angle"}
**球面上走半圈，希尔伯特空间里只走四分之一圈。** 左边从北极 $\vv{a}$ 沿球面走到南极，$\theta$ 从 $0^\circ$ 到 $180^\circ$；右边从 $\lvert\phi\rangle$ 走到与它正交的 $\lvert\phi_\perp\rangle$，$\theta/2$ 从 $0^\circ$ 到 $90^\circ$。两边的五个青色点是下面换算表的五行，右边青色的数是权重 $\cos^2(\theta/2)$：$1$、$\frac{3}{4}$、$\frac{1}{2}$、$\frac{1}{4}$、$0$；琥珀色的箭头在两边都指着 $\theta = 120^\circ$ 这一行。
:::

::: {.example #ex-bloch-half-angle title="单比特两子丈量的半角公式推导：为何球面反向对应内积正交"}
设单量子比特的已知准备态方向为三维单位实向量 $\vv{a} = (a_0, a_1, a_2) \in S^2$，探测快门选定的主轴方向为另一根三维单位实向量 $\vv{b} = (b_0, b_1, b_2) \in S^2$，两根实箭头在三维空间中的真实夹角为 $\theta \in [0, \pi]$，故欧氏点积为 $\vv{a} \cdot \vv{b} = a_0 b_0 + a_1 b_1 + a_2 b_2 = \cos\theta$。

由 [@prop-qubit-bloch-core]，两者的秩一投影矩阵分别为 $\rho_{\vv{a}} = \frac{1}{2}(I + B(\vv{a}))$ 与 $P_{\vv{b}} = \frac{1}{2}(I + B(\vv{b}))$。完全不借助任何复列向量，直接按 [@thm-rank-one-born-pairing] 计算无坐标迹配对 $\Tr(\rho_{\vv{a}} P_{\vv{b}})$：

$$
\Tr(\rho_{\vv{a}} P_{\vv{b}}) = \frac{1}{4}\Tr\bigl(I + B(\vv{a}) + B(\vv{b}) + B(\vv{a})B(\vv{b})\bigr).
$$

注意 $\Tr(I) = 2$，而由 [@prop-qubit-bloch-core] 的矩阵显式对角元 $a_2$ 与 $-a_2$ 知 $\Tr(B(\vv{a})) = \Tr(B(\vv{b})) = 0$。最后直接算出乘积 $B(\vv{a})B(\vv{b})$ 的两个主对角元：

$$
\begin{aligned}
\bigl(B(\vv{a})B(\vv{b})\bigr)_{00} &= a_2 b_2 + (a_0 - i a_1)(b_0 + i b_1) = (a_0 b_0 + a_1 b_1 + a_2 b_2) + i(a_0 b_1 - a_1 b_0), \\
\bigl(B(\vv{a})B(\vv{b})\bigr)_{11} &= (a_0 + i a_1)(b_0 - i b_1) + (-a_2)(-b_2) = (a_0 b_0 + a_1 b_1 + a_2 b_2) - i(a_0 b_1 - a_1 b_0).
\end{aligned}
$$

看！当把上下两个对角元相加求迹时，带虚数 $i$ 的叉乘旋转项 $\pm i(a_0 b_1 - a_1 b_0)$ 正负相消，留下的干干净净恰好是两倍三维点积 $2(\vv{a} \cdot \vv{b})$！代回迹公式，结合倍角恒等式 $1 + \cos\theta = 2\cos^2(\theta/2)$，一气呵成得到：

$$
\Tr(\rho_{\vv{a}} P_{\vv{b}}) = \frac{1}{4}\bigl(2 + 0 + 0 + 2\,\vv{a}\cdot\vv{b}\bigr) = \frac{1 + \vv{a}\cdot\vv{b}}{2} = \frac{1 + \cos\theta}{2} = \cos^2\Bigl(\frac{\theta}{2}\Bigr).
$$

这行极其优美的等式把一切迷雾一扫而空：

1. **同向共线（$\theta = 0^\circ$）**：$\vv{a} \cdot \vv{b} = +1$，相融概率 $\frac{1 + 1}{2} = 1$（百分之百通过）；

2. **球面正交（$\theta = 90^\circ$，如北极态 $\lvert 0\rangle$ 撞上正东快门 $\lvert +\rangle$）**：$\vv{a} \cdot \vv{b} = 0$，相融度归零，概率恰为不偏不倚的中点 $\frac{1 + 0}{2} = \frac{1}{2}$；

::: {.viz src="pairwise-shutter" preset="right" height="500"}
**第 2 条的 $90^\circ$，按快门数出来。** 琥珀色的 $B$ 与青色的 $A$ 垂直，青色一段正好占直径的一半，权重 $\frac{1}{2}$。细曲线在 $\frac{1}{2}$ 上下摆得比 $60^\circ$ 时更厉害，浅色带也最宽，但一路收窄。
:::

3. **球面反向（$\theta = 180^\circ$，如北极态 $\lvert 0\rangle$ 撞上南极快门 $\lvert 1\rangle$）**：在三维空间中，“完全排斥、互斥对立”的两次结果指向正北与正南（夹角 $180^\circ$，$\cos 180^\circ = -1$）；而在概率与内积语言里，“完全互斥”意味着重叠度必须等于 $0$（夹角 $90^\circ$，$\cos 90^\circ = 0$）。仿射映射 $x \mapsto \frac{1 + x}{2}$ 恰好把球面点积区间 $[-1, +1]$ 线性压缩到概率区间 $[0, 1]$，在三角函数上便自动折半为半角余弦平方 $\cos^2(\theta/2)$！

为了方便后续章节随时查核，我们把典型角度在两套语言间的精确换算汇总如下：

| 布洛赫球面夹角 $\theta$ | 希尔伯特半角 $\theta/2$ | 球面相融度 $\vv{a}\cdot\vv{b} = \cos\theta$ | 玻恩通过权重 $\Tr(\rho_{\vv{a}} P_{\vv{b}}) = \cos^2(\theta/2)$ | 几何与物理判读 |
| :---: | :---: | :---: | :---: | :--- |
| $0^\circ$ | $0^\circ$ | $+1$ | $1$ | 严格同向，确定性通过 |
| $60^\circ$ | $30^\circ$ | $+1/2$ | $3/4$ | 偏同向相融（如三方向贝尔不等式常见角） |
| $90^\circ$ | $45^\circ$ | $0$ | $1/2$ | 球面正交赤道盲区，无偏等权分束 |
| $120^\circ$ | $60^\circ$ | $-1/2$ | $1/4$ | 偏反向排斥（对称三态（trine）的夹角） |
| $180^\circ$ | $90^\circ$ | $-1$ | $0$ | 球面对跖反向 $\leftrightarrow$ 希尔伯特正交互斥 |
:::

上面的表是逐个角度算的。换一个问法：如果目标态 $\vv{b}$ 的方向是随机的，在球面上均匀分布，那么相融权重 $p = \cos^2\frac{\theta}{2}$ 会怎样分布？直觉也许会猜它偏向中间，或者偏向两端。都不对。

::: {.example #ex-uniform-born-weight title="随机方向上的玻恩权重是均匀分布的：阿基米德帽盒定理"}
本例的单比特部分是初等计算，而高维球面重叠密度公式是**文献结果，未在本书形式化**。

**帽盒定理。** 单位球面上高度落在 $[z,\ z + \mathrm{d}z]$ 的那一圈球带，周长是 $2\pi\sin\theta$，沿经线的宽度是 $\mathrm{d}\theta = \mathrm{d}z / \sin\theta$，面积是 $2\pi\,\mathrm{d}z$：与纬度无关。所以球面上均匀随机的点，高度 $z = \cos\theta$ 在 $[-1, 1]$ 上均匀分布。

**玻恩权重。** 取已知态 $\vv{a}$ 为北极。半角公式给出 $p = \cos^2\frac{\theta}{2} = \frac{1 + \cos\theta}{2} = \frac{1 + z}{2}$，是 $z$ 的仿射函数，于是

$$
p \ \text{在}\ [0, 1]\ \text{上均匀分布}, \qquad \mathbb{E}[p] = \frac{1}{2}, \qquad \operatorname{Var}[p] = \frac{1}{12}, \qquad \Pr[p \ge t] = 1 - t .
$$

| 条件 | 等价的夹角范围 | 概率 |
| :---: | :---: | :---: |
| $p \ge \frac{1}{2}$ | $\theta \le 90^\circ$ | $\frac{1}{2}$ |
| $p \ge \frac{3}{4}$ | $\theta \le 60^\circ$ | $\frac{1}{4}$ |
| $p \ge 0.9$ | $\theta \le 36.87^\circ$ | $0.1$ |
| $p \ge \frac{2 + \sqrt{3}}{4} \approx 0.933$ | $\theta \le 30^\circ$ | $\frac{2 - \sqrt{3}}{4} \approx 0.067$ |

**数值核对。** 取一百万个均匀随机方向：样本均值 $0.5001$，样本方差 $0.08323$（$\frac{1}{12} \approx 0.08333$）；$p$ 落入 $[0, 0.1)$、$[0.25, 0.75)$、$[0.9, 1]$ 的频率为 $0.0996$、$0.5009$、$0.1004$。

**高维对照。** 对 $d$ 维希尔伯特空间里均匀随机的纯态，它与一个固定态的重叠权重满足 $\Pr[p > t] = (1 - t)^{d-1}$，均值为 $\frac{1}{d}$。$d = 2$ 时这正是上面的均匀分布；$d = 4$ 时 $\Pr[p > \frac{1}{2}] = \frac{1}{8}$；$d = 16$ 时 $\Pr[p > \frac{1}{2}] = 2^{-15} \approx 3\times10^{-5}$。四十万样本的模拟给出均值 $0.5000$、$0.2498$、$0.0626$，与 $\frac{1}{d}$ 相符。
:::

::: {.figure src="ch02-hatbox"}
**随机方向上，玻恩权重在 $[0, 1]$ 上均匀分布。** 已知态 $\vv{a}$ 在北极，四条青色的纬线把球切成五条等高的球带，每条的面积都等于外面灰色虚线帽盒上同高的一圈，即 $2\pi \times 0.4$；青色虚线把每条纬线水平地搬到右边的权重尺上，$p = \frac{1 + z}{2}$ 把五条球带变成五段各长 $\frac{1}{5}$ 的区间（[@ex-uniform-born-weight] 的单比特部分，初等计算）。
:::

单比特是唯一“公平”的情形：随便指一个方向，相融权重取 $0$ 到 $1$ 之间每个值的机会都一样。维数一高，随机指的方向就以压倒性的概率与基准态接近正交。[第十二章](ch12-measurement-computation-and-gradients.md)讨论的赤道集中与贫瘠高原，起点就是这件事。

::: {.viz src="pairwise-shutter" preset="random" height="500"}
**随机方向上的权重，越数越平。** 每按一次快门，琥珀色的 $B$ 换一个球面上均匀随机的方向，灰点是已经取过的方向。右边把它们的权重 $p$ 分成十段计数：开头高低不齐，越数越平，每段都向青色虚线的 $\frac{1}{10}$ 靠拢（[@ex-uniform-born-weight] 的单比特部分，抽样演示）。
:::

到这里为止，我们走的一直是“正向”：先给定状态 $\rho$ 与快门 $P$，再算出权重 $\Tr(\rho P)$。现在把问题倒过来：假如手里只有一组**探针**——每一根都是能被百分之百确认的纯态方向——再加上两子丈量本身，能不能单凭它们，把任意一台探测器的读数拆成若干彼此互斥的“确认”？拆出来的探针，会不会自己排成一套像 [@thm-rank-one-born-pairing] 里那样的完备记录测量？

关键是**最小确认**。对每根探针 $p$，在所有“对 $p$ 必然通过、在任何探针上都不超过 $1$”的非负读数里，取最吝啬的那一个，记作 $e_p$。在单比特上，$e_p(q) = \Tr(pq) = \frac{1 + \cos\theta}{2}$（下文 [@ex-qubit-confirmation-peel] 手工核验），正是 [@ex-bloch-half-angle] 的那张表：拿 $p$ 去丈量 $q$，只用这两根箭头，不请第三方裁判。下面的定义把这个结构搬到任意实向量空间上。

::: {.definition #def-confirmation-system title="探针上的正泛函与确认系统" lean="D5/S3/Quantum/Foundation/LeastConfirmationGeneration.Positive D5/S3/Quantum/Foundation/LeastConfirmationGeneration.ConfirmationSystem"}
设 $A$ 为实向量空间，$P \subseteq A$ 为任意一组**探针**。线性泛函 $f : A \to \mathbb{R}$ 称为**在 $P$ 上为正**（Lean 中 `Positive P f`），若对一切 $p \in P$ 有 $f(p) \ge 0$。$P$ 上的一个**确认系统**（`ConfirmationSystem P`）由以下七项组成：

1. 线性泛函 $u : A \to \mathbb{R}$，称为单位泛函（`unit`）；
2. 归一化（`normalized`）：对一切 $p \in P$，$u(p) = 1$；
3. 对每个 $p \in P$ 指定的线性泛函 $e_p : A \to \mathbb{R}$，称为 $p$ 的确认效应（`effect`）；
4. 合规（`proper`）：对一切 $p, q \in P$，$0 \le e_p(q) \le 1$；
5. 确认（`confirms`）：对一切 $p \in P$，$e_p(p) = 1$；
6. 最小性（`least`）：对一切 $p \in P$ 与线性泛函 $f$，若 $f$ 在 $P$ 上为正、对一切 $q \in P$ 有 $f(q) \le 1$，且 $f(p) = 1$，则对一切 $q \in P$ 有 $e_p(q) \le f(q)$；
7. 极大值可达（`maximum`）：对每个在 $P$ 上为正且不恒为零的线性泛函 $f$，存在 $p \in P$，使 $f(p) > 0$ 且对一切 $q \in P$ 有 $f(q) \le f(p)$。
:::

前五项只是记账：$u$ 给每根探针总量 $1$，$e_p$ 是一个合规且对 $p$ 必然通过的读数。有内容的是后两项。最小性说 $e_p$ 不多给任何探针一分权重：任何别的合规且对 $p$ 必然通过的读数，在每根探针上给出的都不少于 $e_p$。极大值可达说每个非零正读数都在某根探针上取到最大值；Lean 把它写成结构的一个字段，是假设，不是由紧致性推出的定理。顺带一行手工推导：这一项迫使 $P$ 张成整个 $A$，否则一个在 $P$ 上恒为零的非零泛函在 $P$ 上为正，却找不到使它取正值的探针。

::: {.theorem #thm-positive-dual-generation title="最小确认生成正对偶" lean="D5/S3/Quantum/Foundation/LeastConfirmationGeneration.positive_dual_generation"}
设 $A$ 为有限维实向量空间，$P \subseteq A$，并给定 $P$ 上的一个确认系统（[@def-confirmation-system]），其单位泛函为 $u$，确认效应为 $p \mapsto e_p$。若线性泛函 $f : A \to \mathbb{R}$ 在 $P$ 上为正，则存在一个有限列表 $(m_1, p_1), \dots, (m_\ell, p_\ell)$（$\ell \ge 0$，$m_i \in \mathbb{R}$，$p_i \in P$），满足：

1. 对每个 $i$，$m_i > 0$；
2. $f = \sum_{i=1}^{\ell} m_i\, e_{p_i}$；
3. 对一切 $i < j$，$e_{p_j}(p_i) = 0$ 且 $e_{p_i}(p_j) = 0$；
4. 对一切 $q \in P$，$\sum_{i=1}^{\ell} e_{p_i}(q) \le u(q)$；
5. $\ell \le \dim A$；
6. 若 $f = u$，则每个 $m_i = 1$。
:::

::: proof
证明是一层一层地“剥皮”。若 $f = 0$，取空列表。否则由极大值可达，取使 $f$ 最大的探针 $p$，记 $m = f(p) > 0$。泛函 $m^{-1}f$ 在 $P$ 上为正、不超过 $1$、在 $p$ 处等于 $1$，最小性给出在 $P$ 上 $e_p \le m^{-1}f$，于是余项 $r = f - m\,e_p$ 仍在 $P$ 上为正，且 $r(p) = 0$。记 $Z(f)$ 为被 $f$ 打成零的探针所张成的子空间（Lean 中 [`zeroSpan`](lean:D5/S3/Quantum/Foundation/LeastConfirmationGeneration.zeroSpan)）。若探针 $x$ 满足 $f(x) = 0$，则 $0 \le r(x) = -m\,e_p(x) \le 0$，故 $Z(f) \subseteq Z(r)$；而 $p \in Z(r)$ 不在 $Z(f)$ 中，因为 $Z(f) \subseteq \ker f$ 而 $f(p) = m > 0$。所以每剥一层，$Z$ 的维数至少加一；对 $\dim A - \dim Z(f)$ 作强归纳，剥皮至多 $\dim A$ 层就停下，给出展开式与长度界。每层的余项 $r$ 是后面各层的正权和，每一项在探针上都非负，而 $r(p) = 0$，所以后剥出的效应在先剥出的探针上都为零：$i < j$ 时 $e_{p_j}(p_i) = 0$。反方向来自最小性：若 $e_q(p) = 0$，泛函 $u - e_q$ 在 $P$ 上为正、不超过 $1$、在 $p$ 处等于 $1$，故 $e_p(q) \le u(q) - e_q(q) = 0$，又 $e_p(q) \ge 0$，所以 $e_p(q) = 0$。总和界对列表归纳：尾部之和 $t$ 在 $P$ 上介于 $0$ 与 $1$ 之间，并在首个探针 $a$ 处为零，于是 $u - t$ 满足最小性的前提，给出 $e_a(q) + t(q) \le 1 = u(q)$。最后，双向互斥使 $\bigl(\sum_j m_j e_{p_j}\bigr)(p_i) = m_i$；若 $f = u$，左边等于 $u(p_i) = 1$，故 $m_i = 1$。完整证明由 Lean 内核检查。
:::

先看最透明的模型，一颗 $n$ 面骰子（手工推导）。取 $A = \mathbb{R}^n$，探针为标准基向量 $\delta_1, \dots, \delta_n$（“必然掷出第 $k$ 面”），单位泛函 $u(x) = x_1 + \cdots + x_n$，确认效应为坐标读数 $e_{\delta_k}(x) = x_k$。七项一眼可见：$e_{\delta_k}(\delta_j)$ 在 $j = k$ 时为 $1$、否则为 $0$；若 $f$ 在探针上非负且 $f(\delta_k) = 1$，则 $j \ne k$ 时 $f(\delta_j) \ge 0 = e_{\delta_k}(\delta_j)$，这就是最小性；非零正读数 $f(x) = c_1 x_1 + \cdots + c_n x_n$ 的系数 $c_j = f(\delta_j) \ge 0$ 不全为零，最大的那个就是极大值。坐标读数线性无关，两两互斥又排除了重复的探针，所以 [@thm-positive-dual-generation] 给出的展开在这里只能是按坐标拆开；证明里的剥皮，就是按系数从大到小一项一项剥。例如 $n = 3$、$f(x) = 0.5\,x_1 + 0.3\,x_3$，剥成 $0.5\,e_{\delta_1} + 0.3\,e_{\delta_3}$，两层，不超过 $\dim A = 3$。骰子只有 $n$ 根探针，剥皮毫无悬念；量子比特的探针却铺满整个球面，哪几根会被剥出来，要由读数自己挑。

::: {.example #ex-qubit-confirmation-peel title="在布洛赫球上剥皮：一枚非锐利效应的谱分解"}
本例是**手工推导**：单比特满足 [@def-confirmation-system] 的七项，以及下面每一层剥皮，都是用前文的矩阵算出来的，不是所引 Lean 声明的内容。

**实例。** 取 $A$ 为 $2\times 2$ 厄米矩阵构成的实向量空间（基为 $I, \sigma_X, \sigma_Y, \sigma_Z$，$\dim A = 4$），探针为全体纯态投影 $\rho_{\vv{a}} = \frac{1}{2}(I + B(\vv{a}))$，$\vv{a} \in S^2$；单位泛函 $u = \Tr$，确认效应 $e_p(X) = \Tr(pX)$，于是 $e_{\rho_{\vv{a}}}(\rho_{\vv{b}}) = \frac{1 + \vv{a}\cdot\vv{b}}{2}$。归一化、合规与确认三项立即成立：$\Tr p = 1$，$0 \le \Tr(pq) \le 1$，$\Tr(pp) = \Tr p = 1$。$A$ 上每个线性泛函都唯一地写成 $f(X) = \Tr(FX)$，$F$ 厄米；在探针上为正即 $F \ge 0$，在探针上不超过 $1$ 即 $F \le I$。若又有 $f(p) = 1$，$p = \lvert\psi\rangle\langle\psi\rvert$，则 $\langle\psi\rvert(I - F)\lvert\psi\rangle = 0$ 且 $I - F \ge 0$，迫使 $F\lvert\psi\rangle = \lvert\psi\rangle$，故 $F = p + \lambda(I - p)$，$0 \le \lambda \le 1$，从而 $f(q) \ge \Tr(pq) = e_p(q)$：这就是最小性。极大值可达由 $F$ 的最大本征值 $\lambda_{\max} > 0$ 的本征向量给出，因为 $f(\lvert\phi\rangle\langle\phi\rvert) = \langle\phi\rvert F\lvert\phi\rangle \le \lambda_{\max}$。

**一枚非锐利探测器。** 设探测器的点击效应为

$$
E = \begin{pmatrix} 3/5 & 1/5 \\ 1/5 & 3/10 \end{pmatrix} = 0.45\,I + 0.2\,\sigma_X + 0.15\,\sigma_Z ,
$$

读数 $f(q) = \Tr(Eq)$ 是纯态 $q$ 触发点击的概率。代入 $\rho_{\vv{a}}$ 得

$$
\begin{aligned}
f(\rho_{\vv{a}}) &= 0.45 + 0.2\,a_0 + 0.15\,a_2 \\
&= 0.45 + 0.25\,\vv{a}\cdot\vv{s}, \qquad \vv{s} = (0.8,\ 0,\ 0.6).
\end{aligned}
$$

在球面上，$f$ 是一个朝 $\vv{s}$ 倾斜的“高度函数”：最亮处在 $\vv{s}$（极角 $\arccos 0.6 \approx 53.13^\circ$），最暗处在对跖点 $-\vv{s}$。

**第一层。** 极大值落在 $\vv{s}$ 对应的纯态 $p_1 = \lvert\psi_1\rangle\langle\psi_1\rvert$，$\lvert\psi_1\rangle = \frac{1}{\sqrt{5}}\binom{2}{1}$，权重 $m_1 = f(p_1) = 0.7$。剥掉它：

$$
\begin{aligned}
E - 0.7\,p_1 &= \begin{pmatrix} 3/5 & 1/5 \\ 1/5 & 3/10 \end{pmatrix} - \frac{7}{10}\begin{pmatrix} 4/5 & 2/5 \\ 2/5 & 1/5 \end{pmatrix} \\
&= \begin{pmatrix} 1/25 & -2/25 \\ -2/25 & 4/25 \end{pmatrix} = 0.2\,p_2 ,
\end{aligned}
$$

其中 $p_2 = \lvert\psi_2\rangle\langle\psi_2\rvert$，$\lvert\psi_2\rangle = \frac{1}{\sqrt{5}}\binom{-1}{2}$，布洛赫向量为 $-\vv{s}$。余项 $r_1 = f - 0.7\,e_{p_1}$ 仍非负，且只在 $p_1$ 处为零。$f$ 在每个纯态上都至少是 $0.2$，被它打成零的探针张成 $\{0\}$；被 $r_1$ 打成零的探针张成一维的 $\operatorname{span}\{p_1\}$：维数从 $0$ 升到 $1$。

**第二层。** $r_1$ 的极大值落在 $p_2$，权重 $m_2 = 0.2$，余项为零，被零泛函打成零的探针张成整个 $A$（维数 $4$），剥皮结束：

$$
\begin{aligned}
f &= 0.7\,e_{p_1} + 0.2\,e_{p_2}, \\
E &= 0.7\,p_1 + 0.2\,p_2 .
\end{aligned}
$$

| 纯态探针 $q$ | 布洛赫向量 | $f(q) = \Tr(Eq)$ | $e_{p_1}(q)$ | 余项 $r_1(q)$ |
| :---: | :---: | :---: | :---: | :---: |
| $\lvert 0\rangle$ | $(0, 0, 1)$ | $0.6$ | $0.8$ | $0.04$ |
| $\lvert 1\rangle$ | $(0, 0, -1)$ | $0.3$ | $0.2$ | $0.16$ |
| $\lvert +\rangle$ | $(1, 0, 0)$ | $0.65$ | $0.9$ | $0.02$ |
| $\lvert +i\rangle$ | $(0, 1, 0)$ | $0.45$ | $0.5$ | $0.1$ |
| $\lvert\psi_1\rangle$ | $(0.8, 0, 0.6)$ | $0.7$ | $1$ | $0$ |
| $\lvert\psi_2\rangle$ | $(-0.8, 0, -0.6)$ | $0.2$ | $0$ | $0.2$ |

**对照定理的六条结论。** 权重 $0.7, 0.2 > 0$；$e_{p_2}(p_1) = e_{p_1}(p_2) = \Tr(p_1 p_2) = 0$（布洛赫向量对跖）；$e_{p_1}(q) + e_{p_2}(q) = \Tr\bigl((p_1 + p_2)q\bigr) = \Tr q = 1 = u(q)$，总和界取等号；长度 $2 \le \dim A = 4$。若读数换成单位泛函 $f = \Tr$，每个纯态都取到最大值 $1$，剥皮可以从任意一根 $p$ 开始：$\Tr = e_p + e_{I - p}$，两个权重都是 $1$，即 $I = p + (I - p)$——一套完备记录测量，而且哪根轴都行。
:::

剥皮的结果正是 $E$ 的谱分解：两根探针是 $E$ 的本征方向，两个权重是本征值。可剥皮本身没有解过本征方程，也用不着外部基 $\{\lvert 0\rangle, \lvert 1\rangle\}$（上面写出矩阵只是为了核对）：第一根探针是读数最亮的方向，第二根是余项最亮的方向，每一步只做两子丈量。

::: {.figure src="ch02-peel"}
**读数最亮的方向是第一根探针。** 两颗布洛赫球都从侧面看，青色越亮，读数越大。左球是 $f(\rho_{\vv{a}}) = 0.45 + 0.25\,\vv{a}\cdot\vv{s}$：最亮处在 $\vv{s} = (0.8, 0, 0.6)$，琥珀色的点是第一根探针 $p_1$，权重 $0.7$；对跖的 $-\vv{s}$ 最暗，为 $0.2$。右球是剥去 $0.7\,e_{p_1}$ 之后的余项 $r_1$：$\vv{s}$ 处为零，最亮处移到 $-\vv{s}$，琥珀色的点是 $p_2$，权重 $0.2$，于是 $E = 0.7\,p_1 + 0.2\,p_2$。本例是手算（[@ex-qubit-confirmation-peel]），所对照的分解结构见 [@thm-positive-dual-generation]。
:::

> 不必先立坐标再测量；读数最亮的方向，就是读数自己挑出的坐标轴。

有三条界线要说清。第一，[@thm-positive-dual-generation] 的长度界是 $\dim A$，在单比特上是 $4$；实际只剥出两层，是因为 $\mathbb{C}^2$ 里至多有两个互相正交的单位向量（$\Tr(p_i p_j) = 0$ 即 $\langle\psi_i\mid\psi_j\rangle = 0$），这个更紧的界 $2$ 是本例的手工观察，不是定理的结论。第二，单比特满足七项是上面的手工推导；所引 Lean 文件在文件头写明，紧致归一化基上的应用与状态一侧的谱桥是另外的数学义务，不在这条定理之内。第三，这条定理分解的是在探针上为正的读数，回答“读数由什么组成”；它没有断言“满足可加性的概率赋值必取迹配对形式”。那个唯一性问题在有限维效应上由下面的 [@thm-busch-effect-density] 回答；有限复维 $N\ge3$ 的投影格情形由 [@thm-gleason-finite-projection] 回答，更广范围见 [@rem-gleason-literature]。

**反过来问：读数一定是迹配对吗？** 前面的定理说，给定密度矩阵 $\rho$，迹配对 $E \mapsto \Tr(\rho E)$ 是合法的概率赋值。反方向的问题是：一台仪器对每个效应 $E$ 报出一个概率 $p(E)$，这些概率可加，那么仪器背后是否一定藏着一个 $\rho$？若只在投影上要求可加，二维时答案是否定的（见 [@rem-gleason-literature]）；把可加性推广到效应，有限维里答案是肯定的，而且已经冻结。

::: {.theorem #thm-busch-effect-density title="有限维布施定理：效应上可加的概率必是迹配对" lean="D5/S3/Quantum/Foundation/EffectProbabilityExtension.effect_density_representation D5/S3/Quantum/Foundation/EffectProbabilityExtension.effect_trace_unique"}
设 $d$ 为有限指标集，$M_d(\mathbb{C})$ 为 $d \times d$ 复矩阵全体，按半正定序比较（$X \le Y$ 指 $Y - X$ 半正定），$I$ 为单位矩阵。满足 $0 \le E \le I$ 的矩阵 $E$ 称为**效应**。

1. 若 $\rho, \sigma \in M_d(\mathbb{C})$ 对一切效应 $E$ 满足 $\Tr(\rho E) = \Tr(\sigma E)$，则 $\rho = \sigma$。
2. 设函数 $p : M_d(\mathbb{C}) \to \mathbb{R}$ 满足：对一切效应 $E$ 有 $p(E) \ge 0$；对一切半正定的 $E, F$，只要 $E + F \le I$，就有 $p(E + F) = p(E) + p(F)$；并且 $p(I) = 1$。则存在唯一的 $\rho \in M_d(\mathbb{C})$，使 $\rho$ 半正定、$\Tr\rho = 1$，并且对一切效应 $E$ 有 $\Tr(\rho E) = p(E)$。
:::

::: proof
第 1 条：效应张成全部矩阵。每个半正定矩阵缩小后是效应；每个自伴矩阵是两个半正定矩阵之差（正部减负部）；每个矩阵都可写成 $H_1 + iH_2$，其中 $H_1, H_2$ 自伴。所以两个迹配对若在效应上相等，就在一切矩阵上相等；再逐个代入矩阵单位，得 $\rho = \sigma$。

第 2 条的存在性分四步，前三步只用非负性与有限可加性。

（1）实数倍。由 $p(0) = p(0 + 0) = 2p(0)$ 得 $p(0) = 0$；当 $A \le B$ 时 $p(B) = p(A) + p(B - A) \ge p(A)$，即 $p$ 在效应上单调。把效应 $E$ 切成 $n$ 份 $E/n$，可加性给出 $p\bigl(\tfrac{m}{n}E\bigr) = \tfrac{m}{n}\,p(E)$（$m \le n$）。对实数 $t \in [0, 1]$，用两侧的有理数夹住 $t$，单调性迫使 $p(tE) = t\,p(E)$。这里没有假设连续性，连续性是单调性与有理齐次性一起换来的。

（2）推到半正定锥。对半正定矩阵 $X$，取 $c = \lVert X\rVert + 1$，则 $X/c$ 是效应；令 $f(X) = c\,p(X/c)$。由（1），把 $c$ 换成任何更大的数，结果不变。于是 $f$ 在半正定锥上非负、可加、正齐次，并在效应上与 $p$ 一致。

（3）推到全部矩阵。把自伴矩阵 $H$ 写成正部减负部 $H^+ - H^-$，令 $g(H) = f(H^+) - f(H^-)$；若四个半正定矩阵满足 $A - B = C - D$，则 $A + D = C + B$，所以 $g$ 实线性。再令 $L(X) = g(\operatorname{Re} X) + i\,g(\operatorname{Im} X)$（$\operatorname{Re} X$、$\operatorname{Im} X$ 为 $X$ 的自伴实部与虚部），得到复线性泛函 $L$，它在半正定矩阵上非负，在效应上等于 $p$。

（4）读出 $\rho$。Lean 把 $L$ 看作取值于 $1 \times 1$ 矩阵的正映射，取它的对偶映射在 $1$ 处的值作为 $\rho$，于是对一切 $X$ 有 $\Tr(\rho X) = L(X)$；正映射的对偶仍是正映射，所以 $\rho$ 半正定；$\Tr\rho = L(I) = p(I) = 1$。唯一性由第 1 条给出。完整证明由 Lean 内核检查。
:::

两点说明。第一，$p$ 定义在全部矩阵上，但假设和结论只用到它在效应上的值，效应之外的取值不受约束。第二，定理不要求可数可加，也不要求连续：在有限维里，有限可加加上非负就够了。

::: {.example #ex-qubit-busch-reconstruction title="三次读数定出一个单比特密度矩阵；半球标架函数为什么不行"}
单比特上，投影 $P_{\vv{n}} = \frac{1}{2}\bigl(I + \vv{n}\cdot\vv{\sigma}\bigr)$（$\vv{n}$ 为单位向量）都是效应。设一台仪器满足 [@thm-busch-effect-density] 的三条假设，在三根坐标轴的正向投影上报出

$$
p(P_{+x}) = 0.8, \qquad p(P_{+y}) = 0.5, \qquad p(P_{+z}) = 0.65 .
$$

定理保证存在密度矩阵 $\rho$ 使 $p(E) = \Tr(\rho E)$。把 $\rho$ 写成 $\frac{1}{2}\bigl(I + \vv{r}\cdot\vv{\sigma}\bigr)$，由 $\Tr\sigma_k = 0$ 与 $\Tr(\sigma_j\sigma_k) = 2\delta_{jk}$ 得 $\Tr(\rho P_{\vv{n}}) = \frac{1}{2}\bigl(1 + \vv{r}\cdot\vv{n}\bigr)$（手工推导），所以 $r_k = 2p(P_{+k}) - 1$：

$$
\vv{r} = (0.6,\ 0,\ 0.3), \qquad
\rho = \begin{pmatrix} 0.65 & 0.3 \\ 0.3 & 0.35 \end{pmatrix}.
$$

$\lvert\vv{r}\rvert = 0.6708 \le 1$，$\rho$ 的本征值 $0.8354$ 与 $0.1646$ 都非负，迹为 $1$。

有了 $\rho$，仪器对任何效应的读数都已确定。取

$$
E = \tfrac{1}{2}P_{+x} + \tfrac{1}{2}P_{+z} = \begin{pmatrix} 0.75 & 0.25 \\ 0.25 & 0.25 \end{pmatrix},
$$

它的本征值是 $\frac{1}{2} \pm \frac{\sqrt{2}}{4}$，即 $0.8536$ 与 $0.1464$，确是效应；$\Tr(\rho E) = 0.725 = \frac{1}{2}(0.8 + 0.65)$。同一个 $E$ 也能沿它自己的本征轴 $\vv{n} = (1, 0, 1)/\sqrt{2}$ 分解：

$$
E = \Bigl(\tfrac{1}{2} + \tfrac{\sqrt{2}}{4}\Bigr) P_{\vv{n}} + \Bigl(\tfrac{1}{2} - \tfrac{\sqrt{2}}{4}\Bigr) P_{-\vv{n}} .
$$

这里 $p(P_{\vv{n}}) = \frac{1}{2}\bigl(1 + \vv{r}\cdot\vv{n}\bigr) \approx 0.8182$，$p(P_{-\vv{n}}) \approx 0.1818$。用未舍入值计算，两种分解均精确给出 $29/40 = 0.725$。

半球标架函数做不到这一点。令 $f(P_{\vv{n}}) = 1$，若 $\vv{n}$ 在北半球（$n_z > 0$；赤道上依次按 $n_x > 0$、$n_y > 0$ 判定）；否则 $f(P_{\vv{n}}) = 0$。每对对跖投影都满足 $f(P_{\vv{n}}) + f(P_{-\vv{n}}) = 1$，所以 $f$ 是投影上合法的标架函数。若有满足定理假设的 $p$ 在投影上与 $f$ 一致，定理会使 $p$ 成为迹配对，因而对效应线性，上面两种分解必须给出同一个 $p(E)$。可第一种给出 $\frac{1}{2}\bigl(f(P_{+x}) + f(P_{+z})\bigr) = \frac{1}{2}(1 + 1) = 1$，第二种给出 $0.8536 \times 1 + 0.1464 \times 0 = 0.8536$。矛盾说明 $f$ 不能延拓为效应上的可加概率：效应把不同测量轴连在了一起，二维投影格做不到。
:::

::: {.figure src="ch02-hemisphere"}
**投影上合法的半球标架函数，到了效应上自相矛盾。** 青色的北半球上 $f = 1$，暗的南半球上 $f = 0$。同一个效应 $E = \frac{1}{2}P_{+x} + \frac{1}{2}P_{+z}$，按 $+x$、$+z$ 拆得 $\frac{1}{2}(1 + 1) = 1$，按它自己的本征轴 $\pm\vv{n}$ 拆得 $0.8536 \times 1 + 0.1464 \times 0 = 0.8536$，品红标出两者不等。这是 [@ex-qubit-busch-reconstruction] 的手算反例：它说明 [@thm-busch-effect-density] 的前提“效应上可加”不能换成“投影上可加”，本身不是定理。
:::

> 投影只问“是或否”，效应还能问“多少”；一旦能问“多少”，概率就只剩迹配对这一种写法。

当空间维数从二维跨入有限复维 $N \ge 3$ 时，不同标准正交标架开始共享公共的秩一投影轴，从而无需借道非投影效应也能把不同测量轴锁在一起。例如取 $N = 3$ 与对角密度矩阵 $\rho = \operatorname{diag}(1/2, 1/3, 1/6)$，三条标准基秩一星投影上的读数 $\operatorname{Re}\operatorname{Tr}(\rho P_{e_k})$ 依次为 $1/2, 1/3, 1/6$（总和为 $1$）；若在前两维子平面内改取单位向量 $v = (1, 1, 0)/\sqrt{2}$，其秩一星投影 $P_v = v v^*$ 与第三轴投影 $P_{e_3}$ 依然正交，读数则为 $\operatorname{Re}\operatorname{Tr}(\rho P_v) = \frac{1}{2}(1/2 + 1/3) = 5/12$。下面的定理证明，只要同一实值赋值在有限复维 $N \ge 3$ 的全体星投影上满足非负性、单位归一与正交可加性，它就唯一由一个密度矩阵表示：

::: {.theorem #thm-gleason-finite-projection title="有限复维投影赋值的格里森表示" lean="D5/S3/Quantum/GleasonComplexRepresentation.Gleason.ProjectionPackage.gleason_representation"}
设 $N$ 为有限自然数且 $3 \le N$。令 $p : M_N(\mathbb{C}) \to \mathbb{R}$ 为定义在全部复矩阵上的实值函数，满足：对每个星投影 $P$（$P^* = P$ 且 $P^2 = P$）有 $p(P) \ge 0$；$p(I) = 1$；若星投影 $P,Q$ 满足 $PQ = 0$，则 $p(P + Q) = p(P) + p(Q)$。则存在唯一 $\rho \in M_N(\mathbb{C})$，使 $\rho$ 半正定、$\operatorname{Tr}(\rho) = 1$，并且对每个星投影 $P$ 都有

$$
p(P) = \operatorname{Re}\operatorname{Tr}(\rho P).
$$

这里的假设只约束 $p$ 在星投影上的取值；它不把 $p$ 在一般效应或其他矩阵上的取值延拓为可加函数。二维纯投影格、实系数空间、无限维空间和全体效应上的可加性分别属于不同的边界，不能由此声明合并得到。
:::

::: proof
证明从数据包 `ProjectionPackage N` 的四个字段（定义在全部复矩阵上的实值函数 `p`、星投影非负性 `nonneg`、全空间单位归一 `total_one` 与正交星投影二元可加性 `additive`）出发推进。首先，将每个单位向量 $u \in \mathbb{C}^N$ 关联到其秩一星投影上的读数 $u \mapsto p(u u^*)$；由 `nonneg`、`total_one` 与 `additive`，这组单位向量读数在任意标准正交标架上非负且求和恒等于 $1$，因而构成跨正交标架一致的单位向量赋值。其次，调用源码中已在 $3 \le N$ 条件下证毕的实三维核心步骤 `coreLemma`（目标公开定理已消去该三维核心参数，不留任何外部待证假设），经复实子空间归约把标架一致的单位向量赋值提升为 $\mathbb{C}^N$ 上的厄米二次型，再由极化构造 `polarMatrix` 从该二次型恢复出厄米矩阵 $\rho \in M_N(\mathbb{C})$，使一切秩一星投影 $P_u = u u^*$ 满足 $p(P_u) = \operatorname{Re}\operatorname{Tr}(\rho P_u)$（即 Lean 中的 `((ρ * P).trace).re`，保持矩阵乘积顺序 `ρ * P` 并取复迹实部，无需假定乘积 $\rho P$ 自伴或 $\rho$ 与 $P$ 对易）。接着，秩一读数的非负性 `nonneg` 给出 $\rho$ 半正定（`ρ.PosSemidef`），在任一标准正交标架上对秩一星投影求和并结合 `additive` 与 `total_one` 给出 $\operatorname{Tr}(\rho) = 1$；对任意星投影 $P$（`IsStarProjection P`）取其值域的一组标准正交基作秩一正交分解并逐项施用 `additive`，即可把表示式 $p(P) = \operatorname{Re}\operatorname{Tr}(\rho P)$ 从秩一投影扩展到所有星投影。最后，存在唯一量词 `∃!` 刻画的是代表全体星投影的密度矩阵 $\rho$ 的唯一性：若另一半正定迹一矩阵 $\rho'$ 在所有星投影上给出相同的实部迹读数，则它在全部秩一星投影上与 $\rho$ 一致，从而诱导同一个厄米二次型，由极化唯一性迫使 $\rho' = \rho$；至于总函数 $p$ 在星投影之外的非投影矩阵上如何任意取值，不受公理约束，也不改变 $\rho$ 的唯一性。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-gleason-literature title="格里森定理与布施定理的更广文献边界"}
本章的 [@thm-gleason-finite-projection] 已在 Lean 内核冻结有限复矩阵 $N\ge3$、星投影域上的格里森表示；[@thm-born-probability-skeleton] 与 [@thm-sorkin-quadratic-cancellation] 则分别证明了从密度矩阵出发的“充分性方向”与二次振幅权重的三阶干涉消去 $I_3 = 0$（后者不可单独倒推唯一性）。下列更广的定义域、标量域和维数范围仍属于文献边界；其中有限维效应上的情形已冻结为 [@thm-busch-effect-density]：

- **格里森的更广闭子空间定理**（A. M. Gleason, *Measures on the closed subspaces of a Hilbert space*, J. Math. Mech. **6**, 885–893, 1957）：在可分实或复希尔伯特空间中，维数至少为 $3$ 时，闭子空间（正交投影）格上的相应可数可加结论覆盖比本书定声明更广的空间范围；**当维数为 $2$ 时，纯正交投影格上的格里森结论不成立**，因为二维空间中的每组正交基仅含两个对跖秩一投影 $\{P_{\vv{n}}, P_{-\vv{n}}\}$，不同测量轴之间不存在公共投影元来传递跨基连锁约束，故在 $S^2$ 上可以构造出满足逐对对跖之和为 $1$ 的非玻恩标架函数（frame functions）。
- **布施定理**（P. Busch, *Quantum states and generalized observables: A simple proof of Gleason's theorem*, Phys. Rev. Lett. **91**, 120403, 2003）：若将可加性定义域从尖锐正交投影扩展到全体正半定广义测量效应（POVM 效应元 $0 \le E_i \le I$，要求每当 $\sum_i E_i \le I$ 时满足可加性 $\mu(\sum_i E_i) = \sum_i \mu(E_i)$），则对**一切维数 $\dim\mathcal{H} \ge 2$**（包含单量子比特 $\dim\mathcal{H} = 2$）唯一性全面恢复：任何广义概率测度必唯一表示为 $E \mapsto \Tr(\rho E)$。有限维情形已冻结，就是 [@thm-busch-effect-density]，它只要求有限可加；仍属文献结果的是无穷维希尔伯特空间上的形式，那里要求可数可加。

本书所钉仓库聚焦于显式有限维矩阵构造与建设性归约（[@thm-born-probability-skeleton]、[@thm-born-modulus-square]、[@thm-rank-one-born-pairing] 与 [@thm-sorkin-quadratic-cancellation]），并冻结了由最小确认出发的结构分解 [@thm-positive-dual-generation]、有限复维投影格里森定理 [@thm-gleason-finite-projection] 与有限维布施定理 [@thm-busch-effect-density]（在[第 28 章 §28.3](ch32-s03-axioms-as-corollaries.md#sec-ch32-6-2) [@cor-ch32-quantum-postulates-core] 与[附录 E §E.5](appendix-e-s05-quantum-postulates.md#sec-appe-quantum)中，[@thm-busch-effect-density] 与 [@thm-gleason-finite-projection] 将作为桥接假设 `H5`，把两子比较读数在有限维上精确提升为玻恩规则推论）；格里森定理的更广实空间与无限维形式、以及无限维的布施定理，仍由经典文献给出，不列入本书的 Lean 验证声明账本。
:::

::: {.viz src="pairwise-shutter" height="560"}
完整实验室：拖动琥珀色的 $B$ 或青色的 $A$，看青色一段与权重一起变，而“过”的比例跟着去找它；换一串随机数，曲线换了样子，青色虚线不动；“两支一起转”与“每次随机方向”在左栏。
:::

砍掉了冗余的第 3 点 $C$，看清了相融垂足 $\vv{c} = (\vv{a}\cdot\vv{b})\vv{a}$ 与半角余弦平方 $\cos^2(\theta/2)$ 的几何真相之后，我们的目光自然落到了这章所有公式里反复出现的那把标尺本身——满足 $P^2 = P$ 的**幂等投影算子**。为什么“测量一次”和“说出一个概念”乃至“感知到一秒钟的经典时间流逝”，在底层全都是同一个方程 $P^2 = P$？让我们进入[第三章](ch03-projectors-and-duality.md)。
