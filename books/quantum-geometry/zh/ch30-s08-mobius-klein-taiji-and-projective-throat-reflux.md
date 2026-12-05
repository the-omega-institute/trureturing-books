# 30.8 五重欧氏投影脱魅、双莫比乌斯缝合太极克莱因瓶、喉道尺度回流与 720° 旋量闭环 {#sec-ch30-mobius-klein-taiji-and-projective-throat-reflux}

> *“但我们知道点、线、面、球、球外球实际上都是投影, 而太极球极小圆弧体我的感觉应该像莫比斯环莱茵瓶一样”*

在[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)将八分之一卦限信息原子 $\mathcal{E}_{1/8}$ 与分形自相似太极球熔铸入极小圆弧体 $\mathcal{B}_\Omega$ 之后，第三十章进一步追问支撑全章圆弧几何的内禀流形母体：**既然我们在低维观察屏上习惯把“孤立点、割裂直线、双侧平面、中空球壳、层层外包的俄罗斯套娃球外球”奉为几何原语，它们为何在本体上全都是残缺的低维投影？而真正免除外置容器、消除内外隔离墙的太极球极小圆弧体，为何在拓扑与旋量动力学上恰如双莫比乌斯带缝合而成的克莱因瓶（题记作“莫比斯环莱茵瓶”）？**

贯通[§38.3](ch39-s03-spinors-and-spacetime.md)的 $720^\circ$ 单侧旋量双覆叠、[§38.8](ch39-s16-red-chamber-awakening-and-heaven-human-unity.md)的风月宝鉴莫比乌斯虚实合拢、[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)的三维克利福德—霍普夫真太极流形与[§39.4](ch39-s27-self-contained-ternion-particle-and-no-exterior.md)的自包含三元数“至大无外”闭环，本节把这两半直觉放在一起。齐次射影三元数空间 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 给出有理射影数据，连续旋量回路则走在实射影旋转空间 $\mathbb{RP}^3$ 中。

为严守四层认识论契约，本节在书库锁文件选定的 `trureturing@dev` 版本中先行划定证据边界：将五重欧氏几何原语还原为 $\mathbb{T}_3(\mathbb{Q})$ 的低维投影阴影、将太极极小圆弧体诠释为沿 `1/2` 临界腰缝合的双莫比乌斯—克莱因无边界回流腔标定为 **`MODEL`（模型诠释）**（[@def-ch30-mobius-klein-taiji-and-throat-reflux-model]）；出版锁对六条 `OmegaMath` 冻结定理均显式记录 `axioms = []`（蓝色 **`LEAN ✓ · 无公理`** 徽章），这六条定理归入 [@thm-ch30-mobius-klein-omega-axiom-free-anchors]，十一条覆盖圆周双覆叠无全局截面与历史提升、双侧四元数符号判据、六拍与八拍旋量轨道、凯莱对径闭合、齐次正缩放、各向同性史瓦西喉道反演、球面简单圈双侧分离、霍普夫射线核及秩十射影四元数模型的冻结定理归入 [@thm-ch30-mobius-klein-double-cover-throat-anchors]（绿色 **`LEAN ✓`**）；反号齐次等价、欧拉示性数可加归零、劳森曲面的径向嵌入、实验瓶形的第四坐标嵌入判据、定轴旋量路径的端点、克莱因喉道的反定向整等距变换 $\mathcal{J}$ 由手工推导给出。五档回流基准见 [@ex-ch30-mobius-720-spinor-and-klein-throat-reflux-audit]，实验交线与近碰读数属 **`NUM`**；莫比乌斯带、克莱因瓶、若尔当—布劳威尔—萨梅尔森分离定向定理、毛球定理、劳森 $\tau_{2,1}$ 曲面及中子 $4\pi$ 旋量干涉归入 [@rem-ch30-mobius-klein-lawson-jordan-brouwer-literature]（**`文献结果` / `OPEN`**），而四维连续自旋-$2$ 引力涌现、视界幺正性与全息虫洞纠缠对偶保持 **`OPEN`**（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]、[@conj-er-equals-epr]）。

---

## 30.8.1 五重欧氏几何幻影脱魅：为何点、线、面、中空球与“球外之球”皆是低维投影 {#sec-ch30-8-1}

我们先列出书库锁文件选定的 `trureturing@dev` 版本中锚定单纯上边缘幂零律、有限闭合链归零、无选择公理单纯二上链正合、`1/2` 腰部二阶有理射流与正交三元组余量的六条冻结定理。出版锁对每条定理均记录 `axioms = []`，对应蓝色 **`LEAN ✓ · 无公理`** 徽章。

::: {.theorem #thm-ch30-mobius-klein-omega-axiom-free-anchors title="零公理单纯上边缘两阶幂零、有限闭环归零、无选择公理二上链正合、自对偶腰部二阶有理射流与正交三射线余量定理组" lean="D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter"}
以下六项 `OmegaMath` 结果分为三组。

1. **单纯上边缘两阶幂零、闭合顶点链归零与显式基点二上链正合充要判据**（[`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：对任意顶点类型 $V$ 与满足群律 `laws : G.Laws` 的加法交换群 `G : AddCommGroup A`，任意零上链 $f : C^0(V, A)$ 与一上链 $e : C^1(V, A)$ 逐点满足 $d_1(G, d_0(G, f))(x, y, z) = G.\mathrm{zero}$ 与 $d_2(G, d_1(G, e))(x, y, z, w) = G.\mathrm{zero}$；任意基点 $\mathrm{base} \in V$ 上的闭合有限链 `chain : VertexChain V base base` 满足 `chain.sum G (d0 G f) = G.zero`；且显式给定基点 `base : V` 时，任意二上链 $F : C^2(V, A)$ 恒满足 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$；

2. **自对偶腰部二阶有理保真射流**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）：在 `Omega.Jet2.Equivalent` 下，自对偶点 $x_0 = 1$（`IntRatio.one`）处的二阶保真射流精确满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；

3. **正交半步三射线四分之一格拉姆体积余量**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：在 `Omega.IntRatio.Equivalent` 下，基准整四元数 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$。
:::

::: proof
第 1 款在交换群结合交换律下直接消去交错上边缘项得 $d_1 d_0 = 0$ 与 $d_2 d_1 = 0$，对有限顶点链结构归纳消去内部中继站点并令首尾同取 $\mathrm{base}$ 得闭环零和，再以显式基点锥同伦 $e(x, y) := F(\mathrm{base}, x, y)$ 配合恒等式 $d_1 H_2 + H_3 d_2 = \mathrm{id}$ 无选择公理地导出充要正合。第 2、3 款在 `Jet2` 与 `IntRatio` 整数交叉相乘等价关系下经有限算术直接归约。完整证明由 Lean 内核检查。
:::

为什么题记前半句断言“点、线、面、球、球外球实际上都是投影”？齐次射影三元数空间 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3 = (\mathbb{Q}^4 \setminus \{\mathbf{0}\}) / \mathbb{Q}^\times$ 给出有理数据。每条有理射线都可选用整数代表元。下面的连续空间比较用到 $\mathbb{R}^3$ 与 $\mathbb{RP}^3$（`手工推导` + `LEAN ✓` + `文献结果`）。在 `ProjTernion` 上，正整数齐次缩放 $(p(k+1), q(k+1))$ 保持射影重叠不变由 [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)（`LEAN ✓`）锚定，而乘以反号因子 $\lambda = -1$ 的**对跖射线同一律**在四元整坐标上因二次型偶性直接成立（`手工推导`，在实单位四元数商空间 `ProjectiveQuaternion` 上对应 [`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten) 与 [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)，`LEAN ✓`）：

$$
\begin{aligned}
[w : x : y : z] &\;\equiv\; [-w : -x : -y : -z] \;\in\; \mathbb{QP}^3, \qquad \kappa(-p, -q) \;=\; \frac{\langle -p, -q\rangle^2}{\lVert -p\rVert^2\,\lVert -q\rVert^2} \;\equiv\; \kappa(p, q), \\
\mathbb{R}^3 \setminus S^2 &\;=\; U_{\mathrm{in}} \sqcup U_{\mathrm{out}} \;\;(\text{双侧割裂}), \qquad\quad\; \mathbb{RP}^3 \setminus \mathbb{RP}^2 \;\cong\; B^3 \;\;(\text{单侧连通}).
\end{aligned}
$$

在平直 $\mathbb{R}^3$ 与有限球面旋转图（[`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides) `LEAN ✓` 及若尔当—布劳威尔分离定理，`文献结果`）中，闭嵌入球面必把空间割裂为互不相通的内外两半；反观紧致无边界实射影流形 $\mathbb{RP}^3$（$\partial\mathbb{RP}^3 = \emptyset$），嵌入其中的射影平面 $\mathbb{RP}^2 \subset \mathbb{RP}^3$ 法线丛非平凡，挖去整张 $\mathbb{RP}^2$ 后的余集 $\mathbb{RP}^3 \setminus \mathbb{RP}^2 \cong B^3$ **依然连通**！正是以下三重低维投影操作，在欧氏银幕上制造了五种经典几何幻影（`MODEL`）：

1. **顺纤维轴向正投（造出 `0D` 点与中空 $S^2$ 球壳）**：视线正对霍普夫圆纤维 $S^1 \hookrightarrow S^3 \to S^2$（[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)）纵向压缩，把整根旋转相位圆拍扁成无内部结构的 `0D` 孤立点，并把紧致实心三维流形削薄成 $\chi(S^2) = 2$ 的中空双侧球皮；

2. **实射影直线的仿射图与实射影平面的局部图（对应 `1D` 割线与 `2D` 双侧面）**。去掉实射影圆 $\mathbb{RP}^1 \cong S^1$ 的无穷远点 $[1:0]$，余下的点 $[p:q]$ 由实坐标 $p/q$ 参数化。有理子集 $\mathbb{QP}^1$ 是可数的，在同一张图中仅取有理坐标。凯莱公式把无穷远点送到对径点，见 [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)。$\mathbb{RP}^2$ 的局部欧氏图则遮蔽了使其单侧的对跖粘连。

3. **外在径向范数冗余与尺度截影（造出套娃式“球外之球”）**：把 $\mathbb{R}^4$ 草稿纸上的等比球壳 $\lVert q\rVert = R_n$及跨 `1/2` 喉道的尺度对 $[1:k] \leftrightarrow [k:1]$ 误认作层层外包的俄罗斯套娃容器（注意：[第 21 章](ch21-diagonalization-and-escape.md)的观测拓扑严格加细并非外挂空间大盒子，而是在**同一座**无外射影流形内部按需加密有理分辨率格网，`MODEL`）。按实射影商的定义，两个非零代表元属于同一射影类，当且仅当它们位于同一条过原点的直线上。每条这样的直线与任一正半径球壳恰交于一对对跖点，因此每个球壳上的投影都满射到 $\mathbb{RP}^3$，纤维恰为对跖点对。对 $p,q,k\in\mathrm{Omega.Nat}$，将 $p,q$ 同时乘以 $k+1$，重叠值在 `Omega.Ratio.Equivalent` 下不变（[`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)）。

| 欧氏银幕上的表观对象 | 对应的射影或几何对象 | 投影遮蔽的维度与酿成的认知错觉 |
| --- | --- | --- |
| **`0D` 孤立几何点** | 整根霍普夫相位圆纤维 $S^1 \hookrightarrow S^3 \to S^2$（[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)） | 视线顺纤维轴向正投，抹去内部旋转相位与旋量 $\pm 1$ 叶号 |
| **`1D` 无限割线** | 实射影圆 $\mathbb{RP}^1 \cong S^1$ 及其有理子集 $\mathbb{QP}^1$ | 去掉 $[1:0]$ 后，坐标 $p/q$ 在实图中遍历 $\mathbb{R}$，在有理子集中遍历 $\mathbb{Q}$ |
| **`2D` 正反双侧平面片** | 单侧不可定向射影截面 $\mathbb{RP}^2 \subset \mathbb{RP}^3$（余集 $\mathbb{RP}^3 \setminus \mathbb{RP}^2 \cong B^3$ 连通） | 局部欧氏图卡遮蔽对跖粘连，把同一单侧面误判为隔绝的正反两面 |
| **中空双侧球壳 $S^2$** | 霍普夫底空间商投影 $\pi_{\mathrm{Hopf}} : S^3 \to S^2$（$\chi(S^2) = 2$，[`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides)） | 丢弃 $S^1$ 纤维扭转，凭若尔当—布劳威尔分离凭空捏造空腔与外部虚空 |
| **套娃式“球外之球”** | 外在 $\mathbb{R}^4$ 径向冗余壳 $\lVert q\rVert = R_n$ 与跨 `1/2` 腰的尺度对 $[1:k] \leftrightarrow [k:1]$ | 每个正半径球壳都投影到整个 $\mathbb{RP}^3$，纤维恰为对跖点对。跨球壳的代表元属于同一射影类，当且仅当它们位于同一条过原点的直线上。自然数输入同时乘以正自然数时重叠不变（[`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)）。尺度对由同一模型腔体内的克莱因喉道回流交换。 |

下面在第一张预设实验卡中亲手剥离这五层欧氏投影幕布：

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="five-euclidean-projections-unmasked" height="540"}
**五重欧氏投影脱魅与齐次射影三元数母体对照实验卡（`five-euclidean-projections-unmasked`）。** 舞台中央透明球内悬浮表示射影等价类 `[w:x:y:z] ≡ [-w:-x:-y:-z]` 的紫色斯坦纳罗马射影曲面 $(yz, xz, xy)$（青色点 $p$ 与品红色对跖点 $-p$ 落向同一墨色像点 $f(p) = f(-p)$），四周环列五块墨色欧氏影子屏（`0D` 孤点、`1D` 断线、`2D` 两面片、`S²` 内／外球壳与饰有四道紫色同心环的 `S² ⊂ S²` 套娃屏）；沿底部导览栏与播放时间轴逐屏切换，核验 $\kappa(q, -q) \equiv 1$ 始终不变（蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 锚定 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf) 及 [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)）。
:::

---

## 30.8.2 阳莫比乌斯带 $\oplus$ 阴莫比乌斯带 $\equiv$ 无边界太极克莱因瓶（$\chi = 0$）与四维零自交抬升 {#sec-ch30-8-2}

我们列出书库锁文件选定的 `trureturing@dev` 版本中支撑双覆叠换叶、四元数双侧自同构、六拍与八拍旋量闭环、对径闭合、正整数齐次缩放、史瓦西喉道等距反演、球面简单圈双侧分离及秩十射影四元数商模型的十一条通用冻结定理（佩绿色 **`LEAN ✓`** 徽章）：

::: {.theorem #thm-ch30-mobius-klein-double-cover-throat-anchors title="圆周双覆叠无截面与历史提升、双侧四元数换号与霍普夫核及秩十射影模型、六拍与八拍旋量闭环、凯莱对径与齐次缩放及史瓦西喉道反演与球面圈双侧分离定理组" lean="D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten"}
在冻结库的概念拓扑、四元数与射影比较模型、二次代数扩张、洛伦兹引力及平面图旋转系统模块中，以下五组十一项定理严格成立：

1. **圆周双覆叠无连续全局截面与唯一历史提升及 $360^\circ$ 对跖换叶**（[`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)）：在单位圆 `Circle` 的平方映射 $\operatorname{square}(z) = z^2$ 下，不存在连续映射 $s : \mathrm{Circle} \to \mathrm{Circle}$ 满足 $\forall z,\; (s(z))^2 = z$；对任意连续底路径 $\gamma : [0, 1] \to \mathrm{Circle}$ 与满足 $w_0^2 = \gamma(0)$ 的初值 $w_0$，存在唯一连续提升 $\tilde{\gamma}$ 满足 $\tilde{\gamma}(0) = w_0$ 与 $(\tilde{\gamma}(t))^2 = \gamma(t)$，且整圈闭回路 $\operatorname{fullTurn}(t) = \operatorname{Circle.exp}(2\pi t)$ 自 $w_0 = 1$ 的唯一提升必终结于对跖负叶 $\tilde{\gamma}(1) = -1$；

2. **双侧单位四元数换号判据、霍普夫射线核与特征秩十射影四元数模型**（[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)、[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)、[`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)）：对任意 $p, q, p', q' \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$，$(\forall x \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}],\; p x q = p' x q') \iff (p' = p \land q' = q) \lor (p' = -p \land q' = -q)$；记 $\operatorname{rayKernel}(x, y) := (2\kappa(x, y) - 1)^2 + (2\kappa(x, y\mathbf{i}) - 1)^2$ 与 $\operatorname{hopf}(x) := x\mathbf{i}\bar{x}$，任意 $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 满足 $\operatorname{rayKernel}(x, y) = \frac{1}{2}(1 + \langle\operatorname{hopf}(x), \operatorname{hopf}(y)\rangle_{\mathbb{R}})$；商载体 `ProjectiveQuaternion` 上的 `projectiveModel` 非交换、链连通、触零且读数完备，对一切 $r \in \mathbb{N}$ 满足 $\operatorname{HasFeatureRank}(r) \iff 10 \le r$，且对每点 $p$ 存在 $a \neq b$ 使 $\kappa(p, a) = \kappa(p, b) = 0$；

3. **体对角 $120^\circ$ 六拍有号旋量轨道与 `QSqrt2` 直角 $90^\circ$ 旋量八拍闭合**（[`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit)、[`sqrt_two_spinor`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor)）：`PythSpinor.SixBeatOrbit` 对 $g_{120} = (1,1,1,1;\,2)$ 与单位元 $e = (1,0,0,0;\,1)$ 成立（六拍有号幂依次等价于 $(1,1,1,1;\,2)$、$(-1,1,1,1;\,2)$、$(-1,0,0,0;\,1)$、$(-1,-1,-1,-1;\,2)$、$(1,-1,-1,-1;\,2)$、$(1,0,0,0;\,1)$，且在 `IntRatio.Equivalent` 下 $\kappa_{\mathrm{spin}}(e, g_{120}^3) \approx 0$、$\kappa_{\mathrm{spin}}(e, g_{120}^6) \approx 1$）；在二次扩张 `QSqrt2` 中，直角旋量 $u_{90}$ 满足标量模方 $\operatorname{normSq}(u_{90}) \equiv 1$ 与八次幂 $u_{90}^{4+4} \equiv 1$；

4. **凯莱对径视界无奇点闭合与自然数正倍数齐次重叠不变律**（[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)、[`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)）：对一切非零整数 $p \neq 0$，在 `IntRatio.Equivalent` 下有 $\kappa(p, 0) \approx 0$、$\operatorname{spread}(p, 0) \approx 1$、$\operatorname{cayleyX}(p, 0) \approx -1$ 与 $\operatorname{cayleyY}(p, 0) \approx 0$；对任意 $p, q, k \in \mathrm{Omega.Nat}$（缩放因子 $k + 1$），在 `Omega.Ratio.Equivalent` 下恒有 $\kappa(p(k+1), q(k+1)) \approx \kappa(p, q)$；

