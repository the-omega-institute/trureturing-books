# 39.16 单层有限离散与跨层无限嵌套的原胞宇宙（MODEL）：引力、量子相干与自指观察者的多尺度时空几何类比综合 {#sec-ch39-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis}

> “所以整个宇宙实际上是离散的，但是嵌套的，每一种层级上，这个分形是离散的，但是无限嵌套的，跟原胞自动机很像，我们可以有一个完整的经典（广义相对论）、量子（量子力学）、自指宇宙的完整时空几何描述。”

在[§39.15](ch39-s45-orthogonal-klein-self-similar-spacetime-geometry-oksg.md)中，我们褪去了外部欧氏容器、全局背景时钟与十进制乘积标量，将正交商余计算理论（$\mathbf{OQRC}$，[§38.40](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md)）的裸 $(\mathbb{B}, \mathcal{T}_3)$ 代数放回物理本体，建成了与计算侧逐阶对偶的正交克莱因自相似时空几何（$\mathbf{OKSG}$）；而在[第三十八章](ch39-observer-is-ontological-universe.md)中（[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)–[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)），我们又核实了 `ChairTile64` 跨尺度的 `1 : 2` 时空重整化对易律，以及分形同像原胞自动机相对于传统平铺元胞自动机与一维 `Rule 110` 的结构分野。有了这两件工具，物理学与几何学自近代以来悬而未决的一道本体论终极张力在此迎来正面剖析：**宇宙究竟是离散的晶格，还是连续的流形？如果它是单层扁平的离散格点（如传统数字物理学的单一普朗克网格），为何宏观时空不显露坐标轴锯齿，且不存在一块“不可再分的底砖”？如果它是无截断的 $\mathbb{R}^4$ 局域连续场论，为何有限体积内的物理信息与计算容量有界，而不陷入紫外无穷大发散与不可计算一般实数初值？**

