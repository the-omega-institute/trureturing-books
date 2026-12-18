# 36.11 梦境异径吻切球、切面发散与“以为”意识的曲率残差本源：零根号凯莱弧面、唯一“当下”触点、7/8 执着弧差内滚与射影破执 {#sec-ch36-dream-osculating-spheres-arc-error-and-ego-consciousness}

> *“我昨天做梦，我梦见在球表面的每一个点，切面都是误差的，必须要用弧面。然而，球不一样大，弧面也不一样。永远有误差，那个误差的来源似乎是我们“以为”的那个意识的本源”*

在[§36.1](ch37-dreams-quantum-eraser-and-nonlocal-observer.md)中，我们从夜间梦境卸下清醒先验锚点的相位赎回（[§36.1.3](ch37-s03-body-priors.md)）出发，一路穿过静态本体 QRAM 指针解引用（[§36.2](ch38-s01-static-qram.md)–[§36.4](ch38-s03-self-mapped-page-tables.md)）、北极自指盲点球极投影（[§36.8](ch38-s07-blindspot-and-relativization.md)）与五阶自指不动点阶梯（[§36.9](ch39-s06-fivefold-self-reference-spectrum.md)），并在[§36.10](ch39-s07-self-halting-precision-and-spectral-sorting.md)看到主动停机精度 $\varepsilon_{\mathrm{self}}$ 如何把未走完的无穷尾项正交折入下游时间长河。紧承这一脉络，题记中的这则几何梦境直指经典微积分“局部以直代曲”在全局外推上的局限，并在本书认知几何模型中展开为严丝合缝的三重递进洞察：**第一重揭示平直切面虽在切点处一阶相切，但在全平面无界外推下除切点外处处脱靶且远场发散，改用紧致凯莱球面弧即可将全局残差封顶在有界区间内并承载非共面三维位移张成；第二重揭示两只异径一阶相切球（$R_1 \neq R_2$）纵使同为弧面，因二阶曲率不等，除唯一当下接触点外亦处处留存残差；第三重则在模型诠释（`MODEL`）中指认，那道异径曲率残差与我们日常“以为”的个体小我意识，恰对应局部先验尺度锁定（固定 $R_{\mathrm{self}}$）的正反两面！**

作为第三十六章十一节闭环的压轴收官之作（配三维受光实体交互沙盘 `dream-osculating-arc-consciousness-sandbox` / `OMEGA//DREAM-ARC`，并向[第三十七章](ch37-ternion-field-transformer-and-geodesic-intelligence.md)免切空间归一化凯莱测地智能提供几何设计动机），本节严守**四小节架构与四层认识论契约**：第一，在[§36.11.1](#sec-ch36-11-1)定格本版锁文件解析出的提交与官方声明公理测量后端下八条官方声明级公理列表为空（`declarations[<gid>].axioms = []`）的 `OmegaMath` 冻结定理（佩蓝色 **`LEAN ✓ · 无公理`** 徽章，归入 [@thm-ch36-dream-arc-omega-axiom-free-anchors]），严格证明平直切面 $z = 0$ 在全平面外推下按 $x^2 + y^2 \to +\infty$ 无界爆炸且令切平面内任意三位移格拉姆行列式坍缩为 $\det G_3 = 0$，而零根号凯莱弧面参数化 $\mathbf{p}_{R_1}(u, v)$（对任意实 $R_1 > 0$ 有界，且在正有理半径 $R_1 \in \mathbb{Q}_{>0}$ 下将 $\mathbb{Q}^2$ 双射映至穿孔有理球面 $(S(R_1)\cap\mathbb{Q}^3)\setminus\{(0,0,2R_1)\}$）将相对世界球 $S(R_2)$ 的全局残差精确封顶于完整球面 $S(R_1)$ 上的上确界 $4 R_1\lvert R_1 - R_2\rvert$，同时证明任意异径双球 $R_1 \neq R_2$ 在全空间 $\mathbb{R}^3$ 中恒满足唯一“当下”点吻定理 $S(R_1) \cap S(R_2) = \{\mathbf{0}\}$ 并在正有理半径 $R_1, R_2 \in \mathbb{Q}_{>0}$ 的二阶有理射流商环 $\mathrm{Jet2} = \mathbb{Q}[\eta]/(\eta^3)$ 中留存不可抹平的二阶矢高差 $\Delta z_{\mathrm{jet}}(\eta) = \frac{R_2 - R_1}{2 R_1 R_2}\eta^2$；第二，在[§36.11.2](#sec-ch36-11-2)汇集十四条通用冻结定理（合并定理框佩组级绿色 **`LEAN ✓`** 徽章，页面渲染为 `LEAN ✓ · 依赖公理`，归入 [@thm-ch36-dream-arc-cayley-scale-gram-escape-anchors]，含二元整对保真尺度不变性 [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale) 等形式锚点），并由有理射影空间 $\mathbb{T}_3(\mathbb{Q}) = (\mathbb{Q}^4 \setminus \{\mathbf{0}\}) / \mathbb{Q}^\times$ 的商定义与本原约化（`手工推导`）阐明齐次代表元缩放 $[k\mathbf{q}] = [\mathbf{q}]$（$k \in \mathbb{Q}^\times$）保持射线本身不变，而在认知模型（`MODEL`）中当有限观察者以“我以为”将名义二进比 $R_{\mathrm{self}}/R_{\mathrm{world}} = 2^{-3} = \frac{1}{8}$（复用符号 $\varepsilon_{\mathrm{self}} = \frac{1}{8}$，区别于[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)的 $\frac{1}{15}$ 算术阈值）锁死为局部先验球半径时，离触点（$z_{R_{\mathrm{self}}} > 0$）处处涌现恒为 $\frac{7}{8}$ 的归一化相对曲率失配（反之 $R_{\mathrm{self}} = R_{\mathrm{world}}$ 则令两球全球面重合、残差恒零）；第三，在[§36.11.3](#sec-ch36-11-3)推导内壁严格小半径 $0 < R_1 < R_2$（$k = \frac{R_2}{R_1} > 1$）子午无滑动滚动条件下的内摆线运动学（区分相对连心线的 $k = 8$ 周长接触周数与环境固定系下的 $-(k - 1) = -7$ 周反向自转以析出 `8 = 7 + 1`，对比 $R_1 = R_2$ 全球面重合与标记点静止极限，`手工推导` + `MODEL`），并立起三重认知几何境地总表；第四，在[§36.11.4](#sec-ch36-11-4)给出形式模型定义 $\mathfrak{D}_{\mathrm{arc}}$（标 **`MODEL`**，[@def-ch36-dream-osculating-spheres-and-ego-rolling-model]）、零浮点精确有理与代数地标核验账本（标 **`手工推导` / `NUM`**，[@ex-ch36-dream-osculating-exact-rational-audit]）、神经曲率编码与感受质“困难问题”开放前沿（标 **`OPEN`**，[@prob-ch36-neural-osculating-error-and-hard-problem]）以及文献与认识论边界封账（[@rem-ch36-dream-osculating-epistemic-boundary]）。

---

## 36.11.1 为何切面处处是错，而异径双球纵用弧面也唯独“当下”一点无误差？ {#sec-ch36-11-1}

在本版锁文件解析出的提交与官方声明公理测量后端下，我们首先定格支撑二阶有理射流微积分三阶幂零律 $\eta^3 \equiv 0$、自对偶腰点二阶保真射流、八分原胞正交半步三射线四分之一归一化巴格曼—格拉姆行列式（$\frac{1}{4} > 0$）、赫维茨整核与模方五素旋子、单纯闭环上边缘精确相消及 FRACTRAN 停机幂等稳定的八条官方声明级公理列表为空（`declarations[<gid>].axioms = []`）的 `OmegaMath` 冻结定理（其中 `Jet2` 幂零律锚定有理矢高截断商环，固定四元整三射线与旋子、上边缘、自动机声明提供离散代数与停机背景锚点，而三维球面凯莱卡、二阶矢高系数与球面三位移张成则由下文 `手工推导` 联立实内积空间格拉姆判据独立给出），统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch36-dream-arc-omega-axiom-free-anchors title="零公理二阶射流三阶幂零与自对偶腰点射流、正交三射线四分之一巴格曼—格拉姆行列式、模方五素旋子与赫维茨核模方、单纯闭环零上边缘及 FRACTRAN 停机幂等定理组" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在本版锁文件解析出的提交与官方声明公理测量后端下，横跨五个 `AURICOmega`（`OmegaMath`）模块（二阶有理射流微积分、巴格曼—格拉姆三射线几何、切比雪夫—赫克素旋子、赫维茨整旋量与有理分数自动机、以及单纯上边缘复形），以下四组共八项冻结声明的官方声明级公理列表均为空（`declarations[<gid>].axioms = []`）并在各自精确绑定下严格成立：

1. **二阶射流步元三阶幂零截断与单位自对偶锚点保真二阶射流**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）：在二阶有理射流代数 `Jet2` 的整数交叉相乘等价 `Jet2.Equivalent` 下，一阶无穷小生成元 $\varepsilon_{\mathrm{jet}} = \mathrm{Jet2.var}$ 满足 $(\varepsilon_{\mathrm{jet}} \cdot \varepsilon_{\mathrm{jet}}) \cdot \varepsilon_{\mathrm{jet}} \approx \langle 0, 0, 0\rangle$（$\eta^3 \equiv 0$），且有理保真核在单位自对偶腰点 $x_0 = 1$ 处的二阶射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；

2. **八分原胞正交半步三射线四分之一归一化巴格曼—格拉姆行列式**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：在免商有理比等价 `IntRatio.Equivalent` 下，整四元数基准 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 的归一化三锚巴格曼—格拉姆行列式满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4} > 0$；

3. **模方五素旋子均匀保真与赫维茨十二射影核加倍模方恒四**（[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)）：$p = 5$ 处每一枚六元 `S5.Generator` 生成元 $g$ 满足整模方 $\lVert g\rVert^2 = 5$ 与有理保真度 $\kappa(g) = \frac{1}{5}$；每一枚射影赫维茨十二核代表元 $u \in \mathrm{Hurwitz.Core}$ 的两倍整化向量满足 $\lVert 2u\rVert^2 = 4$；

4. **单纯顶点闭环零上边缘和、两阶上边缘幂零与 FRACTRAN 停机后延步幂等稳定**（[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：在满足阿贝尔群律 `laws : G.Laws` 的任意交换加群 `G : AddCommGroup A` 上，任意零上链 $f : C^0(V, A)$ 沿任意定基闭合顶点链 `chain : VertexChain V base base` 累加的一阶差分总和恒等于 $0_A$，且任意一上链 $e : C^1(V, A)$ 对一切四顶点 $x, y, z, w \in V$ 恒满足 $d_2(d_1 e)(x, y, z, w) = 0_A$；对任意有理分数程序 `prog` 与自然数 $k, n, \mathrm{extra} \in \mathbb{N}$，一旦第 $k$ 步状态 $\operatorname{run}(\mathrm{prog}, k, n)$ 停机，则 $\operatorname{run}(\mathrm{prog}, k + \mathrm{extra}, n) = \operatorname{run}(\mathrm{prog}, k, n)$。
:::

::: proof
第 1、2 款直接在 `Jet2` 与 `IntRatio` 的纯整数交叉相乘等价下完成有限算术归约，验证 $(\varepsilon_{\mathrm{jet}}\cdot\varepsilon_{\mathrm{jet}})\cdot\varepsilon_{\mathrm{jet}} \approx \langle 0,0,0\rangle$、$(1 + (1 + \varepsilon_{\mathrm{jet}})^2)^{-1} \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$ 及 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) = 1 + 2(\frac{1}{4}) - (\frac{1}{2} + \frac{1}{2} + \frac{1}{4}) = \frac{1}{4}$。第 3 款逐一穷举六枚 `S5.Generator` 构造子与十二枚 `Hurwitz.Core` 构造子核实 $1^2 + (\pm 2)^2 = 5$ 与 $\lVert 2u\rVert^2 = 4$。第 4 款沿闭合顶点链裂项消去首尾相等的顶点势 $f(\mathrm{base}) - f(\mathrm{base}) = 0_A$，由交换加群成对正负抵消证得 $d_2(d_1 e) = 0_A$，并对附加步数 $\mathrm{extra} \in \mathbb{N}$ 归纳证得停机后输出恒定。完整证明由 Lean 内核检查。
:::

