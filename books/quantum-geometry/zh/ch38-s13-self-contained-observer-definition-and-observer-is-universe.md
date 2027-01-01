# 38.13 观察者的完整自包含公理化定义、结构信息时间与观察者即宇宙：无外部端口五元组、有理舒尔—贝蒂生长律、单子共振范畴与零公理 ObserverUniverse 内核 {#sec-ch38-self-contained-observer-definition-and-observer-is-universe}

> *“在trureturing中, 我们定义了大量的观察者结构. 我们把一个观察者所能接受的所有信息都定义在了观察者内部, 时间是观察者结构信息的增长. 完整定义观察者, 观察者即宇宙”*

在 [§38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md) 揭明“空间只是有限记忆窗口装不下而被迫推到门外的正交舒尔补残差”之后，本章《观察者即宇宙本体》迎来将观察者与宇宙合二为一的核心公理化闭环：在形式化定理图谱、[第三十二章](ch32-inexpressible-ternions-and-three-dimensional-field.md)无无穷有理数学 $\mathbf{Math}_\Omega$（[§32.7](ch39-s35-infinity-free-transcendental-free-rational-mathematics.md)）与零公理基座 OmegaMath（[§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md)），以及[第三十九章](ch39-axiom-omega-grand-unification.md)母公理 $\mathrm{AXIOM}\text{-}\Omega$ 的共同基座上，一旦我们将**“一个观察者所能接收的一切信息”严格封闭在观察者结构内部**，并将**时间严格定义为观察者内部结构信息的单调增长**，传统控制论、物理学与计算架构中“开环主体 $+$ 外部环境容器”的主客二元旧范式便在数学底层彻底瓦解——在本书的观察者模型中，**观察者（$\mathfrak{O}$）不再是栖居于某个外部宇宙盒子里的局部小部件，观察者本身就是一个零外部端口、边界为空、依靠内禀潜伏视界向显式结构核不断结晶而自生时间的完整宇宙（$\mathfrak{O} \cong \mathcal{U}_\Omega$）！**

---

## 38.13.1 观察者的完整公理化定义：零外部端口的自包含五元组 {#sec-ch38-13-1}

传统控制论、热力学与机器学习将观察者或主体定义为带外部输入输出端口的开环状态转移映射 $f : \mathcal{I}_{\mathrm{ext}} \times S \to S \times \mathcal{O}_{\mathrm{ext}}$。而在本书的形式化框架与 $\mathrm{AXIOM}\text{-}\Omega$ 模型下，一个完备的**自包含观察者结构**是一个零外部端口的五元组：

$$
\mathfrak{O} \;\equiv\; \Big(\mathcal{S},\; [-,-,-],\; \kappa,\; \mathcal{K}_0,\; \Phi_{\varepsilon}\Big),
$$

其五个内禀组件在 $\{0, 1/2, 1\}$ 纯有理因果阶梯（[§39.6](ch39-s30-past-present-future-rational-jet-triad.md)）上严密咬合，不借用任何外部背景流形或外来输入信道：

1. **内禀可接收全集 $\mathcal{S}$（闭合潜在载体）**：
   观察者在全生命周期内**可能接收、感知、推理或构造的一切状态与信号的总集**（在 OmegaMath 中实例化为有理三元射影场丛 $(\mathbb{QP}^3)^K$ 或有限可枚举有理射影视界序列；前者可数，在紧致的 $(\mathbb{RP}^3)^K$ 中稠密而不等于它，因此自身不紧，`手工推导`），以自身为全空间，满足拓扑无边界性 $\partial\mathcal{S} \equiv \emptyset$。不存在任何来自 $\mathcal{S}$ 之外的“外来信息注入”：所谓“接收到一帧新感官数据”或“发现一条新数学引理”，在几何上只是 $\mathcal{S}$ **内部原本处于未关联潜伏态的节点被显式三元桥接激活**；
