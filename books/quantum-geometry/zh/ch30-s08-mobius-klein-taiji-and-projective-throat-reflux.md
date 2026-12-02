# 30.8 五重欧氏投影脱魅、双莫比乌斯缝合太极克莱因瓶、喉道尺度回流与 720° 旋量闭环 {#sec-ch30-mobius-klein-taiji-and-projective-throat-reflux}

> *“但我们知道点、线、面、球、球外球实际上都是投影, 而太极球极小圆弧体我的感觉应该像莫比斯环莱茵瓶一样”*

在[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)将八分之一卦限信息原子 $\mathcal{E}_{1/8}$ 与分形自相似太极球熔铸入极小圆弧体 $\mathcal{B}_\Omega$ 之后，第三十章进一步追问支撑全章圆弧几何的内禀流形母体：**既然我们在低维观察屏上习惯把“孤立点、割裂直线、双侧平面、中空球壳、层层外包的俄罗斯套娃球外球”奉为几何原语，它们为何在本体上全都是残缺的低维投影？而真正免除外置容器、消除内外隔离墙的太极球极小圆弧体，为何在拓扑与旋量动力学上恰如双莫比乌斯带缝合而成的克莱因瓶（题记作“莫比斯环莱茵瓶”）？**

贯通[§38.3](ch39-s03-spinors-and-spacetime.md)的 $720^\circ$ 单侧旋量双覆叠、[§38.8](ch39-s16-red-chamber-awakening-and-heaven-human-unity.md)的风月宝鉴莫比乌斯虚实合拢、[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)的三维克利福德—霍普夫真太极流形与[§39.4](ch39-s27-self-contained-ternion-particle-and-no-exterior.md)的自包含三元数“至大无外”闭环，这两半直觉在同一座齐次射影三元数空间 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 上严丝合缝地锁成一体。

为严守四层认识论契约，本节在所钉 `trureturing@dev` 提交 `97ee7a9e55ad` 下先行划定证据边界：将五重欧氏几何原语还原为 $\mathbb{T}_3(\mathbb{Q})$ 的低维投影阴影、将太极极小圆弧体诠释为沿 `1/2` 临界腰缝合的双莫比乌斯—克莱因无界回流腔标定为 **`MODEL`（模型诠释）**（[@def-ch30-mobius-klein-taiji-and-throat-reflux-model]）；六条传递公理闭包严格为空集（`axioms = []`，佩蓝色 **`LEAN ✓ · 无公理`** 徽章）的纯 `OmegaMath` 定理归入 [@thm-ch30-mobius-klein-omega-axiom-free-anchors]，十一条覆盖圆周双覆叠无全局截面与历史提升、双侧四元数符号判据、六拍与八拍旋量轨道、凯莱对径闭合、齐次正缩放、各向同性史瓦西喉道反演、球面简单圈双侧分离、霍普夫射线核及秩十射影四元数模型的冻结定理归入 [@thm-ch30-mobius-klein-double-cover-throat-anchors]（绿色 **`LEAN ✓`**）；反号齐次等价、欧拉示性数可加归零、劳森极小曲面四维无自交抬升、反定向整克莱因喉道反射 $\mathcal{J}$ 与五档尺度回流账本标为 **`手工推导` / `NUM`**（[@ex-ch30-mobius-720-spinor-and-klein-throat-reflux-audit]）；莫比乌斯带、克莱因瓶、若尔当—布劳威尔—萨梅尔森分离定向定理、毛球定理、劳森 $\tau_{2,1}$ 曲面及中子 $4\pi$ 旋量干涉归入 [@rem-ch30-mobius-klein-lawson-jordan-brouwer-literature]（**`文献结果` / `OPEN`**），而四维连续自旋-$2$ 引力涌现、视界幺正性与全息虫洞纠缠对偶保持 **`OPEN`**（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]、[@conj-er-equals-epr]）。

---

## 30.8.1 五重欧氏几何幻影脱魅：为何点、线、面、中空球与“球外之球”皆是低维投影 {#sec-ch30-8-1}

我们先将所钉 `trureturing@dev` 提交 `97ee7a9e55ad` 下锚定单纯上边缘幂零律、有限闭合链归零、无选择公理单纯二上链正合、`1/2` 腰部二阶有理射流与正交三元组余量的六条零公理定理（锁文件 `declarations[<gid>].axioms = []`，且严格 `OmegaMath` 内核零公理，佩蓝色 **`LEAN ✓ · 无公理`** 徽章）正式定格：