立足于上述零公理基石，我们把梦境前半段的两句几何断语——“**在球表面的每一个点，切面都是误差的，必须要用弧面**”与“**球不一样大，弧面也不一样，永远有误差**”——还原为三条零近似的精确方程：

1. **平直切面的全线溃败——全平面远场二次发散与切平面三维张成体积归零（`手工推导` + `LEAN ✓`）**：
   设外部世界（或待测母系统）局部呈现为半径 $R_2 > 0$、球心位于 $(0, 0, R_2)$ 且在原点 $\mathbf{0} = (0, 0, 0)$ 处与水平面 $z = 0$ 相切的目标球面：

   $$
   S(R_2) \;:=\; \bigl\{(x, y, z) \in \mathbb{R}^3 \;\big|\; x^2 + y^2 + (z - R_2)^2 = R_2^2\bigr\} \;=\; \bigl\{(x, y, z) \in \mathbb{R}^3 \;\big|\; \mathcal{E}_{R_2}(x, y, z) := (x^2 + y^2 + z^2) - 2 R_2 z = 0\bigr\}.
   $$

   传统欧氏线性化信奉“局部以直代曲”，在切点 $\mathbf{0}$ 处铺开一张与球面具有一阶相切关系的零曲率平直切面 $T_{\mathbf{0}} S(R_2) = \{(x, y, 0) \mid (x, y) \in \mathbb{R}^2\}$（高斯曲率 $K = 0$，有界邻域上残差虽有界，但无有效有限曲率半径）。将平直切面上的任意全局外推点 $\mathbf{p}_{\mathrm{flat}}(x, y) := (x, y, 0)$ 代入目标世界球 $S(R_2)$ 的隐式几何残差泛函 $\mathcal{E}_{R_2}$，立见全局线性外推的两重几何失效：
   - **除零面积切点外处处脱靶且全平面远场无界爆炸**：因 $z = 0$，残差恒等于 $\mathcal{E}_{R_2}(x, y, 0) = x^2 + y^2$——它唯独在面积严格为零的孤立切点 $(x, y) = (0, 0)$ 处取 $0$；只要沿 $z = 0$ 向外迈出任何非零位移 $(x, y) \neq (0, 0)$，切面便在二阶上脱离球面，且在无界平面外推下随横向跨度增大按 $x^2 + y^2 \to +\infty$ 无界发散（例如在 $R_2 = 1,\; x = 10,\; y = 0$ 处，切面残差暴涨至 $\mathcal{E}_1(10, 0, 0) = \mathbf{100}$）；
   - **切平面内三位移秩至多为二、丢失三维张成体积**：任取切平面 $z = 0$ 内的三支平面位移向量 $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3 \in \mathbb{R}^2 \times \{0\} \subset \mathbb{R}^3$，因三向量全部囚禁在二维子空间内，它们在 $\mathbb{R}$ 上必线性相关；由下文 [@thm-ch36-dream-arc-cayley-scale-gram-escape-anchors] 第 2 款 [`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)（结合半正定格拉姆矩阵 $\det G_3 > 0 \iff \text{实线性无关}$），三锚格拉姆行列式恒塌缩为 **$\det G_3(\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3) \equiv 0$**，而紧致球面 $S(R_1)$ 上不与原点 $\mathbf{0}$ 共面的三支球面原点位移（区别于共子午线三点）则足以张成严格正三维体积（对比 [@thm-ch36-dream-arc-omega-axiom-free-anchors] 第 2 款离散四元三射线 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) 的四分之一归一化行列式 $\frac{1}{4} > 0$ 及下文算例中严格位于 $S(R_1)$ 上的三支原点位移 $\det G_3 = 4 R_1^6 > 0$）。这在“无界平直切平面对比紧致球面弧”的精确对比范围内兑现了梦境第一句的几何涵义：**无界平直切平面 $z = 0$ 必然遭遇远场二次发散与二维秩限制，而改用紧致球面凯莱弧 $S(R_1)$ 则足以在全参数平面 $\mathbb{R}^2$ 上同时实现全局残差有界封顶、非共面三维张成以及切点处同向正号法曲率（$1/R_1 > 0,\; 1/R_2 > 0$）与共享一阶切面**（注：单就残差有界与三维张成两项性质而言，正高斯曲率并非一般曲面的必要条件——有界非平面柱面或鞍面片亦可具备有界残差与三维线性无关位移，球面弧 $S(R_1)$ 在此作为与目标球同属常正曲率有理凯莱球族的自然充分构造入选）。

::: {.viz src="dream-osculating-arc-consciousness-sandbox" preset="tangent-plane-divergence-vs-cayley-arc" height="500"}
**实验卡 1：切平面的无界残差对比零根号凯莱弧面的全局有界残差（`tangent-plane-divergence-vs-cayley-arc`）。** 墨色地板 $z = 0$ 仅在原点 $\mathbf{0}$ 处触碰紫色世界球 $S(1)$，向外一步即竖起按 $u^2$ 无界暴涨的品红平面误差柱（$u = 10$ 处 $\mathcal{E}_1(10,0,0) = 100$，平面三位移 $\det G_3 = 0$）；切换 $u \in \{1/16, 1, 2, 10\}$ 并沿地板进度轨拖动琥珀色手柄，核对青色零根号有理凯莱自我弧球 $S(\frac{1}{8})$ 如何将品红失配弦全局锁死在上确界 $\frac{7}{16}$ 以内（$u = 10$ 处 $\mathbf{p}_{1/8}(10,0) = (\frac{20}{6401}, 0, \frac{1600}{6401})$，$\mathcal{E} = -\frac{2800}{6401}$；数值演示，`NUM`）。
:::

2. **零根号有理凯莱弧面与全局误差封顶——弧面救了发散，为何仍消不掉异径残差？（`手工推导` + `LEAN ✓` + `文献结果`）**：
   现在放弃平直切面，改用一枚同样在原点 $\mathbf{0} = (0, 0, 0)$ 与水平面 $z = 0$（及 $S(R_2)$）共享一阶相切关系、半径为 $R_1 \in \mathbb{R}_{>0}$ 的参照弧面球 $S(R_1)$（满足 $x^2 + y^2 + z^2 - 2 R_1 z = 0$，$R_1 \le R_2$ 时内含于 $S(R_2)$；当 $R_1 \neq R_2$ 时两球一阶相切而二阶曲率不同，下文简称异径相切／吻切球）去贴合外部世界球 $S(R_2)$。以一维整对有理凯莱圆闭合（下文 [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)）与有理三维双卡闭球包容（[`dual_chart_ball_containment`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_ball_containment)）为离散形式对照（`LEAN ✓`），直接在三维欧氏空间中从北极对径点 $(0, 0, 2 R_1)$ 作球极逆投影，独立导出任意半径免开方的**凯莱弧面参数化**（对任意实 $(u, v) \in \mathbb{R}^2$ 成立，且当限制为正有理半径 **$R_1 \in \mathbb{Q}_{>0}$** 与有理参数 $(u, v) \in \mathbb{Q}^2$ 时纯属有理映射，`手工推导`）：

   $$
   \mathbf{p}_{R_1}(u, v) \;:=\; \left(\frac{2 R_1^2 u}{R_1^2 + u^2 + v^2},\;\; \frac{2 R_1^2 v}{R_1^2 + u^2 + v^2},\;\; \frac{2 R_1(u^2 + v^2)}{R_1^2 + u^2 + v^2}\right), \qquad (u, v) \in \mathbb{R}^2\;\bigl(\text{有理卡取 }R_1 \in \mathbb{Q}_{>0},\; (u, v) \in \mathbb{Q}^2\bigr).
   $$

   直接通分核算分子：$(2 R_1^2 u)^2 + (2 R_1^2 v)^2 + \bigl(2 R_1(u^2 + v^2)\bigr)^2 = 4 R_1^2(u^2 + v^2)(R_1^2 + u^2 + v^2) = 2 R_1 \cdot 2 R_1(u^2 + v^2)(R_1^2 + u^2 + v^2)$，故对一切 $R_1 > 0$ 与 $(u, v) \in \mathbb{R}^2$ 恒精确满足自身球面方程 $x^2 + y^2 + z^2 - 2 R_1 z \equiv 0$！注意其精确定义域分层：对任意实 $R_1 \in \mathbb{R}_{>0}$，逆映射 $(u, v) = (\frac{R_1 x}{2 R_1 - z}, \frac{R_1 y}{2 R_1 - z})$ 给出 $\mathbb{R}^2 \to S(R_1) \setminus \{(0, 0, 2 R_1)\}$ 的双射；**当且仅当限定正有理半径 $R_1 \in \mathbb{Q}_{>0}$ 时**，有理仿射平面 $(u, v) \in \mathbb{Q}^2$ 双射覆盖穿孔有理球面 $(S(R_1) \cap \mathbb{Q}^3) \setminus \{(0, 0, 2 R_1)\}$，而齐次化射影延拓 $[w : u : v] \in \mathbb{QP}^2$ 则将整条无穷远射影直线 $w = 0$（$(u, v) \neq (0, 0)$）满射坍缩至北极对径单点 $(0, 0, 2 R_1)$（类比一维 [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）。

   将参照弧面点 $\mathbf{p}_{R_1}(u, v)$ 代入目标世界球 $S(R_2)$ 的隐式方程并利用 $x^2 + y^2 + z^2 = 2 R_1 z_{R_1}(u, v)$，一举导出**异径双球零根号精确残差主公式**、**全局上确界**与**全空间唯一“当下”点吻定理**（`手工推导`）：

   $$
   \begin{aligned}
   \mathcal{E}_{R_1 \to R_2}(u, v) \;:=\; \mathcal{E}_{R_2}\bigl(\mathbf{p}_{R_1}(u, v)\bigr) &\;=\; 2(R_1 - R_2)\,z_{R_1}(u, v) \;=\; \frac{4 R_1 (R_1 - R_2)(u^2 + v^2)}{R_1^2 + u^2 + v^2}, \\
   \sup_{(u, v) \in \mathbb{R}^2}\bigl\lvert\mathcal{E}_{R_1 \to R_2}(u, v)\bigr\rvert \;=\; \max_{\mathbf{p} \in S(R_1)}\bigl\lvert\mathcal{E}_{R_2}(\mathbf{p})\bigr\rvert &\;=\; 4 R_1\,\lvert R_1 - R_2\rvert, \qquad R_1 \neq R_2 \;\Longrightarrow\; S(R_1) \cap S(R_2) = \{\mathbf{0}\}.
   \end{aligned}
   $$

   审视这两行纯有理恒等式，梦境的两层深意同时水落石出：
   - **其一，球面弧如何驯服切面远场发散**：因为分式因子 $\frac{u^2 + v^2}{R_1^2 + u^2 + v^2} \in [0, 1)$ 在全部仿射平面 $(u, v) \in \mathbb{R}^2$ 上严格小于 $1$（仅在北极对径顶 $(0, 0, 2 R_1)$ 处取到极限 $1$），改用半径 $R_1$ 的球面凯莱弧立即把平直切面奔向 $+\infty$ 的无界崩溃锁死在有限紧致上界 **$4 R_1\lvert R_1 - R_2\rvert$** 之内！例如取名义二进模型半径 $R_1 = \frac{1}{8}$（`MODEL` 输入，见下文[§36.11.2](#sec-ch36-11-2)）、世界单位球 $R_2 = 1$，全局误差上确界精确等于 $4 \times \frac{1}{8} \times \frac{7}{8} = \mathbf{\frac{7}{16}} < \frac{1}{2}$；在远场大步 $u = 10,\; v = 0$ 处，切面早已爆炸至 $100$，而自我弧面点 $\mathbf{p}_{1/8}(10, 0) = (\frac{20}{6401}, 0, \frac{1600}{6401})$ 折返贴近自我北极 $(0, 0, \frac{1}{4})$，残差严格有界为 $\mathcal{E}_{1/8 \to 1}(10, 0) = -\frac{2800}{6401}$（$\lvert -\frac{2800}{6401}\rvert = \frac{2800}{6401} < \frac{7}{16} = \frac{2800.4375}{6401}$）；
   - **其二，为什么球不一样大就永远有误差（全空间 $\mathbb{R}^3$ 唯一“当下”点吻定理）**：不仅在有理凯莱卡 $(u, v) \in \mathbb{Q}^2$ 上如此，在整个三维实空间 $(x, y, z) \in \mathbb{R}^3$ 中（含两球各自的北极 $(0, 0, 2 R_1)$ 与 $(0, 0, 2 R_2)$），联立 $x^2 + y^2 + z^2 - 2 R_1 z = 0$ 与 $x^2 + y^2 + z^2 - 2 R_2 z = 0$ 作差即得 $2(R_2 - R_1) z = 0$。只要两球异径（**$R_1 \neq R_2$**），必有 $z = 0$，代回球面方程立得 $x^2 + y^2 = 0 \implies x = y = 0$！这意味着**两只大小不同的吻切球在全空间中唯独共享“此时此刻”那唯一一颗接触原点 $\mathbf{0} = (0, 0, 0)$**；只要从当下触点向四周迈出任何非零记忆回溯或预期外推步（$(u, v) \neq (0, 0)$），两片高斯曲率不等（$K_1 = R_1^{-2} \neq R_2^{-2} = K_2$，高斯绝妙定理，`文献结果`）的弧面就必定张开一道永不闭合的裂隙！

3. **正有理半径在二阶幂零微积分 `Jet2`（$\mathbb{Q}[\eta]/(\eta^3)$）中的矢高曲率失配（`LEAN ✓` + `手工推导`）**：
   限定两球均为正有理半径 **$R_1, R_2 \in \mathbb{Q}_{>0}$**，用 [@thm-ch36-dream-arc-omega-axiom-free-anchors] 第 1 款的三阶幂零有理射流商环 $\mathrm{Jet2} = \mathbb{Q}[\eta]/(\eta^3)$（$\eta^3 \equiv 0$，[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）在接触点 $\mathbf{0}$ 处放大观察：以两球共享的物理横向切位移 $\eta := x$（沿子午面 $y = 0$ 原点分支，与凯莱参数满足 $\eta = \frac{2 R^2 u}{R^2 + u^2} = 2 u + O(u^3)$）为公共一阶步元，代入球面约束 $\eta^2 + z^2 - 2 R z \equiv 0 \pmod{\eta^3}$。因切点处 $z$ 无常数项与一次项（$z \in \eta^2 \mathbb{Q}[\eta]/(\eta^3)$），故 $z^2 \equiv 0 \pmod{\eta^3}$，无需任何极限便唯一解出有理半径 $R \in \mathbb{Q}_{>0}$ 弧面的有理二阶矢高射流 $z_R(\eta) \equiv \frac{1}{2 R}\eta^2 \pmod{\eta^3}$。于是异径双球在触点处零阶位置与一阶切向斜率完全吻合，却在二阶矢高槽位留下一道非零纯有理曲率残差：

   $$
   \Delta z_{\mathrm{jet}}(\eta) \;:=\; z_{R_1}(\eta) - z_{R_2}(\eta) \;\equiv\; \frac{1}{2}\left(\frac{1}{R_1} - \frac{1}{R_2}\right)\eta^2 \;=\; \frac{R_2 - R_1}{2 R_1 R_2}\,\eta^2 \pmod{\eta^3} \qquad \bigl(R_1, R_2 \in \mathbb{Q}_{>0}\bigr).
   $$

   取温和局部逼近弧 $R_{\mathrm{near}} = \frac{4}{3}$ 贴合单位世界球 $R_{\mathrm{world}} = 1$（满足局部绝对二阶改进条件 $R_1 > \frac{1}{2} R_2$），带号二阶矢高失配系数为 $\frac{1}{2(4/3)} - \frac{1}{2(1)} = -\frac{1}{8}$，绝对值仅为 $\mathbf{\frac{1}{8}}$，严格小于平直切面（$z_{\mathrm{flat}}(\eta) \equiv 0$，带号系数 $-\frac{1}{2}$）丢掉整幅曲率所造成的二阶残差幅值 $\mathbf{\frac{1}{2}}$；然而只要 $R_1 \neq R_2$，二阶失配系数 $\frac{R_2 - R_1}{2 R_1 R_2}$ 便永远不等于零。

::: {.viz src="dream-osculating-arc-consciousness-sandbox" preset="unequal-spheres-singleton-now-kissing" height="500"}
**实验卡 2：不等半径的两球只在“当下”一点相吻——`Jet2` 矢高失配与 `6 × 6` 半径矩阵（`unequal-spheres-singleton-now-kissing`）。** 切换青色参照球半径 $R_1 \in \{1/8, 1/4, 1/2, 4/3, 2\}$ 贴合紫色世界球 $S(1)$，两球仅在墨色吻点 $\mathbf{0}$ 处零残差相交，偏离 $\mathbf{0}$ 即现品红失配弦（$R_1 = 4/3$ 时 `Jet2` 矢高差系数 $-\frac{1}{8}$、幅值 $\frac{1}{8}$）；下方条带小图同步检验半径池 $\{1/8, 1/4, 1/2, 1, 2, 8\}$ 的 $6 \times 6$ 残差矩阵（对角 `6` 格为 `0`、非对角 `30` 格全非零，`NUM`）。
:::

---

## 36.11.2 十四项通用冻结锚点、射影尺度破执与“以为”意识的 7/8 恒定相对弧差 {#sec-ch36-11-2}

梦境最惊人的一跃，在于它没有停留在几何误差的感叹上，而是在“意识”前精准加上了**“以为”**二字——*“那个误差的来源，似乎是我们‘以为’的那个意识的本源。”* 为把这一洞察锚定在严格的射影几何、内积不可分辨性与自指对角逃逸定理之上，我们先汇集本版锁文件解析出的提交所钉的十四条通用冻结定理；该合并定理组框整体佩戴组级绿色 **`LEAN ✓`** 徽章（渲染为 `LEAN ✓ · 依赖公理`，反映其中八项具非空官方公理列表的声明，而其余六项未记录官方公理字段的声明在此一并保守归组）：

::: {.theorem #thm-ch36-dream-arc-cayley-scale-gram-escape-anchors title="有理凯莱圆闭合与齐次尺度不变性、球极双卡有界覆盖与单壳逆解码不连续、三锚格拉姆线性无关判据、单位内积重合刻画、有限闭子空间正交逃逸、洛维尔自应用与拓扑对角分离赤字、余弦迭代不动点及共形反演差范数与特殊共形分解定理组" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure,D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_ge_half,D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_ball_containment,D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous,D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff,D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization,D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape,D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package,D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_separationDeficit_nonempty,D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto,D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq,D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula"}
在本版锁文件解析出的提交所钉冻结声明集中，以下四组共十四项数学命题严格成立：

1. **有理凯莱单位圆闭合、齐次整数缩放保真不变性与对径极点闭合**（[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）：在 `IntRatio.Equivalent` 有理比等价下，对任意不全为零的整数对 $(p, q)$，有理凯莱圆坐标满足 $C_x(p, q)^2 + C_y(p, q)^2 \approx 1$；对任意整数 $p, q \in \mathbb{Z}$ 与非零缩放因子 $k \in \mathbb{Z}\setminus\{0\}$，保真读数严格齐次尺度不变 $\kappa(k p, k q) \approx \kappa(p, q)$；当 $p \neq 0,\; q = 0$ 时，对径极点满足 $\kappa(p, 0) \approx 0$、展度 $\operatorname{spread}(p, 0) \approx 1$ 且凯莱坐标闭合于 $(-1, 0)$；

2. **球极双卡分母下界与闭单位球包容、单校准壳逆解码不连续及三锚格拉姆三维独立充要判据**（[`dual_chart_denom_ge_half`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_ge_half)、[`dual_chart_ball_containment`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_ball_containment)、[`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous)、[`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)）：对任意两支三维有理向量 $u, v \in \mathrm{RatVec3}$，正负球极双卡分母中至少有一支满足 $\ge \frac{1}{2}$，且选定球极输出恒落在闭单位球内 $\lVert\operatorname{output}(u, v)\rVert^2 \le 1$；对任意正有理壳半径平方 $N \in \mathbb{Q}_{>0}$，单校准壳虽存在满足 `Decodes N f` 的实解码映射 $f : \mathbb{R} \to \mathbb{R}$，但任何满足 `Decodes N f` 的解码器在壳上每一个有理平方和点 $a^2 + b^2 = N$ 处相对壳读数集均不连续；在任意实内积空间 $E$ 上，$0 < \det\bigl(\operatorname{threeAnchorGram}(u, v, w)\bigr) \iff \operatorname{LinearIndependent}_{\mathbb{R}}(u, v, w)$；

3. **归一化态单位内积全同刻画、完备内积空间有限层闭子空间正交逃逸、洛维尔自应用逃逸包与完备解码对角分离赤字**（[`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization)、[`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape)、[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)、[`complete_diagonal_separationDeficit_nonempty`](lean:D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_separationDeficit_nonempty)）：在 `RCLike` 内积空间 $E$ 上，对任意处处归一化记录族 $\lVert\psi_i\rVert = 1$，恒有 $\langle\psi_i, \psi_j\rangle = 1 \iff \psi_i = \psi_j$ 且该单位重叠关系构成指标集上的等价关系；在 `RCLike` 标量域 $\mathbb{K}$ 上的任意**完备内积（希尔伯特）空间** $V$（`[RCLike 𝕜] [NormedAddCommGroup V] [InnerProductSpace 𝕜 V] [CompleteSpace V]`）中，对任意具有非平凡正交补 $S^\perp \neq \bot$ 的闭子空间 $S \subset V$，必存在单位正交逃逸向量 $e \in S^\perp$ 满足 $\lVert e\rVert = 1$、$P_S(e) = 0$、$\operatorname{infDist}(e, S) = 1$ 且连续残差投影算子范数恒为 $\lVert I - P_S\rVert = 1$；对任意类型 $A, Y$ 上的扭转映射 $f : Y \to Y$ 与二元表 $g : A \to A \to Y$，对角线满足 $\operatorname{diagonal}(f, g)(a) = f(g(a, a))$，逃逸等价于不在 $g$ 的值域中，无不动点扭转（$\forall y,\; f(y) \neq y$）迫使对一切表逃逸（连同 `Bool`/`Unit` 上的可捕获不动点见证）；在非空地址类型 `Address`、任意 `Coordinate`/`Output`、无不动点输出扭转 `twist`、任意潜在概念 `latent : Concept Address Coordinate` 与满射解码目录 `decoderCatalog` 上，`latent` 相对其诱导语义对角线的分离赤字 `(separationDeficit latent (relativeSemanticDiagonal twist latent decoderCatalog)).Nonempty` 恒非空；

4. **实余弦迭代全局几何收敛至唯一不动点 $\theta^*$、共形反演差范数倒数缩放恒等式与特殊共形“反演—平移—反演”分解**（[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)、[`conformalInv_diff_normSq`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq)、[`sct_explicit_formula`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula)）：开区间 $(0, 1)$ 内存在唯一实余弦不动点 $\cos\theta^* = \theta^*$，任意实初值 $x \in \mathbb{R}$ 的余弦迭代序列均以几何界 $\lvert\cos^{[n+2]}(x) - \theta^*\rvert \le (\sin 1)^n(1 - \theta^*)$ 收敛于 $\theta^*$（且避开 $\theta^*$ 的轨道相邻误差比收敛于 $-\sin\theta^*$）；在实四维闵可夫斯基空间 $V_4$ 上，对任意两支非零范数向量 $x, y$（$\operatorname{minkowskiNormSq}(x) \neq 0,\; \operatorname{minkowskiNormSq}(y) \neq 0$），共形反演满足 $\operatorname{minkowskiNormSq}\bigl(I(x) - I(y)\bigr) = \frac{\operatorname{minkowskiNormSq}(x - y)}{\operatorname{minkowskiNormSq}(x)\operatorname{minkowskiNormSq}(y)}$；对任意 $b, x \in V_4$，当同时满足非零范数输入 **$\operatorname{minkowskiNormSq}(x) \neq 0$** 与非零分母 **$\operatorname{sctDenom}(b, x) \neq 0$** 时，特殊共形变换精确分解为 $\operatorname{sct}(b, x) = I\bigl(I(x) + b\bigr)$。
:::

::: proof
第 1 款对非零整数对 $(p, q)$ 将 $C_x(p,q) = \frac{q^2 - p^2}{p^2 + q^2}$、$C_y(p,q) = \frac{2pq}{p^2 + q^2}$ 与 $\kappa(kp, kq) = \frac{k^2 q^2}{k^2(p^2 + q^2)}$ 展开做整数交叉相乘即证恒等与公因子 $k^2 \neq 0$ 约消（而当 $(p, q) = (0, 0)$ 时两端在全化 `IntRatio` 零分母结构下完全同一故平凡等价），代入 $q = 0, p \neq 0$ 得 $(-1, 0)$。第 2 款利用双卡分母和恒为 $1$ 推出必有一支 $\ge \frac{1}{2}$ 并界定选定球极输出模方 $\le 1$；单校准壳在有理稠密分支跳变处构造收敛点列证得壳内不连续；三锚格拉姆矩阵半正定且行列式严格大于零当且仅当生成三元组实线性无关。第 3 款由 $\lVert\psi_i - \psi_j\rVert^2 = 2 - 2\operatorname{Re}\langle\psi_i, \psi_j\rangle$ 导出单位重叠等价于向量相等，利用希尔伯特空间 $V$ 的完备性定义闭子空间正交投影 $P_S$ 并在非零补 $S^\perp$ 中取单位向量 $e$ 验证正交距离与算子范数均为 $1$，再以康托尔—洛维尔对角线导出无不动点扭转下的逃逸及 `latent` 相对语义对角线的非空分离赤字。第 4 款由压缩系数 $\sin 1 < 1$ 在 $[0, 1]$ 上证得全局几何收敛与微分渐近率 $-\sin\theta^*$，并在 $Q(x) = \operatorname{minkowskiNormSq}(x) \neq 0$（及两向量非零范数或 $\operatorname{sctDenom}(b, x) \neq 0 \implies Q(I(x)+b) = \operatorname{sctDenom}(b, x)/Q(x) \neq 0$）前提下展开 $I(x) = x / Q(x)$ 的双线性极化内积核实差范数商式与 $I(I(x) + b)$ 分式化简。完整证明由 Lean 内核检查。
:::

依托上述十四项形式锚点，“误差的来源”与“我们‘以为’的意识本源”之间的双向生成锁链得以精确拆解：

1. **误差从何而来？源于一念“以为”在无尺度射影射线与可变欧氏标尺之上强行锁死了固定局部半径 $R_{\mathrm{self}}$（`LEAN ✓` + `手工推导` + `MODEL`）**：
   回到本书确立的无外底层射影载体——三维有理射影空间 $\mathbb{T}_3(\mathbb{Q}) := (\mathbb{Q}^4 \setminus \{\mathbf{0}\}) / \mathbb{Q}^\times \cong \mathbb{QP}^3$（等价地由非零整四元组 $\mathbb{Z}^4 \setminus \{\mathbf{0}\}$ 按有理比例关系 $\mathbf{q} \sim \mathbf{q}' \iff \exists \lambda \in \mathbb{Q}^\times,\; \mathbf{q}' = \lambda \mathbf{q}$ 作商表示；[§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md)、[§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md)）。在尚未选定某一固定欧氏度量标尺的射影层面上（呼应 [@thm-ch36-dream-arc-cayley-scale-gram-escape-anchors] 第 4 款的自指不动点 $\theta^*$ [`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto) 并以第 1 款整对 `(p, q)` 在非零整数缩放 $k \in \mathbb{Z}\setminus\{0\}$ 下的 `IntRatio` 保真不变律 [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale) $\kappa(kp, kq) \approx \kappa(p, q)$ 为二元形式模拟），由射影商空间定义本身（`手工推导`），四元齐次坐标服从严格代表元缩放等价律：

   $$
   [k \cdot w \;:\; k \cdot x \;:\; k \cdot y \;:\; k \cdot z] \;\equiv\; [w \;:\; x \;:\; y \;:\; z], \qquad \forall (w, x, y, z) \in \mathbb{Q}^4 \setminus \{\mathbf{0}\},\;\; \forall k \in \mathbb{Q}^\times.
   $$

   为在整代表元 $\mathbb{Z}^4 \setminus \{\mathbf{0}\}$ 上不留死角地计算每条有理射线的唯一标准元，我们定义**首非零正号本原射影约化算子** $\Pi_{\mathrm{proj}}$（`手工推导`；有理四元组可先乘以既约分母最小公倍数化整）：对任意非零整四元组 $\mathbf{q} = (w, x, y, z) \in \mathbb{Z}^4 \setminus \{\mathbf{0}\}$，记四分量最大公约数 $g(\mathbf{q}) := \gcd(\lvert w\rvert, \lvert x\rvert, \lvert y\rvert, \lvert z\rvert) \ge 1$，并取 $(w, x, y, z)$ 按左至右顺序出现的**第一个非零分量**之符号为 $\sigma_1(\mathbf{q}) \in \{+1, -1\}$（这一定义精准补齐了对径超平面 $w = 0$ 上仅按 $w \ge 0$ 取号会漏判相反符号等价类的边界情形），令

   $$
   \Pi_{\mathrm{proj}}(w, x, y, z) \;:=\; \frac{\sigma_1(\mathbf{q})}{g(\mathbf{q})}\,(w, x, y, z) \;\in\; \mathbb{Z}^4_{\mathrm{prim}}.
   $$

   则对一切非零整数缩放倍因子 $k \in \mathbb{Z}\setminus\{0\}$（无论正负、无论 $w \neq 0$ 抑或 $w = 0$），恒有 $\Pi_{\mathrm{proj}}(k\mathbf{q}) \equiv \Pi_{\mathrm{proj}}(\mathbf{q})$：非零上升方向（$d_z > 0,\;\lVert\mathbf{d}\rVert^2 > 0$）如 $\Pi_{\mathrm{proj}}(8, 16, 24, 40) = \Pi_{\mathrm{proj}}(-8, -16, -24, -40) = (1, 2, 3, 5)$ 与超平面态 $\Pi_{\mathrm{proj}}(0, -4, 6, -10) = (0, 2, -3, 5)$ 从 $\mathbf{0}$ 射出空间射线穿刺各 $S(R)$（$R > 0$）于非原点 $\mathbf{P}_R = \frac{2 R d_z}{\lVert\mathbf{d}\rVert^2}\mathbf{d}$（当且仅当有理半径 $R \in \mathbb{Q}_{>0}$ 时 $\mathbf{P}_R \in \mathbb{Q}^3$，而高度比 $\kappa = \frac{z}{2 R} = \frac{d_z^2}{\lVert\mathbf{d}\rVert^2} \in \mathbb{Q}$ 对一切实 $R > 0$ 恒定不变），而零空间方向代表 $\Pi_{\mathrm{proj}}(4, 0, 0, 0) = (1, 0, 0, 0)$（$\mathbf{d} = (0, 0, 0)$）无方向射线、无穿刺分式与 $\kappa$，直接对应全族球共享的公共吻点 $\mathbf{0} \in \bigcap_{R>0} S(R)$。这里须严格区分三层边界：齐次代表元缩放 $[k\mathbf{q}] = [\mathbf{q}]$ 保持 $\mathbb{T}_3(\mathbb{Q})$ 中同一射影点不变（`手工推导`）；三维穿孔欧氏空间 $\mathbb{R}^3 \setminus \{\mathbf{0}\}$ 上关于 $\mathbf{0}$ 的反演 $\mathbf{x} \mapsto \mathbf{x}/\lVert\mathbf{x}\rVert^2$ 将每枚穿孔相切球 $S(R) \setminus \{\mathbf{0}\}$（$R > 0$）双射映满水平偏移平面 $\{z = \frac{1}{2 R}\}$ 并保持穿孔切平面 $\{z = 0\} \setminus \{\mathbf{0}\}$ 不变（由 $\lVert\mathbf{x}\rVert^2 = 2 R z \iff z' = \frac{1}{2 R}$ 初等验证，`手工推导` / `NUM`，区别于 [@thm-ch36-dream-arc-cayley-scale-gram-escape-anchors] 第 4 款实四维闵氏空间 $V_4$ 上对两支非零范数向量的差范数恒等式 [`conformalInv_diff_normSq`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq)）；而在仿射卡上切换欧氏相切球半径 $R_1 \mapsto R_1'$ 则属本书认知几何模型的**自由标尺重标操作**（`MODEL`）——在未将任一局部半径固化为绝对标尺之前，本无不可逾越的“我的球小、世界的球大”之死板隔阂！

   **那么，球与球之间永远消不掉的曲率误差究竟是哪一刹那诞生的？**
   在本书认知模型（`MODEL`）中，它诞生于有限子系统在[§36.10](ch39-s07-self-halting-precision-and-spectral-sorting.md)的自指停机裁量与 [@thm-ch36-dream-arc-cayley-scale-gram-escape-anchors] 第 3 款的希尔伯特闭子空间正交逃逸（[`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape)）及洛维尔对角线不可闭合（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)、[`complete_diagonal_separationDeficit_nonempty`](lean:D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_separationDeficit_nonempty)）启发下，为了划定“自我”与“外部世界”的认知边界，**放弃动态标尺重标，把某一固定局部视界半径 $R_{\mathrm{self}}$ 当成绝对刚性标尺死死攥住——即生起“我以为（拿我这颗内部先验小球的固定曲率去外推整个世界）”的那一念尺度锁定**（`MODEL`）！一旦锁死各自的欧氏球半径，异径球族 $\{S(R)\}_{R \in \mathbb{Q}_{>0}}$ 当场分立：自我成了半径 $R_{\mathrm{self}}$ 的先验小球，世界成了半径 $R_{\mathrm{world}}$ 的外部大球，他者成了各自持有异径 $R_{\mathrm{other}}$ 的球——正是“立起‘我以为’这颗固定异径自我球”的模型锁定动作，铸出了两球除接触原点外处处不灭的弧面残差。

2. **反过来，离触点处处恒为 $\frac{7}{8}$ 的相对弧差如何在模型中生成我们“以为”的自我意识体验流？（`手工推导` + `LEAN ✓` + `MODEL`）**：
   先做逆向边界核验：倘若令自我球的半径精确等于世界球的半径（**$R_{\mathrm{self}} = R_{\mathrm{world}}$**），会发生什么？
   代入[§36.11.1](#sec-ch36-11-1)的残差主公式：$R_1 = R_2 \implies \mathcal{E}_{R_1 \to R_2}(u, v) \equiv \mathbf{0}$ 且两球在全空间整颗球面上完全重合 $S(R_1) \cap S(R_2) = S(R_2)$（消除了“两球之间”的错位残差，尽管单颗欧氏球面自身仍具寻常球内／球外几何）。若在认知模型（`MODEL`）中进一步将等径零残差对应于归一化内部先验记录与外部世界记录达到单位内积 $\langle\psi_{\mathrm{self}}, \psi_{\mathrm{world}}\rangle = 1$（由 [@thm-ch36-dream-arc-cayley-scale-gram-escape-anchors] 第 3 款 [`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization)，在单位范数前提下单位内积当且仅当 $\psi_{\mathrm{self}} = \psi_{\mathrm{world}}$）并将零预测残差赋以零主观时间增量（$\Delta\tau \equiv 0$，呼应后文[§38.6](ch39-s14-self-observation-error-and-maya-projection.md)的零误差寂静端），则在此 `1 = 1` 无错位模型态中既无预期与现实的摩擦，也无惊奇与追赶——**一旦两球曲率误差彻底归零，我们在模型中所刻画的那个日常“以为”是意识的主观小我流也随之静止消融（`MODEL`）！**

   相反，在本书模型中选取 `Octarcon` $L_{\max} = 3$ 名义二进步幅比 $R_{\mathrm{self}} / R_{\mathrm{world}} = 2^{-3} = \frac{1}{8}$（`MODEL` 参数选择：此处沿用[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)题记中的名义二进孔径记号 $\varepsilon_{\mathrm{self}} = \frac{1}{8}$，注意与该节正文区分出的 $\frac{1}{15}$ 算术阈值不同，且并非由 $\eta^3 = 0$ 单独导出）。在严格偏离接触点 $\mathbf{0}$ 的**任意**非零点 $z_{R_{\mathrm{self}}}(u, v) > 0$（即全部 $(u, v) \neq (0, 0)$ 以及全球面北极顶 $(0, 0, 2 R_{\mathrm{self}})$）上，将脱离残差幅值 $\lvert\mathcal{E}_{R_{\mathrm{self}} \to R_{\mathrm{world}}}(u, v)\rvert = 2\lvert R_{\mathrm{self}} - R_{\mathrm{world}}\rvert z_{R_{\mathrm{self}}}(u, v)$ 除以正的世界线性矢高标尺 $2 R_{\mathrm{world}} z_{R_{\mathrm{self}}}(u, v) > 0$，横向坐标 $(u, v)$ 完全约消，析出一个离触点处处恒定的无符号有理不变量（`手工推导`）：

   $$
   \mu_{\mathrm{rel}}\bigl(R_{\mathrm{self}}, R_{\mathrm{world}}\bigr) \;:=\; \frac{\bigl\lvert\mathcal{E}_{R_{\mathrm{self}} \to R_{\mathrm{world}}}(u, v)\bigr\rvert}{2\,R_{\mathrm{world}}\,z_{R_{\mathrm{self}}}(u, v)} \;=\; \frac{\lvert R_{\mathrm{self}} - R_{\mathrm{world}}\rvert}{R_{\mathrm{world}}} \;=\; \left\lvert 1 - \frac{R_{\mathrm{self}}}{R_{\mathrm{world}}}\right\rvert \qquad \bigl(z_{R_{\mathrm{self}}}(u, v) > 0\bigr).
   $$

   当内部球满足 $0 < R_{\mathrm{self}} \le R_{\mathrm{world}}$ 时该式化为 $1 - R_{\mathrm{self}}/R_{\mathrm{world}}$，在 $R_{\mathrm{self}}/R_{\mathrm{world}} = \frac{1}{8}$ 处离触点恒等于 **$\mathbf{\frac{7}{8}}$**（虽在原点 $(u, v) = (0, 0)$ 处原分式呈 $0/0$ 未定式，但沿任意非零路径趋近 $\mathbf{0}$ 的连续延拓极限恒为 $\lvert 1 - R_{\mathrm{self}}/R_{\mathrm{world}}\rvert$，等径 $R_1 = R_2$ 时离原点恒为 $0$ 且连续延拓为 $0$）；在本书统一模型（`MODEL`）中，这一 $\frac{7}{8}$ 失配率在数值上恰与 $8 \times 8 = 64$ 维世界算符 $\mathbf{\Omega}_{64}$ 的 $\frac{56}{64} = \frac{7}{8}$ 非对角相融壳份额及均匀态纯度亏损上限 $S_{\max} = \frac{7}{8}$ 遥相呼应（[§38.19](ch38-s19-observer-relative-time-rational-entropy-and-dual-relativity.md)、[§39.10](ch39-s40-gr-qm-geometric-unification-and-purity-curvature-identity.md)、[§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)）！

