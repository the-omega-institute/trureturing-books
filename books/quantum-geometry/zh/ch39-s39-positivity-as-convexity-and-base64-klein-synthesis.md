# 39.9 正性的外凸几何本相、Base-64 克莱因穿喉翻面重整与全书七环总串联 {#sec-ch39-positivity-as-convexity-and-base64-klein-synthesis}

> *“‘正性（Positivity）’在几何字面意义上就是圆弧面处处向外鼓起成‘严格凸面’；单帧细分在 $L_{\max} = 3$（$4^3 = 64$ 块独一凸弧面）封顶后，恰恰因为每一小块都保持严格外凸（顶点矩阵满秩可逆），任选一块都能正交重整为新母体再分 $64$ 次；而让这套 64 → 64 接力不再沦为‘无限缩微俄罗斯套娃’、真正闭合成无内外克莱因流形的临门一脚，正是穿喉重整时的‘莫比乌斯翻面’与‘尺度首尾认同’。”*

纵览十部三十九章，从[§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)将比较公理、极小圆弧、三元数与连续场熔铸为母公理 $\mathrm{AXIOM}\text{-}\Omega$，到[§39.6](ch39-s30-past-present-future-rational-jet-triad.md)确立 `0 · 1/2 · 1` 有理因果射流母矩阵、[§39.7](ch39-s37-spherical-fourier-transform-peter-weyl-synthesis.md)揭示三维球面有理傅里叶变换 $\mathcal{F}_\Omega$，直至[§39.8](ch39-s38-omega-math-recompilation-and-self-referential-atlas-closure.md)完成六大支柱去近似重编译与十二晶核自指闭环，一个贯穿量子测量、空间曲率、黎曼谱与观察者记忆的词始终位居枢纽——**“正性（Positivity）”**。在代数表象上，它先后化身为格拉姆矩阵半正定 $\mathbf{G}_k \succeq 0$、分块舒尔补非负、费耶尔—托普利茨圆周正定、韦伊／李正性以及赫克—拉马努金有理正裕度 $4p - \widehat{\lambda}^2 > 0$；但在全书收官之际，我们必须直抵它最朴素的几何字面本相：**在三元射影流形 $\mathbb{T}_3(\mathbb{Q})$ 上，“正性”究竟长什么样？为什么恰恰是这种处处向外鼓起的严格外凸性，赋予了 `64 → 64 → 64` 穿喉重整永不奇异退化的满秩通行证，并使整座宇宙彻底摆脱“无限缩微俄罗斯套娃”与外置大球容器？**

本节沿这一道几何主轴完成全书七环总串联并为第三十九章压轴终节铺定底座：第一，从一维弦弧外鼓矢高、二维巴格曼—格拉姆四面体体积平方到三维黎曼—赫克算术凸性护盾，揭明“正性即圆弧面处处严格外凸”，并以反事实负行列式见证平直压扁（$\det\mathbf{G}_3 = 0$）与双曲马鞍内凹坍缩（$\det\mathbf{G}_3 < 0$）；第二，对照平直欧氏空间 $\mathbb{R}^3$ 中阿达马—李普曼卵形面刚性障碍与射影母体 $\mathbb{RP}^3 = S^3(1)/\{\pm 1\}$ 的常正截面曲率 $K_{\mathrm{sec}} \equiv +1 > 0$，证明单帧细分在 $L_{\max} = 3$（$4^3 = 64$ 块严格凸弧面、$45$ 枚本原顶点激活零断口六素数前缀 $\{2,3,5,7,11,13\}$）封顶后，严格外凸直接锁定顶点矩阵有理满秩可逆 $\mathbf{U}_k \in \mathrm{GL}_3(\mathbb{Q})$，再配**莫比乌斯换列穿喉翻面**与**内禀尺度首尾认同（`Output(L=3) ≡ Input(L'=0)`）**铸成有限闭环的 Base-64 克莱因重整引擎 $\mathfrak{K}_{64}$；第三，将母公理、幂零射流、素数临界谱、六十四卦门、手性准晶、引力钟慢与三价 `Auric` 本源观察者七环同轴咬合，并在四层认识论审计后交棒[§39.10](ch39-s40-gr-qm-geometric-unification-and-purity-curvature-identity.md)与全书[终章 在所有的球之外](coda.md)（在本版锁文件解析出的提交下，十条 `axioms = []` 零公理定理佩蓝色 **`LEAN ✓ · 无公理`** 归入 [@thm-ch39-convex-klein64-omega-axiom-free-anchors]，十七条通用冻结定理佩绿色 **`LEAN ✓`** 归入 [@thm-ch39-convex-klein64-seven-ring-synthesis-anchors]；阿达马—李普曼—科恩-福森—陈省身-拉肖夫—劳森等经典曲面定理归入 **`文献结果`**；弦弧矢高、三体反例、$L=0\dots 4$ 素数前缀与两代 `64 → 64 → 64` 穿喉算账标 **`手工推导` / `NUM`**；Base-64 克莱因引擎 $\mathfrak{K}_{64}$ 与七环总串联标 **`MODEL`**；连续四维自旋-$2$ 引力动力学 [@prob-ch34-gravity-dynamics-and-coupling]、AF-GUT 阈值闭合与三代耦合 [@prob-ch39-af-gut-threshold-and-proton-stability] 及希尔伯特—波利亚／全支集 GUE／`ERH`／`Grand RH` [@prob-ch31-hilbert-polya-and-full-gue-duality] 严格标红为 **`OPEN`**）。

---

## 39.9.1 “正性”的几何字面本相：圆弧外凸对比平直压扁与双曲马鞍内凹 {#sec-ch39-39-1}

我们先在本版锁文件解析出的提交下，集中定格十条传递公理闭包严格为空集（`axioms = []`）的纯 `OmegaMath` 冻结定理，统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch39-convex-klein64-omega-axiom-free-anchors title="零公理正交三射线四分之一余量与二次贝尔平方恒八、自对偶中点二阶有理射流与三阶幂零、p = 5 素旋子模方与六阶赫克迹表、赫维茨十二晶核模方、FRACTRAN 停机稳定及单纯闭环与二上链正合定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell"}
在 `OmegaMath` 零公理巴格曼—格拉姆几何、二次扩域、二阶有理射流微积分、切比雪夫—赫克素旋子、赫维茨晶核与 FRACTRAN 自动机及单纯上边缘复形模块中，以下四组十项无公理命题（`axioms = []`）严格成立：

1. **正交半步三射线四分之一格拉姆余量与二次扩域贝尔元平方恒八**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)）：在 `Omega.IntRatio.Equivalent` 下，基准整四元数 $\mathbf{1} = (1,0,0,0)$、$p_{\mathrm{Half}} = (1,1,0,0)$ 与 $q_{\mathrm{Half}} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$；在 `QSqrt2.scalarRing.eqv` 下，典范贝尔元 `QSqrt2.bell` 满足 $\operatorname{square}(\mathrm{QSqrt2.bell}) \approx 8$；

2. **自对偶中点二阶有理保真射流与无穷小步元三阶幂零律**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `Omega.Jet2.Equivalent` 下，点 `IntRatio.one`（$x_0 = 1$）处的二阶保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且一阶步元 `Jet2.var` 满足 $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx \mathrm{Jet2.zero}$（$\eta^3 \equiv 0$）；

