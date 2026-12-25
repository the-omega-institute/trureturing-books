# 30.5 极小圆弧体有理路径积分、空间体积—时间流速反比律、球面月牙相位与观察者选择切割 {#sec-ch30-minimal-arc-rational-path-integral-and-volume-clock-duality}

> *“极小圆弧体上的时空等价性本质上就是路径积分，所有路线时间是等效的。所以才会有时空中不同区域的时间流速不同，因为不同路径时间流速不同. 那么实际上在这个极小圆弧体上就有完整的时间空间对应关系, 路径长、体积大(空间大)时间流动速度就低, 反之亦然, 而且还有相位, 我们之前完整的分析过他们的对应关系, 现在看起来就是因为不同的路径(空间)产生了不同的时间流速, 不同的时间流速产生了不同的空间. 空间、时间, 还有一个是观察者, 观察者在选择, 不同的路径是需要被选择出来的, 时间与空间是被观察者切割出来的”*

在[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)中，我们看见射影时间圆 $\mathbb{QP}^1$ 上的优劣双弧与 `0 ⇉ 1/2 ⇉ 1` 共轭双弧回路如何绕横向盲面雕刻出无折角的**原初极小圆弧时空体 $\mathcal{B}_\Omega$**，并将带 $90^\circ$ 赤道折角棱的光锥因果小菱形 $\diamondsuit$ 还原为两步平直切线外切包络。一旦步入 $\mathcal{B}_\Omega$ 肚腹内部，物理学最深层的四道追问便迎面合流：**既然从过去极点 `0` 到未来极点 `1` 的全体可行路径在全局跃迁跨度上完全等效，为何时空不同区域的固有时钟会有快慢分异？为何路径越长、空间体积越大，时间流速就越低，反之亦然？同体积路径的横向相位从何而来？而在观察者介入之前，究竟谁在选路、谁在切割时间与空间？**

顺着[§38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md)的记忆窗正交舒尔分解、[§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md)的恒定信息处理率有理凯莱引力与[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)的太极 S 弧同位相似及 $\Omega$-FRACTRAN 整除门，这四道追问在同一枚极小圆弧体 $\mathcal{B}_\Omega$ 内闭合为一条零超越数的算术—几何闭环。

为严守四层认识论契约，本节在所钉 `trureturing@dev` 提交 `97ee7a9e55ad` 下提前划清证据边界：将 $\mathcal{B}_\Omega$ 内的跨度等价诠释为无超越数有理路径积分、空间体积—时间流速双向互生与“空间—观察者—时间”选择切割闭环标定为 **`MODEL`（模型诠释）**（[@def-ch30-omega-rational-path-volume-observer-triad]）；八条传递公理闭包严格为空集（`axioms = []`，佩蓝色 **`LEAN ✓ · 无公理`** 徽章）的纯 `OmegaMath` 定理归入 [@thm-ch30-path-integral-omega-axiom-free-anchors]，十五条覆盖三元流群、凯莱圆与二阶射流、格拉姆非负与有理舒尔配方法、有限干涉模方、正交补投影、幂等记录捏合及各向同性史瓦西喉道与视界红移的通用冻结定理归入 [@thm-ch30-path-volume-schwarzschild-observer-anchors]（绿色 **`LEAN ✓`**）；有理路径束求值、`Jet2` 驻相变分、普吕克—格拉姆三维体积、纺锤圆弧长、史瓦西过剩体积比与球面月牙行列式标为 **`手工推导` / `NUM`**；费曼路径积分、巴格曼—贝里—阿哈罗诺夫—玻姆几何相位、惠勒延迟选择实验、各向同性史瓦西喉道几何与威尔特希尔（Wiltshire）非均匀“时间景观宇宙学”（*Timescape Cosmology*）反作用假说单列于 [@rem-ch30-path-volume-observer-literature]（**`文献结果` / `OPEN`**），而连续统四维自旋-$2$ 引力涌现、视界幺正性、单次结果实现与正交切面宇宙学反作用严格保持 **`OPEN`**（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]、[@prob-ch34-single-outcome-realization]、[@prob-ch39-orthogonal-slice-cosmology-and-dark-sector]）。

---

## 30.5.1 全局跃迁跨度恒一与局域固有时流速分异：从三元流群边界吸收到拉格朗日减号 L = K − V {#sec-ch30-5-1}

我们先将所钉 `trureturing@dev` 提交 `97ee7a9e55ad` 下支撑有限链跨度伸缩、二阶有理射流、正交三元组余量与确定性门选路的八条零公理定理（官方测量 `axioms = []` 且 `strict_omega.axioms = []`，佩蓝色 **`LEAN ✓ · 无公理`** 徽章）集中定格：

::: {.theorem #thm-ch30-path-integral-omega-axiom-free-anchors title="零公理有限顶点链伸缩与闭环归零、单纯二上链正合、中点二阶有理射流与三阶幂零、正交三射线余量及 FRACTRAN 确定性步进定理组" lean="D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic"}
在 `OmegaMath` 零公理单纯上边缘复形、二阶有理射流、巴格曼—格拉姆几何与有理自动机模块中，以下四组八项无公理命题严格成立：

1. **有限有向顶点链伸缩、闭环归零与无选择公理单纯二上链正合**（[`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：对任意顶点类型 $V$、满足群律 `laws : G.Laws` 的加法交换群 `G : AddCommGroup A` 与零上链 $f : C^0(V, A)$，任意从 `first` 至 `last` 的有限顶点链 `chain : VertexChain V first last` 恒有 `chain.sum G (d0 G f) = d0 G f first last`，任意基点 $\mathrm{base} \in V$ 上的闭合回路 `chain : VertexChain V base base` 恒有 `chain.sum G (d0 G f) = G.zero`；且显式给定基点 $\mathrm{base} \in V$ 时，对任意二上链 $F : C^2(V, A)$ 恒有 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = 0) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$；

2. **自对偶中点二阶有理保真射流与形式步元立方归零**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `Omega.Jet2.Equivalent` 下，点 $x_0 = 1$ 处的二阶保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且一阶步元 $\mathrm{var} = \langle 0, 1, 0\rangle$ 满足 $(\mathrm{var}\cdot\mathrm{var})\cdot\mathrm{var} \approx 0$；

3. **正交三元组四分之一格拉姆余量**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：在 `Omega.IntRatio.Equivalent` 下，基准整四元数 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$；

4. **FRACTRAN 步进充要等价与单拍确定性**（[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)）：对任意程序 `prog : Fractran.Program` 与自然数 $n, m, m_1, m_2$，恒有 $(\operatorname{step}(\mathrm{prog}, n) = \operatorname{some}\, m) \iff \operatorname{Step}(\mathrm{prog}, n, m)$，且若 $\operatorname{Step}(\mathrm{prog}, n, m_1)$ 与 $\operatorname{Step}(\mathrm{prog}, n, m_2)$ 同时成立，则必有 $m_1 = m_2$。
:::

::: proof
第 1 款对有限有向顶点链作结构归纳消去全部内部中继顶点，令首尾同取 $\mathrm{base}$ 得闭环和为零，并以显式顶点锥同伦 $e(x, y) := F(\mathrm{base}, x, y)$ 配合恒等式 $d_1 H_2 + H_3 d_2 = \mathrm{id}$ 无选择公理地导出充要正合。第 2、3 款在 `Jet2` 与 `IntRatio` 整数交叉相乘等价关系下直接完成有限算术归约。第 4 款对有限分数表归纳核验首个零余数整除分支的存在性与唯一性。完整证明由 Lean 内核检查。
:::

解开题记前半段的关键，在于严格区分极小圆弧体 $\mathcal{B}_\Omega$ 上**两个截然不同的时间层级**（`MODEL` + `LEAN ✓` + `NUM`）：

1. **全局因果跃迁跨度等价（`[0 ↦ 1]`，“所有路线时间是等效的”）**：在 $\mathcal{B}_\Omega$ 内部，任意连接过去锚点 `0` 与未来落点 `1` 的有限顶点链 $\gamma = (\mathbf{q}_0, \dots, \mathbf{q}_m)$ 经 [`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0) 逐跳伸缩后恒等于边界总跨度 $d_0 f(\mathbf{q}_0, \mathbf{q}_m)$，共轭闭合回路经 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop) 精确归零，无原点三元流群的中继站点经 [`triad_right_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption) 与 [`triad_left_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption) 成对抵消，且与[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)零 $\pi$ 太极 S 弧同位相似守恒 $\frac{1}{2} + \frac{1}{2} \equiv 1$ 完全同构——所有路线消耗**完全相同的归一化全局主因果跨度** $\Delta u \equiv \Delta T \equiv 1$（恒定总处理率 $\mathcal{R}_\Omega \equiv 1$）。

