# 附录 B 传统数学与 OMEGA MATH 对照词典与证据总账

本附录为六卷正文与续编提供四张速查总表：传统 ZFC $+$ 实分析符号到零公理有理体系 $\mathbf{Math}_\Omega$ 的逐项对照词典、全书六层认识论证据分层总账、三维交互实验室与全书静态图／演示文稿索引，以及基于所钉 `trureturing@dev` 提交 [{commit}](trureturing:) 在构建时实时生成的全书形式化验证统计。六卷的严格库模块清单、核心 D5 定理的双端公理记录与空内核重放步骤见 [附录 A](appendix-a.md)；续编引用的冻结声明在各章原处链接。

## B.1 传统数学到 OMEGA MATH 符号与概念对照词典 {#sec-om-appb-dictionary}

下表将传统 ZFC 与实复连续统中的核心符号与概念，逐一映射至本书有理体系 $\mathbf{Math}_\Omega$ 中的免无穷、免超越精确替代品，并给出正文对应章节入口。第二列以严格端零公理的定理为骨架，主要例外随文标明，逐条证据以所列章节为准：

| 传统 ZFC $+$ $\mathbb{R}$ 符号或概念 | $\mathbf{Math}_\Omega$ 精确替代与核心机制 | 正文入口 |
| :--- | :--- | :--- |
| 实数连续统 $\mathbb{R}$（柯西商集、`Classical.choice`、`Quot.sound`） | 齐次整数比 `Omega.IntRatio`、射影闭环 $\mathbb{QP}^1$ 与规范整三元流形 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$（`手工推导`），免商免根号构造 | [第 1 章](ch01-axiom-omega-and-cic.md)、[第 2 章](ch02-homogeneous-projective-line.md)、[第 3 章](ch03-canonical-ternion-manifold.md) |
| 开直线无穷远点 $\infty$ 与 $1/0$ 奇点 | 齐次对径锚点 $[1 : 0] \in \mathbb{QP}^1$（分母 $P^2 + Q^2 = 1 > 0$），精确读数 $\kappa = 0$、$s = 1$、凯莱像 $(-1, 0)$ | [第 2 章](ch02-homogeneous-projective-line.md) |
| 圆周率 $\pi$（多边形极限与球面归一化） | 无 $\pi$ 马青有理切线链（`machin_rational_chain`）及其双边包络（`手工推导`）与无 $\pi$ 卡塔兰阶乘哈尔泛函 $H(a,b,c,d)$ | [第 8 章](ch08-dfinite-jets-and-cayley-unification.md)、[第 11 章](ch11-pi-free-haar-integration.md) |
| 自然底数 $e$（欧拉极限 $(1+1/N)^N$） | 任意阶 D-有限指数射流 $\mathrm{Exp}_N(a\eta) \in J_N(\mathbb{Q})$ 与一步驻球有理凯莱变换 | [第 5 章](ch05-rational-cayley-rotations.md)、[第 8 章](ch08-dfinite-jets-and-cayley-unification.md) |
| 黄金比无理数 $\varphi = (1+\sqrt{5})/2$ | 零公理黄金二次扩张 `QPhi` $= \mathrm{QuadPoly}(1, 1)$（纯有序对，满足 $\varphi^2 = \varphi + 1$、斐波那契幂律与五角切比雪夫闭合） | [第 12 章](ch12-algebraic-extensions-and-schur-positivity.md) |
| 二次根号 $\sqrt{2}$（旋量归一与 CHSH 上界） | 零公理二次扩张 `QSqrt2` $= \mathrm{QuadPoly}(0, 2)$（纯有序对，满足 $\delta^2 = 2$、贝尔平方 $(8,0)$ 与精确旋量归一） | [第 12 章](ch12-algebraic-extensions-and-schur-positivity.md) |
| 超越角度与三角函数 $\theta, \sin, \cos, \arccos$ | 有理保真度 $\kappa$、展度 $s = 1 - \kappa$、巴格曼三点环路不变量 $B$ 与格拉姆闭合行列式 $\det\mathbf{G}_3 = 1 + 2B - \Sigma\kappa \ge 0$ | [第 2 章](ch02-homogeneous-projective-line.md)、[第 6 章](ch06-bargmann-gram-spherical-trigonometry.md) |
| 李矩阵指数 $e^X$、矩阵对数 $\ln R$ 与欧拉角 | 三维有理凯莱旋转 $\mathbf{R}(\boldsymbol{\sigma}) \in \mathrm{SO}(3, \mathbb{Q})$ 来自普通凯莱参数；$\operatorname{Ad}(S^3(\mathbb{Q}))$ 上的双卡修正罗德里格斯参数有一张分母 $\ge 1/2$ 的图；无根号伴随作用 $\operatorname{Ad}(p)$ | [第 5 章](ch05-rational-cayley-rotations.md) |
| 带特权原点的向量加法与一阶换位子 $[X, Y]$ | 无原点普吕弗—贝尔流群 $[x, y, z]$、利雅三元曲率括号与有号毕达哥拉斯旋量双覆叠 `PythSpinor` | [第 4 章](ch04-heaps-and-lie-triple-curvature.md) |
| 无穷小极限 $\lim_{h \to 0}$ 与 `Filter.Tendsto` 导数 | 二阶幂零射流商环 $\mathcal{J}_2(\mathbb{Q}) = \mathbb{Q}[\eta]/(\eta^3)$（两项精确闭式求逆与对称中点 $\alpha = 1/2$ 保球步长） | [第 7 章](ch07-second-order-jet-calculus.md) |
| 切丛 $T_p M$、联络 $\Gamma^k_{ij}$ 与光滑斯托克斯公式 | 精确伸缩积分（交换群情形为严格端定理，非阿贝尔流群情形为 `手工推导`）、无选择公理单纯形锥同伦（$dH + Hd = \mathrm{id}$）与二阶吻合三元球流形 $\mathcal{M}_\Omega$ | [第 9 章](ch09-telescoping-stokes-and-arc-manifold.md) |
| 平直傅里叶积分 $\int_{\mathbb{R}} e^{-i2\pi\xi x}\,dx$ 与复球谐函数 | 紧致球面彼得—魏尔有理自旋壳与整系数偶次切比雪夫特征核 $E_n(\kappa) = U_{2n}(\sqrt{\kappa})$ | [第 10 章](ch10-peter-weyl-rational-spin-shells.md) |
| 含 $2\pi^2$ 的连续勒贝格哈尔积分 $\int_{S^3} f\,d\mu$ | 内禀无 $\pi$ 卡塔兰阶乘哈尔泛函 $H(a,b,c,d) = \frac{(2a)!(2b)!(2c)!(2d)!}{4^m a!b!c!d!(m+1)!}$ 与递推有理矩 | [第 11 章](ch11-pi-free-haar-integration.md) |
| 静态素数无穷集、复 $\zeta(s)$、$\ln p$ 与 $\sqrt{p}$ | 构造性欧几里得素数逃逸、有限连分数与整数四分深度；阿代尔乘积归元 $\lvert x\rvert_\infty\prod_p\lvert x\rvert_p = 1$（建立在 Mathlib 上的冻结定理）、赫维茨自由群 $F_3$ 与无复数赫克—拉马努金半正定判据 $4p\langle f,f\rangle_{\mathbb{Q}} - \langle \widehat{T}_p f, \widehat{T}_p f\rangle_{\mathbb{Q}} \ge 0$，其中 $f$ 取零均值球面调和多项式（$p = 5$ 的低阶裕度为严格端定理，$p \equiv 1 \pmod 4$ 的规范集 $S_p$ 在 $\mathrm{SO}(3)$ 上的全谱界为文献结果） | [第 13 章](ch13-computable-arithmetic-horizon.md)、[第 14 章](ch14-adelic-closure-and-hurwitz-primes.md)、[第 15 章](ch15-rational-hecke-ramanujan-spectrum.md) |
| 图灵纸带、可变字节数组与不可逆逻辑门 | 非阿贝尔 $\Omega$-FRACTRAN 四元数旋子精确整除闸门（配零公理 `Mat2` 凯莱—哈密顿与模 $5$ 秩一分裂） | [第 16 章](ch16-omega-fractran-and-nonabelian-stack.md) |
| 外置实数时钟 $t \in \mathbb{R}$ 与刚性背景时空 | 自包含观察者内部有理结构时间 $\tau = \sum(\Delta\mathcal{I}_{\mathrm{Schur}} + \Delta b_1)$ 与静止画布记忆切分 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} = 1$（`MODEL`） | [第 17 章](ch17-observer-universe-and-single-gradient.md) |
| 携带三大经典公理的 `noncomputable` `Mathlib.Real` | 所选严格库根 `OmegaInit`、`OmegaMath` 的导入闭包经空内核重放，传递公理依赖为空。该核心经单向阴影函子 $\Pi_{\mathbb{R}}$（`OmegaShadowBridge`）隔离对接经典分析 | [第 1 章](ch01-axiom-omega-and-cic.md)、[第 18 章](ch18-zero-axiom-kernel-and-shadow-bridge.md) |
| 命题逻辑、模 $n$ 算术与模 2 上同调的有限实例 | 有限码字 $\{0,\dots,4095\}$ 上的幂等字、模 $2730$ 五素数环与八面体上链（三者共用编码，运算各不相同） | [第 20 章](ch20-idempotent-projections-and-boolean-kernel.md)、[第 21 章](ch21-crt-2730-and-limb-streams.md)、[第 23 章](ch23-rational-circle-and-octahedral-cochains.md) |
| 由戴德金分割或柯西商集取得的单个实数 | 带收敛模 $2^{-k}$ 的可计算有理嵌套区间流，以佩尔流夹住 $\sqrt2$ 为例；所得恰为可计算实数 | [第 19 章](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-demarcation)、[第 22 章](ch22-pell-interval-streams.md) |

## B.2 六层认识论证据分层总账 {#sec-om-appb-epistemic-ledger}

本书对每一条断言严格执行六层认识论划界：内核零公理定理、单向桥接定理、经典阴影刻度尺、构造性手工推导、精确算术证书以及概念模型／开放前沿，六者各归其位、绝不越级混用：

