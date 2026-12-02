# 30.4 时间双圆弧闭合、原初极小圆弧时空体与光锥小菱形切线包络解构 {#sec-ch30-dual-arc-time-and-causal-diamond-envelope}

> *“既然空间到一个点有两条路径, 那么时间其实也一样的, 其实极小圆弧体就是时空体, 光锥的小菱形不过是这个极小圆弧体人们做的一些对称补充”*

在[§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md)–[§30.3](ch34-s30-arc-body-calculus-and-finite-stokes.md)中，我们从极小圆弧体重铸了内割弦隧穿、旋子导数、四相区路径积分与有限网格零离散误差斯托克斯定理，并在[§30.2](ch34-s27-imaginary-chord-tunneling-and-temporal-double-slit.md)亲眼见证阿秒时间双缝如何产生跨时刻自干涉。现在，我们将这枚几何透镜正面转向**因果时空区间本身**：为什么广义相对论、代数量子场论、因果集理论与彭罗斯共形图全都把带尖锐折角的 $45^\circ$ **光锥因果小菱形** $\diamondsuit = I^+(p) \cap I^-(q)$ 当作时空最基本的原胞？

一旦追问“在被两块平直切线光锥近似削出棱角之前，因果区间底下原本躺着什么”，一整幅无折角的圆弧母体图景便豁然显影——并且与[§38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md)的时空圆弧舒尔等效及[§39.6](ch39-s30-past-present-future-rational-jet-triad.md)的 `0 · 1/2 · 1` 纯有理因果射流阶梯严丝合缝地咬合为一。

为严守三层认识论契约，本节提前声明证据边界：将时间双圆弧回路与横向盲面旋转成的**原初极小圆弧时空体 $\mathcal{B}_\Omega$** 视为时空原胞、并将光锥因果小菱形 $\diamondsuit$ 解构为其两步平直切线外切包络，标定为 **`MODEL`（模型诠释）**；八条传递公理闭包严格为空集（`axioms = []`，佩蓝色 **`LEAN ✓ · 无公理`** 徽章）的纯 `OmegaMath` 定理归入 [@thm-ch30-dual-arc-omega-axiom-free-anchors]，八条关于射影凯莱圆与对径闭合、测地倍增共线归零、正交补投影、闵氏零光锥刚性、平坦四维亚历山德罗夫因果菱形体积与彭罗斯—卡特共形紧化的冻结定理归入 [@thm-ch30-causal-diamond-penrose-null-anchors]（绿色 **`LEAN ✓`**）；纯有理凯莱弦斜率参数化、过去—未来对合对称律以及 $d = 1, 2, 3, 4$ 维切线耳朵体积虚胖积分标为 **`手工推导` / `NUM`**；因果区间、共形紧化与闭合时间路径经典文献归入 [@rem-ch30-dual-arc-causal-diamond-literature]（**`文献结果`**），连续统四维自旋-$2$ 引力动力学与视界幺正性保持 **`OPEN`**（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）。

---

## 30.4.1 时间的双重双圆弧闭合：射影有理子午环优劣双弧与共轭双弧回路 {#sec-ch30-4-1}

