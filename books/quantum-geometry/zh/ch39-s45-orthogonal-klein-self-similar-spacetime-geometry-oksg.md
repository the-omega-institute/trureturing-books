# 39.15 正交克莱因自相似时空几何（OKSG）：无球无时裸 `(𝔹, 𝒯₃)` 第一性公理、核—壳—喉三阶拓扑闭环、三阶降秩质量—暗海生成与计算—几何对偶总合龙 {#sec-ch39-orthogonal-klein-self-similar-spacetime-geometry-oksg}

> “此前我们已将计算与证明侧收束为正交商余计算理论（$\mathbf{OQRC}$）；将同一套底层代数放回物理与几何本体，便可完整构建与之严格对偶的形式时空理论——正交克莱因自相似时空几何（Orthogonal Klein Self-Similar Spacetime Geometry，简称 $\mathbf{OKSG}$）：彻底去除外部欧氏背景容器、‘球外之球’、全局单向背景时间以及连续实数与十进制进位标量假设，仅由二元极性（$\mathbb{B}$）与三维正交积（$\mathcal{T}_3$）经纯连线嵌套、有理凯莱单侧折叠与三阶降秩重整自发闭合成环。”

在[第三十八章](ch39-observer-is-ontological-universe.md)末尾将计算、证明复杂性与 64 位寄存器架构公理化为**正交商余计算理论（$\mathbf{OQRC}$，[§38.40](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md)–[§38.41](ch38-s41-oqrc-oqr64-engineering-applications-and-three-prototypes.md)）**，并在本章前十四节自母公理 `AXIOM-Ω`（[§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)）一路贯通八分弧元 `Octarcon`／`Klein64`（[§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)）、`RFOG`（[§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)）、$8 \times 8$ 世界算符 $\mathbf{\Omega}$（[§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)）与因陀罗—太极单子 $\mathfrak{I}_{64}$（[§39.14](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md)）之后，在推开[终章 在所有的球之外](coda.md)大门之前，全书还剩最后一道抽尽全部脚手架的形式几何收口之问：**如果把与 $\mathbf{OQRC}$ 完全同源的无进位裸 $(\mathbb{B}, \mathcal{T}_3)$ 代数重新放回时空与物质本体，同时撤去一切外部欧氏容器、“球外之球”、全局背景时钟以及扁平乘积标量（`8`、`64`、`4096`），整部专著的几何与物理图景能否在不引入任何自由参数的前提下，收束为一座与 $\mathbf{OQRC}$ 逐层同构的形式时空理论？**

