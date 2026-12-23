# 38.49 超越经典元胞自动机：分形同像原胞自动机与六格闭合环 Rule 110 单拍后继表求值及相空间解析 {#sec-ch38-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110}

> “它既是元胞自动机，又在四个关键维度上走出了经典元胞自动机（生命游戏、CAM-8、Wolfram Rule 110）的固有死胡同：把基本单元从无结构零维‘元胞’升级为自带 56-bit Chair44 榫卯躯体与 bit 42..63 穿喉窗口的三维‘原胞’，以分形层级多速率跃迁破除单尺度慢爬，以 bit 3 克莱因同像内生算子破除死规则与活数据割裂，以商余自休眠与零空间记账破除全局同步空转，并以 OQR-0 单拍 64 宇宙并行求值勘破计算不可约相空间与不可达伊甸园态。”

在[§38.47](ch38-s47-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis.md)奠定无 `PC` 的 `ChairTile64` 空间织物与 `OQR-0` 逻辑 `6-LUT` `INIT` 恒等式、又在[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)建立单砖内 `1 : 2` 时空重整化与分形多速率层级之后，一个关乎计算模型谱系定位的终极之问浮出水面：**既然 `ChairTile64` 依靠局部邻域掩码移位在空间格点上并行推进，它与冯·诺依曼 29 态自繁殖自动机、康威生命游戏（Game of Life）、Toffoli–Margolus `CAM-6`［Toffoli & Margolus 1987］与 Margolus `CAM-8`［Margolus 1996］硬件机以及 Wolfram `Rule 110` 等经典元胞自动机（Cellular Automata，简称 CA）究竟有何本质分野？为什么经典元胞自动机虽早已具备图灵通用性，却始终未能取代主流通用计算机？**

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A202**（`TURN-211`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）给出了精确的体系结构裁决，本节同时对其定量作用范围作出严格校准。首先，在由 $8$ 枚相邻 `4×4×4` `ChairTile64` 经内部六面光晕交换拼接而成的**有界无墙八砖（`2×2×2` 瓦片、`512` 体素，即 $8\times 8\times 8$）立方晶格单调扩张**下，整砖全称粗粒化 $\mathsf{Coarsen}_{\forall}^{(512\to 8)}$ 满足 **`256 / 256` 全宏观初态逐比特成立的 `1 : 4` 时空重整化交换律**（微观 `4` 拍 `32` 次整字更新的有损宏观占据摘要恒等于宏观 `1` 拍单字节八卦限更新，而任一参与砖 $T_m$ 一旦触发显式非零墙检测或整砖非均匀的联合回退判据 $\mathrm{wall}_m \neq 0 \lor T_m \notin \{\mathtt{0x0000000000000000}, \mathtt{0xFFFFFFFFFFFFFFFF}\}$——等价于 $\mathrm{wall}_m \neq 0 \lor \Sigma_{\mathrm{rough}}(T_m) \neq 0 \lor \mathsf{Coarsen}_{\forall}(T_m) \notin \{\mathtt{0x00}, \mathtt{0xFF}\}$——即回退至微观细算；从单卦限满核 `0x01` 出发，微观 `12` 拍耗费 `96` 次整字更新，而宏观仅经 `3` 步 `0x01 → 0x17 → 0x7F → 0xFF` 即给出全域饱和摘要，且局部 `(nxt ⊕ cur) == 0` 认证邻面光晕未变时的局部砖稳定，在异步网格中由调度器随光晕变更唤醒）。其次，在 `wallPinhole21 = 0x00F000F000D000F0` 针孔防火墙算例中，外生焊死的二维规则（`0x3`）在 `10` 拍后仍永久死锁于 `0x000000000000000F`；耦合[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md) `OrthoLisp-64` `bit 3` 克莱因同像极性的原胞则在有界 `4-bit` 算子分派内检出停滞且 `bit 42` 未达、唤醒 $\mathbb{F}_2^3$ 霍奇叉积 $\mathtt{0x1}\times_{\mathbb{B}}\mathtt{0x2}=\mathtt{0x4}$ 将局部规则改写为 `0x7`，穿越 `bit 21` 针孔抵达 `homoField10 = 0x7F0FFF0FFF2FFF0F`。最后，针对 Wolfram 计算不可约性，本节划清严格的可计算性与复杂性边界：Cook（2004）证明了 `Rule 110` 在**一维无限晶格（配最终周期背景配置）**上的图灵通用性，使得无限晶格上无界时间的**有限局部图样出现／模拟循环标签系统停机配置出现问题**属**图灵不可判定**；对比之下，在任意固定宽度 $N$ 的有限周期环上，完整环配置总数至多为 $2^N$，完整配置可达性可在 $\le 2^N$ 步周期检测内**严格可判定**，唯朴素全状态穷举随 $2^N$ 指数膨胀——`OQR-0` 既不声称绕过无限晶格的图灵不可判定性，也不消除宽有限环的 $2^N$ 指数状态膨胀。其精确作用在于：对任意 $k$（$1 \le k \le 6$）根独立二元状态线构成的**动力学闭合有限状态更新**（影响转移的全部输入均属于这 $k$ 根状态线或固定为参数，无未观测开边界外部邻居），`basis64 = [B₀..B₅]` 在单轮免进位按位运算中同时求出 `64` 列真值表，其中 **$2^k$ 种互异状态赋值各重复 $2^{6-k}$ 次**，按每种赋值解码一列代表元即得 **$2^k$ 态有限有向转移图**（如闭合 5 格环为 $2^5 = 32$ 态；**当 $k = 6$ 时恰为 $2^6 = 64$ 态自映射**）。在 $k = 6$ 的**六格闭合周期环 `Rule 110`** 上，单拍后继表求值配合列解码与有限图遍历给出解码像集位图 `reached110 = 0xFBDFB2EADF48F8C9`（置位数 **`41`**）、一次性锁定 **`64 - 41 = 23` 个精确不可达伊甸园态（Garden-of-Eden states）**（校准了原始笔记草算中漏计 `9` 个非相邻稀疏对而给出的 `14` 态初估）与完整吸引盆地，同时与有限 64 态空间上由初等有限计数证成对合双射（`64` 个互异后继、`0` 个伊甸园态）的闭合六格可逆 Feistel 分区自动机形成精确对照。循本章四小节体例与四层认识论契约，[§38.49.1](#sec-ch38-49-1) 并列引述八项零公理冻结声明（`LEAN ✓ · 无公理`）作为全书结构基线参照，辨析三维晶体原胞与零维有限字母表元胞，证明有界无墙八砖（`2×2×2` 瓦片、`512` 体素）立方晶格 `1 : 4` 重整化、局部零残差自休眠与非线性粗粒化纤维（破壁一与破壁三）；[§38.49.2](#sec-ch38-49-2) 并列引述十四项通用冻结声明（组级绿色 `LEAN ✓`）作为全书结构基线参照，核验 `bit 3` 克莱因同像内生规则改写破除二维防火墙死锁（破壁二）；[§38.49.3](#sec-ch38-49-3) 在 `OQR-0` `basis64` 上以单拍后继表位切片求值配有限图遍历解析闭合六格环 `Rule 110` 全相空间吸引盆地与 `23` 个伊甸园态、对比有限空间可逆 Feistel 对合双射并给出三代自动机范式对照总表（破壁四），并对任意环长给出伊甸园态的 $N - 1$ 次调用证书；[§38.49.4](#sec-ch38-49-4) 汇总分形同像原胞机模型 $\mathfrak{C}_{\mathrm{FracHomo}}$、零浮点精确账本、多步伊甸园证书规模与并发改写开放课题、四层认识论封账，并引出本章压轴双收官节——[§38.50](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md)的单孔虫洞 `64 = 3 × 21 + 1 (42)` 射影极坐标对偶与[§38.51](ch38-s51-formula-42-bare-coproduct-code-matter-lock-and-bit42-staircase.md)的纯 `(2, ·³)` 四项余积展开式 $42 = 2^3\times 2 + 2^{2^2} + 2^3 + 2$。

---

## 38.49.1 八项零公理内核锚点、三维晶体“原胞”对比零维“元胞”及 512 体素 `1 : 4` 分形重整化与自休眠（破壁一与三） {#sec-ch38-49-1}

作为并列引述的全书结构基线参照，我们先列出关于劳维尔自应用同像逃逸、确定性与停机幂等稳定演化、有理二阶射流三阶幂零、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方与单纯上边缘闭合的八项冻结声明（本版锁文件中官方声明级公理列表严格为空 `[]`，挂蓝色 **`LEAN ✓ · 无公理`** 徽章）：

::: {.theorem #thm-ch38-fractal-ca-omega-axiom-free-anchors title="劳维尔自应用逃逸包、确定性与停机稳定 FRACTRAN 步进、有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零（零公理组）" lean="D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1"}
在本版锁文件解析出的提交与官方声明公理测量后端下，下列八项声明的官方公理列表均严格为空（`[]`）且同时成立：

1. **劳维尔自应用片段与静态目录逃逸**（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：给定 $f:Y\to Y$ 与目录 $g:A\to A\to Y$，扭转对角线为 $a\mapsto f(g(a,a))$。逃逸等价于这条对角线不在 $g$ 的值域中。若 $f$ 无不动点，则任意这样的目录都无法表示该扭转对角线。另有一个布尔自映射与单元素索引目录的组合不发生逃逸。
2. **确定性状态演化与停机不动点自发静默**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任一 FRACTRAN 程序，从同一自然数出发的任意两个合法单步转移结果相同。若从 $n$ 运行 $k$ 步后已停机，则任意再运行 $r$ 步仍得到第 $k$ 步的状态。
3. **有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)）：三槽有理射流满足 $\varepsilon_{\mathrm{jet}}^3 \approx \langle 0,0,0\rangle$ 与 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，指定半步三元组的归一化格拉姆行列式 $\operatorname{detGram3}(\mathtt{Quad4.one},\mathtt{pHalf},\mathtt{qHalf})$ 与 $\frac{1}{4}$ 有理等价，赫维茨晶核单位坐标加倍后的模平方等于 `4`，对取值于满足群律的加法交换群的任意一阶上链 $c$，$d_2(d_1 c)$ 在任意四个顶点上的值为零。
:::

::: proof
第 1 款在自应用对角元 $a \mapsto f(h(a)(a))$ 上反证；第 2 款对优先级表与停机后步数作归纳；第 3 款逐项核验三槽交叉相乘射流、半步格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方与单纯交错和。完整证明已由 Lean 内核检验。
:::

回望自动机七十年演进史——从冯·诺依曼 29 态自繁殖元胞机［von Neumann 1966］、康威二维生命游戏［Gardner 1970］（及软件仿真层借四叉树记忆化外源加速重复图样的 Gosper `Hashlife` 算法［Gosper 1984］）、Toffoli 与 Margolus 的 `CAM-6` 硬件元胞自动机机［Toffoli & Margolus 1987］及 Margolus 的 `CAM-8` 三维分区网格架构［Margolus 1996］，到 Wolfram 提出并由 Cook 借一维无限晶格（配最终周期背景配置）上的循环标签系统证成图灵通用的一维初等自动机 `Rule 110`［Wolfram 1983, 2002; Cook 2004］（均属 **`文献结果`**）——经典平铺 CA 始终受困于四道工程与代数瓶颈：（一）**零维无内部结构元胞与单尺度 $c = 1$ 慢爬暴政**，基本单元只是无内部跨尺度孔径、仅持有一个取自有限状态字母表 $\Sigma$ 的零维点格标量态（如冯·诺依曼自繁殖 CA 取 $|\Sigma| = 29$ 态，康威生命游戏与 Wolfram `Rule 110` 等二元 CA 特取 $1$ 比特 $\Sigma = \{0,1\}$），底层晶格跨越直径 $L$ 的因果传递必须逐格慢爬 $\Theta(L)$ 拍（即便外部软件仿真器可用 `Hashlife`［Gosper 1984］四叉树哈希记忆化精确跳步重复图样，晶格原语本身并无寄存器内有损占据粗粒化层级）；（二）**外生死规则与脆弱滑翔机台球编程**，规则焊死在状态空间之外，迫使用成百上千格滑翔机碰撞间接拼凑逻辑门（虽在形式自动机意义上可将局部规则位并入扩充状态字母表，但经典平铺模型缺乏无需外部滑翔机电路编译即可直接作用于状态字的寄存器掩码同像算子）；（三）**全局同步时钟空转**，大片真空或已饱和均匀区每拍仍在空耗访存带宽；（四）**单轨迹演进与硬件真值表基割裂**，标量演进一次仅跟踪单一配置（尽管经典二元 CA 亦可采用多字位切片打包 64 条独立轨迹，但其平铺格点原语并未将该 64 位真值表字直接同构为硬件 `6-LUT` 配置单元与三维穿喉原胞算子），单条轨迹无法直接显影闭合有限系统的不可达伊甸园态与前驱盆地。

`ChairTile64 / OQR-0` 首先在几何基元上用晶体学与拓扑学意义上的**三维原胞（Primitive Unit Cell）**取代了仅持有有限字母表 $\Sigma$ 单个标量态的零维点格元胞（属 **`MODEL`**）：每一枚驻留 `u64` 原胞天然分化为 `56-bit` `Chair44` 鲁班榫卯躯体（`0x33FF33FFFFFFFFFF`，$8 \times 7 = 56$）与 `8-bit` 跨层穿喉窗口（`bits 42..63` 上的 `0xCC00CC0000000000`，[§38.42](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md)）。将[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)单砖内 `1 : 2`（$64 \to 8$）重整化的外角论证向上推升一层，即可在 $8$ 枚相邻 `ChairTile64` 经内部六面光晕交换拼成的**有界无墙八砖（`2×2×2` 瓦片、`512` 体素，即 $8\times 8\times 8$）立方晶格**上直接证成**破壁一（`1 : 4` 分形多速率重整化）**与**破壁三（局部零残差自休眠与非线性粗粒化纤维折叠）**（`1 : 4` 不由 `1 : 2` 叠用两次得到：中间一层每轴四块，六邻域步的交换律在那里失效，见 [§38.48.2](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md#sec-ch38-48-2) 第 3 款；以下位级交换核验属 **`手工推导` / `NUM`**）：

1. **有界无墙 `512` 体素八砖内部六面光晕交换（6-Face Halo Exchange）与 `256 / 256` 全初态 `1 : 4` 重整化交换律（`手工推导` / `NUM`）**：
   设八枚无内部障碍墙（$\mathrm{wall}=0$）的 `4×4×4` 原胞砖 $\mathbf{T} = (T_0,\dots,T_7) \in \mathrm{u64}^8$ 按宏观卦限号 $m = X + 2Y + 4Z \in \{0,\dots,7\}$（$X,Y,Z \in \{0,1\}$）拼成有界开边界 $8\times 8\times 8 = \mathbf{512}$ 体素晶格，砖内体素索引仍为 $\operatorname{idx}(x,y,z) = x + 4y + 16z$。每拍微观平铺单调六邻域扩张 $\mathcal{F}_{\mathrm{fine},512}(\mathbf{T})$ 同时累加砖内六向受保护移位（[§38.43.2](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md#sec-ch38-43-2)）与八砖之间的内部跨砖六面边界光晕投递：
   - $\pm X$ 跨砖边界面：左砖 $X=0$ 的 $x=3$ 面 `(T_left & 0x8888888888888888) >> 3` 注入右砖 $X=1$ 的 $x=0$ 面，右砖 `(T_right & 0x1111111111111111) << 3` 反向注入左砖；
   - $\pm Y$ 跨砖边界面：前砖 $Y=0$ 的 $y=3$ 面 `(T_front & 0xF000F000F000F000) >> 12` 注入后砖 $Y=1$ 的 $y=0$ 面，后砖 `(T_back & 0x000F000F000F000F) << 12` 反向注入前砖；
   - $\pm Z$ 跨砖边界面：底砖 $Z=0$ 的 $z=3$ 面 `(T_bot & 0xFFFF000000000000) >> 48` 注入顶砖 $Z=1$ 的 $z=0$ 面，顶砖 `(T_top & 0x000000000000FFFF) << 48` 反向注入底砖。

   定义宏观八比特字 $W_8 \in \{0,\dots,255\}$ 的整砖膨胀算子 $\mathsf{Inflate}^{(8\to 512)}(W_8)_m := \mathtt{0xFFFFFFFFFFFFFFFF}$（当 $(W_8 \gg m)\mathbin{\&}1 = 1$，否则为 $\mathtt{0x0}$）、整砖全称粗粒化有损占据摘要 $\mathsf{Coarsen}_{\forall}^{(512\to 8)}(\mathbf{T}) := \sum_{m=0}^7 \mathbf{1}[T_m = \mathtt{0xFFFFFFFFFFFFFFFF}]\,2^m$，以及单字节 $2\times 2\times 2$ 宏观六邻域步进

   $$
   \operatorname{stepMacroOctant8}(W_8) \;:=\; W_8 \;\lor\; ((W_8 \mathbin{\&} \mathtt{0x55})\ll 1) \;\lor\; ((W_8 \mathbin{\&} \mathtt{0xAA})\gg 1) \;\lor\; ((W_8 \mathbin{\&} \mathtt{0x33})\ll 2) \;\lor\; ((W_8 \mathbin{\&} \mathtt{0xCC})\gg 2) \;\lor\; ((W_8 \mathbin{\&} \mathtt{0x0F})\ll 4) \;\lor\; ((W_8 \mathbin{\&} \mathtt{0xF0})\gg 4). \tag{38.49.1}
   $$

   取 $w=n=4$，[有限八分体的完全点亮判据](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md#thm-ch38-octant-dilation-threshold)给出目标砖完全点亮的几何条件。以下推导结合六面边界传输，将它用于式（38.49.2）的位板。

   对目标卦限 $m' = (X', Y', Z')$，其外极角体素 $\mathbf{c}(m') = (7X', 7Y', 7Z')$ 到任一初始满砖 $T_m$ 的 $L_1$ 曼哈顿距离恒等于 $4\lVert m' - m\rVert_1$，且 $T_{m'}$ 内其余体素到 $T_m$ 的距离均不超过 $4\lVert m' - m\rVert_1$。由此在有界无墙八砖立方晶格的**全部 $2^8 = \mathbf{256}$ 种宏观卦限配置 $W_8 \in \{0,\dots,255\}$（`256 / 256` 无一例外）**上严格成立 **`1 : 4` 分形重整化交换恒等式**——而当任一参与砖偏离由 $\mathsf{Inflate}^{(8\to 512)}(W_8)$ 生成的无墙整砖均匀前提时，必须由**整砖回退判据 $\mathrm{wall}_m \neq 0 \lor T_m \notin \{\mathtt{0x0000000000000000}, \mathtt{0xFFFFFFFFFFFFFFFF}\}$**（等价于 $\mathrm{wall}_m \neq 0 \lor \Sigma_{\mathrm{rough}}(T_m) \neq 0 \lor \mathsf{Coarsen}_{\forall}(T_m) \notin \{\mathtt{0x00}, \mathtt{0xFF}\}$，其中 $\Sigma_{\mathrm{rough}}(T_m) \neq 0$ 仅检出 $2\times 2\times 2$ 亚卦限内的 `1..7`/8 部分占据，[§38.48.3](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md#sec-ch38-48-3)）回退至微观细算：例如在初态 $W_8 = \mathtt{0x01}$ 下于相邻空砖 $T_1$ 内置入整卦限 `8/8` 对齐满墙 $M_5 = \mathtt{0x00CC00CC00000000}$（虽有 $\Sigma_{\mathrm{rough}}(T_1) = \Sigma_{\mathrm{rough}}(M_5) = \mathtt{0x00}$，却由 $\mathrm{wall}_1 \neq 0$ 拦住并使 `4` 拍带墙细演化的全称占据变为 `0x15` 而非无墙 `0x17`），又如在无墙 $\mathrm{wall} = 0$ 下取亚卦限对齐的部分满砖 $T_0 = \mathtt{0x33FF33FFFFFFFFFF}$（`Chair44` $= \mathsf{Inflate}(\mathtt{0x7F})$，`7` 个满亚卦限配 `1` 个空亚卦限，$T_1\dots T_7 = 0$，各砖虽均满足 $\Sigma_{\mathrm{rough}}(T_m) = \mathtt{0x00}$，却因 $T_0 \notin \{\mathtt{0x0}, \mathtt{0xFFFFFFFFFFFFFFFF}\}$ 使宏观步保持 `0x00` 而 `4` 拍细演化填满 $T_0$ 得 `0x01 ≠ 0x00`）：

   $$
   \mathsf{Coarsen}_{\forall}^{(512\to 8)}\Bigl(\bigl(\mathcal{F}_{\mathrm{fine},512}\bigr)^4\bigl(\mathsf{Inflate}^{(8\to 512)}(W_8)\bigr)\Bigr) \;=\; \operatorname{stepMacroOctant8}(W_8) \qquad (\forall W_8 \in \{0,\dots,255\}). \tag{38.49.2}
   $$

2. **`96` 次微观砖更新对比 `3` 步有损宏观占据跃迁（`0x01 → 0x17 → 0x7F → 0xFF`）、局部零残差自休眠与非线性 $\mathsf{Coarsen}_{\forall}$ 粗粒化纤维（`手工推导` / `NUM`）**：
   在有界无墙八砖立方体上，从单卦限满核初态 $\mathbf{T}^{(0)} = [\mathtt{0xFFFFFFFFFFFFFFFF}, 0, \dots, 0]$（即 $W_8^{(0)} = \mathtt{0x01}$）出发运行 `12` 拍微观平铺单调扩张，共需执行 $12 \times 8 = \mathbf{96}$ 次 64 位砖更新；其在第 `4`、`8`、`12` 拍的全称粗粒化有损占据投影精确等于单字节宏观算子的 `1`、`2`、`3` 步跃迁轨迹：

   $$
   \mathtt{0x01}\;(\text{单核 }1/8) \;\xrightarrow{1\text{ 宏观拍 }\equiv\;4\text{ 微观拍}}\; \mathtt{0x17}\;(4/8) \;\xrightarrow{2\text{ 宏观拍 }\equiv\;8\text{ 微观拍}}\; \mathtt{0x7F}\;(\mathbf{7/8\text{ Chair 骨架}}) \;\xrightarrow{3\text{ 宏观拍 }\equiv\;12\text{ 微观拍}}\; \mathtt{0xFF}\;(8/8\text{ 全饱和}). \tag{38.49.3}
   $$

   当某枚原胞砖在当前邻面光晕输入未变时满足异或零残差 `(nxt ⊕ cur) == 0`，该条件严格认证**当前邻面光晕保持不变前提下的局部砖稳定**（进入[§38.47.3](ch38-s47-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis.md#sec-ch38-47-3)的无 `PC` 局部自休眠，并在异步网格中随相邻砖光晕位变更而由调度器重新唤醒）。至于被全称布尔粗粒化 `T_m == 0xFFFFFFFFFFFFFFFF ? 1 : 0` 压平为同一宏观位 `0` 的各种部分填充波前字——由于该布尔全称映射本质**非线性**（例如互补的部分占据砖 `0x0000000000000001` 与 `0xFFFFFFFFFFFFFFFE` 均映为宏观位 `0`，但二者的按位异或 `XOR` 却铺满全砖 `0xFFFFFFFFFFFFFFFF` 而映为 `1`），其零原像纤维对 `XOR` 不封闭、**并非线性代数零空间**，而是属于**同一非线性 $\mathsf{Coarsen}_{\forall}$ 粗粒化纤维（nonlinear coarsening fiber）的互异微观细态**：除非显式保留细粒度残差寄存器（或在触发整砖回退判据 $\mathrm{wall}_m \neq 0 \lor T_m \notin \{\mathtt{0x0000000000000000}, \mathtt{0xFFFFFFFFFFFFFFFF}\}$ 时下潜），有损宏观占据摘要有意舍弃这些内部波前相位细节。

::: {.viz src="fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox" preset="flat-512-96updates-vs-fractal-1to4-renormalization" height="500"}
有界无墙 `512` 体素逐拍传播对比 `1 : 4` 宏观重整化步进（`OMEGA//FRACTAL-CA` · `flat-512-96updates-vs-fractal-1to4-renormalization`）：左侧八枚 `4×4×4` 瓦片经内部六面光晕交换运行 `12` 拍（共 `96` 次瓦片更新），右侧单字节宏观八分体仅经 `3` 次宏更新 `0x01 → 0x17 → 0x7F → 0xFF` 即给出逐位一致的全称占据摘要（`256 / 256` 种初态对易，全满瓦片在 `(nxt ⊕ cur) = 0` 下进入休眠）（`NUM` / `MODEL`）。
:::

上述有限膨胀的对易式以各块均匀填充的状态为输入。若要求同一粗粒规则在有界八块立方体的任意二元状态上成立，可直接度量每个输出体素的观察半径。对正整数块宽 $w$，沿每条坐标轴在 $w$ 处分割立方体 $\{0,\ldots,2w-1\}^3$，得到八个宽为 $w$ 的块。记 $U_w$ 为各块的全满占据读出，$G$ 为自身及三个共享一个面的邻块比特的或运算。

::: {.theorem #thm-ch38-wide-octant-voxel-radius lean="D5/S3/ConceptDynamics/Sufficiency/WideOctantLocality.radius_iff" title="任意块宽下全满占据粗粒更新的最小局部半径"}
对每个正整数 $w$ 与自然数半径 $r$，存在确定性细粒更新 $T$，在任意输入上满足 $U_w\circ T=G\circ U_w$，且每个输出体素的 Manhattan 观察半径至多为 $r$，当且仅当

$$
r\ge 2w-1+\left\lfloor\frac{w}{2}\right\rfloor
 =\left\lceil\frac{5w-3}{2}\right\rceil .
$$

:::

::: {.proof}
在低坐标目标块，令 $m=\lfloor w/2\rfloor$。中点体素 $(m,m,m)$ 与任一面邻块的体素在法向上的距离至多为 $2w-1-m$，两个切向上的距离各至多为 $m$。中点到自身块内任一体素的距离至多为 $3m\le 2w-1+m$，因此半径 $2w-1+m$ 覆盖全部四个参与块。沿坐标轴反射即得到任意目标块的覆盖。每个局部规则在有任一参与块的可见部分全亮时输出 1。若粗粒输出为零，中点在每个参与块都看到孔位，因此输出 0。若某个参与输入块全满，目标块内每个体素均输出 1。

下界取每个参与块恰有一个孔位，正 $x$ 与正 $y$ 邻接块中的孔位分别取 $(2w-1,0,0)$ 和 $(0,2w-1,w-1)$。由[局部实现判据](lean:D5/S3/ConceptDynamics/Sufficiency/NonlinearOctantLocality.realizes_iff)，精确实现要求某个输出体素能同时看到两个孔位。它们的 Manhattan 距离为 $5w-3$，故三角不等式给出 $2r\ge5w-3$。完整证明由 Lean 内核检查。
:::

在 $w=4$ 时，此有界立方体的全部 $2^{512}$ 个二元状态所需的最小半径为九。[达到下界的规则](lean:D5/S3/ConceptDynamics/Sufficiency/WideOctantLocality.canonical_rule) 在每个可行半径下均单调，保持全零与全一状态，并与带符号坐标置换对易。式 (38.49.2) 的四步膨胀以均匀填充态为输入。局部性定理适用于单个无墙的有界八块立方体。

膨胀模型的每一步还保留原有占据体素。在任意状态的交换问题中，这进一步要求细更新具扩张性（extensivity），即对任意输入 $x$ 与体素 $p$，有 $x(p)\le T(x)(p)$。

::: {.theorem #thm-ch38-extensive-octant-voxel-radius lean="D5/S3/ConceptDynamics/Sufficiency/ExtensiveOctantLocality.extensive_radius_iff" title="扩张性约束下的精确局部性半径"}
在相同的正整数块宽、有限八块立方体、全占据读出与闭合面邻 OR 粗规则下，满足任意输入精确交换关系的扩张性细更新，其最小 Manhattan 感知半径为

$$
r_{\mathrm{ext}}(w)=4w-3 .
$$

:::

::: {.proof}
在每个块中各置一个空穴，其中下方目标块的唯一空穴为 $p=(0,0,0)$，其第一坐标正向面邻块的唯一空穴为 $q=(2w-1,w-1,w-1)$。目标输出块必须非满，且扩张性使 $p$ 成为该输出块唯一可能的空穴。只填补输入中的 $q$ 即令相邻块全满，迫使目标输出块全满。这两个输入仅在 $q$ 处不同，而细输出在 $p$ 处不同，因此 $p$ 的感知域必须覆盖 $q$。两点的 Manhattan 距离为 $4w-3$。

反之，在该半径下，目标块中的每个体素均能感知自身与三个面邻块的所有体素，因为至多一个坐标距离可超过 $w-1$，且该坐标距离不超过 $2w-1$。[达到下界的扩张性规则](lean:D5/S3/ConceptDynamics/Sufficiency/ExtensiveOctantLocality.canonical_extensive)将原输入体素与前述规范的可见块测试取 OR。任一参与输入块全满将填满目标块，而粗输出为零时目标块保留其原有空穴。该规则还具单调性，保持全零与全一状态，并在带符号坐标置换下等变。在所有扩张且精确实现粗更新的规则中，它逐点最小，因为扩张性迫使原有占据保持，而精确交换关系迫使粗输出为一的目标块全满。完整证明由 Lean 内核检查。
:::

块宽四时，扩张性要求将任意状态的精确最小半径由九增至十三。这两个数值均是有限立方体上一次确定性更新的感知距离。式 (38.49.2) 仍适用于其规定的均匀充填输入与四步最近邻膨胀，不能据此得到半径四的任意状态扩张性实现。

半径定理是精确观察集合判据的特例。令 $b:X\to I$ 将细粒点分配到块，$B_i=b^{-1}(i)$，以 $J(i,j)$ 表示输入块 $j$ 的全占据比特参与目标块 $i$ 的粗更新。设 $N(p)\subseteq X$ 为输出点 $p$ 的可观察输入点集合。空块按全称量词的空真约定视为全满，这在存在未分配任何细粒点的块指标时至关重要。

::: {.theorem #thm-ch38-extensive-observation-support lean="D5/S3/ConceptDynamics/Sufficiency/ExtensiveObservation.realizes_iff" title="扩张性块下降的精确观察判据"}
对任意细粒点集合、块指标集合、块映射 $b$、参与关系 $J$ 和观察集合 $N$，存在任意输入上精确实现全占据粗粒 OR 的扩张性确定性局部细规则，当且仅当每个目标块 $i$ 满足以下条件之一。

- 至少有一个空块参与该目标块的粗更新。
- 目标块自身参与粗更新，而且每个 $p\in B_i$ 都能观察自身及每个其他参与块的所有点，即

$$
\{p\}\cup\bigcup_{\substack{j\ne i\\ J(i,j)}}B_j\subseteq N(p).
$$

:::

::: {.proof}
参与块中存在空块时，粗输出恒为一。否则，只占满整个目标块并借助扩张性，即可推出目标块自身必须参与粗粒 OR。为强制观察另一个参与块中的点 $q$，取目标块唯一空穴为 $p$，该输入块唯一空穴为 $q$，其余各块全部不占据。粗输出为零时，$p$ 必须保持空穴。仅填补 $q$ 就令目标输出块全满，因此 $p$ 的观察域不可遗漏 $q$。仅填补目标块自己的唯一空穴，按同一论证推出必须观察 $p$ 本身。

反之，若目标块有空的参与块、$p$ 原已占据或另一个参与块全满，便将 $p$ 置一。上述观察条件保证此规则具局部性，且其全块读出精确实现粗粒 OR。完整证明由 Lean 内核检查。
:::

[规范规则及逐点支配判据](lean:D5/S3/ConceptDynamics/Sufficiency/ExtensiveObservation.canonical_rule)还表明，细规则逐点支配该规范规则当且仅当其具扩张性，且使每个粗输出为一的目标块全满。当所有参与块均非空且目标块自身参与更新时，目标体素需要观察自身及其他参与块的每个体素，自身块的其余输入体素可省去观察。该定理刻画精确的集合值观察域，也允许无限观察集合。计算无限集合的全占据谓词是否存在有限实现或时间界，需要另行给出条件。

[局部性与精确交换的分别判据](lean:D5/S3/ConceptDynamics/Sufficiency/ExtensiveObservationUniqueness.canonical_conditions)在规范规则只满足其中一项时依然适用。局部性恰要求无空参与块的目标满足上述观察条件。精确交换恰要求每个目标都有空参与块，或者自身参与更新。任何单调、扩张且精确交换的细规则都与该规范规则相同，因此上述判据也刻画了[单调局部实现的唯一存在性](lean:D5/S3/ConceptDynamics/Sufficiency/ExtensiveObservationUniqueness.unique_realizer)。

---

## 38.49.2 十四项通用冻结锚点与 `bit 3` 克莱因同像内生规则改写：破除二维外生规则死锁（破壁二） {#sec-ch38-49-2}

同样作为并列引述的全书结构基线参照（覆盖有界步物理二进制除法器、递归自映射页表遍历、事后全表拷贝非预期失效、齐肯多夫自动机与实线程单射、四元数 `FRACTRAN` 非对易顺序分离、$2\times 2$ 行列式乘性、有限记录未读捏合幂等与相干质量、沃尔什八通道崔矩阵、相容置换不动槽平方律、凯莱单位圆与读出商分解），我们汇集本版锁文件所钉十四项通用冻结声明（挂**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-fractal-ca-homoiconic-eden-pinching-anchors title="物理二进制除法器、递归页表遍历与事后查表失效；齐肯多夫自动机、实线程单射与四元数 FRACTRAN 顺序分离；行列式乘性、有限记录捏合幂等、未读正交投影与相干质量；及沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解" lean="D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
依据本版 `trureturing.lock.json` 所记录的冻结声明签名，下列按四个主题编排的十四项数学定理在其显式假设下同时成立：

1. **物理二进制商余机、递归自映射页表遍历与静态查表非预期失效**（[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)）：对满足 $a < 2^w$、$0 < d$、$d < 2^w$ 的自然数 $w,a,d$，从 `some (divInitialCfg (fixedBits w a).reverse (fixedBits (w + 1) d) (fixedBits (w + 1) 0))` 出发，迭代 `fun o : Option divMachine.Cfg => o.bind divMachine.step` 恰好 `divPositiveRunTime w` 次，得到 `some (divDoneCfg true (fixedBits (w + 1) d) (fixedBits (w + 1) (a % d)) (fixedBits w (a / d)))`，其中编码了余数和商。若 `lookup root selfSlot = root`、`lookup root i = leaf` 且 `lookup leaf j = data`，则从 `root` 出发，`pageWalk` 沿 `[i,j]` 到达 `data`、沿 `[selfSlot,i]` 到达 `leaf`，沿任意有限次重复的 `selfSlot` 回到 `root`。对有限且相等可判定的索引集，若比较器的逐点自损失为零且承诺的依赖集合包含全部记录，则表拷贝的事后损失为零，且该承诺在每个索引处都违反非预期性。零损失不足以推出表拷贝对每个自然数值收益函数都有正的事前收益。
2. **齐肯多夫无相邻 `1` 合法性、黄金实线程单射与四元数 `FRACTRAN` 顺序分离**（[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)、[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)）：二进制齐肯多夫基自动机求值返回一个状态当且仅当输入字没有两个相邻的 `1`。`zeckendorfRealThread` 为单射。反序四元数字 `psiXY` 与 `psiYX` 的模方都等于 `unwindDenominator` 的平方。在该分母下，`gateUnwindY` 将 `psiXY` 转移到 `psiX`，在 `psiYX` 上则未启用。
3. **行列式乘性同态、有限记录捏合幂等、未读正交投影与副对角相干质量**（[`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)）：整数 $2\times 2$ 矩阵的行列式保持乘法。对有限维复矩阵上的有限完备正交投影族，未读捏合是幂等、自伴的希尔伯特—施密特正交投影，其像恰为满足 $P_i X P_j=0$（$i\ne j$）的矩阵。每个 $X$ 分解为捏合部分与正交残差，两者的平方范数之和等于 $X$ 的平方范数。在计算基下对单比特进行捏合时，丢弃部分的平方范数等于同一基下两个副对角矩阵元的模方之和。
4. **沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：八维计算基接沃尔什基捏合将 $X$ 映为 $\operatorname{tr}(X)\mathbf I_8/8$，其崔矩阵为 $\mathbf I_{64}/8$，秩为 $64$。全部 $64$ 个分支算子非零、两两希尔伯特—施密特正交，平方范数均为 $1/8$。对有限且相等可判定的标签集，若标签置换 $\sigma$ 与有序对置换 $\pi$ 满足 `Compatible π σ`（对每个 $(i,j)$，$\pi(i,j)$ 为 $(\sigma(i),\sigma(j))$ 或其反序），且 $\pi^3=\mathrm{id}$，则 $\pi$ 的不动有序对数等于 $\sigma$ 的不动标签数的平方。对整数对 $(p,q)\ne(0,0)$，有理凯莱坐标的平方和等于 $1$。设 $X$ 非空，且读出与目标概念同以 $X$ 为定义域。目标可经读出分解（存在从读出的陪域到目标类型的恢复函数）当且仅当它从读出的划分拓扑到离散目标空间连续。
:::

::: proof
第 1 款由移位减法不变量、自槽深度归纳与非预期见证证出；第 2 款由齐肯多夫自动机、黄金间隔与四元数整除门导出；第 3 款展开 $2\times 2$ 行列式与正交投影迹恒等式；第 4 款由平坦沃尔什基、相容性与 $\pi^3=\mathrm{id}$ 下的不动有序对刻画、二平方恒等式与商拓扑原像证毕。完整证明由 Lean 内核检验。
:::

经典元胞自动机的第二重枷锁在于“死规则与活数据”的二元割裂：无论场内数据如何碰壁，演化算子本身被焊死在外部硬件或全局查找表中。而在 `ChairTile64` 与[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md) `OrthoLisp-64` 的合体模型中，局部传播规则本身只是驻留寄存器内的 `3-bit` 方向掩码数据 `rule ∈ {0..7}`（`bit 0, 1, 2` 分别开关 $\pm X, \pm Y, \pm Z$ 扩张），在有界分派契约下支持 **`bit 3` 克莱因单比特翻转同像提升（`Code == Data`）**——虽然在形式自动机理论中这等价于把局部状态字母表扩充为同时携带规则位，但它在此直接化为寄存器掩码与布尔叉积运算而无需外部滑翔机电路编译（以下双轨迹对比核验属 **`手工推导` / `NUM`**，同像自改写原胞机制属 **`MODEL`**）：

1. **全高针孔防火墙 `wallPinhole21 = 0x00F000F000D000F0` 与外生二维死规则的永久死锁（`手工推导` / `NUM`）**：
   在单枚 `ChairTile64` 内竖立全高 $y = 1$ 隔离防火墙 $\mathrm{wall}_{\mathrm{pin21}} = \mathtt{0x00F000F000D000F0}$：它在 $z = 0, 2, 3$ 三层将 $y = 1$ 整排封死（`0x00F0`），仅在 $z = 1$ 层（`0x00D0`）留下唯一针孔开口 **`bit 21`**（三维坐标 $(x,y,z) = (1,1,1)$），目标为点亮当下喉道位 **`bit 42`**（坐标 $(2,2,2)$）。
   - 若采用**外生焊死的二维平面规则 `axisMask3 = 0x3`**（仅开 $\pm X, \pm Y$，禁闭 $\pm Z$），从原点种子 `0x1`（`bit 0`）出发，场态在前三拍沿底层走廊扩张为 `0x1 → 0x3 → 0x7 → 0xF`；自第 `3` 拍起直至第 `10` 拍（`frozen2DAfter10`），波前被 $z=0, y=1$ 墙面彻底堵死，永久困死在 `4` 格走廊 **`0x000000000000000F`** 中（`bit 21 = 0` 且 `bit 42 = 0`）。

2. **`bit 3` 克莱因同像自改写原胞的内生立维破壁（`0x3 ↦ 0xB ↦ 0x7`，`手工推导` / `NUM` + `MODEL`）**：
   赋予原胞有界 `OrthoLisp-64` 自省钩子：初态仍为 `(field, rule) = (0x1, 0x3)`，第 `0..3` 拍同样演进至 `0xF`。第 `4` 拍试算发现平面停滞 `nxt == field` 且目标喉道位 `bit 42 == 0` 时，原胞直接读取自身活跃轴特征字 `0x3`（$\mathbf{e}_x \oplus \mathbf{e}_y$），经 `bit 3` 克莱因翻转 $\operatorname{unquote}(\mathtt{0x3}) = \mathtt{0x3} \mathbin{|} \mathtt{0x8} = \mathtt{0xB}$ 将数据即时唤醒为 `CROSS` 算子，在当前两活跃基矢上算出 $\mathbb{F}_2^3$ 霍奇布尔叉积

   $$
   \mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_y \;=\; \mathtt{0x1} \times_{\mathbb{B}} \mathtt{0x2} \;=\; \mathtt{0x4}\;(\mathbf{e}_z), \qquad \mathrm{rule}_{\mathrm{new}} \;:=\; \mathtt{0x3} \mathbin{|} \mathtt{0x4} \;=\; \mathtt{0x7}. \tag{38.49.4}
   $$

   原胞在**第 `4` 拍**当场以新规则 `0x7` 升维跃上 $z=1$ 层（`0xF → 0x00000000000F000F`），**第 `5` 拍**精准穿过唯一针孔 **`bit 21`**（`0x0000000F002F000F`），经 $(1,1,1)\to(1,2,1)\to(1,2,2)\to(2,2,2)$ 在**第 `8` 拍**（`0x020F270F7F2F270F`）首次点亮 **`bit 42`** 并于**第 `9` 拍**推进至 `0x270F7F0FFF2F7F0F`，最终在**第 `10` 拍**抵达 **`homoField10 = 0x7F0FFF0FFF2FFF0F`**（`homoRule10 = 0x7`，`bit 21 = 1` 且 `bit 42 = 1`），无需任何滑翔机编码便靠一比特内生同像立维破壁而出！

::: {.viz src="fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox" preset="frozen-2d-rule-deadlock-vs-bit3-homoiconic-breakthrough" height="500"}
外生二维死规则停滞对比 `bit 3` 克莱因同像内生立维破壁（`OMEGA//FRACTAL-CA` · `frozen-2d-rule-deadlock-vs-bit3-homoiconic-breakthrough`）：面对 `y = 1` 单孔防火墙 `0x00F000F000D000F0`，左侧焊定二维规则 `0x3` 永久困于底层走廊 `0xF`；右侧原胞在第 `4` 拍检出停滞且 `bit 42` 未达，触发 `0x3 ↦ 0xB ↦ 0x7`（$\mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_y = \mathbf{e}_z$），第 `5` 拍穿过针孔 `bit 21` 并在第 `8` 拍点亮目标 `bit 42`（`NUM` / `MODEL`）。
:::

**多砖并发时的停机与合流（`手工推导` / `NUM`）。** 上面只有一块砖。多块砖时，每块砖各带自己的位场与规则字，跨砖光晕按 [§38.49.1](#sec-ch38-49-1) 的六面交换投递，不加门控。一次更新只动一块砖：它读邻砖当前的端口，按自己的规则扩张一步，并在停滞时照上文改写规则字（一般地：规则恰有两根活跃轴时补上第三根），改写当拍即用新规则重算。调度任意，但要求公平：每块砖在任意晚的时刻之后仍会被更新。全体状态按位比较成有限偏序，每次更新只把 $0$ 改成 $1$。

停机（`手工推导`）：每次改变状态的更新至少点亮一位，所以 $M$ 块砖至多 $67M$ 次这样的更新之后不再变化（每砖 $64$ 位位场加 $3$ 位规则掩码），与调度无关。

合流判据（`手工推导`）：记砖 $i$ 的更新为 $g_i$。若有一族单调且只增不减的映射 $e_i$，使得（1）对一切状态 $x$ 与一切 $i$ 有 $x \le g_i(x) \le e_i(x)$，（2）各 $g_i$ 的公共不动点都是各 $e_i$ 的公共不动点，则任何公平调度的终态都是不小于初态 $x_0$ 的各 $e_i$ 的最小公共不动点，与调度无关。证明骨架：状态只增，有限步后不再变化，公平性使每个 $g_i$ 都在终态 $x^{\ast}$ 上作用过，所以 $x^{\ast}$ 是各 $g_i$ 的公共不动点，由（2）也是各 $e_i$ 的；对任一不小于 $x_0$ 的各 $e_i$ 的公共不动点 $q$，对步数归纳得每一步的状态都不超过 $q$：$g_i(x) \le e_i(x) \le e_i(q) = q$。$g_i$ 自身不必单调（“停滞才升维”就不单调）。$g_i = e_i$ 的特例是约束传播里的混沌迭代定理［Apt 1999，arXiv 版定理 7 与推论 8］（`文献结果`；该文从最小元出发陈述，这里把它用在 $\{x : x \ge x_0\}$ 上）。

用到本节的改写上（`手工推导` / `NUM`）：取 $e_i$ 为“规则恰有两根轴时直接补满，再扩张一步”。把守卫取成“停滞即升维”（去掉 `bit 42 == 0` 一项）时两个条件都成立：公共不动点上每块砖都停滞，规则若仍恰有两根轴就会被改写，所以规则不再恰有两根轴，$e_i$ 也不动它；于是任意多块砖在任何公平调度下的终态相同。带 `bit 42 == 0` 的守卫不满足条件（2）：`bit 42` 已被点亮、规则仍是 `0x3` 而平面停滞的砖是 $g_i$ 的不动点，却不是 $e_i$ 的；此时终态可以依赖调度。算例：沿 $X$ 向相邻的两块无墙砖，初态 $A = (\mathtt{0x0000000100000000}, \mathtt{0x3})$（种子在 $(0,0,2)$），$B = (\mathtt{0x1}, \mathtt{0x3})$。先把 $A$ 更新到不变、再更新 $B$：$A$ 第一次更新就收到 $B$ 的种子送来的 $(3,0,0)$，两砖各自铺满 $z = 0$ 与 $z = 2$ 两层，各自的 `bit 42` 都在停滞之前点亮，两砖都停在 $(\mathtt{0x0000FFFF0000FFFF}, \mathtt{0x3})$。先把 $B$ 更新到不变、再更新 $A$：$B$ 铺满 $z = 0$ 层后停滞且 `bit 42 == 0`，升为 `0x7` 并铺满整砖，$A$ 随后也铺满，终态是 $A = (\mathtt{0xFFFFFFFFFFFFFFFF}, \mathtt{0x3})$、$B = (\mathtt{0xFFFFFFFFFFFFFFFF}, \mathtt{0x7})$。两种调度此后都接上轮转，都是公平的。

`NUM`：两砖、每砖至多一粒种子、规则取遍 `0x1`–`0x7` 的全部 $207{,}025$ 个无墙初态（$X$、$Z$ 两个方向）以及每方向 $20{,}000$ 组带墙随机初态上，对“任选一砖更新”的全部分支作穷举。“停滞即升维”下每个初态恰有一个终态，且与“规则恰有两根轴时当拍补满”所得的终态逐个相同。带 `bit 42 == 0` 守卫时，无墙全集中每个方向各有 $52{,}826$ 个初态的终态依赖调度，其中 $4{,}704$ 个连位场也不同（其余只差规则字）；带墙随机样本里 $X$ 向 $2{,}952$ 组、$Z$ 向 $2{,}930$ 组依赖调度。上面的两砖算例逐次执行过：先 $A$ 后 $B$ 共 $11$ 次改变状态的更新，先 $B$ 后 $A$ 共 $13$ 次，终态与上文一致。三砖一排（$X$ 向、规则都取 `0x3`、无墙）只做了 $2{,}000$ 组随机抽样，不是全集：“停滞即升维”下 $0$ 组出现多个终态；带守卫时 $1{,}886$ 组出现多个终态，其中 $1{,}021$ 组位场不同。

**停滞触发的翻转与删除（`手工推导` / `NUM`）。** 改写若可以撤销，合流判据仍能分清哪些量合流。对初态规则恰有两根活跃轴的砖，记初态缺的那根轴为它的指定位 $d_i$（初态 `0x3` 的指定位是 `0x4`），它由初态决定，不随规则字变化；初态规则只有一根轴或已有三根轴的砖没有指定位，规则字永不改写。“翻转”指：更新时若按当前规则扩张后位场不变（空位场也算停滞），就把规则字的 $d_i$ 位取反，当拍用新规则重算；带预算 $k$ 时每块砖至多翻转 $k$ 次。墙固定、初态位场不压墙时，规则字虽可变小，扩张结果仍包含原位场，所以位场只增不减。记 $F^\ast$ 为“停滞即升维”下的终态，即不小于初态的各 $e_i$ 的最小公共不动点。（一）预算无限时，任何公平调度下位场在至多 $64M$ 次改变位场的更新之后不再变化，且等于 $F^\ast$ 的位场；只要有一块砖带指定位，此后它每次被更新都翻转一次，状态永不停止变化，活锁只在规则字上。上界：规则字始终是 $F^\ast$ 中对应规则字的子集，扩张对自身位场、邻砖端口与规则字都单调，对步数归纳得每一步的位场都不超过 $F^\ast$ 的位场。下界：位场稳定之后，每次更新都不改位场；带指定位的砖在这次更新里，停滞判定或翻转后的当拍重算二者之一用的是补满的三轴规则，结果位场不变。公平性保证每块砖在稳定之后至少被更新一次，于是稳定位场配上补满的规则字是各 $e_i$ 的公共不动点，不小于初态，所以不小于 $F^\ast$。（二）预算 $k$ 有限时，每次改变状态的更新或点亮一位、或用掉一次预算，所以任何调度下改变状态的更新至多 $64M + kM_d \le (64+k)M$ 次（$M_d$ 为带指定位的砖数），公平调度下此后到达公共不动点。在那里每块砖都停滞，带指定位的砖若还有预算就会再翻转，所以每块恰好翻转了 $k$ 次，指定位等于 $k \bmod 2$。$k$ 为奇数时规则字与 $F^\ast$ 相同，终态是各 $e_i$ 的公共不动点，又不超过上界，所以终态就是 $F^\ast$，位场与规则字都与调度无关（$k = 1$ 即升维）。$k$ 为偶数时规则字回到初态的两轴规则，终态位场介于“从不改写”的终态位场与 $F^\ast$ 的位场之间，可以依赖调度。（三）“删除”对初态规则为 `0x7` 的砖另取一根轴作指定位，停滞时若该位为 $1$ 就清零并当拍重算；每块砖至多删一次，所以至多 $64M + M_d \le 65M$ 次改变状态的更新（这里 $M_d$ 为取了删除指定位的砖数），公平调度下此后停机，终态位场介于“一开始就删去指定位”与“从不删除”两种固定规则的终态位场之间，同样可以依赖调度。

算例（`NUM`）：沿 $X$ 向相邻的两块无墙砖，低侧 $B = (\mathtt{0x1}, \mathtt{0x1})$ 沿 $y = z = 0$ 一行铺到 `0xF` 后从 $(3,0,0)$ 把一位送进高侧 $A$ 的 $(0,0,0)$；$A = (\mathtt{0x0}, \mathtt{0x3})$，指定位 `0x4`，翻转预算 $k = 2$。先把空砖 $A$ 更新两次：两次都停滞，规则字 `0x3 → 0x7 → 0x3`，预算用完；此后 $B$ 的波到达，$A$ 只能在 $z = 0$ 层铺开，又经光晕回灌 $B$，两砖都停在 $\mathtt{0x000000000000FFFF}$。先把 $B$ 更新到不变：$A$ 收到种子后铺满 $z = 0$ 层才停滞，翻成 `0x7` 当拍跃上 $z = 1$ 层并铺满整砖，满砖再停滞时翻回 `0x3`，两砖都铺满，终态 $A = (\mathtt{0xFFFFFFFFFFFFFFFF}, \mathtt{0x3})$、$B = (\mathtt{0xFFFFFFFFFFFFFFFF}, \mathtt{0x1})$。两种调度此后都接上轮转，都是公平的。$k = 1, 3$ 时两种调度的终态都是两砖铺满、$A$ 的规则为 `0x7`，即升维的终态。把 $A$ 换成 $(\mathtt{0x0}, \mathtt{0x7})$ 并取删除、指定位 `0x4`，同样两种调度分别停在 $z = 0$ 层与整砖铺满。

`NUM`：在上面同一个两砖全集（$207{,}025$ 个无墙初态，$X$、$Z$ 两向）与每向 $20{,}000$ 组带墙随机初态上，对“任选一砖更新”的全部分支作穷举。翻转预算 $k = 1, 3$ 时每个初态恰有一个终态，且与升维的终态逐个相同；$k = 2$ 与 $k = 4$ 时无墙全集每向各有 $672$ 个初态的终态依赖调度（带墙样本 $X$ 向 $771$ 组、$Z$ 向 $739$ 组），这些初态的终态位场都不同，其余初态的终态位场等于升维终态的位场；无墙全集里这些初态的带指定位的砖初态位场都为空。有限预算 $k \le 4$ 下改变状态的更新最多 $61$ 次，远低于上界。预算无限时状态图有限，每个初态恰有一个不再离开的强连通分量，其中位场恒定且等于升维终态的位场，规则字遍历带指定位的砖的全部 $0/1$ 组合。删除（规则为 `0x7` 的砖逐一取三种指定位）在无墙全集每向有 $960$ 个（初态，指定位）组合依赖调度，带墙样本 $X$ 向 $922$ 组、$Z$ 向 $894$ 组。三砖一排（$X$ 向、规则都取 `0x3`、指定位都取 `0x4`、无墙）只对上文 $2{,}000$ 组抽样的前 $480$ 至 $662$ 组（可达状态过多的组跳过）做了检验，不是全集：$k = 1, 3$ 下每组恰有一个终态且等于升维的终态，预算无限时每组的位场都合流到升维终态的位场；$k = 2$ 下这些样本里没有出现依赖调度的组，但两砖时依赖调度要求带指定位的砖初态为空，这些样本很少覆盖这种情形，不能当作合流的证据。

**偶数预算与删除：终态与调度无关的充要条件（`手工推导` / `NUM`）。** 上文对偶数预算与删除只给出终态位场的上下界。下面的判据不涉及调度，对任意有限块数、任意相邻关系（一块砖不与自己相邻）、带墙与否都成立，两种改写可以一并处理。记 $E_i(w; r)$ 为全体位场为 $w$ 时砖 $i$ 按规则 $r$ 扩张一步所得的位场（光晕不加门控）；它对 $w$ 与 $r$ 单调，并且包含 $w_i$。带指定位的砖 $i$ 有三轴规则 $r_i^{+} = \mathtt{0x7}$ 与两轴规则 $r_i^{-}$：翻转时 $r_i^{-}$ 是初态规则，删除时 $r_i^{-}$ 是 `0x7` 去掉指定位；没有指定位的砖取 $r_i^{+} = r_i^{-}$ 为初态规则。偶数预算 $k \ge 2$ 与删除下终态的规则字都是 $r_i^{-}$，所以两个终态只可能差在位场上。记 $U$ 为各 $w \mapsto E_i(w; r_i^{+})$ 的不小于初态位场的最小公共不动点（翻转时是 $F^\ast$ 的位场，删除时是“从不删除”的终态位场）。对带指定位的砖的一个排列 $\pi = (i_1, \dots, i_m)$，从初态位场出发，对 $l = 1, \dots, m$ 依次把 $w_{i_l}$ 换成其余各砖保持当时位场不动时 $x \mapsto E_{i_l}(x; r_{i_l}^{+})$ 的不小于 $w_{i_l}$ 的最小不动点，所得位场记作 $S_\pi$；再记 $P_\pi$ 为各 $w \mapsto E_i(w; r_i^{-})$ 的不小于 $S_\pi$ 的最小公共不动点。

1. 任何公平调度的终态位场 $T$ 都满足 $P_\pi \le T \le U$，其中 $\pi$ 把带指定位的砖按第二次翻转（删除时按删除）的先后排列。
2. $U$ 与每一个 $P_\pi$ 都是某个公平调度的终态位场。
3. 所以终态与调度无关，当且仅当每个排列 $\pi$ 都有 $P_\pi = U$；等价地，在每个 $P_\pi$ 处带指定位的砖按三轴规则都不能再扩张，即 $E_i(P_\pi; r_i^{+}) = (P_\pi)_i$。
4. $P_\pi$ 只依赖相邻的带指定位的砖在 $\pi$ 中的相对次序，所以对这些砖之间相邻关系的每个无圈定向各算一次即可；带指定位的砖两两不相邻时只有一个 $P$。
5. $U$ 与 $P_\pi$ 都不含 $k$，所以终态是否依赖调度对一切偶数 $k \ge 2$ 是同一个答案。删除用的是同一个判据：把翻转初态里每块两轴砖换成 `0x7` 并以所缺的轴为指定位，得到的删除初态有相同的 $U$ 与 $P_\pi$；删除初态里还可以有不带指定位的两轴砖，所以两种改写下依赖调度的初态个数不必相同。

理由如下。上界 $T \le U$ 已在上文（规则字始终是 $r_i^{+}$ 的子集）。第 2 条中的 $U$：先只做两类更新，一类是更新一块未停滞的砖，另一类（仅翻转）是更新一块停滞着、规则仍是两轴、尚未翻转过的带指定位的砖；停滞着且规则为三轴的带指定位的砖一律不更新。这样的每次更新或点亮一位，或完成某块砖的第一次翻转，所以有限步之后无可更新。此时每块砖都停滞；翻转时带指定位的砖都恰好翻转过一次、规则为 $r^{+}$（第二次翻转要在三轴规则下停滞时被更新，这一阶段不做这种更新），删除时没有砖删除过。于是位场是各 $E_i(\cdot\,; r_i^{+})$ 的公共不动点，不小于初态位场，故不小于 $U$，又不超过 $U$。此后接上轮转：带指定位的砖逐次用完余下的改写，每次重算都不改位场，因为 $E_i(U; r) \subseteq E_i(U; r_i^{+}) = U_i$。第 2 条中的 $P_\pi$：把 $i_1$ 连续更新到用完全部改写，再更新 $i_2$，依此类推，最后接上轮转。其余各砖不动时连续更新带指定位的砖 $i$：翻转时先按两轴规则扩张到停滞，第一次翻转后按三轴规则扩张到停滞，这时的位场就是 $x \mapsto E_i(x; r_i^{+})$ 的不小于起始位场的最小不动点；第二次翻转不改位场，此后每次更新都停滞并翻转一次，位场不变，直到预算用完，$k$ 为偶数，规则回到 $r_i^{-}$。删除时按三轴规则扩张到停滞即删除，位场不变。全部砖处理完之后规则字不再变化，余下的是固定规则 $r_i^{-}$ 的单调系统，公平调度停在不小于 $S_\pi$ 的最小公共不动点 $P_\pi$；由此也有 $P_\pi \le U$。第 1 条的下界：取一个公平调度，终态位场为 $T$。带指定位的砖 $i$ 在它第二次翻转（删除时为删除）的那次更新里被判定为在规则 $r_i^{+}$ 下停滞，即当时 $E_i(w; r_i^{+}) = w_i$；记这次更新的序号为 $t_i$，按 $t_i$ 从小到大把这些砖排成 $\pi$。对 $l$ 归纳证明：在第 $t_{i_l}$ 次更新时 $w_{i_l} \ge (S_\pi)_{i_l}$。此时排在 $i_l$ 之前的邻砖的位场已不小于它们在 $S_\pi$ 中的值（归纳假设，加上位场只增不减），其余各砖不小于初态位场；记 $x^\ast = w_{i_l}$，它不小于初态位场，并且对任何 $x \le x^\ast$，用构造 $S_\pi$ 时保持不动的邻砖位场算出的 $E_{i_l}(x; r^{+})$ 不超过用此时真实位场算出的 $E_{i_l}(x^\ast; r^{+}) = x^\ast$，所以从初态位场出发的迭代不会超出 $x^\ast$。于是 $T \ge S_\pi$（不带指定位的砖在 $S_\pi$ 中就是初态位场）。终态里每块砖都停滞且规则为 $r_i^{-}$，所以 $T$ 是各 $E_i(\cdot\,; r_i^{-})$ 的公共不动点，$T \ge P_\pi$。第 3 条由前两条得出；第二种说法是因为 $P_\pi$ 已经是各 $E_i(\cdot\,; r_i^{-})$ 的公共不动点且 $P_\pi \le U$，它等于 $U$ 当且仅当它也是各 $E_i(\cdot\,; r_i^{+})$ 的公共不动点。第 4 条：处理一块砖只读它的邻砖、只改它自己，所以不相邻的两块砖先处理哪一块结果相同；两个排列若在每对相邻的带指定位的砖上次序一致而又不相同，其中一个里就有紧挨着的两块砖在另一个里次序相反，这两块砖必不相邻，交换它们不改变结果而使逆序数减一，对逆序数归纳即得。

这个判据把“对一切公平调度”换成了对初态做有限次闭包计算。逐个排列计算不是多项式时间的方法：排列（无圈定向）的个数可以随带指定位的砖数指数增长，一排 $m$ 块两两相邻的带指定位的砖有 $2^{m-1}$ 个定向。一般也没有单独一个最坏的排列，终态位场除 $U$ 与各 $P_\pi$ 之外还可以取中间值，第 1 条只给出它们的上下界（两砖时这两种情形都已出现，`NUM`）。由判据可以直接读出三条推论。其一，沿 $X$ 向排成一排的无墙砖、规则都取 `0x3`（指定位都是 `0x4`）时，任意块数、任意初态位场、任意偶数 $k$ 下终态都与调度无关：位场全空时位场始终为空；否则取一块初态非空的砖 $j$，每块砖都带指定位，轮到 $j$ 时它的位场非空，无墙砖里非空集合的三轴闭包是整块砖，满砖把整个 $x$ 端面送给 $X$ 向邻砖，邻砖沿 $X$ 铺开即满，所以每个 $P_\pi$ 都是全部铺满，等于 $U$。上文三砖抽样的正是这一族，那里没有出现依赖调度的样本并非偶然。其二，把同样两块 `0x3` 砖改为沿 $Z$ 向相邻，下砖放一枚不在顶面的种子、上砖为空：先处理上砖时它保持为空，下砖铺满之后上砖只收到 $z = 0$ 一层并停在那里，$P = (\text{满}, \mathtt{0x000000000000FFFF})$，而 $U$ 是两砖都满，终态依赖调度。其三，三砖在偶数预算下可以依赖调度：在上文两砖算例的 $A$ 的高侧再接一块 $C = (\mathtt{0x0}, \mathtt{0x1})$，则 $P_\pi$ 是三砖都停在 $\mathtt{0x000000000000FFFF}$，$U$ 是三砖都满。至于阿贝尔网络：它的结论是终态与处理次序无关，而偶数预算与删除下存在终态依赖调度的初态，所以这两种改写不能写成各处理器终态决定各砖位场的阿贝尔网络；“停滞即升维”与奇数预算的合流由本小节的判据给出，不经过该定理。以上推导未形式化，不计入 Lean 验证。

**判定终态是否依赖调度的复杂度（`手工推导` / `NUM` / `文献结果`）。** 一块砖的非墙体素按六邻接分成的连通分支叫作腔。（一）每块带指定位的砖至多有一个腔时（无墙时总是如此；其余砖的墙不限），一次闭包计算即可判定：把初态非空或有非墙体素正对邻砖初态亮体素的带指定位的砖整腔点亮，其余照初态，再取规则 $r_i^{-}$ 下不小于它的最小公共不动点 $P_{\min}$。这些砖在任何次序下都铺满自己的腔，其余带指定位的砖排在最前时保持为空，所以 $P_{\min}$ 是最小的 $P_\pi$，终态与调度无关当且仅当 $P_{\min} = U$；给定每块砖的邻砖表时，用时与砖数成正比。（二）腔数不限时，判定“存在 $\pi$ 使 $P_\pi \ne U$”是 NP 完全的，对任意固定的偶数 $k \ge 2$ 的翻转与对删除都是如此。$\pi$ 就是证书，所以属于 NP；困难性由平面单调 3-SAT 归约：每个子句至多三个文字、全正或全负，输入附有单调的直角表示：变量排在一条水平线上，全正子句画在线的上方，全负子句画在下方，连线竖直且互不相交［Khosravi 2012，定理 2.2］（`文献结果`）。每个变量对应一棵由相邻的砖连成的树，每个子句对应三棵树的一处会合；腔的接法使每个 $P_\pi$ 或者等于 $U$，或者恰好缺一片公共的暗区。暗区不亮，当且仅当：每块砖在 $\pi$ 中先于它的全部树邻砖或后于它们全部，于是每棵树只剩两种交替方式，即真与假；每个子句处两对指定的相邻砖次序正确；每个子句处一条经过六块砖的腔链不沿 $\pi$ 递增，而在前两条之下，它递增恰当三个文字全假。反过来，满足赋值所要求的次序关系无圈，取线性延拓即得 $\pi$。这些砖排在一个平面层里；上下各铺一层规则为 `0x7`、不带指定位的砖，再在平面层的外角放一块同样的砖接通上下两层，暗区就连成一片；$m$ 个子句共用 $O(m^2)$ 块砖，砖型目录不在此列出。归约与排布的论证是手工的，对一切公式成立；其中用到的局部接触性质由程序穷举（`NUM`）：平面层的 $36$ 种砖型，以及 $244$ 种层内相邻砖对，后者包含排布在该层能产生的每一种。另对至多 $3$ 个变量、至多 $4$ 个子句（每个至多三个文字，可重复）且有上述表示的全部 $110{,}370$ 个公式（其中 $24{,}588$ 个不可满足）逐个编译，并在全部次序上判定，结果都与可满足性一致。以上推导未形式化，不计入 Lean 验证。

`NUM`：在上文的两砖全集与带墙样本上，判据给出的“依赖调度”与穷举全部调度所得逐例相同（无墙每向 $672$ 个翻转初态与 $960$ 个删除组合，带墙样本 $771$、$739$ 与 $922$、$894$ 组），每个终态的位场都满足第 1 条的上下界，$U$ 与每个 $P_\pi$ 都出现在终态里；$k = 2$ 与 $k = 4$ 下依赖调度的是同一批初态，$k = 6$ 在每向 $20{,}000$ 个无墙与 $5{,}000$ 个带墙抽样初态上也是这一批。位场既不等于 $U$ 也不等于任何 $P_\pi$ 的终态在两砖时出现 $19$ 例，都带墙；三砖时无墙也出现，例如 $X$ 向一排、规则依次为 `0x6`、`0x6`、`0x1`、只在第三块砖放一枚种子 $\mathtt{0x40000}$（$k = 2$）。三砖沿 $X$ 向一排、规则都取 `0x3`、每砖至多一枚种子的全部 $274{,}625$ 个无墙初态上，六个次序的 $P_\pi$ 都等于 $U$。规则随机混合、每砖至多一枚种子的三砖初态（$X$、$Z$ 两向，翻转 $k = 2$ 与删除，带墙与否，共八种设定各 $5{,}000$ 个）里，$897$ 个因可达状态超过 $2{,}000{,}000$ 而未穷举完，其余初态上判据与穷举逐例相同；另对作过穷举尝试的全部 $43{,}910$ 个三砖初态（含未穷举完的）各取 $20$ 个随机调度，共 $878{,}200$ 个，终态都满足第 1 条的上下界。第二条推论对不在顶面的全部 $48$ 枚种子成立，种子在顶面的 $16$ 例终态与调度无关；第三条推论的例子经穷举恰有两个终态。四块以上的砖、非一排的相邻关系与三砖 $k > 2$ 未做程序检验。

---

## 38.49.3 `OQR-0` 闭合 $k$ 线（$k \le 6$）位切片求值与六格闭合环 `Rule 110` 单拍后继表求值及相空间解析（`23` 个伊甸园态与移位共轭双 `9` 拍环）对比可逆 Feistel 对合双射（破壁四） {#sec-ch38-49-3}

Wolfram 提出的**计算不可约性（Computational Irreducibility）**论题与 Cook 对 `Rule 110` 图灵通用性的证明［Wolfram 1983, 2002; Cook 2004，属 **`文献结果`**］要求我们首先划清严格的可计算性与复杂性边界：Cook（2004）通过**最终周期背景配置（ultimately periodic background configurations）**上的循环标签系统模拟，证明了 `Rule 110` 在**一维无限晶格**上的图灵通用性，故无限晶格（最终周期背景）上无界时间的**有限局部图样出现问题／模拟标签系统停机配置出现问题**属**图灵不可判定**；相对地，在任意固定宽度 $N$ 的**有限周期环**上，完整环配置空间至多含 $2^N$ 个状态，故完整配置可达性均可借 $\le 2^N$ 步内的周期检测而**严格可判定**，唯朴素全状态穷举的规模随 $2^N$ 指数增长——`OQR-0` 既不声称绕过无限晶格的图灵不可判定性，也不消除宽有限环的 $2^N$ 指数状态膨胀。在有界窗口上，[§38.46.1](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md#sec-ch38-46-1)的 `OQR-0` 六正交基位棋盘 $\mathrm{basis}_{64} = [B_0, B_1, B_2, B_3, B_4, B_5]$ 将全部 $2^6 = \mathbf{64}$ 种六线输入赋值一次性装入 `6` 枚 `u64` 寄存器，**单轮免进位按位运算即可同时求出全部 `64` 列组合后继表**（与位打包布尔仿真器的标准多字位切片求值一致，但在此与 `OQR-0` 固定 `basis64` 验证基及[§38.47](ch38-s47-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis.md)逻辑 `6-LUT` `INIT` 硬件单元直接合一）。尤为关键的是必须区分开边界组合切口与闭合 $k$ 线状态系统：若一般 `<= 6` 线切口仍依赖未观测开边界外部元胞，所得仅是开子电路的组合映射；**唯有对由 $k$（$1 \le k \le 6$）根独立二元状态线构成的动力学闭合有限状态更新**（影响转移的全部输入均属于这 $k$ 根状态线或固定为参数，无未观测外部邻居），`basis64` 的 `64` 列真值表中**每一种互异的 $2^k$ 状态赋值各重复 $2^{6-k}$ 次**，按每种赋值解码一列代表元并做有限图遍历，即给出 **$2^k$ 个配置上的有限有向转移图**（例如闭合 5 格环为 $2^5 = 32$ 态；**当且仅当 $k = 6$ 时为完整的 $2^6 = \mathbf{64}$ 态自映射**，如闭合六格周期环 `Rule 110` 与闭合六格 Feistel 环，以下精确计数均属 **`手工推导` / `NUM`**）：

把每格的字按同一位序排开，同一列就组成一个环上的布尔状态。逐字更新时，每个输出位只读取三个相邻字的同一列。

::: {.theorem #thm-ch38-rule110-periodic-columns title="周期环上的 Rule 110 位列演化" lean="D5/S3/StatisticalMechanics/CellularAutomata/Rule110/PeriodicColumns.read_evolve"}
取任意正长度的周期环和任意位宽的初始字行。任选一个合法位列。字行按 Rule 110 的布尔式 $(C \lor R) \land \neg(L \land C \land R)$ 逐位同步更新，其中 $L$ 与 $R$ 分别取循环左邻和右邻。对任意步数和任意格，更新后读取该位列得到的值，等于从初始字行的同一位列出发执行相同步数的标量 Rule 110 更新所得的值。
:::

::: proof
零步时两种读法都给出初始位。每步只组合左邻、本格和右邻的三个同列位。读位与按位或、与、取反交换，因此对步数归纳即可。完整证明由 Lean 内核检查。
:::

1. **闭合六格周期环的单拍后继表、伊甸园态与吸引盆**。
   一维 `Rule 110` 的局部布尔定律为 $f_{110}(l, c, r) = (c \lor r) \land \neg(l \land c \land r)$。在闭合 6 格周期环 $j \in \mathbb{Z}_6$（状态编码 $s = \sum_{j=0}^5 w_j 2^j \in \{0,\dots,63\}$，左邻 $l_j = w_{(j-1)\bmod 6}$、右邻 $r_j = w_{(j+1)\bmod 6}$，无任何外部未观测元胞）上，对 $j = 0,\dots,5$ 直接执行一次整字位运算

   $$
   B'_j \;:=\; \bigl(B_j \mathbin{|} B_{(j+1)\bmod 6}\bigr) \;\mathbin{\&}\; \neg\bigl(B_{(j-1)\bmod 6} \mathbin{\&} B_j \mathbin{\&} B_{(j+1)\bmod 6}\bigr) \;\in\; \mathrm{u64}, \tag{38.49.5}
   $$

   在 [@thm-ch38-rule110-periodic-columns] 中取六格、64 位和一步。初始字 $B_j$ 的第 $s$ 位是配置 $s$ 在格 $j$ 上的初始值，所以式 (38.49.5) 的输出第 $s$ 列给出配置 $s$ 的标量后继。将该列解码为 $\sum_{j=0}^5 ((B'_j \gg s)\mathbin{\&}1)\,2^j$，即可遍历这张 64 态转移图。以下三项相空间结论来自有限枚举（`手工推导` / `NUM`）。
   - **解码像集位图与 `23` 个不可达伊甸园态（无前驱入度零配置，沿用 Moore 1962 与 Myhill 1963 的伊甸园态术语）**：解码并汇总全部 `64` 列的后继编号生成 64 位像集位图 **`reached110 = 0xFBDFB2EADF48F8C9`**，其置位数 $\operatorname{popcount}(\mathrm{reached}_{110}) = \mathbf{41}$，取反即得 **`64 - 41 = 23` 个精确伊甸园态**：

     $$
     \mathcal{E}_{110}^{(6)} \;=\; \{1, 2, 4, 5, 8, 9, 10, 16, 17, 18, 20, 21, 23, 29, 32, 34, 36, 40, 42, 43, 46, 53, 58\}, \qquad \lvert\mathcal{E}_{110}^{(6)}\rvert = \mathbf{23}, \tag{38.49.6}
     $$

     精确分解为 `6` 个单置位态（`{1, 2, 4, 8, 16, 32}`）、`9` 个非相邻双置位稀疏对（`{5, 9, 10, 17, 18, 20, 34, 36, 40}`）、`2` 个周期-`2` 交替对径态（`{21, 42}`）与 `6` 个四置位态（`{23, 29, 43, 46, 53, 58}`，$6 + 9 + 2 + 6 = 23$；注：原始笔记草算 `14` 态系漏计 `9` 个非相邻双置位稀疏对所致，位级精确真值为 `23`）。
   - **共轭交替对 `21` 与 `42` 的二步同归湮灭**：交替伊甸园根态 **`21`（`010101₂`）与 `42`（`101010₂`）**在第 `1` 拍同时坍缩至全一态 **`63`（`111111₂`）**，随即在第 `2` 拍双双湮灭入全零静默不动点 **`0`（`000000₂`）**。
   - **全相空间 `10 + 27 + 27 = 64` 三盆地完备剖分**：64 个配置无一遗漏地划分为汇入不动点 `[0]` 的 **`10` 态静默盆地**（`1` 个不动点加 `9` 个瞬态前驱），以及**单格循环移位共轭的两条 `9` 拍极限环（每环含 `9` 个周期态、各统辖 `27` 态吸引盆地，含 `18` 个瞬态前驱）**：第一环 `[7 → 37 → 55 → 28 → 22 → 31 → 49 → 25 → 61]` 在 6 格环单格循环旋转下直接映为第二环 `[14 → 11 → 47 → 56 → 44 → 62 → 35 → 50 → 59]`（即 `[11 → 47 → 56 → 44 → 62 → 35 → 50 → 59 → 14]`），而空间镜像反射则将环一周期态 `37`（`100101₂`）映为两环之外的瞬态 `41`（`101001₂`），证明两环系单格平移共轭而非空间镜像手性对。

::: {.viz src="fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox" preset="oqr0-64universe-rule110-attractor-and-23-eden-states" height="500"}
闭合六胞环 `Rule 110` 的 `OQR-0` 64 宇宙相空间与 `23` 个伊甸园态（`OMEGA//FRACTAL-CA` · `oqr0-64universe-rule110-attractor-and-23-eden-states`）：在 `basis64` 上一次按位求值并解码遍历，完整呈现 `41` 个可达态（`0xFBDFB2EADF48F8C9`）、`23` 个无前驱伊甸园态、交替根态 `21, 42 → 63 → 0` 汇流以及 `10 + 27 + 27 = 64`（不动点 `[0]` 盆地配两条单格循环移位共轭的 `9` 拍极限环）完整吸引盆结构（`NUM`）。
:::

**任意环长上的伊甸园证书（`手工推导` / `NUM`）**：上面的六格后继表靠列出全部 `64` 个配置的后继得到，在 $N$ 格环上要列 $2^N$ 行；判定一个给定配置 $s$ 是否为伊甸园态却不需要这张表。对任意半径 `1` 的二元规则 $f$ 与任意 $N \ge 3$，若 $s$ 没有前驱，则存在一份 $N - 1$ 次调用、切口至多六线的 `OQR-0` 证书（`手工推导`）。待证电路以未知的上一拍配置 $x$ 为输入：$m_j := [f(x_{j-1}, x_j, x_{j+1}) = s_j]$（下标模 $N$），$E$ 是全部 $m_j$ 的与；$E$ 恒为 $0$ 恰说明 $s$ 没有前驱，证书把 $E$ 并入 $\mathsf{Const}_0$ 类。证书沿环扫一遍：每一步只记下开头两格与当前两格在已读过的约束下还能取哪些值（至多 `16` 组），用一次调用把这张小表向前推一格；扫完一圈，表里没有一组值能把环合上，$E$ 就恒为 $0$。内核只接受真等价，所以有前驱的配置得不到这样的证书，这一点与证书如何生成无关。判定方法本身是已知的：一维元胞自动机配置的前驱对应德布鲁因图中标号序列为该配置的路径［Sutner 1991］；据该文（第 20 页），一维全局映射单射性的可判定性更早由 Amoroso & Patt（1972）给出（`文献结果`）。这里新的只是把这一判定写成内核逐次可核的证书。构造、两种写法、执行范围与对照见[附录 S.7](appendix-s.md#sec-appendix-s-7)；同一小节还给出两步无前驱配置的证书（冲突掩码规则下 $N \ge 6$ 时 $17N + 5$ 次调用，切口至多六线），以及一般步数 $T$ 的无前驱配置的证书（$C_T N + D_T$ 次调用，切口至多六线，$T \le 5$ 已执行）。`Rule 110` 的伊甸园态个数有对一切 $N \ge 2$ 成立的闭式，有前驱的配置所占比例按 $(\lambda / 2)^N$（$\lambda = 1.8971794\ldots$）趋于零，见[附录 S.8](appendix-s.md#sec-appendix-s-8)（`手工推导` / `NUM`）。

**三维的情形（`MODEL` / `手工推导` / `NUM` / `文献结果`）**：本书印出的三维规则是式（38.43.3）的六邻域扩张 $F$。在开边界盒中固定障碍集与轴掩码，记 $V$ 为全体非障碍格；按 $V$ 上的最短路距离，$T$ 拍就是半径 $T$ 的膨胀：$F^T(y) = B_T(y)$。$x$ 有 $T$ 步前驱当且仅当 $F^T\bigl(V \setminus F^T(V \setminus x)\bigr) = x$，两遍广度优先搜索即可判定，用时与 $T$ 无关。无前驱的证书是一个亮格 $v$ 与一组暗格 $Z$，使 $B_T(v)$ 的每格到 $Z$ 的距离都不超过 $T$；$v$ 远离边界与障碍时，$Z$ 至少 $3$ 格（$T = 1$ 时 $4$ 格），且取得到。书中未印出三维格气规则，这里另设模型：每格 $q$ 位，先逐格查碰撞表 $C$，再用置换迁移各位。$x$ 有一步前驱当且仅当撤销迁移后每格的状态都在 $C$ 的像中；$C$ 是双射时，任何步数都没有伊甸园态。把生命游戏逐层叠成三维规则，判定有限图样无前驱仍是 coNP 完全的。判定有限环面 $\mathbb{Z}_a \times \mathbb{Z}_b \times \mathbb{Z}_c$ 上的整个配置在同一环面上无前驱，也是 coNP 完全的，$c = 1$ 且 $a = b$ 时已是 coNP 困难的（`手工推导`）。环面上的前驱是多项式大小的见证，所以这一问题属于 coNP。归约取自［Salo & Törmä 2025，arXiv 版］：把定理 5 的证明中由可满足性实例算出的有限支撑电路连同一圈无线砖截成矩形，周期重复，再按定理 1 把每块砖代换为 $450 \times 450$ 的图样，得到一层环面配置，其余各层全取 $0$（全 $0$ 层以全 $0$ 层为前驱）。环面上的前驱展开后是整个平面上的前驱，由定理 1，周期重复的电路有满足赋值，各份之间隔着无线砖，限制到其中一份就是原实例的满足赋值；反过来，定理 4 的证明给出与平移交换的截面，它把周期重复的满足赋值送到周期相同的前驱。这一归约与所引结论一样，以该文作者用计算机核验的电路小件为前提。以上推导未形式化，不计入 Lean 验证。

**三维证书的格数随步数线性增长（`手工推导` / `NUM`）**：在无障碍的 $\mathbb{Z}^3$ 上，记 $W(T)$ 为无前驱配置的最小证书所含暗格数的最大值，证书的中心在全部可用的亮格中任选。则有绝对常数 $C$，使 $\lfloor T/2 \rfloor + 1 \le W(T) \le C\,T$（`手工推导`）。下界的例子（$T \ge 3$）：令 $m = \lceil T/2 \rceil$，取暗格 $(i, -i, -T)$，$\lvert i \rvert \le \lfloor T/2 \rfloor$；$T$ 为奇数时再加 $\pm(m, m, 0)$、$(\pm m, 0, m)$、$(0, \pm m, m)$，$T$ 为偶数时再加 $\pm(m+1, m, 0)$、$\pm(m, m+1, 0)$、$(\pm(m+1), 0, m)$、$(0, \pm(m+1), m)$。每个 $(i, -i, 0)$ 只在一个暗格的半径 $T$ 球内，而每个可作证书中心的亮格，其半径 $T$ 的球至少含 $\lfloor T/2 \rfloor + 1$ 个这样的格。上界分两种情形。若某个可作证书中心的亮格与某个暗格的距离不超过 $2$，它已有至多 $192(T+1) + 1$ 格的证书。否则任取一个证书中心 $v$，为 $B_T(v)$ 的每一格取欧氏距离最近的暗格；两者的位移由一个坐标主导时，这个暗格朝该格一侧的五个相邻格都是亮格，又都不能作证书中心，各自的球内有一个不被任何暗格盖住的格，这些格限制了贪心选出的暗格在每个小方块里的个数，合计 $O(T)$ 个。逐步推导见[附录 S.9](appendix-s.md#sec-appendix-s-9)，所得的 $C < 2 \times 10^9$ 未作优化。中心若事先指定，最坏情形是 $T$ 的二次式：取暗格 $(x, y, h)$，$\lvert x \rvert + \lvert y \rvert \le T$，$x + y$ 为偶数时 $h = -T$，为奇数时 $h = T$，则原点可作证书中心，而每个 $(x, y, 0)$ 只在同一竖列那个暗格的球内，以原点为中心的证书须用上全部 $2T^2 + 2T + 1$ 个暗格；另一方面任何证书中心都有至多 $18(2T^2 + 2T + 1)$ 格的证书，因为最小证书的每个暗格各有一个只由它盖住的格，每条轴向直线至多分到六个。在 $\mathbb{Z}^2$ 的四邻域扩张中，同样定义的最大值不随 $T$ 增长，至多为 $8$（`手工推导`，推导在同一附录节的末尾），$T \le 3$ 时恰为 $4$（`NUM`）。$T = 2$ 时穷举给出 $W(2) = 15$（`NUM`）。以上推导未形式化，不计入 Lean 验证。

2. **闭合 6 格非线性可逆 Feistel 分区元胞自动机的有限对合双射与零伊甸园对照（`手工推导` / `NUM`）**：
   将同一组 $\mathrm{basis}_{64}$ 送入闭合 6 格非线性可逆偶奇分区 Feistel 自动机 $\mathcal{G}(w_0,\dots,w_5) := \bigl(w_0,\; w_1 \oplus (w_0 \lor w_2),\; w_2,\; w_3 \oplus (w_2 \lor w_4),\; w_4,\; w_5 \oplus (w_4 \lor w_0)\bigr)$，两轮按位求值直接证实 $\mathcal{G}(\mathcal{G}(\mathrm{basis}_{64})) = \mathrm{basis}_{64}$：由初等有限计数，对合映射 $\mathcal{G}$ 在有限 64 态空间 $\{0,1\}^6$ 上必然是**双射**（解码像集位图为全一字 **`0xFFFFFFFFFFFFFFFF`**，具 **`64` 个互异后继、`0` 个伊甸园态**）。这一有限环结果构成**无限晶格 Moore–Myhill 花园伊甸园定理**［Moore 1962; Myhill 1963］的**有限环对应物（而非其特例）**——在无限配置空间 $\Sigma^{\mathbb{Z}^d}$ 上，Moore–Myhill 定理将全局满射性（无伊甸园配置）等价刻画为**前单射性（pre-injectivity）**而非普通单射性。

::: {.viz src="fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox" preset="reversible-feistel-bijection-zero-eden-toggle" height="500"}
闭合六胞可逆 Feistel 分区自动机的二步对合双射与零伊甸园相图（`OMEGA//FRACTAL-CA` · `reversible-feistel-bijection-zero-eden-toggle`）：两轮 `basis64` 求值精确还原输入基位板，64 个状态全部可达（`0` 个伊甸园态，每个状态恰有唯一前驱，分解为二拍对合对与不动点），支持与 `Rule 110` 不可逆汇流盆地原位切换对比（`NUM`）。
:::

3. **三大自动机体系结构范式全景对照矩阵（`文献结果` + `MODEL`）**：

   | 自动机架构核心维度 | 经典平铺元胞自动机（冯·诺依曼 29 态 / 生命游戏 / `Rule 110`） | 经典可逆分区自动机（Fredkin / `CAM-6`［Toffoli & Margolus 1987］/ `CAM-8`［Margolus 1996］） | **`ChairTile64 / OQR-0` 可重整化分形同像原胞机** |
   | :--- | :--- | :--- | :--- |
   | **空间几何基元** | 无内部跨尺度结构的零维点格元胞，仅持有限字母表 $\Sigma$ 的单个标量态（冯·诺依曼 CA 为 `29` 态；`Life` 与 `Rule 110` 等二元 CA 为 `1` 比特 `{0,1}`） | 交替平移 $2\times 2$／$2\times 2\times 2$ Margolus 分区块 | **自带 `56-bit Chair44` 榫卯躯体 $+$ `8-bit` `bits 42..63` 喉窗的三维 `u64`“原胞”** |
   | **跨尺度因果传播** | 单尺度 $c = 1$ 逐格慢爬（有界 `512` 体素 `12` 拍耗费 `96` 次砖更新；仿真器层虽可用 Gosper `Hashlife`［1984］四叉树记忆化精确跳步重复图样，底层因果速率仍为 $c = 1$） | 仍限于固定晶格步长 $c = 1$，无跨层粗粒化跃迁 | **单砖 `1 : 2` 与有界无墙八砖内部六面光晕单调扩张 `1 : 4`（底层细因果仍为 $c=1$，寄存器内 `256/256` 精确有损占据摘要以 `3` 宏观步抵 `96` 次细更新；触发 $\mathrm{wall}_m \neq 0 \lor T_m \notin \{\mathtt{0x0}, \mathtt{0xFFFFFFFFFFFFFFFF}\}$ 的砖回退细算）** |
   | **规则与数据关系** | 外生焊死全局规则（二维 `0x3` 遇防火墙永久死锁于 `0xF`） | 外生固定可逆置换表，逻辑靠台球碰撞拼装 | **`OrthoLisp-64` `bit 3` 克莱因受控同像**（形式等价于携规则位的扩充状态字母表，停滞且 `bit 42 == 0` 时直接以寄存器掩码内生叉积 `0x3 ↦ 0xB ↦ 0x7` 穿 `bit 21` 破壁，无需滑翔机编译） |
   | **时钟与能耗模式** | 全局同步时钟每拍重扫全部空转与饱和区 | 全局同步交替分区时钟，无局部零残差休眠 | **无 `PC` `(nxt ⊕ cur) == 0` 局部自休眠**（邻面光晕未变时局部静默，异步网格随光晕变更唤醒）；有损粗粒化将部分波前归入**非线性 $\mathsf{Coarsen}_{\forall}$ 纤维** |
   | **相空间与伊甸园可见性** | 标量单轨迹演进隐藏前驱与伊甸园集（二元 CA 虽亦可做多字位切片，但未与硬件 `6-LUT` 及三维原胞算子直接合一） | 单轨迹可逆回溯，标量演进一次仅跟踪单一配置 | **`OQR-0` `basis64` 将位切片求值与逻辑 `6-LUT` `INIT` 及三维原胞直接统一**；对闭合 $k$ 线（$1 \le k \le 6$）系统导出 $2^k$ 态图（$k=6$ 闭合六格 `Rule 110` 单拍求后继表，经解码与图遍历得 `41` 可达态与 `23` 伊甸园态） |

::: {.viz src="fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox" preset="four-automata-paradigm-comparison-matrix" height="500"}
自动机架构范式全景比较矩阵（`OMEGA//FRACTAL-CA` · `four-automata-paradigm-comparison-matrix`）：沿几何原胞、多尺度传播延迟、规则—数据同像性、局部静止条件与有界割集相空间验证五个维度，对比经典平坦 CA、可逆分块 CA（Fredkin／Margolus `CAM-6`／`CAM-8`）、异步自定时 CA 与 `ChairTile64 / OQR-0` 分形同像原胞机（`MODEL`）。
:::

---

## 38.49.4 分形同像原胞机模型 $\mathfrak{C}_{\mathrm{FracHomo}}$、零浮点核验总账、开放课题与四层认识论封账 {#sec-ch38-49-4}

我们将超越经典元胞自动机的四重破壁机制收束为正式形式模型，给出完整零浮点核验账本、三项开放前沿与四层认识论封账，并迈向本章单孔虫洞倒数第二节与纯四项余积压轴收官之节：

::: {.definition #def-ch38-fractal-homoiconic-ca-model title="ChairTile64 / OQR-0 可重整化分形同像原胞自动机模型（MODEL）"}
在本书 **`MODEL`** 拟议空间计算架构层中，**可重整化分形同像原胞自动机**定义为五元组

$$
\mathfrak{C}_{\mathrm{FracHomo}} \;:=\; \bigl(\mathcal{U}_{56+8},\; \mathcal{R}_{1:4}^{(512\to 8)},\; \Phi_{\mathrm{bit3}},\; \mathcal{Q}_{\oplus=0},\; \mathcal{P}_{\mathrm{OQR\text{-}0}}^{(64)}\bigr), \tag{38.49.7}
$$

其中：

1. **三维榫卯穿喉原胞 $\mathcal{U}_{56+8}$**：以 `56-bit Chair44` 躯体与 `8-bit` `bits 42..63` 喉道窗口构成的 `u64` 原胞取代仅持有有限字母表 $\Sigma$ 单个标量态的零维无结构元胞；
2. **分形多速率重整化跃迁算子 $\mathcal{R}_{1:4}^{(512\to 8)}$**：与[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)的单砖 `1 : 2` 重整衔接，在有界无墙八砖（`2×2×2` 瓦片、`512` 体素）立方晶格（配内部六面光晕交换）的单调扩张上按式（38.49.2）实现全 `256` 宏观态精确对易的 `1 : 4` 有损宏观占据步进，并在任一参与砖触发显式非零墙检测或整砖非均匀的回退判据 $\mathrm{wall}_m \neq 0 \lor T_m \notin \{\mathtt{0x0000000000000000}, \mathtt{0xFFFFFFFFFFFFFFFF}\}$（等价于 $\mathrm{wall}_m \neq 0 \lor \Sigma_{\mathrm{rough}}(T_m) \neq 0 \lor \mathsf{Coarsen}_{\forall}(T_m) \notin \{\mathtt{0x00}, \mathtt{0xFF}\}$）时回退至微观细算；
3. **有界 `bit 3` 克莱因同像规则改写器 $\Phi_{\mathrm{bit3}}$**：当局部演化出现零残差停滞 `(nxt ⊕ cur) == 0` 且喉道目标位 `bit 42` 仍未置位（`bit 42 == 0`）时，通过 `OrthoLisp-64` `bit 3` 极性翻转将活跃轴特征字提升为有界几何算子以动态扩展传播维数；
4. **零异或残差局部自休眠与非线性粗粒化纤维层 $\mathcal{Q}_{\oplus=0}$**：在邻面光晕保持不变时以 `(nxt ⊕ cur) == 0` 认证局部砖稳定（在异步网格中随光晕变更由调度器重新唤醒），并将有损全称粗粒化压平的部分波前模式归为**同一非线性 $\mathsf{Coarsen}_{\forall}$ 粗粒化纤维中的互异微观细态**（对 `XOR` 不封闭，并非线性零空间；除非显式保留细残差寄存器，内部相位细节在宏观占据摘要中被有意舍弃）；
5. **`OQR-0` 闭合 $k$ 线（$1 \le k \le 6$）位切片后继表与相空间探针 $\mathcal{P}_{\mathrm{OQR\text{-}0}}^{(64)}$**：对 $k$（$1 \le k \le 6$）根独立二元状态线构成的动力学闭合有限状态更新（无未观测开边界外部邻居），在固定 `basis64` 上单拍按位求出 `64` 列后继表（其中 $2^k$ 种互异状态赋值各重复 $2^{6-k}$ 次），按每种赋值解码一列代表元并配有限图遍历提取 **$2^k$ 态有向转移图**的不可达伊甸园集与吸引盆地（闭合 5 格环为 $2^5 = 32$ 态；$k = 6$ 闭合六格周期环为 $2^6 = 64$ 态自映射）。
:::

::: {.example #ex-ch38-fractal-ca-512-bit3-rule110-audit title="512 体素有界无墙 256/256 态 1 : 4 重整化、bit 3 同像穿针破壁与闭合六格 Rule 110 单拍后继表求值及 23 伊甸园态对比可逆 Feistel 对合双射的零浮点账本（手工推导 / NUM）"}
本节四重破壁实证的全部位掩码、跨砖光晕、同像跃迁轨迹与 $k = 6$（`64` 态）闭合相空间统计均经零浮点精确 64 位整数算术核实（`手工推导` / `NUM`）：

| 原胞自动机破壁核验维度 | 显式初态、防火墙掩码或 `OQR-0` 切口电路 | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **`512` 体素 `1 : 4` 分形重整化** | 有界无墙 $8$ 枚 `4×4×4` `u64` 砖（内部六面光晕移位 `3 / 12 / 48`）单调扩张；全部 $W_8 \in \{0,\dots,255\}$ 及 `0x01` `12` 拍波前 | **`256 / 256` 种宏观态**满足 `4` 微观拍（`32` 次砖更新）有损占据摘要 $\equiv$ `1` 宏观拍；`0x01` 经 `12` 微观拍（**`96` 次砖更新**）精确对易 **`3` 宏观步 `0x01 → 0x17 → 0x7F → 0xFF`** |
| **`bit 3` 克莱因同像内生破壁** | `wallPinhole21 = 0x00F000F000D000F0`（唯一针孔 `bit 21`）；外生二维规则 `0x3` vs. 同像自改写原胞 `(0x1, 0x3)` | 外生 `0x3` 在第 `3..10` 拍永久死锁于 **`0x000000000000000F`**（`bit 42 = 0`）；同像原胞第 `4` 拍因停滞且 `bit 42 == 0` 触发 `0x3 ↦ 0xB ↦ 0x7` 跃至 `0x00000000000F000F`，第 `5` 拍穿 `bit 21`（`0x0000000F002F000F`），第 `8` 拍首亮 `bit 42`，第 `9` 拍达 `0x270F7F0FFF2F7F0F`，第 `10` 拍抵 **`0x7F0FFF0FFF2FFF0F`** |
| **闭合六格 `Rule 110`（$k = 6$）相空间解析** | `basis64 = [B₀..B₅]` 单拍位切片求后继表 $(C\lor R)\land\neg(L\land C\land R)$ 配列解码与有限图遍历 | **`64 / 64` 配置**匹配标量运行；解码像集位图 `reached110 = 0xFBDFB2EADF48F8C9`（**`41` 可达态 $+$ `23` 伊甸园态**）；`21, 42 → 63 → 0`；相空间精确剖分为 **`10`（`[0]` 盆地）`+ 27 + 27`（单格循环移位共轭的两条 `9` 拍极限环盆地，每盆地 `9` 周期态 $+$ `18` 瞬态）`= 64`** |
| **闭合六格可逆 Feistel（$k = 6$）对照** | 偶奇分区 $w_{2r+1} \oplus (w_{2r}\lor w_{(2r+2)\bmod 6})$（$r \in \{0,1,2\}$）在 `basis64` 两轮求值 | 严格二步对合 $\mathcal{G}(\mathcal{G}(\mathrm{basis}_{64})) = \mathrm{basis}_{64}$，由初等有限计数证成有限 64 态空间双射（解码像集位图 **`0xFFFFFFFFFFFFFFFF`**，`64` 个互异后继，**`0` 个伊甸园态**） |
:::

::: {.problem #prob-ch38-large-ring-ca-cutset-and-homoiconic-termination title="伊甸园证书规模随步数的增长、含删除或翻转的多原胞并发规则改写的合流停机判据与三维可逆硬件热耗散边界（OPEN）"}
将 `ChairTile64 / OQR-0` 分形同像原胞自动机推广至大规模通用动力学模拟与物理硅片实现时，三项基础课题严格保持开放（`OPEN`）：

1. **伊甸园证书的规模随步数的增长**：单步的情形不再开放，切口宽度也不是瓶颈：对任意半径 `1` 的二元规则，没有前驱的环配置都有 $N - 1$ 次调用、切口至多六线的证书（[§38.49.3](#sec-ch38-49-3)，[附录 S.7](appendix-s.md#sec-appendix-s-7)）。开放的是证书规模随步数 $T$ 的增长，即辅助桥导线与决策锥的规模随视界深度 $T$ 的紧致上下界。已知的上界：对没有 $T$ 步前驱的配置，把待证电路逐层展开 $T$ 拍，同样的扫掠改记开头与当前两段各 $O(T)$ 格宽的窗口，可达集至多 $2^{O(T)}$ 个元组；每一步的蕴含式以窗口边界上的线为原子、窗口内的门为扩展定义，是 $O(T)$ 个原子上的重言式，按真值表方法有 $2^{O(T)}$ 规模的扩展弗雷格证明，经[附录 S.2](appendix-s.md#sec-appendix-s-2)的模拟化为调用，合计得到所设门数与锥总长度之和为 $N \cdot 2^{O(T)}$ 的证书，指数中的常数取决于该模拟的多项式（`手工推导`，论证梗概，未执行）。$T$ 固定时这个上界是 $N$ 的线性函数，$T = O(\log N)$ 时是 $N$ 的多项式。不经该模拟的显式证书现有五种（[附录 S.7](appendix-s.md#sec-appendix-s-7)，`手工推导` / `NUM`，冲突掩码规则，切口至多六线）：$T = 2$ 时 $N \ge 6$ 的环上 $17N + 5$ 次调用；一般的 $T$ 与 $N \ge 2T + 2$ 时 $C_T N + D_T$ 次调用，$C_T \approx \tfrac{5}{16} \cdot 16^T$，$T \le 4$ 已执行，$T = 5$ 执行了三个样本；同样的 $T$ 与 $N$ 下沿时空对角前沿队列扫掠的证书每格至多 $O\bigl(T^3 (6 + 2\sqrt{17})^T\bigr)$ 次调用（左置换或右置换的规则为 $O(T^3 4^T)$），这一上界要到 $T \approx 200$ 才小于 $C_T$，在所执行的 `Rule 110` 实例上，$T = 4$（$N = 12, 16, 20, 30, 40$）与 $T = 5$（$N = 12, 14, 20, 30$）时调用数分别至多为 $C_T N + D_T$ 的 $78\%$ 与 $22\%$，$T = 3$ 时（$N = 30$）超过其 $165\%$；八条加性规则（`60`、`90`、`102`、`150` 及其取反）至多 $N(\min(T, d^*) + 1) \le N(N + 1)$ 次调用，与 $T$ 无关，其中 $d^* \le 2^{v_2(N)}$ 是像集停止缩小的步数；规则 `154` 族（`154`、`166`、`180`、`210`）至多 $3N/2 - 1 + d(s)(9N/2 - 1)$ 次调用，与 $T$ 无关，其中 $d(s) \le 2^{v_2(N) - 1}$，单次写入规则下只有经[附录 S.1](appendix-s.md#sec-appendix-s-1)改写的 $O(NT)$ 次调用的版本。已知的障碍：［Green 1987，定理 3.1、推论 3.2］给出一条固定的一维最近邻 `84` 态元胞自动机，判定整个环配置是否有恰好 $T$ 步之前的前驱（$T$ 取环长）是 NP 完全的（`文献结果`）；证书可在其规模的多项式时间内核验，所以对这条规则（每格的 `84` 个状态用七根线编码），若没有 $T$ 步前驱的配置都有关于 $N$ 与 $T$ 为多项式规模的证书，就有 NP = coNP（`手工推导`）。对加性规则，上一句已经给出对一切 $T$ 都是多项式规模的证书。对一维半径 `1` 的 `256` 条二元规则，[附录 S.7](appendix-s.md#sec-appendix-s-7) 给出了其中 `174` 条（`61` 个等价类）对一切环长与一切步数成立的闭式判据（或局部恒等式），两个方向都有证明（`手工推导`），并在所测范围内与直接算出的像集逐配置比较（`NUM`）。对这些规则，给定配置 $s$ 与用二进制写出的 $T$，判定 $s$ 是否有 $T$ 步前驱可在关于 $N$ 与 $T$ 的二进制长度的多项式时间内完成（判据给出 $d(s)$ 的闭式或一个多项式时间的检验，只需比较 $T$ 与 $d(s)$），所以除非 P = NP，其中没有一条像 Green 的规则那样使这一判定成为 NP 完全的（`手工推导`）。其中 `98` 条另有调用数与 $T$ 无关、关于 $N$ 为多项式的证书（含规则 `154` 族的 `4` 条，其证书用到环的闭合）；其余 `76` 条的证书只有窗口传播生成、在所测环长上执行过的那些，这 `76` 条都只有上面的一般上界。这些判据的证明都是初等的组合论证；若把其中“满足无前驱条件的配置没有 $T$ 步前驱”这一方向写成 PV 里的证明，由［Cook 1975，定理 6.8］，相应的重言式族就有多项式长度的扩展归结证明，扩展归结与扩展弗雷格系统互相多项式模拟，再经[附录 S.2](appendix-s.md#sec-appendix-s-2)的模拟得到关于 $N$ 与 $T$ 为多项式规模的证书（`手工推导`，论证梗概；这一步的形式化未执行）。余下 `82` 条（`27` 个等价类，含 `Rule 110`）没有这样的闭式判据。其中规则 `33` 族的 `2` 条、规则 `152` 族的 `4` 条、规则 `58` 族的 `4` 条、规则 `57` 族的 `2` 条、规则 `164` 族的 `2` 条与规则 `104` 族的 `2` 条有对一切环长与一切步数成立的判据（依次是间隙上的有限递推、区段上的历史条件、带期限的后进先出匹配、键序列的括号配对、逐块的 $\mathbb{F}_2$ 线性方程组与死格之间各区段上的纯畴条件）和多项式时间的判定方法：规则 `33` 族用 $O(N^7)$ 次字典操作，另有一步、两步与 $d(s) = \infty$ 的闭式，并有 $D(N)$ 的闭式（$\lfloor (N + 1)/2 \rfloor$，$N \bmod 4 \in \{0, 1\}$ 时再减 $1$）；规则 `152` 族用 $O(N^4)$ 次运算，求 $d(s)$ 用 $O(N^4 \log N)$ 次，并有 $D(N)$ 的闭式（$N$ 为偶数且 $N \ge 4$ 时为 $N - 1$，$N$ 为奇数时为 $N - 2$）；规则 `58` 族用 $O(N^9)$ 步，并有 $d(s) < \infty$ 时 $d(s) \le \lfloor 3N/2 \rfloor$；规则 `57` 族用 $O(N^8)$ 步，并有 $D(N)$ 的闭式（$N \ge 4$ 时为 $3\lfloor N/2 \rfloor - 4$）；规则 `164` 族有 $T$ 步演化的显式公式，判定用 $O(N^8 + N^2 \log T)$ 次运算，并有 $D(N)$ 的闭式（$N$ 为奇数时为 $N - 1$，但 $N = 2^k + 1$ 时为 $N - 2$；$N$ 为偶数时，$N$ 是 $2$ 的幂则为 $N/2$，否则为 $N/2 - 1$）；规则 `104` 族用 $O(N^4)$ 次运算，并有 $D(N)$ 的闭式（$N \ge 5$ 时为 $(N + e(N \bmod 8))/2$，$e(0), \dots, e(7) = 4, 7, 4, 3, 6, 5, 2, 3$，因而 $d(s) < \infty$ 时 $d(s) \le (N + 7)/2$）（[附录 S.7](appendix-s.md#sec-appendix-s-7)，`手工推导` / `NUM`）。所以除非 P = NP，这一判定对这 `16` 条也不是 NP 完全的；它们的证书仍只有上面的一般上界。其余 `66` 条（`21` 个等价类，含 `Rule 110`）：本书既未查到与 Green 的结果同类的障碍，也没有给出多项式时间的判定方法；用像集与深度的恒等式把它们化归到已有判据的规则的系统搜索没有找到任何一条（[附录 S.7](appendix-s.md#sec-appendix-s-7)，`NUM`）。其中规则 `6` 族、规则 `134` 族与规则 `94` 族的 `10` 条只在 $T$ 不小于一个依赖 $N$ 的阈值时有判据：对规则 `6` 族，$d(s) = \infty$ 当且仅当 $s$ 是 $0^N$ 或循环地避开两组有限禁用词之一，可用 $O(N)$ 次运算判定，且 $D(N) \le N - 1$（奇数环上 $D(N) = 4\lfloor (N-3)/4 \rfloor + 2$），所以 $T \ge N - 1$ 时判定 $s$ 是否有 $T$ 步前驱只需这一遍扫描；规则 `134` 族各规则的周期点只比规则 `6` 族中对应的规则多出一个常值配置（规则 `134`、`148` 是 $1^N$，规则 `158`、`214` 是 $0^N$），$D(N) \le (3N-5)/2$，所以 $T \ge (3N-5)/2$ 时同样只需一遍扫描；规则 `94` 族的 `2` 条（`94`、`133`）的周期点由墙（邻域 $\mathtt{101}$ 的中间格）之间各区段取自一张显式的周期词表、无墙时由规则 `90` 的周期条件刻画，可用 $O(N)$ 次运算判定，$D(N) \le (N^2 + 22N - 40)/8$，所以 $T \ge (N^2 + 22N - 40)/8$ 时同样只需一遍扫描，这个上界不能降到线性：$N \ge 172$ 时 $D(N) \ge \tfrac{1}{7}(N - 3)\bigl(\log_2(N - 3) - 5.15\bigr)$；能否降到 $O(N \log N)$ 未证明；$T$ 更小时仍没有判据（[附录 S.7](appendix-s.md#sec-appendix-s-7)，`手工推导` / `NUM`）。对这 `82` 条规则，$T$ 随 $N$ 增长时是否总有多项式规模的证书保持开放；每格调用数的指数底对一切规则已降到 $6 + 2\sqrt{17}$（$T$ 很大时才优于 $16$），最优的底保持开放。由于 `OQR-0` 与扩展弗雷格系统互相多项式模拟，这类重言式族上证书规模的超多项式下界即是扩展弗雷格系统的同类下界（[§38.46.2](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md#sec-ch38-46-2)）。二维的障碍在单步就出现：对生命游戏，判定一个有限图样是否没有前驱图样是 coNP 完全的［Salo & Törmä 2025，arXiv 版定理 6］（`文献结果`）；证书可在其规模的多项式时间内核验，所以若每个这样的图样都有关于图样大小为多项式规模的证书，就有 NP = coNP（`手工推导`）。三维的情形见 [§38.49.3](#sec-ch38-49-3)：六邻域扩张规则的任意步数与格气模型的一步都有线性时间的判据，证书大小不随盒子增大（`MODEL` / `手工推导` / `NUM`）；对逐层叠放生命游戏所得的非加性三维二值规则，判定整个环面配置无前驱是 coNP 完全的（`手工推导`，以所引文献结果为前提）。在无障碍的 $\mathbb{Z}^3$ 上，六邻域扩张的无前驱配置各取暗格最少的证书，所需格数的最大值 $W(T)$ 随 $T$ 线性增长：有绝对常数 $C$ 使 $\lfloor T/2 \rfloor + 1 \le W(T) \le C\,T$（`手工推导`，[附录 S.9](appendix-s.md#sec-appendix-s-9)）。三维中仍开放的是：碰撞表不是双射时，格气模型多步前驱的判定复杂度与证书规模；$W(T)/T$ 是否有极限及其值（已知 $W(T) \ge 6$，$W(1) = 6$，$W(2) = 15$）；非加性三维规则的 `OQR-0` 逐次调用证书也尚未执行；
2. **含删除或翻转的多原胞并发规则改写的合流性与停机保障**：只增不减的改写不再开放：$M$ 块砖至多 $67M$ 次改变状态的更新之后停机，终态是否与调度无关由 [§38.49.2](#sec-ch38-49-2) 末尾的判据决定，“停滞即升维”合流，带 `bit 42 == 0` 的守卫可以依赖调度（`手工推导` / `NUM`）。由停滞触发、每块砖只动一个指定位的翻转与删除也不再开放（[§38.49.2](#sec-ch38-49-2)，`手工推导` / `NUM`）：翻转不设预算时状态可以永不停止变化（把改写换成“停滞即翻转规则字的 $Z$ 位”，从 $(\mathtt{0x1}, \mathtt{0x3})$ 出发的单块无墙砖铺满之后，规则字在 `0x3` 与 `0x7` 之间永远来回），但位场在任何公平调度下都合流到“停滞即升维”的终态位场，活锁只在规则字上；每块砖至多翻转 $k$ 次时，公平调度下至多 $(64 + k)M$ 次改变状态的更新之后停机，$k$ 为奇数时终态与调度无关、等于升维的终态，$k$ 为偶数时终态可以依赖调度；删除时公平调度下至多 $65M$ 次改变状态的更新之后停机，终态可以依赖调度。$k$ 为偶数时与删除时，终态与调度无关的充要条件也已给出（[§38.49.2](#sec-ch38-49-2)，`手工推导` / `NUM`）：按带指定位的砖的每个处理次序先烧尽、再按两轴规则闭合所得的位场都等于升维的终态位场；它对任意块数、任意相邻关系、带墙与否都成立，并且与 $k$ 无关。沿 $X$ 向排成一排、规则都取 `0x3` 的无墙砖在任意块数下终态与调度无关，三砖在偶数预算下可以依赖调度。开放的是这以外的情形：改写不由停滞触发；一块砖有多个可改写的位；改写作用在位场上（清除已点亮的体素）。终态是否依赖调度的判定复杂度不再开放（[§38.49.2](#sec-ch38-49-2)，`手工推导` / `NUM` / `文献结果`）：每块带指定位的砖的非墙体素至多有一个连通分支时（无墙时总是如此），一次闭包计算即可判定；分支数不限时，判定终态依赖调度是 NP 完全的。一类已知的充分条件是阿贝尔网络：其停机与否、各处理器的终态与运行时间都与处理次序无关［Bond & Levine 2016，arXiv 版定理 4.6，证明以引理 4.3 的最小作用原理为基础］（`文献结果`）；偶数预算与删除下存在终态依赖调度的初态，所以这两种改写不能写成各处理器终态决定各砖位场的阿贝尔网络。当多枚原胞根据局部残差增删或翻转互不交换的局部算子时，保证全局无振荡活锁与确定性汇流的条件仍待建立；
3. **三维 `ChairTile64` 硬件中耗散不可逆投影与可逆 Feistel／Margolus 嵌入的物理兰道尔能耗边界**：如何在三维堆叠硅片上将不可逆粗粒化纤维擦除热与可逆分区对合门混合编排以逼近热力学能耗下界，尚待电路级实测。
:::

::: {.remark #rem-ch38-fractal-ca-epistemic-boundary title="自繁殖自动机、Moore–Myhill 伊甸园定理、生命游戏与 Hashlife、CAM-6 / CAM-8 可逆分区机及 Wolfram/Cook Rule 110 文献归属与四层认识论封账"}
本节严格恪守全书四层认识论边界契约（对应原始命题总账 **[A202](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-211`］；外部自动机与可计算性文献归属第 3 款，多步伊甸园证书规模、多原胞非单调改写合流性与可逆硬件能耗保持第 4 款及 [@prob-ch38-large-ring-ca-cutset-and-homoiconic-termination] 的 `OPEN` 状态）：

1. **机器验证结构基线参照（本版锁文件解析出的提交）**：并列引作全书结构基线参照的 [@thm-ch38-fractal-ca-omega-axiom-free-anchors] 之 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表全为 `[]`）与 [@thm-ch38-fractal-ca-homoiconic-eden-pinching-anchors] 之 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）覆盖各自陈述的数学定理。[@thm-ch38-rule110-periodic-columns] 给出 Rule 110 的整字更新与标量更新的逐位等式。
2. **零浮点精确多速率重整、同像破壁与闭合六格（$k = 6$）伊甸园账本（`手工推导` / `NUM`）**：有界无墙八砖（`2×2×2` 瓦片、`512` 体素）立方晶格（内部六面光晕交换）在全部 `256 / 256` 种宏观态下的单调扩张 `1 : 4` 重整化对易律（带墙或非整砖均匀域由 $\mathrm{wall}_m \neq 0 \lor T_m \notin \{\mathtt{0x0000000000000000}, \mathtt{0xFFFFFFFFFFFFFFFF}\}$ 回退细算）及 `96` 次砖更新对比 `3` 步有损占据摘要 `0x01 → 0x17 → 0x7F → 0xFF`、`wallPinhole21` 下二维 `0x3` 的 `0xF` 死锁对比 `bit 3` 同像原胞经 `bit 21` 抵达 `0x7F0FFF0FFF2FFF0F`，以及对闭合六格周期 `Rule 110` 的后继表作有限图遍历所得 `reached110 = 0xFBDFB2EADF48F8C9`（`41` 可达态与 `23` 伊甸园态，校准草算 `14` 态初估）、`21, 42 → 63 → 0`、`10 + 27 + 27 = 64` 盆地剖分（含单格循环移位共轭的两条 `9` 拍极限环，每环 `9` 个周期态配 `18` 个瞬态前驱）与有限 64 态空间上闭合六格可逆 Feistel 的二步对合双射（`64` 个互异后继、`0` 个伊甸园态，[@ex-ch38-fractal-ca-512-bit3-rule110-audit]）均由精确 64 位整数算术直接核实；任意环长 $N \ge 3$ 上半径 `1` 二元规则伊甸园态的 $N - 1$ 次调用证书、$N \ge 6$ 环上两步无前驱配置的 $17N + 5$ 次调用证书、$T$ 步无前驱配置的 $C_T N + D_T$ 次调用证书（$T \le 4$ 已执行，$T = 5$ 执行了三个样本）与八条加性规则 $T$ 步无前驱配置至多 $N(\min(T, d^*) + 1)$ 次调用的证书，其构造与接受性属 `手工推导`，执行记录属 `NUM`（[附录 S.7](appendix-s.md#sec-appendix-s-7)）；`Rule 110` 环上有前驱配置数的闭式与增长率 $\lambda = 1.8971794\ldots$（[附录 S.8](appendix-s.md#sec-appendix-s-8)）属 `手工推导` / `NUM`；`174` 条规则的 $T$ 步无前驱闭式判据（[附录 S.7](appendix-s.md#sec-appendix-s-7)）属 `手工推导`，与逐配置穷举的比较属 `NUM`；多砖并发时只增不减改写的停机上界与合流判据属 `手工推导`，两砖算例与穷举记录属 `NUM`；停滞触发的翻转与删除的位场合流、预算奇偶二分与停机上界属 `手工推导`，两砖全集上的穷举与三砖抽样属 `NUM`（[§38.49.2](#sec-ch38-49-2)）；
3. **外部元胞自动机、伊甸园定理与计算不可约性文献归属（文献结果，未在本书形式化）**：自繁殖 29 态元胞自动机归属 J. von Neumann（*Theory of Self-Reproducing Automata*, ed. A. W. Burks, 1966）；不可达伊甸园配置概念及无限晶格 $\Sigma^{\mathbb{Z}^d}$ 上将全局满射性（无伊甸园配置）等价刻画为前单射性（pre-injectivity）的花园伊甸园定理分别归属 E. F. Moore（*Proc. Symp. Appl. Math.* 14, 17–33, 1962）与 J. Myhill（*Proc. Amer. Math. Soc.* 14, 685–686, 1963）（本节闭合六格可逆 Feistel 映射的零伊甸园对合双射则由初等有限计数给出，作为其有限环对应物而非特例）；一维元胞自动机配置的前驱对应德布鲁因图中标号序列为该配置的路径（第 20 页），一维元胞自动机的可逆性与全局映射的满射性均可在二次时间内判定（定理 2.1、2.2），归属 K. Sutner（*De Bruijn Graphs and Linear Cellular Automata*, *Complex Systems* 5(1), 1991, 19–30）；据 Sutner（1991，第 20 页），一维全局映射单射性的可判定性更早由 S. Amoroso & Y. N. Patt（*Decision Procedures for Surjectivity and Injectivity of Parallel Maps for Tessellation Structures*, *J. Comput. Syst. Sci.* 6(5), 1972, 448–464, DOI: [10.1016/S0022-0000(72)80013-8](https://doi.org/10.1016/S0022-0000(72)80013-8)）给出；对一条固定的一维最近邻 `84` 态元胞自动机，判定整个环配置是否有恰好 $T$ 步之前的前驱（$T$ 取环长）为 NP 完全，归属 F. Green（*NP-Complete Problems in Cellular Automata*, *Complex Systems* 1(3), 1987, 453–474，定理 3.1、推论 3.2）；PV 可证的等式的命题翻译有多项式长度的扩展归结证明，归属 S. A. Cook（*Feasibly Constructive Proofs and the Propositional Calculus*, *Proc. 7th Annual ACM Symposium on Theory of Computing*, 1975, 83–97, DOI: [10.1145/800116.803756](https://doi.org/10.1145/800116.803756)；定理 6.8，第 95 页，原文未给出证明）；公平混沌迭代收敛到最小不动点归属 K. R. Apt（*The Essence of Constraint Propagation*, *Theoret. Comput. Sci.* 221(1–2), 1999, 179–210, DOI: [10.1016/S0304-3975(99)00032-8](https://doi.org/10.1016/S0304-3975(99)00032-8)；定理 7、推论 8 的编号取自 arXiv:cs/9811024v1）；阿贝尔网络的停机与终态不依赖处理次序归属 B. Bond & L. Levine（*Abelian Networks I. Foundations and Examples*, *SIAM J. Discrete Math.* 30(2), 2016, 856–874, DOI: [10.1137/15M1030984](https://doi.org/10.1137/15M1030984)；引理 4.3、定理 4.6 的编号取自 arXiv:1309.3445v3）；平面单调 3-SAT 的 NP 完全性归属 M. de Berg & A. Khosravi，陈述与证明见 A. Khosravi（*Optimal Geometric Data Structures*, PhD thesis, TU Eindhoven, 2012, 定理 2.2, DOI: [10.6100/IR721255](https://doi.org/10.6100/IR721255)），相应论文为 M. de Berg & A. Khosravi（*Optimal Binary Space Partitions for Segments in the Plane*, *Int. J. Comput. Geom. Appl.* 22(3), 2012, 187–205, DOI: [10.1142/S0218195912500045](https://doi.org/10.1142/S0218195912500045)）；康威生命游戏公开文献见 M. Gardner（*Sci. Amer.* 223(4), 120–123, 1970），生命游戏中无前驱有限图样集合的 coNP 完全性归属 V. Salo & I. Törmä（*Structure and computability of preimages in the Game of Life*, *Theoret. Comput. Sci.* 1042, 2025, 115237, DOI: [10.1016/j.tcs.2025.115237](https://doi.org/10.1016/j.tcs.2025.115237)；定理号取自 arXiv:2308.10198v2），利用四叉树哈希记忆化在软件仿真层外源跳步重复时空图样的 `Hashlife` 算法归属 R. W. Gosper（*Exploiting Regularities in Large Cellular Spaces*, *Physica D* **10**(1–2), 75–80, 1984）；硬件元胞自动机机 `CAM-6` 与 Margolus 可逆分区块归属 T. Toffoli & N. Margolus（*Cellular Automata Machines: A New Environment for Modeling*, MIT Press, 1987），而 `CAM-8` 体系结构归属 N. Margolus（"CAM-8: A Computer Architecture Based on Cellular Automata", *Fields Institute Communications* **6**, AMS, 167–187, 1996）；初等元胞自动机分类、`Rule 110` 与计算不可约性归属 S. Wolfram（*Rev. Mod. Phys.* 55, 601–644, 1983; *A New Kind of Science*, 2002），一步像集为正则语言、其增长率由有限自动机给出的方法归属 S. Wolfram（*Computation Theory of Cellular Automata*, *Communications in Mathematical Physics* 96(1), 1984, 15–57, DOI: [10.1007/BF01217347](https://doi.org/10.1007/BF01217347)），`Rule 110` 在一维无限晶格（配最终周期背景配置）上的循环标签系统模拟与图灵通用性证明（对应无界时间有限局部图样／模拟停机配置出现问题的图灵不可判定性）归属 M. Cook（*Universality in Elementary Cellular Automata*, *Complex Systems* 15(1), 1–40, 2004）；
4. **可重整化分形同像原胞机综合模型与开放前沿（`MODEL` / `OPEN`）**：五元组模型 $\mathfrak{C}_{\mathrm{FracHomo}}$（[@def-ch38-fractal-homoiconic-ca-model]）属 **`MODEL`**，且既不声称绕过一维无限晶格（最终周期背景）上有限图样／模拟停机出现问题的图灵不可判定性，也不消除固定宽度 $N$ 有限周期环上完整配置可达性（可在 $\le 2^N$ 步周期检测内判定）的 $2^N$ 指数状态穷举膨胀；多步伊甸园证书规模随步数的增长、停滞触发的单指定位情形之外的含删除或翻转的并发同像改写的合流性与三维可逆硅片能耗边界严格保持红色 **`OPEN`**（[@prob-ch38-large-ring-ca-cutset-and-homoiconic-termination]）。
:::

在 `56 + 8 = 64` 宽孔径窗口下完成分形同像原胞自动机的四重破壁与闭合环相空间解析之后，还有最后两道几何与代数悬念留待第三十八章双收官节解答：其一，当观察者将右上前 `8-bit` 跨层窗口进一步收紧至其唯一内锚焦点 **`bit 42 = (2,2,2)`**，使跨尺度孔径收缩为单一针孔虫洞（`64 = 3 × 21 + 1`），看似溢出的奇数因子 `3`、`7`、`9`、`21`、`63` 与 `1365` 如何在穿孔 `(2×2)³` 载体上精确析出？其二，焦点常数 `42` 自身如何彻底消去外来素数 `5`，在纯 `(2, ·³)` 原语内部展开？**[§38.50 单孔虫洞极限 64 = 3 × 21 + 1（42）与穿孔射影极坐标对偶（MODEL）](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md)** 与 **[§38.51 纯 (2, ·³) 四项余积展开式 42 = 2³ × 2 + 2^(2²) + 2³ + 2（MODEL）](ch38-s51-formula-42-bare-coproduct-code-matter-lock-and-bit42-staircase.md)** 将依次揭晓答案，为第三十八章全部五十一节画上圆满句号。

<a id="fractal-ca-full-lab"></a>

::: {.viz src="fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox" height="620"}
完整实验室（`OMEGA//FRACTAL-CA`）：串联五大分形同像原胞自动机实验卡——`flat-512-96updates-vs-fractal-1to4-renormalization`（有界无墙 `512` 体素 `96` 次瓦片更新对比 `3` 次 `1 : 4` 宏步 `0x01 → 0x17 → 0x7F → 0xFF`）、`frozen-2d-rule-deadlock-vs-bit3-homoiconic-breakthrough`（焊定二维规则 `0x3` 死锁对比 `bit 3` 同像叉积穿 `bit 21` 抵 `bit 42`）、`oqr0-64universe-rule110-attractor-and-23-eden-states`（闭合六胞 `Rule 110` 的 `41` 可达态、`23` 伊甸园态与 `10 + 27 + 27` 吸引盆）、`reversible-feistel-bijection-zero-eden-toggle`（闭合六胞可逆 Feistel 二步对合零伊甸园对照）及 `four-automata-paradigm-comparison-matrix`（四类自动机范式比较矩阵）；支持三维旋转、初始宇宙探针与依据抽屉核查。
:::