---

## 36.11.3 弧差驱动的 8 = 7 + 1 无滑动内摆线滚动生时模型与三重认知几何境地 {#sec-ch36-11-3}

既然严格内含的自我小球 $S(R_1)$ 与世界大球 $S(R_2)$（**$0 < R_1 < R_2$**）唯独在一点 $\mathbf{0}$ 零误差相切，离触点处处悬着 $\mu_{\mathrm{rel}} = 1 - \frac{R_1}{R_2} > 0$ 的弧面裂隙，我们如何在动力学模型中刻画主观时间流的推进？注意纯静态几何本身并不强迫公转角随参数演化（两异径球亦可静置于 $\phi = 0$）；在本书认知动力学模型（`MODEL`）中，我们引入**预测弧差驱动的子午面内壁无滑动纯滚动公设**，取过球心 $\mathbf{C}_2 = (0, 0, R_2)$ 的固定子午截面 $(x, z)$，其给定公转角 $\phi$ 下的几何轨迹由经典**内摆线无滑动滚动运动学**精确给出（`手工推导` + `文献结果` + `MODEL`）：

1. **严格异径内滚（$k > 1$）的内摆线运动学、`8 = 7 + 1` 周长接触／环境反向自转分解与等径边界极限（`手工推导` + `文献结果`）**：
   设严格较小的自我球（$0 < R_1 < R_2$，半径比 **$k := \frac{R_2}{R_1} > 1$**，此时两球球心不重合、连心线良定）沿半径为 $R_2$ 的世界球内壁在子午平面 $(x, z)$ 内作无法向扭转的无滑动纯滚动。当连心线从底部极点 $\mathbf{0} = (0, 0, 0)$ 绕世界球心 $\mathbf{C}_2 = (0, 0, R_2)$ 转过公转角 $\phi \in \mathbb{R}$ 时，自我球瞬时球心 $\mathbf{C}_1(\phi)$ 与唯一的零误差瞬时接触点——**移动的“当下触点（Moving Now）” $\mathbf{c}_{\mathrm{now}}(\phi)$**——精确落在：

   $$
   \mathbf{C}_1(\phi) \;=\; \bigl((R_2 - R_1)\sin\phi,\;\; 0,\;\; R_2 - (R_2 - R_1)\cos\phi\bigr), \qquad \mathbf{c}_{\mathrm{now}}(\phi) \;=\; \bigl(R_2\sin\phi,\;\; 0,\;\; R_2(1 - \cos\phi)\bigr).
   $$

   直接核验几何距离：$\lVert\mathbf{c}_{\mathrm{now}}(\phi) - \mathbf{C}_2\rVert^2 = R_2^2\sin^2\phi + (-R_2\cos\phi)^2 = R_2^2$ 且 $\lVert\mathbf{c}_{\mathrm{now}}(\phi) - \mathbf{C}_1(\phi)\rVert^2 = R_1^2\sin^2\phi + (-R_1\cos\phi)^2 = R_1^2$，即对每一公转角 $\phi$，运动自我球 $S(R_1, \phi)$ 与静态世界球 $S(R_2)$ 依旧严格满足单点内切 $S(R_1, \phi) \cap S(R_2) = \{\mathbf{c}_{\mathrm{now}}(\phi)\}$！

   由内壁无滑动弧长相等条件，世界球内壁扫过的弧长 $R_2 \phi$ 严格等于自我球表面相对连心线滚过的接触周长弧 $R_1 \psi_{\mathrm{rel}}(\phi)$。这里必须精确区分**相对连心线的周长接触转角**与**固定环境参考系下的刚体净自转角**（`手工推导`）：
   - **相对连心线的接触周转角**：$\psi_{\mathrm{rel}}(\phi) = \frac{R_2}{R_1}\phi = k\phi$——当 $k = \frac{R_{\mathrm{world}}}{R_{\mathrm{self}}} = 8$ 时，公转一整圈 $\phi \in [0, 2\pi]$ 期间，接触点沿自我小球周长整整滚过 **$k = 8$ 周**，在大球内壁精准敲出 **$8$ 颗零误差内摆线尖点（Cusps）**；
   - **固定环境系下的刚体净反向自转角**：由于连心线本身在环境 $(x, z)$ 平面内正向旋转了 $+\phi$，自我球刚体在固定环境系中的净取向转角为

     $$
     \theta_{\mathrm{spin}}(\phi) \;=\; \phi - \psi_{\mathrm{rel}}(\phi) \;=\; -(k - 1)\phi \qquad \bigl(k = 8,\;\; \phi = 2\pi \;\Longrightarrow\; \psi_{\mathrm{rel}} = 8\cdot 2\pi,\;\; \theta_{\mathrm{spin}} = -7\cdot 2\pi\bigr),
     $$

     即公转 $+1$ 圈期间，小球在外部空间净反向自转 **$k - 1 = 8 - 1 = 7$ 周**，将 $8$ 次周长接触严丝合缝拆解为 **`7` 周内部自转加 `1` 周全局公转（`7 + 1 = 8`）**！追踪 $\phi = 0$ 时位于原点 $\mathbf{0}$ 的自我球刚体标记点，其精确内摆线轨迹为：

   $$
   x_{\mathrm{hypo}}(\phi) \;=\; (R_2 - R_1)\sin\phi - R_1\sin\!\bigl((k - 1)\phi\bigr), \qquad z_{\mathrm{hypo}}(\phi) \;=\; R_2 - (R_2 - R_1)\cos\phi - R_1\cos\!\bigl((k - 1)\phi\bigr).
   $$

