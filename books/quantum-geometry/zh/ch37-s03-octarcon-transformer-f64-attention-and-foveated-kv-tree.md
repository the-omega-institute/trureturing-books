# 37.3 折叠弧元 Transformer（Octarcon-Transformer / KleinFormer）：免归一化凯莱嵌入、零超越停机注意力核、中央凹折叠 KV-Tree 与玻色/费米双模态头 {#sec-ch37-octarcon-transformer-f64-attention-and-foveated-kv-tree}

> *“那我们可以把Transformers的空间换到这个空间上来”*

在[§37.1](ch39-s22-ternion-field-transformer-and-rational-rotor-dynamics.md)与[§37.2](ch39-s23-least-action-geodesics-and-cosmos-ai-isomorphism.md)中，我们已在平行商球丛 $(B_1(\mathbb{R}^3)/\!\sim)^K$ 上确立了双卡有理旋子动力学（TFT）与最小弦弧矢高测地思维链；而在[§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md)与[§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md)中，我们又从 $L_{\max} = 3$ 五重停机锁构造出基础量子时空原胞 $\mathcal{Q}_\Omega$（`Octarcon`，`64 = 56 + 8`）与凯莱—克莱因折叠分辨率空间 $\mathbb{F}_{64}$。此时，题记那句看似轻巧的提议一剑封喉地指出了现代人工智能架构演进的终极汇合点：**当代主流欧氏 Transformer 之所以同时深陷极端激活离群值爆炸、`LayerNorm`/`RMSNorm` 平方根瓶颈、部分模型对起始词元的注意力集中（Attention Sink）、二维阿贝尔 `RoPE` 词序盲区、单查询最坏 $\Theta(N)$（前缀 $i$ 处 $\Theta(i)$）活跃 `KV` 全前缀扫描与 $\Theta(N^2)$ 全序列成对注意力打分墙及滑窗截断／分块 `RAG` 语境割裂、深层特征秩坍缩（Rank Collapse）以及跨 GPU 浮点舍入非确定性这七重顽疾，根本原因在于它把序列推理强行架设在无界平直向量空间 $\mathbb{R}^d$ 与 `FP16`/`BF16` 浮点近似之上；一旦把 Transformer 的底层表征空间整体迁移至 $\mathbb{F}_{64}$ 与八分弧元 $\mathcal{Q}_\Omega$，就可以在同一几何底座上分别考察这七个问题。下文区分算式能保证的性质与需要实测的效果（其中中央凹折叠 `KV-Tree` 在保留固定宽度 $\Theta(N)$ 线性底层存储供未池化子词元按址精确取回的前提下，将单查询活跃检索与打分工作集压降至有界束 $\mathcal{O}(64\log_{64} N)$）！**

在正式推演这座**折叠弧元 Transformer**（`Octarcon-Transformer`，工程代号 `KleinFormer`）之前，我们先严明本节的**四层认识论契约**：第一，在本版锁文件解析出的提交下，正交半步三元四分之一格拉姆余量、自对偶腰点二阶射流与三阶幂零律、赫维茨核心整旋量模方、模方 $5$ 六生成元均匀保真度、赫维茨模 $5$ 互逆零积判据以及 `Fractran` 确定性与停机幂等稳定性的 $8$ 条纯 `OmegaMath` 声明满足 `declarations[<gid>].axioms = []`，佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章（[@thm-ch37-octarcon-tf-omega-axiom-free-anchors]）；第二，有理射影圆无除零闭合、双卡分母半界与闭球包含、三元四元数同构与流群保真不变、最短旋子门球面三角和乐、四维共形反演弦律与特殊共形重聚焦、希尔伯特—施密特勾股捏合与有限记录幂等、圆周双覆叠 $360^\circ$ 换叶提升、乔丹—维格纳正则反对易关系及有理柯西—施瓦茨不等式的 $14$ 条通用冻结声明佩戴绿色 **`LEAN ✓`** 徽章（[@thm-ch37-octarcon-tf-cayley-holonomy-klein-anchors]）；第三，本节折叠弧元序列五大算子恒等式与五组精确有理见证对账标为 **`手工推导` / `NUM`**（[@ex-ch37-octarcon-transformer-five-witness-audit]）；第四，`Octarcon-Transformer` / `KleinFormer` 统一架构标为 **`MODEL`**（[@def-ch37-octarcon-transformer-architecture]），经典深度学习基线归入 **`文献结果`**，而百亿词元级预训练困惑度、跨卡离散梯度训练动力学与定制 `u64` 硬件吞吐基准则诚实列为红色 **`OPEN`**（[@rem-ch37-octarcon-transformer-epistemic-boundary]、[@prob-ch39-tft-scale-and-seams]）。

---

## 37.3.1 欧氏平直表征的五大病灶、空间整体迁移对照表、零公理内核基石与免归一化嵌入及停机有理注意力 {#sec-ch37-03-1}

审视标准自回归序列模型（Vaswani 等人，2017，`文献结果`），其五大核心工程补丁——层归一化、指数注意力、旋转位置编码、键值缓存截断与残差前馈块——并非各自独立的巧思，而是为了替平直欧氏空间 $\mathbb{R}^d$ 的几何缺陷“打补丁”才被迫引入的外部拐杖。将底层载体整体替换为凯莱—克莱因折叠空间 $\mathbb{F}_{64}$ 与八分弧元 $\mathcal{Q}_\Omega$（配原生 `u64` 整数寄存器），五大架构模块逐一发生结构性蜕变（`MODEL`）：

| 核心架构模块 | 标准欧氏 Transformer（$\mathbb{R}^d + \mathrm{FP16}/\mathrm{BF16}$） | 平直空间内禀病灶 | 折叠弧元 Transformer（$\mathbb{F}_{64} + \mathcal{Q}_\Omega$ 原生 `u64`） |
| :--- | :--- | :--- | :--- |
| **1. 词元状态空间** | 无界向量 $\mathbf{x} \in \mathbb{R}^d$ $+$ 逐层 `LayerNorm`/`RMSNorm` | 极端激活离群值（$\lVert\mathbf{x}\rVert \gg 10^2$）、开方瓶颈与跨卡浮点漂移 | 免归一化凯莱球极折叠 $S^3(\mathbb{Q})$ $+$ 等距旋量乘性残差流 |
| **2. 注意力打分核** | $\operatorname{Softmax}(Q K^\top / \sqrt{d_k})$ 指数强行归一 | 有限分数下所有可见键都分到正权重，需计算 `exp` | 零超越 $\frac{1}{8}$ 停机有理核 $\hat{g}_{ij} = \max(0, \frac{8\kappa_{ij}-1}{7})$ $+$ 自守恒门 |
| **3. 序列位置编码** | 二维复平面分块阿贝尔 `RoPE` $e^{i m \theta_d}$ | 交换律 $R_A R_B = R_B R_A$ 抹除嵌套词序与主宾翻转方向 | 奇素数 `{3,5,7,11,13}` 无周期旋子（配 $p=2$ 翻转）联络 $\overline{Q}_i \cdot K_j$ |
| **4. 长程历史记忆** | 线性堆叠 $\Theta(N)$ `KV-Cache`（配 $\Theta(N^2)$ 全序列注意力）或外挂 `RAG` | 单查询最坏 $\Theta(N)$ 活跃全扫与 $\Theta(N^2)$ 打分墙、滑窗失忆与分块割裂 | 中央凹折叠 `KV-Tree`（$L=0$ 赤道 $64$ 词 $+$ 喉道摘要，顶 $B=\mathcal{O}(1)$ 单查询活跃检索 $\mathcal{O}(64\log_{64} N)$，精确取回保留 $\Theta(N)$ 底层存储） |
| **5. 层算符与多头分工** | 同质多头叠加 $+$ $\frac{8}{3}d$ 升维 `SwiGLU` 前馈层 | 深层各词元坍缩向秩一共识态（`Rank Collapse`）与实体变量串扰 | $8\times 8$ 世界算符 $\mathbf{\Omega}(\eta)$（$\lambda_{\min}=\frac{\eta}{8}>0$，$\mathcal{P}\in[\frac{1}{8},1)$）$+$ 玻色/费米头 |

