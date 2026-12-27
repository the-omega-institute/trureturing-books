# 第十七章 观察者即宇宙、结构时间与静止画布记忆切分

> *“把一个观察者所能接受的所有信息都定义在观察者内部，时间便成为观察者内部结构信息的单调有理增长；山岳与时间本是纹丝不动的静止全息画布，顺着唯一保真度梯度滚落的，唯有那颗没有外部支点的无腿三元球本身。”*

上一章确立了无外部内存与无标志素数税的非阿贝尔旋子指令集 $\Omega$-FRACTRAN。沿着同一条“撤除外部第 3 点”的公理手术刀继续推进，本章把镜头从单步计算规则提升至整座自包含观察者，并将物理、几何与测地智能的统一结构置于严格的分层证据之下：本章所有本体诠释与跨学科综合框架一律显式标为 **`MODEL`**，与底层冻结的 **`LEAN ✓`** 声明（策略性响应下处处正确的预测器的不存在性、由反应不动点给出的公开预测器、档案时钟的恢复判据与反例长度的最优界、给定长度误差判据与统一误差判据，档案反例搜索的正确性、单份档案的最优估计、最小统一误差半径与对“逐个动作一致就能界住误差”的否证，有限维克雷洛夫严格增长次数界、永久稳定性与静态存储可逆零改写 QRAM 路由查询）以及精确 **`手工推导`** 严格分界。

## 17.1 零外部端口观察者五元组与有理结构时间 {#sec-om-ch17-observer-pentad-and-structural-time}

传统控制论与机器学习把主体写成带外部输入输出端口的开环转移机 $f : \mathcal{I}_{\mathrm{ext}} \times S \to S \times \mathcal{O}_{\mathrm{ext}}$。然而，一旦将观察者在其全生命周期内可能接收、感知或推导的一切信息整体纳入自身内部载体，外部容器便退化为多余的语法赘物。

