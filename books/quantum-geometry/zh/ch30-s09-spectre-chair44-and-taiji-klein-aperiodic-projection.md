# 30.9 幽灵单砖（Spectre）、三维 Chair44 与太极克莱因展开模型 {#sec-ch30-spectre-chair44-and-taiji-klein-aperiodic-projection}

> *“幽灵 Spectre Strictly Chiral Aperiodic Monotile, 应该与太极极小圆弧体阴阳双莫比乌斯带咬合而成的无界克莱因流形有关系, 都是很基础的元素, 幽灵是二维投影, 应该有一种三维对应的, 或者类似于莱茵瓶对应的”*

[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)从球的三个正交截面得到八分之一球原胞 $\mathcal{E}_{1/8}$，[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)把两片莫比乌斯带沿公共边界缝成无边界克莱因瓶 $\mathcal{K}_{\mathrm{Klein}} \cong \mathcal{M}_+ \sqcup_{S^1} \mathcal{M}_-$。二维 `Spectre` 的同手性代换和三维 `Chair44` 的接触规则各自怎样排除周期？这些机制能否由一个太极克莱因模型读出？

Smith 等人与 Tsiokos 分别给出了 `Spectre` 与 `Chair44` 的欧氏拼砖结果。本节借它们的局部匹配与层级结构提出太极克莱因螺线管原胞 $\mathcal{K}_{\mathrm{sol}}$ 的展开模型。原胞所需的闭合与嵌入、以及读出整个欧氏拼砖的映射，都有待构造。切割投影、螺线管提升和齐次射影三元数背景分别见[§35.6](ch39-s05-pisot-clifford-rauzy.md)、[§31.5](ch39-s32-holographic-arc-manifold-and-solenoid-unity.md)和[§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)。

为严守四层认识论契约，本节在所钉 `trureturing@dev` 提交 `97ee7a9e55ad` 下先行划定证据边界：将 `Spectre`、`Chair44` 与内禀太极克莱因螺线管原胞统合为拓扑挫败展开三元组 $\mathfrak{A}_\Omega$ 标定为 **`MODEL`（模型诠释）**（[@def-ch30-spectre-chair44-klein-solenoid-duality]）；八条传递公理闭包严格为空集（锁文件 `declarations[<gid>].axioms = []` 且严格内核零公理，佩蓝色 **`LEAN ✓ · 无公理`** 徽章）的纯 `OmegaMath` 定理归入 [@thm-ch30-spectre-klein-omega-axiom-free-anchors]，十二条覆盖射影圆保真互补与凯莱单位圆、二阶整矩阵行列式乘性与凯莱—哈密顿恒等式、连分数渐近行列式、闵可夫斯基切割投影模型集、三阶劳齐分形三支自覆盖与零测边界、泛螺线管喉道转移一上链、圆周双覆叠无截面与历史提升及黄金螺旋两步定向复原而不重态的冻结定理归入 [@thm-ch30-spectre-klein-cut-project-double-cover-anchors]（绿色 **`LEAN ✓`**）；`Tile(1, 1)` 等长归约、二维克莱因瓶 $\mathcal{K}^2$ 滑移反射商群、单位弦上 S/Z 圆弧的法向错开、`Mystic` 幺模矩阵 $\mathbf{M} = \begin{pmatrix}7&6\\1&1\end{pmatrix}$ 佩尔不变量 $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$ 及 `Chair44` 七卦限 $24$ 面板计数标为 **`手工推导` / `NUM`**（[@ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit]）；而 `Hat`/`Spectre`、$\mathbb{C}^2$ 螺线管上同调与 2026 年 `Chair44` 枚举验证归入 [@rem-ch30-spectre-chair44-baake-sadun-literature]（**`文献结果` / `OPEN`**），分形视界纠缠标度、四维连续引力、视界幺正性与虫洞纠缠对偶严格保持 **`OPEN`**（[@prob-ch39-p2e-fractal-horizon]、[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]、[@conj-er-equals-epr]）。

---

## 30.9.1 平直母砖的克莱因条纹与幽灵单砖（Spectre）的 S 圆弧匹配 {#sec-ch30-9-1}

我们先将所钉 `trureturing@dev` 提交 `97ee7a9e55ad` 下锚定 `[1:1]` 自对偶腰部二阶有理射流、正交三射线余量、赫维茨十二晶核加倍模方、FRACTRAN 停机稳定律与单纯二上链正合的八条零公理定理（锁文件 `declarations[<gid>].axioms = []` 且严格内核零公理，佩蓝色 **`LEAN ✓ · 无公理`** 徽章）正式定格：

