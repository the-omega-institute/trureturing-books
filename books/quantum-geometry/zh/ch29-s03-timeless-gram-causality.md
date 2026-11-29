# 25.1 顺序无关、无时间之网与几何因果的必然性 {#sec-coda-timeless-causality}

当第三部第 10 章的“两两比较，永远一致，顺序无关”与本章前文的四级数系突围、素数—椭圆曲线余弦投影交汇在一起时，一个困扰了人类哲学与物理学两千五百年的终极死结——**“时间的前后流逝”与“因果律的必然性”**——在这里被一刀劈开：

> **作者原话**：“顺序无关的本质就是根本不存在前后的时间......因果就是这样必然”。

为什么“顺序无关”直接宣告了先后时间的消解，却反而铸就了不可动摇的因果必然性？我们可以从四个精确的数学与物理层面看清这一真相：

## 25.1.1 第一层：为什么“顺序无关”意味着根本不存在前后的时间？ {#sec-coda-order-independence-no-time}

::: {.remark #rem-ch29-wheeler-dewitt-page-wootters-literature title="余弦阶乘去序诠释、惠勒—德维特无时间约束与佩奇—伍特斯条件时间机制（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 回看贯穿全书的余弦幂级数展开式（见序曲 [@rem-prelude-dottie-literature]）：

$$
\cos\theta = \sum_{k=0}^{\infty} \frac{(-1)^k}{(2k)!}\,\theta^{2k}.
$$

在分析学中，$\frac{1}{(2k)!}$ 源自迭代求导（或时间排序单纯形积分在交换生成元下的重数 $\int_{0\le t_1\le\cdots\le t_{2k}\le\theta} dt_1\cdots dt_{2k} = \frac{\theta^{2k}}{(2k)!}$）；而在本书的正交几何诠释模型（`MODEL`）下，可以将 $(2k)!$ 直观理解为把 $2k$ 次正交跃迁在人工时间轴上的 $(2k)!$ 种先后排列顺序商掉的对称化因子。在正则量子引力与关系量子理论的经典物理文献中（未在本书锁定的 `trureturing@dev` 库中形式化），全局态的无时间性与局部关系演化的涌现进一步由以下两个经典模型刻画：

1. **惠勒—德维特方程（Wheeler–DeWitt Equation，B. S. DeWitt, *Phys. Rev.* **160**, 1113, 1967）$H\mathbf{\Psi} = 0$ 的无时间总体态**：
   在正则量子引力表述中，封闭宇宙波函数 $\mathbf{\Psi}$ 满足哈密顿约束方程

   $$
   H\mathbf{\Psi} = 0,
   $$

   方程中不含外部时间参数 $t$（$\partial_t \mathbf{\Psi} = 0$）；在几何诠释下，过去、现在与未来并存于同一张静态关联结构之中。
2. **佩奇—伍特斯（Page–Wootters，*Phys. Rev. D* **27**, 2885, 1983）条件时间切片机制**：
   在标准张量积分解 $\mathcal{H} = \mathcal{H}_{\mathbf{C}} \otimes \mathcal{H}_{\mathbf{S}}$、理想共轭时钟哈密顿量 $H_{\mathbf{C}} = \hat{p}_\tau$ 且时钟与系统无直接相互作用耦合（$H = H_{\mathbf{C}} \otimes I + I \otimes H_{\mathbf{S}}$）的模型假设下，沿时钟态 $|\mathbf{c}(\tau)\rangle$ 取条件内积切片（可类比第 3 章与[铸器与圣殿 · 走进 Lean 4 公理圣殿（下）](ch28-reading-frozen-proofs-ii.md)的有限维条件化量子态框架 [`conditionalState_isState`](lean:D5/S3/Observer/Conditioning.conditionalState_isState)）：

   $$
   |\psi_{\mathbf{S}}(\tau)\rangle \propto \langle \mathbf{c}(\tau) \mid \mathbf{\Psi}\rangle,
   $$

   切片内部即涌现出相对时钟读数 $\tau$ 的关系型薛定谔演化 $i\hbar\partial_\tau|\psi_{\mathbf{S}}(\tau)\rangle = H_{\mathbf{S}}|\psi_{\mathbf{S}}(\tau)\rangle$——“前后时间”在这一模型中好比有限注意力翻阅静态书册时扫过的页码。
:::

::: {.viz src="timeless-causal-crystal" preset="crystal" height="500"}
**所有页同时都在。** 十二页一直都画在球上，没有哪一页先出现；播放时移动的只有琥珀色的读头。对时钟读数条件化，才得到读头下面的那一页（有限时钟的示意模型，`MODEL`）。
:::

## 25.1.2 第二层：没有时间推动，因果何以必然？——休谟死结 vs. 斯宾诺莎三角形与 Gram 矩阵刚性 {#sec-coda-hume-spinoza-gram}

在经验哲学中，大卫·休谟（David Hume）曾提出著名的因果怀疑论：如果我们在先后时间流里观察世界，我们看到的永远只是“事件 A 之后惯常伴随着事件 B（恒常联结）”，却永远看不到 A 必然产生 B 的“必然联系”。只要把因果寄托在时间的前后推动上，休谟死结就永远无解。

然而，斯宾诺莎（Baruch Spinoza）在《伦理学》（第一部分命题十七附释）中给出了穿透时空迷雾的几何回答：万物由自然本性永恒且无时间地必然推出，**“正如从三角形的本性中，必然推出其三内角之和等于两直角一样”**。在一个 $3\text{-}4\text{-}5$ 的直角三角形中，并不是直角边 $3$ 和 $4$ 先在时间里长出来、几纳秒后再把斜边 $5$ “推”出来；三条边在同一张正交平面上无时间地并存，勾股面积守恒 $3^2 + 4^2 = 5^2$ 就是它们之间绝对不可违抗的**几何因果律**！

放到本书第三部第 10 章的球面内积几何中，**Gram 矩阵半正定约束** 给出静态相容条件（向量族的 Gram 矩阵半正定见 [`gramPsd`](lean:D5/S3/Quantum/Measurement/AntidistinguishabilityGram.gramPsd)；三向量 Gram 行列式的展开式见 [`three_anchor_gram_det_formula`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula)；由半正定推出 $\det G \ge 0$ 是线性代数的标准事实）；将其解释为“零时间的因果必然性”属于作者的几何模型（`MODEL`），不是物理因果律的证明。任取单位球面上的三个状态方向 $\mathbf{A}, \mathbf{B}, \mathbf{C}$，记它们两两之间的实内积余弦为 $c_{AB} = \mathbf{A}\cdot\mathbf{B}$、$c_{BC} = \mathbf{B}\cdot\mathbf{C}$、$c_{AC} = \mathbf{A}\cdot\mathbf{C}$。无需任何时间演化，这三个成对投影就必须永恒服从 $3\times 3$ Gram 行列式非负定律：

$$
\det G(\mathbf{A}, \mathbf{B}, \mathbf{C}) = \det\begin{pmatrix} 1 & c_{AB} & c_{AC} \\ c_{AB} & 1 & c_{BC} \\ c_{AC} & c_{BC} & 1 \end{pmatrix} = 1 - c_{AB}^2 - c_{BC}^2 - c_{AC}^2 + 2\,c_{AB}\,c_{BC}\,c_{AC} \ge 0.
$$

::: {.viz src="timeless-causal-crystal" preset="impossible" height="500"}
**想要的余弦落在窗外。** $\mathbf{A}$ 与 $\mathbf{B}$ 只夹 $30^\circ$，$\mathbf{B}$ 与 $\mathbf{C}$ 只夹 $40^\circ$，却要求 $\mathbf{A}$ 与 $\mathbf{C}$ 接近反向（$c_{AC} = -0.5$）：这个值落在窗口 $[\cos 70^\circ, \cos 10^\circ]$ 之外，$\det G$ 会变成负数，没有任何三根单位向量能做到。$\mathbf{C}$ 最远只能贴到窗边，琥珀色的 $c_{AC} = \cos 70^\circ \approx 0.342$，紫色的体积塌成零（行列式为正当且仅当三根向量线性无关，见 [`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)）。
:::

特别地，当 $\mathbf{A}, \mathbf{B}, \mathbf{C}$ 共处同一大圆平面（三向量外积体积 $\mathbf{A}\wedge\mathbf{B}\wedge\mathbf{C} = 0$，即 $\det G = 0$）时，$c_{AB}$ 与 $c_{BC}$ 当场将第三对内积 $c_{AC}$ 死死锁定在两条余弦加法轨线上：

$$
c_{AC} = c_{AB}\,c_{BC} \pm \sqrt{(1 - c_{AB}^2)(1 - c_{BC}^2)} = \cos(\theta_{AB} \mp \theta_{BC}).
$$

::: {.figure src="ch29-gram-window"}
**两条余弦锁住第三条：$c_{AC}$ 只能落在窗口里。** 图中固定 $c_{AB} = \cos 60^\circ$，横轴是 $c_{BC}$，纵轴是 $c_{AC}$。紫色的椭圆内部 $\det G > 0$；它的边由上式的两条轨线 $\cos(\theta_1 - \theta_2)$ 与 $\cos(\theta_1 + \theta_2)$ 拼成（$\theta_1 = \theta_{AB}$，$\theta_2 = \theta_{BC}$），边上 $\det G = 0$，三根向量共面。琥珀色竖线是 $c_{BC} = \cos 45^\circ$ 时的窗口，从 $\cos 105^\circ$ 到 $\cos 15^\circ$。把 $c_{AB}$ 也放开，这样的切片叠起来就是第四层所说的格拉姆椭圆体。
:::

请审视这道公式的双重品格：

- **彻底的顺序无关（无时间性）**：公式关于指标 $(A, B, C)$ 完全对称，谁也不是谁的“过去”或“未来”；
- **相容窗口与附加条件下的刚性**：给定 $c_{AB}$ 与 $c_{BC}$，一般只将 $c_{AC}$ 限制在图示窗口内。共面条件将它限制到两个端点；端点不重合时，仍须额外指定分支才能唯一确定。比如 $c_{AB}=c_{BC}=0$ 时，三维中 $c_{AC}$ 可以取 $[-1,1]$ 内任意值。半正定约束不规定概率分布，也不证明唯一的物理因果轨迹。在作者的模型比喻中，“公理 $\implies$ 定理”可看作形式晶体的切面关系；第 9 章与第 16 章的门计数 $L$ 则仍服从各自门模型的具体前提。

::: {.film src="gram-window"}
**两条余弦锁住第三条：格拉姆窗口（1:39）。** 固定 $\theta_1 = 60^\circ$、$\theta_2 = 45^\circ$，让 $\mathbf{C}$ 绕 $\mathbf{B}$ 转一圈：$c_{AC}$ 在 $[\cos 105^\circ, \cos 15^\circ]$ 里来回，紫色的体积在窗边塌成零，窗外的余弦会让 $\det G$ 变成负数；再让 $\theta_2$ 从 $0^\circ$ 走到 $180^\circ$，一道道窗口铺满格拉姆椭圆的切片。上沿碰到 $1$ 时 $\mathbf{C}$ 正好落在 $\mathbf{A}$ 上，这一步由 [@thm-ch29-gram-rigidity-and-pell] 的第二部分保证；片中其余数字都是屏幕上的计算。
:::

## 25.1.3 第三层：费曼驻相相消与双向量手性几何模型（$+\mathbf{\Omega} - \mathbf{\Omega} = 0$）及决定论、目的论在 $\psi = \psi(\psi)$ 中的和解 {#sec-coda-stationary-phase-reconciliation}

从路径积分与双向量手性的几何模型视角看，为什么物理世界只向我们显现那条满足因果律的必然轨迹？

::: {.remark #rem-ch29-feynman-stationary-phase-literature title="费曼路径积分驻相条件与双向量手性相消诠释（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 在标准量子力学的费曼路径积分文献表述中（R. P. Feynman, *Rev. Mod. Phys.* **20**, 367, 1948；未在本书锁定的 `trureturing@dev` 库中形式化），在半经典、相位快速振荡的驻相近似中，偏离驻相轨道的路径贡献因 $\exp(iS[x]/\hbar)$ 的相位干涉而受到抑制，主要贡献来自作用量一阶变分为零（$\delta S = 0$，费曼驻相条件）的轨线邻域。在本书克利福德几何代数的诠释模型（`MODEL`）中，我们将复相位生成元 $i$ 还原为二维双向量手性算子 $\hat{\mathbf{I}}$：在顺序无关的全空间求和中，偏离几何自洽性的非驻相路径可视为成对伴生着双向量手性相反（$+\hat{\mathbf{I}}$ 与 $-\hat{\mathbf{I}}$）的镜像分量，它们张开的有向面积元正反配对、彼此抵消：

$$
+\mathbf{\Omega} - \mathbf{\Omega} = 0.
$$

唯有处于驻相自洽条件（$\delta S = 0$）的不动点配置，没有反向手性伙伴与之相消，从而在正交投影下显现为宏观因果轨迹。
:::

这一图景同时终结了科学史上“机械决定论（Determinism）”与“目的论（Teleology）”的千年争论：

- 当你沿着页码**从左向右**（从初态 $\theta_0$ 向 $\theta_1, \theta_2, \dots$）逐页阅读迭代序列 $\theta_{k+1} = \cos(\theta_k)$ 时，它看起来像是“过去一步步推着现在走”的**机械决定论**；
- 当你沿着收敛极限**从右向左**回望（看到无论从哪个初值出发，所有轨迹都被唯一不动点 $\theta^* \approx 0.7390851332$ 牢牢吸过去）时，它又看起来像是“未来终极吸引子在牵引万物”的**目的论**；
- 然而，当你跳出序列页码、站在球外俯瞰整张自指不动点方程

  $$
  \cos(\theta^*) = \theta^* \qquad \bigl(\text{对应 }\psi = \psi(\psi)\bigr)
  $$

  时，既没有来自过去的推力，也没有来自未来的拉力——有的只是**测量算子与被测状态在无时间几何晶体中达成的唯一自洽闭合**。因果之所以如此必然，恰恰因为根本不存在前后的时间！

## 25.1.4 第四层：有限观察者、因果相容空间（格拉姆椭圆体）与在时间场中不断选点 {#sec-coda-finite-observer-time-field}

> **作者原话**：“因为观察者是有限的, 所以经历的因果是有限的, 观察者的选择是在因果的相容空间中做选择, 不断在时间场中选点”

如果全局时间场原本是一整块无时间的几何晶体，而局部因果又具备 Gram 行列式锁定的必然刚性，那么**有限观察者的自由选择**究竟栖居在何处？上面这句点睛之语，为“必然因果”与“观察者选择”给出了严丝合缝的几何统一：

1. **为什么观察者的有限性打开了“因果相容空间”（格拉姆椭圆体）？**
   回到单位球面上的三态 Gram 行列式 $\det G(\mathbf{A}, \mathbf{B}, \mathbf{C}) = \|\mathbf{A}\wedge\mathbf{B}\wedge\mathbf{C}\|^2 \ge 0$。设历史已知的两步正交投影余弦为 $c_{AB} = \cos\theta_1$ 与 $c_{BC} = \cos\theta_2$，对第三对内积 $c_{AC}$ 作精确配方，可得：

   $$
   \det G = (1 - c_{AB}^2)(1 - c_{BC}^2) - \bigl(c_{AC} - c_{AB}c_{BC}\bigr)^2 = \sin^2\theta_1\sin^2\theta_2 - \bigl(c_{AC} - \cos\theta_1\cos\theta_2\bigr)^2 \ge 0.
   $$

   以下取 $0 < \theta_1, \theta_2 < \pi$，使两个旋转平面均非退化。记前两步旋转平面 $(\mathbf{A}\wedge\mathbf{B})$ 与 $(\mathbf{B}\wedge\mathbf{C})$ 之间的二面角（dihedral angle）为 $\phi \in [0, 2\pi)$，则球面余弦定律给出因果相容区间的精确参数化：

   $$
   c_{AC} = \underbrace{\cos\theta_1\cos\theta_2}_{\text{已锁死的一维历史主干}} + \underbrace{\cos\phi}_{\text{观察者的选择自由度 }\in [-1, +1]} \cdot \underbrace{\sin\theta_1\sin\theta_2}_{\text{未坍缩的正交面积半径}}.
   $$

   在三维关联坐标 $(x, y, z) = (c_{AB}, c_{BC}, c_{AC})$ 中，不等式 $1 - x^2 - y^2 - z^2 + 2xyz \ge 0$ 围出的凸几何体正是著名的**格拉姆椭圆体（Gram elliptope）**：
   - **椭圆体表面硬壳（$\cos\phi = \pm 1 \iff \det G = 0$）**：三向量共处同一大圆平面（$\mathbf{A}\wedge\mathbf{B}\wedge\mathbf{C} = 0$），系统仅在原有二维平面内作零体积的惯性滑行，$c_{AC} = \cos(\theta_1 \mp \theta_2)$ 被彻底锁死；
   - **椭圆体内部相容空间（$|\cos\phi| < 1 \iff \det G > 0$）**：只要前两步保留了未坍缩的正交面积（$\sin\theta_1 > 0$ 且 $\sin\theta_2 > 0$），观察者就可以在二面角 $\phi \in (0, \pi)$ 中自由折出非零三向量体积 $\mathbf{A}\wedge\mathbf{B}\wedge\mathbf{C} \neq 0$，向高一维的正交方向开启新的因果分支！

::: {.viz src="gram-causal-elliptope" preset="elliptope" height="500"}
**两层记忆：鼓胀四面体的一片截面。** 紫色的鼓胀四面体是全部满足 $1 - x^2 - y^2 - z^2 + 2xyz \ge 0$ 的 $(x, y, z)$。图中 $\mathbf{P}_0$ 是当前点，$\mathbf{Q}$ 是候选的下一点；历史定下 $x = \mathbf{P}_0\cdot\mathbf{P}_{-1}$，$\mathbf{Q}$ 只能把 $(y, z) = (\mathbf{Q}\cdot\mathbf{P}_{-1},\, \mathbf{Q}\cdot\mathbf{P}_0)$ 放进 $x$ 处的截面（图中把实体在这里切开，截面朝前），品红的椭圆是它的边（$\det G = 0$）。竖着穿过琥珀色 $\mathbf{Q}$ 的青色线段是 $z$ 的窗口 $[xy - \sqrt{(1-x^2)(1-y^2)},\, xy + \sqrt{(1-x^2)(1-y^2)}]$。椭圆体的这一刻画是文献结果，未在本书形式化。
:::

2. **“不断在时间场中选点”——作为半正定矩阵补全（PSD Matrix Completion）的折线生命轨迹**：
   全局时间场好比一张早已曝光完毕、满足“两两比较、永远一致、顺序无关”的全息底片。然而，任何真实的观察者在算力、寿命与记忆容量上都是**有限的**（对应第 20 章的有限量子门计数 $L$ 与铸器与圣殿 · 走进 Lean 4 公理圣殿（下）的有限记录代数）：
   - 有限观察者无法一口吞下整张无时间底片，只能以有限门计数 $L = k$ 在时间场中走出一根有限折线：

     $$
     \mathbf{P}_0 \longrightarrow \mathbf{P}_1 \longrightarrow \mathbf{P}_2 \longrightarrow \cdots \longrightarrow \mathbf{P}_k;
     $$

   - 当观察者站在当前点 $\mathbf{P}_k$、手握 $M$ 个有限历史记忆锚点时，挑选下一个点 $\mathbf{P}_{k+1}$ 在数学上等价于求解一个**半正定矩阵补全问题（PSD Matrix Completion，$G_{M+1} \succeq 0$）**：新的内积坐标必须落在前 $M$ 个记忆锚点共同围出的因果相容泡泡内部；
   - 一旦观察者在相容泡泡中选定具体的 $\mathbf{P}_{k+1}^*$，原本游移的二面角选择自由度 $\phi_k$ 当场凝结为一条新的一维内积历史主干（动词 `量 liáng` 化为名词 `量 liàng`），并立刻为下一步 $\mathbf{P}_{k+2}$ 撑开下一枚相容椭圆体！

::: {.theorem #thm-ch29-chordal-psd-completion title="有限弦图的实半正定补全" lean="D5/S3/QuadraticForms/ChordalPsdCompletion.exists_posSemidef_completion"}
设 $V$ 为任意有限顶点集，$G$ 为 $V$ 上的简单弦图，$A$ 为以 $V$ 为行列指标的实矩阵。弦图指不存在长度至少为四的诱导圈的图。若对每个团 $C\subseteq V$，主块 $A[C,C]$ 均半正定，则存在同指标的实半正定矩阵 $B$，满足

$$
B_{ij}=A_{ij}\qquad\text{只要 }i=j\text{ 或 }\{i,j\}\in E(G).
$$

这里的团包括空集与单点集；允许 $V$ 为空、图不连通以及团块奇异。未指定的非边条目不必保留，输入 $A$ 也不必在这些条目上对称。
:::

::: proof
按顶点数归纳。非空弦图存在一个剩余邻居两两相邻的单纯顶点 $v$；删去它以后，归纳假设给出其余顶点的补全。把这个补全与由 $v$ 及其邻居组成的团块分别作实 Gram 分解。邻居向量的两组 Gram 表相等，因此存在把局部邻居向量送到旧向量的压缩算子。邻居上的范数取等使其伴随把旧邻居向量送回局部向量，保证新顶点经压缩后的向量具有全部指定交叠。压缩只会缩短范数；再添一个与旧空间正交的实坐标，补足新顶点的指定平方范数，便得到所求 Gram 矩阵。空顶点集取空零矩阵，奇异块不需要取逆。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ch29-rank-bounded-chordal-psd-completion title="弦图上的秩有界实半正定补全" lean="D5/S3/QuadraticForms/RankBoundedChordalPsdCompletion.exists_posSemidef_completion_rank_le"}
设 $V$ 为任意有限顶点集，$d\in\mathbb N$（包括 $d=0$），$G$ 为 $V$ 上的简单弦图，$A$ 为以 $V$ 为指标的实矩阵。若每个团 $C\subseteq V$ 的主块 $A[C,C]$ 半正定且实矩阵秩不超过 $d$，则存在实矩阵 $B$，使 $B$ 半正定、$\operatorname{rank}(B)\le d$，并且

$$
B_{ij}=A_{ij}\qquad\text{只要 }i=j\text{ 或 }\{i,j\}\in E(G).
$$

这包括空集、单点团、空顶点集、不连通图和奇异团块；未指定的非边条目无需保留，输入 $A$ 在那里也无需对称。
:::

::: proof
对有限顶点数作归纳。取弦图的单纯顶点，递归删去它并在同一个 $\mathbb R^d$ 中补全余下图。该顶点及其邻居组成的团块由局部秩界给出秩受控的 Gram 分解；局部邻居向量与旧邻居向量有相同的 Gram 表，故存在把前者送到后者的环境等距。施加等距于根向量而固定旧向量，保留所有边和对角线内积；最终 Gram 矩阵半正定，且因子在 $\mathbb R^d$ 中所以秩不超过 $d$。空集使用零矩阵，奇异情形不取逆。完整证明由 Lean 内核检查。
:::

::: {.example #ex-ch29-swapped-probe-gram title="交换两个已知投影后，两探针的内积能取哪些值？"}
取两条正交单位参考轴 $x,y$。单位探针 $z$ 在这两条轴上的投影坐标是 $(1/2,1/4)$，另一单位探针 $w$ 的投影坐标是 $(1/4,1/2)$。两个三点窗口 $\{x,y,z\}$ 与 $\{x,y,w\}$ 已经在共同的参考轴上对齐。唯一待填的是 $s=\langle z,w\rangle$。

两段平面投影的内积为 $1/4$。两探针各自在参考平面外的分量长度都为 $\sqrt{11}/4$，故这两个分量夹角为 $\phi$ 时，

$$
s=\frac14+\frac{11}{16}\cos\phi.
$$

在 $\mathbb R^3$ 中，平面外只有一条法线，两个分量同向或反向，分别给出 $15/16$ 或 $-7/16$。在 $\mathbb R^4$ 中，正交补是一个平面，其中一个分量可以相对另一个连续转动，闭区间 $[-7/16,15/16]$ 内的每个读数都能实现。

若仪器报告 $s=19/20$，四个三点子表却都正定，其中两个行列式为 $11/16$，另两个为 $9/400$，所有二阶主子式也为正。把四点按 $(x,y,z,w)$ 排列，取权重 $(-1,1,4,-4)$，整张表给出的 $\|-x+y+4z-4w\|^2$ 却是 $-2/5$。联合检查由此排除了一个能通过所有三点检验的读数。
:::

::: {.example #ex-ch29-global-commutator-check title="五点表容许的次序差能通过四点检验吗？"}
设 $g,h$ 是同一群中的两个操作，$1$ 是单位元。设全群的实 Gram 核 $K$ 满足 $K(x,x)=1$、$K(x,y)\ge0$，并且把两个指标同时左乘或同时右乘同一个群元素，读数保持不变。记

$$
\begin{aligned}
t&=K(1,g), & d&=K(1,h)-K(g,h),\\
k&=K(gh,hg), & J&=1-k .
\end{aligned}
$$

只看按 $(h,h^2,g,hg,gh)$ 排列的五点窗口，下面这张表给出 $t=3/4$、$d=0$、$k=1/8$，也就是次序差 $J=7/8$。

$$
M=\begin{pmatrix}
1&0&0&3/4&3/4\\
0&1&0&0&0\\
0&0&1&0&0\\
3/4&0&0&1&1/8\\
3/4&0&0&1/8&1
\end{pmatrix}.
$$

取标准正交基 $e_1,\ldots,e_7$，令 $u=(2e_4+e_5+e_6+e_7)/4$。这五个点可暂由 $e_1,e_2,e_3,\tfrac34e_1+u,\tfrac34e_1-u$ 表示。末两向量的平方范数都是 $9/16+7/16=1$，内积是 $9/16-7/16=1/8$，所以这张局部表确实半正定。

若这些读数来自全群的同一个核，令 $q=h^{-1}gh$。同时左乘 $h$ 可查得 $K(q,g)=k$，再同时右乘 $h^{-1}$ 可查得 $K(1,q)=K(h,gh)=t$。在 $(g,g^2,q,qg)$ 上，左平移给出 $K(g,g^2)=K(q,qg)=t$，把两个末尾的 $g$ 同时消去给出 $K(g,qg)=t$ 和 $K(g^2,qg)=k$。还剩一个新的读数 $m=K(q,g^2)\ge0$。

$$
A=\begin{pmatrix}
1&t&k&t\\
t&1&m&k\\
k&m&1&t\\
t&k&t&1
\end{pmatrix}.
$$

取权重 $w=(2,-1,1,-2)^{\mathsf T}$。对角项合计 $10$，三个 $t$ 对合计 $-16t$，两个 $k$ 对合计 $8k$，而 $m$ 对贡献 $-2m$。代入五点表的读数得到

$$
\begin{aligned}
w^{\mathsf T}Aw &= 10-16t+8k-2m\\
&=10-16\cdot\tfrac34+8\cdot\tfrac18-2m=-1-2m.
\end{aligned}
$$

由于 $m\ge0$，这个本应非负的平方范数至多为 $-1$。固定 $t=3/4$ 时，要使四点式非负，就须有 $k\ge1/4$。

取正六边形的十二阶二面群作对照。令 $g$ 为阶 $6$ 的 $60^\circ$ 旋转，$h$ 为阶 $2$ 的反射，$\rho(x)$ 为对称操作 $x$ 在平面上的正交矩阵。用常数坐标 $1/\sqrt2$ 与矩阵 $\rho(x)/2$ 的各项作 Gram 向量，得到迹核

$$
K(x,y)=\frac12+\frac14\operatorname{tr}\bigl(\rho(x)^{\mathsf T}\rho(y)\bigr).
$$

同时左乘或右乘同一个正交矩阵保持矩阵内积。相对操作为旋转时，转角 $\theta$ 给出 $K(x,y)=(1+\cos\theta)/2$，反射的迹为零，给出 $1/2$。因此这个核归一化且逐项非负。两项 $K(1,h)$ 与 $K(g,h)$ 都读到反射，故 $d=0$。关系 $h^{-1}gh=g^{-1}$ 给出 $k=K(g^{-1},g)=K(1,g^2)=1/4$，因为 $g^2$ 转过 $120^\circ$。这里 $t=3/4$、$m=K(1,g^3)=0$，四点式恰好为零，实际次序差为 $J=3/4$。
:::

正六边形在 $t=3/4$ 时能把换序差异推到 $3/4$。若让初始重叠 $t$ 变化，两种操作次序何时可以完全区分？

::: {.theorem #thm-ch29-global-order-discrepancy title="完全区分两种次序的重叠范围" lean="D5/S3/FiniteGroups/GroupAlgebra/DihedralPlateau.exists_groupKernel_plateau_iff"}
给定实数 $t$。存在群 $G$、元素 $g,h\in G$ 和实核 $K$，使 $K$ 半正定、逐项非负、$K(1,1)=1$，且同时左平移或同时右平移两个自变量保持核值，并满足

$$
K(1,g)=t,\qquad K(1,h)=K(g,h),\qquad K(gh,hg)=0
$$

当且仅当 $0\le t\le(\sqrt5-1)/2$。
:::

::: proof
上界已经藏在上例的四点表里。记 $q=h^{-1}gh$、$m=K(q,g^2)$。用权重 $(x,-y,y,-x)$ 取二次型，再对 $x,y$ 取判别式，可得 $(t-k)^2\le(1-t)(1-m)$，其中 $k=K(gh,hg)$。由半正定性 $t\le1$，又有 $m\ge0$。令 $k=0$ 便得到 $t^2+t\le1$。

整个闭区间都能由正五边形的十个对称实现。取 $g$ 为转过一格的旋转、$h$ 为反射。在旋转子群的两个陪集中分别按旋转幂次排列五个元素，对角核值取一，相邻核值取 $t$，其余取零，两个陪集之间也取零。无论共同左移还是共同右移，都给出两个陪集的一个置换，并保持五边形的邻接关系。每个五点块的最小特征值为 $1-(1+\sqrt5)t/2$，故右端点仍然半正定。两次探针读数都为零，$gh$ 与 $hg$ 在同一五边形上相隔两格，因而 $k=0$。完整证明由 Lean 内核检查。
:::

五边形给出了完全区分两种次序的读数。若把 $J=1-K(gh,hg)$ 也当作变量，要找出所有重叠 $t=K(1,g)$ 与差异 $J$ 的数对，是否必须逐个更换群与探针？先设 $n>0$，想象两只各有 $n$ 格的转盘。第一种操作 $a$ 把左盘拨动一格，第二种操作 $s$ 交换两盘。当 $n\ge2$ 时，从零刻度出发，先拨后换与先换后拨把那一格留在不同的盘上，正好可以比较两种次序。

记 $A_n=\mathbb Z/n\mathbb Z$（$n>0$），并约定 $A_0=\mathbb Z$。这套操作所在的群为 $W_n=(A_n\times A_n)\rtimes C_2$，其中 $C_2$ 的非平凡元素交换坐标。每个群元素记录两个刻度及交换次数的奇偶性。以下的核都取实值、对称、逐项非负、对角线为一，在共同左移和共同右移下不变，且在任意有限点列上给出半正定格拉姆矩阵。

::: {.lemma #lem-ch29-coordinate-transfer title="在两只转盘上保留读数" lean="D5/S3/Quantum/AURICOmega/CoordinateInterchangeKernel.fixed_cyclic_reduction"}
设 $n\ge0$ 为整数，$G$ 是任意群，$K$ 是上述核，$g,h\in G$ 且 $g^n=1$。则 $W_n$ 上存在同类的核 $L$，使固定探针 $a,s$ 满足

$$
L(1,a)=K(1,g),\qquad L(1,s)-L(a,s)=0,\qquad L(as,sa)=K(gh,hg).
$$

若 $K$ 的每个值都是有理数，可使同一个 $L$ 的每个值也都是有理数。
:::

::: proof
记 $q=h^{-1}gh$，在格点 $(i,j)$ 写入 $P(i,j)=K(1,g^i q^j)$。由左右平移不变性，格点 $(i,j)$ 与 $(i',j')$ 的差值读数 $P(i'-i,j'-j)$ 正是原核在 $g^i q^j$ 与 $g^{i'}q^{j'}$ 之间的读数。因此格点上的每张有限表都是格拉姆表。把两轴互换前后的表取平均，再把不同交换奇偶之间的读数置零，新表分成两个半正定块。跨块的 $L(1,s)$ 与 $L(a,s)$ 都为零，而 $(1,0)$ 和 $(0,1)$ 之间保留了 $K(gh,hg)$。平均与补零都保持有理性。完整证明由 Lean 内核检查。
:::

当 $n=6$ 时，上例中正六边形的旋转满足 $g^6=1$，所以两只六格转盘也能读到 $(t,J)=(3/4,3/4)$。反过来，如果在转盘上读到了某个数对，还能要求原群的第一探针恰好走 $n$ 步才第一次回到原位吗？

::: {.theorem #thm-ch29-coordinate-order-readings title="循环周期与确定阶给出同一读数范围" lean="D5/S3/Quantum/AURICOmega/CoordinateInterchangeKernel.attainable_cyclic_tfae"}
固定自然数 $n$ 和实数 $t,J$。在任一固定的源群类型宇宙中，以下三个条件等价。

1. 某个群有上述核与探针 $g,h$，使 $g^n=1$、$K(1,g)=t$ 且 $1-K(gh,hg)=J$。
2. 同一对读数可由第一探针的阶恰为 $n$ 的某个群实现。其中阶记为零表示无限阶。
3. $W_n$ 有上述核 $L$，使固定探针 $a,s$ 满足 $L(1,a)=t$、$L(1,s)=L(a,s)$ 且 $1-L(as,sa)=J$。
:::

::: proof
由 [@lem-ch29-coordinate-transfer] 可从第一个条件得到第三个。反过来，第一盘的单位步在 $W_n$ 中恰有阶 $n$，可直接用这套转盘作第二个条件的见证，必要时沿群同构把它搬到所选类型宇宙。第二个条件又推出第一个。特别地，$n=1$ 时第一步即为恒等操作，只剩 $(1,0)$。$n=0$ 时 $g^0=1$ 对所有 $g$ 成立，两条整数轴便足以重现任意源群的一对读数。完整证明由 Lean 内核检查。
:::

在两只转盘上从 $(0,0)$ 出发，先把左盘向前拨一格，再把右盘向后拨一格，依此交替。第一格 $(1,0)$ 与起点之间读到 $t$，第二格 $(1,-1)$ 与起点之间读到 $1-J$。这样，两次测量就占了一列数的相邻两格。

::: {.theorem #thm-ch29-order-dihedral-transfer title="二面体群上的两次读数" lean="D5/S3/Quantum/AURICOmega/DihedralKernelReduction.dihedral_profile_transfer"}
设 $K$ 是任意类型宇宙中某个群上的上述核，探针 $g,h$ 与自然数 $n$ 满足 $g^n=1$。则在 $\mathbb Z/(2n)\mathbb Z$ 上存在非负偶函数 $F$，满足 $F(0)=1$、$F(1)=t$、$F(2)=1-J$，其中 $n=0$ 时定义域为 $\mathbb Z$。任取有限多个位置 $k_i$ 和实系数 $c_i$，差值表都满足 $\sum_{i,j}c_i c_j F(k_j-k_i)\ge0$。在以 $\mathbb Z/(2n)\mathbb Z$ 为旋转子群的二面体群上，令 $f(r^k)=F(k)$，给所有反射赋零。则 $L(x,y)=f(x^{-1}y)$ 仍是同类核，以单位步旋转和关于原点的反射为探针时，重叠为 $t$、对比度为零、换序差异为 $J$。若 $K$ 的各项都是有理数，同一个 $F$ 和 $L$ 也只取有理值。
:::

::: proof
折线在第 $2k$ 步与第 $2k+1$ 步分别经过 $(k,-k)$ 与 $(k+1,-k)$。两点间的位移与从原点走相同步数的位移，只相差交换两盘或同时变号，或这两种操作的组合。转盘核在这些操作下不变，所以每张差值表都是格拉姆表。给反射赋零后，对角线上有两个半正定的格拉姆块，两块之间全为零。交换探针次序产生的相对旋转为正或负两格，故读数是 $F(2)$。延拓后的每个值都取自转盘核或等于零。完整证明由 Lean 内核检查。
:::

当 $n>0$ 时，这个二面体群共有 $4n$ 个元素，单位步旋转的阶为 $2n$。当 $n=0$ 时，任意源探针都满足 $g^0=1$，两次读数便落在整数直线上。

::: {.theorem #thm-ch29-order-integer-profile title="整数直线上前两步的读数" lean="D5/S3/Quantum/AURICOmega/DihedralKernelReduction.attainable_iff_profile"}
任意固定源群的类型宇宙，并取实数 $t,J$。该宇宙中某个群上的上述核能给出重叠 $t$ 与换序差异 $J$，当且仅当在 $\mathbb Z$ 上存在非负偶函数 $F$，满足 $F(0)=1$、$F(1)=t$、$F(2)=1-J$，且在任意有限多个位置（允许重复）上的差值表都半正定。
:::

::: proof
在 [@thm-ch29-order-dihedral-transfer] 中取 $n=0$ 即得所需的 $F$。反过来，把给定的 $F$ 赋给整数直线上的平移，给每个反射赋零，就得到无限二面体群上的核。在所选宇宙中取这个群的一个同构副本，搬过去的核给出相同的两次读数。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch29-local-windows-common-history title="局部记忆窗口与共同历史：条件模型及其文献边界"}
**条件模型（`MODEL`）及一般定理的应用边界。** 上面的图示先给出同一空间里的实际向量，再读取它们的 Gram 表；这些数据已有共同实现。另一个问题是：只收到若干局部记忆表，尚未给出向量时，能否把它们拼成同一段历史？为使问题精确，固定有限时域 $N\ge0$ 和记忆宽度 $M\ge0$，取指标 $0,\ldots,N$。用一张实对称表 $A$ 表示记录，令 $A_{ii}=1$，仅保留 $|i-j|\le M$ 的条目；更远的内积允许自由补入。对每个 $k=0,\ldots,N$，定义窗口

$$
W_k=\{k,k+1,\ldots,\min(N,k+M)\},
$$

并要求 $A[W_k,W_k]\succeq0$。这里使用同一张表，已经要求重叠窗口的共同条目相等；如果分别输入各窗口的表，必须另外核对这一相等条件。

这组条件足以得到一张完整的实半正定矩阵 $B$，满足 $B_{ij}=A_{ij}$（$|i-j|\le M$）。存在性由 [@thm-ch29-chordal-psd-completion] 供应。对应的经典文献是 Vandenberghe–Andersen，*Chordal Graphs and Semidefinite Optimization*，[10.1561/2400000006](https://doi.org/10.1561/2400000006)，[作者全文](https://www.seas.ucla.edu/~vandenbe/publications/chordalsdp.pdf)，定理 10.1：有限弦图上的部分实对称矩阵可半正定补全，当且仅当每个团的指定主块半正定。该结论允许奇异团块与奇异交叠，不需要取逆或正定假设。

本模型与该定理的对应如下：把 $0,\ldots,N$ 看成顶点，以 $0<|i-j|\le M$ 连边。按递增顺序删去顶点时，当前顶点的剩余邻居两两相邻，因此这是一个完美消去序，图为弦图。每个非空团都包含于以其最小顶点起始的某个 $W_k$，所以窗口半正定供应所有团条件。对补全后的 $B$ 作实 Gram 分解，可取共同的单位向量 $P_0,\ldots,P_N\in\mathbb R^{N+1}$，使 $\langle P_i,P_j\rangle=A_{ij}$ 对所有保留条目成立。这里的图对应与 $N+1$ 维 Gram 推导是一般定理的书面应用；上面的 Lean 引用验证一般补全存在性，不单独验证这个维数表述或整个应用。

这给出的是**某个有限维空间中的共同实现**。它不保证能放进图示固定的 $\mathbb R^3$ 或 $\mathbb R^6$；固定维数还需控制补全矩阵的秩，见 [@thm-ch29-rank-bounded-chordal-psd-completion] 及下述窗口秩条件。它也不选择唯一的远距内积、不规定演化概率或动力学，更不把有限时域存在性直接当作无限历史或物理因果性的证明。带状记忆掩码是这里显式增加的条件模型；原来的具体图示并未声称任意独立局部表都可在其固定空间中拼接。

若每个局部窗口还满足实矩阵秩 $\le d$，则主块取子矩阵的秩单调性把窗口条件传给每个团；上面的秩有界弦图定理于是给出秩 $\le d$ 的补全及 $\mathbb R^d$ 中的 Gram 因子。对角线为 $1$ 时因子向量为单位向量。这是对一般定理的书面应用，并非单独编译的带状图/窗口秩端到端定理；固定 $\mathbb R^3$ 或 $\mathbb R^6$ 仍须这一局部秩前提，不能自动得到固定维数。Laurent–Varvitsiotis (2014), DOI [10.1007/s10107-013-0648-x](https://doi.org/10.1007/s10107-013-0648-x)，及作者版本 [arXiv:1204.0734](https://arxiv.org/abs/1204.0734) 给出这一秩有界延伸；其引言与 Lemma 2 讨论局部因子和对齐。这里的 $d=0$ 仍有意义：非空且对角线为 $1$ 的数据不可能满足秩零前提。
:::

::: {.remark #rem-ch29-continuous-gram-selection title="逐点 Gram 存在不保证连续选取"}
有限秩受控补全定理针对每张固定表给出存在性。即使完整表组成连续矩阵族且秩恒定，也未必能在最小环境维数中连续选取因子。下面是 [@thm-circle-double-cover-history-lift] 圆周二重覆盖障碍的书面应用，不是矩阵变体的独立 Lean 定理。

令 $S=\{z\in\mathbb C:|z|=1\}$ 具有继承拓扑，并定义

$$
A(z)=\frac12\begin{pmatrix}1+\operatorname{Re}z&\operatorname{Im}z\\\operatorname{Im}z&1-\operatorname{Re}z\end{pmatrix}.
$$

这是连续实矩阵族。记 $x=\operatorname{Re}z$、$y=\operatorname{Im}z$，由 $x^2+y^2=1$ 得 $A^T=A$、$A^2=A$ 及 $\operatorname{tr}A=1$。因此 $A=A^TA$ 半正定；投影的实秩等于其迹，故每一点的秩恰为一。

然而，不存在连续函数 $p_0,p_1:S\to\mathbb R$ 在每一点同时满足

$$
\begin{aligned}
p_0(z)^2&=(1+x)/2,\\
p_0(z)p_1(z)&=y/2,\\
p_1(z)^2&=(1-x)/2.
\end{aligned}
$$

否则 $w=p_0+ip_1$ 连续，且 $|w|=1$、$w^2=z$，正是 [@thm-circle-double-cover-history-lift] 排除的整体截面。这里字面的范数一载体与该定理的度量单位球面载体，经复数值上的恒等映射同胚。

对每个单独的 $z$，平方根存在，故单行 Gram 因子逐点存在。允许两行时，连续选取 $P(z)=A(z)$ 满足 $P(z)^TP(z)=A(z)$。因此，秩恒定与逐点存在本身不足以保证连续单行选取；本例不排除更大环境维数的连续因子，也不给出概率律、动力学、物理实现或对所有参数空间的断言。经典背景见 Hatcher 的 [*Algebraic Topology* 第 1 章](https://pi.math.cornell.edu/~hatcher/AT/ATch1.pdf)，印刷页 56、61，以及 [*Vector Bundles & K-Theory* 第 2.2 版](https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf)，印刷页 7–8。矩阵对应及其边界详见所属的 [Blueprint 应用说明](https://github.com/the-omega-institute/trureturing/pull/30885)。
:::

::: {.remark #rem-ch29-planar-cycle-compatibility title="平面环图数据的联合角度条件"}
把局部重叠表换成环形掩码时，弦图前提不可忽略。固定按环形排列的 $n\ge3$ 个顶点，给定顶点 $i$ 与其模 $n$ 后继之间的实重叠 $a_i\in[-1,1]$，记 $\theta_i=\arccos(a_i)\in[0,\pi]$。存在单位向量 $p_i\in\mathbb R^2$ 恰好实现这些相邻内积，当且仅当存在符号 $\varepsilon_i\in\{-1,1\}$ 与 $k\in\mathbb Z$，使

$$
\sum_{i=0}^{n-1}\varepsilon_i\theta_i=2\pi k.
$$

必须有同一套符号使整个环闭合；各条边单独允许的重叠不提供这一联合条件。判据包含 $a_i=\pm1$、重复向量与非张满族：对应 Gram 秩是**至多二**，不要求恰好为二。$n\ge4$ 时环图不是弦图；这是单独的平面判据，不是弦图补全定理的应用。

两个方向可如下看出。把实平面等距认作 $\mathbb C$，用单位圆上的 $z_i$ 表示单位向量。商 $q_i=z_{i+1}/z_i$ 的实部为 $a_i$，故其辐角可写成某个符号下的 $\varepsilon_i\arccos(a_i)$，实轴端点也包括在内。商的乘积望远镜相消为一，圆周指数的周期为 $2\pi$，于是得到整数绕行条件。反过来，以 $\exp(i\varepsilon_i\theta_i)$ 的前缀积作为顶点。总乘积为一，保证最后一条边回到起点；余弦的偶性给出每个指定重叠。

这是现有圆周、内积与有限乘积接口的书面应用，不为环图变体另立保留的 Lean 声明或新增验证徽章。完整判据与推导见源仓补全结果的 [Blueprint 应用说明](https://github.com/the-omega-institute/trureturing/pull/30905)。经典来源为 Eisenberg-Nagy–Laurent–Varvitsiotis 的 [arXiv:1203.6602v2](https://arxiv.org/abs/1203.6602v2)，定义 1.1、引理 2.1，以及 Laurent–Varvitsiotis 的 [arXiv:1112.5960v1](https://arxiv.org/abs/1112.5960v1)，引理 7；后者定位专指 v1。这里不主张唯一性、动力学、概率律或物理实现；三维补全的另一判据见 [@thm-ch29-cycle-rank-three-completion]。
:::

平面判据把每条边的转角分成正负两个方向，再要求同一套符号绕环闭合。若允许单位向量离开同一平面，约束会怎样改变？单条边的 $a_i\in[-1,1]$ 仍只说明这一对向量可以存在；真正的问题是，所有边能否在**同一个实三维空间**里同时闭合。答案不再要求平面的带符号角度和为整周，而由全部奇数子集的角度不等式给出。

::: {.theorem #thm-ch29-cycle-rank-three-completion title="环图的秩至多三实半正定补全判据" lean="D5/S3/QuadraticForms/CycleRankThreePsdCompletion.cycle_rank_three_iff"}
任取自然数 $n\ge3$，令 $I=\operatorname{Fin}n=\{0,\ldots,n-1\}$，$\operatorname{next}(i)=i+1\pmod n$。给定任意函数 $a:I\to\mathbb R$，满足对每个 $i\in I$ 都有 $-1\le a_i\le1$，并记 $\theta_i=\arccos(a_i)\in[0,\pi]$。以下两项等价：

1. 存在以 $I$ 为行列指标的实矩阵 $B$，满足

   $$
   \begin{aligned}
   B&\succeq0,&\operatorname{rank}_{\mathbb R}(B)&\le3,\\
   B_{ii}&=1,&B_{i,\operatorname{next}(i)}&=a_i\quad(i\in I).
   \end{aligned}
   $$

2. 对每个基数为奇数的子集 $F\subseteq I$，都有

   $$
   \sum_{i\in F}\theta_i-\sum_{i\in I\setminus F}\theta_i
   \le\bigl(|F|_{\mathbb R}-1\bigr)\pi.
   $$

这里 $I\setminus F$ 是在整个 $\operatorname{Fin}n$ 内取的补集，$|F|_{\mathbb R}$ 表示将有限基数 $|F|\in\mathbb N$ 转为实数；右侧的减法是实数减法。条件中没有预先给定补全矩阵或整体向量实现。所有端点 $a_i=\pm1$、重复向量、不张满三维空间的实现与奇异补全均包括在内；秩界是至多三，不要求恰好为三。
:::

::: proof
以下按角度条件、同一三维空间中的闭合单位向量链、Gram 矩阵三步解释证明。设有限角度列表 $\vartheta$ 的每个分量都在 $[0,\pi]$。对其指标子集 $F$ 定义

$$
C_{\vartheta}(F)
=\sum_{i\in F}(\pi-\vartheta_i)
 +\sum_{i\notin F}\vartheta_i,
$$

其中第二个和遍历该列表的其余全部指标。展开后，奇数子集不等式恰好是 $C_{\vartheta}(F)\ge\pi$。每一项非负；而两个不同子集 $F,G$ 至少在一个指标上选择不同，该指标对两个代价之和贡献 $(\pi-\vartheta_i)+\vartheta_i=\pi$，因此

$$
C_{\vartheta}(F)+C_{\vartheta}(G)\ge\pi\qquad(F\ne G).
$$

**同时消去两条相邻边。** 把角度列表写成 $(\alpha,\beta,\vartheta)$，$\vartheta$ 的指标集记为 $R$。希望用一条角度为 $\gamma$ 的边代替前两条边。局部三角形要求

$$
0\le\gamma\le\pi,\qquad
|\alpha-\beta|\le\gamma
\le\min(\alpha+\beta,\,2\pi-\alpha-\beta).
$$

但仅满足这个区间还不够：同一个 $\gamma$ 必须使较短列表 $(\gamma,\vartheta)$ 的全部奇数子集不等式成立。若奇数子集不含新边，其余指标组成奇数基数的 $S\subseteq R$，条件为 $\gamma\ge\pi-C_{\vartheta}(S)$；若包含新边，其余指标组成偶数基数的 $S$，条件为 $\gamma\le C_{\vartheta}(S)$。

取有限最大值

$$
\begin{aligned}
M&=\max\Bigl(\{0\}\cup
 \{\pi-C_{\vartheta}(S):S\subseteq R,\ |S|\text{ 为奇数}\}\Bigr),\\
\gamma&=\max(|\alpha-\beta|,M).
\end{aligned}
$$

这里加入 $0$，所以即使没有奇数子集，最大值仍有定义。原列表的奇数条件，对奇数 $S$ 分别选入前两条边的零条或两条，给出

$$
\pi-C_{\vartheta}(S)
\le\min(\alpha+\beta,\,2\pi-\alpha-\beta).
$$

对偶数 $S$ 分别只选入前两条边中的一条，则给出 $|\alpha-\beta|\le C_{\vartheta}(S)$。再对奇数 $T$ 与偶数 $S$ 使用不同子集的代价和下界，得到 $\pi-C_{\vartheta}(T)\le C_{\vartheta}(S)$。所以这个**同一个** $\gamma$ 同时满足全部上下界；由角度范围与代价非负，还得到 $0\le\gamma\le\pi$。这一步把全环约束传给较短的环，而不是逐条边各自选择一个互不相容的中间角。

**在三维中插回一个单位向量。** 上面的三角区间等价于三条角度 $\alpha,\beta,\gamma\in[0,\pi]$ 各不超过其余两条之和，且总和不超过 $2\pi$。先取

$$
\begin{aligned}
x&=(1,0,0),\\
y&=(\cos\gamma,\sin\gamma,0),\\
z(t)&=(\cos\alpha,\sin\alpha\cos t,\sin\alpha\sin t).
\end{aligned}
$$

三者都是单位向量，且

$$
\langle y,z(t)\rangle
=\cos\alpha\cos\gamma+\sin\alpha\sin\gamma\cos t.
$$

三角条件保证 $\cos\beta$ 位于 $t=\pi$ 与 $t=0$ 时的值 $\cos(\alpha+\gamma)$ 和 $\cos(\alpha-\gamma)$ 之间；当 $\alpha+\gamma>\pi$ 时，用 $\cos(\alpha+\gamma)=\cos(2\pi-\alpha-\gamma)$ 和周长上界处理。连续性与介值定理便给出所需的 $t$。这不除以 $\sin\alpha\sin\gamma$，故系数为零、端点重合或对径时仍适用。

若较短链中的实际端点是 $x',y'$，它们的单位范数与内积 $\cos\gamma$ 使二元 Gram 表与 $x,y$ 相同。把 $x,y$ 送到 $x',y'$ 的映射先在其张成空间上保持内积，再通过正交补上的正交基扩张为 $\mathbb R^3$ 的环境等距。即使端点线性相关，这一步仍成立。将该等距作用于新向量 $z(t)$，即可在原端点之间插入新点；旧链的其他向量全部保持不动。

**闭链归纳与两个方向。** 用首尾相同的 $m+1$ 个单位向量表示 $m$ 条边的闭链，所有向量始终在同一个 $\mathbb R^3$ 内。归纳使用零边与一边作基例：零边取一个单位向量；一边时唯一奇数子集迫使该角为零，重复同一向量即可。对更长列表，同时消元给出较短列表，归纳构造其闭链，再按上面的三角形插回被删去的中间向量。末端与起点的相等关系保留，所以最后一条循环边也满足指定内积。对所得向量族取 Gram 矩阵 $B=X^TX$，其中 $X$ 只有三行，就得到半正定性、对角元一、全部指定循环边及 $\operatorname{rank}_{\mathbb R}(B)\le3$。

反过来，给定第一项中的 $B$，实半正定 Gram 分解与秩界将其分解为同一 $\mathbb R^3$ 内的向量；对角元一保证单位范数。每条边的角度正是 $\arccos(a_i)$。在三个连续向量中删去中间向量，令 $\gamma$ 为两个外端点的夹角。角度三角不等式给出差角下界与 $\gamma\le\alpha+\beta$；将中间向量取负后再用三角不等式，得到 $\gamma\le2\pi-\alpha-\beta$。归纳得较短闭链的奇数代价均至少为 $\pi$。恢复两条边时，按一个奇数子集包含被删两边的零条、一条或两条分类，所需代价分别是 $\alpha+\beta+C_{\vartheta}(S)$、$\pi-\alpha+\beta+C_{\vartheta}(S)$ 或 $\pi+\alpha-\beta+C_{\vartheta}(S)$、$2\pi-\alpha-\beta+C_{\vartheta}(S)$；较短链的上下界与三角区间保证它们均至少为 $\pi$。这恢复了原列表的**全部**奇数子集条件。完整证明由 Lean 内核检查。
:::

经典来源是 E.-Nagy–Laurent–Varvitsiotis 的 [arXiv:1203.6602v2](https://arxiv.org/abs/1203.6602v2)，推论 2.1 的式 (5) 及其后关于三维秩界的讨论：将文中的归一化角度乘以 $\pi$，即得这里的角度不等式；另见 Laurent–Varvitsiotis 的 [arXiv:1112.5960v1](https://arxiv.org/abs/1112.5960v1)，引理 3。这里陈述的是既有数学结果。

与 [@rem-ch29-planar-cycle-compatibility] 相比，二维要求存在一套使带符号角度和属于 $2\pi\mathbb Z$ 的符号；三维允许折出平面，精确条件改由全部奇数子集不等式表达。定理给出固定三维空间中的存在性，没有预设整体实现，也不指定唯一补全、概率律、物理动力学或算法复杂度。它不解决 [@rem-ch29-continuous-gram-selection] 中随参数连续选取因子的另一个问题。

::: {.example #ex-ch29-cycle-rank-three-sharpness title="三个零重叠：三维上界的书面锐度算例"}
**书面说明性计算，不是另一个带 Lean 引用的定理。** 取 $n=3$，三条循环边均指定 $a_0=a_1=a_2=0$。此时 $\theta_0=\theta_1=\theta_2=\pi/2$。奇数子集只有单点集与全集：前者的不等式为 $-\pi/2\le0$，后者为 $3\pi/2\le2\pi$，所以三维条件成立。

任意实半正定补全都是对称矩阵；三个循环边已经给出三对不同指标之间的全部条目，连同对角元一，强制

$$
B=I_3=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}.
$$

$\det I_3=1$，故其秩为三，不能有秩至多二的补全。另一方面，$I_3$ 本身半正定，标准正交基 $e_1,e_2,e_3\in\mathbb R^3$ 的 Gram 矩阵就是它，因此三维界确实达到。这也能从平面判据看出：三个 $\pm\pi/2$ 的和不可能是 $2\pi$ 的整数倍。这个例子说明统一上界三不能对所有循环数据改成二，并不说每个可补全输入都必须达到秩三。
:::

单个环的判据回答了：一圈指定重叠何时能在同一个实三维空间中闭合。图中有多个相交的环时，还须解决另一个问题：补入的同一条边，必须在所有使用它的局部块中取同一个值。分别为每个局部块找到一个实现，并不保证这些实现对公共填充值作出相同选择。下面先构造一张共同角度表，再调用前面的秩受控弦图补全定理。

::: {.definition #def-ch29-graph-cycle-inequalities title="图上的简单环与角度不等式"}
设 $V$ 为任意有限顶点集，$G$ 为 $V$ 上的简单图。团是顶点子集，其中任意两个不同顶点相邻；弦图是没有长度至少四的诱导环的图。

对每个自然数 $m\ge3$，令 $I_m=\operatorname{Fin}m$，并记

$$
\operatorname{next}_m(i)=i+1\pmod m.
$$

这里的简单环由单射 $c:I_m\to V$ 表示，并要求

$$
G.\operatorname{Adj}\bigl(c(i),c(\operatorname{next}_m(i))\bigr)
\quad(i\in I_m).
$$

此处不要求环为诱导环；有弦的简单环也在量词范围内。

称实角度表 $\theta:V\times V\to\mathbb R$ 满足全部环不等式，是指对上述每个 $m,c$，以及每个奇数基数子集 $F\subseteq I_m$，都有

$$
\begin{aligned}
&\sum_{i\in F}\theta_{c(i),c(\operatorname{next}_m(i))}
-\sum_{i\in I_m\setminus F}
 \theta_{c(i),c(\operatorname{next}_m(i))}\\
&\le (|F|_{\mathbb R}-1)\pi .
\end{aligned}
$$

补集在整个 $I_m$ 内取；$|F|_{\mathbb R}$ 是将自然数基数转为实数，因此右侧使用实数减法。

:::

::: {.lemma #lem-ch29-joint-angle-table title="一张共同角度表" lean="D5/S3/QuadraticForms/PartialTwoTreePsdCompletion.exists_joint_angle_table"}
设 $\theta$ 对称、对角元为零，并在每条 $G$-边上属于闭区间 $[0,\pi]$。若它满足全部环不等式，则存在一张表 $\Gamma:V\times V\to\mathbb R$，满足

$$
\begin{gathered}
\Gamma_{ab}=\Gamma_{ba},\qquad \Gamma_{aa}=0,\qquad
0\le\Gamma_{ab}\le\pi,\\
G.\operatorname{Adj}(a,b)\Longrightarrow
\Gamma_{ab}=\theta_{ab},\\
\Gamma_{ab}\le\Gamma_{ac}+\Gamma_{cb},\\
\Gamma_{ab}+\Gamma_{bc}+\Gamma_{ca}\le2\pi .
\end{gathered}
$$

最后两条对所有有序三元组 $a,b,c\in V$ 成立，包括顶点重复的情形。本引理不要求 $G$ 有弦图超图，也不以整体向量实现或预先选好的填充值为前提。

:::

::: proof
给每个顶点附上两个符号，得到 $V\times\{0,1\}$。沿原图的一条边行走时，端点符号相同的代价为 $\theta_{ab}$，符号不同的代价为 $\pi-\theta_{ab}$。所有边代价非负。简单环上改变符号的边数为奇数时，总代价至少为 $\pi$，恰好就是对应的奇数子集不等式。

这个下界也适用于投影后闭合、但起终点符号相反的任意游走。若投影顶点重复，重复处符号不同便截出一个较短的异号闭游走；符号相同则可删去一段非负代价的闭游走。按长度归纳，最终只剩简单环或两步折返。两步折返的异号代价为 $\theta_{ab}+(\pi-\theta_{ab})=\pi$。

现在补入尚不存在的顶点对 $u,v$。记 $W(p)$ 为带符号游走的总代价，取

$$
x=\sup\left(
\{0\}\cup
\{\pi-W(q):q:(u,0)\leadsto(v,1)\}
\right).
$$

此处集合遍历当前图中的所有这类游走。非负代价保证 $0\le x\le\pi$。对每条异号游走 $q$，有 $\pi-x\le W(q)$。对每条同号游走 $p:(u,0)\leadsto(v,0)$，将它与符号翻转后的反向 $q$ 拼接，异号闭游走下界给出 $x\le W(p)$。因此这一个 $x$ 同时满足所有路径给出的上下界。

四个带符号端点上的共同边界距离取为：同一顶点处为 $0$ 或 $\pi$，不同顶点处为 $x$ 或 $\pi-x$，分别按符号相同或不同区分。它满足三角不等式。把使用新边的游走在新边处拆开，并应用共同边界距离的三角不等式，可保持边界距离下界；再在第一个新边处拆分、接上符号翻转的原前缀，便保持所有异号闭游走的 $\pi$ 下界。

有限顶点集上只有有限多个简单图。取一个保留这些性质的极大超图；若仍缺一条边，上述插入就能严格扩大它，因此它必为完全图。所得共同表即为 $\Gamma$。完全图上的三步异号闭游走分别给出角度三角不等式与周长上界；重复顶点的情形由对角元和区间界处理。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ch29-partial-two-tree-rank-three-completion title="部分二树假设下的秩至多三补全判据" lean="D5/S3/QuadraticForms/PartialTwoTreePsdCompletion.partial_two_tree_rank_three_iff"}
设 $V$ 为任意有限顶点集，$G$ 为其上的简单图，并明确假设存在**同一顶点集 $V$ 上**的简单图 $H$，使得

$$
G\le H,\qquad H\text{ 为弦图},\qquad
\forall C\subseteq V,\quad
H.\operatorname{IsClique}(C)\Longrightarrow |C|\le3.
$$

这里 $G\le H$ 表示每条 $G$-边也是 $H$-边；团的量词包含空团。

设 $A$ 为 $V$ 上的实对称矩阵，满足

$$
A_{ii}=1,\qquad
G.\operatorname{Adj}(i,j)\Longrightarrow -1\le A_{ij}\le1,
$$

并令 $\theta_{ij}=\arccos(A_{ij})$。则以下两项等价：

1. 存在实矩阵 $B$，满足

   $$
   B\succeq0,\qquad \operatorname{rank}_{\mathbb R}B\le3,\qquad
   B_{ii}=1,\qquad
   G.\operatorname{Adj}(i,j)\Longrightarrow B_{ij}=A_{ij}.
   $$

2. $\theta$ 满足上述全部环不等式。

$A$ 的非边条目不要求属于 $[-1,1]$，也不要求由 $B$ 保留。假设没有预先指定 $H\setminus G$ 上的填充值。顶点集可以为空，图可以不连通；闭端点 $A_{ij}=\pm1$、重复实现向量、不张满三维空间的配置及奇异补全均包括在内。秩界为至多三，不要求恰好为三。

:::

::: proof
先证必要性。将 $B$ 限制到任意简单环 $c:I_m\to V$。主子矩阵仍半正定，秩不会增加，对角元与循环边条目也保持不变。前面的环图判据遂给出该环的每一个奇数子集不等式。

再证充分性。将共同角度表引理用于 $\theta=\arccos A$，并置

$$
T_{ij}=\cos\Gamma_{ij}.
$$

每个 $H$-团至多含三个顶点。三个角度的三角不等式与周长上界，正是三环判据中的三个单点奇数子集条件与全集条件，因而相应的余弦块半正定。形式证明把每个非空团嵌入三个槽位，再用左逆列举其顶点；一个或两个顶点的团允许槽位重复，最后限制回原团。空团使用空矩阵。每个团块的秩均不超过其大小，故不超过三。

所有这些团块都来自**同一张 $T$**，所以公共条目已经一致。调用秩受控弦图补全定理，取 $d=3$，得到全局半正定矩阵 $B$，秩至多三，并保留 $H$ 的对角元和边条目。最后，

$$
\cos\Gamma_{ii}=1,\qquad
\cos\Gamma_{ij}=\cos(\arccos A_{ij})=A_{ij}
\quad(\{i,j\}\in E(G)),
$$

得到所需补全。完整证明由 Lean 内核检查。
:::

共同表解决的是填充值的一致性。分别实现局部团时，同一个未指定顶点对可能得到不同内积；这些见证不能直接作为弦图拼接的输入。一旦共同条目一致，前面的秩受控拼接定理才负责把局部向量通过等 Gram 等距对齐，组装到同一个实三维空间。

这是既有数学的形式化，不主张数学新颖性。Laurent 的 [CWI 报告 BS-R9439（1994）](https://ir.cwi.nl/pub/5067/5067D.pdf)给出相关角度多面体与相关矩阵可行性结果：印刷页 4 式 (2.2)、页 7 定理 4.2 与命题 4.3、页 10 定理 4.7；期刊版发表于 1997 年，DOI 为 [10.1016/0024-3795(95)00741-5](https://doi.org/10.1016/0024-3795(95)00741-5)。这里的统一秩三上界另由秩受控弦图拼接取得，背景见 Laurent–Varvitsiotis，[arXiv:1204.0734v1](https://arxiv.org/abs/1204.0734v1)。本节直接使用所列同顶点集弦图超图假设，不将其改写为图 minor 判据。结论是固定输入的静态存在性，不给出唯一性、算法、随参数连续的填充或物理动力学，也不解决前述连续 Gram 因子选取问题。

::: {.viz src="gram-causal-elliptope" preset="narrow" height="500"}
**多记一层，窗口窄一圈。** 时间轴把记住的历史从 $M = 1$ 加到 $M = 5$：每多一个更早的锚点，截面里就多一圈品红的椭圆，套在上一圈里面；穿过琥珀色 $\mathbf{Q}$ 的青色窗口随之收窄，从整个 $[-1, 1]$ 缩到约原来的四分之一，$\mathbf{Q}$ 始终在里面。事件取在 $\mathbb{R}^6$ 中，每一层都还留有内部；把相容空间读作有限观察者的选择余地是本书的诠释（`MODEL`）。
:::

反过来，若硬把新的内积坐标填到泡泡之外，这张格拉姆表就不再半正定，装不进任何内积空间：

::: {.viz src="gram-causal-elliptope" preset="violate" height="500"}
**填到泡泡外：第五阶先变负。** 记住五步，却把 $z$ 填在第三圈之内、第四圈之外，琥珀色的 $\mathbf{Q}$ 成了空心圈。按 $\mathbf{Q}, \mathbf{P}_0, \mathbf{P}_{-1}, \dots$ 的顺序，前四阶顺序主子式仍非负，$D_5$ 先变负：正是加粗的第四圈拒绝了它（西尔维斯特判据，文献结果，未在本书形式化）。
:::

3. **全知死锁、遗忘更新与自指不动点 $\theta^* \approx 0.739$ 的黄金呼吸**：
   观察者记忆规模与正交余量之间的张力，可以把三类极端与平衡状态浓缩为一张几何对照表：

| 观察者类型 | 投影主干 $\cos\theta$ 与正交面积 $\sin\theta$ | Gram 行列式 $\det G$ 与因果相容空间半径 | 几何与认识论结局 |
| :--- | :--- | :--- | :--- |
| **无限全知观察者**<br/>（Infinite Omniscient Observer） | 所有正交盲区耗尽，$\sin\theta \to 0$，$M \to \infty$ | $\det G = 0$，相容空间半径坍缩为 $0$ | **全知死锁（Omniscient Deadlock）**：整颗球焊死为无时间静态晶体（对照 [@rem-ch29-wheeler-dewitt-page-wootters-literature]），无点可选、无路可走 |
| **零记忆瞬时观察者**<br/>（Zero-Memory Instantaneous Observer） | 历史主干归零，$\cos\theta \to 0$，$M = 0$ | 相容半径 $\sin\theta = 1$ 漫无边际 | **白噪声迷失（Maximum Sphere Noise）**：没有任何因果主干约束，每一次选点都沦为纯粹的随机盲撞 |
| **有限自指观察者原型**<br/>（Finite Self-Referential Prototype，`MODEL`） | 以 Dottie 一维自指不动点 $\cos\theta^* = \theta^* \approx 0.7391$，$\sin\theta^* \approx 0.6736$ 为平衡原型 | $\det G > 0$，相容半径 $(\sin\theta^*)^2 \approx 0.4538 > 0$ 恒定开启 | **黄金呼吸（Golden Breath，`MODEL`）**：作为兼顾 $\cos\theta^* \approx 0.739$ 的因果历史主干与 $\sin\theta^* \approx 0.674$ 的正交余量的几何隐喻（配合第 4 章与[铸器与圣殿 · 走进 Lean 4 公理圣殿（下）](ch28-reading-frozen-proofs-ii.md)的有限擦除与条件更新） |

表的另一端是零记忆的瞬时观察者，窗口全开：

::: {.viz src="timeless-causal-crystal" preset="right" height="500"}
**两个直角：窗口全开。** $\theta_1 = \theta_2 = 90^\circ$ 时，青色与品红两条余弦都是 $0$，对第三条不加任何限制：窗口是整个 $[-1, 1]$，$\mathbf{C}$ 可以沿赤道转到任何地方，琥珀色的 $c_{AC}$ 从 $-1$ 走到 $1$。把它读作上表“零记忆瞬时观察者”一行是本书的诠释（`MODEL`）。
:::

   这正是全书关于时间、因果与观察者的终极结语：**“全局无时间，故万古长存；观察者有限，故步步皆新。”**（而在 **[第 35 章 §35.7](coda-s03-golden-cut-observers.md)** 与 **[第 38 章 §38.10](coda-s02-spatial-attractors.md)** 中，我们将进一步对照 `trureturing` 已验证的**高维格点黄金切投模型集（Cut-and-Project Golden Model Set）与齐肯多夫观察者路由定理**，构建一幅作者哲学与几何诠释模型（`MODEL`）：把跨轮次不变的算子参数诠释为内禀共轭窗口相位，把现实中的历史遗迹诠释为低曲率耗散的**空间吸引子**，解释为何有限观察者会在卡西尼 $(-1)^{n+1}$ 范数接缝与奇异吸引子分形叶层上经历似曾相识的共振。）

::: {.theorem #thm-ch29-gram-rigidity-and-pell title="黄金整数佩尔范数恒等式与单位向量族 Gram 重叠等价关系定理" lean="D5/S3/Arith/GoldenPell.pell_form_eq_four_mul_norm, D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization"}
在算术二次格与内积空间几何中，离散接缝范数与单位向量记录的成对重叠判据分别由以下两条经 Lean 4 内核验证的定理给出：

1. **黄金整数环的佩尔型范数恒等式**（[`pell_form_eq_four_mul_norm`](lean:D5/S3/Arith/GoldenPell.pell_form_eq_four_mul_norm)）：对任意黄金整数 $g = a + b\varphi \in \mathbb{Z}[\varphi]$（其中 $\varphi^2 = \varphi + 1$），其二次范数 $\operatorname{norm}(g) = a^2 + ab - b^2$ 严格满足佩尔平方差恒等式：

   $$
   (2a + b)^2 - 5b^2 = 4\,\operatorname{norm}(g).
   $$

2. **单位向量族的单位 Gram 重叠判据与等价关系**（[`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization)）：设 $E$ 为数域 $\mathbb{K}$（实或复 `RCLike`）上的内积空间，$\operatorname{record} : \mathrm{Index} \to E$ 为满足归一化条件 $\forall i,\, \|\operatorname{record}(i)\| = 1$ 的单位向量族，则对任意指标 $i, j \in \mathrm{Index}$，成对内积等于单位元 $1$ 当且仅当两记录向量严格相等：

   $$
   \forall i, j,\quad \langle \operatorname{record}(i),\, \operatorname{record}(j)\rangle_{\mathbb{K}} = 1 \iff \operatorname{record}(i) = \operatorname{record}(j),
   $$

   且由单位内积定义的不可区分关系 $(i, j) \mapsto \bigl(\langle \operatorname{record}(i),\, \operatorname{record}(j)\rangle_{\mathbb{K}} = 1\bigr)$ 在指标集 $\mathrm{Index}$ 上构成严格的等价关系（`Equivalence`）。
:::

::: proof
第一部分将左边 $(2a + b)^2 - 5b^2 = 4a^2 + 4ab + b^2 - 5b^2 = 4(a^2 + ab - b^2)$ 直接在环算术下展开，与黄金整数范数定义 $4\,\operatorname{norm}(g)$ 逐项恒等。第二部分对归一化向量 $\operatorname{record}(i), \operatorname{record}(j)$ 直接调用内积空间柯西—施瓦茨取等判据（`inner_eq_one_iff_of_norm_eq_one`）得到 $\langle \operatorname{record}(i), \operatorname{record}(j)\rangle_{\mathbb{K}} = 1 \iff \operatorname{record}(i) = \operatorname{record}(j)$，再将相等关系的自反性、对称性与传递性提升为单位 Gram 重叠关系的等价性（`Equivalence`）。完整证明由 Lean 内核检查。
:::

---