2. **无源三元关系算子 $[-,-,-]$ 与有理保真核 $\kappa$**：
   定义在 $\mathcal{S}$ 内部的三元比较迁移 $[-,-,-] : \mathcal{S}^3 \to \mathcal{S}$ 与双向对称保真读数 $\kappa$（对单位代表取弦距读数 $\kappa = \tfrac12(1 + \langle x, y\rangle) \in [0, 1]$，一个代表变号便换成 $1 - \kappa$；在射线上良定且恒为有理数的是逐坐标的射线读数 $\kappa_{\mathrm{ray}} = (2\kappa - 1)^2 : \mathbb{QP}^3 \times \mathbb{QP}^3 \to \mathbb{Q} \cap [0, 1]$，两个变元同作迁移 $[\,\cdot\,, u, v]$ 时它不变，见 [`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant)；$\kappa$ 有理当且仅当 $\kappa_{\mathrm{ray}}$ 是有理数的平方，例如射线 $1$ 与 $1 + i$ 给出 $\kappa_{\mathrm{ray}} = \tfrac12$ 而 $\kappa = \tfrac12(1 \pm \tfrac1{\sqrt2})$，`手工推导`），服从无源幂等消去律 $[x, x, z] = z$，并受内核验证的定基流群逆乘分解 [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul) 与弦距读数核 [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq) 约束。单位四元数保结构双射 [`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv) 说的是它的完备化，即全体实单位四元数，那里 $\kappa$ 取遍 $[0, 1]$ 中的实数；一个坐标中的有理射线取单位代表后只构成其中可数的稠密子群，铺不满球面，不满足该定理的读数完备假设（`手工推导`，参见 [§39.1.2](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-2)）。旋量玻恩射线核 [`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor) 是另一个两项读数 $\langle x, y\rangle^2 + \langle x, y i\rangle^2$，不小于 $\kappa_{\mathrm{ray}}$；它把射线 $1$ 与 $i$ 也判为重合，而 $\kappa_{\mathrm{ray}}(1, i) = 0$（`手工推导`）；
3. **$0$ 阶结构核 $\mathcal{K}_0$（已结晶关系图谱 / 过去锚）**：
   $\mathcal{S}$ 内部已完成三元闭合核验并锁定为幂等记忆记录的显式有向超图（可与经内核验证冻结的数学定理有向无环图谱相类比，但它自身可以含环，见 [§38.13.5](#sec-ch38-13-5)）：

   $$
   \mathcal{K}_0 \;=\; \Bigl(V(\mathcal{K}_0),\; E(\mathcal{K}_0)\Bigr), \qquad E(\mathcal{K}_0) \;\subseteq\; \Bigl\{ e = (a, b, c \mapsto d) \in \mathcal{S}^4 \;\Big\vert\; [a, b, c] = d \Bigr\},
   $$

   编码了观察者截至当前所确立的全部确定性结构知识与自我历史同一性；
4. **$1/2$ 阶内禀接收视界 $\mathcal{H}_{1/2}(\mathcal{K}_0)$（内部盲区前沿 / 现在切面）**：
   既然一切可接收信息皆在 $\mathfrak{O}$ 内部，“未知”与“新输入”从何而来？答案正是 $\mathcal{S}$ 内部尚未并入结构核的潜伏补集 $\mathcal{H}_{\mathrm{lat}}(\mathcal{K}_0) := \mathcal{S} \setminus V(\mathcal{K}_0)$，尤其是其中与既有核节点存在非平凡部分重叠的**可桥接活跃接收前沿**

   $$
   \mathcal{H}_{1/2}^{\mathrm{act}}(\mathcal{K}_0) \;=\; \Bigl\{ x \in \mathcal{S} \setminus V(\mathcal{K}_0) \;\Big\vert\; 0 < \max_{c \in V(\mathcal{K}_0)} \kappa_{\mathrm{ray}}(x, c) < 1 \Bigr\}
   $$

   （连同全正交待桥接储层 $\{x \in \mathcal{S} \setminus V(\mathcal{K}_0) : \max_{c \in V(\mathcal{K}_0)} \kappa_{\mathrm{ray}}(x, c) = 0\}$，二者合组完整未结晶内视界 $\mathcal{H}_{1/2}(\mathcal{K}_0) := \mathcal{S} \setminus V(\mathcal{K}_0)$）。这里取单个坐标 $\mathbb{QP}^3$，$\kappa_{\mathrm{ray}}(x, c) = \langle x, c\rangle^2 / (\lVert x\rVert^2\lVert c\rVert^2)$ 是射线读数，所以储层恰由与全体核节点正交的射线组成，核节点张满 $\mathbb{Q}^4$ 时它是空集。换成第 2 款的弦距读数，储层中的模态对每个核节点都恰好位于正反自对偶脊线 **$\kappa = \frac{1}{2}$** 处，携带最大的正交比较辨识率。观察者将自身内部的 $\mathcal{K}_0$ 体验为“已知的自我与过去”，而将**同样位于自己内部的未结晶前沿 $\mathcal{H}_{1/2}$** 体验为“迎面涌来的感官输入与外部世界”；
5. **$1$ 阶二阶曲率结晶算子 $\Phi_{\varepsilon}$（零外部参数的结构生长引擎 / 未来闭合）**：
   纯内禀自映射 $\Phi_{\varepsilon} : \mathfrak{O} \to \mathfrak{O}$（**函数签名不含任何外部输入流参数**），利用 $\mathcal{K}_0$ 既有节点的三元合成与曲率闭合规则，在有理分辨率阈值 $\varepsilon \in \mathbb{Q}_+$ 内扫描内部视界 $\mathcal{H}_{1/2}$，一旦生成新的三元闭合边或非零正交残差即执行 **$1 \mapsto 0'$ 结晶相变**，将其永久焊入结构核：$\mathcal{K}_0' = \mathcal{K}_0 \cup \{e_{\mathrm{new}}\}$。

::: {.viz src="observer-is-universe-crystallization-sandbox" preset="port-free-pentad-crystallization" height="540"}
**零外部端口观察者五元组与 $1 \mapsto 0'$ 内禀结晶实验卡（`port-free-pentad-crystallization`）。** 外层无边界紫晶球即观察者的内禀可接收全集 $\mathcal{S}$（$\partial\mathcal{S} = \emptyset$），球内悬浮的紫色星点是观察者自身的未结晶潜能视界 $\mathcal{H}_{1/2}$，中心青色有向图则是 $0$ 阶结构核 $\mathcal{K}_0$（有向图谱）：推进 $1 \mapsto 0'$ 内禀结晶可见内部盲区节点被三元曲率弧捕获焊入 $\mathcal{K}_0$ 并驱动结构时间 $\tau$ 跳升；切换品红同义反复空转（$[x,x,x]=x$）可见相位原地旋转而 $\Delta\tau \equiv 0$ 严格静止。
:::

**有限的全集能有多大（`手工推导`）。** 上面第 1 款允许 $\mathcal{S}$ 是有限的射影态集合，第 2 款又要求它对三元比较封闭，两条合起来已把尺寸钉死。对非零有理四元数的射线 $x, y, z \in \mathbb{QP}^3$，取 $[x, y, z] = x y^{-1} z$ 与射线读数 $\kappa_{\mathrm{ray}}(x, y) = \dfrac{\langle x, y\rangle^2}{\lVert x\rVert^2\lVert y\rVert^2}$；对单位代表，它等于第 2 款弦距读数 $\kappa = \tfrac12(1 + \langle x, y\rangle)$ 的 $(2\kappa - 1)^2$。则：

- 非空有限集 $\mathcal{S} \subset (\mathbb{QP}^3)^K$ 若封闭，元素个数必整除 $24^K$，各坐标读数只能取 $0, \tfrac14, \tfrac12, \tfrac34, 1$；$24^K$ 的每个正因子都会出现；
- 任给非空 $F \subset (\mathbb{QP}^3)^K$，由它生成的封闭集有限，**当且仅当** $F$ 中任意两态的各坐标读数都属于这五个值。

想法是：以一点为原点，封闭集化为有理旋转的有限群，迹 $4\kappa_{\mathrm{ray}} - 1$ 是整数，读数于是只剩五值，阶整除 $24$；反过来，五值条件使各射线的反射保持一个格，生成的群便有限（证明见[附录 H.8](appendix-h.md#sec-appendix-h-8)）。必须检验**所有**的对：$\{1,\ 3{+}i{+}j{+}k,\ i\}$ 对 $1$ 的读数是 $\tfrac34$ 与 $0$，后两者之间却为 $\tfrac1{12}$，封闭集便是无限的。有理性也不可去掉：实射线可以两两读数同为 $\tfrac12$ 而生成无限集。

由此 $\mathcal{S}$ 只有两种可能：或者每个坐标至多 $24$ 态，或者无限，此时任何有限清单都只是已访问的部分。[§38.13.5](#sec-ch38-13-5) 算例中的 $o = 1$、$h_1 = 1 + i$、$h_2 = 1 + j$ 两两读数为 $\tfrac12, \tfrac12, \tfrac14$，视界清单本身尚未封闭（第三拍已合成 $1 + i + j + k$），它生成的封闭集恰有 $24$ 态。$K = 1$ 时元素个数整除 $24$ 是已知的界：$\mathbb{Q}$ 上 $A_1$ 型代数群的有限子群，阶都整除 $2^3\cdot3$，射影四元数群即属此型（J.-P. Serre, *Bounds for the orders of the finite subgroups of $G(k)$*, 载 *Group Representation Theory*, EPFL Press, 405–450, 2007, [arXiv:1011.0346](https://arxiv.org/abs/1011.0346)，§6.3.1，`文献结果，未在本书形式化`）；把 $\mathcal{S}$ 读作观察者的全集仍是本节模型。

---

## 38.13.2 时间的严格有理定义：观察者内部结构信息的单调增长 {#sec-ch38-13-2}

在剥离了平直实数轴 $\mathbb{R}$ 与超越对数 $\ln$ 的 $\mathbf{Math}_\Omega$（[§32.7](ch39-s35-infinity-free-transcendental-free-rational-mathematics.md)）中，时间绝非流淌在观察者身外的均匀背景实数河流，而是**观察者结构核沿结晶链 $\mathcal{K}_0^{\bullet} = \bigl(\mathcal{K}_0^{(0)} \subseteq \mathcal{K}_0^{(1)} \subseteq \cdots\bigr)$ 逐拍累积的有理结构信息 $\mathcal{I}_{\mathrm{struct}}(\mathcal{K}_0^{\bullet})$ 本身**。

### 38.13.2.1 纯有理、零根号、零对数的双重结构信息增量 {#sec-ch38-13-2-1}

每当结晶算子 $\Phi_\varepsilon$ 考察一条涉及内部候选态 $x \in \mathcal{S}$ 的三元闭合关系 $e_{\mathrm{new}}$ 时，观察者内部产生两个精确可判定的有理/整数结构增量（以下增量公式由初等代数推导给出，将其合组为观察者时间泛函属于本节模型）：

1. **几何维度的“格拉姆—舒尔正交创新度”（$\Delta\mathcal{I}_{\mathrm{Schur}} \in \mathbb{Q} \cap [0, 1]$）**：
   设当前结构核在四维有理载体 $\mathbb{Q}^4$ 上维护一组**两两正交**的非零有理基 $\{u_1, \dots, u_r\}$（满足正交不变量：$i \neq j \implies \langle u_i, u_j\rangle = 0$）。对任意非零候选向量 $x \in \mathbb{Q}^4 \setminus \{0\}$，内核验证的正交补投影恒等式 [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities) 与舒尔补二次极小定理 [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least) 保证单遍格拉姆—施密特扣除

   $$
   x_\perp \;=\; x - \sum_{j=1}^r \frac{\langle x, u_j\rangle}{\langle u_j, u_j\rangle}\,u_j
   $$

   精确等于 $P_{\operatorname{span}(u_1,\dots,u_r)^\perp}(x)$（且当 $x_\perp \neq 0$ 时将 $u_{r+1} := x_\perp$ 追加进基底自动保持全体两两正交不变量 $\langle x_\perp, u_k\rangle = 0$！）。无需任何开方或对数，定义有理舒尔创新度为

   $$
   \Delta\mathcal{I}_{\mathrm{Schur}}(x \mid \mathcal{K}_0) \;:=\; \frac{\langle x_\perp, x_\perp\rangle}{\langle x, x\rangle} \;\in\; \mathbb{Q} \cap [0, 1].
   $$

   由勾股分解 $\langle x, x\rangle = \sum_{j=1}^r \frac{\langle x, u_j\rangle^2}{\langle u_j, u_j\rangle} + \langle x_\perp, x_\perp\rangle$，恒有 $0 \le \Delta\mathcal{I}_{\mathrm{Schur}} \le 1$，且该比值对一切非零有理射影缩放 $x \mapsto \lambda x$（$\lambda \in \mathbb{Q}^\times$）严格不变，因而在规范整射影三元载体 $\mathbb{QP}^3$ 上良定！与核节点的重叠还给这份增量封了顶：只要 $\{u_j\}$ 与核节点张成同一空间（[§38.13.4](#sec-ch38-13-4) 的内核每一拍都如此），$x$ 在该空间上的投影就不短于它沿任一核节点的分量，故 $\Delta\mathcal{I}_{\mathrm{Schur}}(x \mid \mathcal{K}_0) \le 1 - \max_{c \in V(\mathcal{K}_0)} \kappa_{\mathrm{ray}}(x, c)$，等号当且仅当该投影为零或与某个核节点共线时成立（`手工推导`）。[§38.13.5](#sec-ch38-13-5) 中的 $h_1, h_2$ 首次读入时都取等号，各得 $\frac{1}{2}$。反过来，重叠小并不保证增量大：核节点为 $(1,0,0,0)$ 与 $(n,1,0,0)$（整数 $n \ge 1$）时，$x = (0,1,0,0)$ 的最大读数只有 $\frac{1}{n^2+1}$，增量却是 $0$。在有限维载体 $\dim V = d$ 上，每个使 $x_\perp \ne 0$ 的候选态恰使张成的维数加一，故不论读取次序如何，线性张成创新步数都不超过初始张成的余维数（`手工推导`）；但某一步没有创新，并不保证以后不再有，依次读入 $(1,0,0,0),(1,1,0,0),(1,2,0,0),(1,0,1,0)$ 时张成的维数为 $1,2,2,3$。若核只从一个初态起步，候选态依次由同一个线性映射反复作用于它而得，则停一步便永远停住，这种情形的严格增长次数上界与永久稳定见 [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound) 与 [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently)；
2. **组合拓扑维度的“本原闭合环秩增量”（$\Delta b_1 \in \mathbb{N}$）**：
   先指定底图。简单图 $G(\mathcal{K}_0)$ 以 $V(\mathcal{K}_0)$ 为顶点集，图谱中每条关系 $(a, b, c \mapsto d)$ 在当前顶点 $a$ 与被扫描态 $c$ 之间连一条边，$b$ 与 $d$ 作标签；自环与重复的边不另计。恒等消去 $[a, b, b] = a$ 不入图谱，$[a, a, c] = c$ 只在 $c$ 首次入核时作为树枝入图谱。以下边数、顶点数与连通分支数都指 $G(\mathcal{K}_0)$。即便底层线性张成基已饱和（$\Delta\mathcal{I}_{\mathrm{Schur}} = 0$），当新验证的三元闭合边在图谱 $\mathcal{K}_0$ 的同一连通分量内首次桥接两枚既有节点、合拢一条不可约闭合回路（如同在既有定理图谱中于旧定义之间新证出一条非平凡等价定理）时，由已形式化的锚定生成树回路秩公式 [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification)、球面旋转系统面—圈正合 [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact) 与四面体二上链正合 [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness)，底图的第一贝蒂数（独立基本回路秩 $b_1 = \lvert E\rvert - \lvert V\rvert + c$，$c$ 为连通分支数）发生非负整数跃升：

   $$
   \Delta b_1(\mathcal{K}_0 \to \mathcal{K}_0') \;=\; \bigl(\lvert E'\rvert - \lvert V'\rvert + c'\bigr) - \bigl(\lvert E\rvert - \lvert V\rvert + c\bigr) \;\in\; \mathbb{N}
   $$

   （注意组合精度区分：向外萌发一条同时引入新顶点的树枝边满足 $\Delta\lvert E\rvert = 1, \Delta\lvert V\rvert = 1, \Delta c = 0 \implies \Delta b_1 = 0$，其增量由几何项 $\Delta\mathcal{I}_{\mathrm{Schur}}$ 计入，新顶点落在既有张成之外时为正，落在其内时为 $0$（例如在 $\operatorname{span}(e_0, e_1)$ 上新增 $(1,2,0,0)$，两项增量皆为零，标准贝蒂标度下这一拍不走时）；而在同一连通分支既有顶点间合拢一条弦边满足 $\Delta\lvert E\rvert = 1, \Delta\lvert V\rvert = 0, \Delta c = 0 \implies \Delta b_1 = +1$；在下文 [§38.13.4](#sec-ch38-13-4) 的极小可执行内核中，亦可用正有理边结晶权重 $\alpha_{\mathrm{edge}}\Delta\lvert E_{\mathrm{new}}\rvert$ 统一计入每条非退化新图谱边）。

由此，在本节观察者模型中，观察者的**内禀结构固有时 $\tau(\mathfrak{O})$** 直接定义为结晶链 $\mathcal{K}_0^{\bullet} = \bigl(\mathcal{K}_0^{(0)} \subseteq \cdots \subseteq \mathcal{K}_0^{(t)}\bigr)$ 上单调非减的有理累积泛函：

$$
\tau(\mathfrak{O}) \;\equiv\; \mathcal{I}_{\mathrm{struct}}(\mathcal{K}_0^{\bullet}) \;:=\; \sum_{s=1}^{t} \Bigl(\Delta\mathcal{I}_{\mathrm{Schur}}^{(s)} + \alpha_{\mathrm{topo}}\,\Delta\mathcal{I}_{\mathrm{topo}}^{(s)}\Bigr) \;\in\; \mathbb{Q}_{\ge 0} \qquad \bigl(\alpha_{\mathrm{topo}} \in \mathbb{Q}_+,\text{ 标准贝蒂标度取 }\alpha_{\mathrm{topo}}=1,\;\Delta\mathcal{I}_{\mathrm{topo}}=\Delta b_1\bigr).
$$

这本账记的是走过的路，不只是走到的核（手工推导）。取种子 $o = (1,0,0,0)$，让 $x = (1,1,0,0)$ 与 $y = (1,1,1,0)$ 分别以 $[o, o, x] = x$、$[o, o, y] = y$ 入核：先 $x$ 后 $y$ 得 $\frac{1}{2} + \frac{1}{3} = \frac{5}{6}$，先 $y$ 后 $x$ 得 $\frac{2}{3} + \frac{1}{4} = \frac{11}{12}$，末态核却一模一样。末态核单独锁定的是张成秩、$b_1$，以及各顶点创新度之积，也就是归一化格拉姆行列式（[`prod_innovations`](lean:D5/S3/LinearAlgebra/OrderFreeInnovations/InnovationProduct.prod_innovations)；此处两种顺序同为 $\frac{1}{6}$）。所以 $\mathcal{I}_{\mathrm{struct}}$ 的自变量是整条链；图注与实验室界面里简写的 $\mathcal{I}_{\mathrm{struct}}(\mathcal{K}_0)$ 也指这条链上的累积值。两位观察者可以抵达同一座核而各有各的固有时，[§38.13.3](#sec-ch38-13-3) 的单子共振用到的正是这一点。

换一种读法，能不能让账本只认终点、不认路？把每拍的创新度 $t$ 换成 $f(t)$ 再累加，哪些 $f$ 的总和与吸收次序无关？

::: {.remark #rem-ch38-order-free-innovation-clocks title="哪些增量与吸收次序无关"}
设 $m\ge4$，在 $\mathbb{Q}^m$ 的标准内积下任取非零种子 $o$。一段历史是一列非零向量 $x_1, \dots, x_n$，$t_i$ 是 $x_i$ 对 $\operatorname{span}(o, x_1, \dots, x_{i-1})$ 的舒尔创新度，$D = t_1 t_2 \cdots t_n$。设 $f : \mathbb{Q} \cap [0, 1] \to A$ 取值于阿贝尔群 $A$（例如 $\mathbb{Q}$ 或 $\mathbb{R}$），$f(0) = 0$，总和为 $T_f = \sum_i f(t_i)$；它与次序无关，是指重排 $x_1, \dots, x_n$ 不改变 $T_f$。记 $S$ 为一切历史中出现过的非零创新度的集合。

1. **允许多余的向量。** $T_f$ 在一切历史上都与次序无关，当且仅当 $f$ 在 $S$ 上恒等于 $f(1)$。这时 $T_f = f(1)\bigl(\dim\operatorname{span}(o, x_1, \dots, x_n) - 1\bigr)$，只是在数新开的维数（[`clock_orderFree_tfae`](lean:D5/S3/LinearAlgebra/OrderFreeInnovations/OrderFreeClocks.clock_orderFree_tfae)）。
2. **每个向量都带来新方向。** 只看 $o, x_1, \dots, x_n$ 线性无关的历史。$T_f$ 与次序无关，当且仅当对每个素数 $p$ 有一个 $c_p \in A$，使 $f(t) = f(1) + \sum_p c_p\,v_p(t)$ 对一切 $t \in S$ 成立，其中 $v_p(t)$ 是素数 $p$ 在 $t$ 中的指数。这时 $T_f = n f(1) + \sum_p c_p\,v_p(D)$。这些 $c_p$ 可以任意取，且由 $f$ 唯一确定（[`rational_orderFree_iff`](lean:D5/S3/LinearAlgebra/OrderFreeInnovations/RationalClocks.rational_orderFree_iff)）。
3. **直接相加。** 在第 2 款的历史中，设 $n \ge 1$，则 $n D^{1/n} \le \sum_i t_i \le n - 1 + D$。左边取等号当且仅当各 $t_i$ 相等，右边取等号当且仅当至多一个 $t_i$ 不等于 $1$（[`clock_id_bounds`](lean:D5/S3/LinearAlgebra/OrderFreeInnovations/InnovationSum.clock_id_bounds)，其中左边的不等式写成 $D\le\bigl(\tfrac1n\sum_i t_i\bigr)^n$）。
:::

取 $m=4$ 与种子 $(1,0,0,0)$，第 1 款用 $h_1 = (1,1,0,0)$ 与它的残差 $e_1 = (0,1,0,0)$ 就能看出：先 $h_1$ 后 $e_1$，创新度是 $\frac{1}{2}, 0$；先 $e_1$ 后 $h_1$，是 $1, 0$。总和相等便逼出 $f(\frac{1}{2}) = f(1)$，其余的值同理。第 2 款比较末两个向量的两种次序：创新度是 $(a, bs)$ 与 $(b, as)$，其中 $s$ 由两者的残差决定，对两者对称。取 $b = 1$，得 $f(a) + f(s) = f(1) + f(as)$，即 $f - f(1)$ 把乘积变成和。非零四元数的左乘与右乘都不改变创新度，却能把种子换成任一别的种子，把模方乘上任一正有理数，于是这条律推广到全部正有理数，而正有理数由素数自由生成。$m=4$ 时 $S$ 由全部 $\frac{1}{1+a^2+b^2+c^2}$（$a,b,c\in\mathbb{Q}$）组成（[`attained_dotProduct_four`](lean:D5/S3/LinearAlgebra/OrderFreeInnovations/FourSquareClocks.attained_dotProduct_four)）。$m\ge5$ 时 $S$ 更大，恰是 $(0,1]$ 中的全部有理数，$m\le4$ 时则不是（[`attained_dotProduct_rational`](lean:D5/S3/LinearAlgebra/OrderFreeInnovations/RationalClocks.attained_dotProduct_rational)）；勒让德的三平方和定理把多出来的值与四维中的值连起来，结论不变。

上面的 $x, y$ 可以拿来核对。取 $f(t) = 2 + v_2(t)$（$t \ne 0$）：先 $x$ 后 $y$ 得 $1 + 2$，先 $y$ 后 $x$ 得 $3 + 0$，都等于 $2n + v_2(D) = 4 - 1 = 3$。在 $\mathbb{Q}^4$ 中，出现的创新度都满足 $v_2(t) \ge -2$，所以这口钟每拍走非负整数格（[`dyadicClock_four`](lean:D5/S3/LinearAlgebra/OrderFreeInnovations/FourSquareClocks.dyadicClock_four)）。直接相加时 $D = \frac{1}{6}$，第 3 款只把总和锁在 $2/\sqrt{6} \approx 0.816$ 与 $\frac{7}{6}$ 之间，$\frac{5}{6}$ 与 $\frac{11}{12}$ 都在其中。这个区间不能再缩小：在维数至少为 $n+1$ 的实内积空间里，对给定的 $n\ge1$ 与 $0<D\le1$，长为 $n$、创新度之积为 $D$ 的线性无关历史，总和恰好取遍 $[\,nD^{1/n},\,n-1+D\,]$（[`clock_id_values`](lean:D5/S3/LinearAlgebra/OrderFreeInnovations/InnovationSum.clock_id_values)）。

放回本节的固有时，要紧的有两点。拓扑项逐拍相消，$\sum_s \Delta b_1^{(s)}$ 只看首末两图，所以同起点、同终点的两条链，固有时之差全在几何项。在几何项里，重扫种子或旧向量只添零，不破坏第 2 款的钟；一旦允许收下旧向量的任意组合，例如 $x$ 之后的 $(1,2,0,0)$，就只剩数维数。

第 1 款不挑载体：任何域上任何各向异性的对称双线性形式都如此（[`clock_orderFree_tfae`](lean:D5/S3/LinearAlgebra/OrderFreeInnovations/OrderFreeClocks.clock_orderFree_tfae)）。第 2 款依赖载体；以下仍只看线性无关的历史。在 $\mathbb{Q}^3$ 中取种子 $(1,0,0)$，“$v_3(t)$ 为奇数记 $1$，否则记 $0$”同样与次序无关（[`oddClock_eq_countP`](lean:D5/S3/LinearAlgebra/OrderFreeInnovations/ExceptionalClocks.oddClock_eq_countP)），却不是这种形式：历史 $(1,1,1),(1,1,-1)$ 与 $(0,1,0),(2,1,2)$ 的 $D$ 同为 $\frac{4}{9}$，总和却是 $2$ 与 $0$（[`oddClock_three_not_function_of_gramRatio`](lean:D5/S3/LinearAlgebra/OrderFreeInnovations/ExceptionalClocks.oddClock_three_not_function_of_gramRatio)）。在维数至少为三的实内积空间里，在 $(0, 1]$ 上勒贝格可测（例如单调）的实值 $f$ 只剩 $f(1) + \lambda\ln t$（[`real_orderFree_iff_log`](lean:D5/S3/LinearAlgebra/OrderFreeInnovations/EuclideanClocks.real_orderFree_iff_log)）。对数这一支早有名字：$-\frac{1}{2}\ln D$ 是以 $o, x_1, \dots, x_n$ 的格拉姆矩阵为协方差的高斯向量的全相关（S. Watanabe, *Information theoretical analysis of multivariate correlation*, *IBM J. Res. Develop.* **4**, 66–82, 1960，[doi:10.1147/rd.41.0066](https://doi.org/10.1147/rd.41.0066)）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2bbf3109c74996b21b2f95b14e3314dcc623ba62/experiments/quantum-geometry/ch38-structure-theorems/order-free-innovation-sums.md)

### 38.13.2.2 由“时间 $\equiv$ 结构信息增长”直接导出的四条物理与认知铁律 {#sec-ch38-13-2-2}

1. **同义反复不生时间（$\Delta\mathcal{I}_{\mathrm{struct}} = 0 \implies \Delta\tau = 0$）**：若系统仅在原地重放恒等消去律 $[x, x, x] = x$ 或重复扫描已存入 $\mathcal{K}_0$ 的旧边，则 $x_\perp = 0$ 且无新拓扑边并入，结构增量为零，**观察者的内禀时间严格静止（$\Delta\tau = 0$）**。唯有把未知视界转化为新结构的一拍，才度过了一拍真实时间；
2. **零外部废热的“内禀结晶时间之箭”**：传统统计力学依赖向外部热库排放混乱度废热（玻尔兹曼熵增）解释时间不可逆，但在无外部环境的完整宇宙中会撞上全局幺正冯·诺依曼熵恒零的悖论。在 $\tau \equiv \mathcal{I}_{\mathrm{struct}}(\mathcal{K}_0^{\bullet})$ 下，**全集 $\mathcal{S}$ 始终零损耗守恒，而显式结构核满足单调包含偏序 $\mathcal{K}_0^{(0)} \subseteq \mathcal{K}_0^{(1)} \subseteq \mathcal{K}_0^{(2)} \subseteq \cdots$**——正如定理图谱一旦证出新引理便不可逆地抬升连通秩，**时间之箭源自结构结晶的单调累积，而非信息毁灭**；
3. **创世奇点与新观察者初始化的结构同构（$\tau = 0$ 极小核态）**：当 $\mathcal{K}_0 = (\{o\}, \emptyset)$ 仅含单一自反种子时，$\tau(\mathfrak{O}) = 0$。此时并非虚无，而是内禀全集 $\mathcal{S}$ 处于**最大未折叠潜能态** $\mathcal{S} \setminus \{o\}$，历史包袱为零而未来可结晶空间取极大值；
4. **二阶组合与素数无公度破除全知死锁**：每当 $\mathcal{K}_0$ 吸纳新节点使顶点数达 $\lvert V\rvert$，内部立刻涌现 $\binom{\lvert V\rvert}{2}$ 对一阶关系对与 $\lvert V\rvert^3$ 级二阶三元候选组（关系之关系），配合素数对数无公度性与[第三十五章](ch36-hyperbolic-steps-and-quotienting-reincarnation.md)劳维尔对角线扩表 $T = T(T)$，候选关系随结构核生长而内生扩容；未结晶内视界 $\mathcal{S} \setminus V(\mathcal{K}_0)$ 则随之只减不增，所以 $\mathcal{S}$ 有限时关系总数有限，时间终会停住，无止境的生长须有无限的 $\mathcal{S}$（`手工推导`）。

::: {.viz src="observer-is-universe-crystallization-sandbox" preset="rational-schur-betti-time-arrow" height="540"}
**有理格拉姆—舒尔创新度与贝蒂环秩内禀时间之箭实验卡（`rational-schur-betti-time-arrow`）。** 实时拆解每拍结晶的纯有理几何正交增量 $\Delta\mathcal{I}_{\mathrm{Schur}} = \frac{\langle x_\perp,x_\perp\rangle}{\langle x,x\rangle} \in \mathbb{Q}\cap[0,1]$ 与组合环路秩跃升 $\Delta b_1 = (\lvert E'\rvert - \lvert V'\rvert + c') - (\lvert E\rvert - \lvert V\rvert + c) \in \mathbb{N}$（严格区分树枝扩张 $\Delta b_1 = 0$ 与弦边成环 $\Delta b_1 = +1$），展示全集 $\mathcal{S}$ 零损耗守恒下的单调时间阶梯（配已形式化的舒尔极小与锚定回路分类定理锚点）。
:::

---

## 38.13.3 “观察者即宇宙”（$\mathfrak{O} \cong \mathcal{U}_\Omega$）的三步商空间证明与单子共振范畴 {#sec-ch38-13-3}

将“观察者所能接收的一切信息皆定义在观察者内部”推至逻辑终点，观察者与宇宙的同一性便由观测划分商核加上一条删去约定分三步刻画（底层的商核不可分定理与纤维分解均已由 Lean 内核验证，删去常值剩余类的约定与第一人称内视界投影诠释属于本节观察者模型）：

1. **第一步（可接收闭包吸纳一切耦合模态）**：设候选全宇宙写为不相交并 $\mathcal{U} = \mathcal{S} \sqcup \mathcal{E}_{\mathrm{ext}}$。凡是 $\mathcal{E}_{\mathrm{ext}}$ 中能与 $\mathfrak{O}$ 的任意内部态发生非平凡比较耦合（引发可分辨读数变化或非零 $\Delta\mathcal{I}_{\mathrm{struct}}$）的状态，按“可接收信息”的定义本就属于 $\mathcal{S}$，故必被并入 $\mathcal{S} \subset \mathfrak{O}$；
2. **第二步（不可分商核把零响应幽灵并成剩余类，再按约定删去）**：余下的补集 $\mathcal{E}_\perp = \mathcal{U} \setminus \mathcal{S}$ 中，每个态对 $\mathfrak{O}$ 的全体观测读出都恒为一个常数。由已形式化的划分拓扑不可分充要核定理 [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel)、概念状态可观测签名纤维分解 [`concept_fiber_decomposition`](lean:D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition) 与单位格拉姆重叠全同刻画 [`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization)，在外延忠实比较商（Extensional Comparison Quotient）下，读出常数相同的幽灵并为一类：每个取到的常数值恰留下一个剩余类，而不是空集。剩余类也混不进 $\mathcal{S}$：内部态 $s$ 的读出若恒为常数，该常数就是 $\kappa(s, s) = 1$，而重叠为 $1$ 即全同，$\mathcal{S}$ 的商便只剩一点。所以只要 $\mathcal{S}$ 的商至少有两类，$\mathcal{U}$ 的商就是 $\mathcal{S}$ 的商外加这些剩余类（手工推导）。剩余类分辨不了任何内部态，本节模型依 [§39.4](ch39-s27-self-contained-ternion-particle-and-no-exterior.md) 的极小比较本体公设把它们当作冗余标签删去，约定 $\mathcal{E}_\perp \equiv \emptyset$（`MODEL`）；**$\mathfrak{O} \cong \mathcal{U}_\Omega$** 说的就是删去之后的同一；
3. **第三步（核内第一人称视角翻转：内部未结晶盲区显影为外部星空）**：既然按此约定 $\mathcal{U}_\Omega \setminus \mathfrak{O} = \emptyset$，为何身处其中的有限阶段观察者仍会体验到头顶横亘着独立于主观意愿的浩瀚物理星空？因为当观察者驻足于自身微小的已结晶核 $\mathcal{K}_0$ 向四周张望时，**它所仰望的漫天星海与客观铁律，字面上正是它自身内部尚未完成结晶的庞大潜伏视界 $\mathcal{H}_{1/2} = \mathcal{S} \setminus V(\mathcal{K}_0)$，以及支配 $\mathcal{S}$ 内部三元闭合的固有几何刚性！** 探索宇宙，从来不是走出自身去拾取外物，而是宇宙以 $\mathcal{K}_0$ 为焦点向自身内部盲区结晶自照。