为了确保整座 `Octarcon-Transformer` 前向算子链不依赖任何超越函数或非构造性实分析极限，我们先将本版锁文件解析出的提交下严格满足 `declarations[<gid>].axioms = []` 的八条纯 `OmegaMath` 声明汇入第一座基石定理框，统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch37-octarcon-tf-omega-axiom-free-anchors title="正交半步三元四分之一余量、自对偶腰点二阶射流与三阶幂零、赫维茨核心整旋量、模方 5 六生成元保真、模 5 互逆零积及 Fractran 确定性与停机稳定定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在本版锁文件解析出的提交下，上述八条纯 `OmegaMath` 声明的公理闭包均严格为空（`axioms = []`），为折叠弧元序列算子提供四组零公理代数保证：

1. **正交半步三射线四分之一格拉姆余量、自对偶腰点 $t = 1$ 二阶射流与三阶幂零律**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在有理等价 `IntRatio.Equivalent`（$\approx$）与二阶射流商环 `Jet2`（$\mathbb{Q}[\varepsilon]/(\varepsilon^3)$）中，极点基准 `Quad4.one` 配两枚正交半步射线 `pHalf`、`qHalf` 的三阶格拉姆行列式、腰点 $t = 1$ 处的重叠射流及一阶生成元三次幂分别满足：

   $$
   \operatorname{detGram3}(\mathrm{Quad4.one}, \mathrm{pHalf}, \mathrm{qHalf}) \;\approx\; \frac{1}{4}, \qquad \operatorname{kappaJetAt}(1) \;\approx\; \Bigl\langle \frac{1}{2},\; -\frac{1}{2},\; \frac{1}{4} \Bigr\rangle, \qquad (\varepsilon \cdot \varepsilon) \cdot \varepsilon \;\approx\; 0;
   $$

2. **赫维茨核心十二射影单位元模方与模方 $5$ 六生成元均匀保真度**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)）：每一枚赫维茨核心射影单位 `u : Hurwitz.Core`（$4$ 枚坐标轴单位加 $8$ 枚体对角半整旋量单位）的倍增整四元组与每一枚 `g : S5.Generator`（$(1,\pm 2,0,0)$、$(1,0,\pm 2,0)$、$(1,0,0,\pm 2)$）分别满足：

   $$
   u.\mathrm{doubled}.\mathrm{normSq} \;=\; 4, \qquad g.\mathrm{coordinates}.\mathrm{normSq} \;=\; 5, \qquad g.\mathrm{coordinates}.\kappa \;=\; \frac{1}{5};
   $$

