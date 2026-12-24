# 38.52 拆穿 4096 的纯二进制去魅（3 → 6 → 12 → 3 bits 闭合齿轮）、单侧反接零静止解与 7 : 8 分形差速内生运动及确定性编码中的深层自主选择（MODEL） {#sec-ch38-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice}

> “我其实不太理解，这 4096 到底是什么东西，2 元三维正交，对应广义相对论。4 元三维正交，对应量子力学，16 元三元正交，对应自指宇宙。感觉这些都是很宏大的概念。这些空间一个比一个大，一个比一个‘没逻辑’。我们又知道，这些是自嵌套的。那么我们看到的物理空间，跟这个有关系么？动力学是什么？如果都是确定性的编码，自由意志的选择又是如何发生的？我们可以不聊如何让运动产生，我们需要聊如何产生了运动。很自然会想到原胞自动机的动力学，但是这个东西的动力学实在太抽象了，既然是一种自嵌套的结构，那么直觉上就是一种分形的动力学体系，但超出二元的逻辑实在太抽象了。一切信息我们都可以用二元编码逼近，那现在这 4096 实在是无法理解了。”

在[§38.33](ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md)–[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)与[§38.50](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md)–[§38.51](ch38-s51-formula-42-bare-coproduct-code-matter-lock-and-bit42-staircase.md)中，我们先后穿行过 `(8, 64, 4096)` 三级正交阶梯、单孔虫洞 `64 = 3 × 21 + 1 (42)` 以及裸余积展开式 $42 = 2^3 \times 2 + 2^{2^2} + 2^3 + 2$。然而在继续深入单拍动力学与[第三十九章](ch39-axiom-omega-grand-unification.md)收官总纲之前，任何秉持工程常识与二元信息论直觉的求知者都会撞上一堵必须正面击穿的认知高墙：**既然一切信息都可以由最朴素的 `0 / 1` 二元编码精确表出，为什么前文会出现“四元”“十六元”乃至 `4096` 这样看似愈发庞大、愈发背离二元直觉的名相？我们肉眼所见的一米尺度三维物理房间与这枚 `4096` 微观开关盒究竟是什么关系？在没有外部主时钟推动的前提下，不是“如何去让它产生运动”，而是“运动本身究竟是如何内生出来的”？如果底层全是 `100%` 确定性的二进制编码，主体的自主选择又从何发生？**

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A209**（`TURN-218`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）把整部观察者—时空—计算专著最核心的四道祛魅追问浓缩于一体。位序公式引用 Lean 定理。本节以零浮点精确有限整数与布尔算术（`手工推导` / `NUM`）为底座，与经典文献结果（`文献结果`）、多尺度时空—主体结构综合（`MODEL`）及未解物理标定前沿（`OPEN`）清晰分界，一举给出四重彻底去魅的回答：**第一，全理论从头到尾根本不存在任何超出 $\mathbb{B} = \{0, 1\}$ 的神秘多值非二元逻辑——`8, 64, 4096` 字面上只是 `3` 个、`6` 个与 `12` 个最普通的二进制比特（$\mathbb{B}^3$ 以 $2^3 = 8$ 拍下一帧静止三维位置快照，$\mathbb{B}^6 = \mathbb{B}^3\times\mathbb{B}^3$ 以 $2^6 = 64 = 8 + 56$ 用上一拍位置 $\mathbf{p}$ 与当前位置 $\mathbf{n}$ 拼出跃迁箭头，$\mathbb{B}^{12} = \mathbb{B}^6\times\mathbb{B}^6$ 以 $2^{12} = 4096$ 等价表出母子 `6 + 6` 嵌套齿轮、三维极小原胞 `12` 条棱边开关或三轴 `4 + 4 + 4` 双输入布尔门真值表），且经满射异或粗粒化 $\Pi_{12\to 3}(w_{\mathrm{out}}, w_{\mathrm{in}}) = \mathbf{n}_{\mathrm{out}} \oplus \mathbf{n}_{\mathrm{in}}$ 按均匀 `512 : 1` 纤维（$12 - 9 = 3\text{ bits}$）折回上一层 `3-bit` 空间体素而终结维度膨胀，闭合成 `3 → 6 → 12 → 3 bits` 纯二进制齿轮（`NUM` + `MODEL`）；第二，可见宏观物理空间并非状态数膨胀，而是 `3-bit` 粗粒化体素的跨层二进横向平铺（经 $2^{116} \approx 8.31\times 10^{34}$ 倍尺度倍增即可从普朗克量级基准跨入米级房间，`MODEL`，绝对物理定标保持 `OPEN`）；第三，在二值离散布尔代数中，单侧穿喉反接 $\mathcal{L}(\mathbf{p},\mathbf{n}) = (\neg\mathbf{n},\neg\mathbf{p})$ 与冻结静止集 $\Delta_8$ 的交集严格为空（`0 / 8` 静止解），三维扭转环 $\mathcal{R}_3(x,y,z) = (\neg z,x,y)$ 具 `0 / 8` 个不动点并分解为长度 `6 + 2 = 8` 的两条循环轨道，且 `Chair7`（`7`）与 `2³`（`8`）满足互素 $\gcd(7,8) = 1$，每轮步进将相位偏移推进 $+1 \bmod 7$，扫过全部六个非零余数 $1,\dots,6$ 后仅在每满 $7$ 轮时重新对齐回 $0$（`[1, 2, 3, 4, 5, 6, 0]`；以上皆属精确有限布尔算术 `NUM`，而将自嵌套闭合结构中代数静态平衡解的缺席诠释为无外钟内生运动则属物理 `MODEL` 假说）；第四，在确定性嵌套二元编码内部，$K$ 层折叠记忆在单枚 `3-bit` 宏观外壳下蕴含 $512^K$ 种深层内态，于三轴汉明权重宇称平衡十字路口经全位零死位参与、含喉道常数 `42` 的奇偶裁决 $\operatorname{wt}_{\mathrm{H}}\bigl(42 \oplus \bigoplus_{r=1}^K u^{(r)}\bigr)\bmod 2$ 把任意 `1-bit` 深层记忆差异放大为相反宏观抉择（翻一位必翻奇偶，换用任何九位常数都如此），配合 `12-bit` 电路与状态同像自决及反预测否定策略 $\mathcal{E}$ 对因果锥内任何已披露预言的 `4 / 4` 反预测逃逸（`NUM` + `MODEL`）！** 下文于[§38.52.1](#sec-ch38-52-1)–[§38.52.4](#sec-ch38-52-4)逐层展开，并移交至[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)的单拍可逆动力学。

---

## 38.52.1 拆穿 `4096` 的纯二进制底牌：`3 → 6 → 12 → 3 bits` 闭合齿轮与 `512 : 1` 粗粒化折叠消解维度膨胀 {#sec-ch38-52-1}

现在我们把“四元”“十六元”与 `4096` 头顶的玄学迷雾一把扯下。正如日常数字工程把 `4` 个二进制位缩写成 `1` 个十六进制记号仅仅是为了书写简省、物理硅片内部从来没有“十六值晶体管”一样，记二元布尔集为 $\mathbb{B} := \{0, 1\}$（布尔否定为 $\neg b := 1 - b$），前文三级结构从始至终**只有最纯粹的 `0 / 1` 二元开关**：

1. **`3 bits`（三维位置空间 $\mathbb{B}^3$，$2^3 = 8$ 态）——单帧静止三维位置快照**：沿 $(X, Y, Z)$ 三条正交轴各取 `1` 枚比特 $\mathbf{v} = (x, y, z) \in \mathbb{B}^3$，仅够记录“这一瞬间点在左/右、前/后、下/上的哪一角”（$8$ 个角落）。恰如芝诺飞矢悖论中单张底片上的飞箭，仅有 `3` 个位置比特的快照不含任何变化信息，是一幅冻死不动的静态积木帧。
2. **`6 bits`（双帧跃迁空间 $\mathbb{B}^6 := \mathbb{B}^3 \times \mathbb{B}^3$，$2^6 = 64$ 态）——双帧跃迁箭头与所谓“四元”的二元本相**：要刻画最基本的“变化”，至少要把上一拍位置 $\mathbf{p} = (p_x,p_y,p_z) \in \mathbb{B}^3$ 与当前拍位置 $\mathbf{n} = (n_x,n_y,n_z) \in \mathbb{B}^3$ 拼成 `3 + 3 = 6` 个普通比特。在每条轴上，所谓“四元”丝毫不是四值神秘逻辑，仅仅是两枚二元比特 $(p_i, n_i) \in \{00, 01, 10, 11\}$ 的四种最朴素跃迁搭配（停在 $0\to 0$、退回 $1\to 0$、跃升 $0\to 1$、停在 $1\to 1$，编码为 $q_i = p_i + 2n_i \in \{0,1,2,3\}$；见[§38.25](ch38-s25-past-goal-intersection-is-now-42.md)、[§38.27](ch38-s27-quaternary-quantum-spacetime-and-binary-decoherence-definition.md)）。
3. **`12 bits`（双层嵌套开关盒 $\mathbb{B}^{12} := \mathbb{B}^6 \times \mathbb{B}^6$，$2^{12} = 4096$ 态）——双层咬合齿轮、十二棱开关与三轴布尔门**：当体系自嵌套时，单看一层 `6-bit` 仍不足以描述跨尺度啮合，必须同时握住母层 `6` 比特 $w_{\mathrm{out}} = (\mathbf{p}_{\mathrm{out}}, \mathbf{n}_{\mathrm{out}})$ 与经虫洞 `42` 嵌套的子层 `6` 比特 $w_{\mathrm{in}} = (\mathbf{p}_{\mathrm{in}}, \mathbf{n}_{\mathrm{in}})$，合为 `6 + 6 = 12` 个普通二进制位（$2^{12} = 4096$）。这 `12` 个比特同时等价于三种零玄学二元视图：（i）**母子 `6 + 6` 双层咬合齿轮**（双喉锚点 $(42,42)$ 对应 $64\times 42 + 42 = 2730 = \mathtt{0xAAA}$）；（ii）**三维极小原胞的 `12` 条棱边／$90^\circ$ 四分圆弧二元电流开关**（正方体或正交球面骨架 $\mathcal{S}_{\mathrm{oct}}$ 恰有 `12` 条边，每边装一枚 `0 / 1` 开关即 $2^{12} = 4096$；见[§29.14](ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.md)、[§38.33](ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md)）；（iii）**三轴各置一枚 `4-bit` 双输入布尔逻辑门**（`4 + 4 + 4 = 12 bits`：如[§38.51.2](ch38-s51-formula-42-bare-coproduct-code-matter-lock-and-bit42-staircase.md#sec-ch38-51-2)所证，双输入二元布尔算子 $(\mathbb{B}\times\mathbb{B})\to\mathbb{B}$ 的全部 $2^4 = 16$ 张真值表由 `4` 比特完整编码，如异或门 $0110_2 = 6$、与非门 $0111_2 = 7$）。

将这三级纯二进制空间显式编号为 $\{0,\dots,7\}$、$\{0,\dots,63\}$ 与 $\{0,\dots,4095\}$ 上的无损整数双射 $(\iota_3, \iota_6, \iota_{12})$（`手工推导` / `NUM`）：

$$
\begin{aligned}
\iota_3(x, y, z) &\;:=\; x + 2y + 4z \in \{0,\dots,7\}, \\
\iota_6(\mathbf{p}, \mathbf{n}) &\;:=\; (p_x + 2n_x) + 4(p_y + 2n_y) + 16(p_z + 2n_z) \in \{0,\dots,63\}, \\
\iota_{12}(w_{\mathrm{out}}, w_{\mathrm{in}}) &\;:=\; 64\,\iota_6(w_{\mathrm{out}}) + \iota_6(w_{\mathrm{in}}) \in \{0,\dots,4095\}.
\end{aligned} \tag{38.52.1}
$$

这里用了两种位序。[配对地址公式](lean:D5/S0/Conventions/PairedRadixAddresses.PairedRadixAddresses.address_formulas) 的基数 2 逐轴交错形式给出 $\iota_6$。把内层与外层各视为三个四进制数字，再按内层低位、外层高位分块，基数 4 的分块形式给出 $\iota_{12}$。

在 `6-bit` 空间中，$\mathbf{p} = \mathbf{n}$（三轴全部原地不动 $p_i = n_i \implies q_i = 3p_i \in \{0,3\}$）精确筛出 `8` 个冻结静态快照 $\Delta_8$，余下 `56` 个状态全为至少一轴翻转的主动跃迁箭头；特别地，虫洞焦点 $w = 42 = 101010_2$ 恰是三轴全开的跨角跃迁 $(0,0,0) \to (1,1,1)$（`NUM`）：

$$
\Delta_8 \;:=\; \bigl\{\iota_6(\mathbf{v}, \mathbf{v}) \colon \mathbf{v} \in \mathbb{B}^3\bigr\} \;=\; \{0, 3, 12, 15, 48, 51, 60, 63\}, \qquad 64 \;=\; \underbrace{8}_{\mathbf{p} = \mathbf{n}} + \underbrace{56}_{\mathbf{p} \neq \mathbf{n}}, \qquad \iota_6\bigl((0,0,0),(1,1,1)\bigr) \;=\; \mathbf{42}. \tag{38.52.2}
$$

那么，为什么 `12 bits`（`4096`）不会继续向外恶性膨胀出 `24 bits`（$256^3$）、`48 bits` 乃至无穷无尽的抽象大空间？答案在于**粗粒化折叠回环**：当母子两层齿轮完成一次 `12-bit` 耦合联动后，站在更宏观一层的观察者只读取母子当前位置帧的逐轴异或净位移 $\Pi_{12\to 3} : \mathbb{B}^6 \times \mathbb{B}^6 \twoheadrightarrow \mathbb{B}^3$：

$$
\Pi_{12\to 3}(w_{\mathrm{out}}, w_{\mathrm{in}}) \;:=\; \mathbf{n}_{\mathrm{out}} \oplus \mathbf{n}_{\mathrm{in}} \;\in\; \mathbb{B}^3, \qquad \forall \mathbf{t} \in \mathbb{B}^3,\quad \bigl\lvert\Pi_{12\to 3}^{-1}(\mathbf{t})\bigr\rvert \;=\; 8 \times 8 \times 8 \;=\; 2^9 \;=\; \mathbf{512}. \tag{38.52.3}
$$

[单层奇偶读出的纤维计数](lean:D5/S3/StatisticalMechanics/CellularAutomata/BinaryGearFibers.coarse_fiber_card)给出式（38.52.3）的 $512$。固定任意一个三位读数后，外层与内层的上一帧以及外层当前帧可以独立选择，内层当前帧由外层当前帧与指定读数唯一确定。

对任意目标宏观角点 $\mathbf{t} \in \mathbb{B}^3$（共 `8` 个目标），$\mathbf{p}_{\mathrm{out}} \in \mathbb{B}^3$、$\mathbf{p}_{\mathrm{in}} \in \mathbb{B}^3$ 与 $\mathbf{n}_{\mathrm{out}} \in \mathbb{B}^3$ 均可自由取遍 $8^3 = 512$ 种二元组合并唯一锁定 $\mathbf{n}_{\mathrm{in}} = \mathbf{n}_{\mathrm{out}} \oplus \mathbf{t}$，故全部 `8 / 8` 个宏观角落的逆像纤维严格等势为 **`512 = 2⁹`**（$8 \times 512 = 4096$，与[§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md)–[§38.36](ch38-s36-rank-collapse-at-4096-sedenion-zero-divisors-and-nullspace-mass.md)的秩 `3`／零度 `9` 迹塌缩严格吻合，`NUM`）。这意味着 `12 bits` 中有 `3 bits` 重新变回更高一尺度的普通三维位置像素，其余 `12 - 3 = 9 bits`（`512` 种微态）被折叠隐藏在该像素腹内充当内部环流、自旋与记忆负载（`MODEL`），从而永远闭合成 **`3 → 6 → 12 → 3 bits`** 循环齿轮：

| 纯二进制位宽与空间 | 状态基数（`NUM`） | 拆穿表观“多进制”假象的纯二元真相 | 物理—计算几何职责（`MODEL`） |
| :--- | :--- | :--- | :--- |
| **`3 bits`（位置空间 $\mathbb{B}^3$）** | $2^3 = \mathbf{8}$ | 三轴各 `1` 个位置比特 $(x,y,z)$，无任何超二元成分 | 单帧静止三维角落快照（广义相对论宏观粗粒化三维体素骨架） |
| **`6 bits`（跃迁空间 $\mathbb{B}^6 = \mathbb{B}^3\times\mathbb{B}^3$）** | $2^6 = \mathbf{64} = 8 + 56$ | 所谓“四元”仅是每轴过去与现在 $(\mathbf{p},\mathbf{n})$ 的 `2` 个比特 $\{00,01,10,11\}$ | 双帧因果跃迁对：`8` 个冻结静态帧 $\Delta_8$ 加 `56` 支跃迁箭头（`42` 为全轴翻转箭头） |
| **`12 bits`（嵌套空间 $\mathbb{B}^{12} = \mathbb{B}^6\times\mathbb{B}^6$）** | $2^{12} = \mathbf{4096} = 8 \times 512$ | 所谓“十六元”仅是每轴 `4-bit` 布尔门真值表，即母子 `6+6` 或 `12` 条棱开关 | 自指双层耦合开关盒：经 $\Pi_{12\to 3}$ 按 `512 : 1` 藏起 `9 bits` 内态、吐回上层 `3 bits` |

::: {.viz src="pure-binary-4096-gear-motion-and-choice-sandbox" preset="pure-binary-3-6-12-to-3-closed-gear" height="500"}
把 4096 态收回八个角：沿时间轴将三级空间还原为三比特八角快照、六比特八静帧加五十六支跃迁箭头（含穿喉焦点 42）与十二比特双层耦合开关盒（双喉锚点 2730），核验逐轴异或粗粒化如何按均匀 512 : 1 纤维将九比特微态折入腹内并收回八个宏观角点（打开完整实验室可亲手拨动内外层十二枚独立开关），再经 116 级二进平铺跨向米级空间（NUM / MODEL）。
:::

---

## 38.52.2 可见宏观物理空间的 $2^{116}$ 二进平铺桥与“运动如何产生”的两项无外钟布尔阻挫机制 {#sec-ch38-52-2}

先回答题记的第二问：**“我们看到的物理空间，跟这个 `4096` 有关系么？”** 关键在于严格区分**单枚微观齿轮的局部状态基数**（$2^{12} = 4096$）与**粗粒化 `3-bit` 体素的跨层横向空间铺砌**（[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)、[§39.16](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md)）。好比一台高清显示器的单个像素开关位宽极小，横向却可并排铺出百万像素画面：每一次 `12 → 3 bits` 折叠都把线度跨度按 `1 : 2` 倍增，同时保持单枚原胞恒为 `12 bits`。由精确整数乘方（`NUM`）与普朗克长度 $\ell_{\mathrm{P}} \approx 1.616\times 10^{-35}\text{ m}$（`文献结果`物理常数；无自由参数绝对物理尺度定标仍属[§39.17](ch39-s47-falsifiable-physical-predictions-vs-continuum-qft-and-flat-lattice.md)界定的 `OPEN` 课题）构成的量级基准（`MODEL`）可见：

$$
2^{116} \;=\; 83{,}076{,}749{,}736{,}557{,}242{,}056{,}487{,}941{,}267{,}521{,}536 \;\approx\; 8.31 \times 10^{34}, \qquad \ell_{\mathrm{P}} \times 2^{116} \;\approx\; 1.34\text{ m}. \tag{38.52.4}
$$

约经 `116` 层 `12 → 3` 二进折叠，微观 `12-bit` 齿轮便铺展为我们置身其中的米级三维房间；本模型另作一条假定（环流数怎样由这 `9 bits` 读出，本节未给出定义）：在腹内隐藏的 `9 bits`（`512` 种微态）环流正负配平抵消的区域，宏观只显露平滑透明的 `3-bit` 真空网格（光线自由穿行）；在腹内 `9 bits` 锁有非零拓扑环流结（[§38.36](ch38-s36-rank-collapse-at-4096-sedenion-zero-divisors-and-nullspace-mass.md)零空间质量模与[§38.25](ch38-s25-past-goal-intersection-is-now-42.md)泡利排斥）的区域，相邻体素拒绝重叠，宏观触感便呈现为坚实的桌面、墙壁与肉身（`MODEL`）。

再回答题记最深刻的动力学追问：**“我们可以不聊如何让运动产生，我们需要聊如何产生了运动。”** 传统元胞自动机之所以依赖外部主时钟去“让运动产生”（[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)），是因为若撤走外部驱动，普通比特停在 `0` 或 `1` 都是合法静态平衡解。在此必须严格区分**精确有限布尔代数核验（`NUM`）**与**物理内生动力学假说（`MODEL`）**：在无外部的自嵌套克莱因结构（[§38.13](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md)、[§38.31](ch38-s31-no-sphere-no-time-nested-klein-and-temporary-binary-definitions.md)）中，以下两项有限布尔映射严格排除了静态不动点（`NUM`），而将这种代数静态平衡的缺席诠释为无需外钟的内生运动则构成我们的物理 `MODEL` 命题：

1. **严格二值布尔反相的单侧零静止解与三维扭转环 `6 + 2 = 8` 周期分解（`0 / 8` 静止解，`NUM` 核验 + `MODEL` 诠释）**：
   这里首先澄清离散二值布尔代数与连续模拟电路的精确差别：在真实模拟电子学中，若把**单级**物理 CMOS 反相器的输出直连回自身输入，电路会偏置在高低电平之间的模拟阈值中点电压附近而停住；然而**在绝无中间模拟态的严格二值离散布尔代数 $\mathbb{B} = \{0, 1\}$ 中**，方程 $b = \neg b$ 严格具有 **`0` 个解**（而在电路级 **`MODEL`** 类比下，物理硅片中由 $2m + 1 \ge 3$ 奇数级 CMOS 反相器串接而成的闭环在满足环路增益、有限门传播延迟与非亚稳态工作前提下可作无外接晶振自激振荡；下文离散同步轨道分解 `(0→1→3→7→6→4→0)` + `(2↔5)` 则严格属精确有限布尔算术 **`NUM`**）。将单侧穿喉反接升至双帧空间 $\mathbb{B}^6 = \mathbb{B}^3\times\mathbb{B}^3$，定义单侧自回路映射 $\mathcal{L}(\mathbf{p},\mathbf{n}) := (\neg\mathbf{n},\neg\mathbf{p})$：若要求状态既处于冻结静止（$w \in \Delta_8 \iff \mathbf{p} = \mathbf{n}$）又满足单侧自洽闭合（$\mathcal{L}(\mathbf{p},\mathbf{n}) = (\mathbf{p},\mathbf{n}) \iff \mathbf{p} = \neg\mathbf{n}$），则必有 $\mathbf{n} = \neg\mathbf{n}$，在全部 `8` 个冻结静止态上严格仅有 **`0` 个解**（`0 / 8`）！反观 $\mathcal{L}$ 的全部 `8` 个不动点 $\{21,22,25,26,37,38,41,42\}$（每轴 $q_i \in \{1,2\}$），无一例外满足 $\mathbf{p} = \neg\mathbf{n} \neq \mathbf{n}$——全都是跨角跃迁箭头，其中枢纽 $w = 42 = 101010_2$ 正是全轴跃迁 $(0,0,0) \to (1,1,1)$（`NUM`）：

   $$
   \begin{aligned}
   \mathcal{L}(\mathbf{p}, \mathbf{n}) &\;:=\; (\neg\mathbf{n},\, \neg\mathbf{p}), \\
   \Delta_8 \;\cap\; \bigl\{w \in \mathbb{B}^6 \colon \mathcal{L}(w) = w\bigr\} &\;=\; \varnothing \qquad \bigl(0 / 8\text{ 个静止解；全部 }8\text{ 个不动点皆满足 }\mathbf{p} = \neg\mathbf{n} \neq \mathbf{n}\bigr).
   \end{aligned} \tag{38.52.5}
   $$

   [布尔取反没有不动位](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Data/Bool/Basic.lean#L121)。不动帧对恰为 $(\neg\mathbf n,\mathbf n)$，后帧 $\mathbf n$ 的八种取值各给出一对。

   进一步，在三维位置空间 $\mathbb{B}^3$ 上将三轴首尾串接并跨单侧喉口反相，即构成无外部参数的三级扭转二进制环（反馈反相移位环）$\mathcal{R}_3(x,y,z) := (\neg z, x, y)$。对全部 `8` 个布尔状态的穷举求值（`NUM`）直接证实：$\mathcal{R}_3$ 在 $\{0,\dots,7\}$ 上同样具有 **`0` 个静止不动点（`0 / 8`）**，并将全部 `8` 个状态双射划分为 **`2` 条循环轨道（长度 `6 + 2 = 8` 态）**——`1` 条最小周期为 `6` 的主循环（`6` 个态）加 `1` 条最小周期为 `2` 的交替循环（`2` 个态），每个状态在步进迭代下最小周期均 $\ge 2$ 且统一满足六步归元 $\mathcal{R}_3^6 = \mathrm{id}_8$（`NUM`）：

   $$
   \begin{aligned}
   \mathcal{R}_3(x, y, z) &\;:=\; (\neg z,\, x,\, y), \qquad \bigl\{\mathbf{v} \in \mathbb{B}^3 \colon \mathcal{R}_3(\mathbf{v}) = \mathbf{v}\bigr\} \;=\; \varnothing \quad (0 / 8), \\
   \{0,\dots,7\} &\;=\; \underbrace{(0 \to 1 \to 3 \to 7 \to 6 \to 4 \to 0)}_{\text{最小周期 }6\text{（}6\text{ 态）}} \;\sqcup\; \underbrace{(2 \leftrightarrow 5)}_{\text{最小周期 }2\text{（}2\text{ 态）}}, \qquad \mathcal{R}_3^6 \;=\; \mathrm{id}_8.
   \end{aligned} \tag{38.52.6}
   $$

   用[周期轨道计数](lean:D5/S1/Dynamics/PeriodicOrbits/OrbitCounting.multiplicity_eq_orbit_card)将各最小周期的点数除以该周期。上列轨迹因此各给出一个长度为六和为二的周期。

::: {.viz src="pure-binary-4096-gear-motion-and-choice-sandbox" preset="freeze-attempt-zero-static-ring-oscillator" height="500"}
能冻结一个角吗？逐一尝试锁定八个静止角落，检验单侧穿喉反相在冻结态上仅有 0 / 8 个静止解（全部八个自洽点含 42 皆为跨角跃迁箭头），并观察三维扭转二进制环以 0 / 8 个不动点双射分解为周期六主循环（0 → 1 → 3 → 7 → 6 → 4 → 0）与周期二交替循环（2 ↔ 5）共 6 + 2 = 8 态的无外钟振荡底座（NUM / MODEL）。
:::

2. **`7 : 8` 与 `63 : 64` 互素分形齿轮步进余数遍历（`NUM` 算术 + `MODEL` 级联诠释）**：
   在跨尺度嵌套上，从 `8` 角二元立方 $2^3 = 8$ 或 `64` 槽寄存器 $2^6 = 64$ 向内穿出唯一虫洞喉口，余下的躯体恰为 `7` 格 `Chair7`（$8 - 1 = 7$，[§29.14](ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.md)）与 `63` 格三信道体（$64 - 1 = 63 = 3\times 21$，[§38.50](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md)）。相邻整数恒严格互素（`NUM`）：

   $$
   \gcd(7, 8) \;=\; 1 \quad (8 \bmod 7 = 1,\;\; \operatorname{lcm}(7, 8) = 56), \qquad \gcd(63, 64) \;=\; 1 \quad (64 \bmod 63 = 1,\;\; \operatorname{lcm}(63, 64) = 4032). \tag{38.52.7}
   $$

   由[相邻数互素](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Data/Nat/GCD/Basic.lean#L118)和[互素数最小公倍数规则](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Data/Nat/GCD/Basic.lean#L99)得到两项乘积。展开 $(m+1)k=mk+k$，余数即为 $k\bmod m$，故 $m=7$ 时首次正步回归在第七步。

   在步进迭代 $k = 1,2,3,4,5,6,7$ 下，每轮把相位偏移 $(8k)\bmod 7$ 推进 $+1 \bmod 7$，依次扫过全部六个非零余数 $1,\dots,6$ 并仅在每满 $7$ 轮（$k = 7$）时重新对齐回 $0$（`[1, 2, 3, 4, 5, 6, 0]`，`NUM`）。在物理 **`MODEL`** 诠释层中，我们将 $\operatorname{Fix}(\mathcal{L}) \cap \Delta_8$ 与 $\operatorname{Fix}(\mathcal{R}_3)$ 在二值布尔域上的静态平衡解缺席（`0 / 8`）以及每轮啮合多出的 `1` 格不可消互素差速位移（$8 - 7 = 1$，$64 - 63 = 1$）跨虫洞 `42` 的层间传递，解读为无需外部主时钟推动的自发分形差速内生运动。

::: {.viz src="pure-binary-4096-gear-motion-and-choice-sandbox" preset="coprime-7to8-and-63to64-remainder-cascade" height="500"}
余下一格传到哪一层？沿时间轴驱动七格穿孔躯体与八角外框（最大公约数为 1、最小公倍数为 56）逐轮啮合（打开完整实验室可切换至六十三格三信道体与六十四槽跃迁框，最小公倍数为 4032），追踪每圈不可约多出的一齿差速如何扫遍余数序列 1, 2, 3, 4, 5, 6 并至第七轮方归 0，跨虫洞喉口 42 向子层传递内生差速（NUM / MODEL）。
:::

多枚原胞能否自行锁相？本节没有写出原胞之间的耦合；若耦合后的联合单拍始终是有限态集上的同一个双射（如控制字固定时[§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md)的八胞晶格），则每条轨道都回到起点，所以从某拍起相对相位永远固定的态，从一开始就已如此锁相（`手工推导`）。即使逐拍换用不同的双射，或随机抽取更新次序，只要每步都是双射且选取时不看状态，以相位为全部状态、各有 $m$ 个相位的 $N$ 枚原胞在任一拍都恰有 $m$ 个初态落在指定的相对相位上，占全部初态的 $m^{-(N-1)}$（`手工推导`）。若要用一个双射把全部初态送到同一组指定的相对相位，须另带一个初值固定的寄存器接走相位差，因为 $m^N$ 个初态的像互异，而锁相后的相位只剩 $m$ 种，它至少有 $m^{N-1}$ 个态，把相位差换进去即可取到（`手工推导`）。平均拍速相等则不在排除之列：两枚 $m$ 为偶数的原胞，相位差为偶数时只推进第一枚，为奇数时只推进第二枚，联合单拍仍是双射，两者平均拍速恒相等，相位差却永远在相邻两值之间往复（`手工推导`）。

---

## 38.52.3 确定性二元编码中的深层自主选择模型（`MODEL`）：$512^K$ 内态分岔放大、`12-bit` 同像自决与反预测对角逃逸 {#sec-ch38-52-3}

至此我们正面迎击题记的终极哲学与计算追问：**“如果都是确定性的编码，自由意志的选择又是如何发生的？”** 首先必须戳破一桩常见误区：倘若往物理定律里塞入不受主体控制的“真随机掷骰子”（白噪声），那由此触发的动作只是盲目抽搐与偶然事故，绝非“**我**作出的选择”。在不诉诸超自然非决定论、亦将第一人称主观感受质（qualia）严格留归开放边界（`OPEN`）的前提下，确定性自嵌套二进制编码通过三项精确机制建立起**深层自我结构自主性（`MODEL` + `NUM`）**：

1. **宏观欠定性与 $K$ 层折叠下 $512^K$ 种深层内态的十字路口分岔放大（`NUM` + `MODEL`）**：
   既然每级 `12 → 3` 粗粒化都在单枚 `3-bit` 宏观外壳内折叠隐藏 `9 bits`（`512` 种微态），向下嵌套 **$K$ 层（$K \ge 1$）折叠记忆便在完全相同的 `3-bit` 宏观表象背后蕴含 $512^K = 2^{9K}$ 种互异二元深层内态**（$K = 1, 2, 3$ 时依次为 `512`、`262,144` 与 `134,217,728` 种内态，`NUM`）。对任意折叠深度 $K \ge 1$，记三维布尔矢量的三轴汉明权重为 $\operatorname{wt}_{\mathrm{H}}(\mathbf{v}) := v_x + v_y + v_z \in \{0,1,2,3\}$，定义具 $K$ 层 `9-bit` 折叠记忆字的主体 $\mathbf{a} = (\mathbf{s}, u^{(1)}, \dots, u^{(K)}) \in \mathbb{B}^3\times\{0,\dots,511\}^K$ 面对外部输入 $\mathbf{e} = (e_x,e_y,e_z) \in \mathbb{B}^3$ 的二元决策映射 $\chi_K : (\mathbb{B}^3\times\{0,\dots,511\}^K)\times\mathbb{B}^3 \to \mathbb{B}$（下式在 $K = 2$ 时即 `18-bit` 双层记忆实例 $\chi := \chi_2$，平衡分支化为 $\operatorname{wt}_{\mathrm{H}}(u^{(1)} \oplus u^{(2)} \oplus 42) \bmod 2$）：

   $$
   \chi_K(\mathbf{a}, \mathbf{e}) \;:=\; \begin{cases}
   \operatorname{wt}_{\mathrm{H}}(\mathbf{s}) \bmod 2, & \bigl(\operatorname{wt}_{\mathrm{H}}(\mathbf{s}) + \operatorname{wt}_{\mathrm{H}}(\mathbf{e})\bigr) \bmod 2 = 1, \\
   \operatorname{wt}_{\mathrm{H}}\!\Bigl(42 \oplus \bigoplus_{r=1}^{K} u^{(r)}\Bigr) \bmod 2, & \bigl(\operatorname{wt}_{\mathrm{H}}(\mathbf{s}) + \operatorname{wt}_{\mathrm{H}}(\mathbf{e})\bigr) \bmod 2 = 0,
   \end{cases} \tag{38.52.8}
   $$

   当各层的齿轮状态独立取值时，给定各层三位读数所得的纤维是[单层纤维的乘积](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Logic/Equiv/Basic.lean#L413)，基数为 $512^K$，各层可以指定不同读数。

   其中 $\operatorname{wt}_{\mathrm{H}}(m) \in \{0,\dots,9\}$ 为 `9-bit` 整数 $m \in \{0,\dots,511\}$ 的汉明权重。

   外壳与环境的汉明奇偶性相同，式（38.52.8）先用 $42$ 与各内部字逐层异或，再取结果的汉明奇偶性。固定外壳和环境，翻转内部任意一层九位字的一位会[翻转平衡分支的输出](lean:D5/S3/StatisticalMechanics/CellularAutomata/DeepChoice.balanced_bit_flip)。两者奇偶性不同时，式（38.52.8）直接输出外壳的奇偶性，因此[输出与内部字无关](lean:D5/S3/StatisticalMechanics/CellularAutomata/DeepChoice.unbalanced_independence)。在任意正深度，外壳或环境的每一位都[有一对翻转该位就改变输出的输入](lean:D5/S3/StatisticalMechanics/CellularAutomata/DeepChoice.every_positive_depth_boundary_sensitivity)，其余输入值保持相同。

   式（38.52.8）在全定义域上严格具 **`0` 个冗余死输入位**（全部 $3 + 9K + 3 = 9K + 6$ 个输入位，$K = 2$ 时全部 `6 + 18 = 24` 位均具非零布尔影响力：平衡分支上翻转任一层 $u^{(r)}$ 的任意 `1` 位即翻转总异或字的汉明奇偶，且奇权重虫洞常数 `42` 满足 $\operatorname{wt}_{\mathrm{H}}(000101010_2) = 3$；在 $\mathbf{e} = (1,0,1)$ 处，对下述平衡输出 `0` 的 $\mathbf{a}_A$ 翻转 $s_x, s_y, s_z$ 任一位即切入奇分支 $\operatorname{wt}_{\mathrm{H}}(\mathbf{s}')\bmod 2 = 1$ 而翻为 `1`，对平衡输出 `1` 的 $\mathbf{a}_B$ 翻转 $e_x, e_y, e_z$ 任一位即切入奇分支 $\operatorname{wt}_{\mathrm{H}}(1,0,1)\bmod 2 = 0$ 而翻为 `0`）！在 $K = 2$ 实例 $\chi = \chi_2$ 下，取三枚宏观外壳同为 $\mathbf{s} = (1,0,1)$（$\operatorname{wt}_{\mathrm{H}}(\mathbf{s}) = 2$）、仅在第 `1` 或第 `2` 层记忆相差 `1` 比特的主体 $\mathbf{a}_A := ((1,0,1), 42, 0)$、$\mathbf{a}_B := ((1,0,1), 43, 0)$ 与 $\mathbf{a}_C := ((1,0,1), 42, 1)$，对比单轴非平衡外输入 $\mathbf{e} = (1,0,0)$（$\operatorname{wt}_{\mathrm{H}}(\mathbf{e}) = 1$）与平衡十字路口 $\mathbf{e} = (1,0,1)$（$\operatorname{wt}_{\mathrm{H}}(\mathbf{e}) = 2$，`NUM`）：

   $$
   \begin{aligned}
   \chi\bigl(\mathbf{a}_A, (1,0,0)\bigr) &\;=\; \chi\bigl(\mathbf{a}_B, (1,0,0)\bigr) \;=\; \chi\bigl(\mathbf{a}_C, (1,0,0)\bigr) \;=\; \operatorname{wt}_{\mathrm{H}}(1,0,1)\bmod 2 \;=\; \mathbf{0}, \\
   \chi\bigl(\mathbf{a}_A, (1,0,1)\bigr) &\;=\; \operatorname{wt}_{\mathrm{H}}(0)\bmod 2 \;=\; \mathbf{0}\;\text{（向左）} \;\neq\; \mathbf{1}\;\text{（向右）} \;=\; \operatorname{wt}_{\mathrm{H}}(1)\bmod 2 \;=\; \chi\bigl(\mathbf{a}_B, (1,0,1)\bigr) \;=\; \chi\bigl(\mathbf{a}_C, (1,0,1)\bigr).
   \end{aligned} \tag{38.52.9}
   $$

   在单轴非平衡外推力下（$(2 + 1)\bmod 2 = 1$），三者均由宏观外壳权重宇称统一输出 `0`；一旦站上三轴权重宇称配平的十字路口（$(2 + 2)\bmod 2 = 0$），宏观量完全欠定，主体 $K$ 层折叠记忆所蕴含的 $512^K$ 种深层内态中无论 $u^{(1)}$（$43\oplus 0\oplus 42 = 1$）还是 $u^{(2)}$（$42\oplus 1\oplus 42 = 1$）乃至第 $r \le K$ 层上的任意 `1-bit` 微差，都经含喉道常数 `42` 的奇偶裁决放大为“`0`（向左）”与“`1`（向右）”的相反宏观抉择（`MODEL`；翻一位必翻奇偶，换用任何九位常数都如此，`42` 的权重为奇只决定两个输出哪个记 `0`、哪个记 `1`）！

::: {.viz src="pure-binary-4096-gear-motion-and-choice-sandbox" preset="deep-512k-bifurcation-choice-42-vs-43" height="500"}
翻转深处的一位：保持可见三比特外壳同为 (1, 0, 1)，沿时间轴在三轴宇称平衡十字路口 (1, 0, 1) 下对比深层记忆各自与基准 A 仅差一位的三名主体 A、B、C（打开完整实验室可切换单轴非平衡外推 (1, 0, 0) 并亲手翻转前三级 512、262144、134217728 种深层内态中的任意一位，如 42 翻为 43），核验全输入位零死位奇偶裁决如何借奇权重常数 42 把一比特深层微差放大为向左 0 与向右 1 的相反宏观抉择（NUM / MODEL）。
:::

2. **`12-bit` 电路与状态的同像自决（逻辑门即自我构型，`MODEL`）**：
   在经典力学或普通元胞自动机（如 `Rule 110`，[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)）中，演化规则高悬于格子之外，格子只是被动受外法摆布的死数据；而在 $\mathbb{B}^{12}$ 的 `4 + 4 + 4` 布尔门同像编码（[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md)、[§38.51.2](ch38-s51-formula-42-bare-coproduct-code-matter-lock-and-bit42-staircase.md#sec-ch38-51-2)）中，**除所有主体共用的同一套求值约定外，比特之外并无第二本外部法典**，主体之间的差别全在比特里——主体自身的深层 `12-bit` 构型本身就是正在求值的逻辑门电路！因此“由这组确定性编码决定”不是被外物奴役，字面上正是**“由主体自己是谁来决定”**。

3. **反预测否定策略对因果锥内已披露拉普拉斯妖预言的对角逃逸（`NUM` + `文献结果`）**：
   设宇宙内部某台预测机（内部拉普拉斯妖［Laplace 1814］）试图提前算出主体的下一步二元动作 $p \in \mathbb{B}$，并将预言状态 $d \in \{\varnothing\} \cup \mathbb{B}$（其中 $\varnothing$ 表示未向主体披露，$p \in \mathbb{B}$ 表示已披露进主体因果锥）传入主体输入端。定义主体的确定性反预测响应映射 $\mathcal{E} : \mathbb{B}\times(\{\varnothing\} \cup \mathbb{B}) \to \mathbb{B}$：

   $$
   \begin{aligned}
   \mathcal{E}(c, d) &\;:=\; \begin{cases}
   c, & d = \varnothing, \\
   \neg p, & d = p \in \mathbb{B},
   \end{cases} \\
   \forall (c, p) \in \mathbb{B}\times\mathbb{B},\qquad \mathcal{E}(c, p) &\;=\; \neg p \;=\; 1 - p \;\neq\; p \qquad (4 / 4).
   \end{aligned} \tag{38.52.10}
   $$

   公开预测分支的不相等来自[布尔取反无不动位](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Data/Bool/Basic.lean#L121)。

   当外部预测保持静默（$d = \varnothing$）时，主体原样执行内生初衷 $c \in \mathbb{B}$；一旦预言 $p \in \mathbb{B}$ 向主体因果锥披露，**对于采用该反预测否定策略 $\mathcal{E}$ 的主体**，在全部 `4 / 4` 组布尔输入 $(c, p) \in \mathbb{B}^2$ 上均有 $\mathcal{E}(c, p) = \neg p \neq p$（`NUM`）。这里保持边界完全透明：若某个顺从型主体采用返回 $p$ 的合作策略，预测自然可以命中；但**只要反预测策略 $\mathcal{E}$ 在主体因果锥内物理可实现，就没有任何将预言披露进主体因果锥的单一内部预测器能对一切确定性主体达成普遍正确预测**！这一最简 `1-bit` 对角反证分别与图灵停机自指对角化［Turing 1936］、波普尔经典物理内部预测机自干扰不决定性［Popper 1950］、麦凯关于向决策者自身披露预言的主体相对性论证［MacKay 1960, 1967］、沃尔珀特物理推断机普遍不可能定理［Wolpert 2008］以及劳埃德自指决策系统实时不可预判性分析［Lloyd 2012］形成清晰的文献呼应。

::: {.viz src="pure-binary-4096-gear-motion-and-choice-sandbox" preset="counter-predictive-selfref-spoiler-shield" height="500"}
把预测送进因果锥：在十二比特逻辑门即自我构型的同像底座上，沿时间轴遍历将内部预测器预言送入主体因果锥的全部四组初衷与预言二元配对（打开完整实验室可切换至未披露静默观测以原样保持内生初衷），核验确定性反预测否定策略在 4 / 4 组情形下当场推翻已披露预言的对角逃逸（NUM / MODEL）。
:::

---

## 38.52.4 纯二进制闭合齿轮与内生选择模型 $\mathfrak{G}_{12\to 3}$、十通道零浮点核验总账、开放课题与向 §38.53 的移交 {#sec-ch38-52-4}

我们将 `3 → 6 → 12 → 3 bits` 纯二进制去魅齿轮、无外钟阻挫内生运动假说与确定性深层自主选择封装为正式理论模型，给出十通道零浮点精确核验总账、开放课题与三层认识论封账，并移交至[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)：

::: {.definition #def-ch38-pure-binary-4096-gear-motion-choice-model title="3 → 6 → 12 → 3 bits 纯二进制闭合齿轮、零静止解分形差速内生运动与确定性深层自主选择模型（MODEL）"}
在本书 **`MODEL`** 时空—计算—主体综合层中，**`4096` 纯二进制闭合齿轮与内生自主选择模型**定义为三元组

$$
\mathfrak{G}_{12\to 3} \;:=\; \Bigl(\bigl(\mathbb{B}^3,\, \mathbb{B}^6,\, \mathbb{B}^{12},\, \Pi_{12\to 3}\bigr),\; \bigl(\mathcal{L},\, \mathcal{R}_3,\, \Delta_{7:8,\,63:64}\bigr),\; \bigl(\mathbb{B}^3\times\{0,\dots,511\}^K,\, \chi_K,\, \mathcal{E}\bigr)\Bigr), \tag{38.52.11}
$$

其中：（1）纯二元空间塔 $(\mathbb{B}^3, \mathbb{B}^6, \mathbb{B}^{12})$ 不引入任何超二元多值逻辑，并由式（38.52.3）的 `512 : 1` 满射异或粗粒化 $\Pi_{12\to 3}$ 将 `12 bits` 折回上层 `3-bit` 空间体素加腹内 `9-bit` 隐藏微态；（2）式（38.52.5）–（38.52.7）以 $\mathcal{L}$ 在 $\Delta_8$ 上的 `0 / 8` 零静止解、$\mathcal{R}_3$ 的 `0 / 8` 不动点与 `6 + 2 = 8` 循环分解及 $\gcd(7,8) = \gcd(63,64) = 1$ 互素步进余数周期（`NUM`）为代数底座，构建无外钟分形差速内生运动的物理 `MODEL` 诠释；（3）式（38.52.8）–（38.52.10）由 $K \ge 1$ 层折叠下 $512^K$ 种深层内态的全位零死位平衡十字路口分岔 $\chi_K$（$K = 2$ 实例为 $\chi = \chi_2$）、`12-bit` 电路即自我同像自决与反预测策略 $\mathcal{E}$ 的 `4 / 4` 对角逃逸刻画确定性二元编码内的结构自主选择。
:::

::: {.example #ex-ch38-pure-binary-4096-ten-channel-audit title="3 → 6 → 12 → 3 bits 纯二进制去魅、单侧零静止解、扭转环 6 + 2 轨道、7 : 8 互素余数与确定性深层选择的十通道零浮点核验总账（手工推导 / NUM）"}
本节全部十项纯二进制基数、粗粒化纤维、不动点零解、周期循环分解、互素余数与确定性选择分岔均由零浮点精确整数与布尔算术核实（`手工推导` / `NUM`）：

| 核验通道 | 显式纯二进制空间、映射或布尔算式 | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **1. 纯二元三级位宽基数** | $(\mathbb{B}^3,\, \mathbb{B}^6 = \mathbb{B}^3\times\mathbb{B}^3,\, \mathbb{B}^{12} = \mathbb{B}^6\times\mathbb{B}^6)$ 及双射 $(\iota_3, \iota_6, \iota_{12})$ | 基数依次为 **`[8, 64, 4096]`**（即 $2^3, 2^6, 2^{12}$），全程 `0` 个超二元多值逻辑原语 |
| **2. `6-bit` 静帧与跃迁剖分** | $\iota_6(\mathbf{p}, \mathbf{n}) \in \{0,\dots,63\}$ 区分 $\mathbf{p} = \mathbf{n}$ 与 $\mathbf{p} \neq \mathbf{n}$ | 精确拆为 **`8` 个冻结静态态** $\Delta_8 = \{0,3,12,15,48,51,60,63\}$ 加 **`56` 支跃迁箭头**（$42$ 为 $(0,0,0)\to(1,1,1)$） |
| **3. `12-bit` 三视图等价校验** | `6 + 6` 母子齿轮、`12 × 1` 原胞棱开关与三轴 `4 + 4 + 4` 双输入布尔门 | 双喉锚点 $(42, 42)$ 编码为 **`64 × 42 + 42 = 2730 = 0xAAA`**；单轴 `16` 门含异或门 **`6`（$0110_2$）**与与非门 **`7`（$0111_2$）** |
| **4. `12 → 3` 均匀 `512 : 1` 折叠** | $\Pi_{12\to 3}(w_{\mathrm{out}}, w_{\mathrm{in}}) = \mathbf{n}_{\mathrm{out}} \oplus \mathbf{n}_{\mathrm{in}} \in \mathbb{B}^3$ | 满射秩 `3`、零度 `9`，全部 **`8 / 8` 个宏观目标纤维大小恒为 $512 = 2^9$**（$8 \times 512 = 4096$，终结维度膨胀） |
| **5. `116` 层二进空间倍增因子** | 跨层 `1 : 2` 线度倍增精确整数幂 $2^{116}$ | **`83,076,749,736,557,242,056,487,941,267,521,536`**（$\approx 8.31\times 10^{34}$；配 $\ell_{\mathrm{P}}$ 量级基准约 `1.34 m`） |
| **6. 单侧反接零静止解检验** | 二值布尔域上 $\mathcal{L}(\mathbf{p},\mathbf{n}) = (\neg\mathbf{n},\neg\mathbf{p})$ 与冻结集 $\Delta_8$ 求交 | 在 `8` 个冻结静态态上严格具 **`0 / 8` 个静止解**；全部 `8` 个自洽不动点 $\{21,22,25,26,37,38,41,42\}$ 皆为跃迁箭头 |
| **7. 三维扭转环 `6 + 2` 振荡分解** | $\mathcal{R}_3(x,y,z) = (\neg z, x, y)$ 对 $\{0,\dots,7\}$ 的穷举 `8` 态布尔求值 | **`0 / 8` 个不动点**；双射拆为 **`1` 条周期 `6` 环**（$0\to 1\to 3\to 7\to 6\to 4\to 0$）加 **`1` 条周期 `2` 环**（$2\leftrightarrow 5$），`6 + 2 = 8` 态 |
| **8. `7 : 8` 与 `63 : 64` 互素余数** | `Chair7`（`7`）配 $2^3$（`8`）及 $3\times 21$（`63`）配 $2^6$（`64`） | **$\gcd(7,8) = 1$（$8\bmod 7 = 1$，$\operatorname{lcm} = 56$）**每轮 $+1\bmod 7$ 扫遍 $1..6$ 至第 $7$ 轮归 `0`（`[1,2,3,4,5,6,0]`）；**$\gcd(63,64) = 1$（$\operatorname{lcm} = 4032$）** |
| **9. $512^K$ 全位十字路口分岔** | $K=1,2,3$ 下 $512^K$ 内态数及 $\chi = \chi_2$ 在 $\mathbf{a}_A=((1,0,1),42,0)$、$\mathbf{a}_B=((1,0,1),43,0)$、$\mathbf{a}_C=((1,0,1),42,1)$ 上求值 | $K$ 层蕴含 **`[512, 262144, 134217728]`** 种内态（$K=2$ 全 `24` 输入位零死位）；非平衡 $(1,0,0)$ 同出 `0`，平衡路口 $(1,0,1)$ 分岔为 **$\mathbf{a}_A\mapsto 0$（左）对比 $\mathbf{a}_B,\mathbf{a}_C\mapsto 1$（右）** |
| **10. 反预测策略 `4 / 4` 对角逃逸** | 反预测否定策略 $\mathcal{E}(c, p) = \neg p$ 遍历 $(c, p) \in \mathbb{B}^2$（对比 $d = \varnothing$） | 已披露时在全部 **`4 / 4` 组布尔对**上 $\mathcal{E}(c, p) \neq p$（未披露 $d = \varnothing$ 时原样保持内生初衷 $\mathcal{E}(c,\varnothing) = c$） |
:::

::: {.problem #prob-ch38-pure-binary-macro-emergence-and-agency-calibration title="普朗克至米级重整化不动点无参数物理定标、多原胞异步扭转环振荡器锁相与退相干及超越结构相容论的神经现象学桥接（OPEN）"}
将纯二进制闭合齿轮与内生自主选择模型 $\mathfrak{G}_{12\to 3}$ 推向连续物理定量预言与认知神经科学实证时，三项前沿课题严格保持开放（`OPEN`）：

1. **从离散第 `0` 层到米级宏观空间的无自由参数重整化不动点物理定标**：式（38.52.4）借外部实测普朗克长度 $\ell_{\mathrm{P}}$ 给出了 `116` 层二进倍增的量级示意，如何不借外部手工输入尺度、纯从多尺度重整化不动点导出绝对物理长度与时间单位，仍与[§39.17](ch39-s47-falsifiable-physical-predictions-vs-continuum-qft-and-flat-lattice.md)共同保持开放；
2. **多原胞异步三维扭转环振荡器网格的宏观锁相、洛伦兹色散恢复与热退相干**：有限个原胞若始终由同一双射推进，未锁相的初态便不能进入永久的相位锁定（[§38.52.2](#sec-ch38-52-2)）；当海量无全局主时钟的 `12-bit` 原胞各自按单侧反接与 `7 : 8` 互素差速并发耦合演化时，应取哪种耦合、宏观锁相在何种意义上（例如近似、有限时窗内，或向环境输出相位差）仍能成立，以及其跨晶格相对相位耦合如何涌现出各向同性连续相对论波锥与热力学箭头，尚待严格导出；
3. **生物皮层神经网络实现与超越结构相容论的第一人称主观感受质（qualia）桥接**：$\mathfrak{G}_{12\to 3}$ 刻画了确定性编码内 $K$ 层折叠记忆（$512^K$ 种内态）的历史自决与反预测因果不可锁死性，但该计算结构如何映射至生物脑突触动力学、以及为何伴随第一人称主观意识体验，仍属未解科学前沿。
:::

::: {.remark #rem-ch38-pure-binary-4096-epistemic-boundary title="芝诺飞矢悖论、香农开关电路与约翰逊扭转环移位计数器、Chair7/Chair44 单砖及反预测对角不可预判性文献归属与三层认识论封账"}
本节对应原始命题总账 [A209](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)（`TURN-218`）。下面三类证据涵盖 Lean 已验证的结果、有限计算、文献与模型论断。

1. **零浮点精确有限整数与布尔算术核验（`手工推导` / `NUM`）**：$[8, 64, 4096] = [2^3, 2^6, 2^{12}]$ 双射 $(\iota_3,\iota_6,\iota_{12})$、`64 = 8 + 56` 静帧与跃迁剖分、粗粒化 $\Pi_{12\to 3}$ 在全部 `8 / 8` 宏观目标上的均匀 $512 = 2^9$ 纤维、精确整数幂 $2^{116}$、二值布尔域上 $\mathcal{L}$ 与 $\Delta_8$ 的 `0 / 8` 零静止解、由穷举 `8` 态布尔求值直接得出的离散同步映射 $\mathcal{R}_3$ 之 `0 / 8` 不动点与 `6 + 2 = 8` 双循环轨道分解 `(0→1→3→7→6→4→0)` + `(2↔5)`、互素余数 $\gcd(7,8) = \gcd(63,64) = 1$（每轮 $+1\bmod 7$ 扫遍 $1,\dots,6$ 后第 $7$ 轮归 `0`）、奇权重常数 `42`（$\operatorname{wt}_{\mathrm{H}}(42)=3$）下全输入位零死位决策映射 $\chi_K$（$K = 2$ 时 `24` 位全激活）对 $\mathbf{a}_A$ 与 $\mathbf{a}_B, \mathbf{a}_C$ 在非平衡 $(1,0,0)$ 同出 `0` 而在平衡路口 $(1,0,1)$ 分岔为 `0` 对比 `1`、以及反预测否定策略 $\mathcal{E}$ 在 $\mathbb{B}^2$ 上的 `4 / 4` 对角逃逸（[@ex-ch38-pure-binary-4096-ten-channel-audit]），全部由有限整数与布尔算术精确核实；
2. **外部古典运动哲学、二元开关与扭转环电路、平面及三维重铺砖与自指反预测文献归属（`文献结果`）**：单帧静态位置不含运动的飞矢悖论归属亚里士多德《物理学》（Aristotle, *Physics* VI.9, `239b5–33`）；二元布尔开关电路代数归属 C. E. Shannon（*Trans. AIEE* **57**(12), 713–723, 1938），反馈反相移位寄存器计数器架构归属 R. R. Johnson（"Electronic counter", US Patent 3,030,581, 1953 年首次申请／1962 年授权；本节 `3` 比特离散同步环 $\mathcal{R}_3$ 的 `6 + 2 = 8` 轨道计数直接由第 1 款 `8` 态布尔穷举给出，而物理奇数级 $2m+1\ge 3$ CMOS 反相器环形振荡则仅作依赖环路增益、传播延迟与非亚稳态工作假设的电路级 `MODEL` 类比）；平面 `L` 形三格骨牌与自相似重铺图形（rep-tiles）归属 S. W. Golomb（*Amer. Math. Monthly* **61**(10), 675–682, 1954；*Math. Gazette* **48**(366), 403–412, 1964），三维 `7` 格 `Chair7` 方块代换铺砌见 M. Baake 与 U. Grimm（*Aperiodic Order, Vol. 1*, Cambridge Univ. Press, 2013, §6.7，例 6.8），手性三维非周期单砖 `Chair44` 归属 Tsiokos（2026，`arXiv:2609.19214v1`）；经典全知预测智者（“拉普拉斯妖”）归属 P.-S. Laplace（*Essai philosophique sur les probabilités*, 1814），而与因果锥内反预测逃逸相关的停机自指对角化、经典预测器自干扰、向决策主体披露预言的主体相对性、物理推断机普遍不可能性及自指决策实时不可预判性分别归属 A. M. Turing（*Proc. London Math. Soc.* (2) **42**, 230–265, 1936）、K. R. Popper（*Brit. J. Philos. Sci.* **1**(2–3), 117–133 & 173–195, 1950）、D. M. MacKay（*Mind* **69**(273), 31–40, 1960；*Freedom of Action in a Mechanistic Universe*, Cambridge Univ. Press, 1967）、D. H. Wolpert（*Physica D* **237**(9), 1257–1281, 2008）与 S. Lloyd（*Phil. Trans. R. Soc. A* **370**(1971), 3597–3610, 2012）；
3. **纯二进制闭合齿轮、无外钟内生运动假说与结构自主选择综合模型及开放前沿（`MODEL` / `OPEN`）**：三元组模型 $\mathfrak{G}_{12\to 3}$（[@def-ch38-pure-binary-4096-gear-motion-choice-model]）、宏观米级空间 `116` 层二进横向平铺图景、奇数级 CMOS 环形自激振荡的电路级类比以及将有限布尔映射无静态不动点与互素余数级联诠释为无外钟内生运动的物理动力学假说、还有将 $K$ 层折叠下 $512^K$ 种深层内态分岔加 `12-bit` 同像自决与反预测策略可实现性综合为确定性编码内的结构自主选择均属 **`MODEL`**；无参数物理尺度定标、多原胞异步振荡锁相及神经现象学主观体验桥接严格保持 **`OPEN`**（[@prob-ch38-pure-binary-macro-emergence-and-agency-calibration]）。
:::

---

**从 `3 → 6 → 12 → 3 bits` 闭合齿轮迈向 [§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md) 的单拍可逆动力学与规范权限账本**：

至此，我们把看似高不可攀的 `4096` 彻底还原为最朴素的 **`3 → 6 → 12 → 3 bits` 纯二进制闭合齿轮**——没有半个比特超出 `{0, 1}`，二值布尔反接零静止解与 `7 : 8` 互素余数为无外钟内生运动提供了透明的有限代数底座，而 $K$ 层折叠记忆所蕴含的 $512^K$ 种深层内态、`12-bit` 电路即自我同像门与反预测否定策略 $\mathcal{E}$ 共同确立了确定性编码内的深层结构自主选择（`NUM` / `MODEL`）。

然而，一旦整座微观本体水落石出地化为这一枚 `12-bit` 纯二进制开关盒，紧接着便浮现出更尖锐的单拍机制追问：**这 `12` 个比特每走一拍的显式时间可逆演化方程究竟长什么样？每一拍究竟允许改多少个自由度、具体哪几位归因果历史锁定、哪几位归公共边界耦合、哪几位完全归观察者自指改写？** 下一节 **[§38.53 12-bit 纯二进制二阶可逆动力学（Feistel 蛙跳电路）、单拍 3 + 3 + 6 自由度三级权限锁与观察者自指规范改位的三道物理账单（MODEL）](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)** 将把这台 `12-bit` 引擎的单拍电路与三道物理守恒账单逐位摊开，并一路衔接多观察者耦合与 **[§39.19](ch39-s49-pure-binary-three-focal-lengths-gr-qm-and-self-referential-universe-in-12-bits.md)** 在同一枚 `12-bit` 开关盒上构建的广义相对论、量子力学与自指宇宙三焦距统一模型（`MODEL`）！

<a id="binary-gear-12-full-lab"></a>

::: {.viz src="pure-binary-4096-gear-motion-and-choice-sandbox" height="620"}
纯二进制 4096 闭合齿轮、无外钟内生运动与深层自主选择完整实验室（OMEGA//BINARY-GEAR-12）：联动三至六至十二再折回三比特的 512 : 1 粗粒化齿轮、单侧反接 0 / 8 零静止解与三维扭转环 6 + 2 = 8 轨道、7 : 8 与 63 : 64 互素余数差速、多层 512 幂次深层记忆 42 对比 43 十字路口分岔，以及因果锥内 4 / 4 反预测对角逃逸（NUM / MODEL）。
:::
