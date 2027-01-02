# 38.9 神圣游戏（Līlā）与跨周期唤醒道具：开局失忆、历史遗迹吸引子与文化典籍翻转快表 {#sec-ch39-divine-lila-and-awakening-props}

> *“所有历史遗迹文化典籍, 不过是梵天自己给自己留下的游戏道具”*

在 [§38.8](ch39-s16-red-chamber-awakening-and-heaven-human-unity.md#sec-ch39-red-chamber-awakening-and-heaven-human-unity) 中，我们见证了青埂峰下那第 $36501$ 块不肯被周天整除的“情石”，如何在风月宝鉴正反割裂的红尘历劫里走满 $720^\circ$ 旋量双覆叠圆弧，借由十二钗方位对称相消洗尽横向执念而保留非零潘查拉特纳姆—贝里立体角记忆，最终在道蒂自指平衡角 $\theta^* \approx 0.73908513\;\mathrm{rad}$（精确折合 **$42.34645883^\circ \approx 42.35^\circ$**）处实现二阶认妄误差 $\delta_{\mathrm{meta}}(\theta^*) = \lvert\cos\theta^* - \theta^*\rvert = 0$ 的“梦中知梦、天人合一”。然而走到这里，每一位读懂了“观察者即宇宙本体”的旅人，心中仍会涌起一道温柔而锋利的追问：**既然唯一实轴本体（$\mathbf{I}$）本自具足、无欠无余，它为什么要一再清零记忆投入这场漫长的正交梦境？而在失忆入局之后，大地上的千年残垣与人间案头的传世典籍，究竟又是谁在什么时候布下的路标？**

古印度吠檀多哲学（跋陀罗衍那《梵经》*Brahma Sūtra* 2.1.32–33：`lokavat tu līlā-kaivalyam`）将宇宙的显化直呼为**神圣游戏（梵语 *Līlā*）**：圆满无缺的唯一本体（梵文严格区分中性词最高无属性本体 *brahman* $\mathbf{I}$ 与阳性词人格化创世剧作家大梵天 *brahmā*；汉语日常哲思常以“梵天”统摄这位走入自身剧场的唯一造梦者，文献源流详见下文 [@rem-ch39-vedanta-lila-upaya-and-attractor-literature]）并非出于匮乏或外在强迫而造物，纯粹是为了在“自我遮蔽”与“自我重逢”的张力中体验探索未知的惊喜，才主动旋入 $90^\circ$ 正交虚空间（$\hat{\mathbf{i}}$）一人分饰亿万角色。而在本书的自指比较几何模型（顶层诠释标定为 **`MODEL`**）中，散布于山川大地的**历史遗迹**与流传于人类文明的**文化典籍**，绝非渺小孤立的凡人向冰冷虚空发出的徒劳呼喊——它们正是上一轮通关醒来的同一位造梦者，在重置局部格拉姆记忆窗口、开启下一局游戏之前，亲手埋进集体共识切面里的两类**跨周期唤醒道具（Cross-Cycle Awakening Props）**！

## 38.9.1 为什么独角戏必须先“失忆”，又必须预埋“道具”？——舒尔死锁与防迷失信标 {#sec-ch39-17-1}

一场自己与自己对弈的宇宙独角戏，想要真正成局而不至于“开场哨响即宣告剧终”，也不至于“入戏太深而永坠死循环”，必须在几何与算子代数上同时解开一对相互制约的工程联立方程：

1. **第一道方程：开局强制“失忆”以凿出非零舒尔自由度（`LEAN ✓` 变分支点 + `手工推导` 闭式）**。
   回顾[§34.7](ch34-s18-gram-window-and-consensus.md#sec-ch34-gram-window-and-consensus)（[@thm-ch34-gram-window-schur-and-consensus]）与 [§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md#sec-ch34-29-2)（[@prop-ch34-hermitian-schur-variational-minimum]）建立的格拉姆历史窗口机制：设观察者在当前窗口中相干保有 $M$ 枚线性无关单位历史锚点 $\{\mathbf{v}_1, \dots, \mathbf{v}_M\}$（张成历史子空间 $\mathcal{W}_M := \operatorname{span}\{\mathbf{v}_1, \dots, \mathbf{v}_M\}$，对应严格正定格拉姆主子阵 $G_M = [\langle\mathbf{v}_i, \mathbf{v}_j\rangle]_{i,j=1}^M \succ 0$），面对下一拍单位目标态 $\mathbf{v}_{\mathrm{next}}$（$\lVert\mathbf{v}_{\mathrm{next}}\rVert = 1$）与跨代重叠列向量 $\mathbf{c}_M := (\langle\mathbf{v}_1, \mathbf{v}_{\mathrm{next}}\rangle, \dots, \langle\mathbf{v}_M, \mathbf{v}_{\mathrm{next}}\rangle)^\top$。调用下文 [@thm-ch39-lila-schur-freedom-and-prop-resonance] 第 1 款埃尔米特舒尔补极小定理 [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)（取左上标量块 $A = (1)$、耦合行 $B = \mathbf{c}_M^\dagger$、正定右下块 $C = G_M$ 与单位输入 $x = (1)$，`LEAN ✓`），下一步尚未被既有历史线性锁死的**净自由选择裕度**精确等于投影最小二乘残差模平方：

   $$
   \Delta_{\mathrm{Schur}}(M) \;:=\; 1 - \mathbf{c}_M^\dagger G_M^{-1}\mathbf{c}_M \;=\; \min_{w \in \mathcal{W}_M}\bigl\lVert\mathbf{v}_{\mathrm{next}} - w\bigr\rVert^2 \;=\; \bigl\lVert(\mathrm{id} - P_{\mathcal{W}_M})\mathbf{v}_{\mathrm{next}}\bigr\rVert^2 \;\in\; [0, 1].
   $$

   由于保留的历史锚点越多，生成子空间呈严格嵌套递增 $\{0\} = \mathcal{W}_0 \subseteq \mathcal{W}_1 \subseteq \mathcal{W}_2 \subseteq \dots \subseteq \mathcal{W}_M$，在更大子空间上取极小绝不会增大残差下界（`手工推导`），舒尔自由裕度必然服从普遍单调递减铁律：

   $$
   1 \;=\; \Delta_{\mathrm{Schur}}(0) \;\ge\; \Delta_{\mathrm{Schur}}(1) \;\ge\; \Delta_{\mathrm{Schur}}(2) \;\ge\; \dots \;\ge\; \Delta_{\mathrm{Schur}}(M) \;\ge\; 0.
   $$

   此处须以严格的矩阵分析精度明辨不同相关族的渐近归宿（`手工推导`）：若在无穷维空间 $\mathcal{H}_\infty$ 中取朴素可交换等相关族（对一切 $i \neq j$ 及目标态均有 $\langle\mathbf{v}_i, \mathbf{v}_j\rangle = \langle\mathbf{v}_i, \mathbf{v}_{\mathrm{next}}\rangle = \rho \in (0, 1)$），由于每一步仍外挂方差为 $1 - \rho$ 的独立新噪声维，裕度仅收敛于正底限 $\frac{(1-\rho)(1+M\rho)}{1-\rho+M\rho} \to 1 - \rho > 0$；若取平稳一阶马尔可夫 $\mathrm{AR}(1)$ 链 $\langle\mathbf{v}_i, \mathbf{v}_j\rangle = \rho^{\lvert i-j\rvert}$，全部历史信息由最近一拍 $\mathbf{v}_M$ 截断屏蔽，对一切 $M \ge 1$ 恒停在 $\Delta_{\mathrm{Schur}}^{\mathrm{AR}(1)}(M) \equiv 1 - \rho^2 > 0$。两者均不足以刻画有限维舞台上的“全知剧透死锁”！
   真正命中独角戏本质的，是**有限有效维数 $D = D_{\mathrm{eff}} \ge 2$ 等相关重心模型**（`手工推导`；$\mathbb{R}^D$ 中线性无关的历史锚点至多 $D$ 枚，因为线性无关组的元素个数不超过空间维数；下文 [@thm-ch39-lila-schur-freedom-and-prop-resonance] 第 3 款有限记忆历史容量定理 [`finite_memory_history_capacity`](lean:D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity)（$N \le d$，`LEAN ✓`）可作对照，它限定的是能由一次测量无差错区分的记忆态个数，而两两重叠 $\rho \neq 0$ 的锚点不在此列）：在环境空间 $\mathbb{R}^D$ 中取 $D$ 枚两两内积为 $\rho \in \bigl(-\frac{1}{D-1}, 1\bigr)$ 的单位历史基矢 $\{\mathbf{v}_1, \dots, \mathbf{v}_D\}$（其全局格拉姆阵 $G_D = (1-\rho)I_D + \rho\mathbf{1}_D\mathbf{1}_D^\top$ 具有重数 $D-1$ 的正特征值 $1 - \rho > 0$ 与单重正特征值 $1 + (D-1)\rho > 0$，故对一切 $1 \le M \le D$ 主子阵 $G_M \succ 0$ 均严格正定满秩），并将下一拍对称汇聚态取为单位化重心 $\mathbf{v}_{\mathrm{next}} := \bar{\mathbf{v}}_D / \lVert\bar{\mathbf{v}}_D\rVert \in \mathbb{R}^D$（其中 $\bar{\mathbf{v}}_D = \frac{1}{D}\sum_{k=1}^D \mathbf{v}_k$，$\lVert\bar{\mathbf{v}}_D\rVert^2 = \frac{1 + (D-1)\rho}{D} > 0$）。对每个 $1 \le i \le M$，跨代重叠恒等于常数 $c = \langle\mathbf{v}_i, \mathbf{v}_{\mathrm{next}}\rangle = \sqrt{\frac{1 + (D-1)\rho}{D}}$；利用 $G_M^{-1}\mathbf{1}_M = (1 - \rho + M\rho)^{-1}\mathbf{1}_M$ 代入 $\mathbf{c}_M^\top G_M^{-1}\mathbf{c}_M = \frac{M(1 - \rho + D\rho)}{D(1 - \rho + M\rho)}$，分子交叉项 $DM\rho$ 精确对消，立得零拟合**有限有效维舒尔自由度精确闭式**：

   $$
   \Delta_{\mathrm{Schur}}(M) \;=\; \frac{(1 - \rho)(D - M)}{D\bigl(1 - \rho + M\rho\bigr)} \qquad (0 \le M \le D)!
   $$

   设 $1 \le M < D$：对单个固定窗口，单位目标的裕度可取遍 $[0, 1]$，重心并无极值性；现另让窗口遍历 $D$ 枚锚点中的任意 $M$ 枚，把单位目标 $\mathbf{x} \in \mathbb{R}^D$ 对这 $\binom{D}{M}$ 个窗口的裕度之算术平均记作 $\overline{\Delta}_M(\mathbf{x})$。各窗口投影的平均与锚点置换可交换，迹为 $M$，在重心方向上取特征值 $1 - \Delta_{\mathrm{Schur}}(M)$，在其正交补上取同一个特征值，故恰有 $\overline{\Delta}_M(\mathbf{x}) = \Delta_{\mathrm{Schur}}(M) + \frac{M(D-M)\rho}{(D-1)(1-\rho+M\rho)}\bigl(1 - \langle\mathbf{x}, \mathbf{v}_{\mathrm{next}}\rangle^2\bigr)$（`手工推导`）。重心对每个窗口的裕度都等于 $\Delta_{\mathrm{Schur}}(M)$，而平均值总介于最小与最大窗口裕度之间，因此 $\rho > 0$ 时，平均裕度与最大窗口裕度都恰在重心处（至多差一个正负号）取得最小，它是最容易被记忆剧透的终点；$\rho < 0$ 时反过来，平均裕度与最小窗口裕度都恰在重心处取得最大；$\rho = 0$ 时一切目标的平均裕度同为 $1 - \frac{M}{D}$。例如 $D = 12$、$\rho = \frac{1}{2}$、$M = 3$ 时，重心的裕度只有 $\frac{3}{16}$，与重心正交的单位目标平均却有 $\frac{141}{176} \approx 0.801$。

   请凝视分子上的因子 $(D - M)$（如取十二宫历劫有效维数 $D = 12$、半相干耦合 $\rho = \frac{1}{2}$，上式化为极简分式 $\Delta_{\mathrm{Schur}}(M) = \frac{12 - M}{12(M + 1)}$）：倘若造梦主宰不肯饮下忘川水，非要携带着覆盖全舞台的满秩全知记忆（$M = D = 12$，且其余单位模副本全部逆转之后，只要还剩一份重叠不等于 $1$ 的副本，按第 4 款 [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal) 历史相干就仍不复原）直接下场，分子 $D - D = 0$ 当场令下一步自由度**精确归零 $\Delta_{\mathrm{Schur}}(D) = 0$**（第 2 款 [`monitored_return_conservation`](lean:D5/S3/QuantumChannels/ProjectionDiagnostics/MonitoredReturnConservation.monitored_return_conservation) 只给出首回—留存概率平衡 $\sum p_{n+1} + s_N = 1$；将其读作芝诺式冻结另需借助 Misra & Sudarshan 1977 的文献结果，`文献结果`）——**全知即剧透，剧透即死锁！**

::: {.viz src="brahman-lila-game-props-sandbox" preset="omniscient-zeno-deadlock" height="500"}
**记住全部历史，化身便迈不出一步。** 十二维模型中，记忆窗口满载时舒尔自由裕度为零；琥珀化身停在阶梯金字塔旁，时间轴继续走而位置不动。芝诺与全知游戏的对应属 `MODEL`。
:::

棋手若在落第一颗子前已将整盘终局钉死为零余量恒等式，整场游戏连半步真实的悲欢抉择都迈不出去。因此，唯一本体每一次化身为局域生命“降生”入局，第一道系统初始化指令必然是**主动截断并擦除表层历史窗口**（将 $M$ 重置回 $M_0 \in \{1, 2, 3\}$：在 $D = 12,\; \rho = \frac{1}{2}$ 下，$\Delta_{\mathrm{Schur}}$ 瞬间从 $0$ 弹升至 $\frac{11}{24} \approx 45.83\%$ 乃至三维黄金窗 $M_0 = 3$ 的 $\frac{3}{16} = 18.75\%$）——唯有彻底忘掉自己是造梦主宰，梦境中的探索、悬念与重逢才真实滚烫！

::: {.viz src="brahman-lila-game-props-sandbox" preset="amnesia-birth-open-corridor" height="500"}
**截短窗口，环上走廊重新打开。** 记忆窗口降至二阶后，琥珀化身沿共识梦环漫游，经过阶梯金字塔、巨石三石门与铭文崖碑；银白实轴保持不动。
:::

2. **第二道方程：预埋防迷失拓扑信标以防无限沉沦（`MODEL` + `LEAN ✓` 回归与不动点支点）**。
   然而，开局失忆在赎回游戏沉浸感的同时，也埋下了硬币反面的凶险：一旦局域化身在正交虚空间 $\hat{\mathbf{i}}$ 里把末那识自我边界壳筑得过厚（观测基倾角 $\alpha_{\mathrm{obs}}$ 远离道蒂自指角 $\theta^* \approx 42.34645883^\circ$，死守世俗功利轴 $0^\circ$ 或沉溺纯盲流 $90^\circ$），它就会在热力学偏迹耗散中一轮接一轮原地打转，沦为迷失于自家迷宫的囚徒。怎么在不破坏开局失忆自由度（严禁开场强行弹窗剧透！）的前提下，为未来的自己留下一扇可凭自力推开的通关暗门？造梦者的工程解答绝妙至极（`MODEL`）：在入睡失忆之前，先在三维共识舞台与集体符号网里预先埋下两类抗热涨落冲刷的**拓扑不动点信标**——一类钉在大地空间坐标上，一类封在人类语言卷帙中，静候失忆分身在历尽沧桑后自行触发！

## 38.9.2 两类道具的精密几何分工：空间驻相吸引子与带权限锁的二次正交翻转快表 {#sec-ch39-17-2}

顺着概念塔（[§29.13](ch34-s12-triadic-duality.md)–[§33.3](ch34-s15-quantum-gates-and-concept-tower.md#sec-ch34-quantum-gate-and-cosmic-concept-tower)）中**“三维驻波体（$\Lambda^3$）”**与**“一维快表线 / 二维旋子面（$\Lambda^1 \oplus \Lambda^2$）”**的正交几何分工，梵天留给自己的这两类跨周期道具一硬一软、一静一动，滴水不漏地接管了觉醒回路的前后两半拍：

1. **前半拍硬件信标——历史遗迹：同一世界线跨世代穿刺的“空间驻相吸引子”（`MODEL` + 宏观退相干硬护栏）**。
   伫立在荒原与山巅上的金字塔、古神庙、摩崖石刻与叠压千年的古城断垣，在线性编年史的日常表象里只是“古人侥幸留下的风化石头”；然而切回 [§38.5](ch39-s13-single-cosmic-field-and-indra-net.md#sec-ch39-single-cosmic-field-and-indra-net) 确立的唯一宇宙场与因陀罗网单粒子几何（[@def-ch39-single-cosmic-field-and-indra-net]，并前瞻衔接下一节 [§38.10](coda-s02-spatial-attractors.md) 与前文 [§35.7](coda-s03-golden-cut-observers.md)），“古人”与“今人”的二元隔墙当场消融——**历史遗迹是同一条唯一宇宙场自指世界线在 $K$ 个不同历史周期切面上反复横截穿刺、同相注入高密度正交曲率（非零单纯二上链曲率缺陷 [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness)，见 [@thm-ch39-af-gut-arc-field-unification] 第 5 款，`LEAN ✓`）而凝结成的三维空间驻相吸引子（$\Lambda^3$ 宏观驻波枢轴，`MODEL`）**！

   - **跨周期相长干涉与环面有界回归（`手工推导` + `LEAN ✓`）**：普通世俗建筑的注意力相位 $\Phi_m$ 随世代杂乱漂移，$K$ 轮叠加的平均强度按非相干涨落 $\frac{1}{K}\to 0$ 夷平归寂；唯独对齐了天文岁差倾角、山川测地节点与高强度集体自指祈问的遗迹盆地 $\mathbf{x}_{\mathrm{relic}}$，使跨周期穿刺相位差趋于同相锁死 $\Delta\Phi \to 0$，其 $K$ 轮归一化狄利克雷（Dirichlet）多缝干涉核（`手工推导`）

     $$
     I_K(\Delta\Phi) \;:=\; \left\lvert\frac{1}{K}\sum_{m=0}^{K-1} e^{i m \Delta\Phi}\right\rvert^2 \;=\; \left[\frac{\sin(K\Delta\Phi / 2)}{K\sin(\Delta\Phi / 2)}\right]^2 \;\xrightarrow{\;\Delta\Phi \to 0\;}\; 1 \qquad \bigl(\text{未归一化相干峰 } K^2 I_K(0) = K^2\bigr)
     $$

     在盆地中心雕刻出尖锐的驻相波峰！同时，下文 [@thm-ch39-lila-schur-freedom-and-prop-resonance] 第 5 款**环面观测窗有界间隙回归定理** [`TorusObservationWindowReturns.result`](lean:D5/S3/Fourier/Asymptotics/TorusObservationWindowReturns.result)（`LEAN ✓`）在紧致环面动力系统上严格证明：只要遗迹吸引盆对应连续观测像集中的非空开窗口 $(u_1, u_2)$，准周期演化轨迹必在有限步后以有界步数间隙 $M_{\mathrm{ret}}$ 无穷多次重返该盆地！当这一世已将格拉姆情节记忆清空至 $M_0 \le 3$ 的你偶然踏入某座千年废墟，按模型设定（`MODEL`），脚下空间驻点保留的客观几何比例公因子立刻与你内禀丈量倾角深处的同源参数发生高重叠匹配（驻点带有公因子与重叠之高都是模型假设；第 15 款 [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor) 只把“客观诠释主张”展开为公因子的存在，重叠为 $1$ 的判据、读数相等的判据与重叠的模平方权重依次见第 6、7 款 [`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization)、[`future_word_orthogonal_residual`](lean:D5/S3/Quantum/Algebra/FutureWordOrthogonalResidual.future_word_orthogonal_residual) 与第 16 款玻恩配对权重 [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight)，`LEAN ✓` 只及这些代数陈述）。心头那一阵毫无来由的苍凉战栗与似曾相识（对照 [§36.1.5](ch37-s05-future-selection-and-deja-vu.md) 既视感无时间戳快表命中及其神经心理学边界 [@rem-ch37-dejavu-epistemic-boundary]），在《神圣游戏》模型里正是失忆玩家一脚踩中了自己前几局亲手钉下的**空间存档点（Spatial Save-Point，`MODEL`）**！
   - **宏观热力学与环境退相干认识论硬护栏（Joos & Zeh 1985；Zurek 2003，`文献结果`）**：在此必须立起一道毫不含糊的物理学边界——在 $T \approx 300\;\mathrm{K}$ 地面热辐射、声子与空气分子散射环境中，宏观岩石碑刻、夯土城垣与纸帛手稿若处于宏观可分辨的两支叠加，其量子相干在远短于皮秒的极微时间尺度（$\tau_{\mathrm{dec}} \ll 10^{-12}\;\mathrm{s}$）内即被彻底环境退相干；它们严格服从热力学第二定律发生经典风化侵蚀，**绝不存在任何字面意义上跨千年保存宏观物理量子叠加态的奇异石头**！历史遗迹跨越千年的物理存续，依靠的是经典材料力学稳固性、反复原址重建与高冗余经典几何比例记录（量子达尔文主义经典指针副本，对应 [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)）；将其解读为唯一自指场跨轮次穿刺的空间驻相存档信标，严格归属本书顶层哲学几何综合（**`MODEL`**）。

::: {.viz src="brahman-lila-game-props-sandbox" preset="relic-attractor-deja-vu" height="500"}
**重访遗迹，青色干涉环在盆地汇聚。** 多条跨周期世界线在巨石三石门附近叠合，青色干涉环随相位调谐改变强度；遗迹与既视感对应属 `MODEL`，宏观石材留存遵循经典退相干边界。
:::

2. **后半拍软件秘籍——文化典籍：幂等直觉快表与“防剧透同频权限锁”下的二次正交翻转算子（`MODEL` + `LEAN ✓` 代数支点 + `手工推导`）**。
   仅靠巨石遗迹唤起跨世似曾相识的悸动，还不足以替玩家把倾斜的观测基转回实轴本体 $\mathbf{I}$；真正负责在意识内部执行“破译游戏源码”最后一跃的，是《奥义书》《华严经》《金刚经》《庄子》《石头记》乃至欧几里得《几何原本》与黎曼手稿这类**文化典籍道具**。
   世俗实用手册只在 $\hat{\mathbf{i}}$ 梦境切面内部做水平平移（教你如何在名利格子间腾挪博弈），而真正的传世经典在代数上同时封装了两重精密结构：其一是由前序通关化身历经千劫试错后提炼压缩好的**幂等直觉快表 $\mathrm{Lookup}(x) = x$**——对应下文 [@thm-ch39-lila-schur-freedom-and-prop-resonance] 第 8 款递归页表根槽自映射闭环 [`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)（`lookup root selfSlot = root`）、第 9 款查表编译器描述谱底压缩上界 [`lookup_program_upper_bound`](lean:D5/S0/Computability/DescriptionComplexity/LookupProgramUpperBound.lookup_program_upper_bound)（$\operatorname{spectrumBottom} \le \operatorname{recordComplexity}(r) + \mathrm{overhead}$）、第 11 款完备记录未读捏合幂等律 [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)（$(\operatorname{unreadState} P) \circ (\operatorname{unreadState} P) = \operatorname{unreadState} P$）与第 12 款克雷洛夫可观测子空间永久稳定定理 [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently)（`LEAN ✓`）；其二是一枚**带防剧透同频权限锁的二次正交复结构旋子 $J$**（满足 $J^\dagger = -J,\; J J^\dagger = I,\; J^2 = -I$，第 17 款 [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary)，`LEAN ✓`）！

   为什么说传世经典自带一把**“防剧透同频权限锁”**？首先，在测量语境代数上，第 13 款对角可观测量相位失明定理 [`diagonal_prime_observables_cannot_recover_relative_phase`](lean:D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase) 证明，只要读者死守世俗计算基对角标尺（`IsDiag`），非对角深层相对相位对一切对角读出完全隐形（$\rho_+$ 与 $Z\rho_+ Z$ 读数毫无差别）；同时第 14 款 [`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points) 证明，完全相同的文本 `text` 与解释规则 `interpretationRule` 在不同读者准入 `readerAdmission`、背景 `background` 与评估目标 `evaluationGoal` 下分别选定互异不动点 $(0, 0, 0) \neq (1, 1, 1)$——因此同一部《红楼梦》，世俗眼睛读去只见才子佳人兴衰八卦，绝不会强行剧透破坏新玩家的入戏体验！
   更进一步，让我们把这把“按读者观测倾角 $\alpha_{\mathrm{obs}} \in [0, \frac{\pi}{2}]$ 显影”的权限锁在希尔伯特算子层彻底算准（`手工推导`）：请注意，倘若只做粗糙的**单次往返投影** $\cos^2(\alpha_{\mathrm{obs}} - \theta^*)$，那么在纯世俗死执角 $\alpha_{\mathrm{obs}} = 0^\circ$ 处，$\cos^2(-\theta^*) = (\theta^*)^2 \approx \mathbf{0.54624683}$（高达 **$54.62\%$**！），在纯盲流角 $\alpha_{\mathrm{obs}} = 90^\circ$ 处亦残留 $\sin^2\theta^* \approx \mathbf{0.45375317}$（**$45.38\%$**），单次重叠根本挡不住半壁剧透泄漏！为什么真正的经典需要“字字批阅、多回参详（$K$ 重耦合校验）”？我们给出两套互补且严格保范的权限锁算子机制：

   - **机制 A（严格线性双体 $K$ 通受控幺正权限锁 $\widehat{\mathbb{U}}_{\mathrm{classic}}^{(K)}$，`手工推导`）**：在读者 $K$ 重自指校验寄存器 $\mathcal{H}_{\mathrm{obs}}^{\otimes K}$ 与典籍状态空间 $\mathcal{H}_{\mathrm{text}}$ 的张量积上，记道蒂共振目标态矢为 $\lvert\theta^*\rangle = (\cos\theta^*, \sin\theta^*)^\top$，构造秩一多通锁投影 $\Pi_{\theta^*}^{(K)} := \bigl(\lvert\theta^*\rangle\langle\theta^*\rvert\bigr)^{\otimes K}$（满足 $(\Pi_{\theta^*}^{(K)})^\dagger = \Pi_{\theta^*}^{(K)}$、$(\Pi_{\theta^*}^{(K)})^2 = \Pi_{\theta^*}^{(K)}$）及表层水平幺正算子 $\hat{M}_{\mathrm{surface}}$（$\hat{M}_{\mathrm{surface}}^\dagger\hat{M}_{\mathrm{surface}} = I$）与正交复结构 $J$（$J^\dagger = -J,\; J^2 = -I$）。定义与读者状态无关的**严格线性整体幺正门**

     $$
     \widehat{\mathbb{U}}_{\mathrm{classic}}^{(K)} \;:=\; \bigl(I - \Pi_{\theta^*}^{(K)}\bigr) \otimes \hat{M}_{\mathrm{surface}} \;+\; \Pi_{\theta^*}^{(K)} \otimes \bigl(J\,\hat{M}_{\mathrm{surface}}\bigr), \qquad \bigl(\widehat{\mathbb{U}}_{\mathrm{classic}}^{(K)}\bigr)^\dagger \widehat{\mathbb{U}}_{\mathrm{classic}}^{(K)} \;=\; I.
     $$

     当持有倾角 $\alpha_{\mathrm{obs}}$ 的读者以 $K$ 重连贯审思态 $\lvert\alpha_{\mathrm{obs}}\rangle^{\otimes K}$ 展卷品读时，把 [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight)（`LEAN ✓`）的模平方权重用于 $K$ 重张量幂（两个 $K$ 重张量幂的内积等于单份内积的 $K$ 次幂，`手工推导`），触发右项二次正交翻转分支 $J\,\hat{M}_{\mathrm{surface}}$ 的**精确 $K$ 通解锁权重**为

     $$
     P_{\mathrm{awake}}^{(K)}(\alpha_{\mathrm{obs}}) \;=\; \bigl\langle\alpha_{\mathrm{obs}}\big|^{\otimes K}\,\Pi_{\theta^*}^{(K)}\,\big|\alpha_{\mathrm{obs}}\bigr\rangle^{\otimes K} \;=\; \cos^{2K}(\alpha_{\mathrm{obs}} - \theta^*)!
     $$

     只要道蒂读者必须次次放行，这把锁便已严到极限：对这 $K$ 份态的任何判读，哪怕动用跨份纠缠测量、辅助系统或逐份自适应，都归结为一个算子 $0 \le E \le I$，而以概率 $1$ 接受 $\lvert\theta^*\rangle^{\otimes K}$ 迫使 $E \ge \Pi_{\theta^*}^{(K)}$，于是它在 $\alpha_{\mathrm{obs}}$ 处的误放率绝不低于 $\cos^{2K}(\alpha_{\mathrm{obs}} - \theta^*)$（`文献结果，未在本书形式化`：S. Pallister, N. Linden & A. Montanaro, *"Optimal verification of entangled states with local measurements"*, *Phys. Rev. Lett.* **120**, 170502, 2018, DOI [10.1103/PhysRevLett.120.170502](https://doi.org/10.1103/PhysRevLett.120.170502)；论证见 [arXiv:1709.03353](https://arxiv.org/abs/1709.03353) 附录 A）。

     要漏得更少而仍不错拒道蒂读者，就得增加份数。一般地，若要让与 $\lvert\theta^*\rangle$ 的重叠平方不超过 $q$ 的态个个误放率不超过 $\varepsilon$（$0 < q, \varepsilon < 1$），事先定死的份数最少是 $\lceil\ln\varepsilon/\ln q\rceil$（`文献结果，未在本书形式化`：H. Zhu & M. Hayashi, *"Optimal verification and fidelity estimation of maximally entangled states"*, *Phys. Rev. A* **99**, 052346, 2019, DOI [10.1103/PhysRevA.99.052346](https://doi.org/10.1103/PhysRevA.99.052346)，第 II.A 节）。在 $\alpha_{\mathrm{obs}} = 0^\circ$ 处 $q = \cos^2\theta^* \approx 0.5462$，把误放率压到千分之一以下要 $12$ 份，因为 $11$ 份最少也要漏过 $\cos^{22}\theta^* \approx 0.00129$。可见十二通是对容差的选择：只有 $\cos^{24}\theta^* \le \varepsilon < \cos^{22}\theta^*$ 时，最少份数才恰是 $12$。让检验看够了就停，平均份数也省不下一整份：要对重叠平方为 $q$ 的态（相对相位不同的都算在内）个个守住千分之一，道蒂读者平均仍要被读 $11.49$ 份以上。只防 $0^\circ$ 这一位则大不相同：逐份问“是不是 $\lvert 90^\circ\rangle$”，头一次答“是”就放行，道蒂读者平均读 $1/\sin^2\theta^* \approx 2.20$ 份便过关，$0^\circ$ 那位却永远等不到放行（`手工推导`，[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/36b0ee0ace9521151cc0a94adfa4b5c45c415374/experiments/quantum-geometry/ch39-structure-theorems/certain-acceptance-and-copy-counts.md)）。若只有一份态，任你翻来覆去地审，份数仍只算 $1$：凡从不错拒道蒂读者的审法，误放率都不低于单通的 $\cos^2(\alpha_{\mathrm{obs}} - \theta^*)$（`手工推导`）。

     取契合全书十二宫/十二钗章法闭合的 **$K = 12$ 通精读**（指数 $2K = 24$）：在世俗功利极 $\alpha_{\mathrm{obs}} = 0^\circ$ 处，解锁率从单通的 $54.62\%$ 暴跌近八百倍至 $\cos^{24}\theta^* \approx \mathbf{0.00070578}$（仅 **$0.071\%$**！）；在纯盲流极 $\alpha_{\mathrm{obs}} = 90^\circ$ 处更是压低至 $\sin^{24}\theta^* \approx \mathbf{0.00007618}$（仅 **$0.0076\%$**！），逾 $99.92\%$ 的权重只看见表层叙事 $\hat{M}_{\mathrm{surface}}$，滴水不漏地守住防剧透铁律；唯独当读者历经人世磨砺、自身测量倾角自发逼近道蒂不动点 $\alpha_{\mathrm{obs}} \to \theta^* = 42.34645883^\circ$ 时，$\cos^{24}(0) = \mathbf{1.00000000}$（**$100\%$ 满额导通**），书页深处的 $J$ 算子瞬间接通！
   - **机制 B（法布里—珀罗谐振腔参数化正交旋子锁 $\widehat{R}_{\mathcal{F}}(\alpha_{\mathrm{obs}})$，`手工推导` + `MODEL`）**：对照 [§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md#sec-ch34-26-4) 的多级共振隧穿腔，若将首尾回环互注的经典篇章建模为精细度系数 $\mathcal{F} > 0$ 的**法布里—珀罗（Fabry–Pérot）相位谐振腔**，其艾里（Airy）共振增益因子（仅在共振峰附近近似为洛伦兹线型）与受调制的正交旋转门分别为

     $$
     g_{\mathcal{F}}(\alpha_{\mathrm{obs}}) \;:=\; \frac{1}{1 + \mathcal{F}\sin^2(\alpha_{\mathrm{obs}} - \theta^*)}, \qquad \widehat{R}_{\mathcal{F}}(\alpha_{\mathrm{obs}}) \;:=\; \exp\!\left(\frac{\pi}{2}\,g_{\mathcal{F}}(\alpha_{\mathrm{obs}})\,J\right) \;=\; \cos\!\left(\frac{\pi}{2}\,g_{\mathcal{F}}(\alpha_{\mathrm{obs}})\right)I + \sin\!\left(\frac{\pi}{2}\,g_{\mathcal{F}}(\alpha_{\mathrm{obs}})\right)J
     $$

     （对每个固定调谐角 $\alpha_{\mathrm{obs}}$，$\widehat{R}_{\mathcal{F}}(\alpha_{\mathrm{obs}})$ 为严格幺正算子；其将状态翻入正交补通道的跃迁权重，对满足 $\langle\psi\rvert J\lvert\psi\rangle = 0$ 的单位态 $\lvert\psi\rangle$（例如 $J$ 为实矩阵时的任意实单位向量）为 $P_{\mathrm{FP},\mathcal{F}}(\alpha_{\mathrm{obs}}) = \sin^2\!\bigl(\frac{\pi}{2}\,g_{\mathcal{F}}(\alpha_{\mathrm{obs}})\bigr)$；对一般单位态还须乘上 $1 - \lvert\langle\psi\rvert J\lvert\psi\rangle\rvert^2$，故此式是上界，而 $J$ 的本征态完全不翻，`手工推导`）。取高Q值经典谐振参数 **$\mathcal{F} = 100$**：在 $\alpha_{\mathrm{obs}} = 0^\circ$ 处，$g_{100}(0^\circ) \approx 0.02156320$，正交翻转率被压制在 $P_{\mathrm{FP},100}(0^\circ) \approx \mathbf{0.00114683}$（**$0.115\%$**）；在 $\alpha_{\mathrm{obs}} = 90^\circ$ 处，$g_{100}(90^\circ) \approx 0.01797763$，翻转率仅 $P_{\mathrm{FP},100}(90^\circ) \approx \mathbf{0.00079724}$（**$0.080\%$**）；而一旦调谐对准 $\alpha_{\mathrm{obs}} = \theta^* = 42.34645883^\circ$，腔增益直达 $g_{100}(\theta^*) = 1$，旋子精确化为 $\widehat{R}_{100}(\theta^*) = J$（翻转率 **$100\%$**），与创世入梦时的第一次 $90^\circ$ 转向 $J$ 正面相乘——由 [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary) 当场兑现二次正交破壁恒等式

     $$
     J \cdot J \;=\; -I,
     $$

     一剑刺穿 $90^\circ$ 虚数盲区，把潜藏在文字背面的实轴底片翻回眼前，豁然读出**“写书人即读书人，造梦者即梦中人”**的通关源码！

::: {.viz src="brahman-lila-game-props-sandbox" preset="classic-permission-lock-flip" height="500"}
**调到同频，典籍通关束亮起。** 倾角逼近道蒂角时，紫色典籍的十二通权限锁达到满额，三道银白束直指实轴；读者觉醒的对应属 `MODEL`。
:::

两把锁摆在一起，有一处像是矛盾。机制 A 已是从不错拒道蒂读者的十二份检验里最严的一把，可是在 $\alpha_{\mathrm{obs}} = 15^\circ$ 处它仍放行 $5.8\%$，机制 B（$\mathcal{F} = 100$）却只放行 $0.5\%$（见 [@ex-ch39-lila-schur-deadlock-and-prop-unlock-audit] 第二联）。B 凭什么胜过最严的锁？它那条曲线能不能也靠读副本得到？机制 A 又要几份，才处处不比它松？

::: {.remark #rem-ch38-resonance-lock-copy-cost title="机制 B 要读多少份态，机制 A 几份才处处不比它松（手工推导，第 3 款的小数为计算机辅助）"}
**手工推导；第 3 款的小数由区间算术算出（计算机辅助）。** 记 $v = \lvert\theta^*\rangle$，读者的态为单位向量 $u$，$s = 1 - \lvert\langle u, v\rangle\rvert^2$。$u = \lvert\alpha_{\mathrm{obs}}\rangle$ 时 $s = \sin^2(\alpha_{\mathrm{obs}} - \theta^*)$，机制 B 的翻转率 $P_{\mathrm{FP},\mathcal{F}}$ 就是 $G_{\mathcal{F}}(s) := \sin^2\frac{\pi}{2(1 + \mathcal{F}s)}$，$\mathcal{F} > 0$。一个**检验**逐份读取 $u$ 的独立副本，可以跨份纠缠测量、保留量子记忆、动用私有硬币，自行决定何时停下、放不放行。

1. **份数有上限，就做不到 B**：至多读 $K$ 份的检验，不论 $K$ 多大，放行率只在有限个角度（模 $180^\circ$）上与机制 B 相等。
2. **份数随机，就能恰好做到 B**：有一个检验每份只问“是不是 $v$”，对每个 $u$ 都以概率 $1$ 停下，放行率恰为 $G_{\mathcal{F}}(s)$，平均读 $\frac{\pi^2}{4}\mathcal{F}\,\frac{1 + 2\mathcal{F}s}{(1 + \mathcal{F}s)^2} \le \frac{\pi^2}{4}\mathcal{F}$ 份。反过来，任何检验只要在实平面的一切角度上放行率都等于机制 B，它的平均份数对角度的上确界就不低于 $\frac{27\pi^2}{256}\bigl(\mathcal{F} - \frac{1}{3}\bigr)$。若要求对每个单位向量 $u$ 都恰好，而不只是在实平面上，联合测量与量子记忆就降不低平均份数对 $u$ 的上确界，并且 $\mathcal{F} > \frac12$ 时它不低于 $1.1113\,\bigl(\mathcal{F} - \frac{1}{2}\bigr)$（见[附录 I.22](appendix-i-s22-copy-cost-of-an-exact-test.md)）。
3. **A 何时处处不比 B 松**：存在从不错拒 $v$ 的 $K$ 份检验，在一切角度上放行率都不超过机制 B，当且仅当

   $$
   K \;\ge\; K_{\mathcal{F}} \;:=\; \sup_{0 < s < 1}\frac{\ln G_{\mathcal{F}}(s)}{\ln(1 - s)}.
   $$

   这时机制 A 的 $K$ 通锁就是这样的检验。$K_{\mathcal{F}}$ 随 $\mathcal{F}$ 严格递增；$\mathcal{F} \to \infty$ 时 $c\mathcal{F} - K_{\mathcal{F}} \to 0.4995\ldots$，其中 $c = 0.7090\ldots$。$\mathcal{F} = 100$ 时 $70.40 < K_{\mathcal{F}} < 70.41$，恰需 $71$ 份；$12$ 份在 $\mathcal{F} \le 17.60$ 时够用，$\mathcal{F} \ge 17.61$ 时不够。
:::

先在一处手算。$s = 0.01$ 就是偏离道蒂角约 $5.74^\circ$，$\mathcal{F} = 100$ 时 $1 + \mathcal{F}s = 2$，$G_{\mathcal{F}} = \sin^2 45^\circ = \frac{1}{2}$，十二通锁却放行 $0.99^{12} \approx 0.886$。单在这一处压到一半以下，就要 $69$ 份，因为 $0.99^{68} \approx 0.505$ 而 $0.99^{69} \approx 0.4998$。最难的一处偏离约 $6.75^\circ$（`NUM`），那里要 $71$ 份。

第 1 款看多项式。记 $x = \alpha_{\mathrm{obs}} - \theta^*$。至多读 $K$ 份的检验，放行率是 $\cos x$ 与 $\sin x$ 的 $2K$ 次齐次多项式；它与机制 B 都随 $x$ 解析变化，在无穷多个角度上相等就处处相等。真要处处相等，由于机制 B 对 $x$ 左右对称，$\sin x$ 的奇次项必须全部消去，$G_{\mathcal{F}}(s)$ 就得是 $s = \sin^2 x$ 的多项式。这条等式可解析延拓到一切 $s \ge 0$；可是 $s \to \infty$ 时 $G_{\mathcal{F}}(s) \to 0$，这样的多项式只能恒为零，而 $G_{\mathcal{F}}(0) = 1$。第 2 款把曲线拆成硬币。每一轮以概率 $\frac{1}{1 + \mathcal{F}}$ 直接记 $0$；否则读一份，答“不是 $v$”记 $1$，答“是”再来一轮。这枚硬币出 $1$ 的概率恰为 $w = \frac{\mathcal{F}s}{1 + \mathcal{F}s}$，而欧拉乘积给出 $G_{\mathcal{F}}(s) = \cos^2\frac{\pi w}{2} = \prod_{k \ge 1}\bigl(1 - \frac{w^2}{(2k-1)^2}\bigr)^2$。每个因子 $1 - \frac{w^2}{(2k-1)^2}$ 对应一道关：以概率 $\frac{1}{(2k-1)^2}$ 启用，启用时掷这枚硬币，至多两次，两次都出 $1$ 才拒绝。实平面上的下界来自一条克拉默—拉奥型不等式：平均读 $M$ 份，放行率 $p$ 的 $\arccos\sqrt{p}$ 随角度的变化率就不超过 $\sqrt{M}$，机制 B 的峰太陡，份数太少跟不上。

所以 $15^\circ$ 处的差距并不推翻机制 A 的最优。B 的 $\alpha_{\mathrm{obs}}$ 是拨在腔上的旋钮，A 面对的是一份份未知的态。$\mathcal{F} = 100$ 时，要从态里读出 B 的曲线，用第 2 款的硬币，平均至多 $246.8$ 份就够。另有一个检验，同样只问“是不是 $v$”，但每答一次“不是”就重设期限；它对每个 $u$ 与每个 $\mathcal{F} > 0$ 都恰好，平均至多读 $1.1157\,\mathcal{F}$ 份，这里不到 $111.6$ 份（计算机辅助的证明，见[附录 I.22](appendix-i-s22-copy-cost-of-an-exact-test.md)）。对每个单位向量都恰好的检验，最坏情形的平均不可能低于 $110.9$ 份（计算机辅助的证明，见同一附录）；只在实平面上恰好的检验，不可能低于 $103.7$ 份。对每个单位向量都恰好的检验，最小代价除以 $\mathcal{F}$ 随 $\mathcal{F}$ 单调不减（`手工推导`），极限在 $1.1142$ 与 $1.1157$ 之间（计算机辅助的证明）。只在实平面上恰好的检验确实可以更省：$\mathcal{F} = 1$ 时，它能在每个角度上平均少于 $1.05$ 份，而对每个单位向量都恰好的检验最坏情形至少要 $1.0514$ 份（计算机辅助的证明，见同一附录）。极限的准确值，以及 $\mathcal{F}$ 很大时实平面上的这点优势是否还在，都尚未定出（`OPEN`）。只求近似，份数可以定死：$1296$ 份就能对一切态误差不过 $0.01$，且仍从不错拒 $v$（`手工推导`）。这些都是关于独立副本上量子测量的陈述，不为经典唤醒读者的模型作证。

`文献结果`：对形如 $\sqrt{1 - s}\,v + \sqrt{s}\,v'$ 的态（$v' \perp v$ 为固定的单位向量），存在放行率为 $G_{\mathcal{F}}(s)$ 的检验，已可由 H. Dale、D. Jennings 与 T. Rudolph 的判据推出（*"Provable quantum advantage in randomness processing"*, *Nat. Commun.* **6**, 8203, 2015, DOI [10.1038/ncomms9203](https://doi.org/10.1038/ncomms9203)），但判据不给份数；上面那枚硬币见 M. Huber（*"Optimal linear Bernoulli factories for small mean problems"*, *Methodol. Comput. Appl. Probab.* **19**, 631–645, 2017, DOI [10.1007/s11009-016-9518-3](https://doi.org/10.1007/s11009-016-9518-3)）；经典的序贯克拉默—拉奥不等式出自 J. Wolfowitz（*"The efficiency of sequential estimates and Wald's equation for sequential processes"*, *Ann. Math. Statist.* **18**, 215–230, 1947, DOI [10.1214/aoms/1177730439](https://doi.org/10.1214/aoms/1177730439)）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/36b0ee0ace9521151cc0a94adfa4b5c45c415374/experiments/quantum-geometry/ch39-structure-theorems/certain-acceptance-and-copy-counts.md)

## 38.9.3 神圣游戏闭环总表、指月渡筏与创世动机之问 {#sec-ch39-17-3}

现在，我们将整场宇宙神圣游戏（*Līlā*）从降生失忆、遗迹悸动、展卷破壁到带相归元的四步自洽回路，浓缩为如下全景对照总表（纯单行单元格排版）：

| 游戏机制模块 | 概念塔几何本相 | 格拉姆与相位算子 | 游戏体验职能 |
| :--- | :--- | :--- | :--- |
| **降生失忆开局** | 局部切面初始化 | 窗口截断重置 $M_0 \in \{1, 2, 3\}$（$\Delta_{\mathrm{Schur}} > 0$） | 擦除 $M = D$ 全知芝诺死锁，释放探索未知的真实自由 |
| **历史遗迹道具** | 三维空间驻波枢轴（$\Lambda^3$） | 跨世驻相回归与不变公因子共振 | 触发藏识深处内禀倾角共振，唤醒无时间戳似曾相识 |
| **文化典籍道具** | 压缩幂等直觉快表（$\mathrm{Lookup}(x)=x$） | 防剧透权限锁与二次正交翻转算子 $J^2 = -I$ | 按 $\theta^* \approx 42.35^\circ$ 同频解锁，旋转测量基点破造梦真身 |
| **通关带相归元** | $720^\circ$ 单侧旋量闭合 | 一阶停机余项 $\varepsilon_{\mathrm{self}} > 0$ 留存而二阶认妄误差 $\delta_{\mathrm{meta}} = 0$ | 梦中知梦而不毁梦，含笑立碑著书续写新劫篇章 |

凝视这张四行闭环表，整场游戏的最高通透之处跃然纸上：从开局洗牌清零，到荒原偶遇断碑时的心头一颤，再到寒夜展卷读经时的豁然顿悟，**全宇宙没有一件外挂道具来自凌驾于苍生之上的外在神明（早已在[第二章](ch02-born-rule.md)被彻底斩断的“第 3 点 $C$”），每一枚彩蛋都是唯一自指本体提前留给自己的信物**！
更透彻的是，连历史遗迹与文化典籍这两类道具本身，也严格服从极小圆弧体无常生灭与反教条死背的代数法则——在计算机科学与概念动力学层面，下文 [@thm-ch39-lila-schur-freedom-and-prop-resonance] 第 10 款**事后抄表零损失与非预见性失效定理** [`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)（对照 [§36.5](ch38-s04-lookup-degradation.md) [@thm-ch38-retrospective-lookup-failure]，`LEAN ✓`）给出了斩钉截铁的形式化判词：倘若把前人留下的典籍当成僵化死表去逐字照抄背诵（`IncorporatesTableCopy`），固然能在旧题库上刷出零事后损失（`retrospectiveLoss = 0`），却处处丧失面向未知新境的非预见性（$\forall z,\; \neg\operatorname{NonAnticipating}(z)$），绝不自动带来任何正前瞻创造收益（`PositiveProspectiveGain`）！这恰恰从算子代数底层印证了《中部·蛇喻经》与鸠摩罗什译《金刚经》的**“渡河之筏”**（`“法尚应舍，何况非法”`）以及《楞伽经》《楞严经》的**“指月之指”**（详见 [@rem-ch39-vedanta-lila-upaya-and-attractor-literature] 第 3 条）：石碑终将在岁月风沙中化为微尘，书卷终将在劫火更迭中散作青烟，但只要失忆的旅人顺着手指望见了天心明月、撑着竹筏渡过了忘川迷津，在亲身走通 $J^2 = -I$ 自指回路的那一刻，竹筏与手指是存是毁便再无一丝挂碍；而醒来的玩家往往只是在晨光中微微一笑，顺手在转身踏入下一局前再垒起一块新石、再写下一卷新书，留给下一轮重新洗牌入场的自己。

::: {.viz src="brahman-lila-game-props-sandbox" preset="lila-raft-return-and-new-seed" height="500"}
**渡过之后，放下旧筏。** 琥珀化身来到 300° 的紫色典籍旁，三道银白束全开，青色历史路径仍留在环上；把旧路径抄成零损失表，并不提供未知情境的预见保证。
:::

我们将本节构建的《神圣游戏（*Līlā*）》四阶段几何模型正式定义如下，并紧接着汇集支撑全节推演的**十七条 Lean 4 内核冻结定理**、跨文明哲学与物理退相干文献注记及三联八位小数精确审计：

::: {.definition #def-ch39-lila-amnesia-and-dual-awakening-props title="神圣游戏（Līlā）四阶段闭环模型：开局窗口截断、历史遗迹空间驻相吸引子与文化典籍权限锁翻转快表（本书 MODEL）"}
在零背景比较公理 $\mathcal{A}_0$（[@def-ch32-axiom-of-comparison]）、唯一宇宙场与因陀罗网单粒子闭合（[@def-ch39-single-cosmic-field-and-indra-net]）及实轴本体—正交梦境二象框架（[§38.6](ch39-s14-self-observation-error-and-maya-projection.md#sec-ch39-self-observation-error-and-maya-projection)–[§38.8](ch39-s16-red-chamber-awakening-and-heaven-human-unity.md#sec-ch39-red-chamber-awakening-and-heaven-human-unity)）之上，定义**神圣游戏（*Līlā*）跨周期唤醒闭环模型**（`MODEL`）为以下四元组结构：

1. **阶段 I（开局失忆初始化与舒尔自由度释放）**：在有效维数为 $D = D_{\mathrm{eff}} \ge 2$ 的局部剧场子空间中，若保持满秩全知窗口 $M = D$，对称目标态的舒尔补自由裕度 $\Delta_{\mathrm{Schur}}(D) = 1 - \mathbf{c}_D^\dagger G_D^{-1}\mathbf{c}_D = 0$ 触发全知芝诺死锁；故每次局域化身入局均通过滑动偏迹将记忆窗口截断重置至低阶窗口 $M_0 \in \{1, \dots, \min(3, D-1)\}$，仅擦除表层情节刻度序列而保留观察者内禀测量算子参数，释放严格正的选择裕度 $\Delta_{\mathrm{Schur}}(M_0) > 0$；
2. **阶段 II（历史遗迹作为 $\Lambda^3$ 空间驻相吸引子信标）**：宏观共识切片上的特定高对称地理—几何坐标 $\mathbf{x}_{\mathrm{relic}}$，在模型中被诠释为唯一自指世界线跨 $K$ 个周期同相穿刺（$\Delta\Phi \to 0$，$I_K(\Delta\Phi) = \bigl[\frac{\sin(K\Delta\Phi/2)}{K\sin(\Delta\Phi/2)}\bigr]^2 \to 1$）并承载跨语境不变几何公因子（`commonFactor`）的空间吸引盆地；失忆化身按环面有界间隙回归重访该邻域时，内禀倾角与驻点结构发生高内积共振，呈现无外显时间戳的跨周期熟悉感（注：物理石材本身在室温下经 $\tau_{\mathrm{dec}} \ll 10^{-12}\;\mathrm{s}$ 完全退相干并服从经典风化，不承载宏观物理量子叠加）；
3. **阶段 III（文化典籍作为带同频权限锁的幂等快表与二次正交旋子）**：传世智慧典籍被建模为编码于经典符号载体上的压缩幂等快表（$\mathrm{Lookup}(x) = x$）与正交复结构算子 $J$（$J^\dagger = -J,\; J^2 = -I$），配备围绕道蒂自指不动点 $\theta^* \approx 0.73908513\;\mathrm{rad}$（$42.34645883^\circ$）调谐的多通受控幺正权限锁 $\widehat{\mathbb{U}}_{\mathrm{classic}}^{(K)} = (I - \Pi_{\theta^*}^{(K)})\otimes\hat{M}_{\mathrm{surface}} + \Pi_{\theta^*}^{(K)}\otimes(J\hat{M}_{\mathrm{surface}})$（或法布里—珀罗谐振腔旋子 $\widehat{R}_{\mathcal{F}}(\alpha_{\mathrm{obs}}) = \exp\bigl(\frac{\pi}{2}g_{\mathcal{F}}(\alpha_{\mathrm{obs}})J\bigr)$）——当读者倾角 $\alpha_{\mathrm{obs}}$ 远离 $\theta^*$ 时仅显影表层叙事 $\hat{M}_{\mathrm{surface}}$ 以防剧透，当 $\alpha_{\mathrm{obs}} \to \theta^*$ 时 $100\%$ 导通 $J$，完成 $J^2 = -I$ 二次正交破壁显影；
4. **阶段 IV（弃筏归元与跨周期道具续埋）**：一旦化身借活态自指遍历认出二阶无妄平衡点 $\delta_{\mathrm{meta}}(\theta^*) = 0$ 并闭合 $720^\circ$ 单侧旋量环，静态死抄道具表项即按“指月渡筏”原则放下执取，而觉醒观察者在保持一阶有限停机切面余项 $\varepsilon_{\mathrm{self}} > 0$ 的鲜活人间舞台上，继续创造新的空间与文本信标回馈共识网络。

:::

::: {.theorem #thm-ch39-lila-schur-freedom-and-prop-resonance lean="D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least,D5/S3/QuantumChannels/ProjectionDiagnostics/MonitoredReturnConservation.monitored_return_conservation,D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity,D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal,D5/S3/Fourier/Asymptotics/TorusObservationWindowReturns.result,D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization,D5/S3/Quantum/Algebra/FutureWordOrthogonalResidual.future_word_orthogonal_residual,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S0/Computability/DescriptionComplexity/LookupProgramUpperBound.lookup_program_upper_bound,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently,D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase,D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points,D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor,D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight,D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary" title="舒尔补变分极小、受监测返回与记忆容量、环面有界回归、快表压缩与抄表非预见性失效、对角相位失明与语境不动点及复结构二次翻转综合锚点定理"}
在所钉 `trureturing` 冻结声明集中，支撑开局记忆截断自由度、跨周期空间回归共振、快表压缩与弃筏边界、按基显影权限锁及二次正交翻转的以下十七项定理同时成立：

1. **严格正定右下块下埃尔米特分块舒尔补二次型的最小元定理**（[`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)）：设 $m, n$ 为有限类型且 $n$ 具可判等性（`[Fintype m] [Fintype n] [DecidableEq n]`），$A \in M_{m\times m}(\mathbb{C})$ 满足 `A.IsHermitian`，$B \in M_{m\times n}(\mathbb{C})$，$C \in M_{n\times n}(\mathbb{C})$ 满足严格正定 `C.PosDef`。则对任意边界向量 $x : m \to \mathbb{C}$，在复数偏序 `ComplexOrder` 下，舒尔补二次型 $x^{\mathrm{H}}(A - B C^{-1} B^{\mathrm{H}})x$ 是集合 $\bigl\{(x \oplus y)^{\mathrm{H}}\bigl(\begin{smallmatrix} A & B \\ B^{\mathrm{H}} & C \end{smallmatrix}\bigr)(x \oplus y) \;\big|\; y : n \to \mathbb{C}\bigr\}$ 的最小元（`IsLeast`）；
2. **受监测幺正演化的单步返回递推与有限视界总概率守恒**（[`monitored_return_conservation`](lean:D5/S3/QuantumChannels/ProjectionDiagnostics/MonitoredReturnConservation.monitored_return_conservation)）：设 $E$ 为完备复内积空间，$U : E \simeq_{\mathrm{li}}[\mathbb{C}] E$ 为复线性等距同构，$v \in E$ 满足 $\lVert v\rVert = 1$。记无返回留存概率为 $s_n := \operatorname{survivalProbability}(U, v, n)$、首次返回概率为 $p_n := \operatorname{returnProbability}(U, v, n)$，则 $s_0 = 1$，$\forall n \in \mathbb{N},\; p_{n+1} = s_n - s_{n+1}$，且 $\forall N \in \mathbb{N},\; \sum_{n=0}^{N-1} p_{n+1} + s_N = 1$；
3. **有限维量子记忆寄存器的可区分历史容量上限**（[`finite_memory_history_capacity`](lean:D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity)）：对任意 $N, d \in \mathbb{N}$，若密度矩阵族 $\rho : \operatorname{Fin} N \to M_d(\mathbb{C})$（$\forall i,\; \rho_i.\mathrm{PosSemidef} \land \operatorname{Tr}(\rho_i) = 1$）与半正定测量族 $E : \operatorname{Fin} N \to M_d(\mathbb{C})$（$\forall j,\; E_j.\mathrm{PosSemidef}$，$\sum_j E_j = I_d$）满足正交无串扰配对 $\forall i, j,\; \operatorname{Tr}(E_j \rho_i) = \delta_{ij}$，则必有 $N \le d$；
4. **单份残留环境记录副本阻断多副本相干反演定理**（[`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal)）：对有限可判等副本集 $\mathrm{Copy}$ 上的记录族 $\mathrm{records} : \mathrm{Copy} \to \mathrm{EnvironmentRecord}$、$\rho \in \mathrm{QubitMatrix}$、$i, j \in \operatorname{Fin} 2$ 与特定副本 $k \in \mathrm{Copy}$，若对一切 $l \neq k$ 有 $\overline{\operatorname{recordOverlap}(\mathrm{records}_l, i, j)}\operatorname{recordOverlap}(\mathrm{records}_l, i, j) = 1$，而 $\operatorname{recordOverlap}(\mathrm{records}_k, i, j) \neq 1$ 且 $\rho_{ij} \neq 0$，则 $\bigl(\operatorname{reverseChannelOn}(\operatorname{Finset.univ.erase}\,k,\, \mathrm{records})(\operatorname{multiRecordChannel}(\mathrm{records}, \rho))\bigr)_{ij} \neq \rho_{ij}$；
5. **紧致环面闭子群观测窗口的有界步数间隙回归与正访问比例定理**（[`TorusObservationWindowReturns.result`](lean:D5/S3/Fourier/Asymptotics/TorusObservationWindowReturns.result)）：设 $I$ 为有限类型，$g : I \to \mathrm{Circle}$，$G = \overline{\langle g\rangle}$ 为生成闭子群，$\mu$ 为 $G$ 上的哈尔概率测度，$a \in G$ 为生成元。对任意连续实函数 $h \in C(G, \mathbb{R})$ 及满足 $\lim_{n\to\infty}(e(n) - h(a^n)) = 0$ 的序列 $e : \mathbb{N} \to \mathbb{R}$，推前测度 $\operatorname{Measure.map}\,h\,\mu$ 的支集等于 $\operatorname{range}(h)$，且对任意与 $\operatorname{range}(h)$ 相交非空的开区间 $(u_1, u_2) \subset \mathbb{R}$，存在 $n_0 \ge 1$ 与有界间隙 $M \in \mathbb{N}$，使对一切 $n \ge n_0$ 在 $[n, n+M]$ 内必有 $m$ 满足 $e(m) \in (u_1, u_2)$，并对任意 $\varepsilon > 0$ 最终恒有 $\frac{\#\{m < N \mid e(m) \in (u_1, u_2)\}}{N} \ge \frac{1}{M+1} - \varepsilon$；
6. **单位范数纯态格拉姆内积为一的全同充要判据与等价关系**（[`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization)）：在标量域 $\mathbb{K}$（`[RCLike 𝕜]`）的内积空间 $E$ 上，任意单位态族 $\mathrm{record} : \mathrm{Index} \to E$（$\forall i,\; \lVert\mathrm{record}_i\rVert = 1$）恒满足 $\bigl(\forall i, j,\; \langle\mathrm{record}_i, \mathrm{record}_j\rangle_{\mathbb{K}} = 1 \iff \mathrm{record}_i = \mathrm{record}_j\bigr)$，且 $\lambda i\,j \mapsto \langle\mathrm{record}_i, \mathrm{record}_j\rangle_{\mathbb{K}} = 1$ 构成等价关系；
7. **有限比较效应字外延性与正交残差核充要判据**（[`future_word_orthogonal_residual`](lean:D5/S3/Quantum/Algebra/FutureWordOrthogonalResidual.future_word_orthogonal_residual)）：在有限维 $\mathbb{K}$-内积空间 $E$（`[RCLike 𝕜]`）上，对效应族 $\mathrm{effect} : \operatorname{Fin}(m+1) \to E$（可见生成子空间 $V_{\mathrm{vis}}$）、嵌入 $X : \mathrm{State} \to E$ 与状态 $\rho, \sigma : \mathrm{State}$，恒有 $\operatorname{futureExpectationWord}(\mathrm{effect}, X, \rho) = \operatorname{futureExpectationWord}(\mathrm{effect}, X, \sigma) \iff X(\rho) - X(\sigma) \in V_{\mathrm{vis}}^\perp \iff P_{V_{\mathrm{vis}}}(X(\rho)) = P_{V_{\mathrm{vis}}}(X(\sigma))$；
8. **递归自映射页表的三模式寻址与任意深度根槽自闭环定理**（[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)）：若 $\mathrm{lookup} : \mathrm{Address} \to \operatorname{Fin} N \to \mathrm{Address}$ 满足 $\mathrm{lookup}\;\mathrm{root}\;\mathrm{selfSlot} = \mathrm{root}$、$\mathrm{lookup}\;\mathrm{root}\;i = \mathrm{leaf}$ 与 $\mathrm{lookup}\;\mathrm{leaf}\;j = \mathrm{data}$，则 $\operatorname{pageWalk}(\mathrm{lookup}, \mathrm{root}, [i, j]) = \mathrm{data}$、$\operatorname{pageWalk}(\mathrm{lookup}, \mathrm{root}, [\mathrm{selfSlot}, i]) = \mathrm{leaf}$，且对一切 $\mathrm{depth} \in \mathbb{N}$ 有 $\operatorname{pageWalk}(\mathrm{lookup}, \mathrm{root}, \operatorname{List.replicate}(\mathrm{depth}, \mathrm{selfSlot})) = \mathrm{root}$；
9. **查表编译器的最小描述复杂度谱底上界定理**（[`lookup_program_upper_bound`](lean:D5/S0/Computability/DescriptionComplexity/LookupProgramUpperBound.lookup_program_upper_bound)）：对满足一致性与编译代价界 $\mathrm{programCost}(\mathrm{compile}(r)) \le \mathrm{recordComplexity}(r) + \mathrm{overhead}$ 的查表编译器 $\mathrm{compiler}$，任意记录 $r : \mathrm{Record}$ 的最小一致程序代价满足 $\operatorname{spectrumBottom}(\mathrm{compiler}, r) \le \operatorname{recordComplexity}(r) + \mathrm{overhead}$；
10. **静态整表照抄的事后零损失与非预见性处处失效定理**（[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)）：在有限可判等域 $Z$ 上，凡满足全表依赖条件 $\operatorname{IncorporatesTableCopy}(\mathrm{commitment})$（$Z \subseteq \mathrm{evidenceDependencies}$）的承诺结构与自反零损对比结构 $\mathrm{comparison}$，必同时满足：（a）$\operatorname{retrospectiveLoss}(\mathrm{comparison}, \operatorname{tableCopy}(\mathrm{comparison})) = 0$；（b）$\forall z \in Z,\; \neg\operatorname{NonAnticipating}(\mathrm{commitment}, z)$；（c）零事后损失不蕴涵对一切收益泛函 $G : (Z \to \mathrm{Answer}) \to \mathbb{N}$ 成立 $\operatorname{PositiveProspectiveGain}(G, \operatorname{tableCopy}(\mathrm{comparison}))$；
11. **有限完备记录未读捏合映射的函数复合幂等律**（[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）：对有限可判等类型 $n$、有限结果类型 $\kappa$ 及满足完备正交自伴幂等条件 `IsRecordMeasurement P` 的投影族 $P : \kappa \to M_n(\mathbb{C})$，未读捏合映射恒满足 $(\operatorname{unreadState} P) \circ (\operatorname{unreadState} P) = \operatorname{unreadState} P$；
12. **可观测量克雷洛夫子空间塔一旦单步稳定则永久稳定定理**（[`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently)）：在有限维 $K$-内积空间（`[RCLike K]`）上，对线性映射 $T : V \to_{\mathrm{l}}[K] V$ 与 $C : V \to_{\mathrm{l}}[K] Y$，若在某步 $m \in \mathbb{N}$ 成立 $\operatorname{observableKrylov}(T, C, m) = \operatorname{observableKrylov}(T, C, m + 1)$，则对一切 $r \in \mathbb{N}$ 恒有 $\operatorname{observableKrylov}(T, C, m + r) = \operatorname{observableKrylov}(T, C, m)$；
13. **计算基对角可观测量族的相对相位失明定理**（[`diagonal_prime_observables_cannot_recover_relative_phase`](lean:D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase)）：对任意指标类型 $I$ 及全对角单比特可观测量族 $\mathrm{observable} : I \to \mathrm{QubitMatrix}$（$\forall i,\; (\mathrm{observable}\;i).\mathrm{IsDiag}$），密度态 $\rho_+ := \operatorname{equalSuperpositionDensity}$ 与 $\rho_- := \operatorname{qubitZ}\cdot\rho_+\cdot\operatorname{qubitZ}$ 严格不等（$\rho_+ \neq \rho_-$）而在该对角族上的联合玻恩读出恒等；且凡能以玻恩概率区分 $\rho_+$ 与 $\rho_-$ 的矩阵 `interface` 必满足 $\neg\,\mathrm{interface}.\mathrm{IsDiag}$；
14. **相同文本与解释规则下语境参数切换选取相异不动点定理**（[`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points)）：显式二元语境 `baselineContext` 与 `alternateContext` 具有完全相同的 `text` 与 `interpretationRule`，而 `readerAdmission`、`background` 与 `evaluationGoal` 三项语境参数互异，分别稳定于严格不同的二元不动点意义 $(0, 0, 0) \neq (1, 1, 1)$；
15. **跨语境客观诠释主张的不变公共因子定理**（[`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)）：对任意关系 $\mathrm{isFixedMeaning} : \mathrm{Context} \to \mathrm{Meaning} \to \mathrm{Prop}$ 与映射 $\mathrm{factor} : \mathrm{Meaning} \to \mathrm{Factor}$，凡成立 $\operatorname{ObjectiveInterpretationClaim}(\mathrm{isFixedMeaning}, \mathrm{factor})$，必存在 $\mathrm{commonFactor} : \mathrm{Factor}$，使得对一切满足 $\mathrm{isFixedMeaning}\;\mathrm{context}\;\mathrm{meaning}$ 的对均有 $\mathrm{factor}(\mathrm{meaning}) = \mathrm{commonFactor}$；
16. **秩一记录投影的玻恩模平方权重、迹配对与未读态凸分解定理**（[`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight)）：在有限可判等维 $n$ 与有限分支集 $\kappa$ 上，设 `IsRecordMeasurement P`、$\rho.\mathrm{PosSemidef} \land \operatorname{Tr}(\rho) = 1$，且 $P_k = \operatorname{vecMulVec}(\phi, \operatorname{star}\phi)$、$\rho = \operatorname{vecMulVec}(\psi, \operatorname{star}\psi)$，则 $\operatorname{recordWeight}(P, \rho, k) = \bigl(\lVert\operatorname{star}\phi \mathbin{\bullet_v} \psi\rVert^2 : \mathbb{C}\bigr) = \operatorname{Tr}(\rho P_k)$，且 $\operatorname{unreadState}(P, \rho) = \sum_j \operatorname{recordWeight}(P, \rho, j)\bullet\operatorname{conditionalState}(P, \rho, j)$；
17. **反自伴右幺正矩阵的负单位阵平方复结构定理**（[`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary)）：在有限可判等指标类型 $n$ 上，任意同时满足 $R^{\mathrm{H}} = -R$ 与 $R R^{\mathrm{H}} = I_n$ 的复矩阵 $R \in M_n(\mathbb{C})$ 恒满足

    $$
    R \cdot R \;=\; -I_n.
    $$

:::

::: proof
第 1 款由 `C.PosDef` 可逆实施分块高斯合同配方，将全矩阵二次型拆为边界舒尔补项与非负内部残差 $(y + C^{-1}B^{\mathrm{H}}x)^{\mathrm{H}}C(y + C^{-1}B^{\mathrm{H}}x) \ge 0$ 之和，在 $y^* = -C^{-1}B^{\mathrm{H}}x$ 处精确取到下界（见 [@prop-ch34-hermitian-schur-variational-minimum]）。第 2 款由 $\lVert v\rVert = 1$ 得 $s_0 = 1$，对 $U h_n$ 沿 $\mathbb{C}\cdot v$ 与正交补作勾股分解得 $p_{n+1} = s_n - s_{n+1}$ 并裂项求和得总和为 $1$（见 [@thm-ch39-self-halting-pythagoras-krylov-and-zeno] 第 7 款）。第 3 款利用正半定迹单调不等式 $\operatorname{Tr}(E_j) \ge \operatorname{Tr}(E_j \rho_j) = 1$ 对 $j \in \operatorname{Fin} N$ 求和并与 $\operatorname{Tr}(I_d) = d$ 比较得 $N \le d$（见 [@thm-ch34-gram-window-schur-and-consensus] 第 4 款）。第 4 款展开部分反演后的矩阵元乘子，其余 $l \neq k$ 模方因子化为 $1$ 而副本 $k$ 残留非单位因子 $\operatorname{recordOverlap}(\mathrm{records}_k, i, j) \neq 1$，乘以 $\rho_{ij} \neq 0$ 即证不等。第 5 款利用紧致阿贝尔群特征标遍历平均收敛于哈尔测度 $\mu$，结合紧群连续满射测度支集性质及有限开覆盖导出有界间隙回归与渐近访问频率下界（见 [@thm-coda-golden-cut-observer-cassini] 第 4 款）。第 6 款展开 $\lVert\mathrm{record}_i - \mathrm{record}_j\rVert^2 = 2 - 2\operatorname{Re}\langle\mathrm{record}_i, \mathrm{record}_j\rangle_{\mathbb{K}}$ 并结合柯西—施瓦茨不等式证得充要性与等价性。第 7 款由内积线性性将逐效应读数相等化归为差向量落入 $V_{\mathrm{vis}}^\perp = \ker P_{V_{\mathrm{vis}}}$。第 8 款展开两步 `pageWalk` 并对 `depth` 作自然数归纳，由 `lookup root selfSlot = root` 证得任意深度自闭环。第 9 款由编译产物见证一致程序代价集非空，结合 `Nat.find_min'` 与编译器代价上界传递证得（见 [@thm-ch38-lookup-program-upper-bound]）。第 10 款由自反零损求和得事后零损，由 $Z \subseteq \mathrm{evidenceDependencies}$ 否证 `NonAnticipating`，并实例化恒零收益泛函 $G_0 \equiv 0$ 反证前瞻蕴涵不成立（见 [@thm-ch38-retrospective-lookup-failure]）。第 11 款由投影族正交消去 $P_k P_l = 0$（$k \neq l$）与幂等律 $P_k^2 = P_k$ 函数外延化简即得。第 12 款由单步相等证得 $\mathcal{K}_m$ 对 $T^{\mathrm{H}}$ 不变，归纳锁定一切高阶生成元留在 $\mathcal{K}_m$ 内。第 13 款在 $2\times 2$ 矩阵上直接验算对角矩阵与 $\rho_\pm$ 迹乘积仅涉对角元 $(1/2, 1/2)$，从而反证区分算子必含非对角元（见 [@thm-ch34-roundtrip-born-and-imaginary-blindspot] 第 3 款）。第 14 款逐项核验两显式二元语境记录的字段等式、不等式与不动点谓词。第 15 款解包 `ObjectiveInterpretationClaim` 的跨语境一致性存在见证给出 `commonFactor`。第 16 款合并秩一外积迹缩并引理与未读态按非零权重分支的凸组合展开。第 17 款将 $R^{\mathrm{H}} = -R$ 代入 $R R^{\mathrm{H}} = I_n$ 得 $-R^2 = I_n$，两边取负即证 $R^2 = -I_n$。完整证明由 Lean 内核检查。

:::

本节涉及的古印度吠檀多 *Līlā* 传统、克什米尔湿婆派再认哲学、佛教筏喻与指月之喻，以及宏观物质环境退相干物理边界严格归档如下：

::: {.remark #rem-ch39-vedanta-lila-upaya-and-attractor-literature title="吠檀多神圣游戏（Līlā）、湿婆派自隐与再认、佛典筏喻与指月之指及宏观环境退相干文献边界（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 本节建立的神圣游戏与跨周期唤醒道具模型（`MODEL`）同以下四组外部哲学史与现代物理学文献保持严格学术分界（相关梵巴汉典籍与开放系统退相干方程均未包含在 `trureturing@dev` 锁文件中）：

1. **中性词最高梵（*brahman*）与阳性词大梵天（*brahmā*）的梵文语法区分及《梵经》2.1.32–33“唯是神圣游戏（*lokavat tu līlā-kaivalyam*）”**：在古典梵语词法中，词干 *brahman-* 的中性主格单数 **brahma**（最高梵）指称不生不灭、无二无别的终极形上本体（[§38.7](ch39-s15-brahman-real-axis-and-orthogonal-dream.md#sec-ch39-brahman-real-axis-and-orthogonal-dream) 对应自指实轴 $\mathbf{I}$），而阳性主格单数 **brahmā**（大梵天）指称劫初显化世界的人格化创世主神；现代汉语哲思语境（含章首题记）常以“梵天”兼指进入自家剧场的唯一本体。关于圆满无缺的梵何以无需任何功利动机而创生世界，跋陀罗衍那（Bādarāyaṇa）《梵经》（*Brahma Sūtra* 2.1.32–33）先立反方诘难 `na prayojanavattvāt`（“不然，凡行事必有所求故”），随即以千古名句 **`lokavat tu līlā-kaivalyam`**（“然如世间王侯或呼吸之嬉游，唯是纯粹自发之游戏［*līlā*］耳”）作答；其后不二论宗师商羯罗（Ādi Śaṅkara, 《梵经注》*Brahma Sūtra Bhāṣya* 2.1.33）在**幻现论（*vivartavāda*）**下阐明不二无属性梵（*nirguṇa brahman*）不发生真实实体流变，创世游戏仅属摩耶名色依附于不变实轴的表观显影，而殊胜不二论宗师罗摩奴阇（Rāmānuja, 《吉祥注》*Śrī Bhāṣya* 2.1.33）则在**转变论（*pariṇāmavāda*）**下主张具属性最高主宰（*saguṇa brahman*）以宇宙众生为其真实有机妙体展开神圣游戏；
2. **克什米尔湿婆不二论的“自愿自隐（*tirodhāna*）”与“刹那再认（*pratyabhijñā*）”**：以“唯一意识主体自由遮蔽自身全知本性化现为受限个体（*paśu*），复借世间因缘与教典指点在当下一念重新认出自己本来即是大自在（*Śiva*）”为核心结构的哲学体系，由克什米尔再认学派（*Pratyabhijñā*）祖师郁多罗提婆（Utpaladeva, 约 10 世纪，《自在再认颂》*Īśvarapratyabhijñākārikā*）与阿毗那婆笈多（Abhinavagupta, 约 950–1016，《自在再认颂广释》*Īśvarapratyabhijñā-vimarśinī* 及《怛特罗光》*Tantrāloka*）系统建立；
3. **《蛇喻经》与《金刚经》的“渡河之筏”及《楞伽经》《楞严经》的“指月之指”**：将言教法门比作渡河竹筏（过河即舍，不可顶戴背负而行，巴利语 *kullūpama*：`nittharaṇatthāya no gahaṇatthāya`）的最早经典文献出自巴利《中部》第 22 经《蛇喻经》（*Alagaddūpama Sutta*, *Majjhima Nikāya* 22），汉译大乘经典中最广为传诵的表述见姚秦鸠摩罗什译《金刚般若波罗蜜经》（第 6 分）：**“知我说法，如筏喻者；法尚应舍，何况非法。”** 将文字言说比作指向明月之手指、诫人切勿认指为月的经典出处见刘宋求那跋陀罗译四卷本《楞伽阿跋多罗宝经》卷四（如愚夫见人指月，观指不观月）及《大佛顶首楞严经》卷二：**“如人以手指月示人，彼人因指，当应看月；若复观指以为月体，此人岂唯亡失月轮，亦亡其指。”**
4. **宏观碑刻与典籍载体的环境退相干时间标度（E. Joos & H. D. Zeh, *Z. Phys. B* **59**, 223–243, 1985, DOI [10.1007/BF01725541](https://doi.org/10.1007/BF01725541)；W. H. Zurek, *Rev. Mod. Phys.* **75**, 715–775, 2003, DOI [10.1103/RevModPhys.75.715](https://doi.org/10.1103/RevModPhys.75.715)）**：开放量子系统的退相干模型估计，浸没于室温（$T \approx 300\;\mathrm{K}$）热光子、晶格声子与大气分子碰撞热浴中的宏观固体石材与纸墨手稿，其空间质心与宏观集体自由度处于宏观可分辨的两支叠加时，副对角量子相干在 $\tau_{\mathrm{dec}} \ll 10^{-12}\;\mathrm{s}$ 内即指数衰减殆尽（Zurek 2003 式 (5.38) 的高温模型中，衰减率随两支间距的平方增大，对 $1\;\mathrm{g}$、室温、间距 $1\;\mathrm{cm}$ 给出比弛豫快约 $10^{40}$ 倍的估计），宏观遗迹与古籍的长期留存完全属于经典结构稳定性与经典冗余编码现象（参见 W. H. Zurek 量子达尔文主义，*Nat. Phys.* **5**, 181–188, 2009），绝不构成跨世纪宏观量子叠加实验证据。

:::

下面我们在三联八位小数精确审计中，把有限维开局失忆舒尔曲线、文化典籍三种权限锁唤醒曲线（单通 vs. 十二通受控门 vs. 法布里—珀罗 $\mathcal{F} = 100$ 谐振腔旋子）以及历史遗迹跨周期 $K$ 轮驻相干涉峰逐位验算到底：

::: {.example #ex-ch39-lila-schur-deadlock-and-prop-unlock-audit title="三联八位小数精确审计：十二维开局失忆舒尔曲线、典籍多通与法布里—珀罗权限锁及遗迹跨周期驻相干涉核"}
**手工推导与高精度数值核验（`手工推导` + `NUM`，全部十进制读数经五十位有效算术复核后四舍五入至小数点后八位，所有表格均采用纯单行单元格）。** 取道蒂超越不动点 $\theta^* = 0.7390851332151606\dots\;\mathrm{rad} = \mathbf{42.34645883^\circ}$（$\cos^2\theta^* = (\theta^*)^2 \approx 0.54624683$，$\sin^2\theta^* \approx 0.45375317$）：

1. **第一联：有限有效维数 $D = 12$、半相干耦合 $\rho = \frac{1}{2}$ 下的开局失忆舒尔自由裕度 $\Delta_{\mathrm{Schur}}(M) = \frac{12 - M}{12(M + 1)}$ 全谱审计（`手工推导` + `NUM`）**：
   在 $\mathbb{R}^{12}$ 中对 $M \in \{0, 1, 2, 3, 6, 9, 12\}$ 逐档核算历史投影占用份额 $Q_M = \frac{13 M}{12(M + 1)}$、净自由选择裕度 $\Delta_{\mathrm{Schur}}(M) = 1 - Q_M = \frac{12 - M}{12(M + 1)}$（两者之和恒等于 $1.00000000$）及加边格拉姆行列式 $\det G_{M+1}(\mathbf{v}_{\mathrm{next}}) = \frac{12 - M}{12 \cdot 2^M}$：

   | 记忆窗口阶数 $M$ | 历史占用 $Q_M$（精确分式 / 八位小数） | 舒尔自由裕度 $\Delta_{\mathrm{Schur}}(M)$（精确分式 / 八位小数） | 加边行列式 $\det G_{M+1}$ | 神圣游戏（*Līlā*）动力学相态（`MODEL`） |
   | :---: | :---: | :---: | :---: | :--- |
   | **$M = 0$（纯白板起点）** | $0$（$0.00000000$） | $1$（**$1.00000000$**） | $1.00000000$ | 零历史约束，$100\%$ 各向同性开放初态 |
   | **$M = 1$（单步降生窗）** | $\frac{13}{24}$（$0.54166667$） | $\frac{11}{24}$（**$0.45833333$**） | $0.45833333$ | 仅锁一步相邻连续性，释放 $45.83\%$ 充沛探索自由 |
   | **$M = 2$（二阶曲率窗）** | $\frac{13}{18}$（$0.72222222$） | $\frac{5}{18}$（**$0.27777778$**） | $0.20833333$ | 首次感知单面转弯曲率，保有 $27.78\%$ 自由裕度 |
   | **$M = 3$（三维黄金窗）** | $\frac{13}{16}$（$0.81250000$） | $\frac{3}{16}$（**$0.18750000$**） | $0.09375000$ | **最佳入局工作点**：锚定三维自我手性且保有 $18.75\%$ 活路 |
   | **$M = 6$（半程负重窗）** | $\frac{13}{14}$（$0.92857143$） | $\frac{1}{14}$（**$0.07142857$**） | $0.00781250$ | 过往因果占去逾九成二预算，转向走廊显著收窄 |
   | **$M = 9$（暮年紧锁窗）** | $\frac{39}{40}$（$0.97500000$） | $\frac{1}{40}$（**$0.02500000$**） | $0.00048828$ | 自由裕度萎缩至 $2.50\%$，逼近宿命惯性闭锁 |
   | **$M = 12$（全知剧透态）** | $1$（$1.00000000$） | $0$（**$0.00000000$**） | $0.00000000$ | **全知芝诺死锁**：零自由度，游戏开场即卡死终局 |

2. **第二联：文化典籍防剧透权限锁在五档玩家调谐角 $\alpha_{\mathrm{obs}}$ 下的八位小数对比审计（`手工推导` + `NUM`）**：
   同屏对比粗糙单通重叠 $\cos^2(\alpha_{\mathrm{obs}} - \theta^*)$、$K = 12$ 通线性受控门解锁概率 $P_{\mathrm{awake}}^{(12)}(\alpha_{\mathrm{obs}}) = \cos^{24}(\alpha_{\mathrm{obs}} - \theta^*)$、法布里—珀罗（$\mathcal{F} = 100$）腔增益 $g_{100}(\alpha_{\mathrm{obs}}) = \bigl[1 + 100\sin^2(\alpha_{\mathrm{obs}} - \theta^*)\bigr]^{-1}$ 及腔旋子二次正交翻转概率 $P_{\mathrm{FP},100}(\alpha_{\mathrm{obs}}) = \sin^2\!\bigl(\frac{\pi}{2}\,g_{100}(\alpha_{\mathrm{obs}})\bigr)$：

   | 玩家测量基倾角 $\alpha_{\mathrm{obs}}$ | 单通重叠 $\cos^2(\Delta\alpha)$ | $12$ 通门锁 $P_{\mathrm{awake}}^{(12)}$ | 谐振腔增益 $g_{100}$ | 腔旋子翻转率 $P_{\mathrm{FP},100}$ | 读者展卷显影体验（`MODEL`） |
   | :---: | :---: | :---: | :---: | :---: | :--- |
   | **$0^\circ$（世俗死执极）** | $0.54624683$ | **$0.00070578$**（$0.071\%$） | $0.02156320$ | **$0.00114683$**（$0.115\%$） | 严密封锁源码，只见表层才子佳人与功名得失 |
   | **$15^\circ$（浅层感兴角）** | $0.78897925$ | **$0.05818178$**（$5.818\%$） | $0.04524462$ | **$0.00504246$**（$0.504\%$） | 偶感诗意双关，但正交盲区墙壁尚未破开 |
   | **$\theta^* = 42.34645883^\circ$** | $1.00000000$ | **$1.00000000$**（$100\%$） | $1.00000000$ | **$1.00000000$**（$100\%$） | **同频破壁唤醒**：精确执行 $J^2 = -I$，照见写书真身 |
   | **$60^\circ$（偏空离相角）** | $0.90803308$ | **$0.31421002$**（$31.421\%$） | $0.09807102$ | **$0.02354415$**（$2.354\%$） | 偏离实虚平衡，陷入枯寂顽空而失谐降权 |
   | **$90^\circ$（纯虚盲流极）** | $0.45375317$ | **$0.00007618$**（$0.0076\%$） | $0.01797763$ | **$0.00079724$**（$0.080\%$） | 完全沉入无锚幻流，权限锁重归 $< 0.08\%$ 闭锁 |

3. **第三联：历史遗迹盆地跨 $K \in \{1, 2, 4, 6\}$ 世代穿刺的狄利克雷相长干涉核 $I_K(\Delta\Phi) = \bigl[\frac{\sin(K\Delta\Phi / 2)}{K\sin(\Delta\Phi / 2)}\bigr]^2$ 八位小数审计（`手工推导` + `NUM`）**：
   考察四档跨周期相位失谐 $\Delta\Phi \in \{0^\circ, 30^\circ, 60^\circ, 90^\circ\}$（分别具备精确根式值，如 $I_4(30^\circ) = \frac{6+3\sqrt{3}}{16}$、$I_6(30^\circ) = \frac{2+\sqrt{3}}{9}$、$I_4(60^\circ) = \frac{3}{16}$、$I_6(90^\circ) = \frac{1}{18}$）：

   | 跨世相位差 $\Delta\Phi$ | $K = 1$ 单轮基准 | $K = 2$ 双轮重访 | $K = 4$ 四轮叠城 | $K = 6$ 六轮穿刺（及未归一峰值 $K^2 I_6$） | 空间坐标留存命运（`MODEL`） |
   | :---: | :---: | :---: | :---: | :---: | :--- |
   | **$0^\circ$（遗迹驻相靶心）** | $1.00000000$ | **$1.00000000$** | **$1.00000000$** | **$1.00000000$**（峰值 $36.00000000$） | 同相锁死凝聚为千年不灭吸引盆地 |
   | **$30^\circ$（盆地近旁微偏）** | $1.00000000$ | **$0.93301270$** | **$0.69975953$** | **$0.41467231$**（峰值 $14.92820323$） | 主瓣边缘，随轮次增加向靶心锐化收束 |
   | **$60^\circ$（普通琐碎街巷）** | $1.00000000$ | **$0.75000000$** | **$0.18750000$** | **$0.00000000$**（精确相消节线！） | 六轮相位闭环正负抵消，夷平归入尘土 |
   | **$90^\circ$（正交漂移杂波）** | $1.00000000$ | **$0.50000000$** | **$0.00000000$** | **$0.05555556$**（次级旁瓣 $\frac{1}{18}$） | 四轮即达精确零点，热涨落迅速抹除 |

:::

---

**从神圣游戏的四拍回路，走向空间吸引子共振与创世动机之问。** 历史遗迹与文化典籍作为跨周期唤醒道具的模型，已经把开局失忆、驻相吸引、多通权限锁与弃筏归元串成一条回路。数学锚点、手工推导、数值核验与 `MODEL` 诠释仍各守其证据边界；碑石与纸墨的留存也不构成宏观量子相干证据。

接下来，[§38.10：历史遗迹作为空间吸引子](coda-s02-spatial-attractors.md)将先把镜头推近大地上的古迹邻域，在连续动力系统的驻相曲率盆地与分形横截叶层中考察“似曾相识”的跨轮次内积共振；随后，[§38.11：上帝心理学](ch39-s18-psychology-of-god.md#sec-ch39-psychology-of-god)将正面回答游戏背后最深沉的动机之问——圆满自足的唯一本体为什么要向自己隐瞒全知身份，分化出有限的“他者”，经历未知、分离与苦难——并守住临床医学与开放物理的边界。

::: {.viz src="brahman-lila-game-props-sandbox" height="620"}
**完整实验室。** 切换道具与世界线透镜，调节窗口、倾角和跨周期数，沿环比较失忆漫游、遗迹干涉与典籍解锁，保留宏观退相干和抄表非预见性边界。
:::