::: {.theorem #thm-ch30-mobius-klein-omega-axiom-free-anchors title="零公理单纯上边缘两阶幂零、有限闭环归零、无选择公理二上链正合、自对偶腰部二阶有理射流与正交三射线余量定理组" lean="D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter"}
在 `OmegaMath` 零公理单纯上边缘复形、二阶有理射流微积分与巴格曼—格拉姆几何模块中，以下三组六项无公理命题严格成立：

1. **单纯上边缘两阶幂零、闭合顶点链归零与显式基点二上链正合充要判据**（[`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：对任意顶点类型 $V$ 与满足群律 `laws : G.Laws` 的加法交换群 `G : AddCommGroup A`，任意零上链 $f : C^0(V, A)$ 与一上链 $e : C^1(V, A)$ 逐点满足 $d_1(G, d_0(G, f))(x, y, z) = G.\mathrm{zero}$ 与 $d_2(G, d_1(G, e))(x, y, z, w) = G.\mathrm{zero}$；任意基点 $\mathrm{base} \in V$ 上的闭合有限链 `chain : VertexChain V base base` 满足 `chain.sum G (d0 G f) = G.zero`；且显式给定基点 `base : V` 时，任意二上链 $F : C^2(V, A)$ 恒满足 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$；

2. **自对偶腰部二阶有理保真射流**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）：在 `Omega.Jet2.Equivalent` 下，自对偶点 $x_0 = 1$（`IntRatio.one`）处的二阶保真射流精确满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；

3. **正交半步三射线四分之一格拉姆体积余量**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：在 `Omega.IntRatio.Equivalent` 下，基准整四元数 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$。
:::

::: proof
第 1 款在交换群结合交换律下直接消去交错上边缘项得 $d_1 d_0 = 0$ 与 $d_2 d_1 = 0$，对有限顶点链结构归纳消去内部中继站点并令首尾同取 $\mathrm{base}$ 得闭环零和，再以显式基点锥同伦 $e(x, y) := F(\mathrm{base}, x, y)$ 配合恒等式 $d_1 H_2 + H_3 d_2 = \mathrm{id}$ 无选择公理地导出充要正合。第 2、3 款在 `Jet2` 与 `IntRatio` 整数交叉相乘等价关系下经有限算术直接归约。完整证明由 Lean 内核检查。
:::

为什么题记前半句断言“点、线、面、球、球外球实际上都是投影”？根源在于平直欧氏空间 $\mathbb{R}^3$ 与齐次射影三元数本体 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3 = (\mathbb{Z}^4 \setminus \{\mathbf{0}\}) / \mathbb{Q}^\times$ 遵循着截然相反的全局拓扑法则（`手工推导` + `LEAN ✓` + `文献结果`）。在 `ProjTernion` 上，正整数齐次缩放 $(p(k+1), q(k+1))$ 保持射影重叠不变由 [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)（`LEAN ✓`）锚定，而乘以反号因子 $\lambda = -1$ 的**对跖射线同一律**在四元整坐标上因二次型偶性直接成立（`手工推导`，在实单位四元数商空间 `ProjectiveQuaternion` 上对应 [`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten) 与 [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)，`LEAN ✓`）：

$$
\begin{aligned}
[w : x : y : z] &\;\equiv\; [-w : -x : -y : -z] \;\in\; \mathbb{QP}^3, \qquad \kappa(-p, -q) \;=\; \frac{\langle -p, -q\rangle^2}{\lVert -p\rVert^2\,\lVert -q\rVert^2} \;\equiv\; \kappa(p, q), \\
\mathbb{R}^3 \setminus S^2 &\;=\; U_{\mathrm{in}} \sqcup U_{\mathrm{out}} \;\;(\text{双侧割裂}), \qquad\quad\; \mathbb{RP}^3 \setminus \mathbb{RP}^2 \;\cong\; B^3 \;\;(\text{单侧连通}).
\end{aligned}
$$

在平直 $\mathbb{R}^3$ 与有限球面旋转图（[`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides) `LEAN ✓` 及若尔当—布劳威尔分离定理，`文献结果`）中，闭嵌入球面必把空间割裂为互不相通的内外两半；反观紧致无边界实射影流形 $\mathbb{RP}^3$（$\partial\mathbb{RP}^3 = \emptyset$），嵌入其中的射影平面 $\mathbb{RP}^2 \subset \mathbb{RP}^3$ 法线丛非平凡，挖去整张 $\mathbb{RP}^2$ 后的余集 $\mathbb{RP}^3 \setminus \mathbb{RP}^2 \cong B^3$ **依然连通**！正是以下三重低维投影操作，在欧氏银幕上制造了五种经典几何幻影（`MODEL`）：

1. **顺纤维轴向正投（造出 `0D` 点与中空 $S^2$ 球壳）**：视线正对霍普夫圆纤维 $S^1 \hookrightarrow S^3 \to S^2$（[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)）纵向压缩，把整根旋转相位圆拍扁成无内部结构的 `0D` 孤立点，并把紧致实心三维流形削薄成 $\chi(S^2) = 2$ 的中空双侧球皮；

2. **凿穿对径视界与局部切板摊平（造出 `1D` 割线与 `2D` 双侧面）**：强行凿穿对径极点 $[1:0]$（[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）把闭合圆 $\mathbb{QP}^1$ 扯成无限直线，并用局部欧氏图卡遮蔽 $\mathbb{RP}^2$ 的对跖粘连，把同一单侧面误读为隔离的正反双面；

3. **外在径向范数冗余与尺度截影（造出套娃式“球外之球”）**：把 $\mathbb{R}^4$ 草稿纸上的等比球壳 $\lVert q\rVert = R_n$（齐次缩放下实为同一射线，[`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)）及跨 `1/2` 喉道的尺度对 $[1:k] \leftrightarrow [k:1]$ 误认作层层外包的俄罗斯套娃容器（注意：[第 21 章](ch21-diagonalization-and-escape.md)的观测拓扑严格加细并非外挂空间大盒子，而是在**同一座**无外射影流形内部按需加密有理分辨率格网，`MODEL`）。

| 欧氏银幕上的表观对象 | 在 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 上的真实母体 | 投影遮蔽的维度与酿成的认知错觉 |
| --- | --- | --- |
| **`0D` 孤立几何点** | 整根霍普夫相位圆纤维 $S^1 \hookrightarrow S^3 \to S^2$（[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)） | 视线顺纤维轴向正投，抹去内部旋转相位与旋量 $\pm 1$ 叶号 |
| **`1D` 无限割裂切线** | 含对径视界点 $[1:0]$ 的闭合射影圆 $\mathbb{QP}^1 \cong S^1$（[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)） | 凿穿 $[1:0]$ 摊平为 $(-\infty, +\infty)$，伪造不可逾越的双侧分割线 |
| **`2D` 正反双侧平面片** | 单侧不可定向射影截面 $\mathbb{RP}^2 \subset \mathbb{RP}^3$（余集 $\mathbb{RP}^3 \setminus \mathbb{RP}^2 \cong B^3$ 连通） | 局部欧氏图卡遮蔽对跖粘连，把同一单侧面误判为隔绝的正反两面 |
| **中空双侧球壳 $S^2$** | 霍普夫底空间商投影 $\pi_{\mathrm{Hopf}} : S^3 \to S^2$（$\chi(S^2) = 2$，[`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides)） | 丢弃 $S^1$ 纤维扭转，凭若尔当—布劳威尔分离凭空捏造空腔与外部虚空 |
| **套娃式“球外之球”** | 外在 $\mathbb{R}^4$ 径向冗余壳 $\lVert q\rVert = R_n$ 与跨 `1/2` 腰的尺度对 $[1:k] \leftrightarrow [k:1]$ | 齐次缩放下同归一条射线（[`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)），或经克莱因喉道回流为同一腔体 |

下面在第一张预设实验卡中亲手剥离这五层欧氏投影幕布：

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="five-euclidean-projections-unmasked" height="540"}
**五重欧氏投影脱魅与齐次射影三元数母体对照实验卡（`five-euclidean-projections-unmasked`）。** 舞台中央透明球内悬浮表示射影等价类 `[w:x:y:z] ≡ [-w:-x:-y:-z]` 的紫色斯坦纳罗马射影曲面 $(yz, xz, xy)$（青色点 $p$ 与品红色对跖点 $-p$ 落向同一墨色像点 $f(p) = f(-p)$），四周环列五块墨色欧氏影子屏（`0D` 孤点、`1D` 断线、`2D` 两面片、`S²` 内／外球壳与饰有四道紫色同心环的 `S² ⊂ S²` 套娃屏）；沿底部导览栏与播放时间轴逐屏切换，核验 $\kappa(q, -q) \equiv 1$ 始终不变（蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 锚定 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf) 及 [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)）。
:::

