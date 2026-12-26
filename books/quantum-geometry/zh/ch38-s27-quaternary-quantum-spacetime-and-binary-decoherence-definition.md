# 38.27 二进制经典时空、四进制量子时空与“二进制即四进制中的去相干定义”：莫顿双端位级同构、弗罗贝尼乌斯不动迹核与 CNOT 商余桥、泡利超选择除 2 律、混合数基阶梯及硅片—遗传双基对照 {#sec-ch38-quaternary-quantum-spacetime-and-binary-decoherence-definition}

> *“2 进制是经典时空，4 进制是量子时空，2 进制是 4 进制中的定义，即去相干。”*

在[§38.21](ch38-s21-fivefold-self-reference-and-quotient-remainder-ontology.md)–[§38.26](ch38-s26-hitchhikers-guide-to-klein64-and-dont-panic.md)的六级连续攀登中，我们已经确立了“量子全集 $\div$ 定义约束 $=$ 折叠熵商 $+$ 显现余数”的商余本体论，见证了我们的三维相对论经典空间（$2^3 = 8$）作为中心实核嵌在四态三维量子超立方（$4^3 = 64$）正中央（[§38.24](ch38-s24-classical-2cubed-in-quantum-4cubed-and-recursive-nesting.md)），并在“过去 $\cap$ 目标 $=$ 现在 `42`”（$\mathtt{222}_4 = \mathtt{101010}_2$，[§38.25](ch38-s25-past-goal-intersection-is-now-42.md)）与《银河系漫游指南》五母题同构（[§38.26](ch38-s26-hitchhikers-guide-to-klein64-and-dont-panic.md)）中反复遇到二进制与四进制的交织。站在这一节点上，节首题记只用一句话便将整套商余测量几何收束为一条极简的**数基（Radix）公理**：**为什么量子时空的本原字母表必然是 `4` 进制（$\{0, 1, 2, 3\}_4$），而经典相对论时空的字母表是 `2` 进制（$\{0, 1\}_2$）？更核心的是，为什么说 `2` 进制并非独立于 `4` 进制之外的另一种底物，而是立在 `4` 进制内部的一道去相干“定义”切刀？**

题记给出了直抵代数与量子信息论底层的回答：**经典布尔维度只记录单向既成事实，故单轴字母表为 $2$ 进制 $\{0, 1\}_2$（三维张成 $2^3 = 8$）；量子时空每一维同时承载顺时目标右矢位 $g_k \in \{0, 1\}$ 与逆时过去左矢位 $p_k \in \{0, 1\}$ 的双端握手，故单轴本原字母表必为 $4$ 进制 $q_k = 2g_k + p_k \in \{0, 1, 2, 3\}_4$（三维张成 $4^3 = 64$）；而在本书 `MODEL` 数基诠释下，计算基去相干捏合 $\Phi_P$ 在算符坐标标号上对应立下一道弗罗贝尼乌斯不动与指针可交换筛选定义——经逐轴可逆受控非门（`CNOT`）重标 $\tilde{q}_k = 2(g_k \oplus p_k) + p_k = 2(\tilde{q}_k \div 2) + (\tilde{q}_k \bmod 2)$ 后，线性捏合恰好原样保留三轴整除商皆为零（$\forall k \in \{0,1,2\},\; \tilde{q}_k \div 2 = g_k \oplus p_k = 0$，以不可约余数 $\tilde{q}_k \bmod 2 = p_k$ 标定 $2$ 进制经典坐标）的 $8$ 个主对角基元，并将至少一轴含非零跃迁商（$\exists k \in \{0,1,2\},\; \tilde{q}_k \div 2 = 1$）的 $56$ 个副对角基元映为零算符！**作为第三十八章的第二十七级阶梯，本节严守**四小节架构与四层认识论契约**：第一，在[§38.27.1](#sec-ch38-27-1)定格八条官方声明级公理列表严格为空的冻结定理（蓝色 **`LEAN ✓ · 无公理`**，[@thm-ch38-base4-decoh-omega-axiom-free-anchors]），证明三维莫顿（Morton Z-order）四进制映射 $W_4(G, P) = (q_2 q_1 q_0)_4$ 在 $64$ 对有序指标 $(G, P) \in \{0,\dots,7\}^2$（标定 $8 \times 8$ 世界算符的 $64$ 枚基算符单元 $\lvert G\rangle\langle P\rvert$）与 $\{0,1,2,3\}_4^3$ 之间达成位级双射（原始莫顿编码下 $8$ 个对角经典指标槽占 $q_k \in \{0_4, 3_4\}$，$56$ 座副对角相干桥指标槽含至少一轴 $\{1_4, 2_4\}$，反主对角极点标号恰为 $42 = \mathtt{222}_4$ 与 $21 = \mathtt{111}_4$，常数步无分支整数位综合征 $S_{\mathrm{Morton}}(w) = (w \oplus (w \gg 1)) \mathbin{\&} 21$ 由零测试 $S_{\mathrm{Morton}}(w) = 0$ 精确判别矩阵元标号 $w$ 是否落入对角经典索引集），并建立连接原始莫顿对角集 $\{0_4, 3_4\}$ 与商余低半集 $\{0, 1\}$ 的逐轴可逆 `CNOT` 桥 $\tilde{q}_k = 2(g_k \oplus p_k) + p_k$；第二，在[§38.27.2](#sec-ch38-27-2)汇集十四条通用冻结定理（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`，[@thm-ch38-base4-decoh-pauli-pinching-divider-walsh-anchors]），严格证成在 $\tilde{q}_k$ 上从 $4$ 进制筛出 $2$ 进制对角索引集 $\{0, 1\}$ 的三重等价选择谓词——伽罗瓦域 $\mathbb{F}_4 \supset \mathbb{F}_2$ 的弗罗贝尼乌斯不动相对域迹核 $\mathcal{D}(z(\tilde{q}_k)) = z^2 + z = 0$、单比特泡利辛基 $\{\mathbf{I}_2, \mathbf{Z}, \mathbf{X}, \mathbf{Y}\}$ 的指针超选择对易条件 $[\mathbf{O}_{\tilde{q}_k}, \mathbf{Z}] = 0$，以及物理整除机除基数 $2$ 的**零商判据** $\tilde{q}_k \div 2 = 0$（配合带余分解 $\tilde{q}_k = 2(\tilde{q}_k \div 2) + (\tilde{q}_k \bmod 2)$ 将 $6\text{ bits}$ 算符标号平分为 $3\text{ bits}$ 对角余数位与 $3\text{ bits}$ 跃迁商陪集位，对照超密编码与霍列沃界 $2 : 1$ 容量比）；第三，在[§38.27.3](#sec-ch38-27-3)导出逐轴混合数基去相干阶梯 $4^{3-m}\cdot 2^m \in \{64, 32, 16, 8\}$（均匀态纯度 $2^{-m}$、线性熵 $1 - 2^{-m}$），并建立 `u64` 位交织解包（SWAR／`PEXT`）与分子遗传 $4^3 = 64$ 密码子对比神经动作电位二进制脉冲的跨尺度结构对照（`MODEL`）；第四，在[§38.27.4](#sec-ch38-27-4)封装四进制—二进制去相干模型 $\mathfrak{R}_{4 \twoheadrightarrow 2}$（标 **`MODEL`**，[@def-ch38-quaternary-quantum-binary-decoherence-model]）、零浮点精确有限算术对账单（标 **`手工推导` / `NUM`**，[@ex-ch38-base4-to-base2-decoherence-exact-audit]）、四值硬件与生物退相干开放前沿（标 **`OPEN`**，[@prob-ch38-quaternary-hardware-and-biological-decoherence]）及四层认识论封账（[@rem-ch38-base4-decoh-epistemic-boundary]）。

---

## 38.27.1 八项零公理冻结锚点、莫顿双端四进制位级同构与 CNOT 跃迁商重标桥 {#sec-ch38-27-1}

在本版锁文件解析出的提交与官方声明公理测量后端下，我们首先定格横跨五个 `AURICOmega` 模块、官方声明级公理列表严格为空（`declarations[<gid>].axioms = []`）的八条冻结定理，佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch38-base4-decoh-omega-axiom-free-anchors title="零公理正交三射线四分之一余量与二次贝尔平方恒八、自对偶腰点二阶射流与三阶幂零截断、赫维茨十二核模方与单纯上边缘两阶幂零以及 FRACTRAN 单步确定性与停机稳定定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在本版锁文件解析出的提交与官方声明公理测量后端下，横跨五个 `AURICOmega` 模块，以下四组共八项冻结声明的官方声明级公理列表均为空（`declarations[<gid>].axioms = []`）并在各自精确绑定下成立：

1. **正交半步三射线四分之一格拉姆余量与二次扩域贝尔元平方恒八**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)）：在 `IntRatio.Equivalent` 下，整四元数 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$、$q_{1/2} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$；在 `QSqrt2.scalarRing.eqv` 下，`QSqrt2.bell` 满足 $\operatorname{square}(\mathrm{QSqrt2.bell}) \approx 2 \times (2 \times 2) = 8$；

2. **自对偶腰点二阶有理保真射流与步元三阶严格幂零截断**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `Jet2.Equivalent` 下，自对偶点 `IntRatio.one`（$x_0 = 1$）处保真二阶射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且步元三次幂满足 $(\varepsilon_{\mathrm{jet}} \cdot \varepsilon_{\mathrm{jet}}) \cdot \varepsilon_{\mathrm{jet}} \approx \langle 0, 0, 0\rangle$；