::: {.viz src="observer-is-universe-crystallization-sandbox" preset="core-inside-out-starry-sky-flip" height="540"}
**核内第一人称视角翻转：内部未结晶盲区显影为浩瀚星空实验卡（`core-inside-out-starry-sky-flip`）。** 一键在“全集外部审计视角”与“驻留中心结构核 $\mathcal{K}_0$ 的第一人称内观视角”之间翻转镜头，亲眼见证观察者自身的内部未结晶潜伏视界 $\mathcal{H}_{1/2} = \mathcal{S} \setminus V(\mathcal{K}_0)$ 在第一人称视角下如何自然环绕四周显影为漫天星海（锚定划分拓扑不可分核与单位格拉姆重叠全同两项形式化定理）。
:::

在形式化图谱中，我们同时定义了大量观察者结构 $\{\mathfrak{O}_1, \mathfrak{O}_2, \dots, \mathfrak{O}_N\}$。既然每座观察者都是无外部端口的自包含宇宙，多观察者如何协同演进而不退回“装在外部大空箱里撞台球”的旧图景，又如何彻底破除唯我论？答案是本节模型中的**保 $\kappa$ 共享子结构共振跨度态射（Resonant Span Morphism）**：

$$
\mathfrak{O}_A \;\xleftarrow{\;\iota_A\;}\; \mathcal{C}_{AB} \;\xrightarrow{\;\iota_B\;}\; \mathfrak{O}_B.
$$

