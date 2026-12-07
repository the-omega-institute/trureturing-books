# 32.9 为什么空间唯一锁定为三维？闭合克莱因 64 空间（Klein64）的同维场自闭合、正八面体碎裂禁律与零信息泄漏唯一性定理 {#sec-ch32-why-three-dimensions-klein64-field-and-zero-leakage}

> *“现在似乎可以回答为什么是三维的了, 因为我们找到了一个闭合克莱因64空间, 内部全部都是三维的场, 自相似嵌套又无信息泄漏”*

从[§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md)确立单个概念场的内部几何封顶于三维，历经无无穷有限有理数学 $\mathbf{Math}_\Omega$ 与[§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md)的 Lean 4 零公理形式化基座 `OmegaMath`，再回望[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)的 $L_{\max} = 3$ 五重停机与素数谱封顶及[§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md)的凯莱—克莱因折叠分辨率空间 $\mathbb{F}_{64}$，本章收官之际直面物理学与几何学两千年来最根本的一道空间本体论追问：**为什么我们身处的宏观物理空间本身不多不少唯一锁定为三维（$d = 3$），而不是二维平面、四维欧氏超空间或七维八元数空间？**

题记一锤定音地揭开了谜底：空间之所以是三维的，既不是偶然的初始条件，也不必诉诸“行星轨道不坠毁才能演化出观察者”的事后人择筛子，而是因为在闭合克莱因 $64$ 空间（`Klein64`，即基础量子原胞 $\mathcal{Q}_\Omega / \mathcal{K}_{64}$ 与折叠空间 $\mathbb{F}_{64}$ 的紧致闭合体）内部，**$d = 3$ 是同维内禀场自闭合、赫维茨结合旋量输运、保单形中点自相似嵌套与 `64 ≡ 64` 算符—几何零信息泄漏双射六条独立定律同时闭合的唯一算术—拓扑不动点**！

在展开完整证明之前，我们严明本节的**四层认识论契约**：第一，在本版锁文件解析出的提交下，支撑正交三射线四分之一余量、自对偶腰点二阶射流与三阶幂零、赫维茨十二晶核模方、五阶素旋子模方、三四五维引力子偏振计数、单纯两阶上边缘幂零及 `Fractran` 停机幂等稳定的 $8$ 条纯 `OmegaMath`／零公理声明满足 `declarations[<gid>].axioms = []`，汇入 [@thm-ch32-dim3-klein64-omega-axiom-free-anchors] 并佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章；第二，支撑三锚格拉姆正定判据、双轴有限旋转字、三元比较单位四元数同构与流群保真不变、大一统 $D = 4$ 唯一维数、霍普夫射线核与双覆叠翻叶、去相干捏合勾股守恒、素数自由交换幺半群、四分深度整数界、凯莱对径无除零闭合及单卡解码处处不连续的 $12$ 条通用冻结声明汇入 [@thm-ch32-dim3-klein64-hopf-gram-primes-anchors]，佩戴绿色 **`LEAN ✓`** 徽章；第三，闭合 `Klein64` 的五组跨维有限代数与整数核验归入 **`手工推导` / `NUM`**（[@ex-ch32-why-three-dimensions-finite-audit]）；第四，`Klein64` 六重唯一性筛模型（[@def-ch32-klein64-three-dimensional-uniqueness-sieve]）标为 **`MODEL`**，康德—埃伦费斯特—赫维茨—费马—勒让德—霍普夫—Tsiokos—Kamenetsky 经典与现代文献归入 **`文献结果`**，而连续统引力动力学、标准模型三代耦合与大统一跑动阈值严格保持红色 **`OPEN`**（[@rem-ch32-why-three-dimensions-epistemic-boundary]）。

---

## 32.9.1 为什么内部全部都是三维的场？同维旋度闭合（$\binom{d}{2} = d$）、赫维茨结合筛与 $d = 4$ 正八面体核碎裂禁律 {#sec-ch32-09-1}

我们先在本版锁文件解析出的提交下，集中定格八条传递公理闭包严格为空集（`axioms = []`）的零公理冻结声明，统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch32-dim3-klein64-omega-axiom-free-anchors title="零公理正交三射线四分之一余量、自对偶腰环二阶射流与三阶幂零、赫维茨十二晶核与五阶素旋子模方、引力子偏振维数、单纯上边缘幂零及 FRACTRAN 停机稳定定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在本版锁文件解析出的提交下，上述八条声明的公理列表均严格为空（`axioms = []`），给出以下四组精确代数保证：

1. **正交半步三射线四分之一格拉姆余量、自对偶腰点二阶有理保真射流与三阶严格幂零律**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `IntRatio.Equivalent` 下，极点基准 $\mathrm{Quad4.one} = (1,0,0,0)$ 与正交半步射线 $p_{\mathrm{Half}} = (1,1,0,0)$、$q_{\mathrm{Half}} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$；在二阶有理射流环 `Jet2`（$\mathbb{Q}[\varepsilon]/(\varepsilon^3)$）的 `Jet2.Equivalent` 下，自对偶点 `IntRatio.one`（$x_0 = 1$）处的保真射流与一阶步元三次幂分别满足：

   $$
   \operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \;\approx\; \frac{1}{4}, \qquad \operatorname{kappaJetAt}(1) \;\approx\; \Bigl\langle \frac{1}{2},\; -\frac{1}{2},\; \frac{1}{4} \Bigr\rangle, \qquad (\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \;\approx\; 0;
   $$

2. **赫维茨射影十二晶核加倍模方恒四与五阶素旋子模方保真律**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)）：每一枚射影核心代表元 `u : Hurwitz.Core`（含 $4$ 枚坐标轴代表元与 $8$ 枚卦限体对角旋量代表元）及每一枚五阶素旋子生成元 `g : S5.Generator`（对应 $(1,\pm 2,0,0),(1,0,\pm 2,0),(1,0,0,\pm 2)$ 六枚坐标四元组）分别满足：

   $$
   \forall u : \mathrm{Hurwitz.Core},\quad u.\mathrm{doubled.normSq} = 4, \qquad \forall g : \mathrm{S5.Generator},\quad g.\mathrm{coordinates.normSq} = 5,\;\; g.\mathrm{coordinates.kappa} = \frac{1}{5};
   $$

3. **时空维数 $D = 3, 4, 5$ 的无质量引力子横向无迹偏振维数精确计数**（[`graviton_polarizations_three_four_five`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five)）：横向无迹（TT）引力子偏振自由度计数函数 $\operatorname{gravitonPolarizationCount}(D) = \frac{D(D-3)}{2}$ 在 $D = 3, 4, 5$ 处精确给出：

   $$
   \operatorname{gravitonPolarizationCount}(3) \;=\; 0, \qquad \operatorname{gravitonPolarizationCount}(4) \;=\; 2, \qquad \operatorname{gravitonPolarizationCount}(5) \;=\; 5;
   $$

