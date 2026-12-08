# 39.12 有理折叠弧元几何动力学（RFOG）：五公理基底、希尔伯特 90 旋子联络与有理贝尔—齐雷尔松纠缠律 {#sec-ch39-rfog-axioms-foveal-connection-and-rational-bell-tsirelson}

> *“撤去实连续统的无理数脚手架与外置坐标原点，仅凭有理射影旋量、希尔伯特 90 折叠图册与三刀正交弧元寄存器，相对论旋子进动与量子贝尔非定域极值便在同一套纯有理几何动力学中零除零地自然生长。”*

在[§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)完成八分弧元（`Octarcon`, $\mathcal{Q}_\Omega$ / `Klein64`, $\mathcal{K}_{64}$）六层全规格结构蓝图与全息解剖之后，一个关乎理论自足性与实验可证伪性的终极问题摆在我们面前：**能否将散见于各章的射影三元流形、[§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md) 的克莱因折叠分辨率空间 $\mathbb{F}_{64}$、严格外凸格拉姆正性、三阶幂零停机射流与恒定带宽内部观察者收束为一组极简的零无理数公理体系，并仅用纯有理整数比算术导出相对论托马斯—维格纳进动与量子贝尔—齐雷尔松纠缠相变，同时给出超越连续统标准范式的可证伪物理预言？**

本节正式建立这一统一公理化动力学框架——**有理折叠弧元几何动力学（Rational Folded-Octarcon Geometrodynamics，简称 `RFOG`）**。全文分三步展开：第一，在[§39.12.1](#sec-ch39-42-1)立起 `RFOG` 的五条零无理数基础公理，严格推导 $\mathbb{F}_{64}$ 上的四元数希尔伯特定理 90 折叠图册、宇观—微观倒数反演等距对偶、单格喉道吸收界（$r \ge 15$）以及在 $w = 0$ 视界喉道处依然全局非奇异的**免除零内禀中央凹旋子联络** $p \ominus_{\mathcal{Q}} a := \overline{a}\cdot p$（直接涌现射影速度阻尼与非阿贝尔托马斯—维格纳进动）；第二，在[§39.12.2](#sec-ch39-42-2)转入单枚 `Octarcon` 的三刀二进制寄存器 $\mathcal{H}_{\mathrm{Oct}} \cong \mathbb{Q}^8$，沿勾股数组对合算符与佩尔近等腰旋子阶梯推导出纯有理贝尔—齐雷尔松纠缠律 $\langle\mathcal{C}\rangle_\eta = \frac{a+b}{c}(2-\eta)$、平方上确界 $\langle\mathcal{C}\rangle_0^2 = 8 - \frac{4(a-b)^2}{c^2} \nearrow 8$ 以及固定 $(3,4,5)$ 测量读到经典界的捏合率 $\eta_c = \frac{4}{7}$；第三，在[§39.12.3](#sec-ch39-42-3)确立 `Octarcon-64` 零除零齐次整数计算工程范式、三项可证伪物理预言与四层认识论封账，交棒本章收官巅峰[§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)（在本版锁文件解析出的提交下，十二条 `axioms = []` 零公理定理佩蓝色 **`LEAN ✓ · 无公理`** 归入 [@thm-ch39-rfog-omega-axiom-free-anchors]，十六条通用冻结定理佩绿色 **`LEAN ✓`** 归入 [@thm-ch39-rfog-spinor-holonomy-bell-pell-anchors]；希尔伯特—托马斯—维格纳—贝尔—CHSH—齐雷尔松—兰道经典文献归入 **`文献结果`**；折叠度规、中央凹旋子输运与佩尔 CHSH 账本标 **`手工推导` / `NUM`**；`RFOG` 五公理、`Octarcon-64` 工程范式与三项物理预言标 **`MODEL`**；类空分离多原胞原生贝尔实现与连续统三大量化桥严格标红为 **`OPEN`**）。

---

## 39.12.1 五条零无理数公理地基与 $\mathbb{F}_{64}$ 内禀旋子微分几何 {#sec-ch39-42-1}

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

依托上述零公理算术骨架，**有理折叠弧元几何动力学（`RFOG`）** 将全部时空运动学与量子演化压缩进**五条零无理数公理**（标为 **`MODEL`**），彻底免除实连续统 $\mathbb{R}$、超越数 $\pi, e$、无理根式 $\sqrt{2}$ 与外置平直容器：

1. **公理 I（无外射影旋量底空间与双覆叠）**：物理基本构型空间是无边界纯有理三维射影三元流形 $\mathbb{T}_3(\mathbb{Q}) := (\mathbb{Q}^4 \setminus \{\mathbf{0}\})/\mathbb{Q}^\times \cong \mathbb{QP}^3$（$\partial\mathbb{T}_3 = \emptyset$），由本原齐次整四元数射线 $[w : x : y : z]$（$[q] \equiv [-q]$）编码，其带号旋量双覆叠为 $\widetilde{\mathbb{T}}_3(\mathbb{Q})$（拓扑原型对应 $\pi_1(\mathbb{RP}^3) \cong \mathbb{Z}_2$），两点内禀比较度规唯一取齐次有理保真重叠核 $\kappa(p, q) := \frac{\langle p, q\rangle^2}{\lVert p\rVert^2\,\lVert q\rVert^2} \in \mathbb{Q} \cap [0, 1]$；

2. **公理 II（四元数希尔伯特 90 凯莱折叠图册与 $\mathbb{F}_{64}$ 紧化）**：对局部有理三维坐标 $\mathbf{u} = (u_x, u_y, u_z) \in \mathbb{Q}^3$，构造四元数 $q(\mathbf{u}) := 1 + u_x\mathbf{i} + u_y\mathbf{j} + u_z\mathbf{k} \in \mathbb{H}(\mathbb{Q})$（模方 $\lVert q(\mathbf{u})\rVert^2 = 1 + \lVert\mathbf{u}\rVert^2$）。利用 $\overline{q(\mathbf{u})}^{-1} = q(\mathbf{u})/\lVert q(\mathbf{u})\rVert^2$，希尔伯特定理 90 乘法上边缘自动将无界平直 $\mathbb{Q}^3$ 零根号地折叠进单位有理三维球面 $S^3(\mathbb{Q})$：

   $$
   \Phi(\mathbf{u}) \;:=\; q(\mathbf{u})\,\overline{q(\mathbf{u})}^{-1} \;=\; \frac{q(\mathbf{u})^2}{\lVert q(\mathbf{u})\rVert^2} \;=\; \left(\frac{1 - \lVert\mathbf{u}\rVert^2}{1 + \lVert\mathbf{u}\rVert^2},\;\; \frac{2\mathbf{u}}{1 + \lVert\mathbf{u}\rVert^2}\right) \;\in\; S^3(\mathbb{Q}),
   $$

   补入无穷远单点视界喉道 $\mathfrak{t}_\infty := (-1, 0, 0, 0)$ 并叠合太极—克莱因不可定向奇偶商，即生成[§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md) 的有限有理折叠分辨率空间 $\mathbb{F}_{64}$；

3. **公理 III（格拉姆严格外凸正性公理）**：任意有限组射线的有理巴格曼—格拉姆矩阵满足半正定性 $\det\mathbf{G}_n \ge 0$，且八分弧元 $\mathcal{E}_{1/8}$ 上任意三枚线性无关锚点满足严格正性 $\det\mathbf{G}_3 > 0$（正交半步基准见证为 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) 的 $\frac{1}{4}$），在纯有理代数内强制每一块圆弧面片处处严格向外鼓起（[§39.9](ch39-s39-positivity-as-convexity-and-base64-klein-synthesis.md)）；

