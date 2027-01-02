# 39.12 有理折叠弧元几何动力学（RFOG）：导出几何与模型选择、希尔伯特 90 旋子联络与有理贝尔—齐雷尔松纠缠律 {#sec-ch39-rfog-axioms-foveal-connection-and-rational-bell-tsirelson}

> *“撤去实连续统的无理数脚手架与外置坐标原点，仅凭有理射影旋量、希尔伯特 90 折叠图册与三刀正交弧元寄存器，相对论旋子进动与量子贝尔非定域极值便在同一套纯有理几何动力学中零除零地自然生长。”*

[§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md) 给出八分弧元（`Octarcon` / `Klein64`）的结构蓝图。从有理射线可以导出哪些几何性质？要用它们构造有限动力学模型，还须指定哪些条件？

**有理折叠弧元几何动力学（`RFOG`）**分三步展开。首先，[§39.12.1](#sec-ch39-42-1) 从母模型导出有理载体、平方折叠与格拉姆非负性（I–III）。折叠中的 $\mathbb{F}_{64}$ 有限读出与克莱因奇偶约定，以及射流与深度条件（IV）、观察协议（V），均由模型选定。在完整有理代表元上，倒数反演保持折叠弦距平方，免除零的中央凹旋子联络 $p \ominus_{\mathcal{Q}} a := \overline{a}\cdot p$ 在 $w=0$ 处仍非奇异；它在仿射卡上是转动合成的吉布斯向量律，相对论的速度合成与托马斯—维格纳转动则来自滤波的有序复合。选定的八分格量化器在 $r^2\ge15$ 时读到最高标量壳，$r\ge16$ 时统一读到同一终末格。第二，在[§39.12.2](#sec-ch39-42-2)转入单枚 `Octarcon` 的三刀二进制寄存器 $\mathcal{H}_{\mathrm{Oct}} \cong \mathbb{Q}^8$，沿勾股数组对合算符与佩尔近等腰旋子阶梯推导出纯有理贝尔—齐雷尔松纠缠律 $\langle\mathcal{C}\rangle_\eta = \frac{a+b}{c}(2-\eta)$、平方上确界 $\langle\mathcal{C}\rangle_0^2 = 8 - \frac{4(a-b)^2}{c^2} \nearrow 8$ 以及固定 $(3,4,5)$ 测量读到经典界的捏合率 $\eta_c = \frac{4}{7}$；第三，在[§39.12.3](#sec-ch39-42-3)确立 `Octarcon-64` 零除零齐次整数计算工程范式、三项观测方案与四层认识论审计，随后由[§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)把同一枚寄存器的密度矩阵写成世界算符（在本版锁文件解析出的提交下，十二条 `axioms = []` 零公理定理佩蓝色 **`LEAN ✓ · 无公理`** 归入 [@thm-ch39-rfog-omega-axiom-free-anchors]，十六条通用冻结定理佩绿色 **`LEAN ✓`** 归入 [@thm-ch39-rfog-spinor-holonomy-bell-pell-anchors]；希尔伯特—托马斯—维格纳—贝尔—CHSH—齐雷尔松—兰道经典文献归入 **`文献结果`**；折叠度规、中央凹旋子输运与佩尔 CHSH 账本标 **`手工推导` / `NUM`**；有限读出、奇偶约定、条件 IV–V、`Octarcon-64` 工程范式与三项观测方案标 **`MODEL`**；类空分离多原胞原生贝尔实现与连续统三大量化桥严格标红为 **`OPEN`**）。

---

## 39.12.1 导出的有理几何（I–III）、模型条件（IV–V）与中央凹旋子输运 {#sec-ch39-42-1}

我们先在本版锁文件解析出的提交下，集中定格十二条传递公理闭包严格为空集（`axioms = []`）的零公理冻结定理，统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch39-rfog-omega-axiom-free-anchors title="零公理正交三射线四分之一余量与二次扩域贝尔平方恒八、自对偶腰环二阶射流与三阶幂零、赫维茨十二晶核与五阶素旋子模方、单纯路径伸缩与闭环归零及基点锥同伦与离散比安基、以及 FRACTRAN 步进停机稳定定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d0_H1_add_H2_d1,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在 `OmegaMath` 零公理巴格曼—格拉姆几何、二次扩域、二阶有理射流、赫维茨晶核与素旋子算术、单纯上链同伦复形及有理自动机模块中，以下四组十二项无公理命题（`axioms = []`）严格成立：

1. **正交半步三射线四分之一余量与二次扩域贝尔元平方恒八**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)）：在 `IntRatio.Equivalent` 下，整四元数 $\mathrm{Quad4.one} = (1,0,0,0)$、$p_{\mathrm{Half}} = (1,1,0,0)$ 与 $q_{\mathrm{Half}} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$；在二次扩域 $\mathbb{Q}(\sqrt{2})$（`QSqrt2.scalarRing.eqv`）下，典范贝尔元 `QSqrt2.bell`（即 $2\sqrt{2}$）精确满足 $\operatorname{square}(\mathrm{QSqrt2.bell}) \approx 8$；

2. **自对偶中点二阶有理保真射流与无穷小步元三阶幂零截断**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `Jet2.Equivalent` 下，点 `IntRatio.one`（$x_0 = 1$）处的二阶保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且形式步元 `Jet2.var` 满足 $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx \mathrm{Jet2.zero}$（即 $\varepsilon^3 \equiv 0$）；

3. **赫维茨十二射影晶核加倍模方恒四与五阶素旋子模方保真律**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)）：每一枚 `u : Hurwitz.Core` 满足 `u.doubled.normSq = 4`；每一枚五阶素旋子生成元 `g : S5.Generator` 满足整模方 `g.coordinates.normSq = 5` 且标量重叠核 `g.coordinates.kappa = IntRatio.value 1 5`（即 $\kappa = \frac{1}{5}$）；

4. **单纯路径伸缩、闭环势差归零、基点锥同伦分解、离散比安基幂零与 FRACTRAN 步进停机幂等**（[`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d0_H1_add_H2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d0_H1_add_H2_d1)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：在满足群律 `laws : G.Laws` 的交换加群 `G : AddCommGroup A` 上，任意零上链 $f : C^0(V,A)$ 沿有限顶点链 `chain : VertexChain V first last` 求和满足 `chain.sum G (d0 G f) = d0 G f first last`，且在闭合链 `first = last = base` 上恒归零 `chain.sum G (d0 G f) = G.zero`；对任意基点 `base : V` 与一上链 $e : C^1(V,A)$，锥同伦算子 $(H_1, H_2)$ 恒满足 $d_0 H_1(e)(x,y) + H_2(d_1 e)(x,y) = e(x,y)$，且两阶上边缘恒满足 $d_2(G, d_1(G, e))(x,y,z,w) = G.\mathrm{zero}$；同时对任意 `prog : Fractran.Program` 与自然数 `n, m, k, extra : Nat`，恒有 `Fractran.step prog n = .some m ↔ Fractran.Step prog n m`，且一旦 `Fractran.Halts prog (Fractran.run prog k n)` 成立即满足 `Fractran.run prog (k + extra) n = Fractran.run prog k n`。
:::

::: proof
第 1、2 款在 `IntRatio`、`QSqrt2` 与 `Jet2` 整数交叉相乘等价关系下直接展开核验 $\operatorname{detGram3} \approx \frac{1}{4}$、$(2\sqrt{2})^2 \approx 8$、$\operatorname{kappaJetAt}(1) \approx \langle\frac{1}{2},-\frac{1}{2},\frac{1}{4}\rangle$ 与 $\varepsilon^3 \equiv 0$。第 3 款逐枚计算十二枚 `Hurwitz.Core` 与六枚 `S5.Generator` 的整四元数模方与平方比。第 4 款对 `VertexChain` 作结构归纳消去相邻差项，在交换加群上展开 $H_1(\mathrm{base},e)(x) = e(\mathrm{base},x)$ 与 $H_2(\mathrm{base},F)(x,y) = F(\mathrm{base},x,y)$ 得同伦恒等式及 $d_2(d_1 e) = 0$，并对分数表与附加步数 `extra` 作归纳证得自动机停机幂等。完整证明由 Lean 内核检查。
:::

**从母模型到有理射线（手工推导）。** [§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md) 的完备秩五母模型取实单位四元数 $A=S^3=\mathrm{Sp}(1)$，$[x,y,z]=xy^{-1}z$，$\kappa_A(x,y)=(1+\langle x,y\rangle)/2$。对径符号构成中心子群 $\{\pm1\}$，故商映射 $\pi:S^3\to P=S^3/\{\pm1\}\cong\mathbb{RP}^3$ 保持三元迁移。取商后采用符号无关的读数 $\kappa_P(\pi x,\pi y)=\langle x,y\rangle^2$，即实射影模型的公开定义（两代表元任意变号不改平方），见 [`projectiveModel`](https://github.com/the-omega-institute/trureturing/blob/47dc72ab1283d9784e37c7c28ba7f14b1456a7fb/D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.lean#L145-L148)。令 $T(k)=(2k-1)^2$，$d=\arccos\langle x,y\rangle$ 为实单位球的角距，则

$$
\begin{aligned}
\kappa_A(x,y)&=\cos^2(d/2),\\
\kappa_P(\pi x,\pi y)&=\cos^2 d=T(\kappa_A(x,y))=\kappa_A(x,[y,x,y]).
\end{aligned}
$$

末一等式来自 $c=x^{-1}y$ 为单位四元数，$x^{-1}[y,x,y]=c^2$，$\operatorname{Re}(c^2)=2(\operatorname{Re}c)^2-1$。这就是 §39.1 的往返律在符号商上的读数含义。

实射影模型的确切冻结结论是该三元比较结构非交换、链连通、触零且读数完备，存在 $r$ 维特征实现当且仅当 $10\le r$，且每点有两个不同点与其读数为零（[`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)）。所以其最小特征秩为十，母公理法则 (III) 则要求五。

**有理限制与完备性（手工推导）。** 有理射影空间 $P_{\mathbb{Q}}=\mathbb{QP}^3$ 是 $P$ 的稠密子集（以有理坐标逼近任意实非零代表元）。取非零有理代表元 $p,q$，实归一化即得 $\kappa_P([p],[q])=\langle p,q\rangle^2/(\lVert p\rVert^2\lVert q\rVert^2)$，迁移由 $[p\bar q r]$ 给出（用逆元只改变标量）。实双覆盖 $S^3\to P$ 在有理射线上的限制仍取实单位代表元。有理双叶则用本原整向量的两个符号编码，即 $(\mathbb{Q}^4\setminus\{0\})/\mathbb{Q}_{>0}$。例如 $[1:1:0:0]$ 的单位代表元有无理坐标，故 $S^3(\mathbb{Q})\to P_{\mathbb{Q}}$ 只覆盖有理单位代表元存在的射线。十维对称矩阵特征 $qq^\top/\lVert q\rVert^2$（其 Frobenius 内积即射影读数） 在有理限制上仍有十个线性无关见证：四个坐标轴及六条 $[3e_i+4e_j]$（$i<j$），后六条各提供唯一非零非对角项。因此有理限制的特征秩也为十。

取 $r_n\in\mathbb{Q}$ 且 $r_n\to\sqrt2$，令 $p_n=[1:r_n:0:0]$。在 $P$ 中 $p_n\to u=[1:\sqrt2:0:0]$，读数连续，故 $\kappa_P(p_m,p_n)\to1$ 对充分大的 $m,n$ 一致。若有 $a\in P_{\mathbb{Q}}$ 使 $\kappa_P(p_n,a)\to1$，则 $\kappa_P(u,a)=1$，由柯西–施瓦茨等号条件得 $a=u$。但任何非零有理代表元的第二坐标与第一坐标之比须为 $\sqrt2$，矛盾。这正是读数完备性的反例（[`ReadingComplete`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.ReadingComplete) 的双指标柯西条件）。实射影模型读数完备，有理限制缺少这列序列的极限。秩十与这一缺失分别违反母公理的法则 (III) 与载体完备条件。

**平方折叠与两种半读数（手工推导）。** 定义 $\Phi([q])=q^2/\lVert q\rVert^2$，非零代表元乘任意非零标量均不改变结果，且模方可乘性使结果为单位四元数。因此 $\Phi\circ\pi(x)=x^2$，对有理射线 $\Phi([q])\in S^3(\mathbb{Q})$，无需开根号。取 $c=\bar p q$，$\operatorname{Re}c=\langle p,q\rangle$ 且 $\lVert c\rVert^2=\lVert p\rVert^2\lVert q\rVert^2$，便有

$$
\kappa_A(1,\Phi([\bar p q]))=\frac{(\operatorname{Re}c)^2}{\lVert c\rVert^2}=\kappa_P([p],[q]).
$$

在 $w\ne0$ 的射影图册取 $q=[1:\mathbf{u}]$，折叠为下列 II 的凯莱公式，其逆为 $\mathbf{u}=\operatorname{Im}Q/(1+\operatorname{Re}Q)$（$Q\ne-1$），所以图册与 $S^3\setminus\{-1\}$ 双射，限制到有理点仍双射。整个射影赤道 $w=0$ 经 $\Phi$ 压到 $-1$，两者是喉道的射影与折叠坐标。射影读数自身的倍弧律另有精确冻结结论，对非零整四元组 $a,b:\mathrm{Quad4}$，[`geodesic_doubling_kappa`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_kappa) 给出 $\kappa(a,\operatorname{triad}(b,a,b))\approx (2\kappa(a,b)-1)^2$（$\operatorname{triad}(b,a,b)=b\bar a b$，`IntRatio.Equivalent`）。清分母并利用齐次性即得到有理射线上的 $\kappa_P(a,[b,a,b])=T(\kappa_P(a,b))$，与 §39.6 的倍角式同形。

母读数的半值点 $\kappa_A(1,x)=\frac12$ 在 $\pi$ 下给出 $\kappa_P([1],\pi x)=T(\frac12)=0$。RFOG 腰环 $\kappa^*=\frac12$ 指 $\kappa_P([1],[1:\mathbf{u}])=1/(1+\lVert\mathbf{u}\rVert^2)=\frac12$，即 $\lVert\mathbf{u}\rVert=1$；经 $\Phi$ 得到母球的半值赤道 $\kappa_A(1,\Phi([1:\mathbf{u}]))=\frac12$。两处半值由平方折叠对应，对径商将母半值对应到射影零值。

I–III 给出从母模型导出的有理载体、平方折叠与格拉姆非负性。IV–V 给出模型选取的射流与深度条件和观察协议（`MODEL`）。

1. **I（导出：无外射影旋量底空间与双覆叠）**：取 $\mathbb{T}_3(\mathbb{Q})=(\mathbb{Q}^4\setminus\{\mathbf{0}\})/\mathbb{Q}^\times\cong\mathbb{QP}^3$，用本原齐次整四元数射线 $[w:x:y:z]$（$[q]=[-q]$）及其带号双叶 $\widetilde{\mathbb{T}}_3(\mathbb{Q})$ 编码。沿用上述射影读数 $\kappa=\kappa_P\in\mathbb{Q}\cap[0,1]$；

2. **II（导出）：四元数希尔伯特 90 凯莱折叠**：对局部有理三维坐标 $\mathbf{u} = (u_x, u_y, u_z) \in \mathbb{Q}^3$，构造四元数 $q(\mathbf{u}) := 1 + u_x\mathbf{i} + u_y\mathbf{j} + u_z\mathbf{k} \in \mathbb{H}(\mathbb{Q})$（模方 $\lVert q(\mathbf{u})\rVert^2 = 1 + \lVert\mathbf{u}\rVert^2$）。利用 $\overline{q(\mathbf{u})}^{-1} = q(\mathbf{u})/\lVert q(\mathbf{u})\rVert^2$，希尔伯特定理 90 乘法上边缘自动将无界平直 $\mathbb{Q}^3$ 零根号地折叠进除南极外的单位有理三维球面 $S^3(\mathbb{Q})$：

   $$
   \Phi(\mathbf{u}) \;:=\; q(\mathbf{u})\,\overline{q(\mathbf{u})}^{-1} \;=\; \frac{q(\mathbf{u})^2}{\lVert q(\mathbf{u})\rVert^2} \;=\; \left(\frac{1 - \lVert\mathbf{u}\rVert^2}{1 + \lVert\mathbf{u}\rVert^2},\;\; \frac{2\mathbf{u}}{1 + \lVert\mathbf{u}\rVert^2}\right) \;\in\; S^3(\mathbb{Q}),
   $$

   射影赤道的像给出补入的一点 $\mathfrak{t}_\infty=(-1,0,0,0)$。模型为 $\mathbb{F}_{64}$ 读出选取太极—克莱因奇偶约定与有限八分格量化器。见 [§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md)。

3. **III（导出：格拉姆正性）**：任意有限组非零有理代表元的归一化实内积格拉姆矩阵 $\mathbf{G}_n$ 半正定，故 $\det\mathbf{G}_n\ge0$（手工推导：它是归一化向量的内积矩阵）。三枚非零整四元组的归一化格拉姆行列式非负由 [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg) 给出（`IntRatio.Le`）。线性无关的代表元组的行列式严格为正，八分片上线性无关的圆弧三元组也满足此结论。正交半步三元组 $(1,0,0,0),(1,1,0,0),(1,0,1,0)$ 的行列式为 $\frac14$，见 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)。射影平方核自身的格拉姆半正定性则来自十维二次特征内积，圆弧面片外凸的模型解释见 [§39.9](ch39-s39-positivity-as-convexity-and-base64-klein-synthesis.md)；

4. **IV（`MODEL`）：二阶射流与帧深。** RFOG 用 $\mathcal{J}_2(\mathbb{Q})=\mathbb{Q}[\eta]/(\eta^3)$ 作局部演算，并选取四叉细分深度上限 $L_{\max}=3$。每次细分有四个子胞，所以每张面得到 $4^3=64$ 个子胞，孔径为 $2^{-3}=1/8$。冻结的 `var_cube` 给出 `Jet2.var` 在 `Jet2.Equivalent` 下的三阶幂零性。冻结的 `fractran_stable` 表明，对任意步数 $k$，若 FRACTRAN 运行在第 $k$ 步已停机，再运行任意步数，状态保持不变。[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube) · [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)