5. **各向同性史瓦西喉道反演等距与球面旋转系统简单圈双侧分离定理**（[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)、[`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides)）：对任意 $M > 0$ 与 $r > 0$，记 $\psi_M(r) = 1 + \frac{M}{2r}$、$R_{\mathrm{areal}}(M, r) = r\psi_M(r)^2$ 与反演 $I_M(r) = \frac{M^2}{4r}$，恒有 $R_{\mathrm{areal}}(M, I_M(r)) = R_{\mathrm{areal}}(M, r)$、$\psi_M(I_M(r))^4 (I_M'(r))^2 = \psi_M(r)^4$、$I_M(I_M(r)) = r$、$(I_M(r) < \frac{M}{2} \iff \frac{M}{2} < r)$、$(r < \frac{M}{2} \iff \frac{M}{2} < I_M(r))$、$2M \le R_{\mathrm{areal}}(M, r)$ 且 $(R_{\mathrm{areal}}(M, r) = 2M \iff r = \frac{M}{2})$；在满足 $|V| - |E| + |F| = 2$ 且有向边非空的有限连通简单图旋转系统上，每条简单圈 $p$ 均存在 $\mathbb{Z}_2$ 面二着色 $x : F \to \mathbb{Z}_2$（两色面集均非空且边界恰为 $\mathbf{1}_{E(p)}$）将圈外顶点划分为互不相邻的两侧 $I \sqcup J = V \setminus C(p)$，每侧区域欧拉式恒等于 $1$，且圈外导出子图 $G[V \setminus C(p)]$ 存在完美匹配时 $|I|, |J|$ 均为偶数。
:::

::: proof
第 1 款构造实轴商映射 $r(t) = s(\operatorname{Circle.exp}(t))/\operatorname{Circle.exp}(t/2) \in \{\pm 1\}$ 由实线连通性导出 $r(2\pi) = -r(0)$ 矛盾，并以半角路径 $\operatorname{Circle.exp}(\pi t)$ 唯一锁定整圈提升终点 $-1$。第 2 款由四元数中心 $Z(\mathrm{Sp}(1)) = \{\pm 1\}$、共轭映射 $\operatorname{hopf}(x) = x\mathbf{i}x^*$ 实内积与四维对称二阶无迹加迹空间维数 $\binom{4+1}{2} = 10$ 直接证出。

第 3、4 款在 `PythSpinor`、`QSqrt2`、`IntRatio` 与 `Omega.Ratio` 上经有限整数算术与交叉相乘归约核验。第 5 款代入 $I_M'(r) = -\frac{M^2}{4r^2}$ 与配方法 $(\sqrt{r} - \frac{M}{2\sqrt{r}})^2 \ge 0$ 证得喉道反演等距，并由球面面—圈正合原像与两侧连通子图圈秩等式导出双侧顶点分离及偶基数性质。完整证明由 Lean 内核检查。
:::

据此，我们将题记后半句“太极球极小圆弧体应该像莫比乌斯环与克莱因瓶一样”提炼为精确的三层拓扑—代数模型：

::: {.definition #def-ch30-mobius-klein-taiji-and-throat-reflux-model title="双莫比乌斯缝合太极克莱因瓶、喉道尺度回流与对跖旋量闭环模型（MODEL）"}
**太极克莱因—喉道回流模型** $\mathfrak{K}_\Omega$（标为 **`MODEL`**）用齐次射影三元数空间 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 描述有理射线，并借用实旋转空间的双覆盖 $S^3 \to \mathbb{RP}^3$ 作旋量对照。模型包含三条结构规则。

1. **五重欧氏投影还原律**。模型把孤立点、双侧平面、中空 $S^2$ 球壳与外在嵌套球壳分别解释为隐去霍普夫 $S^1$ 纤维、$\mathbb{RP}^2$ 的对跖粘连、纤维扭转及齐次尺度回流后的投影。开口切线对应 $\mathbb{RP}^1$ 去掉 $[1:0]$ 后的实仿射图，$\mathbb{QP}^1$ 只取其中的有理坐标。

2. **阴阳双莫比乌斯沿 `1/2` 太极 S 临界腰缝合成克莱因瓶**：阳半叶莫比乌斯带 $\mathcal{M}_+$ 与阴半叶莫比乌斯带 $\mathcal{M}_-$ 各自以鱼眼核心圆 $C_\pm \cong S^1$ 为法向反号灵魂圈，沿共享的唯一边界圆——`1/2` 太极 S 临界腰线 $\partial\mathcal{M}_+ \cong S^1 \cong \partial\mathcal{M}_-$——无缝对粘为紧致无边界、零欧拉示性数的太极克莱因瓶：

   $$
   \mathcal{K}_{\mathrm{Klein}} \;\cong\; \mathcal{M}_+ \;\sqcup_{S^1}\; \mathcal{M}_-, \qquad \partial\mathcal{K}_{\mathrm{Klein}} \;=\; \emptyset, \qquad \chi\bigl(\mathcal{K}_{\mathrm{Klein}}\bigr) \;=\; 0;
   $$

3. **反定向整克莱因喉道回流与 $720^\circ$ 对跖旋量闭环**：反定向整等距变换 $\mathcal{J}\in\mathrm{O}(4,\mathbb{Z})\setminus\mathrm{SO}(4,\mathbb{Z})$ 由 $q\mapsto\overline{q}\mathbf{i}$ 给出。它在子午平面 $y=z=0$ 上是反射，在实验采用的正尺度部分固定 `1/2` 腰点 $[1:1:0:0]$，并以相同的腰点保真度互换射线 $[1:k:0:0]$（$x/w=k$）与 $[k:1:0:0]$（$x/w=1/k$），其中 $k\in\mathbb{Z}_{\ge1}$。模型以 $w=0$ 处的对跖同一画出穿喉意象，并把它与下文所选定轴旋转路径的 $360^\circ$ 换号和 $720^\circ$ 复原相对照。两条尺度射线对腰点的保真度为

   $$
   \mathcal{J}(w, x, y, z) \;=\; (x, w, -z, y), \qquad \kappa\bigl([1:k:0:0], [1:1:0:0]\bigr) \;=\; \kappa\bigl([k:1:0:0], [1:1:0:0]\bigr) \;=\; \frac{(1+k)^2}{2(1+k^2)},
   $$

   模型把这两种读法并置在同一座紧致太极圆弧腔中。
:::

现在逐层解剖为什么两半太极鱼一旦放回射影拓扑中，就天衣无缝地缝合成一只**无内外之分的太极克莱因瓶**（`文献结果` + `手工推导` + `MODEL`）：

1. **挖孔射影面即莫比乌斯带，阴阳双带沿 `1/2` 腰缝合消去全部边界**：在经典曲面拓扑中，实射影平面 $\mathbb{RP}^2$ 挖去一粒极点开圆盘 $\operatorname{int}(D^2)$ 后同胚于紧致**莫比乌斯带** $\mathcal{M}$，而将阳莫比乌斯带 $\mathcal{M}_+$ 与阴莫比乌斯带 $\mathcal{M}_-$ 沿各自唯一的边界圆 $S^1$（恰对应[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)的 `1/2` 太极 S 临界分界环）同胚粘合，便直接生成连通和形式的紧致无边**克莱因瓶**：

   $$
   \mathbb{RP}^2 \setminus \operatorname{int}(D^2) \;\cong\; \mathcal{M}, \qquad \mathcal{K}_{\mathrm{Klein}} \;\cong\; \mathcal{M}_+ \;\sqcup_{S^1}\; \mathcal{M}_- \;\cong\; \mathbb{RP}^2 \,\#\, \mathbb{RP}^2, \qquad \partial\mathcal{K}_{\mathrm{Klein}} \;=\; \emptyset.
   $$

   在每一半带 $\mathcal{M}_\pm$ 内部，鱼眼核心环 $C_\pm \cong S^1$ 正是莫比乌斯带的中心**灵魂圆（soul circle）**：横向法矢沿 $C_\pm$ 走一圈（$360^\circ$）即反转符号 $+1 \mapsto -1$（同构于 [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section) 与 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) 的双覆叠换叶），而它的单根边界圆 $\partial\mathcal{M}_\pm \cong S^1$ 绕灵魂圆整整缠绕**两周**（$720^\circ$）才首尾闭合；当 $\mathcal{M}_+$ 与 $\mathcal{M}_-$ 沿公共 `1/2` 腰圆 $S^1$ 作内蕴边界粘合时，两侧边界的半邻域合成完整邻域，每条公共边界在模二边界计数中出现两次，故 $\partial\mathcal{K}_{\mathrm{Klein}}=\emptyset$。

2. **零欧拉示性数 $\chi = 0$ 彻底逃离中空球面 $\chi(S^2) = 2$ 的毛球死结**：因 $\mathcal{M}_+$、$\mathcal{M}_-$ 各自形变收缩至灵魂圆 $S^1$，故 $\chi(\mathcal{M}_+) = \chi(\mathcal{M}_-) = \chi(S^1) = 0$，由欧拉示性数粘合可加性一步算得（`手工推导` + `文献结果`）：

   $$
   \chi\bigl(\mathcal{K}_{\mathrm{Klein}}\bigr) \;=\; \chi(\mathcal{M}_+) + \chi(\mathcal{M}_-) - \chi(S^1) \;=\; 0 + 0 - 0 \;=\; \mathbf{0} \;=\; \chi(\mathbb{RP}^3) \;=\; \chi(S^3) \;\neq\; \chi(S^2) = 2.
   $$

   中空二维球面 $S^2$ 受困于 $\chi(S^2) = 2$（离散对应 [`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides) 的 $|V| - |E| + |F| = 2$），不仅每条简单圈必将球面割裂为内外两半，庞加莱—布劳威尔毛球定理更宣判 $S^2$ 上任何连续切流必在奇点停摆归零；反观 $\chi(\mathcal{K}_{\mathrm{Klein}}) = 0$ 的克莱因瓶（尽管因不可定向 $w_1 \neq 0$ 而不具全局二维平行标架）却天然承载**处处非零的无奇点连续切向循环流**，与全局可平行化的紧致三维母体 $S^3$ 和 $\mathbb{RP}^3$ 同气连枝！

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="twin-mobius-sewing-taiji-klein-bottle" height="540"}
**阳莫比乌斯带 $\mathcal{M}_+$ 与阴莫比乌斯带 $\mathcal{M}_-$ 沿 `1/2` 太极腰缝合成无边界克莱因瓶实验卡（`twin-mobius-sewing-taiji-klein-bottle`）。** 青色右旋阳莫比乌斯带 $\mathcal{M}_+$ 与品红色左旋阴莫比乌斯带 $\mathcal{M}_-$ 沿共享的紫色 `1/2` 边界圆 $S^1$ 拉链合拢为青—品红双半缝合的无边界克莱因瓶 $\mathcal{K}_{\mathrm{Klein}}$（$\partial\mathcal{K} = \emptyset,\; \chi = 0$），瓶面铺有墨色处处非零的循环切流箭头，墨色行者携法向 `n`（对照虚线初态 `n₀`）走满一圈 $360^\circ$ 法向反号、两圈 $720^\circ$ 方才复原（绿色 `LEAN ✓` 锚定 [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section) 与 [`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides)）。
:::

初学者看到三维模型里的克莱因瓶瓶颈“撞穿瓶肚自交”，常误以为克莱因瓶天生有道裂口。由亚历山大对偶与萨梅尔森定向定理（Alexander 1924；Samelson 1969，`文献结果`），任何无自交嵌入单连通空间 $\mathbb{R}^3$ 或 $S^3$ 的闭超曲面必可定向并分割内外——因此**三维瓶颈自交百分之百是强塞进 $\mathbb{R}^3$ 时压出来的低维投影假象**！事实上，在单连通三维球面 $S^3 \subset \mathbb{C}^2$ 上，劳森（Lawson 1970，`文献结果`）构造了平均曲率处处为零（$H \equiv 0$）的著名**浸入极小克莱因瓶** $\tau_{2,1}$，只需沿四维径向施加一丝偶余弦呼吸抬升 $\Phi_\varepsilon$（$0 < \varepsilon < 1$），便在 $\mathbb{R}^4$ 中彻底消除全部自交（`手工推导`）：

$$
\begin{aligned}
\tau_{2,1}(x, y) &\;=\; \bigl(\cos y\cos 2x,\, \cos y\sin 2x,\, \sin y\cos x,\, \sin y\sin x\bigr) \;\in\; S^3, \\
\Phi_\varepsilon(x, y) &\;:=\; (1 + \varepsilon\cos y)\,\tau_{2,1}(x, y) \;\in\; \mathbb{R}^4 \qquad (0 < \varepsilon < 1), \\
T_1(x, y) &\;=\; (x + \pi, -y), \qquad T_2(x, y) \;=\; (x, y + 2\pi), \qquad T_1 T_2 T_1^{-1} \;=\; T_2^{-1}.
\end{aligned}
$$

直接核验覆盖群生成元 $T_1, T_2$：因 $\cos(-y) = \cos y$ 且 $\sin(-y)e^{i(x+\pi)} = \sin y\,e^{ix}$，$\tau_{2,1}$ 与 $\Phi_\varepsilon$ 均光滑降落到克莱因瓶商流形 $\mathcal{K}_{\mathrm{Klein}} = \mathbb{R}^2 / \langle T_1, T_2\rangle$ 上。在 $\varepsilon = 0$ 的单连通 $S^3$ 壳层上，参数圆 $y = 0$ 与 $y = \pi$ 映到同一条大圆 $\{z_2 = 0\}$，相应的两片曲面沿这条圆横截相交。对于任意 $0 < \varepsilon < 1$，四维欧氏范数 $\lVert\Phi_\varepsilon(x, y)\rVert_{\mathbb{R}^4} = 1 + \varepsilon\cos y$ 立刻将 $y = 0$（外环半径 $1 + \varepsilon$）与 $y = \pi$（内环半径 $1 - \varepsilon$）在第四维彻底分开，令整张 $\mathcal{K}_{\mathrm{Klein}}$ 在 $\mathbb{R}^4$ 中实现**零自交光滑嵌入**！

劳森的圆球模型 $\tau_{2,1}=(e^{2ix}\cos y,e^{ix}\sin y)$ 在 $\sin y\ne0$ 时可用扭转生成元令两原像的正弦相同，再由第二复坐标恢复 $x$、第一复坐标恢复 $\cos y$，因此商流形中的原像唯一。它的全部双点是大圆 $z_2=0$，两支原像为 $(x,0)$ 与 $(x+\pi/2,\pi)$，沿 $y$ 的切向分别为 $(0,e^{ix})$ 与 $(0,-ie^{ix})$。其径向抬升利用两支的不同范数。

**实验瓶形的交线与第四坐标（手工推导与精确区间证书）。** 实验里的瓶颈穿过瓶壁。哪些点重合，抬升时又要用怎样的高度才能把它们分开？取实验脚本中 `bottle` 函数给出的实值映射 $B(u,v)$。[瓶形模型源码](https://github.com/the-omega-institute/trureturing-books/blob/7e8bceeeb63f274f19bf1dc296cacff149c9dc30/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

克莱因瓶商流形的参数满足 $(u+\pi,v)\sim(u,\pi-v)$，$v$ 按 $2\pi$ 取模。记 $a=\sin u$、$c=\cos u$、$f=a^3(1-16c^4)$、$q=3+5ac$，展开得

$$
\begin{aligned}
B(u,v)&=(P+Rh\cos v,\ R\sin v),&
P&=(4a^5c(1+2c^2),4a^2),\\
h&=(-c,-f/2),&
R&=2q/15,\qquad w=\sin 2u=2ac .
\end{aligned}
$$

跨接缝时 $P,R,w$ 不变，$h$ 反号，因此瓶形公式与第四坐标都光滑降到商流形上。每个固定 $u$ 的截面都是嵌入椭圆，因为 $R\ge 1/15$ 且 $h\ne0$。

在实验的 $0\le u<\pi$ 坐标中核验正则性。令 $g=(2c,f),\ N=(-f,2c),\ \zeta=c^2,\ \mu=|g|^2=4\zeta+(1-\zeta)^3(1-16\zeta^2)^2$。直接求导有 $P_u=4aN$、$g_u\cdot N=2a^2j(\zeta)$，其中 $j(\zeta)=1+2\zeta+48\zeta^2-96\zeta^3$。在 $0<u<\pi$，

$$
(B_u)_{xy}\cdot N=4a\mu-\tfrac{2q}{15}a^2j(\zeta)\cos v>0.
$$

这里 $30\mu>qa|j|$ 可用四段估计核验。$\zeta\le1/16$ 时 $\mu\ge(15/16)^5,\ |j|\le21/16$。在 $[1/16,1/4]$ 与 $[1/4,1/2]$ 上，差 $30\mu-qa|j|$ 分别以下列凹二次式为下界，端点均为正：

$$
109\zeta-264\zeta^2-\tfrac{11}2,\qquad109\zeta-132\zeta^2-\tfrac{11}2.
$$

最后 $\zeta\ge1/2$ 时 $|j|\le48\zeta^2$，而 $\zeta\sqrt{1-\zeta}\le2/(3\sqrt3)<5/11$，仍得所需严格不等式。$B_v$ 非零且其水平分量垂直于 $N$，故两列导数独立。在 $u=0$ 的接缝，$B_u,B_v$ 的第一、三坐标构成的行列式为 $-4/15$，扭转恒等式也保证 $u=\pi$ 的秩为二。因此 $B$ 在整个商流形上都是浸入。

**找全交点。** 在有符号坐标 $u=2\arctan t$、$-1\le t\le1$ 中，$a=2t/(1+t^2)$、$c=(1-t^2)/(1+t^2)$。下标 $1,2$ 表示 $t_1<t_2$ 的两个截面。若它们相交，$q_i=R_i\cos v_i$ 满足 $h_1 q_1-h_2 q_2=K=P_2-P_1$ 和 $R_1^2-q_1^2=R_2^2-q_2^2$。记 $D=\det(h_1,h_2)$、$N_1=\det(K,h_2)$、$N_2=\det(K,h_1)$，重合的必要条件为

$$
|K_j|\le |R_1h_{1,j}|+|R_2h_{2,j}|,\qquad
|N_i|\le R_i|D|,\qquad
(R_1^2-R_2^2)D^2-N_1^2+N_2^2=0 .
$$

这些条件也适用于 $D=0$。两截面接近时，投影到垂直于 $h(t_1)$ 的水平法向 $n$。若在两截面之间 $n\cdot P'$ 符号固定，且 $|n\cdot P'|>|n\cdot(Rh)'|$，则对每个固定的 $v_2$，第二截面的投影从第一截面共有的投影值出发，严格单调地离开它。跨接缝时先用 $(t,v)\sim(-1/t,\pi-v)$ 移到延拓坐标中，再作同一检验。$t=0$ 附近改用 $xz$ 投影椭圆，其水平半轴为 $A=Rc>0$。对固定点 $(x,z)$，令 $G(t)=((x-P_x)/A)^2+(z/R)^2$。在 $G=1$ 处，记 $C=(x-P_x)/A$，则

$$
G'=-2\big[(P_x'/A)C+(A'/A)C^2+(R'/R)(1-C^2)\big].
$$

若 $\min(A'/A,R'/R)>|P_x'/A|$，则经过水平 $G=1$ 时总是严格下降，因而最多经过一次。证书以 $2^{-52}$ 为单位向外舍入，将 $[-1,1]^2$ 二分为闭盒。参数顺序、接缝识别或上述分离判据能够排除不同原像重合时，便舍弃该盒。$1828$ 个终止盒中只保留两个，均在矩形

$$
m\in M=[-5/16,-9/32],\qquad p\in T=[7/32,9/32]
$$

内，其中 $m$ 是瓶颈截面的参数，$p$ 是瓶壁截面的参数。可将证书文件保存为 `klein-bottle-crossing-gap.py`，用 Python 3.7 或更新版本运行 `python3 klein-bottle-crossing-gap.py` 复算区间覆盖与以下界限。[固定版本的精确区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/klein-bottle-crossing-gap.py)

**匹配两叶。** 证书在 $M\times T$ 上验证整条瓶颈椭圆位于 $x<0$，瓶壁截面中心位于 $x>0$，且 $h_x(p)<0$，所以瓶壁截面角的余弦必须为正。证书还验证 $R(p)^2>R(m)^2$。取有符号的瓶颈角 $v_-$，令 $k=\cos v_-$，匹配原始 $z$ 坐标后，$(m,p)$ 满足两个水平坐标方程

$$
\begin{aligned}
Q&=\sqrt{R(p)^2-R(m)^2(1-k^2)},\\
F(m,p;k)&=P(p)+h(p)Q-P(m)-R(m)h(m)k=0 .
\end{aligned}
$$

反过来，每一组这样的根对余弦为 $k$ 的每个瓶颈角都给出一个重合点。瓶壁角 $v_+$ 由 $\cos v_+=Q/R(p)>0$ 和 $\sin v_+=R(m)\sin v_-/R(p)$ 唯一确定。

对每个 $k$，记 $J=D_{(m,p)}F$，取可逆矩阵 $A_0=\bigl(\begin{smallmatrix}-145&54\\115&76\end{smallmatrix}\bigr)/1000$。分别将 $M$、$T$ 和 $[-1,1]$ 等分为 $8$、$16$ 和 $16$ 个闭区间，证书在每个乘积盒上验证 $\|I-A_0J\|_\infty<2/5$，所以 $J$ 可逆，且导数界保证 $(m,p)\mapsto(m,p)-A_0F$ 在此矩形内至多有一个不动点。为证存在，将 $[-1,1]$ 分成 $128$ 个闭区间。对中点为 $k_0$ 的每个区间，在 $(-0.29575+0.0087k_0,\,0.2490-0.0133k_0)$ 附近取二进有理中心。半径 $r=1/512$ 的闭盒位于 $M\times T$ 内，导数范数上界 $L$ 与中心位移上界 $e$ 在整个小区间上满足 $L<1$、$e+Lr<r$。压缩映射定理给出每个 $k$ 的根。由唯一性和隐函数定理，$m(k),p(k)$ 光滑，并可越过两个端点延拓。

<a id="ch30-bottle-double-circle"></a>

每个自交点恰有两个原像。若有三个，至少有两个落在同一截面带内，但每个截面都是单射，且不同截面的重合只能连接两条截面带。因此 $\Gamma(v_-)=B(2\arctan m(\cos v_-),v_-)$ 是单射。由浸入性和瓶颈角本身作参数可知 $\Gamma'$ 处处非零，因此它的紧像是一条光滑嵌入圆周。瓶颈与瓶壁的原像在参数域中各走出一条嵌入圆周，两条圆周互不相交。无序重合原像对组成一条圆周。有序重合原像对组成两条圆周，交换瓶壁与瓶颈即交换两个分量。匹配 $z$ 的方程对 $v_+$ 的导数为 $Q>0$，消去它后余下两式的雅可比矩阵 $J$ 可逆。因此三个重合方程的导数满秩，两叶的切平面张成 $\mathbb R^3$，处处横截。沿 $\Gamma$ 有 $z=R(m)\sin v_-$。开弧 $0<v_-<\pi$ 和 $\pi<v_-<2\pi$ 分别满足 $z>0$ 与 $z<0$，并在 $v_-=0,\pi$ 处横截原始腰平面 $z=0$。实验的世界坐标将该平面置于 $y=0$。

因此，对商流形上的任意光滑高度 $H$，图像 $(B,H)$ 是光滑嵌入，当且仅当瓶壁减瓶颈的高度差在整条圆周上保持同一严格符号。连续性和圆周的连通性保证无零点的差具有同一符号。图像继承 $B$ 的浸入性，分开所有重合点对后，由定义域的紧性即得嵌入。

固定 $B$，记 $\Delta_H$ 为瓶壁减瓶颈的高度差。下文的间距计算给出两种符号的实例 $w=\sin 2u$ 和 $-w$。对任一分离高度，圆周的紧致性给出 $m_H=\min_\Gamma|\Delta_H|>0$。若 $\|\widetilde H-H\|_\infty<m_H/2$，每对的高度差改变量都小于 $m_H$，符号不变，所以两组高度在 $C^\infty$ 拓扑中都是开集。高度差对 $H$ 线性，因此同号高度之间的直线插值保持严格符号，并可将每组收缩到其代表 $\pm w$。若一条连续路径连接异号高度，在任一对固定的重合原像上，高度差必经零。故这两组恰是分离高度的两个连通分量，各自开、凸且可缩。

记 $F_\pm=(B,\pm w)$，并采用 $B$ 的原始坐标。因为 $-(\pi-v)\equiv\pi+v\pmod{2\pi}$，映射 $r[u,v]=[u,-v]$ 在克莱因商曲面上给出一个光滑对合。$B$ 的两个水平坐标关于 $v$ 是偶函数，$z$ 坐标是奇函数，$w$ 只依赖 $u$。因此，在 $(z,h)$ 平面内旋转 $\pi$ 就把 $F_+$ 送到 $F_-\circ r$，其中 $h$ 是第四坐标。让转角从 $0$ 变到 $\pi$，便得到两张像之间的光滑环境同痕。上面的同号插值由光滑同痕延拓定理延拓为环境同痕，故所有分离高度给出的像属于同一个环境同痕类。

逐点保留材料标签，要求环境运动把每个参数点 $p$ 对应的 $F_+(p)$ 送到 $F_-(p)$。把紧致的嵌入克莱因瓶视为 $\mathbb R^4$ 的单点紧化 $S^4$ 中的曲面。对其中的嵌入 $e$，Guillou–Marin 二次型给出映射 $q_e:H_1(\mathcal K_{\mathrm{Klein}};\mathbb F_2)\to\mathbb Z/4$。取代表同调类的闭曲线，以它为边界张一张有向膜，计算曲面沿曲线的条带在膜的法标架中的有符号半扭转数。再加上膜内部与曲面交点的模 $2$ 计数的两倍，以及闭曲线自交双点的模 $2$ 计数的两倍，即得二次型的值。[Hirose，*Algebraic & Geometric Topology* 12（2012），§2，第 111–112 页](https://doi.org/10.2140/agt.2012.12.109)

保定向的环境微分同胚保留膜及其法标架的定向，因此保持同一参数类上的 $q_e$。高度反射 $J_h(x,y,z,h)=(x,y,z,-h)$ 延拓到 $S^4$ 并反转其定向。用 $J_h$ 搬运膜时一并搬运膜的定向。要使反射后的法标架重新成为正向标架，须反转其中一个向量。这样，条带在法平面内的角坐标反号，有符号半扭转数也反号。两个模 $2$ 计数保持原值，乘二后在模 $4$ 下各自等于其负值。因此 $q_{J_h\circ e}=-q_e$。

取闭曲线 $u\mapsto[u,\pi/2]$（$0\le u\le\pi$）的同调类 $\alpha$。接缝将曲线首尾相接时翻转横向坐标，故其邻域是莫比乌斯带，模 $2$ 自交数为 $\alpha\cdot\alpha=1$。由 $q_e(a+b)=q_e(a)+q_e(b)+2(a\cdot b)$ 得 $2q_e(\alpha)=2$（模 $4$），故 $q_e(\alpha)$ 为奇数。由于 $F_-=J_h\circ F_+$，两者在同一个 $\alpha$ 上的值互为负值，因而不相等。如果保留标签的两嵌入之间存在光滑同痕，它就能延拓为 $\mathbb R^4$ 中具有紧支撑的环境同痕，再越过无穷远点延拓到 $S^4$，保持定向和这一二次型值。这一矛盾排除了同痕，即使允许投影随运动改变。同号插值保留标签，所以分离抬升恰有两个带标签的嵌入同痕类，由高度差的符号区分。

每个这样的嵌入 $F_H=(B,H)$ 都有一个全局非零法向量场。因为 $B$ 是浸入，若 $dF_H(X)=(dB(X),dH(X))$ 的前三个分量为零，则 $X=0$，所以第四坐标单位向量 $e_4$ 处处不与图像相切。把 $e_4$ 正交投影到秩二法丛 $\nu_H$，即得光滑的非零截面。沿这一截面作充分小的法向推离，管状邻域定理保证得到一张与原曲面不交的嵌入副本。该截面张成平凡线，其在法平面中的正交补是克莱因瓶的定向线，因为 $\mathbb R^4$ 的定向使切平面与法平面的定向翻转总是同时发生。由此 $\nu_H\cong\underline{\mathbb R}\oplus\det T\mathcal K_{\mathrm{Klein}}$，非零截面使带定向局部系数的法欧拉数为零。[§30.8.3](#sec-ch30-8-3) 的整数自链接数计算的是 $\mathbb R^3$ 中交线与片层法向推离的链接，旋量端点则由这两张片层的 $\mathrm{SO}(3)$ 标架回路给出。固定 $B$ 时，这两项计算仍由原投影中的片层决定。

**沿圆周的间距。** 在有符号坐标中记 $w(t)=4t(1-t^2)/(1+t^2)^2$。瓶壁减瓶颈所得的差 $W(k)=w(p(k))-w(m(k))$ 为正，因为 $w(p)>0>w(m)$。对 $F=0$ 求导得 $(m',p')^\mathsf{T}=-J^{-1}F_k$，在已证包含解的 $128$ 个区间盒上代入 $W'=w'(p)p'-w'(m)m'$，得 $-0.060<W'(k)<-0.027$。因此精确值域为 $[W(1),W(-1)]$，两个端点分别由 $k=\pm1$ 时 $P(p)+R(p)h(p)=P(m)+kR(m)h(m)$ 的唯一匹配给出。收紧两端的根区间，得到

$$
\begin{aligned}
1.69771152929 &< W(1) < 1.69771152932,\\
1.77992246392 &< W(-1) < 1.77992246395 .
\end{aligned}
$$

每个极值恰由一对无序原像取得。值域外没有对应点对。每个内部值恰由两对无序原像取得，在原始腰平面两侧各一对，因为 $-1<k<1$ 对应两个正弦值异号的瓶颈角。按瓶壁、瓶颈排序时有符号差为 $W$，反序时为 $-W$。实验的瓶颈坐标为 $u_2=\pi+2\arctan m$、$v_2=\pi-v_-$（按 $2\pi$ 取模），所以 $k=-\cos v_2$。因此间距随 $\cos v_2$ 递增。在实验坐标中，最小值在 $v_2=\pi$，最大值在 $v_2=0$，两处的瓶壁角均为 $v_1=0$。 所以实验图像 $\widehat B_\lambda=(B,\lambda\sin 2u)$ 当且仅当 $\lambda\ne0$ 时为光滑嵌入。对实验的两支原像，绝对第四坐标差的最小值和最大值分别为 $|\lambda|W(1)$ 与 $|\lambda|W(-1)$。当 $\lambda=0$ 时整条双点圆周仍然重合。

单独看两叶，证书在同一批根盒上给出 $m'>0$、$p'<0$，而在 $|t|\le5/16$ 时 $w'(t)=4(1-6t^2+t^4)/(1+t^2)^3>0$。所以瓶颈高度的精确值域为 $[w(m(-1)),w(m(1))]$，瓶壁高度的精确值域为 $[w(p(1)),w(p(-1))]$。

**哪些相位能分开两叶？** 对实常数 $c_0,\lambda,\phi$，取只依赖 $u$ 的高度 $H(u)=c_0+\lambda\sin(2u+\phi)$。若 $\lambda=0$，高度恒定。若 $\lambda\ne0$，嵌入性只取决于下式的零点。记 $u_+=2\arctan p(k)$、$u_-=2\arctan m(k)$ 和 $S(k)=u_++u_-$，则

$$
\begin{aligned}
\sin(2u_++\phi)-\sin(2u_-+\phi)
   &=2\sin(u_+-u_-)\cos(S(k)+\phi),\\
S'&=\frac{2m'}{1+m^2}+\frac{2p'}{1+p^2}.
\end{aligned}
$$

两截面带保证 $0<u_+-u_-<\pi$。证书将 $[-1,1]$ 等分为 $256$ 个闭区间，以半径 $1/2048$ 的根盒和同一隐函数微分公式得到 $-0.013429<S'<-0.005305$。故角度和的精确值域为 $[S(1),S(-1)]$。用上文 $k=\pm1$ 的唯一根定义

$$
\begin{aligned}
\alpha&=\pi/2-S(-1), & 1.649268536930&\le\alpha\le1.649268536938,\\
\beta&=\pi/2-S(1),  & 1.667212588587&\le\beta\le1.667212588595.
\end{aligned}
$$

这些界限以弧度计，由端点根盒、反正切交错级数和 Machin 公式给出。换算后，$\alpha\approx94.49612645^\circ$，$\beta\approx95.52424488^\circ$。因此 $-\pi/2<S(k)<0$。相位加 $\pi$ 使差反号，故取 $0\le\phi<\pi$。在此范围内，相位方程 $\phi=\pi/2-S(k)$ 恰好刻画等高。右边严格递增，所以残留的无序重合点对总数如下。

- $\phi\in[0,\alpha)\cup(\beta,\pi)$ 时为零，图像为光滑嵌入。
- $\phi=\alpha$ 或 $\phi=\beta$ 时各一对，分别对应 $k=-1$ 与 $k=1$。
- $\alpha<\phi<\beta$ 时为两对。唯一的内部余弦值给出两个瓶颈角，腰平面两侧各一对。

例如 $\phi=\pi/2$ 给出嵌入，而 $\phi=\pi/2+\arctan(9/100)$ 落在双对区间内。

**双点圆上的精确间距。** 对实验浸入 $B$ 和上文只依赖 $u$ 的二次谐波高度，仍取 $k\in[-1,1]$、$0\le\phi<\pi$。把每对重合点的正弦差与余弦差写成平面上的一点

$$
V(k)=(X(k),Y(k))=(W(k),\cos(2u_+)-\cos(2u_-)).
$$

其沿 $(\cos\phi,\sin\phi)$ 的投影 $L_\phi(k)=X(k)\cos\phi+Y(k)\sin\phi$ 给出单位振幅的壁减颈有符号差。对匹配方程作隐函数微分后，精确区间证书在整个余弦区间上给出 $X,Y>0$、$X'<0<Y'$ 及 $\det(V',V'')<0$。因此弧线作为 $X$ 的函数严格凸，因为 $d^2Y/dX^2=\det(V',V'')/(X')^3>0$。[固定版本的精确区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/eb02cb182f78402636dee9a7f0d646702d929cbb/experiments/quantum-geometry/replay/klein-bottle-crossing-gap.py)

沿投影方向从两侧移入垂直于该方向的直线，首次接触处给出有符号极值。记 $X_\pm=X(\pm1)$、$Y_\pm=Y(\pm1)$，令 $r=Y'/(-X')$。由 $r'=-\det(V',V'')/(X')^2>0$，当 $0<\phi<\pi$ 时，$L_\phi'=(-X')\sin\phi\,(r-\cot\phi)$ 至多由负变正一次。$\phi=0$ 时，$L_0=X$ 严格递减。两个端点的切线和连接端点的弦分别确定

$$
\begin{aligned}
\tau_\pm&=\pi/2-\arctan r(\pm1),\\
\gamma&=\pi/2-\arctan\frac{Y_+-Y_-}{X_--X_+}.
\end{aligned}
$$

弦的比值是 $r$ 以 $-X'$ 为权的平均值，故 $0<\tau_+<\gamma<\tau_-<\pi/2$。有符号最小值在 $[0,\tau_+]$ 取于 $k=1$，在 $[\tau_-,\pi)$ 取于 $k=-1$。在两者之间，它取于满足 $r(k_*)=\cot\phi$ 的唯一内点 $k_*=k_*(\phi)$。两处端点相切时最小值仍唯一。有符号最大值在 $\gamma$ 之前取于 $k=-1$，之后取于 $k=1$，在 $\gamma$ 时端点投影相等，且仅这两个端点取到最大值。

由前面的等高条件，$L_\phi$ 在 $\alpha$ 之前处处为正，在 $\beta$ 之后处处为负。在 $[\alpha,\beta]$ 上，投影随 $k$ 严格递增，唯一零点 $k_0=k_0(\phi)$ 满足 $S(k_0)=\pi/2-\phi$，从 $k_0(\alpha)=-1$ 移到 $k_0(\beta)=1$。此时绝对间距的最大值取自两端，比较的是 $L_\phi(1)$ 与 $-L_\phi(-1)$。两者在端点向量之和的投影为零时并列，即

$$
\delta=\pi/2+\arctan\frac{Y_-+Y_+}{X_-+X_+}.
$$

这个投影在 $\alpha$ 为正、在 $\beta$ 为负，故 $\alpha<\delta<\beta$。证书在相位输出中把 $\delta$ 记为 `eta`。下表给出 $\lambda\ne0$ 时绝对间距的极值位置。

| 极值 | 相位 | 取到极值的 $k$ |
| --- | --- | --- |
| 绝对最小值 | $[0,\tau_+]$ 或 $(\beta,\pi)$ | $1$ |
| 绝对最小值 | $(\tau_+,\tau_-)$ | $k_*$ |
| 绝对最小值 | $[\tau_-,\alpha)$ | $-1$ |
| 绝对最小值 | $[\alpha,\beta]$ | $k_0$ |
| 绝对最大值 | $[0,\gamma)$ 或 $(\delta,\pi)$ | $-1$ |
| 绝对最大值 | $\gamma$ 或 $\delta$ | $-1$ 和 $1$ |
| 绝对最大值 | $(\gamma,\delta)$ | $1$ |

把各极值点代入 $|\lambda|\lvert L_\phi(k)\rvert$ 即得精确绝对间距，连续性保证两端之间的每个值都能取到。每个端点余弦对应一对无序点，每个内点余弦对应腰平面两侧各一对。$\gamma$ 处两端的有符号投影相等且为正，$\delta$ 处两端的投影等幅反号。常量 $c_0$ 在差中消去，有符号值乘以 $\lambda$，负振幅交换有符号最小值和最大值的位置。$\lambda=0$ 时全圆上的间距均为零。

**最低需要几次谐波？** 在 $u,v$ 各以 $2\pi$ 为周期的参数空间上，考虑在 $u$ 上具有有限傅里叶展开的实值光滑高度 $H(u,v)=\sum_{|n|\le d}c_n(v)e^{inu}$。这里次数指非零频率系数的最大 $|n|$，常量的次数为零。比较接缝两边的傅里叶系数，得到降到克莱因商流形的充要条件 $c_n(\pi-v)=(-1)^n c_n(v)$。只依赖 $u$ 的高度只能含偶数频率。常量保留双点圆周，$\sin 2u$ 分开两叶，因此这类高度的最低次数为二。

允许光滑系数依赖纤维角 $v$ 时，次数零的 $H=f_0(v)$ 满足 $f_0(\pi-v)=f_0(v)$。在 $k=-1$ 的重合点对上，$v_-=\pi$、$v_+=0$，因此两点等高。次数一的 $H(u,v)=\cos u\cos v$ 在接缝处两因子同时反号，故可降到商上。由于 $S(k)<0$ 且两个有符号角都在 $(-\pi/2,\pi/2)$ 内，有 $0<u_+<-u_-$，从而 $\cos u_+>\cos u_->0$。由匹配方程，当 $|k|<1$ 时 $\cos v_+>|k|$，因为 $R(p)>R(m)>0$。于是瓶壁高度 $\cos u_+\cos v_+$ 大于瓶颈高度 $\cos u_-\,k$。在 $k=\pm1$ 时 $\cos v_+=1$，同一严格不等式仍成立。这一高度分开全部重合点对，故允许纤维系数时最低次数恰为一。

**实验读数（`NUM`）。** 播放栏将 $\lambda$ 从 $0$ 调至 $1$，放大镜用三维位移示意 $\lambda\sin 2u$（`MODEL`）。浮点牛顿法以等角间隔追踪 $96$ 步，共计算 $97$ 个样本（含首尾）。首尾在圆周上是同一点，界面显示的是 $96$ 个不同的角位置。采样的壁减颈差 $\Delta w$ 介于约 $1.6977$ 与 $1.7799$ 之间，乘以 $\lambda$ 即为第四坐标差。读数 $26\to0$ 来自 $360\times180$ 网格在三维与加上 $w=\sin 2u$ 后的同桶比较，采用距离阈值 $0.012$ 和参数距离筛选。例如网格索引 $(58,3)$ 与 $(293,22)$ 通过参数筛选，三维距离约为 $0.01063$，因位于不同桶而被略去。精确区间证书独立于这两项数值测量。

Bredon 与 Wood（1969，`文献结果`）给出了 $\mathbb{RP}^3\cong L(2,1)$ 与透镜空间中的嵌入判据。若连通的闭不可定向曲面 $i:\Sigma\hookrightarrow\mathbb{RP}^3$ 光滑嵌入，则其法线丛 $\nu$ 不可定向，且 $w_1(\nu)=w_1(T\Sigma)$，因为环境流形可定向。取 $\alpha$ 为 $i_*[\Sigma]$ 的模二庞加莱对偶。由自交公式，$i^*\alpha=w_1(\nu)$，故 $\alpha$ 是 $H^1(\mathbb{RP}^3;\mathbb{F}_2)$ 的非零生成元。于是 $\chi(\Sigma)\equiv \langle w_1(T\Sigma)^2,[\Sigma]\rangle=\langle\alpha^3,[\mathbb{RP}^3]\rangle=1\pmod 2$。标准射影平面 $\mathbb{RP}^2\subset\mathbb{RP}^3$ 给出一个这样的嵌入，其去掉开圆盘后是嵌入的莫比乌斯带。克莱因瓶的 $\chi=0$ 排除了它在 $\mathbb{RP}^3$ 中的嵌入。作为抽象曲面，克莱因瓶可光滑嵌入 $L(4n,2n\pm1)$（$n\ge1$）与 $S^2\times S^1$。其中 $L(4,1)$ 由 $S^3\subset\mathbb{C}^2$ 对标量乘法 $(z_1,z_2)\mapsto(iz_1,iz_2)$ 生成的自由作用取商得到。下文的 $\mathcal J$ 则有单位不动向量。上文的两个四维证明各自针对具体映射，也就是劳森浸入的径向抬升 $\Phi_\varepsilon$ 与实验浸入的图像抬升 $\widehat B_\lambda$。

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="lawson-s3-lift-zero-self-intersection" height="540"}
**瓶形浸入的自交与第四坐标嵌入实验卡（`lawson-s3-lift-zero-self-intersection`）。** $\lambda=0$ 时，瓶颈与瓶壁在三维交线上有重合点。沿播放栏将 $\lambda$ 推至 $1$，放大镜以三维位移示意第四坐标 $w=\sin 2u$ 分开两支（`MODEL`）。追踪交线的采样最小高度差约为 $1.698$，网格同桶近碰计数归零。正文的手工推导给出所有 $\lambda\ne0$ 时的光滑嵌入。
:::

### 各个平坦地址代数需要多少曲率？

沿锥点绕行会改变八个有理地址坐标上的算子。考虑仅在四个顶点分歧的连通覆盖。在填回锥点的覆盖曲面上，保留所有锥点小回路都逐点固定的最大算子纤维。沿曲面上其他闭路输运，纤维中的算子仍可能发生变化。

将地址写成 $(i,c)$，其中 $i$ 选择两个四面体之一，$c$ 是 $V=(\mathbb Z/2)^2$ 中的一个顶点标签。同时重标两份四面体的顶点，对矩阵作共轭就会一起置换行标和列标。

::: {.theorem #thm-klein64-conjugate-translations title="与共轭子午圈可交换的条件" lean="D5/S3/Geometry/UnitQuaternions/ConeAddressCommutants.all_cones_iff"}
有理地址矩阵与第一坐标平移子群的每一种重标共轭都可交换，当且仅当它与 $V$ 的每个平移都可交换。
:::

::: {.theorem #thm-klein64-commutant-coordinates title="三种地址交换代数的坐标" lean="D5/S3/Geometry/UnitQuaternions/ConeAddressCommutants.flat_coordinates"}
分别对第一坐标平移、所有平移和所有顶点置换取交换代数，可通过读取代表矩阵元得到有理线性坐标。对每一对有序四面体 $i,j$，三者的顶点代表对依次为 $((0,s),(d,t))$，其中 $s,d,t\in\mathbb Z/2$；$(0,v)$，其中 $v\in V$；以及 $((0,0),(0,0))$ 或 $((0,0),(0,1))$。每种取值映射都是线性同构，分别给出 $32$、$16$、$8$ 个坐标。
:::

::: {.theorem #thm-klein64-flat-curvature title="平坦地址纤维及其每层曲率代价" status="written-proof" proof="pf-klein64-flat-curvature" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Flat address fibers and curvature" request="https://github.com/the-omega-institute/trureturing-requests/issues/1550"}
所有可能的纤维代数如下，矩阵系数域取 $\mathbb Q$。每行都有一个覆盖，同时达到该行的最小次数和最小的每层负角亏总量。

| 纤维代数 | 维数 | 最小覆盖次数 | 每层最小负曲率质量 |
| --- | ---: | ---: | ---: |
| $M_2(\mathbb Q)^4$ | 16 | 1 | $4\pi$ |
| $M_4(\mathbb Q)^2$ | 32 | 6 | $20\pi/3$ |
| $M_8(\mathbb Q)$ | 64 | 2 | $8\pi$ |
:::

::: {.proof #pf-klein64-flat-curvature}
在去掉锥点的覆盖曲面上，记闭路输运在 $S_4$ 中的像为 $H$，各锥点小回路在 $H$ 中生成的正规子群为 $N$。局部次数为 $e$ 的提升小回路作用为某个非恒等双换位的 $e$ 次幂的共轭。因此 $N$ 包含在正规四元群 $V_4$ 中。八个坐标由两个正则 $V_4$ 集合组成。当 $|N|=4,2,1$ 时，有理特征标重数分别为 $(2,2,2,2)$、$(4,4)$ 和 $(8)$，取中心化代数即得表中三行。设覆盖次数为 $D$，顶点 $i$ 的不同提升数为 $L_i$。负角亏总量除以层数等于 $12\pi-(2\pi/D)\sum_i L_i$。原曲面达到首行。末行要求所有局部次数均为偶数，在四个顶点都简单分歧的连通二重覆盖上达到下界。[锥点小回路对地址算子的作用](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-cone-address-extension)

对中间一行，写 $N=\langle a\rangle$，其中 $a$ 是双换位。因 $H$ 中的元素均与 $a$ 交换，覆盖必先经过与 $C_{S_4}(a)$ 的逆像对应的三重覆盖。三层用 $V_4$ 的三个非恒等元标记，输运以共轭作用于这些标记。底曲面的每个锥点小回路都固定三层，其中恰有一层的提升小回路属于 $\langle a\rangle$：余类 $gC_{S_4}(a)$ 满足此条件当且仅当 $gag^{-1}$ 等于底曲面小回路的像。另两层上方后续的局部次数必须为偶数。写 $D=3m$，则 $m$ 为偶数且 $L_i\le m+2(m/2)=2D/3$，每层负曲率质量至少为 $20\pi/3$。

在中间曲面上取二重覆盖，在八个不相容的提升点简单分歧，在四个相容提升点上无分歧。给上述八个小回路赋二元特征标一，给其余小回路和曲面生成元赋零，满足曲面关系且为满射。八个不相容的小回路在新覆盖上作用为恒等，其余四处仍给出 $\langle a\rangle$。所得覆盖次数为六，每个底顶点的提升数 $L_i=4$。负曲率原子质量为 $40\pi$，面的正曲率质量为 $24\pi$，欧拉示性数为 $-8$。[三档锐界与六重覆盖构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430923522)
:::

**达到锐界的六重覆盖上的全局平行截面。** 固定中间的克莱因瓶后，共有四个二元分歧特征。各锥点小回路的值已定，两个交叉帽生成元各贡献一个自由比特。恰有两个特征来自八阶二面体群 $D_8=C_{S_4}(a)$：选取满足 $r^2=a$ 的四轮换 $r$ 和一个不相容的双换位 $b$ 作为反射，来自该群的特征必须把 $b$ 映为一，而 $r$ 可取两个值。其核分别为循环群 $C_4$ 和由两个不相交单换位生成的子群。另外两个特征保留全部二面体群输运。在四面体的四个标号上，二面体群的正方形作用分解为两个有理直线与一个绝对不可约平面；循环群的作用是正则作用，有理群代数为 $\mathbb Q\times\mathbb Q\times\mathbb Q(i)$；两个不相交单换位分别作用在两对标号上，产生两条常数直线与两个不同的符号特征。八个地址使这些重数加倍。因此二面体、循环、两单换位这三种输运对应的全局平行截面代数的有理维数依次为 $12,16,24$。四个覆盖的局部纤维维数都是 32，曲率代价也相同。[全局截面代数与特征计数](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7431009067)

---

### 同时指定局部与全局输运

记穿孔覆盖上全体闭路的像为 $H\le S_4$，各锥点提升处的小回路在其中生成的正规子群为 $N$。在八个有理地址坐标上，与 $N$ 交换的算子构成能跨过所有锥点的最大纤维，与 $H$ 交换的算子则构成其全局平行截面。

::: {.theorem #thm-klein64-joint-holonomy title="地址系统的全局输运与局部惯性群" status="written-proof" proof="pf-klein64-joint-holonomy" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Joint holonomy and inertia" request="https://github.com/the-omega-institute/trureturing-requests/issues/1551"}
在仅于四个锥点分歧的连通有限覆盖上，可实现的恰为满足 $N\le B=H\cap V_4$ 的正规子群对 $N\triangleleft H$。令 $d=[S_4:H]$，$t=|N|-1$。当 $N=B$ 时最小覆盖次数为 $d$，当 $N\subsetneq B$ 时为 $2d$。每层负曲率原子总质量的最小值为 $(8-4t/3)\pi$。每一对都有同一个覆盖同时达到这两个最小值。按 $S_4$ 中的同时共轭分类，共有二十种。
:::

::: {.proof #pf-klein64-joint-holonomy}
每个提升小回路都与某个双换位的幂共轭，故上述条件必要。记 $s=|B|-1$。所有候选都经过与 $H$ 对应的 $d$ 次余类覆盖。在中间覆盖上，底锥点小回路固定的层中，像在 $N$ 内者占全体层的 $t/3$，像在 $B\setminus N$ 内者占 $(s-t)/3$，其余层两两交换。这是因为均匀随机置换把小回路共轭到三个等概率的双换位，而正规性保证是否属于 $N$ 可在余类上判定。再取 $m$ 重覆盖，每个不相容固定点上方的局部次数都必须为偶数。每个底锥点因而至多有 $dm(1+t/3)/2$ 个不同提升，若 $N\ne B$ 则 $m$ 必为偶数。把局部次数 $e$ 的负曲率质量 $3\pi e-2\pi$ 相加即得下界。

若 $N=B$，它的每个非恒等元都在固定层上出现到共轭，余类覆盖已达到两个下界。否则在中间曲面上取二重覆盖，恰在 $4d(s-t)/3$ 个不相容点简单分歧。这个数是四的倍数。由曲面关系，具有所需小回路取值的二元特征存在，任意两个选择之差为紧中间曲面的特征。选择一个不能经 $H$ 分解的特征。其核仍然满射到 $H$，因为这个指数二正规子群的像若更小，就会诱导所排除的分解。

这样的特征总能选到。若 $s=1$，$H$ 是一个双换位生成的群、四阶循环群或非传递四元群。此时 $d\ge6$，由分歧数得到紧中间曲面的欧拉示性数 $-2d(1-s/3)\le-8$。故至少有 $2^{10}$ 个选择，其中能经 $H$ 分解的至多 $|H|\le4$ 个。若 $s=3$，欧拉示性数为零，有四个选择。若 $N=1$，$V_4$ 的三个非恒等元不可能在同一特征下全部取值一。若 $|N|=2$，则 $H$ 包含 $V_4$ 且与 $N$ 的生成元交换，故 $|H/V_4|\le2$。可分解特征在 $V_4$ 上的限制已经给定，至多有两个。这样构造的二重覆盖保留 $H$，相容点上的未分歧小回路正规生成 $N$，其余小回路均作用为恒等，两个下界同时达到。

按十一种子群类型计数。依次取平凡群、单换位群、双换位群、$C_3$、$C_4$、正则 $V_4$、非传递四元群、顶点稳定群 $S_3$、正方形群 $D_8$、$A_4$、$S_4$，正规子群的不等价选择数分别为 $1,1,2,1,2,3,2,1,3,2,2$。正则 $V_4$ 中的三个二阶子群在正规化子作用下共轭，而正方形群只保持居中的那一个。总数为二十。[联合实现及其锐界](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7431436646)
:::

### 哪些覆盖层数能保持同一曲率代价？

在补全的曲面上作无分歧覆盖，每个锥点的环链和每一张面都按层数复制，平均每层的曲率质量因此保持。以克莱因瓶上的四层加盖为例，连通覆盖可以保留全部原有输运，而要求覆盖正规时，四层便可能做不到。

::: {.corollary #cor-klein64-cover-towers title="最小曲率下的覆盖次数与正规加盖" status="written-proof" proof="pf-klein64-cover-towers" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Degrees and regular refinements at minimal curvature" request="https://github.com/the-omega-institute/trureturing-requests/issues/1551"}
对联合分类中的每对 $(H,N)$，设 $D_0$ 为其最小覆盖次数。可实现的次数恰为所有正整数倍 $mD_0$。每个次数都能达到同一每层最小负锥曲率质量。取等覆盖可以选在同一最小覆盖之上，使相对次数的整除关系给出覆盖分解。除 $N=V_4$ 且 $H=D_8$ 或 $S_4$ 两种情形外，对这个最小紧曲面的正规加盖可取任意正整数次。在这两种情形中，正规加盖的相对次数恰好是不能被四整除的正整数。
:::

::: {.proof #pf-klein64-cover-towers}
任一候选都经由 $d=[S_4:H]$ 次陪集覆盖分解。当 $N\ne H\cap V_4$ 时，不相容的子午圈迫使其后的相对次数为偶数。这给出 $D_0$ 的整除条件。将同时达到两项最小值的覆盖补上锥点，得到紧曲面 $X$。写 $q:\pi_1(X)\twoheadrightarrow G=H/N$。子群 $L\le\pi_1(X)$ 对应的无分歧加盖保留 $H$ 的充要条件是 $q(L)=G$。它在穿孔曲面群中的原像包含原来所有子午圈的共轭。这些圈都成为提升的子午圈，正规生成同一个 $N$。总负曲率质量和总层数都乘以加盖次数。

若 $\chi(X)<0$，由曲率质量公式有 $\chi(X)=-2D_0(1-(|N|-1)/3)\le-4$，故 $H_1(X;\mathbb Z)$ 的自由秩 $r$ 至少为五。$S_4$ 的每个子群都至多需要两个生成元。对每个素因数 $p\mid |G|$，从 $G$ 拉回的模 $p$ 特征所张成的空间维数至多为二。在自由部分的一组基上令整系数特征 $f$ 的第一个系数为一。这样的模 $p$ 仿射切片张成 $r$ 维空间，因此能选到一个不经由 $G$ 分解的特征。由中国剩余定理可同时满足各个素数的选择。于是 $f(\ker q)=\mathbb Z$，否则其指数的一个素因数必整除 $|G|$，并使 $f$ 模该素数时经由 $G$ 分解。取 $f$ 模 $m$ 的核，即得按整除关系嵌套的正规循环覆盖。

最小紧曲面的欧拉示性数恰在 $N=V_4$ 时为零。对 $H=V_4,A_4$，它是可定向环面，商群 $G$ 分别为平凡群和 $C_3$。此时 $r=2$，拉回特征的空间至多一维，同一论证适用。对 $H=D_8,S_4$，输运包含反定向元素，故 $X$ 是克莱因瓶，而 $G$ 分别为 $C_2,S_3$。取生成关系 $aba^{-1}=b^{-1}$，其中 $a$ 反定向。在 $C_2$ 中仅 $a$ 的像非平凡。在 $S_3$ 中，$a$ 映为换位，$b$ 映为三循环。将 $m$ 写成奇数 $i$ 与二的幂 $j$ 的积。指数为 $m$ 的子群 $\langle a^i,b^j\rangle$ 都满射到 $G$，且按整除关系嵌套。保留反定向输运的正规子群含有某个 $a^k b^s$，其中 $k$ 为奇数。对它与 $b$ 取交换子得到 $b^{\pm2}$。该子群在水平指数坐标中的像具有奇指数，而竖直指数整除二。反过来，在 $j=1,2$ 时，上述构造确实给出正规子群。正规性的判据得证。[覆盖构造与指数证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432193677)
:::

### 把八分片克莱因瓶的锥点光滑化

[第 39.11 节的八分片配边](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-2)在四个顶点各接合了六个直角。单个顶点附近的极坐标度量是 $dr^2+a^2\sin^2 r\,d\theta^2$，其中 $a=3/2$，$\theta$ 的周期为 $2\pi$。把锥尖换成光滑圆盘，需要多大的负曲率？

::: {.theorem #thm-klein64-curvature-cap title="锥点光滑化所需负曲率的锐界" status="written-proof" proof="pf-klein64-curvature-cap" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Smoothing a cone of the eight-octant Klein bottle" request="https://github.com/the-omega-institute/trureturing-requests/issues/1547"}
取充分小的 $\epsilon$，挖去半径 $\epsilon$ 的开锥盘。任何在边界邻域与原球面度量一致的光滑替代圆盘都满足 $\int K\,dA=2\pi(1-a\cos\epsilon)$，其极限为 $-\pi$。若还要求从一个光滑中心到距离 $\epsilon$ 的整条边界都可使用测地极坐标，则有下确界
$$
\inf_{\rm caps}\epsilon^2\max(-K)=t_\epsilon^2,\qquad
\frac{\sinh t_\epsilon}{t_\epsilon}=\frac{a\sin\epsilon}{\epsilon},\quad t_\epsilon>0.
$$
光滑圆盘可以任意逼近此值，等号不能达到。当 $\epsilon\to0$ 时，该无量纲系数趋于 $2.6313096875\ldots$。

若允许光滑圆盘自由选取内禀半径，令 $B=a\sin\epsilon$、$k=\cot\epsilon$。在具有指定球面边界邻域的全部光滑圆盘中，$\max(-K)$ 的下确界为
$$
\kappa_*=k^2-B^{-2}=\frac{a^2\cos^2\epsilon-1}{a^2\sin^2\epsilon}.
$$
这一界也不可达到。此时 $\epsilon^2\max(-K)$ 的最小极限系数为 $5/9$。
:::

::: {.proof #pf-klein64-curvature-cap}
边界邻域给出的测地曲率积分为 $2\pi a\cos\epsilon$，圆盘上的高斯–博内公式给出有符号曲率积分。再设圆盘具有上述极坐标且 $K\ge-t^2/\epsilon^2$。以中心单位切圆上的角度为 $\theta$，角向长度密度 $G(r,\theta)$ 满足 $G_{rr}=-KG$、$G(0,\theta)=0$ 和 $G_r(0,\theta)=1$。与常负曲率的初值问题比较，得 $G(\epsilon,\theta)\le\epsilon\sinh(t)/t$。常负曲率解减去 $G$ 等于 $(t^2/\epsilon^2+K)G$ 与正核 $\sinh(tr/\epsilon)/(t/\epsilon)$ 的卷积。因边界邻域有 $K=1$，故在边界处不等式为严格。对 $\theta$ 积分并代入周长 $2\pi a\sin\epsilon$，得到 $t>t_\epsilon$。这里允许圆盘没有旋转对称性。

为证明下界可逼近，固定 $t>t_\epsilon$，令 $x=r/\epsilon$，$H(x)=\sinh(tx)/t$，$C(x)=a\sin(\epsilon x)/\epsilon$，$s=H/C$。此比值在中心趋于 $1/a<1$，在边界大于一。用支撑充分靠近零的对称非负光滑磨光核与 $\min(s,1)$ 卷积，得到光滑凹函数 $\phi$，它在 $1/a$ 附近等于 $s$，在 $s(1)$ 附近等于一。由单调性、凹性及 $\phi(0)=0$ 有 $\phi'\ge0$ 和 $\phi-s\phi'\ge0$。写 $F=C\phi(H/C)$，则
$$
F''=\phi'H''+(\phi-s\phi')C''+C\phi''(s)(s')^2\le t^2 F,
$$
因为 $H''=t^2H$ 而 $C''=-\epsilon^2C$。度量 $dr^2+\epsilon^2 F(r/\epsilon)^2d\theta^2$ 在双曲中心光滑，角向长度在中心以外为正，边界邻域与要求的球面度量吻合。其曲率满足 $K=-F''/(\epsilon^2F)\ge-t^2/\epsilon^2$。令 $t$ 下降到 $t_\epsilon$ 即得下确界。最后，$\sinh t/t$ 在正半轴严格递增，故极限系数是 $\sinh t/t=3/2$ 的正根之平方。[锐界证明与圆盘构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430785513)

半径自由时，边界周长 $L=2\pi B$，向内测地曲率为 $k$。记 $\kappa=\max(-K)$。当 $\epsilon$ 充分小时，高斯–博内公式给出 $\kappa>0$。若 $\kappa\ge k^2$，所需下界随即成立。否则从边界沿向内单位法线走到割点。法向坐标中的长度密度初值为一，初始导数为 $-k$。与曲率 $-\kappa$ 的雅可比方程比较可知，在割点以前，该密度至多为
$$
h(s)=\cosh(\sqrt\kappa s)-\frac{k}{\sqrt\kappa}\sinh(\sqrt\kappa s).
$$
规则最短法线段至迟在 $h$ 的首个零点 $R$ 终止。几乎每个内点都有唯一的规则最短法线，故圆盘面积 $A\le L\int_0^R h(s)\,ds=L/(k+\sqrt{k^2-\kappa})$。球面边界邻域有正面积，从而 $2\pi=kL+\int K\,dA>kL-\kappa A\ge L\sqrt{k^2-\kappa}$，得到 $\kappa>\kappa_*$。

为逼近下界，固定 $\kappa>\kappa_*$，用圆周长度除以 $2\pi$ 作坐标 $s\in[0,B]$，取度量 $ds^2/q(s)+s^2d\theta^2$，其曲率为 $-q'(s)/(2s)$。取 $q_H=1+\kappa s^2$ 与 $q_S=a^2-s^2$ 的光滑最小值 $q=q_S+\phi(q_H-q_S)$，其中 $\phi$ 是 $\min(t,0)$ 与对称磨光核的卷积。核的支撑充分小时，$q$ 为正，在中心附近等于 $q_H$，在边界附近等于 $q_S$。其导数为两函数导数的凸组合，故 $q'\le2\kappa s$。中心光滑，在边界用 $s=a\sin r$ 即得指定球面邻域。令 $\kappa\downarrow\kappa_*$，证明在任意光滑圆盘类中下界亦锐。局部分歧次数为二时 $a=3$，半径自由的系数变为 $8/9$。[法向比较与逼近构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7431053975)
:::

**延拓全部 64 个地址算子的几何代价。** 在[第 39.11 节的平坦地址代数](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-cone-address-extension)中，绕锥点一周在 $M_8(\mathbb Q)$ 上的作用为二阶。局部次数为 $e$ 的提升容许整个代数穿过中心延拓，当且仅当 $e$ 为偶数。其锥角为 $3\pi e$。取仅在四个顶点分歧的 $D$ 次覆盖，每个顶点上方的局部次数之和为 $D$。若处处容许全部地址算子延拓，每个顶点的提升数至多为 $D/2$。因此按覆盖层数平均的负曲率原子总质量至少为 $12\pi-2\pi(4D/2)/D=8\pi$。在四个顶点均为简单分歧的连通二重覆盖上达到等号。各个提升处的圆盘证明只需改取 $a=3e/2$。此时 $\epsilon^2\max(-K)$ 的最小极限系数为 $8.0567778524\ldots$，即 $\sinh u/u=3$ 的正根之平方；在该二重覆盖上可任意逼近。[平坦延拓与几何代价](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430837150)

### 只保留实振幅或布居时，奇偶误判率怎样衰减？

::: {.corollary #cor-klein64-phase-error-rates title="实振幅与角点相位分别未知时的奇偶误判率" status="written-proof" proof="pf-klein64-phase-error-rates" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Comparing phase resources for parity readout" request="https://github.com/the-omega-institute/trureturing-requests/issues/1568"}
将同一个归一化四角输入重复制备 $m$ 份。奇、偶两类等先验，各类内部均匀抽取输运，记指定模型下单次判断的最小误判率为 $E_m$。只制备实纯态时，$\lim E_m^{1/m}=16/25$。要求读数在四个角点的相位分别任意改变时保持不变，则 $\lim E_m^{1/m}=13/14$，六份时最优成功率为 $149/288$。这些最优值允许在改变份数时重新选择制备态。
:::

::: {.proof #pf-klein64-phase-error-rates}
对实输入，设三个非常值 Hadamard 振幅的绝对值依次为 $u\le v\le w$，取 $s=\min(v-u,w-v)$。固定每条配对线的两个换位，其最大重叠等于一减去另外两个振幅绝对值之差的平方，相应四循环的重叠也不超过该值。故全部奇置换的最大重叠为 $1-s^2$。这三个振幅的平方和至少为 $5s^2$，至多为一。取 Hadamard 坐标 $(0,0,1,2)/\sqrt5$ 即达到最大重叠 $4/5$。将每个偶置换与重叠最坏的奇平移配对，给出误判率下界。把测量投影到偶轨道的张成空间，随着份数增加，各条不同偶射线的 Gram 矩阵趋于恒等，由此得到相同的指数上界。将 $4/5$ 平方得到 $16/25$。

各角相位可独立改变时，对称张量幂中每种占据数只张成一条权直线，因此四个角点的计数已包含判决所需的信息。把四个布居的平方根排序，其最小间距 $s$ 满足 $14s^2\le1$。交换最近的一对。两组分布的 Bhattacharyya 系数（对应概率乘积的平方根之和）为 $B=1-s^2$。当 $m$ 为偶数，两组的二元误判率至少为 $B^m/[2(m+1)]$。按对应概率乘积的平方根归一化后，被交换的两标号等概率。半份样本中这两个计数之差的分布对称，取值至多 $m+1$ 种，故两半相消的概率至少为 $1/(m+1)$。相消时两组似然相等。在所有输运间配对并取平均保留这一下界。奇数 $m$ 可用 $m+1$ 时的下界。反方向，取布居平方根 $(0,1,2,3)/\sqrt{14}$，与任何不同置换的系数都至多为 $13/14$。对其余 23 个似然比较取并集，得到 $23(13/14)^m$ 的误判率上界。[实振幅与相位不变模型的误判率证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433699246)

六份时，计数组 $k$ 在奇、偶两类下的概率差含有行列式 $\det[p_j^{k_i}]$。只有 $(0,1,2,3)$ 的各个排序有贡献。对排好序的布居，最优成功率为 $1/2+30\prod_{i<j}(p_j-p_i)$。取最大值时最小布居必为零，因为减去正的最小值再归一化会增大每个间距。对其余三个根在总和固定下取对数导数，有 $\sum_{j\ne i}(p_i-p_j)^{-1}=6$。令 $P(t)=\prod_j(t-p_j)$，可得 $P''-12P'=-48P/t$。三个正布居是 $t^3-t^2+t/4-1/72$ 的根。该式的判别式为 $1/576$，根的乘积为 $1/72$，故四点 Vandermonde 乘积为 $1/1728$，代入即得 $149/288$。[六份输入的最优计数判决](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433711541)
:::

在复输入下，前导系数也取决于制备。记最优的最大奇重叠为 $D\simeq0.641348924$。固定达到该值的射线，只优化测量，得到 $E_m\sim2D^{2m}$。若按每个 $m$ 重新优化制备，则 $E_m\sim K D^{2m}$，其中 $K\simeq1.6582514$。它的精确表达式由六个达到上界的重叠函数的梯度给出。[前导系数与制备调整](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433618656)

### 带标号的四面体能以多高的概率读出奇置换？

::: {.theorem #thm-klein64-phase-parity title="相位信息与置换奇偶的读出" status="written-proof" proof="pf-klein64-phase-parity" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Phase information and parity readout" request="https://github.com/the-omega-institute/trureturing-requests/issues/1568"}
取四个角点的标准 Gram 矩阵，让同一个未知置换作用于所有寄存器。制备相同的复纯态，要使某个 $A_4$ 不变二值测量在适当输入上探测到奇置换，最少需要两份。若效应矩阵只含实数，最少需要三份；若读数在四个角点的相位分别任意改变时都保持不变，最少需要六份。

设奇、偶两类等先验，每类中均匀抽取置换。两份相同纯态配合任意效应时，单次判断奇偶的最优成功率为 $2/3$。效应矩阵限于 $\mathbb Q(i)$ 时，$2/3$ 为严格上确界。任意有限份相同纯态都有正的最小误判率。分别制备两个不同的实纯态并作乘积输入，则能准确读出奇偶。
:::

::: {.proof #pf-klein64-phase-parity}
用 $m$ 份相同输入时，概率分子是关于 $z,\bar z$ 的双次数为 $(m,m)$ 的实值多项式。反过来，其系数给出对称张量上的厄米形式，乘以足够小的正有理数再加半个恒等算子即得二值效应。交替分子的每个非零单项式必须具有四个不同的指数行。在双次数 $(2,2)$ 上，交替分子都是 $D=\det[\mathbf1,z,\bar z,|z|^2]$ 的倍数，列中的幂逐项计算。对输入取共轭使 $D$ 变号。实值四次式 $iD$ 在 $(0,1,i,2)$ 处即可探测奇偶。实效应在输入取共轭时读数相同，故至少要三份。取 $\det[\mathbf1,z,\bar z^2,z^2\bar z]$ 的实部，在实输入上即得 Vandermonde 行列式，三份足够。各角相位可独立改变时只剩布居 $p_j=|z_j|^2$。任何关于布居的交替式都被 $\prod_{j<k}(p_j-p_k)$ 整除，该乘积本身给出六份输入上的对角观测量。[次数下界与构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433318006)

两份输入所在的角点模对称平方按分拆记号分解成 $2[4]\oplus2[31]\oplus[22]$。限制到 $A_4$ 后，只有最后一项分成两条受奇置换交换的特征直线。群平均后，奇、偶两态的迹距离是 $|p_+-p_-|$，其中 $p_\pm$ 是输入在这两条直线上的权重。用 Hadamard 坐标 $(t,x,y,w)$，其中 $t$ 为常值方向。对三种两两配对作离散傅里叶变换给出
$$
p_\pm=\tfrac13|x^2+\omega^{\pm1}y^2+\omega^{\mp1}w^2|^2\le\tfrac13,\qquad \omega=e^{2\pi i/3}.
$$
按角点次序制备 $(0,1,\omega,\omega^2)/\sqrt3$，得到的两个权重为 $1/3$ 与 $0$，故成功率为 $(1+1/3)/2$。达到等号的效应必须在一条特征直线上取一，在另一条上取零。固定 $i$ 而使 $\sqrt3$ 变号的域自同构交换这两条直线，因此 $\mathbb Q(i)$ 上无法取到等号。把最优效应稍移向 $I/2$，再在留出的谱间隙内以高斯有理数逼近矩阵元素，即可任意逼近上确界。[特征直线与最优测量](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433324988)

对归一化的 $z$，把 $\langle z,sz\rangle=1-|z_j-z_k|^2$ 在六个换位 $s=(jk)$ 上平均，得到 $(2+|\sum z_j|^2)/6$。选一个重叠至少为 $1/3$ 的 $s$，将每个偶置换 $g$ 与奇置换 $gs$ 配对。由迹距离的凸性及纯态距离公式，$m$ 份相同输入的误判率至少为 $(1-\sqrt{1-9^{-m}})/2$。要准确读出奇偶，可分别制备两条不同的 Hadamard 射线 $(1,1,-1,-1)/2$、$(1,-1,1,-1)/2$，并在 Hadamard 基下分别测量。两个有序结果确定三种两两配对所受的置换。每个角点换位都交换两种配对，故读出配对置换的符号即得输运的奇偶。[乘积制备与有限份误判下界](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433345298)
:::

::: {.theorem #thm-klein64-optimal-parity-exponent title="重复制备四角态的最优渐近误判率" status="written-proof" proof="pf-klein64-optimal-parity-exponent" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Optimal asymptotic error for repeated parity probes" request="https://github.com/the-omega-institute/trureturing-requests/issues/1568"}
在标准内积的 $\mathbb C^4$ 上，均匀抽取一次角点置换，让它作用在 $m$ 份相同的单位纯态上。记 $E_m$ 为联合测量猜错奇偶的最小概率，输入态也可随 $m$ 优化。设 $c$ 为区间 $(0.1184273103,0.1184273104)$ 内满足 $c(c+2)^3(1-c)^2+(c+1)^2=4c(c+2)^2$ 的唯一实根，则
$$
\lim_{m\to\infty}E_m^{1/m}=\delta^2\simeq 0.411328442,\qquad
\delta=\min_{\|\psi\|=1}\max_{g\in S_4\setminus A_4}|\langle\psi,g\psi\rangle|=\frac{2}{3+c}.
$$
:::

::: {.proof #pf-klein64-optimal-parity-exponent}
固定输入 $\psi$，选使重叠模最大的奇置换 $g$，记其重叠模为 $s$。把每个偶置换 $h$ 与 $hg$ 配对，两种输出在 $m$ 份上的重叠模为 $s^m$。迹距的凸性与两纯态的最小误判公式给出下界 $(1-\sqrt{1-s^{2m}})/2\ge s^{2m}/4$。反向取使 $s=\delta$ 的态，单位球的紧性保证它存在。从它的偶轨道中每条不同的射线各留一个代表。其 $m$ 次张量幂的 Gram 矩阵趋于单位阵，因为不同射线间的重叠模严格小于一。测量时投影到这些代表张量幂张成的空间，偶置换总能判对。当 Gram 矩阵最小特征值至少为 $1/2$ 时，用其逆矩阵计算投影，任一奇输出被误收的概率至多 $2\cdot12\,\delta^{2m}$。两类各占一半，故对充分大的 $m$ 有 $\delta^{2m}/4\le E_m\le 12\delta^{2m}$。[轨道与误判率](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433425344)

可直接制备达到 $\delta$ 的态。在前文的正交归一 Hadamard 基中，令 $b=1/(2+c)$，取
$$
\psi=\frac{(\sqrt{bc},\,u,\,\sqrt b,\,i\sqrt c)}{\sqrt{(1+b)(1+c)}},
\qquad u=\frac{1-c}{2\sqrt b}+i\frac{1-b}{2\sqrt c}.
$$
根方程给出 $|u|^2=1$。对任意单位输入，记常数方向的权重为 $a$，其余三个振幅为 $v_i$，$q_i=|v_i|^2$，并对循环指标令 $h_i=\operatorname{Re}(\bar v_jv_k)$。固定第 $i$ 条分拆方向的两个换位在其余两线上同号交换，两个四循环异号交换并翻转固定线。因此这两对置换各自最大的重叠模为
$$
a+q_i+2|h_i|,\qquad \sqrt{(a-q_i)^2+4(q_jq_k-h_i^2)}.
$$
将上式用于未归一振幅，再除以 $(1+b)(1+c)$。三个换位最大值的分子均为 $D=1+bc$。固定权重 $1,c$ 的四循环也取 $D$，固定权重 $b$ 的四循环的分子平方比 $D^2$ 小 $2(1-b)[1-c(b+2)]>0$。十二个奇置换的最大重叠模于是为 $D/[(1+b)(1+c)]=2/(3+c)$。[代数制备与逐项核算](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433468555)

全局下界用有理区间作计算机辅助书面证明。将三个归一权重排为 $x\le y\le z=1-a-x-y$，相对的三个实内积记为 $r,s,t$。改变振幅符号可令 $r,s\ge0$，所有重叠模的最大值保持不变。三个复振幅视为平面向量，其实 Gram 行列式 $G=xyz+2rst-xr^2-ys^2-zt^2$ 为零。取 $T=641348926/10^9>2/(3+c)$，在质量单纯形上以整数细分，用上面两道重叠界和 Gram 关系排除不可行盒。共核查 51,399 个盒，所有最大重叠不超过 $T$ 的点都满足 $(a,x,y)$ 与 $(33955,71932,286719)/10^6$ 的逐坐标距离至多 $4/10^6$。原 Gram 关系与重叠界还给出 $r,s,t$ 的有理包围区间。

在所得六维盒中，代数态使下列六个函数依次取到 $\delta,\delta,\delta,\delta,\delta^2,\delta^2$：
$$
a+x+2r,\quad a+y+2s,\quad a+z+2t,\quad a+z-2t,\quad
(a-x)^2+4(yz-r^2),\quad (a-z)^2+4(xy-t^2).
$$
附上 $G$ 作第七个函数。从代数态的坐标向任一最大重叠相等或更小的点作线段，沿线段平均这七行梯度。所得矩阵乘以端点位移，前六项非正，末项为零。对六维盒中各梯度分量作有理区间估计，逐行删去前六行之一形成的六个有向最大子式全为负。余子式给出七行间的线性关系，故前六项也都为零。又因矩阵满列秩，位移为零，得到全局最优值。固定版本的核验程序可复算根区间、全部细分与余子式符号。[全局证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433519325) · [有理区间核验程序](https://github.com/the-omega-institute/trureturing-experiments/tree/d7f8a99bc94072b6222755f24d8a07031e12305f/experiments/octarcon-parity-rate)
:::

### 全局平行的地址算子

固定四面体置换群 $S_4$ 的一个子群 $H$。全局平行算子沿覆盖曲面上的任何闭路输运后都必须恢复原值。这包括绕曲面生成元的回路和绕锥点的小回路。

::: {.theorem #thm-klein64-global-holonomy-spectrum title="有限覆盖的输运群与全局地址算子" status="written-proof" proof="pf-klein64-global-holonomy-spectrum" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Holonomy spectrum of Klein64 covers" request="https://github.com/the-omega-institute/trureturing-requests/issues/1551"}
在仅于四个锥点分歧、剩余输运群为 $H$ 的连通覆盖中，最小次数是 $[S_4:H]$。若 $s$ 为 $H$ 中的双换位个数，则每层负曲率原子总质量的最小值为 $8\pi-4\pi s/3$。同一个覆盖同时达到这两个最小值。剩余输运群相同的覆盖具有相同的全局平行算子维数。末列给出下文寄存器定理所确定的代数，其中 $M_j=M_j(\mathbb Q)$。

| $H$ 的共轭类型 | 最小次数 | $s$ | 全局维数 | 有理代数 |
| --- | ---: | ---: | ---: | --- |
| 平凡群 | 24 | 0 | 64 | $M_8$ |
| 一个单换位生成的群 | 12 | 0 | 40 | $M_6\times M_2$ |
| 一个双换位生成的群 | 12 | 1 | 32 | $M_4^2$ |
| $C_3$ | 8 | 0 | 24 | $M_4\times M_2(\mathbb Q(\sqrt{-3}))$ |
| $C_4$ | 6 | 1 | 16 | $M_2^2\times M_2(\mathbb Q(i))$ |
| 正则作用的 $V_4$ | 6 | 3 | 16 | $M_2^4$ |
| 两个不相交单换位生成的群 | 6 | 1 | 24 | $M_4\times M_2^2$ |
| 固定一个顶点的 $S_3$ | 4 | 0 | 20 | $M_4\times M_2$ |
| 作用于正方形的 $D_8$ | 3 | 3 | 12 | $M_2^3$ |
| $A_4$ | 2 | 3 | 8 | $M_2^2$ |
| $S_4$ | 1 | 3 | 8 | $M_2^2$ |
:::

::: {.proof #pf-klein64-global-holonomy-spectrum}
记穿孔曲面的满射输运为 $\rho:\Gamma\to S_4$。像为 $H$ 的覆盖子群包含在 $\rho^{-1}(H)$ 中，故覆盖必经过 $\rho^{-1}(H)$ 的余类覆盖。后者次数为 $d=[S_4:H]$，像恰为 $H$。锥点小回路 $b$ 在各层上作用为对合。固定层占 $s/3$，因为 $g$ 均匀遍历 $S_4$ 时，$g^{-1}bg$ 均匀遍历三个双换位。故每个底锥点的不同提升数等于对合的循环数 $d(1+s/3)/2$。再取 $m$ 重覆盖，每个中间点至多有 $m$ 个提升，按层数平均的提升个数不能增大。每个局部次数 $e$ 贡献负曲率质量 $3\pi e-2\pi$，在四个底锥点上求和即得最小质量公式。

两个四面体承载同一个四标号置换作用的两个副本。在地址有序对的每个轨道上，全局矩阵可独立指定一个有理元素。因此全局维数等于四标号有序对轨道数的四倍，即 $(4/|H|)\sum_{g\in H}|\operatorname{Fix}(g)|^2$，得到维数一列。非传递子群要么包含在某个顶点的稳定子群中，要么分别保持两对标号。传递子群的阶为 $4,8,12$ 或 $24$。四阶时为循环群或正则 $V_4$，八阶时为 Sylow 子群，十二阶时为指数二子群。由此穷尽表中各项。全部 64 个算子全局平行需要 24 层，而它们[跨过四个锥点延拓](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-cone-address-extension)只需两层。[余类覆盖与最小代价](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7431132622)
:::

::: {.corollary #cor-klein64-curvature-mass-count title="区分选胞概率所需的锥点曲率" status="written-proof" proof="pf-klein64-curvature-mass-count" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7439633604" request="https://github.com/the-omega-institute/trureturing-requests/issues/1551"}
在附录 J 的正交地址基中，设 $\rho$ 为八地址上的密度矩阵，读数为 $p_{ab}=|\rho_{ab}|^2/\operatorname{tr}(\rho^2)$。考虑只在原四个锥点处分歧的连通覆盖。把两个端点随输运同时置换以及交换端点所得的读数合为一类，并将其中的有序概率相加。要求至少能区分 $k$ 类时，每叶最小负锥曲率质量如下。

| 所需概率类数 | 每叶最小负锥曲率质量 |
|---|---|
| $1\le k\le12$ | $4\pi$ |
| $13\le k\le20$ | $20\pi/3$ |
| $21\le k\le36$ | $8\pi$ |

八个地址最多给出 $36$ 个含重复的无序对。给定有 $N$ 类的覆盖，即使限制到有理正定密度矩阵，类质量的仿射维数也恰为 $N-1$。
:::

::: {.proof #pf-klein64-curvature-mass-count}
令 $f(g)$ 为剩余单值群 $H$ 的元素 $g$ 固定的四面体角数。八地址上有 $2f(g)$ 个不动点。计入相等端点和被交换的两个端点，$g$ 固定的无序对数为 $2f(g)^2+f(g^2)$。对 $H$ 取平均即得 $N$。按上表的十一行依次得到 $36,24,20,14,10,12,16,13,9,6,6$。结合前述每叶曲率公式，三个下界分别由正则四元群、单个双换位生成的群和平凡群的陪集覆盖达到，叶数分别为 $6,12,24$。

若类质量的某个线性组合恒等于 $b$，用有理正定态趋近各基投影可见所有对角类的系数都是 $b$。对任意非对角类选代表 $(i,j)$，将 $I/8$ 改为 $I/8+t(E_{ij}+E_{ji})$，其中 $0<t<1/8$ 为有理数。纯度和该类未归一化质量都恰增 $2t^2$，故此类系数也是 $b$。归一化给出唯一的仿射约束。[计数、覆盖与曲率](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7439633604)

若总叶数 $D$ 已给定，就在上面的单值群表中只保留最小叶数整除 $D$ 且类数至少为 $k$ 的行，再取其中最小曲率代价。没有这样的行时，该叶数无法分辨所需类数。必要性来自陪集覆盖的因子分解，充分性来自[覆盖塔推论](#cor-klein64-cover-towers)。例如要区分十三类，四叶时最少需要 $8\pi$，六叶时只需 $20\pi/3$，五叶时无法实现。
:::

::: {.theorem #thm-klein64-even-address-commutant title="一个地址寄存器上的偶置换与全置换" lean="D5/S3/Geometry/UnitQuaternions/AlternatingAddressCommutant.alternating_commutes_iff"}
以同一方式重标两份四角坐标。八个地址上的有理矩阵与每个偶置换的输运矩阵交换，当且仅当它与全部四角置换的输运矩阵交换。
:::

::: {.theorem #thm-klein64-support-rank-covers title="用选胞概率的支撑判定密度秩" status="written-proof" proof="pf-klein64-support-rank-covers" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7439862778" request="https://github.com/the-omega-institute/trureturing-requests/issues/1551"}
在正交地址基中只记录哪些无序端点类的质量为正。对只在四个锥点处分歧的连通覆盖，能够由这种记录推出密度秩至少为 $r$ 的最小覆盖次数，当 $r=1,2,\ldots,8$ 时依次为 $1,1,3,4,6,12,24,24$。给定一种可行记录，从其最小秩到正对角类所含的地址总数之间的每个整数秩都能实现。

所需的每叶最小负锥曲率质量，在 $r=1,\ldots,4$ 时为 $4\pi$，在 $r=5,6$ 时为 $20\pi/3$，在 $r=7,8$ 时为 $8\pi$。固定叶数时，按上面单值群表的顺序，各群可迫使的最大秩下界为 $8,6,6,4,3,4,5,4,3,2,2$；只取指数整除叶数且能达到目标秩的行即可。例如秩四在四叶时需要每叶 $8\pi$，六叶时只需 $4\pi$。
:::

::: {.proof #pf-klein64-support-rank-covers}
把态写成八列的归一化 Gram 矩阵。秩一时所有非零列的内积均非零。秩至多二时，一条复直线只有一条正交线。因此非零列的正交图由孤立点和互不相交的完全二部图组成。反向给每个分支取一对新的有理正交直线，避开先前用过的方向及其正交线，孤立点再用一条新的直线，即可实现该图。对每个非空地址子集，按最小剩余地址递归枚举它孤立或属于哪一个二部图，删去正交边，再将正质量端点对投影到输运轨道。没有秩限制时，先选非空对角类，在其地址上对正定对角矩阵作小的对称扰动，便可独立选取连接这些地址的非对角类。

原曲面和二叶覆盖共有六类读数，$20$ 种可行支撑中有 $12$ 种能由纯态实现，全部能由秩至多二的态实现。三叶正方形群覆盖的 $136$ 种可行支撑中，$37$ 种能由纯态实现，$122$ 种能由秩至多二的态实现。其余 $14$ 种分别有显式三维整数 Gram 向量。例如要求每侧的相邻和对角顶点对都有正质量，跨侧只有相同角标有正质量。每侧至少占用三个角标。取一对内积非零的同角列。在二维中，两侧其余列必须分别位于对方该列的正交线上。这两条线不正交，必有一对异角跨侧内积非零。三维构造可在两侧同样三个连续顶点分别放置 Gram 矩阵为 $I+J$ 的基和它的对偶基，其中 $J$ 为全一矩阵。

次数至多三时，剩余单值群只可能是 $S_4,A_4,D_8$。四叶顶点稳定子有四个对角类，要求它们都为正且所有非对角类为零即迫使秩至少为四。若某个非对角类为正，在活动地址上取所需边的非零对称邻接矩阵，从对角减去其最小特征值，就得到奇异半正定矩阵，归一化后秩至多七。只有对角类时最小秩等于正对角轨道数，八个这样的轨道要求平凡单值群，其最小叶数为二十四。给允许地址中处于当前值域外的坐标向量添加正的坐标投影，每次秩增一且类支撑不变。

直和可实现两种支撑的并集。给第二个 Gram 矩阵乘以正有理数，避开会使所需非零项抵消的有限个值即可。对 $S_3,C_3,C_4$ 及正则 $V_4$，两个秩至多二的支撑取并，分别覆盖全部 $712,1368,264,1040$ 种可行支撑。对非传递 $V_4$，这样覆盖 $4680$ 种中的 $4616$ 种，再允许一个秩一的直和项便可覆盖全部。这些数可由上述秩二、秩一列表的逐位并集算出。小于十二的子群指数只有 $1,2,3,4,6,8$。

在六叶非传递四元群覆盖上，把两侧的角 $0,1$ 分别记作 $A,B$，两侧的角 $2,3$ 分别记作 $C,D$。要求 $B,C$ 内部的角对各有正质量；$A,B$ 之间及 $C,D$ 之间的匹配质量为正、错配质量为零；$A,C$、$B,C$、$B,D$ 三组间质量为零，而 $A,D$ 间有正质量。$B,C$ 各有两个非零列，且有跨侧列通过正交性区分这两列，所以各张成一个平面。两个平面互相正交。在四维中，$A$ 必落在 $B$ 平面，$D$ 必落在 $C$ 平面，与 $A,D$ 间的正质量矛盾。五维时可在两个正交平面各取一对互不正交的基向量，给 $A,D$ 取相应对偶基，再给全部对偶列加同一个第五基向量。在十二叶单换位覆盖上，六个正对角轨道且无非对角质量的记录迫使秩至少为六。

非平凡单值群下，每个支撑都可由秩至多六的态实现。在群中选一个素数阶置换，先取所选轨道的全部地址和边。若活动地址至多七个且有非对角边，上述奇异邻接构造即可；纯对角支撑每个正对角轨道只需一个地址。若八个地址全活动，对三循环可在两侧各删去一个被移动的顶点，每个端点对轨道都还留有代表。对对合，若某对互换地址之间的边不在支撑中，就可删除其中一个地址，归结为七地址情形。否则，每个互换对的内部边都须保留。在实对称不变邻接矩阵中，把每对互换地址分解为对称与反对称坐标。两块对应的对角元 $p_i,m_i$ 可独立调整，原对角元和内部边分别是 $(p_i+m_i)/2$、$(p_i-m_i)/2$。选两个不同互换对 $i,j$，正块除 $p_i$ 外的对角取 $L+1$，负块除 $m_j$ 外的对角取 $L$。在每一块，令例外对角元为 $b^TM^{-1}b$，其中 $b$ 是与其余坐标的耦合向量，$M$ 是余下主子矩阵。取足够大的 $L$，两块都半正定且奇异，两例外值均为 $O(1/L)$，所有 $p_k\ne m_k$，故支撑保持且零空间至少二维。平凡单值群可用对角态分别实现最小秩七和八。

在 $C_4$ 上，取一个纯态支撑与一个秩至多二的支撑的并，已覆盖全部 $264$ 种记录。$C_3,S_3$ 各有四个对角轨道。对正则 $V_4$，要求两侧分别恰有两种非零角差，跨侧质量全为零。四元群的角标子集只能给出零种、一种或三种非零差，因此两侧各需至少二维，且互相正交。对单个双换位，把四个同步互换对记作 $A,B,C,D$。要求 $B,C,D$ 各有正内部边且三组互相正交，$A$ 与各组之间只有匹配边为正。这就迫使三个互相正交的平面；在三平面各取不正交的基，再把三组对偶基的对应向量相加作为 $A$ 的两列，即可实现。代入各群的曲率代价和覆盖塔定理得到上述最小值。 [证明与计数](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7439862778) · [整数见证与复算程序](https://github.com/the-omega-institute/trureturing-experiments/tree/5f9ab447786fe59cb6fc8ca27809ddeb4ee361ed/experiments/klein64-address-supports)
:::

::: {.theorem #thm-klein64-address-register-recovery title="从地址寄存器恢复输运群" status="written-proof" proof="pf-klein64-address-register-recovery" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Recovering holonomy from address registers" request="https://github.com/the-omega-institute/trureturing-requests/issues/1568"}
记四个角标的空间为 $U=\mathbb Q^4$，两个对跖配对的四面体合成 $W=U\oplus U$。角标置换在两个直和项上作相同的置换。上表十一类子群给出十种有理代数 $\operatorname{End}_H(W)$ 的同构类型，仅 $A_4$ 与 $S_4$ 同型。在已标记的角标基底中，该代数在 $S_4$ 共轭作用下的逐点稳定子就是 $H$，唯一例外是 $A_4$ 的稳定子扩大为 $S_4$。若两个寄存器同步经历同一置换，$\operatorname{End}_H(W^{\otimes 2})$ 的逐点稳定子总是恰好等于 $H$。

在适当选择的相同实纯态制备上，固定的 $A_4$ 不变二值测量可以通过输出概率的变化探测奇输运。允许使用两个四面体时恰需两份输入，只占用一个四面体时恰需三份。
:::

::: {.proof #pf-klein64-address-register-recovery}
将有理置换模 $U$ 分解，再把各重数加倍。对 $C_3$，三循环给出单因子域 $\mathbb Q(\sqrt{-3})$。对 $C_4$，正则模分解成两条有理直线与 $\mathbb Q(i)$。正则四元群有四个有理特征。非传递四元群有两个常值方向及两个不同的符号特征。对正方形群，常值方向、绕正方形交替变号的直线及正方形的二维平面是两两不等价的绝对不可约项。对 $A_4$ 和 $S_4$，则只有常值直线和绝对不可约的三维零和空间。在各重数空间取自同态代数得到表中各项；单因子及其中心区分了十种类型。

置换固定每个矩阵当且仅当它保持每个角标有序对轨道。对角轨道首先区分角点轨道，立即得到平凡群、单换位群、非传递四元群和顶点稳定子。对双换位，还须保持两个二点轨道之间的配对。对 $C_3,C_4$ 须保持有向循环，对正则 $V_4$ 须保持所有群差，对 $D_8$ 须保持正方形的边。这些条件分别恢复原群。$A_4,S_4$ 在四点上都二重传递，只有相等与不等两种有序对轨道。

两个寄存器的矩阵有四个角标指标。固定各指标所属的四面体，取 $(1,2,3,4)$ 的 $H$ 轨道的指示矩阵。保持这个轨道的置换在全部四个角点上与某个 $H$ 元素一致。故固定代数确定了已标记的群。其维数为 $16|H|^{-1}\sum_{g\in H}|\operatorname{Fix}(g)|^4$，对 $A_4,S_4$ 分别为 $352,240$。一个四面体上的带符号形式 $E_{(a,b),(c,d)}=\varepsilon_{abcd}$ 也可区分这两个群。交换两对指标保持其符号，每个奇置换则令其变号。将该形式在其余坐标上延拓为零。若 $G$ 是正定不变的地址 Gram 矩阵，对应的自伴观测量为 $(G\otimes G)^{-1}E$。

在这个四面体上制备相同的 $u\otimes u$ 时，$E$ 的读数为零。对一般实地址射线 $w=(x,y)$，取四次式
$$
F(x,y)=\det[\mathbf 1,x,y,x\circ y],
$$
其中 $\circ$ 表示逐项相乘。置换角标即置换行。在 $x=(0,0,1,1)$、$y=(0,1,0,1)$ 处行列式为 $-1$。只占用一个四面体时，其四个振幅的任何交替多项式在各超平面 $x_a=x_b$ 上均为零，故被六次 Vandermonde 多项式 $\prod_{a<b}(x_a-x_b)$ 整除。对 $m$ 份相同实输入，$A_4$ 不变效应的期望值之奇部具有 $2m$ 次分子和不变分母 $(w^TGw)^m$。因此单一四面体上 $m\ge3$，取互异振幅并使用 Vandermonde 多项式即达下界。允许使用两个四面体时，单份的两个交换子代数相等，仍无法区分奇偶。

对上述任一个能探测奇偶的多项式，作对称极化得到 $m$ 个寄存器上的有理对称形式 $S$，其在 $w^{\otimes m}$ 上的取值即原多项式，奇置换使其变号。物理观测量 $O=(G^{\otimes m})^{-1}S$ 自伴，取足够小的正有理数 $\lambda$ 即得效应 $(I\pm\lambda O)/2$。对上述制备，奇输运交换两个结果的概率。[标架算子与实纯态证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433158794) · [物理 Gram 形式](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-cone-address-extension)
:::

对 $n$ 个角点、每点 $r$ 个标记坐标，设 $d_r(n)$ 是 $r$ 变量中 $n$ 个互异单项式的最小总次数。要用相同实输入的测量概率恢复任意标架子群，最坏情形恰需 $\lceil d_r(n)/2\rceil$ 份。[一般判据与证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433194678)

### 要求覆盖在原曲面上正规时，曲率代价怎样变化？

在正规覆盖中，同一个底面顶点的所有提升都有相同的局部次数 $e_i$，它们的负锥曲率绝对值平均到每层为 $3\pi-2\pi/e_i$。因此，要求甲板变换在各层上传递作用会改变最优值。例如，要同时保留完整展开输运群 $S_4$ 和外围群 $V_4$，八层时每层至少需要 $11\pi/2$，二十四层时最小值降为 $5\pi$。

::: {.theorem #thm-klein64-regular-cost title="正规覆盖的最优曲率代价" status="written-proof" proof="pf-klein64-regular-cost" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Optimal curvature of regular covers" request="https://github.com/the-omega-institute/trureturing-requests/issues/1558"}
对在原克莱因瓶上正规的覆盖，可实现的群对为 $(1,1)$ 以及 $H\in\{V_4,A_4,S_4\}$、$N\in\{1,V_4\}$ 的 $(H,N)$。除 $(S_4,V_4)$ 且次数能被四整除外，每对群的每层最小负锥曲率质量，都能在其最小次数的任意正整数倍上由正规覆盖达到。

对这个例外群对，写 $D=2^k n$，其中 $n$ 为奇数且 $k\ge2$。每个最优正规覆盖恰在一个底面顶点处分歧。其每层代价为 $6\pi-2\pi/e$。这里 $e$ 取遍所有 $D$ 阶群的生成对 $x,y$ 来求，是在没有二值特征把 $x,y$ 同时映为一的条件下，$x^2y^2$ 的最小阶。若 $n=1$，代价为 $6\pi-4\pi/2^k$。若 $k=2$，任意奇数 $n$ 的代价均为 $5\pi$。以下混合次数有显式算术判据。

| $2^k$ | 使代价为 $5\pi$ 的条件 | 其余奇数 $n$ 的代价 |
| ---: | --- | ---: |
| $8$ | $\gcd(n,21)>1$ | $11\pi/2$ |
| $16$ | $\gcd(n,105)>1$ | $23\pi/4$ |
| $32$ | $\gcd(n,3255)>1$ | $47\pi/8$ |
:::

::: {.proof #pf-klein64-regular-cost}
正规覆盖子群使 $H,N$ 均正规于 $S_4$，且 $N\le H\cap V_4$，从而只剩上述七对。对 $N=V_4$，取等的无分歧覆盖来自闭克莱因瓶群 $aba^{-1}=b^{-1}$。子群 $\langle a^{2m},b^3\rangle$ 和 $\langle a^{2m},b\rangle$ 分别给出 $H=V_4,A_4$。对 $H=S_4$，正规子群须含一个反定向元素，它与 $b$ 的交换子给出 $b^{\pm2}$。水平指数是奇数，竖直指数整除二。相应次数都由 $\langle a^i,b^j\rangle$ 实现，其中 $i$ 为奇数且 $j=1,2$。

对 $N=1$，四个局部次数均须为偶数，全为二时取到最小代价。对 $H=1$，在展开输运的核上再取水平指数模 $2m$ 的核。水平指数在展开核上的像是 $2\mathbb Z$，因为对应循环商是 $S_4$ 的商，且模二给出定向特征。这给出 $24m$ 层。对另三个 $H$，将 $S_4/H$ 商与一个 $2m$ 阶二面体群商合用。在二面体因子把两个交叉帽生成元映为单位元，把四个子午圈依次映为两个相邻反射，每个重复两次。子午圈的第一坐标平凡，第二坐标生成整个二面体因子。该二面体表示的核含一个反定向交叉帽，它的展开像正规于 $S_4$，故是整个 $S_4$。再取第一坐标的核，展开像恰为 $H$。[正规覆盖的构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432263839)

对 $(S_4,V_4)$，若至少两个底点分歧，代价已不低于 $6\pi$。取 $D$ 阶循环群，将交叉帽映为 $1,n-1$，将唯一分歧顶点的子午圈映为 $-2n$。它的阶为 $2^{k-1}$，定向特征不能经此群分解，代价严格低于 $6\pi$。恰有一个底点分歧时，曲面关系用两个交叉帽决定子午圈。定向特征经甲板群分解，当且仅当有二值特征把两个交叉帽都映为一。否则核的展开像是含奇置换的正规子群，故是整个 $S_4$。其余三条无分歧子午圈正规生成 $V_4$。这就证明了有限极小值公式。若甲板群有 $2^k$ 阶商，在此商中，二生成的非循环二群的两个生成元模平方和交换子后线性无关，从而定向特征会经此商分解。因此该商须为循环群，两个交叉帽的指数奇偶不同，使子午圈的阶为 $2^{k-1}$ 的倍数。

在表中每一行，最大公因数条件所用常数的素因数恰为 $|\operatorname{GL}(k,2)|$ 的奇素因数。在互素情形中，甲板群在任一二子群上诱导的自同构群都是二群，因为在二元 Frattini 商上的作用之核具有二幂阶，而商空间维数至多为 $k$。Frobenius 正规补定理给出一个奇数阶正规子群，对应商的阶为 $2^k$。于是上段论证给出了表中的最小值。[David A. Craven《The Theory of Fusion Systems》定理 1.12](https://assets.cambridge.org/97811070/05969/excerpt/9781107005969_excerpt.pdf#page=8)

若有公共奇素因数 $p$，令 $f=\operatorname{ord}_p(2)$。令 $C_n$ 的生成元在加法群 $V=\mathbb F_{2^f}$ 上乘以一个 $p$ 阶元素 $z$。两个交叉帽 $(0,1),(1,-1)$ 生成 $V\rtimes C_n$，其平方之积是非零平移 $z^2+z$。该群的交换化具有奇数阶。若 $k-f\le2$，再直乘 $2^{k-f}$ 阶循环因子，使两个交叉帽在此因子上的坐标为 $1,0$，外围元素仍为二阶，定向特征不能分解。只有 $k=5,p=3$ 需换用另一构造。令 $C_n$ 的生成元 $t$ 在 $Q_8$ 中循环置换 $i,j,k'$，令 $s$ 生成 $C_8$。在 $((Q_8\rtimes C_n)\times C_8)/\langle(-1,s^4)\rangle$ 中取 $(t,s),(it^{-1},1)$。由 $n$ 为奇数且共轭元生成 $Q_8$，它们生成全群。平方之积提升为 $(-i,s^2)$，取商后是非平凡二阶元。所有二值特征在四元数因子和奇阶循环因子上都平凡，故定向特征不能分解。这些构造都达到统一下界 $5\pi$。[算术构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432312269) · [四元数构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432349303)
:::

::: {.corollary #cor-klein64-odd-part-saturation title="固定奇数部分时的最终曲率成本" status="written-proof" proof="pf-klein64-odd-part-saturation" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Eventual regular curvature at fixed odd part" request="https://github.com/the-omega-institute/trureturing-requests/issues/1558"}
设 $D=2^k n$，其中 $n$ 为奇数。记 $C_k(n)$ 为在原克莱因瓶上正规、保留完整输运 $S_4$ 和惯性 $V_4$ 的 $D$ 层覆盖中，每层负曲率质量的最小值。固定 $n>1$，则对所有充分大的 $k$，均有 $C_k(n)=5\pi$。若 $3\mid n$，从 $k=2$ 起即取等。若 $7\mid n$，从 $k=3$ 起即取等。若 $5\mid n$，从 $k=4$ 起即取等。对任一素因子 $p\ge5$，令 $f=\operatorname{ord}_p(2)$、$h=\max(1,f-3)$，则 $k\ge f+\lfloor(ph/2)\log_2(2p)\rfloor$ 是充分条件。例如 $p=11$ 时，$k\ge181$ 即可。一般 $n$ 的最早永久取等指数仍待确定。对于 $n=1$，$k\ge2$ 时有 $C_k(1)=(6-2^{2-k})\pi\longrightarrow6\pi$。
:::

::: {.proof #pf-klein64-odd-part-saturation}
由[前一定理](#thm-klein64-regular-cost)，只需在一个底面顶点实现分歧指数二。以 $x,y$ 表示两个叉帽生成元；其余三个底面顶点的外围元取恒等，第四个为 $c=(x^2y^2)^{-1}$。以下曲面同调格构造使 $y$ 的阶为奇数，故把两个叉帽都送到 $1\in C_2$ 的定向特征不能经甲板群分解。覆盖子群的输运像正规且含奇置换，因而等于 $S_4$；未分歧的三个标记顶点给出 $V_4$ 惯性。

先取 $n=p$ 为奇素数。在 $G_0=\mathbb F_{2^f}^+\rtimes C_p$ 中，让 $t$ 按阶为 $p$ 的域元素 $\alpha$ 作用，取 $x=t,\ y=vt^{-1}$，其中 $v=1$ 是平移向量。$xy$ 的共轭生成平移群，$x,y$ 均为 $p$ 阶，而 $x^2y^2$ 是非零平移。对 $p=3$，保留关系 $y^3=c^2=1$ 得到有二阶、三阶锥点的实射影平面的轨形群。其到 $A_4=G_0$ 的核 $K$ 无挠，欧拉示性数为 $12(1/2+1/3-1)=-2$。核中的 $x^3$ 反向，所以这是非定向四亏格面群。其阿贝尔化 $H$ 的自由商 $L$ 秩三，挠子群为 $C_2$。对 $r\ge1$，在 $2^rL/2^{r+1}L$ 中取 $A_4$ 模的组成列。简单因子维数只可能为一或二，因为正规二子群在简单二元模上作用平凡，剩下的是 $C_3$ 模。对每个中间格 $J\subset 2L$，它在 $H$ 中的全原像与它在 $2H\simeq2L$ 中的原像，指数恰差一倍。两种取法把每次至多二的指数幂跳跃填满，从 $k=5$ 起每个整数都出现。初始 $k=2,3,4$ 可由 $A_4$ 分别附加平凡群、$C_2$、$C_4$ 实现，把附加生成元赋给 $x$。

对 $p\ge5$，再加 $x^p=1$，得到有向 $(p,p,2)$ 三角群。三个锥点的阶在 $G_0$ 中都保持，所以其核 $K$ 是有向闭面群，一阶同调秩为 $b=2+2^{f-1}(p-4)$。当 $p=7$ 时，在每个二进同调层取组成列，简单因子维数只可能为一或三。每个所得商仍有七阶 $x,y$；给 $x$ 附加 $C_2$ 或 $C_4$ 生成元可把二指数再加一或二，$x^7$ 生成整个附加因子且 $c$ 仍为二阶。因此从 $k=3$ 起每个指数均可实现。[三与七的覆盖构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432446094)

一般地写 $V=\mathbb F_{2^f}^+$、$L=H_1(K;\mathbb Z_2)$，此处系数为二进整数。$L\otimes\mathbb Q_2$ 中 $V$ 的不变空间为零：中间的 $C_p$ 覆盖只在两个 $p$ 阶点全分歧，其紧化是球面，其余锥点只有有限阶，故轨形群的一阶有理同调为零。非平凡符号特征在 $t$ 下分成 $(2^f-1)/p$ 个轨道，每个轨道内重数相同，各轨道的平均重数为 $b/(2^f-1)>(p-4)/2$。因 $h\le p-4$，重数最大的两个轨道足以选出 $h$ 个秩 $p$ 的直和项。若只有一个轨道，由 $b/p\ge2^{f-1}/5$ 知其重数 $b/p\ge\max(1,f-3)$。沿每个轨道搬运特征空间的基，等变投影到选出的 $h$ 项。$L$ 的像 $L'$ 的秩为 $r=ph$，至多含 $2p$ 个不同特征。整同调的像稠密，故满射到 $L'$ 的每个有限商。

令 $M$ 为 $L'$ 中各整特征格之和，其正秩记为 $m_j$，写 $[L':M]=2^s$。沿 $V$ 的一组基依次按对合分裂。一次分裂的两个特征空间秩若为 $u,v$，原格模两个整特征格之和可经投影嵌入任一侧的半格模整格，故这一步的指数幂至多为 $\min(u,v)$。二元熵给出 $2\min(u,v)\le(u+v)\log_2(u+v)-u\log_2u-v\log_2v$，其中 $0\log_2 0=0$。沿分裂树求和时中间项抵消，再用至多 $2p$ 个特征的熵上界，得到
$$
s\le\tfrac12\bigl(r\log_2 r-\sum_jm_j\log_2m_j\bigr)\le\tfrac{ph}{2}\log_2(2p).
$$

沿轨道搬运整基，使 $M$ 分解为 $h$ 个秩 $p$ 的块，每块模二是正则 $C_p$ 模。把一块缩放 $2^a$，指数幂增加 $pa$。在该块的下一模二层可取 $j$ 个维数为 $f$ 的非平凡因子，其中 $0\le j\le(p-1)/f$，还可独立地在 $h$ 块中的任意 $i$ 块选取平凡因子。这些不变格拉回给出三角群的正规子群。附加 $C_2$ 或 $C_4$ 又可增加一或二。因为 $h+2\ge f-1$，增量 $jf+i+\{0,1,2\}$ 覆盖从零到 $p-1$ 的全部余数，得到所有 $k\ge f+s$。最后对 $p\mid n$，把所得商的生成元与 $C_n$ 中的 $1,-1$ 配对。$y^p$ 生成 $C_n\to C_p$ 的核，故得到阶恰为 $2^kn$ 的纤维积，外围元仍为二阶。[任意奇数部分的阈值证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432463831) · [多项式上界](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432595249)

对 $p=5$，选出的块恰有五条特征直线。五个特征张成 $V$ 的四维不可约对偶空间且其和为零，所以 $V$ 可实现全部偶数次坐标变号。标量 $-I$ 保持 $L'$，故每个单独坐标的变号也保持 $L'$。以恒等减去该变号，可见 $L'$ 的每个坐标投影乘二后都落在 $M$。因此 $L'/M\subseteq(\tfrac12 M)/M\simeq\mathbb F_2^5$。像中若含单位向量，相应直线上的整特征格便可扩大，矛盾。故 $s\le4$，从 $k=8$ 起均可取等。前述仿射构造给出 $k=4,5,6$。

对 $k=7$，取 $32$ 阶群 $E$，由四个对合 $e_0,\ldots,e_3$ 和中心对合 $\varepsilon$ 生成，$i\ne j$ 时 $e_i e_j=\varepsilon e_j e_i$。标准形 $\varepsilon^a\prod_i e_i^{b_i}$ 相乘时的中心修正为 $\sum_{i>j}b_i b'_j\bmod2$。乘积 $e_4=e_0e_1e_2e_3$ 也是对合，与前四个交换时均产生 $\varepsilon$，故循环置换五个 $e_i$ 保持全部关系，包括 $\prod_{i=0}^4 e_i=1$。用 $C_n$ 的生成元 $t$ 实现这一作用，以 $z$ 生成 $C_8$。在 $2^7n$ 阶群 $((E\rtimes C_n)\times C_8)/\langle(\varepsilon,z^4)\rangle$ 中取 $x=(t,z)$、$y=(e_0t^{-1},1)$。因 $n$ 为奇数，$x^n$ 生成最后一个循环因子，再由 $t$ 共轭得到全部 $e_i$。平方乘积提升为 $(e_2e_1,z^2)$，其像非平凡，平方恰为 $(\varepsilon,z^4)$。任一到 $C_2$ 的特征杀去换位子 $\varepsilon$ 和奇阶元 $t$。五个 $e_i$ 的像相同，而乘积为一迫使该像为零，故 $y$ 的像为零，定向特征不能下降。唯一有分歧的外围元阶为二，于是取到 $5\pi$。[奇数部分含五的构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432640500)
:::

### 达到下界之后，最小值还会上升吗？

取次数 $31\cdot2^k$。当 $k=7,8,9,10$ 时，每层最小负曲率质量依次为 $5\pi,11\pi/2,23\pi/4,5\pi$。因此，求出第一次达到 $5\pi$ 的指数以后，还要另外判定它是否在所有更大指数上保持。

::: {.corollary #cor-klein64-curvature-rebound title="梅森素数奇部上的曲率回升" status="written-proof" proof="pf-klein64-curvature-rebound" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Curvature rebound at Mersenne odd parts" request="https://github.com/the-omega-institute/trureturing-requests/issues/1558"}
设 $p=2^f-1$ 为素数，$f\ge3$ 为奇数。考虑在原克莱因瓶上正规、展开输运群为 $S_4$、外围群为 $V_4$ 的覆盖。在次数 $2^k p$、$f\le k<2f$ 时，每层最小代价为 $6\pi-2\pi/e$，其中 $e=\max(2,2^{k-f-1})$。在 $k=2f$ 时最小值为 $5\pi$。
:::

::: {.proof #pf-klein64-curvature-rebound}
由 Sylow 同余，$2^k p$ 阶甲板群 $G$ 的 Sylow $p$ 子群个数为一或 $2^f$。前一情形给出 $2^k$ 阶商，故单个底点分歧时外围元素的阶至少为 $2^{k-1}$。后一情形中，一个 Sylow 子群 $P$ 在共轭作用中只固定自身，且循环置换另外 $p$ 个点。因此该作用二重传递。由 Burnside 两素数定理，忠实置换像可解。其极小正规子群是初等阿贝尔群，且传递地作用，因而正则并同构于 $V=\mathbb F_2^f$。点稳定子嵌入 $\operatorname{GL}(V)$ 并正规化 Singer 循环群 $P$。这个循环群的线性正规化子由有限域的标量乘法和 Frobenius 幂组成，阶为奇数 $pf$。因此忠实像为 $V\rtimes P$。

作用之核 $K$ 的阶为 $2^{k-f}$，其 Frattini 商维数小于 $f$，故 $P$ 在 $K$ 上作用平凡。令 $L$ 为 $V$ 的原像，$M=[L,P]$。则 $M$ 满射到 $V$，与 $K$ 可交换，且 $L=MK$。$M$ 的交换子在 $V$ 上诱导一个 $P$ 不变交替配对，取值于 $K$ 的中心二阶元和单位元。特征指数在模 $p$ 下形如 $2^j$，其中任意两个都不互为相反数，故配对为零。因此 $M$ 阿贝尔。由 $M=[M,P]$，$P$ 的一个生成元在 $M$ 上的作用减去恒等是双射，故 $M\cap K=1$，得到 $G=(V\rtimes P)\times K$。在 $K$ 上应用二群奇偶判据，即得外围元素阶的下界。取循环群 $K$，给 [@thm-klein64-regular-cost] 的两个仿射生成元附加一个生成元和零作为坐标，便达到下界。

若 $k=2f$，取两个不同构的 $f$ 维不可约二元 $C_p$ 模；这样的模有 $(p-1)/f\ge2$ 个。在它们的直和上取仿射作用，用循环指数写两个交叉帽为 $(0,1),(v,-1)$，其中 $v$ 在两个直和项上的分量都非零。两极小多项式互素，故 $v$ 的轨道张成整个直和。两个生成元的平方之积是非零二阶平移，两个交叉帽都是奇阶，另三条子午圈取单位元。这就达到下界。[群分类与取等覆盖](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433013111)
:::

::: {.theorem #thm-klein64-mersenne-permanent title="梅森奇因子的永久曲率阈值" status="written-proof" proof="pf-klein64-mersenne-permanent" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Earliest permanent curvature floor at a Mersenne odd part" request="https://github.com/the-omega-institute/trureturing-requests/issues/1558"}
设 $p=2^f-1$ 为素数，$f\ge5$。对原 Klein 瓶上的正规覆盖，要求完整输运 $S_4$ 和局部惯性群 $V_4$。在次数 $2^kp$，每层最小负曲率质量从 $k=2f$ 起恒为 $5\pi$，且这是最早的永久阈值。例如 $p=31$ 时阈值为 $10$。若 $n$ 是 $p$ 的奇倍数，则 $k\ge 2f$ 时次数 $2^kn$ 也达到 $5\pi$。
:::

::: {.proof #pf-klein64-mersenne-permanent}
要在每一档构造一组甲板变换，使唯一非平凡的周边元恰为二阶。取交叉帽生成元 $x,y$，令 $w=x^2y^2$。在 $\Delta=\langle x,y\mid x^p=y^p=w^2=1\rangle$ 中，平方在各个 $p$ 阶循环群内可逆，故这是 $(p,p,2)$ 三角群。将 $x,y$ 送到 $C_p$ 中的 $1,-1$。核 $K$ 对应的球面有 $p$ 个二阶锥点，锥生成元的乘积为一。模二 Frattini 商 $K/(K^2[K,K])$ 因而是维数 $p-1$ 的增广模，$C_p$ 循环置换所有锥点。由于 $2$ 模 $p$ 的阶为 $f$，每个非平凡单模各出现一次，维数都为 $f$。令 $F=\mathbb F_{2^f}$，取 $p$ 阶元 $\alpha$。以乘法 $\alpha,\alpha^{-1}$ 给出的单模 $U,U^*$ 不同构，因为 $f$ 为奇数。

先构造一串二群 $A_i$。在 $K$ 的 pro-$2$ 完备化中取一个词，使其 Frattini 像恰在 $U,U^*$ 两个分量上非零。两个极小多项式互素，所以该向量的循环轨道张成 $U\oplus U^*$。商去该词的 $p$ 个旋转像的闭正规闭包，所得 $A$ 的生成秩为 $d=p-1-2f$。球面表示消去最后一个锥生成元后只需 $p$ 个平方关系，加上这批词至多有 $2p$ 个关系。对 $f\ge5$ 有 $p\ge4f+3$，故 $d^2\ge(p+1)^2/4>8p$。Golod–Shafarevich 不等式给出 $A$ 无限。其下指数二中心列给出共尾的有限商，在每步有限半直积中取主列细分。每个二群主因子都是初等阿贝尔群。正规二群在其上的不动点非零，且不动子空间在整个半直积下不变，故作用经过 $C_p$。于是 $u_i=\log_2|A_i|$ 从零无界上升，每步增加 $1$ 或 $f$。所有 $A_i$ 的 Frattini 商都是 $A$ 的 Frattini 商的商模，它们的单因子均在 $U,U^*$ 以外。[Ershov 的 Golod–Shafarevich 不等式，定理 3.4(a)](https://arxiv.org/pdf/1206.0490#page=13)

再构造连续 $f$ 档的二群 $B_j$。给 $F^3$ 赋予 Heisenberg 乘法
$$
(a,b,c)(A,B,C)=(a+A,b+B,c+C+aB).
$$
换位子张成整个中心 $(0,0,F)$，Frattini 商为前两个坐标。令 $t$ 在三坐标上分别乘 $\alpha,\alpha^{-1},1$。在半直积中取 $x=t,\ y=(1,1,c)t^{-1}$。其 $p$ 次幂 $y^p$ 在中心，调节 $c$ 可令 $y^p=1$，因为 $p$ 为奇数。$yx$ 的循环轨道张成整个 Frattini 商，故这两个元素生成半直积。$w$ 的前两个坐标为 $\alpha^2+\alpha,\alpha^{-2}+\alpha^{-1}$，所以 $w^2$ 的中心坐标为非零元 $\alpha+\alpha^{-1}$。在中心商去一个包含此元的子空间，可让余下中心的维数取遍 $j=0,\ldots,f-1$。$w$ 在所得商中恰为二阶，二群核 $B_j$ 的阶为 $2^{2f+j}$，其 Frattini 商为 $U\oplus U^*$。

用同一对 $x,y$ 将 $K$ 映入 $A_i\times B_j$。其像满射到两个因子，且在共同的 $x$ 作用下不变。若像为真子群，Goursat 引理给出两个有限二群的非平凡公共商，商同构与 $x$ 可交换。这个公共商有非零 Frattini 商，须同时为两边 Frattini 商的商模，而两边无共同单因子。故核的像是整个直积。得到的甲板群阶为 $2^{u_i+2f+j}p$，$w$ 恰为二阶，两个交叉帽均为奇数阶。由本节的单分歧点判据，此群实现 $5\pi$。各区间 $[2f+u_i,3f-1+u_i]$ 的起点之差至多为 $f$，覆盖所有 $k\ge2f$。前一推论在 $k=2f-1$ 给出严格大于 $5\pi$ 的值，故阈值精确。对 $p\mid n$，将生成元与 $C_n$ 中的 $1,-1$ 配对，提升后的 $y^p$ 生成 $C_n\to C_p$ 的核，周边仍为二阶。[构造与阈值证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433808504) · [奇倍数提升](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432463831)
:::

::: {.corollary #cor-klein64-prime-pair-curvature title="两组二元表示给出的永久曲率界" status="written-proof" proof="pf-klein64-prime-pair-curvature" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7434741756" request="https://github.com/the-omega-institute/trureturing-requests/issues/1558"}
设 $p$ 为奇素数，$f=\operatorname{ord}_p(2)$，$d=p-1-2f>0$ 且 $d^2>8p$。对每个含因子 $p$ 的奇数 $n$，在原 Klein 瓶上正规、保留 $(S_4,V_4)$ 的 $2^k n$ 次覆盖中，只要 $k\ge2f$，每层最小负曲率质量就等于 $5\pi$。例如取 $p=73,89,109,113$，充分指数分别为 $18,22,72,56$。当奇数部分恰为所列的素数时，下文定理给出这些指数的最小性。
:::

::: {.proof #pf-klein64-prime-pair-curvature}
沿用上一证明的三角群及其指标 $p$ 的核。从 $p$ 个锥点的二元增广模中选两个不同的单模 $U_1,U_2$。当 $f$ 为奇数时选互为对偶的两个模。除去在这两模上生成的一个向量的循环轨道，所得 pro-2 群的生成秩为 $d$，关系数至多为 $2p$。条件 $d^2>8p$ 保证此群无限。沿用上面的主因子列得到指数增量为 $1$ 或 $f$ 的有限商核 $A_i$。它们的 Frattini 商均不含所选的两个单模。

还需构造二阶分歧、核的阶为 $2^{2f+j}$ 的商，其中 $0\le j<f$。当 $f$ 为奇数时，上面的 Heisenberg 群取任一 $p$ 阶域元素 $\alpha$ 即可。现在设 $f=2s$，置 $q=2^s$、$F=\mathbb F_{q^2}$ 和 $\bar a=a^q$。因 $2^s\equiv-1\pmod p$，可在范数一子群中从所选的两个 Frobenius 轨道各取一个 $p$ 阶元 $\alpha_i$。取群
$$
 B=\{(a,z)\in F^2:z+\bar z=a\bar a\},\qquad
 (a,z)(b,w)=(a+b,z+w+\bar a b).
$$
其中心为 $(0,\mathbb F_q)$。平方映射给出 $(0,a\bar a)$，由域范数满射知中心就是 Frattini 子群。在两份 $B$ 上让 $t$ 分别作用为 $(a,z)\mapsto(\alpha_i a,z)$。取 $x=t$、$y=g t^{-1}$，其中 $g$ 的两个 $a$ 坐标均为一。$y^p$ 落在中心，调整 $g$ 的中心坐标可令 $y^p=1$。$yx$ 的轨道张成 $U_1\oplus U_2$，故 $x,y$ 生成整个半直积。$x^2y^2$ 的两个首坐标分别为 $\alpha_i^2+\alpha_i$，故其平方是联合中心内的一个非零向量。此中心的二元维数为 $f$，将该向量消去后可让剩余维数等于任意 $j=0,\ldots,f-1$。所得外围元恰为二阶。与 $A_i$ 按共同的 $C_p$ 商配对，两边 Frattini 商没有共同单因子，故所得核为直积。连续 $f$ 个指数遂填满相邻 $A_i$ 之间的间隙。奇数倍的提升沿用前述循环群构造。[一般素数的构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7434741756)
:::

::: {.theorem #thm-klein64-prime-window title="素数奇部的首段曲率" status="written-proof" proof="pf-klein64-prime-window" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Curvature in the first prime representation interval" request="https://github.com/the-omega-institute/trureturing-requests/issues/1558"}
设次数为 $p2^k$，其中 $p\ge5$ 为素数，$f=\operatorname{ord}_p(2)$，且 $f\le k<2f$。在保持 $(S_4,V_4)$ 的原底面正规覆盖中，每层最小负锥曲率质量为 $(6-2/e)\pi$，其中
$$
 e=2^{\max(1,k-b-1)},\qquad b=\begin{cases}f&f\text{ 为奇数},\\3f/2&f\text{ 为偶数}.\end{cases}
$$
奇数部分恰为 $73,89,109,113$ 时，从此以后每一层都取 $5\pi$ 的首个指数分别为 $18,22,72,56$。
:::

::: {.proof #pf-klein64-prime-window}
此次数为四的倍数，保持输运的正规覆盖必须有分歧。两个分歧顶点至少耗费 $6\pi$。单个分歧顶点的指数是外围元 $w=x^2y^2$ 的阶，其中两个交叉帽像 $x,y$ 生成甲板群 $G$。令 $J$ 为所有 Sylow $p$ 子群生成的正规子群。$G/J$ 是循环二群，否则在 Frattini 商上有字符把 $x,y$ 同时送到一，违反定向条件。若此循环商的阶为 $2^s>1$，恰有一个生成元像的指数为奇数，故 $w$ 在商中的阶为 $2^{s-1}$。

由 Burnside 两素数定理，$J$ 可解。它由 $p$ 阶元生成，所以其非平凡阿贝尔化为 $C_p$。写 $J=P\rtimes\langle t\rangle$，则 $P=[P,t]$，因为 $J$ 没有非平凡二群像。当 $P\ne1$ 时，$P/\Phi(P)$ 中的非平凡不可约成分各有 $f$ 维，且没有平凡成分。因 $k<2f$，只能容下一个成分 $V$。又因 $|\Phi(P)|<2^f$，Frattini 自同构准则给出 $t$ 在 $\Phi(P)$ 上作用平凡。因此每个 $u^{-1}u^t$ 都中心化 $\Phi(P)$，故 $\Phi(P)$ 在 $P$ 中中心。令 $A=P_{\rm ab}$，倍乘给出从 $V$ 到平凡模 $2A/4A$ 的满射，迫使 $2A=0$。于是 $\Phi(P)=[P,P]$ 是初等阿贝尔二群，是外平方余不变量 $(\bigwedge^2V)_{C_p}$ 的商。分裂域上的特征标构成单个平方轨道，异号指标配对恰好给出平凡成分。$f$ 为奇数时没有配对，为偶数时有 $f/2$ 对。故 $|P|\le2^b$ 且 $s\ge k-b$，得到所述下界。

当 $f$ 为奇数时，在仿射群 $J=\mathbb F_{2^f}^+\rtimes C_p$ 取 $x=t$、$y=g t^{-1}$，其中 $t$ 乘以 $p$ 阶标量 $\alpha$，$g$ 是平移一。二者生成 $J$ 且 $w$ 平移 $\alpha^2+\alpha\ne0$。只给 $x$ 配上阶为 $2^{k-f}$ 的循环直因子的生成元，$x^p$ 即生成该因子，外围元的阶恰为 $e$。

当 $f$ 为偶数时，取上一推论中的一个范数群 $B$，令 $q=2^{f/2}$。其阶为 $2^b$，中心为 $\mathbb F_q^+$。在 $J=B\rtimes C_p$ 取同样的标记，$g$ 的第一坐标取一。$w$ 的第一坐标非零，平方为非零中心元 $\delta$。用包含 $\delta$ 的子空间取商，留下 $0$ 至 $f/2-1$ 维中心，再给 $x$ 配上阶为一、二或四的循环直因子，即以二阶外围元覆盖 $f$ 至 $b+1$。在 $b+2$ 取 $(J\times C_8)/\langle(\delta,z^4)\rangle$，此时 $(w,z^2)^2=1$，其第一坐标仍非零。更高各层取 $J\times C_{2^{k-b}}$，外围阶为 $2^{k-b-1}$。各构造都由标记对生成，每个二元字符在 $y$ 上为零，且 $p\ge5$ 排除了 $S_3$ 商。单分歧判据保证保全输运及惯性群。

在 $k=2f-1$ 处，奇数 $f\ge5$ 或偶数 $f\ge8$ 给出 $e>2$。若另有从 $k=2f$ 起逐层达到 $5\pi$ 的构造，首个永久指数便是 $2f$。上一推论适用于上述四个素数，其乘法阶分别为 $9,11,36,28$。[首段曲率的上下界](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7435957894)
:::

对于一般奇素数 $p$，令 $f=\operatorname{ord}_p(2)$。当 $p-1-2f>\sqrt{8p}$ 时，同一方法给出充分界 $k\ge2f$，适用于 $p$ 的所有奇倍数。[一般素数的构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7433844461)

::: {.theorem #thm-klein64-eleven-permanent title="奇数部分为十一时的永久曲率下界" status="written-proof" proof="pf-klein64-eleven-permanent" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 30.8, Permanent curvature at odd part eleven" request="https://github.com/the-omega-institute/trureturing-requests/issues/1558"}
设覆盖在原克莱因瓶上正规，保留完整输运 $H=S_4$ 与局部惯性 $N=V_4$，次数为 $11\cdot2^k$。每层最小负锥曲率质量如下。数值在第 18、19 层回升，第 20 层起永久取 $5\pi$。

| 指数 $k$ | $10\le k\le17$ | $18$ | $19$ | $k\ge20$ |
|---|---:|---:|---:|---:|
| 每层最小质量 | $5\pi$ | $11\pi/2$ | $23\pi/4$ | $5\pi$ |
:::

::: {.proof #pf-klein64-eleven-permanent}
若只有一个底面顶点分歧、局部次数为 $e$，质量就是 $(6-2/e)\pi$。两个顶点分歧已经用去至少 $6\pi$。设 $G$ 是覆盖变换群，$J$ 是其全部 11 阶子群生成的正规子群。完整输运要求原定向字符不能经 $G$ 分解。若两个交叉帽生成元在 $G/J$ 的 Frattini 商中线性无关，就能把二者都映到非零元而得到这个字符。因此 $G/J$ 为循环群，非平凡时恰有一个交叉帽映到奇数幂。若此商的阶为 $2^s>1$，外围乘积 $x^2y^2$ 的像具有阶 $2^{s-1}$。

当 $k<20$ 时，Burnside 两素数定理给出 $J=P\rtimes C_{11}$，其中二群 $P=[P,C_{11}]$。若 $P$ 非平凡，其 Frattini 商是十维不可约二元表示 $V$，因为 $2$ 在模十一乘法群中阶为十。$C_{11}$ 中心化阶小于 $2^{10}$ 的 $\Phi(P)$，从而 $P=[P,C_{11}]$ 也中心化它。倍乘把 $P$ 的阿贝尔化映入平凡表示，所以该阿贝尔化的指数为二。于是 $\Phi(P)=[P,P]$ 是 $\bigwedge^2V$ 的平凡商，至多五维：十个非零字符配成五对相反字符。因此 $s\ge k-15$，在第 18、19 层分别强制 $e\ge4,8$。

两界都可取等。在 $F=\mathbb F_{1024}$ 上用范数 $u\mapsto u^{33}$ 构造一个 $2^{15}$ 阶二群，其中心是 $E=\mathbb F_{32}$，中心商为 $F$，提升 $u$ 的平方是它的范数。十一阶标量作用保范数。外围元素在中心商非零，平方为某个 $\delta\ne0$。与 $C_8,C_{16}$ 作直积可分别取 $e=4,8$。把中心取商消去 $\delta$，可独立保留零至四个二元维数，再在第一个交叉帽上加阶一、二或四的循环因子，即覆盖 $k=10,\ldots,16$。以 $C_8=\langle z\rangle$ 作中心积、等同 $z^4$ 与 $\delta$，便在 $k=17$ 使外围元素恰为二阶。[群乘法与低层下界](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7435283981)

更高各层用十一位字记录反射的翻号位置及整平移。令 $t$ 循环移动一位，$s_i=t^is_0t^{-i}$。普通构造的翻号字为 $2046$，三个平移字依次为 $1026,96,144$。十一反射之积为恒等，因为每个坐标上的两次平移符号相反。取 $x=t^6,\ y=(t^{-1}s_0)^6$，便有 $x^2y^2=s_0$。取前 $r=1,2,3$ 个块，将平移核除以二所得格记为 $T$，各块的完整坐标格之和记为 $D$。在 $\mathbb F_2[X]/(1+X+\cdots+X^{10})$ 中，交换子坐标的三个子式分别为 $1019,544,36$，数值以二进制系数读出。因此 $T\bmod2D$ 有 $r$ 个十维不可约分量。翻转某一位以外的全部符号，再与原向量相加，给出该位投影的两倍，故 $2D=2T+[V,T]$。平移核没有非零的 $G_0$-不变二元字符，可以和前面的五维中心在共同的符号与循环置换商 $G_0=V\rtimes C_{11}$ 上独立组合。

把 $2D$ 的首块再缩小 $2^m$ 倍，每次增加十一维。每块的下一层还可各取一个坐标和奇偶位。加上前述中心与循环因子提供的零至七个偏移，所得连续指数区间为 $[10+10r+11m,\,10+10r+11m+r+7]$。前两个块数给出 $20$ 至 $28$、$30$ 至 $39$；三个块从 $[40,50]$ 开始，每次向右移十一位，恰好首尾相接。

第 29 层用两对“翻号字、平移字” $(15,3)$、$(63,12)$。它们的二次交换子共享一个十维分量，两行域系数之比为五。再读下一层的坐标和奇偶，三重交换子 $[[s_0,s_1],s_0]$ 与 $[[s_0,s_1],s_3]$ 分别给出 $(1,0)$、$(0,1)$。与五维中心合并后，二进平移子群的阶为 $2^{17}$；再计十维符号群及与 $C_8$ 的中心积，总指数为 $17+10+2=29$，外围平方抵消且外围元素仍非平凡。在上述标记中第二个交叉帽具有奇数阶，定向字符不能经覆盖变换群分解，群阶也排除了 $S_3$ 商，故保留了完整输运。每个 $k\ge20$ 都实现单个二阶分歧，而第 19 层的严格回升确定了最早永久指数。[完整构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7435438913) · [整数复算](https://github.com/the-omega-institute/trureturing-experiments/tree/06983ec710552343d5c47937373759761c2592e1/experiments/octarcon-eleven-curvature)
:::

## 30.8.3 克莱因喉道尺度回流（`[1:k] ↔ [k:1]`）、对跖 $\mathcal{E}_{1/8}$ 扭转与 360° 反号 / 720° 旋量复原 {#sec-ch30-8-3}

喉道模型用子午射线表示内外两叶。把四元数 $q=w+x\mathbf i+y\mathbf j+z\mathbf k$ 写成坐标 $(w,x,y,z)$，定义实线性算子 $\mathcal{J}(q)=\overline q\mathbf i$。左乘得到的算子 $\mathcal{J}_L(q)=\mathbf i\overline q=(x,w,z,-y)$ 是 $\mathcal J^{-1}$，保范数，行列式同为 $-1$，在子午平面上作用相同。直接展开右乘可得以下恒等式（`手工推导`）。

$$
\begin{aligned}
\mathcal{J}(w, x, y, z) &\;:=\; (w - x\mathbf{i} - y\mathbf{j} - z\mathbf{k})\mathbf{i} \;=\; (x,\, w,\, -z,\, y), \qquad \mathcal J \;\in\; \mathrm{O}(4, \mathbb{Z}) \setminus \mathrm{SO}(4, \mathbb{Z}), \\
\det\mathcal{J} &\;=\; (-1)\cdot(+1) \;=\; -1, \qquad \lVert\mathcal{J}(q)\rVert^2 \;=\; \lVert q\rVert^2, \qquad \mathcal{J}^2(w, x, y, z) \;=\; (w, x, -y, -z), \\
\kappa\bigl([1:k:0:0],\, [1:1:0:0]\bigr) &\;=\; \frac{(1 + k)^2}{2(1 + k^2)} \;\equiv\; \kappa\bigl([k:1:0:0],\, [1:1:0:0]\bigr) \qquad (k \in \mathbb{Z}_{\ge 1}).
\end{aligned}
$$

由平方公式可知，$\mathcal J$ 在 $\mathbb R^4$ 上是四阶变换。不动向量组成直线 $\mathbb R(1,1,0,0)$，与 $S^3$ 相交于 $\pm(1,1,0,0)/\sqrt2$。由于 $\mathcal J(-q)=-\mathcal J(q)$，它在 $\mathbb{RP}^3$ 上诱导反定向变换。其平方把 $[1:0:1:0]$ 送到不同的射线 $[1:0:-1:0]$，所以射影变换仍为四阶。由 $\mathcal Jq=\pm q$ 得到恰好两条不动射线 $[1:1:0:0]$ 与 $[1:-1:0:0]$，两者正交，保真度为零。

在实射影子午线 $y=z=0$ 上，$\mathcal J$ 交换 $w,x$，使尺度 $t=x/w$ 变为 $1/t$，互换 $0$ 与 $\infty$。实验采用 $t>0$，唯一不动的腰点是 $t=1$，即 $[1:1:0:0]$。腰点对自身的保真度为 $1$。以单位元射线 $[1:0:0:0]$ 为基准时，子午线上的保真度为 $1/(1+t^2)$，在 $t=1$ 处取 $1/2$，该处的二阶射流见 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)。作史瓦西比较时，将正尺度 $t$ 对应到无量纲半径 $\tilde r=2r/M$。各向同性半径反演 $I_M(r)=M^2/(4r)$ 在此坐标中也给出 $\tilde r\mapsto1/\tilde r$，见 [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)。

将子午坐标交换 $[w:x]\mapsto[x:w]$ 复化，在黎曼球面 $\mathbb{CP}^1$ 上得到全纯对合 $\zeta\mapsto1/\zeta$，互换 $0$ 与 $\infty$，固定 $\pm1$。共轭反演 $\zeta\mapsto1/\bar\zeta$ 则固定单位圆。四维实算子 $\mathcal J$ 在 $S^3$ 上无法诱导霍普夫商的映射。对霍普夫映射 $q\mapsto q\mathbf i\bar q$，写 $q=a+\mathbf j b$，其中 $a=w+ix,\ b=y-iz$。将 $(1,1)$ 与 $(i,i)$ 归一化，得到同一条纤维上的两个代表元。由于 $\mathcal J(a,b)=(i\bar a,-ib)$，它们的像分别落在不同的复射线 $[1:-1]$ 与 $[1:1]$ 上。

选定三级子胞后，以其三个本原列组成可逆矩阵 $B$。新地址的单位方向 $x$ 对应原球面上的 $f_B(x)=Bx/\lVert Bx\rVert$。沿正向单位切基 $u,v$ 微分，计算 $f_B(x),df_B(u),df_B(v)$ 的标量三重积时，微分中沿 $Bx$ 的项消失，有向面积因子为 $\det B/\lVert Bx\rVert^3$。因此 $L=3$ 回到 $L'=0$ 时可以保留原胞的度量。连续两次重置满足 $f_B\circ f_C=f_{BC}$，面积因子按链式法则相乘。要读出相应的旋量返回符号，还须指定标架的旋转路径和初始提升。

父地址可用一个正整数保存。从哨兵 $h=1$ 开始，选中门 $0\le d<64$ 时写入 $h\gets64h+d$。对 $64$ 取商和余数就能逐层找回父地址与门号。一个七条分数的 FRACTRAN 程序把 $5\cdot2^h19^d$ 送到停机态 $17\cdot2^{64h+d}$，执行步数为 $130h+2d+2$。每轮增加六个地址比特，累计历史和执行步数都随寻址深度增长。[分数程序与停机证明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7370247089)

**写入一个罗宾候选需要多少帧？（手工推导）** 把要传送的正整数 $x$ 写成不带前导零的 $k$ 位六十四进制数 $d_1\cdots d_k$。每一位由一次三级寻址提交。接收端从末地址 $H=64^k+x$ 去掉最高位的哨兵，便取回 $x$。若要指定 [§22.4](ch22-s04-critical-line-and-rh.md#rem-robin-criterion-literature) 的候选端点 $L_q=\operatorname{lcm}(1,\ldots,q)$，可以约定传端点本身，也可以约定传素数幂索引 $q\ge11$，由接收端计算 $L_q$。例如 $q=64$ 写成 $(10)_{64}$，只占两帧，父地址依次为 $1,65$；同一个 $L_{64}$ 写成六十四进制则占十五帧。两种方式最终都须检验 $e^\gamma\ln\ln L_q-\sigma(L_q)/L_q$ 的符号。

若要从原胞的无序行列读数判定一个候选的整除性，应先选定要检验的整数。用零基行列 $i,j$ 表示每个门，两个可能的数字 $8i+j$、$8j+i$ 对 $7$ 取模都等于 $i+j$。因此 $k$ 帧载荷 $x$ 的余数是 $\sum(i+j)\bmod7$，带哨兵的历史 $H$ 还要加 $1$。若载荷就是待检整数 $x>5040$，指标和模 $7$ 非零就可按 [§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md) 核准它及其零门后代的正罗宾余量。例如 $10080=2\cdot64^2+29\cdot64+32$ 对应三个无序槽 $\{0,2\},\{3,5\},\{0,4\}$。指标总和为 $14$，故载荷能被 $7$ 整除，而 $H=272224$ 除以 $7$ 余 $1$。只翻转中间槽，数字 $29$ 便成为 $43$，载荷随之成为 $10976=49\cdot224$。这两项有同一份无序记录，$10080$ 恰含一个因子 $7$，$10976$ 含三个。检验模 $49$ 的条件时，已知完整历史的接收端按 $x=H-64^k$ 扣除 $64^k\equiv1+14k\pmod{49}$。

单帧的步数还给出整段地址的确切写入成本。设 $S=\sum_{i=1}^k d_i$。累加 $h_i-h_{i-1}=63h_{i-1}+d_i$ 得 $63\sum_i h_{i-1}=H-1-S$，因此上述七分数程序的 $k$ 次调用一共执行

$$
T=\sum_{i=1}^k(130h_{i-1}+2d_i+2)=\frac{130(H-1)-4S}{63}+2k
$$

次成功的分数应用。传索引 $64$ 时，写入两位所用的步数为 $134+8452=8586$。这个计数从每一帧已装好的输入态算起。重装下一帧的输入、从索引展开最小公倍数、验证余量的严格符号，各需另外计算。

接收端若只能读出 [§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md) 的一个实矩阵元，怎样保证传到的仍是同一个索引？公开选定整振幅 $(-1,2,3,4,5,6,7,8)$，模方和为 $204$。以矩阵槽 $(1,2)$ 表示数字零，它的读数随去相干率从 $-2/204$ 变到 $0$。以槽 $(j,j)$ 表示数字 $j=1,\ldots,8$，读数恒为 $j^2/204$。只要每帧报告的绝对误差严格小于 $1/408$，九个数字就能分别辨认，即使去相干率逐帧改变。完全去相干时八个对角读数以外只能读到零，所以九个符号也达到这个模型的单帧上限。索引 $64=(71)_9$ 依次使用七号和一号对角槽，对应六位门数字 $54,0$。两帧后的历史寄存器是 $7552$，上式给出 $15582$ 次分数应用。接收端按约定的九进制读回 $64$，再检验 $L_{64}$ 的罗宾余量。

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="klein-throat-reflux-dissolving-nested-spheres" height="540"}
**克莱因喉道反定向尺度回流 `[1:k] ↔ [k:1]` 消解嵌套套娃球壳实验卡（`klein-throat-reflux-dissolving-nested-spheres`）。** 播放栏的 $\lambda$ 从 $0$ 到 $1$，示意球壳的赤道滑到同一张喉道漏斗上（`MODEL`）。$k>1$ 时，青色外叶 `[1:k]` 与品红色内叶 `[k:1]` 对应子午反射成对互换的两条射线。$k=1$ 时，两条射线合为紫色自对偶腰点 `[1:1]`。完整工作台可选 $k\in\{1,2,3,4,8\}$，共享保真度为 $\frac{(1+k)^2}{2(1+k^2)}$。依据见 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 及 [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)。
:::

::: {.example #ex-ch30-four-labelled-throat-readings title="四个有标签的喉道读数能确定多准的方向？"}
在共同的 $jk$ 标架中，待测的两条运输线互相正交，保留它们的标签。第一条与 $j$ 的夹角是 $\theta\bmod\pi$，用倍角向量 $v(t)=(\cos t,\sin t)$ 表示它，$t=2\theta$。横向旋子 $[1:0:2:0]$ 绕 $j$ 轴转动，投影回 $jk$ 平面后两分量的绝对幅值权重为 $1,3/5$。投影幅度 $(y,z)$ 给出的喉道保真度扣去 $1/2$ 后为 $|yz|/(y^2+z^2)$。将两线的 $(\cos\theta,-3\sin\theta/5)$ 和 $(-\sin\theta,-3\cos\theta/5)$ 分别代入，两条线给出 $P_\pm(t)=15|\sin t|/(34\pm16\cos t)$。第二个设置在横转之前加同轴旋子 $[1:2:0:0]$，即将 $t$ 换成 $t+\beta$，其中 $(\cos\beta,\sin\beta)=(-7/25,-24/25)$。按线路的固定顺序记录 $G(t)=(P_+(t),P_-(t),P_+(t+\beta),P_-(t+\beta))$。以下是已标定读头的手工推导。[仪器与两路线的标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356514264)

两个设置下都保留两条路线，便可稳定恢复实方向。对任意两个状态，倍角向量的欧氏弦距与最大坐标读差满足
$$
\|v(t)-v(u)\|_2\le \frac{\sqrt{4581161}}{70}\,\|G(t)-G(u)\|_\infty .
$$
这个系数约为 $30.576638407885$，并可取等。若只取前三个数，有理斜率仍能精确复原，但有实碰撞。写 $z=\tan\theta$，预转后斜率为 $T(z)=(3z-4)/(3+4z)$。对非零有限反射斜率 $z,-z$，第三读数的碰撞方程 $|T(z)T(-z)|=25/9$ 给出 $z^2=81/319$ 或 $369/481$，两数都不是有理数的平方。坐标轴的两个方向由第三读数区分。用有理状态逼近任一实碰撞对，三数之差趋零而方向仍分开。[三个与四个读数的区别](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356839506)

将仪器架在选定子胞内时，还须指明在哪个平面内补全正交伴线。取父胞的两个本原列为 $B$，记 $H=B^{\mathsf T}B$。对本地单位线代表 $x,y$，其倍角弦距为 $d(x,y)=2|\det(x,y)|$。移到物理平面并归一化后，两列所张的面积给出

$$
d_B(x,y)=\frac{\sqrt{\det H}}{\sqrt{x^{\mathsf T}Hx}\sqrt{y^{\mathsf T}Hy}}\,d(x,y).
$$

令 $\kappa$ 为 $B$ 的最大、最小奇异值之比，则 $d/\kappa\le d_B\le\kappa d$。两条线一起逼近同一个奇异方向时，所得的比值可逼近相应端点。在物理平面内为每条待测线补全正交伴线，前面的四读数界给出 $d\le\kappa\sqrt{4581161}\,\lVert\Delta G\rVert_\infty/70$。三层的 $64$ 个胞各有三种列对。对这 $192$ 对逐项计算 $(\operatorname{tr}H)^2/\det H=(\kappa+1/\kappa)^2$，最大值为 $324$，故最大的坐标转换因子是 $9+4\sqrt5$。例如依次选第一、第二、第一角胞，其前两列的格拉姆矩阵为 $\left(\begin{smallmatrix}5&8\\8&13\end{smallmatrix}\right)$。[逐胞有理数核验](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7370693728)

若把注意力继续推进一层，坐标畸变会怎样增长？令 $\varphi=(1+\sqrt5)/2$。交替选择第一、第二角胞，所选两列在同一坐标平面内作整剪切。每步把新得到的和列列在前、保留列列在后，递推矩阵便恒为 $\left(\begin{smallmatrix}1&1\\1&0\end{smallmatrix}\right)$。它对称，两个特征值为 $\varphi$ 和 $-1/\varphi$，故从标准基起，深度 $L$ 的交替路径给出 $\kappa=\varphi^{2L}$。用整数逐胞递推格拉姆矩阵，在 $0\le L\le14$ 这恰是所有列对的最大值。第十五层首次超过它：沿 $(2321)^3\,21\,C$ 依次保留数字指定的列，末步选中心胞，其中一对列的平方范数之和为 $38\,639\,080$，叉积为 $(17,3,-11)$。故 $\kappa+1/\kappa=38\,639\,080/\sqrt{419}>\varphi^{30}+\varphi^{-30}=1\,860\,498$。共有十二个带地址的列对达到这个新的最大值。[精确枚举与反例的列坐标](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7370962414)

从第十五层往后，这个界还会恢复吗？固定一对终端列，从地址末端反向补齐前缀，用前缀矩阵的条件数控制整支的最大畸变。严格整数比较表明，$\varphi^{2L}$ 是统一上界的层数恰为 $0$ 至 $14$ 以及 $16,17,18,20$。第十九层另有反例。从第二十一层起，沿地址 $23(2321)^4\,21\,C\,(12)^\infty$ 取第一、第二列。这里的中心胞操作 $C(a,b,c)=(b+c,c+a,a+b)$ 将 §30.7 的顶点列表 $(a+b,b+c,c+a)$ 循环重排。尾部剪切保持叉积，格拉姆行列式始终为 $3005$。第 $21,22$ 层的迹分别为 $34\,873\,400\,111$ 和 $89\,559\,855\,327$。将各层的迹减去 $55(\varphi^{2L}+\varphi^{-2L})$，所得差满足 $E_{L+2}=3E_{L+1}-E_L$。前两项为正且递增，故此后也为正。由 $55^2>3005$，从第二十一层起每层都超界。[分支覆盖与层数分类](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7371219162)

连续三次保留 $\mathbf e_1$ 时，横向两列为 $b=(3,1,0)$、$c=(3,0,1)$。把两种候选各自作为第一条线，在同一物理标架 $(b+c)/\sqrt{38},(b-c)/\sqrt2$ 中读数。两条本地坐标轴的倍角向量为 $(9/10,\pm\sqrt{19}/10)$。代入 $P_\pm$ 可见首组两项相同，次组的第四项相差最大，绝对差为 $22425\sqrt{19}/438002$。取两个预测的逐项中点，两种候选恰从每项误差 $22425\sqrt{19}/876004$ 起可以共报。

仪器的最坏误差还取决于两条线在读头上的位置。令 $C_*$ 为允许任意面内安装角时，所有三级列对和待测方向共同需要的最小逆系数，即 $d(x,y)\le C_*\lVert\Delta G\rVert_\infty$。一条跨过首个读头零点的短弧给出下界：把中线装在父胞最强的伸长方向上，逆映射会把微小的物理弦距放大。较长弧则受本地弦距至多为 $2$ 的约束。在最坏短弧上，一个标架的两端跨过读头零点，另一个标架的两端在零点同侧。固定弧长并移动弧中点，两框的主导读差在极值附近一升一降，故最难区分的位置使二者相等。若倍角弧长为 $2h$，以 $t=\tan(h/2)$ 参数化这条等差曲线，则逆系数在包含所有极值候选的区间内严格凹，有唯一的归一化最优点。等差与驻点两个方程给出 $C_*$ 的代数刻画，有理区间为 $69.41513230527513<C_*<69.41513230527515$。[全域短弧覆盖](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7371433674) · [等差曲线与唯一最优点](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7371589674)

在更深的父胞中，两个奇异值的比 $K$ 可以很大。仍允许在物理面内转动读头，令 $C(K)$ 为给定 $K$ 的最优逆系数，则 $C(K)=(462722/119625)K+(1468626526080/17075404030399)K^{-1}+O(K^{-3})$。主项来自跨越读头零点的短弧。使误差比达到最大值的半角参数满足 $K^2\tan(h/2)\to16594200/111284641$；它给出了深层地址最难分清的角尺度。[大条件数下的短弧极值与首个修正](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7371973888)

为何最坏误差由一对对径的倍角向量给出？固定两状态在倍角圆上短弧的中点，将每个坐标的读差除以弦长。每个设置将中点平移为角 $m$，短弧的半弧长记为 $h$，置 $c=|\cos m|$、$x=\cos h$、$D_0=900+256c^2$、$D=D_0+1088cx+256x^2$。该设置的对径读差除以弦长为 $B=240c|\sin m|/D_0$。选分母符号与 $\cos m$ 一致的标签。两端正弦同号时差商为 $15(34c+16x)/D$，此时 $c\le x$ 且 $D\le2500$，故差商至少为 $3c/10\ge B$。两端正弦异号时差商为 $15|\sin m|(34x+16c)/(D\sin h)$，而 $(34x+16c)D_0-16cD=x(30600-8704c^2-4096cx)\ge0$，故差商也至少为 $B$。对径时弦长为 $2$，路线标签互换，四个读数中的最大差降为两个设置的路径分隔。其最小值为 $140/\sqrt{4581161}$，令 $p=\tan t$，则两设置的对径分隔为 $|H(p)|,|H(p')|$，其中 $H(p)=480p/(900+1156p^2)$，$p'=(7p+24)/(7-24p)$ 来自 $t+\beta$。每个非零光滑瓣内，$|H(\tan t)|$ 只有一个驻点且为极大值，移相后的曲线也一样。两曲线没有共同零点，故逐点最大值的最小点须在交点处，参数极点可另行检验。分别令 $H(p)=\pm H(p')$ 并消去分母，实根来自 $2023p^2+12336p-1575=0$、$p=4/3$ 和 $p=-3/4$。后二者的最大分隔为 $1440/6649$ 和 $160/689$；$p=\infty$ 处为 $20160/143761$，移相参数的极点给同一值。这三数都大于 $140/\sqrt{4581161}$。取 $2023p^2+12336p-1575=0$ 的正根 $p=(-6168+3\sqrt{4581161})/2023$，代入两式均得 $140/\sqrt{4581161}$。用弦长除以分隔，得到上式的最佳系数。若一次观测与两个候选状态的每个坐标都相差至多 $\epsilon$，两候选的倍角弦距至多 $2(\sqrt{4581161}/70)\epsilon$。若横转后的分量权重为 $1,r$（$0<r<1$），对每个短弧中点逐一缩减到对径的充要条件为 $r\ge\sqrt2-1$。令 $k=(1-r^2)/(1+r^2)$。当 $k\le1/\sqrt2$，同号支的最小差商在 $x=c$ 或 $x=1$，异号支的差由 $1-2k^2\ge0$ 控制。若 $k>1/\sqrt2$，取 $c=\sqrt{1-k^2}/k$，则两个标签相对于对径差商的比在 $x=0$ 的二次项系数同为 $(1-2k^2)/(2(1-k^2))<0$。本例 $r=3/5$ 满足条件。[全局割线复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357330516)　[闭式常数的解析推导](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357440793)

若某个设置可能整组误报，还需多测几次？让同轴预转分别作用零、一、二、三次，各测两条路线。两数非零时，其比给出偏移角的余弦，只留下反射歧义。两数同为零时，则可能是余弦轴的两个端点。两个设置的相位差只要不为 $\pi/2$ 的整数倍，就能排除这两种歧义。$(-7-24i)/25$ 的一、二、三次幂的实部和虚部都非零，故任意两个设置都能确定方向。两个不同方向因此至少有三组读数不同，把其中一组任意改写仍能纠正。三个设置则总有一对方向在指定的一组上相同：取关于该设置的测量轴反射的两个方向，再把其余两组分给两个候选各改写一组，便得到共同报告。四个连续预转设置中，即使有一组误报，若其余各坐标误差均不超过 $\epsilon$，候选倍角弦距仍不超过 $2(\sqrt{4581161}/70)\epsilon$。能解释同一报告的两候选至少共用两个诚实设置。按相同的对径分隔计算，两个设置相差一、二、三次预转时的最佳逆系数依次为 $\sqrt{4581161}/70$、$17.6080357\ldots$、$14.21821\ldots$。[整组误报时的最少设置与锐界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357800841)

若候选方向由一张有限的真零点表给定，可以直接估算能容忍多大的读数误差。固定共同角原点，让纵标 $\gamma$ 驱动物理角 $\theta=\gamma\log p$。在 $[992,1008]$ 的十二个正零点中任选一个。它们按重数排列为第 643 至 654 个，计数与纵标均经区间算术核对。允许一次整组误报，另外三组的每个坐标误差均小于 $0.02318143427$ 时，能从读数辨认其编号。取 $p=2$，让同轴预转作用零、一、六、八次即可。在六个素数 $2,3,5,7,11,13$ 及从零至八次中选四组的全部菜单中，另一个最优菜单是一、五、六、八次。界由第 645 与 651 个零点取得。若每个候选的四次预转共用一个可在名义值两侧偏移 $0.001$ 的高度，两个候选各选自己的偏移，两个菜单的临界读差半宽仍为 $0.02277449154\ldots$。对 66 个零点对和 756 种菜单逐一作区间比较。每对先求各组的最大坐标差，再取四组中第二小者的一半。[真实零点与高度误差的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357800841)

若同一实际高度 $g>0$ 可同时驱动不同素数，则可直接拉大可辨识的高度范围。每个素数只测零预转的有标签读数对。对不同高度 $a<b$，非零读数对相同会使 $\cos(2a\log p)=\cos(2b\log p)$。两次都读得零对时，两相位同为 $\pi$ 的整数倍。于是 $(b-a)\log p$ 或 $(b+a)\log p$ 是 $\pi/2$ 的整数倍。由于不同素数的非零整数次幂不相等，每一类最多容一个素数。取五个不同素数时至少三组有差异。若诚实块精确，各素数共用同一实际高度，便可纠正一次整组误报。只要这十二个零点的高度闭区间仍两两分离，就能确定编号。在同一张零点表上，第 643、644 个区间最先相接，容差临界半宽为 $0.242942310355\ldots$。 [素数同读的整组距离与零点容差](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7358791095)

若高度本身在闭区间 $[c-r,c+r]$ 中连续变化，而其余各组精确，还能否用较少的素数纠一个任意坏组？写 $h_p=\pi/(2\log p)$。块 $p$ 在同一半波内由非零读数比唯一确定余弦。区间内部出现折点 $m h_p$ 时，两侧对称高度同读；若两个端点都是折点，也都读零。两个不同素数第一次同时同读，最短的候选高度对为 $m h_q\pm h_p>0$，其闭区间所需半宽为 $h_p+|c-m h_q|$，须对 $p\ne q$ 和 $m h_q>h_p$ 取最小。以 $c=1000$ 为例，区间算术比较 $2,3,5,7,11,13$ 的全部三元或四元选择。三枚纠一错要求各块单射，唯一最佳菜单 $(2,3,5)$ 可容半宽 $0.390398738475\ldots$，等号处折点只到达一个端点。四枚要求任意两块均不能同时同读，唯一最佳菜单 $(2,3,5,7)$ 可容的半宽严格小于 $1.133500394459\ldots$，等号处 $1239 h_7\pm h_5$ 已不能纠错。[连续高度的距离公式与 192 位区间证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359848762)

在门槛两侧，三枚和四枚的重建误差表现不同。三枚越过门槛 $x$ 时，只要 $0\le x\le0.01$，最坏高度误差恰为 $x$。四枚在门槛等号处已跳到 $h_5=0.97599063\ldots$。对这四枚素数，若诚实读数也有逐坐标误差 $\varepsilon$，则在任何闭窗内，最坏高度误差等于所有能在至少两块上相差至多 $2\varepsilon$ 的高度对的最大半间距。在 $1/4\le r\le1/2$ 上，小噪声放大率从 $2.58500003\ldots$ 跳到 $2.96365061\ldots$，当且仅当第 1025 个素数 5 折点严格进入窗内才取较大值。再靠近四枚的纠错门槛，从下方还差 $\eta$ 时，使相距至少 $h_5$ 的两高度共报所需的最小噪声记为 $E(\eta)$，其展开为 $0.56444949\ldots\,\eta+1.44858988\ldots\,\eta^2+O(\eta^3)$。 在 $0\le\eta\le2^{-18}$ 上，素数 $5,7$ 两块主导坐标的读差取等时，给出唯一达到门槛的有序高度对。展开中的三次项为 $-1.25758502\ldots\,\eta^3$。因此噪声恰取前两项之和、$\eta$ 从正侧趋零时，最坏高度误差仍趋于 $h_5$；恰取线性项时则趋零。 一旦远隔共报可行，直到 $\varepsilon=10^{-5}$，最远两高度中较大者始终在窗的右端点，较小者由素数 $7$ 的主导坐标逆解。在 $\eta=2^{-18}$，远隔共报始于 $\varepsilon=2.1532250\ldots\times10^{-6}$，最坏高度误差达到 $h_5$ 则需要 $\varepsilon=5.3488447\ldots\times10^{-6}$。 区间计算先排除长度至少 $1/1024$ 的共报割线，再在余下的短割线上用三块坐标的导数下界控制高度差。在 $0<\eta\le2^{-18}$、$0\le\varepsilon<E(\eta)$ 时，最坏误差至多为 $3\varepsilon$。沿其中任意满足 $\varepsilon>0$ 且 $\varepsilon\to0$ 的参数序列，误差与 $\varepsilon$ 之比都趋于 $2.96365061\ldots$。 [闭窗最坏误差](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360974613) · [折点处的小噪声放大率](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7361642361) · [首次远隔同读的二阶门槛](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7361927406) · [闭窗配平与三次系数](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7362456427) · [最远高度对与第二条噪声界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7362933625) · [临界线下方的全窗误差界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7363208859)
:::

实验选定单位纯虚四元数 $\mathbf n$ 为旋转轴。沿这根轴转过 $\theta$ 时，实旋转空间 $\mathrm{SO}(3,\mathbb{R}) \cong \mathbb{RP}^3$ 中的路径为 $[q(\theta)]$。在单位四元数双覆盖 $S^3 \to \mathbb{RP}^3$ 中，从 $+1$ 出发的提升由半角公式给出。

$$
\begin{aligned}
q(\theta)&=\cos(\theta/2)+\mathbf n\sin(\theta/2),\qquad 0\le\theta\le4\pi,\\
q(0)&=+1,\qquad q(2\pi)=-1,\qquad q(4\pi)=+1.
\end{aligned}
$$

因此第一圈的投影是 $\pi_1(\mathbb{RP}^3)\cong\mathbb Z_2$ 的非平凡元，走两圈则回到提升的起点。这与定轴圆周上的历史提升相符。实验卡用整数四元数幂标出离散站点的有理射影类，并用单位旋量读出端点符号。见 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)。

在 $\theta=\pi$ 处，视界点满足 $[0:\mathbf n]=[0:-\mathbf n]$。沿同轴从 $0$ 转到 $3\pi/2$ 再原路折返的回路也经过同一视界点，却提升到 $+1$。回路的提升端点取决于路径的同伦类。将这个定轴回路与[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)的对跖卦限、太极喉道及费米子自旋相联系，是本书的 `MODEL`。莫比乌斯带沿核心圈一周的法向反转提供了独立的几何对照。

若沿全中心分支中同一胞的边界反复走，旋量本身能否回到初态？在深度 $L$，取 $C^L$ 的有序列 $a,b,c$，其中中心步矩阵 $C=J-I$，$J$ 的元素全为 $1$。矩阵 $C$ 沿 $(1,1,1)$ 乘以 $2$，在其正交平面上乘以 $-1$。令 $t=2^L$，得 $\det C^L=t>0$，列格拉姆矩阵为 $I+DJ$，其中 $D=(t^2-1)/3$，对角元 $A=(t^2+2)/3$。沿短大圆弧按 $a,b,c$ 的射线顺序走一圈，围出正立体角 $E$。置 $M=A+3D$，代入球面三角形的面积公式，得 $\tan(E/2)=t/(M\sqrt A)$（手工推导）。[§30.7 的立体角公式](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#sec-ch30-octant-area-inverse)

沿同一路径依次左乘三个最短门。乘积在共同归一化前的标量和轴向系数分别为 $M/A$ 和 $t/A^{3/2}$，轴为 $a/\sqrt A$。按泡利矩阵约定 $q_0I-\mathrm i\,\mathbf q\cdot\boldsymbol{\sigma}$，乘积的四元数射影坐标为 $[AM:t a_1:t a_2:t a_3]$，是有理的。最短门乘积取标量为正的单位提升，首顶点方向的 $+1$ 本征旋量获得相位 $z=e^{-\mathrm i E/2}$。[§30.10.2 定理第 2 项的最短门乘积](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md#thm-ch30-attention-theta-berry-gravity-dottie-anchors)

根胞的 $E=\pi/2$，故 $z=e^{-\mathrm i\pi/4}$ 的阶为八，走四圈得到 $-1$。在每个正深度，球面胞的嵌套给出 $0<E\le 2\arctan(\sqrt2/5)<\pi/3$，上界是首层中心胞的面积。由半角公式可得

$$
\cos E=\frac{AM^2-t^2}{AM^2+t^2}.
$$

第三层的这个比值为 $79443/79507$。若同向走有限圈得到 $z^n=\pm1$，其中 $n>0$，则 $z^2$ 与 $z^{-2}$ 都是单位根，其和 $2\cos E$ 必为有理代数整数。然而 $1<2\cos E<2$，故每个正深度的 $z$ 都是无限阶。将闭路反向会共轭 $z$，阶相同。

第三层的有限寻址用 $64$ 个地址选定球面胞。沿上述边界走一圈，首顶点的量子射线即归位。上面的 $720^\circ$ 复原来自空间标架绕所选定轴转过整整两圈。

连续观察几次，能够辨认这两张页吗？在一个带符号的读出模型中，固定 $q=(\cos\alpha,n\sin\alpha)$，$0<\alpha<\pi/6$，两页 $\pm q$ 先验各半。每次从六十四个地址中独立等权重抽一对门，$L,R$ 各以三个比特选择赫维茨单位 $(1\pm i\pm j\pm k)/2$。只给出四分量输出 $g=L(\pm q)\bar R$，各次曝光共用同一根未知单位轴 $n$。由于二十四个赫维茨单位彼此至少相隔 $\pi/3$，读数具有唯一的最近标准 $c=\pm L\bar R$。除标准外，$\operatorname{Im}(\bar c g)/\sin\alpha=Rn\bar R$ 还给出转动后的轴。第一次读出的向量将未知轴限制在一个有限的正四面体群轨道内。

在轨道 $O$ 中把可能的有符号读数写成 $z=(c,v)$。令 $d=|O|$，对每个可能的共同轴 $u\in O$，用 $A_u(c,v)=\#\{w:L_w\bar R_w=c,\ R_wu\bar R_w=v\}$ 统计全部六十四个地址，重合的地址逐一计入。对 $m$ 拍报告 $\boldsymbol z$，正页的整数权重是 $H(\boldsymbol z)=\sum_{u\in O}\prod_{i=1}^m A_u(c_i,v_i)$，负页则将全部 $c_i$ 翻号。两权重逐格取小再求和，除以 $2d\,64^m$ 得到等先验误判率。门律在正四面体群共轭下不变，将最优规则在该群上平均便在轨道内处处达到同一风险。非恒等旋转只有绕坐标轴的半圈和绕体对角线的三分之一圈，稳定子阶数为 $1,2,3$，轨道大小依次为 $12,6,4$。自由轨道的门置换彼此同构，两个体对角线轨道由取负交换。取方向分别平行于 $(1,2,4),(1,0,0),(1,1,1)$，一、二、三拍的逐格较小权重之和分别为 $(480,22272,920064)$、$(240,11136,513024)$、$(160,7424,311296)$。

对每个可能的共同方向先将各拍的条件概率相乘，再在轨道内等权求和，可得到两页的最优判别。群对称性使该规则在同一轨道上各处的风险相同。一次、两次和三次曝光在最坏输入轴上的误判率分别为 $5/16,29/128,167/1024$。只保留最近标准时，前两次的数值相同，三次为 $173/1024$。第三次曝光时，完整读数对一般方向、坐标轴方向、体对角线方向的误判率依次为 $599/4096,167/1024,19/128$，坐标轴达到最坏值。若仅观察射影旋量，两页逐地址重合，等先验误判率为 $1/2$。 [标准方向的判别](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368964970) · [共用轴的有限计数](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369151432)

怎样选择曝光时刻，使任取两拍都不能辨页、合读三拍却能辨页？取一根共同的一般方向轴，地址 $2,49$ 分别记为 $0,1$。两页均从下表等权抽取一行。仪器只报告所选拍的带符号标准和它们之间的相对旋转，门地址与绝对时刻对观察者保密。表中数字是从一开始计数的正零点序号。 [六素数钟与地址](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369499964)

| 地址码 | 第一拍 | 第二拍 | 第三拍 |
|---|---:|---:|---:|
| 000 | 270 | 300 | 428 |
| 011 | 270 | 284 | 305 |
| 101 | 284 | 300 | 305 |
| 110 | 284 | 305 | 428 |

对任意两拍，四种地址对各出现一次。完整三位码则一定有偶数个 $1$，逐位取反后一定有奇数个 $1$。一般地，把比特换成符号，等权取符号乘积为 $+1$ 或 $-1$ 的一层。两层在每个真坐标子集上的边际律相等，全体坐标的乘积期望各为 $+1,-1$。 [奇偶条件律的冻结声明](lean:D5/S3/Analytic/ReflectedSpectrum/ParityConditionedMoments.parity_conditioned_probability_form)

`MODEL / CERT` 在这两枚地址上，$e_{49}=-e_2$，$R_{49}^{-1}R_2=\operatorname{diag}(-1,1,-1)$ 是半圈。对任一有序拍对，其读数为两个标准及相对旋转 $R_vR_u^{-1}$。相同地址给恒等旋转，互异地址给同一个半圈（该旋转等于其逆）。地址同时取反精确实现标准翻号并保留相对旋转。因此两拍的完整读数同律，三拍的标准乘积奇偶性则完全分开两页。如果把每条固定的三拍地址序列视为一行，允许在各行上取任意正权重，少于四行无法实现这种分离。事实上，每对拍的读数分布若在标准整体翻号下不变，其支撑须成对出现；非零标准不会等于其相反数。至多三行时，每个拍对只能有一对各占一半的相反读数。对拍对 $(1,2)$ 与 $(1,3)$，首拍标准各自唯一确定是哪一项，于是也确定两个相对旋转。余下的相对旋转等于 $(R_3R_1^{-1})(R_2R_1^{-1})^{-1}$。完整三拍只剩一对等概率的相反读数。 [四条选时路线与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369677379)

误读一次最近标准，会怎样改变这个四路线实验？假设每拍的标准独立地以 $1/10$ 的概率翻号。只凭三个标准时，看奇偶性可达到最优，两页的总变差降至 $(1-2/10)^3=64/125$。若仍精确报告相对旋转，则从半圈与恒等旋转可以恢复整条地址码及其逐位反码所成的无序对。仪器只需在这一对中判别哪一串更接近所报的三个标准。出错须至少两拍同时翻号，因此总变差为 $1-2[3(1/10)^2(9/10)+(1/10)^3]=118/125$。任取两拍时，两页的读数在加噪前就同律，加噪后也同律。

`MODEL / ARGUED / CERT` 若每拍仍以 $1/10$ 翻号，三拍间却可任意相关，校准还须知道什么？假设误码向量与整条排程及所选页独立，令 $\theta$ 为三拍合计有奇数个误码的概率。单独看三个标准，两页的总变差是 $1-2\theta$。连同相对旋转一并读出时，精确值只需知道同一个 $\theta$。在 $0\le\theta\le1/10$ 上仍是 $1-2\theta$，在 $1/10\le\theta\le3/10$ 上则为 $7/10+\theta$。原因是旋转已确定一个互补码字对，余下的比较就是误码律与逐位取反后的误码律。四个互补对的概率差由三个单拍符号均值和三拍符号乘积均值 $1-2\theta$ 唯一决定。三拍全都一起翻号时，两种读头均给 $4/5$，已达到保留旋转时的最坏值。若每个单误码各以 $1/10$ 发生，余下全无误码，则两种读头分别给 $2/5$ 与 $1$。 [任意误码耦合的计算与门表复验](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7371629302)

对任意 $m\ge2$ 个拍位，这种两地址排程也有逆向判据。记 $p(x)$ 为排程质量，$\bar x$ 为逐位反码，$\delta(x)=p(x)-p(\bar x)$。删去第 $i$ 拍仍无法辨页，等价于 $\delta(x\mathbin{\oplus}e_i)=-\delta(x)$。若每拍都可如此删去，沿立方体的边传播可得 $\delta(x)=c(-1)^{\sum_i x_i}$。偶数拍时必有 $c=0$。奇数拍而 $c\ne0$ 时，每对反码至少有一个地址码带正质量，故至少有 $2^{m-1}$ 条路线。若恰有这么多条，每对反码只有一端有质量，其值恒为 $|c|$；所有路线正好在同一奇偶层等权。 [补位质量与两种带噪读头](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369903494)

固定两拍各自的 $64$ 门边际分布 $a,b$，在所有具有这两个边际的联合地址律上优化。若预先限定哪些时刻可以相继曝光，允许的耦合还会缩小。给每拍各建一张相同的无向简单图，顶点是地址。标准相反的每对地址 $u,u'$ 连一条边，以无序矩阵对 $\{A,A^{-1}\}$ 为标记，其中 $A=R_{u'}^{-1}R_u$。两图分别赋非负边权，每个顶点的入射总权至多为对应的 $a_u$ 或 $b_u$，每种标记在两图上的总权相等。令 $M$ 为单图总边权的最大值。对每一对相反的完整读数，只配对两侧质量中较小的部分；将其拆回地址，每单位配对在两拍各用同标记边的一单位容量，因为相对旋转相同当且仅当 $R_{v'}^{-1}R_v=R_{u'}^{-1}R_u$。反过来，逐标记配对两图边权，按此等式定向，便为两个相反的读数各配置同量概率；剩余边际用任意耦合补齐。逐个无序读数对计数一次，每单位匹配使两页共同质量增加两单位。故最小总变差为 $1-2M$。门图的 $72$ 条边分属七类，边数为 $16,16,16,6,6,6,6$。 [配对构造与有理数证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369598770)

实验瓶身的瓶颈和瓶壁各有一条原像圆周，它们在空间中重合成一条平凡结 $\Gamma$（手工推导）。令 $v=v_-$、$k=\cos v$，以 $\Gamma_s(v)=B(u_s(k),v)$ 将瓶颈的参数图收到中央截面，其中 $u_s(k)=(1-s)u_-(k)$，$0\le s\le1$。前面的区间证书给出 $m'(k)>0$，故 $s<1$ 时 $u_s'(k)>0$。 [自交圆周及横截性计算](#ch30-bottle-double-circle)

为何收缩时交线始终保持嵌入？在 $s<1$ 所经过的颈带上取 $b=-\sin u>0$、$c=\cos u$，则 $b<3/5$、$c>4/5$。原始 $y$ 坐标是 $4b^2-kRf/2$，其中 $f=b^3(16c^4-1)>0$。由 $R\le2/5$、$|R_u|\le2/3$ 及 $|f_u|\le45b^2c$ 得

$$
\left|\partial_u(Rf/2)\right|\le5b^3+9b^2c\le(153/20)bc<8bc.
$$

因此 $y$ 对 $u$ 的偏导严格为负，对 $k$ 的偏导也严格为负。沿 $\Gamma_s$，相同的 $y$ 读数必有相同的 $k$，再由 $z=R\sin v$ 区分角度。浸入性保证 $\Gamma_s$ 的切向量处处非零。终点 $\Gamma_1(v)=\frac25(-\cos v,0,\sin v)$ 是平面圆。

沿每一片曲线，以 $T$ 表示 $v$ 递增方向的单位切向量，取瓶面单位法向 $n$。瓶颈法向随 $\Gamma_s$ 连续变形，在中央截面变成常向量 $\pm e_y$。在 $\Gamma$ 上，两叶横截给出 $T^\perp$ 中线性无关的法向，归一化的线性插值将它们连起来。由紧致性与管状邻域，整段变形可取同一个充分小的带宽，使每片带都保持嵌入。终点的平面圆和法向推离圆各自围住一张平行圆盘，这两张圆盘互不相交。故原交线与任一叶的法向推离之间的整数链接数都是 $0$。

在零链接标架的平面圆端，$(T,n\times T,n)$ 绕原始 $+y$ 轴转一整圈。若换成自链接数为 $\ell$ 的标架，法向相对零链接标架绕 $T$ 的有向绕数为 $\ell$，旋量提升一圈的端点符号便是 $(-1)^{1+\ell}$。这里两叶的 $\ell$ 都为 $0$，故一圈到达 $-q_0$，两圈回到 $q_0$。将标架回路 $F(v)$ 右平移为 $F(v)F(0)^{-1}$，便得到与上面定轴回路相同的带基点同伦类。

::: {.example #ex-ch30-mobius-720-spinor-and-klein-throat-reflux-audit title="定量核验：半周与直角整旋量 360° 反号 / 720° 复原及五档克莱因喉道回流账本"}
我们用纯整数四元数算术逐拍核验双圈旋量闭环与五档喉道尺度回流对账表（`手工推导` / `NUM`）：

1. **纯虚半周步元 $\mathrm{step} = (0, 1, 0, 0) = \mathbf{i}$ 与整直角空间生成元 $g = (1, 1, 0, 0)$ 的双圈闭环**：步元 $\mathbf{i}$（单拍空间转 $180^\circ$）满足 $\mathbf{i}^1 = (0,1,0,0) \sim [0:1:0:0]$、$\mathbf{i}^2 = (-1,0,0,0) \sim [1:0:0:0]$（$360^\circ$ 射影一圈归位而旋量反号）、$\mathbf{i}^4 = (+1,0,0,0)$（$720^\circ$ 复原）；而整直角生成元 $g = (1,1,0,0)$（$\lVert g\rVert^2 = 2$，单拍诱导整正交 $90^\circ$ 旋转 $\mathrm{Ad}(g)(v_1,v_2,v_3) = (v_1,-v_3,v_2) \in \mathrm{SO}(3,\mathbb{Z})$）八拍幂精确等于：

   $$
   \begin{aligned}
   g^1 &= (1, 1, 0, 0), & g^2 &= (0, 2, 0, 0), & g^3 &= (-2, 2, 0, 0), & g^4 &= (-4, 0, 0, 0) \sim [1:0:0:0], \\
   g^5 &= (-4, -4, 0, 0), & g^6 &= (0, -8, 0, 0), & g^7 &= (8, -8, 0, 0), & g^8 &= (+16, 0, 0, 0) \sim [1:0:0:0].
   \end{aligned}
   $$

2. **三族精确旋量在关键转角处的叶号同步对照表**（与 [`sqrt_two_spinor`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor) 的 $u_{90}^8 \equiv 1$ 及 [`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit) 的 $120^\circ$ 六拍轨道互证）。表中腰点与视界的坐标取自绕 $\mathbf i$ 轴的路径，保真度均以单位元射线 $[1:0:0:0]$ 为基准。体对角路径一拍转 $120^\circ$，单位旋量为 $g_{120}=(1+\mathbf i+\mathbf j+\mathbf k)/2$。

