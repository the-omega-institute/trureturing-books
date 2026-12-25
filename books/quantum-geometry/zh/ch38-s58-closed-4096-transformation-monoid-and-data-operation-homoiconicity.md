# 38.58 64 × 64 = 4096 闭合状态变换代数与“即是数据、又是操作”同像同一律（MODEL）：局部转移群胚对比三维 𝔽₄ 仿射变换幺半群、双探针 (0, 21) 零幽灵忠实重构、求值即复合 H ⋆ x = T_H(x) 与 (3 + 1)³ × 64 四级秩谱 {#sec-ch38-closed-4096-transformation-monoid-and-data-operation-homoiconicity}

> “我能否这样理解，64*64 可以对应 4096 种状态变换，然后这些状态变换是闭合的，即是数据，又是操作？”

把十二位字 $101010\,101010$ 从中间分开，两半都读作 $42$。若前半记终点、后半记起点，这支箭头从 $42$ 出发，绕回 $42$。换一种读法，让前半指定乘子、后半指定平移，同一串位却把 $42$ 送到了哪里？

::: {.film src="one-word-two-roles"}
粉色键把屏幕上的数改写为 $42$，蓝色键让它沿 $0\to42\to21\to0$ 走一步。从 $21$ 开始，两个键各按一次。先按哪个键，最后会显示 $42$？
:::

在[§38.52](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md)、[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)与[§38.57](ch38-s57-foveated-information-inflation-attention-choice-experience-and-observer-is-time.md)中，我们已经把 `6-bit` 双帧原胞 $\{0,\dots,63\}$（$2^6 = 64$）与双层嵌套 `12-bit` 开关盒 $\{0,\dots,4095\}$（$64 \times 64 = 4096$）还原为纯二值几何齿轮、二阶可逆蛙跳电路以及“观察者 $\equiv$ 时间本身”的中央凹按需变焦，并在[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md)中展示了无指针寄存器上的同像语法树。把这些结构放在一起看，读者自然会提出一道直指计算与物理底座的追问：**一个 `64` 元集合到自身的任意无结构映射明明有 $64^{64} = 2^{384}$ 种（需 `384 bits` 才能穷举真值表），究竟凭什么几何与代数约束，原胞宇宙恰好从这浩瀚函数海中筛出 `64 × 64 = 4096` 种状态变换，令它们在单枚 `12-bit` 字内自身对复合严格闭合，并且在无需任何外部解释器的前提下同时充当被动数据与主动操作？**

围绕[附录 A.3 原始命题总账 **A217**（`TURN-226`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)的这一命题，本节严格区分零浮点精确有限位算术（`手工推导` / `NUM`）、状态—算子同像本体综合（`MODEL`）、外部变换半群与量子操作文献（`文献结果`）及未解复叠加与多胞张量前沿（`OPEN`），确立三项核心结论：**第一，单枚 `12-bit` 字 $\{0,\dots,4095\}$ 之所以隔离出 `64 × 64 = 4096` 而非 $64^{64} = 2^{384}$（乃至仅靠三轴独立性仍允许的 $(4^4)^3 = 2^{24}$ 种可分映射），源于局部双端点跃迁相干与全局“三轴独立 $+$ 逐轴 $\mathbb{F}_4$-仿射线性”模型选择在同一载体上的双重代数闭合——在局部单步箭头视角下，$H = 64y + x$ 编码有向跃迁 $(y \leftarrow x)$（对应外积算符基元 $E_{yx} = \lvert y\rangle\langle x\rvert$），构成含 `64` 枚代数对称对角局部恒等投影 $(x \leftarrow x) = 65x$（在 `MODEL` 层择定虫洞喉口自环 `2730 = (42 ← 42)` 为锚）的首尾部分复合转移群胚 $\mathcal{G}_{4096}$；在全局状态空间变换视角下，$H = 64a + b = (a,b)$ 拆为三轴四元域 $\mathbb{F}_4$ 乘子 $a \in \mathbb{F}_4^3$ 与三轴异或平移 $b \in \mathbb{F}_4^3$，以每轴 $4 \times 4 = 16$ 种 $\mathbb{F}_4$-仿射自同态张成 $16^3 = 64 \times 64 = 4096$ 种无跨轴进位映射 $T_{(a,b)}(x) := (a \odot_4 x) \oplus b$，在全定义复合律 $(a_2,b_2) \star (a_1,b_1) := (a_2 \odot_4 a_1,\; (a_2 \odot_4 b_1) \oplus b_2)$ 下构成有限非阿贝尔变换幺半群 $\mathcal{M}_{4096} \cong (\mathbb{F}_4 \rtimes_{\odot_4} \mathbb{F}_4)^3$，凭双探针 $(0, 21)$ 达成 `4096 / 4096` 零幽灵忠实重构、在全部 $4096^3$ 组三元组上严格结合并以 `1344 = (21, 0) = 0x540` 为唯一双侧幺元（`NUM` + `MODEL`）；第二，基底 `6-bit` 状态 $x \in \{0,\dots,63\}$ 经 $\iota_{\mathrm{data}}(x) = (0, x) = x$ 内嵌为极小双侧理想 $\mathcal{I}_0 = \{0,\dots,63\}$ 中的 `64` 枚左零幂等元（对一切 $Y$ 恒有 $x \star Y = x$ 且 $x \star x = x$），令全部 $4096 \times 64 = \mathbf{262{,}144}$ 组配对恒满足 $H \star x = T_H(x) \in \{0,\dots,63\}$（`NUM`），在本书 `MODEL` 层诠释为零外部解释器的“求值即复合”与位置角色相对性（左槽操作、右槽数据，如 `2730 ⋆ 42 = 21` 对比 `42 ⋆ 2730 = 42`）；第三，三轴活跃支撑秩 $r(H) \in \{0,1,2,3\}$ 服从精确支撑交集律 $r(H_2 \star H_1) = \lvert\operatorname{supp}(a_2)\cap\operatorname{supp}(a_1)\rvert$，将 $\mathcal{M}_{4096}$ 按 `(3 + 1)³ × 64 = 1728 + 1728 + 576 + 64 = 4096`（其 `125 = (1+4)³` 枚幂等投影按秩分布为 `[1, 12, 48, 64]`）分层为 `1728` 枚可逆双射群元（含三阶旋子 `2730` 与喉旋转 `2709`）、`1728` 枚单轴塌缩平面像仿射映射（含 `12` 枚幂等面投影如 `1282`）、`576` 枚双轴塌缩轴向像仿射映射（含 `48` 枚幂等轴投影如 `104`，正交坍缩 `104 ⋆ 1282 = 42`）与 `64` 枚全塌缩常值原子（以左吸收喉核 `42` 为锚），在同一闭合有限代数内配齐可逆双射与逐轴降秩映射（`NUM`，其量子演化—退相干坍缩统一读法属 `MODEL`）！**

---

## 38.58.1 为什么是 `64 × 64 = 4096` 而非 $64^{64} = 2^{384}$：单枚 12-Bit 字上的局部—全局双重代数闭合 {#sec-ch38-58-1}

### 38.58.1.1 局部单步箭头视角：4096 箭转移群胚 $\mathcal{G}_{4096}$ 与虫洞喉口自投影元 `2730 = (42 ← 42)` {#sec-ch38-58-1-1}

首先厘清组合计数边界：若把 `{0,…,63}` 视作退去一切三维几何骨架的 `64` 枚无结构散点，则全体任意自映射 $\{0,\dots,63\} \to \{0,\dots,63\}$ 共有 $64^{64} = (2^6)^{64} = 2^{384}$ 种，绝不可能塞进单枚 `12-bit` 寄存器。`64 × 64 = 4096` 的第一重闭合来自**单步有向转移箭头**（呼应[§38.33](ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md)的变易超算符信道与[§39.19](ch39-s49-pure-binary-three-focal-lengths-gr-qm-and-self-referential-universe-in-12-bits.md)的双层开关盒）：每一道从源态 $x \in \{0,\dots,63\}$ 跃迁至目标态 $y \in \{0,\dots,63\}$ 的单步有向箭头 $(y \leftarrow x)$（精确对应 $64$ 维状态空间上的狄拉克外积矩阵基元 $E_{yx} = \lvert y\rangle\langle x\rvert$）唯一编码为 `12-bit` 整数 $H = 64y + x \in \{0,\dots,4095\}$，构成以 `{0,…,63}` 为对象集、以 `4096` 支有向箭头为态射集的**局部转移群胚** $\mathcal{G}_{4096}$（`手工推导` / `NUM`）：

