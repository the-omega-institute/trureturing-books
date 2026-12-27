# 38.48.1 八项零公理内核锚点、传统计算机异构分层栈的“层间翻译税”与 `ChairTile64` 尺度无关算子 {#sec-ch38-48-1}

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