| 空间累计转角 | 半周步元 $\mathbf{i}^m$ | 直角整旋量 $g^m = (1,1,0,0)^m$ | 体对角有号旋量 $g_{120}^m$ | 射影射线归位与有号旋量叶态 |
| --- | --- | --- | --- | --- |
| $0^\circ$（初态） | $(+1, 0, 0, 0)$ | $(+1, 0, 0, 0)$ | $(1, 0, 0, 0;\, 1)$ | 基准射线 $[1:0:0:0]$，正叶 $+\psi_0$ |
| $90^\circ$（`1/2` 腰） | —（半拍中间态） | $(1, 1, 0, 0)$（$m=1$） | —（首拍 $120^\circ$ 前） | 自对偶赤道腰 $[1:1:0:0]$，对单位元射线的保真度为 $\frac{1}{2}$ |
| $180^\circ$（视界） | $(0, 1, 0, 0)$（$m=1$） | $(0, 2, 0, 0)$（$m=2$） | —（介于 $120^\circ$ 与 $240^\circ$） | 对径视界 $[0:1:0:0]$，$\kappa = 0$ |
| **$360^\circ$（一圈）** | **$(-1, 0, 0, 0)$（$m=2$）** | **$(-4, 0, 0, 0)$（$m=4$）** | **$(-1, 0, 0, 0;\, 1)$（$m=3$）** | **射影归位 $[1:0:0:0]$，旋量翻入负叶 $-\psi_0$** |
| $540^\circ$（再穿视界） | $(0, -1, 0, 0)$（$m=3$） | $(0, -8, 0, 0)$（$m=6$） | —（介于 $480^\circ$ 与 $600^\circ$） | 二度穿过对径视界 $[0:1:0:0]$，$\kappa = 0$ |
| **$720^\circ$（两圈）** | **$(+1, 0, 0, 0)$（$m=4$）** | **$(+16, 0, 0, 0)$（$m=8$）** | **$(+1, 0, 0, 0;\, 1)$（$m=6$）** | **定轴两圈闭合，有号旋量精确恢复 $+\psi_0$** |

