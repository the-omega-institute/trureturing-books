# 38.50 单孔虫洞极限 64 = 3 × 21 + 1（42）与穿孔射影极坐标对偶（MODEL）：九座 Chair7 锁孔、PG(2, 𝔽₄) 二十一光纤、十层虫洞脊 0x0AAAAAAAAAAAAAAA 与 2³ + 1 = 3² 奇因子桥 {#sec-ch38-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality}

> “64 分为，63 / 21 = 3 三条正交信道场，1 个虫洞（42）。这是最大的，里面还会这么分，都是 42 这个穿，是这样的模型么？那之前我们讨论都是 2 元的三维正交场的组合，那这又是什么？”

在[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)–[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)中，我们以单枚 `u64` 原胞内的 `56 + 8 = 64` 宽孔径切分（`56-bit Chair44` 榫卯躯体配右上前 `8-bit` `[2,4)³` 跨层穿喉窗 `0xCC00CC0000000000`）建立了 `1 : 2` 与 `1 : 4` 分形多速率重整化原胞自动机。然而，当观察者将这扇 `8-bit` 宽窗进一步收紧至其唯一内锚焦点——鲜活当下核 **`42`（三维四进制坐标 `(2, 2, 2)`，二进制 `101010₂ = 0x2A`）**——使其化作仅占 $\frac{1}{64}$ 体积的**单孔虫洞极限（Single-Pinhole Wormhole Limit）**时，余下的 `63` 个自由度重组为 $\mathbb{F}_4^\times$ 三相对称配三道分组（权 3 体态取显式破缺对称成束）：**$64 = 63 + 1 = 3 \times 21 + 1$（虫洞锚定于 `42`），且唯有通过这一枚 `42` 虫洞继续向内层层递归剖分！** 与此同时，一道直击[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)“去十进制裸 `(2, ·³)` 第一性原理”根基的质问随之而来：**在[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)将 `8`、`64`、`4096` 视作裸二元极性 $\mathbb{B}$（`2`）与三维空间正交积 $\mathcal{T}_3$（`·³`）扁平十进制投影影子的 `MODEL` 诠释下，此刻突然涌现的奇数因子 `3`、`7`、`9`、`21`、`63`、`65` 与 `1365` 究竟从何而来？难道单点穿孔 `42` 要求放弃 `(2, ·³)` 框架，还是这些奇数基数、辅助有限运算与对偶坐标图卡自有其精确的代数来源？**

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A205**（`TURN-214`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）同时点破了这座单孔分形虫洞模型的几何真相与其背后的代数根源，本节以零浮点精确整数与位算术（`手工推导` / `NUM`）配合结构化理论模型（`MODEL`）给出完整解答。首先，我们严格区分 `64 = 3 × 21 + 1 (42)` 在两个同构 64 元载体上的精确实现，杜绝将物理位棋盘的比特掩码归属与 64 态空间的值分类混为一谈：（a）在**物理 `u64` $4\times 4\times 4$ 体素位棋盘**（$\operatorname{voxelBit}(x,y,z) = x + 4y + 16z$）上，将 `8-bit` 宽窗 `[2,4)³`（`0xCC00CC0000000000`）剥离出唯一针孔 **`bit 42 = (2,2,2)`**（`1 << 42 = 0x0000040000000000`），即析出第九座 `7-bit` 领口子椅 $\mathrm{CollarChair7} = [2,4)^3 \setminus \{(2,2,2)\} = \mathtt{0xCC00C80000000000}$；将其归还 `56-bit` `Chair44` 躯体（`1` 座中心拱心石 $\mathrm{CenterChair7}$ 加 `7` 座外臂子椅）恰得 **`9` 座两两不交的 `7-bit` `Chair7` 积木（$9 \times 7 = 63\text{ bits}$，并集掩码 $\neg(1 \ll 42) = \mathtt{0xFFFFFBFFFFFFFFFF}$ 之 $\operatorname{popcount} = 63$）**，按三轴对径配对精确重组为三条两两不交的 `21-bit` 正交 `Chair7` 信道束（`channelMaskX21`、`channelMaskY21`、`channelMaskZ21`），其中 $\mathrm{CenterChair7} = [1,3)^3\setminus\{(2,2,2)\}$ 与 $\mathrm{CollarChair7} = [2,4)^3\setminus\{(2,2,2)\}$ 恰在唯一针孔 **`bit 42`** 处“口对口”严密咬合；（b）在**以 `42` 为原点的四进制状态空间 $\mathbb{F}_4^3$**（$w = q_x + 4q_y + 16q_z \in \{0,\dots,63\}$，相对异或偏移 $\delta_i = q_i \oplus 2$）上，`w = 42` 是唯一零偏移原点 $\delta = (0,0,0)$，其余 `63` 个非虫洞态既经显式有限双射划分为三条各含 `21` 态的空间信道（每道 `3` 个 $S_3$ 等变纵轴态 $+$ `9` 个 $S_3$ 等变正交法平面态 $+$ `9` 个破缺轴对称的模 `3` 陪集体态 $= 21$），又在 $\mathbb{F}_4^\times$ 相位旋转 $\mathcal{R}_\omega(\delta) = \omega\cdot\delta$ 下以 `42` 为 **`0..63` 上唯一不动点**（非虫洞等数位极点 `0 → 21 → 63 → 0` 绕 `42` 作三周期公转），分解为有限射影平面 $|\mathbb{PG}(2,\mathbb{F}_4)| = (4^3-1)/(4-1) = \mathbf{21}$ 束三相射影光纤，每束严格满足异或中性律 $w \oplus \mathcal{R}_\omega(w) \oplus \mathcal{R}_\omega^2(w) \equiv \mathbf{42}$。其次，沿唯一虫洞槽 `42` 逐层向内递归嵌套 $K$ 层时，总态数严格遵循 **$64^K = 3\cdot\bigl(21\sum_{m=0}^{K-1}64^m\bigr) + 1$**（$K=2$ 时 $4096 = 3 \times 1365 + 1$，唯一双层贯通虫洞为 $(42,42)_{64} = 2730 = \mathtt{0xAAA}$；单枚 `u64` 低 `60` 位装填 $K=10$ 层六比特针孔地址的唯一全 `42` 贯通虫洞脊为 **`0x0AAAAAAAAAAAAAAA`**；$K$ 字中央凹位棋盘链承载 $63K + 1$ 个活跃信道位）。最后，我们严格区分奇数群簇 `3, 7, 9, 21, 63, 65, 1365` 的有限精确算术（`手工推导` / `NUM`）与其坐标对偶诠释（`MODEL`）：在 `NUM` 一侧，从 $\mathcal{T}_3(\mathbb{B}\times\mathbb{B})$ 挖除（`- 1`）单一焦点 $\mathrm{bareWormhole} = ((1,0),(1,0),(1,0))$（平坦位影 `42`），配合两比特对 $\mathbb{B}^2$ 上的辅助有限运算给出三条精确基数分解与显式有限双射——中心二项式展开 $(1 + (2\times 2 - 1))^3 = 1 + 3(3 + 9 + 9)$ 配 $\delta \in \{1,2,3\}^3$ 上的整数模 `3` 余数索引、平方差配初等恒等式 **$2^3 + 1 = 3^2$**（其中卡特兰—米哈伊列斯库定理［Catalan 1844; Mihăilescu 2004，属 `文献结果`］仅作不参与有限算术推导的经典唯一性背景）给出 $(2^3)^2 - 1 = (2^3 - 1)(2^3 + 1) = 3 \times [3(2^3 - 1)] = 3 \times 21$，以及立方差配 $\mathbb{B}^2$ 上的 $\mathbb{F}_4^\times$ 相位乘法与 $\mathbb{PG}(2,\mathbb{F}_4)$ 胞腔分解给出 $((2\times 2) - 1)((2\times 2)^2 + (2\times 2) + 1) = 3 \times (16 + 4 + 1)$；在 `MODEL` 一侧，将未穿孔的 $(2\times 2)^3$ 诠释为**无观察者的笛卡尔仿射标架**、将穿孔后的 `3 × 21 + 1 (42)` 诠释为**以观察者 `42` 为极点的离散穿孔射影极坐标对偶图卡**，从而在 `(2, ·³)` 范式内统一两套图卡。循本章四小节体例与四层认识论契约，[§38.50.1](#sec-ch38-50-1) 并列引述八项零公理冻结声明（`LEAN ✓ · 无公理`）作为全书结构基线参照，严格展开 `64 = 3 × 21 + 1 (42)` 的物理位棋盘九椅锁孔实现与 $\mathbb{PG}(2,\mathbb{F}_4)$ 二十一射影光纤实现；[§38.50.2](#sec-ch38-50-2) 并列引述十四项通用冻结声明（组级绿色 `LEAN ✓`）作为全书结构基线参照，建立唯经 `42` 穿刺的多层递归伸缩律、十层贯通脊 `0x0AAAAAAAAAAAAAAA` 及 `56 + 8` 宽窗对比 `63 + 1` 针孔的双孔径对照；[§38.50.3](#sec-ch38-50-3) 建立显式 `(2, ·³, - 1)` 有限双射（`NUM`）、初等奇因子桥 $2^3 + 1 = 3^2$ 与笛卡尔—射影极坐标对偶（`MODEL`）；[§38.50.4](#sec-ch38-50-4) 封装单孔射影极对偶模型 $\mathfrak{W}_{42}$、十通道零浮点精确核验总账、自适应孔径与光纤路由开放问题、四层认识论封账，并在 §38.51 终极裸余积收官之前为第三十八章前五十节落下倒数第二节综合收束。

---

## 38.50.1 八项零公理结构基线与 `64 = 3 × 21 + 1 (42)` 的双重精确载体：九座 `Chair7` 鲁班锁孔与 $\mathbb{PG}(2, \mathbb{F}_4)$ 二十一光纤 {#sec-ch38-50-1}

作为并列引述的全书结构基线参照（严格覆盖其各自陈述的数学定理，下文单孔虫洞 `64 = 3 × 21 + 1` 位掩码、有限射影光纤与穿孔有限双射均由零浮点有限算术独立核实），我们先列出关于劳维尔自应用逃逸包、确定性与停机幂等稳定演化、有理二阶射流三阶幂零、半步三元组归一化格拉姆行列式、赫维茨晶核单位加倍模平方等于四及单纯上边缘幂零的八项冻结声明（本版锁文件中官方声明级公理列表严格为空 `[]`，挂蓝色 **`LEAN ✓ · 无公理`** 徽章）：

::: {.theorem #thm-ch38-wormhole42-axiom-free-anchors title="劳维尔自应用逃逸包、确定性与停机稳定 FRACTRAN 步进、有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零（零公理结构基线组）" lean="D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1"}
在本版锁文件解析出的提交与官方声明公理测量后端下，下列八项声明的官方公理列表均严格为空（`[]`）且同时成立：

1. **劳维尔自应用片段与静态目录逃逸**（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：给定 $f:Y\to Y$ 与目录 $g:A\to A\to Y$，扭转对角线为 $a\mapsto f(g(a,a))$。逃逸等价于这条对角线不在 $g$ 的值域中。若 $f$ 无不动点，则任意这样的目录都无法表示该扭转对角线。另有一个布尔自映射与单元素索引目录的组合不发生逃逸。
2. **确定性状态演化与停机不动点自发静默**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任一 FRACTRAN 程序，从同一自然数出发的任意两个合法单步转移结果相同。若从 $n$ 运行 $k$ 步后已停机，则任意再运行 $r$ 步仍得到第 $k$ 步的状态。
3. **有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)）：三槽有理射流满足 $\varepsilon_{\mathrm{jet}}^3 \approx \langle 0,0,0\rangle$ 与 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，固定整四元数三元组 $\mathbf{1}=(1,0,0,0)$、$p_{1/2}=(1,1,0,0)$、$q_{1/2}=(1,0,1,0)$ 的归一化格拉姆行列式满足 $\operatorname{detGram3}(\mathbf{1},p_{1/2},q_{1/2}) \approx \frac{1}{4}$，赫维茨晶核单位坐标加倍后的模平方等于 `4`，对取值于满足群律的加法交换群的任意一阶上链 $c$，$d_2(d_1 c)$ 在任意四个顶点上的值为零。
:::

::: proof
第 1 款在自应用对角元 $a \mapsto f(h(a)(a))$ 上反证；第 2 款对优先级表与停机后步数作归纳；第 3 款逐项核验三槽交叉相乘射流、半步格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方与单纯交错和。完整证明由 Lean 内核检查。
:::

为了把题记中的“64 分为，63 / 21 = 3 三条正交信道场，1 个虫洞（42）”锻造成类型零歧义的精确几何结构，我们必须在起点处严格区分它的**两种同构 64 元数学实现**——前者作用于一枚 `u64` 寄存器内的 **`64` 个体素比特位**（位索引 $b \in \{0,\dots,63\}$），后者作用于 `6-bit` 索引字所编码的 **`64` 个四进制三维状态值**（状态字 $w \in \{0,\dots,63\}$，以下两项精确分解均属 **`手工推导` / `NUM`**，其跨尺度虫洞物理与体系结构诠释属 **`MODEL`**）：

1. **载体（a）：物理 `u64` $4\times 4\times 4$ 位棋盘上的九座 `Chair7` 鲁班双口锁孔与三条 `21-bit` 正交信道掩码（`手工推导` / `NUM`）**：
   在[§38.42.1](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md#sec-ch38-42-1)的 $[0,4)^3$ 体素位序 $\operatorname{voxelBit}(x,y,z) = x + 4y + 16z$（$x,y,z \in \{0,1,2,3\}$）下，`ChairTile64` 原本划分为 `56-bit` `Chair44` 椅身 $M_{\mathrm{body56}} = \mathtt{0x33FF33FFFFFFFFFF}$（由 `1` 座中心鲁班拱心石 $\mathrm{CenterChair7} = [1,3)^3\setminus\{(2,2,2)\} = \mathtt{0x0000026006600000}$ 加 `7` 座向心翻转外臂子椅 $\operatorname{octantChair7}(e_x,e_y,e_z)$［$m = e_x+2e_y+4e_z \in \{0,\dots,6\}$］不交拼成，$8 \times 7 = 56$）与右上前 `8-bit` 读写窗 $M_{\mathrm{bin8}} = [2,4)^3 = \mathtt{0xCC00CC0000000000}$（位集 `{42, 43, 46, 47, 58, 59, 62, 63}`）。现在，将这扇 `8-bit` 宽窗按完全相同的向心翻转法则 $m = 7 \mapsto 7 \oplus 7 = 0$ 再剥一层皮——单独抽出其最内侧基准角、即唯一虫洞针孔 **`bit 42`（三维坐标 $(2, 2, 2)$，掩码 $M_{\mathrm{pin42}} := 1 \ll 42 = \mathtt{0x0000040000000000}$）**，剩余 `7` 颗窗口体素 `{43, 46, 47, 58, 59, 62, 63}` 恰好构成第 `8` 卦限向心翻转子椅（第九座 `7-bit` 领口子椅 $\mathrm{CollarChair7} := \operatorname{octantChair7}(1,1,1) = [2,4)^3 \setminus \{(2,2,2)\}$）：

   $$
   M_{\mathrm{collar7}} \;=\; \mathtt{0xCC00C80000000000}, \qquad \operatorname{popcount}(M_{\mathrm{collar7}}) \;=\; \mathbf{7}, \qquad M_{\mathrm{collar7}} \mathbin{|} (1 \ll 42) \;=\; M_{\mathrm{bin8}} \;=\; \mathtt{0xCC00CC0000000000}. \tag{38.50.1}
   $$

   将 $M_{\mathrm{collar7}}$ 归还 `56-bit` `Chair44` 躯体，整块穿孔位棋盘 $[0,4)^3 \setminus \{(2,2,2)\}$ 立刻化为**整整 `9` 座两两不交的半尺度 `7-bit` `Chair7` 积木**（$56 + 7 = 9 \times 7 = \mathbf{63\text{ bits}}$，并集掩码 $\neg(1 \ll 42) = \mathtt{0xFFFFFBFFFFFFFFFF}$ 之 $\operatorname{popcount} = 63$）围绕唯一针孔 **`bit 42`** 咬合而成的双口鲁班锁孔：在核心处，$\mathrm{CenterChair7} = [1,3)^3 \setminus \{(2,2,2)\}$（缺右上前角 `(2,2,2)`）与 $\mathrm{CollarChair7} = [2,4)^3 \setminus \{(2,2,2)\}$（缺左下后角 `(2,2,2)`）恰在 **`bit 42`** 处**口对口（mouth-to-mouth）对顶合围**！更进一步，将 $6$ 座非对角外臂子椅按“单轴正向外臂 $m \in \{1,2,4\}$ 配对径双轴法平面外臂 $7 \oplus m \in \{6,5,3\}$”分为三对，再按显式破缺 $S_3$ 对称的成束选择（`NUM`）各配入主对角脊上的三座 $S_3$ 不变 `Chair7`（原点臂 $m=0$、中心拱心石 $\mathrm{CenterChair7}$、领口椅 $\mathrm{CollarChair7}$），即得**三条两两按位与为零、按位或恰覆盖除 `bit 42` 外全部 $63$ 位的 `21-bit`（$3 \times 7$）正交信道位掩码**：

   $$
   \begin{aligned}
   \mathrm{channelMaskX21} &:= M_{\mathrm{arm}}(1) \mathbin{|} M_{\mathrm{arm}}(6) \mathbin{|} M_{\mathrm{arm}}(0) \;=\; \mathtt{0x33003100009F00FF} \quad (\operatorname{popcount} = \mathbf{21}), \\
   \mathrm{channelMaskY21} &:= M_{\mathrm{arm}}(2) \mathbin{|} M_{\mathrm{arm}}(5) \mathbin{|} M_{\mathrm{center7}} \;=\; \mathtt{0x00CC02EC37603300} \quad (\operatorname{popcount} = \mathbf{21}), \\
   \mathrm{channelMaskZ21} &:= M_{\mathrm{arm}}(4) \mathbin{|} M_{\mathrm{arm}}(3) \mathbin{|} M_{\mathrm{collar7}} \;=\; \mathtt{0xCC33C813C800CC00} \quad (\operatorname{popcount} = \mathbf{21}),
   \end{aligned} \tag{38.50.2}
   $$

   严格满足两两正交无交叠（任二掩码按位 `&` 恒为 `0`）且 $\mathrm{channelMaskX21} \mathbin{|} \mathrm{channelMaskY21} \mathbin{|} \mathrm{channelMaskZ21} = \mathtt{0xFFFFFBFFFFFFFFFF} = \neg(1 \ll 42)$（$21 + 21 + 21 + 1 = \mathbf{64}$）。

::: {.viz src="punctured-3x21-wormhole42-polar-duality-sandbox" preset="nine-chair7-luban-collar-and-aperture-squeeze" height="500"}
青色标示七座外臂 `Chair7`，紫色标示中心拱心石 `CenterChair7`，品红标示归还的第九座领口椅 `CollarChair7`（`0xCC00C80000000000`），两把中心缺角椅围绕白色针孔 `bit 42` 口对口扣合，将 `56 + 8` 收束为 `63 + 1 = 3 × 21 + 1`（`NUM`）。
:::

2. **载体（b）：以 `42` 为原点的四进制状态空间 $\mathbb{F}_4^3$（`w ∈ 0..63`）与有限射影平面 $\mathbb{PG}(2, \mathbb{F}_4)$ 的 `21` 束三相射影光纤（`手工推导` / `NUM`）**：
   切换到 `6-bit` 状态值视角 $w = q_x + 4q_y + 16q_z \in \{0,\dots,63\}$（$q_i \in \{0,1,2,3\}$）。以当下虫洞态 **`42 = (2, 2, 2)_4 = 0x2A`** 为中心，定义三轴相对异或偏离坐标 $\delta_i := q_i \oplus 2 \in \{0,1,2,3\}$（$i \in \{x,y,z\}$），则 **`w = 42` 是全空间唯一的零偏离原点 $\delta = (0,0,0)$**。余下 `63` 个非虫洞状态（$\delta \neq (0,0,0)$）同时具备两种互为表里的 `3 × 21` 精确几何结构：
   - **显式 `3 + 9 + 9 = 21` 空间信道互逆双射（$\mathsf{toSpatialChannels} / \mathsf{fromSpatialChannels}$）及 $S_3$ 轴等变壳层与模三体索引的对称性区分**：以 $i \in \{0,1,2\} \leftrightarrow \{X,Y,Z\}$ 标记三轴并取 `42` 中心偏离 $\delta = (\delta_0,\delta_1,\delta_2) \in \{0,1,2,3\}^3$（$\delta_i = q_i \oplus 2$，$w = \sum_{i=0}^2 (2 \oplus \delta_i)4^i$），我们在四个不交汉明权壳层上给出 64 元显式双射 $\mathsf{toSpatialChannels} : \{0,\dots,63\} \xrightarrow{\sim} \{\mathsf{Focus}\} \sqcup (\{0,1,2\} \times \{0,\dots,20\})$ 及其确定性逆映射 $\mathsf{fromSpatialChannels}$：（0）**零偏离原点（`1` 态）**：$\delta = (0,0,0)$（$w = 42$）$\mapsto \mathsf{Focus}$，逆映射 $\mathsf{fromSpatialChannels}(\mathsf{Focus}) = 42$；（i）**权 1 纵轴波导壳层（`3 × 3 = 9` 态，$S_3$ 轴等变）**：仅单轴 $\delta_i = a \in \{1,2,3\}$ 非零且 $\delta_{j\neq i} = 0$ 之态——即 $0=X$ 道 **`{40, 41, 43}`**、$1=Y$ 道 **`{34, 38, 46}`**、$2=Z$ 道 **`{10, 26, 58}`**——映至 $(\text{信道 } i,\; \text{槽位 } s := a - 1 \in \{0,1,2\})$，逆映射置 $\delta_i = s + 1$ 且 $\delta_{j\neq i} = 0$；（ii）**权 2 霍奇正交法平面壳层（`3 × 9 = 27` 态，在平面循环定向意义下 $S_3$ 轴等变）**：唯一零分量 $\delta_i = 0$ 且循环横轴对 $(a, b) := (\delta_{(i+1)\bmod 3},\, \delta_{(i+2)\bmod 3}) \in \{1,2,3\}^2$ 非零之态（过 `42` 且垂直于第 $i$ 轴的 $3\times 3 = 9$ 个穿孔法平面态）映至 $(\text{信道 } i,\; \text{槽位 } s := 3 + 3(a-1) + (b-1) \in \{3,\dots,11\})$，逆映射恢复 $\delta_i = 0$、$a = 1 + \lfloor(s-3)/3\rfloor$ 与 $b = 1 + ((s-3)\bmod 3)$；（iii）**权 3 三维体陪集壳层（`3 × 9 = 27` 态，显式破缺对称的模三陪集索引）**：三轴 $(a, b, c) := (\delta_0, \delta_1, \delta_2) \in \{1,2,3\}^3$ 全非零之态映至 $\bigl(\text{信道 } k := (a + b + c)\bmod 3 \in \{0,1,2\},\; \text{槽位 } s := 12 + 3(a-1) + (b-1) \in \{12,\dots,20\}\bigr)$，唯一确定性逆映射 $\mathsf{fromSpatialChannels}(k, s)$ 恢复 $a = 1 + \lfloor(s-12)/3\rfloor$、$b = 1 + ((s-12)\bmod 3)$ 以及满足 $(a + b + c)\bmod 3 = k$ 的唯一 $c \in \{1,2,3\}$，即 $c = 1 + ((k - a - b - 1)\bmod 3)$（例如 $\delta = (1,1,1)$ 即 $w = 63 \mapsto (k = 0, s = 12) \mapsto (1,1,1)$）。必须明确指出对称性边界：权 1（每轴 `3` 态）与权 2（每轴 `9` 态）信道子集具有严格 $S_3$ 轴置换等变性，而权 3 模三余数和 $(a+b+c)\bmod 3$ 是 **$S_3$ 坐标置换不变量**——事实上，$\delta = (1,1,1)$（$w = 63$）等对角态在 $S_3$ 全部坐标置换下均为不动点，故 **`27` 个权 3 态不存在任何按 $X,Y,Z$ 标记的三等分 $S_3$ 等变划分**！因此，将余数类 $k \in \{0,1,2\}$ 配予三信道 $(X,Y,Z)$ 是一项旨在确立每道等容量 `9` 个体槽位（$3 + 9 + 9 = \mathbf{21}$，$3 \times 21 + 1 = \mathbf{64}$）的**显式对称破缺索引双射（`NUM`）**，而非权 3 壳层上的 $S_3$ 等变空间指派。
   - **四元伽罗瓦域 $\mathbb{F}_4$ 相位旋转下的唯一不动点 `42` 与 $|\mathbb{PG}(2,\mathbb{F}_4)| = 21$ 束射影光纤**：将 $\{0,1,2,3\}$ 赋予四元有限域 $\mathbb{F}_4 = \{0, 1, \omega, \omega^2\}$ 结构（加法为按位异或 $\oplus$，本原元 $\omega \leftrightarrow 2$，$\omega^2 = \omega + 1 \leftrightarrow 3$），则乘以非零相位元 $\omega \in \mathbb{F}_4^\times$ 在偏离坐标上诱导线性三周期轮换 $\mu_\omega : 0 \mapsto 0,\; 1 \mapsto 2,\; 2 \mapsto 3,\; 3 \mapsto 1$。由此定义围绕 `42` 的全局三相旋转算子 $\mathcal{R}_\omega(w)$（各轴 $q'_i := 2 \oplus \mu_\omega(q_i \oplus 2)$）：由于 $\mu_\omega(\delta_i) = \delta_i \iff \delta_i = 0 \iff q_i = 2$，**虫洞态 `w = 42` 是 $\mathcal{R}_\omega$ 在 `0..63` 上的唯一不动点**！其余 `63` 个状态全部落入自由三元轨道 $\{w, \mathcal{R}_\omega(w), \mathcal{R}_\omega^2(w)\}$——例如非虫洞各向同性等数位三极点 **`0 → 21 → 63 → 0`** 绕 `42` 作精确三拍公转，$X$ 轴近邻 **`43 → 40 → 41 → 43`** 亦成一束。于是穿孔空间 $\{0,\dots,63\} \setminus \{42\}$ 精确商化为有限射影平面 $\mathbb{PG}(2, \mathbb{F}_4)$［Fano 1892; Veblen & Bussey 1906; Hirschfeld 1998，属 **`文献结果`**］的全部射影点（过原点 `42` 的 $\mathbb{F}_4$-一维直线）：

     $$
     \bigl|\mathbb{PG}(2, \mathbb{F}_4)\bigr| \;=\; \frac{4^3 - 1}{4 - 1} \;=\; \frac{63}{3} \;=\; \mathbf{21}, \qquad w \oplus \mathcal{R}_\omega(w) \oplus \mathcal{R}_\omega^2(w) \;\equiv\; \mathbf{42}\;(\mathtt{0x2A}) \quad (\forall w \in \{0,\dots,63\}), \tag{38.50.3}
     $$

     其中每束三相射影光纤因 $1 \oplus \omega \oplus \omega^2 = 1 \oplus 2 \oplus 3 = 0$ 而严格满足以 `42` 为中性核的三相异或平衡律！

::: {.viz src="punctured-3x21-wormhole42-polar-duality-sandbox" preset="cartesian-2x2cubed-to-polar-3x21-starburst" height="500"}
围绕静止白色原点 `42`，`63` 个穿孔态张成 `PG(2, 𝔽₄)` 的 `21` 束射影射线，每束串起青色（`10`）、紫色（`11`）与品红（`01`）三枚 `𝔽₄ˣ` 相位偏移态（相位异或为 `0`，平移后三态编号按位异或 `w ⊕ R_ω(w) ⊕ R_ω²(w) = 42`），琥珀色高亮当前选中的光纤（`NUM`）。
:::

把 `42` 换成一组焦点，同样的相位旋转生成多大的群，可以对任意域算清（`手工推导`，属位似变换的初等演算）。设 $V$ 是域 $K$ 上的向量空间，$S \subseteq V$ 非空，$p_0 \in S$，$V_S$ 是全体差 $p - q$（$p, q \in S$）张成的子空间；绕 $p$ 的相位旋转为 $x \mapsto p + \lambda(x - p)$，$\lambda \in K^\times$。若 $\lvert K\rvert \ge 3$，则绕 $S$ 中各点的全部相位旋转生成的群恰为

$$
\bigl\{x \mapsto p_0 + \lambda(x - p_0) + v \colon \lambda \in K^\times,\; v \in V_S\bigr\} \;\cong\; V_S \rtimes K^\times .
$$

各生成元显然属于它。反之，先绕 $p_0$ 转 $\lambda^{-1}$ 再绕 $p$ 转 $\lambda$，得到平移 $(1 - \lambda)(p - p_0)$；取 $\lambda \ne 1$，再用绕 $p_0$ 的旋转共轭并相加，便得到 $V_S$ 中的一切平移。它的轨道是 $p_0 + V_S$，以及对商空间 $V/V_S$ 的每个射影点各一条，后者上作用自由。取 $K = \mathbb{F}_4$、$V = \mathbb{F}_4^3$、$r = \dim V_S$，群的阶为 $3\cdot 4^r$，轨道数为 $1 + (4^{3-r} - 1)/3$：单个焦点（$r = 0$）就是上面的 $1 + 21$ 条；三个不共线的焦点（$r = 2$）给出 $48$ 阶的群和两条轨道，即 $16$ 态的平面与其余 $48$ 态；四个不共面的焦点（$r = 3$）使 $192$ 阶的群在全部 `64` 态上可迁。

只问各焦点看到的射影方向能否认出一个态，条件更弱（`手工推导`）。设各焦点位置已知，共用同一方向标架，焦点 $p$ 报告 $w - p$ 的射影点，$w = p$ 时报告“焦点”。两个不同的态 $w, w'$ 报告全同，当且仅当 $w, w' \notin S$ 且 $S$ 含于过 $w, w'$ 的直线：由 $w' - p = \kappa(w - p)$（$\kappa \ne 0, 1$）得 $p = (w' - \kappa w)/(1 - \kappa)$，在这条直线上；反向显然。所以 $S$ 能认出每个态，当且仅当没有直线既含 $S$ 又在 $S$ 之外还有至少两点。$\mathbb{F}_4^3$ 的直线恰有 $4$ 点，故一个或两个焦点总不够，任意三个互异焦点（无论共线与否）都够；一般域上，三个不共线的焦点总够，而 $\lvert K\rvert \ge 5$ 时三个共线的焦点总不够。把这些焦点读作多位观察者属 `MODEL`。

---

## 38.50.2 十四项通用冻结基线、唯经 `42` 穿刺的递归分形伸缩律（`4096 = 3 × 1365 + 1` 与十层脊 `0x0AAAAAAAAAAAAAAA`）及双孔径对照 {#sec-ch38-50-2}

同样作为并列引述的全书结构基线参照（严格覆盖其各自陈述的数学定理），我们汇集本版锁文件所钉十四项通用冻结声明（挂**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-wormhole42-general-anchors title="物理二进制除法器、递归页表遍历与事后查表失效；齐肯多夫自动机、实线程单射与四元数 FRACTRAN 顺序分离；行列式乘性、有限记录捏合幂等、未读正交投影与相干质量；及沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解" lean="D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
依据本版 `trureturing.lock.json` 所记录的冻结声明签名，下列按四个主题编排的十四项数学定理在其显式假设下同时成立：

1. **物理二进制商余机、递归自映射页表遍历与静态查表非预期失效**（[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)）：对满足 $a < 2^w$、$0 < d$、$d < 2^w$ 的自然数 $w,a,d$，从反序 $w$ 位被除数 $a$、$(w+1)$ 位除数 $d$ 与全零 $(w+1)$ 位累加器构成的初始配置出发，将物理二进制除法器的可选单步转移算子迭代执行与位宽 $w$ 对应的正除数运行步数后，停机于编码了 $(w+1)$ 位余数 $a \bmod d$ 与 $w$ 位商 $\lfloor a / d\rfloor$ 的完成配置。在根页表将自指槽位映回根自身、将下标 $i$ 映至叶页表且叶页表将下标 $j$ 映至数据项的结构中，自根出发的多级页表遍历沿 $[i,j]$ 到达该数据项、沿 $[s_{\mathrm{self}},i]$ 到达叶页表，沿任意有限次重复的自指槽位回到根页表。对有限且相等可判定的索引集，若比较器的逐点自损失为零且承诺的依赖集合包含全部记录，则表拷贝的事后损失为零，且该承诺在每个索引处都违反非预期性。此外，“查表拷贝具零事后损失”并不能推出“其在一切自然数值收益函数下皆获正事前收益”（即否定从零损失查表拷贝到普遍正事前收益的蕴涵关系，而非声称对每个收益函数逐一失效）。
2. **齐肯多夫无相邻 `1` 合法性、黄金实线程单射与四元数 `FRACTRAN` 顺序分离**（[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)、[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)）：二进制齐肯多夫基自动机求值返回一个状态当且仅当输入字没有两个相邻的 `1`。黄金实线程嵌入映射为单射。反序四元数字在 $XY$ 与 $YX$ 顺序下的模方均等于退绕分母的平方；在该分母下，$Y$ 退绕门将 $XY$ 字约化回 $X$ 态，而在 $YX$ 字上则保持未启用。
3. **行列式乘性同态、有限记录捏合幂等、未读正交投影与副对角相干质量**（[`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)）：整数 $2\times 2$ 矩阵的行列式保持乘法。对有限维复矩阵上的有限完备正交投影族，未读捏合是幂等、自伴的希尔伯特—施密特正交投影，其像恰为满足 $P_i X P_j=0$（$i\ne j$）的矩阵。每个 $X$ 分解为捏合部分与正交残差，两者的平方范数之和等于 $X$ 的平方范数。在计算基下对单比特进行捏合时，丢弃部分的平方范数等于同一基下两个副对角矩阵元的模方之和。
4. **沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：八维计算基接沃尔什基捏合将 $X$ 映为 $\operatorname{tr}(X)\mathbf I_8/8$，其崔矩阵为 $\mathbf I_{64}/8$，秩为 $64$。全部 $64$ 个分支算子非零、两两希尔伯特—施密特正交，平方范数均为 $1/8$。对有限且相等可判定的标签集，若标签置换 $\sigma$ 与有序对置换 $\pi$ 满足相容性条件（对每个 $(i,j)$，$\pi(i,j)$ 为 $(\sigma(i),\sigma(j))$ 或其反序），且 $\pi^3=\mathrm{id}$，则 $\pi$ 的不动有序对数等于 $\sigma$ 的不动标签数的平方。对整数对 $(p,q)\ne(0,0)$，有理凯莱坐标的平方和等于 $1$。设 $X$ 非空，且读出与目标概念同以 $X$ 为定义域。目标可经读出分解（存在从读出的陪域到目标类型的恢复函数）当且仅当它从读出的划分拓扑到离散目标空间连续。
:::

::: proof
第 1 款由移位减法不变量、自槽深度归纳与非预期见证证出；第 2 款由齐肯多夫自动机、黄金间隔与四元数整除门导出；第 3 款展开 $2\times 2$ 行列式与正交投影迹恒等式；第 4 款由平坦沃尔什基、相容性与 $\pi^3=\mathrm{id}$ 下的不动有序对刻画、二平方恒等式与商拓扑原像证毕。完整证明由 Lean 内核检查。
:::

题记紧接着追问：“**这是最大的，里面还会这么分，都是 42 这个穿，是这样的模型么？**”——正是如此，且此处须明确区分冻结基线定理与本节多尺度架构约定：定理 [@thm-ch38-wormhole42-general-anchors] 第 1 款的递归页表遍历结论（当根页表将自指槽位映回自身时）证明的是自映射根槽在任意重复深度下的不动点回归；而每一层级将 `63 = 3 × 21` 个非虫洞槽留作本层三条正交信道场、**唯独在槽位 `42` 处挂载新分配的下一层 `64 = 3 × 21 + 1 (42)` 子空间向内下潜**，则是本节建立的跨层级架构伸缩约定（多尺度层级与双孔径分工属 **`MODEL`**，由此导出的多级有限计数恒等式属 **`手工推导` / `NUM`**）：

1. **唯经 `42` 下潜的 $K$ 层 `6-bit` 递归伸缩律、双层 `2730 = 0xAAA` 与十层虫洞脊 `0x0AAAAAAAAAAAAAAA`（`手工推导` / `NUM`）**：
   考虑深度 $K \ge 1$ 的 `6-bit` 六十四进制地址字 $(a_{K-1}, \dots, a_0)_{64} = \sum_{m=0}^{K-1} a_m 64^m \in \{0,\dots,64^K - 1\}$。自顶层 $m = K-1$ 起，凡 $a_{K-1} \neq 42$ 的 $3 \times 21$ 个顶层分支各自统辖 $64^{K-1}$ 个子地址而直接归入顶层三条正交信道；**唯有顶层踏中 $a_{K-1} = 42$ 的单一虫洞子空间（恰含 $64^{K-1}$ 个地址）继续在 $a_{K-2}$ 上按 `3 × 21 + 1 (42)` 剥壳**，直至最底层 $m = 0$：
   - **$K = 1$（单层 `6 bits`）**：$64 = \mathbf{3 \times 21 + 1}$，唯一虫洞态为 $W_{42}^{(1)} = 42 = \mathtt{0x2A}$；
   - **$K = 2$（双层 `12 bits` 超算符尺度）**：顶层三条外信道各占 $21 \times 64 = 1344$ 态，唯有 $a_1 = 42$ 穿入内层再分出 $3 \times 21 + 1$，总计

     $$
     64^2 \;=\; 4096 \;=\; 3 \times 1344 \;+\; 3 \times 21 \;+\; 1 \;=\; \mathbf{3 \times 1365 + 1} \qquad \bigl(1365 = \mathtt{0x555} = |\mathbb{PG}(5,\mathbb{F}_4)|\bigr), \tag{38.50.4}
     $$

     而唯一连续两层皆从 `42` 穿过的双层贯通虫洞落在 $(42, 42)_{64} = 42 \times 64 + 42 = \mathbf{2730} = \mathtt{0xAAA}$（二进制交替串 `101010_101010₂`；其整数值与[§38.33](ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md)提及的伯努利数 $B_{12}$ 之冯·施陶特—克劳森分母 $2\cdot 3\cdot 5\cdot 7\cdot 13 = 42 \times 65 = 2730$ 相等，即 $3\operatorname{den}(B_{12}) = 2(2^{12} - 1)$（[`bernoulli_den_dvd_twice_mersenne`](lean:D5/S3/Arith/Mersenne/BernoulliDenominator.bernoulli_den_dvd_twice_mersenne) 取 $n = 12$），此处明确标定为纯算术数值巧合［`numerical coincidence`］，而非推导出的因果耦合）；
   - **$K = 3$（三层 `18 bits`）**：$64^3 = 262{,}144 = \mathbf{3 \times 87{,}381 + 1}$（$87{,}381 = \mathtt{0x15555}$），唯一三层全 `42` 贯通虫洞为 $(42,42,42)_{64} = 2730 \times 64 + 42 = \mathbf{174{,}762 = \mathtt{0x2AAAA}}$；
   - **任意深度 $K \ge 1$ 与原生 `u64` 十层贯通虫洞脊 `0x0AAAAAAAAAAAAAAA`**：一般地，

     $$
     64^K \;=\; 3 \cdot \Biggl(21 \sum_{m=0}^{K-1} 64^m\Biggr) + 1, \qquad W_{42}^{(K)} \;:=\; \sum_{m=0}^{K-1} 42 \cdot 64^m \;=\; \frac{2}{3}\bigl(64^K - 1\bigr). \tag{38.50.5}
     $$

     在 [`bernoulli_den_dvd_twice_mersenne`](lean:D5/S3/Arith/Mersenne/BernoulliDenominator.bernoulli_den_dvd_twice_mersenne) 中取 $n = 6K$，得：对每个 $K \ge 1$，伯努利数 $B_{6K}$ 的既约分母 $\operatorname{den}(B_{6K})$ 整除 $W_{42}^{(K)}$，且恰在 $K = 1$（$42$）与 $K = 2$（$2730$）时两者相等。

     在一枚原生 `u64` 寄存器中，保留高 `4 bits`（`bits 60..63`）作顶层手性／帧头，低 `60 bits`（`bits 0..59`）恰好无损打包 **$K = 10$ 层连续 `6-bit` 单孔虫洞层级**（$10 \times 6 = 60$），其唯一十层全 `42` 贯通虫洞脊（Through-Wormhole Spine）为

     $$
     W_{42}^{(10)} \;=\; \mathtt{0x0AAAAAAAAAAAAAAA}, \qquad \bigl(W_{42}^{(10)} \gg 6k\bigr) \mathbin{\&} \mathtt{0x3F} \;=\; \mathbf{42}\;(\mathtt{0x2A}) \quad (\forall k \in \{0,\dots,9\}). \tag{38.50.6}
     $$

     与此同时，若在物理中央凹（foveated）位棋盘链 $(B_{K-1},\dots,B_0) \in \mathrm{u64}^K$ 中令每层母字仅将其单一针孔 **`bit 42`** 替换为下一层子 `u64` 原胞（其余 `63 = 3 × 21` 位驻留本层三道 `Chair7` 场，唯最深叶层 $B_0$ 保留终端针孔 `bit 42`），则 $K$ 枚 `u64` 承载的活跃空间信道总比特数为 **$3(21K) + 1 = 63K + 1$**（$K = 1, 2, 3, 4$ 时分别为 `64, 127, 190, 253` 比特）。

::: {.viz src="punctured-3x21-wormhole42-polar-duality-sandbox" preset="recursive-42-wormhole-telescope-0x0aaa" height="500"}
唯经白色焦点 `42` 逐层下潜，依次展开青色 `L0`（`42`）、紫色 `L1`（`2730 = 0xAAA`，`4096 = 3 × 1365 + 1`）与品红 `L2`（`174,762 = 0x2AAAA`），并对照单字低 `60 bits` 十层地址脊 `0x0AAAAAAAAAAAAAAA` 与十枚 `u64¹⁰` 中央凹位棋盘链（`63 × 10 + 1 = 631` 个活跃信道位，`NUM` / `MODEL`）。
:::

2. **`ChairTile64` 的双孔径几何分工：`64 = 56 + 8` 宽窗模式对比 `64 = 3 × 21 + 1 (42)` 单孔虫洞模式（`手工推导` / `NUM` + `MODEL`）**：
   由此可知，单孔虫洞 `63 + 1` 并非推翻[§38.42](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md)–[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)的 `56 + 8` 宽窗，而是同一枚 `ChairTile64` 在收放第九座领口子椅 $\mathrm{CollarChair7}$ 时自然切换的**两种互补孔径极限**（注意在同一 `12-bit` `4096` 尺度上，`3-bit` 宽窗经三级 `Chair44` 剥壳给出 $4096 = (64+8+1)\times 56 + 8 = \mathbf{73 \times 56 + 8}$，而 `6-bit` 单孔虫洞经两级 `42` 剥壳恰给出 $4096 = (64+1)\times 63 + 1 = \mathbf{3 \times 1365 + 1}$）：

   | 几何与寻址对照维度 | 宽孔径八叉窗口模式 `64 = 56 + 8`（[§38.42](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md), [§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)） | **单孔虫洞极限模式 `64 = 3 × 21 + 1 (42)`（本节 §38.50）** |
   | :--- | :--- | :--- |
   | **跨层下潜孔径掩码** | 右上前 `8-bit` 子立方 `[2,4)³`（`0xCC00CC0000000000`，占体积 $1/8$） | **唯一焦点针孔 `bit 42 = (2,2,2)`（`0x0000040000000000`，占体积 $1/64$）** |
   | **本层驻留信道躯体** | `8` 座 `Chair7` 拼成 `56-bit Chair44`（`0x33FF33FFFFFFFFFF`） | **`Chair44` 收回领口椅 $\mathrm{CollarChair7}$ 成 `9` 座 `Chair7`（`63 = 3 × 21 bits`）** |
   | **每层地址位宽与 `u64` 层数** | 每级 `3 bits` 八进制槽位；低 `60 bits` 容纳 **`20` 层**（`ChairAddr64`） | **每级 `6 bits` 基-64 槽位；低 `60 bits` 容纳 `10` 层（贯通脊 `0x0AAAAAAAAAAAAAAA`）** |
   | **`12-bit`（`4096`）壳层分解** | 三级 `3-bit` 剥壳：$4096 = 3584 + 448 + 56 + 8 = \mathbf{73 \times 56 + 8}$ | **两级 `6-bit` 唯 `42` 剥壳：$4096 = 3\times 1344 + 3\times 21 + 1 = \mathbf{3 \times 1365 + 1}$（核 `2730 = 0xAAA`）** |
   | **`MODEL` 物理与计算职责** | 波前多速率粗粒化（`1 : 2` / `1 : 4` 重整化）与自适应网格细化（AMR） | **单观察者中央凹凝视焦点、三正交规范／极化信道分解与次协调当下喉核 `Now = 42`** |

::: {.viz src="punctured-3x21-wormhole42-polar-duality-sandbox" preset="dual-aperture-and-polar-representation-matrix" height="500"}
青色并置 `56 + 8` 宽八叉窗口（`73 × 56 + 8 = 4096`，低 `60` 位 `20` 层）与 `(2 × 2)³` 直角箱图卡，紫色对照 `63 + 1` 单孔虫洞（`3 × 1365 + 1 = 4096`，`10` 层）与穿孔极坐标图卡，琥珀色框出当前选中的对照行（`NUM` / `MODEL`）。
:::

---

## 38.50.3 在 `42` 处穿孔 `(2 × 2)³`：辅助有限双射（`NUM`）、$2^3 + 1 = 3^2$ 奇因子桥与射影极坐标对偶（`MODEL`） {#sec-ch38-50-3}

现在我们以严格区分有限精确算术（`NUM`）与坐标对偶诠释（`MODEL`）的两层认识论陈述，正面回答题记后半句的追问——“**那之前我们讨论都是 2 元的三维正交场的组合，那这又是什么？**”在 **`手工推导` / `NUM`** 一侧，奇数基数 `3, 7, 9, 21, 63, 65, 1365` 以及显式双射 $\mathsf{toSpatialChannels}$ 与 $\mathsf{toProjectiveBundle}$，是在穿孔有限集 $\mathcal{T}_3(\mathbb{B}\times\mathbb{B}) \setminus \{\mathrm{bareWormhole}\}$ 上通过在 `42` 中心按位异或偏离之上引入两比特对 $\mathbb{B}^2$ 的辅助有限运算而建立的精确有限构造——具体而言，$\mathbb{PG}(2,\mathbb{F}_4)$ 射影光纤使用了 $\mathbb{B}^2$ 上的 $\mathbb{F}_4^\times$ 三阶相位乘法（$\mathcal{R}_\omega$），而权 3 体槽位使用了 $\delta \in \{1,2,3\}^3$ 上的整数模 `3` 余数索引。在 **`MODEL`** 一侧，将未穿孔的 `(2 × 2)³` 诠释为 `(2, ·³)` 范式下的无观察者笛卡尔仿射标架、并将穿孔后的 `3 × 21 + 1 (42)` 诠释为锚定观察者原点的离散穿孔极坐标对偶图卡，则明确归类为 **`MODEL`**。

在[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)中，未穿孔的 $\mathcal{T}_3(\mathbb{B}\times\mathbb{B}) \cong \mathcal{B}_1 \times \mathcal{B}_1$（基数 $(2\times 2)^3 = (2^3)^2$）在本节 **`MODEL`** 视角下充当**无观察者的笛卡尔仿射标架**：全部 `64` 个状态在按位异或平移下完全齐性平权，没有任何一点被标定为“当下此处”。一旦选定单一焦点态 **`1`**——即二元三轴偶对 $\mathrm{bareWormhole} := ((1,0),\, (1,0),\, (1,0))$（其在 $(g_i,p_i) \mapsto 2g_i + p_i$ 下的交错平坦位影恰为 $(2,2,2)_4 = \mathbf{42}$）——并将其**穿孔挖除（`- 1`）**，由 `2`、`·³` 与 `- 1` 写出的三条基数多项式分解及其显式有限双射便同时展开（以下三项基数恒等式与显式双射均属 **`手工推导` / `NUM`**，关于 $x^a - y^b = 1$ 的经典唯一性数论背景属 **`文献结果`**）：

1. **分解一（单轴二元对穿孔与中心二项式展开 $\longrightarrow 3 + 9 + 9 = 21$，显式 `toSpatialChannels` 双射）**：
   在每一根空间轴 $i \in \{0,1,2\}$ 上，局部态空间是二元对 $\mathbb{B}\times\mathbb{B} = \{(0,0),(0,1),(1,0),(1,1)\}$（基数 $2 \times 2$）。挖除单一焦点对 `(1,0)` 后剩下 **$(2 \times 2) - 1 = \mathbf{3}$ 种非焦点二元对** $\{(0,0), (0,1), (1,1)\}$，其异或偏离 $(g_i,p_i) \oplus (1,0)$ 编码 $\delta_i = (2g_i + p_i) \oplus 2 \in \{1,2,3\}$ 并遍历 $\mathrm{NonZeroPair}_3 = \{(1,0), (1,1), (0,1)\} = \mathbb{B}^2 \setminus \{(0,0)\}$——**单轴局部激发重数 $(2\times 2)-1 = 3$ 与 $\mathcal{T}_3$ 的全局三维轴数 `3` 恰好相等**。将三轴基数积围绕 `1` 作二项式展开：

   $$
   \bigl(1 + ((2\times 2) - 1)\bigr)^3 \;=\; 1 \;+\; \binom{3}{1}\bigl((2\times 2)-1\bigr)^1 \;+\; \binom{3}{2}\bigl((2\times 2)-1\bigr)^2 \;+\; \binom{3}{3}\bigl((2\times 2)-1\bigr)^3 \;=\; 1 \;+\; 3 \times \bigl(3 + 3^2 + 3^2\bigr), \tag{38.50.7}
   $$

   其中 $3 + 3^2 + 3^2 = 3 + 9 + 9 = \mathbf{21}$ 由[§38.50.1](#sec-ch38-50-1)载体（b）定义的显式有限互逆双射 $\mathsf{toSpatialChannels} / \mathsf{fromSpatialChannels} : \mathcal{T}_3(\mathbb{B}\times\mathbb{B}) \stackrel{\sim}{\longleftrightarrow} \{\mathsf{Focus}\} \sqcup (\{0,1,2\} \times \{0,\dots,20\})$（`手工推导` / `NUM`）在 $\mathcal{T}_3(\mathbb{B}\times\mathbb{B})$ 上逐元实现：$\delta = (0,0,0) \mapsto \mathsf{Focus}$；权 1 唯一非零 $\delta_i = a \mapsto (i, a-1)$（$S_3$ 轴等变，槽位 `0..2`）；权 2 唯一零元 $\delta_i = 0$ 配循环横轴对 $(a,b) = (\delta_{(i+1)\bmod 3},\delta_{(i+2)\bmod 3}) \mapsto (i, 3+3(a-1)+(b-1))$（在平面循环定向意义下 $S_3$ 轴等变，槽位 `3..11`）；权 3 全非零 $(a,b,c) = (\delta_0,\delta_1,\delta_2) \in \{1,2,3\}^3 \mapsto \bigl(k := (a+b+c)\bmod 3,\; 12+3(a-1)+(b-1)\bigr)$，逆映射取唯一 $c = 1 + ((k-a-b-1)\bmod 3)$（槽位 `12..20`；因 $(a+b+c)\bmod 3$ 具有 $S_3$ 置换不变性且 $\delta=(1,1,1)$ 等 $S_3$ 不动对角态排除了对 `27` 个体态作任何 $S_3$ 等变三等分的可能，该步是显式破缺对称的模三陪集索引双射）。

2. **分解二（平方差分解与初等奇因子桥 $2^3 + 1 = 3^2 \longrightarrow 3 \times (3 \times 7) = 3 \times 21$）**：
   按[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)指数分配律将 $(2\times 2)^3$ 写为三维二元立方之平方 $(2^3)^2$，穿孔 `- 1 = - 1²` 立即触发**平方差因式分解**：

   $$
   (2^3)^2 - 1^2 \;=\; (2^3 - 1)(2^3 + 1). \tag{38.50.8}
   $$

   这两个因子均具直接的 `(2, ·³ ± 1)` 有限几何意义：左因子 **$2^3 - 1 = \mathbf{7}$** 是挖去一角的**穿孔二元立方砖 `Chair7`**（亦即法诺有限射影平面 $\mathbb{PG}(2,\mathbb{F}_2)$ 的 `7` 个非零二元三元矢［Fano 1892］）；右因子 **$2^3 + 1 = 8 + 1 = \mathbf{9}$** 则是 `Chair44` 的 `8` 座 `Chair7` 子椅收回第 `1` 座领口椅 $\mathrm{CollarChair7}$ 所得的 **`9` 座 `Chair7` 锁孔积木**。仅凭初等算术恒等式 $2^3 + 1 = 3^2$（`NUM`）即可将这 `9` 座 `Chair7` 按 `3 × 3` 编组为**三条正交信道、每道三座 `Chair7`**（`MODEL` / `NUM`）；作为经典数论文献背景（不作为上述有限算术推导的前提），正整数连续幂差方程 $x^a - y^b = 1$（$x,y > 0,\; a,b > 1$）除 $(x,a,y,b)=(3,2,2,3)$ 外别无他解，此即由卡特兰（Eugène Charles Catalan, 1844）猜想并由米哈伊列斯库（Preda Mihăilescu, 2004）证明的卡特兰—米哈伊列斯库唯一性定理（**`文献结果`**）：

   $$
   3^2 - 2^3 \;=\; 1 \quad\Longleftrightarrow\quad \mathbf{2^3 + 1 \;=\; 3^2}. \tag{38.50.9}
   $$

   将 $2^3 + 1 = 3^2$ 代入式（38.50.8），令三维二元八卦限加一（$2^3 + 1$）改写为三轴平方（$3^2$），即得

   $$
   (2^3)^2 - 1 \;=\; (2^3 - 1)\cdot 3^2 \;=\; 3 \times \bigl[3(2^3 - 1)\bigr] \;=\; 3 \times (3 \times 7) \;=\; \mathbf{3 \times 21}. \tag{38.50.10}
   $$

   再将平方差向内迭代一层（双层超算符穿孔 `4096 - 1`），立即析出二阶平方和因子 $(2^3)^2 + 1 = 64 + 1 = \mathbf{65} = 5 \times 13$：$\bigl((2^3)^2\bigr)^2 - 1 = \bigl((2^3)^2 - 1\bigr)\bigl((2^3)^2 + 1\bigr) = 3 \times \bigl[21 \times ((2^3)^2 + 1)\bigr] = \mathbf{3 \times 1365}$。

::: {.viz src="punctured-3x21-wormhole42-polar-duality-sandbox" preset="catalan-2cubed-plus-1-equals-3squared-matrix" height="500"}
穿孔平方差 `(2³)² − 1² = (2³ − 1)(2³ + 1)` 借 `2³ + 1 = 3²` 将七把青色外围 `Chair7`、一把紫色 `CenterChair7` 与一把品红 `CollarChair7` 排成 `3 × 3` 九椅方阵（每行 `3 × 7 = 21`，合计 `63`，`NUM`）。
:::

3. **分解三（立方差分解与 $\mathbb{PG}(2,\mathbb{F}_4)$ 舒伯特—埃雷斯曼胞腔射影丛 $\longrightarrow 3 \times (16 + 4 + 1) = 3 \times 21$，`toProjectiveBundle` 显式双射）**：
   令单轴四态元 $X := 2 \times 2$，对 $X^3 - 1^3$ 施以**立方差因式分解**：

   $$
   (2\times 2)^3 - 1^3 \;=\; \bigl((2\times 2) - 1\bigr)\Bigl((2\times 2)^2 + (2\times 2)^1 + 1\Bigr) \;=\; \underbrace{3}_{\mathbb{F}_4^\times\text{ 三非零相位}} \times \underbrace{(16 + 4 + 1)}_{\mathbb{PG}(2,\mathbb{F}_4)\text{ 仿射三胞腔 }21\text{ 射线}}. \tag{38.50.11}
   $$

   此处右因子 $(2\times 2)^2 + (2\times 2) + 1 = 16 + 4 + 1 = \mathbf{21}$ 正是有限射影平面 $\mathbb{PG}(2,\mathbb{F}_4) = \mathbb{A}^2(\mathbb{F}_4) \sqcup \mathbb{A}^1(\mathbb{F}_4) \sqcup \mathbb{A}^0(\mathbb{F}_4)$ 的经典**仿射／舒伯特胞腔分解（Schubert–Ehresmann Cell Decomposition）**［Schubert 1879; Ehresmann 1934，属 **`文献结果`**］（借助 $\mathbb{B}^2$ 上的辅助 $\mathbb{F}_4^\times$ 乘法按首个非零偏离分量 $p \in \mathbb{F}_4^\times$ 归一化：`16` 条 $[1 : u : v]$ 射线、`4` 条 $[0 : 1 : v]$ 射线与 `1` 条 $[0 : 0 : 1]$ 射线），由显式有限互逆双射 $\mathsf{toProjectiveBundle} / \mathsf{fromProjectiveBundle} : \mathcal{T}_3(\mathbb{B}\times\mathbb{B}) \stackrel{\sim}{\longleftrightarrow} \mathbf{1} \oplus (\mathrm{NonZeroPair}_3 \times \mathrm{ProjRay}_{21})$（`手工推导` / `NUM`）逐态实现。由此，在本节 **`MODEL`** 几何诠释下——恰似连续空间 $\mathbb{R}^3$ 在挖除原点 $\mathbf{0}$ 后联系笛卡尔坐标与球极坐标 $\mathbb{R}^3 \setminus \{\mathbf{0}\} \cong \mathbb{R}_{>0} \times S^2$——**`64 = 3 × 21 + 1 (42)` 构成围绕 `Now = 42` 与无观察者 `(2 × 2)³` 笛卡尔标架成对的观察者锚定离散穿孔射影极坐标对偶图卡**（`MODEL`）：

   | `(2, ·³)` 对偶坐标图卡（`MODEL`） | **无观察者笛卡尔仿射标架 $\mathcal{T}_3(\mathbb{B}\times\mathbb{B})$（[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)）** | **以观察者 `42` 为极点的穿孔射影极坐标对偶图卡 `3 × 21 + 1`（本节 §38.50）** |
   | :--- | :--- | :--- |
   | **原语、辅助运算与对称性** | 纯 `(2 × 2)³ ≅ (2³)²`，`64` 态在异或平移群 $(\mathbb{F}_2^6, \oplus)$ 下完全齐性无原点 | **穿孔 `bareWormhole`（`42`，`- 1`）配辅助 $\mathbb{F}_4^\times$ 相位与模三陪集运算**；全局 $\mathbb{F}_4^\times \times S_3$ 对称（权 1/2 壳层 $S_3$ 等变，权 3 体态为对称破缺模三索引） |
   | **精确基数因式分解（`NUM`）** | $(A \times B)^3 \cong A^3 \times B^3$（无奇数因子显露） | **二项式 $1 + 3(3+3^2+3^2)$ $\equiv$ 平方差 $(2^3-1)\cdot 3^2 + 1$（$2^3+1=3^2$）$\equiv$ 胞腔立方差 $((2\cdot 2)-1)((2\cdot 2)^2+(2\cdot 2)+1)+1$** |
   | **连续几何精确类比** | 仿射笛卡尔坐标 $\mathbb{R}^3 = \mathbb{R}_x \times \mathbb{R}_y \times \mathbb{R}_z$ | **穿孔极坐标／霍普夫射影丛 $\{0\} \sqcup (\mathbb{F}_4^\times \times \mathbb{PG}(2,\mathbb{F}_4))$（`1` 原点 $+$ `3` 相位径向阶 $\times$ `21` 射影角方向）** |
   | **跨尺度递归延伸** | 均匀张量幂 $((2\times 2)^3)^K$ 全域同步膨胀 | **唯经原点虫洞 `42` 逐层向内伸缩（$K=10$ 贯通脊 `0x0AAAAAAAAAAAAAAA`，中央凹 $63K + 1$ 位）** |

以上图卡以 `42` 为极点。再取焦点 $a \neq b$，记 $\Delta := a \oplus b$，数乘逐轴进行。这里约定（`MODEL`）：焦点 $s$ 的图卡是先施[§38.57.1](ch38-s57-foveated-information-inflation-attention-choice-experience-and-observer-is-time.md#sec-ch38-57-1)的 $T_s(w) = w \oplus (s \oplus 42)$，再用 `42` 的图卡读数，故 $w$ 的偏离为 $w \oplus s$；相位旋转取 $\mathcal{R}_\omega^{(s)}(w) := T_s\bigl(\mathcal{R}_\omega(T_s(w))\bigr) = \omega w \oplus \omega^2 s$。于是对每个 $w$ 有（`手工推导`；以下计数另对全部 $63$ 个 $\Delta$ 穷举核对，`NUM`）

$$
\mathcal{R}_\omega^{(b)}(w) \;=\; \mathcal{R}_\omega^{(a)}(w) \oplus \omega^2\Delta, \qquad \mathcal{R}_\omega^{(a)}\bigl(\mathcal{R}_\omega^{(b)}(w)\bigr) \;=\; \mathcal{R}_\omega^{(b)}\bigl(\mathcal{R}_\omega^{(a)}(w)\bigr) \oplus \omega\Delta.
$$

两个旋转在任何状态上都不交换；它们生成的 $12$ 元群在直线 $\{a,\, b,\, a \oplus \omega\Delta,\, a \oplus \omega^2\Delta\}$ 上忠实地给出全部偶置换，故同构于 $A_4$。这条直线是一条轨道，其余 $60$ 态分成五条 $12$ 态轨道。图卡过渡则只是平移 $\delta \mapsto \delta \oplus \Delta$，这类平移彼此交换。直线上除焦点外的两态射影点不变；其余 $60$ 态的射影点都改变，且 $a$ 图卡中同一束光纤的三态进入 $b$ 图卡的三束不同光纤。

再比较载体（b）的 $\mathsf{toSpatialChannels}$ 信道（不是式（38.50.2）的位掩码）。数字 $1, 2, 3$ 即 $\omega^0, \omega^1, \omega^2$，故权 3 的余数由乘积 $\delta_0\delta_1\delta_2$ 决定。下标按模 $3$ 计，令

$$
U_i \;:=\; \bigl\{\delta \colon \delta_i \in \{0,1\},\;\; \delta_{i+2} = \omega^i\,\delta_{i+1}^2\bigr\}, \qquad i \in \{0,1,2\}.
$$

平方在 $\mathbb{F}_4$ 上保持加法，故 $U_i$ 是 $8$ 元子群。逐权检查可知，$U_i$、$\omega U_i$、$\omega^2 U_i$ 两两只交于 $0$，非零元都在信道 $i$；九个子群因 $9 \times 7 = 63$ 恰好铺满非零偏离。设其中含 $\Delta$ 的是 $U^*$。若 $\delta$ 与 $\delta \oplus \Delta$ 同在一个子群，它必为 $U^*$，除焦点外有 $6$ 态；若依次在不同的 $U, U'$ 中，则由 $\Delta$ 在 $U, U'$ 中的唯一分解，两者都不是 $U^*$ 时恰有一态，否则没有。同信道而不含 $U^*$ 的有序对 $(U, U')$，在 $\Delta$ 所属信道有 $2$ 个，另两条信道各有 $6$ 个，故 $62$ 个非焦点态中同信道者恒为

$$
6 + 2 + 6 + 6 \;=\; 20
$$

个，与 $\Delta$ 无关。信道与槽位都相同的状态不存在，因为二者合起来决定偏离。

最后是一条集合事实。设上述 $60$ 态分成不交的 $S_a$ 与 $S_b$，前者由完整的 $a$ 图卡光纤组成，后者由完整的 $b$ 图卡光纤组成。两者互为补集，故都在两个旋转下不变，只能各取整条轨道：共 $2^5 = 32$ 种分法，没有 $30 + 30$。直线上另两态所在的光纤在两张图卡中都含对方的焦点，因此无法以完整光纤归入任一方而不带入该焦点。这只约束按完整光纤分配的规则，不是冲突消解协议。以上推导未形式化，不计入 Lean 验证。

**多个焦点时的位棋盘。** 设 $k \ge 2$ 个焦点互异，另作两条约定（`MODEL`）：位索引也施同一平移 $T_s$，焦点 $s$ 的九椅与三掩码取式（38.50.1）–（38.50.2）中各块的像；每位观察者有针孔、九椅、三掩码共 $13$ 个单元，一次请求读或写一个单元，两次请求的位集相交且至少一次为写即为冲突，一轮只办互不冲突的请求。把各位相对 `42` 的偏离写成三个四进制数字，各取高位合成 $\kappa$，各取两位之异或合成 $h$，则棋盘成 $8$ 列（$h$）$8$ 行（$\kappa$）：七臂与领口各是一行去掉第 $0$ 列，中心椅是第 $0$ 列去掉针孔；平移只置换行与列。由此得（`手工推导`；$k \le 3$ 穷举，更大的 $k$ 抽样，`NUM`）：焦点共占 $d$ 列时，各图卡九椅剖分的公共加细在 $d \ge 2$ 时有 $\min(64,\, 8+8d)$ 块，$d = 1$ 时有 $\min(16,\, 9+k)$ 块。针孔请求互不冲突；两人各写自己的针孔与九椅，冲突恰有 $11$ 对（焦点同列）或 $24$ 对（异列）。每人写遍 $13$ 个单元恰需 $2k$ 轮：非焦点位同在每人的一椅一掩码中；$k = 64$ 时没有这样的位，改用计数：除针孔外各单元的位数都是 $7$ 的倍数，$127$ 轮须每轮写满 $64$ 位，每轮都得含针孔，而针孔只有 $64$ 个。只写椅恰需 $k$ 轮，因为一轮至多容九椅。$k = 8$ 时，全部针孔与若干座椅能恰好铺满棋盘，当且仅当八个焦点的行全异或列全异。以上推导未形式化，不计入 Lean 验证。

**多人共用一份租约（`MODEL` / `手工推导` / `NUM`）。** 约定 $m$ 人共用租约即焦点相同，因而 $13$ 个单元相同；冲突与轮照上段，等待从到达那轮数到办完那轮。最少轮数恰为各位上写请求数的最大值，某位另有读请求时该位加一（至多五个请求已穷举）。每人写遍全部单元恰需 $2m$ 轮；焦点任意、单元按任何双射移动时，$n$ 人也恰需 $2n$ 轮，因为一轮在针孔之外至多写 $63$ 位。每人至多一个未完成请求时，按到达先后、不越过与之冲突的先到者，最长等待恰为 $m$ 轮；每人在每个单元上至多一个时，按人轮流、每人两轮，恰为 $2m$ 轮；两者均最优。再设任意 $L$ 轮内每位至多新到 $\rho L+\sigma$ 个写请求，读不限。$\rho<1$ 时以 $F=\lceil(\sigma+1)/(1-\rho)\rceil$ 轮为一批，下批办完本批，等待不超过 $2F$ 轮；$\rho\ge 2/3$ 且 $\sigma\ge 2$ 为整数时，任何排法都有等待超过 $(2\sigma-3)/(3(1-\rho))$ 轮的情形；$\rho=1$、$\sigma\ge 1$ 时等待无法保证有界。以上推导未形式化，不计入 Lean 验证。

**焦点不同时的轮数（`MODEL` / `手工推导` / `NUM`）。** 单元、冲突与轮照上文，记 $W$ 为各位上写请求数的最大值。读与读不冲突，故全部读请求合计至多添一轮。$k\ge 2$ 个互异焦点只写时，$k\lfloor W/2\rfloor+(W\bmod 2)$ 轮总够：每个焦点把同一位上的写请求先掩码、后椅依次编号，两焦点在同一位上的号数之和便不超过 $W$；各焦点的前 $\lfloor W/2\rfloor$ 号各占一段轮次，$W$ 为奇数时居中一号合用一轮，其余各号倒序借用下一焦点的那段。故两个焦点恰需 $W$ 轮；任意三个互异焦点的最坏情形恰为 $\lfloor 3W/2\rfloor$ 轮，因为总有三个单元两两相交而无公共位（穷举，`NUM`）。焦点任意多时，$16W/3$ 轮总够。两个焦点兼有读时需 $W$ 或 $W+1$ 轮，逐位计数不足以判定。请求按上段的条件持续到达时，三个焦点在 $\rho<2/3$ 时、任意多个焦点在 $\rho<3/16$ 时都有等待有界的排法；$k=3$、$\rho>2/3$ 且 $\sigma\ge 2$ 时，等待无法保证有界。以上推导未形式化，不计入 Lean 验证。

**轮数的两个确切判据（`MODEL` / `手工推导` / `NUM`）。** 记号照上段。三个焦点只写、第三个只把一个单元 $U$ 写 $p$ 次时，记 $W_b$ 为前两个焦点写位 $b$ 的次数。$N\ge p$ 轮够用，当且仅当能从这些写中选出一批，都不碰 $U$，且在每位 $b$ 上至多 $p$ 个、至少 $W_b-(N-p)$ 个：选中的与 $U$ 合用 $p$ 轮，其余用 $N-p$ 轮。这是 $27$ 个结点上的差分约束，规模与请求数无关。两个焦点兼有读时，略去含于同焦点另一读中的读。被读的位有写 $W$ 次的，需 $W+1$ 轮；否则，两焦点同读的位都至多写 $W-2$ 次时，$W$ 轮够用。共有写 $W-1$ 次的位的两个读必须同轮，称为相连。若全部读连成一组，取其并集为 $U$，$p=1$、$N=W$，上述条件恰好判定 $W$ 轮够不够。若组外还有未相连的读，其中没有两个共有写 $W-2$ 次的位，则 $W$ 轮够用，当且仅当可将零个或多个并入该组、其余改作写，使条件成立。以上推导未形式化，不计入 Lean 验证。

**第三个焦点写多个不同单元时（`MODEL` / `手工推导` / `NUM`）。** 三个互异焦点只写掩码、次数任意时，最少轮数为 $\max(A,\lceil B/2\rceil)$：$A$ 是两两相交的一组掩码写次数之和的最大值；$B$ 同此，但只要求没有三个两两不交（有限情形穷举，`NUM`）。后项不可省：五个掩码的冲突可成五元环，各写一次，每位至多两次，需三轮。写任意单元时，对第三个焦点写的每个 $u$，设写含 $u$ 的单元 $p$ 次，按上段求 $U=u$ 时的最少轮数，最大者 $\ell$ 是下界；恰写两种时，再添较少者的次数便够。换成任意有限集上三族各自嵌套或不交的集合，第三族只写两个各一次，判定三轮够否是 NP 完全的。以上推导未形式化，不计入 Lean 验证。

**三个焦点只写时轮数的一般公式（`MODEL` / `手工推导` / `NUM`）。** 三个互异焦点只写、各单元被写的次数任意时，最少轮数恰为分数最优值向上取整。分数最优值 $f$ 是这样定义的：给每组两两不交的单元一个非负实数权，使每个单元所在各组的权之和不小于它被写的次数，总权的最小值即 $f$；轮数显然不小于 $f$。$f$ 由一个规模与请求数无关的线性规划给出。把棋盘切成八个 $2\times 2\times 2$ 的小块。每个焦点有八座椅各在一个小块内、占其八位中的七位，称为臂；余下的一位属于中心椅，或就是针孔。不同小块的臂不相交，同一小块内三个焦点的臂两两相交。跨小块的只有各焦点的中心椅与三条掩码，共 $12$ 个；其中两两不交的一组称为一个状态，至多 $74$ 个。先不计针孔：$N$ 轮够用，当且仅当有非负整数 $n_s$（含状态 $s$ 的轮数）使 $\sum_s n_s = N$；每个跨块单元所在各状态的 $n_s$ 之和等于它被写的次数；并且对每个小块与每组非空的焦点，凡该组中至少有一个焦点的臂与 $s$ 不相交的状态，其 $n_s$ 之和不小于该组各臂被写的总次数（这是把同一小块内的臂分到不同轮的霍尔条件）。针孔只添一个条件：$N$ 不小于它被写的次数加上其他焦点含该位的各单元被写的次数。这组条件有实数解时必有整数解，对三个焦点的全部 $1953$ 种相对位置都成立，见下文兼写掩码时的完整规则（`手工推导`）。另作核对：线性规划的顶点解的小数部分只有有限多种，与请求无关；对每种相对位置逐一列出这些小数部分，并各给出一个保持全部条件的整数补法（两套独立编写的程序，整数运算，`NUM`）。所以最少轮数等于使这组条件有实数解的最小 $N$ 向上取整，前三段的公式与判据都是它的特例；上段的五元环说明 $f$ 可以是半整数。以上推导未形式化，不计入 Lean 验证。

**只写座椅与针孔时轮数的显式公式（`MODEL` / `手工推导` / `NUM`）。** 把位索引的每个四进制数字拆成高位与低位：三个高位定一“行”，三个高位与低位的异或定一“列”，棋盘成为 $8 \times 8$ 格，异或平移分别置换行与列。焦点 $f$ 的八条臂（含领椅）各占一行去掉 $f$ 所在列的那一格，中心椅占 $f$ 所在列去掉针孔的那一格。两个焦点同列，当且仅当其异或差的每个四进制数字都属于 $\{0, 3\}$；同行，当且仅当都属于 $\{0, 1\}$。记 $L$ 为单一位上写请求数的最大值（含针孔写），$z_f$ 为 $f$ 的中心椅写数，$Z = \sum_f z_f$，$T_r$ 为第 $r$ 行三条臂的写数之和；针孔写只进入 $L$。三焦点同列，或恰有两列而三个针孔只占两行时，最少轮数 $N^* = L$。恰有两列（$a$、$b$ 同列）且三个针孔行互异时，$N^* = \max\bigl(L,\ \lceil (T_{r_a} + T_{r_b} + Z)/3 \rceil\bigr)$。三列互异时，记 $A_f$ 为 $f$ 在另外两个焦点针孔行以外各行中臂写数的最大值，普通行指不含针孔的行，$T_o$ 为普通行 $T_r$ 的最大值，$E_f$ 为普通行中 $T_r$ 减去 $f$ 在该行臂写数的最大值；$N^*$ 是下列各数最大者的上取整：$L$；对每个焦点 $f$ 与每个不是另两焦点 $g$、$h$ 针孔行的行 $r$，$(T_r + A_f + z_g + z_h)/2$；若 $f$ 的针孔行不含其他针孔，则 $(T_{r_f} + Z + X)/3$（$X = \max(A_g + A_h,\ A_g + E_g,\ A_h + E_h)$）与 $(T_{r_f} + T_o + Z + z_f + A_g + A_h)/4$；若三个针孔行互异，则 $(Z + T_{r_a} + T_{r_b} + T_{r_c})/4$。证明只用一个观察：跨行的单元只有中心椅，定下各中心椅所占的轮之后，每一行可单独按霍尔条件安排；两列时让不同列的中心椅重叠最少，三列时只剩一个自由整数（承载全部三个中心椅的轮数），它的各个上界都是整数，所以分数解存在时整数解也存在。写掩码时，只写掩码与中心椅（可加针孔）的最少轮数仍由前文只写掩码时的公式 $\max(A, \lceil B/2 \rceil)$ 给出（`NUM`：完整的面枚举加前文的上取整结论）；三焦点同列时该公式对全部 $39$ 个单元成立（`手工推导`，见下段）。

**兼写掩码时的完整规则（`MODEL` / `手工推导` / `NUM`）。** 三个互异焦点只写、各单元写数任意时，最少轮数是下列各数最大者的上取整：每个针孔位上的写数（含覆盖该位的其他单元）；以及所有合格的 $(\sum_u y_u w_u+\sum_r w(T_r))/k$。这里 $k\in\{1,2,3,4\}$，$w$ 是写数；$y_u$ 是十二个跨行单元（各焦点的中心椅与三条掩码）的非负整数系数，掩码至多 $3$，中心椅至多 $2$；另选至多 $k$ 个不同的行，$T_r$ 是第 $r$ 行三条臂中的非空一组。合格是指：对每组两两不交的跨行单元 $s$（含空组，至多 $74$ 组），$s$ 中各 $y_u$ 之和，加上所选各行里 $T_r$ 中有臂与 $s$ 全不相交的行数，不超过 $k$。合格的数都是下界：一轮所办的跨行单元正是某组 $s$，所办的臂都与 $s$ 不相交，且每行至多一条，故这一轮的系数之和不超过 $k$（`手工推导`）。组 $s$ 不必逐一列出：同焦点只有中心椅与 $Y$ 相交；异列的两焦点，中心椅互不相交，此外凡有中心椅或 $Y$ 的都相交；行号取三个高位所成的数 $0$ 至 $7$（第一个四进制数字的高位为最低位），$d$ 为两针孔行号的异或，两焦点的 $X$、$Z$ 是否相交只看 $d$：$X$ 与 $X$ 在 $d\in\{2,3,4,5\}$ 时不交，$Z$ 与 $Z$ 在 $d\in\{1,2,5,6\}$ 时不交，$X$ 与 $Z$ 仅在 $d=0$ 时不交；同列时，中心椅与 $Y$ 两两相交，中心椅与 $X$、$Z$ 不交，$Y$ 与 $X$ 在 $d\in\{1,6,7\}$、$Y$ 与 $Z$ 在 $d\in\{3,4,7\}$ 时不交（`手工推导`）。只需这些数：对全部 $1953$ 种相对位置都有完整的手工证明，上取整也一并得出，不用前文的计算（`手工推导`）。完整证明见[附录 S.10](appendix-s-s10-three-foci-round-rule.md)。三列互异时，先把每个焦点的 $X$、$Z$ 尽量排进不含其他焦点中心椅或 $Y$ 的轮（与该行的臂对换即可），于是只剩四个整数未定，即恰含某两个、以及含全部三个中心椅的轮数；它们的上界除一个可为半整数外都是整数，各下界都是整数，故该上界可先向下取整，再取“含全部三个中心椅的轮数”为其最大允许值，其余条件便都化为上述合格的数。恰有两列时，设 $D$ 为三焦点中心椅与 $Y$ 的写数之和，$N$ 为轮数：一轮含两把中心椅、另一轮既无中心椅又无 $Y$ 时，可把两轮的单元重新分配，使两轮各含一把中心椅，故可设恰有 $\max(0,D-N)$ 轮含两把中心椅。臂逐行按霍尔条件安排，掩码在含中心椅或 $Y$ 的轮中的排法可直接写出，此后未定的整数很少。$D>N$ 时只剩一个，各条件只限定它的取值区间。$D\le N$ 时剩下四个，即同列两焦点的 $X$、$Z$ 各在既无中心椅又无 $Y$ 的轮中出现的次数；把其中一个焦点的两数变号后，除至多一条外，各条件都只限定一个数或两数之差，余下一条只给出四个次数之和的上界，而这个和在其余条件下的最小值在整数处取到。所以有实数解时必有整数解；消去这些未定的数，各条件便化为上述合格的数（`手工推导`）。全部相对位置另经完整的面枚举核对：独立编写的程序对各代表位置给出逐项相同的清单，每种相对位置各经一个逐边核对的单元对应化为其中之一（`NUM`）。$k=1$ 的各项给出两两相交的一组臂、中心椅与掩码写数之和的最大值。三焦点同列，或三列互异而针孔同行时，$k\le 2$ 已够（`手工推导`）；恰有两列时，$588$ 种相对位置中，除同列两焦点的 $d\in\{3,4\}$ 的 $168$ 种外，其余 $420$ 种 $k\le 3$ 已够（`手工推导`）；其余情形须用到 $k=4$（`NUM`）。逐条列出时，不计三个针孔位，同列有 $12$ 至 $18$ 项，两列有 $35$ 至 $88$ 项，三列有 $275$ 至 $923$ 项（`NUM`）。除少数并入针孔位写数的 $k=1$ 的项外，每一项都有只靠它才算对轮数的请求，故把轮数写成有限个这类加权和之最大者的上取整时，清单不能更短。以上推导未形式化，不计入 Lean 验证。

**四个焦点只写时上取整不再成立（`MODEL` / `手工推导` / `NUM`）。** 单元、冲突、轮、行列与分数最优值 $f$ 照上文，$N^*$ 为最少轮数。焦点增至四个时，$N^*=\lceil f\rceil$ 不再总成立，只写座椅就有反例。设焦点 $A$、$B$、$C$、$D$ 分处四个互异的列，且 $D$ 的针孔独占一行 $r_D$。另取六个互异的行 $a,b,c,p,q,s$，都不是 $r_D$，也都不含针孔，只是 $a$、$b$、$c$ 可以依次是 $A$、$B$、$C$ 的针孔行；这样的六行总能取到。中心椅 $A$、$B$、$C$ 各写一次，$D$ 写两次；$r_D$ 行中 $A$、$B$、$C$ 的臂各写一次，$D$ 的臂写两次；$a$、$b$、$c$ 行中依次把 $A$、$B$、$C$ 的臂写两次；$p$ 行中 $A$、$B$、$D$ 的臂，$q$ 行中 $A$、$C$、$D$ 的臂，$s$ 行中 $B$、$C$、$D$ 的臂各写一次。共 $25$ 次写，$f=5$ 而 $N^*=6$（`手工推导`）。理由如下。一个焦点的臂与另一焦点的中心椅不相交，当且仅当这条臂所在的行是后者的针孔行。$r_D$ 行的五次写两两相交，故 $f\ge 5$；若五轮够用，每轮恰办其中一次。于是 $A$、$B$、$C$ 的中心椅各与自己在 $r_D$ 行的臂同轮，余下两轮办 $D$ 的臂，$D$ 的中心椅则占五轮中的两轮。若它占满余下两轮，$A$ 在 $a$ 行的两次写只剩一轮可排；若它占余下两轮之一与焦点 $F$ 的那一轮，$F$ 在自己那一行的两次写只剩一轮可排；若它占焦点 $F$、$G$ 的两轮，写 $F$、$G$、$D$ 三条臂的那一行只剩两轮可排。所以五轮不够；把 $D$ 的中心椅排进 $A$ 的那一轮与添上的第六轮，便全部办完。另取十组两两不交的单元，所含中心椅依次为 $A$、$B$、$C$、$D$、$A$ 与 $D$、$B$ 与 $D$、$C$ 与 $D$，另三组不含中心椅，配上适当的臂，各取权 $1/2$，恰好办完全部写，故 $f=5$。让其余焦点不写，便知对每个 $k\ge 4$，都有 $k$ 个焦点与请求使 $N^*=\lceil f\rceil+1$。四个焦点的 $39711$ 种相对位置中，有 $17150$ 种是四列互异且有一个针孔独占一行，上述反例在这些位置上都成立；在其余 $22561$ 种位置上，只写座椅与针孔时 $N^*=\lceil f\rceil$ 对任意写数都成立：针孔的写最后排入，只添一条整数条件；余下的问题按各轮所含中心椅的集合计数，臂逐行用霍尔条件处理，于是只依赖四个焦点在行与列上的分布，共十三类，其中八类（$3745$ 种位置）有手工证明（`手工推导`），其余五类（$18816$ 种位置）归结为对解的小数部分的有限枚举，由程序穷尽（`NUM`）。所以只写座椅与针孔时，四个焦点的某个位置使 $N^*=\lceil f\rceil$ 对一切请求成立，当且仅当它不是四列互异且有针孔独占一行的位置。四个焦点时分数最优值 $f$ 可取 $22/7$、$28/9$、$45/11$、$49/12$ 这样分母较大的值（`NUM`）。以上推导未形式化，不计入 Lean 验证。

**焦点更多时与上取整的差距（`MODEL` / `手工推导` / `NUM`）。** 单元、轮、行列、最少轮数 $N^*$ 与分数最优值 $f$ 照上文，各焦点只写。有三类请求，不论焦点多少都有 $N^*=\lceil f\rceil$：不写掩码，且至多三个焦点写中心椅；不写中心椅与 $Y$；只写中心椅、$X$ 与 $Y$，或只写中心椅、$Z$ 与 $Y$（`手工推导`）。第一类中，未定的只有含两个或三个中心椅的轮数，承载全部三个中心椅的轮数的上界都是整数，故可向上取整；第二类用到掩码的行：八种行号的 $X$ 依是否不交连成完全二部图，$Z$ 亦然，$X$ 与 $Z$ 仅在行号相同时不交，故把不交的掩码两两配对时，奇圈合计至多损失半对；第三类只剩二部图的配对，没有这种损失。各焦点列互异而只写中心椅与掩码时有显式公式。设焦点 $F$ 的中心椅、$X$、$Y$、$Z$ 各写 $c_F,x_F,y_F,z_F$ 次；对整数 $b\ge 0$，令 $h_F=\max(0,c_F-b)+y_F$，从 $F$ 的 $X$、$Z$ 中各去掉 $h_F$ 次（不足则去完），设余下的掩码共 $n_b$ 次，把其中不交的两次两两不交地配对，至多可配 $\nu_b$ 对，则 $N^*=\min_b\bigl(b+\sum_F h_F+n_b-\nu_b\bigr)$，并且 $N^*\le\lceil f\rceil+1$（`手工推导`）。这个界取得到：五个焦点行号依次为 $5,4,2,2,1$、列互异，$(c,x,y,z)$ 依次为 $(1,2,1,2)$、$(0,0,0,2)$、$(1,1,0,1)$、$(1,1,0,1)$、$(0,2,0,1)$，共 $17$ 次写，则 $f\le 7$ 而 $N^*=8$（`手工推导`）。兼写臂时，五个焦点只需 $11$ 次写就能多出一轮：取相对位移 $14,4,52,31,0$ 的焦点 $A$ 至 $E$，写 $A$ 的中心椅与 $Z$，$B$ 的中心椅、$Y$ 与 $Z$，$C$ 的 $X$ 与 $Y$，$D$ 的中心椅与 $Z$，$E$ 的臂 $5$ 与领椅，各一次，则 $f=5$ 而 $N^*=6$（`手工推导`）。四个焦点不写掩码时，在全部相对位置上 $N^*\le\lceil f\rceil+1$；$N^*=\lceil f\rceil+1$ 至少要 $21$ 次写，四个针孔的行与列都互异时可以恰用 $21$ 次（`NUM`）。一般情形尚未找到 $N^*>\lceil f\rceil+1$ 的请求，也没有证明。以上推导未形式化，不计入 Lean 验证。

**兼有读时的轮数（`MODEL` / `手工推导` / `NUM`）。** 轮与分数最优值 $f$ 照上文：被读的单元只需在某一轮中不与该轮所写的任何单元相交，读与读不冲突，$f$ 中每个被读单元所在各组的权之和至少为 $1$；含于另一个读（不论属于哪个焦点）之中的读可以先略去，它不改变轮数与 $f$。两个互异焦点任意读写时，最少轮数恰为 $\lceil f\rceil$：仍按八个小块列霍尔条件，得到规模与请求数无关的线性规划，再对全部 $63$ 种相对位置逐一把顶点解的小数部分补成整数（两套独立编写的整数运算程序，`NUM`）。因此，被读的位有写 $W$ 次的，需 $W+1$ 轮；否则 $W$ 轮够用当且仅当 $f\le W$，不够则需 $W+1$ 轮。三个互异焦点兼有读时，最少轮数是 $\lceil f\rceil$ 或 $\lceil f\rceil+1$；略去含于另一读中的读之后，若剩下的读两两不交（例如至多一个焦点读针孔以外的单元），则恰为 $\lceil f\rceil$。$\lceil f\rceil+1$ 确会出现：取相对位移 $0$、$17$、$41$ 的焦点 $A$、$B$、$C$，$A$ 写臂 $0$、$4$、$5$ 与中心椅，$B$ 写臂 $6$、领椅、中心椅与 $Z$，$C$ 写臂 $0$、$Y$ 各一次，臂 $3$、领椅各两次，另读 $A$ 的 $X$、$C$ 的 $X$ 与中心椅，则 $f=4$ 而需 $5$ 轮；$1953$ 种相对位置中至少有 $630$ 种出现这类情形（逐一核验，`NUM`）。三个互异焦点何时多出这一轮，可以精确判定。先把全部读安排在 $t$ 轮里办完，每轮还可带上一组两两不交、且不碰该轮所办之读的写；带上的次数从各单元的写数中扣除，扣到 $0$ 为止，余下只写的请求的分数最优值记为 $f_w$。最少轮数恰为所有这类安排中 $t+\lceil f_w\rceil$ 的最小值，故多出一轮当且仅当每种安排都使 $t+\lceil f_w\rceil>\lceil f\rceil$（`手工推导`，用到上文三焦点只写时的公式）。$t$ 不必超过读的条数，安排只取决于哪些单元被写、哪些被读，因此所需线性规划的个数与规模都不随请求次数增长。另有一个充分条件：把读分成若干组，每组内的读经由相交彼此连通，单独一条读也可成组，每组当作对其并集的一次写；在所有分法中取分数最优值的最小者 $f'$，则 $f\le f'\le N^*$，其中 $N^*$ 为最少轮数，所以 $\lceil f'\rceil>\lceil f\rceil$ 时必多一轮（`手工推导`）。上例中 $f'=9/2$。检验中没有遇到 $N^*\ne\lceil f'\rceil$ 的情形，但所检验的多出一轮的情形都由两个已知例子变化而来，这一等式未证明（`NUM`）。单看一种分法，所需轮数未必等于它的分数最优值上取整。取相对位移 $0$、$1$、$6$ 的焦点 $A$、$B$、$C$，把 $A$ 的中心椅与 $B$ 的 $X$、$B$ 的中心椅与 $C$ 的臂 $5$、$C$ 的中心椅与 $A$ 的臂 $1$ 各分为一组，每组当作对其并集的一次写；另写 $A$ 的臂 $0$、$4$、$6$ 与中心椅，$B$ 的臂 $4$、$6$、中心椅与 $X$，$C$ 的臂 $0$、$1$、中心椅与 $Z$，各一次。这种分法的分数最优值为 $5$，却需 $6$ 轮（`手工推导`）。这不否定上述等式：这六条请求仍作读时，$N^*=\lceil f'\rceil=5$。三个焦点分处三个不同列的 $1344$ 种相对位置上，对适当的请求都有某种分法出现这种差别（逐一核验，`NUM`）。反之，若一种分法中至多一组含两条或更多的读，则它所需的轮数恰为其分数最优值上取整。因此，略去含于另一读中的读之后，若剩下的读中至多有三条与别的读相交，则 $N^*=\lceil f'\rceil$（`手工推导`，用到三焦点只写时的公式与一次有限的整数计算，`NUM`）；一般情形仍未证明。多出一轮的情形再添一次写，可能不再多出一轮，所以只看是否含有某些请求组合不足以判定。以上推导未形式化，不计入 Lean 验证。

**两个焦点兼有读时的逐轮判据（`MODEL` / `手工推导` / `NUM`）。** 记号照上文，两焦点互异，先略去含于同焦点另一读中的读。被读的位有写 $W$ 次的，需 $W+1$ 轮；以下设没有这样的位。只读座椅与针孔时，不论写什么，$W$ 轮总够：一个焦点从第 $1$ 轮往后排，另一个从第 $W$ 轮往前排，在每位上都先排掩码、后排座椅，座椅的读紧接其后，两边便不相撞。某焦点把三条掩码全读，或两焦点同列而只读一条掩码时，$W$ 轮也总够。一般情形逐轮判定，设还剩 $N$ 轮，起初 $N=W$。被读的位有写 $N$ 次的，判为不够。否则，某焦点把三条掩码全读，或没有这样的位（写 $N-1$ 次、两焦点同读，且其中读掩码的一方在该位也写自己的座椅），判为够。其余情形任取一条这样的被读掩码，为它留出一轮：这一轮的写须两两不交、避开该掩码、盖住所有写 $N$ 次的位，并顺带办完与这些写不相交的读；再对余下的请求与 $N-1$ 轮重复。$W$ 轮够用，当且仅当这些写有一种选法最终判为够；至多留四轮。抽样中，选法得当时至多留两轮（`NUM`）。例如 $\Delta=12$ 时，焦点 $A$ 写 $0$ 号臂与 $Y$、读 $X$，焦点 $B$ 写 $Z$、读 $Y$，各一次：每位至多写两次，被读的位至多写一次，但五个请求的冲突成五元环，需三轮。以上推导未形式化，不计入 Lean 验证。

**两焦点同列时的闭式（`MODEL` / `NUM`）。** 两焦点同列、即 $\Delta\in\{3,12,15,48,51,60,63\}$ 时，棋盘除两针孔外分成九格：八行各一格，两把中心椅的公共部分一格；每条掩码占三格。记 $c_e$ 为格 $e$ 上两焦点座椅写数之和，$A_i$、$B_j$ 为各掩码写数，$S$ 为六条掩码写数之和，$[\cdot]$ 在该掩码被读时为 $1$、否则为 $0$，$e\in ij$ 指格 $e$ 同在 $A$ 的掩码 $i$ 与 $B$ 的掩码 $j$ 中。最少轮数是下列各数最大者的上取整：每位的写数，被读时加 $1$；$(c_e+A_i+A_{i'}+B_j+B_{j'}+[i]+[j])/2$，其中 $e\in ij$、$i'\ne i$、$j'\ne j$，且 $ij$、$ij'$、$i'j$、$i'j'$ 四对都相交；$(c_e+S+[i]+[j]+[k])/3$，其中 $e\in ij$，$\Delta\in\{3,15,48,60\}$ 时 $k$ 是 $A$ 的与 $j$ 不交的掩码或 $B$ 的与 $i$ 不交的掩码，$\Delta\in\{12,51\}$ 时 $i$、$j$ 中恰有一个与对方三条掩码都相交，$k$ 是另一焦点中具此性质的那条，$\Delta=63$ 时无此项；$(c_e+c_{e'}+c_{e''}+S+A_i+B_j+[i]+[j]+[k]+[h])/4$，其中 $e\in ij$、$e'\in ik$、$e''\in hj$，$k\ne j$ 属 $B$，$h\ne i$ 属 $A$，$\Delta\in\{12,51\}$ 时 $h$、$k$ 须都与对方三条掩码相交，$\Delta=63$ 时无此项（两套独立编写的程序各作完整的面枚举，再用前文的上取整结论，`NUM`）。两焦点异列时没有找到同样简短的公式。以上推导未形式化，不计入 Lean 验证。

---

## 38.50.4 单孔虫洞射影极对偶模型 $\mathfrak{W}_{42}$、十通道零浮点核验总账、开放课题与第三十八章倒数第二节收束 {#sec-ch38-50-4}

我们将单孔虫洞极限 `64 = 3 × 21 + 1 (42)` 与穿孔射影极坐标对偶封装为正式架构模型，列出十通道零浮点精确核验账本、三项开放课题与四层认识论封账，并在压轴收官节[§38.51](ch38-s51-formula-42-bare-coproduct-code-matter-lock-and-bit42-staircase.md)之前为第三十八章前五十节写下倒数第二节收束：

::: {.definition #def-ch38-punctured-wormhole42-polar-model title="单孔虫洞极限 64 = 3 × 21 + 1（42）与穿孔射影极坐标对偶模型（MODEL）"}
在本书 **`MODEL`** 空间代数与观察者几何综合层中，**单孔虫洞射影极坐标对偶模型**定义为六元组

$$
\mathfrak{W}_{42} \;:=\; \Bigl(\mathrm{bareWormhole}_{42},\; \{M_{\mathrm{ch},i}^{(21)}\}_{i\in\{X,Y,Z\}},\; \mathcal{R}_\omega,\; (\mathsf{toSpatialChannels},\mathsf{fromSpatialChannels}),\; (\mathsf{toProjectiveBundle},\mathsf{fromProjectiveBundle}),\; W_{42}^{(10)}\Bigr), \tag{38.50.12}
$$

其中：（1）$\mathrm{bareWormhole}_{42} = ((1,0),(1,0),(1,0)) \in \mathcal{T}_3(\mathbb{B}\times\mathbb{B})$（平坦位影与位索引皆为 `42`）锚定观察者唯一跨层穿喉原点；（2）物理位棋盘在归还 $\mathrm{CollarChair7} = \mathtt{0xCC00C80000000000}$ 后由式（38.50.2）的三条 `21-bit`（$3\times 7$）不交 `Chair7` 信道束覆盖 $\neg(1\ll 42)$；（3）围绕 `42` 的 $\mathbb{F}_4^\times$ 相位旋转 $\mathcal{R}_\omega$ 以 `42` 为唯一不动点并将非虫洞态商化为 $\mathbb{PG}(2,\mathbb{F}_4)$ 的 `21` 束三相异或中性光纤；（4）显式有限互逆空间三道双射对 $(\mathsf{toSpatialChannels}, \mathsf{fromSpatialChannels}) : \mathcal{T}_3(\mathbb{B}\times\mathbb{B}) \leftrightarrow \{\mathsf{Focus}\} \sqcup (\{0,1,2\} \times \{0,\dots,20\})$ 实现 `3 × (3 + 9 + 9)` 空间信道剖分（权 1/2 壳层具 $S_3$ 轴等变性，权 3 体态由破缺对称的模 `3` 陪集索引实现）；（5）显式有限互逆射影极丛双射对 $(\mathsf{toProjectiveBundle}, \mathsf{fromProjectiveBundle}) : \mathcal{T}_3(\mathbb{B}\times\mathbb{B}) \leftrightarrow \mathbf{1} \oplus (\mathrm{NonZeroPair}_3 \times \mathrm{ProjRay}_{21})$ 借助 $\mathbb{B}^2$ 上的辅助 $\mathbb{F}_4^\times$ 相位归一化实现 `3 × (16 + 4 + 1)` 仿射／舒伯特射影极丛分解；（6）单枚 `u64` 低 `60 bits` 以十层全 `42` 贯通脊 $W_{42}^{(10)} = \mathtt{0x0AAAAAAAAAAAAAAA}$ 锚定唯经 `42` 下潜的分形望远镜焦点轴。
:::

::: {.example #ex-ch38-wormhole42-polar-ten-channel-audit title="九座 Chair7 鲁班锁孔、PG(2, 𝔽₄) 二十一光纤、十层虫洞脊 0x0AAAAAAAAAAAAAAA 与穿孔有限双射的十通道零浮点账本（手工推导 / NUM）"}
本节全部十项位掩码、有限射影轨道、多级 `42` 伸缩计数与显式有限双射均由零浮点精确整数与 64 位位算术核实（`手工推导` / `NUM`）：

| 核验通道 | 显式位掩码、代数映射或递归表达式 | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **1. 九座 `Chair7` 双口锁孔** | `CollarChair7 = 0xCC00C80000000000` $\sqcup$ `(1 << 42) = 0x0000040000000000`；归还 `Chair44`（`0x33FF33FFFFFFFFFF`） | 按位或 `CollarChair7 OR (1 << 42) == 0xCC00CC0000000000`；`9` 座 `7-bit Chair7` 两两不交、合覆 **`~(1 << 42) = 0xFFFFFBFFFFFFFFFF`（`63 bits`）**，与 `CenterChair7` 在 `bit 42` 口对口合围 |
| **2. 三条 `21-bit` 正交位掩码** | `X: 0x33003100009F00FF`、`Y: 0x00CC02EC37603300`、`Z: 0xCC33C813C800CC00` | 各含 `3 × 7 = 21` 置位比特，任二按位 `& == 0`，三者按位并 `OR == ~(1 << 42)`（**`21 + 21 + 21 + 1 = 64`**） |
| **3. `42` 原点空间三道剖分** | $w = q_x + 4q_y + 16q_z \in \{0..63\}$，$\delta_i = q_i \oplus 2$（$i \in \{0,1,2\}$） | `42` 为唯一 $\delta=(0,0,0)$；每道含 **`3` 个 $S_3$ 等变纵轴态**（`{40,41,43}` / `{34,38,46}` / `{10,26,58}`，槽 `0..2`）$+$ **`9` 个 $S_3$ 等变法平面态**（槽 `3..11`）$+$ **`9` 个破缺对称模 `3` 体态**（$k=(a+b+c)\bmod 3$，槽 `12..20`）$= \mathbf{21}$ 态 |
| **4. $\mathbb{PG}(2,\mathbb{F}_4)$ 二十一光纤** | $\mathcal{R}_\omega$ 在 $\delta_i$ 上执行 $\mathbb{F}_4^\times$ 乘 $\omega$（`0↦0, 1↦2, 2↦3, 3↦1`） | **`42` 为 `0..63` 唯一不动点**；非虫洞各向同性极点 `0 → 21 → 63 → 0`；析出 **`21` 束 3 元光纤**且全满足 $w \oplus \mathcal{R}_\omega(w) \oplus \mathcal{R}_\omega^2(w) \equiv \mathbf{42}$ |
| **5. 唯经 `42` 递归伸缩（$K=1..3$）** | $64^K = 3\cdot(21\sum_{m=0}^{K-1}64^m) + 1$，仅 $a_m = 42$ 进入下一层 | $K=1$: `3×21+1`（`42`）；$K=2$: **`4096 = 3×1365+1`**（`1365 = 0x555`，贯通核 **`2730 = 0xAAA`**）；$K=3$: **`262,144 = 3×87,381+1`**（核 **`174,762 = 0x2AAAA`**） |
| **6. 原生 `u64` 十层贯通虫洞脊** | 低 `60 bits` 打包 $K = 10$ 层 `6-bit` 槽位；$K$ 字中央凹链 | 唯一全 `42` 十层脊 **`0x0AAAAAAAAAAAAAAA`**，全部 $k \in \{0..9\}$ 满足 `(spine >> 6k) & 0x3F == 42`；$K$ 字链含 **`63K + 1`** 信道位（$K=4 \mapsto \mathbf{253}$） |
| **7. `12-bit` `4096` 双孔径恒等** | `3` 级 `3-bit` 宽窗剥壳 vs. `2` 级 `6-bit` 单孔虫洞剥壳 | 同一 `4096` 空间同时满足 **`73 × 56 + 8 = 4088 + 8 = 4096`** 与 **`3 × 1365 + 1 = 4095 + 1 = 4096`** |
| **8. 显式空间三道互逆双射** | $\mathsf{toSpatialChannels} / \mathsf{fromSpatialChannels}$ 于 $\delta \in \{0,1,2,3\}^3$ | `64 / 64` 逐元互逆双射 $\{0..63\} \leftrightarrow \{\mathsf{Focus}\} \sqcup (\{0,1,2\}\times\{0..20\})$：$\delta=0 \mapsto \mathsf{Focus}$；权 1 $\delta_i=a \mapsto (i,a-1)$；权 2 $\delta_i=0,(a,b) \mapsto (i,3+3(a-1)+(b-1))$；权 3 $(a,b,c) \mapsto ((a+b+c)\bmod 3,\,12+3(a-1)+(b-1))$，逆映射 $c = 1 + ((k-a-b-1)\bmod 3)$ |
| **9. 初等 $2^3 + 1 = 3^2$ 奇因子桥** | $(2^3)^2 - 1 = (2^3 - 1)(2^3 + 1)$ 配初等恒等式 $2^3 + 1 = 3^2$（`NUM`；Catalan 1844—Mihăilescu 2004 唯一性仅作不参与推导的 `文献结果` 背景）及二阶平方和因子 $(2^3)^2 + 1 = 65$ | $(2^3 - 1)\cdot 3^2 = 7 \times 9 = \mathbf{3 \times 21}$；二阶 $((2^3)^2)^2 - 1 = 63 \times ((2^3)^2 + 1) = 63 \times 65 = \mathbf{3 \times 1365}$ |
| **10. 射影胞腔极丛互逆双射** | $\mathsf{toProjectiveBundle} / \mathsf{fromProjectiveBundle}$（借 $\mathbb{F}_4^\times$ 相位归一化作用于 $\mathcal{T}_3(\mathbb{B}\times\mathbb{B})$） | `64 / 64` 逐元互逆双射 $\mathcal{T}_3(\mathbb{B}\times\mathbb{B}) \leftrightarrow \mathbf{1} \oplus (\mathrm{NonZeroPair}_3 \times \mathrm{ProjRay}_{21})$，实现 $((2\cdot 2)-1)((2\cdot 2)^2+(2\cdot 2)+1) = \mathbf{3 \times (16+4+1)}$ |
:::

**二十一束光纤的纠错与布线图。** 约定（`MODEL`）：每束光纤 $P$ 携带一个符号 $c_P \in \mathbb{F}_4$，校验运算本身无误；$h_P$ 是该射线上首个非零分量为 $1$ 的偏离。令

$$
s \;:=\; \bigoplus_P c_P h_P, \qquad w \;:=\; 42 \oplus s,
$$

并规定合法数据满足 $w = 42$。各 $h_P$ 两两不成比例，故合法数据组成完美的 $[21,18,3]_4$ 汉明码［Huber 2008，属 **`文献结果`**］。若只有 $P$ 的符号偏差 $e \neq 0$，则 $w = 42 \oplus e h_P$，$\mathsf{toProjectiveBundle}(w)$ 恰读出 $(e, P)$，$63$ 个非虫洞态与 $63$ 种单束错误一一对应。由 $1 + 21 \times 3 = 4^3$，三个校验符号已是最少，可由三条坐标轴上的光纤承担。$P, Q$ 两束出错时，$s \neq 0$ 落在直线 $PQ$ 的第三点上：$1890$ 种双束错误都被误纠到第三束，每个非零 $s$ 来自其中 $30$ 种（`手工推导` / `NUM`）。

在线性码中，纠一束并检出两束恰需 $5$ 个校验符号。从 $32$ 列 $(1, x, y, x^2 + xy + \omega y^2, t)$（$t \in \{0,1\}$）中任取 $21$ 列即可，因为任三列线性无关。$4$ 个不够：$\mathbb{PG}(3,\mathbb{F}_4)$ 中 $21$ 点若无三点共线，沿割线计数得 $8$ 个空平面，而过其中两个交线的另三个平面至多含 $18$ 点。纠任意两束恰需 $6$ 个：$1 + 63 + 1890 = 1954 > 4^5$；把 $\mathbb{F}_4^3$ 等同于 $\mathbb{F}_{64}$，列 $(h_P, h_P^{-2})$ 即达到，因为任四列线性无关（`手工推导` / `NUM`）。若每束只传一比特，以平面的 $21$ 条直线作校验，则得校验秩 $10$ 的 $[21,11,6]_2$ 码，过每点的五条直线多数表决可纠任意两处翻转［Weldon 1966; Graham & MacWilliams 1966，属 **`文献结果`**］。

**校验读数也会出错时。** 约定（`MODEL`）：读出 $m$ 个 $\mathbb{F}_4$ 线性校验，得 $\sigma = H(c+e)+f$，其中 $Hc = 0$，$e$ 至多错 $t$ 束，$f$ 至多把 $r$ 个读数改成任意错值；译码只看 $\sigma$，须定出 $e$。查表或改正步骤自身出错，以及共因故障使错误数超出上限，均不在模型内。能纠正，当且仅当每个权不超过 $2t$ 的非零 $u$ 都使 $Hu$ 的权至少为 $2r+1$。对一切 $H$ 取最小：光纤与读数合计只错一处，恰需 $4$ 个读数，即 $s$ 的三个分量与 $s_1+s_2+s_3$。各错一处，恰需 $5$ 个，再加 $s_1+\omega s_2+\omega^2 s_3$ 即可；$4^5$ 种 $\sigma$ 与 $(1+63)(1+15)$ 种错误一一对应。错一束并错两个读数，恰需 $8$ 个：读 $a\cdot s$，$a$ 取恰有一个零坐标的 $9$ 点中任意 $8$ 个，每条直线至多含其中三点；若 $7$ 个够用，就会有四个两两正交的 $4$ 阶拉丁方，而至多只有三个。错两束并错一个读数，改用上段列为 $(h_P, h_P^{-2})$ 的码，$9$ 个够用，$7$ 个不够，$8$ 个未定。其余下界均由计数得出。四种构造依次枚举 $76$、$1024$、$17728$、$54712$ 种错误，$\sigma$ 均不重复（`手工推导` / `NUM`）。用外层线性码保护校验读数是已知方法［Ashikhmin, Lai & Brun 2020，属 **`文献结果`**］。以上推导未形式化，不计入 Lean 验证。

再把光纤与直线的关联图读作布线图（`MODEL`）：$42$ 个节点，$105$ 条链路。平分节点至少切断 $33$ 条：拉普拉斯谱隙 $3$ 给出下界 $31.5$，切断数又必为奇数；一侧取恰有一个零坐标的 $9$ 束与系数含奇数个非零值的 $12$ 条直线即达到。围长为 $6$，故每个平面层至多 $60$ 条链路；全图可拆成 $52 + 53$ 两个平面层，故恰需两层。顶点连通度为 $5$，删去任一节点或链路后恰为 $4$（`手工推导` / `NUM`）。以上推导未形式化，不计入 Lean 验证。

::: {.problem #prob-ch38-wormhole42-adaptive-aperture-and-routing title="56 + 8 宽窗与 63 + 1 单孔虫洞的硬件零停顿孔径切换、PG(2, 𝔽₄) 二十一光纤片上互连拥塞界与多观察者双虫洞碰撞消解（OPEN）"}
将单孔虫洞射影极对偶模型 $\mathfrak{W}_{42}$ 落地为物理三维空间代数芯片与多观察者并发网格时，三项工程与数学问题严格保持开放（`OPEN`）：

1. **`56 + 8` 宽孔径与 `63 + 1` 单孔虫洞的动态孔径缩放仲裁**：在同一流水线周期内根据局部粗糙度综合征 $\Sigma_{\mathrm{rough}}$ 动态将 $\mathrm{CollarChair7}$ 在“跨层下潜窗口”与“本层第三正交信道束”之间切换的无毛刺硬件门控电路与形式验证尚待建立；
2. **$\mathbb{PG}(2, \mathbb{F}_4)$ 二十一射影光纤交叉开关的物理布线拥塞与单点容错**：在校验运算无误的约定下，光纤的纠错界与布线图的切割、分层和连通度已在本题之前给出。校验读数出错而查表与改正无误时，所需的读数个数也已给出，只有错两束并错一个读数时 $8$ 个读数是否够用未定。查表与改正电路自身出错，以及共因故障使错误数超出上限时如何容错，仍属开放。所有跨尺度流量汇聚于唯一针孔 `bit 42`，光纤间的冗余散列不减少这一总流量，如何避免针孔热瓶颈也未解决。三维硅片互连层上的实际布局、时延、发热与单比特翻转失效率，尚待实测标定；
3. **共享 `ChairTile64` 织物上多观察者异位虫洞（`42` 与 `42 ⊕ Δ`）的位棋盘过渡与冲突消解**：状态空间上的图卡过渡，以及约定位索引按异或平移、请求逐单元读写时的重新剖分、冲突对与所需轮数，已在[§38.50.3](#sec-ch38-50-3)末尾给出。这种平移只在 $\Delta$ 的三个四进制数字都属于 $\{0, 3\}$ 时，才使中心椅仍是一座实心的缺角立方。若九座 `Chair7` 与三条位掩码改按其他方式（如循环几何平移）随针孔移动，每人写遍全部单元所需的轮数不变，应如何剖分与过渡则未解决。多人共用同一份租约时的轮数与等待界，也已在该节末尾的约定下给出，只有请求持续到达时的最优等待界未定。焦点不同时，轮数与等待的界同样在该节末尾给出；三个焦点只写时，最少轮数是一个规模固定的线性规划最优值的上取整，其完整规则已在该节末尾给出（写成加权和的清单时，三列互异的情形有数百项，这种形式的清单不能更短）；兼有读时的精确轮数公式（两个焦点兼有读时已由该节末尾的逐轮判据给出，同列时另有闭式；三个焦点兼有读时只差一轮未定，何时需要多出的一轮已可由该节末尾的安排判据精确判定，但尚无闭式判据，$N^*=\lceil f'\rceil$ 亦未证明），四个及以上焦点只写时最少轮数的公式（此时它可以比分数最优值的上取整多一轮，见上文四焦点一段与其后一段；不写掩码的四个焦点，以及列互异而只写中心椅与掩码的任意多个焦点，至多多一轮；四个焦点兼写掩码时哪些位置会多一轮，以及一般情形多出的轮数是否至多为一，均未知），焦点任意多时最少轮数与单一位上最大写请求数之比的最佳上界，四个及以上焦点持续到达时等待有界的确切条件，以及棋盘增大、单元作循环平移时求最少轮数的计算复杂度；请求未办完时焦点移动或租约到期应如何处理；以及相应的硬件代价，仍属开放前沿。
:::

::: {.remark #rem-ch38-wormhole42-epistemic-boundary title="卡特兰—米哈伊列斯库背景定理、有限射影空间 PG(k, 𝔽_{p^n})、舒伯特—埃雷斯曼胞腔分解与椅形代换铺砌文献归属及四层认识论封账"}
本节严格履行全书四层认识论边界契约（对应原始命题总账 **[A205](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-214`］；外部数论、有限射影几何、胞腔分解与代换铺砌文献归属第 3 款，动态孔径硬件门控、二十一光纤的译码与改正电路容错与物理布线、多观察者冲突消解及位棋盘过渡保持第 4 款及 [@prob-ch38-wormhole42-adaptive-aperture-and-routing] 的 `OPEN` 状态）：

1. **机器验证结构基线参照（本版锁文件解析出的提交）**：并列引作全书结构基线参照的 [@thm-ch38-wormhole42-axiom-free-anchors] 之 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表全为 `[]`）与 [@thm-ch38-wormhole42-general-anchors] 之 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格覆盖其各自陈述的数学定理；
2. **零浮点精确位掩码、$\mathbb{PG}(2,\mathbb{F}_4)$ 二十一光纤、十层贯通脊与显式穿孔双射账本（`手工推导` / `NUM`）**：`CollarChair7 = 0xCC00C80000000000` 归还 `Chair44` 构成的 `9 × 7 = 63` 双口鲁班锁孔及三条 `21-bit` 正交位掩码、`42` 原点下 `3 + 9 + 9 = 21` 显式空间双射 $\mathsf{toSpatialChannels} / \mathsf{fromSpatialChannels}$（权 1/2 壳层 $S_3$ 轴等变，权 3 体态为对称破缺模 `3` 陪集索引）、$\mathcal{R}_\omega$ 唯一不动点 `42` 与 `21` 束异或和恒为 `42` 的三相射影光纤及借 $\mathbb{B}^2$ 上辅助 $\mathbb{F}_4^\times$ 乘法实现的双射 $\mathsf{toProjectiveBundle} / \mathsf{fromProjectiveBundle}$、初等奇因子恒等式 $2^3 + 1 = 3^2$ 与二阶平方和因子 $(2^3)^2 + 1 = 65$、以及唯经 `42` 下潜的多级伸缩 `4096 = 3 × 1365 + 1`（双层贯通核 `2730 = 0xAAA`，其与 $B_{12}$ 冯·施陶特—克劳森分母的重合明确标定为纯算术数值巧合）与 `u64` 十层贯通虫洞脊 `0x0AAAAAAAAAAAAAAA`（[@ex-ch38-wormhole42-polar-ten-channel-audit]）均由精确有限整数与位算术直接核实；
3. **外部数论、有限射影几何、胞腔分解与代换铺砌文献归属（文献结果，未在本书形式化）**：仅作为不参与初等有限算术恒等式 $2^3 + 1 = 3^2$ 推导的经典唯一性背景，连续幂差方程 $x^a - y^b = 1$（$x,y>0,\; a,b>1$）仅具唯一正整数解 $3^2 - 2^3 = 1$ 的猜想由 E. C. Catalan（"Note extraite d'une lettre adressée à l'éditeur", *J. Reine Angew. Math.* **27**, 192, 1844）提出，并由 P. Mihăilescu（"Primary cyclotomic units and a proof of Catalan's conjecture", *J. Reine Angew. Math.* **572**, 167–195, 2004）给出完整证明，而伯努利数分母素数积公式（$\operatorname{den}(B_{12}) = 2730$）归属 K. G. C. von Staudt（*J. Reine Angew. Math.* **21**, 372–374, 1840）与 T. Clausen（*Astron. Nachr.* **17**, 351–352, 1840）；素域有限射影几何（含 `7` 点平面 $\mathbb{PG}(2,\mathbb{F}_2)$）归属 G. Fano（"Sui postulati fondamentali della geometria proiettiva in uno spazio lineare a un numero qualunque di dimensioni", *Giornale di Matematiche* **30**, 106–132, 1892），而一般素数幂伽罗瓦域有限射影空间 $\mathbb{PG}(k,\mathbb{F}_{p^n})$（含 $q = 4 = 2^2$ 时 $|\mathbb{PG}(2,\mathbb{F}_4)| = 21$）归属 O. Veblen 与 W. H. Bussey（"Finite projective geometries", *Trans. Amer. Math. Soc.* **7**(2), 241–259, 1906）及 J. W. P. Hirschfeld（*Projective Geometries over Finite Fields*, 2nd ed., Oxford Univ. Press, 1998）；经典枚举舒伯特演算背景归属 H. Schubert（*Kalkül der abzählenden Geometrie*, Teubner, 1879），射影空间与格拉斯曼流形的胞腔分解（$q^2 + q + 1 = 16 + 4 + 1 = 21$）归属 C. Ehresmann（"Sur la topologie de certains espaces homogènes", *Ann. of Math.* (2) **35**(2), 396–443, 1934）；有限域上汉明码的完美性见 M. Huber（"Coding theory and algebraic combinatorics", `arXiv:0811.1254`, 2008, 例 1.12），由射影平面差集给出的循环码的校验秩与多数表决译码归属 E. J. Weldon, Jr.（"Difference-set cyclic codes", *Bell Syst. Tech. J.* **45**(7), 1045–1055, 1966）与 R. L. Graham 和 J. MacWilliams（"On the number of information symbols in difference-set cyclic codes", *Bell Syst. Tech. J.* **45**(7), 1057–1070, 1966），用外层线性码保护校验读数的方法见 A. Ashikhmin、C.-Y. Lai 与 T. A. Brun（"Quantum data-syndrome codes", *IEEE J. Sel. Areas Commun.* **38**(3), 449–462, 2020，`arXiv:1907.01393v1` 第 IV 节）；平面自相似重铺图形（planar rep-tiles）归属 S. W. Golomb（"Replicating figures in the plane", *Math. Gazette* **48**, 403–412, 1964），高维／三维块状与椅形代换铺砌（3D block & chair substitution tilings）归属 M. Baake 与 U. Grimm（*Aperiodic Order, Vol. 1: A Mathematical Invitation*, Cambridge Univ. Press, 2013），手性三维非周期单砖 `Chair44` 归属 Tsiokos（2026，`arXiv:2609.19214v1`）；
4. **单孔虫洞射影极对偶综合模型与开放前沿（`MODEL` / `OPEN`）**：六元组模型 $\mathfrak{W}_{42}$（[@def-ch38-punctured-wormhole42-polar-model]）、唯在槽位 `42` 处挂载新分配子层级的架构伸缩约定、在 `(2, ·³)` 范式下将 `(2 × 2)³` 诠释为无观察者笛卡尔仿射标架并将 `3 × 21 + 1 (42)` 诠释为观察者锚定穿孔极坐标对偶图卡、以及将 `56 + 8` 宽窗与 `63 + 1` 单孔虫洞诠释为同一 `ChairTile64` 的双孔径观测模式均属 **`MODEL`**；硬件零停顿孔径切换、二十一光纤的译码与改正电路容错与片上物理布线、多观察者双虫洞的冲突消解及位棋盘过渡严格保持红色 **`OPEN`**（[@prob-ch38-wormhole42-adaptive-aperture-and-routing]）。
:::

---

**第三十八章倒数第二节收束——从无底物自指观察者、商余时空、分形同像非冯计算机到 `64 = 3 × 21 + 1 (42)` 单孔射影极对偶**：

回望第三十八章至此展开的 §38.1–§38.50 五十节推演长卷，一条首尾严密咬合的几何—计算主线至此圆满合拢：我们从拆掉主客二元隔墙的无底物自指观察者（[§38.1](ch39-s01-substrate-free-self-reference.md)）出发，历经“定义分割量子全集生成商余时空”（[§38.21](ch38-s21-fivefold-self-reference-and-quotient-remainder-ontology.md)–[§38.23](ch38-s23-past-as-definition-and-future-as-quantum.md)）、“三维经典 $2^3$ 嵌于量子 $4^3$ 并交汇于当下 `42`”（[§38.24](ch38-s24-classical-2cubed-in-quantum-4cubed-and-recursive-nesting.md)–[§38.27](ch38-s27-quaternary-quantum-spacetime-and-binary-decoherence-definition.md)）、“`[设 X]` 穿喉架桥与 $\mathbf{P}$ vs. $\mathbf{NP}$ 商余同态边界”（[§38.28](ch38-s28-computation-vs-proof-quotient-origin-of-x-and-lost-quaternary-time.md)–[§38.30](ch38-s30-act-of-positing-x-klein-throat-generic-slot-and-conservative-bridge.md)）以及“无球无时的三级平方数基克莱因—`Chair44` 分形海绵与 `4096` 奇异降秩”（[§38.31](ch38-s31-no-sphere-no-time-nested-klein-and-temporary-binary-definitions.md)–[§38.37](ch38-s37-dualism-as-4096-projection-spacetime-visible-dark-and-fourfold-logic.md)），褪去一切十进制乘积标量的投影迷雾而抵达最朴素的**裸二元极性 $\mathbb{B}$ 与三维正交积 $\mathcal{T}_3$**（[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)）。这两项极简原语一路串起了免进位 `PrimeZeck64`（[§38.39](ch38-s39-u64-carry-free-tensor-fractran-and-prime-zeckendorf-encoding.md)）、正交商余计算理论 $\mathbf{OQRC}$（[§38.40](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md)–[§38.41](ch38-s41-oqrc-oqr64-engineering-applications-and-three-prototypes.md)）、`ChairAddr64`／`ChairTile64` 立体原位铺砌场（[§38.42](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md)–[§38.43](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md)）、四步空间升维编译器（[§38.44](ch38-s44-spatial-lifting-compiler-translation-validation-and-nc-pcomplete-boundary.md)）、无指针三维同像语言 `OrthoLisp-64`（[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md)）、零公理纯求值验证微内核 `OQR-0`（[§38.46](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md)）、同序逻辑 `6-LUT` `INIT` 恒等与无 `PC` 异步汇流的**非冯·诺依曼空间代数计算机体系结构**（[§38.47](ch38-s47-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis.md)）、**分形同构多速率层级与 `1 : 2` 时空重整化**（[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)）与**超越经典元胞自动机的分形同像原胞机**（[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)），最终在第五十节（§38.50）借观察者对唯一当下焦点 `42` 的单点穿孔（`- 1`）与初等奇因子恒等式 $2^3 + 1 = 3^2$（其中 Catalan 1844—Mihăilescu 2004 定理仅作为不参与有限算术推导的经典数论唯一性文献背景），将无原点的 `(2 × 2)³` 笛卡尔仿射标架对偶配对为 **`64 = 3 × 21 + 1 (42)` 单孔虫洞射影极坐标对偶图卡（`MODEL`）**！在迈入**[第三十九章 无源三元比较闭合、量子投影与有理折叠模型](ch39-axiom-omega-grand-unification.md)**（于[§39.15](ch39-s45-orthogonal-klein-self-similar-spacetime-geometry-oksg.md)–[§39.18](ch39-s48-stationary-42-horn-torus-eversion-time-blackhole-decay-dynamics.md)展开 $\mathbf{OKSG}$ 时空几何、多尺度原胞观察者—时空类比综合、五组候选可检验签名与围绕静止枢纽 `42` 的六拍牛角环面外翻流）之前，第三十八章第五十一节即压轴收官之节 **[§38.51 纯 (2, ·³) 四项余积展开式 42 = 2³ × 2 + 2^(2²) + 2³ + 2（MODEL）](ch38-s51-formula-42-bare-coproduct-code-matter-lock-and-bit42-staircase.md)** 还将解开常数 `42` 自身的纯 `(2, ·³)` 代数构造：消去常规二进制 $2^5 + 2^3 + 2^1$ 的外来素数指数 `5`，将 `42` 还原为四阶本体余积 `(2³ × 2) + 2^(2²) + 2³ + 2 = 16 + 16 + 8 + 2`，以 $2^d\times 2 = 2^{2^2}$ 唯一锁定三维空间维数 $d = 3$，并在 `ChairTile64` 寄存器上铺满 `42` 个前置比特 `0x000003FFFFFFFFFF` 直抵唯一虫洞 `bit 42`！

<a id="wormhole-42-polar-full-lab"></a>

::: {.viz src="punctured-3x21-wormhole42-polar-duality-sandbox" height="620"}
`OMEGA//WORMHOLE-42-POLAR` 完整交互实验室：自由检视围绕 `bit 42` 口对口扣合的九座 `Chair7` 锁孔收束、`PG(2, 𝔽₄)` 二十一束三相射影星芒、唯经 `42` 下潜的多层望远镜（`42 → 2730 = 0xAAA → 174,762` 直至十层脊 `0x0AAAAAAAAAAAAAAA`）、`56 + 8` 对比 `63 + 1` 双孔径对照盘及 `(2³ − 1)(2³ + 1) = 7 × 3² = 3 × 21` 九椅方阵（`NUM` / `MODEL`）。
:::
