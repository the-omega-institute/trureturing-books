# 30.6 信息不可生成四禁戒、极小圆弧体临界唯一性、素旋子完备生成与四类缺弧拓扑缺口 {#sec-ch30-information-generability-and-missing-arc-gaps}

> *“什么信息不能被生成，为什么是极小圆弧体?只要有极小圆弧体, 就可以组合出任意信息, 但是如果极小圆弧有缺失, 则总会造成信息缺口”*

在[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)与[§30.5](ch30-s05-minimal-arc-rational-path-integral-and-volume-clock-duality.md)中，我们看见双圆弧闭合回路 `0 ⇉ 1/2 ⇉ 1` 如何雕刻出无折角的**原初极小圆弧时空体 $\mathcal{B}_\Omega$**，并在其内部以零超越数有理路径积分贯通空间体积—时间流速反比互生律、球面月牙几何相位与观察者选择切割。现在，我们将透镜从单枚腔体的因果动力学推进到全宇宙**信息可构造性（information generability）**的终极边界，正面回答题记四连问：**究竟什么“信息”在本体与算术上永远不能被生成？为什么偏偏是三维极小圆弧体 $\mathcal{B}_\Omega$——既非更低维的点线圆盘，亦非更高阶的超体——充当不可再约的生成原胞？只要握有完备的极小圆弧体，如何零超越数地拼出任意可容许信息？删去指定的圆弧后，哪些状态仍能精确构造，哪些只能逼近，在哪些配置中连逼近也做不到？**

顺着[§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md)的三维概念场封顶原理、[§38.14](ch38-s14-omega-fractran-observer-rational-isa.md)的三维非阿贝尔 $\Omega$-FRACTRAN 素旋子语言与[§39.8](ch39-s38-omega-math-recompilation-and-self-referential-atlas-closure.md)的 `OmegaMath` 有理读数、有限射流及十二晶核 `Atlas DAG` 自指模型，这四道追问严丝合缝地收束为一套可计算、可证伪的几何完备性理论。

为严守四层认识论契约，本节以 `trureturing.lock.json` 所钉的 `trureturing@dev` 提交为准，提前划清证据层级：将四道信息不可生成禁戒墙、极小圆弧体 $\mathcal{B}_\Omega$ 的六阶维度临界唯一性、球面乐高完备生成及四类缺弧拓扑缺口分类标定为 **`MODEL`（模型诠释）**（[@def-ch30-generability-and-missing-arc-gap-taxonomy]）；九条传递公理闭包严格为空集（`axioms = []`，佩蓝色 **`LEAN ✓ · 无公理`** 徽章）的纯 `OmegaMath` 定理归入 [@thm-ch30-generability-omega-axiom-free-anchors]，十一条覆盖格拉姆非负与算子平方根实现、齐雷尔松紧界、三元流群左右吸收、洛维尔对角逃逸与观测拓扑分离亏损、测地倍增归零、四元数 FRACTRAN 词序分离、$p = 5$ 赫克—拉马努金正裕度及带符号素数账本双射的通用冻结定理归入 [@thm-ch30-generability-noncloning-lawvere-prime-anchors] 并配行内 [`euclid_prime_escape`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.euclid_prime_escape)（绿色 **`LEAN ✓`**）；负格拉姆伪相关反例、超定边盈余多项式 $\Delta E = \frac{(N-3)(N-4)}{2}$ 以及 $24$ 态射影八面体克利福德牢笼对比 $p = 5$ 素旋子球面填充对账（[@ex-ch30-clifford-24-cage-vs-lps-p5-filling-audit]）标为 **`手工推导` / `NUM`**；勋伯格、齐雷尔松、图灵、兰道尔—贝内特、哥德尔—洛维尔、戈特斯曼—克尼尔、索洛维—基塔耶夫与卢博茨基—菲利普斯—萨纳克等经典文献单列于 [@rem-ch30-generability-gottesman-knill-solovay-kitaev-literature]（**`文献结果` / `OPEN`**），而连续统四维自旋-$2$ 引力动力学涌现、单次测量结果实现与去相对化 $\mathrm{P}$ 对 $\mathrm{NP}$ 及独立性问题严格保持 **`OPEN`**（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-ch34-single-outcome-realization]、[@prob-ch38-unrelativized-p-vs-np-and-independence]）。

---

## 30.6.1 什么信息不能被生成？四道本体不可生成禁戒墙 {#sec-ch30-6-1}

我们先将所钉提交中锚定二次扩域贝尔平方、正交三射线体积余量、步元三阶幂零、赫维茨晶核与 $p = 5$ 素旋子迹表、单纯闭环与二上链正合及 FRACTRAN 停机稳定的九条严格零公理定理（官方测量 `axioms = []` 且 `strict_omega.axioms = []`，佩蓝色 **`LEAN ✓ · 无公理`** 徽章）集中定格：

