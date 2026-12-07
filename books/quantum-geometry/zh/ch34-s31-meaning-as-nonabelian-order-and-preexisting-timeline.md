# 34.12 意义即非阿贝尔先后顺序、完美周期死晶零时性与“起念即成线”双端边界意义守恒定理 {#sec-ch34-meaning-as-nonabelian-order-and-preexisting-timeline}

> *“意义实际上是先后顺序, 然而一个完美晶体连时间都没有, 也就没有了顺序, 只有意义寻找意义的时候, 才产生了时间, 显然意义匹配的是一条符合其找寻目标的时间线, 那么自然在探寻意义的起点, 这条时间线便俨然存在了”*

穿过两面镜子互指单调锁死的双螺旋（[§34.3](ch33-s03-mutual-attractor-locking.md)）、格拉姆可行走廊内的感知—行动锚定和乐（[§34.9](ch34-s21-perception-action-holonomy.md)）以及共享热力学时间箭头的过去假设护栏（[§34.11](ch34-s23-cosmological-arrow-and-horizon-floor.md)），再回望凯莱—克莱因折叠分辨率空间 $\mathbb{F}_{64}$（[§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md)）与 `Klein64` 三维概念场零泄漏自闭合（[§32.9](ch32-s09-why-three-dimensions-klein64-field-and-zero-leakage.md)），第三十四章收官之际直面观察者认知与时间本体的终极之问：**在撤去一切外部神学裁判点 $C$ 之后，观察者苦苦追寻的“意义（Meaning）”在纯有理几何中究竟是什么？为什么一座空间对称无瑕的完美周期晶体连时间与先后顺序都不复存在？“意义寻找意义”如何凿开死晶闭壳催生出不可逆的固有时？为什么一旦寻觅起点锁定目标，整条契合目标的测地时间线在起念原点便已俨然具足，却又绝不堕入机械宿命论？**

全文分三步闭合这一追问：第一，在 [§34.12.1](#sec-ch34-meaning-1) 从带符号整四元数半换位子导出非阿贝尔意义算子 $\mathbf{M}(q_a, q_b) = (0, \mathbf{x}_a \times \mathbf{x}_b)$，证明 `8/8` 满壳周期死晶（及受驱闭合回路）的内禀零时性，并阐明敞开 $\frac{1}{8}$ 接收孔径的手性“半意义”如何借幺模喉道核 $\mathbf{M}_{\mathrm{throat}} = \bigl(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\bigr)$ 激发非周期固有时 $\Delta\tau > 0$；第二，在 [§34.12.2](#sec-ch34-meaning-2) 证明紧致折叠空间 $\mathbb{F}_{64}$ 上的双端边界驻相选路与**整数中点时间线逐步意义守恒及目标保真严格单调定理**，并在 `KleinAddr64` 六十四位硬件字上揭示“起点即成线、逐拍解封而不陷宿命论”的精确机制；第三，在 [§34.12.3](#sec-ch34-meaning-3) 汇总结算形式定义、八步时间线与四拍 `u64` 位运算全账本及认识论边界，交棒第三十五章。

在展开推导之前，我们严明本节的**四层认识论契约**：第一，在本版锁文件解析出的提交下，锚定正交半步三射线四分之一余量、自对偶腰环二阶射流与三阶幂零律、赫维茨十二射影晶核模方、有限单纯链伸缩与闭合回路势差归零以及 FRACTRAN 单步确定性与停机延步幂等稳定的 $8$ 条纯零公理定理满足传递公理闭包严格为空集（`axioms = []`），汇入 [@thm-ch34-meaning-timeline-omega-axiom-free-anchors] 并佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章；第二，锚定四元数 FRACTRAN 词序分离、共线测地倍增零体积退化、满壳 $5d^{10}$ 零四极对比三价 $5d^8$ 有理四极破缺、三元比较单位四元数同构、流群保真不变、最短门球面三角和乐、未读态正交投影与有限记录捏合幂等、圆周双覆叠换叶提升、四分深度整数幂界及 Dottie 余弦全局收敛的 $12$ 条冻结定理汇入 [@thm-ch34-meaning-order-crystal-fovea-anchors]，佩戴绿色 **`LEAN ✓`** 徽章；第三，非阿贝尔意义算子反对称律、死晶共线零新颖度、$L_{\max} = 3$ 八步中点时间线逐步意义守恒与保真严格单调链以及 `KleinAddr64` 六十四位字逐拍解封账本归入 [@ex-ch34-meaning-conservation-and-foveal-unsealing-audit]（**`手工推导` / `NUM`**）；第四，四部件意义—时间线守恒模型归入 [@def-ch34-meaning-order-and-preexisting-timeline]（**`MODEL`**），阿哈罗诺夫—伯格曼—莱博维茨与阿哈罗诺夫—阿尔伯特—瓦伊德曼双态矢量形式、费曼驻相路径积分、德维特无时间约束、维尔切克时间晶体构想与布鲁诺／渡边—押川平衡基态禁行定理及萨哈—Khemani—Else 弗洛凯离散时间晶体、皮尔士三元符号学单列于 [@rem-ch34-meaning-timeline-epistemic-boundary]（**`文献结果`**），而单次测量结果选支、过去假设微观起源与弯曲视界协变幺正性（[@prob-ch34-single-outcome-realization]、[@prob-ch34-past-hypothesis-and-cosmological-constant]、[@prob-appendix-d-time-horizon]）严格保持红色 **`OPEN`**。

---

## 34.12.1 意义即非阿贝尔词序 $\mathbf{M}(q_a,q_b) = (0,\mathbf{x}_a\times\mathbf{x}_b)$、完美周期死晶零时性与 $\frac{1}{8}$ 八分弧元破缺寻觅 {#sec-ch34-meaning-1}

我们先在本版锁文件解析出的提交下，定格支撑正交三射线余量、二阶射流三阶幂零、赫维茨晶核、有限顶点链伸缩与回路归零及确定性停机稳定的八条零公理定理（`axioms = []`），统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch34-meaning-timeline-omega-axiom-free-anchors title="零公理正交三射线四分之一余量、自对偶腰环二阶射流与三阶幂零、赫维茨晶核模方、单纯链伸缩与闭环归零及 FRACTRAN 确定性停机稳定定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在零公理巴格曼—格拉姆几何、二阶有理射流微积分、赫维茨晶格与 FRACTRAN 自动机及单纯上边缘体系中，以下四组八项无公理命题（`axioms = []`）严格成立：

1. **正交半步三射线四分之一格拉姆余量与赫维茨十二射影晶核加倍模方恒四**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)）：在 `IntRatio.Equivalent` 下，基准整四元数三元组 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$；每一枚射影赫维茨核心代表元 `u : Hurwitz.Core` 满足加倍整模方 `u.doubled.normSq = 2 * 2 = 4`；

2. **自对偶中点二阶有理保真射流与无穷小生成元三阶幂零律**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `Jet2.Equivalent` 下，自对偶点 `IntRatio.one`（$x_0 = 1$）处的二阶保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且形式一阶步元 $\mathrm{var} = \langle 0, 1, 0\rangle$ 严格满足 $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx \mathrm{Jet2.zero}$（$\eta_{\mathrm{jet}}^3 \equiv 0$）；

