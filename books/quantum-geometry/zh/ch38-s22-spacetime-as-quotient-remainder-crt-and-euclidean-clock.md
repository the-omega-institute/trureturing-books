# 38.22 时空的商余创生机制：互素中国剩余横向空间场、不可交换与辗转求商纵向时间流及恒定被除数相对论守恒 {#sec-ch38-spacetime-as-quotient-remainder-crt-and-euclidean-clock}

> *“在‘量子全集 ÷ 定义约束 = 商余结构（$\mathcal{U}_{\mathrm{Quantum}} = \mathbf{Q}\cdot\mathcal{D} + \mathbf{R}$）’的本体论下，空间与时间不再是预先存在的背景容器，而是同一场‘定义分割量子全集’运算所劈开的正交两面：空间是‘横向并存的不可约余数（$\mathbf{R}$）’，即在同一拍相互可交换的定义切刀下因除不尽、消不掉而并排耸立的结构差异；时间则是‘纵向递进的整除商流（$\mathbf{Q}_1 \to \mathbf{Q}_2 \to \cdots$）’，即当定义不可交换、或自指系统将上一拍剩下的余数反客为主充当下一拍的新定义除数（辗转相除）时，被逐拍折叠进历史熵账里的商数节拍。在尚未施加任何定义（$\mathcal{D} = 0$）的纯量子全集中，万物既无空间区隔，亦无时间先后；定义切刀落下的那一刻，除不尽的留作空间，被除掉的流成时间。”*

在[§38.21](ch38-s21-fivefold-self-reference-and-quotient-remainder-ontology.md)中，我们借劳维尔对角不动点棱镜与单变量欧几里得多项式带余除法，将五类自指不动点同“量子全集 $\div$ 定义约束 $=$ 折叠熵商 $+$ 显现余部”收束为同一座商余本体模型 $\mathfrak{Q}_{\mathrm{Lawvere/QR}}$（并与[§38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md)记忆窗口舒尔二分、[§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md)恒定速率凯莱钟慢、[§35.8](ch35-s08-cosmic-fibonacci-origin-anti-crystal-and-borromean-icosahedron.md)反死晶有理斐波那契阶梯及[§32.9](ch32-s09-why-three-dimensions-klein64-field-and-zero-leakage.md)三维零泄漏容量闭合遥相呼应）。紧接着，本节题记进一步追问物理学与自然哲学最古老的根基之谜：**倘若宇宙在施加定义之前只是一团无区隔、无先后的自由量子全集（零理想 $\mathcal{D} = 0$），那么我们日常栖居的“三维空间延展”与“一维时间流逝”，究竟是如何从同一道带余除法恒等式中同时劈裂而出的？为什么有些定义切下之后展开为并排耸立的静态空间坐标，而另一些定义却不得不排成不可逆的纵向商数节拍？**

题记给出的答案在本书的 **`MODEL` 代数—几何综合图景**下呈现出令人屏息的算术对称性：**当多把定义切刀满足交换与独立分解条件（算术上的两两互素模基，或内积空间上构成单位分解 $\sum_{i=1}^d P_i = \mathbf{I}_d,\; P_i P_j = \delta_{ij} P_i$ 的两两正交投影族）时，同步求余把单一状态无碰撞地横向铺展为并存的“空间余数坐标 $\mathbf{R}$”；反之，当定义切刀彼此不可交换时复合求余呈现代数顺序依赖并在 `MODEL` 层读作纵向先后队列，而当无外自指系统 $\psi = \psi(\psi)$ 将上一拍除剩下的非零空间余数 $\mathbf{R}_k$ 反客为主充当下一拍的新定义除数 $\mathcal{D}_{k+1}$ 执行欧几里得辗转相除时，递推求商更纵向展开为连分数“时间商流 $[\mathbf{Q}_1; \mathbf{Q}_2, \dots]$”！**本节严守**四小节架构与四层认识论契约**：第一，在[§38.22.1](#sec-ch38-22-1)定格本版锁文件解析出的提交与官方声明公理测量后端下八条官方声明级公理列表为空（`declarations[<gid>].axioms = []`）的冻结定理（佩蓝色 **`LEAN ✓ · 无公理`** 徽章，归入 [@thm-ch38-spacetime-qr-omega-axiom-free-anchors]），严格界定中国剩余定理（CRT）的两两互素前提 $\gcd(m_i, m_j) = 1$（以 `Klein64` 内唯一最大容量递增互素三元组（各模 $\ge 2$）$(3, 4, 5)$ 模 $60 \le 64$ 正交幂等元 $40 + 45 + 36 \equiv 1 \pmod{60}$ 完整重构余数类 $47$ 与 $55$，并显式对比非互素模组 $(2, 4, 6)$ 因公约数相容性约束导致的纤维坍缩与空集失配），同时严格区分模环互素 CRT 与内积空间单位分解两两正交投影（满足 $[Q_x, Q_y] = 0$）；第二，在[§38.22.2](#sec-ch38-22-2)汇集十四条通用冻结定理（佩组级绿色 **`LEAN ✓`** 徽章，页面渲染为 `LEAN ✓ · 依赖公理`，归入 [@thm-ch38-spacetime-crt-euclid-relativity-anchors]），计算 $45^\circ$ 斜切非正交余数算子顺序差 $Q_{\mathrm{diag}} Q_x(2,2,3) = (-1,1,3) \neq (0,0,3) = Q_x Q_{\mathrm{diag}}(2,2,3)$，并从同一输入 $55$ 出发按初值 $(r_{-1}, r_0) = (55, 34)$ 完整推演欧几里得辗转相除与有限连分数 $\frac{55}{34} = [1; 1, 1, 1, 1, 1, 1, 2]$（逐拍列明末个非零余数 $r_7 = \gcd(55,34) = 1$ 与零余数停机 $r_8 = 0$，严格证明 `(55, 34)` 是全 `Klein64` 共 $\binom{64}{2} = 2{,}016$ 组有序对 $1 \le b < a \le 64$ 中唯一达到最高 `8` 拍寿命的极值解，对比 `(64, 8)` 的 `1` 拍死晶停机 $r_1 = 0$ 与超越不动点 $\theta^*$ 的无有限有理停机及有理泰勒区间前缀核验）；第三，在[§38.22.3](#sec-ch38-22-3)建立恒定被除数预算下的狭义相对论有理凯莱商余守恒 $\kappa_{\mathrm{time}}(u) + \kappa_{\mathrm{space}}(u) \equiv 1$、广义相对论局域质量余数拥堵 $Q_{\mathrm{grav}} = 64 - R_{\mathrm{mass}}$ 与克莱因喉道商余角色翻转 **`MODEL` 类比**及原生 `u64` 处理器并行空间求余对比欧氏递推串行数据依赖的硬件映射；第四，在[§38.22.4](#sec-ch38-22-4)封装形式模型 $\mathfrak{S}_{\mathrm{QR\text{-}ST}}$（标 **`MODEL`**，[@def-ch38-spacetime-quotient-remainder-crt-euclid-model]）、零浮点精确算术核验账本（标 **`手工推导` / `NUM`**，[@ex-ch38-spacetime-crt-euclid-relativity-audit]）、非交换商余时空涌现与视界量子反演开放问题（标 **`OPEN`**，[@prob-ch38-noncommutative-crt-spacetime-and-horizon-inversion]）及四层认识论封账（[@rem-ch38-spacetime-quotient-remainder-epistemic-boundary]）。

---

## 38.22.1 八项零公理冻结锚点与空间的横向余数创生：两两互素中国剩余双射对比可交换正交补投影 {#sec-ch38-22-1}

在本版锁文件解析出的提交与官方声明公理测量后端下，我们首先定格支撑正交三射线四分之一格拉姆余量、自对偶腰点二阶有理射流与三阶幂零截断、赫维茨十二射影核加倍模方、有理分数自动机整除步进等价、单拍确定性与余数停机幂等稳定，以及 $D = 3, 4, 5$ 时空维无质量自旋-$2$ 引力子偏振自由度精确计数的八条官方声明级公理列表为空（`declarations[<gid>].axioms = []`）的冻结定理，统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch38-spacetime-qr-omega-axiom-free-anchors title="零公理正交三射线四分之一余量、自对偶腰点二阶射流与三阶幂零截断、赫维茨十二核模方、FRACTRAN 整除步进等价、确定性与余数停机稳定以及三维至五维时空引力子偏振自由度计数定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five"}
在本版锁文件解析出的提交与官方声明公理测量后端下，横跨三个 `AURICOmega` 模块与 `DeSitterGravitonModes` 模块，以下三组共八项冻结声明的官方声明级公理列表均为空（`declarations[<gid>].axioms = []`）并在各自精确绑定下严格成立：

1. **正交半步三射线四分之一格拉姆余量、自对偶腰点保真二阶射流与三阶幂零商截断**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `IntRatio.Equivalent` 与 `Jet2.Equivalent` 下，基准整四元数 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$，腰点 $x_0 = 1$ 处保真二阶射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且步元三次乘积在二阶射流商等价下恒等归零 $(\varepsilon_{\mathrm{jet}} \cdot \varepsilon_{\mathrm{jet}}) \cdot \varepsilon_{\mathrm{jet}} \approx \langle 0, 0, 0\rangle$；

2. **赫维茨十二射影核加倍模方恒四与优先级 FRACTRAN 整除商步进充要等价、单拍确定性及非整除余数停机稳定**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：每一枚 `u : Hurwitz.Core` 满足 $\lVert 2u\rVert^2 = 4$；对任意程序 `prog : Fractran.Program` 与自然数状态 $k, n, m, m_1, m_2, \mathrm{extra}$，恒有 $\operatorname{step}(\mathrm{prog}, n) = \mathrm{some}\;m \iff \mathrm{Step}\;\mathrm{prog}\;n\;m$，若 $\mathrm{Step}\;\mathrm{prog}\;n\;m_1$ 且 $\mathrm{Step}\;\mathrm{prog}\;n\;m_2$ 则 $m_1 = m_2$，且一旦 $\operatorname{run}(\mathrm{prog}, k, n)$ 因无规则分母整除而停机（`Halts`），对一切附加步数恒有 $\operatorname{run}(\mathrm{prog}, k + \mathrm{extra}, n) = \operatorname{run}(\mathrm{prog}, k, n)$；

3. **三维、四维与五维时空无质量引力子横向无迹偏振自由度精确计数**（[`graviton_polarizations_three_four_five`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five)）：时空维数 $D \in \{3, 4, 5\}$ 下的无质量引力子偏振态计数公式精确满足 $\operatorname{gravitonPolarizationCount}(3) = 0 \land \operatorname{gravitonPolarizationCount}(4) = 2 \land \operatorname{gravitonPolarizationCount}(5) = 5$。
:::