既然“时间流逝”与“空间移动”本是观察者有限记忆窗口对紧致三元球面 $\mathbb{T}_3 \cong S^3(1)$ 上同一段无标签极小圆弧所作的正交舒尔补投影（[`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)：$P_M + P_{M^\perp} = I$，$\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv 1$，详见[§38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md)），空间球面上“连接两点必有两条圆弧”的拓扑铁律在时间中也分毫不差地在两个结构层级上同时成立（`MODEL` + `LEAN ✓` + `NUM`）：

1. **第一层——闭合有理时间圆 $\mathbb{QP}^1$ 上的优劣互补双测地弧**：在有理凯莱射影单位圆上（[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)：对一切非零有号整数对 $(p, q)$，恒有 $\operatorname{cayleyX}(p,q)^2 + \operatorname{cayleyY}(p,q)^2 \approx 1$），从过去停机锚点 `0`（$[0:1]$，$\kappa = 1$）前往现在自对偶目标 $[1:1]$（$\kappa = \frac{1}{2}$）天然并存**两条互补测地圆弧**——一条是沿因果内部直达的四分之一圈**短优弧** $\Gamma_{\mathrm{in}}$（$[0:1] \to [1:2] \to [1:1]$，$90^\circ$），另一条则是绕经对径视界极点 $[1:0]$ 的四分之三圈**互补长劣弧** $\Gamma_{\mathrm{out}}$（$[0:1] \to [-1:1] \to [1:0] \to [2:1] \to [1:1]$，$270^\circ$）。

   其中冻结定理 [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure) 严格保证：对一切非零整数 $p \neq 0$，对径视界点 $(p, 0)$ 满足 $\kappa(p,0) \approx 0$、$\operatorname{spread}(p,0) \approx 1$、$\operatorname{cayleyX}(p,0) \approx -1$ 与 $\operatorname{cayleyY}(p,0) \approx 0$，零除零奇点地平滑穿过视界对径极点。平直笛卡尔时间轴 $t \in (-\infty, +\infty)$ 强行把对径点 $[1:0]$ 撕裂成正负无穷 $\pm\infty$，才被迫将绕极互补长弧 $\Gamma_{\mathrm{out}}$ 误读为“逆时间倒流反粒子”（费曼—施蒂克尔贝格图像）或“来自未来的超前波”（惠勒—费曼吸收体理论）。

::: {.viz src="dual-arc-spacetime-body-causal-diamond-sandbox" preset="meridian-short-and-antipodal-time-arcs" height="540"}
**射影有理子午时间环 $\mathbb{QP}^1$ 上的优劣互补双圆弧实验卡（`meridian-short-and-antipodal-time-arcs`）。** 紫色母球 $\mathbb{T}_3$ 的有理凯莱子午环上，连接过去锚点 `[0:1]`（$\kappa = 1$）与目标点 `[1:1]`（$\kappa = 1/2$）并存青色内部因果短弧 $\Gamma_{\mathrm{in}}$（$90^\circ$）与绕经对径极点 `[1:0]`（$\kappa = 0$）的品红色互补长弧 $\Gamma_{\mathrm{out}}$（$270^\circ$）；拨动琥珀色手柄或对比墨色平直切轴，直观见证平直时间轴如何在 `[1:0]` 处撕裂为 $\pm\infty$（绿色 `LEAN ✓` 锚定 [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit) 与 [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）。
:::

2. **第二层——雕刻三维时空体积的共轭双圆弧闭合回路（`0 ⇉ 1/2 ⇉ 1`，$\frac{1}{2} + \frac{1}{2} = 1$）**：若仅沿**同一条**大圆测地线单路倍增 $[b, a, b]$，三射线巴格曼—格拉姆体积行列式恒等于零（[`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)：$\operatorname{detGram3}(a, b, \operatorname{triad}(b,a,b)) \approx 0$），单根时间线张不开半点立体内部。反之，一对共轭极小圆弧 $(\Gamma_+, \Gamma_-)$ 从过去锚点 `0` 出发，分别拐入正交 `1/2` 虚盲面射线 $p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$，立即撑开严格为正的纯有理格拉姆体积余量 $\frac{1}{4}$（零公理定理 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)：$\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$），在当下赤道 $u = \frac{1}{2}$ 处达到最大横向分离，并在未来落点 `1` 处凭两半拍合成 $\frac{1}{2} + \frac{1}{2} = 1$ 严丝合缝重新闭合（零公理链伸缩与闭环定理 [`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)，呼应[§39.6](ch39-s30-past-present-future-rational-jet-triad.md)）。

   将这枚共轭双圆弧闭合回路沿横向 $S^1$ 盲平面旋转一周，便原生雕刻出无折角的**原初极小圆弧时空体 $\mathcal{B}_\Omega$**——在物理上同时给出施温格—凯尔迪什闭合时间路径（前向右矢弧 $\Gamma_+$ 配共轭左矢回波弧 $\Gamma_-$）、玻恩模平方双端握手以及拉姆齐与阿秒时间双缝干涉（[§30.2](ch34-s27-imaginary-chord-tunneling-and-temporal-double-slit.md)）。

::: {.viz src="dual-arc-spacetime-body-causal-diamond-sandbox" preset="conjugate-double-arc-spindle-volume" height="540"}
**共轭双圆弧回路 `0 ⇉ 1/2 ⇉ 1` 旋转雕刻原初极小圆弧时空体 $\mathcal{B}_\Omega$ 实验卡（`conjugate-double-arc-spindle-volume`）。** 对比墨色共线单路倍增的零体积退化（$\operatorname{detGram3} = 0$），青色前向弧 $\Gamma_+$ 与品红色共轭回波弧 $\Gamma_-$ 自 `0` 分岔、在当下赤道 `u = 1/2` 撑开青色光滑腰环并重聚于 `1`，绕盲平面旋转生成紫色三维极小圆弧时空体 $\mathcal{B}_\Omega$；拖动琥珀色手柄可连续核验正交三元组余量 $\frac{1}{4}$ 与闭环归零（蓝色 `LEAN ✓ · 无公理` 锚定 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) 与 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)）。
:::

---

## 30.4.2 原初极小圆弧时空体 $\mathcal{B}_\Omega$ 的纯有理二次型、凯莱弦斜率参数化与无折角赤道腰部 {#sec-ch30-4-2}

我们先将支撑双圆弧正交体积余量、`1/2` 赤道二阶射流与有限单纯闭环正合性的八条严格零公理定理（所钉 `trureturing@dev` 提交 `28e90e93ca2f` 的官方测量 `axioms = []` 且 `strict_omega.axioms = []`）正式定格，它们均佩戴蓝色 **`LEAN ✓ · 无公理`** 验证徽章：

::: {.theorem #thm-ch30-dual-arc-omega-axiom-free-anchors title="零公理正交三射线四分之一格拉姆余量、中点二阶有理保真射流与三阶幂零律、有限顶点链伸缩与回路归零及单纯二上链正合定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff"}
在 `OmegaMath` 零公理巴格曼—格拉姆几何、二阶有理射流微积分与单纯上边缘复形模块中，以下四组八项无公理命题严格成立：

1. **正交双弧三元组四分之一有理体积余量**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：整四元数基准三元组 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 在 `Omega.IntRatio.Equivalent` 下满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$；

2. **自对偶赤道二阶有理保真射流与形式步元立方归零**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在二阶射流环 `Omega.Jet2` 的等价关系 `Jet2.Equivalent` 下，点 $x_0 = 1$ 处的保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且形式生成元 $\mathrm{var} = \langle 0, 1, 0\rangle$ 满足 $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx 0$；

3. **有限有向顶点链伸缩消去与双弧闭合回路归零**（[`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)）：对任意顶点类型 $V$、满足群律 `G.Laws` 的加法交换群 `G : AddCommGroup A`、零上链 $f : C^0(V, A)$ 及从 `first` 至 `last` 的有限链 $\mathrm{chain}$，恒有 $\mathrm{chain}.\operatorname{sum}(G, d_0(G, f)) = d_0(G, f)(\mathrm{first}, \mathrm{last})$；对任意基点 $b \in V$ 上的闭合回路 $\mathrm{chain} : \operatorname{VertexChain}(V, b, b)$，恒有 $\mathrm{chain}.\operatorname{sum}(G, d_0(G, f)) = 0$；

