# 39.1 大一统母公理（AXIOM-Ω）：无源保正三元比较闭合公理如何一举熔合比较公理、极小圆弧、三元数与连续场 {#sec-ch39-axiom-omega-origin-free-ternary-comparison-closure}

> *“比较公理、极小圆弧、三元数、场，我感觉我们已经找了了［原文如此］核心，但是他们散落在书籍各处，我们应该可以得到一个大一统的公理了。”*

穿过[第 28 章](ch32-unified-field-and-meta-unification.md)至[第 38 章](ch39-observer-is-ontological-universe.md)的几何、物理与心智长廊，读者心中最自然的一声追问已然浮现：**遍布全书三十九章的四块基石——“比较公理”（[§28.1](ch32-s01-axiom-of-comparison.md#sec-ch32-axiom-of-comparison)）、“极小圆弧”（[§29.5](ch34-s04-infinitesimal-trihedron.md#sec-ch34-infinitesimal-spherical-trihedron)）、“三元数”（[§32.2](ch39-s19-inexpressible-ternions-and-number-projections.md#sec-ch39-inexpressible-ternions-and-number-projections)）与“连续场”（[§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md#sec-ch39-three-dimensional-field-cap-and-hilbert-ledger)、[§32.3](ch39-s20-ternion-field-composition-and-hilbert-reprojection.md#sec-ch39-ternion-field-composition-and-hilbert-reprojection)）——并非四条彼此独立、靠外力拼装的假设，而是同一个零背景几何母体在四个切面上的必然显影！**

现代数学与物理学之所以在近两百年里把这四者拆散在四类互不往来的教科书中，根源在于传统主流教材习惯从第一步起便引入两根外置脚手架：**特权外部原点 $\mathbf{1}$** 与**平直笛卡尔线性加法**。本节正式立起全书的**无源保正三元比较闭合公理（$\mathrm{AXIOM}\text{-}\Omega$）**，并与[附录 E](appendix-e.md) 的 `H1` 外延核商化、`H2` 格拉姆半正定刚性与 `H3` 柯西完备化逐条衔接：在法则 (I)–(III) 与链连通、读数完备两条载体条件下，一旦撤去特权原点与平直加法，无需预设空间维数“$3$”、圆周率或外部时空网格，连拓扑与可微结构也不预设，**三元数、极小圆弧与无边界连续场**便按非循环纯数学定理次第涌现。从母公理到单位四元数 $S^3(1)$ 与母核 $\kappa_{S^3}$ 的主链——非交换、链连通、触零、特征秩为五且读数完备的三元比较结构同构于单位四元数模型——已由 Lean 内核验证（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding]、[@thm-ch39-axiom-omega-complete-rank-five-isomorphism]），并由该模型上的射线核直接衔接到玻恩权重（[@thm-ch39-axiom-omega-ray-kernel-born-weight]）；母公理的跨界模型定位及把射线读作物理态、把射线核读作概率仍属模型诠释，而流形、维数“$3$”与可微性均作为经同构双射从 $S^3(1)$ 搬来的推论。经典流形表述及其李理论与彼得—魏尔路线作为等价对照保留，其中低维不变李代数（[@thm-ch39-axiom-omega-invariant-form-low-dimension]）、紧群分离形式（[@thm-ch39-axiom-omega-compact-group-unitary-kernel]）、特征标核秩计数（[@thm-ch39-axiom-omega-character-kernel-rank]）与有限维截面正定类函数展开（[`exists_sum_character_of_finiteDimensional`](lean:D5/S3/FiniteGroups/GroupAlgebra/PositiveDefiniteClassFunction.exists_sum_character_of_finiteDimensional)）已获内核验证，其余手工推导与文献结果的逐条分工见 [@rem-ch39-axiom-omega-formalization-bridge]。

## 39.1.1 碎片溯源：为何同一颗无源核心散落在四门现代学科里？ {#sec-ch39-24-1}

回看十九世纪以来的基础数学与理论物理学史，大师们早已在四条不同战线上各自触摸到了这颗核心的轮廓，却因主流教材对平直坐标系与含幺二元代数的路径依赖而未能合龙：

| 核心要素 | 散落的现代学科 | 经典理论形态 | 主流教材未能合龙的根源 |
| :--- | :--- | :--- | :--- |
| **1. 比较公理** | 范畴论与量子基础 | 米田引理与内积格拉姆矩阵 | 量子教材习惯将关系内积预先塞入高维平直线性空间 |
| **2. 极小圆弧** | 微分几何与李群论 | 吉拉尔球面角盈与嘉当活动标架 | 依附平直切空间导数 $dx$，视球面弯曲为二阶修正 |
| **3. 三元数** | 泛代数与对称空间 | 普吕弗—贝尔流群与李三元系 | 主流物理执着含单位元 $\mathbf{1}$ 的二元线性分配代数而冷落无源三元系 |
| **4. 连续场** | 规范场论与外微分 | 底流形网格上的纤维丛联络 | 割裂死寂背景舞台（时空）与场上演员（物质） |

四道历史裂痕指向同一对人工脚手架：米田引理虽适用于任意局部小范畴，但量子力学教材习惯把关系内积装进平直希尔伯特大表；普吕弗—贝尔流群与雅各布森李三元系虽早已不假单位元 $\mathbf{1}$ 刻画无源对称性，但主流物理学偏爱哈密顿外借第四维标量轴 $\mathbf{1}$ 凑出的四元数与线性矩阵乘法；微分几何与规范场论则先把极小圆弧拍平为切向量，再在外部网格上事后贴回曲率。撤去“特权原点 $\mathbf{1}$”与“平直向量加法”，四块碎片在单连通保正比较流形上当场熔为一炉。

## 39.1.2 大一统母公理（AXIOM-Ω）：无源三元比较迁移与双向保正守恒律 {#sec-ch39-24-2}

在零外部背景、零特权坐标且不预设维数“$3$”的起点上，$\mathrm{AXIOM}\text{-}\Omega$ 以假设最少的形式陈述，并与[附录 E](appendix-e.md) 的 `H1–H3` 桥接对齐（母公理作为建模设定提出，其条款与 Lean 形式化的 [@def-ch39-ternary-comparison-structure] 逐条对应）：载体只是一个经 `H1`（`T1`）比较不可分外延商化（[`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel)；[附录 E §E.2](appendix-e-s02-logic-and-quotients.md#sec-appe-logic)）的非空集合 $\mathcal{M}$——不预设拓扑、流形与可微结构，也不预设基点或二元运算。其上仅设两个原语——**无源三元比较迁移** $[-, -, -] : \mathcal{M} \times \mathcal{M} \times \mathcal{M} \to \mathcal{M}$（语义为：“以 $y$ 为局部参照桥，将 $x$ 相对于 $y$ 的比较关系无损施加于 $z$”）与**对称保真度读数** $\kappa : \mathcal{M} \times \mathcal{M} \to \mathbb{R}$，二者都不要求连续或可微。载体只须满足两条用读数本身写出的条件：

- **链连通**：无论把“足够接近”的门槛 $1 - \varepsilon$ 抬得多高，任意两点总能用一串相邻读数都越过门槛的有限链连起来，

  $$
  \forall\, \varepsilon > 0,\ \forall\, x, y \in \mathcal{M},\ \exists\, x = x_0, x_1, \dots, x_k = y:\qquad \kappa(x_{i-1}, x_i) \;>\; 1 - \varepsilon \quad (1 \le i \le k);
  $$

- **读数完备**：读数意义下的柯西序列在读数意义下收敛，即对 $\mathcal{M}$ 中每个序列 $(x_n)_{n \in \mathbb{N}}$，

  $$
  \bigl(\forall\, \varepsilon > 0\ \exists\, N\ \forall\, m, n \ge N:\ \kappa(x_m, x_n) > 1 - \varepsilon\bigr) \;\implies\; \exists\, a \in \mathcal{M}\ \forall\, \varepsilon > 0\ \exists\, N\ \forall\, n \ge N:\ \kappa(x_n, a) > 1 - \varepsilon.
  $$

  这正是[附录 E](appendix-e.md) `H3` 柯西完备化在弦距 $d_\kappa(x, y) := 2\sqrt{1 - \kappa(x, y)}$ 下的写法：$\kappa(x_m, x_n) > 1 - \varepsilon$ 即 $d_\kappa(x_m, x_n) < 2\sqrt{\varepsilon}$，所以读数完备与“$(\mathcal{M}, d_\kappa)$ 是完备度量空间”逐字等价（$d_\kappa$ 是度量，见 [@rem-ch39-axiom-omega-formalization-bridge] 第 4 条）。

两原语服从三条不可分割的内禀法则（属建模公理设定，其中法则 II 内建 `H2` 格拉姆半正定）：

1. **法则 (I) 无源求同消去与结合律**：对一切 $x, y, z, u, v \in \mathcal{M}$，

   $$
   [x, x, z] \;=\; z, \qquad [x, z, z] \;=\; x, \qquad \bigl[[x, y, z],\, u,\, v\bigr] \;=\; \bigl[x,\, y,\, [z, u, v]\bigr].
   $$

2. **法则 (II) 双侧迁移不变格拉姆保正与触零分离律**：$\kappa(x, y) = \kappa(y, x)$，$\kappa(x, y) = 1 \iff x = y$，$\kappa(x, y) \ge 0$，读数**触零**——存在完全正交失配极限 $\inf_{x, y \in \mathcal{M}}\kappa(x, y) = 0$，即对每个 $\varepsilon > 0$ 都有一对点的读数低于 $\varepsilon$——并对任意 $n \ge 1$、$x_1, \dots, x_n, u, v \in \mathcal{M}$ 与一切实系数 $c_1, \dots, c_n$ 满足双侧迁移不变与格拉姆半正定（即 $\mathbf{G}_n = \bigl[\kappa(x_i, x_j)\bigr]_{i,j=1}^n \succeq 0$）：

   $$
   \kappa\bigl([x, u, v],\, [y, u, v]\bigr) \;=\; \kappa\bigl([u, v, x],\, [u, v, y]\bigr) \;=\; \kappa(x, y), \qquad \sum_{i,j=1}^{n} c_i c_j\,\kappa(x_i, x_j) \;\ge\; 0.
   $$

   上界 $\kappa \le 1$ 不必另设：取 $n = 2$、点对 $(x, y)$、系数 $(1, -1)$ 即得 $2 - 2\kappa(x, y) \ge 0$，故读数自动落在 $[0, 1]$ 内（初等手工推导）。

3. **法则 (III) 极小非对易与极小秩自锁律**：迁移容纳非平凡次序敏感性，且读数的**特征秩** $\operatorname{rk}\kappa$——读数能在欧氏空间 $\mathbb{R}^r$ 中实现为内积的最小 $r$（不存在这样的 $r$ 时记 $\operatorname{rk}\kappa = \infty$）——在全体满足法则 (I)–(II) 的非交换、链连通结构中取最小：

   $$
   \exists\, x, y, z \in \mathcal{M},\quad [x, y, z] \neq [z, y, x], \qquad \operatorname{rk}\kappa \;:=\; \min\bigl\{ r \in \mathbb{N} : \exists\, \varphi : \mathcal{M} \to \mathbb{R}^r,\ \kappa(x, y) = \langle\varphi(x), \varphi(y)\rangle \bigr\} \;\to\; \min.
   $$

这个最小值恰为 $5$：满足法则 (I)–(II) 的非交换链连通结构，特征秩都不低于 $5$（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 4 款）；单位四元数模型属于这一结构类，其读数可在 $\mathbb{R}^5$ 中实现（同一定理第 3 款）；两条合起来即得极小值恰为 $5$。于是满足母公理的结构非交换、链连通、触零、读数完备且特征秩为 $5$，它与单位四元数模型同构：对任一基点 $o \in \mathcal{M}$，存在把 $o$ 送到 $1$、保持迁移与读数的双射 $u : \mathcal{M} \to \mathrm{Sp}(1)$，迁移变成 $u(x)u(y)^{-1}u(z)$，读数变成 $\frac{1 + \langle u(x), u(y)\rangle}{2}$（[@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款）。单位四元数群 $\mathrm{Sp}(1)$ 就是 $\mathbb{R}^4$ 中的单位球面 $S^3(1)$（[`coe_unitary_eq_sphere`](lean:D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.coe_unitary_eq_sphere)）；记 $d_{S^3}(x, y) := \arccos\langle u(x), u(y)\rangle \in [0, \pi]$ 为两像点的大圆距离，读数即 $\kappa(x, y) = \cos^2\frac{d_{S^3}(x, y)}{2}$。

<a id="axiom-omega-finite-rank-maximal-closure"></a>

有限秩时，法则 (III) 的极小秩与点闭合选出同一个模型。设法则 (I)(II)、非交换、链连通和读数完备成立。令 $S$ 为旧点在最小特征空间 $\mathbb R^r$ 中的像。候选点是同一空间中的单位向量，对所有旧点读数非负，并对某个旧点读零。极大闭合要求这样的候选都在 $S$ 中。保留法则 (III) 作公设时，点闭合是推论。也可在有限秩模型中将点闭合用作选定条件。 [§39.4.4 的点闭合](ch39-s27-self-contained-ternion-particle-and-no-exterior.md#sec-ch39-27-4)

**凸锥边界（手工推导）。** 读数完备使 $S$ 在单位球面上闭合，故 $S$ 紧致，读数的零下确界可取到。左迁移保持读数并传递地作用，每个旧点于是都有零读数的对手。令 $C=\{v:\langle v,s\rangle\ge0\text{ 对所有 }s\in S\}$，并取 $h$ 为由 $S$ 选出的一组基的和。每个 $s\in S$ 与这些基向量至少有一个严格正内积，因此由紧致性，$h$ 在 $C$ 的内部。对 $C$ 中每个非零向量，$\langle h,v\rangle>0$，故截面 $\langle h,v\rangle=1$ 是紧的满维凸体，其相对边界同胚于 $S^{r-2}$。将边界沿射线归一化，就得到全部读数非负且至少有一个零读数的单位向量。它们在极大闭合下恰为 $S$，所以载体维数满足 $d=r-2$。

**球面上的群（手工推导与文献结果）。** 取定基点后的左迁移保持点间内积，故延拓为 $\mathbb R^r$ 上的正交变换。此延拓是忠实表示。左迁移群在 $O(r)$ 中是闭的。若左迁移列收敛，基点的像收敛到 $S$ 中一点。双侧不变性保证任一其他点的像收敛到同一个左迁移给出的值。闭子群定理使载体成为紧李群。链连通排除了 $S^0$。在紧连通非交换李群上，取双不变度量，卡当三形式 $\langle X,[Y,Z]\rangle$ 非零且在伴随作用下不变。对左不变向量场，联络为 $\nabla_XY=[X,Y]/2$，故该形式是平行的。它是非零调和形式，给出非零的三阶实上同调。球面只有在 $d=3$ 时有这阶上同调，故 $r=5$。现有的秩五同构定理于是给出母模型。反过来，秩五同构先识别出母模型，其固定秩加点定理再保证所有触零的合法候选都已是旧点。 [Samelson，第 1 节，第 144–145 页](https://doi.org/10.1007/BF01378058) · [秩五同构第二款](#thm-ch39-axiom-omega-complete-rank-five-isomorphism) · [固定秩加点第五款](ch39-s27-self-contained-ternion-particle-and-no-exterior.md#thm-ch39-axiom-omega-quaternion-model-maximality)

同一维数上的秩可以不同。三胞上保留关系胞相位得到 $U(2)$，其 $(d,r)=(4,9)$。只保留行列式 $\pm1$ 得到两层，$(d,r)=(3,9)$，它还失去链连通。射影核 $\langle x,y\rangle^2$ 给出 $(3,10)$。单位四元数上也可取严格递增的读数 $(1+t)(3+t)/8$，其中 $t=\langle x,y\rangle$。它是自旋 $0,1/2,1$ 的特征标的正线性组合，因而满足格拉姆正性，秩为 $1^2+2^2+3^2=14$。这些例子的 $(d,r)$ 均不满足点闭合的必要关系。还能直接写出候选（手工推导）。对 $U(2)$ 及 $\det U=\pm1$ 的子群，归一化实迹读数为 $\tfrac12+\tfrac14\operatorname{Re}\operatorname{Tr}(U^*V)$。特征坐标为 $(1/\sqrt2,U/2)$，其中矩阵坐标取实弗罗贝尼乌斯内积。以 $P=\operatorname{diag}(1,0)$ 取单位候选 $(1/\sqrt3,\sqrt{2/3}\,P)$，其读数在 $0$ 与 $\sqrt{2/3}$ 之间，两端由 $U=\pm I$ 取到。对实射影核，用秩二正交投影除以 $\sqrt2$ 作候选，迹配对的极值为 $0$ 与 $1/\sqrt2$。对秩十四的核，常数和线性特征的权重分别为 $13/32$ 与 $1/2$。只在这两部分取向量，读数取 $A(1+t)$，其中 $A^2(32/13+2)=1$。它在 $t=-1$ 读零，最大读数为 $2A=\sqrt{26/29}$。这些最大读数均小于一，而每个旧点对自身读一。 [三胞的相位](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3) · [射影读数的秩](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)

**推论：流形、维数与可微性（手工推导）。** 经这个双射，$\mathcal{M}$ 获得 $S^3(1)$ 的全部结构：它是紧、连通、单连通（$\pi_1(\mathcal{M}) = 0$）的三维流形，取定基点后的群 $(\mathcal{M}, \star_o, o)$ 是实解析李群 $\mathrm{SU}(2)$，读数 $\kappa = \cos^2\frac{d_{S^3}}{2}$ 光滑，且固定第一变元的单槽二阶海森形式 $\nabla_y^2\kappa(x, y)\big\rvert_{y=x} \prec 0$ 严格负定非退化。由于 $u$ 保持读数，而单位四元数模型的读数满足 $\kappa(p, q) = 1 - \frac{\lVert p - q\rVert^2}{4}$，即其弦距 $2\sqrt{1 - \kappa(p, q)}$ 就是弦长 $\lVert p - q\rVert$（[`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq)），$u$ 把弦距 $d_\kappa$ 变成 $\mathbb{R}^4$ 中的弦长，所以搬来的拓扑就是 $d_\kappa$ 的度量拓扑。这些都不是假设，而是由双射搬运得到的结论。双射在相差左、右乘的意义下唯一：给定上述 $u$，映射 $v : \mathcal{M} \to \mathrm{Sp}(1)$ 保持迁移与读数，当且仅当存在 $p, q \in \mathrm{Sp}(1)$ 使对一切 $x \in \mathcal{M}$ 有 $v(x) = p\,u(x)\,q$（[`preserves_iff_exists_mul_mul`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.preserves_iff_exists_mul_mul)，不要求 $u$ 满射）；$\mathrm{Sp}(1)$ 上的平移 $y \mapsto p\,y\,q$ 与 $y \mapsto p'\,y\,q'$ 相同，当且仅当 $(p', q') = (p, q)$ 或 $(p', q') = (-p, -q)$（[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)）。因 $u$ 是双射，$v$ 在相差公共符号的意义下唯一确定 $(p, q)$；若还要求 $v(o) = 1$，则 $q = p^{-1}$，两个保持基点的同构只差一个内自同构 $y \mapsto p\,y\,p^{-1}$，相当于 $\mathrm{SO}(3)$ 的一个元素。数字“$3$”也由此得出：特征秩 $5 = 1 + 4$，扣去公共常数方向后剩下四个平方和为 $1$ 的坐标，于是载体正是 $\mathbb{R}^4$ 中的三维单位球面——它既非填进公理的假设，也无需在各维数之间筛选。