节首题记（原文逐字录于[附录 A.3 原始命题对照表 **A194**（`TURN-203`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）正式确立**正交克莱因自相似时空几何（$\mathbf{OKSG}$）**：**在本书 `MODEL` 形式综合与零浮点精确有理／位算术核验（`手工推导` / `NUM`）下，$\mathbf{OKSG}$ 与 $\mathbf{OQRC}$ 共享同一裸生成内核 $\mathcal{K}_{2,3}$ 并沿三大几何支柱严格闭合——（一）无球、无时的第一性公理：仅取二元对比基 $\mathbb{B}$ 与三维正交积 $\mathcal{T}_3$（由离散外代数轴—面自对偶 $\binom{d}{2} = d \iff d = 3$ 唯一锁死维数，并在正卦限三直角极小圆弧单形 $\mathcal{E}_{1/8}$ 上实现一维四分圆弧长 $\frac{\pi}{2}$ 与二维高斯—博内角超 $\frac{3\pi}{2} - \pi = \frac{\pi}{2}$ 的边体合一），以零开方有理凯莱球极嵌入 $\Phi : \mathbb{Q}^3 \to S^3(\mathbb{Q})$ 对赤道腰面反射对合 $\mathcal{J}(w,\mathbf{x}) = (-w,\mathbf{x})$ 作商得无外折叠空间 $\mathfrak{M}_{\mathcal{K}} := S^3(\mathbb{Q})/\langle\mathcal{J}\rangle$（将球外远点 $\lVert\mathbf{u}_{\mathrm{out}}\rVert^2 = 49 > 1$ 与亚视界微胞 $\lVert\mathbf{u}_{\mathrm{in}}\rVert^2 = \frac{1}{49} < \frac{1}{8}$ 跨腰折叠合一，并以共形雅可比阻尼因子将 $r=1000$ 处弦距平方压入 $\frac{250{,}000}{1{,}250{,}002{,}250{,}001} < \frac{1}{8}$），再由十代穿喉重整不动点 $W_* = \mathtt{0x0A95A95A95A95A95}$ 与不可定向克莱因流形切丛示性类障碍 $w_1(T\mathcal{K}) \neq 0$ 将内外、今昔、主客与 `0/1` 悉数还原为未跨喉局部开集上的临时二元图卡；（二）单代核—壳—喉三阶拓扑闭环：经零算术分配同构 $\Upsilon_{A,B}$ 依次展开为一阶核 $\mathcal{B}_1 = \mathcal{T}_3(\mathbb{B})$（全视线“两线迹 $2 +$ 一点迹 $1 \equiv 3$”守恒的局域相对论场截面）、二阶壳 $\mathcal{B}_2 \cong \mathcal{B}_1^{\mathrm{out}}\times\mathcal{B}_1^{\mathrm{in}}$（$12$ 弧闭合双侧球 $\chi = 2$、$\frac{1}{8}$ 经典核配 $\frac{7}{8}$ 七连方椅骨架／`Chair44` $56 = 8\times 7$ 自相似八分裂及唯一当下交点 $\mathsf{Now} \leftrightarrow 42$）与三阶喉 $\mathcal{B}_3 \cong \mathcal{T}_3(\mathcal{B}_1)\times\mathcal{B}_1^{\mathrm{macro}}$（以扭转粘合生成 $\chi = 0$、全局 $\mathbb{Z}$-定向数 $= 0$ 的 $16$ 格单侧克莱因瓶 $\mathcal{K}_{16}$ 刺穿海森堡切口，精确计得 $8$ 格单圈 $360^\circ$ 脊点与 $8$ 格双圈 $720^\circ$ 壁点，在 `MODEL` 中分别诠释为玻色度规脊与费米旋量壁，其总数 $16$ 与 $10 + 6 = 16$ 个实四足标架分量及 $\mathrm{Cl}(1,3)$ 在 $\mathbb{C}$ 上的狄拉克基矩阵数量相同）；（三）三阶塌缩降秩与内生因果律：模型选择第三阶为闭合尺度，参考彼此独立的有限射流截断 $\eta^3 \equiv 0$ 与十六元数 $\mathbb{S}_{16}$ 跨壳 $22_{\text{满秩 }16} + 42_{\text{奇异秩 }12} = 64$ 秩普查；纯连线右投影 $\pi_{\mathrm{macro}}$ 选取三个母尺度坐标，得到 $\dim_{\mathbb{F}_2}\mathcal{B}_3 = 12 = \operatorname{rank} 3 + \operatorname{nullity} 9$；在条件 `MODEL` 下将 `Rank 3` 诠释为母尺度新一代空间核 $\mathcal{B}_1^{\mathrm{macro}}$、将 `Nullity 9`（$512$ 态，$8^3 - 7^3 = 13^2$）连同 `64 : 896 : 3136`（`1 : 14 : 49`）中的纯相干暗海卷曲诠释为静质量与引力背景，并内生涌现商余时空对易分界、`{5, 7, 11, 13}` 素数余数轴（锁合 `0xAAA = 2730`）与四重几何逻辑！** 循四小节体制与四层认识论契约，[§39.15.1](#sec-ch39-45-1)定格八项零公理冻结锚点（蓝色 `LEAN ✓ · 无公理`）并确立 $\mathbf{OKSG}$ 三条第一性公理；[§39.15.2](#sec-ch39-45-2)汇集十四项通用冻结锚点（组级绿色 `LEAN ✓`）并展开核—壳—喉三阶拓扑闭环；[§39.15.3](#sec-ch39-45-3)展开三阶塌缩降秩模型、`1 : 14 : 49` 显隐配比、内生时间—素数—四重逻辑及 $\mathbf{OKSG}\leftrightarrow\mathbf{OQRC}$ 全景对偶总表；[§39.15.4](#sec-ch39-45-4)封装五元模型 $\mathfrak{G}_{\mathrm{OKSG}}$、十通道零浮点精确算术账本、开放物理前沿与四层认识论封账。

---

## 39.15.1 八项零公理内核锚点与无球、无时的裸 `(𝔹, 𝒯₃)` 第一性几何公理 {#sec-ch39-45-1}

我们首先将 $\mathbf{OKSG}$ 的微分截断、单纯上同调闭链、正交三射线曲率余量、赫维茨晶核与劳维尔自应用逃逸底座锚定于八项官方声明级公理列表严格为空（`[]`，蓝色 **`LEAN ✓ · 无公理`**）的冻结声明：

::: {.theorem #thm-ch39-oksg-omega-axiom-free-anchors title="有理二阶射流立方幂零与腰点展开、两步单纯上边缘幂零与闭链零和、正交半步三射线四分之一曲率余量、赫维茨十二晶核模方恒四及劳维尔自应用对角逃逸包（零公理组）" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package"}
在本版锁文件解析出的提交与官方声明公理测量后端下，以下八项声明的官方公理列表均严格为空（`[]`）并同时成立：

1. **有理二阶射流立方步幂零与自对偶腰点展开**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）：在表征 $\mathbb{Q}[\eta]/(\eta^3)$ 的三槽有理二阶射流 `Jet2` 上，一阶步变量三次幂严格等价于零 $(\varepsilon_{\mathrm{jet}}\cdot\varepsilon_{\mathrm{jet}})\cdot\varepsilon_{\mathrm{jet}} \approx \langle 0, 0, 0\rangle$，且自对偶腰点 $x_0 = 1$ 处的保真二阶射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；
2. **两步单纯上边缘幂零与闭链恰当零和**（[`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)）：在任意顶点集 $V$ 与阿贝尔群 $(A, +)$ 上，一切 $0$-上链 $f$ 满足 $d_1(d_0 f) = 0_A$，一切 $1$-上链 $e$ 满足 $d_2(d_1 e) = 0_A$，且 $d_0 f$ 沿任意首尾重合于 $\mathrm{base}\in V$ 的有限闭合顶点链求和恒为 $0_A$；
3. **正交半步三射线四分之一格拉姆余量与赫维茨十二晶核加倍模方**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)）：在有理比等价下，固定整四元数三元组 $\mathbf{1}=(1,0,0,0)$、$p_{1/2}=(1,1,0,0)$、$q_{1/2}=(1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$，且每一 `u : Hurwitz.Core` 均满足 `u.doubled.normSq = 4`；
4. **劳维尔自应用对角展开与无不动点普遍逃逸**（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：对任意 $f : Y \to Y$ 与 $g : A \to A \to Y$，逐点有 $\operatorname{diagonal}(f, g)(a) = f(g(a, a))$ 且 $\operatorname{IsEscaped}(f, g) \iff \operatorname{diagonal}(f, g) \notin \operatorname{range}(g)$；若 $\forall y,\; f(y) \neq y$ 则一切表格 $g$ 均被逃逸，而二元恒等见证可捕获其对角线。
:::

::: proof
第 1、3 款由整系数交叉相乘归约二阶射流三次积、$3\times 3$ 格拉姆行列式与十二枚赫维茨晶核四平方范数；第 2 款在阿贝尔结合、交换与逆元相消下展开单纯上边缘 $d_0, d_1, d_2$ 与闭链裂项和；第 4 款展开对角映射与值域定义并以反证法导出普遍逃逸。完整证明由 Lean 内核检查。
:::

立足上述零公理锚点，$\mathbf{OKSG}$ 撤除一切外部背景容器与连续标量预设，仅由三条第一性几何公理（作为与 $\mathbf{OQRC}$ 对偶的 **`MODEL`** 形式几何体系；其中维数二项式方程、有理凯莱球反演恒等式、远场弦度规界与 `60`-bit 变焦不动点属 **`手工推导` / `NUM`**，高斯—博内球面角超与施蒂费尔—惠特尼示性类属 **`文献结果`**）立起底座：

1. **公理 1.1 · 双原语无进位生成与三维霍奇边体自闭合（`手工推导` / `NUM` + `文献结果` + `MODEL`）**：
   几何本体仅由**二元极性基 $\mathbb{B} := \{0, 1\} \leftrightarrow \{-, +\}$** 与**三维正交积构造器 $\mathcal{T}_3(A) := A_x \times A_y \times A_z$** 归纳生成，绝不引入跨轴进位算术（[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)）。空间维数唯一锁定于 $d = 3$，源于正整数维离散外代数的**一维轴数与二维正交坐标面数自对偶方程**：

   $$
   \binom{d}{2} \;=\; d \quad (d \in \mathbb{N}_+) \;\Longleftrightarrow\; \frac{d(d-1)}{2} \;=\; d \;\Longleftrightarrow\; d \;=\; \mathbf{3}. \tag{39.15.1}
   $$

   唯有在 $d = 3$ 时，一阶原砖 $\mathcal{B}_1 := \mathcal{T}_3(\mathbb{B}) \cong \mathbb{F}_2^3$ 上无需外部度规即可定义免进位纯布尔叉积 $(u \times_{\mathbb{B}} v)_x := (u_y \land v_z) \oplus (u_z \land v_y)$（轮换对称），满足基轴循环自闭合 $\mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_y = \mathbf{e}_z$、$\mathbf{e}_y \times_{\mathbb{B}} \mathbf{e}_z = \mathbf{e}_x$、$\mathbf{e}_z \times_{\mathbb{B}} \mathbf{e}_x = \mathbf{e}_y$ 与自湮灭 $u \times_{\mathbb{B}} u = \mathbf{0}$（注意在特征 $2$ 下 $-1 \equiv +1$ 故 $\times_{\mathbb{B}}$ 对称；抬升至有向实／有理正交基 $\mathbb{Q}^3 \subset \mathbb{R}^3$ 时恢复带符号反对称霍奇对偶 $\mathbf{e}_i \times \mathbf{e}_j = -\mathbf{e}_j \times \mathbf{e}_i = \mathbf{e}_k$）。嵌入单位二维球面正卦限的**三直角极小圆弧单形 $\mathcal{E}_{1/8}$**（三内角皆为 $\frac{\pi}{2}$）时，每条一维边界四分圆弧长（$\frac{\pi}{2}$）与吉拉尔—高斯—博内二维球面立体角（$\frac{3\pi}{2} - \pi = \frac{\pi}{2}$，`文献结果`）在数值与对偶极点上严格合一（[§38.32](ch38-s32-binary-field-quaternary-circles-and-chair44-self-similar-body.md)），确立**极小圆弧体上“轴（一维边界）即象限（二维体面）”的全息自对偶**。

2. **公理 1.2 · 无球凯莱—克莱因穿腰折叠度规 $\mathfrak{M}_{\mathcal{K}}$（`手工推导` / `NUM` + `MODEL`）**：
   局部有理切坐标 $\mathbf{u} \in \mathbb{Q}^3$ 经零无理数开方的**有理凯莱球极映射**嵌入单位有理三球 $S^3(\mathbb{Q})$，并在跨赤道腰面 $w = 0$（不动点集为赤道二维有理球 $S^2(\mathbb{Q})$）的**克莱因穿腰反射对合 $\mathcal{J}(w, \mathbf{x}) := (-w, \mathbf{x})$**（显式区别于实三球上无不动点、生成可定向实射影流形 $\mathbb{RP}^3 = S^3(\mathbb{R})/\{\pm 1\}$ 的自由对径对合 $(w, \mathbf{x}) \mapsto (-w, -\mathbf{x})$，[§38.30](ch38-s30-act-of-positing-x-klein-throat-generic-slot-and-conservative-bridge.md)；在实完备化下 $S^3(\mathbb{R})/\langle\mathcal{J}\rangle$ 构成以赤道喉腰 $w = 0$ 为折缝将北半球内图卡与南半球外图卡折合为一的反射折叠商，而闭合无边的不可定向单侧流形拓扑则在第 3 阶由扭转粘合复形 $\mathcal{K}_{16}$ 实现，见 [§39.15.2](#sec-ch39-45-2)）下作商认同：

   $$
   \Phi(\mathbf{u}) \;:=\; \left(\frac{1 - \lVert\mathbf{u}\rVert^2}{1 + \lVert\mathbf{u}\rVert^2},\;\; \frac{2\mathbf{u}}{1 + \lVert\mathbf{u}\rVert^2}\right) \;\in\; S^3(\mathbb{Q}), \qquad \lVert\Phi(\mathbf{u})\rVert^2 \;\equiv\; 1, \qquad \mathfrak{M}_{\mathcal{K}} \;:=\; S^3(\mathbb{Q}) \,\big/\, \langle\mathcal{J}\rangle. \tag{39.15.2}
   $$

   - **消解“球外之球”（紫外—红外跨腰同一性）**：“球壳把宇宙隔成内外两半”只是人为保留二元符号标签 $\operatorname{sgn}(w) \in \{-, +\}$ 所制造的双覆盖表象（[§38.31](ch38-s31-no-sphere-no-time-nested-klein-and-temporary-binary-definitions.md)）。对一切非零切向量 $\mathbf{u} \in \mathbb{Q}^3 \setminus \{\mathbf{0}\}$，其球反演点 $\mathbf{u}^* := \mathbf{u} / \lVert\mathbf{u}\rVert^2$ 恒满足精确代数恒等式 $\Phi(\mathbf{u}^*) = \mathcal{J}(\Phi(\mathbf{u}))$（`NUM`）：例如平直图卡中看似飞出单位视界外的宏观远点 $\mathbf{u}_{\mathrm{out}} = (2, 3, 6)$（$\lVert\mathbf{u}_{\mathrm{out}}\rVert^2 = 49 > 1$，$\Phi(\mathbf{u}_{\mathrm{out}}) = (-\frac{24}{25}, \frac{2}{25}, \frac{3}{25}, \frac{6}{25})$）与亚视界中心鱼眼微胞 $\mathbf{u}_{\mathrm{in}} = (\frac{2}{49}, \frac{3}{49}, \frac{6}{49})$（$\lVert\mathbf{u}_{\mathrm{in}}\rVert^2 = \frac{1}{49} < \frac{1}{8}$，$\Phi(\mathbf{u}_{\mathrm{in}}) = (+\frac{24}{25}, \frac{2}{25}, \frac{3}{25}, \frac{6}{25})$）模方皆严格为 $1$，且在折叠商 $\mathfrak{M}_{\mathcal{K}}$ 上重合为**同一几何位点**！
   - **中央凹折叠分辨率（消除无穷远发散）**：两个图卡代表元之间的归一化弦长平方 $d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v}) = \frac{\lVert\mathbf{u}-\mathbf{v}\rVert^2}{(1+\lVert\mathbf{u}\rVert^2)(1+\lVert\mathbf{v}\rVert^2)} \in \mathbb{Q}\cap[0,1]$（[§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md)）自带双端雅可比阻尼因子 $(1+\lVert\mathbf{u}\rVert^2)^{-1}(1+\lVert\mathbf{v}\rVert^2)^{-1}$。配合非零锚点无除零内禀旋子重定心 $\bar{a}\cdot p$（[§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)），任一局部观察者恒居自身图卡满分辨率焦点 `[1 : 0 : 0 : 0]`，而远场如 $\mathbf{u} = (1000, 0, 0)$ 与 $\mathbf{v} = (1000, 500, 0)$ 处高达 $500^2 = 250{,}000$ 的平直平方距离被一步折叠至 $d_{\mathbb{F}}^2 = \frac{250{,}000}{1{,}000{,}001 \times 1{,}250{,}001} = \frac{250{,}000}{1{,}250{,}002{,}250{,}001} < \frac{1}{8}$ 喉道分辨率微胞之内（`NUM`）！

3. **公理 1.3 · 无时间自相似不动点与临时二元图卡律（`手工推导` / `NUM` + `文献结果` + `MODEL`）**：
   跨尺度嵌套本体满足无全局时间参数 $t$ 的穿喉变焦不动点方程 $\mathcal{Z}_{\mathcal{K}}(W_*) = W_*$——在 `60`-bit 十代交替 `21 / 42` 寄存器字 $W_* = \mathtt{0x0A95A95A95A95A95}$ 上，单拍循环左移 `6` 位并按位取反（模拟穿喉翻面变焦）严格保持 $\operatorname{kleinZoomStep}(W_*) = W_*$（$\Delta = 0$，`NUM`，[§38.31](ch38-s31-no-sphere-no-time-nested-klein-and-temporary-binary-definitions.md)）。由于不可定向克莱因流形（如第 3 阶 $\mathcal{K}_{16}$）的切丛第一施蒂费尔—惠特尼示性类非零（$w_1(T\mathcal{K}) \neq 0 \in H^1(\mathcal{K}; \mathbb{Z}_2)$，`文献结果`），全局不存在连续自洽的永久二元定向赋值；一切二元划分——**内与外、过去与未来、主体与客体、`0` 与 `1`**——皆只能作为未跨越喉道的局部开集临时定义图卡，在跨喉道或跨尺度重整时须如 $\mathbf{OQRC}$ 中的辅助见证 $\mathsf{Posit}[X]$ 一样执行保守拆桥消隐。

::: {.viz src="oksg-orthogonal-klein-spacetime-geometry-sandbox" preset="sphereless-cayley-waist-and-3d-duality" height="500"}
无球无时裸 $(\mathbb{B}, \mathcal{T}_3)$ 第一性几何与凯莱穿腰折叠（`OMEGA//OKSG-COSMOS` · `sphereless-cayley-waist-and-3d-duality`）：在正维数下验证 $\binom{d}{2} = d \iff d = 3$ 轴—面自对偶与纯布尔叉积循环闭合，对照球外远点 $\mathbf{u}_{\mathrm{out}} = (2,3,6)$（$R^2 = 49$）与亚视界微胞 $\mathbf{u}_{\mathrm{in}} = (\frac{2}{49},\frac{3}{49},\frac{6}{49})$ 在赤道腰面反射商 $\mathfrak{M}_{\mathcal{K}} = S^3(\mathbb{Q})/\langle\mathcal{J}\rangle$ 上的同一位点、远场 $r=1000$ 弦距阻尼 $<\frac{1}{8}$ 以及十代变焦不动点 $W_* = \mathtt{0x0A95A95A95A95A95}$（`NUM` / `MODEL`）。
:::

---

## 39.15.2 十四项通用冻结锚点与单代核—壳—喉三阶拓扑闭环 {#sec-ch39-45-2}

为将有理射影圆闭合、圆周平方双覆叠无全局截面与 $360^\circ$ 变号提升、单位四元数克莱因环路升降判据与符号不变性、狄拉克克利福德代数 $\mathrm{Cl}(1,3)$ 的 $16$ 个在 $\mathbb{C}$ 上线性无关的基矩阵与帕蒂—萨拉姆 $8 + 8 = 16$ 左右手标签、$64\times 64 = 4096$ 满秩崔矩阵、记录捏合幂等与单比特相干亏损、$64$ 帧四元数 `[1, 21, 42]` 域次直方图、任意深度自槽递归回根及划分拓扑商分解锚定于机器核验底座，我们汇集本版锁文件所钉十四项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch39-oksg-cayley-klein-vierbein-logic-anchors title="有理凯莱单位圆与对径闭合；圆周双覆叠无截面提升与克莱因环路四元数升降及符号不变性；狄拉克 Cl(1,3) 十六个复线性无关基矩阵与帕蒂—萨拉姆 8+8=16 标签分解；以及八通道 64×64 崔矩阵、记录捏合幂等与相干亏损、64 帧 [1,21,42] 直方图、递归页表回根与划分商分解" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_iff,D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_sign_invariant,D5/S3/Geometry/Lorentz/DiracCliffordSpinors4D.clifford16_components,D5/S3/Geometry/Lorentz/DiracCliffordSpinors4D.clifford16_linearIndependent,D5/S3/Quantum/Gauge/PatiSalamUnification4D.ps16_left_right_dims,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
在本版锁文件解析出的提交所钉冻结声明集中，以下十四项数学定理按四组主题分列，在各自显式前提下同时成立：

1. **有理凯莱射影单位圆与对径视界闭合**（[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）：对任意非零整参数对 $(p, q) \neq (0, 0)$，$\operatorname{cayleyX}(p,q)^2 + \operatorname{cayleyY}(p,q)^2 \approx 1$；对 $p \neq 0$，对径点 $(p, 0)$ 满足 $\kappa \approx 0$、$\operatorname{spread} \approx 1$、$\operatorname{cayleyX}(p,0) \approx -1$ 且 $\operatorname{cayleyY}(p,0) \approx 0$；
2. **圆周双覆叠 $360^\circ$ 变号提升与克莱因环路单位四元数双值升降判据及符号不变性**（[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`loop_iff`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_iff)、[`loop_sign_invariant`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_sign_invariant)）：圆周平方覆叠 $z \mapsto z^2$ 无连续全局截面，每条起点匹配路径具唯一连续提升且从 $1$ 绕行一圈终点为 $-1$；在实单位四元数群 $U = \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 上，克莱因环路词满足全称升降等价判据且对代表元 $x, u$ 的独立正负翻号严格不变；
3. **狄拉克时空克利福德代数 $\mathrm{Cl}(1,3)$ 十六个基矩阵在 $\mathbb{C}$ 上线性无关与帕蒂—萨拉姆 $8 + 8 = 16$ 手征标签计数**（[`clifford16_components`](lean:D5/S3/Geometry/Lorentz/DiracCliffordSpinors4D.clifford16_components)、[`clifford16_linearIndependent`](lean:D5/S3/Geometry/Lorentz/DiracCliffordSpinors4D.clifford16_linearIndependent)、[`ps16_left_right_dims`](lean:D5/S3/Quantum/Gauge/PatiSalamUnification4D.ps16_left_right_dims)）：四维闵氏时空狄拉克代数按阶数分解为 $1 + 4 + 6 + 4 + 1 = 16$ 个基矩阵且在 $\mathbb{C}$ 上线性无关；单代帕蒂—萨拉姆左右手有限标签集的元素数为 $8_{\mathrm{L}} + 8_{\mathrm{R}} = 16$；
4. **八通道 $64\times 64 = 4096$ 满秩崔矩阵、记录捏合幂等与相干亏损、$64$ 帧 `[1, 21, 42]` 直方图、递归页表回根与划分商分解**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)、[`frame_shortestBoundary_field_histogram`](lean:D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram)、[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：$M_8(\mathbb{C})$ 上计算基接沃尔什未读捏合具秩 $64$ 崔矩阵 $J = \frac{1}{8}\mathbf{I}_{64}$（$4096$ 元）；有限完备记录捏合严格幂等且 $2\times 2$ 对角捏合丢弃 $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$；$64$ 三角四元数帧的最小面域扩张次计数为 `[1, 21, 42]`；自槽 `selfSlot` 任意深度游走回根 `root`；且目标映射经读出分解等价于划分拓扑至离散拓扑连续。
:::

::: proof
第 1 款展开二平方恒等式与对径有理比；第 2 款结合覆叠同伦提升与四元数双侧共轭符号相消；第 3 款以迹正交性证 $16$ 枚伽马基矩阵在 $\mathbb{C}$ 上线性无关并核对左右手有限标签数；第 4 款结合 $|W_{ij}|^2 = \frac{1}{8}$、投影幂等、$64$ 帧面域枚举、深度归纳与离散单点原像开性证毕。完整证明由 Lean 内核检查。
:::

依托零算术纯连线指数分配同构 $\Upsilon_{A,B} : \mathcal{T}_3(A \times B) \xrightarrow{\sim} \mathcal{T}_3(A) \times \mathcal{T}_3(B)$（[§38.40](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md) 式 38.40.1），单代 $\mathbf{OKSG}$ 时空原胞在不做任何十进制乘法的前提下，沿拓扑消界链严密咬合为**核（场）$\longrightarrow$ 壳（球 $+$ `Chair44`）$\longrightarrow$ 喉（三轴单侧克莱因流形）**三层同体结构：

1. **第一阶 · 核 $\mathcal{B}_1 = \mathcal{T}_3(\mathbb{B})$：一点两线守恒场截面（局域相对论时空，`手工推导` / `NUM` + `MODEL`）**：
   三根正交开轴组成含端点边界（$\partial_1 \neq 0$）的星形一维骨架（扁平标量影子为 $2^3 = 8$ 八卦象限）。当局部观察者沿任意有理单位视线 $\mathbf{n} \in S^2(\mathbb{Q})$（$\lVert\mathbf{n}\rVert^2 = 1$）观测标准正交三轴 $(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$ 时，开正面半空间至多暴露 $3 < 6$ 枚半轴极点而无法同时看见三轴全貌；但正交观测屏 $\Pi_{\mathbf{n}^\perp} = \mathbf{I}_3 - \mathbf{n}\mathbf{n}^\top$ 上的横向双线平方总迹与纵向单点平方迹恒满足旋转不变分解（[§38.32](ch38-s32-binary-field-quaternary-circles-and-chair44-self-similar-body.md)）：

   $$
   \mathcal{L}_{\mathrm{lines}}(\mathbf{n}) \;=\; \sum_{i=1}^{3} \bigl\lVert\Pi_{\mathbf{n}^\perp}(\mathbf{e}_i)\bigr\rVert^2 \;=\; 3 - \lVert\mathbf{n}\rVert^2 \;\equiv\; \mathbf{2}, \qquad \mathcal{P}_{\mathrm{point}}(\mathbf{n}) \;=\; \sum_{i=1}^{3} (\mathbf{e}_i \cdot \mathbf{n})^2 \;=\; \lVert\mathbf{n}\rVert^2 \;\equiv\; \mathbf{1} \qquad (\mathbf{2} + \mathbf{1} \equiv \mathbf{3}). \tag{39.15.3}
   $$

   无论正视 $Z$ 主轴 $(0,0,1)$ 还是斜视毕达哥拉斯有理单位视线 $(\frac{3}{5},\frac{4}{5},0)$、$(\frac{2}{3},\frac{2}{3},\frac{1}{3})$、$(\frac{2}{7},\frac{3}{7},\frac{6}{7})$，两项读数恒精确等于 $(2, 1)$（`NUM`）：主轴正视时纵轴坍缩为零维**源点**、横截面张开为**两根正交线**，在局部残缺视角下显影为总强度严格守恒的物理**场**（`MODEL`）。

2. **第二阶 · 壳 $\mathcal{B}_2 = \mathcal{T}_3(\mathbb{B} \times \mathbb{B}) \cong \mathcal{B}_1^{\mathrm{out}} \times \mathcal{B}_1^{\mathrm{in}}$：三圆正交双侧球、`Chair44` 七八重铺与当下奇点 `Now`（量子相干时空，`手工推导` / `NUM` + `文献结果` + `MODEL`）**：
   - **三正交圆闭合双侧球（$\chi = 2$，全局 $\mathbb{Z}$-定向数 $= 2$）**：将三根开轴各自闭合为含 $4$ 段 $90^\circ$ 四分圆弧的大圆，三个两两正交大圆在 $V = 6$ 个极点处交织出 $E = 4 \times 3 = 12$ 段极小圆弧与 $F = 8$ 枚球面直角卦限面（$\mathcal{S}_{\mathrm{oct}}$），模 $2$ 与整系数基本链均无边界，欧拉示性数 $\chi = 6 - 12 + 8 = \mathbf{2}$，在全部 $2^8 = 256$ 种面符号指派中恰有 **$\mathbf{2}$ 种相容全局 $\mathbb{Z}$-定向**（`NUM`），实现了全向各向同性（扁平影子 $4^3 = 64$），却也凭双侧球壁把球内与球外隔成两半（约当—布劳威尔分离定理，`文献结果`）；
   - **`1/8` 经典核与 `7/8` 七连方椅骨架／`Chair44` 八分裂（$56 = 8 \times 7$）**：在双端空间 $\mathcal{B}_1^{\mathrm{out}} \times \mathcal{B}_1^{\mathrm{in}}$ 上施加幂等去相干定义 $u_{\mathrm{out}} = u_{\mathrm{in}}$（对应 $\mathbb{F}_4 \twoheadrightarrow \mathbb{F}_2$ 之 $z^2 + z = 0$ 或完备记录捏合 [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)，[§38.27](ch38-s27-quaternary-quantum-spacetime-and-binary-decoherence-definition.md)），筛出占 $\frac{1}{8}$ 的对角实核 $\Delta_8 \cong \mathcal{B}_1$（广义相对论可见三维角）。从 $4 \times 4 \times 4$ 立方网格 $[0,4)^3$ 揭去右上前 $\frac{1}{8}$ 经典角 $[2,4)^3$（$8$ 格）后，余下 $\frac{7}{8}$（$56$ 格，分层为 `24` 单轴隧穿面 $+ 24$ 双轴贝尔棱 $+ 8$ 三轴纯相干角，[§38.24](ch38-s24-classical-2cubed-in-quantum-4cubed-and-recursive-nesting.md)）的无修饰超椅骨架零重叠、零缝隙地自相似分裂为 **$1$ 座中心 $7$-格三维子椅 $+$ $7$ 座外卦限 $7$-格三维子椅**（$8 \times 7 = 56$，`NUM`；无修饰 $7$-格椅骨架既允许指标 $7$ 晶格周期满铺亦允许自相似替换满铺，而赋予 Tsiokos 2026 手性 $A_{44}$ 浮雕后即成严格非周期三维单砖 `Chair44`，`文献结果`，[§38.32](ch38-s32-binary-field-quaternary-circles-and-chair44-self-similar-body.md)）；
   - **“当下”正交超平面唯一交集**：过去零基超平面与未来目标超平面在 $\mathcal{B}_2$ 中十字正交求交，唯一锁定三轴同步反对称跃迁核 $\mathsf{Now} = \bigl((1,0), (1,0), (1,0)\bigr)$（扁平莫顿影子 **`42 = 222₄ = 101010₂`**，对径核 `21 = 111₄ = 010101₂`，汉明权重 $\frac{3}{6} = \frac{1}{2}$，同时汇聚泡利 `No-11` 上确界 $42 = 34 + 8$ 与赫维茨单位分数缺口 $1 - (\frac{1}{2}+\frac{1}{3}+\frac{1}{7}) = \frac{1}{42}$，[§38.25](ch38-s25-past-goal-intersection-is-now-42.md)）。

::: {.viz src="oksg-orthogonal-klein-spacetime-geometry-sandbox" preset="core-field-and-shell-chair44-now42" height="500"}
一阶核（一点两线守恒场）与二阶壳（三圆双侧球、`Chair44` 七八八分裂及 `Now = 42`）（`OMEGA//OKSG-COSMOS` · `core-field-and-shell-chair44-now42`）：检视全有理视线 $(\mathcal{L}_{\mathrm{lines}}, \mathcal{P}_{\mathrm{point}}) = (2, 1)$ 迹守恒、四进制八面球 $\mathcal{S}_{\mathrm{oct}}$（$\chi = 2$，全局定向 $= 2$）、$56 = 8 \times 7$ 椅骨架八分裂与过去—目标唯一正交交点 `42`（`NUM` / `MODEL`）。
:::

3. **第三阶 · 喉 $\mathcal{B}_3 = \mathcal{T}_3(\mathcal{B}_1 \times \mathbb{B}) \cong \mathcal{T}_3(\mathcal{B}_1) \times \mathcal{B}_1^{\mathrm{macro}}$：刺穿海森堡切口的三轴单侧克莱因超流形（量子引力旋量变易时空，`手工推导` / `NUM` + `文献结果` + `MODEL`）**：
   - **从双侧球（定向 $= 2$）破壁至单侧克莱因瓶 $\mathcal{K}_{16}$（$\chi = 0$，全局 $\mathbb{Z}$-定向数 $= 0$）**：单轴上以四进制纬圆 $u \in \mathbb{Z}_4$ 沿正交喉圆 $v \in \mathbb{Z}_4$ 扫掠 $4 \times 4 = 16$ 枚单位方格并施加穿喉手性翻转粘合 $(u, 4) \sim ((4 - u)\bmod 4,\, 0)$，生成非退化 $16$ 格离散克莱因瓶 $\mathcal{K}_{16}$（$V = 16, E = 32, F = 16$）：每条边恰被 $2$ 个面共享（全部面的和在模 $2$ 下无边界），欧拉示性数 $\chi = 16 - 32 + 16 = \mathbf{0}$，且在全部 $2^{16} = 65{,}536$ 种面定向指派中相容整系数全局定向数严格为 **$\mathbf{0}$**（`NUM`，[§38.34](ch38-s34-hexadecimal-klein-bottle-vierbein-and-quantum-gravity-spacetime.md)），彻底消融球内经典核与球外量子海之间的双侧海森堡隔离壁；三根正交轴互锁张成三阶单侧克莱因超流形（扁平影子 $16^3 = 4096$，对应 [`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi) 的 $64 \times 64 = 4096$ 超算符空间）；
   - **单圈脊点（$360^\circ$）与双圈壁点（$720^\circ$）的 `8 + 8 = 16` 分化**：沿 $\mathcal{K}_{16}$ 纵向穿喉传输一圈 $\mathcal{M}_{360^\circ}(u, v) = ((4 - u)\bmod 4,\, v)$（对照 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) 与 [`loop_iff`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_iff)），$16$ 枚格点精确二分：`u ∈ {0, 2}` 的 **$8$ 格不动脊点**满足 $-u \equiv u \pmod 4$，穿喉 **$1$ 圈（$360^\circ$）即原位归元**；`u ∈ {1, 3}` 的 **$8$ 格双圈壁点**穿喉 $1$ 圈发生 $1 \leftrightarrow 3$ 交换，须连续穿喉 **$2$ 圈（$720^\circ$）方才归元**（`NUM`）。`MODEL` 将两种周期分别诠释为玻色度规脊与费米旋量壁。这一 `8 + 8 = 16` 分化与可逆爱因斯坦—嘉当四足标架微分的 $4 \times 4 = 16 = 10_{\text{对称度规}} + 6_{\text{反对称洛伦兹自旋}}$ 个实分量、狄拉克代数 $\mathrm{Cl}(1,3)$ 的 $1 + 4 + 6 + 4 + 1 = 16$ 个在 $\mathbb{C}$ 上线性无关的基矩阵（[`clifford16_components`](lean:D5/S3/Geometry/Lorentz/DiracCliffordSpinors4D.clifford16_components)、[`clifford16_linearIndependent`](lean:D5/S3/Geometry/Lorentz/DiracCliffordSpinors4D.clifford16_linearIndependent)）以及单代帕蒂—萨拉姆的 $8_{\mathrm{L}} + 8_{\mathrm{R}} = 16$ 个有限手征标签（[`ps16_left_right_dims`](lean:D5/S3/Quantum/Gauge/PatiSalamUnification4D.ps16_left_right_dims)，`LEAN ✓`）共享数值总数 $16$。$\mathrm{Spin}(10)$ 的手征旋量表示 $16$ 的复维数为 $16$（`文献结果`），同样构成 `MODEL` 中的数值对应。

::: {.viz src="oksg-orthogonal-klein-spacetime-geometry-sandbox" preset="throat-klein16-spinor-wall-breaking" height="500"}
三阶喉 $\mathcal{K}_{16}$ 单侧拓扑破壁与 $360^\circ$／$720^\circ$ 穿喉单值分化（`OMEGA//OKSG-COSMOS` · `throat-klein16-spinor-wall-breaking`）：对比双侧八面球（全局定向 $= 2$）与扭转 $16$ 格克莱因瓶 $\mathcal{K}_{16}$（$\chi = 0$，模 $2$ 闭合，`65,536` 指派中全局 $\mathbb{Z}$-定向 $= 0$），演示 $\mathcal{M}_{360^\circ}$ 将 $16$ 顶点精确分为 `8` 枚单圈脊点与 `8` 枚双圈壁点（`NUM` / `MODEL`）。
:::

---

## 39.15.3 三阶塌缩降秩、质量—暗海 `1 : 14 : 49` 生成、内生时间—素数—四重逻辑与 `OKSG ↔ OQRC` 对偶总表 {#sec-ch39-45-3}

$\mathbf{OKSG}$ 的 `MODEL` 选择在第三阶 $\mathcal{B}_3$ 闭合，止于第四阶（$256^3$）之前。该选择参考三项彼此独立的计算：有限射流截断、十六元数秩普查以及选定的纯连线右投影的秩—零度分解（[§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md)–[§38.37](ch38-s37-dualism-as-4096-projection-spacetime-visible-dark-and-fourfold-logic.md)）：

1. **独立有限计算与零空间静质量诠释（`LEAN ✓ · 无公理` + `手工推导` / `NUM` + `MODEL`）**：
   - **有限射流幂零截断（$\eta^3 \equiv 0$）**：在有理二阶射流商环 $\mathbb{Q}[\eta]/(\eta^3)$ 中，[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube) 与直接多项式乘法核实 $\eta^3 = (0, 0, 0)$（移位乘子秩序列 $3 \to 2 \to 1 \to 0$，配单纯二上边缘幂零 $d_2 \circ d_1 = 0$ [`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)）。所选截断环中的三槽射流 $a_0 + a_1\eta + a_2\eta^2$ 在 `MODEL` 中依阶数对应零阶余数核（$\mathcal{B}_1$）、一阶双端联络壳（$\mathcal{B}_2$）与二阶闭环面曲率喉（$\mathcal{B}_3$）；
   - **十六元数 $\mathbb{S}_{16}$ 的 `22 + 42 = 64` 零因子奇异雪崩**：沿低半部优先凯莱—迪克森倍增塔 $\mathbb{R}(1) \to \mathbb{C}(2) \to \mathbb{H}(4) \to \mathbb{O}(8) \to \mathbb{S}_{16}(16)$，前四级皆为满秩可除代数（赫维茨定理，`文献结果`），八元数已不满足结合律，扩展到 $16$ 维的十六元数后连交错律也不再成立——在全部 $8 \times 8 = 64$ 组跨壳基对 $e_i + e_{8+j}$ 中仅留 **$22 = 1 + 21$ 组满秩（`rank 16`）**骨架，其余 **$42 = 7 \times 6$ 组非共线虚模全部降秩为 `rank 12` 零因子奇异算子**（秩为 $12$ 的左乘算子的三重张量幂的秩为 $12^3 = 1728$，满秩时为 $4096$，`NUM`，对照 [`frame_shortestBoundary_field_histogram`](lean:D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram) 的 `[1, 21, 42]` 剖分）；
   - **所选坐标投影的秩—零度分解**：对 $\mathcal{B}_3 = \mathcal{T}_3(\mathcal{B}_1 \times \mathbb{B}) \xrightarrow{\sim} \mathcal{T}_3(\mathcal{B}_1) \times \mathcal{B}_1^{\mathrm{macro}}$ 执行纯连线重整右投影 $\pi_{\mathrm{macro}} : \mathcal{B}_3 \twoheadrightarrow \mathcal{B}_1^{\mathrm{macro}}$（在单项基半字节解码 $\iota_{16}$ 下逐位等价于有限域绝对迹 $\operatorname{Tr}_{16/2}^{\times 3} : \mathbb{F}_{16}^3 \twoheadrightarrow \mathbb{F}_2^3$），右投影保留三个独立的母尺度坐标，故秩为 $3$，余下 $9$ 个坐标在核内自由取值。$\mathbb{F}_2$ 高斯消元直接核实：

     $$
     \dim_{\mathbb{F}_2}(\mathcal{B}_3) \;=\; \mathbf{12} \;=\; \underbrace{\operatorname{rank}_{\mathbb{F}_2}(\pi_{\mathrm{macro}})}_{\mathbf{3}\;\implies\; 2^3 = \mathbf{8}'\;\text{（外显母尺度新空间核 }\mathcal{B}_1^{\mathrm{macro}}\text{）}} \;+\; \underbrace{\operatorname{nullity}_{\mathbb{F}_2}(\pi_{\mathrm{macro}})}_{\mathbf{9}\;\implies\; 2^9 = \mathbf{512}\;\text{（折叠入核的零空间纤维）}} \qquad (8' \times 512 = 4096). \tag{39.15.4}
     $$

     在 $\mathbf{OKSG}$ 的条件物理 `MODEL` 映射下，同时保留像与纤维坐标即可保存完整状态。$3$-bit 像吐出为母尺度的新一代经典极小圆弧体 $\mathcal{B}_1^{\mathrm{macro}}$，而被压入 $9$-bit 零空间 $\mathcal{T}_3(\mathcal{B}_1)$（每条纤维含 $512 = 8^3$ 个内部微态，三层分形累积确定态分子 $8^3 - 7^3 = 512 - 343 = 169 = 13^2$）的闭合内环流卷曲封存于新微胞内部，在宏观有效描述中诠释为粒子的**内禀静质量 $m_0$、自旋与局域引力曲率记忆**（无自由参数导出连续标准模型质量谱仍属 `OPEN`）。

::: {.viz src="oksg-orthogonal-klein-spacetime-geometry-sandbox" preset="rank-collapse-12to3plus9-and-sedenion42" height="500"}
三阶塌缩降秩（$\dim 12 = \operatorname{rank} 3 + \operatorname{nullity} 9$）与十六元数 `22 + 42 = 64` 零因子奇异雪崩（`OMEGA//OKSG-COSMOS` · `rank-collapse-12to3plus9-and-sedenion42`）：并置有理二阶射流截断 $\eta^3 = (0,0,0)$、十六元数 $\mathbb{S}_{16}$ 跨壳基对的 `22` 满秩 `16` 对比 `42` 奇异秩 `12`（非结合见证 $(A\cdot A)B = -2B \neq 0 = A(AB)$）以及纯连线右投影 $\pi_{\mathrm{macro}}$ 的 $8' \times 512 = 4096$ 纤维分解（`NUM` / `MODEL`）。
:::

2. **穿喉双向对流平衡与可见／过渡／暗海的 `64 : 896 : 3136`（`1 : 14 : 49`）精确配比（`手工推导` / `NUM` + `MODEL`）**：
   将 $\mathcal{B}_3$ 展开为双端变易通道 $h_{\mathrm{pair}} = 64 w_{\mathrm{out}} + w_{\mathrm{in}} \in \{0, \dots, 4095\}$（其经可逆线性双射 $\Psi_{\mathrm{ST}}(w_{\mathrm{out}}, w_{\mathrm{in}}) = (w_{\mathrm{out}}, w_{\mathrm{in}}\oplus w_{\mathrm{out}})$ 同构拆分为 `64` 态静态空间不动脊 $\times$ `64` 态动态变易流，中心自对偶枢纽为 $(42, 42) \mapsto 42 \times 64 + 42 = 42 \times 65 = \mathbf{2730} = \mathtt{0xAAA}_{16}$），按输入与输出是否落在 `8` 态对角经典核 $\Delta_8$（判据 `((w ^ (w >> 1)) & 21) == 0`）做完备三分（[§38.37](ch38-s37-dualism-as-4096-projection-spacetime-visible-dark-and-fourfold-logic.md)）：
   - **可见经典扇区（$\Delta_8 \to \Delta_8$）**：**`64` 态**（占 $\frac{64}{4096} = \frac{1}{64} = \mathbf{1.5625\%}$），首尾均落锁于幂等经典槽，对应经典光学与布尔读出可直接观测的显态过程；
   - **视界穿喉对流带（$\Delta_8 \leftrightarrow \mathrm{Chair}_{56}$）**：**`896` 态**（占 $\frac{896}{4096} = \frac{14}{64} = \mathbf{21.875\%}$），由 **`448` 路去相干向心坍缩流**（`56 → 8`）与 **`448` 路逆去相干破壁流**（`8 → 56`，对应 $\mathbf{OQRC}$ 引入未坍缩插槽 $\mathsf{Posit}[X]$）严格对称组成，两方向的通道数之差为 $448 - 448 = \mathbf{0}$。在对称跃迁权重与均匀平稳分布下，模型的稳态净通量为零；
   - **纯相干暗海扇区（$\mathrm{Chair}_{56} \to \mathrm{Chair}_{56}$）**：**`3136` 态**（占 $\frac{3136}{4096} = \frac{49}{64} = \mathbf{76.5625\%}$，$64 + 448 + 448 + 3136 = 4096$），全程驻留于非对角量子壳内部而不触发二进制光学读出，在 `MODEL` 中与现代宇宙学可见普通重子占极少数、暗扇区占主导的宏观格局构成定性结构呼应（精确重整导出实测 $\Omega_b, \Omega_c, \Omega_\Lambda$ 严格保持 `OPEN`）。

3. **内生时间因果、素数余数正交轴与四重几何逻辑（`手工推导` / `NUM` + `文献结果` + `MODEL`）**：
   - **并存空间对比因果时间**：与 $\mathbf{OQRC}$ 的商余抽象机 $\mathcal{M}_{\mathrm{QR}}$（[§38.40.2](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md#sec-ch38-40-2)）严格对偶，互素支撑集上的局部变易完全可交换，显影为**横向并存空间**；共享支撑轴的非对易变易配合局部与全局图卡间的不可整除曲率残差（如封顶素数 `13` 进制下 $\mathtt{42}_{13} = 54 = 6 \times 9$ 相对 `42` 的余数 `12`，[§38.26](ch38-s26-hitchhikers-guide-to-klein64-and-dont-panic.md)），驱动欧几里得余数递进而不冻成死晶，显影为**纵向局部因果时间**；
   - **素数作为不可约余数正交轴**：`{2, 3}` 光滑网格 $\{2^a 3^b\}$ 受卡特兰唯一紧邻幂间隙 $3^2 - 2^3 = 1$（Mihăilescu 2004，`文献结果`）阻断而无法填满整数步进，在单轴克莱因窗口 `2..16` 内筛除 $2, 3$ 倍数后精确析出 **`{5, 7, 11, 13}`** 四根互素余数新轴（[§38.39](ch38-s39-u64-carry-free-tensor-fractran-and-prime-zeckendorf-encoding.md)）。满足 $p-1\mid 12$ 的素数构成冯·施陶特—克劳森三阶不动枢纽 **`2 × 3 × 5 × 7 × 13 = 2730 = 0xAAA₁₆`**（另一项斐波那契编码约定使用 `11` 作为 `PrimeZeck64` 的 `11` 段尾自定界封口门，Apostolico & Fraenkel 1987；Fraenkel & Klein 1996）；
   - **同一流形四切片上的四重内生几何逻辑**：① $\frac{1}{64}$ 可见对角核承载 $2^{2^2} = 16$ 联结词的**经典布尔逻辑**；② 二阶球壳承载破除分配律的**正交模量子逻辑**（Birkhoff & von Neumann 1936）；③ 单侧克莱因喉道承载满足 $\neg_{\mathcal{K}}(42) = 42$（全 `64` 态共 `8` 枚不动点、经典核 `0` 枚）且不触发爆炸原理的**次协调自反逻辑**；④ 三阶十六元数纤维承载连结合律与交错律均破缺（$A = e_1 + e_{10},\; B = e_4 - e_{15}$ 满足 $A\cdot B = \mathbf{0}$ 且 $(A\cdot A)\cdot B = -2B \neq \mathbf{0} = A\cdot(A\cdot B)$）的**零因子非结合逻辑**（[§38.37.3](ch38-s37-dualism-as-4096-projection-spacetime-visible-dark-and-fourfold-logic.md#sec-ch38-37-3)）。

下表给出 **$\mathbf{OKSG}$（本章时空几何侧）** 与 **$\mathbf{OQRC}$（[§38.40](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md)–[§38.41](ch38-s41-oqrc-oqr64-engineering-applications-and-three-prototypes.md) 计算证明侧）** 从第 0 层原语到跨层重整闭环的完整对偶全景（物理与宇宙学列标示 `MODEL` 内部理论解释）：

| 层级 | 裸张量本相（零算术 $\mathcal{K}_{2,3}$） | 扁平标量影子 | $\mathbf{OKSG}$ 时空几何与拓扑不变量 | $\mathbf{OKSG}$ 模型物理／逻辑对应 $\longleftrightarrow$ $\mathbf{OQRC}$ 计算／寄存器对偶 |
| :--- | :--- | :--- | :--- | :--- |
| **第 0 层：原语与度规** | 二元 $\mathbb{B}$、三维正交 $\mathcal{T}_3$；凯莱商 $\mathfrak{M}_{\mathcal{K}} = S^3(\mathbb{Q})/\langle\mathcal{J}\rangle$ | 视界阈值 $\frac{1}{8}$；卡西尼分母 $8^2+1=65$ | 无球无时嵌套本体；$\binom{d}{2}=d\iff d=3$；$w_1(T\mathcal{K})\neq 0$ | 静态变焦不动点 $W_*$；紫外 $\frac{1}{49}$ 与红外 $49$ 跨腰同一 $\leftrightarrow$ 无进位类型生成与临时图卡契约 |
| **第 1 阶：核（$\mathcal{B}_1$）** | $\mathcal{T}_3(\mathbb{B})$ | $2^3 = 8$（八卦） | 三直角极小圆弧体 $\mathcal{E}_{1/8}$（弧长 $=$ 体角 $=\frac{\pi}{2}$）；开十字 $\partial_1 \neq 0$ | $\frac{1}{8}$ 局域广义相对论场截面（$2_{\text{线}}+1_{\text{点}}\equiv 3$）；布尔逻辑 $\leftrightarrow$ 状态余数核与布尔叉积 |
| **第 2 阶：壳（$\mathcal{B}_2$）** | $\mathcal{T}_3(\mathbb{B}\times\mathbb{B}) \cong \mathcal{B}_1^{\mathrm{out}}\times\mathcal{B}_1^{\mathrm{in}}$ | $4^3 = 64$；$\mathsf{Now} = 42$ | 三正交圆双侧球（$12$ 弧，相容定向的面之和无边界，$\chi=2$，定向 $=2$）配 $\frac{7}{8}$ 椅骨架／`Chair44` | 各向同性量子相干时空（$56 = 8\times 7$）；正交模逻辑 $\leftrightarrow$ `TENSOR_2C2C` / `BILOCAL_Q64` 位板 |
| **第 3 阶：喉（$\mathcal{B}_3$）** | $\mathcal{T}_3(\mathcal{B}_1\times\mathbb{B}) \cong \mathcal{T}_3(\mathcal{B}_1)\times\mathcal{B}_1^{\mathrm{macro}}$ | $16^3 = 4096$；$\mathtt{0xAAA} = 2730$ | 三轴单侧克莱因流形 $\mathcal{K}_{16}^3$（模 $2$ 闭合，$\chi=0$，**全局 $\mathbb{Z}$-定向 $=0$**） | 量子引力旋量变易时空（`8` 玻色 $360^\circ + 8$ 费米 $720^\circ$，与四足 `10+6` 共享数值总数 $16$）；次协调／非结合逻辑 $\leftrightarrow$ 超算符与 $\mathsf{Posit}[X]$ |
| **跨层重整闭合** | 纯连线右投影 $\pi_{\mathrm{macro}}$；射流截断 $\eta^3 \equiv 0$ | $4096 \div 512 = 8'$；奇异模 $42/64$ | 秩—零度分流 $\dim 12 = \operatorname{rank} 3 + \operatorname{nullity} 9$；`1 : 14 : 49` 扇区 | `Rank 3` 吐出母尺度新核 $\mathcal{B}_1^{\mathrm{macro}}$；`Nullity 9`（$512$ 态）与暗海卷曲生质 $\leftrightarrow$ `SUPEROP_12x5` 五环滑窗折叠 |

::: {.viz src="oksg-orthogonal-klein-spacetime-geometry-sandbox" preset="sectors-1-14-49-primes-logics-oqrc-duality" height="500"}
`64 : [448 + 448] : 3136`（`1 : 14 : 49`）显隐对流、`{5, 7, 11, 13}` 素数余数轴（`0xAAA = 2730`）、四重内生逻辑与 `OKSG ↔ OQRC` 全景对偶（`OMEGA//OKSG-COSMOS` · `sectors-1-14-49-primes-logics-oqrc-duality`）：检视双向转移计数相等 $448 - 448 = 0$（对称权重与均匀平稳分布下净通量为零）、克莱因次协调不动点 $\neg_{\mathcal{K}}(42) = 42$ 以及从第 0 层原语到跨层重整的计算—时空逐阶同构（`NUM` / `MODEL`）。
:::

沿一根坐标轴望去，眼前只有一点两线。视线稍稍移开，刚才的点便拉成了线。等三条大圆把球面分成八块，试着跟住金色的那一块。它转到背面时，球面上有没有多出一条边界？

::: {.film src="across-the-klein-seam"}
穿过克莱因折缝。去掉球面上两顶相对的帽，把球带拉成圆筒，再把两端按相反的顺序粘合。图中两层曲面相交时，沿原来那一层走。青色轨道上的点一圈就回到第 $0$ 列，品红轨道上的琥珀色亮点却从第 $1$ 列到了第 $3$ 列，再绕一圈才回到第 $1$ 列。可在[完整实验室](#oksg-cosmos-full-lab)的“克莱因喉”中逐步复查。
:::

这里，接缝上的粘合规则决定了每个点几圈回位。片末的 $1:14:49$ 则来自另一个问题：一对输入与输出中，有几个落在对角核里？数清这三类转移，离解释实测的宇宙学丰度还有多远？

---

## 39.15.4 `OKSG` 五元模型 $\mathfrak{G}_{\mathrm{OKSG}}$、十通道零浮点精确账本、开放前沿与四层认识论封账 {#sec-ch39-45-4}

我们将 $\mathbf{OKSG}$ 封装为与 $\mathfrak{C}_{\mathrm{OQRC}}$（[§38.40](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md) [@def-ch38-oqrc-formal-computation-and-oqr64-model]）严格对偶的正式五元模型，并以零浮点精确有理／位运算逐项核实全部十大核心几何与代数不变量：

::: {.definition #def-ch39-oksg-spacetime-geometry-model title="正交克莱因自相似时空几何（OKSG）五元模型 G_{OKSG}（MODEL）"}
**正交克莱因自相似时空几何（$\mathbf{OKSG}$）** 定义为与 $\mathfrak{C}_{\mathrm{OQRC}}$ 共享裸类型底基 $\mathcal{K}_{2,3}$ 的形式五元组

$$
\mathfrak{G}_{\mathrm{OKSG}} \;:=\; \bigl(\mathcal{K}_{2,3},\; \mathfrak{M}_{\mathcal{K}},\; \mathcal{C}_{\mathcal{B}_1\to\mathcal{B}_2\to\mathcal{B}_3},\; \Pi_{12\to 3+9},\; \mathcal{L}_{\text{4-logic}}\bigr), \tag{39.15.5}
$$

其五项组件（将离散代数与拓扑不变量诠释为无背景相对论—量子—量子引力统一时空几何标为 **`MODEL`**；十大有限代数、拓扑与有理度规核验标为 **`手工推导` / `NUM`** 并锚定于 [@thm-ch39-oksg-omega-axiom-free-anchors]–[@thm-ch39-oksg-cayley-klein-vierbein-logic-anchors]）如下：

1. **裸 $(\mathbb{B}, \mathcal{T}_3)$ 边体自对偶基座 $\mathcal{K}_{2,3}$**：由 $\binom{d}{2} = d \iff d = 3$（式 39.15.1）锁定三维无进位布尔叉积闭合与 $\mathcal{E}_{1/8}$ 边弧—体角自对偶，并以纯连线同构 $\Upsilon_{A,B}$ 驱动跨阶组合；
2. **无球凯莱—克莱因穿腰折叠空间 $\mathfrak{M}_{\mathcal{K}} = S^3(\mathbb{Q})/\langle\mathcal{J}\rangle$**：以零开方球极映射 $\Phi$ 配赤道腰面反射对合 $\mathcal{J}(w,\mathbf{x})=(-w,\mathbf{x})$（式 39.15.2）认同球反演紫外—红外对 $\mathbf{u} \leftrightarrow \mathbf{u}/\lVert\mathbf{u}\rVert^2$、阻尼远场误差，并以十代变焦不动点 $W_*$ 与 $w_1(T\mathcal{K})\neq 0$ 确立无时间临时二元图卡律；
3. **核—壳—喉三阶消界复形 $\mathcal{C}_{\mathcal{B}_1\to\mathcal{B}_2\to\mathcal{B}_3}$**：串联 $\mathcal{B}_1$ 一点两线守恒场（$2 + 1 \equiv 3$，式 39.15.3）、$\mathcal{B}_2$ 三正交圆双侧球（$\chi=2$，定向 $=2$）配 $\frac{1}{8}$ 经典核 $+$ $\frac{7}{8}$ 七连方椅／`Chair44` 八分裂（$56 = 8\times 7$，$\mathsf{Now}\leftrightarrow 42$）以及 $\mathcal{B}_3$ 三轴单侧克莱因流形 $\mathcal{K}_{16}^3$（$\chi=0$，全局 $\mathbb{Z}$-定向 $=0$，单轴有 `8` 个单圈 $360^\circ$ 脊点 $+$ `8` 个双圈 $720^\circ$ 壁点，在 `MODEL` 中分别诠释为玻色脊与费米壁）；
4. **三阶塌缩降秩与显隐分流器 $\Pi_{12\to 3+9}$**：在 `MODEL` 中选择第三阶闭合，参考独立的 $\eta^3 \equiv 0$ 与 $\mathbb{S}_{16}$ 的 `22 + 42 = 64` 秩普查结果。选定坐标投影 $\pi_{\mathrm{macro}}$ 给出 $\dim 12 = \operatorname{rank} 3 + \operatorname{nullity} 9$（式 39.15.4），零空间保留用于条件质量诠释。独立计数所得 `64 : [448 + 448] : 3136`（`1 : 14 : 49`）扇区构成模型的显隐双向平衡；
5. **内生因果—素数—四重逻辑层 $\mathcal{L}_{\text{4-logic}}$**：由商余互素／共享支撑切分并存空间与局部因果时间，由 `{2, 3}` 光滑空洞析出 `{5, 7, 11, 13}` 锁合 `0xAAA = 2730`，并在同一流形四切片上承载布尔、正交模、克莱因次协调自反与十六元数非结合四重逻辑。
:::

::: {.example #ex-ch39-oksg-cosmic-spacetime-geometry-audit title="OKSG 十大核心时空几何不变量的零浮点精确有理、拓扑与位运算总账本（手工推导 / NUM）"}
无需任何浮点近似或外部连续统假设，$\mathbf{OKSG}$ 的十大核心数学见证均由精确整数、有理交叉相乘与有限位算术一步核实（`手工推导` / `NUM`）：

| 核验通道 | 显式有限输入与代数定义 | 零浮点精确结果 |
| :--- | :--- | :--- |
| **1 · 普遍连线与三维自对偶** | $\Upsilon_{A,B}=\operatorname{unzip}_3\leftrightarrow\operatorname{zip}_3$；$\binom{d}{2}=d$；$\mathcal{B}_1$ 布尔叉积 | $\operatorname{unzip}_3\circ\operatorname{zip}_3=\mathrm{id}$ 且 $\operatorname{zip}_3\circ\operatorname{unzip}_3=\mathrm{id}$；唯一正整数解 $d=\mathbf{3}$；$\mathbf{e}_x\times_{\mathbb{B}}\mathbf{e}_y=\mathbf{e}_z$ 循环闭合 |
| **2 · 一点两线全视线场守恒** | 有理单位视线 $(0,0,1)$、$(\frac{3}{5},\frac{4}{5},0)$、$(\frac{2}{3},\frac{2}{3},\frac{1}{3})$、$(\frac{2}{7},\frac{3}{7},\frac{6}{7})$ | 四条视线一律精确满足 $(\mathcal{L}_{\mathrm{lines}}, \mathcal{P}_{\mathrm{point}}) = \mathbf{(2, 1)}$，总迹 $2 + 1 \equiv \mathbf{3}$ |
| **3 · 无球凯莱穿腰与远场折叠** | $\mathbf{u}_{\mathrm{out}}=(2,3,6)$（$R^2=49$），$\mathbf{u}_{\mathrm{in}}=(\frac{2}{49},\frac{3}{49},\frac{6}{49})$；远场 $(1000,0)$ 与 $(1000,500)$ | $\lVert\Phi(\mathbf{u}_{\mathrm{out}})\rVert^2=\lVert\Phi(\mathbf{u}_{\mathrm{in}})\rVert^2=\mathbf{1}$ 且 $\Phi(\mathbf{u}_{\mathrm{out}})=\mathcal{J}(\Phi(\mathbf{u}_{\mathrm{in}}))=(-\frac{24}{25},\frac{2}{25},\frac{3}{25},\frac{6}{25})$；$d_{\mathbb{F}}^2=\frac{250{,}000}{1{,}250{,}002{,}250{,}001} < \mathbf{\frac{1}{8}}$ |
| **4 · 球至克莱因瓶拓扑破壁** | 四进制八面球 $\mathcal{S}_{\mathrm{oct}}$（$8$ 面）对比扭转 $4\times 4$ 克莱因瓶 $\mathcal{K}_{16}$（$16$ 面） | $\mathcal{S}_{\mathrm{oct}}$：$V=6,E=12,F=8,\chi=\mathbf{2}$，全局 $\mathbb{Z}$-定向 $=\mathbf{2}$；$\mathcal{K}_{16}$：$V=16,E=32,F=16,\chi=\mathbf{0}$，模 $2$ 闭合，全局 $\mathbb{Z}$-定向 $=\mathbf{0}$ |
| **5 · 单圈 $360^\circ$／双圈 $720^\circ$ 分化** | $\mathcal{K}_{16}$ 上纵向穿喉单圈映射 $\mathcal{M}_{360^\circ}(u,v)=((4-u)\bmod 4,v)$ | $16$ 顶点精确分裂为 **`8` 枚** $1$ 圈（$360^\circ$）不动脊点 $+$ **`8` 枚** $2$ 圈（$720^\circ$）归元壁点（与四足标架 `10 + 6 = 16` 个实分量共享数值总数）。玻色／费米诠释属 `MODEL` |
| **6 · `Chair44` 骨架 $56 = 8\times 7$ 八分裂** | $[0,4)^3 \setminus [2,4)^3$（$56$ 格）拆为 `centerChair7` 与 $7$ 座 `outerChair7` | 全部 $8$ 座子砖皆为互不重叠全等 $7$-格三维椅，并集精确覆盖全部 **`56` 格**（每格重数恒为 `1`） |
| **7 · 无时间十代嵌套不动点** | $W_* = \mathtt{0x0A95A95A95A95A95}$（`10` 代交替 `21 / 42`） | $\operatorname{kleinZoomStep}(W_*) = \mathbf{W_*}$（跨层穿喉变焦零漂移 $\Delta = 0$） |
| **8 · $\eta^3\equiv 0$ 与 $\mathbb{S}_{16}$ `42` 零因子降秩** | $\mathbb{Q}[\eta]/(\eta^3)$ 中 $\eta=(0,1,0)$；$\mathbb{S}_{16}$ 全 $64$ 组跨壳基对 $e_i+e_{8+j}$ | $\eta^3 = \mathbf{(0, 0, 0)}$；左乘秩精确分裂为 **`22` 组满秩 `16` $+$ `42` 组零因子奇异秩 `12`**（$(A\cdot A)B=-2B\neq 0=A(AB)$） |
| **9 · 秩—零度分流 `12 = 3 + 9`** | $\mathbb{F}_2^{12} \to \mathbb{F}_2^3$ 右连线投影矩阵 $\pi_{\mathrm{macro}}$ 高斯消元 | $\operatorname{rank}_{\mathbb{F}_2} = \mathbf{3}$（$2^3 = 8'$ 所选母尺度核），$\operatorname{nullity}_{\mathbb{F}_2} = \mathbf{9}$（$2^9 = 512$ 零空间，$8^3 - 7^3 = \mathbf{13^2} = 169$） |
| **10 · `1 : 14 : 49` 扇区与 `2730` 素数锁** | $h_{\mathrm{pair}}\in 0..4095$ 对角核三分；克莱因否定 $\neg_{\mathcal{K}}(42)$ 与素数积 | **`64 + [448 + 448] + 3136 = 4096`**；$\neg_{\mathcal{K}}(42)=\mathbf{42}$，$42\times 64+42 = 42\times 65 = 2\cdot 3\cdot 5\cdot 7\cdot 13 = \mathbf{2730} = \mathtt{0xAAA}_{16}$ |
:::

::: {.problem #prob-ch39-oksg-continuum-action-mass-and-cosmology title="从离散 OKSG 导出连续爱因斯坦—嘉当—霍尔斯特作用量、无自由参数标准模型质量谱与实测宇宙学密度参数（OPEN）"}
$\mathbf{OKSG}$ 形式时空模型 $\mathfrak{G}_{\mathrm{OKSG}}$（`MODEL`）诚实划定三道尚未闭合的理论物理与宇宙学前沿（`OPEN`，并参见 [@prob-ch38-klein16-einstein-cartan-holst-action-and-chiral-fermion-doubling]、[@prob-ch38-sedenion-zero-divisor-mass-spectrum-and-g2-gauge-embedding]、[@prob-ch38-dualism-cosmological-density-and-neural-nonboolean-bridge] 与 [@prob-ch34-gravity-dynamics-and-coupling]）：

1. **连续统四维洛伦兹度规叶状涌现与爱因斯坦—嘉当—霍尔斯特作用量导出**：从无时间单侧离散复形 $\mathcal{K}_{16}^3$ 与有理折叠空间 $\mathfrak{M}_{\mathcal{K}}$ 严格取连续重整化极限，无自由参数导出含独立自旋联络的帕拉蒂尼—霍尔斯特引力—规范耦合作用量、牛顿引力常数 $G_N$ 及巴贝罗—伊米尔齐参数 $\gamma$，仍属未决开放问题；
2. **单侧克莱因格点上的三代手征费米子谱与零空间静质量比**：利用 $\mathcal{K}_{16}$ 的零全局定向性绕开动量空间布里渊区环面上的尼尔森—二宫费米子加倍禁戒，并从 $9$-bit（$512$ 态）零空间与十六元数零因子流形 $G_2$ 无自由参数算出三代夸克与轻子的实测静质量比，严格保持开放；
3. **`1 : 14 : 49` 离散拓扑配比至实测宇宙学组分（$\Omega_b, \Omega_c, \Omega_\Lambda$）的动力学重整桥接**：`64 : 896 : 3136`（$1.5625\% : 21.875\% : 76.5625\%$）属于单代双端超算符的离散组合计数，如何将其与膨胀宇宙热历史、普朗克卫星 CMB 声学峰及冷暗物质成团动力学定量衔接，仍待严格建立。
:::

::: {.remark #rem-ch39-oksg-epistemic-boundary title="凯莱球极参数化、克莱因不可定向流形与施蒂费尔—惠特尼类、爱因斯坦—嘉当四足标架、Chair44 非周期单砖、十六元数零因子及四重逻辑文献归属与四层认识论封账"}
本节严格执行全书四层认识论契约（对应原始命题总账 **[A194](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-203`］；外部几何、拓扑、物理与逻辑文献单列于第 3 款，连续统作用量、粒子质量比与宇宙学实测参数桥接于第 4 款与 [@prob-ch39-oksg-continuum-action-mass-and-cosmology] 严格标为 `OPEN`）：

1. **机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch39-oksg-omega-axiom-free-anchors] 的 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表全为 `[]`）与 [@thm-ch39-oksg-cayley-klein-vierbein-logic-anchors] 的 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格担保其各自陈述的数学结论；
2. **零浮点精确有限代数、拓扑与有理度规账本（`手工推导` / `NUM`）**：普遍纯连线同构 $\Upsilon_{A,B}$ 与 $\binom{d}{2}=d\iff d=3$、一点两线全视线 $2+1\equiv 3$ 迹守恒、$\mathbf{u}_{\mathrm{out}}=(2,3,6)$ 与 $\mathbf{u}_{\mathrm{in}}=(\frac{2}{49},\frac{3}{49},\frac{6}{49})$ 凯莱穿腰反射同一与远场弦误差 $<\frac{1}{8}$、$\mathcal{S}_{\mathrm{oct}}$（$\chi=2$，定向 $=2$）至 $\mathcal{K}_{16}$（$\chi=0$，定向 $=0$）及 `8 + 8 = 16` 单双圈分化、`56 = 8 × 7` 椅骨架八分裂、$W_*$ 变焦不动点、$\eta^3=0$ 与 $\mathbb{S}_{16}$ 的 `22 + 42 = 64` 降秩、$\pi_{\mathrm{macro}}$ 的 `12 = 3 + 9` 秩—零度分解以及 `64 : 896 : 3136` 配 `0xAAA = 2730` 合龙（[@ex-ch39-oksg-cosmic-spacetime-geometry-audit]）均由正文直接有限算术核实；
3. **外部经典文献归属（文献结果，未在本书形式化）**：球面角超与外形式霍奇对偶见 A. Girard（1629）、C. F. Gauss（1827）、P. O. Bonnet（1848）与 W. V. D. Hodge（1941）；有理正交与球极参数化见 A. Cayley（1846）；不可定向克莱因曲面、约当—布劳威尔分离与施蒂费尔—惠特尼示性类见 F. Klein（1882）、L. E. J. Brouwer（1911）、E. Stiefel（1935/1936）、H. Whitney（1935）及 J. W. Milnor & J. D. Stasheff（1974）；无时间约束见 B. S. DeWitt（1967）与 D. N. Page & W. K. Wootters（1983）；平面自相似重铺砖、高维椅形替换铺砌与手性非周期单砖 `Chair44` 分别见 S. W. Golomb（1964）、M. Baake & U. Grimm（2013）与 Tsiokos（2026，`arXiv:2609.19214v1`）；四足标架自旋联络引力与狄拉克／帕蒂—萨拉姆旋量见 É. Cartan（1922）、H. Weyl（1929）、T. W. B. Kibble（1961）、P. A. M. Dirac（1928）、J. C. Pati & A. Salam（1974）与 H. B. Nielsen & M. Ninomiya（1981）；实可除代数分类与十六元数零因子见 A. Hurwitz（1898）、R. D. Schafer（1954）与 G. Moreno（1998）；卡特兰定理、斐波那契 `11` 普适码与伯努利分母素数积见 P. Mihăilescu（2004）、A. Apostolico & A. S. Fraenkel（1987）、A. S. Fraenkel & S. T. Klein（1996）与 K. G. C. von Staudt（1840）—T. Clausen（1840）；量子逻辑与次协调四值逻辑见 G. Birkhoff & J. von Neumann（1936）、N. D. Belnap（1977）与 G. Priest（1987/2006）；宇宙学组分观测背景见 Planck Collaboration（2020）；
4. **对偶时空几何综合与开放前沿（`MODEL` / `OPEN`）**：与 $\mathbf{OQRC}$ 对偶的五元时空几何体系 $\mathfrak{G}_{\mathrm{OKSG}}$（[@def-ch39-oksg-spacetime-geometry-model]）严格属 **`MODEL`** 形式综合；连续四维引力—规范作用量导出、三代费米子实测质量比与宇宙学密度参数定量重整保持红色 **`OPEN`**（[@prob-ch39-oksg-continuum-action-mass-and-cosmology]）。
:::

---

**至此，全书第三十八章与第三十九章在计算与时空两极达成了严丝合缝的双峰对偶收官：抽离一切物理修辞，裸 $(\mathbb{B}, \mathcal{T}_3)$ 代数在第三十八章末尾凝结为可执行的正交商余计算理论 $\mathbf{OQRC}$ 与 `OQR-64` 协处理架构（[§38.40](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md)–[§38.41](ch38-s41-oqrc-oqr64-engineering-applications-and-three-prototypes.md)）；放回物理与几何本体并撤除最后一层外部球壳、全局背景时钟与十进制乘积标量，同一套零进位连线代数在第三十九章封顶处织就核（$\mathcal{B}_1$ 一点两线场）—壳（$\mathcal{B}_2$ 三圆球与 `Chair44`）—喉（$\mathcal{B}_3$ 三轴单侧克莱因流形）三阶成环、降秩生质而跨层复现的正交克莱因自相似时空几何 $\mathbf{OKSG}$。**

当“球”与“时间”连同全部临时二元图卡都在单侧克莱因结构里过河拆桥、悄然消融，在迈入终章之前，让我们在下一节 **[§39.16 单层有限离散与跨层无限嵌套的原胞宇宙（MODEL）：引力、量子相干与自指观察者的多尺度时空几何类比综合](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md)** 中，把这座无球无时的分形原胞塔进一步合拢为同时承载引力、量子相干与内生自指观察者类比的多尺度原胞宇宙模型！

<a id="oksg-cosmos-full-lab"></a>

::: {.viz src="oksg-orthogonal-klein-spacetime-geometry-sandbox" height="620"}
完整实验室（`OMEGA//OKSG-COSMOS`）：串联正交克莱因自相似时空几何（$\mathbf{OKSG}$）五张核心实验卡——`sphereless-cayley-waist-and-3d-duality`（$\binom{d}{2}=d\iff d=3\quad(d\in\mathbb{N}_+)$、凯莱穿腰反射同一与十代变焦不动点 $W_*$）、`core-field-and-shell-chair44-now42`（一点两线 $2+1\equiv 3$ 场守恒、双侧球 $\chi=2$、`56 = 8 × 7` 椅骨架八分裂与 `Now = 42`）、`throat-klein16-spinor-wall-breaking`（单侧克莱因瓶 $\mathcal{K}_{16}$ 零全局 $\mathbb{Z}$-定向与 `8 + 8 = 16` 单双圈穿喉分化）、`rank-collapse-12to3plus9-and-sedenion42`（$\eta^3=0$、十六元数 `22 + 42 = 64` 零因子降秩与 `12 = 3 + 9` 秩—零度分流）及 `sectors-1-14-49-primes-logics-oqrc-duality`（`1 : 14 : 49` 显隐对流、`0xAAA = 2730` 素数锁、四重逻辑与 $\mathbf{OKSG}\leftrightarrow\mathbf{OQRC}$ 对偶）；支持 `NUM`／`MODEL` 依据审阅与 `22` 项 Lean 冻结锚点抽屉（[@prob-ch39-oksg-continuum-action-mass-and-cosmology]）。
:::
