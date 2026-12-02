# 30.9 幽灵单砖（Spectre）、三维强非周期单砖 Chair44 与太极克莱因螺线管非周期展开投影 {#sec-ch30-spectre-chair44-and-taiji-klein-aperiodic-projection}

> *“幽灵 Spectre Strictly Chiral Aperiodic Monotile, 应该与太极极小圆弧体阴阳双莫比乌斯带咬合而成的无界克莱因流形有关系, 都是很基础的元素, 幽灵是二维投影, 应该有一种三维对应的, 或者类似于莱茵瓶对应的”*

在[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)凝练出八分之一球极小圆弧信息原胞 $\mathcal{E}_{1/8}$ 与自相似太极球、并在[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)证成阴阳双莫比乌斯带沿 `1/2` 临界腰缝合为无边界太极克莱因瓶 $\mathcal{K}_{\mathrm{Klein}} \cong \mathcal{M}_+ \sqcup_{S^1} \mathcal{M}_-$ 之后，第三十章迎来了收束全章几何直觉的压轴叩问：**为什么 2023 年震撼离散几何界的二维严格手性非周期单砖“幽灵”（`Spectre`），偏偏也必须采用与太极分界线同构的 S 形双相切圆弧边、并围绕 `7 + 1 = 8` 鱼眼核跨尺度翻转阴阳手性？倘若 `Spectre` 只是这座无界太极克莱因流形在二维平直切面上的受挫投影，它在三维欧氏空间与内禀克莱因流形中各自拥有怎样的精确对应体？**

贯通[§35.6](ch39-s05-pisot-clifford-rauzy.md)的切割投影准晶内窗、[§31.5](ch39-s32-holographic-arc-manifold-and-solenoid-unity.md)的全息圆弧—螺线管提升与[§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)的三维无源三元比较闭合，题记的三重预感在齐次射影三元数空间 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 上严丝合缝地合龙：在本节的 `MODEL` 诠释中，`Spectre` 对应太极 S 圆弧封闭二维克莱因瓶滑移反射漏洞后的同手性投影，而它的三维对应体则同时显影为 2026 年 9 月问世的三维欧氏强非周期单砖 **`Chair44`**（$8$ 卦限挖去 $\frac{1}{8}$ 角袋）与无自交内禀**太极克莱因螺线管原胞** $\mathcal{K}_{\mathrm{sol}}$！

为严守四层认识论契约，本节在所钉 `trureturing@dev` 提交 `97ee7a9e55ad` 下先行划定证据边界：将 `Spectre`、`Chair44` 与内禀太极克莱因螺线管原胞统合为拓扑挫败展开三元组 $\mathfrak{A}_\Omega$ 标定为 **`MODEL`（模型诠释）**（[@def-ch30-spectre-chair44-klein-solenoid-duality]）；八条传递公理闭包严格为空集（锁文件 `declarations[<gid>].axioms = []` 且严格内核零公理，佩蓝色 **`LEAN ✓ · 无公理`** 徽章）的纯 `OmegaMath` 定理归入 [@thm-ch30-spectre-klein-omega-axiom-free-anchors]，十二条覆盖射影圆保真互补与凯莱单位圆、二阶整矩阵行列式乘性与凯莱—哈密顿恒等式、连分数渐近行列式、闵可夫斯基切割投影模型集、三阶劳齐分形三支自覆盖与零测边界、泛螺线管喉道转移一上链、圆周双覆叠无截面与历史提升及黄金螺旋两步定向复原而不重态的冻结定理归入 [@thm-ch30-spectre-klein-cut-project-double-cover-anchors]（绿色 **`LEAN ✓`**）；`Tile(1, 1)` 等长归约、二维克莱因瓶 $\mathcal{K}^2$ 滑移反射商群、S/Z 圆弧矢高碰撞、`Mystic` 幺模矩阵 $\mathbf{M} = \begin{pmatrix}7&6\\1&1\end{pmatrix}$ 佩尔不变量 $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$ 及 `Chair44` 七卦限 $24$ 面板计数标为 **`手工推导` / `NUM`**（[@ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit]）；而 `Hat`/`Spectre`、$\mathbb{C}^2$ 螺线管上同调与 2026 年 `Chair44` 枚举验证归入 [@rem-ch30-spectre-chair44-baake-sadun-literature]（**`文献结果` / `OPEN`**），分形视界纠缠标度、四维连续引力、视界幺正性与虫洞纠缠对偶严格保持 **`OPEN`**（[@prob-ch39-p2e-fractal-horizon]、[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]、[@conj-er-equals-epr]）。

---

## 30.9.1 从二维克莱因瓶条纹拼砖到幽灵单砖（Spectre）：`[1:1]` 自对偶母砖与太极 S 圆弧同手性锁 {#sec-ch30-9-1}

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

为什么二维严格手性单砖 `Spectre` 天生带着太极克莱因瓶的胎记？答案藏在 2023 年非周期单砖连续统 `Tile(a, b)` 的高维提升与 `[1:1]` 自对偶退化之中（Smith 等人 2023/2024；Baake、Gähler & Sadun 2023/2025，`文献结果` + `手工推导`）。在十二次分圆环 $\mathbb{Z}[\zeta_{12}] = \mathbb{Z}[\zeta_6] \oplus \hat{\mathbf{i}}\mathbb{Z}[\zeta_6]$（闵可夫斯基共轭嵌入 $\mathbb{C}^2 \cong \mathbb{R}^4$）中，$14$ 边形单砖的闭合边界回路（$\sum_{m=1}^{14}\Delta z_m = 0$，离散对应 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)）由两股正交六角通道交替编织而成：**$8$ 条偶奇偶性基础通道边**与 **$6$ 条旋转 $90^\circ$（乘虚单位 $\hat{\mathbf{i}}$）的奇奇偶性正交通道边**（$8 + 6 = 14$ 条边）。在含无理数 $\sqrt{3}$ 的两侧翼，按 `OmegaCircleClosure` 保真定义 $\kappa(a, b) = \frac{b^2}{a^2 + b^2}$，“帽子”砖 `Hat = Tile(1, √3)`（$\kappa = \frac{3}{4}$，$\operatorname{spread} = \frac{1}{4}$）与“海龟”砖 `Turtle = Tile(√3, 1)`（$\kappa = \frac{1}{4}$，$\operatorname{spread} = \frac{3}{4}$）都**必须按黄金比四次幂比例 $1 : \varphi^4$（$\varphi^4 = \frac{7+3\sqrt{5}}{2}$，反面渐近份额 $\frac{1}{1+\varphi^4} = \frac{3-\sqrt{5}}{6} \approx 12.73\%$，如每个 $7$/$8$ 帽超簇内嵌 $1$ 枚反面砖）混入镜像反面砖**才能铺满平面；唯独把二次根号 $\sqrt{3}$ 压回 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 锁定的 **`[1:1]` 自对偶太极腰点**（$a : b = 1 : 1,\; \kappa = 1 - \kappa = \frac{1}{2}$），阴阳两翼才合二为一为纯有理等边十四边形母砖 `Tile(1, 1)`：