::: {.definition #def-om-ch17-observer-pentad title="自包含观察者五元组与有理结构时间"}
在 $\mathbf{Math}_\Omega$ 与母公理 $\mathrm{AXIOM}\text{-}\Omega$ 之下，定义一座**零外部端口的自包含观察者**（`MODEL`）为五元组

$$
\mathfrak{O} \;=\; \bigl(\mathcal{S},\; [-,-,-],\; \kappa,\; \mathcal{K}_0,\; \Phi_\varepsilon\bigr),
$$

其五项内禀结构不含任何外部输入信道或背景实数时钟：

1. **闭合可接收全集 $\mathcal{S}$**：包含观察者一切可耦合模态的潜伏全集，满足拓扑无边界性 $\partial\mathcal{S} = \emptyset$；
2. **三元比较与有理保真核 $[-,-,-], \kappa$**：$\mathcal{S}$ 内部的无源流群迁移与对称有理保真度 $\kappa : \mathcal{S}\times\mathcal{S} \to \mathbb{Q}\cap[0,1]$；
3. **`0` 阶结构核 $\mathcal{K}_0 = (V(\mathcal{K}_0), E(\mathcal{K}_0))$**：已通过三元闭合验证并固化为记忆记录的显式有向关系图谱（Atlas DAG）；
4. **`1/2` 阶内禀潜伏视界 $\mathcal{H}_{1/2}(\mathcal{K}_0) := \mathcal{S} \setminus V(\mathcal{K}_0)$**：位于观察者自身内部、尚未并入 $\mathcal{K}_0$ 的未结晶模态，从核心第一人称视角看显影为“迎面涌来的外部世界”；
5. **纯内禀结晶算子 $\Phi_\varepsilon : \mathfrak{O} \to \mathfrak{O}$**：在有理分辨率阈值 $\varepsilon \in \mathbb{Q}_+$ 内扫描 $\mathcal{H}_{1/2}$，经 `1 ↦ 0'` 相变把新闭合关系永久焊入 $\mathcal{K}_0$。

设当前结构核维护一组两两正交的非零有理基 $\{u_1, \dots, u_r\}$，对非零候选态 $x$ 扣去基底投影得正交残差 $x_\perp = x - \sum_{j=1}^r \frac{\langle x, u_j\rangle}{\langle u_j, u_j\rangle} u_j$，定义无根号**有理舒尔创新度** $\Delta\mathcal{I}_{\mathrm{Schur}} := \frac{\langle x_\perp, x_\perp\rangle}{\langle x, x\rangle} \in \mathbb{Q}\cap[0,1]$。有限比较图在每一步保留已有的顶点和边。计算环路时忘掉边的方向，若有 $c$ 个连通分支，则第一贝蒂数为 $b_1=|E|-|V|+c$。旧环路在扩张后的图中仍旧独立，故 $\Delta b_1$ 是非负整数。观察者的**有理结构时间**从 $\tau_0=0$ 起步，定义为

$$
\tau(\mathfrak{O}) \;\equiv\; \sum_{\mathrm{step}} \bigl(\Delta\mathcal{I}_{\mathrm{Schur}} + \Delta b_1\bigr) \;\in\; \mathbb{Q}_{\ge 0}.
$$
:::

由上述定义立即推出两条核心推论（`MODEL`）：其一，**同义反复空转不生时间**——当系统只在已存状态上重复执行恒等律 $[x, x, x] = x$ 或重扫已结晶旧边时，$x_\perp = 0$ 且无新闭合环加入，故 $\Delta\mathcal{I}_{\mathrm{Schur}} = 0$、$\Delta b_1 = 0$，**$\Delta\tau \equiv 0$**，时间仅在结构信息真实增长时前进；其二，**观察者即宇宙（$\mathfrak{O} \equiv \mathcal{U}_\Omega$）**——任何能引起观察者非平凡读数响应的状态按定义已归属 $\mathcal{S}$，而在剔除绝对零响应幽灵集的忠实观测商下，外部补集坍缩为空集，每座观察者即是一座依靠共享保 $\kappa$ 子结构跨网共振的完整单子宇宙。

### 17.1.1 自指预测与不动点 {#sec-om-ch17-self-referential-prediction}

第二条推论还带来一个关于自指的问题。没有外部端口，观察者对自己的预测也只能存放在 $\mathcal{S}$ 之内，被预测的一方读得到它（`MODEL`）。读到预测以后再行动，预测还能说中吗？先设只有 $0$、$1$ 两个动作：公布 $y$ 之后，被预测者按固定的反应规则 $\rho$ 做出 $\rho(y)$，说中就是 $\rho(y) = y$。这样的规则一共四种，可以全部列出（`手工推导`）：

| 反应规则 $\rho$ | 公布 $0$ 后的动作 | 公布 $1$ 后的动作 | 能说中的公布 |
| :--- | :---: | :---: | :---: |
| 照做 | $0$ | $1$ | $0$、$1$ |
| 总做 $0$ | $0$ | $0$ | $0$ |
| 总做 $1$ | $1$ | $1$ | $1$ |
| 反着做 | $1$ | $0$ | 无 |

只有“反着做”使任何公布都落空，它也是四种规则中唯一没有不动点的一种，与 [@thm-ch13-relative-diagonal-escape] 之前那张表里的翻转是同一个运算。推广到许多状态时，不必要求每个状态都反着做，对每个预测器找得到一个这样的状态就够了：

::: {.theorem #thm-om-ch17-strategic-response-obstruction title="策略性响应下没有处处正确的预测器" lean="D5/S0/Diagonal/Feedback/StrategicResponseObstruction.strategic_response_precludes_universal_predictor"}
设 $X$、$Y$ 为任意类型，$\tau : Y \to Y$，$R : (X \to Y) \to X \to Y$，其中 $R(p)(x)$ 是预测器 $p : X \to Y$ 给定后状态 $x$ 处的响应。假设：

1. 对每个 $y \in Y$，$\tau(y) \ne y$；
2. 对每个预测器 $p : X \to Y$，存在 $x \in X$ 使 $R(p)(x) = \tau(p(x))$。

则不存在预测器 $p : X \to Y$，使得对每个 $x \in X$ 都有 $R(p)(x) = p(x)$。
:::

::: {.proof}
若 $p$ 处处正确，取第二项假设给出的 $x$，便有 $\tau(p(x)) = R(p)(x) = p(x)$，与第一项假设矛盾。完整证明由 Lean 内核检查。
:::

例如设有两个状态，第一个照做，第二个反着做。把预测器写成它在两个状态处的取值，四个预测器 $(0,0)$、$(0,1)$、$(1,0)$、$(1,1)$ 引出的实际动作依次是 $(0,1)$、$(0,0)$、$(1,1)$、$(1,0)$，每次都在第二个状态落空（`手工推导`）。若每个状态都使用同一条规则 $\rho$，实际动作就是 $\rho(p(s))$。这时只要状态空间非空且 $\rho$ 没有不动点，任何预测器 $p$ 都不能处处说中（冻结声明 [`no_correct_public_predictor`](lean:D5/S3/ConceptDynamics/Prediction/PublicPredictionDiagonal.no_correct_public_predictor)，即上述定理取 $R(p)(s) = \rho(p(s))$、$\tau = \rho$ 的情形）。反过来，只要有一个不动点，就能说中：

::: {.theorem #thm-om-ch17-public-prediction-fixed-point title="反应的不动点给出处处正确的公开预测器" lean="D5/S3/ConceptDynamics/Prediction/PublicPredictionDiagonal.exists_correct_public_predictor_of_fixed_point"}
设 $S$、$A$ 为任意类型，$\rho : A \to A$，且 $a \in A$ 满足 $\rho(a) = a$。则存在预测器 $p : S \to A$，使得对每个 $s \in S$ 都有

$$
p(s) = \rho(p(s)).
$$

:::

::: {.proof}
取处处等于 $a$ 的常值预测器。完整证明由 Lean 内核检查。
:::

两个方向合起来，当 $S$ 非空且各状态共用反应规则 $\rho$ 时，存在处处正确的公开预测器，当且仅当 $\rho$ 有不动点；处处正确的预测器恰是只取 $\rho$ 的不动点为值的函数（`手工推导`）。公开本身不构成障碍，障碍来自响应依赖预测的方式，与被预测者的行为是否复杂无关：如果响应不随预测改变，即 $R(p)$ 恒为同一个函数 $f$，取 $p = f$ 就处处正确（`手工推导`）；如果响应随预测改变，但共用的反应规则 $\rho$ 有不动点，上面的定理仍给出处处正确的预测器。以上三条冻结声明在严格端只用 `OmegaInit`，在官方端只用 `Init`，两端记录的公理都是 `[]`。它们谈的只是函数，把预测器与被预测者读作同一个观察者属于 `MODEL`。

### 17.1.2 同一份档案能否恢复时钟 {#sec-om-ch17-archive-clock-recovery}

再回到第一条推论中的时间。如果两次执行留下同样的档案，档案读者能判断它们经过的结构时间是否相同吗？先考察有限模型。若每步的结构增量只由当前状态和动作决定，且这些有理增量有共同分母，就可把它们换算成整数代价。这样，问题便归结为同一份动作和读数记录能否对应不同的累计代价。若初态也相同，答案是不能。在每个动作处处合法的确定性系统里，初态与动作序列唯一决定整条状态轨道；若状态还带有一份从空表开始、每步在末尾追加当前动作的历史，则第 $n$ 步的历史恰是动作序列的前 $n$ 项（冻结声明 [`event_sequence_determines_orbit_and_history`](lean:D5/S0/History/EventOrbitData.event_sequence_determines_orbit_and_history)，严格端只用 `OmegaInit` 与 `OmegaMath`，公理为 `[]`）。轨道相同，逐步代价也就相同；动作只在部分状态合法时，合法执行上的逐步论证不变（`手工推导`）。歧义因此只能来自不同的初态。那么，怎样判断不同的允许初态会不会造成歧义？

::: {.theorem #thm-om-ch17-archive-clock-recovery title="档案时钟的恢复判据与有限反例界" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/ExactRecovery.exact_recovery_iff_equal_costs D5/S3/ObserverMemory/Algorithms/ArchiveClock/ExactRecovery.exact_recovery_iff_reachable_steps D5/S3/ObserverMemory/Algorithms/ArchiveClock/ExactRecovery.exact_recovery_or_shortest_ambiguity"}
给定一个确定性系统与一张允许初态的列表，状态、动作与读数都可以有无穷多个。每个动作在每个状态或者不合法，或者给出后继状态与读数，并另给整数代价。档案依次记下每步的动作与读数。从一个状态重放档案，若每步动作都合法且读数与记录相符，重放就成功，时钟返回各步代价之和。两次执行若使用同一动作词，每步均合法且读数相等，就称它们同步。恢复函数是只读档案的函数：只要档案能从某个允许初态重放成功，它就返回那次重放的累计代价。

1. 恢复函数存在，当且仅当同一份档案从任意两个允许初态成功重放时，累计代价都相等。这一项对核对读数的比较函数不作假设。
2. 设读数比较判定相等。恢复函数存在，当且仅当对每个从一对允许初态经同步路径可达的状态对，凡同一动作在两边均合法且读数相等，两边的单步代价也相等。
3. 设状态比较与读数比较都判定相等，一张列表含有全部动作，另一张长度为 $n$ 的列表含有全部状态。若恢复函数不存在，就有一份长度为 $L$ 的档案，从两个允许初态都能成功重放而累计代价不同，其中 $1 \le L \le n(n-1)/2$，并且没有更短的档案具有这条性质。反过来，有这样一份档案时，恢复函数不存在。
:::

::: {.proof}
恢复函数对同一份档案只返回一个值，两次成功重放的累计代价因此相等。反过来，依次从各个允许初态重放给定的档案，返回首次成功所得的代价即可。累计代价之差等于各步代价差之和：逐步相等保证总和为零，比较相邻前缀的总和则得到单步相等。第 3 项来自对异状态对的广度优先搜索。两边到达同一状态后，往后的代价总相同，不必再查；$n$ 个状态不分次序只能组成 $n(n-1)/2$ 个异状态对，每对至多查一次。搜索要么遇到首个代价不同的动作，由此得到最短的反例，要么查完全部可达的异状态对，第 2 项的条件便成立。完整证明由 Lean 内核检查。
:::

给出有限转移表后，可以直接检查第 2 项的条件（以下搜索步骤与各例均为 `手工推导`，搜索结果的含义见 [@thm-om-ch17-archive-mismatch-search]）。把任意两个不同的允许初态不分次序地组成一对，从这些状态对出发，用广度优先搜索逐对枚举动作。两边到达同一状态后，后续代价总相同，所以两边相同的状态对不必入队。动作在两边都合法且读数相同时，先比较单步代价。两边代价相同，就把尚未访问的后继对放入队列，并记录到达它的前驱和动作。若代价不同，沿前驱记录重建动作词，再接上当前动作。到达这一步前每条记录的边都具有相同代价，所以这两次执行在最后一步首次得到不同的累计代价。若队列耗尽，从可达异状态对出发的每条同步边都已经检查，档案时钟可以恢复。

设两个允许初态各有同一动作的自环，两边都给出读数 $0$，但代价分别是 $0$ 和 $1$。执行一步就留下相同的档案，累计代价却不同。后继对正是队列初始化时已标记为访问过的初态对。先比较代价才能找到这个反例，访问标记只用于决定是否再把后继对放入队列。

漏掉动作也会改变搜索找到的反例长度。设状态为 0、1、2，允许从 0 或 1 出发，所有读数均为零。动作 a 从三个状态分别走到 0、2、2，代价依次为 0、0、1。动作 b 在每个状态自环，只在状态 1 的代价为 1，其余为零。只搜索 a 时，第一次执行 a 的两次代价都为零，第二次执行 a 得到累计代价 0 和 1。把 b 纳入搜索后，从初态直接执行 b 就得到同样的代价差，长度只有一步。要用队列清空判定整个系统可恢复，初始化须覆盖由不同的允许初态组成的每一对，每次出队须扫描完整动作集。如果扫描预算用完时队列里还有状态对，能否恢复仍待判定。

即使只有三个状态，歧义也可能要走过每一组异状态对才出现。另取一个初态仍为 0 或 1、读数恒为零的系统。动作 a 只在 0、1 合法，分别走到 0、2。动作 b 只在 0、2 合法，分别走到 1、2。这两个动作的代价恒为零。动作 c 只在 1、2 合法，留在原状态，代价分别为 0 和 1。两条执行从不同初态出发时，可以共同执行的非空动作词必须以 a 开始。若再走一步，就只能接 b，第三步才可以接 c。长度为一步或两步的共同档案都给出相同累计代价，而三步档案的累计代价分别是 0 和 1。

这个例子依次检查了 $\{0,1\}$、$\{0,2\}$ 和 $\{1,2\}$，恰好是三个状态的全部异状态对。一般地，$n$ 个状态不分次序只能组成 $n(n-1)/2$ 个异状态对，每对至多入队一次，扫描次数因此有事先可知的上限。搜索停下时，每种结果各能说明什么？

::: {.theorem #thm-om-ch17-archive-mismatch-search title="档案反例搜索的正确性、最短性与扫描预算" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/MismatchSearch.returned_mismatch_replays D5/S3/ObserverMemory/Algorithms/ArchiveClock/MismatchSearch.returned_mismatch_shortest D5/S3/ObserverMemory/Algorithms/ArchiveClock/MismatchSearch.exhausted_replays_agree D5/S3/ObserverMemory/Algorithms/ArchiveClock/MismatchSearch.pair_budget_suffices"}
设每个动作在每个状态或者不合法，或者给出后继状态与读数，并另给整数代价。状态、读数与代价各由一个布尔函数比较。按上述广度优先搜索，从一张允许初态的列表出发，对每个状态对依次试动作列表中的动作，至多扫描 $m$ 个状态对。搜索有三种结果：返回一份档案和两个初态在列表中的位置，报告队列耗尽，或报告扫描 $m$ 次后队列仍非空。

1. 设读数比较与代价比较判定相等。若搜索返回档案，则这份档案从所记的两个初态都能重放，两次累计代价不同，长度至少为 $1$ 且至多为 $m$。动作列表可以不完整。
2. 设三种比较都判定相等，且动作列表含有全部动作。若搜索返回档案，则没有更短的档案能从两个允许初态重放而得到不同的累计代价。
3. 设第 2 项的假设成立。若搜索报告队列耗尽，则任意长度的同一份档案，从任意两个允许初态重放成功时，累计代价相等。
4. 设状态比较判定相等，且一张长度为 $n$ 的列表含有全部状态。若 $m\ge n(n-1)/2$，则搜索不会报告扫描 $m$ 次后队列仍非空。
:::

::: {.proof}
每个入队的状态对都带有到达它的动作与读数记录，记录中每一步两边代价相同，因此首个代价不同的动作给出真正的反例。广度优先使记录按长度从短到长出队，所以动作齐全时首个反例最短。队列耗尽时，从可达异状态对出发的同步边两边代价都相等，两边会合后代价自然相同。入队的异状态对不分次序且互不重复，至多有 $n(n-1)/2$ 个。完整证明由 Lean 内核检查。
:::

只试动作 a 的那次搜索适用第 1 项，它返回的两步档案确是反例，但缺了动作 b，第 2 项不适用。三状态的例子到第三次扫描才返回反例，恰好用完第 4 项的预算。第 1、3、4 项合起来也说明了 [@thm-om-ch17-archive-clock-recovery] 第 3 项的长度界从何而来：取 $m=n(n-1)/2$，列全状态与动作，并让三种比较都判定相等；若时钟不可恢复，搜索既不会用完预算，也不会报告队列耗尽，只能返回一份长度至多为 $n(n-1)/2$ 的反例。

对每个 $n\ge2$，这个界都不能再小，而且固定的五种动作就够：总有一个恰好 $n$ 个状态、只有一种读数、使用这五种动作的时钟，它最短的歧义档案长度恰为 $n(n-1)/2$（冻结声明 [`five_actions_attain_length_bound`](lean:D5/S3/ObserverMemory/Algorithms/ArchiveClock/ExactRecovery.five_actions_attain_length_bound)）。如果允许动作个数随 $n$ 增长，取到这个界的时钟更容易看清（`手工推导`）。取 $m=n(n-1)/2$ 个动作，把全部 $m$ 个异状态对排成一列，让第 $k$ 个动作只在第 $k$ 对的两个状态合法。$k<m$ 时，它以零代价把这两个状态分别送到第 $k+1$ 对的两个状态。第 $m$ 个动作让两个状态各自停留，代价分别为 0 和 1。读数恒定，允许初态取第一对的两个状态。两条执行处在第 $k$ 对时，只有第 $k$ 个动作在两边都合法，所以共同档案只能依次执行这些动作，首个歧义恰在第 $m$ 步出现。三状态的例子就是 $n=3$ 的情形。

本小节两个定理与五动作构造所引的声明，在严格端都只用 `OmegaInit` 与 `OmegaMath`，公理为 `[]`。官方端除搜索定理第 2、3、4 项所引的声明为 `[]` 外，其余都记有 `propext`。

### 17.1.3 不可恢复时的最小误差 {#sec-om-ch17-archive-clock-least-error}

时钟不可恢复时，还可以问估计的误差最少是多少。先固定一份档案，从每个允许初态重放它，把成功重放的累计代价称为相容代价。若有相容代价，取其最小值 $\ell$ 与最大值 $u$，令 $r=\lceil(u-\ell)/2\rceil$，返回估计 $\ell+r$ 与半径 $r$。若没有，就不返回估计。例如相容代价为 0 和 3 时，返回估计 2 与半径 2。半径 1 不够，因为它只容得下至多相差 2 的两个代价。

::: {.theorem #thm-om-ch17-single-archive-estimate title="单份档案的最优整数估计" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/UniformRadius.archive_estimate_optimal D5/S3/ObserverMemory/Algorithms/ArchiveClock/UniformRadius.no_estimate_excludes_replays"}
给定转移、整数代价、读数比较和一张允许初态的列表，并固定一份档案。

1. 若上述计算返回整数 $e$ 与自然数 $r$，则 $e$ 与每个相容代价至多相差 $r$。任取整数 $e'$ 与自然数 $r'$，只要 $e'$ 与每个相容代价至多相差 $r'$，就有 $r\le r'$。
2. 若上述计算不返回估计，则这份档案没有相容代价。
:::

::: {.proof}
取最小与最大的相容代价。能同时覆盖两者的半径至少是二者之差的一半，而中点向上取整的估计恰好用到取整后的这个半径。完整证明由 Lean 内核检查。
:::

两项合起来，只要这份档案有相容代价，计算就返回估计，而且误差最小。反过来也成立：计算返回估计，当且仅当这份档案有相容代价（冻结声明 [`estimate_returned_iff_replay_exists`](lean:D5/S3/ObserverMemory/Algorithms/ArchiveClock/FiniteHorizonEstimate.estimate_returned_iff_replay_exists)）。以上三条声明在严格端只用 `OmegaInit` 与 `OmegaMath`，公理为 `[]`，官方端记有 `propext`。

若要一个估计函数同时照顾一定长度以内的所有档案，可以逐份比较相容代价。这样的函数何时存在，有一条充要条件；所引声明的公理记录与上面三条相同。

::: {.theorem #thm-om-ch17-archive-clock-finite-horizon title="给定长度内的档案时钟误差判据" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/FiniteHorizonEstimate.horizon_radius_iff"}
给定一个确定性系统、一张允许初态的列表，以及非负整数 $h$ 和 $r$；状态、动作与读数都可以有无穷多个，对核对读数的比较函数也不作假设。存在一个只读档案的整数估计函数，对每份长度至多为 $h$ 的档案，它与从任意允许初态成功重放所得的累计代价都至多相差 $r$，当且仅当同一份长度至多为 $h$ 的档案从任意两个允许初态成功重放时，第一次的累计代价减去第二次的累计代价至多为 $2r$。
:::

::: {.proof}
相同的档案得到同一个估计，因此两次执行的累计代价之差至多为 $2r$。反过来，固定一份实际出现的档案。任选一个兼容代价，从它减去 $2r$ 就给出了所有兼容代价的下界。兼容代价是整数，因此有最小值。取该最小值加 $r$，所得估计与每个兼容代价相差至多 $r$。完整证明由 Lean 内核检查。
:::

要用同一个误差半径覆盖任意长度，还要考虑代价差能否沿同一闭合路径反复累积。如果从一对允许初态经同步路径可以到达这样的闭合路径，且每绕一圈都增加同样的非零代价差，就没有统一的有限误差界。排除这种闭合路径之后，只需检查有限长度的档案，长度上限由可达异状态对的个数控制。

::: {.theorem #thm-om-ch17-weighted-archive-clock-radius title="档案时钟的统一误差判据" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/UniformRadius.uniform_radius_iff_pair_cover D5/S3/ObserverMemory/Algorithms/ArchiveClock/UniformRadius.uniform_radius_iff"}
给定转移、整数代价和一张允许初态的列表。设读数比较判定相等，且任意两个状态或相等或不等。对非负整数 $r$ 和 $L$，考虑以下两个条件。

1. 从任意一对允许初态经同步路径可达的有序状态对上，每条同步闭合路径的两边累计代价相等。闭合是指两边各自回到出发时的状态。
2. 每份长度至多为 $L$ 的档案，若从两个允许初态都能重放，则两边累计代价之差的绝对值至多为 $2r$。

设一张长度为 $L$ 的状态对列表含有从任意一对允许初态经同步路径可达的每个有序异状态对。则存在一个只读档案的整数估计函数，在每次从允许初态出发的合法执行上误差都至多为 $r$，当且仅当条件 1 和 2 同时成立。

若一张长度为 $n$ 的列表含有全部状态，则取 $L=n(n-1)$ 时，同样的等价成立。
:::

::: {.proof}
同一份档案必须得到同一个估计，所以产生这份档案的任意两个累计代价至多相差 $2r$。一条可达的非零代价差闭合路径可以反复执行，使差值的绝对值突破任何固定界。若所有这类闭合路径的代价差为零，就能在保持代价差的同时删去重复的异状态对之间的路段。两条执行一旦会合，后续代价相同，也可截去。余下的路径经过每个可达异状态对至多一次，于是只需考察长度至多为 $L$ 的档案。全部有序异状态对至多有 $n(n-1)$ 个。对每份有合法重放的档案，取最小兼容累计代价加 $r$，即可覆盖所有兼容代价。完整证明由 Lean 内核检查。
:::

这两条声明在严格端只用 `OmegaInit` 与 `OmegaMath`，公理为 `[]`，官方端记有 `propext`，下面的推论也是如此。

关于状态相等的假设在经典逻辑下总成立，判定读数相等的比较函数也总存在（`手工推导`），所以采用构造性写法时列出这两条假设，并不缩小判据适用的系统范围。不过，声明对给定的比较函数陈述，若不要求它判定相等，等价就可能失效。原因在于，声明中的重放按给定的比较函数核对读数，误差界约束每次成功的重放，而同步路径要求两边读数真正相等。只有比较函数判定相等时，重放才恰是实际留下这份档案的合法执行。设两个状态都允许作初态，同一动作在两处各自自环，读数为 0 和 1，代价为 0 和 1，而比较函数把任何两个读数都判为相同。两边读数不同，所以从异状态对出发没有非空的同步路径。两边状态相同时，代价也相同，条件 1 因此成立。两个有序异状态对给出 $L=2$，取 $r=1$，条件 2 也成立。可是按这个比较函数，任一份长度为 $k$ 的档案都能从两边重放，代价差为 $k$，没有一个半径能适用于所有 $k$。若改按实际读数核对，两条非空执行留下的档案就不同，读数直接分清两边，累计代价可以准确恢复（`手工推导`）。

判据只回答给定的半径够不够，最小的半径又是多少？在判据的假设下，若条件 1 成立，只需比较长度至多为 $L$ 的档案。若动作集有限，允许初态的列表非空，能从这些初态重放的这类档案就只有有限多份，代价差有最大值（`手工推导`）。设最大差为 5。半径 2 只允许差 4，半径 3 允许差 6，所以最小的统一半径是 3。一般情形如下，其中直接假设最大差 $D$ 存在。

::: {.corollary #cor-om-ch17-least-archive-clock-radius title="档案时钟的最小统一误差半径" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/UniformRadius.least_uniform_radius_iff"}
沿用 [@thm-om-ch17-weighted-archive-clock-radius] 关于读数比较与状态相等的假设。设一张长度为 $n$ 的列表含有全部状态，且条件 1 成立。设自然数 $D$ 满足：每份长度至多为 $n(n-1)$ 的档案，从两个允许初态重放的累计代价之差的绝对值至多为 $D$，并且某份这样的档案取到差 $D$。则对每个非负整数 $r$，存在误差至多为 $r$ 的只读档案的整数估计函数，当且仅当

$$
r\ge\left\lceil\frac D2\right\rceil.
$$

:::

于是，求最小半径分为两步：先确认可达的同步闭合路径两边代价相等，再在有限长度内找出最大代价差。下一小节用小例子说明，检查闭环时漏掉动作的组合，或者只看过短的档案，会错在哪里。

### 17.1.4 哪些闭环与档案决定误差 {#sec-om-ch17-archive-clock-loops}

从这里到下文的克雷洛夫定理之前，除引用定理之处以外，各例与一般界均为 `手工推导`。所附 Omega Math 链接指向另一仓库固定版本的 Lean 源码，不计入本书的 `LEAN ✓`。

逐个动作检查闭环会漏掉交替动作造成的代价差。取状态和动作各两个，都编号为 0、1，允许从任一状态出发。每个动作都交换两个状态并返回相同的读数。动作编号等于当前状态编号时收取代价 2，其余时候收取 1。无论从哪里出发，同一动作连做两次都回到初态，累计代价均为 3。先做动作 0 再做动作 1 也回到各自的初态，但从状态 0 出发花费 4，从状态 1 出发花费 2。每重复这对动作一次，代价差就再增加 2。两边始终产生同一份档案，因此不存在有限的统一误差半径。

能否只逐个动作检查代价，就断定误差有限？这个时钟给出否定的回答。

::: {.theorem #thm-om-ch17-unary-agreement-refutation title="逐个动作的代价一致界不住误差" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/UnaryAgreementRefutation.unary_agreement_does_not_bound_error"}
以下断言**不成立**：设状态、动作和读数都取自 $\{0,1\}$，两个状态都允许作初态，读数比较判定相等。若一个时钟满足

1. 每步代价为 $1$ 或 $2$；
2. 任一动作连做两次，从任一状态出发都合法，读数均为 $0$，回到原状态，累计代价为 $3$；
3. 先做动作 $0$ 再做动作 $1$，从状态 $0$ 和状态 $1$ 出发都合法，读数均为 $0$，各自回到原状态，且前者的累计代价比后者多 $2$；

则存在自然数 $r$ 和一个只读档案的整数估计函数，在每次从允许初态出发的合法执行上误差都至多为 $r$。
:::

::: {.proof}
取上一段的时钟，读数恒为 $0$，三条假设都成立。把第 3 条中的两步重复 $k$ 次，同一份档案的两个累计代价相差 $2k$，超过任何固定半径所能容许的差。完整证明由 Lean 内核检查。
:::

第 3 条把混合动作造成的代价差写进断言，使否证也记下这个差。去掉第 3 条，断言变得更强，因此同样不成立：逐个动作检查代价一致，不能保证统一误差有限。这条声明在严格端只用 `OmegaInit` 与 `OmegaMath`，公理为 `[]`，官方端记有 `propext`。

改变读数就能让同一个时钟具有有限误差半径。让动作 0 始终返回 0，动作 1 返回执行前的状态编号。从两个初态出发的执行始终处于不同状态，因此含有动作 1 的档案至多有一条兼容重放。只含动作 0 的档案仍可从两个初态重放。每两步给两条重放增加同样的代价，奇数步时累计代价相差 1。于是两条兼容重放的代价差至多为 1，而一步档案已经取到 1，最小统一整数误差半径就是 1。 [Omega Math 的匹配读数周期判据](https://github.com/the-omega-institute/omegamath/blob/6ad6e683c248af08f17738c9c9b5327f4e6ac439/src/OmegaMath/Computability/ArchiveClockMatchingPeriod.lean#L119)

可达条件也决定哪些闭环会影响误差界。设有三个状态，只有 0 和 1 可作为初态。唯一动作总返回同一读数，把 0 和 1 都送到 0，并让 2 留在原处。它在 0、1、2 的代价分别为 0、1、2。从两个允许初态出发，第一次执行便会合。空档案的累计代价为 0，任何有合法重放的非空档案的两种累计代价都是 0 和 1，因此最小的统一整数误差半径为 1。若把起点对换成 0 和 2，同一动作每执行一次就再拉开 2 的代价差。允许初态的同步重放无法到达状态对 0、2。

误差界可能由比首个歧义更长的档案决定。设两个状态 0 和 1 都可作为初态，两个动作均合法且总返回同一读数。动作 a 交换两个状态，在 0、1 的代价分别为 1、0。动作 b 把两边都送到 0，代价分别为 0、2。只看至多一步的档案，一个整数估计最多偏差 1 就够了。然而先执行 a 再执行 b 时，从 0 和 1 出发的累计代价分别为 3 和 0。任何整数估计至少对其中一条执行偏差 2。

偏差 2 也足以覆盖任意长度的档案。首次执行 b 前，每两个 a 的代价差相互抵消，所以该前缀的代价差至多为 1。首次执行 b 至多再加 2 的代价差，此后两条执行处在同一状态。于是任意共同档案的两个累计代价至多相差 3，将它们的中点向上取整即可。两步档案在执行 b 前经过了同一组异状态的两种顺序。

再看一个四状态时钟。每次只执行同一个动作，读数保持不变，状态沿 $3\to2\to1\to0\to0$ 移动。从 0、1、2、3 出发的单步代价分别为 1、3、3、4，允许初态为 1、2、3。全部异状态有序对有 12 个。从允许初态同步出发，只到得了其中 10 个，缺少 $(0,3)$ 和 $(3,0)$。因此 [@thm-om-ch17-weighted-archive-clock-radius] 中的 $L$ 可以取 12，也可以取 10。任取一对初态，在会合前最多经过 3 个异状态对。例如从 $(3,1)$ 出发，先经过 $(2,0)$ 和 $(1,0)$，再到 $(0,0)$。

长度为 0、1、2、3 的档案中，最大与最小兼容累计代价之差依次为 0、1、3、5。三步后所有执行均处于状态 0，往后每步都给各自的累计代价加 1。对每份档案取兼容代价的中点并向上取整，误差至多为 3。三步时从状态 3 和 1 出发的累计代价分别为 10 和 5，因而半径 2 不够。这正是 [@cor-om-ch17-least-archive-clock-radius] 在 $D=5$ 时给出的最小半径。

这个例子里三个长度界相差不大。把倒数时钟推广到状态 $0,\ldots,2d$，其中 $d\ge1$，并允许从每个偶数状态出发。唯一动作每次给出相同读数，把正状态减一，让零保持不变。只有在一步开始时状态为零才收取代价 2。全图有 $2d(2d+1)$ 个异状态有序对。两边都在正状态时，它们的奇偶性相同。任意两个不同的正偶数可以作为初态对。任意两个不同的正奇数都可由对应的下一对偶数走一步到达。因此两边都为正的可达异状态对共有 $2d(d-1)$ 个。另外，零能与每个正状态配对，两种顺序共 $4d$ 个。可达集合共有 $2d(d+1)$ 个异状态对。

单看任一初态对，至多走 $2d$ 步就会合。从 $(0,2d)$ 出发，恰好先经过 $2d$ 个不同的异状态对。以七状态时钟为例，三个长度界分别为 $42$、$24$ 和 $6$。前两个是全部与可达的有序异状态对的个数，都可用作 [@thm-om-ch17-weighted-archive-clock-radius] 中的 $L$。第三个来自会合前的步数，那条定理没有给出它。在全部可达状态对上比较极值，允许长度从五步增到六步时，$(0,6)$ 的最大代价差由 10 增至 12。再把长度增到七步，各对的极值均保持不变，因为两边至迟在六步时已经会合。

从状态 $x$ 出发，长度为 $n$ 的档案累计代价为 $2\max(n-x,0)$。从 0 和 $2d$ 出发的两条执行给出两个极值，相差 $2\min(n,2d)$。取二者的整数中点即可估计，因此七状态时钟的最小统一半径为 6。六步档案的两个极端代价是 12 和 0，此前每份档案的最小误差半径都小于 6。

两条循环的平均单步代价相同，短档案仍可能低估误差。让同一个动作沿两条互不相交的循环移动，每步返回同一读数。两个允许初态分别位于各自循环的首位，单步代价依次为 $(18,20,20,20,2)$ 和 $(20,20,20,20,0,16)$。两条循环的平均单步代价都是 16。每步扣去 16 后，左边依次在 $(0,2,6,10,14)$ 中循环，右边在 $(0,4,8,12,16,0)$ 中循环。按同一档案长度逐项比较，前九步的代价差绝对值至多为 2，半径 1 足够。

第十步左边回到首位，右边走到扣除基准后累计代价为 16 的位置。两条执行的实际累计代价是 160 和 176，因此统一半径至少为 8。两条循环中扣除基准后的累计代价始终落在 0 到 16 之间，任意长度的代价差绝对值至多为 16，所以半径 8 也足够。

若改用四步和六步循环，取单步代价依次为（5、5、9、1）和（7、3、7、3、3、7）。两个允许初态仍是各自循环的首位，唯一动作仍给出同一读数。两条循环的平均单步代价都是 5。将左边的累计代价减去右边，从第 0 步到第 11 步依次得到 0、−2、0、2、0、2、0、2、0、−2、0、6。因此直到第 10 步，半径 1 都够用。第 11 步的累计代价分别为 59 和 53。两次执行的读数相同，任何估计都至少偏离一笔代价 3。第 12 步两边同时回到首位，累计代价都是 60。此后的代价差以 12 步为周期，故取中点可以用半径 3 覆盖任意长度的档案。 [有限循环构造](https://github.com/the-omega-institute/omegamath/blob/bb7ed7fb665a1a0964598522effc5cdd2d50d59e/src/OmegaMath/Computability/ArchiveClockScaledTwoThree.lean#L125)

已经看到的比较怎样控制第 11 步？各循环的位置从 0 编号，每步扣除共同基准 5。第 11 步比较左循环位置 3 与右循环位置 5。沿第 7、1、5 步已经见过的比较，可以依次经过左 3、右 1、左 1、右 5。沿这条路径把代价差相加，中间两项消去。每次比较的绝对差至多为 2，所以终点相差至多 6。本例中三个有向差都是 2，恰好达到这个界。 [观测相位图的最短路径刻画](https://github.com/the-omega-institute/omegamath/blob/940119b3d6654f95e1b9e0b07d8ffcc7dc19f8eb/src/OmegaMath/Computability/ArchiveClockObservedPhaseGraph.lean)

两个循环的初始累计代价都是零，因此可以在相位图中把两个编号 0 的位置并成一个点。以周期 2 和 3 为例，第 4 步比较左 0 与右 1。第 3 步比较过左 1 和右 0，第 1 步比较过左 1 和右 1。并点后只需沿这两条边，就能把前四个刻度（第 0 至 3 步）的绝对差上界 2 转化为第 4 步的绝对差上界 4。取单步代价（3、7）和（1、9、5），两边的平均代价都是 5。第 0 至 5 步的有向代价差依次为 0、2、0、−2、4、−2，第 6 步起重复。第 4 步的累计代价是 20 和 16，恰好相差 4。同一个动作始终给出同一读数，所以最小统一半径是 2。

固定平均代价后，两个方向的误差界可以不同。左边每步代价为 2，右边三步一循环，每步代价为正整数，三步合计 6。设第 2 步的累计代价差绝对值至多为 1，则右边前两步合计 3 至 5。第二步至少花费 1，所以右边第一步最多花费 4，也至少花费 1。第 1 步左减右的最大值是 1，由右边的代价序列（1、2、3）取到。右减左的最大值是 2，由（4、1、1）取到。两组序列的两步累计代价都符合观测界。 [固定平均代价的有向误差界](https://github.com/the-omega-institute/omegamath/blob/b7fff7a2423e9c80971830bc9624a7cdb8b963bd/src/OmegaMath/Computability/ArchiveClockFixedRate.lean)

用相邻长度的最大、最小代价差来检查重复累积时，还要查看同步可达的后继对。仍取四个状态，让唯一的动作保持读数不变，沿 $0\to1\to2\to1$ 移动并让 3 留在原处。允许从 0 或 3 出发，每步代价为 1，从 2 离开时为 4。从初态对 $(0,3)$ 出发，长度至多为 3 和至多为 4 的档案给出相同的代价差上下界 0 和 3。从一步后到达的 $(1,3)$ 出发，最大代价差却从 3 增到 6。每次沿 $1\to2\to1$ 绕行时，另一条执行一直停在 3，代价差再增 3，因此不存在有限的统一误差半径。

平均代价也决定了观测上界何时能取到。让左边每步花费正整数 $m$，右边两步一循环，总代价为 $2m$。若第一步的绝对差至多为 $C$，则左减右至多为 $C$，也至多为 $m-1$，因为右边第一步至少花费 1。取 $a=\min(C,m-1)$，让右边依次花费 $m-a$ 和 $m+a$，恰好取到上界 $a$。因此在这个例子里，共同均值至少要达到 $C+1$，才能取到观测允许的最大差 $C$。

对任意两个周期，设目标相位之间仅用观测边得到的最短路径权重为 $C$，并将两个初始相位并在一起。若共同均值的分母整除两个周期，且均值至少为 $C+1$，就能取到有向差 $C$。取到观测界的两列累计代价修正可以截在同一个宽度为 $C$ 的区间内。从两列的同一刻度取差时，截取只会缩小绝对差，目标处的两个端点保持原值。共同基准的每步增量至少为 $C+1$，加上修正量在相邻两步间的变化后，每步代价仍至少为 1。 [Omega Math 的形式化结论](https://github.com/the-omega-institute/omegamath/blob/e9d588a56b41d5b22bb4c7c321d9c2276e844c0a/src/OmegaMath/Computability/ArchiveClockFixedRate.lean#L486)

若正整数 $d$ 整除两个周期，把共同均值写成 $1+e/d$，其中 $e$ 为非负整数。精确的有向误差界介于 $\min(e,C)$ 和 $C$ 之间，因此均值达到 $1+C/d$ 时就可以取到观测上界。对于周期 $d$ 和 $2d$，如果每次观测都允许绝对差 $C$，这个下界在第一步恰好取到。令 $a=\min(e,C)$，从每步代价 1 开始，给左循环第 1 步加 $a$，给右循环第 $d+1$ 步和第 $2d$ 步各加 $a$。再给两边每个长度为 $d$ 的区间的第 1 步都加 $e-a$。共同增加的部分抵消，第 1 到第 $2d-1$ 步的累计差恒为 $a$。左循环的总额外代价为 $e$，所以第一步的有向差也无法超过 $e$。 [Omega Math 的有理均值界](https://github.com/the-omega-institute/omegamath/blob/64592eac0129509c70505c350438799f855fc5b8/src/OmegaMath/Computability/ArchiveClockFixedRate.lean#L1028)

把两个周期的最大公约数记作 $g$。将观测边的权重乘以 $d$，循环边就可以统一赋权 $e$。观测边保持相位编号模 $g$ 的余数，每条循环边使余数减 1。同一刻度的两个端点余数相同，因此用了循环边的路径至少用 $g$ 条，权重至少为 $ge$。只用观测边的最短路径权重为 $dC$，所以 $ge\ge dC$ 时可以取到观测上界。这个条件在最坏情形下是精确的。取周期 4 和 6，只在第 3、7 步容许绝对差 5，其余第 0 至第 7 步要求相等。第七步只用观测边的上界是 5，经共同初相的路径恰好用两条循环边。从共同均值 3 增至 $7/2$ 时，第七步最大左减右由 4 增至 5。均值为 $7/2$ 时，左循环代价 (1, 6, 6, 1) 和右循环代价 (1, 6, 6, 1, 1, 6) 取到 5。 [Omega Math 的饱和阈值](https://github.com/the-omega-institute/omegamath/blob/62e499005ee4fbd28723f000e79851f90800f6cc/src/OmegaMath/Computability/ArchiveClockGcdSaturation.lean#L231)

把共同均值从 1 提到 2，可以使某一步的最大左减右累计差增加 3。取周期 2 和 3，第 0 至第 3 步的绝对差都允许到 5，考察第五步。均值为 1 时每步花费 1，累计差为 0。均值为 2 时，左边走完两个循环再走一步，累计代价至多为 11，因为一个循环合计 4，第一步最多花费 3。右边走完一个循环再走两步，累计代价至少为 8。取左边每步代价依次为 (3, 1)，右边为 (1, 1, 4)，第 0 至第 3 步的绝对差依次为 0、2、2、1，第五步的左减右恰好达到 3。

同一个观测上界在两个方向可以有不同的临界均值。交换两个循环的次序可以算出另一个方向的临界均值。共同均值达到两者中较大的一个时，两个方向各自都能达到观测上界。取周期 2 和 4，第 0 至第 3 步的绝对差上界依次为 $(0,2,1,1)$。第一步的观测路径权重为 2。均值为 1 时，每步只能花费 1。均值为 $3/2$ 时，右循环用 $(3,1,1,1)$、左循环用 $(1,2)$，右减左在第一步达到 2。此时左循环两步合计 3，第一步最多花费 2，左减右至多为 1。均值为 2 时，左循环用 $(3,1)$、右循环用 $(1,2,3,2)$，第一步左减右达到 2。两组取到上界的序列都满足第 2 和第 3 步的观测约束。两个周期的共同均值只能取半整数，因此右减左和左减右的临界均值分别为 $3/2$ 和 2。 [从观测计算临界均值的 Lean 程序](https://github.com/the-omega-institute/omegamath/blob/0483b2f81843113d4d5f0fa2612dd5318a1344d2/src/OmegaMath/Computability/ArchiveClockObservationThreshold.lean#L232) · [两个方向的临界均值](https://github.com/the-omega-institute/omegamath/blob/32fceafd88c93df8381ff905121084b7d40de349/src/OmegaMath/Computability/ArchiveClockBidirectional.lean#L125)

### 17.1.5 线性模型中的增长与停滞 {#sec-om-ch17-linear-growth-and-stability}

在线性模型里，固定演化与观测会给出一座递增子空间塔。下面的定理给出这座塔的增长次数上界与永久稳定条件。所引两条声明都建立在 Mathlib 上，冻结记录列出的公理为 `propext`、`Classical.choice` 和 `Quot.sound`。

::: {.theorem #thm-om-ch17-krylov-growth-and-stability title="有限维可观测克雷洛夫子空间的严格增长次数界与永久稳定性" lean="D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently"}
设 $V, Y$ 为域 $\mathbb{k} \in \{\mathbb{R}, \mathbb{C}\}$ 上的有限维内积空间，$T : V \to_{\mathbb{k}} V$ 与 $C : V \to_{\mathbb{k}} Y$ 为线性映射，记第 $m$ 阶可观测克雷洛夫子空间为 $\mathcal{K}_m := \operatorname{observableKrylov}(T, C, m)$。则：

1. **严格扩张次数上界**：严格真包含步数的基数满足

   $$
   \operatorname{encard}\bigl\{m \in \mathbb{N} \;\big\vert\; \mathcal{K}_m < \mathcal{K}_{m+1}\bigr\} \;\le\; \dim_{\mathbb{k}} V - \dim_{\mathbb{k}} \operatorname{ran}(C);
   $$

2. **一旦稳定即永久稳定**：若存在某阶 $m \in \mathbb{N}$ 使 $\mathcal{K}_m = \mathcal{K}_{m+1}$，则对一切 $r \in \mathbb{N}$ 恒有 $\mathcal{K}_{m+r} = \mathcal{K}_m$。
:::

::: {.proof}
由于 $\mathcal{K}_m$ 随 $m$ 单调递增且维数取自然数值，零阶子空间维数等于伴随像维数 $\dim \operatorname{ran}(C^*) = \dim \operatorname{ran}(C)$，每次严格扩张至少使维数增 $1$，故严格扩张总次数不超过余维数 $\dim V - \dim \operatorname{ran}(C)$。若 $\mathcal{K}_m = \mathcal{K}_{m+1}$，则 $T^*$ 将 $\mathcal{K}_m$ 映回自身，对 $k$ 归纳可知一切生成元 $(T^*)^k C^* y$ 均落入 $\mathcal{K}_m$，从而此后各阶永久相等。完整证明由 Lean 内核检查。
:::

若每次出现正的舒尔创新就把该方向并入张成空间，在 $d$ 维载体中从秩 $r$ 出发，这样的步数至多为 $d-r$。若各步张成空间恰好构成同一对固定 $(T,C)$ 的克雷洛夫塔，则某一拍停滞即永久停滞；条件不满足时则未必，例如取 $\mathbb R^2$ 上的 $T=I$ 和 $C(x,y)=x$，则各阶恒为 $\operatorname{span}(e_1)$，独立的结晶规则仍可接纳 $e_2$，其舒尔创新为 $1$。一旦张满整个载体，此模型的结构时间只能由比较图中新闭合的环路推进。

## 17.2 静止全息画布、无腿三元球与记忆窗口正交切分律 {#sec-om-ch17-static-canvas-and-memory-split}

当全集 $\mathcal{S}$ 零外部端口且拓扑无边界时，关于“什么在运动”的传统直觉发生彻底反转（`MODEL`）：**整座可接收全集 $\mathcal{S}$ 是一幅纹丝不动的静止全息画布**（呼应正则量子引力无外时方程 $\hat{\mathcal{H}}\lvert\mathbf{\Psi}\rangle = 0$），山岳未动，时间长河也从未流淌；真正顺着唯一有理保真度梯度 $\nabla\kappa$ 滚落的，只是观察者轻量的注意力焦点游标。正因身外不存在可供蹬踏反推的外部地板（$\partial\mathcal{S} = \emptyset$），这颗焦点宛如一颗**没有腿的三元圆球**：它无法凭外推反作用力在强梯度山坡上悬停（纵向时间推进不可抗拒），却能在等势横切方向上自由拨动有理偏航参数 $u \in \mathbb{Q}$，决定自身滚过静止画布上的哪一条结晶支路。

“画布零改写、唯指针可逆寻址”的底层计算机制，由静态存储数组上的可逆路由查询定理锚定。所引的四条声明在严格端只用 `OmegaInit` 与 `OmegaMath`，两端记录的公理都是 `[]`。

::: {.theorem #thm-om-ch17-reversible-qram title="静态存储数组上的可逆零改写路由查询正确性" lean="D5/S3/Quantum/Routing/GroupValuedQuery.route_reaches_addressed_leaf D5/S3/Quantum/Routing/GroupValuedQuery.query_effect D5/S3/Quantum/Routing/GroupValuedQuery.query_reversible D5/S3/Quantum/Routing/GroupValuedQuery.amplitude_action"}
取深度为 $n \in \mathbb{N}$ 的可逆二进制路由网络。设 $G$ 为任意群，按加法书写但不必交换，静态存储映射为 $D : \mathrm{Address}\,n \to G$。以下四项陈述同时成立：

1. **单热点路由精确性**：对任意地址 $a, i : \mathrm{Address}\,n$ 与使能位 $e : \mathrm{Bool}$，有 `leaf n (route n a (clean n e)) i = if i = a then e else false`；
2. **一般线路可逆读出**：对任意线路状态 $w$ 与目标寄存器 $r \in G$，有 `query n D (a, w, r) = (a, w, r + readAmount n D (route n a w))`，其中 `readAmount` 按地址次序把已置位叶子上的表值相加；按相反次序减去同样表值的 `unquery` 与 `query` 在每个状态上互为逆运算；
3. **干净工作区零背景改写查询**：`query n D (a, clean n true, r) = (a, clean n true, r + D a)`，查询前后静态数组 $D$、地址指针 $a$ 与干净工作区 `clean n true` 均分毫不改；使能位为 `false` 时，`query n D (a, clean n false, r) = (a, clean n false, r)`；
4. **振幅上的可逆相干作用**：设 $\psi$ 给每个状态 $(a, w, r)$ 指定一个振幅，取值于任意类型；查询把每个状态的振幅搬到它的像上，记所得函数为 $Q\psi$。则 `unquery` 的搬动与 $Q$ 逐点互逆，在干净工作区 `clean n true`（下式记作 $\mathrm{clean}$）上有 $(Q\psi)(a, \mathrm{clean}, r) = \psi(a, \mathrm{clean}, r - D(a))$；若 $\psi$ 在干净工作区以外恒取某个值，例如复振幅的 $0$，则 $Q\psi$ 也如此。
:::

::: {.proof}
对路由树深度 $n$ 归纳证明单热点路由将唯一使能位送达叶子 $a$ 并保持其余叶子清零；叶子上的受控加法把读数写入寄存器，再逐门逆行路由网络（uncompute）使工作区复原，静态数组 $D$ 全程只作控制数据而不被写入。每一步都有逆，所以查询是状态集合上的双射；振幅随状态一起搬动，便得第 4 项。完整证明由 Lean 内核检查。
:::

若 $G$ 是元素相等可判定的有限交换群而振幅取复数，这次搬动还是一个幺正矩阵：查询矩阵 $Q := \mathrm{queryMatrix}\,n\,D$ 满足 $Q^{\mathsf{H}} Q = Q Q^{\mathsf{H}} = 1$，并对一切复振幅 $\psi : \mathrm{Address}\,n \times G \to \mathbb{C}$ 有 $Q *_{\mathrm{v}} \mathrm{initialized}(n, \psi) = \mathrm{initialized}(n, \lambda s \mapsto \psi(s_1, s_2 - D(s_1)))$。这一条由冻结声明 [`ReversibleQram.correctness`](lean:D5/S3/Quantum/Routing/ReversibleQram.correctness)给出，它建立在 Mathlib 上，冻结记录没有公理测量，以三条标准公理为许可上界。

那么，在各向同性、未贴任何“秒”或“米”标签的静止画布上，时间与空间的分野从何而来？答案在于观察者有限容量的**记忆子空间窗口 $\mathcal{W}_M$**（`MODEL` + 精确正交代数 `手工推导`）。设单拍归一化总比较预算恒为 $1$，由记忆窗正交投影 $P_{\mathcal{W}_M}$ 与正交补投影 $P_{\mathcal{W}_M^\perp} = I - P_{\mathcal{W}_M}$ 将同一段无标签圆弧（或单一梯度 $\nabla\kappa$）零损耗正交切分为两项份额：

$$
\kappa_{\mathrm{time}} \;+\; \kappa_{\mathrm{space}} \;\equiv\; 1, \qquad \kappa_{\mathrm{time}} := \|P_{\mathcal{W}_M}\psi\|^2 = \frac{(\Delta\tau_{\mathrm{mem}})^2}{\Delta t^2}, \qquad \kappa_{\mathrm{space}} := \|P_{\mathcal{W}_M^\perp}\psi\|^2 = \frac{\Delta x^2}{\Delta t^2}.
$$

- **窗内份额 $\kappa_{\mathrm{time}}$（时间覆写）**：能与既有记忆链共轴衔接、写入内部寄存器刷新“自我状态”的份额，被观察者体验为内在固有时 $\Delta\tau_{\mathrm{mem}}$ 的推进；
- **窗外残差 $\kappa_{\mathrm{space}}$（空间位移）**：溢出有限记忆容量而被排斥入 $\mathcal{W}_M^\perp$ 的正交残差，被观察者外推体验为相对环境的外部空间位移 $\Delta x$。

将正定勾股总账 $(\Delta\tau_{\mathrm{mem}})^2 + \Delta x^2 = \Delta t^2$ 改写为观察者对“扣除空间分流后剩余自身记忆刷新额度”的求余问题——把 $+\Delta x^2$ 移项至等号右侧——**闵可夫斯基度规的负号当场自然浮现**：

$$
(\Delta\tau_{\mathrm{mem}})^2 \;=\; \Delta t^2 - \Delta x^2.
$$

代入有理半切参数 $u \in \mathbb{Q} \cap [0, 1)$，全程不借半个平方根或双曲超越函数，同时有理化圆周记忆切分与双曲洛伦兹因子（`手工推导`）：

$$
v = \frac{2u}{1+u^2}, \qquad \frac{\Delta\tau_{\mathrm{mem}}}{\Delta t} = \frac{1-u^2}{1+u^2}, \qquad \gamma = \frac{1+u^2}{1-u^2}, \qquad \gamma v = \frac{2u}{1-u^2}, \qquad \gamma^2 - (\gamma v)^2 \equiv 1.
$$

沿记忆槽位容量 $M = \dim\mathcal{W}_M$ 扫描三个边界相态（`MODEL`）：$M = 0$ 对应无质量光子极限（$\kappa_{\mathrm{time}} = 0, \kappa_{\mathrm{space}} = 1$，固有时冻结）；$1 \le M < M_\Omega$ 对应有质量有限观察者（时空并立，且原地静止仍需把全部预算投入自刷新而显影为静止能量）；$M = M_\Omega$ 对应全载体自包含本体（$\mathcal{W}_{M_\Omega}^\perp = \{0\}$，$\kappa_{\mathrm{time}} = 1, \kappa_{\mathrm{space}} = 0$，外部空间归零）。

记忆投影给出的固有时读数记作 $\Delta\tau_{\mathrm{mem}}$。第 17.1 节的结构时钟 $\tau$ 则按比较图的创新与环路计量。下图同时画出两种读数。

::: {.figure src="ch17-observer-memory-split"}
**记忆投影与结构时钟。** 左图的单位步分成长度 $4/5$ 的窗内投影和 $3/5$ 的窗外投影。右图上重扫种子时曲线平坦，第一条比较边未增环路，第二个新状态闭合三角形。虚线只重扫种子。
:::

## 17.3 单一有理失准度梯度下的物理与智能统一图景 {#sec-om-ch17-single-gradient-unification}

在纯有理三元球面几何中，经典弧度作用量 $1 - \cos\Delta\theta$ 借半角保真度 $\kappa = \frac{1 + \cos\Delta\theta}{2}$ 与有理失准度 $s := 1 - \kappa \in \mathbb{Q}\cap[0,1]$ 恒等化为无三角函数的累计有理失准度泛函：

$$
\mathcal{S}_\Omega \;=\; 2\sum_{t=1}^N s_t \;=\; 2\sum_{t=1}^N (1 - \kappa_t) \;\in\; \mathbb{Q}_{\ge 0}.
$$

在显式标注 **`MODEL`** 的跨学科统一框架下，最小化 $\mathcal{S}_\Omega$（等价于无腿三元球顺着唯一有理保真度梯度 $\nabla\kappa$ 测地滚落）将五条看似分立的物理与智能脉络收拢进同一套有理代数语言：

1. **测地自由落体与引力同源**：在固定总转角 $0 < \Theta < \pi$ 且各步同向时，把任意两个不等的步长拉匀都会严格降低作用量，这迫使无外力惯性轨迹满足等步保真度 $\kappa_1 = \dots = \kappa_N$ 并沿无原点流群递推 $x_{t+1} = [x_t, x_{t-1}, x_t]$ 前行（`手工推导`；从两个有理相邻点出发的递推全程有理，而任给两个有理端点，其等分点未必有理）；在静态史瓦西外解中，自由落体由静止释放的那一瞬间，其空间加速度 $\frac{d^2 x^i}{d\tau^2} = \frac{1}{2}g^{ij}\partial_j g_{00}(c\,dt/d\tau)^2$ 由时间预算因子 $g_{00}$ 的空间梯度给出，对应同一梯度 $\nabla\kappa$ 在记忆窗外 $\mathcal{W}_M^\perp$ 的投影。
2. **有理温伯格迹比 $3/8$**：在一代完整手性外尔费米子账本 $\mathcal{H}_{\mathrm{Weyl}}$ 上，采用全账本酉不变的等权圆弧迹刚度公设（`MODEL`；具体比值依赖完整费米子代表示与统一迹权），对色数 $N_c = 3$ 与实测电荷 $(Q_u, Q_d) = (+\frac{2}{3}, -\frac{1}{3})$ 逐项手算得 $\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2) = 2$ 与左右双翼总电磁迹 $\operatorname{Tr}_{\mathrm{Weyl}}(Q^2) = 2\bigl(1 + 3(\frac{4}{9} + \frac{1}{9})\bigr) = \frac{16}{3}$（即冻结定理 [`weyl_traces_quantized`](lean:D5/S3/Quantum/Gauge/GeneralColorChiralAnomalyRigidity4D.weyl_traces_quantized) 在 $N_c = 3$ 的情形；该定理建立在 Mathlib 上，公理记录为 `propext`、`Classical.choice` 和 `Quot.sound`），比值当场锁死精确有理数

   $$
   \sin^2\theta_W(\mu_{\mathrm{arc}}) \;=\; \frac{\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2)}{\operatorname{Tr}_{\mathrm{Weyl}}(Q^2)} \;=\; \frac{2}{16/3} \;=\; \frac{3}{8}.
   $$

3. **$N \ge 5$ 过约束张力与引力几何起源**：在三维空间中，$N \ge 3$ 个点的成对刚性距离有 $\binom{N}{2}$ 个条件（一般位置下其中恰有 $3N - 6$ 个独立），而欧氏刚体商掉旋转平移后仅有 $3N - 6$ 个自由度，两者之差给出精确组合过约束盈余（`手工推导`）：

   $$
   \Delta E(N) \;=\; \binom{N}{2} - (3N - 6) \;=\; \frac{(N - 3)(N - 4)}{2}.
   $$

   当 $N = 3, 4$（至多单座四面体）时 $\Delta E(N) = 0$，一般位置下可实现的距离之间没有冗余；一旦节点增至 $N \ge 5$，过约束盈余 $\Delta E(5) = 1, \Delta E(6) = 3, \dots > 0$ 使全连通桁架至少容许 $\Delta E(N)$ 维自应力。目标距离若能在 $\mathbb{R}^3$ 中同时实现（例如取自五个实际的点），仍可零张力平直闭合；若不能，便必然留下不可消去的几何残余张力（`手工推导`），本模型把它读作涌现度规曲率的结构种子（`MODEL`）。
4. **量子力学五大公设的有理射影还原**：纯态对应齐次射影三元射线 $\mathbb{QP}^3$ 按右乘相位 $a + b\mathbf{i}$ 认同后的类（配 `PythSpinor` 双覆叠保 $720^\circ$ 符号）；玻恩配对权重即零根号有理两项核 $\kappa(p, q) + \kappa(p, q\mathbf{i}) = \frac{\langle p, q\rangle^2 + \langle p, q\mathbf{i}\rangle^2}{\|p\|^2\|q\|^2} \in \mathbb{Q}\cap[0,1]$（分子就是 [@thm-ch04-ray-kernel-hopf-and-homogeneity] 的射线核 $R(p, q)$），单项 $\kappa(p, q) = \frac{\langle p, q\rangle^2}{\|p\|^2\|q\|^2}$ 是它的下界：$p = 1$、$q = \mathbf{i}$ 只差相位，玻恩权重为 $1$ 而 $\kappa(p, q) = 0$；幺正演化为保模整旋子乘法；复合系统由多座三元场张量并置而成；记录定格对应局部残差落入有理阈值 $1 - \kappa \le \varepsilon_{\mathrm{self}}$ 时的幂等捏合。
5. **无归一化三元数场 Transformer（TFT）**：将传统神经网络依赖浮点指数的 `Softmax` 与开方 `LayerNorm` 替换为齐次射影保真度打分 $\kappa(q_i, k_j) \in \mathbb{Q}\cap[0,1]$ 与保模有理凯莱旋子输运。纵向序列 `KV-Cache` 槽位与横向三元旋子通道权重正受同一条记忆切分律 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv 1$ 调配，推理前向即在球面上沿最小累计失准度 $\mathcal{S}_\Omega$ 测地滑行。

::: {.example #ex-om-ch17-quantitative-audit title="定量对账：结构时间增长、有理记忆勾股与组合过约束核验"}
我们对本章三组核心有理量作精确手算核对（`手工推导`）：

1. **三拍观察者结构时间轨迹。** 从种子 $e_0=(1,0,0,0)$ 与空边集出发。第 $1$ 拍重扫种子，$\Delta\mathcal I_{\mathrm{Schur}}=\Delta b_1=0$。第 $2$ 拍加入 $h_1=(1,1,0,0)$ 和比较边 $e_0\to h_1$。正交残差为 $(0,1,0,0)$，故 $\Delta\mathcal I_{\mathrm{Schur}}=1/2$。比较图仍是树，$\tau_2=1/2$。第 $3$ 拍加入 $h_2=(1,0,1,0)$ 与两条比较边 $e_0\to h_2$、$h_1\to h_2$。正交残差为 $(0,0,1,0)$，创新仍为 $1/2$。忘掉边的方向后出现三角形，$b_1=3-3+1=1$，故 $\tau_3=1/2+1/2+1=2$。有向图仍无有向环。实验室把四元数乘积 $h_1h_2=(1,1,1,1)$ 留作第 $4$ 拍的候选态。
2. **有理记忆切分与双曲洛伦兹恒等式**：取 $u = \frac{1}{3}$，得 $v = \frac{3}{5}$、$\frac{\Delta\tau_{\mathrm{mem}}}{\Delta t} = \frac{4}{5}$，记忆切分为 $\kappa_{\mathrm{time}} = \frac{16}{25}$ 与 $\kappa_{\mathrm{space}} = \frac{9}{25}$（和为 $\frac{25}{25} = 1$）；移项双曲对 $(\gamma, \gamma v) = (\frac{5}{4}, \frac{3}{4})$ 精确满足 $(\frac{5}{4})^2 - (\frac{3}{4})^2 = \frac{25-9}{16} = 1$。
3. **过约束盈余与温伯格迹比**：$\Delta E(3) = 0$，$\Delta E(4) = 0$，$\Delta E(5) = \frac{2 \times 1}{2} = 1$，$\Delta E(6) = \frac{3 \times 2}{2} = 3$；一代费米子迹比 $\frac{2}{16/3} = \frac{6}{16} = \frac{3}{8}$。
:::

::: {.remark #rem-om-ch17-epistemic-and-open-boundaries title="认识论分层与开放问题边界"}
本章严守三层证据契约：[@thm-om-ch17-strategic-response-obstruction]、[@thm-om-ch17-public-prediction-fixed-point]、[@thm-om-ch17-archive-clock-recovery]、[@thm-om-ch17-archive-mismatch-search]、[@thm-om-ch17-single-archive-estimate]、[@thm-om-ch17-archive-clock-finite-horizon]、[@thm-om-ch17-weighted-archive-clock-radius]、[@cor-om-ch17-least-archive-clock-radius]、[@thm-om-ch17-unary-agreement-refutation]、[@thm-om-ch17-krylov-growth-and-stability] 与 [@thm-om-ch17-reversible-qram] 对应所钉 `trureturing` 冻结 **`LEAN ✓`** 定理，一代费米子迹 $2$、$\frac{16}{3}$ 与由此得到的迹比 $\frac{3}{8}$ 由所引冻结声明 [`weyl_traces_quantized`](lean:D5/S3/Quantum/Gauge/GeneralColorChiralAnomalyRigidity4D.weyl_traces_quantized) 给出；正交移项代数、有理洛伦兹参数化与过约束计数 $\Delta E(N)$ 为精确 **`手工推导`**；自包含观察者五元组 $\mathfrak{O} \equiv \mathcal{U}_\Omega$、静止全息画布（对接惠勒—德维特方程 $\hat{\mathcal{H}}\lvert\mathbf{\Psi}\rangle = 0$，B. S. DeWitt, *Phys. Rev.* **160**, 1113, 1967；D. N. Page & W. K. Wootters, *Phys. Rev. D* **27**, 2885, 1983）、温伯格等权刚度公设及三元数场网络 TFT 均标为 **`MODEL`**。从离散三元比较与有限记忆切分完整导出 $3+1$ 维洛伦兹爱因斯坦场方程及黑洞视界幺正性，仍属显式未决的开放问题（**`OPEN`**）。
:::

::: {.film src="the-observer-as-the-universe"}
**一座没有端口的观察者：时间是新结构，空间是记忆窗外的份额（2 分 58 秒）。** 带输入输出端口的盒子闭合为紫色的零端口观察者五元组；比较图三拍的残差与环路给出结构时间 $\tau = 0, \tfrac{1}{2}, 2$。$\mathbb{Q}^4$ 上循环移位的克雷洛夫维数 $1,2,3,4,4$ 撞上绿色上限，零改写查询在深度 $2$ 的样例表上读出 $D(a)=4$（[@thm-om-ch17-krylov-growth-and-stability]、[@thm-om-ch17-reversible-qram]）。$u = \tfrac{1}{3}$ 时单位步切成青色的 $4/5$ 与品红的 $3/5$，份额 $\tfrac{16}{25} + \tfrac{9}{25} = 1$，$\gamma = \tfrac{5}{4}$、$\gamma v = \tfrac{3}{4}$；柱状图给出 $\Delta E(N) = 0, 0, 1, 3, 6, 10$，迹比为 $\tfrac{3}{8}$。片中数值均为屏幕计算（`手工推导`）；观察者即宇宙、静止画布与等权迹刚度公设标为紫色 `MODEL`，导出爱因斯坦场方程与视界幺正性标为红色 `OPEN`。
:::

读者可在下方的交互实验卡中同步拨动本章的四组核心有理量：选取有理半切参数 $u$ 或滑动有理份额 $\kappa_{\mathrm{time}} = P/Q$ 观察正交记忆切分 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv 1$ 与双曲恒等式 $\gamma^2 - (\gamma v)^2 \equiv 1$，核对一代手性费米子的精确温伯格迹比 $\frac{3}{8}$，沿节点数 $N$ 追踪 $N \ge 5$ 的组合过约束盈余 $\Delta E(N) = \frac{(N-3)(N-4)}{2}$，并逐步走完三拍结构时间 $\tau$ 的单调有理增长轨迹。

::: {.viz src="adelic-arithmetic-observer-lab" preset="static-canvas-memory-split" height="520"}
**静止画布记忆切分与单一梯度统一实验卡（`static-canvas-memory-split`）。** 选取有理半切参数 $u \in \{0, \frac{1}{5}, \frac{1}{3}, \frac{1}{2}, \frac{2}{3}\}$ 或滑动有理份额 $\kappa_{\mathrm{time}} = P/Q$，实时核验记忆窗正交切分 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv 1$ 与无根号洛伦兹恒等式 $\gamma^2 - (\gamma v)^2 \equiv 1$，同步检视一代手性费米子迹比 $\sin^2\theta_W = \frac{3}{8}$、三维点集过约束盈余 $\Delta E(N) = \frac{(N-3)(N-4)}{2}$（在 $N = 5$ 处首次跃升为 $1$）以及观察者三拍结构时间 $\tau = 0 \to \frac{1}{2} \to 2$ 的单调增长（[@def-om-ch17-observer-pentad]、[@ex-om-ch17-quantitative-audit]；其中正交代数与计数为精确 `手工推导`，物理与观察者综合框架标为 `MODEL`，底层克雷洛夫封顶与零改写查询由 [@thm-om-ch17-krylov-growth-and-stability]、[@thm-om-ch17-reversible-qram] 锚定）。
:::

至此，六卷的数学对象、计算语言与观察者模型已全部合拢。下一章请 Lean 4 逐一核验严格库的导入闭包与 D5 消费模块的双端证据，再回到四模式三维工作台。