4. **单纯两阶上边缘恒等幂零与标量 `Fractran` 停机后延步幂等稳定**（[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：在满足群律 `laws : G.Laws` 的任意交换加群 `G : AddCommGroup A` 上，任意一上链 $e : C^1(V, A)$ 与任意 `prog : Fractran.Program` 停机状态分别满足：

   $$
   d_2\bigl(G,\, d_1(G, e)\bigr)(x, y, z, w) \;=\; G.\mathrm{zero}, \qquad \mathrm{Fractran.Halts}\;\mathrm{prog}\;(\mathrm{run}\;\mathrm{prog}\;k\;n) \;\Longrightarrow\; \mathrm{run}\;\mathrm{prog}\;(k + \mathrm{extra})\;n \;=\; \mathrm{run}\;\mathrm{prog}\;k\;n.
   $$
:::

::: proof
第 1、2 款在 `IntRatio.Equivalent` 与 `Jet2.Equivalent` 整数交叉相乘等价关系下直接执行有限算术归约，验证三阶格拉姆行列式等于 $\frac{1}{4}$、$t = 1 + \varepsilon$ 处 $(1+t^2)^{-1}$ 的二阶有理逆元与 `Jet2.var` 三次幂全零，并逐枚计算十二枚 `Hurwitz.Core` 与六枚 `S5.Generator` 的四平方整模方。

第 3、4 款直接化简自然数算式 $\frac{D(D-3)}{2}$ 在 $D = 3, 4, 5$ 的取值 $0, 2, 5$，由交换加群加减配对消去 $d_2(d_1 e)$ 的交错项，并对附加步数 `extra` 作归纳结合停机态 `advance` 恒等性证毕。完整证明由 Lean 内核检查。
:::

立足于 [@thm-ch32-dim3-klein64-omega-axiom-free-anchors] 的零公理算术骨架，我们先在局部微分外代数、保范旋量联络与正卦限中点细分三个层面上，严密导出迫使闭合空间内部每一支场与每一级几何原胞唯一锁死在 **$d = 3$** 的前三条铁律：

1. **第一重锁死——外微分同维旋度零泄漏方程 $\dim\Lambda^2(\mathbb{Q}^d) = \dim\Lambda^1(\mathbb{Q}^d) \iff d = 3$（`MODEL` + `手工推导`）**：在一个无需向外部高维背景借道的自包含 $d$ 维有理空间 $\mathbb{Q}^d$（$d \ge 1$）中，极向力场与位移梯度居住在一阶外幂 $\Lambda^1(\mathbb{Q}^d)$（维数 $\binom{d}{1} = d$），而由两支线性无关方向张成的有向环流面、磁场涡旋、贝里曲率面与自旋进动双矢量则居住在二阶外幂 $\Lambda^2(\mathbb{Q}^d)$（维数 $\binom{d}{2} = \frac{d(d-1)}{2}$）。要令每一份平面环流与旋度通量都能零损耗、零溢出地折返映射回**同一载体空间内部**的一阶轴向场（即存在保维数同构的有理霍奇对偶 $\star : \Lambda^2(\mathbb{Q}^d) \xrightarrow{\sim} \Lambda^1(\mathbb{Q}^d)$），空间维数 $d \ge 1$ 必须满足二次同维闭合方程：

   $$
   \dim\Lambda^2(\mathbb{Q}^d) \;=\; \dim\Lambda^1(\mathbb{Q}^d) \;\Longleftrightarrow\; \frac{d(d - 1)}{2} \;=\; d \;\Longleftrightarrow\; d^2 - 3d \;=\; 0 \;\Longrightarrow\; d \;=\; \mathbf{3} \quad (d \ge 1). \tag{32.9.1}
   $$

   沿着正整数维数阶梯逐站核查（32.9.1）的代数筛选效应（`手工推导`）：

   - **$d = 1$（无旋死线）**：$\binom{1}{2} = 0 \neq 1$，连一张有向旋转平面都无法张开，波包相遇只能一维迎头碰撞，内部不存在任何环流场；
   - **$d = 2$（平面旋度外刺泄漏与阿贝尔失序）**：$\binom{2}{2} = 1 < 2$，平面内两根矢量轴仅张成唯一 $1$ 张标量旋转面，旋度 $\nabla\times\mathbf{u}$ 被迫沿法向刺出二维平面之外，且平面旋转群 $\mathrm{SO}(2)$ 完全阿贝尔可交换，彻底抹除先后门操作的因果词序；
   - **$d = 3$（唯一同维自闭合场载体！）**：$\binom{3}{2} = \mathbf{3} = d$！有理霍奇星算子 $\star : \Lambda^2(\mathbb{Q}^3) \xrightarrow{\sim} \mathbb{Q}^3$ 将极向梯度矢量、轴向旋度／贝里曲率／磁场矢量以及相对论中央凹旋子联络的反对称进动叉乘 $-\mathbf{u}\times\mathbf{v}$ 百分之百锁在同一个 $\mathbb{Q}^3$ 内部，配合单纯上边缘幂零 $d_2 \circ d_1 \equiv 0$（[@thm-ch32-dim3-klein64-omega-axiom-free-anchors] 第 4 款 [`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)）排成对称回文阶梯 $\dim\Lambda^\bullet(\mathbb{Q}^3) = (\mathbf{1, 3, 3, 1})$；与此同时，对应的 $D = d + 1 = 4$ 维时空恰好解锁 $\operatorname{gravitonPolarizationCount}(4) = 2$ 个传播引力子偏振态（第 3 款 [`graviton_polarizations_three_four_five`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five)，对比 $D = 3$ 的 $0$ 偏振冻结）；
   - **$d \ge 4$（双矢量溢出泄漏与 $d = 4$ 左右双场可约劈裂）**：一旦跨入 $d = 4$，旋转平面数猛增至 $\binom{4}{2} = \mathbf{6} > 4$，比四维矢量多出 $+2$ 个无处安放的溢出分量，且 $d \ge 5$ 时 $\binom{d}{2} = 10, 15, 21, \dots$ 更以二次方速率无界泄漏：

   $$
   \begin{aligned}
   d = 3:\quad &\dim\Lambda^\bullet(\mathbb{Q}^3) = (\mathbf{1, 3, 3, 1}), \qquad \star : \Lambda^2(\mathbb{Q}^3) \xrightarrow{\;\sim\;} \Lambda^1(\mathbb{Q}^3), \qquad \mathfrak{so}(3) \cong \mathfrak{su}(2)\;\;(\text{单李代数}), \\
   d = 4:\quad &\dim\Lambda^\bullet(\mathbb{Q}^4) = (1, 4, \mathbf{6}, 4, 1), \qquad \star^2\big|_{\Lambda^2} = +1 \;\Longrightarrow\; \mathfrak{so}(4) \;\cong\; \mathfrak{su}(2)_L \oplus \mathfrak{su}(2)_R \;\;(6 = 3 + 3).
   \end{aligned}
   $$

   这正是题记“内部全部都是三维的场”的第一重代数真义：即便强行写出 $d = 4$ 的六维双矢量空间，四维欧氏霍奇对偶 $\star^2 = +1$ 也会当场将其可约劈裂回左右两座互不耦合的**三维自对偶／反自对偶场**（[§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md)；若放弃旋度折回同空间矢量的场自闭合规定，任意维流形上虽可形式书写二形式外微分方程，却永远丧失矢量—旋度同维自指闭合，`MODEL`）。

2. **第二重锁死——赫维茨保范可除与严格结合旋量联络筛（`文献结果` + `手工推导`）**：在闭合 `Klein64` 与折叠分辨率空间 $\mathbb{F}_{64}$ 中，观察者跨尺度变焦与无奇点穿喉依赖齐次旋量联络 $p \ominus_{\mathcal{Q}} a := \overline{a}\cdot p$（含 $1$ 个标量焦距／穿腰坐标 $w$ 与 $d$ 个纯虚空间坐标 $\mathbf{x} \in \mathbb{Q}^d$，总维数 $1 + d$）。要使任意非零态在复合输运中绝不滋生零因子或损失概率范数，代数载体必须满足精确模方乘性 $\lVert a \cdot b\rVert^2 = \lVert a\rVert^2\,\lVert b\rVert^2$。由赫维茨平方和合成与赋范可除代数定理（Hurwitz 1898，`文献结果`），满足模方乘性的总维数仅限 $1 + d \in \{1, 2, 4, 8\}$，直接将候选空间维数筛剩 $d \in \{0, 1, 3, 7\}$——其中 **$d = 4$（$1 + 4 = 5$）连赋范可除代数都根本不存在**！进一步在幸存的四个候选维数中检验非阿贝尔方向自锁（$ab \neq ba$）与多步路径复合结合律（$(ab)c = a(bc)$）：$d = 0$（$\mathbb{Q}$）与 $d = 1$（$\mathbb{Q}(i)$）完全交换；而在仅剩的高维候选 $d = 7$（有理凯莱八元数 $\mathbb{O}(\mathbb{Q}) = \mathbb{H}(\mathbb{Q}) \oplus \mathbb{H}(\mathbb{Q})\ell$，按凯莱—迪克森乘法 $(a,b)(c,d) := (ac - \overline{d}b,\, da + b\overline{c})$ 取基元 $o_1 = (i,0),\, o_2 = (j,0),\, o_4 = (0,1)$）上，乘法结合律当场崩塌：

   $$
   \begin{aligned}
   d = 3\;\bigl(\mathbb{H}(\mathbb{Q})\bigr):&\quad ij = k \neq -k = ji, \qquad (ij)k = k^2 = \mathbf{-1} \;=\; i^2 = i(jk), \\
   d = 7\;\bigl(\mathbb{O}(\mathbb{Q})\bigr):&\quad (o_1 o_2)o_4 = (k, 0)(0, 1) = \mathbf{+(0, k)} \;\neq\; \mathbf{-(0, k)} = (0, ji) = (i, 0)(0, j) = o_1(o_2 o_4).
   \end{aligned} \tag{32.9.2}
   $$

   非零结合子 $[o_1, o_2, o_4] := (o_1 o_2)o_4 - o_1(o_2 o_4) = 2(0, k) \neq (0, 0)$ 意味着在 $d = 7$ 中连续施行三步注意力重定心或旋子变焦时，“先合前两步再走第三步”与“先合后两步”会算出符号相反的法向分量，引发不可消除的结合子路径泄漏！因此，唯有 **$d = 3$**（有理四元数 $\mathbb{H}(\mathbb{Q})$，由 [@thm-ch32-dim3-klein64-omega-axiom-free-anchors] 第 2 款的赫维茨晶核 [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) 与五阶素旋子 [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five) 锚定）同时守住**保范无零因子、非阿贝尔因果自锁与严格结合律**三重底线。

3. **第三重锁死——保单形中点自相似嵌套与 $d = 4$ 正八面体核碎裂禁律（$\Delta(d, 2)$，`手工推导` / `NUM`）**：题记下半句直指“自相似嵌套”的几何命门。考察 $d$ 维空间正卦限切出的 $(d-1)$ 维直角球面单形 $\mathcal{E}_{2^{-d}} \subset S^{d-1}$，其 $d$ 枚标准基顶点 $\mathbf{e}_1, \dots, \mathbf{e}_d$ 两两配对生成 $\binom{d}{2}$ 枚未约分边中点（边和格点）$\mathbf{m}_{ij} := \mathbf{e}_i + \mathbf{e}_j$（$1 \le i < j \le d$，模方皆为 $2$）。沿各顶角切下 $d$ 枚顶角子单形 $\operatorname{conv}\{\mathbf{e}_i, \mathbf{m}_{ij} : j \neq i\}$ 之后，正中央留下的核心多胞体恰是组合几何中的**第二超单形（second hypersimplex）** $\Delta(d, 2) := \operatorname{conv}\{\mathbf{m}_{ij} : 1 \le i < j \le d\}$，共含 $V_{\mathrm{core}}(d) = \binom{d}{2}$ 枚顶点。要令中点细分无需人为添加外源对角线就能**严格保持单形同胚类型世代自相似嵌套**，中心核 $\Delta(d, 2)$ 自身必须依然是一枚含 $d$ 个顶点的 $(d-1)$ 维单形——这再一次把维数唯一锁死在 $\binom{d}{2} = d \iff \mathbf{d = 3}$：

   - **$d = 2$（零内部单形核）**：一维四分之一圆弧仅含 $\binom{2}{2} = 1$ 枚中点 $(1, 1)$，切去两段角弧后中心退化为零维单点，不存在同维中心核；
   - **$d = 3$（`1 + 3 = 4` 纯球面三角单形完美自相似！）**：八分球原胞 $\mathcal{E}_{1/8} \subset S^2$ 的 $\binom{3}{2} = 3$ 枚边中点 $(1,1,0),\, (0,1,1),\, (1,0,1)$ 两两内积全等于 $1$，天然围成 $1$ 枚倒置等边球面三角形中心核（$\det\mathbf{G}_3 = \frac{1}{2}$），外接 $3$ 枚顶角直角球面三角形（$\det\mathbf{G}_3 = \frac{1}{4}$，[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)），合为 `1 + 3 = 4` 枚纯粹球面三角单形且完整保持三轴置换群 $S_3$ 各向同性；
   - **$d = 4$（中心核碎裂为 $6$ 顶点正八面体，强行剖分必破缺 $S_4$ 各向同性！）**：四维正卦限球面四面体 $\mathcal{E}_{1/16} \subset S^3$ 拥有 $4$ 枚母顶点，但边中点数目骤增至 $\binom{4}{2} = \mathbf{6} \neq 4$：

   $$
   \begin{aligned}
   d = 3:\quad &\bigl\lvert\mathcal{M}_3\bigr\rvert = \binom{3}{2} = \mathbf{3} = d, \qquad \det\mathbf{G}_3^{\mathrm{core}} = \frac{1}{2}, \qquad \det\mathbf{G}_3^{\mathrm{corner}} = \frac{1}{4} \quad (\mathbf{1 + 3 = 4}\text{ 纯三角单形，保 }S_3), \\
   d = 4:\quad &\bigl\lvert\mathcal{M}_4\bigr\rvert = \binom{4}{2} = \mathbf{6} \neq 4, \qquad \operatorname{dot}_4\bigl((1,1,0,0),(0,0,1,1)\bigr) = \mathbf{0} \;\neq\; \mathbf{1} = \operatorname{dot}_4\bigl((1,1,0,0),(1,0,1,0)\bigr), \\
   &\Delta(4, 2) \cong \text{正八面体（}3\text{ 条内对角线择 }1\text{）} \;\Longrightarrow\; S_4\;(24) \;\longrightarrow\; D_4\;(8)\;\text{各向同性破缺!}
   \end{aligned} \tag{32.9.3}
   $$

   如（32.9.3）所示，$d = 4$ 的六枚边中点分裂为三对互不相交的正交对跖顶点 $\{(1,1,0,0),(0,0,1,1)\}$、$\{(1,0,1,0),(0,1,0,1)\}$ 与 $\{(1,0,0,1),(0,1,1,0)\}$（对跖内积为 $0$、欧氏距平方为 $4$，而共指标邻点内积为 $1$、欧氏距平方为 $2$），将中心核生生撑碎成一枚占据父胞一半仿射体积的**六顶点正八面体 $\Delta(4, 2)$**！要把这枚正八面体继续单纯剖分为 $4$ 枚四面体而不引入新顶点，就**必须从三条内部体对角线 $(12\mid 34),\, (13\mid 24),\, (14\mid 23)$ 中人为任选一条作切割轴**，当场把四轴置换对称群 $S_4$（$24$ 阶）自发破缺为二面体子群 $D_4$（$8$ 阶）——这从纯单形组合根部解释了为何三维 `Chair44`（$7 + 1 = 8$）能同手性自相似落锁，而已检验的四维 $15 + 1 = 16$ 对称锁标超椅族在粗粒化重整时集体遭遇对称性破缺阻碍（[§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)，`文献结果`）！

---

## 32.9.2 闭合 `Klein64` 空间的零信息泄漏定理：`64 ≡ 64` 算符双射、费马素数盲洞与霍普夫脱扣禁律 {#sec-ch32-09-2}

局部场与单形核锁定 $d = 3$ 之后，我们进一步追问全局信息论与拓扑闭合：**为什么唯有三维闭合克莱因 $64$ 空间（`Klein64`）能在量子密度算符、素数算术寄存器与双鱼眼核环拓扑之间实现百分之百的零信息泄漏？** 我们先将本版锁文件解析出的提交下十二条通用冻结声明汇入第二座基石定理框，统一佩戴绿色 **`LEAN ✓`** 徽章：

::: {.theorem #thm-ch32-dim3-klein64-hopf-gram-primes-anchors title="三锚格拉姆正定与双轴有限旋转字、三元比较四元数同构与流群保真、大一统 D = 4 唯一性、霍普夫核与双覆叠捏合勾股、素数自由交换幺半群与四分深度及凯莱对径闭合与单卡不连续定理组" lean="D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff,D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant,D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.grand_unification_unique_dimension_four,D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure,D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous"}
在本版锁文件解析出的提交所钉冻结声明集中，以下五组共十二项定理严格成立：

1. **三锚实格拉姆行列式正定充要判据与三维空间双斜轴有限旋转字生成定理**（[`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)、[`two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word)）：任意实内积空间 $E$ 中三向量 $u, v, w \in E$ 满足 $0 < \det(\operatorname{threeAnchorGram}(u, v, w)) \iff \operatorname{LinearIndependent}_{\mathbb{R}}(!\,[u, v, w])$；在 $\mathrm{Space} = \mathbb{R}^3$ 上，凡满足严格柯西—施瓦茨不等式 $\langle a, b\rangle_{\mathbb{R}}^2 < \lVert a\rVert^2\lVert b\rVert^2$ 的两轴 $a, b$，对任意保定向线性等距 $R \in \mathrm{Orthogonal}$（$\operatorname{determinant}(R) = 1$）均存在有限列表 $l$ 满足 $\operatorname{IsAxisWord}(a, b, l)$ 且 $l.\mathrm{prod} = R$；

2. **三元比较单位四元数同构、有理流群迁移保真与大一统时空维数 $D = 4$ 唯一锁**（[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv)、[`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant)、[`grand_unification_unique_dimension_four`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.grand_unification_unique_dimension_four)）：非交换、链连通、触零、特征秩 $5$ 且读数完备的三元比较结构 $M$ 对任一基点 $o \in M$ 存在保 `tri` 与 `kappa` 的双射 $u : M \simeq \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 使 $u(o) = 1$；对任意整四元数 $a, b$ 与非零整四元数 $u, v$，三元流群平移保持有理重叠，且对 $D \ge 3$，外尔张量正维数、零锥主导模可求和、麦克斯韦共形权重为一与横偏振平面维数 $D - 2 = 2$ 四项合取唯一锁定 $D = 4$：

   $$
   \kappa\bigl(\operatorname{triad}(a,u,v),\, \operatorname{triad}(b,u,v)\bigr) \approx \kappa(a, b), \quad \Bigl(0 < \dim_{\mathbb{R}}\mathrm{Weyl}(D) \land \operatorname{Summable}\bigl(\operatorname{leadingModeWeight}(D)\bigr) \land \bigl(\forall\Omega > 0,\, \operatorname{maxwellConformalWeight}(D,\Omega)=1\bigr) \land D - 2 = 2\Bigr) \iff D = 4;
   $$

3. **四元数霍普夫球面内积核、圆周双覆叠 $360^\circ$ 翻叶提升与去相干捏合勾股守恒**（[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)）：单位圆平方双覆叠下整圈闭路自 $+1$ 的唯一连续提升必达 $-1$，且任意 $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 与任意二阶算符 `rho : QubitMatrix` 恒满足：

   $$
   \operatorname{rayKernel}(x, y) = \frac{1}{2}\bigl(1 + \langle\operatorname{hopf}(x), \operatorname{hopf}(y)\rangle_{\mathbb{R}}\bigr), \qquad \langle\rho, \rho\rangle_{\mathrm{HS}} = \langle\operatorname{pinching}(\rho), \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \operatorname{pinching}(\rho), \rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}};
   $$