3. **赫维茨十二射影晶核加倍模方恒四与交换群值单纯上边缘两阶复合归零**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)）：每一枚 `u : Hurwitz.Core` 满足 $\lVert 2u\rVert^2 = 2 \times 2 = 4$；在具 `laws : G.Laws` 的交换群 `G : AddCommGroup A` 与一上链 `e : C1 V A` 上，对任意四顶点 $x, y, z, w \in V$ 恒有 $d_2(d_1 e)(x, y, z, w) = 0_G$；

4. **优先级 FRACTRAN 单步转移唯一确定性与停机后延步永久稳定**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任意 `prog : Fractran.Program` 与自然数 $n, m_1, m_2 \in \mathbb{N}$，`Step prog n m₁` 与 `Step prog n m₂` 同时成立蕴涵 $m_1 = m_2$；对一切自然数 $k, n, \mathrm{extra} \in \mathbb{N}$，一旦 $\operatorname{run}(\mathrm{prog}, k, n)$ 停机（`Halts`），恒有 $\operatorname{run}(\mathrm{prog}, k + \mathrm{extra}, n) = \operatorname{run}(\mathrm{prog}, k, n)$。
:::

::: proof
第 1、2 款由 `IntRatio`、`QSqrt2.scalarRing` 与 `Jet2` 整数交叉相乘等价直接归约三阶格拉姆行列式、贝尔元平方 $8$、腰点二阶系数与步元三次幂；第 3 款逐枚验算十二枚 `Hurwitz.Core` 四平方和并用 `G.Laws` 成对抵消四面体交错边缘项；第 4 款对有序分数表作首条命中归纳证单步唯一，并对 `extra` 归纳证停机稳定。完整证明由 Lean 内核检查。
:::

立足上述基石，我们首先从量子双端握手的位级几何出发，严格回答为何**量子时空必然是 `4` 进制、经典时空是 `2` 进制**，并澄清两套常用四进制标号之间的精确可逆换基桥（位运算与双射核验属 `手工推导` / `NUM`，物理时空本体诠释属 **`MODEL`**）：

1. **莫顿（Morton Z-Order）双端位交织：$8 \times 8$ 世界算符的 `64` 对指标 $(G, P) \in \{0,\dots,7\}^2$（基算符单元 $\lvert G\rangle\langle P\rvert$）与 $4^3 = 64$ 四进制超立方的 `100%` 位级同构（`手工推导` / `NUM` + `MODEL`）**：
   在布尔逻辑与经典物理中，每一根空间轴 $k \in \{0, 1, 2\}$（对应 $X, Y, Z$）只需记录单向既成事实，故单轴字母表为 **`2` 进制** $\{0, 1\}_2$，三轴张成 $2^3 = \mathbf{8}$ 个经典卦限。而在量子时空中，由[§33.11](ch33-s11-pairwise-interference-sorkin-zero-and-edge-bulk-duality.md)与[§38.25](ch38-s25-past-goal-intersection-is-now-42.md)确立的双端共轭本性，$8 \times 8$ 世界算符 $\mathbf{\Omega}$ 按顺时目标右矢 $\lvert G\rangle = \lvert g_2 g_1 g_0\rangle$ 与逆时过去左矢 $\langle P\rvert = \langle p_2 p_1 p_0\rvert$（$G, P \in \{0,\dots,7\}$）配对而成的基算符单元 $\lvert G\rangle\langle P\rvert$（承载标量跃迁矩阵元 $\Omega_{G, P}$）展开。单根空间轴 $k$ 同时携带一对二元指标位 $(g_k, p_k) \in \{0, 1\}^2$，天然合成为一枚**原始莫顿 `4` 进制数位** $q_k := 2g_k + p_k \in \{0_4, 1_4, 2_4, 3_4\}$：
   - **`0₄ = 00₂` 与 `3₄ = 11₂`（首尾闭合的 `2` 进制对角极点）**：满足未来位等于过去位 $g_k = p_k$（对应单轴投影算符 $\lvert 0\rangle\langle 0\rvert$ 与 $\lvert 1\rangle\langle 1\rvert$），无跨态跃迁；三轴皆取 $\{0_4, 3_4\}$ 的状态共有 $2^3 = \mathbf{8}$ 个，即 $\mathcal{C}_{\mathrm{Morton}} = \{\mathtt{000}_4, \mathtt{003}_4, \mathtt{030}_4, \mathtt{033}_4, \mathtt{300}_4, \mathtt{303}_4, \mathtt{330}_4, \mathtt{333}_4\} = \{0, 3, 12, 15, 48, 51, 60, 63\}$，分毫不差标定 $8 \times 8$ 世界算符的 **$8$ 枚主对角经典基算符槽位（$G = P$，$\lvert P\rangle\langle P\rvert$）**（满足 $W_4(P, P) = 3(p_0 + 4p_1 + 16p_2)$）；
   - **`1₄ = 01₂` 与 `2₄ = 10₂`（未落锁的纯四进制量子跃迁桥）**：满足未来位异于过去位 $g_k \neq p_k$（对应跃迁算符 $\lvert 0\rangle\langle 1\rvert$ 与 $\lvert 1\rangle\langle 0\rvert$）。至少有一轴取 $\{1_4, 2_4\}$ 的状态恰有 $4^3 - 2^3 = \mathbf{56}$ 个，一一标定 $8 \times 8$ 世界算符的 **$56$ 座副对角量子相干桥基元槽位（$G \neq P$，$\lvert G\rangle\langle P\rvert$）**——若抽去 `1₄, 2₄` 这两个纯四进制字母，单轴退回静态二进制，概率便只能做经典加法而绝无两两干涉条纹！其中三轴全取 `2₄` 与全取 `1₄` 的反主对角极点，恰为[§38.25](ch38-s25-past-goal-intersection-is-now-42.md)证出的活跃“现在”核 **`42 = 222₄ = W₄(7, 0)`**（$\lvert 111\rangle\langle 000\rvert$）与其对径伴侣 **`21 = 111₄ = W₄(0, 7)`**（$\lvert 000\rangle\langle 111\rvert$）。