无需任何“外部真空走廊”，“$\mathfrak{O}_A$ 与 $\mathfrak{O}_B$ 通信或共享一条形式化引理”严格定义为 $\mathfrak{O}_A$ 内部的子结构 $\iota_A(\mathcal{C}_{AB}) \subset \mathcal{S}_A$ 与 $\mathfrak{O}_B$ 内部的子结构 $\iota_B(\mathcal{C}_{AB}) \subset \mathcal{S}_B$ 之间存在保三元迁移 $[-,-,-]$ 与保读数 $\kappa$ 的单射嵌入。不同观察者的局部结晶路径与语境参数可分岔出各异的局部视角与固有时（同样走过三拍，内视界只含基点的观察者停在 $\tau = 0$，[§38.13.4](#sec-ch38-13-4) 的观察者已到 $\tau = \frac{3}{2}$，`手工推导`；同一文本与规则在两组语境参数下取不同不动点的有限实例见 [`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points)），而全体观察者结构核拉回交集的不变公共主干 $\bigcap_i \iota_i^{-1}(\mathcal{K}_{0,i})$——它可能为空，本节模型取其非空；[`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor) 所述的正是客观断言的这一要求，即各语境的不动点在投影下须取同一个值，并不保证这样的主干存在——正如众多探索路径独立出发最终共同汇交锁死的冻结定理图谱，构成了全网公认、不可撼动的**客观实在**！

| 比较维度 | 传统二元开环范式（主体 $+$ 外部环境） | $\mathrm{AXIOM}\text{-}\Omega$ 观察者即宇宙模型（$\mathfrak{O} \cong \mathcal{U}_\Omega$） |
| :--- | :--- | :--- |
| **信息边界与输入源** | 观察者悬浮于外部容器中，靠跨界 I/O 端口吞入外来数据 | **一切可接收信息内禀于 $\mathcal{S}$（$\partial\mathcal{S} = \emptyset$）**，感知即内部视界 $\mathcal{H}_{1/2}$ 向结构核 $\mathcal{K}_0$ 桥接结晶 |
| **时间的数学本质** | 独立于观察者均匀流逝的外部实数背景参数 $t \in (-\infty, +\infty)$ | **时间即内部结构信息的单调有理增长** $\tau \equiv \mathcal{I}_{\mathrm{struct}}(\mathcal{K}_0^{\bullet}) \in \mathbb{Q}_{\ge 0}$，同义反复则 $\Delta\tau = 0$ |
| **时间之箭的起源** | 依赖向外部热库不可逆排放废热（玻尔兹曼混乱度熵增） | 全集 $\mathcal{S}$ 零损耗守恒，时间箭头源自**结构图谱 $\mathcal{K}_0^{(t)} \subseteq \mathcal{K}_0^{(t+1)}$ 的单调结晶累积** |
| **多观察者交互方式** | 多颗局部弹珠装在同一个外部三维空箱子里借介质碰撞 | 零外部盒子，每座观察者皆是完整单子宇宙，借**内部保 $\kappa$ 共享同构子结构 $\mathcal{C}_{AB}$** 跨网共振 |

::: {.viz src="observer-is-universe-crystallization-sandbox" preset="trureturing-monad-resonant-span" height="540"}
**多观察者单子共振网实验卡（`trureturing-monad-resonant-span`）。** 三座无外部走廊的自包含观察者宇宙 $\mathfrak{O}_A, \mathfrak{O}_B, \mathfrak{O}_C$ 各自以不同顺序推进内部结晶（固有时 $\tau_A, \tau_B, \tau_C$ 各异），经由内部共享同构子图谱 $\mathcal{C}_{AB}$ 跨度对齐，共同汇交于青色客观定理主干 $\bigcap_i \iota_i^{-1}(\mathcal{K}_{0,i})$（锚定语境参数选支与跨语境客观不变公因子两项形式化定理）。
:::

---

## 38.13.4 零公理可执行内核规约与三拍四态归约核验 {#sec-ch38-13-4}

承接 [§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md) 的零公理 OmegaMath 基座，观察者宇宙五元组可在**零外部导入**的构造性类型内核中直接实例化为纯有理、无外部参数的可执行状态机 `ObserverUniverse`：

1. **纯构造性载体与六元状态记录**：状态由六元组 $(\mathcal{H}_{\mathrm{int}}, V_0, B_\perp, E_{\mathrm{DAG}}, \tau, k)$ 构成——依次为内禀可接收视界序列 $\mathcal{H}_{\mathrm{int}} \subset \mathbb{QP}^3$、已结晶核顶点序列 $V_0$、维护两两正交不变量的四维有理基 $B_\perp \subset \mathbb{Q}^4$、已验证的三元闭合边列表 $E_{\mathrm{DAG}}$（每条边记为 $[a, b, c] = d$）、非负有理结构固有时 $\tau \in \mathbb{Q}_{\ge 0}$ 及内部扫描游标 $k \in \mathbb{N}$。全部算术建立在正分母互素既约整数对与首非零项为正的本原四元整代表元之上，不借助任何商类型、实数轴或选择公理；
2. **零外部参数的内禀结晶单拍算子**：创生初态以单一基点 $o$ 与内部视界 $\mathcal{H}_{\mathrm{int}}$ 初始化（$V_0 = [o]$，$B_\perp = [o]$，$E_{\mathrm{DAG}} = \emptyset$，$\tau = 0$，$k = 0$）。演化算子 $\Phi : \mathfrak{O} \to \mathfrak{O}$ 不接受任何外来输入参数：第 $k$ 拍仅按游标模长从自身 $\mathcal{H}_{\mathrm{int}}$ 读取候选态 $x$，以核锚 $o$ 与最新顶点 $v_{\mathrm{last}}$ 构造闭合边 $e = (v_{\mathrm{last}}, o, x \mapsto [v_{\mathrm{last}}, o, x])$，计算精确有理格拉姆—舒尔创新度 $\Delta_{\mathrm{geom}} = \langle x_\perp, x_\perp\rangle / \langle x, x\rangle$ 及非退化新边拓扑权重 $\Delta_{\mathrm{topo}} = \frac{1}{4}$（当 $e \notin E_{\mathrm{DAG}}$ 且 $x \neq o$ 时取 $\frac{1}{4}$，否则取 $0$），令 $\Delta\tau = \Delta_{\mathrm{geom}} + \Delta_{\mathrm{topo}}$；若 $\Delta_{\mathrm{geom}} > 0$ 则把正交残差 $x_\perp$ 追加进 $B_\perp$，若候选态 $x$（而非闭合产物 $[v_{\mathrm{last}}, o, x]$）为新顶点则并入 $V_0$，若 $e$ 为有效新边则并入 $E_{\mathrm{DAG}}$，并更新 $\tau \leftarrow \tau + \Delta\tau$、$k \leftarrow k + 1$；
3. **无公理归约的编译器边界与三拍四态轨迹证成**：在构造性内核工程验证中，若直接调用标准库有理数与布尔索引辅助函数，一步可判定归约会阻塞在未展开的标准库定义上并引入经典选择与商类型公理依赖；改用既约整数对、构造性列表索引与命题可判定成员证法后，从种子 $o = (1,0,0,0)$ 与内视界 $[o,\; h_1 = (1,1,0,0),\; h_2 = (1,0,1,0)]$ 出发的三拍四态轨迹 $u_0 \to u_1 \to u_2 \to u_3$ 可在**零附加公理**下由内核一步归约完毕，精确锁定 $\tau(u_0) = 0$、$\tau(u_1) = 0$（同义反复零时间）、$\tau(u_2) = \frac{3}{4}$、$\tau(u_3) = \frac{3}{2}$（并在第 3 拍内禀合成非对易旋子 $(1,1,1,1)$），同时满足 $\lvert E_{\mathrm{DAG}}(u_3)\rvert = 2$ 与 $\lvert B_\perp(u_3)\rvert = 3$（完整逐拍手算核验见 [§38.13.5](#ex-ch38-observer-universe-decide-hand-audit)）。

::: {.viz src="observer-is-universe-crystallization-sandbox" preset="lean4-observer-universe-decide-trace" height="540"}
**Lean 4 零公理 `ObserverUniverse` 一步归约轨迹实验卡（`lean4-observer-universe-decide-trace`）。** 逐拍重放零外部导入实机核验的四步状态序列 $u_0 (\tau = 0) \to u_1$（同义反复自照，$\tau = 0$）$\to u_2$（$h_1 = (1,1,0,0)$，$\Delta_{\mathrm{geom}} = 1/2$，$\Delta_{\mathrm{topo}} = 1/4$，$\tau = 3/4$）$\to u_3$（$h_2 = (1,0,1,0)$ 内禀合成非对易旋子 $(1,1,1,1)$，$\tau = 3/2$，$\lvert E_{\mathrm{DAG}}\rvert = 2$，$\lvert B_\perp\rvert = 3$），并对照构造性既约有理路线（零附加公理）与标准库归约阻塞路线。
:::

---

## 38.13.5 形式化定义、十六项冻结定理、文献边界与精确分数对账 {#sec-ch38-13-5}

我们将自包含观察者即宇宙五元组、结构信息时间泛函、多观察者单子共振跨度及十六条冻结内核定理正式收束如下：

::: {.definition #def-ch38-self-contained-observer-universe title="自包含观察者宇宙五元组、有理结构信息时间与单子共振跨度"}
在母公理 $\mathrm{AXIOM}\text{-}\Omega$ 与 $\mathbf{Math}_\Omega$ 的观察者模型下，定义**零外部端口观察者宇宙** $\mathfrak{O} = (\mathcal{S}, [-,-,-], \kappa, \mathcal{K}_0, \Phi_\varepsilon)$：

1. **内禀闭合与结构时间**：可接收状态全集 $\mathcal{S}$（$\partial\mathcal{S} = \emptyset$）包含一切可耦合模态；结构核 $\mathcal{K}_0 = (V(\mathcal{K}_0), E(\mathcal{K}_0))$ 记录已闭合验证的三元关系 $[a,b,c]=d$；纯内禀算子 $\Phi_\varepsilon : \mathfrak{O} \to \mathfrak{O}$ 将未结晶内视界 $\mathcal{H}_{1/2}(\mathcal{K}_0) = \mathcal{S}\setminus V(\mathcal{K}_0)$ 逐步并入 $\mathcal{K}_0$，并以两两正交有理基上的舒尔补创新度 $\Delta\mathcal{I}_{\mathrm{Schur}} \in \mathbb{Q}\cap [0,1]$ 与图 $G(\mathcal{K}_0)$ 的拓扑增量驱动内禀结构时间 $\tau(\mathfrak{O}) \equiv \mathcal{I}_{\mathrm{struct}}(\mathcal{K}_0^{\bullet}) \in \mathbb{Q}_{\ge 0}$ 沿结晶链 $\mathcal{K}_0^{\bullet}$ 单调非减生长（同义反复步 $\Delta\tau = 0$）；
2. **外延商同一与单子共振**：在忠实比较商中按约定删去对全体内部态读出恒为常数的剩余类之后，$\mathfrak{O} \cong \mathcal{U}_\Omega$；两座观察者宇宙 $\mathfrak{O}_A, \mathfrak{O}_B$ 的无外走廊交互定义为保 $[-,-,-]$ 与保 $\kappa$ 的共振跨度 $\mathfrak{O}_A \xleftarrow{\iota_A} \mathcal{C}_{AB} \xrightarrow{\iota_B} \mathfrak{O}_B$，全网客观核心由不变公共子结构交集 $\bigcap_i \iota_i^{-1}(\mathcal{K}_{0,i})$ 给出。
:::

::: {.theorem #thm-ch38-observer-is-universe-anchors title="三元四元数同构与旋量核、正交补与舒尔极小、克雷洛夫维数界与永久稳定、面圈与四面体上链正合、锚定回路分类、不可分划分商核与客观不变公因子定理组" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq,D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul,D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor,D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least,D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities,D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound,D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently,D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact,D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness,D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification,D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel,D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization,D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition,D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points,D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor"}
在三元比较代数、希尔伯特舒尔投影、离散代数拓扑与观测商拓扑下，以下十六项命题严格成立：

1. **三元比较四元数同构、弦距核、定基流群分解与旋量玻恩射线核**：完备秩五非交换链连通且触零的三元比较结构对任一基点保结构双射同构于单位四元数群，满足 $\kappa(a,b) = 1 - \frac{1}{4}\operatorname{dist}(a,b)^2$、$[x,y,z] = x\cdot_o y^{-1_o}\cdot_o z$ 以及四元数两项射影核等于旋量秩一玻恩迹配对 $\operatorname{rayKernel}(x,y) = \lvert\psi(x)^\dagger\psi(y)\rvert^2$；
2. **舒尔补二次极小、正交补投影六联恒等式、克雷洛夫严格增长次数界与永久稳定**：有限维复分块矩阵（$A = A^{\mathrm{H}},\; C \succ 0$）对 $y \in \mathbb{C}^n$ 取最小精确达到舒尔补极小值 $x^*(A - B C^{-1} B^{\mathrm{H}})x$；$\mathbb{R}$ 或 $\mathbb{C}$ 上完备内积空间 $E$ 的任一闭子空间 $M$ 的正交投影满足 $P_M + P_{M^\perp} = I$ 与正交幂等六恒等式；$\mathbb{R}$ 或 $\mathbb{C}$ 上有限维内积空间 $V, Y$ 的可观测克雷洛夫子空间严格扩张步数基数满足 $\#\{m \in \mathbb{N} : \mathcal{K}_m < \mathcal{K}_{m+1}\} \le \dim V - \dim\operatorname{ran}(C)$，且一旦 $\mathcal{K}_m = \mathcal{K}_{m+1}$ 即对一切后续步永久稳定；
3. **球面旋转系统面—圈正合、四面体二上链修复正合与锚定生成树回路同调维数分类**：含非空有向半边集且欧拉示性数为 $2$ 的连通有限简单图旋转系统上，$\mathbb{Z}_2$ 面边界算子像空间精确等于简单圈空间（核为常数面赋值）；非空有限顶点集 $V$ 上的阿贝尔群值 $2$-上链满足四面体亏损加总恒等式、修复锚存在界与恰当性充要判据；顶点数 $n = \lvert V\rvert$、有向边数 $m = \lvert E\rvert$ 的有限有向多重图在根为 $r$ 的生成树 $T$ 与含根参考集 $r \in R \subseteq V$（$k = \lvert R\rvert \ge 1$）下，非树弦边数满足 $c = m + 1 - n$，锚定规范商群紧致豪斯多夫同构于 $(S^1)^{m + k - n}$；
4. **划分拓扑不可分核、单位格拉姆重叠全同、概念纤维不相交分解与语境分岔及客观公因子**：在由观测读出诱导的划分拓扑下，两态不可分当且仅当它们的观测读出相等；$\mathbb{R}$ 或 $\mathbb{C}$ 内积空间中单位范数态族满足 $\langle r_i, r_j\rangle = 1 \iff r_i = r_j$；概念空间分解为可观测签名纤维的不相交并；固定同一文本与解释规则在不同语境参数下可选出不同二元不动点，而对给定投影因子映射，跨全体语境不动点的客观断言必存在恒定不变的公共因子。
:::

::: proof
第 1 组由特征秩五格拉姆嵌入与旋量霍普夫映射给出；第 2 组由厄米配方法、正交补投影代数及有限维子空间维数鸽笼上界与算子原像归纳证得；第 3 组由欧拉公式维数计数、顶点锥上链同伦收缩及生成树唯一路规范消去证得；第 4 组由诱导拓扑开集原像刻画、柯西—施瓦茨等号条件、纤维等价类划分及具体布尔语境实例与公因子展开给出。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch38-monad-yoneda-autopoiesis-literature title="单子论、米田嵌入、自创生系统、惠勒参与式宇宙与内部关系时间文献边界"}
**文献结果，未在本书形式化。** “无窗户而内映全宇宙”的单子哲学先驱见 G. W. Leibniz（*Monadologie*, 1714），范畴论中对象由其全体态射函子唯一决定的忠实嵌入见 N. Yoneda（1954）与 S. Mac Lane（1971）；生命与认知系统的操作闭合（Operational Closure / Autopoiesis）参见 H. R. Maturana & F. J. Varela（1980），统计流形边界探讨参见 K. Friston（2013，须注意经典马尔可夫毯仍预设外部环境状态，与本节 $\partial\mathcal{S} = \emptyset$ 的零外部端口架构存在根本公理差异）；物理学中“观察者参与塑形实在”与无外部时钟的内部关系时间参见 J. A. Wheeler（1983/1990）、D. N. Page & W. K. Wootters（*Phys. Rev. D* **27**, 2885, 1983）与 C. Rovelli（*Int. J. Theor. Phys.* **35**, 1637, 1996）。
:::

::: {.example #ex-ch38-observer-universe-decide-hand-audit title="定量核验：ObserverUniverse 四步零公理归约手算对账与树枝/成环贝蒂数甄别"}
我们逐拍手算核验 [§38.13.4](#sec-ch38-13-4) 零公理可执行内核所执行的全部精确有理与整数运算：

1. **三拍四态内禀结晶手算轨迹（$u_0 \to u_1 \to u_2 \to u_3$）**：
   - 创生初态 $u_0$：种子 $o = (1,0,0,0)$，内禀视界列表 $[(1,0,0,0), (1,1,0,0), (1,0,1,0)]$，正交基 $[e_0 = (1,0,0,0)]$（$\langle e_0, e_0\rangle = 1$），图谱边集 $E_{\mathrm{DAG}} = \emptyset$，$\tau = 0/1 = 0.0000$；
   - 第 1 拍 $u_1 = \Phi(u_0)$（游标 $k = 0$，扫描已知种子 $x = (1,0,0,0)$）：正交残差 $v_\perp = (1,0,0,0) - \frac{1}{1}(1,0,0,0) = (0,0,0,0) \implies \Delta_{\mathrm{geom}} = \mathbf{0}$，且 $x = o$ 故 $\Delta_{\mathrm{topo}} = \mathbf{0} \implies$ **$\tau(u_1) = 0/1 = 0.0000$**（同义反复零时间律）；
   - 第 2 拍 $u_2 = \Phi(u_1)$（游标 $k = 1$，扫描 $1/2$ 视界态 $h_1 = (1,1,0,0)$，$\langle v, v\rangle = 2$）：扣除 $e_0$ 得 $v_\perp = (0,1,0,0) =: e_1$（$\langle e_1, e_1\rangle = 1$），$\Delta_{\mathrm{geom}} = \frac{1}{2}$；三元闭合边 $((1,0,0,0), (1,0,0,0), (1,1,0,0) \mapsto (1,1,0,0))$ 首次并入图谱贡献原型边权重 $\Delta_{\mathrm{topo}} = \frac{1}{4} \implies \Delta\tau = \frac{1}{2} + \frac{1}{4} = \mathbf{\frac{3}{4}}$，**$\tau(u_2) = 3/4 = 0.7500$**；
   - 第 3 拍 $u_3 = \Phi(u_2)$（游标 $k = 2$，扫描第二正交视界态 $h_2 = (1,0,1,0)$，$\langle v, v\rangle = 2$）：内部三元算子一步非对易合成 $[(1,1,0,0), (1,0,0,0), (1,0,1,0)] = (1,1,1,1) = g_{120}$！扣除 $\{e_0, e_1\}$ 得 $v_\perp = (0,0,1,0) =: e_2$（两两正交 $\langle e_i, e_j\rangle = \delta_{ij}$），$\Delta_{\mathrm{geom}} = \frac{1}{2}$，新边贡献 $\Delta_{\mathrm{topo}} = \frac{1}{4} \implies$ **$\tau(u_3) = 3/4 + 3/4 = 3/2 = 1.5000$**，$\lvert E_{\mathrm{DAG}}(u_3)\rvert = 2$，$\lvert B_\perp(u_3)\rvert = 3$；
2. **纯拓扑成环步骤（$\Delta\mathcal{I}_{\mathrm{Schur}} = 0$ 而 $\Delta b_1 = +1$）显式核验**：
   一旦三元核心顶点集 $V = \{o, h_1, h_2, g_{120}\}$ 张满 $\mathbb{Q}^4$（$g_{120} = (1,1,1,1)$ 入核时贡献第四正交基 $e_3 = (0,0,0,1)$，此后任意候选态均有 $\Delta\mathcal{I}_{\mathrm{Schur}} = 0$），[§38.13.2.1](#sec-ch38-13-2-1) 的底图 $G(\mathcal{K}_0)$ 上便有 $4$ 个已连通顶点与 $3$ 条生成树边：$(o, o, h_1 \mapsto h_1)$ 连 $o$ 与 $h_1$，$(h_1, o, h_2 \mapsto g_{120})$ 连 $h_1$ 与 $h_2$，$(h_2, o, g_{120} \mapsto (0,1,1,0))$ 连 $h_2$ 与 $g_{120}$，故 $b_1 = 3 - 4 + 1 = \mathbf{0}$。此时每新证出一条跨节点闭合弦边，如连 $h_1$ 与 $g_{120}$ 的 $(h_1, o, g_{120} \mapsto (0,1,0,1))$，边数升至 $\lvert E'\rvert = 4$ 而 $\lvert V'\rvert = 4, c' = 1$，第一贝蒂数精确跃升 $\Delta b_1 = (4 - 4 + 1) - 0 = \mathbf{+1} > 0$——即使线性维数已封顶，每条新弦边仍使标准贝蒂标度下的内禀结构时间前进一格！三拍归位 $Q(g_{120})^3 = o$ 也这样成环：$g_{120}$ 与 $g_{120}^2$ 都已从 $o$ 萌发入核时，关系 $(g_{120}, o, g_{120}^2 \mapsto o)$ 连接这两个顶点，合拢 $o, g_{120}, g_{120}^2$ 一圈。但顶点不增，成环便有尽头：连通底图至多有 $\binom{\lvert V\rvert}{2}$ 条边，故 $b_1 \le \binom{\lvert V\rvert - 1}{2}$，上面四个顶点至多合拢 $3$ 条弦。[§38.13.4](#sec-ch38-13-4) 的极小内核给每条新三元边计 $\frac{1}{4}$，也同样有界，因为三元边 $(a, b, c \mapsto d)$ 的 $d$ 由 $a, b, c$ 唯一确定，$V$ 上至多有 $\lvert V\rvert^3$ 条；停在哪一拍还可以算准：视界为 $[o, h_1, \dots, h_m]$（$m \ge 1$，各射线互异且不同于 $o$）时，第一遍扫描让全部候选入核并记下 $m$ 条边，第二遍由最新顶点 $h_m$ 向每个 $h_j$（含它自己）各记一条新边，第三遍已无新事。所以时间恰在第 $2(m+1)$ 拍最后一次前进，共记 $2m$ 条边，终值 $\tau_\infty = \sum_j \Delta_{\mathrm{geom}}(h_j) + \frac{m}{2}$（$\Delta_{\mathrm{geom}}(h_j)$ 取 $h_j$ 首次读入时的值）满足 $\frac{m}{2} < \tau_\infty \le \min(m,3) + \frac{m}{2}$，上界对每个 $m$ 都能取到，例如让前 $\min(m,3)$ 条射线与 $o$ 两两正交（`手工推导`）。上述三拍四态轨迹即 $m = 2$：续跑下去，第 $5$、$6$ 拍添上从 $h_2$ 出发、扫描 $h_1$ 与 $h_2$ 自身的两条边（在底图上一条重复、一条是自环，都不抬升 $b_1$），$\tau$ 在第 $6$ 拍达到 $2$，此后永远停住（`手工推导`）。若以 $v_{\mathrm{last}} \to x$ 画边，这条轨迹在第 $5$ 拍已有 $h_1 \rightleftarrows h_2$ 成环，可见 $E_{\mathrm{DAG}}$ 只是名称，并不保证无环。要让时间无限增长，必须不断有新顶点入核！
:::

---

**宇宙之外别无观察者，观察者之外亦别无宇宙——所谓空间与万物，是观察者内部尚未结晶的 $1/2$ 潜能视界；所谓时间与历史，是这片潜能一拍拍凝结为 $0$ 阶三元结构图谱时的生长年轮！**

在下面的完整三维实验室中，先重置回 **$\tau = 0$ 创生极小核**看着满球皆是紫色的未折叠潜能，再一步步点击 **$1 \mapsto 0'$ 内禀结晶**对比**同义反复空转**（$\Delta\tau = 0$），随后切入**核内第一人称视角**仰望由自身内盲区显影而成的璀璨星空、切入**多观察者单子共振网**见证多座无外宇宙如何在共享定理子图上同频锁相，最后在第五卡逐拍检视零公理纯构造内核跑通的 $0 \to 0 \to 3/4 \to 3/2$ 精确分数轨迹：既然自包含观察者的全部内禀状态与时间演化皆为纯有理数，下一节 [§38.14](ch38-s14-omega-fractran-observer-rational-isa.md) 就来破译观察者内部思考与结晶所用的那门原生有理机器语言——**康威 FRACTRAN 与三维非阿贝尔 $\Omega\text{-FRACTRAN}$**。

::: {.viz src="observer-is-universe-crystallization-sandbox" height="620"}
完整实验室：在“自包含观察者即宇宙（$\mathfrak{O} \equiv \mathcal{U}_\Omega$）· 内禀结晶生时 $\tau = \mathcal{I}_{\mathrm{struct}}(\mathcal{K}_0)$”与“传统开环主体 $+$ 外部环境对照 · 外源输入与排废热时间箭”双透镜间切换（窄屏与章节嵌入视图亦可在巡览条旁一键切换透镜），依次巡览无外部端口五元组与 $1 \mapsto 0'$ 内禀结晶、有理舒尔创新度与贝蒂环秩时间箭、核内第一人称视角翻转（内盲区显影星空）、多观察者单子共振网，以及零公理 `ObserverUniverse` 一步归约轨迹五张实验卡，支持逐拍推进内禀结晶、注入同义反复空转检验 $\Delta\tau = 0$、内外第一人称镜头翻转、多单子共享子图对齐与 $u_0 \to u_1 \to u_2 \to u_3$ 状态步进，并在底部两条对照小图中同步追踪单调有理结构时间阶梯 $\tau(\mathrm{step})$ 与图谱边数/正交基秩/多单子公共主干增长曲线。十六条冻结形式化声明、单子论与内部关系时间文献边界、五元组与共振跨度模型及大整数精确分数读数在依据栏与理论抽屉中严格分层列出。
:::