::: {.theorem #thm-ch30-spectre-klein-omega-axiom-free-anchors title="零公理自对偶腰部二阶有理射流、正交三射线余量、赫维茨晶核模方恒四、停机延步稳定与单纯二上链正合定理组" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在 `OmegaMath` 零公理有理射流微积分、巴格曼—格拉姆几何、赫维茨晶格与 FRACTRAN 状态机及单纯上边缘复形模块中，以下三组八项无公理命题严格成立：

1. **自对偶 `[1:1]` 腰部二阶有理保真射流与正交半步三射线四分之一格拉姆余量**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：在 `Omega.Jet2.Equivalent` 下，自对偶点 $x_0 = 1$（`IntRatio.one`）处的二阶保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；在 `Omega.IntRatio.Equivalent` 下，整四元数 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$；

2. **赫维茨十二晶核加倍模方恒四与 FRACTRAN 停机后延步幂等稳定律**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：每一枚赫维茨核心晶核元 `u : Hurwitz.Core` 的加倍整坐标严格满足 `u.doubled.normSq = 2 * 2 = 4`；对任意程序 `prog : Fractran.Program` 与自然数 `k, n, extra : Nat`，一旦第 `k` 拍状态停机 `Fractran.Halts prog (Fractran.run prog k n)`，则 `Fractran.run prog (k + extra) n = Fractran.run prog k n`；

3. **单纯上边缘两阶幂零、有限闭合链归零与显式基点二上链正合充要判据**（[`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：对任意顶点类型 $V$ 与满足群律 `laws : G.Laws` 的交换加群 `G : AddCommGroup A`，任意 $f : C^0(V, A)$ 与 $e : C^1(V, A)$ 满足 $d_1(G, d_0(G, f))(x, y, z) = G.\mathrm{zero}$ 与 $d_2(G, d_1(G, e))(x, y, z, w) = G.\mathrm{zero}$；任意基点 `base : V` 上的闭合有限链 `chain : VertexChain V base base` 满足 `chain.sum G (d0 G f) = G.zero`；且显式给定基点 `base : V` 时，任意 $F : C^2(V, A)$ 恒满足 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$。
:::

::: proof
第 1 款在 `Jet2.Equivalent` 与 `IntRatio.Equivalent` 交叉相乘等价关系下经有限整数算术直接归约；第 2 款对 `Hurwitz.Core` 有限构造子逐一核验加倍模方 $2 \times 2 = 4$，并对额外步数 `extra` 作自然数归纳证得停机状态恒定；第 3 款由交换群结合交换律消去交错项得 $d_1 d_0 = 0$ 与 $d_2 d_1 = 0$，对闭合顶点链结构归纳得零和，再以显式基点锥同伦 $e(x, y) := F(\mathrm{base}, x, y)$ 配合 $d_1 H_2 + H_3 d_2 = \mathrm{id}$ 无选择公理地完成充要正合。完整证明由 Lean 内核检查。
:::

先看 Smith 等人的单砖族 `Tile(a,b)` 在 $a=b$ 时的形状，再看实验所构造的克莱因瓶条纹。在十二次分圆环 $\mathbb{Z}[\zeta_{12}] = \mathbb{Z}[\zeta_6] \oplus \hat{\mathbf{i}}\mathbb{Z}[\zeta_6]$（闵可夫斯基共轭嵌入 $\mathbb{C}^2 \cong \mathbb{R}^4$）中，$14$ 边形单砖的闭合边界回路（$\sum_{m=1}^{14}\Delta z_m = 0$，离散对应 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)）沿两股正交六角通道行走，边数分为**$8$ 条偶奇偶性基础通道边**与 **$6$ 条旋转 $90^\circ$（乘虚单位 $\hat{\mathbf{i}}$）的奇奇偶性正交通道边**（$8 + 6 = 14$ 条边）。在含无理数 $\sqrt{3}$ 的两侧翼，按 `OmegaCircleClosure` 保真定义 $\kappa(a, b) = \frac{b^2}{a^2 + b^2}$，“帽子”砖 `Hat = Tile(1, √3)`（$\kappa = \frac{3}{4}$，$\operatorname{spread} = \frac{1}{4}$）与“海龟”砖 `Turtle = Tile(√3, 1)`（$\kappa = \frac{1}{4}$，$\operatorname{spread} = \frac{3}{4}$）都**必须按黄金比四次幂比例 $1 : \varphi^4$（$\varphi^4 = \frac{7+3\sqrt{5}}{2}$，反面渐近份额 $\frac{1}{1+\varphi^4} = \frac{3-\sqrt{5}}{6} \approx 12.73\%$，如每个 $7$/$8$ 帽超簇内嵌 $1$ 枚反面砖）混入镜像反面砖**才能铺满平面；唯独把二次根号 $\sqrt{3}$ 压回 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 锁定的 **`[1:1]` 自对偶太极腰点**（$a : b = 1 : 1,\; \kappa = 1 - \kappa = \frac{1}{2}$），阴阳两翼才合二为一为纯有理等边十四边形母砖 `Tile(1, 1)`：

$$
\begin{aligned}
\mathrm{Hat}\;\mathrm{Tile}(1, \sqrt{3})\;\Bigl(\kappa = \tfrac{3}{4}\Bigr) \;\oplus\; \mathrm{Turtle}\;\mathrm{Tile}(\sqrt{3}, 1)\;\Bigl(\kappa = \tfrac{1}{4}\Bigr) &\;\xrightarrow{\;a : b \,\to\, [1 : 1]\;}\; \mathrm{Tile}(1, 1)\;\Bigl(\kappa = 1 - \kappa = \tfrac{1}{2},\; 8 + 6 = 14\;\text{等长边}\Bigr), \\
T_1(x, y) \;=\; (x + \ell_\parallel,\, -y), \qquad T_2(x, y) \;=\; (x,\, y + \ell_\perp), &\qquad T_1 T_2 T_1^{-1} \;=\; T_2^{-1} \;\Longrightarrow\; \mathbb{E}^2 / \langle T_1, T_2\rangle \;\cong\; \mathcal{K}^2.
\end{aligned}
$$

平直边的 `Tile(1, 1)` 容许一种混合手性的周期拼法。实验所示的基本平移胞由一枚正手性砖和一枚镜像砖组成。取滑移反射 $T_1(x,y)=(x+\ell_\parallel,-y)$ 和横向平移 $T_2(x,y)=(x,y+\ell_\perp)$，覆盖群关系 $T_1T_2T_1^{-1}=T_2^{-1}$ 给出这组条纹的紧致克莱因瓶商 $\mathbb E^2/\langle T_1,T_2\rangle\cong\mathcal K^2$。同一平直母砖也容许同手性非周期拼法（Smith 等，文献结果）。

Smith 等人通过改造平直母砖的边得到严格手性非周期单砖 `Spectre`。实验以两段相切的太极半圆弧示范局部匹配。令 $t\in[0,1]$ 为单位弦上的坐标，$h_\sigma(t)$ 为 S 弧的有号法向高度，$\sigma\in[0,1]$ 为缩放系数。S 弧和沿弦反射所得的 Z 弧分别是 $(t,h_\sigma(t))$ 与 $(t,-h_\sigma(t))$。半转 $(t,y)\mapsto(1-t,-y)$ 使 S 弧与自身重合。镜像错开在同一弦坐标处测量。

$$
h_\sigma(1-t)=-h_\sigma(t), \qquad \max_{t\in[0,1]}\lvert h_\sigma(t)-(-h_\sigma(t))\rvert=\frac{\sigma}{2}.
$$

两条轮廓在 $t=0,\tfrac12,1$ 相交，在 $t=\tfrac14,\tfrac34$ 达到最大错开。$\sigma=0$ 时全弦重合，$\sigma>0$ 时在其余点错开。两段未缩放的半圆半径均为 $\tfrac14$，所以接缝截面积 $2\int_0^1 |h_\sigma(t)|\,dt=\sigma\pi/8$。完整的拼砖结论使用文献中的实际匹配规则和代换层级。

三种单砖变体在 `[1:1]` 腰点与太极 S 圆弧锁前后的手性与拓扑分岔对比如下：

| 单砖构型与通道比 | 保真读数 $\kappa$ | 平面反射混入份额 | 拼砖结果与结构时间的模型读法 |
| --- | --- | --- | --- |
| **`Hat` `Tile(1, √3)` / `Turtle` `Tile(√3, 1)`** | $\frac{3}{4}$ 与 $\frac{1}{4}$（偏离腰点） | 必混入 $1 : \varphi^4$ 反面砖（$\frac{3-\sqrt{5}}{6} \approx 12.73\%$） | 非周期准晶，但手性混杂（非同手性） |
| **平直边自对偶母砖 `Tile(1, 1)`** | $\mathbf{\frac{1}{2}}$（`[1:1]` 自对偶腰） | 所示周期条纹正反各占 $\frac{1}{2}$ | 该条纹有滑移反射和克莱因瓶商 $\mathcal K^2$（$\Delta\tau=0$ 为 MODEL 读法） |
| **幽灵砖 `Spectre`** | $\mathbf{\frac12}$（平直母砖的保真读数） | 严格同手性 | 排除非零平移（Smith 等，文献结果）。$\Delta\tau>0$ 为 MODEL 读法，推导仍属 OPEN |

第一张实验卡对比平直母砖的周期条纹与 S/Z 弧在同一接缝处的错开。

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="tile11-klein-stripes-to-spectre-s-arc-lock" height="540"}
**周期克莱因条纹与 S/Z 弧错开（`tile11-klein-stripes-to-spectre-s-arc-lock`）。** 左盘在 $\sigma=0$ 时展示混合手性条纹。滑移反射 $g$ 的平方在平移格 $\Lambda$ 中。提高弧高缩放系数 $\sigma$，可见指定接缝上的镜像弧错开。下方小图绘出该接缝的错开面积 $\sigma\pi/8$，右盘展示同手性的接边对照。
:::

---

## 30.9.2 `7 + 1 = 8` 鱼眼核（Mystic）的计数矩阵与逐级定向符号 {#sec-ch30-9-2}

我们将所钉 `trureturing@dev` 提交 `97ee7a9e55ad` 下支撑射影圆闭合、二阶整矩阵幺模代数、切割投影与劳齐分形内窗、泛螺线管喉道一上链、圆周双覆叠换叶以及两步螺旋定向复原的十二条通用冻结定理（佩绿色 **`LEAN ✓`** 徽章）汇总如下：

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
   \mathbf{M} \;:=\; \begin{pmatrix}7 & 6 \\ 1 & 1\end{pmatrix} \in \mathrm{SL}(2, \mathbb{Z}), \qquad \boldsymbol{\Sigma}_{\mathrm{Klein}} \;:=\; \begin{pmatrix}\mathbf{0} & \mathbf{M} \\ \mathbf{M} & \mathbf{0}\end{pmatrix}.
   $$

2. **三维椅形对照。** `Chair44` 的无修饰骨架 $C_3=[0,2]^3\setminus(1,2]^3$ 有七个单位立方体和 $24$ 块单位方面板。放大两倍后，七把外围子椅的向内凹口由一把平移的中心子椅填补。带浮雕的 `Chair44` 另有文献给出的接触规则和标架锁定结果。

3. **克莱因原胞的展开读出（MODEL / OPEN）。** 假设能从拟议的原胞 $\mathcal K_{\mathrm{sol}}$ 构造一个延展配置 $X$，并定义保手性读出 $\pi_\parallel^\chi$，以 $X$ 为输入，输出覆盖整个 $\mathbb E^d$（$d\in\{2,3\}$）的带标记拼砖 $\mathcal T$。紧致原胞在 $\mathbb E^d$ 中的连续像仍然紧致，所以整个拼砖的读出需要额外的展开结构。本节的**投影层级假设**要求 $\mathcal T$ 唯一确定其各级超砖分割，分割与平移可交换，同级超砖有界且内部互不相交，并存在包含任意大开球的超砖。下文证明

   $$
   \mathcal T=\pi_\parallel^\chi(X)\text{ 满足投影层级假设}
   \quad\Longrightarrow\quad
   (\mathcal T+p=\mathcal T\ \Longrightarrow\ p=0).
   $$

   若要把结论用于去标记的拼砖，须使其每个平移周期也保持标记。从底层拼砖按平移协变的方式恢复标记是一个充分条件。克莱因瓶的不可定向性 $w_1(\mathcal K)\ne0$ 启发这个模型。原胞在拟议提升空间中的闭合与嵌入、展开和读出、与两种真实拼砖的识别，以及结构时间 $\Delta\tau>0$ 的推导均属 OPEN。
:::

在 Smith 等人与 Baake、Gähler、Sadun 所述的 `Spectre` 层级中，双砖复合体 `Mystic`（$M$）由两枚相对旋转 $30^\circ$ 的同手性幽灵砖组成。将其余类型合记为单砖 $S$，按列计数得到 $S\mapsto7S+1M$ 与 $M\mapsto6S+1M$。首条规则的八个子单元中有一个双砖复合体，故共有九枚底层砖。矩阵满足

$$
\begin{aligned}
\operatorname{Tr}(\mathbf{M}) &\;=\; 7 + 1 \;=\; \mathbf{8}, \qquad \det(\mathbf{M}) \;=\; 7\cdot 1 - 6\cdot 1 \;=\; \mathbf{+1}, \qquad \mathbf{M}^2 - 8\mathbf{M} + \mathbf{I}_2 \;=\; \mathbf{0}_2, \\
\mu_\pm &\;=\; 4 \pm \sqrt{15}\;\;(\mu_+\mu_- = 1), \qquad \boldsymbol{\Sigma}_{\mathrm{Klein}}\begin{pmatrix}\mathbf{v}_+ \\ \mathbf{v}_-\end{pmatrix} \;=\; \begin{pmatrix}\mathbf{M}\mathbf{v}_- \\ \mathbf{M}\mathbf{v}_+\end{pmatrix}, \qquad \boldsymbol{\Sigma}_{\mathrm{Klein}}^2 \;=\; \begin{pmatrix}\mathbf{M}^2 & \mathbf{0} \\ \mathbf{0} & \mathbf{M}^2\end{pmatrix}.
\end{aligned}
$$

迹 $7+1=8$ 与 [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) 的八卦限计数形成对照。行列式 $\det(\mathbf M)=1$ 使两个特征根 $\mu_+=4+\sqrt{15}\approx7.872983$ 与 $\mu_-=4-\sqrt{15}\approx0.127017$ 的乘积为 $1$。$\boldsymbol{\Sigma}_{\mathrm{Klein}}$ 每步交换相对定向符号，两步后符号复原而层级已变，计数的主增长因子为 $\mu_+^2=31+8\sqrt{15}$。把两步分别比作 $360^\circ$ 与 $720^\circ$ 是 MODEL 读法。连续圆周提升和离散螺旋状态各有自己的定理（[@thm-ch30-spectre-klein-cut-project-double-cover-anchors]）。

**有号替换与空间非周期性的区别（手工推导）。** 克莱因覆盖群中 $T_1T_2T_1^{-1}=T_2^{-1}$，同时 $T_1^2$ 与 $T_2$ 都是非零平移。可见反定向本身容许周期。甚至保留实验的全部九种有序子砖词及真实的逐级反定向标架，也能构造有平移周期的平面拼砖。

取沙盘 main.js 的 RULES，将九类超砖记作 $\Gamma,\Delta,\Theta,\Lambda,\Xi,\Pi,\Sigma,\Phi,\Psi$。只删去 $\Gamma$ 原词中的空槽（其第三槽仍可由父类识别），得到按槽序排列的九个非空词。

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

给 $\Gamma$ 宽度 $m=\sqrt{15}-3$，其余八类宽度 $1$，记 $\mu=4+\sqrt{15}$。由于 $7+m=\mu$、$6+m=\mu m$，每个词恰能沿横向无缝分割其放大 $\mu$ 倍的父区间。九个词各异，均有且仅有一个末尾的 $\Gamma$，因此沿行在每个 $\Gamma$ 后截断，即可从子词唯一识别父类与边界。逐级重做此识别，任意固定层级均可用有限邻域恢复，且与平移可交换。

从 $\Delta$ 开始，反复把当前的 $n$ 级 $\Delta$ 置于更大一级 $\Delta$ 的第二槽。每一步左侧获得宽 $\mu^n$ 的 $\Xi$，右侧至少增加宽 $m\mu^n$ 的子区间，嵌套区间最终覆盖整条实线。将各区间逐一与 $[j,j+1]$（$j\in\mathbb Z$）取直积，复制同一行，便得到覆盖整个平面的矩形拼砖。

在每个 $n$ 级矩形中心设局部标架 $(e_x,(-1)^ne_y)$，类名沿 $+x$ 方向读取。父子标架相差反射 $\operatorname{diag}(1,-1)$，实际细分是在横向伸缩并关于条带中线反射的坐标图中完成。标架与类名可作为矩形内部图案，底层矩形的标架统一同手性。把 $\Gamma$ 算作 $M$（标两枚基本记号），其余算作 $S$（标一枚），从 $\Delta$ 出发的 $n$ 级计数恰为

$$
(S_n,M_n)^\mathsf{T}=\mathbf M^n(1,0)^\mathsf{T},\qquad T_n=S_n+2M_n.
$$

每个父类的子类均取相反标架符号，所以有号计数恰由 $\boldsymbol\Sigma_{\mathrm{Klein}}$ 演化，两级后符号复原。上述同向复制保留底层的统一手性，各级带标记拼砖共享非零平移周期 $(0,1)$。另一个变体把第 $j$ 行取为首行在 $g^j$ 下的像，其中 $g(x,y)=(-x,y+1)$。搬运时类名随砖保留，标架与读词箭头由 $Dg^j$ 变换，故奇数行沿世界坐标的 $-x$ 方向读词，底层手性也与偶数行相反。沿每行搬运后的箭头按末尾 $\Gamma$ 识别父词，分割与 $g$ 可交换。相对父子符号仍为 $-1$，因为两个标架同受 $Dg^j$ 作用。$g$ 是这幅带标记拼砖的反定向对称，$g^2$ 给出平移周期 $(0,2)$。两种矩形实现都保留九类词与相对各行根标架的有号计数。真实的幽灵砖另有特定形状与接边约束。

**排除平移周期的几何条件（手工推导）。** 设带标记的拼砖 $\mathcal T$ 唯一确定各级有界超砖分割 $\mathcal P_n(\mathcal T)$，同级超砖内部互不相交，且对每个平移向量 $p$ 有 $\mathcal P_n(\mathcal T+p)=\mathcal P_n(\mathcal T)+p$。再假设任意 $R>0$ 均有某一级的某个超砖 $C$ 包含半径大于 $R$ 的开球。若 $p\ne0$ 为周期，取 $R=|p|/2$。$C$ 与 $C+p$ 中的两个球内部相交，故这两个同级超砖必须相同。迭代 $C+p=C$ 与 $C$ 有界矛盾。于是 $\mathcal T$ 没有非零平移周期。上述矩形反例的超砖直径趋于无穷，内切圆半径却始终不超过 $1/2$。

Smith 等人的 `Spectre` 论证依赖实际边界匹配及可唯一合成的超砖层级（arXiv:2305.17743v2，定理 5.1）。Tsiokos 的 `Chair44` 论证使用整数格配准与平移协变的父砖分割。逐级归一化将周期 $p\in\mathbb Z^3$ 除以 $2$，故 $p/2^n\in\mathbb Z^3$ 对所有 $n$ 成立只能有 $p=0$（arXiv:2609.19214v1，§7）。拟议的克莱因展开读出若满足投影层级假设，便可另用内球条件排除非零平移周期。

第二张实验卡展示代换层级和局部标架的符号。

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="mystic-seven-plus-one-chiral-scale-flip" height="540"}
**`Mystic` 代换与逐级定向符号（`mystic-seven-plus-one-chiral-scale-flip`）。** 推动层级手柄 $L\in\{0,1,2,3\}$，相对于根标架，累计定向符号在奇数级为 $-1$、偶数级为 $+1$。世界标架也按同一奇偶律变换，所以画面中的底层砖保持同一手性。依据面板链接了矩阵恒等式与两步定向复原的独立冻结结果。
:::

---

## 30.9.3 三维 Chair44 的接触锁定与太极克莱因展开模型 {#sec-ch30-9-3}

题记问：“幽灵是二维投影, 应该有一种三维对应的, 或者类似于莱茵瓶对应的”。这一设问引出两个方向。三维欧氏空间中的 `Chair44` 提供一个独立的非周期拼砖结果。太极克莱因展开模型提出一种可能的几何联系。

1. **三维欧氏单砖 `Chair44`（文献结果）。** Schmitt、Conway 与 Danzer 的凸双棱柱排除了纯平移周期，但容许螺旋运动下的周期堆叠。Tsiokos 的 `Chair44` 构造给出严格同手性的三维强非周期单砖，排除包括平移和螺旋在内的无限阶欧氏等距对称。其骨架 $C_3$ 与 [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) 的八卦限剖分共享八去一的计数。顶角 $(1,2]^3$ 被挖去后，体积减少一个单位立方体，三个消失的外方面板恰好由三个新露出的内方面板补足。

   $$
   \begin{aligned}
   C_3 &\;:=\; [0, 2]^3 \setminus (1, 2]^3, \qquad \operatorname{Vol}(C_3) \;=\; 2^3 - 1^3 \;=\; \mathbf{7}\;\Bigl(\tfrac{7}{8}\;\text{卦限份额}\Bigr), \qquad F_\square(C_3) \;=\; 24 - 3 + 3 \;=\; \mathbf{24}, \\
   \text{文献枚举}\qquad 2{,}388\;\text{原始贴面} &\;\longrightarrow\; \mathbf{44}\;\text{合法局部接触} \;\longrightarrow\; \mathbf{30}\;\text{全局实现}, \qquad 3^7=2{,}187\;\text{种标架指派中仅一解}.
   \end{aligned}
   $$

   `Superchair44` 的骨架是 $[0,4]^3\setminus(2,4]^3$。平移中心子椅 $[1,3]^3\setminus(2,3]^3$ 的七个单位立方体逐一填入外围七把子椅的向内凹口，母椅挖去的 $(2,4]^3$ 仍空着。Tsiokos 枚举的是带浮雕的接触规则。文献报告混入镜像砖会在第二配位壳层导致矛盾，并在相对于中心子椅的 $3^7$ 种外围同手性标架指派中确定唯一合法构型。迭代八子椅代换得到 $8^L$ 个底层单元。

2. **太极克莱因螺线管原胞（MODEL / OPEN）。** 双莫比乌斯带缝成的是紧致克莱因瓶。实验以 $\mathbb R^3$ 中的八字形参数化绘制克莱因瓶，并沿正则喉环追踪法向。闭克莱因瓶可光滑嵌入 $\mathbb R^4$ 和透镜空间 $L(4,1)$，其不可定向性排除了在 $\mathbb R^3$ 中的光滑嵌入（见[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)）。拟议 $\mathcal K_{\mathrm{sol}}$ 的构造、在 $L(4,1)$ 或螺线管提升中的嵌入以及展开读出仍属 OPEN。泛螺线管的冻结转移上链满足下式（[@thm-ch30-spectre-klein-cut-project-double-cover-anchors]）。

   $$
   k_{\alpha\gamma}(u)=k_{\alpha\beta}(u)+k_{\beta\gamma}(u)\in\ker\pi_{\mathrm{sol}}.
   $$

   若有延展配置和读出满足 §30.9.2 的层级假设，所得拼砖便没有非零平移周期。喉道转移关系是独立的拓扑恒等式，展开读出与喉道动力学仍待构造。

第三张实验卡逐格核对 `Chair44` 的无修饰骨架与二倍超椅。

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="chair44-seven-eighths-octant-superchair" height="540"}
**七卦限椅的 `7 + 1 = 8` 组装（`chair44-seven-eighths-octant-superchair`）。** 推动 $\lambda\in[0,1]$ 可观察七把外椅的凹口让给紫色中心子椅，在 $0\le\lambda<1$ 时八把椅均未就位。同手性模式在 $\lambda=1$ 时八把椅恰覆盖二倍超椅的 $56$ 个单位立方体。
:::

要比较两种终点，在图下选择“全屏打开”，把组装进度推到 $\lambda=1$，再选择“镜像缺陷”。此时六把外椅和中心椅就位，品红外椅仍在座位外。小图的当前圆环标在 $114$ 块外露面板，同手性参考值为 $96$。移开该外椅断开九处共面邻接，外露面板增至 $96+2\cdot9=114$。标架旗与位移是模型标记。$2{,}388\to44\to30$ 的接触筛选与 $2{,}187$ 选 $1$ 的标架锁定见 Tsiokos 的文献枚举。

::: {.example #ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit title="定量核验：Spectre—Mystic 五阶渐近比与佩尔不变量恒等式及 Chair44 跨维组合账本"}
以下用整数矩阵核验 `Spectre` 的聚合代换计数，并用单位立方体及其高维对应物核对无修饰椅形骨架（`手工推导` / `NUM`）。

1. **`(Spectre, Mystic)` 幺模递推的精确佩尔（Pell）不变量 $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$**：自单枚种子 $(S_0, M_0) = (1, 0)$ 起，由 $S_{n+1} = 7S_n + 6M_n,\; M_{n+1} = S_n + M_n$ 引入平移变量 $X_n := S_n - 3M_n$，一步消元即得二阶佩尔自守矩阵（行列式 $4^2 - 15\cdot 1^2 = +1$，呼应 [`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul) 与 [`cf_convergent_determinant`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant)）：

   $$
   \begin{aligned}
   \begin{pmatrix}X_{n+1} \\ M_{n+1}\end{pmatrix} &\;=\; \begin{pmatrix}4 & 15 \\ 1 & 4\end{pmatrix}\begin{pmatrix}X_n \\ M_n\end{pmatrix}, \qquad X_{n+1}^2 - 15M_{n+1}^2 \;=\; (4X_n + 15M_n)^2 - 15(X_n + 4M_n)^2 \;=\; X_n^2 - 15M_n^2 \;\equiv\; \mathbf{1}, \\
   T_n &\;:=\; S_n + 2M_n, \qquad\qquad\quad\; \lim_{n\to\infty}\frac{S_n}{M_n} \;=\; \frac{6}{\mu_+ - 7} \;=\; \mu_+ - 1 \;=\; 3 + \sqrt{15} \;\approx\; \mathbf{6.872983} \quad (\mu_+ = 4 + \sqrt{15}).
   \end{aligned}
   $$

2. **前五级的代换计数、相对于根标架的累计定向与佩尔不变量（$n=0,\ldots,4$）。**

| 代换级 $n$ | 超砖计数 $(S_n : M_n)$ | 底层单砖总数 $T_n = S_n + 2M_n$ | 有理比值 $S_n / M_n$（六位小数） | 相对根标架的定向符号 | 佩尔不变量 $(S_n - 3M_n)^2 - 15M_n^2$ |
| --- | --- | --- | --- | --- | --- |
| $n = 0$ | $(1 : 0)$ | $\mathbf{1}$ | 未定义（$M_0=0$） | $+$ | $1^2 - 15\cdot 0^2 = 1 - 0 = \mathbf{1}$ |
| $n = 1$ | $(7 : 1)$ | $\mathbf{9}$ | $7.000000$（首阶 `7 + 1 = 8`） | $-$ | $4^2 - 15\cdot 1^2 = 16 - 15 = \mathbf{1}$ |
| $n = 2$ | $(55 : 8)$ | $\mathbf{71}$ | $6.875000$ | $+$ | $31^2 - 15\cdot 8^2 = 961 - 960 = \mathbf{1}$ |
| $n = 3$ | $(433 : 63)$ | $\mathbf{559}$ | $6.873016$ | $-$ | $244^2 - 15\cdot 63^2 = 59{,}536 - 59{,}535 = \mathbf{1}$ |
| $n = 4$ | $(3409 : 496)$ | $\mathbf{4{,}401}$ | $6.872984$ | $+$ | $1921^2 - 15\cdot 496^2 = 3{,}690{,}241 - 3{,}690{,}240 = \mathbf{1}$ |

3. **挖角椅 $[0,2]^N\setminus(1,2]^N$ 的体积、边界面板和代换（$N=1,2,3,4$）。**

| 空间维数 $N$ | 挖角椅体积 $2^N - 1$ | $(N-1)$ 维单位面板数 | 几何代换与接触约束 |
| --- | --- | --- | --- |
| $N = 1$（直线） | $2^1 - 1 = \mathbf{1}$ | $2$ 端点 | 一维单砖拼铺必退化为周期等距链（无手性自由度） |
| $N=2$ | $2^2-1=3$（L 形三方格） | $8$ 单位边 | 同一种无修饰 L 椅有 $3+1=4$ 的精确代换，`Spectre` 的 `Mystic` 来自另一套接边规则 |
| $N=3$ | $2^3-1=\mathbf7$（占 $\frac78$） | $24-3+3=\mathbf{24}$ 单位方面板 | 无修饰骨架有 $7+1=8$ 的精确代换。带浮雕的 `Chair44` 标架锁定为文献结果 |
| $N = 4$（四维超椅） | $2^4 - 1 = \mathbf{15}$（配 $1$ 袋 $= 16$） | $8\times 8 - 4 + 4 = \mathbf{64}$ 立方胞面 | 无修饰几何代换 $15 + 1 = 16$ 成立；已测对称锁标族粗粒化受阻，一般四维锁标仍开放（`文献结果` / `OPEN`） |
:::

第四张实验卡对照克莱因瓶的八字形参数化、有限螺壳与方格。

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="klein-solenoid-frustration-aperiodic-projection" height="540"}
**克莱因瓶喉环的法向与有限螺壳示意（`klein-solenoid-frustration-aperiodic-projection`）。** 八字形参数化满足 $F(u+2\pi,v)=F(u,-v)$。沿正则喉环 $v=0$ 选取连续单位法向，它与初始法向的点积在 $0^\circ$、$360^\circ$、$720^\circ$ 依次为 $+1$、$-1$、$+1$。与物理自旋-$\frac12$ 的对应属于 MODEL 类比。在 $\theta=720^\circ$ 时，下方从四级计数 $S_L+M_L$ 取得 $1,8,63,496$ 共 $568$ 个标记。螺壳模式按沃格尔坐标绘制，奇数层反向排列，相邻层的绘图高度差为 $0.045$。
:::

