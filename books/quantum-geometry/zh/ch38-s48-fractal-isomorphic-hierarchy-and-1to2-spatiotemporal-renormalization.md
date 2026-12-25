# 38.48 分形即同构多速率计算层级：消除“层间翻译税”的尺度无关算子、bit 42 无指针跨层升降梯、1 : 2 时空重整化交换律与四层 4096 空间按需聚焦 {#sec-ch38-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization}

> “分形在这里承担的正是‘层级（Hierarchy）’的角色；但它与传统计算机里的‘分层’有一个根本区别：传统计算机是‘异构分层’（每一层换一套规则与翻译协议），而这里的分形是‘同构层级’（从微观到宏观的所有层级，共用同一块几何结构与同一套 64 位算子）——每一层都是同一块 ChairTile64 积木，向上看是母层 bits 42..63 窗口里的 8 个传统二进制位，向下推门进去则是一整座 64 位的并行空间场，空间尺度每深潜一层，局部因果时钟就自然加快一倍。”

在[§38.42](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md)将图灵纸带折叠为 `ChairTile64` 立体原胞与 `ChairAddr64` 望远镜地址字、[§38.43](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md)建立免进位全场并行更新与双尺度 `bit 42` 母子穿喉调用、以及[§38.47](ch38-s47-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis.md)完成非冯·诺依曼空间代数架构对照之后，一个贯穿软件工程与计算机体系结构的深层结构问题浮出水面：**既然大型系统必须依靠“分层（Hierarchy）”来抑制状态爆炸，为什么传统计算机的分层栈总是伴随着指针解引用、页表遍历、系统调用上下文切换与序列化／反序列化的“层间翻译税”，而分形几何却能在无需更换底层算子的前提下组织多尺度计算？**

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A201**（TURN-210）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）点破了“异构分层”与“分形同构层级”的结构分野，并在有界工作负载模型内给出了精确的时空重整化定律。本节严格标定这一命题的适用边界：每一层 $L_k$ 复用同一块 `56 + 8 = 64` 位 `ChairTile64` 布局与同一个免进位六邻域传播算子 $\mathcal{F} = \operatorname{stepChair64}$，并在无墙自由场 $\mathrm{wall} = 0$、母层洁净窗口初态 $w_{\mathrm{parent}} = \mathsf{PDEP}_{42}(W_8)$（满足 $(w_{\mathrm{parent}} \mathbin{\&} \neg\mathrm{window42\_8}) = 0$）配子层膨胀初态 $w_{\mathrm{child}} = \mathsf{Inflate}(W_8)$ 下满足**母层单步窗口演化与子层两步全称粗粒化的 `1 : 2` 时空重整化交换恒等式**（在全部 $2^8 = 256$ 种八位窗口初态（`256 / 256`）上逐比特成立，而存在粗粒化则在 `72 / 256` 种波前边界态上提前触及棱邻（面对角）卦限的近源体素）。由于每次 `Inflate` 均将父层 `2×2×2` 窗口按线性尺度 `2×` 细化为子层 `4×4×4` 原胞，跨越三级下潜（$L_3 \to L_2 \to L_1 \to L_0$）后，`4×4×4` 的 $L_3$ 根域在完整 $L_0$ 微体素分辨率下覆盖 **`32³ = 32,768` 颗 $L_0$ 微体素 = `512` 枚稠密 `u64` 字**（而望远镜剥壳恒等式 $3584 + 448 + 56 + 8 = 4096 = 16^3$、合 `64` 枚 `u64` 字，严格对应将最末 `8` 格 $L_1$ 焦点窗展开为 `64` 格 $L_0$ 原胞之前的**三壳 `Chair44` 地址剖分**）；单焦点遍历仅驻留 `{L_3, L_2, L_1, L_0}` 共 **`4` 枚活跃 `u64` 焦点字**（相对 $L_1$ 分辨率下 `64` 字 $16^3$ 预展开网格为 **`16 : 1`**，而相对同分辨率稠密分辨 $L_0$ 微障碍所需的 `512` 字 $32^3$ 均匀 $L_0$ 细网格则达 **`128 : 1`** 活跃字缩减），实际硬件延迟、多焦点工作集膨胀与缓存驻留开销仍取决于具体实现。循本章四小节体例与四层认识论契约，[§38.48.1](#sec-ch38-48-1) 并列引述八项零公理冻结声明（`LEAN ✓ · 无公理`）作为全书结构基线参照，对比传统异构分层栈与 `ChairTile64` 分形同构层级并固定尺度无关算子；[§38.48.2](#sec-ch38-48-2) 并列引述十四项通用冻结声明（组级绿色 `LEAN ✓`）作为全书结构基线参照，建立 `bits 42..63` 无指针升降梯、三比特八进制望远镜移位（在 $A < 2^{61}$ 即前缀占用不超过 `61` 比特、足以容纳 `20` 层完整三比特八进制层级时无损往返）、洁净窗口下 `256 / 256` 态 `1 : 2` 时空重整化交换律的几何证明以及这一定律的适用范围（每轴两块的窗口上对任意块边长与步数成立，每轴三块起失效，改用国王步则在任意尺度上精确成立）；[§38.48.3](#sec-ch38-48-3) 定义检出 `1..7`/8 亚卦限部分占据的分形粗糙度综合征 $\Sigma_{\mathrm{rough}}$（与显式非零墙检测联立为联合细化判据 $\mathrm{wall} \neq 0 \lor \Sigma_{\mathrm{rough}}(w) \neq 0$），逐字核验 $L_3 \to L_0$ 四层按需细化（`4` 字对比预展开 `64` 字与全 $L_0$ 分辨率 `512` 字）与四种向上回写口径，并将软件封装、`Posit[X]` 切口折叠与 `OKSG` 降秩投影统一为“抽象的几何化”；[§38.48.4](#sec-ch38-48-4) 汇总分形同构层级模型 $\mathfrak{H}_{\mathrm{Frac64}}$、零浮点精确核验账本、非线性自适应网格通量守恒开放问题及四层认识论封账。

---

## 38.48.1 八项零公理内核锚点、传统计算机异构分层栈的“层间翻译税”与 `ChairTile64` 尺度无关算子 {#sec-ch38-48-1}

作为并列引述的全书结构基线参照（严格覆盖其各自陈述的代数与自动机定理，而不冒充对下文 `MODEL` / `NUM` 位棋盘层级架构的形式化证明），我们先列出关于自应用目录逃逸、确定性与停机后幂等稳定的状态转移、有理二阶射流三阶幂零与腰部展开、半步三元组归一化格拉姆行列式、赫维茨晶核单位加倍坐标模平方以及单纯上边缘闭合的八项冻结声明（本版锁文件中官方声明级公理列表严格为空 `[]`，挂蓝色 **`LEAN ✓ · 无公理`** 徽章）：

::: {.theorem #thm-ch38-fractal-hierarchy-omega-axiom-free-anchors title="劳维尔自应用逃逸包、确定性与停机稳定 FRACTRAN 步进、有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零（零公理组）" lean="D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1"}
在本版锁文件解析出的提交与官方声明公理测量后端下，下列八项声明的官方公理列表均严格为空（`[]`）且同时成立：

1. **劳维尔自应用片段与静态目录逃逸**（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：给定 $f:Y\to Y$ 与目录 $g:A\to A\to Y$，扭转对角线为 $a\mapsto f(g(a,a))$。逃逸等价于这条对角线不在 $g$ 的值域中。若 $f$ 无不动点，则任意这样的目录都无法表示该扭转对角线。另有一个布尔自映射与单元素索引目录的组合不发生逃逸。
2. **确定性状态演化与停机不动点自发静默**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任一 FRACTRAN 程序，从同一自然数出发的任意两个合法单步转移结果相同。若从 $n$ 运行 $k$ 步后已停机，则任意再运行 $r$ 步仍得到第 $k$ 步的状态。
3. **有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)）：三槽有理射流满足 $\varepsilon_{\mathrm{jet}}^3 \approx \langle 0,0,0\rangle$ 与 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，指定半步三元组的归一化格拉姆行列式 $\operatorname{detGram3}(\mathtt{Quad4.one},\mathtt{pHalf},\mathtt{qHalf})$ 与 $\frac{1}{4}$ 有理等价，赫维茨晶核单位坐标加倍后的模平方等于 `4`，对取值于满足群律的加法交换群的任意一阶上链 $c$，$d_2(d_1 c)$ 在任意四个顶点上的值为零。
:::

::: proof
第 1 款在自应用对角元 $a \mapsto f(h(a)(a))$ 上反证；第 2 款对优先级表与停机后步数作归纳；第 3 款逐项核验三槽交叉相乘射流、半步格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方与单纯交错和。完整证明已由 Lean 内核检验。
:::

审视现行通用计算机体系结构，从晶体管逻辑门 $\to$ 字节与通用寄存器 $\to$ 缓存行与虚拟内存多级页表／TLB $\to$ 操作系统进程与文件系统块 $\to$ 应用层堆指针对象树与网络 JSON/Protobuf 字节流，每一层都定义了各自独立的数据表示与操作原语。信息每跨越一层边界，机器便须支付指针解引用、多级页表行走、内核态／用户态上下文切换或对象序列化与反序列化的转换开销——我们将其统称为异构分层的**“层间翻译税（Inter-Layer Translation Tax）”**。与之相对，在 `ChairTile64` 分形同构层级（$L_3 \leftrightarrow L_2 \leftrightarrow L_1 \leftrightarrow L_0$）中，跨尺度组织由**同一块数据结构与同一套 `u64` 位逻辑算子**直接承担（位掩码与算子不变量属 **`手工推导` / `NUM`**；与异构系统栈的架构对比属有界工作负载下的 **`MODEL`**）：

1. **跨层级结构与算子严格不变性（`MODEL` + `手工推导` / `NUM`）**：
   无论处于宏观层 $L_3$、介观层 $L_2$、亚层 $L_1$ 还是微观焦点层 $L_0$（其中 $16^3 = 4096 = 3584_{L_3} + 448_{L_2} + 56_{L_1} + 8_{L_1,\mathrm{win}}$ 对应 $L_3..L_1$ 三层椅身加 `8` 格 $L_1$ 焦点窗的预展开三壳 `Chair44` 地址剖分，合 `64` 枚 `u64` 字；再将该 `8` 格 $L_1$ 焦点窗按 `2×` 线性细化膨胀为 `64` 格 $L_0$ 微观原胞后，根域等效均匀 $L_0$ 分辨率达 $32^3 = 32{,}768$ 微体素、合 `512` 枚稠密 `u64` 字），每一层驻留寄存器的状态字都采用完全相同的 `ChairTile64` 几何剖分：`56-bit` `Chair44` 鲁班榫卯上下文躯体（`0x33FF33FFFFFFFFFF`）配右上前 `8-bit` 传统二进制读写窗 $\mathrm{window42\_8} = \mathtt{0xCC00CC0000000000}$（`bits 42..63`，相对 `bit 42` 的八位偏移表恒为 $\mathrm{off} = [0, 1, 4, 5, 16, 17, 20, 21]$）。更重要的是，所有层级 $L_k$ 共用**逐字完全相同的免进位六邻域传播算子** $\mathcal{F}(\mathrm{wall}, f) := \operatorname{stepChair64}(\mathrm{wall}, f)$（对满足 $f \mathbin{\&} \mathrm{wall} = 0$ 的开放波前 $f \in \mathrm{u64}$）：

   $$
   \begin{aligned}
   \operatorname{stepChair64}(\mathrm{wall}, f) \;:=\; \Bigl(&f \;\big|\; \bigl((f \mathbin{\&} \mathtt{0x7777777777777777}) \ll 1\bigr) \;\big|\; \bigl((f \mathbin{\&} \mathtt{0xEEEEEEEEEEEEEEEE}) \gg 1\bigr) \\
   &\big|\; \bigl((f \mathbin{\&} \mathtt{0x0FFF0FFF0FFF0FFF}) \ll 4\bigr) \;\big|\; \bigl((f \mathbin{\&} \mathtt{0xFFF0FFF0FFF0FFF0}) \gg 4\bigr) \\
   &\big|\; \bigl((f \mathbin{\&} \mathtt{0x0000FFFFFFFFFFFF}) \ll 16\bigr) \;\big|\; (f \ggg 16)\Bigr) \;\mathbin{\&}\; \neg\mathrm{wall},
   \end{aligned} \tag{38.48.1}
   $$

   其中五枚 `popcount = 48` 的边墙保护掩码与无符号逻辑右移 $f \ggg 16$ 在所有尺度 $L_k$ 上不改一字——没有针对“宏观层”的粗网格专用指令集，也没有针对“微观层”的叶节点特化解码器。

   [单砖六邻域更新的逐位等价](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md#thm-ch38-chairtile64-voxel-step) 说明式（38.48.1）的每一位都按同一有界单砖的坐标邻域更新。

2. **传统计算机异构分层 vs. `ChairTile64` 分形同构层级五维对照表（`MODEL`）**：

   | 层级架构维度 | 传统计算机异构分层（门 $\to$ 页表 $\to$ OS $\to$ 对象堆） | `ChairTile64` 分形同构层级（$L_3 \leftrightarrow L_2 \leftrightarrow L_1 \leftrightarrow L_0$） |
   | :--- | :--- | :--- |
   | **各层拓扑与数据结构** | 层层异构：布尔门网、一维线性字节页、B-树文件块、带指针虚表堆对象与序列化流各用一套布局 | **全尺度严格同构**：每一层都是 `56-bit` 鲁班榫卯上下文躯体 $+$ `bits 42..63` 的 `8-bit` 二进制窗口（`ChairTile64`） |
   | **算子与指令集复用** | 每跨一层须重写对应抽象层的处理函数、驱动程序或解析协议 | **尺度无关单一算子**：从宏观 $L_3$ 到微观 $L_0$ 复用同一个免进位 `u64` 算子 $\operatorname{stepChair64}(\mathrm{wall}, f)$ |
   | **跨层寻址与接口机制** | 依赖 `64-bit` 虚拟地址指针解引用、多级页表遍历／TLB 查表与序列化编解码（支付层间翻译税） | **无指针 `bit 42` 跨层升降梯**：以 $\mathsf{PEXT}_{42}/\mathsf{PDEP}_{42}$、`originOct8 << 2off_k` 与三比特八进制望远镜移位 $(A \ll 3) \mid (s_3 \mathbin{\&} 7)$ 直通母子层（寄存器移位与掩码组合，无需指针追逐；具体周期数取决于目标硬件） |
   | **时间节拍与算力分配** | 全局时钟驱动下的平坦遍历或由软件手工维护事件队列；细粒度空转易浪费周期 | **`1 : 2` 多速率局部因果时钟**：空间尺度每深潜一层，局部步进频率加倍（在无墙洁净的两块窗口内，母 `1` 拍精确对应子 `2` 拍），仅在粗糙聚焦区唤醒子层 |
   | **层间信息隐藏方式** | 靠软件访问修饰符、进程地址空间隔离与 ABI 调用约定封装内部状态 | **窗口直读与八卦限粗粒化折叠**：$\mathsf{PEXT}_{42}$ 直读仅暴露 `bits 42..63` 的 `8-bit` 窗口（隐去同层 `56-bit` `Chair44` 椅身），而 $\mathsf{Coarsen}_{\exists/\forall}$ 将子层全部 `64` 颗微体素沿八卦限汇总为 `8` 个卦限位，仅在 $\mathrm{wall} \neq 0 \lor \Sigma_{\mathrm{rough}} \neq 0$ 时按需推门细化 |

::: {.viz src="fractal-isomorphic-hierarchy-1to2-renormalization-sandbox" preset="heterogeneous-stack-vs-isomorphic-chairtile64-tower" height="500"}
传统计算机异构分层栈对比 `ChairTile64` 分形同构层级塔（`OMEGA//FRACTAL-HIERARCHY` · `heterogeneous-stack-vs-isomorphic-chairtile64-tower`）：左侧展示传统五层异构栈的四次跨层协议转换，右侧沿右上前 `[2,4)³` 八位青色窗口逐级下潜 $L_3 \to L_2 \to L_1 \to L_0$，每层复用同一块 `56 + 8 = 64` 位位棋盘与三比特八进制望远镜移位 `0o7521 ↔ 0o75215`（`NUM` / `MODEL`）。
:::

---

## 38.48.2 十四项通用冻结锚点、`bits 42..63` 无指针跨层升降梯与 `256 / 256` 态 `1 : 2` 时空重整化交换律 {#sec-ch38-48-2}

同样作为并列引述的全书结构基线参照（覆盖有界步物理二进制除法器、递归自映射页表遍历、事后查表拷贝非预期失效、齐肯多夫无相邻 `1` 自动机与黄金实线程单射、四元数 `FRACTRAN` 顺序分离、$2\times 2$ 行列式乘性、有限记录未读捏合幂等与丢弃相干质量、沃尔什八通道崔矩阵、相容置换不动槽平方律、凯莱单位圆与读出划分商分解），我们汇集本版锁文件所钉十四项通用冻结声明（挂**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-fractal-hierarchy-renorm-page-pinching-anchors title="物理二进制除法器、递归页表遍历与事后查表失效；齐肯多夫自动机、实线程单射与四元数 FRACTRAN 顺序分离；行列式乘性、有限记录捏合幂等、未读正交投影与相干质量；及沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解" lean="D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
依据本版 `trureturing.lock.json` 所记录的冻结声明签名，下列按四个主题编排的十四项数学定理在其显式假设下同时成立：

1. **物理二进制商余机、递归自映射页表遍历与静态查表非预期失效**（[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)）：对满足 $a < 2^w$、$0 < d$、$d < 2^w$ 的自然数 $w,a,d$，从 `some (divInitialCfg (fixedBits w a).reverse (fixedBits (w + 1) d) (fixedBits (w + 1) 0))` 出发，迭代 `fun o : Option divMachine.Cfg => o.bind divMachine.step` 恰好 `divPositiveRunTime w` 次，得到 `some (divDoneCfg true (fixedBits (w + 1) d) (fixedBits (w + 1) (a % d)) (fixedBits w (a / d)))`，其中编码了余数和商。若 `lookup root selfSlot = root`、`lookup root i = leaf` 且 `lookup leaf j = data`，则从 `root` 出发，`pageWalk` 沿 `[i,j]` 到达 `data`、沿 `[selfSlot,i]` 到达 `leaf`，沿任意有限次重复的 `selfSlot` 回到 `root`。对有限且相等可判定的索引集，若比较器的逐点自损失为零且承诺的依赖集合包含全部记录，则表拷贝的事后损失为零，且该承诺在每个索引处都违反非预期性。零损失不足以推出表拷贝对每个自然数值收益函数都有正的事前收益。
2. **齐肯多夫无相邻 `1` 合法性、黄金实线程单射与四元数 `FRACTRAN` 顺序分离**（[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)、[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)）：二进制齐肯多夫基自动机求值返回一个状态当且仅当输入字没有两个相邻的 `1`。`zeckendorfRealThread` 为单射。反序四元数字 `psiXY` 与 `psiYX` 的模方都等于 `unwindDenominator` 的平方。在该分母下，`gateUnwindY` 将 `psiXY` 转移到 `psiX`，在 `psiYX` 上则未启用。
3. **行列式乘性同态、有限记录捏合幂等、未读正交投影与副对角相干质量**（[`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)）：整数 $2\times 2$ 矩阵的行列式保持乘法。对有限维复矩阵上的有限完备正交投影族，未读捏合是幂等、自伴的希尔伯特—施密特正交投影，其像恰为满足 $P_i X P_j=0$（$i\ne j$）的矩阵。每个 $X$ 分解为捏合部分与正交残差，两者的平方范数之和等于 $X$ 的平方范数。在计算基下对单比特进行捏合时，丢弃部分的平方范数等于同一基下两个副对角矩阵元的模方之和。
4. **沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：八维计算基接沃尔什基捏合将 $X$ 映为 $\operatorname{tr}(X)\mathbf I_8/8$，其崔矩阵为 $\mathbf I_{64}/8$，秩为 $64$。全部 $64$ 个分支算子非零、两两希尔伯特—施密特正交，平方范数均为 $1/8$。对有限且相等可判定的标签集，若标签置换 $\sigma$ 与有序对置换 $\pi$ 满足 `Compatible π σ`（对每个 $(i,j)$，$\pi(i,j)$ 为 $(\sigma(i),\sigma(j))$ 或其反序），且 $\pi^3=\mathrm{id}$，则 $\pi$ 的不动有序对数等于 $\sigma$ 的不动标签数的平方。对整数对 $(p,q)\ne(0,0)$，有理凯莱坐标的平方和等于 $1$。设 $X$ 非空，且读出与目标概念同以 $X$ 为定义域。目标可经读出分解（存在从读出的陪域到目标类型的恢复函数）当且仅当它从读出的划分拓扑到离散目标空间连续。
:::

::: proof
第 1 款由移位减法不变量、自槽深度归纳与非预期见证证出；第 2 款由齐肯多夫自动机、黄金间隔与四元数整除门导出；第 3 款展开 $2\times 2$ 行列式与正交投影迹恒等式；第 4 款由平坦沃尔什基、相容性与 $\pi^3=\mathrm{id}$ 下的不动有序对刻画、二平方恒等式与商拓扑原像证毕。完整证明由 Lean 内核检验。
:::

::: {.theorem #thm-ch38-octant-dilation-threshold title="有限八分体的完全点亮判据" lean="D5/S3/Combinatorics/Polycubes/OctantDilation.coarsen_reached_iff"}
令 $w$ 为正整数，将边长 $2w$ 的立方格划成八个边长为 $w$ 的八分体。任取种子八分体集合，起始时点亮这些八分体的全部格子。每步保留已点亮的格子，并点亮立方格内与它们共面的相邻格。对任意步数 $n$ 和目标八分体，目标八分体在 $n$ 步后完全点亮，当且仅当存在一个种子八分体，使得两者坐标标签的汉明距离乘以 $w$ 不超过 $n$。
:::

在分形同构层级中，母层与子层之间不存放内存指针，而是依靠 **`bits 42..63` 无指针跨层升降梯**与**三比特八进制望远镜移位**耦合，并在无墙洁净窗口内严格服从 **`1 : 2` 时空重整化交换律**（以下全部算子恒等式与 `256 / 256` 穷举审计属 **`手工推导` / `NUM`**）：

**窗口抽取与原位回写**。位抽取 $\mathsf{PEXT}_{42} : \mathrm{u64} \to \mathbb{B}^8$ 与位回写 $\mathsf{PDEP}_{42} : \mathbb{B}^8 \to \mathrm{u64}$ 按位位置 $42 + \mathrm{off}_k$ 定义。各求和项占据不同的位，因此相加时没有进位。 相对于第 $42$ 位的偏移表为 $\mathrm{off}=[0,1,4,5,16,17,20,21]$。

$$
\mathsf{PEXT}_{42}(w) \;:=\; \sum_{k=0}^{7}\Bigl(\bigl((w \gg (42 + \mathrm{off}_k))\mathbin{\&} 1\bigr)\ll k\Bigr), \qquad \mathsf{PDEP}_{42}(W_8) \;:=\; \sum_{k=0}^{7}\Bigl(\bigl((W_8 \gg k)\mathbin{\&} 1\bigr)\ll (42 + \mathrm{off}_k)\Bigr); \tag{38.48.2}
$$

::: {.theorem #thm-ch38-chairtile64-window-roundtrips title="八位窗口的抽取与回写" lean="D5/S3/Combinatorics/Polycubes/ChairTile64Window.pext_pdep D5/S3/Combinatorics/Polycubes/ChairTile64Window.pdep_pext"}
窗口按低位到高位取 $42,43,46,47,58,59,62,63$。对任意八位字 $W_8$，$\mathsf{PEXT}_{42}(\mathsf{PDEP}_{42}(W_8))=W_8$。对任意六十四位字 $w$，$\mathsf{PDEP}_{42}(\mathsf{PEXT}_{42}(w))=w\mathbin{\&}\mathtt{0xCC00CC0000000000}$。
:::

::: proof
回写把字节的八位各放到一个不同的位置，抽取按同一顺序读回。另一方向只恢复掩码选中的位，其余位置置零。把六十四位字限制为窗口外全为零的字，这两个算子便互为逆映射。完整证明由 Lean 内核检查。
:::

1. **`bits 42..63` 跨层升降梯算子簇与三比特八进制望远镜移位**：
   记八位窗口相对 `bit 42` 的位偏移表为 $\mathrm{off} = [0, 1, 4, 5, 16, 17, 20, 21]$，原点第 $0$ 卦限 `[0,2)³` 的八比特基掩码为 $\mathrm{originOct8} := \mathtt{0x0000000000330033}$，子层第 $k \in \{0,\dots,7\}$ 个 $2\times 2\times 2$ 卦限掩码为 $M_k := \mathrm{originOct8} \ll 2\mathrm{off}_k$（在 $k = 7,\; \mathrm{off}_7 = 21$ 时因 $2 \times 21 = 42$ 精确映回母层窗口掩码 $M_7 = \mathtt{0xCC00CC0000000000} = \mathrm{window42\_8}$）：
   - **下潜膨胀与对偶上浮粗粒化**：推门进入子层时，膨胀算子将母窗每个活跃位 $k$ 展开为对应的 $2\times 2\times 2$ 实心子卦限；退回母层时，存在量词粗粒化 $\mathsf{Coarsen}_{\exists}$（触及即置位）与全称量词粗粒化 $\mathsf{Coarsen}_{\forall}$（满铺方置位）构成对偶读出：

     $$
     \mathsf{Inflate}(W_8) \;:=\; \bigvee_{k : ((W_8 \gg k)\mathbin{\&} 1) = 1} (\mathtt{0x0000000000330033} \ll 2\mathrm{off}_k), \quad
     \begin{cases}
     \mathsf{Coarsen}_{\exists}(C_{64})_k = 1 \iff (C_{64} \mathbin{\&} M_k) \neq 0, \\
     \mathsf{Coarsen}_{\forall}(C_{64})_k = 1 \iff (C_{64} \mathbin{\&} M_k) = M_k;
     \end{cases} \tag{38.48.3}
     $$

   - **三比特八进制望远镜地址移位**：配合 `ChairAddr64`（[§38.42.2](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md#sec-ch38-42-2)），跨层地址下潜入子槽 $s_3 \in \{0,\dots,7\}$ 与上浮回母层仅需三比特八进制望远镜移位 $\operatorname{levelDown}(A, s_3) := (A \ll 3) \mathbin{|} (s_3 \mathbin{\&} 7)$ 与 $\operatorname{levelUp}(A') := A' \gg 3$——只要父前缀满足 **$A < 2^{61}$（前缀占用不超过 `61` 比特，足以容纳 `20` 层完整三比特八进制层级）**，左移 `3` 位绝无高位截断溢出，$\operatorname{levelUp}(\operatorname{levelDown}(A, s_3)) = A$ 恒精确无损往返。这里还原的是地址前缀，未必是体素的空间母格：两级字 $\mathtt{0o07}$ 解码为 $(2,2,2)$，母格应为 $(1,1,1)$，而右移所得的一级字 $\mathtt{0o0}$ 解码为 $(0,0,0)$；要取空间母格，须先解码、将坐标折半，再重新编码。例如四位八进制前缀 $A = \mathtt{0o7521} = \mathtt{0xF51}$ 选槽 $s_3 = 5$ 下潜得 $\operatorname{levelDown}(\mathtt{0o7521}, 5) = \mathtt{0o75215} = \mathtt{0x7A8D}$，再经 $\operatorname{levelUp}(\mathtt{0x7A8D}) = \mathtt{0o7521}$ 无损回退；整段 `12-bit` 四位八进制前缀在最末次 `8 → 64` 膨胀前将 $16^3 = 4096$（`64` 枚 `u64` 字）精确剖分为三层 `Chair44` 椅身配 `8` 格 $L_1$ 焦点窗的预展开剥壳 $4096 = 3584_{L_3} + 448_{L_2} + 56_{L_1} + 8_{L_1,\mathrm{win}}$（将该 `8` 格 $L_1$ 窗膨胀为 `64` 格 $L_0$ 原胞则对应根域 $32^3 = 32{,}768$ 颗 $L_0$ 微体素，合 `512` 枚 `u64` 字）。

2. **`256 / 256` 全态精确成立的 `1 : 2` 时空重整化交换恒等式及其几何证明（`手工推导` / `NUM`）**：
   记无墙自由场算子为 $\mathcal{F}_0 := \operatorname{stepChair64}(0, \cdot)$。在**洁净母层窗口前置条件** $w_{\mathrm{parent}} = \mathsf{PDEP}_{42}(W_8)$（满足 $(w_{\mathrm{parent}} \mathbin{\&} \neg\mathrm{window42\_8}) = 0$，即窗口外 `56` 位椅身初始清空而不向窗口渗入既有位）配子层膨胀初态 $w_{\mathrm{child}} = \mathsf{Inflate}(W_8)$ 下，对**全部 $2^8 = 256$ 个宏观八位窗口态（`256 / 256`）** $W_8 \in \{0, \dots, 255\}$，母层单拍演化后抽取窗口的结果，与子层膨胀两拍演化后全称粗粒化的结果逐比特恒等：

   $$
   \mathsf{PEXT}_{42}\!\Bigl(\mathcal{F}_0\bigl(\mathsf{PDEP}_{42}(W_8)\bigr)\Bigr) \;=\; \mathsf{Coarsen}_{\forall}\!\Bigl(\mathcal{F}_0\bigl(\mathcal{F}_0(\mathsf{Inflate}(W_8))\bigr)\Bigr) \qquad \forall W_8 \in \{0, \dots, 255\}. \tag{38.48.4}
   $$

   该判据在 $w=n=2$ 时给出子层两拍后完全点亮的几何条件。式（38.48.4）的字级对应由以下推导给出。

   **几何证明**：将窗口下标 $k = U_x + 2U_y + 4U_z \in \{0,\dots,7\}$ 等同于立方顶点 $U = (U_x, U_y, U_z) \in \{0,1\}^3$，设 $W_8$ 的活跃集合为 $S \subseteq \{0,1\}^3$。在左端，$\mathsf{PDEP}_{42}(W_8)$ 仅在 $[2,4)^3$ 内置位 $(2+V_x, 2+V_y, 2+V_z)$（$V \in S$），故 $\mathcal{F}_0$ 单步后窗口位 $U$ 为 `1` 当且仅当存在 $V \in S$ 满足汉明距离 $d_{\mathrm{Hamming}}(U, V) \le 1$。在右端，$M_U = [2U_x, 2U_x+1]\times[2U_y, 2U_y+1]\times[2U_z, 2U_z+1]$，$\mathcal{F}_0^2(\mathsf{Inflate}(W_8))$ 恰好点亮到 $\bigcup_{V\in S} M_V$ 的三维曼哈顿距离 $d_{L^1} \le 2$ 的全部体素：
   - 若存在 $V \in S$ 使 $d_{\mathrm{Hamming}}(U, V) \le 1$，则 $M_U$ 与 $M_V$ 重合（距离 $0$）或仅在一根坐标轴上相邻（该轴上 $\{0,1\}$ 到 $\{2,3\}$ 的距离 $\in \{1, 2\}$，其余两轴坐标相同），故 $M_U$ 内**每一颗体素**到 $M_V$ 的曼哈顿距离均 $\le 2$，$\mathsf{Coarsen}_{\forall}$ 必置位 $U$ 为 `1`；
   - 反之，若对一切 $V \in S$ 均有 $d_{\mathrm{Hamming}}(U, V) \ge 2$（含 $S = \varnothing$），考察卦限 $M_U$ 的最外角顶点 $\mathbf{c}(U) := (3U_x, 3U_y, 3U_z) \in M_U$：在 $U_a \neq V_a$ 的每一根坐标轴 $a$ 上，$|3U_a - y_a| \ge 2$ 对一切 $y_a \in \{2V_a, 2V_a+1\}$ 恒成立（$|0 - 2| = |3 - 1| = 2$）；因至少两轴相异，$d_{L^1}(\mathbf{c}(U), M_V) \ge 2 + 2 = 4 > 2$ 对所有 $V \in S$ 成立，外角 $\mathbf{c}(U)$ 在子层两拍后必仍为 `0`，故 $\mathsf{Coarsen}_{\forall}$ 置位 $U$ 为 `0`。证毕！
   - **与存在粗粒化 $\mathsf{Coarsen}_{\exists}$ 的定量分岔**：若将右端换成 $\mathsf{Coarsen}_{\exists}$，子层两拍波前已能触及汉明距离为 $2$ 的棱邻（面对角）卦限的近源体素（到源卦限最小 $L^1$ 距离恰为 $1 + 1 = 2$），导致在 **`72 / 256` 种状态**上偏离母层单拍窗口！例如对单源 $W_8 = \mathtt{0x01}$（$S = \{(0,0,0)\}$），母层单拍与子层两拍 $\mathsf{Coarsen}_{\forall}$ 同出 **`0x17`**（点亮原点卦限 `0` 及三个面邻卦限 `{1, 2, 4}`），而 $\mathsf{Coarsen}_{\exists}$ 则额外触及三个棱邻（面对角）卦限 `{3, 5, 6}` 而给出 **`0x7F`**。这 $72$ 种恰是非空、且有某个卦限到每个活跃卦限的汉明距离都不小于 $2$ 的窗口态，共 $2^8 - 1 - 183$ 种，其中 $183$ 是立方体图 $Q_3$ 的支配集个数（[OEIS A284704](https://oeis.org/A284704)）；把窗口换成每轴两块的 $d$ 维窗口、细层走 $b$ 步，两种粗粒化分岔的判据不变，且对一切 $b \ge 2$ 相同（块边长取 $b$；块到最近活跃块的汉明距离为 $h$ 时，块内体素到该活跃块的最小与最大曼哈顿距离是 $h$ 与 $bh$，故存在粗粒化置位当且仅当 $h\le b$，全称粗粒化置位当且仅当 $h\le1$；沿逐轴路径走向该活跃块，$h$ 每步减 $1$，故有 $h\ge2$ 的块就有 $h=2\le b$ 的块），$d = 1, 2, 3, 4$ 时分别有 $0, 4, 72, 19{,}828$ 种（判据 `手工推导`，计数 `NUM`）。

::: {.viz src="fractal-isomorphic-hierarchy-1to2-renormalization-sandbox" preset="one-to-two-renormalization-commutation-256" height="500"}
`1 : 2` 时空重整化交换律与存在粗粒化分岔（`OMEGA//FRACTAL-HIERARCHY` · `one-to-two-renormalization-commutation-256`）：在无墙洁净窗口前提下，母层单拍窗口 $\mathsf{PEXT}_{42}(\mathcal{F}_0(\mathsf{PDEP}_{42}(W_8)))$ 与子层膨胀两拍全称粗粒化 $\mathsf{Coarsen}_{\forall}(\mathcal{F}_0^2(\mathsf{Inflate}(W_8)))$ 在全部 `256 / 256` 种初态上逐位相等，而 $\mathsf{Coarsen}_{\exists}$ 在 `72 / 256` 种波前边界态上触及棱邻卦限近源内角（如 `W₈ = 0x01` 下 `0x17` 对比 `0x7F`，外角曼哈顿距离 `4 > 2`）（`NUM`）。
:::

3. **交换律的适用范围与全尺度版本（`手工推导` / `NUM`）**：
   式（38.48.4）只涉及一个洁净、无墙、每轴两块的窗口。把它放进一般的块网格，可以说清它在哪里成立、在哪里失效，以及换用哪一种局部步后在任意尺度上都精确成立。设 $d$ 维网格每轴分成 $m$ 块，每块边长为 $b$ 格；粗态 $S$ 是若干块的集合，$\mathsf{Inflate}_b(S)$ 是这些块的全部格子，$\mathsf{Coarsen}_{\forall}$ 与 $\mathsf{Coarsen}_{\exists}$ 照式（38.48.3）逐块读出“满铺”与“触及”。记 $\mathcal{F}$ 为细网格上的六邻域步（$d$ 维时为 $2d$ 邻域：一格点亮当且仅当它不是墙，且它自身或某个轴向相邻格已点亮），$\mathcal{F}^{\mathrm{c}}$ 为粗网格上的同一步。式（38.48.4）是 $d = 3$、$m = 2$、$b = 2$ 的情形：母层单拍在窗口内读出的正是 $\{0,1\}^3$ 上的 $\mathcal{F}^{\mathrm{c}}$。
   - **两块窗口：任意块边长与任意步数**：取 $m = 2$ 且无墙。对每个粗态 $S$、每个 $b \ge 1$ 与每个 $t \ge 0$，

     $$
     \mathsf{Coarsen}_{\forall}\bigl(\mathcal{F}^{t}(\mathsf{Inflate}_b(S))\bigr) \;=\; \bigl(\mathcal{F}^{\mathrm{c}}\bigr)^{\lfloor t/b \rfloor}(S).
     $$

     证明与上面的几何证明相同。块 $U$ 的外角到源块 $V$ 的曼哈顿距离恰为 $b\,d_{\mathrm{Hamming}}(U,V)$，这也是 $U$ 内各格到 $V$ 的最大距离；每轴只有两块时，这一个外角同时离所有源块最远。所以 $U$ 被满铺当且仅当某个源块 $V$ 满足 $b\,d_{\mathrm{Hamming}}(U,V) \le t$，右端正是 $\{0,1\}^d$ 上半径 $\lfloor t/b \rfloor$ 的汉明球。$d = 3$ 时，“$U$ 被满铺当且仅当某个源块 $V$ 满足 $b\,d_{\mathrm{Hamming}}(U,V) \le t$”就是 [@thm-ch38-octant-dilation-threshold] 的陈述（取 $w = b$、$n = t$）；其余维数的情形，以及把右端读成粗层的 $\lfloor t/b \rfloor$ 步，属 `手工推导`。式（38.48.4）是 $b = 2$、$t = 2$；[§38.49.1](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md#sec-ch38-49-1) 的 `1 : 4` 交换律（式（38.49.2））是 $b = 4$、$t = 4$，由同一论证直接得到。`NUM`：按定义穷举至 $d = 4$（$d \le 3$ 时 $b \le 5$，$d = 4$ 时 $b \le 3$），全部粗态与全部 $t$。
   - **任意块数：粗层只会少报，不会多报**：每轴 $m$ 块、墙由整块组成（块对齐墙）时，对每个 $r \ge 0$ 有 $\mathsf{Inflate}_b\bigl((\mathcal{F}^{\mathrm{c}})^{r}(S)\bigr) \subseteq \mathcal{F}^{br}\bigl(\mathsf{Inflate}_b(S)\bigr)$。理由：设空闲块 $V$ 与满铺块 $U$ 沿一根轴相邻；$V$ 的每一格沿这根轴的直线走向 $U$，到 $U$ 中最近一格不超过 $b$ 步，这段路只经过 $U$ 与 $V$，所以 $b$ 步后 $V$ 被满铺，再对 $r$ 归纳。于是母层点亮的块，子层一定已经满铺；粗层预测可能漏掉细层已铺满的块，反过来不会发生。无墙时迟多少有精确上界：各轴块数可以不同，设 $K$ 为至少分成三块的坐标轴数，则细层在整拍 $t = br$ 已满铺的块，粗层至多再过 $\lfloor K\lfloor b/2\rfloor / b\rfloor$ 个粗拍就点亮，且此值可以取到；因此整拍上对全部粗态相等，当且仅当 $K\lfloor b/2\rfloor < b$，而三维中每轴至少三块、$b \ge 2$ 时，最坏恰好迟一拍（上界逐块用 [@thm-ch38-cooperative-fill-time-bounds]，取到用[独立反射源块定理](lean:D5/S3/Combinatorics/Polycubes/CooperativeFillTime.reflected_fill_iff)，汇总属 `手工推导`）。有块对齐墙时，对任何 $d \ge 2$、$b \ge 2$ 都没有与块数无关的上界：用墙围出 $2 \times (2n+1)$ 块的条带，并在第 $2, 4, \dots, 2n$ 列轮流封住上、下两块之一，从所得走廊的端点块出发，细层贴着中线走，绕过每个封块只花 $2b + 1$ 步，在第 $b(2n+1) + n$ 步已铺满另一端的块，粗层却到第 $3n + 1$ 拍才点亮它，在整拍上至少迟 $\lfloor n(b-1)/b\rfloor$ 个粗拍（`手工推导`）。本条开头的包含关系另有 `NUM` 核对：在 $3\times 3$、$3\times 4$、$4\times 4$ 与 `2×2×2` 粗网格上按定义穷举全部块对齐墙与全部粗态，$b = 2, 3, 4$。
   - **每轴三块起等式失效**：取 $d = 2$、$m = 3$、$b = 2$，$S$ 为四个角块。中心块的每一格到某个角块的曼哈顿距离恰为 $2$，细层两步后中心块已满铺；粗层从四角走一步只到四个边中块，到中心块要两步。$3\times 3$ 粗网格的 $2^9 = 512$ 个粗态中只有这一个在 $t = 2$ 处失效，$3\times 4$ 上有 $16 / 4{,}096$ 个，$4\times 4$ 上有 $512 / 65{,}536$ 个。对一般的 $b \ge 2$，四角在 $b$ 为偶数时于 $t = b$ 失效，在 $b$ 为奇数时于 $t = b + 1$ 失效。三维中两个源块就够：$m = 3$，$S = \{(2,2,0), (0,0,2)\}$，中心块 $(1,1,1)$ 的任一格到两个源块的距离之和为 $3b + 3$，较小的一个不超过 $\lfloor (3b+3)/2 \rfloor \le 2b$，所以细层 $2b$ 步后中心块已满铺，而它到两个源块的粗距离都是 $3$。本条所说的等式是前面对一切 $t$ 成立的 $\lfloor t/b \rfloor$ 形式：无墙且 $b \ge 2$ 时，只要有一根轴至少三块，它在 $t = \lceil b/2 \rceil$ 就已对某个粗态失效（中间一块的两侧各有一个源块）；若只比较整拍 $t = br$，则无墙时一维对任意 $b$、二维对奇数 $b$ 始终相等（`手工推导`）。两块窗口的证明使用一个同时离所有源块最远的角。对于围绕中心目标的四角源块族，目标的任何角都不具备这一性质。因此 §38.49 的 `1 : 4` 交换律不是把 `1 : 2` 叠用两次得到的：把 `8×8×8` 晶格按 `2×2×2` 亚卦限分成每轴四块的中间一层上，四个亚卦限 $(0,0,0)$、$(2,0,0)$、$(0,2,0)$、$(2,2,0)$ 在细层两步后已铺满 $(1,1,0)$，粗层却要两拍（相当于细层四步）。
   - **存在粗粒化没有封闭的粗动力学**：在六邻域步下，换一种粗层规则也救不回 $\mathsf{Coarsen}_{\exists}$。取 $b \ge 2$、至少两根轴各有两块的无墙网格。细态 $X_1 = \{(b-1, b-1)\}$（块 $(0,0)$ 中最靠近对角块的格）与 $X_2 = \{(0,0)\}$ 的存在粗粒化相同，都是 $\{(0,0)\}$；$b$ 步后 $X_1$ 已触及对角块 $(1,1)$（距离 $2 \le b$），$X_2$ 没有（距离 $2b > b$）。所以不存在映射 $G$ 使 $\mathsf{Coarsen}_{\exists} \circ \mathcal{F}^{b} = G \circ \mathsf{Coarsen}_{\exists}$。在本节窗口中，`bit 0` 与 `bit 21`（坐标 $(1,1,1)$）两个单格态的 $\mathsf{Coarsen}_{\exists}$ 都是 `0x01`，两拍后分别给出 `0x17` 与 `0x7F`。
   - **国王步：任意尺度上的精确交换律**：把六邻域换成国王步 $\mathcal{K}$，即每步每根坐标至多改变 $1$（三维中为 $26$ 邻域）：一格点亮当且仅当它不是墙，且到某个已点亮格的切比雪夫距离不超过 $1$。按位写法是 $\mathcal{K}(X) = \mathrm{free} \wedge D_z D_y D_x(X)$，其中 $D_a(Y) = Y \vee \operatorname{shift}_{+a} Y \vee \operatorname{shift}_{-a} Y$ 只在盒内移位，共六次移位与一次掩码。记 $\mathcal{K}^{\mathrm{c}}$ 为粗网格上的国王步。对每个 $d$、$m$、$b \ge 1$ 与每一种块对齐墙，

     $$
     \begin{aligned}
     \mathsf{Coarsen}_{\exists} \circ \mathcal{K}^{b} &= \mathcal{K}^{\mathrm{c}} \circ \mathsf{Coarsen}_{\exists} && \text{（对墙格均未点亮的全部细态）}, \\
     \mathcal{K}^{b} \circ \mathsf{Inflate}_b &= \mathsf{Inflate}_b \circ \mathcal{K}^{\mathrm{c}} && \text{（对全部粗态）}.
     \end{aligned}
     $$

     于是 $\mathcal{K}^{br}(\mathsf{Inflate}_b(S))$ 的 $\mathsf{Coarsen}_{\forall}$ 与 $\mathsf{Coarsen}_{\exists}$ 都等于 $(\mathcal{K}^{\mathrm{c}})^{r}(S)$，各层可以复合：边长 $b_1$ 的块再按每 $b_2$ 块一组归并，等于边长 $b_1 b_2$ 的一层。证明：$b$ 步内每根坐标至多移动 $b$，点亮范围越不出国王步相邻（切比雪夫距离不超过 $1$）的块，且点亮的格子都不是墙，所在块是空闲块，两式的“$\subseteq$”由此得到。反过来，设空闲块 $V$ 与块 $U$ 国王步相邻。第一式：从 $U$ 中任一点亮格出发，在每根相异坐标轴上朝 $V$ 移动，先到达块边界的轴原地等待，让所有相异轴在同一步跨过边界；这条路径跨界前在 $U$ 内、跨界后在 $V$ 内，至多 $b$ 步。第二式：$U$ 已满铺；对 $V$ 中一格 $v$，取 $U$ 中这样一格 $u$：在每根相异轴上取 $U$ 紧邻 $V$ 的坐标，在其余轴上取 $v$ 的坐标。第一步让所有相异轴同时跨界，此后至多 $b - 1$ 步到达 $v$。两条路径都只经过 $U \cup V$，块对齐墙挡不住它们。直觉上，切比雪夫球是立方体，粗化后仍是立方体；曼哈顿球是八面体，粗化后不再是曼哈顿球。
     两点限制。其一，在 `2×2×2` 窗口上，国王步一拍就把任何非空态变成 `0xFF`，交换律在那里是平凡的，每轴三块起才有内容。其二，有墙时，每做完一根轴的移位就掩一次墙，得到的是另一条规则，上面的交换律只对最后掩一次的国王步成立：[§38.48.3](#sec-ch38-48-3) 的 $\mathrm{microWall}$ 下，种子 $(1,0,2)$ 一拍国王步可到 $(2,0,1)$ 与 $(2,1,1)$，逐轴掩墙的版本要先沿 $x$ 方向经过墙格 $(2,0,2)$，到不了。`NUM`：按定义穷举一维 $1$ 至 $6$ 块、二维 $2\times 2$、$2\times 3$、$3\times 3$、$4\times 4$ 与 `2×2×2` 粗网格的全部块对齐墙，并在 $3\times 3\times 3$ 上抽样，$b \le 4$，无一例外；各算子都对并集分配，单块粗态与单格细态的检验即推出对应墙下的全部状态。
   - **哪些邻域有精确交换律：恰好是盒**：在无墙的自由空间里把局部步换成一般的“或”步。对有限非空 $B \subset \mathbb{Z}^d$ 令 $\mathcal{F}_B(X) = X + B = \{x + \beta : x \in X,\ \beta \in B\}$，即每一步把每个已点亮格的 $B$ 平移全部点亮；六邻域步是 $B = \{0, \pm e_1, \dots, \pm e_d\}$，国王步是 $B = \{-1, 0, 1\}^d$。块边长 $b \ge 2$，$\mathsf{Coarsen}_{\exists}$ 把格 $x$ 送到块 $\lfloor x / b \rfloor$（逐坐标向下取整），$\mathsf{Inflate}_b(S)$ 是 $S$ 中各块的全部格。对固定的 $b \ge 2$，下列三条等价（`手工推导`）：（1）对一切 $X \subseteq \mathbb{Z}^d$，$\mathsf{Coarsen}_{\exists}\bigl(\mathcal{F}_B^{\,b}(X)\bigr) = \mathcal{F}_B\bigl(\mathsf{Coarsen}_{\exists}(X)\bigr)$；（2）对一切 $S \subseteq \mathbb{Z}^d$，$\mathcal{F}_B^{\,b}\bigl(\mathsf{Inflate}_b(S)\bigr) = \mathsf{Inflate}_b\bigl(\mathcal{F}_B(S)\bigr)$；（3）$B$ 是盒：$B = \prod_{j=1}^{d} [\mathit{lo}_j, \mathit{hi}_j]$（各坐标区间的乘积）。两式的“$\supseteq$”对任何 $B$ 都成立（$b$ 步都取同一个 $\beta$），所以对非盒的 $B$，粗层只会少报，这与上面六邻域的单向包含是同一件事。

     证明：两式都对并集分配，取单格 $X = \{bq + r\}$（$r \in \{0, \dots, b-1\}^d$）与单块 $S = \{q\}$ 即知，（1）与（2）都等价于同一条判据

     $$
     \left\lfloor \tfrac{r + \beta_1 + \dots + \beta_b}{b} \right\rfloor \in B \qquad \text{对一切 } r \in \{0, \dots, b-1\}^d,\ \beta_1, \dots, \beta_b \in B. \qquad (\ast)
     $$

     盒满足 $(\ast)$：逐坐标有 $b\,\mathit{lo}_j \le r_j + \sum_i \beta_{i,j} \le b\,\mathit{hi}_j + b - 1$。反过来设 $(\ast)$ 成立，$x, y \in B$，$\delta = y - x$。取 $\beta = (y, x, \dots, x)$，$(\ast)$ 给出的点在第 $j$ 坐标上是 $x_j + \lfloor (r_j + \delta_j)/b \rfloor$；$r_j$ 取遍 $0, \dots, b - 1$ 时它取到 $x_j + \lfloor \delta_j / b \rfloor$ 与 $x_j + \lceil \delta_j / b \rceil$ 两个值，且各坐标可以独立选取。对 $D = \max_j \lvert \delta_j \rvert$ 归纳证明以 $x, y$ 为对角的盒全在 $B$ 中。$D \le 1$ 时两个值就是 $x_j$ 与 $y_j$，得到盒的全部顶点，也就是整个盒。$D \ge 2$ 时在 $\lvert \delta_j \rvert \ge 2$ 的坐标上取离 $x_j$ 较远的那个值，它严格介于 $x_j$ 与 $y_j$ 之间（因为 $1 \le \lceil \lvert \delta_j \rvert / b \rceil \le \lvert \delta_j \rvert - 1$），其余坐标任取，得到 $c \in B$，且 $c$ 到 $x$、到 $y$ 的各坐标差都不超过 $D - 1$。盒中任一点 $z$ 在每根坐标上或落在 $x_j$ 与 $c_j$ 之间、或落在 $c_j$ 与 $y_j$ 之间；相应取 $u_j \in \{x_j, c_j\}$、$v_j \in \{c_j, y_j\}$ 为那一段的两端。$u$ 在以 $x, c$ 为对角的盒中，$v$ 在以 $c, y$ 为对角的盒中，由归纳假设 $u, v \in B$；$u$ 与 $v$ 的各坐标差不超过 $D - 1$，$z$ 在以 $u, v$ 为对角的盒中，再由归纳假设 $z \in B$。最后，对任意两点都含其所张的盒的有限非空集合，对逐坐标取最小、取最大封闭，含 $\mathit{lo} = (\min_B x_j)_j$ 与 $\mathit{hi} = (\max_B x_j)_j$，于是等于 $\prod_j [\mathit{lo}_j, \mathit{hi}_j]$。

     推论（`手工推导`）：含 $\pm e_1, \dots, \pm e_d$ 的盒必含 $\{-1, 0, 1\}^d$，所以在包含六邻域的邻域里，国王步是满足精确交换律的最小者；六邻域本身不是盒，它在任何 $b \ge 2$ 下都只有单向包含。判据 $(\ast)$ 与 $b$ 无关地等价于“盒”，所以一个邻域要么在每个 $b \ge 2$ 上都有精确交换律，要么在每个 $b \ge 2$ 上都没有。`NUM`：对下列范围内的全部非空 $B$ 按定义检验（1）（2）两式（单格细态与单块粗态，各算子对并集分配），并独立判定“是否为盒”与判据 $(\ast)$，四者给出同一个集合：$\{-4, \dots, 4\}$ 的子集中 `45` 个（$b = 2, \dots, 5$）；$\{-1, 0, 1\}^2$ 的子集中 `36` 个（$b = 2, \dots, 5$）；$\{-2, \dots, 2\}^2$ 的 $2^{25} - 1$ 个子集中 `225` 个（$b = 2, 3, 4$）；$\{-1, 0, 1\}^3$ 的 $2^{27} - 1$ 个子集中 `216` 个（$b = 2, 3, 4$）。这 `216` 个盒中只有 $\{-1, 0, 1\}^3$ 本身含全部六个 $\pm e_j$。在边长 $bm$ 的环面上，$m$ 大于 $B$ 在每根轴上的宽度 $\mathit{hi}_j - \mathit{lo}_j$ 时结论不变（`手工推导`：$(\ast)$ 给出的点都落在 $B$ 的包围盒内，模 $m$ 约化在包围盒上是单射）；$m$ 更小时绕环使一些非盒邻域也满足等式，例如 $d = 2$、边长 $4$（$b = 2$、$m = 2$）时 $\{-1, 0, 1\}^2$ 的子集中有 `162` 个满足，其中 `126` 个不是盒（`NUM`）。$d = 1$、$B = \{-1, 0, 1\}$、$b = 2$ 的情形，经 $0 \leftrightarrow 1$ 互换，对应 Israeli 与 Goldenfeld 举的 `128` 号规则在两格“全为 $1$”投影下粗粒化到自身的例子［Israeli & Goldenfeld 2006，arXiv 版式 (7)–(10)］（`文献结果`；互换这一步属 `手工推导`）。

     带墙的版本（`手工推导` / `NUM`）：每轴 $m$ 块的有限网格、块对齐墙、$\mathcal{K}_B(X) = \mathrm{free} \cap (X + B)$，粗层用同一个 $B$，固定 $b \ge 2$。国王步条目里的两式（把 $\mathcal{K}$ 换成 $\mathcal{K}_B$）对一切 $m$ 与一切块对齐墙都成立，当且仅当 $B$ 属于下列两类之一：$B = I_1 \times \dots \times I_d$，每个 $I_j \in \{\{0\},\ \{-1, 0\},\ \{0, 1\},\ \{-1, 0, 1\}\}$（共 $4^d$ 个）；或 $B = \{e_j\}$、$\{-e_j\}$，即沿单根轴每步平移一格（共 $2d$ 个）。充分性：第一类里每根轴都可以原地等待（$0 \in I_j$），国王步条目的同步跨界路径原样适用，只在 $I_j$ 允许的方向上移动；第二类里 $b$ 步恰好平移一块，路径只经过起止两块。必要性：无墙且 $m$ 足够大时回到上面的分类，所以 $B$ 是盒。若某个 $\mathit{hi}_j \ge 2$，取垂直于第 $j$ 轴、厚 $\mathit{hi}_j - 1$ 块的整层墙：粗层一步跨过它，细层单步至多走 $\mathit{hi}_j \le b(\mathit{hi}_j - 1)$ 格，落点必在墙内，过不去；$\mathit{lo}_j \le -2$ 同理。所以每个 $I_j \subseteq [-1, 1]$。若某根轴 $j$ 是强制平移（$I_j = \{1\}$ 或 $\{-1\}$），而另有一根轴 $l$ 的 $I_l \ne \{0\}$：取细格在第 $j$ 轴上位于本块的最后一格、在第 $l$ 轴上位于离目标块最远的一格，它第一步就被迫沿第 $j$ 轴跨进下一层块，而第 $l$ 轴此时到不了目标块；把那一层里第 $l$ 轴未到位的块全设为墙，细层在第一步即被挡住，粗层却一步到达目标块。这就是国王步证明里“先到达块边界的轴原地等待”那一步不可缺的原因。`NUM`：$d = 1$ 时 $\{-2, \dots, 2\}$ 的 `31` 个非空子集在 $m = 3, 4, 5$ 的全部块对齐墙上（$b = 2, 3, 4$）通过的恰为 `6` 个：$\{0\}$、$\{1\}$、$\{-1\}$、$\{-1, 0\}$、$\{0, 1\}$、$\{-1, 0, 1\}$。$d = 2$ 时 $\{-1, 0, 1\}^2$ 的全部 `511` 个非空子集在 $3 \times 3$ 与 $4 \times 4$ 粗网格的全部块对齐墙上（$b = 2, 3, 4$）通过的恰为 `20` 个：`16` 个乘积加 `4` 个单轴平移。$d = 3$ 时 `216` 个盒在 `2×2×2` 粗网格的全部块对齐墙与 $3 \times 3 \times 3$ 上抽样的 `20,958` 种墙上（$b = 2, 3$）通过的恰为 `70` 个：`64` 个乘积加 `6` 个单轴平移；其余 `146` 个盒在 `2×2×2` 的穷举中都有 $b = 2$、一块墙的反例，例如 $B = \{1\} \times \{1\} \times \{1\}$、墙为块 $(1, 0, 0)$、细格 $(1, 0, 0)$ 出发，第一步落在墙内，细层为空，粗层却到达块 $(1, 1, 1)$。三维中非盒的 $B$ 未在带墙情形下检验（它们在无墙时已不满足）。
   - **加性规则：对任何邻域都成立的精确交换律**：把“或”换成“异或”。对有限非空 $B \subset \mathbb{Z}^d$ 令 $\mathcal{A}_B(s)(x) = \bigoplus_{\beta \in B} s(x + \beta)$，作用在 $\mathbb{Z}^d$ 上有限支集的位场或每边为偶数的环面上的位场。$\mathsf{Dec}$ 取各坐标均为偶数的格（$\mathsf{Dec}(s)(q) = s(2q)$），$\mathsf{Up}$ 把粗场放到这些格上、其余格填 $0$，$\mathsf{Par}$ 取每个 $2^d$ 块的异或和。对任何 $B$（`手工推导`），

     $$
     \mathsf{Dec} \circ \mathcal{A}_B^{\,2} = \mathcal{A}_B \circ \mathsf{Dec}, \qquad \mathsf{Par} \circ \mathcal{A}_B^{\,2} = \mathcal{A}_B \circ \mathsf{Par}, \qquad \mathcal{A}_B^{\,2} \circ \mathsf{Up} = \mathsf{Up} \circ \mathcal{A}_B ,
     $$

     叠用 $k$ 次即得 $2^k$ 尺度上的同样三式。于是偶数时刻、偶数格点上的取值只依赖初态在偶数格点上的取值；在 $\mathsf{Up}$ 的像上，细层两步恰是粗层一步。证明：把位场写成 $\mathbb{F}_2$ 上的洛朗多项式，$\mathcal{A}_B$ 是乘以 $P_B(x) = \sum_{\beta \in B} x^{-\beta}$；特征 $2$ 下 $P_B(x)^2 = P_B(x^2)$，即 $\mathcal{A}_B^{\,2} = \mathcal{A}_{2B}$，两步之后每格只读与它同奇偶的格。$\mathsf{Dec}$ 与 $\mathsf{Up}$ 两式由此直接得到；$\mathsf{Par} = \mathsf{Dec} \circ \mathcal{A}_R$（$R = \{0, 1\}^d$），而各 $\mathcal{A}$ 两两交换。这个平方恒等式是加性元胞自动机理论里的标准工具［Martin, Odlyzko & Wolfram 1984］（`文献结果`）。一维、最近邻、状态数为素数 $S$ 的加性规则在“$S$ 格求和模 $S$”的投影下粗粒化到自身，是 Israeli 与 Goldenfeld 已指出的［Israeli & Goldenfeld 2004，arXiv 版第 4 页］（`文献结果`）；$S = 2$ 时就是这里 $d = 1$、$B \subseteq \{-1, 0, 1\}$ 的 $\mathsf{Par}$ 一式。这里的三式对任意维、任意有限邻域以及 $\mathsf{Dec}$、$\mathsf{Up}$ 两种映射成立，并有下面的二阶可逆与硬墙版本，依据是上面的一行证明（`手工推导`）。与上一条对照：“或”规则只有盒形邻域有精确交换律，“异或”规则对任何邻域都有；六邻域在前者只有单向包含，在后者是等式。

     二阶可逆规则 $\Phi_B(p, q) = (q,\ \mathcal{A}_B(q) \oplus p)$ 是双射，逆为 $(p, q) \mapsto (\mathcal{A}_B(p) \oplus q,\ p)$。对 $C \in \{\mathsf{Dec}, \mathsf{Par}\}$ 令 $\Pi_C(p, q) = \bigl(C(\mathcal{A}_B(p) \oplus q),\ C(q)\bigr)$，则 $\Pi_C \circ \Phi_B^{\,2} = \Phi_B \circ \Pi_C$（`手工推导`）：轨道 $x_{t+1} = \mathcal{A}_B x_t \oplus x_{t-1}$ 满足 $x_{t+2} = \mathcal{A}_B^{\,2} x_t \oplus x_{t-2}$，所以 $y_s = C(x_{2s})$ 满足同一条二阶规则，而 $x_{2s-2} = \mathcal{A}_B x_{2s-1} \oplus x_{2s}$。粗层演化仍是同一条可逆规则。

     硬墙（盒外恒为 $0$）：取盒 $\{1, \dots, N\}^d$，各边 $N$ 为奇数，$\mathsf{Dec}$ 取各坐标均为偶数的格（与两侧的墙 $0$、$N + 1$ 对齐，粗盒边长 $(N - 1)/2$）。对任何 $B \subseteq \{-1, 0, 1\}^d$，两端都用硬边界时 $\mathsf{Dec} \circ \mathcal{A}_B^{\,2} = \mathcal{A}_B \circ \mathsf{Dec}$（`手工推导`）：偶格 $2q$ 加任何半径 $1$ 的偏移仍在盒内，所以两步展开 $\bigoplus_{\beta, \beta'} s(2q + \beta + \beta')$ 里中间一步从不碰墙，交叉项 $(\beta, \beta')$ 与 $(\beta', \beta)$ 成对抵消，只剩 $\bigoplus_{\beta} s(2q + 2\beta)$，而 $2q + 2\beta$ 出界当且仅当粗格 $q + \beta$ 出界。$\mathsf{Up}$ 一式同样成立：奇坐标格上非零的目标项要求两步偏移在该坐标上一为 $0$、一为 $\pm 1$，两个中间格都在盒内，交叉项仍成对抵消。二阶可逆式 $\Pi_{\mathsf{Dec}} \circ \Phi_B^{\,2} = \Phi_B \circ \Pi_{\mathsf{Dec}}$ 随之在同样的盒上成立，推导只用到上式与线性。逐层叠用要求每一层粗化前的边长都是奇数，叠 $k$ 层需 $N \equiv 2^k - 1 \pmod{2^k}$。下面几类情形可以不成立，失败的邻域都有单点态反例（`NUM`）：$N$ 为偶数时两侧的墙不能同时对齐（$N = 4$、$B = \{-1, +1\}$ 时 `16` 个态中 `8` 个失败）；含 $\pm 2$ 偏移的双侧邻域（$d = 1$、$N = 7, 15$ 时 $\{-2, \dots, 2\}$ 的 `31` 个非空子集中 $\mathsf{Dec}$ 一式成立的恰为 `15` 个：$\{-1, 0, 1\}$ 的 `7` 个非空子集与全部单侧邻域）；$\mathsf{Par}$ 在硬墙下只对单侧邻域成立（$d = 1$、$N = 4, 6, 8$：`31` 个中 `13` 个）；逐层叠用时某一层边长为偶数（$N = 5, 9$ 叠两层失败，$N = 7, 11, 15$ 叠两层成立，$N = 15$ 叠三层成立）。

     `NUM`：环面上，$d = 1$、$n = 4, 6, \dots, 12, 16$ 穷举全部态，$\{-2, \dots, 2\}$ 的 `31` 个非空子集的 $\mathsf{Dec}$ 与 $\mathsf{Par}$ 两式全部成立；$d = 2$ 的 `511` 个与 $d = 3$ 的 `205` 个邻域用全部单点态加 `2,000` 个随机态，全部成立；$2^k$ 尺度上（$d = 1$、$n = 16$ 的 $k = 2, 3$，$d = 3$、$n = 8$ 的 $k = 2$）同样成立；失败数为 `0`。$\mathsf{Up}$ 一式逐格比较（奇坐标格上应为 $0$）：$d = 1$、$n = 8, 12, 16$ 穷举全部粗态，`31 / 31`；$d = 2$、$n = 8$，`511 / 511`；$d = 3$、$n = 8$，`53 / 53`。二阶可逆式在 $d = 1$、$n = 4, 6, 8$ 上穷举全部 $2^{2n}$ 对，其余情形用单点对加 `2,000` 个随机对，失败数为 `0`。硬墙下，$\mathsf{Dec}$ 一式：$d = 2$ 时 $\{-1, 0, 1\}^2$ 的全部 `511` 个非空子集在 $N = 3, 5, 7$ 上全部成立（$N = 3, 5$ 穷举全部态）；$d = 3$ 时 $N = 3, 5, 7$ 上六邻域、六邻域加原点、$26$ 邻域（含与不含原点）及 `200` 个随机子集全部成立（单点态加 `2,000` 个随机态）。$\mathsf{Up}$ 一式：$d = 1$、$N = 5, 7, 9, 15$ 穷举，`31` 个非空子集中成立的恰为上述 `15` 个，失败的 `16` 个都是两侧都有偏移且含 $\pm 2$ 的邻域；$d = 2$、$N = 5, 7$ 穷举，`511 / 511`；$d = 3$、$N = 5$ 穷举，`52 / 52`。二阶可逆式：$d = 1$、$N = 3, 5, 7$ 穷举全部 $(p, q)$ 对，$\{-1, 0, 1\}$ 的 `7` 个非空子集全部成立；$d = 2$、$N = 5$ 的 `21` 个邻域（四邻域、$\{-1, 0, 1\}^2$ 与随机子集）在全部单点对加 `2,000` 个随机对上成立。作为对照，在环面上把“异或”换回“或”、$\mathsf{Par}$ 换成块内取“或”：$d = 1$、$n = 8, 12$ 时 `31` 个非空子集中成立的恰为 `15` 个区间，$d = 2$、$n = 8$ 时 `511` 个中恰为 `36` 个盒；$d = 3$、$n = 8$ 时六邻域、六邻域加原点、$26$ 邻域、$\{0, e_1, e_2, e_3\}$ 与 `200` 个随机子集全部不成立，$\{-1, 0, 1\}^3$ 成立。
   - **可逆的粗细交界面：反射、守恒、透射容量、平衡密度、两侧来流与可移动的交界面（`手工推导` / `NUM`）**：上面各条的局部步或者不可逆，或者是加性的。对带碰撞的可逆格子气，困难集中在交界面：细层一侧每个粗拍送到交界面的位数多于粗层一侧能带走的位数。把交界面抽象成一台有限记忆的自动机。$d$ 维、`1 : 2` 细化时，一个粗面元对着 $2^{d-1}$ 个细面元，一个粗拍含两个细拍，所以每个粗拍细侧向交界面送来 $K_f = 2^d K_c$ 位 $a$，粗侧送来 $K_c$ 位 $c$；交界面向细侧送回 $a'$、向粗侧送出 $c'$，并把记忆 $q \in Q$（$Q$ 有限，除非另说）更新为 $q'$。**可逆**指 $\delta : (q, a, c) \mapsto (q', a', c')$ 是 $Q \times \{0,1\}^{K_f} \times \{0,1\}^{K_c}$ 上的双射。记 $\kappa = K_c / K_f$，细粒子质量为 $1$、粗粒子质量为 $\mu > 0$，$\lvert\cdot\rvert$ 为 $1$ 的个数。**质量守恒**指存在 $m : Q \to \mathbb{R}$ 使 $\lvert a\rvert + \mu\lvert c\rvert + m(q) = \lvert a'\rvert + \mu\lvert c'\rvert + m(q')$ 恒成立；**法向动量守恒**指存在 $p : Q \to \mathbb{R}$ 使 $\lvert a\rvert - \mu\lvert c\rvert + p(q) = -\lvert a'\rvert + \mu\lvert c'\rvert + p(q')$ 恒成立（朝粗侧为正）。

     1. **信息必须反射。** 设 $\delta$ 可逆、$K_c < K_f$。固定初始记忆，粗侧来流恒为 $0$，则 $n$ 个粗拍内不同的反射序列 $(a'_1, \dots, a'_n)$ 至少有 $2^{(K_f - K_c)n} / \lvert Q\rvert$ 个；特别地，不存在反射与来流无关的可逆交界面。证明：$(a_1, \dots, a_n) \mapsto (q_n;\ a'_1, \dots, a'_n;\ c'_1, \dots, c'_n)$ 是单射（由末态与输出用 $\delta^{-1}$ 逐拍倒推），而 $(q_n; c'_1, \dots, c'_n)$ 至多 $\lvert Q\rvert\, 2^{K_c n}$ 种。
     2. **质量与法向动量：有限记忆不能兼得；加一个动量计数器即可；计数器的增长率恰是反射质量的两倍。**

        （i）$K_c < K_f$ 时，没有任何有限记忆的可逆交界面同时满足上面两条守恒式（对任何 $\mu > 0$、任何 $m$、$p$）。证明：两式相减得 $2\mu\lvert c\rvert + g(q) = 2\lvert a'\rvert + g(q')$，$g = m - p$。粗侧来流为 $0$ 时，$n$ 拍内反射粒子的总数恰是 $\bigl(g(q_0) - g(q_n)\bigr)/2 \le (\max g - \min g)/2$，与 $n$ 无关；总粒子数有界的反射序列只有 $n$ 的多项式那么多个，与第 1 条的指数下界矛盾。

        （ii）允许记忆里带一个取值无界的计数器 $r$ 时，三者可以兼得（$\mu$ 为整数时 $r \in \mathbb{Z}$，否则 $r \in \mathbb{Z} + \mu\mathbb{Z}$）：任取可逆、保质量的交界面 $\delta$（例如第 3 条的整块交换），令 $r' = r + (\lvert a\rvert - \mu\lvert c\rvert) - (-\lvert a'\rvert + \mu\lvert c'\rvert)$，取 $p = r$。新映射仍是双射：由像先用 $\delta^{-1}$ 还原 $(q, a, c)$，再由差值还原 $r$；质量式不变，动量式按定义成立。$r$ 记的是交界面吸收的法向动量。

        （iii）这个增长不可避免，且有确定的下界。设交界面可逆，同时满足两条守恒式，$n$ 拍内可达的记忆状态数为 $2^{o(n)}$，$m$ 在可达状态上的取值范围为 $o(n)$（（ii）的构造满足这两条），粗侧来流为 $0$，细侧来流各位独立、取 $1$ 的概率为 $\rho$。则

        $$
        \mathbb{E}\bigl[g(q_0) - g(q_n)\bigr] \;=\; 2\,\mathbb{E}\sum_{i \le n} \lvert a'_i\rvert \;\ge\; 2 K_f \bigl(1 - t^\ast(\rho)\bigr)\rho\, n - o(n),
        $$

        其中 $t^\ast(\rho)$ 是第 4 条的透射上界。等号一步是上面相减所得的恒等式（吸收的法向动量恰是反射质量的两倍）；不等号一步先由质量守恒对 $n$ 拍求和得 $\mathbb{E}\sum_{i \le n} \lvert a'_i\rvert = K_f n \rho\,(1 - t_n) + o(n)$，再用第 4 条的上界 $t_n \le t^\ast(\rho) + o(1)$（它的证明在这里的假设下原样成立：$\log_2\lvert Q\rvert$ 换成可达状态数的对数 $o(n)$，$\max m - \min m$ 换成 $o(n)$）。$\kappa\mu = 1$ 时，对每个 $0 < \rho < 1$ 有 $\Phi_\rho(1) = (\kappa - 1) H(\rho) < 0$，所以 $t^\ast(\rho) < 1$，下界为正：交界面每个粗拍至少吸收 $2 K_f (1 - t^\ast(\rho))\rho$ 的法向动量，即它必然受到压强；低密度下几乎全部来流被反射，这个量与 $2 K_f \rho$ 之比趋于 $1$。不等号一步只用双射、不用质量守恒时仍有较弱的下界 $\rho_{a'} \ge H^{-1}\bigl(H(\rho) - \kappa\bigr) - o(1)$（$\rho_{a'}$ 为反射位取 $1$ 的平均频率，$H^{-1}$ 取不超过 $1/2$ 的原像，$H(\rho) \le \kappa$ 时为 $0$）。
     3. **整块交换：保质量的可逆构造。** 取 $K_c = 1$、$\mu = K_f$（一个粗粒子等于一整块细粒子）。令 $\tau$ 把“$a$ 全 $1$、$c = 0$”与“$a$ 全 $0$、$c = 1$”对换，其余 $(a, c)$ 保持不动（即原样反射）；$\tau$ 是保质量的对合。交界面带一个粗拍的缓冲：记忆是上一拍的 $\tau(a, c)$，本拍把它送出，同时收下新的 $(a, c)$ 并对它施加 $\tau$；$m(q)$ 取缓冲里的质量。于是整体一粗拍的映射是双射，总质量（细粒子数，加 $\mu$ 乘粗粒子数，加缓冲里的质量）守恒。细侧来流各位独立、取 $1$ 的概率为 $\rho$、粗侧来流为 $0$ 时，透射的质量份额是 $K_f \rho^{K_f} / (K_f \rho) = \rho^{K_f - 1}$。在不带额外记忆的保质量可逆交界面里这已是最大值：$\mu = K_f$ 时，$c = 0$ 的来流要送出一个粗粒子，质量守恒迫使 $a$ 全 $1$。
     4. **熵—质量不等式与透射容量。** 设交界面可逆且质量守恒，粗侧来流为 $0$，细侧来流各位独立、取 $1$ 的概率为 $\rho$。记 $n$ 个粗拍内透射的质量份额为 $t_n = \mu\,\mathbb{E}\sum_i \lvert c'_i\rvert / (K_f n \rho)$，$H$ 为以 $2$ 为底的二元熵。则

        $$
        H(\rho) \;\le\; H\bigl((1 - t_n)\rho + \varepsilon_n\bigr) + \kappa\, H\!\left(\frac{t_n \rho}{\kappa\mu}\right) + \frac{\log_2 \lvert Q\rvert}{K_f\, n}, \qquad \lvert\varepsilon_n\rvert \le \frac{\max m - \min m}{K_f\, n}. \tag{38.48.5}
        $$

        证明：来流的熵是 $K_f n H(\rho)$；由单射，它不超过 $(q_n; a'; c')$ 的熵，后者不超过 $\log_2\lvert Q\rvert$ 加各输出位的熵之和，再由 $H$ 的凹性不超过 $K_f n H(\rho_{a'}) + K_c n H(\rho_{c'})$，其中 $\rho_{a'}$、$\rho_{c'}$ 是反射位与透射位取 $1$ 的平均频率；质量守恒对 $n$ 拍求和取期望给出 $\rho = \rho_{a'} + \kappa\mu\rho_{c'} - \varepsilon_n$，$\varepsilon_n = \mathbb{E}\bigl[m(q_0) - m(q_n)\bigr]/(K_f n)$，而 $\kappa\mu\rho_{c'} = t_n \rho$。

        令 $\Phi_\rho(t) = H\bigl((1 - t)\rho\bigr) + \kappa H\bigl(t\rho/(\kappa\mu)\bigr) - H(\rho)$（定义在 $0 \le t \le \min(1, \kappa\mu/\rho)$）。$\Phi_\rho$ 严格凹，$\Phi_\rho(0) = 0$，在 $0$ 处的导数为 $+\infty$，所以 $\{t : \Phi_\rho(t) \ge 0\}$ 是区间 $[0, t^\ast(\rho)]$，$t^\ast(\rho) > 0$，且 $\Phi_\rho$ 在 $(0, t^\ast(\rho))$ 内严格为正、在 $t^\ast(\rho)$ 右侧严格为负。于是：

        - **上界**（任何 $\mu > 0$）：任何有限记忆、可逆、保质量的交界面，长期透射份额 $\limsup_n t_n \le t^\ast(\rho)$。
        - **可达**（$\mu$ 为有理数）：对每个 $\eta > 0$ 存在这样的交界面，长期透射份额不小于 $t^\ast(\rho) - \eta$。构造：把 $n$ 个粗拍的来流 $(a_{1..n}, c_{1..n})$ 当作一个字。对每个质量值 $M$，等质量集 $L_M = \{(x, y) : \lvert x\rvert + \mu\lvert y\rvert = M\}$ 上取一个置换，把其中 $y = 0$ 的字送到 $L_M$ 里粗粒子数最多的那些字上；各 $L_M$ 上的置换合成保质量的双射 $\pi$。交界面的记忆是拍号、上一个字的 $\pi$ 像里尚未送出的部分、本字已收下的部分；每拍送出一格、收下一格，字满的那一拍施加 $\pi$；初始缓冲取全 $0$。按拍号分片看，普通的一拍只是重排位，字满的一拍因 $\pi$ 是双射也是双射，所以每拍的映射是双射，$\lvert Q\rvert = n\, 2^{(K_f + K_c)n}$；$m(q)$ 取记忆里的质量。第 3 条是 $n = 1$ 的情形。计数：取 $t = t^\ast(\rho) - \eta$，则 $\Phi_\rho(t) > 0$，由连续性对接近 $\rho$ 的 $\rho'$ 也有 $\Phi_{\rho'}(t) > 0$；质量 $M = K_f n \rho'$ 的来流字有 $2^{K_f n H(\rho') + o(n)}$ 个，而 $L_M$ 里粗粒子数为 $j \approx tM/\mu$ 的字有 $2^{K_f n (H(\rho') + \Phi_{\rho'}(t)) + o(n)}$ 个，指数地多于前者（$\mu = p/r$ 时 $j$ 取 $r$ 的倍数，不影响指数）；所以每个来流字得到的粗粒子数至少是 $tM/\mu - O(1)$，再用来流质量的集中性。
        - **$\mu$ 为无理数时容量为 $0$**：对 $n$ 拍求和得 $A - \mu C = m(q_n) - m(q_0)$，$A$ 为净吸收的细粒子数、$C = \sum_i \lvert c'_i\rvert$，都是整数；右端只取有限多个值，而 $\mu$ 无理时每个值至多对应一组整数 $(A, C)$，所以 $C$ 至多取 $\lvert Q\rvert^2$ 个值，净透射有界，$t_n \to 0$。

        所以 $\mu$ 为有理数时 $t^\ast(\rho)$ 恰是有限记忆、可逆、保质量交界面的透射容量。它的两个显式估计（$\rho \le 1/2$）：

        $$
        t^\ast(\rho) \;\le\; \frac{e\,\kappa\mu\,\rho^{\mu - 1}}{(1 - \rho)^{\mu}}, \qquad \text{且 } \kappa\mu = 1 \text{ 时 } \lim_{\rho \to 0} \frac{t^\ast(\rho)}{\rho^{\mu - 1}} = e .
        $$

        上界的证明：$H$ 凹，$H(\rho) - H\bigl((1 - t)\rho\bigr) \ge t\rho \log_2\frac{1 - \rho}{\rho}$；又 $H(y) \le y \log_2(e/y)$。代入 $\Phi_\rho(t) \ge 0$ 并约去 $t\rho$ 即得。极限由两端同阶展开得到。于是 $\mu = K_f$、$K_c = 1$ 时，第 3 条的整块交换（份额 $\rho^{K_f - 1}$）与容量至多差因子 $e/(1 - \rho)^{K_f}$，低密度下恰差因子 $e$：低密度下多拍合并编码最多把透射提高到 $e$ 倍。$\mu = 1$（粗粒子与细粒子等重）时容量在低密度下趋于方程 $h(t) = t \log_2(1/\kappa)$ 的正根（$h$ 为二元熵），$\kappa = 1/2, 1/4, 1/8$ 时约为 `0.773`、`0.5`、`0.289`；$K_c = 1$ 时不带记忆的最优交界面在低密度下只到 $\kappa$。
     5. **平衡时两侧的密度由一条式子联系；可逆的粗化不省位。** 取一个有限的闭系统：细区、粗区各自封闭（例如远端是硬墙），只经交界面相连；交界面读入的 $c$ 与写出的 $c'$ 是粗区的通道，计入粗区的粒子数 $N_c$；细侧气体、粗侧气体与交界面各自都是保质量的双射。记总质量为 $\mathrm{Mass}(s) = N_f + \mu N_c + m(q)$。对任何 $z > 0$，权重正比于 $z^{\mathrm{Mass}(s)}$ 的测度在整体一粗拍的映射下不变（保质量的双射保持每个等质量集上的均匀测度；记忆无限时还需 $\sum_q z^{m(q)} < \infty$，第 2 条（ii）的计数器不带质量，这个和发散，本条不适用于它）；在这个测度下各通道独立，细侧每个通道被占据的概率是 $\rho_f = z/(1+z)$，粗侧是 $\rho_c = z^\mu/(1+z^\mu)$，即

        $$
        \frac{\rho_c}{1 - \rho_c} \;=\; \left(\frac{\rho_f}{1 - \rho_f}\right)^{\mu}. \tag{38.48.6}
        $$

        反过来：若某个乘积测度（细侧各通道以概率 $\rho_f$、粗侧各通道以概率 $\rho_c$ 独立被占据，记忆服从某个分布 $\pi$，三者独立，$0 < \rho_f, \rho_c < 1$）在整体映射下不变，而式（38.48.6）不成立，则交界面在 $\pi$ 的支集上把粗粒子数单独守恒：存在支集上的函数 $h$ 使每次转移满足 $\lvert c\rvert + h(q) = \lvert c'\rvert + h(q')$（于是细侧的质量加上 $m - \mu h$ 也单独守恒）；记忆有限、初始记忆在支集内时，任意来流下 $n$ 拍内净透射的粗粒子数的绝对值不超过 $\max h - \min h$，与 $n$ 无关。证明：令 $z = \rho_f/(1-\rho_f)$、$w = \rho_c/(1-\rho_c)$、$u = w z^{-\mu} \ne 1$。测度的权重是 $\pi(q)\, z^{N_f} w^{N_c} = \pi(q)\, z^{-m(q)}\, z^{\mathrm{Mass}}\, u^{N_c}$；映射是保质量的双射，不变性给出 $\pi(q) z^{-m(q)} u^{N_c}$ 逐状态不变；一拍之内 $N_c$ 的变化是 $\lvert c'\rvert - \lvert c\rvert$，而支集上每个 $(q, a, c)$ 的组合都出现，所以每次转移满足 $\pi(q) z^{-m(q)} u^{\lvert c\rvert} = \pi(q') z^{-m(q')} u^{\lvert c'\rvert}$（特别地支集在转移下封闭），取 $h = \log_u\bigl(\pi z^{-m}\bigr)$。

        所以凡是确有质量交换（净透射无界）的有限记忆、可逆、保质量交界面，它的每个不变的独立占据测度都满足式（38.48.6）。这里只断言不变测度的形状；系统从给定初态是否趋向它，取决于两侧气体的混合性，本条不作断言。$\mu > 1$ 时，$\rho_c = \rho_f$ 只在 $\rho_f \in \{0, 1/2, 1\}$ 成立；$\rho_f < 1/2$ 时粗侧的占据概率被压低，例如 $\rho_f = 1/4$ 时 $\mu = 2, 4, 8$ 给出 $\rho_c = 1/10$、$1/82$、$1/6562$；$\rho_f > 1/2$ 时反过来。两侧每格的通道数相同时，两侧单位体积的质量密度相等要求 $\mu z^{\mu - 1}(1 + z) = 2^d(1 + z^\mu)$，至多在孤立的密度上成立（$\mu = 2^d$ 时只有 $z = 1$）。第 3 条的整块交换可以直接验证：细到粗的速率 $\rho_f^{K_f}(1 - \rho_c)$ 与粗到细的速率 $\rho_c (1 - \rho_f)^{K_f}$ 相等正是式（38.48.6）。

        **可逆的粗化不省位。** 上面的论证不依赖粗胞的具体编码。设质量都取非负整数（以细粒子为单位），且两侧都有质量为 $0$ 的状态。一个细胞的状态集按质量计数的生成函数为 $G_f(z) = \sum_k f_k z^k$（$f_k$ 为质量为 $k$ 的状态数，$f_0 > 0$；$b$ 个一位通道时 $G_f = (1+z)^b$），一个粗胞的为 $G_c(z) = \sum_k g_k z^k$（$g_0 > 0$，编码任意，例如每个通道存一个多位的粒子数），一个粗胞占 $2^d$ 个细胞的体积，整体一粗拍的映射是保质量的双射。则对每个 $z > 0$，权重 $z^{\mathrm{Mass}}$ 的测度不变，各胞独立，细胞与粗胞的平均质量分别是 $z G_f'(z)/G_f(z)$ 与 $z G_c'(z)/G_c(z)$。于是：两侧单位体积的平均质量对一个区间里的每个 $z$ 都相等，当且仅当

        $$
        \frac{g_k}{g_0} \;=\; \frac{[z^k]\, G_f(z)^{2^d}}{f_0^{\,2^d}} \quad \text{对每个 } k \text{ 成立},
        $$

        即 $G_c = C \cdot G_f^{\,2^d}$，$C = g_0 / f_0^{\,2^d}$。证明：相等即 $\frac{d}{dz}\log G_c = 2^d \frac{d}{dz} \log G_f$ 在区间上成立，积分并用多项式的恒等性；反向直接计算。所以能压缩的只有与质量无关的简并（例如每个细胞带一个无质量的内部位：$G_f = 2(1+z)^2$、$d = 1$ 时粗胞取 $G_c = (1+z)^4$，状态数从 $64$ 降到 $16$ 而两侧密度处处相等）。两侧各只有一个空状态时 $C = 1$：粗胞在每个质量上的状态数都恰好等于它所代替的 $2^d$ 个细胞合起来的状态数，位数一位也不少；任何别的编码（状态更少或更多）下，$z G_c'/G_c - 2^d z G_f'/G_f$ 是不恒为零的有理函数，两侧的平衡质量密度至多在有限个 $z$ 上相等。例（$b = 2$、$d = 1$，$G_f^2 = (1+z)^4$，`16` 个状态）：$G_c = (1+z^2)^2$（`4` 个状态）与 $(1+z+z^2)^2$（`9` 个）都只在 $z = 1$ 相等；$(1+z^2)^3$（`8` 个）只在 $z = (\sqrt{17}-3)/2$ 相等。所以“可逆、质量守恒、单一空状态下存储减少、各密度下两侧平衡密度一致”四者不能兼得。
     6. **两侧都有来流：熵产生恒等式、方向律、双向输运容量与受力。** 交界面可逆且质量守恒，记忆有限。细侧来流 $a_i$ 各位独立、取 $1$ 的概率为 $\rho_f$；粗侧来流 $c_i$ 各位独立、取 $1$ 的概率为 $\rho_c$；$0 < \rho_f, \rho_c < 1$；各拍的来流相互独立，且与初始记忆 $q_0$ 独立。$\ln$ 为自然对数，以自然对数计的熵记作 $\mathsf{H}$。记 $z_f = \rho_f/(1-\rho_f)$、$w_c = \rho_c/(1-\rho_c)$，

        $$
        \Delta \;=\; \ln z_f - \frac{1}{\mu}\ln w_c
        $$

        （$\Delta = 0$ 恰是式（38.48.6））。$n$ 个粗拍内由细侧净流入交界面的质量的平均速率记作

        $$
        J_n \;=\; \frac{1}{n}\,\mathbb{E}\sum_{i \le n}\bigl(\lvert a_i\rvert - \lvert a'_i\rvert\bigr)
        \;=\; \frac{\mu}{n}\,\mathbb{E}\sum_{i \le n}\bigl(\lvert c'_i\rvert - \lvert c_i\rvert\bigr) + \frac{\mathbb{E}\,m(q_n) - \mathbb{E}\,m(q_0)}{n}.
        $$

        记 $O_n = (a'_{1..n}; c'_{1..n})$ 为前 $n$ 拍的出流，$P_{O_n}$ 为它的分布；$G^{\otimes n}$ 为 $n$ 拍来流 $(a_{1..n}; c_{1..n})$ 的分布（各位独立），把它看成同一个集合 $\{0,1\}^{(K_f + K_c)n}$ 上的分布。$D(\cdot \Vert \cdot)$ 为相对熵（自然对数）。

        **熵产生恒等式、方向律与逆流上限**（任何 $\mu > 0$）。对每个 $n \ge 1$，

        $$
        n\, J_n\, \Delta \;=\; D\bigl(P_{O_n} \,\Vert\, G^{\otimes n}\bigr) + \mathsf{H}(q_0) - \mathsf{H}(q_n \mid O_n) - \frac{\ln w_c}{\mu}\bigl(\mathbb{E}\,m(q_n) - \mathbb{E}\,m(q_0)\bigr). \tag{38.48.7}
        $$

        即：净流乘 $\Delta$（熵产生）等于出流相对于来流分布的相对熵，再加一个与 $n$ 无关的有界项。由 $D \ge 0$、$\mathsf{H}(q_0) \ge 0$ 与 $\mathsf{H}(q_n \mid O_n) \le \ln\lvert Q\rvert$：

        $$
        n\, J_n\, \Delta \;\ge\; -\bigl(\ln\lvert Q\rvert - \mathsf{H}(q_0)\bigr) - \frac{\ln w_c}{\mu}\bigl(\mathbb{E}\,m(q_n) - \mathbb{E}\,m(q_0)\bigr) \;\ge\; -\Bigl(\ln\lvert Q\rvert + \tfrac{\lvert\ln w_c\rvert}{\mu}\,(\max m - \min m)\Bigr) =: -C .
        $$

        （$\lvert Q\rvert$ 也可换成 $n$ 拍内可达的记忆状态数。）所以：

        - **方向律**：净流只能顺着 $\Delta$ 的符号，$\liminf_n J_n \Delta \ge 0$。
        - **逆流上限**：对每个 $n$，逆着 $\Delta$ 的期望净搬运量 $-\operatorname{sgn}(\Delta)\, n J_n$ 不超过 $C/\lvert\Delta\rvert$，与 $n$ 无关（这是期望值的界；单条样本路径上的逆流可以更大）；$m$ 为常数时，每一位记忆至多贡献 $\ln 2/\lvert\Delta\rvert$ 的期望逆流净质量。
        - **平衡时出流与来流不可区分**：$\Delta = 0$ 时式（38.48.7）给出 $D\bigl(P_{O_n} \Vert G^{\otimes n}\bigr) \le C$ 对一切 $n$ 成立。记 $D_i$ 为第 $i$ 拍出流的分布相对于一拍来流分布的相对熵，则 $\sum_{i \le n} D_i \le D\bigl(P_{O_n} \Vert G^{\otimes n}\bigr) \le C$（参照分布是乘积分布时相对熵对分量超可加），所以 $D_i \to 0$；由 Pinsker 不等式与柯西不等式，$\lvert J_n\rvert \le K_f\sqrt{C/(2n)}$。也就是说，两侧来流满足式（38.48.6）时，任何有限记忆、可逆、保质量的交界面的长期净流都是 $0$，而且逐拍的出流分布趋于来流分布；有限记忆时 $n J_n$ 实际有界（有限马尔可夫链的累计回报等于 $n$ 乘长期平均再加有界项）。有限 $n$ 时出流分布一般不等于来流分布，例如细侧延迟线 $\delta(q, a, c) = (a;\, q, c)$ 从 $q_0 = 1^{K_f}$ 出发，第 $1$ 拍的出流恒为 $1^{K_f}$。这与第 5 条互补：第 5 条讲闭系统的不变乘积测度，这里讲开放系统、两侧来流独立的情形，两者互不蕴含。
        - **偏离平衡时**：$\Delta \ne 0$ 时（有限记忆下长期净流 $J = \lim J_n$ 总存在），$\tfrac{1}{n} D\bigl(P_{O_n} \Vert G^{\otimes n}\bigr) \to J\Delta$：出流相对于来流分布的相对熵率恰是熵产生率。

        证明：$(q_0; a_{1..n}; c_{1..n}) \mapsto (q_n; O_n)$ 是双射，来流与 $q_0$ 独立，所以 $\mathsf{H}(q_0) + n\mathsf{H}_{\mathrm{in}} = \mathsf{H}(q_n; O_n) = \mathsf{H}(O_n) + \mathsf{H}(q_n \mid O_n)$，其中 $\mathsf{H}_{\mathrm{in}}$ 是一拍来流的熵。来流分布是 $G(a, c) = (1-\rho_f)^{K_f}(1-\rho_c)^{K_c}\, z_f^{\lvert a\rvert}\, w_c^{\lvert c\rvert}$，所以对 $\{0,1\}^{(K_f+K_c)n}$ 上的任何分布 $P'$，交叉熵 $-\mathbb{E}_{P'}\ln G^{\otimes n}$ 等于 $n\mathsf{H}_{\mathrm{in}}$ 加上 $\ln z_f \sum_i \mathbb{E}(\lvert a_i\rvert - \lvert a'_i\rvert) + \ln w_c \sum_i \mathbb{E}(\lvert c_i\rvert - \lvert c'_i\rvert)$，其中 $\lvert a_i\rvert$、$\lvert c_i\rvert$ 的期望按来流分布、$\lvert a'_i\rvert$、$\lvert c'_i\rvert$ 的期望按 $P'$ 取。取 $P' = P_{O_n}$，第一个和是 $n J_n$，第二个和是 $-\bigl(n J_n - \mathbb{E}m(q_n) + \mathbb{E}m(q_0)\bigr)/\mu$。于是 $D(P_{O_n} \Vert G^{\otimes n}) = -\mathsf{H}(O_n) - \mathbb{E}\ln G^{\otimes n}(O_n) = n J_n \Delta + \tfrac{\ln w_c}{\mu}(\mathbb{E}m(q_n) - \mathbb{E}m(q_0)) - \mathsf{H}(q_0) + \mathsf{H}(q_n \mid O_n)$，移项即式（38.48.7）。

        **双向输运容量。** 令

        $$
        \Psi(j) \;=\; K_f\Bigl[H\bigl(\rho_f - \tfrac{j}{K_f}\bigr) - H(\rho_f)\Bigr] + K_c\Bigl[H\bigl(\rho_c + \tfrac{j}{\mu K_c}\bigr) - H(\rho_c)\Bigr],
        $$

        定义在使两个自变量都落在 $[0,1]$ 的闭区间 $I$ 上。$\Psi$ 严格凹，$\Psi(0) = 0$，$\Psi'(0) = \Delta/\ln 2$。于是 $\{j \in I : \Psi(j) \ge 0\}$ 是以 $0$ 为一个端点的闭区间，另一个端点记作 $J^\ast = J^\ast(\rho_f, \rho_c)$，与 $\Delta$ 同号（$\Delta = 0$ 时 $J^\ast = 0$）。$J^\ast$ 是 $\Psi$ 在 $I$ 内的非零根；若 $\Psi$ 在 $I$ 的那一端仍 $\ge 0$，则 $J^\ast$ 取该端点。例：$K_f = 2$、$K_c = 1$、$\mu = 2$、$(\rho_f, \rho_c) = (1/10, 1/2)$ 时 $\Psi(-1) > 0$，$J^\ast = -\mu K_c \rho_c = -1$，粗侧来流全部透射。

        - **上界**（任何 $\mu > 0$）：$J_n$ 的每个极限点 $J$ 都在 $I$ 内且 $\Psi(J) \ge 0$，即落在 $0$ 与 $J^\ast$ 之间。证明：由上面证明里的双射，$n\mathsf{H}_{\mathrm{in}} \le \ln\lvert Q\rvert + \mathsf{H}(O_n)$；再用 $H$ 的凹性把输出位的熵之和放大为 $n K_f H(\rho_{a'}) + n K_c H(\rho_{c'})$（以 $2$ 为底），其中 $\rho_{a'} = \rho_f - J_n/K_f$、$\rho_{c'} = \rho_c + (J_n - \varepsilon_n)/(\mu K_c)$、$\varepsilon_n = \bigl(\mathbb{E}m(q_n) - \mathbb{E}m(q_0)\bigr)/n$、$\lvert\varepsilon_n\rvert \le (\max m - \min m)/n$；得 $K_f\bigl[H(\rho_f - J_n/K_f) - H(\rho_f)\bigr] + K_c\bigl[H\bigl(\rho_c + (J_n - \varepsilon_n)/(\mu K_c)\bigr) - H(\rho_c)\bigr] \ge -\log_2\lvert Q\rvert/n$。由 $H$ 在 $[0,1]$ 上一致连续、$\varepsilon_n \to 0$ 即得。
        - **可达**（$\mu$ 为有理数）：对每个严格介于 $0$ 与 $J^\ast$ 之间的 $j$ 和每个 $\eta > 0$，存在有限记忆、可逆、保质量的交界面，长期净流与 $j$ 相差不超过 $\eta$；特别地净流可以任意接近 $J^\ast$。构造与第 4 条相同（$n$ 拍合成一个字，在每个等质量集 $L_M$ 上取置换，带缓冲逐拍收发），置换改为把“典型来流字”（细侧 $1$ 的个数在 $K_f n \rho_f \pm n^{2/3}$ 内、粗侧 $1$ 的个数 $Y$ 在 $K_c n\rho_c \pm n^{2/3}$ 内）单射地送进同一等质量集里粗粒子数恰为某个 $Y_t$ 的字，$Y_t$ 取在 $K_c n \rho_c + j n/\mu$ 的 $n^{2/3}$ 邻域内（$\Delta > 0$、$0 < j < J^\ast$ 的情形；$\Delta < 0$ 对称）。记 $N(M, Y) = \binom{K_f n}{M - \mu Y}\binom{K_c n}{Y}$。典型来流字在 $L_M$ 中的个数 $A_M \le (2n^{2/3}+1)\max_Y N(M, Y)$（$Y$ 取典型范围），目标字的个数 $B_M = N(M, Y_t)$，所以 $\log_2(B_M/A_M) \ge n\Psi(j) - O(n^{2/3}\log n)$，$n$ 充分大时 $B_M \ge A_M$；$\mu = p/r$ 时 $Y_t$ 取与典型 $Y$ 模 $r$ 同余的值，指数不变。从典型字集合到目标字集合的任何单射都能延拓成 $L_M$ 上的置换（两边补集的大小相等）。典型字净得的粗粒子数 $Y_t - Y$ 与 $jn/\mu$ 相差不超过 $2n^{2/3}$，即每拍细侧净流与 $j$ 相差不超过 $2\mu n^{-1/3}$。非典型字的概率不超过 $2\exp(-2n^{1/3}/K_f) + 2\exp(-2n^{1/3}/K_c)$（Hoeffding），每个字的净流绝对值不超过 $\max(K_f, \mu K_c)\,n$，贡献趋于 $0$。第一个字的 $n$ 拍送出的是初始缓冲，在长时间 $T$ 的平均里只贡献 $O(n/T)$。
        - **$\mu$ 为无理数**：同第 4 条，净透射的粗粒子数有界，$J_n \to 0$。
        - 取 $\rho_c = 0$ 时 $\Psi(K_f \rho t) = K_f \Phi_\rho(t)$（$\rho = \rho_f$），$J^\ast = K_f \rho\, t^\ast(\rho)$：第 4 条是这里的单侧情形。

        **平衡附近：电导上界与整块交换的精确流量。** 在 $j = 0$ 处展开，

        $$
        \Psi(j) = \frac{1}{\ln 2}\Bigl(j\Delta - \frac{j^2}{2 G_0}\Bigr) + O(j^3), \qquad
        \frac{1}{G_0} = \frac{1}{K_f\, \rho_f (1-\rho_f)} + \frac{1}{\mu^2 K_c\, \rho_c (1-\rho_c)},
        $$

        所以 $\lim_{\Delta \to 0} J^\ast/\Delta = 2 G_0$（$G_0$ 取平衡点的值）。于是对任何固定的有限记忆、可逆、保质量交界面，$\limsup_{\Delta \to 0} J/\Delta \le 2G_0$。有限 $\Delta$ 时界是 $J^\ast/\Delta$，它可以大于 $2G_0$。$\mu$ 为有理数时，对每个 $\Delta \ne 0$ 都存在交界面使 $J/\Delta$ 不小于 $J^\ast/\Delta - \eta$；单台交界面的线性响应电导能否任意接近 $2G_0$，这里不作断言。检验：$K_f = K_c = \mu = 1$（两侧同一种格子）时全透射 $a \leftrightarrow c$ 的净流 $\rho_f - \rho_c$ 满足 $\Psi(\rho_f - \rho_c) = 0$，恰取到 $J^\ast$。

        第 3 条的整块交换（$K_c = 1$、$\mu = K_f = K$）在这里的来流下，从第 $2$ 拍起每拍的期望净流精确等于（第 $1$ 拍送出的是缓冲初态；长期平均与缓冲初态无关）

        $$
        J_{\mathrm{swap}} \;=\; K\bigl[\rho_f^{K}(1-\rho_c) - \rho_c(1-\rho_f)^{K}\bigr] \;=\; K\,(1-\rho_f)^{K}(1-\rho_c)\,\bigl(z_f^{K} - w_c\bigr),
        $$

        与 $\Delta$ 同号；它在平衡附近的电导是 $G_{\mathrm{swap}} = K^2 \rho_f^{K}(1-\rho_c)$（取平衡点的值）。上界与它之比

        $$
        \frac{2G_0}{G_{\mathrm{swap}}} \;=\; \frac{2}{\dfrac{K z^{K-1}}{(1+z)^{K-2}(1+z^K)} + \dfrac{1+z^K}{(1+z)^K}}, \qquad z = z_f .
        $$

        $K \ge 2$ 时，比值在低密度（$z \to 0$）趋于 $2$：$K = 2$ 时从下方趋近（约为 $2(1 - 4z^2)$），$K \ge 3$ 时从上方趋近（约为 $2(1 + Kz)$）；在半满（$z = 1$）处比值等于 $2^K/(K+1)$。所以在平衡附近、密度趋于 $0$ 的极限下，多拍合并编码至多能把整块交换的电导提高到约 $2$ 倍（对比第 4 条单侧、远离平衡时的因子 $e$）；有限密度下上界允许的倍数更大，例如 $K = 3$、$z = 0.1$ 时是 $2.57$ 倍；半满时它随 $K$ 指数增长（最大值不一定在半满处，例如 $K = 4$ 时 $z = 1/2$ 处是 $4.77$，$z = 1$ 处是 $3.20$）。

        **多个守恒量（切向动量、能量）。** 设交界面除质量外还守恒若干可加量，统一写成向量：$X_f : \{\text{细侧一拍的来流状态}\} \to \mathbb{R}^{\ell}$、$X_c$ 同理；存在把细侧一拍的出流状态对应到来流状态的双射 $\sigma$ 使出流的取值 $X_f^{\mathrm{out}} = X_f \circ \sigma$，粗侧同理（质量、切向动量、能量如此；法向动量不如此，见下一段）；存在 $m : Q \to \mathbb{R}^{\ell}$ 使 $X_f(a) + X_c(c) + m(q) = X_f^{\mathrm{out}}(a') + X_c^{\mathrm{out}}(c') + m(q')$。来流取广义吉布斯分布：$P_f(a) \propto e^{\theta^f \cdot X_f(a)}$、$P_c(c) \propto e^{\theta^c \cdot X_c(c)}$，各拍独立、两侧独立、与 $q_0$ 独立。记 $J_n \in \mathbb{R}^{\ell}$ 为由细侧净流入交界面的各量的平均速率。则

        $$
        n\,(\theta^f - \theta^c)\cdot J_n \;=\; D\bigl(P_{O_n} \Vert G^{\otimes n}\bigr) + \mathsf{H}(q_0) - \mathsf{H}(q_n \mid O_n) - \theta^c\cdot\bigl(\mathbb{E}\,m(q_n) - \mathbb{E}\,m(q_0)\bigr)
        \;\ge\; -\Bigl(\ln\lvert Q\rvert + \sum_k \lvert\theta^c_k\rvert\,(\max m_k - \min m_k)\Bigr).
        $$

        证明与式（38.48.7）的证明逐字相同（把 $\ln z_f \lvert a\rvert$ 换成 $\theta^f \cdot X_f(a)$，$\ln w_c \lvert c\rvert$ 换成 $\theta^c \cdot X_c(c)$，出流按 $\sigma$ 对应到来流状态）。于是 $\liminf_n (\theta^f - \theta^c)\cdot J_n \ge 0$（熵产生非负）；$\theta^f = \theta^c$ 时，同上面平衡时的论证，出流相对于来流分布的相对熵对 $n$ 一致有界，各量的净流 $\lvert J_{n,k}\rvert \le \operatorname{osc}(X_{f,k})\sqrt{C/(2n)}$（$C$ 为上式右端括号内的量），长期净流都是 $0$。质量的情形是 $\ell = 1$、$X_f = \lvert a\rvert$、$X_c = \mu\lvert c\rvert$、$\theta^f = \ln z_f$、$\theta^c = \ln w_c/\mu$。

        **受力：与净流的精确关系、平衡时的压强差、不受力的条件。** 交界面第 $i$ 拍吸收的法向动量（朝粗侧为正）是 $\Pi_i = \bigl(\lvert a_i\rvert - \mu\lvert c_i\rvert\bigr) - \bigl(-\lvert a'_i\rvert + \mu\lvert c'_i\rvert\bigr) = \lvert a_i\rvert + \lvert a'_i\rvert - \mu\bigl(\lvert c_i\rvert + \lvert c'_i\rvert\bigr)$（第 2 条（ii）的计数器每拍的增量）。记 $\Pi_n = \tfrac{1}{n}\mathbb{E}\sum_{i\le n}\Pi_i$。在本条开头的设定下，由质量守恒，

        $$
        \Pi_n \;=\; 2\bigl(K_f\rho_f - \mu K_c\rho_c\bigr) - 2 J_n + \frac{\mathbb{E}\,m(q_n) - \mathbb{E}\,m(q_0)}{n}. \tag{38.48.8}
        $$

        证明：$\mathbb{E}\sum\lvert a'_i\rvert = nK_f\rho_f - nJ_n$，$\mu\,\mathbb{E}\sum\lvert c'_i\rvert = n\mu K_c\rho_c + nJ_n - (\mathbb{E}m(q_n) - \mathbb{E}m(q_0))$，代入。于是：

        - **平衡时的压强差**：$\Delta = 0$ 时 $J_n \to 0$（见上面平衡时的论证），所以不论交界面怎样构造，它每个粗拍吸收的法向动量都趋于

          $$
          \Pi_{\mathrm{eq}} \;=\; 2\bigl(K_f\rho_f - \mu K_c\rho_c\bigr) \;=\; 2K_f\Bigl[\frac{z}{1+z} - \kappa\mu\,\frac{z^{\mu}}{1+z^{\mu}}\Bigr], \qquad z = z_f .
          $$

          $\kappa\mu = 1$（一个粗通道的满载质量等于它对着的细通道的满载质量之和，例如 $\mu = 2^d$）且 $\mu > 1$ 时，$\Pi_{\mathrm{eq}} = 2K_f (z - z^{\mu})/\bigl((1+z)(1+z^{\mu})\bigr)$：$z < 1$ 时为正，$z = 1$ 时为 $0$，$z > 1$ 时为负。即两侧处于质量交换的平衡时，两侧对交界面的压强一般不相等，交界面必须持续吸收法向动量；例：$K_f = 2$、$K_c = 1$、$\mu = 2$、$\rho_f = 1/4$（$\rho_c = 1/10$）时 $\Pi_{\mathrm{eq}} = 3/5$。第 2 条（iii）讲粗侧无来流（$\rho_c = 0$，它永远不是式（38.48.6）的平衡点）时受力的下界；这里两侧都有来流，处于质量交换的平衡时，受力有确定的值。
        - **受力的可达范围**：记 $J_{\mathrm{ff}} = K_f\rho_f - \mu K_c\rho_c$（两侧来流的质量流之差）。由双向输运容量的结论，长期净流 $J$ 落在 $0$ 与 $J^\ast$ 之间，所以长期平均受力 $\Pi = 2(J_{\mathrm{ff}} - J)$ 落在 $2J_{\mathrm{ff}}$ 与 $2(J_{\mathrm{ff}} - J^\ast)$ 之间；$\mu$ 为有理数时这个区间内部的每个值都可以任意逼近：取上面净流接近 $J^\ast$ 的分块编码，按字轮流使用它的置换与恒等置换（恒等置换即原样反射，$J = 0$、$\Pi = 2J_{\mathrm{ff}}$），两者的字数取有理比例，字号计数器放在记忆里，每拍仍是保质量的双射；长期净流取到 $0$ 与分块编码的净流之间的任意有理比例值。特别地，$\lvert\Pi\rvert$ 的下确界是 $J_{\mathrm{ff}}$ 到以 $0$、$J^\ast$ 为端点的闭区间的距离的 $2$ 倍。
        - **不受力的条件**：$\Pi = 0$ 即 $J = J_{\mathrm{ff}}$，这时每一侧的出流质量等于对侧的来流质量。它要求 $J_{\mathrm{ff}} \in I$ 且 $\Psi(J_{\mathrm{ff}}) \ge 0$。$J_{\mathrm{ff}} \in I$ 即 $\kappa\mu\rho_c \le 1$ 且 $\rho_f \le \kappa\mu$；这两个条件不成立时，使 $\Pi = 0$ 的出流频率落在 $[0,1]$ 之外，受力不可能为 $0$。它们成立时条件是

          $$
          K_f\bigl[H(\kappa\mu\rho_c) - H(\rho_f)\bigr] + K_c\bigl[H(\rho_f/(\kappa\mu)) - H(\rho_c)\bigr] \;\ge\; 0 ;
          $$

          $\kappa\mu = 1$ 时左端等于 $(K_f - K_c)\bigl(H(\rho_c) - H(\rho_f)\bigr)$，所以 $K_c < K_f$ 时条件是 $H(\rho_c) \ge H(\rho_f)$，即 $\lvert\rho_c - 1/2\rvert \le \lvert\rho_f - 1/2\rvert$：粗侧来流每位的熵不低于细侧。$\mu$ 为有理数且不等号严格成立时，存在受力任意小的交界面；不等号反向时，任何有限记忆、可逆、保质量的交界面的长期受力都不为 $0$：$\liminf_n \lvert\Pi_n\rvert \ge 2\operatorname{dist}\bigl(J_{\mathrm{ff}}, [0, J^\ast]\bigr) > 0$（$[0, J^\ast]$ 指以 $0$、$J^\ast$ 为端点的闭区间）。$\kappa\mu = 1$ 时的两个边界情形：$\rho_c = \rho_f$ 时 $J_{\mathrm{ff}} = 0$，两侧各自原样反射即不受力；$\rho_c = 1 - \rho_f$ 时 $J_{\mathrm{ff}} = J^\ast$。
     7. **交界面可以移动时：平衡偏向细格，逆压强差的移动要由质量流支付；位置随数据走的规范重编码没有反射。** 取 $L$ 个槽，每个槽是一个粗胞的体积（$2^d$ 个细胞）。按细格存时一个槽的状态集为 $S_F = S_f^{\,2^d}$，按质量计数的生成函数为 $\Phi(z) = G_f(z)^{2^d}$；按粗格存时为 $S_c$，生成函数为 $\Gamma(z) = G_c(z)$；记 $r(z) = \Phi(z)/\Gamma(z)$。总质量 $\mathrm{Mass}$ 是各槽质量之和加记忆的质量 $m(q)$，记忆集 $Q$ 有限。

        （i）**单个交界面：不变测度。** 槽 $1..x$ 按细格存、$x+1..L$ 按粗格存，$x \in \{0, \dots, L\}$ 可变，状态空间 $\Omega = \bigsqcup_x S_F^{\,x} \times S_c^{\,L-x} \times Q$。设整体一步映射 $U$ 是 $\Omega$ 上保质量的双射（气体与交界面一并计入，交界面怎样移动不限）。则对每个 $z > 0$，权重 $z^{\mathrm{Mass}}$ 的测度不变；在它之下，给定 $x$ 时各槽与记忆相互独立，且 $P(x) \propto r(z)^x$。若 $S_c$ 能保质量地单射进 $S_F$ 而不满射（即 $\Gamma$ 的每项系数不超过 $\Phi$ 的对应系数，至少一项严格小），则：对每个总质量 $M$，细槽数为 $x+1$ 的状态数不少于细槽数为 $x$ 的（$0 \le x < L$）；对每个 $z > 0$ 有 $r(z) > 1$，粗槽数 $L - x$ 服从截断几何分布，$P(L - x \ge k) \le r^{-k}$，$\mathbb{E}(L - x) \le 1/(r-1)$。单位通道、$\mu = 2^d$、每胞 $b$ 个通道时 $r = \bigl[(1+z)^{\mu}/(1+z^{\mu})\bigr]^b$，$r - 1 = b\mu z + O(z^2)$。证明：同第 5 条，保质量的双射保持每个等质量集上的均匀测度；$\Phi^{x+1}\Gamma^{L-x-1} - \Phi^{x}\Gamma^{L-x} = \Phi^{x}\Gamma^{L-x-1}(\Phi - \Gamma)$ 的系数非负。所以在每个密度下细格都占优，可逆的交界面不能偏向粗化，这是第 5 条“可逆的粗化不省位”的另一面。与第 5 条一样，这里只断言不变测度的形状，不断言趋向。

        （ii）**任意排布。** 每个槽各自可细可粗，状态空间为 $(S_F' \sqcup S_c)^L$（$S_F' \subseteq S_F$ 是允许按细格存的状态，生成函数为 $\tilde\Phi$），$U$ 是其上保质量的双射。则 $z^{\mathrm{Mass}}$ 测度不变，各槽独立，一个槽按粗格存的概率为 $\Gamma/(\Gamma + \tilde\Phi)$。$S_F' = S_F$ 时为 $1/(1+r)$；$S_F' = S_F \setminus E(S_c)$（$E : S_c \to S_F$ 为保质量的单射）时 $\tilde\Phi = \Phi - \Gamma$，概率为 $1/r$。

        （iii）**规范重编码。** 逐槽把落在 $E(S_c)$ 里的细块状态换成对应的粗胞状态、其余不动，得双射 $\mathrm{enc} : S_F^{\,L} \to \bigl(S_c \sqcup (S_F \setminus E(S_c))\bigr)^L$。任给细格上保质量的可逆动力学 $U_f$，$U' = \mathrm{enc} \circ U_f \circ \mathrm{enc}^{-1}$ 是混合格式上保质量的可逆动力学；$U_f$ 的半径为 $R$ 个细胞时，$U'$ 的半径为 $\lceil R/2 \rceil$ 个槽。$U_f$ 的每个守恒量拉回到混合格式上都逐状态守恒；$E$ 把每个速度为 $v$ 的粗粒子映成 $\mu$ 个速度都为 $v$ 的细粒子时（例如占据的粗通道对应它所对的 $\mu$ 个同向细通道全占据），按粗粒子的质量 $\mu$、动量 $\mu v$ 直接计算的质量与动量也逐状态守恒。这里没有 $U_f$ 本身之外的反射，也不需要动量计数器，交界面随数据移动。在 $z^{\mathrm{Mass}}$ 乘积测度下，按粗格存的槽占比为 $1/r(z)$，按粗格存的质量份额为 $\Gamma'(z)/\Phi'(z)$（撇号表示对 $z$ 求导）。单位通道、$\mu = 2^d$、每胞 $b$ 个通道时：前者为 $\bigl[(1+z^{\mu})/(1+z)^{\mu}\bigr]^b$，低密度下约为 $1 - b\mu z$，半满（$z = 1$）时为 $2^{-(\mu-1)b}$；但低密度下这些粗槽几乎都是空的，非空粗槽的占比约为 $b z^{\mu}$，质量份额约为 $z^{\mu - 1}$。$U_f$ 还守恒动量时，带动量逸度的测度同样不变，占比随之改变。代价在于什么也不节省：每个槽的字母表仍有 $\lvert S_F\rvert$ 个字母，粗槽也按细拍更新。所以第 1–6 条的反射与受力不是混合格式存储本身的代价，而是同时要求粗区以较小的字母表按粗拍自主运行、交界面位置固定时的代价；规范重编码把这些要求一起去掉了。就反射而言，关键在交界面前进得够不够快，不在它的位置是否随数据而定（第 8 条）。

        （iv）**双流不等式。** 在（i）的闭系统里取乘积初态：交界面在确定位置 $x_0$，细槽各自独立、权重正比于 $z_f^{\text{质量}}$，粗槽各自独立、权重正比于 $z_c^{\text{质量}}$，记忆服从 $\pi$，三者独立。记 $\Delta = \ln z_f - \ln z_c$（$z_c = w_c^{1/\mu}$，与第 6 条的 $\Delta$ 一致），$\Delta p = \ln\Phi(z_f) - \ln\Gamma(z_c)$（两相每槽的对数配分函数之差，即压强差乘槽体积），$M_f$、$M_c$ 为细槽、粗槽里的总质量，$\mathcal{J}_n = \mathbb{E}\bigl[M_f^{0} - M_f^{n}\bigr]$（$n$ 步内离开细相的质量，含随槽转换的质量），$\Delta m = \mathbb{E}\,m(q_n) - \mathbb{E}\,m(q_0)$，$X_n = x_n$，$p_n$ 为它的分布，$P_n(\cdot \mid x)$ 为给定 $x_n = x$ 时的条件分布，$\Pi_x$ 为“交界面在 $x$、记忆均匀、细槽取 $z_f$、粗槽取 $z_c$”的乘积分布，$u_Q$ 为 $Q$ 上的均匀分布。则对每个 $n \ge 1$，

        $$
        \mathcal{J}_n\,\Delta + \mathbb{E}[x_n - x_0]\,\Delta p \;=\; \sum_x p_n(x)\, D\bigl(P_n(\cdot \mid x) \,\Vert\, \Pi_x\bigr) - \mathsf{H}(X_n) - D(\pi \Vert u_Q) - \Delta m\,\ln z_c \;\ge\; -B_n ,
        $$

        $B_n = \mathsf{H}(X_n) + D(\pi \Vert u_Q) + \Delta m \ln z_c$。交界面每步至多移动一槽时，$B_n \le \ln\min(L+1, 2n+1) + \ln\lvert Q\rvert + \lvert\ln z_c\rvert(\max m - \min m)$。证明：双射保持香农熵，$\mathsf{H}(P_n) = \mathsf{H}(P_0) = \mathsf{H}(\pi) + x_0\ln\Phi(z_f) - \mathbb{E}M_f^{0}\ln z_f + (L - x_0)\ln\Gamma(z_c) - \mathbb{E}M_c^{0}\ln z_c$；另一面 $\mathsf{H}(P_n) = \mathsf{H}(X_n) + \sum_x p_n(x)\,\mathsf{H}(P_n(\cdot \mid x))$，而 $\mathsf{H}(P_n(\cdot \mid x)) = -\mathbb{E}[\ln\Pi_x \mid x] - D(P_n(\cdot \mid x) \Vert \Pi_x)$，$-\ln\Pi_x = \ln\lvert Q\rvert + x\ln\Phi(z_f) - M_f\ln z_f + (L - x)\ln\Gamma(z_c) - M_c\ln z_c$；质量守恒给出 $\mathbb{E}M_c^{n} - \mathbb{E}M_c^{0} = \mathcal{J}_n - \Delta m$，相减即得。于是：

        - **两侧化学势相等时，粗化的期望槽数有与 $n$、$L$ 无关的上界**（见第 9 条；那里取记忆为平衡分布，取别的分布时乘以两分布之比的最大值）。$r(z)$ 接近 $1$ 而 $n$ 不大时，下面的界可以更紧：$z_f = z_c = z$ 时 $\Delta = 0$、$\Delta p = \ln r(z)$；$r(z) > 1$ 时，$n$ 步内细区缩小的期望槽数 $\mathbb{E}[x_0 - x_n] \le B_n/\ln r(z)$；交界面每步至多移动一槽时，右端不超过 $\bigl(\ln(2n+1) + \ln\lvert Q\rvert + \lvert\ln z\rvert(\max m - \min m)\bigr)/\ln r(z)$。
        - **逆压强差的移动要由顺着 $\Delta$ 的质量流支付**：对每个 $n$，若交界面在 $n$ 步内逆着 $\Delta p$ 平均移动 $v_n = -\operatorname{sgn}(\Delta p)\,\mathbb{E}[x_n - x_0]$ 槽，且 $v_n\lvert\Delta p\rvert > B_n$，则 $\Delta \ne 0$，且 $\operatorname{sgn}(\Delta)\,\mathcal{J}_n \ge \bigl(v_n\lvert\Delta p\rvert - B_n\bigr)/\lvert\Delta\rvert > 0$；$\Delta = 0$ 时 $v_n \le B_n/\lvert\Delta p\rvert$。即期望熵产生“质量流乘化学势差加界面位移乘压强差”不小于 $-B_n$；$L$ 有限时 $\lvert x_n - x_0\rvert \le L$，所以这里只给有限 $n$ 的形式。交界面不动时，它退化为闭系统里的方向律：$\mathcal{J}_n\Delta \ge -D(\pi \Vert u_Q) - \Delta m\ln z_c$。

     8. **交界面可以前进时：反射下界与速度的取舍（`手工推导` / `NUM`；窗口取法为 `MODEL`）。** 窗口取法：细槽含左、右行各 $K_f$ 位与静止或切向 $s_f$ 位，即 $\log_2\lvert S_F\rvert = 2K_f + s_f$；细侧气体只迁移，每粗拍走一槽；粗区自主，初态固定；交界面从 $x_0 = 0$ 起每拍不动或前进一槽，只在不动的拍向粗侧送出 $K_c$ 位；$a_i$、$a'_i$ 在固定面 $x = 0$ 处计。路径与来流无关时，不同的反射序列数 $N_n$ 满足

        $$
        N_n \;\ge\; 2^{(K_f - K_c)n - (2(K_f - K_c) + s_f)\,x_n} / \lvert Q\rvert .
        $$

        证明：取满足 $t + x_t \le n$ 的最后一个 $t$（和为 $n$，或为 $n - 1$ 且下一拍前进）。此刻在途的左行位都在第 $n$ 拍前离开；它们与右行位、静止位、记忆及粗侧收到的 $K_c(t - x_t)$ 位逐拍倒推出 $a_1, \dots, a_t$，所以 $N_n \lvert Q\rvert \ge 2^{(K_f - K_c)(t - x_t) - s_f x_t}$。路径随来流而变、位移总不超过 $\ell$ 时，按 $(t, x_t)$ 分类求几何和，以 $\ell$ 代 $x_n$ 后只再少 $1$ 位。于是以有理速度 $v \in [0, 1]$ 按固定时程前进时，最小反射率（$\tfrac1n\log_2 N_n$ 的下极限，位每拍）恰为

        $$
        r(v) \;=\; \max\Bigl\{0,\ \frac{(K_f - K_c)(1 - v) - s_f v}{1 + v}\Bigr\} .
        $$

        可达：$v = P/T$ 时每 $T$ 拍前进 $P$ 槽，上一周期收下的 $K_f(T - P)$ 位先填新细槽的 $s_f P$ 个静止位，再填送往粗侧的 $K_c(T - P)$ 位，余下的才左行；加一个方向位可补成双射。分母 $1 + v$ 来自反射面后退。所以来流任意、只进不退时，反射率能降到 $0$ 当且仅当 $v \ge (K_f - K_c)/(K_f - K_c + s_f)$；来流任意而位移有界时（即使可以后退）窗口的状态数有界，每拍仍须反射 $K_f - K_c$ 位，与第 1 条一致。细侧带碰撞时，数第 $n$ 拍的状态只得较弱的界：$x_n$ 的系数换成 $2K_f + s_f - K_c$。以上推导未形式化，不计入 Lean 验证。

        **来流受限或交界面后退时的最小反射率（`MODEL` / `手工推导` / `NUM`）。** 设来流只取自预先给定、对子词封闭的序列族，每拍增长率为 $h$ 位。交界面不动时，反射率对有限记忆的下确界为 $\max\{0, h - K_c\}$；例如 $K_f = 2$、$K_c = 1$ 时，$a' = (a_1, c)$、$c' = a_2$ 是双射，来流只取 $00$、$01$ 而 $c = 0$ 时反射恒为 $00$。来流族可在交界面给定后再选、只须对前缀封闭时，为 $\min\{h, K_f - K_c\}$。以速度 $v$ 前进时，把 $r(v)$ 中的 $K_f$ 换成 $h$ 即得下确界。再设来流任意而交界面可后退，新粗槽含左、右行各 $K_c$ 位与 $s_c$ 个静止位，初态已知。位移为 $o(n)$ 时，最小反射率仍是 $K_f - K_c$。从 $x = wn$ 起以有理速度 $w$ 后退、第 $n$ 拍到达 $x = 0$ 时，它是 $\max\{0,\ K_f - K_c - s_c w/(1+w)\}$，可行条件为 $2K_f w \le K_c(1+w) + s_c w$。对第 $n$ 拍位于 $x = 0$ 的一切路径取最优：$s_c < 2(K_f - K_c)$ 时得 $K_f - K_c - s_c K_c/(2K_f - s_c)$，$s_c \ge 2(K_f - K_c)$ 时得 $0$。若在途中计数，迁移的延迟会混入。以上推导未形式化，不计入 Lean 验证。

     9. **交界面位置的涨落与趋向（`手工推导` / `NUM`；敞开两端的取法为 `MODEL`）。** 记号同第 7 条，$r = r(z) > 1$。

        （i）**任何规则：粗化有与步数无关的上界。** $U$ 是有限集上的双射，某个幂为恒等，所以闭系统不趋向不变测度。给定 $x_0$，各槽与记忆独立，权重正比于 $z^{\text{质量}}$。不变测度下，“从 $x$ 到 $y$”用 $U^{\pm n}$ 各算一次，得 $P_n(x \to y) = r^{y-x}\,\bar P_n(y \to x)$（$\bar P$ 对应 $U^{-1}$）。求和，对一切 $n$ 与 $k \ge 1$：

        $$
        P(x_n \le x_0 - k) \le \frac{r^{-k}}{1 - r^{-1}}, \qquad \mathbb{E}\max(x_0 - x_n, 0) \le \frac{r}{(r-1)^2} .
        $$

        （ii）**敞开两端、无碰撞。** 每步注入独立平衡来流，用第 7 条执行记录的规则（$U$ 也可以是恒等，速率取决于规则）。每次检验的都是新的独立位，所以（位置，方向位）是马尔可夫链：细化必成功，粗化以概率 $1/r$ 成功，否则掉头。按首返 $x = L$ 得特征方程 $(\lambda^2 - 1)(\lambda^{2(L+1)} - r^{-(L+1)})/(\lambda^2 - r^{-1}) = 0$，除 $\pm 1$ 外模为 $r^{-1/2}$。每 $2(L+1)$ 步，位置分布到 $P(x) \propto r^x$ 的全变差距离恰乘以 $r^{-(L+1)}$；$r$ 固定时混合时间为 $L + O(1)$。

        （iii）**加条件镜面。** 约化失效；$L \ge 2$ 时有状态对任何来流都停在 $x = L$。以上推导未形式化，不计入 Lean 验证。

     `NUM`：

     - 整块交换（第 3 条）：在一维两速度格子气与二维 HPP 格子气上，细区、粗区与带一拍缓冲的整块交换拼成闭系统，对全部状态穷举，共 `14` 个系统：一维硬墙闭合到 $2^{23}$ 个状态、一维环形闭合到 $2^{24}$ 个、二维到 $2^{25}$ 个。每个系统的整体一粗拍映射都是双射，总质量逐状态守恒，单独实现的逆映射与之互逆。
     - 第 2 条（i）：$K_f = 2$、$K_c = 1$、$\lvert Q\rvert = 1$ 的全部 $8! = 40{,}320$ 个双射里，对某个 $\mu > 0$ 保质量的有 `40` 个，其中同时保法向动量的有 `0` 个；$\lvert Q\rvert = 2$ 时在 `45` 组 $(\mu, m)$ 取值下穷举了 `2,637,408` 个保质量的双射，同时保法向动量的有 `0` 个。
     - 第 4 条的上界：$K_f = 2$、$K_c = 1$、$\mu = 2$，$\lvert Q\rvert \le 4$ 的保质量可逆自动机全部穷举（$\lvert Q\rvert = 4$ 时 `75,873,252` 台），没有一台超过 $t^\ast(\rho)$；$\rho = 1/2$ 时 $\lvert Q\rvert = 1, 2, 3, 4$ 的最优份额依次是 `0.500`、`0.500`、`0.611`、`0.639`，$t^\ast(1/2) = 0.767$。
     - 第 4 条的可达：分块编码的份额 $t_n$ 由计数公式精确算出，随 $n$ 单调不降，始终不超过 $t^\ast$，$n = 1$ 时等于整块交换。$K_f = \mu = 2$、$\rho = 1/2$ 时 $t_n / t^\ast$ 在 $n = 32, 128, 512, 2048, 8192$ 依次是 `0.951`、`0.984`、`0.995`、`0.999`、`1.000`；$\rho = 1/16$ 时依次是 `0.500`、`0.671`、`0.847`、`0.937`、`0.978`。低密度、大 $K_f$ 时收敛所需的字长超出了计算范围（$K_f = \mu = 8$、$\rho = 1/8$ 时 $t^\ast \approx 3.8 \times 10^{-6}$，$n \le 8192$ 内比值停在 `0.368` 附近），这些情形只有上面的证明，没有数值佐证。
     - $t^\ast(\rho)/\rho^{K_f - 1}$ 在 $\rho = 10^{-6}$、$K_f = 2, 4, 8$ 时是 `2.71828`、`2.71829`、`2.71830`。
     - 第 5 条：一维两速度格子气、两端硬墙、整块交换（$K_f = 2$、$K_c = 1$、$\mu = 2$）的四个闭系统（$2^{15}$ 与 $2^{21}$ 个状态，纯迁移与加一个条件镜面两种）穷举：都是双射、逐状态保质量；等质量集上精确计数的平均占据数与组合公式逐项一致。把系统按比例放大（细区 $2k$ 格、粗区 $k$ 格，细侧占据概率约 $1/4$），粗侧占据概率相对式（38.48.6）的偏差在 $k = 1, 10, 100, 1000, 3000$ 时是 `−57%`、`−6.3%`、`−0.67%`、`−0.067%`、`−0.022%`，趋于 $1/10$。这四个小系统都不遍历：沿单条轨道的时间平均与等质量集上的平均不同（加条件镜面、总质量取一半时，各圈上粗侧占据的时间平均落在 `0.466` 到 `0.571` 之间，集平均是 `0.5`），与本条“不断言趋向”的写法一致。
     - 第 6 条的方向律与输运容量：$K_f = 2$、$K_c = 1$、$\mu = 2$，$\lvert Q\rvert = 1, 2$ 的保质量可逆自动机全部枚举（`8` 台与 `104,576` 台），$\lvert Q\rvert = 3$ 随机抽取 `1,000,000` 台，在 `49` 组 $(\rho_f, \rho_c)$ 上逐个初态精确计算长期净流：没有一台违反 $J\Delta \ge 0$，也没有一台超出 $J^\ast$；在三个 $\Delta = 0$ 的点上，$\lvert J\rvert$ 不超过 `7e-16`（浮点舍入）。$\lvert Q\rvert = 2$ 在每个点上的最优值都与 $\lvert Q\rvert = 1$ 相同；例如 $(\rho_f, \rho_c) = (1/2, 1/4)$ 时 $J/J^\ast = 0.735$，$\lvert Q\rvert = 3$ 的抽样最优为 `0.871`。式（38.48.7）给出的不等式在 $n = 1..20$ 全部成立，$nJ_n\Delta$ 与右端 $C$ 之比最低到 `−0.43`（$\lvert Q\rvert = 2$）与 `−0.51`（$\lvert Q\rvert = 3$）；去掉含 $m$ 的那一项后，$\lvert Q\rvert = 2$ 有 `77,504` 例违反。
     - 第 6 条的整块交换流量：整块交换（带一拍缓冲，$K = 2, 3, 4$，16 组密度）的马尔可夫链精确计算，从第 2 拍起与流量公式的偏差不超过 `4e-15`。$2G_0/G_{\mathrm{swap}}$ 在 $z = 10^{-3}$ 时，$K = 2, 3, 4, 8$ 依次为 `1.99999`、`2.00600`、`2.00801`、`2.01606`；在 $z = 1$ 时依次为 `1.333`、`2.000`、`3.200`、`28.444`，等于 $2^K/(K+1)$；$K = 3$、$z = 0.1$ 时为 `2.566`。
     - 第 6 条的可达：$K_f = \mu = 2$、$K_c = 1$ 的分块编码，按每个等质量集内最优重排的精确计数公式计算。$(\rho_f, \rho_c) = (1/2, 1/4)$ 时（$J^\ast = 0.3400$），$J^{(n)}/J^\ast$ 在 $n = 16, 64, 256, 1024, 2048$ 依次为 `0.967`、`0.991`、`0.998`、`0.9995`、`0.9997`；$(1/4, 1/2)$ 时（$J^\ast = -0.6588$）依次为 `0.967`、`0.991`、`0.998`、`0.9995`、`0.9997`。始终不超过 $J^\ast$；$n = 1$ 时等于不带记忆的最优值（`0.735`、`0.759`）。
     - 第 6 条的平衡附近：$\Delta = \pm 10^{-4}$ 时 $(J^\ast/\Delta)/(2G_0)$ 在 `0.9997` 与 `1.0003` 之间（$K = 2, 3, 4, 8$）。有限 $\Delta$ 时它可以远大于 1：$K = 4$、$\rho_f = 0.1$、$\Delta = 1$ 时为 `17.6`，整块交换本身的 $J/(2G_0\Delta)$ 为 `4.40`。
     - 第 6 条的恒等式与受力：$K_f = 2$、$K_c = 1$、$\mu = 2$，$\lvert Q\rvert = 1$ 的全部 `8` 台与 $\lvert Q\rvert = 2$ 的 `2,200` 台随机样本，在 `8` 组密度上（含三个 $\Delta = 0$ 的点）精确枚举全部来流序列。初始记忆取确定态与均匀分布，$n \le 5$（`2,000` 台）与 $n \le 6$（`200` 台）。式（38.48.7）两端之差不超过 `2e-10`，相对误差 `6e-12`；式（38.48.8）与按定义计算的受力之差不超过 `3e-11`。$\Delta = 0$ 时 $\sum_i D_i$ 与 $C$ 之比最大恰为 `1`，取在 $(\rho_f, \rho_c) = (1/2, 1/2)$、一位记忆、$n = 1$，所以界不能改进；$\lvert J_n\rvert$ 与 $K_f\sqrt{C/(2n)}$ 之比最大为 `0.468`。$\lvert Q\rvert \le 2$ 的全部 `104,584` 台自动机在 `49` 组密度上的长期受力，都满足 $\lvert\Pi\rvert \ge 2\operatorname{dist}(J_{\mathrm{ff}}, [0, J^\ast])$；在 $H(\rho_c) < H(\rho_f)$ 的点上最小为 `0.2`。$(\rho_f, \rho_c) = (1/4, 1/10)$ 时每一台的长期受力都是 `0.600` $= 3/5$。在 $H(\rho_c) > H(\rho_f)$ 的点上，分块编码与原样反射分时交替可以把受力压到 $0$：$(\rho_f, \rho_c) = (1/10, 0.85)$ 时，$n = 1, 16$ 的下确界为 `0.252`、`0.014`，$n = 64$ 起为 `0`；$(1/4, 1/2)$ 上一台无记忆交界面就恰好不受力。
     - 第 7 条：一维两速度格子气，细胞 $2$ 个单位通道（$G_f = (1+z)^2$，$\Phi = (1+z)^4$），粗胞 $2$ 个通道、$\mu = 2$（$\Gamma = (1+z^2)^2$），$E(c) = (c, c)$。可移动交界面带一个方向位：方向为粗化时，若交界面旁的细块落在 $E(S_c)$ 里就换成粗胞并前移一槽，否则掉头；方向为细化时把旁边的粗胞展开成细块并后移一槽，到头掉头。气体每步在细区走两个细拍、在粗区走一个粗拍，墙与交界面处反射。三个闭系统全部穷举：带条件镜面碰撞、$\lvert Q\rvert = 2$、$L = 5$（`2,795,520` 个状态）与 $L = 4$（`174,592` 个）；纯迁移、记忆含方向位、相位位和一个质量为 $1$ 并与交界面旁细胞交换粒子的缓冲位、$\lvert Q\rvert = 8$、$L = 4$（`698,368` 个）。整体一步映射都是双射，逐状态保质量，交界面每步至多移动一槽。各 $(x, M)$ 的状态数与 $[z^M]\,\Phi^x\Gamma^{L-x}$ 乘记忆的质量生成函数逐项一致（`138`、`95`、`95` 项），细槽数加一时状态数不减；$z = 1/4, 1, 3$ 时 $P(x)$ 与 $r^x$ 的最大偏差不超过 `2e-11`。双流恒等式：$8$ 组 $(z_f, z_c)$、全部 $x_0$、$3$ 种记忆初分布，共 `384` 组乘积初态，精确推进 $n = 1..12$，两端之差不超过 `9e-10`，不等式的最小余量为 `0.15`。$z_f = z_c$ 时实际粗化量与界 $B_n/\ln r$ 之比最大为 `0.62`（$z = 1$、$n = 6$：$\mathbb{E}[x_n - x_0] = -0.342$，界为 $-0.549$）；$\mathbb{E}[x_n - x_0]$ 最负为 `−0.87`（$z = 1/4$，界为 $-2.56$）；$z_f \ne z_c$、逆着 $\Delta p$ 移动时，$-\mathbb{E}[x_n - x_0]\,\Delta p$ 与 $\mathcal{J}_n\Delta + B_n$ 之比最大为 `0.65`。规范重编码：环面上 $10$ 个细胞，细动力学为相邻两胞间保质量、保动量的对合碰撞加迁移，混合格式的全部 `1,048,576` 个状态穷举：映射是双射，与细动力学逐状态一致，按粗粒子质量 $2$、动量 $\pm 2$ 直接计算的质量与动量逐状态守恒，半径 $2$ 槽的局域规则与整体映射逐槽一致（$L = 8$ 上另抽 `200,000` 个状态，同样一致）。$z^{\mathrm{Mass}}$ 测度下，按粗格存的槽占比在 $z = 1/4, 1, 3$ 时为 `0.4624`、`0.25`、`0.3906`，与 $1/r$ 之差不超过 `2e-12`；其中非空粗槽占比为 `0.053`、`0.19`、`0.39`，质量份额为 `0.136`、`0.25`、`0.469`，都与公式一致；加动量逸度 $2$ 后占比变为 `0.446`、`0.309`、`0.393`。改错对照：$\Gamma$ 的指数写成 $3$、恒等式里 $\mathcal{J}_n\Delta$ 或 $\Delta m\ln z_c$ 的符号写反（后者在记忆带质量的系统里）、交界面粗化失败时不掉头（`65,536` 个像冲突）、占比写成 $1/(1+r)$，全部被检出。
     - 第 8 条：下界在退化情形 $K_f = 1$、$K_c = 0$ 上穷举。只看记忆与交界面处来流位的全部局部规则，$\lvert Q\rvert = 1$、$s_f = 0, 1, 2, 3$、$n = 12$ 共 `5,936` 条，$\lvert Q\rvert = 2$、$s_f = 0$（$n = 9$）与 $s_f = 1$（$n = 8$）共 `1,839,616` 条；其中逐拍可倒推的“规则加初始记忆”共 `3,473,732` 对，对全部 $2^n$ 个来流序列都不违反下界，路径与来流无关时最小余量为 $0$。可达：$K_f = 2$、$K_c = 1$、$s_f = 0$、$v = 1/2$ 的显式规则在 $L = 5$ 的闭系统（`5,586,944` 个状态）上是双射；二维 HPP 单槽宽切片（$K_f = 4$、$K_c = 1$、$s_f = 8$）取 $v = 1/8$、$n = 8000$，反射 `11,544` 位，$r(v)\,n = 11555.6$。
     - 第 9 条：闭系统取第 7 条的气体与规则，记忆只有方向位，$L = 1, 2, 3, 4$，带与不带条件镜面各一套。对每个总质量与每对 $(x, y)$，$U^n$ 把 $x$ 带到 $y$ 的状态数与 $U^{-n}$ 把 $y$ 带到 $x$ 的状态数在 $n \le 60$ 时全部相等；$z = 1$（$r = 4$）、$L = 4$、$n \le 600$ 时，$\mathbb{E}\max(x_0 - x_n, 0)$ 最大为 `0.332`（不带）与 `0.340`（带），界为 `0.444`。敞开两端、不带镜面：$L \le 4$ 的全部气体状态与来流在随机选取的 $z$ 处按素数模精确推进，全部初始位置与方向、$n \le 2L + 8$ 时位置与方向位的分布都与马尔可夫链相等；特征方程与 $2(L+1)$ 步后的分布在 $L \le 30$ 时按同样方法核对。$r = 4$、$L = 400$ 时，最坏初态的全变差距离到第 `401` 步降到 $1/4$ 以下。条件镜面在每次迁移前作用：细区每槽的右胞有右行粒子时，左胞对换左、右行；粗区从交界面数起每两胞一组，外侧胞有左行粒子时，内侧胞对换左、右行。带镜面时，分布从 $n = 3$ 起与上述马尔可夫链不同；对 $L = 1, 2, 3, 4, 5$ 穷举，无论来流怎样都停在 $x = L$ 的状态有 `0`、`12`、`200`、`3,260`、`52,768` 个。最后两槽取 $L = 2$ 的这 `12` 个状态之一时，左边的槽只相当于来流，所以每个 $L \ge 2$ 都有这样的状态。

   题记说“空间尺度每深潜一层，局部因果时钟就自然加快一倍”。在六邻域步下，这句话在一个两块窗口与它的第 $k$ 层细化直接比较时成立（上式取 $b = 2^k$）；相邻的中间两层之间，粗的一层每轴已有四块以上，只剩单向的包含。要在每一层都保持等式，局部步需取盒形邻域；含六邻域的盒形邻域中最小的就是国王步（见上面“哪些邻域有精确交换律”一条）。

多源块协同满铺时间有尖锐的双侧界。允许各轴边界余量不同的有限矩形块网格，将目标块平移至粗坐标原点，并设初始点亮格恰为非空整块源集 $S$ 的并集。网格无墙，每个细层步保留已点亮格并点亮盒内的面邻格。记 $D$ 为目标到 $S$ 的最近粗粒曼哈顿距离，$F$ 为目标块首次满铺的细拍数，$k$ 为目标两侧都至少有一块空间的坐标轴数，块边长为 $b\ge 1$。

::: {.theorem #thm-ch38-cooperative-fill-time-bounds lean="D5/S3/Combinatorics/Polycubes/CooperativeFillTime.actual_bounds" title="协同满铺时间的尖锐界"}
目标块满足

$$
bD-\min(k,D)\lfloor b/2\rfloor\;\le\;F\;\le\;bD.
$$

特别地，在 $d$ 维中有 $0\le bD-F\le\min(d,D)\lfloor b/2\rfloor$。
:::

::: {.proof}
在无墙矩形中，逐根坐标轴向源点移动的最短路径始终位于网格内。取目标格的平移坐标 $t_j\in\{0,\ldots,b-1\}$。它到粗位移为 $s$ 的膨胀源块的距离是逐轴 $b|s_j|$ 减去偏移量的和。当 $s_j>0$ 时偏移量为 $t_j$，当 $s_j<0$ 时为 $b-1-t_j$，当 $s_j=0$ 时为零。于是最近源块至多经过 $bD$ 拍就能满铺目标。

为证下界，取目标的一格作为探点。在双侧均有空间的轴上取中间坐标 $\lfloor b/2\rfloor$，在只有单侧空间的轴上取离潜在源块侧最远的端点。后者的偏移量为零。距离为 $L$ 的源块在双侧轴上最多有 $\min(k,L)$ 个非零位移，因此它至多节省 $\min(k,L)\lfloor b/2\rfloor$ 拍。下界式 $bL-\min(k,L)\lfloor b/2\rfloor$ 随 $L\ge D$ 单调不减，故任何源块都不能早于上述下界触及该探点。Lean 同时核验这一距离判据与实际逐步递归细层动力学的对应。
:::

[独立反射源块定理](lean:D5/S3/Combinatorics/Polycubes/CooperativeFillTime.reflected_fill_iff)给出指定粗位移幅值 $a_j\ge 0$ 且遍历独立正负号时的精确满铺时间。若目标沿第 $j$ 根轴两侧都至少有 $a_j$ 块空间，令 $A=\sum_j a_j$，$r$ 为正幅值个数，则 $F=bA-r\lfloor b/2\rfloor$。每个目标格在各活跃轴上可分别选择符号以节省 $\max(t_j,b-1-t_j)$ 拍，此节省量在坐标上的最小值为 $\lfloor b/2\rfloor$。[尖锐性定理](lean:D5/S3/Combinatorics/Polycubes/CooperativeFillTime.actual_sharp)适用于正维数 $d\ge 1$。当 $D>0$ 时令 $r=\min(d,D)$，将幅值 $D-r+1$ 分配至第一根轴，其后 $r-1$ 根轴的幅值均为一，其余为零。当 $D=0$ 时幅值全零。若各轴两侧空间均容得下其所分配的幅值，则该构造取得 $F=bD-r\lfloor b/2\rfloor$。例如 $3\times3$ 网格的四角源块幅值为 $(1,1)$，满铺时间 $F=2b-2\lfloor b/2\rfloor$，即偶数块边长时为 $b$，奇数时为 $b+1$。

外角处 $k=0$，任意维数均有 $F=bD$，由此恢复非空源集的每轴两块情形。墙掩码与包含部分占据源块的初态超出本定理假设。距离变换是已有的标准方法（Meijster、Roerdink 与 Hesselink，[《A General Algorithm for Computing Distance Transforms in Linear Time》](https://doi.org/10.1007/0-306-47025-X_36)，§§1、3）；上述不等式与取等结论针对本书指定更新下的协同整块满铺。

---

不对称边界下的精确容量取决于块边长的奇偶性。在同一无墙矩形网格中，令 $L_i,R_i$ 为第 $i$ 根轴上目标两侧的可用块数，定义

$$
c_i=\begin{cases}
\min(L_i,R_i),& L_i>0,\ R_i>0,\\
\max(L_i,R_i),&\text{其他情况},
\end{cases}
\qquad C=\sum_i c_i.
$$

::: {.theorem #thm-ch38-cooperative-fill-capacity lean="D5/S3/Combinatorics/Polycubes/BoundaryCapacity.capacity_criterion" title="偶数边长满铺下界取等的精确容量"}
对任意正偶数块边长 $b$，存在最近粗粒距离为 $D$ 且取得 $F=bD-\min(k,D)(b/2)$ 的整块源族，当且仅当 $D\le C$。对任意正边长，包括奇数边长，$D\le C$ 都足以取得 $F=bD-\min(k,D)\lfloor b/2\rfloor$。
:::

::: {.proof}
当 $D\le C$ 时，可把 $D$ 个整数单位分配到各轴，且不超过各轴容量 $c_i$。若 $D\le k$，在 $D$ 根双侧轴上各分配一个单位。若 $D>k$，先在所有双侧轴上各分配一个单位，再把剩余 $D-k$ 个单位分配至剩余容量。在双侧轴上独立反射所选幅值，在单侧轴上固定为可用方向。所得源集最近距离恰为 $D$，每个目标体素都可选择在各活跃双侧轴上至少节省 $\lfloor b/2\rfloor$ 拍的反射源块，其他轴可能另有节省。

当 $b=2h$ 时，为证必要性，在单侧轴取外端点，在双侧轴根据较小的边界余量选取中间坐标 $h$ 或 $h-1$。若 $D\le k$，则 $D\le k\le C$。若 $D>k$，在下界时刻触及此探点要求存在距离恰为 $D$ 的源块，且每根双侧轴都节省 $h$ 拍。这迫使该轴的源位移符号朝向余量较小的一侧。因此各轴位移幅值不超过 $c_i$，其和 $D$ 不超过 $C$。

完整证明由 Lean 内核检查。
:::

[奇数边长反例](lean:D5/S3/Combinatorics/Polycubes/BoundaryCapacity.odd_counterexample)取平移后的矩形粗网格 $[-1,2]^2$，块边长三，目标块位于原点，源块为 $(2,-1)$ 与 $(-1,2)$。此时 $D=3$，$k=C=2$，目标坐标 $(x,y)\in\{0,1,2\}^2$ 到两个源块的距离为 $7-x+y$ 与 $7+x-y$，较小距离在对角线上取得最大值 $7$。故虽 $D>C$，仍取得 $F=7=bD-k\lfloor b/2\rfloor$。

对任意正块边长 $b$，可用容纳在矩形中的源方向计算最优满铺时间。令 $B$ 为双侧轴集合，$k=|B|$。方向 $\sigma\in\{-1,+1\}^{B}$ 的容量为

$$
T(\sigma)=\sum_{i\notin B}\max(L_i,R_i)+\sum_{i\in B}\begin{cases}R_i,&\sigma_i=+1,\\L_i,&\sigma_i=-1.\end{cases}
$$

若 $T(\sigma)\ge D$，则此方向在距离 $D$ 可行。对目标细格坐标 $t_i\in\{0,\ldots,b-1\}$，记 $s_i(+1,t_i)=t_i$，$s_i(-1,t_i)=b-1-t_i$。

::: {.theorem #thm-ch38-cooperative-fill-timing-criterion lean="D5/S3/Combinatorics/Polycubes/OddBoundaryCapacity.timing_criterion" title="整块满铺时刻的精确可行判据"}
若 $D\ge k$，存在最近粗粒距离恰为 $D$、到第 $n$ 拍已满铺目标的合规整块源族，当且仅当每个双侧细格探点 $t$ 都有一个可行方向 $\sigma$ 满足 $bD\le n+\sum_{i\in B}s_i(\sigma_i,t_i)$。
:::

因此，对可达的 $D\ge k$，最优首次满铺时刻为 $bD-\min_t\max_{\sigma:T(\sigma)\ge D}\sum_{i\in B}s_i(\sigma_i,t_i)$。若无可行方向，就不存在最近距离为 $D$ 的配置。对 $D<k$，每根双侧轴至少贡献一个容量单位，容量定理已给出达到下界的源族。证明必要性时，把单侧坐标移到外端点，使任一合规源在该轴的节省均为零。证明充分性时，先在每根双侧轴按所选方向分配一个单位，再于剩余容量内分配 $D-k$ 个单位。取距离为 $D$ 的全部合规源块作为初始源族。

当 $b=2h+1$ 为奇数且 $D\ge k$ 时，置 $x_i=t_i-h$。[奇数边长取等判据](lean:D5/S3/Combinatorics/Polycubes/OddBoundaryCapacity.probe_criterion)指出，下界 $bD-kh$ 取等当且仅当每个 $x\in[-h,h]^B$ 的整数探点都存在可行方向 $\sigma$，使 $\sum_{i\in B}\sigma_i x_i\ge0$。[互补可行方向对](lean:D5/S3/Combinatorics/Polycubes/OddBoundaryCapacity.complementary_criterion)总是充分，因为两方向与探点的内积之和为零。若每根双侧轴均满足 $h\ge |R_i-L_i|$，则存在互补对也成为必要条件。取探点 $x_i=L_i-R_i$，每个能覆盖它的可行方向 $\sigma$ 都满足 $T(-\sigma)\ge T(\sigma)\ge D$。

[半宽阈值的尖锐参数族](lean:D5/S3/Combinatorics/Polycubes/OddBoundaryCapacity.family_attainment)取 $m+1$ 根双侧轴，$m\ge3$，左余量全为一，右余量为 $(m,2,\ldots,2)$，且 $D=2m+1$。互补方向的容量和为 $4m+1<2D$，但满铺下界恰在 $h<m-1$ 时可达。对小半宽，取在后 $m$ 根轴正向、首轴负向的方向，以及首轴与恰一根后续轴正向的 $m$ 个方向。如果所有这些方向都漏掉某整数探点，写 $y_i=-x_i$、$H=\sum_{j\ge1}y_j$，则 $H-y_0\ge1$ 且每个 $j$ 均满足 $y_0+2y_j-H\ge1$。求和迫使 $y_0\ge m-1$。取 $m=3$ 时，宽三的例子虽无互补可行方向对，仍在第 $17$ 拍达到下界。这里的可行方向族是加权阈值族（Johan Håstad，[《On the Size of Weights for Threshold Gates》](https://www.csc.kth.se/~johanh/threshweights.pdf)，§1）。结论限于该有限曼哈顿模型的无墙矩形与整块源初态。

可行方向判据还确定了细化过程的最优满铺时间尺度。固定粗粒矩形、目标块以及可达的最近源距离 $D\ge k$。令 $Q=\operatorname{conv}\{\sigma:T(\sigma)\ge D\}\subseteq\mathbb{R}^k$，定义其到原点的 $L^1$ 距离

$$
\delta=\min_{v\in Q}\sum_{i\in B}|v_i|,\qquad \rho=D-\frac{k}{2}+\frac{\delta}{2}.
$$

[原点判据](lean:D5/S3/Combinatorics/Polycubes/ConvexFillRate.complementary_iff_origin)精确确定了该边界余量阈值方向族中 $\delta=0$ 的条件。若存在互补可行方向对，其中点即原点。若不存在，任一可行方向均有 $T(\sigma)-T(-\sigma)\ge1$，故线性泛函 $\sigma\mapsto\sum_i (R_i-L_i)\sigma_i$ 在 $Q$ 上均至少为一，将原点排除在凸包外。

::: {.theorem #thm-ch38-cooperative-fill-convex-rate lean="D5/S3/Combinatorics/Polycubes/ConvexFillRate.optimal_fill_rate" title="块边长增大时的最优细格满铺时刻"}
对任意正整数块边长 $b$，令 $F_b$ 为最近粗粒距离 $D$ 的合规整块源配置所能达到的最早首次满铺时刻，则

$$
b\rho-\frac{\delta}{2}\le F_b\le b\rho+\frac{k-\delta}{2},\qquad \lim_{b\to\infty}\frac{F_b}{b}=\rho.
$$
:::

::: {.proof}
使用双倍中心探点坐标 $z_i=2t_i-(b-1)$，记 $r=b-1$。方向 $\sigma$ 的双侧节省量之和为 $(kr+\sigma\cdot z)/2$。任一合规探点都存在可行方向使 $\sigma\cdot z\ge-r\delta$，因为 $Q$ 中任一最小 $L^1$ 范数点满足该不等式，且它是可行方向的凸组合。反过来，当 $\delta>0$ 时，将 $Q$ 与半径为 $\delta$ 的 $L^1$ 开球分离。把分离泛函规范化，使各系数绝对值不超过一，且在 $Q$ 上取值至少为 $\delta$（Boyd 与 Vandenberghe，[《Convex Optimization》](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf)，§2.5.1）。把其负向泛函乘以 $r$，再舍入到探点网格，每个坐标的误差至多一。在该探点，每个可行方向的内积均不超过 $-r\delta+k$。若 $\delta=0$，连续中心点零给出相同的舍入界。将这两个估计代入精确时刻判据得到所述区间，其长度为与 $b$ 无关的 $k/2$ 拍；再除以 $b$ 即得极限。

完整证明由 Lean 内核检查。
:::

因此，缺乏互补可行方向所造成的提前量损失随细分辨率线性增长，尽管较小的奇数边长仍能达到普适下界。此极限固定 $D,L,R$；随 $b$ 变化的粗粒几何、墙掩码及部分占据的源初态超出本定理假设。

上述非对称参数族还给出了凸包速率的精确奇偶修正。保持其余量及 $D=2m+1$，记 $r=b-1$。

::: {.theorem #thm-ch38-cooperative-fill-family-parity lean="D5/S3/Combinatorics/Polycubes/FamilyFillParity.family_exact_tick" title="非对称余量参数族的精确奇偶修正"}
对每个整数 $m\ge3$ 和每个正整数块边长 $b$，令 $F=b(2m+1)-((m+1)r-p)/2$。在上述固定余量下，存在最近粗网格曼哈顿距离恰为 $D=2m+1$ 的合规整块源族，到第 $F$ 拍已满铺目标。若任一此类源族到第 $n$ 拍已满铺目标，则 $F\le n$。按下式定义数值偏移 $p$。

$$
p=\begin{cases}
2\lfloor h/(m-1)\rfloor,&r=2h,\\
r+2-m,&r\text{ 为奇数},\ r<m-2,\\
1+2\left\lfloor\dfrac{r-(m-1)}{2(m-1)}\right\rfloor,&r\text{ 为奇数},\ r\ge m-2,\ m\text{ 为偶数},\\
2\left\lfloor\dfrac{r-(m-2)}{2(m-1)}\right\rfloor,&r\text{ 为奇数},\ r\ge m-2,\ m\text{ 为奇数}.
\end{cases}
$$

:::

在双倍中心探点坐标 $y_i=r-2t_i$ 下，Lean 的网格引理将数值偏移 $p$ 识别为对每个探点取可行方向内积的最小值、再对探点取最大值所得的数。固定边长时，这些内积的奇偶性均为 $(m+1)r\bmod 2$。边长较小且为偶数时，$p$ 可以为负。 [网格引理](https://github.com/the-omega-institute/trureturing/blob/ed7705139e2027b78d8804afbffca46c0d5c41bc/D5/S3/Combinatorics/Polycubes/FamilyFillParity.lean#L452)

首轴为负且其余轴全为正的方向，加上首轴和恰一根后续轴为正的 $m$ 个方向，共同约束每个探点。当奇数 $r$ 较小时，对有负后续坐标的探点，选用恰在这些坐标及首轴为正的可行方向，即可得到上界。各分支均可取后续坐标相等的探点达到该界。奇数边长时，最优时刻超过普适下界恰好 $\lfloor h/(m-1)\rfloor$ 拍，因而得到前述严格阈值 $h<m-1$。例如 $m=3$ 的参数在宽三时需 $17$ 拍、宽五时需 $28$ 拍。

手工推导表明，该参数族的可行方向凸包到原点的 $L^1$ 距离为 $\delta=1/(m-1)$。首轴系数为 $1$、其余系数为 $1/(m-1)$ 的线性泛函在可行方向上至少为 $1/(m-1)$。为达到该值，混合首轴为负的可行方向和首轴与恰一根后续轴为正的 $m$ 个方向的均值，给前者权重 $(m-2)/(2(m-1))$。所得向量为 $(1/(m-1),0,\ldots,0)$。这与精确公式给出的极限斜率一致。四分支公式适用于这些固定余量和无墙整块源模型。

记 $P(r)$ 为在半径 $r$ 的奇偶格点盒中，对可行方向先取最小内积、再对探点取最大值所得的数。达到该值的探点可以按余量差排序。在这一定理中，每条双侧轴的正符号表示源块取向余量较大的一侧，左右余量相等时取右侧。按绝对余量差 $w_i=|R_i-L_i|$ 由小到大排列这些轴，相同余量差的轴可按任意固定次序排列。设细网格探点下标为 $t_i$。当 $R_i\ge L_i$ 时，得分坐标为 $y_i=r-2t_i$，否则为 $y_i=2t_i-r$。

::: {.theorem #thm-ch38-cooperative-fill-ordered-probe lean="D5/S3/Combinatorics/Polycubes/OrderedFillProbe.ordered_fill_probe" title="按余量差排序的探点达到精确铺满得分"}
在固定的无墙整块源模型中，设最近粗距离 $D\ge k$，其中 $k$ 是双侧轴数，并设至少有一个可行方向。每个自然数半径 $r$ 的奇偶格点盒中都有一个达到 $P(r)$ 的探点，其中心化得分坐标满足 $0\le y_1\le\cdots\le y_k$。取该探点的最小可行方向点积为 $M$，则存在一组矩形内的整源块，其最近粗距离恰为 $D$，并能在宽度 $r+1$ 时于非负整数时刻 $n$ 之前或当时铺满目标，当且仅当 $2(r+1)D+M\le 2n+kr$。
:::

::: {.proof}
在新朝向中，可行性等价于余量差与方向符号的点积达到一个固定阈值。把负坐标反射成正坐标，或把逆序的两坐标交换，都不会降低最小点积。若某个方向的点积因交换而下降，可以在原探点处把它的正符号移到次序较后的轴上，其余量差不小于原轴，既保持可行性，又得到交换后的点积。用严格递增的正权重给最优探点的坐标加权求和，取这个和最大的探点，就排除了负坐标和逆序。

完整证明由 Lean 内核检查。
:::

这个排序结论对有互补方向和无互补方向的可达矩形都成立。对于余量差相同的一组轴，接下来要确定最优坐标能靠得多近。

::: {.theorem #thm-ch38-cooperative-fill-balanced-probe lean="D5/S3/Combinatorics/Polycubes/BalancedFillProbe.balanced_fill_probe" title="同余量差的轴可以取得平衡的最优探点"}
沿用上述无墙矩形整块源模型，设可行方向存在且 $D\ge k$，并固定任一按余量差非降排列的双侧轴次序。每个自然数半径 $r$ 都有一个取得 $P(r)$ 的非负非降探点，满足 $w_i=w_j$ 时 $|y_i-y_j|\le 2$。其最小得分 $M$ 给出同一个精确条件 $2(r+1)D+M\le 2n+kr$，判定是否存在最近粗距离恰为 $D$、能在时刻 $n$ 内满铺的整块源组。
:::

::: {.proof}
在所有非负非降的最优探点中，取对齐后的细网格下标平方和最小者。同余量差的轴若有两个得分坐标相差超过二，就把较小的加二，把较大的减二。选较小值最后出现的位置和较大值最先出现的位置，移动后仍有序。交换这两轴对齐后的方向符号会保持可行性。若某个方向的点积因移动而下降，则交换后的方向在原探点上的点积已经不超过移动后的点积。因此最小点积不降，而平方和严格下降，矛盾。

完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ch38-cooperative-fill-balanced-sharp lean="D5/S3/Combinatorics/Polycubes/BalancedFillProbe.result" title="强令同余量差轴的坐标相等会漏掉最优值"}
对于存在可行方向且 $D\ge k$ 的矩形，强令每组同余量差的轴取相同坐标，可能降低在完整奇偶网格上取得的最优得分。
:::

::: {.proof}
取半径二、左余量 $(1,1,1,1)$、右余量 $(2,2,3,3)$、最近距离 $D=8$ 的四轴矩形。仅两个较重轴取正符号的方向给出得分上界 $4-y_0-y_1$。两个较轻轴及恰一个较重轴取正符号的两种方向，点积的平均值为 $y_0+y_1$，也是得分上界。两上界的较小者至多为二，探点 $(0,2,2,2)$ 在所有可行方向上的最小点积恰为二。若两个较轻轴的坐标相等，其和为四的倍数，得分至多为零，零探点恰好取得这个受限得分。

完整证明由 Lean 内核检查。
:::

手工推导宽度三时的首拍。将原网格得分代入精确计时不等式，得到 $50\le 2n+8$。因此，存在最近粗距离恰为八、在时刻 $n$ 内满铺的可行整块源组，当且仅当 $n\ge 21$。若代入受限得分零，则会得到二十。

例如，取 $L=(1,3,0)$、$R=(3,1,4)$ 和 $D=9$。前两条轴为双侧轴，余量差均为二。第三条轴只在一侧提供容量四。可行方向必须在两条双侧轴上都选择较大余量，因为任取一处较小余量，总容量至多为八。半径为一时，得分坐标 $(1,1)$ 给出 $M=2$。宽度为二时，精确判据为 $38\le 2n+2$，因此首次满铺时刻为 18 tick。

若所有双侧轴的绝对余量差相同，网格得分只取决于可行方向至少需要多少个正符号。记 $q$ 为一个可行对齐方向中正符号个数的最小值。正符号仍选余量较大的一侧，余量相同时沿用前面的约定。记共同余量差为 $g$，两倍最近距离减去基准容量为 $H$。基准容量在双侧轴上计入两侧余量之和，在单侧轴上计入可用余量的两倍。$q$ 就是从零到 $k$ 中满足 $g(2j-k)\ge H$ 的最小整数 $j$。

::: {.theorem #thm-ch38-cooperative-fill-uniform-margin lean="D5/S3/Combinatorics/Polycubes/UniformMarginFill.uniform_margin_profile" title="统一余量差下的精确铺满时间"}
沿用上述矩形整块模型。设 $D\ge k$，可行方向存在，且 $k$ 条双侧轴有相同的绝对余量差。令 $r=b-1$、$p=r\bmod 2$ 和 $c=2q-k$。当 $c\ge0$ 时，精确网格得分为 $P(r)=cr$，宽度 $b$ 的首拍为 $bD-(k-q)r$。当 $c<0$ 时，得分为 $P(r)=cp$，首拍为 $bD-k\lfloor r/2\rfloor-(k-q)p$。对任意起始宽度 $B\ge1$，自然数平移量 $s$ 对每个 $b\ge B$ 给出恒定的时间增量，当且仅当 $c\ge0$ 且增量是 $(D-k+q)s$，或 $c<0$、$s$ 为偶数且增量是 $(2D-k)s/2$。特别地，平移量为零时增量为零。
:::

::: {.proof}
对齐方向是否可行只取决于正符号个数是否达到阈值。在非负非降的最优探点上，取恰在前 $q$ 个坐标为正的可行方向。以后缀第一项为分隔值，后缀为空时取 $r$。这个值在 $p$ 与 $r$ 之间，该方向的得分至多为分隔值乘 $c$。$c\ge0$ 时把各坐标都取为 $r$，$c<0$ 时都取为 $p$，就达到相应的上界。对齐细下标在右侧定向轴上为 $r-t_i$，在左侧定向轴上为 $t_i$。对应的下标分别为 $r$ 和 $\lfloor(r+1)/2\rfloor$。代入精确计时不等式得到首拍。$c<0$ 时，相邻宽度的时间增量在 $D-k+q$ 与 $D-q$ 之间交替，故奇数平移在两个奇偶类给出不同增量。

完整证明由 Lean 内核检查。
:::

没有双侧轴时，网格只含空探点，$q=0$ 且 $F_b=bD$。有双侧轴而共同余量差为零时，可达性意味着所有对齐方向都可行，也是 $q=0$。常值探点结论依赖余量差只有一种。多种余量差并存时，前面的四轴反例表明，哪怕只强求各组内部坐标相等，也会降低最优值。

当余量差有多种时，仍可把最坏方向的计算压缩到每组的正符号数。按绝对余量差递增给双侧轴分组，第 $j$ 组的间隙、轴数、最低对齐坐标和低位轴数分别为 $g_j,m_j,a_j,l_j$。平衡探点在该组的前 $l_j$ 条轴上取 $a_j$，其余取 $a_j+2$。要求 $1\le l_j\le m_j$，实际使用的坐标都属于 $\{r\bmod 2,r\bmod 2+2,\ldots,r\}$，前一组的最高坐标至多为后一组的最低坐标。

::: {.theorem #thm-ch38-cooperative-fill-gap-count lean="D5/S3/Combinatorics/Polycubes/MultiGapFill.multi_gap_fill" title="多组余量差下的精确计数递推"}
沿用可达的矩形整块模型和 $D\ge k$。记 $H$ 为两倍最近距离减去上文的基准容量，令 $T=\max\{0,\lceil(H+\sum_j g_jm_j)/2\rceil\}$。固定一组合法探点坐标后，若第 $j$ 组取 $p$ 个正符号，其最小贡献为

$$
c_j(p)=(2p-m_j)a_j+4\max\{0,p-l_j\}-2(m_j-l_j).
$$

从 $t=T$ 开始，逐组在 $0\le p\le m_j$ 上取最小值。每个候选值是 $c_j(p)$ 加上后续各组在需求 $\max\{0,t-g_jp\}$ 下的最小值。空尾在需求为零时返回零，其余状态不可达。遍历所有合法探点配置所得递推值的最大值正是 $P(r)$。宽度 $r+1$ 在第 $n$ 拍可铺满，当且仅当每个配置的递推值 $v$ 都满足 $2(r+1)D+v\le 2n+kr$。施加阈值之前，计数组合数为 $\prod_j(m_j+1)\le 2^k$，只要有一组包含至少两条轴就是严格不等式。
:::

同一组里交换正负符号不改容量。把正符号放在最小的坐标上达到组内最小贡献，因此满足总容量阈值的每个计数组合都由真实方向实现。平衡定理给出达到原最大值的合法配置，每个配置也能还原为原网格上的探点。没有双侧轴时，空计数的得分为零。递推仍适用于零间隙组。需求取值至多为 $T$，固定配置可按剩余需求共享计算，外层仍需最大化探点得分。[Staudacher、Wagner 与 Filipp 的 Algorithm 1](https://www.econstor.eu/bitstream/10419/257583/1/games-13-00006-v2.pdf#page=7) 采用逐个选入的容量更新来统计联盟数。[^weighted-voting-capacity-update]

[^weighted-voting-capacity-update]: Jochen Staudacher, Felix Wagner, and Jan Filipp. 2022. “Dynamic Programming for Computing Power Indices for Weighted Voting Games with Precoalitions.” *Games* 13 (1), article 6. [10.3390/g13010006](https://doi.org/10.3390/g13010006).

固定探点配置后，递推可以复用相邻的容量状态。每组的成本在低位轴数的两侧分别为仿射式。间隙为正时，按需求值除以该间隙的余数分行。扣除仿射项后，尚未填满需求的各项化为同一行上的滑动最小值。已经填满需求的各项共用需求为零时的尾部成本，取最小允许计数即可。

::: {.theorem #thm-ch38-cooperative-fill-cost-table lean="D5/S3/Combinatorics/Polycubes/RemainderFillCost.fastCosts_spec" title="滑动最小值给出的固定探点成本表"}
设有 $n$ 组，最低坐标非负，低位轴数不超过该组的轴数。成本表有 $T+1$ 项，对 $0\le t\le T$ 的每个需求保存与逐组递推相同的最小成本或不可达结果。间隙为正时，每个非空仿射区间在每条余数行上各做一次前向与后向分块扫描。固定一个探点配置，计数模型给出初始化、各趟扫描与合并访问需求位置的次数至多为 $(9n+1)(T+1)$。
:::

裁剪后的窗口需要末块的前缀最小值。窗口跨过分块边界时，再取前一块的后缀最小值。扫描与合并在每个位置只做有限个固定的算术操作。零间隙时需求不变，取零个正符号即可。此计数排除余数行索引，每组的索引至多有 $T+1$ 项。寻找最优探点配置、整数位复杂度和实测运行时间也在该上界之外。[Lemire，第 2 节](https://arxiv.org/pdf/cs/0610046v5#page=3) 介绍了 van Herk 与 Gil–Werman 的普通窗口分块扫描。[^running-minimum-literature]

[^running-minimum-literature]: Daniel Lemire. 2006. “Streaming Maximum-Minimum Filter Using No More than Three Comparisons per Element.” [arXiv:cs/0610046v5](https://arxiv.org/abs/cs/0610046v5)。

若同一组可行计数能在每个类边界同时取得最小的后缀正号数，就可以直接求外层最大值。仍设第 $j$ 类有 $m_j$ 条轴、余量差为 $g_j$，并使用上面的需求 $T$。设共有 $n$ 类，从零编号。可行计数 $p$ 满足 $0\le p_j\le m_j$ 以及 $\sum_j g_jp_j\ge T$。

::: {.theorem #thm-ch38-cooperative-fill-common-suffix lean="D5/S3/Combinatorics/Polycubes/CommonSuffixFill.common_suffix_fill" title="共同达到后缀最小值时的精确探点"}
设矩形整块模型可达，且最近距离 $D\ge k$。对每个类边界 $j=0,\ldots,n$，令 $u_j$ 为可行计数中第 $j$ 类起的最小正号总数，包括 $u_n=0$。要判断 $u_j\le c$，只需选满边界前的轴，并在后缀中选余量差最大的 $c$ 条轴。若后缀不足 $c$ 条轴，就选满后缀。然后检验加权总和是否达到 $T$。差分 $p_j^*=u_j-u_{j+1}$ 满足 $0\le p_j^*\le m_j$。存在同时达到所有 $u_j$ 的可行计数，当且仅当 $p^*$ 可行。

若 $p^*$ 可行，令 $S_j=2u_j-\sum_{i\ge j}m_i$，取使 $S_j$ 最大的类边界 $a$。每个半径 $r$ 的奇偶余数记为 $\varepsilon=r\bmod 2$，则原网格的精确得分为
$$
P(r)=\varepsilon S_0+(r-\varepsilon)S_a.
$$
在边界 $a$ 前取对齐坐标 $\varepsilon$，其余取 $r$，得到达到此得分的实际细网格探点。宽度 $r+1$ 能在第 $t$ 刻前或当刻填满，当且仅当 $2(r+1)D+P(r)\le 2t+kr$。
:::

在每类中把 $p_j^*$ 个正号放在最小坐标处，所得可行方向也同时最小化每个轴边界起的后缀正号数。对非负有序探点分部求和，各后缀符号和的系数就是相邻坐标的非负增量。类内的正号排在负号前，因此最大的后缀符号和可在类边界取得。把坐标增量集中在这样的边界即可达到上式。

共同见证检验给出了这段推导的适用条件。例如两类的大小为 $2,1$，余量差为 $1,2$，需求为 $2$。单选重轴使 $u_0=1$，选两条轻轴使 $u_1=0$，但它们给出的差分 $(1,0)$ 达不到需求。共同见证公式在这一例中无法确定外层最大值。将类序反过来，就得到完全简单博弈文献中的前缀计数序。[^complete-games-prefix-count]

[^complete-games-prefix-count]: Sascha Kurz 与 Nikolas Tautenhahn，《On Dedekind's Problem for Complete Simple Games》，§2。[arXiv:1001.3045](https://arxiv.org/html/1001.3045#S2)。

同一容量阈值还可压缩计算[最优细格速率](#thm-ch38-cooperative-fill-convex-rate)所需的空间。令 $C$ 为满足 $0\le p_j\le m_j$ 和 $\sum_j g_jp_j\ge T$ 的整数计数向量 $p$ 的凸包。$C$ 中的点给出可行方向混合后的期望计数。

::: {.theorem #thm-ch38-cooperative-fill-class-count-rate lean="D5/S3/Combinatorics/Polycubes/ClassCountFillRate.compressed_fill_rate" title="由间隙类计数确定的精确凸填充速率"}
在可达且 $D\ge k$ 的无墙矩形整块源模型中，按对齐后的余量差对双侧轴分组，各类大小为 $m_j$。记块边长 $b$ 时可达到的最早满铺时刻为 $F_b$。下式的最小值可以达到，并且
$$
\lim_{b\to\infty}\frac{F_b}{b}
=D-\frac{k}{2}+\frac{1}{2}\min_{q\in C}\sum_j|2q_j-m_j|.
$$
:::

::: {.proof}
对方向凸包中的点，先在各类内求和，所得总量为某个 $q\in C$ 的 $2q_j-m_j$。由三角不等式，这些总量的绝对值之和不超过原来的 $L^1$ 范数。反过来，用符号实现各个可行整数计数，把计数的凸组合提升到方向凸包，再对类内置换取平均。[^cooperative-fill-symmetry] 平均值仍在凸包中，第 $j$ 类内每个坐标均为 $(2q_j-m_j)/m_j$，所以类内的三角不等式取等。两个最小值相等。将类计数的最小值代入细格速率公式即得结论。

完整证明由 Lean 内核检查。
:::

推导允许零间隙。没有双侧轴时，类计数的和为零。若唯一双侧轴的余量为 $1,3$ 且 $D=2$，则间隙为 $2$，需求为 $1$。唯一可行的整数计数为 $1$，所以 $C=\{1\}$，最小值为 $1$。若直接把容量不等式中的计数松弛为实数，则会纳入 $q=1/2$，给出零值。凸包公式确定极限速率。有限宽度的最优得分仍取决于探点网格。

[^cooperative-fill-symmetry]: Stephen Boyd 与 Lieven Vandenberghe，*Convex Optimization*，Cambridge University Press，2004，习题 4.4。[作者公开版](https://web.stanford.edu/~boyd/cvxbook/)。

共同见证足以推出对所有半径的公式。对偶数半径，最优的单类边界有一条更弱的判据。记 $\delta=\min_{q\in C}\sum_j|2q_j-m_j|$，并以各自取得的后缀最小值 $u_a$ 定义 $M=\max_{0\le a\le n}S_a$。这些最小值的差分可以不满足容量。

::: {.theorem #thm-ch38-cooperative-fill-best-even-boundary lean="D5/S3/Combinatorics/Polycubes/EvenClassBoundaryFill.class_boundary_even_criterion" title="单个类边界在所有偶数半径最优的判据"}
在可达且 $D\ge k$ 的无墙矩形整块源模型中，偶数半径 $r$ 处的类边界 $a$ 阶跃探点得分为 $rS_a$。其对齐坐标在边界前取 $0$，从边界起取 $r$。固定边界 $a$ 在所有偶数半径都达到全格点最优，当且仅当 $S_a=\delta$。因此最佳边界对所有偶数半径有效的充要条件是 $M=\delta$。对任意自然半径 $r$，若 $r(\delta-S_a)>k$，则全格点得分严格大于数值 $rS_a$。
:::

::: {.proof}
该探针的点积只依赖后缀总量。这个线性读数在可行符号集及其凸包上有相同的最小值。类计数投影保持读数，提升一个取得 $u_a$ 的整数计数向量给出等号，因而分值为 $rS_a$。方向凸包给出全格点得分的上界 $r\delta$。从精确时刻恒等式和一致时刻界得到 $P(r)\ge r\delta-k$。$S_a$ 与 $\delta$ 相等时，实际阶跃探点达到上界。若 $S_a<\delta$，则在足够大的偶数半径处，下界将严格超过 $rS_a$。

完整证明由 Lean 内核检查。
:::

例如，取左余量 $(1,1,1,1)$、右余量 $(2,3,4,4)$ 且 $D=10$。间隙为 $(1,2,3)$、类大小为 $(1,1,2)$、需求为 $6$。独立的后缀最小值为 $(2,2,1,0)$，差分的容量只有 $5$。两个可行计数 $(0,0,2)$ 与 $(1,1,1)$ 等权混合得到 $(1/2,1/2,3/2)$，代价为 $1$。偶数半径处，取到最大值的边界阶跃得分 $r$，给出相等的连续下界。因此这里 $M=\delta=1$，同时缺少共同见证。判据适用于偶数半径。

外层最大化有时要求多个组同时采用两种坐标。取半径十、十根双侧轴，左边距全为一，右边距为 $(3,3,11,11,11,11,12,12,43,43)$，最近粗距离为 108。正符号所选的间隙之和至少为 98 才可行。轴从零编号。

::: {.theorem #thm-ch38-cooperative-fill-one-split lean="D5/S3/Combinatorics/Polycubes/OneSplitFillProbe.result" title="只允许一个组分裂可能错过最优值"}
即使在非负有序探点中，若规定至多一个等间隙组可以使用不同坐标，最优得分也可能下降。
:::

这个例子的全网格最大值为 12，受限最大值为 10。正轴集合 $J$ 在折半坐标 $x_i=y_i/2$ 上的得分记为 $S_J=2\sum_{i\in J}x_i-\sum_i x_i$。原网格得分若超过十，每个可行集都须满足 $S_J\ge6$。取四个集合
$\{0,1,2,8,9\}$、$\{2,3,4,5,6,7,8\}$、$\{2,3,8,9\}$ 与 $\{0,1,2,3,4,6,7,8\}$。
前两个得分之和为 $2(x_2+x_8)$。由坐标有序且至多为五，第一个得分至多为 $10-2x_2$。故 $x_2$ 为一或二。若为二，第一个上界取等，前八个坐标全为二，最后两个全为五，第三个得分只有二。于是 $x_2=1$，最后两个坐标都是五，前两个得分都是六。

令 $a=x_0+x_1$。第一个得分给出 $x_3+x_4+x_5+x_6+x_7=a+5$。第三个要求 $x_3\ge a$，第四个要求 $x_5\le a$，从而 $x_3=x_4=x_5=a$。于是 $x_6+x_7=5-2a$，而这两个坐标都至少为 $a\ge1$。因此 $a=1$，$(x_0,x_1)=(0,1)$ 且 $(x_6,x_7)=(1,2)$。因此得分一旦超过十，两组都必须分裂，且得分至多为十二。

探点 $y=(0,2,2,2,2,2,2,4,10,10)$ 对每个可行方向得分至少为十二。仅分裂一组的探点 $(0,0,0,0,0,0,4,6,10,10)$ 则至少为十。把四个间隙为十的符号和两个间隙为四十二的符号分组即可检验两个下界。其余轴的总间隙为 66，故每个可行集都包含间隙为四十二的轴。两根最重轴均为正时，其余正轴须贡献至少十四个单位的间隙。对第一个探点，其余轴中若仅选总坐标至多为二的轴，间隙之和至多为十三。若仅一根最重轴为正，其余轴最多能舍去十个单位的间隙，对应坐标至多为二，所以其余正轴至少保留十六个坐标单位中的十四个。第二个探点中，只正选一根最重轴时必须同时正选两根间隙为十一的轴；两根最重轴均为正时，其余符号即使全为负，得分也足够。代入精确计时不等式，宽度十一时最早第 1144 拍填满。若使用受限最优值，计算结果会提前到第 1143 拍。

单个间隙类边界把阈值以下各轴的对齐坐标统一取为低值，其余统一取半径。奇数半径的最低非负坐标为一。若可行正轴集合恰有两个包含极小元，便能精确比较这一限制与全网格优化。这里的极小是指去掉任一正轴后即不再可行。[^cooperative-fill-minimal-winning]

::: {.theorem #thm-ch38-cooperative-fill-odd-boundary lean="D5/S3/Combinatorics/Polycubes/OddClassBoundaryFill.odd_rectangle_cutoffs" title="两个极小可行集的奇数半径边界判据"}
在无墙矩形整块源模型中，设正轴集合可行当且仅当它包含 $A$ 或 $B$，其中 $A,B$ 按包含关系不可比较。令 $|A\setminus B|\le |B\setminus A|$，记 $c=|A\cap B|$、$q=|B\setminus A|$ 和 $z=k-|A\cup B|$。该阈值族可达，且 $D>k$、$|A\setminus B|=1$。

对每个正奇数半径 $r$，全网格最优得分 $P(r)$ 与单边界最优得分 $V(r)$ 分别为

$$
\begin{aligned}
P(r)&=cr-z-\max\{q-r,(q-1)\bmod 2\},\\
V(r)&=cr-z-\min\{q-1,|q-r|\}.
\end{aligned}
$$

这里的单边界探点在间隙不小于某个整数阈值的轴上取对齐坐标 $r$，其余取一，因此等间隙轴始终在同一侧。两种最优值均由实际探点达到，且 $V(r)=P(r)$ 当且仅当 $q\le 2$ 或 $r\le q+((q-1)\bmod 2)$。
:::

::: {.proof}
若两个独占部分都至少有两根轴，从 $A$ 和 $B$ 各取一根独占轴作交换，两边交换后的集合都不可行。这要求两根轴的间隙各自严格大于对方，故较小的独占部分只有一根轴。对非负对齐探点，最坏得分是公共部分的坐标和减去两集之外的坐标和，再减去两个独占部分的坐标和之差的绝对值。独占坐标和的范围与奇偶性给出全网格的最小损失。一个取等探点把公共轴设为 $r$，把独占单轴设为不超过 $r,q$ 的最大奇数，其余轴取一。单边界可让公共轴取 $r$、其余轴取一。当 $q\ge 2$ 时，独占单轴的间隙严格大于另一独占部分的每根轴，还可把它单独从一提高到 $r$。其他边界无法减小损失。

完整证明由 Lean 内核检查。
:::

例如，取左右边距 $(1,1,1,1,1)$ 和 $(2,2,2,4,5)$，令 $D=12$。间隙为 $(1,1,1,3,4)$，需求为 $7$。间隙为 $4$ 的轴必选，还须选间隙为 $3$ 的轴或全部三根间隙为 $1$ 的轴。这给出 $c=1,q=3,z=0$。代入上式，半径三时两种得分均为三。从半径五起，每个奇数半径都有 $P(r)=r$、$V(r)=r-2$。从半径三起，实际探点 $(1,1,1,3,r)$ 达到全网格最优值。

两个极小集的对齐符号向量的中点只在末轴取一，其余坐标为零。又因末轴必选，方向凸包的最小 $L^1$ 范数为一。只保留末轴的后缀，最坏符号和也是一。这个例子因此在所有偶数半径都有最优单边界，却在每个不小于五的奇数半径损失两分。

[^cooperative-fill-minimal-winning]: Josep Freixas、Xavier Molinero、Martin Olsen 与 Maria Serna，《The Complexity of Testing Properties of Simple Games》，§2 的包含极小获胜联盟表示。[arXiv:0803.0404](https://arxiv.org/abs/0803.0404)

当极小可行集增多时，怎样减少需要同时选择的探点坐标？若两根轴在各个极小集中的归属完全相同，它们对每个极小集的得分都只通过坐标和起作用。这个分组也适用于更一般的覆盖族。

::: {.theorem #thm-ch38-cooperative-fill-membership-compression lean="D5/S3/Combinatorics/Polycubes/MembershipParityFill.compressed_rectangle_scores" title="按可行集归属精确压缩探点"}
在可达且 $D\ge k$ 的无墙矩形整块源模型中，任意编号双侧轴。取可行正轴集的有限子族 $\mathcal M$，使每个可行正轴集都包含 $\mathcal M$ 中至少一个集合。把归属相同的轴分为一组，用包含这组轴的集合所成的子族 $W\subseteq\mathcal M$ 标记该组，只保留实际出现的组。记组大小为 $n_W$，半径 $r$ 为任意自然数，$\varepsilon=r\bmod 2$。

对任意整数 $v$，全网格最优得分 $P(r)\ge v$ 当且仅当存在一组共用的整数 $s_W$，满足

$$
n_W\varepsilon\le s_W\le n_Wr,\qquad s_W\equiv n_W\varepsilon\pmod 2,
$$

且对每个 $S\in\mathcal M$ 都有

$$
\sum_{W\,\ni\, S}s_W-\sum_{W\,\not\ni\, S}s_W\ge v.
$$
:::

::: {.proof}
有序最优探点的对齐坐标非负，故扩大正轴集只会提高或保持得分。对每组求和即可得到上述条件。反过来，先给组内每根轴分配 $\varepsilon$，再把 $(s_W-n_W\varepsilon)/2$ 个增量分配给这些轴，每根轴最多接受 $\lfloor r/2\rfloor$ 个。每个增量把坐标提高二。各组独立分配，再按轴的方向还原为原网格索引。

完整证明由 Lean 内核检查。
:::

对所有行都取正号的组可直接取上端点，对所有行都取负号的组可取下端点。记其余实际出现的组数为 $\beta$，$m=|\mathcal M|$。保留这些端点，让其余组和在相同区间内取实数，最大化所有行的最低得分。

::: {.theorem #thm-ch38-cooperative-fill-membership-rounding lean="D5/S3/Combinatorics/Polycubes/MembershipParityFill.rectangle_signed_group_rounding" title="实数松弛的有限半径损失"}
在上述条件下，实数最优值 $U(r)$ 可以达到，且

$$
0\le U(r)-P(r)\le
\begin{cases}
\min(\beta,1),&m=3,\\
\min(\beta,m-1),&m\ne3.
\end{cases}
$$
:::

::: {.proof}
把最低得分也作为一个变量，在最优点中选取极点。若严格位于区间内部的坐标数加一超过行数，就有非零扰动同时保持所有行与最低得分之差。沿两个相反方向作足够小的扰动，与极点性矛盾。最近取整使每个内部坐标的误差至多为一。三行时至多有两个内部坐标。若两个最近取整误差的绝对值之和超过一，两个坐标各有两个合法邻点。四种符号组合至少缺少一种，选取使缺失组合承受最大损失的角点，其余三行的损失都至多为一。

完整证明由 Lean 内核检查。
:::

取左边距全为一、右边距 $(2,2,3,3)$、$D=8$、$r=3$。轴从零编号，需求为四，三个极小集为 $\{0,1,2\}$、$\{0,1,3\}$ 和 $\{2,3\}$。令 $s$ 为前两轴的坐标和，$y,z$ 为末两轴的坐标。三行得分是 $s+y-z$、$s+z-y$ 和 $y+z-s$。前两行的较小值至多为 $s$，第三行至多为 $6-s$。实数最优值为三，由 $(3,3,3)$ 达到。整数网格上 $s$ 为偶数，故最优值至多为二，而 $(2,3,3)$ 取等。三行的一分损失界因此可以达到。

当覆盖族有四个可行集时，舍入损失的通用上界可以降到二。下式也保留了覆盖族较小时的更紧上界。

::: {.theorem #thm-ch38-cooperative-fill-four-row-rounding lean="D5/S3/Combinatorics/Polycubes/FourRowParityFill.four_group_rounding" title="一至四个覆盖集的舍入损失界"}
在无墙矩形整块源模型中，给定自然数距离 $D$。设 $\mathcal M$ 是由一至四个可行正轴集合组成的族，且每个可行正轴集合都包含 $\mathcal M$ 的一个成员。则矩形可达。记实际出现的混合归属模式数为 $\beta$。对每个自然数半径 $r$，引入一个以各行得分为上界的得分变量，实数最优值 $U(r)$ 在所得多面体的一个极点上达到。原全网格最优值 $P(r)$ 满足

$$
0\le U(r)-P(r)\le
\begin{cases}
0,& \text{满足下列任一条件},\\
\min(\beta,c_m),&\text{其余情形},
\end{cases}
$$

若 $r\le1$，某一行在全部混合组上为负，或半径为偶数且有两个覆盖集从未同时在同一个混合组上为正，则上界为零。令 $m=|\mathcal M|$，则 $(c_1,c_2,c_3,c_4)=(0,1,1,2)$。若四行中有两个不同的集合在包含关系下可比较，取 $c_4=1$。
:::

::: {.proof}
四行时，取一个极点最优解，其中至多三个坐标严格位于各自区间的内部。若最近舍入的误差之和不超过二，直接取最近的合法值。否则这三个坐标各有两个合法的奇偶邻点。考察最近的角点和分别翻转一个坐标得到的三个角点，每个角点至多有一种符号三元组会造成超过二的损失。若四行中缺少某个对应的三元组，就取相应角点。若四种三元组全部出现，翻转两个坐标可使四行的损失均不超过二。覆盖族较小时直接应用已有的行数界。退化区间无需舍入。若某一行在全部混合组上为负，共同的下端点就达到最优值。混合组至多一个时必有这样一行。若两行从未同时在同一个混合组上为正，它们的平均得分至多为共同偏移量。偶数半径下混合组全取零，每一行都达到这一偏移量。这包括所有两行覆盖族。若 $D<k$，每个方向在距离 $D$ 和 $k$ 都可行，两者的原网格得分和实数盒相同。若一行包含另一行，较小集合的得分在整个盒上都不超过较大集合的得分。只删去冗余不等式，保留原来的分组区间和极点最优解，再对剩余的行使用一分上界。按归属模式作精确压缩的逆向构造把这组共同选值提升为原网格探点。

完整证明由 Lean 内核检查。
:::

取左边距全为一、右边距 $(2,3,4,4,6)$、$D=13$、$r=3$。间隙 $(1,2,3,3,5)$ 给出需求八，极小正轴集合为 $\{1,2,3\}$、$\{0,1,4\}$、$\{2,4\}$ 和 $\{3,4\}$，轴从零编号。每根轴的混合归属模式都不同。设对齐坐标为 $(a,b,c,d,e)$，四行平均得分为 $(e-a)/2\le 1$。实数向量 $(1,1,2,2,3)$ 在四行均得一分。若四行的最低得分为一，则平均得分也为一，迫使 $a=1$、$e=3$。每行得分都至少为一，因此四行均得一分。由四个得分方程可得 $b=1$、$c=d=2$。半径三的非负对齐网格只允许坐标一和三，四行得分均为奇数，所以最优值至多为负一。全一坐标达到负一，此矩形的松弛损失恰为二。

上例中，四个极小可行集的舍入损失达到二。要达到这一损失，混合模式至少有五种。只有四种模式时，损失仍可超过一。此时，归属关系和每组的轴数共同决定能否达到上界。

::: {.theorem #thm-ch38-cooperative-fill-four-pattern-rounding lean="D5/S3/Combinatorics/Polycubes/FourPatternParityFill.rectangle_four_patterns" title="四种混合模式下损失达到二分之三的条件"}
在无墙矩形整块源模型中，设按包含关系极小的可行正轴集合恰有四个，实际出现的混合模式至多四种。则混合模式恰有四种，矩形可达，且 $D>k$。对每个自然数半径 $r$，实数最优值 $U(r)$ 在得分多面体的一个极点上达到，且

$$
0\le U(r)-P(r)\le\frac32.
$$

上界取等当且仅当以下条件同时成立。四个混合组可以编号，使四行的正组集合为 $\{0,1\}$、$\{0,2\}$、$\{0,3\}$ 和 $\{1,2,3\}$。半径 $r$ 为奇数，每组的轴数 $n_i$ 满足 $2n_i\le r$，且 $\lfloor r/2\rfloor$ 与 $\sum_i n_i$ 奇偶相反。其余情形的损失至多为一。若 $r\le1$，或 $r$ 为偶数且有两行从未在同一混合组上同时为正，则损失为零。

若约化行是四个单点，则所有半径下损失均为零。对偶数半径，星形的损失为 $\lfloor r/2\rfloor\bmod 2$，其他形状的损失为零。若四行由一个单点和对面的三角形组成，记 $L$ 为最大的叶组轴数。奇数半径下，网格最优值为 $C-L-1$，其中 $C$ 为全同组的共同偏移量。半径一时，实数最优值也为 $C-L-1$。奇数半径至少为三时，实数最优值为 $C-L$。

星形的两个最优值也可直接给出。记 $e=r\bmod 2$，$L=e\max(n_1,n_2,n_3)$，$m=\lfloor r/2\rfloor$。则

$$
\begin{aligned}
U(r)-C&=\min(r/2,r-L),\\
P(r)-C&=\begin{cases}
r-L,&2L>r,\\
m-((m-L-3e)\bmod2),&2L\le r.
\end{cases}
\end{aligned}
$$
:::

::: {.proof}
全同组在各行中一致，故混合组上的行包含关系会推出原集合的包含关系。由斯佩纳定理，三个组至多容纳三个两两不可比的集合。空集不可行，说明各轴较小边距的总容量不足 $D$。每条双边轴贡献至少一，故 $D>k$。

四个位置上的四元反链在重编号下有六种形状。若有单点，其余三行在剩下的三个位置上只能是三个单点或三条边。若有三元组，对各行取补集便得到相同的分类。若四行都是边，缺失的两条边或者相交，或者不相交。四边形的两条对边与两条对角线的总权重相同，故同一阈值下不可能前者均可行、后者均不可行。两个归属模式若不可比，就不能都含多根轴。否则在区分这两个模式的两个极小集中各换出一根轴，两个结果都不可行，迫使换出的两根轴各自比另一根更重。

余下五种形状是四个单点、它们的补集、单点与对面的三角形、共用中心的三对与对面的三元组，以及带一条悬边的三角形。对于星形或单点与对面三角形，中心组只有一根轴。扣去共同贡献，记中心为 $A$，叶组权重为 $u,v,z$，在单点与三角形的情形，这次比较只涉及权重为 $v,z$ 的两片叶组，省去的项记为 $u=0$。两组可行集合的权重为 $w(A)+u$ 与 $u+v+z$。若中心含多根轴，则从中取出轴 $i$，权重 $w(A)-w_i+u+v$ 和 $w_i+u+z$ 均不足阈值。第一项与第一组可行权重比较得 $w_i>v$，第二项与第二组比较得 $w_i<v$。

在星形中，扣去共同偏移量 $C$ 后，四行得分之和是中心坐标的两倍，未含最大叶组的两对得分的平均值是中心坐标减去该叶组坐标。因此 $U(r)-C$ 同时受 $r/2$ 和 $r-L$ 约束。若 $2L\le r$，中心取 $r$，三叶各取 $r/2$ 即达到上界。只有一个叶组可以含多根轴，故网格上各行得分扣去 $C$ 后与 $L+3e$ 同奇偶。令 $p=m-((m-L-3e)\bmod 2)$，最大叶组取 $r-p$，另外两叶取不小于 $p$ 且与 $e$ 同奇偶的最小整数，便达到 $p$。若 $2L>r$，最大叶组取 $L$，余下两叶取介于 $r-L$ 与 $L$ 之间的同一个合法值，两种最优值扣除偏移量后均为 $r-L$。

对四个单点，取各组下端点即可。偶数半径下，两个三角形情形各有一对不相交的行，混合组全取零即达到上界。四个单点的补集有至少三个单轴组，两行平均值给出 $2r$ 的上界。半径为偶数时，四组全取 $r$ 即取等。单点与对面三角形这一形状在半径一时，各组的坐标固定为各组的轴数。中心单点的得分为 $C+1-(L+2)=C-L-1$，三条边的得分都不低于它。奇数半径至少为三时，中心单点和对面三角形中不含最大叶组的那条边，平均得分至多为 $C-L$。中心取二，三叶取下端点，达到上界。网格奇偶性排除这一值，中心取一时达到 $C-L-1$。悬边情形可通过平衡两个组和来控制舍入误差，补集情形可用端点和最近邻。连续见证在混合坐标多面体中达到相应上界。精确压缩恢复共同偏移量，并将满足奇偶要求的网格见证提升到原网格。

完整证明由 Lean 内核检查。
:::

取左边距全为一、右边距 $(3,2,2,2)$、$D=7$。极小集是 $\{0,1\}$、$\{0,2\}$、$\{0,3\}$ 和 $\{1,2,3\}$。半径三时，实数最优值为 $3/2$，网格最优值为零。半径二时，两者为一和零。半径五时，两者为 $5/2$ 和二。同一个星形分别实现了 $3/2$、一和 $1/2$ 的损失。

再取左边距全为一、右边距 $(7,3,3,4,4)$、$D=14$。四个极小集是 $\{0,1,2\}$、$\{0,3\}$、$\{0,4\}$ 和 $\{1,2,3,4\}$。轴一和轴二合为一组。约化后仍是同一个星形，四组的轴数变成 $(1,2,1,1)$。半径五时，实数最优值仍为 $5/2$。组内轴数之和为奇数，而 $\lfloor 5/2\rfloor=2$ 为偶数，故网格最优值为一，损失为 $3/2$。

在固定矩形中，同一个全网格最优得分也决定满铺时间的边长修正。

对任意固定的无墙粗粒矩形、目标块及可达的最近距离 $D\ge k$，整块源模型的有界边长修正都有最终周期。沿用凸包速率 $\rho=D-k/2+\delta/2$ 和最优首次满铺时刻 $F_b$。

::: {.theorem #thm-ch38-cooperative-fill-eventual-period lean="D5/S3/Combinatorics/Polycubes/FillTimePeriodicity.eventual_optimal_fill_period" title="边长修正的最终周期性"}
存在正偶数 $q$，使每个正整数边长 $b$ 都满足 $F_{b+q}\ge F_b+q\rho$。还存在整数阈值 $K$，使

$$
F_{b+q}=F_b+q\rho\qquad(b\ge K).
$$

因此，$F_b-b\rho$ 在以 $q$ 为步长平移时单调不减，并从该阈值起以 $q$ 为周期重复。$q$ 和 $K$ 可依赖固定的粗粒余量与 $D$。
:::

::: {.proof}
令 $r=b-1$，以 $y_i=r-2t_i$ 为探点坐标，记该奇偶网格上可行方向内积的极大极小值为 $P(r)$。单位立方体上的连续问题可写成整数系数线性规划。极点最优解 $y^\ast$ 的活跃约束行满列秩，其格拉姆行列式 $\Delta>0$ 清除分母。取 $q=2\Delta$，加上 $qy^\ast$ 将半径 $r$ 的任一探点送到半径 $r+q$ 的同奇偶网格。若 $s$ 为连续最优值的 $q$ 倍，则 $P(r+q)\ge P(r)+s$。连续最优性给出非负整数读数 $rs-qP(r)$，它在每个模 $q$ 的同余类上单调不增，因而最终稳定。精确时刻判据将这一稳定性传递到 $F_b$，凸包误差界将时刻的增量确定为 $q\rho$。

完整证明由 Lean 内核检查。
:::

更一般的参数整数规划最终拟多项式性质见 [Shen，定理 1.3](https://arxiv.org/abs/1510.01343) 和 [Bogart、Goodrick 与 Woods，推论 1.16](https://arxiv.org/abs/1608.08520)。上面的定理给出足够的偶数步长和稳定阈值的存在性。最小周期和显式的稳定阈值上界超出该定理的结论。

左余量为 $(1,1,1,1)$、右余量为 $(4,2,2,2)$ 且 $D=7$ 时，互补方向对给出 $\delta=0$ 与 $\rho=5$。手工推导中，这对方向使 $P(r)\le0$，而以步长二增加半径保留全部旧探点及其奇偶性，故 $-P(r)$ 在两条奇偶子序列上最终稳定。由精确时刻判据，步长二最终每次增加 $10$ 拍。宽二和宽四实际分别需要 $11$ 和 $22$ 拍，时刻之差比稳定后的增量多一拍。

双侧轴数相同的可行方向族可共用一个周期和稳定边长。

::: {.theorem #thm-ch38-cooperative-fill-effective-period lean="D5/S3/Combinatorics/Polycubes/EffectiveFillPeriod.effective_optimal_fill_period" title="整块源满铺的显式稳定边长"}
沿用固定的粗粒余量、可达距离 $D\ge k$ 和速率 $\rho$。令

$$
M=\operatorname{lcm}(1,\ldots,(k+1)!),\qquad q=2M,\qquad K=1+3kM.
$$

于是每个正整数边长 $b$ 都满足 $F_{b+q}\ge F_b+q\rho$，并且对每个 $b\ge K$ 取等。
:::

::: {.proof}
在单位立方体上引入得分坐标 $z$，要求 $|z|\le k$，且对每个可行方向 $\sigma$ 有 $z\le\sigma\cdot y$。每个顶点都有由 $k+1$ 条独立活跃约束组成的方阵系统，整数系数的绝对值至多为一，非零行列式的绝对值至多为 $(k+1)!$。用 $M$ 乘顶点可清除全部分母，任一非最优顶点的得分与最优得分至少相差 $1/M$。

在半径 $b-1+q$ 处，每个探点坐标舍入的误差至多为一，故网格最优得分的亏量至多为 $k$。把网格最优探点连同得分写成至多 $k+2$ 个顶点的缩放凸组合。总权重为 $b-1+q$，其中非最优顶点的权重至多为 $kM$。这些顶点仿射独立，其中最优顶点都位于 $k$ 维得分超平面内，故至多有 $k+1$ 个。当 $b\ge K$ 时，最优顶点的总权重至少为 $(k+1)q$，因此至少有一个顶点的权重达到 $q$。减去该顶点的 $q$ 倍，余下的探点和得分在半径 $b-1$ 处仍可行。被减去的坐标均为偶整数，因此保留所需的奇偶性。反向退步与正向平移给出得分递推的等式，精确时刻判据将其传递到 $F_b$。

完整证明由 Lean 内核检查。
:::

这些界只依赖 $k$，适用于固定的无墙整块源模型和范围 $D\ge k$，给出足够的周期和稳定边长。例如，只有一根双侧轴时，定理给出 $q=4$ 与 $K=7$。

::: {.theorem #thm-ch38-cooperative-fill-certified-period lean="D5/S3/Combinatorics/Polycubes/EffectiveFillPeriod.optimal_fill_period_of_even_optimal_probe" title="具有整数探点证书的偶数步长共用稳定边长"}
在相同假设下，取上述连续得分多面体的一个最优点 $(y,z)$。若 $p$ 为正偶数，且 $py$ 的每个坐标均为偶整数，则每个正整数边长 $b$ 满足 $F_{b+p}\ge F_b+p\rho$，且对每个 $b\ge K=1+3kM$ 取等。
:::

::: {.proof}
连续最优点的得分 $z$ 等于可行方向内积的最小值。因此 $py$ 给出一个满足奇偶网格约束的探点，其得分 $pz$ 是偶整数。探点平移表明修正量 $P(r)-rz$ 在以 $p$ 为步长时单调不减。从 $r\ge K-1$ 起，此修正量以 $q$ 为周期，经过 $q$ 次 $p$ 步后回到原值，故期间每一步都保持它不变。精确时刻判据给出所述等式。

完整证明由 Lean 内核检查。
:::

Lean 同时反转方向和探点坐标，保持每个内积及偶整数条件。在单轴左余量 $2$、右余量 $1$、$D=2$ 时，唯一可行方向为 $-1$，取最优探点 $y=-1$ 即可验证步长 $p=2$，沿用稳定边长 $K=7$。

有了显式的 $q$ 与 $K$，可以在有限宽度范围内求出最小步长和递推首次成立的宽度。

::: {.theorem #thm-ch38-cooperative-fill-shift-certificate lean="D5/S3/Combinatorics/Polycubes/OptimalFillShiftCertificate.optimal_fill_shift_certificate" title="协同填充全部最终平移的有限证书"}
沿用前述假设，令 $c=F_{K+q}-F_K$ 及 $H_b=qF_b-cb$。把由 $H_K,\ldots,H_{K+q-1}$ 组成的序列以 $K$ 为起点周期延拓到所有正宽度，记为 $T_b$。令 $p$ 为保持该序列不变的最小正循环位移，并令

$$
B_\ast=1+\max\bigl(\{b:1\le b<K,\ H_b\ne T_b\}\cup\{0\}\bigr).
$$

则 $p$ 整除 $q$。对正整数 $r,B$ 与非负整数 $a$，有

$$
(\forall b\ge B,\ F_{b+r}=F_b+a)
\quad\Longleftrightarrow\quad
p\mid r\ \land\ B\ge B_\ast\ \land\ qa=cr .
$$

$p$ 的每个正倍数 $r$ 都有整数增量 $cr/q$。这些步长的最早起点均为 $B_\ast$。证书只用到宽度 $K+q$ 及以前的时刻。
:::

::: {.proof}
将待判定的递推迭代 $q$ 次，与已知递推迭代 $r$ 次比较，得到 $qa=cr$。扣除线性项以后，已知递推保证 $b\ge K$ 时 $H_b=T_b$。如果步长 $r$ 从 $B$ 起就是周期，那么它保持尾部的循环序列，因为每个余类都在超过 $K$ 和 $B$ 的宽度出现。沿步长 $r$ 将每个 $b\ge B$ 移入尾部，可知原宽度上已经有 $H_b=T_b$。反过来，与尾部一致且保持循环序列，就能推出对应递推。保持序列的步长恰为 $p$ 的倍数，其中包括 $q$。比较宽度 $K$ 和 $K+r$ 的修正分数得到 $cr=q(F_{K+r}-F_K)$，所以增量为整数。

完整证明由 Lean 内核检查。
:::

只要有已验证的仿射尾部递推，同一计算也可以直接使用它给出的 $q,K,c$。左余量为 $(1,1,1,1)$、右余量为 $(4,2,2,2)$ 且 $D=7$ 时，方向可行当且仅当首轴取正，或后三轴均取正。令 $u=b-1$。一对互补可行方向在每个探点至少能节省 $2u$。当 $u$ 为偶数时，各坐标均为 $u/2$ 的探点取到这个界。当 $u$ 为奇数且 $u\ge3$ 时，首坐标为 $(u-3)/2$、后三个坐标均为 $(u-1)/2$ 的探点也取到该界。宽度为二时，首轴取正允许后三轴各节省一拍，而全零探点把节省量限制在三拍。因此时刻判据给出 $F_2=11$，其余正宽度均有 $F_b=5b+2$，从而 $p=1$，$B_\ast=3$。

若只将右余量改为 $(3,2,2,2)$，奇偶参数族定理给出 $F_b=5b+2+\lfloor(b-1)/4\rfloor$。最小步长为 $4$，增量为 $21$，递推从宽度 $1$ 起成立。

当某个方向与其反向都可行时，奇偶格点给出了最小步长和最早宽度的几何判据。仍固定无墙矩形中的整块源模型和可达距离 $D\ge k$。记 $A$ 为 $k$ 条双侧轴上的可行符号族，沿用 $y_i=r-2t_i$。Lean 证明同时反转符号和探点坐标，保持内积不变。令 $P(r)$ 为 $\min_{\sigma\in A}\sigma\cdot y$ 在箱 $[-r,r]^k$ 中、每个坐标与 $r$ 同奇偶的整数向量 $y$ 上的最大值。

::: {.theorem #thm-ch38-cooperative-fill-complementary-shift lean="D5/S3/Combinatorics/Polycubes/ComplementaryFillShift.complementary_fill_shift_classifier" title="奇探点决定最小步长与最早宽度"}
设某个可行方向的反向也可行。最小可达满铺时刻 $F_b$ 满足

$$
2F_{r+1}=2(r+1)D-kr+P(r).
$$

当 $r$ 为偶数时，$P(r)=0$。在奇半径中，$P(r)$ 首次在正奇半径 $R_\ast$ 达到最大值，并在此后每个奇半径保持该值。最小步长 $p$ 等于一，当且仅当存在各坐标均为奇整数的向量 $y$，使每个 $\sigma\in A$ 都满足 $\sigma\cdot y\ge0$。其余情形 $p=2$。对正整数 $s,B$ 和非负整数 $a$，

$$
(\forall b\ge B,\ F_{b+s}=F_b+a)
\quad\Longleftrightarrow\quad
p\mid s\ \land\ R_\ast\le B\ \land\ 2a=(2D-k)s .
$$
:::

::: {.proof}
在使最小内积达到 $P(r)$ 的探点上，某个可行方向取得这个最小值。该方向在双侧轴上的节省为整数，等于 $(kr-P(r))/2$，因此精确时刻不等式的下端点是可达整数。互补方向把每个探点的最小内积压在零以下或等于零。偶半径取零探点即达到此上界。奇半径的箱在奇格点上逐步嵌套，其最大得分为整数且单调不减，所以最终达到最大值。该值为零当且仅当存在满足全部符号不等式的全奇向量，因为任意全奇向量都落在某个奇半径格点箱内。

从宽度 $R_\ast$ 起，偶半径与奇半径的得分分别恒定。若 $R_\ast>1$，宽度 $R_\ast-1$ 仍对应前一奇半径 $R_\ast-2$。从这个较低得分走两步会跨入最大奇得分，因而此处的递推失败。有限步长证书将同一个最早宽度用于每个可行步长。奇偶尾部得分相等时，每增加一个单位宽度，时刻增加同一个量。两种得分不等时，任何奇步长都在二者之间切换，整个尾部无法保持同一增量。

完整证明由 Lean 内核检查。
:::

左余量为 $(1,1,1,1)$、右余量为 $(4,2,2,2)$ 且 $D=7$ 时，每个可行符号都满足 $\sigma\cdot(3,1,1,1)\ge0$。半径一时，第一坐标为正、其余三坐标任意的可行符号迫使 $y_0\ge |y_1|+|y_2|+|y_3|=3$，超出箱的范围。因此 $(p,R_\ast)=(1,3)$。对称余量 $L=U=(2,2,2,2)$ 在同一距离 $D=7$ 下使所有符号都可行。探点 $y$ 的最小内积为 $-\sum_i|y_i|$，在每个奇半径格点箱中的最大值均为 $-4$，半径一即取得。故 $F_b=7b-4\lfloor b/2\rfloor$，且 $(p,R_\ast)=(2,1)$。最小步长对应的增量分别为 $5$ 和 $10$ 个时刻。两例同为 $k=4$、$D=7$、增长率 $5$。

该判据使用互补方向。上文右余量 $(3,2,2,2)$、左余量全为一的例子中，相反方向的容量之和为 $13$，两者不能同时达到 $D=7$。上文的有限步长证书仍适用，给出步长四。

互补可行方向与随维数增长而任意晚的稳定宽度可以同时出现。在上述固定的无墙整块源 Manhattan 模型中，取正整数 $m$，令 $m+1$ 条轴的左余量全为一，右余量为 $(m+1,2,\ldots,2)$，并取 $D=2m+1$。

::: {.theorem #thm-ch38-cooperative-fill-complementary-family lean="D5/S3/Combinatorics/Polycubes/ComplementaryMarginOnset.explicit_family_profile" title="互补余量族的精确最早宽度"}
当 $m$ 为奇数时令 $\varepsilon=0$，为偶数时令 $\varepsilon=1$。对自然数半径 $r$，中心化得分在偶半径为 $P(r)=0$，在奇半径为 $P(r)=-\max(m-r,\varepsilon)$。这里 $k=m+1$，最小可达满铺时刻满足

$$
2F_{r+1}=2(r+1)D-kr+P(r).
$$

当 $m$ 为奇数时最小步长 $p=1$，为偶数时 $p=2$。对正整数步长 $s$、正整数起始宽度 $B$ 及非负整数增量 $a$，递推 $F_{b+s}=F_b+a$ 对每个 $b\ge B$ 成立，当且仅当

$$
p\mid s\ \land\ m-\varepsilon\le B\ \land\ 2a=(3m+1)s .
$$
:::

::: {.proof}
可行方向的第一符号为正，或后 $m$ 个符号全为正。两种情形给出的最小得分是 $y_0-\sum_{j>0}|y_j|$ 和 $-y_0+\sum_{j>0}y_j$ 中较小的一个。在奇半径下，前一项至多为 $r-m$，两项之和非正。若 $m$ 为偶数，后一项为奇数，因而前一项非负时，后一项至多为 $-1$。后 $m$ 个坐标全取一，令 $y_0=\min(r,m-\varepsilon)$，即达到上界。互补方向的判据将得分和首次取得最大值的奇半径转化为时刻与步长公式。

完整证明由 Lean 内核检查。
:::

沿奇数 $m$，即使最小步长始终为一，最早宽度仍等于 $m$，可以任意大。这里改变的是维数与矩形，每个固定维数仍满足前述显式稳定界。

## 38.48.3 分形粗糙度综合征 $\Sigma_{\mathrm{rough}}$、四层按需聚焦级联（`4` 焦点字对比 `16³ / 64` 字预展开剖分与 `32³ / 512` 字 `L0` 细网格）与“抽象的几何化” {#sec-ch38-48-3}

存在粗粒化与全称粗粒化之间的分岔非但不是缺陷，反而直接给出了无需外部启发式即可在寄存器内按位异或算出的**自适应网格细化（AMR）局部触发器**（以下粗糙度性质与四层级联字值均属 **`手工推导` / `NUM`**；将三类跨层投影统一为抽象几何化属 **`MODEL`**）：

1. **分形粗糙度综合征 $\Sigma_{\mathrm{rough}}$ 与单体素微缺陷精确定位（`手工推导` / `NUM`）**：
   定义任意子层字 $C_{64} \in \mathrm{u64}$ 的 `8-bit` **分形粗糙度综合征（Fractal Roughness Syndrome）**为两种粗粒化读出的按位异或：

   $$
   \Sigma_{\mathrm{rough}}(C_{64}) \;:=\; \mathsf{Coarsen}_{\exists}(C_{64}) \;\oplus\; \mathsf{Coarsen}_{\forall}(C_{64}) \;\in\; \mathbb{B}^8. \tag{38.48.9}
   $$

   由于满铺必非空，$\Sigma_{\mathrm{rough}}(C_{64})$ 的第 $k$ 位为 `1` 当且仅当第 $k$ 卦限处于**既有 `1` 又有 `0` 的亚卦限部分占据（`1..7`/8 体素置位）态**（注意：像 $M_5 = \mathtt{0x00CC00CC00000000}$ 这类整卦限 `8/8` 对齐满墙自身满足 $\Sigma_{\mathrm{rough}}(M_5) = \mathtt{0x20} \oplus \mathtt{0x20} = \mathtt{0x00}$，故带墙网格的宏观捷径资格与细化回退须联立显式非零墙检测 $\mathrm{wall} \neq 0 \lor \Sigma_{\mathrm{rough}}(w) \neq 0$）：
   - **`256 / 256` 零粗糙度膨胀往返**：对一切 $W_8 \in \{0,\dots,255\}$，$\mathsf{Coarsen}_{\forall}(\mathsf{Inflate}(W_8)) = \mathsf{Coarsen}_{\exists}(\mathsf{Inflate}(W_8)) = W_8$，故 $\Sigma_{\mathrm{rough}}(\mathsf{Inflate}(W_8)) \equiv \mathtt{0x00}$（均匀块无需继续下潜）；
   - **波前边界与微缺陷探针**：经两拍自由子层演化 $\mathcal{F}_0^2(\mathsf{Inflate}(W_8))$ 后，$\Sigma_{\mathrm{rough}} \neq \mathtt{0x00}$ 恰好出现在前述 **`72 / 256` 种含波前过渡边界的状态**上；若在全满场 $\mathsf{Inflate}(\mathtt{0xFF})$ 的第 `5` 卦限底角 `bit 34`（坐标 $(2,0,2)$）凿穿单颗体素微缺陷 $\mathsf{Inflate}(\mathtt{0xFF}) \oplus (1 \ll 34)$，综合征立刻点亮 $\Sigma_{\mathrm{rough}} = \mathtt{0xFF} \oplus \mathtt{0xDF} = \mathtt{0x20} = (1 \ll 5)$，零扫描直指第 `5` 卦限请求局部深潜！

::: {.viz src="fractal-isomorphic-hierarchy-1to2-renormalization-sandbox" preset="roughness-syndrome-adaptive-refinement" height="500"}
分形粗糙度综合征与单格缺陷按需唤醒（`OMEGA//FRACTAL-HIERARCHY` · `roughness-syndrome-adaptive-refinement`）：在膨胀满场 $\mathsf{Inflate}(\mathtt{0xFF})$ 的 `bit 34` 凿出单格微缺陷，$\Sigma_{\mathrm{rough}} = \mathsf{Coarsen}_{\exists} \oplus \mathsf{Coarsen}_{\forall}$ 即输出 `0x20 = 1 << 5`，单独唤醒第 `5` 卦限而其余均匀卦限保持 `0`（全部 `256 / 256` 膨胀均匀态满足 $\Sigma_{\mathrm{rough}} = \mathtt{0x00}$）（`NUM`）。
:::

2. **四层按需聚焦级联（$L_3 \to L_2 \to L_1 \to L_0$：`4` 枚活跃焦点字对比 `16³ / 64` 字预展开剖分 `16 : 1` 与 `32³ / 512` 字全 `L0` 细网格 `128 : 1`）及向上回写全口径校准（`手工推导` / `NUM`）**：
   由于式（38.48.3）每次 $\mathsf{Inflate}$ 都将父层 `2×2×2` 窗口细化为子层 `4×4×4` 原胞（每跨一层线性分辨率加密 `2×`、体素数加密 `8×`），跨越三级下潜（$L_3 \to L_2 \to L_1 \to L_0$）后：在将最末 `8` 格 $L_1$ 焦点窗展开为 `64` 格 $L_0$ 原胞**之前**，三壳 `Chair44` 地址剖分（$L_3..L_1$ 椅身加 `8` 格 $L_1$ 焦点窗）覆盖 $3584 + 448 + 56 + 8 = 4096 = 16^3$ 格（合 $4096 / 64 = \mathbf{64}$ 枚 `u64` 字）；而在完整展开至 $L_0$ 分辨率以全局均匀分辨 `L_0` 级局部微障碍时，`4×4×4` 的 $L_3$ 根域则跨越 **`32³ = 32,768` 颗 $L_0$ 微体素 = $32{,}768 / 64 = \mathbf{512}$ 枚稠密 `u64` 字**。分形同构层级沿单条活跃焦点链下潜时，每层仅驻留 $1$ 枚活跃 `ChairTile64` 字，共 **`4` 枚 `u64` 焦点字** `{L_3, L_2, L_1, L_0}`——相对 $L_1$ 分辨率下 `64` 字 $16^3$ 预展开网格实现 **`16 : 1`** 活跃字压缩（而同分辨率均匀 $L_0$ 细网格为 `512` 字 $32^3$，实现 **`128 : 1`** 活跃字缩减）：
   - **向下按需聚焦链（$L_3 \to L_0$）**：宏观层 $L_3$ 从 `bit 0` 自由运行 $6$ 拍抵达 $\mathrm{t3Trap} = \mathtt{0x137F37FF7FFFFFFF}$，首次叩响 `bit 42` 触发窗口中断（$\mathsf{PEXT}_{42}(\mathrm{t3Trap}) = \mathtt{0x01}$）；介观层 $L_2$ 接 $\mathsf{Inflate}(\mathtt{0x01})$ 自由运行 $3$ 拍达 $\mathrm{t2Trap} = \mathtt{0x037737FF7FFF7FFF}$（$\mathsf{PEXT}_{42} = \mathtt{0x01}$）；亚层 $L_1$ 同样由 $\mathsf{Inflate}(\mathtt{0x01})$ 运行 $3$ 拍达 $\mathrm{t1Trap} = \mathtt{0x037737FF7FFF7FFF}$（$\mathsf{PEXT}_{42} = \mathtt{0x01}$）；直抵最细体素层 $L_0$ 后，在第 `5` 卦限立起微故障墙 $\mathrm{microWall} = \mathtt{0x00CC00CC00000000}$（$\mathrm{originOct8} \ll 34$），从 $\mathsf{Inflate}(\mathtt{0x01})$ 运行 $3$ 拍 $\operatorname{stepChair64}(\mathrm{microWall}, \cdot)$ 得 $\mathrm{t0Done} = \mathtt{0x033337337FFF7FFF}$——此时粗糙度 $\mathrm{rough0} = \Sigma_{\mathrm{rough}}(\mathrm{t0Done}) = \mathtt{0xC8}$ 满足 $(\mathrm{rough0} \mathbin{\&} \mathtt{0x20}) = 0$（故障卦限 `5` 被彻底隔离清空），微层绕障摘要 $\mathrm{healed8} := \mathsf{Coarsen}_{\exists}(\mathrm{t0Done}) = \mathtt{0xDF}$（$\mathtt{11011111}_2$，其余 `7` 个开放卦限均已触及）！
   - **向上 $\mathsf{PDEP}_{42}$ 回写的四种精确口径校准**：将 $\mathrm{healed8} = \mathtt{0xDF}$ 原位嵌回 $\mathrm{t1Trap}$ 的 `bits 42..63` 窗口，得到 $\mathrm{l1Sub64} = \mathtt{0xC777FFFF7FFF7FFF}$（满足 $\mathsf{PEXT}_{42}(\mathrm{l1Sub64}) = \mathtt{0xDF}$）。向更高两层归并时须严格区分全砖粗粒化与焦点窗口直传：
     * **全砖存在粗粒化 $\mathsf{Coarsen}_{\exists}$**：由于 $\mathrm{t1Trap}$ 与 $\mathrm{t2Trap}$ 在此前 $3$ 拍内部穿越中已触及本层 `0..6` 卦限，且第 `7` 卦限现载有 $\mathtt{0xDF} \neq 0$，对整块字取存在粗粒化给出 $\mathsf{Coarsen}_{\exists}(\mathrm{l1Sub64}) = \mathtt{0xFF}$，写回得 $\mathrm{l2Meso64} = \mathtt{0xCF77FFFF7FFF7FFF}$（$\mathsf{PEXT}_{42} = \mathtt{0xFF}$）及 $\mathrm{l3Macro64} = \mathtt{0xDF7FFFFF7FFFFFFF}$（$\mathsf{PEXT}_{42} = \mathtt{0xFF}$），三级窗口序列为 **`[0xDF, 0xFF, 0xFF]`**；
     * **焦点窗口直传（$\mathsf{PEXT}_{42}$ Relay）**：若仅把深层修复后的焦点窗口字节沿 `bits 42..63` 逐级原样上递，三级窗口保持 **`[0xDF, 0xDF, 0xDF]`**；
     * **全砖全称粗粒化 $\mathsf{Coarsen}_{\forall}$**：因 $\mathrm{l1Sub64}$ 仅有 `{0, 1, 2, 4}` 四个卦限 8 格全满，向上取 $\mathsf{Coarsen}_{\forall}$ 给出 **`[0xDF, 0x17, 0x17]`**；
     * **入口保真配出口或归并**：若在 $L_3$ 保留原始入站触发位 `w3To2 = 0x01` 并仅或入子层第 `7` 卦限对角出站活性 $\mathrm{w3To2} \mathbin{|} (\mathsf{PEXT}_{42}(\mathrm{l2Meso64}) \mathbin{\&} \mathtt{0x80})$，则得到双比特入出站摘要 **`0x81`**。

::: {.viz src="fractal-isomorphic-hierarchy-1to2-renormalization-sandbox" preset="four-level-4096-cascade-4words-vs-64words" height="500"}
四层 $L_3 \to L_0$ 按需陷阱聚焦与四种向上 $\mathsf{PDEP}_{42}$ 回写口径（`OMEGA//FRACTAL-HIERARCHY` · `four-level-4096-cascade-4words-vs-64words`）：单焦点仅驻留 `{L_3, L_2, L_1, L_0}` 共 `4` 枚活跃字（对比 $16^3 = 4096$ 三壳预展开 `64` 字为 `16 : 1`，对比全 $L_0$ 分辨率 $32^3 = 32{,}768$ 均匀网格 `512` 字为 `128 : 1`），在 $L_0$ 绕过第 `5` 卦限微故障墙得出 `healed8 = 0xDF`（`rough0 = 0xC8`）并支持切换核验四种向上回写序列（`NUM`）。
:::

3. **“抽象（Abstraction）”的三重几何统一（`MODEL`）**：
   至此，“抽象”不再只是人类软件工程的修辞隐喻，而在本体系中呈现为同一个**商余降秩粗粒化投影**的三重同构切面：（i）**软件模块接口封装**：同层经 $\mathsf{PEXT}_{42}$ 直读仅在 `bits 42..63` 暴露 `8-bit` 窗口契约而隐去内部 `56-bit` `Chair44` 椅身实现细节，子层则经 $\mathsf{Coarsen}_{\exists/\forall}$ 将全部 `64` 颗微体素汇总为 `8` 个卦限摘要位（`64 → 8`），唯有当内部障碍或亚卦限部分占据触发 $\mathrm{wall} \neq 0 \lor \Sigma_{\mathrm{rough}} \neq 0$ 时才展开子层；（ii）**`OQR-0` `Posit[X]` 切口锥折叠**（[§38.46](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md)）：无论子电路内部含多少枚 `NAND` 门，一旦在 6 线切口上核验求值完毕，便折叠为单枚 `64-bit` 真值字／逻辑 `6-LUT` `INIT`；（iii）**`OKSG` 三阶秩—零度时空投影** $\dim 12 = \operatorname{rank} 3 + \operatorname{nullity} 9$（[§38.36](ch38-s36-rank-collapse-at-4096-sedenion-zero-divisors-and-nullspace-mass.md)、[§39.15](ch39-s45-orthogonal-klein-self-similar-spacetime-geometry-oksg.md)）：$2^{12} = 4096$ 微态沿 9 维 $\mathbb{F}_2$（$2^9 = 512$ 态）内部零空间纤维折叠为 $2^3 = 8$ 态宏观可观测二进制核。

::: {.viz src="fractal-isomorphic-hierarchy-1to2-renormalization-sandbox" preset="abstraction-as-rank-nullity-hierarchy-matrix" height="500"}
抽象的三重几何化投影矩阵（`OMEGA//FRACTAL-HIERARCHY` · `abstraction-as-rank-nullity-hierarchy-matrix`）：并排对照 `ChairTile64` 模块窗口与八卦限粗粒化（`64 → 8`）、`OQR-0` 六线切口锥折叠（`64 / 64` 真值表合一）与 `OKSG` 秩—零化度投影（`12 = 3 + 9`，每条纤维 $2^9 = 512$ 态）中保留的宏观像与折叠隐去的内部自由度（`MODEL`）。
:::

---

## 38.48.4 分形同构层级模型 $\mathfrak{H}_{\mathrm{Frac64}}$、零浮点精确核验账本、自适应网格开放问题与四层认识论封账 {#sec-ch38-48-4}

我们将尺度无关 `ChairTile64` 算子、`bit 42` 无指针跨层升降梯、`1 : 2` 时空重整化交换律、粗糙度综合征与四层按需聚焦封装为正式模型，并完成零浮点核验账本与认识论封账：

::: {.definition #def-ch38-fractal-isomorphic-hierarchy-model title="ChairTile64 分形同构多速率计算层级模型（MODEL）"}
在本书 **`MODEL`** 多尺度计算架构层中，**分形同构多速率计算层级**定义为五元组

$$
\mathfrak{H}_{\mathrm{Frac64}} \;:=\; \bigl(\mathcal{F}_{\mathrm{scale}},\; \mathcal{E}_{42},\; \mathcal{R}_{1:2},\; \Sigma_{\mathrm{rough}},\; \mathcal{C}_{L_3\to L_0}\bigr), \tag{38.48.10}
$$

其中：

1. **尺度无关场算子 $\mathcal{F}_{\mathrm{scale}}$**：所有层级 $L_k$ 共享同一块 `56 + 8 = 64 bits` `ChairTile64` 寄存器拓扑与式（38.48.1）的免进位六邻域算子 $\operatorname{stepChair64}(\mathrm{wall}, f)$；
2. **`bits 42..63` 无指针跨层升降梯 $\mathcal{E}_{42}$**：由式（38.48.2）–（38.48.3）的 $(\mathsf{PEXT}_{42}, \mathsf{PDEP}_{42}, \mathsf{Inflate}, \mathsf{Coarsen}_{\exists}, \mathsf{Coarsen}_{\forall})$ 配三比特八进制望远镜移位 $\operatorname{levelDown}(A,s_3) = (A\ll 3)\mathbin{|}(s_3\mathbin{\&}7)$ 与 $\operatorname{levelUp}(A') = A'\gg 3$（在 $A < 2^{61}$ 即前缀占用不超过 `61` 比特、足以容纳 `20` 层完整三比特八进制层级时于 `u64` 上精确无损往返）构成；
3. **`1 : 2` 时空重整化交换律 $\mathcal{R}_{1:2}$**：在无墙自由场 $\mathrm{wall}=0$ 及洁净窗口初态 $w_{\mathrm{parent}}=\mathsf{PDEP}_{42}(W_8)$（$(w_{\mathrm{parent}}\mathbin{\&}\neg\mathrm{window42\_8})=0$）、子层膨胀初态 $w_{\mathrm{child}}=\mathsf{Inflate}(W_8)$ 下满足式（38.48.4），母层窗口 `1` 拍演化恒等于子层膨胀后 `2` 拍演化的全称粗粒化 $\mathsf{Coarsen}_{\forall}$；
4. **分形粗糙度综合征与联合细化触发器 $\Sigma_{\mathrm{rough}}$**：由式（38.48.9）$\mathsf{Coarsen}_{\exists} \oplus \mathsf{Coarsen}_{\forall}$ 直接检测 `1..7`/8 亚卦限部分占据非均匀性，并与显式非零墙检测 $\mathrm{wall} \neq 0$ 组成联合细化判据 $\mathrm{wall} \neq 0 \lor \Sigma_{\mathrm{rough}}(w) \neq 0$ 驱动按需深潜细化；
5. **四层按需聚焦级联 $\mathcal{C}_{L_3\to L_0}$**：沿活跃焦点链以 `4` 枚驻留 `u64` 焦点字 `{L_3, L_2, L_1, L_0}` 跨三级 `2×` 线性细化（相对 $L_1$ 分辨率末次膨胀前的 $3584+448+56+8=4096=16^3$ 三壳预展开网格 `64` 字为 `16 : 1`，而相对同分辨率完整分辨 $L_0$ 微障碍的 $32^3=32{,}768$ 微体素均匀 $L_0$ 细网格 `512` 字为 `128 : 1`），并按选定粗粒化口径经 $\mathsf{PDEP}_{42}$ 逐级回写。
:::

::: {.example #ex-ch38-fractal-hierarchy-1to2-and-cascade-audit title="1 : 2 时空重整化 256 / 256 交换恒等、72 / 256 存在分岔、bit 34 微缺陷定位、0o7521 望远镜移位与四层（16³ / 64 字预展开及 32³ / 512 字全 L0 分辨率）按需聚焦回写的零浮点精确账本（手工推导 / NUM）"}
下表列出的跨尺度位算子恒等式、`256` 态穷举重整化对账与四层级联轨迹均由零浮点精确 64 位整数算术完备核实（`手工推导` / `NUM`）：

| 分形层级核验维度 | 显式算子、初态与多尺度配置 | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **`1 : 2` 时空重整化交换律** | $\mathcal{F}_0 = \operatorname{stepChair64}(0,\cdot)$，洁净母窗 $w_{\mathrm{parent}}=\mathsf{PDEP}_{42}(W_8)$（`& ~window42_8 == 0`），遍历 $W_8 \in \{0,\dots,255\}$ | $\mathsf{PEXT}_{42}(\mathcal{F}_0(\mathsf{PDEP}_{42}(W_8))) = \mathsf{Coarsen}_{\forall}(\mathcal{F}_0^2(\mathsf{Inflate}(W_8)))$ 在 **`256 / 256` 态**恒成立；换成 $\mathsf{Coarsen}_{\exists}$ 则在 **`72 / 256` 态**分岔（如 $W_8=\mathtt{0x01}$ 下 `0x17` 对比 `0x7F`） |
| **分形粗糙度综合征 $\Sigma_{\mathrm{rough}}$** | $\mathsf{Coarsen}_{\exists} \oplus \mathsf{Coarsen}_{\forall}$；全满场凿穿第 `5` 卦限底角 `bit 34`（$(2,0,2)$）微缺陷 | $\Sigma_{\mathrm{rough}}(\mathsf{Inflate}(W_8)) = \mathtt{0x00}$ 于 **`256 / 256` 态**成立；两拍后恰在 **`72 / 256` 态**非零；$\mathsf{Inflate}(\mathtt{0xFF})\oplus(1\ll 34)$ 精确点亮 **`0x20 = 1 << 5`** |
| **三比特八进制望远镜移位** | 四位八进制前缀 `A = 0o7521 = 0xF51`（满足 $A < 2^{61}$，前缀不超过 `61` 比特、足以容纳 `20` 层完整三比特八进制层级），子槽 `s_3 = 5` | $\operatorname{levelDown}(\mathtt{0o7521}, 5) = \mathbf{\mathtt{0o75215} = \mathtt{0x7A8D}}$，$\operatorname{levelUp}(\mathtt{0x7A8D}) = \mathbf{\mathtt{0o7521}}$；末次膨胀前 `12-bit` 三壳地址剖分 $4096 = 3584_{L_3} + 448_{L_2} + 56_{L_1} + 8_{L_1,\mathrm{win}}$（$16^3$，`64` 字） |
| **四层 $L_3 \to L_0$ 向下聚焦链** | $L_3$（$6$ 拍）$\to L_2$（$3$ 拍）$\to L_1$（$3$ 拍）$\to L_0$（$\mathrm{microWall}=\mathtt{0x00CC00CC00000000}$，$3$ 拍） | 单焦点驻留 **`4` 枚 `u64`**（对比 $L_1$ 分辨率 $16^3$ 预展开网格 `64` 字为 **`16 : 1`**；同分辨率 $32^3 = 32{,}768$ 全 $L_0$ 均匀细网格为 **`512` 字，即 `128 : 1`**）；`t3Trap = 0x137F37FF7FFFFFFF`、`t2Trap = t1Trap = 0x037737FF7FFF7FFF`、`t0Done = 0x033337337FFF7FFF`、`rough0 = 0xC8`（`& 0x20 == 0`）、`healed8 = 0xDF` |
| **向上 $\mathsf{PDEP}_{42}$ 回写四口径** | 从 `healed8 = 0xDF` 嵌回 `t1Trap` 得 `l1Sub64 = 0xC777FFFF7FFF7FFF` | 全砖 $\mathsf{Coarsen}_{\exists}$ 得 `l2Meso64 = 0xCF77FFFF7FFF7FFF`、`l3Macro64 = 0xDF7FFFFF7FFFFFFF`（窗口 **`[0xDF, 0xFF, 0xFF]`**）；窗口直传 **`[0xDF, 0xDF, 0xDF]`**；全砖 $\mathsf{Coarsen}_{\forall}$ **`[0xDF, 0x17, 0x17]`**；$L_3$ 入出站摘要 **`0x81`** |
:::

::: {.problem #prob-ch38-fractal-amr-flux-conservation-and-eviction title="非线性可逆动力学下异步 1 : 2 粗细网格边界的通量守恒匹配、全空间满粗糙度波前下的工作集膨胀（4 → 64 / 512 字）与寄存器驱逐策略及跨卦限非局域算子（OPEN）"}
将 `ChairTile64` 分形同构层级推广至一般物理偏微分方程与大规模多焦点硬件调度时，三项核心课题严格保持开放（`OPEN`）：

1. **非线性可逆或振荡动力学下 `1 : 2` 粗细网格界面的守恒通量重同步**：式（38.48.4）的 `256 / 256` 交换恒等式建立在无障碍单调布尔可达闭包 $\mathcal{F}_0$ 与洁净窗口初态上。对守恒律的有限体积离散，局部时间步进的守恒格式［Osher & Sanders 1983］与粗细界面上的回流修正（refluxing）［Berger & Colella 1989］已是标准方法（`文献结果`）。本节的布尔位场上，加性规则已有答案：对任何邻域，抽取与块奇偶粗化都与两步细演化精确交换，二阶可逆的加性规则粗化后仍是同一条可逆规则（[§38.48.2](#sec-ch38-48-2) 第 3 款，`手工推导` / `NUM`）；带硬墙时，抽取一式在奇数边长的盒上对半径 $1$ 的任何邻域成立，在偶数边长的盒上、或邻域两侧都有偏移且含 $\pm 2$ 时，可以不成立（失败的邻域见 [§38.48.2](#sec-ch38-48-2) 第 3 款的执行记录）。非线性的情形里，交界面本身已有确定的结论（[§38.48.2](#sec-ch38-48-2) 第 3 款，`手工推导` / `NUM`）：细侧来流可取任意序列时，位置固定、有限记忆的可逆交界面必须把来流的信息反射回去，长期平均每个粗拍至少 $K_f - K_c$ 位；它不可能同时保持质量与法向动量，加一个取值无界的动量计数器后可以兼得，而计数器吸收的动量恰是反射质量的两倍，$\kappa\mu = 1$ 时在独立来流下必然随时间线性增长（交界面受到压强）；保质量的可逆构造存在（整块交换），其透射份额 $\rho^{K_f - 1}$ 与透射容量 $t^\ast(\rho)$ 在低密度下只差因子 $e$；耦合系统的不变乘积测度里，两侧的占据概率满足 $\rho_c/(1-\rho_c) = \bigl(\rho_f/(1-\rho_f)\bigr)^{\mu}$，单一空状态下粗胞的编码只要不同于它所代替的细胞，两侧的平衡质量密度就至多在有限个密度上相等（可逆的粗化不省位）。两侧来流相互独立时，净流乘 $\Delta = \ln z_f - \tfrac{1}{\mu}\ln w_c$ 等于出流相对于来流分布的相对熵加一个有界项，所以净流只能顺着 $\Delta$ 的符号，有限记忆的交界面逆流的期望净质量不超过 $\bigl(\ln\lvert Q\rvert + \tfrac{\lvert\ln w_c\rvert}{\mu}(\max m - \min m)\bigr)/\lvert\Delta\rvert$，净流的大小不超过双向输运容量 $J^\ast$（$\mu$ 为有理数时可达），平衡附近（$\Delta \to 0$ 的极限）的电导不超过 $2G_0$；对质量之外的切向动量与能量，同样的论证给出熵产生非负；交界面的长期受力等于 $2(K_f\rho_f - \mu K_c\rho_c - J)$，平衡时一般不为 $0$，$\kappa\mu = 1$ 时它可以为 $0$ 的条件是粗侧来流每位的熵不低于细侧。仍然开放的是：（a）来流不独立时（例如来流由带碰撞的气体自身与反射流共同决定）耦合系统的定态与趋向不变测度的速率；（b）交界面可以移动时，[§38.48.2](#sec-ch38-48-2) 第 3 款第 7 条已给出不变测度（细格在每个密度下占优，$P(x) \propto r(z)^x$）、熵产生不等式（逆着两相对数配分函数之差的移动必须由顺着 $\Delta$ 的质量流支付，两侧化学势相等时粗化的期望槽数有与步数无关的上界，见第 9 条），以及位置随数据移动、逐状态守恒质量与动量、既无反射也无计数器的规范重编码（代价是字母表与时钟都不节省）；粗区以更小的字母表按粗拍自主运行、细侧气体只迁移、交界面只进不退时，第 8 条给出反射量的下界，以及固定时程下速度 $v$ 对应的最小反射率：来流任意时，它为 $0$ 当且仅当 $v \ge (K_f - K_c)/(K_f - K_c + s_f)$（$s_f$ 为细槽的静止与切向位数）。闭系统的整体映射是双射，不趋向这个不变测度；两端敞开、气体不碰撞、交界面取第 7 条执行记录的规则时，第 9 条给出趋向的精确速率与位置的涨落。仍然开放的是：两端敞开而气体带碰撞时，趋向不变测度的速率与交界面位置的涨落，以及使交界面永远停住的状态的分类（$L \ge 2$ 时这种状态存在）；高维或一般记忆的交界面的同样问题；细侧气体带碰撞时，每前进一槽最多能少反射多少位（最优系数在 $2(K_f - K_c) + s_f$ 与 $2K_f + s_f - K_c$ 之间）；来流受限或交界面后退时，第 8 条末段已给出细侧气体只迁移、不要求守恒的最小反射率，尚未解决的是：来流族的增长率 $h \ge K_c$ 时，$h - K_c$ 能否由同一个有限记忆的交界面取到，来流族对时移不变、又在交界面给定后再选时的值，以及交界面还须逐状态守恒质量或动量、后退时细侧气体带碰撞、或来流与反射流相关时的最小反射率；带碰撞的气体里，规范重编码之外的方案能否在给定存储预算下逐状态保持质量与动量。把吸收的法向动量还给气体而交界面位置固定、记忆有限时，仍被 [§38.48.2](#sec-ch38-48-2) 第 3 款第 2 条（i）排除；让交界面本身带动量并随之移动（活塞）时的结论仍然开放；（c）在 `bits 42..63` 升降梯的八位窗口内实现上述交界面的具体字级写法；
2. **分形满粗糙度湍流波前下的工作集膨胀与硬件缓存驱逐策略**：`4` 枚活跃焦点字相对 $L_1$ 分辨率预展开 `64` 字网格（`16 : 1`）与同分辨率均匀全 $L_0$ 细网格 `512` 字（`128 : 1`）的缩减比依赖单焦点局部细化假设；当 $\Sigma_{\mathrm{rough}} \neq 0$ 遍布空间形成体积填充型波前时，活跃叶节点将退化回 $L_1$ 尺度的 `64` 枚乃至完整 $L_0$（$32^3$）尺度的 `512` 枚（一般 $d$ 级细化下为 $8^d$ 枚）`u64` 字，其在有限物理寄存器文件与缓存层次下的动态分裂／合并驱逐协议尚待实测；
3. **超越最近邻六模板的跨卦限非局域算子升降规则**：长程库仑／引力势或高阶谱算子在 `bits 42..63` 单一八位窗口外还需与同层相邻砖交换 `16-bit` 边界面晕圈及多极矩摘要，其免指针多尺度代数综合仍待进一步形式化。
:::

::: {.remark #rem-ch38-fractal-hierarchy-epistemic-boundary title="重整化群块自旋变换、多重网格法、局部时间步进自适应网格细化（AMR）与八叉树文献归属及四层认识论封账"}
本节严格恪守全书四层认识论边界契约（对应原始命题总账 **[A201](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-210`］；外部统计物理重整化群、数值多重网格、AMR 与空间数据结构文献归属第 3 款，非线性通量守恒、满粗糙度工作集驱逐与长程非局域算子保持第 4 款及 [@prob-ch38-fractal-amr-flux-conservation-and-eviction] 的 `OPEN` 状态）：

1. **机器验证结构基线参照（本版锁文件解析出的提交）**：并列引作全书结构基线参照的 [@thm-ch38-fractal-hierarchy-omega-axiom-free-anchors] 之 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表全为 `[]`）与 [@thm-ch38-fractal-hierarchy-renorm-page-pinching-anchors] 之 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格覆盖其各自陈述的数学结论。[@thm-ch38-chairtile64-window-roundtrips] 给出本节的两条窗口往返恒等式。
2. **零浮点精确 `1 : 2` 重整化交换律与四层级联账本（`手工推导` / `NUM`）**：洁净母窗前提 $(w_{\mathrm{parent}}\mathbin{\&}\neg\mathrm{window42\_8})=0$ 与膨胀子层 $w_{\mathrm{child}}=\mathsf{Inflate}(W_8)$ 下 $\mathcal{F}_0$ 与 $\mathsf{Coarsen}_{\forall}$ 在全部 `256 / 256` 种宏观窗口初态上的 `1 : 2` 时空重整化交换恒等式、$\mathsf{Coarsen}_{\exists}$ 在 `72 / 256` 态上触及棱邻（面对角）卦限的波前分岔、`256 / 256` 零粗糙度膨胀往返、第 `5` 卦限底角 `bit 34`（坐标 $(2,0,2)$）微缺陷点亮 `0x20`（检出 `1..7`/8 部分占据卦限，并与显式非零墙检测组成 $\mathrm{wall} \neq 0 \lor \Sigma_{\mathrm{rough}}(w) \neq 0$）、`0o7521 ↔ 0o75215` 三比特八进制望远镜移位（在 $A < 2^{61}$ 即前缀占用不超过 `61` 比特、足以容纳 `20` 层完整三比特八进制层级时无损往返，对应末次膨胀前 $16^3 = 4096$、`64` 字三壳地址剖分）以及 $L_3 \to L_0$ 四层级联（`4` 焦点字对比 $L_1$ 分辨率预展开 `64` 字网格 `16 : 1`，而同分辨率完整 $32^3 = 32{,}768$ 微体素均匀 $L_0$ 细网格为 `512` 字 `128 : 1`）的全部精确 64 位字值与四种向上回写序列（[@ex-ch38-fractal-hierarchy-1to2-and-cascade-audit]）均由零浮点 64 位整数位运算完备核实；交换律的适用范围（两块窗口上对任意块边长与步数成立，任意块数下粗层只少报，每轴三块起失效，$\mathsf{Coarsen}_{\exists}$ 无封闭粗动力学）、国王步的全尺度交换律、盒形邻域的分类、加性规则对任何邻域都成立的交换律与可逆粗细交界面的反射、守恒、透射容量与平衡密度关系、两侧来流时的熵产生恒等式、方向律、双向输运容量与受力，交界面前进时的反射下界，以及可移动交界面的粗化上界与两端敞开、无碰撞时的趋向速率见 [§38.48.2](#sec-ch38-48-2) 第 3 款，同属 `手工推导` / `NUM`，其中三维两块窗口的满铺判据即 [@thm-ch38-octant-dilation-threshold]；
3. **外部重整化群、多重网格、自适应网格细化与八叉树文献归属（文献结果，未在本书形式化）**：统计物理中的块自旋粗粒化标度变换与重整化群（RG）不动点理论分别归属 L. P. Kadanoff（*Scaling Laws for Ising Models Near $T_c$*, *Physics* 2, 263, 1966）与 K. G. Wilson（*The Renormalization Group: Critical Phenomena and the Kondo Problem*, *Rev. Mod. Phys.* 47, 773, 1975）；偏微分方程多尺度松弛与多重网格（Multigrid）方法归属 A. Brandt（*Multi-Level Adaptive Solutions to Boundary-Value Problems*, *Math. Comp.* 31, 333, 1977）；按空间细化比同步加密局部时间步长（`1 : 2` Local Time-Stepping）的块结构自适应网格细化（AMR）归属 M. J. Berger & J. Oliger（*Adaptive Mesh Refinement for Hyperbolic Partial Differential Equations*, *J. Comput. Phys.* 53, 484, 1984）以及在粗细界面引入回流修正（refluxing）的 M. J. Berger & P. Colella（*Local Adaptive Mesh Refinement for Shock Hydrodynamics*, *J. Comput. Phys.* 82, 64, 1989）；守恒律在局部变化的时间与空间网格上的守恒逼近归属 S. Osher & R. Sanders（*Numerical Approximations to Nonlinear Conservation Laws with Locally Varying Time and Space Grids*, *Math. Comp.* 41, 321, 1983）；层次化四叉树与八叉树空间索引综述见 H. Samet（*The Quadtree and Related Hierarchical Data Structures*, *ACM Comput. Surv.* 16, 187, 1984）；加性元胞自动机在特征 $2$ 下的平方恒等式见 O. Martin, A. M. Odlyzko & S. Wolfram（*Algebraic Properties of Cellular Automata*, *Commun. Math. Phys.* 93, 219, 1984，引理 3.5 的证明中用到 $(x + x^{-1})^{2^j} \equiv x^{2^j} + x^{-2^j}$）；元胞自动机的精确粗粒化及素数状态数加性规则粗粒化到自身见 N. Israeli & N. Goldenfeld（*Computational Irreducibility and the Predictability of Complex Physical Systems*, *Phys. Rev. Lett.* 92, 074105, 2004，DOI `10.1103/PhysRevLett.92.074105`），`128` 号规则粗粒化到自身的例子见 N. Israeli & N. Goldenfeld（*Coarse-graining of cellular automata, emergence, and the predictability of complex systems*, *Phys. Rev. E* 73, 026203, 2006，DOI `10.1103/PhysRevE.73.026203`）；两处定位均按 arXiv 预印本（nlin/0309047、nlin/0508033）；
4. **分形同构层级架构模型、抽象几何化综合与开放系统边界（`MODEL` / `OPEN`）**：五元模型 $\mathfrak{H}_{\mathrm{Frac64}}$（[@def-ch38-fractal-isomorphic-hierarchy-model]）将传统异构分层栈与尺度无关 `ChairTile64` 同构层级相对照，并将模块封装、`OQR-0` 切口折叠与 `OKSG` 秩—零度投影统一诠释为商余粗粒化几何折叠属 **`MODEL`**；可逆粗细交界面在来流不独立时的定态与趋衡速率、可移动交界面在气体带碰撞时趋向不变测度的速率、在细侧带碰撞或须守恒质量、动量时的最小反射率，把法向动量还给气体时的相应结论，及八位窗口内的字级实现，体积填充型粗糙波前的工作集膨胀驱逐与跨卦限非局域算子综合严格保持红色 **`OPEN`**（[@prob-ch38-fractal-amr-flux-conservation-and-eviction]）。
:::

---

既然每一层分形尺度共享同一块 `ChairTile64` 空间原胞与同一套 64 位局部算子，这种**“分形同像原胞自动机”**与康威生命游戏、沃尔夫勒姆 `Rule 110` 等单尺度平坦网格上的经典元胞自动机究竟有何本质差异，又如何从几何上化解经典元胞自动机在工程可编程性上的长期困境？这正是下一节[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)即将展开的主题。

<a id="fractal-hierarchy-full-lab"></a>

::: {.viz src="fractal-isomorphic-hierarchy-1to2-renormalization-sandbox" height="620"}
完整实验室（`OMEGA//FRACTAL-HIERARCHY`）：串联五大分形同构层级实验卡——`heterogeneous-stack-vs-isomorphic-chairtile64-tower`（传统异构五层栈对比 `ChairTile64` 同构尺度塔与 `0o7521 ↔ 0o75215` 望远镜移位）、`one-to-two-renormalization-commutation-256`（洁净窗口下 `256 / 256` 态 `1 : 2` 重整化交换律对比 `72 / 256` 存在粗粒化分岔）、`roughness-syndrome-adaptive-refinement`（$\Sigma_{\mathrm{rough}}$ 检出 `bit 34` 微缺陷唤醒第 `5` 卦限）、`four-level-4096-cascade-4words-vs-64words`（$L_3 \to L_0$ 四层聚焦绕障与四种 $\mathsf{PDEP}_{42}$ 回写策略）及 `abstraction-as-rank-nullity-hierarchy-matrix`（抽象的三重秩—零化度投影矩阵）；支持三维旋转、八位窗口切换与证据抽屉核查。
:::
