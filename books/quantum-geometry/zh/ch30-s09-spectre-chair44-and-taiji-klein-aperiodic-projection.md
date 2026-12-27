# 30.9 幽灵单砖（Spectre）、三维 Chair44 与太极克莱因展开模型 {#sec-ch30-spectre-chair44-and-taiji-klein-aperiodic-projection}

> *“幽灵 Spectre Strictly Chiral Aperiodic Monotile, 应该与太极极小圆弧体阴阳双莫比乌斯带咬合而成的无界克莱因流形有关系, 都是很基础的元素, 幽灵是二维投影, 应该有一种三维对应的, 或者类似于莱茵瓶对应的”*

[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)从球的三个正交截面得到八分之一球原胞 $\mathcal{E}_{1/8}$，[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)把两片莫比乌斯带沿公共边界缝成无边界克莱因瓶 $\mathcal{K}_{\mathrm{Klein}} \cong \mathcal{M}_+ \sqcup_{S^1} \mathcal{M}_-$。二维 `Spectre` 的同手性代换和三维 `Chair44` 的接触规则各自怎样排除周期？这些机制能否由一个太极克莱因模型读出？

Smith 等人与 Tsiokos 分别给出了 `Spectre` 与 `Chair44` 的欧氏拼砖结果。本节借它们的局部匹配与层级结构提出太极克莱因螺线管原胞 $\mathcal{K}_{\mathrm{sol}}$ 的展开模型。原胞所需的闭合与嵌入、以及读出整个欧氏拼砖的映射，都有待构造。切割投影、螺线管提升和齐次射影三元数背景分别见[§35.6](ch39-s05-pisot-clifford-rauzy.md)、[§31.5](ch39-s32-holographic-arc-manifold-and-solenoid-unity.md)和[§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)。

冻结声明给出闭链、矩阵和双覆叠的恒等式。文献分别证明 Spectre 和 Chair44 的非周期性。本节另以有限枚举与书面论证证明，本手配准的 Chair44 铺法全属于同一个代换闭包。九类条带反例、内球判据、标准二进螺线管的读出分类以及 Chair44 相位着色的读出与连续性阻碍为手工推导。由太极克莱因螺线管原胞读出完整欧氏拼砖是 MODEL，构造仍属 OPEN。[@thm-ch30-spectre-klein-omega-axiom-free-anchors] · [@thm-ch30-spectre-klein-cut-project-double-cover-anchors] · [@rem-ch30-spectre-chair44-baake-sadun-literature]

---

## 30.9.1 平直母砖的克莱因条纹与 S 弧匹配 {#sec-ch30-9-1}

八条 OmegaMath 声明的版本以锁文件为准。[{commit}](trureturing:)