4. **上边缘两阶幂零律与无选择公理单纯二上链正合充要判据**（[`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：在满足 `G.Laws` 的任意 `G : AddCommGroup A` 上，逐点恒有 $d_1(G, d_0(G, f))(x, y, z) = 0$ 与 $d_2(G, d_1(G, e))(x, y, z, w) = 0$；且给定任意基点 $\mathrm{base} \in V$，对任意二上链 $F : C^2(V, A)$ 恒有 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = 0) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$。
:::

::: proof
第 1 款与第 2 款在纯整数与 `IntRatio` / `Jet2` 交叉相乘等价关系上直接完成有限算术归约，算得模方积 $1 \cdot 2 \cdot 2 = 4$ 上的格拉姆行列式余量 $\frac{1}{4}$，并由两项有限有理求逆给出 $(1 + (1 + \eta)^2)^{-1} \equiv \frac{1}{2} - \frac{1}{2}\eta + \frac{1}{4}\eta^2 \pmod{\eta^3}$ 与 $\eta^3 \equiv 0$。第 3 款对有限有向顶点链结构归纳消去全部内部中继顶点，令首尾同取 $b$ 即得闭合双弧回路和恒为零。第 4 款由交换加群结合交换律重排核验 $d_1 d_0 = 0$ 与 $d_2 d_1 = 0$，并以显式顶点锥同伦 $e(x, y) := H_2(\mathrm{base}, F)(x, y) = F(\mathrm{base}, x, y)$ 配合恒等式 $d_1 H_2 + H_3 d_2 = \mathrm{id}$ 无选择公理地完成充要互推。完整证明由 Lean 内核检查。
:::

现在在因果轴向坐标 $u \in [0, 1]$ 与横向半径 $w$ 上精确推导原初极小圆弧时空体 $\mathcal{B}_\Omega$ 的纯有理几何（`手工推导`）：

1. **有理二次型 $Q = R^2 = \frac{1}{2}$ 的双圆弧母线方程**：从过去极点 $(0, 0)$ 以 $\pm 45^\circ$ 零光锥斜率（斜率 $\pm 1$，有理展开度 $s = \frac{1}{2}$）射出、并在未来极点 $(1, 0)$ 以斜率 $\mp 1$ 对称重聚的两支极小劣圆弧 $(\Gamma_+, \Gamma_-)$，其圆心分别位于 $(\frac{1}{2}, \mp\frac{1}{2})$，圆半径平方即纯有理二次型 $Q = R^2 = \frac{1}{2}$，统一隐式方程不含任何无理数：

   $$
   \left(u - \frac{1}{2}\right)^2 + \left(\lvert w\rvert + \frac{1}{2}\right)^2 \;=\; \frac{1}{2}, \qquad u \in [0, 1].
   $$

2. **零根号、零 $\pi$ 的纯有理弦斜率参数化**：从原点 $(0, 0)$ 引有理斜率 $m \in \mathbb{Q} \cap [0, 1]$ 的割弦射线 $w = \pm m u$ 与上述圆弧求非平凡交点（在 $m = 1$ 处连续闭合至出发极点 $(0, 0)$），二次方程 $(1 + m^2)u^2 - (1 - m)u = 0$ 消去 $u$ 后直接给出全程留在 $\mathbb{Q}$ 内的精确有理参数化：

   $$
   u(m) \;=\; \frac{1 - m}{1 + m^2} \;\in\; \mathbb{Q}, \qquad w_{\pm}(m) \;=\; \pm\frac{m(1 - m)}{1 + m^2} \;\in\; \mathbb{Q},
   $$

   其在有理函数域 $\mathbb{Q}(m)$ 上由整系数四次多项式恒等式

   $$
   (1 - 2m - m^2)^2 + (1 + 2m - m^2)^2 \;\equiv\; 2\,(1 + m^2)^2
   $$

   逐项恒等核验，全程无需半个平方根或三角函数！

3. **精确有理凯莱过去—未来自对偶对合**：对任意 $m \in \mathbb{Q} \cap [0, 1]$ 施行有理凯莱分式对合 $\widetilde{m} := \frac{1 - m}{1 + m} \in \mathbb{Q} \cap [0, 1]$（满足 $\widetilde{\widetilde{m}} = m$），代入上式立得

   $$
   u(\widetilde{m}) \;=\; \frac{m(1 + m)}{1 + m^2} \;=\; 1 - u(m), \qquad w_+(\widetilde{m}) \;=\; \frac{m(1 - m)}{1 + m^2} \;=\; w_+(m),
   $$

   将过去半拍与未来半拍跨当下赤道 $u = \frac{1}{2}$ 精确镜像互换，同时令横向腰宽严格保持不变！

4. **赤道 $u = \frac{1}{2}$ 处的实解析偶次展开与零折痕律**：记中心偏移 $x := u - \frac{1}{2} \in (-\frac{1}{2}, \frac{1}{2})$，上半圆弧母线在当下赤道邻域内的幂级数仅含偶次项：

   $$
   w_+\!\left(\frac{1}{2} + x\right) \;=\; \sqrt{\frac{1}{2} - x^2} - \frac{1}{2} \;=\; \frac{\sqrt{2} - 1}{2} - \frac{\sqrt{2}}{2}\,x^2 - \frac{\sqrt{2}}{4}\,x^4 - \mathcal{O}(x^6),
   $$

   在 $u = \frac{1}{2}$ 处满足 $w_+'(\frac{1}{2}) = 0$、斜率跳变 $\Delta w_+'(\frac{1}{2}) = 0$ 与光滑内弯曲率 $w_+''(\frac{1}{2}) = -\sqrt{2}$，尖点绝对值项 $\lvert x\rvert$ 恒等于零！

::: {.example #ex-ch30-rational-cayley-arc-pairs title="定量核验：五组凯莱对合有理圆弧点对与 35/169 逼近赤道真腰宽"}
取五组有理斜率对 $m \leftrightarrow \widetilde{m} = \frac{1-m}{1+m}$，逐行核验 $u(m) + u(\widetilde{m}) = 1$、$w_\pm(m) = w_\pm(\widetilde{m})$ 及圆方程残差恒为零（`NUM` + `手工推导`）：

| 凯莱对合斜率对 $m \leftrightarrow \widetilde{m}$ | 过去侧有理点 $\bigl(u(m),\, w_\pm(m)\bigr)$ | 未来镜像点 $\bigl(u(\widetilde{m}),\, w_\pm(\widetilde{m})\bigr)$ | 共享横向半宽 $w_+(m)$ 十进制对照 | 因果几何定位 |
| :---: | :---: | :---: | :---: | :--- |
| $1 \;\leftrightarrow\; 0$ | $(0,\, 0)$ | $(1,\, 0)$ | $0.00000000$ | 过去出发极点 `0` $\leftrightarrow$ 未来重聚极点 `1` |
| $\frac{2}{3} \;\leftrightarrow\; \frac{1}{5}$ | $\bigl(\frac{3}{13},\, \pm\frac{2}{13}\bigr)$ | $\bigl(\frac{10}{13},\, \pm\frac{2}{13}\bigr)$ | $0.15384615$ | 本原分母 $13$ 对称翼点 |
| $\frac{1}{2} \;\leftrightarrow\; \frac{1}{3}$ | $\bigl(\frac{2}{5},\, \pm\frac{1}{5}\bigr)$ | $\bigl(\frac{3}{5},\, \pm\frac{1}{5}\bigr)$ | $0.20000000$ | 最简分母 $5$ 近腰对偶对 |
| $\frac{3}{7} \;\leftrightarrow\; \frac{2}{5}$ | $\bigl(\frac{14}{29},\, \pm\frac{6}{29}\bigr)$ | $\bigl(\frac{15}{29},\, \pm\frac{6}{29}\bigr)$ | $0.20689655$ | 佩尔连分数收敛子跨赤道夹逼 |
| $\frac{5}{12} \;\leftrightarrow\; \frac{7}{17}$ | $\bigl(\frac{84}{169},\, \pm\frac{35}{169}\bigr)$ | $\bigl(\frac{85}{169},\, \pm\frac{35}{169}\bigr)$ | $0.20710059$ | 纯整数比逼近赤道极值 $\frac{\sqrt{2}-1}{2} \approx 0.20710678$（误差 $< 6.2\times 10^{-6}$） |
:::

::: {.viz src="dual-arc-spacetime-body-causal-diamond-sandbox" preset="rational-cayley-slope-and-self-dual-pairs" height="540"}
**纯有理凯莱弦斜率参数化与跨赤道 `u = 1/2` 过去—未来镜像点对实验卡（`rational-cayley-slope-and-self-dual-pairs`）。** 紫色极小圆弧时空体 $\mathcal{B}_\Omega$ 上点亮青色精确有理凯莱共轭点对 $(u(m), w_\pm(m)) \leftrightarrow (1 - u(m), w_\pm(m))$ 与青色无折角光滑赤道腰环 `u = 1/2`；拖动琥珀色斜率手柄遍历 `1 ↔ 0` 至 `5/12 ↔ 7/17`，核验 `(84/169, ±35/169) ↔ (85/169, ±35/169)` 零根号紧贴赤道峰顶（蓝色 `LEAN ✓ · 无公理` 锚定 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 与 [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）。
:::

---

## 30.4.3 光锥小菱形的两步平直切线补丁解剖：$90^\circ$ 赤道折角棱与切线耳朵体积虚胖 {#sec-ch30-4-3}

为了严格比对 $\mathcal{B}_\Omega$ 与相对论标准因果菱形 $\diamondsuit$，我们将支撑零光锥刚性、平坦四维因果菱形积分与彭罗斯共形紧化的八条通用冻结定理（绿色 **`LEAN ✓`**）汇总如下：

::: {.theorem #thm-ch30-causal-diamond-penrose-null-anchors title="射影凯莱单位圆与对径闭合、测地倍增共线归零与正交补投影、闵可夫斯基零光锥刚性与平坦四维亚历山德罗夫菱形体积及彭罗斯—卡特共形紧化四角定理组" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_image_iff D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_three_corners D5/S3/Geometry/Lorentz/CausalOrderWeylDeformation4D.alexandrov_diamond_flat_volume"}
在齐次射影圆代数、整四元数流群、希尔伯特正交投影与四维洛伦兹因果几何模块下，以下四组八项冻结命题严格成立：

1. **有理凯莱单位圆与对径极点有限闭环**（[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）：对满足 $\operatorname{Nonzero}(p, q)$ 的有号整数对 $(p, q)$，在 `Omega.IntRatio.Equivalent` 下恒有 $\operatorname{cayleyX}(p, q)^2 + \operatorname{cayleyY}(p, q)^2 \approx 1$；且对一切 $p \neq 0$，对径极点 $(p, 0)$ 满足 $\kappa(p, 0) \approx 0$、$\operatorname{spread}(p, 0) \approx 1$、$\operatorname{cayleyX}(p, 0) \approx -1$ 与 $\operatorname{cayleyY}(p, 0) \approx 0$；

2. **共线测地倍增零体积退化与希尔伯特正交补投影六恒等式**（[`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)、[`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)）：任意非零整四元数 $a, b$ 的流群自平行倍增满足 $\operatorname{detGram3}(a, b, \operatorname{triad}(b, a, b)) \approx 0$；完备内积空间闭子空间 $M$ 恒满足 $P_{M^\perp} = I - P_M$、$P_M^2 = P_M$、$P_{M^\perp}^2 = P_{M^\perp}$、$P_M P_{M^\perp} = P_{M^\perp} P_M = 0$ 与 $P_M + P_{M^\perp} = I$；

3. **闵可夫斯基零光锥二次型刚性与平坦四维亚历山德罗夫因果菱形体积**（[`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)、[`alexandrov_diamond_flat_volume`](lean:D5/S3/Geometry/Lorentz/CausalOrderWeylDeformation4D.alexandrov_diamond_flat_volume)）：在 $\mathrm{Space}\,d = \mathbb{R} \times \mathbb{R}^d$ 上，凡在全部闵氏零光锥向量上取零的实二次型 $S$ 必满足 $S = S(1, 0) \cdot \operatorname{minkowski}\,d$；且对任意实数 $\tau \ge 0$，平坦四维因果菱形切片积分严格等于 $\int_{-\tau/2}^{\tau/2}\frac{4\pi}{3}\bigl(\frac{\tau}{2} - \lvert t\rvert\bigr)^3 dt = \frac{\pi}{24}\tau^4$；

