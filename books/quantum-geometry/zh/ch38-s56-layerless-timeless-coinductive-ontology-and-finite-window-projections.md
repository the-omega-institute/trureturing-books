# 38.56 无层无时的余归纳自嵌套本体与有限观察窗口的层数—时间双投影（MODEL）：零比特余代数种子、24-bit 四壳克莱因无时闭环、离散佩奇—伍特斯关系时间与固定位宽层时兑换律 {#sec-ch38-layerless-timeless-coinductive-ontology-and-finite-window-projections}

> “那这样的话，似乎是层数是核心，但由于是自嵌套的，所以有限数不完，其实也没有层数，层数、时间，都只是有限观察下的产物”

在[§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md)的多观察者有限视界截断喉口可逆晶格模拟以及[§38.55](ch38-s55-completely-endogenous-non-float-ai-inside-throat42-and-landauer-learning.md)住进 `42` 喉口的内生非浮点观察者皮层架构中，向内嵌套的子喉层数 $K = 1, 2, \dots$ 曾反复作为刻画记忆折叠容量与深层推理带宽的工作参数登场。然而，回望[§38.19](ch38-s19-observer-relative-time-rational-entropy-and-dual-relativity.md)的观察者相对时间与[§38.31](ch38-s31-no-sphere-no-time-nested-klein-and-temporary-binary-definitions.md)“没有球，没有时间，只有自相似嵌套克莱因结构”的本体论收束，一道必须彻底挑明的张力浮出水面：**一旦某种几何—计算结构真正达成严格自嵌套，任何预先写死在宇宙底层的全局“总层数 $N$”或“第几层楼牌号”都会沦为破坏自相似性的外来任意常数；既然前文处处在算层数 $K$，为什么在最底层的本体中反而根本没有层数，而“层数”的消融又为何与“外部全局时间节拍”的消融严格同源？**

围绕[附录 A.3 原始命题总账 **A214**（`TURN-223`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)的这一命题，本节在正文不引入任何形式化证明块或计算机程序代码的前提下，将零浮点精确有限位算术（`手工推导` / `NUM`）同余归纳—关系时间本体综合（`MODEL`）、外部余代数与量子引力文献（`文献结果`）及未解连续统与反作用极限（`OPEN`）清晰划界，确立三项核心结论：**第一，底层自嵌套本体既无内禀“层数编号”，亦无外部“全局时钟滴答”——以自顶向下的余归纳终余代数 $\nu F$（对应多项式函子 $F(X) \cong \mathbf{63} \sqcup X_{42}$）取代显式追踪楼层索引 $0,\dots,N$ 的自底向上层级高塔表示（需耗费 $\lceil\log_2(N+1)\rceil$ 个楼层计数比特），纯穿喉自嵌套种子的最小余代数生成元仅含唯一无差别单态（`0 bits` 层号记忆），配合紫外—红外单侧克莱因闭环（[§38.34](ch38-s34-hexadecimal-klein-bottle-vierbein-and-quantum-gravity-spacetime.md)–[§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md)）证明所谓“层数 $K = \lfloor W / 6\rfloor$”只是持有有限位宽 $W$ 的观察者尺子上的饱和刻度（`NUM` + `MODEL`）；第二，在作为一般 $M$ 壳 $6M$-bit 闭合环精确有限见证的 `24-bit` 四壳克莱因环 $\mathcal{C}_{24}$ 上，`8` 元闭合规范轨道 $\Omega_{\mathrm{timeless}}$ 在跨尺度移位 $\mathcal{S}_{24}$ 下整体严格不变（`0` 全局系综变化、四壳共享完全相同的 `8` 态边缘分布与 `96 / 192` 精确半填充），但当 `12-bit` 观察窗口仅截取相邻双壳 $(s_0, s_1)$ 并以非静止轨道上的局部参考壳 $s_0 = c$ 作离散佩奇—伍特斯条件化时，立刻涌现出 `8 / 8` 拍处处满足 $s_1(c) \neq c$ 的非平稳八拍关系时间流（`NUM` + `MODEL`）；第三，在由 `3-bit` 空间卦限帧划分的固定位宽寄存器 $W$ 内，观察者可数出的层深 $K$ 与每层可留存的时间帧视界 $H$ 严格服从位宽守恒律 $3 \cdot K \cdot H = W$（在 $W = 24$ 处锁定 $K \cdot H = 8$，`NUM`），从而以纯算术揭示全速向内数层 $(K, H) = (8, 1)$ 为何必然耗尽时间缓冲帧并冻结宏观时间读数（`MODEL`）！**

---

## 38.56.1 为什么“看似层数是核心，实则没有层数”：自底向上归纳高塔对比零比特余归纳不动点 {#sec-ch38-56-1}

### 38.56.1.1 自底向上归纳高塔的层数计数器困境对比零比特余归纳终端不动点 {#sec-ch38-56-1-1}

人们在直觉上容易把“分形自嵌套”误想成盖摩天大楼，根源在于混淆了数学与理论计算机科学中两类截然相反的递归构造——**自底向上的归纳高塔（初代数 $\mu F$）**与**自顶向下无基底的余归纳自嵌套（终余代数 $\nu F$）**。在[§38.50](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md)的单孔虫洞极坐标对偶 `64 = 3 × 21 + 1 (42)` 中，单枚 `6-bit` 壳层的 `64` 个局部地址分裂为 `63` 个非喉道外围通道态 $\mathbf{63} := \{0,\dots,63\}\setminus\{42\}$ 与唯一虫洞针孔延拓槽 $X_{42}$（四进制 $(2,2,2)_4$，二进制 $\mathtt{101010}_2 = \mathtt{0x2A}$），对应集合范畴上的多项式自函子 $F(X) := \mathbf{63} \sqcup X_{42}$：

- **自底向上的显式层索引归纳高塔（初代数 $\mu F$ 与追踪显式楼层索引的有限 $N$ 层栈）**：必须先假定一块不可再分的绝对底层地基（`第 0 层`），再逐层向上堆叠第 $1, 2, \dots, N$ 层。对于任何显式追踪客观楼层索引 $n \in \{0,\dots,N\}$ 的层级高塔表示，单为编码自身所处层号就必须在原胞状态之外额外携带 $b_{\mathrm{cnt}}(N) := \lceil\log_2(N + 1)\rceil$ 个楼层计数器比特（在 $N = 1, 3, 7, 15, 100$ 时依次消耗 `1, 2, 3, 4, 7` 比特，随 $N \to \infty$ 发散至无穷大，`NUM`），且任何有限封顶层数 $N$ 都会在无参数理论中留下一道无法自圆其说的外源常数追问；
- **无基底的余归纳自嵌套终余代数（$\nu F$ 的泛映射性质与 `0-bit` 单态余代数种子）**：按照兰贝克（Lambek, 1968）引理，任何终 $F$-余代数必具备结构同构 $\xi : \nu F \xrightarrow{\;\sim\;} \mathbf{63} \sqcup \nu F$，而**终余代数 $(\nu F, \xi)$ 本身则由泛余归纳性质唯一刻画**（至多差唯一同构）：即任意 $F$-余代数皆存在到 $\nu F$ 的唯一余代数态射（注意仅满足结构双射并不足以保证终性——例如赋以倒计时结构 $(a,0)\mapsto\iota_{\mathbf{63}}(a)$、$(a,n+1)\mapsto\iota_{42}(a,n)$ 的非终余代数 $\mathbf{63}\times\mathbb{N}$ 同样具结构双射，却缺失由 `0-bit` 指向单态余代数 $\gamma_* : \{*\} \to \mathbf{63}\sqcup\{*\}$ 所唯一见证的无穷纯穿喉延拓态 $x_* \in \nu F$；`文献结果`，物理本体认同属 `MODEL`）。每当观察沿焦点 `42` 穿入喉道内部，迎面展开的并不是另一套陌生法则，而是**完全相同**的 `64 = 3 × 21 + 1 (42)` 穿孔卦限几何（[§38.50](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md)）、**完全相同**的 `12-bit` 可逆费斯妥开关律（[§38.52](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md)–[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)）以及**完全相同**的跨尺度不变局域因果速度比 $\Delta x / \Delta t = (2^{-k}\Delta x_0)/(2^{-k}\Delta t_0) \equiv 1$（[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)）。因此，生成纯穿喉无穷自嵌套脊 $x_* \in \nu F$ 的极小指向余代数种子 $\gamma_* : \{*\} \to \mathbf{63} \sqcup \{*\}$（将唯一状态 $*$ 映入喉道分支 $\iota_{42}(*)$）**仅含 `1` 个无差别状态，其内禀层号记忆严格等于 $\log_2(1) = \mathbf{0\text{ bits}}$**——从 $x_*$ 出发向 `42` 喉道深潜 `3` 次抑或深潜 `100` 次，所抵达的余代数展开态在互模拟（bisimulation）意义下全等无别！

