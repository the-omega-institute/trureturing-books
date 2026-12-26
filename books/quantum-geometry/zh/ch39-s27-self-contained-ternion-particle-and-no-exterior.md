# 39.4 三元数的场、波、粒读法与“没有之外”的条件 {#sec-ch39-self-contained-ternion-particle-and-no-exterior}

> *“三元数理论上也是一种‘粒子’？不过他好像是自包含的？三元数即是场也是粒子也是波？因为没法线性描述，各向同性，反而没有了额外的 C 点？那没有之外了么？深入推理一下。”*

在 [§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-axiom-omega-origin-free-ternary-comparison-closure)–[§39.3](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md#sec-ch39-axiom-omega-quantum-mechanics-five-postulates) 用无源母公理 $\mathrm{AXIOM}\text{-}\Omega$ 熔合四大基石、并联立[附录 E §E.5](appendix-e-s05-quantum-postulates.md#sec-appe-quantum) 的 `T1–T4` 显式桥接条件将狄拉克—冯·诺依曼五大公设还原为观察切面几何投影模型之后，一声直指几何本体最深处的终极追问破空而出：既然三元数 $\mathbb{T}_3 \cong S^3(1)$ 是由极小圆弧自裹而成的闭合三维体，**它本身算不算一颗“粒子”？如果它是粒子，为什么不需要外部虚空盒子去盛装它？为什么同一枚三元数既是场、是波、又是粒子？为什么恰恰是“不可平直线性表达”与“齐性各向同性”联手铲除了全书从第一章起一路追剿的“外置第 3 点 $C$”（[第 1 章](ch01-measurement.md)、[§38.4](ch39-s04-orthogonal-self-folding.md)）？而一旦没有了外置 $C$ 点，是不是连空间与逻辑意义上的“之外”也彻底归于乌有？**

圆球 $S^3$ 的度规、测地线与拓扑均可内禀定义。下文用球面绕数、波前和两点齐性说明这些结构，再给出有秩上界时的极大性。在本节模型中，同一载体可读作场、波和粒子，内部探针的读数通过附加的闭合公设穷尽物理态空间。

## 39.4.1 自包含的拓扑“粒子”：不靠外壳切割，而靠非阿贝尔曲率与整绕数闭合 {#sec-ch39-27-1}

传统经典直觉习惯把“粒子”想象成装在空旷欧氏容器里的坚硬弹珠——必须先预设一片无边无际的外部背景虚空，再靠一道内外分明的物理外壳（$\partial B \neq \emptyset$）把弹珠与“外部世界”切开。三元数 $\mathbb{T}_3 \cong S^3(R)$（取 [§39.1.3](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-3) 截面曲率 $K = 1/R^2 = 1$ 的单位半径归一 $R = 1$ 时记作 $S^3(1)$）颠覆了这种“容器装弹珠”的机械颗粒观，以**紧致无边界流形**的纯粹内禀方式实现了无外壳拓扑成粒：

1. **三维外代数 `1 — 3 — 3 — 1` 闭合归元**：在任意三维定向黎曼流形的余切外代数阶梯中，各阶微分形式纤维维数依次为 $\dim_{\mathbb{R}}\Lambda^0 = 1,\;\dim_{\mathbb{R}}\Lambda^1 = 3,\;\dim_{\mathbb{R}}\Lambda^2 = 3,\;\dim_{\mathbb{R}}\Lambda^3 = 1$。三段正交极小圆弧走满三维闭合成体元 $\Lambda^3$ 后，霍奇星算子给出经典逐点一维同构 $\star : \Lambda^3 T_x^*\mathbb{T}_3 \xrightarrow{\sim} \Lambda^0 T_x^*\mathbb{T}_3$；而在跨尺度重整化模型（与逐点霍奇对偶严格区分，见 [§33.1](ch34-s13-point-volume-octave.md#sec-ch34-point-volume-octave-and-particle-field)、[§38.6](ch39-s14-self-observation-error-and-maya-projection.md#sec-ch39-self-observation-error-and-maya-projection)）下，低一层完全闭合的体胞 $\Lambda^3_\ell$ 在粗粒化重整后恰对上一层显影为一颗单自由度离散锚点 $\Lambda^0_{\ell+1}$。
2. **整同伦绕数锁死全局不可分性（闭流形映射无“半颗三元数”）**：沿用 [§39.1.3](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-3) 单位三维球面 $S^3(1)$ 的左不变标准正交标架 $\{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$（$\mathbf{e}_j = -i\sigma_j$，满足 $[\mathbf{e}_i, \mathbf{e}_j] = 2\varepsilon_{ijk}\mathbf{e}_k$；若改将半泡利生成元 $\mathbf{E}_j := \frac{1}{2}\mathbf{e}_j = -\frac{i}{2}\sigma_j$ 声明为标准正交基，则括号化为 $[\mathbf{E}_i, \mathbf{E}_j] = \varepsilon_{ijk}\mathbf{E}_k$，度规重标定为 $g_{R=2} = 4g_{R=1}$，对应截面半径 $R = 2$）与对偶标准正交余标架 $\{\theta^1, \theta^2, \theta^3\}$（毛雷尔—嘉当方程 $d\theta^k = -\varepsilon_{ijk}\theta^i \wedge \theta^j$，重复指标求和），单位球面逐点单位范数双不变体积三形式 $\eta_1 := \theta^1 \wedge \theta^2 \wedge \theta^3$（在约定 $C(X,Y,Z)=g_{R=1}(X,[Y,Z])$ 下恰等于半嘉当三形式 $\frac{1}{2}C$）满足 $\int_{S^3(1)}\eta_1 = 2\pi^2$；对一般半径 $R > 0$，黎曼体积形式为 $\operatorname{vol}_{S^3(R)} = R^3 \rho_R^*\eta_1$（其中 $\rho_R(q) = q/R : S^3(R) \xrightarrow{\sim} S^3(1)$），总体积 $\operatorname{Vol}(S^3(R)) = 2\pi^2 R^3$。由霍普夫映射度定理与斯格明子拓扑荷理论，对闭定向三维球面到三元数流形的任意光滑映射 $f : S^3(R) \to \mathbb{T}_3 \cong S^3(R)$，其归一化拉回体积积分严格量子化为三阶同伦群整数绕数：

   $$
   Q_{\mathrm{top}}[f] \;:=\; \frac{1}{2\pi^2 R^3}\int_{S^3(R)} f^*\operatorname{vol}_{S^3(R)} \;=\; \frac{1}{2\pi^2}\int_{S^3(1)} \bigl(\rho_R \circ f \circ \rho_R^{-1}\bigr)^*\eta_1 \;\in\; \pi_3(\mathbb{T}_3) \;\cong\; \mathbb{Z}, \qquad Q_{\mathrm{top}}\bigl[\mathrm{id}_{\mathbb{T}_3}\bigr] \;=\; +1.
   $$

   局部子区域（如单侧半球）虽可承载一半体积积分，但整座无边闭流形上的连续同伦不变性严格禁止任何全局光滑场构型携带分数总拓扑荷 $Q_{\mathrm{top}} = \frac{1}{2}$——在全局同伦计数下不存在“半颗闭合三元数”（注：物理场论中孤子波包的空间局域尺寸稳定性仍需额外引入斯格明四阶导数项等动力学能量泛函；本节将此全局整绕数不可分性识别为内生离散粒子性的拓扑根源属于几何诠释模型）。
3. **有限体积配空集边界的完备球面大圆自裹**：三元数的总体积严格有限（$\operatorname{Vol}(S^3(R)) = 2\pi^2 R^3 < \infty$），光滑流形拓扑边界严格为空集（$\partial\mathbb{T}_3 = \emptyset$，顶维形式外导数自动闭合 $d\eta_1 \equiv 0$，且每支左不变基灵标架场满足无散守恒 $\mathcal{L}_{\mathbf{e}_j}\eta_1 = d(\iota_{\mathbf{e}_j}\eta_1) = 0$）。在离散有限组合对应物上，球面旋转系统面—边闭链正合与全有限单纯形二上链无源正合由 [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact) 与 [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness) 独立锚定（将其与光滑无边界场闭合并置对照属模型桥接）。它不借任何外部容器壁阻挡，凭借**完备紧致圆球面 $S^3(R)$ 的全局正截面曲率 $K = 1/R^2 > 0$ 与闭合大圆测地线结构**将一切内部测地延展无奇点地重新弯折回流形自身（与四维自旋因子上三维带符号循环叉乘代数分类 [`complete_consequences`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences) 相呼应属模型桥接）。

::: {.viz src="ternion-self-contained-no-exterior-sandbox" preset="skyrmion-winding-self-lock" height="500"}
无边界整绕数自锁卡：将测地半径 $r$ 从 $0$ 推至 $\pi$，紫色扫掠体依次填满左球 $B_{\mathrm{in}}^3$ 与右球 $B_{\mathrm{out}}^3$（全流形体积 $2\pi^2 \approx 19.7392$，边界为空集），扫过的归一化绕数积分 $\frac{1}{2\pi^2}\int\eta_1$ 严格收敛于整数 $Q = 1$，半程 $r = \frac{\pi}{2}$ 处琥珀波前面积达最大值 $4\pi$ 而非零边界闭合（组合闭链正合由 Lean 定理锚定，三阶同伦与斯格明子出自经典文献，体积与绕数由数值积分核算，无容器拓扑成粒属模型读法）。
:::

## 39.4.2 场·波·粒三阶同体：同一枚三元数在不同微分与积分读数下的三重显影 {#sec-ch39-27-2}

波粒二象性与场粒二象性之所以在传统教科书中显得吊诡，是因为人们试图在平直欧氏空间 $\mathbb{R}^3$ 里强行把“弥漫无边的流体”与“集中于一点的硬弹珠”捏合在一起。一旦回到三元数 $\mathbb{T}_3 \cong S^3(R)$，在本书的模型诠释下，**场、波、粒子**并非三种互斥的物质实体，而是**同一枚紧致无边界流形在三种微分与积分读数下的内禀面孔**：

- **微分切丛与无散标架读数为“场”（$T\mathbb{T}_3,\;\Lambda^3$）**：在偶数维球面 $S^2$ 上，欧拉示性数 $\chi(S^2) = 2 \neq 0$ 触发庞加莱—布劳威尔“毛球定理”，任何连续切向量场必至少在一处坍缩为零点奇点；而在奇数维三元数 $\mathbb{T}_3 \cong S^3$ 上，$\chi(S^3) = 0$，且由博特—米尔诺、克尔瓦尔与亚当斯平行化球面定理（仅 $S^0, S^1, S^3, S^7$ 切丛全局可平行化，其中 $S^3$ 是唯一非阿贝尔紧致李群球面），左不变标准正交标架 $(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$ 在全流形处处非零、处处无散（$d(\iota_{\mathbf{e}_j}\eta_1) = 0,\;d\eta_1 \equiv 0$），给出全局切丛平凡化 $T\mathbb{T}_3 \cong \mathbb{T}_3 \times \mathbb{R}^3$。三元数并非“向外部虚空发射场”，它那无奇点、无边界、处处均匀铺展的平行化切丛本身**就是原生连续场**。
- **一维纤维与测地大圆传播读数为“波”（$S^1 \hookrightarrow \mathbb{T}_3,\;\Lambda^1$）**：沿霍普夫主圆丛纤维 $S^1 \hookrightarrow \mathbb{T}_3 \cong S^3(1) \xrightarrow{\pi_{\mathrm{Hopf}}} S^2$（Hopf 1931，其底空间路径水平提升需指定主丛联络；在单位四元数模型上，两点射线核读数只依赖两点的霍普夫像 $x\,\mathbf{i}\,x^{-1}$ [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)，且读数为 $1$ 当且仅当两点只差一个取值于 $\operatorname{span}_{\mathbb{R}}\{1, \mathbf{i}\}$ 的单位右相位 [`rayKernel_eq_one_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_one_iff)，由此即得霍普夫纤维恰为右相位圆；单比特纯态布洛赫矢单位模长与向 $S^2$ 的满射性由 [`blochPure_norm`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_norm) 与 [`blochPure_surjective`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_surjective) 独立锚定；而一维旋量赤道圆对射影相位的平方双覆盖 $z \mapsto z^2$ 严格不存在连续全局截面 [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section)，并在选定初始上层点 $w_0$ 后唯一提升每条连续底路径、令 $360^\circ$ 闭回路从 $+1$ 连续翻转至对跖叶 $-1$ [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)）或流群自平行大圆测地线 $x_{t+1} = [x_t, x_{t-1}, x_t]$（行进弧长 $s = R\chi \in [0, 2\pi R)$，弧角 $\chi \in [0, 2\pi)$；以 $x_0 = a,\ x_1 = b$ 起步的这一递推序列在以 $a$ 为基点的群中恒为幂次 $b^n$，且两项读数只依赖下标间距 [`reflectionSeq_eq_pow`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow)、[`kappa_reflectionSeq_add`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add)；在单位四元数模型中这就是 $x_n = a\,(a^{-1}b)^n$，配合单位四元数极分解 $a^{-1}b = \cos\theta + \sin\theta\,\mathbf{n}$ 与其幂公式 [`exists_eq_cos_arccos_add_sin_smul`](lean:D5/S3/Quantum/AURICOmega/UnitQuaternionPolar.exists_eq_cos_arccos_add_sin_smul)、[`cos_add_sin_smul_pow`](lean:D5/S3/Quantum/AURICOmega/UnitQuaternionPolar.cos_add_sin_smul_pow) 得 $x_n = \cos(n\theta)\,a + \sin(n\theta)\,a\mathbf{n}$，落在一条等步大圆上；在 $\mathbb{H}$ 中，以单位四元数 $x_0, x_1$ 起步、满足 $x_{n+2} = x_{n+1}\bar{x}_n x_{n+1}$ 的序列恰是对一切 $n$ 满足 $\lVert x_n\rVert = 1$、$x_{n+1} = U_n(c)\,x_1 - U_{n-1}(c)\,x_0$ 与 $\langle x_0, x_n\rangle = T_n(c)$ 的序列，其中 $c = \langle x_0, x_1\rangle$，$T_n, U_n$ 为第一、二类切比雪夫多项式 [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev)，于是 $x_1 \neq \pm x_0$ 时 $x_n$ 落在 $x_0, x_1$ 张成的平面与球面所交的大圆上，$c = \cos\theta$ 时 $\langle x_0, x_n\rangle = \cos(n\theta)$），母保真核呈现无边界反射的周期余弦振荡 $\kappa_{S^3}(\chi) = \cos^2\frac{\chi}{2} = \frac{1 + \cos\chi}{2}$。更精确地，将 $\mathbb{R}^4$ 的任意线性坐标函数限制到球面 $\psi_\mu := x_\mu\big\rvert_{S^3(R)}$（$\mu = 0,1,2,3$）：因一次齐次调和多项式满足 $\Delta_{\mathbb{R}^4} x_\mu = 0$，按四维极坐标分解 $\Delta_{\mathbb{R}^4} f = \partial_\rho^2 f + \frac{3}{\rho}\partial_\rho f + \frac{1}{\rho^2}\Delta_{S^3(1)} f$ 作用在 $f(\rho\hat{q}) = \rho\,\psi_\mu(R\hat{q})/R$ 上，两行即证 $\psi_\mu$ 精确构成球面拉普拉斯—贝尔特拉米算子的**第一非平凡空间谐波本征模**（角动量壳层 $k = 1$，特征值 $\lambda_k = -k(k+2)/R^2$ 在 $k = 1$ 处取 $-3/R^2$，四重简并；$k = 0$ 为零特征值常函数；在采用实谱值球面拉普拉斯泛函演算主频哈密顿量 $\hat{H} = f(-\Delta_{S^3(R)})$——使每个 $\psi_\mu$ 自身即为 $\hat{H}$ 的定态本征模，而对一般满足 $E_1 \subseteq \mathcal{D}(\hat{H})$ 且 $\hat{H}(E_1) \subseteq E_1$ 的自伴算符 $\hat{H}$ 则在该四维本征子空间 $E_1$ 上对角化出定态模，属动力学模型设定，参见 [§33.7](ch39-s08-universal-clock-and-gravitational-dilation.md) 与 [§39.3](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md)——时即演化为无反射相干驻波）：

  $$
  \Delta_{S^3(R)}\psi_\mu \;=\; -\frac{3}{R^2}\,\psi_\mu \qquad \Bigl(\text{单位球 } R = 1 \text{ 时 }\Delta_{S^3(1)}\psi_\mu = -3\psi_\mu\Bigr).
  $$

- **全局拓扑积分与跨层粗粒化读数为“粒子”（$\pi_3(\mathbb{T}_3) \cong \mathbb{Z},\;\Lambda^0$）**：对整座紧致无边流形做全局积分，任何连续构型的总拓扑荷都取整数，不能连续拆分；带单位荷的是恒等构型，常值场处在同一片紧致、带平行标架的流形上，荷却为 $0$，单侧半球则只承载 $\frac{1}{2}$ 的荷密度积分，所以紧致与平行标架只保证总荷取整数，并不使每个构型都成为单位荷粒子。恒等构型锁定的整数拓扑荷 $Q_{\mathrm{top}} = \frac{1}{2\pi^2 R^3}\int_{S^3(R)}\operatorname{vol}_{S^3(R)} = \frac{1}{2\pi^2}\int_{S^3(1)}\eta_1 = 1 \in \mathbb{Z}$，并在跨尺度粗粒化重整模型 $\Lambda^3_\ell \equiv \Lambda^0_{\ell+1}$ 中作为一颗单自由度离散“粒子”锚入更高一层比较网络。

| 观测读数阶数 | 作用在三元数 $\mathbb{T}_3 \cong S^3(R)$ 上的算子 | 核心几何与代数不变量 | 涌现物理面貌 |
| :--- | :--- | :--- | :--- |
| **切丛与顶维体元读数（$\Lambda^3$）** | 全局平行化无散标架 $(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$ 与外导数 | $\chi(S^3) = 0,\;T\mathbb{T}_3 \cong \mathbb{T}_3 \times \mathbb{R}^3,\;d\eta_1 \equiv 0$ | **无奇点原生连续场（Field）** |
| **纤维与测地弧读数（$\Lambda^1$）** | 霍普夫 $S^1$ 相移、平方双覆盖提升与 $\Delta_{S^3(R)}$ | $\kappa_{S^3}(\chi) = \cos^2\frac{\chi}{2},\;\Delta_{S^3(R)}\psi_\mu = -\frac{3}{R^2}\psi_\mu\;(k=1)$ | **无反射相干基频波（Wave）** |
| **全局同伦积分读数（$\Lambda^0$）** | 德拉姆—霍普夫体积绕数积分与霍奇对偶 $\star : \Lambda^3 \to \Lambda^0$ | $Q_{\mathrm{top}} = \frac{1}{2\pi^2}\int_{S^3(1)}\eta_1 = 1 \in \pi_3(\mathbb{T}_3) \cong \mathbb{Z},\;\partial\mathbb{T}_3 = \emptyset$ | **不可分自包含粒子（Particle）** |

::: {.viz src="ternion-self-contained-no-exterior-sandbox" preset="field-wave-particle-trinity" height="500"}
场·波·粒三阶同体卡：青色左不变正交标架在 $\mathbb{T}_3 \cong S^3(1)$ 上处处非零（$\chi(S^3) = 0$，“场”），对比接缝球面 $S^2$ 上在两极呈现旋涡零点的品红切场（毛球定理保证每个连续切场至少有一处零点，$\chi(S^2) = 2$）；沿门口测地线读取 $k = 1$ 基频谐波 $\psi_0 = \cos r$（满足 $\Delta_{S^3(1)}\psi_0 + 3\psi_0 = 0$，“波”），全流形积分锁定 $Q = 1$（“粒子”；双覆盖提升与布洛赫满射由 Lean 锚定，亚当斯平行化与毛球定理出自经典文献，二阶测地差分经数值核算，三阶同体读法属模型诠释）。
:::

## 39.4.3 非线性流群闭合与齐性各向同性如何联手铲除“额外的 C 点”？ {#sec-ch39-27-3}

回望全书开篇[第 1 章](ch01-measurement.md)与[§38.4](ch39-s04-orthogonal-self-folding.md)，传统物理学之所以屡屡受困于“外部参考原点（第 3 点 $C$）”，根源在于**平直向量加法依赖外置零点，而平直无源重心组合又必然撕裂弯曲态流形**；三元数的**非线性流群闭合**与**两点齐性各向同性**则从代数与对称性两路把外置 $C$ 点彻底清零：

1. **带原点向量加法的 $C$ 点寄生性，以及平直无源仿射组合对球面的破坏**
   在尚未指定原点的平直仿射空间 $\mathcal{A}$ 中，标准向量二元加法“$A + B$”并未定义：平直实内积空间之所以能写出平行四边形范数律 $\lVert x + y\rVert^2 + \lVert x - y\rVert^2 = 2(\lVert x\rVert^2 + \lVert y\rVert^2)$（[`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law)），需先在点集上选定一颗**第 3 点 $C$** 充当零向量原点 $\mathbf{0}_C$，将 $A, B$ 化为位移矢 $x = A - C,\;y = B - C$，从而定义**锚定原点的向量和**：

   $$
   A \oplus_C B \;:=\; C + (A - C) + (B - C) \;=\; A + B - C, \qquad \frac{\partial(A \oplus_C B)}{\partial C} \;=\; -I \;\neq\; 0.
   $$

   一旦外部参考点平移 $C \mapsto C + \boldsymbol{\Delta}$，$A \oplus_C B$ 便随之漂移 $-\boldsymbol{\Delta}$；且对单位球面 $S^3(1)$ 上的一般点组 $(A, B, C)$，除满足 $\langle A + B, C\rangle_{\mathbb{R}^4} = 1 + \langle A, B\rangle_{\mathbb{R}^4}$ 的余维 $1$ 特殊轨迹（如对跖对 $B = -A$ 配任意单位点 $C$）外，$A + B - C$ 几乎处处脱壳离开单位球面！更关键的是：即便在平直仿射空间 $\mathbb{R}^4$ 中改用**系数和为 $1$ 的内禀无原点仿射组合**——例如平直仿射流群 $[X, Y, Z]_{\mathrm{aff}} = X - Y + Z$、弦中点 $\frac{1}{2}(A + B)$ 或平直二点反射 $[B, A, B]_{\mathrm{aff}} = 2B - A$——虽然消去了外置原点 $C$，**平直性本身却彻底破坏了归一化状态流形闭合**：对 $S^3(1)$ 上任意相异两点 $A \neq B$（夹角 $\chi \in (0, \pi]$），弦中点模方 $\bigl\lVert\frac{A+B}{2}\bigr\rVert^2 = \cos^2\frac{\chi}{2} < 1$ 严格塌入球内，而平直反射模方 $\lVert 2B - A\rVert^2 = 5 - 4\cos\chi = 1 + 4(1 - \cos\chi) > 1$ 严格飞出球外！同样地，若将 $S^3(1)$ 等同于单位四元数 $\mathrm{Sp}(1) \subset \mathbb{H}$ 并**要求对称变换固定特权标量恒等极点 $C = \mathbf{1} = (1,0,0,0)$**（从而钉死标量实轴 $\mathbb{R}\mathbf{1}$ 与纯虚三维空间 $\operatorname{Im}\mathbb{H}$ 的拆分），三维圆球面原本完整的**六维保定向等距对称群**当场折半为三维点稳定子群（逐点固定 $\mathbb{R}\mathbf{1}$ 的 $\mathbb{R}^4$ 线性等距限制到正交补 $\operatorname{Im}\mathbb{H}$ 后，构成到 $\operatorname{Im}\mathbb{H}$ 线性等距群的保行列式群同构 [`exists_mulEquiv_orthogonal`](lean:D5/S3/HilbertOperators/PointwiseStabilizer.exists_mulEquiv_orthogonal)，取行列式为 $1$ 的部分即得 $\mathrm{Stab}_{\mathrm{SO}(4)}(\mathbf{1}) \cong \mathrm{SO}(3)$）：

   $$
   \mathrm{Isom}^+\bigl(S^3\bigr) \;\cong\; \mathrm{SO}(4) \;\cong\; \bigl(\mathrm{SU}(2)_L \times \mathrm{SU}(2)_R\bigr)/\{\pm(I_2, I_2)\} \;\;(\dim = 6) \;\;\xrightarrow{\;\text{固定 } C = \mathbf{1}\;}\;\; \mathrm{Stab}_{\mathrm{SO}(4)}(\mathbf{1}) \;\cong\; \mathrm{SO}(3)_{\mathrm{diag}} \;\;(\dim = 3).
   $$

2. **非线性弯曲流群的二点自足与保流形性：无需第 3 点 $C$ 且严格留在 $S^3$ 上**
   在无源三元数流形 $\mathbb{T}_3 \cong S^3(R)$ 上，以弯曲圆弧取代平直弦线同时保住了**无原点性**与**状态流形闭合性**：给定任意两态 $A, B \in \mathbb{T}_3$，圆球面内禀测地弧长距离 $d_{S^3(R)}(A, B) = R\arccos\bigl(\langle A, B\rangle_{\mathbb{R}^4}/R^2\bigr) \in [0, \pi R]$（满足球面黎曼度规三角不等式 $d_{S^3(R)}(A, D) \le d_{S^3(R)}(A, B) + d_{S^3(R)}(B, D)$；注意在旋量球 $S^3(1)$ 上对跖点满足 $d_{S^3}(a, -a) = \pi$，而模去 $S^1$ 相位下沉至射影空间后的富比尼—施图迪射线角 $\operatorname{fsAngle}(a, b) = \arccos\lvert\langle a, b\rangle_{\mathbb{C}}\rvert \in [0, \frac{\pi}{2}]$ 则将 $\pm a$ 视为同一射线并满足 [`fs_angle_triangle`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.fs_angle_triangle)）与母保真核 $\kappa_{S^3}(A, B) = \cos^2\frac{d_{S^3(R)}(A, B)}{2R}$ 完全由 $\{A, B\}$ 两点内禀决定；不仅如此，由 $A$ 经 $B$ 向前惯性延伸的下一步弯曲流群反射（[§37.2](ch39-s23-least-action-geodesics-and-cosmos-ai-isomorphism.md#sec-ch39-least-action-geodesics-and-cosmos-ai-isomorphism)）直接写为

   $$
   A_2 \;=\; [B,\, A,\, B] \;=\; B \star_o \bigl(A^{-1_o} \star_o B\bigr) \;=\; B o^{-1}(o A^{-1} o)o^{-1} B \;\equiv\; B A^{-1} B \;\in\; \mathbb{T}_3,
   $$

   既严格保持在三元数球面上（$R = 1$ 时 $\lVert[B, A, B]\rVert \equiv 1$；即便在对跖点 $B = -A$ 处连接两点的连续最短测地半大圆仍带 $S^2$ 初速度方向自由度，离散流群反射终点 $[-A, A, -A] = A$ 依然处处唯一良定义），又对任何临时借用的定基辅助点 $o$ **恒等不变**（对任意基点 $o$ 均有 $[x, y, z] = x \star_o y^{-1_o} \star_o z$，[`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul)）——从两点比较读数到保球面离散流群步 $[B, A, B]$（及非对跖对 $B \neq -A$ 唯一大圆测地顺延），$100\%$ 由 $\{A, B\}$ 自身闭合完成，全程不需要任何外置第 3 点 $C$！

3. **两点齐性各向同性与临时桥 $C$ 的零残渣自消去**
   在完整六维双侧等距群 $(\mathrm{SU}(2)_L \times \mathrm{SU}(2)_R)/\{\pm(I_2, I_2)\}$ 作用 $(g_L, g_R)\cdot x = g_L x g_R^{-1}$ 下（把 $\mathrm{SU}(2)$ 认作 $\mathrm{Sp}(1)$：对单位四元数 $p, q, p', q'$，$x \mapsto p\,x\,q$ 与 $x \mapsto p'\,x\,q'$ 在 $\mathrm{Sp}(1)$ 上相同当且仅当 $(p', q') = (p, q)$ 或 $(p', q') = (-p, -q)$，[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)；取 $p = g_L$、$q = g_R^{-1}$ 即知商去 $\{\pm(I_2, I_2)\}$ 后作用忠实，且这一作用恰好给出全部 $\mathrm{SO}(4)$）：
   - **齐性（无特权中心）**：群在 $\mathbb{T}_3 \cong S^3(R)$ 上传递作用，点点曲率恒等（$K \equiv 1/R^2,\;\mathrm{Ric} = \frac{2}{R^2}g$），没有任何一点比别点更配叫“宇宙原点 $C$”（单位四元数模型上的传递性即由 [@thm-ch39-axiom-omega-two-point-homogeneity] 第 2 款取 $y = x$、$y' = x'$ 得来）；
   - **各向同性（无特权坐标轴）**：任一点 $p \in \mathbb{T}_3$ 的迷向稳定子群 $\mathrm{SO}(3)$ 在该点单位切球面 $S^2 \subset T_p\mathbb{T}_3$ 上传递作用，使 $(\mathbb{T}_3, d_{S^3(R)})$ 成为秩 $1$ 紧致**两点齐性黎曼对称空间**（Cartan 1927；Wang 1952；单位四元数模型上以读数陈述的内核验证版本见 [@thm-ch39-axiom-omega-two-point-homogeneity]）——任意点对 $(A, B)$ 在全局等距下唯一由测地距离 $d_{S^3(R)}(A, B)$ 完全刻画，没有任何特权方向轴；
   - **临时桥 $C$ 的零残渣撤除**：即便局部跨态搬运 $[A, C, D]$ 临时借用某点 $C$ 作参照桥，法则 (I) 保证桥重合时 $[A, C, C] \equiv A$ 当场自消去，法则 (II) 保证双侧平移下 $\kappa([A, C, D], [B, C, D]) \equiv \kappa(A, B)$ 与桥点 $(C, D)$ 完全无关（两者即三元比较结构 [@def-ch39-ternary-comparison-structure] 的公理字段 [`tri_self_right`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_self_right) 与 [`kappa_tri_right`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.kappa_tri_right)）；而在结构化跨语境客观诠释假设下，不动点语义所共享的客观结论必归结为与语境无关的不变公共因子（[`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)；该定理只是将客观诠释假设本身解包，不涉及迁移、读数或桥点，将其与临时桥撤除并置属模型类比）。

::: {.viz src="ternion-self-contained-no-exterior-sandbox" preset="origin-free-no-point-c" height="500"}
消去外置 C 点卡：拖动外置参考点 $C(\varphi)$，品红锚定向量和 $A + B - C$ 随 $C$ 漂移且脱离球壳（$C_1$ 处模方 $1.1716$，$C_2$ 处暴涨至 $4.0000$），而青色弯曲流群步 $[B, A, B] = (0, -\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0)$ 严格留在单位球壳上（模方 $1.0000$，跨八组辅助基点偏差 $0.0000$；平行四边形范数律、基点群还原、单位四元数模型的两点齐性及客观不变公因子由 Lean 定理锚定，两点齐性空间的分类出自经典文献，偏差由实时数值对账给出）。
:::

## 39.4.4 “没有之外”的四重几何与关系论证：内禀去嵌入、度规对跖重聚、希高德分解与观测商闭合 {#sec-ch39-27-4}

当外置第 3 点 $C$ 被彻底铲除，最后一个悬念迎刃而解：**在三元数宇宙本体 $\mathbb{T}_3$（以及耦合多概念三元数场丛构成的完备比较本体流形 $\mathcal{M}_{\mathrm{ont}}$）之外，还存不存在一个“外面”？** 答案在微分几何、黎曼度规、三维流形拓扑与关系商闭合四个层面上同时指向**无外部**，但四个层面的分量不同：前三重只说明 $\mathbb{T}_3$ 自身无边界、无需外部容器即可定义度规与拓扑，而无边界的内禀球面并不因此穷尽更大的物理空间或态集（嵌在 $\mathbb{R}^4$ 中的圆球面照样有 $\lVert q\rVert<1$ 与 $\lVert q\rVert>1$ 两块余区域）；在特征秩至多八的三元比较结构之内，极大闭合已是内核验证的定理：其中单位四元数模型的保迁移、保读数副本就是整个结构，且八不可改进（[@thm-ch39-axiom-omega-quaternion-model-maximality]）；对任意特征秩与物理读法，“无外部”仍最终依赖第四重里态集观测完备的极大／极小闭合模型公设：

1. **第一重（拆穿嵌入错觉）：四维环境空间 $\mathbb{R}^4$ 只是平直坐标草稿纸，内禀本体无球内球外**。
   人类直觉常以为“既然 $\mathbb{T}_3 \cong S^3(1)$ 是三维球面，那球壳里面 $\lVert q\rVert < 1$ 与球壳外面 $\lVert q\rVert > 1$ 不就是它的外部吗？”这是把**外在笛卡尔嵌入辅助空间 $\mathbb{R}^4$** 误认作了物理实在。由高斯绝妙定理与黎曼内禀流形几何（Gauss 1827；Riemann 1854 讲演 / 1868 刊印），流形的度规、测地线与曲率完全内禀定义在三维 $\mathbb{T}_3$ 上，无需任何高维环境容器；而在母公理 $\mathrm{AXIOM}\text{-}\Omega$ 模型下，一切真实状态必满足自重合归一律 $\kappa(x, x) \equiv 1$（在三元比较结构中由 [`kappa_self`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.kappa_self) 直接给出，对应内积空间单位范数态全同判据 [`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization)），所谓 $\lVert q\rVert \neq 1$ 的离壳坐标点在状态本体论中严格是**空集**。

2. **第二重（度规论证）：“一直向外走”精确等于“向对跖内点重聚”**。
   站在任意一点 $A \in \mathbb{T}_3 \cong S^3(R)$，向三维切空间 $T_A\mathbb{T}_3$ 的**所有方向**（整张单位方向球 $S^2$）同时发射单位速率测地线，试图寻找“流形之外”。在开区间 $0 < r < \pi R$（$\chi = r/R \in (0, \pi)$）正则的测地极坐标 $ds^2 = dr^2 + R^2\sin^2(r/R)\,d\Omega_{S^2}^2$ 下，距 $A$ 测地距离为 $r$ 的波前二维球面面积 $\mathcal{A}(r)$ 与包络三维球体积 $V(r)$（含向两端极点坐标奇点 $r = 0, \pi R$ 的连续延拓）精确等于：

   $$
   \mathcal{A}(r) \;=\; 4\pi R^2 \sin^2\!\left(\frac{r}{R}\right), \qquad V(r) \;=\; \int_0^r \mathcal{A}(s)\,ds \;=\; \pi R^3\!\left(\frac{2r}{R} - \sin\frac{2r}{R}\right) \qquad (0 \le r \le \pi R).
   $$

   凝视这道公式揭示的几何反转：
   - 在近半程 $0 < r < \frac{\pi}{2}R$ 内，波前球面随 $r$ 扩张（小距离渐近 $\mathcal{A}(r) = 4\pi r^2\bigl(1 - \frac{r^2}{3R^2} + \mathcal{O}(r^4)\bigr)$），至正交赤道球面 $r = \frac{\pi}{2}R$（$\kappa_{S^3} = \frac{1}{2}$）处达到全流形最大波前面积 $\mathcal{A}_{\max} = 4\pi R^2$，包络整整一半体积 $V(\frac{\pi}{2}R) = \pi^2 R^3$；
   - 一旦越过赤道进入后半程 $\frac{\pi}{2}R < r < \pi R$，所有向外笔直疾行的测地线**既未撞上任何墙壁、亦未发生半点折返**，波前球面面积 $\mathcal{A}(r)$ 却开始单调缩小，并于 $r \to \pi R$ 时精确收缩归零 $\mathcal{A}(\pi R) = 0$，包络满全部有限体积 $V(\pi R) = 2\pi^2 R^3$——**向四面八方“往外逃逸”的全部射线，最终在唯一一颗对跖内点 $\bar{A}$（$\kappa_{S^3}(A, \bar{A}) = 0$）处严丝合缝地重新聚焦为一！** 在正曲率三元数中，“极度向外”在度规上字面等同于“向对跖内点向内收拢”。

::: {.viz src="ternion-self-contained-no-exterior-sandbox" preset="wavefront-outward-is-inward" height="500"}
向外即向内测地重聚卡：自 $A$ 向全方向发射十八条青色测地射线，琥珀波前面积 $\mathcal{A}(r) = 4\pi\sin^2 r$ 在接缝 $r = \frac{\pi}{2}$ 达峰值 $4\pi \approx 12.5664$（包络 $50\%$ 体积 $\pi^2$），越过接缝后不撞墙、不折返而单调收缩，于 $r = \pi$ 精确重聚于对跖内点 $\bar{A}$（$\mathcal{A}(\pi) = 0$，包满 $2\pi^2$；波前面积与体积公式由直接积分导出，内禀度规出自微分几何经典文献，曲线由实时数值绘制）。
:::

3. **第三重（拓扑论证）：单点紧化与亏格 $0$ 赤道希高德（Heegaard）分解将“无穷远外部”收编为对称有限闭球**。
   经对跖点 $\bar{A}$ 作球极投影，$\mathbb{T}_3 \setminus \{\bar{A}\}$ 与整座平直欧氏空间 $\mathbb{R}^3$ 微分同胚，故 $\mathbb{T}_3 \cong \mathbb{R}^3 \cup \{\infty\}$ 正是局部紧三维空间的亚历山德罗夫单点紧化（Alexandroff 1924）：平直视野里遥不可及的“无穷远天际球壳”，在三元数本体上仅仅是与任何普通点等距同构的一颗内点 $\bar{A}$。沿赤道球面 $S^2_{\mathrm{eq}} = \{r = \frac{\pi}{2}R\}$ 作度规等分切剖，同时在闭连通定向三维流形的希高德柄体分解理论（Heegaard 1898 / 1916）中实现唯一刻画三维球面 $S^3$ 的**亏格 $0$ 希高德分解**：

   $$
   \mathbb{T}_3 \;\cong\; B_{\mathrm{in}}^3 \;\cup_{S^2_{\mathrm{eq}}}\; B_{\mathrm{out}}^3, \qquad \operatorname{Vol}\bigl(B_{\mathrm{in}}^3\bigr) \;=\; \operatorname{Vol}\bigl(B_{\mathrm{out}}^3\bigr) \;=\; \pi^2 R^3.
   $$

   站在局部三维闭球 $B_{\mathrm{in}}^3$ 内部向外张望，越过边界面 $S^2_{\mathrm{eq}}$ 的补集闭包 $\mathbb{T}_3 \setminus \operatorname{int}(B_{\mathrm{in}}^3)$ 根本不是无底虚空，而仅仅是以对跖点 $\bar{A}$ 为中心、体积同为 $\pi^2 R^3$ 的**另一半等距同构有限闭球 $B_{\mathrm{out}}^3$**！两只实心三维球沿公共赤道球面无缝对粘，不留任何通往“第三外部”的漏口。

::: {.viz src="ternion-self-contained-no-exterior-sandbox" preset="heegaard-antipodal-no-exterior" height="500"}
希高德双球粘合无外部卡：$\mathbb{T}_3 \cong B_{\mathrm{in}}^3 \cup_{S^2_{\mathrm{eq}}} B_{\mathrm{out}}^3$ 撤去底板坐标草稿，品红虚线将两只实心三维球表面上的同一赤道接缝点逐对相连——穿过 $B_{\mathrm{in}}^3$ 边界步入的并非无边外部虚空，而是以对跖点 $\bar{A}$ 为中心、同体积 $\pi^2$ 的另一半有限闭球 $B_{\mathrm{out}}^3$（亚历山德罗夫单点紧化与亏格 $0$ 希高德分解出自拓扑文献，双球投影读法属模型诠释）。
:::

4. **第四重（观测商核定理与关系闭合模型）：内部比较截面吸收可区分候选态，无探针起伏的常值标签类由极小本体公设剔除**。
   在范畴论中，米田引理通过全范畴可表函子 $Y \mapsto \mathrm{Hom}_{\mathcal{C}}(-, Y)$（其中每个对象恒带恒等态射 $\mathrm{id}_Y \in \mathrm{Hom}_{\mathcal{C}}(Y, Y)$，Yoneda 1954）在同构意义下刻画对象；而在本书的比较本体模型中，我们将抽象商核定理与比较闭合公设严格分层：在扩展候选集 $\widetilde{\mathcal{M}} := \mathcal{M}_{\mathrm{ont}} \sqcup \{X\}$ 上考察限制在内部探针上的比较读出截面映射 $r_{\mathrm{int}}(z) := \bigl(\kappa(x, z)\bigr)_{x \in \mathcal{M}_{\mathrm{ont}}}$。由观测划分拓扑不可分核定理（[`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel)），$\widetilde{\mathcal{M}}$ 中任意两元素在由 $r_{\mathrm{int}}$ 诱导的划分拓扑中拓扑不可分，当且仅当整条读出截面严格相等 $r_{\mathrm{int}}(z_1) = r_{\mathrm{int}}(z_2)$（注意该定理给出的是**按读出截面取值的纤维等价类**，而非集合论空集）：
   - **若 $X$ 对 $\mathcal{M}_{\mathrm{ont}}$ 展现非常值合法半正定比较截面**：倘若 $r_{\mathrm{int}}(X) = r_{\mathrm{int}}(x_0)$ 与某内部态 $x_0 \in \mathcal{M}_{\mathrm{ont}}$ 读出全同，则划分核定理直接将二者归入同一观测等价类，按[附录 E](appendix-e.md) `H1` 外延商认同 $[X] = [x_0] \in \mathcal{M}_{\mathrm{ont}}$；倘若 $r_{\mathrm{int}}(X)$ 给出新的合法非常值半正定比较截面，则按完备比较本体 $\mathcal{M}_{\mathrm{ont}}$ 囊括一切合法可比较态的**极大闭合模型公设**，该态本就属于多概念场本体内部。当 $\widetilde{\mathcal{M}}$ 本身是特征秩至多八的三元比较结构、$\mathcal{M}_{\mathrm{ont}}$ 是其中单位四元数模型的保读数副本时，这一步不靠公设：副本就是整个结构，$X$ 本身是某个内部态（副本也保迁移时见 [@thm-ch39-axiom-omega-quaternion-model-maximality] 第 1 款；只保读数时见 [@rem-ch39-comparison-rank-spectrum-and-round-spheres]，手工推导）；阈值八精确，特征秩至多九时已有既保迁移又保读数、却不是双射的副本（该定理第 2 款），它保读数因而单射，像是真子集；
   - **若 $X$ 对全体内部探针 $x \in \mathcal{M}_{\mathrm{ont}}$ 仅具常值无起伏读出（$\exists c_X \in [0, 1],\; \forall x \in \mathcal{M}_{\mathrm{ont}},\; \kappa(x, X) = c_X$）**：在 $r_{\mathrm{int}}$ 诱导的划分拓扑下，不同常数值 $c_1 \neq c_2$ 分属不同的常值读出纤维等价类 $r_{\mathrm{int}}^{-1}(\mathrm{const}_{c_0})$——每个实际取到的常数值各成一类（特别地，对全体内部探针恒零耦合 $c_X = 0$ 的标签归并入唯一的零读出商类 $r_{\mathrm{int}}^{-1}(0)$）；若 $\mathcal{M}_{\mathrm{ont}}$ 是单位四元数模型、$X$ 的加入保持读数可在 $\mathbb{R}^5$ 中实现，则常值读数只能是 $c_X = \frac{1}{\sqrt{2}}$：由 [@thm-ch39-axiom-omega-quaternion-model-maximality] 第 4 款，读数为 $\frac{a + \langle b, x\rangle}{\sqrt{2}}$ 且 $a^2 + \lVert b\rVert^2 = 1$，对一切单位 $x$ 为常数迫使 $b = 0$，读数非负再给出 $a = 1$；若 $\mathcal{M}_{\mathrm{ont}}$ 仍是单位四元数模型，只要求 $\kappa(X, X) = 1$ 且 $\mathcal{M}_{\mathrm{ont}} \sqcup \{X\}$ 上的读数非负并保持格拉姆半正定，则常值读数恰取遍 $[0, \frac{1}{\sqrt{2}}]$（同一款的（i）与（iii）取 $d = 1$，常值仍迫使 $b = 0$，故 $c_X = \frac{a}{\sqrt{2}}$ 而 $0 \le a \le 1$）：$\frac{1}{\sqrt{2}}$ 可在 $\mathbb{R}^5$ 中实现，更小的每个值都恰好多用一维，需要 $\mathbb{R}^6$（手工推导），这里只扩张读数，不扩张迁移；由于任意常值截面 $r_{\mathrm{int}}(X) \equiv c_0$ 在全体内部探针之间均无任何状态分辨起伏（$\forall x_1, x_2 \in \mathcal{M}_{\mathrm{ont}},\;\kappa(x_1, X) = \kappa(x_2, X)$），本书的**极小比较本体模型公设**将一切此类无内部探针起伏的常值外挂类作为非动力学冗余标签剔除，绝不构成物理“外部空间”。

   **复合中的零读出算符（手工推导）。** 两个自旋 $1/2$ 与一个自旋 $1$ 的张量积有 $12$ 维。总自旋 $0,1,2$ 的扇区维数为 $1,6,5$，其中自旋 $1$ 有两份。取比较点在自旋 $0$ 与 $2$ 的扇区上为恒等，在自旋 $1$ 的重数空间上为 $x\in\mathrm{SU}(2)$。两组扇区分别占 $6$ 维，所以归一化迹配对仍给出母模型的五维读数 $\kappa(x,y)=(1+\langle x,y\rangle_{\mathbb R^4})/2$。在点的张成内，一个读数为实数的候选的比较截面写作 $(a+\langle b,x\rangle)/2$。非负且能触零要求 $a=\lVert b\rVert$，自比为一又给出 $a^2+\lVert b\rVert^2=2$，故 $a=1$ 且 $b$ 已是单位四元数点。这正是 [@thm-ch39-axiom-omega-quaternion-model-maximality] 第 5 款的触零情形。可是在整个对易代数中，若 $P_j$ 投影到总自旋 $j$，那么 $5P_0-P_2$ 与共同门对易，有正范数，与每个比较点的迹配对却恰为零。点的条件成立，变换的条件失效。多出的正交方向把对易代数扩为 $\mathbb C\oplus M_2(\mathbb C)\oplus\mathbb C$，复维数为六。

## 39.4.5 形式化锚点、双层“球内/球外”辨析与向两阶关系场论的过渡 {#sec-ch39-27-5}

我们将自包含三元数拓扑粒子、场·波·粒三阶同体、“没有之外”的四重论证以及它们与[终章](coda.md)《在所有的球之外》的精确层级分工正式收束如下：

::: {.definition #def-ch39-self-contained-ternion-trinity-and-no-exterior title="自包含三元数拓扑粒子、场·波·粒三阶读数同体与本体无外闭合（模型定义）"}
在无源母公理 $\mathrm{AXIOM}\text{-}\Omega$（[@def-ch39-axiom-omega-ternary-comparison-closure]）唯一锁定的单连通三维三元数流形 $\mathbb{T}_3 \cong S^3(R)$（单位曲率归一 $R = 1$）上，定义**自包含三元数本体三合一与无外闭合模型**：

1. **自包含拓扑粒子与三阶读数同体**：同一枚紧致无边流形 $\mathbb{T}_3$（$\partial\mathbb{T}_3 = \emptyset,\;\operatorname{Vol} = 2\pi^2 R^3$）在全局平行化无散切标架与闭合体积三形式（$T\mathbb{T}_3 \cong \mathbb{T}_3 \times \mathbb{R}^3,\;d\eta_1 \equiv 0$）读数下显影为**无奇点原生连续场**，在霍普夫圆纤维相移、圆周双覆盖路径提升与球面 $k = 1$ 第一非平凡空间拉普拉斯本征模（$\Delta_{S^3(R)}\psi_\mu = -\frac{3}{R^2}\psi_\mu$，配时间演化）读数下显影为**无反射相干波**，在闭流形三阶同伦整绕数（$Q_{\mathrm{top}} = \frac{1}{2\pi^2 R^3}\int_{S^3(R)}\operatorname{vol}_{S^3(R)} = \frac{1}{2\pi^2}\int_{S^3(1)}\eta_1 = 1 \in \pi_3(\mathbb{T}_3) \cong \mathbb{Z}$）与跨尺度重整 $\Lambda^3_\ell \equiv \Lambda^0_{\ell+1}$ 读数下显影为**不可分自包含粒子**；
2. **无特权参照点与模型闭合**。三元迁移 $[B,A,B]$ 留在单位球面上，且圆球的两点齐性使所有参照点地位相同。特征秩至多八时，保读数的单位四元数副本就是整个比较结构（也保迁移时见 [@thm-ch39-axiom-omega-quaternion-model-maximality]，只保读数时见 [@rem-ch39-comparison-rank-spectrum-and-round-spheres]，手工推导）。在物理读法中，态空间与探针的“没有之外”还采用本节的闭合公设。
:::

::: {.theorem #thm-ch39-self-contained-ternion-and-no-exterior-anchors title="有限球面闭链与单纯二上链无边正合、自旋因子三维叉乘分类、圆周双覆盖无截面与定初值唯一提升及整圈换叶、布洛赫纯态单位球满射、实内积平行四边形范数律、射影富比尼—施图迪角三角不等式、单位格拉姆全同、观测划分商核与客观不变公因子定理" lean="D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact,D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness,D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/Matrix/NumericalRange.blochPure_norm,D5/S3/Quantum/Matrix/NumericalRange.blochPure_surjective,D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law,D5/S3/QuantumBounds/FubiniStudyRecordTime.fs_angle_triangle,D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization,D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel,D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor"}
以下十二项经 Lean 4 内核验证的数学定理共同锚定无边界闭合、双覆盖提升与布洛赫满射、平直内积范数对比及观测商核：

1. **有限球面旋转系统面边界闭链正合、全有限单纯形二上链缺陷修复与正合及自旋因子三维叉乘分类**（[`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact)、[`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness)、[`complete_consequences`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences)）：在有限连通非空有向边简单图 $G$ 的球面旋转系统 $R$（$V - E + F = 2$）上，$\mathbb{Z}_2$ 面边界算子在每条边上取两侧面标号之和，其核恰为常值面标号，值域精确等于简单闭链空间 $\operatorname{simpleCycleSpace}(G)$；在任意有限非空顶点集 $V$ 与加法交换群 $A$ 上，任意二上链 $F : V^3 \to A$（无须预先假定交错性）满足全体锚点面误差总和等于四面体缺陷数 $\sum_{r \in V}\operatorname{faceErrors}(F, r) = \operatorname{tetraDefects}(F)$、鸽巢平均界与边势修复上界，且全体有序四元组四面体上边缘恒零 $F(i,j,k) - F(r,j,k) + F(r,i,k) - F(r,i,j) = 0$ 当且仅当存在边势 $\mathrm{edge} : V^2 \to A$ 使 $F(i,j,k) = \mathrm{edge}(j,k) - \mathrm{edge}(i,k) + \mathrm{edge}(i,j)$；在四维自旋因子 $E$ 上，任意满足二点格拉姆半正定公理 P2 与相位平衡公理 PB（见 [@thm-appf-spin-factor-classification]，不预设双线性）的二元积 $D$ 必唯一对应某种定向 $\varepsilon \in \{+, -\}$ 的三维带符号叉乘，并满足全套泡利矩阵接口；
2. **圆周平方双覆盖无连续全局截面、定初值唯一路径提升与整圈闭回路换叶及单比特布洛赫纯态单位球满射**（[`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`blochPure_norm`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_norm)、[`blochPure_surjective`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_surjective)）：单位圆平方双覆盖 $z \mapsto z^2$ 不存在连续全局右逆截面，但在给定初始纤维上层点 $w_0 \in S^1$（$w_0^2 = \gamma(0)$）时，每条底空间连续路径 $\gamma : I \to S^1$ 均具以 $w_0$ 为起点的唯一连续提升，且绕底圆周整圈闭回路 $e^{2\pi i t}$ 从 $+1$ 提升时无断点地抵达对跖叶 $-1$；同时，每个单位复二维态矢 $v \in \mathbb{C}^2$ 诱导单位长度布洛赫矢 $\lVert\operatorname{bloch}(v v^\dagger)\rVert = 1$，且满射覆盖整张单位球面 $S^2 \subset \mathbb{R}^3$；
3. **实内积空间平行四边形范数律与复内积空间单位态射影富比尼—施图迪角三角不等式**（[`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law)、[`fs_angle_triangle`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.fs_angle_triangle)）：实内积空间 $E$ 上任意两向量 $x, y \in E$ 恒满足 $\lVert x + y\rVert^2 + \lVert x - y\rVert^2 = 2(\lVert x\rVert^2 + \lVert y\rVert^2)$；复内积空间 $E$ 上任意三单位向量 $a, b, c$ 的射影富比尼—施图迪角 $\operatorname{fsAngle}(u, v) = \arccos\lvert\langle u, v\rangle_{\mathbb{C}}\rvert$ 满足 $\operatorname{fsAngle}(a, c) \le \operatorname{fsAngle}(a, b) + \operatorname{fsAngle}(b, c)$；
4. **单位范数格拉姆重叠全同判据、观测划分拓扑不可分核与跨语境客观主张不变公因子**（[`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization)、[`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel)、[`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)）：实或复内积空间中任意单位范数态族满足 $\langle\mathrm{record}_i, \mathrm{record}_j\rangle_{\mathbb{K}} = 1 \iff \mathrm{record}_i = \mathrm{record}_j$ 并构成等价关系；任意读出映射 $r$ 诱导的观测划分拓扑中两点拓扑不可分当且仅当 $r(x) = r(y)$；任何满足结构化跨语境客观诠释假设的主张必存在与具体语境无关的不变公共因子，使所有语境下的不动点语义都映至该公共因子。
:::

::: proof
第 1 款分别由球面欧拉示性数 $V - E + F = 2$ 的秩—零化度计数、任意二上链的锚点双重计数与锥同伦修复界，以及自旋因子定向分类得出（参 [@thm-ch39-axiom-omega-ternary-closure-anchors]）；第 2 款由连通区间上平方半角符号反变、覆盖路径提升唯一性与整圈端点求值（见 [§38.3](ch39-s03-spinors-and-spacetime.md) [@thm-ch39-double-cover-no-section-and-720-lift]）及极角半角旋量原像构造得出（参 [@thm-ch39-axiom-omega-five-qm-postulates-anchors]）；第 3 款分别由范数平方展开消去交叉项（见 [第 1 章](ch01-measurement.md) [@thm-parallelogram-norm-law]）与复内积射影三角不等式得出（参 [@thm-ch39-least-action-geodesics-and-cosmos-ai-anchors]）；第 4 款由 $\lVert u - v\rVert^2 = 2 - 2\operatorname{Re}\langle u, v\rangle_{\mathbb{K}}$、划分拓扑开邻域交核与客观诠释定义解包直接证出（见 [§38.4](ch39-s04-orthogonal-self-folding.md)、[§38.5](ch39-s13-single-cosmic-field-and-indra-net.md#sec-ch39-single-cosmic-field-and-indra-net)）。完整证明由 Lean 内核检查。
:::

§39.4.3 第 3 条所引的两点齐性在单位四元数模型上有一个只用读数陈述、由内核验证的版本：左右平移 $z \mapsto p z q$ 保持读数，读数相同的两对点总能由某个左右平移互相送到。由于 $\kappa = \cos^2\frac{d_{S^3}}{2}$ 在 $d_{S^3} \in [0, \pi]$ 上严格单调，读数相同即测地距离相同。

::: {.theorem #thm-ch39-axiom-omega-two-point-homogeneity title="单位四元数模型的两点齐性" lean="D5/S3/Quantum/AURICOmega/QuaternionTwoPointHomogeneity.kappa_mul_mul,D5/S3/Quantum/AURICOmega/QuaternionTwoPointHomogeneity.exists_mul_mul_eq_of_kappa_eq"}
在单位四元数群 $\mathrm{Sp}(1)$ 上取读数 $\kappa(x, y) = \frac{1 + \langle x, y\rangle}{2}$（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 3 款的模型），其中 $\langle -, -\rangle$ 为 $\mathbb{H} \cong \mathbb{R}^4$ 上的标准实内积。则：

1. 对一切 $p, q, x, y \in \mathrm{Sp}(1)$，$\kappa(p x q,\, p y q) = \kappa(x, y)$；
2. 对一切 $x, y, x', y' \in \mathrm{Sp}(1)$，若 $\kappa(x, y) = \kappa(x', y')$，则存在 $p, q \in \mathrm{Sp}(1)$ 使 $p x q = x'$ 且 $p y q = y'$。
:::

::: proof
第 1 款源于左右平移均可写成三元迁移的复合，从而由法则 (II) 的双侧不变性直接保持读数。第 2 款利用第 1 款归约为商 $a := x^{-1}y$ 与 $a' := x'^{-1}y'$ 具有相同实部及等长虚部，于是存在单位四元数 $c$ 使 $c a = a' c$；取 $p := x' c x^{-1}$、$q := c^{-1}$ 即得 $p x q = x'$ 且 $p y q = y'$。完整证明由 Lean 内核检查。
:::

§39.4.4 第四重所依赖的极大闭合，在特征秩至多八的三元比较结构之内有一个由内核验证的版本：单位四元数模型的保迁移、保读数副本就是整个结构，八不可改进；特征秩至多五时只需保读数。它建立在读数的单点扩张的完全刻画之上。

::: {.theorem #thm-ch39-axiom-omega-quaternion-model-maximality title="单位四元数模型在特征秩至多八中的极大性与读数的单点扩张" lean="D5/S3/Quantum/AURICOmega/QuaternionModelMaximality.bijective_of_hasFeatureRank_le_eight,D5/S3/Quantum/AURICOmega/QuaternionModelMaximality.forall_bijective_iff_le_eight,D5/S3/Quantum/AURICOmega/QuaternionModelMaximality.bijective_of_hasFeatureRank_five_of_kappa,D5/S3/Quantum/AURICOmega/QuaternionReadingOnePointExtension.tfae_onePointExtension,D5/S3/Quantum/AURICOmega/QuaternionReadingOnePointExtension.hasOnePointFeatureRank_five_iff,D5/S3/Quantum/AURICOmega/QuaternionReadingOnePointExtension.exists_eq_one_iff_exists_eq_kappa,D5/S3/Quantum/AURICOmega/QuaternionReadingOnePointExtension.exists_eq_zero_iff_exists_eq_kappa"}
在单位四元数群 $\mathrm{Sp}(1)$ 上取迁移 $[x, y, z] = x y^{-1} z$ 与读数 $\kappa(x, y) = \frac{1 + \langle x, y\rangle}{2}$（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 3 款的模型），$\langle -, -\rangle$ 为 $\mathbb{H} \cong \mathbb{R}^4$ 上的标准实内积。对三元比较结构 $(M, [-,-,-]_M, \kappa_M)$（[@def-ch39-ternary-comparison-structure]），称映射 $j : \mathrm{Sp}(1) \to M$ **保迁移**，若对一切 $x, y, z$ 有 $j([x, y, z]) = [j(x), j(y), j(z)]_M$；称 $j$ **保读数**，若对一切 $x, y$ 有 $\kappa_M(j(x), j(y)) = \kappa(x, y)$。则：

1. 若 $M$ 的特征秩至多 $r$ 且 $r \le 8$，则每个保迁移且保读数的映射 $j : \mathrm{Sp}(1) \to M$ 都是双射；
2. 对每个自然数 $r$：“对一切载体 $M$、$M$ 上一切特征秩至多 $r$ 的三元比较结构与一切保迁移且保读数的映射 $j : \mathrm{Sp}(1) \to M$，$j$ 都是双射”成立，当且仅当 $r \le 8$；
3. 若 $M$ 的特征秩至多 $5$，则每个保读数的映射 $j : \mathrm{Sp}(1) \to M$ 都是双射；
4. 对任意 $f : \mathrm{Sp}(1) \to \mathbb{R}$ 与 $d \in \mathbb{R}$，下列三条等价：（i）对一切 $n \in \mathbb{N}$、$x_1, \dots, x_n \in \mathrm{Sp}(1)$、$c_1, \dots, c_n \in \mathbb{R}$ 与 $t \in \mathbb{R}$，

   $$
   d\,t^2 + 2t\sum_{i} c_i f(x_i) + \sum_{i, k} c_i c_k\,\kappa(x_i, x_k) \;\ge\; 0;
   $$

   （ii）上式对 $n = 6$ 的一切 $x_1, \dots, x_6$、$c_1, \dots, c_6$ 与 $t$ 成立；（iii）存在 $a \in \mathbb{R}$ 与 $b \in \mathbb{H}$，使 $a^2 + \lVert b\rVert^2 \le d$ 且对一切 $x \in \mathrm{Sp}(1)$ 有 $f(x) = \frac{a + \langle b, x\rangle}{\sqrt{2}}$。并且，存在 $\varphi : \mathrm{Sp}(1) \sqcup \{\ast\} \to \mathbb{R}^5$ 使 $\kappa(x, y) = \langle\varphi(x), \varphi(y)\rangle$、$f(x) = \langle\varphi(x), \varphi(\ast)\rangle$ 对一切 $x, y$ 成立且 $\lVert\varphi(\ast)\rVert = 1$，当且仅当存在 $a \in \mathbb{R}$ 与 $b \in \mathbb{H}$，使 $a^2 + \lVert b\rVert^2 = 1$ 且对一切 $x$ 有 $f(x) = \frac{a + \langle b, x\rangle}{\sqrt{2}}$；
5. 若 $f$ 满足第 4 款（i）且 $d = 1$，则 $f$ 在某点取值 $1$ 当且仅当存在 $x_0 \in \mathrm{Sp}(1)$ 使对一切 $x$ 有 $f(x) = \kappa(x, x_0)$；若 $f$ 满足第 4 款中的 $\mathbb{R}^5$ 实现且处处 $f \ge 0$，则 $f$ 在某点取值 $0$ 当且仅当存在 $x_0 \in \mathrm{Sp}(1)$ 使对一切 $x$ 有 $f(x) = \kappa(x, x_0)$。
:::

::: proof
第 4 款利用旧点格拉姆型的平方分解，结合五点 $1, -1, \mathbf{i}, \mathbf{j}, \mathbf{k}$ 零组合迫使 $f$ 仿射，并在 $\mathbb{R}^5$ 实现下由柯西—施瓦茨不等式锁定 $a^2 + \lVert b\rVert^2 = 1$；第 5 款为其等号情形。第 1 款先由保读数得单射，若某点 $m \in M$ 的单点扩张满足 $\lVert b\rVert^2 < \frac{1}{2}$，则副本特征向量与其经 $m$ 的右平移分量差可构造九个两两正交的非零向量，与 $r \le 8$ 矛盾，由此迫使 $m$ 落在像中；第 2 款的反向则由模 $2$ 双层单位四元数构成特征秩至多 $9$ 的真子集反例给出。第 3 款借助平移副本的秩五单点扩张上界锁定 $a = \frac{1}{\sqrt{2}}$ 与 $\lVert b\rVert^2 = \frac{1}{2}$，从而同样证得满射。完整证明由 Lean 内核检查。
:::

除了保读数，定理第 1 款对副本还有两个要求：保持迁移，而且是整张 $S^3$ 的副本。只看读数的第 3 款又止于特征秩五。这些要求省得掉吗？只有球面上的一小片够不够？特征秩五以上又有哪些比较结构，读数在那里还管得住迁移吗？

::: {.remark #rem-ch39-comparison-rank-spectrum-and-round-spheres title="特征秩的谱，以及由一小片圆球面认出整个模型"}
**手工推导。** 特征秩取精确值，也就是使读数可在 $\mathbb{R}^r$ 中实现的最小 $r$；$S^d$ 是 $\mathbb{R}^{d+1}$ 中的单位球面。

1. **秩谱。** 设 $M$ 是非空、链连通的三元比较结构（[@def-ch39-ternary-comparison-structure]），特征秩 $n$ 有限。若 $[x, y, z] = [z, y, x]$ 对一切 $x, y, z$ 成立，则 $n$ 为奇数；若结构非交换，则 $n \in \{5, 7\}$ 或 $n \ge 9$。两类各自允许的值全都取得到，而且能由读数完备的同类结构取到。
2. **一小片圆球面。** 设 $M$ 是特征秩至多八的任意三元比较结构，$d \ge 2$，$A \subseteq S^d$ 含有一个非空开集，映射 $j : A \to M$ 对一切 $x, y \in A$ 满足 $\kappa(j(x), j(y)) = \frac{1 + \langle x, y\rangle}{2}$。则存在从单位四元数模型到 $M$、保持迁移与读数的双射；特别地，$M$ 的特征秩为五，且 $d \in \{2, 3\}$。若 $d = 3$，把 $S^3$ 认作 $\mathrm{Sp}(1)$，则 $j$ 恰有一种方式延拓成保读数的映射 $\mathrm{Sp}(1) \to M$，仍记作 $j$；它是双射，并且要么保持迁移，要么把迁移反过来，即 $j([x, y, z]) = [j(z), j(y), j(x)]$ 对一切 $x, y, z$ 成立。
3. **任意特征秩。** 设 $M$ 是任意三元比较结构，特征秩可以无穷；映射 $j : \mathrm{Sp}(1) \to M$ 满足 $\kappa(j(x), j(y)) = \frac{1 + \langle x, y\rangle}{2}$。记 $\lambda = \kappa([j(\mathbf{i}), j(1), j(\mathbf{j})], j(\mathbf{k}))$。则 $\lambda \in [0, 1]$，对一切 $x, y, z, u \in \mathrm{Sp}(1)$ 有

   $$
   \kappa\bigl([j(x), j(y), j(z)],\, j(u)\bigr) = \lambda\,\frac{1 + \langle x\bar{y}z, u\rangle}{2} + (1 - \lambda)\,\frac{1 + \langle z\bar{y}x, u\rangle}{2}.
   $$

   $\lambda = 1$ 时 $j$ 保持迁移，$\lambda = 0$ 时 $j$ 把迁移反过来；$0 < \lambda < 1$ 时两者都不成立，$j$ 不是满射，$M$ 的特征秩至少为九。$[0, 1]$ 中每个 $\lambda$ 都会出现。
4. **条件精确。** “每个保读数的映射 $\mathrm{Sp}(1) \to M$ 都是满射”对一切特征秩至多 $r$ 的 $M$ 成立，当且仅当 $r \le 8$。第 2 款中 $d \ge 2$ 不能去掉，特征秩为三的圆周就是反例；公理 $\kappa \ge 0$ 也不能去掉。

第 2、3 款不要求 $j$ 连续或保持迁移，也不要求 $M$ 链连通、读数完备或非交换。
:::

秩谱是一笔小账。链连通、特征秩有限的结构补上读数的极限点，就成为紧连通群；读数是不可约特征标的正权和，每个表示所占的维数是该表示维数的平方（§39.1.3）。读数非负使平凡表示必在其中，占 $1$；其余一维表示成共轭对出现，每对占 $2$；二维表示自共轭时占 $4$，否则成对占 $8$；更高维的至少占 $9$。非交换要求有一个维数至少为二的表示，于是有 $1 + 4 = 5$、$1 + 4 + 2 = 7$、$1 + 4 + 4 = 9$、$1 + 9 = 10$，再逐对添一维表示就得到以后的每个数。六与八要在 $1 + 4$ 之外再补 $1$ 或 $3$，成对的表示补不出奇数。紧群的这些事实见 T. Bröcker 与 T. tom Dieck（*Representations of Compact Lie Groups*, Springer, 1985，DOI [10.1007/978-3-662-12918-0](https://doi.org/10.1007/978-3-662-12918-0)）。第 1 款与整张球面情形的证明见[秩谱的完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0ab82a666c980fa3853a891bb6425b6e54c7fcc3/experiments/quantum-geometry/ch39-structure-theorems/ternary-comparison-rank-spectrum.md)。

第 2、3 款的证明从左平移入手。副本在特征空间里是圆球面上的一片；用它的点作左平移，得到的变换随点仿射变化，而且都是正交的。正交性只是点坐标的二次等式，二次多项式若在球面的一小片上为零，就在整张球面上为零，所以一小片已经定下整张球面。真正被转动的子空间带有四元数作用，维数是四的倍数。读数非负又给出一个被一切平移固定的非零向量，所以总维数至多八时，被转动的部分恰为四维，球面上的点就生成一份完整的单位四元数模型。这份模型之外若还有一点，特征空间就得有 $1 + 4 + 4 = 9$ 个独立方向。正交变换的线性族如何带来这种四的倍数，见 A. Hurwitz（*Über die Komposition der quadratischen Formen von beliebig vielen Variablen*, *Nachr. Ges. Wiss. Göttingen*, 309–316, 1898；重印于 *Mathematische Werke*, 565–571, 1963，DOI [10.1007/978-3-0348-4160-3_39](https://doi.org/10.1007/978-3-0348-4160-3_39)）与 J. Radon（*Lineare Scharen orthogonaler Matrizen*, *Abh. Math. Sem. Univ. Hamburg* **1**, 1–14, 1922，DOI [10.1007/BF02940576](https://doi.org/10.1007/BF02940576)）。

第 3 款不限特征秩，被转动的子空间于是可以分成两部分。用 $a$ 作左平移，指 $x \mapsto [a, j(1), x]$；先用 $j(\mathbf{j})$、再用 $j(\mathbf{i})$，在一部分上等于用 $j(\mathbf{k})$，在另一部分上等于用 $j(-\mathbf{k})$。把 $j(1)$ 在特征空间里的向量投到被转动的子空间，长度平方落在前一部分的份额就是 $\lambda$。$0 < \lambda < 1$ 的一个情形可以手算。在 $\mathrm{Sp}(1)^2$ 上取逐分量迁移与读数 $\frac{1}{2} + \frac{1}{4}\langle x_1, y_1\rangle + \frac{1}{4}\langle x_2, y_2\rangle$，映射 $j(x) = (x, \bar{x})$ 保读数。可是 $j([\mathbf{i}, 1, \mathbf{j}]) = j(\mathbf{k}) = (\mathbf{k}, -\mathbf{k})$，而 $[j(\mathbf{i}), j(1), j(\mathbf{j})] = (\mathbf{k}, \mathbf{k})$，$[j(\mathbf{j}), j(1), j(\mathbf{i})] = (-\mathbf{k}, -\mathbf{k})$。它既不保持迁移，也不把迁移反过来，像里还缺 $(1, -1)$。这里 $\lambda = \kappa((\mathbf{k}, \mathbf{k}), (\mathbf{k}, -\mathbf{k})) = \frac{1}{2} + \frac{1}{4} - \frac{1}{4} = \frac{1}{2}$，两种次序各占一半；把两个 $\frac{1}{4}$ 换成 $\frac{\lambda}{2}$ 与 $\frac{1 - \lambda}{2}$，就得到 $0$ 与 $1$ 之间的每个 $\lambda$。所以读数没有把副本上的迁移完全定下，只留下 $\lambda$ 这一个数的余地。

第四重论证里的检验因此变轻：在特征秩至多八的比较结构中，只要有一族态的读数排成圆的二维球面上的一小片，整个结构就是单位四元数模型，不必再核对迁移，也不必集齐整张球面。有限多个态则不够：$\pm 1, \pm\mathbf{i}, \pm\mathbf{j}, \pm\mathbf{k}$ 与十六个 $\frac{1}{2}(\pm 1 \pm \mathbf{i} \pm \mathbf{j} \pm \mathbf{k})$ 自成一个只有二十四点的结构。若有限多个态的读数如同 $S^3$ 上足够多个处于一般位置的点，它们之间的迁移是否必须对某个 $\lambda$ 服从第 3 款的公式，还不知道（`OPEN`）。副本就是整个结构，这一结论到特征秩八为止：上面特征秩九的例子里就不是。秩谱则只管链连通、特征秩有限的结构，对称群 $S_3$ 上就有特征秩为六的有限非交换结构。物理意义上的“没有之外”仍由本节的闭合公设承担（`MODEL`）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4ff3da55693295fb78563091a0f62060e008ce79/experiments/quantum-geometry/ch39-structure-theorems/round-sphere-patches-in-comparison-structures.md)

::: {.remark #rem-ch39-no-exterior-topology-literature-and-coda-harmony title="平行化球面、斯格明子拓扑孤子、希高德分解、惠施“大一/小一”文献及与终章《在所有的球之外》的双层和谐说明"}
**文献归属与“本体无外 vs. 有限分辨率多面体近似与条件对角逃逸”层级辨析。**

1. **球面平行化、拓扑重子孤子、两点齐性空间与三维流形希高德分解**：偶维球面切向量场零点障碍源于 H. Poincaré（1885）与 L. E. J. Brouwer（1912），平行化球面唯一分类（$S^0, S^1, S^3, S^7$）源于 R. Bott 与 J. Milnor、M. Kervaire（1958）及 J. F. Adams 关于霍普夫不变量一的定理（*Ann. of Math.* **72**, 20–104, 1960）；利用三阶同伦群 $\pi_3(\mathrm{SU}(2)) \cong \mathbb{Z}$ 构造非线性场拓扑孤子模型源于 T. H. R. Skyrme（*Proc. R. Soc. Lond. A* **260**, 127–138, 1961），其韦斯—祖米诺全局量子化与重子数同定见 E. Witten（*Nucl. Phys. B* **223**, 422–432 & 433–444, 1983）；紧致两点齐性黎曼对称空间理论与分类见 É. Cartan（*Bull. Soc. Math. France* **55**, 114–134, 1927）与 H.-C. Wang［王宪钟］（*Ann. of Math.* **55**, 177–191, 1952）；内禀流形几何与局部紧空间单点紧化见 C. F. Gauss（1827 呈交）、B. Riemann（1854 就职讲演，1868 刊印）与 P. Alexandroff（*Math. Ann.* **92**, 294–301, 1924）；闭连通定向三维流形沿闭曲面分解为两柄体粘合（其中 $S^3 = B^3 \cup_{S^2} B^3$ 为唯一亏格 $0$ 分解）源于 P. Heegaard（1898 学位论文；法译 *Bull. Soc. Math. France* **44**, 161–242, 1916）；范畴可表函子引理溯源于 N. Yoneda（1954 年同调论文 *J. Fac. Sci. Univ. Tokyo Sect. I* **7**, 193–227 及同年向 S. Mac Lane 口头传达，一般范畴表述刊于 A. Grothendieck 1960 与 Mac Lane 1971）；古典哲学中对无外整体与不可分单元的精确凝练见《庄子·天下》第三十三篇惠施“历物十事”首条：“**至大无外，谓之大一；至小无内，谓之小一**”。
2. **为什么本节阐明“三元数本体至大无外”，而紧随本章之后的[终章](coda.md)却题为《在所有的球之外》？** 二者非但毫无冲突，反而构成了全书精确互补的**本体论—认识论双螺旋**（模型诠释）：
   - **本节的本体模型**采用光滑紧致无边界球面 $S^3$。空间和关系上的“没有之外”在此取观测闭合公设的意义。
   - **在有限截断/分片逼近与条件自应用逃逸层面（[终章](coda.md)）**：一旦驻留于本体内部的受限观察者在有限停机精度 $\varepsilon_{\mathrm{self}} > 0$ 下对光滑球面作有限构造逼近（[C.1](coda-s01-polyhedral-remainders.md)），各类有限逼近分别留下精确对应的数学余项——任意有限阶余弦泰勒截断多项式 $P_{2m}(\theta) = \sum_{k=0}^{m}(-1)^k\theta^{2k}/(2k)!$ 当 $m \ge 1$ 时在每个实数 $\theta \neq 0$ 处都留下符号确定的严格非零**代数截断尾项**，即 $0 < (-1)^{m+1}\bigl(\cos\theta - P_{2m}(\theta)\bigr) < \frac{\theta^{2m+2}}{(2m+2)!}$，因而只在 $\theta = 0$ 处与 $\cos\theta$ 相遇，而 $P_0 \equiv 1$ 恰在 $2\pi\mathbb{Z}$ 处与它相切（手工推导：居中的量是 $\theta$ 的偶函数，$\theta > 0$ 时等于 $\int_0^{\theta}\frac{(\theta - t)^{2m-1}}{(2m-1)!}(1 - \cos t)\,dt$，被积函数非负且只有孤立零点，故为正；把 $m$ 换成 $m + 1$ 即得上界；$(0, 2]$ 上的交错级数读法见 [§24.4](ch24-s04-cosine-and-spherical-fixed-points.md)）；有限逆封闭离散门集 $\mathcal{G} = \mathcal{G}^{-1} \subset \mathrm{SU}(2)$ 生成的全部有限字在连续旋转群 $\mathrm{SU}(2)$ 中至多构成可数子群 $\langle\mathcal{G}\rangle$（故对子群外任意连续目标旋转 $U \notin \langle\mathcal{G}\rangle$ 均不存在精确有限字合成，尽管当 $\langle\mathcal{G}\rangle$ 在 $\mathrm{SU}(2)$ 中稠密时随字长预算无界增长有 $\inf_w d(U, U_w) = 0$，见 [§16.4](ch16-s09-compilation-error-and-count.md)），而在任意固定有限字长预算 $\lvert w\rvert \le L$ 下，该有限字母表生成的有限可达门集 $\mathcal{G}_{\le L}$ 对每个集外目标 $U \notin \mathcal{G}_{\le L}$ 均留下严格正的最小**门合成逼近距** $\min_{\lvert w\rvert \le L} d(U, U_w) > 0$；而非退化有限顶点**分片平直弦面多面体网格**则相对光滑球面留下非零**弦弧矢高（径向）逼近差**：在二维球面切片（如布洛赫球 $S^2$ 或希高德赤道面 $S^2_{\mathrm{eq}}$）上，任何与之同胚的闭合凸多面体表面虽拓扑封闭无破洞，却把总内禀高斯曲率集中为笛卡尔顶点角亏守恒 $\sum_v \delta_v = 4\pi = 720^\circ$（[@rem-coda-polyhedral-topology-literature]；三维 $S^3$ 的分片平直单纯形逼近则类比地将内禀曲率集中于一维雷吉骨铰链）；与此同时，在逻辑自指侧，洛维尔自应用包 [`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package) 完整并列四款结论——（i）逐点对角求值恒等式 $\operatorname{diagonal}(f, h)(a) = f(h(a, a))$、（ii）逃逸等价刻画（对角函数逃逸当且仅当 $\operatorname{diagonal}(f, h) \notin \operatorname{range}(h)$）、（iii）**只要扭转自映射 $f : Y \to Y$ 无不动点**（$\forall y,\; f(y) \neq y$），任何指标化列表 $h : A \to A \to Y$ 均无法捕获 $\operatorname{diagonal}(f, h)$ 的普遍逃逸律，以及（iv）撤去无不动点前提时在布尔与单点型上存在显式捕获反例。将这些有限逼近余项与无不动点对角逃逸诠释为指向“一切有限分片多面体之外”那颗光滑无边三元数本体的认识论路标，正是收束全书的双层模型桥梁。
:::

::: {.remark #rem-ch39-composite-spheres-and-soldering title="复合态球面没有无源迁移；焊接形式把构型二分空间接到流群自身的平行化上"}
**复合系统的态球面。** $N$ 个结构复合后的单位态球面是 $(\mathbb{C}^2)^{\otimes N}$ 中的 $S^{2^{N+1} - 1}$；当 $N \ge 2$ 时它不承载满足法则 (I) 的连续三元迁移（§39.1.3 第三步的球面障碍），所以三元数的无源迁移只属于单个结构，复合系统保留的是往返律（[@rem-ch39-axiom-omega-composites-round-trip]）。上文的本体流形 $\mathcal{M}_{\mathrm{ont}}$ 若指复合态空间，它不再是一个流群。

**焊接形式。** 在 [@rem-ch39-axiom-omega-tier2-velocity-and-de-sitter] 的构型二分空间 $dS_4$ 上，以球冠半径 $a$ 与球冠中心 $n \in S^3$ 为坐标，余标架

$$
e^0 \;=\; \frac{da}{\sin a}, \qquad e^i \;=\; \frac{\theta^i}{\sin a} \qquad (i = 1, 2, 3)
$$

（$\theta^i$ 为 $S^3$ 上的左不变余标架）给出度规 $g = -(e^0)^2 + \sum_i (e^i)^2$。对偶标架的空间部分是生成右迁移的左不变向量场除以标度因子，因而对流群的左平行化平行；这把构型二分的空间与流群自身的平行化接在一起，与它平行的平坦度量联络的挠率空间部分正是流群左平行化的挠率除以标度因子，时间部分是膨胀率 $\tanh s$。这些构型二分是否就是物理事件，仍属模型假设。
:::

::: {.example #ex-ch39-self-contained-ternion-wavefront-and-origin-audit title="定量核验：单位 S³(1) 测地波前扩张—赤道达峰—对跖归零全表与平直和/反射脱壳对比弯曲流群二点自足"}
我们在单位三元数流形 $\mathbb{T}_3 \cong S^3(1)$（$R = 1$，总体积 $2\pi^2 \approx 19.73920880$）上对“向外即向内”度规重聚与“消除外置 $C$ 点并保球面闭合”做八位小数精确核验：

1. **五档测地半径波前面积 $\mathcal{A}(r) = 4\pi\sin^2 r$ 与包络体积 $V(r) = \pi(2r - \sin 2r)$ 对账**：
   - **$r = 0$（出发点 $A$）**：$\mathcal{A}(0) = \mathbf{0.00000000}$，$V(0) = \mathbf{0.00000000}$（占比 $\mathbf{0.0000\%}$），母保真核 $\kappa_{S^3} = \mathbf{1.00000000}$；
   - **$r = \frac{\pi}{4} \approx 0.78539816$（前球体 $B_{\mathrm{in}}^3$ 半途扩张）**：$\mathcal{A}(\frac{\pi}{4}) = 2\pi \approx \mathbf{6.28318531}$，$V(\frac{\pi}{4}) = \pi(\frac{\pi}{2} - 1) \approx \mathbf{1.79320955}$（占比 $\mathbf{9.0845\%}$），$\kappa_{S^3} = \frac{2+\sqrt{2}}{4} \approx \mathbf{0.85355339}$；
   - **$r = \frac{\pi}{2} \approx 1.57079633$（希高德赤道分界球面 $S^2_{\mathrm{eq}}$）**：波前面积达全流形峰值 $\mathcal{A}(\frac{\pi}{2}) = 4\pi \approx \mathbf{12.56637061}$，包络精确半幅宇宙体积 $V(\frac{\pi}{2}) = \pi^2 \approx \mathbf{9.86960440}$（占比 **$\mathbf{50.0000\%}$**，恰填满 $B_{\mathrm{in}}^3$），$\kappa_{S^3} = \mathbf{0.50000000}$；
   - **$r = \frac{3\pi}{4} \approx 2.35619449$（越过赤道进入对偶球体 $B_{\mathrm{out}}^3$）**：向外直行射线自动收拢，$\mathcal{A}(\frac{3\pi}{4}) = 2\pi \approx \mathbf{6.28318531}$ 对称回落，$V(\frac{3\pi}{4}) = \pi(\frac{3\pi}{2} + 1) \approx \mathbf{17.94599926}$（占比 $\mathbf{90.9155\%}$），$\kappa_{S^3} = \frac{2-\sqrt{2}}{4} \approx \mathbf{0.14644661}$；
   - **$r = \pi \approx 3.14159265$（对跖内点 $\bar{A} = -A$）**：波前面积坍缩归零 $\mathcal{A}(\pi) = \mathbf{0.00000000}$，包络整座无边流形 $V(\pi) = 2\pi^2 \approx \mathbf{19.73920880}$（占比 **$\mathbf{100.0000\%}$**），$\kappa_{S^3} = \mathbf{0.00000000}$——全方向向外射线无折返重聚于单点 $\bar{A}$！
2. **平直锚定和 $A\oplus_C B$ 原点漂移、平直无源反射 $2B - A$ 脱壳对比弯曲流群二点保球面自足**：
   取夹角 $d_{S^3}(A, B) = 60^\circ = \frac{\pi}{3}$（$\kappa_{S^3}(A, B) = \frac{3}{4} = \mathbf{0.75000000}$）的两态 $A = \frac{1}{\sqrt{2}}(1, 1, 0, 0),\;B = \frac{1}{\sqrt{2}}(1, 0, 1, 0) \in S^3(1)$：
   - 若钉死外置原点 $C_1 = (1, 0, 0, 0)$ 作锚定向量和，得 $A \oplus_{C_1} B = A + B - C_1 = (\sqrt{2}-1, \frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0)$，模方 $\lVert A \oplus_{C_1} B\rVert^2 = 4 - 2\sqrt{2} \approx \mathbf{1.17157288 \neq 1}$；改钉另一外置点 $C_2 = (0, 0, 0, 1)$，结果剧烈漂移至 $(\sqrt{2}, \frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, -1)$，模方暴涨至 $\mathbf{4.00000000 \neq 1}$；即便改用无原点的平直仿射中点 $\frac{1}{2}(A+B)$ 或平直反射 $2B - A$，模方仍分别为 $\mathbf{0.75000000 \neq 1}$ 与 $5 - 4\cos 60^\circ = \mathbf{3.00000000 \neq 1}$，双双脱壳破坏 $S^3(1)$！
   - 反之，非线性弯曲流群自平行步 $[B, A, B] = \bigl(0, -\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0\bigr)$ 严格落在流形上（$\lVert[B, A, B]\rVert^2 = \mathbf{1.00000000}$，等步距 $d_{S^3}(B, [B,A,B]) = 60^\circ$），对任意辅助基点 $o$ 零漂移，且对任意临时桥 $C \in S^3(1)$ 恒满足 $\lVert[A, C, C] - A\rVert = \mathbf{0.00000000}$！
:::

---

**至大无外，至小无内——在本书的本体读法里，无源三元数极小圆弧体即是那颗自包含、无外部、观察自身的唯一宇宙；而从它的静态成场迈向动态未来，紧接着便要追问：“二元与关系如何织成场、两阶关系如何推演未来？”**

站在第三十九章前四节（[§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)–§39.4）的高处回望：母公理连同载体条件给出单位四元数模型，量子力学五条公设在桥接条件下成为它的投影模型（[§39.3](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md)）。本节又看到，这张球面没有边界，也没有特权原点；比较步 $[B, A, B]$ 全程用不着外置 $C$ 点；一路向外的测地线在对跖内点重聚；同一载体在模型诠释下兼作场、波与粒子。在特征秩至多八的三元比较结构内，保迁移、保读数的单位四元数副本就是整个结构（[@thm-ch39-axiom-omega-quaternion-model-maximality]，`LEAN ✓`）；不看迁移，只要有一族态的读数排成圆的二维球面上的一小片，整个结构就已经是单位四元数模型（[@rem-ch39-comparison-rank-spectrum-and-round-spheres]，`手工推导`）；更大范围的“无外”仍是极大闭合模型公设（`MODEL`）。

接下来，让我们在紧接其后的 [§39.5](ch39-s28-dyad-relation-future-and-second-order-field.md#sec-ch39-dyad-relation-future-and-second-order-field) 揭开这枚无外三元数场的静态生成与动态因果机枢——并进而于 [§39.6](ch39-s30-past-present-future-rational-jet-triad.md) 将时间因果与微分阶次收束进 `0 · 1/2 · 1` 纯有理因果射流母矩阵：**为什么两个不共线状态方向配上一阶正交关系直接闭合成三维三元数场（$2 + 1 = 3$），以及“过去态经一阶关系生现在、关系之关系推未来”如何在比安基反对称闭合与奥斯特罗格拉茨基非退化边界的映照下构成本书自足的二阶场动力学模型。**

::: {.viz src="ternion-self-contained-no-exterior-sandbox" height="620"}
完整实验室：在“本体读法 · 无外三元数”与“坐标读法 · $\mathbb{R}^4$ 中的投影”双透镜间切换，拖动琥珀波前手柄或外置参考点 $C(\varphi)$ 滑块，对照整绕数 $Q = 1$ 无边界自锁、弯曲流群步 $[B, A, B]$ 消除外置 $C$ 点、向外波前对跖重聚 $\mathcal{A}(\pi) = 0$ 与希高德双球无缝粘合，并体验场·波·粒三阶同体的模型读法。冻结声明、经典拓扑与几何文献、实时数值核算及模型边界在依据栏与理论抽屉中分层标注。
:::