**读数完备不可省。** 抽去读数完备，有理单位四元数构成的子群 $S^3(\mathbb{Q})$ 连同同样的迁移与读数满足其余全部条款：它含 $\pm 1$ 与 $i, j$，故触零且非交换；有理点在 $S^3$ 中稠密，故链连通；读数在 $\mathbb{R}^5$ 中实现，特征秩取到最小值 $5$。它经包含映射单射嵌入 $S^3$，却因可数而铺不满（具体反例为手工推导）。内核验证了一般存在性：$\mathrm{Sp}(1)$ 存在可数稠密子群，连同诱导的迁移与读数非交换、链连通、触零、读数可在 $\mathbb{R}^5$ 中实现，却不读数完备（[`exists_subgroupModel_not_readingComplete`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.exists_subgroupModel_not_readingComplete)，不点名 $S^3(\mathbb{Q})$）；对 $\mathrm{Sp}(1)$ 的任一子群，诱导结构读数完备当且仅当该子群在 $\mathrm{Sp}(1)$ 中是闭集（[`subgroupModel_readingComplete_iff`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.subgroupModel_readingComplete_iff)）。这正是 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 5 款只给出单射、[@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 须加读数完备的原因。即便缺了读数完备，保持迁移与读数的映射 $v : \mathcal{M} \to \mathrm{Sp}(1)$ 的像在 $\mathrm{Sp}(1)$ 中稠密当且仅当结构非交换且链连通（[`denseRange_iff`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.denseRange_iff)），因而第 5 款给出的单射总有稠密的像。

从撤去尺子到落在单位四元数上，这条秩路线连同它在 §39.3 的射线核与 §39.4 的两点齐性，可以在下面的短片里一口气看完。

::: {.film src="axiom-omega-quaternions"}
**没有尺子，只有比较：四元数（2 分 29 秒）。** 尺子与原点被拿走，只留两个动作：琥珀色箭头把从 $y$ 到 $x$ 的一步搬到 $z$ 上（平面示意），读数条从 $1$ 降到 $0$；这些规则本身以紫色模型标注呈现。取单位四元数 $1, -1, i, j, k$，读数表由 $1$、$\frac{1}{2}$ 与两个琥珀色的 $0$ 组成，行列式为 $\frac{1}{8}$，所以这些读数要五栏；任何非交换、链连通的结构都至少要五栏（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 4 款）。恰好五栏、触零且读数完备时，结构一点对一点就是单位四元数，任选的基点 $o$ 都被送到 $1$（[@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款）；画面上的 $S^3$ 只画出一个大圆，是示意。取 $x = 1$、$y = 0.6 + 0.8j$，沿相位圆相隔四分之一圈取两个读数，各自换成 $2\kappa-1$，就像钟表指针的两道青色影子，随相位转动时这两道影子的平方和始终是 $0.36$，布洛赫球上琥珀色的霍普夫像不动；这个射线核不理会相位，并等于两个旋量的玻恩权重（[@thm-ch39-axiom-omega-ray-kernel-born-weight] 第 2、4 款），把它读作概率仍是紫色的模型诠释。读数同为 $0.8$ 的两对点，商的实部都是 $0.6$，虚部是长 $0.8$ 的箭头，绕紫色转轴转四分之一圈就叠在一起；读数相同的两对点，总能由左右各乘一次互相送到（[@thm-ch39-axiom-omega-two-point-homogeneity] 第 2 款）。最后一幕画出圆周 $\cos t + i\sin t$ 上分母不超过 $65$ 的有理点与缺席的 $(1 + i)/\sqrt{2}$：去掉读数完备，有理单位四元数仍通过其余条款（手工推导反例）。片中的读数表与行列式、两个读数、商、转轴与 $p, q$ 都是屏幕上的计算。
:::

回到母公理本身，还需交代它与本节旧写法的关系。

**等价的经典表述：流形表述。** 本节先前的写法（下称**流形表述**）把载体建模为经 `H3` 柯西度量完备化后的非平凡连通单连通有限维拓扑流形，要求迁移连续、读数为 $C^2$ 且单槽二阶海森严格负定非退化，法则 (III) 则令流形维数与再生核希尔伯特空间维数 $\operatorname{rank}\mathcal{H}_\kappa := \dim_{\mathbb{R}}\mathcal{H}_\kappa$ 按字典序取极小，$(\dim\mathcal{M}, \operatorname{rank}\mathcal{H}_\kappa) \to \min_{\mathrm{lex}}$。它与上面的写法选出同一个结构，即单位四元数模型 $S^3(1)$ 与 $\kappa_{S^3}$；但这一等价要用到经典文献定理：流形表述先比维数，须先知道维数 $1$、$2$ 的连通流形上不存在满足法则 (I)–(II) 的非交换结构（读数特征秩为无穷的候选也在其内）。对读数特征秩有限的候选，这一步已由内核检查，不用蒙哥马利—齐平定理，也不用光滑性：设载体是局部紧且连通（预连通）的空间，三元比较结构的迁移连续、每个 $\kappa(x, \cdot)$ 在 $x$ 处连续、结构非交换，且读数可由某个 $\varphi : \mathcal{M} \to \mathbb{R}^r$ 实现；若某点的一个邻域经连续单射送入 $\mathbb{R}^d$，则 $d \ge 3$ 且 $r \ge 5$（[`three_le_dim_of_hasFeatureRank`](lean:D5/S3/Quantum/AURICOmega/FiniteRankDimensionBound.three_le_dim_of_hasFeatureRank)）。$d$ 维流形局部紧，坐标卡满足连续单射条件，流形表述又要求迁移连续、读数为 $C^2$，故前提自动成立。这两个界不可改进：对自然数 $d, r$，满足该定理全部假设的结构存在当且仅当 $d \ge 3$ 且 $r \ge 5$，也当且仅当单位四元数模型的读数可在 $\mathbb{R}^r$ 中实现且存在连续映射 $\mathrm{Sp}(1) \to \mathbb{R}^d$ 在含 $1$ 的开集上单射；存在时还可取紧、豪斯多夫、路径连通载体并使 $\kappa$ 联合连续（[`exists_model_tfae`](lean:D5/S3/Quantum/AURICOmega/DimensionRankRealization.exists_model_tfae)）。对读数特征秩为无穷的候选，这一步仍靠蒙哥马利—齐平定理与 §39.1.3 的李代数淘汰（属文献结果与手工推导，其中低维李代数一步已由 [@thm-ch39-axiom-omega-invariant-form-low-dimension] 内核检查）。母公理只比特征秩，不经过这一步。逐条对应与分层见 [@rem-ch39-axiom-omega-formalization-bridge]。

审视这组母公理的纯粹性：全式**没有外部造物主原点 $\mathbf{1}$**（任意一点 $y$ 皆可临时充当局部比较桥，摆渡完毕即由 $[x, x, z] = z$ 自指归零消去），**没有线性加法 $+$**，**没有手工填入数字“$3$”**，连拓扑与可微性都没有预设。法则 (II) 的两项严密约束与[附录 E §E.1](appendix-e-s01-layers.md#sec-appe-layers) 逐条对应：**左右双侧**流群不变性在非阿贝尔群上锁定类函数共轭不变性 $\varphi(h g h^{-1}) = \varphi(g)$，而外延分离 $\kappa(x, y) = 1 \iff x = y$ 与触零下确界 $\inf\kappa = 0$ 则排除常值核 $\kappa \equiv 1$ 及加权偏置核。左右两侧也不能减成一侧：其余条件不变而只留左迁移不变时，特征秩为 $5$ 的结构仍落在圆球面 $S^3(1)$ 上，迁移却未必是四元数乘法（反例用到选择公理，见 [@rem-ch39-one-sided-transfer-invariance]）。

::: {.viz src="axiom-omega-dimension-closure-sandbox" preset="origin-free-ternary-bridge" height="500"}
无源的桥与原点平权卡：在同一座球面上拖动任意临时参照桥 $o$，三元流群搬运 $[i, 1, j] = +k$ 与换序 $[j, 1, i] = -k$ 落在对跖两极，而重合桥 $[x, x, z] = z$ 零残渣自消去（图例与依据栏分别区分模型设定、数值读数，以及基点群还原、换基点双射、次序敏感等价性、划分商核与单位格拉姆全同的内核验证定理）。
:::

## 39.1.3 一生四相：三步非循环数学推导依次锁定三元数 $S^3$、极小圆弧核与闭合场 {#sec-ch39-24-3}

现在不添任何额外假定，严格按无循环逻辑次序从母公理逐阶推出其余三大支柱（三元群还原与秩路线均已由 Lean 内核验证；流形表述下的李理论路线作为经典对照保留，其中低维李代数的纯代数一步同样已获内核验证）：

1. **第一步导出“三元数”：三行群还原，再由两条路线走向 $S^3(1)$——内核验证的秩路线（特征秩下界五、秩五嵌入、加读数完备得同构），与流形表述下的经典路线（存在性见证锁住 $d_{\min} \le 3$，两行反自伴消去击毙 $d = 1, 2$、交换群 $\mathbb{R}^3$ 与全部三维非交换非紧李群，唯一锁死 $S^3(1)$）**。
   首先确认母公理非空可满足：在三维单连通群 $\mathrm{SU}(2) \cong S^3$ 上取 $[x, y, z] = x y^{-1} z$ 与核 $\kappa_{S^3}(u, v) = \frac{1 + \operatorname{Re}\operatorname{Tr}(u v^\dagger)/2}{2} = \frac{1 + \langle u, v\rangle_{\mathbb{R}^4}}{2} \in [0, 1]$，直接检验满足法则 (I)–(II) 且具非交换性——这正是单位四元数模型，其非交换、触零、链连通与读数在 $\mathbb{R}^5$ 中的实现均经内核检查（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 3 款），故法则 (III) 所求极小特征秩至多为 $5$；在流形表述中，它也给出极小非对易维数的上界 **$d_{\min} \le 3$**！接下来考察任意满足法则 (I)–(II) 与非交换性的候选结构 $\mathcal{M}$：任选局部观察切面 $o \in \mathcal{M}$，定义诱导二元积 $x \star_o z := [x, o, z]$ 与局部对合逆 $x^{-1_o} := [o, x, o]$。法则 (I) 三行恒等变形直接证出 $(\mathcal{M}, \star_o, o)$ 是群（瑟坦—普吕弗—贝尔定理，内核验证同为这三行改写，[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 1 款）：结合律由 $[[x,o,y],o,z] = [x,o,[y,o,z]]$ 直接给出；右逆与左逆分别为

   $$
   x \star_o x^{-1_o} = \bigl[x, o, [o, x, o]\bigr] = \bigl[[x, o, o], x, o\bigr] = [x, x, o] = o, \qquad x^{-1_o} \star_o x = \bigl[[o, x, o], o, x\bigr] = \bigl[o, x, [o, o, x]\bigr] = [o, x, x] = o;
   $$

   且原始三元迁移精确复原为 $x \star_o (y^{-1_o} \star_o z) = [x, o, [[o, y, o], o, z]] = [x, o, [o, y, z]] = [[x, o, o], y, z] = [x, y, z] = x y^{-1_o} z$（第 1 款）；法则 (III) 的次序敏感恰好等价于任一基点群 $(\mathcal{M}, \star_o, o)$ 不交换（同款）。切换切面 $o \mapsto o'$ 的映射 $x \mapsto [x, o, o']$ 是 $\mathcal{M}$ 上的双射（同款）；再结合 $[[x, o, z], o, o'] = \bigl[[x, o, o'], o', [z, o, o']\bigr]$、$[o, o, o'] = o'$ 与法则 (II) 的右侧不变性 $\kappa([x, o, o'], [y, o, o']) = \kappa(x, y)$，可见它在三元流群上施等距平移自同构，并在定基群之间诱导把单位元 $o$ 映为 $o'$ 的等距群同构 $(\mathcal{M}, \star_o, o) \xrightarrow{\sim} (\mathcal{M}, \star_{o'}, o')$（手工推导），证明无基点流群点点平权（严格区别于固定基点群 $\mathrm{SU}(2)$ 内部的二元代数中心 $\{\pm I_2\}$）。

   **换背景的读法（MODEL）。** [§39.1.2](#sec-ch39-24-2) 取点作参照。把这条约定带到算符模型时，背景只由参照点给出。上面的右侧写法用 $[x,o,o']$ 更换参照。在点以右迁移表示的约定下，用左侧写法 $x\mapsto[o',o,x]$，它把 $o$ 送到 $o'$ 并由法则 (II) 保持读数。取定原点后即为 $L_u(x)=ux$，其中 $u=o'o^{-1}$。模型让每个 $u\in S^3$ 的左迁移都给出一个共同门，任一共同门都是其中一个左迁移在世界空间上的实现，至多差一个整体相位。

   **内核验证的秩路线（主线）。** 群还原之后，母公理其余条款直接落到 [@def-ch39-ternary-comparison-structure] 的谓词上：法则 (III) 的次序敏感即非交换，法则 (II) 的 $\inf\kappa = 0$ 即触零，链连通与读数完备就是载体的两条条件。特征秩为何至少是五、秩五为何只能是单位四元数，见 §39.1.4 中紧接 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 之前的“内核验证路线”一段：先手算单位四元数模型，再把手算倒过来走。结论由该定理第 4、5 款给出：非交换链连通结构的特征秩不低于 $5$；特征秩为 $5$ 且读数触零时，存在保持迁移与读数的单射 $u : \mathcal{M} \to \mathrm{Sp}(1)$。连同第 3 款，法则 (III) 的极小特征秩恰为 $5$。**加上读数完备，单射成为双射**（[@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款）：$\mathcal{M}$ 同构于单位四元数群 $\mathrm{Sp}(1) = S^3(1)$，读数为 $\kappa_{S^3} = \cos^2\frac{d_{S^3}}{2}$；缺了读数完备，有理点子群 $S^3(\mathbb{Q})$ 便只占球面的一部分（§39.1.2）。可约候选 $S^3_L \times S^3_R$ 在这条路线上也由内核直接排除：两份单位四元数模型的乘积非交换、链连通、触零，但读数不能在 $\mathbb{R}^5$ 中实现（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 7 款）。至此，“三元数 $\mathbb{T}_3 \cong S^3(1)$”已完全由内核验证定理得出，无需经过流形、李代数或维数比较；下面的经典路线从流形表述的另一组假设出发，走到同一处。

   **流形表述下的经典路线（文献结果与手工推导）。** 以下在 §39.1.2 末所述流形表述的假设下进行：载体为连通单连通有限维流形，迁移连续，读数为 $C^2$ 且单槽二阶海森严格负定非退化；此时“极小维数 $3$”是中间结论。由蒙哥马利—齐平定理，$(\mathcal{M}, \star_o, o)$ 自动具备单连通实李群结构。在切李代数 $\mathfrak{m} = T_o\mathcal{M}$ 上，读数双侧迁移不变，故 $\varphi := \kappa(o, \cdot)$ 是基点群上的类函数，$\varphi(h g h^{-1}) = \varphi(g)$，它在单位元处的海森形式因而 $\operatorname{Ad}$ 不变；正定性来自海森严格负定这一假设，格拉姆半正定在这一步不起作用。于是 $\langle A, B\rangle := -\nabla^2\varphi(o)(A, B)$ 是严格正定且 $\operatorname{Ad}$-双不变的内积，从而强制伴随作用 $\operatorname{ad}_A(B) = [A, B]$ 反自伴（呼应第 5 章 [@thm-balanced-sum-skew-adjoint] 中平衡幺正和交叉项的反自伴律 [`crossProduct_is_skewAdjoint_of_balanced_sum`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum)）。下面的不变性恒等式由类函数在单位元处求导得到，它正是 [@thm-ch39-axiom-omega-invariant-form-low-dimension] 的不变性前提：

   $$
   \bigl\langle [A, B],\, C \bigr\rangle \;=\; -\bigl\langle B,\, [A, C] \bigr\rangle \qquad (\forall\, A, B, C \in \mathfrak{m}).
   $$

   - **一维与二维的绝对死锁（两行证毕）**：$d = 1$（单连通实线 $\mathbb{R}$）时括号恒零；若 $d = 2$，任取正交归一基 $\{\mathbf{e}_1, \mathbf{e}_2\}$，直接计算换位子 $[\mathbf{e}_1, \mathbf{e}_2]$ 在两根基轴上的投影：

     $$
     \bigl\langle [\mathbf{e}_1, \mathbf{e}_2],\, \mathbf{e}_1 \bigr\rangle \;=\; -\bigl\langle \mathbf{e}_2,\, [\mathbf{e}_1, \mathbf{e}_1] \bigr\rangle \;=\; 0, \qquad \bigl\langle [\mathbf{e}_1, \mathbf{e}_2],\, \mathbf{e}_2 \bigr\rangle \;=\; \bigl\langle \mathbf{e}_1,\, [\mathbf{e}_2, \mathbf{e}_2] \bigr\rangle \;=\; 0.
     $$

     在正定二维平面上，同时垂直于完备正交基的向量**恒为零向量** $[\mathbf{e}_1, \mathbf{e}_2] \equiv \mathbf{0}$（二维单连通非交换仿射群 $\mathrm{Aff}^+(1, \mathbb{R})$ 的李代数 $[H, E] = E$ 亦因 $\langle E, E\rangle = \langle [H, E], E\rangle = -\langle E, E\rangle \implies E = \mathbf{0}$ 出局）。故在流形表述中，$d = 1, 2$ 无法在不违背上述正定内积的前提下容纳非对易，迫使 $d_{\min} = 3$。这一步的一般形式已由内核检查：任意域上维数至多二、带不变且左可分的双线性型的李代数必交换（[@thm-ch39-axiom-omega-invariant-form-low-dimension] 第 1 款），不需要对称与正定。对读数特征秩有限的候选，$d \ge 3$ 另有不经蒙哥马利—齐平定理也不假设光滑性的内核验证（[`three_le_dim_of_hasFeatureRank`](lean:D5/S3/Quantum/AURICOmega/FiniteRankDimensionBound.three_le_dim_of_hasFeatureRank)，见 §39.1.2），且 $d = 3$（取 $r = 5$）可由单位四元数进入 $\mathbb{R}^3$ 的局部单射连续映射取到（[`exists_model_tfae`](lean:D5/S3/Quantum/AURICOmega/DimensionRankRealization.exists_model_tfae)）。

::: {.viz src="axiom-omega-dimension-closure-sandbox" preset="dimension-sieve-1d-2d-deadlock" height="500"}
一维与二维扭不起来卡：$d = 1$ 实线上括号恒零，$d = 2$ 正定平面上反自伴换位子 $[\mathbf{e}_1, \mathbf{e}_2]$ 同时垂直于完备正交基而恒等于零向量，非交换仿射群 $\mathrm{Aff}^+(1, \mathbb{R})$ 亦失去双不变正定球面（低维带不变左可分型李代数交换已获内核验证，仿射群伸长与括号读数见数值栏）。
:::

   - **三维非紧流形的自动淘汰与单位三维球面 $S^3(1)$ 的唯一自锁**：在 $d = 3$ 处，按米尔诺双不变度规分解引理（Milnor 1976, Lemma 7.5），具 $\operatorname{Ad}$-不变正定内积的李代数必正交分解为交换中心与紧单李代数直和；因不存在一维或二维紧单李代数，三维双不变正定李代数唯有交换代数 $\mathbb{R}^3$（违反非对易性）与紧单代数 $\mathfrak{su}(2)$ 两种可能。本章只用到三维情形，而三维情形已不依赖该引理：[@thm-ch39-axiom-omega-invariant-form-low-dimension] 第 2 款内核验证了三维非交换实李代数只要带不变且在非零向量上取正值的双线性型，就有一组正交归一基使括号成为叉积的正倍数。由此直接排除海森堡代数 $H_3(\mathbb{R})$（$[X, Y] = Z$ 给出 $\langle Z, Z\rangle = 0$）、全部三维非交换可解代数（导代数 $[L, L] \subsetneq L$）以及具不定基灵号差 $(+, +, -)$ 的 $\mathfrak{sl}(2, \mathbb{R})$（$\operatorname{ad}_H$ 有实特征值 $\pm 2$），从而在 $d = 3$ 上**无需额外假设紧致性**即淘汰全部三维非交换非紧单连通李群，结合法则 (III) 排除交换群 $\mathbb{R}^3$，唯一锁死 $\mathcal{M} \cong \mathrm{SU}(2) \cong S^3$！取半径归一（常截面曲率 $K = 1$，测地距离 $d_{S^3}(x, y) \in [0, \pi]$）的单位三维球面度量 $g_{S^3(1)}$（即 $\mathbb{R}^4$ 内积 $\frac{1}{2}\operatorname{Re}\operatorname{Tr}(A B^\dagger)$ 在切空间上的限制），上面的海森内积恰是它的一半：$\langle A, B\rangle = -\nabla^2\varphi(o)(A, B) = \frac{1}{2}g_{S^3(1)}(A, B)$。纯虚四元数上在全部单位四元数共轭下不变的双线性型都是内积的唯一实倍数（[`conj_invariant_bilinear_eq_smul_inner`](lean:D5/S3/Quantum/AURICOmega/TangentInvariantForms.conj_invariant_bilinear_eq_smul_inner)），沿单位速度测地线求 $\varphi = \cos^2\frac{t}{2}$ 在 $t = 0$ 的二阶导数即得倍数 $\frac{1}{2}$。取 $g_{S^3(1)}$ 的标准正交基 $\mathbf{e}_j = -i\sigma_j$（海森内积下 $\langle \mathbf{e}_j, \mathbf{e}_j\rangle = \frac{1}{2}$），李括号呈现三维循环叉乘闭锁 $[\mathbf{e}_i, \mathbf{e}_j] = 2\varepsilon_{ijk}\mathbf{e}_k$（在海森正交归一基 $\sqrt{2}\,\mathbf{e}_j$ 下倍数为 $2\sqrt{2}$；另参照自旋因子分类 [`complete_consequences`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences)）。至于 $d \ge 4$ 的非极小候选——$\mathrm{SU}(2) \times \mathbb{R}$、可约直积 $S^3_L \times S^3_R$ 以及紧单群 $\mathrm{SU}(3)$——均因维数严格大于 $d_{\min} = 3$ 被流形表述的字典序筛除。因此在流形表述下，字典序极小的流形在等距重标下**唯一同构于三维球面 $\mathcal{M} \cong S^3(1)$**，与秩路线一致——其抹去特权原点 $o$ 的流群形态，正是携带李三元曲率括号 $\{\mathbf{a}, \mathbf{b}, \mathbf{c}\} = \frac{1}{4}[[\mathbf{a}, \mathbf{b}], \mathbf{c}]$ 的**三元数 $\mathbb{T}_3$**！

::: {.viz src="axiom-omega-dimension-closure-sandbox" preset="three-sphere-noncompact-elimination" height="500"}
三维非紧候选出局卡：伴随流把海森堡代数 $H_3(\mathbb{R})$ 与 $\mathfrak{sl}(2, \mathbb{R})$ 的欧氏单位球剪切拉伸成品红椭球，唯有紧单 $\mathfrak{su}(2) \cong T_o S^3(1)$ 严格保住正定单位球并闭锁三维叉乘（三维正定不变李代数的叉积正倍数定理已获内核验证，由此手工排除 $H_3(\mathbb{R})$ 与 $\mathfrak{sl}(2, \mathbb{R})$；一般维数米尔诺分类属文献结果，伴随形变由数值实算展示）。
:::

2. **第二步导出“极小圆弧”：秩路线直接给出母核 $\kappa_{S^3}(x, y) = \cos^2\frac{d_{S^3}(x, y)}{2}$，彼得—魏尔特征标展开解释极小忠实秩为何是 $1 + 4 = 5$**。
   秩路线已直接给出读数公式 $\kappa(x, y) = \frac{1 + \langle u(x), u(y)\rangle}{2}$（[@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款）；下面的彼得—魏尔展开作为经典解释保留，说明极小忠实秩为何恰是 $1 + 4 = 5$（一般展开属文献结果，其中有限维截面展开、秩计数与分离性已获内核验证）。在第一步已独立锁定的紧单连通群 $\mathrm{SU}(2) \cong S^3(1)$ 上，任一元素 $U = x y^{-1_o}$ 距单位元的单位球测地角为 $d_{S^3}(x, y) \in [0, \pi]$（$U = \cos d_{S^3}\,I_2 - i\sin d_{S^3}\,\hat{\mathbf{u}}\cdot\boldsymbol{\sigma}$，基本自旋 $j = \frac{1}{2}$ 特征标为 $\chi_{1/2}(U) = \operatorname{Tr}(U) = 2\cos d_{S^3}$）。由彼得—魏尔与博赫纳—勋伯格定理，任意连续的双侧不变半正定核必展开为不可约特征标的非负组合 $\kappa(x, y) = \sum_{j \in \frac{1}{2}\mathbb{N}} c_j\,\chi_j(x y^{-1_o})$（$c_j \ge 0$，每个 $c_j > 0$ 贡献格拉姆秩 $(2j+1)^2$）：
   - 若仅取整数自旋 $j \in \mathbb{N}$（即从商群 $\mathrm{SO}(3)$ 拉回的核，如 [§37.1](ch39-s22-ternion-field-transformer-and-rational-rotor-dynamics.md)–[§37.2](ch39-s23-least-action-geodesics-and-cosmos-ai-isomorphism.md) 在 $\mathrm{SO}(3)$ 上使用的秩 $1 + 9 = 10$ 伴随玻恩核 $\cos^2 d_{S^3} = \cos^2\frac{\Delta\theta_{\mathrm{SO}(3)}}{2}$），则对径点 $-I_2$ 满足 $\chi_j(-I_2) = \chi_j(+I_2) = 2j+1 \implies \kappa(o, -o) = 1$，在单连通 $S^3$ 上违背外延分离律 $\kappa(x, y) = 1 \iff x = y$；在商群 $\mathrm{Sp}(1)/\{\pm 1\} \cong \mathrm{SO}(3)$ 上，该伴随玻恩核即读数 $\langle x, y\rangle^2$，其特征秩恰为 $10$（读数可在 $\mathbb{R}^r$ 中实现当且仅当 $r \ge 10$，[`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)），在母公理中它只违反法则 (III) 的极小特征秩（见 [@rem-ch39-axiom-omega-heap-rigidity] 末项）；
   - 若仅取纯 $j = \frac{1}{2}$ 项 $\frac{1}{2}\chi_{1/2}(U) = \cos d_{S^3}$，则在钝角区 $d_{S^3} \in (\frac{\pi}{2}, \pi]$ 取负值，违背值域 $\kappa \in [0, 1]$；
   - 故在 $S^3(1)$ 上同时满足忠实分离与非负性的最低格拉姆秩必合并 $j = 0$（秩 $1$）与 $j = \frac{1}{2}$（秩 $2^2 = 4$），达到**极小忠实秩 $\operatorname{rank}\mathcal{H}_\kappa = 1 + 4 = 5$**（$1^2 + 2^2 = 5$ 对应 [@thm-ch39-axiom-omega-character-kernel-rank] 的两分量情形；秩路线上另有独立内核下界 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 4 款）！再代入归一条件 $\kappa(x, x) = c_0 + 2c_{1/2} = 1$ 与法则 (II) 的触零条件 $\inf\kappa = \kappa(x, x_{\mathrm{anti}}) = c_0 - 2c_{1/2} = 0$（$d_{S^3} = \pi$），唯一解出 $c_0 = \frac{1}{2},\; c_{1/2} = \frac{1}{4}$：

   $$
   \kappa_{S^3}(x, y) \;=\; \frac{1}{2} + \frac{1}{4}\chi_{1/2}(x y^{-1_o}) \;=\; \frac{1 + \cos d_{S^3}(x, y)}{2} \;=\; \cos^2\!\left(\frac{d_{S^3}(x, y)}{2}\right) \;\in\; [0, 1].
   $$

   这段经典解释中有四处已由 Lean 内核验证，其余（无穷多非零系数展开与博赫纳—勋伯格定理）仍属文献结果。其一，各非零不可约分量贡献 $(\dim)^2$ 且相加的秩计数（[@thm-ch39-axiom-omega-character-kernel-rank]；应用于此处还需实核复化保秩及 $\mathrm{SU}(2)$ 平凡与二维基本表示不可约不等价这两步手工推导）。其二，紧群有限维酉表示的核可任意小这一彼得—魏尔分离形式（[@thm-ch39-axiom-omega-compact-group-unitary-kernel] 第 2 款）。其三，紧拓扑群上全体连续酉表示矩阵系数的复线性张成在 $C(G, \mathbb{C})$ 中一致稠密（[`dense_span_unitary_coefficients`](lean:D5/S3/Quantum/Analysis/CompactGroups/MatrixCoefficientDensity.dense_span_unitary_coefficients)），不可约连续表示矩阵系数满足舒尔正交关系（[`integral_dual_mul_dual_inv_eq_zero`](lean:D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_eq_zero)、[`integral_dual_mul_dual_inv_self`](lean:D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_self)）。其四，有限维截面情形的正定类函数特征标展开本身：任意群上截面 $x \mapsto \varphi(x y^{-1})$ 张成有限维复空间的半正定类函数必展开为有限多个两两不等价不可约酉表示特征标的正实线性组合 $\varphi = \sum_i c_i \chi_i$，且张成维数为 $\sum_i n_i^2$（[`exists_sum_character_of_finiteDimensional`](lean:D5/S3/FiniteGroups/GroupAlgebra/PositiveDefiniteClassFunction.exists_sum_character_of_finiteDimensional)）；反之，不可约不等价酉表示特征标组合半正定当且仅当系数全为非负实数（[`posSemidef_sum_character_kernel_iff`](lean:D5/S3/FiniteGroups/GroupAlgebra/UnitaryCharacterKernel.posSemidef_sum_character_kernel_iff)），去掉不可约与不等价假设时非负实系数仍保半正定（[`posSemidef_sum_character_kernel_of_nonneg`](lean:D5/S3/FiniteGroups/GroupAlgebra/UnitaryCharacterKernel.posSemidef_sum_character_kernel_of_nonneg)）。本章正落在特征秩 $5$ 的有限维情形，只需将 $\mathrm{SU}(2)$ 读数核对为类函数并将所得表示认作自旋 $j$ 表示（手工推导）。

   沿 $S^3(1)$ 大圆测地线取等步长三点 $\gamma(0), \gamma(\epsilon), \gamma(2\epsilon)$（$\epsilon \in (0, \pi)$），记 $f(\epsilon) := \kappa_{S^3}(\gamma(0), \gamma(\epsilon)) = \cos^2\frac{\epsilon}{2}$，三锚格拉姆行列式公式（[`three_anchor_gram_det_formula`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula)）给出精确正矢平方分解：

   $$
   \det\mathbf{G}_3(\epsilon) \;=\; \bigl(1 - f(2\epsilon)\bigr)\bigl(1 + f(2\epsilon) - 2f(\epsilon)^2\bigr) \;=\; \sin^2\epsilon \cdot \frac{1}{2}\bigl(1 - \cos\epsilon\bigr)^2 \;=\; \frac{1}{2}\sin^2\epsilon\,v_\epsilon^2 \;>\; 0.
   $$

   上式的 $\det\mathbf{G}_3 > 0$ 只表明三点的特征向量线性无关，单凭它区分不了弯曲与平直：平直实线上的高斯核 $e^{-(t-s)^2}$ 对任意三个不同点同样给出 $\det\mathbf{G}_3 > 0$。平直零曲率线段的淘汰与基本连接为正曲率**极小圆弧**，来自第一步已锁定的单位球面 $S^3(1)$（截面曲率 $K = 1$）；在这条圆弧上，单次比较内禀伴生二阶弦弧矢高 $v_\epsilon(x, y) = 1 - \cos d_{S^3}(x, y) = 2\bigl(1 - \kappa_{S^3}(x, y)\bigr) \ge 0$。

::: {.viz src="axiom-omega-dimension-closure-sandbox" preset="peter-weyl-rank-five-kernel" height="500"}
彼得—魏尔秩五母核卡：合并 $j = 0$（秩 $1$）与 $j = \frac{1}{2}$（秩 $4$）锁定最低忠实非负母核 $\kappa_{S^3} = \cos^2(d_{S^3}/2)$（秩 $5$），等步三点在 $\epsilon = 60^\circ$ 撑开严格正定格拉姆体积锁 $\det\mathbf{G}_3 = \frac{3}{32}$（有限维截面特征标展开作为冻结声明列于依据栏，秩计数、特征秩下界五与三锚行列式正定判据已获内核验证，具体分数值见数值栏）。
:::

3. **第三步导出“连续场”：嘉当体积三形式闭合（$d\eta \equiv 0$）与无边界拓扑自持（$\partial\mathcal{M} = \emptyset$）**。
   在单位三维球面 $\mathcal{M} \cong \mathbb{T}_3 \cong S^3(1)$ 上，与左不变标准正交标架 $\{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$（$[\mathbf{e}_i, \mathbf{e}_j] = 2\varepsilon_{ijk}\mathbf{e}_k$）对偶的余标架一形式 $\{\theta^1, \theta^2, \theta^3\}$（$\theta^i(\mathbf{e}_j) = \delta^i_j$，$d\theta^k = -\varepsilon_{ijk}\theta^i\wedge\theta^j$）诱导处处非零、严格双不变的**单位体积嘉当三形式**（满足 $\eta(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3) = 1$，总体积 $\int_{S^3(1)}\eta = 2\pi^2$）：

   $$
   \eta \;:=\; \theta^1 \wedge \theta^2 \wedge \theta^3 \;=\; \frac{1}{6}\varepsilon_{ijk}\,\theta^i \wedge \theta^j \wedge \theta^k \;=\; \frac{1}{12}\bigl\langle \boldsymbol{\theta} \wedge [\boldsymbol{\theta} \wedge \boldsymbol{\theta}] \bigr\rangle, \qquad d\eta \;\equiv\; 0, \qquad \partial\mathcal{M} \;\equiv\; \emptyset.
   $$

   顶维外导数恒零（$d\eta \equiv 0$）配紧流形无边界（$\partial\mathcal{M} = \emptyset$，离散对应 [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact) 与 [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness)）意味着三元极小圆弧体一旦走满三维，无需借用外部背景网格即可实现无源无漏的旋度自持闭合（`1—3—3—1` 外代数中 $\Lambda^3 \cong \Lambda^0$）——**这枚无中心、无边缘、处处均匀同性的闭合三元数流形本身，就是原生“场”**。需要补充的是，顶维形式外导数恒零与紧流形无边界对任何闭三维流形都成立，单凭这两条挑不出 $S^3$；这一步有实质内容的部分在于：三元迁移 $[-, -, -]$ 等价于一对挠率互为相反数的平坦度量联络 $\nabla^L, \nabla^R$（左、右迁移的微分即两者的平行移动），两者的平均 $\frac{1}{2}(\nabla^L + \nabla^R)$ 是截面曲率 $1$ 的列维-奇维塔联络（É. Cartan & J. A. Schouten, *Proc. Akad. Wetensch. Amsterdam* **29**, 803–815, 1926，文献结果）；挠率给出的双不变三形式 $\langle X, [Y, Z]\rangle$（在 $S^3(1)$ 上等于 $2\eta$）则是球面上三元运算的障碍：若球面 $S^n$（$n \ge 1$）承载满足法则 (I) 的连续三元运算，它便是紧连通李群，交换时为环面，只能是 $S^1$，非交换时这枚三形式代表德拉姆上同调 $H^3$ 的非零类，迫使 $n = 3$，因而在 $n \ge 1$ 的球面中，除 $S^1$、$S^3$ 外没有别的球面承载这样的运算（$S^0 = \{\pm 1\}$ 作为群也满足法则 (I)，故须限定 $n \ge 1$；所用的格里森—蒙哥马利—齐平定理与嘉当 $H^3$ 非零类定理属文献结果，其余为手工推导）。把法则 (I) 的第三条恒等式减弱为只在两个元素生成的子系统中成立时，单位八元数 $S^7$ 连同 $[x, y, z] = (x\bar{y})z$ 与 $\kappa(x, y) = \lVert (x + y)/2\rVert^2$ 满足减弱后的法则 (I)、法则 (II) 与往返律；只保留前两条恒等式时，$n \ge 1$ 的球面中承载这种运算的只能是 $S^1$、$S^3$、$S^7$（J. F. Adams, *Ann. of Math.* **72**, 20–104, 1960，文献结果）。更一般地，若取定基点后的乘法 $x \cdot y := [x, o, y]$ 是连通的实解析二结合环（每两个元素生成的子环都是群），且 $\kappa$ 连续并满足法则 (II) 与往返律，则其切代数只能是 $\mathbb{R}$、$\mathfrak{su}(2)$ 或 $\operatorname{Im}\mathbb{O}$，基点附近局部同构于 $S^1$、$S^3$ 或单位八元数 $S^7$；该环自动是穆方环（见 [@rem-ch39-axiom-omega-heap-rigidity]），因而整体同构于下列五个模型之一：$S^1$、$S^3$、$S^7$，取 $\kappa = \lVert (x + y)/2\rVert^2$；或 $S^3/\{\pm 1\} \cong \mathrm{SO}(3)$、$S^7/\{\pm 1\}$，取 $\kappa([x], [y]) = \langle x, y\rangle^2$。理由是：$S^7$ 的任意两点同在一个子群 $S^3$ 中，基点附近的同构在每个这样的 $S^3$ 上延拓为群同态，它们拼成 $S^7$ 到该环的满同态，核含于 $\{\pm 1\}$（$S^3$ 的情形相同）；往返律与外延分离使每个单参数子群都闭合，闭合长度为 $L$ 时 $\kappa = \cos^2(\pi t/L)$，于是 $\mathbb{R}$ 的情形只剩圆，其余情形的 $\kappa$ 也随之确定。再要求每点恰有一个触零点，便只剩前三个（手工推导；所用解析环的标准文献见 A. I. Mal'cev, *Mat. Sb.* **36(78)**, 569–576, 1955；A. N. Grishkov, *Izv. Akad. Nauk SSSR Ser. Mat.* **44**, 999–1030, 1980；F. S. Kerdman, *Algebra i Logika* **18**, 523–555, 1979）。在左、右迁移都保 $\kappa$ 且每点恰有一个触零点时，载体与 $\kappa$ 的分类既不需要解析性，也不需要二结合性，见 [@rem-ch39-axiom-omega-heap-rigidity] 中的圆度定理。

::: {.viz src="axiom-omega-dimension-closure-sandbox" preset="cartan-three-form-closed-field" height="500"}
无边界的嘉当三形式场卡：测地球半径推向 $r \to \pi$ 时边界面积收缩归零，单位体积嘉当三形式 $\eta$ 积满 $2\pi^2$ 且外导数 $d\eta \equiv 0$（嘉当三形式属经典微分几何文献，离散面闭链与单纯二上链正合已获内核验证，体积与波前读数见数值栏）。
:::

## 39.1.4 统一退化谱系、形式锚点与候选维数检验审计 {#sec-ch39-24-4}

我们将三元比较结构与母公理 $\mathrm{AXIOM}\text{-}\Omega$ 的严格定义、§39.1.2 结论句所引的两条内核验证主定理、十一项既有 Lean 4 内核锚点、经典文献边界、母公理与流形表述的对应以及候选维数定量检验收束如下。先定义三元比较结构及其谓词，它们与 §39.1.2 的条款逐字对应；母公理随后写成这些谓词的合取：

::: {.definition #def-ch39-ternary-comparison-structure title="三元比较结构及其非交换、触零、链连通、特征秩与读数完备谓词" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison,D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.Noncommutative,D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.TouchesZero,D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.ChainConnected,D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.GramRankLE,D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.HasFeatureRank,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.ReadingComplete"}
集合 $M$ 上的**三元比较结构**由迁移 $[-, -, -] : M \times M \times M \to M$ 与读数 $\kappa : M \times M \to \mathbb{R}$ 组成，满足：对一切 $x, y, z, u, v \in M$，$[x, x, z] = z$，$[x, z, z] = x$，$[[x, y, z], u, v] = [x, y, [z, u, v]]$；$\kappa(x, y) = \kappa(y, x)$；$\kappa(x, y) = 1 \iff x = y$；$\kappa(x, y) \ge 0$；$\kappa([x, u, v], [y, u, v]) = \kappa(x, y)$ 且 $\kappa([u, v, x], [u, v, y]) = \kappa(x, y)$；对一切 $n \in \mathbb{N}$、$x_1, \dots, x_n \in M$ 与 $c_1, \dots, c_n \in \mathbb{R}$，$\sum_{i,j=1}^{n} c_i c_j\,\kappa(x_i, x_j) \ge 0$。对这样的结构与 $r \in \mathbb{N}$ 定义：

1. **非交换**：存在 $x, y, z \in M$ 使 $[x, y, z] \neq [z, y, x]$；
2. **触零**：对每个 $\varepsilon > 0$ 存在 $x, y \in M$ 使 $\kappa(x, y) < \varepsilon$；
3. **链连通**：对每个 $\varepsilon > 0$ 与任意 $x, y \in M$，存在有限序列 $x = x_0, x_1, \dots, x_k = y$（$k \ge 0$），使 $\kappa(x_{i-1}, x_i) > 1 - \varepsilon$ 对 $1 \le i \le k$ 成立；
4. **格拉姆秩至多 $r$**：对一切 $n \in \mathbb{N}$ 与 $x_1, \dots, x_n \in M$，矩阵 $[\kappa(x_i, x_j)]_{i,j=1}^n$ 的秩不超过 $r$；
5. **特征秩至多 $r$**（读数可在欧氏 $r$ 维空间实现）：存在 $\varphi : M \to \mathbb{R}^r$，使对一切 $x, y \in M$ 有 $\kappa(x, y) = \langle\varphi(x), \varphi(y)\rangle$；
6. **读数完备**：对 $M$ 中每个序列 $(x_n)_{n \in \mathbb{N}}$，若对每个 $\varepsilon > 0$ 存在 $N \in \mathbb{N}$ 使一切 $m, n \ge N$ 有 $\kappa(x_m, x_n) > 1 - \varepsilon$，则存在 $a \in M$，使对每个 $\varepsilon > 0$ 存在 $N \in \mathbb{N}$ 使一切 $n \ge N$ 有 $\kappa(x_n, a) > 1 - \varepsilon$。
:::

::: {.example #ex-ch39-s3-trace-order title="两次反射换序，读数改变多少？"}
给等边三角形的顶点标上 $1,2,3$，用 $\rho(u)$ 表示对称 $u\in S_3$ 在三角形平面上的正交矩阵。取三元迁移 $[a,b,c]=ab^{-1}c$，并用

$$
\kappa(u,v)=\tfrac12+\tfrac14\operatorname{tr}(\rho(u)^{\mathsf T}\rho(v))
$$

比较两种对称。迹项是两个矩阵的弗罗贝尼乌斯内积，同时左乘或右乘同一个正交矩阵都保持它。把常数坐标 $1/\sqrt 2$ 接在矩阵 $\rho(u)/2$ 的四个坐标前就得到这组读数的格拉姆表示。相对变换 $u^{-1}v$ 若为恒等、反射或非平凡旋转，其迹分别为 $2,0,-1$，相应读数为 $1,1/2,1/4$。

取交换顶点的两次反射 $g=(12)$、$h=(23)$，约定从右往左施行置换。于是 $gh=(123)$ 把顶点 $1$ 送到 $2$，$hg=(132)$ 把它送到 $3$。两种结果对恒等变换的读数同为 $1/4$。将结果彼此比较，$(gh)^{-1}(hg)=(123)$，故 $\kappa(gh,hg)=1/4$，与自身比较的读数 $1$ 相差 $3/4$。换序所得的两个状态因此可以由读数区分。这个有限例子的最小读数是 $1/4$，严格高于下一个定义所要求的下确界 $0$。不同对称之间的读数最大为 $1/2$。取 $\varepsilon=1/2$ 时，每一步都必须有严格大于 $1/2$ 的读数，因而这条链只能停在起点。
:::

::: {.definition #def-ch39-axiom-omega-ternary-comparison-closure title="无源保正三元比较闭合母公理（AXIOM-Ω）与一生四相退化谱系（模型定义）"}
设 $\mathcal{M}$ 为经 `H1` 外延商化的非空集合，$(\mathcal{M}, [-, -, -], \kappa)$ 为其上的三元比较结构（[@def-ch39-ternary-comparison-structure]；其公理即法则 (I) 无源消去与结合律，以及法则 (II) 中的对称、外延分离、读数非负、双侧迁移不变与格拉姆半正定（`H2`））。称它满足**大一统母公理 $\mathrm{AXIOM}\text{-}\Omega$**（模型定义），若它触零（法则 (II) 的 $\inf\kappa = 0$）、链连通、读数完备，且满足法则 (III)：它非交换，且其特征秩——使读数可由某个 $\varphi : \mathcal{M} \to \mathbb{R}^r$ 实现的最小 $r \in \mathbb{N}$，不存在这样的 $r$ 时为 $\infty$——等于全体非交换、触零且链连通的三元比较结构的特征秩的最小值。在此母公理下，现行科学核心框架按五类受控投影或组合极限统一收回：(1) 钉死特权原点 $o = \mathbf{1}$ 作线性再投影收回 $\mathbb{H}, \mathbb{O}, \mathcal{H}_{2^N}$；(2) 丢弃二阶矢高 $1 - \cos\epsilon$ 收回线性微积分，保留半密度矢高（配 `H6, H9`）收回薛定谔与伊藤微积分；(3) 平行场丛驻相极值分化出胞内三大规范力与胞间主频引力；(4) 嘉当三形式整绕数 $\frac{1}{2\pi^2}\int f^*\eta \in \pi_3(\mathbb{T}_3) \cong \mathbb{Z}$ 量子化出整数拓扑荷；(5) 流群自平行接力配 $\varepsilon_{\mathrm{self}}$ 早停构成三元数场智能架构。
:::

下面两条定理就是 §39.1.2 结论句所引的主定理：第一条给出特征秩下界五与秩五单射嵌入，第二条在读数完备下把单射升为双射；[@thm-ch39-axiom-omega-ray-kernel-born-weight] 与 [@thm-ch39-axiom-omega-two-point-homogeneity] 再在所得的模型上接到玻恩权重与两点齐性。它们都由 Lean 内核检查，假设中不出现流形、拓扑或可微性。

**内核验证路线：特征秩为何至少是五，秩五为何只能是单位四元数。** 先手算最透明的例子。单位四元数模型的特征映射是 $\varphi(q) = \frac{1}{\sqrt{2}}(1, q_0, q_1, q_2, q_3) \in \mathbb{R}^5$，$\langle\varphi(p), \varphi(q)\rangle = \frac{1 + \langle p, q\rangle}{2} = \kappa(p, q)$（[`inner_feature`](lean:D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.inner_feature)）。取对跖的一对 $\pm 1$：

$$
\varphi(1) = \tfrac{1}{\sqrt{2}}(1, 1, 0, 0, 0), \qquad \varphi(-1) = \tfrac{1}{\sqrt{2}}(1, -1, 0, 0, 0), \qquad \langle\varphi(1), \varphi(-1)\rangle = 0,
$$

读数触零；两点连线上离原点最近的是中点 $m = \frac{1}{\sqrt{2}}(1, 0, 0, 0, 0)$，$\lVert m\rVert^2 = \frac{1}{2}$。每个特征向量在 $m$ 上的分量都一样，$\langle m, \varphi(q)\rangle = \frac{1}{2} = \lVert m\rVert^2$；减掉 $m$，剩下的 $\varphi(q) - m = \frac{1}{\sqrt{2}}(0, q_0, q_1, q_2, q_3)$ 恰是四元数自己的四个坐标。读数于是拆成“公共常数 $+$ 四维球面上的内积”：$\kappa(p, q) = \frac{1}{2} + \frac{1}{2}\langle p, q\rangle$。这五栏一栏也省不掉：取五个点 $1, -1, i, j, k$，读数表的对角元是 $1$，$\kappa(1, -1) = 0$，其余非对角元都是 $\frac{1}{2}$，它的行列式是 $\frac{1}{8} \neq 0$，秩为 $5$，所以这个模型的读数不能在 $\mathbb{R}^4$ 中实现（手工验算，与 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 2 款相合）。一般情形的证明（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 4–5 款）就是把这次手算倒过来走：

- **单位向量与两族等距**：$\kappa(x, x) = 1$ 与 $\kappa \ge 0$ 使特征向量是两两夹角不超过 $90^\circ$ 的单位向量，其闭凸包不含零向量，离原点最近的点 $m \neq 0$。固定基点 $o$，左平移 $x \mapsto [g, o, x]$ 与右平移 $x \mapsto [x, o, h]$ 保持读数（法则 II），延拓为特征张成空间上的线性等距（[`existsUnique_linearIsometryEquiv_of_gram_preserving`](lean:D5/S3/Quantum/AURICOmega/GramIsometryExtension.existsUnique_linearIsometryEquiv_of_gram_preserving)），并由结合律 $[[g, o, x], o, h] = [g, o, [x, o, h]]$ 彼此交换；左平移置换特征向量，故固定 $m$（[`exists_fixed_ne_zero_of_pairwise_inner_nonneg`](lean:D5/S3/Quantum/AURICOmega/NonobtuseFamilyFixedVector.exists_fixed_ne_zero_of_pairwise_inner_nonneg)），每个 $\varphi(x)$ 在 $m$ 上的分量都是 $\lVert m\rVert^2$。
- **四元数坐标**：在 $m$ 的正交补 $E$（维数至多 $r - 1$）上，中心化向量 $\varphi(x) - m$ 的格拉姆核是 $\kappa - \lVert m\rVert^2$。设 $\dim E \le 4$。链连通使左平移由贴近恒等、不把任何非零向量翻成反向的平移生成，于是不变直线会被逐点固定，而若 $E$ 拆成两张不变平面则整群交换，均生矛盾。所以左平移在 $E$ 上不可约（[`invariant_submodule_eq_bot_or_top`](lean:D5/S3/Quantum/AURICOmega/SmallInvariantSubspaceExclusion.invariant_submodule_eq_bot_or_top)），与之交换而自身互不交换的右平移迫使 $E$ 带上四元数坐标，$\dim E = 4$（[`exists_quaternion_coordinates`](lean:D5/S3/Quantum/AURICOmega/CommutantQuaternionCoordinates.exists_quaternion_coordinates)）。总之 $\dim E \ge 4$，故 $r \ge 5$。
- **秩五时系数锁死**：$r = 5$ 时读数写成 $\kappa(x, y) = a + (1 - a)\langle q(x), q(y)\rangle$，其中 $a = \lVert m\rVert^2 < 1$，$q$ 是到单位四元数的单射。触零配 $\langle q(x), q(y)\rangle \ge -1$ 给出 $a \le \frac{1}{2}$；单位四元数 $p \neq 1$ 总有某个幂的实部不超过 $-\operatorname{Re}p$，于是不同两点的读数都不超过 $2a$，而链连通提供不同两点间任意接近 $1$ 的读数，给出 $a \ge \frac{1}{2}$。$a = \frac{1}{2}$ 正是上面手算出的数。

::: {.theorem #thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding title="三元比较结构的基点群还原、特征秩下界五与秩五单射嵌入单位四元数" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul,D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.baseChange_bijective,D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.noncommutative_iff,D5/S3/Quantum/AURICOmega/GramRankFeatureMap.gramRankLE_iff_hasFeatureRank,D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.quaternionModel_noncommutative,D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.quaternionModel_touchesZero,D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.quaternionModel_chainConnected,D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.quaternionModel_hasFeatureRank_five,D5/S3/Quantum/AURICOmega/TernaryComparisonRankFive.five_le_of_hasFeatureRank,D5/S3/Quantum/AURICOmega/TernaryComparisonRankFive.exists_unitQuaternion_embedding,D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow,D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add,D5/S3/Quantum/AURICOmega/TernaryComparisonProduct.prod_hasFeatureRank,D5/S3/Quantum/AURICOmega/QuaternionProductRank.prod_quaternionModel_not_hasFeatureRank_five"}
设 $(M, [-, -, -], \kappa)$ 为三元比较结构（[@def-ch39-ternary-comparison-structure]），$\mathrm{Sp}(1) = \{q \in \mathbb{H} : \lVert q\rVert = 1\}$ 为单位四元数群，$\langle -, -\rangle$ 为 $\mathbb{H} \cong \mathbb{R}^4$ 与 $\mathbb{R}^r$ 上的标准实内积，“读数可由 $\varphi : M \to \mathbb{R}^r$ 实现”指对一切 $x, y \in M$ 有 $\kappa(x, y) = \langle\varphi(x), \varphi(y)\rangle$。则：

1. 对任意 $o \in M$，在以 $x \star_o z := [x, o, z]$ 为乘法、$o$ 为单位元、$x^{-1_o} := [o, x, o]$ 为逆元的群中，对一切 $x, y, z \in M$ 有 $[x, y, z] = x \star_o y^{-1_o} \star_o z$；对任意 $o, o' \in M$，映射 $x \mapsto [x, o, o']$ 是 $M$ 到自身的双射；对任意 $o \in M$，结构非交换当且仅当存在 $x, y \in M$ 使 $[x, o, y] \neq [y, o, x]$。
2. 对任意 $r \in \mathbb{N}$，读数的一切有限格拉姆矩阵 $[\kappa(x_i, x_j)]_{i,j=1}^n$ 的秩都不超过 $r$，当且仅当读数可由某个 $\varphi : M \to \mathbb{R}^r$ 实现。
3. 在 $\mathrm{Sp}(1)$ 上取 $[x, y, z] = x y^{-1} z$ 与 $\kappa(x, y) = \frac{1 + \langle x, y\rangle}{2}$ 所得的三元比较结构非交换、触零、链连通，且其读数可由某个 $\varphi : \mathrm{Sp}(1) \to \mathbb{R}^5$ 实现。
4. 若结构非交换且链连通，且对某个 $r \in \mathbb{N}$ 读数可由某个 $\varphi : M \to \mathbb{R}^r$ 实现，则 $r \ge 5$。
5. 若结构非交换、链连通、触零，且读数可由某个 $\varphi : M \to \mathbb{R}^5$ 实现，则存在单射 $u : M \to \mathrm{Sp}(1)$，使对一切 $x, y, z \in M$ 有 $u([x, y, z]) = u(x)\,u(y)^{-1}\,u(z)$，且对一切 $x, y \in M$ 有 $\kappa(x, y) = \frac{1 + \langle u(x), u(y)\rangle}{2}$。
6. 对任意 $a, b \in M$，令 $x_0 = a$、$x_1 = b$、$x_{n+2} = [x_{n+1}, x_n, x_{n+1}]$，则对一切 $n \in \mathbb{N}$，在第 1 款以 $a$ 为基点的群中 $x_n = b^n$；且对一切 $m, n \in \mathbb{N}$ 有 $\kappa(x_m, x_{m+n}) = \kappa(a, x_n)$。
7. 对三元比较结构 $(M, [-, -, -]_M, \kappa_M)$ 与 $(N, [-, -, -]_N, \kappa_N)$，记 $M \times N$ 上逐分量迁移、读数 $\kappa\bigl((x, x'), (y, y')\bigr) = \kappa_M(x, y)\,\kappa_N(x', y')$ 的结构为乘积结构。若两因子的读数分别可由进入 $\mathbb{R}^r$ 与 $\mathbb{R}^s$ 的映射实现，则乘积读数可由进入 $\mathbb{R}^{rs}$ 的映射实现。第 3 款的结构与自身的乘积结构非交换、链连通、触零，但其读数不能由任何进入 $\mathbb{R}^5$ 的映射实现。
:::

::: proof
第 1 款由法则 (I) 的三行恒等改写与逆映射 $x \mapsto [x, o', o]$ 得证；第 2 款经再生核张成空间的正交坐标与反向格拉姆分解得证；第 3 款由特征映射 $q \mapsto \frac{1}{\sqrt{2}}(1, q)$、$(i, j)$ 换序、$\kappa(1, -1) = 0$ 与 $S^3$ 连通性见证；第 4–5 款按上文“内核验证路线”对中心化特征空间取共轭实现 $u$；第 6 款归纳加左迁移不变性得证；第 7 款前半取张量特征映射，后半由两平方根 $(-1, 1)$ 与 $(1, -1)$ 均被送往 $-1$ 导出与单射的矛盾。完整证明由 Lean 内核检查。
:::

第 7 款给出了乘积读数的特征秩上界。对独立取值的单位四元数，每个因子取五个样本点就能算出精确的维数。

::: {.theorem #thm-ch39-quaternion-product-feature-rank title="单位四元数乘积读数的最小实特征维数" lean="D5/S3/Quantum/AURICOmega/Products/QuaternionProductFeatureRank.least_feature_rank"}
设 $N\in\mathbb N$，在 $(S^3)^N$ 上定义

$$
K_N(q,p)=\prod_{a=1}^N\frac{1+\langle q_a,p_a\rangle}{2}.
$$

使 $K_N(q,p)=\langle\Phi(q),\Phi(p)\rangle$ 对所有 $q,p$ 成立的映射 $\Phi:(S^3)^N\to\mathbb R^r$ 所需的最小 $r\in\mathbb N$ 为 $5^N$。
:::

::: proof
单因子取特征映射 $f(q) = (1, q)/\sqrt{2} \in \mathbb{R}^5$，在五点 $Q = (1, -1, i, j, k)$ 上格拉姆矩阵行列式为 $\det G = 1/8 \neq 0$；对 $N$ 重乘积，张量特征 $f(q_1)\otimes\cdots\otimes f(q_N)$ 给出上界 $5^N$，而在 $Q^N$ 上可逆的克罗内克幂 $G^{\otimes N}$ 给出下界 $5^N$（$N = 0$ 为 $1$）。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch39-independent-central-flips title="几次独立的中心翻转能确定多少个三维原胞？"}
**修改极小化的比较范围（模型）。** 保留法则 (I)、(II)、链连通和读数完备。任选一个临时原点得到群 $G$，以比较弦距取闭包。给定 $k\ge1$ 次独立的中心翻转，要求它们生成的群 $C\cong(\mathbb Z/2)^k$ 位于交换子子群 $[G,G]$ 的闭包内。因此每个连续的一维酉表示都把它们送到单位元。在这类比较系统中极小化实特征秩，最小值为 $4k+1$。取到等号时，$G\cong\mathrm{SU}(2)^k$，可在各单位四元数因子中写出全部极小比较核

$$
\kappa(x,y)=\sum_{j=1}^k p_j\frac{1+\operatorname{Re}(x_j^{-1}y_j)}{2},\qquad p_j>0,\qquad \sum_{j=1}^k p_j=1.
$$

**下界与实现（手工推导）。** 有限秩竞争者的最小实格拉姆特征映射将载体嵌入有限维单位球面。读数完备使像闭，故紧。紧度量空间中链连通推出连通。双侧不变弦距使群乘法和逆连续。于是 $f(g)=\kappa(e,g)$ 为紧连通群上连续、非负、正定的类函数，且 $f(e)=1$。有限秩特征标展开将 $f$ 写为各不可约复表示的归一化特征标 $\chi_\lambda/d_\lambda$ 的正权和，权重和为一。各支撑表示的矩阵系数属于连续截面 $x\mapsto f(xy^{-1})$ 的复线性张成，故这些表示在比较拓扑下连续。[有限秩正定类函数的特征标展开](lean:D5/S3/FiniteGroups/GroupAlgebra/PositiveDefiniteClassFunction.exists_sum_character_of_finiteDimensional)

特征秩为支撑上的 $\sum_\lambda d_\lambda^2$，实核复化保持其秩。[特征标核的秩公式](lean:D5/S3/FiniteGroups/GroupAlgebra/CharacterKernelRank.finrank_span_sum_character_kernel)

$f$ 的 Haar 均值严格为正，故平凡表示占一维。中心群 $C$ 在每个不可约表示上按一个符号特征作用。若这些符号不能张成对偶空间 $C^*$，则有非单位翻转在全部支撑表示上恒等，使其读数等于一，违反分离。故至少要选出 $k$ 个独立符号，各自来自维数至少二的表示。把非平凡一维支撑表示的数目记为 $r$，其余 $m$ 个表示的维数记为 $d_j\ge2$。平凡项之外的符号读数在 $C$ 上联合单射，前 $r$ 项恒定。[有限符号读数的维数下界](lean:D5/S3/Fourier/CharacterSelection/CentralSignDimensionCost.central_sign_dimension_cost) 给出 $k\le m$ 和 $1+r+\sum_j d_j^2\ge4k+1$，且取等号当且仅当 $m=k$、$r=0$、所有 $d_j=2$，余下符号读数在二元立方体上构成双射。反过来，在上式的四元数乘积上，各坐标的 $-1$ 都是该因子内的交换子 $[i,j]$。正权保证分离，全负号实现触零。常数特征和每个因子的四个实坐标给出 $4k+1$ 维实现，已达到下界。

**为何取等号时得到全乘积（手工推导）？** 支撑只能有一个平凡表示和恰好 $k$ 个二维表示，其中心符号独立。实值 $f$ 使共轭表示也在支撑中，且共轭保留中心符号，故每个二维表示均与其共轭等价。其行列式只取实单位值，由连通性恒为一。这些表示由分离性合成忠实同态 $G\to\mathrm{SU}(2)^k$。投向每个因子的紧连通像不可约，故为整个因子，因为 $\mathrm{SU}(2)$ 的真连通闭子群均包含在一维环面中。像的李代数满射到每个 $\mathfrak{su}(2)$，其中心投向各分量均为零。将此紧半单李代数分成简单理想，每个分量恰从一个理想得到同构像，每个理想至少出现一次。若两个分量来自同一理想，二者投影由一个 $\mathrm{SU}(2)$ 自同构联系，因为李代数自同构能在单连通因子上积分，且源群连通。该自同构固定 $-1$，两分量便有相同的中心符号，违背独立性。像因此有全乘积的李代数，紧连通像即为全乘积。

此时 $f=a_0+\sum_j a_j\operatorname{Re}(q_j)$。各 $a_j$ 为正，$f$ 在全负号达到最小值，由触零与归一化得 $a_0=\sum_j a_j=1/2$，即上式的 $p_j=2a_j$。若再要求所有因子置换都保持读数，就有 $p_j=1/k$。$k$ 是给定的翻转数，结论给出 $3k$ 个局部操作参数。若仅要求中心有这些翻转，$k\ge2$ 时，非交换群 $\mathrm{SU}(2)\times(S^1)^{k-1}$ 可以正权混合一个四元数比较核与 $k-1$ 个圆核 $(1+\cos\theta)/2$，总秩仅为 $1+4+2(k-1)=2k+3$。空间传播、量子仪器的复合与相互作用仍需动力学输入。
:::

::: {.remark #rem-ch39-two-rotor-energy-scale title="两个旋子的比较读数能确定激发能级吗？"}
取两个可独立取值、有标记的单位旋子。比较将 $q$ 和 $-q$ 区分开，故每个状态取在双覆盖 $\mathrm{Spin}(3)$ 上。共同内部构型为 $S^3\times S^3$。两个三维流形的乘积有六个实构型自由度。即使两个旋子位于普通三维空间的同一处，记录它们的两个取向仍需这六个自由度。[@thm-ch39-quaternion-product-feature-rank] 给出 $K_2$ 的最小实内积特征维数为 $25$。这个结论依赖两个因子各自的比较读数以及将读数相乘的组合规则。该秩超过 Ω 第三律选定的最小值五。单旋子的唯一零伴性质也随组合而消失。对给定 $(q_1,q_2)$，只要 $p_1=-q_1$，任意 $p_2\in S^3$ 都给出 $K_2(q,p)=0$。零伴成族是相乘规则的性质：[@rem-ch39-two-cell-marginal-readouts] 列出边缘一致的全部组合，其中只有一种保留唯一零伴，其余至少有两个零伴。

**选择动能（模型与手工推导）。** 在 $L^2(S^3\times S^3)$ 上考虑作用于标量波函数的局域二阶动能，算子与每个因子的独立左右平移对易。取算子自伴、主符号正定、常数态能量为零。在乘积群单位元处，主符号对 $\mathrm{SO}(3)\times\mathrm{SO}(3)$ 的独立伴随转动不变。每个三维切空间上的不变对称型只能是圆度量的常数倍，混合项在只转动一个因子时只能为零。独立转动也没有不变的一阶方向。于是用单位圆球上的拉普拉斯算子 $\Delta_1,\Delta_2$ 可以写成 $H=a(-\Delta_1)+b(-\Delta_2)$，其中 $a,b>0$ 可以独立取值。

单位球面 $S^3$ 上次数为 $\ell$ 的标量球谐函数是负拉普拉斯算子的特征函数，特征值为 $\ell(\ell+2)$，重数 $(\ell+1)^2$。相乘得到模式 $E_{\ell m}=a\ell(\ell+2)+bm(m+2)$，重数为 $(\ell+1)^2(m+1)^2$；同能模式的重数相加。按不同能值排序，令 $0<a\le b$。[@thm-ch39-rotor-product-levels] 给出这个模式公式的两个最低正能值。对 $b,c\ge a$，它还刻画何时两组参数给出同一第二能值。若 $a<b$，第一个正能值为 $3a$，第二个是 $\min(3b,8a)$。前者来自 $(1,0)$，后者的候选来自 $(0,1)$ 和 $(2,0)$。同时激发两因子至少需要 $3a+3b$。在 $b=8a/3$ 时两候选合并，重数为 $4+9=13$。当 $b>8a/3$ 时，前两个正能值固定在 $3a,8a$，重数分别为四、九。这两级的能值和重数都无法区分该区间内的 $b$。取 $a=1$，$b=3/2$ 或 $b=2$，两个系统具有完全相同的 $K_2$，前两个不同正能值之比分别为 $3/2$ 和 $2$。

**交换对称如何进入预言？** $K_2$ 在交换两个因子时保持不变。若进一步要求交换也保持 $H$，则 $a=b$。此时 $(1,0)$ 与 $(0,1)$ 合并为重数八的首个正能值 $3a$，第二个正能值为 $6a$，来自 $(1,1)$，重数十六。另一种选取方式用 $K_2$ 在对角线附近定义度量：在两因子的测地距离为 $d_1,d_2$ 时，$1-K_2=(d_1^2+d_2^2)/4+O((d_1^2+d_2^2)^2)$。规定标量动能为这一定尺度乘积度量的负拉普拉斯算子的共同正倍数，也给出 $a=b$。等尺度模型与 $b=2a$ 的模型都给出比值 $2$，但两者首级的重数分别为八和四。用能谱检验这些假设还要求辨认不同能量和相应的简并度。

也可以规定一套产生扩散的比较操作（模型与手工推导）。对每个旋子，从均匀 Haar 概率测度独立提议新的取向。给定两个提议，各因子分别重复比较 $m$ 次，每次成功概率为该因子的 $K_1(q_i,p_i)$，全部 $2m$ 次试验条件独立。仅在全部成功时接受，否则重新提议。以接受步数计时，单因子的一步转移密度是 $K_1(q,p)^m/Z_m$，其中 $Z_m$ 是与当前状态无关的 Haar 归一化，第一阶球谐乘子为 $m/(m+3)$。对固定次数 $j$，当 $m\ge j$ 时，一步乘子为 $\prod_{k=0}^{j-1}(m-k)/(m+k+3)$：密度是 $p^{-1}q$ 的类函数，由舒尔引理它在 $j$ 次球谐上乘以 $\int_{-1}^{1}(1+x)^m\frac{U_j(x)}{j+1}\sqrt{1-x^2}\,dx$ 与 $\int_{-1}^{1}(1+x)^m\sqrt{1-x^2}\,dx$ 之比，$U_j$ 是第二类切比雪夫多项式；代入 $U_j(x)\sqrt{1-x^2}$ 的罗德里格斯公式（它是 $(1-x^2)^{j+1/2}$ 的 $j$ 阶导数的常数倍）并分部积分 $j$ 次，即得此积。对任意固定 $t>0$，当 $m\to\infty$ 时，其 $\lfloor mt\rfloor$ 次幂趋于 $e^{-tj(j+2)}$。球谐有限和稠密，各转移算子和极限热算子的范数均至多为一，故乘积算子在 $L^2$ 上的强极限为 $\exp[t(\Delta_1+\Delta_2)]$。仅把第二因子每个提议的比较次数改为 $\lfloor rm\rfloor$（$r>0$），同一时钟下其相对扩散率就变为 $1/r$。这一实验给出热扩散的时间律。将 $-(\Delta_1+r^{-1}\Delta_2)$ 作为物理量子哈密顿量，还需指定动力学和时间单位。[球面均值](https://doi.org/10.1007/BF03322314)

对相对取向 $p^{-1}q\ne\pm1$，改在与它可交换的旋子圆周上做同一实验，读出经过 $\lfloor\pi mt\rfloor$ 个接受步后在起点的返回密度。在 $m\to\infty$ 的极限中，每个整数傅里叶模 $k$ 以单位权给出 $e^{-\pi t k^2}$。它们的和满足泊松求和给出的尺度互易，接上 [§39.2 的圆周热谱](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#sec-ch39-25-2)。

可以在保持两个单旋子转移规律的同时改变联合更新。为两旋子的右增量选定共同的坐标轴，每个接受步独立决定是否共用增量。以概率 $c\in[0,1]$ 从上述单旋子增量律抽一次供两者共用，以概率 $1-c$ 从同一分布独立抽取两次。设初始两姿态相同，读出相对姿态 $D(q,p)=q\cdot p$。共用右增量逐步保持 $D$，独立增量使条件均值乘以 $[m/(m+3)]^2$。在扩散极限，单旋子一阶均值降至初值的一半时，$c=0$ 与 $c=1/2$ 的相对姿态均值分别为 $1/4$ 与 $1/2$。这项经典相关更新选用了共同右轴。当 $c>0$ 时，转移律在两个因子同步右转动下保持不变，一般的独立右转动会改变联合转移律。
:::

::: {.theorem #thm-ch39-rotor-product-levels title="双旋子模式的前两个不同正能值" lean="D5/S3/Quantum/Rotors/ProductBranchLevels.first_two_positive_levels,D5/S3/Quantum/Rotors/ProductBranchLevels.second_level_fiber"}
对 $\ell,m\in\mathbb N$ 取 $E_{\ell m}=a\ell(\ell+2)+bm(m+2)$。定义 $S_a(b)$ 在 $b=a$ 时为 $6a$，其余情形为 $\min(3b,8a)$。若 $0<a\le b$，集合 $\{E_{\ell m}\}$ 中最小的正值为 $3a$，严格大于 $3a$ 的最小值为 $S_a(b)$。

对任意 $a>0$ 及实数 $b,c$，$S_a(b)=S_a(c)$ 当且仅当以下三种情形至少发生一种：$b=c$，$\{b,c\}=\{a,2a\}$，或同时满足 $3b\ge8a$ 与 $3c\ge8a$。
:::

::: proof
自然数 $n$ 给出的 $n(n+2)$ 为零、三或至少八。在 $a\le b$ 时，先区分零指标、一次激发及更高次激发。$(1,0)$ 取到 $3a$。若 $a=b$，$(1,1)$ 取到 $6a$；若 $a<b$，$(0,1)$ 与 $(2,0)$ 的较低值取到 $S_a(b)$。其余模式不能给出介于这两个相邻能级之间的值。按 $b=a$ 及最小值的两个分支展开 $S_a$，即可得相同输出的全部条件。完整证明由 Lean 内核检查。
:::

对 $N$ 个可独立取值的旋子，在[§32.3.3](ch39-s20-ternion-field-composition-and-hilbert-reprojection.md#sec-ch39-20-3) 的多场诠释中，$3N$ 计量构型流形的维数，$5^N$ 计量这里指定的比较核的特征秩。这里比较的是旋子。例如 $K_1(1,-1)=0$，而 $1$ 与 $-1$ 作用于同一个参考自旋量会给出同一条射线，按 [@thm-ch39-axiom-omega-ray-kernel-born-weight] 的射线读数得 $1$。将具体的物理系统表示成这些因子，仍需给出该系统的自由度及其联合读数。

联合读数有哪些取法？只加一条条件就能列全。

::: {.remark #rem-ch39-two-cell-marginal-readouts title="两个胞的读数只能相乘吗？"}
**条件（模型）。** 取 $N\ge1$ 个可独立取值的单位四元数，迁移逐分量进行，载体先取 $\mathrm{Sp}(1)^N$。设联合读数 $\kappa$ 对称、$\kappa(x,x)=1$，满足法则 (II) 的双侧迁移不变与格拉姆半正定，并且**边缘一致**：两个构型至多在第 $a$ 个因子上不同时，$\kappa(x,y)$ 等于单胞读数 $k_a:=K_1(x_a,y_a)=\frac{1+n_a}{2}$，其中 $n_a=\langle x_a,y_a\rangle=\operatorname{Re}(x_a^{-1}y_a)$。法则 (II) 的读数非负这里暂不要求，用到时单独写明。读数为一的不同构型按 `H1` 并为一点。[@thm-ch39-quaternion-product-feature-rank] 的 $K_N$ 满足这些条件（[`isMarginalReading_productReading`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingSelection.isMarginalReading_productReading)）。$N\ge2$ 时，[@rem-ch39-independent-central-flips] 的加权和不满足边缘一致，因为只翻转第 $j$ 个因子时它读 $1-p_j>0$，而 $k_j=0$。

**全部读数（附引用的陈述由 Lean 内核验证，其余为手工推导）。** 满足这些条件的读数恰是下式，其中的权 $c$ 由读数唯一确定（[`isMarginalReading_iff`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingClassification.isMarginalReading_iff)）：

$$
\kappa(x,y)=\sum_{S\subseteq\{1,\dots,N\}}c_S\prod_{a\in S}n_a,\qquad c_S\ge0,\qquad \sum_S c_S=1,\qquad \sum_{S\ni a}c_S=\frac12\quad(1\le a\le N).
$$

对称与 $\kappa(x,x)=1$ 不必另设：后者是边缘一致在 $y=x$ 时的情形，前者由双侧迁移不变、格拉姆半正定与边缘一致推出（[`symm`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReading.IsMarginalReading.symm)）。一个读数对应 $N$ 个公平比特的一个联合分布 $c$。它的特征秩，即最小的实特征维数，为 $\sum_{c_S>0}4^{\lvert S\rvert}$（[`least_feature_rank`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingFeatureRank.least_feature_rank)），所以不超过 $5^N$。对 $A$ 中的因子取 $y_a=-x_a$、其余取 $y_a=x_a$，读数为 $\hat c(A)=\sum_S c_S(-1)^{\lvert S\cap A\rvert}$，对每个 $x$ 都是如此，权 $c_S$ 换成任意实数也成立（[`mixture_mul_signFlip`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingFlipsAndZeros.mixture_mul_signFlip)）。上式对每个 $n_a\in[-1,1]$ 都是一次的，最小值在各 $n_a=\pm1$ 处取到，等于最小的 $\hat c(A)$（[`isLeast`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReading.IsMarginalReading.isLeast)），所以读数处处非负当且仅当每个 $\hat c(A)\ge0$。更确切地，读数在全体构型对上取到的值恰是闭区间 $[\min_A\hat c(A),\,1]$（[`range_eq_Icc`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingRange.IsMarginalReading.range_eq_Icc)），论证如下。两点的格拉姆型与 $\kappa(x,x)=1$ 给出 $\kappa\le1$。取使 $\hat c(A)$ 最小的 $A_0$，令 $A_0$ 中的因子取 $y_a=x_a(\cos s+i\sin s)$、其余因子取 $y_a=x_a$，读数 $\sum_S c_S\cos^{\lvert S\cap A_0\rvert}s$ 随 $s\in[0,\pi]$ 连续地从 $1$ 变到 $\hat c(A_0)$，其间的值都取得到。

论证分四步。第一步，双侧迁移不变给出 $\kappa(x,y)=f(x^{-1}y)$，$f$ 是类函数。第二步，读数的秩有限。取格拉姆特征映射 $\Phi$，左平移在特征张成空间上作用为等距，不同因子的平移彼此交换。只动第一个因子所得特征向量的格拉姆核是 $K_1$，它们张成五维空间，取其中五个 $\Phi(h_k,1,\dots,1)$ 作基。于是每个 $\Phi(x_1,x_2,\dots,x_N)$ 都是 $\Phi(h_k,x_2,\dots,x_N)$ 的线性组合，后者是 $h_k$ 的左平移作用于 $\Phi(1,x_2,\dots,x_N)$。逐个因子重复，特征张成空间的维数不超过 $5^N$，这一步不用连续性。第三步，有限秩的半正定类函数是有限个互不等价的不可约酉表示特征标的正组合。[有限秩正定类函数的特征标展开](lean:D5/S3/FiniteGroups/GroupAlgebra/PositiveDefiniteClassFunction.exists_sum_character_of_finiteDimensional) 乘积群的有限维不可约复表示是各因子不可约表示的张量积，互不等价的不可约表示的特征标线性无关。把 $f$ 限制到第 $a$ 个因子，与 $\frac{1+\operatorname{Re}q}{2}=\frac12\chi_0(q)+\frac14\chi_{1/2}(q)$ 比较系数，可知每个因子上只出现平凡表示与二维表示，按归一化特征标计各占 $\frac12$。支撑表示于是由取二维表示的因子集 $S$ 标记，归一化特征标为 $\prod_{a\in S}n_a$，维数为 $2^{\lvert S\rvert}$。第四步，秩等于支撑上的维数平方和。[特征标核的秩公式](lean:D5/S3/FiniteGroups/GroupAlgebra/CharacterKernelRank.finrank_span_sum_character_kernel) 实核复化保持其秩，所以这也是最小的实特征维数。反过来，每个 $n_a$ 是内积，内积之积的正权和保持格拉姆半正定，上式的每个读数都满足全部条件。秩公式只用到 $c_S\ge0$，不用公平性（[`least_feature_rank`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingFeatureRank.least_feature_rank)），也有不经表示论的初等证明（手工推导）：取特征坐标 $\sqrt{c_S}\prod_{a\in S}(x_a)_{i_a}$，其中 $c_S>0$，每个 $i_a$ 取遍四元数的四个实坐标，得到上界；在每个因子取 $-1,1,i,j,k$ 所成的 $5^N$ 个构型上，格拉姆矩阵的秩已等于该值，得到下界。对任意实权重，形如上式的读数的有限格拉姆型都非负，当且仅当每个 $c_S\ge0$（[`gram_nonneg_mixture_iff`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingClassification.gram_nonneg_mixture_iff)）：在 $2^N$ 个翻转构型上取系数 $(-1)^{\lvert T\cap A\rvert}$，格拉姆型等于 $4^Nc_T$（[`sum_flip_mixture`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingClassification.sum_flip_mixture)）。这也是它有实特征映射的充要条件，因为 $c_S\ge0$ 时上述特征坐标就是一个特征映射。

**两个胞（附引用的陈述由 Lean 内核验证，其余为手工推导）。** $N=2$ 时公平比特的联合分布只剩一个参数。满足条件的读数恰是 $-1\le\varepsilon\le1$ 的 $\kappa_\varepsilon$，参数 $\varepsilon$ 由读数唯一确定（[`existsUnique_reading_iff`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellReadingClassification.existsUnique_reading_iff)）；下面用 $\hat c$ 与 $c$ 写出 $\varepsilon$ 的两个等式是手工推导：

$$
\kappa_\varepsilon=k_1k_2+\varepsilon\,(1-k_1)(1-k_2),\qquad -1\le\varepsilon\le1,\qquad \varepsilon=\hat c(\{1,2\})=4c_{\{1,2\}}-1.
$$

$\kappa_\varepsilon$ 对任意实数 $\varepsilon$ 都有定义，它的每个有限格拉姆型非负当且仅当 $-1\le\varepsilon\le1$（[`gram_nonneg_iff`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellReadingFeatureRank.gram_nonneg_iff)）。$\varepsilon$ 是同时翻转两个因子的读数：对每个构型 $x$，$y=(-x_1,-x_2)$ 读 $\varepsilon$（[`reading_neg_neg`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellReading.reading_neg_neg)），只翻转一个因子读 $0$（[`reading_neg_fst`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellReading.reading_neg_fst)、[`reading_neg_snd`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellReading.reading_neg_snd)）。$\kappa_\varepsilon$ 在全体构型对上的最小值是 $\min(0,\varepsilon)$，并且取得到（[`reading_isLeast`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellReading.reading_isLeast)）；$\kappa_\varepsilon$ 对 $k_1$、$k_2$ 各是一次的，在四个角点取值 $1,0,0,\varepsilon$，所以它取到的值恰是 $[\min(0,\varepsilon),\max(1,\varepsilon)]$，$\varepsilon\le1$ 时即 $[\min(0,\varepsilon),1]$（手工推导）。法则 (II) 要求读数非负，故 $0\le\varepsilon\le1$。

| $\varepsilon$ | 读数 | 特征秩 | 并点后的载体 | 一个构型的零伴 |
| :--- | :--- | :--- | :--- | :--- |
| $0$ | $k_1k_2=K_2$ | $25$ | $S^3\times S^3$ | 一族：翻转任一因子，另一因子任取 |
| $0<\varepsilon<1$ | $\kappa_\varepsilon$ | $25$ | $S^3\times S^3$ | 恰两个：只翻转第一个因子，或只翻转第二个 |
| $1$ | $\frac{1+n_1n_2}{2}$ | $17$ | $(S^3\times S^3)/\{\pm(1,1)\}\cong\mathrm{SO}(4)$ | 恰一个 |

特征秩一栏是最小的实特征维数：在 $-1\le\varepsilon\le1$ 上，$\varepsilon=-1$ 时为 $8$，$\varepsilon=1$ 时为 $17$，其余为 $25$（[`least_feature_rank`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellReadingFeatureRank.least_feature_rank)）。载体一栏的依据是：$\varepsilon<1$ 时读数为一当且仅当 $y=x$（[`reading_eq_one_iff_of_lt_one`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellReading.reading_eq_one_iff_of_lt_one)），$\varepsilon=1$ 时当且仅当 $y=x$ 或 $y=(-x_1,-x_2)$（[`reading_one_eq_one_iff`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellReading.reading_one_eq_one_iff)）。所以在未并点的 $S^3\times S^3$ 上，存在以 $\kappa_\varepsilon$ 为读数的三元比较结构（[@def-ch39-ternary-comparison-structure]）当且仅当 $0\le\varepsilon<1$（[`exists_ternaryComparison_reading_iff`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellComparison.exists_ternaryComparison_reading_iff)）；$\varepsilon=1$ 要先并点。

零伴一栏的依据是：$\varepsilon=0$ 时，$k_1k_2=0$ 当且仅当 $y_1=-x_1$ 或 $y_2=-x_2$，所以零伴成族（手工推导）；$\varepsilon>0$ 时 $\kappa_\varepsilon$ 的两项都非负，读数为零当且仅当 $(k_1,k_2)$ 等于 $(0,1)$ 或 $(1,0)$，即零点集恰是两个只翻转一个因子的构型，且二者不同（[`reading_zero_set_of_pos`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellReading.reading_zero_set_of_pos)）。$\varepsilon=1$ 时 $(-x_1,-x_2)$ 与 $(x_1,x_2)$ 的读数为一，两者并为一点，上述两个零伴也随之并为一个（手工推导）。此时读数等于 $\frac{1+\langle x_1\otimes x_2,\,y_1\otimes y_2\rangle}{2}$，是实张量积构型的读数（手工推导）。构型 $(x_1,x_2)$ 可认作单胞的双侧平移 $v\mapsto x_1vx_2^{-1}$，两对系数给出同一平移当且仅当它们相等或相差公共符号（[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)），所以并点后的载体就是单胞的全体双侧平移（手工推导）。$\mathbb{H}$ 的实线性等距中，行列式为一的恰是这些双侧平移 $v\mapsto pvq^{-1}$（$p,q$ 为单位四元数；[`det_eq_one_iff_exists_mul_mul_inv`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellCarrier.det_eq_one_iff_exists_mul_mul_inv)），行列式为负一的恰是 $v\mapsto p\bar{v}q^{-1}$（[`det_eq_neg_one_iff_exists_mul_star_mul_inv`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellCarrier.det_eq_neg_one_iff_exists_mul_star_mul_inv)）。把读数为一的构型并为一点，所得的商是群，并且与 $\mathrm{SO}(4)$ 同构：$(x_1,x_2)$ 所在的类对应 $v\mapsto x_1vx_2^{-1}$ 在基 $1,i,j,k$ 下的矩阵 $X$，$(y_1,y_2)$ 所在的类同样对应 $Y$，读数成为 $\frac12\bigl(1+\frac14\operatorname{tr}(X^{\mathsf T}Y)\bigr)$（[`exists_mulEquiv_specialOrthogonalGroup`](lean:D5/S3/Quantum/AURICOmega/Products/TwoCellCarrier.exists_mulEquiv_specialOrthogonalGroup)）。

一般的 $N$ 个胞也能这样判定。对任意实权重 $c_S$，在未并点的 $\mathrm{Sp}(1)^N$ 上存在以 $\sum_S c_S\prod_{a\in S}n_a$ 为读数的三元比较结构，当且仅当每个 $c_S\ge0$、每个 $\hat c(A)\ge0$，并且 $\hat c(A)=1$ 当且仅当 $A=\emptyset$（[`exists_ternaryComparison_mixture_iff`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalComparison.exists_ternaryComparison_mixture_iff)）。以下论证中，附引用的陈述由 Lean 内核验证，其余为手工推导。这些条件只涉及读数，与迁移的取法无关；条件成立时，逐分量迁移 $[x,y,z]=xy^{-1}z$ 即给出这样的结构。必要性来自格拉姆半正定、读数非负与读数为一当且仅当相等：在翻转构型上取系数 $(-1)^{\lvert T\cap A\rvert}$ 得 $c_T\ge0$，$\hat c(A)$ 是读数，而 $A$ 非空时只翻转 $A$ 的构型异于原构型。充分性：$xy^{-1}z$ 满足三条迁移律，$n_a=\operatorname{Re}(x_a^{-1}y_a)$ 对称且在两侧迁移下不变，$c_S\ge0$ 给出格拉姆半正定，$\hat c\ge0$ 给出读数非负，只剩读数为一当且仅当相等。权重非负且总和 $\hat c(\emptyset)$ 为一时，读数为一当且仅当每个 $c_S>0$ 的 $S$ 上 $\prod_{a\in S}n_a=1$；这又等价于有因子集 $A$ 满足 $\hat c(A)=1$，并且在每个落入某个 $c_S>0$ 的 $S$ 的因子 $a$ 上，$a\in A$ 时 $y_a=-x_a$，否则 $y_a=x_a$（读数为一与这一条等价：[`mixture_eq_one_iff`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalComparison.mixture_eq_one_iff)）。每个因子都落在某个这样的 $S$ 中，否则只翻转该因子也读一，所以读数为一时 $y$ 恰由 $x$ 翻转 $A$ 中的因子得到，而 $\hat c(A)=1$ 迫使 $A=\emptyset$，只能 $y=x$。对边缘一致的读数，判据化为：每个翻转读数非负，且每个非空翻转的读数小于一。两个胞时 $\hat c(\{1\})=\hat c(\{2\})=0$、$\hat c(\{1,2\})=\varepsilon$，判据给出 $0\le\varepsilon<1$，与上面的两胞结论一致。例如三个胞时，读数 $\frac{1+n_1n_2+n_1n_3+n_2n_3}{4}$ 处处非负，但同时翻转三个因子读一，所以不是三元比较结构的读数。

**各条件选出哪一个读数（附引用的陈述由 Lean 内核验证，其余为手工推导）。** 三条性质给出不同的答案。

其一，**零继承**：对每个因子，$k_a=0$ 都推出 $\kappa=0$。它等价于同时翻转至少两个因子的读数都为零，即 $\lvert A\rvert\ge2$ 时 $\hat c(A)=0$，也等价于读数是 $K_N$（[`tfae_zeroInheritance`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingSelection.tfae_zeroInheritance)）；只翻转一个因子的读数由边缘一致总为零（[`eq_zero_mul_signFlip_singleton`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingSelection.eq_zero_mul_signFlip_singleton)）。若 $a\in A$，只翻转 $A$ 中的因子使 $k_a=0$，所以零继承推出 $\hat c(A)=0$；反之，若每个非空翻转都读零，反演公式 $c_S=2^{-N}\sum_A\hat c(A)(-1)^{\lvert S\cap A\rvert}$（[`sum_mixture_one_flip`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingClassification.sum_mixture_one_flip)；把 $\hat c$ 的定义代入即得，因为 $\sum_A(-1)^{\lvert S\cap A\rvert+\lvert T\cap A\rvert}$ 在 $S=T$ 时是 $2^N$，否则为零）给出 $c_S=2^{-N}$，$c$ 是均匀分布，读数是 $K_N$，秩 $5^N$，而 $K_N$ 显然零继承。

其二，**唯一零伴**：每个构型恰有一个读数为零的伙伴。并点后，这就是说任意两个零伴彼此读一，零伴的存在则由单个因子的翻转保证。以下四条等价：这一条对每个构型成立；这一条对单位构型 $(1,\dots,1)$ 成立；有因子 $a$，使只翻转 $a$ 与只翻转 $b$ 的两个构型对每个 $b$ 都读一；读数是 $\frac{1+\prod_a n_a}{2}$（[`tfae_zeroPartner`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingSelection.tfae_zeroPartner)）。论证如下。由双侧迁移不变，左平移保持读数，$x$ 的零伴恰是单位构型 $(1,\dots,1)$ 的零伴经 $x$ 左平移所得，所以只需对一个构型要求这一条。只翻转一个因子的读数是 $\hat c(\{a\})=0$，所以这 $N$ 个构型都是零伴。只翻转 $a$ 与只翻转 $b$ 的两个构型之间的读数，由迁移不变就是 $\hat c(\{a,b\})$。读数为一的两点有相同的特征向量，这一关系可传递，所以这 $N$ 个构型并为一点，当且仅当对某一个因子 $a$，$\hat c(\{a,b\})$ 对其余每个因子 $b$ 都为一。对公平比特的联合分布，$\hat c(\{a,b\})=4w_{ab}-1$，其中 $w_{ab}$ 是同时含 $a$ 与 $b$ 的集合的总权重；所以 $\hat c(\{a,b\})=1$ 即 $w_{ab}=\frac12$，这已是含 $a$ 的集合的全部权重。于是每个含 $a$ 的正权集合都含每个 $b$，只能是全集，权重为 $\frac12$；含任一 $b$ 的集合的总权重 $\frac12$ 也已被全集占满，其余含 $b$ 的集合权重为零。支撑于是只有空集与全集，权重各为 $\frac12$，读数是 $\frac{1+\prod_a n_a}{2}$，秩 $1+4^N$（$N\ge1$ 时它的最小实特征维数恰为此值，[`tensorReading_least_feature_rank`](lean:D5/S3/Quantum/AURICOmega/Products/TensorReadingFeatureRank.tensorReading_least_feature_rank)）。反之，这个读数为零当且仅当 $y$ 由 $x$ 翻转奇数个因子得到（[`tensorReading_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingFlipsAndZeros.tensorReading_eq_zero_iff)），而这些构型已并为一点。

秩 $1+4^N$ 与边缘一致无关：在并点后的群（$\mathrm{Sp}(1)^N$ 中只差翻转偶数个因子的构型并为一点）上，满足法则 (II) 且有唯一零伴的连续读数，特征秩都不低于 $1+4^N$，取等的只有 $\frac{1+\prod_a n_a}{2}$。读数的常值部分占一维；随零伴变号的部分至少含一个不可约表示，它在每个因子上都是偶数维，自身维数不低于 $2^N$，对秩的贡献是维数的平方，不低于 $4^N$。取等时这个表示的维数恰为 $2^N$，只能在每个因子上都是二维，读数随之确定。若不并点，也不要求边缘一致，$\mathrm{Sp}(1)^N$ 上有唯一零伴的连续读数最低只需特征秩 $4N+1$，由 [@rem-ch39-independent-central-flips] 的等权读数 $\frac12\bigl(1+\frac1N\sum_a n_a\bigr)$ 取到；两个胞时是 $9$ 对 $17$。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/36b0ee0ace9521151cc0a94adfa4b5c45c415374/experiments/quantum-geometry/ch39-structure-theorems/unique-zero-partner-groups.md)

其三，**固定 $N$ 上的极小秩**，并要求读数非负。由 $\hat c\ge0$ 与其一的反演公式得 $c_S\le c_\emptyset$（[`le_empty`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingWeightBounds.le_empty)）且 $c_\emptyset\ge2^{-N}$（[`one_le_two_pow_mul_empty`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingWeightBounds.one_le_two_pow_mul_empty)）；总权重为一（[`sum_eq_one`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingWeightBounds.sum_eq_one)），公平性给出 $\sum_S c_S\lvert S\rvert=\frac N2$（[`sum_mul_card`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingWeightBounds.sum_mul_card)）。按 $N$ 除以四的余数取 $(\ell,m)$：余 $0$ 取 $(5,2)$，余 $1$ 取 $(5,1)$，余 $2$ 或 $3$ 取 $(4,0)$；令 $q(k)=\ell(2k-N)+m(-1)^k$，$b(N)=\ell N-m$，即 $b(N)$ 依次为 $5N-2$、$5N-1$、$4N$。对 $N\ge1$ 与每个自然数 $k$ 有 $2^{N-1}q(k)\le4^k$（[`dualWeight_le`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingCodeCounting.dualWeight_le)）。记 $j=2k-N$，它等价于 $\ell j+m(-1)^k\le2^{j+1}$：$j<0$ 时左端为负，$j\ge5$ 时由 $5j+2\le2^{j+1}$ 得出，$0\le j\le4$ 逐个核对；取等恰在余 $0$ 时的 $j\in\{0,2\}$、余 $1$ 时的 $j\in\{1,3\}$、余 $2$ 时的 $j=2$ 与余 $3$ 时的 $j=1$（[`dualWeight_eq_iff`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingCodeCounting.dualWeight_eq_iff)）。于是每个正权的非空集合对秩的贡献满足 $4^{\lvert S\rvert}\ge2^{N-1}q(\lvert S\rvert)\,\frac{c_S}{c_\emptyset}$：$q\ge0$ 时用 $c_S\le c_\emptyset$，$q<0$ 时右端为负。对非空集合求和，用上面两个等式与 $\sum_S c_S(-1)^{\lvert S\rvert}=\hat c(\{1,\dots,N\})\ge0$，再加上空集的 $1$，得到：对每个 $N\ge1$，秩至少为 $1+2^{N-1}b(N)+2^{N-1}m\,\hat c(\{1,\dots,N\})/c_\emptyset\ge1+2^{N-1}b(N)$；非负读数的每个特征维数因此都不小于 $1+2^{N-1}b(N)$（[`rank_lower_bound_dim`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingRankBound.rank_lower_bound_dim)）。取等时，$c$ 是某个二元线性码上的均匀分布，即一个含空集、对对称差封闭、恰有 $2^d$ 个成员的集族上的均匀分布，并且 $N$ 除以四余 $0,1,2,3$ 时依次有 $N=2^d$、$2^{d+1}-3$、$2^{d+1}-2$、$2^d-1$；每个正权的非空集合的权重于是都等于 $c_\emptyset$，其 $j=2\lvert S\rvert-N$ 落在上述取等处，且 $m>0$ 时 $\hat c(\{1,\dots,N\})=0$（[`eq_rank_bound`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingRankBound.eq_rank_bound)）。

$N=1$ 时只有读数 $K_1$，秩 $5$。$N=2$ 时，非负读数的秩为 $17$，当且仅当支撑是空集与全集，且两个权都是 $\frac12$（[`rank_eq_seventeen_iff`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingMinimalRank.rank_eq_seventeen_iff)，就权 $c_S$ 陈述），即 $\varepsilon=1$ 的读数；两个胞的非负读数有到 $\mathbb R^{17}$ 的特征映射，当且仅当它就是这个读数（[`exists_feature_seventeen_iff`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingMinimalRank.exists_feature_seventeen_iff)）。$N=3$ 时，非负读数的秩为 $49$，当且仅当支撑是空集与三个二元集，且四个权都是 $\frac14$（[`rank_eq_fortyNine_iff`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingMinimalRank.rank_eq_fortyNine_iff)，就权 $c_S$ 陈述），即读数是 $\frac{1+n_1n_2+n_1n_3+n_2n_3}{4}$；三个胞的非负读数有到 $\mathbb R^{49}$ 的特征映射，当且仅当它就是这个读数（[`exists_feature_fortyNine_iff`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingMinimalRank.exists_feature_fortyNine_iff)）。$N=4$ 时下界是 $145$。取等条件要求非空支撑集是二元集或三元集、权重都等于 $c_\emptyset$，且 $\hat c(\{1,2,3,4\})=0$。设其中有 $p$ 个二元集与 $r$ 个三元集，后一条给出 $r=p+1$，再由总权重为一与 $\sum_S c_S\lvert S\rvert=2$ 得 $p=1$、$r=2$，四个权都是 $\frac14$。公平性要求每个因子恰属于三个非空支撑集中的两个，所以二元集恰由两个三元集各自缺少的因子组成，例如 $\emptyset,\{1,2\},\{1,3,4\},\{2,3,4\}$，读数是 $\frac{1+n_1n_2+n_1n_3n_4+n_2n_3n_4}{4}$；它的翻转读数只取 $0$ 与 $1$，所以非负，秩 $1+16+64+64=145$。所以下界 $1+2^{N-1}b(N)$ 在 $N=1,2,3,4$ 时取到；$N=1,2,3$ 时各只由一个读数取到，$N=4$ 时取到它的六个读数只差因子的编号。若有整数 $h\ge2$ 使 $2^h-3\le N\le2^h$，就说 $N$ 在窗口内；这个下界是非负读数的最小特征维数，当且仅当 $N$ 在窗口内（[`isLeast_feature_dim_iff`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingSimplexCodes.isLeast_feature_dim_iff)）；窗口之外，非负读数的每个特征维数都不小于 $1+2^{N-1}b(N)+4^{\lfloor N/2\rfloor+1}$（[`rank_add_gap_le_dim`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingWindowGap.rank_add_gap_le_dim)）。

窗口之外要多出的维数，以 $2^{N-1}$ 计也没有上界（附引用的陈述由 Lean 内核验证，其余为手工推导）。按 $N$ 除以四余 $0,1,2,3$，依次记 $M(N)=N$、$\frac{N+3}{2}$、$\frac{N+2}{2}$、$N+1$；$N$ 在窗口内，当且仅当 $M(N)$ 是二的幂（[`windowModulus_eq_two_pow_iff`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingMassBound.windowModulus_eq_two_pow_iff)）。记 $D(N)$ 为 $M(N)$ 到最近的二的幂的距离，则对每个 $N\ge1$，非负读数的每个特征维数都不小于

$$
1+2^{N-1}\bigl(b(N)+\lambda\,D(N)\bigr),
$$

其中 $N$ 除以四余 $0$ 时 $\lambda=1$（[`rank_add_mul_le_dim_of_mod_zero`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingLinearGap.rank_add_mul_le_dim_of_mod_zero)），$N$ 为奇数时 $\lambda=\frac76$（[`rank_add_mul_le_dim_of_odd`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingLinearGap.rank_add_mul_le_dim_of_odd)），余 $2$ 时 $\lambda=\frac{49}{72}$（[`rank_add_mul_le_dim_of_mod_two`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingLinearGap.rank_add_mul_le_dim_of_mod_two)）；$\lambda=\frac{49}{72}$ 对每个 $N\ge1$ 都适用（[`rank_add_mul_le_dim`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingLinearGap.rank_add_mul_le_dim)）。这里只给出下界，不断言这些系数最佳。以 $2^{N-1}$ 为单位，上一段的增量 $4^{\lfloor N/2\rfloor+1}$ 在 $N$ 为偶数时恒为 $8$，为奇数时恒为 $4$；现在的增量没有上界，例如 $N=3\cdot2^p$、$p\ge2$ 时 $D(N)=2^p=\frac N3$。两个下界互不蕴含：$N=12$ 时前者大，$N=44$ 时后者大（手工推导）。

有一列窗口外的 $N$ 可以算出精确值。二元单纯形码有 $2^d-1$ 个因子，非空码字也有 $2^d-1$ 个，各含 $2^{d-1}$ 个因子；把每个因子重复 $u$ 次，仍给出非负读数。对整数 $d,u\ge1$ 与 $N=u(2^d-1)$，有一个非负读数带有到 $1+(2^d-1)4^{u2^{d-1}}$ 维空间的特征映射（[`exists_feature_dim_eq_repeated`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingRepeatedSimplex.exists_feature_dim_eq_repeated)）。取 $u=3$、$d=p\ge2$，即 $N=3\cdot2^p-3=9,21,45,\dots$，这个维数是

$$
1+(2^p-1)\,4^{3\cdot2^{p-1}}=1+2^{N-1}\bigl(b(N)+2^p\bigr),
$$

而对这些 $N$，非负读数的每个特征维数都不小于这个数（[`rank_add_two_pow_le_dim`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingTripleBound.rank_add_two_pow_le_dim)）。所以非负读数的最小特征维数恰为这个数，$N=9$ 时是 $12289$；合并这两条与核对等式是手工推导。

三个胞的最小秩 $49$ 低于三重张量读数的 $65$。但把第三个因子取成相同后，取到 $49$ 的读数给出 $k_1k_2$，秩 $25$，不是两个胞的最小者。所以在固定的 $N$ 上取极小秩，得不到一条对各个 $N$ 相容的规则。

其四，**对一切 $N$ 都适用的规则**。设对每个 $N$ 给定满足上述条件的读数 $f_N$，并且把任一个因子取成相同时，$f_N$ 都化为其余因子按原次序排成的 $f_{N-1}$。置换因子不变不必另设（[`comp_perm`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilies.IsConsistentFamily.comp_perm)）：把第 $a$ 个因子取成相同，$f_N$ 在不含 $a$ 的翻转集 $A$ 上的读数就是 $f_{N-1}$ 的相应翻转读数；对 $N$ 归纳，后者只依赖 $\lvert A\rvert$，而含全部因子的翻转集只有一个，所以 $f_N$ 的翻转读数只依赖翻转因子的个数（[`flip_eq_flipValue`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilies.flip_eq_flipValue)），读数又由它的翻转读数决定（[`eq_sum_flip`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReading.IsMarginalReading.eq_sum_flip)）。只对最后一个因子作此要求则推不出置换不变：取 $f_1=k_1$，$N\ge2$ 时取 $f_N=\frac{1+n_1n_2}{2}\prod_{a\ge3}k_a$，把最后一个因子取成相同时 $f_N$ 化为 $f_{N-1}$，但 $f_3$ 同时翻转前两个因子读 $1$，同时翻转第一与第三个因子读 $0$。缺的恰是置换不变：$f_N$ 是一族这样的规则，当且仅当每个 $f_N$ 都是满足条件的读数、都不因置换因子而变，并且把最后一个因子取成相同时 $f_N$ 化为 $f_{N-1}$（[`isConsistentFamily_iff_last`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilyCriteria.isConsistentFamily_iff_last)）。对每个因子都作此要求时，相应的分布可交换且彼此相容，由柯尔莫哥洛夫扩张定理给出一个无穷的可交换公平比特序列，它是独立同分布比特的混合（文献结果：E. Hewitt & L. J. Savage, *Trans. Amer. Math. Soc.* **80**, 470–501, 1955）。写成读数就是

$$
f_N=\int_{[-1,1]}\prod_{a=1}^{N}\bigl(k_a+q\,(1-k_a)\bigr)\,d\mu(q),\qquad \int q\,d\mu(q)=0,
$$

其中 $\mu$ 是 $[-1,1]$ 上的概率测度，由整族读数唯一确定（[`isConsistentFamily_iff_exists_measure`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilies.isConsistentFamily_iff_exists_measure)）。同时翻转 $m$ 个因子的读数是 $\mu$ 的 $m$ 阶矩（[`exchangeableReading_one_signFlip`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadings.exchangeableReading_one_signFlip)），$\varepsilon$ 是二阶矩；读数由它的翻转读数决定，所以 $f_N$ 只经由 $\mu$ 的 $0$ 至 $N$ 阶矩依赖于 $\mu$，并决定这些矩（[`exchangeableReading_eq_iff`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadings.exchangeableReading_eq_iff)）；$f_N$ 非负当且仅当 $\mu$ 的 $0$ 至 $N$ 阶矩都非负（[`exchangeableReading_nonneg_iff`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadings.exchangeableReading_nonneg_iff)），所以整族读数非负当且仅当各阶矩非负。整族规则决定 $\mu$ 的全部矩，多项式在 $[-1,1]$ 上的连续函数中一致稠密，$[-1,1]$ 上的有限测度因此由各阶矩决定（[`measure_eq_of_moments_eq`](lean:D5/S3/Analysis/HausdorffMomentInterval.measure_eq_of_moments_eq)），所以 $\mu$ 唯一；反过来，$[-1,1]$ 上的测度按上式给出这样一族规则，当且仅当它的总质量为一、均值为零（[`isConsistentFamily_exchangeableReading_iff`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilies.isConsistentFamily_exchangeableReading_iff)）。$q\equiv0$ 给出 $K_N$，$q=\pm1$ 各占一半给出 $\frac{1+\prod_a n_a}{2}$。反过来，$N\ge2$ 时，$f_N=K_N$ 当且仅当 $q=0$ 几乎处处成立（[`exchangeableReading_eq_productReading_iff`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingMembers.exchangeableReading_eq_productReading_iff)），$f_N=\frac{1+\prod_a n_a}{2}$ 当且仅当 $\mu$ 在开区间 $(-1,1)$ 内没有质量（[`exchangeableReading_eq_tensorReading_iff`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingMembers.exchangeableReading_eq_tensorReading_iff)）；均值为零时，后者就是 $q=\pm1$ 各占一半（手工推导）。$f_N$ 的权是 $c_S=\int\bigl(\frac{1+q}{2}\bigr)^{N-\lvert S\rvert}\bigl(\frac{1-q}{2}\bigr)^{\lvert S\rvert}d\mu(q)$（[`exchangeableReading_eq_mixture`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadings.exchangeableReading_eq_mixture)）。同一个读数的权也可以用 $\mu$ 的各阶矩写出（[`exchangeableReading_eq_mixture_momentWeight`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilies.exchangeableReading_eq_mixture_momentWeight)）；权由读数唯一确定（[`mixture_injective`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingClassification.mixture_injective)），所以两种写法给出同一个 $c_S$（这一步为手工推导）。只要 $\mu$ 在开区间 $(-1,1)$ 内有质量，所有 $c_S$ 都为正（[`integral_weight_pos`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingMembers.integral_weight_pos)、[`momentWeight_pos`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilyCriteria.momentWeight_pos)）；反过来，$S$ 既非空集也非全集时，单是这一个 $c_S>0$ 就迫使 $\mu$ 在 $(-1,1)$ 内有质量（[`momentWeight_pos_iff`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilyCriteria.momentWeight_pos_iff)，就矩的写法陈述）。有这样的质量时，秩为 $5^N$；否则秩为 $1+4^N$（[`exchangeableReading_least_feature_rank`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingMembers.exchangeableReading_least_feature_rank)）。因此这类规则的秩只取 $1+4^N$ 与 $5^N$ 两个值，$\varepsilon=1$ 时取前者，否则取后者（[`member_least_feature_rank`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilyMembers.member_least_feature_rank)），取到较小值的只有实张量读数。在这类规则中，极小秩与唯一零伴选出同一个读数，零继承选出 $K_N$。但 $N\ge3$ 时，这类规则的成员都取不到固定 $N$ 上非负读数的最小秩：有一个非负读数的秩恰为 $17+2\cdot4^{N-1}$，小于 $f_N$ 的每个特征维数（[`exists_marginalReading_rank_lt`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilyMembers.exists_marginalReading_rank_lt)）。支撑为 $\emptyset$、$\{2,\dots,N\}$、$\{1,\dots,N-1\}$、$\{1,N\}$ 且四个权都是 $\frac14$ 的读数就是一例，它的翻转读数只取 $0$ 与 $1$（手工推导）。$f_N$ 取到固定 $N$ 上非负读数的最小秩，当且仅当 $N=1$，或者 $N=2$ 且 $\varepsilon=1$（[`member_least_rank_iff`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilyMembers.member_least_rank_iff)），后一种情形的秩是 $17$。

两胞成员能否定出整族规则？二阶矩 $\varepsilon=\int q^2\,d\mu(q)$ 满足 $0\le\varepsilon\le1$（[`flipValue_two_bounds`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilyMembers.flipValue_two_bounds)）。$\varepsilon=0$ 迫使 $\mu=\delta_0$，整族是 $K_N$；$\varepsilon=1$ 迫使 $q^2=1$ 几乎处处成立，均值为零又迫使 $\pm1$ 各占一半，整族是实张量读数。$N\ge2$ 的成员决定二阶矩，所以对每个 $N\ge2$，$f_N=K_N$ 当且仅当 $\varepsilon=0$（[`member_eq_productReading_iff`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilyMembers.member_eq_productReading_iff)），$f_N$ 是实张量读数当且仅当 $\varepsilon=1$（[`member_eq_tensorReading_iff`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilyMembers.member_eq_tensorReading_iff)）。$0<\varepsilon<1$ 时，两胞成员定不出三个及更多胞的成员，只在读数非负的规则中比较也是如此。取 $\mu_1=(1-\varepsilon)\,\delta_0+\frac{\varepsilon}{2}(\delta_1+\delta_{-1})$ 与 $\mu_2=\frac{\varepsilon\,\delta_1+\delta_{-\varepsilon}}{1+\varepsilon}$：两者均值都为零，二阶矩都是 $\varepsilon$，各阶矩都非负，三阶矩分别是 $0$ 与 $\varepsilon(1-\varepsilon)$。$\mu_1$ 给出 $(1-\varepsilon)K_N+\varepsilon\,\frac{1+\prod_a n_a}{2}$，$\mu_2$ 给出下一段逐次使用两胞规则所得的规则；两族的两胞成员都是 $\kappa_\varepsilon$，而 $N\ge3$ 的成员决定三阶矩。因此，两胞成员决定 $N$ 胞成员，当且仅当 $N\le2$、$\varepsilon=0$ 或 $\varepsilon=1$；只与非负的规则比较时也是如此（[`tfae_determined_by_two`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingFamilyMembers.tfae_determined_by_two)）。

$0<\varepsilon<1$ 时，三个胞剩下的自由恰是一个数。记 $m_3$ 为同时翻转三个因子的读数，也就是 $\mu$ 的三阶矩；$f_3$ 由 $\varepsilon$ 与 $m_3$ 决定。对每个 $0\le\varepsilon\le1$，两胞翻转读数为 $\varepsilon$ 的全体规则使 $m_3$ 恰好取遍 $[-\varepsilon(1-\varepsilon),\,\varepsilon(1-\varepsilon)]$（[`flipValue_three_range`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingComposition.flipValue_three_range)），其中各成员读数都非负的规则恰好取遍 $[0,\,\varepsilon(1-\varepsilon)]$（[`flipValue_three_range_of_nonneg`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingComposition.flipValue_three_range_of_nonneg)）；$\mu_1$ 与 $\mu_2$ 给出后一区间的两端。

两胞规则逐次使用，恰在 $0\le\varepsilon\le1$ 时给出这类规则的一例（附引用的陈述由 Lean 内核验证，其余为手工推导）。把它写成读数值上的运算 $F_\varepsilon(a,b)=ab+\varepsilon(1-a)(1-b)$，依次折叠 $N$ 个单胞读数 $k_a$。对每个实数 $\varepsilon$，$F_\varepsilon$ 满足交换律与结合律，$F_\varepsilon(a,1)=a$，且 $g_\varepsilon(k)=k-\varepsilon(1-k)$ 满足 $g_\varepsilon(F_\varepsilon(a,b))=g_\varepsilon(a)\,g_\varepsilon(b)$，所以折叠结果 $\kappa^{(N)}_\varepsilon$ 与胞的次序无关（[`iteratedReading_comp_perm`](lean:D5/S3/Quantum/AURICOmega/Products/IteratedTwoCellReading.iteratedReading_comp_perm)）；$\varepsilon\ne-1$ 时它等于（[`iteratedReading_eq_div`](lean:D5/S3/Quantum/AURICOmega/Products/IteratedTwoCellReading.iteratedReading_eq_div)）

$$
\kappa^{(N)}_\varepsilon=\frac{\varepsilon+\prod_{a=1}^{N}\bigl(k_a-\varepsilon(1-k_a)\bigr)}{1+\varepsilon}.
$$

$\varepsilon=-1$ 时它是 $\sum_a k_a-(N-1)$。记 $t=\frac{1-\varepsilon}{2}$。对给定的 $N\ge2$，$\kappa^{(N)}_\varepsilon$ 是边缘一致的读数，当且仅当 $\varepsilon\le1$ 且 $t+t^2+\cdots+t^{N-1}\le1$（[`isMarginalReading_iteratedReading_iff`](lean:D5/S3/Quantum/AURICOmega/Products/IteratedTwoCellReading.isMarginalReading_iteratedReading_iff)）：展开后空集的权重是 $c_\emptyset=\frac{1-t-t^2-\cdots-t^{N-1}}{2}$（[`iteratedReading_eq_mixture`](lean:D5/S3/Quantum/AURICOmega/Products/IteratedTwoCellReading.iteratedReading_eq_mixture)），$\varepsilon>1$ 或 $\varepsilon<-1$ 时另有非空集的权重为负。$N=2$ 时条件是 $-1\le\varepsilon\le1$，$N=3$ 时是 $2-\sqrt5\le\varepsilon\le1$；对每个 $N$ 都成立，当且仅当 $0\le\varepsilon\le1$（[`forall_isMarginalReading_iteratedReading_iff`](lean:D5/S3/Quantum/AURICOmega/Products/IteratedTwoCellReading.forall_isMarginalReading_iteratedReading_iff)）。此时它就是在 $f_N$ 的积分式中取 $\mu=\frac{\varepsilon\,\delta_1+\delta_{-\varepsilon}}{1+\varepsilon}$ 所得的规则（[`exchangeableReading_twoPointLaw`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingMembers.exchangeableReading_twoPointLaw)）：这个两点测度的均值为零，二阶矩为 $\varepsilon$；$q=1$ 时被积乘积为 $1$，$q=-\varepsilon$ 时为 $\prod_a\bigl(k_a-\varepsilon(1-k_a)\bigr)$。$\varepsilon=0$ 给出 $K_N$，$\varepsilon=1$ 给出实张量读数。

**怎样的规则能逐块组合？（附引用的陈述由 Lean 内核验证，其余为手工推导。）** 逐次使用两胞规则，有一个好处：把胞分成两块，各块先读出一个数，总读数只由这两个数算出，不必再看块内的胞。在对一切 $N$ 都适用的规则中，只有它做得到。精确地说，对任一族这样的规则 $f_N$，以下五条等价（[`tfae_compositional`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingComposition.tfae_compositional)）：两个胞换成两胞读数相同的另两个胞，不论旁边还有多少个胞，总读数都不变；有一个二元实函数 $F$，对任意胞数 $N_1,N_2$ 与任意构型都有

$$
f_{N_1+N_2}\bigl((x,x'),(y,y')\bigr)=F\bigl(f_{N_1}(x,y),\,f_{N_2}(x',y')\bigr);
$$

对每个 $N$ 都有 $f_N=\kappa^{(N)}_\varepsilon$；对每个 $N$，$f_N$ 是在积分式中取 $\mu=\frac{\varepsilon\,\delta_1+\delta_{-\varepsilon}}{1+\varepsilon}$ 所得的读数；$m_3=\varepsilon(1-\varepsilon)$，即 $m_3$ 取到上述区间的上端。这里 $\varepsilon$ 是这族规则自己的两胞翻转读数。对 $F$ 不预设连续、交换或结合，它在 $[0,1]^2$ 上却必定是 $F_\varepsilon(a,b)=ab+\varepsilon(1-a)(1-b)$（[`operation_eq_twoCellRule`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingComposition.operation_eq_twoCellRule)）。这时各读数都落在 $[0,1]$ 中，$F$ 在此外的取值用不到（手工推导）。

理由有两步。先看替换为何迫使 $m_3=\varepsilon(1-\varepsilon)$：两个胞都翻转时读 $\varepsilon$；一个胞单独读 $\varepsilon$、另一个取成相同时，也读 $\varepsilon$。两种情形各添一个翻转的胞，前者读 $m_3$，后者去掉取成相同的胞，读 $F_\varepsilon(\varepsilon,0)=\varepsilon(1-\varepsilon)$，可替换便要求二者相等。再看上端为何只属于一族规则：$\int(1-q)(q+\varepsilon)^2\,d\mu(q)=\varepsilon(1-\varepsilon)-m_3$，被积函数在 $[-1,1]$ 上非负，所以 $m_3\le\varepsilon(1-\varepsilon)$（[`flipValue_three_le`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingComposition.flipValue_three_le)）；把 $q$ 换成 $-q$ 得下界 $-\varepsilon(1-\varepsilon)$（[`neg_le_flipValue_three`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingComposition.neg_le_flipValue_three)）。上端取等时 $\mu$ 只能落在 $1$ 与 $-\varepsilon$ 两点，均值为零又定出两点的权重，所以 $m_3=\varepsilon(1-\varepsilon)$ 当且仅当整族就是 $\kappa^{(N)}_\varepsilon$（[`flipValue_three_eq_iff`](lean:D5/S3/Quantum/AURICOmega/Products/ExchangeableReadingComposition.flipValue_three_eq_iff)）。

因此，能逐块组合的规则恰是 $0\le\varepsilon\le1$ 的一族 $\kappa^{(N)}_\varepsilon$，剩下的自由只有 $\varepsilon$ 一个数（由上面各条合并，手工推导）。读数相乘是其中 $\varepsilon=0$ 的一例；其余情形先把每个读数 $k$ 换成 $g_\varepsilon(k)$，组合就又成为相乘。前面的 $\mu_1$ 则说明这条要求并不空洞：$0<\varepsilon<1$ 时它的 $m_3=0<\varepsilon(1-\varepsilon)$，所以它的规则 $(1-\varepsilon)K_N+\varepsilon\,\frac{1+\prod_a n_a}{2}$ 虽有同样的两胞成员 $\kappa_\varepsilon$，却不能由块读数算出总读数（手工推导）。

**后果与边界（模型与手工推导；附引用的陈述由 Lean 内核验证）。** 第一，[@rem-ch39-two-rotor-energy-scale] 的能级依赖组合规则。$\varepsilon=1$ 时载体是 $\mathrm{SO}(4)$，其上的标量波函数是 $S^3\times S^3$ 上在 $(x_1,x_2)\mapsto(-x_1,-x_2)$ 下不变的函数，只含 $\ell+m$ 为偶数的模式。沿用那里的 $H=a(-\Delta_1)+b(-\Delta_2)$ 与 $0<a\le b$，最低正能值由 $3a$ 变为 $\min(8a,\,3a+3b)$，候选来自 $(2,0)$ 与 $(1,1)$，只激发一个因子的 $(1,0)$ 不出现。对 $N$ 个因子取 $H=\sum_i a_i(-\Delta_i)$、$a_i>0$，并设并点由一群符号翻转给出（能级与模式的对应为手工推导）：次数为 $\ell$ 的球谐函数在 $x\mapsto-x$ 下乘以 $(-1)^\ell$，所以留下的恰是奇次因子集 $V$ 与每个翻转集都交于偶数个因子的模式。最低正能值因此是 $8\min_i a_i$ 与各个这样的非空 $V$ 所给 $3\sum_{i\in V}a_i$ 中的最小者，其中至少含三个因子的 $V$ 给出的值不小于 $9\min_i a_i$，不起作用。取到最低值的模式，在前一类候选中恰是 $a_i$ 最小的某个因子次数为 $2$、其余为零，在后一类中恰是取到最低值的 $V$ 上各因子次数为 $1$、其余为零。由奇偶条件求最低值及其模式的这一步见 [`glued_first_level`](lean:D5/S3/Quantum/Rotors/GluedRotorFirstLevel.glued_first_level)，它对任意指定的一族奇次因子集都有相应的结论。实张量读数的非空 $V$ 只有全集：$N=2$ 时回到上式，在 $b=\frac{5a}{3}$ 处两类候选合并，重数为 $9+16=25$；$N\ge3$ 时不论各 $a_i$ 如何，最低正能值都是 $8\min_i a_i$，只来自单个因子的二次激发。第二，实张量读数 $\frac{1+\prod_a n_a}{2}$ 是把单胞读数公式用于实多线性构型 $x_1\otimes\cdots\otimes x_N$ 所得的读数。对双侧迁移不变且边缘一致的 $\kappa$，$2\kappa-1$ 的有限格拉姆型都非负，当且仅当 $\kappa$ 是实张量读数（[`tfae_tensorReading`](lean:D5/S3/Quantum/AURICOmega/Products/TensorReadingCharacterization.tfae_tensorReading)）。若这样的 $\kappa$ 写成 $\frac{1+\langle\Phi(x),\Phi(y)\rangle}{2}$，其中 $\Phi$ 取值于某个实内积空间，这个格拉姆条件自动成立，于是 $\langle\Phi(x),\Phi(y)\rangle=\prod_a n_a$。内积相同又给出 $\Phi(x)=T(x_1\otimes\cdots\otimes x_N)$，其中 $T$ 是从全体 $x_1\otimes\cdots\otimes x_N$ 的线性张成到 $\Phi$ 的像的线性张成的满线性等距（手工推导）。因此在本评注的条件下，读数能写成这个形式与唯一零伴等价，[@rem-ch39-axiom-omega-one-clock-for-composites] 输入 (1) 中的保范与实多线性由这个形式推出；环面等变与时钟读出仍是那里的输入。第三，零继承、唯一零伴与极小秩是三条不同的模型条件。能逐块组合是对整族规则的又一条模型条件，它把规则限定为 $\kappa^{(N)}_\varepsilon$，但不定出 $\varepsilon$。这里只列出各条件选出的读数，不判定物理系统适用哪一条，也不涉及类空分离的两个胞之间的关联。本评注中没有引用声明的数学陈述都是手工推导或已标明的文献结果。
:::

第 5 款只给出单射，原因在于结构可以只占单位四元数的一部分：有理单位四元数组成的可数子群满足第 5 款的全部假设，却不可能与 $\mathrm{Sp}(1)$ 一一对应（具体反例为手工推导；一般可数稠密未完备子群的存在性已由 [`exists_subgroupModel_not_readingComplete`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.exists_subgroupModel_not_readingComplete) 内核验证），不过所占的部分总在 $\mathrm{Sp}(1)$ 中稠密（[`denseRange_iff`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.denseRange_iff)，见 §39.1.2）。补上读数完备，单射就成为双射：

::: {.theorem #thm-ch39-axiom-omega-complete-rank-five-isomorphism title="读数完备的秩五三元比较结构同构于单位四元数" lean="D5/S3/Quantum/AURICOmega/UnitQuaternionClosedSubgroup.eq_top_of_isClosed_of_chainConnected,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv"}
沿用 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 的记号，并对 $p, q \in \mathrm{Sp}(1)$ 记 $\kappa_{\mathbb{H}}(p, q) := \frac{1 + \langle p, q\rangle}{2}$。

1. 设 $H$ 是 $\mathrm{Sp}(1)$ 的子群，在 $\mathrm{Sp}(1)$（取 $\mathbb{H}$ 的子空间拓扑）中是闭集；存在 $x, y \in H$ 使 $xy \neq yx$；且对每个 $\varepsilon > 0$ 与任意 $x, y \in H$，存在 $H$ 中的有限序列 $x = h_0, h_1, \dots, h_k = y$（$k \ge 0$），使 $\kappa_{\mathbb{H}}(h_{i-1}, h_i) > 1 - \varepsilon$ 对 $1 \le i \le k$ 成立。则 $H = \mathrm{Sp}(1)$。
2. 设三元比较结构 $(M, [-, -, -], \kappa)$（[@def-ch39-ternary-comparison-structure]）非交换、链连通、触零、读数完备，且读数可由某个 $\varphi : M \to \mathbb{R}^5$ 实现。则对任意 $o \in M$，存在双射 $u : M \to \mathrm{Sp}(1)$，使 $u(o) = 1$，对一切 $x, y, z \in M$ 有 $u([x, y, z]) = u(x)\,u(y)^{-1}\,u(z)$，且对一切 $x, y \in M$ 有 $\kappa(x, y) = \kappa_{\mathbb{H}}(u(x), u(y))$。
:::

::: proof
第 1 款：链连通在 $1$ 附近提供任意近的非平凡极形式元素，借单位纯虚球面紧性与闭性收出一条单参数圆周；非交换性在链中给出不与该轴交换的共轭元，反复共轭张满全体纯虚轴，故 $H = \mathrm{Sp}(1)$。第 2 款：把 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 5 款的单射左乘 $u(o)^{-1}$ 归一，其像 $H$ 为非交换链连通子群；由 $\kappa_{\mathbb{H}}(p, q) = 1 - \frac{\lVert p - q\rVert^2}{4}$（[`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq)）与读数完备得 $H$ 闭，从而由第 1 款得满射。完整证明由 Lean 内核检查。
:::

秩路线到此不经过李代数。流形表述下的经典路线（§39.1.3 第一步）则要用 $\operatorname{Ad}$ 不变正定内积淘汰低维非交换李代数，其中纯代数的一步由下面这条定理内核检查；它只服务于经典路线，秩路线不需要它。

::: {.theorem #thm-ch39-axiom-omega-invariant-form-low-dimension title="带不变型的低维李代数" lean="D5/S3/Quantum/Algebra/InvariantMetric/LowDimensionInvariantMetric.isLieAbelian_of_finrank_le_two,D5/S3/Quantum/Algebra/InvariantMetric/LowDimensionInvariantMetric.exists_basis_bracket_eq_smul_cross"}
设 $L$ 为域 $K$ 上的李代数，$\Phi : L \times L \to K$ 为双线性型（不假设对称）。称 $\Phi$ **不变**，若对一切 $x, y, z \in L$ 有 $\Phi([x, y], z) = -\Phi(y, [x, z])$；称 $\Phi$ **左可分**，若对 $x \in L$，由 $\Phi(x, y) = 0$ 对一切 $y \in L$ 成立可推出 $x = 0$。对 $L$ 的一组基 $b_0, b_1, b_2$ 与 $v \in L$，记 $v_b \in K^3$ 为 $v$ 在这组基下的坐标。

1. （[`isLieAbelian_of_finrank_le_two`](lean:D5/S3/Quantum/Algebra/InvariantMetric/LowDimensionInvariantMetric.isLieAbelian_of_finrank_le_two)）若 $L$ 有限维，$\dim_K L \le 2$，且 $\Phi$ 不变、左可分，则 $L$ 交换：对一切 $x, y \in L$ 有 $[x, y] = 0$。
2. （[`exists_basis_bracket_eq_smul_cross`](lean:D5/S3/Quantum/Algebra/InvariantMetric/LowDimensionInvariantMetric.exists_basis_bracket_eq_smul_cross)）设 $K = \mathbb{R}$，$\dim_{\mathbb{R}} L = 3$，$L$ 不交换，$\Phi$ 不变，且对一切 $x \in L$，$x \neq 0$，有 $\Phi(x, x) > 0$。则存在 $L$ 的基 $b_0, b_1, b_2$ 与实数 $c > 0$，使对一切 $i, j \in \{0, 1, 2\}$ 有 $\Phi(b_i, b_j) = \delta_{ij}$，且对一切 $x, y \in L$ 有 $[x, y]_b = c\,(x_b \times y_b)$，其中 $\times$ 为 $\mathbb{R}^3$ 上的叉积。
:::

::: proof
不变性使 $[x, y]$ 在 $\Phi$ 的两槽上均与 $x, y$ 正交。第 1 款：若有 $[x, y] \neq 0$，则 $x, y$ 线性无关并张成维数至多二的 $L$，迫使 $\Phi([x, y], \cdot) \equiv 0$，违背左可分。第 2 款：取 $[x, y] \neq 0$，由不变性与正定性得 $x, [x, y], [x, [x, y]]$ 两两正交且非零，归一化成基后由不变性锁定循环括号常数为同一 $c > 0$。完整证明由 Lean 内核检查。
:::

§39.1.3 第二步保留的彼得—魏尔选核是经典解释，其中有两处可以交给内核：特征标核的秩如何计数，以及紧群是否有足够多的有限维酉表示。下面两条定理只服务于这一经典解释，秩路线不需要它们。

::: {.theorem #thm-ch39-axiom-omega-character-kernel-rank title="特征标核的秩" lean="D5/S3/FiniteGroups/GroupAlgebra/CharacterKernelRank.finrank_span_sum_character_kernel"}
设 $k$ 为代数闭域，$G$ 为群（不假设有限，也不带拓扑），$\iota$ 为有限指标集。对每个 $i \in \iota$，设 $W_i$ 为有限维 $k$-线性空间，$\rho_i$ 为 $G$ 在 $W_i$ 上的表示（群同态 $G \to \mathrm{GL}(W_i)$），其特征标为 $\chi_i(g) := \operatorname{tr}\rho_i(g)$；设 $c_i \in k$。假设：

1. 每个 $\rho_i$ 不可约：$W_i \neq 0$，且 $W_i$ 中在一切 $\rho_i(g)$ 下不变的子空间只有 $0$ 与 $W_i$；
2. 两两不等价：对 $i \neq j$，不存在线性同构 $\varphi : W_i \to W_j$ 使 $\varphi \circ \rho_i(g) = \rho_j(g) \circ \varphi$ 对一切 $g \in G$ 成立；
3. 对一切 $i \in \iota$，$c_i \neq 0$。

则函数族 $\{\, x \mapsto \sum_{i \in \iota} c_i\,\chi_i(x y^{-1}) \;:\; y \in G \,\}$ 在 $G$ 上全体 $k$ 值函数构成的空间中张成的 $k$-子空间，维数等于 $\sum_{i \in \iota} (\dim_k W_i)^2$。
:::

::: proof
由舒尔引理与雅各布森稠密定理（多表示伯恩赛德定理），群元算子族 $\{(\rho_i(g))_i\}$ 张成 $\prod_i \operatorname{End}_k(W_i)$；线性映射 $\Phi(A)(x) := \sum_i c_i \operatorname{tr}(\rho_i(x) A_i)$ 借加权迹配对非退化而单射，像空间恰为核截面张成空间，故其维数为 $\sum_i (\dim_k W_i)^2$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ch39-axiom-omega-compact-group-unitary-kernel title="紧群的有限维酉表示的核可任意小" lean="D5/S3/Quantum/Analysis/CompactGroups/UnitaryRepresentationKernel.exists_unitaryRep_ker_subset,D5/S3/Quantum/Analysis/CompactGroups/ContinuousKernelCompact.exists_isCompactOperator_kernel"}
1. （[`exists_isCompactOperator_kernel`](lean:D5/S3/Quantum/Analysis/CompactGroups/ContinuousKernelCompact.exists_isCompactOperator_kernel)）设 $X$、$Y$ 为紧拓扑空间，$Y$ 上的可测结构包含全部开集，$\mu$ 为 $Y$ 上的有限测度；设标量域 $\mathbb{K}$ 为 $\mathbb{R}$ 或 $\mathbb{C}$，$p \in [1, \infty]$，$K : X \times Y \to \mathbb{K}$ 连续。记 $C(X)$ 为 $X$ 上 $\mathbb{K}$ 值连续函数的空间，取上确界范数。则存在连续线性映射 $T : L^p(\mu) \to C(X)$，它是紧算子（$0$ 的某个邻域的像含于一个紧集），且对一切 $f \in L^p(\mu)$ 与 $x \in X$ 有 $(Tf)(x) = \int_Y K(x, y)\,f(y)\,d\mu(y)$。
2. （[`exists_unitaryRep_ker_subset`](lean:D5/S3/Quantum/Analysis/CompactGroups/UnitaryRepresentationKernel.exists_unitaryRep_ker_subset)）设 $G$ 为紧拓扑群（不假设任何分离公理），$U \subseteq G$ 为单位元的邻域。则存在自然数 $n$ 与连续群同态 $\rho : G \to \mathrm{U}(n)$（$\mathrm{U}(n)$ 为 $n \times n$ 复酉矩阵群），使对一切 $g \in G$，由 $\rho(g) = I_n$ 可推出 $g \in U$。
:::

::: proof
第 1 款由紧空间上连续核的一致有界与等度连续性配阿尔泽拉—阿斯科利定理得证。第 2 款对哈尔测度与左正则表示取支撑在小邻域 $V$ 内的连续卷积核 $\varphi$，由第 1 款构造与平移交换的紧自伴算子 $S = T T^\dagger$；对其非零特征值的有限维平移不变特征空间应用谱定理与 $U^\circ$ 补集的紧覆盖，有限和 $W$ 上诱导的矩阵表示即满足 $\ker\rho \subseteq U$（此为彼得—魏尔分离形式，不含完备分解）。完整证明由 Lean 内核检查。
:::

[@rem-ch39-axiom-omega-round-trip-closing-law] 中往返律的证明要点——倍角式沿单参数子群解出余弦、所有单参数子群走过同一长度后闭合、交换子代数至多一维、李代数的维数——在线性群的设定下由下面这条定理内核检查。它只服务于往返律这条闭合律，秩路线不需要它。

::: {.theorem #thm-ch39-axiom-omega-duplication-infinitesimal-classification title="倍角律的无穷小分类" lean="D5/S3/Quantum/Algebra/Comparison/RoundTripPeriodMetric.comparison_classification_of_continuous_rays"}
设 $A$ 为有限维（因而完备的）实赋范代数，以换位子 $[X, Y] := XY - YX$ 为李括号；$L \subseteq A$ 为对换位子封闭的实线性子空间，取 $A$ 的范数；$G$ 为 $A$ 的可逆元群的子群；$\exp X := \sum_{n \ge 0} X^n/n!$。设 $\varphi : G \to \mathbb{R}$，并假设：

1. 对一切 $X \in L$，$\exp X \in G$；对一切 $g \in G$ 与 $X \in L$，$g X g^{-1} \in L$；
2. 对一切 $g \in G$，$0 \le \varphi(g) \le 1$，且 $\varphi(g) = 1 \iff g = 1$；
3. 倍角律：对一切 $g \in G$，$\varphi(g^2) = \bigl(2\varphi(g) - 1\bigr)^2$；
4. 共轭不变：对一切 $g, k \in G$，$\varphi(k g k^{-1}) = \varphi(g)$；
5. 沿射线连续：对一切 $X \in L$，函数 $t \mapsto \varphi(\exp tX)$ 在 $\mathbb{R}$ 上连续。

则存在 $L$ 上的对称实双线性型 $h$，使：

1. 对一切 $X \in L$，$h(X, X) \ge 0$，且由 $h(X, X) = 0$ 可推出 $X = 0$；
2. 对一切 $t \in \mathbb{R}$ 与 $X \in L$，$\varphi(\exp tX) = \cos^2\bigl(t\sqrt{h(X, X)/2}\bigr)$；
3. 对一切 $t \in \mathbb{R}$ 与 $X \in L$，$\exp tX = 1$ 当且仅当存在整数 $n$ 使 $t\sqrt{h(X, X)/2} = n\pi$；
4. 若 $X, Y \in L$ 且 $[X, Y] = 0$，则 $X = 0$，或存在实数 $c$ 使 $Y = cX$；
5. 对一切 $C, X, Y \in L$，$h([C, X], Y) + h(X, [C, Y]) = 0$；
6. $\dim_{\mathbb{R}} L \in \{0, 1, 3\}$；
7. 若 $\dim_{\mathbb{R}} L = 3$，则存在 $L$ 的基 $b_0, b_1, b_2$ 与实数 $\mu > 0$，使对一切 $i, j$ 有 $h(b_i, b_j) = \delta_{ij}$，且 $[b_0, b_1] = \mu\,b_2$，$[b_1, b_2] = \mu\,b_0$，$[b_2, b_0] = \mu\,b_1$；
8. 对一切非零 $X \in L$，存在 $T > 0$，使对一切 $t \in \mathbb{R}$，$\exp tX = 1$ 当且仅当存在整数 $k$ 使 $t = kT$，且 $h(X, X) = 2\pi^2/T^2$。
:::

::: proof
沿单参数射线解倍角方程 $p(2t) = 2p(t)^2 - 1$ 配指数映射局部单射性，得出非平凡离散周期格 $T\mathbb{Z}$ 与余弦律 $p(t) = \cos(2\pi t/T)$；经左正则表示迹型 $B(X, Y) := -\operatorname{Re}\operatorname{tr}(\rho(X)\rho(Y))$ 的特征多项式局部常值性统一周期并构造正定双线性型 $h$（第 1–3、8 款）；共轭不变性求导给出 $\operatorname{ad}$ 不变性（第 5 款）；交换子空间上的等腰三角形周期论证排除二维交换子代数（第 4 款）；最后由 $\operatorname{ad}_a$ 反对称配中心化子为一维直线锁死 $\dim L \in \{0, 1, 3\}$ 与三维叉积基（第 6、7 款）。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ch39-axiom-omega-ternary-closure-anchors title="观测划分商核、单位格拉姆全同、秩一玻恩权重、正算子格拉姆实现、三锚行列式与正定判据、自旋因子三维叉乘分类、拉格朗日—格拉姆恒等式、平衡叉乘反自伴及球面闭链与单纯二上链正合定理" lean="D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel,D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization,D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight,D5/S3/QuantumBounds/GramRealizability.gram_realizability,D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula,D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff,D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences,D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity,D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum,D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact,D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness"}
在所钉冻结声明集中，以下十一项共同支撑 $\mathrm{AXIOM}\text{-}\Omega$ 外延商化、格拉姆保正度规、三维叉乘定向分类与无边界闭合场的数学定理同时成立：

1. **读出划分拓扑不可分核与单位内积纯态全同判据**（[`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel)、[`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization)）：观测拓扑不可分关系精确等于读出相等核，且单位范数态矢满足 $\langle u, v\rangle = 1 \iff u = v$；
2. **秩一玻恩模平方权重、正连续线性算子格拉姆实现与三锚实格拉姆行列式正定判据**（[`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight)、[`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability)、[`three_anchor_gram_det_formula`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula)、[`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)）：纯态秩一记录读出权重恒等于 $\lvert\langle\phi, \psi\rangle\rvert^2$ 且未读态等于条件态加权和；完备复内积空间上连续线性算子满足 $0 \le Q \iff \exists O,\; Q = O^\dagger O$（使 $\langle Qx, y\rangle = \langle Ox, Oy\rangle$），且实内积空间三向量格拉姆行列式满足 $\det G(u,v,w) = \lVert u\rVert^2\lVert v\rVert^2\lVert w\rVert^2 + 2\langle u,v\rangle\langle u,w\rangle\langle v,w\rangle - \lVert u\rVert^2\langle v,w\rangle^2 - \lVert v\rVert^2\langle u,w\rangle^2 - \lVert w\rVert^2\langle u,v\rangle^2$（单位向量特化为 $1 + 2abc - (a^2 + b^2 + c^2)$），严格大于零当且仅当 $u, v, w$ 在 $\mathbb{R}$ 上线性无关；
3. **四维自旋因子三维有向叉乘分类、有限指标集拉格朗日—格拉姆恒等式与平衡幺正和交叉积反自伴律**（[`complete_consequences`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences)、[`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity)、[`crossProduct_is_skewAdjoint_of_balanced_sum`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum)）：自旋因子上满足二点格拉姆半正定公理 P2 与相位平衡公理 PB（见 [@thm-appf-spin-factor-classification]，不预设双线性）的二元积存在定向 $\varepsilon \in \{+1, -1\}$ 分类为三维带符号叉乘 $\operatorname{crossD}(\varepsilon, a, b)$ 及泡利矩阵接口，有限指标集实向量满足拉格朗日—格拉姆二阶余子式恒等式，且若幺正矩阵 $S = A + B$（$S S^\dagger = I$）满足平衡条件 $A A^\dagger = B B^\dagger = \frac{1}{2}I$，则交叉积严格反自伴 $(A B^\dagger)^\dagger = -A B^\dagger$；
4. **球面旋转系统面—边边界闭链正合与全有限单纯形二上链缺陷修复及正合判据**（[`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact)、[`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness)）：在有向边集非空的有限连通简单图 $G$ 的球面旋转系统（$V - E + F = 2$）上，$\mathbb{Z}_2$ 面边界在每条边上等于两侧相邻面标号之和，其核恰为常值面标号，且其**值域（像空间）精确等于图的简单闭链空间**；在任意非空有限顶点集 $V$（全组合单纯形）与加法交换群 $A$ 上，任意二上链 $F : V \to V \to V \to A$ 满足锚点面误差总和等于四面体缺陷计数、平均锚点界与 $4\lvert V\rvert$ 边势修复界，且在全体四元组 $(r,i,j,k) \in V^4$ 上四面体上边缘缺陷恒零当且仅当其为一上链外差分。
:::

::: proof
第 1 款由诱导拓扑邻域交集与 $\lVert u - v\rVert^2 = 2 - 2\operatorname{Re}\langle u, v\rangle$ 得证（见[附录 E §E.2](appendix-e-s02-logic-and-quotients.md#sec-appe-logic)）。第 2 款由正算子平方根 $O = Q^{1/2}$ 与 $3\times 3$ 实格拉姆行列式展开得证（见[第 25 章](ch29-timeless-causality-and-gram-space.md)）。第 3 款前两项同 [@thm-ch39-nonlinear-ternion-representations-and-torsor] 第 1–2 款，第三项由展开 $S S^\dagger = I$ 消去对角块即得。第 4 款的面边界圈正合见 [@thm-ch30-face-cycle-exact]，全单纯形二上链正合见 [@thm-ch39-af-gut-arc-field-unification] 与 [@thm-ch39-ternion-field-composition-and-hilbert-reprojection] 的相应条款。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch39-axiom-omega-prufer-cartan-bochner-literature title="普吕弗—贝尔—瑟坦三元流群、蒙哥马利—齐平定理、嘉当—米尔诺双不变度规分类与彼得—魏尔正定核文献及附录 E 对齐说明"}
**文献归属与形式认识论层级说明。**

1. **三元流群极小三公理系与希尔伯特第五问题光滑化**：无单位元三元流群由 H. Prüfer（1924）与 R. Baer（1929）创立，本节法则 (I) 采用的无反序外结合三等式极小公理系由 J. Certaine（*Bull. Amer. Math. Soc.* **49**, 869–877, 1943）证明与群结构在选定任意基点后一一等价（其基点群还原现已由 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 1 款内核检查）；局部欧氏拓扑群无需光滑性预设即唯一具有实解析李群结构的定理由 D. Montgomery & L. Zippin（*Topological Transformation Groups*, Interscience, 1955）证出，只在流形表述下的经典路线中使用；
2. **双不变正定度规李群分类与正定球面核**：紧致单李群的几何与闭的嘉当三形式 $\eta$ 见 É. Cartan（*Ann. Mat. Pura Appl.* **4**, 209–256, 1927，DOI [10.1007/BF02409989](https://doi.org/10.1007/BF02409989)）与 J. Milnor（*Adv. Math.* **21**, 293–329, 1976，Lemma 7.5 证明具 $\operatorname{Ad}$-不变正定内积的李代数必正交分解为交换中心与紧单李代数直和，直接排除 $H_3(\mathbb{R})$ 与 $\mathfrak{sl}(2, \mathbb{R})$），其中本章用到的维数至多三的情形已由 [@thm-ch39-axiom-omega-invariant-form-low-dimension] 内核检查，一般维数的分解仍是文献结果；紧群正定类函数的不可约特征标展开见 F. Peter & H. Weyl（*Math. Ann.* **97**, 737–755, 1927）与 I. J. Schoenberg（*Duke Math. J.* **9**, 96–108, 1942），其中分离形式与特征标核的秩计数已由 [@thm-ch39-axiom-omega-compact-group-unitary-kernel]、[@thm-ch39-axiom-omega-character-kernel-rank] 内核检查，完备性（矩阵系数在 $C(G, \mathbb{C})$ 中稠密）由 [`dense_span_unitary_coefficients`](lean:D5/S3/Quantum/Analysis/CompactGroups/MatrixCoefficientDensity.dense_span_unitary_coefficients) 内核检查，舒尔正交关系（不可约连续表示的矩阵系数，有限左不变测度）由 [`integral_dual_mul_dual_inv_eq_zero`](lean:D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_eq_zero)、[`integral_dual_mul_dual_inv_self`](lean:D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_self) 内核检查，截面张成有限维时正定类函数的特征标展开（对任意群，不需要拓扑或紧性）由 [`exists_sum_character_of_finiteDimensional`](lean:D5/S3/FiniteGroups/GroupAlgebra/PositiveDefiniteClassFunction.exists_sum_character_of_finiteDimensional) 内核检查，无穷多个系数非零的展开与博赫纳—勋伯格定理仍是文献结果。这些分类与展开只服务于流形表述下的经典路线；母公理下的极小特征秩 $5$ 与同构由 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 3–5 款与 [@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款内核检查；
3. **与[附录 E](appendix-e.md) 三层比较签名的严密衔接**：$\mathrm{AXIOM}\text{-}\Omega$ 以经 `H1` 外延商化的集合为载体，以链连通表达载体连通，以读数完备表达 `H3` 柯西完备化（取弦距 $d_\kappa$，见 [@rem-ch39-axiom-omega-formalization-bridge] 第 4 条），不预设流形、拓扑或可微性；并在法则 (II) 中纳入 $\kappa(x, y) = 1 \iff x = y$、触零下确界 $\inf\kappa = 0$（同构所得 $S^3(1)$ 的紧致性保证最小值必被取到，母核 $\kappa_{S^3} = \cos^2\frac{d_{S^3}}{2}$ 将该唯一零点精确锁定在对跖点 $d_{S^3} = \pi$）与任意阶 $\mathbf{G}_n \succeq 0$（`H2`），从而在无原点载体上内建了附录 E 的 **Layer 1 正定几何刚性**（合法越过 [@ex-appe-layer0-countermodels] 的四个第 0 层有限反例），而跨节点多场耦合、连续统路径积分测度与超限基数边界仍严格遵守附录 E 的 `T1–T4` 与 `H4–H9` 台账。
:::

::: {.remark #rem-ch39-axiom-omega-formalization-bridge title="母公理与流形表述的对应"}
**对应与分层。** §39.1.2 的母公理与 [@def-ch39-axiom-omega-ternary-comparison-closure] 的各条款，逐条就是 [@def-ch39-ternary-comparison-structure] 的公理与谓词，二者之间只有两处换写：法则 (II) 的 $\mathbf{G}_n \succeq 0$ 即格拉姆二次型非负（实对称矩阵半正定当且仅当其二次型非负，$n = 0$ 的情形平凡）；因 $\kappa \ge 0$，$\inf\kappa = 0$ 即触零。以下逐条说明本节先前的流形表述（§39.1.2 末）与母公理的关系，以及每一步的地位。

1. **两种表述共有的条款（直接对应）。** 法则 (I) 的三条恒等式，法则 (II) 的对称、外延分离 $\kappa(x, y) = 1 \iff x = y$（即 `H1` 外延商化的结果）、读数非负、双侧迁移不变、格拉姆半正定与触零，以及法则 (III) 的次序敏感 $\exists\, x, y, z,\; [x, y, z] \neq [z, y, x]$，在两种表述中相同。流形表述把读数写成取值于 $[0, 1]$；上界不必单列，对两点 $x, y$ 取系数 $(1, -1)$，格拉姆二次型给出 $2 - 2\kappa(x, y) \ge 0$。
2. **特征秩与 $\operatorname{rank}\mathcal{H}_\kappa$ 相当（手工推导与内核验证结合）。** 流形表述的 $\operatorname{rank}\mathcal{H}_\kappa = \dim_{\mathbb{R}}\mathcal{H}_\kappa$ 等于有限格拉姆矩阵秩的上确界，因为 $\mathcal{H}_\kappa$ 由核函数 $\kappa(x, \cdot)$ 张成并完备化、核函数之间的内积就是读数（手工推导）；配合 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 2 款的内核结果，$\operatorname{rank}\mathcal{H}_\kappa \le r$ 当且仅当读数可在 $\mathbb{R}^r$ 中实现，所以 $\operatorname{rank}\mathcal{H}_\kappa$ 就是特征秩，二者同时为有限或同时为 $\infty$。
3. **载体连通、每个 $\kappa(x, \cdot)$ 在 $x$ 处连续 $\Rightarrow$ 链连通（内核验证）。** 固定 $\varepsilon > 0$ 与 $x \in \mathcal{M}$，令 $A$ 为从 $x$ 出发、经相邻读数都大于 $1 - \varepsilon$ 的有限链能到达的点集。若 $a \in A$，由 $\kappa(a, \cdot)$ 在 $a$ 处连续与 $\kappa(a, a) = 1$，$a$ 的某个邻域里的点都能再走一步到达，故 $A$ 是开集；若 $b \notin A$，$b$ 的某个邻域里的点 $c$ 都满足 $\kappa(c, b) > 1 - \varepsilon$，其中若有一点在 $A$ 中则 $b$ 也在 $A$ 中，故该邻域与 $A$ 不交，$A$ 的补集也是开集。$A$ 含 $x$，载体连通，所以 $A = \mathcal{M}$。这里只用到每个 $\kappa(a, \cdot)$ 在 $a$ 处连续、$\kappa$ 对称与 $\kappa(a, a) = 1$：连通（预连通）空间上的三元比较结构只要每个 $\kappa(x, \cdot)$ 在 $x$ 处连续就链连通（[`chainConnected_of_connected`](lean:D5/S3/Quantum/AURICOmega/FiniteRankDimensionBound.chainConnected_of_connected)）。流形表述的读数为 $C^2$，满足这一条件（手工推导）；[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 3 款中单位四元数模型的链连通正是这样由三维球面连通性证出的。母公理不谈拓扑，直接以链连通代替“载体连通”。
4. **`H3` 柯西度量完备取弦距时即读数完备（手工推导）。** [附录 E](appendix-e.md) 的 `H3` 含平行四边形极化与柯西度量完备化两项（[§E.7](appendix-e-s07-intermediate-hypotheses-audit.md) 总表），与读数完备有关的只是后一项。取由读数本身定义的弦距 $d_\kappa(x, y) := \sqrt{2 - 2c(x, y)} = 2\sqrt{1 - \kappa(x, y)}$（$c = 2\kappa - 1$ 为 [@rem-ch39-axiom-omega-round-trip-closing-law] 中的相关度；与附录 E [@ex-appe-layer0-countermodels] 第 4 款和 [@rem-appe-gram-from-flatness] 第 2 款中的弦距同形），则 $d_\kappa(x, y)$ 是读数的再生核希尔伯特空间中核函数 $\kappa(x, \cdot)$ 与 $\kappa(y, \cdot)$ 之间距离的 $\sqrt{2}$ 倍（该距离的平方为 $2 - 2\kappa(x, y)$），由外延分离知它是度量，在单位四元数模型上恰为 $\mathbb{R}^4$ 中的弦长 $\lVert x - y\rVert$（[`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq)）；而 $\kappa(x_m, x_n) > 1 - \varepsilon$ 即 $d_\kappa(x_m, x_n) < 2\sqrt{\varepsilon}$，所以读数完备与“$(\mathcal{M}, d_\kappa)$ 是完备度量空间”逐字等价。若流形表述的完备化改用与读数无关的度量（例如流形上另给的距离），两种完备性一般不是同一条件，需另证二者的柯西列与极限相同。§39.1.2 的有理点子群 $S^3(\mathbb{Q})$ 正是缺这一条的例子：它满足 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 5 款的全部假设（有理点在 $S^3$ 中稠密，给出链连通），却不读数完备（手工推导）。对 $\mathrm{Sp}(1)$ 的子群，读数完备恰是闭性：诱导结构读数完备当且仅当该子群在 $\mathrm{Sp}(1)$ 中是闭集（[`subgroupModel_readingComplete_iff`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.subgroupModel_readingComplete_iff)）；$S^3(\mathbb{Q})$ 稠密而不等于 $\mathrm{Sp}(1)$，故不闭。
5. **字典序极小 $\Rightarrow$ 特征秩为 $5$（文献结果加手工推导）。** 由 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 3–4 款的内核结果，满足法则 (I)、(II) 且非交换、链连通的结构都有特征秩 $\ge 5$，而单位四元数模型的特征秩恰为 $5$。但流形表述的法则 (III) 先比维数后比秩，字典序极小者是在 $\dim\mathcal{M} = d_{\min}$ 的候选中取秩最小者；要断言它的秩恰为 $5$，还须知道 $d_{\min} = 3$，使维数为 $3$ 的单位四元数模型进入这一候选类。这就要排除维数 $1$、$2$ 的连通流形上满足法则 (I)–(II) 的一切非交换结构，其中也包括读数特征秩为 $\infty$、因而在秩上无从比较的候选；§39.1.3 的经典路线由蒙哥马利—齐平定理得到李群结构，再用 $\operatorname{Ad}$ 不变正定内积淘汰低维非交换李代数，这一论证不涉及秩，所以把无穷秩候选一并排除。特征秩有限的候选另有不经蒙哥马利—齐平定理也不假设光滑性的内核排除：[`three_le_dim_of_hasFeatureRank`](lean:D5/S3/Quantum/AURICOmega/FiniteRankDimensionBound.three_le_dim_of_hasFeatureRank) 给出 $d \ge 3$，其假设由流形的局部紧性、坐标卡与流形表述的连续性条款给出（手工推导，见 §39.1.2）。在经典路线中，李代数一步——维数一、二的李代数带不变正定型必交换，维数三的非交换者括号是叉积的正倍数——现由 [@thm-ch39-axiom-omega-invariant-form-low-dimension] 第 1、2 款内核检查；仍属文献结果与手工推导的是：流形上的拓扑群自动是李群（蒙哥马利—齐平定理），从群过渡到带不变正定型的李代数（海森形式的 $\operatorname{Ad}$ 不变性与李群—李代数对应），以及对无穷秩候选的覆盖。上述有限秩定理不覆盖无穷秩候选，所以这一步整体仍属文献结果与手工推导。有了 $d_{\min} = 3$，候选类中秩的最小值为 $5$。
6. **流形表述 $\Rightarrow$ 母公理。** 满足流形表述的结构，由第 1 条满足共有条款，由第 3 条链连通，由第 4 条（完备化取弦距时）读数完备，由第 5 条特征秩为 $5$，而 $5$ 正是母公理法则 (III) 所求的最小值（第 3–4 款内核结果），所以它满足母公理，从而由 [@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款同构于单位四元数模型。这一方向的分层取决于第 3–5 条中最弱的一环，即文献结果加手工推导。
7. **母公理 $\Rightarrow$ 流形表述。** 满足母公理的结构经 [@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款的双射同构于单位四元数模型（内核验证）。单位四元数模型满足流形表述的各条款：$S^3(1)$ 是连通单连通的三维流形（手工推导），迁移 $x y^{-1} z$ 连续（[`continuous_tri_quaternionModel`](lean:D5/S3/Quantum/AURICOmega/DimensionRankRealization.continuous_tri_quaternionModel)），$\kappa = \frac{1 + \langle x, y\rangle}{2}$ 光滑且单槽二阶海森为 $-\frac{1}{2}$ 倍单位形式，严格负定非退化，$S^3$ 紧致故在弦距下完备（手工推导）；其中“$(\dim\mathcal{M}, \operatorname{rank}\mathcal{H}_\kappa) = (3, 5)$ 字典序极小”同样依赖第 5 条的 $d_{\min} = 3$（文献结果加手工推导）。经双射把这些结构搬到 $\mathcal{M}$ 上属手工推导；由于双射保持读数，搬来的拓扑就是弦距 $d_\kappa$ 的度量拓扑。双射在相差左、右乘的意义下唯一：记该双射为 $u$，保持迁移与读数的映射 $\mathcal{M} \to \mathrm{Sp}(1)$ 恰为 $x \mapsto p\,u(x)\,q$（[`preserves_iff_exists_mul_mul`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.preserves_iff_exists_mul_mul)），且 $(p, q)$ 只差一个公共符号（[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)，连同由 $u$ 满射过渡的一步手工推导，见 §39.1.2）。
8. **不再作为假设的条款。** 有限维流形、单连通、$C^2$ 正则性、单槽二阶海森非退化与迁移的连续性，都不出现在 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 与 [@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 的假设中，也不出现在母公理中；在母公理之下它们是第 7 条所述的推论。

**连续点反射与往返比较的光滑化和分类（手工推导，用到文献结果）。** 设 $M$ 是连通无边的拓扑 $n$ 流形，$n\ge1$。设 $(x,w)\mapsto s_xw$ 联合连续，$s_xx=x$，$s_x^2=\mathrm{id}$。另有连续、对称的忠实比较 $\kappa:M^2\to[0,1]$，即 $\kappa(x,y)=1$ 当且仅当 $x=y$，且每个 $s_x$ 保持 $\kappa$。要求往返律 $\kappa(w,s_xw)=(2\kappa(w,x)-1)^2$。由此，$s_x$ 的不动点满足 $\kappa(w,x)\in\{0,1\}$，在 $\kappa(w,x)>1/2$ 的邻域里就只有 $x$。

在以 $o$ 为原点的坐标中，$s_o(z)-z$ 的局部模 $2$ 度数为 $1$。具体说，取小的 $s_o$ 不变邻域 $U$，令阶 $2$ 群在 $U$ 上按 $s_o$ 作用，在 $\mathbb R^n$ 上按变号作用；差映射在去心空间对上等变。两空间对的模 $2$ Borel 相对谱序列由切除只有第 $n$ 行。去心部分的作用自由，其 Borel 上同调等于商流形的上同调。紧支撑庞加莱对偶与域上的泛系数定理给出这些商在度数 $>n$ 的上同调为零。目标空间对在这些度数的相对类因而可限制到群分类空间上的非零类，由不动原点的截面检测。若局部度数为零，相对上同调的拉回为零，与该限制的自然性矛盾。小球里 $z\mapsto s_{tz}((t-1)z)-(t-1)z$（$0\le t\le1$）仅在原点为零，所以 $z\mapsto s_z o$ 同样有局部模 $2$ 度数 $1$。位移群 $G=\langle s_xs_y:x,y\in M\rangle$ 的作用满足 $s_xs_o(o)=s_xo$，所以 $o$ 的 $G$ 轨道包含 $o$ 的一个邻域。对每个基点重复此论证，得到每条 $G$ 轨道都是开集。由连通性，$G$ 传递。

令 $H$ 为保持 $\kappa$ 的全体同胚，取紧开拓扑。记 $\Delta(a,b)$ 为连接 $a,b$ 的路径上两点间比较亏损 $1-\kappa$ 的上确界，再对路径取下确界。它在 $H$ 下不变。当 $b\to a$ 时，可取路径留在逐渐缩小的坐标球内，故 $\Delta(a,b)\to0$。若 $a_j\to a$ 且 $\Delta(a_j,b_j)\to0$，则任一以 $a$ 为中心的相对紧小坐标球，其边界与充分靠近 $a$ 的 $a_j$ 之间有一致正的亏损下界。直径小于该下界的路径留在球内，所以 $b_j\to a$。

取非负连续紧支撑函数 $f$，使它只在 $o$ 处达到正的最大值。令 $d_f(a,b)=\sup_{g\in H}|f(ga)-f(gb)|$。三角不等式逐项成立，且传递性可将 $a$ 移到 $o$，故不同点有正距离。若 $b_j\to a$ 但该距离沿子列有正下界，就能选取 $g_j$ 使两像点的 $f$ 值差也有正下界。一端在 $f$ 的紧支撑内。取该端点的收敛子列，利用 $\Delta$ 不变性及上段估计，另一端点也收敛到同一点，和 $f$ 的连续性矛盾。反过来，若 $d_f(a,b_j)\to0$，固定 $g$ 使 $ga=o$，则 $f(gb_j)\to f(o)$。紧支撑与唯一最大值给出 $gb_j\to o$。因此 $d_f$ 诱导原流形拓扑。

$H$ 是连通局部紧度量空间 $(M,d_f)$ 的等距群的闭子群。等距群的作用是固有的，故 $H$ 局部紧且稳定子 $H_o$ 紧。任一单位元邻域包含充分小的 $s_xs_o$，前面的局部度数论证给出这些元素作用在 $o$ 上的像包含 $o$ 的邻域。因此轨道映射开放，$H/H_o\cong M$。忠实作用及连通局部可缩的商满足 Hofmann–Kramer 定理。商有相容光滑结构，在 $H_o$ 上取平均得不变黎曼度量。此时 $s_x$ 是对合等距映射，孤立不动点在指数坐标中给出导数 $-I$。等距映射由一点的值和导数决定，因此 $g s_xg^{-1}=s_{gx}$，用商映射的光滑局部截面即得联合光滑性。 [van Dantzig–van der Waerden，1928，367–376 页](https://doi.org/10.1007/BF02940622) · [Hofmann–Kramer，定理 B（5.4）](https://doi.org/10.1515/crelle-2013-0036) · [勘误](https://doi.org/10.1515/crelle-2013-5001)

最后，沿任一从 $o$ 出发的单位速测地线 $\gamma$，角读数 $u(t)=\arccos(2\kappa(o,\gamma(t))-1)$ 满足 $u(2t)=\min(2u(t),2\pi-2u(t))$。固定小正时刻后，初值在单位切向球上有一致正下界。倍增与介值定理给出一致有界的 $\tau$，使 $u(\tau)=\pi/2$，继而 $u(4\tau)=0$，即 $\gamma(4\tau)=o$。这些测地线是对称空间中单参数等距群的轨道，故回归给出周期。完备性和 Hopf–Rinow 由一致周期界推出紧致性。若有两个独立的可交换切向生成元，它们的回归格是离散的，却须与每条过原点的直线非平凡相交，矛盾。因此秩为一。Loos 的对称空间结构与 Cartan 的紧秩一分类给出圆球、实／复／四元数射影空间和凯莱平面（文献结果）。各向同性给出共同的最小正周期 $L$。在一周内，$u$ 的零点恰在周期端点，因而 $u(L/2)=\pi$。由倍增律，$u(t)=\pi/2$ 恰发生在 $t=L/4,3L/4$。所以 $u(t)$ 与 $u_0(t)=2\pi\operatorname{dist}(t/L,\mathbb Z)$ 始终处于倍增律的同一分支，误差在每次倍增时加倍而仍以 $\pi$ 为界，故 $u=u_0$。沿最短测地线取 $0\le t\le L/2$ 并将距离乘 $\pi/L$，即得 $\kappa(x,y)=\cos^2 d(x,y)$、$\operatorname{diam}(M,d)=\pi/2$。在与标准度量模型的等距同构下，$s_x$ 对应于像点处的测地对称，射影直线的情形已包含在圆球中。模 $2$ 对偶用于局部度数，紧致性来自往返律强制的测地回归。 [紧秩一分类见 Helgason，第三章 §2](https://doi.org/10.1007/978-1-4757-1463-0_3)
:::

::: {.remark #rem-ch39-axiom-omega-round-trip-closing-law title="法则 (III) 的单结构形式：往返律与达朗贝尔函数方程"}
**往返律（手工推导）。** 记反射 $s_x(w) := [x, w, x]$。在 $S^3(1)$ 上 $s_x(w) = 2\langle x, w\rangle x - w$，故 $\langle w, s_x(w)\rangle = 2\langle x, w\rangle^2 - 1$，母核 $\kappa_{S^3}$ 因而满足

$$
\kappa\bigl(w,\, [x, w, x]\bigr) \;=\; \bigl(2\kappa(w, x) - 1\bigr)^2 \qquad (\forall\, w, x \in \mathcal{M}).
$$

法则 (III) 的极小特征秩（流形表述中的“极小维数、极小秩”）是在一整类结构中取极小；上式是单个结构自身的性质，可以代替它充当闭合律。在流形表述的载体上（这里暂不要求单连通），于法则 (I) 与法则 (II) 的对称、外延分离 $\kappa(x, y) = 1 \iff x = y$ 及双侧迁移不变条款之上（$\kappa$ 只需连续；$C^2$ 正则性不属于定义，它可以推出：$\kappa$ 的实解析性由群结构自动得到），再要求每点 $x$ 恰有一个触零点 $x^\perp$（$\kappa(x, x^\perp) = 0$），则满足往返律的结构在同构意义下恰有两个：单位圆 $S^1$ 与单位三维球面 $S^3$，二者都取 $[x, y, z] = x y^{-1} z$ 与 $\kappa(x, y) = \lVert (x + y)/2\rVert^2$；其中迁移非交换者唯有 $S^3$，维数、紧致性与 $\kappa$ 的格拉姆半正定（秩 $\dim\mathcal{M} + 2$，在 $S^3$ 上即 $1 + 4 = 5$）都由此推出。加上法则 (III) 的非交换条款（或流形表述的单连通载体条件），$S^1$ 出局，解唯有 $S^3(1)$ 与 $\kappa_{S^3}$。反过来，满足母公理的结构都满足往返律与下文的干涉律：秩五嵌入（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 5 款）把它搬进单位四元数，那里 $x w^{-1} x = 2\langle x, w\rangle x - w$（手工推导）。证明要点：取定基点 $o$ 并令 $\varphi(g) := \kappa(o, g)$，往返律化为倍角式 $\varphi(g^2) = \bigl(2\varphi(g) - 1\bigr)^2$；沿任一单参数子群解得 $\varphi(\exp tX) = \cos^2\bigl(\lVert X\rVert t/\sqrt{2}\bigr)$，于是所有单参数子群走过同一长度后闭合，交换子代数至多一维，李代数只能是 $\mathbb{R}$ 或 $\mathfrak{su}(2)$。这几步的无穷小部分在线性群设定下由 [@thm-ch39-axiom-omega-duplication-infinitesimal-classification] 内核检查，其中作为余弦系数的对称双线性型 $h$ 是结论而不是假设（维数一步另有只假设不变内积与某一个非零元中心化子是直线的内核版本：[`finrank_eq_one_or_three`](lean:D5/S3/Quantum/Algebra/RankOneInvariantMetric.finrank_eq_one_or_three)）；从流形载体过渡到该设定、由往返律得到倍角式与共轭不变以及把三维情形认作 $\mathfrak{su}(2)$ 仍属手工推导。在实直线上，倍角式 $f(2t) = 2f(t)^2 - 1$ 有非余弦的连续解，余弦刻画要靠群结构；若另加 $\lvert f\rvert\le 1$ 与原点处的 $f(t)=1-\tfrac12k^2t^2+o(t^2)$，则 $f(t)=\cos kt$（[`eq_cos_of_quadratic_germ`](lean:D5/S3/Analytic/Dilation/DuplicationQuadraticGerm.eq_cos_of_quadratic_germ)，`LEAN ✓`）；一维倍角式对余弦的刻画早有先例（A. N. Sharkovskii, *Aequationes Math.* **9**, 121–128, 1973：连续、最小周期为 $2\pi$ 且满足倍角式的函数只有 $\cos x$；另见 M. Kuczma, *Ann. Polon. Math.* **16**, 53–57, 1964），这一部分不作为新结果。

**达朗贝尔函数方程（文献结果）。** 令 $\psi := 2\varphi - 1$。两变量等式 $\psi(ab) + \psi(ab^{-1}) = 2\psi(a)\psi(b)$ 是群上的达朗贝尔函数方程；T. M. K. Davison（*Publ. Math. Debrecen* **75**, 41–66, 2009；紧群情形先见于 *Aequationes Math.* **76**, 33–53, 2008）证明其非零连续解为 $\frac{1}{2}\operatorname{tr}\circ\rho$（$\rho : G \to \mathrm{SL}(2, \mathbb{C})$ 为连续同态），有界解的 $\rho$ 可取在 $\mathrm{SU}(2)$ 中（2009 年文，定理 6.2 与推论 6.3），于是承载忠实解的紧群嵌入 $\mathrm{SU}(2)$。以两变量形式（即下文的干涉律）为公理时，只需法则 (I)、上界 $\kappa \le 1$、外延分离与单侧迁移不变；对称、另一侧迁移不变与格拉姆半正定都由此推出，唯一触零点与 $C^2$ 条款都不需要。这时的解恰为 $\mathrm{Sp}(1)$ 的子群，在流形表述的非平凡连通载体上（不要求单连通）恰为 $S^1$ 与 $S^3$（由上述文献加下文的手工归约得出）。上界不可省去：实直线上的 $[x, y, z] = x - y + z$ 与 $\kappa(x, y) = \frac{1 + \cosh(x - y)}{2}$ 满足其余全部条件。往返律是两变量等式的对角情形 $a = b$。单变量的往返律本身排除不了 $\mathrm{SO}(3)$：在 $\mathrm{SO}(3)$ 上取 $\psi = \cos\alpha$（$\alpha$ 为转角），它忠实、光滑且满足倍角式，但对绕两根正交轴各转 $\pi/2$ 的 $a, b$ 有 $\psi(ab) + \psi(ab^{-1}) = -1 \ne 0 = 2\psi(a)\psi(b)$，相应的 $\kappa = \cos^2(\alpha/2)$ 在全部转角为 $\pi$ 的旋转上取零，触零点不唯一（这个结构即 $\mathrm{Sp}(1)/\{\pm 1\}$ 上读数为 $\langle x, y\rangle^2$ 的模型，其中每点至少有两个不同的触零点：[`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)，两种写法的对应为手工推导）。所以唯一触零点这一条款不可省去。

**唯一触零点单独说了什么（手工推导）。** 给 $\mathrm{SO}(3)$ 换一个读数，能让每点恰有一个触零点吗？不能，障碍在群的中心。取定基点，把满足法则 (I) 的结构写成群 $G$，迁移为 $[x, y, w] = xy^{-1}w$。$G$ 上存在满足法则 (II) 且每点恰有一个触零点的读数，当且仅当 $G$ 的中心含有二阶元 $z$，即 $z^2 = 1 \ne z$ 且 $z$ 与一切元素交换。这时 $x$ 的触零点是 $xz$，而且每个这样的 $z$ 都会出现。

必要性只用对称、$\kappa(x, x) = 1$ 与双侧迁移不变。设 $z$ 是 $1$ 的唯一触零点。共轭 $g \mapsto kgk^{-1}$ 固定 $1$ 并保持读数，故 $kzk^{-1} = z$；又 $\kappa(1, z^{-1}) = \kappa(z, 1) = 0$，故 $z^{-1} = z$；而 $\kappa(1, 1) = 1$，故 $z \ne 1$。充分性可以直接写出一个读数：$\kappa(x, x) = 1$，$\kappa(x, xz) = 0$，其余都取 $\frac{1}{2}$。$z$ 在中心里，所以它双侧迁移不变；对任意有限多个非零的实系数 $c_x$，下式成立，其中最后一个和取遍全部无序对 $\{x, xz\}$：

$$
\sum_{x, y} c_x c_y\,\kappa(x, y) \;=\; \frac{1}{2}\Bigl(\sum_x c_x\Bigr)^2 + \frac{1}{2}\sum_{\{x,\, xz\}} (c_x - c_{xz})^2 \;\ge\; 0.
$$

这个读数一般不连续。$G$ 是紧李群时，同一条件还给出连续、特征秩有限且每点恰有一个触零点的读数。

$\mathrm{SO}(3)$ 的中心只有单位元，所以任何双侧迁移不变的读数都过不了这一条，$\langle x, y\rangle^2$ 只是其中一个。两侧的不变性缺一不可：只保留左迁移不变时，取 $f(g) = \frac{1}{2} + \frac{g_{11} + g_{22}}{4}$ 与 $\kappa(x, y) = f(x^{-1}y)$，$f$ 只在绕第三轴的半转 $\operatorname{diag}(-1, -1, 1)$ 处为零，$\mathrm{SO}(3)$ 的每点就恰有一个触零点；可是与它共轭的半转 $\operatorname{diag}(1, -1, -1)$ 读 $\frac{1}{2}$，所以右迁移会改变读数。反过来，这一条款不挑维数：对每个 $N \ge 1$，$\mathrm{Sp}(1)^N$ 上的读数 $\frac{1}{2}\bigl(1 + \frac{1}{N}\sum_a\langle x_a, y_a\rangle\bigr)$ 只在 $y = -x$ 时为零。所以在流形表述的非平凡连通载体上（迁移与读数连续，不要求单连通），于法则 (I)、(II) 之下，把范围收到 $S^1$、$S^3$ 与 $\mathrm{SO}(3)$ 的是往返律，唯一触零点只做最后一步，去掉 $\mathrm{SO}(3)$。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/36b0ee0ace9521151cc0a94adfa4b5c45c415374/experiments/quantum-geometry/ch39-structure-theorems/unique-zero-partner-groups.md)

**操作形式：两读数决定律（手工推导与内核验证结合）。** 记相关度 $c := 2\kappa - 1$。在 $S^3(1)$ 上往返律与下面的干涉律同时成立：

$$
c\bigl(y,\, [x, w, x]\bigr) \;=\; 2\,c(w, x)\,c(y, x) \;-\; c(y, w) \qquad (\forall\, w, x, y \in \mathcal{M}).
$$

它的操作含义是：沿一条匀速迁移 $\dots, w, x, [x, w, x], \dots$ 观察任一检验点 $y$，$y$ 对下一点的读数由它对前两点的两个读数仿射决定。在流形表述的载体上（不要求单连通），于法则 (I) 与法则 (II)（含唯一触零点条款）之下，“对每对 $w, x$ 存在只依赖于 $(w, x)$ 的实数 $a, b, d$，使 $\kappa(y, [x, w, x]) = a\,\kappa(y, x) + b\,\kappa(y, w) + d$ 对一切 $y$ 成立”与往返律等价，此时可取 $a = 2c(w, x)$、$b = -1$、$d = 1 - c(w, x)$，即上面的干涉律。其中两步已由内核检查：群上偶的、共轭不变且忠实（$\psi(g) = 1 \iff g = 1$）的函数 $\psi$，若对某个满足 $u^2 \neq 1$ 的 $u$ 与一切 $z$ 有 $\psi(zu^{-1}) = a\,\psi(z) + b\,\psi(zu) + d$，则 $b = -1$（[`coefficient_eq_neg_one`](lean:D5/S3/Quantum/Algebra/Comparison/TwoReadoutNormalization.coefficient_eq_neg_one)）；若 $\psi(1) = 1$、$\psi$ 偶、共轭不变、$\lvert\psi\rvert \le 1$、不恒为 $1$，且对一切 $z, u$ 有 $\psi(zu) + \psi(zu^{-1}) = a(u)\,\psi(z) + d(u)$，则存在 $m < 1$，使 $q := (\psi - m)/(1 - m)$ 满足 $\lvert q\rvert \le 1$ 与有界达朗贝尔方程 $q(zu) + q(zu^{-1}) = 2q(z)q(u)$（[`bounded_dalembert_of_affine_law`](lean:D5/S3/Quantum/Algebra/Comparison/TwoReadoutNormalization.bounded_dalembert_of_affine_law)）。取以 $x$ 为基点的群与 $\psi := c(x, \cdot)$，把仿射决定律写成这两条定理的前提（$u^2 = 1$ 的元素另行处理），以及“等价”本身与 $a$、$d$ 的取值，仍属手工推导。由仿射决定律到往返律：非平凡连通李群中 $u^2 \neq 1$ 的元素稠密，$a$、$d$ 由连续性延到其余元素；触零点 $z$ 因唯一而满足 $z^2 = 1$，故 $q(z)^2 = 1$ 而 $q(z) \neq 1$，即 $q(z) = -1$，代入 $\psi(z) = -1$ 得 $m = 0$，于是 $\psi = q$，取 $z = u$ 即倍角式。由往返律到仿射决定律：依前面“往返律”一段的分类，载体只能是 $S^1$ 或 $S^3$，那里 $[x, w, x] = 2\langle x, w\rangle x - w$。两个方向都离不开载体条件：在 $\mathbb{Z}/n \times \mathbb{Z}/2$ 上取 $[x, y, z] = x - y + z$，令 $\kappa(x, x) = 1$、$\kappa(x, x + (0, 1)) = 0$、其余读数为 $\frac{1}{4}$，则法则 (I)、(II) 与唯一触零点条款在 $n = 2$ 与 $n = 5$ 时都成立；$n = 2$ 时 $[x, w, x] = w$，仿射决定律成立而往返律不成立，$n = 5$ 时往返律成立而仿射决定律不成立。唯一触零点条款在这里同样不可省：$S^3$ 上的 $\kappa'(x, y) = \frac{3}{4} + \frac{1}{4}\langle x, y\rangle$ 满足仿射决定律，却没有触零点，也不满足往返律。反过来，若对一切 $w, x, y$ 直接要求上面的干涉律，则唯一触零点与 $C^2$ 条款都不需要，只要 $\kappa$ 连续，解就恰为 $S^1$ 与 $S^3$（文献结果加手工归约，见上段与下文）。

**干涉律决定的结构（文献结果加手工归约）。** 设非空集 $M$ 带三元运算与实值 $\kappa$，满足四条：法则 (I)；$\kappa \le 1$ 且 $\kappa(x, y) = 1 \iff x = y$；$\kappa([u, v, x], [u, v, y]) = \kappa(x, y)$；上面的干涉律。这里不要求拓扑、连续性或有限性。则对每个 $o \in M$，存在单射 $u : M \to \mathrm{Sp}(1)$，其像是子群，$u(o) = 1$，$u([x, y, z]) = u(x)u(y)^{-1}u(z)$，且 $\kappa(x, y) = \frac{1 + \langle u(x), u(y)\rangle}{2}$。归约如下：以 $xy := [x, o, y]$ 为群乘法，令 $\psi(g) := c(o, g)$，左不变给出 $c(x, y) = \psi(x^{-1}y)$。在干涉律中记 $a = y^{-1}x$、$b = w^{-1}x$，有 $y^{-1}[x, w, x] = ab$、$y^{-1}w = ab^{-1}$，所以 $\psi(ab) + \psi(ab^{-1}) = 2\psi(a)\psi(b)$ 对一切 $a, b$ 成立。取 $a = b$ 得 $2\psi(a)^2 - 1 = \psi(a^2) \le 1$，故 $\lvert\psi\rvert \le 1$。给群取离散拓扑，上述推论 6.3 给出同态 $u$ 使 $\psi = \operatorname{Re}u$；$\psi(g) = 1$ 只在 $g = 1$ 时成立，所以 $u$ 是单射。若改设右迁移不变，对反向运算 $[z, y, x]$ 用同一论证，再复合四元数共轭。反过来，$\mathrm{Sp}(1)$ 的每个对 $pq^{-1}r$ 封闭的非空子集都满足这四条。

由此得到母公理的一组等价条款：结构满足母公理，当且仅当它满足上面四条，并且非交换、链连通、读数完备。必要性由同构定理（[@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款）与 $x w^{-1} x = 2\langle x, w\rangle x - w$ 得出。充分性：$\lVert u(x) - u(y)\rVert^2 = 4(1 - \kappa(x, y))$，读数完备使 $u$ 的像在 $\mathrm{Sp}(1)$ 中闭；非交换、链连通的闭子群是整个 $\mathrm{Sp}(1)$（同一定理第 1 款），而它满足母公理。这组条款与母公理等价，并不更弱：对称、非负、触零、另一侧迁移不变、格拉姆半正定与特征秩 $5$ 变成推论，干涉律与 $\kappa \le 1$ 则变成假设。

**干涉律迫使格拉姆半正定（手工推导，证明见 [@rem-appe-interference-gram]）。** 设 $\kappa$ 对称、$\kappa(x, x) = 1$ 且 $\kappa \le 1$（此处上界是假设，不由半正定推出），则对任意三元运算，单凭干涉律就迫使 $c = 2\kappa - 1$ 的一切格拉姆矩阵半正定，$\kappa$ 亦然；若再要求 $\kappa(x, y) = 1$ 仅当 $x = y$，且结构链连通、读数完备、特征秩有限，则它是单点或圆球面 $S^n$（每个 $n \ge 1$ 都出现），再加上法则 (I) 与单侧迁移不变，除单点外只剩 $S^1$ 与 $S^3$（这一步用到上文的文献结果）。在上述四条中把法则 (I) 换成只要求准结合律，并要求 $\kappa$ 对称，则两条消去恒等式 $[x, x, z] = z$ 与 $[x, z, z] = x$ 自动成立。

**三种闭合律选出同一个李代数（手工推导）。** 在流形表述中，于法则 (I) 与法则 (II) 的对称、外延分离、双侧迁移不变及 $C^2$ 正则条款之下，对迁移非交换的结构，下列三条中的任一条都迫使李代数为 $\mathfrak{su}(2)$：往返律；§39.1.3 的极小维数（在格拉姆半正定且 $\inf\kappa = 0$ 的结构类中取极小；它与法则 (III) 的极小特征秩选出同一个模型）；比较完备性，即 $\kappa(x, y) = \kappa(x', y')$ 时总有一个保持 $\kappa$、保持或反转迁移的自同构把 $(x, y)$ 送到 $(x', y')$。只谈点也能选出它：特征秩有限、链连通、读数完备的非交换结构中，若任意三点总落在某个至多三维、对迁移封闭的闭子集里，李代数同样是 $\mathfrak{su}(2)$（[@rem-ch39-bracket-closure-and-three-points] 第 2 款）。改用切方向，结论已由 Lean 验证：在这类非交换结构里，李代数中任意两支方向与它们的换位子总张成子代数，当且仅当群是 $\mathrm{SU}(2)$ 或 $\mathrm{SO}(3)$（[@thm-ch39-plane-closed-comparison-structures] 第 2 款，`LEAN ✓`）。
:::

法则 (II) 要求读数既经得起从左搬，也经得起从右搬。内核验证的秩路线正是靠左、右两族平移彼此交换，才认出四元数坐标。如果只保留左边这一条，还剩下什么？

::: {.remark #rem-ch39-one-sided-transfer-invariance title="只留左迁移不变：圆球面还在，乘法却未必是四元数乘法"}
**手工推导。** 设 $(M, [-, -, -], \kappa)$ 满足 [@def-ch39-ternary-comparison-structure] 中除右迁移不变 $\kappa([x, u, v], [y, u, v]) = \kappa(x, y)$ 以外的全部公理，并且非交换、链连通、读数完备，特征秩有限。

1. **空间仍然定下。** 特征秩是 $5$ 或至少为 $7$。特征秩为 $5$ 且触零时，存在双射 $\theta : M \to S^3 \subset \mathbb{R}^4$，使对一切 $x, y \in M$ 有 $\kappa(x, y) = \frac{1 + \langle\theta(x), \theta(y)\rangle}{2}$。经 $\theta$ 把 $M$ 认作 $S^3$，全体左迁移 $x \mapsto [u, v, x]$ 就组成 $\mathrm{SO}(4)$ 的一个子群 $H$；对任意两点，$H$ 中恰有一个元素把第一点送到第二点。
2. **乘法何时定下。** 特征秩为 $5$ 且触零时，下列三条等价：右迁移不变；$H$ 在 $\mathrm{SO}(4)$ 中是闭集；存在 $o \in M$，使每个右迁移 $x \mapsto [x, o, z]$（$z \in M$）都是 $S^3$ 上的可测映射（取旋转不变测度）。它们成立时，$M$ 同构于单位四元数模型。
3. **单侧不够（ZFC）。** 用选择公理可以证明：存在一个这样的结构，特征秩为 $5$ 且触零，右迁移不变却不成立。
:::

第 1 款与秩路线同一个起点：从每个特征向量中减去它们的闭凸包里离原点最近的点 $m$（左迁移都不动它），再归一化，左迁移就成为 $\mathbb{R}^{r-1}$ 上的正交变换（$r$ 是特征秩），在一个由单位向量组成的连通紧集上作用，把一点送到另一点的恰有一个。$r - 1 \le 3$ 时，这个紧集至多二维，而非交换的连通紧李群至少三维，装不进去；$r - 1 = 5$ 时，总会出现太多不动点；$r - 1 = 4$ 时，它只能是整张 $S^3$。

第 3 款的反例把 $\mathrm{SO}(3)$ 拆成两个子群之积。对单位四元数 $p$，记 $R_p$ 为旋转 $x \mapsto pxp^{-1}$。设 $B$、$A$ 是 $\mathrm{SO}(3)$ 的两个非平凡子群，每个旋转都唯一地写成 $ba$（$b \in B$，$a \in A$）。取 $H$ 为满足 $R_p \in B$、$R_q \in A$ 的全体映射 $x \mapsto pxq^{-1}$。要把 $1$ 送到 $y$，就分解 $R_y = ba$，取 $R_p = b$、$R_q = a^{-1}$，于是 $pq^{-1} = \pm y$，符号由 $p$ 调整；分解唯一，所以这样的映射只有一个。闭的 $H$ 只能是全体左乘或全体右乘，而这个 $H$ 里两种非平凡的乘法都有，故右迁移不变失败。这样的拆法确实存在：把 $5$ 进赋值适当地延拓到 $\mathbb{R}$（A. J. Engler 与 A. Prestel, *Valued Fields*, Springer, 2005，DOI [10.1007/3-540-30035-X](https://doi.org/10.1007/3-540-30035-X)），$A$ 取矩阵元素的赋值都不为负的旋转，$B$ 由超限递归逐个添加生成元得到。延拓与递归都用到选择公理。由第 2 款，反例的右迁移中必有不可测的映射。只要不可达基数的存在与 ZFC 相容，单凭依赖选择公理就证不出这种反例存在：这时有一个模型，其中依赖选择成立，每个实数集都勒贝格可测（R. M. Solovay, *A model of set-theory in which every set of reals is Lebesgue measurable*, *Ann. of Math.* **92**, 1–56, 1970，DOI [10.2307/1970696](https://doi.org/10.2307/1970696)，文献结果）；第 1、2 款的证明在其中照样成立，所以那里没有这种反例（手工推导）。

放弃读数完备，反例就可以手写，也不用选择公理（手工推导）。取 $M$ 为全体有理方向 $\alpha/\lvert\alpha\rvert$（$0 \ne \alpha \in \mathbb{Q}^4$），读数仍为 $\frac{1 + \langle x, y\rangle}{2}$。每个 $m \in M$ 唯一地写成 $m = br$：$b$ 是一串 $1 \pm 2i$、$1 \pm 2j$、$1 \pm 2k$ 之积的方向，相邻两个因子之积都不等于 $5$（例如 $1 + 2i$ 不与 $1 - 2i$ 相邻），也可以是空积；$r$ 是一个整四元数的方向，它的四个坐标没有公因子，平方和不被 $5$ 整除。这类分解是经典的（A. Lubotzky、R. Phillips 与 P. Sarnak, *Ramanujan graphs*, *Combinatorica* **8**, 261–277, 1988，DOI [10.1007/BF02126799](https://doi.org/10.1007/BF02126799)）。记 $m_1 = b_1r_1$，则 $m_1 \circ m_2 = b_1m_2r_1$ 是群乘法，迁移取 $[x, y, z] = x \circ y^{-1} \circ z$，其中 $y^{-1}$ 是 $y$ 对 $\circ$ 的逆：$y = br$ 时它是 $b^{-1}r^{-1}$，一般不是四元数的逆 $r^{-1}b^{-1}$。这个结构非交换、链连通、触零，特征秩为 $5$，左迁移都保持读数。取 $x = \frac{1 + 2i}{\sqrt{5}}$、$y = i$，则 $\langle x, y\rangle = \frac{2}{\sqrt{5}}$；从右边乘上 $j$，得 $x \circ j = xj = \frac{j + 2k}{\sqrt{5}}$、$y \circ j = ji = -k$，内积变成 $-\frac{2}{\sqrt{5}}$。同一对点的读数从约 $0.947$ 掉到约 $0.053$。

所以特征秩为 $5$ 时，法则 (II) 的两侧各管一件事：左迁移不变连同触零、链连通、读数完备等其余条款选出圆球面与系数 $\frac{1}{2}$，右迁移不变选出球面上的四元数乘法；只留右侧时，把 $[x, y, z]$ 反读成 $[z, y, x]$，结论相同。在 ZFC 中，法则 (II) 不能缩成一侧；特征秩为 $5$ 且右迁移可测时，左侧一条就够。法则 (III) 的极小秩也要靠两侧：不要求读数完备时，只有左迁移不变的非交换、链连通结构，特征秩可以低到 $3$（手工推导），[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 4 款的下界 $5$ 不再成立。特征秩从 $7$ 起，连正则性也帮不上忙：每个 $r \ge 7$ 都有实解析读数的反例，$r = 7$ 的一个就是上文 $\mathrm{SO}(3)$ 上的 $f(g) = \frac{1}{2} + \frac{g_{11} + g_{22}}{4}$（手工推导）。特征秩为 $5$ 时，$H$ 究竟有哪些可能，还没有完整清单（`OPEN`）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/8794161190543d4ca975fe93e49513d85768dbca/experiments/quantum-geometry/ch39-structure-theorems/one-sided-transfer-invariance-and-exact-factorisations.md)

::: {.remark #rem-ch39-axiom-omega-heap-rigidity title="流群的刚性：减弱结合律的反例、无需结合律的圆度、单侧不变、维数 1、2、4、8 与各球面上的解、穆方性与被排除的商"}
**减弱结合律推不出二结合性（手工推导）。** 只要求马尔采夫恒等式 $[x, x, z] = z$、$[x, z, z] = x$，并让第三条恒等式只在两个元素生成的子系统中成立，推不出 $x \cdot y := [x, o, y]$ 是二结合环，也推不出 $[x, y, z] = (x \cdot y^{-1}) \cdot z$。两个反例：(A) 法诺平面七个点上施泰纳拟群的马尔采夫项 $p(x, y, z) = y \circ (x \circ z)$（$x \circ x = x$，$x \circ y$ 是过 $x, y$ 的直线上的第三点），施泰纳拟群构成同余可置换簇（R. W. Quackenbush, *Canad. J. Math.* **28**, 1187–1198, 1976，文献结果）；(B) $S^3$ 上的 $[a, b, x] = a\bar{b}a\bar{b}x\bar{a}b$，它在大圆上就是标准流群并满足往返律，标准 $\kappa$ 在全部左迁移下不变，在右迁移下却不保持。

**完全结合时的图作用（手工推导）。** 在带标准读数的圆 $S^3$ 上，若流群满足完全结合律且左迁移保读数，则左迁移群在 $S^3$ 上自由且传递地作用。取对跖商后，考虑其作用可写成 $x\mapsto f(q)xq^{-1}$ 的情形，其中 $J=\mathrm{SO}(3)$，$Q\le J$ 稠密，同态 $f\colon Q\to J$ 满射。记 $Q_0=J$、$Q_{r+1}=f^{-1}(Q_r)$，并在 $Q_r$ 上取第 $r$ 次迭代的核 $K_r=\ker(f^r)$。每个 $K_r$ 都包含在 $\bigcap_{s\ge0}Q_s$ 中，因为到达单位元后即可继续迭代。由满射性，$f^r$ 将 $K_{r+1}$ 映满 $K_1$，核恰为 $K_r$。若 $K_1$ 平凡，则半转的原像也是半转，与其像共轭，因而在图作用中有不动点。故 $K_1$ 非平凡。它的闭包是 $J$ 的非平凡闭正规子群，因而等于 $J$。于是这些核在 $\bigcap_{s\ge0}Q_s$ 中形成严格递增的正规子群链，每一级都在 $J$ 中稠密。这样的图作用能否在 $J$ 上自由且传递，仍是开放问题（`OPEN`）。左迁移不变能否推出右迁移不变，则与它无关：在 ZFC 中推不出，[@rem-ch39-one-sided-transfer-invariance] 的反例含有非平凡的纯左乘，因而不是图作用。若再加上干涉律，则在任何特征秩下左迁移不变都推出右迁移不变（[@rem-ch39-axiom-omega-round-trip-closing-law]）。

**无需结合律的圆度（手工推导；所依据的结果为文献结果）。** 设载体是连通流形，三元运算只满足两条马尔采夫恒等式（并对外侧两个变元连续），$\kappa$ 连续、对称、恰在对角线上取 $1$、每点恰有一个触零点、在全部左迁移与右迁移下不变，并满足往返律；第三条（准结合）恒等式完全不假设。则载体是紧的，并与圆球面 $S^1$、$S^3$ 或 $S^7$ 等距，$\kappa = \cos^2\frac{d}{2}$。证明梗概：保 $\kappa$ 的同胚构成在载体上传递作用的局部紧群，由 Hofmann–Kramer 定理（K. H. Hofmann & L. Kramer, *J. Reine Angew. Math.* **702**, 227–243, 2015）它是李群，由此得到不变黎曼度规；左、右迁移给出长度恒定的基灵向量场（V. N. Berestovskiĭ & Yu. G. Nikonorov, *J. Differential Geom.* **82**, 467–500, 2009），其积分曲线是测地线，$\kappa$ 沿测地线满足倍角律，因而是余弦；从一点出发的全部测地线在其对跖点相会，迫使截面曲率为常数；最后胡尔维茨定理给出维数 $1, 3, 7$。新的部分是从仅仅连续的比较得到黎曼结构，并经倍角引理选出圆的因子；最接近的先例是上引 Berestovskiĭ–Nikonorov 关于基灵性质的分类。第三条恒等式此后只做两件事：选出 $S^1$ 与 $S^3$，并确定运算；$S^7$ 上的运算见下面第 4 项。不可去掉的假设：没有唯一触零点时，$\mathrm{SO}(3)$ 满足其余全部条件；没有往返律时，环面与柱面满足其余条件。

**只有单侧不变时（手工推导；Adams 定理与 Kinyon 2000 为文献结果）。** 圆度定理既不假设完全结合律，也不假设格拉姆半正定；把它的双侧不变减成只有左平移保 $\kappa$，就推不出圆度（既有完全结合律又有格拉姆半正定的情形见 [@rem-ch39-one-sided-transfer-invariance]）。在 $S^3$ 上，光滑运算 $B(x, y) = x\,h_x\,y\,h_x^{-1}$（$h_x = e^{\hat{\mathbf{i}}\phi(x)/2}$，$\phi$ 是 $x$ 的光滑函数），配以由一个压缩映射的不动点构造出的比较 $\kappa$，满足圆度定理除右平移不变以外的全部条件，而 $\kappa$ 不是圆的：对 $x = (\frac{1}{\sqrt{2}}, \frac{1}{2}, \frac{1}{2}, 0)$，$c$ 在 $(1, -1, x)$ 上的格拉姆矩阵行列式为负，$\arccos c$ 在 $1, x, -1$ 上违反三角不等式。这个例子的范围是：相应的三元运算在一个由两个元素生成的子系统上不满足第三条恒等式（$B$ 也不是幂结合的）；$\kappa$ 连续，在对角线上没有二阶展开；$\kappa$ 在左迁移与一个时钟生成的群（同构于 $\mathrm{U}(2)$）下不变。只有单侧不变时仍然成立的是：保 $\kappa$ 的同胚构成传递作用的李群，载体带完备的不变黎曼度规；载体是圆球面，当且仅当 $c$ 的全部格拉姆矩阵半正定，也当且仅当一个四点格拉姆检验成立，这时由 Adams 定理（J. F. Adams, *Ann. of Math.* **72**, 20–104, 1960）维数只能是 $1, 3, 7$。若把往返律换成对一切 $w, x, y$ 的干涉律（并设 $\kappa \le 1$），则无需任何迁移不变，$c$ 的格拉姆矩阵都半正定；特征秩有限且读数完备时，载体即为圆球面（[@rem-ch39-axiom-omega-round-trip-closing-law]）。Kinyon 在每个实希尔伯特空间的单位球面上构造过左平移为正交映射、在过单位元的每个平面上为圆周乘法的运算，维数至少为 $3$ 时其右平移有不可去的间断（M. K. Kinyon, *Comment. Math. Univ. Carolin.* **41**, 325–346, 2000）。仍未解决的是：只有左迁移不变时，再加上两元生成子系统上的第三条恒等式或幂结合性，或者再要求比较二阶可微，载体是否一定是圆球面。

**单侧不变例子不具二阶正则性（手工推导）。** 写 $x=s+it+vj$，其中 $v$ 为复数。扭转取 $\phi(x)=t\beta(s)/4$，且 $s>0$ 时 $\beta(s)=e^{1-1/s}$，其余取零。记 $S(x)=B(x,x)$、$r(x)=\arccos\operatorname{Re}x$ 与 $c(1,x)=\cos\theta(x)$。在 $r(x)<\pi/2$ 时，不动点的正分支给出 $\theta(x)=\theta(S(x))/2$。$1$ 的零伴为 $-1$，故 $\theta=\pi$ 只出现在 $-1$。直接相乘得
$$
\operatorname{Re}S(x)=2s^2-1+|v|^2(1-\cos\phi(x)).
$$
所以 $r(x)\le\pi/2$ 时 $r(S(x))\le2r(x)$。在正半球且 $t,v$ 均非零时，不等式严格。在正半球内，$S(x)\ne-1$，故 $\theta(x)<\pi/2$。

取 $\xi=(i+j)/\sqrt2$、$\epsilon_k=2^{-k}\pi/2$，令 $x_j=S^j(e^{\epsilon_k\xi})$。半径不等式给出 $r(x_j)\le2^j\epsilon_k$，直到 $j=k$。在单位元附近的指数坐标中，因 $dS_1=2I$，有 $\log S(e^X)=2X+O(|X|^2)$。若以 $C|X|^2$ 控制二阶余项，则只要 $2^j\epsilon_k$ 仍处在坐标球半径内，
$$
\big|\log x_j-2^j\epsilon_k\xi\big|
\le C\sum_{\ell=0}^{j-1}2^{j-1-\ell}(2^\ell\epsilon_k)^2
\le (C/2)(2^j\epsilon_k)^2 .
$$
选定充分大的 $m$，使任意 $k\ge m$ 在 $j=k-m$ 时，以 $2^{-m}(\pi/2)\xi$ 为中心的闭误差球落在坐标球内，且其指数像处处有 $t,v$ 非零。在这个紧集上，$2r(x)-r(S(x))$ 具有正的最小值 $\Delta$。余下的迭代给出 $r(x_k)\le\pi/2-2^{m-1}\Delta$。在此闭球帽上，$\theta$ 的最大值 $\Theta$ 严格小于 $\pi/2$。此前每一步都在正半球，因此 $\theta(e^{\epsilon_k\xi})/\epsilon_k\le2\Theta/\pi<1$。

若 $\kappa(1,e^X)$ 存在二阶展开，反演对称性会消去一次项。二次型在 $i$-圆周作用下不变，在 $i$ 轴与 $(j,k)$ 平面各有一个系数。扭转在 $i$ 与 $j$ 圆周上消失，不动点在 $0\le r\le\pi$ 给出 $\theta(e^{ri})=\theta(e^{rj})=r$，故两个系数必须相等。于是 $\kappa=(1+\cos\theta)/2$ 会推出 $\epsilon\downarrow0$ 时 $\theta(e^{\epsilon\xi})/\epsilon\to1$，与上述沿 $\epsilon_k$ 的统一角度亏损相矛盾。

**自由图作用中的有限子群（手工推导）。** 设 $J=\mathrm{SO}(3)$、$Q\le J$，由同态 $f\colon Q\to J$ 的图定义作用 $x\mapsto f(q)xq^{-1}$。作用自由当且仅当对每个 $q\ne 1$，$f(q)$ 与 $q$ 的无向旋转角不同。若 $q$ 的阶为 $n$，可将 $f(q)$ 绕自身轴的有向旋转角取为 $q$ 的 $k$ 倍（模 $2\pi$）。在 $\langle q\rangle$ 上，自由性的充要条件为 $\gcd(k-1,n)=\gcd(k+1,n)=1$，因为这两个同余式分别检验幂的角度是否同向或反向重合。若像也有 $n$ 个元素，还须 $\gcd(k,n)=1$。因此，$n>1$ 时，循环子群上有保持阶数的自由图作用当且仅当 $n$ 与 $6$ 互素，此时共轴映射 $q\mapsto q^2$ 即可。对于二阶或三阶旋转，同阶元素在 $J$ 中共轭，所以自由性迫使 $f$ 将它们映到单位元。每个非循环有限旋转子群都由这些阶的元素生成，因而都包含在 $\ker f$ 中。若 $Q$ 稠密且 $f$ 满射，任取一个半周旋转的原像，其平方给出非平凡核元素。核的闭包是 $J$ 的非平凡闭正规子群，故等于 $J$。能否有这样一个图作用既自由又在整个 $J$ 上传递，就是上文留下的开放问题。

**单侧流群问题中的尖锐算术界（手工推导）。** [@rem-ch39-one-sided-transfer-invariance] 的反例把 $\mathrm{SO}(3)$ 拆成两个子群之积；在由递归得到的那个因子里，每个非恒等旋转的迹在五处都不整（按延拓到 $\mathbb{R}$ 的赋值）。逐个添加生成元时须避开一个陷阱：两个旋转的迹在五处都不整，它们的交换子的迹却可能整。下面对有理轴算出这何时发生。归一化 $v_5(5)=1$，固定整数 $b\ge0$。在满足 $5^bn$ 在五处整的有理单位轴 $n$ 中，可以预先选定一个有限轴族。对任何矩阵元素在五处整的非恒等有理旋转 $g\in\mathrm{SO}(3,\mathbb Q)$，族中都有一轴使 $\Delta_n(g)=1-(n^{\mathsf T}gn)^2>0$ 且 $v_5(\Delta_n(g))\ge 2(b+1)$。此界是尖锐的。在容许五进赋值延拓的实扩域中，若自旋半角余弦 $a$ 满足 $0<|a|<1$ 和 $v_5(a)=-d<0$，记绕 $n$ 且半角余弦为 $a$ 的旋转为 $R_n$。对 $A=R_n$ 和 $B=gR_ng^{-1}$，取交换子 $C_n=ABA^{-1}B^{-1}$。两转轴的内积为 $n^{\mathsf T}gn$，故 $C_n$ 的单位四元数提升的标量部为 $1-2D$，三维迹为 $3+16D(D-1)$，其中 $D=(1-a^2)^2\Delta_n(g)$。亏量为正给出 $0<D<1$，交换子因此非恒等。其迹在五处整当且仅当 $v_5(\Delta_n(g))\ge4d$，故最优一致深度为 $(b+1)/2$。

将 $g$ 写成由五处整且本原的有理四元数 $(w,v)$ 给出的共轭，记 $N=w^2+v\cdot v$。有理旋转分解为偶数个有理反射，每个反射等于其纯四元数法向量诱导的共轭取负。由对角恒等式 $Ng_{ii}=N-2(v\cdot v-v_i^2)$ 可知 $N$ 是单位。若 $N$ 模五为零，对 $v_i^2=v\cdot v\bmod 5$ 求和会迫使四元数的四个坐标模五全为零。记 $s=n^{\mathsf T}gn$，则 $1-s=2(v\cdot v-(v\cdot n)^2)/N$，且 $1+s=2(w^2+(v\cdot n)^2)/N$。取 $m=2(b+1)$，将 $2\bmod 5$ 提升为满足 $r^2=-1\bmod 5^{m+b}$ 的整数 $r$。

若 $v$ 有单位坐标，就将它换到第一位，并选 $\varepsilon=\pm1$ 使 $v_1+2\varepsilon v_2$ 为单位。在单位轴曲线 $n(t)=(4t,8\varepsilon t,4-5t^2)/(4+5t^2)$ 上，方程 $v\cdot n(t)=rw\bmod 5^m$ 可由模五斜率为单位的仿射方程逐位提升。参数 $t$ 和 $t+5^m$ 给出两条线性无关的轴，均满足 $s=-1\bmod 5^m$。若两条轴的亏量都为零，则 $g$ 在其张成的平面上作用为负恒等。平面法向量 $h=(2\varepsilon,-1,0)$ 的平方范数为五，相应半转 $2hh^{\mathsf T}/5-I$ 含有在五处不整的矩阵元素。

若 $v=5^lu$，其中 $u$ 本原且 $1\le l\le b$，令 $S=5^l$。置换坐标并选符号，使 $u_1+\varepsilon r u_2$ 为单位，再取 $X=(t,\varepsilon rt,S)$ 解 $u\cdot X=rw\bmod 5^m$。由于 $w$ 为单位，$t$ 也是单位。此时 $X\cdot X=S^2\bmod 5^{m+l}$。取 $X_2/(S+X_1),X_3/(S+X_1)\bmod 5^{m+l}$ 的整数代表元 $x,y$，令 $B=1+x^2+y^2$。由 $B(S+X_1)=2S\bmod 5^{m+l}$ 得 $v_5(B)=l$。单位轴 $n=(1-x^2-y^2,2x,2y)/B$ 满足 $Sn=X\bmod 5^m$，可先在乘上 $B$ 后验证同余，再除以 $B$。它给出 $s=-1\bmod 5^m$，而 $g\equiv I\bmod5$ 排除了特征值 $-1$，故亏量为正。两种构造都只用有限个模 $5^m$ 的 $t$、符号、坐标置换和深度。若 $v$ 的所有坐标都被 $5^{b+1}$ 整除，则 $e_1,e_2$ 均给出 $s=1\bmod 5^m$，而非恒等旋转至多固定其中一个。

取 $(w,v)=(1,5^{b+1}(1,1,0))$ 可证明尖锐性。此时 $1-s=2\cdot 5^m(2-(n_1+n_2)^2)/N$。轴分母深度 $j=0$ 时，因 $2$ 模五为非平方元，括号内为单位。$j>0$ 时，$5^jn$ 的模五约化是非零迷向向量。因 $-2$ 模五为非平方元，前两个坐标的和非零。于是 $v_5(n_1+n_2)=-j$，对每个 $0\le j\le b$ 都有 $v_5(\Delta_n(g))=m-2j$。有理矩阵精确核对覆盖 $b=0,1,2,3,4$。

特别地，只用五处整的有理轴时，最佳深度为 $d=1/2$。允许轴的分母含一个因子 $5$ 时，可达 $d=1$。此时 $m=4$，构造中的两个模数分别为 $5^m=625$ 与 $5^{m+1}=3125$。四元数 $(1,25,25,0)$ 给出的配对为 $1-1250(2-(n_1+n_2)^2)/1251$。当轴的分母深度为 $0$ 或 $1$ 时，亏量赋值分别为 $4$ 或 $2$。

**维数与各球面上的解（文献结果：胡尔维茨定理的初等推论；归约为手工推导）。** 在 $m$ 维欧氏空间的单位球面上取标准 $\kappa$。任何满足两条马尔采夫恒等式、且左右迁移都保 $\kappa$ 的映射 $T$（不假设连续）只在 $m \in \{1, 2, 4, 8\}$ 时存在，即只在 $S^0$、$S^1$、$S^3$、$S^7$ 上存在，并且这时往返律自动成立。归约：取定基点 $b$，左、右平移都是保 $\kappa$ 的等距，于是 $B_b(a, x) := \lvert a\rvert\lvert x\rvert\,T(\hat{a}, b, \hat{x})$ 是以 $b$ 为单位的保范双线性积，由胡尔维茨定理其维数只能是 $1, 2, 4, 8$。这与第三步中的拓扑陈述不同：那里用连续性与 Adams 定理，这里不用任何拓扑，代价是度量假设（圆球面、标准 $\kappa$、左右迁移都保 $\kappa$）。各球面上的解如下：

1. $S^0$：只有流群 $a\bar{b}x$。
2. $S^1$：只有 $a\bar{b}x$，不需要任何连续性假设。
3. $S^3$（刚性）：设 $T\colon (S^3)^3 \to S^3$ 连续，满足两条马尔采夫恒等式，且标准 $\kappa$ 在全部左迁移与全部右迁移下不变。则或者对一切 $a, b, x$ 有 $T(a, b, x) = a\bar{b}x$，或者对一切 $a, b, x$ 有 $T(a, b, x) = x\bar{b}a$（后者经 $x \mapsto \bar{x}$ 与前者同构）。归约：取定基点后，左、右平移都是保 $\kappa$ 的等距，于是给出 $\mathbb{R}^4$ 上以 $1$ 为双边单位的保范双线性积，由胡尔维茨定理（A. Hurwitz, *Nachr. Ges. Wiss. Göttingen*, 309–316, 1898）它与 $\mathbb{H}$ 的乘法或其反向乘法等距同构。连续性不可去掉：对任意集合 $E \subset S^3$，基点 $b \in E$ 时取 $a\bar{b}x$、否则取 $x\bar{b}a$，所得运算满足全部代数条件，却在 $E$ 的边界上不连续。
4. $S^7$（无穷族，手工推导）：在 $S^7$ 上，满足同样条件的连续运算恰为 $T(a, b, x) = b\,\mu_b(\bar{b}a, \bar{b}x)$，其中 $b \mapsto \mu_b$ 是 $S^7$ 到单位合成积空间 $\mathrm{O}(7)/G_2$ 的连续映射：它们构成一个无穷维族。恒等式 $T(x, y, z) = T\bigl(T(x, o, T(o, y, o)), o, z\bigr)$ 对某一个基点 $o$ 成立，等价于对一切基点成立：以 $o$ 为单位的乘法 $T(a, o, x)$ 由胡尔维茨定理就是八元数乘法，$T(o, y, o) = 2\langle o, y\rangle o - y = \bar{y}$，恒等式在 $o$ 处化为 $T(x, y, z) = (x\bar{y})z$；对任一另取的基点 $p$，右穆方恒等式 $((ua)v)a = u(ava)$ 取 $u = x\bar{p}$、$a = p$、$v = \bar{y}$ 给出 $\bigl((x\bar{p})(p\bar{y}p)\bigr)\bar{p} = x\bar{y}$，即 $p$ 处的恒等式；它在等距意义下选出八元数运算 $(a\bar{b})x$。对一切基点成立的这一恒等式，正是三元穆方环由各基点处的环恢复三元运算的关系（W. Bertram & M. Kinyon, [arXiv:1206.2222](https://arxiv.org/abs/1206.2222), 2012，文献结果）；这里补充的是：在上述度量假设下一个基点即足够，且只出现单位八元数。

**穆方性是推论（文献结果：Mal'cev 1955 与 Kuz'min 1971 的推论）。** 连通的实解析二结合环，若其切代数是马尔采夫代数，则它是穆方环：在典范坐标中乘法由坎贝尔—豪斯多夫级数给出，该级数满足形式的穆方恒等式（E. N. Kuz'min, *Algebra i Logika* **10**, 3–22, 1971），再由解析延拓推广到整个环。所以在李理论的路线上，第三步中弱结合情形的分类不需要穆方假设，需要的是解析性与二结合性，而上面的反例 (A)、(B) 说明二结合性不能从减弱的结合律推出；有双侧不变时，上面的圆度定理这两条都不需要，本项作为关于解析环的陈述保留。“拓扑环必为解析环”这一问题对一般的二结合环答案是否定的（K. H. Hofmann, *Math. Z.* **70**, 125–155, 1958，文献结果），圆度定理也不再需要它。

**被排除的 $\mathrm{SO}(3)$ 解（手工推导与内核验证结合）。** 分类中被唯一触零点条款排除的情形，是 $S^3/\{\pm 1\} \cong \mathrm{SO}(3)$ 上的 $\kappa'([x], [w]) = c(x, w)^2$：它满足法则 (I)、法则 (II) 的其余条款与往返律，$\mathbb{R}^4$ 的一组正交基给出四个两两正交的类。其中关于法则 (I)、(II) 的部分已由内核检查，而且更多：这个商连同迁移 $x y^{-1} z$ 与读数 $\langle x, w\rangle^2$（即 $c(x, w)^2$）是三元比较结构，非交换、链连通、触零、读数完备，读数可在 $\mathbb{R}^r$ 中实现当且仅当 $r \ge 10$，且每点至少有两个不同的触零点（[`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)）。所以它满足 [@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款中除“读数可在 $\mathbb{R}^5$ 中实现”以外的全部假设，却不同构于单位四元数模型：法则 (III) 的极小特征秩条款同样不可省（往返律与四个两两正交的类仍属手工推导）。在流形表述的非平凡连通载体上（不要求单连通），满足法则 (I)、(II) 与往返律的结构里，唯一触零点条款恰好排除这一个商；$\mathrm{SO}(3)$ 的中心没有二阶元，换成别的双侧迁移不变的读数也过不了这一条（[@rem-ch39-axiom-omega-round-trip-closing-law]）。

**提升克莱因四元群的圆周商（手工推导）。** 在 $J=\mathrm{SO}(3)$ 上，设 $Q\le J$、$f\colon Q\to J$ 是同态，且图作用 $x\mapsto f(q)xq^{-1}$ 自由。固定一条旋转圆周，令 $A$ 为其中可作 $r\ge1$ 次 $f$ 迭代的元素所成的子群。若 $A$ 中两个元素的第 $r$ 次像生成克莱因四元群 $V$，则 $f^r(A)=V$，因为 $A$ 交换，而与 $V$ 的三个非平凡半转均交换的旋转恰好构成 $V$。自由性迫使 $f$ 将定义域内的半转送到单位元，因为 $J$ 中任意两个半转共轭。因此，阶为 $2^k$ 的元素每迭代一次，阶便至少减去一个因子 $2$，故 $f^r$ 杀掉 $A[2^r]=\{x\in A:2^r x=0\}$。采用加法记号，满射 $f^r\colon A\to V$ 经 $A/(2A+A[2^r])$ 分解。

设 $T$ 为 $A$ 的挠子群，$B=A/T$。上述商到 $B/2B$ 的自然映射的核是 $T/(2T+T[2^r])$，因为 $T\cap2A=2T$。奇数阶部分可除以 $2$。圆周的 $2$-幂挠部分若阶无上界，则含有全部二进分数转角，倍增满射；若有上界，则为阶 $2^s$ 的循环群。因此只有在 $s>r$ 的有限情形，挠部分才为商增添一维。若 $A$ 含有全部二进分数转角，则 $B/2B$ 至少要有两个独立方向，故 $B$ 的有理秩至少为二。若 $A$ 是整条圆周，倍增满射，这种提升不可能出现。在 $r=1$、$Q=A$ 时，上述商的维数至少为二也是充分条件：任选到 $V$ 的线性满射，定义域中的半转均被送到单位元，其余非单位元的阶与像的阶不同，故图作用自由。
:::

::: {.example #ex-ch39-axiom-omega-dimension-sieve-and-gram-audit title="候选维数筛（d = 1 → 2 → 3 → 4/6/8）与三锚格拉姆正矢行列式精确有理数核验"}
我们对流形表述下的维数筛（母公理本身只比特征秩，不经过这一步，见 §39.1.2）与三点格拉姆正定判据做显式对账（手工推导与数值核算）：

1. **候选维数与非紧歧路穷举筛查**：
   - **$d = 1$（单连通实线 $\mathbb{R}$，及非单连通圆周 $S^1$）**：一维切空间括号 $[\mathbf{e}_1, \mathbf{e}_1] = 0$，$[x, y, z] = x - y + z = [z, y, x]$ 恒交换，违反法则 (III)；
   - **$d = 2$（单连通平面 $\mathbb{R}^2$、非交换仿射群 $\mathrm{Aff}^+(1, \mathbb{R})$，及非单连通环面 $T^2$）**：在任意双不变正定内积下 $\langle[\mathbf{e}_1, \mathbf{e}_2], \mathbf{e}_{1,2}\rangle = 0 \implies [\mathbf{e}_1, \mathbf{e}_2] = \mathbf{0}$，单连通双不变模型坍缩为交换平面 $\mathbb{R}^2$，而非交换群 $\mathrm{Aff}^+(1, \mathbb{R})$ 无双不变正定度规，全部出局（一般李代数形式见 [@thm-ch39-axiom-omega-invariant-form-low-dimension] 第 1 款）；
   - **$d = 3$（三元数原生场 $\mathbb{T}_3 \cong S^3(1)$ 唯一胜出）**：淘汰无双不变正定度规的海森堡群 $H_3(\mathbb{R})$、三维非交换可解群与 $\widetilde{\mathrm{SL}}(2, \mathbb{R})$ 后，唯一三维非交换单连通双不变流形为 $S^3(1)$（一般李代数形式见 [@thm-ch39-axiom-omega-invariant-form-low-dimension] 第 2 款），满足 $[\mathbf{e}_1, \mathbf{e}_2] = 2\mathbf{e}_3 \neq \mathbf{0}$、$[x, y, z] \neq [z, y, x]$、极小忠实格拉姆秩 $1 + 4 = 5$、$d\eta \equiv 0$ 且 $\partial S^3 = \emptyset$；
   - **$d \ge 4$（非紧 $\mathrm{SU}(2) \times \mathbb{R}$、可约 $S^3_L \times S^3_R$ 与紧单 $\mathrm{SU}(3)$）**：$d = 4$ 非紧候选 $\mathrm{SU}(2)\times\mathbb{R}$ 含冗余一维交换中心，$d = 6$ 可约候选 $S^3_L \times S^3_R$ 正交劈裂回两份独立三维三元数场，下一个紧单群 $\mathrm{SU}(3)$ 维数达 $d = 8$，均因维数严格大于 $d_{\min} = 3$ 被法则 (III) 筛除。
2. **三点测地格拉姆行列式精确有理核算**：
   沿单位 $S^3(1)$ 大圆取等步长三点 $\gamma(0), \gamma(\epsilon), \gamma(2\epsilon)$（$\kappa_{S^3}(\gamma(0), \gamma(\epsilon)) = \cos^2\frac{\epsilon}{2}$）：
   - 当 $\epsilon = 60^\circ = \frac{\pi}{3}$ 时，$f(60^\circ) = \frac{3}{4} = 0.75$，$f(120^\circ) = \frac{1}{4} = 0.25$，得 $\det\mathbf{G}_3(60^\circ) = \bigl(1 - \frac{1}{4}\bigr)\bigl(1 + \frac{1}{4} - \frac{9}{8}\bigr) = \frac{3}{4}\times\frac{1}{8} = \mathbf{\frac{3}{32}} = \mathbf{0.09375000 > 0}$（单步矢高 $v_\epsilon = 1 - \cos 60^\circ = \mathbf{0.50000000}$）；
   - 当 $\epsilon = 90^\circ = \frac{\pi}{2}$ 时，$f(90^\circ) = \frac{1}{2} = 0.50$，$f(180^\circ) = 0$，得 $\det\mathbf{G}_3(90^\circ) = (1 - 0)\times\frac{1}{2} = \mathbf{\frac{1}{2}} = \mathbf{0.50000000 > 0}$（单步矢高 $v_\epsilon = \mathbf{1.00000000}$），在开半周 $\epsilon \in (0, \pi)$ 内处处严格正定。
:::

---

**从母公理走向它的几何结论、量子投影模型、“没有之外”的条件、两阶关系场与 `0 · 1/2 · 1` 因果射流。** 看清了**无偏比较 $\implies$ 三维三元数 $\implies$ 极小圆弧 $\implies$ 无边界闭合场**是同一条无源三元母公理 $\mathrm{AXIOM}\text{-}\Omega$ 的四副面孔之后，接下来五节逐一察看：这副母体自身能推出什么，又在哪里需要另加前提。[§39.2 AXIOM-Ω 的几何结论与四组并列结果](ch39-s25-axiom-omega-five-tier-deduction-cascade.md) 写下单位四元数母模型的几何结论，再并列四组各有前提的结果；[§39.3 量子力学五条公设的三元数投影模型](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md) 由霍普夫商取得单比特射线，并在显式 `T1–T4` 桥接条件下把狄拉克—冯·诺依曼五条公设写成投影模型；[§39.4 三元数的场、波、粒读法与“没有之外”的条件](ch39-s27-self-contained-ternion-particle-and-no-exterior.md) 划定“没有之外”成立的精确范围：特征秩至多八时，保迁移、保读数的单位四元数副本就是整个比较结构，八不可改进（[@thm-ch39-axiom-omega-quaternion-model-maximality]）；[§39.5 二元配关系成三元场与两阶关系推未来](ch39-s28-dyad-relation-future-and-second-order-field.md) 由两支不共线切方向及其换位张满三维切空间，再选定一条两阶关系更新律；[§39.6 过去·现在·未来与 0 · 1/2 · 1 纯有理因果射流母矩阵](ch39-s30-past-present-future-rational-jet-triad.md)（承接 [§32.5](ch39-s29-constant-free-rational-axiom-omega.md) 的无常数有理重构）把时间因果相、微分射流阶与有理锚点对位成一座母矩阵，听它以 `0 · 1/2 · 1` 一拍接一拍地心跳。

::: {.viz src="axiom-omega-dimension-closure-sandbox" height="620"}
完整实验室：在“母公理读法”与“李群与正定核读法”双透镜间切换，在桥场景下沿 $x \to 1 \to z$ 拖动琥珀桥点 $o$，并调节三锚步长 $\varepsilon$ 与核选择器，逐一核验三元流群基点无关性、双不变正定度规排除海森堡群与 $\mathfrak{sl}(2,\mathbb{R})$、维数筛 $d = 1 \to 2 \to 3 \to 4/6/8$、三锚格拉姆正矢行列式与无边界嘉当三形式体闭合。冻结声明、文献归属、数值核算与模型边界在依据栏与理论抽屉中分层标注。
:::
