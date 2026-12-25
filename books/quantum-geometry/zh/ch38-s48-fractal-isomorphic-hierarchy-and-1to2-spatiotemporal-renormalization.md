# 38.48 分形即同构多速率计算层级：消除“层间翻译税”的尺度无关算子、bit 42 无指针跨层升降梯、1 : 2 时空重整化交换律与四层 4096 空间按需聚焦 {#sec-ch38-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization}

> “分形在这里承担的正是‘层级（Hierarchy）’的角色；但它与传统计算机里的‘分层’有一个根本区别：传统计算机是‘异构分层’（每一层换一套规则与翻译协议），而这里的分形是‘同构层级’（从微观到宏观的所有层级，共用同一块几何结构与同一套 64 位算子）——每一层都是同一块 ChairTile64 积木，向上看是母层 bits 42..63 窗口里的 8 个传统二进制位，向下推门进去则是一整座 64 位的并行空间场，空间尺度每深潜一层，局部因果时钟就自然加快一倍。”

在[§38.42](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md)将图灵纸带折叠为 `ChairTile64` 立体原胞与 `ChairAddr64` 望远镜地址字、[§38.43](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md)建立免进位全场并行更新与双尺度 `bit 42` 母子穿喉调用、以及[§38.47](ch38-s47-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis.md)完成非冯·诺依曼空间代数架构对照之后，一个贯穿软件工程与计算机体系结构的深层结构问题浮出水面：**既然大型系统必须依靠“分层（Hierarchy）”来抑制状态爆炸，为什么传统计算机的分层栈总是伴随着指针解引用、页表遍历、系统调用上下文切换与序列化／反序列化的“层间翻译税”，而分形几何却能在无需更换底层算子的前提下组织多尺度计算？**

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A201**（TURN-210）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）点破了“异构分层”与“分形同构层级”的结构分野，并在有界工作负载模型内给出了精确的时空重整化定律。本节严格标定这一命题的适用边界：每一层 $L_k$ 复用同一块 `56 + 8 = 64` 位 `ChairTile64` 布局与同一个免进位六邻域传播算子 $\mathcal{F} = \operatorname{stepChair64}$，并在无墙自由场 $\mathrm{wall} = 0$、母层洁净窗口初态 $w_{\mathrm{parent}} = \mathsf{PDEP}_{42}(W_8)$（满足 $(w_{\mathrm{parent}} \mathbin{\&} \neg\mathrm{window42\_8}) = 0$）配子层膨胀初态 $w_{\mathrm{child}} = \mathsf{Inflate}(W_8)$ 下满足**母层单步窗口演化与子层两步全称粗粒化的 `1 : 2` 时空重整化交换恒等式**（在全部 $2^8 = 256$ 种八位窗口初态（`256 / 256`）上逐比特成立，而存在粗粒化则在 `72 / 256` 种波前边界态上提前触及棱邻（面对角）卦限的近源体素）。由于每次 `Inflate` 均将父层 `2×2×2` 窗口按线性尺度 `2×` 细化为子层 `4×4×4` 原胞，跨越三级下潜（$L_3 \to L_2 \to L_1 \to L_0$）后，`4×4×4` 的 $L_3$ 根域在完整 $L_0$ 微体素分辨率下覆盖 **`32³ = 32,768` 颗 $L_0$ 微体素 = `512` 枚稠密 `u64` 字**（而望远镜剥壳恒等式 $3584 + 448 + 56 + 8 = 4096 = 16^3$、合 `64` 枚 `u64` 字，严格对应将最末 `8` 格 $L_1$ 焦点窗展开为 `64` 格 $L_0$ 原胞之前的**三壳 `Chair44` 地址剖分**）；单焦点遍历仅驻留 `{L_3, L_2, L_1, L_0}` 共 **`4` 枚活跃 `u64` 焦点字**（相对 $L_1$ 分辨率下 `64` 字 $16^3$ 预展开网格为 **`16 : 1`**，而相对同分辨率稠密分辨 $L_0$ 微障碍所需的 `512` 字 $32^3$ 均匀 $L_0$ 细网格则达 **`128 : 1`** 活跃字缩减），实际硬件延迟、多焦点工作集膨胀与缓存驻留开销仍取决于具体实现。循本章四小节体例与四层认识论契约，[§38.48.1](#sec-ch38-48-1) 并列引述八项零公理冻结声明（`LEAN ✓ · 无公理`）作为全书结构基线参照，对比传统异构分层栈与 `ChairTile64` 分形同构层级并固定尺度无关算子；[§38.48.2](#sec-ch38-48-2) 并列引述十四项通用冻结声明（组级绿色 `LEAN ✓`）作为全书结构基线参照，建立 `bits 42..63` 无指针升降梯、三比特八进制望远镜移位（在 $A < 2^{61}$ 即前缀占用不超过 `61` 比特、足以容纳 `20` 层完整三比特八进制层级时无损往返）、洁净窗口下 `256 / 256` 态 `1 : 2` 时空重整化交换律的几何证明以及这一定律的适用范围（每轴两块的窗口上对任意块边长与步数成立，每轴三块起失效，改用国王步则在任意尺度上精确成立）；[§38.48.3](#sec-ch38-48-3) 定义检出 `1..7`/8 亚卦限部分占据的分形粗糙度综合征 $\Sigma_{\mathrm{rough}}$（与显式非零墙检测联立为联合细化判据 $\mathrm{wall} \neq 0 \lor \Sigma_{\mathrm{rough}}(w) \neq 0$），逐字核验 $L_3 \to L_0$ 四层按需细化（`4` 字对比预展开 `64` 字与全 $L_0$ 分辨率 `512` 字）与四种向上回写口径，并将软件封装、`Posit[X]` 切口折叠与 `OKSG` 降秩投影统一为“抽象的几何化”；[§38.48.4](#sec-ch38-48-4) 汇总分形同构层级模型 $\mathfrak{H}_{\mathrm{Frac64}}$、零浮点精确核验账本、非单调自适应网格通量守恒开放问题及四层认识论封账。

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
   题记说“空间尺度每深潜一层，局部因果时钟就自然加快一倍”。在六邻域步下，这句话在一个两块窗口与它的第 $k$ 层细化直接比较时成立（上式取 $b = 2^k$）；相邻的中间两层之间，粗的一层每轴已有四块以上，整拍上的相等不再对全部粗态成立，只剩单向的包含，三维无墙时粗层至多迟一个粗拍。若要求细图在每一层都恰是放大的粗图，$d\ge2$ 时就须换掉六邻域步。在无墙的无限格点上，考虑这样的步：每个亮格点亮一组固定的相对位置。其中半径为 $1$、且对坐标轴的全部置换与反射不变的，除恒空步与恒等步外只有国王步做得到。不限半径也不要求对称时，除恒空步外，做得到的恰是相对位置组成盒（各轴整数区间的乘积）的步，例如每轴只走 $0$ 或 $+1$ 的步（[§39.16.1](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md#sec-ch39-46-1) 的 [@rem-ch39-scale-exact-local-rules]，`手工推导`）。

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
设有 $N$ 组，最低坐标非负，低位轴数不超过该组的轴数。成本表有 $T+1$ 项，对 $0\le t\le T$ 的每个需求保存与逐组递推相同的最小成本或不可达结果。间隙为正时，每个非空仿射区间在每条余数行上各做一次前向与后向分块扫描。固定一个探点配置，计数模型给出初始化、各趟扫描与合并访问需求位置的次数至多为 $(9N+1)(T+1)$。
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

::: {.theorem #thm-ch38-cooperative-fill-four-row-equality lean="D5/S3/Combinatorics/Polycubes/FourRowParityEquality.four_row_parity_equality" title="两单位损失下的中点条件"}
考虑有限坐标盒上的四个仿射得分，各行系数为 $\pm 1$，偏移量为任意实数。每个区间的两个整数端点具有相同奇偶性，网格坐标须遵守相应奇偶性。设 $(x,t)$ 是由 $x$ 位于实数盒内且 $t$ 不超过每行得分所定义的集合的一个极点。若每个网格向量都有一行得分至多为 $t-2$，则 $x$ 恰有两个坐标偏离网格。两者分别是相邻网格值的中点。四行在 $x$ 处的得分均为 $t$，且这两个中点坐标上的行符号取遍四个符号对。
:::

对采用四个覆盖集且 $D\ge k$ 的矩形，以各混合组的聚合值为坐标，把符号一致的各组端点贡献计入偏移量。精确得分压缩把每个合法混合组向量扩展为原网格向量，并保持各行最低得分。该得分至多为 $P(r)$，故每个满足 $U(r)-P(r)=2$ 的极点最优解均满足本定理。

中点条件检验固定其余坐标后的相邻网格角点。例如在 $[0,2]^3$ 的偶网格上，取四行得分 $a+b+c-2$、$a-b+c$、$-a+b+c$ 和 $-a-b-c+2$。第一行与第四行的和为零，故实数上界为零。在 $(1,1,0)$ 四行均取等号，且面 $c=0$ 上的等号方程确定这个极点。该面上的相邻网格角点的最低得分为 $-2$。网格向量 $(0,0,2)$ 的最低得分为零，达到实数上界。

::: {.theorem #thm-ch38-cooperative-fill-four-row-even-radius lean="D5/S3/Combinatorics/Polycubes/FourRowEvenRadius.rectangle_even_radius" title="偶半径的舍入损失"}
设半径 $r$ 为偶自然数，并有一个由至多四个可行正集组成的非空覆盖族，使每个可行正集都包含其中一员。记混合组实数盒与原矩形格点的最优分数分别为 $U(r)$ 和 $P(r)$。可行符号族非空，实数最优值在极点取得。对任一最优极点，恰有下列一种情形。

- 所有混合坐标都是偶整数，且 $U(r)=P(r)$。
- 恰有三个严格内部的混合坐标，三者均为奇整数。其余混合坐标均为偶端点，且 $U(r)=P(r)+1$。

定理使用由覆盖族确定的所有实际混合组。每个混合模式是覆盖族的非空真子集，故四行时至多有十四种。距离可取任意自然数。
:::

偶半径下，每个混合区间是 $[0,n_W r]$，全同组给各行贡献共同的偶偏移 $C$。先从分数减去 $C$，再将分数和混合坐标除以二。在缩放盒中选一条紧约束，从其余紧约束中减去该行，除以二并按所选行的符号调整各列方向。这样得到至多三个内部坐标上的满列秩零一系统。非奇异方子式的行列式绝对值为一或二。绝对值二只在三阶出现，此时模二的唯一非零核向量是 $(1,1,1)$。[半整数顶点定理](lean:D5/S3/Combinatorics/Polycubes/FourRowVertex.half_grid_vertex) 因而给出两种情形：坐标和分数均为整数，或三个内部坐标和分数均为奇数的一半。整数情形乘回二得到合法的偶格点。后一情形中 $U(r)-C$ 为奇数，而原格点分数为偶数，四行上界迫使奇数损失恰为一。上文的星形例子在半径二达到此损失。偶半径条件保证缩放后的端点为整数，也保证原格点分数有共同的偶性。

加入第五个覆盖正集后，严格内部的混合坐标最多可有四个，分母三也能出现。

::: {.theorem #thm-ch38-cooperative-fill-five-row-denominator lean="D5/S3/Combinatorics/Polycubes/FiveRowVertex.common_denominator_vertex" title="五条覆盖行的共同分母"}
设有限个坐标的端点均为整数，至多五条仿射得分行的系数均为 $\pm1$，各行的整数偏移有共同奇偶性。得分多面体的任一极点，其坐标与分数都可由同一个 $d\in\{1,2,3\}$ 清除分母。矩形混合组有整数端点，全同组对各行贡献相同偏移，因此该结论适用于任意自然数半径。
:::

::: proof
固定端点坐标，再减去一条紧参考行，消去分数，得到严格内部坐标上的满列秩零一系统。共同偏移奇偶性使除以二后的右端仍是整数。用单位块将一枚非奇异方子式补成四阶零一矩阵 $A$。记全一矩阵为 $J$，给 $J-2A$ 添上全一的首行和首列，所得符号矩阵 $B$ 的行列式为 $16\det A$。其 Gram 行列式满足 $\det(B)^2\le 5^5<64^2$，因而 $|\det A|\le3$。伴随矩阵恒等式表明，乘这个子式行列式的绝对值可清除内部坐标的分母，再代入参考行，同一个倍数也清除分数的分母。 完整证明由 Lean 内核检查。
:::

五轴星形矩形可达到这个分母。取左边距全为一，右边距为 $(4,2,2,2,2)$，距离为九。可行正集须使权重 $(3,1,1,1,1)$ 的和至少为四，故极小正集是四个中心与叶的二元组，以及全体四叶。半径二时每个混合组只有一轴。将四条中心与叶的约束各取一次、全叶约束取两次，若分数为 $s$、中心坐标为 $x_0$，便有 $6s\le2x_0\le4$。中心取二、各叶取 $2/3$ 时每行得分都为 $2/3$，取等方程唯一确定这个点，故真实矩形的最优极点可以需要分母三。原格点允许各坐标取零，得分为零。此半径的格点得分均为偶数且受实数上界 $2/3$ 约束，所以零就是原格点最优分数。

在偶半径下，可以用同一个混合坐标格点达到不超过实数最优值的最大偶数得分。

::: {.theorem #thm-ch38-cooperative-fill-five-row-even-radius lean="D5/S3/Combinatorics/Polycubes/FiveRowEvenRadius.rectangle_even_floor" title="偶半径下五条覆盖行的精确格点得分"}
设半径 $r$ 为偶自然数。设某个非空族由至多五个可行正集组成，且每个可行正集都包含其中一员。原符号族非空。在实数混合组盒内，最大化计入全同组共同偏移的最小行得分，所得最优值记为 $U(r)$。把得分作为附加变量并要求它不超过任何一行，所得多面体有一个极点达到该最优值。记原格点上针对全体可行符号的最优分数为 $P(r)$。则

$$
P(r)=2\left\lfloor\frac{U(r)}2\right\rfloor,
\qquad
U(r)-P(r)\in\{0,2/3,1,4/3\}.
$$
:::

::: {.proof}
全同组给各行贡献共同的偶偏移。先从分数中减去该偏移，再把分数和混合坐标同时除以二，所得盒的端点为整数。最优极点有一个不超过三的共同分母，紧行差分限制了非整数坐标上的符号组合。从邻近整数角点中可以选出一点，使各行得分均不低于缩放后最优值的向下取整。将坐标乘回二，就恢复了格点奇偶性。精确成员压缩把角点提升为原格点上的探针。原格点的得分均为偶数，因而得到等式。

完整证明由 Lean 内核检查。
:::

上文五轴例子在半径二和四分别达到损失 $2/3$ 和 $4/3$。半径四时，同一个加权和给出实数上界 $4/3$。中心取四、各叶取 $4/3$ 即达到该值。零探针达到不超过该最优值的最大偶数得分。上文四行星形例子达到损失一，半径零的损失为零。

奇半径下，实数最优值与原格点最优值可相差超过二。同一覆盖条件给出适用于两种奇偶性的锐界。

::: {.theorem #thm-ch38-cooperative-fill-five-row-sharp-loss lean="D5/S3/Combinatorics/Polycubes/FiveRowSharpRounding.rectangle_sharp_loss" title="五条覆盖行的锐舍入界"}
设距离和半径均为自然数。设某个非空族由至多五个可行正集组成，且每个可行正集都包含其中一员。原符号族非空，实数得分多面体有一个最优极点。其得分 $U(r)$ 与原格点最优得分 $P(r)$ 满足
$$
0\le U(r)-P(r)\le \frac73.
$$
:::

::: {.proof}
从每个混合坐标减去其下端点，从得分减去下端点处的参考行得分，再把坐标与得分同时除以二，得到整数端点和整数行偏移。最优极点至多有四个非整数坐标。若恰有四个，五行都紧，定向后的坐标小数部分须满足共同的余数条件。共同分母界把缩放后的分母限制为二、四或六的因数。核查相邻整数角点可找出一点，使每行损失均不超过 $7/6$。至多三个坐标非整数时，到最近整数的距离与反向角点就给出此界。把同一个得分提升回原奇偶格点，恢复因子二。

完整证明由 Lean 内核检查。
:::

这个上界何时取到，取决于最优极点处四个混合坐标的小数部分，以及五条覆盖行在这四个方向上的符号。

::: {.theorem #thm-ch38-cooperative-fill-five-row-sharp-equality lean="D5/S3/Combinatorics/Polycubes/FiveRowEquality.rectangle_exceptional_shape_iff" title="五行锐界的等号条件"}
设距离 $D$ 和半径 $r$ 均为自然数。设非空覆盖族由至多五个可行正集组成，且每个可行正集都包含其中一员。记 $U(r)$ 为实数混合组的最优得分，$P(r)$ 为原格点的最优得分。固定实数得分多面体的任一最优极点。从每个混合坐标减去区间下端点，再除以二。每个非整数坐标的正向取为从最近整数指向该点的方向。

损失 $U(r)-P(r)$ 为 $7/3$ 当且仅当恰有四个非整数坐标，到最近整数的距离依次为 $(1/6,1/3,1/3,1/3)$，且按这一列顺序，五条覆盖行的定向系数可经行重排写成

$$
\begin{pmatrix}
-1&-1& 1& 1\\
-1& 1&-1& 1\\
-1& 1& 1&-1\\
 1&-1&-1&-1\\
 1& 1& 1& 1
\end{pmatrix}.
$$
:::

::: {.proof}
共同余数检验给出这四列和五条紧行，其余坐标均在端点。以归一化最优得分的向下取整值为零，最近整数点处的行偏移为 $(0,0,0,1,-1)$。权重 $(1,1,1,2,1)$ 消去四个内部方向。若有正权向内列，小步移动并调整内部坐标就能提高共同分数，违反最优性。负权列的整数步会使加权余量低于零，零权列的整数步可并入内部坐标。五条不等式随后排除归一化整数得分零，而最近整数点达到 $-1$。实数得分为 $1/6$，乘回二得到损失 $7/3$。

完整证明由 Lean 内核检查。
:::

下面的五轴矩形给出等号的一个实例。取权二轴为第一列、三条轻轴为其余三列，归一化后的最近整数距离正好为 $(1/6,1/3,1/3,1/3)$。

::: {.theorem #thm-ch38-cooperative-fill-five-row-sharp-example lean="D5/S3/Combinatorics/Polycubes/FiveRowSharpness.rectangle_loss_attained" title="达到五行锐界的矩形"}
取左边距全为一、右边距 $(2,2,2,3,4)$、距离十、半径五。原格点最优值为 $P(5)=1$，实数最优极点的得分为 $U(5)=10/3$。
:::

::: {.proof}
三条轻轴的权重都是一，两条重轴的权重分别为二和三。需求为五，极小正集为三条轻轴和权二轴组成的集合、每对轻轴和权三轴组成的集合，以及两条重轴组成的集合。记轻轴坐标之和为 $s$，两条重轴的坐标依次为 $d,e$。首行与末行的得分之和为 $2d$。三条轻轴配对行与末行的得分之和为 $4e-2d$。所以共同得分的六倍不超过 $4e\le20$。轻轴坐标均取 $5/3$，重轴坐标取 $10/3,5$，得分达到 $10/3$。

由精确成员压缩，只需考察非负的分组格点，其坐标均为奇数。若得分至少为三，则 $2d\ge6$ 且 $4e-2d\ge12$。因 $e\le5$，奇偶性迫使 $d=3$。首行和末行继而给出 $s=e$，各轻轴坐标又至多为 $e-3$。若 $e\le3$，便无满足条件的正奇数。若 $e=5$，各轻轴坐标只可取一，其和无法等于五。轻轴坐标均取三、重轴坐标均取五可达到得分一。

完整证明由 Lean 内核检查。
:::

对同一矩形改变半径，取到锐界的情形会周期性重现。

::: {.theorem #thm-ch38-cooperative-fill-five-row-radius-spectrum lean="D5/S3/Combinatorics/Polycubes/FiveRowRadiusSpectrum.original_rectangle_loss" title="锐界矩形的精确半径损失"}
仍取左边距全为一、右边距 $(2,2,2,3,4)$、距离十，令 $r$ 为自然数。半径一的损失为零。其余半径按 $r$ 除以六的余数 $0,1,2,3,4,5$，损失 $U(r)-P(r)$ 依次为

$$
0,\quad 5/3,\quad 4/3,\quad 1,\quad 2/3,\quad 7/3.
$$

因此，恰在 $r\equiv5\pmod 6$ 时达到五行锐界。
:::

::: {.proof}
除半径一外，上例的两个行和给出 $U(r)\le 2r/3$，三条轻轴各取 $r/3$，两条重轴取 $2r/3,r$，即达此界。在半径一，每个分组坐标都固定为一，两个最优得分均为 $-1$。由[两个最优值的精确公式](lean:D5/S3/Combinatorics/Polycubes/FiveRowRadiusSpectrum.original_rectangle_optima)可知，偶半径的格点最优值是 $2\lfloor r/3\rfloor$。对奇半径 $6n+1,6n+3,6n+5$，原格点最优值分别是 $4n-1,4n+1,4n+1$。

最后一类揭示了损失达到锐界的原因。若 $r=6n+5$ 时得分达到下一个奇数 $4n+3$，两个行和及权二坐标的奇偶性便迫使这个坐标取 $4n+3$。首行和末行随即迫使三条轻轴的坐标和等于权三坐标 $e$。三条配对行与奇偶性又给出每个轻轴坐标至多为 $e-(4n+4)$，因此 $e\ge 6n+6$，超出半径。反过来，三条轻轴各取 $2n+3$，两条重轴取 $4n+5,6n+5$，就得到 $4n+1$。

完整证明由 Lean 内核检查。
:::

在固定矩形中，同一个全网格最优得分也决定满铺时间的边长修正。

**锐界矩形的最小边长步长。** 仍取左边距全为一、右边距 $(2,2,2,3,4)$，最近粗粒曼哈顿距离为十。在无墙的整块源模型中，记 $F_b$ 为某个符合条件的源族能铺满边长为 $b$ 的整个目标块的最早时刻。对每个正整数边长 $b$，都有 $F_{b+6}=F_b+47$。更一般地，给定正整数 $q,K$ 和整数 $c$，等式 $F_{b+q}=F_b+c$ 对每个 $b\ge K$ 成立，当且仅当 $6\mid q$ 且 $6c=47q$。

取半径 $r=b-1$。[最早满铺时刻与格点得分恒等式](lean:D5/S3/Combinatorics/Polycubes/ComplementaryFillShift.least_tick_grid_identity)给出 $2F_b=15r+20+P(r)$。[原格点最优值公式](lean:D5/S3/Combinatorics/Polycubes/FiveRowRadiusSpectrum.original_rectangle_optima)表明半径加六时得分增加四，所以 $2F_b$ 增加 $94$，起始边长为一时也成立。对于另一组递推，从 $b\ge K$ 出发，走六次 $q$ 步与走 $q$ 次六步到达同一边长，所以 $6c=47q$。六与四十七互素，故 $6\mid q$。反过来，迭代六步递推即可从边长一起得到每个六的倍数所对应的增量。[仿射步长判据](lean:D5/S3/Combinatorics/Polycubes/OptimalFillShiftCertificate.affine_shift_certificate)采用同样的比较。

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

只要有已验证的仿射尾部递推，同一计算也可以直接使用它给出的 $q,K,c$。左余量为 $(1,1,1,1)$、右余量为 $(4,2,2,2)$ 且 $D=7$ 时，方向可行当且仅当首轴取正，或后三轴均取正。令 $u=b-1$。一对互补可行方向在每个探点至少能节省 $2u$。当 $u$ 为偶数时，各坐标均为 $u/2$ 的探点取到这个界。当 $u$ 为奇数且 $u\ge3$ 时，首坐标为 $(u-3)/2$、后三个坐标均为 $(u-1)/2$ 的探点也取到该界。宽度为二时，首轴取正允许后三轴各节省一拍，而全零探点把节省量限制在三拍。因此时刻判据给出 $F_2=11$，其余正宽度均有 $F_b=5b+2$，从而 $p=1$，$B_\ast=3$。 步长二、四和十二的最终增量分别为 $10$、$20$ 和 $60$ 拍。从边长二出发，实际增量分别为 $F_4-F_2=11$、$F_6-F_2=21$ 和 $F_{14}-F_2=61$ 拍。这是 [@thm-ch38-cooperative-fill-complementary-family] 中 $m=3$ 的情形。

若只将右余量改为 $(3,2,2,2)$，奇偶参数族定理给出 $F_b=5b+2+\lfloor(b-1)/4\rfloor$。最小步长为 $4$，增量为 $21$，递推从宽度 $1$ 起成立。 取经验证的阈值 $K=33$，[对这些精确时刻做二分查找](lean:D5/S3/Combinatorics/Polycubes/FillShiftOnsetSearch.star_and_triple_onset)同样返回一。

::: {.theorem #thm-ch38-cooperative-fill-five-row-common-shift lean="D5/S3/Combinatorics/Polycubes/FiveRowCommonWidthShift.common_step_twelve" title="五行包含覆盖的共同十二步平移"}
在无墙的整块源模型中，设最近粗粒曼哈顿距离至少为双侧轴数 $k$。设存在一个由至多五个可行正集组成的非空族，使每个可行正集都包含这个族的一个成员。记 $F_b$ 为最早可达的满铺时刻，置 $M=\operatorname{lcm}(1,\ldots,(k+1)!)$。则存在取决于实例的整数 $a$，使
$$
F_{b+12}=F_b+a
$$
对每个正奇数边长以及每个 $b\ge3kM+1$ 成立。
:::

在偶半径 $2j$ 处，分组实数最优值为 $jU_2$，格点得分为 $2\lfloor jU_2/2\rfloor$。半径二的差值属于 $\{0,2/3,1,4/3\}$，故 $3U_2$ 为整数，$P(2j+12)-P(2j)=6U_2$。最早满铺时刻恒等式给出奇数边长上的精确增量。拼接探点为其他边长给出同一下界。从阈值起，一般仿射递推固定了同一速率，使这个下界取等。

::: {.theorem #thm-ch38-cooperative-fill-five-row-least-common-shift lean="D5/S3/Combinatorics/Polycubes/FiveRowCommonWidthShift.common_width_shift_iff" title="十二是最小的正共同最终步长"}
正步长 $q$ 对这一类中的每个矩形都给出最终恒定的时间增量，当且仅当 $12\mid q$。增量和阈值可以随矩形而变。四行星形的左边距全为一、右边距为 $(3,2,2,2)$、距离为七，其边长 $1+4m$ 的最早满铺时刻是 $7+21m$。锐界五行矩形在边长 $1+6m$ 的最早满铺时刻是 $10+47m$。分别在相同的边长区间内与一个最终步长 $q$ 比较，便得到 $4\mid q$ 和 $6\mid q$。迭代十二步递推即可得到十二的每个倍数。
:::

覆盖行更少时，最小的共同步长会缩短。以下仍固定无墙整块源矩形，最近粗曼哈顿距离 $D$ 可达且 $D\ge k$，其中 $k$ 是双侧轴数。覆盖族非空，其中每一行都是可行正集，并且每个可行正集都包含覆盖族中的一行。 [覆盖搜索](lean:D5/S3/Combinatorics/Polycubes/ThresholdCoverSearch.rectangle_cover_search) 以各轴余量差为权重，并使用 [@thm-ch38-cooperative-fill-gap-count] 中的门槛 $T$。搜索按余量差从大到小考虑各轴。若计入全部剩余余量差仍达不到 $T$，便剪掉该分支；首次达到 $T$ 时，返回该分支已选的正集。最后选中的余量差是最小值之一，故删去任何已选轴都会使正集失去可行性。门槛为零时，覆盖族只有一行，该行为空集。若门槛超过余量差总和，可行族和返回的覆盖族都为空。极小可行集不足五个时，搜索返回全部极小可行集作为覆盖。若找到五个互异的极小可行集，任一可行覆盖都至少有五行，因为每个极小可行集都必须是覆盖的一行。对 $k$ 条双侧轴，若返回 $r$ 行，至多访问 $1+2kr$ 个搜索节点。排序、集合解码、整数运算的位复杂度和精确时刻求值的成本另计。

::: {.theorem #thm-ch38-cooperative-fill-three-row-common-shift lean="D5/S3/Combinatorics/Polycubes/ThreeRowCommonWidthShift.common_step_two" title="三行覆盖的共同两步递推"}
覆盖族至多有三行时，$F_{b+2}-F_b$ 在每个正奇数边长上都等于同一个整数，也在每个 $b\ge3kM+1$ 上等于该整数。这里 $M=\operatorname{lcm}(1,\ldots,(k+1)!)$。
:::

::: {.theorem #thm-ch38-cooperative-fill-four-row-common-shift lean="D5/S3/Combinatorics/Polycubes/FourRowCommonWidthShift.common_step_four" title="四行覆盖的共同四步递推"}
覆盖族至多有四行时，$F_{b+4}-F_b$ 在每个正奇数边长上都等于同一个整数，也在每个 $b\ge3kM+1$ 上等于该整数。
:::

在三行情形，偶半径上的一分舍入损失需要有三个内部坐标，而极点有三个内部坐标就至少需要四行紧约束。因此半径 $2j$ 的格点得分恰为 $jU_2$。在四行情形，$U_2$ 仍是整数，偶半径取整公式给出 $P(2j+4)-P(2j)=2U_2$。这两条得分递推经最早时刻恒等式给出正奇数边长上的增量。对任一正边长，拼接相应的最优偶半径探针给出同一增量的下界。在边长一处比较可知，十二步增量等于六次两步增量或三次四步增量。从 $3kM+1$ 起，同一个十二步增量恰好是这些下界之和，因此每一步都取等号。

::: {.theorem #thm-ch38-cooperative-fill-three-row-least-common-shift lean="D5/S3/Combinatorics/Polycubes/ThreeRowCommonWidthShift.common_width_shift_iff" title="三行覆盖的最小正共同最终步长为二"}
正步长 $q$ 对至多三行覆盖的每个矩形都给出最终恒定的时间增量，当且仅当 $2\mid q$。增量和开始边长可以随矩形而变。
:::

::: {.theorem #thm-ch38-cooperative-fill-four-row-least-common-shift lean="D5/S3/Combinatorics/Polycubes/FourRowCommonWidthShift.common_width_shift_iff" title="四行覆盖的最小正共同最终步长为四"}
正步长 $q$ 对至多四行覆盖的每个矩形都给出最终恒定的时间增量，当且仅当 $4\mid q$。增量和开始边长可以随矩形而变。
:::

充分性来自递推的迭代。对三行上限，取左边距 $(1,1,1)$、右边距 $(3,2,2)$、距离五的互补两行矩形。其奇偶两支有不同的稳定偏移，排除奇步长。对四行上限，上面的星形矩形给出 $F_{1+4m}=7+21m$。取模四余一且已进入稳定区间的边长，比较四次 $q$ 步与 $q$ 次四步。若 $q$ 步的整数增量是 $a$，就有 $4a=21q$，故 $4\mid q$。这些最小步长描述整类矩形。固定其中一个矩形，仍可用周期字判据确定它自己的最小步长与最早起点。

::: {.theorem #thm-ch38-four-width-onset-search lean="D5/S3/Combinatorics/Polycubes/FillShiftOnsetSearch.rectangle_four_onset" title="用二分查找确定四步递推的最早起点"}
沿用 [@thm-ch38-cooperative-fill-four-row-common-shift] 的前提，令 $a=F_5-F_1$、$K=3kM+1$。给定精确的最早满铺时刻，搜索返回使每个 $w\ge B$ 都满足 $F_{w+4}=F_w+a$ 的最小正整数 $B$。搜索至多做 $\lceil\log_2 K\rceil$ 次区块检查，每次至多查询四对精确时刻。
:::

令 $J=\lfloor K/4\rfloor+1$，记 $T_w=F_{w+4J}-Ja$。每个 $w+4J$ 都落在已证的稳定区间，因此 $T_{w+4}=T_w+a$。对所有正边长，增量下界 $F_{w+4}\ge F_w+a$ 给出 $F_w\le T_w$。若 $F_w=T_w$，则 $F_{w+4}$ 介于相等的两端 $F_w+a$ 与 $T_{w+4}$，因而同一余类的后续边长都继续相合。反过来，从稳定边长迭代 $J$ 次递推便得到相合。从 $B$ 起的四步增量全部等于 $a$，当且仅当 $w=B,B+1,B+2,B+3$ 时都有 $F_w=T_w$。这一判据随 $B$ 增大而保持成立，且在 $K$ 处成立，故可用二分查找确定最早起点。查询次数的上界把取得精确时刻的成本留作单独计算。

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

左余量为 $(1,1,1,1)$、右余量为 $(4,2,2,2)$ 且 $D=7$ 时，每个可行符号都满足 $\sigma\cdot(3,1,1,1)\ge0$。半径一时，第一坐标为正、其余三坐标任意的可行符号迫使 $y_0\ge |y_1|+|y_2|+|y_3|=3$，超出箱的范围。因此 $(p,R_\ast)=(1,3)$。对称余量 $L=R=(2,2,2,2)$ 在同一距离 $D=7$ 下使所有符号都可行。探点 $y$ 的最小内积为 $-\sum_i|y_i|$，在每个奇半径格点箱中的最大值均为 $-4$，半径一即取得。故 $F_b=7b-4\lfloor b/2\rfloor$，且 $(p,R_\ast)=(2,1)$。最小步长对应的增量分别为 $5$ 和 $10$ 个时刻。两例同为 $k=4$、$D=7$、增长率 $5$。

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

两个不可比较的覆盖行有公共轴或并集外的轴时，也能确定最早稳定边长。沿用无墙整块源模型。设每个可行正轴集合都包含两个不可比较的可行集合 $S,T$ 中的一个，且 $|S\setminus T|\le |T\setminus S|=m$。记 $c=|S\cap T|$，$d$ 为 $S\cup T$ 之外的双侧轴数，$D$ 与 $k$ 仍表示最近距离和双侧轴数。

在双侧轴上采用对齐符号。正号选择较大的边距，相等时选择右边距。以两个边距之差的绝对值作为该轴符号的权重。当带符号的加权和至少为 $2D-B$ 时，该方向可行，其中 $B$ 在每条双侧轴上计入两个边距之和，在其余各轴上计入可用边距的两倍。该方向的正集是对齐符号为正的双侧轴集合。对每个正边长 $b$，$F_b$ 是矩形内某个整块源族填满整个目标块所需的最少步数。该源族到目标的最近粗格曼哈顿距离恰为 $D$。

::: {.theorem #thm-ch38-two-row-width-onset lean="D5/S3/Combinatorics/Polycubes/TwoRowWidthOnset.two_row_exact_width_onset" title="两行覆盖的偶数步长最早稳定边长"}
给定正偶数步长 $q$ 和正起始边长 $K$，递推 $F_{b+q}=F_b+g$ 在所有 $b\ge K$ 上有恒定增量，当且仅当
$$
K\ge m-((m+1)\bmod 2).
$$
最小的 $K$ 是不超过 $m$ 的最大奇数。
:::

::: {.proof}
在偶半径 $r$ 的非负分组得分盒中，两个覆盖行得分取平均，独占坐标的贡献相消，剩余得分至多为 $cr$。把公共坐标置于 $r$、其余坐标置于零，即在奇偶网格上达到此值。在奇半径，[奇格点定理](lean:D5/S3/Combinatorics/Polycubes/OddClassBoundaryFill.odd_rectangle_cutoffs)给出 $|S\setminus T|=1$ 以及
$$
P(r)=cr-d-\max\bigl(m-r,(m+1)\bmod 2\bigr).
$$
对正偶数步长，[逐宽度判据](lean:D5/S3/Combinatorics/Polycubes/TwoRowWidthOnset.two_cover_even_shift_iff)给出偶半径处立即达到最终增量 $(q/2)(2D-k+c)$。奇半径处的增量达到最终值，当且仅当 $m-r\le (m+1)\bmod 2$。代入 $r=b-1$ 得到最早稳定边长。在足够大的正奇数边长处，已知精确增量固定了整段尾部若恒定时的增量值。
:::

由于 $m+1\le k$，这类矩形中最大的最早稳定边长为 $\max(1,2\lfloor k/2\rfloor-1)$。[互补边距族](#thm-ch38-cooperative-fill-complementary-family)取 $m=k-1$ 达到此值。其左边距全一、右边距 $(k,2,\ldots,2)$ 且 $D=2k-1$。前面的互补判据也给出了该族的奇数步长情形。

奇数边长步长会交换半径的奇偶性。从两支中扣除共同的线性增长后，只有两支的稳定常数项相等，整段尾部才有同一个增量。

::: {.theorem #thm-ch38-two-row-odd-width-shift lean="D5/S3/Combinatorics/Polycubes/TwoRowOddWidthShift.two_row_odd_width_shift_iff" title="两行覆盖的奇数步长精确判据"}
仍考虑同一个有两个不可比较覆盖行的固定矩形。记 $m$ 为较大的独占轴数，$d$ 为两个覆盖行并集外的双侧轴数。给定正奇数步长 $q$、正起始边长 $K$ 和整数增量 $g$，递推 $F_{b+q}=F_b+g$ 在每个 $b\ge K$ 上成立，当且仅当
$$
d=0,\qquad m\text{ 为奇数},\qquad K\ge m,
\qquad 2g=q(2D-k+c).
$$
:::

::: {.proof}
从二步递推的最早起点起，在 $2F_{r+1}$ 中扣除 $(2D-k+c)r$，偶半径支的常数项为 $2D$，奇半径支的常数项少 $d+((m+1)\bmod 2)$。奇数步长交换两支，因此两种奇偶起点给出同一增量，当且仅当这个差为零。奇数步长递推连续应用两次，也给出从同一边长开始的偶数步长递推，故偶数步长定理提供必要的起点下界。当 $d=0$ 且 $m$ 为奇数时，两支的常数项从边长 $m$ 起都相等。
:::

左边距全一、右边距 $(7,4,2,2,2)$、$D=14$ 时，极小可行正集为 $\{1,2\}$ 与 $\{1,3,4,5\}$。每个可行方向都要选第一轴，并在第二轴与其余三条较轻的轴之间选一整组。此时 $m=3$、$d=0$，最小步长为一，从边长三起增量为十二。再加一条两侧边距均为一的轴，并取 $D=15$，两个极小可行正集仍相同，新轴在其并集之外。最早稳定边长仍为三，最小步长变为二，增量为二十五。

## 38.48.3 分形粗糙度综合征 $\Sigma_{\mathrm{rough}}$、四层按需聚焦级联（`4` 焦点字对比 `16³ / 64` 字预展开剖分与 `32³ / 512` 字 `L0` 细网格）与“抽象的几何化” {#sec-ch38-48-3}

存在粗粒化与全称粗粒化之间的分岔非但不是缺陷，反而直接给出了无需外部启发式即可在寄存器内按位异或算出的**自适应网格细化（AMR）局部触发器**（以下粗糙度性质与四层级联字值均属 **`手工推导` / `NUM`**；将三类跨层投影统一为抽象几何化属 **`MODEL`**）：

1. **分形粗糙度综合征 $\Sigma_{\mathrm{rough}}$ 与单体素微缺陷精确定位（`手工推导` / `NUM`）**：
   定义任意子层字 $C_{64} \in \mathrm{u64}$ 的 `8-bit` **分形粗糙度综合征（Fractal Roughness Syndrome）**为两种粗粒化读出的按位异或：

   $$
   \Sigma_{\mathrm{rough}}(C_{64}) \;:=\; \mathsf{Coarsen}_{\exists}(C_{64}) \;\oplus\; \mathsf{Coarsen}_{\forall}(C_{64}) \;\in\; \mathbb{B}^8. \tag{38.48.5}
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
\mathfrak{H}_{\mathrm{Frac64}} \;:=\; \bigl(\mathcal{F}_{\mathrm{scale}},\; \mathcal{E}_{42},\; \mathcal{R}_{1:2},\; \Sigma_{\mathrm{rough}},\; \mathcal{C}_{L_3\to L_0}\bigr), \tag{38.48.6}
$$

其中：

1. **尺度无关场算子 $\mathcal{F}_{\mathrm{scale}}$**：所有层级 $L_k$ 共享同一块 `56 + 8 = 64 bits` `ChairTile64` 寄存器拓扑与式（38.48.1）的免进位六邻域算子 $\operatorname{stepChair64}(\mathrm{wall}, f)$；
2. **`bits 42..63` 无指针跨层升降梯 $\mathcal{E}_{42}$**：由式（38.48.2）–（38.48.3）的 $(\mathsf{PEXT}_{42}, \mathsf{PDEP}_{42}, \mathsf{Inflate}, \mathsf{Coarsen}_{\exists}, \mathsf{Coarsen}_{\forall})$ 配三比特八进制望远镜移位 $\operatorname{levelDown}(A,s_3) = (A\ll 3)\mathbin{|}(s_3\mathbin{\&}7)$ 与 $\operatorname{levelUp}(A') = A'\gg 3$（在 $A < 2^{61}$ 即前缀占用不超过 `61` 比特、足以容纳 `20` 层完整三比特八进制层级时于 `u64` 上精确无损往返）构成；
3. **`1 : 2` 时空重整化交换律 $\mathcal{R}_{1:2}$**：在无墙自由场 $\mathrm{wall}=0$ 及洁净窗口初态 $w_{\mathrm{parent}}=\mathsf{PDEP}_{42}(W_8)$（$(w_{\mathrm{parent}}\mathbin{\&}\neg\mathrm{window42\_8})=0$）、子层膨胀初态 $w_{\mathrm{child}}=\mathsf{Inflate}(W_8)$ 下满足式（38.48.4），母层窗口 `1` 拍演化恒等于子层膨胀后 `2` 拍演化的全称粗粒化 $\mathsf{Coarsen}_{\forall}$；
4. **分形粗糙度综合征与联合细化触发器 $\Sigma_{\mathrm{rough}}$**：由式（38.48.5）$\mathsf{Coarsen}_{\exists} \oplus \mathsf{Coarsen}_{\forall}$ 直接检测 `1..7`/8 亚卦限部分占据非均匀性，并与显式非零墙检测 $\mathrm{wall} \neq 0$ 组成联合细化判据 $\mathrm{wall} \neq 0 \lor \Sigma_{\mathrm{rough}}(w) \neq 0$ 驱动按需深潜细化；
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

::: {.problem #prob-ch38-fractal-amr-flux-conservation-and-eviction title="非单调可逆动力学下异步 1 : 2 粗细网格边界的通量守恒匹配、全空间满粗糙度波前下的工作集膨胀（4 → 64 / 512 字）与寄存器驱逐策略及跨卦限非局域算子（OPEN）"}
将 `ChairTile64` 分形同构层级推广至一般物理偏微分方程与大规模多焦点硬件调度时，三项核心课题严格保持开放（`OPEN`）：

1. **非单调可逆或振荡动力学下 `1 : 2` 粗细网格界面的守恒通量重同步**：式（38.48.4）的 `256 / 256` 交换恒等式建立在无障碍单调布尔可达闭包 $\mathcal{F}_0$ 与洁净窗口初态上。对守恒律的有限体积离散，局部时间步进的守恒格式［Osher & Sanders 1983］与粗细界面上的回流修正（refluxing）［Berger & Colella 1989］已是标准方法（`文献结果`）。开放的是本节的布尔位场：对可逆格子气一类非单调可逆规则，如何在 `bits 42..63` 升降梯与异步 `1 : 2` 子循环的交界处同时保持守恒量与可逆性，本节尚未给出构造；
2. **分形满粗糙度湍流波前下的工作集膨胀与硬件缓存驱逐策略**：`4` 枚活跃焦点字相对 $L_1$ 分辨率预展开 `64` 字网格（`16 : 1`）与同分辨率均匀全 $L_0$ 细网格 `512` 字（`128 : 1`）的缩减比依赖单焦点局部细化假设；当 $\Sigma_{\mathrm{rough}} \neq 0$ 遍布空间形成体积填充型波前时，活跃叶节点将退化回 $L_1$ 尺度的 `64` 枚乃至完整 $L_0$（$32^3$）尺度的 `512` 枚（一般 $d$ 级细化下为 $8^d$ 枚）`u64` 字，其在有限物理寄存器文件与缓存层次下的动态分裂／合并驱逐协议尚待实测；
3. **超越最近邻六模板的跨卦限非局域算子升降规则**：长程库仑／引力势或高阶谱算子在 `bits 42..63` 单一八位窗口外还需与同层相邻砖交换 `16-bit` 边界面晕圈及多极矩摘要，其免指针多尺度代数综合仍待进一步形式化。
:::

::: {.remark #rem-ch38-fractal-hierarchy-epistemic-boundary title="重整化群块自旋变换、多重网格法、局部时间步进自适应网格细化（AMR）与八叉树文献归属及四层认识论封账"}
本节严格恪守全书四层认识论边界契约（对应原始命题总账 **[A201](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-210`］；外部统计物理重整化群、数值多重网格、AMR 与空间数据结构文献归属第 3 款，非单调通量守恒、满粗糙度工作集驱逐与长程非局域算子保持第 4 款及 [@prob-ch38-fractal-amr-flux-conservation-and-eviction] 的 `OPEN` 状态）：

1. **机器验证结构基线参照（本版锁文件解析出的提交）**：并列引作全书结构基线参照的 [@thm-ch38-fractal-hierarchy-omega-axiom-free-anchors] 之 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表全为 `[]`）与 [@thm-ch38-fractal-hierarchy-renorm-page-pinching-anchors] 之 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格覆盖其各自陈述的数学结论。[@thm-ch38-chairtile64-window-roundtrips] 给出本节的两条窗口往返恒等式。
2. **零浮点精确 `1 : 2` 重整化交换律与四层级联账本（`手工推导` / `NUM`）**：洁净母窗前提 $(w_{\mathrm{parent}}\mathbin{\&}\neg\mathrm{window42\_8})=0$ 与膨胀子层 $w_{\mathrm{child}}=\mathsf{Inflate}(W_8)$ 下 $\mathcal{F}_0$ 与 $\mathsf{Coarsen}_{\forall}$ 在全部 `256 / 256` 种宏观窗口初态上的 `1 : 2` 时空重整化交换恒等式、$\mathsf{Coarsen}_{\exists}$ 在 `72 / 256` 态上触及棱邻（面对角）卦限的波前分岔、`256 / 256` 零粗糙度膨胀往返、第 `5` 卦限底角 `bit 34`（坐标 $(2,0,2)$）微缺陷点亮 `0x20`（检出 `1..7`/8 部分占据卦限，并与显式非零墙检测组成 $\mathrm{wall} \neq 0 \lor \Sigma_{\mathrm{rough}}(w) \neq 0$）、`0o7521 ↔ 0o75215` 三比特八进制望远镜移位（在 $A < 2^{61}$ 即前缀占用不超过 `61` 比特、足以容纳 `20` 层完整三比特八进制层级时无损往返，对应末次膨胀前 $16^3 = 4096$、`64` 字三壳地址剖分）以及 $L_3 \to L_0$ 四层级联（`4` 焦点字对比 $L_1$ 分辨率预展开 `64` 字网格 `16 : 1`，而同分辨率完整 $32^3 = 32{,}768$ 微体素均匀 $L_0$ 细网格为 `512` 字 `128 : 1`）的全部精确 64 位字值与四种向上回写序列（[@ex-ch38-fractal-hierarchy-1to2-and-cascade-audit]）均由零浮点 64 位整数位运算完备核实；交换律的适用范围（两块窗口上对任意块边长与步数成立，任意块数下粗层只少报，每轴三块起失效，$\mathsf{Coarsen}_{\exists}$ 无封闭粗动力学）与国王步的全尺度交换律见 [§38.48.2](#sec-ch38-48-2) 第 3 款，同属 `手工推导` / `NUM`，其中三维两块窗口的满铺判据即 [@thm-ch38-octant-dilation-threshold]；
3. **外部重整化群、多重网格、自适应网格细化与八叉树文献归属（文献结果，未在本书形式化）**：统计物理中的块自旋粗粒化标度变换与重整化群（RG）不动点理论分别归属 L. P. Kadanoff（*Scaling Laws for Ising Models Near $T_c$*, *Physics* 2, 263, 1966）与 K. G. Wilson（*The Renormalization Group: Critical Phenomena and the Kondo Problem*, *Rev. Mod. Phys.* 47, 773, 1975）；偏微分方程多尺度松弛与多重网格（Multigrid）方法归属 A. Brandt（*Multi-Level Adaptive Solutions to Boundary-Value Problems*, *Math. Comp.* 31, 333, 1977）；按空间细化比同步加密局部时间步长（`1 : 2` Local Time-Stepping）的块结构自适应网格细化（AMR）归属 M. J. Berger & J. Oliger（*Adaptive Mesh Refinement for Hyperbolic Partial Differential Equations*, *J. Comput. Phys.* 53, 484, 1984）以及在粗细界面引入回流修正（refluxing）的 M. J. Berger & P. Colella（*Local Adaptive Mesh Refinement for Shock Hydrodynamics*, *J. Comput. Phys.* 82, 64, 1989）；守恒律在局部变化的时间与空间网格上的守恒逼近归属 S. Osher & R. Sanders（*Numerical Approximations to Nonlinear Conservation Laws with Locally Varying Time and Space Grids*, *Math. Comp.* 41, 321, 1983）；层次化四叉树与八叉树空间索引综述见 H. Samet（*The Quadtree and Related Hierarchical Data Structures*, *ACM Comput. Surv.* 16, 187, 1984）；
4. **分形同构层级架构模型、抽象几何化综合与开放系统边界（`MODEL` / `OPEN`）**：五元模型 $\mathfrak{H}_{\mathrm{Frac64}}$（[@def-ch38-fractal-isomorphic-hierarchy-model]）将传统异构分层栈与尺度无关 `ChairTile64` 同构层级相对照，并将模块封装、`OQR-0` 切口折叠与 `OKSG` 秩—零度投影统一诠释为商余粗粒化几何折叠属 **`MODEL`**；本节布尔位场上非单调可逆规则的守恒通量重同步、体积填充型粗糙波前的工作集膨胀驱逐与跨卦限非局域算子综合严格保持红色 **`OPEN`**（[@prob-ch38-fractal-amr-flux-conservation-and-eviction]）。
:::

---

既然每一层分形尺度共享同一块 `ChairTile64` 空间原胞与同一套 64 位局部算子，这种**“分形同像原胞自动机”**与康威生命游戏、沃尔夫勒姆 `Rule 110` 等单尺度平坦网格上的经典元胞自动机究竟有何本质差异，又如何从几何上化解经典元胞自动机在工程可编程性上的长期困境？这正是下一节[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)即将展开的主题。

<a id="fractal-hierarchy-full-lab"></a>

::: {.viz src="fractal-isomorphic-hierarchy-1to2-renormalization-sandbox" height="620"}
完整实验室（`OMEGA//FRACTAL-HIERARCHY`）：串联五大分形同构层级实验卡——`heterogeneous-stack-vs-isomorphic-chairtile64-tower`（传统异构五层栈对比 `ChairTile64` 同构尺度塔与 `0o7521 ↔ 0o75215` 望远镜移位）、`one-to-two-renormalization-commutation-256`（洁净窗口下 `256 / 256` 态 `1 : 2` 重整化交换律对比 `72 / 256` 存在粗粒化分岔）、`roughness-syndrome-adaptive-refinement`（$\Sigma_{\mathrm{rough}}$ 检出 `bit 34` 微缺陷唤醒第 `5` 卦限）、`four-level-4096-cascade-4words-vs-64words`（$L_3 \to L_0$ 四层聚焦绕障与四种 $\mathsf{PDEP}_{42}$ 回写策略）及 `abstraction-as-rank-nullity-hierarchy-matrix`（抽象的三重秩—零化度投影矩阵）；支持三维旋转、八位窗口切换与证据抽屉核查。
:::