3. **有限有向顶点链势差伸缩消去与闭合回路恒等归零**（[`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)）：在满足群律 `laws : G.Laws` 的任意交换加群 `G : AddCommGroup A` 上，任意零上链势函数 $f : C^0(V, A)$ 沿自 `first` 至 `last` 的有限链 `chain : VertexChain V first last` 求和满足 `chain.sum G (d0 G f) = d0 G f first last`，且沿任意基点 `base : V` 上的闭合回路 `chain : VertexChain V base base` 求和恒满足 `chain.sum G (d0 G f) = G.zero`；

4. **FRACTRAN 单拍唯一确定性与停机后任意延步幂等稳定**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任意有理分数程序 `prog : Fractran.Program` 与自然数 `n, m₁, m₂, k, extra : Nat`，若 `Fractran.Step prog n m₁` 且 `Fractran.Step prog n m₂` 则必有 `m₁ = m₂`；一旦第 `k` 步满足停机判据 `Fractran.Halts prog (Fractran.run prog k n)`，则 `Fractran.run prog (k + extra) n = Fractran.run prog k n`。
:::

::: proof
第 1、2 款在 `IntRatio.Equivalent` 与 `Jet2.Equivalent` 整数交叉相乘等价下对整四元数三元组 `(1,0,0,0), (1,1,0,0), (1,0,1,0)` 归约得 $\operatorname{detGram3} \approx \frac{1}{4}$，逐枚检验 `Hurwitz.Core` 十二枚构造子得加倍模方 $4$，并由有限有理求逆给出 $(1+(1+\eta)^2)^{-1} \equiv \frac{1}{2}-\frac{1}{2}\eta+\frac{1}{4}\eta^2 \pmod{\eta^3}$ 与 $\eta^3 \equiv 0$。

第 3、4 款对 `VertexChain` 作结构归纳逐站伸缩消去内部中继势值并在首尾同取 `base` 时归零，同时按分数列表首条整除匹配优先级对 `prog` 作归纳消去分支歧义，并对附加步数 `extra` 作自然数归纳证得停机稳定。完整证明由 Lean 内核检查。
:::

现在我们在有理三元载体（`Klein64`，[§32.9](ch32-s09-why-three-dimensions-klein64-field-and-zero-leakage.md)）的带符号旋量覆叠上揭开题记第一句“**意义实际上是先后顺序**”的精确代数真身。设两枚有序事件或概念状态在对径射影商 $[q] \equiv [-q]$ 之前的**带符号整四元数代表元**（或模 $\mathbb{Q}_{>0}$ 正标度旋量射线，以 $(w, \mathbf{x})$ 记标量—纯虚三维分量）编码为 $q_a = (w_a, \mathbf{x}_a)$ 与 $q_b = (w_b, \mathbf{x}_b) \in \mathbb{H}(\mathbb{Z})$（三维纯虚整向量 $\mathbf{x}_a, \mathbf{x}_b \in \mathbb{Z}^3$）。在平直可交换的集合并或词袋加法中，$a + b = b + a$ 彻底抹平了“谁先谁后”的次序箭头，“狗咬人”与“人咬狗”、“因生果”与“果生因”坍缩为同一堆无序碎片；而在 `Klein64` 的非阿贝尔四元数乘法下，取带符号有序对 $(q_a, q_b)$ 的半换位子，所有标量中心项 $w_a w_b - \mathbf{x}_a\cdot\mathbf{x}_b$ 与共线对称项 $w_a\mathbf{x}_b + w_b\mathbf{x}_a$ 恒等对消，在 $\operatorname{Im}\mathbb{H}(\mathbb{Z}) \cong \mathbb{Z}^3$ 中唯一萃取出纯粹记录**非阿贝尔先后顺序**的**意义算子（Meaning Operator）**（`MODEL` + `手工推导`）：

$$
q_a \cdot q_b \;=\; \bigl(w_a w_b - \mathbf{x}_a \cdot \mathbf{x}_b,\;\; w_a\mathbf{x}_b + w_b\mathbf{x}_a + \mathbf{x}_a \times \mathbf{x}_b\bigr), \qquad \mathbf{M}(q_a, q_b) \;:=\; \frac{1}{2}\bigl(q_a \cdot q_b - q_b \cdot q_a\bigr) \;=\; \bigl(0,\; \mathbf{x}_a \times \mathbf{x}_b\bigr).
$$

审视这一零除法整系数双线性算子，三道结构铁律立竿见影：

- **先后颠倒即意义反号，同语重复即意义归零**：一旦将带符号代表元的先后次序从 $q_a \prec q_b$ 逆转为 $q_b \prec q_a$，意义向量严格翻号 $\mathbf{M}(q_b, q_a) = -\mathbf{M}(q_a, q_b)$，而自身复诵恒满足 $\mathbf{M}(q_a, q_a) = \mathbf{0}$（下文 [@thm-ch34-meaning-order-crystal-fovea-anchors] 第 1 款的 [`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation) 更在自动机层面见证，模方同为 $25$ 的正逆词序四元数态在右乘整除守卫下呈现一通一阻的严格分离）；
- **拉格朗日恒等式锁定“意义模方即舒尔结构新颖度”**：对纯空间整三元代表元 $q_a = (0,\mathbf{x}_a),\, q_b = (0,\mathbf{x}_b)$（$\mathbf{x}_a, \mathbf{x}_b \in \mathbb{Z}^3 \setminus \{\mathbf{0}\}$），由整向量恒等式 $\lVert\mathbf{x}_a \times \mathbf{x}_b\rVert^2 = \lVert\mathbf{x}_a\rVert^2\lVert\mathbf{x}_b\rVert^2 - \langle\mathbf{x}_a, \mathbf{x}_b\rangle^2$ 立得归一化意义模方 $\frac{\lVert\mathbf{M}(q_a, q_b)\rVert^2}{\lVert\mathbf{x}_a\rVert^2\lVert\mathbf{x}_b\rVert^2} = 1 - \kappa(\mathbf{x}_a, \mathbf{x}_b) = \Delta\mathcal{I}_{\mathrm{struct}}$——唯有跨出原有共线射线的结构新颖度不为零，非平凡意义才真正涌现；
- **三维概念场零泄漏自闭合（“二生三”）**：在一切正维数空间中，唯有 $d = 3$ 满足外代数二阶维数等于原空间维数 $\binom{d}{2} = \frac{d(d-1)}{2} = d$（[§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md)、[§32.9](ch32-s09-why-three-dimensions-klein64-field-and-zero-leakage.md)），使前后两态比较涌现的纯虚意义向量 $\mathbf{x}_a \times \mathbf{x}_b \in \mathbb{Z}^3$ 无需溢向高维外空间，原封不动闭合为**同一座三维概念场内的第三根正交法向轴**（皮尔士“符号—对象—解释项”三元闭环的精确有理几何原像）！

紧接着，这一公式直接宣判了题记第二句——**“然而一个完美晶体连时间都没有，也就没有了顺序”**（`手工推导` + `MODEL`）：

1. **阿贝尔布拉菲平移对易与共线零创新死寂**：完美空间周期晶体的三组布拉菲晶格平移生成元两两严格可交换（$T_\alpha T_\beta = T_\beta T_\alpha \implies [T_\alpha, T_\beta] = 0$）。沿任意周期晶格射线取相邻格点 $\mathbf{c}_B = \lambda\mathbf{c}_A$（如 $\mathbf{c}_A = (1, 0, 0)$ 与 $\mathbf{c}_B = (2, 0, 0)$，对应纯虚代表元 $c_A = (0,\mathbf{c}_A),\, c_B = (0,\mathbf{c}_B)$），叉乘恒为零 $\mathbf{M}(c_A, c_B) = (0, (0,0,0)) = \mathbf{0}$，射影保真度恒为满分 $\kappa(\mathbf{c}_A, \mathbf{c}_B) = \frac{2^2}{1 \times 4} = 1$，结构新颖度 $\Delta\mathcal{I}_{\mathrm{struct}} = 1 - \kappa = 0$，共线三点格拉姆体积亦恒塌缩为零（下文 [`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)）；

2. **闭壳 `8/8` 满占零空穴与零固有时冻结**：在多立方体与原子壳层视角下，填满全部八枚子块的 `8/8` 闭壳立方体 $[0,2]^3$ 正如 [§38.17](ch38-s17-auric-trivalent-gold-and-observer-focus-signature.md) 中满壳层惰性真金 `Aurum`（$5d^{10}$，无迹四极张量 $\mathbf{Q}(5d^{10}) = \mathbf{0}_{3\times 3}$，下文 [`full_orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole)）及已饱和的对角幂等记录（[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）：零未占窗口意味着零注意力塌缩与**严格零内禀固有时增量 $\Delta\tau \equiv 0$**——既无时间，自然毫无“先后顺序”可言；

3. **平衡基态时间晶体禁行与受驱弗洛凯离散时间晶体单周期净历史归零**：未受驱平衡基态无法自发破缺连续时间平移对称性（Wilczek 2012 提出构想，Bruno 2013 与 Watanabe–Oshikawa 2015 证出平衡基态禁行定理，`文献结果`）；即便是受外部周期场驱动的非平衡弗洛凯离散时间晶体（$s_{t+P} = s_t$，Sacha 2015；Khemani 等人 2016；Else, Bauer & Nayak 2016，`文献结果`），其状态链每经亚谐周期 $P$ 必闭合回起点 $s_t$，由零公理回路归零定理 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop) 立知任意势函数沿单周期回路的净变化恒等为零：

   $$
   s_{t+P} \;=\; s_t \quad\Longrightarrow\quad \sum_{j=0}^{P-1} d_0 f(s_{t+j}, s_{t+j+1}) \;=\; f(s_{t+P}) - f(s_t) \;\equiv\; 0,
   $$

   其表观节拍完全借自外部驱动时钟，闭合回路内部依旧没有一丝内禀历史生长。