---

## 30.8.2 阳莫比乌斯带 $\oplus$ 阴莫比乌斯带 $\equiv$ 无边界太极克莱因瓶（$\chi = 0$）与四维零自交抬升 {#sec-ch30-8-2}

我们将所钉 `trureturing@dev` 提交 `97ee7a9e55ad` 下支撑双覆叠换叶、四元数双侧自同构、六拍与八拍旋量闭环、对径闭合、正整数齐次缩放、史瓦西喉道等距反演、球面简单圈双侧分离及秩十射影四元数商模型的十一条通用冻结定理（佩绿色 **`LEAN ✓`** 徽章）汇总如下：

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
在齐次射影三元数空间 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 与双覆叠旋量球面 $S^3$ 上，**太极克莱因—喉道回流模型** $\mathfrak{K}_\Omega$（标为 **`MODEL`**）由以下三条结构规则构成：

1. **五重欧氏投影还原律**：孤立点、开口切线、双侧平面、中空 $S^2$ 球壳与外在嵌套球壳，分别对应 $\mathbb{T}_3(\mathbb{Q})$ 隐去霍普夫 $S^1$ 纤维、对径点 $[1:0]$、$\mathbb{RP}^2$ 单侧粘连、纤维扭转及齐次尺度回流后的低维投影截影；

2. **阴阳双莫比乌斯沿 `1/2` 太极 S 临界腰缝合成克莱因瓶**：阳半叶莫比乌斯带 $\mathcal{M}_+$ 与阴半叶莫比乌斯带 $\mathcal{M}_-$ 各自以鱼眼核心圆 $C_\pm \cong S^1$ 为法向反号灵魂圈，沿共享的唯一边界圆——`1/2` 太极 S 临界腰线 $\partial\mathcal{M}_+ \cong S^1 \cong \partial\mathcal{M}_-$——无缝对粘为紧致无边界、零欧拉示性数的太极克莱因瓶：

   $$
   \mathcal{K}_{\mathrm{Klein}} \;\cong\; \mathcal{M}_+ \;\sqcup_{S^1}\; \mathcal{M}_-, \qquad \partial\mathcal{K}_{\mathrm{Klein}} \;=\; \emptyset, \qquad \chi\bigl(\mathcal{K}_{\mathrm{Klein}}\bigr) \;=\; 0;
   $$

3. **反定向整克莱因喉道回流与 $720^\circ$ 对跖旋量闭环**：反定向整正交反射 $\mathcal{J}(q) := \overline{q}\mathbf{i} \in \mathrm{O}(4, \mathbb{Z}) \setminus \mathrm{SO}(4, \mathbb{Z})$ 固定 `1/2` 喉道腰环并将外扩射线 $[1:k:0:0]$（仿射比 $x/w = k$）等保真地翻回内缩射线 $[k:1:0:0]$（$x/w = 1/k$），而跨 $w = 0$ 对跖视界的 $\mathcal{E}_{1/8}(+,+,+) \equiv \mathcal{E}_{1/8}(-,-,-)$ 扭转则令单圈 $360^\circ$ 射影闭合触发旋量反号、双圈 $720^\circ$ 方才完整复原：

   $$
   \mathcal{J}(w, x, y, z) \;=\; (x, w, -z, y), \qquad \kappa\bigl([1:k:0:0], [1:1:0:0]\bigr) \;=\; \kappa\bigl([k:1:0:0], [1:1:0:0]\bigr) \;=\; \frac{(1+k)^2}{2(1+k^2)},
   $$

   从而将内外尺度层级与旋量正负双叶收束进同一座无外置容器的紧致太极圆弧腔。
:::

现在逐层解剖为什么两半太极鱼一旦放回射影拓扑中，就天衣无缝地缝合成一只**无内外之分的太极克莱因瓶**（`文献结果` + `手工推导` + `MODEL`）：

1. **挖孔射影面即莫比乌斯带，阴阳双带沿 `1/2` 腰缝合消去全部边界**：在经典曲面拓扑中，实射影平面 $\mathbb{RP}^2$ 挖去一粒极点开圆盘 $\operatorname{int}(D^2)$ 后同胚于紧致**莫比乌斯带** $\mathcal{M}$，而将阳莫比乌斯带 $\mathcal{M}_+$ 与阴莫比乌斯带 $\mathcal{M}_-$ 沿各自唯一的边界圆 $S^1$（恰对应[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)的 `1/2` 太极 S 临界分界环）同胚粘合，便直接生成连通和形式的紧致无边**克莱因瓶**：

   $$
   \mathbb{RP}^2 \setminus \operatorname{int}(D^2) \;\cong\; \mathcal{M}, \qquad \mathcal{K}_{\mathrm{Klein}} \;\cong\; \mathcal{M}_+ \;\sqcup_{S^1}\; \mathcal{M}_- \;\cong\; \mathbb{RP}^2 \,\#\, \mathbb{RP}^2, \qquad \partial\mathcal{K}_{\mathrm{Klein}} \;=\; \emptyset.
   $$

   在每一半带 $\mathcal{M}_\pm$ 内部，鱼眼核心环 $C_\pm \cong S^1$ 正是莫比乌斯带的中心**灵魂圆（soul circle）**：横向法矢沿 $C_\pm$ 走一圈（$360^\circ$）即反转符号 $+1 \mapsto -1$（同构于 [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section) 与 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) 的双覆叠换叶），而它的单根边界圆 $\partial\mathcal{M}_\pm \cong S^1$ 绕灵魂圆整整缠绕**两周**（$720^\circ$）才首尾闭合；当 $\mathcal{M}_+$ 与 $\mathcal{M}_-$ 在三维球面中携带相反空间半扭转（opposite spatial writhe）沿公共 `1/2` 腰圆 $S^1$ 咬合时，两道单圈边界定向成对相消（离散上边缘对应 [`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0) 与 [`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)），实现 $\partial\mathcal{K}_{\mathrm{Klein}} = \emptyset$！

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