3. **五档克莱因喉道尺度回流账本（$k \in \{1, 2, 3, 4, 8\}$）**：核验外叶 $[1:k:0:0]$（$x/w = k$）与内叶反演像 $[k:1:0:0] = [\mathcal{J}(1,k,0,0)]$（$x/w = 1/k$）对 `1/2` 腰点 $[1:1:0:0]$ 的有理保真度恒等式：

| 尺度阶梯 $k$ | 外扩尺度射线 $[1:k:0:0]$ | 克莱因内翻射线 $[k:1:0:0]$ | 共享腰部有理保真度 $\frac{(1+k)^2}{2(1+k^2)}$ | 六位小数读数与史瓦西喉道 $\tilde{r} \leftrightarrow \tilde{r}^{-1}$ 对偶定位 |
| --- | --- | --- | --- | --- |
| $k = 1$ | $[1:1:0:0]$ | $[1:1:0:0]$ | $\mathbf{1}$ | $1.000000$（腰点对自身的保真度。$r=M/2$ 时，$I_M$ 固定对应半径，$\tilde r=1$） |
| $k = 2$ | $[1:2:0:0]$ | $[2:1:0:0]$ | $\mathbf{\frac{9}{10}}$ | $0.900000$（二倍频内外镜像壳，$\tilde{r} = \frac{1}{2} \leftrightarrow 2$） |
| $k = 3$ | $[1:3:0:0]$ | $[3:1:0:0]$ | $\mathbf{\frac{4}{5}}$ | $0.800000$（`3-4-5` 毕达哥拉斯对偶层，$\tilde{r} = \frac{1}{3} \leftrightarrow 3$） |
| $k = 4$ | $[1:4:0:0]$ | $[4:1:0:0]$ | $\mathbf{\frac{25}{34}}$ | $0.735294$（四倍频深井—远场回流对，$\tilde{r} = \frac{1}{4} \leftrightarrow 4$） |
| $k = 8$ | $[1:8:0:0]$ | $[8:1:0:0]$ | $\mathbf{\frac{81}{130}}$ | $0.623077$（八度卦限回流层，随 $k \to \infty$ 单调趋近极点下界 $\frac{1}{2}$） |
:::