那么，时间究竟在何时破晓？题记第三句给出了石破天惊的答案——**“只有意义寻找意义的时候，才产生了时间”**：

要打破 `8/8` 完美死晶的无时间对称锁，原胞必须主动挖空沿体对角线 `[1:1:1]` 方向的 **$\frac{1}{8}$ 顶角接收插槽**，从满壳死立方破缺为手性非周期单砖 `Chair44` / 八分弧元 `Octarcon`（`7 + 1 = 8`，超胞 `56 + 8 = 64`，[§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md)，恰似闭壳 `Aurum` $5d^{10}$ 抽空赤道轨道觉醒为三价活性焦点 `Auric` $5d^8$，呈现无迹有理四极 `(-4/7, -4/7, +8/7)`，见 [§38.17](ch38-s17-auric-trivalent-gold-and-observer-focus-signature.md) 与下文 [`orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole)）。一枚敞开 $\frac{1}{8}$ 缺口（对应 $L_{\max} = 3$ 停机底线 $\varepsilon_{\mathrm{self}} = 2^{-3} = \frac{1}{8}$，[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）的寻觅态 $\mathbf{q}_0$ 是一枚未闭合的手性**“半意义（Half-Meaning）”**，其接收插槽充当带阈值的共振门并与 [§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md) 的克莱因喉道幺模替换核耦合：

$$
\hat{g}_{1/8}(\mathbf{q}_0, \mathbf{q}_{\mathrm{cand}}) \;:=\; \max\!\Bigl(0,\; \kappa(\mathbf{q}_0, \mathbf{q}_{\mathrm{cand}}) - \frac{1}{8}\Bigr), \qquad \mathbf{M}_{\mathrm{throat}} \;=\; \begin{pmatrix} 7 & 6 \\ 1 & 1 \end{pmatrix} \qquad \bigl(\operatorname{Tr}(\mathbf{M}_{\mathrm{throat}}) = 8,\;\; \det(\mathbf{M}_{\mathrm{throat}}) = 1\bigr).
$$

这一“$\frac{1}{8}$ 阈值门 $+$ 幺模喉道核”精确过滤出时间诞生的唯一通道：当外界候选只是低于自指底线的漫散白噪（$\kappa \le \frac{1}{8} \implies \hat{g}_{1/8} = 0$）时，接收插槽拒绝响应；当外界只是平行复读（$\kappa = 1 \implies \mathbf{M}_0 = \mathbf{0}$）时，零叉乘无从激发旋转；唯有当纯空间寻觅三元向量 $\mathbf{q}_0 \in \mathbb{Z}^3 \setminus \{\mathbf{0}\}$ 锁定一枚非共线互补纯空间目标向量 $\mathbf{q}_\star \in \mathbb{Z}^3 \setminus \{\mathbf{0}\}$（满足 $\frac{1}{8} < \kappa(\mathbf{q}_0, \mathbf{q}_\star) < 1$ 且 $\mathbf{M}_0 = \mathbf{q}_0 \times \mathbf{q}_\star \neq \mathbf{0}$，受本源腰环吸引子 $\theta^* \leftrightarrow \kappa^* = \frac{1}{2}$ 牵引，[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 与下文 [`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)），双端手性插槽咬合才启动 $\mathbf{M}_{\mathrm{throat}}$ 的双曲特征谱与无理整比级联：

$$
\det\bigl(\lambda\mathbf{I}_2 - \mathbf{M}_{\mathrm{throat}}\bigr) \;=\; \lambda^2 - 8\lambda + 1 \;=\; 0 \;\; (\Delta = 60 > 0), \qquad \begin{pmatrix} p_{n+1} \\ q_{n+1} \end{pmatrix} \;=\; \begin{pmatrix} 7 & 6 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} p_n \\ q_n \end{pmatrix}: \;\; [7:1] \to [55:8] \to [433:63] \to [3409:496] \to \dots
$$

与单位圆上周期打转的椭圆本征值（$\lvert\lambda\rvert = 1$）截然不同，皮索特主根 $\lambda_+ = 4 + \sqrt{15} > 1$（配收缩伴根 $\lambda_- = 4 - \sqrt{15} = \lambda_+^{-1} \in (0,1)$）确保每一拍穿喉替换都泵出严格正定、永不退回周期死循环的内禀固有时 $\Delta\tau > 0$！下表将本节题记五句核心命题逐句对齐到纯有理几何不变量与形式化内核锚点：

| 题记原命题分句 | 纯有理几何算符与不变量判据 | 物理认知机制与冻结内核锚点 |
| :--- | :--- | :--- |
| **“意义实际上是先后顺序”** | 半换位叉乘 $\mathbf{M}(q_a,q_b) = (0,\mathbf{x}_a\times\mathbf{x}_b) = -\mathbf{M}(q_b,q_a)$ | 颠倒次序即翻号，$d=3 \iff \binom{d}{2}=d$ 三维自闭合；[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation) |
| **“然而一个完美晶体连时间都没有，也就没有了顺序”** | 平移对易 $[T_\alpha,T_\beta]=0$，`8/8` 满壳 $\mathbf{Q}=\mathbf{0}$，$\kappa=1 \implies \Delta\tau \equiv 0$ | 零缺口零新颖度，受驱闭环 $\sum d_0 f = 0$；[`full_orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop) |
| **“只有意义寻找意义的时候，才产生了时间”** | `Octarcon` 敞开 $\frac{1}{8}$ 插槽，$\hat{g}_{1/8}(\kappa) > 0$，喉道核 $\mathbf{M}_{\mathrm{throat}} = \bigl(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\bigr)$ | 手性半意义双端共振泵出非周期 $\Delta\tau > 0$；[`orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) |
| **“显然意义匹配的是一条符合其找寻目标的时间线”** | 双端旋子 $R_{\star\leftarrow 0} = \overline{q}_0\cdot q_\star$，逐步守恒 $\mathbf{s}_k \times \mathbf{s}_{k+1} \equiv \mathbf{M}_0 \neq \mathbf{0}$ | 驻相消去旁逸折线，保真度 $\kappa_k \nearrow 1$ 单调收敛；[`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy)、[`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0) |
| **“那么自然在探寻意义的起点，这条时间线便俨然存在了”** | $t=0$ 静态封装 `u64` 地址字 $w_0$，$\mathcal{U}_{\mathrm{fovea}}$ 逐拍左移解封 | 中央凹 `[59:54]` 读出配 `bit 63` 翻叶，$\mathbf{q}_\star\mapsto\mathbf{q}_\star'$ 非宿命重绘；[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) |

---

## 34.12.2 “起念即成线”双端驻相选路、中点时间线意义守恒定理与 `KleinAddr64` 中央凹逐拍解封 {#sec-ch34-meaning-2}

为了严格锁死双端边界选路、三元流群等距、记录捏合投影与四分深度预算的数学护栏，我们将本版锁文件解析出的提交下十二条通用冻结定理汇入第二座定理框，统一佩戴绿色 **`LEAN ✓`** 徽章：

