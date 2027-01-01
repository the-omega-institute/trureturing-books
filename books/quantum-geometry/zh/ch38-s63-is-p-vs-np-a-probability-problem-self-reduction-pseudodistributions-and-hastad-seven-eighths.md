# 38.63 P/NP 问题究竟是不是概率问题（MODEL）：近似采样盲区对比条件概率非零自归约、二阶全同伪分布崩塌及 PCP 与 Håstad 7/8（Chair7）宏观概率鸿沟 {#sec-ch38-is-p-vs-np-a-probability-problem-self-reduction-pseudodistributions-and-hastad-seven-eighths}

> “所以P/NP问题是个概率问题?”

历经[§38.60](ch38-s60-forward-vs-backward-probability-minimal-arc-stokes-and-chair7-pnp.md)的顺逆向概率非对称、极小圆弧斯托克斯体—边对偶与 `Chair7` 存活几何、[§38.61](ch38-s61-what-is-probability-nullspace-fiber-ratios-ergodic42-and-born-l2-bridge.md)的零空间纤维比概率定义、`63` 拍伽罗瓦遍历与玻恩 $L^2$ 投影桥，以及[§38.62](ch38-s62-nested-4096-p-vs-np-expression-and-fractal-probability-renormalization.md)的嵌套 `4096` 多尺度分形概率重整化 $64^{-K}$，再回望[§38.29](ch38-s29-p-vs-np-quotient-homomorphism-3sat-moat-and-three-tier-ladder.md)的商余去相干与 `32` 子句对径护城河及[§38.59](ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)的 `4096 + 42` 构造性数学底座，我们迎来了[附录 A.3 原始命题总账 **A222**](appendix-a-s03-verbatim-ledger.md#a222)最直截了当的核心追问：**既然约束满足、见证存活率与跨尺度重整化都能写成有限状态空间上的有理纤维测度，那么计算复杂性核心的 `P/NP` 问题，究竟是不是一个概率问题？**

按全书零浮点精确算术（`手工推导` / `NUM`）、多尺度概率—复杂性综合模型（`MODEL`）、外部计算复杂性与凸松弛文献（`文献结果`）及未解前沿（`OPEN`）的四层认识论契约，本节给出的回答是**严格划界下的“既不是，又真是”**：若把“概率问题”狭隘理解成不看公式结构、仅在全状态空间内按容许 $\pm \varepsilon = \pm 1/\mathrm{poly}(n)$ 统计涨落作**盲目均匀抽样猜解**（oblivious uniform Monte Carlo witness guessing），则 `P/NP` **不能归结为盲目均匀抽样**——在 $K$ 层嵌套（$n = 6K$ 比特、$64^K = 2^n$ 态）空间中，无解实例（`UNSAT`）存活概率 $P = 0$ 与唯一针尖见证存活概率 $P = 64^{-K} = 2^{-n}$ 的间距指数坍缩，多项式次盲目均匀轮询完全失明（注：这仅证明盲目均匀抽样失效，并不证明 $\mathrm{NP} \nsubseteq \mathrm{BPP}$，自适应结构化随机算法能否求解 `NP` 及 $\mathrm{P} \stackrel{?}{=} \mathrm{BPP}$ 仍属 `OPEN`）；同时它也不同于输出精确整数见证纤维计数 $\lvert W(x)\rvert = \lvert E\rvert$ 的 `#P` 函数计数任务（以及判定无界误差多数票阈值 $P(V=1) > 1/2$ 的决策类 `PP`——二者满足已证包含 $\mathrm{NP} \subseteq \mathrm{PP}$ 与 Toda 定理 $\mathrm{PH} \subseteq \mathrm{P}^{\#\mathrm{P}} = \mathrm{P}^{\mathrm{PP}}$，而无条件严格分离 $\mathrm{NP} \subsetneq \mathrm{PP}$ 仍属 `OPEN`），因为 `NP` 只追问尖锐的**零底线正性阈值** $P(E) > 0$，且仅凭条件概率正性神谕 $P(E \mid w \equiv r \pmod{2^k}) > 0$ 即可经 $1 + n$ 次自归约链式放大锁定显式见证。反之，一旦深入局部边缘分布向全局联合分布拼合的**结构概率层**，`P/NP` **恰恰是地地道道的概率相容与局部随机核验鸿沟问题**：一方面，在 $\{0,1\}^3$ 均匀赋值分布下，可满足奇偶系统 $S_{\mathrm{SAT}}$ 与受挫奇偶系统 $S_{\mathrm{UNSAT}}$ 具有分毫不差的 `1` 子句（`4/8 = 1/2`）与 `2` 子句（`2/8 = 1/4`）满足矩而仅在 `3` 子句全局联合事件上劈裂为 `2/8 = 1/4` 对比 `0/8 = 0`，等价地在二阶 Sherali--Adams 显式双变元非负局部边缘分布族上赋 $\tilde{\mu}_{ij}^{\mathrm{SA}_2}((0,1))=\tilde{\mu}_{ij}^{\mathrm{SA}_2}((1,0))=1/2$ 可令全部单变元边缘一致且每条奇偶边局部满足权重达 `1` 却不存在任何支撑在解集上的三维全局概率分布（尽管二阶 `SoS` 平方非负性因奇偶边迫使 $\widetilde{\mathbb{E}}_{\mathrm{SA}_2}[(s_0+s_1+s_2)^2] = 3 - 6 = -3 < 0$ 而能反驳此三元三角形，但在随机与 Tseitin 扩张图 `3-XOR`/`3-SAT` 上 Grigoriev 2001 与 Schoenebeck 2008 证明直至线性阶 $d = \Omega(n)$ 仍存在合法 `SoS` 伪分布，`文献结果`）；另一方面，`PCP` 定理与 Håstad `7/8` 最优不可近似定理（`文献结果`）把微观 $0$ 对比 $2^{-n}$ 的针尖差距，一举放大为对任意固定 $0 < \varepsilon < 1/8$ 判定随机子句抽检最优通过率究竟为 `1` 还是不超过单子句 **`Chair7`（`56/64 = 7/8`）** 期望高原上方 $\frac{7}{8} + \varepsilon$ 的**宏观概率承诺鸿沟**！

本节分三步完成这一结构概率划界：[§38.63.1](#sec-ch38-63-1)剖析盲目均匀采样盲区与 `BPP` 分界、`#P` 精确分子计数（及 `PP` 多数票阈值决策）与 `1 + 6 = 7` 步条件概率正性自归约链；[§38.63.2](#sec-ch38-63-2)剖析奇偶局部边缘相容对比全局联合崩塌、`Chair7`（`7/8`）期望锁定与 `PCP`／Håstad 宏观概率鸿沟，并封装五元组模型 $\mathfrak{Q}_{\mathrm{PNP\text{-}Prob}}$；[§38.63.3](#sec-ch38-63-3)给出四类复杂性—概率定位总表、十通道零浮点核验总账、四层认识论封账与开放前沿，并顺势引出 `P/NP` 在闭合 `4096` 与极小圆弧空间中的完整几何层上同调图景。

---

## 38.63.1 为何 `P/NP` 不是朴素蒙特卡洛采样：`BPP` 指数盲区、`#P` 计数分界与条件概率正性自归约 {#sec-ch38-63-1}

### 38.63.1.1 朴素经验轮询的指数盲区：`0` 对比 $64^{-K} = 2^{-n}$、`8` 点步长采样 `0 / 8` 撞车与去随机化猜想 {#sec-ch38-63-1-1}

在日常经验直觉中，“用概率方法求解搜索问题”最容易被误解为**盲目均匀抽样猜解**（oblivious uniform Monte Carlo witness guessing，注意它只是有界误差概率多项式时间类 `BPP`〔Gill 1977，`文献结果`〕中最朴素的无结构黑盒采样特例，而非涵盖一切自适应随机算法的整个 `BPP`）：从均匀状态空间 $\Omega_{2^n} = \{0,\dots,2^n - 1\}$（均匀测度 $P_{\mathrm{unif}}(E) := \lvert E\rvert / 2^n$）独立盲抽 $M = \mathrm{poly}(n)$ 个候选见证，试图靠经验频率 $\widehat{P}_M(E)$ 在加性误差 $\pm \varepsilon = \pm 1/\mathrm{poly}(n)$ 内捕捉解的存在。然而沿[§38.62](ch38-s62-nested-4096-p-vs-np-expression-and-fractal-probability-renormalization.md)的 $K$ 层嵌套状态空间（$n = 6K$ 比特，$\lvert\Omega_{2^n}\rvert = 64^K = 2^n$）考察见证事件 $E = \{w \in \Omega_{2^n} \colon V(x,w) = 1\}$ 时，无解实例 $E = \varnothing$（`UNSAT`）与唯一针尖解实例 $E = \{w^*\}$（`SAT`）之间的真实测度差 $\Delta P = 64^{-K} = 2^{-n}$ 随层数 $K$ 指数衰减，远低于任何多项式盲采样本量的分辨极限（在单层 `64` 态空间 $\Omega_{64}$ 上，以步长 `9` 的 `8` 点确定性均匀轮询集 $S_8 = \{(9k + 3) \bmod 64 \colon k = 0,\dots,7\}$ 检验，`UNSAT` 与唯一真解 `{42}` 的经验命中率完全重合于 **`0 / 8`**，`手工推导` / `NUM`）：

$$
\begin{aligned}
P_{\mathrm{unif}}(\varnothing) &\;=\; 0, \qquad P_{\mathrm{unif}}\bigl(\{w^*\}\bigr) \;=\; \frac{1}{64^K} \;=\; 2^{-n} \qquad (n = 6K,\; \Delta P = 64^{-K} = 2^{-n}), \\
\mathbb{P}\bigl(\widehat{P}_M(\{w^*\}) = 0\bigr) &\;=\; \bigl(1 - 2^{-n}\bigr)^M \;\ge\; 1 - M\cdot 2^{-n}, \\
S_8 &\;:=\; \bigl\{(9k + 3) \bmod 64 \colon k = 0,\dots,7\bigr\} \;=\; \{3, 12, 21, 30, 39, 48, 57, 2\}, \qquad \widehat{P}_{S_8}(\varnothing) \;=\; \widehat{P}_{S_8}\bigl(\{42\}\bigr) \;=\; \frac{\mathbf{0}}{\mathbf{8}}.
\end{aligned} \tag{38.63.1}
$$

式（38.63.1）第三行在 `64` 态原胞上把这一采样盲区展示得一清二楚（`手工推导` / `NUM`）：由于 $\gcd(9,64) = 1$，`8` 点步长序列 `[3, 12, 21, 30, 39, 48, 57, 2]` 均匀横跨各区段，甚至在 $k = 2$ 处恰好踩中[§38.29](ch38-s29-p-vs-np-quotient-homomorphism-3sat-moat-and-three-tier-ladder.md)的对径伪吸引子 `21`，却与唯一针尖见证 `42` 擦肩而过；面对真实概率为 `0 / 64 = 0` 的 `UNSAT` 实例与真实概率为 `1 / 64` 的 `{42}` 实例，这 `8` 次轮询输出的经验命中计数同为 **`0 / 8`**，经验估计值同为 `0`。

推广到一般维数 $n = 6K$，$M = \mathrm{poly}(n)$ 次独立**盲目均匀见证抽样**在空集 $\varnothing$ 与单点集 $\{w^*\}$ 上诱导的样本分布总变差距离不超过 $M \cdot 2^{-n} \to 0$，绝无可能跨过常数有界误差门槛（如 $1/3$）——这严格解释了为何 `NP` 不能归结为盲目均匀抽样（朴素蒙特卡洛随机猜解；但必须强调：盲目均匀抽样失效**并不证明** $\mathrm{NP} \nsubseteq \mathrm{BPP}$，因为一般 `BPP` 算法可利用公式内部代数／图结构作自适应随机演化，$\mathrm{NP} \stackrel{?}{\subseteq} \mathrm{BPP}$ 仍属 `OPEN`）。更进一步，Impagliazzo 与 Wigderson（1997，`文献结果`）证明：只要指数时间类 $\mathrm{E} = \mathrm{DTIME}(2^{O(n)})$ 中存在需要 $2^{\Omega(n)}$ 规模布尔电路的困难函数，伪随机发生器即可在多项式时间内去随机化 `BPP`，给出主猜想 $\mathrm{P} = \mathrm{BPP}$（无条件证明仍属 `OPEN`）。因此，在盲目均匀抽样轮询的朴素意义上，`P/NP` **不能归结为盲目均匀抽样**。

### 38.63.1.2 `#P` 精确分子计数对比 `NP` 正性阈值 $P(E) > 0$：`1 + 6 = 7` 步条件概率链式放大自归约 {#sec-ch38-63-1-2}

既然盲目经验采样太弱，那么把问题加强为“算出精确有理概率 $P_{\mathrm{unif}}(E) = \lvert W(x)\rvert / 2^n$”是否就是 `NP`？答案同样是否定的——这里必须严格区分三类不同的计算任务：输出精确整数见证纤维计数 $\lvert W(x)\rvert = \lvert E\rvert$ 定义了 **`#P` 精确计数函数类**（Valiant 1979，`文献结果`，如[§38.29](ch38-s29-p-vs-np-quotient-homomorphism-3sat-moat-and-three-tier-ladder.md)中 `{0,1}` 矩阵积和式计数属 `#P`-完全，而二分图完美匹配存在性 $\operatorname{perm}(A) > 0$ 却属 `P`），判定**无界误差多数票阈值** $P_{\mathrm{unif}}(V(x,W)=1) > 1/2$ 则定义了决策类 **`PP`**（Gill 1977），二者满足已证复杂性包含关系 $\mathrm{NP} \subseteq \mathrm{PP}$ 与 Toda 定理 $\mathrm{PH} \subseteq \mathrm{P}^{\#\mathrm{P}} = \mathrm{P}^{\mathrm{PP}}$（Toda 1991，`文献结果`，经阈值平移与二分搜索使 `#P` 与 `PP` 的多项式时间图灵闭包重合，而无条件严格包含 $\mathrm{NP} \subsetneq \mathrm{PP}$ 或 $\mathrm{P} \neq \mathrm{PP}$ 仍属 `OPEN`）。与之相对，概率测度的非负性使 **`NP` 对应零底线见证正性判定任务** $P_{\mathrm{unif}}(E) > 0$（对偶地，`co-NP` 判定全域零测度 $P_{\mathrm{unif}}(E) = 0$）。

在自可约问题上，从“判定是否存在解”到“显式构造出一枚见证 $w^* \in E$”甚至完全不需要 `#P` 的精确分子值，只需一台回答条件概率是否严格大于零的布尔正性神谕！在 $\Omega_{2^n}$ 上按二进制低 $k$ 位前缀定义二进柱集 $F_k(r) := \{w \in \Omega_{2^n} \colon w \equiv r \pmod{2^k}\}$（$0 \le k \le n$，$\lvert F_k(r)\rvert = 2^{n-k}$，$F_0(0) = \Omega_{2^n}$），全概率公式保证非零父柱集必有至少一个非零子柱集（`手工推导` / `NUM`）：

$$
\begin{aligned}
P_{\mathrm{unif}}\bigl(E \mid F_{k-1}(r_{k-1})\bigr) &\;=\; \frac{1}{2}\,P_{\mathrm{unif}}\bigl(E \mid F_k(r_{k-1} + 2^{k-1})\bigr) \;+\; \frac{1}{2}\,P_{\mathrm{unif}}\bigl(E \mid F_k(r_{k-1})\bigr) \qquad (1 \le k \le n), \\
P_{\mathrm{unif}}\bigl(\{w^*\} \mid F_k(r_k)\bigr) &\;=\; \frac{1}{2^{n-k}} \;=\; 2^k\,P_{\mathrm{unif}}\bigl(\{w^*\}\bigr) \qquad \bigl(w^* \equiv r_k \pmod{2^k}\bigr), \\
E = \{42\} \implies \bigl(P_{\mathrm{unif}}(E \mid F_k(r_k))\bigr)_{k=0}^6 &\;=\; \Bigl(\mathbf{\frac{1}{64}},\, \mathbf{\frac{1}{32}},\, \mathbf{\frac{1}{16}},\, \mathbf{\frac{1}{8}},\, \mathbf{\frac{1}{4}},\, \mathbf{\frac{1}{2}},\, \mathbf{\frac{1}{1}}\Bigr), \qquad r_{0..6} = (0,0,2,2,10,10,\mathbf{42}).
\end{aligned} \tag{38.63.2}
$$

依式（38.63.2），向下自归约（downward self-reducibility）在概率语言下正是**条件概率正性链式变焦**：先用 `1` 次根查询检验 $P_{\mathrm{unif}}(E \mid F_0(0)) > 0$；若为真，则在每一步 $k = 1,\dots,n$ 优先测试第 $k-1$ 位取 `1` 的分支 $P_{\mathrm{unif}}(E \mid F_k(r_{k-1} + 2^{k-1})) > 0$（为真则令 $r_k = r_{k-1} + 2^{k-1}$，为假则由全概率守恒必有 $P_{\mathrm{unif}}(E \mid F_k(r_{k-1})) > 0$，无需二次查询即令 $r_k = r_{k-1}$），总计至多 $1 + n$ 次布尔正性查询（在 $\Omega_{64}$ 上至多 `1 + 6 = 7` 次）便能精确提取见证（`手工推导` / `NUM`）：

- **无解实例 `UNSAT`（$E = \varnothing$）**：第 `0` 步根查询给出 $P_{\mathrm{unif}}(\varnothing \mid F_0(0)) = 0/64 = 0$，正性判定为假，当场停机并返回空集，零误报；
- **唯一针尖解 $E = \{42\}$（$42 = \mathtt{101010}_2$）**：根查询 `1/64 > 0` 通过后，依次对候选余数 `(1, 2, 6, 10, 26, 42)` 执行 `6` 次条件正性查询，返回布尔序列 `(假, 真, 假, 真, 假, 真)`，锁定前缀余数链 `(0, 0, 2, 2, 10, 10, 42)`，使条件存活概率沿 **`1/64` $\to$ `1/32` $\to$ `1/16` $\to$ `1/8` $\to$ `1/4` $\to$ `1/2` $\to$ `1/1`** 单调逐级翻倍，最终在单点柱集 $F_6(42) = \{42\}$ 处以确定性条件概率 `1` 锁定 **`w* = 42`**；
- **双见证对径纤维 $E = \{21, 42\}$（$21 = \mathtt{010101}_2$）**：根查询给出 $2/64 = 1/32 > 0$；第 $k = 1$ 步优先测试末位比特 `1`（奇余数 $r = 1$）时，因 $21 \equiv 1 \pmod 2$ 使 $P_{\mathrm{unif}}(E \mid F_1(1)) = \mathbf{1/32} > 0$ 为真，算法当即切入奇分支并沿余数链 `(0, 1, 1, 5, 5, 21, 21)`（条件概率链 `1/32` $\to$ `1/32` $\to$ `1/16` $\to$ `1/8` $\to$ `1/4` $\to$ `1/2` $\to$ `1/1`）确定性锁定 **`w* = 21`**。

由此可见，`NP` 搜索与判定的全部计算复杂度都凝聚在**“给定局部条件前缀后，全局事件的条件概率究竟等于 `0` 还是严格大于 `0`”**这一道正性判定门槛之上。

::: {.viz src="pnp-as-probability-pcp-hastad78-sandbox" preset="blind-sampling-0of8-vs-condprob-6step-zoom42" height="500"}
固定步长八次盲抽对比低位余数条件正性自归约变焦（`NUM` / `MODEL`）：左立方体上品红“落空的探点”沿步长 $9$ 探查 $8$ 点 $[3, 12, 21, 30, 39, 48, 57, 2]$（琥珀色“当前”标示第 $t$ 问），在 $\varnothing$ 与 $\{42\}$ 上均报 `0 / 8`；右立方体依式（38.63.2）按低位余数 $w \equiv r \pmod{2^k}$ 优先测试 `1` 分支作根正性加 `6` 步条件正性自归约，将青色“仍在盒内”态沿 $64 \to 32 \to 16 \to 8 \to 4 \to 2 \to 1$ 收束，在 $\{42\}$ 上沿 $(0,0,2,2,10,10,42)$（$1/64 \to \dots \to 1/1$）锁定 $w^* = 42$，在 $\{21,42\}$ 上沿 $(0,1,1,5,5,21,21)$ 锁定 $w^* = 21$。
:::

---

## 38.63.2 为何 `P/NP` 真是一个结构概率问题：边缘—联合伪分布崩塌与 PCP / Håstad `7/8`（`Chair7`）宏观概率鸿沟 {#sec-ch38-63-2}

### 38.63.2.1 局部边缘相容对比全局联合存在：一阶 `[1/2]` 与二阶 `[1/4]` 全同下的三阶崩塌及 `SoS` 伪分布 {#sec-ch38-63-2-1}

为什么脱离穷举就难以直接判定 $P_{\mathrm{unif}}(E) > 0$？因为 `NP` 局部约束系统只给出低元局部子事件 $C_1,\dots,C_m$，真正困难的是**彼此局部相容的低阶边缘分布能否延拓为支撑在解集上的非负归一化全局联合概率分布**！在三比特空间 $\{0,1\}^3 = \{(x_0,x_1,x_2)\}$（向 `6` 比特原胞 $\Omega_{64} = \{0,1\}^3 \times \{0,1\}^3$ 柱面提升时全部计数同步乘以 $2^3 = 8$）上，并排对比可满足偶奇偶三角形 $S_{\mathrm{SAT}} := \{x_0 \oplus x_1 = 0,\; x_1 \oplus x_2 = 0,\; x_0 \oplus x_2 = 0\}$（翻转中间位 $b_1 = 1 \oplus x_1$ 并取 $b_0 = x_0, b_2 = x_2$ 即与混合符号系统 $F_{\mathrm{SAT}} = \{b_0 \neq b_1,\; b_1 \neq b_2,\; b_2 = b_0\}$ 规范等价，且具有完全相同的均匀边缘分布）与受挫奇奇偶系统 $S_{\mathrm{UNSAT}} := \{x_0 \oplus x_1 = 1,\; x_1 \oplus x_2 = 1,\; x_0 \oplus x_2 = 1\}$ 的均匀赋值满足矩，以及 $S_{\mathrm{UNSAT}}$ 上二阶 Sherali--Adams 显式局部边缘对比二阶 `SoS` 平方非负性（`手工推导` / `NUM`）：

$$
\begin{aligned}
S_{\mathrm{SAT}}\text{（或经 }b_1 = 1\oplus x_1\text{ 等价之 }F_{\mathrm{SAT}}\text{，均匀 }\{0,1\}^3\text{）} &\colon P_1 = \Bigl[\frac{4}{8},\frac{4}{8},\frac{4}{8}\Bigr] = \Bigl[\mathbf{\frac{1}{2}},\mathbf{\frac{1}{2}},\mathbf{\frac{1}{2}}\Bigr], \;\; P_2 = \Bigl[\frac{2}{8},\frac{2}{8},\frac{2}{8}\Bigr] = \Bigl[\mathbf{\frac{1}{4}},\mathbf{\frac{1}{4}},\mathbf{\frac{1}{4}}\Bigr], \;\; P_3 = \mathbf{\frac{2}{8} = \frac{1}{4}}\;\;\Bigl(\Omega_{64}\text{ 提升 }\frac{16}{64}\Bigr), \\
S_{\mathrm{UNSAT}}\text{（均匀分布；SA}_2\text{ 边缘对比 SoS}_2\text{）} &\colon P_1 = \Bigl[\mathbf{\frac{1}{2}},\mathbf{\frac{1}{2}},\mathbf{\frac{1}{2}}\Bigr],\; P_2 = \Bigl[\mathbf{\frac{1}{4}},\mathbf{\frac{1}{4}},\mathbf{\frac{1}{4}}\Bigr],\; P_3 = \mathbf{\frac{0}{8} = 0}; \quad \tilde{\mu}_{ij}^{\mathrm{SA}_2}(0,1)=\tilde{\mu}_{ij}^{\mathrm{SA}_2}(1,0)=\mathbf{\frac{1}{2}},\;\; \widetilde{\mathbb{E}}_{\mathrm{SA}_2}\!\bigl[(s_0+s_1+s_2)^2\bigr] = \mathbf{-3} < 0.
\end{aligned} \tag{38.63.3}
$$

式（38.63.3）从均匀满足矩、Sherali--Adams 局部相容边缘与 `SoS` 平方非负性三个层次把局部相容与全局崩塌刻画得滴水不漏（`手工推导` / `NUM`）：

- **（a）均匀赋值分布下 `1` 子句（`4/8 = 1/2`）与 `2` 子句（`2/8 = 1/4`）满足矩完全全同，仅在 `3` 子句全局联合事件处劈裂**：在 $\{0,1\}^3$ 均匀分布下，$S_{\mathrm{SAT}}$（以及经中间位翻转 $b_1 = 1 \oplus x_1$ 规范等价的混合符号三角形 $F_{\mathrm{SAT}} = \{b_0 \neq b_1, b_1 \neq b_2, b_2 = b_0\}$）与 $S_{\mathrm{UNSAT}}$ 的单子句满足率同为 **`4/8 = 1/2`**（$\Omega_{64}$ 提升 `32/64`），任两子句联合满足率亦同为 **`2/8 = 1/4`**（$\Omega_{64}$ 提升 `16/64`，且均满足两两独立 $\frac{1}{4} = \frac{1}{2}\times\frac{1}{2}$），唯独在三子句全局联合满足事件上分裂为 **`2/8 = 1/4`**（$S_{\mathrm{SAT}}$ 上为 $\{(0,0,0),(1,1,1)\}$，$F_{\mathrm{SAT}}$ 上为 $\{(0,1,0),(1,0,1)\}$）对比 **`0/8 = 0`**（$1\oplus 1\oplus 1 = 1 \neq 0$）；
- **（b）显式二阶 Sherali--Adams（$k = 2$）两两相容非负局部边缘分布族局部满足权重为 `1` 却无三维全局分布**：在受挫系统 $S_{\mathrm{UNSAT}}$ 的每对变元 $\{i,j\} \subset \{0,1,2\}$ 上赋显式双变元非负局部边缘分布 $\tilde{\mu}_{ij}^{\mathrm{SA}_2}((0,1)) = \tilde{\mu}_{ij}^{\mathrm{SA}_2}((1,0)) = 1/2$（其余为 `0`），则所有重叠单变元边缘严格一致于 $\tilde{\mu}_i(0) = \tilde{\mu}_i(1) = 1/2$，且每条奇偶约束 $x_i \oplus x_j = 1$ 的局部满足概率皆达 **`1`**，但因 $\bigcap (x_i \oplus x_j = 1) = \varnothing$，**不存在任何支撑在满足赋值上的三维全局概率分布**（至满阶 $k = 3$ 即被反驳）；
- **二阶 `SoS` 平方非负性对三元三角形的反驳对比大扩张图上线性阈值 $d < c n$ 以下的 `SoS` 存活**：改用自旋变量 $s_i = (-1)^{x_i} \in \{\pm 1\}$（$s_i^2 = 1$）时，$x_i \oplus x_j = 1$ 迫使 $s_i s_j = -1$，故二阶 Sherali--Adams 泛函给出 $\widetilde{\mathbb{E}}_{\mathrm{SA}_2}[(s_0 + s_1 + s_2)^2] = 3 - 6 = \mathbf{-3} < 0$，违背 `2` 阶 `SoS` 的平方非负性条件（对一切 $\deg p \le 1$ 要求 $\widetilde{\mathbb{E}}[p^2] \ge 0$）——因此尽管 `2` 阶 Sherali--Adams 仍可行，**`2` 阶 `SoS` 却能当场反驳这枚三变元奇偶三角形**；然而在困难随机与扩张图 Tseitin 三元 `3-XOR` 与 `3-SAT` 族上，一切低于线性阈值 $d < c n$（$c > 0$ 为依赖实例族的常数）的平方和皆会失明！

这直通现代组合优化与证明复杂性的**伪分布（pseudo-distributions）层级理论**（`文献结果`）：Sherali 与 Adams（1990）的 $k$ 阶线性规划层级显式强制所有不超过 $k$ 个变元的局部子集具有真实非负赋值边缘分布；而 Parrilo（2000）、Lasserre（2001）的 $d$ 阶平方和（`SoS`）半正定规划（`SDP`）层级求解满足归一性 $\widetilde{\mathbb{E}}^{(d)}[1] = 1$、布尔与阶数兼容的编码子句多项式等式约束（$\widetilde{\mathbb{E}}^{(d)}[q(x_i^2 - x_i)] = 0$ 或 $\widetilde{\mathbb{E}}^{(d)}[q(s_i^2 - 1)] = 0$，以及对一切编码约束 $g_j = 0$ 且 $\deg(q g_j) \le d$ 有 $\widetilde{\mathbb{E}}^{(d)}[q g_j] = 0$）且对一切 $\deg p \le d/2$ 满足平方非负性 $\widetilde{\mathbb{E}}^{(d)}[p^2] \ge 0$ 的线性伪期望泛函——普通 $d$ 阶 `SoS` 仅在至多 $\lfloor d/2\rfloor$ 个变元的子集上自动保证真实非负局部赋值分布（因 $n$ 变元布尔单点指示多项式 $\prod_{i=1}^n \frac{1 \pm s_i}{2}$ 次数为 $n$、未约化平方次数为 $2n$，故保证 $k$ 变元非负局部边缘须取 $2k$ 阶 `SoS` 或显式 $k$ 阶 Sherali--Adams 约束），而 $n$ 阶 Sherali--Adams（或在 `0/1` 或 $\pm 1$ 禁态等式编码下的 $2n$ 阶平方和 `SoS`）则能反驳一切不可满足的 $n$ 变元布尔系统（`0` 个全局分布）。Grigoriev（2001）与 Schoenebeck（2008）严格证明了困难随机与扩张图 Tseitin `3-XOR` 与 `3-SAT` 无解实例族上的**线性 `SoS` 阶数下界 $d = \Omega(n)$**（`文献结果`）：对一切 $d < c n$（$c > 0$ 为依赖实例族的常数）均存在合法 `SoS` 伪分布，故反驳至少需线性阶 $d \ge c n = \Omega(n)$；在布尔约束（$s_i^2 = 1$ 或 $x_i^2 = x_i$）约化下，阶 $\le d$ 的多线性矩基张成 $\sum_{j=0}^d \binom{n}{j} = 2^{\Omega(n)}$ 个互异矩（上界不超过 $2^n$ 个多线性矩与 $4^n$ 个矩矩阵元，即便不约化也有 $\binom{n+d}{d} = 2^{O(n)}$，$d = \Theta(n)$），从而导出指数级 $2^{\Omega(n)}$ 的标准 `SDP` 规模下界（注：这是标准 `SoS` 半正定松弛层级的规模下界，而非对一切算法的无条件时间下界——例如 $\mathbb{F}_2$ 高斯消元可在 $O(n^3)$ 时间内解破纯 `3-XOR`，但在非线性 `3-SAT` 上失效）。从这一结构视角看，`NP` 正是**局部可允许支撑集上的存在性联合概率测度问题**（而将预先给定数值的局部边缘分布延拓为全局联合分布则构成更严格的凸分布粘合条件）。

::: {.viz src="pnp-as-probability-pcp-hastad78-sandbox" preset="pseudo-distribution-parity-1half-1quarter-vs-3way-collapse" height="500"}
三条奇偶约束的一阶与二阶满足矩一致对比三阶全局交集崩塌（`NUM` / `MODEL`）：随琥珀色“当前阶数” $d$ 从 $1$ 推至 $3$（切换任一起始子句统计青色“满足前 d 条”与品红“刚被第 d 条排除”计数），矛盾组与相容组的单子句（$d = 1$，`32 / 64 = 1/2`）及双子句（$d = 2$，`16 / 64 = 1/4`）通过计数与满足矩对一切起始子句完全一致，直至三子句（$d = 3$）联合交集才劈裂为 `0 / 64 = 0` 对比 `16 / 64 = 1/4`。
:::

### 38.63.2.2 `PCP` 定理与 Håstad `7/8`（`Chair7`）宏观概率鸿沟及五元组模型 $\mathfrak{Q}_{\mathrm{PNP\text{-}Prob}}$ {#sec-ch38-63-2-2}

如果把随机性从“在 $2^n$ 个状态中盲抽赋值”对偶地翻转到“对候选见证 $w$ 随机抽检一条局部子句”，概率与 `P/NP` 的等价性便以最震撼的宏观常数鸿沟显现出来。在任意含 $m$ 条规范三变元子句（每条子句架在 `3` 个互异变元上）的 `3-SAT` 公式 $\Phi = C_1 \land \dots \land C_m$ 中，每条子句恰好封禁 $2^3 = 8$ 个三比特极性角中的 `1` 个角、放行其余 `7` 个角——这正是[§38.60](ch38-s60-forward-vs-backward-probability-minimal-arc-stokes-and-chair7-pnp.md)–[§38.62](ch38-s62-nested-4096-p-vs-np-expression-and-fractal-probability-renormalization.md)贯穿始终的 **`Chair7` 单子句存活比 `56 / 64 = 7 / 8`**！定义赋值 $w$ 在均匀随机子句抽检下的局部核验通过概率 $P_{\mathrm{check}}(w;\Phi) := \frac{1}{m}\sum_{j=1}^m \mathbf{1}[w \models C_j]$；由期望线性性，不论 $\Phi$ 有解还是无解，均匀随机 `(状态, 子句)` 对的总通过率恒定锁死在 **`7 / 8`**，并由概率法一阶矩界保证总存在满足至少 $\frac{7}{8}$ 子句的赋值（在 $\Omega_{64}$ 上对比封禁 $\{b_0,b_1,b_2\}$ 全部 `8` 角的受挫八子句立方体 $\Phi_{\mathrm{UNSAT}}^{(8)}$ 与保留低三位 `(0,1,0)` 而改用第 `8` 条子句 $(b_3 \lor b_4 \lor b_5)$ 封禁高三位 `(0,0,0)` 的可满足八子句实例 $\Phi_{\mathrm{SAT}}^{(8)}$，共 $64 \times 8 = 512$ 次局部检查，`手工推导` / `NUM`）：

$$
\begin{aligned}
\mathbb{E}_{W \sim \mathrm{Unif}(\Omega_{2^n})}\bigl[P_{\mathrm{check}}(W;\Phi)\bigr] &\;=\; \frac{1}{m}\sum_{j=1}^m P_{\mathrm{unif}}(W \models C_j) \;=\; \mathbf{\frac{7}{8}} \implies \max_{w \in \Omega_{2^n}} P_{\mathrm{check}}(w;\Phi) \;\ge\; \mathbf{\frac{7}{8}}, \\
\Phi_{\mathrm{UNSAT}}^{(8)} \colon \frac{1}{512}\sum_{w=0}^{63}\sum_{j=1}^8 \mathbf{1}[w \models C_j] &\;=\; \frac{448}{512} \;=\; \mathbf{\frac{7}{8}}, \qquad \max_{w \in \Omega_{64}} P_{\mathrm{check}}\bigl(w;\Phi_{\mathrm{UNSAT}}^{(8)}\bigr) \;=\; \mathbf{\frac{7}{8}}, \\
\Phi_{\mathrm{SAT}}^{(8)} \colon \frac{1}{512}\sum_{w=0}^{63}\sum_{j=1}^8 \mathbf{1}[w \models C_j'] &\;=\; \frac{448}{512} \;=\; \mathbf{\frac{7}{8}}, \qquad P_{\mathrm{check}}\bigl(\mathbf{42};\Phi_{\mathrm{SAT}}^{(8)}\bigr) \;=\; \mathbf{\frac{8}{8} = 1}.
\end{aligned} \tag{38.63.4}
$$

式（38.63.4）在 `512` 次 `(状态, 子句)` 检查表上揭示了极其精妙的概率分岔（`手工推导` / `NUM`）：在受挫八子句实例 $\Phi_{\mathrm{UNSAT}}^{(8)}$ 中，每个状态 $w \in \Omega_{64}$ 的低三位恰撞上 `8` 个被禁角之一，故**全部 `64 / 64` 个状态整齐划一地通过 `7 / 8` 条子句**，满足对总计数为 `448`（占 `512` 次检查的归一化期望 `448 / 512 = 7 / 8`），最大核验概率被死死钉在平坦高原 $\max_w P_{\mathrm{check}}(w) = \mathbf{7 / 8}$（`0` 个状态达 `8 / 8`）；而在围绕 `42` 构造的可满足八子句实例 $\Phi_{\mathrm{SAT}}^{(8)}$ 中，`64` 个赋值的得分谱精确分布为 `[8/8 × 7, 7/8 × 50, 6/8 × 7]`（总满足对计数 $56 + 350 + 42 = \mathbf{448}$，**均匀随机赋值的期望通过率依然等于 `448 / 512 = 7 / 8`**），而最优值在见证 **`w* = 42`**（低三位 $(b_0,b_1,b_2) = (0,1,0)$、高三位 $(b_3,b_4,b_5) = (1,0,1)$）处一举刺破 `7 / 8` 期望高原，跃迁至确定性满分 **`8 / 8 = 1`**！

这一有限 `Chair7` 原型在渐近复杂性理论中的严格定格，正是著名的**概率可检验证明（`PCP`）定理**（$\mathrm{NP} = \mathrm{PCP}[O(\log n), O(1)]$，Arora & Safra 1998；Arora, Lund, Motwani, Sudan & Szegedy 1998）与 Johan Håstad 的**最优不可近似性定理**（Håstad 2001，`文献结果`）：虽然在任意规范 `3-SAT` 公式上，均匀随机赋值**在期望上**总能达到 `7 / 8` 的子句满足率（且条件期望法可在确定性多项式时间内找到 $\ge 7/8$ 的赋值），但对**任意固定常数 $0 < \varepsilon < 1/8$**，要在多项式时间内区分一个规范 `3-SAT` 实例究竟“完全可满足，即存在令随机子句抽检以概率 `1` 通过的见证（完备性 `1`）”，还是“一切赋值的随机子句抽检通过率皆不超过 $\frac{7}{8} + \varepsilon$（可靠性 $\frac{7}{8} + \varepsilon < 1$；若改用近可满足完备性 $1 - \varepsilon$ 对比可靠性 $\frac{7}{8} + \varepsilon$，则取 $0 < \varepsilon < 1/16$ 使 $1 - \varepsilon > \frac{7}{8} + \varepsilon$）”，是 **`NP`-难的；因此这样的多项式时间区分器存在当且仅当 $\mathrm{P} = \mathrm{NP}$**！换言之，`PCP` 归约把状态空间上微不可察的 $0$ 对比 $2^{-n}$ 存在性针尖，等价放大成了局部随机验证器上跨度趋近 `1 / 8` 的 **`1` 对比 `7/8 + ε`（$0 < \varepsilon < 1/8$）宏观概率鸿沟**，而这道鸿沟的可靠性底线恰好落在本书几何原胞的单子句 `Chair7` 存活比 **`7 / 8`** 之上（渐近硬度属 `文献结果`，将单子句 `56/64 = 7/8` `Chair7` 测度同 `PCP` 可靠性底线并置统一属本书 `MODEL` 综合）。

::: {.viz src="pnp-as-probability-pcp-hastad78-sandbox" preset="pcp-hastad-448of512-sea-level-vs-witness42-peak" height="500"}
八子句 `Chair7` 抽检的 `448 / 512 = 7 / 8` 共同海平面对比 $w^* = 42$ 满分峰顶（`NUM` / `MODEL`）：两组八子句公式在 $512$ 次局部检查中总满足对数同为 `448`（青色“海平面与满分”锁在 `7 / 8`），不可满足侧 `64 / 64` 个赋值齐平于 `7 / 8`，可满足侧则在琥珀色“当前赋值” $w^* = 42$ 等 `7` 处刺出 `8 / 8 = 1` 满分峰（另 `50` 处留于 `7 / 8`、`7` 处呈品红“低于海平面与缺口” `6 / 8`）。
:::

::: {.definition #def-ch38-pnp-probabilistic-characterization-model title="P/NP 问题的条件概率正性自归约、伪分布边缘延拓与 Chair7（7/8）PCP 宏观概率鸿沟五元组模型（MODEL）"}
在本书 **`MODEL`** 多尺度概率—复杂性综合层中，**`P/NP` 概率刻画与划界模型**定义为五元组

$$
\mathfrak{Q}_{\mathrm{PNP\text{-}Prob}} \;:=\; \Bigl(\bigl(\Omega_{2^n},\, P_{\mathrm{unif}},\, \Delta P_{64^{-K}}\bigr),\; \mathcal{R}_{\mathrm{cond}>0},\; \bigl(\widetilde{\mathbb{E}}^{(d)},\, \mathcal{M}_{\mathrm{loc}\to\mathrm{glob}}\bigr),\; \bigl(P_{\mathrm{check}},\, \tfrac{7}{8}_{\mathrm{Chair7}},\, \mathrm{Gap}_{1,\,\frac{7}{8}+\varepsilon}\bigr),\; \mathcal{D}_4\Bigr), \tag{38.63.5}
$$

其中：（1）$(\Omega_{2^n}, P_{\mathrm{unif}}, \Delta P_{64^{-K}})$ 为 $K$ 层嵌套状态空间（$n = 6K$，$\lvert\Omega_{2^n}\rvert = 64^K = 2^n$）上的均匀纤维测度载体，记录无解空集 $P_{\mathrm{unif}}(\varnothing) = 0$ 与唯一针尖见证 $P_{\mathrm{unif}}(\{w^*\}) = 64^{-K} = 2^{-n}$ 相对多项式盲目均匀抽样经验分辨率 $\pm 1/\mathrm{poly}(n)$ 的指数盲区（区别于一般自适应 `BPP`）；（2）$\mathcal{R}_{\mathrm{cond}>0}$ 为二进前缀柱集 $F_k(r) = \{w \in \Omega_{2^n} \colon w \equiv r \pmod{2^k}\}$ 上的条件概率正性自归约算子，仅调用布尔正性判定 $P_{\mathrm{unif}}(E \mid F_k(r)) > 0$ 即在至多 $1 + n$ 次查询内将唯一见证的条件测度沿 $2^{-n} \to 2^{1-n} \to \dots \to 1$ 放大至 `1` 并提取显式见证；（3）$(\widetilde{\mathbb{E}}^{(d)}, \mathcal{M}_{\mathrm{loc}\to\mathrm{glob}})$ 将 `NP` 可满足性刻画为局部相容边缘约束向真实非负归一化全局联合概率测度延拓的存在性问题 $\mathcal{M}_{\mathrm{loc}\to\mathrm{glob}}$，并与 $k$ 阶 Sherali--Adams 显式局部边缘及 $d$ 阶 `SoS` 平方非负伪期望泛函 $\widetilde{\mathbb{E}}^{(d)}$（普通 $d$ 阶 `SoS` 仅在 $\le \lfloor d/2\rfloor$ 变元子集上自动保证非负局部赋值分布，并在随机／Tseitin 无解族上存续至线性阶 $d = \Omega(n)$）对照；（4）$(P_{\mathrm{check}}, \frac{7}{8}_{\mathrm{Chair7}}, \mathrm{Gap}_{1,\,\frac{7}{8}+\varepsilon})$ 为规范 `3-SAT` 实例上的局部随机子句抽检通过率泛函，其均匀赋值期望恒锁死于单子句 `Chair7` 存活比 $\frac{56}{64} = \frac{7}{8}$，并借 `PCP` 与 Håstad 定理（对任意固定 $0 < \varepsilon < 1/8$）将 $\mathrm{P} \stackrel{?}{=} \mathrm{NP}$ 等价转化为区分 $\max_w P_{\mathrm{check}}(w) = 1$ 与 $\le \frac{7}{8} + \varepsilon$ 的宏观概率承诺问题；（5）$\mathcal{D}_4$ 为划分盲采／`BPP`、`NP`、`co-NP` 与 `#P`（及多数票阈值类 `PP`）概率算子的复杂性定位映射。
:::

---

## 38.63.3 四类复杂性—概率定位总表、十通道零浮点核验总账、四层认识论封账与开放概率复杂性前沿 {#sec-ch38-63-3}

### 38.63.3.1 `BPP`、`NP`、`co-NP` 与 `#P` 四类复杂性—概率定位对照总表 {#sec-ch38-63-3-1}

下表在同一有限均匀概率空间 $(\Omega_{2^n}, P_{\mathrm{unif}})$ 与局部随机验证器 $P_{\mathrm{check}}$ 上，严格划定四大核心复杂性类各自对应的概率问题形态与可计算边界（`NUM` / `MODEL` / `文献结果`）：

| 复杂性类 | 同一概率空间上的精确概率算子与判定目标 | `64` 态原胞代表性算术见证（`手工推导` / `NUM`） | 与 `P/NP` 主问题的精确结构关系（`文献结果` / `OPEN`） |
| :--- | :--- | :--- | :--- |
| **1. 盲采对比 `BPP`** | **盲目均匀猜解 vs. 有界误差随机算法**：盲目均匀采样以 $M = \mathrm{poly}(n)$ 样本在 $\pm 1/\mathrm{poly}(n)$ 内估计 $P_{\mathrm{unif}}(E)$；一般 `BPP` 允许任意多项式时间自适应随机计算 | `8` 点步长盲采 `[3,12,21,30,39,48,57,2]` 在 `UNSAT`（`0/64`）与 `{42}`（`1/64`）上同得 **`0 / 8`** | **盲采失明但非 $\mathrm{NP}\nsubseteq\mathrm{BPP}$ 证明**：盲目均匀猜解无法分辨 $0$ 与 $2^{-n}$；自适应 $\mathrm{NP}\stackrel{?}{\subseteq}\mathrm{BPP}$ 及无条件 $\mathrm{P} \stackrel{?}{=} \mathrm{BPP}$（Impagliazzo--Wigderson 1997）均属 `OPEN` |
| **2. `NP`** | **尖锐非零正性／边缘延拓／`PCP` 宏观鸿沟**：判定 $P_{\mathrm{unif}}(E) > 0$（等价于存在支撑在解集上的全局联合分布；经 `PCP` 归约变换实例后化为 `3-SAT` 最优抽检率 `1` vs. $\le \frac{7}{8} + \varepsilon$ 的承诺问题，$0 < \varepsilon < 1/8$） | `{42}` 经 `1 + 6 = 7` 次条件正性查询沿 `1/64` $\to \dots \to$ `1/1` 锁解；$\Phi_{\mathrm{SAT}}^{(8)}$ 期望 `448/512 = 7/8`（`448` 对）而 `w* = 42` 达 **`8 / 8 = 1`** | **恰为 `P/NP` 本体**：条件正性神谕 $1 + n$ 步自归约等价寻证；对任意固定 $\varepsilon \in (0, 1/8)$，多项式时间判定 `1` vs. $\frac{7}{8} + \varepsilon$ **严格等价于 $\mathrm{P} = \mathrm{NP}$**（Håstad 2001） |
| **3. `co-NP`** | **全域零测度认证／低阶伪分布反驳**：判定 $P_{\mathrm{unif}}(E) = 0$（$P_{\mathrm{unif}}(E^{\mathrm{c}}) = 1$；$n$ 阶 Sherali--Adams 或 `0/1`／$\pm 1$ 禁态等式编码下的 $2n$ 阶平方和 `SoS` 可反驳一切不可满足 $n$ 变元布尔系统并证 `0` 个全局分布，而在困难随机／扩张图 Tseitin `3-XOR` 与 `3-SAT` 族上阶数 $d < c n$〔$c > 0$ 为依赖实例族的常数〕的伪分布仍可在局部存活） | $\{0,1\}^3$ 上 $S_{\mathrm{UNSAT}}$ 与 $S_{\mathrm{SAT}}$ 的 `1`/`2` 子句均匀矩同为 `1/2`、`1/4`，`3` 子句裂为 **`0/8`** vs. **`2/8`**；二阶 SA 局部重 `1` 无全局分布（$\widetilde{\mathbb{E}}_{\mathrm{SA}_2}[(s_0+s_1+s_2)^2]=-3<0$ 被二阶 `SoS` 反驳） | **对偶完备**：短零测度证书等价于 $\mathrm{NP} \stackrel{?}{=} \mathrm{co\text{-}NP}$；随机／Tseitin `3-XOR` 与 `3-SAT` 具线性 `SoS` 阶下界 $d \ge c n = \Omega(n)$，张成 $\sum_{j=0}^d \binom{n}{j} = 2^{\Omega(n)}$ 个布尔矩（$\le 2^n$ 矩、$\le 4^n$ 矩阵元，标准 `SDP` 规模 $2^{\Omega(n)}$，Schoenebeck 2008） |
| **4. `#P`（及 `PP`）** | **精确见证纤维计数 vs. 无界误差多数票阈值**：`#P` 输出精确整数纤维计数 $\lvert W(x)\rvert = 2^n P_{\mathrm{unif}}(E)$；`PP` 作无界误差多数票决策 $P(V=1) > 1/2$ | $S_{\mathrm{SAT}}$ 在 $\Omega_{64}$ 柱面提升上精确解数 $\lvert W\rvert = \mathbf{16}$（$\{0,1\}^3$ 上为 $\mathbf{2}$），`{21,42}` 为 $\mathbf{2}$，`{42}` 为 $\mathbf{1}$ | **已证包含 $\mathrm{NP} \subseteq \mathrm{PP}$ 与 $\mathrm{PH} \subseteq \mathrm{P}^{\#\mathrm{P}} = \mathrm{P}^{\mathrm{PP}}$**：`{0,1}` 积和式属 `#P`-完全（Valiant 1979），Toda（1991）将 `PH` 归约至 `#P`/`PP` 神谕（无条件 $\mathrm{NP} \subsetneq \mathrm{PP}$ 与 $\mathrm{P} \neq \mathrm{PP}$ 仍属 `OPEN`）；`NP` 仅需 $> 0$ 正性 |

::: {.viz src="pnp-as-probability-pcp-hastad78-sandbox" preset="four-class-bpp-np-conp-sharpp-fiber-thresholds" height="500"}
同一剩余赋值计数 $\lvert E\rvert$ 上的四类复杂性门槛对照（`NUM` / `MODEL`）：逐条加入 $k = 0\dots 8$ 条子句时，四座柱塔共享相同的青色“剩余赋值”格数与琥珀色“当前计数” $\lvert E\rvert$，而品红“±ε 窗口与否定”框线标出四类不同判据——加满 `8` 条后抽样误差窗（$\varepsilon = 1/8$）在不可满足（$\lvert E\rvert = 0$）与可满足（$\lvert E\rvert = 7$）两侧均触及 `0`，唯 `NP`（$\lvert E\rvert > 0$）、`co-NP`（$\lvert E\rvert = 0$）与 `#P`（精确值 `0` 对比 `7`）严格区分。
:::

这张四行定位总表彻底澄清了命题 **A222** 的哲理与数学纵深：把 `P/NP` 混同于第一行的**盲目均匀抽样猜解**会误以为“不看结构随机撒点就能碰见解”（忽视了 $64^{-K} = 2^{-n}$ 针尖测度的指数稀释），把它混同于第四行输出精确纤维计数 $\lvert W(x)\rvert$ 的 `#P` 函数类（或判定无界误差多数票阈值 $P(V=1) > 1/2$ 的决策类 `PP`——二者满足已证包含 $\mathrm{NP} \subseteq \mathrm{PP}$ 与 Toda 定理 $\mathrm{PH} \subseteq \mathrm{P}^{\#\mathrm{P}} = \mathrm{P}^{\mathrm{PP}}$，而无条件严格包含 $\mathrm{NP} \subsetneq \mathrm{PP}$ 或 $\mathrm{P} \neq \mathrm{PP}$ 仍属 `OPEN`）则混淆了零底线见证正性（$> 0$）、无界误差多数票（$> 1/2$）与精确纤维计数这三类不同的计算任务；`P/NP` 的真正概率坐标，不偏不倚地落于第二、三行——**非负概率在零底线处的正性自归约（$P > 0$ 对比 $P = 0$）、低阶局部相容边缘向真实全局联合测度的延拓，以及 `PCP` 定理在单子句 `Chair7`（`7/8`）期望高原上方劈出的 `1` 对比 `7/8 + ε`（$0 < \varepsilon < 1/8$）宏观随机验证鸿沟**。

### 38.63.3.2 十通道零浮点核验总表、文献归属、四层认识论封账与开放概率复杂性前沿 {#sec-ch38-63-3-2}

::: {.example #ex-ch38-pnp-as-probability-ten-channel-audit title="指数针尖采样盲区、1 + 6 步条件概率正性自归约链、二阶全同伪分布崩塌与 448 / 512 = 7 / 8（Chair7）PCP 局部核验鸿沟的十通道零浮点核验总表（手工推导 / NUM）"}
本节全部十项跨尺度针尖测度、步长轮询计数、条件概率翻倍轨迹、一至三阶边缘—联合概率矩与 `512` 次 `(状态, 子句)` `Chair7` 抽检账本均由零浮点精确有理数与整数算术核实（`手工推导` / `NUM`）；[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/b2603f1cee2ec7e72f6c724fe7664985ee0ce02e/experiments/quantum-geometry/replay/ch38-s63-num-audit.py)按本页的定义逐条重算本节的有限陈述，[重算说明](https://github.com/the-omega-institute/trureturing-experiments/blob/b2603f1cee2ec7e72f6c724fe7664985ee0ce02e/experiments/quantum-geometry/ch38-closed-4096-finite-counts-audit.md)列出对照范围与未核实的部分：

| 核验通道 | 显式有限事件、采样序列或约束系统定义（定义域 $\Omega_{64}$ 或 $\Omega_{64^K}$） | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **1. $K$ 层针尖存活测度衰减** | 在 $K = 1, 2, 3$ 层嵌套空间（$n = 6, 12, 18$ 比特）上对比 `UNSAT` 与唯一见证 $\{w^*\}$ 的均匀测度 | `UNSAT` 恒为 **`0`**，唯一见证依次为 **`1/64`**、**`1/4096`**、**`1/262144`**（$\Delta P = 64^{-K} = 2^{-6K}$ 指数衰减） |
| **2. `8` 点步长轮询采样盲区** | 在 $\Omega_{64}$ 上取 $s_k = (9k + 3) \bmod 64$（$k = 0..7$）轮询 `UNSAT`（`0/64`）与 `{42}`（`1/64`） | 采样点集精确为 **`[3, 12, 21, 30, 39, 48, 57, 2]`**（含对径点 `21`、漏 `42`），两实例经验命中率同为 **`0 / 8`** |
| **3. `{42}` 条件正性自归约链** | 在 $E = \{42\}$ 上仅凭 $P_{\mathrm{unif}}(E \mid F_k(r)) > 0$（每级先测比特 `1`）执行 `1 + 6 = 7` 次查询 | 候选查询 `(1,2,6,10,26,42)` 返回 `(假,真,假,真,假,真)`，余数链 `(0,0,2,2,10,10,42)` 条件测度沿 **`1/64` $\to$ `1/32` $\to$ `1/16` $\to$ `1/8` $\to$ `1/4` $\to$ `1/2` $\to$ `1/1`** 锁定 **`w* = 42`** |
| **4. `UNSAT` 与 `{21,42}` 自归约** | 在 $E = \varnothing$ 与双见证对径集 $E = \{21, 42\}$ 上运行同一优先测比特 `1` 的条件正性自归约协议 | $E = \varnothing$ 于第 `0` 步根查询 `0/64 = 0` 即返空集；$E = \{21,42\}$ 于 $k=1$ 命中奇余数 $r_1 = 1$（**`1/32 > 0`**），沿 `(0,1,1,5,5,21,21)` 锁定 **`w* = 21`** |
| **5. `1` 与 `2` 子句均匀满足矩全同** | 在 $\{0,1\}^3$ 均匀分布下统计 $S_{\mathrm{SAT}} = \{x_i \oplus x_j = 0\}$ 与 $S_{\mathrm{UNSAT}} = \{x_i \oplus x_j = 1\}$ 的 `1` 子句、`2` 子句与 `3` 子句满足率 | `1` 子句同为 **`4/8 = 1/2`**，`2` 子句同为 **`2/8 = 1/4`**（$\Omega_{64}$ 提升 `32/64`、`16/64`），仅在 `3` 子句裂为 **`2/8 = 1/4`** 对比 **`0/8 = 0`** |
| **6. 二阶 Sherali--Adams 相容局部边缘** | 在 $S_{\mathrm{UNSAT}}$ 每对 $\{i,j\}$ 上赋显式双变元边缘 $\tilde{\mu}_{ij}^{\mathrm{SA}_2}((0,1)) = \tilde{\mu}_{ij}^{\mathrm{SA}_2}((1,0)) = 1/2$，核验三维全局延拓 | 单变元边缘一致为 $\tilde{\mu}_i(0)=\tilde{\mu}_i(1)=\mathbf{1/2}$ 且每条奇偶边满足权重为 **`1`**，但三维全局概率分布数为 **`0`**（三阶 SA 即反驳） |
| **7. 二阶 `SoS` 三角形反驳对比扩张图存活** | 以自旋 $s_i = (-1)^{x_i} \in \{\pm 1\}$（$s_i s_j = -1$）求 $\widetilde{\mathbb{E}}_{\mathrm{SA}_2}[(s_0+s_1+s_2)^2]$，并对比随机／Tseitin `3-XOR` 与 `3-SAT` | 三变元三角形上 $\widetilde{\mathbb{E}}_{\mathrm{SA}_2}[(s_0+s_1+s_2)^2] = 3 - 6 = \mathbf{-3 < 0}$（违背二阶 `SoS` 平方非负性），而随机／Tseitin 族存活至 $d = \Omega(n)$ 阶 |
| **8. 单子句 `Chair7` 期望锁定** | 对 $\Omega_{64}$ 上任意互异三变元规范 `3-SAT` 子句统计满足态数，并求任意 $m$ 子句公式的均匀抽检期望 | 每条三变元子句恒满足 `56` 态（**`56 / 64 = 7 / 8`**）、违背 `8` 态（`1 / 8`），故均匀赋值期望恒为 **`7 / 8`** 且 $\max_w P_{\mathrm{check}}(w) \ge \mathbf{7 / 8}$ |
| **9. 受挫 `8-Chair7` 平顶高原** | 对封禁 $\{b_0,b_1,b_2\}$ 全部 `8` 角的 $\Phi_{\mathrm{UNSAT}}^{(8)}$ 遍历全部 $64 \times 8 = 512$ 次 `(状态, 子句)` 局部检查 | 满足对总数为 **`448`**（归一化率 **`448 / 512 = 7 / 8`**），且全部 **`64 / 64` 个状态均为 `7 / 8`**（$\max_w P_{\mathrm{check}}(w) = \mathbf{7 / 8}$，`0` 个态达 `8 / 8`） |
| **10. 含解 `8-Chair7` 峰值跃迁** | 对 $\{b_0,b_1,b_2\}$ 留 `(0,1,0)` 的 `7` 子句加 $(b_3\lor b_4\lor b_5)$ 构成的 $\Phi_{\mathrm{SAT}}^{(8)}$ 遍历全部 `512` 次检查 | `64` 态得分谱 `[8/8 × 7, 7/8 × 50, 6/8 × 7]` 总计 **`448` 对**（期望 **`448 / 512 = 7 / 8`**），最优见证 **`w* = 42`** 跃升至 **`8 / 8 = 1`** |
:::

::: {.remark #rem-ch38-pnp-as-probability-epistemic-boundary title="随机复杂性去随机化、#P 计数、自归约、Sherali-Adams 与平方和伪分布及 PCP / Håstad 7/8 不可近似定理的文献归属与四层认识论封账"}
本节对应[附录 A.3 原始命题总账 **A222**](appendix-a-s03-verbatim-ledger.md#a222)，严格按全书四层认识论契约封账：

1. **零浮点精确算术与有限概率账本（`手工推导` / `NUM`）**：$K$ 层嵌套针尖测度 $64^{-K} = 2^{-6K}$、`64` 态上 `8` 点步长轮询集 `[3, 12, 21, 30, 39, 48, 57, 2]` 在 `UNSAT` 与 `{42}` 上的 `0 / 8` 经验同分、二进柱集全概率二分恒等式及 `1 + 6 = 7` 次条件概率正性查询在 `UNSAT`（返空）、`{42}`（沿 `1/64` $\to \dots \to$ `1/1` 锁 `42`）与 `{21, 42}`（先测比特 `1` 锁 `21`）上的精确轨迹、$\{0,1\}^3$ 上 $S_{\mathrm{SAT}}$（经中间位翻转 $b_1 = 1 \oplus x_1$ 规范等价于 $F_{\mathrm{SAT}} = \{b_0 \neq b_1, b_1 \neq b_2, b_2 = b_0\}$）与 $S_{\mathrm{UNSAT}}$ 在 `1` 子句（`4/8 = 1/2`）与 `2` 子句（`2/8 = 1/4`）均匀满足矩全同下劈裂为 `3` 子句 `2/8 = 1/4` 对比 `0/8 = 0`、显式二阶 Sherali--Adams 局部边缘 $\tilde{\mu}_{ij}^{\mathrm{SA}_2}((0,1))=\tilde{\mu}_{ij}^{\mathrm{SA}_2}((1,0))=1/2$ 局部权重 `1` 无三维全局分布及 $\widetilde{\mathbb{E}}_{\mathrm{SA}_2}[(s_0+s_1+s_2)^2] = -3 < 0$ 反驳二阶 `SoS`，以及两组八子句 `Chair7` 实例在 `512` 次 `(状态, 子句)` 检查下总满足计数同为 `448`（归一化期望 `448 / 512 = 7 / 8`）而最大单态通过率分离为 `7 / 8` 平顶对比 `w* = 42` 处 `8 / 8 = 1`（[@ex-ch38-pnp-as-probability-ten-channel-audit]），均为有限精确算术事实；

2. **多尺度概率—复杂性统一刻画模型（`MODEL`）**：五元组模型 $\mathfrak{Q}_{\mathrm{PNP\text{-}Prob}}$（[@def-ch38-pnp-probabilistic-characterization-model]）、以“不能归结为盲目均匀抽样（朴素蒙特卡洛猜解），亦不同于 `#P` 精确见证纤维计数（或 `PP` 无界误差多数票阈值决策），而是条件概率正性自归约 $+$ 局部相容边缘向全局联合测度延拓 $+$ 跨越单子句 `Chair7`（`56/64 = 7/8`）期望高原的 `PCP` 宏观核验鸿沟”回答命题 **A222**，以及将[§38.60](ch38-s60-forward-vs-backward-probability-minimal-arc-stokes-and-chair7-pnp.md)–[§38.62](ch38-s62-nested-4096-p-vs-np-expression-and-fractal-probability-renormalization.md)的几何原胞 `Chair7` 存活比 `7 / 8` 同 `MAX-E3SAT` 的 `7 / 8` 随机期望底线并置解读，均属本书 **`MODEL`** 理论综合层；

3. **外部随机复杂性、计数谱系、凸松弛伪分布与 `PCP`／最优不可近似性文献归属（`文献结果`）**：概率图灵机、有界误差类 `BPP` 与无界误差多数票阈值类 `PP` 定义归属 J. Gill（"Computational complexity of probabilistic Turing machines", *SIAM J. Comput.* **6**(4), 675–695, 1977）；在指数电路下界假设下导出 $\mathrm{P} = \mathrm{BPP}$ 的困难性转伪随机性定理由 R. Impagliazzo 与 A. Wigderson 证明（"$P = BPP$ if $E$ requires exponential circuits: Derandomizing the XOR lemma", *Proc. 29th ACM STOC*, 220–229, 1997）；`SAT` 的 `NP`-完全性与自可约性归属 S. A. Cook（"The complexity of theorem-proving procedures", *Proc. 3rd ACM STOC*, 151–158, 1971）与 L. A. Levin（"Universal sequential search problems", *Probl. Peredachi Inf.* **9**(3), 115–116, 1973），`#P` 精确计数函数类与积和式 `#P`-完全性归属 L. G. Valiant（"The complexity of computing the permanent", *Theor. Comput. Sci.* **8**(2), 189–201, 1979），多项式谱系归约 $\mathrm{PH} \subseteq \mathrm{P}^{\#\mathrm{P}} = \mathrm{P}^{\mathrm{PP}}$归属 S. Toda（"PP is as hard as the polynomial-time hierarchy", *SIAM J. Comput.* **20**(5), 865–877, 1991），$\mathrm{NP} \subseteq \mathrm{PP}$ 则已见于上引 Gill 1977；局部边缘线性规划层级与矩／平方和（`SoS`）半正定松弛层级分别归属 H. D. Sherali 与 W. P. Adams（"A hierarchy of relaxations between the continuous and convex hull representations for zero-one programming problems", *SIAM J. Discrete Math.* **3**(3), 411–430, 1990）、P. A. Parrilo（*Structured Semidefinite Programs and Semialgebraic Geometry Methods in Robustness and Optimization*, Ph.D. thesis, Caltech, 2000）与 J. B. Lasserre（"Global optimization with polynomials and the problem of moments", *SIAM J. Optim.* **11**(3), 796–817, 2001），Tseitin 奇偶系统及随机 `3-XOR`／`3-SAT` 上线性 `SoS` 阶下界 $d = \Omega(n)$（在布尔约束 $s_i^2 = 1$ 或 $x_i^2 = x_i$ 下多线性矩基张成 $\sum_{j=0}^d \binom{n}{j} = 2^{\Omega(n)}$ 个互异矩，上界不超过 $2^n$ 个矩与 $4^n$ 个矩矩阵元——即便不约化亦有 $\binom{n+d}{d} = 2^{O(n)}$——对应指数级 $2^{\Omega(n)}$ 的标准 `SoS` `SDP` 规模）分别归属 D. Grigoriev（"Linear lower bound on degrees of Positivstellensatz calculus proofs for the parity", *Theor. Comput. Sci.* **259**(1–2), 613–622, 2001）与 G. Schoenebeck（"Linear level Lasserre lower bounds for certain $k$-CSPs", *Proc. 49th IEEE FOCS*, 593–602, 2008）；`PCP` 定理 $\mathrm{NP} = \mathrm{PCP}[O(\log n), O(1)]$ 归属 S. Arora 与 S. Safra（"Probabilistic checking of proofs: A new characterization of NP", *J. ACM* **45**(1), 70–122, 1998）及 S. Arora, C. Lund, R. Motwani, M. Sudan 与 M. Szegedy（"Proof verification and the hardness of approximation problems", *J. ACM* **45**(3), 501–555, 1998），而规范 `3-SAT` 上对任意固定 $\varepsilon \in (0, 1/8)$ 区分完备性 `1` 与可靠性 $\frac{7}{8} + \varepsilon$（及对 $\varepsilon \in (0, 1/16)$ 区分 $1 - \varepsilon$ 与 $\frac{7}{8} + \varepsilon$）的 `NP`-难最优不可近似性定理归属 J. Håstad（"Some optimal inapproximability results", *J. ACM* **48**(4), 798–859, 2001）；

4. **非相对化 `P` 对比 `NP` 分离、无条件去随机化、`SoS` 超常数阶屏障与 `#P` 精确计数边界（`OPEN`）**：渐近 $n \to \infty$ 下无条件判定 $\mathrm{P} \stackrel{?}{=} \mathrm{NP}$、无假设证明 $\mathrm{P} \stackrel{?}{=} \mathrm{BPP}$、跨越半正定层级与一般多项式算法的鸿沟以及 $\mathrm{FP} \stackrel{?}{=} \#\mathrm{P}$ 均严格保持为 **`OPEN`**（[@prob-ch38-sos-degree-pcp-gap-and-derandomization]）。
:::

::: {.viz src="pnp-as-probability-pcp-hastad78-sandbox" preset="sos-degree-and-pcp-gap-horizon" height="500"}
局部观察窗口宽度 $W$ 对比闭环长度 $L$ 的奇偶矛盾地平线（`NUM` / `MODEL`）：沿圈长 $L \in \{3, 4, 5, 6\}$ 推进琥珀色“窗口前沿”时，只要局部窗口 $W < L$ 未走完整圈，矛盾环与相容环均呈相同的青色“窗口内相容”联合测度 $2^{-W}$；唯有扩至 $W = L$ 合拢整圈，矛盾环才显露品红“合不拢”并跌落至 `0 / 64`。
:::

::: {.problem #prob-ch38-sos-degree-pcp-gap-and-derandomization title="非相对化 P vs NP 与 1 vs 7/8 + ε 宏观 PCP 鸿沟、P vs BPP 无条件去随机化、超常数阶平方和伪分布屏障对比一般多项式算法及 #P 精确配分函数计数边界（OPEN）"}
围绕五元组概率刻画模型 $\mathfrak{Q}_{\mathrm{PNP\text{-}Prob}}$，四项核心理论复杂性前沿严格保持开放（`OPEN`）：

1. **非相对化 $\mathrm{P} \stackrel{?}{=} \mathrm{NP}$ 主问题与 `1` 对比 `7/8 + ε`（$0 < \varepsilon < 1/8$，`Chair7`）宏观概率鸿沟的终极裁决**：Håstad 定理已证明对任意固定 $0 < \varepsilon < 1/8$ 在多项式时间内区分 $\max_w P_{\mathrm{check}}(w;\Phi) = 1$ 与 $\le \frac{7}{8} + \varepsilon$（或对 $0 < \varepsilon < 1/16$ 区分 $\ge 1 - \varepsilon$ 与 $\le \frac{7}{8} + \varepsilon$）等价于 $\mathrm{P} = \mathrm{NP}$；然而要无条件证明不存在此类多项式时间区分器（即证 $\mathrm{P} \neq \mathrm{NP}$）或证明不存在多项式有界零测度反驳证书系统（$\mathrm{NP} \neq \mathrm{co\text{-}NP}$），仍须同时绕过[§38.29](ch38-s29-p-vs-np-quotient-homomorphism-3sat-moat-and-three-tier-ladder.md)所述的相对化、代数化与自然证明三大元屏障；

2. **无条件去随机化 $\mathrm{P} \stackrel{?}{=} \mathrm{BPP}$ 与指数时间类显式电路下界**：Impagliazzo--Wigderson 去随机化定理把 $\mathrm{P} = \mathrm{BPP}$ 归约为 $\mathrm{E} = \mathrm{DTIME}(2^{O(n)})$ 的 $2^{\Omega(n)}$ 布尔电路下界，但如何在不依赖未证复杂性假设的前提下无条件证明该电路下界、从而严格确认随机采样不扩张确定性多项式时间，仍是未解难题；

3. **超常数阶 `SoS`／半正定伪分布屏障与一般混合代数—凸松弛多项式算法的距离**：Grigoriev 与 Schoenebeck 的 $\Omega(n)$ 阶下界仅封死了纯 Sherali--Adams 与纯 `SoS` 半正定层级（例如 $\mathbb{F}_2$ 高斯消元能瞬间击穿令高阶 `SoS` 受困的纯 `3-XOR` 奇偶环，却在非线性 `3-SAT` 上失效）；将有限域代数消元与有界阶伪分布投影任意交织的一般多项式时间算法能否在 $\frac{7}{8} + \varepsilon$ 阈值以下进一步受阻，尚无无条件超多项式下界；

4. **`#P` 精确分子计数 $\mathrm{FP} \stackrel{?}{=} \#\mathrm{P}$ 与近似计数相变边界**：在统计物理配分函数与组合计数中，何时存在全多项式时间随机近似方案（`FPRAS`）、何时跨过临界耦合参数后连近似估计配分函数也退化为 `NP`-难乃至 `#P`-难，其精确相变判据（有界度图上的反铁磁二自旋系统除外：树唯一性区内有 `FPTAS`〔Li、Lu 与 Yin 2013〕，非唯一性区内除非 $\mathrm{NP} = \mathrm{RP}$ 否则无 `FPRAS`〔Sly 与 Sun 2014〕）与无条件复杂度下界仍待建立。
:::

---

至此，我们已经把“所以 `P/NP` 问题是个概率问题？”这一追问安放在了毫不含糊的数学坐标之上：**`P/NP` 既不能归结为盲目均匀抽样（靠多项式次撒点去撞 $64^{-K} = 2^{-n}$ 针尖解的蒙特卡洛猜解），也不要求输出 `#P` 的精确配分函数总分子（或作 `PP` 无界误差多数票阈值判定），而是一道“局部相容边缘分布能否无矛盾延拓为全局正测度联合分布、随机局部抽检最优率能否刺穿单子句 `Chair7`（`56/64 = 7/8`）期望高原越过 `7/8 + ε`（$0 < \varepsilon < 1/8$）抵达 `1`”的结构概率相容问题**。

一旦看清“局部边缘伪分布处处自洽、合拢成环却在全局归零”，整套分析立刻从数值概率自然跨入**拓扑与层几何**：在一座紧致闭合的几何空间里，给定数值的局部边缘分布构成开片上的**分布值预层局部截面**，而其支撑集中的各个允许赋值则是开片上**集合值约束预层的局部截面**——将给定局部边缘延拓为全局联合概率测度对应粘合全局分布截面，而判定是否存在某个完全支撑于局部可允许子集上的全局概率测度则化归为判定局部可允许赋值截面能否绕过全局拓扑环路障碍粘合成**全局赋值截面**！既然闭合 `4096` 与极小圆弧体本身就是一座无外紧致的几何空间，我们立即迈入下一节 **[38.64 闭合 4096 与极小圆弧复形上 P/NP 问题的完整几何图景（MODEL）：125 平直仿射切片对比 Chair7 一步仿射包幻象、2 × 2 曲率—上同调相图及赤道 S¹ 层上同调阻碍](ch38-s64-complete-geometric-landscape-of-p-vs-np-in-closed-4096-and-minimal-arc-sheaf-cohomology.md)**，把 `P` 与 `NP` 的张力完整铸成闭合空间的几何与层上同调图景！

<a id="pnp-prob-7of8-full-lab"></a>

::: {.viz src="pnp-as-probability-pcp-hastad78-sandbox" height="620"}
**`OMEGA//PNP-PROB-7OF8` `P/NP` 结构概率、伪分布与 `7/8` 宏观鸿沟完整交互实验室**（`NUM` / `MODEL`）：在同一 `64` 态赋值空间上联动对比 `0 / 8` 固定步长盲抽与六步前缀对半条件正性变焦、三元奇偶一二阶全同与三阶全局崩塌、`448 / 512 = 7 / 8` 海平面与 $w^* = 42$ 满分峰、`BPP / NP / co-NP / #P` 四重纤维门槛及 $W < L$ 局部窗口闭环矛盾。
:::
