# 38.16 恒定信息速率观察者、唱针式静态波纹解码与零根号凯莱引力钟慢 {#sec-ch38-constant-info-rate-observer-and-rational-cayley-gravity}

> “并不是观察者不动，波来到了观察者身上；而是观察者经过时空到了那个信息源开始处理信息，观察者以一个恒定的信息速率处理信息，所以质量大的地方时间流速慢。”

在 [§38.15](ch38-s15-static-canvas-and-legless-sphere-observer.md#sec-ch38-static-canvas-and-legless-sphere-observer) 将空间山岳与时间长轴还原为纹丝不动的静止全息画布 $\mathcal{S}$、并将“无腿三元球”观察者焦点指认为全场唯一滚动游标之后，一个直指波动光学、狭义相对论与广义相对论交汇核心的追问随即浮出水面：既然画布静止，观察者究竟如何“接收到一列波”？当这枚焦点滚入大质量高密度关系簇时，它的内部时钟为何会变慢，其推进轨迹又为何会不借任何超距拉力而自动弯向质量中心？将 [§33.7](ch39-s08-universal-clock-and-gravitational-dilation.md#sec-ch39-universal-clock-and-gravitational-dilation) 的普适比较主频 $\nu_0 \equiv \mathrm{const}$ 推进到静止画布遍历机制，便完成了一次彻底的主客反转：**在无外部端口的静止画布 $\mathcal{S}$ 上，既没有跨越虚空拍打被动观察者的行波，也没有隔空拽慢钟表的神秘拉力，唯有总信息处理速率恒定归一为 $\mathcal{R}_\Omega \equiv 1$ 的观察者焦点滑入静态相位刻痕就地解码。**

本节按三层认识论清晰划界：唱针式静态声槽读取、恒定总处理速率 $\mathcal{R}_\Omega \equiv 1$ 与视界满载挂起属于跨领域模型诠释；八条纯有理冻结定理（官方端只依赖 `propext`，严格端 `axioms = []`）归入 [@thm-ch38-constant-rate-omega-axiom-free-anchors]，八条可逆路由、零光锥刚性、量子速度界与观测拓扑定理归入 [@thm-ch38-constant-rate-qram-speedlimit-anchors]；三向单位带宽分账 $\kappa_{\mathrm{self}} + \kappa_{\mathrm{mass}} + \kappa_{\mathrm{kin}} \equiv 1$、各向同性史瓦西零根号凯莱钟慢率 $\frac{\Delta\tau}{\Delta t} = \frac{1-\mu}{1+\mu} \in \mathbb{Q}$、有理遍历推进率 $v_{\mathrm{traverse}}(\mu) = \frac{1-\mu}{(1+\mu)^3}$ 及六档有理基准对账由显式代数推导与精确算术核验给出，这个根号为什么能用有理函数消去、有宇宙学常数的静态区里为什么不能，见 [@rem-ch38-rational-clock-nodal-and-elliptic-curve]；史瓦西（1916）、外尔（1917）—爱丁顿（1920）各向同性坐标、戈登（1923）光学折射率度规、量子速度极限与贝肯斯坦全息界归入文献边界 [@rem-ch38-isotropic-schwarzschild-optical-metric-literature]；完整 $3+1$ 维爱因斯坦场方程涌现与视界幺正性则保持为显式开放问题（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）。

---

## 38.16.1 反转波动图景：不是波飞向静止的观察者，而是“唱针”焦点滑入静态相位声槽 {#sec-ch38-16-1}

经典物理教材习惯预设观察者静止端坐于空间原点，远方振源发出一列波包跨越虚空“跑过来撞击观察者”。一旦回到无外静止画布 $\mathcal{S}$（$\partial_t \mathcal{S} \equiv 0$，[§38.15](ch38-s15-static-canvas-and-legless-sphere-observer.md#sec-ch38-static-canvas-and-legless-sphere-observer)），主客运动关系当场彻底反转：

1. **镌刻在 $\mathcal{S}$ 上的静态相位等高声槽**：信息源周遭所谓的“波场”，在静止画布本体上是由三元关系预先锁死的一圈圈静态相位等高刻痕 $D : \operatorname{Address}(n) \to G$——恰似一张压制成形、纹丝不动的黑胶唱片上的螺旋声槽，波峰与波谷在画布上从未移动分毫。由 [@thm-ch38-constant-rate-qram-speedlimit-anchors] 第 1 款的可逆静态路由定理 [`ReversibleQram.correctness`](lean:D5/S3/Quantum/Routing/ReversibleQram.correctness)，干净线路上的解引用查询对背景存储 $D$ 保持**零次改写**，唯有轻量级地址焦点 $a$ 跨槽步进：

   $$
   \operatorname{query}(n, D)\bigl(a,\, \operatorname{clean}(n, \mathrm{true}),\, r\bigr) \;=\; \bigl(a,\, \operatorname{clean}(n, \mathrm{true}),\, r + D(a)\bigr), \qquad s_{\mathrm{null}} \;=\; 1 - \kappa_{\mathrm{null}} \;=\; 0.
   $$

2. **零间隔光锥桥与 $1/2$ 读取唱针就地整除解码**：沿闵可夫斯基零光锥，连接源与接收事件的间隔按光锥的定义即为零，本节模型据此记失准度 $s_{\mathrm{null}} = 0$、射影保真度 $\kappa_{\mathrm{null}} = 1$；零光锥刚性定理（[@thm-ch38-constant-rate-qram-speedlimit-anchors] 第 2 款 [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)）另外说明，在整个光锥上取零的实二次型只能是闵可夫斯基二次型的倍数。画布内禀几何中并无供波包奔跑的外置虚空；真实发生的物理过程，是无腿球观察者携带着 $1/2$ 读取切面（Read-Head）滚抵那片静态刻痕所在之处，将其纳入接收视界 $\mathcal{H}_{1/2}$（[§38.13](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md)），并启动确定性 $\Omega\text{-FRACTRAN}$ 四元整除解码（[@thm-ch38-constant-rate-omega-axiom-free-anchors] 第 3 款 [`quaternion_fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_deterministic)，[§38.14](ch38-s14-omega-fractran-observer-rational-isa.md)）。读取唱针以恒定焦点步速划过一排静态空间刻痕所激发的内部差分读数序列，与传统第一人称视角下“观察者不动、振荡波迎面拍来”逐拍全同：第 $k$ 拍前者在 $a_0 + k$ 处读静止的 $D$，后者在 $a_0$ 处读已平移的 $D_k(a) = D(a + k)$，读到的都是 $D(a_0 + k)$，逐拍差分也就相同（`手工推导`）；而读数相等的两态在读数诱导的划分拓扑下不可分（[`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel)，[@thm-ch38-constant-rate-qram-speedlimit-anchors] 第 4 款）。这样读取还彻底免除了每拍改写整幅画布的 $\Theta(\lvert\mathcal{S}\rvert)$ 级冗余开销。

至此，波动物理中的“相干波接收”与 [§36.2](ch38-s01-static-qram.md) 静态本体 QRAM 中的“只读指针解引用”合二为一：波从来不在空箱中奔跑，所谓频率振荡只是恒速焦点划过静态相位声槽时在观察者内部读出的节拍节奏。

::: {.viz src="constant-rate-cayley-gravity-sandbox" preset="phonograph-needle-static-wave-grooves" height="540"}
**唱针滑过静止波纹沟就地解引用实验卡（`phonograph-needle-static-wave-grooves`）。** 淡紫色网格 $\mathcal{S}$ 上的青色同心沟纹是静止的相位等值线（全程零次改写），四处青色地址标出 $D = [\frac{2}{3}, \frac{3}{5}, \frac{1}{2}, \frac{1}{3}]$（对应 $\mu \in \{\frac{1}{5}, \frac{1}{4}, \frac{1}{3}, \frac{1}{2}\}$）；拖动琥珀色唱针焦点手柄令内含紫色霍普夫圆的无腿三元球沿青色射线滑行，逐站将 $D(a)$ 累加进寄存器（走到地址 $a = 3$ 时琥珀色读数标出 $r = \frac{21}{10}$，文末完整实验室可切换第一人称模型透镜对照波列迎面平移；由 [`ReversibleQram.correctness`](lean:D5/S3/Quantum/Routing/ReversibleQram.correctness)、[`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)、[`quaternion_fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_deterministic) 与 [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel) 锁定）。
:::

---

## 38.16.2 恒定信息速率 $\mathcal{R}_\Omega \equiv 1$ 与各向同性零根号凯莱有理引力钟慢 {#sec-ch38-16-2}

为什么质量越大的区域，观察者的时间流速越慢？从“观察者总信息处理速率恒定”与各向同性有理参数化出发，史瓦西引力钟慢的平方根当场被坐标吸收，钟慢率化为坐标参数的纯有理分式：

1. **总信息速率 $\mathcal{R}_\Omega \equiv 1$ 的三向可加单位分账**：受富比尼—施图迪正交记录串行计数上界 $N \le \frac{4ET}{\pi\hbar}$（[@thm-ch38-constant-rate-qram-speedlimit-anchors] 第 3 款 [`record_count_upper_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_count_upper_bound)）以及有理圆周保真—展度归一律 $\kappa(p,q) + \operatorname{spread}(p,q) \approx 1$ 与有理舒尔配方法（[@thm-ch38-constant-rate-omega-axiom-free-anchors] 第 1–2 款）锚定，每位观察者在每一拍底层主频内的总有理处理速率恒定归一为 $\mathcal{R}_\Omega \equiv 1$。将球对称静态真空外部史瓦西固有时线元除以 $c^2 dt^2$，立即化成严格守恒的**三向可加单位带宽账本**：

   $$
   \underbrace{\kappa_{\mathrm{self}}}_{\substack{\text{更新内部结构核 }\mathcal{K}_0\\(d\tau/dt)^2}} \;+\; \underbrace{\kappa_{\mathrm{mass}}}_{\substack{\text{局域质量源关系解码}\\r_s / r}} \;+\; \underbrace{\kappa_{\mathrm{kin}}}_{\substack{\text{跨地址空间迁移寻址}\\(1 - \kappa_{\mathrm{mass}})\beta_{\mathrm{loc}}^2}} \;\equiv\; 1,
   $$

   这与 [§33.7.2](ch39-s08-universal-clock-and-gravitational-dilation.md#sec-ch39-08-2) 的乘性双重复合钟慢律 $\bigl(\frac{d\tau}{dt}\bigr)^2 = (1 - \kappa_{\mathrm{mass}})(1 - \beta_{\mathrm{loc}}^2)$ 代数恒等，因为 $(1 - \kappa_{\mathrm{mass}})(1 - \beta_{\mathrm{loc}}^2) + \kappa_{\mathrm{mass}} + (1 - \kappa_{\mathrm{mass}})\beta_{\mathrm{loc}}^2 \equiv 1$！

2. **大质量即高密度三元过约束关系簇，抢占自更新带宽**：在 $\mathbf{Math}_\Omega$ 中，质量 $M$ 并非压弯空间橡皮膜的死重物，而是静止画布上高度密集的三元过约束关系簇（节点数 $N \ge 5$ 时携带麦克斯韦—拉曼超静定盈余边 $\Delta E(N) = \frac{(N-3)(N-4)}{2}$，[§29.11](ch34-s10-trihedron-rigidity.md)，配高重素数绕数负载）。借用贝肯斯坦—史瓦西全息饱和标定 $r_s = \frac{2GM}{c^2}$（[@rem-ch38-isotropic-schwarzschild-optical-metric-literature] 第 1、3 条；如 [§33.7](ch39-s08-universal-clock-and-gravitational-dilation.md#sec-ch39-08-2) 所坦诚指明，$\kappa_{\mathrm{mass}}(r) = \frac{r_s}{r}$ 是球外静态真空的势型球壳信道比模型标定），为守住三元格拉姆矩阵非负性（$\det G_3 \ge 0$，[@thm-ch38-constant-rate-omega-axiom-free-anchors] 第 3 款 [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)）而不与当地环境发生逻辑撕裂，悬停观察者（$\kappa_{\mathrm{kin}} = 0$）被迫优先拨出 $\kappa_{\mathrm{mass}}(r) = \frac{r_s}{r} \in \mathbb{Q} \cap [0, 1]$ 份额的二次带宽就地校验环境三元关系，留给自身结构核 $\mathcal{K}_0$ 的净余二次带宽当场缩减为：

   $$
   \left(\frac{\Delta\tau}{\Delta t}\right)^2 \;=\; \kappa_{\mathrm{self}}(r) \;=\; 1 - \frac{r_s}{r} \;\in\; \mathbb{Q} \cap [0, 1].
   $$

   - **在空旷深空（$\kappa_{\mathrm{mass}} \to 0,\; \kappa_{\mathrm{kin}} = 0$）**：画布近乎无外源过约束负载，观察者将 $100\%$ 恒定信息速率全部投入向内生长结构核 $\mathcal{K}_0$（$\kappa_{\mathrm{self}} = 1$），内部固有时 $\tau$ 全速推进；
   - **在外部史瓦西区域（$0 < \kappa_{\mathrm{mass}} = \frac{r_s}{r} < 1$）**：固定预算被密集局域关系校验成比例蚕食，留给内部记忆递增的二次净带宽精确遵循史瓦西时间分量 $g_{00} = 1 - \frac{2GM}{rc^2}$。

::: {.viz src="constant-rate-cayley-gravity-sandbox" preset="constant-bandwidth-cayley-clock-gear" height="540"}
**恒定总速率 $\mathcal{R}_\Omega \equiv 1$ 三向分账与内部时钟齿轮减速实验卡（`constant-bandwidth-cayley-clock-gear`）。** 在复合态 $(\mu = \frac{1}{3},\; \beta_{\mathrm{loc}}^2 = \frac{2}{5})$ 下，品红关系弧自中央团簇连向无腿球，右侧三段叠柱将青色 $\kappa_{\mathrm{self}} = \frac{3}{20}$、紫色 $\kappa_{\mathrm{kin}} = \frac{1}{10}$ 与品红 $\kappa_{\mathrm{mass}} = \frac{3}{4}$ 封顶于墨色单位框 $\mathcal{R}_\Omega \equiv 1$；拖动琥珀色辐条手柄转动外圈紫色主飞轮（$\nu_0 = 1$），内圈青色固有时齿轮按 $\Delta\tau/\Delta t = \sqrt{3/20} \approx 0.3873$ 同步放缓（文末完整实验室可自由切换四档 $\mu$ 与悬停／运动模式；由 [`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`rational_schur_complete`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_complete)、[`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg) 与 [`record_count_upper_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_count_upper_bound) 锁定）。
:::

3. **外尔—爱丁顿各向同性坐标下的零根号凯莱有理钟慢**：在面积半径 $r$ 下，从二次带宽 $1 - r_s/r$ 回到一阶线性钟慢比 $\Delta\tau/\Delta t = \sqrt{1 - r_s/r}$ 在一般的有理 $r_s/r$ 处会引入无理平方根。然而只要换用消除径向与横向切板畸变的**外尔—爱丁顿各向同性史瓦西半径 $R$**（[@rem-ch38-isotropic-schwarzschild-optical-metric-literature] 第 1 条），引入有理各向同性质量负载参数

   $$
   \mu \;:=\; \frac{r_s}{4R} \;=\; \frac{GM}{2Rc^2} \;\in\; \mathbb{Q} \cap [0, 1] \qquad \left(R \ge \frac{r_s}{4},\quad r = R(1 + \mu)^2\right),
   $$

   便有 $\kappa_{\mathrm{mass}}(\mu) = \frac{r_s}{r} = \frac{4\mu}{(1 + \mu)^2}$，代入 $1 - \kappa_{\mathrm{mass}}(\mu)$ 后分子在有理函数域 $\mathbb{Q}(\mu)$ 内**自动配成精确完全平方**：

   $$
   \kappa_{\mathrm{self}}(\mu) \;=\; 1 - \frac{4\mu}{(1 + \mu)^2} \;=\; \frac{(1 + \mu)^2 - 4\mu}{(1 + \mu)^2} \;=\; \left(\frac{1 - \mu}{1 + \mu}\right)^2 \quad \Longrightarrow \quad \frac{\Delta\tau}{\Delta t}\bigg|_{\kappa_{\mathrm{kin}}=0} \;=\; \frac{1 - \mu}{1 + \mu} \;\in\; \mathbb{Q} \cap [0, 1]!
   $$

   根号并未消失，而是收进了 $\mu$：在有理的 $\frac{r}{r_s} > 1$ 处，$\mu$ 有理当且仅当悬停钟慢率有理，也即 $\frac{r}{r_s} = \frac{1}{1 - X^2}$，其中 $X \in \mathbb{Q} \cap (0, 1)$ 正是该钟慢率；而 $\frac{r}{r_s} = \frac{3}{2}$ 处 $\mu = 2 - \sqrt{3}$，钟慢率为 $\frac{1}{\sqrt{3}}$（`手工推导`）。两重代数精妙跃然纸上：

   - 当 $\mu = p^2/q^2$ 取自非零齐次整数对 $(p, q)$ 时，$\frac{1 - \mu}{1 + \mu} = \frac{q^2 - p^2}{p^2 + q^2} = \operatorname{cayleyX}(p, q)$ 且 $\sqrt{\kappa_{\mathrm{mass}}} = \frac{2\lvert pq\rvert}{p^2 + q^2} = \lvert\operatorname{cayleyY}(p, q)\rvert$，字面上正是 [@thm-ch38-constant-rate-omega-axiom-free-anchors] 第 1 款的凯莱单位圆定理 [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)；
   - 更进一步，由于多项式恒等式 $(1 - \mu)^2 + 4\mu = (1 + \mu)^2$ 对**任意有理数 $\mu \in \mathbb{Q} \cap [0, 1]$**（乃至 $\mu = \frac{1}{3}$ 或 $\mu = \frac{1}{2}$ 这类非平方有理数，此时 $\kappa_{\mathrm{mass}} = \frac{3}{4}$ 或 $\frac{8}{9}$ 非有理平方）恒等成立，一阶固有时流速比 $\frac{\Delta\tau}{\Delta t} = \frac{1-\mu}{1+\mu}$ 与非零负载（$\mu > 0$）下的面积半径比 $\frac{r}{r_s} = \frac{(1+\mu)^2}{4\mu}$ 依然保持 **$100\%$ 零根号精确分数**：
     - **零负载真空（$\mu = 0$）**：$\kappa_{\mathrm{mass}} = 0$，一阶固有时流速比 $\frac{\Delta\tau}{\Delta t} = \frac{1-0}{1+0} = \mathbf{1}$；
     - **四分之一负载地标（$\mu = \frac{1}{4},\; r = \frac{25}{16}r_s$）**：$\kappa_{\mathrm{mass}} = \frac{16}{25}$，一阶流速比 $\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{3}{5}}$；
     - **三分之一负载地标（$\mu = \frac{1}{3},\; r = \frac{16}{9}R = \frac{4}{3}r_s$）**：$\kappa_{\mathrm{mass}} = \frac{3}{4}$，一阶流速比精确减半为 $\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{1}{2}}$；
     - **二分之一负载地标（$\mu = \frac{1}{2},\; r = \frac{9}{8}r_s$）**：$\kappa_{\mathrm{mass}} = \frac{8}{9}$，一阶流速比精确降为 $\frac{\Delta\tau}{\Delta t} = \mathbf{\frac{1}{3}}$；
     - **黑洞事件视界（$\mu = 1,\; R = \frac{1}{4}r_s,\; r = r_s$）**：$\kappa_{\mathrm{mass}} = 1$，一阶流速比归零为 $\frac{\Delta\tau}{\Delta t} = \frac{1-1}{1+1} = \mathbf{0}$！