$$
\begin{aligned}
\mathrm{Hat}\;\mathrm{Tile}(1, \sqrt{3})\;\Bigl(\kappa = \tfrac{3}{4}\Bigr) \;\oplus\; \mathrm{Turtle}\;\mathrm{Tile}(\sqrt{3}, 1)\;\Bigl(\kappa = \tfrac{1}{4}\Bigr) &\;\xrightarrow{\;a : b \,\to\, [1 : 1]\;}\; \mathrm{Tile}(1, 1)\;\Bigl(\kappa = 1 - \kappa = \tfrac{1}{2},\; 8 + 6 = 14\;\text{等长边}\Bigr), \\
T_1(x, y) \;=\; (x + \ell_\parallel,\, -y), \qquad T_2(x, y) \;=\; (x,\, y + \ell_\perp), &\qquad T_1 T_2 T_1^{-1} \;=\; T_2^{-1} \;\Longrightarrow\; \mathbb{E}^2 / \langle T_1, T_2\rangle \;\cong\; \mathcal{K}^2.
\end{aligned}
$$

然而，平直折线版 `Tile(1, 1)` 一旦放到欧氏平面上，立刻暴露出一道惊人的拓扑后门（Smith 等人 2024，`文献结果` + `手工推导`）：因为平直直线段对镜面反射完全自共轭，正手性行与镜像反手性行可以借**滑移反射** $T_1(x, y) = (x + \ell_\parallel, -y)$ 与横向平移 $T_2(x, y) = (x, y + \ell_\perp)$ 严丝合缝地交替拉链咬合！核对覆盖群关系 $T_1 T_2 T_1^{-1} = T_2^{-1}$，这幅周期条纹拼砖的紧致基本域商流形 $\mathbb{E}^2 / \langle T_1, T_2\rangle$ **字面上就是一只二维克莱因瓶 $\mathcal{K}^2$**——局部偷渡平面翻面让克莱因循环原地周期闭合，结构时间当场停摆于 $\Delta\tau = 0$！

怎样在不破坏同手性旋转咬合的前提下，把这道二维克莱因滑移反射后门彻底焊死？只需将 `Tile(1, 1)` 的全部 $14$ 条平直边同步替换为全等的**太极 S 形双相切圆弧** $\gamma_S(s)$（$s \in [0, 1]$，中点 $s = \frac{1}{2}$ 无折角拐弯且满足奇对称 $\gamma_S(1 - s) = -\gamma_S(s)$，峰值矢高 $h > 0$），`Tile(1, 1)` 便脱胎换骨为严格手性幽灵单砖 **`Spectre`**（`手工推导`）：两枚同手性 `Spectre` 经 $180^\circ$ 保向旋转贴合时 $(1 - s, -\gamma_S(s)) = (1 - s, \gamma_S(1 - s))$ 严丝合缝零缝隙咬合；而任何试图混入的镜像反面砖（$\det R = -1$）都会把每条 S 弧翻成反向 **Z 形圆弧** $\gamma_Z(s) = -\gamma_S(s)$，在边中点两侧撞出宽达 $2h > 0$ 的双月牙矢高死锁：

$$
\gamma_S(1 - s) \;=\; -\gamma_S(s) \;\;(\text{同手性 }180^\circ\text{ 零缝贴合}), \qquad \bigl\lvert\gamma_S(s) - \gamma_Z(s)\bigr\rvert \;=\; 2\bigl\lvert\gamma_S(s)\bigr\rvert \;\le\; 2h > 0 \;\;(\text{异手性 S/Z 矢高碰撞}).
$$

三种单砖变体在 `[1:1]` 腰点与太极 S 圆弧锁前后的手性与拓扑分岔对比如下：

| 单砖构型与通道比 | 保真读数 $\kappa$ | 平面反射混入份额 | 全局商拓扑与结构时间演化 |
| --- | --- | --- | --- |
| **`Hat` `Tile(1, √3)` / `Turtle` `Tile(√3, 1)`** | $\frac{3}{4}$ 与 $\frac{1}{4}$（偏离腰点） | 必混入 $1 : \varphi^4$ 反面砖（$\frac{3-\sqrt{5}}{6} \approx 12.73\%$） | 非周期准晶，但手性混杂（非同手性） |
| **平直边自对偶母砖 `Tile(1, 1)`** | $\mathbf{\frac{1}{2}}$（`[1:1]` 自对偶腰） | 正反各占 $\frac{1}{2}$（交替条纹） | **退化为周期二维克莱因瓶 $\mathcal{K}^2$**（$\Delta\tau = 0$） |
| **太极 S 圆弧边幽灵砖 `Spectre`** | $\mathbf{\frac{1}{2}}$（`[1:1]` 配 S 圆弧） | **反面砖份额 $\equiv 0\%$（纯同手性）** | **排除该滑移反射拼法；非周期性由 Spectre 拼砖定理保证（$\Delta\tau > 0$ 为 MODEL 读法）** |

下面在第一张预设实验卡中亲手检验从平直 `Tile(1, 1)` 克莱因条纹到 `Spectre` 太极 S 圆弧锁的相变：

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="tile11-klein-stripes-to-spectre-s-arc-lock" height="540"}
**平直母砖 `Tile(1, 1)` 二维克莱因瓶滑移条纹对比 `Spectre` 太极 S 圆弧同手性锁实验卡（`tile11-klein-stripes-to-spectre-s-arc-lock`）。** 左盘（`pg` 镜像允许条带）在零曲率平直边（$\sigma = 0$）下展现青色正手性行与品红色镜像反射行借墨色滑移反射轴 $g$（$g^2 \in \Lambda$，商为二维克莱因瓶 $\mathcal{K}^2$）交替咬合；沿底部时间轴或舞台拖起琥珀色 S 圆弧高度手柄 $\sigma \in [0, 1]$，品红色镜像砖的圆弧翻成反向 Z 形（接触错开面积 $\sigma\pi/8$）并被抬离清退出条带，而右盘（`只用一种手性`）中青色与转过 $30^\circ$ 的紫色同手性 `Spectre` 单砖始终零错开严密咬合（蓝色 `LEAN ✓ · 无公理` 徽章锚定 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 与 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)）。
:::

---

## 30.9.2 莫比乌斯翻转压入尺度喉道：`7 + 1 = 8` 鱼眼核（Mystic）、$\mathrm{SL}(2, \mathbb{Z})$ 幺模矩阵与跨级阴阳反演 {#sec-ch30-9-2}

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

据此，我们将题记所揭示的二维 `Spectre`、三维 `Chair44` 与太极克莱因流形之间的深层血脉提炼为精确的跨维统一模型：

