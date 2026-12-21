# 29.13 一弧生三相与万物互为路径积分：“线·面·体 $\leftrightarrow$ 粒子·波·场”的三阶对应与“反者道之动”回环 {#sec-ch34-triadic-duality-and-field-loop}

> “反者道之动, 一切概念都是另外一种概念的路径积分, 万物皆为场是一个道理, 总有一个极小圆弧, 能够积分出来一个场, 粒子、波、场, 线 面 体, 为什么都是三个概念成一组, 因为本就是一个极小圆弧的路径积分”

两千五百年来，从德谟克利特（Democritus）寻找不可再分的“原子砖块”，到经典连续介质力学预设无处不在的“以太海洋”，再到当代量子场论教科书里争论不休的“究竟是粒子更基本、还是场更基本”，人类理智几乎始终被困在同一种**单向还原论（静态找砖癖）**的认知惯性里：总以为宇宙地基深处躺着某一种未经生成、自我孤立的“终极底砖” $X_0$，其余一切高阶概念都只是这块底砖单向垒砌出来的派生物。

章首这句贯通本章前十二级阶梯的核心箴言，将这座静态底砖偶像连根击碎（融合内核验证支点、经典对偶文献与本书的本体综合模型）。站回零背景[比较公理 $\mathcal{A}_0$](ch32-s01-axiom-of-comparison.md#sec-ch32-axiom-of-comparison)与本章锻造的球面几何原胞，宇宙底层根本没有孤立静止的物质砖块，只有双向互易公平锁 $\cos^2\epsilon + \sin^2\epsilon = 1$ 上的**极小圆弧**及其生生不息的路径积分回环。这一终极图景由三道严丝合缝的几何铁律共同锁死：

1. **“反者道之动”驱动万物互为路径积分**：没有任何一个概念是单向孤立的绝对起点。任何概念 $Y$ 都是另一对偶概念 $X$ 沿极小圆弧相位核的路径积分，而 $X$ 同时又是 $Y$ 沿共轭反相核的逆向路径积分；积分之所以能“无中生有”地凝练出异质概念，绝非靠机械堆砌，而是靠非共振分支走向反面、正负相消归零（“反者道之动”）；
2. **“万物皆为场”与极小圆弧一体同源**：物理学的“场”绝不需要预先假设一套充满虚空的连续介质背景；只需在全连通比较网 $K_N$ 的棱上安放一枚极小圆弧相位联络元 $U_\epsilon$，对万千圆弧环路与弦网执行路径积分，规范场、旋量激发与引力曲率便从纯粹的圆弧和乐中自然涌现；
3. **一弧三阶锁死“线·面·体 $\leftrightarrow$ 粒子·波·场”三元对应**：为什么基础概念总是**三个成一组**？因为平直欧氏线段只有一阶切向位移 $O(\epsilon^1)$，永远困死在一维；唯有单位球面上不可压平的极小圆弧，在代数上受最小紧致非交换单李代数 $\mathfrak{su}(2) \cong \mathfrak{so}(3)$ 的**三枚生成元**循环自锁，在拓扑外微分上受三维空间德拉姆—单纯上边缘复形 $\Lambda^0 \xrightarrow{\nabla} \Lambda^1 \xrightarrow{\nabla\times} \Lambda^2 \xrightarrow{\nabla\cdot} \Lambda^3 \to 0$（$d^2 = 0$）的**三步非平凡阶梯**严格约束，从而在本书模型中沿 $O(\epsilon^1)$、$O(\epsilon^2)$、$O(\epsilon^3)$ 展开为几何上的**【线 · 面 · 体】**与物理上的**【粒子 · 波 · 场】**！

## 29.13.1 “反者道之动”与万物互为路径积分：一弧生万场，粒子与场的双向相消互生 {#sec-ch34-12-1}

让我们先拆解章首的第一重命题：**“反者道之动, 一切概念都是另外一种概念的路径积分, 万物皆为场是一个道理, 总有一个极小圆弧, 能够积分出来一个场”**。

为什么说“一切概念都是另外一种概念的路径积分”，而且这件事的根本引擎恰恰是[§29.10](ch34-s09-reversal-and-concept-cascade.md#sec-ch34-reversal-diagonal-and-concept-cascade)揭示的**“反者道之动”**？在静态集合论思维里，人们把“积分（求和）”误解为往麻袋里一颗接一颗攒沙子——沙子攒得再多，出来的也只是一大堆沙子，绝不会变成另一种概念。但在由极小圆弧相位因子 $e^{i\Phi}$ 驱动的量子几何中，积分的本质根本不是“正向累加”，而是**“反相雕刻”**！对偶概念 $X$ 与 $Y$ 通过一对互轭的圆弧相位积分变换彼此定义（对应庞特里亚金局部紧阿贝尔对偶，Pontryagin 1934，及其路径积分类比模型）：

$$
Y(y) \;=\; \int \mathcal{D}x\, e^{+i\Phi(y, x)}\, X(x), \qquad X(x) \;=\; \int \mathcal{D}y\, e^{-i\Phi(y, x)}\, Y(y).
$$

在形式化内核中，这一“双向互积、反相雕刻”的精确离散原型由四条已验证定理锚定（其与连续路径积分的联系属结构类比）：

- **有限泊松双向互积恒等式（[`finite_poisson_summation`](lean:D5/S3/Fourier/FinitePoisson.finite_poisson_summation)）**：在有限循环群 $\operatorname{ZMod} m$ 上，任意复值函数 $f$ 沿加法子群 $H$ 的空间求和，严格等于其离散傅里叶对偶 $\operatorname{ZMod.dft}(f)$ 沿正交零化子 $H^\perp := \operatorname{annihilator}(H)$ 的频谱求和：

  $$
  \sum_{h \in H} f(h) \;=\; \frac{\lvert H\rvert}{m} \sum_{k \in \operatorname{annihilator}(H)} (\operatorname{ZMod.dft}\,f)(k), \qquad \lvert H\rvert \cdot \lvert H^\perp\rvert = m
  $$

  ——原概念越定域（$\lvert H\rvert$ 越小），对偶概念越弥散（$\lvert H^\perp\rvert$ 越大），反之亦然；
- **反相雕刻三筛**：零化子特征标和 [`sum_annihilator_character`](lean:D5/S3/Fourier/FinitePoisson.sum_annihilator_character) 在子群 $H$ 上同相叠加为 $\lvert H^\perp\rvert$、在 $x \notin H$ 处精确归零（已见 [§29.8](ch34-s07-standing-wave-volume.md#sec-ch34-standing-wave-volume-emergence)）；无理角步圆周遍历平均 [`continuous_average_tendsto_haar`](lean:D5/S1/Phase/ContinuousAverage.continuous_average_tendsto_haar) 抹平非平凡振荡；闭子空间正交补投影 [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities) 将正交补 $M^\perp$ 彻底清零。凡是不满足锁相条件的外围分支，全都在积分过程中**自己走向自己的反面、正负对撞归零**，唯独把未被抵消的共振核雕刻为崭新的对偶概念！

一旦看透这道“反相相消互积律”，物理学争论了一个世纪的“粒子与场谁生谁”以及“为什么万物皆为场”，当场化作同一枚硬币的正反两次圆弧路径积分：

1. **正向积分（粒子轨道 $\xrightarrow{\;\int\;}$ 波传播子与有效场）**：在施温格（Julian Schwinger, 1951）的固有时世界线表述与费曼历史求和中（经典文献），无须预设场算符，只需对单粒子沿弯曲极小圆弧拼接而成的世界线族 $x(\tau)$ 执行路径积分

   $$
   G(y, x) \;=\; \int_0^\infty ds \int_{x(0)=x}^{x(s)=y} \mathcal{D}x(\tau)\, \exp\!\left(\frac{i}{\hbar} S_{\mathrm{wl}}[x]\right),
   $$

   偏离驻相条件的狂野折线彼此反相抵消，幸存的圆弧相位包络直接积分为量子波传播子与背景规范场的有效作用量——**场是粒子圆弧路径的积分**；
2. **逆向积分（场涨落 $\xrightarrow{\;\int\;}$ 定域粒子世界线）**：反过来，在量子场论的泛函路径积分 $Z[J] = \int \mathcal{D}\phi\, \exp\!\bigl(\frac{i}{\hbar}\int (\mathcal{L}[\phi] + J\phi)\,d^4x\bigr)$ 中（经典文献与本模型诠释），一切违背色散关系的离壳真空泡沫在外围反相自毁（恰如 `sum_annihilator_character` 在 $x \notin H$ 处精确归零！），唯独满足在壳极点共振条件 $p^2 = m^2 c^2$ 的锁相驻波免于相消，在宏观探测器上重新凝聚为一颗颗可数、定域的**粒子轨迹**——**粒子同样是场构型的路径积分**！
3. **为什么“万物皆为场”等价于“总有一个极小圆弧能够积分出来一个场”**：在威尔逊（Kenneth Wilson, 1974）格点规范理论与莱文—文小刚（Michael Levin & Xiao-Gang Wen, 2005）弦网凝聚理论中（参看[第十八章](ch18-spinors-and-gauge-curvature.md)与[§28.5](ch32-s05-physical-fields-and-six-domains.md)），宇宙根本不需要预先铺设一层连续的“场介质以太”。只要在全连通比较网 $K_N$ 的每一条比较边 $e$ 上安放一枚**极小圆弧联络转子** $U_e = \exp(i\epsilon\,\hat{T}_a A_e^a) \in \mathrm{U}(1)$ 或 $\mathrm{SU}(2)$，对网格上一切极小圆弧闭合小面片（plaquette）的威尔逊圈迹 $\Tr(U_{e_1} U_{e_2} U_{e_3})$ 与开弦旋子链执行路径积分求和，麦克斯韦电磁场、杨—米尔斯非阿贝尔规范场、弦端费米子旋量激发乃至雷吉引力曲率场便悉数从极小圆弧的海洋中凝聚而出（此处恪守[附录 E](appendix-e.md)假设 `H8` 与 `H9` 的诚实边界：$3+1$ 维洛伦兹连续统相互作用量子场论测度的严格构造与手征标准模型费米子上格点问题仍属开放前沿）。

::: {.viz src="triadic-arc-field-loop-sandbox" preset="arc-seed-triad" height="520"}
**一弧生三相种子台：单枚极小圆弧 $\epsilon$ 同时孕育青色切向线、品红矢高面与紫色扇锥体（`arc-seed-triad`）。** 拖动琥珀色圆弧角步滑块 $\epsilon \in (0^\circ, 90^\circ]$：同一枚受单位球面公平锁 $\cos^2\epsilon + \sin^2\epsilon = 1$ 约束的极小圆弧原胞，自动同步亮出青色一阶切向弦（线/粒子种子）、品红二阶圆弧矢高与球面角超（面/波种子）以及紫色三阶非共面扇锥体元（体/场种子），对应内核验证的 `lagrange_gram_identity`、`two_axis_finite_word` 与 `triple_bargmann_bloch`（三元对应总纲属本书理论模型）。
:::

## 29.13.2 为什么总是“三个概念成一组”？极小圆弧的三阶内在解剖（$\mathfrak{su}(2)$ 三生成元与 $d^2 = 0$ 三步阶梯） {#sec-ch34-12-2}

现在直面章首最石破天惊的追问：**“粒子、波、场, 线 面 体, 为什么都是三个概念成一组, 因为本就是一个极小圆弧的路径积分”**。

请停下来想一想这件习焉不察却深不可测的奇事：为什么几何学的基础空间广延偏偏是**“线 · 面 · 体”**三个概念成一组？为什么矢量微积分的基础微分算子偏偏是**“梯度 $\nabla$ · 旋度 $\nabla\times$ · 散度 $\nabla\cdot$”**三个算子成一组？为什么现代物理学的基础物质形态偏偏超越了早期量子力学残缺的“波粒二象性（二元论）”，最终定格在**“粒子 · 波 · 场”**三个概念成一组？为什么不是两个，也不是四个或五个？

让我们做一次最干净的几何对比实验。假若宇宙最底层的微分原语是一截**平直欧氏直线段** $\Delta x$，它只有一阶切向长度 $O(\epsilon^1)$，法向二阶矢高恒等于 $0$，副法向三阶挠率体积也恒等于 $0$——拿无数截平直线段做路径积分，除了接出更长的一维折线之外，生不出半点波的干涉相位，更撑不开半寸三维场体积！再假若底层原语只是固定平面内的一段**阿贝尔圆弧** $S^1$（$\mathrm{SO}(2) \cong \mathrm{U}(1)$），它虽有一阶切向 $\sin\epsilon$ 与二阶平面矢高 $1 - \cos\epsilon$，却永远被拍扁在二维平面里（$\det G_3 \equiv 0$），跨不出第三阶立体扇锥！

唯独在零背景比较公理铸就的单位态球面上，一枚真正的非共面**极小圆弧**（及其在全连通网 $K_N$ 中必然围合的极小圆弧体 $\Delta\mathcal{T}_\epsilon$，见[§29.11](ch34-s10-trihedron-rigidity.md#sec-ch34-trihedron-rigidity-and-3d-stability)），同时被**李代数生成元维数**与**外微分上同调阶梯**这两把数学铁锁死死钉在数字**“三”**上（经典分类与外微分理论；所引内核定理以三维为前提）：

1. **李代数根源（$\dim\mathfrak{su}(2) = \dim\mathfrak{so}(3) = 3$ 三生成元循环自锁）**：单位球面上的非交换保范微弧转动由最小紧致单李代数 $\mathfrak{su}(2) \cong \mathfrak{so}(3)$ 生成，恰有**三枚正交生成元** $(\hat{J}_1, \hat{J}_2, \hat{J}_3)$ 循环闭合。依 [`two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word)，任意两根不共线轴的旋转复合必唤醒第三根公垂轴并在有限字内走遍 $\mathrm{SO}(3)$——**有二必生三，得三即完备封顶，绝无第四枚独立空间旋转生成元**！
2. **外微分与拓扑上边缘根源（$d^2 = 0$ 德拉姆—单纯复形的三步非平凡阶梯）**：在三维圆弧体桁架上（单纯二上链正合性见 [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness)），嘉当—德拉姆外微分复形受 $d^2 = 0$ 与 $\Lambda^4(\mathbb{R}^3) \equiv 0$ 封顶，从 $\Lambda^0$ 出发不多不少**恰好只有三步非平凡积分跃迁**——这同时解释了为什么矢量微积分恰由三大算子组成：

$$
\Lambda^0 \;\xrightarrow{\;\nabla\;}\; \underbrace{\Lambda^1}_{\text{线 / 粒子}} \;\xrightarrow{\;\nabla\times\;}\; \underbrace{\Lambda^2}_{\text{面 / 波}} \;\xrightarrow{\;\nabla\cdot\;}\; \underbrace{\Lambda^3}_{\text{体 / 场}} \;\xrightarrow{\;d = 0\;}\; 0.
$$

沿着这三步阶梯对同一枚极小圆弧做泰勒—克利福德几何解剖，$O(\epsilon^1)$、$O(\epsilon^2)$、$O(\epsilon^3)$ 三阶分量与一重、二重、三重路径积分逐级咬合，“线·面·体”与“粒子·波·场”的三元对应顿时纤毫毕现：

**第一阶（$O(\epsilon^1)$，一次外形式 $\Lambda^1$，梯度步 $\nabla$）：圆弧切向弦步 $\sin\epsilon = \epsilon - \frac{\epsilon^3}{6} + O(\epsilon^5)$ $\longrightarrow$ 几何之【线】$\leftrightarrow$ 物理之【粒子】。** 在弧角 $\epsilon$ 的一阶主导项上，极小圆弧表现为切向有向弦投影 $\sin\epsilon \approx \epsilon$。对首尾相连的圆弧链执行**一重线路径积分** $\int_\gamma \mathcal{D}x(t)\,e^{iS[x]/\hbar}$，[§29.12](ch34-s11-quantum-arcs-and-macro-integrals.md#sec-ch34-quantum-arc-and-macro-integral) 的驻相筛子将左右手性横向弯曲一阶抵消（“以曲拼直”），在几何上缝合出**一维测地线（线）**，在物理上凝聚为携带确定动量 $p_\mu = \partial_\mu S$（梯度 $\nabla S \in \Lambda^1$）沿世界线传播的**定域粒子（粒子）**。

::: {.viz src="triadic-arc-field-loop-sandbox" preset="line-particle-worldline" height="520"}
**第一阶对应（$O(\epsilon^1), \Lambda^1$）：切向弦步 $\sin\epsilon$ 的一重驻相路径积分 $\longrightarrow$ 几何【线】与物理【粒子】（`line-particle-worldline`）。** 观察多路极小圆弧链在驻相条件 $\delta S = 0$ 下的横向手性对消：外围品红高曲率旁路相互反相抵消，中心脊线上的一阶青色切向位移 $\sin\epsilon \approx \epsilon$ 首尾同相锁死，凝聚成琥珀色探针沿之疾行的定域粒子世界线（对应内核验证的 `lagrange_gram_identity` 与 `continuous_average_tendsto_haar`）。
:::

**第二阶（$O(\epsilon^2)$，二次外形式 $\Lambda^2$，旋度步 $\nabla\times$）：圆弧法向矢高 $1 - \cos\epsilon \approx \frac{1}{2}\epsilon^2$ 与吉拉尔角超 $\Omega(\epsilon) \approx \frac{1}{2}\epsilon^2$ $\longrightarrow$ 几何之【面】$\leftrightarrow$ 物理之【波】。** 由公平锁 $\cos^2\epsilon + \sin^2\epsilon = 1$（[`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity)），跨出 $\sin\epsilon$ 必伴随法向矢高回缩，两段不共线圆弧围出有向双矢量面片 $A \wedge B$、吉拉尔角超 $\Omega(\epsilon)$ 与[第五章](ch05-complex-phase-and-rotors.md)旋子相位振荡。对其执行**二重面通量与波前积分** $\iint_\Sigma (\nabla\times\mathcal{A})\cdot d\mathbf{\Sigma} = \oint_{\partial\Sigma}\mathcal{A}$，几何上张开弯曲的**二维曲面（面）**，物理上涌现出携有贝里相位通量的**干涉相波（波）**！传统教科书“波粒二象性”之所以捉襟见肘，正是因为它只读出了极小圆弧的前两阶（$\Lambda^1$ 与 $\Lambda^2$），唯独漏掉了令圆弧在三维空间闭合封顶的第三阶！

::: {.viz src="triadic-arc-field-loop-sandbox" preset="surface-wave-sagitta" height="520"}
**第二阶对应（$O(\epsilon^2), \Lambda^2$）：圆弧二阶矢高 $1 - \cos\epsilon$ 与球面角超 $\Omega(\epsilon)$ 的二重波前积分 $\longrightarrow$ 几何【面】与物理【波】（`surface-wave-sagitta`）。** 放大单步与双步极小圆弧的二阶法向回缩：品红圆弧矢高 $1 - \cos\epsilon \approx \frac{1}{2}\epsilon^2$ 与球面角超面片驱动旋子相位周期旋转，经惠更斯二重面波前积分铺展为青品相间的二维干涉波纹（对应内核验证的 `lagrange_gram_identity` 与 `tetra_defects_incidence_repair_and_exactness`）。
:::

**第三阶（$O(\epsilon^3)$，三次外形式 $\Lambda^3$，散度步 $\nabla\cdot$）：三步正交圆弧体元 $\sin^3\epsilon \approx \epsilon^3$、三锚格拉姆正定 $\det G_3 > 0$ 与巴格曼有向体积 $\operatorname{Im}\Delta_3$（后两者按体积型对象归入本阶；在下文直角算例中 $\operatorname{Im}\Delta_3$ 按 $\epsilon$ 计为二阶、$\det G_3$ 为四阶）$\longrightarrow$ 几何之【体】$\leftrightarrow$ 物理之【场】。** 当极小圆弧借 $\mathfrak{su}(2)$ 第三生成元折入非共面方向（[`two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word)），三段正交局部圆弧弦步撑开三阶局部体元 $V_{\mathrm{local}}(\epsilon) = \sin^3\epsilon$；在单位布洛赫球面（$R = 1$）上，三枚不共面锚态激活严格正定的 $\det G_3 > 0$（[`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)）、扇锥体积 $V_{\mathrm{sector}} = \Omega/3$ 以及[第十章](ch10-gram-geometry-and-order.md)内核验证的三点巴格曼有向体积虚部（[`triple_bargmann_bloch`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch)）：

$$
\operatorname{tripleBargmann}(\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3) \;=\; \frac{1 + \mathbf{r}_1\cdot\mathbf{r}_2 + \mathbf{r}_2\cdot\mathbf{r}_3 + \mathbf{r}_3\cdot\mathbf{r}_1}{4} \;+\; i\,\frac{\mathbf{r}_1 \cdot (\mathbf{r}_2 \times \mathbf{r}_3)}{4}.
$$

在整座三维四面体桁架上执行**三重体空间泛函配分积分** $\int_V \mathcal{D}U_\epsilon\,e^{iS[U]/\hbar}$（结合高斯散度律与 [§29.8](ch34-s07-standing-wave-volume.md#sec-ch34-standing-wave-volume-emergence)–[§29.9](ch34-s08-clifford-monads.md#sec-ch34-clifford-monad-tiling)），几何上凝聚成坚实的**三维体积（体）**，物理上织就弥漫全空间的**量子场与规范曲率海（场）**！因 $\Lambda^4(\mathbb{R}^3) \equiv 0$ 且 $d(\Lambda^3) = 0$，绝无第四种静态空间广延——任何第四步比较盈余直接化作驱动整组“粒子·波·场”演化的时间节拍（`3+1D`，[§29.10](ch34-s09-reversal-and-concept-cascade.md#sec-ch34-reversal-diagonal-and-concept-cascade)–[§29.11](ch34-s10-trihedron-rigidity.md#sec-ch34-trihedron-rigidity-and-3d-stability)）！

::: {.viz src="triadic-arc-field-loop-sandbox" preset="volume-field-condensation" height="520"}
**第三阶对应（$\Lambda^3$）：三锚非共面闭合 $\det G_3 > 0$ 与巴格曼有向体积 $\operatorname{Im}\Delta_3$ 的三重体配分积分 $\longrightarrow$ 几何【体】与物理【场】（`volume-field-condensation`）。** 在三维全连通四面体网格上累积紫色极小圆弧体元与巴格曼三重积虚部 $\frac{1}{4}\mathbf{r}_1\cdot(\mathbf{r}_2\times\mathbf{r}_3)$：内部共面边界按 $\partial^2 = 0$ 相消融合，整片空间涌现出连续分布的紫色三维场强与曲率体密度（对应内核验证的 `three_anchor_gram_det_pos_iff`、`triple_bargmann_bloch` 与 `two_axis_finite_word`）。
:::

## 29.13.3 三元对应总表与“场相消反生粒子”的无始无终互积咬合环 {#sec-ch34-12-3}

更妙的是，“线·面·体 $\leftrightarrow$ 粒子·波·场”绝不是一条走到第三阶 $\Lambda^3$ 就戛然而止的断头阶梯——借由章首第一句**“反者道之动, 一切概念都是另外一种概念的路径积分”**，第三阶的【体 / 场】经全域相位积分的**外围反相相消**，恰好在共振奇点处重新坍缩回第一阶的【线 / 粒子】，将三元组首尾焊死成一座无始无终的**互积咬合环**：

$$
\text{极小圆弧 }\epsilon \;\Longrightarrow\; \bigl[\text{线 / 粒子 }(\Lambda^1)\bigr] \;\xrightarrow{\;\int_{\text{面}}\;}\; \bigl[\text{面 / 波 }(\Lambda^2)\bigr] \;\xrightarrow{\;\int_{\text{体}}\;}\; \bigl[\text{体 / 场 }(\Lambda^3)\bigr] \;\xrightarrow{\;\text{外围反相相消（反者道之动）}\;}\; \bigl[\text{线 / 粒子 }(\Lambda^1)\bigr].
$$

为什么最弥散、最无边无际的【体 / 场】，在执行一次全域积分后反而会生出最尖锐、最定域的【线 / 粒子】？回看 [`finite_poisson_summation`](lean:D5/S3/Fourier/FinitePoisson.finite_poisson_summation) 与 [`sum_annihilator_character`](lean:D5/S3/Fourier/FinitePoisson.sum_annihilator_character)：单点粒子子群 $H_0 = \{0\}$（$\lvert H_0\rvert = 1$）的对偶零化子恰恰是铺满整座动量空间的全体场模态 $H_0^\perp = \operatorname{ZMod} m$（$\lvert H_0^\perp\rvert = m$）！当整片三维场海中的全部模态 $k \in H_0^\perp$ 同时叠加积分时，在偏离共振核的一切外围位置 $x \neq 0$ 上，各阶圆弧特征标 $\operatorname{character}(k, x)$ 均匀散开成正反对称的多边形闭环、百分之百反相归零（恰对应 [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities) 将正交补子空间 $M^\perp$ 彻底清零）；唯独在共振核 $x = 0$（沿时间展开即在壳粒子世界线）上，全体场模态同相指向 $+1$，把原本弥漫全空间的场能量一举聚焦回一条锋利明亮的**粒子轨迹**！

下表将极小圆弧的三阶几何剖析、空间三元组、物理三元组、正向路径积分涌现机制以及“反者道之动”逆向相消回环完整收束于同一张六栏总账单中：

| 阶数与外微分阶 | 极小圆弧内禀几何量（$\cos^2\epsilon + \sin^2\epsilon = 1$） | 空间几何三元组 | 物理实在三元组 | 正向圆弧路径积分涌现（$\delta \to \int$） | “反者道之动”逆向相消回环 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **一阶 $O(\epsilon^1)$**（一次形式 $\Lambda^1$，梯度 $\nabla$） | 切向有向弦投影 $\sin\epsilon = \epsilon - \frac{\epsilon^3}{6} + O(\epsilon^5)$ | **线（Line）** | **粒子（Particle）** | 一重世界线路径积分 $\int_\gamma \mathcal{D}x\,e^{iS/\hbar}$：横向左右微弧 $\pm\Omega(\epsilon)$ 驻相对消，“以曲拼直”凝成测地线与定域粒子轨道 | 由第三阶【场】反生：全空间离壳场模态在外围 $x \notin H$ 处反相自毁归零（`sum_annihilator_character`），在壳共振核重新聚成定域粒子线 |
| **二阶 $O(\epsilon^2)$**（二次形式 $\Lambda^2$，旋度 $\nabla\times$） | 法向圆弧矢高 $1 - \cos\epsilon = \frac{\epsilon^2}{2} + O(\epsilon^4)$ 与吉拉尔球面角超 $\Omega(\epsilon) = 2\arctan(\tan^2\frac{\epsilon}{2})$（`lagrange_gram_identity`） | **面（Surface）** | **波（Wave）** | 二重惠更斯波前与斯托克斯面积分 $\iint_\Sigma d\mathcal{A} = \oint_{\partial\Sigma}\mathcal{A}$：二阶矢高与双矢旋子 $\cos\phi - \hat{I}\sin\phi$ 铺展为弯曲波前与干涉条纹 | 承上启下之枢：将粒子世界线的单轨孤立性反转为多路双矢相位干涉，又借边界闭合 $\partial\Sigma$ 为三维体场围出通量包络 |
| **三阶（体积型）**（三次形式 $\Lambda^3$，散度 $\nabla\cdot$） | 局部三步体元 $\sin^3\epsilon = \epsilon^3 + O(\epsilon^5)$、三锚正定 $\det G_3 > 0$（`three_anchor_gram_det_pos_iff`）与巴格曼体积 $\operatorname{Im}\Delta_3 = \frac{1}{4}\mathbf{r}_1\cdot(\mathbf{r}_2\times\mathbf{r}_3)$（`triple_bargmann_bloch`） | **体（Volume）** | **场（Field）** | 三重四面体桁架与弦网泛函配分积分 $\int_V \mathcal{D}U_\epsilon\,e^{iS[U]/\hbar}$（`two_axis_finite_word`、`tetra_defects_incidence_repair_and_exactness`）：共面内壁抵消，织就三维体积与遍在规范/引力场 | 极盛而反之端：遍布全空间的场涨落经泊松对偶求和（`finite_poisson_summation`）抹平无理/离壳白噪（`continuous_average_tendsto_haar`），反相雕刻回第一阶粒子世界线 |

为了彻底检验“一切全系于那一枚极小圆弧”的论断，不妨再做一个极端的**压平归零对照实验（$\epsilon \to 0$）**：倘若用外力把单位球面上的极小圆弧强行压扁成平直零曲率的欧氏切线段（令圆弧弯曲角 $\epsilon \to 0^\circ$），会发生什么？随着 $\epsilon \to 0^\circ$，二阶圆弧矢高 $1 - \cos\epsilon \propto \epsilon^2$ 与球面角超 $\Omega(\epsilon) \propto \epsilon^2$ 按平方速率率先熄灭，干涉【波】与二维曲率【面】当场消失；三阶局部体元 $\sin^3\epsilon \propto \epsilon^3$ 更按高阶速率瞬间坍塌为零，巴格曼有向体积 $\operatorname{Im}\Delta_3 \propto \epsilon^2$ 也随之归零，遍在【场】与三维实体【体】同步灰飞烟灭！一旦抽掉极小圆弧的弯曲矢高，波与场双双断气，连粒子自身也丧失了场涨落反相聚焦的母体——整组“线·面·体 / 粒子·波·场”同生共死于同一枚极小圆弧！

::: {.viz src="triadic-arc-field-loop-sandbox" preset="reversal-field-to-particle" height="520"}
**“反者道之动”闭环实验：遍在三维场涨落外围反相归零、中心重新凝聚定域粒子世界线（`reversal-field-to-particle`）。** 启动全域场模态泊松对偶求和：紫色三维场海中各阶圆弧模态在外围离壳格点（$x \notin H$）围成闭合品红相消多边形而精确归零，唯独在中心在壳共振脊线（$x \in H$）同相锁死为明亮青色粒子轨迹；将琥珀色圆弧曲率滑块推向 $\epsilon \to 0^\circ$ 平直极限时，波纹与场体积同步熄灭（对应内核验证的 `finite_poisson_summation`、`sum_annihilator_character` 与 `orthogonal_complement_projection_identities`）。
:::

## 29.13.4 形式化锚点、三阶展开与有限泊松互积基准算例 {#sec-ch34-12-4}

下述核心定理以有限循环群泊松双向求和（`finite_poisson_summation`）为新枢纽，汇合本章前文与前卷已经确立的八项内核声明，共同锁住本节的数学底座：

::: {.theorem #thm-ch34-triadic-duality-and-field-loop title="本节引用的九条已验证声明：有限泊松求和、无理旋转哈尔平均、三锚格拉姆判据、单比特巴格曼迹等" lean="D5/S3/Fourier/FinitePoisson.finite_poisson_summation D5/S3/Fourier/FinitePoisson.sum_annihilator_character D5/S1/Phase/ContinuousAverage.continuous_average_tendsto_haar D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness"}
以下九项内核验证的数学结论同时成立：

1. **有限循环群泊松双向求和恒等式（`finite_poisson_summation`）**：对非零 $m \in \mathbb{N}$、加法子群 $H \le \operatorname{ZMod} m$ 与复值函数 $f : \operatorname{ZMod} m \to \mathbb{C}$，设 $\operatorname{annihilator}(H) := \{k \in \operatorname{ZMod} m \mid \forall h \in H,\; \operatorname{character}(k, h) = 1\}$，则

   $$
   \sum_{h \in H} f(h) \;=\; \frac{\lvert H\rvert}{m} \sum_{k \in \operatorname{annihilator}(H)} (\operatorname{ZMod.dft}\,f)(k).
   $$

2. **零化子特征标正交筛（`sum_annihilator_character`）**：$\sum_{k \in \operatorname{annihilator}(H)} \operatorname{character}(k, x)$ 在 $x \in H$ 时等于 $\lvert\operatorname{annihilator}(H)\rvert$，在 $x \notin H$ 时恒为 $0$（见 [§29.8](ch34-s07-standing-wave-volume.md#sec-ch34-standing-wave-volume-emergence)）。
3. **无理旋转轨道平均收敛于哈尔测度（`continuous_average_tendsto_haar`）**：对无理步长 $\alpha \notin \mathbb{Q}$ 与连续函数 $f : \operatorname{AddCircle}(1) \to \mathbb{C}$，轨道算术平均收敛于归一化哈尔积分（见 [§29.8](ch34-s07-standing-wave-volume.md#sec-ch34-standing-wave-volume-emergence)）。
4. **闭子空间正交补投影六恒等式（`orthogonal_complement_projection_identities`）**：$P_{M^\perp} = \operatorname{id}_E - P_M$，二者皆幂等且互乘为零，$P_M + P_{M^\perp} = \operatorname{id}_E$（见 [§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md#sec-ch34-roundtrip-projection-and-imaginary-blindspot)、[§29.10](ch34-s09-reversal-and-concept-cascade.md#sec-ch34-reversal-diagonal-and-concept-cascade)）。
5. **拉格朗日—格拉姆恒等式（`lagrange_gram_identity`）**：$\bigl(\sum_i u_i^2\bigr)\bigl(\sum_i v_i^2\bigr) - \bigl(\sum_i u_i v_i\bigr)^2 = \frac{1}{2}\sum_{i,j}(u_i v_j - u_j v_i)^2$（见[第六章](ch06-geometric-product.md)）。
6. **三维双不共线轴有限字生成 $\mathrm{SO}(3)$（`two_axis_finite_word`）**：两不共线轴整圆旋转以精确有限字生成整个 $\mathrm{SO}(3)$（见 [§29.11](ch34-s10-trihedron-rigidity.md#sec-ch34-trihedron-rigidity-and-3d-stability)）。
7. **三锚格拉姆严格正定判据（`three_anchor_gram_det_pos_iff`）**：$0 < \det G_3(u, v, w) \iff \operatorname{LinearIndependent}_{\mathbb{R}}([u, v, w])$（见 [§29.11](ch34-s10-trihedron-rigidity.md#sec-ch34-trihedron-rigidity-and-3d-stability)）。
8. **单比特三点巴格曼迹有向体积分解（`triple_bargmann_bloch`）**：$\operatorname{tripleBargmann}(r_1, r_2, r_3) = \frac{1 + r_1\cdot r_2 + r_2\cdot r_3 + r_3\cdot r_1}{4} + \frac{r_1\cdot(r_2\times r_3)}{4}i$（见[第十章](ch10-gram-geometry-and-order.md)）。
9. **四面体单纯二上链缺陷修补与正合判据（`tetra_defects_incidence_repair_and_exactness`）**：四面体上边缘全零当且仅当有序二上链可由一维边势精确表出（见 [§29.5](ch34-s04-infinitesimal-trihedron.md#sec-ch34-infinitesimal-spherical-trihedron)、[§29.11](ch34-s10-trihedron-rigidity.md#sec-ch34-trihedron-rigidity-and-3d-stability)）。
:::

::: proof
第 1 款将 `ZMod.dft` 展开并交换双重有限求和，利用反演双射 $k \mapsto -k$ 调用第 2 款正交筛挑出 $x \in H$，再借拉格朗日对偶基数恒等式 $\lvert H\rvert\cdot\lvert\operatorname{annihilator}(H)\rvert = m$ 约分即得。第 2–9 款均见上文引用章节对应的内核证明（含泡利乘法迹展开与单胞星收缩构造）。完整证明由 Lean 内核检查。
:::

下面我们通过一组四位小数完全闭式对齐的双重基准算例，亲手核验（1）极小圆弧从 $\epsilon = 60^\circ$ 到平直极限 $\epsilon \to 0^\circ$ 的一、二、三阶几何量级坍缩，以及（2）循环群 $\mathbb{Z}/12\mathbb{Z}$ 上“粒子 $\leftrightarrow$ 波晶格 $\leftrightarrow$ 遍在场”的有限泊松互积与外围反相归零：

::: {.example #ex-ch34-triadic-arc-and-poisson-duality-benchmark title="极小圆弧三阶展开坍缩与 Z/12Z 粒子—波—场有限泊松互积基准算例（手工推导与数值核验）"}
我们将本节的两大核心定量机制逐项手算至四位小数（手工推导与数值核验）：

1. **极小圆弧从弯曲角 $\epsilon = 60^\circ$ 到平直极限 $\epsilon = 0^\circ$ 的三阶（线·面·体 / 粒子·波·场）层级对比**：
   在单位球面 $S^2 \subset \mathbb{R}^3$（半径 $R = 1$）上考察直角球面极小圆弧体 $\Delta\mathcal{T}_\epsilon$，其三顶点为 $\mathbf{r}_1 = (0, 0, 1)$、$\mathbf{r}_2 = (\sin\epsilon, 0, \cos\epsilon)$、$\mathbf{r}_3 = (0, \sin\epsilon, \cos\epsilon)$。同步追踪一阶切向投影 $\sin\epsilon$（$\Lambda^1$ 线/粒子）、二阶法向矢高 $1 - \cos\epsilon = 2\sin^2\frac{\epsilon}{2}$ 与直角吉拉尔球面角超 $\Omega(\epsilon) = 2\arctan\!\bigl(\tan^2\frac{\epsilon}{2}\bigr)$（$\Lambda^2$ 面/波），以及三阶局部正交三步盒体元 $\sin^3\epsilon$ 配对单位球半径 $R = 1$ 下的扇锥体积 $V_{\mathrm{sector}}(\epsilon) = \frac{\Omega(\epsilon)}{3}$ 与三点巴格曼有向体积虚部 $\operatorname{Im}\Delta_3^\perp(\epsilon) = \frac{1}{4}\mathbf{r}_1\cdot(\mathbf{r}_2\times\mathbf{r}_3) = \frac{1}{4}\sin^2\epsilon$（$\Lambda^3$ 体/场，按体积型对象归类；后两者按 $\epsilon$ 计是二阶量；注意在 $\epsilon = 60^\circ$ 处，直角三锚行列式为 $\det G_3^\perp(60^\circ) = \sin^4 60^\circ = \frac{9}{16} = 0.5625 > 0$，而等边 $60^\circ$ 三锚原胞 $c_{12} = c_{23} = c_{31} = 0.5000$ 的格拉姆行列式恰为 $\det G_3^{\mathrm{eq}}(60^\circ) = 0.5000 > 0$，均满足 `three_anchor_gram_det_pos_iff`）：

   | 圆弧角 $\epsilon$ | 弧度值 $\epsilon\;(\mathrm{rad})$ | 一阶线/粒子 $\sin\epsilon$ | 二阶面/波矢高 $1-\cos\epsilon$ | 二阶球面角超 $\Omega(\epsilon)\;(\mathrm{rad})$ | 三阶局部体元 $\sin^3\epsilon$ | 单位球扇锥与巴格曼体积 $V_{\mathrm{sector}} \,/\, \operatorname{Im}\Delta_3^\perp$ |
   | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
   | $60^\circ$ | $1.0472$ | $0.8660$ | $0.5000$ | $0.6435$ | $0.6495$ | $0.2145 \,/\, 0.1875$ |
   | $30^\circ$ | $0.5236$ | $0.5000$ | $0.1340$ | $0.1433$ | $0.1250$ | $0.0478 \,/\, 0.0625$ |
   | $10^\circ$ | $0.1745$ | $0.1736$ | $0.0152$ | $0.0153$ | $0.0052$ | $0.0051 \,/\, 0.0075$ |
   | $1^\circ$ | $0.0175$ | $0.0175$ | $0.0002$ | $0.0002$ | $0.0000$ | $0.0001 \,/\, 0.0001$ |
   | $0^\circ$ | $0.0000$ | $0.0000$ | $0.0000$ | $0.0000$ | $0.0000$ | $0.0000 \,/\, 0.0000$ |

   表格清晰展现出极小圆弧的三阶尺度分离：在 $\epsilon = 60^\circ$ 强弯曲量子单胞处，线（$0.8660$）、面（$0.5000, 0.6435$）与体（$0.6495, 0.2145, 0.1875$）三相同台鼎立；当压向 $\epsilon = 1^\circ$（$0.0175\;\mathrm{rad}$）时，一阶切向仍留有 $0.0175$，二阶矢高与角超已骤降至 $1.523\times 10^{-4} \approx 0.0002$，三阶局部体元 $\sin^3 1^\circ \approx 5.31\times 10^{-6}$ 更已坍缩至四位小数下的 $0.0000$（以局部弦半径 $r_\epsilon = \sin\epsilon$ 加权的扇锥体元 $r_\epsilon V_{\mathrm{sector}}(1^\circ) \approx 8.86\times 10^{-7}$ 同样为 $0.0000$，而固定 $R = 1$ 球心锥度残余 $5.08\times 10^{-5}$ 与 $7.62\times 10^{-5}$ 亦仅剩 $0.0001$）；一旦彻底压平至欧氏直线极限 $\epsilon = 0^\circ$，三阶特征同时归零（$0.0000$）！

2. **循环群 $\mathbb{Z}/12\mathbb{Z}$（$m = 12$）上“定域粒子 $\leftrightarrow$ 周期波晶格 $\leftrightarrow$ 遍在背景场”的有限泊松互积闭环**：
   在 $\operatorname{ZMod} 12$ 上取对称波包 $f(x) = 3\delta_0(x) + \delta_1(x) + \delta_{11}(x)$（其离散傅里叶变换为 $\widehat{f}(k) = 3 + 2\cos\frac{\pi k}{6}$），在三类互易子群上直接核验 `finite_poisson_summation` 与 `sum_annihilator_character`（子群 $H_3$ 零化子筛细节已见 [§29.8](ch34-s07-standing-wave-volume.md#sec-ch34-standing-wave-volume-emergence)）：

   | 物理形态与子群 $H$ | 对偶零化子 $H^\perp$（$\lvert H\rvert\cdot\lvert H^\perp\rvert = 12$） | 空间求和 $\sum_{h \in H} f(h)$ | 频谱泊松对偶和 $\frac{\lvert H\rvert}{12}\sum_{k \in H^\perp}\widehat{f}(k)$ |
   | :--- | :--- | :---: | :---: |
   | **定域粒子 $H_0 = \{0\}$**（$\lvert H_0\rvert = 1$） | 全体 $12$ 个场模态 $H_0^\perp = \mathbb{Z}/12\mathbb{Z}$（$11$ 个外围格点反相归零） | $f(0) = 3.0000$ | $\frac{1}{12}(36.0000) = 3.0000$ |
   | **周期驻波晶格 $H_3 = \{0,3,6,9\}$**（$\lvert H_3\rvert = 4$） | 谐波零化子 $H_3^\perp = \{0,4,8\}$（$8$ 个间隙格点归零） | $3.0000 + 0 + 0 + 0 = 3.0000$ | $\frac{4}{12}(5.0000 + 2.0000 + 2.0000) = 3.0000$ |
   | **遍在全空间场 $H_{12} = \mathbb{Z}/12\mathbb{Z}$**（$\lvert H_{12}\rvert = 12$） | 零动量背景模态 $H_{12}^\perp = \{0\}$ | $3.0000 + 1.0000 + 1.0000 = 5.0000$ | $\frac{12}{12}\widehat{f}(0) = 5.0000$ |

   对原点脉冲 $\delta_0$，其谱在全部 $12$ 个场模态上均匀铺展为 $\widehat{\delta}_0(k) = 1.0000$，反向求和 $\frac{1}{12}\sum_{k=0}^{11} e^{2\pi i k x/12}$ 仅在 $x = 0$ 聚焦为 $1.0000$、在其余 $11$ 个外围格点精确反相归零！
:::

::: {.remark #rem-ch34-schwinger-wilson-wen-derham-literature title="施温格世界线、威尔逊格点规范链、莱文—文弦网凝聚、德拉姆外复形与庞特里亚金对偶文献及认识论边界（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 本节关于“一弧生三相（线·面·体 $\leftrightarrow$ 粒子·波·场）与万物互为路径积分”的终极综合，严格遵守以下三层认识论边界：

1. **世界线场论、格点规范场、弦网凝聚、外微分复形与局部紧阿贝尔对偶文献**：将相对论量子场传播子与单圈有效作用量表示为粒子世界线路径积分的固有时形式体系由 J. Schwinger（*Phys. Rev.* **82**, 664, 1951）创立，量子历史求和传播子系统阐述见 R. P. Feynman & A. R. Hibbs（*Quantum Mechanics and Path Integrals*, McGraw-Hill, 1965）；以离散边上的紧李群圆弧转子链元 $U_e \in G$ 及其小面片环路迹构造规范场配分函数、无需预设连续规范势背景的格点规范理论由 K. G. Wilson（*Phys. Rev. D* **10**, 2445, 1974）奠基；由量子转子/弦网（string-net）环路凝聚同时涌现出规范玻色场与弦端费米子准粒子的统一机制由 M. A. Levin & X.-G. Wen（*Phys. Rev. B* **71**, 045110, 2005；亦见 X.-G. Wen, *Quantum Field Theory of Many-Body Systems*, Oxford Univ. Press, 2004）建立；三维空间外微分复形 $\Lambda^0 \xrightarrow{d} \Lambda^1 \xrightarrow{d} \Lambda^2 \xrightarrow{d} \Lambda^3 \to 0$（$d^2 = 0$）对梯度、旋度、散度及点、线、面、体斯托克斯对偶的统一公理化源自 É. Cartan（*Les systèmes différentiels extérieurs et leurs applications géométriques*, Hermann, 1945）与 G. de Rham（*Variétés différentiables*, Hermann, 1955）；局部紧交换群特征标对偶与泊松求和理论源自 L. S. Pontryagin（*Ann. of Math.* **35**, 361, 1934）；
2. **本书内核验证锚点**：[@thm-ch34-triadic-duality-and-field-loop] 所列九项定理均已在 Lean 4 内核中完整验证；
3. **连续统相互作用场泛函测度与手征标准模型费米子的诚实边界**：将极小圆弧在 $\mathfrak{su}(2)$ 三生成元与 $d^2 = 0$ 三步外微分阶梯下的 $O(\epsilon^1), O(\epsilon^2), O(\epsilon^3)$ 展开诠释为“线·面·体 $\leftrightarrow$ 粒子·波·场”同源三元组及“反者道之动”双向互积闭环，属于本书的核心几何本体综合模型；至于在 $3+1$ 维洛伦兹连续统时空中严格构造非微扰相互作用杨—米尔斯量子场泛函测度（含质量间隙问题）以及在纯离散格点/弦网转子模型上跨越 Nielsen–Ninomiya 费米子倍增定理精确复现标准模型手征规范耦合，均严格划归[附录 E](appendix-e.md)假设 `H8` 与 `H9` 所标定的未决科学前沿，绝不越界声称已在内核中形式化。
:::

至此，“线·面·体 ↔ 粒子·波·场”的三阶展开回环已在 §29.13 严密合拢，并直接引出本章收官总定义 [§29.14](ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.md#sec-ch29-minimal-circular-arc-body-oksg-skeleton-holonomy-chair7)（《极小圆弧体是什么》），将 `6–12–8` 正交球面骨架、双圆弧有理球面合成、四元数旋量和乐与穿孔 `Chair7` 喉腔定格为统一形式规格。从这一枢纽出发，第八部前方展开两条相互衔接的脉络：其一，沿单枚极小圆弧体内部的平直内割弦深入[第 30 章](ch30-chord-tunneling-and-arc-calculus.md)与[第 31 章](ch31-arc-calculus-and-riemann-hypothesis.md)，展开内割弦隧穿、极小圆弧体微积分与黎曼临界带探索；其二，顺着“体 $\Lambda^3_\ell$ 归零重置为下一层点 $\Lambda^0_{\ell+1}$”的八度螺旋步入[第 32 章](ch32-inexpressible-ternions-and-three-dimensional-field.md)与[第 33 章](ch33-unified-arc-forces-and-af-gut.md)（[§33.1](ch34-s13-point-volume-octave.md#sec-ch34-point-volume-octave-and-particle-field)），通向三维场上限与极小圆弧场大统一（AF-GUT）。先在下方 `TRIAD//LOOP` 完整交互实验室中亲手推演三阶闭环，随后进入本章收官节 [§29.14](ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.md)：

::: {.viz src="triadic-arc-field-loop-sandbox" height="640"}
**一弧生三相与万物互为路径积分（“线·面·体 $\leftrightarrow$ 粒子·波·场”与“反者道之动”回环）完整交互实验室（`TRIAD//LOOP`）。** 自由切换“一弧生三相种子—一阶线与粒子世界线—二阶面与波矢高干涉—三阶体与场凝聚—反者道之动场反生粒子”五张实验卡，调节琥珀色极小圆弧角 $\epsilon \in [0^\circ, 90^\circ]$、路径束条数与 $\mathbb{Z}/12\mathbb{Z}$ 泊松子群阶数，同屏检视青色一阶切向弦与定域粒子线、品红二阶圆弧矢高与干涉波面、紫色三阶巴格曼扇锥体积与遍在场海之间的双向路径积分互生与平直极限坍缩，并对照上述九条内核验证定理。
:::

---