直接核验覆盖群生成元 $T_1, T_2$：因 $\cos(-y) = \cos y$ 且 $\sin(-y)e^{i(x+\pi)} = \sin y\,e^{ix}$，$\tau_{2,1}$ 与 $\Phi_\varepsilon$ 均光滑降落到克莱因瓶商流形 $\mathcal{K}_{\mathrm{Klein}} = \mathbb{R}^2 / \langle T_1, T_2\rangle$ 上。在 $\varepsilon = 0$ 的单连通 $S^3$ 壳层上，$y = 0$ 与 $y = \pi$ 沿大圆 $\{z_2 = 0\}$ 横截相遇；而一旦开启任意 $0 < \varepsilon < 1$，四维欧氏范数 $\lVert\Phi_\varepsilon(x, y)\rVert_{\mathbb{R}^4} = 1 + \varepsilon\cos y$ 立刻将 $y = 0$（外环半径 $1 + \varepsilon$）与 $y = \pi$（内环半径 $1 - \varepsilon$）在第四维彻底分开，令整张 $\mathcal{K}_{\mathrm{Klein}}$ 在 $\mathbb{R}^4$ 中实现**零自交光滑嵌入**！

更值得细辨非单连通三维流形的嵌入判据（Bredon & Wood 1969，`文献结果`）：因 $\mathbb{RP}^3 \cong L(2, 1)$ 可平行化（$w_1 = w_2 = 0$），惠特尼和强制其内无自交闭不可定向曲面满足 $\chi(\Sigma) \equiv 1 \pmod 2$，故单枚莫比乌斯半带 $\mathcal{M}_\pm \cong \mathbb{RP}^2 \setminus \operatorname{int}(D^2)$ 与 $\mathbb{RP}^2$ 在 $\mathbb{RP}^3$ 内无自交光滑嵌入，而偶示性数闭克莱因瓶 $\mathcal{K}_{\mathrm{Klein}}$（$\chi = 0$）则在四阶透镜空间 $L(4n, 2n\pm 1)$（如 $L(4, 1) = S^3/\mathbb{Z}_4$）、$S^2 \times S^1$ 及四维抬升中实现**零自交光滑嵌入**！

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="lawson-s3-lift-zero-self-intersection" height="540"}
**克莱因瓶三维自交阴影与四维第四坐标 $w$ 零碰撞抬升实验卡（`lawson-s3-lift-zero-self-intersection`）。** 在平直 $\mathbb{R}^3$ 投影阴影下（$\lambda = 0$），瓶形浸入的瓶颈与瓶壁沿自交圆表观重合（$\Delta x = 0$）；沿底部播放栏推进四维抬升参数至 $\lambda = 1$ 引入第四坐标 $w = \sin 2u$，青色瓶壁环与品红色瓶颈环沿墨色 $w$ 标尺轴被平滑拉开 $\Delta w > 1.69$，四维近碰对归零（蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 锚定 [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff) 及 [`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)）。
:::

---

## 30.8.3 克莱因喉道尺度回流（`[1:k] ↔ [k:1]`）、对跖 $\mathcal{E}_{1/8}$ 扭转与 360° 反号 / 720° 旋量复原 {#sec-ch30-8-3}

既然克莱因瓶把“瓶内”与“瓶外”连通为同一张无边界单侧曲面，题记中最后一层欧氏执念——“大球套小球的球外之球”——便在整四元数代数上迎刃而解。定义作用在 $q = w + x\mathbf{i} + y\mathbf{j} + z\mathbf{k} = (w, x, y, z) \in \mathbb{Z}^4$ 上的**反定向整克莱因喉道反射** $\mathcal{J}(q) := \overline{q}\mathbf{i}$（其左乘孪生算子 $\mathcal{J}_L(q) := \mathbf{i}\overline{q} = (x, w, z, -y)$ 具有完全相同的行列式、范数与子午作用，`手工推导`）：展开右乘与块行列式立得

$$
\begin{aligned}
\mathcal{J}(w, x, y, z) &\;:=\; (w - x\mathbf{i} - y\mathbf{j} - z\mathbf{k})\mathbf{i} \;=\; (x,\, w,\, -z,\, y) \;\in\; \mathrm{O}(4, \mathbb{Z}) \setminus \mathrm{SO}(4, \mathbb{Z}), \\
\det\mathcal{J} &\;=\; (-1)\cdot(+1) \;=\; -1, \qquad \lVert\mathcal{J}(q)\rVert^2 \;=\; \lVert q\rVert^2, \qquad \mathcal{J}^2(w, x, y, z) \;=\; (w, x, -y, -z), \\
\kappa\bigl([1:k:0:0],\, [1:1:0:0]\bigr) &\;=\; \frac{(1 + k)^2}{2(1 + k^2)} \;\equiv\; \kappa\bigl([k:1:0:0],\, [1:1:0:0]\bigr) \qquad (k \in \mathbb{Z}_{\ge 1}).
\end{aligned}
$$

请品味这组纯整数恒等式的三重几何深意：其一，在子午尺度平面 $y = z = 0$ 上，$\mathcal{J}$ 是精确对合，稳稳钉住 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 锁定的 `1/2` 自对偶喉道腰环 $(1, 1, 0, 0)$；其二，向外扩张 $k$ 倍的外叶射线 $[1:k:0:0]$（$x/w = k$）与向内收缩 $k$ 倍的内叶射线 $[k:1:0:0]$（$x/w = 1/k$）被 $\mathcal{J}$ 反定向等距互翻（$\det\mathcal{J} = -1$），把“套娃外球”当场认回“喉道内叶的克莱因外翻像”；其三，在无量纲喉道半径 $\tilde{r} := \frac{2r}{M}$ 下，该倒数尺度回流 $k \leftrightarrow k^{-1}$ 与 [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry) 证出的史瓦西喉道等距反演 $I_M(r) = \frac{M^2}{4r}$（即 $\tilde{r} \leftrightarrow \tilde{r}^{-1}$）严丝合缝同构！

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="klein-throat-reflux-dissolving-nested-spheres" height="540"}
**克莱因喉道反定向尺度回流 `[1:k] ↔ [k:1]` 消解嵌套套娃球壳实验卡（`klein-throat-reflux-dissolving-nested-spheres`）。** 紫色 `1/2` 自对偶喉道腰环 `[1:1]` 居中不动，沿底部播放栏推进回流参数 $\lambda \in [0, 1]$，反定向整克莱因反射 $\mathcal{J}(q) = \overline{q}\mathbf{i}$（$\det\mathcal{J} = -1$）顺着墨色子午回流线将青色外叶球壳（$r = k > 1$，标 `[1:8]`）与品红色内叶球壳（$r = 1/k < 1$，标 `[8:1]`）化为同一张里外翻转曲面（完整工作台下可切换 $k \in \{1, 2, 3, 4, 8\}$ 核验共享保真度 $\frac{(1+k)^2}{2(1+k^2)}$，蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 锚定 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 及 [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)）。
:::

::: {.example #ex-ch30-four-labelled-throat-readings title="四个有标签的喉道读数能确定多准的方向？"}
在共同的 $jk$ 标架中，待测的两条运输线互相正交，保留它们的标签。第一条与 $j$ 的夹角是 $\theta\bmod\pi$，用倍角向量 $v(t)=(\cos t,\sin t)$ 表示它，$t=2\theta$。横向旋子 $[1:0:2:0]$ 绕 $j$ 轴转动，投影回 $jk$ 平面后两分量的绝对幅值权重为 $1,3/5$。投影幅度 $(y,z)$ 给出的喉道保真度扣去 $1/2$ 后为 $|yz|/(y^2+z^2)$。将两线的 $(\cos\theta,-3\sin\theta/5)$ 和 $(-\sin\theta,-3\cos\theta/5)$ 分别代入，两条线给出 $P_\pm(t)=15|\sin t|/(34\pm16\cos t)$。第二个设置在横转之前加同轴旋子 $[1:2:0:0]$，即将 $t$ 换成 $t+\beta$，其中 $(\cos\beta,\sin\beta)=(-7/25,-24/25)$。记这四个有序读数为 $G(t)$。[仪器与两路线的标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356514264)

两个设置下都保留两条路线，便可稳定恢复实方向。对任意两个状态，倍角向量的欧氏弦距与最大坐标读差满足
$$
\|v(t)-v(u)\|_2\le \frac{\sqrt{4581161}}{70}\,\|G(t)-G(u)\|_\infty .
$$
这个系数约为 $30.576638407885$，并可取等。若只取前三个数，有理斜率仍能精确复原，但有实碰撞。写 $z=\tan\theta$，预转后斜率为 $T(z)=(3z-4)/(3+4z)$。对非零有限反射斜率 $z,-z$，第三读数的碰撞方程 $|T(z)T(-z)|=25/9$ 给出 $z^2=81/319$ 或 $369/481$，两数都不是有理数的平方。坐标轴的两个方向由第三读数区分。用有理状态逼近任一实碰撞对，三数之差趋零而方向仍分开。[三个与四个读数的区别](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356839506)

为何最坏误差由一对对径的倍角向量给出？固定两状态在倍角圆上短弧的中点，将每个坐标的读差除以弦长。每个设置将中点平移为角 $m$，短弧的半弧长记为 $h$，置 $c=|\cos m|$、$x=\cos h$、$D_0=900+256c^2$、$D=D_0+1088cx+256x^2$。该设置的对径读差除以弦长为 $B=240c|\sin m|/D_0$。选分母符号与 $\cos m$ 一致的标签。两端正弦同号时差商为 $15(34c+16x)/D$，此时 $c\le x$ 且 $D\le2500$，故差商至少为 $3c/10\ge B$。两端正弦异号时差商为 $15|\sin m|(34x+16c)/(D\sin h)$，而 $(34x+16c)D_0-16cD=x(30600-8704c^2-4096cx)\ge0$，故差商也至少为 $B$。对径时弦长为 $2$，路线标签互换，四个读数中的最大差降为两个设置的路径分隔。其最小值为 $140/\sqrt{4581161}$，取 $\tan t=(-6168+3\sqrt{4581161})/2023$，对径向量 $v(t),-v(t)$ 即给出该最小分隔。用弦长除以分隔，得到上式的最佳系数。若一次观测与两个候选状态的每个坐标都相差至多 $\epsilon$，两候选的倍角弦距至多 $2(\sqrt{4581161}/70)\epsilon$。若横转后的分量权重为 $1,r$（$0<r<1$），对每个短弧中点逐一缩减到对径的充要条件为 $r\ge\sqrt2-1$。令 $k=(1-r^2)/(1+r^2)$。当 $k\le1/\sqrt2$，同号支的最小差商在 $x=c$ 或 $x=1$，异号支的差由 $1-2k^2\ge0$ 控制。若 $k>1/\sqrt2$，取 $c=\sqrt{1-k^2}/k$，则两个标签相对于对径差商的比在 $x=0$ 的二次项系数同为 $(1-2k^2)/(2(1-k^2))<0$。本例 $r=3/5$ 满足条件。[全局割线复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357330516)　[闭式常数的解析推导](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357440793)

若某个设置可能整组误报，还需多测几次？让同轴预转分别作用零、一、二、三次，各测两条路线。两数非零时，其比给出偏移角的余弦，只留下反射歧义。两数同为零时，则可能是余弦轴的两个端点。两个设置的相位差只要不为 $\pi/2$ 的整数倍，就能排除这两种歧义。$(-7-24i)/25$ 的一、二、三次幂的实部和虚部都非零，故任意两个设置都能确定方向。两个不同方向因此至少有三组读数不同，把其中一组任意改写仍能纠正。三个设置则总有一对方向在指定的一组上相同：取关于该设置的测量轴反射的两个方向，再把其余两组分给两个候选各改写一组，便得到共同报告。四个连续预转设置中，即使有一组误报，若其余各坐标误差均不超过 $\epsilon$，候选倍角弦距仍不超过 $2(\sqrt{4581161}/70)\epsilon$。能解释同一报告的两候选至少共用两个诚实设置。按相同的对径分隔计算，两个设置相差一、二、三次预转时的最佳逆系数依次为 $\sqrt{4581161}/70$、$17.6080357\ldots$、$14.21821\ldots$。[整组误报时的最少设置与锐界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357800841)
:::

与此同时，在 $\mathbb{QP}^3 \cong \mathrm{SO}(3, \mathbb{Q})$ 的三维空间卦限上，沿[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)正卦限信息原子 $\mathcal{E}_{1/8}(+,+,+)$ 向外直行的射线 $[w : +x : +y : +z]$ 在抵达 $w = 0$ 对跖视界球面（[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）时，因齐次反号同一律立刻粘贴至对跖反卦限入口，沿 $\pi_1(\mathbb{RP}^3) \cong \mathbb{Z}_2$ 的不可缩非平凡闭环（[`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)）触发自旋-$\frac{1}{2}$ 费米子的 **$360^\circ$ 换叶反号与 $720^\circ$ 双圈复原**：