::: {.theorem #thm-ch30-generability-omega-axiom-free-anchors title="零公理二次贝尔平方恒八、正交三射线四分之一余量、步元三阶幂零、赫维茨晶核与 p = 5 素旋子赫克迹表、单纯闭环与二上链正合及 FRACTRAN 停机稳定定理组" lean="D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在 `OmegaMath` 零公理二次型与舒尔配方法、巴格曼—格拉姆几何、二阶有理射流、赫维茨与切比雪夫—赫克素旋子、单纯上边缘复形及有理自动机模块中，以下四组九项无公理命题严格成立：

1. **有理二次扩域贝尔元平方恒八与正交三射线四分之一余量**（[`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：在 `FiniteRatio` 上的二次扩域环 `QSqrt2` 等价关系 `QSqrt2.scalarRing.eqv` 下，典范贝尔元 `QSqrt2.bell` 满足 $\operatorname{square}(\mathrm{QSqrt2.bell}) \approx 8$（即 `2 * (2 * 2)`）；在 `IntRatio.Equivalent` 下，整四元数三元组 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$；

2. **形式步元三阶幂零律与赫维茨十二晶核及 $p = 5$ 素旋子六阶赫克迹表**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)、[`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces)）：在 `Jet2.Equivalent` 下，一阶步元 $\mathrm{var} = \langle 0, 1, 0\rangle$ 满足 $(\mathrm{var}\cdot\mathrm{var})\cdot\mathrm{var} \approx 0$；对每一枚 `u : Hurwitz.Core`，加倍整坐标满足 `u.doubled.normSq = 4`；对每一枚 $p = 5$ 生成元 `g : S5.Generator`，满足 `g.coordinates.normSq = 5` 与 `g.coordinates.kappa = 1/5`，且六阶递推赫克迹表 `S5.traceTable`（$a_n/5^n$，$a_0=1, a_1=-1, a_{n+2}=-6a_{n+1}-25a_n$）在 $n = 1\dots 6$ 依次锁定为 $-\frac{1}{5}, -\frac{19}{25}, +\frac{139}{125}, -\frac{359}{625}, -\frac{1321}{3125}, +\frac{16901}{15625}$；

3. **闭合顶点回路零上链归零与显式基点单纯二上链无选择公理正合判据**（[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：在满足群律 `laws : G.Laws` 的任意交换加群 `G : AddCommGroup A` 上，对任意零上链 $f : C^0(V, A)$ 与基点 $\mathrm{base} \in V$ 上的闭合链 `chain : VertexChain V base base`，恒有 `chain.sum G (d0 G f) = G.zero`；且显式给定基点 `base : V` 时，对任意二上链 $F : C^2(V, A)$ 恒有 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$；

4. **FRACTRAN 停机后任意延步幂等稳定律**（[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任意程序 `prog : Fractran.Program` 与自然数 $k, n, \mathrm{extra} \in \mathbb{N}$，若在步数 $k$ 处满足停机条件 `Fractran.Halts prog (Fractran.run prog k n)`，则恒有 `Fractran.run prog (k.add extra) n = Fractran.run prog k n`。
:::

::: proof
第 1 款与第 2 款在 `QSqrt2`、`IntRatio`、`Jet2` 及 `Hurwitz.Core`、`S5.Generator` 的有限构造子上直接经整数交叉相乘与递推展开完成核验，证实 $(2\sqrt{2})^2 \approx 8$、$\operatorname{detGram3} \approx \frac{1}{4}$、$\eta^3 \equiv 0$、加倍模方 $4$ 及模方 $5$ 六阶赫克迹。第 3 款沿有限顶点链逐站伸缩消去内部中继点得闭环零和，并以显式基点锥同伦 $e(x, y) := F(\mathrm{base}, x, y)$ 配合 $d_1 H_2 + H_3 d_2 = \mathrm{id}$ 无选择公理地导出充要正合。第 4 款由停机态无匹配分数分支对附加步数 `extra` 作结构归纳即得。完整证明由 Lean 内核检查。
:::

“任意信息皆可组合”绝不意味着无约束的虚妄胡写——恰恰相反，正是极小圆弧体 $\mathcal{B}_\Omega$ 的球面闭锁在宇宙外围筑起了**四道绝对不可逾越的本体不可生成禁戒墙**（`MODEL` + `LEAN ✓` + `NUM`）：

1. **第一道禁戒——负格拉姆伪几何与超齐雷尔松伪关联不可生成**：任何真实的物理与算术关系都必须能嵌入半正定内积几何（下文 [@thm-ch30-generability-noncloning-lawvere-prime-anchors] 的 [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg) 与 [`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability)）。对任意三支单位射线，设两两玻恩重叠为 $\kappa_{ab}, \kappa_{bc}, \kappa_{ca} \in [0, 1]$，巴格曼三元环路实部为 $B = \operatorname{Re}\langle\psi_a\mid\psi_b\rangle\langle\psi_b\mid\psi_c\rangle\langle\psi_c\mid\psi_a\rangle$，其三阶厄米格拉姆行列式恒满足 $\det\mathbf{G}_3 = 1 + 2B - (\kappa_{ab} + \kappa_{bc} + \kappa_{ca}) \ge 0$。倘若凭空捏造对称伪相关账本 $\kappa_{ab} = \kappa_{bc} = \kappa_{ca} = \frac{1}{2}$ 并配 $B = -\frac{3}{8}$（或满足单边模界的 $B = +\frac{1}{8}$），又或宣称波佩斯库—罗尔利希（PR-box）超量子关联 $\mathcal{S}_{\mathrm{CHSH}} = 4 > 2\sqrt{2}$：

   $$
   \det\mathbf{G}_3\!\left(\frac{1}{2},\frac{1}{2},\frac{1}{2};\, -\frac{3}{8}\right) \;=\; 1 - \frac{3}{4} - \frac{3}{2} \;=\; -\frac{5}{4} \;<\; 0 \quad \Bigl(B = +\frac{1}{8} \;\mapsto\; -\frac{1}{4} \;<\; 0\Bigr), \qquad \mathcal{S}_{\mathrm{CHSH}}^2 \;\le\; \bigl(\mathrm{bell}\bigr)^2 \;=\; 8 \;<\; 16,
   $$

   体积平方沦为负数且直接撞碎 [`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell) 与齐雷尔松紧界 [`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest)，根本不存在任何圆弧体能够承载它们！

2. **第二道禁戒——未闭合实无穷与不可计算实数尾数不可生成**：在有限带宽观察者宇宙内，不存在已完成装填的无穷不循环小数带。齐次射影三元载体 `ProjTernion` 将全部状态锁定于有限整数四元组，而一旦演化残差跨入自指精度底线 $\varepsilon_{\mathrm{self}} = 1/M_\Omega \in \mathbb{Q}_{>0}$，零公理定理 [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) 立即将后续任意延步幂等锁死：

   $$
   \operatorname{Halts}\bigl(\mathrm{prog},\, \operatorname{run}(\mathrm{prog}, k, n)\bigr) \quad\Longrightarrow\quad \operatorname{run}\bigl(\mathrm{prog},\, k + \mathrm{extra},\, n\bigr) \;=\; \operatorname{run}(\mathrm{prog}, k, n) \qquad (\forall\,\mathrm{extra} \in \mathbb{N}),
   $$

   彻底杜绝未闭合实无穷尾巴潜入物理实在。

3. **第三道禁戒——无补迹凭空湮灭与无源克隆不可生成**：在无原点三元流群中，左右吸收恒等式（[`triad_right_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption)、[`triad_left_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption)）锁定了每一步圆弧输运的双侧可逆性：

   $$
   [x,\, y,\, y] \;\sim\; x, \qquad [x,\, x,\, z] \;\sim\; z \qquad (\forall\,x, y, z \neq \mathbf{0}),
   $$

   故局部“擦除”只能将相干相位转移进正交补空间 $M^\perp$ 的环境迹中（[§30.5](ch30-s05-minimal-arc-rational-path-integral-and-volume-clock-duality.md)），绝无不留补迹凭空消灭或无源克隆未知纯态的通道。

4. **第四道禁戒——无盲区吞没自身的完备全知快照不可生成**：场内观察者能否生成一份零盲点吞没自身当前状态的静态全知目录？洛维尔对角逃逸包 [`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package) 与完备目录分离亏损非空定理 [`complete_diagonal_separationDeficit_nonempty`](lean:D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_separationDeficit_nonempty) 给出铁律：

   $$
   \bigl(\forall y,\; \operatorname{twist}(y) \neq y\bigr) \;\land\; \operatorname{Surjective}(\mathrm{decoderCatalog}) \quad\Longrightarrow\quad \operatorname{separationDeficit}\bigl(\mathrm{latent},\, \Delta_{\mathrm{twist}}\bigr) \;\neq\; \varnothing,
   $$

   任何满射解码目录的相对语义对角线 $\Delta_{\mathrm{twist}}$ 必然撕开非空分离亏损，永久护住那颗不可焊死的自指停机鱼眼 $\varepsilon_{\mathrm{self}}$！

::: {.viz src="arc-completeness-missing-gap-sandbox" preset="non-generable-gram-and-blindspot-walls" height="540"}
**四道本体信息不可生成禁戒墙实验卡（`non-generable-gram-and-blindspot-walls`）。** 舞台中央在 $a = 1/\sqrt{2}$ 处剖开的紫色格拉姆枕形椭球体与右侧青色齐雷尔松柱（上限 $2\sqrt{2}$、`bell² = 8`，品红超界盒位于 $4$）及左侧带墨色 $\varepsilon_{\mathrm{self}}$ 对角盲点环与品红翻转对角行的 $4 \times 4$ 洛维尔表并立：沿探针路径 $(a, b, c) = (1/\sqrt{2}, 1/2, s/\sqrt{2})$（$\operatorname{detGram3} = \frac{1}{4} + \frac{s}{2} - \frac{s^2}{2}$）从青色正交合法三元组（$s = 1,\; \operatorname{detGram3} = \frac{1}{4} > 0$）滑过墨色零行列式墙（$s^* = \frac{1-\sqrt{3}}{2}$），即落入墙外品红色伪账本（$s = -1,\; B = -\frac{1}{4},\; \operatorname{detGram3} = -\frac{3}{4} < 0$；蓝色 `LEAN ✓ · 无公理` 锚定 [`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) 与 [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）。
:::

---

## 30.6.2 为什么偏偏是极小圆弧体？六阶维度临界唯一性阶梯 {#sec-ch30-6-2}

接下来将所钉提交中支撑格拉姆半正定实现、齐雷尔松紧上界、流群双侧吸收、洛维尔—观测拓扑对角逃逸、共线测地倍增归零、四元数 FRACTRAN 词序分离、$p = 5$ 赫克—拉马努金正裕度及带号素数账本同构的十一条通用冻结定理（佩绿色 **`LEAN ✓`** 徽章）汇总如下：

::: {.theorem #thm-ch30-generability-noncloning-lawvere-prime-anchors title="格拉姆非负与算子平方根实现、齐雷尔松紧上界、三元流群双侧吸收、洛维尔自应用与对角分离亏损、共线倍增归零、四元数词序分离及 p = 5 赫克裕度与素数账本双射定理组" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg D5/S3/QuantumBounds/GramRealizability.gram_realizability D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_separationDeficit_nonempty D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals"}
在巴格曼—哈尔—赫克模块、量子界与算子可实现性、三元流群、洛维尔对角线与观测拓扑及正有理数素因子分解模块中，以下五组十一项定理严格成立：

1. **三射线有理格拉姆非负、希尔伯特格拉姆平方根可实现充要判据与齐雷尔松紧上界**（[`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)、[`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability)、[`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest)）：对任意非零 `a, b, c : Quad4` 恒有 $0 \le \operatorname{detGram3}(a, b, c)$；完备复内积空间 $V$ 上的连续线性算子 $Q : V \to_L V$ 满足 $0 \le Q$ 当且仅当存在 $O : V \to_L V$ 使得 $Q = O^\dagger \circ_L O$ 且 $\forall x\,y \in V,\; \langle Qx, y\rangle_{\mathbb{C}} = \langle Ox, Oy\rangle_{\mathbb{C}}$；且在全体半正定迹一双量子比特密度矩阵 `rho` 上，固定见证算子 `CHSHWitness.chshOperator` 的贝尔—CHSH 期望值集合以 $2\sqrt{2}$ 为紧最大元（`IsGreatest`）；

2. **无原点三元流群左右吸收可逆律**（[`triad_right_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption)、[`triad_left_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption)）：对任意非零整四元数 $x, z$（`x.Nonzero`、`z.Nonzero`），射线等价下恒有 $\operatorname{RayEquiv}(\operatorname{triad}(x, z, z), x)$ 与 $\operatorname{RayEquiv}(\operatorname{triad}(x, x, z), z)$；

3. **洛维尔自应用逃逸四联包与完备解码目录对角分离亏损非空律**（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)、[`complete_diagonal_separationDeficit_nonempty`](lean:D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_separationDeficit_nonempty)）：对任意 $f : Y \to Y$ 与 $g : A \to A \to Y$，恒有 $(\forall a,\; \operatorname{diagonal}(f, g)(a) = f(g(a, a))) \land (\operatorname{IsEscaped}(f, g) \iff \operatorname{diagonal}(f, g) \notin \operatorname{range}(g)) \land ((\forall y,\; f(y) \neq y) \to \forall h : A \to A \to Y,\; \operatorname{IsEscaped}(f, h)) \land (\exists f_0 : \mathrm{Bool} \to \mathrm{Bool},\, g_0 : \mathrm{Unit} \to \mathrm{Unit} \to \mathrm{Bool},\; \neg\operatorname{IsEscaped}(f_0, g_0))$；且对非空地址类型 `Address`、无不动点映射 `twist : Output → Output`（$\forall y,\; \operatorname{twist}(y) \neq y$）、潜概念 `latent : Concept Address Coordinate` 与满射目录 `decoderCatalog : Address → Coordinate → Output`，必有 $(\operatorname{separationDeficit}(\mathrm{latent}, \operatorname{relativeSemanticDiagonal}(\mathrm{twist}, \mathrm{latent}, \mathrm{decoderCatalog}))).\mathrm{Nonempty}$；

4. **单圆弧测地倍增体积归零与四元数 FRACTRAN 非交换词序分离**（[`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)）：对任意非零 `a, b : Quad4`，在 `IntRatio.Equivalent` 下恒有 $\operatorname{detGram3}(a, b, \operatorname{triad}(b, a, b)) \approx 0$；而整四元数逆序乘积态满足 `psiXY.normSq = 25 = psiYX.normSq`（`unwindDenominator = 5`），且右乘守卫步进 `Step psiXY gateUnwindY 5 psiX` 成立，逆序态则满足 `¬ Enabled psiYX gateUnwindY 5`；

5. **$p = 5$ 赫克算子拉马努金严格正裕度与带符号素数指数账本双射同构**（[`heckeT5_ramanujan_margin`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin)、[`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals)）：对 $p = 5$ 一阶特征值 $-\frac{2}{5}$，拉马努金平方裕度满足 $20 - (-\frac{2}{5})^2 \approx \frac{496}{25}$ 且 $0 < \frac{496}{25}$；有限支撑带符号素数指数账本至正有理数群的典范映射 `primeExponentEquivPositiveRational` 严格为双射（`Function.Bijective`）。
:::

::: proof
第 1 款由四维柯西—施瓦茨与外积平方和给出 `detGram3_nonneg`，由正算子连续泛函演算平方根 $O = Q^{1/2}$ 互推 `gram_realizability`，并由算子平方和上界配对称贝尔态 $|\Phi^+\rangle$ 密度矩阵见证锁定最大元 $2\sqrt{2}$。第 2 款展开四元数三元积 $x\bar{z}z = \lVert z\rVert^2 x$ 与 $x\bar{x}z = \lVert x\rVert^2 z$ 即得射线等价。第 3 款由对角代入反证排除值域命中，并在满射解码目录上构造潜读数相同而相对语义对角输出被无不动点 `twist` 强行劈开的地址对。第 4、5 款经 `Quad4` 共面消去、模 $5$ 整除余数核验、有理差 $20 - \frac{4}{25} = \frac{496}{25} > 0$ 及算术基本定理正负指数唯一分解直接证出。完整证明由 Lean 内核检查。
:::

立足上述两组共二十条内核定理，我们将题记中的可生成边界、极小圆弧体临界性与缺弧拓扑分类正式凝练为统一模型定义：

::: {.definition #def-ch30-generability-and-missing-arc-gap-taxonomy title="极小圆弧体可构造信息空间、维度临界原胞与四类缺弧拓扑信息缺口分类（MODEL）"}
在有理射影三元球面 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 上，**极小圆弧体信息生成与缺口体系** $\mathfrak{G}_\Omega$（标为 **`MODEL`**）由以下三条准则界定：

1. **可容许生成域与四道禁戒墙**：可构造信息态定义为满足半正定格拉姆可实现（$\det\mathbf{G}_k \ge 0$、$\mathcal{S}_{\mathrm{CHSH}}^2 \le 8$）、有限齐次有理停机（残差 $\le \varepsilon_{\mathrm{self}}$）、三元流群双侧可逆保迹以及保留非空洛维尔对角分离盲区的有限圆弧复合网络；违反任一条件的伪账本均属不可生成对象；

2. **三维极小圆弧体 $\mathcal{B}_\Omega$ 临界唯一性与球面乐高完备性**：$\mathcal{B}_\Omega$ 是同时具备纵向双弧闭合 `0 ⇉ 1/2 ⇉ 1`、横向正交体积余量与非阿贝尔词序分辨力的最低维完备生成原胞：

   $$
   \operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \;\approx\; \frac{1}{4} \;>\; 0, \qquad \mathrm{var}^3 \;\approx\; 0, \qquad \sum_{\partial\mathcal{B}_\Omega} d_0 f \;=\; 0,
   $$

   以赫维茨晶核配奇素数旋子（$p \ge 5$）沿流群串联与跨枢轴并联，可在任意目标有理分辨率 $\varepsilon_{\mathrm{self}} > 0$ 下稠密组合出一切可容许球面态与正有理数素指数账本；

3. **四类缺弧情形**。前三种配置分别取走（I）共轭伴生半弧、（II）横向正交圆弧或（III）奇素数旋子弧。第 IV 类实验保留轮缘与辐条，将局部跨胞桥弧的权重乘以 $\lambda\in[0,1]$，比较沿两条路径得到的读数。若另行删边，图谱的可达性取决于剩余有向边。第 III 类还要区分只剩 Clifford 转动时的有限轨道，与缺少某个模方素因子时的精确分母限制。
:::

为什么生成万象的原胞**偏偏是三维极小圆弧体 $\mathcal{B}_\Omega$**，少半维不够、多一阶冗余？沿着从 `0` 维孤点到 `4+` 阶复合体的**六阶维度临界唯一性阶梯**逐级叩问，上下两侧的淘汰机制一目了然（`MODEL` + `LEAN ✓` + `NUM`）：

| 候选几何原胞阶梯 | 代数动作与结构特征 | 信息生成能力诊断 | 形式化淘汰或锁定判据 |
| --- | --- | --- | --- |
| **1. `0D` 孤立点** | 自吸收 $[x, x, x] \sim x$ | 零跨度、零相位、零演化，锁死于同义反复 $\Delta\tau = 0$ | [`triad_left_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption)（无差异可生成） |
| **2. `1D` 平直切线段** | 欧氏线性外推 $u \mapsto u + \delta u$ | 逃逸紧致球面，在对径极点 $[1:0]$ 炸出 $\pm\infty$ 与 $\pi, e, \lim$ 欠条 | 违反紧致圆闭合（见[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)、[§32.5](ch39-s29-constant-free-rational-axiom-omega.md)） |
| **3. `1D` 孤立单圆弧** | 同大圆倍增 $[b, a, b]$ | 虽闭合于 $S^1$，但三射线共面、零立体容积、零月牙几何相位 | [`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)（$\operatorname{detGram3} \approx 0$） |
| **4. `2D` 阿贝尔圆盘** | 共面可交换旋转 $ab = ba$ | 彻底词序盲视（`XY = YX`），无法区分先后因果门序与手征宇称 | 违反 [`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation) |
| **5. `3D` 极小圆弧体 $\mathcal{B}_\Omega$** | **`0 ⇉ 1/2 ⇉ 1` + 正交盲面旋子** | **极小完备生成原胞：兼具紧致闭环、立体余量 $\frac{1}{4}$、球面月牙相位与非交换词序** | [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)（分别给出格拉姆行列式 $\frac{1}{4}$ 与闭环归零；月牙相位与词序为 `手工推导`） |
| **6. `4+` 阶高维复合体** | 高阶射流 $\eta^3$、四面体上边缘 $d_2$ | 无新本原自由度：三阶微元代数归零，高阶面闭链与多体格拉姆完全可约 | [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)（$\eta^3 \equiv 0$）、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff) |

简言之，`3D` 极小圆弧体 $\mathcal{B}_\Omega$ 恰卡在双向夹逼的**唯一临界鞍点**上：低于它，要么发散脱球、要么坍缩为零体积阿贝尔死环（$\operatorname{detGram3} = 0$）；高于它，二阶射流环的三阶幂零律 $\eta^3 \equiv 0$（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）与单纯复形的二上链正合充要律 $d_2 F = 0 \iff F = d_1 e$（[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）已把一切 `4+` 阶复合体无损拆解回 $\mathcal{B}_\Omega$ 的有限拼装！

---

## 30.6.3 球面乐高生成与四类缺弧情形 {#sec-ch30-6-3}

题记说，**“只要有极小圆弧体，就可以组合出任意信息”**。本节以极小圆弧体 $\mathcal{B}_\Omega$ 的纵向串联和横向并联来展开这一模型。对纵向旋子词，可以分别问有限步能精确到哪里，以及随着词长增加能逼近哪里（`MODEL` + `LEAN ✓` + `NUM`）。

1. **纵向非阿贝尔流群串联与 $p = 5$ 素旋子谱间隙稠密填充**：将多枚 $\mathcal{B}_\Omega$ 首尾咬合，沿无原点三元流群 $[x, y, z]$ 串联赫维茨十二晶核（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)）与 $p = 5$ 卢博茨基—菲利普斯—萨纳克（LPS）六枚本原素旋子（[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)：模方 $5$、保真度 $\frac{1}{5}$；[`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces)）。以下射影转动的计数只用六个 $p=5$ 旋子。它们按文献中的自由群结果生成一棵三生成元的树（见 [@rem-ch30-generability-gottesman-knill-solovay-kitaev-literature]），故长度至多为 $L$ 的词所给出的转动数按下式增长。同式左边列出已冻结的拉马努金余量（[`heckeT5_ramanujan_margin`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin)）。

   $$
   20 - \left(-\frac{2}{5}\right)^2 \;=\; \frac{496}{25} \;>\; 0, \qquad \lvert B_L^{(5)}\rvert \;=\; 1 + 6\sum_{k=0}^{L-1} 5^k \;\in\; \{1,\, 7,\, 37,\, 187,\, \dots\},
   $$

   六个旋子绕三条坐标轴转动，转角均满足 $2\cos\theta=-6/5$。按下文的单位根论证，仅取其中绕两条轴的旋子，其幂也分别在两条转动圆中稠密。这两条转动圆已生成 $\mathrm{SO}(3)$，所以从 $\mathbf e_1$ 出发的全体有限词的轨道在球面上稠密。上式给出各深度的计数，任意给定深度的轨道点集都是有限的。

2. **横向跨枢轴超定并联与多体纠缠缝合**：在三维球面 $\mathbb{T}_3 \subset \mathbb{R}^4$ 上将 $N$ 支射线沿共享枢轴并联成网，两两比较边数 $\binom{N}{2}$ 减去刚体自由度 $3N - 6$ 后，在 $N \ge 5$ 时自动涌现严格超定的多项式格拉姆锁边数（`手工推导`）：

   $$
   \Delta E(N) \;=\; \binom{N}{2} - (3N - 6) \;=\; \frac{(N - 3)(N - 4)}{2} \qquad \bigl(\Delta E(3) = \Delta E(4) = 0,\;\; \Delta E(5) = 1,\;\; \Delta E(6) = 3\bigr),
   $$

   使局部三维极小圆弧体无需借道高维背景容器，便能横向编织出任意多比特纠缠张量、雷吉曲率角亏与完整素指数有理账本（[`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals)）。

::: {.viz src="arc-completeness-missing-gap-sandbox" preset="complete-prime-rotor-spherical-filling" height="540"}
**六个 $p=5$ 素旋子的球面逼近（`complete-prime-rotor-spherical-filling`）。** 将导览栏的琥珀色手柄从 $L=0$ 推到 $L=3$，只用这六个旋子、词长至多为 $L$ 的射影转动数依次为 `1 → 7 → 37 → 187`，从 $\mathbf e_1$ 到达的紫色球面端点数依次为 `1 → 5 → 25 → 125`。两站之间，紫色也标示沿旋子圆弧转动中的点，端点计数仍取上一整数站。青色路径给出通向最近端点的最短词。墨色目标环 `[0:3:4:12]` 周围的品红球冠随整数词长上限增大而缩小，最近节点与目标的夹角余弦由 `3/13` 升至 `323/325`。模方为 $13$ 的旋子另以墨色虚线画出（蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 锚定 [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)、[`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces) 及 [`heckeT5_ramanujan_margin`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin)）。
:::

题记末句说，**“但是如果极小圆弧有缺失，则总会造成信息缺口”**。能否用留下的圆弧补出删去的转动，取决于可用的生成元。先看**第 III 类缺口（奇素数旋子弧）**。正有理数的[素指数账本](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals)记录素指数。[欧几里得素数逃逸定理](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.euclid_prime_escape)给出有限列表之外的素数。具体地，对任意乘积为正的有限自然数列表 `s : NatList`，存在素数 $p\mid s.\mathrm{prod}+1$ 且 $p\notin s$。对于最简分母 $D=\prod_q q^{v_q(D)}$，$p_m$ 不整除 $D$ 当且仅当 $v_{p_m}(D)=0$。

若所有可用旋子的本原模方都不含素因子 $p_m$，则从 $\mathbf e_1$ 出发，任何有限词所得球面点的最简分母都不含 $p_m$。这限制了哪些有理点能精确到达。实验室的牢笼卡把六个 $p=5$ 旋子全部排除，仅用 $p=2$ 的 Clifford 四分之一圈旋子。这个配置的闭包由 $24$ 个转动组成，从 $\mathbf e_1$ 只能到达六个轴极点。

`NUM` 有限样本中的空地址可能藏在读头合并出的非空格里。每个输出格的计数是其所有原像地址的非负计数之和。取第 270 至 649 个正黎曼零点纵坐标 $\gamma$，依次将 $p=2,3,5,7,11,13$ 的 $\cos(\gamma\log p)<0$ 记作 $1$，从低位起组成六位地址。在这 380 次曝光里，只有地址 0 和 1 各出现零次。现在允许将同一个六位偏移逐位异或到所有地址，对 64 种偏移分别保存双侧门输出的直方图。以低三位和高三位各给 $L,R=(1\pm i\pm j\pm k)/2$ 编码，位 $1$ 对应负号，输出为 $Lq\bar R$，其中 $q$ 依次取归一化的 $745+144i$ 和 $756+65i$，两个终端分别计算。

取所有能重现这些直方图的非负整数计数表。依次求地址 0、地址 1 及两格合计的最大计数，保留带符号旋量时三项均为 $0$。将相反旋量视为同一输出时，三项为 $(4,7,11)$。对带符号输出 $s=Lq\bar R$，极向 $u$ 的 Hopf 读数取 $s u\bar s$。仅保留以 $i$ 为极向的 Hopf 向量时为 $(12,22,34)$，极向换成 $(i+2j+4k)/\sqrt{21}$ 后为 $(4,7,11)$。两个终端给出相同的这些上界。对每个输出的原像取指示函数，各偏移直方图的 Walsh 变换正好给出指示函数与地址计数表相应 Walsh 系数的乘积。于是有理线性不等式给出上界，达到上界的整数表又能逐偏移重现观测。 [零点地址读数的证明笔记与线性规划证书](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/zero-address-clock-readouts.md)

对保留完整旋量的读头，两种接线已经足够。记 $h(v)=v_0\mathbin{\oplus}v_3$ 为左右门首位的异或。每种接线有 32 个单地址输出和 16 个双地址输出，地址 $w$ 单独占一格的充要条件是 $h(w\mathbin{\oplus}v)=1$。选 $h(v)\ne h(v')$ 的两个偏移，每个地址便恰好在一张直方图中单独出现。对同轴终端 $q=(\cos\theta,\sin\theta,0,0)$，除斜率 $0,\pm1,\infty$ 外，相同的 16 对地址给出全部输出重合。在 $0<\theta<\pi/4$ 内，不同输出的最小欧氏弦长为 $d=\min(\sqrt2\sin\theta,\cos\theta-\sin\theta)$，前一项严格递增，后一项严格递减，二者交于 $\tan\theta=\sqrt2-1$，故最小弦长在 $\theta=\pi/8$ 处最大。逐对化简四元数差的平方得到 24 种非零形式，两段下界均有地址对达到。让每次带噪报告取遍 $\mathbb R^4$，误差按报告至真实单位旋量的欧氏距离计。要逐次认出完整输出，误差必须严格小于半弦长。上述两个终端的半径 $d/2$ 分别约为 $0.134192$ 和 $0.060573$，等号处两点中点同报。 [两种接线与噪声半径的复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/zero-address-clock-readouts.py)

`ARGUED` 换成两根先后曝光的正交 Hopf 探头，读不出路线差异的概率就取决于两次曝光相隔几个零点。把上述两个终端的共同旋转轴转到 $k$ 轴，用同一个地址比较两条候选路线。由于探头 $v$ 在右门内读到的方向为 $\bar R v R$，与轴平行时两路线同读，垂直时两路线输出间的弦长为 $38/181$。令 $B_j$ 为第 $j$ 个正零点处 $7,11,13$ 三只右门钟的负余弦数的奇偶位。在同一地址读 $i,j$ 两极，恰有一极能区分。若在序号 $j$ 读 $i$、在 $j+k$ 读 $j$ 极，同时失辨等价于 $B_j=0,\ B_{j+k}=1$。实际 380 个零点给出 379 对相邻读数，其中有 107 对同时失辨。 [两探头与有限零点窗口的复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/zero-address-clock-readouts.py)

记 $P_T(k)$ 为前 $N(T)-k$ 个有效起点中这类有向对所占比例，零点按重数计。取 $L=\log(T/(2\pi))$，定义 $F(v)=[1-\prod_{p\in\{7,11,13\}}(1-4\|v\log p\|_{\mathbb R/\mathbb Z})]/4$，其中范数是距最近整数的距离。由冻结的经典 RH 给出的临界线，配合 Riemann–von Mangoldt 计数、将经典黎曼猜想的冻结定理代入所得的经典余项 $S(t)=O(\log t/\log\log t)$ 及固定频率 Landau 公式，若 $1\le k=o(L)$，有 $P_T(k)\sim k\log(1001)/L$。每只钟在高度轴上以间距 $\pi/\log p$ 变号，若孤立阈值两侧各至少有 $k$ 个窗内零点，恰有 $k$ 对跨过它。靠近窗端时须截去窗外的起点，两种翻转方向的计数之差至多为 $k$。在 $k=o(L^2)$ 范围内还有加性公式 $P_T(k)=F(k/L)+o(1)$。例如 $k/L\to1/(4\log7)$ 时，素数 7 的方波相关因子为零，比例趋于 $1/4$。若 $k/L^2\to c>0$ 有限，则 $P_T(k)=\int_0^\infty e^{-s}F(k/L+cs)\,ds+o(1)$。这是起始高度 $uT$ 对应的时差多出 $-c\log u$ 圈速参数，而归一高度 $u$ 渐近均匀所得的平均。若 $k/L^2\to\infty$ 且 $k\le(1-\eta)N(T)$、$\eta>0$ 固定，两个时刻的三钟相位联合趋于六维 Haar 均匀分布，同时失辨比例趋于 $1/4$。 [经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [阈值计数与三方波](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/ch30-s06-s10-notes/hopf-lag-asymptotics.md#4-short-lags) · [大序号差与指数平均](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/ch30-s06-s10-notes/hopf-lag-asymptotics.md#5-lags-below-the-squared-logarithm-and-the-exponential-average)

**删去旋子后的稠密性**（手工推导）。写 $q=w+xi+yj+zk$，令 $N(q)=q\bar q$。将向量视为纯虚四元数，旋子按 $R_q(v)=qv\bar q/N(q)$ 作用。三轴的四分之一圈旋转可以把 $\mathbf e_1$ 送到六个极点，再绕 $\mathbf e_1$ 作四种转动，因此生成全部 $24$ 个保定向的带符号坐标置换，记为 $\mathcal C_{24}$。这个群在六个带符号的坐标轴方向上传递作用，所以任留一个 $p=5$ 旋子，$\mathcal C_{24}$ 共轭就能给出其余五个。每次共轭只用一次所保留的旋子。

把每个非零有理四元数射线写成坐标最大公因数为 $1$ 的整数代表元。给 $\mathcal C_{24}$ 加上一组这类旋子后，有限门词在 $\mathrm{SO}(3)$ 中的闭包为全群，当且仅当某个代表元的模方含奇素因子。否则，闭包恰为 $\mathcal C_{24}$。
若各模方都是二的幂，本原性保证至少一个坐标为奇数。若模方是四的倍数，模四即知四个坐标都是奇数，故模八余四。于是模方只能是 $1,2,4$，相应代表元有一个、两个或四个非零坐标，均为 $\pm1$。$qv\bar q$ 的矩阵对角元是四个坐标平方的带符号和，非对角元是两个坐标乘积的和或差的两倍。这几种情形下，各项都被 $N(q)$ 整除，所得整数正交矩阵是保定向的带符号坐标置换。

若奇素数 $p$ 整除 $N(q)$，用 $1,i,j,k$ 之一从左相乘（均对应 Clifford 转动），可把一个不被 $p$ 整除的坐标移到实部 $w$，至多差一个符号。所得转角 $\theta$ 满足 $2\cos\theta=4w^2/N(q)-2$，这个有理数的最简分母含 $p$。有理圈数的转角会使 $2\cos\theta$ 成为两个单位根之和，因而是有理代数整数，必为整数。故所得转动的正整数次幂稠密于绕该轴的转动圆。Clifford 群没有公共不变直线，共轭可给出第二条不平行的轴。
再将第二条轴绕第一条转四分之一圈，三条轴线性无关。按这三条轴依次旋转的映射在零角处的微分可逆，故这些转动圆生成的子群包含单位元的一个邻域。由 $\mathrm{SO}(3)$ 连通，闭包就是全群。特别地，完整 Clifford 群配上任意一个所列 $p=5$ 旋子便足以稠密生成。

**有理球面点的精确门数**（手工推导）。从 $\mathbf e_1$ 出发，Clifford 门免费，每次使用 $p=5$ 旋子计一门。对任意 $v=(a,b,c)/D\in S^2(\mathbb Q)$，令 $D>0$ 为最简公分母，即 $\gcd(a,b,c,D)=1$。若 $D=5^L$（$L\in\mathbb Z_{\ge 0}$），最小门数恰为 $L$。其他分母的点没有有限门词。任留一个 $p=5$ 旋子时，共轭给出相同的门数。

绕第一轴的门 $R_{1+2\varepsilon i}$（$\varepsilon=\pm1$）在约分前给出

$$
\frac{(a,b,c)}{D}\ \longmapsto\
\frac{(5a,\,-3b-4\varepsilon c,\,4\varepsilon b-3c)}{5D}.
$$

另外两轴的公式由坐标循环置换得到。Clifford 门保持最简分母，每个 $p=5$ 门只能把它变成 $5D$ 的约数。从 $D=1$ 起，用 $m$ 门所得分母必整除 $5^m$，因此 $D=5^L$ 至少需要 $L$ 门。

当 $L>0$ 时，$a^2+b^2+c^2=D^2$。模五的非零平方为 $\pm1$，三个非零平方的和不可能为零，而两个坐标为零会迫使第三个也为零，违反本原性。故恰有一个坐标模五为零。循环置换后设它为 $a$。
在模二十五下 $b$ 可逆，而 $a^2,D^2$ 都为零，所以 $r=c/b$ 满足 $r^2=-1$。两根为 $\pm7$。由于 $7^2\equiv-1$ 模 $25$，$(r-7)(r+7)$ 被 $25$ 整除，而两个因子不能同时被 $5$ 整除。对 $r=7$ 取 $\varepsilon=-1$，此时 $-3+4r$ 和 $-4-3r$ 均为零模二十五。对 $r=-7$ 取 $\varepsilon=1$，也有同样的整除性。
又因 $25\mid 5a$，约分后分母至多为 $D/5$。逆门至多把分母增大五倍，所以新分母恰为 $D/5$。逐次下降到一个有符号的坐标极点，再倒序施加逆门，即用恰好 $L$ 门合成 $v$。

在正深度处，另一个同轴门必使某个分子在模五下非零，因为两种符号的横向矩阵之和为 $-6I_2$，在模五下可逆。绕其他两轴时，横向坐标恰有一个模五为零，另一个乘以系数 $\pm4$ 或 $-3$ 后仍非零。因此，每个这样的点有一个降一层的选择和五个升一层的选择。
六个极点各有两个门固定自身、四个门升到第一层。每个升层终点由其唯一的下降门确定前驱及所用的门，故没有重复计数。
从 $\mathbf e_1$ 反复施加 $R_{1+2j}$ 就能逐步达到任意深度。第一步升层，此后唯一的下降门是它的逆门。

故费用恰为 $0$ 的点有 $6$ 个，费用恰为 $L\ge1$ 的点有 $24\cdot5^{L-1}$ 个，费用至多为 $L$ 的点有 $6\cdot5^L$ 个。可独立用整数复算。对每个 $D=5^L$，枚举 $a^2+b^2\le D^2$ 的整数对 $(a,b)$，取 $D^2-a^2-b^2$ 的带符号整数平方根 $c$，保留 $\gcd(a,b,c,D)=1$ 的三元组。在 $L=0,1,2,3,4$，这些集合与从六个极点逐层施加六个旋子所得的新点集逐项相同。

| 费用上限 $L$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| 恰为 $L$ 的球面点数 | $6$ | $24$ | $120$ | $600$ | $3000$ |
| 至多为 $L$ 的球面点数 | $6$ | $30$ | $150$ | $750$ | $3750$ |

目标 $t=(3,4,12)/13$ 的最简分母含 $13$，在这个门系中的精确费用为无穷。一般而言，若某素数不整除任何门的本原模方，它就不整除各旋转矩阵的分母，也不整除任何门词作用于 $\mathbf e_1$ 后的最简分母。
稠密性保证可以任意逼近该目标。下方算例给出按深度计算的最小角距下界与取等情形。
换用模方为 $13$ 的旋子 $q=2+2i-j+2k$，其单位四元数为 $\widehat q=q/\sqrt{13}$，一步便有

$$
q i\bar q=3i+4j+12k,\qquad
\widehat q\, i\,\overline{\widehat q}=(3i+4j+12k)/13.
$$

一般而言，将有理单位向量 $t$ 视为纯虚四元数时，可用射线 $q=1-ti$ 将 $i$ 送到 $t$，因为 $qi=tq=i+t$。这个公式在 $t=i$ 时给出恒等转动，在对径点 $t=-i$ 时给出零四元数，此时用绕第二轴的半圈旋转 $q=j$。

上方填充实验卡在整数深度 $L$ 展示从单个极点 $\mathbf e_1$ 出发、只用所列六个 $p=5$ 旋子、最短词长至多为 $L$ 的点。它在 $L=0,1,2,3$ 的累计球面点数是 $1,5,25,125$。模方为 $13$ 的一步是卡中单独绘出的目标弧。下方算例比较的是这类按字母计数的实验设置。

::: {.example #ex-ch30-clifford-24-cage-vs-lps-p5-filling-audit title="定量核验：p = 2 二十四态射影八面体克利福德牢笼对比 p = 5 素旋子球面填充对账"}
比较两套各自起算的生成元。第一套只用三轴 $p = 2$ 四分之一圈旋子 $\{[1:\pm 1:0:0],\, [1:0:\pm 1:0],\, [1:0:0:\pm 1]\}$。第二套只用六个 $p = 5$ LPS 素旋子 $\{[1:\pm 2:0:0],\, [1:0:\pm 2:0],\, [1:0:0:\pm 2]\}$。两套都从 $\mathbf e_1$ 出发，逐层比较它们对本原毕达哥拉斯目标态 $\mathbf{q}_* = [0:3:4:12]$（对应单位球面有理点 $\mathbf{n}_* = (\frac{3}{13}, \frac{4}{13}, \frac{12}{13}) \in S^2(\mathbb{Q})$，因 $3^2 + 4^2 + 12^2 = 169 = 13^2$）的逼近能力（`手工推导` / `NUM`）。

1. **仅用 $p=2$ 的 $24$ 态 Clifford 牢笼**。任意长度的 $p=2$ 四分之一圈旋子词生成有限正八面体旋转群 $S_4$，下式逐项列出五类旋转的个数。

   $$
   \lvert\mathcal{C}_{24}\rvert \;=\; \underbrace{1}_{\text{恒等元}} \;+\; \underbrace{3}_{180^\circ\text{ 顶点轴}} \;+\; \underbrace{6}_{\pm 90^\circ\text{ 顶点轴}} \;+\; \underbrace{6}_{180^\circ\text{ 棱中点轴}} \;+\; \underbrace{8}_{\pm 120^\circ\text{ 三角面中心轴 }[1:\pm 1:\pm 1:\pm 1]} \;=\; \mathbf{24}.
   $$

   令其作用于基准极点 $\mathbf{e}_1 = (1, 0, 0) \in S^2$，无穷长门词永远只能在 **`6` 枚正八面体极点** $\{\pm\mathbf{e}_1, \pm\mathbf{e}_2, \pm\mathbf{e}_3\}$ 上打转，离目标 $\mathbf{n}_* = (\frac{3}{13}, \frac{4}{13}, \frac{12}{13})$ 最近的极点 $(0, 0, 1)$ 内积锁死在 $\frac{12}{13} \approx 0.923077$（$\mathbb{QP}^3$ 保真度 $\kappa = \frac{144}{169}$），留下一道深达 **$\arccos(\frac{12}{13}) \approx 22.6199^\circ$** 的永久角度鸿沟！

2. **仅用 $p=5$ 的逐层逼近**。词长上限从 $L=0$ 增至 $L=3$，射影转动数与从 $\mathbf e_1$ 到达的球面点数都随之增长，后者为 $5^L$。深度 $L=2$ 时，最近节点的角距已小于 Clifford 牢笼的 $22.6199^\circ$。

| 生成元配置与门词深度 $L$ | 射影转动数 | $\mathbf{e}_1$ 在 $S^2$ 上的可达点数 | 逼近 $\mathbf{n}_* = (\frac{3}{13},\frac{4}{13},\frac{12}{13})$ 最优 $S^2$ 有理点 | 最大内积 $\mathbf{v}\cdot\mathbf{n}_*$ 与残余角距 $\Delta\theta_{\min}$ |
| --- | :---: | :---: | :---: | :---: |
| **纯 $p = 2$ 牢笼（任意 $L \ge 3$）** | **$24$（封顶）** | **$6$（封顶）** | $(0,\, 0,\, 1)$ | $\frac{12}{13} \approx 0.923077 \implies \mathbf{22.6199^\circ}$（永久死锁） |
| $p = 5$ 素旋子树：$L = 0$ | $1$ | $1$ | $(1,\, 0,\, 0)$ | $\frac{3}{13} \approx 0.230769 \implies 76.6576^\circ$ |
| $p = 5$ 素旋子树：$L = 1$ | $7$ | $5$ | $(-\frac{3}{5},\, 0,\, \frac{4}{5})$ | $\frac{3}{5} = 0.600000 \implies 53.1301^\circ$ |
| **$p = 5$ 素旋子树：$L = 2$（击穿死墙）** | **$37$** | **$25$** | **$(\frac{9}{25},\, \frac{12}{25},\, \frac{4}{5})$** | **$\frac{63}{65} \approx 0.969231 \implies \mathbf{14.2500^\circ < 22.6199^\circ}$** |
| **$p = 5$ 素旋子树：$L = 3$（卡中最深一层）** | **$187$** | **$125$** | **$(\frac{21}{125},\, \frac{28}{125},\, \frac{24}{25})$** | **$\frac{323}{325} \approx 0.993846 \implies \mathbf{6.3597^\circ}$** |

**整个球面的覆盖半径是多少？** 令 $P_L$ 为填充卡从单个种子 $\mathbf e_1$ 出发、至多用 $L$ 个 $p=5$ 字母得到的端点集。深度 $L$ 的覆盖半径 $\rho_L$ 是使球面每个方向都距某个端点至多 $\rho_L$ 的最小角度。图中 $6.3597^\circ$ 衡量深度 $3$ 的端点到指定目标的最近角距。遍历整个球面时，最远方向是 $-\mathbf e_1$，最近端点也相距约 $31.13^\circ$。

作为比较，若 Clifford 转动免费，可先从六个带符号的坐标极点任选一个，再使用至多 $L$ 个 $p=5$ 字母。由于 Clifford 共轭置换这六个字母，任何夹在字母之间的免费转动都可以移到种子一端，得到同一端点集。下表列出两种费用规则下的精确覆盖余弦，取反余弦即得覆盖半径 $\rho_L$。填充卡只显示 $L=0$ 至 $3$，$L=4$ 至 $6$ 沿用相同的旋子规则作数学延伸。FILL 一栏列尽最远方向，两个 $\pm$ 独立取值。六极的最远方向是 $n/\|n\|$ 的全部带符号坐标置换。

| $L$ | FILL $\cos\rho_L$ | FILL 最远方向 | 六极 $\cos\rho_L$ | 六极 $n$ |
| :--- | :------------- | :------------------ | :----------------- | :------------ |
| $0$ | $-1$ | $-\mathbf e_1$ | $1/\sqrt{3}$ | $(1,1,1)$ |
| $1$ | $1/3$ | $(1,\pm2,\pm2)/3$ | $\frac{7}{5\sqrt{3}}$ | $(1,1,1)$ |
| $2$ | $3/5$ | $-\mathbf e_1$ | $\frac{21}{5\sqrt{19}}$ | $(3,3,1)$ |
| $3$ | $107/125$ | $-\mathbf e_1$ | $\frac{931}{25\sqrt{1419}}$ | $(25,25,13)$ |
| $4$ | $599/625$ | $-\mathbf e_1$ | $\frac{19434}{625\sqrt{977}}$ | $(22,22,3)$ |
| $5$ | $3099/3125$ | $-\mathbf e_1$ | $\frac{1081}{625\sqrt{3}}$ | $(1,1,1)$ |
| $6$ | $46775/46875$ | $(-1,\pm2,\pm2)/3$ | $\frac{27043}{15625\sqrt{3}}$ | $(1,1,1)$ |

纯 Clifford 牢笼的覆盖半径见六极的 $L=0$ 一行。FILL 在 $L=2$ 首次优于这个基准。从 $L=2$ 到 $L=5$，南极始终是唯一的最远方向。到 $L=6$，最大空球冠的中心移出南极，四个对称的离轴方向同时取等。

**有限证书**（手工推导）。对任一端点集，以 $P$ 表示深度 $L$ 时所考察的端点集，令 $D=5^L$、$A=DP$，并定义 $h(u)=\max_{p\in A}u\cdot p$。由于 $\arccos$ 递减，$\cos\rho_L=\min_{\|u\|=1}h(u)/D$。单种子 $L=0$ 时 $h(u)=u_x$，最小值 $-1$ 只在 $-\mathbf e_1$ 取得。六极的凸包包含坐标八面体。单种子在 $L\ge1$ 的凸包包含深度 $1$ 的四棱锥，其尖端是 $\mathbf e_1$，底面顶点是 $(-3,\pm4,0)/5$ 和 $(-3,0,\pm4)/5$。这两种凸包都把原点包含在内部，因此各方向支撑值为正。

用前面的整数旋转公式逐层生成 $A$，同时把旧分子乘以 $5$，保留较短词的端点。任意带符号坐标置换下共轭六个旋子仍得到这六个旋子。单种子点集在交换 $y,z$ 或翻转它们的符号时不变，可把方向限制到 $y\ge z\ge0$。六极点集在所有符号翻转和坐标置换下不变，可限制到 $x\ge y\ge z\ge0$。在各自区域内，重排不等式允许每组对称端点只保留按该区域排序的代表（单种子时保留第一坐标）。沿单位方向 $u$，极多面体 $\{v:p\cdot v\le1\text{ 对所有 }p\in A\}$ 的最远点是 $u/h(u)$。最大化其平方范数即可找到最小支撑值。凸包含原点于内部，故极多面体有界。平方范数严格凸，故每个最大点都是顶点。表中各层可用精确裁剪穷尽这些顶点。深度 $1$ 的四棱锥给出 $-5/(3D)\le x\le1/D$、$|y|,|z|\le2/D$，六极的坐标八面体给出 $|x|,|y|,|z|\le1/D$。因此可以从盒子 $|x|,|y|,|z|\le3/D$ 开始，依次与区域边界及代表端点所给的半空间求交。每次有效裁剪保留内侧顶点，求出跨越平面的边与平面的交点，截取原有面，并以平面上这些交点与保留顶点的凸包封口。这些面恰好围住本次交集，所以裁剪结束后得到极多面体在该区域内的全部顶点。

在 FILL 的 $L=4,5,6$，该区域内分别有 $156,770,3842$ 个顶点。逐一比较有理数平方范数，两种点集在表中各个支撑值为正的深度都恰有一个最大顶点。恢复带符号的对称方向即得表中的全部取等方向。精确计算可按[固定版本的复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/ca0eedcb8e5a68889297849fcf32b757f5978c86/experiments/quantum-geometry/replay/prime-rotor-depth-transition.py)重现。

**南极周围的纬圈**（手工推导）。令 $D=5^L$。单种子端点集 $P_L$ 的分子恰是满足 $a^2+b^2+c^2=D^2$、$(a,b,c)\equiv(1,0,0)\pmod4$ 的整数三元组。上文的整数旋转矩阵模 $4$ 都等于单位阵，补层乘以 $5$ 也保留余数。反过来，把分子和分母一同除以公有的 $5$ 因子，约到最简分母。唯一的降层门每步把旋转后的整数分子除以 $25$，仍保留模 $4$ 余数。六个有符号坐标极点的余数各异，故降层终点只能是 $\mathbf e_1$。反转这条路径即可在 $L$ 门以内合成给定的球面点。

把分子写成 $a=-D+2m$、$b=4u$、$c=4v$。球面方程给出 $a^2\equiv D^2\pmod{16}$，而 $a+D\equiv2\pmod4$，故 $a\equiv D\pmod8$。因而候选纬圈及其到南极 $-\mathbf e_1$ 的角距 $\theta$ 满足

$$
\begin{aligned}
1\le m\le D,\qquad &m\equiv1\pmod4,\\
u^2+v^2&=\frac{m(D-m)}4,\qquad
\cos\theta=1-\frac{2m}{D}.
\end{aligned}
$$

反过来，每对满足平方和等式的整数 $(u,v)$ 都给出该纬圈上的一个不同端点。记 $n=m(D-m)/4$。按经典的两平方和公式，端点数是计符号、计顺序的表示数 $r_2(n)$。当 $n>0$ 时，若有素数 $\ell\equiv3\pmod4$ 在 $n$ 中的指数为奇数，纬圈为空。否则端点数为 $4\prod_{\ell\equiv1\pmod4,\ \ell\mid n}(1+v_\ell(n))$，其中 $v_\ell(n)$ 是 $\ell$ 的指数。$m=D$ 时，纬圈退化为北极，$r_2(0)=1$。

设 $m_{\min}$ 是首个有端点的指标，南极到最近端点的角距便精确等于 $2\arcsin\sqrt{m_{\min}/D}$。

排除小指标 $m=1,5,9$ 中的空圈，可以给出南极角距的下界。因为 $\gcd(m,D-m)$ 是 $5$ 的幂，素数 $\ell\equiv3\pmod4$ 在一个因子中的奇数指数无法被另一个因子抵消。任取正偶数 $h=2^s j$（$j$ 为奇数），将 $5^h-1$ 逐次作平方差分解。因子 $(5^j+1)/2$ 余 $3$ 模 $4$，其中必有一个素数 $\ell\equiv3\pmod4$ 以奇数指数出现。对这个素数，$5^j\equiv-1\pmod\ell$，因此它不整除 $5^j-1$，也不整除后续任何因子 $5^{2^k j}+1$（$k\ge1$）。故正偶数 $h$ 时，$5^h-1$ 不能表示为两个整数平方之和。

于是正偶数 $L$ 排除 $m=1$。当 $L\equiv3\pmod4$ 时，$D-1\equiv12\pmod{16}$ 排除 $m=1$，而 $D-5=5(5^{L-1}-1)$ 中的指数 $L-1$ 为正偶数，故也排除 $m=5$。当正整数 $L\equiv0\pmod4$ 时，$D-5\equiv12\pmod{16}$ 排除 $m=5$。再令 $M=5^{L/2}\equiv1\pmod8$，则 $(D-9)/4=((M-3)/2)((M+3)/2)$。两因子互素，因为公因子只能整除它们的差 $3$，而 $3$ 不整除 $M$。前一因子余 $3$ 模 $4$，故也排除 $m=9$。

在 $L=0,1,2,3,4$ 时，上述排除法留下的最小候选 $m$ 依次为 $1,1,5,9,13$。对应的平方和指标为 $n=0,1,25,261,1989$，由计数公式得最近纬圈各有 $1,4,12,8,16$ 个端点。$L=2$ 至 $5$ 时，南极给出表中的全局覆盖半径。$L=1$ 时，南极的角距为 $\arccos(3/5)$，表中的最远方向在别处。

在 $L=6$，$D=15625$。南极的纬圈指标 $m=1$ 已由偶数深度排除，$m=5$ 给出 $n=25\cdot11\cdot71$，也是空圈。分子 $(-15607,-576,-480)$ 满足球面方程及 FILL 同余条件，故首个有端点的纬圈是 $m=9$，最近端点的余弦为 $15607/15625$。

对离轴方向 $(-1,2,2)/3$，取 $W=-a+2b+2c$。向量 $(-1,2,2),(2,-1,2),(2,2,-1)$ 两两正交，长度均为 $3$，所以 $9D^2-W^2$ 是后两个向量与 $(a,b,c)$ 的内积的平方和。由 $a\equiv D\pmod8$、$b,c\equiv0\pmod4$，亏量 $\delta=3D-W$ 非负且余 $4$ 模 $8$。对 $4,12,\ldots,92$ 这十二个候选，$\delta(6D-\delta)$ 中各有一个指数为奇数的素因子，依次可取

$$
19,\ 919,\ 7,\ 7,\ 3,\ 11,\ 11,\ 347,\ 31,\ 7,\ 7,\ 23.
$$

这些素数均余 $3$ 模 $4$，因此十二个亏量都被排除。分子 $(-6135,10000,10320)$ 满足同一球面方程及同余条件，且给出 $W=46775=3D-100$。于是离轴方向的最近端点余弦为 $46775/46875$，严格小于南极的 $46821/46875$。极多面体的顶点比较给出这个角距的全局最优性。

记 $F_\delta(L)=\delta(6\cdot5^L-\delta)$，以 $\ell_\delta$ 表示上文为每个亏量 $\delta$ 列出的素数。其中 $\delta=28,36,44,84,92$ 对应的指数在每一层恒为 $1,3,1,1,1$，其余七个指数在 $L=6$ 时均为 $1$。定义保留全部十二个原指数的深度集合

$$
S=\{L\in\mathbb Z_{\ge0}: v_{\ell_\delta}(F_\delta(L))=v_{\ell_\delta}(F_\delta(6))\ \text{对每个 }\delta\in\{4,12,\ldots,92\}\text{ 成立}\}.
$$

对其余七个亏量，$\ell_\delta\nmid6\delta$，故上述等式要求 $5^L\equiv5^6\pmod{\ell_\delta}$。$5$ 模素数 $\ell=7,11,19,31,347,919$ 的乘法阶依次为 $6,5,9,3,346,459$，最小公倍数为 $B=794070$。因此 $S$ 中每个深度必为 $L=6+kB$（$k\in\mathbb Z_{\ge0}$）。提升到素数平方后，各乘法阶均乘以 $\ell$。又因 $\ell\nmid B$， $5^B\equiv1+c_\ell\ell\pmod{\ell^2}$，其中 $\ell\nmid c_\ell$。于是 $F_\delta(6+kB)/\ell_\delta$ 模 $\ell_\delta$ 是关于 $k$ 的一次式，斜率非零。每个可变指数在恰好一个 $k$ 的剩余类（模相应素数）中大于 $1$，在其余类中等于 $1$。亏量 $20$ 和 $76$ 对应的两个排除类分别为 $k\equiv5,3\pmod7$。

设 $M=B\cdot7\cdot11\cdot19\cdot31\cdot347\cdot919$。由中国剩余定理，$S$ 在模 $M$ 的周期内恰含 $5\cdot10\cdot18\cdot30\cdot346\cdot918$ 个深度剩余类（包含 $L\equiv6\pmod M$）。它在全部正整数深度中的自然密度为 $10800/14462754229$。$S$ 中的十二个指数均为奇数，排除了全部十二个亏量，故所有单种子端点均满足 $\delta\ge100$ 的深度集合的下自然密度至少为此值。在 $S$ 中，固定帽心 $(-1,2,2)/3$ 给出 $\rho_L\ge2\arcsin\sqrt{50/(3D)}$。

当 $L\equiv1\pmod4$ 时，可改取有理帽心 $t_0=R_r(\mathbf e_1)=(1,2,-2)/3$，其中 $r=1+i+j$。在每个门词的开头补上固定种子的轴向门，可把词长补到 $L$。其整数四元数乘积 $q$ 的模方为 $D$，且 $q\equiv1\pmod2$。写 $\bar r q=s_0+s_1i+s_2j+s_3k$，其模方为 $3D$，坐标奇偶性依次为奇、奇、奇、偶。由于 $L$ 为奇数，$3D\equiv7\pmod8$，故 $s_2^2+s_3^2\equiv5\pmod8$。由 $t_0\cdot R_q(\mathbf e_1)=\mathbf e_1\cdot R_{\bar r q}(\mathbf e_1)$，内积亏量为 $2(s_2^2+s_3^2)/(3D)$，至少为 $10/(3D)$。

这些不含端点的开球冠给出单种子在任意 $L\ge1$ 的覆盖下界。

$$
\rho_L\ge 2\arcsin\sqrt{k_{L\bmod 4}/D},\qquad
(k_0,k_1,k_2,k_3)=(13,\,5/3,\,5,\,9).
$$

余数为 $1$ 时下界取自 $t_0$，其余取自南极。在表列的正深度中，下界在 $L=1,2,3,4$ 取等。

**指定目标的下界能有多紧？** 对 $t=(3,4,12)/13$，写端点为 $p=(a,b,c)/D$，则 $h_t=13D-3a-4b-12c$ 是正整数，因为 $t$ 的最简分母为 $13$。由 $p\cdot t=1-h_t/(13D)$ 可知六极的最小角距至少为 $\arccos(1-1/(13D))$。用上面得到的 FILL 同余式 $a\equiv D\pmod8$、$b\equiv c\equiv0\pmod4$，$h_t\equiv2\pmod8$，最小角距至少为 $\arccos(1-2/(13D))$。

继续同一字母规则，六极在 $L=4$ 由分子 $(144,183,580)$ 取等，单种子在 $L=9$ 由分子 $(450069,601380,1802908)$ 取等。这两个有理点的最简分母都是各自的 $D$。在 $L=4$，六极和单种子的最小角距分别为 $\arccos(1-1/8125)$ 和 $\arccos(1-18/8125)$。单种子的亏量 $18$ 由分子 $(105,184,588)$ 达到。

要排除更小的 $2$ 和 $10$，用两条与 $(3,4,12)$ 正交、彼此也正交的向量 $(-12,-3,4)$ 和 $(4,-12,3)$ 与分子取内积。两个内积的平方和必为 $h_t(26D-h_t)$。当 $D=625$ 时，$h_t=2$ 使该整数恰被 $3$ 整除一次，$h_t=10$ 则恰被 $7$ 整除一次，两者都不能是两个整数平方之和。

**任意预算的覆盖上界**（手工推导）。从任意单个种子出发，用六个 $p=5$ 字母组成长度至多为 $L$ 的词。对每个整数 $L\ge0$，所得点集的覆盖半径满足

$$
\rho_L\le 4\arctan\sqrt{\frac{2}{5^{L/2}+5^{-L/2}}}
=O(5^{-L/4}).
$$

单种子在 $L=0$ 时取等，正预算时严格小于此界。六极点集包含从 $\mathbf e_1$ 出发的点集，覆盖半径只会更小或相等。

在以归一化面积为测度的 $L^2(S^2)$ 上，令 $(Uf)(x)=\sum_g f(g^{-1}x)$，其中求和遍及这六个旋转。六个旋转两两互逆，故 $U$ 自伴，且 $U1=6$。LPS 的文献结果给出 $U$ 在零均值子空间上的算子范数至多为 $2\sqrt5$。上文引用的冻结迹表和正裕度只涉及有限的算术数据。[A. Lubotzky、R. Phillips 与 P. Sarnak，*Hecke Operators and Distributing Points on $S^2$. II*（1987），式 (1.1)–(1.2) 与 §2 定理 2.1](https://doi.org/10.1002/cpa.3160400402)

取第一类切比雪夫多项式 $T_L$，定义

$$
P=\frac{T_L(U/(2\sqrt5))}{T_L(3/\sqrt5)},\qquad
\varepsilon_L=\frac{1}{T_L(3/\sqrt5)}
=\frac{2}{5^{L/2}+5^{-L/2}}.
$$

分母的闭式由 $T_L((z+z^{-1})/2)=(z^L+z^{-L})/2$ 取 $z=\sqrt5$ 得到。于是 $P1=1$，而 $P$ 在零均值子空间上的范数至多为 $\varepsilon_L$，因为 $|T_L|\le1$ 在 $[-1,1]$ 上成立。这是仅用该谱区间所能保证的最小一致上界。若另一个次数至多为 $L$、在 $3/\sqrt5$ 处也取值 $1$ 的实多项式在 $[-1,1]$ 上的一致范数更小，则两者之差在 $T_L$ 的 $L+1$ 个交替极值点之间至少有 $L$ 个零点，在 $3/\sqrt5$ 处还有一个。$L=0$ 时归一化多项式只能是常数 $1$。

端点集有限，故 $\rho_L>0$，且最远方向存在。取以种子和最远方向为中心的两个开球冠 $A,B$，半径均为 $\rho_L/2$。每个长度至多为 $L$ 的词 $g$ 都使 $gA$ 与 $B$ 不交，否则两球冠中心的角距会严格小于 $\rho_L$。$P$ 是这些词所对应旋转作用的线性组合，因为 $U^j$ 只用长度 $j$ 的词，$U^0$ 是恒等作用。无论系数的符号如何，都有 $\langle P1_A,1_B\rangle=0$。两球冠的归一化面积均为 $a=\sin^2(\rho_L/4)$。减去指标函数的均值后，由柯西–施瓦茨不等式得到

$$
a^2=|\langle P(1_A-a),1_B-a\rangle|
\le \varepsilon_L a(1-a).
$$

因此 $\tan^2(\rho_L/4)=a/(1-a)\le\varepsilon_L$，即得上界。零预算时，种子与其对跖点的角距为 $\pi$，而 $\varepsilon_0=1$。正预算时上界小于 $\pi$。若取等，柯西–施瓦茨取等及中心化内积为 $-a^2$ 会给出几乎处处的等式 $P(1_A-a)=-\varepsilon_L(1_B-a)$。球冠半径小于 $\pi/2$，且这些球冠的中心彼此有别于 $B$ 的中心，故每条 $gA$ 的边界与 $B$ 的边界至多相交于两点。因而在 $B$ 的边界上可选到一个避开所有 $gA$ 边界的点。该点附近，等式左侧局部恒定，右侧却在小圆的两侧取不同值。

上界渐近于 $4\sqrt2\,5^{-L/4}$（弧度）。在 $L=5$ 时它约为 $42.84^\circ$，已能保证优于纯 Clifford 牢笼的覆盖半径 $54.74^\circ$，而有限证书表明单种子在 $L=2$ 就已优于此基准。

**固定起点，均匀选目标**（手工推导）。任取一个固定种子 $x$，记 $C_L(x)$ 为六个 $p=5$ 旋子在至多 $L$ 步内到达的端点集，$\Delta_L(x,y)$ 为目标 $y$ 到该集合的最小角距。令 $\mu$ 为归一化球面积，$H_L(r)=\{y:\Delta_L(x,y)<r\}$，并以 $A=B(x,r)$ 表示半径 $0<r<\pi$ 的开球冠，面积为 $m=\sin^2(r/2)$。记 $F=P1_A$。对旋转词 $g$，有 $1_A(g^{-1}y)=1_{gA}(y)$，所以 $F$ 在 $H_L(r)$ 外为零。词系数可以带符号，球冠也可能重合。$F$ 的均值为 $m$，且 $\|F-m\|_2^2\le\varepsilon_L^2m(1-m)$。在 $H_L(r)$ 上对积分 $m=\int F\,d\mu$ 应用柯西–施瓦茨不等式，再用 $\|F\|_2^2=m^2+\|F-m\|_2^2$ 得到下界。端点数至多为长度至多 $L$ 的约化词数 $(3\cdot5^L-1)/2$，将球冠面积相加便得上界。

$$
\frac{m}{m+\varepsilon_L^2(1-m)}
\le \mu(H_L(r))
\le \frac{3\cdot5^L-1}{2}\,m .
$$

在漏达集上 $F-m=-m$，故 $\mu(S^2\setminus H_L(r))\le\varepsilon_L^2(1-m)/m$。例如在填充卡的 $L=3$，取 $r=30^\circ$，漏达面积至多为 $125(7+4\sqrt3)/3969<44\%$。取任意 $\eta>0$，令 $w_L=\sqrt{L(\log L)^{1+\eta}}$（$L\ge2$）。半径 $5^{-L/2}w_L$ 的漏达面积和半径 $5^{-L/2}/w_L$ 的命中面积均为 $O(w_L^{-2})$，因为 $m\sim r^2/4$。由博雷尔–坎泰利引理，几乎每个 $y$ 的角距最终落在这两个半径之间。精确可达的目标至多可数，故对几乎每个 $y$，$-\log\Delta_L(x,y)/(L\log5)$ 趋于 $1/2$。

**任意半径序列的零–满判据**（手工推导）。固定任意种子 $x\in S^2$。给定任意正半径序列 $(r_L)_{L\ge0}$，允许半径反复增减。令 $E(x;r)=\limsup_{L\to\infty}H_L(r_L)$，即落入无穷多层开球冠并集的目标。则

$$
\mu(E(x;r))=
\begin{cases}
0,&\displaystyle\sum_{L\ge0}5^L r_L^2<\infty,\\
1,&\displaystyle\sum_{L\ge0}5^L r_L^2=\infty.
\end{cases}
$$

收敛时，最终 $r_L<\pi$，将每层至多 $(3\cdot5^L-1)/2$ 个球冠的面积相加，再应用博雷尔–坎泰利引理。发散时，令 $q_L=5^{-L/2}$、$t_L=\min\{1,5^L r_L^2\}$、$s_L=q_L\sqrt{t_L}\le r_L$。若有无穷多个 $t_L=1$，则 $\sum_L t_L$ 发散，否则两级数的尾项相同，仍有 $\sum_L t_L=\infty$。

取任意开球 $B=B(b,R)$，其中 $0<R\le1$，记半径减半的同心开球为 $B'=B(b,R/2)$。对 $0<u\le\pi$，半径 $u$ 的球冠面积介于 $u^2/\pi^2$ 与 $u^2/4$ 之间，且 $\mu(B')\ge\mu(B)/4$。选 $A\ge4$ 使 $4\pi^2/A^2\le\mu(B')/2$，只看 $d_L=Aq_L\le R/8$ 的充分大层。由上面的漏达估计及 $\varepsilon_L\le2q_L$，$H_L(d_L)$ 覆盖 $B'$ 至少一半的面积。

从 $C_L(x)\cap B(b,R/2+d_L)$ 中极大地选取两两角距至少为 $d_L$ 的中心。极大性保证它们的开 $2d_L$ 球冠盖住 $B'\cap H_L(d_L)$。另一方面，它们的开 $d_L/2$ 球冠两两不交，且均在 $B$ 内。比较面积可知所选中心数与 $\mu(B)/d_L^2$ 同阶，上下界常数均为绝对常数。以这些中心画半径 $s_L\le d_L/4$ 的开球冠，得到两两不交的并集 $F_L\subset B\cap H_L(r_L)$，且 $\mu(F_L)\asymp\mu(B)t_L/A^2$。

若 $j<k$，一个粗层 $s_j$ 球冠只会与中心在 $s_j+s_k$ 距离内的细层 $s_k$ 球冠相交。以这些细层中心所作的开 $d_k/2$ 球冠两两不交，且落在以粗层中心为球心、半径 $s_j+s_k+d_k/2$ 的球内。由面积比较，细层球冠数至多为 $C(1+s_j/d_k)^2$。乘以粗层中心数和单个细层球冠的面积，得到

$$
\mu(F_j\cap F_k)\le C\mu(B)
\left(\frac{t_jt_k}{A^4}+\frac{t_k\,5^{j-k}}{A^2}\right).
$$

这里的 $C$ 可取绝对常数。对任意这样的有限尾段 $N\le L\le M$，记 $S=\sum_{L=N}^M t_L$。由 $\sum_{j<k}5^{j-k}\le1/4$（固定 $k$ 对 $j$ 求和），把交叠上界与对角项相加得到 $\sum_{j,k=N}^M\mu(F_j\cap F_k)\le C\mu(B)(S^2/A^4+S/A^2)$。对 $\sum_{L=N}^M 1_{F_L}$ 应用柯西–施瓦茨不等式，尾段并集面积至少为 $c_0\mu(B)S/(S+A^2)$，其中 $c_0>0$ 是绝对常数。固定 $B,A,N$ 令 $M\to\infty$，再令 $N\to\infty$，得到 $\mu(B\cap E(x;r))\ge c_0\mu(B)$。此式对任意这样的 $B$ 成立，而补集若有正面积，其密度点附近的相对命中面积会趋于零。因此 $E(x;r)$ 有满面积。

取 $L\ge2$ 的半径 $q_LL^{-1/2}$，以及对每个正整数 $n$ 取 $q_LL^{-1/2-1/n}$。前者的级数发散，后者收敛。合取这些可数个几乎处处成立的结论，并除去可数的精确轨道（其上 $\Delta_L$ 最终为零），得到固定种子的对数律

$$
\limsup_{L\to\infty}
\frac{-\log(5^{L/2}\Delta_L(x,y))}{\log L}=\frac12
\quad\text{对几乎每个 }y.
$$

特别地，几乎每个目标满足 $\liminf_{L\to\infty}5^{L/2}\Delta_L(x,y)=0$。上文的目标 $t=(3,4,12)/13$ 是从 $\mathbf e_1$ 出发时的例外，余弦亏量给出 $5^{L/2}\Delta_L(\mathbf e_1,t)\ge2/\sqrt{13}$。

**临界尺度与豪斯多夫维数**（手工推导）。对 $\tau,c>0$，令 $E_{\tau,c}(x)=\limsup_{L\to\infty}H_L(c5^{-\tau L})$。零–满判据给出 $\tau\le1/2$ 时满面积，$\tau>1/2$ 时面积为零。在后一情形下，每层至多 $(3/2)5^L$ 个球冠，任取 $s>1/\tau$，从第 $N$ 层起的球冠直径的 $s$ 次幂和随 $N\to\infty$ 趋于零，故维数至多为 $1/\tau$。 求下界时取 $s=1/\tau$，在每层每个中心放半径 $(c/2)5^{-\tau L}$ 的闭球冠。逐层列出这些球冠，每层只有有限个，即使中心重复，半径仍趋于零，且球冠序列的上极限等于逐层并集的上极限。球面是紧度量空间，面积与二维豪斯多夫测度成固定比例，小球面积与半径平方同阶。质量转移原理中取 $g(r)=r^2$、$f(r)=r^s$，比值 $r^{s-2}$ 单调。转移所用的扩大半径是 $(c/2)^{s/2}5^{-L/2}$，其上极限在每个球内都有满面积。由此，原闭球冠的上极限在每个非空开球内有无限的 $s$ 维豪斯多夫测度。它包含于严格不等式定义的 $E_{\tau,c}(x)$。[Beresnevich 与 Velani，Annals of Mathematics 164 (2006)，971–992，§6.1 定理 3](https://arxiv.org/pdf/math/0412141v3#page=21)

$$
\dim_{\mathrm H} E_{\tau,c}(x)=\min\{2,1/\tau\}
\qquad (\tau,c>0).
$$

**固定方向的对数下界**（手工推导）。记 $\Delta_L^{(s)}(y)$ 为目标 $y$ 到 $s$ 个种子的端点集的最小角距，单位为弧度。$s=1$ 取种子 $\mathbf e_1$，$s=6$ 取六个带符号的坐标极点。令 $y_*=(-1,2,2)/3$，$D=5^L$。

两个有理数的非零平方和在每个素数 $p\equiv3\pmod4$ 处的赋值都是偶数。对整数情形，从两个待平方的整数中提出公有的 $p$ 幂后，剩余的平方和模 $p$ 非零，因为 $-1$ 在模 $p$ 下不是平方。在 $2$ 处，除去全部 $2$ 幂后的奇数部分余 $1$ 模 $4$。提出公有的 $2$ 幂后，若只有一个整数为奇数，则平方和余 $1$ 模 $4$，若两个都是奇数，则平方和余 $2$ 模 $8$。清除有理数的分母相当于给平方和乘以一个平方，保留这两项条件。每个负有理数都有有限素位障碍。若它在所有 $p\equiv3\pmod4$ 处的赋值都是偶数，则由素因数分解知，除去因子 $2^{v_2}$ 后得到的带符号奇单位余 $3$ 模 $4$。

对整数 $N\ge1$，令 $\lambda_N=4\operatorname{lcm}(1,\ldots,N)$。若素数 $p\equiv3\pmod4$ 和整数 $e\ge0$ 满足 $p\le N$ 且 $p^e\le N$，则 $p^e$ 与 $p-1$ 互素，且都整除该最小公倍数。由欧拉定理，$5^{\lambda_N}\equiv1\pmod{p^{e+1}}$。若 $2^e\le N$，则 $v_2(\lambda_N)\ge e+2$。恒等式 $v_2(5^{\lambda_N}-1)=2+v_2(\lambda_N)$ 可从奇数指数推出，此时 $5$ 的相应幂余 $5$ 模 $8$，随后指数每加倍一次，赋值就增加一。因此 $(5^{\lambda_N}-1)/4$ 可被 $2^{e+2}$ 整除。

考虑离轴球冠。两种预算的端点在分母 $D$ 下都有整数分子。亏量 $\delta=3D-W$ 严格为正，因为与 $y_*$ 的内积若为 $1$，端点就等于 $y_*$，而它的最简分母 $3$ 不整除 $D$。深度 $6$ 证书所用的正交行要求 $\delta(6D-\delta)$ 是两个整数平方之和。固定 $K\ge1$，取 $L=\lambda_{25K}-2$。对每个 $1\le\delta\le K$，令 $n=25\delta-6$，则 $1\le n<25K$，且

$$
25(6D-\delta)=-n+6(5^{\lambda_{25K}}-1).
$$

为 $-\delta n$ 选取一个有限素位障碍。若见证是奇素数 $p$，则 $p\mid\delta n$，故 $p\le25K$。令 $e=v_p(n)$，即使 $e=0$ 也有 $p^e\le25K$。上式右边模 $p^{e+1}$ 与 $-n$ 同余，乘以 $\delta$ 后与 $-\delta n$ 的赋值相同。这也涵盖 $p=3$ 同时整除两个因子的情形。若障碍在 $2$ 处，则取 $e=v_2(n)$。上式右边模 $2^{e+2}$ 与 $-n$ 同余，乘以 $\delta$ 后仍保留带符号奇单位的模 $4$ 余数。因此 $25\delta(6D-\delta)$ 具有所选障碍。两个整数平方之和乘以 $25$ 后仍是两个整数平方之和，故所有不超过 $K$ 的亏量均被排除。亏量为 $\delta$ 的点到 $y_*$ 的弦长为 $\sqrt{2\delta/(3D)}$，不超过相应角距。于是

$$
\Delta_L^{(s)}(y_*)\ge\sqrt{\frac{2(K+1)}{3D}}
\qquad (L=\lambda_{25K}-2,\ s\in\{1,6\}).
$$

对单种子的南极方向，在纬圈方程中代入 $m=4j+1$ 和 $w=(5^L-1)/4$。要求成为两平方和的整数是 $m(w-j)$。对 $J\ge1$ 取 $L=\lambda_J$，由上文关于正偶数深度的论证排除 $j=0$。对每个 $1\le j\le J$，为 $-j$ 选取一个障碍。若见证是奇素数 $p$，取 $e=v_p(j)$。关于 $5^{\lambda_J}$ 的同余式给出 $w-j\equiv-j\pmod{p^{e+1}}$，而 $m=4j+1$ 不被 $p$ 整除。若障碍在 $2$ 处，取 $e=v_2(j)$。此时 $w-j\equiv-j\pmod{2^{e+2}}$，乘以 $m\equiv1\pmod4$ 保留带符号的奇单位。上述纬圈均为空，故首个有端点的指标满足 $m_{\min}\ge4J+5$，从而

$$
\Delta_L^{(1)}(-\mathbf e_1)\ge 2\sqrt{\frac{4J+5}{D}}
\qquad (L=\lambda_J).
$$

仅凭这些下界，已知上述各角距乘以 $5^{L/2}$ 的上极限为无穷大。为求对数尺度下的常数，由素数定理有 $\log\operatorname{lcm}(1,\ldots,N)=\sum_{p^k\le N}\log p\sim N$，其中对数取自然底。因此离轴方向所取的预算满足 $\log L\sim25K$，南极方向所取的预算满足 $\log L\sim J$。可得

$$
\limsup_{L\to\infty}\frac{5^{L/2}\Delta_L^{(s)}(y_*)}{\sqrt{\log L}}
\ge \sqrt{\frac{2}{75}}\quad (s\in\{1,6\}),\qquad
\limsup_{L\to\infty}\frac{5^{L/2}\Delta_L^{(1)}(-\mathbf e_1)}{\sqrt{\log L}}
\ge4.
$$

**最坏方向的渐近问题（OPEN）。** 覆盖半径不小于任一固定目标的角距，因此两种覆盖半径都不满足 $O(5^{-L/2})$。两种覆盖半径的最优衰减指数，以及单种子覆盖半径和取等方向对任意预算的公式，在此仍是开放问题。
:::

只用四分之一圈门时，指针停留在八面体的六个极点。两类门混用时，取一对总长相同、端点已对齐的球腰路线作为目标。按端点输运模型，把一次转弯路线的指针校准为 $j$，共同轴取 $i$。两次转弯路线的相对自旋为 $(180-19i)/181$，将 $j$ 共轭为 $P=(0,32039,-6840)/32761$。无论次臂给出目标还是候选指针 $Q$，观测者读出轴向分量 $A=i\cdot Q$ 与配对余弦 $C=j\cdot Q$。

将门预算全部放在次臂。四分之一圈门只作带符号的坐标置换，每次 $p=5$ 门至多给分母引入一个因子 $5$。因此约分后分母含 $181$ 的目标余弦无法由有限门词精确给出。若四分之一圈门不限次数、$p=5$ 门至多用四次，候选指针可写作 $(X,Y,Z)/625$。枚举 $X^2+Y^2+Z^2=625^2$，在各轴向限额下最小化 $|32761Y-625\cdot32039|$。表中三个整数三元组都可由允许的门词实现。例如先用四分之一圈门把 $j$ 转到 $i$，再依次施加 $1-2j,1+2i,1-2j,1+2k$，便得到最后一行的指针。

| 轴向限额 $\tau$（$\lvert A\rvert\le\tau$） | 达到最小值的 $(X,Y,Z)$ | 最小余弦差 |
| --- | --- | --- |
| $0\le\tau<12/625$ | $(0,600,-175)$ | $14711/819025$ |
| $12/625\le\tau<41/625$ | $(12,609,-140)$ | $72926/20475625$ |
| $41/625\le\tau$ | $(41,612,-120)$ | $25357/20475625$ |

若两种情形下报告的 $A,C$ 都可各自偏移至多 $\epsilon_A,\epsilon_C$，就取 $\tau=2\epsilon_A$ 查表。恰在 $2\epsilon_C$ 小于表中的最小差时，才能保证区分。擦去 $A$ 后，余弦误差达到 $25357/40951250$ 就可造成同读。精确保留 $A$ 时，所需的余弦误差是这个值的 $367775/25357$ 倍。目标与表中最后一个指针的 $k$ 分量均非零，所以各自与 $i,j$ 构成的实 Gram 矩阵都满秩。[整数球面枚举与见证门词的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/waist-axial-frontier.md)

`MODEL` 在两种情形中，设每对指针都在输运后共用一个绕 $i$ 的零点时钟转角。经典 RH 给出 $\rho=1/2+i\gamma$，故 $2^{\rho-1/2}$ 是单位相位，对应转角 $\gamma\log 2$。绕轴同转保持 $A,C$，擦去零点高度标签后，这些成对读数的误差门槛仍成立。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

实验卡的墨色虚线用上面的模方 $13$ 旋子一步到达 $t=(3,4,12)/13$。给这一个门配上免费的 Clifford 转动，能否合成每个最简分母为 $13$ 的点？为此先求同一素数的完整字母表能到达哪些点。

**奇素数的分母规律**（手工推导）。对任意奇素数 $p$，取模方为 $p$ 的整四元数，认同 $q$ 与 $-q$。若 $p\equiv1\pmod4$，取虚部三个坐标全偶的代表元。若 $p\equiv3\pmod4$，取这三个坐标全奇的代表元。这样得到的完整字母表 $A_p$ 有 $p+1$ 个字母。仍从 $\mathbf e_1$ 出发，Clifford 转动免费，每用一个字母计一门。有理单位向量的最简分母若是 $D=p^L$（$L\in\mathbb Z_{\ge0}$），恰需 $L$ 门，其他分母的点无法精确到达。记 $\chi=\left(\frac{-1}{p}\right)$，深度 $L\ge1$ 的球面点数为

$$
6(p-\chi)p^{L-1}.
$$

雅可比四平方公式 $r_4(n)=8\sum_{d\mid n,\ 4\nmid d}d$ 在 $n=p$ 时给出 $8(p+1)$ 个计符号、计顺序的四元组。模四可知恰有一个坐标的奇偶性与其余三个不同。按坐标对称性，其中四分之一把这个坐标放在实部，再认同正负号就得到 $p+1$ 个字母。公式及出处见 [§23.5.1.1](ch23-s05-quaternion-diophantine-skeleton.md#sec-ch23-5-1-lipschitz-hurwitz-jacobi)。

在 $\mathbb F_p$ 上，四元数代数同构于二阶矩阵代数，四元数共轭对应古典伴随矩阵。取 $a^2+b^2=-1$，这样的 $a,b$ 存在，因为平方剩余集合（含零）与它在 $s\mapsto-1-s$ 下的像各有 $(p+1)/2$ 个元素，必有交集。令

$$
i\longmapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},
\qquad
j\longmapsto\begin{pmatrix}a&b\\b&-a\end{pmatrix}.
$$

这两个矩阵满足四元数关系，$I,i,j,ij$ 在线性迹配对下彼此正交且自配对为 $\pm2$，故给出同构。每个字母的模方都是 $p$，故其矩阵的行列式模 $p$ 为零。四个整四元数坐标又无法同时被 $p$ 整除，否则模方会被 $p^2$ 整除。因此模 $p$ 的秩为一。若 $q,r$ 的核线相同，则 $q\bar r\equiv0\pmod p$，因为 $\bar r$ 的像就是 $r$ 的核。于是 $q\bar r/p$ 是整四元数，模方为 $1$。模二时所有字母同为 $1$ 或同为 $i+j+k$，两者的平方都为 $1$，而共轭在模二时保持各坐标。故 $q\bar r/p\equiv1\pmod2$，在模方为 $1$ 的整四元数中只有 $\pm1$ 满足这个条件，所以 $q=\pm r$。因此 $p+1$ 条核线各出现一次。

设 $X/D$ 是正深度的本原点，$D=p^L$。把 $X$ 看作纯虚四元数。由本原性和 $X^2=-D^2$，它模 $p$ 是非零幂零矩阵。令 $M$ 为 $X\mapsto qX\bar q$ 的整数三阶矩阵。模 $p$ 时 $MX=0$ 等价于 $X$ 保持 $\ker q$，因为 $\operatorname{im}\bar q=\ker q$。非零二阶幂零矩阵只保持自己的核线，故恰有一个字母满足这个条件。

这个字母实际消去分母中的一整层。由模方的乘法性，$MM^{\mathsf T}=p^2I$。模 $p$ 时 $M$ 的行空间中任意两向量的点积都为零。三维非退化点积空间中，这样的子空间包含于自身的正交补，维数至多为一。取 $M$ 第 $s$ 行的转置 $h$，使 $h\not\equiv0\pmod p$。这样的行存在，因为有无迹矩阵不保持 $\ker q$。向量 $X$ 模 $p$ 长度平方为零且正交于 $h$，所以两者张成的空间维数也至多为一。写 $X=uh+pT$，其中 $p\nmid u$。有 $h\cdot h=p^2$ 且 $Mh=p^2\mathbf e_s$。展开得

$$
D^2=u^2p^2+2up\,h\cdot T+p^2T\cdot T.
$$

因为 $p^2\mid D^2$、$p\nmid 2u$，所以 $h\cdot T\equiv0\pmod p$。每行模 $p$ 都是 $h^{\mathsf T}$ 的倍数，故 $p\mid MT$，从而 $p^2\mid MX$。逆门至多把分母乘以 $p$，故约分后的分母恰为 $D/p$。其余 $p$ 个字母给出分母 $pD$。

在轴极点，$X^2=-I$ 模 $p$ 有 $1+\chi$ 条特征线，恰是 $X$ 保持的直线。相应的门给出整单位向量。模二时四元数乘法可交换且 $q\bar q\equiv1$，故 $M\equiv I\pmod2$，所得极点仍在同一坐标轴上。只有 $p\equiv1\pmod4$ 时才有这样的门，此时 $w$ 为奇数。若极点翻转，则 $qX=-Xq$，由纯虚部 $2wX=0$ 得到 $w=0$，矛盾。因此这些门都固定极点。特别地，$p=3$ 的四个字母是 $\pm i\pm j\pm k$ 的整体符号类，每个极点的四个门都升层。

每个正深度点的唯一下降门确定了前驱及其逆门，所以去掉极点自环后，字母表给出以六个极点为根的树。每根有 $p-\chi$ 条升层边，此后每点有 $p$ 条。Clifford 共轭保持字母表，因此可将词中的 Clifford 转动移到起点，选取任一极点。反转逐层下降的路径即给出 $L$ 门合成，而每门至多将分母乘以 $p$，所以 $L$ 门也是下界。

**实验卡上的模方 $13$ 旋子。** $p=5$ 的六个字母可由一个字母经 Clifford 共轭得到。$p=13$ 的完整字母表有六个轴向字母 $3\pm2i,3\pm2j,3\pm2k$ 和八个体对角线字母 $1\pm2i\pm2j\pm2k$，各符号独立。对实验门 $q=2+2i-j+2k$ 免费左乘 $j$，得到 $jq=1+2i+2j-2k$。对 $jq$ 作 Clifford 共轭可得到任一体对角线字母，每次只用一个 $q$。反过来，把每个 $q$ 写成 $j^{-1}(jq)$，再利用 Clifford 共轭置换这八个字母的性质，将所有免费转动移到起点。因此，至多使用 $L$ 个实验门所到达的点，恰好是从六个极点出发使用至多 $L$ 个体对角线字母所到达的点。

每个极点只有绕自身轴线的两个字母给出自环，故八个体对角线字母全都升层。到达正深度点所用的门，其逆门也是这八个字母之一，所以每个已到达的点仍有唯一下降门和七个升层门。从根到任一点的路径唯一，删掉的边无法靠绕行补回。因此在最简分母为 $13^L$ 的一层（$L\ge1$），实验门加免费 Clifford 恰能到达 $48\cdot7^{L-1}$ 个点，完整字母表能到达 $72\cdot13^{L-1}$ 个点。例如，$R_{3+2j}(i)=(5i-12k)/13$ 的唯一入边使用轴向字母，所以 $(5,0,-12)/13$ 用实验门加 Clifford 无论多少步都无法精确到达。最简分母含 $5$ 的点在这个门系中也无法精确到达。

**两种素数门的预算算例。** 取等长、同速且登记了端点和末端标架的两条球腰路线。在一次转弯的末端标架中，以共同法向 $i$ 和参考指针 $j$ 表示两路读数。两次转弯的相对自旋为 $(180-19i)/181$，共轭把 $j$ 送到 $w=(0,32039,-6840)/181^2$。在记忆投影模型中，窗口 $\mathbb Ri$ 给两个指针相同的份额 $(0,1)$，而 $i,j,w$ 的实 Gram 行列式是 $(6840/181^2)^2$，秩为三。 [记忆投影模型](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md#def-ch38-memory-schur-spacetime-split)

固定前两支向量为 $i,j$ 时，第三支单位指针 $v=(v_i,v_j,v_k)$ 的实 Gram 行列式为 $v_k^2$（`ARGUED`）。只许六个模方 $5$ 的字母 $1\pm2i,1\pm2j,1\pm2k$ 作共轭。$1+2i$ 将 $j$ 送到 $u=(0,-3,4)/5$，记忆份额仍为 $(0,1)$，但 Gram 行列式从 $0$ 变为 $16/25$，秩从二变为三。另一对 $u,w$ 的记忆份额与秩都相同，$w$ 的行列式为 $46785600/1073283121$。从 $j$ 出发，每次共轭至多在分母再引入一个 $5$，故 $u$ 所在轨道只含分母为 $5$ 的幂的点，而 $w$ 的最简分母为 $181^2$。这两对指针表明，记忆份额与实 Gram 秩的联合等价和模方 $5$ 旋转器的轨道等价互不蕴含。

<a id="ch30-waist-axial-share"></a>

**离轴的单一份额。** 改取 $n=(3,1,-3)$。每个非平凡零点 $\rho=1/2+i\gamma$ 给出单位相位 $5^{\rho-1/2}=e^{i\gamma\log5}$。用这个相位加上一个共同角偏移来旋转 $n^\perp$ 内的一对正交单位测量轴，同时读取两路单位增益的投影平方。两项相加恰为已安装单位指针 $x$ 在 $n^\perp$ 内的投影长度平方，逐次消去相位。对非空有限零点带用总和为一的非负权重平均，再从 $1$ 减去平均值，得到 $\Phi_n(x)=(n\cdot x)^2/19$（`ARGUED`）。最终只保留这一标量。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

两种路线的拟合可分别选定安装。允许用 $1\pm2i\pm2j\pm2k$ 和 $13\pm2i\pm2j\pm2k$ 作共轭，各符号独立，模方分别为 $13$ 和 $181$。保向的带符号坐标置换免费。令 $D$ 为 $x$ 的坐标最简分母，写 $Dx=(a,b,c)$。若 $p=13$ 或 $181$ 整除 $D$ 且 $n\cdot Dx\equiv0\pmod p$，则 $b\equiv3(c-a)$，由单位长度条件得 $(10a-9c)^2\equiv-19c^2\pmod p$。$-19$ 在两素数下都是非平方，故 $a,b,c$ 均被 $p$ 整除，违背 $D$ 的最简性。因此 $\Phi_n(x)$ 的既约分母中这两个素数的指数恰为 $D$ 中的两倍。模方 $181$ 的门及其逆门各至多把 $D$ 的 $181$ 指数提高一，其余许可操作保持该指数。两条路线的起始指数为 $0$ 和 $2$，同报要求两份安装合计至少使用两次模方 $181$ 的门（`ARGUED`）。

在每个安装词的每个前缀（含空词），对两支登记指针同时施加该前缀，以所得两个最简分母的最小公倍数计上限。每份安装至多用一次模方 $181$ 的门时，精确有限枚举给出的首次同报上限为 $5{,}536{,}609$。唯一公共份额为 $207018083463129/507758928862939$。例如，达到该份额的一对安装指针具有共同分母 $5169541$，分子分别为 $(4095228,3136011,344524)$ 和 $(-12516,3749643,-3558676)$，张成两条不同的直线。若两份安装合计至多用一次该门，同一上限下最小读数差为 $828512/3004490703331$（`NUM`）。[精确门词、指针和有限枚举证书](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/mounted-share-prefix-cap.md)

当每次曝光的两个原始通道都容许任意绝对值至多为 $\eta$ 的加性误差且读数不截幅时，归一化平均后的份额误差至多为 $2\eta$。各次曝光的两通道若有相同误差，即可达到这个界。在上述前缀上限和合计至多一次模方 $181$ 门的限制下，两种拟合的报告区间在 $4\eta$ 达到最小差时首次相交。因此恰在 $\eta<207128/3004490703331$ 时可保证分辨。这个界针对独立选择安装后各自报告的一个份额。下面的缺弧检验使用共安装、共钟的三个带标签读数，误差逐个加权和计量。

从有符号坐标极点出发，恰用两次体对角线门 $13\pm2i\pm2j\pm2k$，并令两门之间恰有 $17$ 个模方 $5$ 的字母。免费 Clifford 转动统一移到词首，再检查中段有无相邻互逆字母。费用计全词的模方 $5$ 字母。合成 $w$ 或 $-w$ 时，若允许中段抵消，最低费用为 $20$。若禁止中段抵消，最低费用为 $22$。因此预算 $21$ 留下一个缺弧。作为对照，$(-29404,-7023,-12624)/181^2$ 的最简分母与相应的实 Gram 秩都相同，只用中段的 $17$ 个字母便可达到。

逆向从 $w$ 出发，至少先走三个模方 $5$ 的字母，才能用一个模方 $181$ 的门将分母中的 $181$ 次数降一。两个体对角线门之间的分母为 $181\cdot5^e$。在 $e>0$ 处，唯一下降门使支路成树。留在 $e=0$ 的字母组成环，禁止立即回头便固定了沿环的方向。对长度 $17$，逐环数步得出首尾至少共需五个模方 $5$ 的字母。

若要用零点钟检验这个缺弧，令目标参照与待测指针共用安装、相位原点 $\alpha$ 和刻度 $b$，满足 $|T\log(b/181)|\le1$。经典 RH 定理给出黎曼 $\zeta$ 函数的非平凡零点 $\rho=1/2+i\gamma$。取 $T=10^{18}$，对 $0<\gamma\le T$ 的零点按重数逐个以 $\alpha+(\gamma/2)\log b$ 绕 $i$ 转动。沿 $j,k,(3j+4k)/5$ 三条已标记的轴分别累加投影平方，每项权重为 $1/T$。记 $D=181^2 5^{21}$。每个和的绝对误差至多为 $1/(400D)$ 时，共钟的两份报告足以区分 $w$ 与预算 $21$ 下任何符合中段规则的制备。 [经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [门词证书与尖截断误差界的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/waist-gap-budget-21.md)

**跨素数修补的算例（手工推导 / CERT）。** 现在取 $p=181$，在完整的 $182$ 个字母中删去六个轴向字母及 $9+6i-8k$ 的 $24$ 个 Clifford 共轭，保留其余 $152$ 个字母，并允许使用模方 $5$ 的六个字母。两臂从有符号坐标极点出发，Clifford 免费。等长、同端点、共用时钟的腰面路线在配准后给出 $j$ 与 $t=(32039j-6840k)/32761$。两指针垂直于共同法向 $i$，记忆投影份额均为 $(0,1)$，三向量 Gram 行列式为 $46785600/1073283121$。

即使允许任意多次保留的模方 $181$ 转动，两臂合计仍至少需要两次模方 $5$ 转动才能精确复现该赤道线重叠。有限交换表的 $1092$ 个乘积满足 $ag=\pm g'a'$，其中 $a,a'\in A_{181}$、$g,g'\in A_5$。模方 $5$ 的转动保持 $181$ 的分母指数。因此把一次模方 $5$ 门沿树的唯一下降路径推向祖先时，交换后的 $a'$ 也必是原侧唯一的下降门，已可达的祖先仍可达。目标最简分母为 $181^2$ 且其下降门 $9+10i$ 已删除，故一次模方 $5$ 门若能达到 $t$，可缩减为两次保留的 $181$ 门后接一次 $5$ 门。六个逆向 $5$ 门中，仅 $1\pm2j$ 保持分母 $181^2$，其前像的下降词分别是两次 $9-6i\pm8k$，同属删除类。纯保留 $181$ 词的正深度点的分子模 $181$ 三坐标均非零，故仅赤道极点可作为另一臂。共用 Clifford 配准及指针反向可将具有目标重叠的两臂化为 $(j,t)$。相反，从 $-j$ 依次施加 $7-8i+2j+8k,\ 1+4i-8j+10k,\ 1-2k,\ 1-2j$ 恰好到达 $t$。[交换表、祖先路径与四门见证的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/cross-prime-repair.md)

**实际零点上的读数（MODEL）。** 以经典 RH 为输入（[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)），让两条赤道线共用绕 $i$ 的相位 $\phi_0+2\gamma\log(P/Q)$，在整个零点平均中固定同一个已标识的失效通道，$P>Q$ 是 $2,3,5$ 中其余两个素数，$\phi_0$ 固定但未知。每次曝光只保留赤道面内一对正交光阑的两组无序平方投影，同次四个读数共用正增益 $g$ 与偏移。设 $H$ 为两组总读数差的绝对值，$J^2$ 为两组各自的臂间读数差平方和的两倍。若两线相对角为 $\alpha-\beta$，令 $c=|\cos(\alpha-\beta)|$、$d=|\sin(\alpha-\beta)|$、$\Sigma=\alpha+\beta+2\phi$，则 $H=2gc|\cos\Sigma|$、$J=2gd|\sin\Sigma|$。二值记录 $H\ge J$ 无须恢复组内或组间次序。按重数计入高度 $T$ 以下的全部正零点纵标，由固定非整数有理数 $(P/Q)^{4m}$（$m\ge1$）的 Landau 和估计，$\Sigma$ 渐近均匀，故比较频率趋于 $(2/\pi)\arcsin c$。腰面算例给出 $(2/\pi)\arctan(32039/6840)\approx0.866098333147$，而同样具有 Gram 秩三的 Clifford 指针对 $(j,k)$ 给出零。[无序光阑恒等式与极限的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/cross-prime-repair.md#2-unordered-aperture-readout)

前面的密度论证仍适用于模方 $13$ 的实验门与模方 $181$ 的保留字母（例如 $7+8i+8j+2k$），故这些精确不可达的点都能被任意逼近。允许偏离赤道时，不能从精确障碍推出不限词长的正误差阈值。随着门数上限增加，球面上各点到可达集的最大角距离会缩小，其精确速率仍待分析。

**覆盖半径的指数衰减**（手工推导）。令 $\rho_L$ 为这套实验门加免费 Clifford 在预算 $L$ 下的球面覆盖半径。对每个整数 $L\ge0$，端点总数是 $N_L=6+\sum_{j=1}^{L}48\cdot7^{j-1}=8\cdot7^L-2$，零预算时恰为六个极点。以这些端点为中心、半径为 $\rho_L$ 的球冠覆盖整个单位球面，每个球冠占球面面积的 $\sin^2(\rho_L/2)$。因此 $N_L\sin^2(\rho_L/2)\ge1$。结合下述谱估计，存在只依赖这八个字母的常数 $0<\eta<1$，使得

$$
2\arcsin(1/\sqrt{N_L})\le \rho_L\le 4\arctan(\eta^{L/2})\qquad(L\ge0).
$$

将每个字母 $1+bi+cj+dk$ 除以 $\sqrt{13}$，其中 $b,c,d\in\{-2,2\}$。它在 $\mathrm{SU}(2)$ 中的矩阵是 $\frac{1}{\sqrt{13}}\begin{pmatrix}1+b\mathrm{i}&c+d\mathrm{i}\\-c+d\mathrm{i}&1-b\mathrm{i}\end{pmatrix}$，矩阵元都是代数数。共轭同时反转三个符号，给出四对互逆字母。每个字母的特征值为 $e^{\pm\mathrm{i}\theta}$，其中 $2\cos\theta=2/\sqrt{13}$。若 $\theta/\pi$ 有理，两特征值都是单位根，故其和及和的平方 $4/13$ 都是代数整数。但有理代数整数必为整数，矛盾。因此每个字母的幂在绕自身旋转轴的圆群中稠密。生成群的闭包包含绕两条不平行轴的圆群。它们的无穷小方向及李括号张成全部纯虚四元数，故闭包是 $\mathrm{SU}(2)$。

在取归一化 Haar 测度的群上，令 $(Af)(h)=\frac18\sum_g f(g^{-1}h)$，求和遍历这八个字母。按 Bourgain–Gamburd 第 1 定理及其脚注 1，代数矩阵元与上述拓扑稠密性保证 $A$ 在零均值子空间的谱上端严格小于 $1$。因为 $A$ 自伴且范数不超过 $1$，$P=(I+A)/2$ 为正算子，在零均值子空间上的范数可由某个 $0<\eta<1$ 控制。对任意球面种子 $x$，轨道映射 $h\mapsto h\cdot x$ 将 Haar 测度推为归一化球面面积，函数拉回保持均值与 $L^2$ 范数，并与字母的作用相容。因此同一个范数界也适用于球面上的 $P$。[Bourgain–Gamburd, *A Spectral Gap Theorem in SU(d)*，第 1 定理及脚注 1](https://arxiv.org/pdf/1108.6264v1#page=2)

沿用上文的两个开球冠。对任意单个种子，记八字母端点集的覆盖半径为 $r$，并取分别以种子和最远方向为中心、半径为 $r/2$ 的开球冠 $B,C$。$P^L$ 中每一项至多使用 $L$ 个字母，任何这样的词 $g$ 都使 $gB$ 与 $C$ 不交，故 $\langle P^L1_B,1_C\rangle=0$。两个球冠的归一化面积都是 $a=\sin^2(r/4)$。指标函数去均值后，由柯西–施瓦茨不等式得 $a^2\le\eta^L a(1-a)$，即 $\tan^2(r/4)\le\eta^L$。这个上界对任意单个种子都成立。六极端点集包含从 $\mathbf e_1$ 出发的全部端点，因此也满足此上界。

随 $L\to\infty$，上下界给出 $-\log\rho_L=\Theta(L)$。这八个字母的最优衰减指数仍待确定。

::: {.viz src="arc-completeness-missing-gap-sandbox" preset="missing-odd-prime-clifford-24-cage" height="540"}
**仅用 $p=2$ 的二十四转动 Clifford 牢笼（`missing-odd-prime-clifford-24-cage`）。** 这张卡舍去全部六个 $p=5$ 旋子，只用三轴 $p=2$ 四分之一圈旋子。两站之间若有新的轨道点，紫色也标示正在转动中的点，端点计数仍取上一整数站。词长不限时共有 `24` 个射影转动，从 $\mathbf e_1$ 出发只有 `6` 个轴极点。最近的极点与墨色目标环 `[0:3:4:12]` 仍相隔 $22.6199^\circ$，夹角余弦为 `12/13`（蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 锚定 [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) 及 [`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals)）。
:::

第四张卡用两种模式分别展示第 I 类和第 II 类退化（`MODEL` 与 `NUM`）。

- **第 I 类缺口（缺共轭伴生半弧 $\Gamma_-$）**。纺锤把[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)至[§30.5](ch30-s05-minimal-arc-rational-path-integral-and-volume-clock-duality.md)中的两条路径合并，以此表示伴生弧的缺失。当 $0<\nu\le 1$ 时，模型保留两条路径，相位差为 $\Delta\Phi=2\arctan\nu$。开口 $\nu$ 趋于零时，归一化腰半径 $R=2\nu/(1+\nu^2)$、立方体积代理量 $\widetilde V=R^3$ 和格拉姆行列式 $R^2/4$ 均趋于零。$\nu=0$ 时两条路径合为一条，路径间的相位差无定义。梯度沿任意链求和仍等于端点之差，沿任意闭链求和仍为零（[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)）。
- **第 II 类缺口（缺横向正交圆弧 $q_{1/2}$）**。同轴模式只保留绕 $x$ 轴的两个 $p=5$ 转动。从 $\mathbf e_3$ 出发，任意门词的终点都在 $x=0$ 上。两个转动彼此可交换，任取三个轨道点，其向量共面，格拉姆行列式为零。同轴旋子的流群运算也留在同一单轴子群内（[`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)）。

::: {.viz src="arc-completeness-missing-gap-sandbox" preset="missing-transverse-and-conjugate-collapse" height="540"}
**同轴轨道与共轭纺锤（`missing-transverse-and-conjugate-collapse`）。** 只保留绕 $x$ 轴的旋子时，从 $\mathbf e_3$ 出发的轨道落在青色大圆 $x=0$ 上。任意词长下，轨道点到目标 `[0:3:4:12]` 的角距至少为 $\arcsin(3/13)\approx13.34^\circ$。在完整实验室中切换到共轭模式，将纺锤开口 $\nu$ 调至零，立方体积代理量 $\widetilde V$ 与格拉姆行列式归零，青色弧与品红伙伴合为弦上的一条路径。Lean 锚点分别描述正交与退化的格拉姆情形（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)）。
:::

第四张卡切到共轭弧模式时，纺锤越缩越细，轴上的弦长始终为 $2$（按渲染缩放前的坐标）。弧高为 $S=S_0R$，其中 $S_0=\sqrt{2}-1$，$R=2\nu/(1+\nu^2)$，$0\le\nu\le1$。各站显示的 $\widetilde V=R^3$ 是无量纲的腰半径比的立方。在 $0\le S\le S_0$ 的全范围内，舞台对有理化的圆弧剖面采样。在 $S=0$ 时，剖面退化成弦。只有 $S>0.004$ 时才绘制纺锤的体网格。当 $0<S\le 0.004$ 时，较细的品红伙伴叠绘在青色弧线上。[实验源码](https://github.com/the-omega-institute/trureturing-books/blob/c813a9449b5bcf3145c3046115267490ea6e0eee/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js#L946-L1009)

**理想圆弧旋转体的体积**（手工推导）。 在 $0<S\le S_0$ 时，令 $a=(1+S^2)/(2S)$、$b=(1-S^2)/(2S)=a-S$。理想圆弧绕弦旋转，在 $|x|\le1$ 处切出的圆盘半径为 $h(x)=\sqrt{a^2-x^2}-b$。展开 $h^2$，用 $\int_{-1}^1\sqrt{a^2-x^2}\,dx=b+a^2\arcsin(1/a)$，得到体积

$$
V(S)=\pi\int_{-1}^1 h(x)^2\,dx
=\pi\left[2a^2\bigl(1-b\arcsin(1/a)\bigr)-\frac{2}{3}\right].
$$

由 $h^2+2bh=1-x^2$ 和 $S\,db/dS=-a$，在弦内点有 $S(\partial h/\partial S)/h=a/(h+b)$。因 $0<h\le S$，该比值至少为 $1$（仅在中点取等），且严格小于 $a/b=(1+S^2)/(1-S^2)\le\sqrt{2}$。对体积积分求导，$d\log V/d\log S$ 恰为这个比值按 $h^2\,dx$ 加权平均后的两倍，故严格介于 $2$ 与 $2\sqrt{2}$ 之间。从 $S$ 积到 $S_0$，对每个 $0<R<1$ 均有 $R^3<R^{2\sqrt{2}}<V(S_0R)/V(S_0)<R^2$。

将半径式有理化得 $h/S=(1-x^2)/[S(\sqrt{a^2-x^2}+b)]$。当 $S\to0^+$，分母在整条弦上一致趋于 $1$，所以 $V(S)/S^2\to\pi\int_{-1}^1(1-x^2)^2\,dx=16\pi/15$，并可连续延拓为 $V(0)=0$。例如 $\nu=1/3$ 时，$R=3/5$，站点读数为 $0.216$，圆弧旋转体的归一化体积约为 $0.349613$。

最后看多胞拼接网上的**第 IV 类缺口（局部跨胞桥接圆弧的输运减弱）**。第五张实验卡保留六角环和枢纽 $0$，把有向边 $3\to4$ 的势差从 $-3$ 调为 $-3\lambda$。其余边沿环合计为 $3$。按 $0\to3\to4\to0$ 绕行三角面，三条边依次为 $2,-3\lambda,1$，所以三角边界与外环均有有向和 $H=3(1-\lambda)$。在 $\lambda=0$ 时，经枢纽走 $3\to0\to4$ 的边和仍为 $-3$，而整张七顶点单纯形对每个 $\lambda$ 都满足 $d_2d_1e=0$。[闭链和公式](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)适用于顶点势差，[二上链正合公式](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)适用于整张单纯形。要计算删边后的 Betti 数或 [Atlas DAG 可达性](ch39-s38-omega-math-recompilation-and-self-referential-atlas-closure.md#sec-ch39-8-2)，须另行指定删除的面或依赖边。例如在十二节点图谱中，即使删去 $6\to7$，从节点 1 出发仍可循 $1\to3\to4\to7$ 抵达节点 7。


**算例（模型与手工推导）。** 取端点对齐、等时的两条腰面历史，初始旋子为 $(745+144i)/\sqrt{575761}$ 与 $(756+65i)/\sqrt{575761}$。用[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)写非平凡零点为 $\rho=1/2+i\gamma$。在同一素数 $p$，假设两臂的共同钟相因子是 $e^{i(\phi+\gamma\log p/2)}$，桥接缺量只给第二臂乘上 $(1-iH/57)/(1+iH/57)$。取 $\lambda=3/4$，并选共同钟相使闭合时的第二臂沿 $75+77i$，则缺量 $H=3/4$ 时该臂沿 $77+75i$。第一臂始终沿 $(180+19i)(75+77i)$。

两臂各遍历全部 $64$ 个原生地址 $q\mapsto Lq\bar R$。其中 $L,R$ 各取八个旋子 $(1\pm i\pm j\pm k)/2$ 之一，三个符号独立。在单位增益下读出 $I=(\operatorname{Re}(Lq\bar R))^2$，将 $128$ 个读数汇成无标签多重集。第二臂实部与虚部的交换恰好置换其读数，所以两种准备给出相同的池。设两臂遍历时共用一个正乘性增益，原始强度 $Y$ 无加性误差且未经截幅。用池均值的四倍 $\hat g=4\overline Y$ 估计增益，取 $I=Y/\hat g$ 并以 $F=64\overline{I^2}-9$ 选址。单位增益时 $\overline Y=1/4$，故 $\hat g=1$。令 $u=(1+i+j+k)/2$，当 $F<0$ 时，保留 $(L,R)=(u,u)$ 的两个读数作为无序对。当 $F\ge0$ 时改取 $(u,\bar u)$。本例中 $F<0$，第二臂的标记读数从 $5625/11554$ 变为 $5929/11554$，第一臂的读数相同。无序对因此分开闭合与这个缺量。两臂可先暂存候选地址读数，再按完整池选址。

这对标记还给出缺量的大小。对本例的两个标记值取 $w=2I-1=\cos(2\theta)$。两旋子的倍角都在正弦同号的半圆上，因此倍角间距是 $d=|\arcsin w_1-\arcsin w_2|$。代入缺量准备的两个读数，得 $d=2\arctan(19/180)+4\arctan(1/76)$，反解 $H=57\tan((d-2\arctan(19/180))/4)=3/4$。选址规则利用相同的几何条件。$F$ 的符号保证至少一臂在未读坐标上的绝对值不小于 $1/\sqrt 2$，而两臂的倍角间距小于 $\pi/4$，所以两臂在未读坐标上同号。[推导与复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/adaptive-bridge-address.md)

**两高度共钟的无标签算例。** 上例用标记辨认 $H=3/4$。若只需区分闭合 $H=0$ 与完全衰减 $H=3$，可改用同一对腰面自旋及同一个 Cayley 乘子，在最先两个正零点高度各遍历 $64$ 个地址，取 $p=2$。每种拟合可自行选取 $\phi$，但两臂、两次遍历均共用此原点。各臂的增益在一次遍历中为常数且为正，总增益 $g$ 在两次遍历间固定，公共偏置 $b$ 在整个拟合中固定。每个地址将两臂的加权平方读数求和再加 $b$，保存全部 $128$ 个值的无标签多重集。

写 $L=(1+ai+\ell j+ck)/2$、$R=(1+di+ej+fk)/2$，六个符号独立。当 $d=1$ 时，第二臂改用左门 $-aLi$。两臂的自旋均再乘预设相位 $e^{im\pi/8}$，其中 $m=2\,1_{\{e=1\}}+1_{\{f=1\}}$。设 $z_1,z_2$ 为加入预设相位前的倍角相位，$w,1-w$ 为本次遍历的归一化增益。令 $v=wz_1-d(1-w)z_2$，$C+iS=e^{im\pi/4}v$。每个右门的八个合计读数为两项 $b$、各一项 $b+g(1\pm C)/2$、各两项 $b+g(1\pm S)/4$。因此干净报告的最小值为 $b$，均值为 $b+g/4$。将最大的十六项 $Y$ 变换为 $2(Y-b)/g-1$，就得到四个复向量在四条相隔 $\pi/4$ 的直线上的绝对投影。

若两个端点给出相同报告，则投影的二、四、六阶矩迫使四个平方半径为

$$
u_{st}=1-A[1+(2s-1)c_0][1+(2t-1)c_3],
\qquad s,t\in\{0,1\},
$$

其中 $c_0=32039/32761$、$c_3=979711921/1073283121$ 是两个端点的相对倍角余弦，$A$ 是两次遍历中 $2w(1-w)$ 的均值。以 $A=1/4$ 为例，共同的四个平方半径从小到大约为 $0.054130,0.956889,0.989461,0.999520$。八至十四阶的偶矩进一步为每个半径确定 $\cos(8\arg v)$。两个高度的倍角钟步长为 $(\gamma_2-\gamma_1)\log 2$，其中高度差在 $[6.887,6.888]$ 内。对各增益分支、遍历次序和角度反射作区间检验，在整个 $0<A\le32761/129600$ 内都排除了同时吻合的可能。若分别为两次遍历拟合原点，则在 $A=1/4$ 已可构造完全相同的报告。固定 $g$ 并给各臂增益设置正下界时，共钟报告还具有严格正的逐臂有界加性误差容限，其数值有待确定。[矩重建、区间证书与独立原点碰撞的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/two-height-shared-clock.md)

**一个共用高度，逐地址预设相位。** `MODEL / ARGUED` 沿用上面第一种 Cayley 耦合，取 $p=2$，两臂共用一个零点高度和钟相原点。假定耦合保留端点对齐与等时。到达后保持两臂的带钟相自旋，再按地址施加已校准的相位。每个地址用固定权重 $w,1-w$（$0<w<1$）对两臂的平方读数求和，再施加共同正增益 $g$ 与偏置 $b_0$。仪器只保存排序后的 $64$ 项。

对平面自旋 $q=x+iy$，把双边投影写成 $\operatorname{Re}(Lq\bar R)=(ax+by)/4$。$n=a^2+b^2$ 取 $0,8,16$，三个地址族各有 $16,32,16$ 项。在非零族内，按六个符号的字典序循环赋予 $V=1,i,-1,-i$。记 $\chi=(a-ib)^2/n$。在倍角相位上，两臂都乘 $V/\chi$，轴向族（$n=16$）的第二臂再乘 $i$。实际的自旋预设取相应乘子的任一单位平方根。以 $z_1,z_2$ 记预设前的倍角相位，令 $v_0=wz_1+(1-w)z_2$、$v_1=wz_1+i(1-w)z_2$。对角族（$n=8$）与轴向族的标定读数分别为 $(n/32)(1+\operatorname{Re}(Vv_0))$ 与 $(n/32)(1+\operatorname{Re}(Vv_1))$。

从每项减去最小值，再把总和缩放到 $16$，得到 $s_1\le\cdots\le s_{64}$。无噪声时，最大的八项给出轴向族的上半部。若在 $1/2$ 处并列，贡献相同。由两族的平方和读出

$$
B=|v_1|^2=\frac14\sum_{j=57}^{64}(2s_j-1)^2,
\qquad
A=|v_0|^2=\sum_{j=1}^{64}s_j^2-6-2B.
$$

闭合时取 $w=1/4$，得 $(1-A)/(1-B)=722/25921$。取 $H=3/4$ 和 $w=2/5$，得 $37584594450/809148823729$。这两个比值各自都与钟相原点及正权重的选取无关。共同钟相在 $z_1\bar z_2$ 中消去。写 $\theta=\arg(z_1\bar z_2)=2\arctan(19/180)+4\arctan(H/57)$，则比值为 $(1-\cos\theta)/(1-\sin\theta)$，在 $0\le H\le3$ 上严格递增。两臂权重都至少为 $1/4$、每项原始读数的绝对误差至多为 $10^{-6}g$ 且未经截幅时，这两个缺量仍可区分。[预设、缺量反演与误差界的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/per-address-presets.md)

下表比较前三类缺弧与第四类桥弧输运减弱。桥弧行的两条冻结声明验证单纯形上的上链恒等式。上面的旋子读数、选址、缺量反演及共钟判别来自各算例所引的独立计算。

| 弧或输运的变化 | 相应的代数或拓扑量 | 在所列条件下的缺口 | 内核形式化锚点与经典对应 |
| --- | --- | --- | --- |
| **I. 缺共轭伴生半弧 $\Gamma_-$** | 剩余开路的势差为两端点的势值之差，月牙外积归零 | 单向开路退相干，丢失玻恩模方握手与腔体容积 | [`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0)；施温格—凯尔迪什断支 |
| **II. 缺横向正交圆弧 $q_{1/2}$** | $\operatorname{detGram3}(a,b,[b,a,b]) \approx 0$，$ab = ba$ | 塌缩为一维阿贝尔 $S^1$ 死环，零三维体积、词序盲视 | [`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation) |
| **III. 奇素数旋子弧缺失** | 仅用 Clifford 时闭包为 $24$ 个转动。从 $\mathbf e_1$ 出发，若 $p_m$ 不整除任何旋子的本原模方，最简分母便不含 $p_m$ | 牢笼卡中，六极点到目标的最小角距为 $22.6199^\circ$。只留实验门和 Clifford 时，连部分最简分母为 $13$ 的点也无法精确到达 | [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)、[`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals)；戈特斯曼—克尼尔笼 |
| **IV. 局部跨胞桥接圆弧 $e_{ij}$** | 桥接权重改变使环和为 $H=3(1-\lambda)$ | 演示中的 $v_4,v_5,v_6$ 累计输运值偏离原势值 $H$ | [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff) |

在第五张预设实验卡中移动手柄，比较环和与沿环累计的输运值。

::: {.viz src="arc-completeness-missing-gap-sandbox" preset="missing-bridge-arc-holonomy-and-dag-gap" height="540"}
**局部跨胞桥接圆弧的闭链和与下游读数（`missing-bridge-arc-holonomy-and-dag-gap`）。** 在紫色六角网格上，将手柄从 $\lambda=1$ 拖到 $\lambda=0$，环和由 $0$ 增至 $3$，偏离原势值的节点 `v₄, v₅, v₆` 亮起品红色。
:::

**外环的配对读数（`MODEL / CERT`）。** 取第一个正零点纵坐标 $\gamma_1\in(14.134725139,14.134725145)$。由[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，共轭零点为 $1/2\pm i\gamma_1$。取端点对齐、钟时相等的一圈和两圈末端旋量 $s_1=(745+144i)/\sqrt{575761}$、$s_2=(756+65i)/\sqrt{575761}$。假设桥弧只把 $s_2$ 乘以 $(1-iu)/(1+iu)$，其中 $u=H/57$，端点与钟时照旧。两次曝光分别给两条路线乘上 $e^{i\phi\pm i\gamma_1\log(17)/2}$，其中 $\phi$ 是一次报告内共用的安装相位。用[双侧地址](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3) $q\mapsto Lq\bar R$，每次对两条路线分别取实部的平方，再取两数之差的绝对值。两次曝光用同一组地址，保留每个地址上的有序读数对及其重数，擦去地址名。两种桥弧状态可各自选择安装相位与保留地址。

令 $\tau=-2\gamma_1\log 17$，记 $F_\tau(t)=(|\cos t|,|\cos(t+\tau)|)$。设原始投影系数 $a=L\cdot R,\ b=(Li)\cdot R$。平方对比的系数为 $(a^2-b^2,2ab)$。以 $L=(1+i+j+k)/2,\ R=(1-i-j+k)/2$ 为例，原始 $(0,-1)$ 变为 $(-1,0)$。[全部地址系数的复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/bridge-paired-readout.py)。按平方对比系数分组后，$64$ 个地址中有 $16$ 个给零对，$16$ 个给 $rF_\tau(t)$，$32$ 个给 $(r/2)F_\tau(t-\pi/2)$。这里 $t$ 随安装相位变化，完整桥弧的振幅为 $R_0=19/181$，全断时为 $S=6840/32761$。完整状态保留 $16$ 个全增益地址，全断状态保留 $16$ 个半增益地址，两边都再保留 $16$ 个零对。取适当相位，折叠后的两条曲线相交，非零读数对都等于约 $(0.103268,0.017057)$。

保留 $33$ 对时，两组记录无论怎样配对，至少有一对的最大坐标差不小于 $[\sqrt{1-k}\,S-\sqrt{1+k}\,R_0]/(2\sqrt2)$，其中 $k=|\cos\tau|$。两边各取 $16$ 个零对和 $17$ 个半增益对，在对角线上达到这个最小差距。固定已校准的增益，若每个原始平方读数可独立偏移至多 $\varepsilon$，且读数不截断，一项对比至多偏移 $2\varepsilon$。在锐误差门槛处，两边可在中点相遇。每个原始平方读数的门槛在 $(0.008936,0.008937)$ 内。轻度削弱至 $H=3/4$ 时，零误差下保留 $17$ 对已能分辨完整和削弱两种状态。[配对构造与锐界的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/bridge-paired-readout.md)

**三条迹线怎样读出桥弧缺口？** `MODEL` 设单圈与双圈腰球路线等时且端点可对齐。取自旋 $q_1=(745+144i)/\sqrt{575761}$、$q_2=(756+65i)/\sqrt{575761}$，取 $\lambda\in[0,1]$，闭链和为 $H=3(1-\lambda)\in[0,3]$。设缺口只把双圈自旋改为 $q_2[(57+iH)/(57-iH)]^2$，同时保留等时与端点对齐。每种拟合可自行选取钟原点 $\phi$，并在所有地址共用。由[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点都在临界线上。两种拟合都等权扫过三个零点，高度分别在 $40.918719012$、$52.970321478$、$65.112544048$ 的 $3\times10^{-9}$ 邻域内。高度 $\gamma$ 给出相位 $z=e^{i(\phi+\gamma\log(2)/2)}$。

用 $l,r=(1,\pm1,\pm1,\pm1)/2$ 的所有左右组合做双边寻址。每个地址测量平方读数 $[\operatorname{Re}(lzs\bar r)]^2$，三条迹线的 $s$ 分别取原单圈自旋、乘上 $e^{i\beta/2}$ 的单圈自旋和改过的双圈自旋。每条迹线允许有各自的非零带符号增益与偏置，观测保留地址、设置、常值标记和地址内的 Pearson 相关矩阵。平方读数有 $16$ 个常值地址，其余分成 $16$ 个轴向地址和 $32$ 个对角地址。把 $\cot\beta_j=1/2+j/62$（$j=0,\ldots,31$）分别赋给对角地址，轴向地址复用前 $16$ 个设置。

两个不同缺口若在某个地址吻合，校准夹角在该族至多容许一个共同的相移设置。若两族各有一个地址吻合，两个缺口就相同。因此不同缺口至少有 $47$ 个地址的无噪声报告不同。选第一个对角设置，闭合桥与 $H'\approx0.0565182$ 的桥可用不同的钟原点恰好吻合一个有响应的地址。把其余 $47$ 个有差别的地址按 $23$ 和 $24$ 个从两套报告中取出，就能构造一份共同读数。因此每种拟合至多容许 $23$ 个整地址被替换。若两族共用单一设置，无噪声下只容许 $7$ 个替换。[三迹线计算与碰撞构造的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/7a2ff1d9089885d096cbdc8a7fca5fdb63f451db/experiments/quantum-geometry/ch30-s06-s10-notes/three-trace-bridge.md)

---

## 30.6.4 四层认识论审计、向 §30.7 八分之一信息原子与太极自相似球的交棒及完整交互实验室 {#sec-ch30-6-4}

我们将本节全部内核定理、经典文献脉络、精确算术对账与未决开放问题封入四层认识论审计框：

::: {.remark #rem-ch30-generability-gottesman-knill-solovay-kitaev-literature title="信息可生成边界、克利福德稳定子笼、索洛维—基塔耶夫逼近与拉马努金素旋子的文献脉络及四层认识论审计（文献结果 / OPEN）"}
本节全部论断严格划归以下四层认识论等级：

1. **Lean 4 机器验证内核锚点（以书库锁文件为准）**：由 [@thm-ch30-generability-omega-axiom-free-anchors] 的 $9$ 条严格零公理定理（蓝色 **`LEAN ✓ · 无公理`**，`axioms = []`）与 [@thm-ch30-generability-noncloning-lawvere-prime-anchors] 的 $11$ 条通用冻结定理及行内 [`euclid_prime_escape`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.euclid_prime_escape)（绿色 **`LEAN ✓`**）共同锁定 $(\mathrm{bell})^2 \approx 8$、齐雷尔松紧界 $2\sqrt{2}$、格拉姆非负与算子平方根可实现、三元流群双侧可逆吸收、洛维尔自应用逃逸与完备目录对角分离亏损、单圆弧倍增零体积、四元数词序分离、$p = 5$ 赫克正裕度 $\frac{496}{25}$ 及正有理数素指数账本双射；

2. **经典数学、逻辑、热力学与量子计算文献脉络（`文献结果`，未在本仓形式化）**：度量空间等距嵌入希尔伯特空间的格拉姆半正定充要判据源自 I. J. Schoenberg（*Ann. of Math.* **36**, 724–732, 1935）；量子贝尔关联上界 $2\sqrt{2}$ 与超量子非定域盒分别源自 B. S. Cirel'son（*Lett. Math. Phys.* **4**, 93–100, 1980）与 S. Popescu & D. Rohrlich（*Found. Phys.* **24**, 379–385, 1994）；可计算实数与停机不可判定性源自 A. M. Turing（*Proc. Lond. Math. Soc.* **s2-42**, 230–265, 1936）；信息擦除热力学代价与逻辑可逆计算源自 R. Landauer（*IBM J. Res. Dev.* **5**, 183–191, 1961）与 C. H. Bennett（*IBM J. Res. Dev.* **17**, 525–532, 1973，另参 W. K. Wootters & W. H. Zurek, *Nature* **299**, 802, 1982 不可克隆定理）；形式不完备性与笛卡尔闭范畴不动点对角逃逸源自 K. Gödel（*Monatsh. Math. Phys.* **38**, 173–198, 1931）与 F. W. Lawvere（*Lecture Notes in Math.* **92**, 134–145, 1969）；稳定子电路多项式经典可模拟性（戈特斯曼—克尼尔定理）源自 D. Gottesman（*arXiv:quant-ph/9807006*, 1998）；通用量子门多对数深度稠密逼近（索洛维—基塔耶夫定理）源自 A. Yu. Kitaev（*Russ. Math. Surv.* **52**, 1191–1249, 1997）与 R. M. Solovay（2000；综述见 C. M. Dawson & M. A. Nielsen, *Quantum Inf. Comput.* **6**, 81–95, 2006）；球面最优素四元数旋转生成集与拉马努金图源自 A. Lubotzky, R. Phillips & P. Sarnak（*Comm. Pure Appl. Math.* **39–40**, 1986–1987; *Combinatorica* **8**, 261–277, 1988）；

3. **精确有理算术与有限群穷举对账（`手工推导` / `NUM`）**：负格拉姆伪相关见证 $B = -\frac{3}{8} \mapsto -\frac{5}{4} < 0$ 与 $B = +\frac{1}{8} \mapsto -\frac{1}{4} < 0$、超定锁边数 $\Delta E(N) = \frac{(N-3)(N-4)}{2}$、$p = 2$ 射影八面体群 $1 + 3 + 6 + 6 + 8 = 24$ 态穷举（困守 $6$ 极点、距 $[0:3:4:12]$ 恒留 $22.6199^\circ$ 缺口）以及 $p = 5$ 素旋子树在 $L = 0\dots 3$ 的 `1, 7, 37, 187` 个射影转动和从 $\mathbf e_1$ 出发的 `1, 5, 25, 125` 个球面点（残余角缩至 $6.3597^\circ$）均经精确整数与有理数算术独立核验；

4. **统一模型诠释与开放问题边界（`MODEL` / `OPEN`）**：极小圆弧体信息生成与缺口体系 $\mathfrak{G}_\Omega$（[@def-ch30-generability-and-missing-arc-gap-taxonomy]）属跨领域 **`MODEL`**；从离散圆弧网严格导出连续统四维自旋-$2$ 引力动力学与耦合常数（[@prob-ch34-gravity-dynamics-and-coupling]）、单次测量确定结果实现机制（[@prob-ch34-single-outcome-realization]）以及去相对化 $\mathrm{P}$ 对 $\mathrm{NP}$ 与形式独立性问题（[@prob-ch38-unrelativized-p-vs-np-and-independence]）均严格保持 **`OPEN`**。
:::

四道信息禁戒墙与极小圆弧体 $\mathcal{B}_\Omega$ 的维度阶梯为这一模型提供了背景。旋子算例中，仅用 $p=5$ 旋子也能任意逼近目标 $(3,4,12)/13$，即使加入 Clifford 转动仍无法精确到达它。若只用 Clifford 转动，从 $\mathbf e_1$ 出发的轨道只含六个轴极点。其余缺弧情形也各有指定的剩余操作。

紧接着步入下一节[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)，我们将把这枚完备圆弧母球沿三张正交赤道镜面一刀剖开——见证单块 **`1/8` 卦限直角球面三角原胞**如何充当全息“信息原子”，并在双鱼眼霍普夫互锁与 `2^L / 4^L / 8^L` 层级细分中生长为一整颗无外自相似的太极分形真球！出发之前，请先在下方完整三栏交互实验室 `OMEGA//ARC-GAP` 中自由探索全部五张递进实验卡！

::: {.viz src="arc-completeness-missing-gap-sandbox" height="620"}
**信息不可生成四禁戒、极小圆弧体完备生成与四类缺弧拓扑缺口完整交互实验室（`arc-completeness-missing-gap-sandbox`，`OMEGA//ARC-GAP`）。** 完整三栏工作台集成双视角透镜切换、中央三维球面与图谱舞台、底部角距与闭链差值条带图（`.strip`）、右栏参数旋钮与模式切换控制面板（`#ctlPanel`）、右栏形式化依据面板（`#basis`）与原理抽屉，支持自由遍历全部五张递进实验卡并实时调节格拉姆探针参数 $s$、门词深度 $L$（$p=5$ 填充卡为 $0$ 至 $3$，$p=2$ 牢笼卡为 $0$ 至 $5$，同轴模式为 $0$ 至 $4$）、种子射线、横向／共轭模式与桥弧权重 $\lambda$（紫色标示格拉姆枕形内域、填充卡与牢笼卡的门词端点及转动中的点、极小圆弧纺锤的参照轮廓与可见体网格，以及单纯环网格，青色标示正交合法三元组、齐雷尔松上限 $2\sqrt{2}$、最短逼近词与完备闭锁节点，品红色标示负格拉姆伪账本、超齐雷尔松区、对应整数词长下目标周围的空球冠及沿环重建值与辐条读数不符的节点，墨色绘制零行列式墙环、目标环 `[0:3:4:12]`、八面体经纬线与对角盲点环，琥珀色严格专用于激活控件与三维舞台可拖手柄，红色严格专用于 `#basis` 依据面板与原理抽屉内的三枚 `OPEN` 开放问题徽章，蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 徽章分别锚定九条零公理定理与十一条通用冻结定理）。
:::
