# 附录 B 传统数学与 OMEGA MATH 对照词典与证据总账

本附录为六卷正文与续编提供四张速查总表：传统 ZFC $+$ 实分析符号到零公理有理体系 $\mathbf{Math}_\Omega$ 的逐项对照词典、全书六层认识论证据分层总账、交互实验室与全书静态图／演示文稿索引，以及基于所钉 `trureturing@dev` 提交 [{commit}](trureturing:) 在构建时实时生成的全书形式化验证统计。六卷的严格库模块清单、核心 D5 定理的双端公理记录与空内核重放步骤见 [附录 A](appendix-a.md)；续编引用的冻结定理与冻结定义连同各自的公理记录，都列在其中的[续编索引](appendix-a.md#sec-om-appa-continuation-index)。

## B.1 传统数学到 OMEGA MATH 符号与概念对照词典 {#sec-om-appb-dictionary}

下表将传统 ZFC 与实复连续统中的核心符号与概念，逐一映射至本书有理体系 $\mathbf{Math}_\Omega$ 中的免无穷、免超越精确替代品，并给出正文对应章节入口。第二列以严格端零公理的定理为骨架，主要例外随文标明，逐条证据以所列章节为准：

| 传统 ZFC $+$ $\mathbb{R}$ 符号或概念 | $\mathbf{Math}_\Omega$ 精确替代与核心机制 | 正文入口 |
| :--- | :--- | :--- |
| 实数连续统 $\mathbb{R}$（柯西商集、`Classical.choice`、`Quot.sound`） | 齐次整数比 `Omega.IntRatio`、射影闭环 $\mathbb{QP}^1$ 与规范整三元流形 $\mathbb{T}_3(\mathbb{Q})$（代表元唯一与其上的流群律由 Lean 验证，与 $\mathbb{QP}^3$ 的等同为`手工推导`），免商免根号构造 | [第 1 章](ch01-axiom-omega-and-cic.md)、[第 2 章](ch02-homogeneous-projective-line.md)、[第 3 章](ch03-canonical-ternion-manifold.md) |
| 开直线无穷远点 $\infty$ 与 $1/0$ 奇点 | 齐次对径锚点 $[1 : 0] \in \mathbb{QP}^1$（分母 $P^2 + Q^2 = 1 > 0$），精确读数 $\kappa = 0$、$s = 1$、凯莱像 $(-1, 0)$ | [第 2 章](ch02-homogeneous-projective-line.md) |
| 圆周率 $\pi$（多边形极限与球面归一化） | 无 $\pi$ 马青有理切线链（`machin_rational_chain`）及其严格嵌套的双边有理区间（宽度与嵌套由 Lean 验证，区间含 $\pi$ 为`手工推导`）与无 $\pi$ 卡塔兰阶乘哈尔泛函 $H(a,b,c,d)$ | [第 8 章](ch08-dfinite-jets-and-cayley-unification.md)、[第 11 章](ch11-pi-free-haar-integration.md) |
| 自然底数 $e$（欧拉极限 $(1+1/N)^N$） | 任意阶 D-有限指数射流 $\mathrm{Exp}_N(a\eta) \in J_N(\mathbb{Q})$ 与一步驻球有理凯莱变换 | [第 5 章](ch05-rational-cayley-rotations.md)、[第 8 章](ch08-dfinite-jets-and-cayley-unification.md) |
| 黄金比无理数 $\varphi = (1+\sqrt{5})/2$ | 零公理黄金二次扩张 `QPhi` $= \mathrm{QuadPoly}(1, 1)$（纯有序对，满足 $\varphi^2 = \varphi + 1$、斐波那契幂律与五角切比雪夫闭合） | [第 12 章](ch12-algebraic-extensions-and-schur-positivity.md) |
| 二次根号 $\sqrt{2}$（旋量归一与 CHSH 上界） | 零公理二次扩张 `QSqrt2` $= \mathrm{QuadPoly}(0, 2)$（纯有序对，满足 $\delta^2 = 2$、贝尔平方 $(8,0)$ 与精确旋量归一） | [第 12 章](ch12-algebraic-extensions-and-schur-positivity.md) |
| 超越角度与三角函数 $\theta, \sin, \cos, \arccos$ | 有理保真度 $\kappa$、展度 $s = 1 - \kappa$、巴格曼三点环路不变量 $B$ 与格拉姆闭合行列式 $\det\mathbf{G}_3 = 1 + 2B - \Sigma\kappa \ge 0$ | [第 2 章](ch02-homogeneous-projective-line.md)、[第 6 章](ch06-bargmann-gram-spherical-trigonometry.md) |
| 李矩阵指数 $e^X$、矩阵对数 $\ln R$ 与欧拉角 | 三维有理凯莱旋转 $\mathbf{R}(\boldsymbol{\sigma}) \in \mathrm{SO}(3, \mathbb{Q})$ 来自普通凯莱参数；$\operatorname{Ad}(S^3(\mathbb{Q}))$ 上的双卡修正罗德里格斯参数有一张分母 $\ge 1/2$ 的图；无根号伴随作用 $\operatorname{Ad}(p)$ | [第 5 章](ch05-rational-cayley-rotations.md) |
| 带特权原点的向量加法与一阶换位子 $[X, Y]$ | 无原点普吕弗—贝尔流群 $[x, y, z]$、利雅三元曲率括号与有号毕达哥拉斯旋量双覆叠 `PythSpinor` | [第 4 章](ch04-heaps-and-lie-triple-curvature.md) |
| 无穷小极限 $\lim_{h \to 0}$ 与 `Filter.Tendsto` 导数 | 二阶幂零射流商环 $\mathcal{J}_2(\mathbb{Q}) = \mathbb{Q}[\eta]/(\eta^3)$（两项精确闭式求逆与对称中点 $\alpha = 1/2$ 保球步长） | [第 7 章](ch07-second-order-jet-calculus.md) |
| 切丛 $T_p M$、联络 $\Gamma^k_{ij}$ 与光滑斯托克斯公式 | 精确伸缩积分（交换群中的伸缩相消、任意流群上的整链折叠与沿给定次序拼接的面和乐都是严格端定理）、无选择公理单纯形锥同伦（$dH + Hd = \mathrm{id}$）与二阶吻合三元球流形 $\mathcal{M}_\Omega$ | [第 9 章](ch09-telescoping-stokes-and-arc-manifold.md) |
| 平直傅里叶积分 $\int_{\mathbb{R}} e^{-i2\pi\xi x}\,dx$ 与复球谐函数 | 紧致球面彼得—魏尔有理自旋壳与整系数偶次切比雪夫特征核 $E_n(\kappa) = U_{2n}(\sqrt{\kappa})$ | [第 10 章](ch10-peter-weyl-rational-spin-shells.md) |
| 含 $2\pi^2$ 的连续勒贝格哈尔积分 $\int_{S^3} f\,d\mu$ | 内禀无 $\pi$ 卡塔兰阶乘哈尔泛函 $H(a,b,c,d) = \frac{(2a)!(2b)!(2c)!(2d)!}{4^m a!b!c!d!(m+1)!}$ 与递推有理矩 | [第 11 章](ch11-pi-free-haar-integration.md) |
| 静态素数无穷集、复 $\zeta(s)$、$\ln p$ 与 $\sqrt{p}$ | 构造性欧几里得素数逃逸、有限连分数与整数四分深度；阿代尔乘积归元 $\lvert x\rvert_\infty\prod_p\lvert x\rvert_p = 1$（冻结定理，在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext`）、赫维茨自由群 $F_3$ 与无复数赫克—拉马努金半正定判据 $4p\langle f,f\rangle_{\mathbb{Q}} - \langle \widehat{T}_p f, \widehat{T}_p f\rangle_{\mathbb{Q}} \ge 0$，其中 $f$ 取零均值球面调和多项式（$p = 5$ 的低阶裕度为严格端定理，$p \equiv 1 \pmod 4$ 的规范集 $S_p$ 在 $\mathrm{SO}(3)$ 上的全谱界为文献结果） | [第 13 章](ch13-computable-arithmetic-horizon.md)、[第 14 章](ch14-adelic-closure-and-hurwitz-primes.md)、[第 15 章](ch15-rational-hecke-ramanujan-spectrum.md) |
| 图灵纸带、可变字节数组与不可逆逻辑门 | 非阿贝尔 $\Omega$-FRACTRAN 四元数旋子精确整除闸门（配零公理 `Mat2` 凯莱—哈密顿与模 $5$ 秩一分裂） | [第 16 章](ch16-omega-fractran-and-nonabelian-stack.md) |
| 外置实数时钟 $t \in \mathbb{R}$ 与刚性背景时空 | 自包含观察者内部有理结构时间 $\tau = \sum(\Delta\mathcal{I}_{\mathrm{Schur}} + \Delta b_1)$ 与静止画布记忆切分 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} = 1$（`MODEL`） | [第 17 章](ch17-observer-universe-and-single-gradient.md) |
| 携带三大经典公理的 `noncomputable` `Mathlib.Real` | 所选严格库根 `OmegaInit`、`OmegaMath` 的导入闭包经空内核重放，传递公理依赖为空。该核心经单向阴影函子 $\Pi_{\mathbb{R}}$（`OmegaShadowBridge`）隔离对接经典分析 | [第 1 章](ch01-axiom-omega-and-cic.md)、[第 18 章](ch18-zero-axiom-kernel-and-shadow-bridge.md) |
| 命题逻辑、模 $n$ 算术与模 2 上同调的有限实例 | 有限码字 $\{0,\dots,4095\}$ 上的幂等字、模 $2730$ 五素数环与八面体上链（三者共用编码，运算各不相同） | [第 20 章](ch20-idempotent-projections-and-boolean-kernel.md)、[第 21 章](ch21-crt-2730-and-limb-streams.md)、[第 23 章](ch23-rational-circle-and-octahedral-cochains.md) |
| 由戴德金分割或柯西商集取得的单个实数 | 带收敛模 $2^{-k}$ 的可计算有理嵌套区间流，以佩尔流夹住 $\sqrt2$ 为例；所得恰为可计算实数 | [第 19 章](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-demarcation)、[第 22 章](ch22-pell-interval-streams.md) |
| 二阶导数的一半 $\frac12f''$（系数须能除以 $2$） | 二阶射流 $R[\eta]/(\eta^3)$ 与二阶除幂导数 $P^{[2]}$：在任意含幺交换环 $R$ 上，$P(x+\eta)$ 的 $\eta^2$ 系数就是 $P^{[2]}(x)$，对多项式只用加法和乘法，并有 $2P^{[2]}=P''$；特征 $2$ 时 $P''$ 恒为零，$P^{[2]}$ 仍有读数（代入读出是冻结定理，在交换半环上对任意阶成立，在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`；与 $P''$ 的比较为 `手工推导`） | [第 24 章](ch24-divided-power-jets.md) |

## B.2 六层认识论证据分层总账 {#sec-om-appb-epistemic-ledger}

本书对每一条断言严格执行六层认识论划界：内核零公理定理、单向桥接定理、经典阴影刻度尺、构造性手工推导、精确算术证书以及概念模型／开放前沿，六者各归其位、绝不越级混用。六卷与续编用同一把尺子：一条断言归入哪一层，由它的冻结记录与正文标注决定，与它出现在哪一章无关。

仓库的经典分析层给出两条冻结声明，分别证明[经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)和全体狄利克雷 $L$ 函数的[开临界带零点定位](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)。[第十五章](ch15-rational-hecke-ramanujan-spectrum.md#rem-ch15-rh-epistemology)列出它们的证明来源与公理核验记录。该节的 Cayley 半径算例属于第 4 层手工代数推导；它不提供从有理有限矩阵到全局零点理论的反向桥。

| 证据层级与标识 | 仓库范围与核验机制 | 公理闭包与逻辑边界 | 代表内容与索引入口 |
| :--- | :--- | :--- | :--- |
| **第 1 层 · 严格库与 D5 核心定理** | 严格库选定的导入闭包在 `mkEmptyEnvironment` 中重放。D5 定理作双端编译对照和分端测量 | 严格库闭包的传递公理为空。表列 D5 定理的 `strict_omega.axioms` 均为 `[]`，同一声明行的 `axioms` 给出官方端依赖。第 3 章所引的有理 Laurent 核各条定理，严格端公理记录同为 `[]`，但除 `OmegaInit` 与 `OmegaMath` 外还依赖移植库 `OmegaMathlib`，属于本层而不列入该表 | 射影闭环、三元流群与利雅三元系恒常单位曲率 $K \equiv +1$、三维凯莱旋转与双卡无奇点分母半界（$\max(D_+, D_-) \ge 1/2$）及闭球锁定、巴格曼—格拉姆与有理球面正弦／勾股律、二阶射流与 $\alpha$-采样／对称中点凯莱驻球守恒、任意阶 D-有限射流复合链式法则与凯莱—三角大一统、单纯形锥同伦、全阶偶次特征标乘积与全体整数自旋特征标的无 $\pi$ 彼得—魏尔哈尔正交归一、二次扩张与有理舒尔正定、欧几里得／连分数／深度预算、$S_5$ 模 $5$ 非消去与自由群 $F_3 \hookrightarrow \mathrm{SO}(3,\mathbb{Q})$ 伴随单射、模方 $5$ 赫克迹与裕度、`Mat2`（含行列式乘性与凯莱—哈密顿）、对角线逃逸与公开预测的障碍、可逆路由查询、可展开扩张的保守性、非阿贝尔 FRACTRAN 及四项显式核心见证（正交非交换、`g120_spin` 六拍双覆叠、正交三元组归一化体积平方 $\det\mathbf{G}_3 = \frac{1}{4}$、$P_\Omega$ 停机于 $22$）；续编中闭合 $4096$ 字的编码、复合与忠实作用，给出线性子空间的交与和的两个固定的词，以及有理系数多项式的积分区间（[第 19 章](ch19-closed-4096-and-throat42-coinduction.md)），逐轴仿射映射的幂等判据、计数与像，以及六位字的德摩根律（[第 20 章](ch20-idempotent-projections-and-boolean-kernel.md)），有限个同余式的粘合、模 $2730$ 的十三次幂同余与肢节展开的步数、重构和唯一性（[第 21 章](ch21-crt-2730-and-limb-streams.md)），有理端点区间流的加、乘、避零求逆、重新编号与逐级相交，佩尔一类二次幂区间的范数翻号、严格嵌套判据与精确宽度，以及状态有限的生成器恰好给出有理数（[第 22 章](ch22-pell-interval-streams.md)），有理圆的凯莱合成律与满射性、二次代数中有限阶元素的判定、胞腔曲面去面之后的第一与第二上同调，以及完全三部复形上的无旋判据及八面体的对径缺陷（[第 23 章](ch23-rational-circle-and-octahedral-cochains.md)），任意含幺交换环上二阶射流的环律与可逆判据，以及交换半环上任意阶射流的代入读出与链式法则（[第 24 章](ch24-divided-power-jets.md)），这些声明在官方端所记的公理不出 `propext` 与 `Quot.sound`；清单见 [附录 A §A.1–§A.3](appendix-a.md#sec-om-appa-omegainit) |
| **第 2 层 · 单向阴影函子**（`OmegaShadowBridge`，`LEAN ✓` 桥接） | `D5/S3/Quantum/AURICOmega/OmegaShadowBridge` 共 11 条公开桥接定理（附 10 条私有引理） | 外层单向投射 $\Pi_{\mathbb{R}}$，公理按层阶梯递进（`[]` $\to$ `propext` $\to$ `{Quot.sound, propext}` $\to$ 经典三公理），绝不向第 0–1 层回流 | `Omega.Nat`/`Omega.Int`/`Omega.IntRatio` 环同态、交叉相乘商坍缩及凯莱单位圆／保真度闭区间实阴影；详见 [第 18 章](ch18-zero-axiom-kernel-and-shadow-bridge.md) 与 [附录 A §A.4](appendix-a.md#sec-om-appa-shadow-bridge) |
| **第 3 层 · 经典 Mathlib 阴影锚点**（`LEAN ✓` 经典对照） | 六卷正文与续编引用的 `trureturing@dev` 冻结声明中，所在模块建立在 Mathlib 上且只有官方端记录的那部分：[附录 A §A.5](appendix-a.md#sec-om-appa-classical-anchors) 索引六卷所引的经典连续统对照锚点，[续编索引](appendix-a.md#sec-om-appa-continuation-index)列出第 19–24 章所引的这类定理与定义，其余（如经典黎曼猜想与狄利克雷 GRH）在引用它们的章节给出，证据口径相同；动态分类计数见 [§B.4](#sec-om-appb-live-stats) | 均无严格端记录，官方端记为 `[]` 的也不计入零公理。声明行记有官方 `axioms` 的，所记不超出 `{propext, Classical.choice, Quot.sound}`，续编中有一些定义用得更少，有的为 `[]`；缺少这一字段的，只能以同一集合为许可上界 | 三维不变度量叉积锁定、自旋因子分类、彼得—魏尔矩阵元稠密、厄米舒尔极小、素数对数的有理线性无关性、托普利茨单位圆判据、克雷洛夫界与可逆 QRAM 查询矩阵的幺正性；续编部分有有限除环上子空间正交补的存在判据（[第 19 章](ch19-closed-4096-and-throat42-coinduction.md)）、逐轴仿射映射的极大可交换族与幂集上的反序对合（[第 20 章](ch20-idempotent-projections-and-boolean-kernel.md)）、伯努利数的分母（[第 21 章](ch21-crt-2730-and-limb-streams.md)）、有序环与有序域上的区间流运算及有理流对全体实数的刻画（[第 22 章](ch22-pell-interval-streams.md)）、二次代数的凯莱映射与曲面上同调（[第 23 章](ch23-rational-circle-and-octahedral-cochains.md)） |
| **第 4 层 · 构造性手工推导与文献边界**（`ARGUED` / `手工推导`） | 作者与评审负责的完整初等代数推导及注明出处的经典文献边界 | 不佩戴 Lean 内核徽章；其中纯构造性高阶命题仍可继续下沉至零公理内核 | $V_3 \dots V_6$ 高阶实际矩阵赫克谱界推导（其中顺序主子式的正性属第 5 层精确 `NUM` 核验）与有理洛伦兹／温伯格 $3/8$ 迹比推导（[第 15 章](ch15-rational-hecke-ramanujan-spectrum.md)、[第 17 章](ch17-observer-universe-and-single-gradient.md)）、马青交错级数向经典 $\pi$ 的单向阴影归结（[第 8 章](ch08-dfinite-jets-and-cayley-unification.md)），以及雅可比 $r_4(n)$、艾希勒—德利涅—LPS 全谱界、辛格—索普曲率分解、赫德伯格定理与图灵／巴拿赫—塔斯基／埃尔米特—林德曼等经典文献结果；续编中两种否定与字的复合共用的单前提后承（[第 20 章](ch20-idempotent-projections-and-boolean-kernel.md)）、嵌套区间流与可计算实数的对应（[第 22 章](ch22-pell-interval-streams.md)）、二阶射流环与截断多项式环的同构及可逆射流的计数（[第 24 章](ch24-divided-power-jets.md)）均为手工推导，四值后承语义（[第 20 章](ch20-idempotent-projections-and-boolean-kernel.md)）与蔡廷、施佩克尔的不可计算极限（[第 22 章](ch22-pell-interval-streams.md)）为文献结果 |
| **第 5 层 · 精确有理、Arb 与 Lean 计算证书**（`NUM`） | 纯整数与精确分数轨迹、有理矩阵正定移位证书、Arb 严格区间与有限可判定 Lean 核验 | 零浮点舍入误差，读者可逐行复算或交由精确整数算术独立复核（核心有限见证 `phalf_qhalf_noncommutative`、`g120_spin_six_beat_orbit`、`orthogonal_triad_excess_quarter` 与 `p_omega_halts_at_22` 已升格入第 1 层零公理冻结定理） | $\mathbb{QP}^1$ 锚点表（[第 2 章](ch02-homogeneous-projective-line.md)）、五枚整三元锚手算（[第 3 章](ch03-canonical-ternion-manifold.md)）、$\eta = 1/2$ 截断对账（[第 8 章](ch08-dfinite-jets-and-cayley-unification.md)）、`QSqrt2`/`QPhi` 账本（[第 12 章](ch12-algebraic-extensions-and-schur-positivity.md)）、$\mathbf{q}=(3,1,-2,4)$ 逐点验算与 $2184$ 顶图 $X^{5,13}$ 的 $1092\times 1092$ 精确有理移位证书 $M \succeq I_{1092}$（[第 15 章](ch15-rational-hecke-ramanujan-spectrum.md)）及四门程序 $P_\Omega$ 从 $2^{17}$ 经 $15$ 次跃迁停机于 $22$ 的五素数指数账本（[第 16 章](ch16-omega-fractran-and-nonabelian-stack.md)）；续编中模 $2730$ 全部有序对的通道核对（[第 21 章](ch21-crt-2730-and-limb-streams.md)）、佩尔机器的前八拍（[第 22 章](ch22-pell-interval-streams.md)）、$4096$ 个棱赋值的枚举（[第 23 章](ch23-rational-circle-and-octahedral-cochains.md)）与 $\mathbb F_4$ 上 $48$ 个可逆射流的逐一核验（[第 24 章](ch24-divided-power-jets.md)） |
| **第 6 层 · 结构统一模型与开放前沿**（`MODEL` 与 `OPEN`） | 明确区分建构诠释框架（`MODEL`）与真正未解问题（`OPEN`） | `MODEL` 不得冒充演绎定理；`OPEN` 严格保留未证身份，不附验证引用 | **`MODEL`**：`0 · 1/2 · 1` 因果射流诠释（[第 7 章](ch07-second-order-jet-calculus.md)）、吻合流形 $\mathcal{M}_\Omega$（[第 9 章](ch09-telescoping-stokes-and-arc-manifold.md)）、素数曲率回收核（[第 14 章](ch14-adelic-closure-and-hurwitz-primes.md)）、赫克临界谱内化（[第 15 章](ch15-rational-hecke-ramanujan-spectrum.md)）与观察者即宇宙／静止画布／TFT 框架（[第 17 章](ch17-observer-universe-and-single-gradient.md)），以及续编的喉口余代数与六元组模型（[第 19 章](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-demarcation)）；**`OPEN`**：一般数域的扩展黎曼猜想与高阶自守 $L$ 函数的全广义黎曼猜想、$\mathrm{GL}_n$（$n \ge 3$）与马斯波形拉马努金猜想、零公理内核内独立重构 $\zeta(s)$ 谱理论、任意高阶实际矩阵赫克迹的零公理闭合、非各向同性外尔／里奇曲率耦合，以及从离散三元比较导出 $3+1$ 维洛伦兹爱因斯坦方程与视界幺正性，以及续编的三个方向：仿射子空间的统一否定、斜交投影下的后承与喉口组装范畴带幂对象的扩充，区间流上无理值函数的积分、端点由流给出的积分与一般阶数的谱理论，初等函数的带误差界求导演算与射流网格的显式误差界（[第 19 章](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-open)） |

留数与逼近论读取重数的方式不同。[第十五章](ch15-rational-hecke-ramanujan-spectrum.md#rem-ch15-independent-rh-routes)的预解式算例用留数记录零点的重数 $m$。在 Burnol 的逼近问题里，同一零点处的函数值连同直到 $m-1$ 次的导数是彼此相关的约束，合起来的代价是 $m^2$。平方来自有理 Hilbert 矩阵 $H_m=\bigl[1/(i+j+1)\bigr]_{0\le i,j<m}$：$(H_m^{-1})_{00}=m^2$，它是次数小于 $m$ 的多项式在 $L^2(0,1)$ 范数下端点评估 $p\mapsto p(0)$ 的范数平方。例如 $m=2$ 时

$$
H_2=\begin{pmatrix}1&\frac12\\\frac12&\frac13\end{pmatrix},\qquad
\det H_2=\frac1{12},\qquad
(H_2^{-1})_{00}=\frac{1/3}{1/12}=4=2^2.
$$

接到零点上，结论如下。任取有限个互异的非平凡零点 $\rho$，重数为 $m_\rho$。由[经典黎曼猜想的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，它们都在临界线上，这正是下面的论证对零点位置的要求。以 $\lambda=e^{-L}$ 为截断尺度，记 Burnol 的目标函数 $g$ 到相应逼近空间 $V_L$ 的距离为 $\operatorname{dist}(g,V_L)$，则

$$
\liminf_{L\to\infty}L\,\operatorname{dist}(g,V_L)^2\ge\sum_\rho\frac{m_\rho^2}{|\rho|^2}.
$$

其中矩阵恒等式与由它推出下界的一步是手工推导，零点处射流的消去关系、格拉姆极限与目标相关极限取自 Burnol 的文献结果，都没有经 Lean 检查。这条下界说明重零点会抬高逼近代价，但没有与它冲突的上界，所以不能据此断言零点都是单重的。完整论证连同有限尺度的误差预算见[《有理矩阵如何记录零点重数的平方》](appendix-b-hilbert-multiplicity.md#sec-om-appb-hilbert-multiplicity)。

## B.3 交互实验室与全书视觉媒体索引 {#sec-om-appb-media-map}

全书与**交互实验室**、**定制语义静态图（序曲与第 1–24 章每章一幅）**以及**双语六卷概览演示文稿 `overview`** 相配；第一章与续编六章合用一座平面交互实验室，每章一张实验卡；五座实验室合计 23 张卡。下面第一张表总览各座交互实验室与演示文稿的职责分工，第二张表逐章索引这些静态图及其配套交互实验室：

| 媒体代号与目录标识 | 类型 | 核心主题与实验卡覆盖 | 对应章节入口 |
| :--- | :--- | :--- | :--- |
| **`OMEGA//SPIN`**（`ternion-cayley-lab`） | 三维交互实验室 | 齐次射影闭环 $\mathbb{QP}^1$ 与对径锚点、规范整三元数载体、$720^\circ$ 有号旋量双覆叠与无原点流群、三维有理凯莱旋转 | [第 2 章](ch02-homogeneous-projective-line.md)、[第 3 章](ch03-canonical-ternion-manifold.md)、[第 4 章](ch04-heaps-and-lie-triple-curvature.md)、[第 5 章](ch05-rational-cayley-rotations.md) |
| **`OMEGA//LAB`**（`omega-math-workbench`） | 三维交互实验室 | 巴格曼—格拉姆三角（`bargmann-gram-triad`）、二阶射流贴圆（`jet2-osculating-sphere`）、无 $\pi$ 哈尔积分与自旋壳（`pi-free-haar-peter-weyl`）、模方 $5$ 赫克谱与 $\Omega$-FRACTRAN 门（`hecke-p5-and-omega-fractran`） | [第 6 章](ch06-bargmann-gram-spherical-trigonometry.md)、[第 7 章](ch07-second-order-jet-calculus.md)、[第 11 章](ch11-pi-free-haar-integration.md)、[第 15 章](ch15-rational-hecke-ramanujan-spectrum.md)、[第 18 章](ch18-zero-axiom-kernel-and-shadow-bridge.md) |
| **`OMEGA//JET`**（`dfinite-algebraic-schur-lab`） | 三维交互实验室 | D-有限射流凯莱统一与马青包络、粗单纯形锥同伦上边缘、彼得—魏尔偶次切比雪夫自旋壳、零公理二次扩张与有理舒尔补 | [第 8 章](ch08-dfinite-jets-and-cayley-unification.md)、[第 9 章](ch09-telescoping-stokes-and-arc-manifold.md)、[第 10 章](ch10-peter-weyl-rational-spin-shells.md)、[第 12 章](ch12-algebraic-extensions-and-schur-positivity.md) |
| **`OMEGA//ARC`**（`adelic-arithmetic-observer-lab`） | 三维交互实验室 | 欧几里得素数逃逸与有限连分数、阿代尔乘积归元与赫维茨自由群 $F_3$、标量 FRACTRAN 停机轨迹与 `Mat2` 凯莱—哈密顿、观察者静止画布记忆切分 | [第 13 章](ch13-computable-arithmetic-horizon.md)、[第 14 章](ch14-adelic-closure-and-hurwitz-primes.md)、[第 16 章](ch16-omega-fractran-and-nonabelian-stack.md)、[第 17 章](ch17-observer-universe-and-single-gradient.md) |
| **`OMEGA//WORD`**（`omega-word-stream-lab`） | 平面交互实验室 | 有限射影视界（`finite-horizon`）、两枚 12 位字的次序（`swap-two-words`）、单轴十六个映射（`second-pass`）、五条余数通道与进位（`five-rings-one-carry`）、佩尔区间（`pell-squeeze`）、八面体棱赋值与两个洞（`two-holes`）、射流的第三分量（`third-slot`） | [第 1 章](ch01-axiom-omega-and-cic.md)、[第 19 章](ch19-closed-4096-and-throat42-coinduction.md)、[第 20 章](ch20-idempotent-projections-and-boolean-kernel.md)、[第 21 章](ch21-crt-2730-and-limb-streams.md)、[第 22 章](ch22-pell-interval-streams.md)、[第 23 章](ch23-rational-circle-and-octahedral-cochains.md)、[第 24 章](ch24-divided-power-jets.md) |
| **`overview`**（`slides/overview`） | 双语演示文稿（`zh` / `en`） | 六卷全景汇报：三笔隐账、六卷有理骨架、零公理内核审计与单向阴影桥、认识论边界与阅读路线 | [终章](coda.md) |

| 序曲／章节 | 定制静态图核心图景（每章一幅） | 配套交互实验室／演示 |
| :--- | :--- | :--- |
| [序曲](README.md) | 六卷全景路线图：从裸 CIC 与 $\mathrm{AXIOM}\text{-}\Omega$ 至空内核审计与单向实数阴影 | `overview` 演示文稿 |
| [第 1 章](ch01-axiom-omega-and-cic.md) | 裸 CIC 内核防火墙、三类经典公理隔离与可计算类型类 `OmegaSpace` 架构 | `OMEGA//WORD`、`overview` 演示文稿 |
| [第 2 章](ch02-homogeneous-projective-line.md) | 齐次射影闭环 $\mathbb{QP}^1$、对径北极 $[1:0]$ 有限闭合与有理凯莱圆周 | `OMEGA//SPIN` |
| [第 3 章](ch03-canonical-ternion-manifold.md) | 规范整三元流形 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 的三维锁定与非交换见证 | `OMEGA//SPIN` |
| [第 4 章](ch04-heaps-and-lie-triple-curvature.md) | 无原点流群搬运 $[a,b,c]$、利雅三元曲率与 $720^\circ$ 有号旋量双覆叠 | `OMEGA//SPIN` |
| [第 5 章](ch05-rational-cayley-rotations.md) | 三维有理凯莱正逆桥、无奇点双卡乘法（分母 $\ge 1/2$）与伴随旋转 | `OMEGA//SPIN` |
| [第 6 章](ch06-bargmann-gram-spherical-trigonometry.md) | 球面巴格曼—格拉姆三点闭合律 $\det\mathbf{G}_3 \ge 0$ 与测地倍增退化 | `OMEGA//LAB` |
| [第 7 章](ch07-second-order-jet-calculus.md) | 二阶幂零射流环 $\mathcal{J}_2(\mathbb{Q})$ 贴球演化与对称中点 $\alpha = 1/2$ 守恒 | `OMEGA//LAB` |
| [第 8 章](ch08-dfinite-jets-and-cayley-unification.md) | 任意阶 D-有限凯莱—三角统一与无 $\pi$ 马青有理双边包络 | `OMEGA//JET` |
| [第 9 章](ch09-telescoping-stokes-and-arc-manifold.md) | 粗网格流群伸缩斯托克斯、单纯形锥同伦恰当性与吻合流形 $\mathcal{M}_\Omega$ | `OMEGA//JET` |
| [第 10 章](ch10-peter-weyl-rational-spin-shells.md) | 三维球面彼得—魏尔自旋壳阶梯与偶次整系数切比雪夫特征核 $E_n(\kappa)$ | `OMEGA//JET` |
| [第 11 章](ch11-pi-free-haar-integration.md) | 无 $\pi$ 卡塔兰阶乘哈尔矩 $H(a,b,c,d)$ 与全阶偶次彼得—魏尔自旋壳正交归一 | `OMEGA//LAB` |
| [第 12 章](ch12-algebraic-extensions-and-schur-positivity.md) | 零公理二次扩张 `QSqrt2`/`QPhi` 几何边界与有理分块舒尔补正定性 | `OMEGA//JET` |
| [第 13 章](ch13-computable-arithmetic-horizon.md) | 构造性欧几里得素数逃逸、有限连分数收敛子与整数四分深度阶梯 | `OMEGA//ARC` |
| [第 14 章](ch14-adelic-closure-and-hurwitz-primes.md) | 阿代尔乘积曲率回收与模方 $5$ 赫维茨六素旋子自由群 $F_3$ 树 | `OMEGA//ARC` |
| [第 15 章](ch15-rational-hecke-ramanujan-spectrum.md) | 模方 $5$ 球面赫克算子拉马努金有理谱隙 $\widehat{\lambda}^2 \le 20$ 与 $X^{5,13}$ 移位界 | `OMEGA//LAB` |
| [第 16 章](ch16-omega-fractran-and-nonabelian-stack.md) | 非阿贝尔 $\Omega$-FRACTRAN 旋子整除闸门对 `XY` 放行与 `YX` 阻断 | `OMEGA//ARC`、`OMEGA//LAB` |
| [第 17 章](ch17-observer-universe-and-single-gradient.md) | 自包含观察者静止画布、无腿三元球与记忆窗口正交切分 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} = 1$ | `OMEGA//ARC` |
| [第 18 章](ch18-zero-axiom-kernel-and-shadow-bridge.md) | 三层零公理防火墙、`OmegaInit`/`OmegaMath` 空内核重放与单向阴影函子 $\Pi_{\mathbb{R}}$ | `OMEGA//LAB`、`overview` |
| [第 19 章](ch19-closed-4096-and-throat42-coinduction.md) | 一枚 12 位字（$2^{12}=4096$ 个取值）与一条喉口流（`MODEL`）各自接到续编后五章的哪几章 | `OMEGA//WORD` |
| [第 20 章](ch20-idempotent-projections-and-boolean-kernel.md) | 单轴十六个仿射映射 $x\mapsto(a\odot_4 x)\oplus b$ 的箭头图，其中恰有五个做两遍等于做一遍 | `OMEGA//WORD` |
| [第 21 章](ch21-crt-2730-and-limb-streams.md) | $777+2026$ 拆进模 $2,3,5,7,13$ 五条通道分别相加，再拼回 $73 \pmod{2730}$ | `OMEGA//WORD` |
| [第 22 章](ch22-pell-interval-streams.md) | 佩尔区间 $I_0$ 到 $I_3$ 逐层放大的嵌套，每一层都夹住 $\sqrt2$ | `OMEGA//WORD` |
| [第 23 章](ch23-rational-circle-and-octahedral-cochains.md) | 摊平的八面体上两条 1-上链的逐面旋度：梯度 $2313$ 处处为 0，$2113$ 在两个面上为 1 | `OMEGA//WORD` |
| [第 24 章](ch24-divided-power-jets.md) | 四次多项式在 $2+\eta$ 处的三个分量 $21,25,21$，第三分量是二阶导数 $42$ 的一半 | `OMEGA//WORD` |

## B.4 全书动态形式化统计 {#sec-om-appb-live-stats}

本节嵌入构建系统依据 `trureturing.lock.json` 生成的全书证据摘要。无公理、依赖公理与公理状态未知的环境次数采用各冻结声明行的官方 `axioms` 字段。同一环境引用多条定理时，只有每条都有空公理记录才计作无公理。严格端测量及两种复现入口见 [附录 A](appendix-a.md)。

::: {.stats src="summary"}
:::

覆盖全书全部正文与媒体引用的完整冻结声明索引（附所钉提交上的源码逐行链接）由构建系统按需独立生成；条目被索引收录不改变其所属的证据层级。

::: {.stats src="declarations" display="link" format="html"}
查看编译生成的完整声明索引
:::

阅读上述编译产物时，请同时留意统计索引与数学证明责任之间的清晰边界：

::: {.remark #rem-om-appb-epistemic-boundary title="动态统计与证据责任的边界"}
上方的汇总与索引记录出版所用的冻结引用、公理分布和环境频次。数学结论的前提与证明见相应章节，后端公理证据见 [附录 A §A.3](appendix-a.md#sec-om-appa-frozen-registry)。
:::