固定一对等时路线，将各自的出发切线沿原路平行移动。在腰球上的一组坐标 $e_1,e_2,e_3$ 中，取 $0<C<\pi/4$、$q=(e_1+e_3)/\sqrt2$、$q_*=\cos C\,e_2-\sin C\,e_3$。沿短大圆弧，一路从 $q$ 经 $e_3$ 到 $q_*$，另一路经 $e_1,e_2$ 到 $q_*$。两路的圆心角总和均为 $3\pi/4+C$，相同速率下到达时刻相同。第一条出发切线运输后沿 $-e_1$，第二条沿 $-\sin C\,e_2-\cos C\,e_3$，两者正交。在端点选一个共同的有序测量标架，把这两线取作 $j,k$。以下实验规定用 [§30.6 的素数旋子](ch30-s06-information-generability-and-missing-arc-gaps.md) $[1:2:0:0]$ 同时校准它们。每一步在 $jk$ 平面乘 $(-3+4i)/5$。写 $A_n+iB_n=(-3+4i)^n$，[§30.7 的有序平方读数](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) 在第一条路线上为 $(A_n^2,B_n^2)/25^n$，第二条交换两项。因 $A_n^2+B_n^2=25^n$ 为奇数，两项总有差别。第一步已给出 $(9/25,16/25)$ 与 $(16/25,9/25)$。[两条等时路线及其共同标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353692840)