在图下选择“全屏打开”，将 $\theta$ 设为 $720^\circ$，再选择“同高方格”。相同的 $568$ 个标记会以紫色画在同一高度。

无修饰 L 椅能用四枚同形子椅拼成二倍椅，即使平面旋转群 $\mathrm{SO}(2)$ 是交换群。具体到 `Spectre`，接边规则和超砖合成决定了 `Mystic` 的角色。具体到 `Chair44`，带浮雕的接触约束决定了哪个 $\mathrm{SO}(3)$ 标架指派可以实现。旋转群的差别提供 MODEL 对照。四维无修饰椅 $C_4=[0,2]^4\setminus(1,2]^4$ 也有 $15+1=16$ 的精确代换，共覆盖 $240$ 个单位超立方体。Kamenetsky 报告的粗粒化障碍限于所检验的对称锁标族，一般四维锁标仍属 OPEN。半单分解 $\mathfrak{so}(4)\cong\mathfrak{su}(2)_L\oplus\mathfrak{su}(2)_R$ 是另一项结构对照。

第五张实验卡并列展示弯边 Spectre、七立方体椅和分成两片的四维超椅。

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="dimension-three-homochiral-lock-vs-4d-obstruction" height="540"}
**跨维代换比较（`dimension-three-homochiral-lock-vs-4d-obstruction`）。** 切换 $d\in\{2,3,4\}$ 会突出对应的单砖。
:::