2. **区域与路径固有时流速分异（$\dot{\tau} = d\tau / dT$）及拉格朗日减号 $L = K - V$ 的脱魅**：在观察者恒定单位带宽总账 $\kappa_{\mathrm{self}} + \kappa_{\mathrm{kin}} + \kappa_{\mathrm{mass}} \equiv 1$（[§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md)）约束下，凡穿过局域高质量密度区（$\kappa_{\mathrm{mass}} > 0$，引力势更深 $\Phi < 0$）或拐入大幅横向空间绕行（$\kappa_{\mathrm{kin}} > 0$，速率 $v > 0$）的路径，都会从自维持时钟份额 $\kappa_{\mathrm{self}}$ 中分流算力、压低局域固有时流速 $\dot{\tau}$，从而在弱场展开下给出固有时账本：

   $$
   \tau[\gamma] \;\approx\; \int_0^T \left(1 + \frac{\Phi(\mathbf{x})}{c^2} - \frac{v^2}{2c^2}\right) dT \quad\Longrightarrow\quad S_{\mathrm{cl}}[\gamma] = -m_0 c^2 \tau[\gamma] = -m_0 c^2 T + \int_0^T \left(\frac{1}{2}m_0 v^2 - m_0 \Phi\right) dT,
   $$

   这便一举揭开了经典力学困扰学人两百余年的拉格朗日减号 $L = K - V$ 之谜：最小化经典作用量 $S_{\mathrm{cl}}[\gamma]$ 绝非人为拼凑动能减势能，而是粒子在全局跨度恒一的 `[0 ↦ 1]` 跃迁中**寻觅累计固有时 $\tau[\gamma]$ 最充沛（内部时钟跳动最多）的路径**！

3. **二次圆弧族手算基准（`手工推导` / `NUM`）**：在 $u \in [0, 1]$ 上考察端点归零的二次抛物弧族 $z_h(u) = 4hu(1 - u)$，取基态引力负载 $\mu_0 = \frac{1}{5}$ 与线性高度梯度 $\gamma_g = \frac{6}{5}$。由精确有理积分 $\int_0^1 z_h(u)\,du = \frac{2}{3}h$ 与横向动能代价 $-\frac{1}{2}\int_0^1 \dot{z}_h(u)^2\,du = -\frac{8}{3}h^2$，整族路径的累计固有时化为纯有理二次多项式：

   $$
   \tau(h) \;=\; (1 - \mu_0) + \gamma_g\int_0^1 z_h(u)\,du - \frac{1}{2}\int_0^1 \dot{z}_h(u)^2\,du \;=\; \frac{4}{5} + \frac{4}{5}h - \frac{8}{3}h^2,
   $$

   其 `Jet2` 一阶射流驻点方程 $J_1(\tau) = \frac{4}{5} - \frac{16}{3}h = 0$（配负二阶曲率 $J_2(\tau) = -\frac{8}{3} < 0$）唯一锁定向上拱起的引力自由落体抛物线 $h^* = +\frac{3}{20} = +0.15$，夺得最大累计固有时 $\tau(\frac{3}{20}) = \frac{43}{50} = 0.860000$，严格高于向下沉入高密度区的 $h = -\frac{3}{10} \mapsto \frac{8}{25} = 0.320000$、水平直弦 $h = 0 \mapsto \frac{4}{5} = 0.800000$ 与过度横向绕行的 $h = +\frac{9}{20} \mapsto \frac{31}{50} = 0.620000$。

::: {.viz src="minimal-arc-path-integral-volume-clock-sandbox" preset="global-span-regional-clock-path-bundle" height="540"}
**全局跃迁跨度 `[0 ↦ 1]` 恒一与二次弧族区域固有时流速分异实验卡（`global-span-regional-clock-path-bundle`）。** 紫色三维极小圆弧时空体 $\mathcal{B}_\Omega$ 内，多条连接 `0` 与 `1` 的路径共享相同的墨色全局主跨度 $\Delta u = 1$，但因空间高度与横向弧长不同而携带各异的局域时钟滴答密度；拖动琥珀色舞台手柄并在导览栏与传输栏核验读数，可见青色驻相抛物弧 $h^* = +3/20$ 达到最大累计固有时 $\tau = 43/50 = 0.860000$，显著压倒品红色高代价绕行弧（蓝色 `LEAN ✓ · 无公理` 锚定 [`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0) 与 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)）。
:::

---

## 30.5.2 无超越数有理路径积分与二阶射流驻相选路：凯莱单位圆旋子束与测地成核 {#sec-ch30-5-2}

接下来将所钉 `trureturing@dev` 提交 `93394d06a301` 下支撑有理凯莱旋子求和、二阶射流链式法则、四维外积与舒尔配方法、史瓦西各向同性喉道等距反演及观察者投影捏合的十五条通用冻结定理（佩绿色 **`LEAN ✓`** 徽章）汇总如下：

::: {.theorem #thm-ch30-path-volume-schwarzschild-observer-anchors title="三元流群边界吸收与平移保真、凯莱单位圆与二阶射流链式法则、格拉姆非负与有理舒尔配方法、有限干涉模方、正交补投影与幂等捏合及各向同性史瓦西喉道与视界红移定理组" lean="D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet D5/S3/Quantum/AURICOmega/OmegaJetCalculus.chain_rule D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_complete D5/S0/Asymptotics/Interference/FiniteAutocorrelation.finite_autocorrelation_normSq D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_factor D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_horizon_limit"}
在冻结库的三元流群、有理圆与二阶射流、二次型与有限干涉、观察者算子及洛伦兹几何模块中，以下五组十五项定理严格成立：

1. **三元流群左右吸收与无源保真平移不变律**（[`triad_right_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption)、[`triad_left_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption)、[`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant)）：对任意非零整四元数 $x, z$，射线等价下恒有 $\operatorname{triad}(x, z, z) \sim x$ 与 $\operatorname{triad}(x, x, z) \sim z$；且对任意整四元数 $a, b$ 与非零 $u, v$，在 `IntRatio.Equivalent` 下恒有 $\kappa(\operatorname{triad}(a, u, v), \operatorname{triad}(b, u, v)) \approx \kappa(a, b)$；