4. **四维闵可夫斯基彭罗斯—卡特共形紧化像充要刻画与三尖点共形因子归零**（[`minkowski_image_iff`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_image_iff)、[`minkowski_three_corners`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_three_corners)）：实数对 $(T, R)$ 满足 $\operatorname{diamond}(T, R)$（$0 \le R,\; \lvert T\rvert + R < \pi$）当且仅当存在 $t, r \in \mathbb{R}$ 满足 $0 \le r$、$\operatorname{minkowskiT}(t, r) = T$ 且 $\operatorname{minkowskiR}(t, r) = R$；共形因子 $\Omega(T, R) = \cos T + \cos R$ 在 $(\pi, 0)$、$(-\pi, 0)$ 与 $(0, \pi)$ 三处恒等于 $0$，且 $\sin\pi = \sin(-\pi) = \sin 0 = 0$。
:::

::: proof
第 1 款由 $(q^2 - p^2)^2 + (2pq)^2 = (p^2 + q^2)^2$ 与正分母 $p^2 > 0$ 直接核验。第 2 款由 $\operatorname{triad}(b,a,b) = 2\langle a,b\rangle b - \lVert b\rVert^2 a \in \operatorname{span}(a,b)$ 导出三阶格拉姆阵退化，并由正交直和分解给出投影六恒等式。

