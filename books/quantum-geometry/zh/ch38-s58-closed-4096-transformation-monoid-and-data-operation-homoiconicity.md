# 38.58 64 × 64 = 4096 闭合状态变换代数与“即是数据、又是操作”同像同一律（MODEL）：局部转移群胚对比三维 𝔽₄ 仿射变换幺半群、双探针 (0, 21) 零幽灵忠实重构、求值即复合 H ⋆ x = T_H(x) 与 (3 + 1)³ × 64 四级秩谱 {#sec-ch38-closed-4096-transformation-monoid-and-data-operation-homoiconicity}

> “我能否这样理解，64*64 可以对应 4096 种状态变换，然后这些状态变换是闭合的，即是数据，又是操作？”

把十二位字 $101010\,101010$ 从中间分开，两半都读作 $42$。若前半记终点、后半记起点，这支箭头从 $42$ 出发，绕回 $42$。换一种读法，让前半指定乘子、后半指定平移，同一串位却把 $42$ 送到了哪里？

::: {.film src="one-word-two-roles"}
粉色键把屏幕上的数改写为 $42$，蓝色键让它沿 $0\to42\to21\to0$ 走一步。从 $21$ 开始，两个键各按一次。先按哪个键，最后会显示 $42$？
:::

在[§38.52](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md)、[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)与[§38.57](ch38-s57-foveated-information-inflation-attention-choice-experience-and-observer-is-time.md)中，我们已经把 `6-bit` 双帧原胞 $\{0,\dots,63\}$（$2^6 = 64$）与双层嵌套 `12-bit` 开关盒 $\{0,\dots,4095\}$（$64 \times 64 = 4096$）还原为纯二值几何齿轮、二阶可逆蛙跳电路以及“观察者 $\equiv$ 时间本身”的中央凹按需变焦，并在[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md)中展示了无指针寄存器上的同像语法树。把这些结构放在一起看，读者自然会提出一道直指计算与物理底座的追问：**一个 `64` 元集合到自身的任意无结构映射明明有 $64^{64} = 2^{384}$ 种（需 `384 bits` 才能穷举真值表），究竟凭什么几何与代数约束，原胞宇宙恰好从这浩瀚函数海中筛出 `64 × 64 = 4096` 种状态变换，令它们在单枚 `12-bit` 字内自身对复合严格闭合，并且在无需任何外部解释器的前提下同时充当被动数据与主动操作？**

围绕[附录 A.3 原始命题总账 **A217**（`TURN-226`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)的这一命题，本节严格区分零浮点精确有限位算术（`手工推导` / `NUM`）、状态—算子同像本体综合（`MODEL`）、外部变换半群与量子操作文献（`文献结果`）及未解复叠加与多胞张量前沿（`OPEN`），确立三项核心结论：**第一，单枚 `12-bit` 字 $\{0,\dots,4095\}$ 之所以隔离出 `64 × 64 = 4096` 而非 $64^{64} = 2^{384}$（乃至仅靠三轴独立性仍允许的 $(4^4)^3 = 2^{24}$ 种可分映射），源于局部双端点跃迁相干与全局“三轴独立 $+$ 逐轴 $\mathbb{F}_4$-仿射线性”模型选择在同一载体上的双重代数闭合——在局部单步箭头视角下，$H = 64y + x$ 编码有向跃迁 $(y \leftarrow x)$（对应外积算符基元 $E_{yx} = \lvert y\rangle\langle x\rvert$），构成含 `64` 枚代数对称对角局部恒等投影 $(x \leftarrow x) = 65x$（在 `MODEL` 层择定虫洞喉口自环 `2730 = (42 ← 42)` 为锚）的首尾部分复合转移群胚 $\mathcal{G}_{4096}$；在全局状态空间变换视角下，$H = 64a + b = (a,b)$ 拆为三轴四元域 $\mathbb{F}_4$ 乘子 $a \in \mathbb{F}_4^3$ 与三轴异或平移 $b \in \mathbb{F}_4^3$，以每轴 $4 \times 4 = 16$ 种 $\mathbb{F}_4$-仿射自同态张成 $16^3 = 64 \times 64 = 4096$ 种无跨轴进位映射 $T_{(a,b)}(x) := (a \odot_4 x) \oplus b$，在全定义复合律 $(a_2,b_2) \star (a_1,b_1) := (a_2 \odot_4 a_1,\; (a_2 \odot_4 b_1) \oplus b_2)$ 下构成有限非阿贝尔变换幺半群 $\mathcal{M}_{4096} \cong (\mathbb{F}_4 \rtimes_{\odot_4} \mathbb{F}_4)^3$，凭双探针 $(0, 21)$ 达成 `4096 / 4096` 零幽灵忠实重构、在全部 $4096^3$ 组三元组上严格结合并以 `1344 = (21, 0) = 0x540` 为唯一双侧幺元（`NUM` + `MODEL`）；第二，基底 `6-bit` 状态 $x \in \{0,\dots,63\}$ 经 $\iota_{\mathrm{data}}(x) = (0, x) = x$ 内嵌为极小双侧理想 $\mathcal{I}_0 = \{0,\dots,63\}$ 中的 `64` 枚左零幂等元（对一切 $Y$ 恒有 $x \star Y = x$ 且 $x \star x = x$），令全部 $4096 \times 64 = \mathbf{262{,}144}$ 组配对恒满足 $H \star x = T_H(x) \in \{0,\dots,63\}$（`NUM`），在本书 `MODEL` 层诠释为零外部解释器的“求值即复合”与位置角色相对性（左槽操作、右槽数据，如 `2730 ⋆ 42 = 21` 对比 `42 ⋆ 2730 = 42`）；第三，三轴活跃支撑秩 $r(H) \in \{0,1,2,3\}$ 服从精确支撑交集律 $r(H_2 \star H_1) = \lvert\operatorname{supp}(a_2)\cap\operatorname{supp}(a_1)\rvert$，将 $\mathcal{M}_{4096}$ 按 `(3 + 1)³ × 64 = 1728 + 1728 + 576 + 64 = 4096`（其 `125 = (1+4)³` 枚幂等投影按秩分布为 `[1, 12, 48, 64]`）分层为 `1728` 枚可逆双射群元（含三阶旋子 `2730` 与喉旋转 `2709`）、`1728` 枚单轴塌缩平面像仿射映射（含 `12` 枚幂等面投影如 `1282`）、`576` 枚双轴塌缩轴向像仿射映射（含 `48` 枚幂等轴投影如 `104`，正交坍缩 `104 ⋆ 1282 = 42`）与 `64` 枚全塌缩常值原子（以左吸收喉核 `42` 为锚），在同一闭合有限代数内配齐可逆双射与逐轴降秩映射（`NUM`，其量子演化—重置坍缩统一读法属 `MODEL`）！**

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