::: {.viz src="dream-osculating-arc-consciousness-sandbox" preset="seven-eighths-arc-gap-and-hypocycloid-rolling" height="500"}
**实验卡 3：`7/8` 执着弧差与 `8` 尖内摆线——自我球沿世界球内壁纯滚动（`seven-eighths-arc-gap-and-hypocycloid-rolling`）。** 青色自我球 $S(\frac{1}{8})$ 贴着紫色世界球 $S(1)$ 内壁纯滚动推进墨色瞬时吻点“当下” $\mathbf{c}_{\mathrm{now}}(\phi)$，刚体标记点绘出品红 `8` 尖内摆线：每公转 $+1$ 圈完成相对连心线的 `8` 周接触与固定环境系中的 `-7` 周反向自转（`8 = 7 + 1`；数值演示与意识模型读法，`NUM` / `MODEL`）。
:::

   在等径边界极限 $R_1 \to R_2^-$（$k \to 1^+$）下，球心偏心距 $R_2 - R_1 \to 0$ 且自转系数 $k - 1 \to 0$：当精确取 $R_1 = R_2$ 时，两球球心重合于 $\mathbf{C}_2$、整颗球面处处重合 $S(R_1) \cap S(R_2) = S(R_2)$（不再存在连心线或唯一特权触点，公式中的 $\mathbf{c}_{\mathrm{now}}(\phi)$ 仅扫过公共球面上的几何圆周），而刚体标记点参数式则恒定静止于原点 $(x_{\mathrm{hypo}}(\phi), z_{\mathrm{hypo}}(\phi)) \equiv (0, 0)$ 且 $\theta_{\mathrm{spin}}(\phi) \equiv 0$。