2. **有理凯莱单位圆、保真—展度互补与二阶射流及链式法则**（[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`kappa_jet`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet)、[`chain_rule`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.chain_rule)）：对一切非零整数对 $(p, q)$，在 `IntRatio.Equivalent` 下恒有 $\operatorname{cayleyX}(p,q)^2 + \operatorname{cayleyY}(p,q)^2 \approx 1$ 与 $\kappa(p,q) + \operatorname{spread}(p,q) \approx 1$；对任意 `x : IntRatio`（记 $D(x) = 1 + x^2$），在 `Jet2.Equivalent` 下恒有 $\operatorname{kappaJetAt}(x) \approx \langle \kappa(x), -2x/D(x)^2, (3x^2 - 1)/D(x)^3\rangle$；且当 `g.j1, g.j2` 与 `f` 有限且 $f.\mathrm{j0} \approx 0$ 时，$(\operatorname{compose}(g, f)).\mathrm{first} \approx g.\mathrm{first}\cdot f.\mathrm{first}$ 且 $(\operatorname{compose}(g, f)).\mathrm{second} \approx g.\mathrm{second}\cdot (f.\mathrm{first})^2 + g.\mathrm{first}\cdot f.\mathrm{second}$；

3. **三射线格拉姆非负、有理舒尔配方法与有限干涉自相关模方恒等式**（[`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)、[`rational_schur_complete`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_complete)、[`finite_autocorrelation_normSq`](lean:D5/S0/Asymptotics/Interference/FiniteAutocorrelation.finite_autocorrelation_normSq)）：对任意非零 `a, b, c : Quad4` 恒有 $0 \le \operatorname{detGram3}(a, b, c)$；对任意 `a, b, c, x, y : FiniteRatio` 且 $c.\mathrm{num} \neq 0$，恒有 $\operatorname{scalarForm}(a,b,c,x,y) \approx \operatorname{schurValue}(a,b,c,x) + \operatorname{schurSquare}(b,c,x,y)$；对任意有限幅向量 $f : \operatorname{Fin} N \to \mathbb{C}$ 与相位因子 $z \in \mathbb{C}$，恒有 $\operatorname{normSq}(\operatorname{finiteSignal}(f, z)) = \operatorname{finiteAutocorrelation}(f, z)$；

4. **闭子空间正交补投影六恒等式与有限记录捏合幂等律**（[`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）：完备内积空间 $E$ 的任意闭子空间 $M$ 满足 $P_{M^\perp} = I - P_M$、$P_M^2 = P_M$、$P_{M^\perp}^2 = P_{M^\perp}$、$P_M P_{M^\perp} = P_{M^\perp} P_M = 0$ 与 $P_M + P_{M^\perp} = I$；对任意满足 `IsRecordMeasurement P` 的有限正交完备投影族 $P : \kappa \to \operatorname{Matrix}(n, n, \mathbb{C})$，丢弃读数的去相干通道满足 $\operatorname{unreadState}(P) \circ \operatorname{unreadState}(P) = \operatorname{unreadState}(P)$；

5. **各向同性史瓦西喉道反演等距与视界引力红移归零极限**（[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)、[`schwarzschild_redshift_factor`](lean:D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_factor)、[`schwarzschild_redshift_horizon_limit`](lean:D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_horizon_limit)）：对任意 $M > 0$ 与各向同性半径 $r > 0$，记共形因子 $\psi_M(r) = 1 + \frac{M}{2r}$、面积半径 $R_{\mathrm{areal}}(M, r) = r\,\psi_M(r)^2$ 与喉道反演 $I_M(r) = \frac{M^2}{4r}$，恒有 $R_{\mathrm{areal}}(M, I_M(r)) = R_{\mathrm{areal}}(M, r)$、$\psi_M(I_M(r))^4 (I_M'(r))^2 = \psi_M(r)^4$、$I_M(I_M(r)) = r$、$(I_M(r) < \frac{M}{2} \iff \frac{M}{2} < r)$、$(r < \frac{M}{2} \iff \frac{M}{2} < I_M(r))$、$2M \le R_{\mathrm{areal}}(M, r)$ 且 $(R_{\mathrm{areal}}(M, r) = 2M \iff r = \frac{M}{2})$；在面积半径坐标中，当 $2M < r_1 < r_2$ 时静态红移比满足 $0 < \operatorname{redshiftRatio}(M, r_1, r_2) < 1$，且对任意固定 $r_2$ 有 $\lim_{r \to (2M)^+} \operatorname{redshiftRatio}(M, r, r_2) = 0$。
:::

::: proof
第 1、2 款及第 3 款前两项在 `OmegaMath` 整四元数、`IntRatio`、`FiniteRatio` 与 `Jet2` 上经纯多项式恒等变形与交叉相乘核验；`finite_autocorrelation_normSq` 展开有限双求和共轭内积即得。第 4 款由正交直和分解与正交完备投影和 $\sum_k P_k \rho P_k$ 的逐块消去直接证出。第 5 款代入 $I_M(r) = \frac{M^2}{4r}$ 的导数 $-\frac{M^2}{4r^2}$、平方差配方法 $(\sqrt{r} - \frac{M}{2\sqrt{r}})^2 \ge 0$ 与右极限连续性完成核验。完整证明由 Lean 内核检查。
:::

连续统洛伦兹费曼路径积分 $\int \mathcal{D}x\,e^{iS[x]/\hbar}$ 在实时间路径空间上并无有界全变差可数可加复测度（卡梅伦禁行定理，1960）。而在 $\mathbf{Math}_\Omega$ 中，有限自指分辨率 $\varepsilon_{\mathrm{self}} \in \mathbb{Q}_{>0}$ 将可行路径自然裁剪为有限可分辨路径束，并用有理凯莱单位圆旋子彻底消除了超越数 $e, \pi$ 与病态无穷维测度 $\mathcal{D}x$：

::: {.definition #def-ch30-omega-rational-path-volume-observer-triad title="极小圆弧体有理路径积分核、体积—时钟圆弧守恒律与观察者选路切割三元组（MODEL）"}
在原初极小圆弧时空体 $\mathcal{B}_\Omega$ 上，**有理路径—体积—观察者三元组** $\mathfrak{P}_\Omega$（标为 **`MODEL`**）由以下三条结构规则组成：

1. **有限有理凯莱旋子路径束与有理玻恩跃迁保真度**：对 `0` 与 `1` 之间有限可分辨路径束 $\{\gamma_1, \dots, \gamma_P\}$ 及有理作用量分辨步元 $\varepsilon_0 \in \mathbb{Q}_{>0}$，每条路径以相对固有时钟差斜率 $t_k := \frac{\tau[\gamma_k] - \tau[\gamma_0]}{\varepsilon_0} \in \mathbb{Q}$ 映射为精确落在单位圆上的纯有理凯莱旋子，并以归一化合成模平方定义跃迁保真度（锚定于 [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit) 与 [`finite_autocorrelation_normSq`](lean:D5/S0/Asymptotics/Interference/FiniteAutocorrelation.finite_autocorrelation_normSq)）：

   $$
   \boldsymbol{\psi}(t_k) \;:=\; \left(\frac{1 - t_k^2}{1 + t_k^2},\; \frac{2t_k}{1 + t_k^2}\right) \in \mathbb{Q}^2, \qquad \mathcal{K}_\Omega(0 \to 1) \;:=\; \frac{1}{P^2}\left\lVert \sum_{k=1}^P \boldsymbol{\psi}(t_k)\right\rVert^2 \;\in\; \mathbb{Q} \cap [0, 1];
   $$

2. **无极限二阶射流驻相测地成核与体积—时钟圆弧互生律**：经典测地核 $h^*$ 由 `Jet2` 代数驻相条件 $J_1(\tau)(h^*) \equiv 0$ 且 $J_2(\tau)(h^*) < 0$ 无极限锁定，而横向空间半径或体积与局域时钟流速 $\dot{\tau}$ 满足双向有理单位圆反比互生守恒；

3. **“空间—观察者—时间”选路与正交记忆切割闭环**：当下赤道腰部 $u = \frac{1}{2}$ 处，观察者凭确定性整除门与幂等记录捏合执行**路径选择**，并凭记忆窗 $\mathcal{W}_M$ 正交投影将无标签三元态切割为内部**时间**、横向**空间**与盲面**相位**。
:::

我们用一组零超越数的**三射线凯莱驻相成核基准**直接手算核验（`手工推导` / `NUM`）：取固有时多项式 $\tau(h) = \frac{1}{2} + \frac{1}{2}h - h^2$、探针半宽 $\delta = \frac{1}{8}$ 与分辨步元 $\varepsilon_0 = \frac{1}{32}$，对中心 $h_0$ 处的三射线束 $\{h_0 - \delta, h_0, h_0 + \delta\}$ 计算相对钟差斜率 $(t_-, t_0, t_+) = \bigl(-(2 - 8h_0) - \frac{1}{2},\, 0,\, (2 - 8h_0) - \frac{1}{2}\bigr)$。在唯一驻相测地中心 $h^* = \frac{1}{4}$ 处，$\tau$ 的二阶射流为 $\langle \frac{9}{16},\, 0,\, -1\rangle$，一阶斜率精确归零，仅剩微弱的二阶矢高对称偏移 $(-\frac{1}{2}, 0, -\frac{1}{2})$，三枚凯莱旋子同向相长凝聚；而一旦偏离测地中心，一阶线性斜率立刻驱使两侧旋子剧烈反相抵消：

$$
\mathcal{K}_\Omega\!\left(\frac{1}{4}\right) \;=\; \frac{(11/5)^2 + (-8/5)^2}{9} \;=\; \frac{185}{225} \;=\; \mathbf{\frac{37}{45}} \;\approx\; 0.822222 \;\;\gg\;\; \mathcal{K}_\Omega(0) \;=\; \mathbf{\frac{25}{3393}} \;\approx\; 0.007368.
$$

| 路径束中心 $h_0$ | 相对钟差斜率 $(t_-, t_0, t_+)$ | 三枚有理凯莱旋子 $(\boldsymbol{\psi}_-, \boldsymbol{\psi}_0, \boldsymbol{\psi}_+)$ | 合成向量 $\sum \boldsymbol{\psi}_k$ 与精确有理保真度 $\mathcal{K}_\Omega(h_0)$ |
| --- | --- | --- | --- |
| $h_0 = 0$（偏离驻点） | $(-\frac{5}{2},\, 0,\, \frac{3}{2})$ | $(-\frac{21}{29},-\frac{20}{29}),\, (1,0),\, (-\frac{5}{13},\frac{12}{13})$ | $(-\frac{41}{377},\, \frac{88}{377}) \implies \mathbf{\frac{25}{3393}} \approx 0.007368$ |
| $h_0 = \frac{1}{8}$（左侧半偏） | $(-\frac{3}{2},\, 0,\, \frac{1}{2})$ | $(-\frac{5}{13},-\frac{12}{13}),\, (1,0),\, (\frac{3}{5},\frac{4}{5})$ | $(\frac{79}{65},\, -\frac{8}{65}) \implies \frac{97}{585} \approx 0.165812$ |
| **$h^* = \frac{1}{4}$（测地驻点）** | **$(-\frac{1}{2},\, 0,\, -\frac{1}{2})$** | **$(\frac{3}{5},-\frac{4}{5}),\, (1,0),\, (\frac{3}{5},-\frac{4}{5})$** | **$(\frac{11}{5},\, -\frac{8}{5}) \implies \frac{185}{225} = \mathbf{\frac{37}{45}} \approx 0.822222$** |
| $h_0 = \frac{3}{8}$（右侧半偏） | $(\frac{1}{2},\, 0,\, -\frac{3}{2})$ | $(\frac{3}{5},\frac{4}{5}),\, (1,0),\, (-\frac{5}{13},-\frac{12}{13})$ | $(\frac{79}{65},\, -\frac{8}{65}) \implies \frac{97}{585} \approx 0.165812$ |
| $h_0 = \frac{1}{2}$（对称偏离） | $(\frac{3}{2},\, 0,\, -\frac{5}{2})$ | $(-\frac{5}{13},\frac{12}{13}),\, (1,0),\, (-\frac{21}{29},-\frac{20}{29})$ | $(-\frac{41}{377},\, \frac{88}{377}) \implies \mathbf{\frac{25}{3393}} \approx 0.007368$ |
| $h_0 = \frac{3}{4}$（大幅偏离） | $(\frac{7}{2},\, 0,\, -\frac{9}{2})$ | $(-\frac{45}{53},\frac{28}{53}),\, (1,0),\, (-\frac{77}{85},-\frac{36}{85})$ | $(-\frac{3401}{4505},\, \frac{472}{4505}) \implies \frac{11{,}789{,}585}{182{,}655{,}225} = \mathbf{\frac{2617}{40545}} \approx 0.064546$ |

无需半个超越函数，纯有理凯莱旋子束便在驻相测地核 $h^* = \frac{1}{4}$ 处产生逾 $111$ 倍于 $h_0 = 0$（且远高于 $h_0 = \frac{3}{4}$ 处不足 $\frac{1}{10}$ 的 $\frac{2617}{40545}$）的相长干涉洪峰！

::: {.viz src="minimal-arc-path-integral-volume-clock-sandbox" preset="cayley-rotor-jet2-stationary-geodesic" height="540"}
**无超越数有理凯莱旋子束与 `Jet2` 二阶射流驻相测地成核实验卡（`cayley-rotor-jet2-stationary-geodesic`）。** 舞台同步呈现极小圆弧体内的三射线探针束与有理凯莱单位圆旋子相量合成：当琥珀色中心手柄停驻在测地驻点 $h^* = 1/4$ 时，青色旋子束紧锁同向并凝结出相长保真峰 $\mathcal{K}_\Omega = 37/45 \approx 0.822222$；拖离驻点至 $h_0 = 0$ 或 $3/4$ 时，品红色离轴旋子迅速张开反相角并相消至 $25/3393$ 与 $2617/40545$（绿色 `LEAN ✓` 锚定 [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit) 与 [`kappa_jet`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet)）。
:::

---

## 30.5.3 空间体积与时间流速的双向互生守恒律：四维外积体积、纺锤圆弧开口与各向同性史瓦西过剩体积 {#sec-ch30-5-3}

现在正面证明题记的核心洞见——**“路径长、体积大（空间大）时间流动速度就低，反之亦然；不同的路径（空间）产生了不同的时间流速，不同的时间流速产生了不同的空间”**。在 $\mathcal{B}_\Omega$ 与洛伦兹引力几何中，这一双向互生关系在三重精确尺度上严丝合缝地锁定（`手工推导` / `NUM` + `LEAN ✓`）：

1. **四维外积与空间偏移普吕克（Plücker）三维体积恒等式**：在四元数坐标空间中，取时间基准射线 $\mathbf{v}_0 = (q, 0, 0, 0)$ 与三条正交空间射线 $\mathbf{v}_1 = (q, p, 0, 0)$、$\mathbf{v}_2 = (q, 0, p, 0)$、$\mathbf{v}_3 = (q, 0, 0, p)$（$q \neq 0$）。每条空间射线相对时间轴的时钟保真度为 $\kappa_{\mathrm{time}} = \frac{q^2}{q^2 + p^2}$（[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)），而四射线的归一化 $4 \times 4$ 外积行列式平方 $\det_4(\mathbf{v}_0,\dots,\mathbf{v}_3)^2 / \prod_{i=0}^3 \lVert\mathbf{v}_i\rVert^2$（约去 $q^2$ 后等价于三条正交空间偏移向量 $\mathbf{v}_i - \mathbf{v}_0$ 的 $3 \times 3$ 普吕克子式平方和除以 $\prod_{i=1}^3 \lVert\mathbf{v}_i\rVert^2$，并光滑延拓至 $q/p \to 0$ 视界极限）恒满足：

   $$
   \operatorname{Vol}_3^2(\mathbf{v}_0, \mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3) \;=\; \frac{(qp^3)^2}{q^2(q^2 + p^2)^3} \;=\; \left(\frac{p^2}{q^2 + p^2}\right)^3 \;\equiv\; (1 - \kappa_{\mathrm{time}})^3,
   $$

   逐档严苛兑现“时钟保真越高，空间体积越小；空间体积越鼓，时钟份额越低”：$(q, p) = (1, 0) \mapsto 0$（纯时间线零空间体积），$(3, 1) \mapsto \frac{1}{1000} = 0.001000$，毕达哥拉斯对 $(4, 3) \mapsto \frac{729}{15{,}625} = 0.046656$（配 $\kappa_{\mathrm{time}} = \frac{16}{25}$），自对偶腰部 $(1, 1) \mapsto \frac{1}{8} = 0.125000$，直至视界极限 $(0, 1) \mapsto 1$。

2. **凯莱纺锤圆弧开口 $\nu \in \mathbb{Q} \cap [0, 1]$ 与单位弦显式圆弧长比**：以最大开口 $\nu = 1$ 腔体作比值归一化消去外在几何因子 $\frac{4}{3}\pi$，横向赤道空间半径 $R_{\mathrm{space}}(\nu) = \frac{2\nu}{1 + \nu^2}$、归一化三维空间体积 $\widetilde{V}_{\mathrm{space}}(\nu) = \bigl(\frac{2\nu}{1 + \nu^2}\bigr)^3$ 与内部固有时流速 $\dot{\tau}(\nu) = \frac{1 - \nu^2}{1 + \nu^2}$ 由 [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit) 锁入精确双向单位圆守恒律：

   $$
   \dot{\tau}(\nu)^2 + R_{\mathrm{space}}(\nu)^2 \;=\; \dot{\tau}(\nu)^2 + \widetilde{V}_{\mathrm{space}}(\nu)^{2/3} \;\equiv\; 1,
   $$

   故在 $[0, 1]$ 上 $\widetilde{V}_{\mathrm{space}} = (1 - \dot{\tau}^2)^{3/2}$ 与 $\dot{\tau} = \sqrt{1 - \widetilde{V}_{\mathrm{space}}^{2/3}}$ 构成严格双射反比互定！同时在单位轴向弦 $u \in [0, 1]$ 上，穿过缩放赤道矢高 $s(\nu) = \frac{\sqrt{2} - 1}{2} R_{\mathrm{space}}(\nu)$ 的子午圆弧（在 $\nu = 0$ 处退化为长 $1$ 的平直轴弦，在 $\nu = 1$ 处精确还原为[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)中 $\mathcal{B}_\Omega$ 的边界母弧 $\Gamma_+$）具有显式弧弦长度比：

   $$
   \frac{L_{\mathrm{arc}}(\nu)}{L_{\mathrm{chord}}} \;=\; \frac{1 + 4s(\nu)^2}{2s(\nu)}\arctan\!\bigl(2s(\nu)\bigr) \qquad \bigl(2s(\nu) = (\sqrt{2} - 1)R_{\mathrm{space}}(\nu)\bigr),
   $$

   伴随开口 $\nu$ 增大，圆弧路径 $L_{\mathrm{arc}}$ 单调拉长、腔体三维体积 $\widetilde{V}_{\mathrm{space}}$ 单调膨胀，而内部时钟流速 $\dot{\tau}$ 同步单调放缓。

3. **引力场中的双向互生——各向同性史瓦西喉道与 64 倍过剩空间体积**：在几何单位制 $G = c = 1$ 下，引入有理引力负载参数 $\mu := \frac{M}{2R} = \frac{r_s}{4R} \in \mathbb{Q} \cap [0, 1]$（$M > 0, R > 0$，由 [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)、[`schwarzschild_redshift_factor`](lean:D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_factor) 与 [`schwarzschild_redshift_horizon_limit`](lean:D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_horizon_limit) 锚定）。静态观察者的固有时流速放缓为纯有理分式 $\dot{\tau}(\mu) = \frac{1 - \mu}{1 + \mu} \in \mathbb{Q}$，与此同时空间共形因子 $\psi(\mu) = 1 + \mu = \frac{2}{1 + \dot{\tau}(\mu)}$ 将径向与横向线元相对欧氏平直参考球体元 $dV_{\mathrm{Eucl}} = dX\,dY\,dZ$ 拉伸 $\psi(\mu)^2 = (1 + \mu)^2$ 倍，并使真实固有三维空间体积元 $dV_{\mathrm{prop}} = \psi(\mu)^6\,dV_{\mathrm{Eucl}}$ 剧烈鼓胀：

   $$
   \frac{dV_{\mathrm{prop}}}{dV_{\mathrm{Eucl}}} \;=\; (1 + \mu)^6 \;=\; \left(\frac{2}{1 + \dot{\tau}(\mu)}\right)^6,
   $$

   从而在弯曲引力场中字面兑现**“不同的时间流速反过来凝结出不同的过剩空间体积”**：越深入慢钟引力井，同一坐标球壳肚子里装下的固有三维空间越辽阔，直抵爱因斯坦—罗森喉道 $\mu = 1$（各向同性半径 $R = \frac{M}{2}$、最小面积半径 $2M$，反演 $R \mapsto \frac{M^2}{4R}$ 等距互换内外两叶渐近平直空间）处时钟冻结 $\dot{\tau} \to 0$ 而空间体积元精确暴涨 **$64$ 倍**！

::: {.example #ex-ch30-spindle-and-schwarzschild-volume-clock-audit title="定量核验：纺锤开口圆弧体积—时钟对偶表与各向同性史瓦西 64 倍过剩体积对账"}
我们先对凯莱纺锤开口 $\nu \in \{0, \frac{1}{3}, \frac{1}{2}, \frac{3}{4}, 1\}$ 逐档核验有理半径、归一化三维体积、时钟流速与精确六位小数弧弦比（`手工推导` / `NUM`）：

| 纺锤开口 $\nu$ | 横向半径 $R_{\mathrm{space}}(\nu)$ | 归一化体积 $\widetilde{V}_{\mathrm{space}}(\nu)$ | 固有时流速 $\dot{\tau}(\nu)$ | 弧弦长度比 $L_{\mathrm{arc}}(\nu)/L_{\mathrm{chord}}$ |
| --- | --- | --- | --- | --- |
| $\nu = 0$（平直轴弦） | $0 = 0.000000$ | $0 = 0.000000$ | $1 = 1.000000$ | $1 = 1.000000$ |
| $\nu = \frac{1}{3}$ | $\frac{3}{5} = 0.600000$ | $\frac{27}{125} = 0.216000$ | $\frac{4}{5} = 0.800000$ | $1.040682$ |
| $\nu = \frac{1}{2}$（`3-4-5` 档） | $\frac{4}{5} = 0.800000$ | $\frac{64}{125} = 0.512000$ | $\frac{3}{5} = 0.600000$ | $1.071668$ |
| $\nu = \frac{3}{4}$（`7-24-25` 档） | $\frac{24}{25} = 0.960000$ | $\frac{13{,}824}{15{,}625} = 0.884736$ | $\frac{7}{25} = 0.280000$ | $1.102289$ |
| $\nu = 1$（$\mathcal{B}_\Omega$ 外母弧 $\Gamma_+$） | $1 = 1.000000$ | $1 = 1.000000$ | $0 = 0.000000$ | $\frac{\pi}{2\sqrt{2}} \approx 1.110721$ |

再对各向同性史瓦西有理引力负载 $\mu = \frac{M}{2R} \in \{0, \frac{1}{5}, \frac{1}{3}, \frac{1}{2}, 1\}$ 逐档对账时钟流速减缓与固有三维空间体积过剩膨胀比：

| 引力负载 $\mu = \frac{M}{2R}$ | 静态时钟流速 $\dot{\tau}(\mu) = \frac{1-\mu}{1+\mu}$ | 线元拉伸因子 $\psi(\mu)^2 = (1+\mu)^2$ | 固有三维体积膨胀比 $\psi(\mu)^6 = (1+\mu)^6$ | 几何位置与喉道对偶物理读数 |
| --- | --- | --- | --- | --- |
| $\mu = 0$ | $1 = 1.000000$ | $1 = 1.000000$ | $1 = 1.000000$ | 渐近平直远场基准（零过剩体积） |
| $\mu = \frac{1}{5}$ | $\frac{2}{3} \approx 0.666667$ | $\frac{36}{25} = 1.440000$ | $\frac{46{,}656}{15{,}625} = 2.985984$ | 轻度慢钟区，空间体积元膨胀近 $3$ 倍 |
| $\mu = \frac{1}{3}$ | $\frac{1}{2} = 0.500000$ | $\frac{16}{9} \approx 1.777778$ | $\frac{4096}{729} \approx 5.618656$ | 半速时钟壳层，体积元膨胀逾 $5.6$ 倍 |
| $\mu = \frac{1}{2}$ | $\frac{1}{3} \approx 0.333333$ | $\frac{9}{4} = 2.250000$ | $\frac{729}{64} = 11.390625$ | 深度引力井，体积元膨胀逾 $11.39$ 倍 |
| $\mu = 1$（$R = \frac{M}{2}$） | $0 = 0.000000$ | $4 = 4.000000$ | $64 = 64.000000$ | 面积半径 $2M$ 视界喉道，内外两叶反演不动点 |
:::

两张对账表从有限有理几何与精确广义相对论两端共同印证：空间外延与时钟速率绝非彼此孤立的背景容器，而是同一圆弧预算的互补两翼。

::: {.viz src="minimal-arc-path-integral-volume-clock-sandbox" preset="plucker-volume-clock-spindle-reciprocity" height="540"}
**普吕克外积体积与凯莱纺锤圆弧开口体积—时钟反比守恒律实验卡（`plucker-volume-clock-spindle-reciprocity`）。** 左侧紫色纺锤腔 $\mathcal{B}_\Omega(\nu)$ 与青色腰环半径 $R$ 随开口 $\nu \in [0, 1]$ 连续鼓起（默认 $\nu = 1/2$ 处 $R = 4/5$、$\widetilde{V} = 64/125$、弧弦比 $\approx 1.071668$），右侧墨色单位圆象限 $\dot{\tau}^2 + R^2 = 1$ 上青色空间半径横条与品红色时钟速率竖柱 $\dot{\tau} = 3/5$ 沿琥珀色手柄同步反向消长（绿色 `LEAN ✓` 锚定 [`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one) 与 [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)）。
:::

---

## 30.5.4 纵向钟差相位、横向球面月牙几何相位与“空间—观察者—时间”选择切割闭环 {#sec-ch30-5-4}

题记进一步指出“**而且还有相位……空间、时间，还有一个是观察者，观察者在选择，不同的路径是需要被选择出来的，时间与空间是被观察者切割出来的**”。事实上，$\mathcal{B}_\Omega$ 天然承载**正交双层相位架构**：除不同开口路径相对轴心的**纵向固有时钟差相位** $\Delta\tau(\nu) = 1 - \dot{\tau}(\nu) = \frac{2\nu^2}{1 + \nu^2}$ 外，即便两条路径 $\Gamma(\nu, \phi_1)$ 与 $\Gamma(\nu, \phi_2)$ 拥有**完全相同的开口 $\nu$**——因而弧长相等、空间体积 $\widetilde{V}_{\mathrm{space}}(\nu)$ 相等、固有时流速 $\dot{\tau}(\nu)$ 亦分毫不差（相对纵向钟差 $\Delta\tau = 0$！）——只要二者在赤道盲平面上张开有理方位角 $\phi(p, q)$，它们在 $\mathbb{T}_3(\mathbb{Q})$ 上便围出一枚立体的**球面月牙（spherical lune）**。取极点 $\mathbf{p}_0 = (1,0,0,0)$、基准子午中点 $\mathbf{m}_1 = (1,1,0,0)$ 与旋转子午中点 $\mathbf{m}_2(p,q) = (p^2+q^2,\, q^2-p^2,\, 2pq,\, 0)$，三条射线偏离共面的程度由纯有理三射线格拉姆行列式（归一化体积平方）精确度量（`手工推导` / `NUM`）：

$$
\operatorname{detGram3}\bigl(\mathbf{p}_0,\, \mathbf{m}_1,\, \mathbf{m}_2(p,q)\bigr) \;=\; \kappa(p,q)\cdot\operatorname{spread}(p,q) \;=\; \frac{p^2 q^2}{(p^2 + q^2)^2} \;\ge\; 0.
$$

这一横向球面月牙的格拉姆余量由 [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg) 保证恒非负，在正交方位 $(p, q) = (1, 1)$（$\phi = 90^\circ$）处达致峰值 $\frac{1}{4}$（零公理定理 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)），在 $(1, 2)$ 与 $(2, 1)$ 处取精确有理值 $\frac{4}{25} = 0.160000$，在共面退化点 $(0, 1)$ 与 $(1, 0)$ 处归零。几何相位对应的是另一个量，即三点在 $\operatorname{span}(1,i,j)$ 单位球面上所成三角形的角盈 $\Omega$：它在 $(1, 1)$ 处为 $\arcsin\frac{1}{3} \approx 19.47^\circ$，在格拉姆行列式相同的 $(1, 2)$ 与 $(2, 1)$ 处却分别约为 $14.19^\circ$ 与 $17.40^\circ$，所以行列式单独不能决定相位（`手工推导` / `NUM`）。一旦将月牙环绕次序反转为 $(\mathbf{m}_1, \mathbf{m}_2) \mapsto (\mathbf{m}_2, \mathbf{m}_1)$，定向双矢外积立即反号 $\mathbf{m}_1 \wedge \mathbf{m}_2 \mapsto -\mathbf{m}_1 \wedge \mathbf{m}_2$，将阿哈罗诺夫—玻姆规范环路和乐与贝里立体角相位和纵向钟差 $\Delta\tau(\nu)$ 缝合进同一枚圆弧腔体！

::: {.viz src="minimal-arc-path-integral-volume-clock-sandbox" preset="schwarzschild-excess-volume-and-lune-phase" height="540"}
**各向同性史瓦西 64 倍过剩空间体积与横向球面月牙几何相位实验卡（`schwarzschild-excess-volume-and-lune-phase`）。** 舞台左侧品红色史瓦西喉部漏斗上，拖动琥珀色负载手柄（默认 $\mu = 1/3$，$\dot{\tau} = 1/2$，紫色固有原胞较墨色欧氏原胞膨胀 $\times 4096/729$，抵墨色喉部环 $\mu = 1$ 处达 $64\times$ 且反演像 $\mu' = 3$ 跨喉对称）；右侧紫色母球月牙夹于青色子午线 $\mathbf{m}_1$ 与品红色子午线 $\mathbf{m}_2$ 之间，在 `[1:1]` 处读出峰值 $\operatorname{detGram3} = 1/4$（格拉姆余量，不是相位；蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 锚定 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) 及 [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)）。
:::

在观察者介入之前，$\mathcal{B}_\Omega$ 内唯有未分化的相干有理路径束，既无先验贴好标签的“时间轴”，亦无预先割裂的“三维空间”。在当下赤道腰部 $u = \frac{1}{2}$ 处，观察者执行两桩紧密咬合的创生动作（`MODEL` + `LEAN ✓`）：

1. **路径选择（“观察者在选择，不同的路径是需要被选择出来的”）**：若观察者在 $u = \frac{1}{2}$ 腰部保持开路不作记录捏合，双路径相干叠加保留完整干涉条纹；反之，一旦激发确定性 $\Omega$-FRACTRAN 零余数整除门（[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)）并经有限记录捏合通道锁定读数（[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)），相干束便选出确定路径 $\Gamma(\nu_*, \phi_*)$（再现惠勒延迟选择干涉仪的开闭切换）：

   $$
   P_{\pm}^{\mathrm{coherent}} \;=\; \frac{1 \pm \cos\Delta\Phi}{2} \quad\xrightarrow{\;\text{整除门选路 + 幂等记录捏合}\;}\quad P_+^{\mathrm{pinched}} \;=\; P_-^{\mathrm{pinched}} \;=\; \frac{1}{2};
   $$

2. **记忆窗正交切割（“时间与空间是被观察者切割出来的”）**：对 $\mathbb{T}_3(\mathbb{Q})$ 上的无标签态矢量 $\boldsymbol{\psi}$ 施加观察者记忆窗 $\mathcal{W}_M$ 的正交补投影分解 $P_M + P_{M^\perp} = I$（[`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)）与有理舒尔配方法（[`rational_schur_complete`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_complete)），无标签圆弧被正交切割为三重角色——记忆窗内的**内部时间**、正交补面上的**横向空间**与盲平面上的**几何相位** $\phi_*$：

   $$
   \kappa_{\mathrm{time}} \;:=\; \lVert P_M\boldsymbol{\psi}\rVert^2, \qquad \kappa_{\mathrm{space}} \;:=\; \lVert P_{M^\perp}\boldsymbol{\psi}\rVert^2 \;=\; 1 - \kappa_{\mathrm{time}},
   $$

   并且只要用有理凯莱正交旋转矩阵（[`cayley_orthogonal`](lean:D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.cayley_orthogonal)）转动观察者记忆窗 $\mathcal{W}_M$——例如将记忆方位 `[p:q]` 从 `[3:4]`（$\kappa_{\mathrm{time}} = \frac{q^2}{p^2+q^2} = \frac{16}{25},\; \kappa_{\mathrm{space}} = \frac{p^2}{p^2+q^2} = \frac{9}{25}$）旋至互换取向 `[4:3]`（$\kappa_{\mathrm{time}} = \frac{9}{25},\; \kappa_{\mathrm{space}} = \frac{16}{25}$）——同一段本体圆弧在观察者账本中呈现的空间体积外延与固有时钟流速便连续互易！

我们将本节的四重闭合关系收束为一张总览对照表：

| 结构层级 | 核心有理恒等式与定量基准 | 形式化锚点与证据等级 |
| --- | --- | --- |
| **全局跨度 `[0 ↦ 1]`** | 全部路线共享 $\Delta u \equiv 1$；弱场 $L = K - V$ 极大化 $\tau$，二次弧驻点 $h^* = \frac{3}{20} \mapsto \frac{43}{50}$ | [`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)（`LEAN ✓ · 无公理` + `NUM`） |
| **路径空间与流速互生** | $\operatorname{Vol}_3^2 = (1-\kappa_{\mathrm{time}})^3$；纺锤 $\dot{\tau}^2 + \widetilde{V}_{\mathrm{space}}^{2/3} \equiv 1$；史瓦西过剩体积 $(1+\mu)^6$（喉道 $64\times$） | [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)（`LEAN ✓` + `NUM`） |
| **双层相位合成** | 纵向钟差 $\Delta\tau(\nu) = \frac{2\nu^2}{1+\nu^2}$ + 横向球面月牙角盈 $\Omega$（$(1,1)$ 处为 $\arcsin\frac{1}{3}$，`手工推导`）；格拉姆余量 $\operatorname{detGram3} = \frac{p^2q^2}{(p^2+q^2)^2} \in \{0, \frac{4}{25}, \frac{1}{4}\}$ 只度量三射线偏离共面的程度 | [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)（`LEAN ✓` + `NUM`） |
| **观察者选路与切割** | `u = 1/2` 延迟选择门（相干 $P_\pm$ vs. 捏合 $\frac{1}{2}$）+ 记忆窗旋转 `[3:4] ↔ [4:3]` 互易时空份额 | [`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)（`LEAN ✓` + `MODEL`） |

下面在第五张预设实验卡中直观体验 `u = 1/2` 腰部延迟选择干涉与记忆窗正交切割的实时联动：

::: {.viz src="minimal-arc-path-integral-volume-clock-sandbox" preset="observer-delayed-choice-and-memory-cut" height="540"}
**观察者延迟选择选路与 `u = 1/2` 记忆窗正交时空切割实验卡（`observer-delayed-choice-and-memory-cut`）。** 紫色极小圆弧体赤道腰部处，默认开腰相干态保留青色双路径并在右侧升起探测柱 $P_+ = 16/25$、$P_- = 9/25$（在下方完整实验室触发整除门捏合后则收束为图例所示品红色单支路径）；拖动墨色记忆窗切面 $\mathcal{W}_M$ 上的琥珀色手柄（默认 `[3:4]`，可旋至 `[4:3]`），实时将紫色弧切向 $\mathbf{v}$ 正交分解为青色时间投影 $P_M\mathbf{v}$ 与品红色空间投影 $P_{M^\perp}\mathbf{v}$（蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 锚定 [`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent) 及 [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)）。
:::

最后，我们将本节全部数学锚点、物理文献脉络与未闭合边界归入四层认识论审计框：

::: {.remark #rem-ch30-path-volume-observer-literature title="有理路径积分、过剩空间体积、几何相位与延迟选择的文献脉络及四层认识论审计（文献结果 / OPEN）"}
本节严格划清以下四层证据等级与文献边界：

1. **Lean 4 机器验证内核锚点（所钉提交 `93394d06a301`）**：由 [@thm-ch30-path-integral-omega-axiom-free-anchors] 的 $8$ 条严格零公理定理（蓝色 **`LEAN ✓ · 无公理`**，`axioms = []`）与 [@thm-ch30-path-volume-schwarzschild-observer-anchors] 的 $15$ 条通用冻结定理及行内 [`cayley_orthogonal`](lean:D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.cayley_orthogonal)（绿色 **`LEAN ✓`**）共同锁定单纯链伸缩、二阶射流驻相、凯莱圆与舒尔配方法、史瓦西喉道反演等距以及正交投影与幂等记录捏合；

2. **经典物理与数学文献脉络（`文献结果`，未在本仓形式化）**：时空历史求和路径积分源自 R. P. Feynman（*Rev. Mod. Phys.* **20**, 367, 1948），洛伦兹连续路径复测度禁行定理由 R. H. Cameron（*J. Math. and Phys.* **39**, 126–140, 1960）证出；各向同性史瓦西坐标与双叶喉道桥分别源自 H. Weyl（*Ann. Phys.* **54**, 117, 1917）、A. S. Eddington（*Space, Time and Gravitation*, 1920）与 A. Einstein & N. Rosen（*Phys. Rev.* **48**, 73, 1935）；宇宙大尺度空洞与纤维壁之间的非均匀差异时钟流速反作用假说参见 D. L. Wiltshire 的“时间景观宇宙学”（*Timescape Cosmology*, *New J. Phys.* **9**, 377, 2007; *Phys. Rev. Lett.* **99**, 251101, 2007，属存在实证争议的外部宇宙学文献语境，未在本仓形式化）；规范环路与射线几何相位源自 Y. Aharonov & D. Bohm（*Phys. Rev.* **115**, 485, 1959）、V. Bargmann（*J. Math. Phys.* **5**, 862, 1964）与 M. V. Berry（*Proc. R. Soc. Lond. A* **392**, 45, 1984）；延迟选择思辨与单光子实验验证源自 J. A. Wheeler（*Mathematical Foundations of Quantum Theory*, 1978）与 V. Jacques 等人（*Science* **315**, 966, 2007）；

3. **精确有理代数与闭式手算基准（`手工推导` / `NUM`）**：二次弧族驻点 $h^* = \frac{3}{20} \mapsto \frac{43}{50}$、三射线凯莱保真比 $\frac{37}{45}$ 对比 $\frac{25}{3393}$ 与 $\frac{2617}{40545}$、四维外积体积 $(1 - \kappa_{\mathrm{time}})^3$、纺锤弧弦比及史瓦西 $(1 + \mu)^6$ 过剩体积表均由初等有理算术与闭式公式独立核验；

4. **统一模型诠释与开放问题边界（`MODEL` / `OPEN`）**：有理路径—体积—观察者三元组 $\mathfrak{P}_\Omega$（[@def-ch30-omega-rational-path-volume-observer-triad]）属跨领域 **`MODEL`**；从离散三元比较网涌现连续统四维自旋-$2$ 爱因斯坦场方程（[@prob-ch34-gravity-dynamics-and-coupling]）、视界量子信息幺正性（[@prob-appendix-d-time-horizon]）、单次实验确定结果实现机制（[@prob-ch34-single-outcome-realization]）以及正交切面宇宙学大尺度反作用与暗扇区定量拟合（[@prob-ch39-orthogonal-slice-cosmology-and-dark-sector]）均严格保持 **`OPEN`**。
:::

至此，$\mathcal{B}_\Omega$ 内部的有理路径积分、体积—时钟双向互生、球面月牙相位与观察者选择切割已闭合成环，但随即引出更深一层的追问：究竟什么信息不能被生成，为什么最小信息原胞偏偏锁定为 $\frac{1}{8}$ 八分球极小圆弧体，而它与三维太极球、莫比乌斯—克莱因流形及手性非周期单砖 `Spectre`／`Chair44` 又构成怎样的拓扑同体？

这正是接下来[§30.6](ch30-s06-information-generability-and-missing-arc-gaps.md)、[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)、[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)、[§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)与十节收官终篇[§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)（观察者分级注意力反重力与本源“自指 $\theta^*$”时间引力）即将层层揭开的算术—拓扑—引力长卷，并在其后正式步入[第三十一章](ch31-arc-calculus-and-riemann-hypothesis.md)的素数与黎曼临界谱。出发之前，请先在下方完整三栏交互实验室 `OMEGA//PATH-VOLUME` 中自由调参探索！

::: {.viz src="minimal-arc-path-integral-volume-clock-sandbox" height="620"}
**极小圆弧体有理路径积分、空间体积—时间流速反比律、球面月牙相位与观察者选择切割完整交互实验室（`minimal-arc-path-integral-volume-clock-sandbox`，`OMEGA//PATH-VOLUME`）。** 完整三栏工作台集成双视角透镜切换、中央三维舞台、底部连续曲线对比条带图（`.strip`）、右栏参数旋钮控制面板（`#ctlPanel`）、右栏形式化依据面板（`#basis`）与原理抽屉，支持自由遍历全部五张递进实验卡并实时联动调节二次弧高度 $h$、三射线路径束中心 $h_0$、纺锤开口 $\nu$、史瓦西负载 $\mu$、球面月牙方位 `[p:q]` 及延迟选择门与记忆窗切口（紫色渲染极小圆弧时空体 $\mathcal{B}_\Omega$、面积 $K_\Omega$ 圆盘、固有体积原胞、母球月牙与弧切向 $\mathbf{v}$，青色标示驻定测地线、相长凯莱旋子、纺锤腰环与空间半径横条、子午线 $\mathbf{m}_1$、相干双路径及时间投影 $P_M\mathbf{v}$，品红色标示试探绕行弧与质量谷、离轴相消旋子、时钟速率竖柱 $\dot{\tau}$、史瓦西喉部漏斗与子午线 $\mathbf{m}_2$、门选路径及空间补投影 $P_{M^\perp}\mathbf{v}$，墨色绘制直弦基线 `[0 ↦ 1]`、单位圆、喉部环与欧氏原胞及记忆窗切面 $\mathcal{W}_M$，琥珀色标示激活控件与舞台手柄，红色严格专用于 `#basis` 依据面板与原理抽屉内的四枚 `OPEN` 开放问题徽章，蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 徽章分别锚定八条零公理定理与十五条通用冻结定理）。
:::