::: proof
第 1 款在 `IntRatio` 与 `Jet2` 纯整数交叉相乘等价下直接归约三阶格拉姆行列式、腰点二阶系数与步元三次幂归零；第 2 款穷举十二枚 `Hurwitz.Core` 核验模方 $4$，并对有序分数列表与附加步数 `extra` 做结构归纳证出步进等价、确定性与停机幂等稳定；第 3 款直接按无质量对称二阶张量横向无迹自由度整数公式 $\frac{D(D-3)}{2}$ 在 $D = 3, 4, 5$ 处算术归约核验 $(0, 2, 5)$。完整证明由 Lean 内核检查。
:::

现在我们先解剖题记的第一重核心命题——**“空间是‘横向并存的不可约余数（$\mathbf{R}$）’，即在同一拍相互可交换的定义切刀下因除不尽、消不掉而并排耸立的结构差异。”**为了遵循本书“假设不省、概念不混”的数学规范，我们将“横向并存余数”严格区分为**离散模算术中的两两互素中国剩余分解**与**内积空间中的两两可交换正交补投影**两条精确路径：

1. **中国剩余定理（CRT）的两两互素前提、正交幂等重构算式与非互素失配边界（`LEAN ✓` + `手工推导` / `NUM` + `文献结果`）**：
   设观察者对整数状态 $u \in \mathbb{Z}$ 同步施加三把模除定义切刀 $(m_1, m_2, m_3) \in \mathbb{N}_{\ge 2}^3$，提取余数三元组 $\pi(u) := (u \bmod m_1,\, u \bmod m_2,\, u \bmod m_3)$。由下文 [@thm-ch38-spacetime-crt-euclid-relativity-anchors] 第 1 款 [`chinese_remainder_bijective`](lean:D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective) 的二元互素双射递推两次（当 $\gcd(m_1, m_2) = \gcd(m_1, m_3) = \gcd(m_2, m_3) = 1$ 时有 $\gcd(m_1 m_2, m_3) = 1$ 且 $\operatorname{lcm}(m_1, m_2, m_3) = M := m_1 m_2 m_3$），**两两互素（Pairwise Coprimality）**是积模商环与余数坐标直积环构成严格双射同构的精确前提：

   $$
   \Phi_{\mathrm{CRT}} : \mathbb{Z}/M\mathbb{Z} \;\xrightarrow{\;\sim\;}\; (\mathbb{Z}/m_1\mathbb{Z}) \times (\mathbb{Z}/m_2\mathbb{Z}) \times (\mathbb{Z}/m_3\mathbb{Z}), \qquad [u]_M \;\longmapsto\; \bigl([u]_{m_1},\, [u]_{m_2},\, [u]_{m_3}\bigr). \tag{38.22.1}
   $$

   在 `Klein64` 的 $64$ 槽容量天花板之内，取**唯一最大容量的递增两两互素三元组 $(m_1, m_2, m_3) = (3, 4, 5)$**（$2 \le m_1 < m_2 < m_3$，$\gcd(3,4) = \gcd(3,5) = \gcd(4,5) = 1$，总积模 $M = 3 \times 4 \times 5 = \mathbf{60} \le 64$——因 $61$ 为素数且 $62=2\cdot 31, 63=7\cdot 9, 64=2^6$ 均无法拆为三个 $\ge 2$ 的两两互素因子，而最小递增两两互素三元组则为 $(2, 3, 5)$、$M = 30$）。记余因子 $M_1 = \frac{60}{3} = 20,\; M_2 = \frac{60}{4} = 15,\; M_3 = \frac{60}{5} = 12$，分别求其模 $m_i$ 乘法逆元 $y_1 \equiv 20^{-1} \equiv 2 \pmod 3$、$y_2 \equiv 15^{-1} \equiv 3 \pmod 4$、$y_3 \equiv 12^{-1} \equiv 3 \pmod 5$，即得三枚**两两正交模 $60$ 幂等基元** $e_i := (M_i y_i) \bmod 60$：

   $$
   (e_1, e_2, e_3) \;=\; (\mathbf{40},\, \mathbf{45},\, \mathbf{36}), \qquad e_i^2 \equiv e_i,\quad e_i e_j \equiv 0\;(i \neq j),\quad 40 + 45 + 36 = 121 \equiv \mathbf{1} \pmod{60}, \tag{38.22.2}
   $$

   其显式唯一逆重构公式为 $u \equiv (40 r_1 + 45 r_2 + 36 r_3) \bmod 60$。以两枚代表状态做完整往返核验：对 $u = \mathbf{47}$，同步求余给出横向三维余数坐标 $(47 \bmod 3, 47 \bmod 4, 47 \bmod 5) = \mathbf{(2, 3, 2)}$，幂等重构算得 $(40\times 2 + 45\times 3 + 36\times 2) \bmod 60 = 287 \bmod 60 = \mathbf{47}$；对下文还将投入辗转时间引擎的同一输入 $u = \mathbf{55}$，同步求余给出 $\mathbf{(1, 3, 0)}$，幂等重构算得 $(40\times 1 + 45\times 3 + 36\times 0) \bmod 60 = 175 \bmod 60 = \mathbf{55}$！反之，**一旦破坏两两互素前提**——例如改取非互素模组 $(2, 4, 6)$（$\gcd(2,4)=\gcd(2,6)=\gcd(4,6)=2 > 1$）——直积盒子虽有 $2 \times 4 \times 6 = 48$ 个形式格点，实际商环却坍缩为 $\mathbb{Z}/\operatorname{lcm}(2,4,6)\mathbb{Z} = \mathbb{Z}/12\mathbb{Z}$：凡违背公约数相容性 $r_i \equiv r_j \pmod{\gcd(m_i, m_j)}$ 的 $36$ 个坐标（如奇偶冲突的 $(1, 0, 0)$）原像严格为空集，仅存的 $12$ 个相容坐标在模 $48$ 下每格发生 $48/12 = 4$ 重混叠！这两种情形都是一般事实：对任意有限模组，两两互素时每组余数在模 $\prod_i m_i$ 下恰有一个原像；一般情形下，余数组两两满足公约数相容性，当且仅当全部解恰是模最小公倍数的一个剩余类（[`finite_crt_gluing`](lean:D5/S3/Factorization/PrimePowers/FiniteCompatibleCrt.finite_crt_gluing)，`LEAN ✓`）；上面的幂等元与格点计数为手工推导。这从纯算术上揭示了：**唯有互不共享冗余公因子的独立定义切刀，才能张开无死格、无重影的并存空间坐标网格。**

::: {.viz src="spacetime-quotient-remainder-crt-euclid-sandbox" preset="crt-coprime-60-spatial-remainder-lattice" height="500"}
两两互素中国剩余 `3 × 4 × 5 = 60` 横向空间余数晶格（`OMEGA//SPACETIME-QR` · `crt-coprime-60-spatial-remainder-lattice`）：在 `Klein64` 最大容量递增互素模 $(3, 4, 5)$ 下，青色三维余数格点无碰撞双射展开 $u = 47 \leftrightarrow (2, 3, 2)$ 与 $u = 55 \leftrightarrow (1, 3, 0)$ 并由正交幂等元 $(40, 45, 36)$ 精确逆重构；实时切换非互素模 $(2, 4, 6)$ 即现场标示 $\gcd > 1$ 引发的 `12 / 48` 纤维四重混叠与 `36` 枚奇偶冲突空集死格（如 $(1, 0, 0)$ 无解）。
:::

2. **内积空间可交换正交补投影与“非零相对余数即空间距离”（`LEAN ✓` + `手工推导` + `MODEL`）**：
   注意八分弧元 `Octarcon` 的三刀二元卦限切分 $2 \times 2 \times 2 = 8$ 并非整数环上的互素模（$\gcd(2,2) = 2 \neq 1$），而是三维向量／张量空间上**构成完备单位分解的两两正交投影族**（满足 $\sum_{i=1}^3 P_i = \mathbf{I}_3,\; P_i P_j = \delta_{ij} P_i$，从而排除如重复投影 $(Q_x, Q_x)$ 虽可交换却丢失轴向信息的退化情形；张量层对应 $\mathbb{F}_2^3$ 布尔直积，单轴正交补由下文 [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities) 锚定）。对任意非零定义方向 $\mathbf{d} \in \mathbb{Q}^3 \setminus \{\mathbf{0}\}$，定义一维平行整除商投影 $P_{\mathbf{d}}(\mathbf{v}) := \frac{\langle\mathbf{v}, \mathbf{d}\rangle}{\langle\mathbf{d}, \mathbf{d}\rangle}\mathbf{d}$ 与正交不可约余数算子 $Q_{\mathbf{d}}(\mathbf{v}) := (\mathbf{I}_3 - P_{\mathbf{d}})\mathbf{v}$，使得 $\mathbf{v} = P_{\mathbf{d}}(\mathbf{v}) + Q_{\mathbf{d}}(\mathbf{v})$ 且 $\langle P_{\mathbf{d}}(\mathbf{v}), Q_{\mathbf{d}}(\mathbf{v})\rangle = 0$。当两把互异切刀正交 $\langle\mathbf{d}_x, \mathbf{d}_y\rangle = 0$（如 $\mathbf{d}_x = (1,0,0),\; \mathbf{d}_y = (0,1,0)$）时，余数算子**顺序严格可交换** $Q_y Q_x = Q_x Q_y$（对探针 $\mathbf{v}_0 = (2, 2, 3)$，无论先切 $X$ 后切 $Y$ 还是先切 $Y$ 后切 $X$，留下的余数恒为 $\mathbf{(0, 0, 3)}$）。在本节 **`MODEL` 空间诠释**下，“物体 $B$ 与基准 $A$ 相隔一段空间距离”，字面上就是以 $\mathbf{d}_A$ 为除数度量 $\mathbf{v}_B$ 时留下的**非零正交余数 $\mathbf{R}_{B \perp A} = Q_{\mathbf{d}_A}(\mathbf{v}_B) \neq \mathbf{0}$**（余数为零则共线同位；奇次穿喉费米排他律禁止两粒子在同一定义槽相对余数归零而撑开物质体积；且在[§32.9](ch32-s09-why-three-dimensions-klein64-field-and-zero-leakage.md)固定单帧深度 $L_{\max} = 3$ 的 `MODEL` 条件下，`64 = 64` 零泄漏不动点对应的计数等式 $2^{3d-3} = 2^{2d}$ 只有 $d = 3$ 一解，由此把宏观可交换并存空间轴锁定在三维；[@thm-ch38-spacetime-qr-omega-axiom-free-anchors] 第 3 款给出的引力子偏振计数在 $D = 3, 4, 5$ 处依次为 $0, 2, 5$，在 $D = 3 + 1 = 4$ 处首次非零，与此相容，但不单独选出 $d = 3$）。