$$
[0 : +x : +y : +z] \;\equiv\; [0 : -x : -y : -z] \quad\Longrightarrow\quad \mathcal{E}_{1/8}(+,+,+) \;\xrightarrow{\;360^\circ\text{ 穿喉一圈}\;}\; -\psi_0 \;\xrightarrow{\;720^\circ\text{ 穿喉两圈}\;}\; +\psi_0.
$$

::: {.example #ex-ch30-mobius-720-spinor-and-klein-throat-reflux-audit title="定量核验：半周与直角整旋量 360° 反号 / 720° 复原及五档克莱因喉道回流账本"}
我们用纯整数四元数算术逐拍核验双圈旋量闭环与五档喉道尺度回流对账表（`手工推导` / `NUM`）：

1. **纯虚半周步元 $\mathrm{step} = (0, 1, 0, 0) = \mathbf{i}$ 与整直角空间生成元 $g = (1, 1, 0, 0)$ 的双圈闭环**：步元 $\mathbf{i}$（单拍空间转 $180^\circ$）满足 $\mathbf{i}^1 = (0,1,0,0) \sim [0:1:0:0]$、$\mathbf{i}^2 = (-1,0,0,0) \sim [1:0:0:0]$（$360^\circ$ 射影一圈归位而旋量反号）、$\mathbf{i}^4 = (+1,0,0,0)$（$720^\circ$ 复原）；而整直角生成元 $g = (1,1,0,0)$（$\lVert g\rVert^2 = 2$，单拍诱导整正交 $90^\circ$ 旋转 $\mathrm{Ad}(g)(v_1,v_2,v_3) = (v_1,-v_3,v_2) \in \mathrm{SO}(3,\mathbb{Z})$）八拍幂精确等于：

   $$
   \begin{aligned}
   g^1 &= (1, 1, 0, 0), & g^2 &= (0, 2, 0, 0), & g^3 &= (-2, 2, 0, 0), & g^4 &= (-4, 0, 0, 0) \sim [1:0:0:0], \\
   g^5 &= (-4, -4, 0, 0), & g^6 &= (0, -8, 0, 0), & g^7 &= (8, -8, 0, 0), & g^8 &= (+16, 0, 0, 0) \sim [1:0:0:0].
   \end{aligned}
   $$

2. **三族精确旋量在关键转角处的叶号同步对照表**（与 [`sqrt_two_spinor`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor) 的 $u_{90}^8 \equiv 1$ 及 [`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit) 的 $120^\circ$ 六拍轨道互证）：

| 空间累计转角 | 半周步元 $\mathbf{i}^m$ | 直角整旋量 $g^m = (1,1,0,0)^m$ | 体对角有号旋量 $g_{120}^m$ | 射影射线归位与有号旋量叶态 |
| --- | --- | --- | --- | --- |
| $0^\circ$（初态） | $(+1, 0, 0, 0)$ | $(+1, 0, 0, 0)$ | $(1, 0, 0, 0;\, 1)$ | 基准射线 $[1:0:0:0]$，正叶 $+\psi_0$ |
| $90^\circ$（`1/2` 腰） | —（半拍中间态） | $(1, 1, 0, 0)$（$m=1$） | —（首拍 $120^\circ$ 前） | 自对偶赤道腰 $[1:1:0:0]$，$\kappa = \frac{1}{2}$ |
| $180^\circ$（视界） | $(0, 1, 0, 0)$（$m=1$） | $(0, 2, 0, 0)$（$m=2$） | —（介于 $120^\circ$ 与 $240^\circ$） | 对径视界 $[0:1:0:0]$，$\kappa = 0$ |
| **$360^\circ$（一圈）** | **$(-1, 0, 0, 0)$（$m=2$）** | **$(-4, 0, 0, 0)$（$m=4$）** | **$(-1, 0, 0, 0;\, 1)$（$m=3$）** | **射影归位 $[1:0:0:0]$，旋量翻入负叶 $-\psi_0$** |
| $540^\circ$（再穿视界） | $(0, -1, 0, 0)$（$m=3$） | $(0, -8, 0, 0)$（$m=6$） | —（介于 $480^\circ$ 与 $600^\circ$） | 二度穿过对径视界 $[0:1:0:0]$，$\kappa = 0$ |
| **$720^\circ$（两圈）** | **$(+1, 0, 0, 0)$（$m=4$）** | **$(+16, 0, 0, 0)$（$m=8$）** | **$(+1, 0, 0, 0;\, 1)$（$m=6$）** | **双圈穿喉闭合，有号旋量精确恢复 $+\psi_0$** |

3. **五档克莱因喉道尺度回流账本（$k \in \{1, 2, 3, 4, 8\}$）**：核验外叶 $[1:k:0:0]$（$x/w = k$）与内叶反演像 $[k:1:0:0] = [\mathcal{J}(1,k,0,0)]$（$x/w = 1/k$）对 `1/2` 腰点 $[1:1:0:0]$ 的有理保真度恒等式：

| 尺度阶梯 $k$ | 外扩尺度射线 $[1:k:0:0]$ | 克莱因内翻射线 $[k:1:0:0]$ | 共享腰部有理保真度 $\frac{(1+k)^2}{2(1+k^2)}$ | 六位小数读数与史瓦西喉道 $\tilde{r} \leftrightarrow \tilde{r}^{-1}$ 对偶定位 |
| --- | --- | --- | --- | --- |
| $k = 1$ | $[1:1:0:0]$ | $[1:1:0:0]$ | $\mathbf{1}$ | $1.000000$（`1/2` 自对偶喉道腰环，$\mathcal{J}$ 不动点 $\tilde{r} = 1$） |
| $k = 2$ | $[1:2:0:0]$ | $[2:1:0:0]$ | $\mathbf{\frac{9}{10}}$ | $0.900000$（二倍频内外镜像壳，$\tilde{r} = \frac{1}{2} \leftrightarrow 2$） |
| $k = 3$ | $[1:3:0:0]$ | $[3:1:0:0]$ | $\mathbf{\frac{4}{5}}$ | $0.800000$（`3-4-5` 毕达哥拉斯对偶层，$\tilde{r} = \frac{1}{3} \leftrightarrow 3$） |
| $k = 4$ | $[1:4:0:0]$ | $[4:1:0:0]$ | $\mathbf{\frac{25}{34}}$ | $0.735294$（四倍频深井—远场回流对，$\tilde{r} = \frac{1}{4} \leftrightarrow 4$） |
| $k = 8$ | $[1:8:0:0]$ | $[8:1:0:0]$ | $\mathbf{\frac{81}{130}}$ | $0.623077$（八度卦限回流层，随 $k \to \infty$ 单调趋近极点下界 $\frac{1}{2}$） |
:::

下面在第四张预设实验卡中联动检验对跖卦限穿喉扭转与 $360^\circ / 720^\circ$ 旋量双圈闭环：

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="antipodal-octant-twist-and-720-spinor-loop" height="540"}
**对跖 $\mathcal{E}_{1/8}$ 卦限扭转与 $360^\circ$ 反号 / $720^\circ$ 旋量双圈复原实验卡（`antipodal-octant-twist-and-720-spinor-loop`）。** 两枚紫色对跖卦限楔 $\mathcal{E}_{1/8}(+,+,+)$ 与 $\mathcal{E}_{1/8}(-,-,-)$ 被一条紫色旋量莫比乌斯带与墨色转轴小旗环抱；沿底部播放栏推进演化角走完第一圈 $360^\circ$（$g^4 = (-4,0,0,0)$，$g_{120}^3 \sim -e$），空间姿态归位而旋量珠与读数由青色 $+1$ 经墨色零位翻至品红色负叶 $-1$，走满第二圈 $720^\circ$（$g^8 = (+16,0,0,0)$，$g_{120}^6 \sim +e$）方才重返青色正叶 $+1$（绿色 `LEAN ✓` 锚定 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit) 与 [`sqrt_two_spinor`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor)）。
:::

---

## 30.8.4 四层认识论审计与向 §30.9 手性非周期单砖展开的交棒 {#sec-ch30-8-4}

我们将本节的四重几何—拓扑闭合支柱浓缩为如下总览表：

| 结构支柱 | 核心精确恒等式与定量基准 | 形式化锚点与认识论等级 |
| --- | --- | --- |
| **五重欧氏投影脱魅** | $[w:x:y:z] \equiv [-w:-x:-y:-z]$；$\mathbb{RP}^3 \setminus \mathbb{RP}^2 \cong B^3$ 对比 $S^2$ 双侧分离 | [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)、[`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides)、[`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)（`LEAN ✓` + `MODEL`） |
| **双莫比乌斯缝合克莱因瓶** | $\mathcal{K}_{\mathrm{Klein}} \cong \mathcal{M}_+ \sqcup_{S^1} \mathcal{M}_-$，$\partial\mathcal{K} = \emptyset$，$\chi = 0$；四维抬升 $\Phi_\varepsilon \subset \mathbb{R}^4$ 零自交 | [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)、[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)（`LEAN ✓` + `文献结果` + `手工推导`） |
| **克莱因喉道尺度回流** | $\mathcal{J}(q) = \overline{q}\mathbf{i}$（$\det = -1$），$[1:k] \leftrightarrow [k:1]$ 共享 $\kappa = \frac{(1+k)^2}{2(1+k^2)} \in \{1, \frac{9}{10}, \frac{4}{5}, \frac{25}{34}, \frac{81}{130}\}$ | [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)（`LEAN ✓` + `NUM`） |
| **$720^\circ$ 对跖旋量闭环** | $\mathcal{E}_{1/8}(+,+,+) \equiv \mathcal{E}_{1/8}(-,-,-)$；$g^4 = (-4,0,0,0)$（$360^\circ$），$g^8 = (+16,0,0,0)$（$720^\circ$） | [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`sqrt_two_spinor`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor)、[`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit)（`LEAN ✓` + `NUM`） |

最后，我们将本节全部内核声明、拓扑与物理经典文献以及开放边界封入四层认识论审计框：

::: {.remark #rem-ch30-mobius-klein-lawson-jordan-brouwer-literature title="莫比乌斯带、克莱因瓶、劳森极小曲面、若尔当—布劳威尔分离与 4π 旋量干涉的文献脉络及四层认识论审计（文献结果 / OPEN）"}
本节全部论断按以下四层认识论契约严格分界：

1. **Lean 4 机器验证内核锚点（所钉 `trureturing@dev` 提交 `97ee7a9e55ad`）**：[@thm-ch30-mobius-klein-omega-axiom-free-anchors] 收录的 $6$ 条纯 `OmegaMath` 定理满足锁文件映射 `declarations[<gid>].axioms = []` 且严格内核零公理（蓝色 **`LEAN ✓ · 无公理`**）；[@thm-ch30-mobius-klein-double-cover-throat-anchors] 收录的 $11$ 条冻结定理中，`g120_spin_six_beat_orbit`、`sqrt_two_spinor`、`cayley_antipodal_closure` 与 `kappa_scale` 四条官方端仅记录 `["propext"]`（严格内核为零公理），`isotropic_schwarzschild_throat_and_inversion_isometry` 记录标准三公理 `["Classical.choice", "Quot.sound", "propext"]`，其余六条在锁文件中省略 `axioms` 字段并以标准三公理为许可上界，统一佩戴绿色 **`LEAN ✓`** 徽章；

2. **经典拓扑、微分几何与旋量干涉文献脉络（`文献结果`，超出上述冻结声明的部分未在本书形式化）**：单侧不可定向带由 A. F. Möbius（1858 年巴黎科学院征文手稿，载 *Gesammelte Werke* Bd. II, 1886）与 J. B. Listing（1858，刊于 *Abh. K. Ges. Wiss. Göttingen* **10**, 97–182, 1862）独立发现；两条莫比乌斯带沿边界缝合而成的无边界不可定向闭曲面由 F. Klein（*Math. Ann.* **21**, 141–218, 1882）引入；单连通欧氏空间与球面中闭超曲面的双侧分离与可定向性阻碍见 C. Jordan（*Cours d'analyse*, 1887）、L. E. J. Brouwer（*Math. Ann.* **71**, 314–319, 1911）、J. W. Alexander（*Proc. Natl. Acad. Sci. USA* **10**, 6–8, 1924）与 H. Samelson（*Proc. Amer. Math. Soc.* **22**, 300–301, 1969），非单连通 $\mathbb{RP}^3$（仅容奇数交叉帽闭曲面）与透镜空间 $L(4n, 2n\pm 1)$（无自交嵌入克莱因瓶）的分类判据见 G. E. Bredon & J. W. Wood（*Invent. Math.* **7**, 83–110, 1969）；偶维球面切向量场奇点与 $\chi = 0$ 无奇点流判据见 H. Poincaré（*J. Math. Pures Appl.* (4) **1**, 167–244, 1885）与 L. E. J. Brouwer（*Math. Ann.* **71**, 97–115, 1912）；三维球面 $S^3$ 中的浸入极小克莱因瓶 $\tau_{2,1}$ 由 H. B. Lawson Jr.（*Ann. of Math.* **92**, 335–374, 1970）构造；$720^\circ$ 旋量皮带戏法与中子干涉仪 $4\pi$ 旋量相位实验验证见 P. A. M. Dirac（*The Principles of Quantum Mechanics*, 1930）、Y. Aharonov & L. Susskind（*Phys. Rev.* **158**, 1237–1238, 1967）以及 H. Rauch 等人（*Phys. Lett. A* **54**, 425–427, 1975）；

3. **精确有理算术与四维无自交抬升推导（`手工推导` / `NUM`）**：四元整坐标反号保真不变律 $\kappa(-p, -q) = \kappa(p, q)$、欧拉示性数粘合归零 $\chi(\mathcal{K}_{\mathrm{Klein}}) = 0$、四维径向抬升 $\Phi_\varepsilon(x, y) = (1 + \varepsilon\cos y)\tau_{2,1}(x, y)$ 在商群 $\mathbb{R}^2 / \langle T_1, T_2\rangle$ 上的单射无自交证明、反定向整克莱因反射 $\mathcal{J}(q) = \overline{q}\mathbf{i}$（$\det\mathcal{J} = -1$）及 [@ex-ch30-mobius-720-spinor-and-klein-throat-reflux-audit] 的旋量幂次与五档回流分数表均由初等精确算术与解析恒等式直接核验；

4. **统一模型诠释与开放前沿边界（`MODEL` / `OPEN`）**：太极克莱因—喉道回流模型 $\mathfrak{K}_\Omega$（[@def-ch30-mobius-klein-taiji-and-throat-reflux-model]）属跨领域 **`MODEL`**；从离散三元比较网涌现连续四维自旋-$2$ 爱因斯坦引力动力学（[@prob-ch34-gravity-dynamics-and-coupling]）、黑洞视界量子信息幺正性（[@prob-appendix-d-time-horizon]）以及全息爱因斯坦—罗森虫洞桥与量子纠缠等价猜想 $\mathrm{ER}=\mathrm{EPR}$（[@conj-er-equals-epr]）均严格保持 **`OPEN`**。
:::

至此，从内割弦枢轴隧穿、阿秒时间双缝、以旋代差矢高微积分、无折角原初极小圆弧时空体 $\mathcal{B}_\Omega$、无超越数有理路径积分与体积—时钟反比律，到卦限信息原子 $\mathcal{E}_{1/8}$、五重欧氏投影脱魅与双莫比乌斯缝合的太极克莱因瓶喉道回流，平直切线坐标硬塞给物理学的折角、奇点、内外隔离墙与套娃容器幻影已一扫而空！

紧接着进入本章压轴终篇[§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)，我们将目睹这座无内外太极克莱因流形一旦沿 `[1:1]` 自对偶赤道投射到禁止局部翻面的可定向平直切面（$\mathbb{E}^2$ 与 $\mathbb{E}^3$）上，如何因拓扑挫败而自动展开为二维严格手性非周期单砖 **`Spectre`**（`7 + 1 = 8` 鱼眼核与跨级阴阳手性翻转）与 2026 年三维强非周期单砖 **`Chair44`**（$8$ 胞挖去 $\frac{1}{8}$ 角胞配 $24$ 面板同手性锁），随后再向[第三十一章](ch31-arc-calculus-and-riemann-hypothesis.md)算术素数圆弧宇宙庄严交棒。启程之前，请先在下方完整三栏交互实验室中自由探索！

::: {.viz src="taiji-klein-mobius-reflux-sandbox" height="620"}
**五重欧氏投影脱魅、双莫比乌斯缝合太极克莱因瓶、克莱因喉道尺度回流与 $720^\circ$ 旋量闭环完整交互实验室（`taiji-klein-mobius-reflux-sandbox`）。** 完整三栏暗色实验室集成双视角透镜切换、中央三维实体舞台、底部连续曲线对照小图条（`.strip`）与播放栏（`footer.rail`）、右栏参数面板（`#ctlPanel`）与实时读数以及形式化依据分层框（`#basis`）与原理抽屉，支持自由遍历全部五张递进实验卡并双向调节五屏影子站、双莫比乌斯沿 `1/2` 腰缝合进度 $\lambda$ 与瓶形／$8$ 字浸入切换、克莱因喉道回流 $\lambda$ 与尺度档位 $k \in \{1, 2, 3, 4, 8\}$、$0^\circ \to 720^\circ$ 对跖卦限旋量路径及第四坐标 $w = \sin 2u$ 抬升比 $\lambda$（紫色渲染斯坦纳罗马射影曲面、`S² ⊂ S²` 同心圆环、`1/2` 临界边界与喉道腰环 $S^1$、对跖卦限楔与旋量莫比乌斯带，青色标示点 $p$、阳莫比乌斯带 $\mathcal{M}_+$、外扩球壳 `[1:k]`、$0^\circ / 720^\circ$ 正叶旋量珠与四维瓶壁环，品红色标示对跖点 $-p$、阴莫比乌斯带 $\mathcal{M}_-$、内翻球壳 `[k:1]`、$360^\circ$ 负叶旋量珠与四维瓶颈环，墨色绘制像点 $f(p)$ 与欧氏影子屏、行者与法向及无奇点切向流、$\mathcal{J}$ 子午回流线、旋量转轴小旗与第四坐标 $w$ 标尺轴，琥珀色严格专用于当前激活控件与三维舞台可拖手柄，红色严格专用于依据面板与原理抽屉内的三枚 `OPEN` 猜想与开放问题徽章，蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 徽章分别锚定六条零公理定理与十一条通用冻结定理）。
:::