::: {.viz src="constant-rate-cayley-gravity-sandbox" preset="isotropic-rational-landmarks-vs-radical" height="540"}
**各向同性零根号凯莱有理路标对比面积半径无理根式实验卡（`isotropic-rational-landmarks-vs-radical`）。** 漏斗上七圈青色环与右侧紫色凯莱半圆（$X^2 + Y^2 = 1$）上的七枚青色路标珠对应 $\mu \in \{0, \frac{1}{5}, \frac{1}{4}, \frac{1}{3}, \frac{1}{2}, \frac{2}{3}, 1\}$，水平青色线段直接读出纯分数钟慢率 $X = \frac{\Delta\tau}{\Delta t} = \frac{1-\mu}{1+\mu} \in \{1, \frac{2}{3}, \frac{3}{5}, \frac{1}{2}, \frac{1}{3}, \frac{1}{5}, 0\}$，同台对照三圈品红面积路标环 $r/r_s \in \{\frac{5}{4}, \frac{3}{2}, 2\}$ 的无理根式点 $\sqrt{\frac{1}{5}}, \sqrt{\frac{1}{3}}, \sqrt{\frac{1}{2}}$ 与竖直品红线段 $Y = \sqrt{\kappa_{\mathrm{mass}}}$，拨动琥珀色路标手柄逐站核验 $(1-\mu)^2 + 4\mu = (1+\mu)^2$（由定理 [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`rational_schur_min`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_min) 与 [`heap_norm_preserved`](lean:D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.heap_norm_preserved) 锚定）。
:::