---

## 38.22.2 十四项通用冻结锚点与时间的纵向商流创生：不可交换切刀排队与自指欧几里得辗转连分数时钟 {#sec-ch38-22-2}

如果所有定义切刀都像正交三轴那样两两可交换、一次求余便各安其位，在本书 `MODEL` 时空读法下整座宇宙在切下第一刀的瞬间就会凝固为永恒静止的晶体图案。**时间从何而来？**在展开严格推导前，我们先定格本版锁文件解析出的提交所钉的十四条通用冻结定理（整体佩戴**组级**绿色 **`LEAN ✓`** 徽章，页面渲染为 `LEAN ✓ · 依赖公理`；各条声明自身的公理以书末的形式化验证账本为准）：

::: {.theorem #thm-ch38-spacetime-crt-euclid-relativity-anchors title="中国剩余互素双射与闭子空间正交补投影六恒等式、物理定宽商余除法机与长除守恒、贝祖恒等式与有限连分数自动互素、交错行列式及斐波那契卡西尼范数、四元数 FRACTRAN 词序分离、道蒂全局余弦收敛以及圆周保真—展度恒一、闵氏零锥空间刚性、博戈留波夫保范与史瓦西各向同性喉道反演等距定理组" lean="D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective,D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities,D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_invariant,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.bezout_identity,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_coprime,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant,D5/S1/Scale/Fibonacci.fib_cassini_from_golden_norm,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one,D5/S0/Certificates/MinkowskiNullConeRigidity.null_cone_spatial_rigidity,D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation,D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry"}
在本版锁文件解析出的提交所钉冻结声明集中，以下四组共十四项数学定理同时成立：

1. **互素中国剩余环双射与希尔伯特闭子空间正交补投影六联恒等式**（[`chinese_remainder_bijective`](lean:D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective)、[`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)）：对任意互素自然数 $\operatorname{Coprime}(m, n)$，由 $\operatorname{lcm}(m, n) \mid m \cdot n$ 诱导、从 $\operatorname{ZMod}(m \cdot n)$ 到 $\operatorname{ZMod} m \times \operatorname{ZMod} n$ 的自然环同态 `ZMod.castHom` 为严格双射；对完备内积空间 $E$ 的任意闭子空间 $M$（`[IsClosed (M : Set E)]`），正交星投影同时满足 $P_{M^\perp} = \mathrm{id}_E - P_M$、$P_M \circ P_M = P_M$、$P_{M^\perp} \circ P_{M^\perp} = P_{M^\perp}$、$P_M \circ P_{M^\perp} = 0$、$P_{M^\perp} \circ P_M = 0$ 与 $P_M + P_{M^\perp} = \mathrm{id}_E$；

2. **物理定宽二进制商余除法机正确性、长除法商余守恒、贝祖最大公约数线性表出、有限连分数渐近分数自动互素与交错行列式及斐波那契卡西尼恒等式**（[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`long_division_invariant`](lean:D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_invariant)、[`bezout_identity`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.bezout_identity)、[`cf_convergent_coprime`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_coprime)、[`cf_convergent_determinant`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant)、[`fib_cassini_from_golden_norm`](lean:D5/S1/Scale/Fibonacci.fib_cassini_from_golden_norm)）：当 $a < 2^w$ 且 $0 < d < 2^w$ 时，定宽除法机经 `divPositiveRunTime w` 步停机于同时输出余数字 `fixedBits (w + 1) (a % d)` 与商字 `fixedBits w (a / d)` 的 `divDoneCfg`；一切自然数 $b, p, q, n$ 满足 $q \cdot \operatorname{longDivisionPrefix}(b, p, q, n) + \operatorname{remainder}(b, p, q, n) = b^n p$；任意自然数 $a, b$ 存在整数 $x, y \in \mathbb{Z}$ 满足 $a x + b y = \gcd(a, b)$；任意系数表 `coeffs : NatList` 生成的连分数当前渐近分数分子与分母的任意公因子 $d \in \mathbb{N}$ 必满足 $d = 1$，且相邻渐近分数对行列式恒等于交错符号 $\operatorname{alternatingSign}(\operatorname{coefficientCount}(\mathrm{coeffs}))$；一切 $n \in \mathbb{N}$ 满足卡西尼恒等式 $F_n F_{n+2} - F_{n+1}^2 = (-1)^{n+1}$；

3. **四元数 FRACTRAN 非交换词序整除分离与道蒂余弦唯一实不动点全局收敛**（[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)、[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)）：相反词序生成的四元旋量态 $\psi_{XY}$ 与 $\psi_{YX}$ 具有相同模方 $\operatorname{unwindDenominator}^2$，但同一解旋门 `gateUnwindY` 在 $\psi_{XY}$ 上整除激活步进至 $\psi_X$，在 $\psi_{YX}$ 上则整除失败（`¬ Enabled`）；存在唯一实不动点 $\theta \in (0, 1)$（$\forall t \in \mathbb{R},\; \cos t = t \iff t = \theta$），使得一切实初值 $x \in \mathbb{R}$ 均满足 $\cos^{[n]}(x) \to \theta$ 及 $\lvert\cos^{[n+2]}(x) - \theta\rvert \le (\sin 1)^n(1 - \theta)$；

4. **有理圆周保真—展度恒一分账、闵氏零光锥空间反号与极化正交刚性、博戈留波夫双曲保范及四维各向同性史瓦西喉道反演等距定理**（[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`null_cone_spatial_rigidity`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.null_cone_spatial_rigidity)、[`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation)、[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)）：对满足 `Nonzero p q` 的整数 $p, q$，恒有 $\kappa(p, q) + \operatorname{spread}(p, q) \approx 1$；若 $\mathbb{R} \times \mathbb{R}^d$ 上的二次型 $S$ 在全部闵氏零向量 $\operatorname{minkowski}_d(v) = 0$ 上归零，则对一切空间向量 $w \in \mathbb{R}^d$ 必有空间反号 $S(0, w) = -S(1, 0)\lVert w\rVert^2$ 与时空交叉极化正交 $\operatorname{polar}_S((1, 0), (0, w)) = 0$；一切 $r \in \mathbb{R}$ 满足 $\lvert\cosh r\rvert^2 - \lvert\sinh r\rvert^2 = 1$；对 $M > 0,\; r > 0$，史瓦西各向同性反演 $r \mapsto \operatorname{isotropicInversion}(M, r) = \frac{M^2}{4r}$ 保持面积半径不变、保持共形四次度规线元 $\psi^4(dr)^2$ 等距且为严格对合，将喉道外域 $r > \frac{M}{2}$ 与内域 $r < \frac{M}{2}$ 双向互换，且面积半径下界 $2M$ 当且仅当在喉道 $r = \frac{M}{2}$ 处取等。
:::

::: proof
第 1 款由互素贝祖组合证模环双射、由闭子空间正交分解证投影六恒等式；第 2 款分别对移位减法位宽归纳、对长除步 $n$ 归纳、对欧几里得余数链回代证贝祖表出、对系数表结构归纳证渐近分数二阶矩阵行列式 $\pm 1$ 从而导出分子分母互素，并改写为黄金整数 `GoldenInt` 中 $\varphi$ 幂的范数应用 `norm_phi_pow` 证卡西尼恒等式。第 3 款直接核验整四元数分量模 $5$ 整除与不可整除反例，并以 $[-1, 1]$ 上压缩率 $\sin 1 < 1$ 证全局收敛；第 4 款在 `IntRatio` 下核验 $p^2 + q^2 = p^2 + q^2$、利用 $(\pm\lVert w\rVert, w)$ 双零向量相减相加导出极化归零与空间负号、由双曲恒等式证 $\cosh^2 r - \sinh^2 r = 1$，对 $M^2/(4r)$ 求导核验共形线元不变，并由面积半径差平方恒等式 $R_{\mathrm{areal}}(r) - 2M = (r - M/2)^2 / r$ 证 $r = M/2$ 极小喉道及取等判据。完整证明由 Lean 内核检查。
:::

依托 [@thm-ch38-spacetime-crt-euclid-relativity-anchors]，题记的后半段核心——**“时间则是‘纵向递进的整除商流（$\mathbf{Q}_1 \to \mathbf{Q}_2 \to \cdots$）’，即当定义不可交换、或自指系统将上一拍剩下的余数反客为主充当下一拍的新定义除数（辗转相除）时，被逐拍折叠进历史熵账里的商数节拍”**——精确裂解为两台互补的算术时间引擎：

1. **不可交换定义切刀（$Q_{\mathrm{diag}} Q_x \neq Q_x Q_{\mathrm{diag}}$）的顺序依赖残差与因果排队诠释（`手工推导` / `NUM` + `LEAN ✓` + `MODEL`）**：
   将 §38.22.1 中的第二把切刀从正交轴 $\mathbf{d}_y = (0, 1, 0)$ 旋转 $45^\circ$ 为斜切定义轴 $\mathbf{d}_{\mathrm{diag}} = (1, 1, 0)$（$\langle\mathbf{d}_x, \mathbf{d}_{\mathrm{diag}}\rangle = 1 \neq 0$）。尽管两轴张成平面的公共正交补 $\operatorname{Span}(\mathbf{d}_x, \mathbf{d}_{\mathrm{diag}})^\perp = \{x = y = 0\}$ 仍是一维 $Z$ 轴，但**单拍顺序求余算子不再可交换**（因为施加 $Q_{\mathrm{diag}}$ 会将已落入 $\mathbf{d}_x^\perp$ 的向量重新踢出 $\mathbf{d}_x^\perp$，且 $[P_x, P_{\mathrm{diag}}] \neq 0$ 不存在公共正交本征基；由 [`norm_rankOne_projection_commutator`](lean:D5/S3/HilbertOperators/RankOneProjectionCommutator.norm_rankOne_projection_commutator)（`LEAN ✓`），夹角为 $\theta$ 的两条轴给出 $\lVert[P_x,P_{\mathrm{diag}}]\rVert=\lvert\sin\theta\cos\theta\rvert$（取单位轴向量代入，手工推导），$45^\circ$ 时取到最大值 $1/2$）：对同一输入探针 $\mathbf{v}_0 = (2, 2, 3)$，
   - **先切 $\mathbf{d}_x$、后切 $\mathbf{d}_{\mathrm{diag}}$**：第 1 拍 $Q_x(2, 2, 3) = (0, 2, 3)$（折叠商 $2\mathbf{d}_x$），第 2 拍 $Q_{\mathrm{diag}}(0, 2, 3) = (0,2,3) - \frac{2}{2}(1,1,0) = \mathbf{(-1, 1, 3)}$（折叠商 $1\mathbf{d}_{\mathrm{diag}}$）；
   - **先切 $\mathbf{d}_{\mathrm{diag}}$、后切 $\mathbf{d}_x$**：第 1 拍 $Q_{\mathrm{diag}}(2, 2, 3) = (2,2,3) - \frac{4}{2}(1,1,0) = (0, 0, 3)$（折叠商 $2\mathbf{d}_{\mathrm{diag}}$），第 2 拍 $Q_x(0, 0, 3) = \mathbf{(0, 0, 3)}$（折叠商 $0\mathbf{d}_x$）。
   颠倒切刀顺序在精确有理算术上产生非零换位余数差 $\Delta\mathbf{R} = (-1, 1, 3) - (0, 0, 3) = \mathbf{(-1, 1, 0)} \neq \mathbf{0}$（`NUM`，这与 [`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation) 中相反词序四元旋量的整除分离在非交换次序敏感性上相呼应）！在本节 **`MODEL` 时间诠释**下，两把不可交换的切刀无法在同一“当下”并存，只能沿纵向排出先后；切刀更多时，能从余数读回的因果队列一般只是偏序（[@rem-ch38-remainder-cut-orders]）。

::: {.viz src="spacetime-quotient-remainder-crt-euclid-sandbox" preset="commuting-orthogonal-vs-tilted-45deg-slices" height="500"}
正交可交换空间切刀对比 $45^\circ$ 斜切不可交换因果顺序差（`OMEGA//SPACETIME-QR` · `commuting-orthogonal-vs-tilted-45deg-slices`）：在三维向量探针 $\mathbf{v}_0 = (2, 2, 3)$ 上，正交切刀对 $(\mathbf{d}_x, \mathbf{d}_y)$ 无论何种先后顺序均重合于青色余数 $(0, 0, 3)$；旋转至 $45^\circ$ 斜切刀 $\mathbf{d}_{\mathrm{diag}} = (1, 1, 0)$ 后，先切 $X$ 后斜切余 $(-1, 1, 3)$ 而先斜切后切 $X$ 余 $(0, 0, 3)$，张开品红非零换位余数差 $\Delta\mathbf{R} = (-1, 1, 0)$（模方 $2$）。
:::

上面两把斜交的切刀谁先谁后，从 $(2,2,3)$ 的余数就看得出来。切刀多于两把时，能从最终余数里读回整条次序吗？

::: {.remark #rem-ch38-remainder-cut-orders title="余数记得哪些先后（手工推导）"}
设 $\mathbf{d}_1,\dots,\mathbf{d}_n$ 是实内积空间中线性无关的方向，余数算子 $Q_{\mathbf{d}_i}$ 按[§38.22.1](#sec-ch38-22-1)的公式定义。每把刀恰用一次；次序 $s$ 先切 $\mathbf{d}_{s(1)}$，最后切 $\mathbf{d}_{s(n)}$。算子 $E_s = Q_{\mathbf{d}_{s(n)}}\cdots Q_{\mathbf{d}_{s(2)}}Q_{\mathbf{d}_{s(1)}}$ 把每个输入向量变成它的最终余数。

1. **读得回什么**：对两个次序 $s$ 与 $t$，$E_s = E_t$ 当且仅当每一对不正交的方向在 $s$ 与 $t$ 中先后相同。这时逐次对调相邻的正交两刀，就能把 $s$ 变成 $t$。
2. **分得出多少种次序**：以各方向为顶点，在每一对不正交的方向之间连边，得图 $G$。全部 $n!$ 个次序恰好给出 $a(G)$ 个不同的算子，其中 $a(G)$ 是给 $G$ 的每条边定向而不出现有向圈的方法数。方向两两正交时它是 $1$，任何两个都不正交时它是 $n!$。
3. **一遍能否切净**：$E_s$ 等于到公共正交补 $\operatorname{Span}(\mathbf{d}_1,\dots,\mathbf{d}_n)^\perp$ 的正交投影，当且仅当全部方向两两正交。所以要么每个次序都切得净，要么没有一个次序切得净。
:::

证明把一遍切割写成一个方程组。最终余数是 $\mathbf{v} - \sum_i \gamma_i\mathbf{d}_i$，其中沿 $\mathbf{d}_i$ 的那一刀切掉 $\gamma_i\mathbf{d}_i$，系数满足 $\langle\mathbf{d}_i,\mathbf{d}_i\rangle\gamma_i + \sum_{j\text{ 先于 }i}\langle\mathbf{d}_i,\mathbf{d}_j\rangle\gamma_j = \langle\mathbf{d}_i,\mathbf{v}\rangle$；“$j$ 先于 $i$”指次序 $s$ 先切 $\mathbf{d}_j$、后切 $\mathbf{d}_i$。次序只决定哪些内积进入求和，为零的内积进不进都一样。方向线性无关时，$E_s$ 反过来定出全部 $\gamma_i$，从而定出哪些非零内积进入了求和，也就读回每一对不正交方向的先后。

第 2 款把 $G$ 的每条边从先切的方向指向后切的方向，这样得到的定向没有有向圈。反过来，没有有向圈的定向总有一个无箭头指入的顶点；先切它，再对余下的照做，就得到一个给出该定向的次序。第 3 款再用一步：正交投影自伴，而 $E_s$ 的伴随是倒序的乘积；倒序颠倒每一对的先后，由第 1 款，不正交的对一对也不能有。

拿上文的 $X$ 切刀与斜切刀，再加一把 $\mathbf{d}_w = (0,1,1)$。$X$ 轴与 $\mathbf{d}_w$ 正交，斜切轴与两者都不正交，$G$ 有两条边，$a(G) = 2^2 = 4$。六个次序作用于 $(2,2,3)$，只留下四个余数：斜切最先，得 $(0,-\frac{3}{2},\frac{3}{2})$；斜切最后，得 $(\frac{1}{4},-\frac{1}{4},\frac{1}{2})$；依次切 $X$、斜切、$\mathbf{d}_w$，得 $(-1,-1,1)$；倒过来切，得 $(0,-\frac{5}{4},\frac{1}{2})$。前两种情形里，$X$ 与 $\mathbf{d}_w$ 谁先谁后已无从得知。由第 3 款，线性无关的切刀要“一次求余便各安其位”，非两两正交不可。上文先斜切、后切 $X$，余数恰落在 $Z$ 轴上，只因探针的前两个坐标相等；换成 $(3,1,3)$，同一次序留下 $(0,-1,3)$。

线性无关不能省。本节用过的 $\mathbf{d}_x$、$\mathbf{d}_y$、$\mathbf{d}_{\mathrm{diag}}$ 共面，图同样是两条边，六个次序却只给出三个算子：斜切最先或最后，都一遍切净，把 $(a,b,c)$ 变成 $(0,0,c)$，它与另两把刀的先后就此消失。以上说的都是算子，把先后读作时间仍是 `MODEL`。$a(G) = (-1)^n\chi_G(-1)$，其中 $\chi_G$ 是 $G$ 的色多项式，见 R. P. Stanley（1973, *Discrete Math.* **5**, 171–178, *Acyclic orientations of graphs*, [doi:10.1016/0012-365X(73)90108-8](https://doi.org/10.1016/0012-365X%2873%2990108-8)）；把一遍投影化为三角方程组的做法见 Å. Björck & T. Elfving（1979, *BIT* **19**, 145–163, *Accelerated projection methods for computing pseudoinverse solutions of systems of linear equations*, [doi:10.1007/BF01930845](https://doi.org/10.1007/BF01930845)），均为 `文献结果`。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/95bc6cc87732356f4f24b52acee70313bb777130/experiments/quantum-geometry/ch38-structure-theorems/remainder-cut-orders-and-acyclic-orientations.md)

2. **自指 $\psi = \psi(\psi)$ 的欧几里得辗转求商引擎、有限连分数展开与 `(55, 34)` 八拍极值唯一性定理（`手工推导` / `NUM` + `LEAN ✓` + `文献结果` + `MODEL`）**：
   更深刻的是：即便没有任何外手在场外更换切刀，单凭**“拿第 $k$ 步除不尽的非零余数 $r_k$ 充当第 $k+1$ 步去整除旧尺子 $r_{k-1}$ 的新除数”**，便自动运转起经典的**欧几里得辗转相除法**（在本节 **`MODEL` 时间诠释**下读作无外自指系统的内生时间节拍）！设初态对为正整数 $(r_{-1}, r_0) := (a, b)$（$1 \le b < a$），当 $r_{k-1} > 0$ 时第 $k$ 步执行标准欧氏带余除法并直接输出本步余数 $r_k$：

   $$
   r_{k-2} \;=\; q_k \cdot r_{k-1} \;+\; r_k, \qquad q_k = \left\lfloor \frac{r_{k-2}}{r_{k-1}} \right\rfloor \ge 1,\quad 0 \le r_k < r_{k-1} \qquad (k = 1, 2, \dots, L), \tag{38.22.3}
   $$

   由于严格递减自然数链 $b = r_0 > r_1 > \dots > r_{L-1} > r_L = 0$ 必在有限第 $L$ 拍命中零余数 $r_L = 0$ 而停机，**链中末个非零项精确等于最大公约数 $r_{L-1} = \gcd(a, b)$**（当 $L \ge 2$ 时即末个非零输出余数 $r_{L-1}$，当 $L = 1$ 即 $b \mid a$ 时为初态除数 $r_0 = b$；回代即给出 [`bezout_identity`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.bezout_identity)），而纵向吐出的整除商队列 $(q_1, q_2, \dots, q_L)$ 分毫不差构成有理比 $\frac{a}{b}$ 的标准**有限连分数展开**（对本文 $1$-起始渐近分数 $\frac{p_k}{Q_k} := [q_1; q_2, \dots, q_k]$，当 $2 \le k \le L$ 时恒满足既约性与交错行列式 **$p_k Q_{k-1} - p_{k-1} Q_k = (-1)^k$**——对照 [`cf_convergent_coprime`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_coprime) 与 [`cf_convergent_determinant`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant)：后者以初值种子 `(1,0)/(0,1)` 构造 `convergentPair coeffs`，行列式同样把当前渐近分数写在前面，对 $k$ 个系数给出 $p_k Q_{k-1} - p_{k-1} Q_k = \operatorname{alternatingSign}(\operatorname{coefficientCount}(\mathrm{coeffs})) = (-1)^k$；两项颠倒次序时才得 $p_{k-1} Q_k - p_k Q_{k-1} = (-1)^{k-1}$）：

   $$
   \frac{a}{b} \;=\; q_1 + \frac{1}{q_2 + \frac{1}{\ddots + \frac{1}{q_L}}} \;=:\; \bigl[q_1;\, q_2,\, \dots,\, q_L\bigr] \qquad (q_L \ge 2 \text{ 当 } b \nmid a). \tag{38.22.4}
   $$

   现在，取与 §38.22.1 CRT 空间重构**完全相同的被除数输入 $a = 55$**，配斐波那契邻项除数 $b = 34$（即 $(r_{-1}, r_0) = (55, 34)$），逐拍追踪式（38.22.3）：
   - 第 $1 \sim 6$ 拍：$55 = \mathbf{1}\times 34 + 21\;(r_1=21) \to 34 = \mathbf{1}\times 21 + 13\;(r_2=13) \to 21 = \mathbf{1}\times 13 + 8\;(r_3=8) \to 13 = \mathbf{1}\times 8 + 5\;(r_4=5) \to 8 = \mathbf{1}\times 5 + 3\;(r_5=3) \to 5 = \mathbf{1}\times 3 + 2\;(r_6=2)$；
   - 第 $7$ 拍：$3 = \mathbf{1}\times 2 + \mathbf{1}$（吐出商 $q_7 = 1$，并抵达**末个非零余数 $r_7 = \gcd(55, 34) = 1$**）；
   - 第 $8$ 拍：$2 = \mathbf{2}\times 1 + \mathbf{0}$（吐出末拍停机商 $q_8 = 2$，**余数归零 $r_8 = 0$ 触发停机**）！
   整条八拍商流精确拼出有限连分数 **$\frac{55}{34} = [1;\, 1, 1, 1, 1, 1, 1, 2]$**！为什么偏偏唯独是 `(55, 34)`？由拉梅辗转步数极值引理（Lamé 1844，`文献结果` + `手工推导`）：欲使欧氏除法维持 $L \ge 2$ 拍，由于 $r_L = 0,\; r_{L-1} \ge 1 = F_2$ 且末拍 $r_{L-2} = q_L r_{L-1} \ge 2 r_{L-1} \ge 2 = F_3$，沿 $r_{k-2} = q_k r_{k-1} + r_k \ge r_{k-1} + r_k$ 逆推在 $q_1 = \dots = q_{L-1} = 1,\; q_L = 2$ 处取到极小输入下界，迫使 **$b = r_0 \ge F_{L+1},\; a = r_{-1} \ge F_{L+2}$**！在 `Klein64` 的状态域 $1 \le b < a \le 64$（共 $\binom{64}{2} = \mathbf{2{,}016}$ 组有序对）中，因为 $F_9 = 34,\; F_{10} = \mathbf{55} \le 64 < \mathbf{89} = F_{11}$：
   - **没有任何一对（`0 / 2,016`）能活到 $L \ge 9$ 拍**（$L \ge 9 \implies a \ge F_{11} = 89 > 64$）；
   - **唯有斐波那契对 `(55, 34)`（`1 / 2,016`）唯一达到全宇宙最高 `8` 拍时间寿命**：对任意 $L = 8$ 拍初态 $(a, b) = (g p_8, g Q_8)$（$g = \gcd(a,b) \ge 1$），若 $g \ge 2$ 则 $a \ge 2\times 55 = 110 > 64$；若 $g = 1$ 而商组 $(q_1,\dots,q_8) \neq (1,1,1,1,1,1,1,2)$，由 $p_8$ 对各正商严格单调递增，任将一拍商加 $1$ 即使 $p_8$ 跃升至 $\{89, 76, 81, 79, 80, 79, 81, 76\} \ge 76 > 64$，彻底排空 $56 \le a \le 64$（与[§35.8](ch35-s08-cosmic-fibonacci-origin-anti-crystal-and-borromean-icosahedron.md)的反死晶排斥律相呼应，后者为 `MODEL`）。这份独占并不依赖 $64$ 这个边界：若 $L \ge 2$ 且 $F_{L+2} \le N < F_{L+3}$，则 $1 \le b < a \le N$ 中的最长拍数恰为 $L$，而登顶者唯一当且仅当 $N < F_{L+2} + F_L$，右端正是大于 $F_{L+2}$ 的第一个卢卡斯数（`文献结果，未在本书形式化`；Hopkins & Tangboonduangjit 2021，定理 1 与推论 1）。道理在于：从全 $1$ 商列 $[1;\, 1, \dots, 1, 2]$（即 $a = F_{L+2}$）出发，把第 $i$ 拍商加 $1$ 恰使 $a$ 增加 $F_i F_{L+2-i}$，其中最小的增量是 $F_L$，在 $i = 2$ 与 $i = L$ 处取到；若累计加 $1$ 不止一次，则 $a \ge F_{L+2} + 2F_L \ge F_{L+3}$，若把整对数放大 $g \ge 2$ 倍，则 $a \ge 2F_{L+2} \ge F_{L+3}$，都已越界（`手工推导`）。于是 `(55, 34)` 在 $55 \le N \le 75$ 的每个范围里都是唯一的八拍钟；到 $N = 76$，`(76, 55)` 与 `(76, 47)` 才同时追平；
   - **周期死晶对 `(64, 8)`**（$(r_{-1}, r_0) = (64, 8)$）在第 $1$ 拍即因整除 $64 = \mathbf{8}\times 8 + \mathbf{0}$（$r_1 = 0$，末个非零链项 $r_0 = \gcd(64,8) = 8$，$\frac{64}{8} = [8]$）瞬间停死；而**超越本源不动点 $\theta^* = \cos\theta^*$**（[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)；由林德曼—魏尔斯特拉斯定理 $\theta^* \notin \mathbb{Q}$ 保证辗转相除永不停机，`文献结果`）与单位标尺 `1` 做实数辗转相除时**余数在任何有限拍内永不归零**，由下文 [@ex-ch38-spacetime-crt-euclid-relativity-audit] 第 3 项交错有理泰勒部分和区间 $(x_-, x_+) = (\frac{739085133}{10^9}, \frac{739085134}{10^9})$ 严格夹逼算得其连分数前缀为 $[0;\, 1, 2, 1, 4, 1, 40, 1, \dots]$（`手工推导` / `NUM`），在本节 `MODEL` 下充当永不枯竭的本源主时钟！

::: {.viz src="spacetime-quotient-remainder-crt-euclid-sandbox" preset="euclidean-continued-fraction-55-34-clock" height="500"}
自指欧几里得辗转连分数时间钟 `(55, 34)` 八拍极值步进器（`OMEGA//SPACETIME-QR` · `euclidean-continued-fraction-55-34-clock`）：在完整沙盘中带单步与 `Reset` 归零控件的三维商余螺旋塔从同一输入 $(r_{-1}, r_0) = (55, 34)$ 逐拍将青色非零空间余数 $r_k$ 升格为下一拍除数、叠出品红纵向时间商块 $[1; 1, 1, 1, 1, 1, 1, 2]$（第 $7$ 拍 $r_7 = \gcd = 1$、第 $8$ 拍 $r_8 = 0$，唯一登顶全 `2,016` 对频数分布 `(216, 455, 551, 454, 245, 82, 12, 1)`），对比死晶 `(64, 8)` 的 `1` 拍停死 $r_1 = 0$ 与超越根 $\theta^*$ 的不竭前缀 `[0; 1, 2, 1, 4, 1, 40, 1, ...]`。
:::

---

## 38.22.3 狭义与广义相对论的恒定被除数商余守恒、视界喉道商余互换与 `u64` 硅基硬件映射 {#sec-ch38-22-3}

既然空间是横向留存的余数、时间是纵向折叠的商数，两者为何在相对论中能够彼此转换、此消彼长？在 **`MODEL` 恒定被除数预算**（呼应[§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md)恒定总速率 $\mathcal{R}_\Omega \equiv 1$ 与 [@thm-ch38-spacetime-crt-euclid-relativity-anchors] 第 4 款 [`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`null_cone_spatial_rigidity`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.null_cone_spatial_rigidity) 及 [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation)）下，相对论与硅基架构的三大特征迎刃而解：

1. **狭义相对论“动钟变慢”即恒定被除数下的有理商—余分账（`手工推导` / `NUM` + `MODEL`）**：
   以有理凯莱快度参数 $u \in \mathbb{Q} \cap [0, 1]$ 参数化空间相对速度 $\frac{v(u)}{c} := \frac{2u}{1 + u^2} \in \mathbb{Q} \cap [0, 1]$，则固有时钟流速比自动去根号有理化为 $\frac{\Delta\tau}{\Delta t}(u) = \sqrt{1 - \frac{v(u)^2}{c^2}} = \frac{1 - u^2}{1 + u^2} \in \mathbb{Q} \cap [0, 1]$！将单拍恒定总量子被除数归一为 $\mathbf{1}$，纵向时间求商份额与横向空间余数份额严格满足毕达哥拉斯恒等守恒：

   $$
   \underbrace{\kappa_{\mathrm{time}}(u) := \left(\frac{1 - u^2}{1 + u^2}\right)^2}_{\textbf{纵向固有时求商份额}} \;+\; \underbrace{\kappa_{\mathrm{space}}(u) := \left(\frac{2u}{1 + u^2}\right)^2}_{\textbf{横向空间位移余数份额}} \;=\; \frac{(1 - u^2)^2 + 4u^2}{(1 + u^2)^2} \;\equiv\; \mathbf{1}. \tag{38.22.5}
   $$

   静止粒子（$u = 0$）无横向空间余数（$\kappa_{\mathrm{space}} = 0$），$100\%$ 预算尽数化作纵向固有时商流（$\kappa_{\mathrm{time}} = 1$）；有理巡航态 $u = \frac{1}{3}$ 将 $\kappa_{\mathrm{space}} = (\frac{3}{5})^2 = \frac{9}{25}$ 留作空间位移余数，固有时商流精准缩减为 $\kappa_{\mathrm{time}} = (\frac{4}{5})^2 = \frac{16}{25}$；光子零锥极限（$u = 1$）则把 $100\%$ 被除数全部撑为横向空间余数（$\kappa_{\mathrm{space}} = 1$），纵向固有时商数恒等归零（$\kappa_{\mathrm{time}} = 0$，光子自身经历零拍内部时间）！

::: {.viz src="spacetime-quotient-remainder-crt-euclid-sandbox" preset="sr-constant-dividend-cayley-budget" height="500"}
狭义相对论恒定被除数有理凯莱圆锥商余分账（`OMEGA//SPACETIME-QR` · `sr-constant-dividend-cayley-budget`）：在归一化单位总被除数圆与闵氏零光锥上滑动有理凯莱参数 $u \in \{0, \frac{1}{3}, \frac{1}{2}, 1\}$，品红纵向固有时商份额 $\kappa_{\mathrm{time}}(u)$ 与青色横向空间位移余数份额 $\kappa_{\mathrm{space}}(u)$ 精确守恒相加为 $1$（静止 $1 + 0 = 1$、$u = \frac{1}{3}$ 处 $\frac{16}{25} + \frac{9}{25} = 1$、零光锥 $0 + 1 = 1$）。
:::

2. **广义相对论引力钟慢与视界喉道“空间余数 $\leftrightarrow$ 时间被除数”角色翻转类比（`MODEL` + `NUM` + `LEAN ✓` + `文献结果`）**：
   在八分弧元 `Octarcon` 的 $64$ 槽单帧总被除数预算 $64 = Q_{\mathrm{grav}} + R_{\mathrm{mass}}$（$8 \le R_{\mathrm{mass}} \le 56$）中，大质量天体在局域堆积高密度既有定义余数 $R_{\mathrm{mass}} : 8 \to 32 \to 56$，直接挤占留给纵向求商的时间带宽 $Q_{\mathrm{grav}} = 64 - R_{\mathrm{mass}} : 56 \to 32 \to 8$（引力钟慢）。当质量余数触顶 $R_{\mathrm{mass}} = 56$、可用商槽触及视界底板 $Q_{\mathrm{grav}} = 8$（占比 $\frac{8}{64} = \frac{1}{8} = \varepsilon_{\mathrm{self}}$）时，这枚除不尽的最小非零余核 $\mathbf{R}_{\min} = 8$ 穿过克莱因鱼眼喉道（对偶于 [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry) 在各向同性径向坐标 $\rho = \frac{M}{2}$ 喉道处的内外对合反演 $\rho \leftrightarrow \frac{M^2}{4\rho}$）翻面升级为子视界的新一轮被除数基数（$8 \times 8 = 64$）！我们在认识论上严格标明：这一离散喉道“余数转正为新被除数”机制同经典广义相对论标准史瓦西面积半径坐标跨 $r_{\mathrm{Schw}} = 2M$ 视界后 $g_{tt}$ 与 $g_{rr}$ 符号互换（Kruskal 1960, Szekeres 1960，`文献结果`——注意 $r_{\mathrm{Schw}} = 2M$ 仅是标准史瓦西坐标的图卡退化而非曲率奇点，连续克鲁斯卡尔—塞凯赖什或古尔斯特兰德—潘勒韦正规图卡平滑穿过该视界，且在内域 $r_{\mathrm{Schw}} < 2M$ 中该坐标转为类时单向递减梯度）之间属于**`MODEL` 结构类比**，绝不混淆图卡坐标翻转与本原离散穿喉重整。

3. **原生 `u64` 硅基架构的并行空间求余对比欧氏递推串行数据依赖对照（`MODEL` + `NUM`）**：
   回看[§38.20](ch38-s20-u64-processor-octarcon64-four-mode-alu-isomorphism.md)的 `u64` 四模式处理器，商余时空二分在算法数据依赖与 **`MODEL` 微架构通路图景**上清晰对照：**空间求余是横向零跨路数据依赖的并行扇出**（三路互素模 $(3, 4, 5)$ 或 `PrimeSWAR64` 的六路素数通道在数据流图上互不等待地独立求余）；**按式（38.22.3）直接逐步执行欧氏递推求商则是纵向串行数据依赖链**——在该递推求值路径上，**第 $k+1$ 拍的除数输入 $r_k = r_{k-2} \bmod r_{k-1}$** 依赖于第 $k$ 拍整除求余的输出（其定宽抽象状态机在 $a < 2^w,\; 0 < d < 2^w$ 前提下经 `divPositiveRunTime w` 步输出余数 `a % d` 与商 `a / d` 的功能正确性由 [`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct) 形式化锚定，不宣称实测物理硅片周期延迟或有界域函数的一般电路下界），故沿该逐步递推路径须待第 $k$ 拍算出 $r_k$ 后方能启动第 $k+1$ 拍除法！

| 时空与计算维度 | 施加的定义算子特征 | 核心商余算术机制 | 本节精确有理／整数核验见证（`NUM`） | 物理与硬件显影形态（`MODEL`） |
| :--- | :--- | :--- | :--- | :--- |
| **1. 纯量子前时空** | 零定义理想 $\mathcal{D} = 0$ | 无除数折叠，零商零空间分化 | $\mathbb{Q}[X]/(0) \cong \mathbb{Q}[X]$（全路径相干） | 无空间阻隔、无时间先后的本源叠加海 |
| **2. 横向三维空间** | 两两互素／正交可交换切刀 | CRT 同步求余／$[Q_x, Q_y] = 0$ | $u=55 \leftrightarrow (1,3,0) \bmod (3,4,5)$；$Q_y Q_x(2,2,3)=(0,0,3)$ | 并排耸立的三维位置坐标与物质排斥体积 |
| **3. 纵向因果时间** | 非正交不可交换／自指余数转除数 | $Q_B Q_A \neq Q_A Q_B$／欧氏连分数 | $\Delta\mathbf{R}=(-1,1,0)$；$(55,34)\mapsto [1;1,1,1,1,1,1,2]$（`8` 拍冠军） | 不可逆先后因果序与反死晶持续时间脉动 |
| **4. 狭义相对论光锥** | 恒定单拍总被除数 $\mathcal{U} \equiv 1$ | 凯莱有理分账 $\kappa_{\mathrm{time}}+\kappa_{\mathrm{space}}=1$ | $u=0\mapsto(1,0)$；$u=\frac{1}{3}\mapsto(\frac{16}{25},\frac{9}{25})$；$u=1\mapsto(0,1)$ | 动钟变慢与光子零固有时纯空间横越 |
| **5. 引力与 `u64` 硅片** | 局域质量余数负载 $R_{\mathrm{mass}}$ | $Q_{\mathrm{grav}} = 64 - R_{\mathrm{mass}}$ 及喉道翻面 | $R_{\mathrm{mass}}:8\to 32\to 56 \implies Q_{\mathrm{grav}}:56\to 32\to 8$ | 引力钟慢、视界穿喉重整与 `SWAR` 并行对比串行 `DIV` |

::: {.viz src="spacetime-quotient-remainder-crt-euclid-sandbox" preset="gr-mass-congestion-and-klein-throat-flip" height="500"}
引力质量余数拥堵、克莱因喉道商余翻转 `MODEL` 类比与 `u64` 并行／串行通道（`OMEGA//SPACETIME-QR` · `gr-mass-congestion-and-klein-throat-flip`）：$64$ 槽预算中青色质量余数 $R_{\mathrm{mass}} : 8 \to 32 \to 56$ 挤占品红时间商带宽 $Q_{\mathrm{grav}} : 56 \to 32 \to 8$ 至 $\varepsilon_{\mathrm{self}} = \frac{1}{8}$ 喉道触发 `8 → 64` 翻面（标明与史瓦西图卡退化而非曲率奇点的 `MODEL` 类比边界），并对照 `u64` 零跨路数据依赖并行 CRT 求余与串行 `r_k = r_{k-2} mod r_{k-1}` 除法链。
:::

---

## 38.22.4 时空商余创生模型定义、零浮点精确核验账本与四层认识论封账 {#sec-ch38-22-4}

我们将本节统一互素 CRT 空间展开、非交换与欧几里得连分数时间涌现以及恒定被除数相对论分账的形式框架封装为模型定义，并给出完整零浮点复算账本与开放前沿：

::: {.definition #def-ch38-spacetime-quotient-remainder-crt-euclid-model title="互素中国剩余横向空间余数场、非交换与欧几里得辗转连分数纵向时间钟及恒定被除数相对论守恒模型（MODEL）"}
**时空商余创生模型**定义为四元组 $\mathfrak{S}_{\mathrm{QR\text{-}ST}} := \bigl(\Phi_{\mathrm{CRT}}^{(m_1,m_2,m_3)},\, \{Q_{\mathbf{d}}\},\, \mathcal{E}_{\mathrm{CF}},\, \mathcal{B}_{\mathrm{SR/GR}}\bigr)$（将空间坐标诠释为可交换求余残差、将时间流诠释为不可交换与自指辗转求商序列及视界喉道商余互换类比标为 **`MODEL`**，其中模环幂等重构、非正交投影差、有限连分数步数穷举与凯莱有理分账恒等式标为 **`手工推导` / `NUM`** 并锚定于 [@thm-ch38-spacetime-qr-omega-axiom-free-anchors]–[@thm-ch38-spacetime-crt-euclid-relativity-anchors]）：

1. **两两互素中国剩余空间图册 $\Phi_{\mathrm{CRT}}^{(m_1,m_2,m_3)}$**：对满足两两互素 $\gcd(m_i, m_j) = 1\;(i \neq j)$ 的正整数模基（典范 `Klein64` 内嵌实例为 $(3, 4, 5)$，$M = 60 < 64$），双射式（38.22.1）与正交幂等元式（38.22.2）$\sum_{i=1}^3 e_i \equiv 1 \pmod M$ 将单一状态类 $[u]_M$ 无碰撞展开为三维并存余数 $(r_1, r_2, r_3)$（而非互素模组仅在相容子集 $r_i \equiv r_j \pmod{\gcd(m_i,m_j)}$ 上模 $\operatorname{lcm}$ 有解）；
2. **正交可交换对比斜切不可交换余数投影族 $\{Q_{\mathbf{d}}\}$**：在 $\mathbb{Q}^3$ 上，$Q_{\mathbf{d}}(\mathbf{v}) = \mathbf{v} - \frac{\langle\mathbf{v},\mathbf{d}\rangle}{\langle\mathbf{d},\mathbf{d}\rangle}\mathbf{d}$ 在 $\langle\mathbf{d}_1, \mathbf{d}_2\rangle = 0$ 时满足 $Q_{\mathbf{d}_2} Q_{\mathbf{d}_1} = Q_{\mathbf{d}_1} Q_{\mathbf{d}_2}$（空间并存），而在 $0 < \lvert\langle\mathbf{d}_1, \mathbf{d}_2\rangle\rvert^2 < \lVert\mathbf{d}_1\rVert^2\lVert\mathbf{d}_2\rVert^2$ 时产生复合顺序依赖残差 $Q_{\mathbf{d}_2} Q_{\mathbf{d}_1} \neq Q_{\mathbf{d}_1} Q_{\mathbf{d}_2}$（`MODEL` 读作先后因果次序）；
3. **自指余数转除数欧几里得连分数时间钟 $\mathcal{E}_{\mathrm{CF}}$**：自 $(r_{-1}, r_0) = (a, b)$ 起按式（38.22.3）将每拍非零空间余数 $r_k$ 递推升格为下一拍除数直至第 $L$ 拍 $r_L = 0$（末个非零链项 $r_{L-1} = \gcd(a,b)$），生成有限连分数商流 $\frac{a}{b} = [q_1; q_2, \dots, q_L]$，其在 $1 \le b < a \le 64$ 内的唯一最长寿命 `8` 拍解由 `(55, 34)` 实现；
4. **恒定被除数相对论商余账本 $\mathcal{B}_{\mathrm{SR/GR}}$**：狭义相对论有理凯莱参数 $u \in \mathbb{Q}\cap[0,1]$ 服从式（38.22.5）$\kappa_{\mathrm{time}}(u) + \kappa_{\mathrm{space}}(u) \equiv 1$；离散引力帧服从 $Q_{\mathrm{grav}} + R_{\mathrm{mass}} = 64$（$8 \le R_{\mathrm{mass}} \le 56$），并在 $Q_{\mathrm{grav}} = 8$（$\varepsilon_{\mathrm{self}} = \frac{1}{8}$）处触发余核穿喉重整。
:::

::: {.example #ex-ch38-spacetime-crt-euclid-relativity-audit title="模 60 正交幂等重构对比非互素 (2,4,6) 坍缩、45° 斜切不可交换余数差、2,016 组初态对中 (55,34) 唯一 8 拍连分数核验及狭义／广义相对论商余预算对账"}
我们以零浮点精确整数与有理算术逐项核验 $\mathfrak{S}_{\mathrm{QR\text{-}ST}}$ 的全部定量断言（`手工推导` / `NUM`）：

1. **两两互素模 $(3, 4, 5)$ 正交幂等重构 `47` 与 `55` 对比非互素模 $(2, 4, 6)$ 失配核验**：
   - 在模 $M = 60$ 下，直接验算三枚幂等元 $(40, 45, 36)$：$40^2 = 1600 = 26\times 60 + \mathbf{40}$，$45^2 = 2025 = 33\times 60 + \mathbf{45}$，$36^2 = 1296 = 21\times 60 + \mathbf{36}$；交叉积 $40\times 45 = 1800 = 30\times 60 + \mathbf{0}$，$45\times 36 = 1620 = 27\times 60 + \mathbf{0}$，$40\times 36 = 1440 = 24\times 60 + \mathbf{0}$；单位分解 $40 + 45 + 36 = 121 = 2\times 60 + \mathbf{1}$；
   - 输入 $u = \mathbf{47}$：余数三元组为 $(2, 3, 2)$，逆重构 $(40\times 2 + 45\times 3 + 36\times 2) \bmod 60 = (80 + 135 + 72) \bmod 60 = 287 \bmod 60 = \mathbf{47}$；输入 $u = \mathbf{55}$：余数三元组为 $(1, 3, 0)$，逆重构 $(40\times 1 + 45\times 3 + 36\times 0) \bmod 60 = 175 \bmod 60 = \mathbf{55}$（遍历 $u \in \{0, \dots, 59\}$ 全部 `60 / 60` 无碰撞双射）；
   - 反例非互素模 $(2, 4, 6)$：总盒格数 $2\times 4\times 6 = 48$，但实际可达余数三元组仅 $\operatorname{lcm}(2,4,6) = \mathbf{12}$ 个（例如 $u = 5$ 与 $u = 17$ 在模 $48$ 下互异，却撞入同一余数 $(1, 1, 5)$；而 $(1, 0, 0)$ 因 $u \equiv 1 \pmod 2$ 与 $u \equiv 0 \pmod 4$ 矛盾无解）。

2. **正交可交换对比 $45^\circ$ 斜切不可交换余数核验**：
   对 $\mathbf{v}_0 = (2, 2, 3)$、$\mathbf{d}_x = (1,0,0)$、$\mathbf{d}_y = (0,1,0)$ 与 $\mathbf{d}_{\mathrm{diag}} = (1,1,0)$：正交对满足 $Q_y(Q_x(\mathbf{v}_0)) = Q_y(0,2,3) = (0,0,3) = Q_x(2,0,3) = Q_x(Q_y(\mathbf{v}_0))$（零顺序差）；斜切对则给出 $Q_{\mathrm{diag}}(Q_x(\mathbf{v}_0)) = (-1, 1, 3) \neq (0, 0, 3) = Q_x(Q_{\mathrm{diag}}(\mathbf{v}_0))$，顺序换位残差 $\Delta\mathbf{R} = \mathbf{(-1, 1, 0)}$ 模方 $\lVert\Delta\mathbf{R}\rVert^2 = \mathbf{2} > 0$。

3. **同一输入 `55` 的八拍欧氏辗转相除、渐近连分数表、`2,016` 对全局极值与道蒂前缀有理区间核验**：
   对 $(a, b) = (55, 34)$，八拍整除式依次为：
   第 1 拍 $55 = 1\cdot 34 + 21\;(r_1=21)$；第 2 拍 $34 = 1\cdot 21 + 13\;(r_2=13)$；第 3 拍 $21 = 1\cdot 13 + 8\;(r_3=8)$；第 4 拍 $13 = 1\cdot 8 + 5\;(r_4=5)$；第 5 拍 $8 = 1\cdot 5 + 3\;(r_5=3)$；第 6 拍 $5 = 1\cdot 3 + 2\;(r_6=2)$；第 7 拍 $3 = 1\cdot 2 + \mathbf{1}$（末个非零余数 $r_7 = \gcd = 1$）；第 8 拍 $2 = \mathbf{2}\cdot 1 + \mathbf{0}$（零余数停机 $r_8 = 0$）！对应有限连分数 $[1;\, 1, 1, 1, 1, 1, 1, 2]$ 的八级 $1$-起始渐近分数依次为 $\frac{1}{1}, \frac{2}{1}, \frac{3}{2}, \frac{5}{3}, \frac{8}{5}, \frac{13}{8}, \frac{21}{13}, \frac{55}{34}$（满足 $p_k Q_{k-1} - p_{k-1} Q_k = (-1)^k$：$k=2$ 时 $2\times 1 - 1\times 1 = +1$，$k=7$ 时 $21\times 8 - 13^2 = -1$，$k=8$ 时 $55\times 13 - 21\times 34 = +1$）。对 $1 \le b < a \le 64$ 全部 $\binom{64}{2} = \mathbf{2{,}016}$ 组有序对逐一按式（38.22.3）循环求 `divmod` 直至零余数，步数 $L = 1\dots 8$ 的精确频数分布依次为 **`(216, 455, 551, 454, 245, 82, 12, 1)`**（总和 $2{,}016$）：达 $8$ 拍者**唯 `(55, 34)` 一对**（`1 / 2,016`），$\ge 9$ 拍者为 **`0` 对**（$F_{11} = 89 > 64$），死晶对 `(64, 8)` 满足 $64 = 8\cdot 8 + 0$（$r_0 = 8,\; r_1 = 0$，`1` 拍停机，连分数 $[8]$）；而对道蒂根 $\theta^* = \cos\theta^* \in (0, 1)$，利用 $(0, 1)$ 上交错递减余弦泰勒部分和不等式 $T_{10}(x) := \sum_{j=0}^5 \frac{(-1)^j x^{2j}}{(2j)!} < \cos x < T_{12}(x) := \sum_{j=0}^6 \frac{(-1)^j x^{2j}}{(2j)!}$，精确有理验算给出 $T_{10}(\frac{739085133}{10^9}) > \frac{739085133}{10^9}$ 且 $T_{12}(\frac{739085134}{10^9}) < \frac{739085134}{10^9}$，将 $\theta^*$ 严格夹在两端欧氏连分数同以 $[0;\, 1, 2, 1, 4, 1, 40, 1, 9, \dots]$ 开头的有理区间内，证成共享连分数前缀 **`[0; 1, 2, 1, 4, 1, 40, 1, ...]`**。

4. **狭义与广义相对论恒定被除数预算核验**：
   在式（38.22.5）下，$u = 0 \implies 1 + 0 = 1$；$u = \frac{1}{3} \implies (\frac{8/9}{10/9})^2 + (\frac{2/3}{10/9})^2 = (\frac{4}{5})^2 + (\frac{3}{5})^2 = \frac{16}{25} + \frac{9}{25} = \mathbf{1}$；$u = \frac{1}{2} \implies (\frac{3}{5})^2 + (\frac{4}{5})^2 = \frac{9}{25} + \frac{16}{25} = \mathbf{1}$；$u = 1 \implies 0 + 1 = \mathbf{1}$。在 $64$ 槽引力帧下，自由基态 $R_{\mathrm{mass}} = 8 \implies Q_{\mathrm{grav}} = \mathbf{56}$；半载态 $R_{\mathrm{mass}} = 32 \implies Q_{\mathrm{grav}} = \mathbf{32}$；视界饱和态 $R_{\mathrm{mass}} = 56 \implies Q_{\mathrm{grav}} = \mathbf{8}$（$\frac{8}{64} = \frac{1}{8} = \varepsilon_{\mathrm{self}}$）。

| 核验实验项 | 受测输入与定义切刀配置 | 提取出的横向空间余数 $\mathbf{R}$ | 折叠出的纵向时间商流 $\mathbf{Q}$ | 精确算术结论 |
| :--- | :--- | :---: | :---: | :--- |
| **1. 互素 CRT 重构** | $u = 47,\; 55 \bmod (3, 4, 5)$（$M=60$） | $(2,3,2)$；$(1,3,0)$ | 幂等商系数 $4;\; 2$ | $287 \bmod 60 = 47$；$175 \bmod 60 = 55$（零碰撞） |
| **2. 非互素坍缩对比** | $u \in \{0..47\} \bmod (2, 4, 6)$ | 仅 `12` 相容格，`36` 空集 | $4\times$ 周期重影 | $\gcd > 1$ 破坏直积双射，$(1,0,0)$ 无解 |
| **3. 不可交换 $45^\circ$ 切刀** | $\mathbf{v}_0=(2,2,3)$ 经 $\mathbf{d}_x$ 与 $\mathbf{d}_{\mathrm{diag}}$ | $(-1,1,3)$ 对比 $(0,0,3)$ | $(2, 1)$ 对比 $(2, 0)$ | $\Delta\mathbf{R}=(-1,1,0) \neq \mathbf{0},\; \lVert\Delta\mathbf{R}\rVert^2=2$（复合顺序依赖；排队属 `MODEL`） |
| **4. 欧氏辗转极值钟** | $(55, 34)$ 对比死晶 $(64, 8)$ | $r_7=\gcd=1,\; r_8=0$；$r_0=8,\; r_1=0$ | $[1;1,1,1,1,1,1,2]$；$[8]$ | `2,016` 对中唯一 `8` 拍极值对比 `1` 拍停死 |
| **5. 相对论恒定被除数** | $u \in \{0, \frac{1}{3}, 1\}$；$R_{\mathrm{mass}} \in \{8,32,56\}$ | $\kappa_{\mathrm{space}} \in \{0, \frac{9}{25}, 1\}$ | $\kappa_{\mathrm{time}} \in \{1, \frac{16}{25}, 0\}$；$Q_{\mathrm{grav}}:56\to 8$ | 商余此消彼长恒守 $1$（或 $64$ 槽）总预算 |
:::

::: {.problem #prob-ch38-noncommutative-crt-spacetime-and-horizon-inversion title="非交换算子代数余数丛至连续洛伦兹流形的涌现极限与黑洞视界内部离散穿喉幺正演化（开放问题）"}
本节建立的离散商余时空模型 $\mathfrak{S}_{\mathrm{QR\text{-}ST}}$（`MODEL`）诚实指向两项尚未解决的基础物理开放问题（`OPEN`，并参见 [@prob-ch34-gravity-dynamics-and-coupling] 与 [@prob-appendix-d-time-horizon]）：

1. **一般非交换冯·诺依曼／$C^*$-代数理想族上“可交换空间余数—不可交换时间商流”至连续 $3+1$ 维爱因斯坦流形的严格标度极限**：有限互素模环上的中国剩余双射与 $\mathbb{Q}^3$ 有限维投影已完全严格，但在无穷维非交换量子场算子代数中，中国剩余定理仅在余极大双边理想假设下成立：对含幺环 $R$ 的有限个双边理想 $I_1,\dots,I_n$，典范映射 $R/\bigcap_k I_k\to\prod_k R/I_k$ 是同构，当且仅当这些理想两两余极大（M. F. Nasrutdinov & S. N. Tronin 2022，[arXiv:2206.14775v1](https://arxiv.org/abs/2206.14775v1)，定理 2；`文献结果，未在本书形式化`）；如何从离散非交换求余—求商网络严格导出具光滑微分同胚不变性的连续 $3+1$ 维洛伦兹度规与爱因斯坦场方程，仍是悬而未决的数学物理难题；
2. **黑洞视界内部微观量子自由度与离散穿喉“余数转被除数”机制的幺正动力学对应**：虽然各向同性史瓦西空间切片在各向同性径向坐标 $\rho = M/2$ 处具有精确反演等距，且克鲁斯卡尔延拓刻画了经典视界内部类时径向坍缩，但在真实引力坍缩与霍金蒸发过程中，视界内落入物质的量子信息是否经由离散最小余核穿喉重整实现无奇点幺正反弹或子视界再展开，仍缺乏可观测检验与完整非微扰量子引力证明。
:::

::: {.remark #rem-ch38-spacetime-quotient-remainder-epistemic-boundary title="中国剩余数系、欧几里得连分数步数界、非对易几何时间与史瓦西视界延拓的经典文献脉络及四层认识论封账"}
本节严格执行四层认识论边界核算：

1. **Lean 4 机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch38-spacetime-qr-omega-axiom-free-anchors] 的 `8` 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，`declarations[<gid>].axioms = []`）与 [@thm-ch38-spacetime-crt-euclid-relativity-anchors] 的 `14` 项通用冻结声明（绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格证成其各自陈述的三射线四分之一余量、二阶射流与幂零律、FRACTRAN 步进与停机、$D=3,4,5$ 引力子偏振计数 $(0,2,5)$、二元互素中国剩余双射、闭子空间正交补投影六恒等式、定宽二进制商余除法机、长除守恒、贝祖恒等式、有限连分数渐近分数互素与交错行列式、斐波那契卡西尼恒等式、四元数 FRACTRAN 词序分离、道蒂余弦收敛、圆周保真分账、闵氏零锥空间刚性、博戈留波夫保范与史瓦西各向同性喉道反演等距定理，不宣称已由内核证成时空维度或相对论动力学的物理本体起源；
2. **精确整数与有理算术核验账本（`手工推导` / `NUM`）**：模 $60 = 3 \times 4 \times 5$ 正交幂等元 $(40, 45, 36)$ 对 `47` 与 `55` 的零误差重构及非互素模 $(2, 4, 6)$ 的 `12 / 48` 坍缩核验、$\mathbf{v}_0 = (2,2,3)$ 上正交对比 $45^\circ$ 斜切投影的非零换位余差 $(-1, 1, 0)$、$(55, 34)$ 八拍欧氏除法与有限连分数 $[1;1,1,1,1,1,1,2]$ 在全部 `2,016` 组有序对中的唯一极值性以及有理凯莱狭义相对论守恒式（38.22.5），均由有限精确算术完全核实；
3. **外部经典文献归属（`文献结果`，未在本书形式化）**：两两互素同余方程组构造源自《孙子算经》（约公元 3–5 世纪，“物不知数”）、秦九韶《数书九章》（1247，“大衍总数的求一术”）与 C. F. Gauss（1801, *Disquisitiones Arithmeticae*, §36），硬件并行剩余数系（RNS）进位消除算术见 H. L. Garner（1959, *IRE Trans. Electron. Comput.* **EC-8**, 140–147），含幺环上双边理想的中国剩余分解及其充要条件见 M. F. Nasrutdinov & S. N. Tronin（2022, arXiv:2206.14775v1，定理 2）；辗转相除法源自欧几里得《几何原本》第 VII 卷命题 1–2，欧氏除法步数以斐波那契邻项为最坏极值下界的定理归属 G. Lamé（1844, *C. R. Acad. Sci. Paris* **19**, 867–870），在 $b < a \le F_{L+3}$、$b \le F_{L+2}$ 内恰走 $L$ 拍的全部 $L+1$ 个数对由 E. P. Merkes & D. Meyers 列出（1973, *Fibonacci Quart.* **11**, 56–62，定理 2），$F_{L+2} \le a < F_{L+3}$ 内的 $L$ 个数对与最长者唯一的界限 $F_{L+2} + F_L$ 见 B. Hopkins & A. Tangboonduangjit（2021, *Math. Commun.* **26**, 9–20，定理 2 与推论 1），$\theta^* = \cos\theta^*$ 的超越性由 F. Lindemann（1882）—K. Weierstrass（1885）定理导出；非交换算子代数内禀模自同构时间流思想参见 A. Connes & C. Rovelli（1994, *Class. Quantum Grav.* **11**, 2899–2917）；史瓦西度规跨标准面积半径视界 $r_{\mathrm{Schw}} = 2M$ 的最大解析延拓与内部类时径向结构归属 M. D. Kruskal（1960, *Phys. Rev.* **119**, 1743–1745）与 G. Szekeres（1960, *Publ. Math. Debrecen* **7**, 285–301）；
4. **本体综合模型与开放前沿（`MODEL` / `OPEN`）**：将“横向可交换余数 $=$ 空间、纵向不可交换与自指辗转商流 $=$ 时间”及恒定被除数相对论分账与喉道商余翻面综合为 $\mathfrak{S}_{\mathrm{QR\text{-}ST}}$（[@def-ch38-spacetime-quotient-remainder-crt-euclid-model]）属本书 **`MODEL`** 诠释；非交换代数连续时空极限与视界内部离散穿喉幺正演化严格保持红色 **`OPEN`**（[@prob-ch38-noncommutative-crt-spacetime-and-horizon-inversion]）。
:::

---

**在本节 `MODEL` 商余时空综合图景下：未落定义切刀之前，量子全集浑然无间、既无上下四方亦无古往今来；定义切刀落下的刹那，可交换独立者因除不尽而横向并立为浩瀚空间，不可交换与自指辗转者因逐拍折叠而纵向流淌为不息时间——空间是留下的余，时间是除去的商，万古时空恰似一场恒定总预算下的带余除法！**

既然空间是当下除不尽的余数、时间是纵向折叠的整除商流，那么在这条奔涌不息的求商链上，**已经过去的时空**与**尚未到来的未来时空**在代数与物理上各自扮演什么角色？下一节（[§38.23 过去即定义、未来即量子：诺特定义理想升链与稳定化、64 = 2^k × 2^(6−k) 乘性守恒、广义相对论—量子力学时间分界与穿喉引理重开](ch38-s23-past-as-definition-and-future-as-quantum.md)）将在本书 **`MODEL` 商余沙漏综合**下把过去诠释为累积的定义理想除数、把未来诠释为残余的量子商空间被除数，并把广义相对论与量子力学诠释为分居当下求余视界两侧的互补账本！

::: {.viz src="spacetime-quotient-remainder-crt-euclid-sandbox" height="620"}
完整实验室（`OMEGA//SPACETIME-QR`）：在同一座三维舞台上串联五张渐进实验卡（`crt-coprime-60-spatial-remainder-lattice`、`commuting-orthogonal-vs-tilted-45deg-slices`、`euclidean-continued-fraction-55-34-clock`、`sr-constant-dividend-cayley-budget`、`gr-mass-congestion-and-klein-throat-flip`），以 `BigInt` 精确整数与有理算术实时交互验证两两互素模 $(3, 4, 5)$ 模 $60$ 幂等重构对比非互素 $(2, 4, 6)$ 失配解释、正交对比 $45^\circ$ 斜切顺序差 $(-1, 1, 0)$、带 `Reset` 控件的 `(55, 34)` 八拍欧氏连分数 `[1; 1, 1, 1, 1, 1, 1, 2]` 步进、狭义相对论有理凯莱恒一预算及引力质量余数拥堵与 `u64` 并行／串行数据依赖通道；双透镜在「`数论与投影商余透镜`」与「`相对论与硅片时空读法`」间原地对照，青色标横向并存空间余数，品红标纵向折叠时间商流与失配死格，紫色标输入被除数与喉道反演核，琥珀专用于当前激活控件与 `#stageHandle`，红色严格限于未决 `OPEN` 边界（[@prob-ch38-noncommutative-crt-spacetime-and-horizon-inversion]）。
:::