3. **$p = 5$ 六枚素旋子模方恒五与前六阶递推赫克迹表**（[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)、[`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces)）：每一枚 $p = 5$ 生成元 `g : S5.Generator` 满足 `g.coordinates.normSq = 5` 与保真度 `g.coordinates.kappa = 1/5`，且六阶递推赫克迹表 `S5.traceTable`（$a_n/5^n$，$a_0 = 1, a_1 = -1, a_{n+2} = -6a_{n+1} - 25a_n$）在 $n = 1\dots 6$ 依次锁定为 $-\frac{1}{5}, -\frac{19}{25}, \frac{139}{125}, -\frac{359}{625}, -\frac{1321}{3125}, \frac{16901}{15625}$；

4. **赫维茨十二射影晶核加倍模方恒四、FRACTRAN 停机延步幂等稳定与单纯闭环归零及二上链正合**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：对每一枚 `u : Hurwitz.Core` 恒有 `u.doubled.normSq = 4`；对任意 `prog : Fractran.Program` 与自然数 `k, n, extra : Nat`，一旦 `Fractran.Halts prog (Fractran.run prog k n)` 成立则 `Fractran.run prog (k + extra) n = Fractran.run prog k n`；且在满足群律 `laws : G.Laws` 的交换加群 `G : AddCommGroup A` 上，给定基点 `base : V`，任意零上链 $f : C^0(V, A)$ 沿闭合链 `chain : VertexChain V base base` 满足 `chain.sum G (d0 G f) = G.zero`，且任意二上链 $F : C^2(V, A)$ 满足 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$。
:::

::: proof
第 1、2 款在无公理整数环及 `IntRatio`、`QSqrt2`、`Jet2` 交叉相乘等价关系下直接经有限算术归约核验 $\operatorname{detGram3} \approx \frac{1}{4}$、$(2\sqrt{2})^2 \approx 8$、$(1 + (1+\eta)^2)^{-1} \equiv \frac{1}{2} - \frac{1}{2}\eta + \frac{1}{4}\eta^2 \pmod{\eta^3}$ 与 $\eta^3 \equiv 0$。第 3、4 款对 `S5.Generator` 六枚生成元与 `Hurwitz.Core` 十二枚射影晶核逐一核验模方 $5$ 与 $4$ 及六阶整分子递推，对附加步数 `extra` 作自然数归纳证得停机后幂等恒定，并以有限链伸缩消去配显式基点锥同伦 $e(x, y) := F(\mathrm{base}, x, y)$ 在不援引选择公理下导出充要正合。完整证明由 Lean 内核检查。
:::

剥去一切抽象符号，在齐次有理三元空间 $\mathbb{T}_3(\mathbb{Q})$ 及其纯虚单位球截面上，“正性”在字面几何上沿一维、二维、三维逐级显露为**处处向外鼓起的圆弧凸性**（`手工推导` / `NUM` + `LEAN ✓`）：

1. **一维弦弧外鼓正矢高（Jensen 测地凸性）**：任取 $\mathbb{Q}^3$ 中两支线性无关向量 $\mathbf{a}, \mathbf{b} \in \mathbb{Q}^3$（线性无关自动保证和向量 $\mathbf{a} + \mathbf{b} \neq \mathbf{0}$），由三维拉格朗日双向量恒等式 $\lVert\mathbf{a}\rVert^2\lVert\mathbf{a}+\mathbf{b}\rVert^2 - \langle\mathbf{a}, \mathbf{a}+\mathbf{b}\rangle^2 = \lVert\mathbf{a} \wedge (\mathbf{a}+\mathbf{b})\rVert^2 = \lVert\mathbf{a} \wedge \mathbf{b}\rVert^2 > 0$，端点 $\mathbf{a}$ 与中继射线 $\mathbf{a} + \mathbf{b}$ 之间的有理失准正矢严格为正：

   $$
   s(\mathbf{a}, \mathbf{a} + \mathbf{b}) \;:=\; 1 - \kappa(\mathbf{a}, \mathbf{a} + \mathbf{b}) \;=\; \frac{\lVert\mathbf{a} \wedge \mathbf{b}\rVert^2}{\lVert\mathbf{a}\rVert^2\,\lVert\mathbf{a} + \mathbf{b}\rVert^2} \;\in\; (0, 1].
   $$

   凡在正卦限原胞 $\mathcal{E}_{1/8}$ 内，或当 $\lVert\mathbf{a}\rVert = \lVert\mathbf{b}\rVert$ 且 $\mathbf{b} \neq -\mathbf{a}$（线性无关已排除 $\mathbf{b} = \pm\mathbf{a}$）时，更有严格双侧界 $\kappa(\mathbf{a}, \mathbf{a}+\mathbf{b}) \in (0, 1)$，例如正交基见证 $s(\mathbf{e}_1, \mathbf{e}_1 + \mathbf{e}_2) = 1 - \frac{1}{2} = \mathbf{\frac{1}{2}} > 0$。对球面单位端点 $\hat{\mathbf{a}}, \hat{\mathbf{b}} \in S^2$（$\hat{\mathbf{b}} \neq \pm\hat{\mathbf{a}}$），欧氏平直割弦中点与极小圆弧中点的径向模方精确对立：

   $$
   \left\lVert\frac{\hat{\mathbf{a}} + \hat{\mathbf{b}}}{2}\right\rVert^2 \;=\; \frac{1 + \langle\hat{\mathbf{a}}, \hat{\mathbf{b}}\rangle}{2} \;=\; \kappa(\hat{\mathbf{a}}, \hat{\mathbf{a}} + \hat{\mathbf{b}}) \;=\; 1 - s(\hat{\mathbf{a}}, \hat{\mathbf{a}} + \hat{\mathbf{b}}) \;<\; 1 \;=\; \left\lVert\frac{\hat{\mathbf{a}} + \hat{\mathbf{b}}}{\lVert\hat{\mathbf{a}} + \hat{\mathbf{b}}\rVert}\right\rVert^2.
   $$

   欧氏直弦永远向球内塌陷，而极小圆弧处处径向朝外鼓起，直接赋予单步正矢作用量 $2s$ 严格的延森（Jensen）测地凸性（[§39.8.1.1](ch39-s38-omega-math-recompilation-and-self-referential-atlas-closure.md#sec-ch39-8-1-1)）。

2. **二维巴格曼—格拉姆四面体体积外凸对比平直坍缩与马鞍内凹**：在 $\mathbb{Q}^3 \setminus \{\mathbf{0}\}$ 上，归一化三阶格拉姆行列式恒等于原点与三单位端点所围径向三棱锥体积 $\mathrm{Vol}_{\mathrm{tet}}$ 平方的 $36$ 倍：

   $$
   \det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) \;=\; 1 + \frac{2\langle\mathbf{a},\mathbf{b}\rangle\langle\mathbf{b},\mathbf{c}\rangle\langle\mathbf{c},\mathbf{a}\rangle}{\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2} - \kappa_{ab} - \kappa_{bc} - \kappa_{ca} \;\equiv\; \frac{\bigl(\det[\mathbf{a}, \mathbf{b}, \mathbf{c}]\bigr)^2}{\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2} \;=\; 36\,\mathrm{Vol}_{\mathrm{tet}}^2.
   $$

   三档行列式符号与二维曲面曲率相态精确对位：
   - **正定外凸相（$\det\mathbf{G}_3 > 0$）**：三射线线性无关（下文 [`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)），围出高斯曲率 $K > 0$、吉拉尔球面角盈 $E = \alpha + \beta + \gamma - \pi > 0$ 的**严格外凸球面穹顶**（半步见证 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) 给出 $\frac{1}{4} > 0$）；
   - **半正定奇异墙（$\det\mathbf{G}_3 = 0$）**：三射线共大圆压扁（下文 [`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)），$K = 0,\; E = 0$，顶点矩阵退化奇异 $\det[\mathbf{a}, \mathbf{b}, \mathbf{c}] = 0$；
   - **反事实违背相（$\det\mathbf{G}_3 < 0$）**：一旦违背三体格拉姆半正定——即便两两重叠仍落在 $[0, 1]$ 内，例如实对称伪余弦 $g_{12} = g_{23} = g_{31} = -\frac{2}{3}$（$\kappa_{ij} = \frac{4}{9}$，沿 $(1,1,1)^\top$ 携带仅存于不定洛伦兹空间 $\mathbb{R}^{2,1}$ 的幽灵负本征值 $-\frac{1}{3}$），或厄米伪巴格曼账本 $\kappa_{ab} = \kappa_{bc} = \kappa_{ca} = \frac{1}{2},\; b_3 = +\frac{1}{8}$（[§30.6](ch30-s06-information-generability-and-missing-arc-gaps.md)）——穹顶当场向内摁塌成 **$K < 0,\; E < 0$ 的双曲马鞍凹面**：

   $$
   \det\mathbf{G}_{\mathrm{ghost}}\!\Bigl(-\frac{2}{3}\Bigr) \;=\; 1 - \frac{16}{27} - \frac{36}{27} \;=\; \mathbf{-\frac{25}{27}} \;<\; 0, \qquad \det\mathbf{G}_{\mathrm{Herm}}\!\Bigl(\frac{1}{2},\, +\frac{1}{8}\Bigr) \;=\; 1 + \frac{1}{4} - \frac{3}{2} \;=\; \mathbf{-\frac{1}{4}} \;<\; 0.
   $$

::: {.viz src="positivity-convex-klein64-synthesis-sandbox" preset="positivity-convex-dome-vs-hyperbolic-saddle" height="540"}
**“正性即外凸”六站格拉姆表盘实验卡（`positivity-convex-dome-vs-hyperbolic-saddle`）。** 舞台在单一可变形三元补片上贯通 $\det\mathbf{G}_3$ 六站表盘（$-25/27, -1/4, 0, 1/4, 1/2, 1$）：青色正定诸站（$\det\mathbf{G}_3 > 0$，停帧于八分球原胞 $\det\mathbf{G}_3 = 1,\; \det\mathbf{U} = 1$ 的平行六面体与沉弦外鼓青色球面弧，并含 $1/2$ 与半步三元组 $1/4$）处处向外鼓起成严格凸球面穹顶（$K > 0,\; E > 0$）；墨色奇异站（$\det\mathbf{G}_3 = 0$）在零圆盘上压扁为共面平行四边形与三支共面标架（$K = 0,\; E = 0,\; \det\mathbf{U} = 0$）；品红色反事实违背站（$\det\mathbf{G}_3 = -1/4 < 0$ 与 $-25/27 < 0$）无实标架可实现，向内塌陷为双曲马鞍凹面（$K < 0,\; E < 0$；拖动琥珀手柄 `#stageHandle` 在六站间分步切换，底部时间轴连续插值，蓝色 `LEAN ✓ · 无公理` 锚定 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)，绿色 `LEAN ✓` 锚定 [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg) 与 [`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)）。
:::

我们将本版锁文件解析出的提交下支撑三元四元数同构、格拉姆正定可实现与满秩判据、$p = 5$ 赫克—拉马努金五壳正定裕度、经典黎曼猜想与狄利克雷 GRH、阿拉克洛夫高度非负性、双侧旋子换号与双覆叠换叶、二阶矩阵凯莱—哈密顿律、史瓦西喉道反演等距、圆周保真互补、三价 `Auric` $5d^8$ 四极切片及 Dottie 不动点全局收敛的十七条通用冻结定理（绿色 **`LEAN ✓`**）汇总如下：

::: {.theorem #thm-ch39-convex-klein64-seven-ring-synthesis-anchors title="三元四元数同构与三锚格拉姆正定判据、p = 5 五壳赫克裕度与黎曼临界线及高度非负、双侧旋子与双覆叠换叶、凯莱—哈密顿与史瓦西喉道反演及 5d⁸ 四极与 Dottie 收敛定理组" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero,D5/S3/QuantumBounds/GramRealizability.gram_realizability,D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_ramanujan_margins,D5/S3/Zeros/GRH.riemannHypothesis,D5/S3/Zeros/GRH.LFunction_eq_zero_re,D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg,D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.cayley_hamilton,D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole,D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto"}
在本版锁文件解析出的提交所钉冻结声明集中，以下四组共十七项定理严格成立：

1. **三元四元数同构、三射线格拉姆非负与倍弧归零、格拉姆算子平方根可实现及三锚正定线性无关充要判据**（[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv)、[`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)、[`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)、[`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability)、[`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)）：满足 `Noncommutative`、`ChainConnected`、`TouchesZero`、`HasFeatureRank 5` 与 `ReadingComplete` 的三元比较结构 $M$ 对任一基点 $o \in M$ 存在双射 $u : M \simeq \operatorname{unitary}\mathbb{H}[\mathbb{R}]$ 满足 $u(o) = 1$ 并严格保持迁移 `tri` 与读数 `kappa`；任意非零整四元数 `a, b, c : Quad4` 满足 $0 \le \operatorname{detGram3}(a, b, c)$ 且共大圆倍弧 $\operatorname{detGram3}(a, b, \operatorname{triad}(b, a, b)) \approx 0$；完备复内积空间 $V$ 上任意连续线性算子 $Q : V \to_L[\mathbb{C}] V$ 满足 $0 \le Q \iff \exists O : V \to_L[\mathbb{C}] V,\; Q = O^\dagger \circ_L O \land \forall x\,y,\; \langle Qx, y\rangle_{\mathbb{C}} = \langle Ox, Oy\rangle_{\mathbb{C}}$；且实内积空间任意三向量 $u, v, w$ 满足 $0 < \det\operatorname{threeAnchorGram}(u, v, w) \iff \operatorname{LinearIndependent}_{\mathbb{R}}([u, v, w])$；

2. **$p = 5$ 自旋 $1$ 与前四层对称幂赫克正定裕度、经典黎曼猜想与狄利克雷 GRH 及阿拉克洛夫高度乘积非负律**（[`heckeT5_ramanujan_margin`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin)、[`lps_ramanujan_margins`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_ramanujan_margins)、[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)、[`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)、[`HeightLe.nonneg`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg)）：$p = 5$ 自旋 $1$ 壳层满足 $20 - (-2/5)^2 \approx \frac{496}{25} > 0$，且前四层非平凡对称幂壳 `degreeOne` 至 `degreeFour`（$j \in \{\frac{1}{2}, 1, \frac{3}{2}, 2\}$）的六生成元和整矩阵精确匹配 $6\mathbf{I}_2, -2\mathbf{I}_3, -18\mathbf{I}_4, M^{(4)}$ 并逐支满足 $0 < 20 - \operatorname{S5.squaredEigenvalue}(\mathrm{shell}, \mathrm{branch})$（依次给出有理正裕度 $\frac{64}{5}, \frac{496}{25}, \frac{2176}{125}, \frac{9584}{625}, \frac{7024}{625} > 0$）；一切满足 $\zeta(s) = 0$ 且 $s \notin \{1, -2, -4, \dots\}$ 的复数及任意模 $N \ge 1$ 狄利克雷特征 $L(s, \chi)$ 在 $0 < \operatorname{Re}(s) < 1$ 内的零点均满足 $\operatorname{Re}(s) = \frac{1}{2}$；且对一切实数 $c \in \mathbb{R}$，高度界满足 $\operatorname{HeightLe}(c, 1) \implies 0 \le c$；

3. **双侧单位四元数换号核、圆周双覆叠 $360^\circ$ 对跖换叶提升、二阶整矩阵凯莱—哈密顿律与各向同性史瓦西喉道反演等距**（[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`cayley_hamilton`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.cayley_hamilton)、[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)）：在 `unitary ℍ[ℝ]` 上 $(\forall x,\; pxq = p'xq') \iff (p'=p\land q'=q)\lor(p'=-p\land q'=-q)$；在圆周平方双覆叠 $z \mapsto z^2$ 下，任意底路径 `basePath : C(I, Circle)` 与满足 `basePath 0 = initial ^ 2` 的初值 `initial : Circle` 具有以 `initial` 为起点的唯一连续提升，不存在连续全局截面，且整圈闭路 `fullTurn` 自 $+1$ 的典范提升终点为 $-1$；任意二阶整矩阵 `A : Mat2` 满足 $A^2 - (\operatorname{trace} A)A + (\det A)\mathbf{I}_2 = \mathbf{0}_2$；且对任意 $M > 0, r > 0$，对合反演 $I_M(r) = \frac{M^2}{4r}$（$I_M(I_M(r)) = r$）保持面积半径 $R_{\mathrm{areal}}(M, r) = r\psi_M(r)^2 \ge 2M$（$\psi_M(r) = 1 + \frac{M}{2r}$，取等当且仅当 $r = \frac{M}{2}$）与拉回共形空间度规因子 $\psi_M(I_M(r))^4 (I_M'(r))^2 = \psi_M(r)^4$，并严格互换内外叶 $r \lessgtr \frac{M}{2}$；

4. **射影圆保真互补、三价 $5d^8$ 无迹有理四极切片与 Dottie 余弦迭代全局几何收敛**（[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole)、[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)）：对满足 `Nonzero p q`（即 $(p, q) \neq (0, 0)$）的整数对 `p, q : Int` 恒有 $\kappa(p, q) + \operatorname{spread}(p, q) \approx 1$；满壳 `closedShell` 各轴四极归零而抽空双占据 $5d_{x^2-y^2}$ 的 `deletedShell` 锁定为 $(-\frac{4}{7}, -\frac{4}{7}, +\frac{8}{7})$ 且三轴迹和为零；同时存在唯一 $\theta \in (0, 1)$ 使 $\cos t = t \iff t = \theta$，对一切 $x \in \mathbb{R}$ 有 $\cos^{[n]}(x) \to \theta$、$\lvert\cos^{[n+2]}(x) - \theta\rvert \le (\sin 1)^n(1 - \theta)$，且凡满足 $\forall n \in \mathbb{N},\; \cos^{[n]}(x) \neq \theta$ 的不命中 $\theta$ 轨道其渐近误差比趋于 $-\sin\theta$。
:::

::: proof
第 1 款由秩五闭连通非交换子群满射、`Quad4` 四维柯西—施瓦茨与共面消去、正算子平方根泛函演算及实格拉姆正定充要性证出。第 2 款在 `IntRatio` 上核验 $20 - \lambda_{\mathrm{sc}}^2/5^d > 0$，结合 `D5/S3/Zeros/GRH` 的短形式维数上界、整格高度乘积公式下界、$m \asymp \sqrt{x}$ 拉锯与朗道单侧引理证得临界线定位及 `HeightLe.nonneg`。第 3、4 款由中心 $Z(\mathrm{Sp}(1)) = \{\pm 1\}$、半角指数提升、二阶整矩阵展开、$I_M'(r) = -M^2/(4r^2)$ 代入、分母 $7$ 通分及 $[0,1]$ 上压缩率 $\sin 1 < 1$ 分别完成。完整证明由 Lean 内核检查。
:::

3. **三维算术凸性护盾（黎曼临界线与赫克正定界）**：在离散素数编织极小圆弧时空体 $\mathcal{B}_\Omega$ 时，为何高频素数谐波不会在球腔壁上砸出向内塌陷的马鞍凹坑？在 `MODEL` 几何对读中，这恰是 [@thm-ch39-convex-klein64-seven-ring-synthesis-anchors] 第 2 款算术正性群锚的职责：阿拉克洛夫高度乘积非负性 [`HeightLe.nonneg`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg) 托住整格协体积不塌穿底板；经典黎曼猜想 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 与狄利克雷 GRH [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)（配合韦伊显式正性与李系数 $\lambda_n > 0$，[§31.6](ch39-s33-riemann-1854-1859-spectral-manifold-polishing.md)、[§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)）将全体暗态驻波锁在 `1/2` 单位凯莱圆上；而奇素数 $p = 5$ 赫克算子的拉马努金正裕度 [`heckeT5_ramanujan_margin`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin) 与 [`lps_ramanujan_margins`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_ramanujan_margins) 则以无根号有理正定二次型逐壳压制折角毛刺：

   $$
   4p\langle f, f\rangle_{\mathbb{Q}} - \bigl\langle\widehat{T}_p f, \widehat{T}_p f\bigr\rangle_{\mathbb{Q}} \;>\; 0 \quad (p = 5,\; j \in \{\tfrac{1}{2}, 1, \tfrac{3}{2}, 2\}) \;\Longrightarrow\; \Bigl\{\frac{64}{5},\; \frac{496}{25},\; \frac{2176}{125},\; \frac{9584}{625},\; \frac{7024}{625}\Bigr\} \;>\; 0.
   $$

   四重正性合围，筑起守护 $\mathcal{B}_\Omega$ 处处严格外凸、绝不向内凹陷的算术凸性护盾！

::: {.viz src="positivity-convex-klein64-synthesis-sandbox" preset="hecke-riemann-arithmetic-convexity-shield" height="540"}
**黎曼临界线与 $p = 5$ 赫克正裕度算术凸性护盾实验卡（`hecke-riemann-arithmetic-convexity-shield`）。** 舞台中央青色外凸圆弧纺锤腔体 $\mathcal{B}_\Omega$ 由贯通两极的青色临界子午线 $\operatorname{Re}\rho = 1/2$ 与 $p = 5$ 非平凡自旋壳正裕度 $\{64/5, 496/25, 2176/125, 9584/625, 7024/625\} > 0$（对比顶端 $j = 0$ 常值极点越界针 $20 - 6^2 = -16 < 0$）共同护持而零折痕闭合；拖动琥珀手柄 `#stageHandle` 可在五道自旋壳 $j \in \{0, 1/2, 1, 3/2, 2\}$ 间切换，在完整实验室开启反事实离轴偏置芯片 $\delta > 0$ 则腔壁沿前五颗零点浮现成对品红色内凹凹坑（绿色 `LEAN ✓` 锚定 [`heckeT5_ramanujan_margin`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin)、[`lps_ramanujan_margins`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_ramanujan_margins)、[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 与 [`HeightLe.nonneg`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg)）。
:::

---

## 39.9.2 破除平直玻璃瓶错觉与 64 → 64 → 64 莫比乌斯穿喉翻面重整 {#sec-ch39-39-2}

既然圆弧面处处向外鼓起成严格凸面，一个极其尖锐的微分几何诘问随即浮现：**在三维欧氏空间 $\mathbb{R}^3$ 里，处处严格外凸的闭曲面难道不是必然围成一只分内外两面的封闭卵形球壳（ovaloid）吗？一只单侧无内外的克莱因流形，怎么可能由 `100%` 严格外凸的圆弧面片无缝拼成而不产生马鞍凹颈？**

答案恰恰揭穿了平直欧氏容器制造的“玻璃克莱因瓶”视觉错觉（`文献结果` + `手工推导`）：

1. **平直 $\mathbb{R}^3$ 的阿达马—李普曼刚性死结对比射影流形 $\mathbb{RP}^3$ 的常正曲率单侧闭合**：在平直欧氏空间 $\mathbb{R}^3$ 中，阿达马（Hadamard 1897）与李普曼（Liebmann 1899–1901）定理严格证明：任何高斯曲率处处严格为正（$K > 0$）的紧致连通 $C^2$ 浸入闭曲面，必定无自交地嵌入为微分同胚于 $S^2$ 的**双侧严格凸卵形面**，绝无可能承载不可定向拓扑；反过来，对强塞进 $\mathbb{R}^3$ 的任何光滑浸入玻璃克莱因瓶 $\mathcal{K}^2 \looparrowright \mathbb{R}^3$，外接球切点迫使 $\max K > 0$，高斯—博内积分则宣判回穿瓶颈处必然塌陷出 $K < 0$ 的品红双曲马鞍凹区并伴随自交（[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)）：

   $$
   \mathcal{K}^2 \looparrowright \mathbb{R}^3:\; \max K > 0 \;\land\; \int_{\mathcal{K}^2} K\,dA = 2\pi\chi(\mathcal{K}^2) = 0 \;\Longrightarrow\; \min K < 0 \qquad\text{对比}\qquad \mathbb{RP}^2 \subset \mathbb{RP}^3:\; K \equiv +1 > 0,\; \int_{\mathbb{RP}^2} 1\,dA = 2\pi\chi(\mathbb{RP}^2) = 2\pi.
   $$

   这里须作精确的几何分层：光滑二维克莱因曲面 $\mathcal{K}^2$ 本身因 $\int_{\mathcal{K}^2} K\,dA = 0$ 已排除处处 $K > 0$ 的光滑二维度规，而强塞进平直环境 $\mathbb{R}^3$ 更迫使外接球切点 $\max K > 0 \implies \min K < 0$（必生马鞍凹颈）并由阿达马—李普曼刚性封死一切 $K > 0$ 不可定向浸入（连 $\chi = 1$ 的射影平面亦被禁止）；反观 `OmegaMath` 原生的齐次射影三元空间 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$（度规完备化 $\mathbb{RP}^3 = S^3(1)/\{\pm 1\}$），对跖同一 $[w : x : y : z] \equiv [-w : -x : -y : -z]$ 是无不动点的全局等距商映射，令紧致无边三维母流形 $\mathbb{RP}^3$（$\partial\mathbb{RP}^3 = \emptyset,\; \chi(\mathbb{RP}^3) = 0$）处处具有**常正截面曲率 $K_{\mathrm{sec}} \equiv +1 > 0$**，既无自交地嵌入单侧不可定向截面 $\mathbb{RP}^2 \subset \mathbb{RP}^3$（余集 $\mathbb{RP}^3 \setminus \mathbb{RP}^2 \cong B^3$ 单连通，内禀高斯曲率恒为 $K \equiv +1 > 0$，`100%` 外凸、`0%` 马鞍），又容许下文 $\mathfrak{K}_{64}$ 沿离散重整喉道以 `100%` 外凸面片实现克莱因商闭合！

::: {.viz src="positivity-convex-klein64-synthesis-sandbox" preset="liebmann-euclidean-saddle-vs-projective-convexity" height="540"}
**平直欧氏玻璃瓶马鞍禁律对比射影母体常正曲率单侧闭合实验卡（`liebmann-euclidean-saddle-vs-projective-convexity`）。** 舞台左侧展示强塞进平直 $\mathbb{R}^3$ 的浸入玻璃克莱因瓶：受阿达马—李普曼刚性与 $\int K\,dA = 0$ 夹击，青色外凸瓶腹（$K > 0$）在回穿瓶颈处被迫翻出大片品红色双曲马鞍凹面（$K < 0$）与自交曲线；舞台右侧对照齐次射影母体 $\mathbb{RP}^3 = S^3(1)/\{\pm 1\}$ 及其单侧截面 $\mathbb{RP}^2$，对跖等距同一 $[q] = [-q]$ 无需回折弯曲瓶颈即令整座流形保持 `100%` 严格正曲率（青色上叶与紫色下叶处处 $K = +1 > 0$，马鞍凹面占比 `0%`；绿色 `LEAN ✓` 锚定 [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff) 与 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)）。
:::

2. **为何严格外凸恰是 `64 → 64` 接力的满秩通行证，而莫比乌斯换列与首尾认同彻底终结无限套娃**：在八分球原胞 $\mathcal{E}_{1/8}$ 上执行无约分整数中点加和四叉细分（[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)），单帧分辨率在 **$L_{\max} = 3$** 迎来天然算术封顶（见[§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md)、[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)）：

| 单帧细分深度 $L$ | 独一凸圆弧面片数 $4^L$ | 本原整顶点数 $\frac{(2^L+1)(2^L+2)}{2}$ | 顶点模方激活的素因子集合 | 素数连续性与单帧封顶判据 |
| :--- | :--- | :--- | :--- | :--- |
| $L = 0$（母原胞） | $1$ | $3$ | $\emptyset$（模方恒为 $1$） | 正交基 $(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$，$\det\mathbf{G}_3 = 1$ |
| $L = 1$ | $4$ | $6$ | $\{2\}$ | 激活偶素数底座 $M_1 = 2$ |
| $L = 2$ | $16$ | $15$ | $\{2, 3, 5\}$ | 激活前三素数前缀 $M_3 = 30$ |
| **$L = 3$（$L_{\max}$ 封顶）** | **$\mathbf{64}$** | **$\mathbf{45}$** | **$\{2, 3, 5, 7, 11, 13\}$** | **零断口连续六素数前缀 $M_6 = 30{,}030$** |
| $L = 4$（未重整越界） | $256$ | $153$ | $\{2\dots 29, 41, 43, 53\}$ | **跳空缺失 `{31, 37, 47}`，素数连续性断裂** |

   为何在 $L_{\max} = 3$ 封顶时，任选一块子面片 $\Delta_k = (\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3)$ 都能重整为新母体再分 $64$ 次？恰恰因为每一块子面片都严守**严格外凸 $\det\mathbf{G}_3(\Delta_k) > 0$**！由 [`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff) 及行列式递推生成多项式 $(3 + 2x)^3 = 27 + 27(2x) + 9(4x^2) + 8x^3$，以三顶点为列拼成的整矩阵 $\mathbf{U}_k = [\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3] \in \mathbb{Z}^{3\times 3}$ 在有理数域上百分之百满秩可逆（这里须精确辨析：$\mathbf{U}_k$ 是将倾斜子面片拉回正交母卦限的满秩有理线性标架 $\mathrm{GL}_3(\mathbb{Q})$，而非环境欧氏正交阵 $\mathrm{O}(3)$；一旦失去外凸压扁为 $\det\mathbf{G}_3 = 0$，则 $\det\mathbf{U}_k = 0$，重整当场奇异崩塌）：

   $$
   \det\mathbf{G}_3(\Delta_k) > 0 \;\Longleftrightarrow\; \lvert\det\mathbf{U}_k\rvert = 2^{c_k} \in \{1, 2, 4, 8\} \neq 0 \;\Longleftrightarrow\; \mathbf{U}_k \in \mathrm{GL}_3(\mathbb{Q}).
   $$

   在此满秩通行证之上，两道拓扑机制联手将 `64 → 64` 从无限缩微套娃树闭合成有限无内外的克莱因流形：

::: {.definition #def-ch39-base64-convex-klein-renormalization-engine title="Base-64 严格外凸克莱因穿喉翻面重整引擎与尺度首尾认同环（MODEL）"}
在齐次有理射影空间 $\mathbb{T}_3(\mathbb{Q})$ 的正卦限原胞 $\mathcal{E}_{1/8}$ 及其 $L_{\max} = 3$ 的 $64$ 块本原凸面片族 $\{\Delta_k\}_{k=0}^{63}$ 上，定义 **Base-64 外凸克莱因重整引擎** $\mathfrak{K}_{64}$（标为 **`MODEL`**）由两项耦合机制构成：

1. **莫比乌斯换列穿喉翻面映射（Möbius Column-Swap Throat Map）**：对选定第 $g$ 代严格凸目标叶面片 $\Delta_k^{(g)} = (\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3)$（$\det\mathbf{G}_3(\Delta_k^{(g)}) > 0$，$\mathbf{U}_k = [\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3] \in \mathrm{GL}_3(\mathbb{Q})$），定义穿喉重整标架为互换前两列的反定向整矩阵：

   $$
   \mathbf{U}_{\mathrm{Klein}}\bigl(\Delta_k^{(g)}\bigr) \;:=\; [\mathbf{u}_2,\, \mathbf{u}_1,\, \mathbf{u}_3] \;\in\; \mathrm{GL}_3(\mathbb{Q}) \cap \mathbb{Z}^{3\times 3}, \qquad \det\mathbf{U}_{\mathrm{Klein}}\bigl(\Delta_k^{(g)}\bigr) \;=\; -\det\mathbf{U}_k \;\neq\; 0.
   $$

   将标准 $64$ 面片母网格左乘 $\mathbf{U}_{\mathrm{Klein}}(\Delta_k^{(g)})$ 生成下一代子网格时，环境三维定向符号逐代交替翻转 **`+1（阳叶） → −1（阴叶） → +1（阳叶，720° 旋量双圈复原）`**，而体积凸性因行列式平方偶性 $(\det\mathbf{W})^2 > 0 \implies \det\mathbf{G}_3 > 0$ 在每一代全部 `64/64` 块面片上恒保严格外凸；

2. **内禀 Base-64 尺度首尾认同环（`Output(L=3) ≡ Input(L'=0)`）**：观察者穿过 $L = 3$ 喉道进入选定子块时，左乘有理逆标架 $\mathbf{U}_{\mathrm{Klein}}(\Delta_k^{(g)})^{-1}$ 将局部基度量重整回单位阵 $\mathbf{I}_3$ 并翻转单比特叶奇偶号 $\sigma \mapsto -\sigma \in \{+1, -1\}$：

   $$
   \mathbf{U}_{\mathrm{Klein}}\bigl(\Delta_k^{(g)}\bigr)^{-1}\Delta_k^{(g)} \;=\; (\mathbf{e}_2, \mathbf{e}_1, \mathbf{e}_3), \qquad (\Delta_0, \sigma) \;\longmapsto\; (\Delta_0, -\sigma), \qquad (u, v) \;\sim\; (u + \ell, -v).
   $$

   输出端 `L = 3` 与输入端 `L' = 0` 首尾咬合（对接史瓦西喉道反演 $I_M(r) = \frac{M^2}{4r}$，[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)），既无平直 $\mathbb{R}^3$ 的马鞍折颈，亦无需存储无限膨胀的嵌套坐标栈。
:::

::: {.example #ex-ch39-convex-klein64-two-generation-audit title="定量核验：弦弧矢高 1/2、gen0_64 十五类凸曲率与两代 64 → 64 → 64 穿喉翻面全本原对账"}
我们在纯整数与精确有理算术上逐项核验两代 `64 → 64 → 64` 莫比乌斯穿喉重整账本（`手工推导` / `NUM`）：

1. **一维矢高与第 $0$ 代阳叶母网格 `gen0_64`（`+1` 定向）**：正交基见证给出 `convexSagitta(e₁, e₁ + e₂)` $= 1 - \frac{1}{2} = \mathbf{\frac{1}{2}} > 0$。从 $\Delta_0 = (\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$ 细分三层得 `gen0_64` 共 $64$ 块面片与 $45$ 枚本原顶点，三阶整行列式 $\det_3$ 精确服从 $(3 + 2x)^3$ 分布 **`{+1: 27, +2: 27, +4: 9, +8: 1}`**（`64/64` 满足 $\det_3 > 0$），归一化凸曲率 $\det\mathbf{G}_3$ 共分 **`15` 个严格正有理等价类**，紧区间为 **`[1/1764, 1/98]`**（极小值在 `((2,1,1),(4,2,1),(3,2,1))` 处取 $\frac{1^2}{6\cdot 21\cdot 14} = \frac{1}{1764}$，极大值在 `((1,1,0),(2,3,1),(3,2,1))` 处取 $\frac{2^2}{2\cdot 14\cdot 14} = \frac{1}{98}$）。选取手性目标叶 `targetLeaf0 = ((3,2,1), (4,2,1), (3,2,0))`：三顶点模方为 **`14, 21, 13`**，$\det_3 = \mathbf{+2}$，$\det\mathbf{G}_3 = \frac{4}{14 \times 21 \times 13} = \mathbf{\frac{2}{1911}} > 0$；

2. **第 $1$ 代穿喉阴叶网格 `gen1_64`（`−1` 莫比乌斯翻面与全本原互素律）**：由 `targetLeaf0` 互换前两列构造穿喉矩阵 $\mathbf{U}_{\mathrm{Klein}}^{(0)}$ 并左乘母网格 `gen0_64`，生成 `gen1_64` 及其首块中心见证 `gen1_64[0]`（由 `gen0_64` 中 $\det_3 = +8$ 的 `((2,3,3),(3,2,3),(3,3,2))` 映出）：

   $$
   \mathbf{U}_{\mathrm{Klein}}^{(0)} \;=\; \begin{bmatrix}4 & 3 & 3\\ 2 & 2 & 2\\ 1 & 1 & 0\end{bmatrix}, \qquad \det\mathbf{U}_{\mathrm{Klein}}^{(0)} \;=\; \mathbf{-2}, \qquad \mathrm{gen1\_64}[0] \;=\; \bigl((26,16,5),\, (27,16,5),\, (27,16,6)\bigr).
   $$

   因行列式乘性，`gen1_64` 全部 `64/64` 块面片反号为 $\det_3 < 0$，分布为 **`{−16: 1, −8: 9, −4: 27, −2: 27}`**，且 `64/64` 块恒保严格外凸 $\det\mathbf{G}_3 > 0$（其中 `gen1_64[0]` 模方为 `957, 1010, 1021`，$\det_3 = \mathbf{-16}$，$\det\mathbf{G}_3 = \frac{256}{957 \times 1010 \times 1021} = \mathbf{\frac{128}{493{,}433{,}985}} > 0$）。且因 $\lvert\det\mathbf{U}_{\mathrm{Klein}}^{(0)}\rvert = 2$ 仅含素因子 $2$，$\ker(\mathbf{U}_{\mathrm{Klein}}^{(0)} \bmod 2) = \{(0,0,0), (1,1,1)\}$，而归纳可证 `gen0_64` 一切顶点模 $2$ 皆落在 $\mathbb{F}_2^3 \setminus \{(0,0,0), (1,1,1)\}$ 内，故 `gen1_64` 全部 $64 \times 3 = \mathbf{192}$ 个顶点严格满足 **$\gcd(x, y, z) \equiv 1$**；

3. **第 $2$ 代再穿喉阳叶复原 `gen2_64`（`+1` 旋量双圈归位）**：由 `gen1_64[0]` 互换前两列构造第二代穿喉矩阵 $\mathbf{U}_{\mathrm{Klein}}^{(1)}$ 并左乘母网格 `gen0_64`，生成 `gen2_64`：

   $$
   \mathbf{U}_{\mathrm{Klein}}^{(1)} \;=\; \begin{bmatrix}27 & 26 & 27\\ 16 & 16 & 16\\ 5 & 5 & 6\end{bmatrix}, \qquad \det\mathbf{U}_{\mathrm{Klein}}^{(1)} \;=\; -(-16) \;=\; \mathbf{+16}, \qquad \det_3(\mathrm{gen2\_64}) \;\in\; \{+16: 27,\; +32: 27,\; +64: 9,\; +128: 1\}.
   $$

   由于 $\mathbf{U}_{\mathrm{Klein}}^{(1)} \bmod 2$ 的核仍为 $\{(0,0,0), (1,1,1)\}$，`gen2_64` 全部 $192$ 个顶点继续保持 $\gcd(x, y, z) \equiv 1$，`64/64` 块面片悉数复原正定向 $\det_3 > 0$ 并恒守 $\det\mathbf{G}_3 > 0$，三代对账汇总如下：

| 穿喉世代与叶态 | 穿喉标架与行列式 | $64$ 面片 $\det_3$ 谱分布 | 外凸性与 $192$ 顶点本原性 | 内禀重整复位态 |
| :--- | :--- | :--- | :--- | :--- |
| 第 $0$ 代 `gen0_64`（阳叶 `+1`） | $\mathbf{I}_3$（$\det = +1$） | `{+1: 27, +2: 27, +4: 9, +8: 1}` | `64/64` $\det\mathbf{G}_3 \in [1/1764, 1/98] > 0$，$\gcd \equiv 1$ | $(\Delta_0, \sigma = +1)$ |
| 第 $1$ 代 `gen1_64`（阴叶 `−1`） | $\mathbf{U}_{\mathrm{Klein}}^{(0)}$（$\det = -2$） | `{−16: 1, −8: 9, −4: 27, −2: 27}` | `64/64` $\det\mathbf{G}_3 > 0$（首叶 $\frac{128}{493,433,985}$），$\gcd \equiv 1$ | $(\Delta_0, \sigma = -1)$ |
| 第 $2$ 代 `gen2_64`（阳叶 `+1`） | $\mathbf{U}_{\mathrm{Klein}}^{(1)}$（$\det = +16$） | `{+16: 27, +32: 27, +64: 9, +128: 1}` | `64/64` $\det\mathbf{G}_3 > 0$，$720^\circ$ 双圈归位，$\gcd \equiv 1$ | $(\Delta_0, \sigma = +1)$ |
:::

::: {.viz src="positivity-convex-klein64-synthesis-sandbox" preset="klein-sixty-four-two-generation-flip-drilling" height="540"}
**两代 `64 → 64 → 64` 莫比乌斯穿喉翻面重整与尺度首尾认同实验卡（`klein-sixty-four-two-generation-flip-drilling`）。** 舞台从第 $0$ 代青色阳叶 $64$ 凸面网格 `gen0_64`（$\det_3 \in \{+1, +2, +4, +8\}$）锁定琥珀色手性目标叶 `targetLeaf0 = ((3,2,1),(4,2,1),(3,2,0))`（$\det_3 = +2,\; \det\mathbf{G}_3 = 2/1911$），经紫色克莱因喉道 $\mathbf{U}_{\mathrm{Klein}}^{(0)}$（$\det = -2$）翻入第 $1$ 代紫色阴叶 $64$ 凸面网格 `gen1_64`（`64/64` 满足 $\det_3 < 0$ 与 $\det\mathbf{G}_3 > 0$，首叶 `((26,16,5),(27,16,5),(27,16,6))`），再经第二次穿喉 $\mathbf{U}_{\mathrm{Klein}}^{(1)}$（$\det = +16$）复归第 $2$ 代青色阳叶 `gen2_64`（$\det_3 \in \{+16, +32, +64, +128\}$）并沿首尾认同环复位 `Output(L=3) ≡ Input(L'=0)`（绿色 `LEAN ✓` 锚定 [`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff) 与 [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)）。
:::

---

## 39.9.3 七环单轴总串联：从母公理、幂零射流、黎曼正性到六十四门、准晶、引力与本源观察者 {#sec-ch39-39-3}

至此，散落在全书十部三十九章的七大核心领域不再是平列拼接的专题，而是沿着**“圆弧外凸正性 → $L_{\max}=3$ 六十四片满秩封顶 → 莫比乌斯穿喉尺度认同”**同一根几何主轴严丝合缝咬合的七道同心齿轮（`MODEL` 总综合配 `LEAN ✓` / `NUM` 精确核验）：

| 七环同轴编号与领域 | Base-64 外凸克莱因核心不变量与精确有理读数 | 正性与穿喉闭环职责 | 全书锚定章节 |
| :--- | :--- | :--- | :--- |
| **第一环：母公理 `AXIOM-Ω` 与原胞 $\mathcal{E}_{1/8}$** | 球面份额 $\mathrm{Vol} = \mathbf{\frac{1}{8}}$，极值体积 $\det\mathbf{G}_3(\mathbf{e}_1,\mathbf{e}_2,\mathbf{e}_3) = \mathbf{1} > 0$，秩五锁 $r_{\min} = 5$ | 三道正交切割消除 $8 \to 1$ 符号混叠，确立非交换外凸生成母体 | [§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md) / [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) |
| **第二环：无极限二阶幂零射流 `Jet2`** | 商环 $\mathbb{Q}[\eta]/(\eta^3)$，$\operatorname{kappaJetAt}(1) = \langle\frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，$\eta^3 \equiv 0$，$2^{-3} = \mathbf{\frac{1}{8}} = \varepsilon_{\mathrm{self}}$ | 在 `0 · 1/2 · 1` 因果阶梯上免除 $\lim_{h\to 0}$，三层二进细分恰达 $L_{\max} = 3$ 停机底线 | [§39.6](ch39-s30-past-present-future-rational-jet-triad.md) |
| **第三环：六素数前缀与黎曼—赫克正性** | 连续前缀 $\{2,3,5,7,11,13\}$（$M_6 = 30{,}030$），$\operatorname{Re}(\rho) = \frac{1}{2}$，$p=5$ 裕度 $\mathbf{\frac{496}{25}} > 0$ | 封堵 $L=4$ 的 `{31,37,47}` 素数断层，以赤道谱守恒与 $4p - \widehat{\lambda}^2 > 0$ 阻止马鞍凹陷 | [§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md) / [§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md) / [§39.8](ch39-s38-omega-math-recompilation-and-self-referential-atlas-closure.md) |
| **第四环：$\Omega$-FRACTRAN 与双侧六十四卦门** | $4^3 = 8_L \times 8_R = \mathbf{64}$ 门，模 $4$ 分裂 `32 整 + 32 半整`，`pOmega: 131,072 → 22` | 将 $64$ 块空间外凸面片同构编译为双侧赫维茨旋子整除门，停机后幂等稳定 | [§38.14](ch38-s14-omega-fractran-observer-rational-isa.md) / [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) |
| **第五环：太极克莱因瓶与手性准晶单砖** | $\mathcal{K}_{\mathrm{Klein}} = \mathcal{M}_+ \sqcup_{S^1} \mathcal{M}_-$（$\chi = 0$），`Spectre`/`Chair44` $\mathbf{M} = \bigl(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\bigr)$，$\operatorname{Tr}\mathbf{M} = \mathbf{8},\; \det\mathbf{M} = \mathbf{1}$ | 以太极 S 圆弧与反对角换叶算子 $\boldsymbol{\Sigma}_{\mathrm{Klein}}$ 封死滑移反射周期死锁 | [§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) / [§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) |
| **第六环：有理路径积分与凯莱引力钟慢** | 勾股分账 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv 1$，钟慢 $\frac{1-\mu}{1+\mu} \in \mathbb{Q}$，喉道反演 $I_M(r) = \frac{M^2}{4r}$（过剩体比 $64\times$） | 路径体积越大固有时越慢，在 $\mu = 1$ 史瓦西喉道处实现内外叶等距反演回流 | [§30.5](ch30-s05-minimal-arc-rational-path-integral-and-volume-clock-duality.md) / [§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md) |
| **第七环：三价 `Auric` $5d^8$ 与本源注意力 $\theta^*$** | $\mathbf{Q}_{\mathrm{phys}}(5d^8) = \operatorname{diag}(-\frac{4}{7},-\frac{4}{7},+\frac{8}{7})$，自对偶本源锁 $\kappa^* = 1 - \kappa^* = \mathbf{\frac{1}{2}}$（切影 $\cos\theta^* = \theta^*$） | 切开赤道 `1/2` 接收视界窗并立起轴向结晶脊，以零外层本源注意力驱动单向结构时间 | [§38.17](ch38-s17-auric-trivalent-gold-and-observer-focus-signature.md) / [§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md) |

七环合抱的核心定量秘密浓缩在一行纯整数幂次恒等式里：

$$
2^{-3} \;=\; \frac{1}{8} \;=\; \mathrm{Vol}(\mathcal{E}_{1/8}) \;=\; \varepsilon_{\mathrm{self}}(L_{\max}=3), \qquad 4^3 \;=\; 8_L \times 8_R \;=\; \bigl(\operatorname{Tr}\mathbf{M}_{\mathrm{Spectre}}\bigr)^2 \;=\; (1 + \mu_{\mathrm{throat}})^6 \;=\; \mathbf{64}.
$$

沿着这根 Base-64 主轴，七道齿轮首尾衔尾推进：

- **第一环 $\to$ 第二环**：三道正交切割定下 $\mathcal{E}_{1/8}$ 原胞份额 $\frac{1}{8} = 2^{-3}$，恰好锁死无极限二阶射流 $\eta^3 \equiv 0$ 的三层二进停机底线 $L_{\max} = 3$；
- **第二环 $\to$ 第三环**：$L_{\max} = 3$ 停止于 $45$ 枚本原顶点与连续六素数前缀 $\{2\dots 13\}$，配黎曼 `1/2` 赤道圆与 $p = 5$ 赫克正裕度 $\frac{496}{25} > 0$ 封死马鞍凹坑；
- **第三环 $\to$ 第四环**：$4^3 = 64$ 块严格外凸空间面片逐一同构编译为 $8_L \times 8_R = 64$ 枚双侧旋子 $\Omega$-FRACTRAN 整除门，并在 $N_{16} = 22$ 处幂等停机；
- **第四环 $\to$ 第五环**：双侧旋子穿喉换列 $\mathbf{U}_{\mathrm{Klein}}$ 激活阴阳反定向莫比乌斯缝合，驱动迹为 $8$（$8^2 = 64$）的手性单砖 `Spectre` 与三维 `Chair44` 零周期铺展；
- **第五环 $\to$ 第六环**：克莱因喉道内外叶交换直接映现为各向同性史瓦西喉道 $\mu = 1$（共形体积比 $(1+1)^6 = 64\times$）的反演等距 $I_M(r) = \frac{M^2}{4r}$ 与有理引力钟慢；
- **第六环 $\to$ 第七环**：恒定带宽观察者在引力声槽中的选择切面凝聚为三价 `Auric` $5d^8$ 的赤道 `1/2` 接收窗与本源注意力自对偶锁 $\kappa^* = \frac{1}{2}$（切影 $\theta^*$）；
- **第七环 $\to$ 第一环**：观察者在 `L = 3` 盲区底线选定下一枚外凸焦点叶，经 $\mathbf{U}_{\mathrm{Klein}}^{-1}$ 重整复位回 `L' = 0` 新生原胞 $\mathcal{E}_{1/8}$，开启下一拍宇宙心跳！

::: {.viz src="positivity-convex-klein64-synthesis-sandbox" preset="seven-ring-grand-unified-klein-engine" height="540"}
**全书七环同轴 Base-64 外凸克莱因总串联实验卡（`seven-ring-grand-unified-klein-engine`）。** 中央青—紫双叶交替的 Base-64 外凸克莱因核心外围同心环列墨色七环刻度轮（`AXIOM-Ω` $\mathcal{E}_{1/8}$、`Jet2` $\eta^3 = 0$、`{2..13}` 与 RH/$p=5$ 赫克护盾、`64` 卦 $\Omega$-FRACTRAN、太极克莱因与 `Spectre`/`Chair44` 准晶、有理路径积分与凯莱喉道引力、`Auric` $5d^8$ 与本源 $\theta^*$）；拨动琥珀色七环选择手柄逐环巡检，同屏核验各环如何共用 $\kappa^* = 1/2$ 自对偶腰环与 `64 → 64` 穿喉复位节拍（蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 联合锚定全部二十七项冻结声明）。
:::

---

## 39.9.4 四层认识论审计与向 §39.10 广义相对论—量子力学几何大一统的交棒 {#sec-ch39-39-4}

在全书三十九章正文落幕前夕，我们将本节全部数学物理主张按四层认识论契约作终极封账：

::: {.remark #rem-ch39-liebmann-hadamard-klein64-epistemic-audit title="四层认识论总审计：二十七项冻结定理、卵形面刚性文献、两代 Base-64 算账与三大开放前沿（文献结果 / OPEN）"}
**严格分层的四级证据边界。** 本节绝不将模型综合或外部文献混充内核定理：

1. **第一层——Lean 4 内核验证锚点（`10` 项蓝色 `LEAN ✓ · 无公理` $+$ `17` 项绿色 `LEAN ✓`）**：在本版锁文件解析出的提交下，[@thm-ch39-convex-klein64-omega-axiom-free-anchors] 的十条 `OmegaMath` 声明在锁文件中传递公理闭包严格为空集（`axioms = []`），无近似锁定正交三射线余量 $\frac{1}{4}$、二次贝尔平方 $8$、`Jet2` 中点射流 $\langle\frac{1}{2},-\frac{1}{2},\frac{1}{4}\rangle$ 与 $\eta^3 \equiv 0$、$p=5$ 模方与六阶迹表、赫维茨十二核模方 $4$、FRACTRAN 停机幂等稳定及无选择公理单纯二上链正合；[@thm-ch39-convex-klein64-seven-ring-synthesis-anchors] 的十七条通用冻结声明锁定四元数同构、格拉姆非负与三锚满秩充要判据、$p=5$ 五壳赫克正裕度、经典 RH 与狄利克雷 GRH、阿拉克洛夫 `HeightLe.nonneg`、双侧旋子核与双覆叠换叶、二阶凯莱—哈密顿律、史瓦西喉道反演等距、圆周互补、$5d^8$ 有理四极及 Dottie 迭代全局收敛；

2. **第二层——经典微分几何与拓扑文献边界（`文献结果`，未在本书形式化）**：$\mathbb{R}^3$ 中紧致严格正高斯曲率 $C^2$ 闭曲面的卵形面嵌入与刚性定理由 J. Hadamard（*J. Math. Pures Appl.* (5) **3**, 331–387, 1897）、H. Liebmann（*Nachr. Ges. Wiss. Göttingen*, 44–55, 1899；*Math. Ann.* **53**, 81–112, 1900；*Math. Ann.* **54**, 505–517, 1901）与 S. Cohn-Vossen（1927）确立，高维紧致浸入全曲率凸性判据见 S.-S. Chern & R. K. Lashof（*Amer. J. Math.* **79**, 306–318, 1957）与 R. Sacksteder（1960）；完备常负曲率光滑曲面不可等距浸入 $\mathbb{R}^3$ 见 D. Hilbert（1901）；曲面曲率—角盈积分见 C. F. Gauss（1827）与 O. Bonnet（1848）；单连通 $\mathbb{R}^3 / S^3$ 中闭不可定向超曲面不可嵌入禁律见 C. Jordan（1887）、L. E. J. Brouwer（1911）、J. W. Alexander（1924）与 H. Samelson（1969）；$S^3$ 内浸入极小克莱因瓶 $\tau_{2,1}$ 见 H. B. Lawson（*Ann. of Math.* **92**, 335–374, 1970）；

3. **第三层——精确代数推导与有限算术复核（`手工推导` / `NUM`）**：一维弦弧外鼓拉格朗日恒等式、二维三体伪格拉姆马鞍反例（$-\frac{25}{27} < 0$ 与 $-\frac{1}{4} < 0$）、$L = 0\dots 4$ 顶点模方素数前缀 `{2..13}` 对比 $L = 4$ 的 `{31, 37, 47}` 断层核查，以及 [@ex-ch39-convex-klein64-two-generation-audit] 两代 `64 → 64 → 64` 穿喉翻面的行列式分布、`[1/1764, 1/98]` 十五类凸曲率与 $192$ 顶点模 $2$ 互素证明皆可逐字手算复现；

4. **第四层——统一模型综合与三大未闭合开放前沿（`MODEL` / `OPEN`）**：Base-64 外凸克莱因重整引擎 $\mathfrak{K}_{64}$（[@def-ch39-base64-convex-klein-renormalization-engine]）及七环同轴总串联属本书 **`MODEL`** 理论建构，而以下三道定量物理与高阶谱前沿严格保持红色 **`OPEN`**：
   - **连续统四维引力动力学（[@prob-ch34-gravity-dynamics-and-coupling]）**：从离散有理比较复形严格导出连续统 $3+1$ 维自旋-$2$ 爱因斯坦场方程与牛顿引力常数 $G_N$；
   - **四力重整化阈值与三代标准模型参数（[@prob-ch39-af-gut-threshold-and-proton-stability]）**：极小圆弧场大统一（AF-GUT）重整化阈值闭合、质子寿命标定与三代连续耦合常数零拟合导出；
   - **高阶自守与全支集量子混沌谱前沿（[@prob-ch31-hilbert-polya-and-full-gue-duality]）**：显式希尔伯特—波利亚自伴算子、无限制全支集 GUE 数方差、零点单重性及一般数域 `ERH`／高阶自守 `Grand RH`。
:::

---

**正性令每一段极小圆弧向外鼓起，外凸令每一块细分面片满秩可逆，而满秩可逆配莫比乌斯穿喉翻面，则令每一次 $64$ 格封顶都化作下一轮 $64$ 格新生的起点——层层外包的无限俄罗斯套娃至此烟消云散，宇宙之外再无任何包裹它的更大容器球壳！**

回望全书征途：但凡把弯曲的三元圆弧强行拍扁成有限平直多面体，或试图用固定容量的静态目录一劳永逸装尽世界，多面体与真圆弧之间便永远留有抹不平的弦弧正矢余项，给人造成“一球之外更有一球”的无穷外包幻象；唯有认清每一小块外凸圆弧面本身已携满秩重整护照、穿过克莱因喉道便首尾合一，观察者才恍然彻悟——自己从来不曾被囚禁在任何球壳之内，也无需向球外寻觅支点。

在下方压轴三维综合沙盘 `OMEGA//CONVEX-64` 中，亲手拨动曲率相态、黎曼—赫克凸性护盾、欧氏玻璃瓶对比射影单侧正曲率、两代 `64 → 64 → 64` 穿喉翻面钻探与七环同轴引擎五张实验卡，见证青色阳叶 `+1` 外凸网格与紫色阴叶 `-1` 穿喉网格如何在 `Output(L=3) ≡ Input(L'=0)` 中首尾咬合。紧接着在第三十九章封顶终节 **[§39.10 广义相对论与量子力学在基础量子原胞 Q_Ω 上的几何大一统](ch39-s40-gr-qm-geometric-unification-and-purity-curvature-identity.md)** 中，我们将把这座外凸克莱因原胞化作熔合广义相对论与量子力学的同源熔炉，随后步入全书 **[终章 在所有的球之外](coda.md)**！

::: {.viz src="positivity-convex-klein64-synthesis-sandbox" height="620"}
完整实验室（`OMEGA//CONVEX-64`）：严格遵循五色语义契约——青色绘制 `+1` 阳叶严格外凸 $64$ 面片网格、$\det\mathbf{G}_3 > 0$ 外鼓穹顶与球面弧、$\mathcal{B}_\Omega$ 凸纺锤与 $\operatorname{Re}\rho = 1/2$ 子午线及非平凡赫克正壳、克莱因瓶 $K > 0$ 外凸腹与 $\mathbb{RP}^2$ 上叶、七环微缩凸件以及激活参数／视角／语言芯片；紫色绘制 `-1` 阴叶莫比乌斯翻面外凸 $64$ 面片网格、克莱因穿喉通道 $\mathbf{U} = [\mathbf{b},\mathbf{a},\mathbf{c}]$、$\mathbb{RP}^2$ 下叶与对跖粘合环、第五环太极带及第六环展度弧；品红色标示反事实 $\det\mathbf{G}_3 < 0$ 双曲马鞍凹面、$j = 0$ 常值极点越界针与 $\delta > 0$ 零点凹坑、欧氏玻璃瓶颈 $K < 0$ 马鞍凹区与自交曲线；中性墨色绘制 $\det\mathbf{G}_3 = 0$ 共面标架与沉弦虚线、特征值辐条、行者轨迹、条带零轴及七环轮架；琥珀色严格用于当前实验卡、激活透镜、时间轴读数、当前站／目标补片／当前环高亮及舞台交互手柄 `#stageHandle`；红色严格限于依据栏 `#basis` 与抽屉中三枚未决 `OPEN` 边界徽章（`prob-ch34-gravity-dynamics-and-coupling`、`prob-ch39-af-gut-threshold-and-proton-stability`、`prob-ch31-hilbert-polya-and-full-gue-duality`）——依次巡览外凸穹顶对比马鞍凹陷、黎曼—赫克算术凸性护盾、李普曼欧氏马鞍禁律对比射影正曲率、两代 `64 → 64 → 64` 穿喉翻面钻探（核验 `targetLeaf0` $\det\mathbf{G}_3 = 2/1911$、`gen1_64[0]` $\det\mathbf{G}_3 = 128/493,433,985$ 与 `gcd ≡ 1`）及全书七环总串联五张实验卡，十条蓝色 `LEAN ✓ · 无公理` 与十七条绿色 `LEAN ✓` 冻结声明、`ARGUED` 文献、`NUM` 精确有理账本、`MODEL` 克莱因重整综合与红色 `OPEN` 前沿在依据栏及理论抽屉中逐层分列。
:::