5. **V（`MODEL`）：自对偶腰环处的恒定带宽内部观察者。** 模型把每位内部观察者设为一组有限三元数据 $\mathfrak{O} = (a, \Pi_{\mathcal{A}}, \eta)$——注视焦点旋量 $a \in \widetilde{\mathbb{T}}_3(\mathbb{Q})$、正交测量基投影代数 $\Pi_{\mathcal{A}}$ 与有理注意力捏合率 $\eta \in \mathbb{Q} \cap [0, 1]$——其全局比较速率预算恒为 $\mathcal{R}_\Omega \equiv 1$，无外层根自指均衡点唯一锁定黎曼—凯莱自对偶腰环 $\kappa^*=\kappa_P([1],[1:\mathbf{u}])=1-\kappa^*=\frac12$（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）。

下表给出 I–V 的适用范围与证据。

| RFOG 条款 | 有理结构 | 在模型中的范围 | 证据 |
| :--- | :--- | :--- | :--- |
| **I（导出）：无外旋量底空间** | $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$，双覆叠 $\widetilde{\mathbb{T}}_3(\mathbb{Q})$，$\kappa(p,q)$ | 在有理射线上作射影比较 | 实商 [`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)，有理限制为手工推导 |
| **II（导出）：希尔伯特 90 折叠** | $\Phi(\mathbf{u}) = q(\mathbf{u})\overline{q(\mathbf{u})}^{-1} \in S^3(\mathbb{Q})$，补入 $\mathfrak{t}_\infty$ 后覆盖 $S^3(\mathbb{Q})$ | $\mathbb{F}_{64}$ 的奇偶约定与有限分格由模型选定 | 手工推导，[§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md) |
| **III（导出）：格拉姆外凸正性** | $\det\mathbf{G}_n \ge 0$，线性无关三元组满足 $\det\mathbf{G}_3 > 0$ | 代表元同处一个过原点平面的圆弧三元组行列式为零 | [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg) · [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)（$= \frac{1}{4}$） |
| **IV（`MODEL`）：射流与帧深** | $\mathcal{J}_2(\mathbb{Q}) = \mathbb{Q}[\eta]/(\eta^3)$，$L_{\max} = 3$，$\varepsilon_{\mathrm{self}} = \frac{1}{8}$ | 选定 $L_{\max}=3$ 得到 $4^3=64$ 个子胞 | 射流三阶幂零 [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube) · 任意步 $k$ 已停机后的稳定性 [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) |
| **V（`MODEL`）：观察协议** | $\mathfrak{O} = (a, \Pi_{\mathcal{A}}, \eta)$，$\mathcal{R}_\Omega \equiv 1$，腰点 $\kappa^* = \frac{1}{2}$ | 单位带宽与观察协议由模型选定 | [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection) |

下文的弦距平方与倒数反演作用于 $S^3(\mathbb{Q})$ 中完整的有理提升 $\Phi(\mathbf{u}),\Phi(\mathbf{v})$，中央凹输运和双侧旋转则用射影射线的非零有理代表元。选定的 `quantizeOctant_8` 在第 1 项喉道读出时才进入计算，对 $\Phi$ 各坐标取绝对值后分格，腰环极性单独记录。第 3 项的缩放采用模型的喉道帧。见 [§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md)。

1. **雅可比阻尼闭式度规、宇观—微观倒数反演等距对偶与喉道读出（$r^2\ge15$ 标量壳，$r\ge16$ 终末格）。** 将折叠映射 $\Phi(\mathbf{u}), \Phi(\mathbf{v}) \in S^3(\mathbb{Q})$ 代入四分之一弦距平方 $d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v}) := \frac{1}{4}\lVert\Phi(\mathbf{u}) - \Phi(\mathbf{v})\rVert^2 = \frac{1 - \langle\Phi(\mathbf{u}), \Phi(\mathbf{v})\rangle}{2}$，分子展开 $(1+\lVert\mathbf{u}\rVert^2)(1+\lVert\mathbf{v}\rVert^2) - (1-\lVert\mathbf{u}\rVert^2)(1-\lVert\mathbf{v}\rVert^2) - 4\mathbf{u}\cdot\mathbf{v} = 2\lVert\mathbf{u}-\mathbf{v}\rVert^2$，立即化简为无根号有理闭式：

   $$
   d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v}) \;=\; \frac{\lVert\mathbf{u} - \mathbf{v}\rVert^2}{\bigl(1 + \lVert\mathbf{u}\rVert^2\bigr)\bigl(1 + \lVert\mathbf{v}\rVert^2\bigr)} \;\in\; \mathbb{Q} \cap [0, 1].
   $$

   对任意非零 $\mathbf{u}, \mathbf{v} \in \mathbb{Q}^3 \setminus \{\mathbf{0}\}$ 施行**宇观—微观倒数球反演** $\mathcal{I}(\mathbf{u}) := \mathbf{u}/\lVert\mathbf{u}\rVert^2$：首坐标精确翻号 $\Phi_0(\mathcal{I}(\mathbf{u})) = \frac{1 - \lVert\mathbf{u}\rVert^{-2}}{1 + \lVert\mathbf{u}\rVert^{-2}} = -\Phi_0(\mathbf{u})$，空间坐标保持不变 $\frac{2\mathbf{u}/\lVert\mathbf{u}\rVert^2}{1 + \lVert\mathbf{u}\rVert^{-2}} = \frac{2\mathbf{u}}{1 + \lVert\mathbf{u}\rVert^2}$，且因 $\lVert\mathcal{I}(\mathbf{u}) - \mathcal{I}(\mathbf{v})\rVert^2 = \frac{\lVert\mathbf{u} - \mathbf{v}\rVert^2}{\lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2}$ 与分母因子 $\lVert\mathbf{u}\rVert^{-2}\lVert\mathbf{v}\rVert^{-2}$ 逐项互消，倒数反演是 折叠弦距平方 上的**精确有理等距对合**：

   $$
   \Phi_0\bigl(\mathcal{I}(\mathbf{u})\bigr) \;=\; -\Phi_0(\mathbf{u}), \qquad d_{\mathbb{F}}^2\bigl(\mathcal{I}(\mathbf{u}), \mathcal{I}(\mathbf{v})\bigr) \;\equiv\; d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v})!
   $$

   更进一步，记径向标度 $r = \lVert\mathbf{u}\rVert$，南极喉道标量深度 $-\Phi_0(r) = \frac{r^2 - 1}{r^2 + 1} \ge \frac{7}{8}$ 当且仅当 $r^2 \ge 15$，即 $r \ge \sqrt{15} \approx 3.873$。此时距喉道的四分之一弦距平方为 $d_{\mathbb{F}}^2(\mathbf{u},\mathfrak{t}_\infty)=1/(1+r^2)\le1/16$。选定的量化器据标量绝对值读出最高标量壳 $b_w=7$。各空间分量的绝对值至多为 $\frac{2r}{1+r^2}$，沿坐标轴可达到此上界。采用选定的量化器时，在大半径分支上，要求半径为 $r$ 的实球面各方向均归入终末格 `(7, 0, 0, 0)` 的条件为 $\frac{2r}{1+r^2}<\frac{1}{8}$，即 $r>8+\sqrt{63}$。因此任意 $r\ge16$ 都归入该格。沿轴取 $\mathbf{u}=(15,0,0)$ 时，$\lfloor8\cdot\frac{15}{113}\rfloor=1$，落入 `(7, 1, 0, 0)`。

| 径向标度 $r = \lVert\mathbf{u}\rVert$ | 首坐标 $\Phi_0(r) = \frac{1-r^2}{1+r^2}$ | 距原点折叠距 $d_{\mathbb{F}}^2(\mathbf{u},\mathbf{0})$ | 距喉道折叠距 $d_{\mathbb{F}}^2(\mathbf{u},\mathfrak{t}_\infty)$ | 几何位置与选定的 $\mathbb{F}_{64}$ 读出 |
| :---: | :---: | :---: | :---: | :--- |
| $r = 0$（中央凹原点） | $+1$ | $0$ | $1$ | 北极焦点心 $\Phi(\mathbf{0}) = (1,0,0,0)$ |
| $r = 1$（自对偶腰环） | $0$ | $\frac{1}{2} = \kappa^*$ | $\frac{1}{2} = \kappa^*$ | 赤道自对偶分水岭 $r = 1/r$ |
| $r = 3$（紫外／外区阈值） | $-\frac{4}{5}$ | $\frac{9}{10}$ | $\frac{1}{10} < \frac{1}{8} = \varepsilon_{\mathrm{self}}$ | 跨入喉道邻域（四分之一弦距平方跌破 $\frac{1}{8}$） |
| $r^2 \ge 15$（超视界喉壳） | $\le -\frac{7}{8}$ | $\ge \frac{15}{16}$ | $\le \frac{1}{16} < \frac{1}{8}$ | 最高标量壳 $b_w=7$。$r>8+\sqrt{63}$ 时全归终末格 `(7,0,0,0)`，包括 $r\ge16$。 |

2. **免除零内禀中央凹旋子联络（Foveal Spinor Connection）：转动合成的吉布斯向量律，及其与相对论速度合成的对照**：传统球极坐标卡在赤道喉道 $w = 0$（如 `throatInf = [0 : 1 : 2 : -1]`）处因除以 $w$ 而触发除零崩溃。在 `RFOG` 中，观察者将注视焦点移至旋量 $a = [w_a : \mathbf{x}_a] \neq \mathbf{0}$ 的重定心变换直接定义为无除法的**四元数共轭左乘联络**：

   $$
   p \ominus_{\mathcal{Q}} a \;:=\; \overline{a}\cdot p \;=\; \bigl[\,w_a w_p + \mathbf{x}_a \cdot \mathbf{x}_p \;:\; w_a\mathbf{x}_p - w_p\mathbf{x}_a - \mathbf{x}_a \times \mathbf{x}_p\,\bigr].
   $$

   这一纯整多项式双线性映射同时具备四重精确几何刚性：
   - **全局零奇点（免除零过喉）**：即便事件点落在 $w_p = 0$ 的赤道喉道上，只要 $a, p \neq \mathbf{0}$，由四元数模方可乘性 $\lVert\overline{a}\cdot p\rVert^2 = \lVert a\rVert^2\lVert p\rVert^2 > 0$（[`normSq_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.normSq_mul)，`LEAN ✓`），输出齐次整四元组永不归零、全程零除法；
   - **精确自归中（一步回原点）**：$a \ominus_{\mathcal{Q}} a = \overline{a}\cdot a = [\lVert a\rVert^2 : \mathbf{0}] \equiv [1 : 0 : 0 : 0]$，一步把观察者自身焦点精确拉回中央凹原点；
   - **全局 $\kappa$ 等距不变**：因四元数实内积满足 $\langle\overline{a}p, \overline{a}q\rangle = \lVert a\rVert^2\langle p, q\rangle$，恒有 $\kappa(p \ominus_{\mathcal{Q}} a, q \ominus_{\mathcal{Q}} a) = \frac{\lVert a\rVert^4\langle p,q\rangle^2}{(\lVert a\rVert^2\lVert p\rVert^2)(\lVert a\rVert^2\lVert q\rVert^2)} \equiv \kappa(p, q)$；
   - **局部仿射投影显影**：在局部仿射卡 $w_a = w_p = 1$（$\mathbf{u}_a = \mathbf{x}_a,\; \mathbf{u}_p = \mathbf{x}_p$，$1 + \mathbf{u}_a\cdot\mathbf{u}_p \neq 0$）下投影归一化，联络立即化为

   $$
   \mathbf{u}_{p \ominus_{\mathcal{Q}} a} \;=\; \frac{\mathbf{u}_p - \mathbf{u}_a - \mathbf{u}_a \times \mathbf{u}_p}{1 + \mathbf{u}_a \cdot \mathbf{u}_p},
   $$

   这是转动合成的吉布斯向量律，即罗德里格斯—吉布斯向量的合成律（`手工推导`）。把 $[1 : \mathbf{u}]$ 读作绕 $\mathbf{u}$ 方向转过角 $\theta$ 的旋子，$\lVert\mathbf{u}\rVert = \tan\frac{\theta}{2}$，则 $\overline{a}\cdot p$ 是 $a$ 的逆转动与 $p$ 的转动的合成，共线时上式化为正切差角公式 $\tan\frac{\theta_p - \theta_a}{2} = \frac{u_p - u_a}{1 + u_a u_p}$。分母 $1 + \mathbf{u}_a\cdot\mathbf{u}_p$ 与反对称叉乘项 $-\mathbf{u}_a \times \mathbf{u}_p$ 都出自四元数乘法，属于转动，叉乘项记录两个转动不可交换。

   取共线吉布斯坐标 $u_a=\frac12$、$u_p=-\frac12$，其相对吉布斯坐标为 $-\frac43$。另取普通速度 $v_a=\frac12$、$v_p=-\frac12$，以光速为单位，则相对速度为 $\frac{v_p-v_a}{1-v_a v_p}=-\frac45$。重定心 $p \mapsto \overline{a}\cdot p$ 是左平移，把端点比值当作边输运时，闭路上的因子逐一抵消（[§39.13.2](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-2)），所以这条规则自身不产生进动。

   相对论的合成出现在滤波一侧（[@rem-ch39-axiom-omega-tier2-velocity-and-de-sitter]，[§39.10.2](ch39-s40-gr-qm-geometric-unification-and-purity-curvature-identity.md#sec-ch39-40-2)）。对纯虚四元数 $w$，记 $F_w(q) := q - w\,q\,i$；取 $w = \nu n$ 时它就是强度为 $\nu$、轴为 $n$ 的滤波 $I + \nu\,n\cdot\sigma$ 写在四元数上（Lean 以 $-k$ 为滤波轴陈述这一对应，[`spinCoords_filter_neg_k`](lean:D5/S3/Geometry/Lorentz/QuaternionBlochCenter.spinCoords_filter_neg_k)；对 $q$ 与 $w$ 同时施加 $x\mapsto(1-j)x(1-j)^{-1}$，把右轴 $-k$ 换到 $i$，`手工推导`）。设 $\lVert w_1\rVert, \lVert w_2\rVert < 1$，先作用 $F_{w_2}$、再作用 $F_{w_1}$，并记 $c := 1 - w_1 w_2 = (1 + w_1\cdot w_2) - w_1\times w_2$，则 $c \neq 0$，且

   $$
   F_{w_1}F_{w_2} \;=\; L_c \circ F_m \;=\; F_{m'} \circ L_c, \qquad m \;=\; c^{-1}(w_1 + w_2), \qquad m' \;=\; (w_1 + w_2)\,c^{-1} \;=\; c\,m\,c^{-1},
   $$

   其中 $L_c$ 是左乘 $c$；$m$ 仍是纯虚四元数，$\lVert m\rVert < 1$，并且 $\lVert c\rVert^2\bigl(1 - \lVert m\rVert^2\bigr) = \bigl(1 - \lVert w_1\rVert^2\bigr)\bigl(1 - \lVert w_2\rVert^2\bigr)$（[`ordered_factors`](lean:D5/S3/Geometry/Lorentz/QuaternionBoostFactor.ordered_factors)、[`ordered_polar_factor`](lean:D5/S3/Geometry/Lorentz/QuaternionBoostFactor.ordered_polar_factor)、[`ordered_outgoing_factor`](lean:D5/S3/Geometry/Lorentz/QuaternionBoostFactor.ordered_outgoing_factor)，`LEAN ✓`）。两次滤波因而合成一次滤波再接一个转动。叉乘项 $-w_1\times w_2$ 落在转动因子 $c$ 里：$c/\lVert c\rVert$ 是托马斯—维格纳转动，转角 $\theta_W$ 满足 $\tan\frac{\theta_W}{2} = \frac{\lVert w_1\times w_2\rVert}{1 + w_1\cdot w_2}$，与 [@thm-two-boost-wigner-image] 的半转角一致（`手工推导`）。$m$ 是转动之前的半速度，$m'$ 是完整复合输出的半速度。共线时 $c$ 是实数，没有转动，$m = m' = \frac{\nu_1 + \nu_2}{1 + \nu_1\nu_2}\,n$。把 $(I + w_1\cdot\sigma)(I + w_2\cdot\sigma)$ 作用在布洛赫球心上，只要 $c \neq 0$，归一化输出的布洛赫向量就是 $\frac{2\,m'}{1 + \lVert m'\rVert^2}$（[`outgoing_center`](lean:D5/S3/Geometry/Lorentz/QuaternionBlochCenter.outgoing_center)，`LEAN ✓`），它等于两个速度 $\mathbf{v}_j = \frac{2w_j}{1 + \lVert w_j\rVert^2}$ 的爱因斯坦和 $\mathbf{v}_1 \oplus \mathbf{v}_2$（`手工推导`，与该注记所引的文献结果一致）。例如 $w_1 = \frac{i}{2}$、$w_2 = \frac{j}{2}$ 给出 $c = 1 - \frac{k}{4}$、$m = \frac{6i + 10j}{17}$、$m' = \frac{10i + 6j}{17}$，输出布洛赫向量 $\frac{4}{5}i + \frac{12}{25}j$：后作用的速度 $\frac{4}{5}i$ 不变，先作用的速度 $\frac{4}{5}j$ 乘上 $\gamma^{-1} = \frac{3}{5}$，转角满足 $\tan\frac{\theta_W}{2} = \frac{1}{4}$（`NUM`）。对相对滤波序列 $F_{-w_a}F_{w_p}$，记 $c=1+w_a w_p$、$s=w_p-w_a$。转动之前的滤波半速度为 $c^{-1}s$。整个序列作用于球心所得的普通速度为 $\frac{2m^\prime}{1+\lVert m^\prime\rVert^2}$，其中 $m^\prime=sc^{-1}$。共线时两种半速度相等，带符号值为 $\frac{\nu_p-\nu_a}{1-\nu_a\nu_p}$。例如 $w_a=i/2$、$w_p=-i/2$ 时，半速度为 $-4i/5$，普通速度为 $-40i/41$。把吉布斯律的叉乘项称作托马斯—维格纳进动，只是两条公式形状上的类比（`MODEL`）。

3. **等距旋子群 $\mathrm{PGSO}(4, \mathbb{Q})$ 对比射影中央凹变焦 $\mathbf{U}_{\mathrm{Klein}}^{-1}$**：双侧有理四元数旋子作用与跨喉道莫比乌斯换列重整分掌“刚体旋转”与“尺度变焦”两类射影变换：

   $$
   \mathrm{PGSO}(4, \mathbb{Q}) \cong \bigl(\mathbb{H}(\mathbb{Q})^\times/\mathbb{Q}^\times\bigr)^2:\;\; p \longmapsto \ell\,p\,\overline{r}\;\;(\text{保 }\kappa\text{ 等距}) \qquad\text{对比}\qquad \mathbf{U}_{\mathrm{Klein}}^{-1}\;\;(\text{64}\to\text{64 射影穿喉变焦},\; \det\mathbf{G}_3 > 0),
   $$

   前者（$\ell, r \in \mathbb{H}(\mathbb{Q})^\times$）把 $\mathbb{Q}^4$ 的长度统一乘以 $\lVert\ell\rVert\,\lVert r\rVert$，因而在射线上严格保持重叠核 $\kappa(p, q)$ 与球面体积元（在单位代表元上 $\kappa=(2\kappa_A-1)^2$，而 $\kappa_A$ 的双侧不变性见 [`kappa_mul_mul`](lean:D5/S3/Quantum/AURICOmega/QuaternionTwoPointHomogeneity.kappa_mul_mul)，`LEAN ✓`；归一到单位代表元这一步为 `手工推导`）。长度平方的倍率 $\lVert\ell\rVert^2\lVert r\rVert^2$ 不必是有理数的平方，例如 $\ell = 1 + \mathbf{i}$、$r = 1$ 时等于 $2$，再用有理数归一也成不了 $\mathrm{SO}(4, \mathbb{Q})$ 中的矩阵，所以这个群严格大于 $\mathrm{SO}(4, \mathbb{Q})/\{\pm 1\}$（`手工推导`）。后者在 $L_{\max} = 3$ 视界喉道处执行莫比乌斯换列逆标架变换 $\mathbf{U}_{\mathrm{Klein}}^{-1}$（$\det\mathbf{U}_{\mathrm{Klein}} < 0$）。它把大圆弧送到大圆弧，保持三射线的线性无关，因而保持严格外凸符号 $\det\mathbf{G}_3 > 0$，定向则随负行列式翻转。它不保弧长与夹角：以 $(4,2,1)$、$(3,2,1)$、$(3,2,0)$ 为顶点的叶胞，三个内角约为 $83.8^\circ$、$68.2^\circ$、$29.0^\circ$，送回母格后全是 $90^\circ$（`NUM`）。正是靠这种拉伸，局部叶焦点才无损放大为新一代全视场父格。

---

## 39.12.2 八分弧元 64 = 56 + 8 算符与纯有理贝尔—齐雷尔松纠缠律 {#sec-ch39-42-2}

接着我们将本版锁文件解析出的提交下支撑四元数比较同构与秩八极大闭合、流群与凯莱伴随旋转等距、最短门球面三角和乐与 $\mathrm{SL}(2,\mathbb{C})$ 天球莫比乌斯等变、经典纤维界与兰道—齐雷尔松紧上界、佩尔—切比雪夫整系数恒等式及一般有限记录正交捏合的十六条通用冻结定理（佩绿色 **`LEAN ✓`** 徽章）汇总如下：

::: {.theorem #thm-ch39-rfog-spinor-holonomy-bell-pell-anchors title="三元比较四元数同构与秩五秩八界、流群与凯莱伴随等距、最短门三角和乐与 SL(2,ℂ) 莫比乌斯分解、经典—兰道—齐雷尔松关联界、佩尔—切比雪夫互素恒等式及未读态正交投影定理组" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/TernaryComparisonRankFive.five_le_of_hasFeatureRank,D5/S3/Quantum/AURICOmega/QuaternionModelMaximality.forall_bijective_iff_le_eight,D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant,D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.ad_dot,D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.ad_hom,D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy,D5/S3/Geometry/Lorentz/SL2CLorentzCover4D.sl2c_cartan_factorization,D5/S3/Geometry/Lorentz/SL2CLorentzCover4D.sl2c_celestial_mobius_equivariant,D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_abs_le_two,D5/S3/QuantumBounds/LandauIdentity.landau_identity,D5/S3/QuantumBounds/LandauCommutingCollapse.chsh_square_eq_four_of_local_pair_commutes,D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest,D5/S1/Recurrence/PellCompanionGcd.pell_companion_coprime,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.pell_chebyshev,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection"}
在本版锁文件解析出的提交所钉冻结声明集中，以下四组共十六项定理严格成立：

1. **三元比较单位四元数同构、非交换秩五下界与特征秩八极大性充要判据**（[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv)、[`five_le_of_hasFeatureRank`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonRankFive.five_le_of_hasFeatureRank)、[`forall_bijective_iff_le_eight`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelMaximality.forall_bijective_iff_le_eight)）：非交换且链连通的三元比较结构凡具特征秩 $r$ 必满足 $5 \le r$；若其兼具触零性与读数完备性且 $r = 5$，则对任选基点 $o \in M$ 存在保 `tri` 与 `kappa` 的双射 $u : M \simeq \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 使 $u(o) = 1$；且从单位四元数模型到特征秩 $r$ 三元比较结构的每一保 `tri` 保 `kappa` 映射皆为双射**当且仅当** $r \le 8$；

2. **有理流群保真不变、凯莱伴随旋转保积同态、最短门三角和乐与 $\mathrm{SL}(2,\mathbb{C})$ 嘉当—莫比乌斯等变**（[`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant)、[`ad_dot`](lean:D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.ad_dot)、[`ad_hom`](lean:D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.ad_hom)、[`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy)、[`sl2c_cartan_factorization`](lean:D5/S3/Geometry/Lorentz/SL2CLorentzCover4D.sl2c_cartan_factorization)、[`sl2c_celestial_mobius_equivariant`](lean:D5/S3/Geometry/Lorentz/SL2CLorentzCover4D.sl2c_celestial_mobius_equivariant)）：非零整四元数 $u, v$ 下三元流群平移保持有理重叠 $\kappa(\operatorname{triad}(a,u,v),\operatorname{triad}(b,u,v)) \approx \kappa(a,b)$，非零 $p, q$ 的有理伴随旋转保持三维点积 $\operatorname{Ad}(p,u)\cdot\operatorname{Ad}(p,v) \approx u\cdot v$ 并满足群同态 $\operatorname{Ad}(pq,v) \approx \operatorname{Ad}(p,\operatorname{Ad}(q,v))$；单位球面两两非对径三向 $(a,b,c)$（记 $S := \operatorname{triangleS}(a,b,c),\, D := \operatorname{triangleD}(a,b,c)$）的最短旋子门回路满足 $\operatorname{rotor}(c,a)\operatorname{rotor}(b,c)\operatorname{rotor}(a,b) = (S^2+D^2)^{-1/2}(S\mathbf{1} - i D\,\boldsymbol{\sigma}\cdot a)$；且任意 $A \in \mathrm{SL}(2,\mathbb{C})$ 可分解为 $A = U^{-1}\operatorname{boostZ}(\eta)V$（$U, V$ 幺正）并在非零分母处满足天球分式线性等变 $((A\psi)_0)/((A\psi)_1) = \operatorname{mobius}_A(\psi_0/\psi_1)$；

3. **经典确定性纤维 CHSH 界、兰道平方恒等式、局域对易坍缩与双比特齐雷尔松紧最大值**（[`classical_chsh_abs_le_two`](lean:D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_abs_le_two)、[`landau_identity`](lean:D5/S3/QuantumBounds/LandauIdentity.landau_identity)、[`chsh_square_eq_four_of_local_pair_commutes`](lean:D5/S3/QuantumBounds/LandauCommutingCollapse.chsh_square_eq_four_of_local_pair_commutes)、[`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest)）：有限纤维类型上的任意概率归一确定性纤维模型满足 $\lvert\operatorname{classicalCHSH}(\mu, \mathrm{model})\rvert \le 2$；有限维厄米对合测量对 $(A_0, A_1)$ 与 $(B_0, B_1)$ 的 CHSH 算符 $S$ 恒满足兰道平方律 $S^2 = 4\mathbf{1} - [A_0, A_1] \otimes [B_0, B_1]$，一旦 $A_0 A_1 = A_1 A_0$ 或 $B_0 B_1 = B_1 B_0$ 即坍缩为 $S^2 = 4\mathbf{1}$；而在全体双比特半正定迹一态上，标准见证算符 `CHSHWitness.chshOperator` 的实迹期望以 $2\sqrt{2}$ 为精确可达最大值（`IsGreatest`）；

4. **佩尔与伴随佩尔序列互素律、切比雪夫—佩尔整多项式恒等式与未读态希尔伯特—施密特正交投影**（[`pell_companion_coprime`](lean:D5/S1/Recurrence/PellCompanionGcd.pell_companion_coprime)、[`pell_chebyshev`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.pell_chebyshev)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)）：对一切自然数 $n$，佩尔数 $P_n$ 与伴随佩尔数 $Q_n$ 严格互素 $\operatorname{Coprime}(P_n, Q_n)$，且整系数切比雪夫多项式恒满足 $T_{n+1}(x)^2 - (x^2 - 1)U_n(x)^2 = 1$；同时对任意有限记录测量 `IsRecordMeasurement P`，未读捏合映射 $\operatorname{unreadState}(P)$ 幂等、迹自伴，将任意方阵 $X$ 正交投影至块对角子空间并满足勾股恒等式 $\lVert X\rVert_{\mathrm{HS}}^2 = \lVert\operatorname{unreadState}(P)(X)\rVert_{\mathrm{HS}}^2 + \lVert X - \operatorname{unreadState}(P)(X)\rVert_{\mathrm{HS}}^2$。
:::

::: proof
第 1 组由格拉姆特征嵌入、完备性满射与特征秩八刚性证出。第 2 组在整四元数与有理三维向量上核验流群与伴随恒等式，并结合泡利旋子乘法、厄米极分解奇异值对角化及射影旋量比计算完成。第 3 组由每条纤维 $\pm 2$ 凸组合、对合代数展开 $S^2$ 及最大特征值 $2\sqrt{2}$ 本征态见证给出。第 4 组由 $Q_n^2 - 2P_n^2 = (-1)^n$ 导出互素，对 $n$ 归纳核验切比雪夫佩尔恒等式，并由正交投影幂等迹循环消去交叉项证出勾股分解。完整证明由 Lean 内核检查。
:::

现在我们回答量子基础中一个长期令人着迷的追问：**既然教科书齐雷尔松极值写作无理数 $2\sqrt{2} \approx 2.828427$，一个从头到尾禁止任何无理数进入公理的纯有理理论 `RFOG`，如何精确刻画贝尔非定域违背与量子—经典边界？**

答案直接生长在单枚八分弧元 $\mathcal{Q}_\Omega$ 的三刀正交二进制寄存器 $\mathcal{H}_{\mathrm{Oct}} = \mathbb{Q}^2 \otimes \mathbb{Q}^2 \otimes \mathbb{Q}^2 \cong \mathbb{Q}^8$（基矢 $\lvert b_1 b_2 b_3\rangle$，对应 `64 = 56 + 8` 有理算符空间）之上（以下算符迹恒等式属精确有限维有理线性代数 **`手工推导` / `NUM`**；与[§30.12.4](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#sec-ch30-12-4) 的认识论口径严格一致：此处第一刀与第二刀算符对易来自单枚弧元内部三刀寄存器的张量积结构，而无需预设复合张量积 $\mathcal{H}_A \otimes \mathcal{H}_B$、直接从多枚类空分离原胞的比较输运中涌现远距贝尔关联仍是严格标红的 **`OPEN`** 问题）：

1. **纯有理勾股旋子对合测量与 $64$ 元全迹精确公式**：在 $\mathcal{H}_{\mathrm{Oct}} \cong \mathbb{Q}^8$（下标 $0,\dots,7$ 依次对应二进制卦限基 $\lvert 000\rangle,\dots,\lvert 111\rangle$）中，取整幅贝尔种子态并经观察者注意力捏合率 $\eta \in \mathbb{Q} \cap [0, 1]$ 调制得 $8 \times 8$ 有理密度算符 $\boldsymbol{\rho}_{\mathrm{Bell}}(\eta)$（其余 $60$ 个矩阵元全为 $0$）：

   $$
   \boldsymbol{\psi}_{\mathrm{Bell}} \;:=\; \lvert 000\rangle + \lvert 110\rangle \;=\; [1,0,0,0,0,0,1,0]^\top \;\in\; \mathbb{Z}^8, \qquad \rho_{00} = \rho_{66} = \frac{1}{2}, \qquad \rho_{06} = \rho_{60} = \frac{1 - \eta}{2}.
   $$

   在第一刀子寄存器上取整泡利对合 $A_0 := Z_1 = Z \otimes I_2 \otimes I_2$、$A_1 := X_1 = X \otimes I_2 \otimes I_2$；在第二刀子寄存器上，任取一组**本原勾股整数组 $(a, b, c) \in \mathbb{Z}_{>0}^3$**（满足 $a^2 + b^2 = c^2$），构造零根号有理旋转对合测量对：

   $$
   B_0 \;:=\; \frac{a\,Z_2 + b\,X_2}{c}, \qquad B_1 \;:=\; \frac{b\,Z_2 - a\,X_2}{c} \qquad \Bigl(B_0^2 \;=\; B_1^2 \;=\; \frac{a^2 + b^2}{c^2}\mathbf{I}_8 \;=\; \mathbf{I}_8,\;\; [A_\alpha, B_\beta] \;=\; \mathbf{0}\Bigr).
   $$

   展开全 $8 \times 8 = 64$ 元有理 CHSH 算符并验证其兰道对合平方算符结构（[`landau_identity`](lean:D5/S3/QuantumBounds/LandauIdentity.landau_identity)）：

   $$
   \mathcal{C}(a, b, c) \;:=\; A_0(B_0 + B_1) + A_1(B_0 - B_1) \;=\; \frac{a + b}{c}(Z_1 Z_2 + X_1 X_2) + \frac{b - a}{c}(Z_1 X_2 - X_1 Z_2).
   $$

   因 $\operatorname{Tr}(\boldsymbol{\rho}_{\mathrm{Bell}}(\eta) Z_1 Z_2) = \frac{1}{2} + \frac{1}{2} = 1$、$\operatorname{Tr}(\boldsymbol{\rho}_{\mathrm{Bell}}(\eta) X_1 X_2) = 2\cdot\frac{1-\eta}{2} = 1 - \eta$ 且反对称交叉项迹恒为零，对一切勾股数组 $(a,b,c)$ 与有理捏合率 $\eta$，关联期望恒为纯粹有理数：

   $$
   \langle\mathcal{C}\rangle_\eta \;=\; \operatorname{Tr}\bigl(\boldsymbol{\rho}_{\mathrm{Bell}}(\eta)\,\mathcal{C}(a,b,c)\bigr) \;=\; \frac{a + b}{c}\,(2 - \eta) \;\in\; \mathbb{Q}, \qquad \langle\mathcal{C}\rangle_0^2 \;=\; \frac{4(a + b)^2}{c^2} \;\equiv\; \mathbf{8} - \frac{4(a - b)^2}{c^2}!
   $$

2. **佩尔近等腰旋子阶梯与平方上确界 $\mathbf{8}$**：在全部勾股数组中，令两直角边之差锁定最小正整数 $\lvert a - b\rvert = 1$（欧几里得参数从 $(m,n)=(2,1)$ 起按 $(m,n)\mapsto(2m+n,m)$ 生成无穷近等腰佩尔勾股阶梯，递推见 [@thm-ch39-rational-chsh-cutoff]；斜边 $c=m^2+n^2$ 满足 $c_{k+1} = 6c_k - c_{k-1}$，`手工推导`）：
   - **首阶埃及勾股旋子 $(3, 4, 5)$**：$\langle\mathcal{C}\rangle_0 = \frac{14}{5} = \mathbf{2.8} > 2$，平方值 $\langle\mathcal{C}\rangle_0^2 = \frac{196}{25} = \mathbf{7.84} = 8 - \frac{4}{25} > 4$，仅凭最简整数比 $(3,4,5)$ 即大幅击穿经典纤维上限 $2$（平方界 $4$，[`classical_chsh_abs_le_two`](lean:D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_abs_le_two)）；
   - **高阶佩尔旋子加密**：攀升至第二阶 $(20, 21, 29)$ 得 $\langle\mathcal{C}\rangle_0 = \frac{82}{29} \approx 2.827586$、$\langle\mathcal{C}\rangle_0^2 = \frac{6724}{841} = \mathbf{8 - \frac{4}{841}}$；攀升至第三阶 $(119, 120, 169)$ 得 $\langle\mathcal{C}\rangle_0 = \frac{478}{169}$、$\langle\mathcal{C}\rangle_0^2 = \frac{228{,}484}{28{,}561} = \mathbf{8 - \frac{4}{28{,}561}}$；
   - **有理单调收敛至整数顶棚 $\mathbf{8}$**：随着 $c_k \to \infty$，有理亏格 $\Delta_{\mathrm{CHSH}}(c_k) := \frac{4}{c_k^2} \searrow 0$，$\langle\mathcal{C}\rangle_0^2$ 从下方单调有理收敛于整数上确界 **$\mathbf{8}$**——它正是二次扩域零公理锚点 [`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell) 的 $(2\sqrt{2})^2 = 8$，也是紧极大值 [`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest) 的平方！另有两个 $8$ 要分开看：三元比较的特征秩八封顶 [`forall_bijective_iff_le_eight`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelMaximality.forall_bijective_iff_le_eight)，以及寄存器维数 $\dim\mathcal{H}_{\mathrm{Oct}} = 2^3$。它们与 CHSH 顶棚只是数值相同，来源各自独立：两比特的四维空间已经给出平方上确界 $8$，寄存器维数再增加也不会改变它。

下表展示前四阶佩尔近等腰勾股旋子阶梯向整数顶棚 $\mathbf{8}$ 的精确有理逼近轨迹：

| 佩尔旋子阶 $k$ | 近等腰勾股数组 $(a_k, b_k, c_k)$ | 纯量子关联 $\langle\mathcal{C}\rangle_0 = \frac{2(a_k+b_k)}{c_k}$ | 平方期望 $\langle\mathcal{C}\rangle_0^2 = 8 - \frac{4}{c_k^2}$ | 齐雷尔松有理亏格 $\Delta_{\mathrm{CHSH}}$ | 本组读数达到经典界的捏合率 $\eta_c$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $k = 1$ | $(3, 4, 5)$ | $\frac{14}{5} = 2.800000$ | $\frac{196}{25} = 7.840000$ | $\frac{4}{25} = 0.16$ | $\mathbf{\frac{4}{7}} \approx 0.571429$ |
| $k = 2$ | $(20, 21, 29)$ | $\frac{82}{29} \approx 2.827586$ | $\frac{6724}{841} \approx 7.995244$ | $\frac{4}{841} \approx 4.76\times 10^{-3}$ | $\frac{24}{41} \approx 0.585366$ |
| $k = 3$ | $(119, 120, 169)$ | $\frac{478}{169} \approx 2.828402$ | $\frac{228{,}484}{28{,}561} \approx 7.999860$ | $\frac{4}{28{,}561} \approx 1.40\times 10^{-4}$ | $\frac{140}{239} \approx 0.585774$ |
| $k = 4$ | $(696, 697, 985)$ | $\frac{2786}{985} \approx 2.828426$ | $\frac{7{,}761{,}796}{970{,}225} \approx 7.999996$ | $\frac{4}{970{,}225} \approx 4.12\times 10^{-6}$ | $\frac{816}{1393} \approx 0.585786$ |
| $k \to \infty$ | $c_{k+1} = 6c_k - c_{k-1}$ | $\nearrow\; 2\sqrt{2}$（代数元 `QSqrt2.bell`） | **$\nearrow\; \mathbf{8}$** | $\searrow\; 0$ | $\nearrow\; 2 - \sqrt{2}$ |

::: {.theorem #thm-ch39-rational-chsh-cutoff title="给定斜边上限时平面有理 CHSH 的最大平方值" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/RationalCHSHCutoff.sharp_rational_chsh_cutoff"}
给定整数斜边上限 $C\ge5$，允许本节这族测量中所有满足 $c\le C$ 的正本原勾股三元组。令 $(m_1,n_1)=(2,1)$，按 $(m_{k+1},n_{k+1})=(2m_k+n_k,m_k)$ 递推。取 $c_k=m_k^2+n_k^2$ 为不超过 $C$ 的最后一档，则纯态最大平方读数为 $8-4/c_k^2$，在该档旋子上取等。比如 $C=13$ 时，最优斜边仍是 5，平方亏格为 $4/25$。
:::

用 Euclid 参数写出归一化边差 $D(m,n)=(m^2-2mn-n^2)/(m^2+n^2)$。它随比值 $n/m$ 严格递减，反射参数 $(m+n,m-n)$ 让 $D$ 变号。在 Pell 档，这两条边界射线张成行列式为 $\pm1$ 的整数基底。任何严格减小 $|D|$ 的整数参数，在该基底下有两个正整数系数。两系数各取 1 时，得到下一档 $(2m+n,m)$，也得到严格改善所需的最小斜边。把这一结论代入 $8-\langle\mathcal C\rangle_0^2=4D^2$ 即可逐档求出最大值。 [逐上限的精确复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-rational-chsh-cutoff.py)

放开平面限制，前两个子寄存器仍取种子 $\lvert00\rangle+\lvert11\rangle$，让四个测量方向各自取遍三维单位球面上的有理点，方向 $(x,y,z)$ 对应算符 $xX+yY+zZ$；有 $Y$ 分量时，矩阵元在 $\mathbb{Q}(i)$ 中。这时 CHSH 读数恰好取遍满足 $s^2<8$ 且既约分母为奇数的全部有理数 $s$（`手工推导`，证明见[附录 G.8](appendix-g.md#sec-appendix-g-rational-chsh)）：$7/3$ 取得到，$5/2$ 永远取不到。读数写成既约分数 $p/q$ 时，$8-s^2\ge4/q^2$，除 $s=\pm2$ 外，恰好在上面佩尔阶梯的各档及其反号处取等。四个方向共面时 $p$ 必为偶数，所以 $31/11$ 这样分子为奇数的读数要离开平面才能得到。这里的 $q$ 是读数的分母，不是方向的分母；限制方向的分母时，最大值见 [@rem-ch39-cutoff-readings-and-bell-data] 的读法一。限制每一对夹角的余弦与正弦的分母时，同一佩尔阶梯对任意方向都成立，见该注记中读法二之后的一段。

3. **固定 $(3,4,5)$ 测量的 CHSH 交叉点 $\eta_c = \frac{4}{7}$**：当观察者注意力捏合率 $\eta$ 从 $0$ 增大至 $1$ 时，跨卦限相干元 $\frac{1-\eta}{2}$ 被线性压低（[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)）。令 $\langle\mathcal{C}\rangle_{\eta_c} = \frac{a+b}{c}(2 - \eta_c) = 2$，即得精确有理**该组测量的交叉点**：

   $$
   \eta_c(a, b, c) \;=\; 2 - \frac{2c}{a + b} \;\in\; \mathbb{Q} \cap (0, 1), \qquad \eta_c(3, 4, 5) \;=\; 2 - \frac{10}{7} \;=\; \mathbf{\frac{4}{7}}.
   $$

   对固定的 $(3,4,5)$ 测量，读数从 $14/5$ 降至 $7/5$，在 $\eta=4/7$ 处等于 $2$。同一态改用表中的 $(20,21,29)$ 测量，在该点仍给出 $410/203>2$。

   这里的捏合固定在计算基上，保留 $\langle Z_1Z_2\rangle=1$。对同一种子改用无背景的门时，$\langle Z_1Z_2\rangle$ 与 $\langle X_1X_2\rangle$ 始终相等，同一组测量的读数是 $2(a+b)\lvert1+2z\rvert^2/(9c)$，其中 $z$ 是该门的一个复数。所以 $\eta>0$ 的固定基捏合态不能这样得到。 [@rem-appe-background-free-records]

   要检验态本身，保留 Alice 的 $A_0=Z_1,A_1=X_1$，让 Bob 可以独立选择两个有理自伴对合。记 $d=1-\eta$。对 $d>0$，取有理数 $0<t<d$，令 $u=(1-t^2)/(1+t^2)$、$v=2t/(1+t^2)$，取 $B_0=uZ_2+vX_2$、$B_1=uZ_2-vX_2$。由 $u^2+v^2=1$，两次测量的结果均为 $\pm1$。将 $\langle Z_1Z_2\rangle=1$ 与 $\langle X_1X_2\rangle=d$ 代入 CHSH 算符，得到
   $$
   \langle\mathcal C\rangle-2=2(u+dv)-2=\frac{4t(d-t)}{1+t^2}>0 .
   $$
   例如 $\eta=3/4$、$t=1/8$ 时，$(u,v)=(63,16)/65$，读数为 $134/65$。在 $\eta=1$，态是 $\lvert000\rangle$ 与 $\lvert110\rangle$ 的等权经典混合，对这两个寄存器的局部测量均满足 CHSH 界。局部算符对易可以独立推出兰道平方恒等式的退化；改变 $\eta$ 的计算作用在态上。[局部对易情形](lean:D5/S3/QuantumBounds/LandauCommutingCollapse.chsh_square_eq_four_of_local_pair_commutes)

---

## 39.12.3 计算工程范式（Octarcon-64）、三项观测方案与认识论边界 {#sec-ch39-42-3}

我们将 `RFOG` 的五项结构与条件、中央凹旋子联络与有理贝尔—齐雷尔松纠缠律正式凝练为统一模型定义，并在具体整数基准上完成全链路算术核验：

::: {.definition #def-ch39-rfog-five-axiom-and-foveal-spinor-model title="有理折叠弧元几何动力学（RFOG）的导出几何、选定读出与模型条件（MODEL）"}
**有理折叠弧元几何动力学（`RFOG`，`MODEL`）**采用导出的有理射影载体、平方折叠与格拉姆非负性（I–III），并选取 $\mathbb{F}_{64}$ 分格读出与奇偶约定、射流与帧深条件（IV）以及观察协议（V）。下式第一项为完整有理代表元上的观察者重定心恒等式，另两项给出选定单胞寄存器的勾股贝尔关联与纯度平衡。

$$
p \ominus_{\mathcal{Q}} a \;:=\; \overline{a}\cdot p \quad\Bigl(\kappa(p\ominus_{\mathcal{Q}} a,\, q\ominus_{\mathcal{Q}} a) \equiv \kappa(p,q)\Bigr), \qquad \langle\mathcal{C}\rangle_\eta \;=\; \frac{a + b}{c}(2 - \eta), \qquad \mathcal{P}(\eta) + S_\Omega(\eta) \;\equiv\; 1.
$$
:::

::: {.example #ex-ch39-rfog-foveal-transport-and-pell-chsh-audit title="定量核验：希尔伯特 90 反演等距、w = 0 喉道免除零输运与佩尔 CHSH 测量读数"}
我们在精确整数与有理分数算术下逐项复核 `RFOG` 的四组核心基准读数（`手工推导` / `NUM`）：

1. **希尔伯特 90 折叠与倒数反演等距对账**：取 $\mathbf{u} = (2, -1, 3)$（$\lVert\mathbf{u}\rVert^2 = 14$，$1 + \lVert\mathbf{u}\rVert^2 = 15$）与 $\mathbf{v} = (1, 4, -2)$（$\lVert\mathbf{v}\rVert^2 = 21$，$1 + \lVert\mathbf{v}\rVert^2 = 22$），差模方 $\lVert\mathbf{u} - \mathbf{v}\rVert^2 = 1 + 25 + 25 = 51$。对比原图卡与倒数反演 $\mathcal{I}(\mathbf{u}) = \mathbf{u}/\lVert\mathbf{u}\rVert^2$：

| 检验坐标点 | 希尔伯特 90 球面点 $\Phi(\cdot) \in S^3(\mathbb{Q})$ | 首坐标翻转核验 | 折叠弦距平方 $d_{\mathbb{F}}^2$ |
| :--- | :---: | :---: | :---: |
| $\mathbf{u} = (2,-1,3),\; \mathbf{v} = (1,4,-2)$ | $\Phi(\mathbf{u}) = (-\frac{13}{15}, \frac{4}{15}, -\frac{2}{15}, \frac{6}{15}),\; \Phi(\mathbf{v}) = (-\frac{10}{11}, \frac{1}{11}, \frac{4}{11}, -\frac{2}{11})$ | $\Phi_0(\mathbf{u}) = -\frac{13}{15}$ | $\frac{51}{15 \times 22} = \mathbf{\frac{17}{110}}$ |
| $\mathcal{I}(\mathbf{u}) = (\frac{1}{7},-\frac{1}{14},\frac{3}{14}),\; \mathcal{I}(\mathbf{v}) = (\frac{1}{21},\frac{4}{21},-\frac{2}{21})$ | $\Phi(\mathcal{I}(\mathbf{u})) = (+\frac{13}{15}, \frac{4}{15}, -\frac{2}{15}, \frac{6}{15}),\; \Phi(\mathcal{I}(\mathbf{v})) = (+\frac{10}{11}, \frac{1}{11}, \frac{4}{11}, -\frac{2}{11})$ | $\Phi_0(\mathcal{I}(\mathbf{u})) = +\frac{13}{15} = -\Phi_0(\mathbf{u})$ | $\frac{51/(14\times 21)}{(15/14)(22/21)} = \mathbf{\frac{17}{110}}$ |

2. **$w = 0$ 视界喉道免除零中央凹输运与叉乘项账本**：取焦点旋量 $a_{\mathrm{foc}} = (1, 2, 0, 0)$（$\lVert a_{\mathrm{foc}}\rVert^2 = 5$）、事件点 $p_{\mathrm{ev}} = (1, 0, 3, 0)$（$\lVert p_{\mathrm{ev}}\rVert^2 = 10$）与赤道喉道点 $t_\infty = (0, 1, 2, -1)$（$w = 0$，$\lVert t_\infty\rVert^2 = 6$）：

| 重定心运算 $\cdot \ominus_{\mathcal{Q}} a_{\mathrm{foc}}$ | 输出齐次整四元数 $\overline{a}_{\mathrm{foc}}\cdot(\cdot)$ | 模方乘积核验 | 物理与几何意义 |
| :--- | :---: | :---: | :--- |
| $a_{\mathrm{foc}} \ominus_{\mathcal{Q}} a_{\mathrm{foc}}$ | $\mathbf{(5, 0, 0, 0)} \equiv [1:0:0:0]$ | $25 = 5 \times 5$ | 焦点一步精确自归中至中央凹原点 |
| $p_{\mathrm{ev}} \ominus_{\mathcal{Q}} a_{\mathrm{foc}}$ | $\mathbf{(1, -2, 3, -6)}$ | $50 = 5 \times 10$ | 平面输入 $(x_a=2,y_p=3)$ 经不可交换的叉乘项得到 **$z = -6 \neq 0$** |
| $t_\infty \ominus_{\mathcal{Q}} a_{\mathrm{foc}}$ | $\mathbf{(2, 1, 0, -5)}$ | $30 = 5 \times 6$ | $w=0$ 赤道喉道全程零除法，$\kappa = \frac{30^2}{50\times 30} = \mathbf{\frac{3}{5}} \equiv \kappa(p_{\mathrm{ev}}, t_\infty)$ |

3. **均匀种子 $\eta = \frac{1}{3}$ 纯度—熵分账与视界硬底线**：对均匀叠加种子 $\boldsymbol{\psi}_{\mathrm{uni}} = [1,1,1,1,1,1,1,1]^\top$（$N^2 = 8, D_4 = 8$），纯度与曲率熵满足显式有理公式：

   $$
   \mathcal{P}(\eta) \;=\; \frac{1}{8} + \frac{7}{8}(1 - \eta)^2, \qquad S_\Omega(\eta) \;=\; \frac{7}{8}\eta(2 - \eta), \qquad \mathcal{P}(\eta) + S_\Omega(\eta) \;\equiv\; 1.
   $$

   逐站复核 $\eta \in \{0, \frac{1}{3}, \frac{4}{7}, 1\}$ 四档代表读数（其中 $\eta = \frac{1}{3}$ 处 $8$ 格对角平方和 $\frac{9}{72}$ 加 $56$ 格非对角平方和 $\frac{56}{144} = \frac{28}{72}$ 给出 $\frac{37}{72}$）：

| 捏合率 $\eta$ | 跨卦限非对角元 $\frac{1-\eta}{8}$ | 量子纯度 $\mathcal{P}(\eta)$ | 曲率熵 $S_\Omega(\eta)$ | 守恒核验 $\mathcal{P} + S_\Omega$ |
| :---: | :---: | :---: | :---: | :---: |
| $\eta = 0$（纯量子端） | $\frac{1}{8}$ | $1$ | $0$ | $\mathbf{1 + 0 = 1}$ |
| $\eta = \frac{1}{3}$（弱去相干） | $\frac{1}{12}$ | $\mathbf{\frac{37}{72}}$ | $\mathbf{\frac{35}{72}}$ | $\mathbf{\frac{37}{72} + \frac{35}{72} = 1}$ |
| $\eta = \frac{4}{7}$（$(3,4,5)$ 读数为 $2$） | $\frac{3}{56}$ | $\mathbf{\frac{2}{7}}$ | $\mathbf{\frac{5}{7}}$ | $\mathbf{\frac{2}{7} + \frac{5}{7} = 1}$ |
| $\eta = 1$（视界防火墙） | $0$ | $\mathbf{\frac{1}{8}} = \varepsilon_{\mathrm{self}}$ | $\mathbf{\frac{7}{8}}$ | $\mathbf{\frac{1}{8} + \frac{7}{8} = 1}$ |

4. **佩尔勾股旋子 CHSH 阶梯与 $\eta_c = \frac{4}{7}$ 三档读数对账**：对比首两阶佩尔勾股数组 $(3,4,5)$ 与 $(20,21,29)$ 在 $\eta \in \{0, \frac{4}{7}, 1\}$ 的有理读数：

| 勾股旋子阶 $(a,b,c)$ | 纯量子端 $\eta = 0$（$\langle\mathcal{C}\rangle_0,\; \langle\mathcal{C}\rangle_0^2$） | 齐雷尔松有理亏格 $8 - \langle\mathcal{C}\rangle_0^2$ | $(3,4,5)$ 交叉点 $\eta = \frac{4}{7}$（$\langle\mathcal{C}\rangle_{4/7}$） | 视界端 $\eta = 1$（$\langle\mathcal{C}\rangle_1$） |
| :--- | :---: | :---: | :---: | :---: |
| **首阶 $(3, 4, 5)$** | $\mathbf{\frac{14}{5}} = 2.8,\;\; \mathbf{\frac{196}{25}} = 7.84 > 4$ | $\frac{4}{25} = 0.16$ | **$\mathbf{2}$（经典临界点 $\langle\mathcal{C}\rangle^2 = 4$）** | $\mathbf{\frac{7}{5}} = 1.4 < 2$ |
| **二阶 $(20, 21, 29)$** | $\mathbf{\frac{82}{29}} \approx 2.8276,\;\; \mathbf{\frac{6724}{841}} \approx 7.9952$ | $\frac{4}{841} \approx 0.00476$ | $\frac{410}{203} > 2$（自身阈值 $\eta_c = \frac{24}{41}$） | $\mathbf{\frac{41}{29}} \approx 1.4138 < 2$ |
:::

本节给出 `Octarcon-64` 齐次整数计算方案，并列出三项可以发展为精密观测检验的 `MODEL` 方案。

| 工程／观测方案 | 参照模型 | `RFOG` 中已给出的结构 | 形成观测检验还需确定的量 |
| :--- | :--- | :--- | :--- |
| **1. 计算工程范式（`Octarcon-64`）** | 浮点欧氏坐标 $[x,y,z]$、矩阵求逆与球极除零奇点，长程积分累积舍入漂移与梯度爆炸 | 本原齐次整四元数 $[w:x:y:z]$ 配免除零共轭输运 $\overline{a}\cdot p$ 与 $\mathbb{F}_{64}$ 雅可比有界度规 | $N$ 体天体力学、三维视觉 SLAM 相机位姿图与无梯度爆炸几何神经网络 |
| **2. 观测方案 I · 离散齐雷尔松亏格** | 标准量子力学的无约束 CHSH 平方上界为 $8$ | 正本原勾股测角族给定整数斜边上限 $C\ge5$ 后，最小平方亏格为 $4/c_k^2$，其中 $c_k$ 是不超过 $C$ 的最后一档佩尔斜边。标准量子力学采用同一测角族也给出这个数值。 | 想区分物理模型，须独立定出 $C$ 并验证它确实限制可实现的测角。实验还须把统计与系统误差控制在候选亏格所要求的精度内。已发表数据在四种读法下给出的约束见 [@rem-ch39-cutoff-readings-and-bell-data]。 |
| **3. 观测方案 II · 回声偏振** | 以合并后的引力波振铃波形为基线 | 该方案指定了行列式为负的穿喉变换。奇次穿喉的偏振翻转有待由该变换在引力波两种螺旋度上的作用推出。 | 需要可预测的回声应变、时延和偏振响应，并用探测器噪声与源参数确定可辨别精度。 [GWTC-3 回声检验](https://arxiv.org/abs/2112.06861) |
| **4. 观测方案 III · 低多极矩功率** | 以原初扰动谱及波尔兹曼演化计算角功率谱 | 折叠坐标的局部度规含有因子 $(1+r^2)^{-2}$。使用它对 $C_\ell$ 作定量计算，须指定受它加权的物理量。 | 需要从折叠坐标 $r$ 到波数 $k$ 的物理对应、扰动初谱和辐射转移函数，才能计算 $C_2$、$C_3$ 的变化及实验精度。 [视线积分方法](https://doi.org/10.1086/177793) |
| **5. 未决数学物理边界（`OPEN`）** | 微扰引力紫外重整与强场奇点悬置 | 类空多原胞张量涌现、$c_{\max}$ 与 $M_\Omega$ 物理能标零拟合定标及连续统极限 | 对接 [@prob-ch34-sm-generations-and-couplings]、[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon] |

::: {.remark #rem-ch39-cutoff-readings-and-bell-data title="上限加在哪个量上：四种读法与已发表的贝尔数据（手工推导 / NUM / 文献结果 / MODEL）"}
[@thm-ch39-rational-chsh-cutoff] 的上限 $C$ 加在一族测量的勾股三元组上：一侧的两个方向取在坐标轴上，另一侧的方向由斜边不超过 $C$ 的三元组给出。上表第 2 行要求独立定出这个上限，并验证它确实限制可实现的测角。下面列出把“有限”读作对实验的限制的四种方式、各自给出的数，以及两组已发表数据对它们的约束。读法本身是 `MODEL`。每种读法下，标准量子力学在同一限制内给出相同的数。

**量。** 单态上每侧取 $n$ 个设置，链式贝尔量按概率归一记作 $I_n$。定域模型满足 $I_n\ge1$，量子力学的最小值是 $n\,(1-\cos\frac{\pi}{2n})$。链式不等式见 Pearle（*Phys. Rev. D* **2**，1418，1970，[10.1103/PhysRevD.2.1418](https://doi.org/10.1103/PhysRevD.2.1418) ）与 Braunstein、Caves（*Ann. Phys.* **202**，22–56，1990，[10.1016/0003-4916(90)90339-P](https://doi.org/10.1016/0003-4916%2890%2990339-P) ）（归属据 Jogenfors 与 Larsson，[arXiv:1706.06596](https://arxiv.org/abs/1706.06596)），不限制方向时的量子最小值见 Wehner（*Phys. Rev. A* **73**，022110，2006，[10.1103/PhysRevA.73.022110](https://doi.org/10.1103/PhysRevA.73.022110) ）；这些是文献结果，未在本书形式化。链上 $2n-1$ 对方向的夹角记作 $\theta_i$，收尾一对的夹角记作 $\theta_L$：

$$
I_n=1-\tfrac12\Bigl[(1-\cos\theta_L)-\sum_i(1-\cos\theta_i)\Bigr],\qquad \theta_L\le\sum_i\theta_i .
$$

后一个不等式是这些方向处在同一空间里的必要条件。$n=2$ 即 CHSH，$S=4-2I_2$。

**假设（`MODEL`）。** 每一次读数里，这 $2n$ 对夹角都取自某个格网，并满足上面的不等式。实验看到的是这些配置的混合，权重不依赖这一次选了哪一对。$I_n$ 与 $S$ 对关联是线性的，所以混合的 $I_n$ 不低于、$S$ 不高于单个配置的极值。

**下界（手工推导）。** 设每个夹角要么是 $0$，要么不小于 $\theta_{\min}$，记 $\kappa=(1-\cos\theta_{\min})/\theta_{\min}$。比值 $(1-\cos\theta)/\theta$ 在 $(0,\pi]$ 上先增后减，在下面用到的范围里右端点的值 $2/\pi$ 大于 $\kappa$，所以它在 $[\theta_{\min},\pi]$ 上不小于 $\kappa$，每个非零步满足 $1-\cos\theta_i\ge\kappa\theta_i$。相加并用 $\theta_L\le\sum_i\theta_i$，得 $\sum_i(1-\cos\theta_i)\ge\kappa\theta_L$。于是

$$
I_n\ \ge\ 1-\tfrac12\max_{0\le\theta\le\pi}\bigl(1-\cos\theta-\kappa\theta\bigr)=\tfrac12\bigl(1-\sqrt{1-\kappa^2}+\kappa\pi-\kappa\arcsin\kappa\bigr)\approx\tfrac{\pi}{4}\,\theta_{\min}.
$$

最大值在 $\sin\theta=\kappa$ 的钝角处取到。

**读法一：共同参考系里的斜边上限 $C$。** 同一平面里，每个测量方向都是斜边不超过 $C$ 的有理点 $(a/c,b/c)$。定理的那一族是其中的特例，一侧的两个方向固定在坐标轴上，它的 CHSH 最大值在 $5\le C<29$ 时是 $14/5$。两侧的方向都可以取有理点时，$5\le C<13$ 的最大值仍是 $14/5$，这时可用的斜边只有 $1$ 与 $5$，共十二个方向，逐一枚举即得；$C=13$ 时，四个方向 $(-12,5)/13$、$(-5,-12)/13$、$(-12,-5)/13$、$(-5,12)/13$ 已给出 $478/169$：两个斜边为 $13$ 的方向之间的相对三元组可以是 $(119,120,169)$。平面内的最大值对每个 $C$ 都有公式：它是 $2(x+y)/c$ 在满足 $x,y\ge0$、$c=dd'$、$d,d'\le C$ 的本原三元组 $(x,y,c)$ 上的最大值（手工推导，证明见[§38.67.2.2](ch38-s67-canonical-quantum-probabilities-from-64-lagrangian-fibers-malus-chsh-ghz-and-hom.md#sec-ch38-67-2-2)）。所以 $13\le C<89$ 时它一直是 $478/169$，到 $C=89$ 才升为 $9314/3293$。前一段不必搜索：这样的 $c$ 的素因子都模 $4$ 余 $1$，所以 $C<89$ 时因子 $d,d'$ 至多是 $85$，于是 $c\le85^2$，且 $c$ 的素因子都不超过 $85$。记 $m=\lvert x-y\rvert$。由 $(x+y)^2=2c^2-m^2$ 与 $239^2=2\cdot169^2-1$，更大的值要求 $169m<c$，于是 $m\le42$；又 $m$ 是奇数且与 $c$ 互素，$2c^2$ 模 $m$ 是平方数，所以 $m$ 的素因子都模 $8$ 余 $\pm1$，$m$ 只能是 $1,7,17,23,31,41$。由 $\mathbb{Z}[\sqrt2]$ 的唯一分解，对其中每个 $m$，与 $m$ 互素且使 $2c^2-m^2$ 为平方数的 $c$ 排成一个向两端延伸的序列 $c_{j+1}=6c_j-c_{j-1}$，相邻两项依次可取 $(1,5)$、$(5,13)$、$(13,25)$、$(17,37)$、$(25,41)$、$(29,85)$。落在 $169m<c\le85^2$ 内的只有 $985=5\cdot197$、$5741$、$2477$、$3293=37\cdot89$、$4645=5\cdot929$ 与 $6953=17\cdot409$，每个都有大于 $85$ 的素因子（手工推导）。三维里方向取分母不超过 $C$ 的有理单位向量时，最大值在 $C<3$ 时是 $2$，$3\le C<5$ 时是 $8/3$，$5\le C<7$ 时是 $14/5$，$7\le C<9$ 时是 $492/175$，$9\le C<11$ 时是 $1244/441$，$11\le C<13$ 时是 $2515/891$，$13\le C<69$ 时是 $478/169$，$69\le C<81$ 时是 $4879/1725$，$81\le C<89$ 时是 $5706556/2017575$，$89\le C<141$ 时是 $9314/3293$。所以在 $141$ 以下，它恰在 $3\le C<5$、$7\le C<13$ 与 $69\le C<89$ 时大于平面内的值。$C=3$ 时 $a_0=(1,0,0)$、$a_1=(0,1,0)$、$b_0=(2,2,1)/3$、$b_1=(2,-2,1)/3$ 给出 $8/3$；$C=69$ 时不共面的四个方向 $a_0=(52,44,11)/69$、$a_1=(-12,9,20)/25$、$b_0=(6,22,21)/31$、$b_1=(27,6,-14)/31$ 给出 $4879/1725\approx2.828406$，而 $478/169\approx2.828402$。（三维的这些值是计算机辅助的证明：分别编写的整数程序结果一致；其中一个在 $C\le101$ 时逐对检查全部 $a_0,a_1$，$a_0$ 只按坐标置换与变号归并，并对每一对求出最优的 $b_0$ 与 $b_1$。）对一切 $C$ 成立的三维最大值公式尚未得到（`OPEN`）。$n=18$ 时 $I_{18}$ 的最小值由整数最短路精确穷举得到：$C=13$ 是 $83/325\approx0.2554$，$C=29$ 是 $129981/929305\approx0.1399$，$37\le C\le40$ 是 $23017101/171921425\approx0.1339$，$C=41$ 是 $150229829/1409755685\approx0.1066$。这些是同一平面内的值。三维里方向取分母不超过 $C$ 的有理单位向量时，$I_{18}$ 的最小值更小（`NUM`，整数最短路精确穷举）：$C=13$ 与 $C=14$ 是 $5008271/32207175\approx0.1555$，$C=15$ 是 $4649/38025\approx0.1223$，取到它们的链都不共面。

**读法二：成对的相对射线高度 $M$。** 不取共同参考系，只要求每一对被联合测量的方向之间满足 $\tan(\theta/2)=t/s$，$s,t$ 互素，$\max(s,t)\le M$。记佩尔数 $P_0=0$、$P_1=1$、$P_{k+1}=2P_k+P_{k-1}$，以及 $H_k=P_k+P_{k-1}$（$1,3,7,17,41,\dots$）。对一切 $M\ge3$，当 $H_k\le M<H_{k+1}$ 时，任意三维几何下 CHSH 的最大值是 $2H_{2k-1}/P_{2k-1}$，它的平方比 $8$ 恰好小 $4/P_{2k-1}^2$：$M=3$ 至 $6$ 是 $14/5$，$7$ 至 $16$ 是 $82/29$，$17$ 至 $40$ 是 $478/169$（手工推导）。维数更高时最大值不变。最大值只在四个方向共面时取到；把第四对换成补角后，四条相对射线是两条 $[P_k:P_{k-1}]$ 与两条 $[H_k:H_{k-1}]$。$M=1$ 时最大值是 $2$。$M=2$ 时是 $12/5$，只有不共面的方向能取到，平面内仍是 $2$。把第四对换成补角，$S=\sum_{i=1}^4\cos(\tfrac\pi4+u_i)$，四个方向处在同一空间里要求 $\sum_iu_i\ge0$，而 $\sqrt2\,(2\sqrt2-S)=\sum_iu_i+\sum_iG(u_i)$，其中 $G(u)=1-\cos u+\sin u-u\ge0$。记 $\sin\delta=1/(\sqrt2\,P_{2k-1})$。$[P_k:P_{k-1}]$ 与 $[H_k:H_{k-1}]$ 的 $u$ 恰好是一正一负的 $\pm\delta$；两条射线的行列式是 $\pm1$，所以窗口内严格夹在它们之间的射线至多一条，就是 $[P_{k+1}:P_k]$。不用这一条时，每个 $\lvert u_i\rvert\ge\delta$，逐项用一条直线从下方估计 $1-\cos u+\sin u$，得 $S\le2\sqrt2\cos\delta=2H_{2k-1}/P_{2k-1}$。用到它时，其余射线要把符号配平到 $\sum_iu_i\ge0$，而与 $[P_k:P_{k-1}]$ 同侧的其他射线都至少远到 $1.8\,\delta$，代价 $\sum_iu_i+\sum_iG(u_i)$ 总超过 $4(1-\cos\delta)$，$S$ 严格更小。完整证明见[附录 G.10](appendix-g.md#sec-appendix-g-pell-staircase)。这个最大值的平方与 [@thm-ch39-rational-chsh-cutoff] 在 $P_{2k-1}\le C<P_{2k+1}$ 时的最大平方值相同，例如 $82/29$ 对应 $29\le C<169$。两种上限仍是不同的条件：参数为 $(4,3)$ 的三元组 $(7,24,25)$ 斜边是 $25$，相对高度却已是 $7$。这种读法下 $\theta_{\min}=2\arctan(1/M)$。$I_{18}$ 的精确最小值在 $M=12,13,14,15,16$ 依次是 $19/145$、$21/170$、$3767/33490$、$12/113$、$5743/58082$，约为 $0.1310$、$0.1235$、$0.1125$、$0.1062$、$0.0989$；不限每侧的设置数，这些最小值也不变。

[@thm-ch39-rational-chsh-cutoff] 只比较由一个勾股三元组决定的共面测量。把上限加在每一对夹角的余弦与正弦上，这两条限制都可以去掉（手工推导）：若四对方向的夹角各有有理的余弦与正弦，公分母都不超过 $C\ge5$，那么四个夹角来自不同的三元组、方向不共面都无妨，$P_{2k-1}\le C<P_{2k+1}$ 时仍有 $\lvert S\rvert\le2H_{2k-1}/P_{2k-1}$，取等的配置同上，定理的那一族是其特例。理由是这一上限下没有比 $\pi/4\pm\delta$ 更靠近 $\pi/4$ 的夹角（$\delta$ 仍由 $\sin\delta=1/(\sqrt2\,P_{2k-1})$ 给出），上面不用 $[P_{k+1}:P_k]$ 时的论证原样适用。$\cos\theta=a/c$、$\sin\theta=b/c$ 时 $\sin\lvert\theta-\pi/4\rvert=\lvert a-b\rvert/(\sqrt2\,c)$，与 $\pi/4$ 相距不超过 $\delta$ 就要奇数 $\lvert a-b\rvert\le5$。$3$ 与 $5$ 同本原性矛盾，因为 $2$ 不是模 $3$、模 $5$ 的平方剩余；$\lvert a-b\rvert=1$ 则迫使 $c$ 是奇下标的佩尔数，只能是 $P_{2k-1}$。例如 $C=29$ 时，斜边不超过 $29$ 的五个本原三元组的 $\lvert a-b\rvert/c$ 是 $1/5$、$7/13$、$7/17$、$17/25$、$1/29$，最近的是 $(20,21,29)$，最大值是 $82/29$；高度上限下夹在中间的 $[12:5]$ 余弦为 $119/169$，在这里不出现。这与读法一在 $C=13$ 已有 $478/169$ 并不矛盾：读法一限制的是方向的分母，两个分母为 $13$ 的方向 $(-12,5)/13$ 与 $(-12,-5)/13$ 之间的夹角余弦就是 $119/169$。

CHSH 的阶梯跟着 $\tan\frac{\pi}{8}=\sqrt2-1=[0;2,2,2,\dots]$ 走：$M\ge3$ 时最大值在 $M=3,7,17,41,\dots$ 处上升，这些正是中间渐近分数 $1/3$、$3/7$、$7/17$、$\dots$ 的分母，$2\sqrt2$ 与最大值之差和 $M^{-4}$ 同阶。链式量是否也跟着自己理想半角正切的连分数走？每侧三个设置时并不如此（手工推导）。理想相邻夹角 $30^\circ$ 的半角正切是 $2-\sqrt3=[0;3,1,2,1,2,\dots]$，它的渐近分数与中间渐近分数的分母 $1,2,3,4,7,11,15,26,\dots$ 里没有 $5$，$I_3$ 的最小值却在 $M=5$ 从 $37/85\approx0.4353$ 降到 $917/2210\approx0.4149$。取到它的只有相对射线 $[4:1]$（三次）、$[3:1]$（两次）与 $[5:1]$，收尾一对按补角计。它们的余弦和是 $3\cdot\frac{15}{17}+2\cdot\frac{4}{5}+\frac{12}{13}=\frac{5713}{1105}$；$s+ti$ 的辐角是 $[s:t]$ 夹角的一半，而 $(4+i)^3(3+i)^2(5+i)=-18+3574i$ 的辐角略大于 $90^\circ$，所以六个角之和超过 $180^\circ$。$M$ 足够大时，每个最优配置都含有这两类分数以外的射线，$I_3$ 的最小值与量子值 $3-\frac{3}{2}\sqrt3\approx0.4019$ 之差对每个 $M\ge1$ 至少是 $\frac18M^{-24/7}$（[附录 G.16](appendix-g-s16-three-setting-shortfall.md#sec-appendix-g-three-setting-shortfall)），至多是 $c_2M^{-11/5}$（$c_2$ 是未算出的正常数）；$100\le M\le3\times10^{6}$ 的精确搜索给出它在 $9M^{-24/7}$ 与 $59M^{-24/7}$ 之间（`NUM`）。它比 CHSH 收得慢。区分两种行为的是理想半角正切 $\tau$ 的共轭 $\tau'$（把其中平方根的符号取反，例如 $2-\sqrt3$ 的共轭是 $2+\sqrt3$）。设 $0<\theta_0\le45^\circ$，$\tau=\tan\frac{\theta_0}{2}$ 是二次无理数，$N$ 个夹角各取高度不超过 $M$ 的射线、总和不小于 $N\theta_0$；每侧 $n$ 个设置的链式量对应 $\theta_0=90^\circ/n$、$N=2n$。若 $(\tau'-\tau)(1+\tau\tau')\le0$ 且 $N$ 为偶数，余弦和的最大值比 $N\cos\theta_0$ 小的量与 $M^{-4}$ 同阶；若这个数为正，这个量至少是 $c_3M^{-4N/(N+1)}$（$c_3>0$ 只依赖 $\tau$ 与 $N$，证明见[附录 G.16](appendix-g-s16-three-setting-shortfall.md#sec-appendix-g-three-setting-shortfall)）。CHSH 有 $\tau\tau'=-1$，属于前者；三个设置时这个数是 $4\sqrt3$，$N=6$ 给出上面的指数 $-24/7$。一条射线的夹角偏离 $\theta_0$ 的量，一阶部分可以由一条“伴侣”射线抵消；剩下的二阶部分在前一种情形里让这一对满足角度和的条件，在后一种情形里使它违反这一条件。链式量中只有 $n=2,3$ 的 $\tan\frac{\pi}{4n}$ 是二次的。$n=18$ 时它的次数是 $12$，这一判据不适用：上面 $I_{18}$ 的最小值是逐个精确求出的，$n\ge4$ 时阶梯怎样走还不知道（`OPEN`）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/955fe79db7aedfef00dc180b76b8ce59afd49b20/experiments/quantum-geometry/ch39-structure-theorems/height-capped-bell-angles.md)

**读法三：共同参考系里的有限射影圆。** 方向取 [§32.7.5.1](ch39-s35-infinity-free-transcendental-free-rational-mathematics.md#sec-ch39-35-5-1-farey-projective-gaps) 有限射影圆上高度不超过 $M$ 的点。圆上两点 $[p_1:q_1]$、$[p_2:q_2]$ 之间的相对射线是 $[\,p_1p_2+q_1q_2:p_2q_1-p_1q_2\,]$，高度可以到 $2M^2$ 的量级：$M=13$ 时 $[-13:12]$ 与 $[-12:13]$ 给出 $[312:25]$，高度 $312$。所以读法二不是读法三的推论，它是一条独立的输入。$M=13,14,15$ 时 $I_{18}$ 的最小值约为 $0.0717$、$0.0707$、$0.0702$。这些值由浮点最短路求得，取到它们的配置用精确有理数复算；把权重向下取整成整数后求最短路，得到有保证的下界 $0.07166$、$0.07071$、$0.07020$。量子力学的值是 $18\,(1-\cos\frac{\pi}{36})\approx0.0685$。

**读法四：细分第 $L$ 层的方向集。** [§30.11.1](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-1) 的边和四分剖分到第 $L$ 层时，每个卦限有 $4^L$ 个胞和 $\binom{2^L+2}{2}$ 个顶点。把第 $L$ 层全部顶点的方向，或全部胞的重心方向（三个顶点之和），连同它们在八个卦限里的像，当作全部可用的测量方向。顶点集含有 $(1,0,0)$、$(0,1,0)$、$(1,1,0)$、$(1,-1,0)$，CHSH 取到 $2\sqrt2$。重心方向集在 $L\le5$ 时取不到 $2\sqrt2$，从第六层起每一层都取到。方向集对变号封闭，单态的负号可以并入 $b_0,b_1$，所以取 $S=a_0\cdot b_0+a_0\cdot b_1+a_1\cdot b_0-a_1\cdot b_1$，点积都按单位向量计。对单位向量有 $S\le\lvert a_0+a_1\rvert+\lvert a_0-a_1\rvert\le2\sqrt2$，因为这两个长度的平方和是 $4$；等号当且仅当 $a_0\perp a_1$，且 $b_0$、$b_1$ 分别与 $a_0+a_1$、$a_0-a_1$ 同向（手工推导）。第六层有这样一组整数方向 $a_0=(23,16,5)$、$a_1=(-11,8,25)$、$b_0=(2,4,5)$、$b_1=(17,4,-10)$：$a_0$ 与 $a_1$ 正交，长度的平方都是 $810$，而且 $a_0+a_1=6b_0$、$a_0-a_1=2b_1$（手工推导）。把 §30.11.1 所列的四个子胞依次编号为 $1$ 至 $4$，从根胞起按 $122341$、$341332$、$424224$、$134414$ 逐层选取，就得到这四个方向去掉负号后的胞。中心子胞的顶点和是 $2(a+b+c)$，与母胞的重心同向，所以每一层的重心方向集都包含在下一层里，一旦取到，此后各层都取到（手工推导）；排除 $L\le5$ 也只需查第五层。第五层由整数精确穷举排除（`NUM`）：共 $8192$ 个方向，按坐标置换与变号的对称只需取 $187$ 个 $a_0$，各与全部 $8192$ 个 $a_1$ 配对，没有一对能在集内配齐取等号的 $b_0,b_1$。第二、三、四层的最大值约为 $2.8212$、$2.8267$ 与 $2.8283$（浮点搜索，取到它的四个方向另用高精度复算）：第二层比实测值低 $12$ 个标准差以上，第三、四层与实测值相差不到两个标准差。最大值逐层不降，上限 $2\sqrt2$ 比实测值也高不到两个标准差，所以从第三层起，CHSH 对这一读法不构成约束。链式量不同。第三层有 $258$ 个顶点方向，$I_n$ 的最小值是 $8-6/\sqrt{10}-14/\sqrt{50}-16/\sqrt{65}-10/\sqrt{26}\approx0.1770$，由 $z=0$ 平面内的一条 $15$ 步链取到；$512$ 个重心方向上的最小值约为 $0.1361$，用 $27$ 步。这两个数在每侧 $18$ 个设置与设置数不限时相同。第四层有 $1026$ 个顶点方向与 $2048$ 个重心方向，每侧 $18$ 个设置时最小值约为 $0.0990$ 与 $0.0822$，设置数不限时约为 $0.0979$ 与 $0.0693$。这些最小值由浮点最短路求得，并附有保证的下界，两者相差不到 $3\times10^{-11}$。

**与数据比较（文献结果）。** Poh、Joshi、Cerè、Cabello 与 Kurtsiefer 测得 $S=2.82759\pm0.00051$（*Phys. Rev. Lett.* **115**，180408，2015，[10.1103/PhysRevLett.115.180408](https://doi.org/10.1103/PhysRevLett.115.180408) ）。Christensen、Liang、Brunner、Gisin 与 Kwiat 测得 $I_{18}=0.126\pm0.001$（*Phys. Rev. X* **5**，041052，2015，[10.1103/PhysRevX.5.041052](https://doi.org/10.1103/PhysRevX.5.041052) ）。在上面的假设下，四种读法受到的约束如下。

- 读法一，方向限于同一平面里的有理点 $(a/c,b/c)$：$C\le12$ 时 $S\le14/5$，比实测低 $54$ 个标准差；$C\ge13$ 时 CHSH 不再构成约束。$C\le40$ 时 $I_{18}\ge0.1339$，比实测高 $7$ 个标准差以上；$C=29$ 时高 $14$ 个，$C=13$ 时高 $129$ 个。所以限于同一平面时，这一读法要求 $c_{\max}\ge41$，本节用作例子的 $C=13$ 与 $C=29$ 属于平面测角族，只是算术示例。若每次读数的方向可以取三维里分母不超过 $C$ 的任意有理单位向量，约束弱得多（`NUM`，精确枚举）：$C\le12$ 时 $S\le2515/891\approx2.8227$，比实测低 $9.6$ 个标准差；$C\le14$ 时 $I_{18}\ge0.1555$，比实测高 $29$ 个标准差以上；$C=15$ 时最小值 $0.1223$ 已低于实测。所以不计噪声时，三维方向只要求 $c_{\max}\ge15$。
- 读法二：$M\le12$ 被排除，$M=12$ 时的最小值比实测高 $5$ 个标准差。不计噪声时 $M=13,14,15$ 没有被排除；计入论文报告的可见度后，相差 $4.0$ 至 $5.7$ 个标准差（见下文）。若把 $M$ 取作视界 $M_\Omega$，[§30.11.2](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-2) 由深度与寄存器两个范围相交得到的整数视界 $13,14,15$ 正落在这一段。若测得 $I_n<0.0989$，$M\le16$ 便被排除。
- 读法三：两个粒子的链式数据没有给出约束；单束光的链式测量能判定它，见下文。
- 读法四：第三层被排除，顶点方向的最小值比实测高 $51$ 个标准差，重心方向高 $10$ 个。第四层没有被排除；计入可见度后，第四层顶点方向相差 $3.3$ 个标准差（见下文）。所以 [§30.11.2](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-2) 的三层截止不能读作对实验室测角方向的限制。

**计入可见度（手工推导；数据为文献结果）。** 上面的比较没有计入装置的噪声。$I_n$ 是 $2n$ 个关联的线性组合，常数项之和为 $n$。所以每个关联都乘同一个可见度 $V$ 时，对任意一组角度都有

$$
I_n(V)=n(1-V)+V\,I_n(1).
$$

取量子力学的理想值 $I_n(1)=n\,(1-\cos\frac{\pi}{2n})\approx\pi^2/(8n)$，对 $n$ 取最小，能测到的最低 $I_n$ 约为 $\pi\sqrt{V(1-V)/2}$。Christensen 等报告干涉可见度在所有基下为 $0.997\pm0.0005$，这个数约为 $0.12$。所以实测值落在读法二 $M=13$ 的最小值附近，并不构成对它的支持。同一篇论文附录 C 的表三列出 $n=2$ 至 $45$ 的 $I_n$。量子力学的值加白噪声只有 $V$ 一个参数，拟合这 $44$ 个点得 $1-V=0.00339$，$\chi^2=37.3$，与报告的可见度相符。

一种读法的理想最小值不小于 $g$ 时，数据要求对每个 $n$ 有 $1-V\le(I_n-g)/(n-g)$。取最紧的 $n$，得到这种读法需要的可见度 $V_{\min}$。把它与报告值 $0.997\pm0.0005$ 比较，并计入 $I_n$ 的不确定度，得到相差的标准差个数。

| 读法 | $g$ | $V_{\min}$ | 相差的标准差个数 |
| :--- | :--- | :--- | :--- |
| 读法二，$M=13$ | $21/170$ | $0.99985$ | $5.7$ |
| 读法二，$M=14$ | $3767/33490$ | $0.99929$ | $4.5$ |
| 读法二，$M=15$ | $12/113$ | $0.99902$ | $4.0$ |
| 读法二，$M=16$ | $5743/58082$ | $0.99870$ | $3.4$ |
| 读法二，$M=19$ | $15/181$ | $0.99806$ | $2.1$ |
| 读法二，$M=20$ | $10379/130325$ | $0.99794$ | $1.9$ |
| 读法一，同一平面，$C=41$（只用 $n=18$） | 约 $0.1066$ | $0.99890$ | $3.8$ |
| 读法四，第四层顶点方向 | 约 $0.0979$ | $0.99866$ | $3.3$ |
| 读法四，第四层重心方向 | 约 $0.0693$ | $0.99763$ | $1.2$ |
| 读法三，$M=13,14,15$（只用 $n=18$） | 约 $0.0717$、$0.0707$、$0.0702$ | $0.99696$、$0.99691$、$0.99688$ | 不受约束：所需可见度低于报告值 |

所以在下面三条假设下，读法二在 $M=13,14,15$ 与数据相差 $4.0$ 至 $5.7$ 个标准差，在 $M=16$ 相差 $3.4$ 个，到 $M\ge20$ 才低于 $2$ 个；读法三仍不受约束。这一比较比前面不计噪声的比较多用了三条假设。其一，噪声在测量平面内各向同性。论文说可见度在所有基下相同，但没有列出所用的基。平面内关联矩阵的奇异值为 $v_1\ge v_2$ 时，有下界 $I_n\ge n(1-v_1)+\tfrac{v_1+v_2}{2}\,g$，噪声项里出现的是较大的那个奇异值。其二，可见度取论文报告的值。在一种读法之内，$I_n$ 的数据只给出 $1-V$ 的上界，所以必须用独立测得的可见度。其三，设置的相对角已在格网上时，读数就取这个角。相对角 $0$ 与 $\pi$（偏振片平行与正交）对应射线 $[1:0]$ 与 $[0:1]$，在任何 $M$ 的格网上都有，所以在这条假设下可见度的测量不受读法影响。若在这两个角上也混入别的配置，报告的可见度只是噪声可见度的下界。这种混入若使所有设置的关联都乘同一个因子，它与噪声无法区分，比较照旧成立；只有它在这两个角上造成的损失比在链上的大时，比较才失效。前面不计噪声的比较不依赖这三条假设。

**单个粒子的版本（手工推导；数据为文献结果）。** 上面的比较只用到两个粒子的关联。同样的上限也可以用于单个粒子的一次制备与一次测量：起偏器与检偏器的方向夹角为 $\theta$ 时，被挡住的比例是 $(1-\cos\theta)/2$。先看不取混合的严格版本，即每个设置在每次读数里都对应同一个格网点。读法二下，相对射线 $[s:t]$ 的高度不超过 $M$ 时，通过概率不为零就不小于 $1/(1+M^2)$；$M=13,14,15,16$ 时是 $0.59\%$、$0.51\%$、$0.44\%$、$0.39\%$。读法三下，圆上两个不同的点的射线夹角 $\varphi$ 满足 $\sin\varphi\ge1/(2M^2)$，即至少约 $3.0$、$2.6$、$2.2$、$2.0$ 毫弧度。Mei、Chen 与 Ni 在一对接近正交的起偏器与检偏器之间测量透过功率随失配角 $\alpha$ 的变化：扫描范围约 $10^{-4}$ 弧度，角分辨率 $3.5\times10^{-7}$ 弧度，数据符合 $I=I_0(\sigma^2+\alpha^2)$，消光比 $\sigma^2$ 在 $10^{-9}$ 至 $10^{-10}$（*J. Phys. Conf. Ser.* **32**，236–243，2006，[10.1088/1742-6596/32/1/035](https://doi.org/10.1088/1742-6596/32/1/035) ）。严格版本在 $M\le16$ 与这组数据不合。上面“假设”一段取的是混合，它不受这组数据约束：只扫一个检偏器时，把检偏器读作正交位置与相邻格网点的混合，相邻点的权重随 $\alpha^2$ 变化，就重现这条抛物线。

能约束混合版本的仍是链式量，而且可以只用一束光。把链上的 $2n$ 个方向交替取作起偏器与检偏器的方向，每一对单独测量。记 $I_n^{(1)}$ 为链上 $2n-1$ 对被挡住的比例之和，加上收尾一对通过的比例。在同样的假设下，$I_n^{(1)}$ 满足与 $I_n$ 相同的下界，量子力学的值也是 $n\,(1-\cos\frac{\pi}{2n})$。相邻的偏振方向相差 $1^\circ$（$n=45$）时这个值约为 $0.0274$，相差 $0.5^\circ$（$n=90$）时约为 $0.0137$。读法三在链长不限时的最小值有闭式（手工推导）：$S(M)=2\sum 1/\bigl(1+(ac+bd)^2\bigr)$，求和取遍法里数列 $F_M$ 中从 $0/1$ 到 $1/1$ 的相邻分数 $a/b<c/d$。对每个 $n$ 都有 $I_n^{(1)}\ge S(M)$，等号恰在 $n\ge\lvert F_M\rvert-1$ 时能取到。理由有四步：相邻两个方向夹角的 $\sin^2$ 等于 $1/(1+(ac+bd)^2)$；格网在转 $90^\circ$ 下不变；收尾一项等于再走一步到起点的正交方向；$x+y\le90^\circ$ 时 $\sin^2(x+y)\ge\sin^2x+\sin^2y$，所以一步跨过几个间隔不如逐个走。后三步只用到方向集合对取正交方向封闭，所以读法一限制在同一平面时也是这样：链长不限时的最小值等于方向转过半圈的一段里相邻方向夹角 $\theta$ 的 $\sin^2(\theta/2)$ 之和，$C=41$ 时是 $150229829/1409755685\approx0.1066$。$M=13,14,15$ 时 $S(M)\approx0.0353$、$0.0319$、$0.0285$，取到它至少要每侧 $58$、$64$、$72$ 个方向；每侧 $45$ 个方向时最小值不小于 $0.0381$、$0.0361$、$0.0343$。这些数有保证：把权重向下取整成整数后求最短路得到下界，不限链长时取到它的路径的代价是精确的有理数，两者相差不到 $10^{-15}$。读法二在 $M\le16$ 时不小于 $0.0989$。单束光的消光比远好于双光子的可见度，所以步长 $0.5^\circ$ 的一次这样的测量就能判定读法三。这里没有找到这种形式的已发表数据。它比两个粒子的情形多一处弱点：两个装置在同一间实验室里，“权重不依赖这一次选了哪一对”没有类空间隔作依据。

**每侧设置数固定时的精确最小值（手工推导）。** 上面的后三步对每个 $n$ 都给出精确值。设同一平面内可用的偏振方向组成有限集 $D$，对取正交方向封闭。把相差 $90^\circ$ 的方向视为同一个，得到长 $\pi/2$ 的圆周上的 $N$ 个点。从中取 $k$ 个点，相邻间隔记作 $g_1,\dots,g_k$，$\sum_jg_j=\pi/2$，再记 $V(k)$ 为 $\sum_j\sin^2g_j$ 在所有取法下的最小值。于是每侧 $n$ 个设置（允许重复）的链上，$I_n^{(1)}$ 的最小值恰为 $V(\min(2n,N))$，并且 $V(1)=1$，$N\ge2$ 时 $V(2)=1$，此后 $V(2)>V(3)>\cdots>V(N)$。所以所有间隔的 $\sin^2$ 之和 $V(N)$ 能取到，当且仅当 $2n\ge N$（最小值、严格递减与这条判据见 [`minimal_chained_sum`](lean:D5/S3/Quantum/Contextuality/ChainedDirectionMinimum.minimal_chained_sum)，`LEAN ✓`；$V(1)$、$V(2)$ 的值与本段其余部分为手工推导）。读法三有 $N=2(\lvert F_M\rvert-1)$ 与 $V(N)=S(M)$；$M=13,14,15$ 时 $N=116,128,144$，它在 $n=18$ 与 $n=45$ 时的最小值就是 $V(36)$ 与 $V(90)$。

证明把收尾项换成走到 $x_0+\pi/2$ 的一步，再用 $\sin^2$ 在 $[0,\pi/2]$ 上的超可加性：一步盖住几个间隔，代价不小于各间隔之和，往回走只增加代价（完整证明见[附录 G.7](appendix-g.md#sec-appendix-g-7)）。对取正交方向封闭这一条不能去掉：只有 $(1,0)$、$(1,\pm2)$ 三个方向时，非零步的代价是 $4/5$ 或 $16/25$，最小值对每个 $n$ 都是 $1$，而补上正交方向后的间隔和是 $19/25$。

[§32.7.1](ch39-s35-infinity-free-transcendental-free-rational-mathematics.md#sec-ch39-35-1) 的同一句话里有两种说法：状态驻留在高度不超过 $M$ 的格网上；复合运算产生更高的分子分母时，高度界随之提高。前一种限制状态，上面四种读法都按它来读。后一种只限制一步运算。本注记不替正文在两者之间作选择（`MODEL`，未定）。若只限制一步，每一步的高度不超过 $M$（$M\ge2$）时，记 $c_M=M^2+(M-1)^2$，$n$ 步复合所得既约射线 $[P:Q]$ 满足 $P^2+Q^2\le c_M^n$，对每个 $n$ 都由 $[M:M-1]$ 自身复合 $n$ 次取到等号。非零的 $\kappa=Q^2/(P^2+Q^2)$ 因此不小于 $c_M^{-n}$；要做出 $0<\kappa\le\varepsilon$ 的状态，至少要 $\ln(1/\varepsilon)/\ln c_M$ 步。步数不限时，能到达的既约射线 $[P:Q]$ 正是 $P^2+Q^2$ 的每个奇素因子都能写成两个不超过 $M$ 的整数的平方和的那些（手工推导）：$M=13$ 时 $[14:1]$ 到不了，因为 $197=14^2+1^2$ 是素数。$M\ge2$ 时这些射线在圆上稠密，因为 $[2:1]$ 转过的角 $\arctan\frac43$ 不是 $\pi$ 的有理倍数（它等于 $2\arg(2+i)$，而 $2+i$ 是范数为 $5$ 的高斯素数，所以 $1$ 与 $\frac1\pi\arg(2+i)$ 在有理数上线性无关，见 [`linearIndependent_arg_prime_div_pi_iff`](lean:D5/S3/Arith/DiophantineApproximation/GaussianArgumentIndependence.linearIndependent_arg_prime_div_pi_iff)，`LEAN ✓`）。所以在任何有限的测角精度下，这种读法对角度都没有限制，能检验的只有步数律，而它还缺“一步”的物理定义。

**只限制一步时的步数律（手工推导；其中的幂律下界依赖一条文献结果）。** 把射线 $[P:Q]$ 写成高斯整数 $P+Qi$，复合就是相乘后约去公因子。记 $\mathcal P(M)$ 为能写成 $a^2+b^2$（$1\le b<a\le M$）的奇素数的集合，$r$ 为它的元素个数；$M=2$ 时 $r=1$，$M=13$ 时 $r=23$。由高斯整数的唯一分解，能到达的射线构成群 $\mathbb Z/4\times\mathbb Z^r$，到达判据与高度界都由此得出（证明见[附录 G.7](appendix-g.md#sec-appendix-g-7)）。

上面的对数下界不是步数的实际量级：由本段后半的文献下界，所需步数至少按 $1/\varepsilon$ 的某个正幂增长。圆上的转动可交换，换序不产生新射线，所以射线只随步数按多项式增多。先看上界。为 $\mathcal P(M)$ 的每个素数取一个生成元，指数取遍 $0,\dots,m$，得到周长为 $\pi$ 的圆上 $(m+1)^r$ 个不同的点，其中必有相邻两点相距不超过 $\pi/(m+1)^r$。它们的商至多用 $rm$ 步，并满足 $0<\kappa\le\pi^2(m+1)^{-2r}$。所以对 $0<\varepsilon\le1$，至多 $r\lceil(\pi^2/\varepsilon)^{1/(2r)}\rceil$ 步就能做出 $0<\kappa\le\varepsilon$。另一方向用 Baker 与 Wüstholz 的对数线性型下界（*J. reine angew. Math.* **442**，19–62，1993，[10.1515/crll.1993.442.19](https://doi.org/10.1515/crll.1993.442.19) ；文献结果，未在本书形式化）。$n$ 步复合离 $[1:0]$ 的转角的 $2i$ 倍等于 $\log i$ 与各 $\log\frac{a+bi}{a-bi}$ 的整系数组合，系数的量级不超过 $n$ 的常数倍；$\kappa\ne0$ 时它不为零，该定理便给出 $\kappa\ge A\,n^{-B}$（$n\ge2$），$A,B>0$ 只依赖 $M$。所需步数因此也不少于 $1/\varepsilon$ 的某个正幂乘以一个只依赖 $M$ 的常数。所以平面里所需的步数夹在 $1/\varepsilon$ 的两个正幂之间（各乘只依赖 $M$ 的常数）；步数是否恰为 $\varepsilon^{-1/(2r)+o(1)}$，等价于这些高斯素数的转角的一个丢番图条件（手工推导，证明见[附录 G.7](appendix-g.md#sec-appendix-g-7)）：把 $\mathcal P(M)$ 的素数写成 $a_j^2+b_j^2$（$a_j>b_j\ge1$），记 $x_j=\frac4\pi\arg(a_j+b_ji)$，对每个 $\delta>0$，只有有限个非零整向量 $e$ 使 $e\cdot x$ 离最近整数不超过 $(\max_j\lvert e_j\rvert)^{-r-\delta}$。$M=2$ 时，这就是说 $\frac4\pi\arctan\frac12$ 的无理性指数为 $2$。条件是否成立，这里没有判定。这两条论证都用到转动可交换；$\mathbb{QP}^3$ 上的转动不可交换，步数律也不同，见下一段。

**$\mathbb{QP}^3$ 上的可达射线（手工推导；其中五步引用文献结果）。** 能到达哪些射线，在 $\mathbb{QP}^3$ 上也有判据。复合沿用平面的做法：把射线 $[w:x:y:z]$ 写成坐标互素的整四元数 $w+xi+yj+zk$，复合就是四元数相乘后约去坐标的公因子，高度是坐标绝对值的最大值。记 $\mathcal S_M$ 为高度不超过 $M$ 的射线的 $w^2+x^2+y^2+z^2$ 的素因子的集合。步数不限时，能到达的射线恰是 $w^2+x^2+y^2+z^2$ 的素因子都属于 $\mathcal S_M$ 的那些。$\mathcal S_M$ 由不超过 $M^2$ 的全部素数，以及满足 $p\le4M^2$、且 $p$、$2p$ 或 $3p$ 能写成四个绝对值不超过 $M$ 的整数的平方和的素数 $p$ 组成；$M=1,2,3$ 时它是 $\{2,3\}$、$\{2,3,5,7,13\}$，以及不超过 $23$ 的素数再加上 $31$。由拉格朗日四平方定理（文献结果），与平面不同，不超过 $M^2$ 的素数无论模 $4$ 余几都可用。$M=13$ 时平面上到不了的 $[14:1]$ 对应 $[14:1:0:0]$，在同一个 $M$ 下到得了，因为 $197=10^2+9^2+4^2$。步数律也与平面不同：对 $[w:x:y:z]$ 记 $\kappa=(x^2+y^2+z^2)/(w^2+x^2+y^2+z^2)$，$y=z=0$ 时就是上文的 $\kappa$。$n$ 步复合的非零 $\kappa$ 不小于 $(4M^2)^{-n}$；而对每个偶数 $n\ge2$，高度为一的步已能用 $n$ 步做出 $0<\kappa<2\cdot3^{-n/2}$（用到三平方和定理，文献结果）。所以固定 $M$、$\varepsilon\to0$ 时，做出 $0<\kappa\le\varepsilon$ 所需的步数与 $\ln(1/\varepsilon)$ 同阶，而由上一段，平面上（$M\ge2$）它至少按 $1/\varepsilon$ 的某个正幂增长。记 $\kappa_{\min}(n)$ 为高度不超过 $M$ 的 $n$ 步复合的最小非零 $\kappa$。$M=1$ 时 $\lim_{n\to\infty}\frac1n\ln\kappa_{\min}(n)=-\frac12\ln3$：这些复合的 $w^2+x^2+y^2+z^2$ 形如 $2^a3^b$（$a\le2$），不超过 $\frac43\cdot3^n$，而由 Ridout 的有理逼近定理（D. Ridout，*Mathematika* **4**，125–131，1957，[10.1112/S0025579300001182](https://doi.org/10.1112/S0025579300001182) ；文献结果，未在本书形式化），$\sqrt2$、$\sqrt3$、$\sqrt6$ 与分母只含素因子 $2$、$3$ 的分数之差不小于常数乘以分母的 $-1-\lambda$ 次幂，由此对每个 $\lambda>0$ 有 $\kappa_{\min}(n)\ge K_\lambda\,3^{-(1+\lambda)n/2}$。常数 $K_\lambda>0$ 存在，但 Ridout 定理的证明算不出它的值。$n$ 步复合恰是 $w^2+x^2+y^2+z^2=2^a3^b$、$a\le2$、$b\le n$、且 $a\ge1$ 时 $b\le n-1$ 的全部射线。在 $3^k\sqrt2$、$3^k\sqrt3$、$3^k\sqrt6$、$2\cdot3^k\sqrt3$（$k\ge0$）这些形如 $\sqrt N$ 的数中，取整数部分 $w$ 满足 $N-w^2=x^2+y^2+z^2$、$\gcd(w,x,y,z)=1$（对某组整数 $x,y,z$）的那些；带固定常数 $K>0$ 的下界 $K\cdot3^{-n/2}$ 对一切 $n$ 成立，当且仅当所取各数的小数部分有公共的正下界（手工推导，证明见[附录 G.7](appendix-g.md#sec-appendix-g-7)）。这是代数数 $\alpha$ 的 $3^k\alpha$ 模 $1$ 分布的问题，这里没有判定；$n\le2500$ 的计算中，$\kappa_{\min}(n)\,3^{n/2}$ 的最小值约为 $0.0006$，在 $n=1501$ 取到（`NUM`）。$M\ge2$ 时同样的论证给出 $\kappa_{\min}(n)\ge K_{M,\lambda}\hat c_M^{-(1+\lambda)n/2}$，$\hat c_M=4M^2-2M+1$ 是坐标互素、高度不超过 $M$ 的射线的最大范数（平面上的对应量是上文的 $c_M$）；另一方向，记 $Q_M$ 为满足“坐标互素、范数为 $Q$ 的射线高度全都不超过 $M$”的最大奇数 $Q$，它不小于 $(M+1)^2$ 以内的最大奇数，$M=1,2,3,4$ 时是 $3$、$9$、$23$、$25$；范数为 $Q_M$ 的射线都是步，由雅可比四平方定理（M. D. Hirschhorn，*Proc. Amer. Math. Soc.* **101**，436–438，1987，[10.1090/S0002-9939-1987-0908644-9](https://doi.org/10.1090/S0002-9939-1987-0908644-9) ；文献结果，未在本书形式化），对恰好整除 $Q_M$ 的各个素数幂 $p^e$，在每个 $\mathbb P^1(\mathbb Z/p^e)$ 中任取一点，所得的每一种组合都由某条这样的射线取到，于是对偶数 $n$ 有 $\kappa_{\min}(n)<2Q_M^{-n/2}$。$M\ge2$ 时 $\frac1n\ln\kappa_{\min}(n)$ 的上极限与下极限都在 $-\frac12\ln \hat c_M$ 与 $-\frac12\ln Q_M$ 之间；两者是否相等、精确值是多少，这里没有判定。到达判据的证明先由高度为一的射线得到 $w^2+x^2+y^2+z^2$ 只含素因子 $2$、$3$ 的全部射线，再对每个更大的素数 $p$ 逐次约去一个因子 $p$；每次约去要用这些射线在模 $p$ 的 $p+1$ 个类上可迁，这由范数为一的四元数群的强逼近定理给出（J. Voight，*Quaternion Algebras*，Springer GTM **288**，2021，推论 28.5.14，[10.1007/978-3-030-56694-4](https://doi.org/10.1007/978-3-030-56694-4) ；文献结果，未在本书形式化）。完整证明见[附录 G.7](appendix-g.md#sec-appendix-g-7)。

**复算。** [精确复算](https://github.com/the-omega-institute/trureturing-experiments/tree/2940666bcba45d74b38334fc187dcce740408cf2/experiments/ch39-omega-research/replay/ch39-background-free-records) 中，`chain_vectors.py` 对应读法一的链式值与平面情形这个求和的核对，`chain_rays.py` 对应读法二的链式值，`chain_circle.py` 对应读法三，`chsh_window.py` 对应读法二的 CHSH 阶梯，`chsh_directions.py` 对应读法一在三维里的 CHSH 最大值，`chain_split4.py` 对应读法四，`chain_visibility.py` 对应计入可见度的比较，`chain_single_beam.py` 对应读法三的有保证下界与闭式的核对，包括两个粒子的 $n=18$ 与单个粒子的版本。
:::

本节末尾按全书四层认识论契约对 `RFOG` 全部结论作严格封账：

::: {.remark #rem-ch39-rfog-epistemic-and-falsifiability-boundary title="四层认识论与可证伪性审计：二十八项冻结定理、百年旋量—贝尔文献、工程预言与开放前沿（文献结果 / MODEL / OPEN）"}
1. **第一层——蓝色零公理与绿色通用 Lean 4 内核锚点（`12` 项蓝色 `LEAN ✓ · 无公理` $+$ `16` 项绿色 `LEAN ✓`）**：在本版锁文件解析出的提交下，[@thm-ch39-rfog-omega-axiom-free-anchors] 的十二条零公理声明（`axioms = []`）无近似锁定正交三射线余量 $\frac{1}{4}$、二次扩域 $(2\sqrt{2})^2 = 8$、`Jet2` 腰点射流 $\langle\frac{1}{2},-\frac{1}{2},\frac{1}{4}\rangle$ 与 $\varepsilon^3 \equiv 0$、赫维茨十二核模方 $4$、五阶素旋子模方 $5$ 与 $\kappa = \frac{1}{5}$、单纯路径伸缩与闭环归零、基点锥同伦分解、离散比安基 $d_2 \circ d_1 \equiv 0$ 及 FRACTRAN 步进等价与停机稳定；[@thm-ch39-rfog-spinor-holonomy-bell-pell-anchors] 的十六条通用冻结声明锁定单位四元数比较同构与秩五下界及秩八极大性、流群与凯莱伴随保积同态、最短门三角和乐、$\mathrm{SL}(2,\mathbb{C})$ 嘉当分解与天球莫比乌斯等变、经典 CHSH 界 $\le 2$、兰道平方律与局域对易坍缩、双比特齐雷尔松紧最大值 $2\sqrt{2}$、佩尔互素与切比雪夫—佩尔恒等式及一般有限记录未读态正交投影勾股守恒；

2. **第二层——外部经典文献与有限精确算术边界（`文献结果` + `手工推导` / `NUM`）**：循环域乘法上边缘希尔伯特定理 90 源出 D. Hilbert（*Jahresber. Deutsch. Math.-Verein.* **4**, 175–546, 1897, Satz 90）；旋量与扭量几何及非共线洛伦兹助推自旋进动见 É. Cartan（1913）、P. A. M. Dirac（1928）、R. Penrose（1967）、L. H. Thomas（*Nature* **117**, 514, 1926）与 E. P. Wigner（*Ann. of Math.* **40**, 149–204, 1939）；局域隐变量不等式、量子齐雷尔松界与对合算符平方代数见 J. S. Bell（*Physics* **1**, 195–200, 1964）、J. F. Clauser, M. A. Horne, A. Shimony & R. A. Holt（*Phys. Rev. Lett.* **23**, 880–884, 1969）、B. S. Cirel'son［Tsirelson］（*Lett. Math. Phys.* **4**, 93–100, 1980）与 L. J. Landau（*Phys. Lett. A* **120**, 54–56, 1987），二进制浮点与锥形精度替代格式见 `IEEE Std 754` 及 J. L. Gustafson & I. T. Yonemoto（2017），以上归入 **`文献结果`**；而四元数希尔伯特 90 折叠度规闭式、倒数反演等距、中央凹共轭联络、单胞 $\mathbb{Q}^8$ 上勾股 CHSH 迹公式与 [@ex-ch39-rfog-foveal-transport-and-pell-chsh-audit] 全部有理账本属 **`手工推导` / `NUM`**；

3. **第三层——模型及其观测方案（`MODEL`）**：`RFOG` 的动力学模型（[@def-ch39-rfog-five-axiom-and-foveal-spinor-model]）和 `Octarcon-64` 工程范式属于这一层。上表给出三项观测方案，本节目前没有无拟合、可用来区分模型与标准理论的定量预测。有限门数和细分层数目前还缺一条到可实现测角的选择规则。保持原测角公式与纯贝尔种子，分别给定 $C=13$ 与 $C=29$，由 [@thm-ch39-rational-chsh-cutoff] 得平方读数上限 $196/25$ 与 $6724/841$，距 $8$ 分别为 $4/25$ 与 $4/841$。能独立确定实验中允许的测角，才能把其中一个数用作物理检验。若把 $C$ 读作对实验室测角的限制，已发表的链式贝尔数据在方向限于同一平面时要求 $c_{\max}\ge41$，方向可取三维有理单位向量时只要求 $c_{\max}\ge15$（均不计噪声，[@rem-ch39-cutoff-readings-and-bell-data]）；上面 $C=13$ 与 $C=29$ 给出的数属于平面测角族，只作算术示例。回声和低多极矩还需要上表所列的动力学及观测输入。

4. **第四层——四大红色未闭合开放问题（`OPEN`）**：
   - 不预设单胞内部三刀张量积分解、直接从类空分离多枚原胞比较动力学涌现非定域贝尔违背（承接[§30.12.4](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#sec-ch30-12-4)）；
   - 从离散旋子容量零拟合标定斜边上限 $c_{\max}$、视界素数容量 $M_\Omega$、普适常数 $\hbar, G_N, \Lambda$ 及三代耦合常数（[@prob-ch34-sm-generations-and-couplings]、[@prob-ch34-past-hypothesis-and-cosmological-constant]）；
   - 大尺度连续统洛伦兹协变自旋-$2$ 与 $3+1$ 维爱因斯坦场方程极限（[@prob-ch34-gravity-dynamics-and-coupling]）；
   - 跨喉道辐射反作用下的动态视界幺正性（[@prob-appendix-d-time-horizon]）严格保持红色 **`OPEN`**。
:::

::: {.remark #rem-ch39-cell-deficit-triangle-and-exchange-beat title="三胞的逐胞亏损：三角律、交换一拍与实条件（手工推导 / 文献结果 / MODEL）"}
上面第三层说，模型还缺选择规则。这里把三个二能级胞上能直接算出的部分写清，分开已定的与仍由外部给的。设三胞处在纯态上，第 $i$ 胞约化态的布洛赫半径为 $r_i$，记逐胞亏损 $\delta_i=1-r_i$。它衡量单看第 $i$ 胞时丢掉多少相干，在逐胞幺正门下不变；它不是[§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)里作用于整个八维矩阵的捏合率 $\eta$。

1. **三角律（`手工推导`；逆命题为 `文献结果`）**：$\delta_1\le\delta_2+\delta_3$，另两式轮换。证明只用两步。设 $\rho_i$ 的小本征值为 $\lambda_i=\delta_i/2$，$P_2,P_3$ 是第二、三胞约化态大本征值的投影。由 $(1-P_2)\otimes(1-P_3)\ge0$ 得 $\langle P_2\otimes P_3\rangle\ge1-\lambda_2-\lambda_3$。另一方面 $\rho_{23}$ 与 $\rho_1$ 同谱，秩一投影 $P_2\otimes P_3$ 的期望不超过 $1-\lambda_1$。两式相合即得。乘积态给 $(0,0,0)$，GHZ 态给 $(1,1,1)$，W 态给 $(\tfrac23,\tfrac23,\tfrac23)$，一对贝尔态加一个旁观胞给 $(1,1,0)$ 并取等号。满足这组不等式的三元组都能由某个纯态实现，见 A. Higuchi, A. Sudbery & J. Szulc（*Phys. Rev. Lett.* **90**, 107902, 2003，式 (2)），本书未形式化。
2. **一拍的形式（`手工推导` + `MODEL`）**：若要求一拍是三胞上的幺正算子，与共同旋转 $g\otimes g\otimes g$（$g\in SU(2)$）可交换，并且对三胞的置换不变，它除整体相位外只能是
   $$U_\varphi=P_{3/2}+e^{i\varphi}P_{1/2},\qquad P_{3/2}=\tfrac13(S_{12}+S_{23}+S_{13}),\quad P_{1/2}=1-P_{3/2},$$
   其中 $S_{ab}$ 交换第 $a,b$ 胞。理由是共同旋转的对易子为 $\mathbb C\oplus M_2(\mathbb C)$，置换群生成其中全部元素，与置换也可交换的只剩中心。生成元是交换作用 $S_{12}+S_{23}+S_{13}$，只剩一个角 $\varphi$。从 $\lvert001\rangle$ 出发一拍后 $\delta_1=\delta_2=\tfrac49(1-\cos\varphi)$，$\delta_3=1-\lvert1-\tfrac89(1-\cos\varphi)\rvert$；$\cos\varphi\ge-\tfrac18$ 时三角律取等号。两条对称性要求是模型条件。若只要求与[§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)的 24 元赫维茨单位群可交换，中心是三维的，会多出一个参数。
3. **实条件定出 $\varphi$（`手工推导` + `MODEL`）**：$P_{3/2}$ 与 $P_{1/2}$ 都是实矩阵，所以 $U_\varphi$ 在计算基下为实当且仅当 $e^{i\varphi}=\pm1$。非平凡的只有
   $$U_\pi=2P_{3/2}-1=\tfrac13\bigl(2(S_{12}+S_{23}+S_{13})-3\bigr).$$
   它是对合，$3U_\pi$ 是整数矩阵。$\lvert001\rangle$ 一拍后 $r^2=(\tfrac1{81},\tfrac1{81},\tfrac{49}{81})$，即 $\delta=(\tfrac89,\tfrac89,\tfrac29)$。前两胞同向、第三胞与之夹角 $\theta$ 时，令 $x=1-\cos\theta$，有 $r_1^2=r_2^2=1-\tfrac{20}{81}x^2$、$r_3^2=1-\tfrac8{81}x^2$：三胞同向时一拍不起作用，亏损在失配量的二阶才出现。两个胞上同样的条件只留下恒等与交换，不产生亏损，所以这样的一拍至少要三胞同时参与。
4. **仍由外部给的**：实条件本身没有推出。$U_\pi$ 是幺正的，三胞整体保持纯态；§39.13 的捏合率 $\eta>0$ 作用在整个三胞上，仍需要三胞以外的自由度。初态的失配量 $x$ 也是输入。

三条的精确有理复算见[推导与复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/edf56fdb9d1eb49616da1e29acc39196b6d49192/experiments/ch39-omega-research/replay/ch39-cell-dephasing/README.md)。
:::

### 第 39 章的数值与观测对照 {#sec-ch39-numerical-comparisons}

下表把每项计算所用的输入与读数放在一起。实测值旁的误差来自测量，精度门槛属于尚待实施的检验。

| 读数与出处 | 输入与校准 | 比较对象 | 实测差距或所需精度 |
| :--- | :--- | :--- | :--- |
| [双旋子的前两级能量](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-4) | 选取交换对称动能，能级比无拟合，绝对能标由外部给定。 | 前两级不同能量比为 $2$。另取 $b=2a$ 也得 $2$，首级重数从 $8$ 变为 $4$。 | 须分辨简并度才能区分这两种动能。此处没有实测能级残差。 |
| [电弱混合角](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#sec-ch39-25-2) | 选择生成元归一化及耦合关系。 | $1/2$、$3/8$、$3/10$ 分别对应不同前提。固定归一化后仍需耦合比。 | 须统一尺度和方案才能与测量比较。 |
| [跨能标味参数](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#sec-ch39-25-2) | 在 $1\,\mathrm{TeV}$ 拟合，再用标准模型演化至 $3$、$10$、$100\,\mathrm{TeV}$。 | 演化沿用对照的输入。原质量处方另给出 $m_u/m_c\simeq0.00849$。 | 原值高于 $1\,\mathrm{TeV}$ 的 $\overline{\mathrm{MS}}$ 区间 $[0.00190,0.00206]$ 上沿约 $0.00644$。 |
| [标量谱](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#sec-ch39-25-2) | 在指定规范模型中冻结径向模。 | 谱中缺少希格斯通道观测到的自旋零粒子。 | 实测质量为 $125.13\pm0.11\,\mathrm{GeV}$。模型谱中没有可用于作差的对应质量。 [PDG 列表](https://pdg.lbl.gov/2026/listings/rpp2026-list-higgs-boson.pdf) |
| [中性流轴向耦合](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#sec-ch39-25-2) | 全谱塔固定零接触项。三站源补全采用另一套源规则。 | 指定全塔给出约 $-0.744$。不同源补全可把读数移至实测区间附近，结果依赖所给源。 | CHARM II 给出 $-0.503\pm0.017$。全塔相差 $0.241$，约为报告总不确定度的 $14.2$ 倍。 |
| [谱匹配尺度与能量加倍](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#sec-ch39-25-2) | 若要求物理能标，须独立标定能量到谱参数的换算。比值实验先定半响应点再加倍能量，并独立确认守恒横向源及光子、$Z$ 留数。 | 两个候选尺度的指定读数差大于 $0.00111$。半值校准后加倍能量，谱塔给出 $0.330835577$，树级单极点给出 $0.2$。 | 每个读数误差至多 $0.00055$ 可区分所选尺度。加倍对照的计算差为 $0.130835577$，尚缺匹配的源测量。 |
| [十五设置与顺序回测](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-fifteen-arithmetic-probes) | 固定半角概率读出，独立校准十个同相和源。顺序回测须在一轮内沿用同一旋子样本。 | 固定权重的单旋子混合逼近三十项概率时，最大误差在正交目标表上超过 $0.00140048$（[@thm-ch39-fifteen-setting-gap]），在实际算术节点上超过 $0.00119783525450$；计算机辅助的证明给出这个最大误差的最小可能值：正交目标表上恰为 $0.00200950946\ldots$，算术节点上在 $0.001785395$ 与 $0.001785396$ 之间。标准复量子读出复现两张目标表。 | 固定样本的 $i,j,i$ 回测至少有一对比吕德斯预测高逾 $0.02784487$。区分方案时，将对应读数的总误差控制在所用差距内。 |
| [静态纵横响应](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-isotropic-scale-response) | 固定算术轴向边缘、静态源的单位和零场归一化。 | $h=16$ 的横、纵读数约为 $0.780327$、$0.527664$。五个纵向读数的加权和约为 $-0.00002712547$，零场值有限的正谱给非负值。 | 每个归一化读数的绝对误差至多为 $0.000027$ 时，加权和仍为负。 |
| [隐藏分量与三时刻读数](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-projected-diffusion-memory) | 选同一平衡态和时距。四阶矩对照另用全内部正交对称和非退化扩散假设。 | 该扩散若给出自主的三分量马尔可夫过程，四阶矩比至少为 $3$。算术边缘给约 $2.791103$。 | 四阶矩比距阈值约 $0.208897$。直接测三时刻差时，估计值须超过两项绝对误差之和。 |
| [有限频率与等时方差](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-equal-time-variance) | 在同一零温态独立标定等时方差 $V$、零频增益 $D_0$ 和频率尺度 $M$。滤波另标定时间常数。 | $\lvert\omega\rvert/M=16$ 时，全谱响应要求 $V/(D_0M)\gtrsim12.4852241$。取滤波参数 $L=16$，归一化读数约为 $0.575087$，全谱给 $0.780327$。 | 该点两种频率响应相差约 $0.205240$。方差检验则使用同一态的独立误差界。 |
| [偶极源的两距离检验](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-dipole-source-identification) | 固定距离尺度、谱权与一次导数源族。第一处读数可容纳两个耦合。 | 两个候选在 $x_1=0.05$ 都给约 $0.49352296$，在 $x_2=0.10$ 分别给 $0.70031383$ 和 $0.80312728$。 | 第二处差约 $0.10281345$。其余标定精确时，两处归一化读数误差各至多 $\epsilon$ 给出小于 $0.00507370\,\epsilon$ 的耦合误差。 |
| [中子旋子周期](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md#rem-ch39-axiom-omega-physical-examples) | 固定路径和自旋读出，取理想自旋转动。 | 旋子构造与标准量子力学都给出 $720^\circ$。 | Rauch 等测得 $716.8\pm3.8^\circ$，相对 $720^\circ$ 的残差为 $-3.2^\circ$。 |
| [拉莫尔递推](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md#rem-ch39-axiom-omega-physical-examples) | 用实测磁旋比，选择磁场、采样时间与相位参考。 | 旋子半角与布洛赫全角对应两种标准读出。取 $1\,\mathrm T$ 和 $1\,\mathrm{ns}$ 时算得系数 $0.99106732$。 | 系数来自所选输入，正文没有该系数的实测残差。 |
| [交换门](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md#rem-ch39-axiom-omega-physical-examples) | 两个量子点满足交换强度与时长条件 $Jt=\pi/4$。 | 标准交换演化给出 $\sqrt{\mathrm{SWAP}}$，指定乘积输入的并发度为 $1$。 | 引用装置实现了 $180\,\mathrm{ps}$ 的门。门时长是装置读数，未给出并发度的实测残差。 |
| [光学互补性](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md#rem-ch39-axiom-omega-physical-examples) | 固定两个光学自由度，恒等式无拟合参数。 | 标准相干理论给出 $V^2+D^2+C^2=1$。 | 十三种态的实测和为 $0.987$ 至 $1.000$。第 1 态为 $0.993\pm0.002$，相对 $1$ 的残差为 $-0.007$。第 13 态为 $0.987\pm0.026$，残差为 $-0.013$。 [Qian、Vamivakas 与 Eberly 表 1](https://doi.org/10.1364/OPTICA.5.000942) |
| [部分偏振器](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md#rem-ch39-axiom-omega-physical-examples) | 选 $T_{\max}=1$、$T_{\min}=0.25$ 与 $45^\circ$ 轴夹角。 | 标准偏振光学给出偏振度 $0.76837$ 和残余转角 $12.680^\circ$。 | 正文未给出这一残余转角的测量。 |
| [各向同性转动扩散](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md#rem-ch39-axiom-omega-physical-examples) | 对两种读数施加同样的各向同性转动扩散，绝对速率依赖扩散常数。 | 标准角动量给出速率比 $3:8$。 | 须在同一噪声下测对比度与偏振，并报告误差。 |
| [独立信源网络](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md#rem-ch39-axiom-omega-physical-examples) | 制备独立信源并实施纠缠交换。 | 见证区分指定实张量积理论与标准复量子力学。 | 超导和光学实验分别报告超过实数理论上界 $43$ 与大于 $4.5$ 个标准差。 [Chen 等](https://doi.org/10.1103/PhysRevLett.128.040403) · [Li 等](https://doi.org/10.1103/PhysRevLett.128.040402) |
| [弱玻色子质量与德西特尺度](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md#rem-ch39-axiom-omega-physical-examples) | 给定实测质量或混合角以及重整化方案。Planck 推得的 $\Lambda$ 另作物理能标。 | $m_W=m_Z\cos\theta_W$ 是标准模型 $\rho=1$ 的树级关系。给定 $\Lambda$ 后，$\Lambda\ell^2=3$ 按所选认同换算半径。 | 正文的参照值为 $m_Z=91.1879(20)$、$m_W=80.3625(77)\,\mathrm{GeV}$ 和 $\Lambda=(1.088\pm0.030)\times10^{-52}\,\mathrm{m}^{-2}$。换算没有独立实测残差。 |
| [穿喉符号、偏振维数与地址频率](ch39-s40-gr-qm-geometric-unification-and-purity-curvature-identity.md#sec-ch39-40-3) | 选定几何提升、偏振空间与有限寄存器读出。 | 符号和计数在该几何下成立，地址频率依照 [§39.11 的读出规则](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-2)。 | 与观测比较前需给出传播及探测量的映射。 |
| [固定方向的 Bell 捏合](#sec-ch39-42-2) | 选 $\Phi^+$ 态、计算基退相干率 $\eta$ 和测量方向。 | 标准量子力学同样给出 $(a+b)(2-\eta)/c$。$(3,4,5)$ 方向在 $\eta=4/7$ 时读 $2$，此时 $(20,21,29)$ 的读数为 $410/203$。 | 两组方向在同一捏合率下相差 $4/203$。区分这两个读数须标定 $\eta$ 和测角，并使两项误差之和小于该差。 |
| §39.12 离散 CHSH 亏格 | 给定真实的方向上限 $C$，固定 $C$ 后不再拟合亏格。 | Pell 末级给出距平方上界 $8$ 的差 $4/c_k^2$，同一测角限制下标准量子力学给出同值。 | 须独立标定方向限制，并把合成不确定度压到所测亏格以下。Poh 等测得 $S=2.82759\pm0.00051$，Christensen 等测得 $I_{18}=0.126\pm0.001$；把 $C$ 读作共同参考系里对测角的限制时，这两组数据在方向限于同一平面时要求 $C\ge41$，方向可取三维有理单位向量时只要求 $C\ge15$（均不计噪声），其余读法见 [@rem-ch39-cutoff-readings-and-bell-data]。 [Poh 等](https://doi.org/10.1103/PhysRevLett.115.180408) · [Christensen 等](https://doi.org/10.1103/PhysRevX.5.041052) |
| §39.12 回声偏振 | 给出穿喉对螺旋度的作用、应变、延迟和源参数。 | 负行列式属于几何性质，须给出它如何作用于所探测的波。 | 已给模型输入推不出回声幅度和探测精度。 |
| §39.12 CMB 低多极矩 | 指定 $r\mapsto k$、初始谱和辐射转移函数。 | $(1+r^2)^{-2}$ 属于局部几何权重，多极矩差值须经过辐射计算。 | 给出预期变化后才能用 $C_2,C_3$ 及其观测误差比较。 |
| [薄壳相位与多次保持](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-1) | 固定路径、相位参照和源。钟读数还需要时间与体积标定。 | 薄壳和多次保持的读数依赖其模型输入。Overstreet 相位来自另一套明确的引力实验。 | 横向位移约 $4$、$9\,\mathrm{cm}$ 时分别测得 $-125\pm24$ 和 $-182\pm28\,\mathrm{mrad}$。计算残差需要用同一源与路径。 [Overstreet 等](https://doi.org/10.1126/science.abl7152) |
| [纯度、体积钟与自由落体居中](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-2) | 固定种子、捏合基和保留率，独立校准时钟。 | 有限纯度与输运恒等式精确成立。引力解释还需钟或潮汐探针的尺度及动力学。 | 所引钟精度是参照。残差要求同一时间、源和截断。 |
| [Pauli 与 Bell 校准](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-2) | 固定同一双比特 CPTP 信道、输入律、局部有符号读数与 XOR 测量。 | 精确得分 $3$ 与共同经典表的上界 $1$ 及可见度阈值 $1/3$ 区分指定校准方案。 | 有限信道证书已可复算。装置比较须独立界定同一协议的制备、信道与读出误差。 |
| [窄路径的曲率重建](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-2) | 给定测量环与频率，控制联络导数和可见度。 | 有限误差界与重建针对所给联络。中心环与附加读数解决不同分量。 | 使用各协议给出的截断与测量联合误差，这些例子没有单一免拟合的实测残差。 |
| [双钟与双路径对照](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-3) | 独立制备输入，校准局部记录、共同驱动与允许的联合相互作用。 | 可分界为 $1$。示例值 $1.271091$ 和 $0.614448$ 比较两套明确指定的相互作用。 | 两模型的计算差为 $0.656643$。须实现相应源与探测器并控制其他耦合后才可与实测作差。 |
| [协同辐射与振子读出](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-3) | 指定跃迁、源、浴和探测响应，或指定钟的制备及读出信道。 | 辐射与多干涉条纹的例子比较这些选择下的模型机制。 | 物理残差需独立标定各响应并给出测量误差。 |

固定测量下的 CHSH 读数和固定基捏合后的线性熵，都可以从同一枚有限矩阵算出。[§39.13 $8 \times 8$ 有理世界算符 $\mathbf{\Omega}$、纠缠—曲率互补圆与量子引力模型](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)给出贝尔种子的互补圆，再用可复算的例子检验这些读数与几何的关系。

::: {.viz src="rfog-foveal-connection-bell-tsirelson-sandbox" height="620"}
完整实验室（`OMEGA//RFOG-CORE`）：在三栏暗色实验室骨架上串联五张递进实验卡（`five-zero-irrational-axioms-atlas`、`reciprocal-inversion-and-throat-isometry`、`division-free-foveal-spinor-connection`、`rational-pell-bell-tsirelson-staircase`、`octarcon64-predictions-and-falsifiability`），联动三层图层开关（`射影载体 T₃（玻璃球与腰）`、`八分体 E₁/₈ 与 64 胞`、`κ 读数与弦`）、四阶佩尔旋子选择器 `(3,4,5) … (696,697,985)` 与注意捏合档位 $\eta \in \{0, 1/3, 4/7, 1\}$；双透镜切换在「`有理代数与 Lean 内核透镜（LEAN ✓ / NUM）`」与「`RFOG 五项与模型读数透镜（I–III 导出，其余 MODEL）`」间原地对照；青色绘制内积、留在腰环内的点与相干，紫色绘制旋子、喉道与越过腰的一侧，品红绘制离开的误差与离散齐雷尔松赤字 $4/c^2$，琥珀色专用于当前激活量、激活卡与舞台手柄 `#stageHandle`，红色严格限于依据栏与抽屉中的未决 `OPEN` 边界（[@prob-ch34-sm-generations-and-couplings]、[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）。
:::