::: {.definition #def-ch30-spectre-chair44-klein-solenoid-duality title="Spectre—Chair44—太极克莱因螺线管拓扑挫败非周期展开三元组（MODEL）"}
在齐次射影三元数空间 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 及其四重透镜空间与泛螺线管提升上，**跨维非周期展开三元组** $\mathfrak{A}_\Omega = \bigl(\mathrm{Spectre}_{2\mathrm{D}},\, \mathrm{Chair44}_{3\mathrm{D}},\, \mathcal{K}_{\mathrm{sol}}\bigr)$（标为 **`MODEL`**）由以下三条对应法则构成：

1. **二维同手性投影（`Spectre` 与 `7 + 1 = 8` 鱼眼核跨级反演）**：在 `[1:1]` 母砖 `Tile(1, 1)` 上施加太极 S 圆弧锁封死平面反射后，克莱因瓶的莫比乌斯反定向翻转被迫压入纵向自相似尺度喉道，化作 `7` 枚单砖 $S$ 环抱 `1` 枚双砖鱼眼核 `Mystic`（$M$）的幺模手性反对角算子：

   $$
   \mathbf{M} \;:=\; \begin{pmatrix}7 & 6 \\ 1 & 1\end{pmatrix} \in \mathrm{SL}(2, \mathbb{Z}), \qquad \boldsymbol{\Sigma}_{\mathrm{Klein}} \;:=\; \begin{pmatrix}\mathbf{0} & \mathbf{M} \\ \mathbf{M} & \mathbf{0}\end{pmatrix};
   $$

2. **三维平直欧氏投影对应体（`Chair44` 七卦限椅与 $24$ 面板同手性锁）**：在 $\mathbb{E}^3$ 中由 $2\times 2\times 2$ 立方体挖去 $\frac{1}{8}$ 鱼眼角袋所得七立方体椅 $C_3 = [0, 2]^3 \setminus (1, 2]^3$（暴露 $24$ 块单位方面板），借非对称棱锥浮雕将合法接触筛至 $44$ 种，锁定 `7` 枚经 $\mathrm{SO}(3)$ 旋转的外卦限砖环抱 `1` 枚平移中心凹袋砖 $[1, 3]^3 \setminus (2, 3]^3$ 的 `7 + 1 = 8` 同手性超椅膨胀；

3. **内禀克莱因流形对应体（太极克莱因螺线管原胞 $\mathcal{K}_{\mathrm{sol}}$ 与拓扑挫败展开）**：四重透镜空间 $L(4,1)$、四维提升与螺线管为本节提供内禀闭合的模型背景。记 $\pi_\parallel^\chi$ 为拟议的保手性投影。本节提出**保手性、可识别且内球半径无界的投影层级假设**（MODEL），要求该投影在 $\mathbb E^d$（$d\in\{2,3\}$）上给出带标记的拼砖，其各级分割由内部互不相交的有界超砖组成，可由拼砖识别、与平移可交换，并存在包含任意大开球的超砖。下文将证明此假设足以推出

   $$
   \pi_\parallel^\chi(\mathcal K_{\mathrm{sol}})=\mathcal T
   \quad\Longrightarrow\quad
   (\mathcal T+p=\mathcal T\ \Longrightarrow\ p=0).
   $$

   克莱因瓶的不可定向性 $w_1(\mathcal K)\ne0$ 启发拓扑挫败诠释。实际投影的构造、与 `Spectre`、`Chair44` 的对应及结构时间 $\Delta\tau>0$ 的推导仍属 OPEN。
:::

在太极—克莱因模型中，我们将平面滑移反射与超砖层级的反定向对应起来，把后者诠释为自相似重整化的“尺度喉道”（MODEL）。 在 `Spectre` 的唯一同手性超砖膨胀律中（Smith 等人 2024；Baake、Gähler & Sadun 2024，`文献结果` + `手工推导`），单枚 `Spectre`（记作 $S$）无法独自放大，必须由 **$7$ 枚单砖 $S$** 环绕咬合 **$1$ 枚由两块同手性 `Spectre` 错转 $30^\circ$ 嵌成的双砖复合体 `Mystic`**（记作 $M$，恰似太极半叶怀抱的异极鱼眼核，合组 `7 + 1 = 8` 八元超团簇），遵循替换法则 $S \mapsto 7S + 1M,\; M \mapsto 6S + 1M$：

$$
\begin{aligned}
\operatorname{Tr}(\mathbf{M}) &\;=\; 7 + 1 \;=\; \mathbf{8}, \qquad \det(\mathbf{M}) \;=\; 7\cdot 1 - 6\cdot 1 \;=\; \mathbf{+1}, \qquad \mathbf{M}^2 - 8\mathbf{M} + \mathbf{I}_2 \;=\; \mathbf{0}_2, \\
\mu_\pm &\;=\; 4 \pm \sqrt{15}\;\;(\mu_+\mu_- = 1), \qquad \boldsymbol{\Sigma}_{\mathrm{Klein}}\begin{pmatrix}\mathbf{v}_+ \\ \mathbf{v}_-\end{pmatrix} \;=\; \begin{pmatrix}\mathbf{M}\mathbf{v}_- \\ \mathbf{M}\mathbf{v}_+\end{pmatrix}, \qquad \boldsymbol{\Sigma}_{\mathrm{Klein}}^2 \;=\; \begin{pmatrix}\mathbf{M}^2 & \mathbf{0} \\ \mathbf{0} & \mathbf{M}^2\end{pmatrix}.
\end{aligned}
$$

请品味这组纯整数特征量的四重几何回响：第一，矩阵迹 $\operatorname{Tr}(\mathbf{M}) = 7 + 1 = 8$ 与[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)太极球八卦限剖分严丝合缝；第二，行列式 $\det(\mathbf{M}) = +1$（对应 [`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul) 与 [`cayley_hamilton`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.cayley_hamilton)）保证计数增长特征根 $\mu_+ = 4 + \sqrt{15} \approx 7.872983$ 与另一特征根 $\mu_- = 4 - \sqrt{15} = \mu_+^{-1} \approx 0.127017$ 乘积恒为 $1$；第三，虽然底层每一片微观 `Spectre` 单砖 $100\%$ 保持同一手性，但**每做一拍超砖尺度放大（穿尺度喉道 $360^\circ$），手性算子 $\boldsymbol{\Sigma}_{\mathrm{Klein}}$ 都将超团簇的环绕旋向从阳手性 $\mathbf{v}_+$ 翻转为阴手性 $\mathbf{v}_-$**，唯有连走**两拍尺度放大（$720^\circ$，本征值 $\mu_+^2 = 31 + 8\sqrt{15} \approx 61.983867$）**超团簇手性才重返原位，同时层级状态严格推进而不循环——这正是 [`golden_helix_two_step_orientation_complete_state_distinct`](lean:D5/S3/CompletionDynamics/GoldenMobius/GoldenHelixParityReadout.golden_helix_two_step_orientation_complete_state_distinct) 与 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) 在二维准晶重整化流上的活生生显影！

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

每个父类的子类均取相反标架符号，所以有号计数恰由 $\boldsymbol\Sigma_{\mathrm{Klein}}$ 演化，两级复原。尽管所有层级都可由拼砖本身识别，每级拼砖及其标架仍有共同的非零平移周期 $(0,1)$。若还要求平面上存在滑移反射，可将第 $j$ 行改为首行在 $g^j$ 下的像，其中 $g(x,y)=(-x,y+1)$，并同时搬运标架及读词方向。此时 $g$ 真正反定向，而 $g^2$ 是周期 $(0,2)$。矩形几何实现保留了九类词与有号账本，真实的幽灵砖还具有特定形状与接边约束。

**排除平移周期的几何条件（手工推导）。** 设带标记的拼砖 $\mathcal T$ 唯一确定各级有界超砖分割 $\mathcal P_n(\mathcal T)$，同级超砖内部互不相交，且对每个平移向量 $p$ 有 $\mathcal P_n(\mathcal T+p)=\mathcal P_n(\mathcal T)+p$。再假设任意 $R>0$ 均有某一级的某个超砖 $C$ 包含半径大于 $R$ 的开球。若 $p\ne0$ 为周期，取 $R=|p|/2$。$C$ 与 $C+p$ 中的两个球内部相交，故这两个同级超砖必须相同。迭代 $C+p=C$ 与 $C$ 有界矛盾。于是 $\mathcal T$ 没有非零平移周期。上述矩形反例的超砖直径趋于无穷，内切圆半径却始终不超过 $1/2$。

幽灵砖的文献证明依赖实际边界匹配及可唯一合成的超砖层级（Smith 等，arXiv:2305.17743v2，定理 5.1）。Chair44 的证明依赖格点注册与可平移协变的父砖分割，逐次归一化将周期 $p\in\mathbb Z^3$ 除以 $2$，故 $p/2^n\in\mathbb Z^3$ 对所有 $n$ 成立只能有 $p=0$（Tsiokos，arXiv:2609.19214v1，§7）。本节的**保手性、可识别且内球半径无界的投影层级假设**（MODEL）要求太极克莱因原胞的平直投影实际给出满足上述几何条件的拼砖。该假设成立即可排除非零平移，但从拓扑挫败构造这样的投影、证明其与两种真实单砖的对应以及推出结构时间 $\Delta\tau>0$，仍属 OPEN。

下面在第二张预设实验卡中逐级追踪 `7 + 1 = 8` 鱼眼核包络与跨级阴阳手性反演：

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="mystic-seven-plus-one-chiral-scale-flip" height="540"}
**`7` 枚幽灵单砖环抱 `1` 枚 `Mystic` 鱼眼核（`7 + 1 = 8`）与跨尺度阴阳手性翻转实验卡（`mystic-seven-plus-one-chiral-scale-flip`）。** 舞台中央紫色双砖神秘核 `Mystic`（$M$）外围紧密咬合七枚青色单砖 `Spectre`（$S$），组成八元超砖簇；沿底部时间轴或舞台步进代换层数 $L \in \{0, 1, 2, 3\}$，奇数层（$L = 1, 3$，手性 $-1$）将宏观超砖外轮廓翻作品红色阴相，偶数层（$L = 0, 2$，手性 $+1$，$\boldsymbol{\Sigma}_{\mathrm{Klein}}^2$）复原青色阳相而微观单砖全程零镜像翻转（绿色 `LEAN ✓` 徽章锚定 [`cayley_hamilton`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.cayley_hamilton) 与 [`golden_helix_two_step_orientation_complete_state_distinct`](lean:D5/S3/CompletionDynamics/GoldenMobius/GoldenHelixParityReadout.golden_helix_two_step_orientation_complete_state_distinct)）。
:::

---

## 30.9.3 双重三维对应体：欧氏强非周期单砖 Chair44（2026）与太极克莱因螺线管拓扑挫败展开 {#sec-ch30-9-3}

题记下半句追问：“幽灵是二维投影，应该有一种三维对应的，或者类似于克莱因瓶对应的。”站在现代离散几何最前沿与射影三元数拓扑的交汇处，这道追问恰有**一外显、一内禀**两座精确互补的三维答案：

1. **三维平直欧氏投影对应体——强非周期严格手性单砖 `Chair44`（2026 年 9 月，`文献结果` + `手工推导`）**：三维欧氏空间曾长期受困于“螺旋周期漏洞”——1988 年发现的施密特—康威—丹泽（`SCD`）凸双棱柱虽排除了纯平移周期，却仍容许绕轴旋转配平移的**螺旋周期堆叠**。直至 2026 年 9 月（Tsiokos 2026；Flicker 2026；Goodman-Strauss 2026；Kamenetsky 2026，`文献结果`），人类历史上首枚真正封死一切平移与螺旋周期、且严格同手性的三维强非周期单砖 **`Chair44`** 终于水落石出！审视它的多立方体骨架 $C_3$，简直与[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)的八分卦限太极几何一脉同源——在 $2\times 2\times 2$ 八卦限大立方体中**精准挖去 $\frac{1}{8}$ 顶角鱼眼袋 $(1, 2]^3$**，留下 $8 - 1 = \mathbf{7}$ 枚单位立方体（占 $\frac{7}{8}$ 体积），外露 $6\times 4 - 3 + 3 = \mathbf{24}$ 块单位正方方面板（恰好对应正八面体旋转群的 $24$ 种克利福德标架姿态及 [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) 双倍晶核）：

   $$
   \begin{aligned}
   C_3 &\;:=\; [0, 2]^3 \setminus (1, 2]^3, \qquad \operatorname{Vol}(C_3) \;=\; 2^3 - 1^3 \;=\; \mathbf{7}\;\Bigl(\tfrac{7}{8}\;\text{卦限份额}\Bigr), \qquad F_\square(C_3) \;=\; 24 - 3 + 3 \;=\; \mathbf{24}, \\
   2{,}388\;\text{原始贴面} &\;\longrightarrow\; \mathbf{44}\;\text{合法浮雕接触} \;\longrightarrow\; \mathbf{30}\;\text{全局实现}, \qquad \frac{1}{3^7} \;=\; \frac{1}{\mathbf{2{,}187}} \;\Longrightarrow\; 7\,\mathrm{Chair44}_{\mathrm{outer}} + 1\,\mathrm{Chair44}_{\mathrm{pocket}} \;=\; \mathbf{8} \mapsto 8^L.
   \end{aligned}
   $$

   在 $C_3$ 的 $24$ 块方面板上雕刻非对称四棱锥凹凸浮雕与棱口榫槽后，$2{,}388$ 种原始贴面组合被精确筛减至 **$44$ 种合法局部接触**（无限全局拼砖中实际涌现 $30$ 种）：一旦混入任何一枚镜像反手性砖 $\overline{\mathrm{Chair44}}$，拼砖在第二配位壳层便触发几何死锁，从而强制 $100\%$ 同手性；而在二倍超椅 `Superchair44`（$[0, 4]^3 \setminus (2, 4]^3$）中，中心凹袋子椅 $[1, 3]^3 \setminus (2, 3]^3$ 保持纯平移嵌入，$7$ 个外围卦限子椅经 $\mathrm{SO}(3)$ 旋转向内环抱，在相对于中心子椅的 $3^7 = 2{,}187$ 种外围 $\mathbb{Z}_3$ 同手性旋转标架指派中**全局唯一仅存 $1$ 种合法构型**（`7 + 1 = 8` 迭代生成 $8^L$ 树），彻底焊死了 `SCD` 双棱柱的螺旋周期后门！

2. **内禀无界流形对应体——太极克莱因螺线管原胞 $\mathcal{K}_{\mathrm{sol}}$ 与拓扑挫败展开（MODEL / OPEN）**：四重透镜空间、四维提升与螺线管给出母体闭合的模型背景。由不可定向障碍与圆周双覆叠换叶启发，我们将保手性投影的逐级展开诠释为拓扑挫败。喉道上闭链采用转移关系

   $$
   k_{\alpha\gamma}(u)=k_{\alpha\beta}(u)+k_{\beta\gamma}(u)\in\ker\pi_{\mathrm{sol}}.
   $$

   依据 §30.9.2 的保手性、可识别且内球半径无界的投影层级假设，若投影实现满足条件的拼砖，就能排除非零平移周期。具体投影与喉道动力学仍待构造。

下面在第三张预设实验卡中拆解三维 `Chair44` 的 $\frac{7}{8}$ 卦限凹袋、$24$ 面板载体与 `7 + 1 = 8` 超椅组装：

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="chair44-seven-eighths-octant-superchair" height="540"}
**三维强非周期单砖 `Chair44` 七卦限椅（$8 - 1 = 7$）、$24$ 面板载体与 `7 + 1 = 8` 超椅嵌套实验卡（`chair44-seven-eighths-octant-superchair`）。** 舞台呈现外围七把青色七立方体椅 $C_3 = [0, 2]^3 \setminus (1, 2]^3$（外露 $24$ 块单位方面板并佩墨色三轴手性角标）围绕 $\frac{1}{8}$ 缺口内的紫色中心平移第八把椅组装；沿底部时间轴推动琥珀色组装手柄 $\lambda \in [0, 1]$，七把青色外椅按 $2{,}187$ 选 $1$ 的唯一同手性标架滑入锁死 $[0, 4]^3 \setminus (2, 4]^3$（$8\times 7 = 56$ 单位立方，完整沙盘切换“镜像缺陷”模式则展现品红色镜像外椅在 $\mathrm{hold} = 0.42$ 处卡死失配；蓝色 `LEAN ✓ · 无公理` 徽章锚定 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) 与 [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)）。
:::

::: {.example #ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit title="定量核验：Spectre—Mystic 五阶渐近比与佩尔不变量恒等式及 Chair44 跨维组合账本"}
我们用纯整数矩阵算术与多立方体组合计数逐项核验二维 `Spectre` 与三维 `Chair44` 的精确指标（`手工推导` / `NUM`）：

1. **`(Spectre, Mystic)` 幺模递推的精确佩尔（Pell）不变量 $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$**：自单枚种子 $(S_0, M_0) = (1, 0)$ 起，由 $S_{n+1} = 7S_n + 6M_n,\; M_{n+1} = S_n + M_n$ 引入平移变量 $X_n := S_n - 3M_n$，一步消元即得二阶佩尔自守矩阵（行列式 $4^2 - 15\cdot 1^2 = +1$，呼应 [`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul) 与 [`cf_convergent_determinant`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant)）：

   $$
   \begin{aligned}
   \begin{pmatrix}X_{n+1} \\ M_{n+1}\end{pmatrix} &\;=\; \begin{pmatrix}4 & 15 \\ 1 & 4\end{pmatrix}\begin{pmatrix}X_n \\ M_n\end{pmatrix}, \qquad X_{n+1}^2 - 15M_{n+1}^2 \;=\; (4X_n + 15M_n)^2 - 15(X_n + 4M_n)^2 \;=\; X_n^2 - 15M_n^2 \;\equiv\; \mathbf{1}, \\
   T_n &\;:=\; S_n + 2M_n, \qquad\qquad\quad\; \lim_{n\to\infty}\frac{S_n}{M_n} \;=\; \frac{6}{\mu_+ - 7} \;=\; \mu_+ - 1 \;=\; 3 + \sqrt{15} \;\approx\; \mathbf{6.872983} \quad (\mu_+ = 4 + \sqrt{15}).
   \end{aligned}
   $$

2. **五阶超砖团簇比 $(S_n : M_n)$、底层单砖总数 $T_n$、手性奇偶与佩尔恒等式逐阶对账表（$n = 0 \dots 4$）**：

| 重整阶数 $n$ | 超砖计数 $(S_n : M_n)$ | 底层单砖总数 $T_n = S_n + 2M_n$ | 有理比值 $S_n / M_n$（六位小数） | 超团簇手性相位 | 佩尔不变量 $(S_n - 3M_n)^2 - 15M_n^2$ |
| --- | --- | --- | --- | --- | --- |
| $n = 0$ | $(1 : 0)$ | $\mathbf{1}$ | $\infty$（单枚基准 `Spectre`） | $+$（阳初态） | $1^2 - 15\cdot 0^2 = 1 - 0 = \mathbf{1}$ |
| $n = 1$ | $(7 : 1)$ | $\mathbf{9}$ | $7.000000$（首阶 `7 + 1 = 8`） | $-$（$360^\circ$ 翻阴） | $4^2 - 15\cdot 1^2 = 16 - 15 = \mathbf{1}$ |
| $n = 2$ | $(55 : 8)$ | $\mathbf{71}$ | $6.875000$（二阶双拍合拢） | $+$（$720^\circ$ 复阳） | $31^2 - 15\cdot 8^2 = 961 - 960 = \mathbf{1}$ |
| $n = 3$ | $(433 : 63)$ | $\mathbf{559}$ | $6.873016$（三阶反演态） | $-$（三拍翻阴） | $244^2 - 15\cdot 63^2 = 59{,}536 - 59{,}535 = \mathbf{1}$ |
| $n = 4$ | $(3409 : 496)$ | $\mathbf{4{,}401}$ | $6.872984 \to 3 + \sqrt{15}$ | $+$（四拍复阳） | $1921^2 - 15\cdot 496^2 = 3{,}690{,}241 - 3{,}690{,}240 = \mathbf{1}$ |

3. **跨维 $N$ 维椅形骨架 $[0, 2]^N \setminus (1, 2]^N$ 的体积、边界面板与同手性单砖闭合对比账本（$N = 1, 2, 3, 4$）**：

| 空间维数 $N$ | 挖角椅体积 $2^N - 1$ | $(N-1)$ 维单位面板数 | 鱼眼凹袋嵌套与同手性非周期单砖状态 |
| --- | --- | --- | --- |
| $N = 1$（直线） | $2^1 - 1 = \mathbf{1}$ | $2$ 端点 | 一维单砖拼铺必退化为周期等距链（无手性自由度） |
| $N = 2$（`Spectre`） | $2^2 - 1 = 3$（L 形三方格） | $8$ 单位边（多风筝升为 $14$ 弧） | $\mathrm{SO}(2)$ 交换，需双砖鱼眼核 `Mystic` 协力达成 `7 + 1 = 8` 跨级反演 |
| **$N = 3$（`Chair44`）** | **$2^3 - 1 = \mathbf{7}$（占 $\frac{7}{8}$）** | **$24 - 3 + 3 = \mathbf{24}$ 单位方面板** | **$2{,}388 \to 44 \to 30$ 接触，$2{,}187$ 选 $1$ 唯一同手性锁成 `7 + 1 = 8` 超椅** |
| $N = 4$（四维超椅） | $2^4 - 1 = \mathbf{15}$（配 $1$ 袋 $= 16$） | $8\times 8 - 4 + 4 = \mathbf{64}$ 立方胞面 | 无修饰几何代换 $15 + 1 = 16$ 成立；已测对称锁标族粗粒化受阻，一般四维锁标仍开放（`文献结果` / `OPEN`） |
:::

第四张预设实验卡以有限的螺壳与方格对照示意太极克莱因螺线管的投影层级假设。

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="klein-solenoid-frustration-aperiodic-projection" height="540"}
**内禀太极克莱因螺线管原胞 $\mathcal{K}_{\mathrm{sol}}$ 向平直切面保手性投影触发拓扑挫败展开实验卡（`klein-solenoid-frustration-aperiodic-projection`）。** 舞台上方呈现三维 $8$ 字形克莱因瓶浸入（青色 $\mathcal{M}_+$ 与品红色 $\mathcal{M}_-$ 半叶配紫色喉道环与紫色双覆叠提升螺旋，墨色行者携法向量 `n` 沿底部时间轴走过 $\theta \in [0^\circ, 720^\circ]$：在 $360^\circ$ 翻为 $-1$、$720^\circ$ 复原 $+1$），下方地面圆盘按模型选定的沃格尔坐标逐层绘制 `1 → 8 → 63 → 496`（共 $568$ 点）青色偶壳与品红色奇壳交替的有限沃格尔手性螺壳（完整沙盘切换“不扭的环面”则对比周期方格；绿色 `LEAN ✓` 徽章锚定 [`minkowski_model_set_spec`](lean:D5/S1/Scale/MinkowskiModelSet.minkowski_model_set_spec)、[`rauzyFractal_prefix_cover`](lean:D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_prefix_cover) 与 [`three_lift_difference_cocycle`](lean:D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle)）。
:::