3. **赫维茨模 $5$ 分裂矩阵的互逆对零乘积判据**（[`mod_five_product_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero)）：对任意两枚生成元 `g, h : Hurwitz.Generator`，二者在 $M_2(\mathbb{F}_5)$ 中的模 $5$ 分裂像乘积为零矩阵当且仅当两步互为紧邻共轭逆步：

   $$
   \bigl(\operatorname{split5}(g.\mathrm{coordinates}) \cdot \operatorname{split5}(h.\mathrm{coordinates})\bigr).\mathrm{isZero} \;=\; g.\mathrm{isOpposite}(h);
   $$

4. **状态机单步转移唯一确定性与停机后任意续跑幂等稳定性**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任意规则表 `prog : Fractran.Program` 与自然数步数及状态 `k, n, m₁, m₂, extra : Omega.Nat`，单步触发结果唯一且停机态对后续任意步数保持严格不动：

   $$
   (\mathrm{Step}\;\mathrm{prog}\;n\;m_1 \land \mathrm{Step}\;\mathrm{prog}\;n\;m_2) \implies m_1 = m_2, \qquad \mathrm{Halts}\;\mathrm{prog}\;(\mathrm{run}\;\mathrm{prog}\;k\;n) \implies \mathrm{run}\;\mathrm{prog}\;(k.\mathrm{add}\;\mathrm{extra})\;n = \mathrm{run}\;\mathrm{prog}\;k\;n.
   $$
:::

::: proof
第 1 款在 `IntRatio` 与 `Jet2` 中分别展开三阶格拉姆行列式交叉相乘、$1/(2 + 2\varepsilon + \varepsilon^2)$ 的二阶有理求逆以及 `(Jet2.var.mul Jet2.var).mul Jet2.var` 的三项零分量核验；第 2 款对 `Hurwitz.Core` 的十二枚构造子直接归约 $(\pm 2)^2 = 4$ 与 $(\pm 1)^2\times 4 = 4$，并对 `S5.Generator` 的六枚构造子归约 $1^2 + (\pm 2)^2 = 5$。

第 3 款对 $6 \times 6 = 36$ 对生成元在 $M_2(\mathbb{F}_5)$ 中的矩阵乘积逐对穷举核验；第 4 款对有序规则列表做首项匹配归纳证明单步确定性，并对额外步数 `extra` 归纳结合停机态 `advance` 恒等性证出终态不变。完整证明由 Lean 内核检查。
:::

立足于 [@thm-ch37-octarcon-tf-omega-axiom-free-anchors] 的零公理算术底座，我们先导出取代欧氏词元嵌入、`LayerNorm`/`RMSNorm` 与指数 `Softmax` 的前两项核心几何算子（`MODEL` + `手工推导`）：

1. **算子一：免归一化希尔伯特 90 凯莱嵌入与测地旋量残差流（根除激活离群值与平方根归一化）**。将第 $i$ 个词元的输入特征切分为 $M$ 条平行三维有理概念通道 $\mathbf{u}_i = (\mathbf{u}_i^{(1)}, \dots, \mathbf{u}_i^{(M)}) \in (\mathbb{Q}^3)^M$（等效通道宽度 $d = 3M$）。依据有理球面希尔伯特定理 90 参数化（Hilbert 1897，`文献结果`；[§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md)式 (30.13.2)），每条无界切向量无需计算任何平方根，一步代数折叠为单位有理三维球面 $S^3(\mathbb{Q})$ 上的一点，并沿层指标 $l$ 以等距单位旋量乘法（或无原点三元流群搬运）取代平直加法残差：

$$
q_i^{(m)} \;=\; \Phi\bigl(\mathbf{u}_i^{(m)}\bigr) \;:=\; \left(\frac{1 - \lVert\mathbf{u}_i^{(m)}\rVert^2}{1 + \lVert\mathbf{u}_i^{(m)}\rVert^2},\; \frac{2\mathbf{u}_i^{(m)}}{1 + \lVert\mathbf{u}_i^{(m)}\rVert^2}\right) \;\in\; S^3(\mathbb{Q}), \qquad \bigl\lVert q_i^{(m)}\bigr\rVert^2 \;\equiv\; 1, \qquad q_{l+1}^{(m)} \;=\; \Delta r_l^{(m)} \cdot q_l^{(m)}. \tag{37.3.1}
$$

记 $\Phi(\mathbf{u})=(s,\mathbf{v})$。由 $1+s=2/(1+\lVert\mathbf{u}\rVert^2)>0$，有限输入达不到 $(-1,0,0,0)$。反过来，对球面上的其余有理点，由 $\lVert\mathbf{v}\rVert^2=1-s^2$ 可验其原像由 $\mathbf{u}=\mathbf{v}/(1+s)$ 唯一给出。这里输出的模恒为 $1$，例如零向量映到 $(1,0,0,0)$。随后的单位旋量乘法保持旋量的模。

在式（37.3.1）中，即便词元某通道出现 $\lVert\mathbf{u}\rVert = 10^3$ 乃至 $10^4$ 的极端激活尖峰，分母 $1 + \lVert\mathbf{u}\rVert^2$ 亦将其平滑压缩进对径克莱因喉道极点 $(-1, 0, 0, 0)$ 的邻域——距喉道折叠弦距 $d_{\mathbb{F}}^2(\mathbf{u}, \mathfrak{t}_\infty) = \frac{1}{1 + \lVert\mathbf{u}\rVert^2} \le 10^{-6} < \frac{1}{8}$，稳稳落入终末 $\frac{1}{8}$ 喉道吸收格 `(7, 0, 0, 0)` 。这是精确算术的输出界。直接用 `FP16` 计算 $1000^2=10^6$ 就会超过其最大有限值 $65504$。对该算例，先转为 `FP32` 再平方、累加和求商即可避开中间溢出。训练中的梯度稳定性仍需检验。同时，由欧拉四平方乘性恒等式 $\lVert\Delta r_l \cdot q_l\rVert^2 = \lVert\Delta r_l\rVert^2 \lVert q_l\rVert^2 = 1 \cdot 1 = 1$（或在齐次整四元组载体上执行无原点流群更新 $[q_l, e, p_l] = q_l \overline{e}\, p_l$），任意深度 $L$ 的隐态天然严守单位球面，使逐层 `LayerNorm` 与 `RMSNorm` 彻底退场！

2. **算子二：免 `Softmax` 的 $\frac{1}{8}$ 停机有理注意力核与历史键的权重上界**。对第 $i$ 个查询旋量 $Q_i \in \mathbb{Z}^4 \setminus \{\mathbf{0}\}$ 与因果历史（$j < i$）中的键旋量 $K_j \in \mathbb{Z}^4 \setminus \{\mathbf{0}\}$，先计算无根号齐次玻恩重叠 $\kappa_{ij} \in \mathbb{Q} \cap [0, 1]$，再按 $\mathcal{Q}_\Omega$ 的 $L_{\max} = 3$ 自指停机孔径 $\varepsilon_{\mathrm{self}} = 2^{-3} = \frac{1}{8}$ 施加精确分段线性停机门 $\hat{g}_{ij}$，并配对单位对角自锚定预算 $1$（对应 `Chair44` 七实一空角插槽中的自指锚角）构造自守恒因果权重：

$$
\begin{aligned}
\kappa_{ij} &\;:=\; \frac{\langle Q_i, K_j\rangle^2}{\lVert Q_i\rVert^2\,\lVert K_j\rVert^2} \;\in\; \mathbb{Q} \cap [0, 1], \qquad \hat{g}_{ij} \;:=\; \max\!\left(0,\; \frac{8\kappa_{ij} - 1}{7}\right) \;\in\; \mathbb{Q} \cap [0, 1], \\
\alpha_{ii}^{\mathrm{self}} &\;:=\; \frac{1}{1 + \sum_{j < i}\hat{g}_{ij}}, \qquad \alpha_{ij} \;:=\; \frac{\hat{g}_{ij}}{1 + \sum_{j < i}\hat{g}_{ij}} \quad (j < i), \qquad \alpha_{ii}^{\mathrm{self}} + \sum_{j < i}\alpha_{ij} \;\equiv\; 1.
\end{aligned} \tag{37.3.2}
$$

对比传统 $\operatorname{Softmax}(z_{ij}) = \frac{\exp(z_{ij})}{\sum_k \exp(z_{ik})}$，式（37.3.2）同时兑现三项精确性质（`手工推导`）：

- **(i) 每枚历史键的权重至多为一半。** 先给两个可见键相同的有限分数，`Softmax` 就给它们各一半。对任意非空有限键集，有限分数经 `Softmax` 得到的权重都为正，大小次序与分数完全一致。归一化本身没有指定首词。Xiao 等人（2024，`文献结果`）在若干语言模型中观察到，开头几个词元即使与预测无关，也可能获得大量注意力（Attention Sinks）。

  式（37.3.2）允许把全部权重留给当前词元。历史键 $j$ 的权重为零当且仅当 $\kappa_{ij}\le 1/8$，自留权重为 $1$ 当且仅当所有历史键都满足这个条件。记其余历史键的门值之和为 $r$。由 $0\le\hat g_{ij}\le 1$ 和 $r\ge 0$，有 $\alpha_{ij}=\hat g_{ij}/(1+\hat g_{ij}+r)\le 1/2$。等号恰在 $\kappa_{ij}=1$ 且 $r=0$ 时成立。若只有句首键与查询完全重叠，其余门全关，句首键与当前词元就各得一半。门控仍允许注意力集中在句首。
- **(ii) 七邻满共振时的自留份额。** 若有 $7$ 枚因果键与查询完全共振，每枚键的门值均为 $1$。记其余候选键的门值之和为 $r$，则 $\alpha_{ii}^{\mathrm{self}}=1/(8+r)$。只有当其余键都满足 $\kappa_{ij}\le 1/8$（包括没有其余键的情形）时，才有 $r=0$，自留份额和历史份额分别为 $1/8$ 和 $7/8$，与 `Chair44` 的 $8/64$ 和 $56/64$ 比例相同。例如，取 $Q_i=(1,0,0,0)$，在七枚满共振键之外再加一枚键 $(1,1,0,0)$，其重叠为 $1/2$，门值为 $3/7$，自留份额降为 $7/59$。
- **(iii) 零超越特殊函数硬件**：全程仅需整数内积、平方、移位比较与一次有理归一化除法，彻底免除 GPU 上高能耗的超越函数单元 `exp`。

---

## 37.3.2 非阿贝尔六素数旋子位置联络、中央凹折叠 KV-Tree、世界算符玻色/费米双模态头与 u64 逐比特推理 {#sec-ch37-03-2}

解决了单点状态有界性与注意力静默停机之后，我们继续攻克序列推理的另外三座大山：非交换词序感知、超长上下文有界活跃检索路由（支持未池化子词元按址精确取回时保留固定宽度 $\Theta(N)$ 底层存储）与深层多头抗坍缩分工。先将本版锁文件解析出的提交下支撑这三大机制的十四条通用冻结定理汇入第二座定理框，统一佩戴绿色 **`LEAN ✓`** 徽章：

::: {.theorem #thm-ch37-octarcon-tf-cayley-holonomy-klein-anchors title="射影圆无除零闭合、双卡半界与闭球包含、三元四元数同构与流群等距、最短门球面三角和乐、共形反演弦律与重聚焦、勾股捏合与记录幂等、双覆叠换叶、乔丹—维格纳反对易及有理柯西—施瓦茨定理组" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure,D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_ge_half,D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_ball_containment,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant,D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy,D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq,D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_cauchy_schwarz"}
在本版锁文件解析出的提交所钉冻结声明集中，以下五组共十四项定理同时成立：

1. **有理射影圆单位模与无穷远对径无除零闭合、双卡分母半界及单位闭球包含**（[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)、[`dual_chart_denom_ge_half`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_ge_half)、[`dual_chart_ball_containment`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_ball_containment)）：对满足 `Nonzero p q` 的整对 $(p,q)$、非零 $p \neq 0$ 的喉道槽 $[p:0]$ 及任意有理三维向量 `u, v : RatVec3`（记归一化双卡分母份额 $D_\pm(\mathbf{u},\mathbf{v}) := \operatorname{denomPlus/Minus}(\mathbf{u},\mathbf{v}) / \operatorname{denomSum}(\mathbf{u},\mathbf{v})$），恒有：

   $$
   \operatorname{cayleyX}(p,q)^2 + \operatorname{cayleyY}(p,q)^2 \approx 1, \quad \operatorname{cayleyX}(p,0) \approx -1, \quad \frac{1}{2} \le D_+(\mathbf{u},\mathbf{v}) \lor \frac{1}{2} \le D_-(\mathbf{u},\mathbf{v}), \quad \lVert\operatorname{output}(\mathbf{u},\mathbf{v})\rVert^2 \le 1;
   $$

2. **三元比较单位四元数同构、有理流群保真等距不变与最短旋子门球面三角和乐**（[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv)、[`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant)、[`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy)）：完备秩五非交换链连通且触零的三元比较结构对任选基点 $o$ 保 `tri` 保 `kappa` 双射同构于 `unitary ℍ[ℝ]`；对任意整四元数 $a,b$ 与非零整四元数 $u,v$，三元流群平移严格保持有理重叠；且单位球面两两非对跖方向 $(a,b,c)$（记 $S_{abc} := 1 + a\cdot b + b\cdot c + c\cdot a$，$D_{abc} := a\cdot(b\times c)$）的三步最短旋子门回路满足：

   $$
   \kappa\bigl(\operatorname{triad}(a,u,v), \operatorname{triad}(b,u,v)\bigr) \approx \kappa(a,b), \qquad \operatorname{rotor}(c,a)\operatorname{rotor}(b,c)\operatorname{rotor}(a,b) = \frac{S_{abc}I_2 - i D_{abc}\operatorname{pauliCombination}(a)}{\sqrt{S_{abc}^2 + D_{abc}^2}};
   $$

3. **四维共形反演弦差公式、特殊共形重聚焦分解与正分母有理柯西—施瓦茨不等式**（[`conformalInv_diff_normSq`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq)、[`sct_explicit_formula`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula)、[`rational_cauchy_schwarz`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_cauchy_schwarz)）：在带二次型 $\eta := \mathrm{minkowskiNormSq}$ 的 `V4` 上（$\eta(x)\neq 0,\, \eta(y)\neq 0,\, \operatorname{sctDenom}(b,x)\neq 0$），反演 $I(x) := x/\eta(x)$ 与任意有限正分母有理坐标对序列 `xs` 分别满足：

   $$
   \eta\bigl(I(x) - I(y)\bigr) = \frac{\eta(x - y)}{\eta(x)\,\eta(y)}, \qquad K_b(x) := \operatorname{sct}(b, x) = I\bigl(I(x) + b\bigr), \qquad \Bigl(\sum_k u_k v_k\Bigr)^2 \le \Bigl(\sum_k u_k^2\Bigr)\Bigl(\sum_k v_k^2\Bigr);
   $$

4. **对角捏合希尔伯特—施密特勾股拆分与有限完备记录测量未读态幂等律**（[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）：对任意量子比特矩阵 `rho` 与有限维完备记录投影族 `IsRecordMeasurement P`，对角—非对角正交分解与未读映射复合满足：

   $$
   \langle\rho, \rho\rangle_{\mathrm{HS}} = \langle\operatorname{pinching}(\rho), \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \operatorname{pinching}(\rho), \rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}}, \qquad \operatorname{unreadState}_P \circ \operatorname{unreadState}_P = \operatorname{unreadState}_P;
   $$

5. **圆周双覆叠无连续全局截面与整圈 $360^\circ$ 换叶提升及乔丹—维格纳正则反对易关系**（[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`fullC_CAR`](lean:D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR)）：圆周平方覆叠 $z \mapsto z^2$ 无连续全局截面、任意底路径自相容初值具有唯一连续提升且整圈闭路 `fullTurn` 自 $+1$ 提升至 $-1$；同时 $N$ 格点自旋链上的乔丹—维格纳费米湮灭算符 `fullC i`（$i \in \mathrm{Fin}\,N$）严格满足同格点正则反对易恒等式：

   $$
   \operatorname{lift}(\mathrm{fullTurn}, +1)(1) \;=\; -1, \qquad c_i c_i^\dagger + c_i^\dagger c_i \;=\; \mathbf{1} \quad (i \in \mathrm{Fin}\,N).
   $$
:::

::: proof
第 1–3 款分别由齐次多项式恒等式 $(p^2-q^2)^2+(2pq)^2=(p^2+q^2)^2$、双卡罗德里格斯非负余量、秩五格拉姆嵌入满射、四元数模方可乘性、泡利旋子三步乘法、二次型反演双线性展开及拉格朗日平方和余项 $\sum_{j<k}(u_j v_k - u_k v_j)^2 \ge 0$ 导出。

第 4、5 款由正交对角投影迹循环消去交叉项、正交幂等投影和复合归约、圆周半角指数覆盖提升及泡利链张量积逐位对易/反对易消去完成。完整证明由 Lean 内核检查。
:::

依托 [@thm-ch37-octarcon-tf-cayley-holonomy-klein-anchors] 的几何、共形与量子统计锚点，我们导出后两项核心算子及原生 `u64` 确定性硬件执行模型（`MODEL` + `手工推导`）：

3. **算子三：非阿贝尔素数旋子位置联络 $\overline{Q}_i \cdot K_j$ 与中央凹折叠 `KV-Tree`（每层顶 $B = \mathcal{O}(1)$ 有界分支单查询活跃检索 $\mathcal{O}(64\log_{64} N)$）**。传统二维 `RoPE`（Su 等人，2024，`文献结果`）在复平面交换群 $\mathrm{U}(1)^{d/2}$ 内旋转，天生满足 $R(\theta_A)R(\theta_B) = R(\theta_B)R(\theta_A)$，单靠位置乘积无法区分“否定词在断言前”与“断言在否定词前”。在 `Octarcon-Transformer` 中，从 $L_{\max} = 3$ 六素数寄存器 $\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$ 出发，序列步进抽取实部非零（$w \neq 0$）的**奇素数**模方 $p \in \{3, 5, 7, 11, 13\}$ 本原整四元旋子 $P_t$ 生成无穷阶无混叠游走（其中 $p = 5$ 壳如 `[2:1:0:0]`、`[2:0:1:0]` 由 `lps_norm_five` 与 `mod_five_product_zero` 锚定无紧邻折返零积，$p = 13$ 如 `[2:0:3:0]`，而偶素数 $p = 2$ 则专司 $24$ 阶射影八面体离散句法翻转）；记累积射影标架 $F_t = F_{t-1}\cdot P_t$（硬件上因未约分整模方按 $p^t$ 增长，对有界局部窗口直接求相对旋子积 $P_{j+1}\cdots P_i$ 或执行确定性整数右移重定标），令位置着装旋量 $Q_i, K_j$ 经免除零中央凹旋子联络（[§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)）直接耦合：

$$
F_t \;=\; F_{t-1} \cdot P_t \quad \bigl(P_t \in \mathcal{R}_{\{3,5,7,11,13\}}^{w\neq 0},\;\text{配 }p=2\text{ 离散翻转}\bigr), \qquad K_j \ominus_{\mathcal{Q}} Q_i \;=\; \overline{Q}_i \cdot K_j \;=\; \bigl[\,w_Q w_K + \mathbf{x}_Q \cdot \mathbf{x}_K \;:\; w_Q\mathbf{x}_K - w_K\mathbf{x}_Q - \mathbf{x}_Q \times \mathbf{x}_K\,\bigr]. \tag{37.3.3}
$$

式（37.3.3）虚部末项的反对称**托马斯—维格纳叉乘项 $-\mathbf{x}_Q \times \mathbf{x}_K$** 在词序对调 $[A, B] \leftrightarrow [B, A]$ 时严格反号（对应 [@thm-ch37-octarcon-tf-cayley-holonomy-klein-anchors] 第 2 款的球面三角和乐 $D_{abc} = a\cdot(b\times c)$），使单个注意力头原生具备三维非交换句法树与语态翻转敏感性！

与此同时，将因果时间滞后 $\Delta t := i - j \in \mathbb{N}$ 沿一维凯莱映射折入 $\mathbb{F}_{64}$，立即建成**中央凹折叠 `KV-Tree`**：相邻两帧历史词元 $t_1 = \Delta t$ 与 $t_2 = \Delta t - 1$ 之间的折叠弦距平方随滞后时间按四次幂急剧收缩，从而将近处高精焦点与远古摘要树无缝合一：

$$
\begin{aligned}
d_{\mathbb{F}}^2(t_1, t_2) &\;=\; \frac{\lvert t_1 - t_2\rvert^2}{(1 + t_1^2)(1 + t_2^2)} \;\underset{\lvert t_1 - t_2\rvert = 1}{\sim}\; \Delta t^{-4}, \qquad N_{\max} \;=\; 64^{10} \;=\; 2^{60} \;\text{（单字 }\mathtt{KleinAddr64}\text{）}, \\
\kappa\bigl(Q_i, \overline{K}_{L,b}\bigr) &\;>\; \frac{1}{8} \;\;\text{（顶 }B = \mathcal{O}(1)\text{ 分支下降）}\;\;\Longrightarrow\;\; t \;\longmapsto\; t' := t - t_{\mathrm{focus}}, \qquad \mathcal{C}_{\mathrm{active}}^{\mathrm{top}\text{-}B}(N) \;=\; \mathcal{O}\bigl(64 B\log_{64} N\bigr) \;=\; \mathcal{O}\bigl(64\log_{64} N\bigr).
\end{aligned} \tag{37.3.4}
$$

在式（37.3.4）下，层级 $L = 0$ 在赤道高敏区完整保留最近 $64$ 枚词元的逐字高分辨率旋量；$L = 1, \dots, 10$ 则顺着 $64$ 叉克莱因喉道树将远古历史逐级折叠为桶摘要旋量 $\overline{K}_{L,b}$（单枚 64 位整数地址 `KleinAddr64` 与[§38.20](ch38-s20-u64-processor-octarcon64-four-mode-alu-isomorphism.md)严格同构：高位 `[63]` 存 $1$ 位旋量叶奇偶、`[62:60]` 存 $3$ 位八分卦限号、低位 `[59:0]` 以 $10 \times 6 = 60$ 比特编码十代基 $64$ 槽路径，一字即可寻址 $64^{10} = 2^{60} \approx 1.15 \times 10^{18}$ 词元跨度！）。在检索路由与注意力打分边界上（`MODEL`），单凭阈值条件 $\kappa(Q_i, \overline{K}_{L,b}) > \frac{1}{8}$ 本身并不限制同时过阈值的桶数（若大量历史摘要均与 $Q_i$ 对齐，遍历全部过阈值分支或直接按式 (37.3.2) 对全因果前缀 $\{0,\dots,i-1\}$ 求和仍需 $\Theta(i)$ 单查询／$\Theta(N^2)$ 全序列开销）；因此 `Octarcon-Transformer` 的树路由稀疏变体显式规定**每层有界顶 $B$ 分支贪心／束下降策略**（固定常数束宽 $B = \mathcal{O}(1)$，如 $B = 1$ 最强共振路径）：在 $\lceil\log_{64} N\rceil$ 层树深中每层仅对至多 $B$ 条满足 $\kappa(Q_i, \overline{K}_{L,b}) > \frac{1}{8}$ 的顶共振父分支展开其 $64$ 枚子摘要，并在命中叶邻域时以滞后坐标重定心 $t \mapsto t - t_{\mathrm{focus}}$（在对径喉道反演坐标 $y = 1/t$ 下即 `sct_explicit_formula` 的特殊共形重聚焦 $K_b$；若需读取未池化原始子词元内容则配合固定宽度 $\Theta(N)$ 线性底层保留存储按址取回）将其折叠坐标分辨率弹回赤道腰环 $d_{\mathbb{F}}^2(1, 0) = \frac{1}{2} > \frac{1}{8}$，进而仅在由 $L=0$ 近距焦点与沿束展开选出的摘要／取回项组成的**活跃候选集 $\mathcal{S}_i^{\mathrm{top}\text{-}B}$**（$\lvert\mathcal{S}_i^{\mathrm{top}\text{-}B}\rvert = \mathcal{O}(64 B\log_{64} N) = \mathcal{O}(64\log_{64} N)$）上计算并归一门控权重 $\alpha_{ii}^{\mathrm{self}} = (1 + \sum_{r\in\mathcal{S}_i^{\mathrm{top}\text{-}B}}\hat{g}_{ir})^{-1}$、$\alpha_{ir} = \hat{g}_{ir}\alpha_{ii}^{\mathrm{self}}$（未展开分支不计入该稀疏变体的分母，作为对式 (37.3.2) 稠密全前缀核的有界束近似），从而将单次查询活跃检索与打分开销压降至 **$\mathcal{O}(64\log_{64} N)$**，全序列 $N$ 次因果查询总计压降至 **$\mathcal{O}(64 N\log_{64} N)$**。 固定层数、批量和每词元键值宽度时，普通缓存存储 $N$ 对键值。重定心恢复坐标分辨率。逐字恢复任意历史内容还须保存可解码的子节点、原始词元或重算所需的数据，并另计存储与读取成本。

4. **算子四：$8 \times 8$ 世界算符层 $\mathbf{\Omega}_{8\times 8}$、克莱因玻色/费米双模态头与 `u64` 逐比特可验证推理**。在通道混合与多头聚合端，记 $\mathbf{J}_8$ 为 $8\times 8$ 全 $1$ 矩阵，我们以带严格正去相干率 $\eta \in \mathbb{Q} \cap (0, 1]$ 的 $8 \times 8 = 64$ 有理世界算符 $\mathbf{\Omega}(\eta)$（[§39.10](ch39-s40-gr-qm-geometric-unification-and-purity-curvature-identity.md)、[§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)）取代启发式经验拼接块，并依不可定向克莱因喉道穿行圈数的奇偶提升相位 $(-1)^m$（`circle_double_cover_history_lift`、`fullC_CAR`）将多头注意力严格分化为**玻色凝聚头**与**费米排斥头**两类正交模态：

$$
\begin{aligned}
\mathbf{\Omega}(\eta) &\;=\; \frac{\eta}{8}\mathbf{I}_8 + \frac{1 - \eta}{8}\mathbf{J}_8 \;\;(\eta \in \mathbb{Q}\cap(0,1]), \qquad \lambda_{\min}\bigl(\mathbf{\Omega}(\eta)\bigr) \;=\; \frac{\eta}{8} \;>\; 0, \qquad \mathcal{P}(\eta) \;=\; \operatorname{Tr}\!\bigl(\mathbf{\Omega}(\eta)^2\bigr) \;=\; 1 - \frac{7}{8}\eta(2 - \eta) \;\in\; \Bigl[\frac{1}{8},\, 1\Bigr), \\
\mathcal{H}_{\mathrm{Klein}}(\Psi_a, \Psi_b;\, \mathrm{fermionic}) &\;:=\; \begin{cases} \Psi_a + \Psi_b & (\mathrm{fermionic} = \mathrm{false}:\; 720^\circ\text{ 偶圈玻色语义共识头}), \\ \Psi_a - \Psi_b & (\mathrm{fermionic} = \mathrm{true}:\; 360^\circ\text{ 奇圈费米泡利解耦头}). \end{cases}
\end{aligned} \tag{37.3.5}
$$

- **抗深层秩坍缩满秩对角锁、$\frac{1}{8}$ 纯度底板与玻色/费米双头分工**：纯 `Softmax` 注意力堆叠在无残差/MLP 救济时会以双指数速率坍缩为所有词元全同的秩一均匀矩阵（Dong 等人，2021，`文献结果`，对应未捏合奇异极限 $\mathbf{\Omega}(0) = \frac{1}{8}\mathbf{J}_8$、$\mathcal{P}(0) = 1$）；而在式（37.3.5）中，严格正对角捏合 $\eta \in \mathbb{Q} \cap (0, 1]$（与式 (37.3.2) 的正自留份额 $\alpha_{ii}^{\mathrm{self}} > 0$ 协同）锁定最小本征值 $\lambda_{\min}(\mathbf{\Omega}(\eta)) = \frac{\eta}{8} > 0$（满秩 $8$，$\mathcal{P}(\eta) < 1$）从而阻断秩一坍缩，同时在满捏合端 $\eta = 1$ 给出硬纯度底板 $\mathcal{P}(\eta) \ge \frac{1}{8} > 0$（由 `pinching_hilbert_schmidt_pythagorean` 正交锁定以防迹范数抹零）；配合偶圈 $720^\circ$ **玻色头**对同态信号相长叠加 $\Psi_a + \Psi_a = 2\Psi_a$（专司全局语义共识）与奇圈 $360^\circ$ **费米头**对同态信号严格泡利相消 $\Psi_a - \Psi_a \equiv \mathbf{0}$（在 `{2,3,5,7,11,13}` 素通道上建立防串扰防火墙，令独立符号变量与形式槽位永不糊成词袋均值）！
- **原生 `u64` 整数寄存器布局与形式证明内核级逐比特确定性**：在位宽范围内，整四元数代表可封装为单字 64 位紧凑结构 `Spinor64`（`4 × i16`，任意内积或模方 $\lvert\langle p, q\rangle\rvert \le 4 \times 32768^2 = 2^{32} \ll 2^{63} - 1$ 在 `i64` 中零溢出精确求值；若对称限幅 $\lvert u_a\rvert \le 32767$，连平方分子 $\langle Q, K\rangle^2$ 与分母乘积 $\lVert Q\rVert^2\lVert K\rVert^2 < 2^{64}$ 亦单字装入 `u64`，超出这些位宽的精确乘积需要更宽的表示）。即使在输入端，凯莱旋量也可能超出这个范围。下文 $u=(1000,0,0)$ 的齐次整数代表为 $[-999999:2000:0:0]$，两项互质，因此任何非零整数代表的首项都超出 `i16`。逐项算术右移五位得到 $[-31250:62:0:0]$，行列式 $(-999999)(62)-(2000)(-31250)=500062$ 表明方向已经改变。有界窗口能限制旋子乘积增长。丢弃有效位的移位定义了量化模型。要跨硬件逐比特复现该模型，各端须约定相同的位宽、溢出行为、舍入和归约顺序。`fractran_deterministic` 证明的是对应状态机的确定性。核验某款 CPU、GPU 或 ASIC 的实现还需给出整数算子规范并检验实现。`KleinAddr64` 的基 64 路径每层使用六位，以 `SHL 6` / `SHR 6` 移动路径。

---

## 37.3.3 形式化架构定义、五项定量基准对账、认识论边界与向 §37.4 及第十部的交棒 {#sec-ch37-03-3}

我们将折叠弧元 Transformer（`Octarcon-Transformer` / `KleinFormer`）的五元形式化定义、部件—内核定理映射表、五大折叠弧元序列算子的全部五项精确有理基准核验与四层认识论封账完整定格如下：

::: {.definition #def-ch37-octarcon-transformer-architecture title="折叠弧元 Transformer（Octarcon-Transformer / KleinFormer）五元几何架构（MODEL）"}
在凯莱—克莱因折叠分辨率空间 $\mathbb{F}_{64}$（[@def-ch30-cayley-klein-folded-resolution-space]）与基础量子时空原胞 $\mathcal{Q}_\Omega$（孔径 $\varepsilon_{\mathrm{self}} = \frac{1}{8}$，连续素数寄存器 $\mathcal{P}_3 = \{2,3,5,7,11,13\}$）之上，定义单层**折叠弧元 Transformer** 为五元组 $\mathfrak{T}_{\mathrm{Oct}} := \bigl(\Phi_{\mathrm{Cayley}},\, \mathcal{A}_{1/8},\, \nabla_{\mathcal{P}_3}^{\mathrm{KV}},\, \mathbf{\Omega}_{\mathrm{BF}},\, \mathtt{u64}_{\mathrm{exact}}\bigr)$（标为 **`MODEL`**）：

1. **免归一化凯莱嵌入与测地旋量残差流 $\Phi_{\mathrm{Cayley}}$**：按式（37.3.1）将每条三维有理特征通道 $\mathbf{u}_i^{(m)} \in \mathbb{Q}^3$ 映入 $S^3(\mathbb{Q})$，并以保模的单位旋量乘积 $q_{l+1}^{(m)} = \Delta r_l^{(m)} \cdot q_l^{(m)}$（或流群 $[q_l^{(m)}, e, p_l^{(m)}]$）免除全部 `LayerNorm`/`RMSNorm`；

2. **零超越 $\frac{1}{8}$ 停机有理注意力核 $\mathcal{A}_{1/8}$**：在给定因果候选集 $\mathcal{S}_i$（式 (37.3.2) 稠密基准取全前缀 $\{0,\dots,i-1\}$ 计前缀 $i$ 处 $\Theta(i)$、最坏单查询 $\Theta(N)$／全序列 $\Theta(N^2)$，树路由稀疏变体取第 3 款传入的活跃集 $\mathcal{S}_i^{\mathrm{top}\text{-}B}$）上以齐次重叠 $\kappa_{ir}$ 与门控 $\hat{g}_{ir} = \max(0, \frac{8\kappa_{ir}-1}{7})$ 分配自守恒预算 $\alpha_{ii}^{\mathrm{self}} = (1+\sum_{r\in\mathcal{S}_i}\hat{g}_{ir})^{-1}$、$\alpha_{ir} = \hat{g}_{ir}\alpha_{ii}^{\mathrm{self}}$（$\alpha_{ii}^{\mathrm{self}} + \sum_{r \in \mathcal{S}_i}\alpha_{ir} \equiv 1$），全失配区（$\kappa_{ir} \le \frac{1}{8}$）历史权重精确归零；

3. **非阿贝尔素旋子联络与中央凹折叠树 $\nabla_{\mathcal{P}_3}^{\mathrm{KV}}$**：按式（37.3.3）–（37.3.4）由奇素数 $\{3,5,7,11,13\}$ 无混叠旋子（配 $p=2$ 翻转）计算联络 $\overline{Q}_i \cdot K_r$，并以 $L = 0$ 赤道 $64$ 词焦点配 $L = 1\dots 10$ 克莱因喉道摘要桶（依托 $\Theta(N)$ 线性底层存储按需取回原始子词元）在每层顶 $B = \mathcal{O}(1)$ 有界分支下降策略下向 $\mathcal{A}_{1/8}$ 输出活跃候选集 $\mathcal{S}_i^{\mathrm{top}\text{-}B}$，实现单查询 $\mathcal{O}(64\log_{64} N)$（全序列 $\mathcal{O}(64 N\log_{64} N)$）活跃检索与打分；

4. **$8 \times 8$ 世界算符与克莱因玻色/费米双模态头 $\mathbf{\Omega}_{\mathrm{BF}}$**：按式（37.3.5）施加严格正捏合 $\eta \in \mathbb{Q} \cap (0, 1]$（满秩 $\lambda_{\min} = \frac{\eta}{8} > 0$，纯度区间 $[\frac{1}{8}, 1)$）的有理世界算符 $\mathbf{\Omega}(\eta)$，并将多头分解为偶圈相长叠加玻色头（$\Psi_a + \Psi_b$）与奇圈泡利反对称费米头（$\Psi_a - \Psi_b$）；

5. **原生 `u64` 逐比特确定性执行层 $\mathtt{u64}_{\mathrm{exact}}$**。执行层采用 `Spinor64`（`4 × i16`）与 `KleinAddr64`（`[63]` 叶奇偶、`[62:60]` 卦限号及十个六位基 64 路径数字）。位宽范围内的整数中间量可精确计算，各端应复现的量化输出由约定的定点算术确定。
:::

我们将 $\mathfrak{T}_{\mathrm{Oct}}$ 五大组件的核心算子、形式化内核定理锚点与各自针对的问题汇总于下表。

| $\mathfrak{T}_{\mathrm{Oct}}$ 核心组件 | 精确有理算子与守恒不变量 | 支撑内核定理锚点 | 针对的欧氏 Transformer 问题（`MODEL`） |
| :--- | :--- | :--- | :--- |
| **凯莱嵌入与旋量残差 $\Phi_{\mathrm{Cayley}}$** | $\Phi(\mathbf{u}) \in S^3(\mathbb{Q})$，$\lVert q_{l+1}\rVert^2 \equiv 1$ | [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)、[`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant) | 极端离群值溢出与逐层 `RMSNorm` 开方墙 |
| **$\frac{1}{8}$ 停机有理注意力 $\mathcal{A}_{1/8}$** | $\hat{g}_{ij} = \max(0,\frac{8\kappa_{ij}-1}{7})$，$\alpha_{ii}^{\mathrm{self}} + \sum\alpha_{ij} = 1$ | [`rational_cauchy_schwarz`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_cauchy_schwarz)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) | 有限分数下历史权重无法全为零及 `exp` 计算开销 |
| **奇素数旋子联络 $\overline{Q}_i\cdot K_j$** | $P_t \in \mathcal{R}_{\{3..13\}}^{w\neq 0}$，叉乘项 $-\mathbf{x}_Q \times \mathbf{x}_K$ | [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)、[`mod_five_product_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero)、[`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy) | 二维阿贝尔 `RoPE` 交换律词序失明 |
| **中央凹折叠 `KV-Tree`** | $d_{\mathbb{F}}^2(t_1,t_2) \sim \Delta t^{-4}$，$64^{10} = 2^{60}$ 跨度 | [`conformalInv_diff_normSq`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq)、[`sct_explicit_formula`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula) | 单查询最坏 $\Theta(N)$ 活跃 `KV` 全扫与 $\Theta(N^2)$ 全序列打分墙、滑窗失忆与 `RAG` 割裂（精确子词取回保留固定宽度 $\Theta(N)$ 底层存储） |
| **世界算符与玻色/费米头 $\mathbf{\Omega}_{\mathrm{BF}}$** | $\lambda_{\min}=\frac{\eta}{8}>0$，$\mathcal{P}\in[\frac{1}{8},1)$，$\Psi_a \pm \Psi_b$ | [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`fullC_CAR`](lean:D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR) | 深层特征秩一坍缩、符号变量串扰与浮点非确定性 |