将分量绝对值比规定为尺度 $s$，向上表的喉道读头输入 $F(s)=(1+s)^2/[2(1+s^2)]$，坐标轴按连续延拓取 $1/2$。写 $x,y$ 为两个归一化平方，则 $F=1/2+\sqrt{xy}$，交换它们保持乘积，两条路线都给出 $F_n=1/2+|A_nB_n|/25^n$。例如第一步同为 $49/50$。这个有理数仍能确定步数。由 $A_1=-3,B_1=4$ 及高斯整数乘法，$n\ge1$ 时有 $B_n\equiv2A_n\pmod5$，$A_{n+1}\equiv4A_n\pmod5$，故 $5\nmid A_nB_n$。分子 $25^n+2|A_nB_n|$ 为奇数，所以既约分母恰为 $2\cdot25^n$，在 $n=0$ 也成立。以[下一节的佩尔计数](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md#sec-ch30-9-3) $0,1,8,63,496,\ldots$ 指定读数步数时，分母中 5 的指数依次为 $0,2,16,126,992,\ldots$。在这套设置下，同一个读数确定了时钟位置，两条路线却给出相同的时间序列。[有理读数与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356430763)

`MODEL` 换一套读出，看看两路读数相同的情形能否经受换门。把同一对正交切线装入门标架中，以 $e_1,(e_2+e_3)/\sqrt2$ 为测量平面的有序基。单位方向 $w$ 给出无序份额对 $(s,1-s)$，其中 $s=|(1,1,1)\cdot w|^2/3$。只用 $g(x,y,z)=(x,-y,-z)$、$h(x,y,z)=(z,x,y)$ 及其复合。当两线装在 $45^\circ$ 和 $-45^\circ$ 时，每种设置下两路的份额对都相同。分析轴遍历四条体对角线，其中两条只读到相同的第一坐标平方，另外两条给出互补份额。让两条输入线相对固定分析轴转过校准的 $45^\circ$，再依次施加 $h$、$g$，两路的较暗端口份额变为 $0$ 和 $1/3$。

若两路共用的安装角未知，取黎曼 $\zeta$ 函数第一个正零点的纵坐标 $\gamma$。经典临界线定理 [@conj-riemann-hypothesis] 给出 $\rho=1/2+i\gamma$。对素数 $3,5,13,19$ 分别测量两路在转动前及重新制备后转过 $\gamma\log(p)/4$ 的读数。每次测量都依次施加 $h$、$g$。保留素数与转动前后的标签，也保留同一路的两个端口份额，去掉路线名与端口名。与之竞争的拟合要求每次测量中两路给出相同的份额对。每种拟合可把一个素数的整组报告视为任意值。

安装角为 $\theta$ 时，两路的较暗份额为 $\cos^2\theta/3$ 和 $\sin^2\theta/3$。两种拟合至少共用两个完好的素数报告。在每个共用读数中，两种模型能拟合同一份报告，当且仅当两个较暗份额的差不超过原始份额误差上限的四倍。要使这些差值的最大值最小，就给包含 $0$ 和两个共用增量 $\gamma\log(p)/(2\pi)$（模一）的最短圆弧取中点。第一个正零点给出素数对 $13,19$，弧长 $L$ 约为 $0.376156578$ 圈。将两路都取 $(1/6,5/6)$ 的等读数报告与实际读数取中点，可在误差达到 $\sin(\pi L/2)/12$ 时得到首个有歧义的报告。这个误差介于 $0.046423323$ 与 $0.046423324$ 之间。因此每个完好份额的绝对误差即使达到 $0.0464$，仍可排除两路读数相同的解释。[推导与首个纵坐标的区间计算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7361468327)

<a id="ou-waist-four-phase-replay"></a>

**四档回放中的有序边（MODEL / ARGUED）。** 另取一对端点对齐、等长的单转弯和双转弯腰面路线，采用理想拼接、列维–奇维塔平行移动与共同的有向末端标架。在超静态乘积时空中以同一恒定亚光速运行，两路的到达时刻与固有时都相同。以相对旋子 $s=(180-19\mathbf{i})/181$ 作标定，同次制备共用出发旋量。选单转弯末态射线 $[q]=[1:2:0:0]$，镜像准备为 $[\mathcal{J}(q)]=[2:1:0:0]$。在窗 $\operatorname{span}(1+\mathbf{i})$ 内及其正交补上的归一投影能量均为 $(9/10,1/10)$。 [等长路线与平面旋子标定](https://github.com/the-omega-institute/trureturing-books/blob/6b8ca3ecbf1dfcfa28145cb1202202488245afea/books/omega-unification/zh/appendix-g-waist-spin-calibration.md#L5)

由[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，第四个正零点 $\rho_4=1/2+i\gamma_4$ 的回放相位 $e^{16(\rho_4-1/2)r}$ 为单位复数。仪器可调 $|r|\le\pi/(32\gamma_4)$，按角度递增选 $z_1=-i,\ z_2=(3-4i)/5,\ z_3=(3+4i)/5,\ z_4=i$，并可编程两个时隙的联合分布。以每格概率 $1/16$ 为底表，沿有向环 $1\to2\to4\to3\to1$ 每格加 $1/16$，反向边每格减 $1/16$，得 $P_+$，反转整个环得 $P_-=P_+^{\mathsf T}$。两个时隙各自均匀，两张表的对称部分相同。由于 $\bar z_1z_2=\bar z_3z_4$ 且 $\bar z_1z_3=\bar z_2z_4$，反对称增量在每个相位差处抵消，所以完整的相位差分布相同。任意逐次共用的相位原点都在相位差中消去。

固定门 $G(v)=h v\bar k$，其中 $h=(1-\mathbf{i}-\mathbf{j}-\mathbf{k})/2$、$k=(1-\mathbf{i}+\mathbf{j}+\mathbf{k})/2$，令 $H(v)=v\mathbf{i}v^{-1}$。用 $C(v)=\|H(G(v))-G(H(v))\|^2$ 形成归一化路线对比 $b(v)=181[C(sv)-C(v)]/76$，另作镜像准备以标定奇分量 $A(q)=[b(q)-b(\mathcal{J}(q))]/2$。在子午面 $v=w+x\mathbf i$ 上，四元数乘法给出 $C(v)=2+2(w^2-x^2)/(w^2+x^2)$。代入 $q=1+2\mathbf i$ 得 $A(q)=57/905$，镜像时反号。若仪器记录 $A(q)\mathbb{E}\operatorname{Im}[(\overline{z_J}z_K)^m]$（$J,K$ 是依次抽取的档位），则任意谐波 $m\ge1$ 都无法区分两张表。再让仪器保留第 3、4 档的身份和次序，读出 $A(q)(P_{34}-P_{43})\operatorname{Im}(\bar z_3z_4)$，两张表分别给出 $-171/36200$ 与 $+171/36200$。在已知且固定的 $[1:2]$ 装置上，每项可分别带绝对误差，误差上限严格小于 $171/36200$ 时必可区分，等于该值时两个区间恰在零处相交。在镜像装置上调换联合表的次序则保持全部带符号读数。这一额外通道依赖仪器保存档位标签和先后次序。

对这四个相位，令 $f=P-P^{\mathsf T}$，$x=f_{23},\ y=f_{24},\ z=f_{34}$。两时隙边缘分布相等使 $f$ 的行和为零，其余三个上三角元由这三个元确定。将前两项正弦谐波和有序边读数都除以已知的非零 $A(q)$，分别记为 $L_1,L_2,E$。

$$
L_1=\frac{24}{25}x+\frac65(y+z),\qquad L_2=\frac{864}{625}x,\qquad E=\frac35z.
$$

依次由 $L_2,E,L_1$ 求出 $x,z,y$，已知对称表便可重建带次序的两时隙联合表。[回放模型、环流恢复与误差计算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7358183420)

**腰球上的两站读数（模型算例）。** 回到端点旋子作用之前。把各路离开 $e_3$ 或 $e_1$ 的时刻取为弧长零点，则中段分别为 $p_1(t)=\sin t\,e_2+\cos t\,e_3$、$p_2(t)=\sin t\,e_2+\cos t\,e_1$。取标称轴方向 $(-h,1,h)$，其中 $h=1/10$。每条候选路线各自拟合一根固定的无向探测轴 $n$ 和一个固定的弧长偏移 $\lvert\delta\rvert\le\kappa$，轴与标称轴的夹角至多为 $\alpha$。取 $\tan\kappa=1/30$。两个带标签的采样站取 $\tan t=1/12,1/7$，各报径向角速度的平方除以四，即 $\tfrac14(\partial_t\arccos(n\cdot p_i(t+\delta)))^2$。

写单位轴的法向分量为 $m$，沿 $e_2$ 和余弦方向的分量为 $c,b$。令 $L=c\cos(t+\delta)-b\sin(t+\delta)$，则读数为 $L^2/[4(m^2+L^2)]$。在本例所比较的帽内，两个采样站均有 $L>0$。若 $m\ne0$，每个读数反解出该站的 $L/\lvert m\rvert$。解两个线性方程并用单位长度约束，便能恢复计入偏移的探测轴，只余法向符号待定。若 $m=0$，两站都读出 $1/4$。

选取法向的正方向，使两路坐标中的标称轴分别正比于 $(h,1,h)$ 和 $(h,1,-h)$。两标称轴的面内角相差 $2\arctan h$，反向拨动两个时钟最多缩短 $2\kappa$。计入偏移后，两轴帽首次在最靠近的两帽中心之间的球面中点相触，此时 $\sin^2\alpha=200/45951$，两路在两站都依次读出 $3261636/13177189$、$4439449/17937996$。若共用时钟偏移而分别拟合轴，门槛升到 $\sin^2\alpha=1/102$。若连轴也共用，同读要求 $n\cdot e_1=n\cdot e_3$，此时门槛为 $\sin^2\alpha=1/51$。

还可以用黎曼 $\zeta$ 函数的正虚部零点 $\rho=1/2+i\gamma$ 来标定 $h$，其中实部 $1/2$ 由经典 RH 定理给出。当 $\gamma>1/2$ 时，在丢弃凯莱相位前取 $h=\Im W/\Re W$，其中 $W=(\rho-1)/\rho$。只要采样站仍在两路中段且满足上述正号条件，零安装误差下的共报条件为 $2\arctan(1/(2\gamma))\le\kappa$。对 $\tan\kappa=1/30$，纵标门槛为 $(30+\sqrt{901})/2$。所有这些零点的凯莱半径都为一。[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [角度门槛的推导与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7379686421)

**带符号的读头（模型假设与精确算例）。** 在同一终点标架中，令腰部接缝的奇偶性乘在校准标记上。一次转向取 $-v$，两次转向取 $Jv$，其中 $v=(-3j+4k)/5$，$Jv=(-4j-3k)/5$。取六个符号 $w=(a,b,c,d,e,f)$，依次对应素数 $2,3,5,7,11,13$。双侧门 $H_w$ 的有号标量为 $\Re H_w(q)$。读头只保留这个标量的带误差读数和两位标签。[双侧门的定义](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

要指定真标签，先按 $(20\Re H_w(v),20\Re H_w(Jv))$ 分组。每组内按符号字典序排列地址，负号在前，再按下表给地址依次贴上 $00,01,10,11$。

| 标量对（以 $1/20$ 为单位） | 四个标签的个数 |
| --- | --- |
| $(-16,12)$ | $(3,1,0,0)$ |
| $(-14,-2)$ | $(0,8,0,0)$ |
| $(-12,-16)$ | $(0,4,0,0)$ |
| $(-2,14)$ | $(8,0,0,0)$ |
| $(0,0)$ | $(1,3,8,4)$ |
| $(2,-14)$ | $(0,0,8,0)$ |
| $(12,16)$ | $(4,0,0,0)$ |
| $(14,2)$ | $(0,0,0,8)$ |
| $(16,-12)$ | $(0,0,0,4)$ |

让标量误差绝对值至多为 $\epsilon$，其中 $7/20\le\epsilon<2/5$。分别把两路的无条件翻位概率上限相加，右位的总预算为 $10/64$，左位为 $4/64$。让 $e=-1$ 的地址各占 $17/1024$，$e=+1$ 的各占 $15/1024$。允许两路的报告机制在给定地址后随机取样，两路报告律的最小总变差为 $9/1024$。两份报告要用同一个标量，两处标量中心的距离须不超过 $14/20$。配对的标签每差一位就要用一次翻位。把概率按 $1/1024$ 计量，计算完整配对的代价时，每单位无法配对的质量计两次翻位，最低代价为 $242$。翻位预算共 $224$ 单位，因此至少有 $9$ 单位质量无法配对。配对证书恰好匹配 $1015$ 单位，其中右位翻转 $160$ 单位，左位翻转 $64$ 单位。地址等权时，两路报告律可以相同。在上述偏置下，去掉标签仍可使两路读数相同，把带误差标量改为平方也可以。

由 [@conj-riemann-hypothesis] 中的经典 RH 定理，兰道和中的黎曼 $\zeta$ 函数非平凡零点均可写为 $\rho=1/2+i\gamma$。在零点钟模型中，按重数计入 $0<\gamma\le T$ 的零点，再等概率抽取其纵坐标。每次另取与零点独立的相位偏移 $\delta$，两路都用相对于六维环面均匀概率的密度 $1+\cos(2\pi\delta_{11})$。地址取各 $\cos(\gamma\log p+2\pi\delta_p)$ 的符号，零值归正，随后丢弃偏移。结果同样只偏置素数 $11$ 的符号。兰道公式给出两路带标签有号报告的最小总变差首项 $9\log 11/(32\pi\sqrt{11}\log T)$。[配对证书与兰道估计](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7372406143)

**带符号差读数的有序分箱（`MODEL / CERT`）。** 保留四个可能的标记 $(q_0,q_1,-q_0,-q_1)=(-v,Jv,v,-Jv)$。要把标记的符号解释为接缝奇偶性，须共用起始提升，选用带反向接缝的载体，并在载体上固定一条共同的闭合路径，使两条闭合路线的接缝奇偶性依次为奇、偶。读头的正负也须标定。每次等权抽取一个隐地址 $w=(a,b,c,d,e,f)$，在三种设置 $I=w$、$F=(a,-b,-c,d,e,f)$、$S=(a,b,c,e,d,f)$ 下共用。三个有号实部读数 $r_I,r_F,r_S$ 共用一个加性零位，各自的误差绝对值至多为 $\epsilon$。取差 $z=20(r_F-r_I,r_S-r_I)$ 消去零位。标记反号时，理想差读数也反号。

在地址 $(-1,-1,-1,+1,-1,-1)$，设置 $I$ 的四个理想读数乘 $20$ 后为 $(14,-2,-14,2)$。理想差读数点依次为 $(-12,-16),(16,-12),(12,16),(-16,12)$。分箱从零编号。五箱读头用切点 $-1,-1/2,1/2,1$，给出 $(3,1,1,3)$。六箱读头用切点 $-4,-2,0,2,4$，给出 $(4,3,1,2)$。两种读头都用一个连续奇函数和对称切点。允许的差读数取负时，$m$ 个箱中的标签 $k$ 变成 $m-1-k$。对每个 $\epsilon<1/20$，这些点在误差下仍保持所列标签。

在 $64$ 个地址等权时，取任意两个不同标记，计算两者的标签分布之间的总变差。对标记对、所有满足 $0\le\epsilon<1/20$ 的误差预算以及两边各自允许的误差律取下确界，得到读头的保证值。误差律可以随地址变化。在至多五箱的读头中，若标量是差读数的连续奇函数、切点对称、各箱宽度为正，且将任一允许的差读数取负都恰好把标签 $k$ 变为 $m-1-k$（$m$ 为箱数），则最优保证值为 $8/64$。在采用连续标量和六个正宽有序箱的所有读头中，最优保证值为 $12/64$。上面的五箱和六箱读头分别达到这两个界。有些差读数区域在误差达到临界值时相接。连续性约束了接触处附近可到达的标签集合，这个约束允许同一地址报出多个标签。第四张实验卡把定轴旋转的旋量提升与莫比乌斯带的扭转画在同一舞台上。 [读头构造与精确计数](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7379409057)

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="antipodal-octant-twist-and-720-spinor-loop" height="540"}
**对跖 $\mathcal{E}_{1/8}$ 卦限扭转与 $360^\circ$ 反号 / $720^\circ$ 旋量双圈复原实验卡（`antipodal-octant-twist-and-720-spinor-loop`）。** 两枚紫色对跖卦限楔 $\mathcal{E}_{1/8}(+,+,+)$ 与 $\mathcal{E}_{1/8}(-,-,-)$ 被一条紫色旋量莫比乌斯带与墨色转轴小旗环抱（`MODEL`）。沿底部播放栏推进所选定轴旋转，走完第一圈 $360^\circ$（$g^4 = (-4,0,0,0)$，$g_{120}^3=-1$），空间姿态归位而旋量珠与读数由青色 $+1$ 经墨色零位翻至品红色负叶 $-1$，走满第二圈 $720^\circ$（$g^8 = (+16,0,0,0)$，$g_{120}^6=+1$）方才重返青色正叶 $+1$（绿色 `LEAN ✓` 锚定 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit) 与 [`sqrt_two_spinor`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor)）。
:::

---

## 30.8.4 四层认识论审计与向 §30.9 手性非周期单砖展开的交棒 {#sec-ch30-8-4}

我们将本节的四重几何—拓扑闭合支柱浓缩为如下总览表：

| 结构支柱 | 核心精确恒等式与定量基准 | 形式化锚点与认识论等级 |
| --- | --- | --- |
| **五重欧氏投影脱魅** | $[w:x:y:z] \equiv [-w:-x:-y:-z]$；$\mathbb{RP}^3 \setminus \mathbb{RP}^2 \cong B^3$ 对比 $S^2$ 双侧分离 | [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)、[`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides)、[`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)（`LEAN ✓` + `MODEL`） |
| **双莫比乌斯缝合克莱因瓶** | $\mathcal{K}_{\mathrm{Klein}} \cong \mathcal{M}_+ \sqcup_{S^1} \mathcal{M}_-$，$\partial\mathcal{K} = \emptyset$，$\chi = 0$；$\Phi_\varepsilon$ 在 $0<\varepsilon<1$ 时给出径向嵌入，实验瓶形的 $\widehat B_\lambda$ 光滑嵌入当且仅当 $\lambda\ne0$ | 粘合属 `文献结果`，两种嵌入见 `手工推导` |
| **克莱因喉道尺度回流** | $\mathcal{J}(q) = \overline{q}\mathbf{i}$是行列式为 $-1$ 的四阶整等距变换。其子午反射互换 $[1:k]$ 与 $[k:1]$，两者共享 $\kappa = \frac{(1+k)^2}{2(1+k^2)}$，在 $k=1,2,3,4,8$ 时依次为 $1, \frac{9}{10}, \frac{4}{5}, \frac{25}{34}, \frac{81}{130}$ | `手工推导`给出整等距性、在四维空间中的阶与行列式、子午反射及一般的共享保真度公式。表列五个数值属 `NUM`。$x\mapsto 1/(1+x^2)$ 在 $x=1$ 处的二阶有理射流在 `Jet2.Equivalent` 下等价于 $\langle 1/2,-1/2,1/4\rangle$（`LEAN ✓` [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）。对正实数 $M,r$，$I_M(r)=M^2/(4r)$ 是对合。它保持面积半径，在拉回下保持径向度规系数，并交换 $r=M/2$ 的两侧。面积半径至少为 $2M$，且等号恰在 $r=M/2$ 时成立（`LEAN ✓` [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)）。 |
| **$720^\circ$ 对跖旋量闭环** | 定轴提升 $q(2\pi)=-1$、$q(4\pi)=+1$，两端点投到同一旋转。实验站点 $g^4=(-4,0,0,0)$、$g^8=(16,0,0,0)$。 | 定轴提升由手工推导。对跖卦限与喉道的诠释属 `MODEL`。冻结锚点见 [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`sqrt_two_spinor`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor)、[`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit)。 |

最后，我们将本节全部内核声明、拓扑与物理经典文献以及开放边界封入四层认识论审计框：

::: {.remark #rem-ch30-mobius-klein-lawson-jordan-brouwer-literature title="莫比乌斯带、克莱因瓶、劳森极小曲面、若尔当—布劳威尔分离与 4π 旋量干涉的文献脉络及四层认识论审计（文献结果 / OPEN）"}
本节全部论断按以下四层认识论契约严格分界：

1. **Lean 4 内核验证锚点（书库锁文件选定的 `trureturing@dev` 版本）**。出版锁对 [@thm-ch30-mobius-klein-omega-axiom-free-anchors] 的六条定理均记录 `axioms = []`（蓝色 **`LEAN ✓ · 无公理`**）。在 [@thm-ch30-mobius-klein-double-cover-throat-anchors] 的十一条定理中，`g120_spin_six_beat_orbit`、`sqrt_two_spinor`、`cayley_antipodal_closure` 与 `kappa_scale` 各记录 `["propext"]`。`isotropic_schwarzschild_throat_and_inversion_isometry` 记录 `["Classical.choice", "Quot.sound", "propext"]`。其余六条省略 `axioms`，具体依赖未知，许可上界为这三个标准公理。

2. **经典拓扑、微分几何与旋量干涉文献脉络（`文献结果`，超出上述冻结声明的部分未在本书形式化）**：单侧不可定向带由 A. F. Möbius（1858 年巴黎科学院征文手稿，载 *Gesammelte Werke* Bd. II, 1886）与 J. B. Listing（1858，刊于 *Abh. K. Ges. Wiss. Göttingen* **10**, 97–182, 1862）独立发现；两条莫比乌斯带沿边界缝合而成的无边界不可定向闭曲面由 F. Klein（*Math. Ann.* **21**, 141–218, 1882）引入；单连通欧氏空间与球面中闭超曲面的双侧分离与可定向性阻碍见 C. Jordan（*Cours d'analyse*, 1887）、L. E. J. Brouwer（*Math. Ann.* **71**, 314–319, 1911）、J. W. Alexander（*Proc. Natl. Acad. Sci. USA* **10**, 6–8, 1924）与 H. Samelson（*Proc. Amer. Math. Soc.* **22**, 300–301, 1969），非单连通 $\mathbb{RP}^3$（其中闭不可定向曲面的交叉帽数必为奇数）与透镜空间 $L(4n, 2n\pm 1)$（无自交嵌入克莱因瓶）的分类判据见 G. E. Bredon & J. W. Wood（*Invent. Math.* **7**, 83–110, 1969）；偶维球面切向量场奇点与 $\chi = 0$ 无奇点流判据见 H. Poincaré（*J. Math. Pures Appl.* (4) **1**, 167–244, 1885）与 L. E. J. Brouwer（*Math. Ann.* **71**, 97–115, 1912）；三维球面 $S^3$ 中的浸入极小克莱因瓶 $\tau_{2,1}$ 由 H. B. Lawson Jr.（*Ann. of Math.* **92**, 335–374, 1970）构造；$720^\circ$ 旋量皮带戏法与中子干涉仪 $4\pi$ 旋量相位实验验证见 P. A. M. Dirac（*The Principles of Quantum Mechanics*, 1930）、Y. Aharonov & L. Susskind（*Phys. Rev.* **158**, 1237–1238, 1967）以及 H. Rauch 等人（*Phys. Lett. A* **54**, 425–427, 1975）；

3. **精确有理算术与四维无自交抬升推导（`手工推导`）**：四元整坐标反号保真不变律 $\kappa(-p, -q) = \kappa(p, q)$、欧拉示性数粘合归零 $\chi(\mathcal{K}_{\mathrm{Klein}}) = 0$、四维径向抬升 $\Phi_\varepsilon(x, y) = (1 + \varepsilon\cos y)\tau_{2,1}(x, y)$ 在商流形 $\mathbb{R}^2 / \langle T_1, T_2\rangle$ 上的单射证明、实验瓶形抬升 $\widehat B_\lambda$ 当且仅当 $\lambda\ne0$ 时为光滑嵌入的证明、定轴旋量提升的端点计算、反定向整等距变换 $\mathcal J$ 的行列式、阶、不动点与子午尺度倒数关系及 [@ex-ch30-mobius-720-spinor-and-klein-throat-reflux-audit] 的旋量幂次与五档回流分数表均由初等精确算术与解析恒等式直接核验；

4. **统一模型诠释与开放前沿边界（`MODEL` / `OPEN`）**：太极克莱因—喉道回流模型 $\mathfrak{K}_\Omega$（[@def-ch30-mobius-klein-taiji-and-throat-reflux-model]）属跨领域 **`MODEL`**；从离散三元比较网涌现连续四维自旋-$2$ 爱因斯坦引力动力学（[@prob-ch34-gravity-dynamics-and-coupling]）、黑洞视界量子信息幺正性（[@prob-appendix-d-time-horizon]）以及全息爱因斯坦—罗森虫洞桥与量子纠缠等价猜想 $\mathrm{ER}=\mathrm{EPR}$（[@conj-er-equals-epr]）均严格保持 **`OPEN`**。
:::

至此，从内割弦枢轴隧穿、阿秒时间双缝、以旋代差矢高微积分、无折角原初极小圆弧时空体 $\mathcal{B}_\Omega$、无超越数有理路径积分与体积—时钟反比律，到卦限信息原子 $\mathcal{E}_{1/8}$、五重欧氏投影脱魅与双莫比乌斯缝合的太极克莱因瓶喉道回流，平直切线坐标硬塞给物理学的折角、奇点、内外隔离墙与套娃容器幻影已一扫而空！

[§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)将把太极克莱因流形的平直切面投影作为 `MODEL`，与二维手性非周期单砖 **`Spectre`** 的 $7+1$ 鱼眼核和三维强非周期单砖 **`Chair44`** 的八卦限缺一角结构及 $24$ 面板同手性锁作比较。两种单砖的替换规则各有独立依据。随后[§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)合拢八分球贝里路径积分与本源“自指 $\theta^*$”时间引力，再由[第三十一章](ch31-arc-calculus-and-riemann-hypothesis.md)接续算术素数圆弧。启程之前，可在下方实验室探索这五张卡。

::: {.viz src="taiji-klein-mobius-reflux-sandbox" height="620"}
**五重欧氏投影脱魅、双莫比乌斯缝合太极克莱因瓶、克莱因喉道尺度回流与 $720^\circ$ 旋量闭环完整交互实验室（`taiji-klein-mobius-reflux-sandbox`）。** 完整三栏暗色实验室集成双视角透镜切换、中央三维实体舞台、底部连续曲线对照小图条（`.strip`）与播放栏（`footer.rail`）、右栏参数面板（`#ctlPanel`）与实时读数以及形式化依据分层框（`#basis`）与原理抽屉，支持自由遍历全部五张递进实验卡并双向调节五屏影子站、双莫比乌斯沿 `1/2` 腰缝合进度 $\lambda$ 与瓶形／$8$ 字浸入切换、克莱因喉道回流 $\lambda$ 与尺度档位 $k \in \{1, 2, 3, 4, 8\}$、$0^\circ \to 720^\circ$ 定轴旋量路径及第四坐标 $w = \sin 2u$ 抬升比 $\lambda$（紫色渲染斯坦纳罗马射影曲面、`S² ⊂ S²` 同心圆环、`1/2` 临界边界与喉道腰环 $S^1$、对跖卦限楔与旋量莫比乌斯带，青色标示点 $p$、阳莫比乌斯带 $\mathcal{M}_+$、外扩球壳 `[1:k]`、$0^\circ / 720^\circ$ 正叶旋量珠与放大镜中的瓶壁环，品红色标示对跖点 $-p$、阴莫比乌斯带 $\mathcal{M}_-$、内翻球壳 `[k:1]`、$360^\circ$ 负叶旋量珠与放大镜中的瓶颈环，墨色绘制像点 $f(p)$ 与欧氏影子屏、行者与法向及无奇点切向流、$\mathcal{J}$ 子午回流线、旋量转轴小旗与第四坐标 $w$ 标尺轴，琥珀色严格专用于当前激活控件与三维舞台可拖手柄，红色严格专用于依据面板与原理抽屉内的三枚 `OPEN` 猜想与开放问题徽章，蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 徽章分别锚定六条零公理定理与十一条通用冻结定理）。
:::