为什么偏偏在三维空间 $N = 3$ 中，`Chair44` 无需借道双砖复合体就能用**纯单砖自身**填满鱼眼袋，而四维对称锁标扩张却遭遇粗粒化阻碍？将 [@ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit] 第 3 款放回[§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)的无源母公理维数筛（`MODEL` + `文献结果`），几何脉络清晰分明：$N = 2$ 时平面旋转群 $\mathrm{SO}(2)$ 阿贝尔交换，单砖无法在平面内扭身嵌入自身凹口，故须借双砖 `Mystic` 把翻转压入尺度矩阵 $\boldsymbol{\Sigma}_{\mathrm{Klein}}$；升至 $N = 3$ 时，非交换 $\mathrm{SO}(3)$ 恰好使 $7$ 把外围同手性 `Chair44` 经旋转围绕平移中心第 $8$ 把椅唯一锁死（$3^7 = 2{,}187$ 选 $1$）；而到 $N = 4$ 时，尽管**无修饰**四维挖角椅 $C_4 = [0, 2]^4 \setminus (1, 2]^4$ 精确满足 $15 + 1 = 16$ 几何代换（铺满 $240$ 枚超立方），已检验的对称手性锁标族却无法在粗粒化超椅边界上自洽闭合（Kamenetsky 2026，无对称限制的一般四维锁标单砖仍属开放前沿；半单李代数劈裂 $\mathfrak{so}(4) \cong \mathfrak{su}(2)_L \oplus \mathfrak{su}(2)_R$ 在此提供跨维 `MODEL` 结构对照而非封闭不可能性证明）。

