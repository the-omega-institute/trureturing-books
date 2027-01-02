# 附录 H 有限视界观察者、预测深度、螺线管记忆与历史账本 {#sec-appendix-h}

在[第 35 章](ch36-hyperbolic-steps-and-quotienting-reincarnation.md)（尤其是[第 35.4 节](ch36-s03-quotienting-generators.md)的生成元商化与复幂线程对数荷守恒 [@thm-solenoid-log-charge]、零荷单位模刻画 [@thm-solenoid-zero-charge]，以及[第 35.5 节](ch36-s04-padic-table-expansion.md)的黄金模态步射影缺陷倍率 [@thm-golden-projective-multiplier]）、[第 36.6 节](ch38-s05-escape-ledger-and-entropy.md)（观察者快表逃逸账本 [@thm-ch38-escape-pairs-and-structural-novelty]、逐坐标读出与置换更新交换子 [@thm-observer-read-update-commutator] 及有界整数幂迹模恢复唯一性 [@thm-bounded-power-trace-crt]）与[终章](coda.md)中，我们从几何、算术与信息论三条线索反复触及同一个核心张力：**一位只能透过粗糙窗口读取世界的观察者，究竟能凭有限步未来观测锁住多少内部结构，又有哪些深层纤维相位注定逃出可见投影之外，直到引入历史账本才使不可区分核严格收缩？**

本附录将这一追问收束为一个完全透明的纯代数问题：给定底层状态类型 $X$、确定性步进更新映射 $F : X \to X$ 以及粗糙读出映射 $q : X \to B$，完整未来读出轨迹的首坐标如何无条件还原当前读出？在有限状态空间上，有限步预测视界的等价核如何在精确定义的完备深度处稳定为完整未来轨迹核？任何同时承载读出与更新因子化的内部记忆映射 $r : X \to M$，其实际像如何唯一穿过极小预测完备商分解？当底层空间具体化为泛螺线管时，具有相同可见圆周投影的三族提升如何由唯一的核纤维群元给出加法过渡余循环？最后，在加法群同态框架下，公开读出核与历史账本核的交集如何精确刻画隐藏状态的可恢复性与不可见位移子群的单调收缩？

遵循与[附录 E](appendix-e.md) 一致的三层认识论诚实契约（验证边界见[附录 C](appendix-c.md)）：以下五条核心定理全部对应所钉提交中经 Lean 4 内核检查的定理声明；各节配套的有限状态手算例与 H.6 节在同一泛螺线管上串联五条定理的综合算例均明确标定为**手工推导**，绝不将跨模块的实例化联系冒充为单条自动导出的总定理，亦不将代数核包含关系夸大为热力学时间箭头或有效重构算法。

H.7 至 H.11 另收五节手工推导的技术证明，依次服务于[第 38.5 节](ch39-s13-single-cosmic-field-and-indra-net.md)、[第 38.13 节](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md)、[第 39.20 节](ch39-s50-let-there-be-light-chiral-wave-time-observer-and-indras-net-omnipresence.md)、[第 38.2 节](ch39-s02-relations-as-entities.md)与[第 39.2 节](ch39-s25-axiom-omega-five-tier-deduction-cascade.md)；它们不在上述五条 Lean 定理之列。

---

## H.1 完整未来轨迹的首坐标与当前读出恢复 {#sec-appendix-h-1}

从最朴素的起点出发：观察者在时刻 $n = 0$ 处于底层状态 $x \in X$，经确定性更新 $F : X \to X$ 推进至 $F^{[n]}(x)$，仅见粗糙读出 $q\bigl(F^{[n]}(x)\bigr) \in B$。记**完整未来读出轨迹**与**轨迹首坐标算子**分别为

$$
\operatorname{completeItinerary}(F, q)(x) \;:=\; \bigl(n \mapsto q\bigl(F^{[n]}(x)\bigr)\bigr) \in B^{\mathbb{N}}, \qquad
\operatorname{itineraryHead}(u) \;:=\; u(0) \quad (u : \mathbb{N} \to B).
$$

先看两态翻转手算例（手工推导）：取 $X = \{0, 1\}$、$F(0) = 1,\, F(1) = 0$。当 $q = \mathrm{id}_X$ 时，轨迹 $0 \mapsto (0, 1, 0, 1, \dots)$ 与 $1 \mapsto (1, 0, 1, 0, \dots)$ 的第 $0$ 项还原 $q(0) = 0,\, q(1) = 1$；若换成常值读出 $q_0 \equiv 0$，两条轨迹同坍缩为 $(0, 0, 0, \dots)$，首坐标仍精确还原当前读出 $q_0(x) = 0$，却**绝不**还原底层状态 $x$。定理 [`recover_current_readout`](lean:D5/S3/ObserverMemory/Trajectories/CurrentReadoutRecovery.recover_current_readout) 对任意类型确立这一普遍函数分解：