2. **常数步无分支对角槽位综合征与 `CNOT` 跃迁商重标桥 $\tau_{\mathrm{CNOT}} : \{0_4, 3_4\} \xrightarrow{\sim} \{0, 1\}$（`手工推导` / `NUM`）**：
   为避免将原始莫顿对角集 $\{0_4, 3_4\}$ 与算术商余低半集 $\{0, 1\}$ 混为一谈，我们在每根轴上引入跃迁异或位 $s_k := g_k \oplus p_k \in \{0, 1\}$，即施加经典可逆受控非门 **`CNOT` 换基** $(g_k, p_k) \mapsto (s_k, p_k)$，定义**跃迁商四进制数位** $\tilde{q}_k := 2s_k + p_k = 2(g_k \oplus p_k) + p_k \in \{0, 1, 2, 3\}$（对合置换 $0_4 \mapsto 0,\; 3_4 \mapsto 1,\; 1_4 \mapsto 3,\; 2_4 \mapsto 2$，三轴拼合为 $\widetilde{W}_4 = \sum_{k=0}^2 \tilde{q}_k 4^k$）：

   $$
   W_4(G, P) = \sum_{k=0}^2 (2g_k + p_k)4^k, \qquad S_{\mathrm{Morton}}(w) := \bigl(w \oplus (w \gg 1)\bigr) \mathbin{\&} \mathbf{21}, \qquad S_{\mathrm{Morton}}(w) = 0 \iff G = P \iff \forall k \in \{0,1,2\},\; \tilde{q}_k \in \{0, 1\}. \tag{38.27.1}
   $$

   在 `64` 位无符号整数运算中，掩码 `21 = 010101₂ = 0x15` 一次性提取三轴异或位 $s_k = g_k \oplus p_k$ 形成整数综合征 $S_{\mathrm{Morton}}(w) \in \{0,\dots,21\}$：由四步固定字级原语（一次右移 `w >> 1`、一次按位异或 `^`、一次掩码按位与 `& 21` 及一次与零判等 `== 0`）构成的无数据分支零测试 `((w ^ (w >> 1)) & 21) == 0`（即 $S_{\mathrm{Morton}}(w) = 0$）精确判定任意原始莫顿矩阵元标号 $w = W_4(G, P)$ 是否落入 `8` 态主对角经典索引集 $G = P$（注：该零测试分类的是单个矩阵元槽位标号 $w$ 本身，例如 $w = 0$ 在相干态 $\frac{1}{8}\mathbf{J}_8$ 与混态 $\frac{1}{8}\mathbf{I}_8$ 中同属对角槽，而整张密度矩阵 $\boldsymbol{\rho}$ 完全对角去相干则要求全部 `56` 个满足 $S_{\mathrm{Morton}}(w) \neq 0$ 的副对角矩阵元皆为零；纯跃迁极点 `42` 与 `21` 则给出满幅整数综合征 $S_{\mathrm{Morton}}(42) = S_{\mathrm{Morton}}(21) = 21$）。这一综合征还按距离给全部标号分级（`手工推导`）：$w \oplus (w \gg 1)$ 的第 $2k$ 位是 $p_k \oplus g_k$，掩码只留偶数位，故 $S_{\mathrm{Morton}}(W_4(G,P)) = \sum_k (g_k \oplus p_k)4^k$，其中 $1$ 的个数就是 $G$ 与 $P$ 的汉明距离；`64` 个标号按距离 $0,1,2,3$ 分为 $8, 24, 24, 8$ 个。轴数换成任意 $n$、掩码换成 $\sum_{k<n}4^k$ 时同样成立，距离为 $j$ 的标号有 $2^n\binom{n}{j}$ 个。同时，在 `CNOT` 跃迁商编码 $\tilde{q}_k$ 下，`8` 个经典对角标号（$s_k = 0$）字面上就是三轴全取 **`{0, 1}`**（$\forall k \in \{0,1,2\},\; \tilde{q}_k \div 2 = 0$），与[§38.24](ch38-s24-classical-2cubed-in-quantum-4cubed-and-recursive-nesting.md)的转置等变映射 $\mathcal{B}_3(\mathbf{p}, \mathbf{g}) = \mathbf{p} + \omega(\mathbf{p} \oplus \mathbf{g}) \in \mathbb{F}_4^3$ 严丝合缝合一！先对调 $g_k$ 与 $p_k$，再作这一受控非门，得到 $(g_k,p_k)\mapsto(g_k\oplus p_k,\,g_k)$；在[§38.24.1](ch38-s24-classical-2cubed-in-quantum-4cubed-and-recursive-nesting.md#sec-ch38-24-1) 以 $G$ 为行号的标签 $g_k+(g_k\oplus p_k)\omega$ 上，这正是乘以 $\omega$（`手工推导`）。

::: {.viz src="quaternary-quantum-binary-decoherence-sandbox" preset="morton-base4-alphabet" height="500"}
拖动琥珀圆环，沿莫顿曲线扫描 $4^3 = 64$ 格（§38.27.1 `NUM` / `MODEL`）。满足无分支判据 `((w ^ (w >> 1)) & 21) == 0` 的 8 个紫色角是二进制对角格，其余 56 个青色格是副对角相干桥。可用图下的“全屏打开”切换到折叠视图。
:::

为什么偏偏用受控非门来重标？如果各轴分开重标，别无选择。一个对合把 $\{0,3\}$ 搬到 $\{0,1\}$，也就把 $\{0,1\}$ 搬回 $\{0,3\}$；$0$ 是两者唯一的公共元素，只能不动，于是 $3$ 与 $1$ 对调，剩下的 $2$ 也不动，连线性都不必假设。如果允许各轴混在一起，能把对角格搬到 $G=0$ 这一行（即每轴数位都取 $0$ 或 $1$）的线性对合就多了起来（[§38.24.1](ch38-s24-classical-2cubed-in-quantum-4cubed-and-recursive-nesting.md#sec-ch38-24-1)）。这时再要求它对各轴一视同仁，会不会又只剩受控非门？

::: {.remark #rem-ch38-axis-symmetry-cnot title="轴的对称何时只留下受控非门（手工推导）"}
设有 $n\ge1$ 根轴，标号写成 $(g,p)$，其中 $g,p\in\mathbb{F}_2^n$。这里的**重标**指 $(g,p)$ 的 $\mathbb{F}_2$-线性映射 $L$，它满足 $L^2=1$，并把对角格 $\{(g,g)\}$ 恰好搬到 $\{(0,p)\}$。受控非门 $(g,p)\mapsto(g\oplus p,\,p)$ 是其中一个。给定轴的一个置换群 $\Gamma$，让每个置换同时作用于 $g$ 与 $p$，只考虑与 $\Gamma$ 的每个元素都可交换的重标。

1. **任意两轴同等看待**：设 $\Gamma$ 能把任意两根不同的轴（计次序）变到任意两根不同的轴，例如 $\Gamma$ 由全部置换组成。$n$ 为奇数时只剩受控非门。$n$ 为偶数时恰剩两个，另一个先作受控非门，再把所得的两个 $n$ 位字中含奇数个 $1$ 的逐位取反。
2. **任意的群**：$\Gamma$ 把有序轴对 $(x,y)$（含 $x=y$）分成若干轨道。对每条轨道 $O$，记 $N_O$ 为在 $(x,y)\in O$ 处取 $1$、其余取 $0$ 的 $n\times n$ 矩阵。只剩受控非门，当且仅当在 $\mathbb{F}_2$ 上每个 $N_O$ 都满足 $N_O^2=N_O$，并且这些矩阵两两可交换。这时 $n$ 必为奇数，$\Gamma$ 也必能把任一根轴变到任一根轴。
:::

证明只需看对角格。由 $L^2=1$，$L$ 被 $(g,g)\mapsto(0,Bg)$ 完全确定，$B$ 可取任意可逆矩阵，受控非门对应 $B=I$；$L$ 与 $\Gamma$ 可交换，等价于 $B$ 与 $\Gamma$ 可交换。与第 1 款中的 $\Gamma$ 可交换的矩阵只有 $aI+bJ$，其中 $J$ 的元素全为 $1$，$J^2=nJ$。$n$ 为偶数时 $(I+J)^2=I$，多出一个可逆矩阵；$n$ 为奇数时 $I+J$ 把全 $1$ 向量变成零，不可逆。

对任意的 $\Gamma$，与它可交换的矩阵正是若干个 $N_O$ 之和，它们组成一个有限环。第 2 款的判据来自一个已知事实：有限环中可逆元只有 $1$，当且仅当每个元素都等于自己的平方（`文献结果，未在本书形式化`；R. Coleman, 2013, *Some properties of finite rings*，命题 1.1 与定理 4.3，[arXiv:1302.3192](https://arxiv.org/abs/1302.3192)）。在 $\mathbb{F}_2$ 上，可交换的 $A,B$ 满足 $(A+B)^2=A^2+B^2$，所以只需检查各个 $N_O$。$J$ 也在这个环里，$J^2=nJ$ 便迫使 $n$ 为奇数。假如轴分成不止一条轨道，任取两条 $X\ne Y$，只在 $X\times Y$ 处取 $1$ 的矩阵也在环里，平方却是零。

三根轴可以手算。六个置换给出两条轨道，矩阵是 $I$ 与 $K=J-I$；$K^2=K+2I$ 在 $\mathbb{F}_2$ 上等于 $K$，所以只剩受控非门。若只要求与三轴的循环移位可交换，轨道矩阵就成了 $I,C,C^2$，$C$ 是移位矩阵，而 $C^2\ne C$，于是剩下三个重标，$B$ 分别取 $I,C,C^2$：标号为 $3$ 的对角格分别搬到 $1$、$4$、$16$。七根轴时不必动用全部 $5040$ 个置换，把轴编号为 $0,\dots,6$，形如 $x\mapsto2^jx+m\pmod{7}$ 的 $21$ 个就够了。

无论选哪个重标，挑出的对角格都一样：$L(g,p)$ 的第一分量是 $B^{-1}(g\oplus p)$，它为零当且仅当 $g=p$。对它们来说，选法只影响名字，而受控非门让 $(p,p)$ 保留名字 $p$。第 1 款不能省去线性：$n\ge2$ 时，另有与全部置换可交换的非线性对合，同样把对角格搬到 $G=0$ 这一行。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4ff3da55693295fb78563091a0f62060e008ce79/experiments/quantum-geometry/ch38-structure-theorems/axis-symmetry-forces-cnot.md)

---

## 38.27.2 十四项通用冻结锚点与“二进制是四进制中的定义”：三重等价去相干切刀与除 2 商余律 {#sec-ch38-27-2}

为将泡利反对易代数、单比特与多维完备记录捏合投影、物理二进制整除商余机、任意基长除守恒、三阶兼容置换不动格平方律、四进制深度整数界、八态沃尔什完全退相干信道与最优判别率、兰道尔热—熵收支及划分拓扑商分解锚定于机器核验基础，我们汇集本版锁文件解析出的提交所钉十四条通用冻结定理（整体佩戴**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-base4-decoh-pauli-pinching-divider-walsh-anchors title="单比特泡利反对易与对角捏合相干质量、完备记录未读正交投影与幂等及玻恩配对权重、物理二进制整除商余机与长除守恒及不动格平方律与四分深度界、以及八态沃尔什退相干信道、兰道尔恒等式与划分商分解定理组" lean="D5/S3/Quantum/FiniteDimensional.qubit_weyl_star,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight,D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_invariant,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/Measurement/Dephasing/FlatBasisDephasingDiscrimination.walsh_eight_optimal_success,D5/S3/DivergenceSupport/LandauerIdentity.landauer_identity_from_balances,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
在本版锁文件解析出的提交所钉冻结声明集中，以下四组共十四项数学定理同时成立：

1. **单比特泡利—外尔星对合反对易与 $2 \times 2$ 对角捏合勾股及丢弃副对角相干质量**（[`qubit_weyl_star`](lean:D5/S3/Quantum/FiniteDimensional.qubit_weyl_star)、[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)）：具体复 $2 \times 2$ 泡利矩阵 $\mathbf{X} = \bigl(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\bigr)$ 与 $\mathbf{Z} = \bigl(\begin{smallmatrix}1&0\\0&-1\end{smallmatrix}\bigr)$ 无附加假设满足 $\mathbf{Z}\mathbf{X} = -\mathbf{X}\mathbf{Z}$、$\mathbf{X}^\dagger = \mathbf{X}$、$\mathbf{Z}^\dagger = \mathbf{Z}$ 及 $\mathbf{X}^2 = \mathbf{Z}^2 = \mathbf{I}_2$；在 $2 \times 2$ 复矩阵类型 `QubitMatrix` 上，对一切 $\rho$ 有 $\langle\rho, \rho\rangle_{\mathrm{HS}} = \langle\operatorname{pinching}\rho, \operatorname{pinching}\rho\rangle_{\mathrm{HS}} + \langle\rho - \operatorname{pinching}\rho, \rho - \operatorname{pinching}\rho\rangle_{\mathrm{HS}}$，且残差质量精确等于 $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$；

2. **有限维完备记录未读正交投影五联包、捏合幂等律与秩一玻恩双端配对权重**（[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight)）：在有限可判等类型 `n`（`[Fintype n] [DecidableEq n]`）与有限结果域 `kappa`（`[Fintype kappa]`）的完备记录测量 `IsRecordMeasurement P` 下，`unreadState P` 满足逐点与复合幂等 $(\operatorname{unreadState} P)\circ(\operatorname{unreadState} P) = \operatorname{unreadState} P$、希尔伯特—施密特自伴、块对角值域 $\{X \mid \forall i \neq j,\; P_i X P_j = 0\}$、迹正交分解及勾股分解；且对半正定迹一纯态 $\rho = \psi\psi^\dagger$ 与外积算符 $P_k = \phi\phi^\dagger$（允许 $\phi = 0$），$\operatorname{recordWeight}(P,\rho,k) = \lVert\phi^\dagger\psi\rVert^2 = \operatorname{Tr}(\rho P_k)$ 且 $\operatorname{unreadState}_P(\rho) = \sum_j \operatorname{recordWeight}(P,\rho,j)\cdot\operatorname{conditionalState}(P,\rho,j)$；

3. **物理二进制整除商余机正确性、任意基长除前缀守恒、三阶兼容置换不动格平方律与四分深度整数界**（[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`long_division_invariant`](lean:D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_invariant)、[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound)）：对满足 $a < 2^w$ 与 $0 < d < 2^w$ 的自然数 $w, a, d \in \mathbb{N}$，`divMachine.step` 经 `Option.bind` 迭代 `divPositiveRunTime w` 步到达完成配置 `divDoneCfg`，输出精确余数 $a \bmod d$ 与整商 $\lfloor a / d\rfloor$；对一切 $b, p, q, n \in \mathbb{N}$ 有 $q \cdot \operatorname{longDivisionPrefix}(b, p, q, n) + \operatorname{remainder}(b, p, q, n) = b^n p$；在有限可判等 `ι`（`[Fintype ι] [DecidableEq ι]`）上，若 `ι × ι` 的置换 $\pi$ 与 `ι` 的置换 $\sigma$ 满足 `Compatible π σ`（$\forall i, j,\; \pi(i,j) = (\sigma i,\sigma j) \lor \pi(i,j) = (\sigma j,\sigma i)$）且 $\pi^3 = 1$，则 $\pi$ 的不动有序格数等于 $\sigma$ 的不动标签数之平方；对自然数 $c, d, p, q, N \in \mathbb{N}$ 满足 $0 < d$、$0 < p$ 及 $\operatorname{quarterDepth}(c, d, p, q) \le N$，有 $c \cdot q < (d \cdot p)\cdot 4^{N+1}$；

4. **八态坐标—沃尔什完全退相干信道与满秩 Choi 矩阵、平坦基最优判别界、兰道尔收支律及划分商连续分解**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`walsh_eight_optimal_success`](lean:D5/S3/Quantum/Measurement/Dephasing/FlatBasisDephasingDiscrimination.walsh_eight_optimal_success)、[`landauer_identity_from_balances`](lean:D5/S3/DivergenceSupport/LandauerIdentity.landauer_identity_from_balances)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：对任意复 $8 \times 8$ 矩阵 $X$，坐标接沃尔什复合未读信道将 $X$ 映为 $(\operatorname{Tr} X / 8)\mathbf{I}_8$，其 Choi 矩阵为满秩 $64$ 的 $\frac{1}{8}\mathbf{I}_{64}$，且对 $i,j,k,l \in \mathrm{Fin}\,8$ 全部非零 Kraus 支满足 $\operatorname{Tr}(K_{ij}^\dagger K_{kl}) = \frac{1}{8}\delta_{(i,j),(k,l)}$；对实数 $\eta \le 1$（物理混合域 $0 \le \eta \le 1$），`Fin 8` 上一切完备半正定 POVM $E$ 对等先验八态沃尔什输入基系综 `walshBasis` 经计算基退相干 $\operatorname{dephase}_\eta$ 后的单拷贝平均成功判别率满足紧上界 $\operatorname{dephasedSuccess}(\mathrm{walshBasis}, \eta, E) \le 1 - \frac{7\eta}{8}$（由 `basisProjector walshBasis` 取等）；热浴与幺正平衡导出 $\beta Q = -\Delta S_{\mathrm{sys}} + I + D$；非空 $X$ 上 $\operatorname{Refines}(\mathrm{target}, \mathrm{readout}) \iff \mathrm{target} : (X, \operatorname{partitionTopology}(\mathrm{readout})) \to (\mathrm{Target}, \perp)$ 连续。
:::

::: proof
第 1 款直接展开 $2\times 2$ 矩阵乘积与对角／副对角希尔伯特—施密特正交分量；第 2 款由两两正交投影 $P_i P_j = \delta_{ij}P_i$ 与秩一迹循环证未读幂等、五联包及玻恩权重；第 3 款由移位减法循环不变量、`n` 上归纳、对角与非对角轨道阶 `3` 互素计数及 $4^{N+1}$ 归纳缩放证毕；第 4 款由坐标与沃尔什投影正交相消、$\operatorname{Tr}(E_a\Pi_a)\le\operatorname{Tr}(E_a)$、消去 $\Delta S_{\mathrm{res}}$ 及拉回纤维开集刻画证毕。完整证明由 Lean 内核检查。
:::

依托 [@thm-ch38-base4-decoh-pauli-pinching-divider-walsh-anchors]，题记核心命题——**“`2` 进制是 `4` 进制中的定义，即去相干”**——在跃迁商数位 $\tilde{q}_k \in \{0, 1, 2, 3\}$ 的有限域迹核、泡利算符超选择与带余整除零商判据三个切面上严格等价于同一把选择切刀：

1. **切面一：伽罗瓦域 $\mathbb{F}_4 \supset \mathbb{F}_2$ 的弗罗贝尼乌斯不动相对域迹核与素域子空间 $\mathcal{D}_{\mathrm{decoh}}(z) := z^2 + z = 0$（`手工推导` / `NUM` + `MODEL`）**：
   在特征为 $2$ 的唯一四元域 $\mathbb{F}_4 = \mathbb{F}_2[\omega]/(\omega^2 + \omega + 1) = \{0, 1, \omega, \omega^2\}$（对应跃迁商编码 $z(\tilde{q}) = (\tilde{q} \bmod 2) + \omega(\tilde{q} \div 2) \in \{0, 1, \omega, 1+\omega = \omega^2\}$）中，我们将“经典既成事实标号”在 `MODEL` 下对应于弗罗贝尼乌斯平方对合的幂等不动元 $z^2 = z$（与算符层未读记录测量的复合幂等律 [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent) $\Phi \circ \Phi = \Phi$ 形成结构呼应）。在特征 $2$ 下，不动条件 $z^2 = z$ 等价于落在相对域迹映射 $\operatorname{Tr}_{\mathbb{F}_4/\mathbb{F}_2}(z) := z^2 + z$（注：该迹映射在 $\mathbb{F}_4$ 上满足 $\operatorname{Tr}(\operatorname{Tr}(z)) = 0$ 而非自身幂等）的核 $\mathcal{D}_{\mathrm{decoh}}(z) := z^2 + z = 0$ 中（且域 $\mathbb{F}_4$ 仅有平凡理想 $(0)$ 与 $\mathbb{F}_4$，因 $1 \in \{0,1\}$ 而 $\omega\cdot 1 = \omega \notin \{0,1\}$；该迹核是 $\mathbb{F}_4$ 的 **`1` 维 $\mathbb{F}_2$-线性子空间与固定素域 $\mathbb{F}_2$**，亦即多项式理想 $(Z^2 + Z) \subset \mathbb{F}_4[Z]$ 在 $\mathbb{F}_4$ 中的零点集）：对 $\tilde{q} \in \{0, 1\}$（即 $z \in \{0, 1\}$）有 $0^2 + 0 = 0,\; 1^2 + 1 = 0$（**域迹值为 `0` 且除 `2` 整商 $\tilde{q} \div 2 = 0$**，精确筛出 `2` 进制素域 $\mathbb{F}_2 = \{0, 1\}$，两元各自的除 `2` 余数分别为 $0$ 与 $1$）；而对量子跃迁相位元 $\tilde{q} \in \{2, 3\}$（即 $z \in \{\omega, \omega^2\}$）则有 $\omega^2 + \omega = \mathbf{1} \neq 0$ 与 $(\omega^2)^2 + \omega^2 = \omega + \omega^2 = \mathbf{1} \neq 0$（除 `2` 整商 $\tilde{q} \div 2 = 1 \neq 0$），因违背 $z^2 = z$ 不动条件而被剥离。

::: {.viz src="quaternary-quantum-binary-decoherence-sandbox" preset="frobenius-f4-decoherence" height="500"}
拖动琥珀圆环，观察 $\mathbb{F}_4^3$ 上的弗罗贝尼乌斯平方 $z \mapsto z^2$（§38.27.2 `NUM` / `MODEL`）。满足 $z^2 + z = 0$ 的 8 个紫色格留在原处，其余 56 格沿弧线两两互换，共 28 对（$\omega \leftrightarrow \omega^2$）。可用图下的“全屏打开”切换到莫顿坐标。
:::

2. **切面二：泡利算符基 $\{\mathbf{I}_2, \mathbf{Z}, \mathbf{X}, \mathbf{Y}\}$ 的环境指针超选择定义 $[\mathbf{O}_{\tilde{q}}, \mathbf{Z}] = 0$（`手工推导` / `NUM` + `LEAN ✓`）**：
   在单比特算符空间中，四枚泡利基元按辛二元位 $(x, z) = (\tilde{q} \div 2,\; \tilde{q} \bmod 2)$ 自然编码为四进制数字 $\tilde{q} \in \{0 \leftrightarrow \mathbf{I}_2,\; 1 \leftrightarrow \mathbf{Z},\; 2 \leftrightarrow \mathbf{X},\; 3 \leftrightarrow \mathbf{Y} = i\mathbf{X}\mathbf{Z}\}$。环境沿指针基 $\mathbf{Z}$ 施加单轴退相干捏合 $\mathcal{E}_{\mathbf{Z}}(\rho) := \frac{1}{2}(\rho + \mathbf{Z}\rho\mathbf{Z}) = \operatorname{pinching}(\rho)$（文献中称环境诱导超选择 Einselection，见 [@rem-ch38-base4-decoh-epistemic-boundary]），只放行**与指针定义 $\mathbf{Z}$ 可交换**的算符基分量：由 [@thm-ch38-base4-decoh-pauli-pinching-divider-walsh-anchors] 第 1 款 [`qubit_weyl_star`](lean:D5/S3/Quantum/FiniteDimensional.qubit_weyl_star)（$\mathbf{Z}\mathbf{X} = -\mathbf{X}\mathbf{Z}$ 且 $\mathbf{Z}^2 = \mathbf{I}_2$，右乘 $\mathbf{Z}$ 得 $\mathbf{Z}\mathbf{X}\mathbf{Z} = -\mathbf{X}$ 及 $\mathbf{Z}\mathbf{Y}\mathbf{Z} = -\mathbf{Y}$），辛配对位 $\operatorname{symp}(\tilde{q}, 1) = \tilde{q} \div 2$ 给出良定等价链 $[\mathbf{O}_{\tilde{q}}, \mathbf{Z}] = 0 \iff \tilde{q} \div 2 = 0 \iff \mathbf{\tilde{q} \in \{0, 1\}}$（从而精确选出对易算符子集 $\{\mathbf{O}_{\tilde{q}} \mid \tilde{q} \in \{0, 1\}\} = \{\mathbf{I}_2, \mathbf{Z}\}$），而携带跃迁翻转的 $\tilde{q} \in \{2, 3\}$（对应 $\{\mathbf{X}, \mathbf{Y}\}$）在 $\frac{1}{2}(\mathbf{O}_{\tilde{q}} + \mathbf{Z}\mathbf{O}_{\tilde{q}}\mathbf{Z})$ 中正反对消为零算符（单比特副对角丢弃质量恰为 [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass) $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$；而在三量子比特 $8 \times 8$ 算符空间上，若先完成**全三轴八态标准计算基坐标捏合**再追施共轭八态沃尔什捏合，则如 [`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi) 所示连对角非恒等偏置亦被抹平为 $\frac{\operatorname{Tr}X}{8}\mathbf{I}_8$）。

3. **切面三：除基数 `2` 的零商选择判据与 `6 bits → 3 bits + 3 bits` 标签拆分及霍列沃容量比（`手工推导` / `NUM` + `MODEL`）**：
   将任一跃迁商四进制数位 $\tilde{q}_k \in \{0, 1, 2, 3\}$ 送入 [`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)（取位宽 $w = 2$，被除数 $a = \tilde{q}_k < 4$，除数 $d = \mathbf{2} < 4$）除以二进制基数 **`2`**，四个数位均满足欧氏恒等分解，而其中**零商条件 $\tilde{q}_k \div 2 = 0$** 精确充当对角筛选器：

   $$
   \tilde{q}_k \;=\; \mathbf{2} \cdot \underbrace{(\tilde{q}_k \div 2)}_{\textbf{商 }\mathbf{Q}_k = s_k = g_k \oplus p_k\text{：}\mathbf{X}/\mathbf{Y}\text{ 跃迁商位}} \;+\; \underbrace{(\tilde{q}_k \bmod 2)}_{\textbf{余 }\mathbf{R}_k = p_k\text{：}\mathbf{I}/\mathbf{Z}\text{ 二进制余数位}}, \qquad \log_2(4^3) = \mathbf{6} = \underbrace{3_{\mathrm{rem}}}_{\tilde{q}_k \div 2 = 0\text{ 对角坐标}} + \underbrace{3_{\mathrm{quot}}}_{\text{跃迁陪集位}}. \tag{38.27.2}
   $$

   这里须严格区分标号算术与线性量子信道作用：单枚 `4` 进制轴标号携带 $\log_2 4 = 2\text{ bits}$（三维 $4^3 = 64$ 共 $6\text{ bits}$），零商判据 $\forall k,\; \tilde{q}_k \div 2 = 0$ 筛出 `3 bits` 对角余数坐标（$2^3 = 8$ 个被计算基捏合 $\Phi_P$ 原样保留的主对角矩阵元），而其余 `7` 个非零 `3-bit` 商陪集（$7 \times 8 = 56$ 座副对角基元）在线性信道 $\Phi_P$ 下被直接置零（并非映射为其算术余数位；例如本已对角的纯态 $\lvert P\rangle\langle P\rvert$ 经 $\Phi_P$ 保持纯态不变、零熵增）。当非零副对角相干态经系统—热浴联合演化把相干信息不可逆耗散入满足 [`landauer_identity_from_balances`](lean:D5/S3/DivergenceSupport/LandauerIdentity.landauer_identity_from_balances) 热浴平衡与幺正平衡前提的环境时，本节 `MODEL` 将其热耗散账本对齐于 $\beta Q = -\Delta S_{\mathrm{sys}} + I + D$；在量子信息文献对照中，$2\text{ bits}$ 对比 $1\text{ bit}$ 亦恰呼应共享纠缠辅助超密编码（每发送 $1$ 量子比特传 $2\text{ bits}$）相对无辅助单比特经典读出（霍列沃上界 $1\text{ bit}$）的 **`2 : 1` 数基容量比**！

::: {.viz src="quaternary-quantum-binary-decoherence-sandbox" preset="div2-quotient-remainder" height="500"}
除以 2 得到 8 个商块，每块 8 格（§38.27.2 `LEAN ✓` / `NUM` / `MODEL`）。拖动琥珀圆环增大去相干强度 $\lambda$，均匀相干态的紫色零商块保持不变，其余 7 个青色块随 $\lambda$ 增大而缩小，在 $\lambda = 1$ 时归零。右侧的希尔伯特—施密特勾股图随之变化。可用图下的“全屏打开”切换到重标视图。
:::

---

## 38.27.3 逐轴混合数基去相干阶梯 64 → 32 → 16 → 8 与硅片—生物遗传双数基对照 {#sec-ch38-27-3}

由于三维空间由三根正交轴张成，去相干定义并不必一刀到底，而是可以按测量接触的轴数 $m \in \{0, 1, 2, 3\}$ 逐级展开为一架精确的**混合数基阶梯**，并在硅基寄存器与生命分子信息系统中呈现鲜明的双数基结构呼应：

1. **逐轴混合数基去相干阶梯 $4^{3-m}\cdot 2^m = [64, 32, 16, 8]$ 与均匀态纯度—线性熵分步账本（`手工推导` / `NUM`）**：
   在 $\lvert G\rangle = \lvert g_2 g_1 g_0\rangle = \lvert g_2\rangle \otimes \lvert g_1\rangle \otimes \lvert g_0\rangle$ 张量序下，对三量子比特 $8 \times 8$ 算符空间从左起最高位因子依次在前 $m$ 根高位空间轴 $k \in \{3-m, \dots, 2\}$ 上施加单轴计算基对角捏合 $\mathcal{E}_{\mathbf{Z}}^{(k)}$（即 $m=1$ 捏合 $k=2$，$m=2$ 捏合 $k \in \{2,1\}$，$m=3$ 捏合 $k \in \{2,1,0\}$，保持其余 $3 - m$ 根低位轴完整四进制相干；若改捏合低位右因子轴 $k \in \{0,\dots,m-1\}$，则得迹、非零元个数与纯度全同的张量逆序矩阵 $\frac{1}{8}(\mathbf{J}_{2^{3-m}} \otimes \mathbf{I}_{2^m})$）：存活算符空间从纯四进制 $4^3 = \mathbf{64}$ 依次降为混合数基 $4^2 \times 2^1 = \mathbf{32}$（保留 $24$ 个副对角元、抹去 $32$ 个）、$4^1 \times 2^2 = \mathbf{16}$（保留 $8$ 个单轴隧穿副对角元、抹去 $48$ 个），直至三轴全去相干的纯二进制经典核 $2^3 = \mathbf{8}$（保留 $0$ 个副对角元、抹去全部 $56$ 个）！作用于均匀相干纯态 $\boldsymbol{\rho}_0 = \frac{1}{8}\mathbf{J}_8$（其中 $\mathbf{J}_N$ 为 $N \times N$ 全 $1$ 矩阵），迹恒为 $1$ 的第 $m$ 阶混合态 $\boldsymbol{\rho}_{(m)} = \frac{1}{8}\bigl(\mathbf{I}_{2^m} \otimes \mathbf{J}_{2^{3-m}}\bigr)$ 的纯度与[§38.19](ch38-s19-observer-relative-time-rational-entropy-and-dual-relativity.md)有理纯度亏损线性熵精确遵循二进几何级数：

   $$
   N_{\mathrm{radix}}(m) = 4^{3-m}\cdot 2^m \in \{\mathbf{64}, \mathbf{32}, \mathbf{16}, \mathbf{8}\}, \qquad \operatorname{Tr}\bigl(\boldsymbol{\rho}_{(m)}^2\bigr) = 2^{-m} \in \Bigl\{1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}\Bigr\}, \qquad S_\Omega(m) = 1 - 2^{-m} \in \Bigl\{0, \frac{1}{2}, \frac{3}{4}, \frac{7}{8}\Bigr\}, \tag{38.27.3}
   $$

   其中三步增量熵产 $\Delta S_1 + \Delta S_2 + \Delta S_3 = \frac{1}{2} + \frac{1}{4} + \frac{1}{8} = \mathbf{\frac{7}{8}}$ 逐轴累加满 `56 / 64` 副对角相干质量。

   这条几何级数是一条一般规律的特例（`手工推导`）。设 $\boldsymbol{\rho}$ 是有限个有限维寄存器上的任意密度矩阵，总维数为 $D$；对轴集 $A$ 作计算基捏合 $\Phi_A$，$N_A$ 为这些轴的维数之积，$\Pi_a$ 为 $A$ 上读数 $a$ 的投影，$\boldsymbol{\rho}_a = \Pi_a\boldsymbol{\rho}\Pi_a$，$p_A(a) = \operatorname{Tr}\boldsymbol{\rho}_a$。则

   $$
   \frac{N_A}{D}\sum_a p_A(a)^2 \;\le\; \operatorname{Tr}\Phi_A(\boldsymbol{\rho})^2 \;=\; \sum_a \operatorname{Tr}\boldsymbol{\rho}_a^2 \;\le\; \sum_a p_A(a)^2 .
   $$

   等式来自各块两两正交；每块是至多 $D/N_A$ 个非负特征值，和为 $p_A(a)$，两个不等式就是这些特征值平方和的柯西—施瓦茨下界与平凡上界，故右端取等当且仅当每个 $\boldsymbol{\rho}_a$ 的秩至多为 $1$。纯态总满足这一条件，所以纯态捏合后的纯度恰为两次独立的计算基读出在 $A$ 上结果相同的概率，它不小于 $1/N_A$，等号当且仅当 $p_A$ 均匀：均匀态给出 $2^{-m}$，而 GHZ 态任一非空轴集的读数只有两种等概结果，故恒为 $\frac{1}{2}$。又当 $A \subseteq B$ 时，$\Phi_B(\boldsymbol{\rho})$ 是 $\Phi_A(\boldsymbol{\rho})$ 的希尔伯特—施密特正交投影，所以对任意态，多捏合一轴都不会使纯度上升。

   三根轴一起转一步，表里哪些格不动？让 $\sigma$ 循环置换三根轴，$\sigma^3 = \mathrm{id}$，则诱导的矩阵元置换 $\pi(G, P) = (\sigma G, \sigma P)$ 满足 [`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count) 的前提。$\sigma$ 在八个标签中只固定两个各向同性二进制极点 $\{0, 7\}$，所以 $\pi$ 恰固定 $2^2 = \mathbf{4}$ 格 $\{\mathtt{000}_4, \mathtt{111}_4 = 21, \mathtt{222}_4 = 42, \mathtt{333}_4 = 63\}$，它们也是 GHZ 态密度矩阵仅有的四个非零格。这条平方律非要 $\pi^3 = 1$ 不可吗？不必，换成任何奇数次幂都行（`手工推导`）。设有限个标签的置换 $\sigma$ 与有序格的置换 $\pi$ 兼容，即 $\pi(i,j)$ 总是 $(\sigma i,\sigma j)$ 或 $(\sigma j,\sigma i)$。在两个不同标签组成的对 $\{i,j\}$ 中，设有 $r$ 对标签都不动、$(i,j)$ 与 $(j,i)$ 两格却互换，又有 $t$ 对标签互换、这两格却都不动。逐格核对即得

   $$
   \lvert\operatorname{Fix}(\pi)\rvert \;=\; \lvert\operatorname{Fix}(\sigma)\rvert^2 - 2r + 2t .
   $$

   算进 $r$ 的对使 $\pi$ 互换 $(i,j)$ 与 $(j,i)$，算进 $t$ 的对使 $\pi$ 互换 $(i,i)$ 与 $(j,j)$。因此只要 $\pi$ 不把任何两格互换，特别是只要有一个奇数 $k$ 使 $\pi^k = 1$，就有 $r = t = 0$，平方律成立。偶数次幂不行：在上面的旋转之后再互换 $21$ 与 $42$ 两格，$\pi$ 仍与同一个 $\sigma$ 兼容，却成了六阶，$r = 1$，只剩 $0$ 与 $63$ 两格不动。一般地，标签不少于两个时，条件 $\pi^N = 1$ 能保证平方律，当且仅当 $N$ 为奇数；$N$ 为偶数时，让标签全不动、只互换一对格 $(i,j)$ 与 $(j,i)$ 就是反例。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4ff3da55693295fb78563091a0f62060e008ce79/experiments/quantum-geometry/ch38-structure-theorems/fixed-cell-square-rule.md)

::: {.viz src="quaternary-quantum-binary-decoherence-sandbox" preset="now42-antipode21-poles" height="500"}
双极 `Now = 42 (222₄)` 与对径 `21 (111₄)` 满足 $42 \oplus 21 = 63$，也是 GHZ 态仅有的两座非零相干桥（§38.27.3 `NUM` / `MODEL`）。拖动琥珀圆环增大去相干强度 $\lambda$，两桥缩为原来的 $1-\lambda$ 倍，$\lambda = 1/2$ 时纯度为 $5/8$。用图下的“全屏打开”可比较逐轴捏合的两种结果。GHZ 态的两桥在第一轴捏合完成时就归零，纯度依次为 $1\to 1/2\to 1/2\to 1/2$。均匀相干态 $J_8/8$ 的非零格依次为 $64\to 32\to 16\to 8$，纯度为 $1\to 1/2\to 1/4\to 1/8$。
:::

2. **`u64` 位交织解包硬件指令与生物遗传 `4³ = 64` 密码子对比神经二进制脉冲的跨领域对照（`手工推导` / `NUM` + `MODEL`）**：
   - **现代 `u64` 硅片的四进制—二进制常数步解织**：在[§38.20](ch38-s20-u64-processor-octarcon64-four-mode-alu-isomorphism.md)的 `Octarcon-64` 整数架构（配 [`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound) 四进制 $4^{N+1}$ 深度标尺）中，任一三位数四进制莫顿地址 $w \in \{0,\dots,63\}$ 可由常数步无分支位抽取（或 `x86-64 BMI2` 并行位提取指令 `PEXT(w, 0x15)` 与 `PEXT(w, 0x2A)`）同步拆出过去二进制坐标 $P \in \{0,\dots,7\}$ 与未来二进制坐标 $G \in \{0,\dots,7\}$，跃迁商 $Q = G \oplus P \in \{0,\dots,7\}$ 归零当且仅当标号 $w$ 落入二进制主对角索引核；
   - **分子遗传四进制字母表与宏观神经二进制脉冲的结构呼应（严格标为 `MODEL`）**：在跨尺度信息载体对照中，微观分子遗传密码采用四碱基四进制字母表 $\{\mathtt{U/T, C, A, G}\}$（基数 `4`），三联体恰好张成一座 **`4³ = 64` 密码子空间**（注：真实标准核糖体翻译通过多对一简并划分，将 `61` 枚有义输入密码子与 `3` 枚输入终止密码子 `UAA, UAG, UGA`［三者合入同一终止纤维］映为 `20` 类标准氨基酸加 `1` 类共享翻译终止输出共 `20 + 1 = 21` 类表型等价类，并非映为 $2^3 = 8$ 二进制码；一旦显式给定该 `64 → 21` 读出映射，其纤维常值目标函数便满足 [`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition) 的一般划分拓扑连续商分解判据，文献事实封存见 [@rem-ch38-base4-decoh-epistemic-boundary]）；而负责宏观远距抗噪通信的神经轴突动作电位，则通过跨膜阈值将连续电位硬化为全或无的 **`2` 进制脉冲序列 $\{0, 1\}$**，直观映照“微观高密度四进制编码 vs 宏观抗退相干二进制传输”的工程分工。

| 逐轴去相干阶数 $m$ | 混合数基形态 | 活跃态总数 $N(m)$ | 存活副对角桥数 | 均匀态纯度 $\operatorname{Tr}(\boldsymbol{\rho}_{(m)}^2)$ | 纯度亏损线性熵 $S_\Omega(m)$ | 物理与信息几何语义 |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **$m = 0$** | $4^3$（全四进制） | **`64`**（$6\text{ bits}$） | **`56`** | $1$ | $0$ | 三维完整量子时空（含 `Now = 42 = 222₄`） |
| **$m = 1$** | $4^2 \times 2^1$ | **`32`**（$5\text{ bits}$） | **`24`** | $\frac{1}{2}$ | $\frac{1}{2}$ | 一轴落锁定义，正交二维平面保持量子相干 |
| **$m = 2$** | $4^1 \times 2^2$ | **`16`**（$4\text{ bits}$） | **`8`** | $\frac{1}{4}$ | $\frac{3}{4}$ | 两轴落锁定义，仅剩单轴一维量子隧穿通道 |
| **$m = 3$** | $2^3$（全二进制） | **`8`**（$3\text{ bits}$） | **`0`** | $\frac{1}{8} = \varepsilon_{\mathrm{self}}$ | $\frac{7}{8}$ | 三维相对论经典时空实核（全对角去相干完成） |

::: {.viz src="quaternary-quantum-binary-decoherence-sandbox" preset="pinching-idempotence-stabilizer" height="500"}
拖动琥珀圆环，观察均匀相干态的两遍稳定子平均（§38.27.2 / §38.27.3 `LEAN ✓` / `NUM`）。第一遍结束时，56 座副对角相干桥全部归零，8 个紫色对角格保持不变。第二遍原样保留这一结果，体现 $\mathcal{P}^2 = \mathcal{P}$。用图下的“全屏打开”可选择单次捏合或半强度去相干。后者每次把桥的幅度减半，8 次后仍有初始值的 $1/256$。
:::

---

## 38.27.4 四进制—二进制去相干商余模型与四层认识论封账 {#sec-ch38-27-4}

我们将上述双端莫顿位级双射、三重等价去相干定义与逐轴混合数基阶梯正式封装为模型定义，并给出零浮点对账单、开放问题与四层认识论封账：

::: {.definition #def-ch38-quaternary-quantum-binary-decoherence-model title="四进制量子时空与二进制经典去相干定义的商余同构五元模型（MODEL）"}
**四进制量子—二进制经典去相干商余模型**定义为五元组 $\mathfrak{R}_{4 \twoheadrightarrow 2} := \bigl(\Omega_{64}^{(4)},\, \tau_{\mathrm{CNOT}},\, \mathcal{D}_{\mathrm{decoh}},\, \mathcal{L}_{4\to 2},\, \Pi_{\mathrm{SWAR}}\bigr)$（将数基 `4 → 2` 诠释为量子时空向经典相对论时空的去相干投影及硅片—生物跨尺度对照标为 **`MODEL`**，底层有限域、矩阵、整除与位运算恒等式标为 **`手工推导` / `NUM`** 并锚定于 [@thm-ch38-base4-decoh-omega-axiom-free-anchors]–[@thm-ch38-base4-decoh-pauli-pinching-divider-walsh-anchors]）：

1. **原始莫顿四进制双端指标载体 $\Omega_{64}^{(4)}$**：由式（38.27.1），$W_4(G, P) = \sum_{k=0}^2 (2g_k + p_k)4^k$ 将 `64` 对有序指标 $(G, P) \in \{0,\dots,7\}^2$（标定 $8 \times 8$ 世界算符的 `64` 枚基算符单元 $\lvert G\rangle\langle P\rvert$）双射映上 $\{0,1,2,3\}_4^3$（对应整数标号 $\{0,\dots,63\}$），`8` 个经典对角指标槽（$G = P$）占 $\{0_4, 3_4\}^3$，`56` 个副对角相干桥指标槽（$G \neq P$）含 $\{1_4, 2_4\}$，反主对角纯跃迁极点标号为 `42 = 222₄` 与 `21 = 111₄`；
2. **逐轴可逆 `CNOT` 跃迁商桥 $\tau_{\mathrm{CNOT}}$**：将 $(g_k, p_k)$ 可逆重标为 $\tilde{q}_k = 2(g_k \oplus p_k) + p_k \in \{0,1,2,3\}$，使整数综合征 $S_{\mathrm{Morton}}(w) = (w \oplus (w \gg 1)) \mathbin{\&} 21$ 的零测试 $S_{\mathrm{Morton}}(w) = 0$ 等价于 $\forall k \in \{0,1,2\},\; \tilde{q}_k \in \{0, 1\}$；
3. **三重等价对角去相干选择切刀 $\mathcal{D}_{\mathrm{decoh}}$**：由式（38.27.2），在每轴 $\tilde{q}_k$ 坐标上，$\mathbb{F}_4$ 的弗罗贝尼乌斯不动相对域迹核 $z(\tilde{q}_k)^2 + z(\tilde{q}_k) = 0$、泡利 $\mathbf{Z}$-指针超选择 $[\mathbf{O}_{\tilde{q}_k}, \mathbf{Z}] = 0$ 与除基数 `2` 零商条件 $\tilde{q}_k \div 2 = 0$ 逐轴等价；三轴全称合取（$\forall k \in \{0,1,2\},\; \tilde{q}_k \div 2 = 0$）选出 `8` 态二进制对角索引核 $\{0, 1\}^3$（以余数 $\tilde{q}_k \bmod 2 = p_k$ 标定对角保留位），而其补集——至少一轴含非零商（$\exists k \in \{0,1,2\},\; \tilde{q}_k \div 2 = 1$）——恰含被全三轴线性计算基捏合置零的 `56` 个副对角基元；
4. **混合数基去相干阶梯 $\mathcal{L}_{4\to 2}$**：由式（38.27.3），$m = 0,1,2,3$ 轴去相干依次给出活跃态数 $[64, 32, 16, 8]$、副对角桥数 $[56, 24, 8, 0]$、均匀态纯度 $[1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}]$ 与线性熵 $[0, \frac{1}{2}, \frac{3}{4}, \frac{7}{8}]$；
5. **`u64` 并行位解织算子 $\Pi_{\mathrm{SWAR}}$**：在单枚无符号整数上以偶奇位掩码 `0x15 = 21` 与 `0x2A = 42` 常数拍分离过去二进制余核 $P$、未来目标位 $G$ 与跃迁综合征 $Q = G \oplus P$。
:::

::: {.example #ex-ch38-base4-to-base2-decoherence-exact-audit title="莫顿双端双射、CNOT 除 2 商余等价、泡利辛对易与混合数基阶梯零浮点核验账本"}
我们对 $\Omega_{64}$ 上的莫顿整数编码双射、对角槽位综合征筛选、跃迁商位三重等价与混合数基纯度阶梯作零浮点手工复核（`手工推导` / `NUM`）：

1. **莫顿编码与综合征核验**：$W_4(7, 0) = 2\cdot 1 + 4(2\cdot 1) + 16(2\cdot 1) = 2 + 8 + 32 = \mathbf{42}$（$\mathtt{222}_4 = \mathtt{101010}_2$），$(42 \oplus 21) \mathbin{\&} 21 = 63 \mathbin{\&} 21 = 21 \neq 0$；$W_4(5, 5) = 3 + 0 + 48 = \mathbf{51}$（$\mathtt{303}_4 = \mathtt{110011}_2$），$(51 \oplus 25) \mathbin{\&} 21 = 42 \mathbin{\&} 21 = 0$；
2. **三重定义与除 `2` 商余表**：对 $q \in \{0_4, 3_4, 1_4, 2_4\}$，`CNOT` 映为 $\tilde{q} \in \{0, 1, 3, 2\}$；除以 `2` 依次得 $(\mathbf{Q}, \mathbf{R}) = (0,0), (0,1), (1,1), (1,0)$，仅前两者商为 `0`，对应 $\mathbb{F}_4$ 迹 $0, 0, 1, 1$ 与泡利基 $\{\mathbf{I}, \mathbf{Z}, \mathbf{Y}, \mathbf{X}\}$ 中仅 $\{\mathbf{I}, \mathbf{Z}\}$ 与 $\mathbf{Z}$ 对易；
3. **混合数基均匀态纯度与线性熵核验**：对 $\boldsymbol{\rho}_0 = \frac{1}{8}\mathbf{J}_8$，左起 $m = 0,1,2,3$ 根高位轴（$k \in \{3-m,\dots,2\}$）捏合后 $\boldsymbol{\rho}_{(m)} = \frac{1}{8}(\mathbf{I}_{2^m} \otimes \mathbf{J}_{2^{3-m}})$ 由 $2^m$ 个宽度为 $8, 4, 2, 1$ 的连续对角全 $\frac{1}{8}$ 方块组成，非零元总数为 $64, 32, 16, 8$，故 $\operatorname{Tr}(\boldsymbol{\rho}_{(m)}^2) = N(m) \times (\frac{1}{8})^2 = \frac{64}{64}, \frac{32}{64}, \frac{16}{64}, \frac{8}{64} = 1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}$，亏损熵依次为 $0, \frac{1}{2}, \frac{3}{4}, \frac{7}{8}$。

| 对账项目 | 检验域与算子 | 精确输出见证 | 核验状态 |
| :--- | :--- | :--- | :---: |
| **莫顿双端位双射** | $(G, P) \in \{0,\dots,7\}^2 \mapsto W_4(G,P)$ | $64$ 态双射；$S_{\mathrm{Morton}}(w) = 0$ 恰含 $8$ 态 $\{0,3,12,15,48,51,60,63\}$；$W_4(7,0)=42$ | 精确通过 |
| **`CNOT` 三重定义合一** | $q \in \{0_4,1_4,2_4,3_4\} \mapsto \tilde{q} = 2(g\oplus p)+p$ | $z^2+z=0 \iff [\mathbf{O}_{\tilde{q}},\mathbf{Z}]=0 \iff \tilde{q}\div 2=0 \iff \tilde{q}\in\{0,1\}$ | 精确通过 |
| **混合数基去相干阶梯** | $m \in \{0,1,2,3\}$ 轴对角捏合 $\boldsymbol{\rho}_0 = \frac{1}{8}\mathbf{J}_8$ | 态数 `[64,32,16,8]`；桥数 `[56,24,8,0]`；$S_\Omega = [0, \frac{1}{2}, \frac{3}{4}, \frac{7}{8}]$ | 精确通过 |
:::

::: {.problem #prob-ch38-quaternary-hardware-and-biological-decoherence title="室温多值四进制 CMOS／自旋逻辑抗噪阈值与生理环境下核酸碱基对量子相干寿命实验标定（开放问题）"}
本节建立的四进制—二进制去相干商余模型 $\mathfrak{R}_{4 \twoheadrightarrow 2}$（`MODEL`）诚实指向两项横跨计算机体系结构与量子生物物理的开放问题（`OPEN`，并参见 [@prob-ch38-multiscale-vacuum-energy-and-continuum-renormalization] 与 [@prob-ch34-single-outcome-realization]）：

1. **原生四值（Base-4）物理互连与存储器件在热噪声下的能量—延迟—容错临界点**：虽然双比特打包在逻辑上与四进制无损同构，但四电平（如 `PAM4`、多铁自旋或四态超导相位）物理电路在亚伏特电源电压下的信噪比裕度缩窄与纠错开销，在何种工艺节点与互连尺度上能够净胜二进制 CMOS 逻辑？
2. **室温水合生理环境中核酸四碱基氢键质子隧穿的退相干时间尺度与突变率定量贡献**：在真实细胞温度与水分子高频碰撞热浴下，DNA／RNA 四碱基对的量子相干叠加寿命（飞秒至皮秒量级）究竟在多大定量比例上参与稀有互变异构体自发点突变，仍需超快二维光谱与同位素动力学实验给出严格界定。
:::

::: {.remark #rem-ch38-base4-decoh-epistemic-boundary title="莫顿编码、环境诱导超选择、稳定子辛几何、霍列沃界、遗传密码子简并表与四层认识论封账"}
本节严格执行全书四层认识论契约（第 3 款所列外部物理学、信息论、硬件与分子生物学文献均未在本书形式化，且跨领域并读严格限定为结构模型对照）：

1. **Lean 4 机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch38-base4-decoh-omega-axiom-free-anchors] 的 `8` 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，`declarations[<gid>].axioms = []`）与 [@thm-ch38-base4-decoh-pauli-pinching-divider-walsh-anchors] 的 `14` 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`；其中 [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) 与 [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass) 证明于 $2 \times 2$ `QubitMatrix`，[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count) 在 `Compatible π σ` 与 $\pi^3 = 1$ 前提下成立，[`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound) 在 $0 < d$、$0 < p$ 与 $\operatorname{quarterDepth}(c, d, p, q) \le N$ 三项前提下成立）严格覆盖其各自陈述的几何、泡利反对易、未读投影、二进制整除、不动格平方、沃尔什退相干、兰道尔收支与划分商分解定理；
2. **零浮点精确位级与矩阵对账账本（`手工推导` / `NUM`）**：莫顿四进制映射 $W_4(G,P)$ 的 $64$ 态双射、对角槽位综合征 $S_{\mathrm{Morton}}(w) = 0$ 的 $8$ 态筛出、`CNOT` 跃迁商位 $\tilde{q}_k$ 上 $\mathbb{F}_4$ 相对域迹核、泡利对易与除 $2$ 零商的三重等价，以及混合数基阶梯 $[64, 32, 16, 8]$ 均由精确整数与有理算术逐项核实；
3. **外部经典科学文献归属（文献结果，未在本书形式化）**：多维位交织空间填充索引见 G. M. Morton（1966）*A Computer Oriented Geodetic Data Base and a New Technique in File Sequencing*；环境诱导超选择（Einselection）与指针基退相干理论见 W. H. Zurek（1981, *Phys. Rev. D* 24, 1516; 2003, *Rev. Mod. Phys.* 75, 715）；泡利群在 $\mathbb{F}_2^{2n} / \mathbb{F}_4^n$ 上的辛稳定子表示见 D. Gottesman（1997, Caltech PhD thesis）与 A. R. Calderbank, E. M. Rains, P. W. Shor & N. J. A. Sloane（1998, *IEEE Trans. Inf. Theory* 44, 1369）；单量子比特经典可提取信息上界（`1 bit`）与共享纠缠超密编码（`2 bits`）见 A. S. Holevo（1973, *Probl. Peredachi Inf.* 9, 3）与 C. H. Bennett & S. J. Wiesner（1992, *Phys. Rev. Lett.* 69, 2881）；并行位抽取指令 `PEXT` 见 Intel *Architecture Instruction Set Extensions Programming Reference*（BMI2）；遗传密码的三联体读码与首例密码指认（多聚尿苷酸对应苯丙氨酸）见 F. H. C. Crick, L. Barnett, S. Brenner & R. J. Watts-Tobin（1961, *Nature* 192, 1227）与 M. W. Nirenberg & J. H. Matthaei（1961, *PNAS* 47, 1588），四碱基三联体 `4³ = 64` 遗传密码子（`61` 枚有义密码子与合入 `1` 类翻译终止输出的 `3` 枚终止密码子）向 `20 + 1 = 21` 类表型输出的简并翻译全表于其后数年由实验补全，综述见 C. T. Caskey & P. Leder（2014, *PNAS* 111, 5758），神经轴突全或无动作电位传导模型见 A. L. Hodgkin & A. F. Huxley（1952, *J. Physiol.* 117, 500）；
4. **结构同构模型与开放前沿（`MODEL` / `OPEN`）**：将 `4` 进制与 `2` 进制界定为量子时空与经典去相干定义的本体数基公理及遗传密码子—神经脉冲跨尺度类比（[@def-ch38-quaternary-quantum-binary-decoherence-model]）严格属 **`MODEL`** 启发式结构综合（不主张核糖体翻译执行量子退相干，亦不把 `64 → 21`［`20` 类氨基酸加 `1` 类共享终止输出］简并密码子划分等同于 `64 → 8` 对角捏合）；多值硬件热噪极限与生理核酸相干寿命实验标定严格保持红色 **`OPEN`**（[@prob-ch38-quaternary-hardware-and-biological-decoherence]）。
:::

---

**在本书 `MODEL` 图景下，把数基直接对齐到时空本体之后，量子与经典之间再无神秘鸿沟：完整的三维时空本是一座四进制双端交响厅（$4^3 = 64$），每一格标号都同时编码着从何处来与向何处去的双端位；而我们日用常行的二进制经典世界（$2^3 = 8$），不过是在四进制厅堂里立下一道“只保留与指针可交换、经 `CNOT` 重标后除 `2` 零商的对角槽位”的去相干定义——非零跃迁商所标定的 `56` 座量子相干桥在未去相干时撑开干涉万象，在开放测量中则经环境纠缠折叠为不可逆流淌的热力学时间！**

至此，我们把量子时空与经典相对论时空的边界蒸馏为一条位级精确的 `4 → 2` 去相干数基公理。那么，当观察者站在丢失了四进制跃迁位的静态二进制结果平面上时，“顺向推导（计算）”与“设 `[X = 一个新结构]`（证明）”为何会裂开天壤之别？那个在最终结论里消失不见的 `X` 究竟从何而来，为什么连续统与希尔伯特空间彻底粉碎了线性“遍历”幻觉？让我们在下一节 **[§38.28 计算（无切推导）与证明（设 `[X = 新结构]`）、新结构 X 的首一阻碍商与正交补生成、遍历幻觉的零测度破产与被二进制投影抹除的四进制时间](ch38-s28-computation-vs-proof-quotient-origin-of-x-and-lost-quaternary-time.md)** 中揭晓答案！

::: {.viz src="quaternary-quantum-binary-decoherence-sandbox" height="620"}
完整实验室（`OMEGA//BASE4-DECOH`，§38.27 `MODEL` 表征）：在三维交互舞台上串联全部五张渐进实验卡（`morton-base4-alphabet`、`frobenius-f4-decoherence`、`div2-quotient-remainder`、`now42-antipode21-poles`、`pinching-idempotence-stabilizer`），零浮点精确核验 `8 / 56 / 64` 莫顿位同构、单拍综合征 `((w ^ (w >> 1)) & 21) == 0`、$\mathbb{F}_4$ 弗罗贝尼乌斯 `8` 不动格与 `28` 共轭对、除 `2` 八块分箱与希尔伯特—施密特勾股质量、反主对角双极 `42 / 21` 与逐轴阶梯 $64 \to 32 \to 16 \to 8$ 以及完备捏合幂等律 $\mathcal{P}^2 = \mathcal{P}$；双透镜原地切换，琥珀专用于当前激活控件与 `#stageHandle`，红色严格限于未决 `OPEN` 边界（[@prob-ch38-quaternary-hardware-and-biological-decoherence]）。
:::