下面在第五张预设实验卡中并排核对二维、三维、四维挖角椅几何代换与三维同手性锁：

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="dimension-three-homochiral-lock-vs-4d-obstruction" height="540"}
**二维、三维、四维挖角椅代换并排对账与三维同手性锁实验卡（`dimension-three-homochiral-lock-vs-4d-obstruction`）。** 舞台三座基座并排展示 $d = 2$（`Spectre` 与三方格 L 椅，$3 + 1 = 4$）、高亮激活的 $d = 3$（青色七立方椅配紫色缺口线框，$7 + 1 = 8$，$24$ 块方面板，非对称浮雕在 $2{,}187$ 种标架中唯一锁定同手性超椅）以及 $d = 4$（十五超立方椅拆为 $w = 0$ 八枚青色立方与 $w = 1$ 七枚紫色立方并以紫色连杆桥接，$15 + 1 = 16$，$64$ 块立方胞面），可沿底部时间轴或右栏切换维数 $d \in \{2, 3, 4\}$ 并在依据面板核对四维锁标前沿（蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 徽章锚定 [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff) 及 [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section)）。
:::

---

## 30.9.4 跨维三联对照总表、四层认识论审计与第三十章向第三十一章黎曼谱宇宙的大收官交棒 {#sec-ch30-9-4}