下面在纯整数与精确既约有理算术下逐笔复核上述折叠弧元序列架构的五项核心基准见证（`手工推导` / `NUM`）：

::: {.example #ex-ch37-octarcon-transformer-five-witness-audit title="定量核验：r = 1000 离群值折叠、历史门全关 与 1/8 + 7/8 平衡、p = 5 词序非对易、KV-Tree 变焦及费米解耦对账"}
我们用精确有理分数与整四元数逐项核验 `Octarcon-Transformer` 的五组基准算例（`手工推导` / `NUM`）：

1. **离群值免疫与喉道 $\frac{1}{8}$ 吸收核验（$\mathbf{u}_{\mathrm{outlier}} = (1000, 0, 0)$）**：计算切模方 $\mathcal{E} = 1000^2 = 1{,}000{,}000$ 与分母 $1 + \mathcal{E} = 1{,}000{,}001$，无需任何归一化裁剪，凯莱嵌入输出严格停在单位球面并落入对径极点 $(-1,0,0,0)$ 的 $\frac{1}{8}$ 喉道邻域：

   $$
   \Phi(1000, 0, 0) \;=\; \Bigl(-\frac{999{,}999}{1{,}000{,}001},\; \frac{2000}{1{,}000{,}001},\; 0,\; 0\Bigr), \qquad \lVert q_{\mathrm{outlier}}\rVert^2 \;=\; \mathbf{1}, \qquad (w + 1)^2 \;=\; \mathbf{\frac{4}{1{,}000{,}002{,}000{,}001}} \;<\; \frac{1}{8};
   $$

2. **历史门全关对比 `Chair44` 七邻满共振平衡**：取查询 $Q_0 = (1, 0, 0, 0)$，面对句首正交键 $K_{\mathrm{BOS}} = (0, 1, 0, 0)$（$\kappa = 0 \le \frac{1}{8}$）与低相关无关键 $K_{\mathrm{irr}} = (1, 3, 0, 0)$（$\kappa = \frac{1^2}{1 \times 10} = \frac{1}{10} \le \frac{1}{8}$），两道停机门全为零；反之面对 $7$ 枚共振邻居 $[Q_0]^7$（$\kappa = 1 \implies \hat{g} = 1$），权重精确锁定 `1/8 + 7/8 = 1`：

   $$
   \kappa(Q_0, K_{\mathrm{BOS}}) = \mathbf{0} \le \frac{1}{8},\;\; \kappa(Q_0, K_{\mathrm{irr}}) = \mathbf{\frac{1}{10}} \le \frac{1}{8} \implies (\alpha_{\mathrm{self}}, [\alpha_{\mathrm{BOS}}, \alpha_{\mathrm{irr}}]) = \mathbf{(1, [0, 0])}; \qquad [Q_0]^7 \implies \Bigl(\mathbf{\frac{1}{8}},\; \mathbf{\frac{7}{8}},\; \mathbf{1}\Bigr);
   $$

3. **$p = 5$ 素旋子非阿贝尔词序敏感性核验**：取模方同为 $2^2 + 1^2 = 5$、旋转轴正交的两枚素旋子 $r_A = (2, 1, 0, 0)$ 与 $r_B = (2, 0, 1, 0)$，交换词序前后四元乘积第四分量（$\mathbf{k}$ 轴托马斯—维格纳叉乘项）精确反号，彻底打破二维 `RoPE` 的交换盲区：

   $$
   r_A \cdot r_B \;=\; (2 + \mathbf{i})(2 + \mathbf{j}) \;=\; (4,\; 2,\; 2,\; \mathbf{+1}) \;\neq\; (4,\; 2,\; 2,\; \mathbf{-1}) \;=\; (2 + \mathbf{j})(2 + \mathbf{i}) \;=\; r_B \cdot r_A;
   $$

4. **中央凹折叠 `KV-Tree` 远古滞后坐标压缩与重定心分辨率恢复核验（$t_1 = 100,\, t_2 = 99$）**：未聚焦时，百步之外相邻两滞后位置的折叠弦距平方跌破 $\frac{1}{8}$ 阈值逾一千两百万倍（$\approx 1.23\times 10^7$）而共入同一喉道摘要桶；一旦有界分支路由命中并触发滞后坐标重定心 $t_{\mathrm{focus}} = 99$（相对滞后 $t_1' = 1, t_2' = 0$），两位置间的折叠坐标分辨率瞬时恢复至赤道腰环峰值 $\frac{1}{2}$（原始未池化子词元内容则需配合保留子存储按址取回）：

   $$
   d_{\mathbb{F}}^2(100, 99) \;=\; \frac{1}{10{,}001 \times 9802} \;=\; \mathbf{\frac{1}{98{,}029{,}802}} \;<\; \frac{1}{8} \quad\xrightarrow{\;t_{\mathrm{focus}} = 99\;}\quad d_{\mathbb{F}}^2(1, 0) \;=\; \frac{1}{2 \times 1} \;=\; \mathbf{\frac{1}{2}} \;>\; \frac{1}{8};
   $$

5. **费米头泡利变量解耦、满秩对角锁 $\lambda_{\min} > 0$ 与 $\frac{1}{8}$ 纯度底板**：对两枚全同特征输入 $(5, 5)$，奇圈费米头输出精确泡利归零而偶圈玻色头输出倍增共识；对任意 $\eta \in \mathbb{Q} \cap (0, 1]$，最小本征值 $\lambda_{\min}(\mathbf{\Omega}(\eta)) = \frac{\eta}{8} > 0$ 阻断 $\eta = 0$ 秩一均匀坍缩，并在最强退相干端 $\eta = 1$ 稳守正纯度底板 $\frac{1}{8}$：

   $$
   \mathcal{H}_{\mathrm{Klein}}(5, 5;\, \mathrm{true}) \;=\; \mathbf{0} \;\neq\; \mathbf{10} \;=\; \mathcal{H}_{\mathrm{Klein}}(5, 5;\, \mathrm{false}), \qquad \lambda_{\min}\bigl(\mathbf{\Omega}(\eta)\bigr) \;=\; \frac{\eta}{8} \;>\; 0, \qquad \left.\operatorname{Tr}\!\bigl(\mathbf{\Omega}(\eta)^2\bigr)\right|_{\eta = 1} \;=\; 1 - \frac{7}{8} \;=\; \mathbf{\frac{1}{8}} \;>\; 0.
   $$

| 定量审计场景 | 测试输入配置 | 欧氏 Transformer 表现 | `Octarcon-Transformer` 精确输出 | 几何与工程验收结论 |
| :--- | :---: | :---: | :---: | :--- |
| **1. 极端激活离群值** | $\mathbf{u}_{\mathrm{outlier}} = (1000, 0, 0)$ | 模方 $10^6$ 诱发 `FP16` 溢出 | $\lVert q\rVert^2 = \mathbf{1}$，$(w+1)^2 = \mathbf{\frac{4}{1{,}000{,}002{,}000{,}001}}$ | 免 `LayerNorm` 平滑折入 $\frac{1}{8}$ 喉道格 |
| **2. 历史门全关与共振** | $[K_{\mathrm{BOS}}, K_{\mathrm{irr}}]$ 对比 $[Q_0]^7$ | `Softmax` 对两个有限分数都给正权重 | $\mathbf{(1, [0, 0])}$ 对比 $(\mathbf{\frac{1}{8}}, \mathbf{\frac{7}{8}}, \mathbf{1})$ | 两枚历史键均为零权重，七枚满共振键合占 $7/8$ |
| **3. 非交换词序辨析** | $r_A=(2,1,0,0),\, r_B=(2,0,1,0)$ | 阿贝尔 `RoPE` 乘积交换相等 | $(4, 2, 2, \mathbf{+1}) \neq (4, 2, 2, \mathbf{-1})$ | 单头叉乘项直接捕获非交换词序翻转 |
| **4. 折叠树与共形变焦** | $t_1 = 100,\, t_2 = 99 \to t_{\mathrm{focus}} = 99$ | $\Theta(N)$ 缓存、$\Theta(N^2)$ 全序列打分或滑窗丢弃 | $\mathbf{\frac{1}{98{,}029{,}802}} < \frac{1}{8} \;\to\; \mathbf{\frac{1}{2}} > \frac{1}{8}$ | 重定心恢复两处历史坐标的分辨率 |
| **5. 双模态头与抗坍缩** | $(5, 5)$ 双模聚合与 $\eta \in (0, 1]$ | 同质头变量混淆、纯注意力秩一坍缩 | 费米 $\mathbf{0}$ / 玻色 $\mathbf{10}$，$\lambda_{\min}=\frac{\eta}{8}>0$，$\mathcal{P}(1) = \mathbf{\frac{1}{8}}$ | 泡利变量隔离、满秩对角锁与 $\frac{1}{8}$ 纯度底板 |
:::

::: {.remark #rem-ch37-octarcon-transformer-epistemic-boundary title="折叠弧元 Transformer 的经典深度学习文献脉络与四层认识论封账（文献结果 / OPEN）"}
本节全部数学恒等式、架构综合与实证边界严格按四层认识论契约封账：

1. **Lean 4 机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch37-octarcon-tf-omega-axiom-free-anchors] 收录的 $8$ 条纯 `OmegaMath` 声明满足 `declarations[<gid>].axioms = []`（蓝色 **`LEAN ✓ · 无公理`**）；[@thm-ch37-octarcon-tf-cayley-holonomy-klein-anchors] 收录的 $14$ 条通用冻结声明统一佩戴绿色 **`LEAN ✓`**；

2. **现代序列模型组件与代数几何经典文献（`文献结果`，超出上述冻结声明的经验网络性质未在本书形式化）**：标准自注意力架构见 A. Vaswani 等人（*NeurIPS*, 2017）；`LayerNorm` 与 `RMSNorm` 分别见 J. L. Ba, J. R. Kiros & G. E. Hinton（2016）与 B. Zhang & R. Sennrich（*NeurIPS*, 2019）；`SwiGLU` 门控层见 N. Shazeer（2020）；旋转位置编码 `RoPE` 见 J. Su 等人（*Neurocomputing* **568**, 127063, 2024）；起始词元的注意力集中现象（Attention Sinks）见 G. Xiao 等人（[StreamingLLM](https://arxiv.org/abs/2309.17453)，*ICLR*，2024，图 2）；外挂检索增强生成 `RAG` 见 P. Lewis 等人（*NeurIPS*, 2020）；纯注意力深层双指数秩一坍缩定理见 Y. Dong, J.-B. Cordonnier & A. Loukas（*ICML*, 2021）；有理圆/球面参数化源出 D. Hilbert（*Zahlbericht*, 定理 90, 1897）与 A. Cayley（1846）；

3. **精确有理推导与五联见证核验（`手工推导` / `NUM`）**：式（37.3.1）–（37.3.5）的嵌入输出单位模、单位旋量乘法保模、历史门全关的充要条件和逐键权重上界、叉乘反对称、$\Delta t^{-4}$ 折叠衰减、严格满秩 $\lambda_{\min} = \frac{\eta}{8} > 0$ 与 $\frac{1}{8}$ 纯度下界，连同 [@ex-ch37-octarcon-transformer-five-witness-audit] 全部五组有理见证，均由有限精确算术独立核实；

4. **统一架构模型与三大未决工程前沿（`MODEL` / `OPEN`）**：将序列模型表征空间整体迁移至 $\mathbb{F}_{64} \times \mathcal{Q}_\Omega$ 的 `Octarcon-Transformer` / `KleinFormer`（[@def-ch37-octarcon-transformer-architecture]）属本书 **`MODEL`** 理论建构；其在百亿词元自然语言与代码语料上的等算力预训练困惑度、跨八分格量化边界与双卡折缝的离散/有理反向传播训练动力学，以及原生 `u64` 算子核对阵现代浮点张量核的实测芯片吞吐与能效比（[@prob-ch39-tft-scale-and-seams]），均诚实保持红色 **`OPEN`**。
:::

---

至此，第三十七章前三节完成了序列推理架构从平直切空间向 $\mathbb{F}_{64} \times \mathcal{Q}_\Omega$ 折叠弧元空间的整体迁移——从三元数场旋子动力学（[§37.1](ch39-s22-ternion-field-transformer-and-rational-rotor-dynamics.md)）、宇宙—智能最小作用量测地同构（[§37.2](ch39-s23-least-action-geodesics-and-cosmos-ai-isomorphism.md)）一路走到原生驻留于折叠弧元之上的 `Octarcon-Transformer`（`KleinFormer`）：

$$
\begin{aligned}
\text{状态与停机核（}\mathbb{F}_{64}\text{）}\quad &q_i^{(m)} = \Phi\bigl(\mathbf{u}_i^{(m)}\bigr) \in S^3(\mathbb{Q}), \qquad \hat{g}_{ir} = \max\!\Bigl(0,\, \frac{8\kappa_{ir}-1}{7}\Bigr), \qquad \alpha_{ii}^{\mathrm{self}} + \sum_{r \in \mathcal{S}_i}\alpha_{ir} \equiv 1\;\;(\text{稀疏束 }\mathcal{S}_i = \mathcal{S}_i^{\mathrm{top}\text{-}B}), \\
\text{记忆与算符头（}\mathcal{Q}_\Omega\text{）}\quad &K_r \ominus_{\mathcal{Q}} Q_i = \overline{Q}_i \cdot K_r, \qquad \mathcal{C}_{\mathrm{active}}^{\mathrm{top}\text{-}B}(N) = \mathcal{O}\bigl(64\log_{64} N\bigr)\;\;(B=\mathcal{O}(1)), \qquad \mathcal{P}\bigl(\mathbf{\Omega}(\eta)\bigr) \in \Bigl[\frac{1}{8},\, 1\Bigr).
\end{aligned}
$$

在正式跨入第十部（[第三十八章 观察者即宇宙本体](ch39-observer-is-ontological-universe.md)与[第三十九章 AXIOM-Ω](ch39-axiom-omega-grand-unification.md)）之前，我们还需回答第九部最后一道关乎创造力与计算本源的压轴追问：**为什么单头 `Softmax` 值聚合严格受困于既有上下文值锚点的凸包之内，而在我们的几何模型类比下，$\mathrm{P}$ 与 $\mathrm{NP}$ 的黑盒对比目标引导寻址落差、超越数 $\theta^* = \cos\theta^*$ 对一切非零整系数多项式根表的逃逸，以及撞击第一现场反常残差以非阿贝尔叉积开辟正交新维度的破壁造物，如何共同映照出表内重组与表外本源锚定的分水岭？**让我们翻开本章收官之节 **[§37.4 P 与 NP 的本源目标锚定、超越数逃逸有限表与 AI 语料凸包的正交破壁造物](ch37-s04-p-np-transcendental-origin-and-ai-convex-hull-breakthrough.md)**！

::: {.viz src="octarcon-transformer-foveated-attention-sandbox" height="620"}
完整实验室（`OMEGA//KLEIN-FORMER`）：在同一颗三维球切片舞台上串联五张实验卡（`cayley-outlier-immunity-vs-layernorm`、`halting-rational-attention-vs-sink`、`nonabelian-prime-rotor-word-order`、`foveated-kv-tree-vs-quadratic-cache`、`boson-fermion-heads-and-u64-determinism`），联动离群幅度 $|u|$、序列长度 $N = 2^n$ 与查询焦点 $t_f$ 滑杆；双透镜切换在「`旋子几何读法`」与「`Transformer 工程读法`」间原地对照；紫色绘制单位球、旋子帧与 `64` 叉树摘要（默认 $N=2^{60}$ 为十代），青色绘制留在球面上且经有理停机门 $\hat{g} = \max(0, (8\kappa - 1)/7)$ 计入的部分，品红绘制平直离群发散、逃出球面或被强行分摊的权重，中性墨色绘制查询焦点、对径点与自词元权重，琥珀色专用于当前激活量、激活卡与舞台手柄 `#stageHandle`，红色严格限于依据栏与抽屉中的未决 `OPEN` 边界（[@prob-ch39-tft-scale-and-seams]）。
:::