在图下选择“全屏打开”可查看小图与读数。小图并列 $8$ 个 Spectre 子超砖单元、$8$ 把三维子椅、$16$ 把四维子椅，以及各自单砖的 $14$、$24$、$64$ 个边界单元。依据栏的逐格计算另行核对无修饰 L 椅、三维椅与四维超椅的代换，分别以 $4$、$8$、$16$ 把子椅恰好覆盖二倍椅的 $12$、$56$、$240$ 格。

---

## 30.9.4 拼砖结论、模型边界与素数圆弧 {#sec-ch30-9-4}

下表并列两种真实单砖的拼砖结论，以及拟议的太极克莱因展开。

| **二维严格手性单砖 `Spectre`** | **三维强非周期单砖 `Chair44`（2026）** | **拟议太极克莱因螺线管原胞 $\mathcal{K}_{\mathrm{sol}}$** |
| --- | --- | --- |
| **几何载体**　欧氏平面 $\mathbb E^2$，另有分圆格在 $\mathbb C^2$ 中的提升 | **几何载体**　欧氏空间 $\mathbb E^3$ 中的多立方体骨架 | **拟议环境**　为螺线管原胞考虑透镜空间 $L(4,1)$ 或另行指定的螺线管提升（MODEL） |
| **母砖**　`Tile(1, 1)` 的 $14$ 条等长边，$\kappa=\frac12$ | **骨架**　七卦限椅 $C_3$，有 $24$ 块单位方面板 | **拓扑起点**　双莫比乌斯带缝成闭克莱因瓶，$\chi=0$，可光滑嵌入 $L(4,1)$ |
| **周期对照**　平直母砖容许混合手性的周期条纹，其滑移反射商是 $\mathcal K^2$ | **周期对照**　无修饰椅容许周期拼法，`SCD` 容许螺旋堆叠 | **闭合与嵌入**　$\mathcal K_{\mathrm{sol}}$ 的闭合、嵌入及展开读出（OPEN） |
| **匹配**　S/Z 弧示范局部错开，实际匹配规则来自 `Spectre` 定理 | **匹配**　非对称浮雕的 $2{,}388\to44\to30$ 接触筛选（文献结果） | **拓扑对照**　克莱因瓶 $w_1\ne0$ 与圆周双覆叠无截面 |
| **层级**　$7S+1M$，其中 $M$ 是双砖复合体，$\mathbf M=\begin{pmatrix}7&6\\1&1\end{pmatrix}$ | **层级**　中心子椅填外围七椅的向内凹口，浮雕标架 $2{,}187$ 选 $1$（文献结果） | **模型对照**　腰部反演 $[1:k]\leftrightarrow[k:1]$ 与独立的螺线管上链关系 $k_{\alpha\gamma}=k_{\alpha\beta}+k_{\beta\gamma}$ |
| **定向**　$\boldsymbol{\Sigma}_{\mathrm{Klein}}$ 逐步反转相对于根标架的定向符号，两步复原 | **定向**　`Chair44` 以保向运动同手性拼铺 | **喉环法向**　沿正则喉环一圈反向，两圈复原。$360^\circ$ 与 $720^\circ$ 的自旋类比属 MODEL |
| **空间非周期性**　欧氏平面无非零平移周期（Smith 等，文献结果） | **空间非周期性**　每种合法的三维 `Chair44` 拼法都排除无限阶欧氏等距对称（Tsiokos，文献结果） | **空间非周期性**　满足投影层级假设即可排除非零平移，构造仍属 OPEN |
| **结构时间**　$\Delta\tau>0$ 为 MODEL 读法，推导仍属 OPEN | **结构时间**　$\Delta\tau>0$ 为 MODEL 读法，推导仍属 OPEN | **结构时间**　$\Delta\tau>0$ 为 MODEL 假设，动力学仍属 OPEN |