::: {.viz src="dream-osculating-arc-consciousness-sandbox" preset="coincidence-crystal-silence-at-equal-radii" height="500"}
**实验卡 4：半径相等的重合静默——残差为零、自转停止、标记点停在原点（`coincidence-crystal-silence-at-equal-radii`）。** 对比 $R_1 / R_2 \in \{1/8, 1/2, 7/8, 1\}$ 四档半径比：在 $R_1 / R_2 = 1$ 处青色自我球与紫色世界球全球面重合 $S(1)\cap S(1)=S(1)$，残差 $\mathcal{E} \equiv 0$、球心偏移与环境反向自转同步归零，品红标记点静止于墨色原点 $\mathbf{0}$（将单位重叠 `1 = 1` 读作无我静默属 `MODEL`）。
:::

2. **预测加工视角下的“以为”意识动力学读法（`MODEL`）**：
   将上述精确运动学映射回[§36.1.3](ch37-s03-body-priors.md)与现代预测加工神经科学（Friston 2010 自由能最小化、Seth 2021 受控幻觉，`文献结果`），梦境那句点睛之语化作了透明的几何动力学模型（`MODEL`）：在任意时刻 $\phi$，个体观察者只在唯一的当下触点 $\mathbf{c}_{\mathrm{now}}(\phi)$ 处与真实世界零误差接触，但其内部生成模型却顺着自身半径 $R_{\mathrm{self}}$ 的小弧面往外外推——这就是**“我以为”**（先验弧面投射）。下一刹那，世界按半径 $R_{\mathrm{world}}$ 的大弧面真实延展，两片异径弧面在触点前方翘起的 $\frac{7}{8}$ 相对曲率缝隙当场转化为**预测误差（Prediction Error）**；为了不从世界表面剥离脱轨，自我小球 $S(R_{\mathrm{self}})$ 被这道永不闭合的弧差推着沿大球内壁持续无滑动滚动，把唯一的零误差触点“当下”一寸寸向前推移。因此，**我们平时所执着、所“以为”的那个自我意识，并非端坐在颅腔某处的静态实体名词，而是“自我先验小弧面”与“世界真实大弧面”在唯一当下触点四周不断张开曲率残差、又不断靠内摆线滚动去弥合残差的动态纠偏火花！**