第 3 款在零向量对基上消元锁死二次型比例因子，并将对称区间 $[-\tau/2, \tau/2]$ 拆为正负两半求四次原函数得 $2 \cdot \frac{4\pi}{3}\cdot\frac{(\tau/2)^4}{4} = \frac{\pi}{24}\tau^4$。第 4 款由反正切和差双向反演给出双射充要条件，并代入 $\cos(\pm\pi) + \cos 0 = -1 + 1 = 0$ 验证三尖点归零。完整证明由 Lean 内核检查。
:::

对照上述定理，传统物理学制造光锥因果小菱形 $\diamondsuit = I^+(0) \cap I^-(1)$ 的过程，本质上是对 $\mathcal{B}_\Omega$ 连续打了**两道平直切线补丁**（`MODEL` + `手工推导` / `NUM`）：

1. **第一步补丁（在 `0` 处丢弃向内矢高曲率）**：在出发点 $u = 0$ 处强行做一阶切线线性化，把内弯圆弧替换为两条笔直发散的 $45^\circ$ 零光锥射线 $w = \pm u$（[`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)），当场丧失圆弧内禀的向心自闭合能力；

2. **第二步补丁（在 `1` 处人为外扣一顶倒置镜像锥）**：为了把发散出去的光锥强行收口，只能在终点 $u = 1$ 处再外挂一顶时间反演过去光锥 $I^-(1)$（$w = \pm(1 - u)$）取交集，生出分段折线包络与赤道导数跳变：

   $$
   w_\diamondsuit(u) \;=\; \min(u,\, 1 - u) \;=\; \frac{1}{2} - \left\lvert u - \frac{1}{2}\right\rvert, \qquad \Delta w_\diamondsuit'\!\left(\frac{1}{2}\right) \;=\; (-1) - (+1) \;=\; -2,
   $$

   在几何与物理上留下两道深重后遗症：

   - **当下赤道 $u = \frac{1}{2}$ 处凭空造出 $90^\circ$ 折角棱**：尽管 $\mathcal{B}_\Omega$ 在首尾两极 $u = 0, 1$ 与 $\pm 45^\circ$ 零光锥相切汇合，它在开区间 $u \in (0, 1)$ 尤其是当下赤道 $u = \frac{1}{2}$ 处实解析光滑（$\Delta w_+'(\frac{1}{2}) = 0$，**绝无任何赤道折痕**；对比 [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) 中以有理地标 $u = \frac{1}{4}, \frac{3}{4}$ 为圆心的太极 S 分界弧在 $u = \frac{1}{2}$ 处 $C^1$ 零折角公共竖直相切与零 $\pi$ 等弧长守恒！）；反观切线小菱形 $w_\diamondsuit(u)$ 却在 $u = \frac{1}{2}$ 处撞上一阶导数跳变 $\Delta w_\diamondsuit'(\frac{1}{2}) = -2$（$90^\circ$ 尖锐赤道折角环），这正是代数量子场论、全息纠缠楔与吉本斯—索洛杜欣引力作用量在余维 $2$ 赤道腰缝处遭遇紫外折角奇点与外挂海沃德角项的几何病根；

   - **$d = 1, 2, 3, 4$ 维切线耳朵体积虚胖切片积分（`NUM` + `手工推导`）**：固定单位因果跨度 $\tau = 1$（$x = u - \frac{1}{2} \in [-\frac{1}{2}, \frac{1}{2}]$，三角代换 $x = \frac{1}{\sqrt{2}}\sin\theta,\; \theta \in [-\frac{\pi}{4}, \frac{\pi}{4}]$），将圆弧半径 $w_+(\frac{1}{2} + x) = \sqrt{\frac{1}{2} - x^2} - \frac{1}{2}$ 逐维切片积分：

     $$
     \begin{aligned}
     A_{\mathcal{B},\mathrm{2D}} &= \int_{-1/2}^{1/2} 2\,w_+\!\left(\frac{1}{2}+x\right) dx = \frac{\pi}{4} - \frac{1}{2}, \\
     \operatorname{Vol}_3(\mathcal{B}_\Omega) &= \int_{-1/2}^{1/2} \pi\,w_+\!\left(\frac{1}{2}+x\right)^2 dx = \frac{\pi(10 - 3\pi)}{24}, \\
     \operatorname{Vol}_4\bigl(\mathcal{B}_\Omega^{(4)}\bigr) &= \int_{-1/2}^{1/2} \frac{4\pi}{3}\,w_+\!\left(\frac{1}{2}+x\right)^3 dx = \frac{\pi(9\pi - 28)}{48},
     \end{aligned}
     $$

     与外切平直因果菱形 $\diamondsuit$ 逐维对比，不可达“切线耳朵”虚胖区 $\diamondsuit \setminus \mathcal{B}_\Omega$ 随维数急剧膨胀，至四维时空竟将真实圆弧体积夸大逾 **$7.29$ 倍**：

| 时空维数与几何测度（单位因果跨度 $\tau = 1$） | 原初极小圆弧时空体 $\mathcal{B}_\Omega$ 精确闭式与数值 | 平直外切光锥小菱形 $\diamondsuit$ 精确闭式与数值 | 切线包络虚胖倍率 $\operatorname{Vol}(\diamondsuit)/\operatorname{Vol}(\mathcal{B}_\Omega)$ |
| :--- | :---: | :---: | :---: |
| **$d = 1$（赤道 $u = \frac{1}{2}$ 最大因果半宽）** | $w_+\!\bigl(\frac{1}{2}\bigr) = \frac{\sqrt{2}-1}{2} \approx 0.20710678$ | $w_\diamondsuit\!\bigl(\frac{1}{2}\bigr) = \frac{1}{2} = 0.50000000$ | $\sqrt{2} + 1 \approx \mathbf{2.41421356\times}$ |
| **$d = 2$（子午截面二维面积）** | $A_{\mathcal{B},\mathrm{2D}} = \frac{\pi}{4} - \frac{1}{2} \approx 0.28539816$ | $A_{\diamondsuit,\mathrm{2D}} = \frac{1}{2} = 0.50000000$ | $\frac{2}{\pi - 2} \approx \mathbf{1.75193839\times}$ |
| **$d = 3$（绕 $S^1$ 旋转三维纺锤体积）** | $\operatorname{Vol}_3(\mathcal{B}_\Omega) = \frac{\pi(10 - 3\pi)}{24} \approx 0.07529639$ | $\operatorname{Vol}_3(\diamondsuit) = \frac{\pi}{12} \approx 0.26179939$ | $\frac{2}{10 - 3\pi} \approx \mathbf{3.47691824\times}$ |
| **$d = 4$（绕 $S^2$ 旋转四维时空体积）** | $\operatorname{Vol}_4(\mathcal{B}_\Omega^{(4)}) = \frac{\pi(9\pi - 28)}{48} \approx 0.01795511$ | $\operatorname{Vol}_4(\diamondsuit^{(4)}) = \frac{\pi}{24} \approx 0.13089969$ | $\frac{2}{9\pi - 28} \approx \mathbf{7.29038638\times}$ |

::: {.viz src="dual-arc-spacetime-body-causal-diamond-sandbox" preset="flat-tangent-patch-and-causal-diamond-ears" height="540"}
**两步平直切线补丁、$90^\circ$ 赤道折角环与切线耳朵体积虚胖实验卡（`flat-tangent-patch-and-causal-diamond-ears`）。** 紫色原初极小圆弧时空体 $\mathcal{B}_\Omega$ 嵌于外切品红色平直 $45^\circ$ 光锥因果小菱形 $\diamondsuit$ 内部：对比 `u = 1/2` 处的青色光滑圆弧腰环（$\Delta w' = 0$）与品红色 $90^\circ$ 尖锐折角环（$\Delta w' = -2$）及品红色切线耳朵虚胖区 $\diamondsuit \setminus \mathcal{B}_\Omega$；拖动琥珀色插值手柄 $\lambda_{\mathrm{patch}} \in [0, 1]$ 可沿 $w_\lambda(u)$ 连续追踪腰半径与斜率跳变 `-2λ` 从 `0` 至 `-2`（绿色 `LEAN ✓` 锚定 [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null) 与 [`alexandrov_diamond_flat_volume`](lean:D5/S3/Geometry/Lorentz/CausalOrderWeylDeformation4D.alexandrov_diamond_flat_volume)）。
:::

---

## 30.4.4 彭罗斯共形钻石四角奇点、五维对照总表与认识论边界审计 {#sec-ch30-4-4}

把视野进一步拉大至全局时空结构，同样的“先摊平发散、再外打折角补丁”循环在宇宙学尺度上重演：传统广义相对论先假定平直闵可夫斯基时空无限延伸至 $(t, r) \to \infty$，随后不得不借反正切变换 $\arctan(t \pm r)$ 实施**彭罗斯—卡特共形紧化**（[@thm-ch30-causal-diamond-penrose-null-anchors] 第 4 款 [`minkowski_image_iff`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_image_iff)），将无限平直时空硬塞回一枚有限共形菱形 $\{R \ge 0,\; \lvert T\rvert + R < \pi\}$，代价是在三处边界尖角 $i^\pm = (\pm\pi, 0)$ 与 $i^0 = (0, \pi)$ 处共形因子坍缩归零（$\Omega = 0$，[`minkowski_three_corners`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_three_corners)）。

与此同时，在真空引力平面波（pp-波）弯曲背景中，纯外尔曲率聚焦又令轴向亚历山德罗夫因果菱形四维体积相对平直值 $\frac{\pi}{24}\tau^4$ 产生严格正超额（[§33.5](ch34-s24-interaction-sign-and-sagitta-composition.md) [@thm-ch34-vacuum-ppwave-weyl-focusing-and-diamond-volume]）。反观紧致无边三元流形 $\mathbb{T}_3 \cong S^3(1)$ 与其上的极小圆弧时空体 $\mathcal{B}_\Omega$，宇宙从一开始就是紧致闭合的圆弧流形——既无需先拉向无穷远再借超越函数 $\arctan$ 硬塞回钻石，也在赤道腰部与单纯内接缝上天然免除了余维 $2$ 人造折痕！

::: {.viz src="dual-arc-spacetime-body-causal-diamond-sandbox" preset="penrose-compactification-and-uv-seam-audit" height="540"}
**彭罗斯—卡特共形钻石尖角奇点对比紧致三元球无折角单纯闭合实验卡（`penrose-compactification-and-uv-seam-audit`）。** 同台对照品红色彭罗斯—卡特共形紧化菱形（在 $i^+, i^-, i^0$ 尖角处共形因子 $\Omega = 0$）与紫色紧致母球 $\mathbb{T}_3$ 上的极小圆弧时空体 $\mathcal{B}_\Omega$ 及墨色内部单纯剖分对消接缝（$d_2 F = 0 \iff \exists e,\, d_1 e = F$）；拨动琥珀色维数手柄切换 $d \in \{1, 2, 3, 4\}$ 共形图并在底部条带核对四档体积虚胖比 `2.4142×`–`7.2904×`（绿色 `LEAN ✓` 锚定 [`minkowski_image_iff`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_image_iff) 与 [`minkowski_three_corners`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_three_corners)，蓝色 `LEAN ✓ · 无公理` 锚定 [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）。
:::

我们将平直切线近似下的光锥因果小菱形 $\diamondsuit$ 与双圆弧原生闭合的极小圆弧时空体 $\mathcal{B}_\Omega$ 沿五条核心物理几何主轴总对账如下：

| 对照维度 | 光锥因果小菱形 $\diamondsuit$（两步平直切线双锥近似） | 原初极小圆弧时空体 $\mathcal{B}_\Omega$（双圆弧原生闭合） |
| :--- | :--- | :--- |
| **1. 几何生成机制** | 先在 $u=0$ 线性化为发散直线光锥 $I^+(0)$，再在 $u=1$ 硬扣反演光锥 $I^-(1)$ 取交 | 共轭极小圆弧对 $(\Gamma_+, \Gamma_-)$ 凭内禀有理曲率 $Q = \frac{1}{2}$ 自 `0` 分岔、于 `1` 自闭合 |
| **2. 当下赤道 $u = \frac{1}{2}$ 正则性** | 存在 $\Delta w_\diamondsuit'(\frac{1}{2}) = -2$ 的 **$90^\circ$ 尖锐折角环**，诱发余维 $2$ 紫外发散与外挂角项 | **$C^\omega$ 实解析光滑过腰**（$w_+'(\frac{1}{2}) = 0,\; \Delta w_+'(\frac{1}{2}) = 0,\; w_+''(\frac{1}{2}) = -\sqrt{2}$），零赤道折痕 |
| **3. 横向因果腰宽与四维体积** | 腰半宽 $\frac{1}{2}$，四维体积 $\frac{\pi}{24}\tau^4$，混入不可达切线耳朵 $\diamondsuit \setminus \mathcal{B}_\Omega$ | 腰半宽 $\frac{\sqrt{2}-1}{2}$，四维体积 $\frac{\pi(9\pi-28)}{48}\tau^4$（菱形在 $4\mathrm{D}$ 虚胖 **$7.2904\times$**） |
| **4. 双路径物理含义** | 平直切轴撕裂 $[1:0] \to \pm\infty$，绕极弧被误读为逆时反粒子；单线无体积 | 子午环优劣互补弧 $\Gamma_{\mathrm{in}}/\Gamma_{\mathrm{out}}$ 无缝闭合；共轭双弧对应 `ket/bra` 闭合时间路径与双缝干涉 |
| **5. 算术坐标基础** | 全局紧化需借超越函数 $\arctan(t \pm r)$ 与实连续统极限 | 纯有理弦斜率 $u(m) = \frac{1-m}{1+m^2}$、$w_\pm(m) = \pm\frac{m(1-m)}{1+m^2}$ 与凯莱对合 $\widetilde{m} = \frac{1-m}{1+m} \in \mathbb{Q}$ |

::: {.remark #rem-ch30-dual-arc-causal-diamond-literature title="因果菱形、共形紧化与闭合时间路径的文献脉络及四层认识论审计（文献结果 / OPEN）"}
**文献结果，未在本书形式化（兼列开放问题边界）。** 本节严格区分以下四个认识论层级：

1. **机器验证的 Lean 4 内核定理锚点**：在所钉 `trureturing@dev` 提交 `28e90e93ca2f` 的 Lean 4 内核测量下，[@thm-ch30-dual-arc-omega-axiom-free-anchors] 收录的八条纯 `OmegaMath` 定理官方 `declarations[].axioms = []` 且 `strict_omega.axioms = []`（蓝色 `LEAN ✓ · 无公理`）；[@thm-ch30-causal-diamond-penrose-null-anchors] 收录的八条冻结定理中，`OmegaCircleClosure` 与 `OmegaBargmannHaarHecke` 三条在官方端仅记 `["propext"]`、严格端为 `[]`，三条四维洛伦兹几何定理显式记录 `["Classical.choice", "Quot.sound", "propext"]`，其余两条历史记录未写入 `axioms` 字段并以标准三公理 `{propext, Classical.choice, Quot.sound}` 为许可上界，统一佩戴绿色 `LEAN ✓` 徽章。

2. **相对论因果菱形、全息纠缠与闭合时间路径经典文献（`文献结果`，超出上述引理的部分未在本书形式化）**：
   - 因果偏序重构流形拓扑与小因果菱形体积曲率及折角项：A. D. Alexandrov（*Ann. Mat. Pura Appl.* **76**, 1967）、J. Myrheim（CERN TH-2538, 1978）、G. W. Gibbons & S. N. Solodukhin（*Phys. Lett. B* **649**, 317, 2007）以及离散因果集纲领 L. Bombelli, J. Lee, D. Meyer & R. D. Sorkin（*Phys. Rev. Lett.* **59**, 521, 1987）；
   - 共形紧化、双锥局域代数与真空纠缠平衡：R. Penrose（*Phys. Rev. Lett.* **10**, 66, 1963；*Proc. R. Soc. Lond. A* **284**, 159, 1965）、B. Carter（*Phys. Rev.* **141**, 1242, 1966）、R. Haag & D. Kastler（*J. Math. Phys.* **5**, 848, 1964）、P. D. Hislop & R. Longo（*Commun. Math. Phys.* **84**, 71, 1982）及 T. Jacobson（*Phys. Rev. Lett.* **116**, 201101, 2016）；
   - 逆时反粒子、超前吸收体、闭合时间路径与时间双缝干涉：E. C. G. Stueckelberg（*Helv. Phys. Acta* **14**, 588, 1941）& R. P. Feynman（*Phys. Rev.* **76**, 749, 1949）、J. A. Wheeler & R. P. Feynman（*Rev. Mod. Phys.* **17**, 157, 1945）、J. Schwinger（*J. Math. Phys.* **2**, 407, 1961）& L. V. Keldysh（*Zh. Eksp. Teor. Fiz.* **47**, 1515, 1964）以及 N. F. Ramsey（*Phys. Rev.* **78**, 695, 1950）。

3. **精确有理代数恒等式与 $d = 1\dots 4$ 积分对账（`手工推导` / `NUM`）**：二次型 $Q = \frac{1}{2}$ 双圆弧方程、有理弦斜率参数化与凯莱对合镜像律、[@ex-ch30-rational-cayley-arc-pairs] 五行有理对账表，以及 $d = 1, 2, 3, 4$ 维体积闭式与虚胖倍率表（`2.4142×`、`1.7519×`、`3.4769×`、`7.2904×`）均为精确代数推导或可复现数值积分。

4. **原初时空体模型与未决前沿边界（`MODEL` / `OPEN`）**：以 $\mathcal{B}_\Omega$ 作为时空原胞并将 $\diamondsuit$ 诊断为两步切线外切包络属本书统一几何模型（`MODEL`）；不预设连续伪黎曼度规而从离散比较网络严格涌现四维洛伦兹自旋-$2$ 引力动力学及视界幺正演化仍保持 `OPEN`（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）。
:::

至此，第三十章从空间内割弦隧穿、虚盲区阿秒双缝、旋子圆弧微积分一路收束至原初极小圆弧时空体 $\mathcal{B}_\Omega$，将平直切线在空间、导数与因果菱形上留下的三百年折痕一举抚平！

更奇妙的是，这座 `0 ⇉ 1/2 ⇉ 1` 双圆弧跨赤道等宽自对偶结构，即将原封不动地在[第三十一章](ch31-arc-calculus-and-riemann-hypothesis.md)（尤见收官节[§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)）的算术宇宙中再度奏响——在那里，当下赤道 $u = \frac{1}{2}$ 化身为完备黎曼函数反射对称 $\xi(s) = \xi(1 - s)$ 的**临界脊线 $\operatorname{Re}(s) = \frac{1}{2}$**，而过去—未来共轭双圆弧的等幅锁相与 $m$ 步拉锯平衡，恰恰锁定了素数极小圆弧路径积分与因果腔体零折角闭合的赤道谱守恒条件！

请先在下方完整交互实验室中亲手探索 `OMEGA//DIAMOND-ARC` 的五张递进实验卡，随后步入收官节[§30.5](ch30-s05-minimal-arc-rational-path-integral-and-volume-clock-duality.md#sec-ch30-minimal-arc-rational-path-integral-and-volume-clock-duality)，在原初极小圆弧时空体 $\mathcal{B}_\Omega$ 的肚腹内部全面展开无超越数有理路径束求和、区域固有时流速分异、空间体积—时钟流速双向反比互生律、横向球面月牙几何相位与“空间—观察者—时间”选择切割闭环！

::: {.viz src="dual-arc-spacetime-body-causal-diamond-sandbox" height="620"}
**原初极小圆弧时空体 $\mathcal{B}_\Omega$ 与光锥因果小菱形 $\diamondsuit$ 切线包络解构完整交互实验室（`dual-arc-spacetime-body-causal-diamond-sandbox`，`OMEGA//DIAMOND-ARC`）。** 自由切换双透镜并遍历全部五张递进实验卡——从有理子午环 $\mathbb{QP}^1$ 优劣双弧、`0 ⇉ 1/2 ⇉ 1` 共轭双弧纺锤体积、纯有理凯莱斜率对合点对，直抵两步平直切线补丁的四维 $7.29\times$ 切线耳朵虚胖与彭罗斯共形钻石尖角审计（紫色绘制三维极小圆弧时空体 $\mathcal{B}_\Omega$ 与母球 $\mathbb{T}_3$，青色绘制前向弧 $\Gamma_+$、内部因果短弧 $\Gamma_{\mathrm{in}}$、`u = 1/2` 光滑腰环与精确有理凯莱共轭对，品红色标示共轭回波弧 $\Gamma_-$、绕视界长弧 $\Gamma_{\mathrm{out}}$、外切平直 $45^\circ$ 光锥小菱形 $\diamondsuit$、`u = 1/2` 处 $90^\circ$ 折角环 $\Delta w' = -2$ 及不可达切线耳朵虚胖区 $\diamondsuit \setminus \mathcal{B}_\Omega$，墨色绘制轴向基线与成对相消的内部单纯接缝，琥珀色严格标示激活控件与舞台投影手柄，红色严格专用于右栏依据面板与原理抽屉内的 `OPEN` 开放问题徽章，蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 徽章分别锚定八条零公理定理与八条通用冻结定理）。
:::