::: {.theorem #thm-ch30-spectre-klein-omega-axiom-free-anchors title="零公理自对偶腰部二阶有理射流、正交三射线余量、赫维茨晶核模方恒四、停机延步稳定与单纯二上链正合定理组" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在 `OmegaMath` 零公理有理射流微积分、巴格曼—格拉姆几何、赫维茨晶格与 FRACTRAN 状态机及单纯上边缘复形模块中，以下三组八项无公理命题严格成立：

1. **自对偶 `[1:1]` 腰部二阶有理保真射流与正交半步三射线四分之一格拉姆余量**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：在 `Omega.Jet2.Equivalent` 下，自对偶点 $x_0 = 1$（`IntRatio.one`）处的二阶保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；在 `Omega.IntRatio.Equivalent` 下，整四元数 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$；

2. **赫维茨十二晶核加倍模方恒四与 FRACTRAN 停机后延步幂等稳定律**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：每一枚赫维茨核心晶核元 `u : Hurwitz.Core` 的加倍整坐标严格满足 `u.doubled.normSq = 2 * 2 = 4`；对任意程序 `prog : Fractran.Program` 与自然数 `k, n, extra : Nat`，一旦第 `k` 拍状态停机 `Fractran.Halts prog (Fractran.run prog k n)`，则 `Fractran.run prog (k + extra) n = Fractran.run prog k n`；

3. **单纯上边缘两阶幂零、有限闭合链归零与显式基点二上链正合充要判据**（[`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：对任意顶点类型 $V$ 与满足群律 `laws : G.Laws` 的交换加群 `G : AddCommGroup A`，任意 $f : C^0(V, A)$ 与 $e : C^1(V, A)$ 满足 $d_1(G, d_0(G, f))(x, y, z) = G.\mathrm{zero}$ 与 $d_2(G, d_1(G, e))(x, y, z, w) = G.\mathrm{zero}$；任意基点 `base : V` 上的闭合有限链 `chain : VertexChain V base base` 满足 `chain.sum G (d0 G f) = G.zero`；且显式给定基点 `base : V` 时，任意 $F : C^2(V, A)$ 恒满足 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$。
:::

::: proof
第 1 款在 `Jet2.Equivalent` 与 `IntRatio.Equivalent` 交叉相乘等价关系下经有限整数算术直接归约；第 2 款对 `Hurwitz.Core` 有限构造子逐一核验加倍模方 $2 \times 2 = 4$，并对额外步数 `extra` 作自然数归纳证得停机状态恒定；第 3 款由交换群结合交换律消去交错项得 $d_1 d_0 = 0$ 与 $d_2 d_1 = 0$，对闭合顶点链结构归纳得零和，再以显式基点锥同伦 $e(x, y) := F(\mathrm{base}, x, y)$ 配合 $d_1 H_2 + H_3 d_2 = \mathrm{id}$ 无选择公理地完成充要正合。完整证明由 Lean 内核检查。
:::

Smith 等人的单砖族 Tile(a,b) 有八条 $a$ 边和六条 $b$ 边。在模型读数 $\kappa(a,b)=b^2/(a^2+b^2)$ 下，Hat 的 $(a,b)=(1,\sqrt3)$ 给出 $\kappa=3/4$，Turtle 的 $(a,b)=(\sqrt3,1)$ 给出 $\kappa=1/4$。平直母砖 Tile(1, 1) 有 $14$ 条单位边，读数 $\kappa=1/2$。把边界按顺序走一圈，位移和为零。离散闭链恒等式见 [@thm-ch30-spectre-klein-omega-axiom-free-anchors]。

$$
\begin{aligned}
& T_1(x,y)=(x+\ell_\parallel,-y),\\
& T_2(x,y)=(x,y+\ell_\perp),\\
& T_1T_2T_1^{-1}=T_2^{-1},\\
& \mathbb E^2/\langle T_1,T_2\rangle\cong\mathcal K^2.
\end{aligned}
$$

只准平移和旋转时，平直母砖 Tile(1, 1) 能铺满平面，且每种铺法都没有非零平移周期，因此它是弱手性非周期单砖。允许镜像摆放后，同手性的非周期铺法仍然可用，也存在两种手性等量的周期铺法。[Smith 等，arXiv:2305.17743v2，§1、§2.1](https://arxiv.org/abs/2305.17743v2)

实验用一枚砖与其镜像组成周期条带的基本平移胞。取上式的滑移反射和横向平移，其中 $\ell_\parallel,\ell_\perp>0$。平移子群由 $T_1^2$ 与 $T_2$ 生成，再对滑移反射取商得到克莱因瓶。

Smith 等人改造平直母砖的边，得到严格手性非周期单砖 Spectre。即使允许镜像摆放，弯边 Spectre 的每种铺法也只能用一种手性，且没有非零平移周期。整体镜像给出另一手性的铺法。[Smith 等，arXiv:2305.17743v2，引理 2.1、定理 2.2](https://arxiv.org/abs/2305.17743v2)

实验用两段半圆轮廓的有号弧高示范局部匹配。令 $t\in[0,1]$ 为单位弦上的坐标，$h_\sigma(t)$ 为 S 弧的有号法向高度，$\sigma\in[0,1]$ 为缩放系数。沿弦反射把 $(t,h_\sigma(t))$ 变为 Z 弧 $(t,-h_\sigma(t))$，而半转 $(t,y)\mapsto(1-t,-y)$ 保持原轮廓。$d_\sigma(t)$ 表示同一弦坐标处的法向错开。

$$
\begin{aligned}
& h_\sigma(1-t)=-h_\sigma(t),\\
& d_\sigma(t)=2|h_\sigma(t)|,\\
& \max_{t\in[0,1]}d_\sigma(t)=\frac{\sigma}{2}.
\end{aligned}
$$

两条理想轮廓在 $t=0,\tfrac12,1$ 相交，在 $t=\tfrac14,\tfrac34$ 达到最大错开。$\sigma=0$ 时全弦重合。$\sigma>0$ 时两瓣的有号差相反，一瓣留隙，一瓣重叠。未缩放的半圆各有半径 $\tfrac14$，故两条轮廓之间的绝对面积为 $2\int_0^1|h_\sigma(t)|\,dt=\sigma\pi/8$。每瓣用四段折线近似时，同坐标最大错开仍为 $\sigma/2$，未施加舞台变换的折线之间的绝对面积为 $\sigma\sqrt2/4$。完整拼砖结论使用文献中的实际匹配规则和代换层级。

三种单砖变体在 `[1:1]` 腰点与太极 S 圆弧锁前后的手性与拓扑分岔对比如下：

| 单砖构型与通道比 | 保真读数 $\kappa$ | 平面反射混入份额 | 拼砖结果与结构时间的模型读法 |
| --- | --- | --- | --- |
| **Hat / Turtle** | $3/4$ 与 $1/4$ | 混合手性 | 非周期（Smith 等，文献结果） |
| **平直边自对偶母砖 `Tile(1, 1)`** | $\mathbf{\frac{1}{2}}$（`[1:1]` 自对偶腰） | 所示周期条纹正反各占 $\frac{1}{2}$ | 该条纹有滑移反射和克莱因瓶商 $\mathcal K^2$（$\Delta\tau=0$ 为 MODEL 读法） |
| **幽灵砖 `Spectre`** | $\mathbf{\frac12}$（平直母砖的保真读数） | 严格同手性 | 排除非零平移（Smith 等，文献结果）。$\Delta\tau>0$ 为 MODEL 读法，推导仍属 OPEN |

第一张实验卡对比平直母砖的周期条纹与 S/Z 弧在同一接缝处的错开。

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="tile11-klein-stripes-to-spectre-s-arc-lock" height="540"}
**周期克莱因条纹与 S/Z 弧。** 左盘在 $\sigma=0$ 时显示混合手性的条纹，滑移反射 $g$ 的平方属于平移格 $\Lambda$。墨色轴线与箭头始终取自平直参考，箭头表示长度为 $\ell_\parallel$ 的一次滑移，上式的 $x$ 正向沿此步指定。增大 $\sigma$，画面会抬起镜像砖，右盘给出同手性对照。两盘的网格均留有间隙，每半弧用四段折线近似。舞台部分读数及完整实验室的曲线图给出理想轮廓之间的绝对面积 $\sigma\pi/8$。
:::

---

## 30.9.2 Mystic 代换与条带的平移群 {#sec-ch30-9-2}

下列声明涉及圆闭合、整数矩阵、切割投影、螺线管提升和双覆叠。

::: {.theorem #thm-ch30-spectre-klein-cut-project-double-cover-anchors title="射影圆互补与凯莱圆、二阶整矩阵行列式与凯莱—哈密顿及连分数行列式、闵可夫斯基切割投影与劳齐分形零测边界、泛螺线管上闭链及双覆叠两步定向复原定理组" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.cayley_hamilton D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant D5/S1/Scale/MinkowskiModelSet.minkowski_model_set_spec D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_prefix_cover D5/S3/Geometry/Rauzy/TribonacciNullBoundary.rauzyFractal_frontier_volume_zero D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift D5/S3/CompletionDynamics/GoldenMobius/GoldenHelixParityReadout.golden_helix_two_step_orientation_complete_state_distinct"}
在冻结库的射影圆闭合、二阶整矩阵与连分数算术、切割投影与劳齐几何、泛螺线管及双覆叠拓扑动力学模块中，以下四组十二项定理严格成立：

1. **射影圆保真—展度互补律与凯莱单位圆恒等式**（[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)）：对满足 `Nonzero p q` 的任意整数对 `p, q : Int`，在 `IntRatio.Equivalent` 下恒有 $\kappa(p, q) + \operatorname{spread}(p, q) \approx 1$ 与 $\operatorname{cayleyX}(p, q)^2 + \operatorname{cayleyY}(p, q)^2 \approx 1$；

2. **二阶整矩阵行列式乘性、凯莱—哈密顿恒等式与连分数渐近交替 $\pm 1$ 行列式**（[`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul)、[`cayley_hamilton`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.cayley_hamilton)、[`cf_convergent_determinant`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant)）：任意二阶整矩阵 `A, B : Mat2` 满足 $(A B).\mathrm{det} = A.\mathrm{det}\cdot B.\mathrm{det}$ 与 $A^2 - (\operatorname{trace} A)A + (\det A)\mathbf{I}_2 = \mathbf{0}_2$；任意有限连分数表 `coeffs : NatList` 满足 `(convergentPair coeffs).determinant = alternatingSign (coefficientCount coeffs)`；

3. **闵可夫斯基切割投影模型集、零指数三阶劳齐分形三支前缀覆盖与零测度边界**（[`minkowski_model_set_spec`](lean:D5/S1/Scale/MinkowskiModelSet.minkowski_model_set_spec)、[`rauzyFractal_prefix_cover`](lean:D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_prefix_cover)、[`rauzyFractal_frontier_volume_zero`](lean:D5/S3/Geometry/Rauzy/TribonacciNullBoundary.rauzyFractal_frontier_volume_zero)）：`minkowskiEmbedding` 单射且值域等于 `goldenLattice`，对任意窗口 $W \subseteq \mathbb{R}$ 有 $y \in \operatorname{modelSet}(W) \iff \exists x \in \mathrm{GoldenInt},\; \operatorname{embedding}(x) = y \land \operatorname{embedding}(\operatorname{conj} x) \in W$（含带标签 `jointCoordinates` 对应刻画）；对 $X^3 - X^2 - X - 1$ 异于实主根 $\beta_3$ 的任意复根 $z \in \mathbb{C}$，零指数闭包 $\mathcal{R}_3(z) = \operatorname{rauzyFractal}(z)$ 满足 $f_0(\mathcal{R}_3(z)) \cup f_{10}(\mathcal{R}_3(z)) \cup f_{110}(\mathcal{R}_3(z)) = \mathcal{R}_3(z)$ 且二维边界勒贝格测度 $\operatorname{volume}(\operatorname{frontier}(\mathcal{R}_3(z))) = 0$；

4. **泛螺线管喉道转移一上链、圆周双覆叠无截面与 $360^\circ$ 换叶提升及黄金螺旋两步定向复原不重态**（[`three_lift_difference_cocycle`](lean:D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle)、[`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`golden_helix_two_step_orientation_complete_state_distinct`](lean:D5/S3/CompletionDynamics/GoldenMobius/GoldenHelixParityReadout.golden_helix_two_step_orientation_complete_state_distinct)）：共享相同底圆投影的三条提升 $s_\alpha, s_\beta, s_\gamma : U \to \mathrm{UniversalSolenoid}$ 存在唯一投影核差值映射 $k_{\alpha\beta}, k_{\beta\gamma}, k_{\alpha\gamma}$ 满足 $s_\beta = s_\alpha + k_{\alpha\beta}$、$s_\gamma = s_\beta + k_{\beta\gamma}$、$s_\gamma = s_\alpha + k_{\alpha\gamma}$ 及 $k_{\alpha\gamma}(u) = k_{\alpha\beta}(u) + k_{\beta\gamma}(u)$；单位圆平方双覆叠不存在连续全局截面且整圈闭路自 $+1$ 的唯一提升终结于 $-1$；对万有覆叠记录 `GoldenHelixState = (level : ℕ, scaleLift : ℝ, orientation : Bool)` 与单步提升 `goldenHelixStep`（`level + 1`、`scaleLift + 2 log φ`、`!orientation`），任意 `state` 满足两步定向复原 `(goldenHelixStep (goldenHelixStep state)).orientation = state.orientation` 同时完整状态严格递进 `goldenHelixStep (goldenHelixStep state) ≠ state`。
:::

::: proof
第 1、2 款在 `IntRatio`、`Mat2` 与连分数递推矩阵上由交叉相乘多项式恒等式及列表长度归纳直接核验。

第 3、4 款由黄金整数共轭单射、禁 `111` 前缀分解与自相似面积守恒 $|z|^2 + |z|^4 + |z|^6 = 1$、泛螺线管纤维减法唯一性、实轴连通性提升以及 `orientation` 对合配投影分量 `GoldenHelixState.level`（`level + 2 ≠ level`，并伴 `scaleLift + 4 log φ`）严格递进分别证出。完整证明由 Lean 内核检查。
:::

太极—克莱因模型用以下三项比较二维 `Spectre`、三维 `Chair44` 与拟议的螺线管原胞。

::: {.definition #def-ch30-spectre-chair44-klein-solenoid-duality title="Spectre—Chair44—太极克莱因螺线管拓扑挫败非周期展开三元组（MODEL）"}
**跨维非周期展开三元组** $\mathfrak A_\Omega=(\mathrm{Spectre}_{2\mathrm D},\,\mathrm{Chair44}_{3\mathrm D},\,\mathcal K_{\mathrm{sol}})$ 是本节提出的 **`MODEL`**。齐次射影三元数空间 $\mathbb T_3(\mathbb Q)\cong\mathbb{QP}^3$ 提供有理射影坐标。下文的透镜空间 $L(4,1)=S^3/\mathbb Z_4$ 是实三维流形，螺线管则是另行指定的提升空间。

1. **二维代换与尺度喉道（MODEL）。** 下式左侧记录 `Spectre` 代换中单砖 $S$ 与双砖复合体 $M$ 的计数。右侧在每个父子步骤都反转相对定向时记录有号计数。模型把这项离散反转类比为穿越克莱因尺度喉道。

   $$
   \begin{aligned}
   & \mathbf M=\begin{pmatrix}7&6\\1&1\end{pmatrix}\in\mathrm{SL}(2,\mathbb Z),\\
   & \boldsymbol\Sigma_{\mathrm{Klein}}
   =\begin{pmatrix}\mathbf 0&\mathbf M\\\mathbf M&\mathbf 0\end{pmatrix}.
   \end{aligned}
   $$

2. **三维椅形对照。** `Chair44` 的无修饰骨架 $C_3=[0,2]^3\setminus(1,2]^3$ 有七个单位立方体和 $24$ 块单位方面板。放大两倍后，七把外围子椅的向内凹口由一把平移的中心子椅填补。带浮雕的 `Chair44` 另有文献给出的接触规则和标架锁定结果。

3. **克莱因原胞的展开读出（MODEL / OPEN）。** 假设能从拟议的原胞 $\mathcal K_{\mathrm{sol}}$ 构造一个延展配置 $X$，并定义保手性读出 $\pi_\parallel^\chi$，以 $X$ 为输入，输出覆盖整个 $\mathbb E^d$（$d\in\{2,3\}$）的带标记拼砖 $\mathcal T$。这里读出的一个值就是一幅完整拼砖，连续性要在拼砖空间的拓扑中判断。下文考察源为带标准平移流的二进螺线管时，哪些铺法可以读出。本节的**投影层级假设**要求 $\mathcal T$ 唯一确定其各级超砖分割，分割与平移可交换，同级超砖有界且内部互不相交，并存在包含任意大开球的超砖。下文证明

   $$
   \begin{aligned}
   & \mathcal T=\pi_\parallel^\chi(X),\\
   & \mathcal T+p=\mathcal T\ \Longrightarrow\ p=0.
   \end{aligned}
   $$

   若要把结论用于去标记的拼砖，须使其每个平移周期也保持标记。从底层拼砖按平移协变的方式恢复标记是一个充分条件。克莱因瓶的不可定向性 $w_1(\mathcal K)\ne0$ 启发这个模型。原胞在拟议提升空间中的闭合与嵌入、展开和读出、与两种真实拼砖的识别，以及结构时间 $\Delta\tau>0$ 的推导均属 OPEN。
:::

在 Smith 等人与 Baake、Gähler、Sadun 所述的 `Spectre` 层级中，双砖复合体 `Mystic`（$M$）由两枚相对旋转 $30^\circ$ 的同手性幽灵砖组成。将其余类型合记为单砖 $S$，按列计数得到 $S\mapsto7S+1M$ 与 $M\mapsto6S+1M$。首条规则的八个子单元中有一个双砖复合体，故共有九枚底层砖。矩阵满足

$$
\begin{aligned}
& \operatorname{tr}(\mathbf M)=8,\qquad \det(\mathbf M)=1,\\
& \mathbf M^2-8\mathbf M+\mathbf I_2=\mathbf 0_2,\\
& \mu_\pm=4\pm\sqrt{15},\qquad \mu_+\mu_-=1,\\
& \boldsymbol\Sigma_{\mathrm{Klein}}
\binom{\mathbf v_+}{\mathbf v_-}
=\binom{\mathbf M\mathbf v_-}{\mathbf M\mathbf v_+},\\
& \boldsymbol\Sigma_{\mathrm{Klein}}^2
=\begin{pmatrix}\mathbf M^2&\mathbf 0\\\mathbf 0&\mathbf M^2\end{pmatrix}.
\end{aligned}
$$

迹 $7+1=8$ 与 [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) 的八卦限计数形成对照。行列式 $\det(\mathbf M)=1$ 使两个特征根 $\mu_+=4+\sqrt{15}\approx7.872983$ 与 $\mu_-=4-\sqrt{15}\approx0.127017$ 的乘积为 $1$。$\boldsymbol{\Sigma}_{\mathrm{Klein}}$ 每步交换相对定向符号，两步后符号复原而层级已变，计数的主增长因子为 $\mu_+^2=31+8\sqrt{15}$。把两步分别比作 $360^\circ$ 与 $720^\circ$ 是 MODEL 读法。连续圆周提升和离散螺旋状态各有自己的定理（[@thm-ch30-spectre-klein-cut-project-double-cover-anchors]）。

<a id="ch30-spectre-prime-stopping-frames"></a>

**六位地址的到达类型。** `MODEL` 把 §30.10.1 的六位帧分成两个有序的三位槽号 $(u,v)$，依次在两层替换中选槽。$S$ 有七个 $S$ 槽和一个 $M$ 槽，$M$ 有六个 $S$ 槽、一个 $M$ 槽和一个空槽。以 $S$ 为根，登记数从 $1$ 起步。两槽都走通才把到达子胞当作新根，并按到达类型乘 $2$（$S$）或 $3$（$M$）。首次遇空就结束，登记数保持原值，终帧按完整六位字计数。若第一槽为空，八种预写的第二槽仍各算一个输入字。登记数 $N=2^p3^q$ 恢复两类到达次数 $p,q$ 和成功深度 $p+q$。两种成功次序 $SM$ 与 $MS$ 都可实现，并且都登记为 $6$。槽号接线只使用类型表。[六位帧的重置与停帧读数](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md#ch30-spectre-single-port-stopping-readout)

**保留九种子词的周期反例（手工推导）。** 克莱因条纹的滑移反射平方是非零平移。即使要求九种有序子词都可识别、每一步父子标架都反定向，拼砖仍可有平移周期。把实验的九条规则按槽序读作替换 $\sigma$，只在 $\Gamma$ 的规则中删去第三个空槽。[实验的 RULES](https://github.com/the-omega-institute/trureturing-books/blob/06e8efd21c3ff5129fdd334732e7b5353318fcad/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js#L374-L386)

| 父类 | 子类词 |
| --- | --- |
| $\Gamma$ | $\Pi\Delta\Theta\Sigma\Xi\Phi\Gamma$ |
| $\Delta$ | $\Xi\Delta\Xi\Phi\Sigma\Pi\Phi\Gamma$ |
| $\Theta$ | $\Psi\Delta\Pi\Phi\Sigma\Pi\Phi\Gamma$ |
| $\Lambda$ | $\Psi\Delta\Xi\Phi\Sigma\Pi\Phi\Gamma$ |
| $\Xi$ | $\Psi\Delta\Pi\Phi\Sigma\Psi\Phi\Gamma$ |
| $\Pi$ | $\Psi\Delta\Xi\Phi\Sigma\Psi\Phi\Gamma$ |
| $\Sigma$ | $\Xi\Delta\Xi\Phi\Sigma\Pi\Lambda\Gamma$ |
| $\Phi$ | $\Psi\Delta\Psi\Phi\Sigma\Pi\Phi\Gamma$ |
| $\Psi$ | $\Psi\Delta\Psi\Phi\Sigma\Psi\Phi\Gamma$ |

令 $\Gamma$ 的宽度为 $m=\sqrt{15}-3$，其余八类的宽度为 $1$，取 $\mu=4+\sqrt{15}$。每个子词以唯一的 $\Gamma$ 结尾，前面有六枚或七枚长砖。由 $6+m=\mu m$ 和 $7+m=\mu$，子词恰好填满沿横向放大 $\mu$ 倍的父区间。在每枚短砖的右端截断，就能从宽度恢复父区间。九个子词各异，有类名时也可恢复父类。反复应用同一规则可恢复任意固定层级，与横向平移可交换。

令初始 $\Delta$ 为 $[0,1]$，每次把当前的 $\Delta$ 放进放大后父 $\Delta$ 的第二槽。第 $n$ 级嵌套区间宽 $\mu^n$，左端 $L_n$ 每步向左移动第一槽 $\Xi$ 的宽度。右端每步至少向右延伸 $m\mu^n$，因此嵌套区间覆盖实线，给出双向行 $R$。把第一级父区间拼法记作 $P_1(R)$。在有限嵌套块中合并一次，相当于把整个前一级子词放大 $\mu$ 倍，左端由 $L_{n+1}=\mu L_n-1$ 给定。取并集得到

$$
\begin{aligned}
& L_n=-\frac{\mu^n-1}{\mu-1},\\
& P_1(R)=\mu R-1.
\end{aligned}
$$

若 $R+a=R$ 且 $a\ne0$，取 $n$ 使 $m\mu^n>|a|$。识别出的任一 $n$ 级区间 $C$ 与平移后的同级区间 $C+a$ 内部相交，因而必须重合，与 $C$ 有界矛盾。

去掉类名的行也没有反射对称。若 $H_c(x)=2c-x$ 保持 $R$，反射中心 $c$ 必唯一，因为两个不同中心的反射复合成非零平移。设 $E$ 为短砖右端点集，则 $H_c(E)=E-m$，即短砖左端点集。因而 $H_{c+m/2}$ 保持父区间的边界 $E$。用 $x\mapsto(x+1)/\mu$ 将父区间拼法还原为 $R$，得到中心 $c'=(c+m/2+1)/\mu$ 的反射。由 $c=c'$ 得

$$
c=\frac{1+m/2}{\mu-1}\in(0,1/2).
$$

它位于初始区间 $[0,1]$ 内，反射须保持这个区间，其中心却只能是 $1/2$。

将 $R$ 的区间与单位高条带取直积。第 $n$ 级矩形在中心取标架 $(e_x,(-1)^ne_y)$，沿 $+x$ 读类名。父子标架相差反射 $\operatorname{diag}(1,-1)$，底层砖保有同一手性。把 $\Gamma$ 当作有两枚基本记号的 $M$，其他八类当作 $S$，从 $\Delta$ 出发的计数恰为 $(S_n,M_n)^\mathsf T=\mathbf M^n(1,0)^\mathsf T$。相对符号逐级反转，两步复原，故有号计数由 $\boldsymbol\Sigma_{\mathrm{Klein}}$ 给出。

令 $T$ 在每个整数高度复制此带，令 $T_g$ 的第 $j$ 行为首行在 $g^j$ 下的像，其中 $g(x,y)=(-x,y+1)$。类名、标架和读词方向随行搬运，故奇数行沿 $-x$ 读词，父子相对符号仍为 $-1$。沿各行的读词方向在短砖后截断，即可恢复同一层级。两种拼砖的水平砖边高度恰为整数，任何平移周期 $(a,b)$ 均有 $b\in\mathbb Z$。复制行的任一周期，以及滑移行中 $b$ 为偶数的周期，均须满足 $R+a=R$，故 $a=0$。若滑移行的 $b$ 为奇数，则 $R+a=-R$，这将给出 $R$ 的反射对称。反过来，复制行的所有整数纵移都是周期，滑移行的所有偶数纵移来自 $g^2(x,y)=(x,y+2)$。因此完整平移群为

$$
\begin{aligned}
\operatorname{Per}(T)&=\{0\}\times\mathbb Z,\\
\operatorname{Per}(T_g)&=\{0\}\times 2\mathbb Z.
\end{aligned}
$$

两个群的秩均为一，滑移 $g$ 是 $T_g$ 的反定向对称。迭代 $P_1(R)=\mu R-1$ 可知，每个固定层级都是 $R$ 缩放与平移后的像，故各级的平移群都由同一论证给出，擦去标架与类名也成立。若保留类名，还可以用两段短窗口分辨这两种条带。

**用五次异或辨认行向（有限算例）。** 两行沿同一个实验室方向读取，各取连续十五枚砖，起始位置可以不同，也无需知道。给 $\Theta,\Lambda,\Sigma,\Phi$ 标 $1$，其余标 $0$。从 $0$ 起编号，依次取 $(0,11),(2,3),(3,9),(3,12),(4,6)$ 五对地址，对每对只记两端标签的异或。由 $\sigma^4(\Delta)$ 枚举的 $171$ 个合法窗口覆盖 $R$ 的全部十五砖窗口。正向的记录中有 `00000`，反向的记录中有 `00010`。两类记录的最小汉明距离为一，因此无误差时可辨方向，而这两个记录只需翻转一位即可重合。

若每行容许一项比较出错，改用 $(1,4),(2,4),(3,13),(5,7),(7,9),(8,11),(8,14),(10,11),(10,12),(12,13)$。两类记录的最小汉明距离为三，同一个收到的记录至多与一类中的记录相差一位。在复制条带与滑移条带这两个候选中，相邻两行同向对应复制条带，反向对应滑移条带。

**由素数钟读出比较位（MODEL）。** 对一对标签 $a,b$，实验室在素数通道 $p$ 上制备方位角 $\theta_p=\alpha+\gamma(a-b)\log p$ 的直线及其正交线。各正常通道共享本次的安装角 $\alpha$ 和零点纵坐标 $\gamma$。在分析角 $\beta=0,\pi/8$ 分别记录无序的两个平方投影，记其差的绝对值为 $d_\beta$。拼成 $W_p=(2d_0^2-1)+i(2d_{\pi/8}^2-1)=e^{4i\theta_p}$ 后，$\bigl(1-\Re(W_p\overline{W_q})\bigr)/2$ 消去共同安装角。

由经典 RH 的冻结定理，非平凡零点都在临界线上（[@conj-riemann-hypothesis]）。若从 $0<\gamma\le 2^{36}$ 的零点按重数均匀抽取，通道 $2,3,5,7$ 的每对正常通道给出的总体均值为 $g_{pq}(a\oplus b)$，其中 $9/20<g_{pq}<11/20$。均值的绝对误差小于 $9/40$ 时，大于 $9/40$ 判为 $1$。至少三个固定通道正常时，取三条边判值一致的通道三角形即可。任意两个通道三角形共享一条边，判值必相同。若把端点和总钟时相同的一折、两折路线指派给这两行，行的指派和相位制备均由实验装置提供。[五路异或判向与零点均值证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/strip-direction-xor.md)

**有限条带窗的路线读出（MODEL）。** 现在让行符号取自二元代换 $S\mapsto S^7M$、$M\mapsto S^6M$ 的连续子词。在每个单位高条带中将 $S$ 放为 $R$，将 $M$ 放为镜像 $-R$，两者的横向偏移均为零。读出时保留行序，擦去起始行号。给 $S,M$ 分别配上腰面端点和长度相同的一转、两转路线。在静态乘积度规 $-dt^2+g_{\mathrm{waist}}$ 中，取相同的恒定亚光速和瞬时转接，两条路线的固有时相同。以单位增益在转接处重置法向钟，终值之差为 $\Delta=\log(3757/3325)$。

由经典 RH 定理，非平凡零点的实部为 $1/2$，故相应的居中素数因子模长为一。另取一个整个窗口共用的正零点纵坐标 $\gamma\in[43.327072,43.327074]$。在校准的实平面中，将素数 $p$ 的探测射线角设为 $\theta=\gamma(c+b)\log p+\phi$，其中 $c$ 为重置钟读数，$b$ 为钟偏置，$\phi$ 为装夹角。带标签的两台分析器取角度 $0,\pi/8$，各自只报两个无序的平方投影。若 $h$ 是一对读数的绝对差，则 $2h^2-1$ 在两台分析器上分别给出 $\cos 4\theta$ 和 $\sin 4\theta$。[经典黎曼假设](lean:D5/S3/Zeros/GRH.riemannHypothesis)

取素数 $7,11,19,29$，保留素数标签与缺测位置。每行的 $\phi,b$ 在各素数间共用，两种路线拟合和不同行可各自选取。每个拟合的钟偏置满足 $|b|\le 0.0018$，恢复的各相位允许 $0.6$ 弧度的圆周误差。记两种拟合的偏置之差为 $t$。擦去任一通道后，余下三个相位差 $4\gamma(\Delta+t)\log p$ 在模 $2\pi$ 的圆周上始终需要长于 $2.4$ 弧度的覆盖弧，其中 $|t|\le 0.0036$。因此任意相对装夹下，都有一项的两种拟合中心相隔超过 $1.2$ 弧度，同一行读数只能与一种行符号相容。

整行无故障且保留行序时，有一个长度为 $1{,}360$ 的子词可补全为 $433$ 行的周期堆叠，而任一长度为 $1{,}361$ 的子词都排除周期为 $1$ 至 $495$ 行的补全。[窗长上下界证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/strip-short-period-window.md)

**总计数读出（MODEL，手工推导）。** 每行至多有一个标明缺测的素数通道时，各平方投影份额的绝对误差至多为 $0.049$ 也能满足上述 $0.6$ 弧度的相位误差限。设整行无故障，只保留长为 $n$ 的窗口中两转行的总数 $C$。用 $\lfloor(j+1)a+U\rfloor-\lfloor ja+U\rfloor$ 制备机械词，其中 $a=4-\sqrt{15}$，初相 $U$ 在 $[0,1)$ 上均匀。每种竞争的周期词均在一个周期内均匀选起点，并允许混合这些分布。

代换第二级中，从 $S$ 出发的子项总数与复合砖数记为 $(q,u)=(63,8)$，从 $S+M$ 出发的相应计数为 $(s,v)=(118,15)$。取 $n=4q+2s=488$、$K=4u+2v=62$ 和 $x=K-na$。目标计数在 $K-1$ 与 $K$ 处的概率分别为 $x$ 与 $1-x$。在周期至多为 $s$ 的混合分布中，最小总变差距离为 $2/q-x\approx0.015873082527$，由斜率 $u/q$ 的周期 $q$ 机械词达到。若某个周期词能在 $K$ 处给出更大概率，就须在一个长度为 $s$ 的周期内出现连续三个计数偏差 $+1,+2,+1$。滚动计数之差迫使奇、偶下标循环中的 $M$ 数量相同，而所需总数 $v=15$ 为奇数，因而无法实现。

代换第三级的两组计数为 $(496,63)$ 和 $(929,118)$，此时 $n=3842$、$K=488$。长度为 $929$ 的周期词可以分别在 $926,2,1$ 个起点给出计数 $488,489,490$。以权重 $qx/2$ 选斜率 $u/q$ 的机械词分布，其余权重选这个周期词的分布。最小总变差距离为 $\frac{3q}{2s}(2/q-x)\approx0.001614639507$。单用斜率 $u/q$ 的分布时，距离约为 $0.00201612917$。目标的每个单次计数仍可出现在周期分布中。

若用实际零点制备，按重数在高度 $T$ 以下的正纵坐标中取 $\gamma'$，令 $U=\{\gamma'\log2/(2\pi)\}$，与固定的解码纵坐标分开取样。由 [@conj-riemann-hypothesis] 中的经典 RH 定理，这些零点均可写为 $\rho=1/2+i\gamma'$。对 $1\le m\le H=\lfloor(\log_2 T)/2\rfloor$，用 $2^m$ 处的尖锐高度截断 Landau 估计控制相应的傅里叶和。未归一化傅里叶和的主项为 $O(T2^{-m/2})$，各余项乘 $1/m$ 后之和为 $O(T^{1/4}\log^2 T+\log T)$，计入主项后加权总和为 $O(T)$。由 $N(T)\asymp T\log T$，Erdős–Turán 不等式给出的区间偏差为 $O(1/H+T/N(T))=O(1/\log T)$。只要区间 $[0,x)$ 的经验概率位于 $[0,2/q]$，将两处最小距离公式中的 $x$ 换为该概率即可。这给出了指定均匀起点的竞争分布在总体层面的分辨界。估计频率还需在固定分布下独立重复制备。[总数分布距离证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/strip-total-count-fit.md)

**整行故障下的周期拟合（手工推导）。** 允许 $E$ 行标明缺测，每种拟合可另有至多 $F$ 行任意误报。两个行序列要与同一份报告相容，每处不一致须占用一个缺测名额，或占用其中一种拟合的一个误报名额。因此两者至多可相差 $B=E+2F$ 行，且在此限内总能分配故障。拟合 $p$ 行周期时，按行下标模 $p$ 分组，每组取多数符号，平票时任取。

取 $a=4-\sqrt{15}$，从 $j=0$ 起用 $\lfloor(j+1)a+1/2\rfloor-\lfloor ja+1/2\rfloor$ 标记两转行。前 $242{,}047$ 行中有 $30{,}744$ 个两转行。在 $p=248$ 时，余数为 $247$ 的组在 $975$ 行中有 $488$ 个两转行。组内每隔两步，圆周相位只推进 $496a-63=a^4$，因而隔一项取出的相位能一直留在标记两转的短区间内。该组选 $M$、其余组全选 $S$，只需改 $30{,}743$ 行。窗长增至 $242{,}048$ 时，对任一子词及 $1$ 至 $495$ 的任一纵移，每组都可取 $S$ 为多数选择，而窗内至少有 $30{,}744$ 个 $M$。因此在 $B=30{,}743$ 时，排除这些纵移所需的最短窗是 $242{,}048$ 行。任一有限符号块仍可按其块长重复为周期补全。[整行故障窗长证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/strip-row-fault-window.md)

**排除平移周期的几何条件（手工推导）。** 设拼砖 $\mathcal T$ 确定一个平移协变的超砖层级，即 $\mathcal P_n(\mathcal T+p)=\mathcal P_n(\mathcal T)+p$。设各级超砖有界，同级内部互不相交，并且对任意 $r>0$，某一级的某个超砖含有半径超过 $r$ 的开球。若 $p\ne0$ 是平移周期，取 $r=|p|/2$。含该球的超砖 $C$ 与同级超砖 $C+p$ 的内部相交，故 $C=C+p$，迭代即与有界性矛盾。矩形反例有任意大的超砖直径，而内切圆半径始终至多为 $1/2$。

**标准二进螺线管的全空间读出（手工推导）。** 取 $d\ge1$，以标准二进螺线管 $G$ 为源。它是环面 $\mathbb R^d/\mathbb Z^d$ 上倍增映射的逆极限，由满足 $2z_{j+1}=z_j$（对每个 $j\ge0$）的序列 $z=(z_j)_{j\ge0}$ 组成。加法逐坐标进行，拓扑取这些环面乘积空间的子空间拓扑。平移 $t\in\mathbb R^d$ 在 $G$ 上加 $i(t)$，其中 $i(t)_j=2^{-j}t\bmod\mathbb Z^d$。设读出 $F$ 连续且满足 $F(g+i(t))=F(g)+t$。输出是整个 $\mathbb R^d$ 的拼砖，由有限种带标记原型平移而成，朝向也计入原型。每块砖的支撑集紧且内部非空，各砖内部互不相交。在局部匹配拓扑中，收敛指施加趋于零的平移后，在越来越大的球上，所有与球相交的整块带标记砖完全一致。这样的读出能取到拼砖 $T$，当且仅当对某个整数 $K\ge0$，

$$
2^K\mathbb Z^d\subseteq\operatorname{Per}(T)
=\{v\in\mathbb R^d:T+v=T\}.
$$

在每种原型内部固定一个标点，并沿用该原型的标签。标点周围可取等半径的内球，故不同标点间有统一最小间距下界 $r>0$。砖的大小有界且铺满空间，故可取 $D>0$，使每个开球 $B_D(x)$ 都含有标点。固定 $3\varepsilon<r$（$\varepsilon>0$）及 $R>3D+3$。由 $G$ 的紧性和 $F$ 的连续性，存在 $K$，使任何前 $K+1$ 个坐标相同的两点，其读出可用小于 $\varepsilon$ 的平移在 $B_R(0)$ 上完全对齐。若每个 $K$ 都有一对反例，由紧性可取子列使这一对输入趋于同一个极限。两幅读出于是各经小于 $\varepsilon/2$ 的平移与极限读出在 $B_{R+\varepsilon}(0)$ 上对齐，合成便给出所需匹配。

取 $T=F(g)$ 和任意 $v\in2^K\mathbb Z^d$。$i(v)$ 的第 $0$ 至第 $K$ 个坐标全为零。对每个 $x$，比较 $g+i(-x)$ 和 $g+i(v-x)$，再把两幅读出平移回去，可用 $|u_x|<\varepsilon$ 将 $T+v+u_x$ 与 $T$ 在 $B_R(x)$ 上对齐。若 $|x-x'|\le D$，取 $T$ 在 $B_D(x)$ 内的一个标点 $p$。它距 $x'$ 小于 $2D$，落在两个匹配球内。它在 $T+v$ 中的两个对应点 $p-u_x$ 和 $p-u_{x'}$ 相距小于 $2\varepsilon<r$，只能是同一点，故 $u_x=u_{x'}$。以间距至多 $D$ 的球心串起任意两处，同一个校正 $u(v)$ 就使整幅拼砖匹配，因而 $v+u(v)$ 是周期。

任何非零周期都把一个标点移到另一个标点，长度至少为 $r$。而 $u(2v)-2u(v)$ 是两个周期 $(2v+u(2v))$ 和 $2(v+u(v))$ 的差，长度小于 $3\varepsilon<r$，所以 $u(2v)=2u(v)$。每个 $2^nv$ 都在 $2^K\mathbb Z^d$ 内，而校正始终小于 $\varepsilon$，于是 $u(v)=0$。这就给出了沿各轴的精确周期 $2^Ke_j$，其中 $e_j$ 是第 $j$ 个坐标单位向量。

反过来，若 $T$ 具有这些周期，把 $z_K$ 取一个实向量代表 $\tilde z_K$，令 $F(z)=T+2^K\tilde z_K$。换代表只差一个周期。平移拼砖在局部匹配拓扑下连续，故这个公式定义了连续读出，并由 $i(t)_K$ 的公式直接得到平移协变性。前若干层的坐标由其中最后一层决定，而 $i(t)$ 在这层可以取任意值，故 $i(\mathbb R^d)$ 在 $G$ 中稠密。给定 $T=F(0)$，连续性与平移协变性唯一确定这一公式。例如，把直线铺成单位区间，每三块标记第一块，周期群恰为 $3\mathbb Z$，不含任何 $2^K\mathbb Z$。

幽灵单砖的文献证明使用实际接边与唯一超砖合成。Chair44 的文献证明使用全局整数格配准（定理 5.6）、唯一父砖分割及保合法性的粗粒化（定理 6.4–6.6）。逐级归一化要求周期满足对所有 $n\ge0$ 都有 $p/2^n\in\mathbb Z^3$，于是 $p=0$（定理 7.1）。因此在固定整体标架的有限朝向拼砖空间中，两种真实单砖都无法用上述连续协变读出生成。满足内球判据的层级也与这种读出不相容。从拟议太极克莱因原胞构造合法的全空间铺法仍属 OPEN，源流、附加状态或不连续的窗口读出均可另行指定。[Smith 等，定理 5.1](https://arxiv.org/abs/2305.17743v2) · [Tsiokos，§7](https://arxiv.org/abs/2609.19214v1)

**从砖姿态读出双砖标记。** 替换规则有两种一级模板：八砖 $\Gamma$ 和九砖 $\Delta$。下方实验卡显示 $\Delta$ 模板及其展开，两个模板的姿态表见本节引证的枚举。设 $\eta=e^{i\pi/6}$，$G(z)=P_8+\eta z$，其中 $P_8$ 是参考砖从零编号的第八号顶点。对砖姿态 $F$，若 $FG$ 存在，且 $FG^{-1}$ 或 $FG^2$ 至少有一个存在，就记 $F$ 为 $1$。两种一级块各有一条三姿态链 $F,FG,FG^2$，前两砖恰是 Mystic 双砖。块间若有一步 $G$ 接触，两块的相对摆放就由接触两端的砖姿态确定。各块之间若只相差平移和 $60^\circ$ 的整数倍旋转，四类有序块对分别给出 $12,13,13,14$ 种候选摆放，每种都使两个块共用一个砖姿态。块的姿态集两两不交时，局部三姿态读法因此适用于满足这些条件的任意替换层级。

把砖的中心取为十四个顶点的平均。用八砖块自身的坐标，首砖到第三砖的位移为 $v=(36+40\eta-7\eta^2-27\eta^3)/14$，长度小于五条单位砖边。平直砖的中心在其内部。对弯边砖，要求登记中心仍在砖的内部，所引构造中的有界形变满足这一条件。此时砖内部两两不交保证两次点查询分别唯一读出 $1$ 和 $0$。平移搬动整块时，三姿态读法随砖一同搬动。因此，只要该铺法包含这个块并满足上述分块条件，$v$ 就无法保持全域的标记。

在一个有共同相位基准的 **MODEL** 仪器里，令一步和两步路线分别使代换索引每拍前进 $r=1,2$ 格。以单砖为种子，取超砖计数 $B_n=S_n+M_n$，模 $7$ 的周期为 $(1,1,0,6,6,0)$。设 $\zeta=e^{2\pi i/7}$。在首砖连续读四次复相干量，指数为 $B_{n+rj}+1$（$j=0,1,2,3$）。再以同一相位基准在起始索引 $n$ 读第三砖一次，指数为 $B_n+b$，其中 $b$ 是该处标记。指数为 $a$ 的读数为 $D_T e^{i\phi}\zeta^a$，五次读数共用未知相位 $\phi$。$D_T$ 为 $0<\gamma\le T$ 的零点相位 $e^{i\gamma\log 7}$ 按重数的平均，$N(T)$ 为计入的零点总数。

消去共同相位后，四次读数区分 $12$ 种路线与起始索引模 $6$ 的组合。第五次把每种组合分成两类，分别对应 $b=0,1$。按各次复误差的最大值度量，最近两组记录的半间距为 $|D_T|\sin(\pi/14)$。取 $T=2^{38}$，由[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)将零点写成 $1/2+i\gamma$，再用《OMEGA 统一》附录 C.1 的锐截断估计，逐次复误差至多 $c_T/5$ 时仍可解码，其中 $c_T=T\log 7/(2\pi\sqrt7\,N(T))$。在等幅双端口的实现中，两端口的功率始终各为 $1/2$。[姿态表与相干量证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/spectre-local-mark.md)

第二张卡展示实验绘制的有限代换块。

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="mystic-seven-plus-one-chiral-scale-flip" height="540"}
**Mystic 代换与定向符号。** 卡片在 $L\in\{0,1,2,3\}$ 各级显示 $(S,M)$ 计数和轮廓颜色。在整数级 $k$ 与 $k+1$ 之间，计数对应正在组装的第 $k+1$ 级，轮廓仍标记已完成的第 $k$ 级。品红轮廓标记相对根标架行列式为负的奇数级。世界标架取相同的奇偶符号，抵消后画面中的底层砖都保持同一手性。完整实验室还显示比值 $S_L/M_L$ 的曲线和矩阵恒等式的依据。
:::

---

## 30.9.3 Chair44 接触与克莱因喉环 {#sec-ch30-9-3}

Chair44 给出欧氏三维空间中独立的非周期拼砖结果。太极克莱因模型追问是否存在能读出它和 Spectre 的共同几何构造。

1. **三维欧氏单砖 `Chair44`（文献结果）。** 禁止镜像摆放时，Schmitt–Conway–Danzer 凸双棱柱没有对称群含余紧离散子群的铺法，但有以螺旋运动为对称的铺法。允许镜像摆放后，该双棱柱可以周期铺砖。`Chair44` 的定理允许全部欧氏等距摆放。在任一铺法内，各摆放等距变换的线性部分行列式全为 $+1$ 或全为 $-1$，分别对应原型与整体镜像两种手性。任何铺法都排除无限阶欧氏等距对称，包括非零平移和无限阶螺旋运动。[Tsiokos，arXiv:2609.19214v1，§1.1、定理 1.2、定理 7.4、推论 7.5、§10(3)](https://arxiv.org/abs/2609.19214v1)

   其骨架 $C_3$ 与 [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) 的八卦限剖分共享八去一的计数。顶角 $(1,2]^3$ 被挖去后，体积减少一个单位立方体，三个消失的外方面板恰好由三个新露出的内方面板补足。

   $$
   \begin{aligned}
   & C_3=[0,2]^3\setminus(1,2]^3,\\
   & \operatorname{Vol}(C_3)=2^3-1=7,\\
   & F_\square(C_3)=24-3+3=24.
   \end{aligned}
   $$

   `Superchair44` 的骨架是 $[0,4]^3\setminus(2,4]^3$。平移中心子椅 $[1,3]^3\setminus(2,3]^3$ 的七个单位立方体逐一填入外围七把子椅的向内凹口，母椅挖去的 $(2,4]^3$ 仍空着。第 3.1 节在 $2{,}388$ 个无重叠候选贴面位姿中列出 $44$ 个浮雕相配的位姿，记为 $A_{44}$。固定表 1 的中心位姿和七个外围骨架位置后，每个外围位置有 $3$ 种保持骨架的保向标架。逐一用图 7 的 $A_{44}$ 检查这 $3^7=2{,}187$ 种指派的所有内部面接触，只有表 1 的指派通过（有限枚举）。迭代八子椅代换 $L$ 次得到 $8^L$ 枚底层砖。[Tsiokos，arXiv:2609.19214v1，§3.1 表 1、图 7](https://arxiv.org/abs/2609.19214v1)

   代换闭包中实现了 $30$ 种面接触，见定理 3.1 与附录 E.1。对任意合法铺法，定理 6.4–6.5 保证每个细层面接触要么在同一父砖内，要么横跨一对粗化后相对位姿属于 $A_{44}$ 的父砖。按表 1 细分图 7 的全部 $44$ 种相邻父砖，所得面接触恰是上述 $30$ 种（有限枚举）。下文用跨粗层边界的格胞块判定全部有限整椅补丁的代换归属。[Tsiokos，arXiv:2609.19214v1，定理 3.1、6.4–6.5、附录 E.1、§10(2)](https://arxiv.org/abs/2609.19214v1)

2. **太极克莱因螺线管原胞（MODEL / OPEN）。** 双莫比乌斯带缝成的是紧致克莱因瓶。实验以 $\mathbb R^3$ 中的八字形参数化绘制克莱因瓶，并沿正则喉环追踪法向。闭克莱因瓶可光滑嵌入 $\mathbb R^4$ 和透镜空间 $L(4,1)$，其不可定向性排除了在 $\mathbb R^3$ 中的光滑嵌入（见[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)）。拟议 $\mathcal K_{\mathrm{sol}}$ 的构造、在 $L(4,1)$ 或螺线管提升中的嵌入以及展开读出仍属 OPEN。泛螺线管的冻结转移上链满足下式（[@thm-ch30-spectre-klein-cut-project-double-cover-anchors]）。

   $$
   \begin{aligned}
   & k_{\alpha\gamma}(u)=k_{\alpha\beta}(u)+k_{\beta\gamma}(u),\\
   & k_{\alpha\gamma}(u)\in\ker\pi_{\mathrm{sol}}.
   \end{aligned}
   $$

   若有延展配置和读出满足 §30.9.2 的层级假设，所得拼砖便没有非零平移周期。喉道转移关系是独立的拓扑恒等式，喉道动力学仍待构造。

   在固定整数格上，先看二进地址如何给出标签（手工推导）。设 $d\ge1$，格点 $n\in\mathbb Z^d$ 的父级地址由 $n-a$ 在各级模 $2^k$ 下的相容余数组成。所有相容余数组成紧空间 $\mathbb Z_2^d$。从这里连续读出有限个离散标签时，每个地址都属于一个标签恒定的余数类。取有限个这样的类覆盖全空间，设其中最大层深为 $K$。两个地址模 $2^K$ 相同，就必读出同一标签。因此 $2^K\mathbb Z^d$ 中的平移都保持读出。反过来，若格点标签具有这种统一模数，按余数类赋值即可连续延拓。

   每个格点只需查有限层，所需层深却可以没有统一上界。取 $a=(1/3,0,\ldots,0)$，其中 $1/3$ 是每一级上 $3$ 的逆元，模 $2,4,8,16$ 的余数依次为 $1,3,3,11$。对非零向量 $w\in\mathbb Z_2^d$，记 $v_2(w)$ 为其所有坐标共同被 $2^k$ 整除的最大层深 $k$。每个整数格点 $n$ 都有 $n\ne a$，所以可令 $k(n)=v_2(n-a)$ 并读出比特 $b_a(n)=k(n)\bmod2$。例如在三维中，$(7,0,0)$ 的层深为 $2$，因为 $3\cdot7-1=20$。移到 $(7,2,0)$ 后，层深降为 $1$。记 $e_1$ 为第一坐标的单位向量。余数类 $n-a\equiv 2^ke_1\pmod{2^{k+1}}$ 随 $k$ 增大逼近缺失地址，比特却交替变化，因此无法在那里连续延拓。

   给定相位 $p\in\mathbb Z_2^d$，在 $n\ne p$ 处按 $b_p(n)=v_2(n-p)\bmod2$ 着色。若 $p=m$ 属于嵌入的 $\mathbb Z^d$，允许格点 $m$ 单独取任一比特。所有 $1$ 都落在 $n\equiv p\pmod2$ 的余数类中，因此取任一标为 $1$ 的格点的坐标模 $2$，就得到相位的首位 $r\in\{0,1\}^d$。在每轴有三个连续格点的盒子里，若 $p$ 在某轴的奇偶性出现两次，则盒中有一对相差该轴两个格距的点与 $p$ 模 $2$ 同余。这两点至多有一个与 $p$ 模 $4$ 同余，所以至少有一个的深度恰为一。若三格盒内全为 $0$，就沿各轴取只出现一次的奇偶性，得到 $r$。只保留这个余数类，将 $n=r+2u$ 改记为 $u$，同时把每个比特取补。因为 $n-p=2(u-(p-r)/2)$，新着色遵循同一规则，相位为 $(p-r)/2$。若有例外格点 $m$，它变为 $(m-r)/2$，其比特也取补。初始盒每轴有 $3\cdot2^{k-1}$ 个连续格点时，前 $k-1$ 轮各用一个三格子盒读一位，再把整个盒子各边减半。最后一轮正好剩下三格。迭代读出的 $r_0,\ldots,r_{k-1}$ 给出 $p\equiv\sum_{j=0}^{k-1}2^jr_j\pmod{2^k}$。

   这个边长是最小的。令 $L=2^{k-1}$，取 $p=(L,\ldots,L)$、$q=p+Le_1$，盒中每轴的坐标为 $1,\ldots,3L-1$。两相位在共同的模 $L$ 余数类之外给出相同的深度。盒内属于该类的格点，各轴坐标只能是 $L$ 或 $2L$，所以盒内与 $p$ 或 $q$ 模 $2L$ 同余的点各只有相应的中心。对每个相位而言，该类内其余点的深度均为 $k-1$。把两个中心各自填为 $(k-1)\bmod2$，就得到同一个盒内图样，而两相位模 $2^k$ 不同。

   令 $X$ 为 $b_a$ 的整数平移闭包，收敛指任意有限格点集上的比特最终与极限一致。取平移约定 $(T_t b)(n)=b(n-t)$，则 $T_t b_a$ 的相位为 $a+t$。对 $X$ 中任一配置，依次取在扩大盒子上与之相同的平移，便得到一个收敛序列。由 $\mathbb Z_2^d$ 的紧性，可取子序列使相位 $a+t_j$ 趋于 $p$。在 $n\ne p$ 处，模 $2^{v_2(n-p)+1}$ 的相位一旦稳定，深度及比特便固定为相位 $p$ 的值。反过来，对 $p\notin\mathbb Z^d$，选整数向量 $t_j$ 使 $a+t_j\equiv p\pmod{2^j}$ 即可得到对应着色。对整数相位 $m$，选整数向量 $t_j$ 使 $a+t_j\equiv m-2^je_1\pmod{2^{j+1}}$，于是 $m$ 处深度恰为 $j$。分别让 $j$ 沿偶数和奇数趋于无穷，便得到 $m$ 处的两种比特。上面的有限盒读出给出连续满射 $X\to\mathbb Z_2^d$。非整数相位的原像恰有一个，整数相位 $m$ 的两个原像只在 $m$ 处异色。由着色公式，$T_t$ 使相位加 $t$，并将例外格点（若有）从 $m$ 移到 $m+t$，保留其比特。因此任一配置若以 $t$ 为周期，必有 $p+t=p$。由 $\mathbb Z^d$ 在 $\mathbb Z_2^d$ 中的嵌入可知 $t=0$。

   对初始着色 $b_a$，平移 $t\ne0$ 的深度记为 $h=v_2(t)$。在不断扩大的立方格中，翻转比特的格点比例趋于 $2/(2^{dh}(2^d+1))$。若一端的层深低于 $h$，两端的层深相同。若一端的层深高于 $h$，另一端的层深恰为 $h$。因此翻转恰好发生在两端中有一个层深为 $h+1,h+3,\ldots$ 时。层深恰为 $k$ 的格点占比趋于 $2^{-dk}-2^{-d(k+1)}$。对上述层深求和，再计入平移的两个端点，便得所述比例。未计入的 $k\ge K$ 至多占两个模 $2^K$ 的余数类，故计数收敛。三维中，平移 $(0,2,0)$ 会翻转 $1/36$ 的格点。

   **Chair44 的实际相位、逐层着色与连续性阻碍（文献结果与手工推导）。** 固定立方坐标标架。以 Tsiokos 第 2 节给出的带浮雕原型 $Q$ 为本手，令 $Y$ 为由 $GQ+t$ 铺成的空间，其中 $G$ 取行列式为 $+1$ 的 $24$ 种立方旋转（保向的带符号坐标置换），$t\in\mathbb Z^3$。全镜像的铺法可经一次整体反向等距变换配准到此约定（定理 5.6、7.4）。用格胞下角 $n$ 编号其中心 $n+(1/2,1/2,1/2)$，以覆盖该胞的砖标架和胞在砖内的位置作标签（共 $24\cdot7=168$ 类）。此编码确定每块带浮雕砖的位姿，且一致的砖位姿与合法接触由有限邻域检查，所以 $Y$ 在有限格胞逐点一致的拓扑中紧致。Tsiokos 的定理 6.4–6.6 给出逐级唯一的父砖和保合法性的粗粒化。命题 9.1 中同一拼砖 $T$ 的第 $k$ 级父砖锚点共同落在 $\alpha_k(T)+2^k\mathbb Z^3$，且 $\alpha_{k+1}\equiv\alpha_k\pmod{2^k}$。固定层数的父砖能从有限邻域识别，故 $p(T)=(\alpha_k(T))_k$ 连续，且 $p(T+t)=p(T)+t$。其像是包含稠密整数平移轨道的闭集，故满射到 $\mathbb Z_2^3$。文献以单个 $T$ 的探测原点 $v$ 定义 $q_k^T(v)=v-\alpha_k(T)$ 模 $2^k$，即 $-p(T-v)$ 的第 $k$ 级余数。$8^k$ 计数的是探测原点的相位类。原论文的推论 8.3 为代换不动点的标签类建立正则模型集结构。下文把代换闭包的归属推广到整个本手配准空间。[Tsiokos，arXiv:2609.19214v1，§§2、3.1、3.4，定理 5.6、6.4–6.6、7.4，§8.2、命题 9.1](https://arxiv.org/abs/2609.19214v1)

   在格点 $n$ 依次检验 $q_j^T(n)$（$j=1,2,\ldots$）。若第一个非零余数出现在第 $j$ 级，则 $v_2(n-p(T))=j-1$，输出 $(j-1)\bmod2$。把 $T$ 平移为 $T-n$ 后，每个固定层级都可从原点附近的有限格胞图样识别。非整数相位下，各格均在有限层停机。整数相位 $p(T)=m$ 下，只有格点 $m$ 一直等不到非零余数。

   在例外格点约定填 $0$。由上面对 $X$ 各相位原像的刻画，这样得到读出 $F:Y\to X$。每格的各个停机事件都是开闭集，例外事件 $\{T:p(T)=n\}$ 是闭集，因此 $F$ 是 Borel 映射。整数平移使 $n$ 和 $p(T)$ 同加 $t$，例外格点也随之平移并保留比特，故 $F(T+t)=T_tF(T)$。非整数相位处，对任一有限输出格块，固定余数至各格停机层数的最大值即可固定整块比特。因此 $F$ 在 $p^{-1}(\mathbb Z_2^3\setminus\mathbb Z^3)$ 的每一点连续。$T$ 的整数周期也会是 $F(T)$ 的周期，所以 $X$ 中的着色排除了 $T$ 的非零整数平移周期。

   检验完前 $k$ 级后，未定格点恰为 $\alpha_k(T)+2^k\mathbb Z^3$。在每轴有 $2^k$ 个连续格点的盒子里，各余数类恰出现一次，因此对每个 $T$，未定格点在不断扩大的立方盒中的密度恰为 $8^{-k}$。例如 $k=1$ 且 $\alpha_1(T)=(0,0,0)$ 时，七个含奇坐标的奇偶类已读出 $0$，全偶类须继续检验。

   对任一整数平移不变概率 $\mu$，整数平移在模 $2^k$ 的商群上遍历各类，故 $p_*\mu$ 在每一级都均匀。各级余数类确定测度，所以 $p_*\mu$ 是 Haar 概率。每个单点的概率至多为任意一级的 $8^{-k}$，而整数相位只有可数多个。因此对 $\mu$ 几乎每个 $T$，所有格点都能在有限层停机。固定一格，观测层数的均值由尾概率求和得 $\sum_{k\ge0}8^{-k}=8/7$。

   若必须只凭该格的模 $2^k$ 余数给出比特，已定各类可以完全读准。Haar 概率下，以该格未定为条件，深度恰为 $k+r$ 的概率为 $(7/8)8^{-r}$（$r\ge0$），因为每一级的八种提升中有七种打破同余。奇数 $r$ 的总概率是 $1/9$，所以在未定类填 $k\bmod2$ 使总体错误率最低，为 $8^{-k}/9$。这里 $k$ 数的是代换层级，实际格胞图样的观测半径另计，图样可能提供余数以外的信息。

   **由相位读取 Chair44 的完整标签（手工推导与有限枚举）。** 记表 1 的八子砖代换为 $S$。位姿 $(G,t)$ 的子砖位姿为 $(GH,2t+Gu)$，其中 $(H,u)$ 是表中的相对位姿。取 §8.2 中一个由合法种子生成的代换不动点 $T_*$，记其整数平移闭包为 $Y_0\subseteq Y$。代换连续且满足 $S(T+t)=S(T)+2t$。由唯一父砖，$S(T)$ 的第 $k+1$ 级锚点是 $T$ 的第 $k$ 级锚点的两倍，故 $p(S(T))=2p(T)$，特别地 $p(T_*)=0$。紧性与整数平移给出 $p(Y_0)=\mathbb Z_2^3$。[Tsiokos，§3.1 表 1、定理 6.4–6.6、§8.2、命题 9.1](https://arxiv.org/abs/2609.19214v1)

   设 $B=\{0,1\}^3$，$U=B\setminus\{(1,1,1)\}$，以 $L$ 记 168 个标签 $(G,c)$（$c\in U$）。格序取字典序，标签编号先按作者证书的 `orientation_group` 顺序，再按 $c$ 的字典序，从零起算。若 $(Gx)_i=s_i x_{\pi_i}$，令 $b_G(c)_i=s_i c_{\pi_i}+\min(0,s_i)$。这里 $b_G(c)$ 是旋转后单位胞的下角，负号下取原胞的上端。格址 $z$ 和标签 $(G,c)$ 唯一确定锚点 $t=z-b_G(c)$，整椅的七个格址为 $t+b_G(U)$。构造 $f_d$ 时取母椅锚点为零，把表 1 的每个 $(H,a)$ 放到子位姿 $(GH,Ga)$，在 $Ga+b_{GH}(c'')$ 处记录子标签 $(GH,c'')$。检查这八把子椅无重复地覆盖母椅细化后的 56 个格址。取格址 $2b_G(c)+d$ 的记录即得 $f_d(G,c)$，其中 $d\in B$。把证书中的 `children` 和 `legal_contacts` 分别与表 1 和图 7 对照。证书的 SHA-256 为 `44e9b3f6048497de02d1be72d0c80ddc94aaaf235382138c7468ffdbc5de5ff2`。[表 1](https://arxiv.org/pdf/2609.19214v1#page=12) · [图 7](https://arxiv.org/pdf/2609.19214v1#page=14) · [作者证书](https://github.com/ioannist/six-birds-tiles/blob/d90313a717994936f254990f88d2624bbcce5bcd/certificates/candidate_certificate.json)

   写 $u=p(T)$，把 $w$ 模 $2^j$ 的逐坐标最小非负代表记为 $[w]_j$。在格点 $n$，写 $n-u=\sum_{j\ge0}2^jd_j$。由锚点余数类，第 $j$ 级包含该格胞的骨架格胞下角为 $c_j=n-[n-u]_j$。两级下角相差 $c_j-c_{j+1}=2^jd_j$，所以 $d_j$ 是全局坐标中的子胞偏移。由唯一父砖及逐级配准，对每个 $T\in Y$，第 $k$ 级标签 $\ell_k$ 给出

   $$
   \ell_0(n)=f_{d_0}\circ f_{d_1}\circ\cdots\circ f_{d_{k-1}}(\ell_k).
   $$

   给定低位前缀 $w=(d_0,\ldots,d_{k-1})$，记上式的复合为 $f_w$。候选标签恰为 $f_w(L)$。由本原性，$T_*$ 中每种标签都出现。若标签 $\ell$ 出现在粗格点 $q$，取 $a=[n-u]_k$，把 $T_*$ 平移 $n-a-2^kq$，就会在此前缀下于 $n$ 实现 $f_w(\ell)$。每读一层，候选集合只会缩小。首次缩成单点所需的层数记为 $N$。例如 $n-u\equiv(0,0,2)\pmod 8$ 时，低位到高位的复合 $f_0\circ f_{(0,0,1)}\circ f_0$ 恒给出标签 $78$。[Tsiokos，定理 8.1 与图 12](https://arxiv.org/abs/2609.19214v1)

   固定 $n$，Haar 概率下每个长度为 $k$ 的前缀的概率都是 $8^{-k}$。计数时从 $L$ 出发，对每个新得到的集合 $D$ 生成八个像 $f_d(D)$，直至集合族闭合。这是把新映射接到复合的左边。反转全部长度为 $k$ 的字是一一对应，故这样数出的像集大小与实际从低位读起的计数相同。我们的有限枚举按大小分类，把六元素集合分为有七个单点像的 $A$ 类与没有单点像的 $B$ 类。第一层八个像均有 42 个元素，各有两个 24 元素后继和六个 $A$ 类后继。逐个检查可达集合，若第 $k$ 层到达 24 元素集合、$A$ 类、$B$ 类的字数分别为 $(c_k,a_k,b_k)$，就有

   $$
   \begin{aligned}
   (c_2,a_2,b_2)&=(16,48,0),\\
   (c_{k+1},a_{k+1},b_{k+1})&=(c_k,6c_k+a_k+6b_k,c_k+2b_k)
   \qquad (k\ge2).
   \end{aligned}
   $$

   单点的像仍为单点。令 $U_k$ 为非恒定的长度 $k$ 前缀数。递推给出 $U_k=c_k+a_k+b_k=28\cdot2^k-48$（$k\ge2$），而 $U_0=1$、$U_1=8$。因此 $\Pr(N>k)=U_k/8^k$。对尾概率求和得 $\mathbb E[N]=73/21$ 层。代入 $k=3$，得到 $512-176=336$ 个常值地址，与图 12 一致。若从低位起按互不重叠的三层分组，只等首个常值组，均值是 $3\cdot512/336=32/7$ 层。逐层检查最早前缀得到上述精确均值。前面的 $8/7$ 层对应只读奇偶比特。[Tsiokos，图 12](https://arxiv.org/abs/2609.19214v1)

   若每次读取六位，观察者恰好得到两层 Chair44 相位，与三级八分球地址等宽。由于 $U_2=64$，第一组的每个前缀都容许至少两种标签。如果每次重置都丢弃旧前缀，单独读一组始终无法确定标签。若保留旧前缀，只在组末判断，设 $M$ 为首次确定标签所需的组数，则 $\Pr(M>j)=U_{2j}/64^j$（$j\ge1$）。求和得 $\mathbb E[M]=1+28/15-48/63=221/105$ 组。两组之后仍未确定的概率是 $25/256$（手工推导）。

   **保持三轴循环与均匀计数的相位读出（手工推导）。** 完成 $m\ge1$ 帧后，令 $q=4^m$。两层 Chair44 细分对应一帧，故实际锚点相位 $\alpha_{2m}$ 取值于 $A_m=(\mathbb Z/q\mathbb Z)^3$，共有 $q^3=64^m$ 个余类。三轴循环 $\sigma$ 是保向旋转，唯一的父砖层级及其锚点随之旋转。球面侧同样有 $64^m$ 个地址词，每位轮换三个角标并固定中心标，所以只有全取中心的词不动。要求两侧读出都与 $\sigma$ 交换，并把各自的均匀计数推成同一分布。另要求格点侧的读出与每个平移相容。球面词只需三轴循环作用。[§30.10.1](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md#sec-ch30-10-1)

   格点平移在输出上可达任意值，故输出可写成 $A_m/H$，其中 $H$ 是零相位输出的平移稳定子，且 $\sigma H=H$。每个格点纤维有 $h=|H|$ 项，球面纤维也须有 $h$ 个词。若输出固定，其纤维内的非固定词每三个成一轨道，所以固定词数与 $h$ 模 $3$ 同余。$h$ 是二的幂，每个固定输出因而至少需要一个固定词。全体只有一个，故 $0+H$ 是唯一的固定输出，且 $h\equiv1\pmod3$。每个对角余类 $(t,t,t)$ 的像都固定，因此对角子群 $D_m$ 包含于 $H$，至多保留 $q^3/q=q^2=16^m$ 个输出。

   取 $Q_m=A_m/D_m$。若 $[a]$ 固定，则 $\sigma a-a=(t,t,t)$，连续作三次循环得到 $3t\equiv0\pmod q$。$3$ 在模 $q$ 下可逆，故 $t=0$、$a$ 位于对角线上，固定类只有零。一帧时，$Q_1$ 有五个三元轨道和零类。球面词有二十一个三元轨道及固定词 `333`。给每个输出三元轨道分配四个词轨道，按同一循环顺序映射，再把余下的一个三元轨道与 `333` 一起送到零，便得到每值恰有四个原像的 $F_1$。

   各帧可以沿实际相位约化保持前缀。记 $\rho_m:Q_{m+1}\to Q_m$ 为模 $4^m$ 约化。若一个类约化到零，减去一个对角代表后各坐标都可被 $4^m$ 整除。乘以 $4^m$ 后坐标同余，当且仅当原坐标模 $4$ 同余。因此 $\iota_m([a])=[4^m a]$ 给出 $Q_1$ 到 $\ker\rho_m$ 的等变同构。为 $Q_m$ 的每个非零轨道任选一个代表的提升，依同一循环顺序提升其余两点，并令 $s_m(0)=0$，得到等变截面 $s_m$。旧词 $w$ 和新帧词 $v$ 读为 $F_{m+1}(w,v)=s_m(F_m(w))+\iota_m(F_1(v))$。约化后读回 $F_m(w)$。给定输出，旧纤维的 $4^m$ 种选择与核中读数的四种新词选择相乘，得到 $4^{m+1}$ 个原像。这就在每层达到 $16^m$ 的上限。固定有限帧数 $m$ 后，确定性球面词读出的每个非空真纤维都对应第 $3m$ 层整胞的并集，胞界对面积无影响。在八分体内按立体角均匀抽样时，纤维概率等于该并集占整球面积份额的八倍，因而是无理数。[§30.7.3](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#sec-ch30-7-3)无论是否要求平移等变，从有限格点余类均匀抽样所得的确定性读出概率都是有理数，所以两边只有恒取同一输出时分布才相同。从太极克莱因原胞构造覆盖全空间的合法展开仍属 **OPEN**。

   同样长的未解码前缀，其格指数还可以不同。将同帧两组三位偏移记作 $u,v\in\{0,1\}^3$，令三个四进数字分别为 $u_i+2v_i$。这一接线中，每帧的中心步数为 $u\cdot v$。令 $a_k$ 为格指数恰为 $2^k$ 的全部未解码历史的总权，每个 $h$ 帧历史权重为 $64^{-h}$，空历史也计入。于是 $\sum_k a_k=221/105$。把实际转移按 $z^k$ 加权，生成函数的最靠近原点的两组三次极点满足 $z^3=61$ 和 $z^3=64$。因此三个余数类分别有 $a_{3j+r}=A_r61^{-j}+B_r64^{-j}+O(R^{-3j-r})$，其中 $R=(\sqrt{249}-1)/2$。代入 $z=2^{-s}$，最右实奇点为 $-\log_2(61)/3$，同一竖线上相邻极点的虚部相差 $2\pi/(3\log2)$。有理乘积公式逐条给出 $|2^k|_\infty |2^k|_2=1$；各层的质量由保留历史的解码转移决定。[六位接线、极点与三个余数类的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/chair44-central-count-transfer.md)

   固定格指数之后，读了多少帧也有可检验的分布。取中心数 $k=3j+r$，在该层所有未解码前缀中按 $64^{-h}$ 归一抽样，记所选前缀的帧数为 $H$。再给每帧乘一个变量 $y$，最近极点满足 $z^3=(64-3y)/y$。因此帧数的概率母函数含因子 $(61y/(64-3y))^j$，其余主因子在 $y=1$ 附近解析且非零。对固定的 $r$，当 $j\to\infty$ 时，均值为 $64j/61+O(1)$，方差为 $192j/3721+O(1)$，$(H-64j/61)/\sqrt{192j/3721}$ 收敛于标准正态分布。[条件帧数正态极限证明笔记，第 3 节](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/chair44-central-count-transfer.md)

   令 $\mathcal P$ 为每个格点的 $N$ 都有限的相位集。单格停机条件是余数类的开并集，由尾概率趋零与格点可数性，$\mathcal P$ 是 Haar 满测度的 Borel 集。格点与相位同加整数向量时相对地址不变，故 $\mathcal P$ 对整数平移不变。对任一有限图样，读到其中各格停机层数的最大值，就能在 $Y$ 的所有同余相位上确定该图样。因此 $\mathcal P$ 上每个相位在整个 $Y$ 中恰有一个原像，且原像在 $Y_0$。逆映射在 $\mathcal P$ 的相对拓扑中连续，也是 Borel 且平移协变的。该逆将 Haar 概率推为集中于 $Y_0$ 的平移不变概率。每个平移不变概率都经 $p$ 推到 Haar 并集中于这些单点纤维，因此 $Y$ 上的平移不变概率唯一。

   $T_*$ 由合法种子逐步扩大而成，故 $Y_0$ 的每个有限图样都出现在某个单标签代换块中。本原性使它出现在每个足够深的代换块中，因而在 $Y_0$ 的每个拼砖中都以有界间隔重现。于是 $Y_0$ 的每条平移轨道都稠密。给定前缀和一个候选标签，实现两者的拼砖构成 $Y_0$ 的非空开集。该开集的有限个平移已覆盖 $Y_0$，所以它有正概率。这说明 $73/21$ 也是只按顺序读取相位低位、要求 Haar 几乎处处准确时的最优均值。

   在任意平移的边长 $2^k$ 整数立方盒内，$[n-u]_k$ 恰遍历各余数一次。因此，同相位的两幅拼砖在盒内至多有 $U_k$ 处完整标签不同。若从每个原点读取同一个有限支撑 $H$ 上的图样，两图样有异的原点必在某处标签差异的 $-h$ 平移中，对某个 $h\in H$。故每个此类盒内至多有 $|H|U_k$ 个这样的原点。把整数边长 $M$ 扩到不小于它的最小二次幂，由 $U_k\le28\cdot2^k$ 得到上界 $56|H|M$，对盒的位置和同相位的两幅拼砖一致成立。这些原点的上 Banach 密度为零。对任一铺法，保留常值前缀的标签，再为其余每个余数类任选一个标签，就得到以 $2^k$ 为各轴周期的标号，其与原标号的差异密度至多为 $U_k/8^k$，趋于零。

   **代换闭包等于整个本手配准空间（本书的计算机辅助书面推导）。** 对每幅 $T\in Y$，任取由整把带浮雕椅组成的有限补丁。该补丁在某次原生椅代换中有整数平移副本。因此 $Y=Y_0$，回答了 Tsiokos 在 §10(2) 提出的代换闭包归属问题。配准、唯一层级和保合法性的粗化由原论文证明。对任意欧氏摆放，先按定理 5.6、7.4 作一次整体等距配准，再应用此结论。[Tsiokos，定理 5.6、6.4–6.6、7.4 与 §10(2)](https://arxiv.org/pdf/2609.19214v1#page=46)

   **有限补丁怎样跨过粗层边界。** 令 $J=\{i:u_i\in\mathbb Z\}$，这里 $\mathbb Z$ 嵌入 $\mathbb Z_2$，记 $r=|J|$。取包含补丁所有椅子承载格胞的整数格胞盒。设其下角坐标在第 $i$ 轴的最小值和最大值为 $m_i,M_i$。第 $k$ 层可能切开该盒的位置是满足 $m_i<b\le M_i$ 且 $b\equiv u_i\pmod{2^k}$ 的整数 $b$。候选位置有限，随层数递减。能在各层都留下的只有 $i\in J$ 时的平面 $x_i=u_i$。对充分大的 $k$，盒子沿每个非持续轴只占一个粗格区间，沿每个持续轴可用 $u_i$ 两侧的相邻区间覆盖，即使盒子只落在一侧。于是补丁由一个 $2^r$ 胞粗块覆盖。在原坐标中减去该层的格点余类代表，再缩回单位尺度，所得仍是 $Y$ 中的铺法，粗块可用同一套 168 个标签表示。[Tsiokos，定理 6.4–6.6、命题 9.1](https://arxiv.org/abs/2609.19214v1)

   若粗块出现在一个单标签代换块内，将该处再细化 $k$ 次。匹配的单位格胞下角和完整标签确定椅子的标架和锚点，因此每把椅子的完整位姿及刚性浮雕都一起复制。有限格胞图样也可先补齐其所属的全部整椅，再用这一论证。单标签代换块由其所属整椅的代换覆盖。本原性使每个标签出现在原生椅的代换和 $T_*$ 中。由于 $T_*=S^j(T_*)$，其中的一个本手恒等标架椅子给出原生椅任意深度的代换。反过来，$T_*$ 的合法种子保证其所有有限补丁均出现在代换迭代中。故以整椅代换中的有限补丁刻画 $Y_0$，等价于上述固定点的整数平移闭包。$r=0$ 时，粗块只有一个标签，归属随即成立。[Tsiokos，定理 3.1、8.1 与 §8.2](https://arxiv.org/abs/2609.19214v1)

   **一条或两条持续轴。** 当 $r=1,2$ 时，令 $P_J=\{v\in B:v_i=0\text{ 对所有 }i\notin J\}$。把粗块平移到 $P_J$，格址按字典序排。计算 $X_J$ 时，先枚举每条正轴边从低址到高址的有序标签对。两标签反推同一整椅位姿时接纳。否则要求两个七胞支撑不交。只要两个支撑中存在相差一个带符号单位向量的格址，就检查归一化相对位姿 $(G^{-1}H,G^{-1}(t'-t))\in A_{44}$，其中 $(G,t)$ 和 $(H,t')$ 分别为先、后两椅的位姿。检查针对整个支撑，包含所读块以外的接触。相邻格址由不同椅子覆盖时，它们必共享一面。薄方块先连接四条边的有序对表，再按格址字典序对两条对角线用同一整椅规则排除重叠与不合格的面接触。引理 5.3–5.5 保证实际铺法中的每个粗词都在 $X_J$ 中。[Tsiokos，引理 5.3–5.5](https://arxiv.org/abs/2609.19214v1) · [图 7](https://arxiv.org/pdf/2609.19214v1#page=14)

   代换语言 $L_J$ 独立由表 1 生成。以全部 168 个单标签的八胞像为初集。对已知八胞块 $w$，按 $x\mapsto f_{x\bmod2}(w_{\lfloor x/2\rfloor})$ 得到边长四的像，加入其中下角在 $\{0,1,2\}^3$ 的 27 个八胞窗口，反复取并直至不再增长。累计大小为 $168,600,1278,1398,1410,1410$。每次加入的窗口在单标签迭代中出现。反过来，更深的任一八胞窗口投回前一层，在每轴至多占两个格胞，可在前一层的单标签块内补成一个八胞窗口。递推因而穷尽这套语言。取每个八胞块内所有与 $P_J$ 平移同形的限制，得到 $L_J$。单标签迭代中出现的任一有序对或薄方块都能在所在块内沿缺少的轴补成八胞块。[Tsiokos，表 1](https://arxiv.org/pdf/2609.19214v1#page=12) · [§8.2 的中央块核查程序](https://github.com/ioannist/six-birds-tiles/blob/d90313a717994936f254990f88d2624bbcce5bcd/paper/scripts/seed_language_closure.py)

   跨持续平面的下一层细化从下侧母胞取子偏移 $1$，从上侧母胞取 $0$。在非持续轴上，同一粗块的格胞共用该轴偏移 $e_i\in\{0,1\}$。因此对 $v\in P_J$ 令 $d_i(v)=1-v_i$（$i\in J$），其余轴令 $d_i(v)=e_i$，逐项计算 $F_e(w)_v=f_{d(v)}(w_v)$。按各轴选择与各 $e$ 对 $X_J$ 的每个词取像，然后与 $L_J$ 比较，得到下表。

   | $r$ | 四边连接数 | $\lvert X_J\rvert$ | $\lvert L_J\rvert$ | 每个 $e$ 的 $\lvert F_e(X_J)\rvert$ | 每个 $e$ 的 $\lvert F_e(X_J)\setminus L_J\rvert$ |
   | --- | --- | --- | --- | --- | --- |
   | $1$（任一轴） | — | $612$ | $444$ | $75$ | $0$ |
   | $2$（任两轴） | $4102$ | $4098$ | $860$ | $186$ | $0$ |

   设 $W_k$ 为覆盖原补丁的第 $k$ 层粗词。充分大的相邻两层上，持续平面相同，其他轴上的覆盖区间嵌套，故 $W_k=F_e(W_{k+1})$。粗化保证 $W_{k+1}\in X_J$，表中包含关系给出 $W_k\in L_J$。再细化这处语言中的出现位置即可复现原整椅补丁。

   **三条持续轴与整数相位的纤维。** 当 $r=3$，用整数平移将相位移到零。此时各层锚点余类都为零，除以二粗化即可保持零相位，细化以原点为中心。在中央八胞 $C=\{-1,0\}^3$ 内，每一址 $x$ 的母胞仍在 $x$，子偏移是 $x\bmod2$。故中央块的代换是 $\Phi(w)_x=f_{x\bmod2}(w_x)$。用上面的八张表逐一检查 168 个标签得到 $f_d^2=f_d^3$，从而 $\Phi^2=\Phi^3$。每层中央块是往上两层的块经 $\Phi^2$ 所得，故它被 $\Phi$ 固定，并与相邻层的固定块相同。该块代换 $k$ 次便给出 $[-2^k,2^k)^3$ 内的完整标签，确定全空间铺法。

   中央格胞的固定标签迫使其整椅位姿在该胞处由原位子椅再现。表 1 中 $H=I$ 的偏移只有 $0$ 和 $\mathbf 1=(1,1,1)$，而 $2t+Gu=t$ 要求 $t=-Gu$。锚在零点的外角椅在 $C$ 中占一胞，锚在 $-G\mathbf 1$ 的中央椅占七胞。两把中央椅必重叠。若有中央椅，唯一缺胞由外角椅覆盖，两椅共享单位面板。以中央椅归一化，外角椅的相对偏移为 $\mathbf 1$，图 7 第 10 项迫使两椅标架相同，所以至多有 24 种种子。若全为外角椅，相邻卦限共享单位面板。用一侧椅子的逆标架把它转到正卦限，另一侧位于恰有一个负坐标轴的卦限。图 7 中偏移为零的第 16、18、21 项分别唯一决定这三种邻接的相对标架。八个卦限的邻接图连通，正卦限的三个保向坐标置换至多给出三个种子。[Tsiokos，表 1](https://arxiv.org/pdf/2609.19214v1#page=12) · [图 7](https://arxiv.org/pdf/2609.19214v1#page=14)

   上述 1410 个语言块中，移到 $C$ 后恰有 27 个满足 $\Phi(w)=w$。也可按字典序填入 $C$ 的八个标签，逐格只取对应 $f_{x\bmod2}$ 的固定标签，每添一格便按整椅规则与已填各格检查，去重后得到同一组，分为 24 个两椅种子和 3 个八椅种子。§8.2 将语言种子实现为逐层嵌套的铺法，分成大小为 24 和 3 的两个保向立方旋转轨道，达到 $24+3$ 的上界，并给出整个 $Y$ 的零相位纤维。对任意整数相位 $m$，其纤维是这 27 幅铺法平移 $m$ 所得，由 $T\mapsto S(T-m)+m$ 固定。若 $T\in Y$ 满足 $S^k(T)=T$（$k\ge1$），则 $(2^k-1)p(T)=0$。该奇数在 $\mathbb Z_2$ 中可逆，故 $p(T)=0$ 且 $S(T)=T$。[Tsiokos，§8.2](https://arxiv.org/pdf/2609.19214v1#page=42)

   四个相位层覆盖全部 $Y$，而固定点的平移闭包已包含于 $Y$，故 $Y=Y_0$。在轨道闭包的层面，整个本手配准空间就是此极限周期代换的铺砌空间。Tsiokos 的推论 8.3 为代换不动点的标签类给出正则模型集结构与纯点衍射。各相位纤维的衍射需另行论证。[Tsiokos，推论 8.3](https://arxiv.org/pdf/2609.19214v1#page=43)

   固定 $Y$ 中任一零相位不动点，记其合法中央种子为 $w$。由 $p(Y_0)=\mathbb Z_2^3$，可取 $V\in Y_0$，使 $p(V)\in\mathbb Z_2^3\setminus\mathbb Z^3$，即至少一个坐标不属于嵌入的 $\mathbb Z$。由上面的图样重现性，存在整数平移 $U=V+t$，其中央块为 $w$。该平移仍属于 $Y$，且 $p(U)=p(V)+t$ 仍在 $\mathbb Z^3$ 之外。$S^j(U)$ 与该不动点在不断扩大的立方盒上一致，而原点奇偶比特随 $j$ 交替，因为 $v_2(p(S^j(U)))=j+v_2(p(U))$。故无论整数相位处如何填补该比特，奇偶读出在 $Y$ 的每个整数相位原像处都不连续。

   完整拼砖的逆在 $\mathcal P$ 上可以连续，同时在例外相位有多个原像。若某格的前缀始终留下多个候选标签，各层候选集交集中的每个标签都能由 $Y$ 中同相位的拼砖实现。取实现该标签的拼砖，使其相位在越来越长的前缀上一致，再用紧性取极限即可。任取 $\mathcal P$ 上的一个逆像，其平移轨道稠密于 $Y$，且仍在 $\mathcal P$ 上方。因此 $Y$ 中这些不同原像都能成为逆映射沿 $\mathcal P$ 的极限，连续延拓无法跨过这些相位。

   **每个相位上恰有多少幅铺法（手工推导，以上述逐级唯一父砖为前提）。** 整数相位上有 $27$ 幅。非整数相位 $u$ 若与某条体对角线 $t(1,\pm1,\pm1)$（$t\in\mathbb Z_2$）上的点相差整数向量，恰有 $6$ 幅。其余相位恰有一幅，包括只有一个或两个整数坐标的相位。因此 $\mathcal P$ 正是恰有一个原像的相位集。由 Barge 与 Sadun 对椅形铺砌族的分类可读出，平面无修饰椅的相应数目是 $5,2,1$。[Barge 与 Sadun，arXiv:1101.3369，§5.2](https://arxiv.org/abs/1101.3369)

   先看一次细分。椅子占 $2\times2\times2$ 立方体去掉一格，以 $m\in\{0,1\}^3$ 记缺格的位置，以 $q\ne m$ 记所读格胞的位置，并写 $\bar q=\mathbf1-q$。取偏移为 $\delta$ 的子格。若 $\delta=\bar q$，它落在中心子椅内，$(m,q)$ 不变。否则它落在填满该卦限的外围子椅内，$(m,q)$ 变为 $(\bar q,\delta)$。表 1 中，中心子椅和偏移 $c=0$ 的子椅沿用父砖标架，其余六把外围子椅的标架 $H_c$（$c$ 为偏移）满足 $H_{Cc}=CH_c$，其中 $C(x,y,z)=(y,z,x)$。缺角方向相同的三个标架是 $G,GC,GC^2$。若位置 $q$ 的格胞在标架为 $G$ 的椅内占原型位置 $c$，则在标架为 $GC^i$ 的椅内占 $C^{-i}c$，而 $c\ne0$ 时 $GC^iH_{C^{-i}c}=GH_c$。又 $q=\bar m$ 就是 $c=0$，所以 $\delta=\bar q$ 或 $q=\bar m$ 时标架不变，其余情形的新标架只由 $(m,q)$ 决定。沿格点 $n$ 的偏移序列 $d_k$ 从高层往低层读。若 $\{d_k,\bar d_k\}$ 变动无穷多次，则每次变动后 $q=d_k$，$m$ 等于上一对中的一个值，因而 $q\notin\{m,\bar m\}$。此后第一个不等于 $\bar q$ 的偏移把 $(m,q)$ 和标架都改写成与更高层的选择无关的值，但标架还依赖改写前的 $(m,q)$。再经过一次变动，改写前的 $(m,q)$ 也已唯一。这种情形在任意高的层都出现，故各层标签唯一。若从某层起 $d_k\in\{d,\bar d\}$ 且两值都出现无穷多次，则从该层起 $q\in\{d,\bar d\}$ 保持不变，$m=\bar q$，标架也不变。缺角有两端可选，每端有三个标架，共六列标签，每列都与两张偏移映射相容。

   再看 $n-u$ 的各坐标。两个非整数坐标的二进位从某处起相同，当且仅当两数之差为整数。从某处起互补，当且仅当两数之和为整数，因为逐位取补就是 $y\mapsto-1-y$。整数坐标的二进位最终恒定，非整数坐标则不然。所以对非整数相位，偏移最终停在一对相反值中，恰好等价于 $u$ 满足上述对角线条件，此时三个坐标都不是整数。若该条件不成立，每格的标签唯一，由 $p$ 满射得恰有一幅。若成立，任一格点与原点在足够高的层上同属一个粗格，整幅铺法由原点的标签列决定，故至多六幅。反过来，对每列标签和每个 $k$，取第 $k$ 级标签与该列相同、相位与 $u$ 模 $2^k$ 同余的拼砖，由紧性取极限，便得到实现该列的拼砖。例如 $u=(1/3,1/3,1/3)$ 时，因 $-1/3=\sum_{j\ge0}4^j$，原点的偏移从低位到高位交替为 $(1,1,1)$ 和 $(0,0,0)$。令 $R(x,y,z)=(-x,-z,-y)$，六幅铺法的原点标签恰为 $(G,(0,0,0))$，其中 $G=I,C,C^2,R,RC,RC^2$。对全部 $168\cdot167$ 个有序异标签对作有限枚举，八张偏移映射之下的回路都是单个标签对上的自环，固定同一对的偏移只能是一个值或一对相反值，每对相反值恰固定六个标签，与上述计数一致。[Tsiokos，§3.1 表 1、定理 6.4–6.6](https://arxiv.org/abs/2609.19214v1)

   §10(2) 中仍开放的是几何分类。固定一把椅子，当包含它的逐级超椅不能穷尽空间时，这些祖先超椅的并集可能有哪些几何形态，在合法铺法中怎样相接？原论文 §6 给出一个例子，其中一支祖先的并集为闭卦限，另一支填满其补集的闭包。如何从太极克莱因原胞取得 Chair44 相位、构造覆盖全空间的合法展开，则是独立的开放问题。[Tsiokos，§6](https://arxiv.org/pdf/2609.19214v1#page=28) · [§10(2)](https://arxiv.org/pdf/2609.19214v1#page=46)

   **固定观测格上的 Spectre（文献结果与手工推导）。** 先比较固定观测格上是否存在这样的二进相位。固定整体朝向和手性，以一套 Spectre 铺法的平移闭包为 $\Omega$，取其具有全支撑的典范 $\mathbb R^2$ 平移不变概率 $\mu$。平移作用在 $L^2(\Omega,\mu)$ 上有纯点谱。其傅里叶模 $\mathcal F$ 来自 $\mathbb R^2\times\mathbb R^2$ 中秩四切割投影格的对偶格，故至多需要四个生成频率。在本铺法的物理坐标中，频率 $\beta\in\mathcal F$ 对应平移 $x$ 的乘子 $e^{2\pi i\beta\cdot x}$。[Baake、Gähler、Mazáč 与 Sadun，arXiv:2411.15503v3，§5 定理 9 与备注 10、§6 推论 11](https://arxiv.org/abs/2411.15503v3)

   任取固定的满秩格嵌入 $A:\mathbb Z^2\to\mathbb R^2$，只取平移 $An$。原特征基仍张成 $L^2(\Omega,\mu)$，其特征标在两个生成元上的取值为 $(e^{2\pi i\beta\cdot Ae_1},e^{2\pi i\beta\cdot Ae_2})$。不同频率的特征标可以重合，采样后的作用也可能失去遍历性。把任一非零联合特征函数按原特征基展开，在两个生成元下分别比较系数，每个非零系数对应的特征标都必须与该函数的相同。因此实际出现的特征标恰为 $\mathcal F$ 的限制像 $\Gamma_A$。这是有限生成阿贝尔群，其挠子群有限。

   若可测相位 $p:\Omega\to\mathbb Z_2^2$ 几乎处处满足 $p(T+An)=p(T)+n$，令 $r_k(T)$ 为 $p(T)\bmod 2^k$ 的第一坐标。函数 $e^{2\pi i r_k(T)/2^k}$ 的模恒为一，在 $Ae_1$ 和 $Ae_2$ 下的乘子分别为 $e^{2\pi i/2^k}$ 和 $1$，故其特征标的阶恰为 $2^k$。例如 $k=2$ 时，沿第一轴走一步就乘以 $i$。对固定的 $A$，$2^k$ 必须整除 $\Gamma_A$ 的挠子群的指数，故不可能有涵盖所有层级的相位。

   若存在到上述二维奇偶着色包壳 $X$ 的平移协变着色，再用连续映射 $X\to\mathbb Z_2^2$ 恢复相位，就会得到这个不可能的相位。因此，此观测格上连几乎处处可测的着色也不存在，全局 Borel 或连续着色也随之排除。以砖内标点定义的横截面、使用可变观测格或余循环的读出，以及其他类型的非周期输出，仍需各自分析。这里由拼砖寻找二进相位，§30.9.2 的读出则由标准二进螺线管生成拼砖。

**沿缺角对角线观察（MODEL / ARGUED）。** 固定外围七把骨架，只让密度均匀的中心椅绕缺角对角线转动。原位有 $21$ 个单位接触面。转过 $60^\circ$ 后，每一列的投影质量都保持原值，共面接触面积却降为零，中心椅还与一把邻椅有体积重叠。循环置换坐标使椅身具有 $120^\circ$ 对称。把投影写成大立方体与缺角立方体的投影之差，两块立方体各自的投影都关于轴心中心对称，因此再有 $180^\circ$ 对称。两种对称合起来给出 $60^\circ$ 对称。

把端点对齐、等时等长的两条腰路的共同法向装在这条对角线上，以四元数共轭施加终端自旋。两路从同一指针出发，终端指针的带符号轴向分量相同。若将二转路线校准到恰好就位，一转路线会留下角差 $\delta=2\arctan(19/180)$。在质心坐标中取 $t=x+y+z$、$w=x+\omega y+\omega^2z$，其中 $\omega=e^{2\pi i/3}$。保留深度时，首次能随转角 $\theta$ 改变的矩出现在四阶，$\mathbb E[tw^3]=-(127/280)e^{3i\theta}$。只保留各列质量时，首次出现在六阶，$\mathbb E[w^6]=(73/84)e^{6i\theta}$。在同一安装下，两种矩都能辨别这对路线。

也可给两路共用一个随零点变化的安装相位 $\gamma\log 2+\beta_0$，其中 $\beta_0$ 固定。先将两种矩各自除以其原位值，再在同一探测标架中取实部的符号。经典 RH 定理给出非平凡零点的实部 $1/2$。含端点的 Landau 界与零点计数给出相位等分布。按重数计入 $0<\gamma\le T$ 的零点，四阶与六阶读数的两路异号比例分别趋于 $3\delta/\pi$ 与 $6\delta/\pi$。每路单看一个符号，正负号的比例各趋于 $1/2$。这是单个读数的边缘分布，下面改用同一零点的五次曝测来保留联合分布。[经典 RH](ch22-s04-critical-line-and-rh.md#conj-riemann-hypothesis) · [含端点的 Landau 界](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope) · [骨架偏航矩证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/chair-yaw-moments.md)

**五次净空曝测（MODEL 算例）。** 固定中心椅的大立方体中心，将七把无修饰外椅沿各自朝外的三个坐标方向分别撤开 $1/10$ 个格长。先在有净空时设定转角，再测是否相交。允许边界接触。对于折到 $[0,\pi/3]$ 的转角 $\alpha$，中心椅在坐标方向的最大伸出量为 $2(\cos\alpha-1)/3+2\sin\alpha/\sqrt3$。这个量达到 $1/10$ 时恰可通过，再增大角度就会侵入外椅。按椅身的 $120^\circ$ 周期把角度乘三，得到通过窗半径 $r=6\arctan(\sqrt3(40-\sqrt{1428})/86)$。

取约化相位 $x=3\gamma\log 2$ 和步长 $s=\pi/3$。每路在抽取任何零点之前固定安装偏移，整个样本共用这一偏移。五次曝测共享同一零点和相位零位。设 $y$ 为终端转角和安装偏移之和的三倍。若 $x+y$ 在模 $2\pi$ 的半径 $r$ 窗内，则记 $\log 2$ 位 $A=1$。四次 $\log 4$ 曝测分别检查 $2x+y+c_j$，其中 $(c_1,c_2,c_3,c_4)=(0,s,3s,4s)$。至多通过一档，记其标签为 $J$，全未通过时记 $J=0$。擦去零点和两路的试验配对后，仍保留每路 $(A,J)$ 的联合分布。

在均匀相位下，容许两路安装偏移相差至多 $0.02$ 弧度时，遍历共同安装角与允许的相对偏移，两份联合分布的最小总变差约为 $0.006262615$。容许偏移首次增至 $\delta-\frac23(s/2-r)\approx0.039277141$ 弧度时，可取两路的 $y$ 为 $s-3r$ 与 $-r$。此时两路在 $A=1$ 的窗内都有等长的 $J=1$ 子窗，其余三档的子窗为空。边缘分布也相同，所以两份联合分布完全一致。若两路仍按同一零点与同一相位零位配对，$\log 2$ 位在约 $16.33\%$ 的相位上不同。安装偏移差达到 $\delta$ 时才可抵消相对转角，使同一输入下的五个位逐次一致。[净空阈值与总变差证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/chair-clearance-exposures.md)

为量化有限高度误差，在 $X=8^m$ 处用[有符号的尖截断陆道和](https://github.com/the-omega-institute/trureturing-books/blob/2a4f27702de5e240aba07d7df2dfbbd3e799b3f6/books/omega-unification/zh/appendix-c.md#L7-L33)。RH 把零点幂和除以 $\sqrt X$ 后化为相位和，主项为 $-T\log 2/(2\pi\sqrt X)$。在 $1\le m\le M=\lfloor\log T/(3\log2)\rfloor$ 上以 $1/m$ 加权，主项合计为 $O(T)$，余项合计为 $O(\sqrt T(1+\log T)^3)$。除以按重数计的零点数 $N(T)\asymp T\log T$，Erdős–Turán 界给出的区间误差为 $O(1/\log T)$。每个记录事件只用有界个相位区间，故同一估计对所有固定安装角一致，也适用于最小总变差。

第三张卡展示无修饰椅的组装。完整实验室逐格核对覆盖。这组方块也给出一个扫掠算例。

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="chair44-seven-eighths-octant-superchair" height="540"}
**七卦限椅的组装。** 在 $0\le\lambda<1$ 时，八把骨架的计算位移均非零。接近终点时，微小位移可能在加到世界坐标时被舍入，也可能在屏幕上不足一个像素。完整实验室的小图将 $\lambda=0$ 时分离的 $192$ 块外露面板与两种组装终点比较，子椅总体积始终为 $56$。同手性模式在 $\lambda=1$ 时八把全部就位，超椅骨架有 $96$ 块外露单位方面板。完整实验室的镜像模式在终点反转一把外椅的旗并把它移出，另外六把外椅与中心椅就位。移开外椅会断开九处共面邻接，每处露出两块面板，外露面板总数增至 $114$。旗与位移是画法，带浮雕接触的枚举见 Tsiokos。
:::

**无修饰外座中的扫掠（MODEL）。** 七把外椅各沿所在八分体的三个外向坐标方向退开同一距离 $d\in[31/256,33/256]$ 后固定，以单位立方体的棱长为单位。允许边界接触，以内部重叠为碰撞。把两条等长、端点可对齐的腰线路线接到同一竖轴上，一次与两次转向分别驱动偏航 $\theta_1=2\arctan(144/745)$ 与 $\theta_2=2\arctan(65/756)$。名义短扫掠只走起止角之间的区间。实际偏航连续，每一时刻可以偏离名义值 $1/32$ 弧度，随后可绕经过偏航后的外包 $2\times2\times2$ 立方体中心的任意水平轴倾斜至多 $2\arctan(1/1024)$，再沿每个坐标平移至多 $1/512$。

对于整个退距范围，两次转向的短扫掠保证全程通过的起始偏航恰为 $[-a_*+1/32,a_*-\theta_2-1/32]$ 模 $\pi/2$，其中 $0.125365761<a_*<0.125365762$ 弧度。可用区间约宽 $0.01669570504$ 弧度，中点为 $-\theta_2/2$。从这个中点出发，两次转向的短扫掠始终通过，一次转向的短扫掠必经碰撞姿态。对齐后的端点与弧长读数相同，逐时检查碰撞便能区分两条路线。

取 $d=31/256$，令偏航半角的正切为 $0.0627651066$，平移为 $(1/512,0,0)$。分别绕两个水平坐标轴的正、反方向施加最大倾角，四种姿态均通过。绕方向 $(4720,-5569599,0)/5569601$ 施加同样的倾角，中心椅的一个内点进入下方外椅的内部。[安全起始偏航与斜向碰撞证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/chair-swept-yaw-window.md)

::: {.example #ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit title="定量核验：Spectre—Mystic 五阶渐近比与佩尔不变量恒等式及 Chair44 跨维组合账本"}
以下用整数矩阵核验 `Spectre` 的聚合代换计数，并用单位立方体及其高维对应物核对无修饰椅形骨架（`手工推导` / `NUM`）。

1. **`(Spectre, Mystic)` 幺模递推的精确佩尔（Pell）不变量 $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$**：自单枚种子 $(S_0, M_0) = (1, 0)$ 起，由 $S_{n+1} = 7S_n + 6M_n,\; M_{n+1} = S_n + M_n$ 引入平移变量 $X_n := S_n - 3M_n$，一步消元即得二阶佩尔自守矩阵（行列式 $4^2 - 15\cdot 1^2 = +1$，呼应 [`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul) 与 [`cf_convergent_determinant`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant)）：

   $$
   \begin{aligned}
   & \binom{X_{n+1}}{M_{n+1}}
   =\begin{pmatrix}4&15\\1&4\end{pmatrix}\binom{X_n}{M_n},\\
   & X_{n+1}^2-15M_{n+1}^2=X_n^2-15M_n^2=1,\\
   & T_n=S_n+2M_n,\\
   & \lim_{n\to\infty}\frac{S_n}{M_n}=3+\sqrt{15}.
   \end{aligned}
   $$

   设 $q_n=S_n/M_n$（$n\ge1$）及 $\alpha=3+\sqrt{15}$。递推给出 $q_{n+1}=7-1/(q_n+1)$。从 $q_1=7>\alpha$ 出发，对每个 $q_n>\alpha$ 都有 $\alpha<q_{n+1}<q_n$，故比值从上方递减趋近 $\alpha$。交替的是下表的相对定向符号。

2. **前五级的代换计数、相对于根标架的累计定向与佩尔不变量（$n=0,\ldots,4$）。**

| 级 $n$ | $(S_n:M_n)$ | $T_n$ | $S_n/M_n$ | 相对定向 | 佩尔不变量 |
| --- | --- | --- | --- | --- | --- |
| $n = 0$ | $(1 : 0)$ | $\mathbf{1}$ | 未定义（$M_0=0$） | $+$ | $\mathbf{1}$ |
| $n = 1$ | $(7 : 1)$ | $\mathbf{9}$ | $7.000000$ | $-$ | $\mathbf{1}$ |
| $n = 2$ | $(55 : 8)$ | $\mathbf{71}$ | $6.875000$ | $+$ | $\mathbf{1}$ |
| $n = 3$ | $(433 : 63)$ | $\mathbf{559}$ | $6.873016$ | $-$ | $\mathbf{1}$ |
| $n = 4$ | $(3409 : 496)$ | $\mathbf{4{,}401}$ | $6.872984$ | $+$ | $\mathbf{1}$ |

3. **挖角椅 $[0,2]^N\setminus(1,2]^N$ 的体积、边界面板和代换（$N=1,2,3,4$）。**

| 空间维数 $N$ | 挖角椅体积 $2^N - 1$ | $(N-1)$ 维单位面板数 | 几何代换与接触约束 |
| --- | --- | --- | --- |
| $N = 1$（直线） | $2^1 - 1 = \mathbf{1}$ | $2$ 端点 | 单位区间铺满直线时有周期 $1$ |
| $N=2$ | $2^2-1=3$（L 形三方格） | $8$ 单位边 | 同一种无修饰 L 椅有 $3+1=4$ 的精确代换，`Spectre` 的 `Mystic` 来自另一套接边规则 |
| $N=3$ | $2^3-1=\mathbf7$（占 $\frac78$） | $24-3+3=\mathbf{24}$ 单位方面板 | 无修饰骨架有 $7+1=8$ 的精确代换。带浮雕的 `Chair44` 标架锁定为文献结果 |
| $N = 4$（四维超椅） | $2^4 - 1 = \mathbf{15}$（配 $1$ 袋 $= 16$） | $8\times 8 - 4 + 4 = \mathbf{64}$ 立方胞面 | 无修饰几何代换 $15 + 1 = 16$ 成立；已测对称锁标族粗粒化受阻，一般四维锁标仍开放（`文献结果` / `OPEN`） |

**中心座位的体积读数（MODEL 算例）。** 上表的八把无修饰椅已经拼成超椅。固定外围七把椅以及中心椅外接立方体的中心，以该中心为坐标原点。超椅缺角为 $V=[0,2]^3$，中心椅为 $C=[-1,1]^3\setminus[0,1]^3$，七把外椅的并集为 $U=[-2,2]^3\setminus(V\cup C)$，边界不影响体积。让待测中心椅绕第一坐标轴转动 $R_\phi$，在同一坐标系内测两种占据体积。

$$
\begin{aligned}
J&=\operatorname{Vol}(R_\phi C\cap U),\\
L&=\operatorname{Vol}(R_\phi C\cap V).
\end{aligned}
$$

原位有 $J=L=0$。转过 $90^\circ$、$180^\circ$ 或 $270^\circ$ 时，均有 $J=0$、$L=1$。原位的一枚单位立方体被移入超椅缺角，座位空出一格，与外椅的共用面板数由 $21$ 降为 $18$，与之共用面板的外椅由 $7$ 把减为 $6$ 把。这三个错位姿态均能通过零重叠检测。此处读的是固定裸骨架内的末端候选位姿，带浮雕的实际接触约束另由上文给出。

取《OMEGA 统一》附录 G.12.1 的两条等长腰面路线，端点对齐、共用闭合输运，并规定每圈重复绕夹具第一坐标轴的末端旋转。把第一条路线的末态校准到就位姿态，两路共用这个读数坐标系。由两个单位自旋 $(745+144i)/\sqrt{575761}$ 与 $(756+65i)/\sqrt{575761}$ 得相对自旋 $(180-19i)/181$，故 $n$ 圈后的相对空间旋转相位为 $((180-19i)/181)^{2n}$。按经典 RH [@conj-riemann-hypothesis]，非平凡零点为 $\rho=1/2+i\gamma$。取同一正纵坐标 $\gamma$，模型为两路各指定 $n=\lfloor\gamma/2\rfloor$ 圈。首个正纵坐标的包围区间 $(14.134725139,14.134725145)$ 给出 $n=7$。[两路自旋标定](https://github.com/the-omega-institute/trureturing-books/blob/40a4c42a1692f20a8b13258f167800a5d7c81087/books/omega-unification/zh/appendix-g-waist-spin-calibration.md#L5) · [首个正零点区间](https://github.com/the-omega-institute/trureturing-books/blob/40a4c42a1692f20a8b13258f167800a5d7c81087/books/omega-unification/zh/ch03-s04-s04-prime-frequency-clock-filters.md#L188)

`ARGUED / CERT` 垂直于转轴取两个厚度均为一的截面层，负半轴一层为正方形 $D=[-1,1]^2$，正半轴一层为 $D\setminus Q$，其中 $Q=[0,1]^2$。七圈的相位写成 $b-ia$，满足 $a>b>0$。旋转后的正方形伸出 $D$ 的四块角三角形各有面积 $t=(a+b-1)/(a+b+1)$。令 $B$ 为 $D$ 外同时位于旋转后的 $Q$ 和空间正象限内的面积。负半轴一层贡献 $4t$，正半轴一层由容斥得 $2t+B$。七圈时该公共小三角形的面积为 $B=b^3/[2a(1+a)^2]$。正半轴一层中，旋转后的完整正方形在正象限的面积为 $1$，旋转后的缺角占去其中的 $b/(2a)$。于是

$$
\begin{aligned}
J&=6t+\frac{b^3}{2a(1+a)^2},\\
L&=1-\frac{b}{2a}.
\end{aligned}
$$

以单位立方体体积为单位，精确有理计算给出 $0.268002<J<0.268003$、$0.950604<L<0.950605$。设两路的重叠读数各自允许绝对误差至多 $\epsilon$，缺角读数各自允许至多 $\eta$，四项误差均可在各自的闭区间内独立取值。与校准原位相比，两路联合报告的误差矩形相交当且仅当 $J\le2\epsilon$ 且 $L\le2\eta$。取 $\epsilon=1/6$、$\eta=1/4$，仅用重叠读数时两路的可能报告区间相交，因为 $J<1/3$。再加入缺角读数，因 $L>1/2$，联合报告的误差矩形分离。这是确定性的有界误差判别。[七圈重叠体积证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/chair-seven-lap-overlap.md)
:::

同一组计数还可用来考察一个一维读头。规定字母替换 $S\mapsto S^7M$、$M\mapsto S^6M$，从 $S$ 起步。两条替换都包含两个字母，因而无限固定词的字母频率由计数矩阵的正主特征向量给出。上式的比值给出 $M$ 的频率 $\lambda=1/(4+\sqrt{15})=4-\sqrt{15}$。这个无理数排除了最终周期。读者能否从逐字的测量记录中看出这一点，取决于如何编码。将 $S,M$ 分别放在射线 $(3,4,12)$、$(3,-4,12)$ 上，归一化平方均为 $(9,16,144)/169$。以 $s=\sqrt{P_z/P_x}$ 代入[喉道保真度](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#sec-ch30-8-3)，整条记录恒为 $25/34$，一个恒写 $S$ 的周期词也给出这串读数。改用 $(1,2,1)$、$(1,4,1)$ 并取 $s=\sqrt{P_y/P_x}$，则 $S$ 读作 $9/10$、$M$ 读作 $25/34$。逐次绝对误差小于两读数之差的一半 $7/85$ 时，在中点 $139/170$ 作阈值判别即可逐字恢复这个一维词（手工推导）。

**同一窗口，向前一圈后分开（MODEL）。** 取正零点纵坐标 $\gamma$，用同一个素数钟为两条等时腰球路线取址。设 $x=\gamma\log 3/(2\pi)$，只取 $\{x\}\in[1/2,1)$ 且 $r=\lfloor x\rfloor+1$ 的二进赋值为 $9$、$10$ 或 $11$ 的情形。一次转向路线与两次转向路线的起始深度分别为 $r-1$ 与 $2r-1$，两路共同推进一圈时深度各加一。读头按槽位记录起始深度 $d$ 模 $512$ 的余数、符号 $(-1)^d$，以及从 $d$ 开始的 $63$ 个有序字母和颜色。深度 $k$ 处的颜色是 $\nu_2(3k-1)\bmod2$。在偏移 $0\le j\le63$ 内，$3j-4$ 都不是 $512$ 的倍数，因此两路在这些位置上的颜色相同。

先在符号登记地址上取 $r=487936$。若一次实际零点观测落在半格 $487935.5\le x<487936$，便产生这个地址。该半格是否含有这样的零点仍待检验。两路的深度为 $487935$ 和 $975871$，余数都是 $511$，符号都是 $-1$。从零开始数偏移，两个窗口都只在 $1,8,16,24,32,40,48,56$ 处读到 $M$。交换两路的槽位，记录完全相同。把两个窗口同时前移一位，末位分别读到 $M$ 和 $S$，这时就能区分两种槽位指派。

令 $\theta=\{r\lambda\}$。深度 $d$ 处的 $M$ 指示位为 $\lfloor(d+1)\lambda\rfloor-\lfloor d\lambda\rfloor$。用 $\theta$ 和 $\{2\theta\}$ 代入这两个窗口的取整差，可得前 $63$ 个字母相同而第 $64$ 个不同的相位区间为 $[1-\delta,1-\delta/2)$，其中 $\delta=63\lambda-8=244-63\sqrt{15}$。由冻结声明 $\mathtt{riemannHypothesis}$，每个非平凡零点为 $\rho=1/2+i\gamma$，故固定底数 $X>1$ 有 $X^{i\gamma}=X^\rho/\sqrt X$。先从 $(T,2T]$ 内全部正零点中按重数均匀抽取一枚。考察二维环面上的 $(x/4096,\lambda x)\bmod1$。每个非零整特征 $(h,k)$ 的频率 $(h/4096+k\lambda)\log3$ 由 $\lambda$ 的无理性知非零。在固定频率处相减 $2T$ 与 $T$ 的兰道和得到 $O_{h,k}(T)$，除以该窗按重数计的零点数 $\sim T\log T/(2\pi)$ 就趋于零。Weyl 判据因而给出环面 Haar 分布。令 $v=x\bmod4096$，登记条件选取七个半区间 $[r_0-1/2,r_0)$，其中 $r_0=512,1024,\ldots,3584$。现在对该登记事件取条件律；其 Haar 概率为 $7/8192$。在各区间内，$\theta$ 等于第二坐标加上 $\lambda(r_0-v)$ 再模一，给定 $v$ 时仍均匀。各条边界的 Haar 测度为零，故在给定登记条件下，固定窗口的分开比例趋于 $\delta/2$。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [兰道相位和界](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope) · [区间计算与零点抽样证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/throat-register-window.md)

沿正则喉环 $v=0$，$F_u$ 沿方位切向，$F_v$ 在径向与轴向的分量以同一比例系数乘上 $\cos(u/2)-2\sin(u/2)$ 和 $\sin(u/2)+2\cos(u/2)$，两式的平方和为 $5$。由 $F(u+2\pi,v)=F(u,-v)$，一圈后 $F_u$ 保持而 $F_v$ 反号，因此连续的单位法向 $n$ 反向，两圈后复原。每圈读取一次法向符号，读数严格交替。

**在路线转接处读法向（MODEL 算例）。** 给前述等时腰面路线共用一个定向法向标架，规定 $S$ 走一圈、$M$ 走两圈。每次转接只保留当前圈数的奇偶与此前 $62$ 个有序字母，并始终使用同一个二值编码。从均匀机械相位 $y\in[0,1)$ 与独立等概率的初始奇偶出发，每次转接把相位加 $\lambda$ 后模一。$62$ 字母记录中只有一个历史可接两种字母。从这里选 $S$，经 $63$ 步回到该历史，圈数奇偶反转。要求这条回路的每一步在两种初始奇偶下都翻转读数，便唯一确定编码，整体反号除外。

这个编码只在分支处选 $M$ 时失去翻转。该相位区间的两种首次返回间隔为 $433$ 和 $496$ 步。连续翻转 $495$ 次的起始相位恰为 $[0,55-433\lambda)$，概率约为 $0.179\%$。若另一个编码在 $S$ 回路的一条带奇偶标记的边上失去翻转，则任意 $181$ 步内都会遇到这条边，因此它无法取得同样的概率。要求连续翻转 $496$ 次，最佳概率降为零。

用同一正零点制备两个标记。沿用 $x=\gamma\log 3/(2\pi)$，取 $\beta=\lambda/(1+\lambda)$、$H=1-\beta$。在固定的相位零点下读出 $U=\{x/2\}$、$V=\{\beta x\}$。只登记 $h=\{V-\beta\{2U\}\}<H$ 的样本，取 $y=h/H$、初始奇偶 $\lfloor2U\rfloor$，随后由模型推进。按重数抽取 $(T,2T]$ 内的正零点，登记后的初态分布趋于上述均匀相位与独立等概率的奇偶。若只在制备时让第二标记有至多 $\epsilon<\beta$ 圈的圆周误差，保证通过登记并连续翻转 $495$ 次的极限条件比例为 $\max(55-433\lambda-2\epsilon/H,0)$，条件取于无误差时已登记的样本。与物理自旋 $1/2$ 的比较属于 MODEL。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [兰道相位和界](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope) · [零点计数](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error) · [编码最优性证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/waist-flip-code.md)

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="klein-solenoid-frustration-aperiodic-projection" height="540"}
**克莱因瓶喉环的法向与有限螺壳。** 卡片在 $0^\circ$、$360^\circ$、$720^\circ$ 分别显示 $1$、$72$、$568$ 枚记号，舞台读数和完整实验室的曲线图在这三处给出法向点积 $+1,-1,+1$。四层螺壳各有 $1,8,63,496$ 枚记号，其位置由独立的绘图规则指定。完整实验室可在偶层青色、奇层品红且反向、层高相差 $0.045$ 的沃格尔螺壳与紫色同高方格间切换，同一相位的喉环和法向保持相同。
:::

无修饰 L 椅能用四枚同形子椅拼成二倍椅，即使平面旋转群 $\mathrm{SO}(2)$ 是交换群。具体到 `Spectre`，接边规则和超砖合成决定了 `Mystic` 的角色。具体到 `Chair44`，带浮雕的接触约束决定了哪个 $\mathrm{SO}(3)$ 标架指派可以实现。旋转群的差别提供 MODEL 对照。四维无修饰椅 $C_4=[0,2]^4\setminus(1,2]^4$ 也有 $15+1=16$ 的精确代换，共覆盖 $240$ 个单位超立方体。Kamenetsky 报告的粗粒化障碍限于所检验的对称锁标族，一般四维锁标仍属 OPEN。半单分解 $\mathfrak{so}(4)\cong\mathfrak{su}(2)_L\oplus\mathfrak{su}(2)_R$ 是另一项结构对照。

第五张实验卡并列展示弯边 Spectre、七立方体椅和分成两片的四维超椅。

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="dimension-three-homochiral-lock-vs-4d-obstruction" height="540"}
**跨维代换比较。** 卡片在 $d\in\{2,3,4\}$ 间切换，突出相应单砖。二维底座标示 Spectre 的 $7+1=8$ 个代换单元。完整实验室的曲线图比较 $8$ 个 Spectre 超砖、$8$ 把三维子椅、$16$ 把四维子椅，以及对应单砖的 $14$、$24$、$64$ 个边界单元。完整实验室的依据栏另行逐格核对无修饰椅形，$4$、$8$、$16$ 把子椅分别覆盖二倍椅的 $12$、$56$、$240$ 个单位胞。
:::

---

## 30.9.4 拼砖结论、模型边界与素数圆弧 {#sec-ch30-9-4}

下表并列两种真实单砖的拼砖结论，以及拟议的太极克莱因展开。

| **二维严格手性单砖 `Spectre`** | **三维强非周期单砖 `Chair44`（2026）** | **拟议太极克莱因螺线管原胞 $\mathcal{K}_{\mathrm{sol}}$** |
| --- | --- | --- |
| **几何载体**　欧氏平面 $\mathbb E^2$，另有分圆格在 $\mathbb C^2$ 中的提升 | **几何载体**　欧氏空间 $\mathbb E^3$ 中的多立方体骨架 | **拟议环境**　为螺线管原胞考虑透镜空间 $L(4,1)$ 或另行指定的螺线管提升（MODEL） |
| **母砖**　`Tile(1, 1)` 的 $14$ 条等长边，$\kappa=\frac12$ | **骨架**　七卦限椅 $C_3$，有 $24$ 块单位方面板 | **拓扑起点**　双莫比乌斯带缝成闭克莱因瓶，$\chi=0$，可光滑嵌入 $L(4,1)$ |
| **周期对照**　平直母砖在允许镜像时有混合手性的周期铺法。实验条纹的滑移反射商是 $\mathcal K^2$ | **周期对照**　无修饰椅可周期铺砖。`SCD` 只用保向摆放已有螺旋对称铺法，允许镜像后可周期铺砖 | **闭合与嵌入**　$\mathcal K_{\mathrm{sol}}$ 的闭合、嵌入及展开读出（OPEN） |
| **匹配**　S/Z 弧示范局部错开，实际匹配规则来自 `Spectre` 定理 | **匹配**　候选贴面位姿 $2{,}388$ 种，浮雕相配 $44$ 种，全部本手配准铺法的面接触并集为其中 $30$ 种（§30.9.3） | **拓扑对照**　克莱因瓶 $w_1\ne0$ 与圆周双覆叠无截面 |
| **层级**　$7S+1M$，其中 $M$ 是双砖复合体，$\mathbf M=\begin{pmatrix}7&6\\1&1\end{pmatrix}$ | **层级**　中心子椅填外围七椅的向内凹口，固定中心位姿与外围骨架后，$2{,}187$ 种保向标架指派中有 $1$ 种通过接触检查（见 §30.9.3） | **模型对照**　腰部反演 $[1:k]\leftrightarrow[k:1]$ 与独立的螺线管上链关系 $k_{\alpha\gamma}=k_{\alpha\beta}+k_{\beta\gamma}$ |
| **定向**　$\boldsymbol{\Sigma}_{\mathrm{Klein}}$ 逐步反转相对于根标架的定向符号，两步复原 | **定向**　允许镜像时，`Chair44` 的每种铺法仍全为本手或全为镜像手 | **喉环法向**　沿正则喉环一圈反向，两圈复原。$360^\circ$ 与 $720^\circ$ 的自旋类比属 MODEL |
| **空间非周期性**　欧氏平面无非零平移周期（Smith 等，文献结果） | **空间非周期性**　每种合法的三维 `Chair44` 拼法都排除无限阶欧氏等距对称（Tsiokos，文献结果） | **空间非周期性**　投影层级假设排除非零平移。标准二进螺线管的连续协变读出必有满秩周期，其他构造仍属 OPEN |
| **结构时间**　$\Delta\tau>0$ 为 MODEL 读法，推导仍属 OPEN | **结构时间**　$\Delta\tau>0$ 为 MODEL 读法，推导仍属 OPEN | **结构时间**　$\Delta\tau>0$ 为 MODEL 假设，动力学仍属 OPEN |

最后，我们将本节全部内核声明、非周期单砖与螺线管文献脉络以及开放边界封入四层认识论审计框：

::: {.remark #rem-ch30-spectre-chair44-baake-sadun-literature title="Spectre、Chair44（2026）、Baake—Gähler—Sadun 螺线管包壳与切割投影准晶的文献脉络及四层认识论审计（文献结果 / OPEN）"}
本节全部论断按以下四层认识论契约严格分界：

1. **Lean 声明。** 八条 OmegaMath 声明在锁文件中的公理列表为空。其余十二条声明给出 §30.9.2 所引用的结论。[@thm-ch30-spectre-klein-omega-axiom-free-anchors] · [@thm-ch30-spectre-klein-cut-project-double-cover-anchors]

2. **二维非周期单砖 `Hat`/`Spectre` 与 $\mathbb{C}^2$ 螺线管包壳文献（`文献结果`，超出上述冻结声明的部分未在本书形式化）**：连续统单砖族 `Tile(a, b)`、`Hat = Tile(1, √3)`（混合手性拼法）、平直 `Tile(1, 1)` 在保向摆放下的弱手性非周期性、允许镜像时的混合手性周期铺法，以及严格手性弯边单砖 `Spectre`（含 `Mystic` 替换矩阵 $\mathbf{M} = \begin{pmatrix}7&6\\1&1\end{pmatrix}$）由 D. Smith、J. S. Myers、C. S. Kaplan 与 C. Goodman-Strauss 确立（*Combinatorial Theory* **4**(1), #6, 2024, arXiv:2303.10798；*Combinatorial Theory* **4**(2), #13, 2024, arXiv:2305.17743v2）。克莱因瓶滑移条纹是本节实验采用的周期例子。`Hat` 与 `Spectre` 的四维 $\mathbb{C}^2$ 提升控制点、`CASPr` 切割投影重投射、分支流形螺线管逆向极限包壳、纯点衍射谱与整切赫上同调群由 M. Baake、F. Gähler 与 L. Sadun（arXiv:2305.05639, 2023；*Israel J. Math.* **270**, 449–485, 2025）及 M. Baake、F. Gähler、J. Mazáč 与 L. Sadun（arXiv:2411.15503, 2024；参 M. Baake、F. Gähler、J. Mazáč & A. Mitchell, arXiv:2502.03268, 2025）建立；

3. **三维椅形拼砖、螺旋周期前驱与 2026 年强非周期单砖 `Chair44` 文献（`文献结果`）**：经典非周期拼砖与替换椅形模型集见 R. M. Robinson（*Invent. Math.* **12**, 177–209, 1971）、R. Ammann、B. Grünbaum & G. C. Shephard（*Discrete Comput. Geom.* **8**, 1–25, 1992）及 J.-Y. Lee、R. V. Moody & B. Solomyak（*Ann. Henri Poincaré* **3**, 1003–1018, 2002；*Discrete Comput. Geom.* **29**, 525–560, 2003）；只用保向摆放即可作螺旋堆叠、允许镜像时也可周期铺砖的三维凸双棱柱见 P. Schmitt（1988）与 J. H. Conway & L. Danzer（1993；L. Danzer, 1995）；单连通欧氏空间不可定向闭超曲面嵌入禁律见 H. Samelson（*Proc. Amer. Math. Soc.* **22**, 300–301, 1969）；三维欧氏强非周期严格手性单砖 `Chair44` 由 I. Tsiokos（arXiv:2609.19214v1，2026 年 9 月）给出构造与证明，其浮雕接触图谱、代换闭包的接触计数和固定中心的标架枚举见 §30.9.3。F. Flicker（arXiv:2609.23783, 2026 年 9 月）与 C. Goodman-Strauss（arXiv:2609.24779, 2026 年 9 月）给出独立核验与结构剖析，D. Kamenetsky（arXiv:2610.00916, 2026 年 10 月）证明已测对称四维锁标族在 $N = 4$ 处粗粒化闭合失败（无对称限制的四维锁标单砖仍开放）；

4. **手工推导与数值账本（`手工推导` / `NUM`）**：`Tile(1, 1)` 在 $\kappa = \frac{1}{2}$ 处的等边归约、$\mathbb{E}^2 / \langle T_1, T_2\rangle \cong \mathcal{K}^2$ 覆盖群恒等式、S/Z 圆弧的有号高度对称性与最大法向错开 $\sigma/2$、[@ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit] 中佩尔不变量 $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$ 的二阶矩阵证明、渐近比 $\frac{6}{\mu_+ - 7} = 3 + \sqrt{15}$ 与五阶账本及 $C_N$ 的 $2^N - 1$ 体积与面板计数均由初等几何与精确算术核验。§30.9.3 用模重合与 Haar 概率推导完整标签的相位读出。本书在同节以有限整椅接触证书和四个相位层的书面论证推出 $Y=Y_0$，回答 Tsiokos §10(2) 的代换闭包归属问题。原论文的极限周期结构与纯点衍射推论针对其代换不动点的标签类。

5. **统一模型诠释与开放前沿边界（`MODEL` / `OPEN`）**：跨维拓扑挫败展开三元组 $\mathfrak{A}_\Omega$（[@def-ch30-spectre-chair44-klein-solenoid-duality]）及四维半单劈裂对照属跨领域 **`MODEL`**；高阶皮索/劳齐分形视界上的纠缠熵标度律（[@prob-ch39-p2e-fractal-horizon]）、连续统四维自旋-$2$ 爱因斯坦引力动力学涌现（[@prob-ch34-gravity-dynamics-and-coupling]）、黑洞视界量子信息幺正性（[@prob-appendix-d-time-horizon]）及全息虫洞与量子纠缠等价猜想 $\mathrm{ER}=\mathrm{EPR}$（[@conj-er-equals-epr]）均严格保持 **`OPEN`**。
:::

条带实现了替换计数和相对定向符号，仍有秩为一的平移群。拟议的克莱因原胞若要读出无周期欧氏拼砖，仍须给出排除各方向周期的机制。

时间方向也有一个可算的投影。用素数 $p=2,3,5,7,11,13$ 的六只钟，从环面上的均匀初相位出发，每拍让第 $p$ 只钟前进 $\lambda\log p$ 圈，按半圆记一位。由[经典 RH 的冻结声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点均在临界线上。在固定宏观高度段 $[\epsilon T,T]$（$0<\epsilon<1$）内按重数均匀选起始零点。序号每隔 $k$ 拍摄一次，当 $k/\log(T/2\pi)\to\lambda$ 时，固定拍数的字分布趋于上述模型。当 $\lambda=1$，每只钟的 $m$ 次曝光有 $2m$ 个不同的正测度字，来自 $m$ 条互异直径切出的开弧。完整地址共有 $(2m)^6$ 个字，随长度只作多项式增长。只读右侧三钟 $7,11,13$ 的逐拍异或时，前四拍的 16 个字全能出现，五拍只余 30 个，缺少 $01010$ 与 $10101$。这些数来自时间字的圆周切点次序。 [素数钟有限字证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/prime-clock-words.md)

为何同一零点序列会给出六个均匀初相位？对每个非零整模式 $h$，唯一分解给出非零频率 $\sum_p h_p\log p$。固定频率的 Landau 零点和为 $O_h(T)$，允许频率对应素数幂。宏观区间的零点数为 $\asymp T\log T$，故 Weyl 判据给出六维 Haar 极限。记 $L=\log(T/(2\pi))$。黎曼–冯·曼戈尔特计数和 RH 估计 $S(t)=O(\log t/\log\log t)$ 给出，对每个固定 $r$ 及区间内的起点一致有 $\gamma_{j+rk}-\gamma_j=2\pi rk/L+o(1)$。极限半圆边界的 Haar 测度为零，逐字概率收敛，有限字母表上即为总变差收敛。对于 $\lambda=1$，切点是 $1/4-j\log p$ 和 $3/4-j\log p$（模一）；$\log p$ 无理，故它们互异。一组指定严格半圆的交若非空，是一段连通开弧，因此各开弧的符号字两两不同。将三个素数各自按切点排序、在弧中点取符号，再对三个字逐位求异或，即可重建上述字数。

可以用两种方式量出交替字与这套时钟的距离。理想高度间距固定为 $2\pi$ 时，容许逐拍改变曝光高度，同一拍三钟共用一个改变量。使交替字出现所需最大绝对改变量的下确界为 $\pi(1-5/(2\log13))=0.07955105\ldots$。若五拍始终严格等距，只把共同步长 $\lambda$ 从一向上调，则任一指定交替字的概率到 $\lambda_*={21}/({8\log13})=1.02341202\ldots$ 仍为零。在 $\lambda_*<\lambda<2/\log7$ 内该概率为正。刚过阈值时，八个三钟字分拆中素数 13 的允许弧长从零线性长出，素数 7、11 的允许弧长均为正，故每个交替字的概率为 $0.03218969\ldots(\lambda-\lambda_*)+O((\lambda-\lambda_*)^2)$。 [逐拍容差与等距步长证明笔记，第 2、3 节](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/prime-clock-words.md)

在逐拍扰动实验中，给定单钟五位字 $w$，设 $G$ 为五个中心 $w_j/2-j\log p$ 的最大圆周空隙。覆盖中心所需的最短弧长为 $1-G$，故最大高度改动至少为 $(2\pi/\log p)\max(0,1/4-G/2)$。对异或为十进制掩码 $10$ 的全部三钟分拆逐项取三下界的最大值，再求最小，得到上述下确界 $E$。最低位对应第一拍，掩码 $(1,9,2)$ 在高度改动 $(0,0,0,E,-E)$ 处达到两个边界；把后两项的绝对值略增即全部严格满足。翻转一钟得另一条交替字。

等距实验的弧次序只在 $\lambda\log p=h/(2d)$（$h$ 为整数，$1\le d\le4$）时改变。对掩码 $10$，从 $1$ 到 $\lambda_*$ 没有正长度分拆。其右侧至 $2/\log7$ 的八个三元掩码为 $(3,13,4),(3,18,27),(7,9,4),(7,22,27),(28,13,27),(28,18,4),(24,9,27),(24,22,4)$。每组的三个弧长同为 $2-\lambda\log7$、$5/2-\lambda\log11$、$4\lambda\log13-21/2$。因此单个交替字在开启点的右导数恰为 $32\log13\,(2-\lambda_*\log7)(5/2-\lambda_*\log11)$。

[第三十一章](ch31-arc-calculus-and-riemann-hypothesis.md)用素数极小圆弧体 $\Delta\mathcal T_p$ 探索赤道腰环与零点的几何联系。谱锁的 MODEL / OPEN 问题是能否定义从这些素数原胞读出 $\xi$ 零点的构造，并由该构造解释凯莱比的单位模。函数方程给出零点配对 $\rho\leftrightarrow1-\rho$。例如 $(s-\tfrac14)(s-\tfrac34)$ 同样关于 $s\mapsto1-s$ 对称，两个零点都偏离临界线。本书所引的冻结临界线定理独立给出黎曼非平凡零点的定位（[@conj-riemann-hypothesis]），凯莱等价式的前提是 $\rho\ne0$。[@thm-cayley-critical-line-criterion]

$$
\begin{aligned}
& \xi(s)=\xi(1-s),\\
& \left|\frac{\rho-1}{\rho}\right|=1
\ \Longleftrightarrow\ \operatorname{Re}(\rho)=\frac12
.
\end{aligned}
$$

**用接触窗比较目标高度上下的零点（MODEL 算例）。** 将 §30.9.3 的七把无修饰外椅沿两个水平坐标各向外移 $1/8$ 个单位，固定中心椅的竖直转轴。扫角全程要求椅体内部互不相交，且中心椅的标记底面与东北凹口的底面保持正面积接触。给等长且端点对齐的单转、双转路线配同一装置，将终态自旋分别转换为半幅 $h_1=\arctan(144/745)$、$h_2=\arctan(65/756)$ 的单调扫角。避碰半幅 $\beta$ 满足 $\cos\beta+\sin\beta=9/8$，且 $h_2<\beta<\min(h_1,2h_2)$。单转的扫角放不进任何避碰区间。双转可在标记底面对准东北凹口的区间内通过，所读接触窗的半宽为 $\beta-h_2$。

在校准过的有向角度坐标上，用双转扫角把五个窗的短弧中点编程为 $\phi+4\gamma\log p+s_p$，其中 $p\in\{2,3,5,7,11\}$，$s_p$ 为固定偏移。保留 $3,5,7$ 三个标签，把 $2,11$ 合成保留重数的无序对。可信诊断给出共同疑点集 $\{2,5\}$ 或 $\{5,11\}$。每个候选高度独立拟合原点 $\phi$，容许疑点集中一路任意报数，其余各路的中点误差独立受限。若两种高度能生成同一份报告，就称它们相容。

令 $D_*=\pi/(2\log(22/9))$，$\delta=4D_*\log(22/21)$，每路误差上限取 $e_*=\delta/4\approx0.0817543$ 弧度。以零点 $\gamma$ 为锚，令 $q=\gamma-\gamma'-D_*$。比较的是严格低于和严格高于 $\gamma-D_*$ 的最近正零点。两种解释的健康中点各可移动 $e_*$，消去共同原点后，各对残差必须落在同一条长 $4e_*$ 的圆弧上。两路健康的具名残差在小 $q$ 时相距 $\delta-4q\log(7/3)$。上方零点有 $q<0$，超出弧长。下方零点有 $q>0$，相容时须交换两个匿名值。以 $u=4\gamma\log(2/11)+4D_*\log(11/3)+s_2-s_{11}$ 为交换相位，允许的相位弧随 $q$ 趋零收敛到 $[-\delta,\delta]$。

临界线定理与 Littlewood 的零点计数余项保证两个严格邻点都逼近目标。[冻结的截面 Landau 界](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)给出交换相位在圆上的渐近均匀分布。因此按重数统计不超过截点的正零点，选下方邻点的相容比例趋于 $\delta/\pi\approx10.4093\%$。选上方邻点时，每个足够高的锚点均不相容。[接触窗与严格邻点证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/291607a9747e30707adb7a8727211ef52dcf3fb4/experiments/quantum-geometry/ch30-s09-notes/chair-contact-window-neighbours.md)

下方实验室汇集接缝、代换、超椅组装和螺壳示意。接下来[§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)先在八分之一球原胞上合拢贝里路径积分、观察者分级注意力反重力与本源“自指 $\theta^*$”时间引力，随后[第三十一章](ch31-arc-calculus-and-riemann-hypothesis.md)继续讨论[素数圆弧路径积分](ch34-s28-riemann-path-integral-and-prime-arcs.md)与[赤道腰环和黎曼谱](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)。

::: {.viz src="spectre-chair44-taiji-klein-sandbox" height="620"}
**Spectre、Chair44 与太极克莱因展开模型实验室（`spectre-chair44-taiji-klein-sandbox`）。** HTML 版的五张实验卡分别调节弧高缩放系数 $\sigma\in[0,1]$、`Mystic` 代换层级 $L\in\{0,1,2,3\}$、`Chair44` 骨架组装进度 $\lambda\in[0,1]$、克莱因瓶喉环相位 $\theta\in[0^\circ,720^\circ]$ 和维数 $d\in\{2,3,4\}$。单卡嵌图提供舞台和播放、调节控件。打开完整实验室即可查看曲线图与依据栏，在组装卡切换同手性与镜像缺陷画法，在喉环卡切换有限螺壳与同高方格。PDF 和 EPUB 的单卡图为预设状态的静态图，下方完整实验室使用封面缩略图。
:::