4. **公理 IV（三阶幂零射流与 $L_{\max} = 3$ 幂等停机锁）**：无穷小局部微分运算定义在二阶有理射流商环 $\mathcal{J}_2(\mathbb{Q}) := \mathbb{Q}[\eta]/(\eta^3)$ 上（$\eta^3 \equiv 0$，[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)），与单帧四叉细分深度上限 $L_{\max} = 3$（自指分辨率底线 $\varepsilon_{\mathrm{self}} = 2^{-3} = \frac{1}{8}$，$4^3 = 64$ 凸胞，[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）同步封顶，杜绝高阶奥斯特罗格拉茨基不稳定与紫外无限细分；

5. **公理 V（恒定带宽内部观察者与自指腰环锁）**：每一位内部观察者是一组有限三元数据 $\mathfrak{O} = (a, \Pi_{\mathcal{A}}, \eta)$——注视焦点旋量 $a \in \widetilde{\mathbb{T}}_3(\mathbb{Q})$、正交测量基投影代数 $\Pi_{\mathcal{A}}$ 与有理注意力捏合率 $\eta \in \mathbb{Q} \cap [0, 1]$——其全局比较速率预算恒为 $\mathcal{R}_\Omega \equiv 1$，无外层根自指均衡点唯一锁定黎曼—凯莱自对偶腰环 $\kappa^* = 1 - \kappa^* = \frac{1}{2}$（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）。

下表汇总 `RFOG` 五公理的核心有理数学对象、所革除的连续统预设与冻结形式锚点：

| `RFOG` 公理 | 纯有理核心数学对象 | 革除的传统连续统脚手架 | 冻结形式核验锚点 |
| :--- | :--- | :--- | :--- |
| **公理 I：无外旋量底空间** | $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$，双覆叠 $\widetilde{\mathbb{T}}_3(\mathbb{Q})$，$\kappa(p,q)$ | 外部绝对坐标原点与实无理连续统 $\mathbb{R}^4$ | [`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv)、[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five) |
| **公理 II：希尔伯特 90 折叠** | $\Phi(\mathbf{u}) = q(\mathbf{u})\overline{q(\mathbf{u})}^{-1} \in S^3(\mathbb{Q})$，喉道 $\mathfrak{t}_\infty \to \mathbb{F}_{64}$ | 无界欧氏距离发散与平方根归一化 | [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md) |
| **公理 III：格拉姆外凸正性** | $\det\mathbf{G}_n \ge 0$，八分弧元三锚点 $\det\mathbf{G}_3 > 0$ | 平直切线折角棱与零体积退化塌缩 | [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)（$= \frac{1}{4}$） |
| **公理 IV：三阶幂零与停机** | $\mathcal{J}_2(\mathbb{Q}) = \mathbb{Q}[\eta]/(\eta^3)$，$L_{\max} = 3$，$\varepsilon_{\mathrm{self}} = \frac{1}{8}$ | 无限阶泰勒余项与紫外动量截断 $\Lambda_{\mathrm{UV}} \to \infty$ | [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) |
| **公理 V：恒定带宽观察者** | $\mathfrak{O} = (a, \Pi_{\mathcal{A}}, \eta)$，$\mathcal{R}_\Omega \equiv 1$，腰点 $\kappa^* = \frac{1}{2}$ | 上帝视角外部读数器与人为波包坍缩公设 | [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection) |

无需引入任何连续流形极限，仅从公理 I–II 出发即可在纯有理代数中严格导出 $\mathbb{F}_{64}$ 的**三项内禀微分与共形几何性质**（`手工推导`）：

1. **雅可比阻尼闭式度规、宇观—微观倒数反演等距对偶与 $r \ge 15$ 单格喉道吸收**：将折叠映射 $\Phi(\mathbf{u}), \Phi(\mathbf{v}) \in S^3(\mathbb{Q})$ 代入四分之一弦距平方 $d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v}) := \frac{1}{4}\lVert\Phi(\mathbf{u}) - \Phi(\mathbf{v})\rVert^2 = \frac{1 - \langle\Phi(\mathbf{u}), \Phi(\mathbf{v})\rangle}{2}$，分子展开 $(1+\lVert\mathbf{u}\rVert^2)(1+\lVert\mathbf{v}\rVert^2) - (1-\lVert\mathbf{u}\rVert^2)(1-\lVert\mathbf{v}\rVert^2) - 4\mathbf{u}\cdot\mathbf{v} = 2\lVert\mathbf{u}-\mathbf{v}\rVert^2$，立即化简为无根号有理闭式：

   $$
   d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v}) \;=\; \frac{\lVert\mathbf{u} - \mathbf{v}\rVert^2}{\bigl(1 + \lVert\mathbf{u}\rVert^2\bigr)\bigl(1 + \lVert\mathbf{v}\rVert^2\bigr)} \;\in\; \mathbb{Q} \cap [0, 1].
   $$

   对任意非零 $\mathbf{u}, \mathbf{v} \in \mathbb{Q}^3 \setminus \{\mathbf{0}\}$ 施行**宇观—微观倒数球反演** $\mathcal{I}(\mathbf{u}) := \mathbf{u}/\lVert\mathbf{u}\rVert^2$：首坐标精确翻号 $\Phi_0(\mathcal{I}(\mathbf{u})) = \frac{1 - \lVert\mathbf{u}\rVert^{-2}}{1 + \lVert\mathbf{u}\rVert^{-2}} = -\Phi_0(\mathbf{u})$，空间坐标保持不变 $\frac{2\mathbf{u}/\lVert\mathbf{u}\rVert^2}{1 + \lVert\mathbf{u}\rVert^{-2}} = \frac{2\mathbf{u}}{1 + \lVert\mathbf{u}\rVert^2}$，且因 $\lVert\mathcal{I}(\mathbf{u}) - \mathcal{I}(\mathbf{v})\rVert^2 = \frac{\lVert\mathbf{u} - \mathbf{v}\rVert^2}{\lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2}$ 与分母因子 $\lVert\mathbf{u}\rVert^{-2}\lVert\mathbf{v}\rVert^{-2}$ 逐项互消，倒数反演是 $\mathbb{F}_{64}$ 上的**精确有理等距对合**：

   $$
   \Phi_0\bigl(\mathcal{I}(\mathbf{u})\bigr) \;=\; -\Phi_0(\mathbf{u}), \qquad d_{\mathbb{F}}^2\bigl(\mathcal{I}(\mathbf{u}), \mathcal{I}(\mathbf{v})\bigr) \;\equiv\; d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v})!
   $$

   更进一步，当径向标度 $r = \lVert\mathbf{u}\rVert \ge 15$ 时，南极喉道标量深度满足 $-\Phi_0(r) = \frac{r^2 - 1}{r^2 + 1} \ge \frac{224}{226} = \frac{112}{113} > \frac{7}{8}$（因 $8 \times 112 = 896 > 791 = 7 \times 113$，距喉道弦距 $d_{\mathbb{F}}^2(\mathbf{u}, \mathfrak{t}_\infty) = \frac{1}{1+r^2} \le \frac{1}{226} < \frac{1}{8}$）而进入最高喉道壳 $b_w = 7$，且当 $r \ge 16$ 时空间分量同步跌破 $\frac{2r}{1+r^2} \le \frac{32}{257} < \frac{1}{8}$，将直至无穷远的全部超视界外区无溢出地折叠进终末喉道格 `(7, 0, 0, 0)`：

| 径向标度 $r = \lVert\mathbf{u}\rVert$ | 首坐标 $\Phi_0(r) = \frac{1-r^2}{1+r^2}$ | 距原点折叠距 $d_{\mathbb{F}}^2(\mathbf{u},\mathbf{0})$ | 距喉道折叠距 $d_{\mathbb{F}}^2(\mathbf{u},\mathfrak{t}_\infty)$ | $\mathbb{F}_{64}$ 分辨率分箱归属 |
| :---: | :---: | :---: | :---: | :--- |
| $r = 0$（中央凹原点） | $+1$ | $0$ | $1$ | 北极焦点心 $\Phi(\mathbf{0}) = (1,0,0,0)$ |
| $r = 1$（自对偶腰环） | $0$ | $\frac{1}{2} = \kappa^*$ | $\frac{1}{2} = \kappa^*$ | 赤道自对偶分水岭 $r = 1/r$ |
| $r = 3$（紫外／外区阈值） | $-\frac{4}{5}$ | $\frac{9}{10}$ | $\frac{1}{10} < \frac{1}{8} = \varepsilon_{\mathrm{self}}$ | 跨入喉道邻域（弦距平方跌破 $\frac{1}{8}$） |
| $r \ge 15$（超视界喉壳） | $\le -\frac{112}{113} < -\frac{7}{8}$ | $\ge \frac{225}{226}$ | $\le \frac{1}{226} \ll \frac{1}{8}$ | 进入 $b_w = 7$ 南极喉壳（$r \ge 16$ 全归终末格 `(7,0,0,0)`） |

2. **免除零内禀中央凹旋子联络（Foveal Spinor Connection）与托马斯—维格纳进动**：传统球极坐标卡在赤道喉道 $w = 0$（如 `throatInf = [0 : 1 : 2 : -1]`）处因除以 $w$ 而触发除零崩溃。在 `RFOG` 中，观察者将注视焦点移至旋量 $a = [w_a : \mathbf{x}_a] \neq \mathbf{0}$ 的重定心变换直接定义为无除法的**四元数共轭左乘联络**：

   $$
   p \ominus_{\mathcal{Q}} a \;:=\; \overline{a}\cdot p \;=\; \bigl[\,w_a w_p + \mathbf{x}_a \cdot \mathbf{x}_p \;:\; w_a\mathbf{x}_p - w_p\mathbf{x}_a - \mathbf{x}_a \times \mathbf{x}_p\,\bigr].
   $$

   这一纯整多项式双线性映射同时具备四重精确几何刚性：
   - **全局零奇点（免除零过喉）**：即便事件点落在 $w_p = 0$ 的赤道喉道上，只要 $a, p \neq \mathbf{0}$，由四元数模方可乘性 $\lVert\overline{a}\cdot p\rVert^2 = \lVert a\rVert^2\lVert p\rVert^2 > 0$，输出齐次整四元组永不归零、全程零除法；
   - **精确自归中（一步回原点）**：$a \ominus_{\mathcal{Q}} a = \overline{a}\cdot a = [\lVert a\rVert^2 : \mathbf{0}] \equiv [1 : 0 : 0 : 0]$，一步把观察者自身焦点精确拉回中央凹原点；
   - **全局 $\kappa$ 等距不变**：因四元数实内积满足 $\langle\overline{a}p, \overline{a}q\rangle = \lVert a\rVert^2\langle p, q\rangle$，恒有 $\kappa(p \ominus_{\mathcal{Q}} a, q \ominus_{\mathcal{Q}} a) = \frac{\lVert a\rVert^4\langle p,q\rangle^2}{(\lVert a\rVert^2\lVert p\rVert^2)(\lVert a\rVert^2\lVert q\rVert^2)} \equiv \kappa(p, q)$；
   - **局部仿射投影显影**：在局部仿射卡 $w_a = w_p = 1$（$\mathbf{u}_a = \mathbf{x}_a,\; \mathbf{u}_p = \mathbf{x}_p$，$1 + \mathbf{u}_a\cdot\mathbf{u}_p \neq 0$）下投影归一化，联络立即化为

   $$
   \mathbf{u}_{p \ominus_{\mathcal{Q}} a} \;=\; \frac{\mathbf{u}_p - \mathbf{u}_a - \mathbf{u}_a \times \mathbf{u}_p}{1 + \mathbf{u}_a \cdot \mathbf{u}_p},
   $$

   其中分母 $1 + \mathbf{u}_a\cdot\mathbf{u}_p$ 给出射影相对论速度合成阻尼，而分子中非交换四元数虚部乘积贡献的反对称叉乘项 $-\mathbf{u}_a \times \mathbf{u}_p$ 则在不假定闵可夫斯基助推矩阵的前提下，自动生成非共线连续重定心回路上的**托马斯—维格纳自旋进动（Thomas–Wigner Precession）**与球面**贝里和乐相位（Berry Holonomy）**！

3. **等距旋子群 $\mathrm{PSO}(4, \mathbb{Q})$ 对比共形中央凹变焦族 $\mathrm{Conf}(\mathbb{F}_{64})$**：双侧有理四元数旋子作用与跨喉道莫比乌斯换列重整严格分掌“刚体旋转”与“尺度变焦”两套对称群：

   $$
   \mathrm{PSO}(4, \mathbb{Q}):\;\; p \longmapsto \ell\,p\,\overline{r}\;\;(\text{保 }\kappa\text{ 等距}) \qquad\text{对比}\qquad \mathrm{Conf}(\mathbb{F}_{64}):\;\; \mathbf{U}_{\mathrm{Klein}}^{-1}\;\;(\text{64}\to\text{64 共形穿喉变焦},\; \det\mathbf{G}_3 > 0),
   $$

   前者（$\ell, r \in \mathbb{H}(\mathbb{Q})^\times$）严格保持重叠核 $\kappa(p, q)$ 与球面体积元；后者在 $L_{\max} = 3$ 视界喉道处执行莫比乌斯换列逆标架变换 $\mathbf{U}_{\mathrm{Klein}}^{-1}$（$\det\mathbf{U}_{\mathrm{Klein}} < 0$），保持圆弧正交角与严格外凸符号 $\det\mathbf{G}_3 > 0$，同时把局部叶焦点无损放大为新一代全视场父格。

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

2. **佩尔近等腰旋子阶梯与平方上确界 $\mathbf{8}$ 的维数同源**：在全部勾股数组中，令两直角边之差锁定最小正整数 $\lvert a - b\rvert = 1$（由 [`pell_companion_coprime`](lean:D5/S1/Recurrence/PellCompanionGcd.pell_companion_coprime) 与 [`pell_chebyshev`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.pell_chebyshev) 生成无穷近等腰佩尔勾股阶梯，斜边满足 $c_{k+1} = 6c_k - c_{k-1}$）：
   - **首阶埃及勾股旋子 $(3, 4, 5)$**：$\langle\mathcal{C}\rangle_0 = \frac{14}{5} = \mathbf{2.8} > 2$，平方值 $\langle\mathcal{C}\rangle_0^2 = \frac{196}{25} = \mathbf{7.84} = 8 - \frac{4}{25} > 4$，仅凭最简整数比 $(3,4,5)$ 即大幅击穿经典纤维上限 $2$（平方界 $4$，[`classical_chsh_abs_le_two`](lean:D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_abs_le_two)）；
   - **高阶佩尔旋子加密**：攀升至第二阶 $(20, 21, 29)$ 得 $\langle\mathcal{C}\rangle_0 = \frac{82}{29} \approx 2.827586$、$\langle\mathcal{C}\rangle_0^2 = \frac{6724}{841} = \mathbf{8 - \frac{4}{841}}$；攀升至第三阶 $(119, 120, 169)$ 得 $\langle\mathcal{C}\rangle_0 = \frac{478}{169}$、$\langle\mathcal{C}\rangle_0^2 = \frac{228{,}484}{28{,}561} = \mathbf{8 - \frac{4}{28{,}561}}$；
   - **有理单调收敛至八维顶棚 $\mathbf{8}$**：随着 $c_k \to \infty$，有理亏格 $\Delta_{\mathrm{CHSH}}(c_k) := \frac{4}{c_k^2} \searrow 0$，$\langle\mathcal{C}\rangle_0^2$ 从下方单调有理收敛于整数上确界 **$\mathbf{8}$**——与二次扩域零公理锚点 [`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell) 的 $(2\sqrt{2})^2 = 8$、实希尔伯特紧极大值 [`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest) 以及三元比较特征秩八封顶 [`forall_bijective_iff_le_eight`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelMaximality.forall_bijective_iff_le_eight)（$\dim\mathcal{H}_{\mathrm{Oct}} = \mathbf{8}$）同源合流！

下表展示前四阶佩尔近等腰勾股旋子阶梯向整数顶棚 $\mathbf{8}$ 的精确有理逼近轨迹：

| 佩尔旋子阶 $k$ | 近等腰勾股数组 $(a_k, b_k, c_k)$ | 纯量子关联 $\langle\mathcal{C}\rangle_0 = \frac{2(a_k+b_k)}{c_k}$ | 平方期望 $\langle\mathcal{C}\rangle_0^2 = 8 - \frac{4}{c_k^2}$ | 齐雷尔松有理亏格 $\Delta_{\mathrm{CHSH}}$ | 本组读数达到经典界的捏合率 $\eta_c$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $k = 1$ | $(3, 4, 5)$ | $\frac{14}{5} = 2.800000$ | $\frac{196}{25} = 7.840000$ | $\frac{4}{25} = 0.16$ | $\mathbf{\frac{4}{7}} \approx 0.571429$ |
| $k = 2$ | $(20, 21, 29)$ | $\frac{82}{29} \approx 2.827586$ | $\frac{6724}{841} \approx 7.995244$ | $\frac{4}{841} \approx 4.76\times 10^{-3}$ | $\frac{24}{41} \approx 0.585366$ |
| $k = 3$ | $(119, 120, 169)$ | $\frac{478}{169} \approx 2.828402$ | $\frac{228{,}484}{28{,}561} \approx 7.999860$ | $\frac{4}{28{,}561} \approx 1.40\times 10^{-4}$ | $\frac{140}{239} \approx 0.585774$ |
| $k = 4$ | $(696, 697, 985)$ | $\frac{2786}{985} \approx 2.828426$ | $\frac{7{,}761{,}796}{970{,}225} \approx 7.999996$ | $\frac{4}{970{,}225} \approx 4.12\times 10^{-6}$ | $\frac{816}{1393} \approx 0.585786$ |
| $k \to \infty$ | $c_{k+1} = 6c_k - c_{k-1}$ | $\nearrow\; 2\sqrt{2}$（代数元 `QSqrt2.bell`） | **$\nearrow\; \mathbf{8} \equiv \dim\mathcal{H}_{\mathrm{Oct}}$** | $\searrow\; 0$ | $\nearrow\; 2 - \sqrt{2}$ |

::: {.theorem #thm-ch39-rational-chsh-cutoff title="给定斜边上限时平面有理 CHSH 的最大平方值" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/RationalCHSHCutoff.sharp_rational_chsh_cutoff"}
给定整数斜边上限 $C\ge5$，允许本节这族测量中所有满足 $c\le C$ 的正本原勾股三元组。令 $(m_1,n_1)=(2,1)$，按 $(m_{k+1},n_{k+1})=(2m_k+n_k,m_k)$ 递推。取 $c_k=m_k^2+n_k^2$ 为不超过 $C$ 的最后一档，则纯态最大平方读数为 $8-4/c_k^2$，在该档旋子上取等。比如 $C=13$ 时，最优斜边仍是 5，平方亏格为 $4/25$。
:::

用 Euclid 参数写出归一化边差 $D(m,n)=(m^2-2mn-n^2)/(m^2+n^2)$。它随比值 $n/m$ 严格递减，反射参数 $(m+n,m-n)$ 让 $D$ 变号。在 Pell 档，这两条边界射线张成行列式为 $\pm1$ 的整数基底。任何严格减小 $|D|$ 的整数参数，在该基底下有两个正整数系数。两系数各取 1 时，得到下一档 $(2m+n,m)$，也得到严格改善所需的最小斜边。把这一结论代入 $8-\langle\mathcal C\rangle_0^2=4D^2$ 即可逐档求出最大值。 [逐上限的精确复算](https://github.com/the-omega-institute/trureturing-experiments/pull/2197)

3. **固定 $(3,4,5)$ 测量的 CHSH 交叉点 $\eta_c = \frac{4}{7}$**：当观察者注意力捏合率 $\eta$ 从 $0$ 增大至 $1$ 时，跨卦限相干元 $\frac{1-\eta}{2}$ 被线性压低（[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)）。令 $\langle\mathcal{C}\rangle_{\eta_c} = \frac{a+b}{c}(2 - \eta_c) = 2$，即得精确有理**该组测量的交叉点**：

   $$
   \eta_c(a, b, c) \;=\; 2 - \frac{2c}{a + b} \;\in\; \mathbb{Q} \cap (0, 1), \qquad \eta_c(3, 4, 5) \;=\; 2 - \frac{10}{7} \;=\; \mathbf{\frac{4}{7}}.
   $$

   对固定的 $(3,4,5)$ 测量，读数从 $14/5$ 降至 $7/5$，在 $\eta=4/7$ 处等于 $2$。同一态改用表中的 $(20,21,29)$ 测量，在该点仍给出 $410/203>2$。

   要检验态本身，保留 Alice 的 $A_0=Z_1,A_1=X_1$，让 Bob 可以独立选择两个有理自伴对合。记 $d=1-\eta$。对 $d>0$，取有理数 $0<t<d$，令 $u=(1-t^2)/(1+t^2)$、$v=2t/(1+t^2)$，取 $B_0=uZ_2+vX_2$、$B_1=uZ_2-vX_2$。由 $u^2+v^2=1$，两次测量的结果均为 $\pm1$。将 $\langle Z_1Z_2\rangle=1$ 与 $\langle X_1X_2\rangle=d$ 代入 CHSH 算符，得到
   $$
   \langle\mathcal C\rangle-2=2(u+dv)-2=\frac{4t(d-t)}{1+t^2}>0 .
   $$
   例如 $\eta=3/4$、$t=1/8$ 时，$(u,v)=(63,16)/65$，读数为 $134/65$。在 $\eta=1$，态是 $\lvert000\rangle$ 与 $\lvert110\rangle$ 的等权经典混合，对这两个寄存器的局部测量均满足 CHSH 界。局部算符对易可以独立推出兰道平方恒等式的退化；改变 $\eta$ 的计算作用在态上。[局部对易情形](lean:D5/S3/QuantumBounds/LandauCommutingCollapse.chsh_square_eq_four_of_local_pair_commutes)

---

## 39.12.3 计算工程范式（Octarcon-64）、三项可证伪物理预言与认识论边界 {#sec-ch39-42-3}

我们将 `RFOG` 五公理体系、中央凹旋子联络与有理贝尔—齐雷尔松纠缠律正式凝练为统一模型定义，并在具体整数基准上完成全链路算术核验：

::: {.definition #def-ch39-rfog-five-axiom-and-foveal-spinor-model title="有理折叠弧元几何动力学（RFOG）五公理、中央凹旋子联络与有理贝尔阶梯模型（MODEL）"}
在无边界射影三元载体 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 及其折叠分辨率空间 $\mathbb{F}_{64}$ 上，定义**有理折叠弧元几何动力学（`RFOG`）**（标为 **`MODEL`**）为满足公理 I–V 的离散旋量—密度几何动力学系统：其观察者重定心联络与单胞 `64 = 56 + 8` 勾股贝尔关联同步由以下一对零无理数主律统摄：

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

2. **$w = 0$ 视界喉道免除零中央凹输运与托马斯进动账本**：取焦点旋量 $a_{\mathrm{foc}} = (1, 2, 0, 0)$（$\lVert a_{\mathrm{foc}}\rVert^2 = 5$）、事件点 $p_{\mathrm{ev}} = (1, 0, 3, 0)$（$\lVert p_{\mathrm{ev}}\rVert^2 = 10$）与赤道喉道点 $t_\infty = (0, 1, 2, -1)$（$w = 0$，$\lVert t_\infty\rVert^2 = 6$）：

| 重定心运算 $\cdot \ominus_{\mathcal{Q}} a_{\mathrm{foc}}$ | 输出齐次整四元数 $\overline{a}_{\mathrm{foc}}\cdot(\cdot)$ | 模方乘积核验 | 物理与几何意义 |
| :--- | :---: | :---: | :--- |
| $a_{\mathrm{foc}} \ominus_{\mathcal{Q}} a_{\mathrm{foc}}$ | $\mathbf{(5, 0, 0, 0)} \equiv [1:0:0:0]$ | $25 = 5 \times 5$ | 焦点一步精确自归中至中央凹原点 |
| $p_{\mathrm{ev}} \ominus_{\mathcal{Q}} a_{\mathrm{foc}}$ | $\mathbf{(1, -2, 3, -6)}$ | $50 = 5 \times 10$ | 平面输入 $(x_a=2,y_p=3)$ 激发出非阿贝尔托马斯项 **$z = -6 \neq 0$** |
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

更重要的是，将 `RFOG` 从数学结构推向**计算工程与精密实验观测**，它不仅给出了一套无浮点爆炸风险的 **`Octarcon-64` 齐次整数计算范式**，还导出了三项与传统实连续统理论在有限分辨率处正面分岔的**可证伪物理预言**（`MODEL`）：

| 工程／观测检验维度 | 标准平直连续统范式（$\mathbb{R}^{3,1}$ / 浮点极限） | `RFOG`（`Octarcon-64` / $\mathbb{F}_{64}$）范式与可证伪预言 | 判别量与实验／算法检验窗口 |
| :--- | :--- | :--- | :--- |
| **1. 计算工程范式（`Octarcon-64`）** | 浮点欧氏坐标 $[x,y,z]$、矩阵求逆与球极除零奇点，长程积分累积舍入漂移与梯度爆炸 | 本原齐次整四元数 $[w:x:y:z]$ 配免除零共轭输运 $\overline{a}\cdot p$ 与 $\mathbb{F}_{64}$ 雅可比有界度规 | $N$ 体天体力学、三维视觉 SLAM 相机位姿图与无梯度爆炸几何神经网络 |
| **2. 物理预言 I：离散齐雷尔松有理亏格** | 任意物理系统假定可无限逼近实连续统上限 $\langle\mathcal{C}\rangle^2 = 8$（零本底截断亏格） | 在本节的正本原勾股测量族中，给定整数斜边上限 $C\ge5$，最小平方亏格为 $4/c_k^2$，其中 $c_k$ 是不超过 $C$ 的最后一档佩尔斜边。 | 若物理模型能独立定标实际斜边上限，才得到可和贝尔实验比较的数值亏格。 |
| **3. 物理预言 II：克莱因喉道手性回声翻转** | 经典史瓦西视界单向吞噬（无回声），或可定向反射壁保持圆偏振手性不变 | 视界硬防火墙 $\mathcal{P}_{\min} = \frac{1}{8}$ 触发 `64 → 64` 不可定向穿喉回流（$\det\mathbf{U}_{\mathrm{Klein}} < 0$），奇次穿喉反转圆偏振旋向 | 致密天体并合引力波迟发回声（Echoes）中的左右旋手性交替翻号 |
| **4. 物理预言 III：超视界折叠低 $\ell$ 阻尼** | 无界平坦暴胀功率谱向超视界长波 $k \to 0$ 外推，低多极矩需额外引入宇宙方差或特设截断 | $\mathbb{F}_{64}$ 外区 $r > 1$ 受雅可比折叠因子 $(1 + r^2)^{-2}$ 内禀压低（$r \ge 15$ 归并入单一 $\frac{1}{8}$ 喉道格） | 宇宙微波背景辐射（CMB）最大角尺度四极矩 $\ell = 2$ 与八极矩异常压低 |
| **5. 未决数学物理边界（`OPEN`）** | 微扰引力紫外重整与强场奇点悬置 | 类空多原胞张量涌现、$c_{\max}$ 与 $M_\Omega$ 物理能标零拟合定标及连续统极限 | 对接 [@prob-ch34-sm-generations-and-couplings]、[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon] |

本节末尾按全书四层认识论契约对 `RFOG` 全部结论作严格封账：

::: {.remark #rem-ch39-rfog-epistemic-and-falsifiability-boundary title="四层认识论与可证伪性审计：二十八项冻结定理、百年旋量—贝尔文献、工程预言与开放前沿（文献结果 / MODEL / OPEN）"}
1. **第一层——蓝色零公理与绿色通用 Lean 4 内核锚点（`12` 项蓝色 `LEAN ✓ · 无公理` $+$ `16` 项绿色 `LEAN ✓`）**：在本版锁文件解析出的提交下，[@thm-ch39-rfog-omega-axiom-free-anchors] 的十二条零公理声明（`axioms = []`）无近似锁定正交三射线余量 $\frac{1}{4}$、二次扩域 $(2\sqrt{2})^2 = 8$、`Jet2` 腰点射流 $\langle\frac{1}{2},-\frac{1}{2},\frac{1}{4}\rangle$ 与 $\varepsilon^3 \equiv 0$、赫维茨十二核模方 $4$、五阶素旋子模方 $5$ 与 $\kappa = \frac{1}{5}$、单纯路径伸缩与闭环归零、基点锥同伦分解、离散比安基 $d_2 \circ d_1 \equiv 0$ 及 FRACTRAN 步进等价与停机稳定；[@thm-ch39-rfog-spinor-holonomy-bell-pell-anchors] 的十六条通用冻结声明锁定单位四元数比较同构与秩五下界及秩八极大性、流群与凯莱伴随保积同态、最短门三角和乐、$\mathrm{SL}(2,\mathbb{C})$ 嘉当分解与天球莫比乌斯等变、经典 CHSH 界 $\le 2$、兰道平方律与局域对易坍缩、双比特齐雷尔松紧最大值 $2\sqrt{2}$、佩尔互素与切比雪夫—佩尔恒等式及一般有限记录未读态正交投影勾股守恒；

2. **第二层——外部经典文献与有限精确算术边界（`文献结果` + `手工推导` / `NUM`）**：循环域乘法上边缘希尔伯特定理 90 源出 D. Hilbert（*Jahresber. Deutsch. Math.-Verein.* **4**, 175–546, 1897, Satz 90）；旋量与扭量几何及非共线洛伦兹助推自旋进动见 É. Cartan（1913）、P. A. M. Dirac（1928）、R. Penrose（1967）、L. H. Thomas（*Nature* **117**, 514, 1926）与 E. P. Wigner（*Ann. of Math.* **40**, 149–204, 1939）；局域隐变量不等式、量子齐雷尔松界与对合算符平方代数见 J. S. Bell（*Physics* **1**, 195–200, 1964）、J. F. Clauser, M. A. Horne, A. Shimony & R. A. Holt（*Phys. Rev. Lett.* **23**, 880–884, 1969）、B. S. Cirel'son［Tsirelson］（*Lett. Math. Phys.* **4**, 93–100, 1980）与 L. J. Landau（*Phys. Lett. A* **120**, 54–56, 1987），二进制浮点与锥形精度替代格式见 `IEEE Std 754` 及 J. L. Gustafson & I. T. Yonemoto（2017），以上归入 **`文献结果`**；而四元数希尔伯特 90 折叠度规闭式、倒数反演等距、中央凹共轭联络、单胞 $\mathbb{Q}^8$ 上勾股 CHSH 迹公式与 [@ex-ch39-rfog-foveal-transport-and-pell-chsh-audit] 全部有理账本属 **`手工推导` / `NUM`**；

3. **第三层——`RFOG` 模型架构与可证伪经验预言（`MODEL`）**：`RFOG` 五公理（[@def-ch39-rfog-five-axiom-and-foveal-spinor-model]）、`Octarcon-64` 齐次整数计算工程范式以及上表所列离散齐雷尔松亏格的物理预测（其数值需要独立定标上限 $C$）、克莱因视界手性回声翻转与超视界 $(1+r^2)^{-2}$ 四极矩阻尼三项物理预言均属本书可检验 **`MODEL`** 命题（尚未由现行实验定标或证实）；

4. **第四层——四大红色未闭合开放问题（`OPEN`）**：
   - 不预设单胞内部三刀张量积分解、直接从类空分离多枚原胞比较动力学涌现非定域贝尔违背（承接[§30.12.4](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#sec-ch30-12-4)）；
   - 从离散旋子容量零拟合标定斜边上限 $c_{\max}$、视界素数容量 $M_\Omega$、普适常数 $\hbar, G_N, \Lambda$ 及三代耦合常数（[@prob-ch34-sm-generations-and-couplings]、[@prob-ch34-past-hypothesis-and-cosmological-constant]）；
   - 大尺度连续统洛伦兹协变自旋-$2$ 与 $3+1$ 维爱因斯坦场方程极限（[@prob-ch34-gravity-dynamics-and-coupling]）；
   - 跨喉道辐射反作用下的动态视界幺正性（[@prob-appendix-d-time-horizon]）严格保持红色 **`OPEN`**。
:::

固定测量下的 CHSH 读数和固定基捏合后的线性熵，都可以从同一枚有限矩阵算出。[§39.13 $8 \times 8$ 有理世界算符 $\mathbf{\Omega}$、纠缠—曲率互补圆与量子引力模型](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)给出贝尔种子的互补圆，再用可复算的例子检验这些读数与几何的关系。

::: {.viz src="rfog-foveal-connection-bell-tsirelson-sandbox" height="620"}
完整实验室（`OMEGA//RFOG-CORE`）：在三栏暗色实验室骨架上串联五张递进实验卡（`five-zero-irrational-axioms-atlas`、`reciprocal-inversion-and-throat-isometry`、`division-free-foveal-spinor-connection`、`rational-pell-bell-tsirelson-staircase`、`octarcon64-predictions-and-falsifiability`），联动三层图层开关（`射影载体 T₃（玻璃球与腰）`、`八分体 E₁/₈ 与 64 胞`、`κ 读数与弦`）、四阶佩尔旋子选择器 `(3,4,5) … (696,697,985)` 与注意捏合档位 $\eta \in \{0, 1/3, 4/7, 1\}$；双透镜切换在「`有理代数与 Lean 内核透镜（LEAN ✓ / NUM）`」与「`RFOG 公理与可证伪预言透镜（MODEL）`」间原地对照；青色绘制内积、留在腰环内的点与相干，紫色绘制旋子、喉道与越过腰的一侧，品红绘制离开的误差与离散齐雷尔松赤字 $4/c^2$，琥珀色专用于当前激活量、激活卡与舞台手柄 `#stageHandle`，红色严格限于依据栏与抽屉中的未决 `OPEN` 边界（[@prob-ch34-sm-generations-and-couplings]、[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）。
:::