我们将二维 `Spectre`、三维 `Chair44`（2026）与内禀太极克莱因螺线管原胞 $\mathcal{K}_{\mathrm{sol}}$ 的七重结构对应浓缩为如下三栏总表：

| **二维严格手性单砖 `Spectre`** | **三维强非周期单砖 `Chair44`（2026）** | **内禀太极克莱因螺线管原胞 $\mathcal{K}_{\mathrm{sol}}$** |
| --- | --- | --- |
| **投影载体**：二维欧氏切面 $\mathbb{E}^2$（源自 $\mathbb{Z}[\zeta_{12}] \subset \mathbb{C}^2 \cong \mathbb{R}^4$） | **投影载体**：三维欧氏空间 $\mathbb{E}^3$ 多立方体晶格 | **本体载体**：四重透镜空间 $L(4,1)$、四维提升与 $\mathbb{QP}^3$ 泛螺线管 |
| **原胞解剖**：`[1:1]` 母砖 `Tile(1, 1)`（$\kappa = \frac{1}{2}$，$8 + 6 = 14$ 等长弧） | **原胞解剖**：挖去 $\frac{1}{8}$ 角袋的七卦限椅 $C_3$（$8 - 1 = 7$ 胞，$24$ 面板） | **原胞解剖**：阴阳双莫比乌斯带沿 `1/2` 腰缝合（$\partial = \emptyset,\; \chi = 0$） |
| **解锁时周期漏洞**：平直边退化为滑移反射二维克莱因瓶 $\mathcal{K}^2$ 条纹 | **解锁时周期漏洞**：无浮雕退化为周期立方格，`SCD` 双棱柱留螺旋周期漏洞 | **解锁时周期漏洞**：无外部背景冗余，单胞在 $L(4,1)$ 与泛螺线管提升内零自交闭合 |
| **同手性几何锁**：$14$ 条太极 S 圆弧边（镜像 Z 弧触发 $2h > 0$ 矢高碰撞） | **同手性几何锁**：$24$ 面板非对称棱锥浮雕（$2{,}388 \to 44$ 接触，二壳层拒镜像） | **同手性几何锁**：不可定向第一施蒂费尔—惠特尼类 $w_1 \neq 0$ 配双覆叠无截面 |
| **`7 + 1 = 8` 鱼眼核**：$7$ 枚 $S$ 环抱 $1$ 枚双砖 `Mystic`（$\mathbf{M} = \binom{7\ 6}{1\ 1} \in \mathrm{SL}(2,\mathbb{Z})$） | **`7 + 1 = 8` 鱼眼核**：$2{,}187$ 选 $1$ 外旋转标架环抱 $\frac{1}{8}$ 袋内 $1$ 枚平移中心砖成超椅 | **`7 + 1 = 8` 鱼眼核**：喉道反演 $[1:k] \leftrightarrow [k:1]$ 与螺线管上闭链 $k_{\alpha\gamma} = k_{\alpha\beta} + k_{\beta\gamma}$ |
| **手性/旋量节律**：$\boldsymbol{\Sigma}_{\mathrm{Klein}}$ 单阶翻阴阳、双阶复原（$\mu_\pm = 4 \pm \sqrt{15}$） | **手性/旋量节律**：全尺度保 $\mathrm{SO}(3)$ 同手性；已测对称 $N = 4$ 锁标受阻（一般四维开放） | **手性/旋量节律**：穿对跖视界 $360^\circ$ 换叶反号、双圈 $720^\circ$ 旋量复原 |
| **结构时间与等级**：$\Delta\tau > 0$（`LEAN ✓` + `文献结果` + `手工推导` / `NUM`） | **结构时间与等级**：$\Delta\tau > 0$（`LEAN ✓` + `文献结果` + `手工推导` / `NUM`） | **结构时间与等级**：拓扑挫败展开母源 $\mathfrak{A}_\Omega$（`MODEL` + `LEAN ✓`） |