仓库的经典分析层给出两条冻结声明，分别证明[经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)和全体狄利克雷 $L$ 函数的[开临界带零点定位](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)。[第十五章](ch15-rational-hecke-ramanujan-spectrum.md#rem-ch15-rh-epistemology)列出它们的证明来源与公理核验记录。该节的 Cayley 半径算例属于第 4 层手工代数推导；它不提供从有理有限矩阵到全局零点理论的反向桥。

| 证据层级与标识 | 仓库范围与核验机制 | 公理闭包与逻辑边界 | 代表内容与索引入口 |
| :--- | :--- | :--- | :--- |
| **第 1 层 · 严格库与 D5 核心定理** | 严格库选定的导入闭包在 `mkEmptyEnvironment` 中重放。D5 定理作双端编译对照和分端测量 | 严格库闭包的传递公理为空。表列 D5 定理的 `strict_omega.axioms` 均为 `[]`，同一声明行的 `axioms` 给出官方端依赖 | 射影闭环、三元流群与利雅三元系恒常单位曲率 $K \equiv +1$、三维凯莱旋转与双卡无奇点分母半界（$\max(D_+, D_-) \ge 1/2$）及闭球锁定、巴格曼—格拉姆与有理球面正弦／勾股律、二阶射流与 $\alpha$-采样／对称中点凯莱驻球守恒、任意阶 D-有限射流复合链式法则与凯莱—三角大一统、单纯形锥同伦、全阶偶次特征标乘积与全体整数自旋特征标的无 $\pi$ 彼得—魏尔哈尔正交归一、二次扩张与有理舒尔正定、欧几里得／连分数／深度预算、$S_5$ 模 $5$ 非消去与自由群 $F_3 \hookrightarrow \mathrm{SO}(3,\mathbb{Q})$ 伴随单射、模方 $5$ 赫克迹与裕度、`Mat2`（含行列式乘性与凯莱—哈密顿）、非阿贝尔 FRACTRAN 及四项显式核心见证（正交非交换、`g120_spin` 六拍双覆叠、正交三元组归一化体积平方 $\det\mathbf{G}_3 = \frac{1}{4}$、$P_\Omega$ 停机于 $22$）；清单见 [附录 A §A.1–§A.3](appendix-a.md#sec-om-appa-omegainit) |
| **第 2 层 · 单向阴影函子**（`OmegaShadowBridge`，`LEAN ✓` 桥接） | `D5/S3/Quantum/AURICOmega/OmegaShadowBridge` 共 11 条公开桥接定理（附 10 条私有引理） | 外层单向投射 $\Pi_{\mathbb{R}}$，公理按层阶梯递进（`[]` $\to$ `propext` $\to$ `{Quot.sound, propext}` $\to$ 经典三公理），绝不向第 0–1 层回流 | `Omega.Nat`/`Omega.Int`/`Omega.IntRatio` 环同态、交叉相乘商坍缩及凯莱单位圆／保真度闭区间实阴影；详见 [第 18 章](ch18-zero-axiom-kernel-and-shadow-bridge.md) 与 [附录 A §A.4](appendix-a.md#sec-om-appa-shadow-bridge) |
| **第 3 层 · 经典 Mathlib 阴影锚点**（`LEAN ✓` 经典对照） | 卷 I–VI 正文引用的、建立在 Mathlib 上的 `trureturing@dev` 冻结声明：[附录 A §A.5](appendix-a.md#sec-om-appa-classical-anchors) 索引其中的经典连续统对照锚点，其余（如经典黎曼猜想与狄利克雷 GRH）在引用它们的章节给出，证据口径相同；动态分类计数见 [§B.4](#sec-om-appb-live-stats) | 均无严格端记录，不计入零公理。声明行记有官方 `axioms` 的，所记恰为 `{propext, Classical.choice, Quot.sound}`；缺少这一字段的，只能以同一集合为许可上界 | 三维不变度量叉积锁定、自旋因子分类、彼得—魏尔矩阵元稠密、厄米舒尔极小、阿代尔 $p$-进乘积公式、托普利茨单位圆判据、克雷洛夫界与可逆 QRAM |
| **第 4 层 · 构造性手工推导与文献边界**（`ARGUED` / `手工推导`） | 作者与评审负责的完整初等代数推导及注明出处的经典文献边界 | 不佩戴 Lean 内核徽章；其中纯构造性高阶命题仍可继续下沉至零公理内核 | $V_3 \dots V_6$ 高阶实际矩阵赫克谱界推导（其中顺序主子式的正性属第 5 层精确 `NUM` 核验）与有理洛伦兹／温伯格 $3/8$ 迹比推导（[第 15 章](ch15-rational-hecke-ramanujan-spectrum.md)、[第 17 章](ch17-observer-universe-and-single-gradient.md)）、马青交错级数向经典 $\pi$ 的单向阴影归结（[第 8 章](ch08-dfinite-jets-and-cayley-unification.md)），以及雅可比 $r_4(n)$、艾希勒—德利涅—LPS 全谱界、辛格—索普曲率分解、赫德伯格定理与图灵／巴拿赫—塔斯基／埃尔米特—林德曼等经典文献结果 |
| **第 5 层 · 精确有理、Arb 与 Lean 计算证书**（`NUM`） | 纯整数与精确分数轨迹、有理矩阵正定移位证书、Arb 严格区间与有限可判定 Lean 核验 | 零浮点舍入误差，读者可逐行复算或交由精确整数算术独立复核（核心有限见证 `phalf_qhalf_noncommutative`、`g120_spin_six_beat_orbit`、`orthogonal_triad_excess_quarter` 与 `p_omega_halts_at_22` 已升格入第 1 层零公理冻结定理） | $\mathbb{QP}^1$ 锚点表（[第 2 章](ch02-homogeneous-projective-line.md)）、五枚整三元锚手算（[第 3 章](ch03-canonical-ternion-manifold.md)）、$\eta = 1/2$ 截断对账（[第 8 章](ch08-dfinite-jets-and-cayley-unification.md)）、`QSqrt2`/`QPhi` 账本（[第 12 章](ch12-algebraic-extensions-and-schur-positivity.md)）、$\mathbf{q}=(3,1,-2,4)$ 逐点验算与 $2184$ 顶图 $X^{5,13}$ 的 $1092\times 1092$ 精确有理移位证书 $M \succeq I_{1092}$（[第 15 章](ch15-rational-hecke-ramanujan-spectrum.md)）及四门程序 $P_\Omega$ 从 $2^{17}$ 经 $15$ 次跃迁停机于 $22$ 的五素数指数账本（[第 16 章](ch16-omega-fractran-and-nonabelian-stack.md)） |
| **第 6 层 · 结构统一模型与开放前沿**（`MODEL` 与 `OPEN`） | 明确区分建构诠释框架（`MODEL`）与真正未解问题（`OPEN`） | `MODEL` 不得冒充演绎定理；`OPEN` 严格保留未证身份，不附验证引用 | **`MODEL`**：`0 · 1/2 · 1` 因果射流诠释（[第 7 章](ch07-second-order-jet-calculus.md)）、吻合流形 $\mathcal{M}_\Omega$（[第 9 章](ch09-telescoping-stokes-and-arc-manifold.md)）、素数曲率回收核（[第 14 章](ch14-adelic-closure-and-hurwitz-primes.md)）、赫克临界谱内化（[第 15 章](ch15-rational-hecke-ramanujan-spectrum.md)）与观察者即宇宙／静止画布／TFT 框架（[第 17 章](ch17-observer-universe-and-single-gradient.md)）；**`OPEN`**：一般数域的扩展黎曼猜想与高阶自守 $L$ 函数的全广义黎曼猜想、$\mathrm{GL}_n$（$n \ge 3$）与马斯波形拉马努金猜想、零公理内核内独立重构 $\zeta(s)$ 谱理论、任意高阶实际矩阵赫克迹的零公理闭合、非各向同性外尔／里奇曲率耦合，以及从离散三元比较导出 $3+1$ 维洛伦兹爱因斯坦方程与视界幺正性 |

### B.2.1 有理矩阵如何记录零点重数的平方 {#sec-om-appb-hilbert-multiplicity}

[第十五章](ch15-rational-hecke-ramanujan-spectrum.md#rem-ch15-independent-rh-routes)的预解式算例用留数记录重数 $m$。逼近论却能产生 $m^2$：同一零点处的函数值、一次导数直到 $m-1$ 次导数，是彼此相关的约束，须一起计算其格拉姆能量。下面把这一步拆成有限有理代数与需要另证的解析接口。

::: {.remark #rem-om-appb-hilbert-multiplicity title="端点评估、有限尺度误差与 Burnol 射流块（手工推导与文献结果）"}
**有限有理计算。** 对整数 $m\ge1$，令

$$
H_m=\left[\frac1{i+j+1}\right]_{0\le i,j<m},\qquad
P_m(t)=t^{m-1}(1-t)^m,\qquad
q_m(t)=-\frac{P_m^{(m)}(t)}{(m-1)!}
       =\sum_{k=0}^{m-1}c_{m,k}t^k,
$$

其中二项式展开给出

$$
c_{m,k}=m(-1)^k\binom{m-1}{k}\binom{m+k}{k+1}.
$$

任意次数小于 $m$ 的复系数多项式 $p$ 满足 $\int_0^1p(t)q_m(t)\,dt=p(0)$。完整的边界核对如下：对 $\int pP_m^{(m)}$ 分部积分 $m$ 次；$P_m$ 在 $1$ 处有 $m$ 重零点，在 $0$ 处有 $m-1$ 重零点，因而边界项中只有下端点的 $-p(0)P_m^{(m-1)}(0)=-p(0)(m-1)!$ 留下；余项因 $p^{(m)}=0$ 消失。乘上 $q_m$ 定义中的负系数便得所述恒等式。

取 $p=t^j$ 得 $H_mc_m=e_0$，其中 $c_m=(c_{m,0},\ldots,c_{m,m-1})^{\mathsf T}$，$e_0=(1,0,\ldots,0)^{\mathsf T}$。矩阵可逆：对非零复向量 $a$，$a^*H_ma=\int_0^1|\sum a_kt^k|^2dt>0$，因为非零多项式不可能在整个区间消失。因此

$$
(H_m^{-1})_{00}=c_{m,0}=m^2,\qquad
\int_0^1q_m(t)^2dt=q_m(0)=m^2.
$$

这给出的不是最小特征值，而是**端点评估** $p\mapsto p(0)$ 的范数平方。柯西—施瓦茨不等式给出锐界

$$
|p(0)|^2\le m^2\int_0^1|p(t)|^2dt,\qquad
\min_{\deg p<m,\ p(0)=1}\int_0^1|p(t)|^2dt=\frac1{m^2},
$$

后一等号由 $p=q_m/m^2$ 达到。例如 $q_2(t)=4-6t$，直接积分有 $\int q_2=1$、$\int tq_2=0$、$\int q_2^2=4$，而不是把两个独立单位约束的代价相加得到 $2$。用于矩阵恒等式的多项式积分均可定义为有理系数泛函 $t^j\mapsto1/(j+1)$，所以矩阵恒等式本身不需要连续统；本段是手工证明，未宣称在零公理内核中形式化。

**从矩阵到逼近障碍的确切条件。** 取复希尔伯特空间中的目标 $g$ 与随 $L>0$ 变化的线性逼近空间 $V_L$，内积对第一变量共轭线性。固定有限标签集 $R$、整数 $m_r\ge1$ 与复数 $b_r$。假设存在 $X_{r,k}(L)\in V_L^\perp$（$0\le k<m_r$），并且当 $L\to\infty$ 时

$$
\langle X_{r,k},X_{s,l}\rangle\longrightarrow
\frac{\delta_{rs}}{k+l+1},\qquad
\sqrt L\,\langle X_{r,k},g\rangle\longrightarrow\delta_{k0}b_r.
$$

令

$$
W_L=\sum_{r\in R}b_r\sum_{k<m_r}c_{m_r,k}X_{r,k}(L),\qquad
K=\sum_{r\in R}m_r^2|b_r|^2.
$$

有限求和与 $H_mc_m=e_0$ 给出 $\|W_L\|^2\to K$ 及 $\sqrt L\langle W_L,g\rangle\to K$。对每个 $v\in V_L$，正交性给出 $|\langle W_L,g\rangle|=|\langle W_L,g-v\rangle|\le\|W_L\|\|g-v\|$。取下确界，若 $K>0$ 再除以最终为正的 $\|W_L\|^2$，得到

$$
\liminf_{L\to\infty}L\,\operatorname{dist}(g,V_L)^2\ge K;
$$

$K=0$ 时由非负性成立。这个证明只用一个标量见证 $W_L$，不需要求逆随 $L$ 变化的格拉姆矩阵。

**把极限换成有限尺度证书（手工推导）。** 上述论证也能回答一个更实际的问题：在一个给定的 $L>0$ 上，格拉姆读数与目标相关量需要多精确？沿用有限标签集与系数，记 $a=(r,k)$、$b=(s,l)$，令 $\mathsf H_{ab}=\delta_{rs}/(k+l+1)$。仍要求实际向量 $X_a\in V_L^\perp$，但把极限假设换成已证明的非负误差界

$$
\begin{aligned}
|\langle X_a,X_b\rangle-\mathsf H_{ab}|&\le\varepsilon_{ab},\\
|\sqrt L\,\langle X_{r,k},g\rangle-\delta_{k0}b_r|&\le\eta_{r,k}.
\end{aligned}
$$

把每个误差按这个见证实际使用的系数加权：

$$
\begin{aligned}
w_{r,k}&=b_rc_{m_r,k},& C&=\sum_a|w_a|,\\
E&=\sum_{a,b}|w_a|\,|w_b|\varepsilon_{ab},&
T&=\sum_a|w_a|\eta_a.
\end{aligned}
$$

取 $W=\sum_aw_aX_a$，有限矩阵恒等式与三角不等式给出

$$
\bigl|\|W\|^2-K\bigr|\le E,\qquad
\bigl|\sqrt L\,\langle W,g\rangle-K\bigr|\le T.
$$

因此当 $K>0$ 时，有完全有限尺度的下界

$$
L\,\operatorname{dist}(g,V_L)^2
\ge\frac{\max\{K-T,0\}^2}{K+E}.
$$

完整论证只需再用一次正交性：对任意 $v\in V_L$，上述相关量的模至多为 $\sqrt L\|W\|\|g-v\|$，又有 $\|W\|\le\sqrt{K+E}$，而其模至少为 $\max\{K-T,0\}$。平方后取下确界即可，既不除以可能为零的 $\|W\|$，也不要求扰动后格拉姆矩阵的最小特征值下界。$K=0$ 时所有 $w_a=0$，直接保留非负下界 $0$，不写 $0/0$。对固定有限族，若所有逐项误差趋零，便恢复前面的渐近下界。

例如一致的逐项界 $\varepsilon_{ab}\le\varepsilon$、$\eta_a\le\eta$ 给出 $E\le\varepsilon C^2$、$T\le\eta C$。单块 $m=2$、$b_r=1$ 时，$w=(4,-6)$、$K=4$、$C=10$；若已证 $\varepsilon=1/1000$、$\eta=1/100$，则 $E,T\le1/10$，证书给出 $L\operatorname{dist}(g,V_L)^2\ge1521/410$。这是误差预算的精确分数算例，没有断言某个实际算术向量族已经满足这些数值界。较大的端点多项式系数会放大误差，免去矩阵求逆并不消除这一精度成本。

**频率间距与高度从哪里进入。** 一个可手算的比较模型是在 $L^2(0,1)$ 中取 $v_{r,k}(x)=x^ke^{-i\gamma_rLx}$，其中不同标签的实频率 $\gamma_r$ 互异。按上述内积约定，其格拉姆项是 $J_{k+l}(L(\gamma_r-\gamma_s))$，其中对 $p\in\mathbb N$ 定义

$$
J_p(u)=\int_0^1x^pe^{iux}\,dx,\qquad
J_p(0)=\frac1{p+1},\qquad
|J_p(u)|\le\min\left\{\frac1{p+1},\frac2{|u|}\right\}\quad(u\ne0).
$$

第一界来自积分绝对值。第二界在 $p=0$ 时直接积分指数函数；在 $p\ge1$ 时分部积分，上端点项的模为 $1/|u|$，下端点项为零，余项至多为 $p\int_0^1x^{p-1}dx/|u|=1/|u|$。同频块恰为 $H_m$，异频块的误差至多为 $2/(L|\gamma_r-\gamma_s|)$。

若还另已证明一个等距实现，使实际向量与这些模型向量处在同一希尔伯特空间且 $\|X_a-v_a\|\le e_a$，则展开 $X_a=v_a+(X_a-v_a)$ 给出比较误差至多为 $e_a\|v_b\|+e_b\|v_a\|+e_ae_b$。这里 $\|v_{r,k}\|=1/\sqrt{2k+1}$。至少有两个频率时，令 $\Delta=\min_{r\ne s}|\gamma_r-\gamma_s|>0$；把这些比较界与异频界作为逐项预算，可取一个聚合上界

$$
E\le\frac{2C^2}{L\Delta}+2AD+D^2,\qquad
A=\sum_{r,k}\frac{|w_{r,k}|}{\sqrt{2k+1}},\qquad
D=\sum_a|w_a|e_a.
$$

只有一个频率时去掉第一项。目标相关误差 $\eta_a$ 仍须单独证明。临界线上的算术应用有 $|w_{\rho,k}|=|c_{m_\rho,k}|/\sqrt{1/4+\gamma_\rho^2}$；因此高度、重数、频率间距，以及实际比较与目标相关界中的常数都须保留。仅给出高度上限并不提供这些量的一致定量控制。特别地，若随 $L$ 变化的两个频率之差为 $c/L$、$c\ne0$，其模型格拉姆项就是一般不趋零的 $J_{k+l}(c)$。这一区分说明固定有限族的下界为什么不能直接升级为缩小间距或对关联结论。

**实际射流的全空间误差预算（文献输入与手工推导）。** 不必先证明实际向量与模型在范数上接近；可以直接比较内积。以下使用 Burnol，*A lower bound in an approximation problem involving the zeros of the Riemann zeta function*（2002，[arXiv:math/0103058v2](https://arxiv.org/abs/math/0103058v2)，§4 最后的射流估计定理及 §5 的格拉姆极限定理）的向量与估计。记其酉算子为 $\mathcal V$，标量乘子用解析延拓后的表达式

$$
v(s)=\left(\frac{s}{1-s}\right)^3
\pi^{1/2-s}\frac{\Gamma(s/2)}{\Gamma((1-s)/2)}.
$$

在 $s=1/2+i\gamma$ 上，$1-s=\overline s$，Gamma 函数在这里有限且非零，故 $|v(s)|=1$ 逐点成立。不能在 ζ 零点处直接以 $\zeta(1-s)/\zeta(s)$ 代替其中的 Gamma 比值；未经延拓的 $0/0$ 不定义这个相位。

取 $L\ge1$、$\lambda=e^{-L}$，标签 $a=(s,k)$、$b=(z,l)$，其中 $s=1/2+i\gamma$、$z=1/2+i\omega$。该文的实际正则化射流由 $L^2(0,\infty)$ 中的边界极限定义：

$$
Y_{s,k}^\lambda=
\lim_{\substack{w\to s\\\operatorname{Re}w<1/2}}
\mathcal V^{-1}Q_\lambda\mathcal V\psi_{w,k},\qquad
\psi_{w,k}(t)=(\log(1/t))^kt^{-w}\mathbf1_{(0,1]}(t),
$$

其中 $Q_\lambda$ 为保留 $t\ge\lambda$ 部分的正交投影，极限的存在性是原文的解析结果。令 $X_a=L^{-k-1/2}Y_a^\lambda$。原文给出与 $\lambda$ 无关的非负常数 $C_a,D_a$，使得 $F_a=\mathcal VY_a^\lambda$ 满足

$$
\begin{aligned}
F_a(t)&=0 &&(0<t<\lambda),\\
F_a(t)&=P_a(t)+R_a(t),\quad |R_a(t)|\le C_a
    &&(\lambda<t\le1),\\
|F_a(t)|&\le D_a\frac{(1+\log t)^2}{t} &&(t\ge1),\\
P_a(t)&=t^{-s}\sum_{j=0}^k\alpha_{a,j}(\log(1/t))^{k-j},\quad
\alpha_{a,j}=\binom{k}{j}v^{(j)}(s).
\end{aligned}
$$

这些常数对固定射流阶数与有界高度可一致选取；原文此处没有给出全高度一致的数值常数。定义

$$
\begin{aligned}
A_a&=\sum_{j=0}^k|\alpha_{a,j}|\,2^{k-j+1}(k-j)!,\\
Q_{ab}(L)&=\frac{C_bA_a+C_aA_b+C_aC_b+65D_aD_b}{L^{k+l+1}},\\
M_{ab}(L)&=\sum_{j=0}^k\sum_{h=0}^l
\frac{\overline{\alpha_{a,j}}\alpha_{b,h}}{L^{j+h}}
J_{k+l-j-h}(L(\omega-\gamma)).
\end{aligned}
$$

于是完整半直线内积满足 $|\langle X_a,X_b\rangle-M_{ab}(L)|\le Q_{ab}(L)$。证明如下：酉性把内积转为 $F_a,F_b$ 的积分；在中段展开两项主项与余项交叉项和余项乘积，在外段保留整个尾积分。对非负整数 $r$，代换 $y=\log(1/t)$ 及 $y=\log t$ 分别给出

$$
\begin{aligned}
\int_0^1t^{-1/2}(\log(1/t))^r\,dt&=2^{r+1}r!,\\
\int_1^\infty\frac{(1+\log t)^4}{t^2}\,dt
&=\sum_{r=0}^4\binom4r r!=65.
\end{aligned}
$$

两式中的指数矩由分部积分递推得到。因此 $\int_\lambda^1|P_a|\le A_a$，四项误差依次不超过 $C_bA_a,C_aA_b,C_aC_b,65D_aD_b$。再除以归一化因子 $L^{k+l+1}$ 即得 $Q_{ab}$。主项积分作 $t=e^{-Lx}$ 的代换，恰得 $M_{ab}$；实际 $t^{-s}$ 对应正号指数，因此这里的频率差为 $\omega-\gamma$，与前面负号指数模型相反。

把它接到上面的证书时，同一零点的目标块为 $1/(k+l+1)$。此时 $\overline{v(s)}v(s)=1$，只需预算其余低阶项；不同零点则预算全部有限项。具体可取

$$
\varepsilon_{ab}=Q_{ab}(L)+
\begin{cases}
\displaystyle\sum_{\substack{0\le j\le k,\ 0\le h\le l\\j+h\ge1}}
\frac{|\alpha_{a,j}\alpha_{b,h}|}{L^{j+h}(k+l-j-h+1)},&s=z,\\
\displaystyle\sum_{j=0}^k\sum_{h=0}^l
\frac{|\alpha_{a,j}\alpha_{b,h}|}{L^{j+h}}
\min\left\{\frac1{k+l-j-h+1},\frac2{L|\omega-\gamma|}\right\},&s\ne z.
\end{cases}
$$

这里所有参数都在临界线上，故 $s\ne z$ 确保 $\omega\ne\gamma$。对固定有限零点集与固定阶数，这给出 $\varepsilon_{ab}=O(L^{-1})$，加权后便是前述 $E$ 的实际射流预算。它没有丢弃乘子相位、低阶导数或 $t\ge1$ 的尾部。下面从同一酉表示推导目标相关误差 $T$。数值证书仍须提供 $C_a,D_a,v^{(j)}(s)$ 的具体界；有界高度的存在性估计本身不是这些数值，也不控制移动高度或缩小间距。

**目标相关量的显式误差（手工推导）。** 同一个酉表示也能补齐 $T$。沿用第一变量共轭线性的内积，令 $g(t)=(1+\log t)\mathbf1_{(0,1]}(t)$、$h=\mathcal Vg$。Burnol 同一固定版本 §5 的目标相关定理及其证明给出

$$
h(t)=f(t)-\frac1t\int_0^tf(u)\,du,\qquad
f(t)=\frac{\sin(2\pi t)}{\pi t}.
$$

由 $f(t)=2\int_0^1\cos(2\pi tu)\,du$ 及 $|\sin x|\le|x|$，有 $|f'(t)|\le8\pi^2t/3$。故对 $0<u<t$，$|f(t)-f(u)|\le4\pi^2(t^2-u^2)/3$；再对 $u$ 取平均便得 $|h(t)|\le C_0t^2$，其中 $C_0=8\pi^2/9$。

记 $\Phi_a(t)$ 为原文逐点解析延拓后的 $\mathcal V\psi_{w,k}$ 在 $w=s$ 的值。于是 $F_a=Q_\lambda\Phi_a$，而 $0<t\le1$ 上的 $\Phi_a=P_a+R_a$ 使用前面的同一组 $\alpha_{a,j},C_a$；这里并未把临界线上的非 $L^2$ 函数 $\psi_{s,k}$ 当作酉算子的定义域元素。先在 $\operatorname{Re}w<1/2$ 使用酉性并减去被截掉的积分，再取边界极限，得到精确恒等式

$$
\begin{aligned}
\langle Y_a^\lambda,g\rangle&=\beta_{s,k}
 -\int_0^\lambda\overline{\Phi_a(t)}h(t)\,dt,\\
\beta_{s,k}&=\int_0^1(1+\log t)(\log(1/t))^kt^{s-1}\,dt
 =\frac{k!}{s^{k+1}}-\frac{(k+1)!}{s^{k+2}}.
\end{aligned}
$$

此处用到了临界线关系 $1-\overline s=s$。第二个积分由 $t=e^{-y}$ 与指数矩分部积分直接算出；第一个恒等式中的极限交换由原文局部一致的主项／余项估计及 $h(t)=O(t^2)$ 控制。具体地，在 $w=s$ 的一个左侧邻域可取固定 $\sigma<1$，被截积分的绝对值由常数倍的 $t^{2-\sigma}(1+|\log t|^k)+t^2$ 控制，这是可积函数；左边则由定义 $Y_a^\lambda$ 的 $L^2$ 极限连续配对。完整半直线配对须同时变换向量和目标：$\langle Y_a^\lambda,g\rangle=\langle F_a,h\rangle$。外段的贡献已包含在酉性算出的 $\beta_{s,k}$ 中。

对整数 $r\ge0$ 定义完全显式的截断指数矩

$$
\begin{aligned}
I_r(L)&=\int_L^\infty y^re^{-5y/2}\,dy
 =e^{-5L/2}\sum_{j=0}^r
 \frac{r!}{(r-j)!}\left(\frac25\right)^{j+1}L^{r-j},\\
B_a(L)&=C_0\left(\sum_{j=0}^k|\alpha_{a,j}|I_{k-j}(L)
                 +\frac{C_a}{3}e^{-3L}\right).
\end{aligned}
$$

$I_r$ 的有限和由分部积分递推得到。将 $|h(t)|\le C_0t^2$ 代入被截积分，主项的每一项产生 $\int_0^\lambda t^{3/2}(\log(1/t))^{k-j}dt=I_{k-j}(L)$，余项产生 $\int_0^\lambda t^2dt=e^{-3L}/3$。因此

$$
\left|\sqrt L\,\langle X_a,g\rangle
       -\frac{\beta_{s,k}}{L^k}\right|
\le\frac{B_a(L)}{L^k}.
$$

在标量见证中取 $b_s=\beta_{s,0}=(s-1)/s^2$，便可使用

$$
\eta_{s,k}=\begin{cases}
B_{(s,0)}(L),&k=0,\\
\displaystyle\frac{|\beta_{s,k}|+B_{(s,k)}(L)}{L^k},&k\ge1,
\end{cases}
\qquad
|\beta_{s,k}|=\frac{k!\,|s-k-1|}{|s|^{k+2}}.
$$

这保留了全部射流阶数与高度依赖。对固定有限族，截断部分 $B_a(L)/L^k=O(e^{-5L/2})$，但高阶目标相关量还含有 $\beta_{s,k}/L^k$；例如一阶项为 $(s-2)/(Ls^3)$，不能把整个 $T$ 都算作指数小。代入 $T=\sum_a|w_a|\eta_a$，得到 $T=O(L^{-1})$（只有零阶射流时为指数小），与上述 $E=O(L^{-1})$ 一起给出固定族的 $K-O(L^{-1})$ 距离下界。该式仍要求实际消去关系；数值化仍须具体界定 $C_a,D_a,v^{(j)}(s)$，这里不声称移动高度或缩小间距下的一致估计。

**把乘子移出主项（手工推导）。** 同一零点块的低阶主项来自对乘子 $v(s)$ 求导，而非新的零点约束。可以用可逆的三角换基将它们精确消去。令 $u=1/v$；在每个临界线点附近，$v$ 解析且非零。定义

$$
\begin{aligned}
\widetilde Y_{s,k}^\lambda
 &=\sum_{j=0}^k\binom{k}{j}u^{(j)}(s)Y_{s,k-j}^\lambda,\\
\widetilde X_{s,k}
 &=L^{-k-1/2}\widetilde Y_{s,k}^\lambda
 =\sum_{j=0}^k\binom{k}{j}\frac{u^{(j)}(s)}{L^j}X_{s,k-j}.
\end{aligned}
$$

Leibniz 公式与 $uv=1$ 给出逆变换

$$
Y_{s,k}^\lambda
 =\sum_{j=0}^k\binom{k}{j}v^{(j)}(s)\widetilde Y_{s,k-j}^\lambda.
$$

因此前 $m$ 个向量在每个固定的 $L$ 上的张成空间相同。若 $V_L$ 取原文 §4 的伸缩逼近空间或其子空间，$s$ 是重数为 $m_s$ 的实际零点且 $k<m_s$，该节的消去关系保证所用各个低阶射流都在 $V_L^\perp$ 中，故 $\widetilde X_{s,k}\in V_L^\perp$。这一零点条件不能由任意临界线参数代替。

令 $\widetilde F_a=\mathcal V\widetilde Y_a^\lambda$。同一 Leibniz 公式把中段主项化为

$$
\sum_{j=0}^k\binom{k}{j}u^{(j)}(s)
 \frac{d^{k-j}}{ds^{k-j}}\bigl(v(s)t^{-s}\bigr)
 =\frac{d^k}{ds^k}t^{-s}
 =t^{-s}(\log(1/t))^k.
$$

所以 $\widetilde F_a$ 在 $t<\lambda$ 上仍为零，在中段等于这个单项式主项加上余项，在 $t\ge1$ 上仍保留完整尾部。相应常数可取

$$
\begin{aligned}
\widetilde C_{s,k}
 &=\sum_{j=0}^k\binom{k}{j}|u^{(j)}(s)|C_{(s,k-j)},\\
\widetilde D_{s,k}
 &=\sum_{j=0}^k\binom{k}{j}|u^{(j)}(s)|D_{(s,k-j)},\qquad
\widetilde A_{s,k}=2^{k+1}k!.
\end{aligned}
$$

把它们代入前面的中段与尾部积分证明，便得

$$
\begin{aligned}
\widetilde Q_{ab}(L)
 &=\frac{\widetilde C_b\widetilde A_a+
          \widetilde C_a\widetilde A_b+
          \widetilde C_a\widetilde C_b+
          65\widetilde D_a\widetilde D_b}{L^{k+l+1}},\\
\left|\langle\widetilde X_a,\widetilde X_b\rangle
 -J_{k+l}(L(\omega-\gamma))\right|
 &\le\widetilde Q_{ab}(L).
\end{aligned}
$$

主项现在是**精确的有限尺度振荡矩阵**；同频块恰为 $H_m$，没有乘子导数的低阶修正。用于距离证书的误差可取

$$
\widetilde\varepsilon_{ab}=\widetilde Q_{ab}(L)+
\begin{cases}
0,&s=z,\\
\displaystyle\min\left\{\frac1{k+l+1},\frac2{L|\omega-\gamma|}\right\},&s\ne z.
\end{cases}
$$

**换基后的目标也须同步。** 记 $F(s)=(s-1)/s^2$，这里的标量 $F$ 与带下标的函数 $F_a(t)$ 不同。第一变量共轭线性要求把换基系数取共轭。因此

$$
\begin{aligned}
\widetilde\beta_{s,k}
 &=\sum_{j=0}^k\binom{k}{j}\overline{u^{(j)}(s)}\,\beta_{s,k-j}
 =(-1)^k\frac{d^k}{ds^k}\bigl(v(s)F(s)\bigr),\\
\widetilde b_s&=\widetilde\beta_{s,0}=v(s)F(s).
\end{aligned}
$$

第二个等号可逐步核对：在临界线上 $\overline{u(s)}=v(s)$，沿 $s=1/2+i\gamma$ 反复求导给出 $\overline{u^{(j)}(s)}=(-1)^jv^{(j)}(s)$；又有 $\beta_{s,r}=(-1)^rF^{(r)}(s)$，再用 Leibniz 公式即可。对边界延拓函数也作相同的有限线性组合，截断恒等式与 $|h(t)|\le C_0t^2$ 给出

$$
\begin{aligned}
\widetilde B_a(L)
 &=C_0\left(I_k(L)+\frac{\widetilde C_a}{3}e^{-3L}\right),\\
\left|\sqrt L\,\langle\widetilde X_a,g\rangle
       -\frac{\widetilde\beta_{s,k}}{L^k}\right|
 &\le\frac{\widetilde B_a(L)}{L^k},\\
\widetilde\eta_{s,k}
 &=\begin{cases}
\widetilde B_{(s,0)}(L),&k=0,\\
\displaystyle\frac{|\widetilde\beta_{s,k}|+\widetilde B_{(s,k)}(L)}{L^k},&k\ge1.
\end{cases}
\end{aligned}
$$

这里 $I_k$ 与 $C_0$ 沿用上面的显式值。取 $\widetilde w_{s,k}=\widetilde b_sc_{m_s,k}$，以 $\widetilde\varepsilon,\widetilde\eta$ 加权得到 $\widetilde E,\widetilde T$，便可原样使用有限尺度距离证书；由于 $|v(s)|=1$，其中 $K=\sum_sm_s^2|\widetilde b_s|^2=\sum_sm_s^2/|s|^2$ 不变。

例如同一零点块的 $(k,l)=(0,1)$ 和 $(1,1)$ 误差界现在分别为 $O(L^{-2})$ 和 $O(L^{-3})$，而 $(0,0)$ 仍为 $O(L^{-1})$。目标的一阶主项则为

$$
\frac{\widetilde\beta_{s,1}}L
 =\frac1L\left(v(s)\frac{s-2}{s^3}
              -v'(s)\frac{s-1}{s^2}\right).
$$

**前两阶余项的显式常数（文献核公式与手工推导）。** 数值使用还需要把存在性常数换成具体包络。以下由同一版本 Burnol 文献 §4、Theorems 4.7–4.11 的核公式给出这种包络。令 $\mathcal M f(t)=t^{-1}\int_0^tf(u)du$，并以 $\mathcal U$ 表示源文满足 $\mathcal V=(I-\mathcal M)^2\mathcal U$ 的酉算子，其标量乘子为 $U(s)=((1-s)/s)^2v(s)$。取 $s=1/2+i\gamma$、$|\gamma|\ge14$，定义

$$
\begin{aligned}
D&=1/4+\gamma^2,\quad r=\sqrt D,\quad d=|s+2|=\sqrt{\gamma^2+25/4},\\
A_+&=\log\frac r{2\pi}+\frac1D+\frac1{\gamma^2},\quad
\nu=A_++\frac3{2D},\quad \mu=A_++\frac1{2D}.
\end{aligned}
$$

稍后的 digamma 推导给出 $0<A\le A_+$、$v'/v=A+3/(2D)$ 和 $U'/U=A-1/(2D)$，所以 $|v'/v|\le\nu$、$|U'|\le\mu$；这里 $|U|=1$。对 $\mathcal U\psi_{s,k}$ 的点态延拓 $\varphi_{s,k}$，源文的分部积分公式在 $k=0,1$ 时为

$$
\begin{aligned}
\varphi_{s,0}(t)&=\frac{\sin(2\pi t)}{\pi t}
 +\frac{s}{\pi t}\int_1^\infty u^{s-2}\sin(2\pi tu)du,\\
\varphi_{s,1}(t)&=\frac1{\pi t}\int_1^\infty
 (1+s\log u)u^{s-2}\sin(2\pi tu)du.
\end{aligned}
$$

零阶式保留了边界项。绝对积分 $\int_1^\infty u^{-3/2}du=2$、$\int_1^\infty u^{-3/2}\log u\,du=4$ 给出 $|\varphi_{s,k}(t)|\le b_k^{\mathrm U}/t$（$t\ge1$），其中 $b_0^{\mathrm U}=(1+2r)/\pi$、$b_1^{\mathrm U}=2b_0^{\mathrm U}$。小区间上的同一核展开为

$$
\varphi_{s,k}(t)-\frac{d^k}{ds^k}(U(s)t^{-s})
 =2(-1)^kk!\sum_{j\ge1}
 \frac{(-1)^j(2\pi t)^{2j}}{(2j+1)!}
 \frac{2j}{(s+2j)^{k+1}}\quad(k=0,1).
$$

该级数绝对一致收敛于 $0\le t\le1$。由于 $2j/|s+2j|\le1$、$|s+2j|\ge d$，余项分别不超过 $c_k^{\mathrm U}t^2$，其中 $c_0^{\mathrm U}=84$、$c_1^{\mathrm U}=84/d$。常数 $84$ 可由有理数直接核对：令 $a_j=(44/7)^{2j}/(2j+1)!$、$q=(44/7)^2/(28\cdot29)<1$，用 $2\pi<44/7$ 及第 $13$ 项以后的比值界，得到

$$
2\sum_{j\ge1}\frac{(2\pi)^{2j}}{(2j+1)!}
 <2\sum_{j=1}^{12}a_j+\frac{2a_{13}}{1-q}<84.
$$

逐项作用 $(I-\mathcal M)^2$ 时，$t^{2j}$ 的系数乘以 $(2j/(2j+1))^2\le1$，因此 $\Phi_{(s,k)}$ 相对于原主项 $P_{(s,k)}$ 的余项也满足 $c_k^{\mathrm U}t^2$ 这个界。尾部则须积分整个 $\varphi_{s,k}$。由小区间主项与上述余项，可取

$$
\begin{aligned}
J_0&=2+c_0^{\mathrm U}/3,& K_0&=4+c_0^{\mathrm U}/9,\\
J_1&=4+2\mu+c_1^{\mathrm U}/3,&
K_1&=16+4\mu+c_1^{\mathrm U}/9,
\end{aligned}
$$

分别界定 $\int_0^1|\varphi_{s,k}(t)|dt$ 和 $\int_0^1|\varphi_{s,k}(t)|\log(1/t)dt$。令 $y=\log t\ge0$，两次 Hardy 平均给出

$$
\begin{aligned}
|\mathcal M\varphi_{s,k}(t)|&\le(J_k+b_k^{\mathrm U}y)/t,\\
|\mathcal M^2\varphi_{s,k}(t)|&\le(K_k+J_ky+b_k^{\mathrm U}y^2/2)/t.
\end{aligned}
$$

例如第二式在 $0<t<1$ 的积分由 Fubini 公式给出权 $\log(1/t)$，并未丢弃这段贡献。于是可取

$$
\begin{aligned}
d_0^{\mathrm V}&=b_0^{\mathrm U}+8+7c_0^{\mathrm U}/9,\\
d_1^{\mathrm V}&=b_1^{\mathrm U}+24+8\mu+7c_1^{\mathrm U}/9,\\
\widetilde C_{s,0}&=84,&\widetilde C_{s,1}&=84(d^{-1}+\nu),\\
\widetilde D_{s,0}&=d_0^{\mathrm V},&
\widetilde D_{s,1}&=d_1^{\mathrm V}+\nu d_0^{\mathrm V}.
\end{aligned}
$$

确实，$|(I-\mathcal M)^2\varphi_{s,k}(t)|$ 的分子不超过 $b_k^{\mathrm U}+2J_k+K_k+(2b_k^{\mathrm U}+J_k)y+b_k^{\mathrm U}y^2/2$，其各系数受 $(b_k^{\mathrm U}+2J_k+K_k)(1+y)^2$ 对应系数控制。最后两行再用 $|u|=1$、$|u'|=|v'/v|\le\nu$ 作三角换基。因此这些归一化常数同时满足小区间的更强余项界 $|\widetilde R_{s,k}(t)|\le\widetilde C_{s,k}t^2$ 与此前完整半直线的尾部界。它们对每个 $|\gamma|\ge14$ 均显式，但随高度增长；算术消去关系仍要求实际零点及相应重数。

**由完整目标矩选择见证方向（手工推导）。** 首阶矩也能直接参与选择见证，而不必全被计作误差。假设 $s=1/2+i\gamma$ 确为重数至少为 $2$ 的零点，并保留上文实际逼近空间的消去假设。以下只取这个零点的前两个归一化射流。令

$$
\begin{aligned}
D&=1/4+\gamma^2,\qquad b=\widetilde b_s,\qquad h=\gamma/D,\\
A&=\frac{v'(s)}{v(s)}-\frac3{2D},\qquad
z=\frac{\widetilde\beta_{s,1}}{Lb}=-\frac{A+ih}{L},\qquad
p=b\begin{pmatrix}1\\z\end{pmatrix}.
\end{aligned}
$$

这里 $A$ 是实数：沿临界线对 $|v(s)|=1$ 求导即得 $v'(s)/v(s)\in\mathbb R$；再将 $F'/F=1/(s-1)-2/s$ 代入前式，得到 $z$ 的表达式。由于 $|b|^2=1/D$，向量 $p$ 非零。两维主格拉姆矩阵及其逆为

$$
H_2=\begin{pmatrix}1&1/2\\1/2&1/3\end{pmatrix},\qquad
H_2^{-1}=\begin{pmatrix}4&-6\\-6&12\end{pmatrix}.
$$

取随 $L$ 变化的系数 $w=H_2^{-1}p=b(4-6z,-6+12z)^{\mathsf T}$，则

$$
\begin{aligned}
M_L=w^*H_2w=w^*p
 &=\frac{4-12\operatorname{Re}z+12|z|^2}{D}\\
 &=\frac1D\left(4+\frac{12A}{L}
                  +\frac{12(A^2+h^2)}{L^2}\right)>0.
\end{aligned}
$$

这一步的最优性范围可以完全说清。$H_2$ 的首个主子式为 $1$、行列式为 $1/12$，所以正定。在内积 $\langle a,c\rangle_{H_2}=a^*H_2c$ 中应用柯西—施瓦茨不等式，便有

$$
\sup_{a\in\mathbb C^2\setminus\{0\}}
 \frac{|a^*p|^2}{a^*H_2a}=p^*H_2^{-1}p=M_L,
$$

且等号恰在 $a$ 是 $w$ 的非零复数倍时成立。固定方向 $a=b(4,-6)^{\mathsf T}$ 的同一比值为 $D^{-1}(4-12\operatorname{Re}z+9|z|^2)$，因此选用完整目标矩恰增加 $3|z|^2/D$。这是精确主模型的比较。

实际证书仍须保留整个半直线上的误差。简记 $B_k=\widetilde B_{(s,k)}(L)$、$Q_{kl}=\widetilde Q_{(s,k),(s,l)}(L)$，并令

$$
\begin{aligned}
E(w)&=|w_0|^2Q_{00}+2|w_0||w_1|Q_{01}+|w_1|^2Q_{11},\\
T(w)&=|w_0|B_0+|w_1|B_1/L,\qquad
W=w_0\widetilde X_{s,0}+w_1\widetilde X_{s,1}.
\end{aligned}
$$

前面的逐项预算给出 $|\|W\|^2-M_L|\le E(w)$ 与 $|\sqrt L\langle W,g\rangle-M_L|\le T(w)$。结合 $W\in V_L^\perp$，得到

$$
L\,\operatorname{dist}(g,V_L)^2
 \ge\frac{\max\{M_L-T(w),0\}^2}{M_L+E(w)}.
$$

还可以只用首阶矩的下界来选方向。若已证明 $0\le a\le A$，把 $z$ 换为 $z_a=-(a+ih)/L$，并置 $p_a=b(1,z_a)^{\mathsf T}$、$w_a=H_2^{-1}p_a$、$M_L(a)=p_a^*H_2^{-1}p_a$。实际目标主项仍是 $p$，但直接展开给出

$$
\operatorname{Re}(w_a^*p)
 =M_L(a)+\frac{(6+12a/L)(A-a)}{DL}\ge M_L(a).
$$

于是上一证书中可同时以 $M_L(a),E(w_a),T(w_a)$ 替换 $M_L,E(w),T(w)$；证明改取目标配对的实部即可。这样不需要把未知的非负差 $A-a$ 再作为误差扣除。$Q_{kl}$ 中的尾矩 $65$ 和 $B_k$ 中的截断余项均未删除。选择主模型的最优方向并不证明它对扰动后的算术格拉姆矩阵仍最优，也不保证每个有限尺度上的完整证书均强于固定方向证书。

因此消去 Gram 主项中的低阶项，并不消去高阶目标矩或异频耦合。这是同一射流空间内的换基；所得标量见证的完整误差界未必更小。固定有限族仍有 $\widetilde E,\widetilde T=O(L^{-1})$，数值使用仍须控制逆乘子导数、余项常数与频率间距，不能据此声称单重性或全高度一致性。

**共轭双零点的奇偶分块（手工推导）。** 对共轭零点，直接舍去异频块会丢掉可精确利用的有限尺度信息。假设 $s_\pm=1/2\pm i\gamma$、$\gamma>0$ 均为重数至少为 $2$ 的实际零点，保留上述消去关系与 $L\ge1$。令 $a=\gamma L$、$X_{\pm,k}=\widetilde X_{s_\pm,k}$，其中 $k=0,1$。其精确 Gram 主项是 $L^2(0,1)$ 中 $x^ke^{\pm iax}$ 的 Gram 矩阵。把区间中心移到 $y=x-1/2$，定义实际向量的可逆换基

$$
\begin{aligned}
Z_{\pm,0}&=e^{\mp ia/2}X_{\pm,0},&
Z_{\pm,1}&=e^{\mp ia/2}(X_{\pm,1}-X_{\pm,0}/2),\\
C_k&=(Z_{+,k}+Z_{-,k})/2,&
S_k&=(Z_{+,k}-Z_{-,k})/(2i).
\end{aligned}
$$

相应主项是 $y^k\cos(ay)$ 与 $y^k\sin(ay)$。按 $(C_0,S_1,S_0,C_1)$ 排列，前两个为偶函数，后两个为奇函数，故**主项** Gram 矩阵精确分解为 $P=P_{\mathrm e}\oplus P_{\mathrm o}$。记

$$
\begin{aligned}
c(a)&=\frac{\sin a}{a},\\
d(a)&=\frac{\sin a-a\cos a}{2a^2},\\
e(a)&=\frac{\sin a}{4a}+\frac{\cos a}{2a^2}
                         -\frac{\sin a}{2a^3}.
\end{aligned}
$$

两个实对称块为

$$
\begin{aligned}
P_{\mathrm e}&=\frac12
 \begin{pmatrix}1+c(a)&d(a)\\d(a)&1/12-e(a)\end{pmatrix},\\
P_{\mathrm o}&=\frac12
 \begin{pmatrix}1-c(a)&d(a)\\d(a)&1/12+e(a)\end{pmatrix}.
\end{aligned}
$$

完整积分计算只需三项：$\int_{-1/2}^{1/2}\cos(2ay)\,dy=c(a)$，对 $a$ 求导给出 $\int y\sin(2ay)\,dy=-c'(a)/2=d(a)$，再求导给出 $\int y^2\cos(2ay)\,dy=-c''(a)/4=e(a)$。利用三角平方公式与 $\int y^2dy=1/12$ 即得各个块元；奇偶交叉积分为零。两个块对每个 $a>0$ 都正定：偶块的两个函数若线性相关，在 $y=0$ 取值及二阶导数就迫使系数为零；奇块在 $0$ 取一阶和三阶导数，所得系数矩阵行列式为 $-2a^3\ne0$。非零连续函数的模平方积分严格为正，故此函数独立性证明了正定性。

正定性还可以量化为远离频率合流时的稳定界。令 $R=\operatorname{diag}(\sqrt2,\sqrt{24})$、$A_{\mathrm e}=RP_{\mathrm e}R$、$A_{\mathrm o}=RP_{\mathrm o}R$，并记 $u=\sin a$、$t=\cos a$。直接代入上式得到

$$
\begin{aligned}
A_{\mathrm e}-I
 &=\frac1a\begin{pmatrix}u&-\sqrt3t\\-\sqrt3t&-3u\end{pmatrix}\\
 &\quad+\frac1{a^2}\begin{pmatrix}0&\sqrt3u\\\sqrt3u&-6t\end{pmatrix}
  +\frac1{a^3}\begin{pmatrix}0&0\\0&6u\end{pmatrix},\\
A_{\mathrm o}-I&=-J(A_{\mathrm e}-I)J,\qquad
J=\operatorname{diag}(1,-1).
\end{aligned}
$$

三个分子矩阵的欧氏算子范数分别至多为 $3,6,6$：前两者的特征值分别为 $-u\pm\sqrt{3+u^2}$ 与 $-3t\pm\sqrt{3+6t^2}$，再用 $u^2+t^2=1$ 即得。故对两个块都有

$$
\begin{aligned}
\|A_{\mathrm e}-I\|,\ \|A_{\mathrm o}-I\|
 &\le\eta(a):=\frac3a+\frac6{a^2}+\frac6{a^3},\\
\eta(a)&\le\eta(14)=\frac{339}{1372}<\frac14
 \qquad(a\ge14).
\end{aligned}
$$

因此缩放后两个块的每个特征值都在 $[1-\eta(a),1+\eta(a)]\subset[3/4,5/4]$ 中，其逆的算子范数至多为 $(1-\eta(a))^{-1}<4/3$。这些是缩放后主矩阵的界；实际余项仍按下文预算处理。

**同一换基下的目标与实际误差。** 记 $b=\widetilde\beta_{s_+,0}$，并保留完整首阶矩

$$
p_0=e^{ia/2}b,\qquad
p_1=e^{ia/2}\left(\frac{\widetilde\beta_{s_+,1}}L-\frac b2\right).
$$

乘子满足 $v(\overline s)=\overline{v(s)}$，目标有理函数 $F$ 也有此性质，所以 $\widetilde\beta_{s_-,k}=\overline{\widetilde\beta_{s_+,k}}$。由于内积第一变量共轭线性，正弦坐标的目标主项带负号，两个实目标列向量恰为

$$
q_{\mathrm e}=
 \begin{pmatrix}\operatorname{Re}p_0\\-\operatorname{Im}p_1\end{pmatrix},
\qquad
q_{\mathrm o}=
 \begin{pmatrix}-\operatorname{Im}p_0\\\operatorname{Re}p_1\end{pmatrix}.
$$

例如 $\sqrt L\langle S_k,g\rangle$ 的主项是 $i(p_k-\overline p_k)/2=-\operatorname{Im}p_k$。这一步使用目标主项的共轭关系，无须假定实际余项具有区间反射对称性。令

$$
\begin{aligned}
z_{\mathrm e}&=P_{\mathrm e}^{-1}q_{\mathrm e},&
z_{\mathrm o}&=P_{\mathrm o}^{-1}q_{\mathrm o},\\
M&=q_{\mathrm e}^{\mathsf T}P_{\mathrm e}^{-1}q_{\mathrm e}
  +q_{\mathrm o}^{\mathsf T}P_{\mathrm o}^{-1}q_{\mathrm o}>0.
\end{aligned}
$$

这里 $b\ne0$，故 $q_{\mathrm e},q_{\mathrm o}$ 不会同时为零；两个逆矩阵只需公式
$\begin{pmatrix}u&v\\v&w\end{pmatrix}^{-1}
=(uw-v^2)^{-1}\begin{pmatrix}w&-v\\-v&u\end{pmatrix}$。
将实系数 $z=(z_{\mathrm e},z_{\mathrm o})$ 用于实际向量 $(C_0,S_1,S_0,C_1)$，得到见证 $W$，并记 $q=(q_{\mathrm e},q_{\mathrm o})$。把上述换基代回，以所得原坐标系数写成 $W=\sum_{\sigma=\pm}\sum_{k=0}^1w_{\sigma,k}X_{\sigma,k}$，然后直接用原坐标的预算

$$
\begin{aligned}
E&=\sum_{\sigma,k,\tau,l}|w_{\sigma,k}|\,|w_{\tau,l}|\,
       \widetilde Q_{(s_\sigma,k),(s_\tau,l)}(L),\\
T&=\sum_{\sigma,k}|w_{\sigma,k}|\,
       \frac{\widetilde B_{(s_\sigma,k)}(L)}{L^k}.
\end{aligned}
$$

于是 $|\|W\|^2-M|\le E$ 且 $|\sqrt L\langle W,g\rangle-M|\le T$：主项等式分别是 $z^{\mathsf T}Pz=M$ 与 $z^{\mathsf T}q=M$，余项用三角不等式控制。每个实际向量仍属于 $V_L^\perp$，所以同一 Cauchy–Schwarz 论证给出

$$
L\operatorname{dist}(g,V_L)^2
 \ge\frac{\max\{M-T,0\}^2}{M+E}.
$$

对精确主项模型与任意非零复列向量 $h$，正定内积中的 Cauchy–Schwarz 给出
$|h^*q|^2/(h^*Ph)\le q^*P^{-1}q=M$，等号由 $h=P^{-1}q$ 达到。这只是**主项模型**的最优性；实际 Gram 矩阵的奇偶交叉块未必为零，所有这类误差及尾部矩 $65$ 已保留在 $E$，截断误差保留在 $T$。

缩放谱界还能给出不依赖乘子相位的主质量包络。因为 $P_{\mathrm e}^{-1}=RA_{\mathrm e}^{-1}R$，奇块也有同一恒等式，逆矩阵的谱界给出

$$
\frac{N}{1+\eta(a)}\le M\le\frac{N}{1-\eta(a)},\qquad
N=\|Rq_{\mathrm e}\|^2+\|Rq_{\mathrm o}\|^2
 =2|p_0|^2+24|p_1|^2\quad(a\ge14).
$$

取 $\gamma\ge14$、$L\ge1$。记 $D=1/4+\gamma^2$，并使用下文 digamma 推导的 $A_\pm(\gamma)$ 与 $0<A_-\le A(\gamma)\le A_+$。由 $|b|^2=1/D$ 和 $p_1=p_0(-1/2-(A(\gamma)+i\gamma/D)/L)$，相位在 $N$ 中完全消去。于是

$$
\begin{aligned}
N_\pm&=\frac1D\left(8+\frac{24A_\pm(\gamma)}L
             +\frac{24(A_\pm(\gamma)^2+\gamma^2/D^2)}{L^2}\right),\\
M_-&:=\frac{N_-}{1+\eta(\gamma L)}\le M
 \le\frac{N_+}{1-\eta(\gamma L)}=:M_+.
\end{aligned}
$$

这里用到 $A\mapsto8+24A/L+24(A^2+\gamma^2/D^2)/L^2$ 在 $A\ge0$ 上递增。特别地，$M_-\ge4N_-/5>0$。保持同一实际见证的 $E,T$，还可在完整证书中使用此下界：对固定非负 $E,T$，函数 $x\mapsto\max\{x-T,0\}^2/(x+E)$ 在 $x>0$ 上单调不减（$x>T$ 时导数为 $(x-T)(x+T+2E)/(x+E)^2$）。所以

$$
L\operatorname{dist}(g,V_L)^2
 \ge\frac{\max\{M_--T,0\}^2}{M_-+E}.
$$

**从谱稳定性到不依赖相位的距离证书（手工推导）。** 主质量的包络还可控制同一实际见证的全部系数，从而消去 $E,T$ 中对乘子相位的需求。继续假设 $\gamma\ge14$、$L\ge1$，且共轭两点确为重数至少为 $2$ 的零点，保留上述消去关系。将实系数写为 $z=(z_{\mathrm e,0},z_{\mathrm e,1},z_{\mathrm o,0},z_{\mathrm o,1})$，还原换基即得

$$
\begin{aligned}
w_{+,0}&=\frac{e^{-ia/2}}2
 \left(z_{\mathrm e,0}-iz_{\mathrm o,0}
       -\frac{z_{\mathrm o,1}-iz_{\mathrm e,1}}2\right),\\
w_{+,1}&=\frac{e^{-ia/2}}2
       (z_{\mathrm o,1}-iz_{\mathrm e,1}),\qquad
w_{-,k}=\overline{w_{+,k}}.
\end{aligned}
$$

令 $r_0=(z_{\mathrm e,0},z_{\mathrm o,0})$、$r_1=(z_{\mathrm o,1},z_{\mathrm e,1})$，并置 $\mathcal R=R\oplus R$、$h=\mathcal R^{-1}z$。以下范数均为欧氏范数；三角不等式和二维 Cauchy–Schwarz 给出

$$
\begin{aligned}
\sum_{\sigma,k}|w_{\sigma,k}|
 &=\|r_0-r_1/2\|+\|r_1\|\\
 &\le\|r_0\|+\tfrac32\|r_1\|\\
 &\le\sqrt{56}
       \sqrt{\|r_0\|^2/2+\|r_1\|^2/24}
 =\sqrt{56}\,\|h\|.
\end{aligned}
$$

最后一个不等式使用 $2+(3/2)^2\,24=56$。由 $P^{-1}=\mathcal R(A_{\mathrm e}^{-1}\oplus A_{\mathrm o}^{-1})\mathcal R$，有 $h=(A_{\mathrm e}^{-1}\oplus A_{\mathrm o}^{-1})\mathcal Rq$，故谱界与 $N\le N_+$ 给出

$$
\sum_{\sigma,k}|w_{\sigma,k}|
 \le\frac{\sqrt{56N}}{1-\eta(a)}
 \le C_w:=\frac{\sqrt{56N_+}}{1-\eta(a)}.
$$

这不要求实际余项共轭对称。为得到仅用标量余项常数的预算，取 $C_*\ge\max_{\sigma,k}\widetilde C_{s_\sigma,k}$、$D_*\ge\max_{\sigma,k}\widetilde D_{s_\sigma,k}$，其中 $\sigma=\pm$、$k=0,1$。前两阶核包络在共轭高度给出相同常数，所以可显式选择 $C_*=84\max\{1,d^{-1}+\nu\}$、$D_*=\max\{d_0^{\mathrm V},d_1^{\mathrm V}+\nu d_0^{\mathrm V}\}$，这里 $d=\sqrt{\gamma^2+25/4}$。沿用上文 $C_0=8\pi^2/9$，定义

$$
\begin{aligned}
Q_*&=\frac{8C_*+C_*^2+65D_*^2}{L},\\
B_*&=C_0\left[
 \left(\frac25+\frac4{25L}\right)e^{-5L/2}
 +\frac{C_*}{3}e^{-3L}\right].
\end{aligned}
$$

因为 $\widetilde A_{s,0}=2$、$\widetilde A_{s,1}=4$ 且 $L\ge1$，每个 $\widetilde Q_{ab}\le Q_*$。同样，$I_0=(2/5)e^{-5L/2}$、$I_1/L=(2/5+4/(25L))e^{-5L/2}$，所以每个 $\widetilde B_{(s,k)}/L^k\le B_*$。于是同一见证的实际预算满足

$$
\begin{aligned}
E&\le E_*:=C_w^2Q_*,\qquad T\le T_*:=C_wB_*,\\
L\operatorname{dist}(g,V_L)^2
 &\ge\frac{\max\{M_--T_*,0\}^2}{M_-+E_*}.
\end{aligned}
$$

最后一步先放大 $E,T$，再使用已证的主质量单调性。代入上述显式 $C_*,D_*$，右侧只依赖 $\gamma,L$，可通过平方根、对数与指数的区间包络求值，不需要 $v$ 的相位或未指定的存在性常数。尾部矩 $65$、实际奇偶交叉误差及截断余项均已计入；若 $T_*\ge M_-$，证书只给出零下界。

**二次余项与保留一半代价的显式尺度（手工推导）。** 极限代价还可以转成有限尺度的充分条件。继续假设 $\gamma\ge14$、$L\ge1$，$s_\pm$ 是重数至少为 $2$ 的实际零点，并保留实际消去关系。使用上文核公式给出的 $C_*,D_*$：它们满足更强的小区间包络 $|\widetilde R_{s_\sigma,k}(t)|\le C_*t^2$（$0<t\le1$、$k=0,1$），并保留 $D_*$ 的全尾部界。定义

$$
\begin{aligned}
H&=\frac{4C_*+C_*^2}{5}+65D_*^2,\qquad Q_2(L)=\frac HL,\\
B_2(L)&=C_0\left[
 \left(\frac25+\frac4{25L}\right)e^{-5L/2}
 +\frac{C_*}{5}e^{-5L}\right].
\end{aligned}
$$

此前统一预算中的 $Q_*,B_*$ 可分别换成 $Q_2,B_2$。确实，主项与余项的交叉积分受 $C_*\int_0^1t^{3/2}(\log(1/t))^kdt=C_*k!(2/5)^{k+1}\le2C_*/5$ 控制，余项乘积的积分至多为 $C_*^2\int_0^1t^4dt=C_*^2/5$。归一化分母为 $L^{k+l+1}\ge L$，整个外段仍贡献 $65D_*^2/L$。目标截断中的余项则受 $C_0C_*\int_0^\lambda t^4dt=C_0C_*e^{-5L}/5$ 控制；主项仍使用 $I_0,I_1/L$。因此没有删除尾部或奇偶交叉误差。

为给出简洁的尺度条件，可使用固定端点方向，避免最优方向的系数放大。令 $b_+=b$、$b_-=\overline b$，取实际见证

$$
W_0=\sum_{\sigma=\pm}b_\sigma(4X_{\sigma,0}-6X_{\sigma,1}),
\qquad \sum_{\sigma,k}|w^{(0)}_{\sigma,k}|=\frac{20}{\sqrt D}.
$$

把目标列中 $p_1$ 暂换成 $-p_0/2$ 得 $q^{(0)}$，则这个见证的奇偶系数为 $z^{(0)}=\mathcal R^2q^{(0)}$，且 $\|\mathcal Rq^{(0)}\|^2=8/D$。谱界遂将其格拉姆主项夹在 $8(1\pm\eta(a))/D$ 之间。实际目标仍保留完整首阶矩：$\widetilde\beta_{s_+,1}=-b(A+i\gamma/D)$，所以主配对的实部恰为 $(8+12A/L)/D\ge8/D$。用同一见证的系数和控制全部误差，得到

$$
\begin{aligned}
\|W_0\|^2&\le\frac{8(1+\eta(a))+400H/L}{D},\\
\sqrt L\operatorname{Re}\langle W_0,g\rangle
 &\ge\frac{8+12A/L}{D}-\frac{20B_2(L)}{\sqrt D},\\
L\operatorname{dist}(g,V_L)^2
 &\ge\frac{\max\{8-20\sqrt D\,B_2(L),0\}^2}
 {D\bigl(8(1+\eta(a))+400H/L\bigr)}.
\end{aligned}
$$

最后一式使用 $W_0\in V_L^\perp$、Cauchy–Schwarz 与 $A>0$，并不声称这个方向在有限尺度上最优。置

$$
\begin{aligned}
B_0&=C_0\left(\frac{14}{25}+\frac{C_*}{5}\right),\\
L_{1/2}(\gamma)&=\max\left\{1,\ 100H,
 \frac25\log\bigl(40B_0\sqrt D\bigr)\right\}.
\end{aligned}
$$

因为 $B_2(L)\le B_0e^{-5L/2}$，每个 $L\ge L_{1/2}(\gamma)$ 均满足 $400H/L\le4$、$20\sqrt D\,B_2(L)\le1/2$，且 $\eta(\gamma L)<1/4$。因此

$$
L\operatorname{dist}(g,V_L)^2
 \ge\frac{(15/2)^2}{14D}
 =\frac{225}{56D}>\frac4D
 =\frac12\,\frac8D.
$$

这是随高度包络变化的保守充分阈值，不是最小尺度；$L$ 是对数截断尺度，$\lambda=e^{-L}$。代入核公式给出的二次余项与尾部常数，便得到仅依赖高度的阈值。它把共轭双零点的平方重数障碍变成一个有限尺度下界，仍未提供与之矛盾的算术逼近率上界。

固定 $\gamma$ 而 $L\to\infty$ 时，$c,d,e\to0$，$p_1+p_0/2=O(L^{-1})$，故 $M\to8/D$；在上述高度范围内 $M_\pm$ 也趋于同一值，恢复两个双零点的平方重数代价。固定的余项常数给出 $E_*=O(L^{-1})$、$T_*=O(e^{-5L/2})$，故完整下界同样趋于 $8/D$；固定端点见证给出的下界也趋于这一极限。$a\ge14$ 的稳定界不覆盖频率合流：$a\to0$ 时两个块均趋于奇异。零点单重性仍是开放问题。

**首阶目标矩的符号与高度（手工推导）。** 对重数至少为 $2$ 的零点，使用前两个射流构造的端点评价见证，其系数为 $(4,-6)$。首阶目标矩若有确定符号，就能在配对中直接使用，避免把它的全部模长列为损失。令 $s=1/2+i\gamma$、$|\gamma|\ge14$，并记

$$
\begin{aligned}
D&=|s|^2=1/4+\gamma^2,\qquad \psi(z)=\Gamma'(z)/\Gamma(z),\\
A_0(\gamma)&=\log\frac{\sqrt D}{2\pi}+\frac1D,\qquad
A_\pm(\gamma)=A_0(\gamma)\pm\frac1{\gamma^2}.
\end{aligned}
$$

直接对乘子求对数导数，并利用两个 Gamma 参数互为共轭，得到实数恒等式

$$
\frac{v'(s)}{v(s)}
 =\frac3D-\log\pi+\operatorname{Re}\psi(s/2).
$$

这里使用解析延拓的 $v$，无需在零点处对两个为零的 zeta 值作商。digamma 的经典级数给出 $\psi(z)=\lim_{n\to\infty}(\log n-\sum_{j=0}^{n-1}(z+j)^{-1})$，见 NIST *Digital Library of Mathematical Functions*，式 [5.7.6](https://dlmf.nist.gov/5.7.E6)。下面给出所需的显式余项，而不把渐近符号当作数值界。对 $\operatorname{Re}z>0$，在每个单位区间上对 $f(x)=(z+x)^{-1}$ 两次分部积分，梯形公式的误差为 $\int_j^{j+1}\{x\}(1-\{x\})(z+x)^{-3}dx$，其中 $\{x\}$ 是小数部分。将区间相加，再用上述级数取极限，得到主支对数下的恒等式

$$
\psi(z)=\log z-\frac1{2z}+R(z),\qquad
R(z)=-\int_0^\infty\frac{\{x\}(1-\{x\})}{(z+x)^3}\,dx.
$$

若 $z=a+ib$、$a>0$、$b\ne0$，则 $0\le\{x\}(1-\{x\})\le1/4$，故

$$
|R(z)|\le\frac14\int_0^\infty
 \frac{dx}{((a+x)^2+b^2)^{3/2}}
 =\frac1{4b^2}\left(1-\frac a{\sqrt{a^2+b^2}}\right).
$$

代入 $z=s/2$，余项的模不超过 $\gamma^{-2}$。因此首阶目标矩可精确写成

$$
\begin{aligned}
A(\gamma)&=\operatorname{Re}\psi(s/2)-\log\pi+\frac3{2D},\\
|A(\gamma)-A_0(\gamma)|&\le\gamma^{-2},\\
\frac{\widetilde\beta_{s,1}}{\widetilde b_s}
 &=-A(\gamma)-i\frac\gamma D.
\end{aligned}
$$

最后一式也可由 $-F'/F-v'/v$ 直接核对。由于 $2\pi<7$、$\log2>1/2$，在所列高度范围有 $A_-(\gamma)>1/2-1/196>0$。这既确定符号，也给出完整模长包围：

$$
\frac{\sqrt{A_-(\gamma)^2+\gamma^2/D^2}}{\sqrt D}
 \le|\widetilde\beta_{s,1}|
 \le\frac{\sqrt{A_+(\gamma)^2+\gamma^2/D^2}}{\sqrt D}.
$$

其大小随高度为 $\log|\gamma|/|\gamma|$ 的量级；首阶矩自身并非只含截断的指数小量。

现在**假设 $s$ 确为重数至少为 $2$ 的零点**，并保留上文实际逼近空间的消去假设。只取该零点的前两个归一化射流，置 $b=\widetilde b_s$、$W=b(4\widetilde X_{s,0}-6\widetilde X_{s,1})$。简记 $B_k=\widetilde B_{(s,k)}(L)$、$Q_{kl}=\widetilde Q_{(s,k),(s,l)}(L)$。由同一完整半直线误差预算，定义

$$
\begin{aligned}
K&=\frac4D,\qquad
E_2=\frac{16Q_{00}+48Q_{01}+36Q_{11}}D,\\
T_{\mathrm{cut}}&=\frac{4B_0+6B_1/L}{\sqrt D}.
\end{aligned}
$$

内积第一槽的共轭线性给出

$$
\begin{aligned}
\|W\|^2&\le K+E_2,\\
\left|\sqrt L\,\langle W,g\rangle
 -\frac1D\left(4+\frac{6A(\gamma)}L
                    +i\frac{6\gamma}{LD}\right)\right|
 &\le T_{\mathrm{cut}}.
\end{aligned}
$$

于是取配对的实部，再用正交性与柯西—施瓦茨不等式，即得强化的有限尺度证书

$$
L\,\operatorname{dist}(g,V_L)^2
 \ge\frac{\max\{K+6A_-(\gamma)/(LD)-T_{\mathrm{cut}},0\}^2}{K+E_2}.
$$

首阶修正对这个见证的分子有正贡献；若先取各目标矩的模再作三角估计，就会把它当成损失。其余误差仍全部保留：$Q_{kl}$ 包含尾矩 $65$，$B_k$ 包含截断余项，二者仍依赖实际射流的高度常数。这个带符号的估计不提供算术逼近率上界，也不排除重零点；它改进的是给定消去假设下的下界。

**混合射流深度：有限 Li 基线与导数增量（手工推导）。** 距离下界不能直接相加；所有射流必须消去同一个逼近空间。取有限非空的不同正高度 $\gamma_j\ge14$，要求每个 $1/2\pm i\gamma_j$ 均为实际零点，以 $r$ 标记全部带符号高度。选择在共轭下不变、且不超过实际重数的深度 $n_r\in\{1,2\}$。令 $\Delta=\min_{r\ne s}|\gamma_r-\gamma_s|>0$、$D_r=1/4+\gamma_r^2$、$b_r=\widetilde b_{1/2+i\gamma_r}$、$L\ge1$，并对每个用到的射流保留 $\widetilde X_{r,k}\in V_L^\perp$。定义

$$
\begin{aligned}
p_r(x)&=1\quad(n_r=1),\qquad p_r(x)=4-6x\quad(n_r=2),\\
W&=\sum_{n_r=1}b_r\widetilde X_{r,0}
 +\sum_{n_r=2}b_r(4\widetilde X_{r,0}-6\widetilde X_{r,1}),\\
K&=\sum_r\frac{n_r^2}{D_r}=\mathcal B+\mathcal P,\qquad
\mathcal B=\sum_r\frac{n_r}{D_r},\quad
\mathcal P=2\sum_{n_r=2}\frac1{D_r}.
\end{aligned}
$$

在临界线定位已知时，使用[姊妹卷的 Burnol–Li 恒等式](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/appendix-m.md#rem-appm-burnol-li-multiplicity-penalty)。若每个所选零点的 $n_r$ 均等于实际重数，则 $\mathcal B$ 正是该有限族对 Li 质量 $2\lambda_1=\sum_\rho m_\rho/|\rho|^2$ 的贡献，$\mathcal P$ 是其平方重数减线性重数的惩罚。否则二者只是截断射流量，不能把 $\mathcal B$ 换成完整的有限 Li 贡献。所有求和均计入两个共轭零点。

先用经典的分离节点 Hilbert 不等式得到不依赖零点个数的上界（Montgomery–Vaughan，*Hilbert's Inequality*，1974，[10.1112/jlms/s2-8.1.73](https://doi.org/10.1112/jlms/s2-8.1.73)）；以下给出所需有限矩阵证明。对有限实节点 $\Omega_r$，设其最小间距至少为 $\delta>0$。定义实矩阵 $A_{rs}=1/(\Omega_r-\Omega_s)$、$B_{rs}=A_{rs}^2$（均取零对角线），以及 $a_r=\sum_sA_{rs}$、$h_r=\sum_sB_{rs}$、$R=\operatorname{diag}(a_r)$、$S=\operatorname{diag}(h_r)$。三节点部分分式给出非对角项 $(A^2)_{rs}=(a_r-a_s)/(\Omega_r-\Omega_s)-2/(\Omega_r-\Omega_s)^2$，对角项为 $-h_r$，故

$$
A^2=RA-AR-S-2B.
$$

由于 $A^*=-A$，其正交特征基上的特征值为 $i\tau$、$\tau\in\mathbb R$。在对应特征向量 $v$ 上，交换子的二次型为零，故 $\tau^2\|v\|^2=v^*Sv+2v^*Bv\le3\sum_rh_r|v_r|^2$，这里用到 $2|v_rv_s|\le|v_r|^2+|v_s|^2$。节点排序后，每侧第 $n$ 个邻点至少相距 $n\delta$，因此 $h_r\le2\delta^{-2}\sum_{n\ge1}n^{-2}=\pi^2/(3\delta^2)$。谱定理给出 $\|A\|\le\pi/\delta$，包括双线性界 $|u^*Av|\le(\pi/\delta)\|u\|\|v\|$。

取 $\Omega_r=L\gamma_r$、$d(x)=(b_rp_r(x))_r$，并令 $\alpha,\beta\ge0$ 满足 $\alpha^2=\sum_{n_r=1}|b_r|^2$、$\beta^2=\sum_{n_r=2}|b_r|^2$，故 $K=\alpha^2+4\beta^2$。对每个非对角振荡项分部积分一次。相位共轭保持矩阵范数，因此两个端点的代价为 $\|d(0)\|^2+\|d(1)\|^2=2\alpha^2+20\beta^2$；求导后的轮廓代价至多为 $2\int_0^1\|d\|\|d'\|\le12\alpha\beta+20\beta^2$，因为 $\|d\|\le\alpha+|4-6x|\beta$、$\|d'\|=6\beta$，且 $\int_0^1|4-6x|dx=5/3$。因此

$$
\begin{aligned}
\left|\int_0^1\left|\sum_rb_rp_r(x)e^{iL\gamma_rx}\right|^2dx-K\right|
 &\le\frac\pi{L\Delta}(2\alpha^2+12\alpha\beta+40\beta^2)\\
 &\le\frac{11\pi}{L\Delta}K,
\end{aligned}
$$

最后一步的差为 $(3\alpha-2\beta)^2\ge0$。记 $\chi=11$；若所有深度均为 $1$ 或均为 $2$，上述估计分别允许取 $\chi=2$ 或 $\chi=10$。后者恢复共轭双零点族的结论而不弱化常数。带符号的差核避免了对逆间距取绝对行和所引入的维数损失。

实际余项仍覆盖整个零点族与完整半直线。令 $C_r=C_*(|\gamma_r|)$、$D_r^{\mathrm{tail}}=D_*(|\gamma_r|)$ 为前述显式核包络，并在 $n_r=1$ 时取 $\ell_r=1$、$n_r=2$ 时取 $\ell_r=10$。于是节点 $r$ 的系数模长和为 $\ell_r|b_r|$。定义

$$
\begin{aligned}
S_0&=\sum_r\ell_rD_r^{-1/2},\quad S_C=\sum_r\ell_rC_rD_r^{-1/2},\quad
S_D=\sum_r\ell_rD_r^{\mathrm{tail}}D_r^{-1/2},\\
\mathcal E&=\frac{4S_0S_C+S_C^2}{5}+65S_D^2,\qquad
\mathcal T=C_0\left(\frac{14S_0}{25}+\frac{S_C}{5}\right).
\end{aligned}
$$

对每个用到的 $k,l\in\{0,1\}$，两个主项—余项积分分别至多为 $2C_s/5$、$2C_r/5$，余项乘积至多为 $C_rC_s/5$，完整尾部至多为 $65D_r^{\mathrm{tail}}D_s^{\mathrm{tail}}$；归一化分母至少为 $L$。按实际系数加权即得格拉姆误差 $\mathcal E/L$。逐坐标目标截断误差至多为 $C_0[(2/5+4/(25L))e^{-5L/2}+C_re^{-5L}/5]$，总误差至多为 $\mathcal T e^{-5L/2}$。目标主配对的实部为 $K+(6/L)\sum_{n_r=2}A(\gamma_r)/D_r\ge K$。因此共同消去关系与 Cauchy–Schwarz 给出

$$
\begin{aligned}
\|W\|^2&\le K\left(1+\frac{\chi\pi}{L\Delta}\right)+\frac{\mathcal E}{L},\qquad
\sqrt L\operatorname{Re}\langle W,g\rangle\ge K-\mathcal T e^{-5L/2},\\
L\operatorname{dist}(g,V_L)^2&\ge
\frac{\max\{K-\mathcal T e^{-5L/2},0\}^2}
 {K(1+\chi\pi/(L\Delta))+\mathcal E/L}\\
&\ge\mathcal B+\mathcal P-
 \frac{\chi\pi K/\Delta+\mathcal E}{L}-2\mathcal T e^{-5L/2}.
\end{aligned}
$$

最后一步使用 $e,t\ge0$ 时的 $\max\{K-t,0\}^2/(K+e)\ge K-e-2t$：若 $t\le K$，两侧之差为 $(e+t)^2/(K+e)$；若 $t>K$，右侧为负。这用加性误差保留有限基线，避免损失其固定比例。若 $\mathcal P>0$，保留至少一半导数增量的显式充分尺度为

$$
L\ge\max\left\{1,\frac{4(\chi\pi K/\Delta+\mathcal E)}{\mathcal P},
 \frac25\log\frac{8\mathcal T}{\mathcal P}\right\}
\quad\Longrightarrow\quad
L\operatorname{dist}(g,V_L)^2\ge\mathcal B+\frac{\mathcal P}{2}.
$$

此时两项损失分别至多为 $\mathcal P/4$。若 $\mathcal P=0$，保留加性下界，不除以 $\mathcal P$。对固定有限族，完整证书趋于 $K$。只有相对交叉频率常数不依赖节点个数；$\mathcal E,\mathcal T$ 仍保留整个族的高度包络。深度等于实际重数时，遗漏的 Li 质量为 $2\lambda_1-\mathcal B\ge0$。[配套卷的尾项比较](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/appendix-m.md#rem-appm-li-tail-surplus)在明示的全高度计数包络下控制高零点尾项，并将遗漏的低零点或重数亏额另行保留。与本证书冲突的同一距离算术上界仍未给出，故尚未排除实际重零点。

**算术输入的身份。** Burnol 的原文还给出实际消去关系与目标相关极限。在其应用中，变换后的目标为 $g(t)=(1+\log t)\mathbf1_{(0,1]}(t)$，临界线上的目标相关量满足 $|b_\rho|=|\rho-1|/|\rho|^2=1/|\rho|$，故每个重数为 $m_\rho$ 的块贡献 $m_\rho^2/|\rho|^2$。实际消去关系、正则化、原文全空间估计及逼近空间的对应，均保留为文献解析输入；上面的有限尺度积分推导补齐 $E,T$，没有把这些输入变成 Lean 定理。在临界线定位已知时，由固定有限零点集出发，再取有限集下界的上确界，才得到全体零点的非负和；无须预先假定平方重数和收敛。

因此迹留数中的线性重数和逼近障碍中的平方重数测量不同对象。这里没有证明达到相应下界的算术逼近率，也没有解决 [@prob-ch15-post-grh-simplicity]。有限有理恒等式、带明示假设的希尔伯特空间推导及 Burnol 的文献定理，各自保留其证据身份。
:::

## B.3 交互三维实验室与全书视觉媒体索引 {#sec-om-appb-media-map}

六卷正文与**交互三维实验室**、**定制语义静态图（序曲与第 1–24 章每章一幅）**以及**双语六卷概览演示文稿 `overview`** 相配；续编各章以正文、算例、表格与每章一幅静态图展开，没有配套的交互实验室。下面第一张表总览各座交互实验室与演示文稿的职责分工，第二张表逐章索引这些静态图及其配套交互实验室：

| 媒体代号与目录标识 | 类型 | 核心主题与实验卡覆盖 | 对应章节入口 |
| :--- | :--- | :--- | :--- |
| **`OMEGA//SPIN`**（`ternion-cayley-lab`） | 三维交互实验室 | 齐次射影闭环 $\mathbb{QP}^1$ 与对径锚点、规范整三元数载体、$720^\circ$ 有号旋量双覆叠与无原点流群、三维有理凯莱旋转 | [第 2 章](ch02-homogeneous-projective-line.md)、[第 3 章](ch03-canonical-ternion-manifold.md)、[第 4 章](ch04-heaps-and-lie-triple-curvature.md)、[第 5 章](ch05-rational-cayley-rotations.md) |
| **`OMEGA//LAB`**（`omega-math-workbench`） | 三维交互实验室 | 巴格曼—格拉姆三角（`bargmann-gram-triad`）、二阶射流贴圆（`jet2-osculating-sphere`）、无 $\pi$ 哈尔积分与自旋壳（`pi-free-haar-peter-weyl`）、模方 $5$ 赫克谱与 $\Omega$-FRACTRAN 门（`hecke-p5-and-omega-fractran`） | [第 6 章](ch06-bargmann-gram-spherical-trigonometry.md)、[第 7 章](ch07-second-order-jet-calculus.md)、[第 11 章](ch11-pi-free-haar-integration.md)、[第 15 章](ch15-rational-hecke-ramanujan-spectrum.md)、[第 18 章](ch18-zero-axiom-kernel-and-shadow-bridge.md) |
| **`OMEGA//JET`**（`dfinite-algebraic-schur-lab`） | 三维交互实验室 | D-有限射流凯莱统一与马青包络、粗单纯形锥同伦上边缘、彼得—魏尔偶次切比雪夫自旋壳、零公理二次扩张与有理舒尔补 | [第 8 章](ch08-dfinite-jets-and-cayley-unification.md)、[第 9 章](ch09-telescoping-stokes-and-arc-manifold.md)、[第 10 章](ch10-peter-weyl-rational-spin-shells.md)、[第 12 章](ch12-algebraic-extensions-and-schur-positivity.md) |
| **`OMEGA//ARC`**（`adelic-arithmetic-observer-lab`） | 三维交互实验室 | 欧几里得素数逃逸与有限连分数、阿代尔乘积归元与赫维茨自由群 $F_3$、标量 FRACTRAN 停机轨迹与 `Mat2` 凯莱—哈密顿、观察者静止画布记忆切分 | [第 13 章](ch13-computable-arithmetic-horizon.md)、[第 14 章](ch14-adelic-closure-and-hurwitz-primes.md)、[第 16 章](ch16-omega-fractran-and-nonabelian-stack.md)、[第 17 章](ch17-observer-universe-and-single-gradient.md) |
| **`overview`**（`slides/overview`） | 双语演示文稿（`zh` / `en`） | 六卷全景汇报：三笔隐账、六卷有理骨架、零公理内核审计与单向阴影桥、认识论边界与阅读路线 | [终章](coda.md) |

| 序曲／章节 | 定制静态图核心图景（每章一幅） | 配套交互实验室／演示 |
| :--- | :--- | :--- |
| [序曲](README.md) | 六卷全景路线图：从裸 CIC 与 $\mathrm{AXIOM}\text{-}\Omega$ 至空内核审计与单向实数阴影 | `overview` 演示文稿 |
| [第 1 章](ch01-axiom-omega-and-cic.md) | 裸 CIC 内核防火墙、三类经典公理隔离与可计算类型类 `OmegaSpace` 架构 | `overview` 演示文稿 |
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
| [第 19 章](ch19-closed-4096-and-throat42-coinduction.md) | 一枚 12 位字（$2^{12}=4096$ 个取值）与一条喉口流（`MODEL`）各自接到续编后五章的哪几章 | — |
| [第 20 章](ch20-idempotent-projections-and-boolean-kernel.md) | 单轴十六个仿射映射 $x\mapsto(a\odot_4 x)\oplus b$ 的箭头图，其中恰有五个做两遍等于做一遍 | — |
| [第 21 章](ch21-crt-2730-and-limb-streams.md) | $777+2026$ 拆进模 $2,3,5,7,13$ 五条通道分别相加，再拼回 $73 \pmod{2730}$ | — |
| [第 22 章](ch22-pell-interval-streams.md) | 佩尔区间 $I_0$ 到 $I_3$ 逐层放大的嵌套，每一层都夹住 $\sqrt2$ | — |
| [第 23 章](ch23-rational-circle-and-octahedral-cochains.md) | 摊平的八面体上两条 1-上链的逐面旋度：梯度 $2313$ 处处为 0，$2113$ 在两个面上为 1 | — |
| [第 24 章](ch24-divided-power-jets.md) | 四次多项式在 $2+\eta$ 处的三个分量 $21,25,21$，第三分量是二阶导数 $42$ 的一半 | — |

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
