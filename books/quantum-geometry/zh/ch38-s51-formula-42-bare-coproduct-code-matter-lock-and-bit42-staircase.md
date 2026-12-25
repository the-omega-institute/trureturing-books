# 38.51 纯 (2, ·³) 四项余积展开式 42 = 2³ × 2 + 2^(2²) + 2³ + 2（MODEL）：消去外来素数 5、d = 3 代码—物质容量锁合与 ChairTile64 直抵 bit 42 的前置阶梯 {#sec-ch38-formula-42-bare-coproduct-code-matter-lock-and-bit42-staircase}

> “$42 = 2^3 \times 2 + 2^{2^2} + 2^3 + 2$”

在[§38.50](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md)中，我们在单枚 `u64` 原胞内对唯一内锚观察者焦点 **`42`（四进制 `(2, 2, 2)_4`，二进制 `101010₂ = 0x2A`）** 实施单点穿孔，将[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)的无观察者 `(2 × 2)³` 笛卡尔仿射标架对偶配对为单孔虫洞射影极坐标图卡 `64 = 3 × 21 + 1 (42)`。然而，悬在焦点十进制标签 **`42`** 自身内部的一桩根本疑案仍待揭晓：按常规位置二进制展开，$42 = \mathtt{101010_2} = 2^5 + 2^3 + 2^1 = 32 + 8 + 2$，其最高位幂次 **`5`** 似乎凭空混入了一枚游离于 `{2, 3}` 之外的外来素数！**究竟 `42` 本身能否彻底消去素数 `5` 与一切任意标量乘子、纯粹用裸二元正交字母表 `(2, ·³)` 内部展开？而它展开后的四项余积结构，又为何同时呼应着 `OrthoLisp-64` 的无指针三维同像性（[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md)）与 `OQR-0` 纯求值 `NAND` 微内核的完备二元布尔真值表代数（[§38.46](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md)）？**

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A207**（`TURN-216`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）以一道极简四项等式为这一素数归零疑案落下定音锤。在标准右结合幂塔约定 $2^{2^2} := 2^{(2^2)} = 2^4 = 16$ 下，该式经零浮点精确整数算术（`手工推导` / `NUM`）求值为 $2^3 \times 2 + 2^{2^2} + 2^3 + 2 = 16 + 16 + 8 + 2 = \mathbf{42}$，通篇仅出现 `{2, 3}` 中的原语记号。为严格恪守全书四层认识论契约，我们将三层精确有限数学结果（`手工推导` / `NUM`）与其体系结构及本体论综合诠释（`MODEL`）清晰划界：在 `NUM` 一侧，（i）将四项加数 `[16, 16, 8, 2]` 提升为裸 `(2, ·³)` 不交并余积类型 $\mathsf{Ontology}_{42} := (\mathcal{T}_3(\mathbb{B})\times\mathbb{B}) \sqcup ((\mathbb{B}\times\mathbb{B})\to\mathbb{B}) \sqcup \mathcal{T}_3(\mathbb{B}) \sqcup \mathbb{B}$，可建立到 $\{0,\dots,41\}$ 的显式确定性 `42 / 42` 互逆双射 $(\mathsf{encodeOntology}_{42}, \mathsf{decodeOntology}_{42})$；（ii）在全体自然数空间维数 $d \in \mathbb{N}$ 上，容量方程 $2^d \times 2 = 2^{2^2}$ 具有**全局唯一自然数解 $d = 3$**，由显式 `16 / 16` 规范索引双射 $(\mathsf{kleinCellToLogicGate}, \mathsf{logicGateToKleinCell})$ 见证，并导出跨初等恒等式 $2^3 + 1 = 3^2$ 的精确重组 $42 = 2(2^3+1) + 3\cdot 2^3 = 2\cdot 3^2 + 3\cdot 2^3 = 18 + 24$（折半恰为对径极值 $21 = 9 + 12$）；（iii）在 `ChairTile64` 位棋盘上，容量依次为 `[16, 16, 8, 2]` 的四块两两不交前置位掩码严密铺满 `bits 0..41`（`M_pre42 = 0x000003FFFFFFFFFF`，其中 $z = 1$ 层掩码恰含内拱心石针孔 `bit 21 = (1,1,1)`），使得位置 `u64` 整数加一 `M_pre42 + 1 = 0x0000040000000000 = (1 << 42)` 经 42 位进位涟漪一步踏中虫洞 **`bit 42 = (2,2,2)`**。在 `MODEL` 一侧，将 $d = 3$ 时的 $2^3 \times 2 = 2^{2^2}$ 诠释为“代码即物质”（`Code == Matter`）同像容量锁合、并将 `0x000003FFFFFFFFFF + 1 = (1 << 42)` 诠释为直抵 `(2,2,2)` 的结构前置阶梯，由此在[§38.51.1](#sec-ch38-51-1)–[§38.51.4](#sec-ch38-51-4)收束前五十一节（§38.1–§38.51）的 `(2, ·³)` 代数合龙，并开启[§38.52](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md)–[§38.56](ch38-s56-layerless-timeless-coinductive-ontology-and-finite-window-projections.md)的纯二进制与余归纳观察者弧，再经[§38.57](ch38-s57-foveated-information-inflation-attention-choice-experience-and-observer-is-time.md)–[§38.59](ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)通向[第三十九章](ch39-axiom-omega-grand-unification.md)。

---

## 38.51.1 八项零公理结构基线、超越遗传基-2 范式与同质双 `16` 平拆消去外来素数 `5` 及裸余积类型 $\mathsf{Ontology}_{42}$ {#sec-ch38-51-1}

作为并列引述的全书结构基线参照（严格覆盖其各自陈述的数学定理，下文 `42` 四项求值、余积双射、维数唯一性判据与 64 位前置阶梯掩码均由零浮点有限算术独立核实），我们先列出关于劳维尔自应用逃逸包、确定性与停机幂等稳定演化、有理二阶射流三阶幂零、半步三元组归一化格拉姆行列式、赫维茨晶核单位加倍模平方等于四及单纯上边缘幂零的八项冻结声明（本版锁文件中官方声明级公理列表严格为空 `[]`，挂蓝色 **`LEAN ✓ · 无公理`** 徽章）：

::: {.theorem #thm-ch38-formula42-axiom-free-anchors title="劳维尔自应用逃逸包、确定性与停机稳定 FRACTRAN 步进、有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零（零公理结构基线组）" lean="D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1"}
在本版锁文件解析出的提交与官方声明公理测量后端下，下列八项声明的官方公理列表均严格为空（`[]`）且同时成立：

1. **劳维尔自应用片段与静态目录逃逸**（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：给定 $f:Y\to Y$ 与目录 $g:A\to A\to Y$，扭转对角线为 $a\mapsto f(g(a,a))$。逃逸等价于这条对角线不在 $g$ 的值域中。若 $f$ 无不动点，则任意这样的目录都无法表示该扭转对角线。另有一个布尔自映射与单元素索引目录的组合不发生逃逸。
2. **确定性状态演化与停机不动点自发静默**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任一 FRACTRAN 程序，从同一自然数出发的任意两个合法单步转移结果相同。若从 $n$ 运行 $k$ 步后已停机，则任意再运行 $r$ 步仍得到第 $k$ 步的状态。
3. **有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)）：三槽有理射流满足 $\varepsilon_{\mathrm{jet}}^3 \approx \langle 0,0,0\rangle$ 与 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，固定整四元数三元组 $\mathbf{1}=(1,0,0,0)$、$p_{1/2}=(1,1,0,0)$、$q_{1/2}=(1,0,1,0)$ 的归一化格拉姆行列式满足 $\operatorname{detGram3}(\mathbf{1},p_{1/2},q_{1/2}) \approx \frac{1}{4}$，赫维茨晶核单位坐标加倍后的模平方等于 `4`，对取值于满足群律的加法交换群的任意一阶上链 $c$，$d_2(d_1 c)$ 在任意四个顶点上的值为零。
:::

::: proof
第 1 款在自应用对角元 $a \mapsto f(h(a)(a))$ 上反证；第 2 款对优先级表与停机后步数作归纳；第 3 款逐项核验三槽交叉相乘射流、半步格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方与单纯交错和。完整证明由 Lean 内核检查。
:::

为看清题记等式相较常规进位制究竟跨越了哪一步，我们将整数 `42` 的三种精确加法表示并列对比：

1. **标准位置二进制混入外来素数幂 `5`（`NUM`）**：写成 $42 = \mathtt{101010_2} = 2^5 + 2^3 + 2^1$ 时，首项 `32` 元块 $2^5$ 在指数上引入了素数 **`5`**，直接溢出了由二元极性 $\mathbb{B}$（`2`）与三维空间正交积 $\mathcal{T}_3$（`·³`）构成的 `{2, 3}` 裸原语字母表。
2. **古德斯坦（Goodstein 1944）纯遗传基-2 范式与未分化的同质双 `16` 中间平拆（`NUM` / `文献结果`）**：将所有指数递归改写为互异的 `2` 的幂和（$5 = 2^2 + 1$，$3 = 2 + 1$）可得古德斯坦纯遗传基-2 范式 $42 = 2^{2^2 + 1} + 2^{2 + 1} + 2$［Goodstein 1944］，此式虽借 $5 = 2^2 + 1$ 消去素数 `5`，却同时把指数 $3 = 2 + 1$ 拆开而抹去了三维构造子 `·³`；反之，若保留 $2^3$ 并把首项平拆为非正规重幂和 $2^{2^2} + 2^{2^2} + 2^3 + 2$，仍留下两份毫无区分的同质 `16` 元块。
3. **分化的裸 `(2, ·³)` 四项余积展开式（`NUM` + `MODEL`）**：对其中一份 `16` 元块施以初等指数关系 $3 + 1 = 4 = 2^2$ 将其分化为三维带喉乘积 $2^3 \times 2$，同时令另一份 `16` 元块保持标准右结合迭代幂形式 $2^{2^2} = 2^{(2^2)} = 16$（对照 Knuth［1976］箭号幂塔记号 $2\uparrow(2\uparrow 2)$）：

$$
\begin{aligned}
42 &\;=\; \underbrace{2^5 + 2^3 + 2^1}_{\text{位置二进制（混入外来素数 }5\text{）}} \;=\; \underbrace{2^{2^2 + 1} + 2^{2 + 1} + 2}_{\text{古德斯坦纯遗传基-}2\text{ 范式}} \;=\; \underbrace{2^{2^2} + 2^{2^2} + 2^3 + 2}_{\text{同质双 }16\text{ 中间平拆}} \\
   &\;=\; \underbrace{(2^3 \times 2) + 2^{2^2} + 2^3 + 2}_{\text{分化裸 }(2,\,\cdot^3)\text{ 四项余积展开}} \;=\; 16 + 16 + 8 + 2.
\end{aligned} \tag{38.51.1}
$$

在分化展开式（38.51.1）中出现的每一个数字符号均严格落于 `{2, 3}` 之内，且**没有任何一项附带外部标量重数乘子**：四项加数恰好一一对应由 $\mathbb{B} := \{0,1\}$（`2`）、三轴正交积 $\mathcal{T}_3(X) := X \times X \times X$（`·³`）、笛卡尔积（`×`）、函数幂（`→`，由 $|A \to B| = |B|^{|A|}$ 得 $|(\mathbb{B}\times\mathbb{B}) \to \mathbb{B}| = 2^{2\times 2} = 2^{2^2} = 16$）与不交余积（`⊔`，`+`）构造的四个互异有限类型分支：

$$
\mathsf{Ontology}_{42} \;:=\; \bigl(\mathcal{T}_3(\mathbb{B}) \times \mathbb{B}\bigr) \;\sqcup\; \bigl((\mathbb{B}\times\mathbb{B}) \to \mathbb{B}\bigr) \;\sqcup\; \mathcal{T}_3(\mathbb{B}) \;\sqcup\; \mathbb{B}, \qquad \bigl|\mathsf{Ontology}_{42}\bigr| \;=\; 16 + 16 + 8 + 2 \;=\; \mathbf{42}. \tag{38.51.2}
$$

::: {.viz src="formula42-bare-coproduct-and-staircase-sandbox" preset="four-term-coproduct-assembly-42" height="500"}
不借外来素数 `5` 拼出裸余积 `42 = (2³ × 2) + 2^(2²) + 2³ + 2`（`NUM` / `MODEL`）：对照位值式 `2⁵ + 2³ + 2¹` 与古德斯坦写法，将青色微胞（`16`）、紫色逻辑塔（`16`）、品红空间砖（`8`）与墨色极性对（`2`）四块不交拼合为 `42`，琥珀色标定当前焦点块。
:::

对 $b = (b_x, b_y, b_z) \in \mathcal{T}_3(\mathbb{B})$ 记八卦限索引 $\operatorname{brickIdx}(b) := b_x + 2b_y + 4b_z \in \{0,\dots,7\}$，并对任一二元双输入布尔算子 $g : \mathbb{B}\times\mathbb{B} \to \mathbb{B}$ 记真值表四元组 $(f_{00}, f_{01}, f_{10}, f_{11}) := \bigl(g(0,0), g(0,1), g(1,0), g(1,1)\bigr) \in \mathbb{B}^4$，即得显式确定性编码双射 $\mathsf{encodeOntology}_{42} : \mathsf{Ontology}_{42} \xrightarrow{\sim} \{0,\dots,41\}$：

$$
\mathsf{encodeOntology}_{42}(x) \;:=\; \begin{cases}
\operatorname{brickIdx}(b) + 8\tau \in \{0,\dots,15\}, & x = \mathsf{kleinCell}(b,\tau) \in \mathcal{T}_3(\mathbb{B})\times\mathbb{B}, \\
16 + (f_{00} + 2f_{01} + 4f_{10} + 8f_{11}) \in \{16,\dots,31\}, & x = \mathsf{logicGate}(g) \in (\mathbb{B}\times\mathbb{B})\to\mathbb{B}, \\
32 + \operatorname{brickIdx}(b) \in \{32,\dots,39\}, & x = \mathsf{spaceBrick}(b) \in \mathcal{T}_3(\mathbb{B}), \\
40 + p \in \{40,41\}, & x = \mathsf{polarity}(p) \in \mathbb{B}.
\end{cases} \tag{38.51.3}
$$

其显式确定性逆映射 $\mathsf{decodeOntology}_{42} : \{0,\dots,41\} \xrightarrow{\sim} \mathsf{Ontology}_{42}$ 将 $\{0,\dots,41\}$ 无缝划分为四段连续且互不重叠的索引切片：

- **切片 `[0..15]`（`KleinCell16`，$2^3 \times 2 = 16$ 个居留元）**：$i \in \{0,\dots,15\} \mapsto \mathsf{kleinCell}\bigl(\operatorname{brickIdx}^{-1}(i \bmod 8),\, \lfloor i/8\rfloor\bigr)$；
- **切片 `[16..31]`（`LogicGate16`，$2^{2^2} = 16$ 个居留元）**：$i \in \{16,\dots,31\} \mapsto \mathsf{logicGate}\bigl((u,v) \mapsto ((i - 16) \gg (2u + v)) \mathbin{\&} 1\bigr)$；
- **切片 `[32..39]`（`SpaceBrick8`，$2^3 = 8$ 个居留元）**：$i \in \{32,\dots,39\} \mapsto \mathsf{spaceBrick}\bigl(\operatorname{brickIdx}^{-1}(i - 32)\bigr)$；
- **切片 `[40..41]`（`Polarity2`，$2$ 个居留元）**：$i \in \{40,41\} \mapsto \mathsf{polarity}(i - 40)$。

对全部 `42 / 42` 个索引 $i \in \{0,\dots,41\}$ 恒有 $\mathsf{encodeOntology}_{42}(\mathsf{decodeOntology}_{42}(i)) = i$，且对全部 `42 / 42` 个居留元 $x \in \mathsf{Ontology}_{42}$ 恒有 $\mathsf{decodeOntology}_{42}(\mathsf{encodeOntology}_{42}(x)) = x$（[`address_round_trips`](lean:D5/S3/Combinatorics/Polycubes/Formula42Address.address_round_trips)，`LEAN ✓`）。

::: {.theorem #thm-ch38-formula42-address-round-trips title="42 个类型化地址的双向互逆" lean="D5/S3/Combinatorics/Polycubes/Formula42Address.address_round_trips"}
式（38.51.3）的编码取值于四个互不相交的分段。各段长度为 $16$、$16$、$8$ 和 $2$，起始地址分别为 $0$、$16$、$32$ 和 $40$。空间第一坐标放在最低位，门输入按 $00,01,10,11$ 排列。对每个带标签的值和每个从 $0$ 到 $41$ 的地址，编码和解码均互逆。
:::

::: {.viz src="formula42-bare-coproduct-and-staircase-sandbox" preset="ontology42-bijection-and-epistemic-matrix" height="500"}
`Ontology42` 全 `42 / 42` 地址逐项解码与回编双射核验（`NUM` / `MODEL`）：拨动琥珀色地址游标遍历青色 `[0..15]` 微胞、紫色 `[16..31]` 逻辑塔、品红 `[32..39]` 空间砖与墨色 `[40..41]` 极性切片，逐格核实 `encodeOntology42(decodeOntology42(i)) = i`。
:::

**分化展开式是不是范式（`手工推导` / `NUM`；项的语言与改写规则的取法属 `MODEL`）**：题记是成立的算术恒等式，这里只问它能否充当重写系统的范式。设改写可在和式的任一加项上进行，且值为 $16$ 的项中不可再改写的至多一个。$2^{2^2}$ 与 $2^3\times 2$ 是值同为 $16$ 的两个不同的项，至少有一个可改写，所以同含两者的和式都可改写，题记式不是范式。两个前提都不能去掉：去掉前者，可规定每个展开式一步改写为任意指定的代表；去掉后者，可以不设任何规则。

合流的系统是有的。（一）不计加项与因子的次序，取 $X^3\to X\times X\times X$、$2^2\to 2\times 2$、$2^{X\times 2}\to 2^X\times 2^X$、$2^{X+Y}\to 2^X\times 2^Y$、分配律与 $X+X\to X\times 2$：它终止且合流，每个正偶数的唯一范式由二进制数字读出，$42$ 给出 $2\times 2\times 2\times 2\times 2+2\times 2\times 2+2$。（二）只记加项 $2^e$（$e\ge 1$）的指数，禁用若干大于 $1$ 的指数，留下无穷多个可用：被禁的 $2^e$ 改写为 $2^{e-1}+2^{e-1}$；可用的 $2^e$ 每满 $2^k$ 个就合为 $2^{e+k}$，$e+k$ 是下一个可用指数。它终止且合流，范式是混合进位表示。只禁 $5$ 时，$42$ 的范式正是式（38.51.1）的同质双 `16` 式；此后把一份 $2^{2^2}$ 改记为 $2^3\times 2$ 才得题记式，这步改记若并作规则，余下的 $2^{2^2}$ 也可改写。

题记式也不决定更大常数的展开。只禁 $5$、禁模 $6$ 余 $5$ 的指数、禁不小于 $5$ 的素数指数，三者在 $42$ 上相同，而 `2730` 依次有 $7$、$8$、$9$ 项，十层脊 `0x0AAAAAAAAAAAAAAA` 依次有 $31$、$40$、$45$ 项。若只要求每个 $2^e$（$e\ge 1$）至多用两次，则 $W_{42}^{(K)}$ 恰有 $F_{6K-1}$ 种写法（$F_1=F_2=1$；按末位奇偶递推），三个常数依次为 $5$、$89$、`956,722,026,041` 种。以上推导未形式化，不计入 Lean 验证。

---

## 38.51.2 十四项通用冻结基线、$2^d \times 2 = 2^{2^2}$ 的全局 $d = 3$ 维数唯一性、`代码 ↔ 物质` 容量锁合（`MODEL`）与 `18 + 24 = 42` 重组桥 {#sec-ch38-51-2}

同样作为并列引述的全书结构基线参照（严格覆盖其各自陈述的数学定理），我们汇集本版锁文件所钉十四项通用冻结声明（挂**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-formula42-general-anchors title="物理二进制除法器、递归页表遍历与事后查表失效；齐肯多夫自动机、实线程单射与四元数 FRACTRAN 顺序分离；行列式乘性、有限记录捏合幂等、未读正交投影与相干质量；及沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解" lean="D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
依据本版 `trureturing.lock.json` 所记录的冻结声明签名，下列按四个主题编排的十四项数学定理在其显式假设下同时成立：

1. **物理二进制商余机、递归自映射页表遍历与静态查表非预期失效**（[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)）：对满足 $a < 2^w$、$0 < d$、$d < 2^w$ 的自然数 $w,a,d$，从反序 $w$ 位被除数 $a$、$(w+1)$ 位除数 $d$ 与全零 $(w+1)$ 位累加器构成的初始配置出发，将物理二进制除法器的可选单步转移算子迭代执行与位宽 $w$ 对应的正除数运行步数后，停机于编码了 $(w+1)$ 位余数 $a \bmod d$ 与 $w$ 位商 $\lfloor a / d\rfloor$ 的完成配置。在根页表将自指槽位映回根自身、将下标 $i$ 映至叶页表且叶页表将下标 $j$ 映至数据项的结构中，自根出发的多级页表遍历沿 $[i,j]$ 到达该数据项、沿 $[s_{\mathrm{self}},i]$ 到达叶页表，沿任意有限次重复的自指槽位回到根页表。对有限且相等可判定的索引集，若比较器的逐点自损失为零且承诺的依赖集合包含全部记录，则表拷贝的事后损失为零，且该承诺在每个索引处都违反非预期性。此外，“查表拷贝具零事后损失”并不能推出“其在一切自然数值收益函数下皆获正事前收益”（即否定从零损失查表拷贝到普遍正事前收益的蕴涵关系，而非声称对每个收益函数逐一失效）。
2. **齐肯多夫无相邻 `1` 合法性、黄金实线程单射与四元数 `FRACTRAN` 顺序分离**（[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)、[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)）：二进制齐肯多夫基自动机求值返回一个状态当且仅当输入字没有两个相邻的 `1`。黄金实线程嵌入映射为单射。反序四元数字在 $XY$ 与 $YX$ 顺序下的模方均等于退绕分母的平方；在该分母下，$Y$ 退绕门将 $XY$ 字约化回 $X$ 态，而在 $YX$ 字上则保持未启用。
3. **行列式乘性同态、有限记录捏合幂等、未读正交投影与副对角相干质量**（[`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)）：整数 $2\times 2$ 矩阵的行列式保持乘法。对有限维复矩阵上的有限完备正交投影族，未读捏合是幂等、自伴的希尔伯特—施密特正交投影，其像恰为满足 $P_i X P_j=0$（$i\ne j$）的矩阵。每个 $X$ 分解为捏合部分与正交残差，两者的平方范数之和等于 $X$ 的平方范数。在计算基下对单比特进行捏合时，丢弃部分的平方范数等于同一基下两个副对角矩阵元的模方之和。
4. **沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：八维计算基接沃尔什基捏合将 $X$ 映为 $\operatorname{tr}(X)\mathbf I_8/8$，其崔矩阵为 $\mathbf I_{64}/8$，秩为 $64$。全部 $64$ 个分支算子非零、两两希尔伯特—施密特正交，平方范数均为 $1/8$。对有限且相等可判定的标签集，若标签置换 $\sigma$ 与有序对置换 $\pi$ 满足相容性条件（对每个 $(i,j)$，$\pi(i,j)$ 为 $(\sigma(i),\sigma(j))$ 或其反序），且 $\pi^3=\mathrm{id}$，则 $\pi$ 的不动有序对数等于 $\sigma$ 的不动标签数的平方。对整数对 $(p,q)\ne(0,0)$，有理凯莱坐标的平方和等于 $1$。设 $X$ 非空，且读出与目标概念同以 $X$ 为定义域。目标可经读出分解（存在从读出的陪域到目标类型的恢复函数）当且仅当它从读出的划分拓扑到离散目标空间连续。
:::

::: proof
第 1 款由移位减法不变量、自槽深度归纳与非预期见证证出；第 2 款由齐肯多夫自动机、黄金间隔与四元数整除门导出；第 3 款展开 $2\times 2$ 行列式与正交投影迹恒等式；第 4 款由平坦沃尔什基、相容性与 $\pi^3=\mathrm{id}$ 下的不动有序对刻画、二平方恒等式与商拓扑原像证毕。完整证明由 Lean 内核检查。
:::

式（38.51.1）之所以能够把两份 `16` 元块分化为 $2^3 \times 2$ 与 $2^{2^2}$，根源在于一般自然数空间维数 $d \in \mathbb{N}$ 下前两项容量相等条件所锁定的三项精确结构事实：

1. **全体自然数空间维数 $d \in \mathbb{N}$ 上 $2^d \times 2 = 2^{2^2}$ 的全局 $d = 3$ 唯一性（[`gate_round_trips`](lean:D5/S3/Combinatorics/Polycubes/Formula42Address.gate_round_trips)，`LEAN ✓`）**：
   在 $d$ 维二元空间盒 $\mathbb{B}^d$ 配一枚二元穿喉／手性比特 $\mathbb{B}$ 所构成的微胞中，状态总容量为 $|\mathbb{B}^d \times \mathbb{B}| = 2^d \times 2 = 2^{d+1}$；与此同时，双输入二元布尔真值算子全集 $(\mathbb{B}\times\mathbb{B}) \to \mathbb{B}$ 的基数恒为与空间维数无关的 $2^{2\times 2} = 2^{2^2} = 16$。由于 $d \mapsto 2^{d+1}$ 在 $\mathbb{N}$ 上严格单调递增，令两者相等在全体 $d \in \mathbb{N}$ 上仅存唯一解：

   $$
   \forall d \in \mathbb{N},\qquad 2^d \times 2 \;=\; 2^{2^2} \;\Longleftrightarrow\; 2^{d+1} \;=\; 2^4 \;\Longleftrightarrow\; d + 1 \;=\; 4 \;\Longleftrightarrow\; d \;=\; \mathbf{3}. \tag{38.51.4}
   $$

   逐维核查立见其排他性：低维空间出现算子容量赤字（$d = 0 \implies 2 < 16$；$d = 1 \implies 4 < 16$；$d = 2 \implies 8 < 16$），**唯独三维空间 $d = 3$ 达成精确容量锁合 $2^3 \times 2 = 16 = 2^{2^2}$**，而一切更高维数 $d \ge 4$ 皆严格溢出（$2^{d+1} \ge 32 > 16$）。

   同样的计算给出一般情形（`手工推导`）：对整数 $q \ge 2$ 与 $n, d \ge 0$，$q^d \cdot q = q^{(q^n)}$ 当且仅当 $d = q^n - 1$，因为 $k \mapsto q^k$ 是单射。取 $q = 2$，$n$ 个二元输入锁定的维数是 $2^n - 1$，即 $0, 1, 3, 7, 15, \dots$；所以 $d = 3$ 是由“恰有两个二元输入”推出的，三个输入锁定的是 $d = 7$。

2. **显式 `16 / 16` 规范索引双射（`NUM`）对比“代码即物质”同像锁合诠释（`MODEL`）**：
   在唯一维数 $d = 3$ 处，借共享的四比特半字节（nibble）索引 $n = \operatorname{brickIdx}(b) + 8\tau \in \{0,\dots,15\}$ 将 $(b, \tau) \in \mathcal{T}_3(\mathbb{B})\times\mathbb{B}$ 与 $g : \mathbb{B}\times\mathbb{B} \to \mathbb{B}$ 配对，即给出显式确定性互逆双射（[`gate_round_trips`](lean:D5/S3/Combinatorics/Polycubes/Formula42Address.gate_round_trips)，`LEAN ✓`）：

   $$
   \begin{aligned}
   \mathsf{kleinCellToLogicGate}(b,\tau)(u,v) &\;:=\; \bigl((\operatorname{brickIdx}(b) + 8\tau) \gg (2u + v)\bigr) \mathbin{\&} 1 \qquad ((u,v) \in \mathbb{B}\times\mathbb{B}), \\
   \mathsf{logicGateToKleinCell}(g) &\;:=\; \bigl((g(0,0),\, g(0,1),\, g(1,0)),\; g(1,1)\bigr).
   \end{aligned} \tag{38.51.5}
   $$

   在全部 `16 / 16` 个元素上双向复合恒等于恒等映射：例如索引 `7 = 0111₂`（`((1,1,1), 0)`）精确映至 `[f00=1, f01=1, f10=1, f11=0]`、即泛完备与非谢弗竖线门 `NAND`（满足 $\operatorname{eval}(\mathrm{NAND}, 1, 1) = 0$［Sheffer 1913; Nicod 1917］），而索引 `6 = 0110₂`（`((0,1,1), 0)`）精确映至 `[0, 1, 1, 0]`、即异或门 `XOR`（满足 $\operatorname{eval}(\mathrm{XOR}, 1, 0) = 1$）。

   - **严格认识论划界（`NUM` 有限基数双射对比 `MODEL` 本体同像综合）**：有限集基数相等 $16 = 16$ 在集合论意义下容许 $16! = 20{,}922{,}789{,}888{,}000$ 种集合双射（`NUM`），因此式（38.51.5）选定的是字典序规范坐标图卡而非唯一保代数同构。将 $d = 3$ 时的 $2^3 \times 2 = 2^{2^2}$ 诠释为**“代码即物质”（`Code == Matter`）本体论同像容量锁合**——即令单枚三维空间／旋量克莱因微胞（$\mathcal{K}_{16}$ 与[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md) `OrthoLisp-64` `4-bit` 克莱因半字节中的 `8` 个 $\tau = 0$ 脊槽加 `8` 个 $\tau = 1$ 壁槽，在有限基数 `16`［`NUM`］上与单代全部为费米场的 `16` 个外尔旋量标签等容量并列）与完备 `16` 算子二元布尔门库（[§38.46](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md) `OQR-0` 的 `NAND` 功能完备微内核）等容量合一——属于明确的 **`MODEL`** 综合层命题。
   - **规范性的精确刻画（`手工推导` / `NUM`）**：在这 $16!$ 个双射里，哪些称得上“规范”可以逐条回答。（一）对 $\mathbb{B}$ 自然的双射不存在：把 $\mathbb{B}$ 的两个元素对调，在微胞一侧是把四位全部取反，没有不动点；在真值表一侧是 $g \mapsto \neg g(\neg u, \neg v)$，恰有四个不动点（自对偶的 $u$、$v$、$\neg u$、$\neg v$）；与这一对调交换的双射必须把不动点对到不动点，所以不存在。任何双射都依赖“哪个元素叫 $0$”的约定。（二）两侧都带逐位的与、或、非；保持这三种运算的双射恰有 $4! = 24$ 个，即把四个坐标 $b_x, b_y, b_z, \tau$ 与四个输入对 $00, 01, 10, 11$ 配对的各种方式，式（38.51.5）是把 $(b_x, b_y, b_z, \tau)$ 依次配给 $(00, 01, 10, 11)$ 的那一个。（三）微胞一侧有三轴置换群 $S_3$，真值表一侧有输入端的对称群（交换两个输入、对单个输入取反，共 $8$ 个元素，即输入方格 $\mathbb{B}^2$ 的对称群）；这 $6 \times 8 = 48$ 个对称在上述 `24` 个双射上可迁，每个双射的稳定子有 $2$ 个元素（对式（38.51.5）是“对调 $Y$、$Z$ 轴”配“交换两个输入”）。所以保逐位运算的双射在两侧的自然对称之下唯一；反过来，任何对三轴置换不变的公理都选不出单独一个双射，因为 $S_3$ 在全部双射上的作用没有不动点，每条轨道恰有 $6$ 个。（四）三轴轮换在这 `24` 个双射的任何一个之下都对应四个输入对的一个 $3$ 阶置换，它不在那 $8$ 个输入对称之中（其中元素的阶只有 $1$、$2$、$4$），而是输入平面 $\mathbb{F}_2^2$ 上带异或的仿射变换；对式（38.51.5），把 $X$ 上的值移到 $Y$、$Y$ 到 $Z$、$Z$ 到 $X$ 的轮换对应输入对的置换 $(u, v) \mapsto (v, \neg(u \oplus v))$，它固定 `NAND`、`AND` 与两个常值门，并把 `XOR`、$\neg v$、$\neg u$ 三个门依次轮换。（五）把门的复合 $(u, v) \mapsto f(g(u, v), h(u, v))$ 也算作真值表一侧的结构，输入端的对称就缩小了：四个输入对的 $24$ 个置换（它们正是逐位布尔代数的全部自同构）中，只有恒等置换与复合交换；若不区分复合的两个内位，只多出“交换两个输入”一个（对复合封闭的门集族也恰好只被这两个置换保持）。于是在三轴置换与这些输入置换之下，这 `24` 个双射不再只有一类：按有序复合，它们分成 $4$ 类、每类 $6$ 个，类别由手性位 $\tau$ 配给哪个输入对决定；不区分内位时，“$\tau$ 配 $01$”与“$\tau$ 配 $10$”两类合并，得到大小为 $6$、$6$、$12$ 的三类。式（38.51.5）属于 $\tau = g(1,1)$ 那一类。在形如“在某个输入对上取某个值”的 $8$ 个门集中，恰有两个对复合封闭，即 $g(0,0) = 0$（保 $0$）与 $g(1,1) = 1$（保 $1$）；所以在式（38.51.5）下，$\tau = 1$ 恰好说门保 $1$，$b_x = 0$ 恰好说门保 $0$。同一类中的 $6$ 个双射只差三轴的一个置换，由（三），任何对三轴置换不变的公理都分不开它们；用哪一类是约定。

::: {.theorem #thm-ch38-formula42-gate-round-trips title="微胞与真值表的往返及维数匹配" lean="D5/S3/Combinatorics/Polycubes/Formula42Address.gate_round_trips"}
式（38.51.5）的两张映射对每个带穿喉位的空间三元组与每个二输入布尔真值表都互逆。按所述位序，索引 $7$ 给出 NAND，索引 $6$ 给出 XOR。对每个自然数维数 $d$，容量等式 $2^d\times 2=2^{2^2}$ 当且仅当 $d=3$ 成立。
:::

::: {.viz src="formula42-bare-coproduct-and-staircase-sandbox" preset="code-equals-matter-d3-uniqueness-lock" height="500"}
容量方程 `2^d × 2 = 2^(2²) = 16` 的唯一空间维数 `d = 3` 锁合（`NUM` / `MODEL`）：切换 `d ∈ {1, 2, 3, 4}` 对照青色微胞容量 `2^{d+1}` 与恒定紫色 `16` 门布尔真值表（`NAND = 0x7`、`XOR = 0x6`），唯独在 `d = 3` 处达成 `16 = 16` 配对，琥珀色标出所选半字节。
:::

这样的配对能保留多少输入端对称，也有确切的答案（`手工推导`）。令 $V = \mathbb{F}_2^n$（$n \ge 1$），门是函数 $g : V \to \mathbb{F}_2$，盒状态是 $\mathbb{F}_2^{2^n - 1}$ 的元素；子群 $T \le V$ 按 $(t\cdot g)(x) = g(x + t)$ 作用于门，即对一组输入端取反。问是否有从全体（盒状态，$\tau$）到全体门的双射 $e$，使每个 $t \in T$ 在微胞一侧只置换盒状态而不动 $\tau$，并且在 $\tau = 0$ 与 $\tau = 1$ 两层上是同一个置换，这个置换可以任意。

- **只要求 $e$ 是集合双射时，这样的 $e$ 存在当且仅当 $T \ne V$。** 两层是同构的 $T$-集，故 $e$ 存在时，对每个 $S \le T$，以 $S$ 为稳定子的门轨道数 $N_S$ 是偶数；反之，若 $N_S$ 全为偶数，每类轨道各取一半作一层即可。$T = V$ 时取指数为 $2$ 的子群 $W$：在 $W$ 下不变的门有 $4$ 个，去掉两个常值门，余下两个恰成一条轨道，故 $N_W = 1$，不存在。$T \ne V$ 时，记 $[T:S] = 2^j$、$m = [V:T] \ge 2$，由子群格上的默比乌斯反演，稳定子恰为 $S$ 的门有 $\sum_{i=0}^{j}(-1)^i\,2^{i(i-1)/2}\binom{j}{i}_2\,2^{m2^{j-i}}$ 个；由 $i(i-1)/2 \ge i - 1$ 与 $m2^{j-i} \ge j - i + 2$，每项都被 $2^{j+1}$ 整除，故 $N_S$ 为偶数。
- **若还要求 $e$ 在 $\mathbb{F}_2$ 上仿射（保持逐位运算的双射都如此），则只有 $T = 0$。** 把 $T$ 换成真值表各行（即 $V$ 的元素）的任意一个置换群 $G$，也有判据：满足同样要求的仿射 $e$ 存在，当且仅当 $G$ 在 $V$ 上有一条元素个数为奇数的轨道。$T \ne 0$ 的每条轨道都有 $\lvert T\rvert$ 个元素，是偶数。必要性：$w = e(b,1) + e(b,0)$ 与 $b$ 无关，$G$ 在门上的作用是线性的，且在两层上是同一个置换，故 $w$ 在 $G$ 下不变；$\tau$ 作为门的函数是某个 $G$-不变的线性函数 $\lambda(g) = \sum_{x \in A} g(x)$ 加常数，且 $\lambda(w) = 1$。于是 $A$ 与 $w$ 的支集都是轨道之并，它们的交集有奇数个元素，其中必有一条奇轨道。充分性：取奇轨道 $O$ 与 $\lambda(g) = \sum_{x \in O} g(x)$，$g \mapsto (g + \lambda(g),\, \lambda(g))$ 把门一一对应到 $\ker\lambda \times \mathbb{F}_2$。用任一线性同构把 $\ker\lambda$ 认作盒状态的空间，这个对应的逆就是所求的 $e$。

对两个输入（$n = 2$）说：两个输入端的取反不能同时译成 $8$ 个盒状态上与 $\tau$ 无关的置换；只译其中一个可以，但所用的双射必定不保持异或，相差一个常数也不行，式（38.51.5）因而做不到。若允许盒状态的置换随 $\tau$ 而变，则对每个 $n \ge 1$，都有保持异或的双射把全部输入端的取反同时译出，而且只要这样的 $e$ 仿射，$\tau$ 就必定是真值表各位之和 $\sum_{x\in V} g(x)$ 或它的取反：$\tau$ 作为门的函数仍是某个 $\sum_{x\in A} g(x)$ 加常数，$A$ 非空且须在全部平移下不变，只能是 $V$；反过来，把 $\sum_{x\in V} g(x)$ 补成一组线性坐标便得到这样的 $e$。两个输入时，这样的仿射 $e$ 因而总以 $\tau$ 把八种仿射门与其余八种门分开，两层的轨道大小为 $1,1,2,2,2$ 与 $4,4$；若只要求 $e$ 是集合双射，则大小合计为 $8$ 的任意几条轨道都可作 $\tau = 0$ 一层，共 $14$ 种取法。

**把输出取反也译过来，$16!$ 个双射里还剩几个？** 上面没有管输出端。一个自然的要求是：门 $g$ 与它的输出取反 $1 + g$ 占同一个盒状态，只差 $\tau$。式（38.51.5）不是这样：NAND 在 $((1,1,1), 0)$，它的取反 AND 却在 $((0,0,0), 1)$。加上这条要求，输入取反便一种也留不下。例如只对第一个输入取反，XOR 变成 XNOR，而 XNOR 正是 XOR 的输出取反，$\tau$ 既不该变，又必须变。那么还能留下哪些对称？它们够不够挑出一个双射？

::: {.remark #rem-ch38-gate-pairing-one-per-row title="输出取反只翻动 τ 时留得下的对称，以及每行唯一的双射（手工推导）"}
**手工推导。** 仍设 $V = \mathbb{F}_2^n$（$n \ge 1$）。行的置换 $\rho$ 按 $(\rho g)(x) = g(\rho^{-1}x)$ 作用于门。对行的一个置换群 $G$，考虑 $G$ 所作用的集合 $Y$ 与从 $Y \times \mathbb{F}_2$ 到全体门的双射 $e$，要求 $\rho\,e(y, \tau) = e(\rho y, \tau)$（$\rho \in G$），并且 $1 + e(y, \tau) = e(y, \tau + 1)$。

1. **哪些群留得下。** 这样的 $Y$ 与 $e$ 存在，当且仅当 $G$ 的每个元素在 $V$ 上都有一个长度为奇数的循环，不动的行算作长为 $1$ 的循环。可以取到 $e$，使 $\tau$ 作为门的函数保持 NAND，当且仅当 $G$ 固定某一行；这样的 $\tau$ 恰是 $g \mapsto g(a)$，其中 $a$ 是 $G$ 固定的行。留得下的群中元素最多的，恰是各行的稳定子，各有 $(2^n - 1)!$ 个元素。
2. **选定一行，双射唯一。** 设 $n \ge 2$，$a \in V$，$G$ 由固定 $a$ 的全部仿射变换 $x \mapsto a + M(x + a)$（$M \in GL_n(\mathbb{F}_2)$）组成，$Y$ 是 $V \setminus \{0\}$ 上全体取值 $0, 1$ 的函数，$G$ 按 $y(z) \mapsto y(M^{-1}z)$ 作用。这时保持逐位异或的 $e$ 恰有两个，其中 $\tau$ 保持 NAND 的恰有一个，它的逆是

   $$
   e_a^{-1}(g) \;=\; \bigl((g(a + z) + g(a))_{z \ne 0},\; g(a)\bigr).
   $$
:::

取 $n = 2$、$a = (1,1)$。固定这一行的仿射变换就是其余三行的全部六个置换，$e_a^{-1}(g) = \bigl((f_{00} + f_{11},\, f_{01} + f_{11},\, f_{10} + f_{11}),\, f_{11}\bigr)$。与式（38.51.5）相比，$\tau = 0$ 的八个门原位不动；$\tau = 1$ 时，编号为 $b$ 的盒状态不再配第 $8 + b$ 号门，改配第 $15 - b$ 号门。于是 AND 回到 NAND 的盒 $(1,1,1)$，XNOR 回到 XOR 的盒 $(0,1,1)$，八个盒状态正是八对“门与它的取反”。

第 1 款的障碍只有一种：若 $\rho$ 的循环长全是偶数，沿每个循环交替写 $0, 1$，就得到满足 $\rho g = 1 + g$ 的门，两条要求相撞。若没有这样的门，门的 $G$-轨道便两两配成互为取反的对，每对任选一条放在 $\tau = 0$。在第 2 款里，对称性只许盒状态的第 $z$ 位用到 $g(a)$、$g(a + z)$ 与其余各行之和；同盒的又只能是 $g$ 与 $1 + g$，于是只剩 $g(a + z) + g(a)$。

所以两个输入时，选定一行 $a$，把三个盒比特按 $z \ne 0$ 的固定次序认作其余三行 $a + z$，要求就在 $16!$ 个双射中恰好留下一个。四行给出四个双射，任意两个恰差一种输入取反（只取反第一个、只取反第二个或两个都取反）。盒比特的这种认法也是预先选定的，不是由三维空间推出的；若不固定，每一行就有六个双射。再添对称也免不了先选行：$4$ 行的 $30$ 个置换群中恰有 $15$ 个留得下，它们都固定某一行。式（38.51.5）走的是另一条路。它让四位都保持 NAND，而 $g \mathbin{\mathrm{NAND}} g = 1 + g$，输出取反就只能同时翻动四位，两种要求不可兼得。与第 1 款存在性部分相近的判据来自没有平局的表决规则，只涉及对称群在表决者上传递的情形，归于 J. R. Isbell，见 P. Cameron, D. Ellis & W. Raynaud（2019, *European J. Combin.* **81**, 242–255, *Smallest cyclically covering subspaces of $\mathbb{F}_q^n$, and lower bounds in Isbell's conjecture*, [doi:10.1016/j.ejc.2019.06.004](https://doi.org/10.1016/j.ejc.2019.06.004)，`文献结果`）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4ff3da55693295fb78563091a0f62060e008ce79/experiments/quantum-geometry/ch38-structure-theorems/truth-table-pairing-symmetries.md)

3. **跨初等恒等式 $2^3 + 1 = 3^2$ 的 `42 = 18 + 24` 重组与对径半值 `21 = 9 + 12` 桥（`手工推导` / `NUM`）**：
   将式（38.51.1）首尾两项与中间两项成对组合，并代入初等恒等式 $2^3 + 1 = 3^2$（`NUM`；其中 Catalan 1844—Mihăilescu 2004 连续完全幂差唯一性定理仅作不参与有限算术推导的经典文献背景），立刻把 `42 = 101010₂` 与其按位取反对径伴侣 `21 = 010101₂ = 63 - 42` 连通：

   $$
   \begin{aligned}
   42 &\;=\; (2^3\times 2 + 2) + (2^{2^2} + 2^3) \;=\; 2(2^3 + 1) + 3\cdot 2^3 \;=\; 2\cdot 3^2 + 3\cdot 2^3 \;=\; 18 + 24, \\
   21 &\;=\; \frac{42}{2} \;=\; 3^2 + 3\cdot 2^2 \;=\; 9 + 12.
   \end{aligned} \tag{38.51.6}
   $$

   $18 = 2\cdot 3^2$、$24 = 3\cdot 2^3$、$42 = 18 + 24$、$21 = 9 + 12$ 与六位字 `42` 按位取反得 `21`，见 [`prefix_staircase`](lean:D5/S3/Combinatorics/Polycubes/Formula42Address.prefix_staircase)（`LEAN ✓`）。此处 $21 = 9 + 12$ 恰好重现了[§38.50.1](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md#sec-ch38-50-1)每条正交信道的精确容量剖分（每道 `9 = 3²` 个模 `3` 体陪集态加 `12 = 3 + 9 = 3·2²` 个 $S_3$ 等变纵轴与正交法平面态，且 $21 + 42 = 63 = 3 \times 21$）。

::: {.viz src="formula42-bare-coproduct-and-staircase-sandbox" preset="catalan-18-plus-24-antipodal-21-split" height="500"}
跨恒等式 `2³ + 1 = 3²` 的 `42 = 2·3² + 3·2³ = 18 + 24` 对径平分 `21 = 9 + 12`（`NUM`）：切换三维环与二维对径展开（相隔 `21` 格弦），看青／墨色 `18` 与紫／品红 `24` 如何对半平分为每侧 `9 + 12 = 21`，琥珀色标定当前对径对。
:::

---

## 38.51.3 `ChairTile64` 内的四层前置位掩码阶梯（`bits 0..41` $\to$ `0x000003FFFFFFFFFF + 1 = 1 << 42`） {#sec-ch38-51-3}

在物理 `u64` $4\times 4\times 4$ 体素位棋盘 `ChairTile64`（$\operatorname{voxelBit}(x,y,z) = x + 4y + 16z \in \{0,\dots,63\}$，$x,y,z \in \{0,1,2,3\}$；见[§38.42.1](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md#sec-ch38-42-1)）上，$42 = 2^3\times 2 + 2^{2^2} + 2^3 + 2$ 的四项加数 `[16, 16, 8, 2]` 具象化为覆盖 `bits 0..41` 的四块连续且两两不交的前置位掩码板（与 $\mathsf{encodeOntology}_{42}$ 的编码顺序仅差 `0..31` 上的 `bit 4` 层交换 $i \mapsto i \oplus 16$，从而令 $z = 0$ 的 $4\times 4$ 底板承载 `LogicGate16`，并令包含 `(1,1,1)` 的 $z = 1$ 层板承载 `KleinCell16`；[`prefix_staircase`](lean:D5/S3/Combinatorics/Polycubes/Formula42Address.prefix_staircase)，`LEAN ✓`）：

- **$M_{0,\mathrm{logic16}} = \mathtt{0x000000000000FFFF}$（`bits 0..15`，$z = 0$ 的 $4\times 4$ 底板层）**：覆盖 $z = 0$、$x,y \in \{0,1,2,3\}$ 的全部 `16` 颗体素，置位数 $\operatorname{popcount}(M_{0,\mathrm{logic16}}) = \mathbf{16} = 2^{2^2}$；
- **$M_{1,\mathrm{klein16}} = \mathtt{0x00000000FFFF0000}$（`bits 16..31`，含内拱心石针孔 `bit 21 = (1,1,1)` 的 $z = 1$ 层板）**：覆盖 $z = 1$ 全部 `16` 颗体素，内含拱心石对径基准角 **`bit 21 = (1,1,1)`**（$((M_{1,\mathrm{klein16}} \gg 21) \mathbin{\&} 1) = 1$），$\operatorname{popcount}(M_{1,\mathrm{klein16}}) = \mathbf{16} = 2^3 \times 2$；
- **$M_{2,\mathrm{brick8}} = \mathtt{0x000000FF00000000}$（`bits 32..39`，$z = 2, y \in \{0,1\}$ 后半层八元砖）**：覆盖 $z = 2$、$y \in \{0,1\}$、$x \in \{0,1,2,3\}$ 的 `8` 颗体素，$\operatorname{popcount}(M_{2,\mathrm{brick8}}) = \mathbf{8} = 2^3$；
- **$M_{3,\mathrm{lead2}} = \mathtt{0x0000030000000000}$（`bits 40..41`，$z = 2, y = 2, x \in \{0,1\}$ 喉前双元阶）**：覆盖紧挨 `(2,2,2)` 前方的 `(0,2,2)` 与 `(1,2,2)`，$\operatorname{popcount}(M_{3,\mathrm{lead2}}) = \mathbf{2}$。

上述四块掩码的全部六对两两按位与均满足 $M_a \mathbin{\&} M_b = 0$（$0 \le a < b \le 3$），其按位并恰好填满 `bits 0..41`（`M_pre42 = 0x000003FFFFFFFFFF`，$\operatorname{popcount} = 42$）；而在位置 `u64` 整数加一 `+ 1` 下，一道 42 位进位涟漪将 `bits 0..41` 全部清零，一步直抵虫洞针孔 **`bit 42 = (2,2,2)`**（[`prefix_staircase`](lean:D5/S3/Combinatorics/Polycubes/Formula42Address.prefix_staircase)，`LEAN ✓`）：

$$
\begin{aligned}
M_{\mathrm{pre42}} &\;:=\; M_{0,\mathrm{logic16}} \mathbin{|} M_{1,\mathrm{klein16}} \mathbin{|} M_{2,\mathrm{brick8}} \mathbin{|} M_{3,\mathrm{lead2}} \;=\; \mathtt{0x000003FFFFFFFFFF} \qquad \bigl(\operatorname{popcount}(M_{\mathrm{pre42}}) = \mathbf{42}\bigr), \\
M_{\mathrm{pre42}} + 1 &\;=\; \mathtt{0x000003FFFFFFFFFF} + 1 \;=\; \mathtt{0x0000040000000000} \;=\; (1 \ll 42) \;=\; M_{\mathrm{pin42}}.
\end{aligned} \tag{38.51.7}
$$

此处我们透明交代认识论边界（`MODEL` 对比 `NUM`）：尽管 `ChairTile64` 的本征并行场演化严格免进位（见[§38.39](ch38-s39-u64-carry-free-tensor-fractran-and-prime-zeckendorf-encoding.md)、[§38.43](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md)），本节引入线性体素序 `0..41`（整体落于 `Chair44` 躯体内部，$M_{\mathrm{pre42}} \mathbin{\&} M_{\mathrm{body56}} = M_{\mathrm{pre42}}$）与位置整数 `+ 1` 进位，是专门作为一项**结构前置阶梯表征（`MODEL`）**，用以展示 $\mathsf{Ontology}_{42}$ 的 `42` 个居留元如何无遗漏地铺满 `(2,2,2)` 之前的全部前置体素，同时将跨过虫洞阈值的高位区 `bits 42..63`（`~M_pre42 = 0xFFFFFC0000000000`，恰由 `1` 枚针孔 `bit 42` $+$ `7` 枚 `CollarChair7` 领口位 `0xCC00C80000000000` $+$ `14` 枚高层 `z ∈ {2,3}` `Chair44` 躯体位 `0x33FF300000000000` 不交拼成，$42 + 22 = \mathbf{64}$）留给跨尺度窗口与上层椅身：

| 前置层板与基数（`NUM`） | 裸 `(2, ·³)` 类型分支 | `Ontology42` 切片（`bit 4` 置换） | `ChairTile64` 十六进制掩码与体素域 | `MODEL` 前置阶梯职责 |
| :--- | :--- | :--- | :--- | :--- |
| **`M_{0,logic16}`（`2^(2²) = 16`）** | $(\mathbb{B}\times\mathbb{B}) \to \mathbb{B}$ | `切片 [16..31]`（`i ⊕ 16 -> 0..15`） | `0x000000000000FFFF`（`bits 0..15`，$z = 0$ 的 $4\times 4$ 底板） | 完备 `16` 门双输入布尔算子表（`7` 为 `NAND`，`6` 为 `XOR`） |
| **`M_{1,klein16}`（`2³ × 2 = 16`）** | $\mathcal{T}_3(\mathbb{B}) \times \mathbb{B}$ | `切片 [0..15]`（`i ⊕ 16 -> 16..31`） | `0x00000000FFFF0000`（`bits 16..31`，$z = 1$，内含 `bit 21 = (1,1,1)`） | 三维空间／旋量克莱因微胞（`8` 脊 $+$ `8` 喉）与对径拱心石 `21` |
| **`M_{2,brick8}`（`2³ = 8`）** | $\mathcal{T}_3(\mathbb{B})$ | `切片 [32..39]`（原位保持） | `0x000000FF00000000`（`bits 32..39`，$z = 2, y \in \{0,1\}, x \in \{0..3\}$） | 未极化经典 `8` 卦限空间积木（`2³` 欧氏空间基底骨架） |
| **`M_{3,lead2}`（`2`）** | $\mathbb{B}$ | `切片 [40..41]`（原位保持） | `0x0000030000000000`（`bits 40..41`，$z = 2, y = 2, x \in \{0,1\}$） | 紧贴虫洞 `(2,2,2)` 前沿的二元基本极性跳板 |
| **总并集 `M_pre42`（`42 + 22 = 64`）** | $\mathsf{Ontology}_{42}$（总计 `42`） | `全切片 [0..41]`（`42 / 42`） | `0x000003FFFFFFFFFF + 1 == (1 << 42)`（高 `22` 位为 `1 + 7 + 14`） | `42` 位前置阶梯一步进位踏上虫洞 `bit 42 = (2,2,2)` 并衔接高 `22` 位 |

::: {.theorem #thm-ch38-formula42-prefix-staircase title="椅体位前缀与第 42 位进位" lean="D5/S3/Combinatorics/Polycubes/Formula42Address.prefix_staircase"}
物理地址映射互换 $0$–$15$ 与 $16$–$31$ 两段，并固定 $32$–$41$。应用两次恢复原地址。在体素编号 $x+4y+16z$ 下，四个互不相交的掩码依次占据底部两层、$z=2$ 的前两行，以及该层第三行的前两个位置。其并集是椅体内的前 $42$ 位。加一得到椅形窗口在 $(2,2,2)$ 的针孔，即第 $42$ 位。其余未占用位置是窗口中剩下的七格与椅体中剩下的十四格。
:::

::: {.viz src="formula42-bare-coproduct-and-staircase-sandbox" preset="chairtile64-prefix-staircase-to-bit42" height="500"}
`ChairTile64` 四层前置阶梯 `0x000003FFFFFFFFFF` 经 `+ 1` 进位直抵虫洞 `bit 42 = (2,2,2)`（`NUM` / `MODEL`）：紫色底层 `bits 0..15`、青色含拱心石 `bit 21` 层 `bits 16..31`、品红八元砖 `bits 32..39` 与墨色双元阶 `bits 40..41` 铺满低 `42` 位，触发琥珀色 `+ 1` 进位涟漪后唯独点亮第 `42` 位。
:::

三种输入格式下，五路分发所需的查找表级数可以算准（`手工推导` / `NUM`）。$\mathsf{LUT}_6$ 取[§38.47.2](ch38-s47-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis.md#sec-ch38-47-2)式（38.47.1）的六输入查找表；在由这种查找表连成的无环网络里，一个输出的级数指从输入线到它所经查找表的最多个数，这里只计查找表，不计进位链与专用多路器。位号取本小节的物理位号，它与 $\mathsf{Ontology}_{42}$ 的切片序只差 $i \mapsto i \oplus 16$，即互换两个十六元块，级数不受影响。要算的是五个互斥的使能信号：位置落在 $M_{0,\mathrm{logic16}}$、$M_{1,\mathrm{klein16}}$、$M_{2,\mathrm{brick8}}$、$M_{3,\mathrm{lead2}}$ 之一，或落在针孔位 $42$。

- **六线地址输入**（位置 $i \in \{0, \dots, 63\}$ 以六根线给出）：每个使能恰为一级，$\mathsf{LUT}_6(M; i) = (M \gg i) \mathbin{\&} 1$，配置字就是该块的掩码本身，五个查找表依次配置为四块掩码与 $M_{\mathrm{pin42}}$；配置字为 `0xFFFFF80000000000` 的第六个查找表标出 $i \ge 43$。块内偏移 $i \mathbin{\&} 15$、$i \mathbin{\&} 7$、$i \mathbin{\&} 1$ 直接取地址线，不占查找表。零级不可能，因为五个使能都不是单根地址线，也不是常数。
- **独热字输入**（`bits 0..42` 上恰有一位置位的 `u64` 字）：五个使能的最小级数依次恰为 $2, 2, 2, 1, 0$。一个查找表至多读 $6$ 根线，置位落在未读位置上的各字对它不可区分，所以它能算出块 $B$ 的使能，当且仅当 `bits 0..42` 中未读的位置全在 $B$ 内或全在 $B$ 外，这至少要读 $\min(\lvert B \rvert,\, 43 - \lvert B \rvert)$ 根线，五块依次为 $16, 16, 8, 2, 1$；两级的或门给出上界，针孔使能就是第 $42$ 根线。
- **任意字的前置优先译码**（任意 `u64` 字 $w$，按 `bits 0..42` 中最低的置位判类）：五个使能依次本质依赖 $16, 32, 40, 42, 43$ 根线，而级数为 $d$ 的输出至多依赖 $6^d$ 根线，所以最小级数依次恰为 $2, 2, 3, 3, 3$（$36 < 40$）；改按最高的置位判类时，依赖的线数是 $43, 27, 11, 3, 1$，级数依次恰为 $3, 2, 2, 1, 0$。

所以在这三种格式中，只有地址输入能在单级查找表内完成五路分发；独热字恰需两级，任意字的优先译码恰需三级。结论随输入格式而变，不能说成对一切字格式成立：式（38.51.7）进位之前的那种前缀字 $w = 2^i - 1$（$0 \le i \le 42$，类别由最低的零位 $i$ 决定）单级即可，五个使能依次为 $\neg w_{15}$、$w_{15} \wedge \neg w_{31}$、$w_{31} \wedge \neg w_{39}$、$w_{39} \wedge \neg w_{41}$ 与 $w_{41}$，其中 $w_j$ 是第 $j$ 位。`NUM`：地址输入在全部 $64$ 个地址上核对；独热字在全部 $43$ 个字上核对，并枚举了 `bits 0..42` 上全部 `7,195,750` 个不超过 $6$ 根线的读取集合，其中没有一个能在一级内算出前三个使能；优先译码的各网络与规格在全部 $2^{64}$ 个字上相等（用判定图比对），五个使能合用 $13$ 个查找表即可达到上述级数。以上推导未形式化，不计入 Lean 验证。

---

## 38.51.4 裸余积分解模型 $\mathfrak{D}_{42}$、十通道零浮点核验总账、开放课题与向 §38.52–§38.56 的移交总结 {#sec-ch38-51-4}

我们将 `42` 的裸 `(2, ·³)` 四项余积展开封装为正式理论模型，给出十通道零浮点精确核验总账、两项开放理论与硬件课题及四层认识论归属，并总结前五十一节（§38.1–§38.51）的代数合龙以移交至[§38.52](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md)–[§38.59](ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)：

::: {.definition #def-ch38-formula42-bare-coproduct-model title="42 的裸 (2, ·³) 四项余积、d = 3 代码—物质锁合与 ChairTile64 前置阶梯模型（MODEL）"}
在本书 **`MODEL`** 空间代数与同像本体综合层中，**`42` 的裸 `(2, ·³)` 四项余积分解模型**定义为四元组

$$
\mathfrak{D}_{42} \;:=\; \Bigl(\mathsf{Ontology}_{42},\; (\mathsf{encodeOntology}_{42}, \mathsf{decodeOntology}_{42}),\; (\mathsf{kleinCellToLogicGate}, \mathsf{logicGateToKleinCell})_{d=3},\; \{M_{0,\mathrm{logic16}}, M_{1,\mathrm{klein16}}, M_{2,\mathrm{brick8}}, M_{3,\mathrm{lead2}}\}\Bigr), \tag{38.51.8}
$$

其中：（1）$\mathsf{Ontology}_{42} = (\mathcal{T}_3(\mathbb{B})\times\mathbb{B}) \sqcup ((\mathbb{B}\times\mathbb{B})\to\mathbb{B}) \sqcup \mathcal{T}_3(\mathbb{B}) \sqcup \mathbb{B}$ 仅凭 `{2, 3}` 原语记号实现 $42 = 2^3\times 2 + 2^{2^2} + 2^3 + 2$，不引入外来素数 `5` 或任何外部标量乘子；（2）$(\mathsf{encodeOntology}_{42}, \mathsf{decodeOntology}_{42})$ 为式（38.51.3）所给到 $\{0,\dots,41\}$ 的显式 `42 / 42` 确定性互逆双射；（3）在满足 $2^d \times 2 = 2^{2^2}$ 的全局唯一自然数空间维数 $d = 3$ 处，$(\mathsf{kleinCellToLogicGate}, \mathsf{logicGateToKleinCell})$ 为式（38.51.5）所给显式 `16 / 16` 半字节索引双射，支撑 `Code == Matter` 的 `MODEL` 同像诠释；（4）$\{M_{0,\mathrm{logic16}}, M_{1,\mathrm{klein16}}, M_{2,\mathrm{brick8}}, M_{3,\mathrm{lead2}}\}$ 将 `ChairTile64` 的 `bits 0..41` 划分为四块两两不交前置层板，其并集 `0x000003FFFFFFFFFF` 经 `+ 1` 直接踏上虫洞针孔 `(1 << 42)`。
:::

::: {.example #ex-ch38-formula42-ten-channel-audit title="42 = 2³ × 2 + 2^(2²) + 2³ + 2、全局 d = 3 唯一性、双射与 ChairTile64 前置阶梯的十通道零浮点核验总账（手工推导 / NUM）"}
本节全部十项整数求值、有限互逆双射、自然数维数唯一性判据与 64 位前置阶梯恒等式均由零浮点精确整数与位算术核实（`手工推导` / `NUM`）：

| 核验通道 | 显式类型、双射或 64 位位掩码表达式 | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **1. 右结合裸原语精确求值** | `2^3 × 2 + 2^(2^2) + 2^3 + 2` 对比位置制 `2^5 + 2^3 + 2^1`、古德斯坦范式 `2^(2^2+1) + 2^(2+1) + 2` 与重幂拆法 `2^(2^2) + 2^(2^2) + 2^3 + 2` | 精确求值为 **`16 + 16 + 8 + 2 = 42`（`101010₂ = 0x2A`）**，消去素数 `5`、保留 `·³` 并借 `3 + 1 = 2^2` 分化两份 `16` 元块 |
| **2. 四分支余积类型总基数** | $\mathsf{Ontology}_{42} = (\mathcal{T}_3(\mathbb{B})\times\mathbb{B}) \sqcup ((\mathbb{B}\times\mathbb{B})\to\mathbb{B}) \sqcup \mathcal{T}_3(\mathbb{B}) \sqcup \mathbb{B}$ | 四分支基数依次为 **`[16, 16, 8, 2]`**，无标量重数乘子之不交并总基数 $\lvert\mathsf{Ontology}_{42}\rvert = \mathbf{42}$ |
| **3. `42 / 42` 余积互逆双射** | $\mathsf{encodeOntology}_{42} / \mathsf{decodeOntology}_{42}$ 覆盖切片 `[0..15]`、`[16..31]`、`[32..39]`、`[40..41]` | 全部 `42 / 42` 索引 $i \in \{0..41\}$ 满足 **`encode(decode(i)) == i`**，全部 `42` 居留元满足 **`decode(encode(x)) == x`** |
| **4. 全局 $d = 3$ 空间维数唯一性** | 全体自然数维数 $d \in \mathbb{N}$ 上的容量方程 $2^d \times 2 = 2^{2^2}$（$2^{d+1} = 16$） | $d \mapsto 2^{d+1}$ 严格递增，给出**唯一自然数解 `d = 3`**（$d=0,1,2 \mapsto 2,4,8 < 16$；$d=3 \mapsto 16$；$d \ge 4 \mapsto 2^{d+1} \ge 32 > 16$） |
| **5. `16 / 16` 克莱因↔逻辑门双射** | $\mathsf{kleinCellToLogicGate} / \mathsf{logicGateToKleinCell}$（经半字节 $n = \operatorname{brickIdx}(b) + 8\tau$） | **`16 / 16` 双向互逆恒等**；索引 **`7 = 0111₂`**（`((1,1,1),0)`）$\leftrightarrow$ 谢弗 **`NAND`**（`eval(NAND,1,1) == 0`）；**`6 = 0110₂`** $\leftrightarrow$ **`XOR`**（`eval(XOR,1,0) == 1`） |
| **6. `18 + 24 = 42` 与 `9 + 12 = 21` 桥** | $(2^3\times 2 + 2) + (2^{2^2} + 2^3) = 2(2^3 + 1) + 3\cdot 2^3$ 配初等恒等式 $2^3 + 1 = 3^2$ | **`2·3^2 + 3·2^3 = 18 + 24 = 42`**；折半（`42 / 2`）得对径半值 **`21 = 010101₂ = 3^2 + 3·2^2 = 9 + 12`**（$21 + 42 = 63 = 3 \times 21$） |
| **7. 四块不交前置位掩码板** | `0x000000000000FFFF`、`0x00000000FFFF0000`、`0x000000FF00000000`、`0x0000030000000000` | 置位数依次为 **`[16, 16, 8, 2]`**，全部 `6` 对按位 `& == 0`，按位并集 **`M_pre42 = 0x000003FFFFFFFFFF`（`popcount == 42`）** |
| **8. 拱心石 `bit 21 = (1,1,1)` 归属** | $\operatorname{voxelBit}(1,1,1) = 1 + 4 + 16 = 21$ 在 $M_{1,\mathrm{klein16}}$（`bits 16..31`）上检验 | **`((M_{1,klein16} >> 21) & 1) == 1`**，确证对径拱心石 `(1,1,1)` 驻留于 $z = 1$ 克莱因微胞层板内 |
| **9. `42` 位进位阶梯直抵 `bit 42`** | 位置 `u64` 整数递增 `M_pre42 + 1 = 0x000003FFFFFFFFFF + 1` | `42` 级进位涟漪清空 `bits 0..41` 并精确踏中 **`0x0000040000000000 == (1 << 42)`（`voxelBit(2,2,2) == 42`）** |
| **10. 高位 `22-bit` 补集三分校验** | `~M_pre42 = 0xFFFFFC0000000000`（`bits 42..63`）与 `pin42`、`CollarChair7`、`Chair44` 求交 | 不交三分拆为 **`1` 枚针孔 `bit 42`** $+$ **`7` 枚 `CollarChair7` 位**（`0xCC00C80000000000`）$+$ **`14` 枚高层 `Chair44` 位**（`0x33FF300000000000`），**`42 + 22 = 64`** |
:::

::: {.problem #prob-ch38-formula42-natural-isomorphism-and-isa title="0x000003FFFFFFFFFF 零开销硬件余积标签译码与高阶幂塔 (2, ·³) 范式唯一性（OPEN）"}
将 $\mathfrak{D}_{42}$ 从有限类型双射与前置位掩码推进至规范代数唯一性定理及 `OQR-64` 硅片综合时，两项数学与工程问题严格保持开放（`OPEN`）：

1. **$\mathcal{T}_3(\mathbb{B})\times\mathbb{B}$ 与 $(\mathbb{B}\times\mathbb{B})\to\mathbb{B}$ 之间的规范等变代数同构对比集合基数双射**：选定真值表的一行 $a$，并按 $z \ne 0$ 的固定次序把三个盒比特认作其余三行 $a + z$，则已知四条要求在 $16!$ 种集合双射中恰好选出一个（[@rem-ch38-gate-pairing-one-per-row]）：输出取反只翻动 $\tau$；保持逐位异或；固定该行的六个行置换怎样排列其余三行，就怎样排列三个盒比特，且不动 $\tau$；$\tau$ 保持 NAND。四行共给出四个。仍待解决的是，三维空间／穿喉克莱因微胞自身的结构，或布尔克隆（clone）的自然公理，能否推出这四条要求与盒比特的认法，并决定取哪一行；
2. **`OQR-64` 硅片中跨 `0x000003FFFFFFFFFF` 的零开销硬件余积标签译码**：在只计 `6-LUT` 的网络模型里，分发 `[0..15]`、`[16..31]`、`[32..39]`、`[40..41]` 四段非均匀位切片与虫洞位 `(1 << 42)` 的五路使能的级数已由[§38.51.3](#sec-ch38-51-3)定出：六线地址输入恰一级，独热字恰两级，任意字的前置优先译码恰三级（`手工推导` / `NUM`）；因此单级预算对地址输入与前缀字可行，对任意字的前置优先译码不可行。仍然开放的是工程一侧：计入进位链与专用多路器之后的实际级数、“零开销”的度量方式，以及选定器件上的 RTL 布局布线与时序收敛；
3. **高阶超幂（tetration）与多字遗传 `(2, ·³)` 展开的合流范式唯一性**：当允许同时使用 $2^{2^2}$ 与 $2^3\times 2$ 的分化 `(2, ·³)` 展开推广至 `2730 = 0xAAA` 及十层虫洞脊 `0x0AAAAAAAAAAAAAAA` 等多级跨尺度常数时，范式唯一性一问已有否定答案：只要改写可在和式的任一加项上进行，且值为 $16$ 的项中不可再改写的至多一个，同含这两项的展开式就都不是范式；合流且范式唯一的系统存在，但题记式要在禁用指数 $5$ 的范式之后再改记一步才得到，也不决定后两个常数的展开（见[§38.51.1](#sec-ch38-51-1)，`手工推导` / `NUM`）。仍然开放的是选择准则：能否由本节的类型构造（$\mathbb{B}$、$\mathcal{T}_3$、`×`、`→`、`⊔`）给出一条明确的准则，选定唯一一组被禁的指数与唯一一条改记规则，从而为每个多级常数定出一个分化展开。
:::

::: {.remark #rem-ch38-formula42-epistemic-boundary title="遗传基-b 表示、十六种二元布尔真值函数与谢弗 NAND 完备性、迭代幂塔记号及连续完全幂文献归属与四层认识论封账"}
本节严格履行全书四层认识论边界契约（对应原始命题总账 **[A207](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-216`］；外部数理逻辑、开关代数、幂塔记号与数论文献归属第 3 款，规范双射的选取要求、盒比特的认法与所选行的来由、硅片余积标签译码与多字 `(2, ·³)` 展开的选择准则保持第 4 款及 [@prob-ch38-formula42-natural-isomorphism-and-isa] 的 `OPEN` 状态）：

1. **机器验证结构基线参照（本版锁文件解析出的提交）**：并列引作全书结构基线参照的 [@thm-ch38-formula42-axiom-free-anchors] 之 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表全为 `[]`）与 [@thm-ch38-formula42-general-anchors] 之 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格覆盖其各自陈述的数学定理； 地址、门与位前缀的形式化结论见 [@thm-ch38-formula42-address-round-trips]、[@thm-ch38-formula42-gate-round-trips] 与 [@thm-ch38-formula42-prefix-staircase]。
2. **零浮点精确求值、余积双射、全局 $d = 3$ 唯一性与前置阶梯掩码（`LEAN ✓` / `NUM`）**：右结合求值 $2^3\times 2 + 2^{(2^2)} + 2^3 + 2 = 16 + 16 + 8 + 2 = 42$、`42 / 42` 互逆双射 $(\mathsf{encodeOntology}_{42}, \mathsf{decodeOntology}_{42})$、全体 $d \in \mathbb{N}$ 上 $2^d \times 2 = 2^{2^2}$ 的唯一解 $d = 3$、`16 / 16` 双射 $(\mathsf{kleinCellToLogicGate}, \mathsf{logicGateToKleinCell})$、借初等恒等式 $2^3 + 1 = 3^2$ 导出的 $42 = 18 + 24$ 与 $21 = 9 + 12$、以及 `ChairTile64` 四块不交前置层板并集 `0x000003FFFFFFFFFF` 满足 `0x000003FFFFFFFFFF + 1 = (1 << 42)` 与补集三分 `42 + (1 + 7 + 14) = 64`（[@ex-ch38-formula42-ten-channel-audit]）均由精确有限算术直接核实，其中双射、$d=3$ 的唯一性与掩码几何见 [`address_round_trips`](lean:D5/S3/Combinatorics/Polycubes/Formula42Address.address_round_trips)、[`gate_round_trips`](lean:D5/S3/Combinatorics/Polycubes/Formula42Address.gate_round_trips) 与 [`prefix_staircase`](lean:D5/S3/Combinatorics/Polycubes/Formula42Address.prefix_staircase)；
3. **外部遗传基-2、布尔功能完备性、迭代幂塔记号与连续完全幂文献归属（文献结果，未在本书形式化）**：纯遗传基-$b$ 范式展开归属 R. L. Goodstein（"On the restricted ordinal theorem", *J. Symbolic Logic* **9**(2), 33–41, 1944）；16 种双输入二元布尔真值算子中单一竖线联结词的功能完备性归属 H. M. Sheffer（"A set of five independent postulates for Boolean algebras, with application to logical constants", *Trans. Amer. Math. Soc.* **14**(4), 481–488, 1913，或非／谢弗竖线完备性；单一与非 `NAND` 公理化归约见 J. Nicod, *Proc. Cambridge Philos. Soc.* **19**, 32–41, 1917），16 种二元布尔算子的继电开关电路综合归属 C. E. Shannon（"A symbolic analysis of relay and switching circuits", *Trans. AIEE* **57**(12), 713–723, 1938），二值真值函数克隆格完整分类归属 E. L. Post（*The Two-Valued Iterative Systems of Mathematical Logic*, Princeton Univ. Press, 1941）；迭代幂右结合 $a^{b^c} = a^{(b^c)}$ 属标准数学约定，显式上箭号超幂塔记号 $a \uparrow (b \uparrow c)$ 由 D. E. Knuth（"Mathematics and computer science: Coping with finiteness", *Science* **194**(4271), 1235–1242, 1976）系统化；仅作不参与初等有限恒等式 $2^3 + 1 = 3^2$ 求值的经典唯一性背景，连续完全幂差唯一性 $x^a - y^b = 1$（$3^2 - 2^3 = 1$）归属 E. C. Catalan（*J. Reine Angew. Math.* **27**, 192, 1844）与 P. Mihăilescu（*J. Reine Angew. Math.* **572**, 167–195, 2004），手性三维非周期单砖 `Chair44` 归属 Tsiokos（2026，`arXiv:2609.19214v1`）；
4. **裸 `(2, ·³)` 同像 `代码 == 物质` 综合诠释、前置阶梯读法与开放前沿（`MODEL` / `OPEN`）**：四元组模型 $\mathfrak{D}_{42}$（[@def-ch38-formula42-bare-coproduct-model]）、在 $d = 3$ 处将 $2^3 \times 2 = 2^{2^2}$ 诠释为 `Code == Matter` 同像容量锁合、以及将 `0x000003FFFFFFFFFF` 上的位置 `+ 1` 进位诠释为踏上 `(1 << 42)` 的结构前置阶梯均属 **`MODEL`**；`24` 个保运算双射的分类（含计入门的复合之后的分类）及对 $\mathbb{B}$ 自然的双射不存在见 [§38.51.2](#sec-ch38-51-2)，属 `手工推导` / `NUM`；从微胞自身的结构推出规范双射的选取要求、盒比特的认法与所选的行、单周期硅片余积标签译码与多字 `(2, ·³)` 展开的选择准则（同含 $2^{2^2}$ 与 $2^3\times 2$ 的展开式不是范式，见 [§38.51.1](#sec-ch38-51-1)）严格保持红色 **`OPEN`**（[@prob-ch38-formula42-natural-isomorphism-and-isa]）。
:::

---

**从前五十一节的裸 `(2, ·³)` 代数合龙（`64 = 3 × 21 + 1 (42)` 与 $42 = 2^3 \times 2 + 2^{2^2} + 2^3 + 2$）迈向 §38.52–§38.56 纯二进制去魅与余归纳观察者弧**：

纵览第三十八章前五十一节（§38.1–§38.51），观察者—时空—计算模型在 `(2, ·³)` 综合框架内的每一处构件至此闭合成环：从无底物自指观察者（[§38.1](ch39-s01-substrate-free-self-reference.md)）、商余时空创生（[§38.21](ch38-s21-fivefold-self-reference-and-quotient-remainder-ontology.md)–[§38.27](ch38-s27-quaternary-quantum-spacetime-and-binary-decoherence-definition.md)）、`[设 X]` 穿喉架桥（[§38.28](ch38-s28-computation-vs-proof-quotient-origin-of-x-and-lost-quaternary-time.md)–[§38.30](ch38-s30-act-of-positing-x-klein-throat-generic-slot-and-conservative-bridge.md)）与无球无时的克莱因—`Chair44` 海绵（[§38.31](ch38-s31-no-sphere-no-time-nested-klein-and-temporary-binary-definitions.md)–[§38.37](ch38-s37-dualism-as-4096-projection-spacetime-visible-dark-and-fourfold-logic.md)）出发，我们剥落十进制乘积标量阴影而显露裸二元极性 $\mathbb{B}$（`2`）与三维空间正交积 $\mathcal{T}_3$（`·³`）（[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)），进而筑起素数轴间免进位的 `PrimeZeck64`、$\mathbf{OQRC}$／`OQR-64`、`ChairTile64`、`OrthoLisp-64`、`OQR-0`、非冯·诺依曼 `6-LUT` 空间代数硬件与 `1 : 2`／`1 : 4` 分形层级与同像原胞自动机（[§38.39](ch38-s39-u64-carry-free-tensor-fractran-and-prime-zeckendorf-encoding.md)–[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)），在 `42` 处穿孔 `(2 × 2)³` 导出单孔虫洞射影极坐标对偶图卡 `64 = 3 × 21 + 1 (42)`（[§38.50](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md)），并最终在本节将焦点常数 `42` 自身彻底消解为不含外来素数 `5` 的纯 `(2, ·³)` 四项余积 **$42 = 2^3 \times 2 + 2^{2^2} + 2^3 + 2$**——令唯一空间维数 $d = 3$ 锁合三维克莱因微胞（$2^3 \times 2 = 16$）与完备 `16` 门布尔算子库（$2^{2^2} = 16$），并令 `bits 0..41`（`0x000003FFFFFFFFFF`）经 `+ 1` 一步踏上虫洞 **`bit 42 = (2,2,2)`**（`MODEL` / `NUM`）！

在正式跨入 **[第三十九章 无源三元比较闭合、量子投影与有理折叠模型](ch39-axiom-omega-grand-unification.md)** 之前，第三十八章由此转入纯二进制去魅与余归纳观察者综合弧（[§38.52](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md)–[§38.56](ch38-s56-layerless-timeless-coinductive-ontology-and-finite-window-projections.md)），并以 **[§38.52 拆穿 4096 的纯二进制去魅（3 → 6 → 12 → 3 bits 闭合齿轮）、单侧反接零静止解与 7 : 8 分形差速内生运动及确定性编码中的深层自主选择（MODEL）](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md)** 率先展开——彻底褪去多进制术语，在纯二元开关上揭示 `8 · 64 · 4096` 如何闭合回 `3 bits` 像素、单侧反接与 `7 : 8` 互素差速齿轮如何支撑无外钟内生运动、以及深层 $512^K$ 内态分岔如何锚定自指自主选择，继而贯通单拍可逆动力学、多观察者规范防火墙、喉道内生非浮点智能与无层无时余归纳本体，再经[§38.57](ch38-s57-foveated-information-inflation-attention-choice-experience-and-observer-is-time.md)–[§38.59](ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)的按需细化、`4096` 变换代数与传统数学重构，直通[§39.15](ch39-s45-orthogonal-klein-self-similar-spacetime-geometry-oksg.md)–[§39.19](ch39-s49-pure-binary-three-focal-lengths-gr-qm-and-self-referential-universe-in-12-bits.md)完成全书三焦距物理大合龙。

<a id="formula-42-full-lab"></a>

::: {.viz src="formula42-bare-coproduct-and-staircase-sandbox" height="620"}
完整交互实验室 `OMEGA//FORMULA-42`（`NUM` / `MODEL` / `OPEN`）：自由探索裸 `(2, ·³)` 四项余积 `42 = 16 + 16 + 8 + 2`、三维 `d = 3` 微胞—逻辑门容量配对、`0x000003FFFFFFFFFF + 1 = (1 << 42)` 前置进位阶梯、`18 + 24 = 2 × (9 + 12)` 对径平分与 `42 / 42` 往返编解码。
:::