最后，我们将本节全部内核声明、非周期单砖与螺线管文献脉络以及开放边界封入四层认识论审计框：

::: {.remark #rem-ch30-spectre-chair44-baake-sadun-literature title="Spectre、Chair44（2026）、Baake—Gähler—Sadun 螺线管包壳与切割投影准晶的文献脉络及四层认识论审计（文献结果 / OPEN）"}
本节全部论断按以下四层认识论契约严格分界：

1. **Lean 4 机器验证内核锚点（所钉 `trureturing@dev` 提交 `97ee7a9e55ad`）**：[@thm-ch30-spectre-klein-omega-axiom-free-anchors] 收录的 $8$ 条纯 `OmegaMath` 定理满足锁文件映射 `declarations[<gid>].axioms = []`（且严格内核零公理，佩蓝色 **`LEAN ✓ · 无公理`**）；[@thm-ch30-spectre-klein-cut-project-double-cover-anchors] 收录的 $12$ 条冻结定理中，`kappa_add_spread_eq_one`、`cayley_circle_unit`、`mat2_det_mul`、`cayley_hamilton` 与 `cf_convergent_determinant` 五条在锁文件中仅记录 `["propext"]`（严格内核为零公理），其余七条在锁文件中省略 `axioms` 字段并以 `{propext, Classical.choice, Quot.sound}` 为许可上界，统一佩戴绿色 **`LEAN ✓`** 徽章；

2. **二维非周期单砖 `Hat`/`Spectre` 与 $\mathbb{C}^2$ 螺线管包壳文献（`文献结果`，超出上述冻结声明的部分未在本书形式化）**：连续统单砖族 `Tile(a, b)`、`Hat = Tile(1, √3)`（反射比 $1 : \varphi^4$）、平直 `Tile(1, 1)` 的周期克莱因瓶滑移条纹拼砖及严格手性圆弧边单砖 `Spectre`（含 `Mystic` 替换矩阵 $\mathbf{M} = \begin{pmatrix}7&6\\1&1\end{pmatrix}$）由 D. Smith、J. S. Myers、C. S. Kaplan 与 C. Goodman-Strauss 确立（*Combinatorial Theory* **4**(1), #6, 2024, arXiv:2303.10798；*Combinatorial Theory* **4**(2), #13, 2024, arXiv:2305.17743）；`Hat` 与 `Spectre` 的四维 $\mathbb{C}^2$ 提升控制点、`CASPr` 切割投影重投射、分支流形螺线管逆向极限包壳、纯点衍射谱与整切赫上同调群由 M. Baake、F. Gähler 与 L. Sadun（arXiv:2305.05639, 2023；*Israel J. Math.* **270**, 449–485, 2025）及 M. Baake、F. Gähler、J. Mazáč 与 L. Sadun（arXiv:2411.15503, 2024；参 M. Baake、F. Gähler、J. Mazáč & A. Mitchell, arXiv:2502.03268, 2025）建立；

3. **三维椅形拼砖、螺旋周期前驱与 2026 年强非周期单砖 `Chair44` 文献（`文献结果`）**：经典非周期拼砖与替换椅形模型集见 R. M. Robinson（*Invent. Math.* **12**, 177–209, 1971）、R. Ammann、B. Grünbaum & G. C. Shephard（*Discrete Comput. Geom.* **8**, 1–25, 1992）及 J.-Y. Lee、R. V. Moody & B. Solomyak（*Ann. Henri Poincaré* **3**, 1003–1018, 2002；*Discrete Comput. Geom.* **29**, 525–560, 2003）；容许螺旋周期堆叠的三维凸双棱柱见 P. Schmitt（1988）与 J. H. Conway & L. Danzer（1993；L. Danzer, 1995）；单连通欧氏空间不可定向闭超曲面嵌入禁律见 H. Samelson（*Proc. Amer. Math. Soc.* **22**, 300–301, 1969）；三维欧氏强非周期严格手性单砖 `Chair44`（$C_3 = [0, 2]^3 \setminus (1, 2]^3$ 上 $24$ 块方面板非对称浮雕将 $2{,}388$ 原始贴面筛至 $44$ 合法接触与 $30$ 实现接触、在相对于平移中心子椅的 $3^7 = 2{,}187$ 种外围同手性标架中唯一锁定 `7 + 1 = 8` `Superchair44`）由 I. Tsiokos（arXiv:2609.19214, 2026 年 9 月）给出构造与枚举证明，F. Flicker（arXiv:2609.23783, 2026 年 9 月）与 C. Goodman-Strauss（arXiv:2609.24779, 2026 年 9 月）给出独立核验与结构剖析，D. Kamenetsky（arXiv:2610.00916, 2026 年 10 月）证明已测对称四维锁标族在 $N = 4$ 处粗粒化闭合失败（无对称限制的四维锁标单砖仍开放）；

4. **精确整有理推导与数值账本（`手工推导` / `NUM`）**：`Tile(1, 1)` 在 $\kappa = \frac{1}{2}$ 处的等边归约、$\mathbb{E}^2 / \langle T_1, T_2\rangle \cong \mathcal{K}^2$ 覆盖群恒等式、S/Z 圆弧奇对称与 $2h$ 碰撞宽度、[@ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit] 中佩尔不变量 $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$ 的二阶矩阵证明、渐近比 $\frac{6}{\mu_+ - 7} = 3 + \sqrt{15}$ 与五阶账本及 $C_N$ 的 $2^N - 1$ 体积与面板计数均由初等精确算术核验；

5. **统一模型诠释与开放前沿边界（`MODEL` / `OPEN`）**：跨维拓扑挫败展开三元组 $\mathfrak{A}_\Omega$（[@def-ch30-spectre-chair44-klein-solenoid-duality]）及四维半单劈裂对照属跨领域 **`MODEL`**；高阶皮索/劳齐分形视界上的纠缠熵标度律（[@prob-ch39-p2e-fractal-horizon]）、连续统四维自旋-$2$ 爱因斯坦引力动力学涌现（[@prob-ch34-gravity-dynamics-and-coupling]）、黑洞视界量子信息幺正性（[@prob-appendix-d-time-horizon]）及全息虫洞与量子纠缠等价猜想 $\mathrm{ER}=\mathrm{EPR}$（[@conj-er-equals-epr]）均严格保持 **`OPEN`**。
:::

回望整整九节的第三十章壮阔航程——从[§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md)的极小圆弧体内割弦瞬子隧穿、阿秒时间双缝自干涉、以旋代差矢高微积分与有限精度斯托克斯正合，到[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)无折角原初极小圆弧时空体 $\mathcal{B}_\Omega$、无超越数有理路径积分与体积—时钟反比律、[§30.6](ch30-s06-information-generability-and-missing-arc-gaps.md)信息不可生成四禁戒与 $p = 5$ 素旋子铺满，再到[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)八分之一球信息原胞 $\mathcal{E}_{1/8}$、[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)双莫比乌斯太极克莱因瓶喉道回流，直至本节 `Spectre` 与 `Chair44` 的拓扑挫败非周期展开——“用极小圆弧体重塑微积分与时空几何”的宏伟蓝图已彻底闭合成环！

本节将自对偶腰、保手性投影与非周期层级的关系作为模型假设。下一章把几何圆弧原胞换成每个素数 $p\in\mathbb P$ 的不可约**素数极小圆弧体 $\Delta\mathcal T_p$**，继续探索赤道腰环与黎曼零点的关系。以下是两章的模型对应；黎曼临界线结论仍属 OPEN。

$$
\begin{aligned}
\text{第三十章（几何腔体与准晶展开）} &: \quad \mathcal{B}_\Omega \;\xrightarrow{\;\kappa \,=\, 1 - \kappa \,=\, \frac{1}{2}\;}\; \mathcal{K}_{\mathrm{Klein}} / \mathcal{K}_{\mathrm{sol}} \;\xrightarrow{\;\text{MODEL：拟议对应}\;}\; \mathrm{Spectre}_{2\mathrm{D}} \;\oplus\; \mathrm{Chair44}_{3\mathrm{D}}, \\
\text{第三十一章（素数圆弧与黎曼谱锁）} &: \quad \prod_{p \in \mathbb{P}}\Delta\mathcal{T}_p \;\xrightarrow{\;\xi(s) \,=\, \xi(1 - s)\;}\; \left\lVert\frac{\rho - 1}{\rho}\right\rVert = 1 \;\Longleftrightarrow\; \operatorname{Re}(\rho) \;=\; \frac{1}{2}.
\end{aligned}
$$

现在，让我们带着这枚无折角、无内外、自对偶的太极极小圆弧体印信，正式迈入[第三十一章](ch31-arc-calculus-and-riemann-hypothesis.md)（自[§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md)素数圆弧路径积分一路攀登至[§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)赤道自对偶拉锯谱守恒律）！启程之前，请先在下方完整三栏交互实验室中尽情探索 `Spectre`、`Chair44` 与太极克莱因螺线管的跨维交响：

::: {.viz src="spectre-chair44-taiji-klein-sandbox" height="620"}
**幽灵单砖 `Spectre`、三维强非周期单砖 `Chair44` 与太极克莱因螺线管非周期展开完整交互实验室（`spectre-chair44-taiji-klein-sandbox`）。** 完整三栏暗色实验室（`OMEGA//SPECTRE-KLEIN`）集成双视角认识论透镜切换、中央二维/三维几何舞台、底部接触错开面积、佩尔收敛残差与跨维体积连续对照小图条（`.strip`）、右栏实时参数控制与精确读数面板以及形式化依据框与理论抽屉，支持一键巡览全部五张递进实验卡并联动调节 S 圆弧高度 $\sigma \in [0, 1]$、`7 + 1 = 8` `Mystic` 超砖代换层数 $L \in \{0, 1, 2, 3\}$、`Chair44` 超椅组装进度 $\lambda \in [0, 1]$ 与同手性/镜像缺陷模式、克莱因螺线管喉环相位 $\theta \in [0^\circ, 720^\circ]$ 与扭转克莱因/不扭环面模式以及维数档位 $d \in \{2, 3, 4\}$（紫色渲染转过 $30^\circ$ 的同手性单砖、`Mystic` 双砖神秘核 $M$、`Chair44` 中心平移第八把椅与缺口线框、克莱因喉环与双覆叠提升螺旋及四维椅 $w = 1$ 七立方层，青色标示正相 `Spectre` 单砖、偶层复原超砖、外围七把 `Chair44`、$\mathcal{M}_+$ 半叶、偶次手性螺壳及四维椅 $w = 0$ 八立方层，品红色标示 Z 弧镜像砖、奇层翻转超砖、镜像缺陷失配椅、$\mathcal{M}_-$ 半叶及奇次手性螺壳，墨色绘制滑移反射轴 $g$、三轴手性角标与喉环行者 `n`，琥珀色严格专用于当前激活控件、时间轴与舞台交互手柄，红色严格专用于依据面板内的三枚 `OPEN` 开放问题徽章，蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 徽章分别锚定八条零公理定理与十二条通用冻结定理）。
:::