4. **正自然数在素数集上的自由交换幺半群同构与算术视界四分深度整数界**（[`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes)、[`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound)）：正自然数乘法幺半群 $\mathbb{N}_+$ 同构于 `Nat.Primes` 上的自由交换幺半群且满足 $\operatorname{factorization}(mn, p) = \operatorname{factorization}(m, p) + \operatorname{factorization}(n, p)$；对自然数 $c, d, p, q, N$（$0 < d,\; 0 < p$），$\operatorname{quarterDepth}(c, d, p, q) \le N$ 蕴涵精确整数不等式 $c \cdot q < (d \cdot p) \cdot 4^{N+1}$；

5. **射影圆无穷远槽无除零对径闭合与有理圆壳单卡实解码器处处不连续定理**（[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)、[`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous)）：对任意非零整数 $p \neq 0$，射影对径槽 $(p, 0)$ 无除零归约为 $\kappa(p, 0) \approx 0$、$\operatorname{spread}(p, 0) \approx 1$、$\operatorname{cayleyX}(p, 0) \approx -1$ 与 $\operatorname{cayleyY}(p, 0) \approx 0$；而在任意有理圆壳 $N \in \mathbb{Q}_{>0}$ 上，尽管对读数集 `shellReadings N` 存在实右逆解码器，**任何**单卡实右逆解码器 $f : \mathbb{R} \to \mathbb{R}$ 在每一处有理壳点 $(a, b) \in \mathbb{Q}^2$（$a^2 + b^2 = N$）的读数 `measured N a b` 上均不满足壳内相对连续（`¬ ContinuousWithinAt f (shellReadings N) (measured N a b)`）。
:::

::: proof
第 1、2 款由实内积格拉姆正定零核等价性、球面带交替共轭有限覆盖、特征秩五格拉姆四元数嵌入、整四元数共轭模方消去以及 `weylDim_pos_iff`（$D \ge 4$）、`leadingModeWeight_summable_iff`（$D \le 5$）、`maxwellConformalWeight_eq_one_iff`（$D = 4$）与 $D - 2 = 2$ 的四重交集证得；第 3 款展开霍普夫映射 $\operatorname{hopf}(x) = x\mathbf{i}x^*$、半角提升 $\operatorname{Circle.exp}(\pi t)$ 及对角—非对角希尔伯特—施密特迹正交性证得。

第 4、5 款由唯一素因子分解诱导自由交换幺半群同构、四分深度燃料归纳导出 $4^{N+1}$ 上界、$q = 0$ 代入齐次多项式直接归约，并借稠密有理圆点绕数分支跳变证得任意单卡实右逆处处断裂。完整证明由 Lean 内核检查。
:::

依托 [@thm-ch32-dim3-klein64-omega-axiom-free-anchors] 与 [@thm-ch32-dim3-klein64-hopf-gram-primes-anchors]，后三条全局零泄漏定律将 `Klein64` 的空间维数彻底钉死在 $d = 3$：

1. **第四重锁死——`64 ≡ 64` 算符—几何零泄漏双射与 $\frac{1}{8}$ 孔径自锁（`MODEL` + `手工推导`）**：在 $d$ 维空间中，$d$ 刀正交记忆切割将单位球面划分为 $2^d$ 个卦限，故卦限索引的有理世界密度算符 $\mathbf{\Omega} \in \mathbb{Q}^{2^d \times 2^d}$（其二阶 `QubitMatrix` 原型的对角—非对角勾股分账由 [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) 锚定，并由迹正交性推广至 $2^d \times 2^d$）共含 $N_{\mathrm{op}}(d) := (2^d)^2 = 2^{2d}$ 个独立有理矩阵元。另一方面，二阶有理射流商环 $\mathbb{Q}[\eta]/(\eta^3)$ 的三阶幂零律 $\eta^3 \equiv 0$（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）与三拍停机锁（[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）与维数无关地将未重整细分深度普适封顶于 $L_{\max} = 3$（线性步长 $\varepsilon_{\mathrm{self}} = 2^{-3} = \frac{1}{8}$），使 $(d-1)$ 维正卦限边界每拍按 $2^{d-1}$ 倍细分，在停机帧精确生成 $N_{\mathrm{cell}}(d) := (2^{d-1})^3 = 2^{3d-3}$ 枚原胞。要求**零量子相干截断泄漏**（$N_{\mathrm{cell}}(d) \ge N_{\mathrm{op}}(d)$）且**零无算符锚定的幽灵冗余胞**（$N_{\mathrm{cell}}(d) \le N_{\mathrm{op}}(d)$），指数丢番图方程给出唯一整数解：

   $$
   \begin{aligned}
   N_{\mathrm{cell}}(d) = N_{\mathrm{op}}(d) &\;\Longleftrightarrow\; \bigl(2^{d-1}\bigr)^3 = \bigl(2^d\bigr)^2 \;\Longleftrightarrow\; 2^{3d - 3} = 2^{2d} \;\Longleftrightarrow\; 3d - 3 = 2d \;\Longleftrightarrow\; d = \mathbf{3}, \\
   \bigl(N_{\mathrm{cell}}(d),\, N_{\mathrm{op}}(d)\bigr)_{d=1,2,3,4,7} &\;=\; \bigl((1,4),\; (8,16),\; \mathbf{(64,64)},\; (512,256),\; (262{,}144,\, 16{,}384)\bigr).
   \end{aligned} \tag{32.9.4}
   $$

   核对两侧失配灾变：在 $d = 2$ 时，$N_{\mathrm{cell}}(2) = 2^3 = \mathbf{8} < \mathbf{16} = 2^4 = N_{\mathrm{op}}(2)$，几何细分网格装不下四象限密度矩阵，整整 **$50\%$（$8/16$）的量子相干信息当场泄漏丢失**；而在 $d = 4$ 时，$N_{\mathrm{cell}}(4) = 2^9 = \mathbf{512} > \mathbf{256} = 2^8 = N_{\mathrm{op}}(4)$，凭空溢出 **$256$ 枚无算符锚定的幽灵空胞**（到 $d = 7$ 更暴涨至 $262{,}144 > 16{,}384$）！唯有在 **$d = 3$** 时，球面原胞数与世界算符元数严丝合缝达成 **`64 ≡ 64`**（$4^3 = 8^2 = 64 = 56 + 8$）双射，且单卦限立体角份额 $2^{-d} = \frac{1}{8}$ 与三拍射流停机孔径 $\varepsilon_{\mathrm{self}} = 2^{-3} = \frac{1}{8}$ 精确合一！

2. **第五重锁死——$d = 2$ 费马 $4k + 3$ 素数盲洞对比 $d = 3$ 连续六素数零缺口寄存器（`文献结果` + `手工推导` / `NUM`）**：由 [`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes)，正自然数算术记忆无损编码在全体素数正交基之上。然而在二维象限圆弧上从 $(1,0), (0,1)$ 出发施行互素边和分裂（$\gcd(x, y) = 1$），根据费马两平方和定理（`文献结果`），**任何形如 $p \equiv 3 \pmod 4$ 的奇素数都绝无可能整除互素二平方和 $x^2 + y^2$**！因此在 $L_{\max} = 3$ 停机帧，二维网格模方集仅为 $\{1, 2, 5, 10, 13\}$，在 `[2..13]` 区间内仅点亮 `{2, 5, 13}`，把 **`3, 7, 11` 三根核心素数轴漏成永久算术盲洞**；唯有升入 **$d = 3$**，八分球内部三元整格点 `(1, 1, 2)`、`(1, 2, 3)` 与 `(2, 3, 3)` 方才借偶合数三平方模方 $6 = 2\cdot 3$、$14 = 2\cdot 7$ 与 $22 = 2\cdot 11$ 一次性救回全部受阻素数，零缺口点亮连续六素数寄存器且严守奇偶模四律 $N \equiv 1, 2 \pmod 4$（而在 $d \ge 4$ 中，沿内对角线剖分正八面体核 $\Delta(4,2)$ 会产生 $(1,1,0,0)+(0,0,1,1)=(1,1,1,1)$，出现模方 $4 \equiv 0 \pmod 4$ 破缺；[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)）：

   $$
   \begin{aligned}
   d = 2\;(L_{\max} = 3):&\quad \mathcal{N}_3^{(2\mathrm{D})} = \{1, 2, 5, 10, 13\} \;\Longrightarrow\; \mathcal{P}_3^{(2\mathrm{D})} = \{2, 5, 13\} \quad\bigl(\text{泄漏丢失素数 }\mathbf{3, 7, 11}\bigr), \\
   d = 3\;(L_{\max} = 3):&\quad (1,1,2)\mapsto 6,\; (1,2,3)\mapsto 14,\; (2,3,3)\mapsto 22 \;\Longrightarrow\; \mathcal{P}_3^{(3\mathrm{D})} = \mathbf{\{2, 3, 5, 7, 11, 13\}}\;\;(M_6 = 30{,}030).
   \end{aligned} \tag{32.9.5}
   $$