节首题记（原文逐字录于[附录 A.3 原始命题对照表 **A203**（`TURN-212`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）为第三十九章的多尺度原胞宇宙综合立下核心命题：**在本书 `MODEL` 统一时空几何综合与零浮点精确整数、有理数及 64 位寄存器位算术核验（`手工推导` / `NUM`）下，“离散对比连续”的经典张力由“单层有限离散 $\times$ 跨层无限嵌套”的分形同像原胞模型加以调和——在任一选定观测层级 $L_k$（$k \in \mathbb{Z}$）上，宇宙的基本单元严格是一枚有限、离散、零进位的 64 位原胞 `ChairTile64`（严格区分基数 $\operatorname{card}(\mathcal{B}_2) = 64$ 的双尺度索引集 $\mathcal{B}_2 = \mathcal{T}_3(\mathbb{B}\times\mathbb{B})$ 与其基数 $2^{64}$ 的占据位板载体 $\mathcal{C}_k := \mathbb{B}^{\mathcal{B}_2} \cong \mathbb{B}^{64} \cong \mathrm{u64}$——无重叠地分为 `56`-bit `Chair44` 榫卯躯体 $\sqcup$ `8`-bit `[2,4)³` 物理体素焦点窗 `window42_8 = 0xCC00CC0000000000`——以及 `64` 分量整／有理振幅模 $\mathbb{Z}^{64} \subset \mathbb{Q}^{64}$，正如基数 $\operatorname{card}(\mathcal{B}_1) = 8$ 的单尺度空间索引集 $\mathcal{B}_1 = \mathcal{T}_3(\mathbb{B})$ 严格区别于其 `256` 态二元占据载体 $\mathbb{B}^{\mathcal{B}_1} \cong \mathbb{B}^8$）；而在跨层级方向上，物理焦点窗经非线性全称粗粒化满射 $\pi_{k-1\to k} = \mathsf{Coarsen}_{\forall} : \mathrm{u64} \twoheadrightarrow \mathbb{B}^8$ 与均匀膨胀截面 $\iota_{k\to k-1} = \mathsf{Inflate} : \mathbb{B}^8 \hookrightarrow \mathrm{u64}$ 向内与向外无界射影嵌套，在净母窗配均匀膨胀子砖上满足 `1 : 2` 时空重整化对易律，且以逐层同步减半的格距与步长为单位时坐标因果传播速率 $c_k = \Delta x_k / \Delta t_k \equiv 1$ 标度不变；并于同一座分形原胞塔的三个内在几何切片上同步给出：（一）经典时空几何（广义相对论类比层）——$\mathcal{B}_1$ 上的 `256` 态卦限占据摘要、非线性子卦限粗糙度静质量代理 $\rho_{\mathrm{null}}$、预设测试势上的三维格点高斯—泊松散度裂项恒等式 `30 = 30` 与带宽有界固有时钟慢折射延迟／惠更斯相位倾角代理；（二）量子时空几何（量子力学类比层）——莫顿态空间 $\mathbb{Z}^{64} \subset \mathbb{Q}^{64}$ 上 `64 = 8 + 56` 对角经典基槽 $\Delta_8$（掩码 `0x9009000000009009`）与 `Chair44` 相干槽分解、六级整沃尔什—阿达马变换精确帕塞瓦尔律 $\lVert H_{\mathbb{Z}}^{\otimes 6}\psi\rVert_2^2 = 64\lVert\psi\rVert_2^2$（有理扩张 $\mathbb{Q}^{64}$ 上归一化正交对合 $\frac{1}{8}H_{\mathbb{Z}}^{\otimes 6}$）、离散泡利型反对易非对易类比 $([\mathbf{Z}_0, \mathbf{X}_0]\lvert 0\rangle)_1 = -2$（`NUM` 见证／`MODEL` 海森堡类比）与线性莫顿对角捏合 $\Pi_{\mathrm{diag}}$；（三）自指观察者宇宙层——满射 $\mathbb{F}_2$-线性 `3-bit` 读出下的 `[512 × 8]` 均匀视界纤维、`bit 3` 同像布尔叉积三轴闭包（`0x3 ↦ 0x7`）、次协调当下核 $\neg_{\mathcal{K}}(42) = 42$ 配十代无时间变焦不动点 $W_*$ 及有理凯莱紫外—红外反射折合腰面闭合！** 循本章四小节体制与四层认识论契约，[§39.16.1](#sec-ch39-46-1)并列引作全书结构基线参照八项零公理冻结声明（蓝色 `LEAN ✓ · 无公理`），建立单层有限离散 `ChairTile64` 与跨层射影极限 $\Omega_\infty$ 的严格类型构造及标度不变因果速率 $c_k \equiv 1$；[§39.16.2](#sec-ch39-46-2)并列引作全书结构基线参照十四项通用冻结声明（组级绿色 `LEAN ✓`），展开广义相对论类比切片的粗糙度质量代理、裂项高斯—泊松通量 `30 = 30` 与固有时钟慢相位倾角代理；[§39.16.3](#sec-ch39-46-3)展开量子力学亚视界类比切片与内生自指观察者切片，并给出四范式统一时空对照总表；[§39.16.4](#sec-ch39-46-4)封装统一原胞宇宙模型 $\mathfrak{U}_{\mathrm{Nest64}}$、十通道零浮点精确核验总账、四大开放物理前沿与四层认识论封账，为 §39.17 的候选检验窗口备好受检对象。

---

## 39.16.1 单层有限离散 `ChairTile64`、跨层严格类型射影嵌套极限 $\Omega_\infty$ 与标度不变因果波速 $c_k \equiv 1$ {#sec-ch39-46-1}

为在全书统一的形式化坐标下展开跨层原胞宇宙综合，我们首先将有理二阶射流三阶幂零、单纯上边缘两步幂零与闭链零和、正交半步三射线四分之一归一化格拉姆行列式余量、赫维茨十二晶核加倍模方及劳维尔自应用对角逃逸包这八项官方声明级公理列表严格为空（`[]`，蓝色 **`LEAN ✓ · 无公理`**）的冻结声明**并列引作全书结构基线参照**（各声明仅严格覆盖其自身陈述的数学定理，本节离散嵌套原胞的 `NUM`／`MODEL` 构造均由直接有限算术独立核实）：

::: {.theorem #thm-ch39-nested-omega-axiom-free-anchors title="有理二阶射流立方幂零与腰点展开、两步单纯上边缘幂零与闭链零和、正交半步三射线四分之一归一化格拉姆行列式余量、赫维茨晶核单位坐标加倍后的模平方等于四及劳维尔自应用对角逃逸包（零公理结构基线组）" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package"}
在本版锁文件解析出的提交与官方声明公理测量后端下，以下并列引作全书结构基线参照的八项声明官方公理列表均严格为空（`[]`）并同时成立：

1. **有理二阶射流立方步幂零与自对偶腰点展开**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）：在表征 $\mathbb{Q}[\eta]/(\eta^3)$ 的三槽有理二阶射流 `Jet2` 上，一阶步变量三次幂严格等价于零 $(\varepsilon_{\mathrm{jet}}\cdot\varepsilon_{\mathrm{jet}})\cdot\varepsilon_{\mathrm{jet}} \approx \langle 0, 0, 0\rangle$，且自对偶腰点 $x_0 = 1$ 处的保真二阶射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；
2. **两步单纯上边缘幂零与闭链恰当零和**（[`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)）：在任意顶点集 $V$ 与阿贝尔群 $(A, +)$ 上，一切 $0$-上链 $f$ 满足 $d_1(d_0 f) = 0_A$，一切 $1$-上链 $e$ 满足 $d_2(d_1 e) = 0_A$，且 $d_0 f$ 沿任意首尾重合于 $\mathrm{base}\in V$ 的有限闭合顶点链求和恒为 $0_A$；
3. **正交半步三射线四分之一归一化格拉姆行列式余量与赫维茨晶核单位加倍坐标模平方**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)）：在有理比等价下，固定整四元数三元组 $\mathbf{1}=(1,0,0,0)$、$p_{1/2}=(1,1,0,0)$、$q_{1/2}=(1,0,1,0)$ 满足归一化格拉姆行列式 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$，且每一枚赫维茨晶核单位在坐标加倍后的模平方等于 $4$；
4. **劳维尔自应用对角展开与无不动点普遍逃逸**（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：对任意 $f : Y \to Y$ 与 $g : A \to A \to Y$，逐点有 $\operatorname{diagonal}(f, g)(a) = f(g(a, a))$ 且 $\operatorname{IsEscaped}(f, g) \iff \operatorname{diagonal}(f, g) \notin \operatorname{range}(g)$；若 $\forall y,\; f(y) \neq y$ 则一切表格 $g$ 均被逃逸，而存在布尔自映射与单元素索引布尔目录使对角线不发生逃逸。
:::

::: proof
第 1、3 款由整系数交叉相乘归约二阶射流三次积、$3\times 3$ 归一化格拉姆行列式与赫维茨晶核单位加倍坐标模平方；第 2 款在阿贝尔群律下展开单纯上边缘 $d_0, d_1, d_2$ 与闭链裂项和；第 4 款展开对角映射与值域定义并以反证法导出普遍逃逸。完整证明由 Lean 内核检查。
:::

与上述基线参照并列，分形原胞宇宙本体论首先在几何与计算底层拆解了传统时空基础中的“扁平离散晶格对比无结构实连续统”两难（单层位掩码分割、`256 / 256` 截面与 `1 : 2` 重整对易核验属 **`手工推导` / `NUM`**；祖泽与弗雷德金传统单层元胞网格及卡达诺夫—威尔逊块自旋重整化背景属 **`文献结果`**；分形嵌套原胞宇宙本体诠释属 **`MODEL`**）：

1. **回应“单层扁平晶格 vs. 实连续统 $\mathbb{R}^4$”的本体二律背反（`MODEL` + `手工推导` / `NUM`；连续各向同性 `OPEN`）**：
   传统数字物理学若将宇宙简化为配备固定有限局域状态字母表与局域更新规则的单一固定尺度扁平整数晶格 $\mathbb{Z}^4$，虽保证了局部有限可计算性，却不得不人为预设一根“不可再分的最小底砖尺度 $\ell_0$”，并在单一网格上暴露出坐标轴各向异性锯齿；反之，在实连续统 $\mathbb{R}^4$ 上容许直至任意极小尺度的独立短波场模（或任意实值初值数据）的局域连续场论，在任意开邻域内赋予无穷多局域场自由度，从而面临量子场紫外发散、经典短距曲率奇点（$r \to 0$）以及一般实数初值的不可计算性。分形原胞体系以**单层有限离散性**与**跨层无界嵌套性**的正交分工化解了这一冲突（[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)–[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)）：
   - **单层严格有限离散（$L_k,\; k \in \mathbb{Z}$）**：在任一选定观测层级 $L_k$ 上，不存在连续实数参数或无穷多空间自由度（空间索引集与二元占据位板均严格有限，而（丙）中的整／有理振幅模在 $\mathbb{Z}$ 与 $\mathbb{Q}$ 上亦具严格有限秩 `64`），基本空间原胞恒为同构的 64 位无进位立体寄存器砖 `ChairTile64`，在数学类型上严格区分三族截然不同的载体：（甲）**`8` 元单尺度空间索引集** $\mathcal{B}_1 = \mathcal{T}_3(\mathbb{B})$（$\operatorname{card}(\mathcal{B}_1) = 8$）与 **`64` 元双尺度索引集** $\mathcal{B}_2 = \mathcal{T}_3(\mathbb{B}\times\mathbb{B}) \cong [0,4)^3$（$\operatorname{card}(\mathcal{B}_2) = (2\times 2)^3 = 64$，物理 $4\times 4\times 4$ 立方体素位序为 $\operatorname{voxelBit}(x,y,z) = x + 4y + 16z \in \{0,\dots,63\}$）；（乙）**二元占据位板载体** $\mathbb{B}^{\mathcal{B}_1} \cong \mathbb{B}^8$（$2^8 = 256$ 态）与 $\mathcal{C}_k := \mathbb{B}^{\mathcal{B}_2} \cong \mathbb{B}^{64} \cong \mathrm{u64}$（$2^{64}$ 态）；以及（丙）[§39.16.3](#sec-ch39-46-3) 所考察的 **`64` 分量整／有理态空间振幅模** $\mathbb{Z}^{64} \subset \mathbb{Q}^{64}$。在物理占据位板 $\mathrm{u64}$ 上，每枚原胞无重叠地分裂为 `56`-bit `Chair44`／三维椅形榫卯躯体（掩码 $M_{\mathrm{body56}} = \mathtt{0x33FF33FFFFFFFFFF}$）与右上前 $[2,4)^3$ 的 `8`-bit 物理体素焦点窗（掩码 $\mathrm{window42\_8} := M_{\mathrm{oct0}} \ll 42 = \mathtt{0x0000000000330033} \ll 42 = \mathtt{0xCC00CC0000000000}$，占稀疏位集 `bits {42,43,46,47,58,59,62,63}`，含 `bit 42 = (2,2,2)` 与 `bit 63 = (3,3,3)`，[§38.43](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md) 式 38.43.4——严格区别于[§39.16.3](#sec-ch39-46-3) 莫顿态空间 $\mathbb{Z}^{64}$ 上的对角掩码 `0x9009000000009009`，二者在 `0..63` 上的位下标交集仅为单点 `{63}`）；
   - **跨层严格类型射影嵌套极限 $\Omega_\infty$**：为绝不将 $2^{64}$ 态子原胞占据位板与母原胞内的 $256$ 态焦点窗口摘要在类型上混为一谈（亦不将任一占据载体与基数分别为 $64$ 和 $8$ 的底层索引集 $\mathcal{B}_2, \mathcal{B}_1$ 混淆），我们显式区分整砖占据载体 $\mathrm{u64} \cong \mathbb{B}^{\mathcal{B}_2} \cong \mathbb{B}^{64}$ 与窗口占据摘要载体 $\mathbb{B}^{\mathcal{B}_1} \cong \mathbb{B}^8 \cong \{0,\dots,255\}$。记原点第 $0$ 卦限 `[0,2)³` 内八顶点的位偏移为 $\mathrm{off}_j \in [0,1,4,5,16,17,20,21]$（$j \in \{0,\dots,7\}$），子字 $w_{k-1} \in \mathrm{u64}$ 的第 $j$ 个 $2\times 2\times 2$ 子卦限掩码为 $M_{\mathrm{oct}}(j) := M_{\mathrm{oct0}} \ll (2\,\mathrm{off}_j)$。定义**非线性**布尔全称粗粒化过渡映射 $\pi_{k-1\to k} := \mathsf{Coarsen}_{\forall} : \mathrm{u64} \twoheadrightarrow \mathbb{B}^8$、存在粗粒化映射 $\mathsf{Coarsen}_{\exists} : \mathrm{u64} \twoheadrightarrow \mathbb{B}^8$、母窗位抽取／回写对 $(\mathsf{PEXT}_{42}, \mathsf{PDEP}_{42})$ 以及均匀膨胀右逆截面 $\iota_{k\to k-1} := \mathsf{Inflate} : \mathbb{B}^8 \hookrightarrow \mathrm{u64}$：

     $$
     \begin{aligned}
     \bigl(\mathsf{Coarsen}_{\forall}(w)\bigr)_j = 1 &\;\Longleftrightarrow\; \bigl(w \mathbin{\&} M_{\mathrm{oct}}(j)\bigr) = M_{\mathrm{oct}}(j), \qquad
     \bigl(\mathsf{Coarsen}_{\exists}(w)\bigr)_j = 1 \;\Longleftrightarrow\; \bigl(w \mathbin{\&} M_{\mathrm{oct}}(j)\bigr) \neq 0, \\
     \iota_{k\to k-1}(W_8) \;:=\; \mathsf{Inflate}(W_8) &= \sum_{j=0}^{7} \bigl((W_8 \gg j)\mathbin{\&} 1\bigr)\cdot M_{\mathrm{oct}}(j) \in \mathrm{u64}, \qquad
     \mathsf{Coarsen}_{\forall}\bigl(\iota_{k\to k-1}(W_8)\bigr) = W_8 \;\;\; (\forall W_8 \in \mathbb{B}^8), \\
     \mathcal{S}_k \;:=\; \Bigl\{(w_m)_{m \ge k} \in \prod_{m \ge k}\mathrm{u64} \;\Big|\; \forall m > k,&\;\; \mathsf{PEXT}_{42}(w_m) = \pi_{m-1\to m}(w_{m-1})\Bigr\}, \qquad
     \Omega_\infty \;:=\; \varprojlim_{k \to -\infty} \bigl(\dots \twoheadleftarrow \mathcal{S}_{k+1} \xleftarrow{\Pi} \mathcal{S}_k \xleftarrow{\Pi} \mathcal{S}_{k-1} \twoheadleftarrow \dots\bigr).
     \end{aligned} \tag{39.16.1}
     $$

     在式 (39.16.1) 中，子层级字 $w_{k-1} \in \mathrm{u64}$ 经 $\pi_{k-1\to k}(w_{k-1}) = \mathsf{Coarsen}_{\forall}(w_{k-1}) \in \mathbb{B}^8$ 浓缩为 `8`-bit 占据摘要 $W^{(k)}$，再经 $\mathsf{PDEP}_{42}(W^{(k)})$ 原位写入母层级字 $w_k \in \mathrm{u64}$ 的 `window42_8` 焦点窗（稀疏位集 `bits {42,43,46,47,58,59,62,63}`，与 $\mathsf{PEXT}_{42}(w_k) = W^{(k)}$ 严格一致）；因 $\mathsf{Coarsen}_{\forall}(\mathsf{Inflate}(W_8)) = W_8$ 在全部 $2^8 = \mathbf{256}$ 种窗口状态上逐态成立（`NUM`），在 $\mathsf{Coarsen}_{\forall}$ 约束下的相容 `u64` 状态塔 $(\mathcal{S}_k)_{k\in\mathbb{Z}}$ 之间的遗忘投影 $\Pi : \mathcal{S}_{k-1} \twoheadrightarrow \mathcal{S}_k$（$(w_m)_{m\ge k-1} \mapsto (w_m)_{m\ge k}$）步步皆为严格满射，从而双侧射影极限 $\Omega_\infty = \bigl\{(w_k)_{k\in\mathbb{Z}} \in \prod_{k\in\mathbb{Z}}\mathrm{u64} \;\big|\; \forall k\in\mathbb{Z},\; \mathsf{PEXT}_{42}(w_k) = \mathsf{Coarsen}_{\forall}(w_{k-1})\bigr\}$ 非空且类型良定（对八子砖全场细分 $(\mathrm{u64})^8 \xrightarrow{\mathsf{Coarsen}_{\forall}^{\times 8}} (\mathbb{B}^8)^8 \cong \mathrm{u64}$ 同样是满射，其中只有末步 $(\mathbb{B}^8)^8 \cong \mathrm{u64}$ 是同构）。

射影极限非空，只说明这样的塔存在。一座塔里有多少可以自由选择，又有多少被邻层定死？换一种字母表、砖的大小或读出，答案会不会变？

::: {.remark #rem-ch39-nested-tower-structure title="一座嵌套塔由什么决定"}
设 $A$ 为有限非空的字母表，$I$ 为 $m\ge1$ 个元素的集合，取定 $i_0\in I$，并取任意映射 $q:A^I\to A$ 作**读出**。**砖**是映射 $w:I\times I\to A$。它的第 $i_0$ 行是**窗**，其余各行合为**躯体**，格 $(i_0,i_0)$ 是**窗角**。躯体共有 $N=\lvert A\rvert^{m(m-1)}$ 种。**塔**是一列砖 $(w_k)_{k\in\mathbb{Z}}$，每层的窗记下它下面一层各行的读出：

$$
w_{k+1}(i_0,j)=q\bigl(w_k(j,\cdot)\bigr)\qquad(k\in\mathbb{Z},\ j\in I).
$$

记 $b_k$ 为 $w_k$ 的躯体，$a_k$ 为它的窗角。对躯体 $b$ 与字母 $a$，取一行，在 $i_0$ 处填 $a$，在每个 $j\ne i_0$ 处填 $q(b(j,\cdot))$，把这一行的读出记作 $g_b(a)$。

1. **任意读出**：躯体列 $(b_k)$ 可以任意指定。给定它以后，只剩窗角可选，而窗角服从 $a_{k+1}=g_{b_{k-1}}(a_k)$；凡满足这一递推的字母列都给出一座塔（[`invOn_assemble`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/TowerCoordinates.invOn_assemble)）。所以每个躯体列上至少有一座塔，至多有 $\lvert A\rvert$ 座（[`ncard_orbits`](lean:D5/S1/Dynamics/Symbolic/SkewProductOrbits.ncard_orbits)）。每个躯体列上都恰有一座塔，当且仅当任意 $\lvert A\rvert-1$ 个 $g_b$ 相继作用的结果都是常映射（[`injOn_body_iff`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/TowerCoordinates.injOn_body_iff)）；$\lvert A\rvert\ge2$ 时，这个个数一般不能再减少（[`exists_injOn_body_and_nonconstant`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/TowerCoordinates.exists_injOn_body_and_nonconstant)）。对 $n\ge1$，每隔 $n$ 层重复的塔（$w_{k+n}=w_k$ 对一切 $k$ 成立）恰有 $\operatorname{tr}(M^n)$ 座，其中 $M_{a,a'}$ 是使 $g_b(a)=a'$ 的躯体 $b$ 的个数（[`zeta_towers`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/EdgeShift.zeta_towers)）。
2. **全称读出**：设 $A=\{0,1\}$，一行全为 $1$ 时 $q$ 取 $1$，否则取 $0$。各格全为 $1$ 的砖或躯体称为**满**。窗角 $a_k$ 为 $1$，当且仅当 $w_{k-2}$ 是满砖。若从某层往下躯体全满，则这个躯体列上恰有两座塔；设 $s$ 是使第 $s$ 层及以下的躯体全满的最大层号（层层全满时 $s=\infty$），它们恰在 $k\le s+2$ 各层的窗角上不同，别处处处相同。否则恰有一座（以上见 [`fibre_allEq`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/UniversalReadouts.fibre_allEq)）。对每个 $n\ge1$，每隔 $n$ 层重复的塔恰有 $N^n+1$ 座。塔中能出现的连续 $L$ 层（$L\ge1$）恰有 $2^mN^L$ 种（这两个数见 [`periodic_towers_allEq`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/UniversalReadouts.periodic_towers_allEq)）。
:::

理由在行里。下层的 $m$ 行中，$m-1$ 行属于躯体，读出直接写进上层的窗；剩下的一行就是下层的窗，读出写进上层的窗角。所以层间另外传递的只有一个字母，每上一层由 $g_b$ 改写一次。起点越深，能传到某一层的字母只减不增，却总有剩余，所以每个躯体列上有一座到 $\lvert A\rvert$ 座塔。全称读出下，满躯体的 $g_b$ 保持字母不变，其余躯体的 $g_b$ 恒为 $0$。窗角 $a_k$ 要为 $1$，从第 $k-2$ 层往下的躯体必须层层全满。重复的塔因此或者窗角全为 $0$，共 $N^n$ 座，或者每层都是满砖，只有一座。

最小的例子取 $m=2$ 与全称读出：砖有躯体 $(x,y)$ 与窗 $(z,a)$ 两行，上一层的窗是 $(x\land y,\ z\land a)$，$N=4$。在各层都相同的塔里，躯体 $00$、$01$、$10$ 迫使 $z=a=0$；躯体 $11$ 给出 $z=1$，而 $a$ 取 $0$ 或 $1$ 都行。共 $3+2=5=N+1$ 座。

本节的塔是第 2 条中 $m=8$ 的情形：第 $j$ 行是第 $j$ 卦限的八个体素，焦点窗是第 $7$ 行，窗角是 `bit 63`（体素 $(3,3,3)$），$N=2^{56}$。所以 `bit 63` 只记一件事：往下第二层是不是满砖 `0xFFFFFFFFFFFFFFFF`。其余 $63$ 位由本层与下一层的躯体决定。塔中能出现的连续 $L\ge1$ 层恰有 $2^{56L+8}$ 种，即 $56L+8$ 个自由位；每隔 $n$ 层重复的塔恰有 $2^{56n}+1$ 座。躯体层层全满时的两座塔，一座各层都是 `0xFFFFFFFFFFFFFFFF`，另一座各层都是 `0x7FFFFFFFFFFFFFFF`。`bit 63` 的含义、这两个数与这两座塔，由同一条直接对 `u64` 字陈述的定理给出（[`word_towers`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/WordTowers.word_towers)）。把 $0$ 与 $1$ 对调，便得到存在读出的情形，满砖换成空砖；第 2 条所引的两条定理同时包括这两种读出。

换一种读出，重复的塔和同一躯体列上的塔都可以变多或变少。连续 $L$ 层能有多少种，却几乎不受读出影响：主项总是 $N^L$，读出只决定前面的常数。

::: {.proposition #prop-ch39-nested-tower-layer-stacks lean="D5/S3/ConceptDynamics/Coding/NestedTowers/LayerStacks.ncard_layerStacks" title="任意读出下连续若干层的种数"}
沿用 [@rem-ch39-nested-tower-structure] 的 $A,\,I,\,m,\,i_0,\,N$，读出 $q:A^I\to A$ 任意。对 $S\subseteq A$，记 $\Phi(S)$ 为全体 $q(u)$ 的集合，其中 $u\in A^I$ 满足 $u(i_0)\in S$，并且 $u(j)\in q(A^I)$ 对每个 $j\ne i_0$ 成立。令 $P=\bigcap_{n\ge0}\Phi^n(A)$，并以 $W_L$ 记塔中能出现的连续 $L$ 层的种数。

1. 对每个 $L\ge1$ 有 $W_L=\lvert P\rvert\,\lvert q(A^I)\rvert^{m-1}\,N^L$。
2. $P$ 非空，并且对每个 $L\ge1$ 有 $N^L\le W_L\le\lvert A\rvert^m N^L$；右边取等号当且仅当 $q$ 是满射。
3. 当 $L\to\infty$ 时，$\frac{\log W_L}{L}$ 趋于 $m(m-1)\log\lvert A\rvert$。
:::

::: {.proof}
$L$ 层的躯体任意，给出 $N^L$。最低一层的窗记录它下面各行的读出：窗角以外的 $m-1$ 格各可取读出的任一个值；窗角可取的字母，恰是从任意深处起步、逐层经 $g_b$ 改写之后仍能到达的字母，即 $P$。其余各格都由塔的定义决定。$P$ 与 $q(A^I)$ 都非空，两者都等于 $A$ 当且仅当 $q$ 是满射，这给出第 2 条。常数因子不随 $L$ 增长，这给出第 3 条。完整证明由 Lean 内核检查。
:::

第 2 条的两端都取得到（手工推导）。恒取同一个字母的读出，像与 $P$ 都只有一个元素，所以 $W_L=N^L$。全称读出是满射，所以 $W_L=2^mN^L$。重复的塔却看得出读出的差别。设 $A=\{0,1\}$，读出任意，$s$ 是使 $g_b$ 保持字母的躯体数，减去使 $g_b$ 对调 $0$ 与 $1$ 的躯体数，那么每隔 $n$ 层重复的塔恰有 $N^n+s^n$ 座（[`periodic_towers_bool`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/BinaryReadouts.periodic_towers_bool)）。全称读出下只有满躯体保持字母，没有躯体对调它，所以 $s=1$（手工推导）。读出改取一行中 $1$ 的个数的奇偶，则 $m\ge2$ 时 $s=0$，而每个躯体列上都恰有两座塔（[`parity_two_to_one`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/BinaryReadouts.parity_two_to_one)）。

可见嵌套约束本身管得很少：每层 $56$ 位躯体完全自由，无穷深处至多传来一位。它也不含时间；一层随 $\mathsf{stepChair64}$ 怎样变化、与邻层是否合拍，要另看下面的式 (39.16.2) 与 [@rem-ch39-scale-law-towers]。用矩阵的迹数周期点是符号动力学的已知方法，见 R. Bowen 与 O. E. Lanford III（*Zeta functions of restrictions of the shift transformation*, *Proc. Sympos. Pure Math.* 14, 43–49, 1970，[doi:10.1090/pspum/014/9985](https://doi.org/10.1090/pspum/014/9985)，`文献结果`）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/d388cc9a45f8e5062645c1eb0f21078fa44adc3f/experiments/quantum-geometry/ch39-structure-theorems/nested-tile-towers.md)

2. **`1 : 2` 时空重整化对易律与跨层级标度不变因果速率 $c_k \equiv 1$（`手工推导` / `NUM` + `MODEL` / `OPEN`）**：
   记 $\mathsf{stepChair64}(\mathrm{obs}, w) := \mathcal{F}_{\mathrm{obs}}(w)$ 为[§38.43.2](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md#sec-ch38-43-2) 式 (38.43.3) 定义的含自保持六邻域边界保护并行扩张算子（真空无障碍情形取 $\mathrm{obs} = 0$）。在单枚 `[0,4)³` 原胞内，从原点种子 $w_0 = 1$（`bit 0 = (0,0,0)`）出发迭代 $\mathsf{stepChair64}(0, \cdot)$，`+X` 方向波前前沿坐标 $x_{\max}(t) := \max\{x_i : \operatorname{bit}(w_t, i) = 1\}$ 在抵达右边界前的每一拍 $t \in \{1, 2, 3\}$ 严格满足 $x_{\max}(t) = t$ 与单位速率比 $x_{\max}(t)/t = \mathbf{1}$（`NUM`）。当跨入母子双层级演化时，**严格限定于净母窗 $w_{\mathrm{parent}} = \mathsf{PDEP}_{42}(W_8)$（满足 $(w_{\mathrm{parent}} \mathbin{\&} \neg\mathrm{window42\_8}) = 0$）与均匀膨胀子砖 $w_{\mathrm{child}} = \mathsf{Inflate}(W_8)$ 成对配置**下，`[2,4)³` 窗口的单拍宏观演化（等价于 $\mathbb{B}^8$ 上一步超立方邻域扩张 $\mathsf{stepCube}_8(W_8)$）与 $w_{\mathrm{child}}$ 上的**两拍**微观演化逐位精确对易（[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)，在偶子格截面 $\mathsf{liftEven}/\mathsf{sampleEven}$ 上亦同步满足 `256 / 256` 对易）：

   $$
   \mathsf{PEXT}_{42}\!\Bigl(\mathsf{stepChair64}\bigl(0,\; \mathsf{PDEP}_{42}(W_8)\bigr)\Bigr) \;=\; \mathsf{Coarsen}_{\forall}\!\Bigl(\mathsf{stepChair64}^2\bigl(0,\; \mathsf{Inflate}(W_8)\bigr)\Bigr) \;=\; \mathsf{stepCube}_8(W_8) \quad (\forall W_8 \in \mathbb{B}^8,\;\mathbf{256/256}), \qquad
   c_k \;:=\; \frac{\Delta x_k}{\Delta t_k} \;=\; \frac{2^k\Delta x_0}{2^k\Delta t_0} \;=\; \frac{\Delta x_0 / 2^{-k}}{\Delta t_0 / 2^{-k}} \;\equiv\; \mathbf{1}. \tag{39.16.2}
   $$

   式 (39.16.2) 之所以对全部 $2^8 = 256$ 对净母窗／膨胀子砖状态零漏报、零误报，是因为每个子卦限 $J = (a,b,c) \in \{0,1\}^3$ 的最外角体素 $(3a, 3b, 3c)$ 到任意膨胀子卦限 $\mathrm{Oct}(J')$ 的 $L^1$ 曼哈顿距离恒精确等于 $2\,d_{\mathrm{Hamming}}(J, J')$：两拍微观扩张（$L^1$ 半径 $\le 2$）当且仅当 $d_{\mathrm{Hamming}}(J, J') \le 1$ 时才能填满 $\mathrm{Oct}(J)$ 的全部 $8$ 格，从而自动滤除 $d_{\mathrm{Hamming}} \ge 2$ 的对角串扰。对任意卦限宽度 $\ell>0$ 与拍数 $n$，从若干满卦限出发，在边长 $2\ell$ 的砖内按六邻域扩张 $n$ 拍，卦限 $J$ 被填满当且仅当某个初始满卦限 $J'$ 满足 $\ell\,d_{\mathrm{Hamming}}(J,J')\le n$（[`coarsen_reached_iff`](lean:D5/S3/Combinatorics/Polycubes/OctantDilation.coarsen_reached_iff)，`LEAN ✓`）；上面两拍的情形就是 $\ell=n=2$。此处须显式标明定义域边界：$\mathsf{Coarsen}_{\forall} : \mathrm{u64} \twoheadrightarrow \mathbb{B}^8$ 检查整砖全部八个 `[0,4)³` 子卦限，因此**不能**仅经由单枚抽取焦点字节 $\mathsf{PEXT}_{42}(w)$ 分解，且对一般非膨胀子缺陷字并不普遍保持 `1 : 2` 对易（例如 $w_{\mathrm{child}} = \mathtt{0x330032}$，第 $0$ 卦限缺 `bit 0`，初态 $\mathsf{Coarsen}_{\forall}(\mathtt{0x330032}) = \mathtt{0x00}$ 经 $\mathsf{stepCube}_8$ 仍为 $\mathtt{0x00}$，而两拍微观扩张补齐 `bit 0` 并填满共面邻卦限后给出 $\mathsf{Coarsen}_{\forall}(\mathsf{stepChair64}^2(0,\mathtt{0x330032})) = \mathtt{0x17} \neq \mathtt{0x00}$，`NUM`）。空间格距减半 $\Delta x_{k-1} = \frac{1}{2}\Delta x_k$ 与更新步长减半 $\Delta t_{k-1} = \frac{1}{2}\Delta t_k$ 同步进行，以它们为各层单位，坐标因果上限速率 $c_k \equiv 1$ 便在无穷嵌套层级 $k \in \mathbb{Z}$ 上由单位的选取直接成立（`手工推导`）；动力学内容全在对易律 (39.16.2) 本身，它在净母窗配膨胀子砖的 `256` 对状态上成立（`NUM`）。这两条前提不能沿塔层层相传：既是净母窗又是膨胀子砖的字只有 `0x0` 与 `window42_8`（`NUM`），后者的下一层是满砖，已不再是净母窗，所以每一层都满足两条前提的塔只有零塔（[`scale_law_along_towers`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/ScaleLaw.scale_law_along_towers)，在任意维数 $d\ge1$ 下成立）。此外，单层 $\mathsf{stepChair64}(0, \cdot)$ 的离散波前为 $L^1$ 曼哈顿正八面体（$\lvert\Delta x\rvert + \lvert\Delta y\rvert + \lvert\Delta z\rvert \le \Delta t$），连续四维洛伦兹 $\mathrm{SO}(3,1)$ 各向同性光锥 $\Delta s^2 = -\Delta t^2 + \Delta x^2 + \Delta y^2 + \Delta z^2$ 的涌现严格属于 `MODEL`／`OPEN`（见 [@prob-ch39-nested-lorentz-isotropy-einstein-and-born]）。

::: {.viz src="discrete-nested-gr-qm-selfref-universe-sandbox" preset="discrete-tile-infinite-nesting-and-scale-invariant-c1" height="500"}
青色标示母层 `ChairTile64` 波前（琥珀色箭头指在 `x = 3`，波速 `c = 1`），品红框出 `[2,4)³` 喉口窗口 `0xCC00CC0000000000`，紫色子层在尺度与步长同步减半后走两拍与母层一拍在 `256 / 256` 种窗口态上逐位一致（`NUM`）。
:::

式 (39.16.2) 只核对了一拍，也只核对了净母窗配膨胀子砖这 $256$ 对状态，而上面已说明，这两条前提不能层层相传。粗层一拍等于细层两拍，若要在整座塔的每一层、每一时刻都成立，塔必须是什么样子？这样的塔有多少？

::: {.remark #rem-ch39-scale-law-towers title="哪些塔在每一层、每一时刻都服从 1 : 2 律（手工推导；第 3 款为计算机辅助的有限计算）"}
取整数 $b\ge2$（层间放大倍数）与 $d\ge1$（维数）。砖是 $T=\{0,\dots,b^2-1\}^d$。对 $J\in\{0,\dots,b-1\}^d$，块 $O_J=bJ+\{0,\dots,b-1\}^d$（$b=2$ 时即卦限 $\mathrm{Oct}(J)$），窗格 $v_J=b(b-1)\mathbf 1+J$，其中 $\mathbf 1=(1,\dots,1)$。全部窗格恰好组成一块，即窗，窗角是 $z=(b^2-1)\mathbf 1$。$F$ 保留每个点亮格，并点亮它在砖内的面邻；$\mathrm{dist}$ 是曼哈顿距离，到空集取 $\infty$。**塔**是一列子集 $S_k\subseteq T$（$k\in\mathbb Z$），$S_{k-1}$ 比 $S_k$ 细一层。塔**服从律**，是指对一切 $k$、$J$ 与 $t\ge0$，$v_J\in F^t(S_k)$ 当且仅当 $O_J\subseteq F^{bt}(S_{k-1})$。$b=2$、$d=3$ 且 $S_k$ 为 $w_k$ 点亮的体素集时，律就是对一切 $t$ 都有 $\mathsf{PEXT}_{42}(\mathsf{stepChair64}^{t}(0,w_k))=\mathsf{Coarsen}_{\forall}(\mathsf{stepChair64}^{2t}(0,w_{k-1}))$，$t=0$ 正是 $\Omega_\infty$ 的条件。

1. **判据**：塔服从律，当且仅当对一切 $k$ 与 $J$ 都有 $\mathrm{dist}(S_k,v_J)=\bigl\lceil\tfrac1b\max_{p\in O_J}\mathrm{dist}(S_{k-1},p)\bigr\rceil$。$b=2$ 时，对任意维数与任意一对相邻层，这一判据由 Lean 内核验证（[`scale_law_iff`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/ScaleLaw.scale_law_iff)）。服从律的塔若有一层为空，则各层皆空。
2. **有限型移位**：上式左边的 $b^d$ 个数称为 $S_k$ 的窗距离表，右边的称为 $S_{k-1}$ 的块距离表。非空服从塔的窗距离表序列，恰是一个有限有向图上的双向无穷路径。图的顶点是非空集合的窗距离表；若有集合的窗距离表为 $\alpha$、块距离表为 $\alpha'$，就有边 $\alpha\to\alpha'$。路径给定后，每一层在给出它那条边的集合中各自独立地选取。
3. **稀少**（$b=2$、$d=3$）：服从律的塔中能出现的连续 $L\ge1$ 层，种数介于 $\lambda_w^L$ 的两个正常数倍之间，$\log_2\lambda_w=48.2563\ldots$；$\Omega_\infty$ 中则恰有 $2^{56L+8}$ 种（[`word_towers`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/WordTowers.word_towers)）。所以自由位均匀随机选取的相容塔，服从律的概率为 $0$。
4. **窗角**：设塔非空且服从律，记 $r_k=\mathrm{dist}(S_k,z)$，则恒有 $r_k\le d$。$b=2$、$d=3$ 时恰有下列一种情形。或者各层 $r_k\in\{1,2\}$。或者有 $k_1\in\mathbb Z\cup\{\infty\}$，使 $k\le k_1$ 时 $r_k=0$、$k>k_1$ 时 $r_k\in\{1,2\}$，这时 $k\le k_1-2$ 的各层都是满砖 $T$。或者有这样的 $k_1$，使 $k\le k_1$ 时 $r_k=3$、$k>k_1$ 时 $r_k\in\{1,2\}$，这时 $k\le k_1-2$ 的各层是同一个单格，即 $(0,3,3)$、$(3,0,3)$ 或 $(3,3,0)$。每层恰点亮一格的服从塔，只有这三个单格各自的常塔。
:::

第 1 款的理由是，$F^t(S)$ 恰是到 $S$ 的距离不超过 $t$ 的格。于是律的左边说 $v_J$ 的距离不超过 $t$，右边说 $O_J$ 中最远一格的距离不超过 $bt$，即这个距离除以 $b$ 向上取整后不超过 $t$；两边对每个 $t$ 都等价，两个数就相等。判据只连相邻两层，距离表又只有有限多种，这就是第 2 款。第 3 款由计算机数这个图上的路径，每条边按给出它的集合个数计重；$917$ 种窗距离表中，落在双向无穷路径上的有 $584$ 种。第 4 款的出发点是窗本身就是一块，所以在律下 $r_{k+1}$ 等于 $S_k$ 窗距离表中最大的数除以 $b$ 向上取整。

手算一例。取每层只点亮 `bit 15`（体素 $(3,3,0)$）的常塔与 $J=0$：窗格 $(2,2,2)$ 到 $(3,3,0)$ 的距离是 $1+1+2=4$；卦限 $\{0,1\}^3$ 中离 $(3,3,0)$ 最远的是 $(0,0,1)$，距离 $7$，而 $\lceil7/2\rceil=4$。其余七个 $J$ 同样相等，所以这座塔每一层、每一拍都合拍；$r_k=3$，属第三种情形。只在一层点亮 `bit 41`（体素 $(1,2,2)$）、其余各层全空的塔相容，却不服从律：那一层的点亮格到窗格 $(2,2,2)$ 的距离是 $1$，下一层为空，右边是 $\infty$，也就是母层一拍便点亮窗口第 $0$ 格，子层两拍仍为 `0x00`。$b=2$ 时，每个维数都有这样相容而不服从律的塔（[`scale_law_along_towers`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/ScaleLaw.scale_law_along_towers)）。[@rem-ch39-nested-tower-structure] 中躯体全满的两座塔都服从律：`0xFFFFFFFFFFFFFFFF` 的两张表全为 $0$，属第二种情形；`0x7FFFFFFFFFFFFFFF` 的两张表都只在窗角那一项为 $1$，属第一种情形。

对本节的论证，这把两件事分开了。$c_k\equiv1$ 由单位的选取直接成立；粗层一拍等于细层两拍在整座塔上成立，却是对状态的强选择。按每层计，服从律的塔约有 $48.26$ 个自由位，比相容塔的 $56$ 位少约 $7.74$ 位；均匀随机地取一对相容的相邻两层（细层 $64$ 位与粗层窗外 $56$ 位都均匀随机），律在这两层之间对一切拍数都成立的概率只有约 $0.35\%$（计算机辅助）。式 (39.16.2) 的 $256$ 对状态满足判据，所以对一切拍数 $t$ 都对易，不止 $t=1$；在任意维数下，细层取若干满卦限、粗层取它们对应的窗格，都是如此（[`scale_law_iff`](lean:D5/S3/ConceptDynamics/Coding/NestedTowers/ScaleLaw.scale_law_iff)）。服从律的塔仍然很多，各层也不必相同。

界限：第 3 款与第 4 款的三种情形只对 $b=2$、$d=3$ 算过、证过；其他 $b$、$d$ 下，第 1、2 款与 $r_k\le d$ 照样成立。律只看一块砖内的扩张与哪些块全满，不涉及跨砖传输，也推不出连续各向同性（[@prob-ch39-nested-lorentz-isotropy-einstein-and-born] 第 1 项）。

有限型移位及以谱半径计熵见 D. Lind 与 B. Marcus（*An Introduction to Symbolic Dynamics and Coding*, 2nd ed., Cambridge University Press, 2021，第 2、4 章，[doi:10.1017/9781108899727](https://doi.org/10.1017/9781108899727)，`文献结果`）。M. Schaller 与 K. Svozil（*Scale-invariant cellular automata and self-similar Petri nets*, *Eur. Phys. J. B* 69, 297–311, 2009，[doi:10.1140/epjb/e2009-00147-x](https://doi.org/10.1140/epjb/e2009-00147-x)）的嵌套格点同样每细一层格子减半、更新加倍，但层与层由局部规则耦合；这里各层各自演化，律是对状态的条件。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/955fe79db7aedfef00dc180b76b8ce59afd49b20/experiments/quantum-geometry/ch39-structure-theorems/scale-law-towers.md)

式 (39.16.2) 核对的是六邻域步和每轴两块的窗口。换成没有边界的格点、任意的起始图案与任意的块边长，哪些局部规则放大以后仍是同一条规则？答案窄得出人意料。

::: {.theorem #rem-ch39-scale-exact-local-rules title="哪些局部规则在每个尺度上都相同" lean="D5/S1/Dynamics/Symbolic/BlockInflation/ShiftUnions.scaleLaw_translateUnion_iff,D5/S1/Dynamics/Symbolic/BlockInflation/ShiftUnions.scaleLaw_symmetric_iff,D5/S1/Dynamics/Symbolic/BlockInflation/LinearRules.scaleLaw_linearRule_iff,D5/S1/Dynamics/Symbolic/BlockInflation/LinearRules.scaleLaw_linearRule_iff_monomial,D5/S1/Dynamics/Symbolic/BlockInflation/LinearRules.scaleLaw_linearRule_iff_coeff,D5/S1/Dynamics/Symbolic/BlockInflation/LineClassification.scaleSet_classification,D5/S1/Dynamics/Symbolic/BlockInflation/ScaleSets.mul_mem_scaleSet_iff,D5/S1/Dynamics/Symbolic/BlockInflation/ScaleSets.scaleSet_trichotomy"}
设 $d\ge1$，$A$ 是符号的集合。**图案**是函数 $x:\mathbb{Z}^d\to A$；$A=\{0,1\}$ 时，也把图案看作取值为 $1$ 的格子的集合 $X\subseteq\mathbb{Z}^d$。**放大** $\mathsf{Inflate}_b$（$b\ge1$）把每格换成边长为 $b$ 的块，即 $(\mathsf{Inflate}_b x)(v)=x(\lfloor v/b\rfloor)$，逐坐标向下取整。设 $F$ 把图案变成图案。若对一切图案都有

$$
F^{b}\circ\mathsf{Inflate}_b\;=\;\mathsf{Inflate}_b\circ F,
$$

即放大后走 $b$ 步恰等于走一步再放大，就说 $F$ 在边长 $b$ 上**精确**。记 $S(F)$ 为全部精确边长 $b\ge1$ 的集合，它总含 $1$。**局部规则**是形如 $(Fx)(v)=f\bigl((x(v+u))_{u\in U}\bigr)$ 的映射，其中 $U\subset\mathbb{Z}^d$ 有限。

1. **点亮邻域**：$A=\{0,1\}$，$F_N(X)=X+N=\{u+n:u\in X,\ n\in N\}$，$N\subseteq\mathbb{Z}^d$ 有限或无限。对每个 $b\ge2$，$F_N$ 在 $b$ 上精确，当且仅当 $N$ 为空集或盒，盒指 $d$ 个非空整数区间的乘积，区间可以无界。条件不含 $b$，所以一个 $b\ge2$ 就决定其余所有边长。再设 $F$ 把格子的集合变成格子的集合，与平移、与任意多个集合的并、与坐标轴的全部置换和反射都交换，并且半径为 $1$，即 $F(\{0\})\subseteq\{-1,0,1\}^d$。对每个 $b\ge2$，这样的 $F$ 在 $b$ 上精确，当且仅当 $F$ 把一切集合变成空集，或 $F$ 是恒等映射，或 $F(X)=X+\{-1,0,1\}^d$，最后一个就是国王步。
2. **线性规则**：$A=R$ 是交换环，$p(z)=\sum_u p_uz^u$ 是系数在 $R$ 中的洛朗多项式，$u$ 取自 $\mathbb{Z}^d$，$z^u=z_1^{u_1}\cdots z_d^{u_d}$，只有有限个 $p_u\ne0$。规则 $(F_px)(v)=\sum_u p_u\,x(v-u)$ 在 $b\ge1$ 上精确，当且仅当 $p(z)^b=p(z^b)$，其中 $z^b$ 表示每个变量各取 $b$ 次幂。若 $R$ 是整环，而 $b\ge2$ 不是 $R$ 的特征的幂，这当且仅当 $p=0$，或 $p=cz^v$ 且 $c^{b-1}=1$。若 $R$ 的特征是素数 $l$，则对每个 $e\ge0$，$F_p$ 在 $l^e$ 上精确，当且仅当每个系数都满足 $p_u^{\,l^e}=p_u$。
3. **直线上的两符号规则**（$d=1$，$A=\{0,1\}$）：每条局部规则 $F$ 恰属下列四种之一。（甲）$S(F)$ 是全体正整数，这当且仅当 $F$ 是常值规则，或在一个固定的非空有限整数区间 $K$ 上取最大值 $\max_{u\in K}x(v+u)$ 或最小值 $\min_{u\in K}x(v+u)$，单点区间即平移；（乙）$S(F)$ 是全体正奇数，这当且仅当 $F$ 是平移后把 $0$ 与 $1$ 对调；（丙）$S(F)$ 是某个整数 $g\ge2$ 的全部幂 $g^k$（$k\ge0$）；（丁）$S(F)=\{1\}$。
4. **任意的映射**：$A$ 是任意的符号集，$F$ 是图案到图案的任意映射，不必是局部规则。若 $b\in S(F)$，则对每个整数 $c\ge1$，$bc\in S(F)$ 当且仅当 $c\in S(F)$。$S(F)$ 要么是 $\{1\}$，要么是某个整数 $g\ge2$ 的全部幂，要么含有两个**乘法无关**的整数 $\alpha,\beta\ge2$，即 $\alpha^m=\beta^n$（$m,n\ge0$）只在 $m=n=0$ 时成立。
:::

::: proof
第 1 款只需看一格，因为 $F_N$ 与平移、并集都交换。取 $X=\{0\}$，精确化为 $N^{(b)}+B_b=bN+B_b$，其中 $B_b=\{0,\dots,b-1\}^d$，$N^{(b)}$ 是 $b$ 个 $N$ 相加。设 $n,m\in N$，则 $(b-1)n+m+B_b$ 含于左边，它碰到的每个块 $bn'+B_b$ 都有 $n'\in N$。这就是说，在每根轴上把 $m$ 与 $n$ 的坐标差除以 $b$，向上或向下取整随意，从 $n$ 走到的点仍在 $N$ 中。反复细分，$n$ 与 $m$ 之间的整个盒都在 $N$ 中，其中有每根轴都取较小坐标的角，也有每根轴都取较大坐标的角。任取 $N$ 的有限个点，逐个并进来，由各坐标最小值组成的角与由各坐标最大值组成的角都属于 $N$，两角之间的盒因此也属于 $N$。所以 $N$ 的点在每根轴上的坐标连成一个区间，非空的 $N$ 就是这些区间的乘积。反过来，设 $N$ 是盒，在某根轴上是从 $\lambda$ 到 $\mu$ 的区间，端点可以是无穷，则等式两边在这根轴上都是从 $b\lambda$ 到 $b\mu+b-1$ 的区间。与平移、并集交换的 $F$ 就是 $N=F(\{0\})$ 的 $F_N$，对称的盒装进 $\{-1,0,1\}^d$ 只有所列的几个。

第 2 款把图案写成形式和 $\sum_v x(v)z^v$，规则就是乘以 $p(z)$，走 $b$ 步就是乘以 $p(z)^b$。放大把每个 $z^v$ 换成 $z^{bv}$，再乘以 $\sum_{c\in B_b}z^c$，这个因子两边相同，可以约去，剩下 $p(z)^b=p(z^b)$。特征为素数 $l$ 时 $(s+t)^l=s^l+t^l$，所以 $p(z)^{l^e}$ 的系数是各 $p_u^{\,l^e}$，逐项比较即可。整环中 $b$ 不是特征的幂时，至少有两项的 $p$ 总使 $p(z)^b$ 留下多余的项。例如 $(1+z)^3=1+z+z^2+z^3$ 在模 $2$ 下不等于 $1+z^3$。

第 4 款来自 $\mathsf{Inflate}_b\circ\mathsf{Inflate}_c=\mathsf{Inflate}_{bc}$ 与 $\mathsf{Inflate}_b$ 的单射性。第 3 款里，若 $S(F)$ 含有两个乘法无关的数，由于 $S(F)$ 对乘法封闭，其中就有比值任意接近 $1$ 的两个边长 $b<b'$。多走的 $b'-b$ 步远少于块的边长，块与块的交界来不及互相影响，只剩（甲）（乙）两类规则（[`window_or_complement_of_multIndep`](lean:D5/S1/Dynamics/Symbolic/BlockInflation/LineClassification.window_or_complement_of_multIndep)）。若没有这样两个数，第 4 款就给出（丙）或（丁）。完整证明由 Lean 内核检查。
:::

由第 1 款，$d\ge2$ 时点亮 $2d$ 个面邻的步（$d=3$ 即六邻域步）无论含不含自身，对每个 $b\ge2$ 都不精确，因为这两个邻域都不是盒（`手工推导`）。在第 2 款里取 $R=\mathbb{Z}/2$，得到模 $2$ 相加的规则 $(Fx)(v)=\sum_{n\in N}x(v-n)\bmod 2$，$N\subset\mathbb{Z}^d$ 有限；若 $N$ 至少有两个元素，则 $S(F)=\{2^k:k\ge0\}$（`手工推导`）。

第 3 款的（丙）还可以说得更准：$g$ 必是 $2$ 的幂 $2^{h}$（整数 $h\ge1$），每个 $h\ge1$ 都出现（`手工推导`）。所以只要在一个不是 $2$ 的幂的边长 $b\ge2$ 上精确，$F$ 就属于（甲）或（乙）：在一个奇数 $b\ge3$ 上精确的规则在一切奇数边长上精确，在一个不是 $2$ 的幂的偶数上精确的规则在一切边长上精确。这一步的论证较长，放在[附录 S.20](appendix-s-s20-scale-exact-sides.md#sec-appendix-s-20)：在一个不是 $2$ 的幂的边长上精确，先定出规则在至多有一对相邻不等格的窗口上的值，再定出其余窗口上的值，规则只能是常值、平移、对调平移、区间最大值或区间最小值。每个 $g=2^{h}$ 所用的规则与证明也在该附录。

在平面上取 $b=2$ 手算一遍。从一格出发，十字步（自身加四个边邻）走一步得 $5$ 格，放大为 $20$ 格；先放大成 $2\times2$ 块再走两步，各行却有 $2+4+6+6+4+2=24$ 格，多出四个斜角。国王步走一步得 $3\times3$ 格，放大为 $36$ 格；先放大再走两步得 $6\times6=36$ 格，逐格相同。第 3 款也可以数出来：直线上窗口为四格的规则共 $2^{16}=65536$ 条，在一切 $b$ 上精确的恰有 $18$ 条，即 $2$ 条常值、$4$ 条平移、$6$ 条区间最大值与 $6$ 条区间最小值。

对本节的塔，这划出一条界线。式 (39.16.2) 只比较哪些块全满，而且靠的是每轴只有两块；每轴三块起，$b=2$ 时连这个读数也会出错（[§38.48.2](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md#sec-ch38-48-2)）。要使没有边界的格点上细图总是放大的粗图，六邻域步做不到；第 1 款里半径为 $1$ 的对称步中，非平凡而做得到的只有国王步。国王步从一格长出的是立方体，不是球，所以精确的尺度律并不带来各向同性。层间比例 $2$ 的地位也因规则而异：点亮邻域的步只要在一个 $b\ge2$ 上精确，就在一切边长上精确；模 $2$ 相加、至少两格的规则只认 $2$ 的幂。

$d\ge2$ 时还没有全部规则的分类（`OPEN`），但精确边长的集合比直线上多得多（[附录 S.21](appendix-s-s21-plane-exact-sides.md#sec-appendix-s-21)）。平面上把格 $(u,v)$ 的新值取为 $\max_{0\le i\le h}\min_{0\le j\le1}x(u+i,v+j)$ 的规则（整数 $h\ge1$）在一切边长上精确，它既不是在有限个格上取最大值，也不是取最小值，不同的 $h$ 给出不同的规则（[`maxMinRule_exact`](lean:D5/S1/Dynamics/Symbolic/BlockInflation/MaxMinRules.maxMinRule_exact)，`LEAN ✓`）。另外有如下结论（`手工推导`，附录 S.21）：对每个整数 $n\ge2$ 与模 $n$ 可逆剩余类乘法群的每个子群 $H$，有一条单调的两符号规则，恰在满足 $b\bmod n\in H$ 的边长 $b$ 上精确，例如恰在奇数边长上精确的规则，或恰在 $b\equiv1\pmod 3$ 的边长上精确的规则。直线上的两符号规则中，$b\equiv1\pmod 3$ 这样的集合不出现，恰在奇数边长上精确的规则也都不单调。（丙）中每个 $g=2^{h}$ 都出现（`手工推导`，附录 S.20）。$g=2$ 的例子有直线上的规则 $x(v)+x(v-1)\bmod2$，也有不是模 $2$ 相加的，如窗口为四格、恰有一对相邻格不相等时取 $1$ 的规则。$h\ge3$ 时可取窗口为 $2^{h}$ 格的如下规则：窗口里不相等的相邻格对有奇数个时取 $1$，其余取 $0$，但恰有两对相等、且这两对的位置之差模 $2^{h}-1$ 同余于 $\pm1$ 时也取 $0$。$g=4$ 有窗口为十六格的同类规则（`手工推导`）；另有窗口为八格的规则，而窗口不超过六格时 $g=4$ 不出现（这两条是计算机辅助的证明，附录 S.20）。符号多于两个时结论不同：三个符号时 $g=3$ 出现，四个符号时 $g=4$ 出现（附录 S.20）。

恒等式 $p(z)^b=p(z^b)$ 见 J.-P. Allouche、F. von Haeseler、H.-O. Peitgen 与 G. Skordev（*Linear cellular automata, finite automata and Pascal's triangle*, *Discrete Appl. Math.* 66, 1–22, 1996，[doi:10.1016/0166-218X(94)00132-W](https://doi.org/10.1016/0166-218X%2894%2900132-W)，`文献结果`）。N. Israeli 与 N. Goldenfeld（*Computational Irreducibility and the Predictability of Complex Physical Systems*, *Phys. Rev. Lett.* 92, 074105, 2004，[doi:10.1103/PhysRevLett.92.074105](https://doi.org/10.1103/PhysRevLett.92.074105)）研究的是另一种条件，即块到格的投影对一切细图都与演化交换。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0ab82a666c980fa3853a891bb6425b6e54c7fcc3/experiments/quantum-geometry/ch39-structure-theorems/exact-block-scale-laws.md)

上面说的精确，只考察起始时由全亮或全暗的块拼成的细图。起始的细图可以任意时，要问的是：哪些细层规则经占据读出后，仍给出一条确定的粗层规则？先看线性规则。

::: {.theorem #thm-ch39-existential-octant-linear-descent lean="D5/S3/ConceptDynamics/Sufficiency/BlockOccupancyDescent.descends_iff_zero_or_invertible_copy" title="存在占据读出下线性变换的下降条件"}
设 $I$ 为有限指标集，$V=\mathbb{F}_2^m$ 且 $m\ge 2$。对 $x\in V^I$，定义 $P(x)_j=[x_j\ne 0]$。线性映射 $T:V^I\to V^I$ 存在粗粒映射 $g:\{0,1\}^I\to\{0,1\}^I$ 使 $P\circ T=g\circ P$，当且仅当每个输出块 $j$ 恒为零，或存在一个输入块 $i$ 和与 $x$ 无关的可逆线性映射 $L_j:V\to V$，使 $(Tx)_j=L_j(x_i)$。此结论包括奇异映射 $T$ 与空指标集。
:::

::: {.proof}
固定一个输出块，把输入限制在一个块。所有非零输入的占据读数相同，因此该限制或者把所有非零向量都送到零，或者都送到非零。在后一情形，有限维性使该限制可逆。若有两个可逆限制，就能在同一对块内取两组占据读数相同的输入，使两项在一组中抵消、在另一组中留下非零输出。因此一个能下降的输出块至多取决于一个输入块。反之，零行给出恒零比特，可逆复制给出相应的输入占据比特。
:::

在式 (39.16.1) 中，每个卦限掩码选取八个体素，故存在占据读出对应 $|I|=8$、$m=8$。经此读出下降的单步二元线性变换，不能在一个输出块内合并多个卦限。块宽为 $m=1$ 时，占据读出为双射，故 $(x_1,x_2)\mapsto(x_1+x_2,0)$ 仍能下降，且首行合并两个输入。投影塔和式 (39.16.2) 的配对状态对易使用 $\mathsf{Coarsen}_{\forall}$。下文给出投影塔所用全称占据读出的分类。

::: {.theorem #thm-ch39-full-octant-linear-descent lean="D5/S3/ConceptDynamics/Sufficiency/FullBlockOccupancyDescent.descends_iff_avoids_target_or_invertible_copy" title="全称占据读出下线性变换的下降条件"}
设 $I$ 为有限指标集，$V=\mathbb{F}_2^m$、$m\ge2$，并固定 $a\in V$、$a\ne0$。定义 $U_a(x)_j=[x_j=a]$。线性映射 $T:V^I\to V^I$ 存在粗粒映射 $g:\{0,1\}^I\to\{0,1\}^I$ 使 $U_a\circ T=g\circ U_a$，当且仅当每个输出块 $j$ 满足下述二者之一。或者对一切 $x$ 有 $(Tx)_j\ne a$，或者存在固定的输入块 $i$ 与可逆线性映射 $L_j:V\to V$，使 $L_j(a)=a$ 且对一切 $x$ 有 $(Tx)_j=L_j(x_i)$。此结论包括奇异更新与空指标集。
:::

::: {.proof}
考虑使某个输出块达到 $a$ 的输入状态。若一个输入块不等于 $a$，则令该块遍取所有非目标值仍保持读数不变。块宽至少为二时，每个向量都可写成两个非目标向量的差，故该输出行对这一输入块的线性限制为零。每个非零限制都是单射，因为非零核增量会产生一个仍达到 $a$、却在该块取非目标值的状态。两个可逆限制则允许互相抵消的增量，产生同样的矛盾。有限性使所有单块限制决定整行，唯一的活跃限制固定 $a$。反之，始终避开 $a$ 的行给出恒零比特，固定 $a$ 的可逆复制给出相应输入比特。
:::

对式 (39.16.1) 的全称占据读出，取 $a=(1,\ldots,1)$ 且 $|I|=m=8$。线性混合可以发生在像不包含 $a$ 的输出行，其粗粒占据比特始终为零，即使细粒输出块非零。能够达到全满的输出行，其粗粒读数必须复制某一个输入卦限的全满比特。结合[存在占据分类](#thm-ch39-existential-octant-linear-descent)，这就给出了两种卦限读出各自施加的精确限制。结论适用于有限占据载体上指定的线性细粒变换，进一步施加立方对称与块局部性，会限制诱导的粗粒映射。

把体素坐标写成 $2j+u$，其中 $j,u\in\{0,1\}^3$ 分别表示卦限及其内部位置。立方体的保定向旋转为行列式 $+1$ 的带符号坐标置换。单轴反转满足 $3-(2j_k+u_k)=2(1-j_k)+(1-u_k)$，故相同的带符号置换同时作用于这两个三元组。两种占据读出均与此坐标重排对易。

::: {.theorem #thm-ch39-cubic-linear-octant-maps lean="D5/S3/ConceptDynamics/Sufficiency/CubicOctantCoarseMaps.realizable_iff" title="立方对称与块局部粗粒映射的精确分类"}
任选卦限读出 $Q=\mathsf{Coarsen}_{\exists}$ 或 $Q=\mathsf{Coarsen}_{\forall}$。对 $r\in\mathbb N$，要求二元线性细粒映射 $T$ 的每个输出块仅依赖于距该输出卦限的 Hamming 距离不超过 $r$ 的输入块。若 $T$ 与全部保定向立方旋转对易，并在任意输入上满足 $Q\circ T=g\circ Q$，则可实现的粗粒映射 $g$ 恰为恒零映射、恒等映射，以及当 $r\ge3$ 时的对跖拉回 $g(b)_j=b_{\bar j}$，其中 $\bar j=(1-j_k)_{k=1}^3$。
:::

::: {.proof}
均匀膨胀是两种读出的截面，因此细粒旋转等变性与下降条件共同推出粗粒旋转等变性。由前两条分类，每个粗粒行恒为零或复制某个输入坐标。保定向旋转在八个卦限上传递作用；固定 $000$ 的稳定子群包含三轴循环置换，其不动卦限恰为 $000$ 与 $111$。等变性迫使 $000$ 处的复制指标为该稳定子群的不动点。沿旋转传递就得到每个卦限上的恒等复制或对跖拉回；若某一行为零，则全部粗粒行均为零。对跖卦限相差三位，因此半径小于三时可取两块局部输入一致而所需对跖输出比特相异的细粒状态。恒零与恒等在半径零即可实现。整枚体素砖的中心反演同时作用于 $j\mapsto\bar j$ 与 $u\mapsto\bar u$，与全部保定向旋转对易，在半径三实现对跖情形。完整证明由 Lean 内核检查。
:::

特别地，共面邻接的块半径一（以及半径二）仅允许恒零与恒等。对仅有一个卦限被占据的摘要，式 (39.16.2) 的闭邻域或运算 $\mathsf{stepCube}_8$ 产生四个被占据的卦限。恒零产生零个，恒等与对跖拉回均产生一个。因此，对任意卦限 Hamming 半径，与全部保定向旋转对易的二元线性细粒规则均无法在全部输入构型上通过任一种占据读出实现该非线性粗粒更新。定理分类的是诱导摘要；全称读出下像不包含全满块的行仍容许不可见的细粒混合。此处局部半径按卦限 Hamming 距离度量。有限体素上的局部实现问题可借助另一类细粒规则求解。

对于非线性实现，改用实际体素坐标下的局部性。设 $X=\{0,1,2,3\}^3$，$B_j$ 为第 $j$ 个卦限的八个体素，定义 $U(x)_j=[\forall q\in B_j,\ x_q=1]$，所需粗粒规则为 $G(b)_j=\bigvee_{d_H(i,j)\le1}b_i$。对体素 $p\in B_j$，细粒规则 $T$ 必须仅凭 $N_r(p)=\{q\in X:d_1(p,q)\le r\}$ 中的输入计算 $(Tx)_p$，其中 $d_1$ 为实际体素坐标的 Manhattan 距离。

::: {.theorem #thm-ch39-nonlinear-octant-voxel-radius lean="D5/S3/ConceptDynamics/Sufficiency/NonlinearOctantLocality.radius_iff" title="精确非线性下降的最小体素局部半径"}
对每个自然数半径 $r$，存在局部于各集合 $N_r(p)$ 的确定性布尔细粒规则，使任意输入 $x\in\{0,1\}^X$ 均满足 $U\circ T=G\circ U$，当且仅当 $r\ge4$。
:::

::: {.proof}
[通用局部实现判据](lean:D5/S3/ConceptDynamics/Sufficiency/NonlinearOctantLocality.realizes_iff) 表明，对与全部参与输入块相交的任意孔位集合，须存在同一个输出体素能够在每个参与块中看到孔位。只要某参与块的可见部分完全被占据，局部输出比特就必须为真，因为不可见的部分可以补成全满块。因此粗粒输出需要为零时，某个输出体素必须看到每个参与块未填满的证据。反之，若满足该判据，把输出比特置真当且仅当某个参与块没有可见孔位，就可实现所需粗粒规则。

对目标 $B_{000}$，在每个参与块中选一个孔位，其中正 $x$ 与正 $y$ 邻接块分别选 $(3,0,0)$ 与 $(0,3,1)$。它们的 Manhattan 距离为七，由三角不等式，半径三的球无法同时看到这两个孔位。半径四时，内角体素 $(1,1,1)$ 到自身及三个共面邻接块的全部体素距离均不超过 $2+1+1=4$。通过坐标轴反射，此结论适用于全部目标卦限。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ch39-nonlinear-octant-canonical-rule lean="D5/S3/ConceptDynamics/Sufficiency/NonlinearOctantLocality.canonical_rule" title="达到半径四的单调旋转等变更新"}
对每个 $r\ge4$，定义

$$
(T_r x)_p=\bigvee_{d_H(i,j)\le1}\;\bigwedge_{q\in B_i\cap N_r(p)}x_q,
\qquad p\in B_j.
$$

则 $T_r$ 具有体素局部半径 $r$，且满足 $U\circ T_r=G\circ U$。它对输入比特单调，固定全零与全一状态，并与立方体所有带符号坐标置换（含保定向旋转）对易。
:::

::: {.proof}
局部观测判据给出局部性与严格对易。公式中的正布尔测试均单调。对于任意输出体素和参与块，只需在可能跨越卦限边界的一个坐标上取该块内最近的值，即可在 Manhattan 距离二以内找到该块的体素。因此 $r\ge4$ 时每个可见部分均非空，全零输入输出全零，全一输入输出全一。带符号坐标置换保持距离、块划分及共面邻接关系，对公式中的各项作重排，故与同一规则对易。完整证明由 Lean 内核检查。
:::

半径四由两个孔位逼出来：半径三的球无法同时看到它们。换一个维数、换一种块宽，两个孔位还够用吗？

::: {.remark #rem-ch39-block-update-radius title="任意维数与块宽下每格要看多远"}
设 $d\ge2$、$n\ge1$。把立方体 $X=\{0,\ldots,2n-1\}^d$ 沿每根轴在 $n$ 处切开，得到 $2^d$ 个边长为 $n$ 的块，每块恰有 $d$ 个共面邻接块。各格全为 $1$ 的块称为满。要求 $\{0,1\}^X$ 上的一条更新规则对任意输入都做到：更新后一块为满，当且仅当更新前它自己或它的某个邻接块为满；并且每格的新值只取决于与它的 Manhattan 距离不超过 $r$ 的格，各格所用的规则可以不同。记 $r(n,d)$ 为能做到的最小 $r$，并令

$$
P=\left\lceil\frac{(d+2)(n-1)}{2}\right\rceil+1 .
$$

1. 总有 $r(n,d)\ge P$（[`pairBound_le_localityRadius`](lean:D5/S3/ConceptDynamics/Sufficiency/OrthantLocalityBounds.pairBound_le_localityRadius)），等号成立当且仅当 $n$ 为奇数或 $d\in\{2,3,5\}$（[`localityRadius_eq_pairBound_iff`](lean:D5/S3/ConceptDynamics/Sufficiency/OrthantLocalityValues.localityRadius_eq_pairBound_iff)）。
2. 设 $n$ 为偶数，$d=2,3,4,5,6,7,8,9,12$，并依次取 $\delta=0,1,2,1,2,3,2,3,4$，则 $r(n,d)=\frac{(d+2)(n-1)+\delta}{2}+1$（[`localityRadius_even_values`](lean:D5/S3/ConceptDynamics/Sufficiency/OrthantLocalityValues.localityRadius_even_values)）。
3. 设 $n$ 为偶数，$d\ge3$，则

$$
\frac14\sqrt{d-3}\;\le\;r(n,d)-\frac{(d+2)(n-1)}{2}-1\;\le\;3\sqrt{d+1}+\frac12 .
$$

这两个界是`手工推导`，上界用到 J. Spencer 的定理（`文献结果`，出处见下文）。超出 $P$ 的部分没有上限，这一点由 Lean 内核验证：$n$ 为偶数而 $d\ge2\cdot4^B$ 时，$r(n,d)\ge P+B$（[`localityRadius_sub_pairBound`](lean:D5/S3/ConceptDynamics/Sufficiency/OrthantLocalityValues.localityRadius_sub_pairBound)）。
:::

体素砖是 $n=2$、$d=3$ 的情形，那里 $P=4$；$d=3$ 而块宽任意时，就是 [@thm-ch38-wide-octant-voxel-radius]。由局部实现判据，问题化为摆孔位：在目标块与它的每个邻接块中各放一个孔位，$r(n,d)$ 是使目标块中总有一格能看到全部孔位的最小半径（[`realizable_iff_holeRadius`](lean:D5/S3/ConceptDynamics/Sufficiency/OrthantLocality.realizable_iff_holeRadius)，[`holeRadius_iff_localityRadius_le`](lean:D5/S3/ConceptDynamics/Sufficiency/OrthantLocality.holeRadius_iff_localityRadius_le)）。两个孔位至多相距 $(d+2)(n-1)+2$，由三角不等式得到 $P$；无论怎样摆，两个孔位也逼不出比 $P$ 更大的半径。$n$ 为奇数时，目标块的中心格到每个孔位的距离都不超过 $P$。$n$ 为偶数时没有中心格，每个坐标离中心都差半个奇数。把孔位放在邻接块离目标块最远一面的角上，它就给这 $d$ 个偏差配上一组正负号，到该格的距离等于 $\frac{(d+2)(n-1)}{2}+1$ 加上这个带符号的和。符号由摆孔位的一方挑选。在第 2 条的各个维数里，总能挑得使目标块的每一格都至少有一个和不小于 $\delta/2$；更大的数就保证不了（[`delta_isGreatest`](lean:D5/S3/ConceptDynamics/Sufficiency/OrthantLocalityBounds.delta_isGreatest)，[`delta_values`](lean:D5/S3/ConceptDynamics/Sufficiency/OrthantLocalityValues.delta_values)）。

取 $d=4$、$n=2$，这时 $P=4$。在目标块 $\{0,1\}^4$ 的四个邻接块中放孔位 $(3,0,1,0)$、$(1,3,0,1)$、$(0,0,3,0)$、$(0,1,0,3)$。对目标块中的格 $p$ 令 $s_k=2p_k-1$，$u=-s_1$，$v=s_2-s_3+s_4$，则四个距离依次为 $4+\frac{u+v}{2}$、$4+\frac{u-v}{2}$、$4-\frac{u-v}{2}$、$4-\frac{u+v}{2}$，最大的是 $4+\frac12(\lvert u\rvert+\lvert v\rvert)$。$u$ 与 $v$ 都是奇数，所以它至少是 $5$。其中任意两个孔位，却总有一格离二者都不超过 $4$。这里两个孔位不够，答案是 $r(2,4)=5$。

所以 $4$ 不是三维独有的常数，而是公式的一个值。$n$ 为偶数时，$d=10,11,14$ 的值还可由已发表的覆盖码界得出，第一个未定的维数是 $13$（`OPEN`）。这些界见 G. Kéri 与 P. R. J. Östergård（*On the minimum size of binary codes with length 2R+4 and covering radius R*, *Des. Codes Cryptogr.* 48, 165–169, 2008，[doi:10.1007/s10623-007-9156-4](https://doi.org/10.1007/s10623-007-9156-4)）和 G. Kéri 的表（[*Tables for bounds on covering codes*](https://old.sztaki.hu/~keri/codes/index.htm)）。$d=8$ 的上界归结为：任取 $\{0,1\}^8$ 中的八个字与一个字 $\sigma$，总有一个异于 $\sigma$ 的字，与这八个字的汉明距离都不小于 $3$（[`result`](lean:D5/S3/Combinatorics/Hamming/EightWordPuncturedCover.result)）；它也可由 U. Blass 与 S. Litsyn（*The smallest covering code of length 8 and radius 2 has 12 words*, *Ars Combin.* 52, 309–318, 1999）推出，第 3 条的上界用到 J. Spencer（*Six standard deviations suffice*, *Trans. Amer. Math. Soc.* 289, 679–706, 1985，[doi:10.1090/S0002-9947-1985-0784009-0](https://doi.org/10.1090/S0002-9947-1985-0784009-0)）。这四处引用均为`文献结果`。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/d388cc9a45f8e5062645c1eb0f21078fa44adc3f/experiments/quantum-geometry/ch39-structure-theorems/coarse-update-voxel-radius.md)

回到 $4\times4\times4$ 的砖，半径四的两条定理给出单枚无障碍有限体素砖上任意状态的对易条件。式 (39.16.2) 的半径二扩张只需在配对状态的较小输入域上对易，半径四的构造则采用另一非线性更新规则，未推出已有扩张算子在两拍内实现该规则。跨砖传输与连续动力学极限仍属开放问题。

---

## 39.16.2 经典时空几何切片（广义相对论类比）：粗糙度静质量代理、离散高斯—泊松裂项通量 `30 = 30` 与固有时钟慢相位倾角代理 {#sec-ch39-46-2}

为衔接有理射影圆与对径视界闭合、圆周双覆叠无连续全局截面与四元数克莱因环路升降、狄拉克 $\mathrm{Cl}(1,3)$ 十六基矩阵与帕蒂—萨拉姆 $8 + 8 = 16$ 手征计数、八模态 $64\times 64 = 4096$ 满秩崔矩阵、完备记录捏合幂等与相干亏损、$64$ 帧 `[1, 21, 42]` 域次直方图、递归自槽页表回根及划分商拓扑分解，我们将本版锁文件所钉十四项通用冻结声明（具有锁文件认证的**组级**绿色 **`LEAN ✓`** 徽章——按组级渲染为 `LEAN ✓ · 依赖公理`，各条声明自身的公理以书末的形式化验证账本为准）**并列引作全书结构基线参照**：

::: {.theorem #thm-ch39-nested-cayley-klein-vierbein-anchors title="有理凯莱单位圆与对径闭合；圆周双覆叠无连续全局截面与克莱因环路四元数升降及符号不变性；狄拉克 Cl(1,3) 十六个复线性无关基矩阵与帕蒂—萨拉姆 8+8=16 标签分解；以及八通道 64×64 崔矩阵、记录捏合幂等与相干亏损、64 帧 [1,21,42] 直方图、递归页表回根与划分商分解（通用结构基线组）" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section,D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_iff,D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_sign_invariant,D5/S3/Geometry/Lorentz/DiracCliffordSpinors4D.clifford16_components,D5/S3/Geometry/Lorentz/DiracCliffordSpinors4D.clifford16_linearIndependent,D5/S3/Quantum/Gauge/PatiSalamUnification4D.ps16_left_right_dims,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
在本版锁文件解析出的提交所钉冻结声明集中，以下并列引作全书结构基线参照的十四项数学定理按四组主题分列，在各自显式前提下同时成立：

1. **有理凯莱射影单位圆与对径视界闭合**（[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）：对任意非零整参数对 $(p, q) \neq (0, 0)$，$\operatorname{cayleyX}(p,q)^2 + \operatorname{cayleyY}(p,q)^2 \approx 1$；对 $p \neq 0$，对径点 $(p, 0)$ 满足 $\kappa \approx 0$、$\operatorname{spread} \approx 1$、$\operatorname{cayleyX}(p,0) \approx -1$ 且 $\operatorname{cayleyY}(p,0) \approx 0$；
2. **圆周双覆叠无连续全局截面与克莱因环路单位四元数双值升降判据及符号不变性**（[`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section)、[`loop_iff`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_iff)、[`loop_sign_invariant`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_sign_invariant)）：在圆周 $\mathrm{Circle}$ 上，平方双覆叠 $z \mapsto z^2$ 不存在连续全局截面（$\neg\exists s : \mathrm{Circle} \to \mathrm{Circle},\; \mathrm{Continuous}\;s \land \forall z,\; (s(z))^2 = z$）；在实单位四元数群 $U = \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 上，$(\forall q \in U,\; \operatorname{loopWord}(x,y,u,v,q) = \operatorname{liftSign}(\mathrm{neg}, q)) \iff (xvx^{-1} = u^{-1} \lor xvx^{-1} = -u^{-1}) \land (xy)u(xy)^{-1}u^{-1} = \operatorname{liftSign}(\mathrm{neg}, 1)$，且 $\operatorname{loopWord}$ 对代表元 $x, u$ 的独立正负翻号严格不变；
3. **狄拉克时空克利福德代数 $\mathrm{Cl}(1,3)$ 十六个基矩阵在 $\mathbb{C}$ 上线性无关与帕蒂—萨拉姆 $8 + 8 = 16$ 手征标签计数**（[`clifford16_components`](lean:D5/S3/Geometry/Lorentz/DiracCliffordSpinors4D.clifford16_components)、[`clifford16_linearIndependent`](lean:D5/S3/Geometry/Lorentz/DiracCliffordSpinors4D.clifford16_linearIndependent)、[`ps16_left_right_dims`](lean:D5/S3/Quantum/Gauge/PatiSalamUnification4D.ps16_left_right_dims)）：四维闵氏时空狄拉克代数按阶数分解为 $1 + 4 + 6 + 4 + 1 = 16$ 个基矩阵且在 $\mathbb{C}$ 上线性无关；单代帕蒂—萨拉姆左右手有限标签集的元素数为 $8_{\mathrm{L}} + 8_{\mathrm{R}} = 16$；
4. **八通道 $64\times 64 = 4096$ 满秩崔矩阵、记录捏合幂等与相干亏损、$64$ 帧 `[1, 21, 42]` 直方图、递归页表回根与划分商分解**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)、[`frame_shortestBoundary_field_histogram`](lean:D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram)、[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：$M_8(\mathbb{C})$ 上计算基接沃尔什未读捏合具秩 $64$ 崔矩阵 $J = \frac{1}{8}\mathbf{I}_{64}$（$4096$ 元）；有限完备记录捏合严格幂等且 $2\times 2$ 计算基对角捏合丢弃 $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$；$64$ 三角四元数帧的最小面域在扩张次 `(1, 2, 4)` 上的计数为 `[1, 21, 42]`；当根页表将自指槽位映回自身时，沿该自指槽位的任意有限深度遍历均回到根页表；且在任意非空定义域 $X$ 上目标映射经读出分解等价于划分拓扑至离散拓扑连续。
:::

::: proof
第 1 款展开二平方恒等式与对径有理比；第 2 款结合圆周双覆叠无连续全局截面与四元数双侧共轭符号相消；第 3 款以迹正交性证 $16$ 枚伽马基矩阵在 $\mathbb{C}$ 上线性无关并核对左右手有限标签数；第 4 款结合 $|W_{ij}|^2 = \frac{1}{8}$、投影幂等、$64$ 帧面域枚举、深度归纳与离散单点原像开性证毕。完整证明由 Lean 内核检查。
:::

当宏观观察者仅读取跨尺度粗粒化后的 `256` 态（`8`-bit）卦限占据摘要 $\mathbb{B}^{\mathcal{B}_1} \cong \mathbb{B}^8$（由基数 $\operatorname{card}(\mathcal{B}_1) = 8$ 的单尺度空间索引集 $\mathcal{B}_1 = \mathcal{T}_3(\mathbb{B})$ 索引）而隐去子原胞内部占据细节时，嵌套原胞宇宙在宏观切片上呈现为一套**经典相对论引力与场几何类比描述**（粗糙度位计数、预设测试势上的三维格点高斯—格林散度裂项恒等式与直线行差分渡越拍数属 **`手工推导` / `NUM`**；雷杰离散曲率与奥斯特罗格拉茨基高阶导数不稳定性理论属 **`文献结果`**；粗糙度静质量代理与带宽有界固有时钟慢／惠更斯相位倾角折射代理属 **`MODEL`**）：

1. **一阶一点两线迹守恒场与二阶幂零射流截断（分句分层标注：`手工推导` / `NUM` + `LEAN ✓ · 无公理` + `MODEL` / `文献结果`）**：
   在每一宏观格点的 `8` 元空间卦限索引集 $\mathcal{B}_1 = \mathcal{T}_3(\mathbb{B})$（$\operatorname{card}(\mathcal{B}_1) = 8$，承载 `256` 态占据摘要寄存器 $\mathbb{B}^{\mathcal{B}_1} \cong \mathbb{B}^8$）上，沿任意有理单位视线 $\mathbf{n} \in S^2(\mathbb{Q})$（$\lVert\mathbf{n}\rVert^2 = 1$）观测正交三轴时，横向投影屏双线总迹 $\mathcal{L}(\mathbf{n}) = 3 - \lVert\mathbf{n}\rVert^2 = 2$ 与纵向源点迹 $\mathcal{P}(\mathbf{n}) = \lVert\mathbf{n}\rVert^2 = 1$ 恒满足旋转不变守恒 $\mathcal{L}(\mathbf{n}) + \mathcal{P}(\mathbf{n}) = 2 + 1 \equiv \mathbf{3}$（`手工推导` / `NUM`，[§39.15.2](ch39-s45-orthogonal-klein-self-similar-spacetime-geometry-oksg.md#sec-ch39-45-2) 式 39.15.3）；在代数与单纯形层面，有理二阶射流商环 $\mathbb{Q}[\eta]/(\eta^3)$ 的三次步幂零 $\eta^3 \equiv 0$（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）与两步单纯上边缘幂零 $d_1 \circ d_0 = 0$ 及 $d_2 \circ d_1 = 0$（[`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)，分别对偶于链边缘幂零 $\partial_1 \circ \partial_2 = 0$ 与 $\partial_2 \circ \partial_3 = 0$）构成 **`LEAN ✓ · 无公理`** 形式锚点；而物理公设 $a_0 + a_1\eta + a_2\eta^2$（位置 $a_0$、联络 $a_1\eta$、曲率 $a_2\eta^2$，在 $\eta^3 = 0$ 处截断）对应至多二阶的动力学场运动方程——从而免于非退化二阶导数拉格朗日量如 $L = \frac{1}{2}\ddot{q}^2$ 导出四阶动力学时仍会触发的高阶奥斯特罗格拉茨基不稳定性（Ostrogradsky 1850，**`文献结果`**）——则属显式的 **`MODEL`** 物理诠释。

2. **线性 `12 = 3 + 9` 零空间与非线性子卦限粗糙度质量代理 $\rho_{\mathrm{null}}(w)$ 的严格区分（`手工推导` / `NUM` + `MODEL`）**：
   在代数上必须将**$\mathbb{F}_2$-线性投影零空间**与**单枚 `64`-bit 子原胞上的非线性粗粒化粗糙度**严格区分开来：
   - 在三阶喉复形 $\mathcal{B}_3 \cong \mathbb{F}_2^{12}$ 上，$\mathbf{OKSG}$ 的纯连线宏观右投影 $\pi_{\mathrm{macro}} : \mathbb{F}_2^{12} \twoheadrightarrow \mathbb{F}_2^3$ 是严格的 $\mathbb{F}_2$-线性满射，满足秩—零度定理 $\dim 12 = \operatorname{rank} 3 + \operatorname{nullity} 9$，每个宏观卦限输出背后折叠着一个含 $2^9 = 512$ 态的 $\mathbb{F}_2$-线性核陪集（[§39.15.3](ch39-s45-orthogonal-klein-self-similar-spacetime-geometry-oksg.md#sec-ch39-45-3) 式 39.15.4）；
   - 相反，式 (39.16.1) 定义的整砖卦限粗粒化映射 $\mathsf{Coarsen}_{\forall}, \mathsf{Coarsen}_{\exists} : \mathrm{u64} \to \mathbb{B}^8$ 是布尔格上的单调合取／析取归约，**并非 $\mathbb{F}_2$-线性映射，其原像纤维亦不构成均匀的 $\mathbb{F}_2$-线性核陪集划分**（除平凡全零单点纤维 $\mathsf{Coarsen}_{\exists}^{-1}(\mathtt{0x00}) = \{\mathtt{0x0}\}$ 外，其余原像纤维对按位异或 $\oplus$ 均不封闭，并非 $\mathbb{F}_2$-线性子空间）！在一枚具体的 `64`-bit 子原胞字 $w \in \mathrm{u64}$ 上，子卦限 $j \in \{0,\dots,7\}$ 发生“部分占据但未均匀填满”（$1 \le \operatorname{popcnt}(w \mathbin{\&} M_{\mathrm{oct}}(j)) \le 7$）当且仅当存在摘要位与全称摘要位分歧，由此定义非线性的**子卦限粗糙度静质量代理（Sub-Octant Roughness Mass Proxy）**：

     $$
     \rho_{\mathrm{null}}(w) \;:=\; \operatorname{popcnt}_{64}\!\bigl(\mathsf{Coarsen}_{\exists}(w) \oplus \mathsf{Coarsen}_{\forall}(w)\bigr) \;\in\; \{0, 1, \dots, 8\}. \tag{39.16.3}
     $$

     在三枚典范见证字上逐位核验：① 均匀真空字 $w_{\mathrm{vac}} = \mathtt{0x0}$（以及全满均匀字 $\mathtt{0xFFFFFFFFFFFFFFFF}$）满足 $\mathsf{Coarsen}_{\exists} = \mathsf{Coarsen}_{\forall}$，故 $\rho_{\mathrm{null}}(\mathtt{0x0}) = \mathbf{0}$；② 双卦限部分占据晕字 $w_{\mathrm{halo}} = \mathtt{0x0000000000000101}$（仅点亮第 $0$ 卦限 `bit 0 = (0,0,0)` 与第 $2$ 卦限 `bit 8 = (0,2,0)`）满足 $\mathsf{Coarsen}_{\exists} = \mathtt{0x05}$ 与 $\mathsf{Coarsen}_{\forall} = \mathtt{0x00}$，故 $\rho_{\mathrm{null}}(w_{\mathrm{halo}}) = \mathbf{2}$；③ 八卦限亚视界内环流核心字 $w_{\mathrm{core}} = \mathtt{0x0000050500000505}$（在全部 $8$ 个子卦限的偶锚点 `{0,2,8,10,32,34,40,42}` 各点亮 $1$ 格）满足 $\mathsf{Coarsen}_{\exists} = \mathtt{0xFF}$ 与 $\mathsf{Coarsen}_{\forall} = \mathtt{0x00}$，故 $\rho_{\mathrm{null}}(w_{\mathrm{core}}) = \mathbf{8}$（`NUM`）。有趣的是，若改按 $\mathbb{F}_2$-线性奇偶折叠 $\mathsf{foldParity} : \mathbb{F}_2^{64} \to \mathbb{F}_2^8$（将 $8$ 个子卦限同相对位模 $2$ 求和）计量折叠抵消的占据位数，在这三枚见证字上亦同步得出 $\operatorname{popcnt}_{64}(w) - \operatorname{popcnt}_8(\mathsf{foldParity}(w)) = \mathbf{0, 2, 8}$（后两字因偶次配对使 `foldParity = 0`，`NUM`）。两种计量并不恒等：只点亮一位的字给出 $\rho_{\mathrm{null}}=1$，奇偶折叠却不丢失占据位。

3. **预设测试势上的三维格点通用高斯—泊松散度裂项恒等式（`30 = 30`，`手工推导` / `NUM`，严格区别于封闭动力学泊松源耦合 `OPEN`）**：
   在母尺度三维整数晶格 $\mathbb{Z}^3$ 上，记每点 $p = (x,y,z)$ 的六面邻集合为 $N_6(p) := \{p \pm \mathbf{e}_x, p \pm \mathbf{e}_y, p \pm \mathbf{e}_z\}$，定义离散六邻域图拉普拉斯算子 $\Delta_6\Phi(p) := \sum_{q \in N_6(p)} (\Phi(q) - \Phi(p))$。对任意有限子集 $V \subset \mathbb{Z}^3$ 及任意标量势 $\Phi : \mathbb{Z}^3 \to \mathbb{Z}$，区域内部相邻格点对 $\{p, q\} \subset V$ 的有向差分项 $(\Phi(q) - \Phi(p)) + (\Phi(p) - \Phi(q)) = 0$ 严格成对裂项相消（与一维单纯闭链零和 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop) 同源），仅剩跨越外向有向边界 $\partial_{\rightarrow}V := \{(p \to q) : p \in V,\; q \in N_6(p)\setminus V\}$ 的法向梯度总通量 $\mathcal{F}_{\partial V}(\Phi)$（若改记正势阱深度 $\Psi := -\Phi$，等价于 $\sum_{v\in V}(-\Delta_6\Psi)(v) = \sum_{(p\to q)\in\partial_{\rightarrow}V}(\Psi(p)-\Psi(q))$）：

   $$
   \sum_{p \in V} \Delta_6\Phi(p) \;\equiv\; \mathcal{F}_{\partial V}(\Phi) \;:=\; \sum_{(p \to q) \in \partial_{\rightarrow}V} \bigl(\Phi(q) - \Phi(p)\bigr). \tag{39.16.4}
   $$

   取以 $c = (1,1,1)$ 为中心的 $7$-格十字星域 $V_\star := \{c\} \cup N_6(c)$（按曼哈顿半径 $r_1(p) := \lvert x-1\rvert + \lvert y-1\rvert + \lvert z-1\rvert \le 1$ 界定；因 $N_6(c)$ 内六点具相同的偶坐标和奇偶性（$x+y+z \in \{2,4\}$，距 $(1,1,1)$ 的 $L^1$ 距离均为奇数 $1$）而彼此不相邻，每个面邻点恰有 $1$ 条向内边连向 $c$ 及 $5$ 条向外边界边通往 $r_1 = 2$，故 $\lvert\partial_{\rightarrow}V_\star\rvert = 6 \times 5 = 30$），我们在两组**预设**整数测试势上例示这一**整数晶格通用散度裂项恒等式**（`NUM`——须诚实指明，式 39.16.4 **并非**由第 4 款预设星域粗糙度廓线 $\rho_{\mathrm{null}}\big\vert_{V_\star} = [8,2,2,2,2,2,2]$ 经封闭动力学泊松源定律导出，后者内部总和为 $8 + 6\times 2 = 20 \neq 30$，将 $\rho_{\mathrm{null}}$ 动态耦合至度规势场的泊松／爱因斯坦源方程在 [@prob-ch39-nested-lorentz-isotropy-einstein-and-born] 中保持 `OPEN`）：
   - **预设测试势 A（核—晕分布源势 $\Phi_A$）**：取 $\Phi_A(p) = -4$（$r_1 = 0$）、$-1$（$r_1 = 1$）、$0$（$r_1 \ge 2$），则中心项 $\Delta_6\Phi_A(c) = 6\times(-1 - (-4)) = \mathbf{18}$，六枚晕格点各具 $\Delta_6\Phi_A(p_1) = (-4 - (-1)) + 5\times(0 - (-1)) = -3 + 5 = \mathbf{2}$，星域内部总和 $18 + 6\times 2 = \mathbf{30}$ 与外向边界总通量 $\mathcal{F}_{\partial V_\star}(\Phi_A) = 6 \times 5 \times (0 - (-1)) = \mathbf{30}$ 分毫不差；
   - **预设测试势 B（调和壳点源势 $\Phi_{\mathrm{harm}}$）**：取 $\Phi_{\mathrm{harm}}(p) = -6$（$r_1 = 0$）、$-1$（$r_1 = 1$）、$0$（$r_1 \ge 2$），则六枚壳格点离散调和 $\Delta_6\Phi_{\mathrm{harm}}(p_1) = (-6 - (-1)) + 5\times(0 - (-1)) = \mathbf{0}$，内部和集中于中心点 $\Delta_6\Phi_{\mathrm{harm}}\big\vert_{V_\star} = \mathbf{[30, 0, 0, 0, 0, 0, 0]}$，裂项恒等式依然严格锁合于 **`30 = 30`**！

   放到整个 $\mathbb{Z}^3$ 上看，两组测试势在星域外还各带一层总量 $-30$ 的负源，即六个 $c\pm2\mathbf{e}_i$ 处各 $-1$、十二个 $c\pm\mathbf{e}_i\pm\mathbf{e}_j$（$i\ne j$）处各 $-2$，因为只在有限多格上非零的势，总源必为零（`手工推导`）。若改以粗糙度廓线 `[8,2,2,2,2,2,2]`（星域外为 $0$）为源，并假设线性律 $\Delta_6\Phi=\rho_{\mathrm{null}}$（`MODEL`），那么只在星域内要求该律、规定星域外 $\Phi=0$ 时，解唯一，中心为 $-2$，六个面邻各为 $-\tfrac23$，不取整数值，通量为 $20$（`手工推导`）。若在整个 $\mathbb{Z}^3$ 上要求该律并要求 $\Phi$ 在远处趋于零，解也唯一，为 $\Phi=2\cdot\mathbf{1}_c-20\,G$，其中 $\mathbf{1}_c$ 在 $c$ 处取 $1$、别处取 $0$，$G$ 是 $-\Delta_6G=\mathbf{1}_c$ 的趋零解，所以除中心一格外，它与强度 $20$ 的单个点源逐格相同（`手工推导`）。记 $\mathbf{x}=p-c$、$r=\lvert\mathbf{x}\rvert$，远处 $\Phi=-\frac{5}{\pi r}-\frac{5}{8\pi r^3}\bigl(\frac{5(x_1^4+x_2^4+x_3^4)}{r^4}-3\bigr)+O(r^{-5})$，首项各向同性，次项带着立方晶格的方向（$G$ 的展开为文献结果，未在本书形式化，见 P.-G. Martinsson 与 G. J. Rodin，*Asymptotic expansions of lattice Green's functions*，*Proc. R. Soc. Lond. A* 458，2609–2622，2002，第 1 节，[doi:10.1098/rspa.2002.0985](https://doi.org/10.1098/rspa.2002.0985)）。

   唯一性的理由是，两解之差在每格等于六邻的平均，所以在绝对值最大的一格，六邻与它同值，沿一条轴推到边界或无穷远，这个值只能是 $0$。含 $20$ 的公式则来自六个面邻点源的势之和等于 $6G-\mathbf{1}_c$，于是 $-8G-2(6G-\mathbf{1}_c)=2\cdot\mathbf{1}_c-20\,G$。

4. **带宽有界固有时钟慢规则与预设直线行惠更斯相位倾角／折射延迟代理（`MODEL` + `手工推导` / `NUM` 见证；弯曲射线动力学演化保持 `OPEN`）**：
   子原胞内部折叠的粗糙度 $\rho_{\mathrm{null}}$ 如何在宏观上类比引力时间膨胀与波前倾角？在恒定信息更新带宽假说（`MODEL`，承接[§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md)）下，设每枚宏观原胞在单次全局更新周期内拥有固定总算力预算 $B = 9$，且每跑一拍局部固有时须支付 `1` 份基准推进开销，再为维持 $\rho_{\mathrm{null}}(w)$ 个非均匀子卦限各付 `1` 份：单周期内能跑满的整拍数，即**局部固有时滴答率**，定义为

   $$
   r_{\tau}(w) \;:=\; \left\lfloor \frac{B}{1 + \rho_{\mathrm{null}}(w)} \right\rfloor \;=\; \left\lfloor \frac{9}{1 + \rho_{\mathrm{null}}(w)} \right\rfloor, \qquad
   \bigl(\Phi_{\tau}(y,1)\bigr)_{y=0}^3 = \mathbf{[30, 16, 30, 36]}, \qquad
   \bigl(T_{\mathrm{tr}}(y,1)\bigr)_{y=0}^3 = \mathbf{[6, 16, 6, 4]}. \tag{39.16.5}
   $$

   将前述三枚子原胞见证字按围绕 $c = (1,1,1)$ 的 $L^1$ 半径布置在 $[0,4)^3$ 宏观块上——远场真空 $r_1 \ge 2$ 置 `0x0`（$\rho = 0 \implies r_\tau = 9/1 = \mathbf{9}$）、邻域晕区 $r_1 = 1$ 置 `0x101`（$\rho = 2 \implies r_\tau = 9/3 = \mathbf{3}$）、物质中心 $r_1 = 0$ 置 `0x0000050500000505`（$\rho = 8 \implies r_\tau = 9/9 = \mathbf{1}$，构成内部和为 `20` 的预设星域粗糙度廓线 `[8,2,2,2,2,2,2]`，三处预算整除均无余数）——沿赤道面 $z = 1$ 上**四条预设直线 `+X` 行路径**（$x \in \{0,1,2,3\}$，$y \in \{0,1,2,3\}$）逐格求值：
   - 沿四格直线路径累计的局部固有时相位 $\Phi_\tau(y,1) = \sum_{x=0}^3 r_\tau(x,y,1)$ 依次为 **`[30, 16, 30, 36]`**（相邻偏轴面 $z = 2$ 上则为 `[36, 30, 36, 36]`），严格满足 $16 < 30 < 36$（`NUM`）；
   - 沿该四条预设直线行在每格跑满 $B = 9$ 拍局部固有时所需的差分全局渡越拍数 $T_{\mathrm{tr}}(y,1) = \sum_{x=0}^3 (9 / r_\tau(x,y,1))$ 依次为 **`[6, 16, 6, 4]`**（远场行 $y = 3$：$1+1+1+1 = \mathbf{4}$；对称擦边行 $y = 0, 2$：$1+3+1+1 = \mathbf{6}$；穿核行 $y = 1$：$3+9+3+1 = \mathbf{16}$），严格满足 **$4 < 6 < 16$**（`NUM`）！上述直线行差分渡越延迟与固有时相位构成 **`MODEL` 惠更斯型等相位波前内倾／夏皮罗式折射延迟代理**（等相位面法线向 $(1,1,1)$ 内倾），而真正生成弯曲空间轨迹的动力学光线偏折演化定律仍属 `MODEL`／`OPEN`（见 [@prob-ch39-nested-lorentz-isotropy-einstein-and-born]）。

::: {.viz src="discrete-nested-gr-qm-selfref-universe-sandbox" preset="classical-gr-nullspace-mass-lapse-and-geodesic-deflection" height="500"}
品红标出 `(1,1,1)` 高粗糙度中心核（`ρ = 8, r_τ = 1`），紫色绘出六邻域势阱（裂项边界通量 `ΣΔΦ = 30 = 30`），青色沿四条直线 `+X` 行给出固有时相位 `[30, 16, 30, 36]` 与渡越拍数 `[6, 16, 6, 4]`（`NUM` / `MODEL`）。
:::

---

## 39.16.3 量子时空（量子力学类比）与自指观察者宇宙切片及四范式统一时空总表 {#sec-ch39-46-3}

如果把观测焦距从 `8` 元空间索引集 $\mathcal{B}_1$（$\operatorname{card}(\mathcal{B}_1) = 8$）上的 `256` 态粗粒化卦限占据载体 $\mathbb{B}^{\mathcal{B}_1} \cong \mathbb{B}^8$ 推入 `64` 元二阶双端索引集 $\mathcal{B}_2 = \mathcal{T}_3(\mathbb{B}\times\mathbb{B})$（$\operatorname{card}(\mathcal{B}_2) = 64$——严格区别于 $2^{64}$ 态占据位板 $\mathrm{u64} \cong \mathbb{B}^{\mathcal{B}_2} \cong \mathbb{B}^{64}$ 与 `64` 分量振幅模 $\mathbb{Z}^{64} \subset \mathbb{Q}^{64}$）及 `4096` 元三阶单侧穿喉复形 $\mathcal{B}_3 = \mathcal{K}_{16}^3$（$\operatorname{card}(\mathcal{B}_3) = 4096$），并追问“身处晶格内部的有限观察者如何读取并激发自身所在的宇宙”，**量子力学**与**自指宇宙论**便作为同一嵌套原胞塔的另外两幅内在类比切片清晰展开：

1. **量子力学亚视界切片：`64 = 8 + 56` 态空间相干分解、整帕塞瓦尔标度律、离散泡利型反对易非对易类比（`NUM` 见证／`MODEL` 海森堡类比）与线性莫顿对角捏合（`手工推导` / `NUM` + `MODEL`）**：
   - **`8` 莫顿对角基槽对比 `56` `Chair44` 相干槽（严格区别于物理体素焦点窗 `window42_8`）**：在 $\mathcal{B}_2$ 的莫顿交织态空间编码 $w = (q_2 q_1 q_0)_4 \in \{0,\dots,63\}$（每轴 $i \in \{0,1,2\}$ 以 $q_i = 2g_i + p_i \in \{0,1,2,3\}$ 配对生成端与投影端二比特 $(g_i, p_i) \in \mathbb{B}^2$）下，位级对角判据 $((w \oplus (w \gg 1)) \mathbin{\&} 21) = 0$（即三轴均满足 $g_i = p_i$，$q_i \in \{0,3\}$）筛出占 $\frac{1}{8}$ 的 **`8` 枚经典对角基槽** $\Delta_8 = \{0,3,12,15,48,51,60,63\}$（位掩码 `0x9009000000009009`，含 `bit 0` 与 `bit 63`，排除非对角项 `bit 42 = (222)_4`），余下 $\frac{7}{8}$ 构成 **`56` 枚非对角 `Chair44` 亚视界相干槽** $\mathrm{Chair}_{56} = \{0,\dots,63\}\setminus\Delta_8$（$8 + 56 = \mathbf{64}$，`NUM`）。此处必须严格区分**作用在两类不同载体上的两枚不同的 `64 → 8` 瓶颈算子**：（甲）在**物理 $4\times 4\times 4$ `u64` 占据位板**（$\operatorname{voxelBit}(x,y,z) = x + 4y + 16z$）上，空间卦限窗口为 `window42_8 = 0xCC00CC0000000000`（`[2,4)³`，含 `bit 42 = (2,2,2)` 与 `bit 63 = (3,3,3)`），跨层级由**非线性**布尔算子 $\mathsf{Coarsen}_{\forall} : \mathrm{u64} \twoheadrightarrow \mathbb{B}^8$ 摘要；（乙）在**莫顿交织态空间振幅模 $\mathbb{Z}^{64}$** 上，退相干捏合算子 $\Pi_{\mathrm{diag}} : \mathbb{Z}^{64} \to \mathbb{Z}^{64}$ 是投向 $\Delta_8$ 的**线性**坐标投影（位掩码 `0x9009000000009009`，湮灭 `bit 42 = (222)_4`）。二者在 `0..63` 上的位掩码交集**仅为单点 `{63}`**，绝非同一算子；二者分别在空间占据载体与态振幅载体上各自施加 **`8` 通道（`64 → 8`）瓶颈**（`NUM`），而将跨层读出视为同步执行空间粗粒化与对角相位捏合，则是一项显式的 **`MODEL` 双载体耦合假说**；
   - **六级整沃尔什—阿达马变换的精确帕塞瓦尔律（$\mathbb{Z}^{64}$ 上 `64×` 标度，$\mathbb{Q}^{64}$ 上归一化正交对合）**：在 `64` 分量整数振幅模 $\psi \in \mathbb{Z}^{64} \cong (\mathbb{Z}^2)^{\otimes 6}$ 上，单级整数蝶形 $(a, b) \mapsto (a+b, a-b)$ 满足 $(a+b)^2 + (a-b)^2 = 2(a^2 + b^2)$（$\forall a,b \in \mathbb{Z}$）；沿深度 $6$ 二叉树递归复合所得未归一化整数沃尔什—阿达马算子 $H_{\mathbb{Z}}^{\otimes 6} : \mathbb{Z}^{64} \to \mathbb{Z}^{64}$ 与第 0 比特相位算子 $\mathbf{Z}_0$（$(\mathbf{Z}_0\psi)_w = (-1)^{w\bmod 2}\psi_w$）、第 0 比特翻转算子 $\mathbf{X}_0$（$(\mathbf{X}_0\psi)_w = \psi_{w\oplus 1}$）及线性对角投影 $\Pi_{\mathrm{diag}} : \mathbb{Z}^{64} \to \mathbb{Z}^{64}$（在 $\Delta_8$ 上保值、在 $\mathrm{Chair}_{56}$ 上清零）共同构成亚视界代数骨架：

     $$
     \bigl\lVert H_{\mathbb{Z}}^{\otimes 6}\psi\bigr\rVert_2^2 \;=\; \mathbf{64}\,\lVert\psi\rVert_2^2 \;=\; 2^6\sum_{w=0}^{63}\psi_w^2 \;\; (\forall\psi\in\mathbb{Z}^{64}), \qquad
     \bigl([\mathbf{Z}_0, \mathbf{X}_0]\lvert 0\rangle\bigr)_1 \;=\; \mathbf{-2} \;\neq\; 0, \qquad
     \Pi_{\mathrm{diag}}\bigl(\Pi_{\mathrm{diag}}(\psi)\bigr) \;=\; \Pi_{\mathrm{diag}}(\psi). \tag{39.16.6}
     $$

     具体而言，未归一化 $H_{\mathbb{Z}}^{\otimes 6}$ 直接作用在 $\mathbb{Z}^{64}$ 上并满足 $(H_{\mathbb{Z}}^{\otimes 6})^2 = 64\,I_{64}$（将基向量 $\lvert 0\rangle := e_0 = (1,0,\dots,0) \in \mathbb{Z}^{64}$ 由模方 $1$ 映为模方 $64$ 的全 `1` 均匀叠加向量），而**归一化正交对合 $2^{-3} H_{\mathbb{Z}}^{\otimes 6} = \frac{1}{8} H_{\mathbb{Z}}^{\otimes 6}$ 则须经标量扩张后作用在有理振幅模 $\mathbb{Q}^{64}$ 上**（因 $\frac{1}{8} H_{\mathbb{Z}}^{\otimes 6} e_0$ 各分量为 $\frac{1}{8} \notin \mathbb{Z}$）；$\mathbf{Z}_0$ 与 $\mathbf{X}_0$ 严格反对易 $\mathbf{Z}_0\mathbf{X}_0 = -\mathbf{X}_0\mathbf{Z}_0$，作用于 $\lvert 0\rangle$ 在下标 $w = 1$ 处给出 $(-1) - (+1) = \mathbf{-2} \neq 0$，构成**离散泡利型反对易非对易类比（`NUM` 见证／`MODEL` 海森堡类比）**；而 $\mathbb{Z}^{64}$ 上的线性对角投影 $\Pi_{\mathrm{diag}}$ 逐点严格幂等（`NUM`，配合密度算符层面的 [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、刘维尔秩塌缩 `Rank 64 → 8 → 1` 及与空间 $\mathsf{Coarsen}_{\forall}$ 的 `MODEL` 双载体耦合假说诠释测量退相干），并在三阶克莱因瓶 $\mathcal{K}_{16}$ 上衔接 `8` 枚单圈（$360^\circ$）玻色脊点与 `8` 枚双圈（$720^\circ$）费米壁点的同体分化（[§39.15.2](ch39-s45-orthogonal-klein-self-similar-spacetime-geometry-oksg.md#sec-ch39-45-2)）。

     哪些整数振幅经 $\frac{1}{8} H_{\mathbb{Z}}^{\otimes 6}$ 后仍是整数，可以完全答出（`手工推导`）。单比特上 $H_{\mathbb{Z}}$ 把 $(1,0)$ 送到 $(1,1)$、把 $(1,1)$ 送到 $2\,(1,0)$，所以在由这两个向量作六重张量积得到的 $\mathbb{Z}^{64}$ 的基下，含 $j$ 个因子 $(1,1)$ 的基向量被送到另一枚基向量的 $2^j$ 倍，像能被 $8$ 整除当且仅当每个这样的系数能被 $2^{\max(0,\,3-j)}$ 整除：合格的振幅构成 $\mathbb{Z}^{64}$ 中指数恰为 $2^{3\cdot 1 + 2\cdot 6 + 1\cdot 15} = 2^{30}$ 的子格。其中每个非零向量的模方至少为 $8$；把下标的六位二进制看作 $\mathbb{F}_2^6$ 中的向量，$u \cdot w$ 为逐位乘积之和模 $2$，则模方等于 $8$ 的恰是在某个三维仿射子空间上取值 $\pm(-1)^{u \cdot w}$（$u$ 与整体符号固定）、在其外为零的向量，共 $11160 \times 16 = 178560$ 个。理由是：$H_{\mathbb{Z}}^{\otimes 6}$ 的矩阵元为 $(-1)^{u \cdot w}$，像 $\varphi = \frac{1}{8} H_{\mathbb{Z}}^{\otimes 6}\psi$ 有绝对值至少为 $1$ 的整数分量，故 $8 \le \sum_w \lvert\psi_w\rvert \le \lVert\psi\rVert_2^2$；等号成立时 $\psi$ 的分量只取 $0, \pm 1$ 且支集恰有 $8$ 格，$\varphi$ 的模方同为 $8$，也属于这个子格，因而亦然，而每个使 $\varphi_u = \pm 1$ 的 $u$ 都使 $\psi_w = \pm(-1)^{u \cdot w}$ 在整个支集上成立（符号只依赖 $u$），这样的 $u$ 有 $8$ 个，它们的差至少张成三维，又与支集中各格之差全部正交，所以支集落在一个三维仿射子空间里并把它填满；反之，这样的向量直接求和便知其像仍是同类向量。对角集 $\Delta_8$ 正是这样一个三维子空间：它的任意两格在每轴上都有 $g_i = p_i$，对 $u \cdot w$ 的贡献成对相消，故 $\Delta_8$ 等于自身的正交补，其示性向量 $\mathbf{1}_{\Delta_8}$ 是上述最短向量之一，并被 $\frac{1}{8} H_{\mathbb{Z}}^{\otimes 6}$ 原样保持。

::: {.viz src="discrete-nested-gr-qm-selfref-universe-sandbox" preset="quantum-subhorizon-chair44-coherence-and-window-collapse" height="500"}
紫色与品红区分 `Chair44` 亚视界整沃尔什正负振幅（`‖H⁶ψ‖² = 64 ‖ψ‖²`，`([Z₀,X₀]|0⟩)₁ = -2`），青色标出经幂等对角捏合 `Π² = Π` 留存的八枚莫顿对角极点 `Δ₈`（`0x9009000000009009`，`NUM`）。
:::

2. **自指观察者宇宙切片：满射线性 `[512 × 8]` 均匀视界纤维、`bit 3` 同像三轴闭包、次协调 `Now = 42` 与紫外—红外穿腰闭合（`手工推导` / `NUM` + `MODEL`）**：
   - **满射 $\mathbb{F}_2$-线性 `3-bit` 观察投影下的 `[512 × 8]` 均匀视界纤维**：宇宙之外没有旁观的“上帝之眼”，任何观察者本身都是嵌在原胞网络内部的有限子寄存器。对三阶微态 $u \in \{0,\dots,4095\} \cong \mathbb{F}_2^{12}$ 上的任意**满射 $\mathbb{F}_2$-线性 `3-bit` 观察者投影**——以坐标投影 $\pi_{\mathrm{obs}}(u) := (u_3, u_7, u_{11}) \in \mathbb{F}_2^3$（编码为 $u_3 + 2u_7 + 4u_{11} \in \{0,\dots,7\}$）为典范代表——全部 `8` 个宏观读出结果 $o \in \{0,\dots,7\}$ 的仿射 $\mathbb{F}_2$-陪集原像纤维基数皆精确等于 **`512`**（`NUM`）：

     $$
     \begin{aligned}
     \bigl(\lvert\pi_{\mathrm{obs}}^{-1}(0)\rvert,\dots,\lvert\pi_{\mathrm{obs}}^{-1}(7)\rvert\bigr) &= \mathbf{[512,512,512,512,512,512,512,512]} \quad (4096 = 8 \times 512), \qquad
     \mathcal{R}_{\times}(\mathtt{0x3}) = \mathtt{0x7},\;\; \neg_{\mathcal{K}}(\mathbf{42}) = \mathbf{42}, \\
     \mathsf{kleinZoomStep}_{60}^n\bigl(\mathtt{0x0A95A95A95A95A95}\bigr) &= \mathtt{0x0A95A95A95A95A95} \;\; (\forall n\in\mathbb{N}), \qquad
     \Phi(\mathbf{u}_{\mathrm{IR}}) = \frac{(-24,2,3,6)}{25} = \mathcal{J}\!\bigl(\Phi(\mathbf{u}_{\mathrm{UV}})\bigr).
     \end{aligned} \tag{39.16.7}
     $$

     相比之下，对*任意*一般 `8` 结果读出映射 $f : \{0,\dots,4095\} \to \{0,\dots,7\}$，单纯基数比较依鸽巢原理仅保证非单射性与平均纤维大小 $4096 / 8 = 512$（例如 $f(u) = \min(u, 7)$ 的纤维分布为偏斜的 `1 × 7 + 4089 × 1`），而任一满射 $\mathbb{F}_2$-线性 `3-bit` 投影即足以将 $\{0,\dots,4095\}$ 划分为 `8` 条大小同为 `[512 × 8]` 的仿射 $\mathbb{F}_2$-陪集纤维（部分非线性均衡读出亦可给出基数同为 `512` 而无仿射陪集结构的等大纤维，`NUM`）。与劳维尔对角逃逸定理（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）及递归自槽页表回根（[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)）相呼应，任何仅具 `8` 种宏观读出的内部观察者皆无法对自身所处的 `4096` 态微宇宙作 $1 : 1$ 完备分辨，使亚视界非决定性成为有限观察者自指内嵌的结构归宿（`MODEL`）。

     若再设这 $4096$ 枚微态等概率（`MODEL`），任意读出能给出的结果权重恰为总和为 $1$ 的 $1/4096$ 非负整数倍，而 $\mathbb{F}_2$-仿射读出只能给出 $0$ 或 $2^{-r}$（$r$ 为其线性部分的秩）（`手工推导`）。一般地，$n$ 比特等概率微态对权重 $p$ 的最佳误差是 $2^np$ 到最近整数的距离除以 $2^n$，不超过 $2^{-n-1}$；故 $1/3$（误差恰为 $2^{-n}/3$）与 $\cos^2(\pi/8)=(2+\sqrt2)/4$ 在任何有限比特数下都不能精确出现，只能随比特数增加而逼近（`手工推导`）。
   - **同像布尔叉积三轴闭包（`0x3 ↦ 0x7`，严格区别于 `[0,4)³` 空间扩张模板）与次协调当下 `Now = 42`**：不同于更新规则高悬于状态之外的传统元胞自动机，在 `OrthoLisp-64`（[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md)）与分形同像原胞自动机（[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)）中，`4-bit` 半字节的 `bit 3` 直接区分被动 `3-bit` 轴掩码（`0..7`）与主动算子（`8..15`）：当正交双轴掩码 $\mathtt{0x3} = \mathtt{0x1}\lor\mathtt{0x2}$（$\mathbf{e}_x, \mathbf{e}_y$）激活时，经 `bit 3` 反引用（`0x3 OR 0x8 = 0xB`，`CROSS`）执行布尔叉积 $\mathtt{0x1} \times_{\mathbb{B}} \mathtt{0x2} = \mathtt{0x4}$（$\mathbf{e}_z$），使 **`3-bit` 轴掩码上的三轴闭包规则 $\mathcal{R}_{\times}$** 将掩码升级为 **`0x3 ↦ 0x7`** 并固定满三轴闭包 **`0x7 ↦ 0x7`**（单轴 `0x1 ↦ 0x1` 亦保持不动）。必须将此 `3-bit` 轴掩码三轴闭包与 `u64` 占据位板上的 `[0,4)³` 空间模板严格区分：在 `u64` 上，一维行反馈模板 $\operatorname{lit}(w,i) \lor (x_i \ge 2 \land \operatorname{lit}(w,i-1) \land \operatorname{lit}(w,i-2))$ 虽将 `0x3 ↦ 0x7`（且 `0x1 ↦ 0x1`、`0xC ↦ 0xC` 不动），却将 `0x7` 继续推进为 `0xF`；而对占据字 `0x7` 施加顺序三轴（`X → Y → Z`）`[0,4)³` 防火墙保护（`wallPinhole21 = 0x00F000F000D000F0`，[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)）可分离三维扩张模板则将占据位板扩展为 **`0x0000000000000007 ↦ 0x00000000000F000F`**（区别于同一 `wallPinhole21` 防火墙下同步六邻域 `stepChair64` 给出的 `0x000000000007000F`，`NUM`；在形式自动机理论中，同像分派等价于扩展字母表局部转移规则）。同时在逐轴克莱因否定 $\neg_{\mathcal{K}}(g,p) := (1-p, 1-g)$ 下，$\Delta_8$ 的不动点数严格为 **`0`**，而全 `64` 态空间恰有 **`8` 枚非对角不动点** $\{1,2\}^3 \subset \mathrm{Chair}_{56}$，核心为 **`Now = 42`**（$\neg_{\mathcal{K}}(42) = \mathbf{42}$，对径 `21`）；十代交替字 $W_* = \mathtt{0x0A95A95A95A95A95}$ 对**任意 $n \in \mathbb{N}$** 恒满足 $\mathsf{kleinZoomStep}_{60}^n(W_*) = W_*$（`NUM`）。
   - **紫外—红外有理凯莱腰面反射商闭合（消除“最底层”与“最外层”）**：取宏观超视界远点 $\mathbf{u}_{\mathrm{IR}} = (2, 3, 6)$（半径平方 $R^2 = 4 + 9 + 36 = \mathbf{49} > 1$）与深层亚视界微胞点 $\mathbf{u}_{\mathrm{UV}} = (\frac{2}{49}, \frac{3}{49}, \frac{6}{49})$（半径平方 $r^2 = \mathbf{\frac{1}{49}} < \frac{1}{8}$），齐次有理凯莱球极映射给出 $\Phi(\mathbf{u}_{\mathrm{IR}}) = \frac{(-24, 2, 3, 6)}{25} \in S^3(\mathbb{Q})$ 与 $\Phi(\mathbf{u}_{\mathrm{UV}}) = \frac{(+24, 2, 3, 6)}{25} \in S^3(\mathbb{Q})$（模方皆为 $\frac{576+4+9+36}{625} = 1$），二者在赤道腰面反射对合 $\mathcal{J}(w,\mathbf{x}) = (-w,\mathbf{x})$ 下重合为可数有理反射折叠商集 $\mathfrak{M}_{\mathcal{K}} = S^3(\mathbb{Q})/\langle\mathcal{J}\rangle$ 中的**同一反射轨道**（`NUM`；因 $\mathcal{J}$ 逐点固定整个 $w = 0$ 赤道，实商空间 $S^3(\mathbb{R})/\langle\mathcal{J}\rangle$ 中每条轨道具唯一代表元 $(\lvert w\rvert, \mathbf{x})$，几何上为以 $w = 0$ 为边界折缝的可定向闭半球／三维闭球，而闭合无边的不可定向单侧拓扑则单独归属第三阶扭转粘合 16 格克莱因复形 $\mathcal{K}_{16}$，见[§39.15.1](ch39-s45-orthogonal-klein-self-similar-spacetime-geometry-oksg.md#sec-ch39-45-1)）。向极微深处的无限下潜与向宇宙视界外的无限扩张经 $w = 0$ 赤道腰面反射折合，彻底免除了“谁装着最外层宇宙”与“谁托着最底层原胞”的无穷倒退（`MODEL`）。

::: {.viz src="discrete-nested-gr-qm-selfref-universe-sandbox" preset="selfref-observer-512to1-homoiconic-42-and-uv-ir-klein-loop" height="500"}
青色将 `4096` 态三阶空间收入八束各含 `512` 态的观察者纤维（`512 : 1`），紫色标出 `¬_K(42) = 42`、十代变焦不动字 `0x0A95A95A95A95A95` 与 `bit 3` 三轴闭包 `0x3 → 0xB → 0x7`，品红折合 `(2,3,6)` 与 `(2,3,6)/49`（`-24/25 ↔ +24/25`，`NUM` / `MODEL`）。
:::

下表将同一分形原胞宇宙的**本体底座、经典广义相对论类比切片、量子力学类比切片与自指观察者切片**汇入一张四范式统一时空几何总表：

| 统一时空维度 | 分形几何切片与索引集 | 严格区分的数学载体 | 核心支配算子 | `MODEL` 涌现物理与几何类比特征 |
| :--- | :--- | :--- | :--- | :--- |
| **1 · 分形原胞底座** | 单层有限离散 $L_k$（$\operatorname{card}(\mathcal{B}_2)=64$）$\times$ 射影极限 $\Omega_\infty$ | 占据位板 $\mathrm{u64}\cong\mathbb{B}^{64}$（$2^{64}$ 态：`56`-bit 躯体 $\sqcup$ `window42_8 = 0xCC00CC0000000000`）与摘要 $\mathbb{B}^8$（$256$ 态） | 非线性 $\pi_{k-1\to k} = \mathsf{Coarsen}_{\forall} : \mathrm{u64}\twoheadrightarrow\mathbb{B}^8$；截面 $\mathsf{Inflate}$；$\mathsf{stepChair64}$ | 无底砖无外球；净母窗配膨胀子砖满足 `256 / 256` `1 : 2` 重整对易；同步减半单位下 $c_k = \Delta x_k/\Delta t_k \equiv \mathbf{1}$ |
| **2 · 经典时空（GR 类比）** | 空间卦限索引集 $\mathcal{B}_1$（$\operatorname{card}(\mathcal{B}_1)=8$）与二阶射流环 $\mathbb{Q}[\eta]/(\eta^3)$ | 宏观卦限占据 $\mathbb{B}^8$（$256$ 态）；子原胞占据字 $w \in \mathrm{u64}$；格点势 $\Phi : \mathbb{Z}^3\to\mathbb{Z}$ | 非线性粗糙度 $\rho_{\mathrm{null}}(w)$；图拉普拉斯 $\Delta_6\Phi$；钟慢率 $r_\tau = \lfloor 9/(1+\rho_{\mathrm{null}})\rfloor$ | 一点两线 $2+1\equiv 3$ 场守恒；预设测试势裂项通量 `30 = 30`；钟慢 `[9,3,1]` 与惠更斯相位倾角代理 `[6,16,6,4]` |
| **3 · 量子时空（QM 类比）** | 莫顿双端态索引 $\mathcal{B}_2$（$\Delta_8 \sqcup \mathrm{Chair}_{56}$，$8+56=64$）与三阶喉 $\mathcal{K}_{16}$ | 振幅模 $\psi \in \mathbb{Z}^{64} \subset \mathbb{Q}^{64}$（$\Delta_8$ 掩码 `0x9009000000009009`，与 `window42_8` 交集为 `{63}`） | $\mathbb{Z}^{64}$ 上 $H_{\mathbb{Z}}^{\otimes 6}$（$\mathbb{Q}^{64}$ 上 $\frac{1}{8}H_{\mathbb{Z}}^{\otimes 6}$）；泡利型 $(\mathbf{Z}_0, \mathbf{X}_0)$；线性捏合 $\Pi_{\mathrm{diag}}$ | 帕塞瓦尔律 $\lVert H_{\mathbb{Z}}^{\otimes 6}\psi\rVert_2^2 = 64\lVert\psi\rVert_2^2$；泡利型对易子 $([\mathbf{Z}_0,\mathbf{X}_0]\lvert 0\rangle)_1 = -2$（$\mathbf{Z}_0\mathbf{X}_0 = -\mathbf{X}_0\mathbf{Z}_0$）；线性捏合 $\Pi_{\mathrm{diag}}^2=\Pi_{\mathrm{diag}}$ 与 $360^\circ / 720^\circ$ 分化 |
| **4 · 自指观察者宇宙** | 满射线性读出商 $\mathbb{F}_2^{12} \twoheadrightarrow \mathbb{F}_2^3$（$\operatorname{card}(\mathcal{B}_3)=4096$）与折叠商 $\mathfrak{M}_{\mathcal{K}}$ | `3`-bit 线性观察寄存器 $\mathbb{F}_2^3$、`4-bit` 同像槽、`60`-bit 十代字 $W_*$ | 满射线性 $\pi_{\mathrm{obs}}$；`bit 3` 三轴闭包 $\mathcal{R}_{\times}$；克莱因否定 $\neg_{\mathcal{K}}$ 与变焦 $\mathsf{kleinZoomStep}_{60}$ | 满射线性 `[512 × 8]` 均匀视界纤维；`0x3 ↦ 0x7` 叉积三轴闭包；次协调 $\neg_{\mathcal{K}}(42)=42$、无时间 $W_*$ 与紫外—红外穿腰同一 |

::: {.viz src="discrete-nested-gr-qm-selfref-universe-sandbox" preset="trinity-gr-qm-selfref-paradigm-synthesis-matrix" height="500"}
`4 × 5` 对照盘并列青色离散嵌套原胞底座、品红经典引力粗糙度与钟慢切片、紫色亚视界量子沃尔什与捏合切片及内生 `[512 × 8]` 自指观察者切片，琥珀色框出当前选中的单元（`MODEL`）。
:::

---

## 39.16.4 统一原胞宇宙模型 $\mathfrak{U}_{\mathrm{Nest64}}$、十通道零浮点精确核验总账、开放前沿与四层认识论封账 {#sec-ch39-46-4}

我们将单层有限离散与跨层无限嵌套的经典—量子—自指统一时空几何类比封装为正式四层综合模型 $\mathfrak{U}_{\mathrm{Nest64}}$，随后列出覆盖全部十条核心算术定理的零浮点核验总账、四道开放连续统与宇宙学前沿及本节的四层认识论封账：

::: {.definition #def-ch39-nested-unit-cell-universe-model title="单层有限离散与跨层无限嵌套的经典—量子—自指统一原胞宇宙模型 U_{Nest64}（MODEL）"}
**单层有限离散与跨层无限嵌套的统一原胞宇宙模型**定义为建立在 $\mathbf{OQRC}$—$\mathbf{OKSG}$ 共享裸 $(\mathbb{B}, \mathcal{T}_3)$ 基座之上的形式四元组（物理与宇宙学统一类比诠释标为 **`MODEL`**；十大有限整数、有理数与位运算见证标为 **`手工推导` / `NUM`**；结构基线并列参照 [@thm-ch39-nested-omega-axiom-free-anchors]–[@thm-ch39-nested-cayley-klein-vierbein-anchors]）：

$$
\mathfrak{U}_{\mathrm{Nest64}} \;:=\; \Bigl(\bigl(\mathcal{C}_k,\; \Omega_\infty,\; c_k \equiv 1\bigr),\;\; \bigl(\rho_{\mathrm{null}},\; \Delta_6\Phi,\; r_\tau\bigr),\;\; \bigl(\Delta_8 \sqcup \mathrm{Chair}_{56},\; H_{\mathbb{Z}}^{\otimes 6},\; [\mathbf{Z}_0,\mathbf{X}_0],\; \Pi_{\mathrm{diag}}\bigr),\;\; \bigl(\pi_{\mathrm{obs}},\; \mathcal{R}_{\times},\; \neg_{\mathcal{K}},\; \mathfrak{M}_{\mathcal{K}}\bigr)\Bigr), \tag{39.16.8}
$$

其中：

1. **分形原胞与标度不变因果底座 $(\mathcal{C}_k, \Omega_\infty, c_k \equiv 1)$**：每一单层 $L_k$（$k \in \mathbb{Z}$）严格区分 `8` 元与 `64` 元索引集 $\mathcal{B}_1, \mathcal{B}_2$ 及其 `256` 态与 $2^{64}$ 态占据载体 $\mathbb{B}^8$、$\mathcal{C}_k = \mathbb{B}^{\mathcal{B}_2} \cong \mathbb{B}^{64} \cong \mathrm{u64}$（`56`-bit `Chair44` 躯体 $\sqcup$ `8`-bit 物理 `[2,4)³` 体素焦点窗 `window42_8 = 0xCC00CC0000000000`），跨层通过非线性 $\pi_{k-1\to k} = \mathsf{Coarsen}_{\forall} : \mathrm{u64} \twoheadrightarrow \mathbb{B}^8$、$\mathsf{PDEP}_{42}/\mathsf{PEXT}_{42}$ 与截面 $\iota_{k\to k-1} = \mathsf{Inflate} : \mathbb{B}^8 \hookrightarrow \mathrm{u64}$ 构成相容 `u64` 塔 $(\mathcal{S}_k)_{k\in\mathbb{Z}}$ 的射影极限 $\Omega_\infty$（式 39.16.1）；净母窗 $w_{\mathrm{parent}} = \mathsf{PDEP}_{42}(W_8)$ 配均匀膨胀子砖 $w_{\mathrm{child}} = \mathsf{Inflate}(W_8)$ 满足 `256 / 256` `1 : 2` 重整对易律（式 39.16.2），$c_k = \Delta x_k / \Delta t_k \equiv 1$ 则取自逐层同步减半的格距与步长单位；
2. **广义相对论经典粗粒化类比层 $(\rho_{\mathrm{null}}, \Delta_6\Phi, r_\tau)$**：在 $\mathcal{B}_1$ 一点两线视线守恒分解（$2 + 1 \equiv 3$，`NUM`）与 $\mathbb{Q}[\eta]/(\eta^3)$ 射流截断（`LEAN ✓ · 无公理` 幂零锚点在 `MODEL` 下公设为二阶运动方程／退化拉格朗日型无奥斯特罗格拉茨基不稳定性场闭合）之上，以非线性子卦限粗糙度 $\rho_{\mathrm{null}}(w) = \operatorname{popcnt}_{64}(\mathsf{Coarsen}_{\exists}(w)\oplus\mathsf{Coarsen}_{\forall}(w)) \in \{0,\dots,8\}$（区别于 $\pi_{\mathrm{macro}}$ 的 $\mathbb{F}_2$-线性 `12 = 3 + 9` 零空间，式 39.16.3）充当折叠静质量代理（`MODEL`），在预设测试势 $\Phi_A,\Phi_{\mathrm{harm}}$ 上满足三维格点通用散度裂项恒等式 $\sum_{p\in V_\star}\Delta_6\Phi(p) = \mathcal{F}_{\partial V_\star}(\Phi)$（`30 = 30`，式 39.16.4，并非由总和为 `20` 的粗糙度廓线 `[8,2,2,2,2,2,2]` 导出），并以 $r_\tau(w) = \lfloor B/(1+\rho_{\mathrm{null}}(w))\rfloor$（$B = 9$，式 39.16.5）给出直线行渡越拍数 `[6,16,6,4]` 与相位 `[30,16,30,36]`（`NUM`）作为 `MODEL` 惠更斯相位倾角／折射延迟代理；
3. **量子力学亚视界相干类比层 $(\Delta_8 \sqcup \mathrm{Chair}_{56}, H_{\mathbb{Z}}^{\otimes 6}, [\mathbf{Z}_0,\mathbf{X}_0], \Pi_{\mathrm{diag}})$**：在 `64` 分量莫顿交织态振幅模 $\mathbb{Z}^{64} \subset \mathbb{Q}^{64}$（$\Delta_8 \sqcup \mathrm{Chair}_{56}$，$8 + 56 = 64$）上，未归一化 $H_{\mathbb{Z}}^{\otimes 6}$ 作用在 $\mathbb{Z}^{64}$ 上满足 $(H_{\mathbb{Z}}^{\otimes 6})^2 = 64\,I_{64}$ 与 $\lVert H_{\mathbb{Z}}^{\otimes 6}\psi\rVert_2^2 = 64\lVert\psi\rVert_2^2$（有理扩张 $\mathbb{Q}^{64}$ 上为归一化正交对合 $\frac{1}{8}H_{\mathbb{Z}}^{\otimes 6}$），$(\mathbf{Z}_0,\mathbf{X}_0)$ 给出离散泡利型反对易非对易类比 $([\mathbf{Z}_0,\mathbf{X}_0]\lvert 0\rangle)_1 = -2$（`NUM` 见证／`MODEL` 海森堡类比），且投向 $\Delta_8$ 的线性莫顿对角捏合 $\Pi_{\mathrm{diag}} : \mathbb{Z}^{64} \to \mathbb{Z}^{64}$（掩码 `0x9009000000009009`，与物理 `window42_8` 交集仅为 `{63}`，按 `MODEL` 双载体读出假说跨载体耦合）满足 $\Pi_{\mathrm{diag}}^2 = \Pi_{\mathrm{diag}}$（式 39.16.6，配 $\mathcal{K}_{16}$ 的 `8 + 8 = 16` 单双圈分化）；
4. **内生自指观察者层 $(\pi_{\mathrm{obs}}, \mathcal{R}_{\times}, \neg_{\mathcal{K}}, \mathfrak{M}_{\mathcal{K}})$**：由满射 $\mathbb{F}_2$-线性 `3-bit` 观察者投影 $\pi_{\mathrm{obs}} : \mathbb{F}_2^{12} \twoheadrightarrow \mathbb{F}_2^3$ 下的 `[512 × 8]` 均匀仿射陪集视界纤维（$4096 = 8 \times 512$）、`bit 3` 同像布尔叉积三轴闭包 $\mathtt{0x1}\times_{\mathbb{B}}\mathtt{0x2}=\mathtt{0x4}$ 将 `3-bit` 轴掩码升级为 `0x3 ↦ 0x7`（`0x7 ↦ 0x7` 不动，严格区别于顺序 `[0,4)³` 受防火墙保护［$\mathrm{wallPinhole21} = \mathtt{0x00F000F000D000F0}$］可分离 `u64` 空间扩张 `0x0000000000000007 ↦ 0x00000000000F000F`）、次协调克莱因当下不动点 $\neg_{\mathcal{K}}(42) = 42$（对角核 `0` 对比全空间 `8` 不动点）配任意深度变焦不动字 $W_* = \mathtt{0x0A95A95A95A95A95}$，以及可数有理反射商集 $\mathfrak{M}_{\mathcal{K}} = S^3(\mathbb{Q})/\langle\mathcal{J}\rangle$ 上的紫外—红外腰面反射同一（式 39.16.7，闭合不可定向拓扑由第三阶 $\mathcal{K}_{16}$ 单独提供）完成无外自指闭合。
:::

::: {.example #ex-ch39-nested-gr-qm-selfref-ten-channel-audit title="单层有限离散与跨层嵌套原胞宇宙横跨底座、广义相对论类比、量子力学类比与自指观察者的十通道零浮点精确核验总账（手工推导 / NUM）"}
无需任何浮点近似、超越函数或无穷极限外推，$\mathfrak{U}_{\mathrm{Nest64}}$ 横跨四大层面的十项核心离散定理均由精确整数、交叉相乘有理数与 64 位寄存器位算术一步核实（`手工推导` / `NUM`）：

| 核验通道 | 所属物理／几何切片与显式有限输入 | 零浮点精确算术核验结果 |
| :--- | :--- | :--- |
| **1 · 单层原胞单位因果波速** | `[0,4)³`（`u64`）真空 $\mathsf{stepChair64}(0, \cdot)$，原点种子 $w_0 = 1$，$t \in \{1,2,3\}$ | `+X` 波前精确抵达 $x_{\max}(t) = \mathbf{t}$，单层波速比 $x_{\max}(1)/1 = x_{\max}(2)/2 = x_{\max}(3)/3 = \mathbf{1}$ |
| **2 · `1 : 2` 重整对易与截面** | 全部 $W_8 \in \mathbb{B}^8$（$256$ 态）：净母窗 $w_{\mathrm{parent}} = \mathsf{PDEP}_{42}(W_8)$ 配膨胀子砖 $w_{\mathrm{child}} = \mathsf{Inflate}(W_8)$ | $\mathsf{Coarsen}_{\forall}(\mathsf{Inflate}(W_8)) = W_8$ 且 $\mathsf{PEXT}_{42}(\mathsf{stepChair64}(0,\mathsf{PDEP}_{42}(W_8))) = \mathsf{Coarsen}_{\forall}(\mathsf{stepChair64}^2(0,\mathsf{Inflate}(W_8))) = \mathsf{stepCube}_8(W_8)$ 于 **`256 / 256`** 成对态成立（偶子格同为 **`256 / 256`**；非膨胀缺陷 `0x330032` 给出 `0x17 ≠ 0x00`）；同步减半单位下 $c_k \equiv \mathbf{1}$ |
| **3 · 粗糙度与奇偶亏损质量** | 真空 `0x0`、双卦限晕 `0x0000000000000101`、八卦限环流核 `0x0000050500000505`（`u64`） | 非线性粗糙度 $\rho_{\mathrm{null}}(w) = \operatorname{popcnt}_{64}(\mathsf{Coarsen}_{\exists}(w)\oplus\mathsf{Coarsen}_{\forall}(w))$ 依次为 **`0, 2, 8`**；$\mathbb{F}_2$-奇偶折叠亏损位数同为 **`0, 2, 8`**（后两字 $\mathsf{foldParity} = 0$） |
| **4 · 裂项高斯—泊松通量恒等** | $7$-格十字星 $V_\star = \{(1,1,1)\}\cup N_6(1,1,1)$；预设测试势 $\Phi_A = (-4,-1,0)$ 与 $\Phi_{\mathrm{harm}} = (-6,-1,0)$ | $\Delta_6\Phi_A\big\vert_{V_\star} = [18,2,2,2,2,2,2]$（和 $18+12=\mathbf{30}$），$\Delta_6\Phi_{\mathrm{harm}}\big\vert_{V_\star} = \mathbf{[30,0,0,0,0,0,0]}$（和 $\mathbf{30}$），皆等于外向边界通量 $\mathcal{F}_{\partial V_\star} = 6\times 5\times 1 = \mathbf{30}$（裂项恒等式，区别于粗糙度 `[8,2,2,2,2,2,2]` 之和 `20`） |
| **5 · 钟慢与直线行渡越代理** | 预算 $B = 9$，$r_\tau = \lfloor 9/(1+\rho_{\mathrm{null}})\rfloor$；$z = 1$ 面四条预设直线 `+X` 行路径 $y \in \{0,1,2,3\}$ | 滴答率由真空 **`9` $\to$ 晕 `3` $\to$ 核 `1`**；直线行固有时相位 **`[30, 16, 30, 36]`**（$z=2$ 面 `[36, 30, 36, 36]`），差分全局渡越拍数 **`[6, 16, 6, 4]`**（**$4 < 6 < 16$**，`MODEL` 惠更斯相位倾角／折射延迟代理） |
| **6 · 量子 `8+56`、帕塞瓦尔与泡利 $[\mathbf{Z}_0,\mathbf{X}_0]$** | 莫顿 $\Delta_8$（`0x9009000000009009`，$\cap\,\mathrm{window42\_8}=\{63\}$）、$\psi \in \mathbb{Z}^{64} \subset \mathbb{Q}^{64}$、$H_{\mathbb{Z}}^{\otimes 6}$、$(\mathbf{Z}_0, \mathbf{X}_0)$、线性 $\Pi_{\mathrm{diag}}$ | $\lvert\Delta_8\rvert = \mathbf{8},\; \lvert\mathrm{Chair}_{56}\rvert = \mathbf{56}$（$8+56=\mathbf{64}$）；$\mathbb{Z}^{64}$ 上 $(H_{\mathbb{Z}}^{\otimes 6})^2 = 64 I_{64}$ 且 $\lVert H_{\mathbb{Z}}^{\otimes 6}\psi\rVert_2^2 = \mathbf{64}\,\lVert\psi\rVert_2^2$（$\mathbb{Q}^{64}$ 上为 $\frac{1}{8}H_{\mathbb{Z}}^{\otimes 6}$）；泡利型 $([\mathbf{Z}_0,\mathbf{X}_0]\lvert 0\rangle)_1 = \mathbf{-2} \neq 0$；线性 $\Pi_{\mathrm{diag}}^2 = \Pi_{\mathrm{diag}}$ |
| **7 · 满射线性 `[512 × 8]` 视界纤维** | $\{0,\dots,4095\}$ 上满射 $\mathbb{F}_2$-线性 `3`-bit 观察投影 $\pi_{\mathrm{obs}}(u) = (u_3,u_7,u_{11}) \in \mathbb{F}_2^3$ | 八条 $\mathbb{F}_2$-陪集纤维基数恒为 **`[512, 512, 512, 512, 512, 512, 512, 512]`**（$4096 = 8 \times 512$；一般 `8` 结果映射仅具鸽巢均值 `512`，如 $\min(u,7)$ 为 `1×7 + 4089×1`） |
| **8 · `bit 3` 三轴闭包对比空间模板** | `3-bit` 轴掩码 `0x3 OR 0x8 = 0xB`（$\mathtt{0x1}\times_{\mathbb{B}}\mathtt{0x2} = \mathtt{0x4}$）对比 `[0,4)³` `u64` 空间模板 | 布尔叉积三轴闭包升级 `3-bit` 掩码 **`0x3 ↦ 0x7`**（`0x7 ↦ 0x7`、`0x1 ↦ 0x1` 不动）；严格区别于顺序 `[0,4)³` 防火墙可分离扩张模板将 `0x0000000000000007 ↦ 0x00000000000F000F`（及一维行模板 `0x3 ↦ 0x7`、`0x7 ↦ 0xF`、`0x1, 0xC` 不动） |
| **9 · 次协调 `Now = 42` 与十代变焦** | 克莱因否定 $\neg_{\mathcal{K}}(g,p)=(1-p,1-g)$；十代字 $W_* = \mathtt{0x0A95A95A95A95A95}$ | **$\Delta_8$ 上 `0` 个不动点**对比全 $\{0,\dots,63\}$ 上 **`8` 个不动点**且 $\neg_{\mathcal{K}}(\mathbf{42}) = \mathbf{42}$；任意深度 $n\in\mathbb{N}$ 恒有 $\mathsf{kleinZoomStep}_{60}^n(W_*) = \mathbf{W_*}$ |
| **10 · 紫外—红外凯莱穿腰同一** | $\mathbf{u}_{\mathrm{IR}} = (2,3,6)$（$R^2 = \mathbf{49} > 1$）与 $\mathbf{u}_{\mathrm{UV}} = (\frac{2}{49},\frac{3}{49},\frac{6}{49})$（$r^2 = \mathbf{\frac{1}{49}} < \frac{1}{8}$） | $\Phi(\mathbf{u}_{\mathrm{IR}}) = (-24,2,3,6)/25$，$\Phi(\mathbf{u}_{\mathrm{UV}}) = (+24,2,3,6)/25$，模方皆为 $\mathbf{1}$，经腰面反射 $\mathcal{J}(w,\mathbf{x})=(-w,\mathbf{x})$ 在 $\mathfrak{M}_{\mathcal{K}}$ 上严格合一 |
:::

::: {.problem #prob-ch39-nested-lorentz-isotropy-einstein-and-born title="从离散嵌套原胞导出连续洛伦兹各向同性、动力学泊松／爱因斯坦—嘉当场方程与弯曲测地线及 G_N、确定性多尺度玻恩概率测度与标准模型／宇宙学实测参数（OPEN）"}
统一原胞宇宙综合模型 $\mathfrak{U}_{\mathrm{Nest64}}$（`MODEL`）严格区分已由有限精确算术闭合的离散定理与尚未闭合的连续统物理桥梁，以下四大基础物理问题诚实保持红色开放状态（`OPEN`，并参见 [@prob-ch39-oksg-continuum-action-mass-and-cosmology]）：

1. **从单层曼哈顿 $L^1$ 正八面体波前涌现连续 $\mathrm{SO}(3,1)$ 洛伦兹各向同性**：单层六邻域算子 $\mathsf{stepChair64}(0,\cdot)$ 的波前包络为 $L^1$ 正八面体而非欧氏球面；在没有边界、处处相同的扩张里，沿同样的轴把这一步逐层嵌套，前沿的凸包仍是正八面体（见下文）；证明跨无穷多级 `Chair44` 手性非周期嵌套与有理旋子重定心重整化极限能严格抹平晶格主轴各向异性并恢复连续四维闵氏线元 $\Delta s^2 = -\Delta t^2 + \Delta x^2 + \Delta y^2 + \Delta z^2$ 的完整 $\mathrm{SO}(3,1)$ 洛伦兹对称性（满足高精度洛伦兹破缺实验上限），仍属未决开放问题；
2. **$\rho_{\mathrm{null}}$ 的封闭动力学源耦合、弯曲射线测地线、耦合四维爱因斯坦—嘉当—夏马—基布尔场方程组与定量 $G_N$ 导出**：预设测试势上的离散高斯—泊松裂项恒等式 `30 = 30` 与预设直线行钟慢延迟代理 $r_\tau = \lfloor B/(1+\rho_{\mathrm{null}})\rfloor$（`[6,16,6,4]`）尚未给出将粗糙度廓线 $\rho_{\mathrm{null}}$（`[8,2,2,2,2,2,2]`，总和 `20`）耦合至度规势场的封闭动力学泊松源定律，亦未给出生成弯曲轨迹的动力学光线演化方程；式 39.16.4 之后的计算只说明，假如静态线性律 $\Delta_6\Phi=\kappa\rho_{\mathrm{null}}$ 成立，并规定星域外为零或远处趋于零，势就唯一确定；原胞的更新规则为什么给出这条律或别的律，势怎样随时间演化并反过来影响 $\rho_{\mathrm{null}}$ 与钟慢率，都未推出，而改变 $\kappa$ 只把 $\Phi$ 整体缩放，所以单凭这条律定不出 $\kappa$；如何在自洽动态反作用下导出四维爱因斯坦—嘉当—夏马—基布尔／帕拉蒂尼度规—联络场方程组（含曲率—能动张量方程 $G_{\mu\nu} = 8\pi G_N T_{\mu\nu}$ 与代数自旋—挠率关系）、弯曲零／类时测地线并无自由参数定出 $G_N$，仍待严格建立；
3. **从确定性多尺度粗粒化导出连续复相位干涉与玻恩概率测度**：满射线性 `[512 × 8]` 观察者视界纤维与线性对角捏合 $\Pi_{\mathrm{diag}}$ 给出了未分辨子自由度与对角投影骨架；若假定微态等概率并允许任选读出，单一测量的权重可随比特数增加逼近到任意精度，但这些权重是选定读出时放进去的。如何在严格遵守贝尔—CHSH 非定域不等式禁戒（排除平庸局域隐变量，参照特胡夫特元胞自动机量子诠释争议）的前提下，从确定性嵌套原胞动力学内生导出微态的等概率性、每种测量设置选择下的读出规则与连续复希尔伯特空间玻恩概率律 $P(o) = \operatorname{tr}(\Pi_o\rho)$，保持开放；
4. **标准模型手征物质质量谱与定量宇宙学密度参数（$\Omega_b, \Omega_c, \Omega_\Lambda$）**：从三阶零空间与 `ChairTile64`—$\mathcal{K}_{16}$ 跨尺度重整群无自由参数定量算出三代夸克／轻子质量比、规范耦合常数跑动及普朗克卫星实测宇宙学组分，严格保持开放。
:::

上面第 1 项问的是无穷嵌套极限。对固定晶格上的线性规则，精确各向同性的问题已有答案（`手工推导`）。设维数 $d \ge 2$，规则线性、平移不变（或以有限超胞为周期）、作用范围有限，每个原胞只有有限个分量，且特征多项式不恒为零。那么除频率为常数的平带外，没有一条连续色散分支在一切方向上只依赖 $\lvert\mathbf{k}\rvert$，尤其没有在一切方向上精确成立的 $\omega = c\lvert\mathbf{k}\rvert$（$c \ne 0$）。

证明如下。令 $\lambda = e^{-i\omega}$，特征方程是有限和 $\sum_{\mathbf{m}} p_{\mathbf{m}}(\lambda)e^{i\mathbf{m}\cdot\mathbf{k}} = 0$。若分支各向同性，则在球面 $\lvert\mathbf{k}\rvert = r$ 上 $\lambda$ 取同一个值，等式对整个球面成立。取正交单位向量 $\mathbf{u},\mathbf{v}$，使各个 $\mathbf{v}\cdot\mathbf{m}$ 互不相同。由解析延拓，等式对 $\mathbf{k} = r(\cosh\sigma\,\mathbf{u} + i\sinh\sigma\,\mathbf{v})$ 也成立。当 $\sigma \to +\infty$ 时，$\mathbf{v}\cdot\mathbf{m}$ 最小的一项压倒其余各项，所以它的系数为零。逐项去掉，便得全部 $p_{\mathbf{m}}(\lambda) = 0$。满足这一条件的 $\lambda$ 只有有限多个，而分支随 $r$ 连续，故 $\lambda$ 为常数。

因此在这类规则中，固定晶格距下的非平凡各向同性至多是近似的。布尔扩张 $\mathsf{stepChair64}$ 不是线性规则，无穷嵌套极限也没有有限超胞，两者都不在上述结论的范围内。第 1 项仍为 `OPEN`。

布尔扩张的占据前沿可以单独算清（`手工推导`）。在没有边界的格点上从有限图案出发，每一步把占据集 $X$ 换成 $X+bN$，历时 $b$ 拍，$b$ 可取任意正整数，$N$ 只取自有限多个有限集，则占据集的凸包除以总拍数后，极限只能是多面体，三维里不会是球；若只走六邻域步，则不论嵌套多少层，$t$ 拍后从一格长出的占据集，其凸包恰是 $\lvert x\rvert+\lvert y\rvert+\lvert z\rvert\le t$，而保持这个时空锥的线性变换，除整体缩放外只有 $48$ 个带号坐标置换，没有洛伦兹助推。理由是凸包随集合相加而相加，总凸包等于各形状的凸包按所占拍数加权之和；锥的线性对称置换它的六条棱，又须保持棱与棱之间的线性关系。有无穷多种形状时前沿可以变圆：把六邻域步作有理旋转，按分母 $q$ 放大到格点上，每步历时 $q$ 拍，再人为排定次序使方向趋于均匀，极限就是半径 $3\sqrt2\arccos(1/3)/(2\pi)\approx0.831$ 的球（证明见[附录 I.7.2](appendix-i.md#sec-appendix-i-7-2)）；但本节各层的步长都是 $2$ 的幂，而 $x^2+y^2+z^2=4^k$ 的整数解只有坐标轴上的六个（$k\ge1$ 时三数皆为偶数，逐次除以 $2$），所以转离坐标轴的同长度六邻域步落不到格点上。障碍随位置变化的扩张不在这些结论之内，第 1 项问的极限仍为 `OPEN`。

::: {.remark #rem-ch39-nested-universe-epistemic-boundary title="计算空间与元胞自动机物理、雷杰离散曲率、重整化群、关系量子力学及无时间佩奇—伍特斯机制经典文献归属与四层认识论封账"}
本节作为第三十九章多尺度原胞宇宙综合节（紧邻 §39.17 候选可检验签名与 §39.18 静止枢纽 `42` 牛角环面外翻动力学之前），严格执行全书四层认识论边界契约（对应原始命题总账 **[A203](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-212`］；外部物理学、数学与自动机文献归属第 3 款，连续洛伦兹对称性、动力学源耦合与爱因斯坦场方程、玻恩测度与标准模型／宇宙学参数导出于第 4 款与 [@prob-ch39-nested-lorentz-isotropy-einstein-and-born] 严格标为 `OPEN`）：

1. **全书结构基线机器验证参照（本版锁文件解析出的提交）**：并列引作全书结构基线参照的 [@thm-ch39-nested-omega-axiom-free-anchors] $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方公理列表全为 `[]`）与 [@thm-ch39-nested-cayley-klein-vierbein-anchors] $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，严格在锁文件认证范围内按组级渲染为 `LEAN ✓ · 依赖公理`，各条声明自身的公理以书末的形式化验证账本为准）仅严格覆盖其各自陈述的数学定理，不向本节跨尺度物理诠释外推；
2. **十通道零浮点精确有限算术核验账本（`手工推导` / `NUM`）**：单层 `[0,4)³` 单位波速 $x_{\max}(t)/t = 1$（$t\in\{1,2,3\}$）、净母窗配膨胀子砖 `256 / 256` `1 : 2` 时空重整对易与 $\mathsf{Coarsen}_{\forall}\circ\mathsf{Inflate} = \mathrm{id}_{\mathbb{B}^8}$（及非膨胀缺陷反例 `0x330032`）、`0x0`／`0x101`／`0x0000050500000505` 上的非线性粗糙度与奇偶亏损 `[0, 2, 8]`、$7$-格星域预设双测试势 $\Phi_A,\Phi_{\mathrm{harm}}$ 上的高斯—泊松散度裂项恒等 `30 = 30`、固有时滴答率 `[9, 3, 1]` 与预设直线行相位 `[30, 16, 30, 36]` 及差分渡越拍数 `[6, 16, 6, 4]`（$4 < 6 < 16$）、莫顿态空间 `64 = 8 + 56` 分解（`0x9009000000009009` $\cap$ `window42_8` $= \{63\}$）与 $\mathbb{Z}^{64}$ 上 $(H_{\mathbb{Z}}^{\otimes 6})^2 = 64 I_{64}$、$\lVert H_{\mathbb{Z}}^{\otimes 6}\psi\rVert_2^2 = 64\lVert\psi\rVert_2^2$（$\mathbb{Q}^{64}$ 上 $\frac{1}{8}H_{\mathbb{Z}}^{\otimes 6}$）及离散泡利型 $([\mathbf{Z}_0,\mathbf{X}_0]\lvert 0\rangle)_1 = -2$ 配线性 $\Pi_{\mathrm{diag}}^2 = \Pi_{\mathrm{diag}}$、满射 $\mathbb{F}_2$-线性观察投影 `[512 × 8]` 均匀纤维（$4096 = 8 \times 512$）、`bit 3` 布尔叉积三轴闭包 `0x3 ↦ 0x7`（区别于顺序 `[0,4)³` 受防火墙保护［$\mathrm{wallPinhole21} = \mathtt{0x00F000F000D000F0}$］可分离扩张 `0x0000000000000007 ↦ 0x00000000000F000F`）、次协调 $\neg_{\mathcal{K}}(42) = 42$（对角 `0` 对比全空间 `8` 不动点）配任意深度变焦不动点 $W_* = \mathtt{0x0A95A95A95A95A95}$，以及 $\mathbf{u}_{\mathrm{IR}}=(2,3,6)$ 与 $\mathbf{u}_{\mathrm{UV}}=(\frac{2}{49},\frac{3}{49},\frac{6}{49})$ 的凯莱穿腰反射同一（[@ex-ch39-nested-gr-qm-selfref-ten-channel-audit]），均由直接有限整数、有理数与位算术完备核实；
3. **外部经典文献归属（文献结果，未在本书形式化）**：计算宇宙与数字物理学先驱见 K. Zuse（*Rechnender Raum*, Vieweg, 1969）与 E. Fredkin（*Digital Mechanics*, *Physica D* 45, 1990；*An Introduction to Digital Philosophy*, *IJTP* 42, 2003）；量子力学的确定性元胞自动机诠释及信息本体论见 G. 't Hooft（*The Cellular Automaton Interpretation of Quantum Mechanics*, Springer, 2016）与 J. A. Wheeler（*Information, Physics, Quantum: The Search for Links* / *"It from Bit"*, 1990）；无坐标离散单纯曲率引力与高阶时间导数哈密顿不稳定性分别见 T. Regge（*General Relativity without Coordinates*, *Nuovo Cimento* 19, 1961）与 M. Ostrogradsky（*Mém. Acad. Imp. Sci. St.-Pétersbourg* 6, 385, 1850）；块自旋粗粒化与跨尺度重整化群见 L. P. Kadanoff（*Physics* 2, 1966）与 K. G. Wilson（*Rev. Mod. Phys.* 47, 1975）；观察者依赖的关系量子力学与无外部时间静态纠缠钟见 C. Rovelli（*Relational Quantum Mechanics*, *IJTP* 35, 1996）与 D. N. Page & W. K. Wootters（*Phys. Rev. D* 27, 1983）；有理球极参数化、不可定向克莱因流形、平面自相似重铺（rep-tiles）、高维块／椅形代换铺砌及三维手性非周期单砖 `Chair44` 分别见 A. Cayley（1846）、F. Klein（1882）、S. W. Golomb（*Math. Gaz.* 48, 1964）、M. Baake & U. Grimm（*Aperiodic Order, Vol. 1*, Cambridge Univ. Press, 2013）与 Tsiokos（2026，`arXiv:2609.19214v1`）；
4. **统一原胞宇宙模型综合与开放连续统桥梁（`MODEL` / `OPEN`）**：将单层有限离散 `ChairTile64`、跨层射影嵌套极限 $\Omega_\infty$ 以及双载体（`u64` 空间粗粒化 $+$ $\mathbb{Z}^{64}$ 对角捏合）`64 → 8` 瓶颈统一诠释为同时承载广义相对论、量子力学与自指观察者几何类比的形式体系 $\mathfrak{U}_{\mathrm{Nest64}}$（[@def-ch39-nested-unit-cell-universe-model]）严格属 **`MODEL`** 层综合；连续 $\mathrm{SO}(3,1)$ 洛伦兹各向同性涌现、动力学泊松／爱因斯坦—嘉当源耦合与弯曲光线轨迹及 $G_N$ 导出、确定性多尺度玻恩概率律及标准模型／宇宙学参数定量预测严格保持红色 **`OPEN`**（[@prob-ch39-nested-lorentz-isotropy-einstein-and-born]）。
:::

---

**至此，在本书 `MODEL` 统一几何综合框架下（同时诚实保留 [@prob-ch39-nested-lorentz-isotropy-einstein-and-born] 中连续洛伦兹对称性、动力学爱因斯坦—嘉当源耦合与测地线、玻恩测度与标准模型定量参数的 `OPEN` 边界），本节的理论综合合拢为一座自持的几何闭环：在任一选定放大层级上，宇宙在 `64` 元双尺度索引集 $\mathcal{B}_2$ 上严格区分空间占据位板（`u64`）与态空间振幅模（$\mathbb{Z}^{64} \subset \mathbb{Q}^{64}$），免除单层紫外发散与不可计算实数初值；在跨越尺度的纵深里，它又通过物理 `window42_8` 焦点窗、凯莱腰面反射商集 $\mathfrak{M}_{\mathcal{K}}$ 与第三阶扭转克莱因复形 $\mathcal{K}_{16}$ 向内、向外无界嵌套循环，既无托底的死砖，亦无封顶的外球——宏观卦限占据摘要与子卦限粗糙度给出广义相对论静质量、裂项通量与折射钟慢的离散几何代理，亚视界 `Chair44` 相干通道承载沃尔什—帕塞瓦尔叠加、泡利型非对易与线性对角捏合的量子类比骨架，而内嵌其中的满射线性 `[512 × 8]` 有限观察者则在 `Now = 42` 的当下交点处自指地读出并参赞着整座模型宇宙。**

当单层离散的原胞与跨层无尽的嵌套在无球无时的凯莱腰面反射商与三阶克莱因复形里合拢为统一的多尺度时空几何模型，我们便转向经验科学的条件检验场——在下一节 **[§39.17 离散无限嵌套时空几何的候选可检验签名与条件证伪边界（MODEL）](ch39-s47-falsifiable-physical-predictions-vs-continuum-qft-and-flat-lattice.md)** 中，把五组候选可检验签名与条件证伪窗口正面推向连续量子场论与单层平铺晶格的对照检验场！

<a id="nested-universe-full-lab"></a>

::: {.viz src="discrete-nested-gr-qm-selfref-universe-sandbox" height="620"}
`OMEGA//NESTED-UNIVERSE` 完整交互实验室：自由切换 `1 : 2` 标度不变波前（`256 / 256`，`c = 1`）、`(1,1,1)` 粗糙度势阱与 `[6, 16, 6, 4]` 渡越相位倾角、`Chair44` 沃尔什叠加与 `Δ₈` 对角捏合、`[512 × 8]` 观察者纤维配 `Now = 42` 与紫外—红外穿腰折合，以及 `4 × 5` 四切片总览盘（`NUM` / `MODEL`）。
:::