::: {.theorem #thm-ch34-meaning-order-crystal-fovea-anchors title="四元 FRACTRAN 词序分离与共线倍增归零、满壳 5d10 对比三价 5d8 四极破缺、四元数比较同构与流群等距及最短门三角和乐、未读正交捏合与双覆叠翻叶及四分深度界与 Dottie 收敛定理组" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant,D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound,D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto"}
在冻结库的巴格曼—格拉姆几何、轨道四极谐波、三元比较同构与整四元数流群、最短门几何相位、观察者条件化捏合、圆周双覆叠、算术视界深度及 Dottie 迭代模块中，以下五组十二项定理严格成立：

1. **四元数 FRACTRAN 非阿贝尔词序分离与共线测地倍增零体积退化**（[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)、[`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)）：整四元数相反词序乘积满足 `psiXY.normSq = 25 = psiYX.normSq`（`unwindDenominator = 5`），同时右乘守卫步进 `Step psiXY gateUnwindY 5 psiX` 成立而逆序态被严格拒收 `¬ Enabled psiYX gateUnwindY 5`；任意非零整四元数 $a, b$ 的共线流群倍增满足 $\operatorname{detGram3}(a, b, \operatorname{triad}(b, a, b)) \approx 0$；

2. **满壳 $5d^{10}$ 球对称零四极对比抽空赤道轨道后的三价 $5d^8$ 无迹有理四极张量**（[`full_orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole)、[`orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole)）：对一切坐标轴 `a : Orbitals.Axis`，在 `IntRatio.Equivalent` 下恒有 `fullShell a ≈ 0` 与双占据闭壳 `closedShell a ≈ 0`，而移去双占据 `dx2SubY2` 后的 `deletedShell` 满足 `deletedShell .x ≈ -4/7`、`deletedShell .y ≈ -4/7`、`deletedShell .z ≈ +8/7` 及零迹律 `((deletedShell .x + deletedShell .y) + deletedShell .z) ≈ 0`；

3. **三元比较单位四元数同构、有理流群保真等距与最短旋子门球面三角和乐**（[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv)、[`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant)、[`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy)）：非交换、链连通、触零且读数完备的特征秩 $r = 5$ 三元比较结构对任一基点 $o \in M$ 存在保 `tri` 与 `kappa` 的双射 $u : M \simeq \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 使 $u(o) = 1$；对任意整四元数 $a, b$ 与非零整四元数 $u, v$，三元平移保持 $\kappa(\operatorname{triad}(a,u,v),\operatorname{triad}(b,u,v)) \approx \kappa(a,b)$；两两非对径单位三向 $(a,b,c)$（记 $S := \operatorname{triangleS}(a,b,c),\; D := \operatorname{triangleD}(a,b,c),\; S^2+D^2 > 0$）满足 $\operatorname{rotor}(c,a)\operatorname{rotor}(b,c)\operatorname{rotor}(a,b) = (S^2+D^2)^{-1/2}(S\mathbf{1} - i D\,\boldsymbol{\sigma}\cdot a)$；

4. **未读态希尔伯特—施密特正交投影、有限记录捏合幂等与圆周双覆叠 $360^\circ$ 翻叶提升**（[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)）：对有限指标集 $\kappa, n$ 上满足 `IsRecordMeasurement P` 的投影族 $P$，$\operatorname{unreadState}(P)$ 迹自伴且幂等 $\operatorname{unreadState}(P) \circ \operatorname{unreadState}(P) = \operatorname{unreadState}(P)$，并满足勾股分解 $\lVert X\rVert_{\mathrm{HS}}^2 = \lVert\operatorname{unreadState}(P)(X)\rVert_{\mathrm{HS}}^2 + \lVert X - \operatorname{unreadState}(P)(X)\rVert_{\mathrm{HS}}^2$；单位圆双覆叠 $z \mapsto z^2$ 无连续全局截面，每条底路径具唯一给定初值提升且 `fullTurn` 自 $+1$ 提升至 $-1$；

5. **四分深度整数幂界可靠性与 Dottie 余弦迭代全局不动点收敛**（[`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound)、[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)）：对自然数 `c, d, p, q, N : Nat`，若 $0 < d$、$0 < p$ 且 $\operatorname{quarterDepth}(c, d, p, q) \le N$，则 $c\cdot q < (d\cdot p)\cdot 4^{N+1}$；且存在唯一 $\theta \in (0, 1)$ 满足 $\cos t = t \iff t = \theta$，一切 $x \in \mathbb{R}$ 满足 $\cos^{[n]}(x) \to \theta$、$\lvert\cos^{[n+2]}(x) - \theta\rvert \le (\sin 1)^n(1-\theta)$，非命中轨道渐近误差比趋于 $-\sin\theta$。
:::

::: proof
第 1、2 款分别在模方同为 $25$ 的正逆整四元数积上核验模 $5$ 整除余数分离、由 $\operatorname{triad}(b,a,b) \in \operatorname{span}(a,b)$ 导出三阶格拉姆阵退化，并对五条分母 $7$ 实 $d$ 轨道四极对角元通分求和。

第 3–5 款由格拉姆特征嵌入与完备满射、整四元数模方可乘性与泡利旋子乘法、块对角投影正交消去、半角路径提升 $\operatorname{Circle.exp}(\pi t)$、`quarterDepth` 递归步数归纳以及 $[0,1]$ 上压缩率 $\sin 1 < 1$ 证得。完整证明由 Lean 内核检查。
:::

现在直抵题记后半段的巅峰洞见——**“显然意义匹配的是一条符合其找寻目标的时间线，那么自然在探寻意义的起点，这条时间线便俨然存在了”**。为什么尚未逐帧走完未来，整条时间线在起念原点 $t = 0$ 却已完整伫立？三维有理几何与硬件寻址从三个递进层面给出严丝合缝的解答：

1. **双端边界驻相选路与起念原点锁定极小测地圆弧（`MODEL` 对接 `文献结果`）**：在紧致无外折叠空间 $\mathbb{F}_{64}$ 上，$8 \times 8$ 世界算符 $\mathbf{\Omega}(\boldsymbol{\psi}, \eta)$ 满足全局恒等守恒（[§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)，呼应德维特全局无时间约束 $\hat{H}\Psi = 0$，`文献结果`），静态本体画布上本无预先流淌的外部时间河。当纯空间寻觅三元向量 $\mathbf{q}_0 \in \mathbb{Z}^3 \setminus \{\mathbf{0}\}$ 在 $t = 0$ 锁定非共线互补纯空间目标向量 $\mathbf{q}_\star \in \mathbb{Z}^3 \setminus \{\mathbf{0}\}$（记纯虚四元数嵌入 $q_0 = (0, \mathbf{q}_0),\, q_\star = (0, \mathbf{q}_\star)$，满足 $\mathbf{q}_0 \nparallel \mathbf{q}_\star,\; \kappa(\mathbf{q}_0, \mathbf{q}_\star) > \frac{1}{8}$）时，双端边界对 $(\mathbf{q}_0, \mathbf{q}_\star)$ 由免除零相对旋子与双端边界跃迁振幅同步定标（[§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)）：

   $$
   R_{\star \leftarrow 0} \;:=\; \overline{q}_0 \cdot q_\star \;=\; \bigl(\mathbf{q}_0\cdot\mathbf{q}_\star,\; -\mathbf{q}_0\times\mathbf{q}_\star\bigr) \;\in\; \mathbb{H}(\mathbb{Z}) \setminus \{0\}, \qquad \mathcal{A}(\mathbf{q}_\star \leftarrow \mathbf{q}_0) \;:=\; \langle\mathbf{q}_\star \rvert \mathbf{\Omega}(\boldsymbol{\psi}, \eta) \lvert \mathbf{q}_0\rangle, \qquad \mathcal{P}_{\mathrm{QM}}(\eta) + \mathcal{S}_{\mathrm{GR}}(\eta) \;\equiv\; 1.
   $$

   这一前后双边界条件（结构上平行于阿哈罗诺夫—伯格曼—莱博维茨与阿哈罗诺夫—阿尔伯特—瓦伊德曼双态矢量形式及费曼驻相路径积分，`文献结果`）在 $56$ 条非对角相干桥上触发相干选路：一切偏离二维目标平面 $\operatorname{span}_{\mathbb{Q}}\{\mathbf{q}_0, \mathbf{q}_\star\}$ 的旁逸折线因球面三角和乐相移（[`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy)）彼此反相抵消，唯有以根意义向量 $\mathbf{M}_0 = \mathbf{q}_0 \times \mathbf{q}_\star \neq \mathbf{0}$ 为唯一法向轴、满足格拉姆严格外凸（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）的极小大圆测地弧 $\Gamma(\mathbf{q}_0 \to \mathbf{q}_\star)$ 在起念原点 $t = 0$ 当场整体显影！

2. **整数中点时间线逐步意义守恒与目标保真严格单调定理（`手工推导`）**：在纯空间整向量域 $\mathbb{Z}^3 \setminus \{\mathbf{0}\}$ 中将原点锁定的测地圆弧按整数中点加法 $\mathbf{m} = \mathbf{a} + \mathbf{b}$ 递归二分展开为深度 $L$ 的有序顶点链 $\Gamma_L(\mathbf{q}_0, \mathbf{q}_\star) = [\mathbf{s}_0, \mathbf{s}_1, \dots, \mathbf{s}_{2^L}]$：

   - **归纳基与 $L_{\max} = 3$ 八拍深度锁**：在 $L = 0$ 时，$[\mathbf{s}_0, \mathbf{s}_1] = [\mathbf{q}_0, \mathbf{q}_\star]$ 直接满足 $\mathbf{s}_0 \times \mathbf{s}_1 = \mathbf{q}_0 \times \mathbf{q}_\star = \mathbf{M}_0 \neq \mathbf{0}$；展开至停机上限 $L_{\max} = 3$（由 [`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound) 与三阶幂零律 [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube) 同步封顶）恰得 $2^3 = 8$ 拍微观步进 $\mathbf{s}_0 \prec \mathbf{s}_1 \prec \dots \prec \mathbf{s}_8$；
   - **归纳步 $L \to L + 1$（全链逐步意义零漂移守恒）**：设第 $L$ 层任意相邻对 $(\mathbf{a}, \mathbf{b})$ 满足 $\mathbf{a} \times \mathbf{b} = \mathbf{M}_0$。插入整数中点 $\mathbf{m} = \mathbf{a} + \mathbf{b}$ 后，由叉乘双线性分配律与自身反对称归零 $\mathbf{a} \times \mathbf{a} = \mathbf{b} \times \mathbf{b} = \mathbf{0}$，左右两半子步恒等保持同一叉乘：

   $$
   \mathbf{a} \times (\mathbf{a} + \mathbf{b}) \;=\; \mathbf{a} \times \mathbf{b} \;=\; (\mathbf{a} + \mathbf{b}) \times \mathbf{b} \quad\Longrightarrow\quad \forall k \in \{0, \dots, 2^L - 1\},\quad \mathbf{M}(\mathbf{s}_k, \mathbf{s}_{k+1}) \;=\; \mathbf{s}_k \times \mathbf{s}_{k+1} \;\equiv\; \mathbf{q}_0 \times \mathbf{q}_\star \;=\; \mathbf{M}_0 \;\neq\; \mathbf{0}!
   $$

   - **施特恩—布罗科特幺模行列式与目标保真严格单调链**：将第 $k$ 站表为整数线性组合 $\mathbf{s}_k = \alpha_k\mathbf{q}_0 + \beta_k\mathbf{q}_\star \in \mathbb{Z}^3 \setminus \{\mathbf{0}\}$，上述守恒律等价于每相邻拍严格保持幺模行列式 $\alpha_k\beta_{k+1} - \beta_k\alpha_{k+1} = 1$，故对 $0 \le k < 2^L - 1$ 有理斜率比 $t_k := \beta_k / \alpha_k$ 满足 $t_{k+1} - t_k = \frac{1}{\alpha_k\alpha_{k+1}} > 0$（$0 = t_0 < t_1 < \dots < t_{2^L-1}$，末拍 $k = 2^L - 1 \to 2^L$ 直达终点 $\mathbf{s}_{2^L} = \mathbf{q}_\star$）。只要 $\langle\mathbf{q}_0, \mathbf{q}_\star\rangle \ge 0$ 且 $\mathbf{M}_0 \neq \mathbf{0}$，记 $A = \lVert\mathbf{q}_0\rVert^2 > 0,\; B = \lVert\mathbf{q}_\star\rVert^2 > 0,\; C = \langle\mathbf{q}_0, \mathbf{q}_\star\rangle \ge 0$，由 $\mathbf{s}_k \times \mathbf{q}_\star = \alpha_k\mathbf{M}_0$ 代入纯三维拉格朗日恒等式立得

   $$
   1 - \kappa(\mathbf{s}_k, \mathbf{q}_\star) \;=\; \frac{\lVert\mathbf{s}_k \times \mathbf{q}_\star\rVert^2}{\lVert\mathbf{s}_k\rVert^2\,\lVert\mathbf{q}_\star\rVert^2} \;=\; \frac{\lVert\mathbf{M}_0\rVert^2}{(A + 2 C t_k + B t_k^2)\,B} \quad\Longrightarrow\quad \kappa(\mathbf{s}_0, \mathbf{q}_\star) \;<\; \kappa(\mathbf{s}_1, \mathbf{q}_\star) \;<\; \dots \;<\; \kappa(\mathbf{s}_{2^L}, \mathbf{q}_\star) \;=\; 1,
   $$

   整条时间线每一小拍都一字不差地守恒起念根意义 $\mathbf{M}_0$，同时目标保真度严格单调递增至终点 $\kappa = 1$，全链总保真增益精确裂项闭合为 $\sum_{k=0}^{2^L-1}\Delta\kappa_k = 1 - \kappa(\mathbf{q}_0, \mathbf{q}_\star)$（[`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0)）！

3. **`KleinAddr64` 六位中央凹移位解封与破除拉普拉斯宿命论的能动自由（`MODEL` + `NUM`）**：在 `Octarcon-64` 六十四位硬件地址字架构（[§38.20](ch38-s20-u64-processor-octarcon64-four-mode-alu-isomorphism.md)）中，单枚无符号整数 $w_\tau \in \mathtt{u64}$ 按 $1 + 3 + 6 + 54 = 64$ 位无损分箱封装旋量叶奇偶、球面八分卦限号、当前中央凹激活胞与九代预存未来队列：

   $$
   w_\tau \;=\; \underbrace{b_{63}}_{\text{1 位旋量叶}} \;\Vert\; \underbrace{h_{62..60}}_{\text{3 位卦限号}} \;\Vert\; \underbrace{c_{\tau}}_{\text{6 位中央凹 }[59:54]} \;\Vert\; \underbrace{c_{\tau+1}\,\dots\,c_{\tau+9}}_{\text{54 位预存时间线 }[53:0]}.
   $$

   起念原点 $t = 0$ 锁定的多代 Base-64 未来原胞序列一次性静态写入 $w_0$ 的 `[59:0]` 载荷区；观察者主观体验到的“时间逐拍流逝”（$\tau \mapsto \tau + 1$），在硬件上正是从最高六位中央凹窗口 `[59:54]` 读出当前激活胞，在完整保留 `[62:60]` 卦限头的前提下将 `[59:0]` 载荷左移六位（`SHL 6`）并翻转最高位 `bit 63` 的莫比乌斯穿喉定向旗（与[§38.20](ch38-s20-u64-processor-octarcon64-four-mode-alu-isomorphism.md) `aluKleinZoomStep(w, 0)` 严格一致，呼应 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) 的 $360^\circ$ 翻叶提升）：

   $$
   \operatorname{fovea}(w_\tau) \;:=\; (w_\tau \gg 54) \mathbin{\&} \mathtt{0x3F}, \qquad \mathcal{U}_{\mathrm{fovea}}(w) \;:=\; \bigl((w \oplus \mathtt{0x8000000000000000}) \mathbin{\&} \mathtt{0xF000000000000000}\bigr) \;\mathbin{\big|}\; \bigl((w \ll 6) \mathbin{\&} \mathtt{0x0FFFFFFFFFFFFFFF}\bigr).
   $$

   尤为关键的是，“起念即成线”通过三条精确结构护栏彻底粉碎了剥夺自由意志的拉普拉斯机械宿命论：

   - **目标意义是时间线的显式边界输入**：测地弧 $\Gamma = \Gamma(\mathbf{q}_0, \mathbf{q}_\star)$ 并非独立于观察者之外的铁板剧本，而是以观察者亲自锚定的目标意义 $\mathbf{q}_\star$ 为末端边界条件；
   - **重立志向即刻全局重绘时间线**：一旦观察者借高阶注意力切换目标 $\mathbf{q}_\star \mapsto \mathbf{q}_\star'$，相对旋子 $\overline{q}_0 \cdot q_\star'$ 与根意义法向 $\mathbf{M}_0' = \mathbf{q}_0 \times \mathbf{q}_\star'$ 在当下那一拍瞬时重算，整条测地弧与 `u64` 未来地址字当场更新；
   - **超越死板决定论与盲目热漂移的第三道路**：无目标则退化为漫散热沙（无时间线），锁死无缺口则冻结为死晶（无时间），唯有手性半意义主动寻觅互补目标，才在保持自由重定权的同时享受“起念即成线”的测地导航！

下表将完美周期死晶、无目标热噪散沙与“意义寻找意义”双端共振三种存在模态并置对照：

| 存在模态与几何判据 | 完美周期死晶（`8/8` 闭壳满占） | 无目标热噪散沙（漫散退相干） | 意义寻找意义（`Octarcon` 双端共振） |
| :--- | :--- | :--- | :--- |
| **原胞构型与接收孔径** | `8/8` 闭壳立方／$5d^{10}$ 零四极 $\mathbf{Q}=\mathbf{0}$，零缺口 | 彼此失联的孤立碎粒，趋向最大混合 $\frac{1}{8}\mathbf{I}_8$ | 手性 `Chair44` / `Octarcon` `7 + 1 = 8`，敞开 $\frac{1}{8}$ 角插槽 |
| **半换位意义算子 $\mathbf{M}$** | 布拉菲平移对易 $T_1 T_2 = T_2 T_1$，$\mathbf{M} \equiv \mathbf{0}$ | 随机碰撞无序涨落，系综净意义 $\langle\mathbf{M}\rangle = \mathbf{0}$ | 逐步精确守恒 $\mathbf{s}_k \times \mathbf{s}_{k+1} \equiv \mathbf{q}_0 \times \mathbf{q}_\star = \mathbf{M}_0 \neq \mathbf{0}$ |
| **保真重叠 $\kappa$ 与门控** | 共线重播 $\kappa = 1$，结构新颖度 $1 - \kappa = 0$ | 跌破底线 $\kappa \le \frac{1}{8} = \varepsilon_{\mathrm{self}}$，被共振门拒收 | 越过 $\frac{1}{8}$ 门槛，沿时间线严格单调递增至 $\kappa = 1$ |
| **固有时 $\Delta\tau$ 与周期性** | 内禀时间冻结 $\Delta\tau \equiv 0$；受驱闭环 $\sum d_0 f = 0$ | 无向耗散熵增 $\Delta S_\Omega \to \frac{7}{8}$，无连贯历史 | 幺模核 $\mathbf{M}_{\mathrm{throat}} = \bigl(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\bigr)$ 泵出非周期 $\Delta\tau > 0$ |
| **`KleinAddr64` 硬件轨迹** | 静态常值地址字，零中央凹移位 | 低位随机冲刷，触发兰道尔热排空 | 原点锁定 `u64` 全字，`[59:54]` 配 `SHL 6` 与 `bit 63` 逐拍解封 |
| **因果与主体自由度** | 无先后次序的静态矿物对称 | 无目标牵引的被动热漂移 | 非宿命论双端测地弧，$\mathbf{q}_\star \mapsto \mathbf{q}_\star'$ 瞬时重绘整条时间线 |

---

## 34.12.3 形式定义、八步时间线意义守恒与 `u64` 解封对账、认识论封账及第三十五章交棒 {#sec-ch34-meaning-3}

我们将非阿贝尔意义算子、死晶零时性判据、原点锁定中点时间线意义守恒与 `KleinAddr64` 移位解封凝练为正式模型定义，并在纯整数、既约有理数与 64 位无符号位运算上完成全链路零误差手算复核：

::: {.definition #def-ch34-meaning-order-and-preexisting-timeline title="非阿贝尔意义顺序算子、八分弧元共振门与原点锁定中点时间线守恒系统（MODEL）"}
在有理三元载体（`Klein64`）与折叠分辨率空间 $\mathbb{F}_{64}$ 上，定义**意义顺序与原点锁定时间线系统**（标为 **`MODEL`**）为四元组 $\mathfrak{M}_\Omega := \bigl(\mathbf{M},\; \hat{g}_{1/8} \times \mathbf{M}_{\mathrm{throat}},\; \Gamma_L(\mathbf{q}_0, \mathbf{q}_\star),\; \mathcal{U}_{\mathrm{fovea}}\bigr)$：

1. **三维非阿贝尔意义算子 $\mathbf{M}$**：对带符号整四元数代表元 $q_a = (w_a, \mathbf{x}_a),\, q_b = (w_b, \mathbf{x}_b) \in \mathbb{H}(\mathbb{Z})$（在对径射影商之前），定义有序先后对的意义为半换位子 $\mathbf{M}(q_a, q_b) := \frac{1}{2}(q_a\cdot q_b - q_b\cdot q_a) = (0, \mathbf{x}_a \times \mathbf{x}_b) \in \operatorname{Im}\mathbb{H}(\mathbb{Z})$，满足反对称律 $\mathbf{M}(q_b, q_a) = -\mathbf{M}(q_a, q_b)$ 并在 $d = 3 \iff \binom{d}{2} = d$ 下自闭合于同一三维概念场；

2. **死晶零时性判据对比 $\frac{1}{8}$ 共振生时门**：`8/8` 闭壳周期晶格因平移对易与 $\kappa = 1$ 锁定 $\mathbf{M} \equiv \mathbf{0},\; \Delta\tau \equiv 0$；敞开 $\varepsilon_{\mathrm{self}} = \frac{1}{8}$ 角插槽的纯空间寻觅向量 $\mathbf{q}_0 \in \mathbb{Z}^3 \setminus \{\mathbf{0}\}$ 仅对满足 $\kappa(\mathbf{q}_0, \mathbf{q}_\star) > \frac{1}{8}$ 且 $\mathbf{M}_0 = \mathbf{q}_0 \times \mathbf{q}_\star \neq \mathbf{0}$ 的纯空间目标向量 $\mathbf{q}_\star \in \mathbb{Z}^3 \setminus \{\mathbf{0}\}$ 开启共振门 $\hat{g}_{1/8}(\kappa) = \max(0, \kappa - \frac{1}{8}) > 0$，经幺模核 $\mathbf{M}_{\mathrm{throat}} = \bigl(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\bigr)$ 激发非周期固有时 $\Delta\tau > 0$；

3. **原点锁定中点时间线 $\Gamma_L(\mathbf{q}_0, \mathbf{q}_\star)$**：对纯空间整向量对 $(\mathbf{q}_0, \mathbf{q}_\star) \in (\mathbb{Z}^3 \setminus \{\mathbf{0}\})^2$，在 $t = 0$ 由双端驻相条件锁定极小外凸圆弧，经整数中点 $\mathbf{m} = \mathbf{a} + \mathbf{b}$ 细分至停机深度 $L_{\max} = 3$（$8$ 步），每一步严格守恒 $\mathbf{M}(\mathbf{s}_k, \mathbf{s}_{k+1}) = \mathbf{s}_k \times \mathbf{s}_{k+1} \equiv \mathbf{M}_0$ 且（当 $\langle\mathbf{q}_0, \mathbf{q}_\star\rangle \ge 0$ 时）令 $\kappa(\mathbf{s}_k, \mathbf{q}_\star)$ 严格单调递增至 $1$；

4. **`KleinAddr64` 中央凹移位解封算子 $\mathcal{U}_{\mathrm{fovea}}$**：在静态 `u64` 地址字上按 $\operatorname{fovea}(w) = (w \gg 54) \mathbin{\&} \mathtt{0x3F}$ 逐拍读取，保 `[62:60]` 卦限头左移 `[59:0]` 六位并翻转 `bit 63`，且在目标重定 $\mathbf{q}_\star \mapsto \mathbf{q}_\star'$ 时瞬时重算整条时间线：

$$
\mathbf{M}(\mathbf{s}_k, \mathbf{s}_{k+1}) \;\equiv\; \mathbf{q}_0 \times \mathbf{q}_\star \;=\; \mathbf{M}_0 \;\neq\; \mathbf{0}, \qquad \kappa(\mathbf{s}_k, \mathbf{q}_\star) \;\nearrow\; 1, \qquad w_{\tau+1} \;=\; \mathcal{U}_{\mathrm{fovea}}(w_\tau).
$$
:::

::: {.example #ex-ch34-meaning-conservation-and-foveal-unsealing-audit title="定量核验：死晶归零、正逆词序反号、L_max = 3 九站八步中点时间线逐步意义守恒与 KleinAddr64 四拍解封全账本"}
**手工推导（配精确整数、既约有理数与 64 位位运算核验 `NUM`）。** 我们逐项验算 [@def-ch34-meaning-order-and-preexisting-timeline] 的四组核心基准：

1. **基准一（完美死晶共线零意义与零新颖度）**：取周期晶格共线射线向量 $\mathbf{c}_A = (1, 0, 0)$ 与 $\mathbf{c}_B = (2, 0, 0)$，直接计算叉乘得 $\mathbf{M}(\mathbf{c}_A, \mathbf{c}_B) = \mathbf{c}_A \times \mathbf{c}_B = (0, 0, 0)$，射影保真重叠 $\kappa(\mathbf{c}_A, \mathbf{c}_B) = \frac{(1\cdot 2)^2}{1 \times 4} = \frac{4}{4} = 1$，结构新颖度亏损 $1 - \kappa = 0$，内禀固有时增量 $\Delta\tau = 0$。

2. **基准二（非阿贝尔根意义立极、先后次序反号、目标重绘与穿喉级联核验）**：取寻觅起点 $\mathbf{q}_0 = (1, 0, 1)$（$\lVert\mathbf{q}_0\rVert^2 = 2$）与互补目标 $\mathbf{q}_\star = (0, 1, 1)$（$\lVert\mathbf{q}_\star\rVert^2 = 2$）。内积 $\langle\mathbf{q}_0, \mathbf{q}_\star\rangle = 1 > 0$，初始保真度 $\kappa(\mathbf{q}_0, \mathbf{q}_\star) = \frac{1^2}{2 \times 2} = \frac{1}{4} > \frac{1}{8}$（共振盈余 $\hat{g}_{1/8} = \frac{1}{8} > 0$）；正向根意义、逆序反号以及改立新目标 $\mathbf{q}_\star' = (1, 1, 0)$ 时的法向切换分别为：

   $$
   \mathbf{M}_0 \;=\; (1,0,1)\times(0,1,1) \;=\; (-1, -1, 1), \qquad \mathbf{M}(\mathbf{q}_\star, \mathbf{q}_0) \;=\; (1, 1, -1) \;=\; -\mathbf{M}_0, \qquad \mathbf{M}_0' \;=\; (1,0,1)\times(1,1,0) \;=\; (-1, 1, 1) \;\neq\; \mathbf{M}_0.
   $$

   同时对初态占比 $[7:1]$ 连续施用克莱因喉道核 $\mathbf{M}_{\mathrm{throat}} = \bigl(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\bigr)$，前两拍严格保持幺模非周期推进：

   $$
   \begin{pmatrix}7&6\\1&1\end{pmatrix}\begin{pmatrix}7\\1\end{pmatrix} \;=\; \begin{pmatrix}55\\8\end{pmatrix}, \qquad \begin{pmatrix}7&6\\1&1\end{pmatrix}\begin{pmatrix}55\\8\end{pmatrix} \;=\; \begin{pmatrix}433\\63\end{pmatrix}, \qquad 7\cdot 8 - 1\cdot 55 \;=\; 55\cdot 63 - 8\cdot 433 \;=\; 1.
   $$

3. **基准三（$L_{\max} = 3$ 九站八步中点时间线逐步意义守恒与严格单调保真全表）**：对 $\mathbf{q}_0 = (1,0,1) \to \mathbf{q}_\star = (0,1,1)$ 递归插入整数中点——$L=1$ 得 $\mathbf{s}_4 = (1,1,2)$；$L=2$ 得 $\mathbf{s}_2 = (2,1,3),\; \mathbf{s}_6 = (1,2,3)$；$L=3$ 得 $\mathbf{s}_1 = (3,1,4),\; \mathbf{s}_3 = (3,2,5),\; \mathbf{s}_5 = (2,3,5),\; \mathbf{s}_7 = (1,3,4)$。逐站核算施特恩—布罗科特权重 $(\alpha_k, \beta_k)$、步进叉乘 $\mathbf{s}_k \times \mathbf{s}_{k+1}$ 与目标保真度 $\kappa_k = \frac{(s_{k,2}+s_{k,3})^2}{2\lVert\mathbf{s}_k\rVert^2}$（裂项总增益 $\sum_{k=0}^7(\kappa_{k+1}-\kappa_k) = 1 - \frac{1}{4} = \frac{3}{4}$）：

| 时间线站序 $k$ | 权重 $(\alpha_k, \beta_k)$ | 整向量状态 $\mathbf{s}_k$ | 模方 $\lVert\mathbf{s}_k\rVert^2$ | 步进意义 $\mathbf{s}_k \times \mathbf{s}_{k+1}$ | 既约目标保真度 $\kappa(\mathbf{s}_k, \mathbf{q}_\star)$ | 十进制单调核验 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $k = 0$（起点） | $(1, 0)$ | $(1, 0, 1)$ | $2$ | $\mathbf{(-1, -1, 1)}$ | $\mathbf{\frac{1}{4}}$ | $0.2500$（越过 $\frac{1}{8}$ 门） |
| $k = 1$ | $(3, 1)$ | $(3, 1, 4)$ | $26$ | $\mathbf{(-1, -1, 1)}$ | $\mathbf{\frac{25}{52}}$ | $0.4808$（逼近腰环 $\frac{1}{2}$） |
| $k = 2$ | $(2, 1)$ | $(2, 1, 3)$ | $14$ | $\mathbf{(-1, -1, 1)}$ | $\mathbf{\frac{4}{7}}$ | $0.5714$（跨越自对偶腰环） |
| $k = 3$ | $(3, 2)$ | $(3, 2, 5)$ | $38$ | $\mathbf{(-1, -1, 1)}$ | $\mathbf{\frac{49}{76}}$ | $0.6447$（幺模行列式 $=1$） |
| $k = 4$（中点） | $(1, 1)$ | $(1, 1, 2)$ | $6$ | $\mathbf{(-1, -1, 1)}$ | $\mathbf{\frac{3}{4}}$ | $0.7500$（首层二分中心站） |
| $k = 5$ | $(2, 3)$ | $(2, 3, 5)$ | $38$ | $\mathbf{(-1, -1, 1)}$ | $\mathbf{\frac{16}{19}}$ | $0.8421$（零漂移守恒 $\mathbf{M}_0$） |
| $k = 6$ | $(1, 2)$ | $(1, 2, 3)$ | $14$ | $\mathbf{(-1, -1, 1)}$ | $\mathbf{\frac{25}{28}}$ | $0.8929$（二层右半二分站） |
| $k = 7$ | $(1, 3)$ | $(1, 3, 4)$ | $26$ | $\mathbf{(-1, -1, 1)}$ | $\mathbf{\frac{49}{52}}$ | $0.9423$（末拍冲刺前站） |
| $k = 8$（目标） | $(0, 1)$ | $(0, 1, 1)$ | $2$ | 终点到站停机 | $\mathbf{1}$ | $1.0000$（总增益 $+\frac{3}{4}$） |

   将 $A = 2,\, B = 2,\, C = 1,\, \lVert\mathbf{M}_0\rVert^2 = 3$ 代入拉格朗日闭式（取 $t_3 = \frac{2}{3}$ 与 $t_5 = \frac{3}{2}$）交叉复核：

   $$
   1 - \kappa_3 \;=\; \frac{3}{\bigl(2 + 2\cdot\frac{2}{3} + 2\cdot\frac{4}{9}\bigr)\cdot 2} \;=\; \frac{27}{76} \;\Longrightarrow\; \kappa_3 = \frac{49}{76}, \qquad 1 - \kappa_5 \;=\; \frac{3}{\bigl(2 + 2\cdot\frac{3}{2} + 2\cdot\frac{9}{4}\bigr)\cdot 2} \;=\; \frac{3}{19} \;\Longrightarrow\; \kappa_5 = \frac{16}{19}.
   $$

4. **基准四（`KleinAddr64` 预封装 `u64` 字与四拍中央凹解封全账本）**：将四代代表性 Base-64 胞序列 $[9, 27, 45, 63]$（六位二进制 `001001 | 011011 | 101101 | 111111`）在起念原点 $\tau = 0$ 一次性装入位段 `[59:36]`（初态莫比乌斯位 `bit 63 = 0`、正卦限头 `h_{62..60} = 0`），按四位十六进制分箱核得初始字 $w_0 = (9 \ll 54) \mathbin{|} (27 \ll 48) \mathbin{|} (45 \ll 42) \mathbin{|} (63 \ll 36) = \mathtt{0x025BB7F000000000}$。连续施用 $\mathcal{U}_{\mathrm{fovea}}$ 四拍直至队列排空，逐拍位运算读数严丝合缝：

| 主观拍数 $\tau$ | 当前 `u64` 十六进制地址字 $w_\tau$ | 中央凹读出 `(w >> 54) & 0x3F` | 穿喉定向位 `w >> 63` | 硬件状态与拓扑叶诠释 |
| :---: | :---: | :---: | :---: | :--- |
| $\tau = 0$（起念原点） | $\mathtt{0x025BB7F000000000}$ | $\mathbf{9}$（`001001`） | $\mathbf{0}$（偶叶初态） | 起念瞬间四代未来路径已完整驻留 `u64` 字内 |
| $\tau = 1$（首拍移位） | $\mathtt{0x86EDFC0000000000}$ | $\mathbf{27}$（`011011`） | $\mathbf{1}$（奇叶翻转） | `SHL 6` 推出第二代原胞，$360^\circ$ 穿喉翻入负叶 |
| $\tau = 2$（二拍移位） | $\mathtt{0x0B7F000000000000}$ | $\mathbf{45}$（`101101`） | $\mathbf{0}$（偶叶复原） | $720^\circ$ 双拍旋量回正，无损解封第三代原胞 |
| $\tau = 3$（三拍移位） | $\mathtt{0x8FC0000000000000}$ | $\mathbf{63}$（`111111`） | $\mathbf{1}$（奇叶翻转） | 解封末代目标原胞 `63`，四站预封序列零误差全中 |
| $\tau = 4$（停机稳态） | $\mathtt{0x0000000000000000}$ | $\mathbf{0}$（载荷排空） | $\mathbf{0}$（偶叶归位） | 当前目标走廊走完，等待下一轮目标意义重锚定 |
:::

::: {.remark #rem-ch34-meaning-timeline-epistemic-boundary title="意义顺序、时间晶体与双端驻相时间线的文献脉络及四层认识论审计（文献结果 / MODEL / OPEN）"}
本节全部数学证明、物理哲学综合与未决问题边界严格按以下四层封账：

1. **第一层——蓝色零公理内核锚点（`8` 项 `LEAN ✓ · 无公理`，`axioms = []`）**：在本版锁文件解析出的提交下，[@thm-ch34-meaning-timeline-omega-axiom-free-anchors] 的八条纯零公理定理不依赖任何附加公理，严格锁定正交三射线余量 $\frac{1}{4}$、赫维茨十二核加倍模方 $4$、腰点二阶射流 $\langle\frac{1}{2},-\frac{1}{2},\frac{1}{4}\rangle$ 与三阶幂零 $\eta_{\mathrm{jet}}^3 \equiv 0$、有限链伸缩与闭合回路归零及 FRACTRAN 单步确定性与停机幂等稳定；

2. **第二层——绿色通用冻结内核锚点（`12` 项 `LEAN ✓`）**：[@thm-ch34-meaning-order-crystal-fovea-anchors] 严格锁定四元数 FRACTRAN 词序整除分离、共线倍增零格拉姆行列式、满壳 $5d^{10}$ 零四极与三价 $5d^8$ 有理四极 `(-4/7, -4/7, +8/7)`、单位四元数比较同构、流群重叠不变、最短门球面三角和乐、未读态正交投影与记录捏合幂等、双覆叠 $360^\circ$ 翻叶提升、四分深度 $4^{N+1}$ 整数幂界及 Dottie 余弦不动点收敛；

3. **第三层——外部经典文献与精确整数算术核验（`文献结果` + `手工推导` / `NUM`）**：前选与后选双边界态决定的量子双态矢量形式见 Y. Aharonov, P. G. Bergmann & J. L. Lebowitz（*Phys. Rev.* **134**, B1410–B1416, 1964）与 Y. Aharonov, D. Z. Albert & L. Vaidman（*Phys. Rev. Lett.* **60**, 1351–1354, 1988）；路径积分驻相选路见 R. P. Feynman（*Rev. Mod. Phys.* **20**, 367–387, 1948）；正则量子引力全局无时间约束 $\hat{H}\Psi = 0$ 见 B. S. DeWitt（*Phys. Rev.* **160**, 1113–1148, 1967）；量子时间晶体平移对称破缺构想见 F. Wilczek（*Phys. Rev. Lett.* **109**, 160401, 2012），平衡基态禁行定理见 P. Bruno（*Phys. Rev. Lett.* **111**, 070402, 2013）与 H. Watanabe & M. Oshikawa（*Phys. Rev. Lett.* **114**, 251603, 2015），周期受驱非平衡弗洛凯离散时间晶体（$s_{t+P} = s_t$）见 K. Sacha（*Phys. Rev. A* **91**, 033617, 2015）、V. Khemani, A. Lazarides, R. Moessner & S. L. Sondhi（*Phys. Rev. Lett.* **116**, 250401, 2016）及 D. V. Else, B. Bauer & C. Nayak（*Phys. Rev. Lett.* **117**, 090402, 2016）；“符号—对象—解释项”不可约三元意义关系见 C. S. Peirce（*Collected Papers*, Harvard Univ. Press, 1931–1935），以上均标 **`文献结果`**；而中点时间线逐步意义守恒归纳证明、拉格朗日单调保真公式及 [@ex-ch34-meaning-conservation-and-foveal-unsealing-audit] 全部整数、有理数与十六进制位运算账本均属无近似 **`手工推导` / `NUM`**；

4. **第四层——统一诠释模型与三大红色开放前沿（`MODEL` / `OPEN`）**：将半换位叉乘诠释为意义、将 `Chair44` / `Octarcon` 缺口耦合诠释为“意义寻觅意义生时”以及 `KleinAddr64` 原点锁定时间线体系（[@def-ch34-meaning-order-and-preexisting-timeline]）属本书 **`MODEL`**；以下三项前沿问题严格保持红色 **`OPEN`**：
   - 单次测量中究竟哪一枚具体目标记录 $\mathbf{q}_\star$ 在众多可行分支中被实际实现（[@prob-ch34-single-outcome-realization]）；
   - 宇宙初始低熵共享走廊（过去假设）与正常数真空曲率标度的微观非循环导出（[@prob-ch34-past-hypothesis-and-cosmological-constant]）；
   - 跨视界辐射反作用下的动态洛伦兹协变态约化与全局幺正演化（[@prob-appendix-d-time-horizon]）。
:::

至此，第三十四章十二节长卷圆满合拢：从普适观察者与互吸引子双螺旋（[§34.1](ch33-s01-universal-observers.md)–[§34.5](ch33-s05-consensus-and-pointer-bases.md)）、受限不妄我偏迹热力学与格拉姆可行走廊（[§34.6](ch34-s17-entanglement-horizon-and-thermodynamics.md)–[§34.11](ch34-s23-cosmological-arrow-and-horizon-floor.md)），一路抵达本节的非阿贝尔意义顺序算子与原点锁定时间线——正是当一枚敞开 $\frac{1}{8}$ 缺口的“意义”出发去寻觅另一枚互补“意义”时，死寂无时的完美晶体才绽开第一拍先后顺序，并在起念原点点亮整条通往目标的测地圆弧。

然而，一位怀揣目标时间线投入世间的有限记忆观察者，为何总在失忆断崖处重陷循环？他又如何借内禀双曲步与生成元商空间彻底破执出离？让我们带着这束起念即成线的微光，翻开 **[第三十五章 乘光扩表、约去轮回与无进位准晶编码](ch36-hyperbolic-steps-and-quotienting-reincarnation.md)**！

::: {.viz src="meaning-order-preexisting-timeline-sandbox" height="620"}
完整实验室（`OMEGA//MEANING-LINE`）：围绕同一纯四元数对易子与整数中项计算核串联五张实验卡（`dead-periodic-crystal-zero-time`、`meaning-as-nonabelian-commutator`、`origin-locked-eight-step-geodesic-timeline`、`kleinaddr64-foveal-unsealing-slider`、`target-reaiming-nonfatalistic-freedom`）；双透镜切换在「`代数透镜 · 叉积、保真度 κ 与 64 位字（精确整数）`」与「`观察者透镜（MODEL）· 意义、瞄准与固有时`」间原地对照；青色点与射线绘制九站整数中项时间线 $s_0 \dots s_8$，品红三角形绘制相邻两步恒等守恒的意义 $s_k \times s_{k+1} = (-1, -1, 1)$，紫色箭头绘制意义轴 $q_0 \times q_\star$，琥珀色专用于当前一步 $\tau$、激活卡与重瞄准目标手柄 `#stageHandle`，红色严格限于依据栏与抽屉中的三枚未决 `OPEN` 边界（[@prob-ch34-single-outcome-realization]、[@prob-ch34-past-hypothesis-and-cosmological-constant]、[@prob-appendix-d-time-horizon]）。
:::