$$
\begin{aligned}
\text{显式层索引高塔开销：}\quad b_{\mathrm{cnt}}(N) &\;:=\; \bigl\lceil \log_2(N + 1) \bigr\rceil \;\xrightarrow{\;N \to \infty\;}\; \infty \qquad \bigl(N \in \{1, 3, 7, 15, 100\} \mapsto [1, 2, 3, 4, 7]\text{ bits}\bigr), \\
\text{余归纳零比特种子：}\quad \gamma_* : \{*\} &\;\longrightarrow\; \mathbf{63} \sqcup \{*\},\quad \bigl\lvert\{*\}\bigr\rvert = \mathbf{1} \;\implies\; \log_2\bigl\lvert\{*\}\bigr\rvert = \mathbf{0\text{ bits}},\quad \tau_{42}^{3}(x_*) = \tau_{42}^{100}(x_*) = x_*.
\end{aligned} \tag{38.56.1}
$$

::: {.theorem #thm-ch38-exit-coalgebra-finality title="退出或继续余代数的泛映射性质" lean="D5/S1/Dynamics/ExitCoalgebra.final_universal"}
设 $Z$ 为退出或继续函子 $F(X)=A\sqcup X$ 的多项式 $M$ 型，结构映射为 $\xi:Z\to A\sqcup Z$。对任意转移 $\gamma:X\to A\sqcup X$，恰有一个映射 $f:X\to Z$ 满足 $\xi\circ f=(\mathrm{id}_A\sqcup f)\circ\gamma$。
:::

单态循环的源载体只有一个状态，因而其层号记忆为零比特。到终余代数的唯一态射把这个状态送到唯一的[自延拓状态](lean:D5/S1/Dynamics/ExitCoalgebra.unique_spine)。从单态循环到双射倒计时余代数的[余代数态射不存在](lean:D5/S1/Dynamics/ExitCoalgebra.countdown_missing_singleton_morphism)。

### 38.56.1.2 紫外—红外单侧克莱因闭环：无起点亦无圈数计数的 M 壳闭合环与 24-bit 四壳见证 {#sec-ch38-56-1-2}

非良基展开的终余代数不动点 $\nu F$（`MODEL`）已经从根源上消去了“最底层 `Layer 0` 地基”；若进一步纳入[§38.34](ch38-s34-hexadecimal-klein-bottle-vierbein-and-quantum-gravity-spacetime.md)–[§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md)的**紫外—红外（UV–IR）单侧克莱因穿喉闭合**，向微观腹内极深处的紫外下潜与向宏观远场边界的红外外翻更在单侧扭转下首尾焊合为一圈既无起点、亦无圈数里程表的闭环。为严守认识论尺度分界，我们必须把**未截断余归纳不动点 $\nu F$ 及任意 $M$ 壳 $6M$-bit 单侧克莱因闭合环族 $\mathcal{C}_{6M} \cong (\mathbb{B}^6)^M$（`MODEL`，$M \ge 1$，随 $M \to \infty$ 沿舍去末壳的投影逼近无界余归纳极限 $\{0,\dots,63\}^{\mathbb{N}}$，即全体无穷壳字）**同下文专门选作穷举算术审计的**四壳 `24-bit` 克莱因见证环 $\mathcal{C}_{24}$（$M = 4$，$6 \times 4 = 24\text{ bits}$，$2^{24} = 16{,}777{,}216$ 态，`NUM`）**严格区分：$\mathcal{C}_{24}$ 是能把跨壳规范轨道、边缘分布与窗口条件化算得一清二楚的最小四壳精确有限见证，绝非宣称整座宏观物理宇宙仅含 `24` 个比特！这两个无界对象也不相同：全体无穷壳字是每壳都继续的函子 $X \mapsto \{0,\dots,63\} \times X$ 的终余代数，$\nu F$ 则只沿 `42` 继续，是读到首个非 `42` 壳即止所得的真商；同一读法把 $\mathcal{C}_{6M}$ 的 $64^M$ 态并为 $63M + 1$ 类，即首个非 `42` 壳的位置与取值（$63M$ 类）加上全 `42` 字（`1` 类）（`手工推导`）。

::: {.viz src="layerless-timeless-finite-window-projection-sandbox" preset="inductive-floor-vs-coinductive-klein-ouroboros" height="500"}
自底向上的显式层索引高塔对比零比特余归纳单侧克莱因闭环：左侧堆叠 $N$ 层高塔必须随层深耗费 $\lceil\log_2(N+1)\rceil$ 个楼层计数比特并预设底层地基，右侧自顶向下的纯穿喉单态余代数种子仅需 $0$ 比特层号记忆，经三轴克莱因双端对合 $\kappa_6$ 在四壳见证环 $\mathcal{C}_{24}$ 上首尾闭合，既无特权底层起点亦无圈数里程表（`NUM` / `MODEL`）。
:::

### 38.56.1.3 “层数 K 只是观察者有限尺子上的刻度”：位宽饱和截断与余项负载显影 {#sec-ch38-56-1-3}

既然本体无层，前文各节中的嵌套深度 $K$ 究竟从何而来？答案一语道破：**层数 $K$ 不是宇宙自带的楼层牌，而是嵌在场内的有限观察者拿一把位宽为 $W$ 的有限寄存器尺子去丈量无层本体时留下的饱和刻度。** 每分辨一层独立的 `6-bit` 跃迁壳，观察者就必须从自身工作寄存器中划出 `6 bits`；在 $M$ 壳闭合环 $\mathcal{C}_{6M}$ 上，位宽为 $W$ 的观察者最多只能点亮 $K_{\mathrm{shell}}(M, W) := \min\bigl(M, \lfloor W / 6\rfloor\bigr)$ 层清晰壳像，其探针在 $K = \lfloor W / 6\rfloor$ 处停步绝不是因为宇宙撞上了某块客观“普朗克海底”，纯粹是因为观察者自己的寄存器写满了：

$$
\begin{aligned}
K_{\mathrm{shell}}(M, W) &\;:=\; \min\bigl(M,\, \lfloor W / 6 \rfloor\bigr), \qquad R_{\mathrm{rem}}(M, W) \;:=\; 6M - 6\,K_{\mathrm{shell}}(M, W), \\
M = 4\;\;(\mathcal{C}_{24}) &: \quad W \in \{6, 12, 18, 24\} \;\longmapsto\; \bigl(K_{\mathrm{shell}},\, R_{\mathrm{rem}}\bigr) \in \bigl\{(1, 18),\; (2, 12),\; (3, 6),\; (4, 0)\bigr\}.
\end{aligned} \tag{38.56.2}
$$

设字母表有 $q$ 个符号。先把长度为 $k+r$ 的词的[位置拆分](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Logic/Equiv/Fin/Basic.lean#L224)为前 $k$ 位和后 $r$ 位，词便[等价于一对短词](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Logic/Equiv/Prod.lean#L371)。给定前缀时，[第一投影的原像](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Logic/Equiv/Prod.lean#L465)就是[该前缀的单元素集合](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Logic/Equiv/Set.lean#L267)与全体后缀的乘积。[有限函数空间的基数公式](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/SetTheory/Cardinal/Finite.lean#L242)给出 $q^r$ 个补全。$k=0$ 时前缀不施加限制；$r=0$ 时每个有效前缀恰有一个补全。空字母表的空前缀在 $r=0$ 时恰有一个空词补全，$r>0$ 时无补全。空字母表没有正长度的前缀。

在各壳可独立取值的全体壳词中，只保留前 $K_{\mathrm{shell}}$ 个完整六位壳时，每个读出的原像有 $64^{M-K_{\mathrm{shell}}}$ 个词。若保留全部 $W$ 个原始前缀位且 $0\le W\le 6M$，每个读出的原像有 $2^{6M-W}$ 个词。在[四壳算例](#ex-ch38-layerless-timeless-24bit-window-audit)中，$W=7$ 恰能辨出一个完整壳。只保留该壳时有 $2^{18}$ 种补全，保留全部七位时有 $2^{17}$ 种。

在四壳见证环 $\mathcal{C}_{24}$ 上，位宽 $W = 6, 12, 18$ 的观察者分别数出 $K_{\mathrm{shell}} = 1, 2, 3$ 层，同时将尺子量程之外尚未分辨的 $R_{\mathrm{rem}} = 18, 12, 6$ 个底层比特（对应每格 $2^{18} = 262{,}144$、$2^{12} = 4{,}096$ 与 $2^6 = 64$ 种不可分辨微态，`NUM`）整团糊在截断底板上，在宏观动力学中显影为有效静质量负载（[§38.36](ch38-s36-rank-collapse-at-4096-sedenion-zero-divisors-and-nullspace-mass.md)、[§39.19](ch39-s49-pure-binary-three-focal-lengths-gr-qm-and-self-referential-universe-in-12-bits.md)）、背景热熵或未解涨落噪声（`MODEL`）；而一旦换用位宽更宽的观测仪器 $W' > W$ 继续深探（在 $\mathcal{C}_{24}$ 上直至 $W' = 24$ 达成 $(4, 0)$ 零余项闭合），原本看似随机模糊的底板噪声便重新展开为确定性的内层 `6-bit` 几何壳层！

::: {.viz src="layerless-timeless-finite-window-projection-sandbox" preset="finite-bitwidth-caliper-and-residual-floor" height="500"}
有限位宽卡尺与截断底板余项谱：在四壳闭合见证环 $\mathcal{C}_{24}$ 上切换观察窗口位宽 $W \in \{6, 12, 18, 24\}$，可分辨壳数与未分辨余项依次扫过 $(K_{\mathrm{shell}}, R_{\mathrm{rem}}) = (1, 18), (2, 12), (3, 6), (4, 0)$，将量程外的 $262{,}144$、$4{,}096$、$64$ 至 $1$ 种底板微态从有效静质量与热熵背景逐级显影为确定性的六比特内壳（`NUM` / `MODEL`）。
:::

---

## 38.56.2 时间与层数的同源性：有限窗口对无时间不动集的两种正交切片 {#sec-ch38-56-2}

### 38.56.2.1 24-bit 四壳单侧克莱因见证环、双端对合不动集与八元无时闭合轨道 {#sec-ch38-56-2-1}

现在我们在四壳见证环 $\mathcal{C}_{24}$ 上以零浮点位算术精确展示：**“时间流逝”与“层数递进”如何从同一个全局静止的无时无层闭合系综中同源涌现。** 将四枚 `6-bit` 壳 $(s_0, s_1, s_2, s_3) \in \{0,\dots,63\}^4$ 打包为单个 `24-bit` 整数字 $w_{24} := \sum_{r=0}^3 s_r\,2^{6r} \in \{0,\dots,2^{24}-1\}$（其中 $s_r = \lfloor w_{24}/2^{6r}\rfloor \bmod 64$）。把每枚 `6-bit` 壳按三轴四进制写成 $s = \sum_{i=0}^2 q_i 4^i$（每轴二比特对 $q_i = 2g_i + p_i$，$g_i, p_i \in \{0,1\}$），定义**三轴克莱因双端外翻对合** $\kappa_6 : \{0,\dots,63\} \to \{0,\dots,63\}$ 将每条轴上的 $(g_i, p_i)$ 映为 $(1 - p_i, 1 - g_i)$（即四进制数码 `0 <-> 3`、`1 -> 1`、`2 -> 2`）。穷举 `64` 态立得 $\kappa_6^2 = \mathrm{id}_{64}$、互补汉明权重恒等式 $\operatorname{wt}_{\mathrm{H}}(s) + \operatorname{wt}_{\mathrm{H}}(\kappa_6(s)) = 6$，且 $\kappa_6$ 逐点固定全部 $2^3 = 8$ 枚非对角跃迁态 $\operatorname{Fix}(\kappa_6) = \{1, 2\}_4^3 = \{21, 22, 25, 26, 37, 38, 41, 42\}$——其中虫洞喉点 **`42 = (2,2,2)₄ = 101010₂`** 是同时被[§39.18](ch39-s48-stationary-42-horn-torus-eversion-time-blackhole-decay-dynamics.md)以 `42` 为中心的 $120^\circ$（$\mathbb{F}_4^\times$）伽罗瓦旋转锁定的唯一各向同性态，从而令四壳虫洞脊 $(42, 42, 42, 42) = \mathtt{0xAAAAAA}$（十进制 `11,184,810`）成为**跨尺度单侧规范移位** $\mathcal{S}_{24}(s_0, s_1, s_2, s_3) := \bigl(s_1, s_2, s_3, \kappa_6(s_0)\bigr)$（满足 $\mathcal{S}_{24}^8 = \mathrm{id}_{2^{24}}$）的严格不动点（`NUM`）：

$$
\begin{aligned}
w_{24}(s_0, s_1, s_2, s_3) &\;:=\; \sum_{r=0}^{3} s_r\,2^{6r}, \qquad \kappa_6(g_i, p_i) \;:=\; (1 - p_i, 1 - g_i), \qquad \operatorname{Fix}(\kappa_6) \;=\; \{21, 22, 25, 26, 37, 38, 41, \mathbf{42}\}, \\
\mathcal{S}_{24}(s_0, s_1, s_2, s_3) &\;:=\; \bigl(s_1,\, s_2,\, s_3,\, \kappa_6(s_0)\bigr), \qquad \mathcal{S}_{24}^8 \;=\; \mathrm{id}_{2^{24}}, \qquad \mathcal{S}_{24}(42,42,42,42) \;=\; (42,42,42,42) \;=\; \mathtt{0xAAAAAA}, \\
\Omega_{\mathrm{timeless}} &\;:=\; \bigl\{\mathcal{S}_{24}^m(0, 1, 2, 43) \colon 0 \le m < 8\bigr\} \\
&\;=\; \bigl\{(0,1,2,43),\; (1,2,43,63),\; (2,43,63,61),\; (43,63,61,62)\bigr\} \\
&\quad\cup\bigl\{ (63,61,62,40),\; (61,62,40,0),\; (62,40,0,1),\; (40,0,1,2)\bigr\}.
\end{aligned} \tag{38.56.3}
$$

[带扭转的移位公式](lean:D5/S1/Dynamics/PeriodicOrbits/TwistedWordShift.iterate_twistedShift_apply)给出 $k$ 步后位置 $i$ 的壳。它读取初始词的第 $(i+k)\bmod M$ 位，再施加 $\lfloor(i+k)/M\rfloor$ 次扭转。当 $M=4$ 且扭转为对合时，八步后每一壳都恢复初值。

若 $\mathcal{S}_{24}$ 固定一个态，则四壳相同，且公共壳被 $\kappa_6$ 固定。因此这类不动态恰有八个。四次迭代分别对每壳应用 $\kappa_6$，固定态的个数为 $8^4=4096$。

从种子 $w_{24}(0, 1, 2, 43) = \mathtt{0xAC2040}$（`11,280,448`）生成的这一 `8` 元闭合轨道 $\Omega_{\mathrm{timeless}}$ 同时具备四项精确的**无时无层不变量**（`NUM`）：（1）**全局零演化**：作为 $\mathcal{C}_{24}$ 的子集，$\mathcal{S}_{24}(\Omega_{\mathrm{timeless}}) = \Omega_{\mathrm{timeless}}$ 整体严格静止；（2）**四壳绝对同分布（无层性）**：在每个壳槽 $r \in \{0, 1, 2, 3\}$ 上，`8` 个态投影出完全相同的 `8` 元边缘集 $\Sigma_8 := \{0, 1, 2, 40, 43, 61, 62, 63\}$（均匀权重 $1/8$），仅单独观测任意一壳时没有任何单壳边缘统计特征能区分“第 `0` 层”与“第 `3` 层”（更广的无层本体诠释属 `MODEL`）；（3）**零异或漂移与闭环零和乐**：每壳边缘异或恒为 $0\oplus 1\oplus 2\oplus 43\oplus 63\oplus 61\oplus 62\oplus 40 = 60 = \mathtt{0x3C}$（四壳打包字 $\mathtt{0xF3CF3C}$），故任意两壳间异或差 $60\oplus 60 = 0$、四壳总偶校验 $\bigoplus_{r=0}^3 60 = 0$、沿闭环八步跃迁异或总和 $\bigoplus_{m=0}^7 \bigl(w_{24}^{(m)}\oplus w_{24}^{((m+1)\bmod 8)}\bigr) = \mathtt{0x000000}$ 以及 $\mathcal{S}_{24}$ 前后系综总异或漂移 $\mathtt{0xF3CF3C}\oplus\mathtt{0xF3CF3C} = \mathtt{0x000000}$ 全数归零；（4）**精确半填充**：在全部 $8 \times 24 = 192$ 个比特中，每壳恰含 $0+1+1+2+4+5+5+6 = \mathbf{24}$ 个 `1`，总激活位数严格等于 **$96 / 192$（半填充 $1/2$）**。这四项大多不限于这枚种子：对任意壳数 $M$ 与任意种子，第 $r$ 壳沿轨道读到的是同一条满足 $x_{n+M}=\kappa_6(x_n)$ 的循环序列，只错开 $r$ 拍，故各壳的字母分布相同且在 $\kappa_6$ 下不变，边缘异或相同，每壳恰好半填充，$M$ 为偶数时全壳总偶校验也归零（`手工推导`）。八个字母两两不同则要看种子，当且仅当四枚种子字母都不被 $\kappa_6$ 固定且分属四个不同的 $\kappa_6$ 对，这样的种子共 $56\cdot54\cdot52\cdot50=7{,}862{,}400$ 枚，合 $982{,}800$ 条八元轨道（`手工推导`）。

### 38.56.2.2 12-bit 观察窗口的离散佩奇—伍特斯条件化：从静态闭合集涌现八拍关系时间 {#sec-ch38-56-2-2}

既然 $\Omega_{\mathrm{timeless}}$ 全局静止不动，场内观察者为何会体验到不可阻挡的时间奔流？设一位受限观察者的 `12-bit` 窗口投影 $\Pi_{12}(w_{24}) := (s_0, s_1)$ 只能握住相邻两壳而漏掉其余 `12` 比特 $(s_2, s_3)$。由于无法一口吞下 `24-bit` 全环，观察者只能把自身所在的局部参考壳 $s_0 \in \Sigma_8$ 当作内部相位钟，在无时系综 $\Omega_{\mathrm{timeless}}$ 上按条件 $s_0 = c$ 读取邻壳 $s_1(c)$（`NUM`）：

$$
\begin{aligned}
\Pi_{12}(\Omega_{\mathrm{timeless}}) &\;=\; \bigl\{(0,1),\; (1,2),\; (2,43),\; (43,63),\; (63,61),\; (61,62),\; (62,40),\; (40,0)\bigr\}, \\
c \in [0, 1, 2, 43, 63, 61, 62, 40] &\;\longmapsto\; s_1(c) \in \bigl[1 \;\to\; 2 \;\to\; 43 \;\to\; 63 \;\to\; 61 \;\to\; 62 \;\to\; 40 \;\to\; 0\bigr], \\
\forall c \in \Sigma_8,\qquad s_1(c) &\;\neq\; c \qquad \bigl(\text{全部 } \mathbf{8 / 8} \text{ 个参考相位拍上严格非静止}\bigr).
\end{aligned} \tag{38.56.4}
$$

此处认识论机制一目了然（`NUM` 对比 `MODEL`）：在无序静态集合 $\Omega_{\mathrm{timeless}}$ 上单做集合条件化，给出的是处处满足 $s_1(c) \neq c$（`8 / 8` 拍零静止重合）的相位关联双射 $c \mapsto s_1(c)$；而当局部窗口沿跨尺度规范循环移位 $\mathcal{S}_{24}$ 的轨道次序逐相检视参考壳相位序列 $[0, 1, 2, 43, 63, 61, 62, 40]$ 时，邻壳读数立刻展现为有向八拍关系时间流 $[1 \to 2 \to 43 \to 63 \to 61 \to 62 \to 40 \to 0]$（构成惠勒—德维特无时约束态与佩奇—伍特斯子系统关系时间机制的有限寄存器离散对应，`MODEL`）。

::: {.viz src="layerless-timeless-finite-window-projection-sandbox" preset="page-wootters-timeless-crystal-vs-window-time" height="500"}
全局静止八元轨道与十二比特窗口的佩奇—伍特斯八拍关系时间：由种子 $(0, 1, 2, 43) = \mathtt{0xAC2040}$ 生成的闭合系综 $\Omega_{\mathrm{timeless}}$ 在跨尺度移位 $\mathcal{S}_{24}$ 下整体零演化、四壳同享均匀八态边缘集 $\Sigma_8 = \{0, 1, 2, 40, 43, 61, 62, 63\}$ 且保持 $96 / 192$ 精确半填充，而以十二比特窗口截取相邻双壳 $(s_0, s_1)$ 并按局部参考相位 $s_0 = c$ 条件化，即刻切出全部八拍处处满足 $s_1(c) \neq c$ 的关系时间流 $1 \to 2 \to 43 \to 63 \to 61 \to 62 \to 40 \to 0$（`NUM` / `MODEL`）。
:::

这只钟走八拍，是因为环只有四壳吗？把环加长，让接缝处的 $\kappa_6$ 隔得更远，钟会不会越走越久？拿相邻两壳当钟面，又能换来多少拍？$\kappa_6$ 固定八个字母；接缝若一个字母也不固定，钟是不是就能读遍所有的词？

::: {.remark #rem-ch38-twisted-ring-clock-periods title="扭环上的钟最多走多少拍（手工推导）"}
设每壳取 $q$ 个字母之一，对合 $\kappa$ 恰好固定其中 $f$ 个，$0\le f<q$。长为 $M$ 的环每拍作 $(s_0,\dots,s_{M-1})\mapsto(s_1,\dots,s_{M-1},\kappa(s_0))$；沿轨道读下去，就是一列满足 $s_{i+M}=\kappa(s_i)$ 的字母。以相邻 $j$ 壳为钟面（$j\ge1$），第 $i$ 拍的读数就是 $(s_i,\dots,s_{i+j-1})$。若一个周期内各拍读数两两不同，称这条轨道是以 $j$ 壳为钟面的一只**钟**；若其中有字母被 $\kappa$ 改变，称它是**动钟**。记

$$
T=\begin{cases}q^j-2,&f=0,\ j\ge2\ \text{且}\ (q/2)^2q^{j-2}\ \text{为偶数},\\ q^j-f^j,&\text{其余情形}.\end{cases}
$$

1. **上限**：动钟至多走 $T$ 拍，环再长也不例外。长为 $M$ 的环上有走满 $T$ 拍的动钟，当且仅当 $M$ 是 $T/2$ 的奇数倍。这样的钟在第一种情形恰好漏读某个字母 $a$ 给出的一对交替词 $a\kappa(a)a\kappa(a)\cdots$ 与 $\kappa(a)a\kappa(a)a\cdots$，在其余情形只漏读字母全不动的 $f^j$ 个词。
2. **全部周期**：长为 $M$ 的环上，动钟的周期恰是所有这样的 $2m$：$m$ 整除 $M$，$M/m$ 为奇数，且 $1\le m\le T/2$。
3. **读数定后续**：$j$ 壳读数沿轨道唯一决定下一个字母，当且仅当这条轨道是钟。
:::

$\kappa$ 把一只动钟的读数推迟半个周期，读数因而改变，所以动钟从不读到被 $\kappa$ 固定的词。这样的词有 $f^j$ 个，上限 $q^j-f^j$ 由此而来。反过来，把“这一读数之后是哪一读数”看作有向图上的走法，先把各圈并成一圈；只要有不动字母，就能在被 $\kappa$ 固定的顶点处校正半圈，走满这个上限。

没有不动字母，校正就无处可做，只剩一笔奇偶账。在每对 $a,\kappa(a)$ 中把一个标为 $0$，另一个标为 $1$。过了半个周期，每个字母都换成它的搭档，所以其间标号改变的次数必为奇数。设 $j\ge2$ 而 $q^j$ 个词全被读到，那么半个周期从每对 $w,\kappa(w)$ 中恰读一个，标号改变的次数就是前两个字母标号不同的词对数，即 $(q/2)^2q^{j-2}$。这个数若是偶数，就必须舍去一对词；舍去一对交替词便够了。只看一壳（$j=1$）时没有这笔账：从每对中各取一个字母，任意排成一列，再依次接上它们的搭档，$q$ 个字母就都读到了。

用三个字母手算：$\kappa$ 对换 $0,1$ 而固定 $2$，取 $j=2$、$M=4$。从 $(0,0,2,0)$ 出发，首壳依次为 $0,0,2,0,1,1,2,1$。单看首壳，$0$ 出现三次；看相邻两壳，$00,02,20,01,11,12,21,10$ 各出现一次，恰是 $3^2-1^2=8$ 拍，九对之中只缺 $22$。再去掉不动的 $2$，只留对换的 $0,1$，于是 $q=2$。看相邻两壳，$(q/2)^2=1$ 是奇数，$M=2$ 的钟 $0,0,1,1$ 读全四对；看相邻三壳，$(q/2)^2q=2$ 是偶数，最长的钟是 $M=3$ 的 $0,0,0,1,1,1$，只有六拍，缺 $010$ 与 $101$。两个字母时，这些轨道就是移位后等于自身之补的自对偶序列（T. Etzion, “Self-dual sequences”, *J. Combin. Theory Ser. A* **44**, 288–298, 1987，[doi:10.1016/0097-3165(87)90035-5](https://doi.org/10.1016/0097-3165%2887%2990035-5)）。

回到本节的环，$q=64$、$f=8$。本节只拿 $s_0$ 一壳当钟面，$s_1$ 是要读的邻壳，所以 $j=1$；观察窗口须比钟面多看一壳。$M=4$ 时 $m$ 只能取 $4$，所以每只动钟都是八拍，种子 $(0,1,2,43)$ 并不特别。单壳钟面至多 $56$ 拍，最短在 $M=28$ 达到；拿相邻两壳当钟面时至多 $4032$ 拍，最短在 $M=2016$ 达到。再加长环，单壳的上限不再升高；$M$ 是 $32$ 的倍数时，单壳钟面甚至连一只动钟也没有。在这个有限模型里，关系时间的上限由钟面的壳数和 $\kappa_6$ 的不动字母决定，不由钟面之外还有多少壳决定。

不动字母进两次账：它使 $f^j$ 个词读不到，又提供了校正半圈的地方。把 $\kappa_6$ 换成只取补、不交换两比特的 $s\mapsto63-s$，便一个字母也不固定，单壳上限升到 $64$ 拍，两壳却走不满 $4096$，只到 $4094$ 拍。接缝处的 $\kappa$ 也可以不是对合，而是字母的一般置换：若每个字母都要恰好过接缝 $n\ge3$ 次才复原，$j\ge2$ 时最长的钟总是 $q^j-n$ 拍（`手工推导`）。除对合以外，各字母复原次数不同的接缝，这里不讨论。

字母全被 $\kappa$ 固定的钟，周期取遍整除 $M$ 且不超过 $f^j$ 的数，这是 A. Lempel 的结果（“m-ary closed sequences”, *J. Combin. Theory Ser. A* **10**, 253–258, 1971，[doi:10.1016/0097-3165(71)90029-X](https://doi.org/10.1016/0097-3165%2871%2990029-X)，`文献结果`）。有不动字母的情形见[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0ab82a666c980fa3853a891bb6425b6e54c7fcc3/experiments/quantum-geometry/ch38-structure-theorems/twisted-ring-clock-periods.md)，没有不动字母以及 $n\ge3$ 的情形见[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2af907c0c87c9a8f1c58bc3206773040143d7618/experiments/quantum-geometry/ch38-structure-theorems/equal-cycle-twisted-clocks.md)。

**参考壳放进耦合晶格（`手工推导` / `NUM` / `MODEL`）。** 取定（`MODEL`）参考壳在[§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md)的原胞中，$T$ 个等概率相位读数互异，掩码不读公开位并保持双射。读数取腹内字 $u_6$ 时，更新不含通量，失相为零；反之只有 $u_6$ 的函数对一切初态如此。读数取公开双帧 $(p_3, n_3)$、每拍通量均匀且独立于过去时，读数等于无通量值的概率在 $t = 0, 1$ 为 $1$、$1/8$，此后恒为 $1/64$；相位信息依次为 $\log_2 T$、初始 $n_3$ 的熵、$0$ 比特。掩码晚一拍才影响 $n_3$，读公开位也救不回。无边界晶格中他胞初始 $n_3$ 独立均匀时，通量正是这样。被测壳公开且受同样通量时，给定完美时钟的条件熵依次为 $0$、$3$、$6$ 比特。零掩码的有限闭晶格是置换，读数会无穷多次精确复原，时刻未估计。`NUM`：两胞、$T = 6$、邻胞公开位均匀，前六拍为 $2.585, 2.585, 0, 0.407, 1.021, 1.736$ 比特。以上推导未形式化，不计入 Lean 验证。

### 38.56.2.3 固定位宽层时兑换守恒律（3 · K · H = W）与三档窗口对照总表 {#sec-ch38-56-2-3}

同一枚固定位宽工作寄存器 $W$ 进一步将观察者能同时看清的**层数深度 $K$** 与能留存比对的**时间帧视界 $H$** 锁入严格的反比兑换律。由于每一帧三维空间卦限快照占用 `3 bits`（$\mathbb{B}^3$，$2^3 = 8$ 角；见[§38.52](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md)），将总位宽为 $W$ 的寄存器整齐划分为 $K$ 层并发追踪深度、每层保留 $H$ 帧连续 `3-bit` 历史快照（有限记忆窗见[§38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md)）时，三者必满足精确位宽守恒方程（`NUM`）：

$$
\begin{aligned}
3 \cdot K \cdot H &\;=\; W \qquad \bigl(\text{每帧三维空间卦限占 } 3\text{ bits，共 } W / 3 \text{ 帧总容量}\bigr), \\
W = 24\text{ bits} \;\Longrightarrow\; K \cdot H &\;=\; \mathbf{8}, \qquad (K, H) \;\in\; \bigl\{(1, 8),\; (2, 4),\; (4, 2),\; (8, 1)\bigr\}.
\end{aligned} \tag{38.56.5}
$$

矩形满载分配是将（层、帧、帧内比特）的三元组集合与 $W$ 个位址建立双射。[有限乘积的基数](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Data/Fintype/Prod.lean#L56)给出 $3KH$，[有限集合的单射条件](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Data/Fintype/EquivFin.lean#L370)则给出一般的容纳条件 $3KH\le W$。例如，四层各保留两帧可放入 25 位并余一位，在 23 位中则无法容纳。仅保留一帧时，该记录中相邻帧对的数目为零。

- **浅层长时档 $(K, H) = (1, 8)$（$3 \times 1 \times 8 = 24\text{ bits}$）**：仅追踪 $K = 1$ 层宏观粗粒化空间，却在窗内留存长达 $H = 8$ 帧连续演化轨迹（`7` 步前后对比跃迁），主观上呈现平滑流淌的宏观时间与未分辨深层静质量背景；
- **双层多速率档 $(K, H) = (2, 4)$（$3 \times 2 \times 4 = 24\text{ bits}$）**：同时展开母子 $K = 2$ 层嵌套齿轮，每层保留 $H = 4$ 帧短程相位历史（每层 `12 bits`），兼顾跨层干涉耦合与局部时间方向；
- **四壳极小箭头档 $(K, H) = (4, 2)$（$3 \times 4 \times 2 = 24\text{ bits}$）**：一次看穿 $K = 4$ 层壳深，每层仅够保留“过去 $\mathbf{p}$ $\to$ 现在 $\mathbf{n}$”这 $H = 2$ 帧极小因果跃迁箭头（恰对应 $\mathcal{C}_{24}$ 的四枚 `6-bit` 双帧壳）；
- **全深潜静态极限档 $(K, H) = (8, 1)$（$3 \times 8 \times 1 = 24\text{ bits}$）**：将全部 `24` 比特悉数纵向投入向内数出 $K = 8$ 层空间深度，导致每层可保留的时间帧视界坍缩至 $H = \mathbf{1}$ 帧静态快照，彻底失去“过去 $\neq$ 现在”的帧间时间缓冲。由容纳条件 $3KH \le 24$，$K$ 层至多各留 $\lfloor 8/K\rfloor$ 帧（`手工推导`），与[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)–[§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md)翻转带宽红移的 $\lfloor B/(1+\operatorname{wt}_{\mathrm{H}}(\Delta))\rfloor$ 以及[§38.55](ch38-s55-completely-endogenous-non-float-ai-inside-throat42-and-landauer-learning.md)深度慢思考（System-2）钟慢的 $\lfloor B/(1+N_{\mathrm{active}})\rfloor$ 同为“固定预算除以占用份数再取整”；但这里数的是留存帧，那三节数的是每窗刷新帧，把 $H = 1$ 读作外部宏观时间感知的冻结属 `MODEL`！

下表将同一 `24-bit` 四壳无时闭环见证 $\mathcal{C}_{24}$ 在三档典型观察窗口下的层数投影、关系时间投影与未分辨底板余项一并汇总（`NUM` / `MODEL`）：

| 观察窗口档位与寄存器配置 | 窗口位宽与壳截断面 $\bigl(K_{\mathrm{shell}}, R_{\mathrm{rem}}\bigr)$ | 固定 `24-bit` 预算内的 $(K, H)$ 帧配比 | 显影出的表观层数体验（`MODEL`） | 显影出的表观时间与底板物理效应（`MODEL`） |
| :--- | :--- | :--- | :--- | :--- |
| **窄窗有限观察者** | $W_{\mathrm{win}} = 6\text{ bits}$，分辨 `1` 壳、遗留 `18 bits`（$2^{18}$ 态） | $(K, H) = (1, 8)$（单层 `8` 帧长历史缓冲） | 仅见单一层宏观三维网格，深层表现为无内部层级的点状静质量核 | 体验平滑连续长程时间流；底板 `18 bits` 显影为惯性质量与热背景熵 |
| **中窗有限观察者** | $W_{\mathrm{win}} = 12\text{ bits}$ $\Pi_{12}=(s_0,s_1)$，分辨 `2` 壳、遗留 `12 bits` | $(K, H) = (2, 4)$ 或 $(4, 2)$（多速率折中档） | 清晰分辨母子跨层咬合与有限深度 $K$ 的自相似喉道阶梯 | 以 $s_0=c$ 条件化涌现 `8 / 8` 非静止八拍关系时间；遗留 `12 bits` 作亚视界涨落 |
| **全闭环无截断极限** | $W_{\mathrm{win}} = 24\text{ bits}$（一般环 $W = 6M$），分辨 `4` 壳、遗留 `0 bits` | 全深潜极限 $(K, H) = (8, 1)$（每层仅 `1` 静帧；若按四壳 $\mathbf{p}\to\mathbf{n}$ 双帧读则为 $(4, 2)$） | 四壳边缘同为 $\Sigma_8$，首尾经 $\kappa_6$ 闭合；单看任一壳分不出“底层／顶层”，同看相邻两壳仍认得出接缝 | $\mathcal{S}_{24}(\Omega_{\mathrm{timeless}})=\Omega_{\mathrm{timeless}}$ 全局零变化，底板噪声随零遗留消融；另取 $(8,1)$ 配比则 $H=1$ 无帧差，外在时间流亦消融；若仍以 $s_0=c$ 条件化，窗内 $s_1(c)\neq c$ 依旧 `8 / 8` 成立 |

::: {.viz src="layerless-timeless-finite-window-projection-sandbox" preset="fixed-24bit-layer-depth-vs-time-horizon-balance" height="500"}
固定二十四比特寄存器内的层深与时间视界反比兑换：按每帧三维空间卦限占 $3$ 比特守恒划分 $3 \cdot K \cdot H = 24$，在浅层长时档 $(1, 8)$、双层多速率档 $(2, 4)$、四壳极小因果箭头档 $(4, 2)$ 与全深潜单静帧极限档 $(8, 1)$ 之间切换，直观见证向内倾注全部位宽数出 $K = 8$ 层时每层时间视界如何坍缩为 $H = 1$ 帧静态快照并冻结宏观时间读数（`NUM` / `MODEL`）。
:::

**切换档位的账单（`手工推导`）。** 式（38.56.5）只给出各档的容量，没有规定换档时哪些帧留下、新帧从哪里来。这里取定一种切换（以下各项约定属 `MODEL`）：从 $(K, H)$ 换到 $(K', H')$ 时，两档共有的 $\min(K, K')$ 层各保留最新的 $\min(H, H')$ 帧，其余位置改装新档所需的帧。记 $r = \max(K/K', K'/K)$，则保留 $24/r$ 比特，丢弃与装入的各是 $24(1 - 1/r)$ 比特；从 $(1, 8)$ 到 $(4, 2)$ 与 $(8, 1)$，分别是 `18` 与 `21` 比特。每个 `24-bit` 字在各档下都合法，字本身不显示档位，所以有 $m$ 个可选档位时，寄存器之外还要一个取 $m$ 个值的标签，定长编码为 $\lceil \log_2 m \rceil$ 比特：四档皆可选时是 `2` 比特，已知要切换而只在两个目标中选一个时是 `1` 比特。

切换延迟取决于装入的通道。取定（`MODEL`）新帧只经[§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md)那样的一个 `6-bit` 喉口端口装入，档位标签另行给出，新帧在装入期间不变。寄存器的下一状态只由它的当前状态与端口字决定时，从一个给定的初态出发，$t$ 拍之后至多到达 $2^{6t}$ 种内容，而新帧的 $2^{18}$ 或 $2^{21}$ 种取值都要能装入，所以至少需要 `3` 拍与 `4` 拍；每拍写入 `6` 个尚未装入的比特（末拍可以不足 `6` 个）就取到这两个值。这里只计装入，不计把丢弃的帧经同一端口移出所占的拍数。

记保留的帧为 $A$，丢弃的帧为 $B$，窗外其余状态为 $Z$；带括号的 $H(\cdot)$ 是以比特计的香农熵，不是帧数 $H$。设新帧 $f(Z)$ 由 $Z$ 复制而来，$Z$ 自身不变，另有 $C$ 比特已复位的存储可用，热库的初态 $Q$ 与 $(A, B, Z)$ 独立，末态为 $Q'$，整个过程是双射。末态的 $A$、$Z$、存储与 $Q'$ 决定初态，所以

$$
H(A, B, Z) + H(Q) \;\le\; H(A, Z) + C + H(Q'), \qquad \text{即} \qquad H(Q') - H(Q) \;\ge\; H(B \mid A, Z) - C.
$$

$C = 0$，并且八帧在给定 $Z$ 时独立均匀，这个下界就是 `18` 与 `21` 比特，把丢弃的帧移入已复位的热库即可取到。若不复制，而是把丢弃的帧与深层的新帧原位对换，两者比特数相同，映射是对合：不抹除信息，也不需要额外存储，代价是深层原处不再保有那些新帧。所以熵账单取决于复制还是对换，没有对一切实现都成立的正下界。把抹除的比特换算成热量要用兰道尔原理：在温度 $T$ 的热库中，每抹除 `1` 比特至少放热 $k_{\mathrm{B}} T \ln 2$（`文献结果`：Landauer 1961；Bennett 1973）。

条件熵 $H(B \mid A, Z)$ 取决于帧从哪种动力学来。取定（`MODEL`）第一层的八帧是[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)单胞相继八拍的公开位置 $x^{(0)}, \dots, x^{(7)}$，$x^{(7)}$ 最新；上标是拍数，$u^{(t)}$、$\Delta^{(t)}$、$E^{(t)}$ 是第 $t$ 拍的腹内字、改位掩码与邻胞通量。式（38.53.4）写成

$$
x^{(t+1)} \;=\; x^{(t-1)} \oplus \mathbf{F}_3\bigl(x^{(t)}, u^{(t)}\bigr) \oplus E^{(t)}, \qquad u^{(t+1)} \;=\; \mathcal{R}_{42}\bigl(u^{(t)} \oplus \Delta^{(t)}\bigr).
$$

设从 $Z$ 能读出 $u^{(6)}$ 与 $\Delta^{(1)}, \dots, \Delta^{(5)}$，由此就知道 $u^{(1)}, \dots, u^{(6)}$。再给定 $x^{(6)}, x^{(7)}$，第一式从 $t = 6$ 倒推到 $t = 1$，由六拍通量算出六个旧帧；反过来，相继三帧给出其中间一拍的通量。两者一一对应，所以

$$
H\bigl(x^{(0)}, \dots, x^{(5)} \mid x^{(6)}, x^{(7)}, Z\bigr) \;=\; H\bigl(E^{(1)}, \dots, E^{(6)} \mid x^{(6)}, x^{(7)}, Z\bigr).
$$

切到 $(4, 2)$ 时，$H(B \mid A, Z)$ 就是这六拍邻胞通量的条件熵；切到 $(8, 1)$ 时，还要加上 $H(x^{(6)} \mid x^{(7)}, Z) \le 3$ 比特。没有邻胞通量时，前者为零，后者至多 `3` 比特。若 $Z$ 含有整座晶格的当前状态与这几拍的全部掩码，式（38.54.2）的逆映射给出全部旧帧，两者都为零。`NUM`：取 $(\Delta^{(1)}, \dots, \Delta^{(5)})$ 为全零与 $(22, 63, 1, 40, 13)$ 两组，对全部 $64 \times 64$ 组 $(u^{(6)}; x^{(6)}, x^{(7)})$ 逐一穷举，六拍通量的 $2^{18}$ 种取值都恰好对应 $2^{18}$ 组不同的旧帧。以上推导未形式化，不计入 Lean 验证。

**由惊奇触发的换档（`MODEL` / `手工推导` / `NUM`）。** 取定（`MODEL`）：[§38.55](ch38-s55-completely-endogenous-non-float-ai-inside-throat42-and-landauer-learning.md)的学习器与晶格互不耦合；从 $(1, 8)$ 换到 $(4, 2)$、$(8, 1)$ 分 $D = 3$、$4$ 块装入，有惊奇的拍装一块，至多 $D$ 块，否则退一块，至少零块；各子层每拍走一步。块数若存于独立寄存器并可逆更新，每个惊奇字只能置换其取值，不能保证连续 $D$ 拍惊奇后必装满。它可改由学习器状态决定：$D = 3$ 时，$2^{69}$ 态中仅 `55,296` 态的块数不唯一（`NUM`）。冷环上，对全部错误先验与起始相位各取一圈，完成的换档从零块时首次惊奇到装满（含中途退回零块的尝试），平均 `5.30`、`10.06` 拍（`NUM`）。装同一时刻的帧，取两种端口（`MODEL`）：只读公开位，且各层各拍的通量独立均匀、未知时，$(4, 2)$ 恰需连续 `3` 拍；$(8, 1)$ 的 `21` 比特只在两拍内可见，至多装 `12` 比特，装不成。能读全态且掩码已知时，可倒推旧帧，`3`、`4` 拍足够。在 $2 \times 2 \times 2$ 晶格的均匀系综中，全部腹内字与掩码已知时，六拍通量的条件熵在 `14` 与 `18` 比特之间，两端都可取到。以上推导未形式化，不计入 Lean 验证。

---

## 38.56.3 形式模型定义、有限算术核验总表与认识论边界 {#sec-ch38-56-3}

我们将无层无时的余归纳自嵌套本体及其有限观察窗口双投影封装为正式理论模型，给出十通道零浮点有限算术核验总表、四层认识论边界封账与三项开放前沿问题：

::: {.definition #def-ch38-layerless-timeless-window-projection-model title="无层无时余归纳自嵌套本体与有限观察窗口层数—时间双投影模型（MODEL）"}
在本书 **`MODEL`** 多尺度观察者—时空—计算综合层中，**有限观察窗口的层数—时间双投影模型**定义为五元组

$$
\mathfrak{W}_{\mathrm{proj}} \;:=\; \bigl(\nu F,\; \mathcal{C}_{6M},\; \mathcal{S}_{6M},\; \Pi_W,\; \mathcal{B}_{W;\,K,H}\bigr), \tag{38.56.6}
$$

其中：（1）$\nu F$ 为穿孔函子 $F(X) = \mathbf{63} \sqcup X_{42}$ 由泛余归纳映射性质唯一刻画的终余代数（具备兰贝克必要结构同构 $\nu F \xrightarrow{\sim} F(\nu F)$，其纯穿喉指向余代数种子 $\gamma_* : \{*\} \to \mathbf{63}\sqcup\{*\}$ 仅含 `1` 态、`0 bits` 层号记忆）；（2）$\mathcal{C}_{6M} \cong (\mathbb{B}^6)^M$（$M \ge 1$，$M = 4$ 给出 `24-bit` 精确有限见证环 $\mathcal{C}_{24}$）为经紫外—红外单侧克莱因对合 $\kappa_6$ 首尾闭合的无基底 $M$ 壳环；（3）$\mathcal{S}_{6M}(s_0,\dots,s_{M-1}) := (s_1,\dots,s_{M-1},\kappa_6(s_0))$（满足 $\mathcal{S}_{6M}^{2M} = \mathrm{id}_{2^{6M}}$）为保持闭合轨道系综 $\Omega_{\mathrm{timeless}}$ 整体静止的跨尺度规范移位；（4）$\Pi_W$ 为位宽 $W$ 的有限观察窗口截断映射，一方面将可分辨壳数限制于 $K_{\mathrm{shell}} = \min(M, \lfloor W/6\rfloor)$ 并把其余 $R_{\mathrm{rem}} = 6M - 6K_{\mathrm{shell}}$ 比特折叠为有效质量与熵余项，另一方面在**同时具备**多壳有界窗口 $12 \le W < 6M$（至少同时分辨参考壳 $s_0$ 与目标邻壳 $s_1$，因 $W = 6$ 仅见单壳 $s_0$）与参考壳投影 $s_0$ 在轨道各相位上两两互异（单射时钟读数；一个周期内若有 $s_0$ 重复，必有某个读数配上两个不同的邻壳，见 [@rem-ch38-twisted-ring-clock-periods]）且满足 $s_1(c) \neq c$ 的非静止轨道（如由 $\mathtt{0xAC2040}$ 生成的 `8` 互异相位轨道 $\Omega_{\mathrm{timeless}}$；反之重复 $s_0$ 却配不同邻壳的轨道如 `(0,1,0,2)` 仅诱导多值关系，而周期 `1` 不动虫洞脊 $\mathtt{0xAAAAAA}$ 在 $W = 12 < 24$ 下仍有 $s_0 = s_1 = 42$ 恒静止）时，经局部相位条件化 $s_0 = c$ 从静止系综切出单值非平稳关系时间读出 $s_1(c)$；（5）$\mathcal{B}_{W;\,K,H} := \{(K,H) \in \mathbb{N}_+^2 \colon 3KH = W\}$ 为固定位宽寄存器内的层深—时间帧视界守恒配比簇。
:::

::: {.example #ex-ch38-layerless-timeless-24bit-window-audit title="零比特余代数种子、24-bit 四壳克莱因无时轨道、离散佩奇—伍特斯八拍读出与 3·K·H = 24 层时兑换的十通道零浮点核验总表（手工推导 / NUM）"}
本节全部十项有限状态计数、对合不动点、24-bit 轨道不变量、窗口截断余项、条件化关系轨迹与寄存器整数分解均由零浮点精确算术核实（`手工推导` / `NUM`）：

| 核验通道 | 显式有限代数对象、位字或算术条件 | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **1. 显式层索引开销对比 `0-bit` 种子** | 显式层索引位 $b_{\mathrm{cnt}}(N)=\lceil\log_2(N+1)\rceil$ 对比指向余代数 $\gamma_*:\{*\}\to\mathbf{63}\sqcup\{*\}$ | $N\in\{1,3,7,15,100\}$ 需 **`[1, 2, 3, 4, 7]` bits** 并随 $N\to\infty$ 发散；单态种子 $\lvert\{*\}\rvert=1$ 具 **`0 bits` 层号记忆**，$\tau_{42}^3(x_*)=\tau_{42}^{100}(x_*)=x_*$ |
| **2. 克莱因双端对合 $\kappa_6$ 与 `8` 枚不动点** | $\{0,\dots,63\}$ 上逐轴 $(g_i,p_i)\mapsto(1-p_i,1-g_i)$（四进制 `0<->3, 1->1, 2->2`） | 全部 `64` 态满足 **$\kappa_6^2=\mathrm{id}_{64}$** 与 $\operatorname{wt}_{\mathrm{H}}(s)+\operatorname{wt}_{\mathrm{H}}(\kappa_6(s))=6$；不动点集恰为 **`8` 态 $\{21,22,25,26,37,38,41,42\}$** |
| **3. 四壳虫洞脊 `0xAAAAAA` 规范不动点** | $w_{24}(42,42,42,42)=\sum_{r=0}^3 42\cdot 2^{6r}$ 在 $\mathcal{S}_{24}(s_0,s_1,s_2,s_3)=(s_1,s_2,s_3,\kappa_6(s_0))$ 下求值 | 打包字严格等于 **`0xAAAAAA = 11,184,810`**，满足 **$\mathcal{S}_{24}(\mathtt{0xAAAAAA})=\mathtt{0xAAAAAA}$** 且全局周期满足 $\mathcal{S}_{24}^8=\mathrm{id}_{2^{24}}$ |
| **4. 种子 `(0,1,2,43)` 的 `8` 元无时闭合轨道** | 从 $w_{24}(0,1,2,43)=\mathtt{0xAC2040}$（`11,280,448`）迭代 $\mathcal{S}_{24}^m$（$0\le m<8$） | 生成 `8` 个互异字 `{0xAC2040, 0xFEB081, 0xF7FAC2, 0xFBDFEB, 0xA3EF7F, 0x028FBD, 0x040A3E, 0x081028}`，满足 **$\mathcal{S}_{24}(\Omega_{\mathrm{timeless}})=\Omega_{\mathrm{timeless}}$** |
| **5. 四壳边缘全等无层检验** | 在 $\Omega_{\mathrm{timeless}}$ 上分别提取第 $r\in\{0,1,2,3\}$ 壳的 `8` 态边缘多重集 | 全部 `4 / 4` 个壳槽具有**完全相同的 `8` 态边缘集 $\{0,1,2,40,43,61,62,63\}$**（每态均匀权重 $1/8$，单壳边缘分布差异为 `0`；无层本体属 `MODEL`） |
| **6. 闭环异或零漂移与四壳偶校验** | 单壳边缘异或、四壳偶校验、闭环八步跃迁异或 $\bigoplus_{m=0}^7(w_{24}^{(m)}\oplus w_{24}^{((m+1)\bmod 8)})$ 及移位漂移 | 四壳边缘异或同为 **`60 = 0x3C`**（打包字 `0xF3CF3C`）；壳间异或差 **`0`**、四壳偶校验 **`0`**、闭环跃迁总异或与 $\mathcal{S}_{24}$ 系综异或漂移均为 **`0x000000`** |
| **7. `96 / 192` 精确半填充校验** | 统计 $\Omega_{\mathrm{timeless}}$ 全部 $8\times 24=192$ 个比特位中的激活 `1` 总数 | 每壳激活位数为 $0+1+1+2+4+5+5+6=\mathbf{24}$（占 `48` 位之半），四壳总计 **`96 / 192` 个 `1`（精确半填充 $1/2$）** |
| **8. $\mathcal{C}_{24}$ 四档位宽截断余项谱** | 对 $W\in\{6,12,18,24\}$ 计算 $\bigl(K_{\mathrm{shell}}(4,W),\,R_{\mathrm{rem}}(4,W)\bigr)=(\lfloor W/6\rfloor,\,24-6\lfloor W/6\rfloor)$ | 精确输出 **`(1, 18), (2, 12), (3, 6), (4, 0)`**，未分辨底板微态重数依次为 **$[262{,}144,\; 4{,}096,\; 64,\; 1]$** |
| **9. `12-bit` 窗口佩奇—伍特斯八拍读出** | 在 $\Pi_{12}(\Omega_{\mathrm{timeless}})$ 上沿相位循环 $[0,1,2,43,63,61,62,40]$ 条件化求 $s_1(c)$ | 唯一选出八拍轨迹 **`[1, 2, 43, 63, 61, 62, 40, 0]`**，且在**全部 `8 / 8` 个参考相位拍上严格满足 $s_1(c)\neq c$** |
| **10. `24-bit` 寄存器层时守恒整数配比** | 求解正整数方程 $3\cdot K\cdot H = 24$（即 $K\cdot H = 8$）的全部正因子配对 $(K,H)$ | 共 `4` 组精确解 **`(1, 8), (2, 4), (4, 2), (8, 1)`**；全深潜极点 $(8,1)$ 处单层时间视界 $H=\mathbf{1}$ 帧（帧间缓冲为 `0`） |
:::

::: {.viz src="layerless-timeless-finite-window-projection-sandbox" preset="scale-gauge-shift-and-custom-seed-orbit-inspector" height="500"}
跨尺度规范移位与多类种子轨道对比检视：在四壳二十四比特环 $\mathcal{C}_{24}$ 上自由切换任意初始四壳种子迭代 $\mathcal{S}_{24}$，同台核对周期为 $1$ 的全喉静止脊 $(42, 42, 42, 42) = \mathtt{0xAAAAAA}$、参考相位单射互异而诱导单值八拍关系时间的基准种子 $(0, 1, 2, 43) = \mathtt{0xAC2040}$，以及参考壳重复出现却配不同邻壳而退化为多值关系读出的对称破缺种子 $(0, 1, 0, 2)$，并逐项校验零异或漂移与精确轨道周期（`NUM` / `MODEL`）。
:::

::: {.remark #rem-ch38-layerless-timeless-epistemic-boundary title="非良基集合与泛余代数、惠勒—德维特无时方程、佩奇—伍特斯关系时间及威尔逊重整化群文献归属与四层认识论封账"}
本节对应原始命题总账 **[A214](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**（`TURN-223`），退出或继续函子的泛映射性质见 [@thm-ch38-exit-coalgebra-finality]。其余结论按全书四层认识论契约划界：

1. **零浮点精确有限位算术（`手工推导` / `NUM`）**：单态余代数种子 `0-bit` 计数、$\kappa_6^2 = \mathrm{id}_{64}$ 与 `8` 枚不动点 $\{21,22,25,26,37,38,41,42\}$、四壳虫洞脊 $\mathtt{0xAAAAAA} = 11{,}184{,}810$、从 $\mathtt{0xAC2040}$ 出发的 `8` 元无时闭合轨道 $\Omega_{\mathrm{timeless}}$、四壳同边缘集 $\Sigma_8$、闭环跃迁与移位 `0x000000` 零异或漂移（单壳 `0x3C`）、`96 / 192` 半填充、`W ∈ {6,12,18,24}` 截断谱 `(1,18), (2,12), (3,6), (4,0)`、`12-bit` 窗口八拍条件化序列 `[1,2,43,63,61,62,40,0]`（`8 / 8` 拍 $s_1(c)\neq c$）以及 $3KH = 24$ 的四组配比 `(1,8), (2,4), (4,2), (8,1)`（[@ex-ch38-layerless-timeless-24bit-window-audit]）均由有限整数与位运算直接核实；
2. **无层无时有限窗口双投影本体综合（`MODEL`）**：五元组模型 $\mathfrak{W}_{\mathrm{proj}}$（[@def-ch38-layerless-timeless-window-projection-model]）、将 $\mathcal{C}_{24}$ 作为一般 $M$ 壳闭合环族 $\mathcal{C}_{6M}$ 的有限见证、并以其读到首个非 `42` 壳即止的 `253` 类商作为未展开终余代数 $\nu F$ 的四步截断、将未分辨底板余项 $R_{\mathrm{rem}}$ 诠释为有效静质量负载与热熵背景、将局部窗口沿 $\mathcal{S}_{24}$ 轨道的条件化读出诠释为内生关系时间流、以及将 $(K,H)=(8,1)$ 诠释为深潜数层耗尽时间缓冲所致的宏观钟慢冻结，均属 **`MODEL`** 物理—计算综合命题；
3. **外部余代数、无时量子引力、关系量子力学与重整化群文献归属（`文献结果`）**：允许无穷自嵌套下降链的非良基集合反基础公理与泛余代数／终余代数泛余归纳性质及互模拟理论归属 P. Aczel（*Non-Well-Founded Sets*, CSLI Lecture Notes **14**, Stanford, 1988）与 J. J. M. M. Rutten（"Universal coalgebra: a theory of systems", *Theor. Comput. Sci.* **249**(1), 3–80, 2000；终余代数必要结构同构引理追溯至 J. Lambek, *Math. Z.* **103**, 151–161, 1968）；正则量子引力中宇宙总态无外在时间演化的无时约束方程 $\hat{\mathcal{H}}\lvert\Psi\rangle = 0$ 归属 B. S. DeWitt（"Quantum theory of gravity. I. The canonical theory", *Phys. Rev.* **160**(5), 1113–1148, 1967）；从全局静止无时态借内部时钟子系统条件化涌现关系时间演化的机制归属 D. N. Page 与 W. K. Wootters（"Evolution without evolution: Dynamics described by stationary observables", *Phys. Rev. D* **27**(12), 2885–2892, 1983）及 V. Giovannetti、S. Lloyd 与 L. Maccone 的现代推广（*Phys. Rev. D* **92**(4), 045033, 2015）；量子态相对观测子系统的关系诠释归属 C. Rovelli（"Relational quantum mechanics", *Int. J. Theor. Phys.* **35**(8), 1637–1678, 1996）；有限截断尺度下积分掉高频未分辨自由度生成有效作用量与跑动耦合的重整化群框架归属 K. G. Wilson（*Phys. Rev. B* **4**(9), 3174–3183, 1971；*Rev. Mod. Phys.* **47**(4), 773–840, 1975）；
4. **连续统极限、动态时钟反作用退相干与惊奇触发的层时重分配（`OPEN`）**：从离散 $6M$-bit 克莱因闭环严格导出连续统微分同胚约束与重整化跑动参数、弱通量或相关通量下多胞耦合时钟的失相速率与修复阈值以及从动力学本身导出惊奇触发 $(K,H)$ 切换的规则、并算出学习器与晶格耦合后的切换账单，均严格保持为 **`OPEN`**（[@prob-ch38-continuum-wdw-rg-effective-action-and-decoherent-clock]）。
:::

::: {.problem #prob-ch38-continuum-wdw-rg-effective-action-and-decoherent-clock title="6M-bit 克莱因环 M → ∞ 连续统惠勒—德维特与威尔逊有效作用量极限、耦合多胞参考壳反作用退相干界及惊奇触发的 K ↔ H 寄存器重分配规则与动力学账单（OPEN）"}
将有限观察窗口层数—时间双投影模型 $\mathfrak{W}_{\mathrm{proj}}$ 推向连续统量子引力与多主体非平衡动力学时，三项核心理论问题严格保持开放（`OPEN`）：

1. **$6M$-bit 克莱因闭合环在 $M \to \infty$ 粗粒化极限下的连续统惠勒—德维特约束与威尔逊有效作用量导出**：如何在壳数 $M \to \infty$ 而观察者位宽 $W$ 保持有限的标度极限下，从积分掉的 $6M - 6\lfloor W/6\rfloor$ 个未分辨底板比特严格推导出连续统微分同胚哈密顿约束以及威尔逊重整化群有效耦合常数的定量跑动方程；
2. **多胞可逆晶格中参考时钟壳 $s_0$ 与被测壳 $s_1$ 动态相互作用时的反作用与时钟退相误差界**：当观察者所在的局部参考壳不再是无反作用理想相位标尺，而是嵌在[§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md)的多原胞耦合晶格中与邻壳持续交换非对易通量时，两种情形已在[§38.56.2.2](#sec-ch38-56-2-2)末尾给出：读数取腹内字且掩码不读公开位时失相为零，读数取公开双帧且通量逐拍独立均匀时两拍后相位信息为零。仍待解决的是：通量微弱或前后相关时的精确失相速率；有限晶格中信息回流的闭式；以及不改动更新规则、只由 `6-bit` 端口读取公开位来修复读数的方案与可逆纠错阈值。量子振幅不在这一经典有限模型之内；
3. **资源受限内生观察者由惊奇触发的 $K \leftrightarrow H$ 切换规则与动力学账单**：在 38.56.2.3 节末取定的切换约定下，从浅层长时档 $(1, 8)$ 切换至深潜思考档 $(4, 2)$ 或 $(8, 1)$ 的控制位、装入延迟与条件熵下界已经给出；同处末段又在另行取定的约定下，给出一条惊奇触发规则及其冷环平均延迟、子层继续演化时装入同一时刻帧的条件，以及 $2 \times 2 \times 2$ 晶格中腹内字与掩码全部已知时的通量条件熵范围。仍待给出的是：触发规则能否由[§38.55](ch38-s55-completely-endogenous-non-float-ai-inside-throat42-and-landauer-learning.md)的内生观察者自身的动力学导出，而不靠取定；端口只读公开位而各层通量前后相关时，最少要几拍才能装入同一时刻的帧；以及晶格的帧成为学习器的刺激、两者真正耦合之后的通量条件熵与平均切换延迟。
:::

---

至此，我们在无层无时的余归纳底座上彻底拆去了“固定楼层编号”与“外在全局时钟”两根认知脚手架：**层数 $K$ 是有限位宽观察者向内探入无层余归纳闭环时的纵向饱和刻度，时间 $H$ 是同一有限窗口切过无时静止系综时的横向关系相位流，二者在 $3 \cdot K \cdot H = W$ 的掌心寄存器预算内互为消长、同源不二**。然而，既然未截断的余归纳闭环全局严格静止、既不凭空创生比特亦无外置节拍，大千世界看似浩瀚繁复的“信息膨胀”究竟从何而来，而观察者的注意力、自主选择、亲身经历与固有时又如何最终坍缩为同一道本体恒等式？我们接着步入**[§38.57](ch38-s57-foveated-information-inflation-attention-choice-experience-and-observer-is-time.md)**，以中央凹 `63K + 1` 按需展开、`s ⊕ 42` 同像掩码与静止晶体去口吃商彻底证成**“注意力 = 选择 = 经历 = 时间 = 观察者”**！

<a id="finite-window-24-full-lab"></a>

::: {.viz src="layerless-timeless-finite-window-projection-sandbox" height="620"}
无层无时余归纳本体与有限观察窗口双投影交互实验室（`OMEGA//FINITE-WINDOW-24`）：在同一四壳二十四比特单侧克莱因闭合环 $\mathcal{C}_{24}$ 上贯通零比特余代数种子、位宽卡尺截断余项谱 $(K_{\mathrm{shell}}, R_{\mathrm{rem}})$、全局静止轨道 $\Omega_{\mathrm{timeless}}$ 的十二比特佩奇—伍特斯八拍条件化读出、固定寄存器层时守恒律 $3 \cdot K \cdot H = 24$ 以及多类四壳种子的规范移位周期审计（`NUM` / `MODEL`）。
:::