**两枚探针能迫使出这个幺半群吗？** 称一对点*处处定元*：幺半群里每个元素由它在这两点的取值唯一确定，而且每一对取值都出现。在 $\mathcal{M}_{4096}$ 里，处处定元的有序点对恰好是三个坐标全不相同的 `1728` 对，$(0,21)$ 是其中之一。反过来（`手工推导`）：`{0,…,63}` 上的变换幺半群若三轴独立（每个输出坐标只依赖同一条轴的输入坐标），并且三个坐标全不相同的点对都处处定元，它就是 $\mathcal{M}_{4096}$。两个条件缺一不可：$\mathrm{Aff}(\mathbb{F}_{64})$ 与一个跨轴读数的 `4096` 元幺半群满足第二个条件而不三轴独立；$\mathrm{Aff}(\mathbb{Z}/4)^3$ 三轴独立，$(0,21)$ 处处定元，$(0,42)$ 却不是。不要求三轴独立、只要求处处定元的点对恰好是那 `1728` 对时，共有 `529` 个幺半群，分成 `28` 个共轭类（穷举，`NUM`）；它们的可逆元都是 $A_4^3$，都含全部 `64` 个常值映射，其中正则的只有 $\mathcal{M}_{4096}$（`手工推导`，穷举印证）。所以逐轴 $\mathbb{F}_4$ 仿射不是另加的假设，它由三轴独立与两枚探针处处定元推出；三轴独立本身则不能由两枚探针推出。推导见[证明说明](https://github.com/the-omega-institute/trureturing-experiments/blob/81661bc9a111441c60cb4f1b0cb861880fbc6336/experiments/quantum-geometry/two-probe-monoid.md)，穷举见[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/81661bc9a111441c60cb4f1b0cb861880fbc6336/experiments/quantum-geometry/replay/two-probe-monoid-certificate.py)。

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

例如，对所有 $y$ 都有 $42\star y=42$。[全称 $K$ 律](ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md#ch38-total-application-k-law)要求同一个 $K$ 将每个 $x$ 送到值为 $x$ 的左吸收元，其中 $x$ 也可取单位元 $1344$。

<a id="ch38-fixed-term-multiplier-invariant"></a>

**[固定表达式保持高半字相等](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineTerm.scale_congr)。** 固定一棵有限表达式树，叶子可用任意固定字和变量，内部节点可用 $\star$ 与整字异或。比较给同一组变量赋仿射字的两次赋值，假设每个变量在两次赋值里的高半字都相同。常量当然相同。在复合节点，高半字是两个子项高半字的逐轴积。在异或节点，高半字是两者的逐位异或。逐节点归纳可得两次输出的高半字相同。普通输入 $D(x)=(0,x)$ 的高半字总是相同。[两码推论](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineTerm.no_reset_identity_selection)指出，同一表达式不能把普通字 $0$、$21$ 分别变成清零字 $0$、恒等字 $1344$，后两者的高半字分别为 $0$、$21$。

<a id="ch38-affine-low-half-normal-forms"></a>

[低半字在复合语法中的分类](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineTermShift.comp_only_shift_iff)。只用 $\star$ 时，给定 $n$ 个数据输入，低半字恰为常量 $b$ 或 $b\oplus(a\odot_4 x_i)$；三个轴共用同一个变量索引 $i$。复合 $g\star f$ 的低半字为 $a_g\odot_4 b_f\oplus b_g$。若左子项 $g$ 含普通变量，则 $a_g=0$，只留下 $g$ 的低半字；若 $g$ 无变量，便只对 $f$ 的低半字作固定仿射变换。反过来，$D(b)$ 与 $(a,b)\star D(x_i)$ 实现这两种形式。[允许整字异或后](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineTermShift.xor_shift_iff)，低半字恰为 $b\oplus\bigoplus_{i=1}^{n}(a_i\odot_4 x_i)$，复合和异或分别保持这一形式，且可将各项 $(a_i,0)\star D(x_i)$ 与 $D(b)$ 异或实现。空输入只给常量；异或可使同一变量出现两次后抵消，也可使两个不同变量同时影响输出。在 $\{0,21\}^2$ 上，任何这样的仿射和的四角值异或为 $0$，而普通字 NAND 的四角值异或为 $21$。[两种语法都不能实现普通字 NAND](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineTermShift.no_data_nand)。

对比传统冯·诺依曼存储程序架构（[§38.47](ch38-s47-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis.md)，虽在同一存储器中以无差别位字共载指令与数据，执行时仍须经取指—译码—算术逻辑单元外部控制通路，而非对任意两字直接施以单一闭合代数乘法），乃至对比麦卡锡递归符号表求值器模型（[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md)，虽以同构成对链表统一表达程序形式与数据，求值仍由外部递归求值规范分派），式（38.58.4）在全部 $4096 \times 64 = 262{,}144$ 组配对上证明：**在 $\mathcal{M}_{4096}$ 中，“拿操作 $H$ 对数据 $x$ 求值”与“把两枚变换 $H$ 和 $x$ 做代数复合”，字面上就是同一个闭合二元运算 $\star$**（把 $x$ 认作常值映射 $(0,x)$，即 [@thm-ch38-affine-evaluation-as-composition]，`LEAN ✓`；全部配对逐对核对属 `NUM`）！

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

<a id="ch38-halfword-selector"></a>

若额外允许交换两半 $R(a,b)=(b,a)$，同一表达式 $R(D(c))$ 在 $c=0,21$ 时分别给出 $0,1344$。对任意两字 $A,B$，[整字选择式](lean:D5/S3/Quantum/Algebra/AffineWalsh/HalfwordControl.select_logicWord) $A\oplus(R(D(c))\star(A\oplus B))$ 在两种控制码下分别返回 $A,B$。取 $A=42$、$B=2730$，再将选出的字作用于普通字 $42$，依次得到 $42,21$。[普通字 NAND](lean:D5/S3/Quantum/Algebra/AffineWalsh/HalfwordControl.nand_logicWord)可写成 $D(21)\oplus(R(D(c))\star D(y))$，在 $(c,y)=(0,0),(0,21),(21,0),(21,21)$ 上分别得到 $21,21,21,0$。交换只搬动同一轴的两份分量；在 $\star$、整字异或和 $R$ 下，一条轴的输出只依赖输入的同一轴。

[整字编码的异或等式](lean:D5/S3/Quantum/Algebra/AffineWalsh/PackedWordXor.affineCode_wordXor)把逐坐标加法与两个完整码的逐位异或对应起来。交换两次恢复原字。若省去交换，取 $c=21$、$A=42$、$B=2730$，该式输出 $63$，与应选出的 $2730$ 不同。若颠倒复合次序，取 $c=0$、$A=0$、$B=21$，输出 $21$，而原式输出 $0$。同值分支 $A=B$ 时，异或差为 $0$，原式在两个合法控制码上都返回该字。若将控制码改为 $c=1$，取 $A=0$、$B=21$，原式返回第三个码 $1$。

<a id="ch38-minimal-affine-control-bases"></a>

这里在给定三种原语中按包含关系比较极小集合。下述各目标的极小集合均唯一，因此也有最少的原语数。在 $\{\star,\oplus,R\}$ 的子集中，两种常量约定下，产生指定控制码的唯一包含极小集合均为 $\{R\}$。单独把 $R$ 作用在输入字上，就把 0 和 21 变为 0 和 1344。去掉 $R$ 后，项的求值[与固定仿射项的求值相同](lean:D5/S3/Quantum/Algebra/AffineWalsh/NoExchangeControl.eval_ontoAffineTerm)，因此即使允许任意固定字，[乘子障碍](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineTerm.no_reset_identity_selection)也排除这种转换。若允许所有固定字，NAND 与全字选择的唯一包含极小集合都是 $\{\star,R\}$。例如，取固定字 $U=(21,21)=1365$，令 $T(D(x))=R(U\star R(D(x)))=(21,x)$，便有 $T(D(x))\star D(y)=D(x\oplus y)$。用 $\star D(0)$ 读取低半字，用交换再读取高半字，分别相加后用 $T(D(b))\star R(D(a))=(a,b)$ 重装，即可[合成整字异或](lean:D5/S3/Quantum/Algebra/AffineWalsh/XorFromComposition.xorTerm_eval)。[递归替换每个异或节点](lean:D5/S3/Quantum/Algebra/AffineWalsh/XorFromComposition.eliminating_xor)保持任意赋值的结果，因此选择与 NAND 都可只用复合和交换。删去 $R$ 时，高半字不变量排除[全字选择](lean:D5/S3/Quantum/Algebra/AffineWalsh/NoExchangeControl.select_unrepresentable)，低半字仿射形式排除 [NAND](lean:D5/S3/Quantum/Algebra/AffineWalsh/NoExchangeControl.nand_unrepresentable)。删去 $\star$ 时，余下操作保持[异或平行四边形等式](lean:D5/S3/Quantum/Algebra/AffineWalsh/NoCompositionControl.eval_rectangle)，因而[排除 NAND](lean:D5/S3/Quantum/Algebra/AffineWalsh/NoCompositionControl.nand_unrepresentable)。若[全字选择](lean:D5/S3/Quantum/Algebra/AffineWalsh/NoCompositionControl.select_unrepresentable)成立，在 $D(21)$ 和 $D(21)\oplus D(y)$ 之间选取也会给出 NAND。

只给常量 $0,21$ 并删去异或时，把变量也限制在 $0,21$ 两码上作反例。在这个输入切片上，每轴的两分量只会在 $(0,0),(0,1),(1,0)$ 三态中变化。按 $(0,0)$ 低于其余两态、其余两态不可比的偏序，$\star$ 对两输入单调，$R$ 也单调，故所有固定项单调。[NAND](lean:D5/S3/Quantum/Algebra/AffineWalsh/RestrictedControl.nand_unrepresentable) 在一输入固定为 $21$ 时随另一输入从 $0$ 到 $21$ 反而从 $21$ 降到 $0$；在 [$21$ 与 $0$ 间的受控选择](lean:D5/S3/Quantum/Algebra/AffineWalsh/RestrictedControl.select_unrepresentable)也有同样的下降。能在任意两字之间选择的式子也必须通过这对固定分支的检验。因此这组常量下 NAND 与全字选择的极小集合都是 $\{\star,\oplus,R\}$。上述结论固定编码和候选原语，跨轴传递还需另加能力。[换轴例](#ch38-word-axis-locality)说明哪种新增运算会打破逐轴局部性。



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

<a id="ch38-word-axis-locality"></a>

**[交换两半保持逐轴局部性](lean:D5/S3/Quantum/Algebra/AffineWalsh/AxisTermLocality.eval_axis_congr)。** 对同一固定项的两组赋值，假设每个变量在第 $i$ 轴上的两分量相同。固定常量在该轴上自然相同。复合、异或和半字交换只用对应的输入分量计算第 $i$ 轴，因此两次输出在该轴上相同。[交换第 0、1 轴](lean:D5/S3/Quantum/Algebra/AffineWalsh/AxisTermLocality.exchange_not_represented)会打破此不变量。输入字码 `0`、`4` 在第 0 轴上的分量对相同，交换后字码 `0`、`1` 在该轴上有别。[八原胞耦合](#ch38-original-eight-cell-transport)作用在另一个含八个原胞的载体上。

::: {.theorem #thm-ch38-axis-term-completeness title="固定字项的逐轴完备性" lean="D5/S3/Quantum/Algebra/AffineWalsh/AxisTermCompleteness.representable_iff_axis_local"}
把字空间写成 $W=(\mathbb F_4^2)^3$，每轴的两个分量分别来自高、低半字。令 $n\ge 0$，$f:W^n\to W$。允许任意固定字常量时，存在一个只用全局复合 $\star$ 与换半 $R$ 的固定项，在所有赋值上给出 $f$，当且仅当 $f$ 逐轴局部。也就是说，对每条轴，只要两组赋值的每个变量在该轴的分量对相同，两次输出在该轴的分量对就相同。
:::

::: proof
必要性由固定项保持同轴相等得到。逆向时，每条轴各有一张从 $n$ 个分量对到一个分量对的有限表。普通字 $D(x)=(0,x)$ 满足 $R(D(x))\star D(y)=D(xy)$，其中乘法逐轴进行。用 $1+(x+a)^3$ 在 $\mathbb F_4$ 上挑出数位 $a$，相乘便可挑出一行局部输入。给每行乘上该轴所需的输出数位，再将各行相加。分别合成两个半字并装回完整字，最后用复合和换半消去构造中的异或。各轴可以命中不同的行。$n=0$ 时局部输入只有空元组，所得函数就是常值。 完整证明由 Lean 内核检查。
:::

<a id="ch38-axes-routing-deletions"></a>

**整字项的三种操作各有用途。** 允许全部固定字常量。考虑由二元复合 $\star$、半字交换 $R$ 和循环 $P(x_0,x_1,x_2)=(x_2,x_0,x_1)$ 组成的固定项。$P$ 同时作用于两半，可以重复使用。

- [删去复合](lean:D5/S3/Quantum/Algebra/AffineWalsh/AxisRoutingTerm.xor_not_represented_without_comp)，余下的内部节点都是一元操作。项最多依赖一个变量。零字和字码 $1$ 可分别放在任一输入上，说明二元整字 XOR 需要两个输入。
- [删去半字交换](lean:D5/S3/Quantum/Algebra/AffineWalsh/AxisRoutingTerm.swap_not_represented_without_swap)，复合与 $P$ 都保持高半字相等。原码 $0$ 与 $1$ 的高半相同，交换两半后高半不同。
- [删去三循环](lean:D5/S3/Quantum/Algebra/AffineWalsh/AxisRoutingTerm.cycle_not_represented_without_route)，各轴只能看到本轴。原码 $0$ 与 $16$ 的输入轴 $0$ 相同，$P$ 将原轴 $2$ 送到输出轴 $0$，两者因而可区分。
- [用交换两半各自的轴 $0$ 与轴 $1$ 的 $T_{01}$ 代替三循环](lean:D5/S3/Quantum/Algebra/AffineWalsh/AxisRoutingTerm.cycle_not_represented_with_first_two_exchange)，轴 $2$ 仍然隔离。原码 $0$ 与 $4$ 的输入轴 $2$ 相同，$P$ 将原轴 $1$ 送到输出轴 $2$，两者因而可区分。

::: {.theorem #thm-ch38-axis-routing-completeness title="三轴循环下的任意有限元整字函数完备性" lean="D5/S3/Quantum/Algebra/AffineWalsh/AxisRoutingCompleteness.representable_with_cycle"}
令字空间为 $W=(\mathbb F_4^2)^3$，$P(x_0,x_1,x_2)=(x_2,x_0,x_1)$ 作用于两半各自的轴。对任意有限 $n\ge 0$ 与任意函数 $f:W^n\to W$，允许任意固定字常量时，存在一个由 $\star$、$R$ 与 $P$ 构成的固定有限项，对每组输入都恰好计算 $f$。
:::

::: proof
将第 $j$ 个输入 $u_j$ 展成 $P^r(u_j)$（$r=0,1,2$），共有 $3n$ 个临时输入。对输出轴 $k$，记临时赋值为 $v$，令 $D_k(v)_j$ 的第 $i$ 个轴对取自 $v_{k-i,j}$ 的第 $k$ 个轴对，轴编号模 $3$。这样 $D_k$ 只读取本轴，且对真实展开输入 $v_{r,j}=P^r(u_j)$ 有 $D_k(v)=u$。定义扩充函数的第 $k$ 个轴对为 $f(D_k(v))$ 的第 $k$ 个轴对。它在整个扩充输入域上逐轴局部，故由 [逐轴完备性](#thm-ch38-axis-term-completeness) 有一个仅含 $\star$、$R$ 和固定常量的项。把其每个临时变量替换为相应的 $P^r(u_j)$ 即得所需的项。$n=0$ 时输入族为空，任意输出字由一个固定常量给出。完整证明由 Lean 内核检查。
:::

结合上述三项删除反例，$\{\star,R,P\}$ 是任意固定字常量下的极小完备原语集。这里的完备性针对有限元固定字函数。字带增长、执行调度和通用机的实现由 §38.59 另行讨论。

::: {.theorem #thm-ch38-exchange-only-routing title="交换前两轴恰好给出两个依赖块" lean="D5/S3/Quantum/Algebra/AffineWalsh/AxisRoutingCompleteness.representable_iff_exchange_local"}
对任意有限 $n\ge 0$，函数 $f:W^n\to W$ 能由一个使用任意固定字常量、$\star$、$R$ 和可重复的 $T_{01}$ 的固定项计算，当且仅当每个输出轴对只依赖同一块中的输入轴对。两块分别是 $\{0,1\}$ 和 $\{2\}$。例如，两组输入逐字在轴 0 和轴 1 上相同，即使在轴 2 上有差别，两组输出的轴 0 和轴 1 也必定相同。
:::

::: proof
复合和半字交换在各轴内进行。$T_{01}$ 保持两个块，因此块内相等经过项中的每步操作都能保持。反过来，取 $u_j$ 与 $T_{01}(u_j)$ 共 $2n$ 个临时输入。每个输出轴从本轴便能读到同块的全部轴对。用这些读数求出该轴的输出，并给块外各轴补上任意固定值。块内依赖保证所补的值不影响输出。逐轴完备性给出临时输入上的项，把每个临时变量换成原字或交换后的字即可。$n=0$ 时只需一个固定字常量。完整证明由 Lean 内核检查。
:::

两块判据允许在固定项里重复交换。六态机的两字指令表给出一个例子，可以确定整个双输出电路最少需要多少个交换门。输入是一枚状态字和一枚记号字，保留原码。令 $q=0,\ldots,5$、$s=0,\ldots,3$，四个记号依次为空白、位 0、位 1 和分隔符。每行同时比较下一状态和操作的两个完整字，停机行 $(5,0)$ 的输出为 $(0,13)$。

::: {.theorem #thm-ch38-bi-tag-axis-match title="原码逐轴电路最多命中八行" lean="D5/S3/Quantum/Algebra/AffineWalsh/BiTagAxisMatch.score_le_eight"}
固定任意 12 位字常量，只用复合 $\star$、整字异或和半字交换 $R$，两个输出项在上述 24 行中至多同时命中 8 行。允许无环电路共享中间结果，因为可从每个输出沿门连接展开为一个固定项。
:::

::: proof
[一个固定构造恰好命中八行](lean:D5/S3/Quantum/Algebra/AffineWalsh/BiTagAxisMatch.exists_score_eq_eight)，分别是 $(0,3)$、$(1,1)$、$(1,2)$、$(1,3)$、$(3,1)$、$(3,2)$、$(3,3)$ 和 $(4,1)$。上界先按 $q<4$ 和 $q\ge 4$ 分组。电路在每组的轴 1 上只给出一对固定输出数字。若 $q<4$ 组取的数字对不是 $(0,2)$，原表在该组至多留下五行，$q\ge 4$ 组至多留下三行。若第一组取 $(0,2)$，第二组任选数字对，两组留下的行也至多含八个不同的轴 0 输入键 $(q\bmod 4,s)$。同键的两行要求不同的轴 0 输出，最多命中一行。构造在轴 0 上用四元域指示式 $1+(x+a)^3$ 选出八个不同的键。整字异或可用[复合与交换](lean:D5/S3/Quantum/Algebra/AffineWalsh/XorFromComposition.eliminating_xor)实现，所以上界和见证也适用于只给 $\star$、$R$ 与任意固定字常量的情形。 完整证明由 Lean 内核检查。
:::

让两个输出共享一次 $T_{01}$，交换两个半字各自的轴 0 与轴 1。[原码电路的两字输出](lean:D5/S3/Quantum/Algebra/AffineWalsh/OneExchangeController.controlWords_eq_table)在全部 24 行与原表相同。一次交换的输入等于 $R(q)\oplus s$。[复合与换半](lean:D5/S3/Quantum/Algebra/AffineWalsh/OneExchangeController.routed_eq)直接实现这一步异或。交换后，两个轴各可恢复状态的两个四元数字和记号，然后用固定四元域多项式求值。两个输出共享这次交换。

[无跨轴门时两个输出各自都不可能逐行全同](lean:D5/S3/Quantum/Algebra/AffineWalsh/OneExchangeController.no_local_output)。$(0,0)$ 与 $(4,0)$ 在输入轴 0 上相同，下一状态字分别为 0 和 2。$(0,0)$ 与 $(0,3)$ 在输入轴 1 上相同，操作字分别为 7 和 8，在轴 1 上的低半数字分别为 1 和 2。交换门的总数最少为一，构造中的两个输出共用该门。

<a id="ch38-reference-controller-compositions"></a>

**同一个固定表至少需要两次复合。** [两个完整出口的复合下界](lean:D5/S3/Quantum/Algebra/AffineWalsh/ReferenceControllerStarBound.result)允许有向无环电路共享结点。输入是状态字和扫描字，其余结点是固定全字常量、换半、固定整轴置换或二元复合。原码同一三行 $(0,0),(0,3),(4,0)$ 分别给出 $(0,7),(1,8),(2,5)$，自然同轴码给出 $(0,67),(1,128),(2,65)$。在这三行中，从 $(0,0)$ 出发只改扫描或只改状态，两种改变都影响两个完整出口。若全图没有复合，每个出口至多依赖一个输入。若全图只有一个复合结点，两出口都须经该结点，之后的换半和整轴置换均保持并反映整字零。因此两出口在同一行必须同时为零或同时非零。$(0,0)$ 的下一状态为零而操作字非零，排除了这个情形。界按共享图中不同的复合结点计数。若只读某个轴，非零整字也可能投影为零，因而不能沿用这一步。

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
| **秩 `2`（双轴活跃单轴塌缩）** | `27 × 64 = 1728`（含 `12` 幂等投影） | `64 → 16`（`4 : 1` 平面像） | 平面像仿射层（双轴双射配单轴零乘子锁至平移 $b_i$，含 `12` 幂等元；`MODEL`：单轴重置截面） | 幂等面投影 `1282 = (20, 2)`（将 $x$ 轴锁于 $b_x=2$，$1282^{\star 2} = 1282$；对比非幂等 $1286^{\star 2} = 1282 \neq 1286$） |
| **秩 `1`（单轴活跃双轴塌缩）** | `9 × 64 = 576`（含 `48` 幂等投影） | `64 → 4`（`16 : 1` 轴向像） | 轴向像仿射层（单轴双射配双轴零乘子锁至平移 $b_i$，含 `48` 幂等元；`MODEL`：双轴重置波导） | 幂等轴投影 `104 = (1, 40)`（将 $y,z$ 轴锁于 $b_y=b_z=2$，$104^{\star 2} = 104$，$104 \star 1282 = 42$） |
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
3. **外部群置换表示、变换半群、半群机圈积素分解、群胚、有限域、同像计算与量子操作文献归属（`文献结果`）**：有限群的忠实置换自映射表示归属 A. Cayley（"On the theory of groups, as depending on the symbolic equation $\theta^n = 1$", *Phil. Mag.* (4) **7**, 40–47, 1854；"Desiderata and suggestions: No. 1. The theory of groups", *Amer. J. Math.* **1**, 50–52, 1878），一般全变换幺半群与子变换半群的系统阐述见 A. H. Clifford 与 G. B. Preston（*The Algebraic Theory of Semigroups*, Vol. 1, AMS, 1961，第 1 章）；任意有限变换半群整除有限单群因子与非周期重置幺半群迭代圈积（即存在该迭代圈积的某个子半群可满同态映上原半群）的代数自动机素分解定理归属 K. Krohn 与 J. Rhodes（"Algebraic theory of machines. I. Prime decomposition theorem for finite semigroups and machines", *Trans. Amer. Math. Soc.* **116**, 450–464, 1965）；带部分首尾复合的群胚公理体系归属 H. Brandt（"Über eine Verallgemeinerung des Gruppenbegriffes", *Math. Ann.* **96**, 360–366, 1927）；素数幂伽罗瓦域 $\mathbb{F}_{p^n}$（含 $\mathbb{F}_4$）构造渊源归属 É. Galois（"Sur la théorie des nombres", *Bull. Sci. Math. Phys. Chim.* **13**, 428–435, 1830；重刊于 *J. Math. Pures Appl.* **11**, 398–407, 1846）及 R. Lidl 与 H. Niederreiter（*Finite Fields*, 2nd ed., Cambridge Univ. Press, 1997，第 2 章）的现代教材阐述；存储程序代码—数据共载与符号同像表示归属 J. von Neumann（*First Draft of a Report on the EDVAC*, 1945）与 J. McCarthy（"Recursive functions of symbolic expressions and their computation by machine, Part I", *Commun. ACM* **3**(4), 184–195, 1960）；选择性投影测量态更新及量子操作与崔—克劳斯 CPTP 刻画分别归属 G. Lüders（"Über die Zustandsänderung durch den Meßprozeß", *Ann. Phys.* (Leipzig) **443**［Ser. 6, **8**］, 322–328, 1950/1951）、M.-D. Choi（"Completely positive linear maps on complex matrices", *Linear Algebra Appl.* **10**(3), 285–290, 1975）与 K. Kraus（*States, Effects, and Operations*, Lecture Notes in Physics **190**, Springer, 1983）；三维有理单位向量上与迹形式不同的权重见 C. D. Godsil 与 J. Zaks（"Colouring the sphere", 研究报告 CORR 88-12, 1988；[arXiv:1201.0486](https://arxiv.org/abs/1201.0486)）和 D. A. Meyer（"Finite precision measurement nullifies the Kochen-Specker theorem", *Phys. Rev. Lett.* **83**, 3751–3754, 1999），有理效应上的迹形式定理见 C. M. Caves、C. A. Fuchs、K. Manne 与 J. M. Renes（"Gleason-type derivations of the quantum probability rule for generalized measurements", *Found. Phys.* **34**, 193–209, 2004）；
4. **有理幺半群代数内生振幅动力学、多尺度耦合幺半群重整化与克罗恩—罗兹热力学复杂度界（`OPEN`）**：虽然标准克劳斯—崔信道理论（`文献结果`，[§4.1](ch04-s01-pure-and-mixed-states.md)）已刻画 $\mathbb{C}^{64}$ 上的 CPTP 信道且商表示像 $\mathcal{A}_{4096} \subset \operatorname{End}(\mathbb{C}^{64})$ 的维数 $2{,}197$ 与幺正群 $\mathrm{U}(1)\times\mathrm{U}(3)^3\times\mathrm{U}(9)^3\times\mathrm{U}(27)$ 均已确定（`手工推导` / `NUM`），有理系数的离散正交步也已给出（`手工推导`，见下文“有理系数能给出什么、不能给出什么”一段），但以不外加参数的原则在有理幺半群代数 $\mathbb{Q}[\mathcal{M}_{4096}]$ 的像中选出振幅演化的步、复结构或相对相位速率、将多原胞耦合变换幺半群同 `1 : 2` 多尺度重整化相容衔接以恢复连续洛伦兹与规范极限、以及在香农熵下界之外界定耦合辐射环中逐级降秩的热力学耗散下界均严格保持为 **`OPEN`**（[@prob-ch38-closed-4096-quantum-superposition-and-multi-cell-tensor]）。
:::

即使允许任意有理线性组合，逐轴仿射算子的有理像仍是真子代数。在同一个表示里，加入一个算子就能解除这一限制。

::: {.theorem #thm-ch38-affine-rational-quarter-turn lean="D5/S3/Quantum/Algebra/AffineWalsh/RationalExtension.rational_quarter_turn_extension" title="一个有理四分之一转动与仿射算子生成全矩阵代数"}
在 $\mathbb{Q}^{\mathbb{F}_4^3}$ 上令仿射算子按 $\widehat{T}_{a,b}e_x=e_{a\odot_4 x+b}$ 作用。它们生成的含幺有理代数是真子代数。任选三个因子均非常量的 Walsh 向量 $w_h$。算子 $R$ 将 $w_h$ 送到常量 Walsh 向量 $w_0$，将 $w_0$ 送到 $-w_h$，并固定其余 Walsh 向量。$R$ 是行列式为一的有理正交算子。把 $R$ 添入生成元后，得到整个 $M_{64}(\mathbb{Q})$。
:::

把目标指标写在前面，原 Walsh 像含有矩阵单位 $E_{s,t}$ 的充要条件是 $\operatorname{supp}(t)\subseteq\operatorname{supp}(s)$。用 Walsh 投影夹乘得到 $P_0RP_h=E_{0,h}$，其位置恰被支撑条件排除。由于 $h$ 具有满支撑，对任意一对指标都有 $E_{s,0}E_{0,h}E_{h,t}=E_{s,t}$。对这种转动，满支撑是必要的。如果 $w_h$ 有一轴的因子是常量，转动只作用于该轴为零支撑的 Walsh 坐标。因此原代数与新增转动都保持由该轴非零支撑的向量所张成的子空间，生成的代数仍是真子代数。一个新增算子的最小性只涉及固定表示中的有理线性组合与矩阵乘积。仿射置换算子与这个转动的乘积仍为实矩阵，其闭包也由实矩阵组成。$\mathrm{SU}(64)$ 含有非实矩阵。内生振幅演化律仍是独立问题。

::: {.theorem #thm-ch38-affine-quarter-turn-support lean="D5/S3/Quantum/Algebra/AffineWalsh/QuarterTurnSupport.rational_quarter_turn_requires_full_support" title="这种四分之一转动必须具有满沃尔什支撑"}
设有理算子 $R$ 的沃尔什矩阵由交换常量指标 $0$ 与 $h$ 的置换矩阵得到，再将第 $h$ 行乘以 $-1$。若 $R$ 与仿射前向算子生成整个有理矩阵代数 $M_{64}(\mathbb{Q})$，则沃尔什向量 $w_h$ 的每个因子都非常量。
:::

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

**有理系数能给出什么、不能给出什么（`手工推导`，另用文献结果）。** 记 $\mathcal{A}_{\mathbb{Q}}$ 为全体 $\widehat{T}_H$ 的有理线性组合。归一化 Walsh 基是有理的标准正交基；把支撑相同的基向量归为一块，得 `8` 块，维数为 $1,3,3,3,9,9,9,27$。$\mathcal{A}_{\mathbb{Q}}$ 中的正交矩阵，其逆即转置也在 $\mathcal{A}_{\mathbb{Q}}$ 中，支撑条件两向同时成立，所以

$$
\mathcal{A}_{\mathbb{Q}} \cap \mathrm{O}(64) \cong \mathrm{O}(1,\mathbb{Q}) \times \mathrm{O}(3,\mathbb{Q})^3 \times \mathrm{O}(9,\mathbb{Q})^3 \times \mathrm{O}(27,\mathbb{Q}).
$$

复系数时同理得到分块幺正群。反射由有理向量逼近，故有理点在相应的实群中稠密；系数取 $\mathbb{Q}(i)$ 时，在分块幺正群中稠密。在支撑相同的两个归一化 Walsh 向量的平面上取余弦 $3/5$、正弦 $4/5$ 的转动，它属于 $\mathcal{A}_{\mathbb{Q}}$，由 Niven 定理阶为无限。对反对称的 $Z \in \mathcal{A}_{\mathbb{Q}}$，$C_\tau = (1 + \tau Z/2)(1 - \tau Z/2)^{-1}$（$\tau$ 为有理数）是 $\mathcal{A}_{\mathbb{Q}}$ 中的正交矩阵；逐个特征值比较相位，得

$$
\lVert C_{T/n}^{\,n} - e^{TZ} \rVert \le \frac{T^3 \lVert Z \rVert^3}{12 n^2} \qquad (T > 0).
$$

另一面，实系数的 $J \in \mathcal{A}_{4096}$ 都不满足 $J^2 = -1$：取 `1` 维块上的分量，就要求一个实数的平方为 $-1$。$Z \ne 0$ 时，$e^{tZ}$ 在非零代数数 $t$ 处不是有理矩阵，否则非零代数数 $t\lambda$（$\lambda$ 为 $Z$ 的特征值）的指数是代数数，与 Hermite–Lindemann 定理矛盾。与全部可逆元对易的实正交矩阵在每块上为 $\pm 1$，因为八块是互不等价的绝对不可约表示。

权重一侧，设 $\mu$ 给一块上的每个有理正交投影指定一个实数，对互相正交的投影可加。`9`、`27` 维块上必有实对称矩阵 $N$ 使 $\mu(P) = \operatorname{Tr}(NP)$，不需要非负或连续；系数取 $\mathbb{Q}(i)$ 时同样成立，$N$ 为厄米矩阵。证明先在 $E_8$ 格的最短向量上定出 $N$，再经相邻格与稠密性传到 `8` 维空间的全部有理单位向量（系数取 $\mathbb{Q}(i)$ 时为 `4` 维），然后对维数归纳，最后推到全部有理投影。`3` 维块上不必如此：有理直线取本原整向量 $(x,y,z)$，当 $x$、$z$ 为奇数且 $y$ 为偶数时，按 $xz \equiv 1$ 或 $3 \pmod 4$ 令 $g = 1$ 或 $-1$，其余令 $g = 0$。$g$ 在每组正交的三条直线上和为零，所以 $1/3 + \varepsilon g$（$0 < \varepsilon \le 1/3$）给出非负的可加权重；它不是迹形式，因为由 $g(1,0,0) = g(0,0,1) = 0$ 与 $g(1,0,1) = 1$ 会推出 $g(1,0,2) = 4/5$，而实际为 $0$。系数取 $\mathbb{Q}(i)$ 时，`3` 维块上也有非迹形式的可加权重 $1/3 + \varepsilon g_3$：直线取本原高斯整向量 $x$，记 $q = x^\dagger x$；$q$ 恰含一个因子 $3$ 时，取首个不被 $3$ 整除的坐标 $x_k$，按 $\lvert x_k\rvert^2 q/3 \equiv 1$ 或 $2 \pmod 3$ 令 $g_3 = 1$ 或 $-1$，其余 $g_3 = 0$。三条正交直线中，$q$ 含奇数个因子 $3$ 的有零条或两条；$q$ 都被 $3$ 整除的两个正交向量模 $3$ 成比例，而 $-1$ 模 $3$ 非平方，故 $g_3$ 值相反，三值和为零。厄米矩阵由 $q \le 2$ 的 `15` 条直线上的值确定，$g_3$ 在其上为零，而 $g_3(1,1,1) = 1$，故非迹形式。只对有理单位向量指定权重时，$\mathbb{Q}^3$ 的反例见 Godsil 与 Zaks（1988）和 Meyer（1999）。$\mathbb{Q}(i)^3$ 的单位向量 $x$ 上同样有反例：记 $t = \lvert x_3\rvert^2$，当 $t \ne 0$ 时写成 $t = 2^v u$，$u$ 的分子、分母为奇数；$v = 0$ 时令 $f = 1$，$v = -j < 0$ 时令 $f = (-1/2)^{j+1}$，其余令 $f = -1/2$。$t$ 是两个有理数的平方和，故 $u \equiv 1 \pmod 4$；标准正交基上三个 $t$ 的和为 $1$，所以三个 $f$ 值必为 $s$、$-s/2$、$-s/2$，和为零。$f$ 不是迹形式：$f(e_3) = 1$，$f(e_1) = -1/2$，迹形式在 $(4,0,\pm 3)/5$ 上的两值之和应为 $2/25$，而实际为 $2$。于是 $(1 + 2f)/3$ 是非负的反例。若 $\mu$ 对全体有理效应 $0 \le E \le 1$ 可加，则对 $[0,1]$ 中的有理数 $r$ 有 $\mu(rE) = r\mu(E)$，$\mu$ 延拓为对称矩阵上的有理线性泛函，所以每块上都是迹形式（非负情形见 Caves 等 2004）。把 $\mu$ 读作测量概率属 `MODEL`。以上推导未形式化，不计入 Lean 验证。

**`9`、`27` 维块上权重的证明（`手工推导`）。** 令 $F = \mathbb{Q}$、$n_0 = 8$、$\pi = 2$、$\mathcal{O} = \mathbb{Z}[1/2]$，或 $F = \mathbb{Q}(i)$、$n_0 = 4$、$\pi = 1 + i$、$\mathcal{O} = \mathbb{Z}[1/2, i]$。下面证明：$n \ge n_0$ 时，$F^n$ 的正交投影上的可加权重 $\mu$ 必为 $\operatorname{Tr}(NP)$。对单位向量 $x$ 记 $f(x) = \mu(xx^\dagger)$，它在每组标准正交基上的和都是 $\mu(1)$。称 $x \mapsto x^\dagger N x$（$N$ 实对称或厄米）为型。

1. 一个格。设 $n = n_0$，$b(x,y) = 2\operatorname{Re}(x^\dagger y)$。$\mathcal{O}^{n_0}$ 中有一个在 $b$ 下同构于 $E_8$ 的格 $L$，满足 $L[1/2] = \mathcal{O}^{n_0}$，它的单位向量恰是 `240` 个最短向量。$F = \mathbb{Q}$ 时，$L$ 由 $2x$ 是整向量且模 $2$ 属于扩展汉明码的 $x$ 组成；$F = \mathbb{Q}(i)$ 时，$L$ 由 $e_j$、$\tfrac{1+i}{2}(e_j + i^k e_l)$ 与 $\tfrac12(1, i^{k_1}, i^{k_2}, i^{k_3})$（$k_1 + k_2 + k_3$ 为偶数）生成，对乘 $i$ 封闭。$f$ 在 $L$ 的单位向量上是型。实情形：$W(E_8)$ 在 `120` 条直线上的作用有三个轨道对，所以直线上的函数空间是三个互不等价的不可约表示的直和；型组成 `36` 维不变子空间，含常值函数，因而恰是其中两个；满足各正交基条件的函数组成的不变子空间包含它，却不含单条直线的示性函数，所以就是它。复情形：`60` 条直线是两个量子比特的 `15` 组极大对易泡利算子的公共本征线；若泡利算子 $P$ 属于两组，取一组中 $P = 1$ 的两条线与另一组中 $P = -1$ 的两条线，得到一组正交基，由此 $f$ 在各组内沿 $P$ 的展开系数只依赖 $P$，$f$ 就是单位矩阵与 `15` 个泡利矩阵的组合所给的型。
2. 相邻格。取 $v \in L$，$v \notin \pi L$，$v/\pi$ 满足 $b(v/\pi, v/\pi)$ 为偶数。令 $L_v$ 为 $L$ 中满足 $b(y, v/\pi) \in \mathbb{Z}$（$F = \mathbb{Q}(i)$ 时还要求 $b(y, iv/\pi) \in \mathbb{Z}$）的 $y$ 组成的子格，它在 $L$ 中的指数为 `2`；$L'' = L_v + \mathcal{O}_0 v/\pi$ 仍是偶幺模格，其中 $\mathcal{O}_0 = \mathbb{Z}$ 或 $\mathbb{Z}[i]$。$L$ 的自同构在这样的 $v$ 模 $\pi L$ 的类（`135` 个或 `15` 个）上传递，所以只看一个类：$L_v$ 是 $D_8$ 格，包含它的偶幺模格恰有两个，被 $F$ 上的一个保持 $L_v$ 的等距互换（实情形是一个反射，复情形可取 $\operatorname{diag}(i,1,1,1)$），所以 $L''$ 与 $L$ 等距，第 1 步对 $L''$ 也成立。$L_v$ 的单位向量在实情形是适当标准正交基下的 $(u_i \pm u_j)/\sqrt{2}$，在复情形是 $e_j$ 与 $\tfrac{1+i}{2}(e_j + i^k e_l)$ 的 $i$ 幂倍，型由它在这些向量上的值唯一确定。所以 $L$ 与 $L''$ 给出同一个 $N$。
3. $\mathcal{O}^{n_0}$ 的全部单位向量。设单位向量 $x \in \mathcal{O}^{n_0}$ 不在 $L$ 中，$k \ge 1$ 是使 $\pi^k x \in L$ 的最小整数。$v = \pi^k x$ 满足第 2 步的条件，且 $\pi^{k-1}x \in L''$。重复至多 $k$ 次，$x$ 落入一个给出同一 $N$ 的格中，所以 $f$ 在 $\mathcal{O}^{n_0}$ 的单位向量上等于这个型。
4. 全部有理单位向量。记 $\mathrm{U}(F)$ 为 $F$ 上保持 $x^\dagger y$ 的 $n_0$ 阶矩阵群。对 $h \in \mathrm{U}(F)$，把第 3 步用于 $f \circ h$，知 $f$ 在 $h\mathcal{O}^{n_0}$ 的单位向量上等于一个型 $N_h$。设 $s \in \mathrm{U}(F)$ 固定某个 $e_j$，证明 $N_{hs} = N_h$；以 $f \circ h$ 代替 $f$，可设 $h = 1$。取奇数 $m$，使 $s$、$s^{-1}$ 各乘以 $m$ 后元素都在 $\mathcal{O}$ 中，令 $\Gamma$ 为元素在 $\mathcal{O}$ 中且模 $m^2$ 同余于 $1$ 的 $\delta \in \mathrm{U}(F)$ 组成的群。$\delta$ 与 $s^{-1}\delta s$ 都保持 $\mathcal{O}^{n_0}$，所以 $\delta e_j = s(s^{-1}\delta s)e_j$ 同时属于 $\mathcal{O}^{n_0}$ 与 $s\mathcal{O}^{n_0}$，$N_1$ 与 $N_s$ 在 $\Gamma e_j$ 上取值相同。$\Gamma e_j$ 在单位球面上稠密：$\Gamma$ 在元素取自 $\mathcal{O}$ 的群 $\mathrm{U}(\mathcal{O})$ 中指数有限；对 $e_1$ 与 $\tfrac14(3,1,1,1,1,1,1,1)$（复情形用 $\tfrac14(3+i,1+i,1+i,1+i)$）的两个反射，乘积是余弦为 $1/8$（复情形为 $1/4$）的转动，由 Niven 定理阶为无限；而 $\mathrm{U}(\mathcal{O})$ 含单项矩阵，复情形还含元素为 $\pm\tfrac12$ 的阿达马矩阵，它们在 $\mathfrak{so}(8)$ 或 $\mathfrak{su}(4)$ 上的共轭作用不可约，且 $\mathrm{U}(\mathcal{O})$ 中的行列式只取 $\pm 1$ 与 $\pm i$，所以闭包含有 $\mathrm{SO}(8)$ 或 $\mathrm{SU}(4)$。于是 $N_s = N_1$。固定某个 $e_j$ 的元素生成 $\mathrm{U}(F)$：给定单位向量 $x$，由四平方和定理与 Witt 定理，用固定 $e_{n_0}$ 的元素可使 $x$ 的某个坐标变为零，再用固定该坐标向量的元素把它送到 $e_{n_0}$。所以一切 $N_h$ 相同，而每个有理单位向量都是某个 $he_1$，$f$ 处处等于这个型。
5. 维数归纳。设 $n > n_0$，结论对 $n - 1$ 成立。对有理单位向量 $u$，$u^\perp$ 与 $F^{n-1}$ 等距，$f$ 在其上是型 $N_u$。由四平方和定理与 Witt 定理，两个有理向量的公共正交补含有理单位向量，它们在其单位球面上稠密。$N_{e_k}$ 与 $N_{e_l}$ 在 $e_k^\perp \cap e_l^\perp$ 上相同，所以各 $N_{e_k}$ 的元素合成一个矩阵 $N$，$g(x) = f(x) - x^\dagger N x$ 在有零坐标的有理单位向量上为零。任取有理单位向量 $x$，取与它正交的有理单位向量 $u$；$x$ 没有零坐标时，$u$ 不与任何 $e_k$ 成比例。$g$ 在 $u^\perp$ 上是型，在每个 $u^\perp \cap e_k^\perp$ 上为零。坐标函数 $e_1, \dots, e_n$ 在 $u^\perp$ 上张成 $n - 1 \ge 4$ 维空间，在三个线性无关的坐标函数的零空间上都为零的型恒为零，所以 $g(x) = 0$。
6. 全部投影。从 $\mu$ 中减去 $\operatorname{Tr}(NP)$，可设 $\mu$ 在含有理单位向量的直线上为零，于是 $\mu(1) = 0$。设 $d$ 为正有理数。模方为 $d$ 的 `4` 个（复情形 `2` 个）互相正交的向量所张成的空间有有理标准正交基，因为 $d$ 是四个有理数的平方和；由 Witt 定理其正交补也有，所以这几条直线的权重之和为零。模方为 $d$ 的正交向量组可以扩充，逐个替换其中一条直线，知这些直线的权重全都相等，因而为零。每个投影是互相正交的一秩投影之和，所以 $\mu = 0$。

以上推导未形式化，不计入 Lean 验证。

在特征零域上，全体常值映射之和与全体平移映射之和的系数向量不同，二者都映为全一矩阵。双探针仍可恢复每个单独的仿射作用。[系数和的碰撞](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineCoefficientWitnesses.constants_translations_coefficient_collision)

若同一输入的两个仿射输出在第一、第二坐标都不同，第三坐标相同，则两项系数均非零的叠加在该第三坐标切片上有非零的二阶子式，不能分解成第一轴振幅与第二轴振幅的乘积。取零输入和码 $1344$、$1349$ 的前向算子，两项系数分别为 $1/\sqrt{2}$ 和 $i/\sqrt{2}$，满足这些条件。[双轴切片不可因子化](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineCoefficientWitnesses.affine_superposition_slice_nonfactorization)

若仿射对合的前向矩阵为 $P$，则有理半和 $(I+P)/2$ 与 $(I-P)/2$ 都属于算子像，二者为正交幂等元，满足 $K_+^* K_+ + K_-^* K_-=I$。常值映射的前向矩阵把每个基态送到同一个基态，不满足单算子保迹方程。[有理投影对等式](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineChannelCoefficients.affine_involution_projector_pair) · [投影对属于算子像](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineChannelCoefficients.affine_involution_projectors_in_image) · [常值映射反例](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineChannelCoefficients.constant_affine_not_trace_preserving)

若有限矩阵族中的每个成员均为仿射前向矩阵的整数线性组合，并满足 $\sum_j K_j^T K_j=I$，则仅有一个非零成员，且为带统一符号的置换矩阵。原胞矩阵上的复线性映射具有由仿射算子像中算子组成的归一 Kraus 表示，当且仅当其崔矩阵半正定、对输出取偏迹得到恒等矩阵，且其像包含于仿射算子像的向量化空间。[整系数刚性](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineChannelCoefficients.affineIntegral_tracePreserving) · [带支撑约束的崔矩阵刻画](lean:D5/S3/Quantum/Algebra/AffineWalsh/AffineChoiSupport.affine_kraus_iff_choi)

<a id="ch38-affine-uniform-entropy"></a>

从同一 64 个输入状态上的均匀分布出发。乘数有 $r$ 个非零坐标的仿射映射 $f$，其输出均匀分布在 $4^r$ 个状态上，Shannon 熵为 $2r$ 比特。若 $g\circ f$ 的乘数有 $s$ 个非零坐标，则从同一初始分布出发，其输出熵为 $2s$ 比特，熵减少 $2(r-s)$ 比特。[均匀输入的仿射熵](lean:D5/S3/Quantum/Algebra/AffineWalsh/UniformAffineEntropy.uniform_affine_output_entropy_bits)

多原胞一侧有一个量可以直接算出：在逐轴仿射幺半群上添入轴间剪切与轴置换之后，群复杂度等于能排成一列、使每条轴都经这些剪切及其在置换下的像可达下一条的最多轴数。

**剪切与轴置换耦合扩张的群复杂度（`手工推导`，另用三组文献结果）。** 半群 $S$ 整除半群 $T$，指 $S$ 是 $T$ 的某个子半群的同态像。作用在 $X$、$Y$ 上的变换半群 $S$、$T$ 的圈积作用在 $X \times Y$ 上，元素是二元组 $(f, t)$，其中 $t \in T$、$f \colon Y \to S$，它把 $(x, y)$ 送到 $(x \cdot f(y),\, y \cdot t)$：$Y$ 一层自行演化，$X$ 一层所施的变换可以依赖 $Y$ 的当前值；抽象半群的圈积 $S \wr T$ 取 $S$、$T$ 在自身（必要时添入幺元）上的右乘作用。有限半群 $S$ 的群复杂度 $c(S)$ 是下述个数的最小值：$S$ 整除一个由有限群与非周期半群（只含平凡子群的半群）交替组成的迭代圈积，其中群的个数。取 $n$ 条 $\mathbb{F}_4$ 轴，坐标记作 $x_1, \dots, x_n$；八原胞基底 $X_8 = \mathbb{F}_4^{24}$ 对应 $n = 24$，此时逐轴仿射幺半群 $\mathrm{End}_{\mathrm{aff}}(\mathbb{F}_4)^{n}$ 就是无耦合的 $\mathcal{M}_{4096}^8$。一组耦合由两样东西给出：轴上的有向图 $D$，边 $i \to j$（$i \ne j$）对应剪切 $\sigma_{ij} \colon x_j \mapsto x_j \oplus x_i$，其余坐标不动；以及一组轴置换，它们生成的群记作 $\Pi$。记 $\mathcal{S}_{D,\Pi}$ 为逐轴仿射幺半群、这些剪切与这些置换生成的变换幺半群，$D^{\Pi}$ 为 $D$ 的各边在 $\Pi$ 的各元素下的像合成的有向图；没有置换时 $D^{\Pi} = D$。对轴上的有向图 $G$，说轴 $i$ 可达轴 $j$，指 $G$ 中有从 $i$ 到 $j$ 的有向路径；记 $h(G)$ 为满足下述条件的互不相同的轴 $a_1, \dots, a_h$ 的最大个数：每个 $a_k$ 可达 $a_{k+1}$。$G$ 没有边时 $h(G) = 1$；$G$ 没有有向圈时，$h(G)$ 是最长有向路径上的轴数；全部轴互相可达时 $h(G) = n$。对每一组这样的耦合，

$$
c(\mathcal{S}_{D,\Pi}) = h(D^{\Pi}).
$$

[@prob-ch38-closed-4096-quantum-superposition-and-multi-cell-tensor]第 2 款列了三个构造。添入单条相邻轴剪切的 $2^{98}$ 元族，群复杂度恰为 `2`。以一条固定剪切共轭 $\mathcal{M}_{4096}^8$ 得到的 $2^{96}$ 元族同构于 $\mathcal{M}_{4096}^8$，仍为 `1`。添入两轴互换的 $31 \times 2^{92}$ 元族没有剪切，也仍为 `1`；只添入轴置换时都是如此。更一般地，沿一条经过 $m$ 条轴的有向路径逐段添入剪切，群复杂度恰为 $m$；把全部 $n \ge 2$ 条轴排成一圈，添入圈上相邻两轴之间的一条剪切与沿圈的循环移位，群复杂度就是 $n$。在 $N^3$ 个原胞的晶格上，于相邻原胞的同向轴之间双向添入剪切，每个方向的 $N^3$ 条轴互相可达，不同方向之间不可达，群复杂度为 $N^3$；再于每个原胞的三条轴之间双向添入剪切，全部 $3N^3$ 条轴互相可达，群复杂度为 $3N^3$。八原胞上这两个数是 `8` 与 `24`，后者是 `24` 条轴上这类耦合所能达到的最大值。

作用在两条轴 $i$、$j$ 上的任意可逆 $\mathbb{F}_4$-仿射门也归入同一个公式。设这个门把 $(x_i, x_j)$ 送到 $(a \odot_4 x_i \oplus b \odot_4 x_j \oplus s,\; c \odot_4 x_i \oplus d \odot_4 x_j \oplus t)$，其余坐标不动。平移 $(s, t)$ 与可逆对角矩阵本来就在逐轴仿射幺半群里，而有限幺半群里可逆元的逆是它自己的幂，所以添入这个门所得的幺半群，由逐轴仿射幺半群与“系数矩阵和全部可逆对角矩阵生成的群”生成。$\mathrm{GL}_2(\mathbb{F}_4)$ 是它的三阶中心与 $\mathrm{SL}_2(\mathbb{F}_4) \cong A_5$ 的直积，$A_5$ 中包含一个给定三阶子群的子群恰有五个（阶为 `3`、`6`、`12`、`12`、`60`）；可逆对角矩阵群包含中心，与 $\mathrm{SL}_2(\mathbb{F}_4)$ 的交是一个三阶子群，所以 $\mathrm{GL}_2(\mathbb{F}_4)$ 中包含全部可逆对角矩阵的子群恰有五个：可逆对角矩阵群、可逆单项矩阵群、两个三角矩阵群与整个群，阶依次为 `9`、`18`、`36`、`36`、`180`。这五个群各由可逆对角矩阵加上剪切或两轴的对换生成，所以添入这个门与添入下列生成元得到同一个幺半群：$b = c = 0$ 时什么也不添；$a = d = 0$ 时添轴 $i$、$j$ 的对换；$b = 0 \ne c$ 时添剪切 $\sigma_{ij}$；$c = 0 \ne b$ 时添剪切 $\sigma_{ji}$；其余情形添 $\sigma_{ij}$ 与 $\sigma_{ji}$ 两个剪切。有多个这样的门时，把每个门都换成它对应的生成元即可。

证明用到三组文献结果（`文献结果，未在本书形式化`）。其一是群复杂度的三条基本性质：$S$ 整除 $T$ 时 $c(S) \le c(T)$；$c(S \times T) = \max(c(S), c(T))$；$c(S \wr T) \le c(S) + c(T)$。其二是深度上界：$c(S)$ 不超过 $S$ 中含非平凡子群的 $\mathcal{J}$ 类所成的链的最大长度。其三是下界：有限半群 $T$ 的 II 型子半群 $T_{\mathrm{II}}$ 含有 $T$ 的全部幂等元；若 $T$ 由它自己的一条 $\mathcal{L}$ 类的链生成，且不是非周期的，则 $c(T_{\mathrm{II}}) < c(T)$。第一组见 S. Margolis 与 J. Rhodes, *The Margolis–Rhodes monoid of continuous functions on a graph*, [arXiv:2609.39370v2, 第 9 节](https://arxiv.org/abs/2609.39370v2)，上面的圈积记法也取自那里；后两组见 S. Margolis, J. Rhodes 与 A. Schilling, *Decidability of Krohn–Rhodes complexity $c = 1$ of finite semigroups and automata*, [arXiv:2110.10373v4, Theorem 2.1、Definition 2.9、Corollary 2.12 与 Theorem 2.13](https://arxiv.org/abs/2110.10373v4)，该文把深度上界归于 J. Rhodes 与 B. Tilson，出处引 B. Tilson 撰写的第 XI 章（S. Eilenberg, *Automata, Languages, and Machines*, Vol. B, Academic Press, 1976, 287–312），把下界也归于这两位作者（"Improved lower bounds for the complexity of finite semigroups", *J. Pure Appl. Algebra* **2**, 13–71, 1972）。两篇文章都把变换写在右侧，下面的乘积 $s \cdot t$ 一律表示先施 $s$ 再施 $t$。

上界。记 $G = D^{\Pi}$。置换 $\pi \in \Pi$ 把剪切 $\sigma_{ij}$ 共轭成 $\sigma_{\pi(i)\pi(j)}$，所以 $G$ 的每条边对应的剪切都属于 $\mathcal{S}_{D,\Pi}$，并且 $\mathcal{S}_{D,\Pi}$ 由逐轴仿射幺半群、$G$ 的剪切与 $\Pi$ 生成。$G$ 中互相可达的轴归为一类；若类 $C$ 的轴可达另一类 $C'$ 的轴，记 $C < C'$，这是类上的偏序，$h(G)$ 等于一条类链上轴数之和的最大值。$\Pi$ 把类变成类，并保持这一偏序。称类的集合 $Q$ 合格，如果它下闭（含某一类就含比它小的各类）并且在 $\Pi$ 下不变。每个生成元都把 $Q$ 的坐标的新值写成 $Q$ 的坐标的旧值的函数，所以把映射限制到 $Q$ 的坐标上是同态；记 $\mathcal{S}_{D,\Pi}$ 的像为 $\mathcal{S}_Q$，记 $h(Q)$ 为 $Q$ 中类链上轴数之和的最大值。对 $Q$ 中类的个数归纳，证明 $c(\mathcal{S}_Q) \le h(Q)$；$Q$ 为空时两边都是 `0`。

情形一：$Q$ 的极大类恰好组成 $\Pi$ 的一条轨道 $Z_1, \dots, Z_m$，各含 $d$ 条轴。令 $Q'$ 为 $Q$ 去掉这些类，$Y$ 为 $Q'$ 的坐标的全部取值，$N$ 为这 $m$ 块坐标上如下映射组成的幺半群：存在 $1, \dots, m$ 的置换 $\rho$，使第 $\rho(k)$ 块的新值是第 $k$ 块旧值的仿射函数。$\mathcal{S}_Q$ 的元素让 $Q'$ 的坐标按 $\mathcal{S}_{Q'}$ 的一个元素 $t$ 演化，并在这 $m$ 块上施行 $N$ 的一个元素 $f(y)$，它只依赖 $Q'$ 坐标的当前值 $y \in Y$。这对生成元逐个成立：逐轴仿射元在各块上逐块仿射；两条轴都在 $Q'$ 里的剪切不动这些块；两条轴都在这些块里的剪切必在同一块内，因为不同的极大类之间不可达；从 $Q'$ 的轴指向某一块的剪切是该块上依赖 $y$ 的平移；没有从这些块指向 $Q'$ 的剪切；置换把整块搬到整块。这一形状在复合下保持。于是 $\mathcal{S}_Q$ 是上述变换半群圈积的子幺半群，其元素 $(f, t)$ 按 $(f, t) \mapsto (F, t)$、$F(u)(y) = f(y \cdot u)$ 嵌入抽象圈积 $N^{Y} \wr \mathcal{S}_{Q'}$；由直积性质 $c(N^{Y}) = c(N)$，所以 $c(\mathcal{S}_Q) \le c(N) + c(\mathcal{S}_{Q'})$。下一段证明 $c(N) \le d$；$Q$ 中的类链可以延长到以某个 $Z_k$ 结尾，所以 $h(Q) = d + h(Q')$，从而 $c(\mathcal{S}_Q) \le d + h(Q') = h(Q)$。情形二：$Q$ 的极大类组成 $m \ge 2$ 条轨道 $O_1, \dots, O_m$。令 $Q_k$ 为 $O_k$ 的各类及比它们小的各类；每个 $Q_k$ 合格，类数少于 $Q$，各 $Q_k$ 合起来盖住 $Q$，所以 $\mathcal{S}_Q$ 嵌入直积 $\mathcal{S}_{Q_1} \times \cdots \times \mathcal{S}_{Q_m}$，$c(\mathcal{S}_Q) \le \max_k c(\mathcal{S}_{Q_k}) \le \max_k h(Q_k) = h(Q)$。

$c(N) \le d$ 的证明。记 $H$ 为 $N$ 的可逆元组成的群，$B$ 为 $\mathbb{F}_4^d$ 上恒等映射与全体不可逆仿射映射组成的幺半群，$B^m$ 让 $m$ 块各自按 $B$ 的一个元素变换。$N$ 的每个元素都可以写成先施 $B^m$ 的一个元素 $b$、再施 $H$ 的一个元素 $g$：第 $k$ 块到第 $\rho(k)$ 块的仿射函数可逆时，整个交给 $g$；不可逆时，取一个从第 $k$ 块到第 $\rho(k)$ 块的可逆仿射函数交给 $g$，余下的是第 $k$ 块内的一个不可逆仿射映射，交给 $b$。$H$ 的共轭保持 $B^m$。所以 $(b, g) \mapsto b \cdot g$ 把乘法为 $(b, g)(b', g') = (b \cdot g b' g^{-1},\, g g')$ 的半直积映上 $N$，而 $(b, g) \mapsto (F_b, g)$、$F_b(y) = y\, b\, y^{-1}$（$y \in H$）把这个半直积嵌入 $B^m \wr H$，于是 $c(N) \le c(B^m) + c(H) \le c(B) + 1$。$d = 1$ 时 $B$ 是恒等映射与四个常值映射组成的幺半群 $R_5$，非周期，$c(B) = 0$；再取 $m = 1$，这就是[@rem-ch38-closed-4096-epistemic-boundary]第 1 项的单原胞结论。所以 $D^{\Pi}$ 没有有向圈时，上界不需要深度上界。一般的 $d$ 用深度上界证明 $c(B) \le d - 1$。$B$ 中含非平凡子群的 $\mathcal{J}$ 类含有一个幂等元 $e$，这个子群以 $e$ 为幺元；若 $e$ 是恒等映射，这个子群由 $B$ 的可逆元组成，而 $B$ 的可逆元只有恒等映射，子群就平凡了，所以 $e$ 不可逆，其线性部分的秩 $r \le d - 1$；秩为零的幂等元是常值映射，以它为幺元的子群平凡，所以 $r \ge 1$。$B$ 中两个线性部分秩相同的不可逆元素 $a$、$a'$ 是 $\mathcal{J}$ 等价的：在全体仿射映射中 $a' = u \cdot a \cdot u'$，其中 $u$、$u'$ 可逆；而 $a = e_1 \cdot a \cdot e_2$，其中 $e_1$ 是一个线性投影，它的核由 $a$ 的线性部分核里的一个非零向量张成，$e_2$ 是到一个含 $a$ 的像的仿射超平面上的投影，于是 $a' = (u \cdot e_1) \cdot a \cdot (e_2 \cdot u')$，两个因子都属于 $B$，反方向同理。所以含非平凡子群的 $\mathcal{J}$ 类至多 $d - 1$ 个，$c(B) \le d - 1$。

下界。取 $G = D^{\Pi}$ 中互不相同的轴 $a_1, \dots, a_h$（$h = h(G)$），每个可达下一个，把它们的坐标依次改记为 $x_1, \dots, x_h$；下面的变换都不动其余坐标。先说明 $x_{j+1} \mapsto x_{j+1} \oplus c \odot_4 x_j$（$c \ne 0$、$1 \le j < h$）属于 $\mathcal{S}_{D,\Pi}$。若 $u$、$w$、$t$ 是三条不同的轴，交替施行 $x_w \mapsto x_w \oplus x_u$ 与 $x_t \mapsto x_t \oplus x_w$ 各两次，结果是 $x_t \mapsto x_t \oplus x_u$；取 $G$ 中一条从 $a_j$ 到 $a_{j+1}$、不重复经过任何轴的有向路径，沿它逐段这样做，得到 $x_{j+1} \mapsto x_{j+1} \oplus x_j$，再用第 $j$ 轴的乘子 $c$ 共轭即可。在半群 $T$ 中，$s \le_{\mathcal{L}} t$ 指 $s = t$ 或 $s = u \cdot t$（$u \in T$）。对 $1 \le i \le h$、$1 \le j \le h - 1$ 与 $b, c \in \mathbb{F}_4$，令

$$
\begin{aligned}
v_{i,b} &\colon (x_1, \dots, x_h) \mapsto (0, \dots, 0,\; x_i \oplus b,\; x_{i+1}, \dots, x_h),\\
\eta_{j,c} &\colon (x_1, \dots, x_h) \mapsto (0, \dots, 0,\; x_{j+1} \oplus c \odot_4 x_j,\; x_{j+2}, \dots, x_h),
\end{aligned}
$$

前者把前 $i - 1$ 个坐标置零，后者把前 $j$ 个坐标置零；置零与平移是逐轴仿射元，所以它们都属于 $\mathcal{S}_{D,\Pi}$。记 $V_i = \{v_{i,b}\}$、$E_j = \{\eta_{j,c}\}$，$T_i$ 为 $V_i \cup E_i \cup \cdots \cup E_{h-1}$ 生成的半群，$T_h = V_h$。三件事可以逐条验证。

1. $V_i$ 是 `4` 阶群，幺元为 $\varepsilon_i = v_{i,0}$；$E_j$ 的元素都是幂等元。对 $\eta, \eta' \in E_j$ 有 $\eta \cdot \eta' = \eta$；对 $\eta \in E_j$、$\eta'' \in E_{j+1}$ 有 $\eta'' \cdot \eta = \eta''$；对 $\eta \in E_i$ 有 $\eta \cdot \varepsilon_i = \eta$。三式的理由相同：后施的变换只把已经为零的坐标再置零，所加的又是一个已经为零的坐标的倍数。所以 $T_i$ 由它自己的一条 $\mathcal{L}$ 类的链 $E_{h-1} \le_{\mathcal{L}} \cdots \le_{\mathcal{L}} E_i \le_{\mathcal{L}} V_i$ 上的元素生成。
2. $T_i$ 含非平凡群 $V_i$，所以不是非周期的。
3. $p = \eta_{i,0} \cdot v_{i,1}$ 把 $x$ 送到 $(0, \dots, 0, 1, x_{i+1}, \dots, x_h)$，其中 `1` 在第 $i$ 个坐标；它是 $T_i$ 的幂等元，且 $p \cdot \eta_{i,c} = v_{i+1,c}$。所以 $V_{i+1}$ 落在 $T_i$ 的幂等元生成的子半群里，而 $E_{i+1}, \dots, E_{h-1}$ 本身由 $T_i$ 的幂等元组成。于是 $T_{i+1}$ 含于 $T_i$ 的幂等元生成的子半群，从而含于 $(T_i)_{\mathrm{II}}$。

由这三条、文献中的下界与群复杂度对子半群的单调性，

$$
c(T_i) \ge 1 + c\bigl((T_i)_{\mathrm{II}}\bigr) \ge 1 + c(T_{i+1}) \quad (1 \le i < h), \qquad c(T_h) = 1,
$$

所以 $c(\mathcal{S}_{D,\Pi}) \ge c(T_1) \ge h$。以上推导均未形式化，不计入 Lean 验证。

**任意多条轴上的可逆仿射门（`手工推导`，另用上文的三组文献结果）。** 设耦合门都是可逆 $\mathbb{F}_4$-仿射映射，每个可作用在任意多条轴上，$\mathcal{S}$ 由逐轴仿射幺半群与它们生成。记 $\Delta$ 为可逆对角矩阵群，$K$ 由 $\Delta$ 与各门的系数矩阵生成，$R$ 为 $\Delta$ 在 $K$ 中的正规闭包。$R$ 中有元素使 $x_j$ 的新值含 $x_i$（$i \ne j$）时连边 $i \to j$，得有向图 $G_R$。则

$$
c(\mathcal{S}) = h(G_R).
$$

上文的 $c(\mathcal{S}_{D,\Pi}) = h(D^{\Pi})$ 是它的特例：$K$ 由 $\Delta$、剪切与 $\Pi$ 生成时，$G_R$ 与 $D^{\Pi}$ 的可达关系相同；上文的两轴可逆仿射门是每个门只涉及两条轴的情形。

上界。$R$ 的不变子空间都由整条轴张成，$K$ 置换它们，所以 $K$ 把 $G_R$ 的互相可达类变成同样大小的类，并保持类的偏序。上文的归纳把 $\Pi$ 换成 $K$ 照样成立：$K$ 的元素把一个极大类经可逆线性函数送到另一个，再加上较小各类坐标的线性函数。

引理一：若 $i$ 在 $G_R$ 中可达 $j \ne i$，则 $\mathcal{S}$ 含幂等元 $x_i \mapsto 0$，$x_k \mapsto x_k \oplus c_k \odot_4 x_i$（$k \ne i$），其中 $c_j \ne 0$。证明：$R$ 由形如 $s \colon x \mapsto x \oplus \lambda\varphi(x)q$ 的元素生成，$\varphi$ 线性，$\varphi(q) = 1$，$\lambda \in \{2, 3\}$。取单位向量 $e_i$ 的像 $p = r(e_i)$（$r \in R$）中 $p_i \ne 0$ 的那些；$s(p)$ 与 $s^{-1}(p)$ 的第 $i$ 坐标不同时为零，所以它们张成 $R$ 的不变子空间，其中含 $e_j$，从而有一个 $p$ 使 $p_j \ne 0$。先施 $r^{-1}$ 再把 $x_i$ 置零，所得映射的核由 $p$ 张成，在 $x_i = 0$ 上是双射，它的某个幂即为所求，$c_k$ 等于 $p_k$ 除以 $p_i$。

引理二：对轴集 $A$，在 $\mathcal{S}$ 的线性元素前后都把 $A$ 以外的坐标置零，所得 $A$ 上的可逆映射组成群 $K_A$，由它同样定义 $R_A$ 与 $G_{R_A}$。若 $i, j \in A$ 且 $i$ 在 $G_R$ 中可达 $j$，则在 $G_{R_A}$ 中也可达。证明：可设 $A$ 只去掉一条轴 $a$。设 $U$ 是 $R_A$ 的不变子空间，$t_k$ 是第 $k$ 轴乘 $2$。若 $K_A$ 的元素 $u \colon x \mapsto x \oplus \varphi(x)w$ 不保持 $U$，由 $u t_k u^{-1}$ 与 $u^{-1} t_k u$ 保持 $U$ 得 $\varphi(w) = 0$，且对 $U$ 之外 $w_k \ne 0$ 的轴 $k$ 有 $\varphi(e_k) \odot_4 w_k = 1$。后一等式不能对两个 $\lambda$ 同时成立，所以对引理一中的每个 $s \in R$，$s$ 与 $s^{-1}$ 去掉轴 $a$ 后至少有一个可逆且保持 $U$，即 $\varphi$ 在 $U$ 上为零，或 $q$ 去掉第 $a$ 坐标后属于 $U$。若 $U$ 生成的 $R$ 不变子空间去掉轴 $a$ 后大于 $U$，则用一个这样的 $s$ 共轭另一个，可得两者都不满足的元素，矛盾。

下界。取 $G_R$ 中达到 $h = h(G_R)$ 的轴 $x_1, \dots, x_h$，其余坐标置零。对 $i < h$，在 $\{x_i, \dots, x_h\}$ 上用两条引理，得系数 $c_{i,k}$（$k > i$），$c_{i,i+1} \ne 0$。上文的 $V_1$ 不变，$E_i$ 与 $V_{i+1}$ 都改为先把前 $i$ 个坐标置零，再对 $k > i$ 分别作 $x_k \mapsto x_k \oplus \lambda \odot_4 c_{i,k} \odot_4 x_i$ 与 $x_k \mapsto x_k \oplus \lambda \odot_4 c_{i,k}$（$x_i$ 取旧值，$\lambda \in \mathbb{F}_4$）。上文的三件事照样成立，其中 $p$ 换成 $v^{-1} \cdot \eta \cdot v$，$v \in V_i$，$\eta \in E_i$ 取 $\lambda = 0$。

例：三条轴上系数矩阵各行为 $(2, 3, 1)$、$(3, 2, 1)$、$(1, 1, 1)$ 的门，与 $\Delta$ 生成保持 $x_1^3 \oplus x_2^3 \oplus x_3^3$ 的酉群 $\mathrm{GU}_3(2)$，阶为 `648`（`NUM`）。它不含剪切，但三条轴互相可达，群复杂度为 `3`；这时 $\mathcal{S}$ 有 $64 \times 27{,}892 = 1{,}785{,}088$ 个元素（`NUM`）。$\mathrm{GL}_3(\mathbb{F}_4)$ 中含 $\Delta$ 的子群共 `41` 个，只有它不能由 $\Delta$、剪切与置换生成（`NUM`）。

门不可逆时公式不能照搬：$n = 2$ 时添入 $(x_1, x_2) \mapsto (0, x_1 \oplus x_2)$，可逆元的系数矩阵仍只组成 $\Delta$，$G_R$ 没有边，但上文的 $V_1$ 与 $E_1$ 都在其中，群复杂度是 `2`。以上推导未形式化，不计入 Lean 验证。

**不可逆的仿射门（`手工推导`，另用文献结果）。** 设各门都是 $\mathbb{F}_4$-仿射映射，每个可作用在任意多条轴上，$\mathcal{S}$ 由逐轴仿射幺半群与它们生成，$M$ 是全体对角矩阵（对角元可为零）与各门的 $n \times n$ 系数矩阵生成的幺半群。$c(\mathcal{S}) = 1$ 当且仅当 $M$ 中像相同的幂等元必相等：有两个不相等的 $E$、$E'$ 时，取 $w$ 使 $Ew = 0 \ne E'w$，以沿 $w$ 的平移为 $V_1$、以 $\{E, E'\}$ 为 $E_1$，上文下界的三件事照样成立，其中 $p$ 换成先施 $E$ 再平移 $w$，得 $c(\mathcal{S}) \ge 2$；否则 $\mathcal{S}$ 的 II 型子半群非周期，用 [arXiv:2110.10373v4, Theorem 2.16](https://arxiv.org/abs/2110.10373v4)。沿有向图 $D$ 的每条边 $i \to j$ 添门：全用合并 $(x_i, x_j) \mapsto (0, x_i \oplus x_j)$ 时，群复杂度是 $h(D)$；全用复制 $(x_i, x_j) \mapsto (x_i, x_i)$ 时，它是最大的互相可达类的轴数（上界用同文 Theorem 2.5），所以单向复制仍为 `1`。各门系数矩阵的秩都不超过 $\rho$ 时，$c(\mathcal{S}) \le \rho + 1$；这里用到对理想 $I$ 成立的 $c(S) \le c(I) + c(S/I)$，见 K. Auinger, "Krohn–Rhodes complexity of Brauer type semigroups", *Port. Math.* **69**, 341–360, 2012, [arXiv:1202.4982v5, Lemma 2.1](https://arxiv.org/abs/1202.4982v5)。三条轴上添入一个仿射门，系数矩阵取遍全部 $3 \times 3$ 矩阵（可逆或不可逆），不计轴的置换共得 `75` 种幺半群，群复杂度为 `1`、`2`、`3` 的各有 `19`、`40`、`16` 种（`NUM`）。以上推导未形式化，不计入 Lean 验证。

多尺度一侧，问题的一部分有确定的答案：底空间 $\mathbb{F}_4^{n}$ 上哪些粗粒化能与一个耦合幺半群对易。[§39.16](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md) 的分块粗粒化是另一个状态空间（`64` 位占据位板）上的另一个映射，连续极限也不在这里处理。

**与粗粒化对易的耦合幺半群（`手工推导`）。** 设 $X = \mathbb{F}_4^{n}$，$\mathcal{S}$ 是 $X$ 上包含逐轴仿射幺半群的任意一个变换幺半群（耦合门不限于仿射映射）。称映射 $R \colon X \to Y$ 与 $\mathcal{S}$ 对易，是指对每个 $s \in \mathcal{S}$ 都有 $R(X)$ 上的一个变换 $\rho(s)$，使 $R(x \cdot s) = R(x) \cdot \rho(s)$ 对一切 $x \in X$ 成立；这时 $\rho(s)$ 唯一，$\rho$ 是幺半群同态。称一组轴 $Q$ 是自主的，是指每个 $s \in \mathcal{S}$ 作用之后 $Q$ 中各轴的新值只依赖 $Q$ 中各轴的旧值。则与 $\mathcal{S}$ 对易的映射恰是下面这种：先只保留某个自主轴集 $Q$ 上的坐标，再作一个单射。

证明。“$R(x) = R(x')$”是 $X$ 上的等价关系，记作 $x \sim x'$；$R$ 与 $\mathcal{S}$ 对易当且仅当 $x \sim x'$ 推出 $x \cdot s \sim x' \cdot s$。设 $R$ 与 $\mathcal{S}$ 对易。逐轴仿射幺半群含全部平移，所以 $x \sim x'$ 当且仅当 $x \oplus x' \sim 0$；记 $K = \{v : v \sim 0\}$，则 $v, w \in K$ 时 $v \oplus w \sim w \sim 0$，$K$ 对加法封闭。逐轴仿射幺半群又含全部对角乘子 $x \mapsto (a_1 \odot_4 x_1, \dots, a_n \odot_4 x_n)$，其中 $a_i \in \mathbb{F}_4$ 可以为零；它们保持 $0$，所以把 $K$ 映入 $K$。取只保留第 $i$ 条轴的乘子，知 $v \in K$ 时 $v$ 在第 $i$ 条轴上的分量（其余坐标为零）也在 $K$ 中；$K$ 中只在第 $i$ 条轴上非零的向量连同 $0$ 对加法与 $\mathbb{F}_4$ 的乘法封闭，所以要么只有 $0$，要么是整条轴。于是 $K$ 恰由某个轴集 $Z$ 之外坐标全为零的向量组成，$x \sim x'$ 当且仅当二者在 $Z$ 的补集 $Q$ 上处处相同；$R$ 就是“保留 $Q$ 上的坐标”后接一个单射。此时 $\sim$ 在每个 $s \in \mathcal{S}$ 下不变，正是说 $Q$ 自主。反过来，$Q$ 自主时，保留 $Q$ 上的坐标与 $\mathcal{S}$ 对易，后接单射不改变这一点。

三条推论。其一，把一个块里各原胞的取值相加、取多数或作任何别的合并的粗粒化，都不与未耦合的 $\mathcal{M}_{4096}^{N^3}$ 对易，因而不与它在同一状态空间上的任何扩张对易；能对易的只有抽取，即保留一部分轴、丢弃其余，至多再作一次单射的重新标记。这里要求的是幺半群的每个元素都对易，比单独一条演化规则与粗粒化对易要强。其二，对上一段的 $\mathcal{S}_{D,\Pi}$，轴集 $Q$ 自主当且仅当 $Q$ 在 $\Pi$ 下不变，且 $D$ 中没有从 $Q$ 之外指向 $Q$ 之内的边；这时 $\rho$ 把 $\mathcal{S}_{D,\Pi}$ 满射到由 $Q$ 上的逐轴仿射幺半群、$D$ 中两端都在 $Q$ 内的边的剪切与 $\Pi$ 在 $Q$ 上的限制生成的幺半群。所以只要每一对相邻原胞之间都有双向剪切，只保留一部分原胞的抽取就不对易；若全部轴经剪切互相可达，对易的映射只有单射与常值映射。其三，逐级对易的耦合在不同层级的原胞之间只能单向，由粗格点指向细格点（同一层级的原胞之间可以双向耦合），如下。

取 $N = 2^L$ 与周期晶格 $\Lambda_L = (\mathbb{Z}/2^L)^3$，每个原胞 $p \in \Lambda_L$ 有三条轴 $(p, j)$，$j \in \{1, 2, 3\}$ 是取向。原胞 $p$ 的层级 $\nu(p)$ 是使 $p \in 2^m \Lambda_L$ 的最大的 $m \le L$；原点的层级为 $L$，至少有一个奇坐标的原胞层级为 `0`。设耦合由轴间剪切与保持原胞层级的轴置换给出。保留 $2^m \Lambda_L$ 中原胞的抽取对每个 $1 \le m \le L$ 都与幺半群对易，当且仅当没有剪切从层级较低的原胞指向层级较高的原胞：若 $\nu(p) < \nu(p')$，取 $m = \nu(p')$，从 $p$ 到 $p'$ 的边就从被丢弃的原胞指向被保留的原胞；反过来，层级不升的边不会从 $2^m \Lambda_L$ 之外指向其内。最近邻的一种取法（相邻指在 $2^m \Lambda_L$ 内相邻，含对角方向）是有向图 $D_L$：对每个层级 $m < L$ 的原胞 $p'$、每个 $\delta \in \{-1, 0, 1\}^3$ 使 $p = p' + 2^m \delta$ 的层级大于 $m$、每个取向 $j$，连一条边 $(p, j) \to (p', j)$，重合的边只连一次。记 $\mathcal{S}_L$ 为逐轴仿射幺半群与 $D_L$ 的全部剪切生成的幺半群。它有四条性质。

1. 立方对称：$D_L$ 在固定原点的 `48` 个立方体对称（三个坐标的带号置换）下不变，无论这些对称是否同时置换三个取向。$D_L$ 在晶格平移下不是不变的，含不同原胞之间剪切的别的取法也做不到：平移不变且逐级对易的耦合不含不同原胞之间的剪切，因为把一条胞间剪切平移到终点为原点，它就从层级较低的原胞指向层级最高的原胞，而上面的判据不允许这样的边。
2. 逐级对易：$D_L$ 的边严格降低层级，所以每个 $2^m \Lambda_L$ 上的轴集都自主；把 $2 \Lambda_L$ 与 $\Lambda_{L-1}$ 等同（$p = 2u$，$\nu_L(p) = \nu_{L-1}(u) + 1$）时，$D_L$ 中两端都在 $2 \Lambda_L$ 内的边恰是 $D_{L-1}$ 的边。于是 `1 : 2` 抽取给出一串满同态 $\mathcal{S}_L \twoheadrightarrow \mathcal{S}_{L-1} \twoheadrightarrow \cdots \twoheadrightarrow \mathcal{S}_0 = \mathcal{M}_{4096}$，每一步都与状态的抽取对易。
3. 非可分：$\mathcal{S}_L$（$L \ge 1$）含原胞之间的剪切，不是各原胞幺半群的直积。
4. 群复杂度：$D_L$ 没有有向圈，最长的有向路从原点出发逐级下降，经过 $L + 1$ 条轴，所以 $c(\mathcal{S}_L) = L + 1 = \log_2 N + 1$，即尺度的层数。

八原胞时 $L = 1$：$\delta$ 有 `26` 种取法，但边只有原点原胞向其余七个原胞各取向各发的一条，共 `21` 条。$D_1$ 的有向路都只有一条边，这时 $\mathcal{S}_1$ 恰由如下映射组成：每条轴的新值等于它自己旧值的一个倍数，加上有边指向它的各条轴旧值的倍数，再加一个常数，各系数在 $\mathbb{F}_4$ 中任取。这些映射对复合封闭并含全部生成元；反过来，先在每条被指向的轴上乘以它自己的系数并加上各源轴的倍数（剪切用源轴上的乘子共轭，就得到加倍数的剪切），再在各源轴上作逐轴仿射映射，最后加上常数，就把这样的映射写成生成元的乘积。所以 $\lvert\mathcal{S}_1\rvert = 4^{24 + 24 + 21} = 2^{138}$，它经抽取满射到原点原胞上的 $\mathcal{M}_{4096}$，群复杂度为 `2`。以上推导均未形式化，不计入 Lean 验证。**占据位板上的 `1 : 2` 读出（`手工推导`）。** 若把[§39.16](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md)占据位板的体素位 $x+4y+16z$ 与四进制数字相同的状态等同，让 $T_H$ 搬动被占据的位置（这是另加的读法，§39.16 把位板与状态空间分作两种载体），则 `4096` 枚映射中与存在读出 $\mathsf{Coarsen}_{\exists}$ 对易的，恰是三个乘子都取自 $\{0,1\}$ 的 `512` 枚。同一卦限的两枚单点位板读数相同，搬动后读数仍须相同，所以对易的映射不拆开卦限；反之，不拆开卦限的映射逐点取并即得对易。例如 `2688`（三轴都乘 $\omega$）把同一卦限的位置 `0` 与 `1` 送到 `0` 与 `2`，就不对易。边长 $2^L$ 的位板上，与全部 $L$ 级存在读出对易的位置映射组成一个幺半群，即深度为 $L$ 的八叉树的自同态幺半群：在 $(8^L-1)/7$ 个内部节点上各自任选子节点的 $8^8$ 种映射之一，共 $8^{8(8^L-1)/7}$ 个元素。它含立方体的 `48` 个对称，$L\ge3$ 时能把一个原胞的内容搬进另一个原胞。这些推导同样未形式化。

第 3 款的另一半，即降秩向辐射环写出多少熵，在香农熵的层面也有确定的答案；[§34.10](ch34-s22-memory-renormalization-and-learning.md#sec-ch34-memory-renormalization-and-learning) 对确定性读出给出的热量下界 $k_B T \ln 2 \cdot H(H \mid Q)$ 是它在抹除记录时的对应物。

**降秩写入辐射环的熵（`手工推导`）。** 设 $s$ 是非空有限集 $X$ 上的任意一个变换（可以是任何耦合幺半群的元素），随机变量 $\xi$ 按先验分布 $p$ 取值于 $X$。把辐射环看作有限集 $E$，其中非空子集 $E_0 \subseteq E$ 是还能接收记录的环态。用环可逆地实现 $s$，是指 $X \times E$ 上有一个双射 $\Phi$，对一切 $x \in X$ 与 $e \in E_0$ 有 $\Phi(x, e) = (x \cdot s, \varepsilon(x, e))$；对 $E_0$ 之外的 $e$ 不作要求。记 $f_{\max}$ 为 $s$ 的最大纤维的元素个数，$H(\xi \mid \xi \cdot s) = H(\xi) - H(\xi \cdot s)$ 为条件熵，单位是比特。

1. 容量。这样的 $\Phi$ 存在，当且仅当 $\lvert E \rvert \ge f_{\max} \lvert E_0 \rvert$：$\Phi$ 在 $X \times E_0$ 上是单射，当且仅当对每个 $y$，$\varepsilon$ 在“$y$ 的纤维 $\times\, E_0$”上是单射；有限集上的单射总能扩成双射。所以每个环态都要接收记录（$E_0 = E$）时，只有双射 $s$ 能实现。
2. 下界。环的初态 $\eta$ 取值于 $E_0$ 且与 $\xi$ 独立时，环的末态 $\varepsilon(\xi, \eta)$ 满足

   $$
   H(\varepsilon(\xi, \eta)) - H(\eta) \;\ge\; H(\xi \mid \xi \cdot s).
   $$

   因为 $(\xi \cdot s, \varepsilon(\xi, \eta))$ 是 $(\xi, \eta)$ 的单射函数，$H(\xi \cdot s, \varepsilon) = H(\xi) + H(\eta)$，而 $H(\varepsilon) \ge H(\varepsilon \mid \xi \cdot s) = H(\xi \cdot s, \varepsilon) - H(\xi \cdot s)$。$\Phi$ 是双射，系统与环合在一起的熵不变；增加的是环自身的熵。
3. 复位环上的最小值。设 $E_0$ 只有一个复位态 $e_0$（按第 1 条，$\lvert E \rvert \ge f_{\max}$）。对每个概率为正的 $y$，把 $\xi$ 在 $\xi \cdot s = y$ 条件下的分布按从大到小排成 $p_y^{\downarrow}(1) \ge p_y^{\downarrow}(2) \ge \cdots$（不足 $f_{\max}$ 项时补零），并记 $m_p(k) = \sum_y P(\xi \cdot s = y)\, p_y^{\downarrow}(k)$。则对一切实现，$H(\varepsilon(\xi, e_0)) \ge H(m_p)$，等号由“把每条纤维中概率第 $k$ 大的元素记成第 $k$ 个环态”取到；并且 $H(m_p) \ge H(\xi \mid \xi \cdot s)$，等号成立当且仅当各个 $p_y^{\downarrow}$ 全都相同。证明：记 $q$ 为 $\varepsilon(\xi, e_0)$ 的分布，按从大到小排列。$\varepsilon$ 在每条纤维上是单射，所以任意 $k$ 个环态的 $q$-概率之和不超过 $\sum_y P(\xi \cdot s = y) \sum_{j \le k} p_y^{\downarrow}(j) = \sum_{j \le k} m_p(j)$，即 $D_k := \sum_{j \le k} (q(j) - m_p(j)) \le 0$；设 $q$ 恰有 $\ell$ 项为正，则 $\sum_{j \le \ell} m_p(j) \ge 1$，$m_p$ 也只在前 $\ell$ 项为正，$D_\ell = 0$。对凹函数 $\varphi(t) = -t \log_2 t$ 用切线不等式 $\varphi(m_p(j)) \le \varphi(q(j)) + \varphi'(q(j))\,(m_p(j) - q(j))$ 并分部求和，得 $H(q) - H(m_p) \ge \sum_{j \le \ell} \varphi'(q(j))\,(q(j) - m_p(j)) = \sum_{k < \ell} \bigl(\varphi'(q(k)) - \varphi'(q(k+1))\bigr) D_k \ge 0$，因为 $\varphi'$ 递减而 $q$ 递减，每个括号都不大于零。第二个不等式是熵的凹性，等号条件是严格凹性。
4. 可加性。先作用 $s$ 再作用 $t$ 时，$H(\xi \mid \xi \cdot s \cdot t) = H(\xi \mid \xi \cdot s) + H(\xi \cdot s \mid \xi \cdot s \cdot t)$。所以第 2 条的下界沿任何分解逐段相加（每一段用与该段输入独立的环态），总量只依赖乘积与先验，不依赖分解的方式；第 3 条的最小值则不必逐段相加。
5. 仿射元素。$X = \mathbb{F}_4^{n}$、$s$ 是线性部分的秩为 $r$ 的仿射映射（耦合与否均可）时，纤维恰是核的陪集，各有 $4^{n-r}$ 个元素，所以 $H(\xi \mid \xi \cdot s) \le 2(n - r)$，等号成立当且仅当 $p$ 在每个概率为正的陪集上均匀。均匀先验下第 2 条的下界与第 3 条的最小值都恰为 $2(n - r)$ 比特：单原胞的降秩阶梯 $r = 2, 1, 0$ 给出 `2`、`4`、`6` 比特，八原胞底空间上的常值映射给出 `48` 比特。先作用支撑为 $S_1$ 的单原胞元素、再作用支撑为 $S_2$ 的单原胞元素时，乘积的支撑是 $S_1 \cap S_2$（式 (38.58.7)），均匀先验下两段各写出 $2(3 - \lvert S_1 \rvert)$ 与 $2(\lvert S_1 \rvert - \lvert S_1 \cap S_2 \rvert)$ 比特，合计 $2(3 - \lvert S_1 \cap S_2 \rvert)$。先验不均匀时下界可以严格更小，例如先验集中在一个点上时为零。

把环中的比特换算成热量，沿用 [§34.10](ch34-s22-memory-renormalization-and-learning.md#sec-ch34-memory-renormalization-and-learning) 的等温抹除下界与[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)所引的兰道尔原理（Landauer 1961；Bennett 1973；`文献结果，未在本书形式化`）：设环从复位态出发。此后若在温度 $T$ 的热库中把这段记录复位，只对环操作时放出的热量至少为 $k_B T \ln 2$ 乘以记录的熵，可以把留在系统里的 $\xi \cdot s$ 用作旁信息时至少为 $k_B T \ln 2 \cdot H(\xi \mid \xi \cdot s)$，后者即 §34.10 的情形；把辐射环本身读作热库则属 `MODEL`（[§38.55](ch38-s55-completely-endogenous-non-float-ai-inside-throat42-and-landauer-learning.md)）。以上推导均未形式化，不计入 Lean 验证。

::: {.problem #prob-ch38-closed-4096-quantum-superposition-and-multi-cell-tensor title="超越 2197 维商表示像的有理幺半群代数内生振幅动力学、多尺度耦合幺半群重整化与克罗恩—罗兹降秩热力学界（OPEN）"}
将单原胞闭合 `4096` 状态变换幺半群模型 $\mathfrak{M}_{4096\text{-}\star}$ 推向完整量子振幅叠加与多原胞耦合网络时，三项前沿课题严格保持开放（`OPEN`）：

1. **有理幺半群代数的内生振幅动力学**：将每枚 $H \in \mathcal{M}_{4096}$ 提升为逐轴分解的计算基算符 $\widehat{T}_H\lvert x\rangle := \lvert T_H(x)\rangle$，诱导出维数 $13^3 = 2{,}197 < 4{,}096$、核维数 `1,899` 的满射商表示 $\Phi_{\mathbb{C}} \colon \mathbb{C}[\mathcal{M}_{4096}] \twoheadrightarrow \mathcal{A}_{4096} := \operatorname{span}_{\mathbb{C}}\{\widehat{T}_H \colon H \in \mathcal{M}_{4096}\} \subset \operatorname{End}(\mathbb{C}^{64})$（例如 $\mathbb{C}[\mathcal{M}_{4096}]$ 中两道互异形式和 $\sum_{b=0}^{63}[b]$ 与 $\sum_{b=0}^{63}[1344+b]$ 均映为全 `1` 矩阵 $\lvert\mathbf{1}_{64}\rangle\langle\mathbf{1}_{64}\rvert$，表明双探针忠实性针对单枚幺半群元而非形式线性组合）；在单轴 `1 + 3` 沃尔什基下 $\mathcal{A}_{16}$ 恰为完整分块下三角矩阵代数，故尽管 $1349 = (21,5)$ 上的 $(\widehat{T}_{1344} + i\widehat{T}_{1349})/\sqrt{2}$ 等叠加（系数含 $\sqrt{2}$；系数取自 $\mathbb{Q}(i)$ 的同类例子是 $(3\widehat{T}_{1344} + 4i\widehat{T}_{1349})/5$）已可纠缠双轴，且有理表示投影对 $K_\pm = (\widehat{T}_{1344} \pm \widehat{T}_{1349})/2 \in \Phi_{\mathbb{C}}(\mathbb{Q}[\mathcal{M}_{4096}])$ 已满足 $K_+^\dagger K_+ + K_-^\dagger K_- = I_{64}$，$\mathcal{A}_{4096} = \mathcal{A}_{16}^{\otimes 3}$ 的分块对角幺正群已确定为 $\mathcal{A}_{4096} \cap \mathrm{U}(64) \cong \mathrm{U}(1) \times \mathrm{U}(3)^3 \times \mathrm{U}(9)^3 \times \mathrm{U}(27)$（`手工推导`，见本框之前的“有理系数能给出什么、不能给出什么”一段），且算符取自 $\mathcal{A}_{4096}$ 的 CPTP 信道亦已由标准克劳斯—崔理论（`文献结果`，[§4.1](ch04-s01-pure-and-mixed-states.md)）即 $\sum_j K_j^\dagger K_j = I_{64}$（等价于崔矩阵半正定、$\operatorname{Tr}_{\mathrm{out}}(C_{\mathcal{E}}) = I_{64}$ 且 $\operatorname{im}(C_{\mathcal{E}}) \subseteq \operatorname{vec}(\mathcal{A}_{4096})$，而 $\widehat{T}_{42}^\dagger\widehat{T}_{42} \neq I_{64}$、未归一化整系数表示矩阵族 $\Phi_{\mathbb{C}}(\mathbb{Z}[\mathcal{M}_{4096}])$ 在满足 $\sum_j K_j^\dagger K_j = I_{64}$ 时退化为单一带号置换）完备刻画。有理系数的能力与限度也已定出（`手工推导`，见同一段）：有理正交步在相应的实群中稠密，并以显式误差逼近连续演化；非零有理反对称矩阵的指数在非零有理时刻不是有理矩阵；实系数的元素中没有平方为 $-1$ 的；有理投影上的可加权重在 `9`、`27` 维块上必为迹形式（系数取 $\mathbb{Q}(i)$ 时同样），在 `3` 维块上两种系数都不必如此。与全部可逆元对易的实正交步在每块上只是 $\pm 1$，与全部可逆元对易的幺正演化只在八块上各乘一个相位，相对速率不受约束，所以单位群的对称性选不出无限阶的有理步，也选不出复结构或相对相位速率。真正保持开放的是：用什么不外加参数的原则选出这样的步、复结构或相对相位速率，使闭合演化律跨非对易观测基恢复连续复相位干涉与玻恩跃迁权重；以及自然界是否采用这样的步与权重（`MODEL`）；
2. **耦合多原胞同像幺半群的多尺度重整化相容性与连续规范／洛伦兹涌现**：在单原胞上，$\mathcal{M}_{4096}^\times = \mathrm{Aff}(\mathbb{F}_4)^3$ 是逐轴 $\mathbb{F}_4$-仿射群（可逆元 $1345 = (21,1)$ 将 $0 \mapsto 1$，仅有无平移的 $3^3 = 27$ 枚 $(\mathbb{F}_4^\times)^3$ 可逆元固定 $0$ 并呈 $\mathbb{F}_4$-线性），沿 $(\mathbb{F}_4^\times)^3 < \mathrm{Aff}(\mathbb{F}_4)^3 < \mathrm{Aff}(2,\mathbb{F}_2)^3 < \mathrm{Aff}(6,\mathbb{F}_2) = \mathrm{GL}(6,\mathbb{F}_2) \ltimes \mathbb{F}_2^6$ 嵌入（阶数 $27 < 1{,}728 < 24^3 = 13{,}824 < 64 \times 20{,}158{,}709{,}760 = 1{,}290{,}157{,}424{,}640$，外围含 $2^{42}$ 枚 $\mathbb{F}_2$-仿射自同态），而对于作用在固定 `48-bit` 八原胞基底状态空间 $X_8 = \{0,\dots,63\}^8 = \mathbb{F}_4^{24}$ 上的变换族（区别于[§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md)的 `96-bit` 八原胞双帧／算子寄存器载体 $8 \times 12 = 96\text{ bits}$，其中无耦合 $\mathcal{M}_{4096}^8 \subset \mathrm{End}_{\mathrm{set}}(X_8)$ 满足 $\lvert\mathcal{M}_{4096}^8\rvert = 2^{96}$），破缺晶格对称的有限耦合扩张已具显式初等构造（`NUM`：以固定邻边剪切共轭 $\mathcal{M}_{4096}^8$ 已给出 $\mathrm{End}_{\mathrm{set}}(X_8)$ 内零未用码的 $2^{96}$ 元耦合变换幺半群，添入单条邻胞 $\mathbb{F}_4$ 轴互换在允许未用码下以 `97 bits` 容纳 $X_8$ 上 $31\times 2^{92}$ 映射，添入单条相邻轴 $\mathbb{F}_4$ 剪切则给出真变换超幺半群 $\mathcal{M}_{4096}^8 \subsetneq \mathcal{S} \subseteq \mathrm{End}_{\mathrm{set}}(X_8)$ 的零未用码 $2^{98}$ 元闭合族——此乃保持原 $X_8$ 作用的真变换超幺半群 $\mathcal{M}_{4096}^8 \subsetneq \mathcal{S} \subseteq \mathrm{End}_{\mathrm{set}}(X_8)$ 之最小零未用码二幂基数，因 $X_8$ 上同步左乘 $\omega$ 仅固定全零常值映射故强制 $\lvert\mathcal{S}\rvert \equiv 1 \pmod 3$ 而排除 $X_8$ 上的 $2^{97}$，尽管改变或脱离原作用的抽象外部扩张如 $\mathcal{M}_{4096}^8 \times C_2$ 或 $\mathcal{M}_{4096}^8 \rtimes C_2$ 基数为 $2^{97}$）；对底空间 $\mathbb{F}_4^{n}$ 上的粗粒化，构造问题已有答案（`手工推导`，见本框之前的“与粗粒化对易的耦合幺半群”一段）：与包含逐轴仿射幺半群的幺半群的每个元素都对易的粗粒化，至多相差一次单射的重新标记，只有保留自主轴集的抽取；$N = 2^L$ 的周期晶格上有以原点为中心保持立方对称、逐级与 `1 : 2` 抽取对易的分层耦合幺半群塔 $\mathcal{S}_L \twoheadrightarrow \cdots \twoheadrightarrow \mathcal{S}_0 = \mathcal{M}_{4096}$，群复杂度 $c(\mathcal{S}_L) = L + 1$；平移不变且逐级对易的耦合不含胞间剪切。若把状态读作[§39.16](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md)占据位板上的位置，则整体上保持立方对称、能在原胞之间搬运内容且与 `1 : 2` 存在读出逐级对易的位置变换幺半群存在，但它不能包含全部 `4096` 枚映射（`手工推导`，见本框之前的“占据位板上的 `1 : 2` 读出”一段）。真正保持开放的是在大尺度 $N^3$ 晶格上构造保持立方对称、同 §39.16 的 `1 : 2` 多尺度重整化同态对易的多原胞耦合变换幺半群（不限于位置映射），使它在 $N \to \infty$ 极限下恢复连续 $\mathrm{SO}(3,1)$ 洛伦兹各向同性与非阿贝尔规范动力学；

   <a id="ch38-fixed-eight-cell-couplings"></a>

   以四元域上的二十四条轴建立八原胞坐标模型。选取两条轴作剪切或输入互换，其余二十二条轴仍可独立作仿射更新。以相邻剪切共轭对角幺半群[保持其基数](lean:D5/S3/Quantum/Algebra/AffineWalsh/CoupledLaneGenerators.card_shearConjugate)为 $2^{96}$，同时[使一条轴的输出依赖另一条轴](lean:D5/S3/Quantum/Algebra/AffineWalsh/CoupledLaneGenerators.shearConjugate_has_cross_lane_map)。[添入互换所得闭包](lean:D5/S3/Quantum/Algebra/AffineWalsh/CoupledLaneGenerators.ncard_exchange_closure)含 $31\cdot2^{92}$ 个映射，[添入剪切所得闭包](lean:D5/S3/Quantum/Algebra/AffineWalsh/CoupledLaneGenerators.card_shear_closure)含 $2^{98}$ 个。两类互换正规形恰在所选两轴的输出都为常值时重合。

   同一载体上，任何包含全部逐轴仿射映射的变换幺半群的[基数模三余一](lean:D5/S3/Quantum/Algebra/AffineWalsh/CouplingCongruence.card_mod_three_of_affine_supermonoid)。以四元域的非恒等单位元对全部轴作倍乘，再左复合，只固定全零常值映射，其余轨道的长度均为三。因此，该载体上任何包含全部逐轴仿射映射的变换幺半群都不可能有 $2^{97}$ 个元素。

   <a id="ch38-original-eight-cell-transport"></a>

   在原来的八胞状态空间上，胞 $c$ 的第 $j$ 轴[编号为 $c+8j$](lean:D5/S3/Quantum/Algebra/AffineWalsh/EightCellAffineTransport.laneIndex_value)。因此编号 $0$ 和 $1$ 对应头两个胞的同一根轴。本章的编码[把每个原有胞更新变为相应的标量仿射更新](lean:D5/S3/Quantum/Algebra/AffineWalsh/EightCellAffineTransport.action_transport)。

   在这个编码态上，相邻剪切[把第 $1$ 坐标加到第 $0$ 坐标，固定其余坐标](lean:D5/S3/Quantum/Algebra/AffineWalsh/EightCellAffineTransport.neighboringShear_lanes)。加入这个剪切后，闭包[严格包含原幺半群](lean:D5/S3/Quantum/Algebra/AffineWalsh/EightCellAffineTransport.base_lt_shearClosure)。在同一坐标变换下，[对原作用取剪切共轭](lean:D5/S3/Quantum/Algebra/AffineWalsh/EightCellAffineTransport.conjugatedAction_eq_original_conjugate)得到上文的剪切共轭作用。若加入交换第 $0$、$1$ 坐标的置换，坐标变换[把所得闭包整体送到交换闭包](lean:D5/S3/Quantum/Algebra/AffineWalsh/EightCellAffineTransport.exchangeClosure_transport)。所以上文的 $31\cdot 2^{92}$ 也适用于原载体。

3. **多原胞非可分扩张的克罗恩—罗兹群复杂度深度与降秩阶梯 $r = 3 \to 2 \to 1 \to 0$ 的热力学耗散界**：单原胞可分核 $\mathcal{M}_{4096}$ 由相等的上下界得到[克罗恩—罗兹群复杂度为一](#sec-ch38-58-1-2)；耦合门都是可逆 $\mathbb{F}_4$-仿射门时，无论每个门作用在多少条轴上，多原胞扩张半群的圈积群层数深度也已定出，等于 $h(G_R)$，只有轴间剪切与轴置换时即 $h(D^{\Pi})$（`手工推导`，见本框之前的“剪切与轴置换耦合扩张的群复杂度”与“任意多条轴上的可逆仿射门”两段）。降秩写入辐射环的香农熵也已定出（`手工推导`，见本框之前的“降秩写入辐射环的熵”一段）：对给定的输入先验，环自身的熵至少增加 $H(\xi \mid \xi \cdot s)$，复位环上的最小值为 $H(m_p)$，均匀先验下线性部分秩为 $r$ 的仿射元素恰写出 $2(n - r)$ 比特（单原胞为 `2`、`4` 或 `6` 比特，与[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)一致）。仍待解的是：耦合门中有不可逆的 $\mathbb{F}_4$-仿射门，又不属于本框之前“不可逆的仿射门”一段已定出的情形时，或有不是 $\mathbb{F}_4$-仿射映射的门时，这一深度的一般取值；以及为辐射环导出有效温度与热流方程，使这一香农下界成为该模型内部的热力学耗散下界（[@prob-ch38-feistel-multi-cell-symplectic-yangmills-and-landauer] 第 2 款）。二者仍是待解的代数热力学问题。
:::

对于存在占据读出，[线性分类定理](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md#thm-ch39-existential-octant-linear-descent) 排除了在同一输出块内混合多个输入卦限的二元线性下降。投影塔使用全称占据读出。[其线性分类](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md#thm-ch39-full-octant-linear-descent) 允许像不包含全满块的输出行发生混合，能够达到全满块的行必须是固定全满块的可逆复制。[立方等变分类](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md#thm-ch39-cubic-linear-octant-maps) 进一步表明，在单枚 64 体素砖上，卦限 Hamming 半径一、与全部保定向旋转对易的二元线性下降只允许恒零与恒等两种粗粒映射。[精确非线性局部性定理](ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.md#thm-ch39-nonlinear-octant-voxel-radius) 给出单砖任意状态下全称占据闭邻域或运算的精确对易实现，且证明体素 Manhattan 半径四为最小值。多砖耦合动力学与连续极限问题仍开放。

---

至此，我们在单枚 `12-bit` 字上完整铸就了将 `64` 枚状态自身收为秩 `0` 常值理想 $\mathcal{I}_0$ 的 `64 × 64 = 4096` 元闭合变换幺半群 $\mathcal{M}_{4096}$：**在模型层无需任何场外时钟与外部解释器，一般变换复合 $H_2 \star H_1$ 在 $\mathcal{M}_{4096}$ 内全域闭合，而对任意基底态 $x \in \mathcal{I}_0 = \{0,\dots,63\}$，站在 $\star$ 右侧即是待塑的数据、站在 $\star$ 左侧的 $H \in \mathcal{M}_{4096}$ 即是施为的操作，基底求值本身就是左乘复合（$H \star x = T_H(x)$），可逆旋进（秩 `3`）与降秩坍缩（秩 `2, 1, 0`）同居一炉**。既然这座 `4096` 代数已具备自身闭合的操作复合，并可通过 `42` 喉口衔接带载荷余归纳按需展开流，那么人类沿用至今的传统数学大厦——逻辑与集合、算术与数论、实数分析、几何与代数拓扑以及微积分——能否直接在这套纯二进制闭合代数上重构？下一节（**[§38.59 用闭合 4096 与 42 喉口余归纳重构传统数学五大支柱](ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)**）将为第三十八章完成这一数学地基的收官答卷！

<a id="closed-4096-star-full-lab"></a>

::: {.viz src="closed-4096-transformation-monoid-homoiconicity-sandbox" height="620"}
完整交互实验室 `OMEGA//CLOSED-4096-STAR`（`NUM` / `MODEL` / `OPEN`）：自由探索 $H_2 \star H_1$ 闭合复合与左右角色互换、双探针 $(0, 21)$ 零幽灵编码还原、求值即复合 $H \star x = T_H(x)$、四级秩像集金字塔 $[1728, 1728, 576, 64]$ 以及 $2730$ 与 $42$ 在全局 $\star$ 与局部 $\circ$ 下的双面行为。
:::