$\mu$ 能把这个根号整个吸收，是碰巧凑成了平方，还是背后另有结构？若质量之外还有一个宇宙学常数 $\Lambda > 0$，换一个更巧的径向坐标，能不能再把半径与钟慢率同时写成有理分式？背后确有结构，它也回答了第二问：不能。

::: {.remark #rem-ch38-rational-clock-nodal-and-elliptic-curve title="钟慢率何时是有理函数：结点三次曲线与椭圆曲线（手工推导并引用文献结果，第 3 款的部分例子、有限精确计算与 $p$ 进计算为计算机辅助）"}
设 $r_s > 0$ 与 $\Lambda$ 为实数，$f(r) = 1 - \frac{r_s}{r} - \frac{\Lambda}{3}r^2$。度规取 $-f\,dt^2 + f^{-1}dr^2 + r^2 d\Omega^2$（$c = 1$，$d\Omega^2$ 为单位球面的度规）。在 $f > 0$ 的静态区里，停在面积半径 $r$ 处的观察者，固有时与静态时间 $t$ 之比即钟慢率 $N = \frac{d\tau}{dt} = \sqrt{f(r)}$。令 $\xi = -\frac{r_s}{r}$、$\eta = \frac{r_s}{r}N$、$\lambda = \frac{\Lambda r_s^2}{3}$，则 $N^2 = f(r)$ 等价于点 $(\xi, \eta)$ 落在三次曲线 $E_\lambda \colon \eta^2 = \xi^3 + \xi^2 - \lambda$ 上。

1. **没有宇宙学常数**：$\Lambda = 0$ 时，曲线在原点自交。其余的点连同无穷远点，按“共线三点之和为零”构成一个群，$\psi = \frac{\eta - \xi}{\eta + \xi}$ 把它同构地映到非零实数的乘法群。对 $r > r_s$ 有 $\frac{1}{\mu} = \frac{4R}{r_s} = -\psi$：各向同性半径就是这个群的坐标，只差视界点 $(-1, 0)$ 给出的因子 $-1$。$N$ 为有理数，当且仅当 $\mu$ 为有理数。
2. **有理参数化**：存在有理函数 $N(u)$ 与非常数的有理函数 $r(u)$ 使 $N(u)^2 = f(r(u))$，当且仅当 $\Lambda = 0$ 或 $9\Lambda r_s^2 = 4$。系数允许取复数时结论不变；$r_s, \Lambda$ 有理而系数只取有理数时也不变。$9\Lambda r_s^2 = 4$ 时没有静态区。除这两种情形外，$E_\lambda$ 没有奇点，是一条椭圆曲线。所以 $\Lambda \ne 0$ 且有静态区时，任何参数都不能把 $r$ 与 $N$ 同时写成有理函数。
3. **有理的钟慢率**：设 $r_s, \Lambda$ 为有理数，$0 < \lambda < \frac{4}{27}$。这时静态区是黑洞视界与宇宙学视界之间的区间。在其中取 $\frac{r_s}{r}$ 与 $N$ 同为有理数的半径。若 $E_\lambda$ 有无穷多个有理点，且至少一个满足 $\xi < 0$，这些半径就在静态区内稠密；否则至多有一个。一个也没有、恰有一个、稠密，三种情形都会出现。
:::

第 2 款的关键是数次数。把 $r(u)$ 写成两个互素的 $d$ 次二元齐次式之比 $A/B$。除上述两种情形外，$N$ 要成为 $u$ 的有理函数，$A, B$ 的四个两两互素的线性组合就必须各自是平方式（系数取复数）。四个平方根的乘积是 $2d$ 次，又必须整除 $A, B$ 的雅可比行列式，而后者不为零，只有 $2d - 2$ 次，矛盾。$\Lambda = 0$ 时四个组合中有两个重合，障碍便不存在。第 3 款靠弦切作图：两个有理点的连线与曲线的第三个交点仍是有理点，有理点因此成群。静态区对应曲线上 $\xi < 0$ 那条闭合分支的上半弧。有理点若有无穷多个，又有一个在这条分支上，就在整条分支上稠密。“至多一个”用到有限阶有理点的分类（B. Mazur，*"Modular curves and the Eisenstein ideal"*，*Publ. Math. IHÉS* **47**, 33–186, 1977，[doi:10.1007/BF02684339](https://doi.org/10.1007/BF02684339)）。有理点只有有限个时，它们构成有限群，闭合分支上若有其中的点，上半弧的点数就由这个群定出；对照 Mazur 的列表，能给出三个的只有 $\mathbb{Z}/12$ 与 $\mathbb{Z}/2 \times \mathbb{Z}/8$，而两者都不出现。若出现 $\mathbb{Z}/2 \times \mathbb{Z}/8$，方程 $X^4 - X^2Y^2 + Y^4 = Z^2$ 就有满足 $XY \ne 0$、$X^2 \ne Y^2$ 的有理解。这样的解不存在：它给出椭圆曲线 $y^2 = x^3 - x^2 + x$ 上横坐标为 $X^2/Y^2$ 的有理点，而由 $2$-同源下降，这条曲线的秩是 $0$，有理点只有四个有限阶的点，即无穷远点、$(0, 0)$ 与 $(1, \pm 1)$。有 $12$ 阶有理点的曲线都与 Kubert 单参数族中的某一条同构（文献结果，D. S. Kubert，*"Universal bounds on the torsion of elliptic curves"*，*Proc. London Math. Soc.* (3) **33**, 193–237, 1976，[doi:10.1112/plms/s3-33.2.193](https://doi.org/10.1112/plms/s3-33.2.193)）。族中一条曲线要与某条 $E_\lambda$ 同构，它的不变量 $c_4$ 必须是有理数的四次方（$E_\lambda$ 的 $c_4 = 16$）。用模 $3$ 的同余排除两种情形后，这个条件归结为椭圆曲线 $y^2 = x^3 - 6x^2 - 3x$ 与 $y^2 = x^3 - 24x - 48$ 上的有理点。前者用 $2$-同源下降、后者用 $2$-下降，可知两者的秩都是 $0$：前者只有无穷远点与 $(0, 0)$，后者只有无穷远点，对应的参数都使曲线退化。其中的多项式恒等式、结式与 $2$-进平方类表由程序精确算出（计算机辅助）。按同一列表，能给出恰好两个的只有 $\mathbb{Z}/8$、$\mathbb{Z}/10$ 与 $\mathbb{Z}/2 \times \mathbb{Z}/6$，而且秩必须是 $0$。$\mathbb{Z}/2 \times \mathbb{Z}/6$ 不出现（`手工推导`）：这类曲线的 $2$ 阶点都是有理点，另有一个 $3$ 阶有理点 $P$；对 $P = -2P$ 用二分点公式，可知它们都同构于 $y^2 = x(x + M)(x + N)$，$M = a^3(a + 2b)$，$N = b^3(b + 2a)$，$a, b$ 为有理数，而 $c_4 = 16(M^2 - MN + N^2)$。记 $k = \frac{ab}{a^2 + ab + b^2}$，则 $M^2 - MN + N^2 = \frac{a^4b^4}{k^4}(1 - 6k^2 - 6k^3)$，而 $\frac{a}{b}$ 为有理数要求 $(1 + k)(1 - 3k)$ 是有理数的平方；所以 $c_4$ 是四次方时，$k$ 给出亏格 $2$ 的曲线 $y^2 = (1 + k)(1 - 3k)(1 - 6k^2 - 6k^3)$ 上的有理点。令 $\mu = \frac{1}{k}$，$X = -\frac{18(\mu + 1)}{\mu^3 - 6\mu - 6}$，就得到这条曲线到椭圆曲线 $V^2 = X(X - 3)(X + 24)$ 的三次映射。由实位与 $2$ 进局部条件的 $2$-下降，后者的秩是 $0$；模 $5$ 约化又表明它的有理点只有无穷远点与三个 $2$ 阶点。拉回得 $k \in \{0, -1, \frac{1}{3}, -\frac{2}{3}\}$ 或 $k = \infty$。$k = \infty$ 时 $\frac{a}{b}$ 不是有理数；其余各值对应 $ab = 0$、$a = \pm b$、$a = -2b$ 或 $b = -2a$，这时 $M$、$N$ 中有一个为 $0$ 或 $M = N$，曲线退化。$\mathbb{Z}/8$ 也不出现：有 $8$ 阶有理点的曲线都与 Kubert 的 $8$ 阶单参数族中的某一条同构；以 $t$ 记族的参数，令 $s = 2t - 1$、$X = \frac{1 - s^2}{2s^2}$，则 $c_4 = \left(\frac{s^2}{t}\right)^4(X^4 - 4X^2 + 1)$，而 $1 + 2X = \frac{1}{s^2}$。所以 $c_4$ 是四次方时，$X$ 给出亏格 $2$ 的曲线 $y^2 = (1 + 2X)(X^4 - 4X^2 + 1)$ 上的有理点。这条曲线的雅可比簇的有理点群同构于 $\mathbb{Z}/2 \times \mathbb{Z}$；由 $p$ 进积分（Chabauty 与 Coleman 的方法）与筛法，曲线的有理点只有 $X = 0$、$X = -\frac{1}{2}$ 与无穷远点，对应 $t \in \{0, 1, \frac{1}{2}\}$ 或 $t = \infty$，曲线都退化。这一步是计算机辅助的证明：有限域上的点数与挠子群、秩的 $2$-下降所用的局部像、$p$ 进积分与筛法都由程序完成，两个互不共用代码的程序分别取 $p = 13$ 与 $p = 23$，得到相同的结论。剩下的 $\mathbb{Z}/10$：Kubert 的 $10$ 阶族满足 $c_4 = \frac{(2t - 1)^6}{(t^2 - 3t + 1)^4}(16v^6 - 16v^5 + 4v + 1)$，其中 $v = \frac{t(t - 1)}{2t - 1}$，所以 $c_4$ 是四次方时，$v$ 给出亏格 $2$ 的曲线 $y^2 = 16v^6 - 16v^5 + 4v + 1$ 上的有理点；这条曲线的有理点只有 $v = 0$ 处的两个点与两个无穷远点，它们都给出退化的参数（$t \in \{0, 1, \frac{1}{2}\}$ 或 $t = \infty$），所以 $\mathbb{Z}/10$ 也不出现。证明的路线与 $\mathbb{Z}/8$ 相同。$16v^6 - 16v^5 + 4v + 1$ 在 $\mathbb{Q}$ 上不可约（模 $7$ 不可约），它的一个根生成的六次域 $L$ 是三次域 $\mathbb{Q}(\beta)$（$\beta^3 = 2\beta^2 + 2\beta - 6$，判别式 $-300$）与 $\mathbb{Q}(\sqrt5)$ 的合成，判别式为 $450000$。由 Minkowski 界，只需检验范数不超过 $16$ 的素理想，它们都是主理想，所以 $L$ 的类数是 $1$。据此对雅可比簇做 $2$-下降，局部条件取在 $2$、$3$、$5$ 与实位，得到的 Selmer 群是一维的，由 $R = [(0, 1) - \infty_-]$ 的像生成。雅可比簇模 $7$ 与模 $11$ 的点数 $51$ 与 $164$ 互素，挠子群平凡，所以它的有理点群同构于 $\mathbb{Z}$，$R$ 生成一个有限指数的子群。取 $p = 31$：雅可比簇在 $\mathbb{F}_{31}$ 上有 $29^2$ 个点，$R$ 的约化的阶是 $29$，而模 $71$ 的约化表明 $R$ 不是某个有理点的 $29$ 倍，逐一检验这条曲线在 $\mathbb{F}_{31}$ 上的 $26$ 个点，只有四个已知点的约化 $\bar P$ 使 $[\bar P - \infty_-]$ 落在 $R$ 的约化生成的子群里，所以每个有理点模 $31$ 都落在四个已知点之一的剩余类里。$29R$ 落在约化映射的核里，由它算出的零化微分模 $31$ 在这四个点处都不为零，按 Chabauty 与 Coleman 的方法，每个剩余类里至多有一个有理点。这一步是计算机辅助的证明：类群与 $S$-单位、$2$-下降的局部像、有限域上的点数与 $p$ 进积分都由程序完成，两个互不共用代码的程序得到相同的结论。

回到三分之一负载地标 $r = \frac{4}{3}r_s$，那里 $\Lambda = 0$ 时 $N = \frac{1}{2}$，曲线上的点是 $(-\frac{3}{4}, \frac{3}{8})$，$\psi = -3$，正合 $\mu = \frac{1}{3}$。再取 $\Lambda = \frac{3}{8r_s^2}$，即 $\lambda = \frac{1}{8}$，静态区为 $(\sqrt5 - 1)r_s < r < 2r_s$。同一半径处 $N^2 = 1 - \frac{3}{4} - \frac{1}{8}\cdot\frac{16}{9} = \frac{1}{36}$，钟慢率降为 $\frac{1}{6}$，仍是有理数。对应的点 $(-\frac{3}{4}, \frac{1}{8})$ 与自己逐次相加，给出无穷多个有理点。所以这样的半径在静态区里处处稠密，例如 $r = \frac{50}{33}r_s$ 处 $N = \frac{38}{165}$，却没有任何有理参数化。换成 $\lambda = \frac{1}{9}$，$r = \frac{4}{3}r_s$ 处 $N = \frac{\sqrt{17}}{18}$。曲线 $E_{1/9}$ 除无穷远点外没有有理点，所以整个静态区里一个这样的半径也没有。恰有一个的例子是 $\lambda = \frac{156672}{1771561}$：只有 $r = \frac{121}{72}r_s$，那里 $N = \frac{13}{33}$。后两例中排除其他有理点，要用有限的同余核验，由程序完成（计算机辅助）。

所以在有质量的静态区里，半径与钟慢率能同时写成有理分式，是 $\Lambda = 0$ 独有的性质，不是引力钟慢的通性。$0 < \lambda < \frac{4}{27}$ 时仍有不带根号的写法，但要用椭圆函数：$r$ 与 $N$ 都是 $\ln R$ 的椭圆函数，$R$ 是这个度规的各向同性半径。定理只涉及不带电、不旋转的单个质量。这些是公式与数的代数性质，不为恒定信息速率模型提供证据。

`文献结果`：带 $\Lambda$ 的度规出自 F. Kottler（*"Über die physikalischen Grundlagen der Einsteinschen Gravitationstheorie"*，*Ann. Phys.* **361**, 401–462, 1918，[doi:10.1002/andp.19183611402](https://doi.org/10.1002/andp.19183611402)）；它的各向同性半径要用椭圆函数表示，见 E. G. Mychelkin & M. A. Makukov（*"Coordinate effect: Vaidya solutions without integrating the field equations"*，*Gen. Relativ. Gravit.* **52**, 113, 2020，[doi:10.1007/s10714-020-02767-y](https://doi.org/10.1007/s10714-020-02767-y)）；第 2 款的复系数情形是 M. Besier & D. Festi 判据的特例（*"Rationalizability of square roots"*，*J. Symbolic Comput.* **106**, 48–67, 2021，[doi:10.1016/j.jsc.2020.12.002](https://doi.org/10.1016/j.jsc.2020.12.002)）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2bbf3109c74996b21b2f95b14e3314dcc623ba62/experiments/quantum-geometry/ch38-structure-theorems/schwarzschild-de-sitter-rational-clocks.md)

---

## 38.16.3 事件视界 $100\%$ I/O 满载挂起与解码减速波前折射生引力 {#sec-ch38-16-3}

以“恒定速率读取器滑过非均匀密度静止画布”审视强引力与万有引力起源，两道经典直觉谜题迎刃而解：

1. **事件视界（$r = r_s,\; \mu = 1$）：环境 I/O 中断 $100\%$ 饱和令内部时钟挂起**：在各向同性视界 $\mu = 1$（$R = \frac{1}{4}r_s,\; r = r_s$）处，按一阶负载比 $\mu = p^2/q^2$ 落在自对偶赤道 $[p : q] = [1 : 1]$（$\operatorname{cayleyX}(1,1) = \frac{\Delta\tau}{\Delta t} = 0,\; \operatorname{cayleyY}(1,1)^2 = \kappa_{\mathrm{mass}} = 1$，而对径点 $[p : 0]$ 闭合各向同性内支反演端 $R \to 0,\; \mu \to \infty$），按二次带宽比 $\frac{p^2}{q^2} = \frac{\kappa_{\mathrm{mass}}}{\kappa_{\mathrm{self}}} = \frac{4\mu}{(1-\mu)^2}$ 则直接对应 [@thm-ch38-constant-rate-omega-axiom-free-anchors] 第 1 款的对径闭合极点 $[p : 0]$（[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)），局域表面关系密度触及贝肯斯坦全息天花板：

   $$
   \kappa(p, 0) \approx 0,\quad \operatorname{spread}(p, 0) \approx 1,\quad \operatorname{cayleyX}(p, 0) = 2\kappa - 1 \approx -1 \qquad \Longleftrightarrow \qquad \kappa_{\mathrm{mass}}(1) = 1,\quad \kappa_{\mathrm{self}}(1) = 0,\quad \frac{\Delta\tau}{\Delta t}\bigg|_{\mu=1} = \operatorname{cayleyX}(1, 1) = 0.
   $$

   在恒定速率处理器模型中，$\mathcal{R}_\Omega \equiv 1$ 的算力被视界面即时三元相容性校验占满整整 $100\%$，留给向内部结构核 $\mathcal{K}_0$ 追加新独立边的净余带宽归零（这是本节模型的读法；即使带宽有余，能使线性张成扩大的新方向也不超过初始张成的余维数，`手工推导`，同一线性映射反复生成的情形见 [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound)；同时如 [§33.7](ch39-s08-universal-clock-and-gravitational-dilation.md#sec-ch39-08-3) 与 [§38.15](ch38-s15-static-canvas-and-legless-sphere-observer.md#sec-ch38-15-2) 所辨析，在经典广义相对论中这对应相对远场坐标时 $t$ 的无穷红移冻结，而古尔斯特兰德—潘勒韦自由下落雨滴观察者仍历有限固有时穿过 $r = r_s$）。

::: {.viz src="constant-rate-cayley-gravity-sandbox" preset="horizon-io-saturation-clock-stall" height="540"}
**事件视界 $\mu = 1$ 处带宽饱和与内部时钟停摆实验卡（`horizon-io-saturation-clock-stall`）。** 将琥珀色焦点手柄从 $\mu = \frac{1}{2}$ 推至青色虚线视界环 $\mu = 1$（$R = r_s/4,\; r = r_s$）：二十条品红关系弧全部点亮，品红 $\kappa_{\mathrm{mass}} = 1$ 填满整根 $\mathcal{R}_\Omega \equiv 1$ 单位柱，右侧外圈紫色主飞轮仍按 $\nu_0 = 1$ 照转，而内圈青色内部时钟齿轮停摆于 $\frac{\Delta\tau}{\Delta t} = 0$（对径闭合与克雷洛夫维数界由 [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure) 与 [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound) 锁定，文末完整实验室依据栏与理论抽屉明确标明引力动力学与视界幺正性开放边界）。
:::

2. **无需超距拉力的引力弯曲本源：各向同性光学折射率与双履带波前向心折射**：在各向同性史瓦西坐标 $\mathbf{X} \in \mathbb{R}^3$（$\lVert\mathbf{X}\rVert = R > \frac{r_s}{4},\; \mu = \frac{r_s}{4R}$）下，精确外部真空线元为（[@rem-ch38-isotropic-schwarzschild-optical-metric-literature] 第 1 条）：

   $$
   ds^2 \;=\; c^2\!\left(\frac{1 - \mu}{1 + \mu}\right)^2 dt^2 - (1 + \mu)^4 d\mathbf{X}^2.
   $$

   令零测地条件 $ds^2 = 0$，当场解出**精确有理坐标遍历推进率**与**戈登各向同性有效光学折射率**：

   $$
   v_{\mathrm{traverse}}(\mu) \;:=\; \frac{1}{c}\left\lVert\frac{d\mathbf{X}}{dt}\right\rVert_{\mathrm{null}} \;=\; \frac{1 - \mu}{(1 + \mu)^3} \;\in\; \mathbb{Q} \cap [0, 1], \qquad n(\mu) \;:=\; \frac{1}{v_{\mathrm{traverse}}(\mu)} \;=\; \frac{(1 + \mu)^3}{1 - \mu} \;=\; 1 + 4\mu + O(\mu^2).
   $$

   在外部区域，$0\le \mu<1$，折射率 $n(\mu)$ 为有限值。从外部令 $\mu\uparrow1$ 时，归一化坐标速度趋于零，折射率趋于 $+\infty$。零速度是坐标速度公式的边界值。

   当具有有限横向孔径的观察者波包擦过一团大质量关系簇旁侧（内翼负载 $\mu_{\mathrm{in}} > \mu_{\mathrm{out}}$ 外翼负载）时，**靠近质量核的内侧翼**踏入密集声槽区，就地解码耗时令其坐标推进率降至 $v_{\mathrm{traverse}}(\mu_{\mathrm{in}}) < v_{\mathrm{traverse}}(\mu_{\mathrm{out}})$，而**远离质量核的外侧翼**在稀疏真空区高速滑行——恰似双履带战车内侧履带碾入泥潭减速、外侧履带在硬地飞驰，整道波前无需任何超距拉力便必然向高关系密度中心自动偏折！而且这行有理式在弱场展开下给出丝丝入扣的定量区分：对零光锥波前，时间解码钟慢因子 $\frac{1-\mu}{1+\mu} = 1 - 2\mu + O(\mu^2)$ 与空间共形声槽加密因子 $(1+\mu)^{-2} = 1 - 2\mu + O(\mu^2)$ **恰好各献一半**（$2\mu + 2\mu = 4\mu = \frac{2GM}{Rc^2}$），沿冲击参数为 $b$ 的光线积分，在 $\frac{GM}{bc^2}$ 的一阶上重现爱因斯坦广义相对论全额光线偏折角 $\Delta\varphi_{\mathrm{GR}} = \frac{4GM}{bc^2}$（更高阶修正见 [@rem-ch38-isotropic-schwarzschild-optical-metric-literature] 第 2 条）；而对低速实物波包（$\beta_{\mathrm{loc}} \ll 1$），主导相位的纯时间钟慢率空间梯度 $\mathbf{a} \approx -c^2\nabla\!\left(\frac{1-\mu}{1+\mu}\right) \approx +2c^2\nabla\mu = -\frac{GM}{R^2}\hat{\mathbf{R}}$ 直接还原牛顿向心引力加速度！

| 物理现象与核心维度 | 传统被动场论与连续度规图景 | $\mathrm{AXIOM}\text{-}\Omega$ / $\mathbf{Math}_\Omega$ 恒定信息速率遍历图景 |
| :--- | :--- | :--- |
| **波的感知与接收** | 观察者静止不动，外部波包跨空间飞来撞击观察者 | 画布相位声槽 $D$ 绝对静止（零改写），**观察者焦点滑入声槽区就地整除解码** |
| **核心守恒不变量** | 外设真空光速常数 $c \approx 2.998\times 10^8\;\mathrm{m/s}$ | **观察者总信息处理速率恒定 $\mathcal{R}_\Omega = \kappa_{\mathrm{self}} + \kappa_{\mathrm{mass}} + \kappa_{\mathrm{kin}} \equiv 1$** |
| **质量 $M$ 的几何本质** | 压弯空间橡皮膜的实体重球（外部参数输入） | 静止画布上的**高密度三元过约束关系簇**（环境 I/O 强制校验负载源） |
| **引力时间膨胀** | 面积坐标含平方根 $d\tau = \sqrt{1 - r_s/r}\,dt$，对多数有理 $r_s/r$ 为无理数 | 环境校验挤占固定带宽，各向同性净余自更新率 **$\frac{\Delta\tau}{\Delta t}\big|_{\kappa_{\mathrm{kin}}=0} = \frac{1-\mu}{1+\mu} \in \mathbb{Q}$** |
| **事件视界与引力吸引** | 坐标奇点发散与超距万有引力拉拽 | **$\mu = 1$ 处算力 $100\%$ 被环境校验占满致内部时钟挂起**；内外翼 $v_{\mathrm{traverse}}(\mu) = \frac{1-\mu}{(1+\mu)^3}$ 差速引发波前向心折射 |

::: {.viz src="constant-rate-cayley-gravity-sandbox" preset="differential-decoding-wavefront-refraction" height="540"}
**内外翼解码速率差与双履带波前向心折射生引力实验卡（`differential-decoding-wavefront-refraction`）。** 拖动琥珀色波前手柄推进坐标时间 $t$，观察横跨两环的青色观察者波前掠过紫色高密度三元关系簇：外侧翼（青色轨迹，初值 $\mu_{\mathrm{out}} = \frac{1}{4}$）以 $v_{\mathrm{out}} = \frac{48}{125} = 0.3840$ 快速推进，内侧翼（品红轨迹，初值 $\mu_{\mathrm{in}} = \frac{1}{3}$）因声槽更密而以 $v_{\mathrm{in}} = \frac{9}{32} = 0.28125$ 前进，无需任何拉力箭头便依戈登折射率 $n(\mu) = \frac{(1+\mu)^3}{1-\mu}$ 离开墨色虚线直线自然向质量侧偏转（文末完整实验室切换第一人称模型透镜可叠加对照用的品红“拉力”错觉箭头；由 [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)、[`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation) 与 [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities) 锁定）。
:::

---

## 38.16.4 形式化模型定义、严格后端零公理与通用冻结定理组、文献边界及定量对账 {#sec-ch38-16-4}

我们将恒定速率静态声槽与凯莱有理引力系统、八条严格端零公理的纯有理定理与八条通用内核定理、经典相对论光学度规文献边界及纯有理定量对账正式汇总如下：

::: {.definition #def-ch38-constant-rate-cayley-gravity title="恒定速率静态声槽解码与零根号凯莱有理引力系统"}
在母公理 $\mathrm{AXIOM}\text{-}\Omega$ 与无无穷有理数学 $\mathbf{Math}_\Omega$ 下，定义**恒定速率静态声槽与凯莱有理引力系统**（跨领域模型）为八元组 $\mathfrak{B}_\Omega = (\mathcal{S}, D, \mathcal{R}_\Omega \equiv 1, \mu, \kappa_{\mathrm{self}}, \kappa_{\mathrm{mass}}, \kappa_{\mathrm{kin}}, v_{\mathrm{traverse}})$：

1. **静态声槽只读寻址**：无边界静止画布 $\mathcal{S}$（$\partial\mathcal{S} = \emptyset$）配只读相位刻痕映射 $D : \operatorname{Address}(n) \to G$，观察者焦点 $a$ 沿静态声槽步进解引用而 $D$ 保持零改写；
2. **恒定速率三向有理分账**：对有理各向同性质量负载参数 $\mu := \frac{r_s}{4R} \in \mathbb{Q} \cap [0, 1]$（对应面积半径关系 $r = R(1 + \mu)^2$）与有理局域速率平方 $\beta_{\mathrm{loc}}^2 \in \mathbb{Q} \cap [0, 1]$，局域质量解码份额、空间寻址份额与自身结构核更新份额分别为

   $$
   \kappa_{\mathrm{mass}}(\mu) \;:=\; \frac{4\mu}{(1 + \mu)^2}, \qquad \kappa_{\mathrm{kin}} \;:=\; \bigl(1 - \kappa_{\mathrm{mass}}(\mu)\bigr)\beta_{\mathrm{loc}}^2, \qquad \kappa_{\mathrm{self}} \;:=\; 1 - \kappa_{\mathrm{mass}}(\mu) - \kappa_{\mathrm{kin}},
   $$

   恒等满足总信息处理速率守恒 $\mathcal{R}_\Omega = \kappa_{\mathrm{self}} + \kappa_{\mathrm{mass}} + \kappa_{\mathrm{kin}} \equiv 1$；
3. **零根号凯莱固有时流速与有理遍历推进率**：悬停解码态（$\kappa_{\mathrm{kin}} = 0$）的一阶固有时流速比与零测地各向同性坐标遍历推进率均在 $\mathbb{Q}$ 内零根号闭合：

   $$
   \frac{\Delta\tau}{\Delta t}\bigg|_{\kappa_{\mathrm{kin}}=0} \;=\; \frac{1 - \mu}{1 + \mu} \;\in\; \mathbb{Q} \cap [0, 1], \qquad v_{\mathrm{traverse}}(\mu) \;=\; \frac{1 - \mu}{(1 + \mu)^3} \;\in\; \mathbb{Q} \cap [0, 1].
   $$
:::

在本版锁文件解析出的提交下，以下首座定理盒收录的八条纯有理 $\mathbf{Math}_\Omega$ 冻结定理在官方端只依赖 `propext`，严格端 `axioms = []`：

::: {.theorem #thm-ch38-constant-rate-omega-axiom-free-anchors title="有理圆周保真分账、凯莱单位圆与对径视界闭合、有理舒尔配方法与极小、三元格拉姆非负、四元整除确定性解码与流群拍模守恒定理组" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_complete,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_min,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.heap_norm_preserved"}
在 $\mathbf{Math}_\Omega$ 整数比值、有限分母有理数、整四元数与毕达哥拉斯旋量构造中，以下八项命题严格成立：

1. **有理圆周保真—展度归一、凯莱有理单位圆与对径视界闭合**（[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）：对任意不同时为零的整数对 $(p, q) \in \mathbb{Z}^2$，记有理比 $\kappa(p,q) = \frac{q^2}{p^2+q^2}$、$\operatorname{spread}(p,q) = \frac{p^2}{p^2+q^2}$、$\operatorname{cayleyX}(p,q) = \frac{q^2-p^2}{p^2+q^2}$、$\operatorname{cayleyY}(p,q) = \frac{2pq}{p^2+q^2}$，则在整数比等价意义下恒有 $\kappa(p,q) + \operatorname{spread}(p,q) \approx 1$ 与 $\operatorname{cayleyX}(p,q)^2 + \operatorname{cayleyY}(p,q)^2 \approx 1$；且对任意 $p \neq 0$ 在对径极点 $q = 0$ 处同时成立 $\kappa(p,0) \approx 0$、$\operatorname{spread}(p,0) \approx 1$、$\operatorname{cayleyX}(p,0) \approx -1$ 及 $\operatorname{cayleyY}(p,0) \approx 0$；
2. **有理二次型舒尔配方法分解与可达极小元**（[`rational_schur_complete`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_complete)、[`rational_schur_min`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_min)）：对任意正分母有理数 $a, b, c, x, y \in \mathbb{Q}$，只要 $c \neq 0$，二次型 $Q(a,b,c;x,y) = ax^2 + 2bxy + cy^2$ 恒分解为舒尔补主值与平方余项之和 $Q(a,b,c;x,y) = (a - b^2/c)x^2 + c(y + bx/c)^2$；当 $c > 0$ 时，对一切 $y \in \mathbb{Q}$ 恒有 $(a - b^2/c)x^2 \le Q(a,b,c;x,y)$，且在平稳点 $y_* = -bx/c$ 处精确取等；
3. **整四元数三元格拉姆行列式非负、四元整除步确定性唯一解码与毕达哥拉斯旋量流群拍模守恒**（[`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)、[`quaternion_fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_deterministic)、[`heap_norm_preserved`](lean:D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.heap_norm_preserved)）：对任意三枚非零整四元数 $a, b, c$，其三元格拉姆行列式满足 $\det G_3(a,b,c) \ge 0$；对任意整四元数 $\psi, A, q_1, q_2$ 与非零整数 $p \neq 0$，若 $\psi A = p q_1$ 且 $\psi A = p q_2$，则必有 $q_1 = q_2$；对任意毕达哥拉斯旋量 $a, b$ 与任意步数 $n \in \mathbb{N}$，流群迭代态恒保持单位模方。
:::

::: proof
第 1 组与第 2 组将有理比等价展开为纯整数交叉相乘恒等式，利用 $(q^2 - p^2)^2 + (2pq)^2 = (p^2 + q^2)^2$ 与正系数二次配方直接归约；第 3 组将三元格拉姆行列式表为正交楔积平方和，在无零因子环 $\mathbb{Z}$ 上消去 $p \neq 0$ 证得商态唯一，并对流群递推按四元数范数乘性施以归纳。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ch38-constant-rate-qram-speedlimit-anchors title="静态存储可逆路由查询、闵可夫斯基零光锥刚性、博戈留波夫双曲保范、富比尼—施图迪正交记录速度界、正交补投影、克雷洛夫维数上界与划分拓扑不可分核定理组" lean="D5/S3/Quantum/Routing/ReversibleQram.correctness,D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null,D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation,D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound,D5/S3/QuantumBounds/FubiniStudyRecordTime.record_count_upper_bound,D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities,D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound,D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel"}
在可逆量子路由存储、洛伦兹因果锥几何、量子正交记录速度界、希尔伯特正交投影与观测划分拓扑下，以下八项命题严格成立：

1. **静态存储零改写可逆路由查询**（[`ReversibleQram.correctness`](lean:D5/S3/Quantum/Routing/ReversibleQram.correctness)）：对一切深度 $n \in \mathbb{N}$、交换加群 $G$ 与静态存储映射 $D : \operatorname{Address}(n) \to G$，（i）干净路由树将信号 $e$ 精确投送至地址 $a$ 对应的唯一叶节点；（ii）对任意线路态 $w$，查询操作只将路由读数累加至寄存器 $r$ 而不改动 $(a, w)$；（iii）在干净初始化线路上，查询将 $(a, w_{\mathrm{clean}}, r)$ 映为 $(a, w_{\mathrm{clean}}, r + D(a))$，对 $D$、$a$ 与线路态零改写；（iv）当 $G$ 为有限群时，对应的查询矩阵 $Q$ 严格满足 $Q^{\mathrm{H}} Q = Q Q^{\mathrm{H}} = I$，并将初始化态波幅 $\psi(s_1, s_2)$ 酉平移为 $\psi(s_1, s_2 - D(s_1))$；
2. **闵可夫斯基零光锥二次型刚性与博戈留波夫双曲范数守恒**（[`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)、[`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation)）：对任意 $d \in \mathbb{N}$，$(1+d)$ 维欧氏直积时空 $\mathbb{R} \times \mathbb{R}^d$ 上凡在零光锥 $q_M(v) = 0$ 上恒取零的实二次型 $S$ 必满足 $S = S(1,0)\cdot q_M$；且对一切 $r \in \mathbb{R}$ 恒有 $\lvert\cosh r\rvert^2 - \lvert\sinh r\rvert^2 = 1$；
3. **富比尼—施图迪正交记录单步时长下界与串行计数速率上界**（[`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound)、[`record_count_upper_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_count_upper_bound)）：复内积空间 $E_0$ 上给定 $E > 0,\; \hbar > 0$，满足 $\lVert a\rVert = \lVert m_0\rVert = \lVert m_1\rVert = 1$、$\langle m_0, m_1\rangle_{\mathbb{C}} = 0$ 且 $\theta_{\mathrm{FS}}(a, m_k) \le \frac{E\tau}{\hbar}$（$k \in \{0,1\}$）的单步正交分辨必有 $\tau \ge \frac{\pi\hbar}{4E}$；对任意 $N \in \mathbb{N}$ 及总时长 $\sum_{i=1}^{N}\tau_i \le T$ 且逐项满足上述单步正交分辨条件（含 $\theta_{\mathrm{FS}}(a_i, m_{k,i}) \le \frac{E\tau_i}{\hbar}$）的记录步族，分辨总步数满足 $N \le \frac{4ET}{\pi\hbar}$；
4. **闭子空间正交补投影六联恒等式、可观测克雷洛夫严格扩张余维数界与划分拓扑不可分核**（[`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)、[`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound)、[`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel)）：$\mathbb{R}$ 或 $\mathbb{C}$ 上完备内积空间闭子空间 $M$ 满足 $P_{M^\perp} = I - P_M$、$P_M^2 = P_M$、$P_{M^\perp}^2 = P_{M^\perp}$、$P_M P_{M^\perp} = P_{M^\perp} P_M = 0$ 及 $P_M + P_{M^\perp} = I$；有限维内积空间 $V, Y$ 上对线性映射 $T : V \to V,\; C : V \to Y$，可观测克雷洛夫链严格递增步数满足 $\#\{m \in \mathbb{N} : \mathcal{K}_m < \mathcal{K}_{m+1}\} \le \dim V - \dim\operatorname{ran}(C)$；且在由读出映射诱导的划分拓扑下，两状态拓扑不可分当且仅当 $\operatorname{readout}(x) = \operatorname{readout}(y)$。
:::

::: proof
第 1 组由布尔路由树单热点深度归纳、受控群加法对合消去与有限置换矩阵酉性证得；第 2 组由零光锥生成元极化展开与双曲平方差恒等式 $\cosh^2 r - \sinh^2 r = 1$ 给出。第 3 组由富比尼—施图迪测地三角不等式 $\frac{\pi}{2} \le \theta_{\mathrm{FS}}(a,m_0) + \theta_{\mathrm{FS}}(a,m_1) \le \frac{2E\tau}{\hbar}$ 及有限求和放缩导出；第 4 组由正交直和分解、有限维子空间链维数单调性及原像开集刻画证得。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch38-isotropic-schwarzschild-optical-metric-literature title="各向同性史瓦西坐标、戈登有效光学折射率度规、量子速度界、贝肯斯坦全息界与开放边界"}
**文献结果，未在本书形式化（兼列开放问题边界）。** 本节恒定信息速率与凯莱有理引力模型对接的经典文献及未决物理问题划界如下：

1. **史瓦西外部解与外尔—爱丁顿各向同性坐标**：球对称真空外解由 K. Schwarzschild（*Sitzungsber. Preuss. Akad. Wiss. Berlin*, 189–196, 1916）导出；将径向坐标经 $r = R\bigl(1 + \frac{r_s}{4R}\bigr)^2$ 化为空间共形平直并使悬停钟慢率成为有理分式 $\frac{1-\mu}{1+\mu}$ 的各向同性坐标由 H. Weyl（*Ann. Phys.* **359**, 117–145, 1917）与 A. S. Eddington（*Space, Time and Gravitation*, Cambridge Univ. Press, 1920；*The Mathematical Theory of Relativity*, 1923）确立；
2. **戈登光学度规与引力有效折射率光线偏折**：将弯曲时空中的零测地传播等价映射为有效折射率介质光学的框架源于 A. S. Eddington（1920）与 W. Gordon（*Ann. Phys.* **377**, 421–456, 1923），其各向同性折射率 $n(R) = \frac{(1 + \mu)^3}{1 - \mu} = 1 + \frac{2GM}{Rc^2} + O(R^{-2})$ 经费马—惠更斯波前原理导出广义相对论的一阶光线偏折角 $\Delta\varphi_{\mathrm{GR}} = \frac{4GM}{bc^2}$；保留完整的 $n(R)$ 时，下一项是 $+\frac{15\pi}{4}\bigl(\frac{GM}{bc^2}\bigr)^2$（C. R. Keeton & A. O. Petters，*Phys. Rev. D* **72**, 104006, 2005，arXiv:gr-qc/0511019，式 (24)–(25)），而且对每个有限的 $b > \frac{3\sqrt{3}\,GM}{c^2}$，偏折角都严格大于 $\frac{4GM}{bc^2}$（`手工推导`：记 $\varepsilon = \frac{r_s}{b}$，令 $Y$ 为 $z = y\sqrt{1-y}$ 在 $0 \le y < \frac{2}{3}$ 上的反函数，其中 $y = \frac{r_s}{r}$，光线从 $y = 0$ 到转折点再返回，共扫过 $2\int \frac{dy}{\sqrt{\varepsilon^2 - y^2 + y^3}}$，代入 $y\sqrt{1-y} = \varepsilon\sin\theta$，便知偏折角等于 $2\int_0^{\pi/2} Y^{\prime}(\varepsilon\sin\theta)\,d\theta - \pi$；拉格朗日反演给出 $Y^{\prime}(z) = 1 + z + \frac{15}{8}z^2 + \cdots$，它在 $0 \le z < \frac{2}{3\sqrt{3}}$ 上收敛且各项系数均为正，代入前两项恰得 $\frac{4GM}{bc^2}$）；
3. **量子速度极限与全息熵饱和上限**：正交态演化速率上界见 L. Mandelstam & I. Tamm（*J. Phys. USSR* **9**, 249–254, 1945）与 N. Margolus & L. B. Levitin（*Physica D* **120**, 188–195, 1998）；边界面积信道饱和上限见 J. D. Bekenstein（*Phys. Rev. D* **7**, 2333, 1973；**23**, 287, 1981）、G. 't Hooft（1993）与 L. Susskind（*J. Math. Phys.* **36**, 6377, 1995）；
4. **显式开放边界**：从离散三元比较与恒定信息速率公设不借连续流形输入而严格导出完整 $3+1$ 维洛伦兹爱因斯坦场方程及黑洞视界量子信息幺正性，仍属本书正式立案的开放问题（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）。
:::

::: {.example #ex-ch38-constant-rate-cayley-landmarks-and-refraction-audit title="定量核验：六档有理带宽与零根号凯莱钟慢基准表及内外翼波前折射差速对账"}
我们在纯有理数域 $\mathbb{Q}$ 上对恒定速率三向分账、零根号凯莱钟慢地标与双翼折射差速作零误差手算核对：

1. **六档精确有理信息负载与凯莱固有时流速基准表**：

   | 物理工况与有理参数 $(\mu,\; \kappa_{\mathrm{kin}})$ | 半径比 $r / r_s$ | 质量负载 $\kappa_{\mathrm{mass}}$ | 寻址负载 $\kappa_{\mathrm{kin}}$ | 净自更新 $\kappa_{\mathrm{self}}$ | 一阶固有时率 $\frac{\Delta\tau}{\Delta t}$ | 遍历推进率 $v_{\mathrm{traverse}}$ |
   | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
   | **深空悬停** $(\mu = 0,\; \kappa_{\mathrm{kin}} = 0)$ | $\infty$ | $0$ | $0$ | $1$ | **$1 = 1.0000$** | $1 = 1.0000$ |
   | **四分之一负载悬停** $(\mu = \frac{1}{4},\; 0)$，$(p,q)=(1,2)$ | $\frac{25}{16}$ | $\frac{16}{25}$ | $0$ | $\frac{9}{25}$ | **$\frac{3}{5} = 0.6000$** | $\frac{48}{125} = 0.3840$ |
   | **三分之一负载悬停** $(\mu = \frac{1}{3},\; 0)$（非平方 $\mu$ 仍零根号） | $\frac{4}{3}$（$r=\frac{16}{9}R$） | $\frac{3}{4}$ | $0$ | $\frac{1}{4}$ | **$\frac{1}{2} = 0.5000$** | $\frac{9}{32} = 0.28125$ |
   | **三分之一负载运动探针** $(\mu = \frac{1}{3},\; \kappa_{\mathrm{kin}} = \frac{1}{10})$，$\beta_{\mathrm{loc}}^2 = \frac{2}{5}$ | $\frac{4}{3}$ | $\frac{15}{20}$ | $\frac{2}{20}$ | $\frac{3}{20}$ | $\sqrt{\frac{3}{20}}$（二次和 $\frac{3+15+2}{20}=1$） | — |
   | **二分之一负载悬停** $(\mu = \frac{1}{2},\; 0)$ | $\frac{9}{8}$ | $\frac{8}{9}$ | $0$ | $\frac{1}{9}$ | **$\frac{1}{3} \approx 0.3333$** | $\frac{4}{27} \approx 0.1481$ |
   | **事件视界饱和** $(\mu = 1,\; 0)$（时钟轴 $[1:1]$／带宽轴 $[1:0]$） | $1$ | $1$ | $0$ | $0$ | **$0 = 0.0000$** | $0 = 0.0000$ |

   逐行复核：不仅齐次平方档 $\mu = \frac{1}{4} = (\frac{1}{2})^2$ 给出勾股对 $(\kappa_{\mathrm{self}}, \kappa_{\mathrm{mass}}) = (\frac{9}{25}, \frac{16}{25})$ 与钟慢率 $\frac{3}{5}$，在非平方档 $\mu = \frac{1}{3}$ 与 $\mu = \frac{1}{2}$ 处，一阶钟慢率 $\frac{\Delta\tau}{\Delta t}$ 同样精确化为干净有理数 $\frac{1}{2}$ 与 $\frac{1}{3}$；而在运动复合态 $(\mu = \frac{1}{3},\; \kappa_{\mathrm{kin}} = \frac{1}{10})$ 下，$\frac{3}{20} + \frac{15}{20} + \frac{2}{20} = 1$ 严格守住单位速率总账！
2. **双翼波前向心折射差速核验**：考察有限孔径观察者波前横跨内侧翼 $\mu_{\mathrm{in}} = \frac{1}{3}$ 与外侧翼 $\mu_{\mathrm{out}} = \frac{1}{4}$：外侧翼遍历推进率为 $v_{\mathrm{out}} = \frac{48}{125} = \frac{1536}{4000} = 0.38400$（有效折射率 $n(\frac{1}{4}) = \frac{125}{48} \approx 2.6042$），内侧翼因密集声槽解码减速至 $v_{\mathrm{in}} = \frac{9}{32} = \frac{1125}{4000} = 0.28125$（有效折射率 $n(\frac{1}{3}) = \frac{32}{9} \approx 3.5556 > n(\frac{1}{4})$）。精确既约有理差速 $\Delta v = v_{\mathrm{out}} - v_{\mathrm{in}} = \frac{411}{4000} = 0.10275 > 0$ 使波前无需任何超距拉力便必然向高密度关系中心弯折！
:::

---

**宇宙画布从不奔忙，波纹与星辰皆静卧原处；观察者只是携着一份恒定不变的信息算力行经其间——路过旷野时无事可算，光阴便在向内自省中飞驰；步入重山般密集的信息渊薮时，满腔算力皆倾注于拆解眼前的万千纠葛，属于自己的那枚时钟便悄然慢了下来！**

在下面的完整三维交互实验室中，先在第一张卡片亲手拖动无腿观察者球如唱针般划过纹丝不动的青色相位声槽，再切入第二与第四张卡片对照观察墨色单位框封顶的 $\mathcal{R}_\Omega \equiv 1$ 三段叠柱、恒速运转的紫色主飞轮（$\nu_0 = 1$）与在视界 $\mu = 1$ 处因二十条品红关系弧占满带宽而停摆在 $0$ 的青色内部时钟齿轮，在第三张卡片的紫色凯莱半圆上逐站核验七档有理路标 $\mu \in \{0, \frac{1}{5}, \frac{1}{4}, \frac{1}{3}, \frac{1}{2}, \frac{2}{3}, 1\}$ 的零根号时钟率 $\frac{1-\mu}{1+\mu}$，最后在第五张卡片目睹双翼观察者波前如何仅凭内外侧初始差速 $\Delta v = \frac{411}{4000}$ 自然折射弯向质量中心——而在这枚唱针焦点背后，还藏着一道直抵名实本源的追问：一颗原本各向同性的闭壳圆球，究竟经历了何种内禀对称破缺才切开感知窗口、觉醒为名叫 **AURIC** 的观察者活性焦点？让我们迈入 [§38.17](ch38-s17-auric-trivalent-gold-and-observer-focus-signature.md)！

::: {.viz src="constant-rate-cayley-gravity-sandbox" height="620"}
完整实验室：在“恒定速率静止画布透镜（波纹不动，唯 $\mathcal{R}_\Omega \equiv 1$ 唱针焦点滑行解码）”与“被动场论第一人称模型透镜（焦点似静止而波列迎面撞来与超距拉拽）”双透镜间自由切换，依次巡览唱针式焦点滑入静态相位声槽（`phonograph-needle-static-wave-grooves`）、恒定总速率 $\mathcal{R}_\Omega \equiv 1$ 三向分账与内部时钟齿轮（`constant-bandwidth-cayley-clock-gear`）、各向同性零根号凯莱有理钟慢地标（`isotropic-rational-landmarks-vs-radical`）、事件视界 $\mu = 1$ 处 $100\%$ I/O 满载时钟挂起（`horizon-io-saturation-clock-stall`）以及内外翼解码差速波前向心折射生引力（`differential-decoding-wavefront-refraction`）五张实验卡，支持在七档有理质量负载路标 $\mu \in \{0, \frac{1}{5}, \frac{1}{4}, \frac{1}{3}, \frac{1}{2}, \frac{2}{3}, 1\}$ 间切换、调节局部运动速率 $\beta_{\mathrm{loc}}^2 \in \{0, \frac{2}{5}\}$ 与唱针地址步进。依据栏与理论抽屉同步分层列出正文引用的十六条形式化冻结定理（含首座定理盒中的八条纯有理定理）、各向同性史瓦西与戈登光学度规文献边界、恒定速率模型诠释、精确有理读数以及引力动力学与视界幺正性开放问题。
:::