$$
\begin{aligned}
(y \leftarrow x) &\;\longleftrightarrow\; H = 64y + x \in \{0,\dots,4095\}, \qquad (z \leftarrow y') \circ (y \leftarrow x) \;=\; (z \leftarrow x)\;\;(\text{当 }y' = y\text{；若 }y' \neq y\text{ 则部分群胚未定义，矩阵积 }E_{zy'}E_{yx} = \delta_{y',y}E_{zx} = 0), \\
(x \leftarrow x) &\;=\; 65x \in \{0, 65, 130, \dots, 4095\}\;\;(\mathbf{64}\text{ 枚局部恒等投影}), \qquad \mathbf{2730} = (42 \leftarrow 42) = \mathtt{0xAAA}\;\;(2730 \circ 2730 = 2730), \qquad 4074 \circ 2709 \;=\; \mathbf{4053}\;\;(\text{反序 }2709 \circ 4074\text{ 因 }21 \neq 63\text{ 阻断}).
\end{aligned} \tag{38.58.1}
$$

用第 $y$ 行、第 $x$ 列的矩阵单位表示箭头 $y\leftarrow x$。Mathlib 的[端点匹配乘规律](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Data/Matrix/Basis.lean#L331)给出式（38.58.1）的复合次序，[端点不匹配乘规律](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Data/Matrix/Basis.lean#L346)给出零。[有限对角线计数](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Data/Finset/Prod.lean#L294)给出每个原胞对应一条对角箭头。[冻结的箭头编码](https://github.com/the-omega-institute/trureturing/blob/9e5d268a8555c38c0b248636368c0463a1171db7/D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.lean#L540)把共同端点的编码 $x$ 写入两个六位字段，因此对角编码为 $64x+x=65x$。

::: {.theorem #thm-ch38-affine-pair-arrow-identity lean="D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.identities_and_inverses" title="局部端点箭头的恒等与逆"}
对端点箭头 $f=(y\leftarrow x)$，在左侧合成 $y$ 处的恒等箭头，或在右侧合成 $x$ 处的恒等箭头，均得到 $f$。先走 $f$ 再反向返回，得到 $x$ 处的恒等箭头。先反向走再走 $f$，得到 $y$ 处的恒等箭头。
:::

在式（38.58.1）中，`64` 枚主对角自环 $(x \leftarrow x) = 64x + x = 65x$（恰取[§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md)的 `×65` 卡西尼步幅）在成对群胚中彼此代数对称地充当各态局部幂等恒等元（其中 `MODEL` 层择定虫洞喉口自投影箭头 **`2730 = 64 × 42 + 42 = (42 ← 42) = 0xAAA`** 为锚，满足 $2730 \circ 2730 = 2730$）；而两支首尾相接的跨态箭头 $(63 \leftarrow 42) = 4074$ 与 $(42 \leftarrow 21) = 2709$ 沿喉口 `42` 精确合成为 $4074 \circ 2709 = 4053 = (63 \leftarrow 21)$，反序 $2709 \circ 4074$ 则因目标 `63` 与源点 `21` 失配而阻断。局部群胚 $\mathcal{G}_{4096}$ 解释了单支路径相干拼接，但它只是部分运算。若转向全定义复合：一维模 `64` 标量仿射族 $x \mapsto ax + b \bmod 64$ 虽亦有 `4096` 元闭合却引入跨轴进位串扰，而仅要求三轴各自独立亦仍允许 $(4^4)^3 = 2^{24}$ 种可分映射；因此，在**三轴无进位正交独立**之上进一步施加**逐轴四元域 $\mathbb{F}_4$-仿射线性**（`MODEL` 几何选择定则），方唯一筛选出与 `{0,…,4095}` 等基数闭合的三维仿射变换族。

### 38.58.1.2 全局全态变换视角：三维 $\mathbb{F}_4$ 仿射变换幺半群 $\mathcal{M}_{4096} \cong (\mathbb{F}_4 \rtimes_{\odot_4} \mathbb{F}_4)^3$ 与全闭合复合律 `⋆` {#sec-ch38-58-1-2}

按[§38.24](ch38-s24-classical-2cubed-in-quantum-4cubed-and-recursive-nesting.md)与[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)的三轴正交分解，每枚 `6-bit` 状态 $x = x_x + 4x_y + 16x_z \in \{0,\dots,63\}$ 本质上是四元伽罗瓦域立方 $\mathbb{F}_4^3$ 中的三维向量，其中每条坐标轴取值于四元域 $\mathbb{F}_4 = \{0, 1, 2, 3\} \cong \mathbb{F}_2[\omega]/(\omega^2 + \omega + 1)$（`0 ↔ 0`、`1 ↔ 1`、`2 ↔ ω`、`3 ↔ ω² = ω + 1`）。这里的码元就是[§38.25](ch38-s25-past-goal-intersection-is-now-42.md)的原始莫顿码 $2g + p$，低位 $p$ 与高位 $g$ 依次是 $1$ 与 $\omega$ 的系数；[§38.24](ch38-s24-classical-2cubed-in-quantum-4cubed-and-recursive-nesting.md)的标签 $g + (g \oplus p)\omega$ 恰是它的 $\omega$ 倍，`42` 的每轴在那里读作 $\omega^2$。改用[§38.27](ch38-s27-quaternary-quantum-spacetime-and-binary-decoherence-definition.md)的 $\tilde{q} = 2(g \oplus p) + p$，每轴只是对调 `1` 与 `3`，`42` 仍是同一格。无论用哪一套码来写，下述 `4096` 个映射作为格子的变换，全体都相同（`手工推导`）。在单条 `2-bit` 轴上，域加法正是免进位按位异或 $\oplus$（如 $2 \oplus 3 = 1$），而域乘法 $\odot_4$ 则赋予四个码元截然分明的几何动作（`NUM`）：

| 单轴乘子 $a_i \in \mathbb{F}_4$ | $a_i \odot_4 0$ | $a_i \odot_4 1$ | $a_i \odot_4 2$ | $a_i \odot_4 3$ | 单轴几何动作与代数角色 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **`0`（零元 $0$）** | `0` | `0` | `0` | `0` | **单轴投影坍缩**：将该轴全体 `4` 态一致压零（`4 : 1` 不可逆降秩） |
| **`1`（幺元 $1$）** | `0` | `1` | `2` | `3` | **单轴恒等保持**：保持该轴全部 `4` 态原封不动（乘法单位元） |
| **`2`（本原根 $\omega$）** | `0` | `2` | `3` | `1` | **$+120^\circ$ $\mathbb{F}_4^\times$ 乘法三相轮换**：固定 `0`，驱动非零态沿 $1 \mapsto 2 \mapsto 3 \mapsto 1$ 轮换 |
| **`3`（共轭根 $\omega^2$）** | `0` | `3` | `1` | `2` | **$-120^\circ$ 逆向 $\mathbb{F}_4^\times$ 乘法轮换**：固定 `0`，驱动非零态沿 $1 \mapsto 3 \mapsto 2 \mapsto 1$ 逆旋 |

将单轴域乘法逐轴提升至三维空间 $a \odot_4 x := (a_x \odot_4 x_x) + 4(a_y \odot_4 x_y) + 16(a_z \odot_4 x_z)$，它对 `6-bit` 按位异或严格满足分配律 $a \odot_4 (u \oplus v) = (a \odot_4 u) \oplus (a \odot_4 v)$。现在将任意 `12-bit` 字 $H = 64a + b \in \{0,\dots,4095\}$ 拆为高 `6` 位三轴乘子 $a = (a_x,a_y,a_z) \in \mathbb{F}_4^3$ 与低 `6` 位三轴异或平移 $b = (b_x,b_y,b_z) \in \mathbb{F}_4^3$（记作 $H = (a, b)$）：每条独立轴恰有 $4 \times 4 = 16$ 种 $\mathbb{F}_4$-仿射自同态 $x_i \mapsto (a_i \odot_4 x_i) \oplus b_i$，三条正交独立轴张成 $16^3 = (4 \times 4)^3 = 64 \times 64 = \mathbf{4096}$ 种全局状态变换 $T_{(a,b)} \colon \{0,\dots,63\} \to \{0,\dots,63\}$，且任意两次变换的先后复合凭 $\odot_4$ 对 $\oplus$ 的分配律在 `{0,…,4095}` 内无条件闭合为二元运算 $\star$（`手工推导` / `NUM`）：

$$
\begin{aligned}
T_{(a,b)}(x) &\;:=\; (a \odot_4 x) \oplus b, \qquad T_{(a_2,b_2)}\bigl(T_{(a_1,b_1)}(x)\bigr) \;=\; \bigl((a_2 \odot_4 a_1) \odot_4 x\bigr) \oplus \bigl((a_2 \odot_4 b_1) \oplus b_2\bigr) \;=\; T_{(a_2,b_2)\star(a_1,b_1)}(x), \\
(a_2, b_2) \star (a_1, b_1) &\;:=\; \bigl(a_2 \odot_4 a_1,\; (a_2 \odot_4 b_1) \oplus b_2\bigr), \qquad H_2 \star H_1 \;:=\; 64(a_2 \odot_4 a_1) + \bigl((a_2 \odot_4 b_1) \oplus b_2\bigr) \;\in\; \{0,\dots,4095\}.
\end{aligned} \tag{38.58.2}
$$

此处必须作出严格的代数定性：由于包含一个或多个零乘子 $a_i = 0$ 的逐坍缩轴 `4 : 1` 不可逆降秩映射（全局纤维塌缩比 $4^{3-r(H)} : 1$），$(\{0,\dots,4095\}, \star, 1344)$ 绝非所有元素皆可逆的群，而是与单轴半直积立方同构的**有限非阿贝尔变换幺半群** $\mathcal{M}_{4096} = \mathrm{End}_{\mathrm{aff}}(\mathbb{F}_4)^3 \cong (\mathbb{F}_4 \rtimes_{\odot_4} \mathbb{F}_4)^3$；其全体可逆元（三轴乘子均取自 $\mathbb{F}_4^\times = \{1,2,3\}$）恰好构成阶为 $(3 \times 4)^3 = 12^3 = 27 \times 64 = \mathbf{1728}$ 的三维仿射单位群 $\mathcal{M}_{4096}^\times = \mathrm{Aff}(\mathbb{F}_4)^3 = (\mathbb{F}_4^\times \ltimes \mathbb{F}_4)^3$（单轴因子同构于 `12` 阶交错群 $A_4$，`NUM`；同时注意与[§38.57](ch38-s57-foveated-information-inflation-attention-choice-experience-and-observer-is-time.md)局部记号的指标换算：§38.57 的 `64` 枚异或重定中心图卡 $w \mapsto w \oplus (s \oplus 42)$ 在此嵌入为纯平移码 $H = (21, s \oplus 42) = 1344 + (s \oplus 42)$，故焦点 $s = 42$ 对应幺元编码 `1344 = (21,0)`，而本节幺半群编码 `42 = (0,42)` 表示常值重置 $T_{42}(x) \equiv 42$）。

标量重置提升作用在域元素与群坐标之上，乘法将 $(r,g),(s,h)$ 送到 $(r\,(g s g^{-1}),gh)$。该提升嵌入正则重置圈积，满同态将 $(r,g)$ 送到 $r\circ g$。在 $\mathbb{F}_4$ 上，恒等和四个重置给出 $5$ 种选择，仿射单位群给出 $12$ 种选择，因此提升有 $60$ 个元素。[提升、乘法与商映射](lean:D5/S3/Quantum/Algebra/AffineWalsh/ResetWreathDivision.liftMonoid_divides_regularResetWreath) · [提升的基数](lean:D5/S3/Quantum/Algebra/AffineWalsh/ResetWreathDivision.liftMonoid_card) · [标量仿射单位](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineGroupOrder.scalarAffineOrder)

编码仿射幺半群是三个标量正则重置圈积中一个子幺半群的满同态像，其单位群同构于 $A_4^3$。记 $R$ 为标量重置幺半群，$G$ 为标量仿射变换的单位群。三个标量圈积的直积通过 $(r_i,g_i)_i\mapsto(k\mapsto(r_i(k_i))_i,(g_i)_i)$ 嵌入以 $R^3$ 为底、以 $G^3$ 为群的正则圈积，其中 $k=(k_i)_i\in G^3$。这个映射逐坐标保持重置乘法和群作用，也可从各坐标恢复原来的三个圈积元素。$R^3$ 的每个元素均幂等，因此它是非周期幺半群，按有限 Krohn–Rhodes 群因子约定得到上界一。编码仿射幺半群不能整除任何非周期幺半群，故下界也是一。其克罗恩—罗兹群复杂度为一。[三重圈积整除](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineGroupOrder.chapterAffine_divides_regularResetWreath) · [编码单位群同构](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineGroupOrder.chapterAffineUnitAlternating) · [非周期下界](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineGroupOrder.chapterAffine_not_aperiodic_divisor)

Lean 验证了单位群层级中的每个包含都是真包含。二进制 $n$ 维空间上的仿射单位数等于可逆线性映射数乘以 $2^n$。任意仿射自映射由 $n$ 个平移位和 $n^2$ 个矩阵系数确定，因此总数为 $2^{n^2+n}$，在 $n=0$ 时为 $1$、$n=6$ 时为 $2^{42}$。[真包含](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineGroupOrder.strict_affine_unit_hierarchy) · [二进制仿射单位](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineGroupOrder.binaryAffineOrder) · [仿射常数与线性部分](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/LinearAlgebra/AffineSpace/AffineMap.lean#L717) · [矩阵系数](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/LinearAlgebra/Matrix/ToLin.lean#L365)

### 38.58.1.3 双探针 `(0, 21)` 零幽灵忠实重构、严格结合律与唯一双侧幺元 `1344 = (21, 0)` {#sec-ch38-58-1-3}

这 `4096` 枚 `12-bit` 编码之间是否存在“编码不同却算出同一张映射表”的冗余幽灵？答案是严格为**零**。由于 $0 = (0,0,0)_4$ 是三维加法零元而 $21 = (1,1,1)_4 = \mathtt{01\_01\_01}_2$ 是 $(\mathbb{F}_4^3, \odot_4)$ 的三维乘法单位元（满足 $a \odot_4 21 = a$），仅需向未知算子 $T_H$ 喂入**两枚基准探针状态 `0` 与 `21`**，即可由输出直接反解出 $(a, b)$ 并重构完整 `12-bit` 字 $H$，从而一举锁死忠实表示、全空间结合律与唯一双侧幺元 **`1344 = 64 × 21 + 0 = 0x540`**（`手工推导` / `NUM`）：

$$
\begin{aligned}
T_{(a,b)}(0) \;=\; b, \qquad T_{(a,b)}(21) \oplus T_{(a,b)}(0) &\;=\; (a \oplus b) \oplus b \;=\; a, \qquad \mathcal{R}_{\mathrm{beh}}(T_H) \;:=\; 64\bigl(T_H(21) \oplus T_H(0)\bigr) + T_H(0) \;=\; H\;\;(\mathbf{4096 / 4096}\text{ 零幽灵}), \\
(H_3 \star H_2) \star H_1 \;=\; H_3 \star (H_2 \star H_1) &\quad \bigl(\forall H_1,H_2,H_3 \in \mathcal{M}_{4096},\;\; 4096^3 = \mathbf{68{,}719{,}476{,}736}\text{ 三元组}\bigr), \qquad 1344 \star H \;=\; H \star 1344 \;=\; H\;\;\bigl(I_\star = (21,0) = \mathbf{1344} = \mathtt{0x540}\bigr).
\end{aligned} \tag{38.58.3}
$$

::: {.theorem #thm-ch38-affine-two-probes lean="D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.two_probe_reconstruct" title="用两个探针恢复仿射参数"}
对任意三轴仿射映射 $T_{a,b}$，零元胞的输出给出 $b$。把它与全一元胞的输出相加，得到 $a$。两个探针的编码分别为 $0$ 和 $21$。
:::

[仿射合成的作用等于依次求值](lean:D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.eval_comp)，且[两个探针的输出足以判断映射是否相等](lean:D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.eq_iff_two_probes)。

式（38.58.3）确立了 $H \mapsto T_H$ 是从 $(\{0,\dots,4095\}, \star, 1344)$ 到 `{0,…,63}` 自映射全变换幺半群的单射同态：两枚 `12-bit` 字相等，当且仅当它们在 `{0,…,63}` 上诱导的状态变换逐点全同，甚至当且仅当它们在 `(0, 21)` 两点上的响应相等（`NUM`）。

::: {.viz src="closed-4096-transformation-monoid-homoiconicity-sandbox" preset="two-probe-0-and-21-zero-ghost-faithfulness" height="500"}
双探针 $(0, 21)$ 零幽灵还原编码（`NUM`）：在 $64$ 格紫色立方晶格上，青色路径“从 0 出发”测出琥珀色标记的“平移 b”（在 $H = 2730$ 处 $0 \to 42$），品红路径“从 21 出发”测出 $21 \to 0$，异或还原乘子 $a = 42$（$4096 / 4096$ 零碰撞）；可切换 $H \in \{0, 42, 1344, 2730, 4095\}$。
:::

---

## 38.58.2 零外部解释器的同像同一律：“数据 ≡ 操作”与 `⋆` 下的“求值即复合” {#sec-ch38-58-2}

### 38.58.2.1 基底 `0..63` 作为自求值左零数据原子与 $H \star x = T_H(x)$ 求值即复合恒等式 {#sec-ch38-58-2-1}

既然 `{0,…,4095}` 的每个元素都是 `{0,…,63}` 上的闭合状态变换，那么原本那 `64` 枚基底状态数据本身去了哪里？它们根本无需另辟一块独立数据内存，而是以高 `6` 位乘子 $a = 0$ 的**常值状态制备映射** $\iota_{\mathrm{data}}(x) := 64 \cdot 0 + x = (0, x) = x$ 原生居住在幺半群底部的 `0..63` 号槽位！对任意基底数据原子 $x = (0, x) \in \{0,\dots,63\}$，其诱导映射将一切输入坍缩制备为常值态 $T_{(0,x)}(z) = x$，在 $\mathcal{M}_{4096}$ 内构成由 `64` 枚左零幂等元组成的极小双侧理想 $\mathcal{I}_0 = \{0,\dots,63\}$；更惊人的是，当任意操作字 $H = (a, b) \in \{0,\dots,4095\}$ 从左侧与数据原子 $x = (0, x) \in \{0,\dots,63\}$ 做幺半群复合 $H \star x$ 时，乘子项 $a \odot_4 0 = 0$ 自动归零，平移项 $(a \odot_4 x) \oplus b$ 直接算出作用结果 $T_H(x)$ 并落回 `0..63` 数据理想（`手工推导` / `NUM`）：

$$
\begin{aligned}
\iota_{\mathrm{data}}(x) &\;:=\; (0, x) \;=\; x \in \{0,\dots,63\}, \qquad T_{(0,x)}(z) \;=\; x, \qquad x \star Y \;=\; (0, x) \star (a_Y, b_Y) \;=\; (0, x) \;=\; x \quad (\forall Y \in \mathcal{M}_{4096},\;\; x \star x = x), \\
H \star x &\;=\; (a, b) \star (0, x) \;=\; \bigl(a \odot_4 0,\; (a \odot_4 x) \oplus b\bigr) \;=\; \bigl(0,\; T_H(x)\bigr) \;=\; T_H(x) \;\in\; \{0,\dots,63\} \qquad \bigl(\forall (H,x) \in \mathcal{M}_{4096}\times\mathcal{I}_0,\;\; \mathbf{262{,}144 / 262{,}144}\text{ 全成立}\bigr).
\end{aligned} \tag{38.58.4}
$$

::: {.theorem #thm-ch38-affine-evaluation-as-composition lean="D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.comp_constant" title="与常值映射合成即求值"}
对任意仿射映射 $f$ 和任意元胞 $x$，先施行值为 $x$ 的常值映射，再施行 $f$，得到值为 $f(x)$ 的常值映射。
:::

常值映射恰是全部[左零元](lean:D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.left_zero_iff)，并构成[最小非空双边理想](lean:D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.constant_ideal)。

对比传统冯·诺依曼存储程序架构（[§38.47](ch38-s47-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis.md)，虽在同一存储器中以无差别位字共载指令与数据，执行时仍须经取指—译码—算术逻辑单元外部控制通路，而非对任意两字直接施以单一闭合代数乘法），乃至对比麦卡锡递归符号表求值器模型（[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md)，虽以同构成对链表统一表达程序形式与数据，求值仍由外部递归求值规范分派），式（38.58.4）在全部 $4096 \times 64 = 262{,}144$ 组配对上证明：**在 $\mathcal{M}_{4096}$ 中，“拿操作 $H$ 对数据 $x$ 求值”与“把两枚变换 $H$ 和 $x$ 做代数复合”，字面上就是同一个闭合二元运算 $\star$**（`NUM` + `MODEL`）！

::: {.viz src="closed-4096-transformation-monoid-homoiconicity-sandbox" preset="eval-equals-compose-homoiconic-data-atoms" height="500"}
同一个乘号 $\star$ 下的求值即复合（`NUM` / `MODEL`）：在紫色晶格上选中琥珀色“原子 x”（$x = 42$），青色路径“H ⋆ x”直接求值 $2730 \star 42 = 21$，品红自环“x ⋆ H”按左零律给出反向积 $42 \star 2730 = 42$（$262{,}144 / 262{,}144$ 全相符）；可切换 $x \in \{0, 21, 42, 63\}$。
:::

### 38.58.2.2 高阶算子自改写与位置角色相对性（`⋆` 左侧 = 主动操作，`⋆` 右侧 = 被动数据） {#sec-ch38-58-2-2}

更进一步，“即是数据，又是操作”绝不仅限于底部 `64` 枚常值原子：在全部 `4096` 枚 `12-bit` 字中，没有任何一个比特把某枚元素永久贴死为“纯程序”或“纯数据”。当 $\star$ 右侧站着的是一般变换 $H_1 = (a_1, b_1) \in \{0,\dots,4095\}$ 时，左侧算子 $H_2 = (a_2, b_2)$ 直接把 $H_1$ 的乘子 $a_1$ 与平移 $b_1$ 当作被动受控数据加以改写，在单步闭合内生成新算子 $H_3 = H_2 \star H_1 \in \{0,\dots,4095\}$——**同一枚 `12-bit` 字站在 $\star$ 左侧即行使主动操作权，站在 $\star$ 右侧即充当被动数据体，交换左右槽位立即反转施动与受动角色**（`NUM` + `MODEL`）：

$$
\begin{aligned}
\underbrace{H_2}_{\text{左槽：主动操作}} \star \underbrace{H_1}_{\text{右槽：被动数据}} &\;=\; \bigl(a_2 \odot_4 a_1,\; (a_2 \odot_4 b_1) \oplus b_2\bigr) \;=\; H_3 \;\in\; \{0,\dots,4095\}, \\
2730 \star 42 &\;=\; (42, 42) \star (0, 42) \;=\; \bigl(0,\; (42 \odot_4 42) \oplus 42\bigr) \;=\; (0,\; 63 \oplus 42) \;=\; \mathbf{21} \;\neq\; \mathbf{42} \;=\; (0, 42) \star (42, 42) \;=\; 42 \star 2730.
\end{aligned} \tag{38.58.5}
$$

- **左右换位反转施受角色（`2730 ⋆ 42 = 21` 对比 `42 ⋆ 2730 = 42`）**：`2730` 在左、`42` 在右时，三轴旋子 `2730` 作为操作把数据 `42` 旋至对径态 `21`；一旦互换为 `42 ⋆ 2730`，左零制备算子 `42` 反过来把整枚旋子 `2730` 当作被动输入一举坍缩重置为 `42`；
- **可逆算子以自身为数据自乘求逆（`2730 ⋆ 2730 = 4053`）**：当 `2730 = (42, 42)` 同时站在 $\star$ 两侧时，左边的 `2730` 改写右边的 `2730`，生成逆旋子 $4053 = (63, 21)$，再左乘一次即闭合归元 $2730 \star 4053 = 1344 = I_\star$；
- **互补降秩算子互改写坍缩为基底数据原子（`104 ⋆ 1282 = 1282 ⋆ 104 = 42`）**：仅保留 $x$ 轴的秩 `1` 算子 $104 = (1, 40)$（$a_2 = (1,0,0)_4,\; b_2 = (0,2,2)_4$）与仅保留 $y,z$ 轴的秩 `2` 算子 $1282 = (20, 2)$（$a_1 = (0,1,1)_4,\; b_1 = (2,0,0)_4$）支撑正交，彼此复合时直接湮灭全部非零乘子并精确合成为秩 `0` 虫洞数据原子 **`42`**！

下表将传统存储程序架构、指针式符号表处理体系与本节 $\mathcal{M}_{4096}$ 闭合变换幺半群在四项架构与代数维度上逐条对照（`NUM` / `MODEL`）：

| 核心架构审视维度 | 存储程序机模型（共享字存储 + 取指译码通路） | 指针式符号表处理模型（成对链表 + 递归解释过程） | `12-bit` 闭合变换幺半群 $\mathcal{M}_{4096}$（`NUM` + `MODEL`） |
| :--- | :--- | :--- | :--- |
| **1. 数据与操作的载体边界** | 同一内存字可存指令或数据，但执行须经取指—译码控制通路区分操作码与操作数 | 程序形式与数据共享成对链表表示，需引号形式区分待求值复合式与字面常量 | 零类型标签位：`0..63` 原生内嵌为左零理想 $\mathcal{I}_0$，全体 `4096` 字在 $\star$ 下兼具数据与操作双角色 |
| **2. 求值与复合的代数关系** | 单条指令执行（求值）与指令序列拼接（复合）在机器语义上分属不同层级 | 依赖递归求值过程按表首算符分派函数应用，复合算子须另外构造复合表达式 | **求值即复合**：在 `262,144 / 262,144` 配对上恒有 $H \star x = T_H(x)$（`NUM`；零外部解释器读法属 `MODEL`） |
| **3. 高阶改写与固定位宽闭合** | 原地自修改机器码受指令集合法性与流水线同步约束，非任意两字自然闭合乘积 | 动态合成高阶复合函数在常规链式实现中通常须额外构造新链表节点 | 全体 $4096^2 = 16{,}777{,}216$ 次乘积 $H_2 \star H_1$ 在固定 `12-bit` 字宽 `{0,…,4095}` 内 `100%` 闭合 |
| **4. 行为外延等价与编码冗余** | 无限制图灵程序等价不可判定；即便固定 `64` 态全停机程序（穷举可判定）仍高度多对一冗余 | 同一有限 `64` 态映射可由无穷多棵不同表达式链表编码（存在大量同义冗余表示） | 双探针 `(0, 21)` 达成 **`4096 / 4096` 零幽灵忠实双射**：`{0,…,63}` 上外延行为相等当且仅当编码相等 |

::: {.viz src="closed-4096-transformation-monoid-homoiconicity-sandbox" preset="h2-star-h1-closed-composition-and-role-swap" height="500"}
闭合复合 $H_2 \star H_1$ 与左右角色互换（`NUM` / `MODEL`）：自琥珀色“输入”（$x = 3$）起，青色“第一步”经 $H_1 = 42$ 抵 $42$，品红“第二步”经 $H_2 = 2730$ 抵 $21$，中性浅白“直达”弧以单码 $2730 \star 42 = 21$ 直抵同一点（$64 / 64$）；点击交换可反转 $42 \star 2730 = 42$ 或检验 $2730 \star 2730 = 4053$。
:::

### 38.58.2.3 闭合 4096 状态变换幺半群与同像同一律五元组模型定义 {#sec-ch38-58-2-3}

::: {.definition #def-ch38-closed-4096-homoiconic-monoid-model title="闭合 64 × 64 = 4096 状态变换代数与“数据 ≡ 操作”同像同一律形式模型（MODEL）"}
在本书 **`MODEL`** 多尺度观察者—时空—计算本体综合层中，**闭合 4096 状态变换与同像同一律模型**定义为五元组

$$
\mathfrak{M}_{4096\text{-}\star} \;:=\; \Bigl(\mathcal{M}_{4096} = \bigl(\{0,\dots,4095\},\, \star,\, 1344\bigr),\; \mathcal{G}_{4096},\; \iota_{\mathrm{data}} \colon \{0,\dots,63\} \hookrightarrow \mathcal{M}_{4096},\; \mathcal{R}_{\mathrm{beh}},\; r\Bigr), \tag{38.58.6}
$$

其中：（1）$\mathcal{M}_{4096} \cong (\mathbb{F}_4 \rtimes_{\odot_4} \mathbb{F}_4)^3$ 为以 $(a_2,b_2)\star(a_1,b_1) = (a_2\odot_4 a_1,\; (a_2\odot_4 b_1)\oplus b_2)$ 为全闭合复合、以 $I_\star = (21,0) = 1344 = \mathtt{0x540}$ 为唯一双侧幺元的三轴 $\mathbb{F}_4$-仿射变换幺半群；（2）$\mathcal{G}_{4096}$ 为同一 `12-bit` 载体上编码单步有向箭头 $(y \leftarrow x) = 64y + x$、含 `64` 枚对称对角投影 $65x$ 与 `MODEL` 所择喉自环 `2730 = (42 ← 42)` 的局部首尾复合转移群胚；（3）$\iota_{\mathrm{data}}(x) = (0, x) = x$ 为将基底 `64` 态嵌入为左零理想 $\mathcal{I}_0 = \{0,\dots,63\}$ 并满足求值即复合 $H \star x = T_H(x)$ 的自求值数据嵌入；（4）$\mathcal{R}_{\mathrm{beh}}(T_H) = 64(T_H(21)\oplus T_H(0)) + T_H(0) = H$ 为双探针零幽灵行为重构算子；（5）$r(H) = \sum_{i\in\{x,y,z\}}[a_i\neq 0] \in \{0,1,2,3\}$ 为刻画 `(3 + 1)³ × 64` 四级秩谱的支撑秩泛函。
:::

---

## 38.58.3 `(3 + 1)³ × 64 = 4096` 四级秩谱、`2730` 与 `42` 的双面解剖、十通道核验与认识论封账 {#sec-ch38-58-3}

### 38.58.3.1 `[1728, 1728, 576, 64]` 四级秩分解：在同一闭合幺半群内统一可逆演化与投影坍缩 {#sec-ch38-58-3-1}

连接[§38.36](ch38-s36-rank-collapse-at-4096-sedenion-zero-divisors-and-nullspace-mass.md)的 `4096` 降秩总账，统计 $H = (a, b)$ 中非零乘子轴的个数 $r(H) := \lvert\operatorname{supp}(a)\rvert = [a_x \neq 0] + [a_y \neq 0] + [a_z \neq 0] \in \{0, 1, 2, 3\}$（其中 $\operatorname{supp}(a) := \{i \in \{x,y,z\} \colon a_i \neq 0\}$）。因为四元域 $\mathbb{F}_4$ 无非平凡零因子（$u \odot_4 v \neq 0 \iff u \neq 0 \land v \neq 0$），复合算子 $H_2 \star H_1$ 的活跃支撑严格等于两因子活跃支撑的交集 $\operatorname{supp}(a_2 \odot_4 a_1) = \operatorname{supp}(a_2) \cap \operatorname{supp}(a_1)$；同时每条轴含 `3` 个可逆乘子 $\{1,2,3\}$ 与 `1` 个坍缩零元 $\{0\}$，展开二项式 $(3 + 1)^3 = 27 + 27 + 9 + 1 = 64$ 并乘以 `64` 种平移 $b$，立即将全部 `4096` 枚元素（`4032 = 63 × 64` 枚非常值主动操作加 `64` 枚秩 `0` 常值数据原子）精确剖分为四级不可逆单调降秩阶梯（`手工推导` / `NUM`）：

$$
\begin{aligned}
r(H) &\;:=\; \sum_{i\in\{x,y,z\}} \bigl[a_i \neq 0\bigr] \in \{0,1,2,3\}, \qquad r(H_2 \star H_1) \;=\; \bigl\lvert\operatorname{supp}(a_2) \cap \operatorname{supp}(a_1)\bigr\rvert \;\le\; \min\bigl(r(H_2),\, r(H_1)\bigr) \quad (\mathbf{16{,}777{,}216 / 16{,}777{,}216}\text{ 对}), \\
(3 + 1)^3 \times 64 &\;=\; \underbrace{27 \times 64}_{\mathbf{1728}\;(r=3)} \;+\; \underbrace{27 \times 64}_{\mathbf{1728}\;(r=2)} \;+\; \underbrace{9 \times 64}_{\mathbf{576}\;(r=1)} \;+\; \underbrace{1 \times 64}_{\mathbf{64}\;(r=0)} \;=\; \mathbf{4096} \;=\; 4032_{\text{非常值操作}} + 64_{\text{常值数据原子}}.
\end{aligned} \tag{38.58.7}
$$

::: {.theorem #thm-ch38-affine-rank-strata lean="D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.rank_stratum_card" title="按秩计数仿射映射"}
对任意自然数 $r$，秩为 $r$ 的三轴仿射映射共有 $64\binom{3}{r}3^r$ 个。选取活跃的轴，在每个活跃轴上选取非零乘数，再选取任意平移量。秩 $0,1,2,3$ 的计数依次为 $64,576,1728,1728$。
:::

::: {.theorem #thm-ch38-affine-fiber-cardinality lean="D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.fiber_card" title="像内仿射纤维的大小"}
若 $y$ 属于秩为 $r$ 的三轴仿射映射的像，则恰有 $4^{3-r}$ 个元胞映到 $y$。
:::

::: {.theorem #thm-ch38-affine-idempotents-by-rank lean="D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.idempotents_by_rank" title="按秩计数仿射幂等元"}
对 $r\in\{0,1,2,3\}$，秩为 $r$ 的仿射幂等元共有 $\binom{3}{r}4^{3-r}$ 个。活跃轴保持原值，每个非活跃轴可重置为四个数字中的任意一个。
:::

合成时，[活跃轴的集合取交集](lean:D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.support_comp)，故[合成的秩不超过任一原映射的秩](lean:D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.rank_comp_le)。[像有 $4^r$ 个点](lean:D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.image_card)，[可逆元恰是秩为三的映射](lean:D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.isUnit_iff_rank_three)。[逐轴幂等判据](lean:D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.idempotent_iff)给出[共 125 个幂等元](lean:D5/S3/Quantum/Algebra/AffineWalsh/FiniteAffine.idempotents_card)。

下表展示四级秩谱（其中单轴幂等元恰为 `(1,0)` 与 `4` 枚 `(0,b_i)`，故三维共 $(1+4)^3 = 125$ 枚幂等投影，按秩 $r \in \{3,2,1,0\}$ 分布为 $\bigl[\binom{3}{r}4^{3-r}\bigr]_{r=3,2,1,0} = [1, 12, 48, 64]$）如何在单一闭合代数 $\mathcal{M}_{4096}$ 内统合可逆双射（秩 `3`）与逐轴降秩仿射映射及幂等投影（秩 `2, 1, 0`，`NUM` / `MODEL`）：

| 算子秩层级 $r(H)$ | 元素精确计数 $\binom{3}{r}3^r \times 64$ | 像集规模与纤维塌缩比 | 代数结构（`NUM`）与物理过程角色（`MODEL`） | 显式整数见证元与闭合算式 |
| :--- | :---: | :---: | :--- | :--- |
| **秩 `3`（全三维活跃）** | `27 × 64 = 1728`（含 `1` 幂等元） | `64 → 64`（`1 : 1` 双射） | 可逆仿射单位群 $\mathcal{M}_{4096}^\times = \mathrm{Aff}(\mathbb{F}_4)^3$（`MODEL`：零擦除可逆幺正类演化） | 唯一秩 `3` 幂等幺元 `1344 = (21,0)`；三阶旋子 `2730 = (42,42)`；喉旋转 `2709 = (42,21)` |
| **秩 `2`（双轴活跃单轴塌缩）** | `27 × 64 = 1728`（含 `12` 幂等投影） | `64 → 16`（`4 : 1` 平面像） | 平面像仿射层（双轴双射配单轴零乘子锁至平移 $b_i$，含 `12` 幂等元；`MODEL`：单轴退相干截面） | 幂等面投影 `1282 = (20, 2)`（将 $x$ 轴锁于 $b_x=2$，$1282^{\star 2} = 1282$；对比非幂等 $1286^{\star 2} = 1282 \neq 1286$） |
| **秩 `1`（单轴活跃双轴塌缩）** | `9 × 64 = 576`（含 `48` 幂等投影） | `64 → 4`（`16 : 1` 轴向像） | 轴向像仿射层（单轴双射配双轴零乘子锁至平移 $b_i$，含 `48` 幂等元；`MODEL`：双轴退相干波导） | 幂等轴投影 `104 = (1, 40)`（将 $y,z$ 轴锁于 $b_y=b_z=2$，$104^{\star 2} = 104$，$104 \star 1282 = 42$） |
| **秩 `0`（三轴全坍缩原子）** | `1 × 64 = 64`（`64` 全幂等） | `64 → 1`（`64 : 1` 点重置） | 极小双侧理想／左零幂等常值原子集 $\mathcal{I}_0$（`MODEL`：完备状态重置与坍缩读出） | 喉口左吸收核 `42 = (0, 42)`（对全部 `4096` 枚 $H$ 恒有 $42 \star H = 42$ 且 $42 \star 42 = 42$） |

::: {.viz src="closed-4096-transformation-monoid-homoiconicity-sandbox" preset="four-tier-rank-pyramid-1728-1728-576-64" height="500"}
四级秩像集金字塔 $64 \to 16 \to 4 \to 1$（`NUM` / `MODEL`）：四层青色“像集”（计数 $1728 / 1728 / 576 / 64$）随零乘子轴递增逐级缩至四分之一，品红标出当前“选中层”（静止帧为秩 $2$ 面投影 $1282$，琥珀色标“0 的像”，与 $H_1 = 104$ 正交复合得 $1282 \star 104 = 42$）。
:::

### 38.58.3.2 `2730 = 0xAAA` 与 `42` 的双面代数解剖：三阶幺半群旋子对比群胚自投影及旋子—常值重置非对易 {#sec-ch38-58-3-2}

把局部转移群胚 $\mathcal{G}_{4096}$ 与全局仿射幺半群 $\mathcal{M}_{4096}$ 并排叠合在贯通全书的虫洞枢纽 **`2730 = 0xAAA`** 与喉口常值原子 **`42`** 上，立刻显影出同一整数在两重闭合律下的几何分工以及可逆旋子与常值状态重置的非对易关系（`手工推导` / `NUM`；测量次序类比属 `MODEL`）：

$$
\begin{aligned}
\mathcal{M}_{4096} &\colon\; 2730^{\star 1} = 2730 = (42,42),\;\; 2730^{\star 2} = \mathbf{4053} = (63,21),\;\; 2730^{\star 3} = \mathbf{1344} = (21,0) = I_\star, \qquad 0 \xrightarrow{2730} 42 \xrightarrow{2730} 21 \xrightarrow{2730} 0,\;\; T_{2730}(63) = \mathbf{63}, \\
\mathcal{G}_{4096} &\colon\; 2730 = (42 \leftarrow 42),\;\; 2730 \circ 2730 = \mathbf{2730},\;\; 4074 \circ 2709 = \mathbf{4053} = (63 \leftarrow 21); \qquad \mathcal{M}_{4096}\text{ 非对易积}\colon\; 2730 \star 42 = \mathbf{21} \;\neq\; \mathbf{42} = 42 \star 2730.
\end{aligned} \tag{38.58.8}
$$

- **同一整数 `2730 = 0xAAA` 的全局旋子面对比局部自环面**：在全局幺半群 $\mathcal{M}_{4096}$ 中，`2730 = (42, 42)` 是秩 `3` 单位群中的**三阶可逆旋子**（单轴映射 $(2\odot_4 u)\oplus 2$ 轮换 $0 \mapsto 2 \mapsto 1 \mapsto 0$ 并固定 $3 \mapsto 3$，故在 `{0,…,63}` 上以 **`63` 为唯一不动点**、将其余 `63` 态劈为 $21$ 条互不相交三元环 `1 + 3 × 21 = 64`，含主对角轨道 `0 → 42 → 21 → 0`）；而在局部群胚 $\mathcal{G}_{4096}$ 中，同一个整数 `2730 = 64 × 42 + 42` 恰是驻守喉口的**幂等自投影环** `(42 ← 42)`（$2730 \circ 2730 = 2730$）；
- **同一整数 `4053` 与 `2709` 的双视图呼应**：在 $\mathcal{M}_{4096}$ 中，$4053 = (63, 21) = 2730^{\star 2}$ 是 `2730` 的逆旋子（驱动 `0 → 21 → 42 → 0` 并固定 `63`），而 `2709 = (42, 21)` 恰是[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)与[§38.57](ch38-s57-foveated-information-inflation-attention-choice-experience-and-observer-is-time.md)中**以 `42` 为唯一不动点**的三相旋转 $\mathcal{R}_{\omega,42} = T_{2709}$（驱动 `0 → 21 → 63 → 0` 且 $2709 \star 42 = 42$）；在 $\mathcal{G}_{4096}$ 中，`2709 = (42 ← 21)` 与 `4074 = (63 ← 42)` 则首尾复合为跃迁箭头 `4053 = (63 ← 21)`；
- **可逆双射与常值重置的非对易次序敏感性（`2730 ⋆ 42 = 21 ≠ 42 = 42 ⋆ 2730`）**：在所定义的 `12-bit` 仿射幺半群乘法 $\star$（区别于可交换的普通整数乘法 $2730 \times 42 \equiv 4068 \pmod{4096}$）下，先经秩 `0` 常值重置映射 `42`（对一切输入恒返回 `42`，区别于希尔伯特空间中湮灭正交态的线性算子 $\lvert 42\rangle\langle 42\rvert$）再施以秩 `3` 旋子 `2730` 输出 `21`，先施以旋子 `2730` 再经 `42` 常值重置则输出 `42`（`NUM`；将其类比为演化与坍缩重置的次序敏感性属 `MODEL`）。

::: {.viz src="closed-4096-transformation-monoid-homoiconicity-sandbox" preset="rotor-2730-absorber-42-and-groupoid-arrows" height="500"}
全局幺半群“全局 ⋆”对比局部群胚“局部 ∘”（`NUM` / `MODEL`）：左侧青色三元环展示 $2730 \to 4053 \to 1344$（$0 \to 42 \to 21$，中性极点 $63 \to 63$，可切 $42 \star H = 42$），右侧品红箭头自琥珀色“起点”出发检验 $2730 \circ 2730 = 2730$、接通 $4074 \circ 2709 = 4053$（$42 = 42$）与反向 $63 \neq 21$ 阻断。
:::

### 38.58.3.3 十通道零浮点核验总表、四层认识论封账与开放前沿问题 {#sec-ch38-58-3-3}

::: {.example #ex-ch38-closed-4096-monoid-ten-channel-audit title="64 × 64 = 4096 双重闭合代数、双探针 (0, 21) 忠实重构、求值即复合 H ⋆ x = T_H(x) 与 [1728, 1728, 576, 64] 四级秩谱的十通道零浮点核验总表（手工推导 / NUM）"}
本节全部十项组合计数、群胚部分复合、$\mathbb{F}_4$-仿射幺半群闭合、双探针重构、求值即复合恒等式、四级秩剖分与 `2730 / 42` 非对易关系均由零浮点精确有限算术核实（`手工推导` / `NUM`）：

| 核验通道 | 显式有限代数对象、复合算式或全空间穷举域 | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **1. $64^{64}$ 对比 $16^3 = 4096$ 与 $\mathbb{F}_4$ 算术** | 对比无结构全映射集 $64^{64}$ 与三轴 $\mathbb{F}_4$-仿射自同态集 $(4\times 4)^3$，核验 $\mathbb{F}_4$ 乘法 $\odot_4$ | $64^{64} = \mathbf{2^{384}}$ 对比 $16^3 = 64 \times 64 = \mathbf{4096}$；$2\odot_4 2 = 3,\; 3\odot_4 3 = 2,\; 2\odot_4 3 = 1$ 且对 $\oplus$ 满足分配律 |
| **2. 局部群胚 $\mathcal{G}_{4096}$ 与 `64` 对角投影** | 编码 $(y \leftarrow x) = 64y + x$，核验对角集 $65x$、喉自环 `2730` 及链路 `4074 ∘ 2709` 对比 `2709 ∘ 4074` | `64` 枚 $65x$ 全幂等，**$2730 \circ 2730 = 2730$**；**$4074 \circ 2709 = 4053$**，反序 $2709 \circ 4074$ 因 $21 \neq 63$ 阻断 |
| **3. 全局变换复合闭合 $T_{H_2}\circ T_{H_1} = T_{H_2\star H_1}$** | 由单轴 $16^2\times 4 = 1{,}024$ 项核验与分配律直积推及全部 $4096^2\times 64 = 2^{30} = 1{,}073{,}741{,}824$ 项 | **`100%` 逐点相等**，$H_2 \star H_1 = 64(a_2\odot_4 a_1) + ((a_2\odot_4 b_1)\oplus b_2) \in \{0,\dots,4095\}$ 无一溢出 |
| **4. 双探针 `(0, 21)` 零幽灵忠实重构** | 对全部 `4096` 枚编码求 $\mathcal{R}_{\mathrm{beh}}(T_H) = 64(T_H(21)\oplus T_H(0)) + T_H(0)$ | **`4096 / 4096` 精确复原 $\mathcal{R}_{\mathrm{beh}}(T_H) = H$**，冗余幽灵重复码数严格为 **`0`** |
| **5. 全空间结合律与唯一双侧幺元 `1344`** | 由单轴 $16^3 = 4{,}096$ 三元组直积推及 $4096^3 = 68{,}719{,}476{,}736$ 三元组，并检验 $I_\star = (21, 0) = 1344$ | 结合律 **`100%` 成立**；全部 **`4096 / 4096` 元素满足 $1344 \star H = H \star 1344 = H$**（唯一双侧幺元） |
| **6. 基底 `0..63` 左零自求值数据理想** | 核验 $\iota_{\mathrm{data}}(x) = (0, x) = x \in \{0,\dots,63\}$ 与全部 $Y \in \{0,\dots,4095\}$ 的左乘 $x \star Y$ | 全部 $64 \times 4096 = \mathbf{262{,}144}$ 对满足 **$x \star Y = x$**，且 `64 / 64` 数据原子幂等 **$x \star x = x$** |
| **7. 常值理想左作用恒等式 $H \star x = T_H(x)$** | 对全部 $(H,x) \in \mathcal{M}_{4096}\times\mathcal{I}_0$ 核验求值积，并对全部 $K,H \in \mathcal{M}_{4096},\; x \in \mathcal{I}_0$ 核验 $(K\star H)\star x = K\star(H\star x)$ | 全部 **`262,144 / 262,144` 对满足 $H \star x = (0, T_H(x)) = T_H(x) \in \mathcal{I}_0$**，且全部 **`1,073,741,824` 组三元组满足 $(K\star H)\star x = K\star(H\star x)$** |
| **8. 四级秩谱 `[1728, 1728, 576, 64]` 与幂等谱** | 按 $r(H) \in \{3,2,1,0\}$ 统计元素数、像集基数与幂等元数，核验 `1282, 104` 及支撑交集律 | 计数 **`[1728, 1728, 576, 64]`**，像集 **`[64, 16, 4, 1]`**，幂等元 **`[1, 12, 48, 64]`**（共 `125`）；$1282^{\star 2}=1282,\; 104^{\star 2}=104,\; 104\star 1282 = \mathbf{42}$ |
| **9. 秩 `3` 旋子 `2730` 三阶循环与 `2709` 驻喉** | 在 $\mathcal{M}_{4096}$ 中求 `2730 = (42,42)` 的幂次、不动点与轨道，对比 `2709 = (42,21)` | **`2730 → 4053 → 1344`**（阶 `3`），驱动 **`0 → 42 → 21 → 0`** 并唯一固定 **`63`**；`2709` 唯一固定 **`42`**（`0 → 21 → 63 → 0`） |
| **10. 常值元 `42` 左吸收与 `2730 / 42` 非对易** | 检验 $42 \star H$（$\forall H \in \mathcal{M}_{4096}$），并对比反向槽位乘积 $2730 \star 42$ 与 $42 \star 2730$ | **`4096 / 4096` 满足 $42 \star H = 42$**；**$2730 \star 42 = 21 \neq 42 = 42 \star 2730$**（交换左右操作数给出不等乘积） |
:::

::: {.remark #rem-ch38-closed-4096-epistemic-boundary title="变换半群凯莱表示、克罗恩—罗兹半群机素分解、勃兰特群胚、存储程序与同像语言及量子操作坍缩的文献归属与四层认识论封账"}
本节对应原始命题总账 **[A217](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**（`TURN-226`）。以下逐项说明结论及其证据。

1. **零浮点精确有限位算术（`手工推导` / `NUM`）**：无结构映射基数 $64^{64} = 2^{384}$ 及可分映射基数 $(4^4)^3 = 2^{24}$ 对比三轴 $\mathbb{F}_4$-仿射基数 $16^3 = 64 \times 64 = 4096$、局部群胚 $\mathcal{G}_{4096}$ 的 `64` 枚对角投影 $65x$（含 $2730 \circ 2730 = 2730$ 与 $4074 \circ 2709 = 4053$）、全局幺半群 $\mathcal{M}_{4096} \cong (\mathbb{F}_4 \rtimes_{\odot_4} \mathbb{F}_4)^3$ 的复合闭合与单枚幺半群元上的双探针 `(0, 21)` 零幽灵重构（`4096 / 4096`）、唯一双侧幺元 $1344 = (21, 0)$、`64` 枚左零常值元上的左作用恒等式 $H \star x = T_H(x)$（`262,144 / 262,144`）、四级秩谱 `[1728, 1728, 576, 64]` 与幂等谱 `[1, 12, 48, 64]`（含 $104 \star 1282 = 42$）、`2730` 三阶旋子与 $2730 \star 42 = 21 \neq 42 = 42 \star 2730$（[@ex-ch38-closed-4096-monoid-ten-channel-audit]）、由非平凡单位群 $A_4^3$（下界 $\ge 1$）与向 $\mathbb{F}_4$ 上 `4` 枚常值重置元添入恒等映射构成 `5` 元非周期重置幺半群 $R_5$、经共轭作用构成 `60` 元半直积 $R_5 \rtimes A_4 \le R_5 \wr A_4$ 并由满同态 $(r,g) \mapsto r \circ g$ 映上 $\mathrm{End}_{\mathrm{aff}}(\mathbb{F}_4)$ 后取 $(R_5 \rtimes A_4)^3 \twoheadrightarrow \mathcal{M}_{4096}$（上界 $\le 1$）导出的单胞 $\mathcal{M}_{4096}$ 克罗恩—罗兹群复杂度 `1`，以及商表示 $\Phi_{\mathbb{C}} \colon \mathbb{C}[\mathcal{M}_{4096}] \twoheadrightarrow \mathcal{A}_{4096} := \operatorname{span}_{\mathbb{C}}\{\widehat{T}_H \colon H \in \mathcal{M}_{4096}\} \subset \operatorname{End}(\mathbb{C}^{64})$ 的维数 $13^3 = 2{,}197$（核维数 $4096 - 2197 = 1899$；单轴上各映射矩阵的列和都为 $1$，双传递的 $A_4$ 张成 $1+3^2=10$ 维，`4` 枚常值映射再添 $3$ 维，合为列和相等的全部 $4\times4$ 矩阵，即 $16-3=13$ 维；其中共轭转置后仍属该空间的恰是 $\mathbb{C}\oplus M_3(\mathbb{C})$，而该代数中的幺正元连同其逆都在代数内，三轴取张量积即得下述群）及沃尔什扇区分块对角幺正群 $\mathcal{A}_{4096} \cap \mathrm{U}(64) \cong \mathrm{U}(1) \times \mathrm{U}(3)^3 \times \mathrm{U}(9)^3 \times \mathrm{U}(27)$，均为精确有限代数事实；
2. **闭合 `4096` 状态变换与“数据 $\equiv$ 操作”本体综合（`MODEL`）**：五元组模型 $\mathfrak{M}_{4096\text{-}\star}$（[@def-ch38-closed-4096-homoiconic-monoid-model]）、将 $\star$ 左右槽位诠释为无外部解释器原胞宇宙中主动操作与被动数据的位置相对性、以及将四级秩阶梯 $r \in \{3,2,1,0\}$ 诠释为可逆幺正类演化与逐级选轴退相干测量坍缩的同体代数统一，均属本书 **`MODEL`** 本体综合层；
3. **外部群置换表示、变换半群、半群机圈积素分解、群胚、有限域、同像计算与量子操作文献归属（`文献结果`）**：有限群的忠实置换自映射表示归属 A. Cayley（"On the theory of groups, as depending on the symbolic equation $\theta^n = 1$", *Phil. Mag.* (4) **7**, 40–47, 1854；"Desiderata and suggestions: No. 1. The theory of groups", *Amer. J. Math.* **1**, 50–52, 1878），一般全变换幺半群与子变换半群的系统阐述见 A. H. Clifford 与 G. B. Preston（*The Algebraic Theory of Semigroups*, Vol. 1, AMS, 1961，第 1 章）；任意有限变换半群整除有限单群因子与非周期重置幺半群迭代圈积（即存在该迭代圈积的某个子半群可满同态映上原半群）的代数自动机素分解定理归属 K. Krohn 与 J. Rhodes（"Algebraic theory of machines. I. Prime decomposition theorem for finite semigroups and machines", *Trans. Amer. Math. Soc.* **116**, 450–464, 1965）；带部分首尾复合的群胚公理体系归属 H. Brandt（"Über eine Verallgemeinerung des Gruppenbegriffes", *Math. Ann.* **96**, 360–366, 1927）；素数幂伽罗瓦域 $\mathbb{F}_{p^n}$（含 $\mathbb{F}_4$）构造渊源归属 É. Galois（"Sur la théorie des nombres", *Bull. Sci. Math. Phys. Chim.* **13**, 428–435, 1830；重刊于 *J. Math. Pures Appl.* **11**, 398–407, 1846）及 R. Lidl 与 H. Niederreiter（*Finite Fields*, 2nd ed., Cambridge Univ. Press, 1997，第 2 章）的现代教材阐述；存储程序代码—数据共载与符号同像表示归属 J. von Neumann（*First Draft of a Report on the EDVAC*, 1945）与 J. McCarthy（"Recursive functions of symbolic expressions and their computation by machine, Part I", *Commun. ACM* **3**(4), 184–195, 1960）；选择性投影测量态更新及量子操作与崔—克劳斯 CPTP 刻画分别归属 G. Lüders（"Über die Zustandsänderung durch den Meßprozeß", *Ann. Phys.* (Leipzig) **443**［Ser. 6, **8**］, 322–328, 1950/1951）、M.-D. Choi（"Completely positive linear maps on complex matrices", *Linear Algebra Appl.* **10**(3), 285–290, 1975）与 K. Kraus（*States, Effects, and Operations*, Lecture Notes in Physics **190**, Springer, 1983）；
4. **有理幺半群代数内生振幅动力学、多尺度耦合幺半群重整化与克罗恩—罗兹热力学复杂度界（`OPEN`）**：虽然标准克劳斯—崔信道理论（`文献结果`，[§4.1](ch04-s01-pure-and-mixed-states.md)）已刻画 $\mathbb{C}^{64}$ 上的 CPTP 信道且商表示像 $\mathcal{A}_{4096} \subset \operatorname{End}(\mathbb{C}^{64})$ 的维数 $2{,}197$ 与幺正群 $\mathrm{U}(1)\times\mathrm{U}(3)^3\times\mathrm{U}(9)^3\times\mathrm{U}(27)$ 均已确定（`NUM`），但在有理幺半群代数 $\mathbb{Q}[\mathcal{M}_{4096}]$ 上构造内生零浮点有理振幅动力学、将多原胞耦合变换幺半群同 `1 : 2` 多尺度重整化相容衔接以恢复连续洛伦兹与规范极限、以及界定耦合辐射环中逐级降秩的热力学耗散下界均严格保持为 **`OPEN`**（[@prob-ch38-closed-4096-quantum-superposition-and-multi-cell-tensor]）。
:::

即使允许任意有理线性组合，逐轴仿射算子的有理像仍是真子代数。在同一个表示里，加入一个算子就能解除这一限制。

::: {.theorem #thm-ch38-affine-rational-quarter-turn lean="D5/S3/Quantum/Algebra/AffineWalsh/RationalExtension.rational_quarter_turn_extension" title="一个有理四分之一转动与仿射算子生成全矩阵代数"}
在 $\mathbb{Q}^{\mathbb{F}_4^3}$ 上令仿射算子按 $\widehat{T}_{a,b}e_x=e_{a\odot_4 x+b}$ 作用。它们生成的含幺有理代数是真子代数。任选三个因子均非常量的 Walsh 向量 $w_h$。算子 $R$ 将 $w_h$ 送到常量 Walsh 向量 $w_0$，将 $w_0$ 送到 $-w_h$，并固定其余 Walsh 向量。$R$ 是行列式为一的有理正交算子。把 $R$ 添入生成元后，得到整个 $M_{64}(\mathbb{Q})$。
:::

把目标指标写在前面，原 Walsh 像含有矩阵单位 $E_{s,t}$ 的充要条件是 $\operatorname{supp}(t)\subseteq\operatorname{supp}(s)$。用 Walsh 投影夹乘得到 $P_0RP_h=E_{0,h}$，其位置恰被支撑条件排除。由于 $h$ 具有满支撑，对任意一对指标都有 $E_{s,0}E_{0,h}E_{h,t}=E_{s,t}$。对这种转动，满支撑是必要的。如果 $w_h$ 有一轴的因子是常量，转动只作用于该轴为零支撑的 Walsh 坐标。因此原代数与新增转动都保持由该轴非零支撑的向量所张成的子空间，生成的代数仍是真子代数。一个新增算子的最小性只涉及固定表示中的有理线性组合与矩阵乘积。仿射置换算子与这个转动的乘积仍为实矩阵，其闭包也由实矩阵组成。$\mathrm{SU}(64)$ 含有非实矩阵。内生振幅演化律仍是独立问题。

同一计算基上的实群生成只使用可逆仿射算子。设 $G=\mathrm{Aff}(\mathbb{F}_4)^3$ 按前向置换作用。

::: {.theorem #thm-ch38-affine-real-rotation-density lean="D5/S3/Quantum/Algebra/AffineWalsh/DenseRealExtension.rational_rotation_affine_generates_dense" title="一个有理转动使仿射置换稠密生成实特殊正交群"}
存在 $R\in\mathrm{SO}(64,\mathbb Q)$，使 $\langle G,R\rangle$ 在逐项收敛的实矩阵拓扑下的闭包为 $\mathrm{SO}(64,\mathbb R)$。加入恒等算子时，闭包为实特殊正交群的真子群。
:::

可取 $R$ 在有序计算基平面 $(e_0,e_{21})$ 上的余弦为 $3/5$、正弦为 $4/5$，固定其余坐标。由 Niven 定理，转角与 $\pi$ 的比为无理数，因而转动的整数次幂在该圆周上稠密。对逐轴不同的 $x,y$，平移量 $x$ 和乘子 $y-x$ 把有序对 $(0,21)$ 送到 $(x,y)$。对任意两个不同的状态，每轴均可挑出与两者都不同的中间坐标，再在第一段平面上用四分之一转动共轭第二段转动。由此得到所有坐标平面的转动。平面转动逐列消元后，余下的正交块仍有行列式一，故这些转动生成整个实特殊正交群。该闭包由实矩阵组成。

::: {.theorem #thm-ch38-affine-complex-unitary-density lean="D5/S3/Quantum/Algebra/AffineWalsh/DenseComplexExtension.gaussian_rational_unitary_affine_generates_dense" title="一个高斯有理幺正矩阵使仿射置换稠密生成 SU(64)"}
存在元素属于 $\mathbb Q(i)$ 的 $U\in\mathrm{SU}(64)$，使 $\langle G,U\rangle$ 在逐项收敛的复矩阵拓扑下的闭包为 $\mathrm{SU}(64)$。加入恒等算子时，闭包为特殊幺正群的真子群。
:::

::: {.proof}
复群扩张可取对角相位 $D$，在坐标 $(0,0,1),(0,0,\omega)$ 分别取 $i,-i$，其余坐标取 $1$。矩阵 $U=RD$ 的元素为高斯有理数，行列式为一。由于 $R$ 与 $D$ 作用在互不相交的坐标上，$U^4=R^4$，而 $R^4$ 的整数次幂在原旋转圆周上稠密。因此 $G$ 与 $U$ 所生成的闭群含有 $R$、$D$ 和整个实特殊正交群。

对任意两个不同坐标 $a,b$，用行列式为一的带号置换共轭 $D$，把 $i$ 送到 $a$，把 $-i$ 送到第三个坐标。再用所得相位矩阵共轭 $(a,b)$ 平面内角度为 $t$ 的实旋转，得到对角元素为 $\cos t$、两个非对角元素均为 $-i\sin t$ 的二阶块。用平面内角度为 $\pi/4$ 的实旋转共轭此块，得到 $(a,b)$ 上的 $\operatorname{diag}(e^{it},e^{-it})$。固定一个公共支点，将这些反向相位相乘，可生成所有行列式为一的对角幺正矩阵。对任意特殊幺正矩阵，利用 Edelman 与 Jeong 的正交—对角—正交分解，把两侧正交因子的行列式符号通过对角符号矩阵吸收进中间因子。所得三个因子都属于该闭群，故闭群为 $\mathrm{SU}(64)$。[Edelman 与 Jeong，定理 4.1](https://doi.org/10.1137/21m1416035)

加入恒等算子后，生成的群元素仍为实矩阵。实矩阵在 $\mathrm{SU}(64)$ 中构成闭集，而 $D$ 有非实元素。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ch38-affine-walsh-image-dimension lean="D5/S3/Quantum/Algebra/AffineWalsh/ImageDimension.affineMonoidAlgebraHom_dimensions" title="仿射算子表示的像与核维数"}
在任意特征零域 $K$ 上，把每枚编码的仿射映射送到其计算基算子，并线性延拓至幺半群代数 $K[\mathcal{M}_{4096}]$。所得代数同态的像维数为 $2{,}197$，核维数为 $1{,}899$。
:::

::: {.proof}
在沃尔什坐标中，只有当输入的非零坐标都属于输出的非零坐标时，相应矩阵项才可以非零。像包含此条件允许的全部矩阵单位。单轴上，零输出允许一个输入，每个非零输出允许四个输入。三轴共有 $(1+3\cdot4)^3=2{,}197$ 个矩阵单位。由秩—零度定理，核维数为 $4{,}096-2{,}197=1{,}899$。[沃尔什支撑判据](lean:D5/S3/Quantum/Algebra/AffineWalsh/ImageDimension.mem_affineCoefficients_iff_walsh_support)
:::

在同一特征零域上，经沃尔什变换得到的单轴算子像是完整的 $1+3$ 分块下三角代数。在计算基中，三轴张量等价把右结合的纯张量送到三个算子的有序克罗内克积。[单轴代数](lean:D5/S3/Quantum/Algebra/AffineWalsh/AxisWalshAlgebra.axisForwardWalshImage_iff_lowerBlock) · [张量作用](lean:D5/S3/Quantum/Algebra/AffineWalsh/TensorFactors.affineTensorAlgebraEquiv_tmul)

::: {.theorem #thm-ch38-affine-walsh-unitary-factors lean="D5/S3/Quantum/Algebra/AffineWalsh/WalshUnitarySectors.affine_unitary_factorization" title="按沃尔什支撑分解幺正算子"}
在 64 个原胞状态上，复矩阵 $M$ 属于仿射算子像且满足 $M^\dagger M=I$，当且仅当它经过沃尔什变换并按零坐标模式重排后，等于一族扇区幺正矩阵拼成的分块对角矩阵。该矩阵族唯一。
:::

每个零沃尔什坐标为所在扇区提供一个指标，每个非零坐标提供三个指标。因此，仿射算子像中的幺正群同构于 $\mathrm{U}(1)\times\mathrm{U}(3)^3\times\mathrm{U}(9)^3\times\mathrm{U}(27)$。[扇区维数](lean:D5/S3/Quantum/Algebra/AffineWalsh/WalshUnitarySectors.walsh_sector_cardinality) · [幺正群同构](lean:D5/S3/Quantum/Algebra/AffineWalsh/WalshUnitarySectors.affineUnitarySectorMulEquiv)

::: {.problem #prob-ch38-closed-4096-quantum-superposition-and-multi-cell-tensor title="超越 2197 维商表示像的有理幺半群代数内生振幅动力学、多尺度耦合幺半群重整化与克罗恩—罗兹降秩热力学界（OPEN）"}
将单原胞闭合 `4096` 状态变换幺半群模型 $\mathfrak{M}_{4096\text{-}\star}$ 推向完整量子振幅叠加与多原胞耦合网络时，三项前沿课题严格保持开放（`OPEN`）：

1. **有理幺半群代数的内生振幅动力学**：将每枚 $H \in \mathcal{M}_{4096}$ 提升为逐轴分解的计算基算符 $\widehat{T}_H\lvert x\rangle := \lvert T_H(x)\rangle$，诱导出维数 $13^3 = 2{,}197 < 4{,}096$、核维数 `1,899` 的满射商表示 $\Phi_{\mathbb{C}} \colon \mathbb{C}[\mathcal{M}_{4096}] \twoheadrightarrow \mathcal{A}_{4096} := \operatorname{span}_{\mathbb{C}}\{\widehat{T}_H \colon H \in \mathcal{M}_{4096}\} \subset \operatorname{End}(\mathbb{C}^{64})$（例如 $\mathbb{C}[\mathcal{M}_{4096}]$ 中两道互异形式和 $\sum_{b=0}^{63}[b]$ 与 $\sum_{b=0}^{63}[1344+b]$ 均映为全 `1` 矩阵 $\lvert\mathbf{1}_{64}\rangle\langle\mathbf{1}_{64}\rvert$，表明双探针忠实性针对单枚幺半群元而非形式线性组合）；在单轴 `1 + 3` 沃尔什基下 $\mathcal{A}_{16}$ 恰为完整分块下三角矩阵代数，故尽管 $1349 = (21,5)$ 上的 $(\widehat{T}_{1344} + i\widehat{T}_{1349})/\sqrt{2}$ 等叠加已可纠缠双轴且有理表示投影对 $K_\pm = (\widehat{T}_{1344} \pm \widehat{T}_{1349})/2 \in \Phi_{\mathbb{C}}(\mathbb{Q}[\mathcal{M}_{4096}])$ 已满足 $K_+^\dagger K_+ + K_-^\dagger K_- = I_{64}$，$\mathcal{A}_{4096} = \mathcal{A}_{16}^{\otimes 3}$ 的分块对角幺正群已确定为 $\mathcal{A}_{4096} \cap \mathrm{U}(64) \cong \mathrm{U}(1) \times \mathrm{U}(3)^3 \times \mathrm{U}(9)^3 \times \mathrm{U}(27)$（`NUM`），且算符取自 $\mathcal{A}_{4096}$ 的 CPTP 信道亦已由标准克劳斯—崔理论（`文献结果`，[§4.1](ch04-s01-pure-and-mixed-states.md)）即 $\sum_j K_j^\dagger K_j = I_{64}$（等价于崔矩阵半正定、$\operatorname{Tr}_{\mathrm{out}}(C_{\mathcal{E}}) = I_{64}$ 且 $\operatorname{im}(C_{\mathcal{E}}) \subseteq \operatorname{vec}(\mathcal{A}_{4096})$，而 $\widehat{T}_{42}^\dagger\widehat{T}_{42} \neq I_{64}$、未归一化整系数表示矩阵族 $\Phi_{\mathbb{C}}(\mathbb{Z}[\mathcal{M}_{4096}])$ 在满足 $\sum_j K_j^\dagger K_j = I_{64}$ 时退化为单一带号置换）完备刻画；真正保持开放的是在不预设外源复浮点系数下于 $\mathbb{Q}[\mathcal{M}_{4096}]$ 上导出跨非对易观测基恢复连续复相位干涉与玻恩跃迁权重的无自由参数闭合动力学演化律；
2. **耦合多原胞同像幺半群的多尺度重整化相容性与连续规范／洛伦兹涌现**：在单原胞上，$\mathcal{M}_{4096}^\times = \mathrm{Aff}(\mathbb{F}_4)^3$ 是逐轴 $\mathbb{F}_4$-仿射群（可逆元 $1345 = (21,1)$ 将 $0 \mapsto 1$，仅有无平移的 $3^3 = 27$ 枚 $(\mathbb{F}_4^\times)^3$ 可逆元固定 $0$ 并呈 $\mathbb{F}_4$-线性），沿 $(\mathbb{F}_4^\times)^3 < \mathrm{Aff}(\mathbb{F}_4)^3 < \mathrm{Aff}(2,\mathbb{F}_2)^3 < \mathrm{Aff}(6,\mathbb{F}_2) = \mathrm{GL}(6,\mathbb{F}_2) \ltimes \mathbb{F}_2^6$ 嵌入（阶数 $27 < 1{,}728 < 24^3 = 13{,}824 < 64 \times 20{,}158{,}709{,}760 = 1{,}290{,}157{,}424{,}640$，外围含 $2^{42}$ 枚 $\mathbb{F}_2$-仿射自同态），而对于作用在固定 `48-bit` 八原胞基底状态空间 $X_8 = \{0,\dots,63\}^8 = \mathbb{F}_4^{24}$ 上的变换族（区别于[§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md)的 `96-bit` 八原胞双帧／算子寄存器载体 $8 \times 12 = 96\text{ bits}$，其中无耦合 $\mathcal{M}_{4096}^8 \subset \mathrm{End}_{\mathrm{set}}(X_8)$ 满足 $\lvert\mathcal{M}_{4096}^8\rvert = 2^{96}$），破缺晶格对称的有限耦合扩张已具显式初等构造（`NUM`：以固定邻边剪切共轭 $\mathcal{M}_{4096}^8$ 已给出 $\mathrm{End}_{\mathrm{set}}(X_8)$ 内零未用码的 $2^{96}$ 元耦合变换幺半群，添入单条邻胞 $\mathbb{F}_4$ 轴互换在允许未用码下以 `97 bits` 容纳 $X_8$ 上 $31\times 2^{92}$ 映射，添入单条相邻轴 $\mathbb{F}_4$ 剪切则给出真变换超幺半群 $\mathcal{M}_{4096}^8 \subsetneq \mathcal{S} \subseteq \mathrm{End}_{\mathrm{set}}(X_8)$ 的零未用码 $2^{98}$ 元闭合族——此乃保持原 $X_8$ 作用的真变换超幺半群 $\mathcal{M}_{4096}^8 \subsetneq \mathcal{S} \subseteq \mathrm{End}_{\mathrm{set}}(X_8)$ 之最小零未用码二幂基数，因 $X_8$ 上同步左乘 $\omega$ 仅固定全零常值映射故强制 $\lvert\mathcal{S}\rvert \equiv 1 \pmod 3$ 而排除 $X_8$ 上的 $2^{97}$，尽管改变或脱离原作用的抽象外部扩张如 $\mathcal{M}_{4096}^8 \times C_2$ 或 $\mathcal{M}_{4096}^8 \rtimes C_2$ 基数为 $2^{97}$）；真正保持开放的是在大尺度 $N^3$ 晶格上构造保持立方对称且同[§39.16](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md) `1 : 2` 多尺度重整化同态对易的多原胞耦合变换幺半群，并在 $N \to \infty$ 极限下恢复连续 $\mathrm{SO}(3,1)$ 洛伦兹各向同性与非阿贝尔规范动力学；

   <a id="ch38-fixed-eight-cell-couplings"></a>

   以四元域上的二十四条轴建立八原胞坐标模型。选取两条轴作剪切或输入互换，其余二十二条轴仍可独立作仿射更新。以相邻剪切共轭对角幺半群[保持其基数](lean:D5/S3/Quantum/Algebra/AffineWalsh/CoupledLaneGenerators.card_shearConjugate)为 $2^{96}$，同时[使一条轴的输出依赖另一条轴](lean:D5/S3/Quantum/Algebra/AffineWalsh/CoupledLaneGenerators.shearConjugate_has_cross_lane_map)。[添入互换所得闭包](lean:D5/S3/Quantum/Algebra/AffineWalsh/CoupledLaneGenerators.ncard_exchange_closure)含 $31\cdot2^{92}$ 个映射，[添入剪切所得闭包](lean:D5/S3/Quantum/Algebra/AffineWalsh/CoupledLaneGenerators.card_shear_closure)含 $2^{98}$ 个。两类互换正规形恰在所选两轴的输出都为常值时重合。

   同一载体上，任何包含全部逐轴仿射映射的变换幺半群的[基数模三余一](lean:D5/S3/Quantum/Algebra/AffineWalsh/CouplingCongruence.card_mod_three_of_affine_supermonoid)。以四元域的非恒等单位元对全部轴作倍乘，再左复合，只固定全零常值映射，其余轨道的长度均为三。因此，该载体上任何包含全部逐轴仿射映射的变换幺半群都不可能有 $2^{97}$ 个元素。要将结论用于原有的 48 位编码，需用同一坐标对应核对其中的仿射更新和两种新增生成元。

3. **多原胞非可分扩张的克罗恩—罗兹群复杂度深度与降秩阶梯 $r = 3 \to 2 \to 1 \to 0$ 的热力学耗散界**：单原胞可分核 $\mathcal{M}_{4096}$ 由相等的上下界得到[克罗恩—罗兹群复杂度为一](#sec-ch38-58-1-2)，但刻画耦合晶格上非可分多原胞纠缠扩张半群的圈积群层数深度，并针对给定输入先验分布（均匀先验下对应 `2`、`4` 或 `6` 香农比特容量缩减，与[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)一致）定量绑定支撑交集降秩在耦合辐射环中的最小兰道尔熵产下界，仍是待解的代数热力学问题。
:::

对于存在占据读出，[线性分类定理](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md#thm-ch39-existential-octant-linear-descent) 排除了在同一输出块内混合多个输入卦限的二元线性下降。投影塔使用全称占据读出。[其线性分类](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md#thm-ch39-full-octant-linear-descent) 允许像不包含全满块的输出行发生混合，能够达到全满块的行必须是固定全满块的可逆复制。[立方等变分类](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md#thm-ch39-cubic-linear-octant-maps) 进一步表明，在单枚 64 体素砖上，卦限 Hamming 半径一、与全部保定向旋转对易的二元线性下降只允许恒零与恒等两种粗粒映射。[精确非线性局部性定理](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md#thm-ch39-nonlinear-octant-voxel-radius) 给出单砖任意状态下全称占据闭邻域或运算的精确对易实现，且证明体素 Manhattan 半径四为最小值。多砖耦合动力学与连续极限问题仍开放。

---

至此，我们在单枚 `12-bit` 字上完整铸就了将 `64` 枚状态自身收为秩 `0` 常值理想 $\mathcal{I}_0$ 的 `64 × 64 = 4096` 元闭合变换幺半群 $\mathcal{M}_{4096}$：**在模型层无需任何场外时钟与外部解释器，一般变换复合 $H_2 \star H_1$ 在 $\mathcal{M}_{4096}$ 内全域闭合，而对任意基底态 $x \in \mathcal{I}_0 = \{0,\dots,63\}$，站在 $\star$ 右侧即是待塑的数据、站在 $\star$ 左侧的 $H \in \mathcal{M}_{4096}$ 即是施为的操作，基底求值本身就是左乘复合（$H \star x = T_H(x)$），可逆旋进（秩 `3`）与降秩坍缩（秩 `2, 1, 0`）同居一炉**。既然这座 `4096` 代数已具备自身闭合的操作复合，并可通过 `42` 喉口衔接带载荷余归纳按需展开流，那么人类沿用至今的传统数学大厦——逻辑与集合、算术与数论、实数分析、几何与代数拓扑以及微积分——能否直接在这套纯二进制闭合代数上重构？下一节（**[§38.59 用闭合 4096 与 42 喉口余归纳重构传统数学五大支柱](ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)**）将为第三十八章完成这一数学地基的收官答卷！

<a id="closed-4096-star-full-lab"></a>

::: {.viz src="closed-4096-transformation-monoid-homoiconicity-sandbox" height="620"}
完整交互实验室 `OMEGA//CLOSED-4096-STAR`（`NUM` / `MODEL` / `OPEN`）：自由探索 $H_2 \star H_1$ 闭合复合与左右角色互换、双探针 $(0, 21)$ 零幽灵编码还原、求值即复合 $H \star x = T_H(x)$、四级秩像集金字塔 $[1728, 1728, 576, 64]$ 以及 $2730$ 与 $42$ 在全局 $\star$ 与局部 $\circ$ 下的双面行为。
:::