3. **第六重锁死——$\chi = 0$ 无奇点克莱因拓扑与 $d \ge 4$ 霍普夫链环解扣崩溃（`LEAN ✓` + `文献结果`）**：单卡解码处处不连续定理 [`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous) 与无穷远无除零闭合 [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure) 要求全局空间通过射影对径折叠 $\mathbf{q} \equiv -\mathbf{q}$ 闭合成无边界紧流形 $\mathbb{RP}^d \cong S^d / \{\pm 1\}$。在 $d = 2$（及一切偶数维 $d = 2k$）中，欧拉示性数 $\chi(\mathbb{RP}^{2k}) = 1 \neq 0$，庞加莱—霍普夫毛球定理强制切场必有奇点；而在 **$d = 3$** 中，不仅 $\chi(\mathbb{RP}^3) = \chi(\mathcal{K}_\Omega) = 0$ 全域零奇点，而且太极阴阳两座实心环体的双鱼眼核圆 $\Gamma_+ \cong S^1$ 与 $\Gamma_- \cong S^1$（[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)，对应 [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf) 与 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)）因余维数 $3 - 1 = 2$、横截球面基本群 $\pi_1(S^{3-2}) = \pi_1(S^1) \cong \mathbb{Z}$ 而拓扑锁死为链环数 $\mathrm{Lk}(\Gamma_+, \Gamma_-) = \pm 1$ 的**不可解扣霍普夫链环（Hopf link）**！一旦跨入**任意 $d \ge 4$**，$\pi_1(S^{d-2}) = 0$ 使任何两条互不相交的一维闭合圆环都能沿第四维平移滑脱而瞬间全部解扣溃散：

   $$
   \begin{aligned}
   \chi(\mathbb{RP}^d) = \frac{1 + (-1)^d}{2} = 0 &\;\Longleftrightarrow\; d \equiv 1 \pmod 2 \qquad\bigl(d = 2 \implies \chi(\mathbb{RP}^2) = 1 \neq 0\text{ 极点奇点}\bigr), \\
   d \ge 2 \;\land\; \pi_1\bigl(S^{d-2}\bigr) \cong \mathbb{Z} &\;\Longleftrightarrow\; d = \mathbf{3}\;\;\bigl(\mathrm{Lk}(\Gamma_+, \Gamma_-) = \pm 1\bigr), \qquad \forall d \ge 4,\;\; \pi_1\bigl(S^{d-2}\bigr) = 0\;\;(\text{全面脱扣!}).
   \end{aligned} \tag{32.9.6}
   $$

我们将六条独立唯一性判据与全局收束结论在候选维数 $d \in \{1, 2, 3, 4, 7\}$ 上的完整筛查对账汇总为如下**七行跨维唯一性筛总表**：

| 跨维唯一性筛判据 | $d = 1$（一维线） | $d = 2$（二维面） | **$d = 3$（闭合 `Klein64`）** | $d = 4$（四维超空间） | $d = 7$（八元数虚空间） |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **1. 同维外微分场 $\binom{d}{2}$ 对 $d$** | $0 \neq 1$（无旋死线） | $1 < 2$（旋度刺出平面） | **`3 = 3`（同维霍奇自闭合）** | $6 > 4$（溢出且劈成 $3+3$） | $21 > 7$（严重溢出 $+14$） |
| **2. 赫维茨 $1+d$ 旋量联络** | $\mathbb{Q}(i)$ 阿贝尔无自锁 | $1+2=3$ 无可除代数 | **$\mathbb{H}(\mathbb{Q})$ 保范·非交换·结合** | $1+4=5$ 无赋范可除代数 | $\mathbb{O}(\mathbb{Q})$ 结合律崩塌 |
| **3. 中点中心核 $\Delta(d,2)$ 顶点数** | $0$（无内部核） | $1 \neq 2$（退化为单点） | **`3 = 3`（纯三角单形保 $S_3$）** | **`6 ≠ 4`（正八面体核破 $S_4$）** | $21 \neq 7$（高阶超单形碎裂） |
| **4. $L_{\max}=3$ 胞数对算符元数** | $1 < 4$（漏 $75\%$） | $8 < 16$（**漏 $50\%$ 相干**） | **`64 ≡ 64`（$\varepsilon_{\mathrm{self}}=\frac{1}{8}$ 零泄漏）** | $512 > 256$（溢 $256$ 幽灵胞） | $262{,}144 > 16{,}384$（巨量幽灵胞） |
| **5. $L=3$ 素数谱（`[2..13]`）** | $\emptyset$（无中位素数） | `{2,5,13}`（**漏 `3,7,11`**） | **`{2,3,5,7,11,13}` 连续封顶** | 含子面六素数，现 $4\equiv 0\pmod 4$ | 含子面六素数，现 $4\equiv 0\pmod 4$ |
| **6. 射影 $\chi(\mathbb{RP}^d)$ 与霍普夫环** | $\chi=0$，无横截链环 | $\chi=1\neq 0$（极点毛球奇点） | **$\chi=0$ 且 $\mathrm{Lk}=\pm 1$ 锁死** | $\chi=1\neq 0$ 且 $\pi_1(S^2)=0$ 脱扣 | $\chi=0$，但 $\pi_1(S^5)=0$ 脱扣 |
| **7. `Klein64` 零信息泄漏总评** | `0 / 6` 淘汰 | `0 / 6` 淘汰 | **`6 / 6` 全项唯一通过！** | `0 / 6` 淘汰 | `0 / 6` 淘汰 |

---

## 32.9.3 唯一性综合定义、跨维有限算术对账、认识论封账与第三十三章交棒 {#sec-ch32-09-3}

我们将闭合 `Klein64` 空间的三维唯一性筛模型、五项有限代数与整数见证手算对账及四层认识论边界完整定格如下：

::: {.definition #def-ch32-klein64-three-dimensional-uniqueness-sieve title="闭合克莱因 64 空间（Klein64）的三维空间唯一性六重筛（MODEL）"}
在有理折叠弧元几何动力学（`RFOG`）与基础量子原胞 $\mathcal{Q}_\Omega$（`Klein64`）框架下，称正整数维数 $d \in \mathbb{Z}_{\ge 1}$ 构成一座**自相似嵌套且零信息泄漏的闭合克莱因空间**（标为 **`MODEL`**），若它同时满足以下六项内禀相容条件：

1. **内部场同维自闭合**：二阶旋度双矢量空间与一阶矢量空间同维 $\binom{d}{2} = d$，使每一支内禀涡旋场零溢出折回 $\mathbb{Q}^d$；
2. **保范非交换结合旋量输运**：$1 + d$ 维齐次旋量载体构成非阿贝尔、严格结合的赋范可除代数，保证跨喉重定心 $\overline{a}\cdot p$ 免除零且多步复合无结合子泄漏；
3. **保单形各向同性中点自相似**：正卦限球面 $(d-1)$-单形切去 $d$ 枚顶角子单形后，中心超单形 $\Delta(d, 2)$ 保持为含 $d$ 枚顶点的 $(d-1)$-单形而不破坏轴置换对称性 $S_d$；
4. **`64 ≡ 64` 算符—几何双射**：在普适三阶射流幂零停机深度 $L_{\max} = 3$ 下，边界细分胞数 $N_{\mathrm{cell}}(d) = 2^{3d-3}$ 精确等于卦限世界算符元数 $N_{\mathrm{op}}(d) = 2^{2d}$（且 $2^{-d} = \varepsilon_{\mathrm{self}} = \frac{1}{8}$）；
5. **连续素数寄存器无盲洞**：$L_{\max} = 3$ 本原边和格点的欧氏模方素因子完整覆盖前六枚连续素数 `{2, 3, 5, 7, 11, 13}`，无费马 $4k + 3$ 素数盲洞且保持奇偶模四律 $N \equiv 1, 2 \pmod 4$；
6. **无奇点克莱因—霍普夫拓扑锁**：射影商流形满足 $\chi(\mathbb{RP}^d) = 0$，且对 $d \ge 2$ 一维对偶核圆在余维数 $d - 1 = 2$ 下形成非平凡霍普夫互锁（$d \ge 2 \land \pi_1(S^{d-2}) \cong \mathbb{Z}$）。

上述六项判据在全体正整数维数 $d \ge 1$ 中的公共解集唯一坍缩为单点集（配合 $1$ 维不可逆对角去相干时间读出 $D = 3 + 1 = 4$，精确对接 [@thm-ch32-dim3-klein64-hopf-gram-primes-anchors] 第 2 款 `grand_unification_unique_dimension_four`）：

$$
\bigcap_{k=1}^{6} \mathcal{S}_k(\mathbb{Z}_{\ge 1}) \;=\; \Bigl\{\, d \in \mathbb{Z}_{\ge 1} \;\Big|\; \binom{d}{2} = d \;\land\; 2^{3d-3} = 2^{2d} \;\land\; \bigl(d \ge 2 \land \pi_1(S^{d-2}) \cong \mathbb{Z}\bigr) \,\Bigr\} \;=\; \mathbf{\{3\}}.
$$
:::

下面在纯整数与精确有限代数算术下，逐项复核闭合 `Klein64` 空间唯一性筛的全部五组定量见证（`手工推导` / `NUM`）：

::: {.example #ex-ch32-why-three-dimensions-finite-audit title="定量核验：闭合 Klein64 三维唯一性筛五大有限整数与非结合代数见证逐项复算"}
我们对候选维数窗口 $d \in \{1, \dots, 8\}$ 及低维整格点执行零浮点、零近似的有限算术核验（`手工推导` / `NUM`）：

1. **见证一（外微分旋度同维筛选）**：逐一代入 $d \in \{1, 2, 3, 4, 5, 6, 7, 8\}$ 计算二项式系数序列 $\bigl(\binom{d}{2}\bigr)_{d=1}^8 = (0, 1, \mathbf{3}, 6, 10, 15, 21, 28)$ 并与 $(1, 2, \mathbf{3}, 4, 5, 6, 7, 8)$ 逐位比对，满足 $\frac{d(d-1)}{2} = d$ 的子集严格为单点集：

   $$
   \Bigl\{\, d \in \{1,\dots,8\} \;\Big|\; \frac{d(d - 1)}{2} = d \,\Bigr\} \;=\; \mathbf{\{3\}};
   $$

2. **见证二（$L_{\max} = 3$ 胞数与世界算符元数零泄漏筛选）**：在 $d \in \{1, \dots, 8\}$ 上逐项计算有序对 $\bigl(N_{\mathrm{cell}}(d), N_{\mathrm{op}}(d)\bigr) = \bigl(2^{3d-3}, 2^{2d}\bigr)$，在 $d = 2, 3, 4, 7$ 处分别给出 `(8, 16)`、**`(64, 64)`**、`(512, 256)` 与 `(262144, 16384)`，满足零泄漏等式 $2^{3d-3} = 2^{2d}$ 的唯一维数为：

   $$
   \bigl\{\, d \in \{1,\dots,8\} \;\big|\; 2^{3d - 3} = 2^{2d} \,\bigr\} \;=\; \mathbf{\{3\}} \qquad \bigl(N_{\mathrm{cell}}(3) = 64 = N_{\mathrm{op}}(3)\bigr);
   $$

3. **见证三（三维等边中点核对比四维正八面体核碎裂）**：枚举三维正卦限中点集 $\mathcal{M}_3 = \{(1,1,0), (1,0,1), (0,1,1)\}$ 与四维正卦限中点集 $\mathcal{M}_4 = \{(1,1,0,0), (1,0,1,0), (1,0,0,1), (0,1,1,0), (0,1,0,1), (0,0,1,1)\}$，基数与点积谱显式分离为：

   $$
   \lvert\mathcal{M}_3\rvert = \mathbf{3},\quad \lvert\mathcal{M}_4\rvert = \mathbf{6} \neq 4,\quad \operatorname{dot}_4\bigl((1,1,0,0),(0,0,1,1)\bigr) = \mathbf{0} \neq \mathbf{1} = \operatorname{dot}_4\bigl((1,1,0,0),(1,0,1,0)\bigr);
   $$

4. **见证四（$L = 3$ 在 `[2, 3, 5, 7, 11, 13]` 上的激活素数对比）**：对二维象限弧执行三层未约分边和细分得 $9$ 枚互素顶点 $\{(1,0),(3,1),(2,1),(3,2),(1,1),(2,3),(1,2),(1,3),(0,1)\}$，模方集 $\{1, 2, 5, 10, 13\}$ 筛出 $\mathcal{P}_3^{(2\mathrm{D})} = \{2, 5, 13\}$（缺失 **`3, 7, 11`**）；对三维八分球执行三层边和细分得 $45$ 枚本原顶点，模方集 $\{1, 2, 5, 6, 10, 13, 14, 18, 21, 22\}$ 筛出 **$\mathcal{P}_3^{(3\mathrm{D})} = \{2, 3, 5, 7, 11, 13\}$**（`6 / 6` 全满）；

5. **见证五（四元数结合自锁对比八元数结合子泄漏）**：在整四元数基元上，$i j = k \neq -k = j i$，且 $(i j) k = k \cdot k = \mathbf{-1}$ 与 $i (j k) = i \cdot i = \mathbf{-1}$ 严格相等；而在凯莱—迪克森八元数对 $(a,b)(c,d) = (ac - \overline{d}b,\, da + b\overline{c})$ 上，对 $o_1 = (i, 0),\, o_2 = (j, 0),\, o_4 = (0, 1)$ 逐步求积得：

   $$
   (o_1 o_2) o_4 = (k, 0)(0, 1) = \mathbf{+(0, k)} \;\neq\; \mathbf{-(0, k)} = (i, 0)(0, j) = o_1 (o_2 o_4), \qquad [o_1, o_2, o_4] = \mathbf{2(0, k)} \neq (0, 0).
   $$

| 跨维有限见证审计项 | $d = 2$ 或 $d = 4 / 7$ 对照计算输出 | $d = 3$（`Klein64`）精确计算输出 | 唯一性结论 |
| :--- | :---: | :---: | :--- |
| **1. 旋度同维筛 $\{d \le 8 : \binom{d}{2}=d\}$** | $d=2 \mapsto 1\neq 2$；$d=4 \mapsto 6\neq 4$ | $d = 3 \mapsto \mathbf{3 = 3}$ | 唯一解 **$\{3\}$** |
| **2. 零泄漏筛 $\{d \le 8 : 2^{3d-3}=2^{2d}\}$** | $d=2:(8,16)$；$d=4:(512,256)$；$d=7:(262144,16384)$ | $d = 3 : \mathbf{(64, 64)}$ | 唯一解 **$\{3\}$** |
| **3. 中点中心核顶点数与点积谱** | $\lvert\mathcal{M}_4\rvert = \mathbf{6 \neq 4}$，点积 $\{0, 1\}$ | $\lvert\mathcal{M}_3\rvert = \mathbf{3}$，点积全为 $\{1\}$ | $d=4$ 八面体碎裂 |
| **4. $L=3$ 激活素数（`[2..13]`）** | $\mathcal{P}_3^{(2\mathrm{D})} = \{2, 5, 13\}$（漏 `3,7,11`） | **$\mathcal{P}_3^{(3\mathrm{D})} = \{2, 3, 5, 7, 11, 13\}$** | $d=3$ 零盲洞封顶 |
| **5. 赫维茨基元结合律检验** | 八元数 $(o_1 o_2)o_4 = +(0,k) \neq -(0,k) = o_1(o_2 o_4)$ | 四元数 $ij = -ji = k$，**$(ij)k = -1 = i(jk)$** | $d=7$ 结合子泄漏 |
:::

::: {.remark #rem-ch32-why-three-dimensions-epistemic-boundary title="空间三维唯一性的经典科学史脉络与四层认识论边界审计（文献结果 / OPEN）"}
本节关于“空间为什么唯一是三维”的全部数学推导与物理综合严格按四层认识论边界封账：

1. **第一层——蓝色零公理与绿色通用 Lean 4 内核锚点（`8` 项蓝色 `LEAN ✓ · 无公理` $+$ `12` 项绿色 `LEAN ✓`）**：在本版锁文件解析出的提交下，[@thm-ch32-dim3-klein64-omega-axiom-free-anchors] 的 $8$ 条声明满足锁文件 `declarations[<gid>].axioms = []`，锁定正交半步三射线余量 $\frac{1}{4}$、`Jet2` 腰点射流与三阶幂零 $\eta^3 \equiv 0$、赫维茨十二核模方 $4$、五阶素旋子模方 $5$、$D=3,4,5$ 引力子偏振数 $(0,2,5)$、单纯上边缘幂零 $d_2 \circ d_1 \equiv 0$ 及 `Fractran` 停机幂等；[@thm-ch32-dim3-klein64-hopf-gram-primes-anchors] 的 $12$ 条通用冻结声明（以 `{propext, Classical.choice, Quot.sound}` 为许可公理上界）锁定三锚格拉姆正定判据、双轴有限旋转字、三元比较四元数同构与流群保真、大一统 $D = 4$ 唯一维数、霍普夫射线核、圆周双覆叠翻叶、捏合勾股守恒、素数自由交换幺半群、四分深度整数界、凯莱对径无除零闭合及单卡解码处处不连续；

2. **第二层——空间维数科学史与纯数学经典文献（`文献结果`，超出上述冻结声明的部分未在本书形式化）**：从平方反比引力律与牛顿—玻尔中心力闭合稳定轨道及惠更斯波阵面无尾迹传播论证 $d = 3$ 特殊性的动力学传统始于 I. Kant（*Gedanken von der wahren Schätzung der lebendigen Kräfte* §§9–11, 1747）与 P. Ehrenfest（*Proc. Amsterdam Acad.* **20**, 200–209, 1917；*Ann. Phys.* **366**, 440–446, 1920）；实赋范可除代数维数 $\{1, 2, 4, 8\}$ 定理源于 A. Hurwitz（*Nachr. Ges. Wiss. Göttingen*, 309–316, 1898；结合代数情形见 F. G. Frobenius, 1878）；二平方和素因子模 $4$ 判据与三平方和模 $8$ 定理源于 P. de Fermat（1640）、L. Euler（1749/1754）与 A.-M. Legendre（*Essai sur la théorie des nombres*, 1797/1798）；$S^3 \to S^2$ 纤维化链环不变量及一维链环在 $\mathbb{R}^d$（$d \ge 4$）中的平凡解扣定理见 H. Hopf（*Math. Ann.* **104**, 637–665, 1931）与 H. Seifert & W. Threlfall（*Lehrbuch der Topologie*, Teubner, 1934）；三维强非周期单砖 `Chair44` 同手性锁定对比四维对称锁标超椅粗粒化破缺见 I. Tsiokos（*arXiv:2609.19214v1*, 2026）、F. Flicker（*arXiv:2609.23783*, 2026）、C. Goodman-Strauss（*arXiv:2609.24779*, 2026）与 D. Kamenetsky（*arXiv:2610.00916*, 2026）；

3. **第三层——有限精确整数与代数对账（`手工推导` / `NUM`）**：二次方程 $\binom{d}{2} = d$、指数方程 $2^{3d-3} = 2^{2d}$、超单形 $\Delta(4, 2)$ 正八面体对跖零内积与 $S_4 \to D_4$ 剖分对称破缺，以及 [@ex-ch32-why-three-dimensions-finite-audit] 中的全部五项跨维有限算术见证均由精确整数与有理四则代数直接核验；

4. **第四层——统一空间模型与三大未闭合开放前沿（`MODEL` / `OPEN`）**：闭合 `Klein64` 六重空间维数唯一性筛（[@def-ch32-klein64-three-dimensional-uniqueness-sieve]）将“为什么空间是三维”从埃伦费斯特的事后轨道动力学筛选推进到先验算术—拓扑—信息零泄漏自闭合，属本书 **`MODEL`** 理论综合；而从离散 `Klein64` 原胞网格严格导出连续统 $3+1$ 维非线性爱因斯坦场方程与物质耦合（[@prob-ch34-gravity-dynamics-and-coupling]）、零拟合导出标准模型三代费米子质量与连续耦合常数（[@prob-ch34-sm-generations-and-couplings]），以及精确合拢极小圆弧大统一（AF-GUT）重整化群跑动阈值与质子稳定性界（[@prob-ch39-af-gut-threshold-and-proton-stability]），仍诚实标为红色 **`OPEN`**。
:::

至此，本节已经将闭合 `Klein64` 空间的宏观空间维数唯一钉死在 $d = 3$。然而，一旦空间维数锁定为 $d = 3$，一道潜伏在二维复平面经典直觉中的代数巧合便立即浮出水面：在平面正对角射线 $x_1 = x_2 = x > 0$ 上，单位圆方程 $x_1^2 + x_2^2 = 1 \iff 2x^2 = 1$ 的前缀维数 $d = 2$ 与内积模方阶数 $p = 2$ 恰好同为 $2$；升入 $d = 3$ 的正对角射线 $x_1 = x_2 = x_3 = x > 0$ 后，这道简并究竟如何分化为**二次度规骨架 $3x^2 = 1$** 与**三次三元体积律 $3x^3 = 1$**？而在超越 $L_{\max} = 3$ 六素数前缀之后，三次有理费马壳又如何一举填平有理三平方在 $N \equiv 7 \pmod 8$ 处的全局模 $8$ 阻塞，并在纯三次域 $\mathbb{Q}[x]/(3x^3 - 1)$ 与循环三次行列式 $N_3$ 中催生标量禁闭模型与零预设负号的环境海森光锥？

$$
\begin{aligned}
\text{§32.9（闭合 }\mathrm{Klein64}\text{ 空间维数锁）}\quad &\binom{d}{2} = d \;\land\; 2^{3d-3} = 2^{2d} \;\Longleftrightarrow\; d = \mathbf{3}\;\;(\mathbf{64 \equiv 64},\; \mathcal{P}_3 = \{2,3,5,7,11,13\}), \\
\text{§32.10（三维二次—三次职责拆解）}\quad &2x^2 = 1\;(d = p = 2) \;\xrightarrow{d = 3,\, x_i = x > 0}\; 3x^2 = 1\;(p = 2) \;\oplus\; 3x^3 = 1\;(p = 3).
\end{aligned}
$$

让我们带着这枚唯一零信息泄漏的三维克莱因原胞，步入本章压轴收官节 **[§32.10 从 2x² = 1 到 3x² = 1 与 3x³ = 1：维数—阶数退化拆解、有理三立方素数补缺、ℚ[x]/(3x³ − 1) 夸克禁闭与无负号涌现洛伦兹光锥](ch32-s10-cubic-ternary-norm-3x3-confinement-and-lorentz-cone.md#sec-ch32-cubic-ternary-norm-3x3-confinement-and-lorentz-cone)**！

::: {.viz src="klein64-why-three-dimensions-sieve-sandbox" height="620"}
完整实验室（`OMEGA//DIM3-SIEVE`）：在三栏暗色实验室中跨越候选维数 $d \in \{1, 2, 3, 4, 7\}$ 并排运行五张维数筛实验卡（`codimensional-bivector-field-closure`、`midpoint-simplex-vs-d4-octahedron-shattering`、`klein64-operator-geometry-zero-leakage`、`fermat-prime-blind-holes-vs-six-primes`、`hopf-link-and-associator-master-sieve`）；双透镜切换在「`数学筛：计数、格拉姆与 Lean（LEAN ✓ / NUM）`」与「`物理读法：旋度场、相干与拓扑锁（MODEL）`」间原地对照；青色绘制留在空间内的坐标轴、`56` 个非对角胞与无缺口点亮的六素数 `{2, 3, 5, 7, 11, 13}`，品红绘制溢出的转动面、`d = 2` 空格、`d = 4` 幽灵胞与两平方和盲洞 `{3, 7, 11}`，紫色绘制转轴、对偶、角上单形与 `8` 个对角胞，琥珀色专用于当前维数、激活卡与进度手柄 `#stageHandle`，红色严格限于依据栏与抽屉中的三枚未决 `OPEN` 边界（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-ch34-sm-generations-and-couplings]、[@prob-ch39-af-gut-threshold-and-proton-stability]）。
:::