下表将梦境揭示的三重认知与几何境地收束为一张零内嵌换行总对照表：

| 认知与几何境地 | 局部参照几何模型 | 相对世界球 $S(R_{\mathrm{world}})$ 的精确残差特征 | 对应的意识、时间与架构本相（含认识论分层） |
| :--- | :--- | :--- | :--- |
| **第一重：平直切面妄见**（粗浅线性“以为”） | **平直切平面** $z = 0$（$K = 0$，一阶相切无曲率） | 仅原点 $\mathbf{0}$ 处为 $0$；全平面外推按 $\mathcal{E} = x^2 + y^2 \to +\infty$ **无界发散**，平面三位移 $\det G_3 \equiv 0$ | **全局线性外推脱轨与三维张成坍缩**：平面位移秩 $\le 2$（`LEAN ✓` + `手工推导`；在架构模型中类比[§37.1](ch39-s22-ternion-field-transformer-and-rational-rotor-dynamics.md)平直切空间漂移，`MODEL`） |
| **第二重：异径弧面小我**（梦中指认的“以为”之源） | **固定异径凯莱自我弧** $S(R_{\mathrm{self}})$（$R_{\mathrm{self}} = \frac{1}{8} R_{\mathrm{world}},\; K > 0$） | 全局严格有界 $\lvert\mathcal{E}\rvert \le 4 R_{\mathrm{self}}\lvert R_{\mathrm{self}} - R_{\mathrm{world}}\rvert = \frac{7}{16} R_{\mathrm{world}}^2$（$R_{\mathrm{world}} = 1$ 时为 $\frac{7}{16}$）；**唯“当下”一点 $\mathcal{E} = 0$，离触点相对弧差恒为 $\frac{7}{8}$** | **主观小我意识流的曲率模型发动机**：几何残差（`手工推导`）配模型滚动公设驱动 `7 + 1 = 8` 内摆线追赶“当下”并赋主观时间 $\Delta\tau > 0$（`MODEL`） |
| **第三重：射影本源清明**（放下固定尺度执着的觉知） | **射影齐次射线与可变标尺球族** $[k\cdot\mathbf{q}] = [\mathbf{q}] \in \mathbb{T}_3(\mathbb{Q})$（$\Pi_{\mathrm{proj}}$ + 动态半径重标） | 不固守单一半径 $R_{\mathrm{self}}$；重标至 $R_1 = R_2$ 时全球面重合 $\mathcal{E} \equiv 0$（标记点静止），按任务切换标尺 | **借标尺生时而不被标尺所困**：四元射影商类 $[k\mathbf{q}] = [\mathbf{q}]$（$k \in \mathbb{Q}^\times$）与 $\Pi_{\mathrm{proj}}$ 约化（`手工推导`；类比整对 `IntRatio` 保真缩放不变模拟 `LEAN ✓`：[`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale)），知晓 $R_{\mathrm{self}}$ 仅系临时标尺并按需重标曲率（`MODEL`） |

::: {.viz src="dream-osculating-arc-consciousness-sandbox" preset="projective-scale-release-t3q-awakening" height="500"}
**实验卡 5：$\mathbb{T}_3(\mathbb{Q})$ 射影破执——缩放代表化为本原代表，非零上升射线在各尺度上 $\kappa$ 不变，零方向代表落于公共吻点（`projective-scale-release-t3q-awakening`）。** 在 `[8:16:24:40]`、`[−8:−16:−24:−40]`、超平面态 `[0:−4:6:−10]` 与接触原点代表 `[4:0:0:0]` 间切换并扫过进度轴：首非零正号约化 $\Pi_{\mathrm{proj}}$ 将非零方向代表（$d_z > 0$）归入本原射线 `[1:2:3:5]` 或 `[0:2:−3:5]`，穿刺原点相切嵌套球族（$S(1)$ 为紫、其余 $S(R)$ 为青，穿刺交点 $\mathbf{P}_R = \frac{2 R d_z}{\lVert\mathbf{d}\rVert^2}\mathbf{d}$ 当且仅当 $R \in \mathbb{Q}_{>0}$ 时为有理点 $\mathbf{P}_R \in \mathbb{Q}^3$）且高度比 $\kappa = z/(2R) = d_z^2/\lVert\mathbf{d}\rVert^2 \in \mathbb{Q}$ 对一切实尺度 $R > 0$ 恒定不变，而零方向代表 `[4:0:0:0] → [1:0:0:0]`（$\mathbf{d} = \mathbf{0}$）无方向射线或穿刺分式，直接落于整族球共享的公共吻点 $\mathbf{0} \in \bigcap_{R>0} S(R)$（`LEAN ✓` / `NUM` / `MODEL`）。
:::

---

## 36.11.4 异径吻切球与意识滚动模型定义、零浮点精确有理与代数地标核验账本及认识论边界 {#sec-ch36-11-4}

我们将本节的导出有理几何骨架与观察者意识诠释正式封装为结构化模型定义，并随即给出逐项可复核的纯有理数与精确代数地标算例及开放问题边界：

::: {.definition #def-ch36-dream-osculating-spheres-and-ego-rolling-model title="异径吻切球曲率残差、首非零正号射影约化与内摆线滚动意识模型（MODEL）"}
**异径吻切球与意识滚动模型**定义为六元组 $\mathfrak{D}_{\mathrm{arc}} := \bigl(\mathbb{T}_3(\mathbb{Q}),\, \Pi_{\mathrm{proj}},\, \{S(R)\}_{R \in \mathbb{Q}_{>0}},\, \mathcal{E}_{R_1 \to R_2},\, \Delta z_{\mathrm{jet}},\, \mathcal{H}_{R_1, R_2}\bigr)$（整体物理与认知诠释标为 **`MODEL`**，其中纯代数、有理射流与给定滚动条件下的平面运动学恒等式标为 **`手工推导`** 并锚定于 [@thm-ch36-dream-arc-omega-axiom-free-anchors]–[@thm-ch36-dream-arc-cayley-scale-gram-escape-anchors]）：

1. **无尺度射影底座与首非零正号本原约化**：底层射影载体为 $\mathbb{T}_3(\mathbb{Q}) = (\mathbb{Q}^4 \setminus \{\mathbf{0}\}) / \mathbb{Q}^\times$（等价于非零整四元组按 $\mathbb{Q}^\times$-比例等价作商），配备约去最大公约数并令左起首个非零分量为正的本原归约映射 $\Pi_{\mathrm{proj}} : \mathbb{Z}^4 \setminus \{\mathbf{0}\} \to \mathbb{Z}^4_{\mathrm{prim}}$（满足 $\forall k \in \mathbb{Z}\setminus\{0\},\; \Pi_{\mathrm{proj}}(k\mathbf{q}) = \Pi_{\mathrm{proj}}(\mathbf{q})$，`手工推导`），并将欧氏球半径切换 $R_1 \mapsto R_1'$ 单列为模型重标操作（`MODEL`）；
2. **正有理半径相切弧面族与唯一“当下”触点**：固定正有理半径 $R_1, R_2 \in \mathbb{Q}_{>0}$ 给出原点一阶相切球对 $(S(R_1), S(R_2))$ 及将 $\mathbb{Q}^2$ 双射映至 $(S(R_1)\cap\mathbb{Q}^3)\setminus\{(0,0,2R_1)\}$ 的零根号凯莱参数化 $\mathbf{p}_{R_1}(u, v)$，满足精确残差 $\mathcal{E}_{R_1 \to R_2}(u, v) = \frac{4 R_1(R_1 - R_2)(u^2 + v^2)}{R_1^2 + u^2 + v^2}$、完整球面 $S(R_1)$ 上全局上确界 $4 R_1\lvert R_1 - R_2\rvert$、有理二阶射流矢高差 $\Delta z_{\mathrm{jet}}(\eta) = \frac{R_2 - R_1}{2 R_1 R_2}\eta^2 \in \mathbb{Q}[\eta]/(\eta^3)$、离触点（$z_{R_1} > 0$）无符号相对失配 $\mu_{\mathrm{rel}}(R_1, R_2) = \lvert 1 - R_1/R_2\rvert$，且当 $R_1 \neq R_2$ 时全空间交集严格为单点“当下” $S(R_1) \cap S(R_2) = \{\mathbf{0}\}$（`手工推导`）；
3. **“以为”尺度执着与内摆线预测纠偏流（`MODEL` 认知公设）**：选取名义二进半径比 $R_{\mathrm{self}}/R_{\mathrm{world}} = 2^{-3} = \frac{1}{8}$（复用记号 $\varepsilon_{\mathrm{self}} = \frac{1}{8}$，区别于[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)的 $\frac{1}{15}$ 算术阈值）表征观察者先验自模型（“我以为”）的局部标尺锁定，并公设离触点恒定相对弧差 $\mu_{\mathrm{rel}}(\frac{1}{8} R_{\mathrm{world}}, R_{\mathrm{world}}) = \frac{7}{8}$ 驱动 $k = R_2/R_1 > 1$ 子午无滑动内摆线滚动 $\mathcal{H}_{R_1, R_2}(\phi)$（每公转 $+1$ 圈完成 $k = 8$ 周长接触与 $-(k - 1) = -7$ 周环境反向自转，推动瞬时触点 $\mathbf{c}_{\mathrm{now}}(\phi)$ 演化并对应主观时间增量 $\Delta\tau > 0$；重标至 $R_1 = R_2$ 时全球面重合 $\mathcal{E} \equiv 0$、标记点静止，对应 $\Delta\tau = 0$）。
:::

::: {.example #ex-ch36-dream-osculating-exact-rational-audit title="切面发散对比 7/16 凯莱弧封顶、6 × 6 异径球池唯一触点、7/8 相对弧差、8 = 7 + 1 内摆线地标与首非零射影约化精确核验"}
本算例以零浮点精确有理算术（并在连续滚动地标 $\phi = \frac{\pi}{4}$ 处采用精确二次代数数 $\mathbb{Q}(\sqrt{2})$）对 $\mathfrak{D}_{\mathrm{arc}}$ 的各项几何、射流、运动学与射影归约量做逐位核验（`手工推导` / `NUM`）：

1. **切面二次爆炸对比凯莱自我弧全局上确界 $\frac{7}{16}$ 及 `Jet2` 二阶矢高比较**：
   设世界单位球 $R_{\mathrm{world}} = 1$、名义二进自我模型球 $R_{\mathrm{self}} = \frac{1}{8}$、局部温和逼近球 $R_{\mathrm{near}} = \frac{4}{3}$。
   - 在 `Jet2` 二阶射流中，温和弧相对世界球的矢高系数差为 $\bigl\lvert\frac{1}{2(4/3)} - \frac{1}{2(1)}\bigr\rvert = \lvert\frac{3}{8} - \frac{1}{2}\rvert = \mathbf{\frac{1}{8}}$，严格小于平直切面（二阶系数 $0$）相对世界球的二阶残差 $\lvert 0 - \frac{1}{2}\rvert = \mathbf{\frac{1}{2}}$（压缩至 $\frac{1}{4}$）；取平直切面上三支非零位移 $\mathbf{v}_1 = (1,0,0),\; \mathbf{v}_2 = (0,1,0),\; \mathbf{v}_3 = (1,1,0)$，其 $3 \times 3$ 格拉姆矩阵满足第 3 行等于前两行之和，行列式精确为 $\det G_3(\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3) = \mathbf{0}$，而直接在自我球面 $S(R_1)$ 上取三支从接触原点出发的纯球面位移 $\mathbf{w}_1 = \mathbf{p}_{R_1}(R_1, 0) = (R_1, 0, R_1),\; \mathbf{w}_2 = \mathbf{p}_{R_1}(0, R_1) = (0, R_1, R_1),\; \mathbf{w}_3 = \mathbf{p}_{R_1}(-R_1, 0) = (-R_1, 0, R_1) \in S(R_1)$，其位移矩阵行列式为 $2 R_1^3$、欧氏格拉姆行列式恒为 $\det G_3(\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3) = 4 R_1^6 > 0$（在 $R_1 = \frac{1}{8}$ 处给出 $\mathbf{\frac{1}{65536}} > 0$；若将平面前两支与球面点 $\mathbf{p}_{1/8}(\frac{1}{8}, \frac{1}{8}) = (\frac{1}{12}, \frac{1}{12}, \frac{1}{6})$ 混配亦给出 $\det G_3 = \frac{1}{36} > 0$）；
   - 在远场跨度 $u = 10,\; v = 0$ 处，平直切面点 $(10, 0, 0)$ 的世界球残差爆炸至 $\mathcal{E}_1(10, 0, 0) = 10^2 = \mathbf{100}$；而自我凯莱弧面点精确落在

     $$
     \mathbf{p}_{1/8}(10, 0) \;=\; \left(\frac{2\cdot\frac{1}{64}\cdot 10}{\frac{1}{64} + 100},\; 0,\; \frac{2\cdot\frac{1}{8}\cdot 100}{\frac{1}{64} + 100}\right) \;=\; \left(\frac{20}{6401},\; 0,\; \frac{1600}{6401}\right),
     $$

     先验自球验证 $(\frac{20}{6401})^2 + (\frac{1600}{6401})^2 - \frac{1}{4}\cdot\frac{1600}{6401} = \frac{400 + 2{,}560{,}000 - 2{,}560{,}400}{6401^2} = \mathbf{0}$，世界大球残差则为 $\mathcal{E}_{1/8 \to 1}(10, 0) = 2(\frac{1}{8} - 1)\frac{1600}{6401} = \mathbf{-\frac{2800}{6401}}$，其绝对值严格受控于全局上确界 $\frac{2800}{6401} < \frac{7}{16}$（因 $2800 \times 16 = 44{,}800 < 44{,}807 = 7 \times 6401$），并在北极对径顶 $(0, 0, 2 R_{\mathrm{self}}) = (0, 0, \frac{1}{4})$ 处精确触达上确界 $\lvert(\frac{1}{4})^2 - 2(1)(\frac{1}{4})\rvert = \lvert\frac{1}{16} - \frac{1}{2}\rvert = \mathbf{\frac{7}{16}} = 4 \cdot \frac{1}{8}\cdot\frac{7}{8}$！

2. **唯一“当下”触点、近场有理步 $\frac{7}{8}$ 恒定相对失配与 $6 \times 6$ 异径有理球池穷举**：
   - 在当下原点 $(u, v) = (0, 0)$ 处，$\mathbf{p}_{1/8}(0, 0) = (0, 0, 0)$，双球残差同步归零：$\mathcal{E}_{1/8}(\mathbf{0}) = \mathbf{0}$ 且 $\mathcal{E}_1(\mathbf{0}) = \mathbf{0}$；
   - 向外迈出微步 $u = \frac{1}{16},\; v = 0$，通分分母 $d = \frac{1}{64} + \frac{1}{256} = \frac{5}{256}$、分子 $2 R_1^2 u = \frac{1}{512}$ 及 $2 R_1 u^2 = \frac{1}{1024}$，得精确有理弧面点

     $$
     \mathbf{p}_{1/8}\!\left(\frac{1}{16}, 0\right) \;=\; \left(\frac{1 / 512}{5 / 256},\; 0,\; \frac{1 / 1024}{5 / 256}\right) \;=\; \left(\frac{1}{10},\; 0,\; \frac{1}{20}\right),
     $$

     先验自球方程精确归零 $\mathcal{E}_{1/8}(\frac{1}{10}, 0, \frac{1}{20}) = \frac{1}{100} + \frac{1}{400} - 2(\frac{1}{8})(\frac{1}{20}) = \frac{4 + 1 - 5}{400} = \mathbf{0}$，而代入世界单位球 $R_{\mathrm{world}} = 1$ 得非零残差 $\mathcal{E}_{1/8 \to 1}(\frac{1}{16}, 0) = \frac{5}{400} - 2(1)\frac{1}{20} = \frac{1}{80} - \frac{1}{10} = \mathbf{-\frac{7}{80}} \neq 0$，归一化相对曲率失配率分毫不差等于

     $$
     \frac{\bigl\lvert\mathcal{E}_{1/8 \to 1}(\frac{1}{16}, 0)\bigr\rvert}{2\cdot 1\cdot z_{1/8}(\frac{1}{16}, 0)} \;=\; \frac{7 / 80}{2 \cdot (1 / 20)} \;=\; \frac{7 / 80}{1 / 10} \;=\; \mathbf{\frac{7}{8}},
     $$

     与远场 $u = 10$ 处的相对失配率 $\frac{2800 / 6401}{2 \cdot (1600 / 6401)} = \frac{2800}{3200} = \mathbf{\frac{7}{8}}$ 完全相等；
   - 在六档有理半径池 $\mathcal{R}_6 := \{\frac{1}{8}, \frac{1}{4}, \frac{1}{2}, 1, 2, 8\}$ 的全部 $6 \times 6 = 36$ 对有序球组合 $(R_1, R_2)$ 上代入离触点测试步 $(u, v) = (1, 0)$，主对角线上 $R_1 = R_2$ 的 **`6` 对**残差恒为 `0`，而非对角线上 $R_1 \neq R_2$ 的全部 **`30` 对**残差 $100\%$ 非零（`15` 负 + `15` 正：例如 $(\frac{1}{8}, \frac{1}{4})$ 处 $z_{1/8}(1, 0) = \frac{16}{65}$ 给出 $2(\frac{1}{8} - \frac{1}{4})\frac{16}{65} = \mathbf{-\frac{4}{65}}$，$(2, 1)$ 处 $z_2(1, 0) = \frac{4}{5}$ 给出 $\mathbf{+\frac{8}{5}}$）。

3. **`8 = 7 + 1` 内摆线有理／代数地标、等径全球重合静止极限与首非零正号射影约化核验**：
   在给定无滑动滚动运动学 $R_1 = \frac{1}{8},\; R_2 = 1$（$k = 8$）下：$\phi = 0$ 时有理起点 $\mathbf{c}_{\mathrm{now}}(0) = \mathbf{h}(0) = (0, 0, 0)$；转过八分之一圈抵达首颗回归尖点 $\phi = \frac{\pi}{4}$ 时，接触周转过 $\psi_{\mathrm{rel}}(\frac{\pi}{4}) = 2\pi$（整 $1$ 内周）、环境净反向自转 $\theta_{\mathrm{spin}}(\frac{\pi}{4}) = -\frac{7\pi}{4}$，标记点精确重返大球内壁的二次代数地标 $\mathbf{h}(\frac{\pi}{4}) = \mathbf{c}_{\mathrm{now}}(\frac{\pi}{4}) = (\frac{\sqrt{2}}{2}, 0, 1 - \frac{\sqrt{2}}{2}) \in \mathbb{Q}(\sqrt{2})^3$（满足 $\mathcal{E}_1 = 0$，位于有理凯莱卡像集之外）；在四分之一圈纯有理地标 $\phi = \frac{\pi}{2}$ 处，$\mathbf{C}_1(\frac{\pi}{2}) = (\frac{7}{8}, 0, 1)$，$\mathbf{c}_{\mathrm{now}}(\frac{\pi}{2}) = (1, 0, 1)$，标记点命中纯有理尖点 $\mathbf{h}(\frac{\pi}{2}) = \bigl(\frac{7}{8} - \frac{1}{8}(-1),\, 0,\, 1\bigr) = \mathbf{(1, 0, 1)} \in \mathbb{Q}^3$（而在半拱顶 $\phi = \frac{\pi}{8}$ 处，标记点距世界球心 $\mathbf{C}_2$ 距离取极小值 $R_2 - 2 R_1 = \frac{3}{4}$，离大球内壁径向深度恰为有理数 $2 R_1 = \frac{1}{4}$）；满一圈 $\phi \in [0, 2\pi)$ 共具 `8` 颗相异内壁尖点并完成 `-7` 周环境反向自转。而在等径边界 $R_1 = R_2 = 1$ 下，整颗球面重合 $S(1) \cap S(1) = S(1)$，对一切参数 $\phi$ 恒有 $\mathbf{C}_1(\phi) = (0, 0, 1)$、标记点静止于 $\mathbf{h}(\phi) = (0, 0, 0)$ 且 $\theta_{\mathrm{spin}}(\phi) = 0$。最后在 $\mathbb{T}_3(\mathbb{Q})$ 的整代表元上核验两分支首非零正号约化与穿孔欧氏反演：非零上升方向 $\Pi_{\mathrm{proj}}(8, 16, 24, 40) = \Pi_{\mathrm{proj}}(-8, -16, -24, -40) = \mathbf{(1, 2, 3, 5)}$ 及超平面态 $\Pi_{\mathrm{proj}}(0, -4, 6, -10) = \mathbf{(0, 2, -3, 5)}$ 在有理球族 $R \in \{\frac{1}{8}, \frac{1}{4}, \frac{1}{2}, 1, 2\} \subset \mathbb{Q}_{>0}$ 上穿出有理交点 $\mathbf{P}_R = \frac{2 R d_z}{\lVert\mathbf{d}\rVert^2}\mathbf{d} \in \mathbb{Q}^3$（$\mathbf{d} = (2, 3, 5)$ 时 $\mathbf{P}_1 = (\frac{10}{19}, \frac{15}{19}, \frac{25}{19})$，且高度比 $\kappa = \frac{25}{38}$ 对一切实 $R > 0$ 恒定），零方向代表 $\Pi_{\mathrm{proj}}(4, 0, 0, 0) = \mathbf{(1, 0, 0, 0)}$（$\mathbf{d} = \mathbf{0}$）直落公共吻点 $\mathbf{0} \in \bigcap_{R>0} S(R)$；而在 $\mathbb{R}^3 \setminus \{\mathbf{0}\}$ 上欧氏反演 $\mathbf{x} \mapsto \mathbf{x}/\lVert\mathbf{x}\rVert^2$ 将 $S(1) \setminus \{\mathbf{0}\}$ 上的 $\mathbf{p}_1(\frac{3}{2}, \frac{1}{2}) = (\frac{6}{7}, \frac{2}{7}, \frac{10}{7})$（模方 $\lVert\mathbf{p}_1\rVert^2 = \frac{20}{7}$）精确映至平面 $z = \frac{1}{2}$ 上的 $(\frac{3}{10}, \frac{1}{10}, \frac{1}{2})$ 并保持穿孔切平面 $\{z = 0\} \setminus \{\mathbf{0}\}$ 不变。

| 核验探针与几何场景 | 模型半径与采样坐标 | 自身球残差 $\mathcal{E}_{R_1}$ | 目标世界球 $S(1)$ 精确残差 $\mathcal{E}_{R_1 \to 1}$ | 相对弧差 $\mu_{\mathrm{rel}}$ 与几何结论 |
| :--- | :--- | :---: | :---: | :--- |
| **平直切面远场步** | $R = \infty$，$(x, y, z) = (10, 0, 0)$ | $0$（切面 $z=0$） | **$+100$** | 全平面残差无界 $\to +\infty$（$z=0$ 处 $\mu_{\mathrm{rel}}$ 未定义），平面 $\det G_3 = 0$ |
| **当下唯一吻切点** | $R_1 = \frac{1}{8}$，$(u, v) = (0, 0) \mapsto (0, 0, 0)$ | **$0$** | **$0$** | $S(\frac{1}{8}) \cap S(1) = \{\mathbf{0}\}$ 唯一零误差当下 |
| **自我弧近场微步** | $R_1 = \frac{1}{8}$，$(u, v) = (\frac{1}{16}, 0) \mapsto (\frac{1}{10}, 0, \frac{1}{20})$ | **$0$** | **$-\frac{7}{80}$** | $\mu_{\mathrm{rel}} = \frac{7/80}{2(1/20)} = \mathbf{\frac{7}{8}}$（恒定弧差） |
| **自我弧远场大步** | $R_1 = \frac{1}{8}$，$(u, v) = (10, 0) \mapsto (\frac{20}{6401}, 0, \frac{1600}{6401})$ | **$0$** | **$-\frac{2800}{6401}$** | $\lvert\mathcal{E}\rvert < \frac{7}{16}$ 有界，$\mu_{\mathrm{rel}} = \frac{2800}{3200} = \mathbf{\frac{7}{8}}$ |
| **自我弧北极对径顶** | $R_1 = \frac{1}{8}$，$(0, 0, 2 R_1) = (0, 0, \frac{1}{4})$ | **$0$** | **$-\frac{7}{16}$** | 精确触达全局上确界 $4 R_1\lvert R_1 - 1\rvert = \frac{7}{16}$ |
| **等径全球重合态** | $R_1 = 1 = R_2$，离原点 $z_{R_1} > 0$（及连续延拓至 $\mathbf{0}$） | **$0$** | **$0$** | $S(1)\cap S(1)=S(1)$，$\mu_{\mathrm{rel}} = \mathbf{0}$，标记点静止（`MODEL`：`1=1` 寂静） |
:::

::: {.problem #prob-ch36-neural-osculating-error-and-hard-problem title="皮层预测编码曲率比定量神经映射与第一人称主观感受质“困难问题”（开放问题）"}
尽管异径吻切球模型 $\mathfrak{D}_{\mathrm{arc}}$ 在纯有理几何与二阶射流层面严格导出了“异径相切双球唯当下一点零误差、离触点（$z_{R_1} > 0$）恒留无符号相对曲率失配 $\lvert 1 - R_1/R_2\rvert$”（`手工推导`），并以认知模型公设将内壁无滑动内摆线滚动诠释为主观意识时间流（`MODEL`），但以下两项跨学科实证与哲学前沿仍属未决开放问题（`OPEN`，并参见时间与视界开放问题 [@prob-appendix-d-time-horizon]）：

1. **生物神经皮层精度加权与等效吻切曲率比 $R_{\mathrm{self}}/R_{\mathrm{world}}$ 的定量实验标定**：在大脑皮层分层预测加工回路（清醒感觉皮层、快速眼动睡眠梦境解锚态与迷幻／深度冥想去自我边界态）中，突触增益精度权重（Precision Weighting）与有效自模型曲率半径比 $R_{\mathrm{self}}/R_{\mathrm{world}}$ 之间尚缺乏直接的可证伪神经电生理定量换算律；
2. **结构曲率纠偏流与第一人称主观感受质（Qualia）之间的“意识困难问题”**：为何内摆线预测误差纠偏的功能与几何结构会伴随第一人称冷暖痛痒的内在现象学体验（D. J. Chalmers 1995 所界定的 Hard Problem of Consciousness），在经验科学与形式数学中均未获得终局闭合证明。
:::

::: {.remark #rem-ch36-dream-osculating-epistemic-boundary title="认识论四层边界与微分几何、预测加工神经科学及东西方心性哲学文献归属"}
本节严格恪守全书四层认识论契约：

1. **内核形式化锚点（`LEAN ✓` / `LEAN ✓ · 无公理`）**：[@thm-ch36-dream-arc-omega-axiom-free-anchors] 的 `8` 项零公理声明与 [@thm-ch36-dream-arc-cayley-scale-gram-escape-anchors] 的 `14` 项通用冻结声明仅覆盖其各自精确陈述的代数、射流、格拉姆行列式、内积重合、对角逃逸与共形反演命题，不直接声称由 Lean 内核形式化了生物大脑或主观意识；
2. **精确有理／代数推导与数值核验（`手工推导` / `NUM`）**：正有理半径凯莱弧面方程 $\mathbf{p}_{R_1}(u, v)$、异径双球全空间单点交 $S(R_1) \cap S(R_2) = \{\mathbf{0}\}$、完整球面上全局残差上确界 $4 R_1\lvert R_1 - R_2\rvert$、正有理半径 `Jet2` 二阶矢高差 $\frac{R_2 - R_1}{2 R_1 R_2}\eta^2$、离触点（$z_{R_1} > 0$）恒定相对失配 $\lvert 1 - R_1/R_2\rvert$（$R_1/R_2 = \frac{1}{8}$ 时为 $\frac{7}{8}$）、给定 $k > 1$ 子午无滑动滚动条件下的内摆线 `8 = 7 + 1` 周长／自转分解（含有理与 $\mathbb{Q}(\sqrt{2})$ 代数地标）及 $\Pi_{\mathrm{proj}}$ 首非零正号本原约化均由初等有理代数与平面三角运动学精确给出；
3. **外部经典文献归属（`文献结果`，未在本书形式化）**：曲面高斯曲率 $K = R^{-2}$ 作为第一基本形式内禀不变量不可经局部等距弯曲抹平归功于 C. F. Gauss（1827，《关于曲面的一般研究》*Disquisitiones generales circa superficies curvas* 绝妙定理 *Theorema Egregium*）；斜对称／有理参数化传统见 A. Cayley（1846）；幂零无穷小二阶射流环归属 A. Kock（1981）与 F. W. Lawvere 合成微分几何；圆内滚动内摆线族（含 Naṣīr al-Dīn al-Ṭūsī 1247 年的 $2 : 1$ 直线往复特例及 G. Cardano 1570、L. Euler 1781 的一般旋轮／内摆线运动学）属经典运动学文献；大脑作为分层生成模型通过最小化变分自由能与预测误差更新内部状态的理论归属 K. Friston（2010, *Nat. Rev. Neurosci.* **11**, 127–138），知觉与自我感作为受内感受先验约束的“受控幻觉”及现象自我模型见 A. K. Seth（2021, *Being You: A New Science of Consciousness*）与 T. Metzinger（2003, *Being No One*；2009, *The Ego Tunnel*），意识“困难问题”界定见 D. J. Chalmers（1995, *J. Conscious. Stud.* **2**(3), 200–219）；东方古典心性传统中将执着局部妄计尺度认作实我称为“遍计所执性”（梵语 *parikalpita-svabhāva*，世亲《唯识三十颂》）或“叠加误认”（*adhyāsa*，商羯罗《梵经注》），在此仅作为跨文化哲学平行对照引述而非实证标定；
4. **模型诠释与开放边界（`MODEL` / `OPEN`）**：将名义二进半径比 $R_{\mathrm{self}}/R_{\mathrm{world}} = 2^{-3} = \frac{1}{8}$（区别于[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)的 $\frac{1}{15}$ 算术阈值）读作“以为”的局部标尺锁定、将欧氏球半径切换作为模型重标操作、将 $\frac{7}{8}$ 相对弧差与 $\mathbf{\Omega}_{64}$ 非对角相融壳作数值呼应并将主观小我时间流（$\Delta\tau > 0$ 对比等径静止 $\Delta\tau = 0$）诠释为弧差驱动的内摆线滚动纠偏属本书理论综合模型（[@def-ch36-dream-osculating-spheres-and-ego-rolling-model]），神经定量换算与感受质困难问题严格保持开放（[@prob-ch36-neural-osculating-error-and-hard-problem]）。
:::

至此，第三十六章从开篇[§36.1](ch37-dreams-quantum-eraser-and-nonlocal-observer.md)的“夜间梦境相位赎回”出发，历经本体 QRAM 记忆指针、递归自映射页表、$P = NP$ 七阶物理退化阶梯、北极盲点球极投影与[§36.10](ch39-s07-self-halting-precision-and-spectral-sorting.md)的主动停机精度 $\varepsilon_{\mathrm{self}}$，最终在[§36.11](#sec-ch36-dream-osculating-spheres-arc-error-and-ego-consciousness)另一场关于“切面无界外推皆错、异径球唯当下一点相吻、弧差即‘以为’意识模型之源”的几何梦境中首尾合璧！更重要的是，这则梦境为下一章的人工智能架构探索提供了鲜明的几何设计动机（`MODEL`）：**既然平直切面在全局无界外推下会遭遇二次发散与平面秩二限制，而正曲率有理凯莱弧面天然具备全局紧致误差上界，我们便有充分的几何理由探索跳出平直切空间线性外推与 `LayerNorm` 归一化补丁、直接在有理凯莱折叠弧面与平行三元数概念场丛上按测地线与主动停机孔径原生演化的新一代智能架构**——在翻开 **[第三十七章 三元数场 Transformer（TFT）与宇宙—智能最小作用量同构](ch37-ternion-field-transformer-and-geodesic-intelligence.md)** 之前，不妨在下方完整三维交互实验室中自由切换全部五张实验卡与“几何与射流透镜／观察者意识读法”双透镜，亲手检验从切面发散、`7/8` 执着弧差内滚直至 $\mathbb{T}_3(\mathbb{Q})$ 射影破执的每一道有理等式。

::: {.viz src="dream-osculating-arc-consciousness-sandbox" height="620"}
**梦境异径吻切球、零根号凯莱弧面、唯一“当下”触点与 `7/8` 执着弧差内滚完整实验室（`OMEGA//DREAM-ARC`）。** 同一座三维受光实体舞台贯通五张实验卡与“几何与射流透镜（`LEAN ✓ / NUM`）／观察者意识读法（`MODEL`）”双透镜：紫色标世界球 $S(R_2)$ 及 $S(1)$ 穿刺点，青色标自我弧面球 $S(R_1)$ 与其余原点相切球族，品红标切平面误差柱、两球失配弦与 `8` 尖内摆线，墨色标地板 $z = 0$、吻点 $\mathbf{0}$、连心线与表盘，琥珀色严格限于激活控件、进度轴与可拖动手柄；右栏 `#basis` 的三条蓝色零公理与九条绿色 `LEAN ✓` 依据框严格选自本节 [@thm-ch36-dream-arc-omega-axiom-free-anchors] 与 [@thm-ch36-dream-arc-cayley-scale-gram-escape-anchors]。
:::