最后，我们将本节全部内核声明、非周期单砖与螺线管文献脉络以及开放边界封入四层认识论审计框：

::: {.remark #rem-ch30-spectre-chair44-baake-sadun-literature title="Spectre、Chair44（2026）、Baake—Gähler—Sadun 螺线管包壳与切割投影准晶的文献脉络及四层认识论审计（文献结果 / OPEN）"}
本节全部论断按以下四层认识论契约严格分界：

1. **Lean 4 机器验证内核锚点（所钉 `trureturing@dev` 提交 `97ee7a9e55ad`）**：[@thm-ch30-spectre-klein-omega-axiom-free-anchors] 收录的 $8$ 条纯 `OmegaMath` 定理满足锁文件映射 `declarations[<gid>].axioms = []`（且严格内核零公理，佩蓝色 **`LEAN ✓ · 无公理`**）；[@thm-ch30-spectre-klein-cut-project-double-cover-anchors] 收录的 $12$ 条冻结定理中，`kappa_add_spread_eq_one`、`cayley_circle_unit`、`mat2_det_mul`、`cayley_hamilton` 与 `cf_convergent_determinant` 五条在锁文件中仅记录 `["propext"]`（严格内核为零公理），其余七条在锁文件中省略 `axioms` 字段并以 `{propext, Classical.choice, Quot.sound}` 为许可上界，统一佩戴绿色 **`LEAN ✓`** 徽章；

2. **二维非周期单砖 `Hat`/`Spectre` 与 $\mathbb{C}^2$ 螺线管包壳文献（`文献结果`，超出上述冻结声明的部分未在本书形式化）**：连续统单砖族 `Tile(a, b)`、`Hat = Tile(1, √3)`（反射比 $1 : \varphi^4$）、平直 `Tile(1, 1)` 的周期克莱因瓶滑移条纹拼砖及严格手性圆弧边单砖 `Spectre`（含 `Mystic` 替换矩阵 $\mathbf{M} = \begin{pmatrix}7&6\\1&1\end{pmatrix}$）由 D. Smith、J. S. Myers、C. S. Kaplan 与 C. Goodman-Strauss 确立（*Combinatorial Theory* **4**(1), #6, 2024, arXiv:2303.10798；*Combinatorial Theory* **4**(2), #13, 2024, arXiv:2305.17743）；`Hat` 与 `Spectre` 的四维 $\mathbb{C}^2$ 提升控制点、`CASPr` 切割投影重投射、分支流形螺线管逆向极限包壳、纯点衍射谱与整切赫上同调群由 M. Baake、F. Gähler 与 L. Sadun（arXiv:2305.05639, 2023；*Israel J. Math.* **270**, 449–485, 2025）及 M. Baake、F. Gähler、J. Mazáč 与 L. Sadun（arXiv:2411.15503, 2024；参 M. Baake、F. Gähler、J. Mazáč & A. Mitchell, arXiv:2502.03268, 2025）建立；

3. **三维椅形拼砖、螺旋周期前驱与 2026 年强非周期单砖 `Chair44` 文献（`文献结果`）**：经典非周期拼砖与替换椅形模型集见 R. M. Robinson（*Invent. Math.* **12**, 177–209, 1971）、R. Ammann、B. Grünbaum & G. C. Shephard（*Discrete Comput. Geom.* **8**, 1–25, 1992）及 J.-Y. Lee、R. V. Moody & B. Solomyak（*Ann. Henri Poincaré* **3**, 1003–1018, 2002；*Discrete Comput. Geom.* **29**, 525–560, 2003）；容许螺旋周期堆叠的三维凸双棱柱见 P. Schmitt（1988）与 J. H. Conway & L. Danzer（1993；L. Danzer, 1995）；单连通欧氏空间不可定向闭超曲面嵌入禁律见 H. Samelson（*Proc. Amer. Math. Soc.* **22**, 300–301, 1969）；三维欧氏强非周期严格手性单砖 `Chair44`（$C_3 = [0, 2]^3 \setminus (1, 2]^3$ 上 $24$ 块方面板非对称浮雕将 $2{,}388$ 原始贴面筛至 $44$ 合法接触与 $30$ 实现接触、在相对于平移中心子椅的 $3^7 = 2{,}187$ 种外围同手性标架中唯一锁定 `7 + 1 = 8` `Superchair44`）由 I. Tsiokos（arXiv:2609.19214, 2026 年 9 月）给出构造与枚举证明，F. Flicker（arXiv:2609.23783, 2026 年 9 月）与 C. Goodman-Strauss（arXiv:2609.24779, 2026 年 9 月）给出独立核验与结构剖析，D. Kamenetsky（arXiv:2610.00916, 2026 年 10 月）证明已测对称四维锁标族在 $N = 4$ 处粗粒化闭合失败（无对称限制的四维锁标单砖仍开放）；

4. **精确整有理推导与数值账本（`手工推导` / `NUM`）**：`Tile(1, 1)` 在 $\kappa = \frac{1}{2}$ 处的等边归约、$\mathbb{E}^2 / \langle T_1, T_2\rangle \cong \mathcal{K}^2$ 覆盖群恒等式、S/Z 圆弧的有号高度对称性与最大法向错开 $\sigma/2$、[@ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit] 中佩尔不变量 $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$ 的二阶矩阵证明、渐近比 $\frac{6}{\mu_+ - 7} = 3 + \sqrt{15}$ 与五阶账本及 $C_N$ 的 $2^N - 1$ 体积与面板计数均由初等几何与精确算术核验；

5. **统一模型诠释与开放前沿边界（`MODEL` / `OPEN`）**：跨维拓扑挫败展开三元组 $\mathfrak{A}_\Omega$（[@def-ch30-spectre-chair44-klein-solenoid-duality]）及四维半单劈裂对照属跨领域 **`MODEL`**；高阶皮索/劳齐分形视界上的纠缠熵标度律（[@prob-ch39-p2e-fractal-horizon]）、连续统四维自旋-$2$ 爱因斯坦引力动力学涌现（[@prob-ch34-gravity-dynamics-and-coupling]）、黑洞视界量子信息幺正性（[@prob-appendix-d-time-horizon]）及全息虫洞与量子纠缠等价猜想 $\mathrm{ER}=\mathrm{EPR}$（[@conj-er-equals-epr]）均严格保持 **`OPEN`**。
:::

第三十章从[§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md)的极小圆弧体内割弦瞬子隧穿、阿秒时间双缝自干涉、以旋代差矢高微积分与有限精度斯托克斯正合，到[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)无折角原初极小圆弧时空体 $\mathcal{B}_\Omega$、无超越数有理路径积分与体积—时钟反比律、[§30.6](ch30-s06-information-generability-and-missing-arc-gaps.md)信息不可生成四禁戒与 $p = 5$ 素旋子铺满，再到[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)八分之一球信息原胞 $\mathcal{E}_{1/8}$、[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)双莫比乌斯太极克莱因瓶喉道回流。本节的无界内球判据说明层级在什么条件下能排除非零平移，矩形反例则给出了仍容许周期的相对定向反转。

下一章用素数极小圆弧体 $\Delta\mathcal T_p$ 探索赤道腰环与零点的几何联系。谱锁的 MODEL / OPEN 问题是能否定义从这些素数原胞读出 $\xi$ 零点的构造，并由该构造解释凯莱比的单位模。函数方程给出零点配对 $\rho\leftrightarrow1-\rho$。例如 $(s-\tfrac14)(s-\tfrac34)$ 同样关于 $s\mapsto1-s$ 对称，两个零点都偏离临界线。本书所引的冻结临界线定理独立给出黎曼非平凡零点的定位（[@conj-riemann-hypothesis]），其凯莱等价式见 [@thm-cayley-critical-line-criterion]。

$$
\begin{aligned}
\text{第三十章的 MODEL} &\quad \mathcal B_\Omega,\ \kappa=\tfrac12,\ \mathcal K_{\mathrm{sol}}\quad \text{拟议读出：}\mathrm{Spectre}_{2\mathrm D},\ \mathrm{Chair44}_{3\mathrm D}, \\
\text{第三十一章的 MODEL / OPEN} &\quad \prod_{p\in\mathbb P}\Delta\mathcal T_p \quad \text{拟议几何谱锁}, \\
\text{函数方程} &\quad \xi(s)=\xi(1-s), \\
\text{凯莱等价式（}\rho\ne0\text{）} &\quad \left\lVert\frac{\rho-1}{\rho}\right\rVert=1 \ \Longleftrightarrow\ \operatorname{Re}(\rho)=\frac12.
\end{aligned}
$$

下方实验室汇集接缝、代换、超椅组装和螺壳示意。[第三十一章](ch31-arc-calculus-and-riemann-hypothesis.md)继续讨论[素数圆弧路径积分](ch34-s28-riemann-path-integral-and-prime-arcs.md)与[赤道腰环和黎曼谱](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)。

::: {.viz src="spectre-chair44-taiji-klein-sandbox" height="620"}
**Spectre、Chair44 与太极克莱因展开模型实验室（`spectre-chair44-taiji-klein-sandbox`）。** 五张实验卡分别调节弧高缩放系数 $\sigma\in[0,1]$、`Mystic` 代换层级 $L\in\{0,1,2,3\}$、`Chair44` 骨架组装进度 $\lambda\in[0,1]$、克莱因瓶喉环相位 $\theta\in[0^\circ,720^\circ]$ 和维数 $d\in\{2,3,4\}$。组装卡可切换同手性与镜像缺陷画法。喉环卡可切换有限螺壳与同高方格。
:::