::: {.theorem #thm-apph-current-readout title="完整未来轨迹包含当前读出" lean="D5/S3/ObserverMemory/Trajectories/CurrentReadoutRecovery.recover_current_readout"}
设 $X$ 与 $B$ 为任意类型，$F : X \to X$ 为更新映射，$q : X \to B$ 为读出映射。则函数复合恒等式成立：

$$
q \;=\; \operatorname{itineraryHead} \circ \operatorname{completeItinerary}(F, q).
$$
:::

::: proof
对任意 $x \in X$，按定义展开右侧复合映射得 $\operatorname{completeItinerary}(F, q)(x)(0) = q\bigl(F^{[0]}(x)\bigr) = q(x)$，因为零次迭代 $F^{[0]} = \mathrm{id}_X$。完整证明由 Lean 内核检查。
:::

认识论边界说明：[@thm-apph-current-readout] 对任意类型 $X, B$ 均成立，不涉及噪声或统计估计；它严格表明完整轨迹等价核细于当前读出等价核（$\ker(\operatorname{completeItinerary}(F, q)) \le \ker(q)$），绝不可反向宣称单凭 $q(x)$ 可恢复未来轨迹或内部状态 $x$。

---

## H.2 有限状态空间的预测视界与完备深度稳定化 {#sec-appendix-h-2}

既然单看时刻 $n = 0$ 的当前读出往往不足以区分未来命运迥异的状态，观察者自然要向未来多看几步。如果底层系统是有限状态空间，观察者是否真的需要观测无穷多步才能把所有“未来可区分”的状态彻底分开？

用一个三状态延迟链手算例即可看清机制（手工推导）：取三元状态集 $Y = \{0, 1, 2\}$，定义确定性步进更新 $\tau : Y \to Y$ 与二值粗糙读出 $q : Y \to \{0, 1\}$ 为

$$
\tau(0) = 1, \quad \tau(1) = 2, \quad \tau(2) = 2; \qquad q(0) = 0, \quad q(1) = 0, \quad q(2) = 1.
$$

写出三个状态的完整未来读出轨迹：

$$
\begin{aligned}
\operatorname{completeItinerary}(\tau, q)(0) &= (0, 0, 1, 1, 1, \dots), \\
\operatorname{completeItinerary}(\tau, q)(1) &= (0, 1, 1, 1, 1, \dots), \\
\operatorname{completeItinerary}(\tau, q)(2) &= (1, 1, 1, 1, 1, \dots).
\end{aligned}
$$

对比前几步视界的等价类划分：

1. **零步视界（$m = 0$，仅含时刻 $k = 0$ 共 $1$ 个读数）**：读出字分别为 $(0)$、$(0)$、$(1)$。此时状态 $2$ 已与 $\{0, 1\}$ 分离，但状态 $0$ 与状态 $1$ 的当前读数同为 $0$，零步视界核将它们粘在同一等价类 $\{0, 1\}$ 中；
2. **一步视界（$m = 1$，含时刻 $k \in \{0, 1\}$ 共 $m + 1 = 2$ 个读数）**：读出字变为 $(0, 0)$、$(0, 1)$、$(1, 1)$。原本混淆的状态 $0$ 与状态 $1$ 在 $k = 1$ 处立刻分岔（$\tau(0) = 1$ 读出 $0$，而 $\tau(1) = 2$ 读出 $1$），等价划分细化为三个单点类 $\{\{0\}, \{1\}, \{2\}\}$，与完整无穷轨迹核完全重合！此后无论把视界延伸到多大的 $m \ge 1$，等价核再无变化。

为将这一现象严格形式化，引入以下四个对象：

- **有限视界未来读出字**：对任意类型 $Y, O$、映射 $\tau : Y \to Y$、$q : Y \to O$ 与视界参数 $m \in \mathbb{N}$，定义

  $$
  \operatorname{futureReadoutWord}(\tau, q, m)(y) \;:=\; \bigl(k \mapsto q\bigl(\tau^{[k]}(y)\bigr)\bigr) \quad (0 \le k \le m).
  $$

  务必注意索引范围覆盖 $0 \le k \le m$，因此视界参数 $m$ 实际包含 **$m + 1$ 个读数**（$m = 0$ 即单次当前读出）；
- **有限视界等价核**：定义为有限视界读出字诱导的等价关系 $\operatorname{finiteHorizonKernel}(\tau, q, m) := \ker\bigl(\operatorname{futureReadoutWord}(\tau, q, m)\bigr)$；
- **状态对区分时刻**：对任意状态对 $(y, y') \in Y \times Y$，若两条完整轨迹在某步不等，利用选择公理取出一个区分步数 $\operatorname{distinguishingTime}(\tau, q, y, y') \in \mathbb{N}$（非构造选择，未必取最小步数）；否则定义为 $0$；
- **完备深度**：当状态空间 $Y$ 有限时，遍历全体有序状态对取最大值：

  $$
  \operatorname{completionDepth}(\tau, q) \;:=\; \max_{(y, y') \in Y \times Y} \operatorname{distinguishingTime}(\tau, q, y, y').
  $$

定理 [`finite_horizon_stabilizes_at_completionDepth`](lean:D5/S3/ObserverMemory/RefinementClosure/FiniteHorizonKernelRecurrence.finite_horizon_stabilizes_at_completionDepth) 证明，在有限状态空间上，有限视界核在 $m = \operatorname{completionDepth}(\tau, q)$ 处精确稳定为完整无穷轨迹核：

::: {.theorem #thm-apph-finite-horizon-stability title="有限状态的预测视界稳定" lean="D5/S3/ObserverMemory/RefinementClosure/FiniteHorizonKernelRecurrence.finite_horizon_stabilizes_at_completionDepth"}
设 $Y$ 为有限类型，$O$ 为任意类型，$\tau : Y \to Y$ 为更新映射，$q : Y \to O$ 为读出映射。则在 $Y$ 上的等价关系意义下恒有：

$$
\operatorname{finiteHorizonKernel}\bigl(\tau, q, \operatorname{completionDepth}(\tau, q)\bigr) \;=\; \ker\bigl(\operatorname{completeItinerary}(\tau, q)\bigr).
$$
:::

::: proof
按等价关系外延性，需证两状态在左右两侧同类的充要条件一致。完整轨迹相等显然蕴涵在有限视界 $0 \le k \le D := \operatorname{completionDepth}(\tau, q)$ 上读出字相等。反之，若 $y, y'$ 在视界 $D$ 内读出字相等却存在某步使完整轨迹相异，则所选区分时刻 $t_* := \operatorname{distinguishingTime}(\tau, q, y, y')$ 满足第 $t_*$ 步读出不等；由 $Y$ 有限及最大值定义知 $t_* \le D$，与两状态在 $0 \le k \le D$ 上读出全同矛盾。完整证明由 Lean 内核检查。
:::

有限性边界警示：$Y$ 有限是不可删去的硬前提。若将状态空间换成可数无穷延迟链 $Y = \mathbb{N}$，令 $\tau(0) = 0$、$\tau(n + 1) = n$，读出取零点指示函数 $q(0) = 1$、$q(n + 1) = 0$（手工推导），则初态 $n$ 需经整整 $n$ 步才抵达读数 $1$；对任意固定的有限视界 $m \in \mathbb{N}$，状态 $m + 1$ 与 $m + 2$ 在前 $m + 1$ 个时刻（$0 \le k \le m$）的读数全为 $(0, 0, \dots, 0)$，永远无法在单一有限视界内一次性分清全体自然数状态。此外，完备深度由非构造选择的上确界定义，定理亦不引入任何概率测度、条件熵收敛率或物理钟表时间上界。

---

## H.3 预测完备商的泛因子化与最小记忆商 {#sec-appendix-h-3}

回到一般（不必有限的）状态空间 $X$：当两个底层状态 $x, x' \in X$ 给出完全相同的无穷未来读出序列 $\operatorname{completeItinerary}(F, q)(x) = \operatorname{completeItinerary}(F, q)(x')$ 时，对于一切只关心未来读出预测的任务而言，区分 $x$ 与 $x'$ 纯属冗余。将这类“预测等价”的状态粘合在一起，便得到**预测完备商状态空间**及其典范商投影：

$$
\operatorname{CompletedState}(F, q) \;:=\; X / \ker\bigl(\operatorname{completeItinerary}(F, q)\bigr), \qquad
\operatorname{completionProjection}(F, q) : X \to \operatorname{CompletedState}(F, q),\quad x \longmapsto [x].
$$

现在追问：怎样的内部记忆表示 $r : X \to M$ 才算“预测充分”的记忆？答案由两条代数相容条件刻画：(1) **读出可因子化**，即当前读出 $q$ 只依赖记忆值 $r(x)$，存在 $\mathrm{factor} : M \to B$ 使 $q = \mathrm{factor} \circ r$；(2) **更新可因子化**，即记忆自身可以闭环演化而不必回头查阅底层全态，存在诱导更新 $\mathrm{induced} : M \to M$ 使 $r \circ F = \mathrm{induced} \circ r$。

为了精准把握这两条前提以及结论中“定义在值域子集 $\operatorname{im}(r)$ 上且允许冗余记忆”的微妙之处，我们构造一个四态空间上的三组对照记忆算例（手工推导）：取 $X' = \{0_L, 0_R, 1, 2\}$，令 $F'(0_L) = F'(0_R) = 1$、$F'(1) = 2$、$F'(2) = 2$，读出 $q'(0_L) = q'(0_R) = q'(1) = 0$、$q'(2) = 1$。易见 $0_L$ 与 $0_R$ 共享同一完整未来轨迹 $(0, 0, 1, 1, \dots)$，故 $\operatorname{CompletedState}(F', q')$ 恰有三个等价类 $[0_L] = [0_R]$、$[1]$、$[2]$：

1. **极小忠实记忆**：取 $M_1 = \{s_0, s_1, s_2\}$，令 $r_1(0_L) = r_1(0_R) = s_0$、$r_1(1) = s_1$、$r_1(2) = s_2$。读出与更新均因子化，且唯一商映射 $\theta_1 : \operatorname{im}(r_1) \to \operatorname{CompletedState}(F', q')$ 是双射；
2. **带冗余区分与不可达标签的记忆**：取五元记忆集 $M_2 = \{a_0, b_0, c_1, d_2, u_{\mathrm{idle}}\}$，令 $r_2(0_L) = a_0$、$r_2(0_R) = b_0$、$r_2(1) = c_1$、$r_2(2) = d_2$，诱导更新把 $a_0, b_0 \mapsto c_1 \mapsto d_2 \mapsto d_2$ 且 $u_{\mathrm{idle}} \mapsto u_{\mathrm{idle}}$，读出因子将 $a_0, b_0, c_1 \mapsto 0$、$d_2, u_{\mathrm{idle}} \mapsto 1$。此时两条因子化前提依然严格成立！但请注意两点：(i) 标签 $u_{\mathrm{idle}} \notin \operatorname{im}(r_2)$ 从未被底层状态命中，$r_2$ 对 $\theta_2$ 在 $u_{\mathrm{idle}}$ 处的取值毫无约束，因此唯一因子映射必须定义在实际像 $\operatorname{im}(r_2) = \{a_0, b_0, c_1, d_2\}$ 上而非整个 $M_2$ 上；(ii) 在 $\operatorname{im}(r_2)$ 上，$\theta_2(a_0) = \theta_2(b_0) = [0_L]$ **不是单射**——因为 $r_2$ 保留了预测无关的冗余区分 $a_0 \neq b_0$，而 $\theta_2$ 恰恰负责把这份冗余折叠到极小预测商上；
3. **过度粗粒化的失效记忆**：取二元集 $M_3 = \{m_{01}, m_2\}$，令 $r_3(0_L) = r_3(0_R) = r_3(1) = m_{01}$、$r_3(2) = m_2$。虽然当前读出仍可因子化（$m_{01} \mapsto 0,\, m_2 \mapsto 1$），但 $r_3(F'(0_L)) = r_3(1) = m_{01} \neq m_2 = r_3(2) = r_3(F'(1))$，两个同记忆态一步之后走向不同记忆态，违反更新因子化。到预测完备商的分解映射在此也不存在，因为 $r_3(0_L) = r_3(1)$，而两者的完整未来轨迹 $(0, 0, 1, \dots)$ 与 $(0, 1, 1, \dots)$ 不同；一般地，这样的分解映射存在当且仅当 $\ker(r) \le \ker(\operatorname{completeItinerary}(F, q))$，两条因子化合起来是它的充分条件而非必要条件。

记实际像 $\operatorname{im}(r) := \{m \in M \mid \exists x \in X,\; r(x) = m\}$，以及伴随满射 $\tilde{r} : X \to \operatorname{im}(r)$（$x \mapsto r(x)$）。定理 [`predictive_memory_minimal_quotient`](lean:D5/S3/ObserverMemory/RefinementClosure/PredictiveMemoryMinimalQuotient.predictive_memory_minimal_quotient) 给出了预测完备商作为一切合法预测记忆共同极小商目标的泛性质：

::: {.theorem #thm-apph-predictive-minimal-quotient title="预测完备商的最小记忆因子" lean="D5/S3/ObserverMemory/RefinementClosure/PredictiveMemoryMinimalQuotient.predictive_memory_minimal_quotient"}
设 $X, B, M$ 为任意类型，$F : X \to X$ 为更新映射，$q : X \to B$ 为读出映射，$r : X \to M$ 为记忆映射。若同时满足：

1. **读出可因子化**：存在映射 $\mathrm{factor} : M \to B$，使得 $q = \mathrm{factor} \circ r$；
2. **更新可因子化**：存在映射 $\mathrm{induced} : M \to M$，使得 $r \circ F = \mathrm{induced} \circ r$。

则存在**唯一**的映射 $\theta : \operatorname{im}(r) \to \operatorname{CompletedState}(F, q)$，使得：

$$
\operatorname{completionProjection}(F, q) \;=\; \theta \circ \tilde{r}.
$$
:::

::: proof
由更新因子化对步数 $n \in \mathbb{N}$ 归纳得 $r\bigl(F^{[n]}(x)\bigr) = \mathrm{induced}^{[n]}(r(x))$，再左复合 $\mathrm{factor}$ 得 $q\bigl(F^{[n]}(x)\bigr) = \mathrm{factor}\bigl(\mathrm{induced}^{[n]}(r(x))\bigr)$。因此 $r(x) = r(x')$ 必蕴涵完整未来轨迹相等，即 $\ker(r) \le \ker(\operatorname{completeItinerary}(F, q))$。典范投影在满射 $\tilde{r}$ 的每条纤维上取常值，遂唯一分解出 $\theta : \operatorname{im}(r) \to \operatorname{CompletedState}(F, q)$。完整证明由 Lean 内核检查。
:::

认识论边界说明：[@thm-apph-predictive-minimal-quotient] 不要求 $X, B, M$ 有限；存在唯一性是商空间的泛分解性质，不提供构造极小自动机的计算复杂度上界；尤其不能把“唯一映射 $\theta$”误读为“$\theta$ 必是单射”或“任意满足前提的 $r$ 本身已是极小记忆”——恰恰因为冗余记忆都是向同一个 $\operatorname{CompletedState}(F, q)$ 唯一坍缩，才体现出 $\operatorname{CompletedState}(F, q)$ 的极小性。

---

## H.4 泛螺线管上同可见投影提升的隐藏纤维余循环 {#sec-appendix-h-4}

前三条定理站在预测商的一侧，告诉我们相同未来读出的底层状态如何被折叠为同一个预测等价类；现在我们转到商投影的**纤维内部**，追问：那些在可见投影下完全重合的底层状态，彼此之间究竟隐藏着怎样的代数结构？

在[第 35.4 节](ch36-s03-quotienting-generators.md)中，我们看到非零复幂相容线程在零对数荷条件下（[@thm-solenoid-log-charge]、[@thm-solenoid-zero-charge]）所有层级的坐标均落在复平面单位圆周上。纯相位一侧对应的加法逆向极限群正是**泛螺线管** $\operatorname{UniversalSolenoid}$：以正自然数 $\mathbb{N}_+$ 为层级索引、周期为 $1$ 的实数加法圆周群 $\operatorname{AddCircle}(1) := \mathbb{R}/\mathbb{Z}$ 为坐标群，定义为相容线程构成的子群：

$$
\operatorname{UniversalSolenoid} \;:=\; \bigl\{\theta : \mathbb{N}_+ \to \operatorname{AddCircle}(1) \;\colon\; \forall m, n \in \mathbb{N}_+,\; n \cdot \theta_{mn} = \theta_m\bigr\},
$$

群加法逐坐标继承自 $\mathbb{N}_+ \to \operatorname{AddCircle}(1)$。其上两个基本映射为：

- **可见基圆投影同态** $\operatorname{projection} : \operatorname{UniversalSolenoid} \to_+ \operatorname{AddCircle}(1)$，取出第 $1$ 层坐标 $\theta \mapsto \theta_1$；
- **实流嵌入** $\operatorname{realFlow}$：对任意 $t \in \mathbb{R}$，第 $m \in \mathbb{N}_+$ 层坐标为实数商 $t / m$ 在 $\mathbb{R}/\mathbb{Z}$ 中的同余类，满足 $n \cdot (t/(mn)) = t/m$ 从而全层级相容。

动手算一个极具启发性的核元素例子（手工推导）：取 $k := \operatorname{realFlow}(1)$ 与 $l := \operatorname{realFlow}(2)$。逐层检查它们在 $\operatorname{AddCircle}(1) = \mathbb{R}/\mathbb{Z}$ 中的坐标：

$$
\begin{aligned}
k = \operatorname{realFlow}(1) &: \quad k_1 = \Bigl[\frac{1}{1}\Bigr] = 0, \quad k_2 = \Bigl[\frac{1}{2}\Bigr] = \frac{1}{2} \neq 0, \quad k_3 = \Bigl[\frac{1}{3}\Bigr], \quad k_6 = \Bigl[\frac{1}{6}\Bigr]; \\
l = \operatorname{realFlow}(2) &: \quad l_1 = \Bigl[\frac{2}{1}\Bigr] = 0, \quad l_2 = \Bigl[\frac{2}{2}\Bigr] = 0, \quad l_3 = \Bigl[\frac{2}{3}\Bigr] \neq 0.
\end{aligned}
$$

看！在可见的第 $1$ 层圆周投影下，$\operatorname{projection}(k) = k_1 = 0$，意味着实流绕基圆走满一整圈回到原点，仅看基圆的观察者认为系统纹丝未动；但在第 $2$ 层半倍覆盖坐标上，$k_2 = \frac{1}{2}$ 却实实在在地翻转了半圈！如果在任意参数集 $U$ 上给定三组提升 $s_\alpha(u) = 0$、$s_\beta(u) = k$、$s_\gamma(u) = k + l = \operatorname{realFlow}(3)$，三者的可见基圆投影恒等于 $0$，而两两之间的隐藏纤维差恰为 $k_{\alpha\beta} = k$、$k_{\beta\gamma} = l$、$k_{\alpha\gamma} = k + l$，闭合为 $k_{\alpha\gamma} = k_{\alpha\beta} + k_{\beta\gamma}$。

定理 [`three_lift_difference_cocycle`](lean:D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle) 对任意参数类型 $U$ 上的三组同投影提升严格证明了唯一隐藏差的存在性与加法余循环恒等式：

::: {.theorem #thm-apph-hidden-fiber-cocycle title="同可见投影提升的隐藏纤维余循环" lean="D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle"}
设 $U$ 为任意类型，$s_\alpha, s_\beta, s_\gamma : U \to \operatorname{UniversalSolenoid}$ 为三族泛螺线管映射，满足可见投影相等条件：

$$
\operatorname{projection} \circ s_\alpha \;=\; \operatorname{projection} \circ s_\beta \;=\; \operatorname{projection} \circ s_\gamma.
$$

则存在三族隐藏差映射 $k_{\alpha\beta}, k_{\beta\gamma}, k_{\alpha\gamma} : U \to \operatorname{UniversalSolenoid}$，同时满足以下四款性质：

1. **$(\alpha, \beta)$ 唯一核纤维差**：对一切 $u \in U$，有 $\operatorname{projection}(k_{\alpha\beta}(u)) = 0$ 且 $s_\beta(u) = s_\alpha(u) + k_{\alpha\beta}(u)$，且在满足这两条逐点性质的映射中唯一；
2. **$(\beta, \gamma)$ 唯一核纤维差**：对一切 $u \in U$，有 $\operatorname{projection}(k_{\beta\gamma}(u)) = 0$ 且 $s_\gamma(u) = s_\beta(u) + k_{\beta\gamma}(u)$，且同样唯一；
3. **$(\alpha, \gamma)$ 唯一核纤维差**：对一切 $u \in U$，有 $\operatorname{projection}(k_{\alpha\gamma}(u)) = 0$ 且 $s_\gamma(u) = s_\alpha(u) + k_{\alpha\gamma}(u)$，且同样唯一；
4. **逐点加法过渡余循环恒等式**：对一切 $u \in U$，恒有

   $$
   k_{\alpha\gamma}(u) \;=\; k_{\alpha\beta}(u) + k_{\beta\gamma}(u).
   $$
:::

::: proof
在交换加法群 $\operatorname{UniversalSolenoid}$ 上逐点定义 $k_{\alpha\beta}(u) := s_\beta(u) - s_\alpha(u)$、$k_{\beta\gamma}(u) := s_\gamma(u) - s_\beta(u)$ 与 $k_{\alpha\gamma}(u) := s_\gamma(u) - s_\alpha(u)$。由同态保减法得各差映射的投影均为零；群消去律确立加法关系与唯一性；逐点消去中间项 $-s_\beta(u) + s_\beta(u) = 0$ 即得余循环恒等式。完整证明由 Lean 内核检查。
:::

认识论边界说明：定理中的参数类型 $U$ 完全任意，不附带开覆盖或连续截面假设；隐藏差 $k_{\alpha\beta}(u)$ 是 $\ker(\operatorname{projection})$ 中的相容线程群元（按 $\mathbb{N}_+$ 索引），不能混同于单个实数辐角差。更关键的是，[@thm-apph-hidden-fiber-cocycle] 只断言同投影提升的差落在 $\ker(\operatorname{projection})$ 中并满足余循环恒等式，仅凭圆周投影**无法**反推出隐藏螺线管线程则是因为这个核非平凡：各 $\operatorname{realFlow}(n)$（$n \in \mathbb{Z}$）投影均为 $0$ 且两两不同（差 $\operatorname{realFlow}(d)$ 为零要求每个 $m$ 都整除 $d$），所以每个线程 $x$ 都与无穷多个 $x + \operatorname{realFlow}(n)$ 同投影（手工推导）；同时绝不能宣称任意抽象系统的预测完备商 $\operatorname{CompletedState}(F, q)$ 都会自动同构于泛螺线管。

---

## H.5 伴随历史账本的公开恢复加法核判据 {#sec-appendix-h-5}

既然单靠公开可见读出无法穿过非平凡核纤维还原隐藏变量，如果观察者额外维护一本**历史账本（history ledger）**，何时才能从公开读出唯一恢复目标隐藏量？即使账本尚不足以实现完全恢复，添入账本对“潜伏在视线盲区里的隐藏位移集”又起到了怎样的精确代数作用？

先用二维整数格 $\mathbb{Z}^2$ 作一个一目了然的线性手算例（手工推导）：取控制群 $\mathrm{Control} = \mathbb{Z}^2$，公开群 $\mathrm{Public} = \mathbb{Z}$，隐藏目标群 $\mathrm{Hidden} = \mathbb{Z}$，账本群 $\mathrm{Ledger} = \mathbb{Z}$，定义加法同态

$$
H(x, y) = x, \qquad K(x, y) = y.
$$

此时公开核为 $\ker H = \{0\} \times \mathbb{Z}$，而隐藏目标核为 $\ker K = \mathbb{Z} \times \{0\}$。因为 $(0, 1) \in \ker H$ 却有 $K(0, 1) = 1 \neq 0$，核包含关系 $\ker H \le \ker K$ 不成立——公开不可见子群在 $K$ 下的像为 $K(\ker H) = \mathbb{Z} \neq \{0\}$，故绝不可能仅由公开读数 $x$ 恢复出 $y$。现在引入加法账本同态 $L : \mathbb{Z}^2 \to_+ \mathbb{Z}$：

- 若取完整互补账本 $L(x, y) = y$，则联合核收缩为 $\ker H \cap \ker L = \{(0, 0)\}$，其在 $K$ 下的像坍缩为平凡子群 $\{0\}$，遗漏彻底消除；
- 若取偶倍粗糙账本（例如在 $\mathrm{Ledger} = \mathbb{Z}/2\mathbb{Z}$ 上记录奇偶性 $L_{\mathrm{par}}(x, y) = y \bmod 2$），则联合不可见子群从 $\{0\} \times \mathbb{Z}$ 严格缩小为 $\{0\} \times 2\mathbb{Z}$，其在 $K$ 下的不可见隐藏位移像从 $\mathbb{Z}$ 缩小为 $2\mathbb{Z} \le \mathbb{Z}$——虽未彻底清零，但盲区子群严格受限于原盲区子群之内。

这一结构在四个一般（不必交换的）加法群及其加法同态间被确立为定理 [`public_recovery_criterion`](lean:D5/S3/Observer/Agency/PublicRecoveryCriterion.public_recovery_criterion)。记 $\operatorname{im}(H)$ 为值域子群、$\widetilde{H} : \mathrm{Control} \to_+ \operatorname{im}(H)$ 为陪域限制满同态、$K(S)$ 为子群 $S$ 在同态 $K$ 下的像子群：

::: {.theorem #thm-apph-ledger-recovery-kernel title="公开读出与历史账本的核恢复准则" lean="D5/S3/Observer/Agency/PublicRecoveryCriterion.public_recovery_criterion"}
设 $\mathrm{Control}, \mathrm{Public}, \mathrm{Hidden}, \mathrm{Ledger}$ 为四个（不必交换的）加法群，且

$$
H : \mathrm{Control} \to_+ \mathrm{Public}, \qquad K : \mathrm{Control} \to_+ \mathrm{Hidden}, \qquad L : \mathrm{Control} \to_+ \mathrm{Ledger}
$$

为加法群同态。则以下四项结论同时成立：

1. **值域同态恢复与核包含充要判据**：

   $$
   \bigl(\exists\,\mathrm{recover} : \operatorname{im}(H) \to_+ \mathrm{Hidden},\; K = \mathrm{recover} \circ \widetilde{H}\bigr) \;\Longleftrightarrow\; \ker H \le \ker K;
   $$

2. **核包含与盲区隐藏像平凡化充要判据**：

   $$
   \ker H \le \ker K \;\Longleftrightarrow\; K(\ker H) = \{0\};
   $$

3. **盲区隐藏像平凡化与值域同态恢复充要判据**：

   $$
   K(\ker H) = \{0\} \;\Longleftrightarrow\; \bigl(\exists\,\mathrm{recover} : \operatorname{im}(H) \to_+ \mathrm{Hidden},\; K = \mathrm{recover} \circ \widetilde{H}\bigr);
   $$

4. **添入历史账本后的隐藏盲区子群单调收缩律**：

   $$
   K(\ker H \cap \ker L) \;\le\; K(\ker H).
   $$
:::

::: proof
第 1 款：若 $K = \mathrm{recover} \circ \widetilde{H}$，则 $c \in \ker H$ 给出 $K(c) = \mathrm{recover}(0) = 0$，即 $\ker H \le \ker K$；反之若 $\ker H \le \ker K$，则 $H(c_1) = H(c_2)$ 蕴涵 $-c_1 + c_2 \in \ker H \le \ker K$，故 $K(c_1) = K(c_2)$，从而 $\mathrm{recover}(H(c)) := K(c)$ 良定义且保持加法。第 2 款：$K(\ker H) = \{0\}$ 逐字等价于 $\forall c \in \ker H,\; K(c) = 0$，即 $\ker H \le \ker K$。第 3 款由前两款传递合成。第 4 款直接由子群交的包含 $\ker H \cap \ker L \le \ker H$ 与像子群单调性得出。完整证明由 Lean 内核检查。
:::

认识论边界说明：[@thm-apph-ledger-recovery-kernel] 纯粹工作在四个加法群与加法同态层面上（恢复映射 $\mathrm{recover}$ 限定在 $\operatorname{im}(H)$ 上的加法同态类中），不包含范数界、香农/冯·诺依曼熵或时序演化算子。可将其与[第 36.6 节](ch38-s05-escape-ledger-and-entropy.md)的两条结果作结构对照：有限集合目录上的 [@thm-ch38-escape-pairs-and-structural-novelty] 刻画的是一般等价核交集对非对角逃逸对的削减，而整数矩阵上的 [@thm-bounded-power-trace-crt] 则展示了当模投影同态本身具有非平凡核 $M\mathbb{Z}$ 时，如何改借外部严格幅度界 $\lvert\operatorname{powerTrace}(A, j)\rvert < B$（$2B < M$）在单个模同余类内部选出唯一代表元。绝不可单凭第 4 款的子群单调不等式宣称“任意历史账本都能完全恢复隐藏状态”或“群核收缩自动导出热力学不可逆性”。

---

## H.6 同一螺线管系统的五步贯穿实例与认识论边界审计 {#sec-appendix-h-6}

H.1 至 H.5 的五条定理分别来自轨迹首项、有限状态视界细化、预测完备商泛性质、泛螺线管过渡余循环与加法群核判据五个模块。正如前文反复强调的，不同模块共享的是“在观测核上是否可区分”这一因子化骨架，并不能不给映射就把后一条定理说成前一条定理的自动推论。为了展示五条定理如何在**同一个具体数学对象**上严丝合缝地协同运作，同时把每一处边界照得纤毫毕现，我们在泛螺线管上完整推演如下五步贯穿算例：

::: {.example #ex-apph-unified-solenoid title="泛螺线管上的反演更新、四态预测记忆、隐藏余循环与二阶历史账本贯穿算例（手工推导）"}
**手工推导（对 [@thm-apph-current-readout]–[@thm-apph-ledger-recovery-kernel] 的显式联合实例化，不新增额外冻结声明）。** 固定底层状态空间为不可数紧阿贝尔群 $X := \operatorname{UniversalSolenoid}$，可见圆周投影记为 $\pi := \operatorname{projection} : X \to_+ \operatorname{AddCircle}(1)$（即 $\pi(x) = x_1$）。在 $X$ 上设定如下确定性更新与二值半圆读出：

- **反演更新 $F : X \to X$**：令 $F(x) := -x$。因群反演是对合映射，恒有 $F^{[2]}(x) = -(-x) = x$，即 $F^2 = \mathrm{id}_X$；
- **半圆二值读出 $q : X \to \{0, 1\}$**：将每个圆周相位 $\pi(x) \in \operatorname{AddCircle}(1) = \mathbb{R}/\mathbb{Z}$ 唯一表为半开区间代表元 $t(\pi(x)) \in [0, 1)$，定义

  $$
  q(x) \;:=\; \begin{cases} 1, & \text{若 } t(\pi(x)) \in [0, 1/2), \\ 0, & \text{若 } t(\pi(x)) \in [1/2, 1). \end{cases}
  $$

现在沿同一系统依次走通全部五个环节：

1. **首坐标还原当前读出（实例化 [@thm-apph-current-readout]）**：
   因 $F^2 = \mathrm{id}_X$，对任意螺线管状态 $x \in X$，其完整未来二值读出轨迹都是周期为 $2$（或常值周期 $1$）的交替序列：

   $$
   \operatorname{completeItinerary}(F, q)(x) \;=\; \bigl(q(x),\, q(-x),\, q(x),\, q(-x),\, \dots\bigr),
   $$

   取首坐标即无损给出 $q(x)$。
2. **四态商空间 $Y = \{0, 1\}^2$ 上的一步视界稳定化（实例化 [@thm-apph-finite-horizon-stability]）**：
   定义二比特记忆映射 $r : X \to Y := \{0, 1\}^2$ 为 $r(x) := \bigl(q(x),\, q(-x)\bigr)$，并在有限四态集合 $Y = \{0, 1\}^2$（$\lvert Y\rvert = 4$）上配备坐标交换更新 $\tau(a, b) := (b, a)$ 与首坐标读出 $\bar{q}(a, b) := a$。先核验 $r$ 在 $\operatorname{UniversalSolenoid}$ 上的实际像确实铺满全部四个二元对：
   - 取 $x^{(1,1)} = \operatorname{realFlow}(0) = 0$：$t(\pi(0)) = 0 \in [0, 1/2)$ 且 $t(\pi(-0)) = 0 \in [0, 1/2)$，故 $r(x^{(1,1)}) = (1, 1)$；
   - 取 $x^{(0,0)} = \operatorname{realFlow}(1/2)$：$t(\pi(x^{(0,0)})) = 1/2 \in [1/2, 1)$ 且 $-1/2 \equiv 1/2 \pmod 1$，故 $r(x^{(0,0)}) = (0, 0)$；
   - 取 $x^{(1,0)} = \operatorname{realFlow}(1/4)$：$t = 1/4 \in [0, 1/2)$ 而 $t(\pi(-x^{(1,0)})) = 3/4 \in [1/2, 1)$，故 $r(x^{(1,0)}) = (1, 0)$；
   - 取 $x^{(0,1)} = \operatorname{realFlow}(3/4)$：$t = 3/4 \in [1/2, 1)$ 而 $t(\pi(-x^{(0,1)})) = 1/4 \in [0, 1/2)$，故 $r(x^{(0,1)}) = (0, 1)$。

   注意这里的维度边界：**满足有限性前提的是四状态记忆商 $Y = \{0, 1\}^2$，底层泛螺线管 $X$ 本身并未变成有限空间！** 在四态系统 $(Y, \tau, \bar{q})$ 上，零步视界 $m = 0$ 仅按首坐标分成两块 $\{(1,1),(1,0)\}$ 与 $\{(0,0),(0,1)\}$；一旦推进到一步视界 $m = 1$（读取 $k = 0, 1$ 两项），四个状态的读出前缀分别为 $(1,1), (1,0), (0,1), (0,0)$，已两两互异并彻底决定后续无穷周期序列，在 $\operatorname{completionDepth}(\tau, \bar{q})$ 处有限视界核精确等于完整轨迹核。
3. **穿过 $r$ 向极小预测完备商的唯一分解（实例化 [@thm-apph-predictive-minimal-quotient]）**：
   在底层空间 $X$ 上，$q(x) = \bar{q}(r(x))$ 满足读出因子化，且 $r(F(x)) = (q(-x), q(x)) = \tau(r(x))$ 满足更新因子化（利用 $-(-x) = x$）。由 [@thm-apph-predictive-minimal-quotient]，存在唯一映射 $\theta : \operatorname{im}(r) \to \operatorname{CompletedState}(F, q)$ 使 $\operatorname{completionProjection}(F, q) = \theta \circ \tilde{r}$。因上述第 2 步已验证 $\operatorname{im}(r) = \{0, 1\}^2$ 且四组交替轨迹互不相同，此例中的 $\theta$ 恰将不可数泛螺线管在 $(F, q)$ 下的极小预测完备商精确识别为这 $4$ 个预测状态类。
4. **同一预测类内部的隐藏纤维过渡余循环（实例化 [@thm-apph-hidden-fiber-cocycle]）**：
   取两个非零投影核元素 $k := \operatorname{realFlow}(1)$ 与 $l := \operatorname{realFlow}(2)$，在参数空间 $U = X$ 上考察三族提升

   $$
   s_\alpha(x) = x, \qquad s_\beta(x) = x + k, \qquad s_\gamma(x) = x + k + l.
   $$

   由于 $\pi(k) = 0$ 且 $\pi(l) = 0$，三族提升不仅具有完全相同的正演可见相位 $\pi(s_\alpha(x)) = \pi(s_\beta(x)) = \pi(s_\gamma(x)) = \pi(x)$，连反演后的可见相位 $\pi(-s_\bullet(x)) = -\pi(x)$ 也逐点全同！因此在上述半圆更新系统 $(F, q)$ 下，$x$、$x + k$ 与 $x + k + l$ 拥有**一模一样的完整无穷二值读出轨迹**，在预测完备商 $\operatorname{CompletedState}(F, q)$ 中坍缩为同一个点。然而在底层螺线管纤维内部，[@thm-apph-hidden-fiber-cocycle] 锁定的三段唯一隐藏差分别为常值群元 $k_{\alpha\beta}(x) = k$、$k_{\beta\gamma}(x) = l$、$k_{\alpha\gamma}(x) = k + l = \operatorname{realFlow}(3)$，严格满足加法余循环 $k_{\alpha\gamma}(x) = k_{\alpha\beta}(x) + k_{\beta\gamma}(x)$，并在高阶线程坐标上携带非零相位（如 $k_2 = 1/2$、$l_3 = 2/3$）。
5. **添入二阶历史账本使核严格缩小却仍未完全恢复（实例化 [@thm-apph-ledger-recovery-kernel]）**：
   最后令四个加法群分别为

   $$
   \mathrm{Control} = \mathrm{Hidden} := \operatorname{UniversalSolenoid}, \qquad \mathrm{Public} = \mathrm{Ledger} := \operatorname{AddCircle}(1),
   $$

   取公开同态 $H(x) := \pi(x) = x_1$、隐藏目标同态 $K(x) := x$（恒等同态 $\mathrm{id}_X$），并添入记录第 $2$ 层半圈线程相位的加法账本同态 $L(x) := x_2$：
   - **未加账本前**：非零元 $k = \operatorname{realFlow}(1)$ 满足 $H(k) = k_1 = 0$ 而 $K(k) = k \neq 0$（因 $k_2 = 1/2 \neq 0$），故 $k \in \ker H \setminus \ker K$，无法由公开圆周相位恢复螺线管全态；
   - **添入二阶账本 $L(x) = x_2$ 后**：因 $L(k) = k_2 = 1/2 \neq 0$，元素 $k$ 被排除在联合核 $\ker H \cap \ker L$ 之外！盲区子群严格缩小：$K(\ker H \cap \ker L) \subsetneq K(\ker H)$；
   - **为何仍未达成完全恢复**：考察二倍元 $2k = k + k = \operatorname{realFlow}(2) = l$！计算它的前三层坐标：

     $$
     (2k)_1 = \Bigl[\frac{2}{1}\Bigr] = 0 \;\Longrightarrow\; 2k \in \ker H, \qquad (2k)_2 = \Bigl[\frac{2}{2}\Bigr] = 0 \;\Longrightarrow\; 2k \in \ker L,
     $$

     然而在第 $3$ 层坐标上，

     $$
     (2k)_3 = \Bigl[\frac{2}{3}\Bigr] = \frac{2}{3} \neq 0 \in \operatorname{AddCircle}(1) \;\Longrightarrow\; K(2k) = 2k \neq 0!
     $$

     因此 $0 \neq 2k \in K(\ker H \cap \ker L)$，联合盲区仍非平凡子群 $\{0\}$！更一般地，对任意单个固定层级 $m \in \mathbb{N}_+$ 的坐标账本 $L_m(x) = x_m$，元素 $\operatorname{realFlow}(m)$ 在第 $1$ 层与第 $m$ 层均归零（$[m/1] = [m/m] = 0$），却在第 $m + 1$ 层留下非零残差 $\bigl[\frac{m}{m+1}\bigr] \neq 0$。这在纯群论层面生动印证了全书的一贯洞见：**有限阶账本能实打实地压缩不可区分核，而单层坐标账本却总在更高阶互素或倍分纤维里留下一道有待下一轮扩表去照亮的余项。**
:::

我们将本附录五条内核验证定理的精确签名假设、有效结论边界与严禁越界外推红线汇总于下框审计总表：

::: {.remark #rem-apph-epistemic-audit title="附录 H 五条形式化定理的适用域与认识论边界审计总表"}
**形式化范围与反夸大审计台账。**

| 定理环境与内核声明 | 核心类型与代数前提 | 严格证出的数学结论 | 严禁越界外推的认识论红线 |
| :--- | :--- | :--- | :--- |
| [@thm-apph-current-readout]（[`recover_current_readout`](lean:D5/S3/ObserverMemory/Trajectories/CurrentReadoutRecovery.recover_current_readout)） | 任意类型 $X, B$，任意映射 $F : X \to X$、$q : X \to B$（无有限性假设） | 函数恒等式 $q = \operatorname{itineraryHead} \circ \operatorname{completeItinerary}(F, q)$ | 严禁反向宣称单凭当前读出 $q(x)$ 可恢复完整未来轨迹或底层状态 $x$；不涉及统计估计或观测噪声 |
| [@thm-apph-finite-horizon-stability]（[`finite_horizon_stabilizes_at_completionDepth`](lean:D5/S3/ObserverMemory/RefinementClosure/FiniteHorizonKernelRecurrence.finite_horizon_stabilizes_at_completionDepth)） | 有限状态类型 $Y$ 与任意输出类型 $O$；视界参数 $m$ 覆盖 $0 \le k \le m$ 共 $m + 1$ 个读数 | 在 $m = \operatorname{completionDepth}(\tau, q)$ 处，有限视界等价核精确等于完整无穷轨迹核 | 严禁省去 $Y$ 的有限性前提推广至一般无限状态系统，或将非构造选择定义的完备深度当作物理时钟上界 |
| [@thm-apph-predictive-minimal-quotient]（[`predictive_memory_minimal_quotient`](lean:D5/S3/ObserverMemory/RefinementClosure/PredictiveMemoryMinimalQuotient.predictive_memory_minimal_quotient)） | 任意类型 $X, B, M$；记忆 $r : X \to M$ 同时满足读出因子化与更新因子化 | 存在唯一映射 $\theta : \operatorname{im}(r) \to \operatorname{CompletedState}(F, q)$ 分解典范预测商投影 | $\theta$ 仅在实际像 $\operatorname{im}(r)$ 上唯一，未必定义于全空间 $M$；严禁断言 $\theta$ 必为单射或 $r$ 已无冗余，亦不给出状态压缩算法复杂度 |
| [@thm-apph-hidden-fiber-cocycle]（[`three_lift_difference_cocycle`](lean:D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle)） | 任意参数类型 $U$；三族映射 $s_\alpha, s_\beta, s_\gamma : U \to \operatorname{UniversalSolenoid}$ 具有相同基圆投影 | 存在唯一核纤维差 $k_{\alpha\beta}, k_{\beta\gamma}, k_{\alpha\gamma}$ 落入 $\ker(\operatorname{projection})$ 且满足 $k_{\alpha\gamma}(u) = k_{\alpha\beta}(u) + k_{\beta\gamma}(u)$ | 无连续截面假设；隐藏差是 $\mathbb{N}_+$ 索引相容线程而非单个实角度；严禁由同圆周投影反推隐藏线程或将任意预测商等同于螺线管 |
| [@thm-apph-ledger-recovery-kernel]（[`public_recovery_criterion`](lean:D5/S3/Observer/Agency/PublicRecoveryCriterion.public_recovery_criterion)） | 四个加法群及三个加法群同态 $H, K, L$（不假定交换性、范数或测度） | 值域同态恢复 $\Longleftrightarrow \ker H \le \ker K \Longleftrightarrow K(\ker H) = \{0\}$，且 $K(\ker H \cap \ker L) \le K(\ker H)$ | 严禁宣称任意历史账本必能实现完全恢复（如 [@ex-apph-unified-solenoid] 中 $2k \neq 0$ 仍逃逸），或宣称纯群同态核包含已导出热力学不可逆定律 |
:::

纵览从首坐标提取（[@thm-apph-current-readout]）、有限状态视界稳定化（[@thm-apph-finite-horizon-stability]）、极小预测商泛分解（[@thm-apph-predictive-minimal-quotient]）到螺线管隐藏纤维余循环（[@thm-apph-hidden-fiber-cocycle]）与历史账本核判据（[@thm-apph-ledger-recovery-kernel]）的五级代数阶梯，“有限观察者认识世界”的精确数学骨架已清晰呈现：在可见预测一侧，商化把一切同未来轨迹的状态无损压缩到极小记忆核上；在隐藏纤维一侧，每一本新增的历史账本都把盲区子群从 $\ker H$ 换成 $\ker H \cap \ker L$，从不扩大它，并且当且仅当 $\ker H \not\le \ker L$（账本至少分开一对公开读数相同的状态）时使它严格缩小，而未被账本覆盖的高阶纤维相位则以余循环差的形式诚实地标记着已知与未知的边界。

---

## H.7 任意倾角余弦迭代的最优界、数据连续性与指数收敛判据 {#sec-appendix-h-7}

本节为[§38.5.2](ch39-s13-single-cosmic-field-and-indra-net.md#sec-ch39-13-2) 的重珠互映方程证明三件事：统一误差界不能改进，不动点对数据的连续模最优，以及有限网上指数收敛的充要条件（手工推导）。

记 $C(\mathrm{Net}, \mathbb{R})$ 为网 $\mathrm{Net}$ 上有界连续实函数的空间，配上确界范数；倾角 $\eta$ 取自其中，映射 $\mathcal{K} : C(\mathrm{Net}, \mathbb{R}) \to C(\mathrm{Net}, \mathbb{R})$ 不增大距离，$\mathcal{T}_\eta\Psi := \cos(\mathcal{K}\Psi + \eta)$。令 $D_1 = 2$、$D_{n+1} = 2\sin\frac{D_n}{2}$。若 $\lvert u - v\rvert \le d$，则 $\lvert\cos u - \cos v\rvert \le \varphi(d) := 2\sin\bigl(\tfrac12\min(d, \pi)\bigr)$；§38.5.2 由此得出 $\mathcal{T}_\eta$ 恰有一个不动点 $\Psi^*_\eta$，且对一切初态与一切 $n \ge 1$ 有 $\lVert\mathcal{T}_\eta^n\Psi - \Psi^*_\eta\rVert_\infty \le D_n \le \sqrt{12/(n+2)}$。以下的误差均指左端。

界 $D_n$ 不能改进：在有限网 $\{0, 1, \dots, n\}$ 上取移位核 $(\mathcal{K}\Psi)(0) = \Psi(0)$、$(\mathcal{K}\Psi)(j) = \Psi(j-1)$，令 $\eta_1 = 0$ 而其余 $\eta_j = -\tfrac{\pi}{2}$，不动点为 $p_0 = 0$、$p_1 = 1$、$p_{j+1} = \sin p_j$（$j \ge 1$）。从 $\Psi(0) = \pi$、$\Psi(j) = p_j$（$j \ge 1$）出发，$n$ 步后第 $n$ 站的读数恰为 $-p_n$，误差正是 $2p_n = D_n$。因 $D_n \sim \sqrt{12/n}$，对一切倾角通用的指数速率并不存在；零倾角且 $\mathcal{K}$ 为平均算子时，[§38.5.2](ch39-s13-single-cosmic-field-and-indra-net.md#sec-ch39-13-2) 的压缩率 $\sin 1$ 要强得多。

不动点对数据连续。设两组数据 $(\mathcal{K}, \eta)$、$(\mathcal{K}', \eta')$ 的不动点 $\Psi^*, \Psi'^*$ 相距 $d$，记 $\delta = \lVert(\mathcal{K}\Psi'^* + \eta) - (\mathcal{K}'\Psi'^* + \eta')\rVert_\infty$（同核时 $\delta = \lVert\eta - \eta'\rVert_\infty$）。上述余弦不等式给出 $d \le \varphi(d + \delta)$，即 $\delta \ge 2\arcsin\frac d2 - d$，因而 $d \le (24\delta)^{1/3}$。单点网上取恒等核即达到前一个不等式，所以指数 $\tfrac13$ 与常数 $24$ 都不能改进。

何时仍是指数收敛？设网有限、$\mathcal{K}$ 为行随机矩阵，$\mathcal{K}_{xy} > 0$ 时连边 $x \to y$；闭连通类指其中各站沿边互相可达、又没有边通向类外的一组站。称一个闭连通类 $C$ 为**相干的**，若 $\cos\eta$ 在 $C$ 上处处为零，且取 $\sigma = -\sin\eta \in \{\pm1\}$ 后，沿 $C$ 内任一条路把除末站外各站的 $\sigma$ 相乘，乘积只依赖起点、终点与步数。**存在与初态无关的 $c$ 与 $q < 1$ 使误差对一切 $n \ge 1$ 不超过 $c\,q^n$，当且仅当没有相干的闭连通类。** 特别地，$\lVert\eta\rVert_\infty < \tfrac{\pi}{2}$ 时必为指数收敛；若 $\mathcal{K}$ 的矩阵元全为正，唯一的例外是 $\eta$ 模 $2\pi$ 恒等于 $\tfrac{\pi}{2}$ 或恒等于 $-\tfrac{\pi}{2}$（此时全网是唯一的类，两步路 $x \to z \to y$ 的符号积 $\sigma_x\sigma_z$ 须与 $z$ 无关，故 $\sigma$ 为常数）。

先设无相干类。不动点处的导数为 $A = \operatorname{diag}(s)\mathcal{K}$，$s = -\sin(\mathcal{K}\Psi^*_\eta + \eta)$，故 $s_x^2 = 1 - \Psi^*_\eta(x)^2$。若 $Af = \lambda f$ 而 $\lvert\lambda\rvert = 1$，在 $\lvert f\rvert$ 取最大值的站上三角不等式处处取等，故 $\lvert s_x\rvert = 1$，且 $f$ 沿每条边 $x \to y$ 满足 $f(y) = \lambda s_x f(x)$。这些站含一个闭连通类，其上 $\Psi^*_\eta = \cos\eta = 0$、$s = \sigma$，于是符号积只依赖端点与步数，即该类相干，矛盾。故 $A$ 的谱半径小于 $1$，再由统一界 $D_n \to 0$，一切初态在同一步数内进入不动点的一个固定邻域，于是得到指数速率。反之设 $C$ 相干，则在 $C$ 上为零的函数经 $\mathcal{T}_\eta$ 仍在 $C$ 上为零，故 $\Psi^*_\eta|_C = 0$。在 $C$ 的每个循环类中取一个代表，令 $f_N(y)$ 为从代表走 $N$ 步到 $y$ 的符号积（$N$ 充分大时处处有定义，起点所在的循环类由 $y$ 与 $N$ 定出）。对每条边 $x \to y$ 有 $f_N(y) = \sigma_x f_{N-1}(x)$，而 $C$ 上 $\cos(u + \eta_x) = \sigma_x\sin u$，所以 $\Psi|_C = r f_N$ 一步变为 $(\sin r) f_{N-1}$，其中 $0 < r \le 1$。对给定的 $n$ 取 $N$ 足够大，$n$ 步后的误差便至少是 $r$ 的 $n$ 次迭代正弦，约为 $\sqrt{3/n}$，慢于任何指数。有限性不可去掉：网取正整数集 $\{1, 2, 3, \dots\}$、$\mathcal{K}$ 取恒等、$\eta_j = -\tfrac{\pi}{2} + \tfrac1j$ 时没有相干类，各站速率却趋于 $1$。

---

## H.8 有限封闭射线集的大小与成对读数判据 {#sec-appendix-h-8}

本节为[§38.13.1](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md#sec-ch38-13-1) 证明有限观察者全集的尺寸定理与成对读数判据（手工推导）。

对非零有理四元数的射线 $x, y, z \in \mathbb{QP}^3$，取 $[x, y, z] = x y^{-1} z$ 与射线读数 $\kappa_{\mathrm{ray}}(x, y) = \dfrac{\langle x, y\rangle^2}{\lVert x\rVert^2\lVert y\rVert^2}$，在 $(\mathbb{QP}^3)^K$ 上逐坐标运算与读数；集合**封闭**，指它对 $[\cdot, \cdot, \cdot]$ 封闭。要证的是：

- 非空有限封闭集 $\mathcal{S} \subset (\mathbb{QP}^3)^K$ 的元素个数整除 $24^K$，各坐标读数只能取 $0, \tfrac14, \tfrac12, \tfrac34, 1$；$24^K$ 的每个正因子都会出现；
- 任给非空 $F \subset (\mathbb{QP}^3)^K$，由它生成的封闭集有限，**当且仅当** $F$ 中任意两态的各坐标读数都属于这五个值。

先看 $K = 1$。取 $o \in \mathcal{S}$，$H = o^{-1}\mathcal{S}$ 含 $1$、对乘法封闭且有限，因而是射影四元数群的子群，且 $\kappa_{\mathrm{ray}}(ox, oy) = \kappa_{\mathrm{ray}}(x, y)$。元素 $g$ 在三维纯四元数上的共轭作用以 $\chi(g) = 4\kappa_{\mathrm{ray}}(1, g) - 1$ 为迹；有限阶使 $\chi(g)$ 既是有理数又是代数整数，故 $g \ne 1$ 时 $\chi(g) \in \{-1, 0, 1, 2\}$，读数由此只剩五值。对每个 $k$，$\sum_{g \in H}\chi(g)^k$ 是 $\lvert H\rvert$ 的倍数（张量幂中不变量维数乘以 $\lvert H\rvert$），所以 $\sum_{g \in H}(\chi + 1)\chi(\chi - 1)(\chi - 2)$ 也是；此和只剩 $g = 1$ 一项，等于 $4\cdot3\cdot2\cdot1 = 24$。一般的 $K$ 逐坐标投影，$H$ 落在各投影的直积内。射线组 $\{i\}$、$\{1{+}i{+}j{+}k\}$、$\{1{+}i\}$、$\{3{+}i{+}j{+}k\}$、$\{1{+}i, j\}$、$\{1{+}i{+}j{+}k, i\}$、$\{1{+}i, 1{+}j\}$ 依次生成 $2, 3, 4, 6, 8, 12, 24$ 阶群，连同平凡群并取直积，即得 $24^K$ 的全部因子。

成对判据的必要性已含在其中：生成的封闭集若有限，其中任意两态的读数都取这五值。再看充分性，同样逐坐标讨论，先设 $F$ 有限。为每条射线固定一个有理代表，记 $a_{xy} = 2\langle x, y\rangle/\lVert y\rVert^2$，则 $a_{xy}a_{yx} = 4\kappa_{\mathrm{ray}}(x, y) \in \mathbb{Z}$。循环乘积 $a_{x_1x_2}a_{x_2x_3}\cdots a_{x_lx_1}$ 与反向的乘积相等，故它是平方为整数的有理数，因而是整数。于是从固定的 $x_0$ 出发，全体向量 $a_{x_0x_1}\cdots a_{x_{l-1}x_l}\,x_l$ 在每个连通块（以 $\langle x, y\rangle \ne 0$ 连边）内生成一个格（系数乘上一条固定返程的非零乘积便成整数，故分母有界），关于 $F$ 中各射线的反射 $s_x$ 保持它；保持格与正定长度的群有限，这就是晶体学反射群的判据。而 $s_xs_y(z) = \dfrac{\lVert y\rVert^2}{\lVert x\rVert^2}\,(xy^{-1})\,z\,(y^{-1}x)$，故全体左因子 $xy^{-1}$ 在射影四元数群中生成有限群，由 $F$ 生成的封闭集正是它的一个陪集，至多 $24$ 个元素。$F$ 无限时对其有限子集用这一结论，得 $\lvert F\rvert \le 24$，矛盾。

---

## H.9 线性双帧映射的最长周期与环上移位的双带拆分 {#sec-appendix-h-9}

本节证明[§39.20](ch39-s50-let-there-be-light-chiral-wave-time-observer-and-indras-net-omnipresence.md)中关于双帧线性演化的两条结论：$d$ 根轴时周期上限 $2^{d+1}-1$ 何时取到，以及环上的双帧移位何时拆成两条互不相干的传送带。

两部分都在 $\mathbb F_2$ 上进行，$\oplus$ 是逐位异或，也用于映射逐点相加。对二元 $d\times d$ 矩阵 $A$，$T_A(\mathbf p,\mathbf n)=(\mathbf n,\mathbf p\oplus A\mathbf n)$ 是 $\mathbb F_2^{2d}$ 上的可逆线性映射，$T_A^{-1}(\mathbf p,\mathbf n)=(\mathbf n\oplus A\mathbf p,\mathbf p)$。

**周期上限。** 每个方阵都有可逆对称矩阵 $B$ 使 $BA=A^{\mathsf T}B$（O. Taussky 与 H. Zassenhaus, "On the similarity transformation between a matrix and its transpose", *Pacific J. Math.* **9** (1959), 893–896，定理 1，[DOI](https://doi.org/10.2140/pjm.1959.9.893)，`文献结果`）；$T_A$ 于是保持 $\mathbb F_2^{2d}$ 上的非退化交错形式 $\omega\bigl((\mathbf p,\mathbf n),(\mathbf p',\mathbf n')\bigr)=\mathbf p^{\mathsf T}B\mathbf n'+\mathbf n^{\mathsf T}B\mathbf p'$。由 P. Spiga 对特征 $2$ 有限辛群最大元素阶的确定，$T_A$ 的阶不超过 $2^{d+1}-1$（`文献结果`，未在本书形式化；*Comm. Algebra* **43**，1417–1434，2015，[arXiv:1302.0359](https://arxiv.org/abs/1302.0359)，定理 1.1 与引理 2.3）。要证的是：存在 $A$ 使某态的周期为 $2^{d+1}-1$，当且仅当 $d+1$ 是 $2$ 的幂（`手工推导`，其中只用到上述文献结果）。

先证充分性。$d+1=2^k$ 时，对 $m=1,2,4,\dots,2^{k-1}$ 各取一个阶为 $2^m+1$ 的 $\lambda$，则 $\zeta=\lambda+\lambda^{-1}$ 在 $\mathbb F_2$ 上的次数为 $m$。令 $A$ 为这些 $\zeta$ 的极小多项式的友矩阵的直和，它的阶数为 $1+2+\cdots+2^{k-1}=d$。各个 $2^m+1$ 两两互素，乘积是 $2^{2^k}-1=2^{d+1}-1$，次数为 $m$ 的块上，$\lambda$ 在 $\mathbb F_2$ 上的次数是 $2m$，等于该块的维数，所以该块没有真不变子空间，每个非零态的周期都是 $2^m+1$；每个分量都不为零的态便以这个乘积为周期。

再证必要性。若某态的周期为 $2^{d+1}-1$，它就是映射 $T_A$ 的阶。阶为奇数使 $T_A$ 半单，$T_A\oplus T_A^{-1}$ 也半单，它把 $A$ 同时作用于两帧，所以 $A$ 半单。$A$ 的一个 $m$ 次不可约分量给出 $T_A$ 的特征值 $\lambda$，满足 $\lambda+\lambda^{-1}=\zeta\in\mathbb F_{2^m}^\times$，$\lambda$ 的阶整除 $2^m-1$ 或 $2^m+1$。$A$ 没有零分量，因为 $T_A$ 在零分量上只是对调两帧，阶为 $2$。所以 $T_A$ 的阶是各个 $\lambda$ 的阶的最小公倍数，前一种 $\lambda$ 的阶小于 $2^m$。

把后一种 $m$ 按所含 $2$ 的幂次 $v$ 分类，同类的各个 $2^m+1$ 有不小于 $3$ 的公因子，所以阶至多为 $2^d\prod_v(1+2^{-m_v})$，$m_v$ 是第 $v$ 类中最小的次数。令 $k$ 为使 $m_k=2^k$ 不成立的最小指标，$u=2^{-2^k}$，前 $k$ 个因子之积是 $2(1-u)$，且 $d\ge2^k-1$。

若没有别的类，则 $2^{d+1}u\le1$，$d+1=2^k$。若还有别的类，第 $k$ 类若出现则 $m_k\ge3\cdot2^k$，因子至多 $1+u^3$；更高各类的因子之积小于 $1/(1-u^2)$。乘积因此不超过 $2(1-u)(1+u^3)/(1-u^2)=2(1-u+u^2)$，于是 $2^{d+1}u(1-u)\le1$，$d\le2^k$；但别的类中次数至少为 $2^{k+1}$，$d\ge2^k-1+2^{k+1}$，矛盾。

**环上的双带拆分（`手工推导`）。** 取 $N$ 格的环，$S$ 为单向循环移位 $(S\mathbf v)_i=v_{i+1}$，$T=T_S$，即 $T(\mathbf p,\mathbf n)=(\mathbf n,\mathbf p\oplus S\mathbf n)$。要证的是：$T$ 经 $\mathbb F_2$ 线性坐标变换，等同于长度为 $N$ 与 $N+2$ 的偶重字上各转一格的两条带，当且仅当 $N=2^m-1$；这时每个单比特初态的最小周期恰为 $N(N+2)=4^m-1$。

令 $S$ 同时作用于两帧，则 $S=T\oplus T^{-1}$，由 $S^N=1$ 得 $g_N(T)=0$，$g_N(x)=(x^2+1)^N+x^N$。单比特态的轨道张成的子空间对 $T$ 与 $T^{-1}$ 不变，因而对 $S$ 不变；$S$ 轮换同一帧里的单比特态，$T(\mathbf v,\mathbf 0)=(\mathbf 0,\mathbf v)$ 联系两帧，故它就是整个 $2N$ 维空间。所以 $g_N$ 是 $T$ 的最小多项式，也是特征多项式，单比特态的周期等于 $T$ 的阶。

长为 $L$ 的偶重字上，旋转的最小多项式与特征多项式都是 $b_L=(x^L+1)/(x+1)$。在 $\mathbb F_2$ 上，$(x+1)^2g_N=(x^2+1)^{N+1}+x^{N+2}+x^N$ 等于 $(x^N+1)(x^{N+2}+1)$，当且仅当 $(x^2+1)^{N+1}=x^{2N+2}+1$，即 $N+1$ 是 $2$ 的幂。所以拆分要求 $N=2^m-1$。

反过来，此时 $N$ 为奇数，$b_N$ 与 $b_{N+2}$ 互素，两条带的直和也由一个向量生成，最小多项式同为 $g_N$，故与 $T$ 共轭；它的阶是互素的 $N$ 与 $N+2$ 之积。其中“阶整除 $4^m-1$”这一半另有 Lean 验证，用到的只是 $S$ 可逆且 $S^{2^m}=S$（[`transition_pow_eq_one_of_isUnit`](lean:D5/S1/Recurrence/Periodic/SecondOrderCharTwoPeriod.transition_pow_eq_one_of_isUnit)）。

---

## H.10 黄金读数在第几级分开两数 {#sec-appendix-h-golden-readout-levels}

第 $l$ 级读数 $\lfloor\varphi^l x\rfloor$ 只看得见 $x$ 落在哪一格 $[m/\varphi^l,(m+1)/\varphi^l)$。只有有限级读数的观察者，读到第几级才保证能把两数分开？本节证明[§38.2](ch39-s02-relations-as-entities.md)中黄金读数图之后的几句话（`手工推导`）。其中 $\varphi=(1+\sqrt5)/2$，$L_n$ 是卢卡斯数：$L_0=2$，$L_1=1$，$L_{n+1}=L_n+L_{n-1}$。要证的是：

- 设 $0\le a<b$。若 $\varphi^l(b-a)\ge1$，第 $l$ 级分开两数；对任何 $l$，常数 $1$ 都不能再小，即使把前面各级一并用上；
- 若还有 $b<1$、$b\ge\varphi^{-l}$，则 $\varphi^l(b-a)\ge\varphi^2/3$ 就保证第 $l$ 级或更早的某一级分开两数；对一切 $l$ 都适用的常数里，$\varphi^2/3$ 是最小的；
- $[0,1)$ 上第 $0$ 至 $N$ 级的读数串恰有 $1+\sum_{l=1}^{N}\lfloor\varphi^l\rfloor=L_{N+2}-2-\lfloor N/2\rfloor$ 种；
- 换成 $S=\{1,3\}$ 恰好细分的尺度 $\lambda^3=\lambda^2+1$（$\lambda=1.4655\ldots$，见 [@rem-ch38-exact-refinement-of-nested-grids]），上一条里的常数回到 $1$：对任何 $C<1$，都有 $l$ 与 $0\le a<b<1$，满足 $b\ge\lambda^{-l}$ 与 $\lambda^l(b-a)\ge C$，而第 $0$ 至 $l$ 级都不分开两数。换成 $\varphi$ 的 $g$ 次方根（$g\ge2$），它仍是 $\varphi^2/3$；换成 $\lambda$ 的 $g$ 次方根，它仍是 $1$。换成 $\rho^3=\rho+1$ 的实根 $\rho=1.3247\ldots$（$\{2,3\}$ 与 $\{1,5\}$ 都在这里恰好细分）或 $\rho$ 的 $g$ 次方根，它也是 $1$。

把第 $l$ 级的格长放大为 $1$，第 $0$ 至 $l$ 级的格界便成为 $m\varphi^j$（$0\le j\le l$，$m\ge 1$），$[0,1)$ 成为 $[0,\varphi^l)$。小于 $\varphi^l$ 的 $m\varphi^j$ 必有 $j<l$，所以在这一段里可以允许一切 $j\ge 0$。不同 $j$ 的格界互不重合，因为 $\varphi$ 的非零整数次幂是无理数。若两数在第 $l$ 级及以前都不分开，它们就同在相邻两条格界之间的一个半开区间里。由取整即知，差至少为一格时第 $l$ 级必分开；取 $a=0$ 并让 $b$ 从下方趋于 $\varphi^{-l}$，可见常数 $1$ 不能再小。

*上界。* 取 $n\ge 1$。Rayleigh（1894，§92a）指出：$0<x<1$ 为无理数时，任意两个相邻正整数之间恰有一个形如 $m/x$ 或 $m/(1-x)$ 的数。取 $x=1/\varphi$，则 $1-x=1/\varphi^2$，于是 $(n,n+1)$ 内恰有一个 $c=m\varphi^i$，$i\in\{1,2\}$。设 $c$ 到较近端点 $p\in\{n,n+1\}$ 的距离为 $t$，并记 $\beta=1/(3\varphi^2)$，则 $1-\beta=\varphi^2/3$。若 $t\ge\beta$，每一段至多长 $1-\beta$。若 $t<\beta$，记斐波那契数 $F_1=F_2=1$。对与 $i$ 同奇偶的 $j\ge i$，由 $\varphi^{-j}=(-1)^{j+1}(F_j\varphi-F_{j+1})$ 得 $\varphi^{-j}-F_j\varphi^{-i}\in\mathbb{Z}$，因此 $p+F_j\varphi^{j-i}(c-p)$ 是 $\varphi^j$ 的整数倍。这些点与 $c$ 在 $p$ 的同一侧，到 $p$ 的距离为 $r_jt$，$r_j=F_j\varphi^{j-i}$，相邻两个之比 $r_{j+2}/r_j=\varphi^2F_{j+2}/F_j$ 大于 $1$ 且不超过 $3\varphi^2$。取满足 $r_Jt<1$ 的最大 $J$，则 $r_Jt\ge\beta$。于是 $p$ 到 $c$ 的一段短于 $\beta$，相邻两点之间的一段短于 $1-\beta$，最后一段至多长 $1-\beta$。各段长都属于 $\mathbb{Z}[\varphi]$，而 $\varphi^2/3=(1+\varphi)/3$ 不属于它，所以每一段都严格短于 $\varphi^2/3$。条件 $b\ge\varphi^{-l}$ 排除了紧靠 $0$ 的第一格，结论得证。

*常数最小。* 设 $M\equiv 6\pmod 8$。卢卡斯数模 $3$ 以 $8$ 为周期，依次为 $2,1,0,1,1,2,0,2$，故 $3\mid L_M$。取 $n+1=L_M/3$ 与 $l=M-2$，此时 $n+1<\varphi^l$。对 $0\le j<M$ 有 $L_M\varphi^{-j}=L_{M-j}-(-1)^j\varphi^{j-M}+\varphi^{-M-j}$。若 $j\ge 1$ 且某个 $m\varphi^j$ 落在 $(n,n+1)$ 内，则 $j\le M-3$，它到 $n+1$ 的距离 $s$ 等于 $\varphi^j$ 乘 $L_M\varphi^{-j}/3$ 的小数部分。当 $3\nmid L_{M-j}$ 时，小数部分至少为 $(1-\varphi^{-3})/3>0.254$，由 $s<1$ 得 $j\le 2$。当 $3\mid L_{M-j}$ 时，$j$ 是 $4$ 的倍数且 $M-j\ge 6$，小数部分大于 $0.98$，$s>1$，矛盾。取 $j=2$，由 $L_{M-2}\equiv 1\pmod 3$ 得 $s=\frac{\varphi^2}{3}(1-\sqrt5\,\varphi^{-M})$；由 $(n,n+1)$ 内只有一条 $j\in\{1,2\}$ 的格界，这就是其中唯一的格界。因此 $n+1$ 左侧有一段长为 $s$ 的空当，令 $M\to\infty$ 即知 $\varphi^2/3$ 不能再小。

*读数串的个数。* 各级读数都随 $x$ 不减，不同的格给出不同的读数串。$[0,1)$ 内部没有第 $0$ 级的格界，第 $l\ge 1$ 级有 $\lfloor\varphi^l\rfloor$ 条，且彼此不重合，所以第 $0$ 至 $N$ 级共有 $1+\sum_{l=1}^{N}\lfloor\varphi^l\rfloor$ 种读数串。由 $L_l=\varphi^l+(-1/\varphi)^l$，$l$ 为奇数时 $\lfloor\varphi^l\rfloor=L_l$，$l\ge 2$ 为偶数时 $\lfloor\varphi^l\rfloor=L_l-1$；再用 $\sum_{l=1}^{N}L_l=L_{N+2}-3$ 即得 $L_{N+2}-2-\lfloor N/2\rfloor$。这个数列收录于 OEIS A020956（下标为 $N+1$）。

*换成 $\{1,3\}$ 的尺度。* 设 $\lambda>1$ 满足 $\lambda^3=\lambda^2+1$，记 $u=1/\lambda$，则 $u^3=1-u$。多项式 $z^3+z-1$ 没有有理根，所以 $1,u,u^2$ 在 $\mathbb{Q}$ 上线性无关。和黄金情形一样，把第 $l$ 级的格长放大为 $1$，第 $0$ 至 $l$ 级的格界便是 $X=\{m\lambda^t: m\ge1,\ t\ge0\}$ 中小于 $\lambda^l$ 的点。只需证明：对任何 $0<\varepsilon<u^2$，有任意大的整数 $n$，使 $(n+\varepsilon,n+1)$ 里没有 $X$ 的点。这时取 $l$ 使 $\lambda^l>n+1$，再取 $a=(n+\varepsilon)/\lambda^l$ 与 $b=(n+1-\varepsilon)/\lambda^l$，两数在第 $0$ 至 $l$ 级都同格，而 $\lambda^l(b-a)=1-2\varepsilon$。下面 $\{\cdot\}$ 表示小数部分。

*各级的判别。* 写 $u^t=a_t+b_tu+c_tu^2$，$a_t,b_t,c_t$ 为整数。由 $u^3=1-u$ 得 $(a_{t+1},b_{t+1},c_{t+1})=(c_t,\ a_t-c_t,\ b_t)$，于是 $t=2,\dots,8$ 时 $(b_t,c_t)$ 依次为 $(0,1)$、$(-1,0)$、$(1,-1)$、$(1,1)$、$(-2,1)$、$(0,-2)$、$(3,0)$，$t\le 8$ 时 $c_t=0$ 的只有 $t=0,1,3,8$。对整数 $n\ge1$ 记 $x=\{nu\}$、$y=\{nu^2\}$，则 $nu^t$ 与 $b_tx+c_ty$ 相差一个整数。设 $t\ge1$。$(n,n+1)$ 内有 $\lambda^t$ 的倍数，当且仅当有整数 $m$ 满足 $nu^t<m<nu^t+u^t$，也就是 $\{nu^t\}>1-u^t$；这样的倍数至多一个，到 $n$ 的距离是 $\lambda^t(1-\{nu^t\})$。

*引理：$c_t=0$ 当且仅当 $t\in\{0,1,3,8\}$。* 由 $u^8=-2+3u=1+3(u-1)$ 得 $u^{r+8s}=\sum_{k}\binom{s}{k}3^k\,u^r(u-1)^k$。记 $d_{r,k}$ 为 $u^r(u-1)^k$ 按 $1,u,u^2$ 展开时 $u^2$ 的系数，则 $c_{r+8s}=\sum_k\binom{s}{k}3^kd_{r,k}$，特别地 $c_{r+8s}\equiv c_r\pmod 3$。$r=2,4,5,6,7$ 时 $c_r=1,-1,1,1,-2$ 不被 $3$ 整除，$c_{r+8s}\ne0$。$r=1,3$ 时 $d_{r,0}=0$，$d_{1,1}=1$，$d_{3,1}=-1$；用 $\binom{s}{k}=\frac{s}{k}\binom{s-1}{k-1}$ 得

$$
c_{r+8s}=3s\Bigl[d_{r,1}+\sum_{k\ge2}\frac{3^{k-1}}{k}\binom{s-1}{k-1}d_{r,k}\Bigr].
$$

$k\ge2$ 时 $3^{k-1}/k$ 写成既约分数，分子被 $3$ 整除而分母不被 $3$ 整除，所以 $s\ge1$ 时方括号里是 $\pm1$ 加上一个这样的有理数，不为零：$c_{r+8s}$ 只在 $s=0$ 时为零。$r=0$ 时 $d_{0,0}=d_{0,1}=0$，$d_{0,2}=1$，又由 $(u-1)^3=2u-3u^2$ 得 $d_{0,3}=-3$；用 $\binom{s}{k}=\frac{s(s-1)}{k(k-1)}\binom{s-2}{k-2}$ 得

$$
c_{8s}=\frac{9s(s-1)}{2}\Bigl[1-3(s-2)+\sum_{k\ge4}\frac{2\cdot3^{k-2}}{k(k-1)}\binom{s-2}{k-2}d_{0,k}\Bigr].
$$

$k\ge4$ 时 $\frac{2\cdot3^{k-2}}{k(k-1)}$ 的既约分子同样被 $3$ 整除、分母不被 $3$ 整除，所以 $s\ge2$ 时方括号不为零：$c_{8s}$ 只在 $s=0,1$ 时为零。

*左端只留一条格界。* 记 $\delta=\varepsilon u^3$，则 $\delta<u^5$。设整数 $n$ 满足 $0<x<\delta$。第 $1$ 级：$\{nu\}=x<u^3=1-u$，格内没有 $\lambda$ 的倍数。第 $3$ 级：$\{nu^3\}=\{n-nu\}=1-x>1-u^3$，格内有一个 $\lambda^3$ 的倍数，离 $n$ 为 $\lambda^3x<\varepsilon$。第 $8$ 级：$\{nu^8\}=\{3x\}=3x<3u^3=1-u^8$，没有。其余各级 $t\ge2$ 都有 $c_t\ne0$。在带 $\{(x,y)\in[0,1)^2: 0<x<\delta\}$ 上，记 $W_t$ 为满足 $\{b_tx+c_ty\}>1-u^t$ 的点集。固定 $x$ 时，$y\mapsto\{c_ty+b_tx\}$ 保持圆周上的长度，所以 $W_t$ 在这个 $x$ 处的截口长为 $u^t$。$W_2$ 的截口是 $(1-u^2,1)$。$W_5$ 的截口 $(1-u^5-x,\,1-x)$ 落在其中，因为 $x<u^3=u^2-u^5$；$W_6$ 的截口由 $\{y-2x\}>1-u^6$ 给出，除落在 $[0,2x)$ 里的一段外也落在其中。于是带上不属于任何 $W_t$（$t\ge2$，$t\ne3,8$）的点集 $G$，在 $x$ 处的截口长至少为

$$
1-u^2-2x-u^4-u^7-\sum_{t\ge9}u^t=u^5-2x .
$$

这里 $\sum_{t\ge9}u^t=u^9/(1-u)=u^6$，而把各次幂用 $u^3=1-u$ 化到 $1,u,u^2$，即得 $1-u^2-u^4-u^6-u^7=u^5$。所以 $G$ 的面积至少为 $\delta(u^5-\delta)>0$。

*取出整数。* 只用 $t<T$ 的 $W_t$ 定义的点集 $G_T\supseteq G$ 是有限个多边形的并。$1,u,u^2$ 线性无关，按 Weyl（1916）的均匀分布定理，点 $(\{nu\},\{nu^2\})$ 在 $[0,1)^2$ 中均匀分布，所以 $n\le N$ 中落进 $G_T$ 的至少有 $\bigl(\delta(u^5-\delta)-o(1)\bigr)N$ 个。另一方面，每个不超过 $N+1$ 的 $m\lambda^t$ 至多落在一格里，所以 $n\le N$ 中格内有某条 $t\ge T$ 级格界的，至多 $\sum_{t\ge T}(N+1)u^t=(N+1)u^{T-3}$ 个。取 $T$ 使 $u^{T-3}<\delta(u^5-\delta)/2$，则随 $N$ 增大，有越来越多的 $n$ 同时满足 $0<x<\delta$，且格内除那个 $\lambda^3$ 的倍数外没有别的格界。对这样的 $n$，$(n+\varepsilon,n+1)$ 里没有 $X$ 的点，结论得证。例如 $(894,895)$ 里只有 $284\lambda^3=894.0033\ldots$ 一条格界，$(41653,41654)$ 里只有 $13232\lambda^3=41653.00004\ldots$ 一条（计算机辅助的证明：两个不共用代码的程序用有理数区间逐级判别）。

*$\varphi$ 的 $g$ 次方根。* 设 $g\ge2$，$\beta=\varphi^{1/g}$（$S=\{g,2g\}$），这时常数仍恰为 $\varphi^2/3$。格界包含黄金情形的全部格界，所以常数不超过 $\varphi^2/3$。反过来，取定 $0<\sigma<\varphi^2/3$，只需找到整数 $w\ge2$，使 $(w-\sigma,w)$ 里没有点 $m\beta^t$（$m,t\ge1$）：这时取 $l$ 使 $\beta^l>w$，对很小的 $\eta>0$ 取 $a=(w-\sigma+\eta)/\beta^l$ 与 $b=(w-\eta)/\beta^l$，则 $\beta^{-l}\le b<1$，第 $0$ 至 $l$ 级都不分开两数，而 $\beta^l(b-a)=\sigma-2\eta$。

*各级的判别。* 写 $t=gk+r$，$0\le r<g$；$r=0$ 时 $k\ge1$，$r\ge1$ 时 $k\ge0$。因为 $\sigma\beta^{-t}<1$，$(w-\sigma,w)$ 里有 $\beta^t$ 的倍数，当且仅当 $0<\{w\beta^{-t}\}<\sigma\beta^{-t}$。由 $\varphi^{-k}=(-1)^k(F_{k-1}-F_k/\varphi)$（$F_{-1}=1$，$F_0=0$）得 $\{w\beta^{-t}\}=\{(-1)^k(F_{k-1}A_r-F_k\Psi_r)\}$，其中 $A_r=\{w\beta^{-r}\}$，$\Psi_r=\{w\beta^{-r}/\varphi\}$，而 $A_0=0$。对 $0<s<\varphi^2/3$，记 $Z(s)$ 为对一切 $k\ge1$ 都使 $\{(-1)^{k+1}F_k\theta\}\notin(0,s\varphi^{-k})$ 的 $\theta\in[0,1)$ 之集，记 $E(s)$ 为对一切 $k\ge0$ 都使 $\{(-1)^k(F_{k-1}A-F_k\Psi)\}\notin(0,s\varphi^{-k})$ 的 $(A,\Psi)\in[0,1)^2$ 之集。于是 $w$ 合用，当且仅当点 $P_w=(\Psi_0,A_1,\Psi_1,\dots,A_{g-1},\Psi_{g-1})$ 落在 $G=Z(\sigma)\times\prod_{r=1}^{g-1}E(\sigma\beta^{-r})$ 里。

*取出整数。* 先看 $\beta$ 在 $\mathbb{Q}(\varphi)$ 上的次数 $h\le g$。它的最小多项式的根都是 $z^g=\varphi$ 的根，绝对值都是 $\beta$，所以常数项的绝对值 $y=\beta^h=\varphi^{h/g}$ 属于 $\mathbb{Q}(\varphi)$。$y$ 是代数整数，$1<y\le\varphi$，又由 $y^g=\varphi^h$ 知它的共轭是 $\pm1/y$，所以 $y+1/y$ 或 $y-1/y$ 是整数。前者在 $(2,\sqrt5]$ 里，不是整数；后者在 $(0,1]$ 里，只有 $y=\varphi$ 时是整数。故 $h=g$，从而 $1,1/\varphi,\beta^{-r},\beta^{-r}/\varphi$（$1\le r<g$）在 $\mathbb{Q}$ 上线性无关。按 Weyl（1916）的均匀分布定理，$P_w$ 在 $[0,1)^{2g-1}$ 中均匀分布。只用 $t<T$ 的条件定义的 $G_T\supseteq G$ 由有限个多面体拼成，所以 $w\le N$ 中落进 $G_T$ 的至少有 $(|G|-o(1))N$ 个，$|G|$ 是 $G$ 的测度；而每个 $m\beta^t$ 至多落在一个 $(w-\sigma,w)$ 里，所以 $w\le N$ 中碰到某条 $t\ge T$ 级格界的至多 $N\sum_{t\ge T}\beta^{-t}$ 个。只要 $|G|>0$，取 $T$ 使这个和小于 $|G|/2$，就有正比例的 $w$ 合用。剩下只需证 $Z(s)$ 与 $E(s)$ 的测度都为正。

*$Z(s)$ 的测度为正。* 在 $\theta=\frac23$ 处，$\{(-1)^{k+1}2F_k/3\}$ 当 $4\mid k$ 时为 $0$，其余为 $\frac13$ 或 $\frac23$；$k=1$ 时是 $\frac23$，$k=2$ 时是 $\frac13$。取 $\delta=\min(\frac13-s/\varphi^2,\,0.009)$，$\theta=\frac23+u$，$0<u<\delta$。$k=1$ 时小数部分 $\frac23+u>s/\varphi$，$k=2$ 时 $\frac13-u>s/\varphi^2$。设 $k\ge3$ 且 $F_k\delta\le0.12$：$4\mid k$ 时小数部分是 $1-F_ku\ge0.88$，否则它离 $\frac13$ 或 $\frac23$ 不超过 $0.12$，都大于 $0.21>s\varphi^{-3}$，条件成立。设 $K$ 是使 $F_K\delta>0.12$ 的最小下标；因 $13\times0.009<0.12$，有 $K\ge8$。对 $k\ge K$，$u$ 走过 $(0,\delta)$ 时 $F_ku$ 走过长 $F_k\delta$ 的一段，至多碰到长 $s\varphi^{-k}$ 的禁区的 $F_k\delta+2$ 个整数平移，所以违背条件的 $u$ 的测度至多为 $(\delta+2/F_k)s\varphi^{-k}$。由 $\varphi^{k-2}\le F_k\le\varphi^{k-1}$ 得 $\varphi^{1-K}<\delta/0.12$，对 $k\ge K$ 求和，总和小于 $(1+2/0.12)\,s\varphi^{2-K}\delta<0.86\,\delta$。所以 $Z(s)$ 的测度大于 $0.14\,\delta$。

*$E(s)$ 的测度为正。* 取 $s<s'<\varphi^2/3$，$\theta\in Z(s')$，$0<\alpha<s'-s$，考虑点 $(A,\Psi)=(1-\alpha,\theta-\alpha/\varphi)$，$\Psi$ 按模 $1$ 计。$k=0$ 时小数部分为 $1-\alpha>s$。$k\ge1$ 时记 $f=\{(-1)^{k+1}F_k\theta\}$，小数部分等于 $\{f-\alpha\varphi^{-k}\}$：$f=0$ 时它是 $1-\alpha\varphi^{-k}>s\varphi^{-k}$，否则 $f\ge s'\varphi^{-k}$，它是 $f-\alpha\varphi^{-k}>s\varphi^{-k}$。所以该点属于 $E(s)$。映射 $(\alpha,\theta)\mapsto(A,\Psi)$ 是单射且保持面积，所以 $E(s)$ 的测度至少是 $(s'-s)$ 乘 $Z(s')$ 的测度，为正。结论得证。例如 $\beta=\sqrt\varphi$ 时，$w=6323053$ 左侧有一段长 $0.872677\ldots$ 的空当（计算机辅助的证明：两个不共用代码的程序，一个用区间算术，一个用整数算术，逐级判别）。

*$\lambda$ 的 $g$ 次方根。* 设 $g\ge2$，$\beta=\lambda^{1/g}$（这时 $S=\{g,3g\}$），常数仍是 $1$。差至少为一格时总能分开。反过来，只需证明：对每个 $0<\varepsilon<u^2$，都有整数 $n\ge1$，使 $(n+\varepsilon,n+1)$ 里没有点 $m\beta^t$（$m,t\ge1$）；然后取 $l$ 使 $\beta^l>n+1$，照 $\lambda$ 的情形取 $a$ 与 $b$。记 $v=1/\beta$，于是 $v^g=u$；写 $t=gk+r$，$0\le r<g$。因为 $\beta^t=\lambda^k\beta^r$，$(n,n+1)$ 里 $t\equiv r\pmod g$ 各级的格界，就是 $X$ 落在 $(nv^r,(n+1)v^r)$ 里的点乘以 $\beta^r$；$r\ge1$ 时，这个区间里的整数（$k=0$）也算在内。

*逐个剩余类。* 把上面对给定的 $\varepsilon$ 构造的集合 $G$ 记作 $G(\varepsilon)$。若 $(\{nu\},\{nu^2\})\in G(\varepsilon)$，则 $(n+\varepsilon,n+1)$ 里没有 $t\equiv0$ 各级的格界，这就是 $\lambda$ 的情形。对 $1\le r<g$，记 $p=\lfloor nv^r\rfloor$，$\tau=\{nv^r\}$。若 $(\{pu\},\{pu^2\})\in G(\varepsilon v^r)$ 且 $0<\tau<1-v^r$，则 $p\ge1$，并且 $(v^r(n+\varepsilon),v^r(n+1))=(p+\tau+\varepsilon v^r,\,p+\tau+v^r)$ 含于 $(p+\varepsilon v^r,p+1)$，那里没有 $X$ 的点；所以 $(n+\varepsilon,n+1)$ 里没有 $t\equiv r$ 各级的格界。因为 $nv^ru^k=pu^k+\tau u^k$，这个条件就是说 $Q_r=(\{nv^r\},\{nv^ru\},\{nv^ru^2\})$ 落在 $G(\varepsilon v^r)\times(0,1-v^r)$ 在映射 $(x,y,\tau)\mapsto(\tau,\,x+\tau u,\,y+\tau u^2)$（按模 $1$ 计）下的像 $E_r$ 里。这个映射是单射，且保持体积，所以 $E_r$ 的体积是 $G(\varepsilon v^r)$ 的面积的 $1-v^r$ 倍，为正。

*$\beta$ 的次数。* 设 $\beta$ 在 $\mathbb{Q}(\lambda)$ 上的次数为 $h\le g$。它的最小多项式的根都是 $z^g=\lambda$ 的根，绝对值都是 $\beta$，所以常数项的绝对值 $\beta^h$ 属于 $\mathbb{Q}(\lambda)$；记 $d=\gcd(h,g)$，则 $\eta=\beta^d$ 也属于 $\mathbb{Q}(\lambda)$。$\beta$ 是 $z^d-\eta$ 的根，故 $h\le d$，于是 $h=d$ 整除 $g$。假设 $h<g$，则 $\eta=\lambda^{h/g}$ 满足 $1<\eta\le\sqrt\lambda<1.25$。多项式 $z^3-z^2-1$ 在 $z=0$ 处取极大值，而这个值为负，所以它只有一个实根；$\lambda$ 的另两个共轭是复数，绝对值同为 $\lambda^{-1/2}<1$，$\eta$ 相应的两个像 $\eta',\eta''$ 的绝对值也小于 $1$。乘积 $(\eta-1)(\eta'-1)(\eta''-1)$ 是一个非零代数整数的范数，因而是非零整数，但它的绝对值小于 $4(\eta-1)<1$，矛盾。所以 $h=g$，$\beta$ 在 $\mathbb{Q}$ 上的次数是 $3g$。$v$ 的次数也就是 $3g$，$1,v,\dots,v^{3g-1}$ 在 $\mathbb{Q}$ 上线性无关。

*取出整数。* $P_n=(\{nu\},\{nu^2\},Q_1,\dots,Q_{g-1})$ 的各个坐标是 $nv^e$（$e=1,\dots,3g-1$，每个指数恰好出现一次）的小数部分，所以由 Weyl（1916）的均匀分布定理，点 $P_n$ 在 $[0,1)^{3g-1}$ 里均匀分布。设 $\mu>0$ 是 $G(\varepsilon)$ 的面积与各个 $E_r$ 的体积之积。把各个 $G$ 都换成相应的 $G_T$，得到由有限个多面体拼成的集合，体积至少为 $\mu$，所以在整数 $n\le N$ 中，至少有 $(\mu-o(1))N$ 个的 $P_n$ 落在其中；对这些 $n$，$(n+\varepsilon,n+1)$ 里没有 $t<gT$ 各级的格界。另一方面，每个 $m\beta^t$ 至多落在一格里，所以在整数 $n\le N$ 中，格内有某个 $t\ge gT$ 级格界的至多 $(N+1)\sum_{t\ge gT}v^t$ 个。取 $T$ 使这个和小于 $\mu/2$，则合适的 $n$ 占正比例，结论得证。例如 $\beta=\sqrt\lambda$ 时，格 $(1493441,1493442)$ 里有一段长 $0.999711\ldots$ 的空当没有被切开（计算机辅助的证明：两个不共享代码的程序，一个用精确分数，一个用整数运算，逐级判定）。

*塑性数尺度。* 设 $\rho>1$ 满足 $\rho^3=\rho+1$（$\rho=1.3247\ldots$），记 $u=1/\rho$，则 $u^2+u^3=1$；因为 $z^5+z-1=(z^2-z+1)(z^3+z^2-1)$，又有 $u+u^5=1$，所以 $\{2,3\}$ 与 $\{1,5\}$ 在这个尺度上都恰好细分。这里的常数也是 $1$。多项式 $f(z)=z^3+z^2-1$ 没有有理根，所以 $1,u,u^2$ 在 $\mathbb{Q}$ 上线性无关；$f$ 的另外两个根是共轭复数 $\alpha,\bar\alpha$，$\alpha=-\frac{1+u}{2}+is$，$s=0.7448\ldots$，且 $\lvert\alpha\rvert^2=1/u$。和 $\lambda$ 的情形一样放大，只需证明：对任何 $0<\varepsilon<\frac12$，有任意大的整数 $n$，使闭区间 $[n+\varepsilon,n+1-\varepsilon]$ 里没有 $X=\{m\rho^t: m\ge1,\ t\ge0\}$ 的点；这时取 $\rho^l>n+1$、$a=(n+\varepsilon)/\rho^l$ 与 $b=(n+1-\varepsilon)/\rho^l$，$\rho^l(b-a)=1-2\varepsilon$。这里不能像 $\lambda$ 那样只留一条格界：按 Rayleigh 的结论分别取 $x=u^2$ 与 $x=u$，每格 $(n,n+1)$ 都恰有一条第 $2$ 或第 $3$ 级的格界，也恰有一条第 $1$ 或第 $5$ 级的格界。要找的格里，格界都贴着两端，中间没有格界。

*各级的判别。* 写 $u^t=a_t+b_tu+c_tu^2$，$a_t,b_t,c_t$ 为整数；这对一切整数 $t$ 成立，因为 $u^{-1}=u+u^2$。由 $u^3=1-u^2$ 得 $(a_{t+1},b_{t+1},c_{t+1})=(c_t,\ a_t,\ b_t-c_t)$，所以 $b_{t+2}=c_t$。和 $\lambda$ 的情形一样，记 $x=\{nu\}$、$y=\{nu^2\}$、$\theta_t=\{b_tx+c_ty\}$，则 $t\ge1$ 时格 $(n,n+1)$ 内有 $\rho^t$ 的倍数当且仅当 $\theta_t>1-u^t$；这样的倍数至多一个，到 $n$ 的距离是 $\rho^t(1-\theta_t)$。记 $E=\{1,2,3,5,7,14,16\}$；$t\in E$ 时 $(b_t,c_t)$ 依次为 $(1,0)$、$(0,1)$、$(0,-1)$、$(-1,0)$、$(0,2)$、$(4,0)$、$(0,-7)$。

*引理：$t\ge0$ 时 $c_t=0$ 当且仅当 $t\in\{0,1,5,14\}$。* 于是 $b_t=0$ 当且仅当 $t\in\{0,2,3,7,16\}$（$b_0=0$，$b_1=1$，$b_t=c_{t-2}$），$E$ 正是 $t\ge1$ 中 $b_tc_t=0$ 的各级。证明与 $\lambda$ 的引理相同，只是把 $u^8$ 换成 $u^{13}=4-3u-3u^2=1+3w$，$w=1-u-u^2$。记 $d_{r,k}$ 为 $u^rw^k$ 中 $u^2$ 的系数，则 $c_{r+13s}=\sum_k\binom sk3^kd_{r,k}$，$c_{r+13s}\equiv c_r\pmod3$。$r=0,\dots,12$ 时 $c_r$ 依次为 $0,0,1,-1,1,0,-1,2,-2,1,1,-3,4$，被 $3$ 整除的只有 $r=0,1,5,11$。第 $11$ 类改用基点 $r=-2$：$u^{-2}=1+u$，$c_{-2}=0$。$r=0,5,-2$ 时 $d_{r,0}=0$，由 $w$、$u^5w=2-2u-u^2$ 与 $u^{-2}w=-u^2$ 得 $d_{r,1}=-1$，上面 $c_{r+8s}$ 的公式把 $8$ 换成 $13$ 后表明 $s\ge1$ 时 $c_{r+13s}\ne0$。$r=1$ 时 $uw=u-1$、$uw^2=-2+2u+u^2$、$uw^3=-4+3u+3u^2$，即 $d_{1,0}=d_{1,1}=0$、$d_{1,2}=1$、$d_{1,3}=3$，于是

$$
c_{1+13s}=\frac{9s(s-1)}{2}\Bigl[1+3(s-2)+\sum_{k\ge4}\frac{2\cdot3^{k-2}}{k(k-1)}\binom{s-2}{k-2}d_{1,k}\Bigr],
$$

按同样的理由，$s\ge2$ 时方括号不为零：这一类的零点只有 $t=1,14$。

*$P$ 的一角里的端点各级。* 取环面 $[0,1)^2$ 上的点 $P=(1-u,0)$，设 $0<\eta\le\frac1{30}$，记 $R_\eta$ 为满足 $-\eta<\xi,\zeta<0$ 的点 $(x,y)=(1-u+\xi,\,1+\zeta)$ 组成的一角。第 $1$ 级 $\theta_1=1-u+\xi<1-u$；第 $3$ 级 $\theta_3=\lvert\zeta\rvert<u^2=1-u^3$；第 $14$ 级 $\theta_{14}=1-u^{14}+4\xi$（用 $c_{14}=0$）；第 $16$ 级 $\theta_{16}=7\lvert\zeta\rvert<1-u^{16}$：这四级在格内都没有格界。第 $2$、$7$ 级的 $\theta$ 是 $1-\lvert\zeta\rvert$ 与 $1-2\lvert\zeta\rvert$，各有一条格界，离 $n$ 为 $\rho^2\lvert\zeta\rvert$ 与 $2\rho^7\lvert\zeta\rvert$；第 $5$ 级 $\theta_5=u+\lvert\xi\rvert$，有一条格界，离 $n+1$ 为 $\rho^5\lvert\xi\rvert$（用 $1-u=u^5$）。所以只要别的各级都没有格界，格里最长的空当就是 $1-2\rho^7\lvert\zeta\rvert-\rho^5\lvert\xi\rvert$。

*其余各级碰不到 $P$。* 设 $t\ge1$，$t\notin E$。在 $P$ 处 $\theta_t=\{-b_tu\}=1-\{b_tu\}$，它落在闭区间 $[1-u^t,1]$ 里，当且仅当 $\{b_tu\}\le u^t$。$b_tu$ 是无理数，$\{b_tu\}=u^t$ 又会使 $c_t=0$，所以只需排除 $\gamma_1=b_tu-m\in(0,u^t)$，$m$ 为整数。$t\le5$ 时只剩 $t=4$，这时 $b_4=1$、$u>u^4$。设 $t\ge6$，则 $\gamma_2=u^t-\gamma_1=a_t+m+c_tu^2$ 也在 $(0,u^t)$ 中。把 $u$ 换成 $\alpha$，记 $\gamma_1,\gamma_2$ 的像为 $X,Y$，则 $X+Y=\alpha^t$；$\gamma_1,\gamma_2$ 的范数是 $\gamma_1\lvert X\rvert^2$ 与 $\gamma_2\lvert Y\rvert^2$，都是正整数，所以

$$
u^t=\gamma_1+\gamma_2\ge\frac{1}{\min(\lvert X\rvert,\lvert Y\rvert)^2}.
$$

另一方面，$c_t=\sum_r r^t/f'(r)$，$r$ 取 $f$ 的三个根，所以 $b_t=Au^t+B\alpha^t+\bar B\bar\alpha^t$，$A=1/(u^3(3u+2))$，$B=1/(\alpha^3(3\alpha+2))$。记 $v=\alpha-u$，则 $X=b_tv+\gamma_1$，

$$
\frac{X}{\alpha^t}=vB+v\bar B\Bigl(\frac{\bar\alpha}{\alpha}\Bigr)^t+e,\qquad \lvert e\rvert\le\frac{\lvert v\rvert Au^t+\gamma_1}{\lvert\alpha\rvert^t}<(\lvert v\rvert A+1)\,u^{3t/2}\le(\lvert v\rvert A+1)\,u^9<0.1575 .
$$

由 $f'(\alpha)=v(\alpha-\bar\alpha)$ 得 $vB=1/(2is\alpha^2)$，它的实部恰为 $\frac12$。记 $vB=\frac12-i\kappa$，$\kappa=0.0822\ldots$，$R=\lvert vB\rvert=u/(2s)=0.5067\ldots$，则 $R^2=\frac14+\kappa^2$。所以 $vB+v\bar B(\bar\alpha/\alpha)^t$ 落在以 $vB$ 为心、过 $0$ 与 $1$ 的圆上，而这个圆上每一点 $z$ 都满足 $\min(\lvert z\rvert,\lvert1-z\rvert)\le\sqrt{2R(R+\kappa)}=0.7726\ldots$。又 $Y/\alpha^t=1-X/\alpha^t$，于是 $\min(\lvert X\rvert,\lvert Y\rvert)<0.931\,\lvert\alpha\rvert^t$，代入上式得 $u^t>u^t/0.931^2$，矛盾。因此 $\theta_t(P)$ 到 $[1-u^t,1]$ 有正距离 $d_t$。记 $\lVert\cdot\rVert$ 为到最近整数的距离，取 $m=\lfloor b_tu\rfloor$，则 $1-\{b_tu\}\ge\lVert b_tu\rVert$，而 $\{b_tu\}-u^t=-(a_t+m+c_tu^2)$ 是 $c_tu^2$ 到整数 $-(a_t+m)$ 的距离，所以 $d_t\ge\min(\lVert b_tu\rVert,\lVert c_tu^2\rVert)$。

*$P$ 附近的好点。* 由 Roth（1955）的定理，三次无理数 $u$ 与 $u^2$ 各只有有限个有理逼近 $p/q$ 与它相差不到 $q^{-5/2}$，所以有常数 $c_*>0$，使一切整数 $q\ne0$ 有 $\lVert qu\rVert\ge c_*\lvert q\rvert^{-3/2}$ 与 $\lVert qu^2\rVert\ge c_*\lvert q\rvert^{-3/2}$，从而 $d_t\ge c_*M_t^{-3/2}$，$M_t=\max(\lvert b_t\rvert,\lvert c_t\rvert)$。由通项公式，$M_t\le C_b\lvert\alpha\rvert^t$，$C_b=(A+2\lvert B\rvert)/u=1.4703\ldots$。在 $R_\eta$ 里，$\theta_t$ 与 $\theta_t(P)$ 模 $1$ 相差不到 $(\lvert b_t\rvert+\lvert c_t\rvert)\eta\le2M_t\eta$；所以 $t\notin E$ 的这一级要在 $R_\eta$ 的某点有格界，须 $2M_t\eta>d_t\ge c_*M_t^{-3/2}$，这只在 $t>t_\eta$ 时可能，而 $\eta\to0$ 时 $t_\eta\to\infty$。记 $H_t$ 为 $R_\eta$ 中 $\theta_t>1-u^t$ 的点。固定 $\zeta$，长为 $\eta$ 的区间里使 $\theta_t>1-u^t$ 的 $\xi$ 组成的集合长度至多为 $u^t(\lvert b_t\rvert\eta+1)/\lvert b_t\rvert$，因为 $b_t\xi$ 走过长为 $\lvert b_t\rvert\eta$ 的区间，它与以 $1$ 为周期重复、每段长 $u^t$ 的窗口相交的长度至多为 $u^t(\lvert b_t\rvert\eta+1)$。对 $\zeta$ 积分，再交换两个坐标的角色，得 $\lvert H_t\rvert\le\eta^2u^t+\eta u^t/M_t$。由 $1/(M_t\eta)<2M_t^{3/2}/c_*$ 与 $u^t\lvert\alpha\rvert^{3t/2}=u^{t/4}$，

$$
\frac{1}{\eta^2}\sum_{t>t_\eta,\ t\notin E}\lvert H_t\rvert\le\Bigl(1+\frac{2C_b^{3/2}}{c_*}\Bigr)\sum_{t>t_\eta}u^{t/4},
$$

右边随 $\eta\to0$ 趋于 $0$。所以 $\eta$ 足够小时，$R_\eta$ 中不属于任何 $H_t$ 的点集 $G$ 的面积至少为 $\eta^2/2$。Roth 的定理不给出 $c_*$ 的值，所以这个证明也不给出 $\eta$ 该取多小。

*取出整数。* 再取 $\eta\le\varepsilon/(2\rho^7)$。和 $\lambda$ 的情形一样，只用 $t<T$ 各级定义的 $G_T\supseteq G$ 由有限个多边形拼成，由 Weyl（1916）的定理，$n\le N$ 中点 $(x,y)$ 落进 $G_T$ 的至少有 $(\eta^2/2-o(1))N$ 个，而格内有某条 $t\ge T$ 级格界的至多 $(N+1)u^T/(1-u)$ 个。取 $T>16$ 使 $u^T/(1-u)<\eta^2/4$，则有正比例的整数 $n$，格内没有 $t\notin E$ 各级的格界，而 $E$ 中各级只在 $n+\rho^2\lvert\zeta\rvert$、$n+2\rho^7\lvert\zeta\rvert$（都小于 $n+\varepsilon$）与 $n+1-\rho^5\lvert\xi\rvert$（大于 $n+1-\varepsilon$）处切开这一格。对这些 $n$，$[n+\varepsilon,n+1-\varepsilon]$ 里没有 $X$ 的点，结论得证。例如格 $(3567740,3567741)$ 与 $(675298253,675298254)$ 都在这一角里，格内都只有第 $2$、$7$、$5$ 级的三条格界，最长的空当分别是 $0.996612\ldots$ 与 $0.999901\ldots$，都等于 $1-2\rho^7\lvert\zeta\rvert-\rho^5\lvert\xi\rvert$（计算机辅助的证明：两个不共用代码的程序逐级精确判别）。

*$\rho$ 的 $g$ 次方根。* 设 $g\ge2$，$\beta=\rho^{1/g}$（这时 $S=\{2g,3g\}$ 或 $\{g,5g\}$），常数也是 $1$。证明照上面 $\lambda$ 的 $g$ 次方根的论证，把 $\lambda$ 换成 $\rho$，另改三处。第一，对 $0<\varepsilon<\frac12$ 改用闭区间 $[n+\varepsilon,n+1-\varepsilon]$，$G(\varepsilon)$ 换成上面对 $\rho$ 构造的集合 $G$（它随 $\varepsilon$ 而定），$G_T$ 也照上面取 $T>16$。第二，对 $1\le r<g$，条件换成 $(\{pu\},\{pu^2\})\in G(\varepsilon v^r)$ 且 $0<\tau<1-v^r$：这时 $[v^r(n+\varepsilon),v^r(n+1-\varepsilon)]=[p+\tau+\varepsilon v^r,\,p+\tau+v^r-\varepsilon v^r]$ 含于 $[p+\varepsilon v^r,\,p+1-\varepsilon v^r]$，那里没有 $X$ 的点。第三，算 $\beta$ 的次数时，$\rho$ 的另两个共轭是 $1/\alpha$ 与 $1/\bar\alpha$，由 $\lvert\alpha\rvert^2=1/u$，绝对值都是 $\rho^{-1/2}<1$，又 $1<\eta\le\sqrt\rho<1.16$，同样得到矛盾，所以 $\beta$ 在 $\mathbb{Q}$ 上的次数是 $3g$。

*其余尺度。* 其余能恰好细分的尺度，常数是多少未定。

文献：Rayleigh, J. W. S. 1894. *The Theory of Sound*. 2nd ed. Vol. 1. London: Macmillan, §92a, p. 123. Beatty, S. 1926. “Problem 3173.” *American Mathematical Monthly* 33 (3): 159. [doi:10.2307/2300153](https://doi.org/10.2307/2300153). OEIS Foundation. “A020956.” *The On-Line Encyclopedia of Integer Sequences*. [oeis.org/A020956](https://oeis.org/A020956). Weyl, H. 1916. “Über die Gleichverteilung von Zahlen mod. Eins.” *Mathematische Annalen* 77 (3): 313–352. [doi:10.1007/BF01475864](https://doi.org/10.1007/BF01475864). Roth, K. F. 1955. “Rational Approximations to Algebraic Numbers.” *Mathematika* 2 (1): 1–20. [doi:10.1112/S0025579300000644](https://doi.org/10.1112/S0025579300000644).

## H.11 旋转不变扩散的自主投影与平衡律分类 {#sec-appendix-h-autonomous-projection}

本节证明[§39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-projected-diffusion-memory)中的分类：只看旋转不变扩散的一部分坐标，这些坐标何时能自行预测未来（手工推导）。

**设定。** 取整数 $1\le k<d$，$Px=(x_1,\dots,x_k)$，$r=|x|$，扩散的生成元为

$$
Lf=c(r)\,x\cdot\nabla f+\tfrac12\sum_{i,j}\bigl[a(r)\delta_{ij}+b(r)x_ix_j\bigr]\partial_i\partial_jf .
$$

漂移 $c(r)x$ 与协方差 $\Sigma=a(r)I+b(r)xx^{\mathsf T}$ 在 $\mathbb R^d$ 上连续，$\Sigma$ 处处正定。设 $X$ 是以 $\pi$ 为平衡律的时齐平稳马尔可夫过程，路径连续，且对每个 $\varphi\in C_c^\infty(\mathbb R^d)$，$\varphi(X_t)-\varphi(X_0)-\int_0^tL\varphi(X_s)\,ds$ 是鞅。设 $\pi$ 旋转不变，或有几乎处处为正的密度。记 $T_tg(x)=\mathbb E[g(X_t)\mid X_0=x]$。要证下面两条等价：

1. 对一切 $t>0$ 与有界可测的 $g$，$T_t(g\circ P)$ 几乎处处只依赖 $Px$；
2. 存在常数 $a_0>0$、$b_0\ge0$、$2c_0<b_0$，使 $a(r)=a_0$ 对 $r\ge0$ 成立，且 $b(r)=b_0$、$c(r)=c_0$ 对 $r>0$ 成立。原点的 $b(0),c(0)$ 可任取：在 $x=0$ 时它们所乘的 $xx^{\mathsf T}$ 与 $x$ 都为零，因此不影响生成元。下文采用常数代表元，记为 $a=a_0$、$b=b_0$、$c=c_0$。并且 $\pi$ 在 $b=0$ 时是高斯律 $N(0,\sigma^2I)$，$\sigma^2=a/(-2c)$，在 $b>0$ 时是密度正比于 $(a+br^2)^{-(n+d)/2}$ 的 Student 律，自由度 $n=1-2c/b$。

满足 2 中不等式的每组常数代表元都出现，条件 2 又不含 $k$，所以一个投影自主演化，每个秩的正交投影便都自主演化。$X$ 可逆时，第 1 条还等价于 $PX$ 在自身历史下是马尔可夫过程，这由 [@rem-ch39-projected-diffusion-memory] 的三时刻恒等式得到。

**径向律。** 先设 $\pi$ 旋转不变，记 $m$ 为 $|x|$ 在 $(0,\infty)$ 上的分布，$A=a+br^2$，$\beta=cr+(d-1)a/(2r)$。对径向的 $\varphi$ 有 $L\varphi=\tfrac12A\varphi''+\beta\varphi'$。平稳性 $\int L\varphi\,d\pi=0$ 在分布意义下给出 $\tfrac12(Am)'-\beta m=C_0$，$C_0$ 为常数。于是 $Am$ 局部有界变差，$m$ 有局部有界的密度，$v=Am$ 局部利普希茨。取在原点附近恒为一的径向 $\varphi\in C_c^\infty(\mathbb R^d)$，得 $C_0=0$。所以 $v'=(2\beta/A)v$，$v$ 或恒为零，或处处为正。恒为零时 $\pi$ 集中于原点，而 $\int L\varphi\,d\pi=\tfrac12\Sigma(0):\nabla^2\varphi(0)$ 不恒为零，矛盾。故 $\pi$ 在原点以外有处处为正的密度 $p$，$v$ 正比于 $Ar^{d-1}p$。在 $\pi$ 的两种假设下，$\pi$ 零测集都是勒贝格零测集。

**由第 1 条到常系数代表元。** 对 $\pi$ 几乎每个起点 $x$，条件律 $\mathbb P_x$ 下上述过程对所有 $\varphi$ 同时是鞅，因为可取一族可数稠密的 $\varphi$。令 $\tau$ 为首次离 $x$ 达单位距离的时刻。取在该单位球上等于 $|w-x|^2$ 与 $|w-x|^4$ 的测试函数，球上有 $L|w-x|^2\le C$、$L|w-x|^4\le C|w-x|^2$，所以

$$
\mathbb E_x|X_{t\wedge\tau}-x|^2\le Ct,\qquad
\mathbb P_x(\tau\le t)\le\mathbb E_x|X_{t\wedge\tau}-x|^4\le\tfrac12C^2t^2 .
$$

设 $f\in C_c^\infty(\mathbb R^k)$，$F=f\circ P$，$\widetilde F\in C_c^\infty(\mathbb R^d)$ 在该球上等于 $F$。两者沿路径只在 $\tau\le t$ 时可能不同，故 $T_tF(x)-F(x)-\mathbb E_x\int_0^tL\widetilde F(X_s)\,ds=O(t^2)$，除以 $t$ 并令 $t\to0$ 得极限 $LF(x)$。沿 $t=1/j$ 取极限，第 1 条使 $LF$ 几乎处处只依赖 $y=Px$。

令 $f$ 在 $|y|<1$ 上依次等于 $y_1$ 与 $y_1^2$。前者给出 $c(r)y_1$，后者减去 $2c(r)y_1^2$ 后给出 $a(r)+b(r)y_1^2$，两者在 $|y|<1$ 时几乎处处只依赖 $y$。由富比尼定理，对几乎每个 $y$，隐藏坐标改变时 $r$ 取遍 $(|y|,\infty)$ 的几乎所有值，这里用到 $k<d$。取 $y_1\ne0$ 且 $y\to0$，知 $c$ 在正半径上为常数。取 $y_1^2$ 不同的两个 $y$ 相减，知 $b$ 在 $r$ 大于两者长度时为常数，$a$ 随之为常数，再令两点都趋于零。这些几乎处处的等式可延拓到所有 $r>0$：因为 $d\ge2$，取 $x=re_1$，有 $a(r)=\Sigma_{22}(re_1)$、$b(r)=(\Sigma_{11}(re_1)-\Sigma_{22}(re_1))/r^2$ 及 $c(r)=(c(r)x)_1/r$，由场的连续性假设，它们在 $r>0$ 时连续。$\Sigma_{22}$ 在原点连续给出 $a(0)=a_0$。当 $x=0$ 时，$b(0)xx^{\mathsf T}$ 与 $c(0)x$ 均为零，所以两值不受约束。取其常数代表元便在全空间得到完全相同的 $L$。正定性给出 $a_0>0$、$b_0\ge0$。这一步对 $k=1$ 同样有效。

**原点边界反例（手工推导）。** 令所有半径的 $a(r)=1$，$r>0$ 时 $b(r)=0$、$c(r)=-1$，但令 $b(0)=7$、$c(0)=5$。有效协方差处处为 $I$，有效漂移处处为 $-x$，原点也不例外。这与采用常数代表元的 Ornstein–Uhlenbeck 扩散有相同的生成元，其平稳高斯律为 $N(0,\tfrac12 I)$，坐标投影也自主演化，如下文线性方程所示。此例的原始标量函数 $b,c$ 并非常数。这个边界区别涉及系数的可辨识性，并不构成对整个扩散分类已形式化验证的新主张。

**解出平衡律。** 仍设 $\pi$ 旋转不变。采用常数代表元时，$v'=(2\beta/A)v$ 化为 $(a+br^2)p'=(2c-(d+1)b)\,r\,p$，解正比于 $e^{cr^2/a}$（$b=0$）或 $(a+br^2)^{-(n+d)/2}$（$b>0$，$n=1-2c/b$）。前者可积当且仅当 $c<0$，后者可积当且仅当 $n>0$，合起来就是 $2c<b$。同一方程说明概率流 $cxp-\tfrac12\operatorname{div}(\Sigma p)$ 处处为零，分部积分得 $\int L\varphi\,p\,dx=0$。若 $\pi$ 在原点另有质量 $m_0$，则 $\tfrac12m_0\,\Sigma(0):\nabla^2\varphi(0)=0$ 对一切 $\varphi$ 成立，故 $m_0=0$。

**线性方程。** 设 $a>0$、$b\ge0$、$2c<b$ 为常数，取 Itô 方程 $dX=cX\,dt+\sqrt a\,dW+\sqrt b\,X\,dB$，$B$ 是独立于 $W$ 的一维布朗运动。它的生成元是 $L$，解为

$$
X_t=E_tx+M_t,\qquad E_t=e^{(c-b/2)t+\sqrt b\,B_t},\qquad M_t=\sqrt a\int_0^t\frac{E_t}{E_s}\,dW_s .
$$

给定 $B$ 时，$M_t$ 是协方差为 $a\int_0^t(E_t/E_s)^2ds\,I$ 的高斯向量，其中的积分与 $V_t=\int_0^tE_u^2du$ 同分布。因 $t^{-1}\log E_t\to c-b/2<0$，有 $E_t\to0$、$V_\infty<\infty$，所以从任意起点出发，$X_t$ 依分布收敛到 $\sqrt{aV_\infty}\,G$ 的律 $\nu$，$G$ 是独立的标准高斯向量。$\nu$ 旋转不变，且对该方程的半群 $S_t\varphi(x)=\mathbb E\,\varphi(E_tx+M_t)$ 不变，而 Itô 公式给出 $S_t\varphi-\varphi=\int_0^tS_sL\varphi\,ds$（$\varphi\in C_c^\infty$），对 $\nu$ 积分得 $\int L\varphi\,d\nu=0$，所以由上一段它就是第 2 条中的律。投影 $PX$ 满足同形的 $k$ 维方程，$S_t(g\circ P)(x)=\mathbb E\,g(E_tPx+PM_t)$ 只依赖 $Px$。

**采用常系数代表元时过程唯一。** 设 $\varphi\in C_c^\infty(\mathbb R^d)$ 的支撑在 $|x|\le K$ 内，$u_t=S_t\varphi$。在期望内求导，$\nabla u_t=\mathbb E[E_t\nabla\varphi(X_t)]$，二阶导数类似。$E_t$ 的各阶矩有限，而在 $\varphi(X_t)\ne0$ 处 $|E_tx|\le K+|M_t|$，所以 $u_t$、$\nabla u_t$、$\nabla^2u_t$、$x\cdot\nabla u_t$ 与 $\sum x_ix_j\partial_i\partial_ju_t$ 对 $x$ 有界，对有限时段内的 $t$ 一致；对 $u_t$ 用 Itô 公式，并注意 $S_hu_t=u_{t+h}$，得 $\partial_tu_t=Lu_t$。取截断 $\chi_R(x)=\chi(|x|/R)$，$\chi$ 光滑，在 $[0,1]$ 上为一、在 $2$ 以外为零，则 $L(u_t\chi_R)-\chi_RLu_t$ 对 $R$ 一致有界，且在 $|x|<R$ 上为零。

由此得两个结论。其一，对以 $L$ 为生成元的鞅问题的任一从 $x$ 出发的解，$\mathbb E_x[u_{t-s}(X_s)]$ 对 $s\in[0,t]$ 的导数是 $\mathbb E_x[(\partial_su_{t-s}+Lu_{t-s})(X_s)]=0$，所以 $\mathbb E_x\varphi(X_t)=S_t\varphi(x)$，即 $T_t=S_t$。第 2 条因而推出第 1 条。其二，对任一平稳概率 $\pi$，令 $R\to\infty$ 得 $\int Lu_t\,d\pi=0$，故 $\int S_t\varphi\,d\pi$ 与 $t$ 无关，再令 $t\to\infty$ 得 $\int\varphi\,d\pi=\int\varphi\,d\nu$，平稳律唯一。

以 $\nu$ 为平衡律的这个过程还是可逆的，所以满足 §39.2 的全部条件。概率流为零，故光滑的 $g,h$ 中只要有一个具紧支撑，就有 $\int g\,Lh\,d\nu=-\tfrac12\int\nabla g\cdot\Sigma\nabla h\,d\nu$。取 $\varphi,\psi\in C_c^\infty(\mathbb R^d)$，$0\le s\le t$，记 $u=S_s\varphi$、$w=S_{t-s}\psi$，则 $\int(w\,Lu-u\,Lw)\chi_R\,d\nu=-\tfrac12\int(w\,\Sigma\nabla u-u\,\Sigma\nabla w)\cdot\nabla\chi_R\,d\nu$。由上面的有界性，右端不超过 $\nu(|x|>R)$ 的常数倍，随 $R\to\infty$ 趋于零。于是 $\int S_s\varphi\,S_{t-s}\psi\,d\nu$ 不依赖 $s$，比较 $s=0$ 与 $s=t$ 得 $\int\varphi\,S_t\psi\,d\nu=\int\psi\,S_t\varphi\,d\nu$。

最后处理 $\pi$ 只有几乎处处为正的密度、未假设旋转不变的情形。上文已得到常系数代表元，$L$ 与旋转对易，$\pi$ 对正交群的平均仍平稳且旋转不变，由此得 $2c<b$，再由平稳律唯一得 $\pi=\nu$。证毕。

**矩。** Student 律的单个坐标在无穷远处的密度与 $|y|^{-n-1}$ 同阶，$q$ 阶绝对矩有限当且仅当 $q<n$。所以一个坐标的各阶矩都有限时，$b=0$，平衡律是高斯律。$n>4$ 时，$\mu_4/\mu_2^2=3(n-2)/(n-4)>3$。
