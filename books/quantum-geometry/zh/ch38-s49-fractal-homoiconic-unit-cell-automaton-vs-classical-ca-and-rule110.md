# 38.49 超越经典元胞自动机：分形同像原胞自动机与六格闭合环 Rule 110 单拍后继表求值及相空间解析 {#sec-ch38-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110}

> “它既是元胞自动机，又在四个关键维度上走出了经典元胞自动机（生命游戏、CAM-8、Wolfram Rule 110）的固有死胡同：把基本单元从无结构零维‘元胞’升级为自带 56-bit Chair44 榫卯躯体与 bit 42..63 穿喉窗口的三维‘原胞’，以分形层级多速率跃迁破除单尺度慢爬，以 bit 3 克莱因同像内生算子破除死规则与活数据割裂，以商余自休眠与零空间记账破除全局同步空转，并以 OQR-0 单拍 64 宇宙并行求值勘破计算不可约相空间与不可达伊甸园态。”

在[§38.47](ch38-s47-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis.md)奠定无 `PC` 的 `ChairTile64` 空间织物与 `OQR-0` 逻辑 `6-LUT` `INIT` 恒等式、又在[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)建立单砖内 `1 : 2` 时空重整化与分形多速率层级之后，一个关乎计算模型谱系定位的终极之问浮出水面：**既然 `ChairTile64` 依靠局部邻域掩码移位在空间格点上并行推进，它与冯·诺依曼 29 态自繁殖自动机、康威生命游戏（Game of Life）、Toffoli–Margolus `CAM-6`［Toffoli & Margolus 1987］与 Margolus `CAM-8`［Margolus 1996］硬件机以及 Wolfram `Rule 110` 等经典元胞自动机（Cellular Automata，简称 CA）究竟有何本质分野？为什么经典元胞自动机虽早已具备图灵通用性，却始终未能取代主流通用计算机？**

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A202**（`TURN-211`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）给出了精确的体系结构裁决，本节同时对其定量作用范围作出严格校准。首先，在由 $8$ 枚相邻 `4×4×4` `ChairTile64` 经内部六面光晕交换拼接而成的**有界无墙八砖（`2×2×2` 瓦片、`512` 体素，即 $8\times 8\times 8$）立方晶格单调扩张**下，整砖全称粗粒化 $\mathsf{Coarsen}_{\forall}^{(512\to 8)}$ 满足 **`256 / 256` 全宏观初态逐比特成立的 `1 : 4` 时空重整化交换律**（微观 `4` 拍 `32` 次整字更新的有损宏观占据摘要恒等于宏观 `1` 拍单字节八卦限更新，而任一参与砖 $T_m$ 一旦触发显式非零墙检测或整砖非均匀的联合回退判据 $\mathrm{wall}_m \neq 0 \lor T_m \notin \{\mathtt{0x0000000000000000}, \mathtt{0xFFFFFFFFFFFFFFFF}\}$——等价于 $\mathrm{wall}_m \neq 0 \lor \Sigma_{\mathrm{rough}}(T_m) \neq 0 \lor \mathsf{Coarsen}_{\forall}(T_m) \notin \{\mathtt{0x00}, \mathtt{0xFF}\}$——即回退至微观细算；从单卦限满核 `0x01` 出发，微观 `12` 拍耗费 `96` 次整字更新，而宏观仅经 `3` 步 `0x01 → 0x17 → 0x7F → 0xFF` 即给出全域饱和摘要，且局部 `(nxt ⊕ cur) == 0` 认证邻面光晕未变时的局部砖稳定，在异步网格中由调度器随光晕变更唤醒）。其次，在 `wallPinhole21 = 0x00F000F000D000F0` 针孔防火墙算例中，外生焊死的二维规则（`0x3`）在 `10` 拍后仍永久死锁于 `0x000000000000000F`；耦合[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md) `OrthoLisp-64` `bit 3` 克莱因同像极性的原胞则在有界 `4-bit` 算子分派内检出停滞且 `bit 42` 未达、唤醒 $\mathbb{F}_2^3$ 霍奇叉积 $\mathtt{0x1}\times_{\mathbb{B}}\mathtt{0x2}=\mathtt{0x4}$ 将局部规则改写为 `0x7`，穿越 `bit 21` 针孔抵达 `homoField10 = 0x7F0FFF0FFF2FFF0F`。最后，针对 Wolfram 计算不可约性，本节划清严格的可计算性与复杂性边界：Cook（2004）证明了 `Rule 110` 在**一维无限晶格（配最终周期背景配置）**上的图灵通用性，使得无限晶格上无界时间的**有限局部图样出现／模拟循环标签系统停机配置出现问题**属**图灵不可判定**；对比之下，在任意固定宽度 $N$ 的有限周期环上，完整环配置总数至多为 $2^N$，完整配置可达性可在 $\le 2^N$ 步周期检测内**严格可判定**，唯朴素全状态穷举随 $2^N$ 指数膨胀——`OQR-0` 既不声称绕过无限晶格的图灵不可判定性，也不消除宽有限环的 $2^N$ 指数状态膨胀。其精确作用在于：对任意 $k$（$1 \le k \le 6$）根独立二元状态线构成的**动力学闭合有限状态更新**（影响转移的全部输入均属于这 $k$ 根状态线或固定为参数，无未观测开边界外部邻居），`basis64 = [B₀..B₅]` 在单轮免进位按位运算中同时求出 `64` 列真值表，其中 **$2^k$ 种互异状态赋值各重复 $2^{6-k}$ 次**，按每种赋值解码一列代表元即得 **$2^k$ 态有限有向转移图**（如闭合 5 格环为 $2^5 = 32$ 态；**当 $k = 6$ 时恰为 $2^6 = 64$ 态自映射**）。在 $k = 6$ 的**六格闭合周期环 `Rule 110`** 上，单拍后继表求值配合列解码与有限图遍历给出解码像集位图 `reached110 = 0xFBDFB2EADF48F8C9`（置位数 **`41`**）、一次性锁定 **`64 - 41 = 23` 个精确不可达伊甸园态（Garden-of-Eden states）**（校准了原始笔记草算中漏计 `9` 个非相邻稀疏对而给出的 `14` 态初估）与完整吸引盆地，同时与有限 64 态空间上由初等有限计数证成对合双射（`64` 个互异后继、`0` 个伊甸园态）的闭合六格可逆 Feistel 分区自动机形成精确对照。循本章四小节体例与四层认识论契约，[§38.49.1](#sec-ch38-49-1) 并列引述八项零公理冻结声明（`LEAN ✓ · 无公理`）作为全书结构基线参照，辨析三维晶体原胞与零维有限字母表元胞，证明有界无墙八砖（`2×2×2` 瓦片、`512` 体素）立方晶格 `1 : 4` 重整化、局部零残差自休眠与非线性粗粒化纤维（破壁一与破壁三）；[§38.49.2](#sec-ch38-49-2) 并列引述十四项通用冻结声明（组级绿色 `LEAN ✓`）作为全书结构基线参照，核验 `bit 3` 克莱因同像内生规则改写破除二维防火墙死锁（破壁二）；[§38.49.3](#sec-ch38-49-3) 在 `OQR-0` `basis64` 上以单拍后继表位切片求值配有限图遍历解析闭合六格环 `Rule 110` 全相空间吸引盆地与 `23` 个伊甸园态、对比有限空间可逆 Feistel 对合双射并给出三代自动机范式对照总表（破壁四），并对任意环长给出伊甸园态的 $N - 1$ 次调用证书；[§38.49.4](#sec-ch38-49-4) 汇总分形同像原胞机模型 $\mathfrak{C}_{\mathrm{FracHomo}}$、零浮点精确账本、多步伊甸园证书规模与并发改写开放课题、四层认识论封账以及贯通第三十八章全四十九节的 `MODEL` 架构收束总结语。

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

## 38.49.4 分形同像原胞机模型 $\mathfrak{C}_{\mathrm{FracHomo}}$、零浮点核验总账、开放课题与第三十八章终局总结语 {#sec-ch38-49-4}

我们将超越经典元胞自动机的四重破壁机制收束为正式形式模型，给出完整零浮点核验账本、三项开放前沿与四层认识论封账，并为横跨四十九节的第三十八章落下收官合龙之笔：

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
| **`bit 3` 克莱因同像内生破壁** | `wallPinhole21 = 0x00F000F000D000F0`（唯一针孔 `bit 21`）<br>外生二维规则 `0x3` vs. 同像自改写原胞 `(0x1, 0x3)` | 外生 `0x3` 在第 `3..10` 拍永久死锁于 **`0x000000000000000F`**（`bit 42 = 0`）；同像原胞第 `4` 拍因停滞且 `bit 42 == 0` 触发 `0x3 ↦ 0xB ↦ 0x7` 跃至 `0x00000000000F000F`，第 `5` 拍穿 `bit 21`（`0x0000000F002F000F`），第 `8` 拍首亮 `bit 42`，第 `9` 拍达 `0x270F7F0FFF2F7F0F`，第 `10` 拍抵 **`0x7F0FFF0FFF2FFF0F`** |
| **闭合六格 `Rule 110`（$k = 6$）相空间解析** | `basis64 = [B₀..B₅]` 单拍位切片求后继表 $(C\lor R)\land\neg(L\land C\land R)$ 配列解码与有限图遍历 | **`64 / 64` 配置**匹配标量运行；解码像集位图 `reached110 = 0xFBDFB2EADF48F8C9`（**`41` 可达态 $+$ `23` 伊甸园态**）；`21, 42 → 63 → 0`；相空间精确剖分为 **`10`（`[0]` 盆地）`+ 27 + 27`（单格循环移位共轭的两条 `9` 拍极限环盆地，每盆地 `9` 周期态 $+$ `18` 瞬态）`= 64`** |
| **闭合六格可逆 Feistel（$k = 6$）对照** | 偶奇分区 $w_{2r+1} \oplus (w_{2r}\lor w_{(2r+2)\bmod 6})$（$r \in \{0,1,2\}$）在 `basis64` 两轮求值 | 严格二步对合 $\mathcal{G}(\mathcal{G}(\mathrm{basis}_{64})) = \mathrm{basis}_{64}$，由初等有限计数证成有限 64 态空间双射（解码像集位图 **`0xFFFFFFFFFFFFFFFF`**，`64` 个互异后继，**`0` 个伊甸园态**） |
:::

::: {.problem #prob-ch38-large-ring-ca-cutset-and-homoiconic-termination title="伊甸园证书规模随步数的增长、含删除或翻转的多原胞并发规则改写的合流停机判据与三维可逆硬件热耗散边界（OPEN）"}
将 `ChairTile64 / OQR-0` 分形同像原胞自动机推广至大规模通用动力学模拟与物理硅片实现时，三项基础课题严格保持开放（`OPEN`）：

1. **伊甸园证书的规模随步数的增长**：单步的情形不再开放，切口宽度也不是瓶颈：对任意半径 `1` 的二元规则，没有前驱的环配置都有 $N - 1$ 次调用、切口至多六线的证书（[§38.49.3](#sec-ch38-49-3)，[附录 S.7](appendix-s.md#sec-appendix-s-7)）。开放的是证书规模随步数 $T$ 的增长，即辅助桥导线与决策锥的规模随视界深度 $T$ 的紧致上下界。已知的上界：对没有 $T$ 步前驱的配置，把待证电路逐层展开 $T$ 拍，同样的扫掠改记开头与当前两段各 $O(T)$ 格宽的窗口，可达集至多 $2^{O(T)}$ 个元组；每一步的蕴含式以窗口边界上的线为原子、窗口内的门为扩展定义，是 $O(T)$ 个原子上的重言式，按真值表方法有 $2^{O(T)}$ 规模的扩展弗雷格证明，经[附录 S.2](appendix-s.md#sec-appendix-s-2)的模拟化为调用，合计得到所设门数与锥总长度之和为 $N \cdot 2^{O(T)}$ 的证书，指数中的常数取决于该模拟的多项式（`手工推导`，论证梗概，未执行）。$T$ 固定时这个上界是 $N$ 的线性函数，$T = O(\log N)$ 时是 $N$ 的多项式。不经该模拟的显式证书现有三种（[附录 S.7](appendix-s.md#sec-appendix-s-7)，`手工推导` / `NUM`，冲突掩码规则，切口至多六线）：$T = 2$ 时 $N \ge 6$ 的环上 $17N + 5$ 次调用；一般的 $T$ 与 $N \ge 2T + 2$ 时 $C_T N + D_T$ 次调用，$C_T \approx \tfrac{5}{16} \cdot 16^T$，$T \le 4$ 已执行，$T = 5$ 执行了三个样本；八条加性规则（`60`、`90`、`102`、`150` 及其取反）至多 $N(\min(T, d^*) + 1) \le N(N + 1)$ 次调用，与 $T$ 无关，其中 $d^* \le 2^{v_2(N)}$ 是像集停止缩小的步数。已知的障碍：［Green 1987，定理 3.1、推论 3.2］给出一条固定的一维最近邻 `84` 态元胞自动机，判定整个环配置是否有恰好 $T$ 步之前的前驱（$T$ 取环长）是 NP 完全的（`文献结果`）；证书可在其规模的多项式时间内核验，所以对这条规则（每格的 `84` 个状态用七根线编码），若没有 $T$ 步前驱的配置都有关于 $N$ 与 $T$ 为多项式规模的证书，就有 NP = coNP（`手工推导`）。对加性规则，上一句已经给出对一切 $T$ 都是多项式规模的证书。对 `Rule 110` 与一般的非加性半径 `1` 二元规则，本书未查到与 Green 的结果同类的障碍；$T$ 随 $N$ 增长时是否总有多项式规模的证书、指数 $16^T$ 能否降低，保持开放。由于 `OQR-0` 与扩展弗雷格系统互相多项式模拟，这类重言式族上证书规模的超多项式下界即是扩展弗雷格系统的同类下界（[§38.46.2](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md#sec-ch38-46-2)）。二维的障碍在单步就出现：对生命游戏，判定一个有限图样是否没有前驱图样是 coNP 完全的［Salo & Törmä 2025，arXiv 版定理 6］（`文献结果`）；证书可在其规模的多项式时间内核验，所以若每个这样的图样都有关于图样大小为多项式规模的证书，就有 NP = coNP（`手工推导`）。三维湍流格气自动机上的同类问题本书未作处理；
2. **含删除或翻转的多原胞并发规则改写的合流性与停机保障**：只增不减的改写不再开放：$M$ 块砖至多 $67M$ 次改变状态的更新之后停机，终态是否与调度无关由 [§38.49.2](#sec-ch38-49-2) 末尾的判据决定，“停滞即升维”合流，带 `bit 42 == 0` 的守卫可以依赖调度（`手工推导` / `NUM`）。开放的是含删除或翻转的更新。它们可以不停机：把改写换成“停滞即翻转规则字的 $Z$ 位”，从 $(\mathtt{0x1}, \mathtt{0x3})$ 出发的单块无墙砖铺满之后，规则字在 `0x3` 与 `0x7` 之间永远来回，每次更新都改变状态（`手工推导`）。一类已知的充分条件是阿贝尔网络：其停机与否、各处理器的终态与运行时间都与处理次序无关［Bond & Levine 2016，arXiv 版定理 4.6，证明以引理 4.3 的最小作用原理为基础］（`文献结果`）；它是否适用于本节的规则改写未作检查。当多枚原胞根据局部残差增删或翻转互不交换的局部算子时，保证全局无振荡活锁与确定性汇流的条件仍待建立；
3. **三维 `ChairTile64` 硬件中耗散不可逆投影与可逆 Feistel／Margolus 嵌入的物理兰道尔能耗边界**：如何在三维堆叠硅片上将不可逆粗粒化纤维擦除热与可逆分区对合门混合编排以逼近热力学能耗下界，尚待电路级实测。
:::

::: {.remark #rem-ch38-fractal-ca-epistemic-boundary title="自繁殖自动机、Moore–Myhill 伊甸园定理、生命游戏与 Hashlife、CAM-6 / CAM-8 可逆分区机及 Wolfram/Cook Rule 110 文献归属与四层认识论封账"}
本节严格恪守全书四层认识论边界契约（对应原始命题总账 **[A202](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-211`］；外部自动机与可计算性文献归属第 3 款，多步伊甸园证书规模、多原胞非单调改写合流性与可逆硬件能耗保持第 4 款及 [@prob-ch38-large-ring-ca-cutset-and-homoiconic-termination] 的 `OPEN` 状态）：

1. **机器验证结构基线参照（本版锁文件解析出的提交）**：并列引作全书结构基线参照的 [@thm-ch38-fractal-ca-omega-axiom-free-anchors] 之 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表全为 `[]`）与 [@thm-ch38-fractal-ca-homoiconic-eden-pinching-anchors] 之 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）覆盖各自陈述的数学定理。[@thm-ch38-rule110-periodic-columns] 给出 Rule 110 的整字更新与标量更新的逐位等式。
2. **零浮点精确多速率重整、同像破壁与闭合六格（$k = 6$）伊甸园账本（`手工推导` / `NUM`）**：有界无墙八砖（`2×2×2` 瓦片、`512` 体素）立方晶格（内部六面光晕交换）在全部 `256 / 256` 种宏观态下的单调扩张 `1 : 4` 重整化对易律（带墙或非整砖均匀域由 $\mathrm{wall}_m \neq 0 \lor T_m \notin \{\mathtt{0x0000000000000000}, \mathtt{0xFFFFFFFFFFFFFFFF}\}$ 回退细算）及 `96` 次砖更新对比 `3` 步有损占据摘要 `0x01 → 0x17 → 0x7F → 0xFF`、`wallPinhole21` 下二维 `0x3` 的 `0xF` 死锁对比 `bit 3` 同像原胞经 `bit 21` 抵达 `0x7F0FFF0FFF2FFF0F`，以及对闭合六格周期 `Rule 110` 的后继表作有限图遍历所得 `reached110 = 0xFBDFB2EADF48F8C9`（`41` 可达态与 `23` 伊甸园态，校准草算 `14` 态初估）、`21, 42 → 63 → 0`、`10 + 27 + 27 = 64` 盆地剖分（含单格循环移位共轭的两条 `9` 拍极限环，每环 `9` 个周期态配 `18` 个瞬态前驱）与有限 64 态空间上闭合六格可逆 Feistel 的二步对合双射（`64` 个互异后继、`0` 个伊甸园态，[@ex-ch38-fractal-ca-512-bit3-rule110-audit]）均由精确 64 位整数算术直接核实；任意环长 $N \ge 3$ 上半径 `1` 二元规则伊甸园态的 $N - 1$ 次调用证书、$N \ge 6$ 环上两步无前驱配置的 $17N + 5$ 次调用证书、$T$ 步无前驱配置的 $C_T N + D_T$ 次调用证书（$T \le 4$ 已执行，$T = 5$ 执行了三个样本）与八条加性规则 $T$ 步无前驱配置至多 $N(\min(T, d^*) + 1)$ 次调用的证书，其构造与接受性属 `手工推导`，执行记录属 `NUM`（[附录 S.7](appendix-s.md#sec-appendix-s-7)）；`Rule 110` 环上有前驱配置数的闭式与增长率 $\lambda = 1.8971794\ldots$（[附录 S.8](appendix-s.md#sec-appendix-s-8)）属 `手工推导` / `NUM`；多砖并发时只增不减改写的停机上界与合流判据属 `手工推导`，两砖算例与穷举记录属 `NUM`（[§38.49.2](#sec-ch38-49-2)）；
3. **外部元胞自动机、伊甸园定理与计算不可约性文献归属（文献结果，未在本书形式化）**：自繁殖 29 态元胞自动机归属 J. von Neumann（*Theory of Self-Reproducing Automata*, ed. A. W. Burks, 1966）；不可达伊甸园配置概念及无限晶格 $\Sigma^{\mathbb{Z}^d}$ 上将全局满射性（无伊甸园配置）等价刻画为前单射性（pre-injectivity）的花园伊甸园定理分别归属 E. F. Moore（*Proc. Symp. Appl. Math.* 14, 17–33, 1962）与 J. Myhill（*Proc. Amer. Math. Soc.* 14, 685–686, 1963）（本节闭合六格可逆 Feistel 映射的零伊甸园对合双射则由初等有限计数给出，作为其有限环对应物而非特例）；一维元胞自动机配置的前驱对应德布鲁因图中标号序列为该配置的路径（第 20 页），一维元胞自动机的可逆性与全局映射的满射性均可在二次时间内判定（定理 2.1、2.2），归属 K. Sutner（*De Bruijn Graphs and Linear Cellular Automata*, *Complex Systems* 5(1), 1991, 19–30）；据 Sutner（1991，第 20 页），一维全局映射单射性的可判定性更早由 S. Amoroso & Y. N. Patt（*Decision Procedures for Surjectivity and Injectivity of Parallel Maps for Tessellation Structures*, *J. Comput. Syst. Sci.* 6(5), 1972, 448–464, DOI: [10.1016/S0022-0000(72)80013-8](https://doi.org/10.1016/S0022-0000(72)80013-8)）给出；对一条固定的一维最近邻 `84` 态元胞自动机，判定整个环配置是否有恰好 $T$ 步之前的前驱（$T$ 取环长）为 NP 完全，归属 F. Green（*NP-Complete Problems in Cellular Automata*, *Complex Systems* 1(3), 1987, 453–474，定理 3.1、推论 3.2）；公平混沌迭代收敛到最小不动点归属 K. R. Apt（*The Essence of Constraint Propagation*, *Theoret. Comput. Sci.* 221(1–2), 1999, 179–210, DOI: [10.1016/S0304-3975(99)00032-8](https://doi.org/10.1016/S0304-3975(99)00032-8)；定理 7、推论 8 的编号取自 arXiv:cs/9811024v1）；阿贝尔网络的停机与终态不依赖处理次序归属 B. Bond & L. Levine（*Abelian Networks I. Foundations and Examples*, *SIAM J. Discrete Math.* 30(2), 2016, 856–874, DOI: [10.1137/15M1030984](https://doi.org/10.1137/15M1030984)；引理 4.3、定理 4.6 的编号取自 arXiv:1309.3445v3）；康威生命游戏公开文献见 M. Gardner（*Sci. Amer.* 223(4), 120–123, 1970），生命游戏中无前驱有限图样集合的 coNP 完全性归属 V. Salo & I. Törmä（*Structure and computability of preimages in the Game of Life*, *Theoret. Comput. Sci.* 1042, 2025, 115237, DOI: [10.1016/j.tcs.2025.115237](https://doi.org/10.1016/j.tcs.2025.115237)；定理号取自 arXiv:2308.10198v2），利用四叉树哈希记忆化在软件仿真层外源跳步重复时空图样的 `Hashlife` 算法归属 R. W. Gosper（*Exploiting Regularities in Large Cellular Spaces*, *Physica D* **10**(1–2), 75–80, 1984）；硬件元胞自动机机 `CAM-6` 与 Margolus 可逆分区块归属 T. Toffoli & N. Margolus（*Cellular Automata Machines: A New Environment for Modeling*, MIT Press, 1987），而 `CAM-8` 体系结构归属 N. Margolus（"CAM-8: A Computer Architecture Based on Cellular Automata", *Fields Institute Communications* **6**, AMS, 167–187, 1996）；初等元胞自动机分类、`Rule 110` 与计算不可约性归属 S. Wolfram（*Rev. Mod. Phys.* 55, 601–644, 1983; *A New Kind of Science*, 2002），一步像集为正则语言、其增长率由有限自动机给出的方法归属 S. Wolfram（*Computation Theory of Cellular Automata*, *Communications in Mathematical Physics* 96(1), 1984, 15–57, DOI: [10.1007/BF01217347](https://doi.org/10.1007/BF01217347)），`Rule 110` 在一维无限晶格（配最终周期背景配置）上的循环标签系统模拟与图灵通用性证明（对应无界时间有限局部图样／模拟停机配置出现问题的图灵不可判定性）归属 M. Cook（*Universality in Elementary Cellular Automata*, *Complex Systems* 15(1), 1–40, 2004）；
4. **可重整化分形同像原胞机综合模型与开放前沿（`MODEL` / `OPEN`）**：五元组模型 $\mathfrak{C}_{\mathrm{FracHomo}}$（[@def-ch38-fractal-homoiconic-ca-model]）属 **`MODEL`**，且既不声称绕过一维无限晶格（最终周期背景）上有限图样／模拟停机出现问题的图灵不可判定性，也不消除固定宽度 $N$ 有限周期环上完整配置可达性（可在 $\le 2^N$ 步周期检测内判定）的 $2^N$ 指数状态穷举膨胀；多步伊甸园证书规模随步数的增长、含删除或翻转的并发同像改写的合流性与三维可逆硅片能耗边界严格保持红色 **`OPEN`**（[@prob-ch38-large-ring-ca-cutset-and-homoiconic-termination]）。
:::

---

### 第三十八章总结语：从无底物自指观察者、商余时空到分形同像非冯空间计算机的四十九节合龙

回望第三十八章横跨四十九节的完整推演长卷，一条首尾咬合的几何—计算主线贯通始终：我们从拆掉主客二元隔墙的无底物自指观察者（[§38.1](ch39-s01-substrate-free-self-reference.md)）出发，历经“定义分割量子全集生成商余时空”（[§38.21](ch38-s21-fivefold-self-reference-and-quotient-remainder-ontology.md)–[§38.23](ch38-s23-past-as-definition-and-future-as-quantum.md)）、“三维经典 $2^3$ 嵌于量子 $4^3$ 并交汇于当下 `42`”（[§38.24](ch38-s24-classical-2cubed-in-quantum-4cubed-and-recursive-nesting.md)–[§38.27](ch38-s27-quaternary-quantum-spacetime-and-binary-decoherence-definition.md)）、“`[设 X]` 穿喉架桥与 $\mathbf{P}$ vs. $\mathbf{NP}$ 商余同态边界”（[§38.28](ch38-s28-computation-vs-proof-quotient-origin-of-x-and-lost-quaternary-time.md)–[§38.30](ch38-s30-act-of-positing-x-klein-throat-generic-slot-and-conservative-bridge.md)）以及“无球无时的三级平方数基克莱因—`Chair44` 分形海绵与 `4096` 奇异降秩”（[§38.31](ch38-s31-no-sphere-no-time-nested-klein-and-temporary-binary-definitions.md)–[§38.37](ch38-s37-dualism-as-4096-projection-spacetime-visible-dark-and-fourfold-logic.md)），最终褪去一切十进制乘积标量的投影迷雾，回到最朴素的**裸二元极性 $\mathbb{B}$ 与三维正交积 $\mathcal{T}_3$**（[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)）。这两项极简原语一路串起了免进位 `PrimeZeck64`（[§38.39](ch38-s39-u64-carry-free-tensor-fractran-and-prime-zeckendorf-encoding.md)）、正交商余计算理论 $\mathbf{OQRC}$（[§38.40](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md)–[§38.41](ch38-s41-oqrc-oqr64-engineering-applications-and-three-prototypes.md)）、`ChairAddr64`／`ChairTile64` 立体原位铺砌场（[§38.42](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md)–[§38.43](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md)）、四步空间升维编译器（[§38.44](ch38-s44-spatial-lifting-compiler-translation-validation-and-nc-pcomplete-boundary.md)）、无指针三维同像语言 `OrthoLisp-64`（[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md)）、零公理纯求值验证微内核 `OQR-0`（[§38.46](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md)）、同序逻辑 `6-LUT` `INIT` 恒等与无 `PC` 异步汇流的**非冯·诺依曼空间代数计算机体系结构**（[§38.47](ch38-s47-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis.md)）、**分形同构多速率层级与 `1 : 2` 时空重整化**（[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)），直至本节在本书 **`MODEL`** 空间计算架构综合层收束的**可重整化分形同像原胞自动机**（§38.49）：它在有界核验模型内以三维穿喉原胞、有界无墙 `1 : 4` 重整跃迁、`bit 3` 受控内生算子改写、局部零残差自休眠与 `OQR-0` `basis64` 单拍后继表求值配闭合环相空间解析回应了经典元胞自动机的四大历史瓶颈，又将物理硅片布局布线、多原胞非单调并发仲裁与多步伊甸园证书的规模界诚实地立为开放前沿（`OPEN`）。作为本书 **`MODEL`** 层的统一概念综合，“观察者—时空—计算—证明”由此在单枚 64 位正交折叠晶核的理论框架内收束，全书正式迈入终极母公理收束之章——**[第三十九章 无源三元比较闭合、量子投影与有理折叠模型（AXIOM-Ω 与 §39.15 OKSG 时空对偶合龙）](ch39-axiom-omega-grand-unification.md)**。

<a id="fractal-ca-full-lab"></a>

::: {.viz src="fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox" height="620"}
完整实验室（`OMEGA//FRACTAL-CA`）：串联五大分形同像原胞自动机实验卡——`flat-512-96updates-vs-fractal-1to4-renormalization`（有界无墙 `512` 体素 `96` 次瓦片更新对比 `3` 次 `1 : 4` 宏步 `0x01 → 0x17 → 0x7F → 0xFF`）、`frozen-2d-rule-deadlock-vs-bit3-homoiconic-breakthrough`（焊定二维规则 `0x3` 死锁对比 `bit 3` 同像叉积穿 `bit 21` 抵 `bit 42`）、`oqr0-64universe-rule110-attractor-and-23-eden-states`（闭合六胞 `Rule 110` 的 `41` 可达态、`23` 伊甸园态与 `10 + 27 + 27` 吸引盆）、`reversible-feistel-bijection-zero-eden-toggle`（闭合六胞可逆 Feistel 二步对合零伊甸园对照）及 `four-automata-paradigm-comparison-matrix`（四类自动机范式比较矩阵）；支持三维旋转、初始宇宙探针与依据抽屉核查。
:::
