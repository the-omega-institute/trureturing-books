# 39.13 $8 \times 8$ 有理世界算符 $\mathbf{\Omega}$、纠缠—曲率互补圆与量子引力模型 {#sec-ch39-world-operator-complementarity-and-quantum-gravity-closure}

> *“统一量子力学与广义相对论”*

给定八个振幅，把它们的布居放在矩阵对角线上，相干项放在非对角线上。固定读出基底并削弱相干，布居不变，纯度不会升高。这一步把[§39.10](ch39-s40-gr-qm-geometric-unification-and-purity-curvature-identity.md)的 `64 = 56 + 8` 槽位分解变成可以手算的密度矩阵。接下来的问题是，矩阵中保留下来的读数何时足以恢复几何，何时还须另给度规、物质耦合或观测规则。 这个三胞模型沿用[§30.11.3](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3)的共同门与逐因子复合条件。给定初态 $\boldsymbol\psi$、读出基底以及有理捏合强度 $\eta$，本节定义 $\mathbf{\Omega}(\boldsymbol\psi,\eta)$，再考察其读数与几何量的关系。将这些选择用于具体物理系统还需给出相应的测量或动力学条件。

[§39.13.1](#sec-ch39-43-1)构造有理世界算符 $\mathbf{\Omega}$，计算固定基捏合下的纯度，并给出贝尔种子的互补圆和部分转置反例。[§39.13.2](#sec-ch39-43-2)把紫外、时间、等效原理、物质耦合与视界五个问题化为可检验的有限模型。[§39.13.3](#sec-ch39-43-3)汇总读数与证据。物质耦合、连续统爱因斯坦方程和跨视界动力学仍是开放问题，并延续到[§39.14](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md)。 本节使用的模型条件见 [@rem-ch39-world-operator-model-inputs]。

---

## 39.13.1 有理世界算符、捏合纯度与互补圆 {#sec-ch39-43-1}

::: {.theorem #thm-ch39-world-op-omega-axiom-free-anchors title="零公理正交三射线四分之一余量与二次扩域贝尔平方恒八、自对偶腰环二阶射流与三阶幂零、单纯两阶幂零与无选择公理二上链正合、赫维茨十二晶核与引力子偏振维数及 FRACTRAN 确定性停机稳定定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在 `OmegaMath` 零公理巴格曼—格拉姆几何、二次扩域、二阶有理射流、单纯上链正合复形、赫维茨晶核、无质量引力子横向无迹偏振计数与有理自动机模块中，以下四组十项无公理命题（`axioms = []`）严格成立：

1. **正交半步三射线四分之一格拉姆余量与二次扩域贝尔元平方恒八**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)）：在 `IntRatio.Equivalent` 下，$\mathrm{Quad4.one} = (1,0,0,0)$、$p_{\mathrm{Half}} = (1,1,0,0)$ 与 $q_{\mathrm{Half}} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$；在 `QSqrt2.scalarRing.eqv` 下，典范贝尔元 `QSqrt2.bell` 满足 $\operatorname{square}(\mathrm{QSqrt2.bell}) \approx 8$；

2. **自对偶中点二阶有理保真射流与无穷小步元三阶幂零律**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `Jet2.Equivalent` 下，点 `IntRatio.one`（$x_0 = 1$）处的二阶保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且形式步元 `Jet2.var` 满足 $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx \mathrm{Jet2.zero}$（$\eta_{\mathrm{jet}}^3 \equiv 0$）；

3. **单纯两阶上边缘幂零与无选择公理二上链正合充要判据**（[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：在满足 `laws : G.Laws` 的交换加群 `G : AddCommGroup A` 上，任意一上链 $e : C^1(V, A)$ 恒满足 $d_2(G, d_1(G, e))(x, y, z, w) = G.\mathrm{zero}$；给定显式基点 `base : V` 时，任意二上链 $F : C^2(V, A)$ 满足 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$；

4. **赫维茨十二核加倍模方恒四、三四五维引力子偏振数与 FRACTRAN 单步确定性及停机幂等稳定**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`graviton_polarizations_three_four_five`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five)、[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：每一枚 `u : Hurwitz.Core` 满足 `u.doubled.normSq = 4`；时空维数 $D = 3, 4, 5$ 的引力子横向无迹偏振数依次为 $\operatorname{gravitonPolarizationCount}(3) = 0$、$\operatorname{gravitonPolarizationCount}(4) = 2$、$\operatorname{gravitonPolarizationCount}(5) = 5$；且对任意 `prog : Fractran.Program` 与自然数 `n, m₁, m₂, k, extra : Nat`，若 `Fractran.Step prog n m₁` 与 `Fractran.Step prog n m₂` 同时成立则必有 `m₁ = m₂`，且一旦 `Fractran.Halts prog (Fractran.run prog k n)` 成立即满足 `Fractran.run prog (k + extra) n = Fractran.run prog k n`。
:::

::: proof
第 1、2 款在 `IntRatio`、`QSqrt2` 与 `Jet2` 整数交叉相乘等价关系下经有限算术归约核验。第 3 款由阿贝尔群加减对消导出 $d_2(d_1 e) = 0$，并以显式锥收缩 $e(x, y) := F(\mathrm{base}, x, y)$ 在零选择公理下给出逆向原像。第 4 款逐枚计算十二枚 `Hurwitz.Core` 模方，代入 $D(D-3)/2$ 算出 $0, 2, 5$，并对分数表首枚命中唯一性与附加步数 `extra` 归纳证出确定性及停机稳定。完整证明由 Lean 内核检查。
:::

在 `RFOG` 有限模型中，$8 \times 8$ 有理世界算符 $\mathbf{\Omega}(\boldsymbol{\psi},\eta)$ 带来三项可以直接检验的关系。槽位分解与纯度公式来自矩阵运算，互补圆还用到指定的贝尔种子和测量设置。把这些读数赋予引力含义属于模型假设。

1. **对角布居与非对角相干。** 取非零整数振幅向量 $\boldsymbol{\psi}=(\psi_0,\dots,\psi_7)^\top\in\mathbb Z^8$，记 $N^2=\sum_i\psi_i^2>0$、$D_4=\sum_i\psi_i^4$。给定有理捏合率 $\eta\in[0,1]$，世界算符 $\mathbf{\Omega}\in\mathbb Q^{8\times8}$ 的各项如下。

   $$
   \Omega_{ii}(\boldsymbol{\psi}, \eta) \;:=\; \frac{\psi_i^2}{N^2}, \qquad \Omega_{ij}(\boldsymbol{\psi}, \eta) \;:=\; (1 - \eta)\frac{\psi_i \psi_j}{N^2}\;\;(i \neq j), \qquad \operatorname{Tr}\bigl(\mathbf{\Omega}(\boldsymbol{\psi}, \eta)\bigr) \;\equiv\; 1, \qquad \mathbf{64} \;=\; \mathbf{8}_{\mathrm{GR}} \oplus \mathbf{56}_{\mathrm{QM}}.
   $$

   矩阵的八个对角位置与五十六个非对角位置对应[§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)的 `Chair44` 槽位计数。设 $\rho=\boldsymbol{\psi}\boldsymbol{\psi}^{\mathsf T}/N^2$，则 $\mathbf{\Omega}=(1-\eta)\rho+\eta\operatorname{diag}\rho$ 是两种密度矩阵的凸组合。捏合基确定哪些矩阵元被压低。固定这组基与种子 $(1,1,0,\dots,0)$ 时，$|+\rangle=(|0\rangle+|1\rangle)/\sqrt2$ 的投影概率是 $1-\eta/2$，所以 $\eta=1/3,2/3$ 可分别给出 $5/6,2/3$（手工推导）。选择其一需要另外给定衰减机制或概率权重。三胞整体的封闭幺正演化保持纯度。在三胞内部丢弃一胞可给出两胞的约化去相干，此时需指定相互作用和保留的子系统。若用更大复合的纯化同时保留三胞输出，丢弃的环境是额外资源。

   $$
   \mathbf{\Omega}(\boldsymbol{\psi}, \eta) \;=\; \frac{1}{N^2}\begin{bmatrix}
   \psi_0^2 & (1-\eta)\psi_0\psi_1 & \cdots & (1-\eta)\psi_0\psi_7 \\
   (1-\eta)\psi_1\psi_0 & \psi_1^2 & \cdots & (1-\eta)\psi_1\psi_7 \\
   \vdots & \vdots & \ddots & \vdots \\
   (1-\eta)\psi_7\psi_0 & (1-\eta)\psi_7\psi_1 & \cdots & \psi_7^2
   \end{bmatrix}_{8 \times 8} \;=\; \underbrace{\mathbf{\Omega}_{\mathrm{diag}}(\boldsymbol{\psi})}_{\mathbf{8}_{\mathrm{GR}}\text{ 度规核}} \;+\; (1 - \eta)\underbrace{\mathbf{\Omega}_{\mathrm{off}}(\boldsymbol{\psi})}_{\mathbf{56}_{\mathrm{QM}}\text{ 干涉壳}}.
   $$

   两个矩阵扇区在希尔伯特—施密特内积下正交。模型将八个布居读成时钟与体积权重，将相干项读作干涉振幅。把布居换算成固有时或体积须有独立的校准。统一的 $1-\eta$ 也有可检验的后果。取八个振幅全为 $1$，改用[§38.33.4](ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md#sec-ch38-33-4)的七类相位模型。若前六类保留率都是 $1/2$，只让第七类取 $z$，则两次预测的矩阵之差是 $(z-z')X^{\otimes3}/8$，其中 $X$ 交换 $0,1$。因 $\operatorname{Tr}X=0$，迹掉任一位就看不见差别。保留三位并把三个 $X$ 测量的符号相乘，平均值恰为 $z$。单参数模型预报 $1/2$，七类模型允许 $[1/4,1]$（手工推导）。

| 世界算符正交扇区 | 矩阵槽位与 `Chair44` 计数 | 对 $\eta$ 的响应 | 有限模型的读法 |
| :--- | :---: | :---: | :--- |
| **对角布居 $\mathbf{8}_{\mathrm{GR}}$** | $8$ 个对角位置 | 与 $\eta$ 无关 | 模型赋予的时钟与体积权重 |
| **非对角相干 $\mathbf{56}_{\mathrm{QM}}$** | $56$ 个非对角位置 | 乘以 $(1-\eta)$ | 干涉及贝尔读数还取决于测量设置 |
| **世界算符 $\mathbf{\Omega}$** | $64$ 格有理矩阵（$(4+4)^2=64$） | $\mathcal{P}_{\mathrm{QM}}(\eta)+\mathcal{S}_{\mathrm{GR}}(\eta)\equiv 1$ | 布居与相干的共同矩阵表示 |

2. **有理纯度与线性熵。** 利用 $\sum_{i\neq j}\psi_i^2\psi_j^2=N^4-D_4$，可直接计算 $\mathbf{\Omega}$ 的纯度。

   $$
   \mathcal{P}_{\mathrm{QM}}(\eta) \;:=\; \operatorname{Tr}\!\bigl(\mathbf{\Omega}(\boldsymbol{\psi}, \eta)^2\bigr) \;=\; \sum_{i=0}^7 \frac{\psi_i^4}{N^4} + (1 - \eta)^2 \sum_{i \neq j}\frac{\psi_i^2 \psi_j^2}{N^4} \;=\; \frac{D_4}{N^4} + (1 - \eta)^2\,\frac{N^4 - D_4}{N^4}.
   $$

   线性熵 $\mathcal S_{\mathrm{GR}}=1-\mathcal P_{\mathrm{QM}}$ 等于捏合前后非对角元模平方和的差。下式将同一个量分别记作 $\mathcal G_\Omega$ 与 $\mathcal T_\Omega$。

   $$
   \mathcal{P}_{\mathrm{QM}}(\eta) + \mathcal{S}_{\mathrm{GR}}(\eta) \;\equiv\; 1 \quad\Longleftrightarrow\quad \mathcal{G}_\Omega(\boldsymbol{\psi}, \eta) \;:=\; 1 - \operatorname{Tr}\!\bigl(\mathbf{\Omega}(\boldsymbol{\psi}, \eta)^2\bigr) \;=\; \eta(2 - \eta)\frac{N^4 - D_4}{N^4} \;=:\; \mathcal{T}_\Omega(\boldsymbol{\psi}, \eta).
   $$

   连续统的爱因斯坦方程 $G_{\mu\nu}=8\pi G\,T_{\mu\nu}$ 涉及度规的曲率和应力张量。下表列出模型用来比照这些对象的有限几何构造。要建立场方程的联系，还需给出离散曲率、物质响应及其缩放极限。

| 连续统引力要素 | 连续统关系 | 有理模型的对照 | 零公理内核锚点 |
| :--- | :---: | :---: | :--- |
| **立体角耦合因子** | $8\pi G = (2 \times 4\pi)G$ | 半步三射线格拉姆行列式 $\frac{1}{4}$ 与八分球份额 $\frac{1}{8}$ | [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)（只给出 $\frac{1}{4}$；份额 $\frac{1}{8}$ 为 `手工推导`） |
| **缩并比安基守恒** | $\nabla^\mu G_{\mu\nu} = 0$ | 单纯两阶幂零 $d_2 \circ d_1 \equiv 0$ 与 $\eta_{\mathrm{jet}}^3 \equiv 0$ | [`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube) |
| **零方向聚焦** | 在爱因斯坦方程与零能量条件下，$R_{\mu\nu}k^\mu k^\nu\ge0$ | 直角三射线的格拉姆余量算例 | [§39.13.1 的正交三射线余量](#thm-ch39-world-op-omega-axiom-free-anchors) |

3. **贝尔种子的互补圆。** 取[§39.12.2](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-2)的整数振幅 $\boldsymbol{\psi}_{\mathrm{Bell}}=|000\rangle+|110\rangle$。此时 $N^2=D_4=2$，故线性熵 $S_{\mathrm{Bell}}(\eta)=\eta(2-\eta)/2$。对指定的勾股数组测量 $(a,b,c)$，由 $\langle\mathcal C\rangle_\eta=(a+b)(2-\eta)/c$ 得到归一化读数 $\mathcal E_{\mathrm{QM}}(\eta)=c\langle\mathcal C\rangle_\eta/(a+b)-1=1-\eta$。

   $$
   S_{\mathrm{Bell}}(\eta) \;=\; \frac{\eta(2 - \eta)}{2}, \qquad \mathcal{E}_{\mathrm{QM}}(\eta)^2 + 2\,S_{\mathrm{Bell}}(\eta) \;=\; (1 - 2\eta + \eta^2) + (2\eta - \eta^2) \;\equiv\; 1,
   $$

   取测量设置 $(3,4,5)$，CHSH 读数达到局域界时的捏合率为 $4/7$。

   $$
   \langle\mathcal{C}\rangle_\eta \;=\; \frac{7}{5}(2 - \eta), \qquad \eta_c \;=\; \frac{4}{7} \;\Longrightarrow\; \langle\mathcal{C}\rangle_{4/7} \;=\; 2,\;\; S_{\mathrm{Bell}}\!\left(\frac{4}{7}\right) \;=\; \frac{20}{49},
   $$

   两个读数便满足下面的互补圆恒等式。

   $$
   \underbrace{\left(\frac{c}{a + b}\,\langle\mathcal{C}\rangle_\eta - 1\right)^2}_{\mathcal{E}_{\mathrm{QM}}(\eta)^2 \;=\; (1 - \eta)^2} \;+\; \underbrace{2\,S_{\mathrm{Bell}}(\eta)}_{\mathcal{K}_{\mathrm{GR}}(\eta) \;=\; \eta(2 - \eta)} \;\equiv\; \mathbf{1}!
   $$

   对任意有限维密度矩阵 $\rho$，固定基捏合 $D_\eta(\rho)=(1-\eta)\rho+\eta\operatorname{diag}\rho$ 的纯度是 $\sum_i\rho_{ii}^2+(1-\eta)^2\sum_{i\ne j}|\rho_{ij}|^2$，这是捏合正交分解的勾股式（[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)，`LEAN ✓`）用于 $D_\eta(\rho)$ 的结果（代入为手工推导）。纯态的线性熵因此满足 $S(\eta)=\eta(2-\eta)S(1)$。当 $S(1)>0$ 时，可写成 $(1-\eta)^2+S(\eta)/S(1)=1$，贝尔种子取 $S(1)=1/2$。这条圆律能成立，是因为捏合是正交投影。把捏合换成任一保厄米的线性映射 $\mathcal L$，记 $\mathcal L_\eta=(1-\eta)\,\mathrm{id}+\eta\mathcal L$、$S_{\mathrm{lin}}(\rho)=1-\operatorname{Tr}\rho^2$。等式 $S_{\mathrm{lin}}(\mathcal L_\eta(\rho))-S_{\mathrm{lin}}(\rho)=\eta(2-\eta)\,(S_{\mathrm{lin}}(\mathcal L(\rho))-S_{\mathrm{lin}}(\rho))$ 在某一个 $\eta\ne0,1$ 处对全部秩不超过 $2$ 的态成立，当且仅当 $A=2\mathcal L-\mathrm{id}$ 在厄米矩阵上保持希尔伯特—施密特范数，这时它对一切厄米矩阵与一切实数 $\eta$ 成立（[`circle_law_iff_reflection_isometry`](lean:D5/S3/QuantumChannels/CircleLawIsometry.circle_law_iff_reflection_isometry)，`LEAN ✓`：左边减右边等于 $\tfrac12\eta(1-\eta)(\lVert A(\rho)\rVert^2-\lVert\rho\rVert^2)$，再对纯态 $p,q$ 与 $(p+q)/2$ 极化）。正交投影和 $\rho\mapsto\tfrac12(\rho+U\rho U^*)$（$U$ 幺正）都满足这一条件：前者的 $A$ 是反射，后者的 $A(\rho)=U\rho U^*$（`手工推导`）。这一判据的证明与量子比特信道的完整清单见[附录 G.9](appendix-g.md#sec-appendix-g-circle-law)。贝尔族恰是一条一般不等式的等号情形。任意两量子比特态与任意一组 CHSH 自旋测量方向都满足 $\langle\mathcal{C}\rangle^2\le8\operatorname{Tr}\rho^2$（E. Santos, [arXiv:quant-ph/0301171v5](https://arxiv.org/abs/quant-ph/0301171v5), 2004，定理 1、式 (11)，`文献结果`；期刊版 *Phys. Rev. A* **69**, 022305（[DOI](https://doi.org/10.1103/PhysRevA.69.022305)）的定理 1 给出的是另一条充分条件，其阈值有误，更正见 *Phys. Rev. A* **70**, 059901(E)，[DOI](https://doi.org/10.1103/PhysRevA.70.059901)）。某组测量方向取到等号，当且仅当局域幺正变换能把该态化为两量子比特的捏合贝尔态 $D_\eta(\lvert\Phi^+\rangle\langle\Phi^+\rvert)$，其中 $\eta\in[0,1]$ 由该态唯一确定（`手工推导`）。决定性的一步是缺额公式。取局域基使关联矩阵 $T_{ij}=\operatorname{Tr}\rho(\sigma_i\otimes\sigma_j)$ 对角，且第三个对角元的绝对值最小，则 $8\operatorname{Tr}\rho^2-\langle\mathcal{C}\rangle_{\max}^2=2(|\mathbf r|^2+|\mathbf s|^2)+16\,(p_{\Psi^-}p_{\Psi^+}+p_{\Phi^-}p_{\Phi^+})$，其中 $\mathbf r,\mathbf s$ 是两侧的布洛赫向量，$p_\beta=\langle\beta\rvert\rho\lvert\beta\rangle$ 是态在该基下四个贝尔态上的权重。各项非负，取等的情形由此读出，完整证明也在[附录 G.9](appendix-g.md#sec-appendix-g-circle-law)。捏合贝尔族在最优设置下恰有 $\langle\mathcal{C}\rangle_{\max}^2=8\,(1-S_{\mathrm{Bell}}(\eta))$（`手工推导`）。模型把这一线性熵读成曲率预算。在测量 $(3,4,5)$ 的交叉点 $\eta_c=4/7$，圆恒等式 $(1-\eta)^2+S(\eta)/S(1)=1$ 的两项分别为 $9/49$ 与 $40/49$。

   上面的圆恒等式 $(1-\eta)^2+S(\eta)/S(1)=1$ 也可用纠缠负度写出。取一个双体切分，在切分两侧的乘积基 $e_i\otimes f_j$ 下捏合纯态种子 $\psi=\sum c_{ij}\,e_i\otimes f_j$。令 $\mathcal N(\eta)$ 为部分转置（只转置切分一侧的指标）后全部负本征值的绝对值之和，则 $\mathcal N(\eta)\le(1-\eta)\mathcal N(0)$。当 $\mathcal N(0)>0$ 且 $0<\eta<1$ 时，$(\mathcal N(\eta)/\mathcal N(0))^2+S(\eta)/S(1)=1$ 成立，当且仅当振幅矩阵 $(c_{ij})$ 的任意两行或者成比例，或者支撑不相交（手工推导）。贝尔种子在第一比特与其余两比特的切分上满足这一条件。

   证明用到 $\mathcal N=\max\{-\operatorname{tr}(PX):0\preceq P\preceq I\}$，其中 $X$ 是部分转置后的矩阵。乘积基下的对角部分 $D$ 在部分转置后不变且半正定，故得不等式。等号成立当且仅当 $\psi\psi^*$ 部分转置的负本征投影 $P_-$ 满足 $P_-D=0$，即 $c_{ij}\ne0$ 时 $P_-(e_i\otimes f_j)=0$。写施密特分解 $c_{ij}=\sum_as_au_a(i)w_a(j)$，$s_a>0$。负本征空间由 $\bar u_b\otimes w_a-\bar u_a\otimes w_b$（$a<b$）张成，所以条件是向量 $x^i=(u_a(i))_a$ 与 $y^j=(\overline{w_a(j)})_a$ 线性相关。两行若在同一列 $j$ 都不为零，$x^i$ 与 $x^{i'}$ 便都是 $y^j$ 的倍数，两行成比例。反过来，所述条件把非零行列分成互不相交的秩一块，块内没有零元；每块恰给出一个施密特项，块内的 $x^i$ 与 $y^j$ 都沿同一坐标轴。

现在换一种制备，只翻转八个等模振幅中最后两个的符号。每个槽位的占用概率都保持 $1/8$。把第一比特看成一个子系统，后两比特看成另一个，这次翻转却能改变两个子系统之间的纠缠。检验时对矩阵做**第一比特的部分转置**：交换行、列索引中的第一比特，保留各自的后两比特。

::: {.proposition #prop-ch39-world-operator-cut-readout title="半捏合时，对角读数和纯度不能确定部分转置的正性" lean="D5/S3/Quantum/Entanglement/Witness/FlatSignPinchingReadoutRefutation.result"}
对符号制备 $s\in\{-1,1\}^8$ 取 $\eta=1/2$，于是 $\Omega_s=(I+ss^{\mathsf T})/16$。存在两种制备，它们的全部对角元和 $\operatorname{Tr}(\Omega_s^2)$ 分别相同，但第一比特部分转置的二次型在一种制备上对所有有理向量非负，在另一种制备上取到负值。
:::

::: proof
取 $s_+=(1,1,1,1,1,1,1,1)$，再取 $s_-=(1,1,1,1,1,1,-1,-1)$。两者纯度都是 $11/32$，曲率预算都是 $21/32$。全正种子的矩阵由一个乘积纯态和 $I/8$ 等权混合而成，因而可分。对 $s_-$，向量 $w=(1,1,-1,-1,-1,-1,-1,-1)$ 给出 $w^{\mathsf T}\Omega_{s_-}^{T_1}w=-3/2$。这一负值见证了第一比特与后两比特之间的纠缠。

完整证明由 Lean 内核检查。
:::

同一对制备还能用一次控制区分。将上一节的有理门 $(3Z_2+4X_2)/5$ 作用于第二比特，再按计算基测量它。对 $s_+$ 读到零的概率为 $37/50$，对 $s_-$ 为 $1/2$。初始曲率预算相同，门后的概率相差 $6/25$。若把这些占用概率解释为时钟读数，还需要独立标定它们与固有时的关系。这种差别在半捏合之外也成立。八个振幅等模且只取正负号时，设第一比特取 $0,1$ 的两行符号的内积为 $g$。沿第一比特与后两比特的切分，$|g|=4$ 时对所有 $\eta$ 可分，$|g|=2$ 时恰在 $\eta\ge(12-2\sqrt3)/11$ 时可分，$g=0$ 时恰在 $\eta\ge4/5$ 时可分。这是把 G. Vidal 与 R. Tarrach 的公式（*Phys. Rev. A* **59**，141–155，1999，[arXiv:quant-ph/9806094v1](https://arxiv.org/abs/quant-ph/9806094v1)，式 (41)；文献结果，未在本书形式化）用于这些种子：阈值为 $R/(1+R)$，$R=\sqrt{16-g^2}$。一般纯态种子的振幅若在某个用到的行 $i$ 与用到的列 $j$ 的交点处为零，则对每个 $\eta<1$，它沿相应切分的部分转置都不是半正定的（[`missing_corner_not_ppt`](lean:D5/S3/Quantum/Entanglement/Dephasing/MissingCornerPartialTranspose.missing_corner_not_ppt)），因而保持纠缠。依据是一个二阶主子式：取 $c_{ij^{\prime}}\ne0$、$c_{i^{\prime}j}\ne0$，部分转置在 $(i,j)$、$(i^{\prime},j^{\prime})$ 上的二阶主子式等于 $-(1-\eta)^2|c_{i^{\prime}j}c_{ij^{\prime}}|^2<0$（手工推导）。若这样的交点都不为零，以 $s_1\ge s_2$ 记振幅矩阵最大的两个奇异值，以 $\delta$ 记非零的 $|c_{ij}|^2$ 的最小值，则把同一文献公式用于支撑矩形并利用 $|c_{ij}|^2\ge\delta$（手工推导），$\eta\ge s_1s_2/(\delta+s_1s_2)$ 时该态已可分。[精确矩阵复算](https://github.com/the-omega-institute/trureturing-experiments/blob/f99b85d123bb097e9669b88cf5c2433382cb528e/experiments/quantum-geometry/README.md#entanglement-at-a-fixed-3913-world-operator-budget)

在[§39.11 的逐拍模型](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-2)中，先对实密度矩阵 $\rho$ 做固定计算基捏合 $F_c(\rho)=c\rho+(1-c)\operatorname{diag}\rho$，再取 $T_c(\rho)=F_c(\rho)^2/\operatorname{Tr}(F_c(\rho)^2)$。这里 $c=1-\eta$ 是模型给定的保留率。取三个实二能级因子，局部乘积统计指所有实对称一胞矩阵的三重张量积期望。

::: {.theorem #thm-ch39-conditional-retained-square title="双副本的精确条件态制备" lean="D5/S3/Quantum/Measurement/ConditionalPreparation/NormalizedSquareTwoCopy.physical_two_copy_iff"}
给定同一个实二能级态的两份独立制备。一套固定的完全正迹不增操作能对每个这样的态以正概率接受，并在接受后返回 $T_c(\rho)$，当且仅当 $c=0$。
:::

::: proof
$c=0$ 时，测量两个计算基标签，只接受标签相同的结果，再返回该标签对应的态。若第一项对角概率为 $p$，接受概率为 $p^2+(1-p)^2$。

必要性可用七个输入验证。两个纯基态固定接受后的纯态输出。三个对角混合态 $p=1/3,1/2,2/3$ 迫使每个接受 Kraus 算符消去两个标签不同的输入基向量。此时，对角均为 $(1/2,1/2)$、实相干项分别为 $1/4$ 和 $-1/4$ 的两态给出相同的接受输出。目标态的相干项分别为 $2c/(4+c^2)$ 和 $-2c/(4+c^2)$。同时制备这两个目标要求 $c=0$。[七态精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/klein64-rebit-throat-tomography.py#L196)
:::

虚拟蒸馏利用副本测量求可观测量期望的比值。这里的判定针对接受操作实际返回的条件态。[Huggins 等的虚拟蒸馏](https://doi.org/10.1103/PhysRevX.11.041036)

::: {.theorem #thm-ch39-klein64-sharp-third-site-tomography title="相同实局部乘积统计的一拍读数锐界" lean="D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/RebitTomography.sharp_third_Z_tomography_diameter"}
在与 $I_8/8$ 具有相同局部乘积统计的实密度矩阵中，更新后第三胞的 $Z$ 期望绝对值至多为 $c^2/(2+c^2)$。两张矩阵给出的期望恰相差 $2c^2/(2+c^2)$，所以这是这组状态在该读数下的精确直径。
:::

::: proof
按第三胞的计算基拆分矩阵。其两个四维对角块只能各含一个实斜对称张量的系数。半正定性限制这两个系数。平方后，跨块项对两块的迹贡献相同。它增加归一化分母，并在迹差中相消。两张取等矩阵可写成 $(I_8+Y\otimes Y\otimes(I_2\pm Z)/2)/8$。两个 $Y$ 的张量积具有实系数。

完整证明由 Lean 内核检查。
:::

当 $c=0$ 时，计算基乘积投影已确定原矩阵的对角元，进而确定整张下一拍矩阵。只要 $c\ne0$，上面的实密度态就使下一拍分开，因而整张下一拍矩阵不能由初始局部读数决定。[逐拍更新的充要条件](lean:D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/RebitTomography.nextFrame_factors_iff_zero) 两胞时，$(I_4+(X\otimes X\pm Y\otimes Y)/2)/4$ 已给出同样的差值，这次测的是 $Z\otimes Z$。[两胞的冻结结果](lean:D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/RebitPairTomography.two_rebit_exact_separation)

实验舱用有理数复算两组见证。$c=1/2$ 时两组的指定读数均为 $-1/9$ 与 $1/9$。这给出了指定非线性更新中，初始局部乘积读数遗漏的信息怎样进入下一拍。 [实验舱复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba93a18309fafa4faef0aa307ca1453f9e7bd64d/experiments/quantum-geometry/replay/klein64-rebit-throat-tomography.py)

上面的锐界还可写成任意胞数的单点结论。设共有 $k+1$ 个实二能级因子，其中 $k\ge1$，记 $m=2^k$。把读出胞放在最先的矩阵指标。初始实密度矩阵与 $I_{2m}/(2m)$ 在所有实秩一局部投影的乘积上有相同期望。实对称局部测试由秩一投影线性张成，因此给出同一条件。

::: {.theorem #thm-ch39-real-throat-output-disk title="相同实局部乘积统计下的单点输出圆盘" lean="D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/RebitOutputDisk.reaches_iff_disk"}
对任意保留率 $c$，下一拍读出胞的两个实布洛赫分量 $(x,z)$ 的可达集合为
$$
x^2+z^2\le\left(\frac{c^2(m-2)}{4+c^2(m-2)}\right)^2.
$$
这里允许 $c$ 为任意实数。把保留步骤解释为退相干混合时，取 $0\le c\le1$。
:::

::: proof
按读出胞的计算基投影取两个条件块。局部投影规定块的对角值与配对零元，所以归一化块的纯度至多为 $1/2$。平方后，跨块项进入分母，在 $Z$ 的分子中相消。一个块用 Wootters 的秩二态，另一个块用均匀态，达到边界。将这张态与均匀态混合可取遍半径，读出胞的实正交共轭可取遍方向。

完整证明由 Lean 内核检查。
:::

$c=1/2$ 时，三、四、五胞的单点读数直径依次为 $2/9$、$6/11$、$14/15$。[Wootters，式 (21)–(24)](https://doi.org/10.1007/s10701-010-9488-1) · [复算两到五胞及有理旋转](https://github.com/the-omega-institute/trureturing-experiments/blob/fec9a9a4fbb0d30ca863ecfc04ae43f760b38d17/experiments/quantum-geometry/replay/klein64-rebit-throat-tomography.py)

对两个非空实因子，设维数为 $d,n$。若实半正定态 $B$ 对每个实秩一乘积投影的期望都与 $I_{dn}/(dn)$ 相同，则可取一个恰有 $\operatorname{rank}B$ 行的 Gram 因子 $G$，使 $G^{\mathsf T}G=dn B$。因子诱导的双线性映射 $(x,y)\mapsto G(x\otimes y)$ 保持两输入范数的乘积。反过来，任一这样的映射都给出同秩、迹为一的平坦态。[最小 Gram 因子](lean:D5/S3/Quantum/Foundation/FlatRealCompositionGram.exists_rank_gram_of_flat) · [归一化 Gram 等价](lean:D5/S3/Quantum/Foundation/FlatRealCompositionGram.normalized_gram_density_iff)

每个固定基方向给出一组正交单位列。对相应的投影求和，并允许交换两个因子，可得
$B\preceq I_{dn}/\max(d,n)$ 和 $\operatorname{Tr}(B^2)\le 1/\max(d,n)$。纯度达到上界当且仅当秩为 $\max(d,n)$。这样的态存在当且仅当存在输出维数为 $\max(d,n)$ 的保范双线性乘法。[纯度上界与秩等号](lean:D5/S3/Quantum/Foundation/RealProductBlockPurity.normalized_purity_bound_and_rank) · [乘法判据](lean:D5/S3/Quantum/Foundation/RealProductBlockPurity.purity_cap_attained_iff_norm_composition)

当 $d=n=3$ 时，正性限制三个反对称块各自的平方 Frobenius 范数，给出更尖锐的上界 $7/27$。点积和叉积给出的秩四态达到上界，归一化非零谱为 $(1/3,2/9,2/9,2/9)$。有理回放可以逐项核对其产物。[三能级锐上界](lean:D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/QutritSharpPurity.sharp_flat_purity) · [精确回放](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/klein64-rebit-throat-tomography.py#L358)

::: {.theorem #thm-ch39-five-by-five-eight-coordinate-compression title="八维保范乘法的五乘五压缩纯度" lean="D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/RealCompositionCompression.sharp_compression_purity"}
设实双线性映射 $F:\mathbb R^8\times\mathbb R^8\to\mathbb R^8$ 满足 $\|F(x,y)\|=\|x\|\,\|y\|$。将两个输入都限制在前五个坐标，所得系数矩阵记为 $G_5$，归一化 Gram 态为 $G_5^{\mathsf T}G_5/25$。对所有这样的 $F$，压缩态的最大纯度为 $89/625$。
:::

::: proof
将每个输入分成五维空间及其三维正交补。保范等式把五乘五压缩的原始平方迹写成三乘三正交补的原始平方迹加 $68$。三乘三情形的归一化上界为 $7/27$，对应原始上界 $21$。八元数乘法的同一组坐标压缩达到等号：这个五乘五压缩的原始 Gram 矩阵的正特征值为 $5,4,4,4,2,2,2,2$，平方和为 $89=21+68$（手工推导；谱与[附录 R](appendix-r.md#sec-appendix-r) 参考态的谱相同，见 [@thm-app-r-octonion-reference-maximizer]）。[八元数压缩的精确回放](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/klein64-rebit-throat-tomography.py#L715)
:::

::: {.theorem #thm-ch39-five-by-five-flat-product-purity title="五乘五实平坦乘积态的最大纯度" lean="D5/S3/Quantum/Information/GramGeometry/FiveByFiveFlatProductPurity.sharp_normalized_flat_five_by_five_purity"}
设 $B$ 是 $\mathbb R^5\otimes\mathbb R^5$ 上迹为 $1$ 的实半正定矩阵，对所有实向量 $x,y$ 满足

$$
\langle x\otimes y,B(x\otimes y)\rangle
=\frac{\|x\|^2\|y\|^2}{25}.
$$

这类态的最大纯度 $\operatorname{Tr}(B^2)$ 为 $89/625$，且可以达到。
:::

::: proof
取 $G$ 为 $25B$ 的半正定平方根。相应的双线性映射保持输入范数的乘积，未归一化的输出格拉姆算子 $GG^{\mathsf T}$ 的迹为 $25$。将特征值按降序排列并计入重数。前两项至多为 $5$ 和 $4$。当 $\lambda_1\ge4$ 时，第五项满足 $\lambda_5\le4-2\sqrt{\lambda_1-4}$。两个双线性零点定理分别将前六项和前七项的和限制在 $22$ 和 $23$ 以内。对这些谱约束作主序比较，原始谱的平方和至多为 $89$。除以 $25^2$ 得到归一化上界。 [谱松弛的精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/klein64-rebit-throat-tomography.py#L1561)
:::

::: {.theorem #thm-ch39-five-by-five-flat-maximizer-orbit title="五乘五纯度极值态的局部旋转轨道" lean="D5/S3/Quantum/Information/GramGeometry/FiveByFiveMaximizerOrbit.maximal_flat_purity_same_special_orthogonal_orbit"}
设 $B,C$ 都是上一定理中的实平坦乘积态，且 $\operatorname{Tr}(B^2)=\operatorname{Tr}(C^2)=89/625$。存在 $P,Q\in SO(5)$，使
$$
B=(P\otimes Q)^{\mathsf T}C(P\otimes Q).
$$
因此每个极值态都能由任意一个给定的极值态通过两个独立的局部旋转得到。
:::

近极值态也受到这条分类的约束。令 $G=25B$，取 $\epsilon=89-\operatorname{Tr}(G^2)$，并令 $T$ 为 $G$ 最小十七个特征值的和。当一列可行态的 $\epsilon$ 趋于零时，紧致性保证它们到极值轨道的距离趋于零。否则其中一个收敛子列会在轨道外达到最大纯度。于是沿所有这样的序列，已有的邻域估计都适用。对于 $\epsilon>0$，$(T-\tfrac7{40}\epsilon)/\epsilon^2$ 的上极限至多为 $157/64000$。实验中的秩十三线段达到这个常数。 [邻域估计及精确有理证书](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/README.md#uniform-tail-bound-near-the-octonion-orbit)

::: {.theorem #thm-ch39-flat-five-by-five-fifth-prefix title="实乘积 Gram 的锐谱和界" lean="D5/S3/Quantum/Information/GramGeometry/RealFlatRectangularOddPrefix.raw_product_bounded_rectangular_prefix_odd_le,D5/S3/Quantum/Information/GramGeometry/RealFiveByFiveExactPrefix.raw_product_bounded_five_by_five_prefix_le_nineteen"}
设 $C$ 是 $\mathbb R^m\otimes\mathbb R^n$ 上的实半正定 Gram，$m\ge2$ 且 $n$ 为奇数。若对所有实向量 $x,y$ 有 $(x\otimes y)^{\mathsf T}C(x\otimes y)\le\|x\|^2\|y\|^2$，则 $C$ 的前 $n$ 个特征值之和至多 $(n-1)m+1$。当 $m=n=5$ 时，将 $C$ 的特征值按从大到小排列为 $\lambda_1,\ldots,\lambda_{25}$，计入重数。前五谱和 $p_5=\sum_{j=1}^5\lambda_j$ 至多为 $19$。若 $\lambda_1<4$，则 $p_5<19$。等号 $p_5=19$ 恰在前五谱为 $(5,4,4,4,2)$ 时成立。
:::

八元数压缩给出前五谱 $(5,4,4,4,2)$（手工推导，见[附录 R](appendix-r.md#sec-appendix-r) 的参考矩阵 $S$），因而 $19$ 是整个原始 Gram 类的最大值。对上述任一实平坦乘积态 $B$，在所有秩为五的正交投影 $P$ 中，概率 $\operatorname{Tr}(PB)$ 的最大值等于 $B$ 最大的五个特征值之和。将原始谱界用于 $C=25B$，可知所有这类配对 $(B,P)$ 的投影概率至多为 $19/25$。取 $B$ 为八元数压缩所得的归一化 Gram，令 $P$ 投影到 $B$ 的前五个正交归一特征向量张成的空间，即可达到此上界。 [秩五投影概率的锐界](lean:D5/S3/Quantum/Information/GramGeometry/RankFiveProjection.sharp_normalized_flat_five_by_five_projection) 原始谱上界的证明在 $\lambda_1\ge4$ 时使用奇阶行列式和半正定补全。在中间区间 $19/5<\lambda_1<4$，反证假设 $p_5\ge19$ 既强制 $\lambda_5>3$，也通过矩阵铅笔的收缩估计和取平均迫使 $\lambda_5<3$。固定近锚定族的轨道距离与保留矩估计见[附录 R](appendix-r.md#sec-appendix-r)。 [八元数见证与精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2e36e29900584b392388654c6b21bd01e2de2713/experiments/quantum-geometry/flat-product-odd-rectangular-prefix.md) · [详细证明](https://github.com/the-omega-institute/trureturing-experiments/blob/97adfd4087bd646b9b84452fdae2eb722a693d3a/experiments/quantum-geometry/replay/flat-product-five-by-five-exact-prefix/README.md) [复数乘积上界对照](appendix-r.md#sec-appendix-r-complex-cap)

若把旁观部分视为一个 $n$ 维实系统，测试条件可以加强为对该系统的任意实秩一投影都给出均匀态的读数。设 $n\ge1$，用二能级因子的两个计算基标签排列矩阵。实对称矩阵 $B$ 是满足这些实乘积统计的半正定态，当且仅当存在唯一的实反对称矩阵 $K$，使

$$
2nB=\begin{pmatrix} I_n&K\\K^{\mathsf T}&I_n\end{pmatrix},
\qquad I_n-K^{\mathsf T}K\succeq0.
$$

此时 $\operatorname{rank}B=n+\operatorname{rank}(I_n-K^{\mathsf T}K)$，其中的缺陷矩阵由 $B$ 的右上块确定。 [唯一的分块与秩](lean:D5/S3/Quantum/Foundation/RectangularSkewPurity.normalized_flat2_iff_unique_skew_contraction)

这个条件强制 $\operatorname{Tr}B=1$。纯度的最大值为 $1/n-(n\bmod2)/(2n^2)$，等号恰在秩为 $n+(n\bmod2)$ 时成立。要取到这两个界，可把 $K$ 选为互不重叠的二维四分之一转，并在奇数维补一个零方向。例如 $n=3$ 时，最大纯度为 $5/18$，对应最小秩为 $4$。 [纯度锐界](lean:D5/S3/Quantum/Foundation/RectangularSkewPurity.normalized_flat2_purity_sharp) · [等号与秩](lean:D5/S3/Quantum/Foundation/RectangularSkewPurity.normalized_flat2_purity_eq_iff_rank) · [精确有理数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/klein64-rebit-throat-tomography.py#L456)

::: {.theorem #thm-ch39-finite-spectator-rebit-disk title="任意有限旁观系统的二能级输出圆盘" lean="D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/RebitFiniteDisk.reaches_iff_parity_disk"}
设 $n\ge1$ 为整数，且 $c\in\mathbb R$。输入是 $\mathbb R^2\otimes\mathbb R^2\otimes\mathbb R^n$ 上的实半正定迹一矩阵，对每个由三个实秩一投影组成的乘积测试，都给出与 $I_{4n}/(4n)$ 相同的读数。按本节的 $T_c$ 做一次归一化平方，取第一个二能级因子的约化态 $M$。记 $x=M_{01}+M_{10}$，$z=M_{00}-M_{11}$。固定 $n,c$ 后，存在这样的输入产生读数 $(x,z)$，当且仅当它落在圆盘内

$$
x^2+z^2\le \left(\frac{c^2 e_n}{2n+c^2 e_n}\right)^2,
\qquad e_n=n-(n\bmod 2).
$$

每个边界点都可达到。$n=1$ 或 $c=0$ 时，圆盘缩为原点。
:::

::: proof
可先将输入乘以 $4n$，使对角元都为 $1$。这一缩放在归一化平方中消去。将矩阵按第一个因子的两个标签分块。两个对角块各除以 $2n$，便是 $\mathbb R^2\otimes\mathbb R^n$ 上的平坦乘积态。跨块平方项在 $z$ 的分子中抵消，在分母中只增加非负项。结合纯度锐界得到竖直方向的最大读数。取一个达到纯度锐界的对角块和一个均匀块，可达到竖直端点。把前一块连续混合到均匀块，可取遍端点到原点的线段。对输入的第一个因子做实正交共轭。乘积平坦条件保证共轭前后的对角矩阵都是同一个标量矩阵，因而保留步骤与该共轭可交换。用这个旋转遍历所有方向，便得到整个圆盘。 [维数 1 至 10 的精确有理数见证](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/klein64-rebit-throat-tomography.py#L456)
:::

把八个等概率钟记录平分为正负两组。用同样制备的钟测两个正交干涉模式：一个把八项等幅同相叠加，另一个将负组的四项反相。半捏合给出的概率分别为 $9/16$ 和 $1/16$。若同一制备上的质量计不接收钟的分组结果，对于预先选定的任一质量阈值，两组超过阈值的条件概率相差至多 $1-(\sqrt{9/16}-\sqrt{1/16})^2=3/4$。这个界可以达到：在一种两源制备中，钟的组别与源的正负标记以 $7/8$ 的概率一致。若独立校准还表明每种源制备内的质量均值与钟的组别无关，分组均值差至多为两源均值差的 $3/4$。检验这一预测需要同时校准钟的干涉概率与质量响应。[钟记录与质量分布](https://github.com/the-omega-institute/trureturing-experiments/blob/b9274adc17118a457fe2f3bdc12ab969058d7aab/experiments/quantum-geometry/interior-clock-mass/balanced-record-mass.md) · [径向质量响应](https://github.com/the-omega-institute/trureturing-experiments/blob/c996fa63316e5df6f7ac8e641ec5cc9d27c0a057/experiments/quantum-geometry/interior-clock-mass/radial-flux-mass.md)

只占据三条等幅路径时，三对条纹的可见度和纯度也可能完全符合标量捏合。三条路径依次把同一真空模式位移到复平面上同一圆周的三个等分点，三个非对角元沿闭环的乘积便能带上一个重新选择路径相位也消不掉的相位。当位移后的平均占据数为 $\pi/(3\sqrt{3})$ 时，模型差别最大。即使重新拟合所有路径相位和 $\eta$，最小迹距离仍为 $\frac{\sqrt{3}}{6}e^{-\pi/(2\sqrt{3})}\approx 0.116559547$，在 $1-\eta=\frac{\sqrt{3}}{2}e^{-\pi/(2\sqrt{3})}$ 时取到。用两个独立制备的拷贝测纯度，再用三个独立拷贝测循环置换的实部 $\operatorname{Tr}\rho^3$，即可检验模型。按泊松分布抽取一个经典随机整数来控制三条路径的相移，也能精确重现这个三路径态。把读数归因于引力辐射还需要独立的源与耦合校准。[三路径拟合与拷贝检验](https://github.com/the-omega-institute/trureturing-experiments/blob/3bdfca471cc2553f0feeac780675afa634aaa0bd/experiments/quantum-geometry/interior-clock-mass/tt-three-path-fit.md)

物质波干涉实验中，还要分清哪一个物体走了两条路径。Overstreet 等人让铷原子波包分束，在局域放置的 1.25 kg 钨环附近测量相位。将大分束干涉仪的相移减去两台小分束干涉仪给出的中点相移估计，在钨环的两个位移 $R_x=4$ cm 和 $9$ cm（论文正文所印数值）处，分别得到 $-125\pm24$ mrad 和 $-182\pm28$ mrad。这些相位来自原子两臂的干涉。在本节的双路径模型中，若引力源每次都占据一条确定路径，源态在两条路径之间的非对角元始终为零，捏合就没有可衰减的源相干项。要测量源的相干性，还须把源制备在两条路径的叠加态中，再做能分辨相位的读出。[论文图 2](https://doi.org/10.1126/science.abl7152) · [原始数据](https://doi.org/10.7910/DVN/O9IS7Y) · [相位复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba88ccc4cb5b9c62971641154128cc61a4a4bb49/experiments/quantum-geometry/replay/world-operator-gravity-phase-data.py)

设想把同一球形薄壳相干地制备在八个平衡半径上。各分支从外部测得的引力质量相同。选好半径，使中心钟相对无穷远参考钟的八种速率等间隔。在忽略钟反作用的探针近似下，选取八个等间距钟能级，并校准保持时间 $T$，使相邻半径上八个能级的相对相位因子遍历八次单位根。把钟制备在能量叠加态中，基态概率取 $9/16$，其余每级各取 $1/16$。经过 $T$ 后，略去钟，薄壳态的每个非对角元都减半（$\eta=1/2$）。若相邻两半径的初始条纹可见度为 $1$，保留同一只钟至 $8T$，相位重新对齐，可见度回到 $1$。若每隔 $T$ 换一只独立制备的钟，可见度则为 $(1/2)^8=1/256$。固定或逐次重抽一个经典能量标签，也能重现这两种壳条纹。检验壳与钟是否纠缠，还须相干重合薄壳分支，并在两组互补基下测量壳与钟的关联。[薄壳模型与有限钟复算](https://github.com/the-omega-institute/trureturing-experiments/blob/12f85d72b0e4e9f679aceecc80a73eaaa4ddec37/experiments/quantum-geometry/world-operator-shell-clock.md)

一只被动的八能级钟还可以放在经典运动的球壳中心。设外部质量固定，壳在每格做两次相同的径向运动。格首、格中和格末，壳都回到同一半径并瞬时静止。由中心发出的光脉冲若在这三个事件穿过壳，到同一静止外部接收器的传播延迟相同。用这些脉冲比较内外钟，并扣除静止壳的参考相位。若每格独立抽取一次运动振幅，用它控制两个半格，则格末七种能隙的归一化拉姆齐相干均可为 $3/8$。在半格测第二能隙，双倍能隙与一半相位累积恰好抵消，读数仍为 $3/8$。同样通过格末校准的均匀指数捏合模型给出 $\sqrt{3/8}\approx0.6124$。薄壳的表面压强可以直接指定。对预先选定的有限格数，同一个势中的正则壳面标量场也可产生相同的整格与半格相位，初始场值编码抽中的整个有限序列。球对称模型把这些初态的概率作为输入。算例的静止红移因子 $17/28$ 对应紧致度 $2GM/(c^2R_0)=495/784$。要把钟读数归因于这类强引力源，还须独立标定壳的运动。[控压薄壳与钟相位](https://github.com/the-omega-institute/trureturing-experiments/blob/dff363cc65225c78b202384f443fbc3ce41f038a/experiments/quantum-geometry/interior-clock-mass/timed-shell.md) · [正则标量壳](https://github.com/the-omega-institute/trureturing-experiments/blob/4f25df56fe8fa35afaf599feef010f21b6f0cb4e/experiments/quantum-geometry/interior-clock-mass/scalar-shell.md)

第四次保持也能区分两种模型。设两只钟对同一组被动振动模式施加相等的同向力，各模式共享吉布斯温度，频率均在已校准的奈奎斯特频带内。若相同制备在前三个等间隔时刻给出可见度 $s,s^2,s^3$，条件相位的前两个二阶差分也相等，则第四次可见度必须为 $s^2$。取 $s=3/8$，读数应为 $9/64$，逐格独立捏合则给 $81/4096$。透明光壳交叉时，先标定质量基线与两台钟的半径；用前三次交叉的延迟和频率比拟合质量参数，再由第四次的延迟预测其频率比。在弱场算例中，两层透明光壳各携带 $1$ MJ 的能量，在半径 $1$ m 处交叉。用半径 $2$ m 和 $4$ m 的钟对照已校准的质量基线，能量交换产生的相对频移大小仅为 $3.41\times10^{-77}$。地球引力场中一次锶钟比较的分数频率测量不确定度为 $7.6\times10^{-21}$，可用来比较两个量级。 [四次保持的预言](https://github.com/the-omega-institute/trureturing-experiments/blob/fbe4b4cd96f3264112b3ceb5d89d581b6e69b8ab/experiments/quantum-geometry/interior-clock-mass/bandlimited-clock.md) · [透明光壳交叉](https://github.com/the-omega-institute/trureturing-experiments/blob/68ca8afb5a787bf082ef824f21f244265bb3bcbf/experiments/quantum-geometry/interior-clock-mass/null-shell-delay.md) · [锶钟比较](https://doi.org/10.1038/s41586-021-04349-7)

---

## 39.13.2 量子引力的五个有限模型检验 {#sec-ch39-43-2}

接着我们将本版锁文件解析出的提交下支撑有限记录捏合与退相干产熵、零光锥量子聚焦猜想（QFC）与广义第二定律（GSL）、缀饰时钟投影截断与四维唯一大一统锁、德维特超度规洛伦兹号差与本征态定态性、阿达玛指针基与沃尔什矩分解、四腿软引力子与旋量螺旋度普适耦合、雅各布森场方程、旋量双覆叠与约当—维格纳同点反对易、史瓦西喉道反演、黎曼 $\zeta$ 函数临界线 $\frac{1}{2}$ 及 Dottie 不动点收敛的二十条通用冻结定理（佩绿色 **`LEAN ✓`** 徽章）汇总如下：

::: {.theorem #thm-ch39-world-op-wdw-qfc-equivalence-bounce-anchors title="有限记录正交捏合与产熵互补、零光锥量子聚焦与广义第二定律、缀饰时钟截断与四维唯一性、德维特超度规与定态指针基、引力软定理与普适等效及雅各布森方程、旋量双覆叠费米代数、喉道反演及黎曼临界线与 Dottie 收敛定理组" lean="D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity,D5/S3/Quantum/PureState/RecordCoherenceComplementarity.pure_record_distinguishability_coherence_complementarity,D5/S3/Quantum/Analysis/NullConeGravity/NullConeANECandQFC.quantum_expansion_eq,D5/S3/Quantum/Analysis/NullConeGravity/NullConeANECandQFC.qfc_implies_gsl,D5/S3/Quantum/Analysis/NullConeGravity/ObserverCrossedProductEntropy.dressed_clock_cutoff,D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.grand_unification_unique_dimension_four,D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.dewitt_supermetric_lorentzian_signature,D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary,D5/S3/Quantum/PointerBasis.fourier_phase_damping_fixed_iff,D5/S3/TotalVariation/SharedHeightAgreement.agreement_walsh_moments,D5/S3/Geometry/Lorentz/SpinorHelicityDoubleCopy4D.soft_ward_universal,D5/S3/Geometry/Lorentz/SpinorHelicityDoubleCopy4D.nonzero_graviton_matter_universal,D5/S3/Geometry/Lorentz/SachsJacobsonEinstein4D.jacobson_einstein_on,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR,D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry,D5/S3/Zeros/GRH.riemannHypothesis,D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto"}
在本版锁文件解析出的提交所钉冻结声明集中，以下五组共二十项定理严格成立：

1. **有限记录正交捏合幂等、相干擦除产熵恒等式与纯态记录—相干互补**（[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity)、[`pure_record_distinguishability_coherence_complementarity`](lean:D5/S3/Quantum/PureState/RecordCoherenceComplementarity.pure_record_distinguishability_coherence_complementarity)）：有限记录测量 `IsRecordMeasurement P` 的未读态映射 $\operatorname{unreadState}(P)$ 幂等、迹自伴并满足希尔伯特—施密特正交勾股分解；`DensityState n` 上经 $U \in \mathrm{U}(n)$ 共轭与基捏合的离散轨迹 $\rho_{k+1} = \operatorname{basisPinchingState}(U\rho_k U^{\mathrm{H}})$ 满足逐步及 $N$ 步伸缩冯·诺依曼产熵恒等式 $S_{\mathrm{vN}}(\rho_{k+1}) - S_{\mathrm{vN}}(\rho_k) = D(U\rho_k U^{\mathrm{H}} \Vert \rho_{k+1}) \ge 0$；复内积空间中任意两单位记录态 $\lVert r_L\rVert = \lVert r_R\rVert = 1$（记 $V := \lVert\langle r_L, r_R\rangle_{\mathbb{C}}\rVert,\, D := \sqrt{1 - V^2}$）恒满足 $D^2 + V^2 = 1$；

2. **零光锥量子膨胀公式、量子聚焦蕴涵广义第二定律、交叉积缀饰时钟截断与四维大一统唯一维数**（[`quantum_expansion_eq`](lean:D5/S3/Quantum/Analysis/NullConeGravity/NullConeANECandQFC.quantum_expansion_eq)、[`qfc_implies_gsl`](lean:D5/S3/Quantum/Analysis/NullConeGravity/NullConeANECandQFC.qfc_implies_gsl)、[`dressed_clock_cutoff`](lean:D5/S3/Quantum/Analysis/NullConeGravity/ObserverCrossedProductEntropy.dressed_clock_cutoff)、[`grand_unification_unique_dimension_four`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.grand_unification_unique_dimension_four)）：对 $G, \hbar > 0$、$A(u) > 0$、$A'(u) = \theta(u)A(u)$ 及可微熵 $S$，广义熵 $S_{\mathrm{gen}}(u) = \frac{A(u)}{4G\hbar} + S(u)$ 的量子膨胀满足 $\Theta(u) = \theta(u) + \frac{4G\hbar}{A(u)}S'(u)$；若在 $[u_0, \infty)$ 上 $A(u) > 0$、量子聚焦 $\Theta'(u) \le 0$ 成立且满足共终渐近下界（$\forall\varepsilon > 0, \forall v \ge u_0, \exists u \ge v,\; -\varepsilon \le \Theta(u)$），则在 $[u_0, \infty)$ 上恒有 $\Theta(u) \ge 0$ 且 $S_{\mathrm{gen}}$ 单调不减（`MonotoneOn`）；将时钟波函数限制于非负能量 $x \ge 0$ 与引力缀饰算子满足 $\operatorname{dress}_E(\mathbf{1}_{x\ge 0}\xi)_i(y) = (\operatorname{activeProjection}_E(y)\operatorname{dress}_E(\xi)(y))_i$；且对 $D \ge 3$，非零外尔曲率、零锥首模可和、Maxwell 共形权恒一与横屏二维同时成立**当且仅当** $D = 4$；

3. **ADM 德维特超度规洛伦兹号差、能量本征态演化定态性、阿达玛退相干不动点判据与沃尔什矩乘积分解**（[`dewitt_supermetric_lorentzian_signature`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.dewitt_supermetric_lorentzian_signature)、[`energy_eigenstate_stationary`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary)、[`fourier_phase_damping_fixed_iff`](lean:D5/S3/Quantum/PointerBasis.fourier_phase_damping_fixed_iff)、[`agreement_walsh_moments`](lean:D5/S3/TotalVariation/SharedHeightAgreement.agreement_walsh_moments)）：在 $3\times 3$ 实对称矩阵构成的六维空间（$P^\top = P$）上，典范德维特超度规 $G(P, P) = \operatorname{Tr}(P^2) - \frac12(\operatorname{Tr} P)^2$ 具有洛伦兹号差 $(-,+,+,+,+,+)$——在一维纯迹共形模上严格为负，在五维无迹对称剪切子空间上严格正定；单位范数厄米本征态 $\lVert\psi\rVert = 1,\, H\psi = E\psi$ 满足纯态密度时间不变 $\rho_{\exp(-itH)\psi} = \rho_\psi$；对量子比特矩阵 $\rho$ 与阻尼系数 $c \in [0, 1),\, c \neq 1$，傅里叶相位阻尼不动点 $\operatorname{fourierPhaseDamping}(c, \rho) = \rho$ 当且仅当阿达玛坐标 `hadamardCoordinates` 下全部非对角元归零；且二元共享高度协定律的每一阶沃尔什矩 $\operatorname{walsh}_S(\operatorname{agreementLaw}(w,v,a,b,M))$ 等于 $\bigl(\sum_h w(h)\prod_{i\in S}a_i(h)\prod_{i\in S\cap M}a_i(h)\bigr)\bigl(\sum_k v(k)\prod_{i\in S\setminus M}b_i(k)\bigr)$；

4. **四腿软引力子 Ward 等效、旋量螺旋度 BCFW 普适引力耦合与雅各布森局域视界爱因斯坦方程**（[`soft_ward_universal`](lean:D5/S3/Geometry/Lorentz/SpinorHelicityDoubleCopy4D.soft_ward_universal)、[`nonzero_graviton_matter_universal`](lean:D5/S3/Geometry/Lorentz/SpinorHelicityDoubleCopy4D.nonzero_graviton_matter_universal)、[`jacobson_einstein_on`](lean:D5/S3/Geometry/Lorentz/SachsJacobsonEinstein4D.jacobson_einstein_on)）：在四腿动量守恒 $g_1 + g_2 + (m_1 + m_2) = 0$（$m_1 + m_2 \neq 0$，光锥投影非零）下，软 Ward 恒等式直接强制物质与引力子耦合相等 $\kappa_a = \kappa$；在四点无质量旋量螺旋度动量守恒 $\sum_{i=0}^3 p(l_i, r_i) = 0$（尖方括号两两非零且 $\kappa_a \neq 0$）下，BCFW 移位自洽同样强制 $\kappa_a = \kappa$；在四维连通开图卡 $\Omega$ 上，对分量可微的洛伦兹度规 $g$（连同其逆）与分量可微的对称张量场 $R, T$（度规相容、$\nabla\cdot(R-\tfrac12R_{\mathrm{scal}}g)=0$、$\nabla\cdot T = 0$、$\hbar, \eta > 0$），局域零光锥克劳修斯平衡蕴涵存在常数 $\Lambda \in \mathbb{R}$ 使全图卡满足 $R - \frac{1}{2}R_{\mathrm{scal}}g + \Lambda g = \frac{2\pi}{\hbar\eta}T$；

5. **圆周双覆叠换叶、约当—维格纳同点反对易（CAR）、史瓦西喉道反演等距、黎曼 $\zeta$ 函数临界线 $\frac{1}{2}$ 与 Dottie 全局不动点收敛**（[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`fullC_CAR`](lean:D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR)、[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)、[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)、[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)）：整圈路径提升自 $+1$ 翻号至 $-1$，$N$ 格点约当—维格纳费米算符对每一格点 $i \in \mathrm{Fin}\,N$ 满足同点正则反对易 $c_i c_i^\dagger + c_i^\dagger c_i = \mathbf{1}$；对 $M, r > 0$，各向同性反演 $I_M(r) = \frac{M^2}{4r}$ 保持面积半径 $R_{\mathrm{areal}}(M,r) \ge 2M$ 与共形空间度规；黎曼 $\zeta$ 函数满足经典黎曼猜想 `RiemannHypothesis`（非平凡零点实部恒为 $\frac{1}{2}$）；且任意实初值余弦迭代全局收敛于唯一不动点 $\cos\theta = \theta$。
:::

::: proof
第 1 组由块对角幂等迹正交、幺正演化下基捏合对数迹分解及两单位向量内积模方恒等式 $D^2 + V^2 = 1$ 证得。第 2 组展开广义熵导数，结合 $\Theta' \le 0$ 与共终下界排除负膨胀导出 $\Theta \ge 0$ 与 $S_{\mathrm{gen}}$ 单调性，核验缀饰平移下正能量指示投影，并联立 $D = 4$ 四条件证得。第 3 组在纯迹与五维无迹对称子空间上求值 $G(P,P)$、消去本征态全局相位 $e^{-itE}$、核验 $c \neq 1$ 时阿达玛非对角元收缩及共享高度分离求和乘法因式分解。第 4 组由四腿软 Ward 消去与四点旋量括号恒等式分别证得 $\kappa_a = \kappa$，并对零锥二次型极化与缩并比安基恒等式在连通开集上积分常数 $\Lambda$。第 5 组结合半角路径提升、同格点泡利串反对易平方归一、喉道导数代换、$\zeta(s)$ 临界线正性及余弦压缩映射完成。完整证明由 Lean 内核检查。
:::

离散场方程也需要检验哪些守恒应力可以作为源。给定四维周期网格和中心差分的线性化 Einstein 算子，非类光的离散动量允许任意守恒对称应力。若动量非零且为类光，源在二维横向屏幕上的无迹部分还须为零。四周期网格上的同一个零性模态可以给出可解和不可解的两种守恒应力。该判据针对要求时空各方向均周期的给定算子。 [周期离散应力源的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/71ef4c6d93dfd09392914227b339a3a742475a78/experiments/quantum-geometry/periodic-spin2-source)

固定空间周期而把时间改为无穷离散轴，零过去数据允许对每个满足同一离散守恒式的应力构造延迟解。两条时间奇偶子序列分别决定脉冲后的尾部。同一个横向无迹脉冲在步长 $1/2$ 时留下有界振荡，在步长 $1$ 时留下交替的线性增长。这一屏幕读数在空间周期的规范变换下不变。 [延迟响应与脉冲尾部复算](https://github.com/the-omega-institute/trureturing-experiments/tree/2915037872d06b0d93e3dc380c27f81d688d6d7c/experiments/quantum-geometry/retarded-spin2-source)

离散自由标量方程本身可以给出精确守恒的对称应力。把两个场因子向相反方向移位，再对有限 Hermitian 矩阵值的场取对称乘积，得到可在给定态中读出的局部应力。一个八周期例中，两种态有相同的单模应力和平均应力。减去共同平均值后，第一种态有周期度规解，第二种态的交叉项在非零类光模态产生屏幕差，傅里叶系数为 $1/8$，排除了周期解。 [自由标量应力的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/c84f0320f34dcf3fc436a7611ab696a9b17d95de/experiments/quantum-geometry/scalar-spin2-source)

设时间步长为 $\tau$，空间步长为 $a_i$。在 $\sum_i(\tau/a_i)^2<1$ 时，无质量标量应力的每个非零类光系数都为零，周期解只要求中心差分协向量为零的模态没有源。等号处的八周期算例给出屏幕差的傅里叶系数 $1/9$。正质量 $m$ 的同类源在 $\sum_i(\tau/a_i)^2+\tau^2m^2\le1$ 时仍在所有非零类光模态消失。严格步长下的无质量结论用到一个三波引理。两条实角频率向量及其和都在同一个中心差分无质量壳上时，其中至少一个的全部正弦分量为零。场方程、应力配对和耦合在这里都作为模型输入。 [三波引理的 Lean 验证](lean:D5/S3/Geometry/Lorentz/CenteredMasslessCFL.strict_massless_centered_triad) [步长界及其等号算例](https://github.com/the-omega-institute/trureturing-experiments/tree/02948ab78ad7b03b0c49bdf61c7cc7b5872df253/experiments/quantum-geometry/scalar-spin2-cfl)

同一平直空间环面也限制了完整应力源。每个时刻，线性化方程的 $0\nu$ 分量在空间均值上恒为零。对于满足全局步长界的有限谐波自由标量，平均能量是若干非负算符平方的加权和。若应力期望非零，平均能量就为正，任意时间边界下都无法求得完整线性响应。此前减去共同均值的算例使用了投影后的源。作为独立的连续模型，平直空间切片的均匀膨胀解在初始能量密度 $\rho_0>0$ 时满足 $6H_0^2=16\pi G\rho_0$。 [空间平均约束与均匀解](https://github.com/the-omega-institute/trureturing-experiments/tree/e96cdb9f2b06579f7c2ef69c1d7e1dfd4e69a00b/experiments/quantum-geometry/scalar-zero-mode-energy)

交错模型的均匀应力还给出压力信息。严格步长内，每个非恒定无质量模态通过一个类时协向量贡献平均应力。在各向同性的例中，压力与能量密度之比等于能量加权均方群速度的三分之一。在有界物理频率下细化网格，这个比值趋于 $1/3$。有限 Hermitian 矩阵场的同一平均能量读数在给定态中为零，当且仅当所有非恒定模态的傅里叶系数及其伴随都湮灭该态的支撑。 [均匀压力与给定态的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/8c5bfc3a9b88f7934ed18b44962e38fc2a41cdfa/experiments/quantum-geometry/strict-mean-stress)

换成无限空间格点后，静态源可以把通量送到无穷远。在等距立方网格上，给定有限支撑的静态能量密度，中心差分把 Poisson 方程分成八个奇偶子格。各子格的粗网格通量恰为该子格细网格质量的八倍。逐点潮汐曲率的对角与混合分量读取不同子格的质量。对相邻八点取平均，远场首项就由总质量决定。 [静态通量与潮汐复算](https://github.com/the-omega-institute/trureturing-experiments/tree/88a2f0b86fdca13a2e1215d0e6c4bc7569b37715/experiments/quantum-geometry/open-static-parity)

自由标量能否自己维持这样的静态源？在三维无限格点上，四片平方可和的初值使点分应力在空间一致趋零，步长稳定界取等号时也成立。各时空奇偶扇区仍分别守恒总能量，初值在给定态中可见时相应能量为正。因此自由局域场无法维持非零的静态应力。 [自由标量的扩散与能量复算](https://github.com/the-omega-institute/trureturing-experiments/tree/8c0d26a76d0e2d2a3bc97378e2f790e2d5145f96/experiments/quantum-geometry/open-scalar-local-decay)

应力即使随时间变化，也能在无限空间中驱动线性度规。假定应力守恒，且在每个时刻具有有限空间支撑，可以用四片初值构造所有整数时刻的空间衰减解。这适用于初值具有有限空间支撑的自由标量所产生的完整点分应力。度规在各时刻都平方可和的充要条件，是每个时空奇偶扇区的总能量均为零。若某个扇区带有净能量，约束方程迫使度规在任意规范下都保留 $1/r$ 量级的尾部。 其中两项代数恒等式已有 Lean 验证。对称张量的 $00$ 分量化为纯空间项。若给定守恒源和满足所列四片初值与受迫递推的序列 $K=LH$，则全部整数时刻的缩放规范散度均为零。 [开格点初值约束与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/9a7d3ad7c542a6201d433299a72c36879cf3533b/experiments/quantum-geometry/open-cauchy-constraint) [Hamilton 约束与传播的 Lean 验证](lean:D5/S3/Geometry/Lorentz/CenteredEinsteinCauchy.centered_einstein_cauchy)

如果先给定密度，就要反过来问哪些密度容许守恒的流和应力。取普通前向差分，把空间和时间支撑都限制为有限集合。有符号密度存在有限支撑的流和对称应力补全，当且仅当每个时刻的空间总质量和所有偶极矩都为零。连续平直背景上的延迟模型还允许加入紧支撑的无散无迹应力，保持密度、动量密度和迹不变，同时改变交叉极化。相同的密度读数因而容许不同的度规响应。 [前向差分守恒补全](lean:D5/S3/Geometry/Lorentz/CompactWardDensity.ward_completion_iff) · [延迟应力复算](https://github.com/the-omega-institute/trureturing-experiments/blob/07e53aa80ab2aa16a490608c60ae661f4460daa2/experiments/quantum-geometry/compact-ward-density/README.md#retarded-wave-at-fixed-density-current-and-trace)

在这个延迟模型中，半捏合的两种局域制备给出 $36/169$ 的标量读出差。用它调制给定的应力势，并将整个源绕视线转四分之一圈。探测器的方向和相位参考保持固定，交叉潮汐曲率随源取向反号。两种制备与两种取向给出四个读数。记它们的交错和为 $D(Y)=Y_{++}-Y_{+-}-Y_{-+}+Y_{--}$，单位增益模板的交错和为 $D(X)$。允许只由制备或只由取向决定的加性偏置时，增益 $g$ 与四格数据相容，当且仅当 $|D(Y)-gD(X)|\le\sum_{p,r}\epsilon_{pr}$，其中 $\epsilon_{pr}$ 是各格绝对误差的上界。制备和取向共同引起的串扰也可能随两种设置分别反号，因此须由独立对照纳入误差界。 [四格标定](lean:D5/S3/ConceptDynamics/Experiment/TwoFactorInteractionCalibration.feasible_iff) · [有符号潮汐复算](https://github.com/the-omega-institute/trureturing-experiments/blob/49c118c7b5ac8434088cf4938535040f90656584/experiments/quantum-geometry/compact-ward-density/README.md#signed-comparison-across-preparations-and-orientations)

将度规分量放在交错的半步网格上，也能用同一自由标量构造逐点守恒的点分应力。空间最近邻差分连通全部顶点，开空间的初值约束只保留一个总能量荷。对每个时刻具有有限空间支撑的守恒源，可以在各分量自己的时间网格上构造衰减解。总能量为零时可取逐时刻平方可和的解，有净能量时任意规范下都受到 $1/r$ 尺度的尾部约束。 [交错应力和单荷初值复算](https://github.com/the-omega-institute/trureturing-experiments/tree/91199aa13cf96c97e776505b519522a96e9ab161/experiments/quantum-geometry/staggered-point-split-source)

在周期交错网格上，实标量偏离自由场方程时也有精确的配对恒等式。加入一个在自由解上为零的迹项后，应力在每条边上的散度等于两个端点的 Euler 残差均值乘以标量的边差分。分部求和给出一阶作用量的规范抵消。相应的标量变换湮灭常数，在光滑极限趋于标量的 Lie 导数。固定度规时，两条相邻边的变换已经产生一个两步之外的交换子项，超出原来相邻点生成元的支撑。 [离壳恒等式和交换子复算](https://github.com/the-omega-institute/trureturing-experiments/tree/15dbf1e9609fabdd9fcc9fd644a589b96a6d8ddc/experiments/quantum-geometry/offshell-staggered-ward)

若用这条恒等式反推顶点的 Euler 残差，可在边差分已知且非零的边上，把测得的散度除以边差分，得到带误差的端点均值。把每次读数看作一条有非负误差上界的边，允许重复读数与反向读数。对连通的有限非二部端点图，从目标顶点出发的最短奇闭步给出精确的最坏误差。步长按所用读数的误差上界累加，同一无序端点对只须保留上界最小的读数。沿最短步交替加减读数即可达到误差下界。若端点图为二部图，按二着色赋予幅度任意大的交替残差仍可使全部读数为零，因此不存在有限的一致误差上界。这些结论适用于给定边差分与误差上界的任意实值残差恢复模型。 [最坏误差与奇闭步](lean:D5/S3/Geometry/Lorentz/WardGraphMinimax.indexed_ward_minimax) [二部图的不可恢复性](lean:D5/S3/Geometry/Lorentz/WardGraphMinimax.indexed_ward_bipartite_risks_eq_empty) [含重复读数的精确复算](https://github.com/the-omega-institute/trureturing-experiments/tree/ddca9f4277746ce21e1a689aec47f16e1fdb4919/experiments/quantum-geometry/staggered-ward-inverse)

局部刚性转动给出了闭合检验。一支局部平移和一支局部转动可以使指定有限邻域内的度规变分都为零，标量交换子却会读取对角顶点。以此可排除保留原平直生成元、仅依赖有限邻域度规的可微闭合，连局部自由无质量解也能给出反例。若把反对称方向保留在余标架中，则可沿短路径重建边标签之差，构造局部修正消去平直配置的二阶交换子。 [局部平移与转动反例](https://github.com/the-omega-institute/trureturing-experiments/tree/ed8947b98b0b2d0d91bbe4e3edcc45d9df7464f0/experiments/quantum-geometry/local-killing-closure) [余标架交换子修正](https://github.com/the-omega-institute/trureturing-experiments/tree/30de8beb2aa9c8daa4b6de5ea7399ca20e36a5d6/experiments/quantum-geometry/coframe-commutator)

作用量还受到频率关系的约束。步长稳定界取等号时，两个自由标量模态与一个自由横向无迹度规模态给出非零二阶变分。严格步长界内，固定有限周期网格上的全局逆算子则允许构造满足给定一阶数据的精确作用量与可交换规范变换。在步长 $(1,2,4,4)$ 下，两组实频的近壳层标量输入可以有同一个类光输出，却需要不同的横向无迹度规响应。保持自由方程、Ward 三次项和常时间标签的标量规则，相关的一阶线性及二阶二次规范修正核的绝对值加权 $3/2$ 阶矩无法在同时增大的周期上保持一致有界。统一指数衰减属于被排除的情形。这个非局部构造的驻点还要满足常数度规分量的方程。由于该方程要求零平均标量能量，非零耦合时近真空坐标图内的驻点只能有常数标量。 [稳定界等号的作用量反例](https://github.com/the-omega-institute/trureturing-experiments/tree/d49df6df0a8c473b9209aa68a0cae93b081268c7/experiments/quantum-geometry/nyquist-action) [严格步长的有限周期构造](https://github.com/the-omega-institute/trureturing-experiments/tree/4341e47a7bb9b29f0e16c2a9802c53aa6367b37a/experiments/quantum-geometry/strict-exact-action) [有限范围的障碍](https://github.com/the-omega-institute/trureturing-experiments/tree/05bce8123fa11c20f4f0775065e6a6ce748e82ba/experiments/quantum-geometry/strict-locality) [有限衰减矩的障碍](https://github.com/the-omega-institute/trureturing-experiments/tree/5625fa60a15435dc95704ce8d631a4574eb1ac57/experiments/quantum-geometry/staggered-locality-moment)

这项近真空限制也适用于一类光滑作用量。它们对标量常数平移和符号反转不变，在固定耦合下具有相同的标量 Hessian 和均匀 $h_{00}$ 混合三次项，并在常数标量时对均匀 $h_{00}$ 的纯度规变分为零。 对有限时空周期箱中的正质量标量，取含质量项的严格步长界，保留标量符号反转对称、独立的均匀 lapse 变分，以及固定非零耦合下规定的标量 Hessian 和混合三次项。在零标量处假定纯度规的 lapse 导数为零。Euler 残差可以直接控制 lapse 方程的能量项，估计常数与周期箱的谱隙无关。若两个 Taylor 余量在各箱上有统一界，则只允许零标量的真空邻域也可以统一选取。把具有爱因斯坦–希尔伯特均匀 lapse 读数的横向无迹三次项加入这一有限周期模型后，引力波与标量的能量贡献在该方程中同号。连续开时间模型的均匀迹速度则可给出相反号。 [正质量估计](https://github.com/the-omega-institute/trureturing-experiments/tree/e68bfe0d7f45b51034e8ff749755615c59e017d9/experiments/quantum-geometry/massive-lapse) [引力波与均匀 lapse](https://github.com/the-omega-institute/trureturing-experiments/tree/40d237a91aa3d908123540574da394b7f1f2f638/experiments/quantum-geometry/tt-homogeneous-lapse)

若将均匀度规分量固定，只保留应力的非零傅里叶分量，仍可读出四个标量模态之间的交换。六周期算例在文中指定的二次度规归一化下给出 $-\kappa^2\,1367/432$。这是消去线性度规得到的四次作用量系数。保持给定的一阶耦合和精确规范对称性，也可加入改变该系数的四次相互作用，因此开时间的量子散射还需要独立的动力学输入。 [均匀度规方程的近真空限制](https://github.com/the-omega-institute/trureturing-experiments/tree/5dda3a226223e05691708c0fb66ce092258cf770/experiments/quantum-geometry/strict-lapse-obstruction) [四模交换与四次项复算](https://github.com/the-omega-institute/trureturing-experiments/tree/29ef2235844577609fbc49caaa05ea062a671b86/experiments/quantum-geometry/staggered-scalar-exchange)

若要得到由物质自身维持的静态源，可以先指定一个非相对论的 Schrödinger–Poisson 模型。用同一开格点 Poisson 算子表述吸引势，对任意正耦合和给定正范数，都有指数局域的驻波。所有能量极小态都集中在一个空间奇偶子格，因而只在该子格产生库仑尾。若把势改由一个标量波方程驱动，并将初始势与速度匹配到 Poisson 值，则在固定网格和有限时间内，势和物质分别在一致范数和平方范数下以 $O(c^{-2})$ 收敛。势的误差阶可由单点算例达到。 [束缚态与奇偶选择](https://github.com/the-omega-institute/trureturing-experiments/tree/dcbb61cf96301664f42888c3ea7e08392385fa7e/experiments/quantum-geometry/centered-schrodinger-poisson) [动力学势的 Poisson 极限](https://github.com/the-omega-institute/trureturing-experiments/tree/a291d9e0335687456925e2c42fbc9d2bdd3a6696/experiments/quantum-geometry/centered-schrodinger-wave)

固定步长下，具有同一 Poisson 成对势的线性多体 Hamilton 算子，在乘积初态和平均场缩放下给出这一 Schrödinger–Poisson 演化。两组相关初态可以有相同的单粒子态和全部奇偶占据概率，却在双模实验中保留不同的相干读数，差异在多体极限仍存在。这里的成对相互作用和标量波方程均由模型给定。 [乘积极限与相关初态](https://github.com/the-omega-institute/trureturing-experiments/tree/bdf849e4e45f27a14ec20e117ecf2c084109a246/experiments/quantum-geometry/centered-quantum-mean-field) 本节的线性自旋二方程给出指定源的响应，[附录 Q 的辐射约束](appendix-q.md)也在指定的几何与物质数据下求解（`MODEL`）。要从三胞态得到时空曲率，还需给出时空度规或离散联络、从态到局域守恒应力的映射、两者的耦合及初边值条件，并校准时钟或潮汐探针。由三胞态定出这些几何与源数据，并导出一般耦合演化，仍是 `OPEN`。

在固定外源的标量波模型中，量子化的势场仍给出有限的 Poisson 能量。相对于自由场真空，要有 Fock 空间中的基态，每个空间奇偶子格的源量都必须为零。两个源的相对相干位移平方可积，当且仅当八个子格的源量逐一相同。同一单位源移到相邻点便能改变这一判据，即使总源量相同。若场从共同真空出发而两支奇偶源量不同，固定波速下的长时可见度趋零，固定时刻的快波极限则趋于一。 [量子标量源的红外复算](https://github.com/the-omega-institute/trureturing-experiments/tree/174b1ceb85d3b1fbb2cd5980c6d825a040789adc/experiments/quantum-geometry/centered-quantized-source)

交错自旋二模型的横向无迹模态也可量子化。对给定守恒应力，离散振子的相干位移精确重现经典延迟响应。两组四步应力脉冲有相同的总量、时间一阶矩和平方范数，但在所选模态上分别产生零位移和非零位移，真空分支的可见度为 $e^{-3\sqrt{3}/2}$。另外两组五步脉冲都没有净位移，仍给出可干涉的相对相位。无限空间格点上的紧支撑横向应力抑制低频贡献，使长方脉冲的真空可见度趋于正值。 [自旋二模态与守恒脉冲复算](https://github.com/the-omega-institute/trureturing-experiments/tree/a8d4e5b4c4a703de13f4d66c0cb5e8e63ec547e9/experiments/quantum-geometry/staggered-tt-quantum)

在无质量模型中保留非零空间模态时，自由标量场的 Wick 三次耦合在严格步长界内没有三波频率共振。对等质量的正质量标量，设有限个空间轴的权重 $w_i$ 非负，无量纲质量平方 $M$ 满足 $M+\sum_i w_i<1$。若输出 $k$ 在某个正权重轴上满足 $\sin(k_i/2)\ne0$，两个标量步进相位与无质量输出相位都在 $(0,\pi)$ 内，任意带符号的三相位之和都避开整圈的整数倍。标量空间动量可以为零。 [等质量非共振定理](lean:D5/S3/Geometry/Lorentz/StaggeredMassiveCubic.strict_equal_mass_staggered_nonresonance) 固定同一周期箱及与自由演化、平移相容的占据数截断后，等质量模型的一阶累积在步数上有统一界。

两种正质量标量共用空间权重且都满足严格步长界时，唯一可能的三波共振是重标量的相位等于轻标量与非零无质量输出的相位之和。周期四算例达到这个等式。直接极化得到的混合全应力在该算例上有非零 Ward 散度。若改用两种标量的乘积耦合所选空间平面的交错线性曲率，半格差分的交换性使所得源对任意标量输入都满足线性 Ward 恒等式，并在同一共振上给出单位加号偏振的系数 $1/(8\sqrt{2})$。这里的规范变换只作用于线性度规。 若把混合点分裂张量与整个空间线性 Ricci 张量收缩，耦合对保持格距的带符号轴置换不变，并同样产生线性守恒源。在该算例中，空间 Ricci 给出单位加号偏振的系数 $1/(64\sqrt{2})$，而同一无质量壳上的时空 Ricci 系数为零。空间收缩仍依赖时间分片。 这种分片依赖在网格细化时可以保留。固定两种物理质量与网格步长比，在无限空间格点的连续傅里叶动量中，重标量取横向动量时，充分小的步长给出精确共振分支。其平方纵向差分符号在指定开区间内唯一，与极限值之差受时间步长平方控制。一个算例的空间 Ricci 系数趋于 $\sqrt2$，时空 Ricci 系数在每层网格上都为零。连续洛伦兹协变模型中，仅由外动量和度规构成的对称守恒张量给出零横向无迹振幅。 固定物理周期盒时，这组连续极限共振模态在正步长下有严格失谐。若让纵向盒长缩短网格步长平方量级，同一组整数模态可精确共振。 [异质量三波共振](https://github.com/the-omega-institute/trureturing-experiments/tree/3d0010374c1b61030e32d2fe785a7c14cc68d921/experiments/quantum-geometry/staggered-unequal-mass) [局部曲率耦合的 Ward 复算](https://github.com/the-omega-institute/trureturing-experiments/tree/ea811c1c949446e0d4b9adb47c40b3a74148cad4/experiments/quantum-geometry/staggered-mixed-curvature) [空间与时空 Ricci 的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/66c67e458e735023cdeb3e5b9c4ad6cc3b17a6b2/experiments/quantum-geometry/staggered-mixed-ricci-tt) [异质量小共振分支](lean:D5/S3/Geometry/Lorentz/StaggeredUnequalMassBranch.strict_unequal_mass_staggered_small_branch) [固定物理质量的细化复算](https://github.com/the-omega-institute/trureturing-experiments/tree/57ac0715103bd7feadc55e12100f34737544a488/experiments/quantum-geometry/staggered-mixed-ricci-refinement) [固定与微调周期盒的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/2ae5e76d941b5a9ca4aa51185596c42bda047931/experiments/quantum-geometry/staggered-mixed-ricci-torus)

若要让时间分片参与动力学，可用一个标量时钟的等值面定义空间 Ricci 张量。所得混合项有局部微分同胚恒等式，并保留上述三次系数。在这个连续模型的二阶变分中，空间 lapse 梯度可产生稳定的平直背景线性谱。在紧致空间上，负齐次迹分支允许用常数迹动量和正的 lapse 基态满足精确初值约束，且混合曲率项在该初始切片上有非零贡献。这些初值的非零物质梯度仍会产生三阶空间混合。局域波包在单切片约化 Hessian 上给出三次阶负方向。给定负号的空间标量曲率平方项后，光滑近真空族的单切片约化 Hessian 可一致正定。曲率集中的背景表明，此结论依赖对背景空间导数的控制。 变系数的时间演化和相互作用量子理论仍是开放问题。 [动力学时钟与线性频谱](https://github.com/the-omega-institute/trureturing-experiments/tree/978f5a57b506af05c3eef984edb9fb5b736c981f/experiments/quantum-geometry/staggered-mixed-ricci-clock) [紧致空间的精确初值](https://github.com/the-omega-institute/trureturing-experiments/tree/27e0ed995cb70602d2aa44f690a1277a147372da/experiments/quantum-geometry/staggered-mixed-ricci-clock-initial) [局域波包与约化 Hessian](https://github.com/the-omega-institute/trureturing-experiments/tree/47c5bbd9c7868d95625ee3077c0f1d8148036ab6/experiments/quantum-geometry/staggered-mixed-ricci-clock-localized) [曲率平方项与空间正定性](https://github.com/the-omega-institute/trureturing-experiments/tree/f712a7dee7c3074757ff3853afe49fc55677afe3/experiments/quantum-geometry/staggered-mixed-ricci-clock-coercive)

在无限平直空间中给定时钟背景并量子化自由传播模态，可计算这一个混合三次项的树级发射。以 $P$ 表示重标量相对时钟的空间动量大小。张量和标量时钟通道在 $P=0$ 时均为零，在小动量下分别以 $P^4$ 和 $P^2$ 为首项。曲率平方项使标量时钟产生色散，并严格降低其二次首项系数。若对独立于入射动量的经典时钟方向作概率平均，具有有限四阶矩的混合率在速度双曲面上仍严格测地凸，因而不会在任何开集上成为常数。这些计算使用给定的自由模态和树级耦合。 [TT 发射计算](https://github.com/the-omega-institute/trureturing-experiments/tree/1b68d6620c53ba623d8c45513f0a497bbc4c591a/experiments/quantum-geometry/mixed-ricci-tt-decay) [标量时钟发射](https://github.com/the-omega-institute/trureturing-experiments/tree/1568b11bd637578c7919fe653a36b32176d2bf51/experiments/quantum-geometry/mixed-ricci-clock-decay) [曲率色散](https://github.com/the-omega-institute/trureturing-experiments/tree/adf4483a7ec413b24dff1644143bd6ca9d7af2d6/experiments/quantum-geometry/mixed-ricci-clock-dispersive) [时钟方向的经典混合](https://github.com/the-omega-institute/trureturing-experiments/tree/8fc7a6bc56b8c3dd7bc617eba17eb9901a78924f/experiments/quantum-geometry/staggered-mixed-ricci-clock-mixture)

空间正定性还须与传播域一起检验。若把自由时钟的 $\omega^2=k^2+\gamma k^4$（$\gamma>0$）当作全波数色散律，其传播核在任意非零时刻都没有有限空间支撑。作用范围为两个格距的差分模型在每层网格上有精确前沿，但固定 $\gamma$ 加密时前沿速度发散。在同一曲率耦合的纯横向无迹模型中，标量驻波上的三阶混合因横向条件消失，剩余的二阶 Hessian 耦合会把一支冻结特征速度推到度规光速以上。 [自由传播支撑与格点前沿](https://github.com/the-omega-institute/trureturing-experiments/tree/ee193c16a886a504f2292fe949891a38a43fcddc/experiments/quantum-geometry/mixed-ricci-clock-support) [驻波上的张量特征速度](https://github.com/the-omega-institute/trureturing-experiments/tree/e0f59a345360f6b58ff19d69a362dcdf4cdb4401/experiments/quantum-geometry/tt-background)

若让正能量的重场以二阶方程传播，它可在低能有效作用中产生曲率顶点。单位度规锥给这一机制加上限制。在实验所述有限维被动模型中，若轻模在某方向的红外速度达到一，且物质源只耦合重坐标，该源在同方向的简单类光极点上没有留数。有限波数的简并交叉仍可能出现混合留数。另一模型用动力学类时向量定义物质空间梯度，直接产生张量顶点。空间梯度矩阵正定且不超过单位阵时，只要它与正定的质量平方矩阵不对易，就可以在其平直真空构造等动量模长的树级发射壳。一个有理算例的全部物理线性特征速度都在度规锥内或其边界上。对正定且不对易的实 $2\times2$ 质量平方矩阵 $M$ 和空间梯度矩阵 $C\preceq I$，Lean 冻结结果在 $r>0$、$M\preceq r^2I$ 时构造等模长动量 $(x,0,\pm z)$，其中 $x,z>0$，出射动量大小等于两支能量之差，且 $x^2$ 乘以能量本征基中的混合梯度元非零。有理实验的具体半径由独立计算给出。 [等模长发射壳](lean:D5/S3/Geometry/Lorentz/EqualRadiusTensorShell.equal_radius_tensor_shell) [有限速度重场](https://github.com/the-omega-institute/trureturing-experiments/tree/3c89c26047e29357fc03b3bec9386de2208e24a0/experiments/quantum-geometry/mixed-ricci-clock-mediator) [单位锥上的被动中介](https://github.com/the-omega-institute/trureturing-experiments/tree/6671efe97b281c1dae99052520d94642f05f3733/experiments/quantum-geometry/mixed-ricci-passive-cone) [动力学类时向量模型](https://github.com/the-omega-institute/trureturing-experiments/tree/6ac785d32ee961f37c5763e5e99c12454469cd9a/experiments/quantum-geometry/aether-direct-emission)

带物质源的四标架约化给出相容初值的局部演化。约化方程含违反约束的超光速分支。对同一规范、同一坐标域内的光滑约束解，这一分支可由局部微分恒等式消去，两个解在初值相同区域的度规因果域内一致。平直真空上线性曲率、类时向量的导数及双物种物质场可以用紧支撑试验函数读出。度规源与向量源的联合 Ward 恒等式传播受迫约束，先进与推迟响应均受度规锥约束，因此类空分离的线性读数有零自由对易子。[局部初值与约束因果域](https://github.com/the-omega-institute/trureturing-experiments/tree/271e6ef842879e04ef58369f7a28cd446372f881/experiments/quantum-geometry/aether-cauchy) [自由 Peierls 括号](https://github.com/the-omega-institute/trureturing-experiments/tree/4d745dd08905fe795e489b7bd6da075488278d92/experiments/quantum-geometry/aether-peierls)

线性读数仍依赖所选背景。为构造关系读数，可以加入一支动力学钟和三支标尺，合记为 $Y$。在 $Y$ 保持定向可逆的坐标域内，用 $\int f(y)\Phi(Y^{-1}(y))\,d^4y$ 读出一个物质分量。钟和标尺在选定的平直真空上可以有零背景应力。若参考作用量只有一阶梯度、具有参考场平移与空间旋转对称性，而且法向时间动能为正，那么在这个零应力背景上，只要纯类时向量理论的 Friedmann 分母因子 $2+3c_2>0$，足够长波的标量模态便有负动能方向。改取 $c_2=-2$ 等耦合后，具体的钟尺模型在每个非零平直波数上有正的约化二次哈密顿量，且其光滑约束演化在共同的局部坐标域内服从度规因果域。 [物质坐标读数](https://github.com/the-omega-institute/trureturing-experiments/tree/409e7cf9e6cf534392efc425a28826e4f8789ea0/experiments/quantum-geometry/aether-reference) [长波标量障碍](https://github.com/the-omega-institute/trureturing-experiments/tree/7b4add572e2aa88be71d41259cf3f89e5479977b/experiments/quantum-geometry/aether-reference-nogo) [正能量参数](https://github.com/the-omega-institute/trureturing-experiments/tree/7cb3cbb364af82ec082f78495dea6dd671945b75/experiments/quantum-geometry/aether-stable-reference) [局部约束演化](https://github.com/the-omega-institute/trureturing-experiments/tree/b973f043c49a935e3f574893ac5383e857fb0982/experiments/quantum-geometry/aether-retuned-cauchy)

在这个参数分支上，变化 $Y$ 时必须同时改变逆坐标图。由此得到的关系读数源满足 Ward 恒等式。若两个试验函数的支撑经 $Y$ 拉回后，在同一因果时空片上类空分离，其经典 Peierls 括号为零。在物质坐标中固定 $Y$，这种读数就是局部物质场。该规范的局部作用量允许把任意紧支撑源提升到协变方程，再把先进或推迟响应拉回物质坐标。 [关系 Peierls 括号](https://github.com/the-omega-institute/trureturing-experiments/tree/2d53ffcea52296a6b0e0924eab666fde2f745ef5/experiments/quantum-geometry/aether-relational-peierls) [物质坐标中的因果逆](https://github.com/the-omega-institute/trureturing-experiments/tree/f8c82da4eadfcce7c83c948520270d2529be6141/experiments/quantum-geometry/aether-material-gauge)

平直真空的正频分解给出自由 Fock 表示。未重标度的参考场位移协方差在小波数处可有 $O(k^{-2})$ 项，按三维动量测度仍然可积。若在空间剪切规范中单独取关系读数展开中的二次 Wick 项，其对易子含类空贡献。[自由真空](https://github.com/the-omega-institute/trureturing-experiments/tree/57074dab7ec80dab55d681994267af9303342467/experiments/quantum-geometry/aether-reference-fock) [孤立二次项的对易子](https://github.com/the-omega-institute/trureturing-experiments/tree/e4a36e4535ab150dc1805b92d5a7bd27764e5b41/experiments/quantum-geometry/aether-wick-dressing)

参考权重同时控制自由张量质量 $\mu_T^2=\eta a/M_P^2$。固定引力耦合并把 $\eta$ 减到零时，固定非零空间频带的等时物质剪切读数具有按 $\mu_T^{-2}$ 增长的真空方差。即使允许任意正常态，把这个读数的方差压在固定上界之内所需的最低自由激发能量也按 $\mu_T^{-2}$ 增长，压缩态达到同阶的精确首项。时空试验函数有较细的判据。其横向投影在极限标尺色散壳上消失，当且仅当弱参考极限的方差有界。可以用紧支撑的时间滤波消去标尺贡献，并保留有限的类时向量响应。 [等时剪切](https://github.com/the-omega-institute/trureturing-experiments/tree/8a7cd7e6dcffa0788da93fdd2e69edc0f5244851/experiments/quantum-geometry/aether-reference-decoupling) [压缩代价](https://github.com/the-omega-institute/trureturing-experiments/tree/fad43cdb0f3d287395a80172df85e2f820126eca/experiments/quantum-geometry/aether-shear-squeezing) [时空剪切](https://github.com/the-omega-institute/trureturing-experiments/tree/617e4620031cb3f0234216a3b370268ccd22811b/experiments/quantum-geometry/aether-shear-time-filter)

为比较这个平直模型与广义相对论的均匀演化，令尺度因子为 $b$，取与均匀切片对齐的类时向量及随动标尺。记时钟沿单位法向的速率为 $\tau>0$。钟场的位移对称性给出守恒荷 $Q=\eta b^3(\tau-1)$。对正能量的平直参数组，均匀的 时移约束变成
$$
\rho_m+6M_P^2 H^2+\rho_R=\frac{\eta}{2}(1-\tau^2)<\frac{\eta}{2},
$$
其中 $\rho_m$ 是非负物质密度，$\rho_R$ 是标尺应变能量密度。原来的双分量物质场可以给出任意接近密度上界的局部反弹初值。固定引力系数而减小参考权重 $\eta$ 时，容许的正密度和膨胀率随之消失。 [均匀约束与反弹](https://github.com/the-omega-institute/trureturing-experiments/tree/3d5ff7610ee3134dabda545c80d32f7e36039c59/experiments/quantum-geometry/aether-flrw-cap)

同一组耦合在局部静态测量中给出另一种极限。对线性点质量源，固定正距离或正冲量参数，令 $\eta\to0$ 后，静态势趋于 $-G_N M/r$，光线偏折趋于 $-4G_N M/b$，其中 $G_N=1/(4\pi M_P^2)$。在有限参考权重下，两种响应在远处均呈指数衰减和符号交替。因此，局部静态测量可以得到一致的牛顿常数，同时均匀正密度分支仍受上述约束。 [静态势的约束解](https://github.com/the-omega-institute/trureturing-experiments/tree/b266900dbbdcdb068111a64f6b18d825d66754fa/experiments/quantum-geometry/aether-screened-static) [弱场偏折](https://github.com/the-omega-institute/trureturing-experiments/tree/9036948eb7116886a71a4ae8c1b9ed01014b14a8/experiments/quantum-geometry/aether-static-lensing)

将类时向量的膨胀率加入参考作用量后，在固定钟荷下消去钟速得到约化的均匀膨胀系数。钟与膨胀率混合的二次项在平直标量约束中产生同一个系数。对给定度规、钟和标尺速度，显式消去时移和位移振幅 能检验这一机制的动能符号。 [膨胀耦合与相同的约化系数](https://github.com/the-omega-institute/trureturing-experiments/tree/03d698bf8dbc7973ae45b72be80773865ea7bab8/experiments/quantum-geometry/aether-expansion-mixing)

::: {.proposition #prop-ch39-world-clock-expansion-negative-kinetic title="正的均匀膨胀系数给出负的约束标量动能" lean="D5/S3/Geometry/Lorentz/ClockExpansionScalarKinetic.negative_constrained_kinetic"}
取 $m,\Delta,h_0,D,k>0$ 及实系数 $A,h_R,\alpha$，满足
$\left|\frac23m(A-D)\right|k^2<h_R$。设 $v,u,w$ 为度规、标尺和钟的速度，$n,S$ 为两个辅助振幅，$\mathcal K=3v-kS$。对二次型
$$
L=\frac m3[A(kS)^2-D\mathcal K^2]
 +\frac12\left[m\Delta k^2n^2+h_0(w-n+\alpha\mathcal K)^2+h_R(u-S)^2\right],
$$
固定 $(v,u,w)=(1,0,-3\alpha)$ 后，$(n,S)$ 有唯一极小点。设 $d=m\Delta k^2$，$\Gamma=h_R+\tfrac23m(A-D)k^2+\frac{h_0d(\alpha k)^2}{h_0+d}$，极小值为 $-3mD-(2mDk)^2/(2\Gamma)<-3mD$。
:::

::: proof
选定速度使钟的残差在 $n=S=0$ 时消失。先对时移振幅配方得到正系数 $h_0+d$，再对位移振幅配方得到 $\Gamma>0$。两个平方同时为零确定唯一极小点，正膨胀系数与非零波数给出严格的负修正。完整证明由 Lean 内核检查。
:::

也可以让标尺时间扰动耦合到类时向量的加速度。在一个饱和算例中，关闭钟的空间梯度可使标量动能矩阵为正，但标尺方向的势能消失。横向色散的前沿速度低于度规光速，而局部涡量的 Peierls 配对仍有类空尾项。去掉先进与推迟解共有的瞬时响应后，这一尾项仍然存在。原作用量还允许任意接近平直背景的均匀压缩解，其横向约化哈密顿量在每个非零波数有负动能方向。 [饱和算例](https://github.com/the-omega-institute/trureturing-experiments/tree/40ea8a6c23c85fd49d8b879b5428be19a7d2d92d/experiments/quantum-geometry/aether-acceleration-degenerate) [横向因果反例](https://github.com/the-omega-institute/trureturing-experiments/tree/734fd72a9bd0fc26877c94f48edeea71ff90c1bc/experiments/quantum-geometry/aether-saturated-locality) [邻近压缩解](https://github.com/the-omega-institute/trureturing-experiments/tree/03cd1545d6cb106bcd3f2687d4faa342ebbe03ca/experiments/quantum-geometry/aether-strained-acceleration)

物质坐标规范把相互作用的第一步化为平直真空局部场的收缩。对张量自能图中两条带导数的物质线，分离顶点的时序乘积可延拓至重合点，尺度度数至多为八。在四维，相同尺度界下的延拓之差是至多四阶的局部接触项。完整的相互作用关系算符及其交换性质仍是开放问题。 [两顶点的延拓](https://github.com/the-omega-institute/trureturing-experiments/tree/516b5e6575831553485f2bad1571d5e1262c0254/experiments/quantum-geometry/aether-two-vertex)

在自由物质真空中，度规和类时向量的联合 Ward 恒等式在每个两粒子壳上成立。零总空间动量时，重—轻态对度规动量密度 $T^{0i}$ 和向量流 $J_i$ 有相同的非零振幅。对给定的双分量算例，在外部能量 $\Omega=3$ 处两者的空间对角谱密度均为 $13\sqrt{13}/(18432\pi)$。联合收缩 $\Omega(T^{0i}-J_i)$ 逐态消去这条谱切。接触项只产生动量多项式，谱切的非零间断因而提供了独立检验。 [联合 Ward 恒等式与精确回放](https://github.com/the-omega-institute/trureturing-experiments/tree/4a4174086e429c958cdd57bc693fe49675c1931f/experiments/quantum-geometry/aether-joint-matter-ward)

在紧致欧氏模型中，热核减除给出包含重合点项的源恒等式。平直洛伦兹模型可用共同的质量平方平移配对调节物质圈。在去除调节器时，局部接触项可以保持联合 Ward 恒等式和正频谱切，所得推迟核仍支撑在度规因果锥内。这给出了平直背景上外部度规源和向量源的二次响应。 [欧氏行列式](https://github.com/the-omega-institute/trureturing-experiments/tree/f407ac5db616f40bf9ed96317da00986ec858fb2/experiments/quantum-geometry/aether-matter-contact-ward) [平直因果延拓](https://github.com/the-omega-institute/trureturing-experiments/tree/8c9bc40f317a6d7cca343f70c9aada68643d43be/experiments/quantum-geometry/aether-lorentzian-ward)

在固定非零共同半径 $r$ 上，对零总空间动量的谱权重乘以 $\Omega^2$ 后求和，可以直接读出质量平方矩阵与梯度矩阵的对易子。对易子非零时，度规和向量流组成的动量源谱块秩为三，零空间由 $(x,-x)$ 组成。这个结论针对积分前的径向谱测度。 [有限物种的能量加权谱矩](https://github.com/the-omega-institute/trureturing-experiments/tree/770a46c12cddcd5ba467ba31f2b9f4dfc8010b30/experiments/quantum-geometry/aether-rest-cut-moment)

::: {.proposition #prop-ch39-world-two-species-rest-moment-decay title="双物种的归一化静止谱矩严格递减" lean="D5/S3/Geometry/Lorentz/RestCutMoment.strictly_decreasing_moment"}
在空间梯度矩阵 $C=\operatorname{diag}(c_a,c_b)$ 的本征基中，取 $c_a,c_b>0$。设实对称质量平方矩阵 $M^2$ 的首个对角元和行列式均为正，且 $\mathscr J=(M^2)_{12}(c_b-c_a)\ne0$。对任意平方半径 $0\le s<t$，有
$$
0<\frac{2\mathscr J^2}{\sqrt{\det(M^2+tC)}}<
 \frac{2\mathscr J^2}{\sqrt{\det(M^2+sC)}}.
$$
:::

::: proof
质量矩阵的两个主子式条件保证第二个对角元也为正。随平方半径增大，行列式中的两个对角因子均为正且严格增大，非对角元的平方保持固定。因而两处行列式均为正，取倒数平方根时不等号反向。完整证明由 Lean 内核检查。
:::

可以用物质对的谱权重检验这个张量模需要多少动量才允许衰变。固定总空间动量 $K$ 时，两粒子能量的最小值决定谱连续区的下沿。对这组不对易的质量平方矩阵和空间梯度矩阵，重—轻通道的最小值须在两支群速度相等处求取。轻模有一段径向负曲率，但等群速度把重模限制在足以补偿这段负曲率的范围内。

::: {.proposition #prop-ch39-world-moving-matter-stationary-curvature title="重—轻驻点处的总径向曲率为正" lean="D5/S3/Geometry/Lorentz/MovingMatterThreshold.stationary_split_nondegenerate"}
令 $t=r^2-13/16$，重模和轻模能量 $E_H(r),E_L(r)$ 分别为 $5/2+t/2\pm\sqrt{t^2+36}/4$ 的正平方根。轻模在 $r=0$ 处有 $E_L''(0)>0$，在 $r=\sqrt{85/16}$ 处有 $E_L''(r)<0$。对任意 $p\ge0$ 和实数 $q$，若 $E_H'(p)=E_L'(q)$，则 $E_H''(p)+E_L''(q)>0$。
:::

::: proof
轻模群速度始终低于 $11/20$。重模群速度严格递增，达到这一上界之前，重模曲率大于 $1/6$。轻模曲率始终大于 $-1/6$。证明把色散根式有理化，再以多项式的正系数核验这些严格界。完整证明由 Lean 内核检查。
:::

同一平直真空下，直接顶点在自由张量能壳上依次开启轻—轻、重—轻、重—重三个通道，阈值动量分别约为 $2.00593$、$3.81467$、$6.04618$。首次开启时，两轻模等分动量。阈值处的两粒子动量共线，横向无迹极化使顶点为零，首项谱权重随超出阈值的动量按 $5/2$ 次幂增长。完整重整化张量极点的位置仍待求。 [零空间动量的混合谱](https://github.com/the-omega-institute/trureturing-experiments/tree/cec42fe4f037d8f25ccdbd63d76e2f7a6fdddbde/experiments/quantum-geometry/aether-mixed-cut) [运动重—轻通道](https://github.com/the-omega-institute/trureturing-experiments/tree/54de26a24154825d9ad5020b61cde4f2c8842adf/experiments/quantum-geometry/aether-moving-cut) [三个物质通道](https://github.com/the-omega-institute/trureturing-experiments/tree/5e6e5669b4119da71dd6379ff198f32bd9cebdfe/experiments/quantum-geometry/aether-diagonal-cut)

这项谱检验也适用于物理自旋一模。在 $c_{13}=0$ 的平直双分量模型中，该模有纯横向类时向量代表，速度为 $1/\sqrt2$。重—轻谱切在唯一的动量 $8<K_*<9$ 处开启，高于阈值时谱权重严格为正，首项正比于 $(K-K_*)^{3/2}$。在最小能量的共线构型附近，横向流振幅随横向动量一次消失。张量振幅在对应构型上二次消失。这一区别给出了两种开启幂次。 [自旋一模的物理顶点](https://github.com/the-omega-institute/trureturing-experiments/tree/ea69873fdbb10e15d35e8dd837d0c56abb3a4f99/experiments/quantum-geometry/aether-spin-one-cut) [首次开启的精确区间与回放](https://github.com/the-omega-institute/trureturing-experiments/tree/0bcf326583ddeff057f627a3a2d8dbdb8aa0d835/experiments/quantum-geometry/aether-spin-one-onset) 端点比较采用相同的重、轻色散关系。当 $1\le p\le2$ 时，$E_H(p)+E_L(8-p)>\sqrt{32}$。试探分配 $(2,7)$ 则给出 $E_H(2)+E_L(7)<\sqrt{81/2}$。阈值左端的最小分配位于该区间。 [Lean 验证的两端能量比较](lean:D5/S3/Geometry/Lorentz/SpinOneMatterEndpoints.endpoint_bounds)

固定总动量 $K=20$ 时，把高斯物质响应代入横向引力方程并消去位移约束，可以把推迟传播子延拓过物质谱切。弱耦合极点的虚部在首阶为 $-g\rho_{AA}(\omega_0,K)/(4\omega_0)$，其中 $g=M_P^{-2}$、$\omega_0=10\sqrt2$，$\rho_{AA}$ 是规范归一化的横向波源谱密度。实局部项会改变实频移。在自由频率恰好等于重—轻阈值时，轻—轻通道已经给出衰减。延拓过轻—轻谱切后，重—轻阈值的两张解析分支上各有一个局部极点，位置在 $g^{5/2}$ 阶开始分离。 此处的极点来自高斯物质响应的重求和，动力学引力圈和完整相互作用极点仍是开放问题。 [平直模型的弱耦合共振](https://github.com/the-omega-institute/trureturing-experiments/tree/d5959c1040390d65ace4072c767b651d1505bfd1/experiments/quantum-geometry/aether-spin-one-resonance) [重—轻阈值的两个极点](https://github.com/the-omega-institute/trureturing-experiments/tree/0ab5739f3ad78d7262dcbc40362ffdc7c491880e/experiments/quantum-geometry/aether-spin-one-threshold-sheets) 在重—轻阈值附近取平滑频率窗口，固定小正耦合后，推迟响应的晚时首项为非零系数乘 $e^{-iFt}t^{-5/2}$，其中 $F$ 为自由阈值能量。频率窗口使该项可以和其他谱端点分别测量。 [阈值频率窗口的晚时尾项](https://github.com/the-omega-institute/trureturing-experiments/tree/400277ca0c1b5a49b72fc6ec2afd2a18a6532ee7/experiments/quantum-geometry/aether-spin-one-threshold-tail)

沿自由自旋一色散线 $\Omega=K/\sqrt2$，大动量下轻—轻谱权重以 $3K^4/(1280\pi)$ 为首项，重—轻权重趋于有限正值。实部还有 $K^4\log K^2$ 项。在原来的有质量双分量模型中，固定小正数 $\lambda=gK^2\log(K^2/\mu^2)$ 后，邻近自由波的极点相对宽度按 $1/\log(K^2/\mu^2)$ 衰减。保留横向位移的高斯重求和还有一个较高频率的简单极点，位于物理上半平面，波动分量非零。这一增长模态限制了该重求和模型的稳定性。 [大动量谱权重](https://github.com/the-omega-institute/trureturing-experiments/tree/faa2972b65457c1037ebfd9673be84aa76408551/experiments/quantum-geometry/aether-spin-one-uv) [有质量模型的对数色散](https://github.com/the-omega-institute/trureturing-experiments/tree/14f183e09c8356a51e797ab813856b6d68b5afe4/experiments/quantum-geometry/aether-spin-one-massive-dispersion) [上半平面极点](https://github.com/the-omega-institute/trureturing-experiments/tree/c953171137ff17e9da727ea5f18eb58afb6c7525/experiments/quantum-geometry/aether-spin-one-upper-plane)

固定非零空间动量时，截断物质谱可以用正哈密顿量的振子浴实现。两种物质在大能量处给出线性独立的源方向。消去位移后，只要裸动能非负且耦合 $g>0$ 与源归一化固定，波动逆响应的低频欧氏斜率至少按 $gK^2\log(\Lambda/\mu)/[240\pi^2(1+3\sqrt3)]$ 增长。调整静态混合无法消去这一项，静态调准的正哈密顿量在零频达到其首项。 [正截断模型与归一化下界](https://github.com/the-omega-institute/trureturing-experiments/tree/2626ecc6030c0ecc96c26a17d6ae99d4e4662967/experiments/quantum-geometry/aether-spin-one-cutoff)

若令耦合按 $\log(\Lambda/\mu)^{-1}$ 减小，静态调准模型在每个固定 $K>0$ 的极限逆响应有 $-\ell^2 z^2 K^2$ 惯性项。把该极限拼成空间响应后，推迟旋度的右时间导数在非零空间距离处含有 Yukawa 尾项，因而超出度规因果锥。相同低频系数 $\ell^2$ 可以由局域耦合实现。在平直真空引入质量 $M$ 的轴矢量，将它沿类时向量的导数与类时向量的旋度耦合。$c_{13}=0$ 时，局部旋度源使度规的横向位移约束保持齐次。约化后的正能系统给出 $\ell^2=\kappa^2/M^2$，其中 $\kappa$ 是规范归一化耦合。只要 $\kappa^2\le(1-c_A^2)(1-c_X^2)$，线性旋度的推迟核局限于度规因果锥内，相应的自由量子对易子在类空间隔处消失。 [截断极限中的旋度尾项](https://github.com/the-omega-institute/trureturing-experiments/tree/8a9230125397061679330a6b894b775ad92b8b41/experiments/quantum-geometry/aether-spin-one-cutoff-running) [局域媒介与能流估计](https://github.com/the-omega-institute/trureturing-experiments/tree/fc7cf11df8a0bb60a418ca442f1d1939145d190d/experiments/quantum-geometry/aether-spin-one-causal-mediator) [协变旋度耦合与位移约束](https://github.com/the-omega-institute/trureturing-experiments/tree/1676a3e4c122e74f1964d9b50756de189e0cf4f6/experiments/quantum-geometry/aether-spin-one-covariant-mediator)

多个独立媒介共用同一个光锥约束。记原波速为 $c_A$、各媒介速率为 $c_j<1$，则 $\sum_j\kappa_j^2/(1-c_j^2)\le1-c_A^2$ 恰好排除超度规的横向特征速度。若所有质量 $M_j\ge M_*>0$，低频系数 $\sum_j\kappa_j^2/M_j^2$ 至多为 $(1-c_A^2)/M_*^2$，与媒介个数无关。因此，在这类线性局域模型中，保持非零系数时不能把所有媒介都移到任意高的质量。 [多媒介光锥界与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/1c3d394be668a9020913e5a198d7bab310acad61/experiments/quantum-geometry/aether-spin-one-mediator-budget)

斜率下界来自一个加权方差。对波动与位移的二阶逆响应矩阵，消去位移所得舒尔补的斜率，等于在静态消元方向上取原矩阵的斜率二次型。两种源方向的加权平方和在其加权均值处达到最小，两方向不同时，这个最小值仍严格为正。 [Lean 验证的斜率公式与方差下界](lean:D5/S3/Geometry/Lorentz/TransverseSchurSlope.sharp_schur_slope)

连续媒介也服从同一个约束。设 $\nu$ 是质量平方与速率平方上的非负耦合平方测度，且其总质量有限。局部旋度的推迟核留在度规因果锥内，当且仅当 $\int d\nu/(1-c^2)\le1-c_A^2$。固定 $K>0$，若这类媒介要匹配随能量截断 $\Lambda$ 一起扩展的高能谱切，所需耦合平方总量按 $g\Lambda^2$ 增长，因此必须有 $g=O(\Lambda^{-2})$。这比得到有限惯性系数的对数调节更强。[连续媒介的光锥判据](https://github.com/the-omega-institute/trureturing-experiments/tree/7144db644ef0364ed42a0b81e50e1c0f7cac72c0/experiments/quantum-geometry/aether-spin-one-mediator-continuum-cone) [高能频带的谱匹配下界](https://github.com/the-omega-institute/trureturing-experiments/tree/98ada52a9f50f0a4d7fbb7e7f3423b6f24b12868/experiments/quantum-geometry/aether-spin-one-mediator-spectral-window)

在两处固定动量上也可以检验是否存在共同的局域媒介。把逆响应谱切除以 $2\pi K^2\Omega^2$，取所得平方频率测度的分位数。对 $A=K_1^2<B=K_2^2$，用同一分位配对的 $x,y$ 给出 $c^2=(y-x)/(B-A)$ 与 $m^2=(Bx-Ay)/(B-A)$。若存在满足 $m^2>0$、$0<c^2<1$ 的配对，共分位配对也满足这些严格条件，并使因果耦合开销最小。这个检验解决两处谱的共同实现问题。在原物质谱中，混合电流在静止极限仍有正的吸收权重，因此旋度耦合媒介要在接近零动量时匹配固定频带，还需要 $g(K)=O(K^2)$。 [两处谱的构造](https://github.com/the-omega-institute/trureturing-experiments/tree/dcf426d3bc2764d42121aaedcf817aa0102b4bc6/experiments/quantum-geometry/aether-spin-one-mediator-two-momenta) [严格分位数排序](lean:D5/S3/Analytic/Probability/StrictQuantileCoupling.quantile_strict_ae) [近零动量的吸收权重](https://github.com/the-omega-institute/trureturing-experiments/tree/f6ed358b8627dd6f73531be34c142e35551ed0af/experiments/quantum-geometry/aether-spin-one-mediator-small-momentum)

第三处动量给出额外约束。同一媒介的平方频率随 $K^2$ 仿射变化，所以中间谱必须来自某个端点配对的仿射插值。可以构造三个谱，使每一对都满足因果开销，中央谱也通过端点给出的凸序界，但共用一个媒介时，按三处误差加权得到的最小 $W_1$ 误差仍为 $1/8$。小的平滑卷积后，这个差距仍为正。 [三处谱匹配的反例](https://github.com/the-omega-institute/trureturing-experiments/tree/e04d69415b89d3141818627bb31795ef36726fd8/experiments/quantum-geometry/three-momentum-mediator-bath)

把极性媒介耦合到类时向量的加速度，规范波动的逆响应在静止时也可有谱权重。标量约束随之给出独立检验。在平直真空，正能要求 $\sum_j\beta_j^2/M_j^2\le(2-c_{14})/c_{14}$。这个反质量矩也控制横向吸收的加权谱矩，所以在固定非零动量匹配逐渐扩展的高能带仍要求至少按对数减弱耦合。在稳定范围内，消去度规约束后，各自旋扇区的瞬时项和低空间矩相消。加速度、剪切、膨胀和旋度的联合推迟响应由此保留度规因果锥支撑，平直二次模型中的自由对易子在类空间隔处消失。 [加速度耦合的标量条件](https://github.com/the-omega-institute/trureturing-experiments/tree/354c8a0057ed81a3dcdb20db7943e129ccde9525/experiments/quantum-geometry/aether-spin-one-acceleration-mediator) [谱矩上界](https://github.com/the-omega-institute/trureturing-experiments/tree/38813ccf13bd168e1dd7bd32dc56619a99b5ff90/experiments/quantum-geometry/aether-spin-one-acceleration-scalar-budget) [类时向量一阶导数的联合响应](https://github.com/the-omega-institute/trureturing-experiments/tree/56de8cf34d6e86c60253bc5fd5ed04800cd07f77/experiments/quantum-geometry/aether-gradient-joint)

非零媒介背景检验了这项平直结论的适用范围。取一个任意小的齐次空间极化 $x$，原投影梯度能量使平行极化方向传播的张量特征速度平方变成 $1+c_X^2 x^2/M_P^2$。用投影外微分和散度的平方替代原动能，平直二次泛函保持相同，两种张量极化恢复度规特征。这个结论来自冻结背景下的主符号，若其余裸波速严格低于光速，足够小的媒介背景也让其余物理特征速度一致低于光速。这个结论来自冻结背景下的主符号。 [齐次背景反例](https://github.com/the-omega-institute/trureturing-experiments/tree/3d71a8e0273fcc8fce96dc56be387ddc14dfeccf/experiments/quantum-geometry/aether-mediator-curved-tensor) [修正后的张量主符号](https://github.com/the-omega-institute/trureturing-experiments/tree/6f6ee94d11babfcf97335d9e369f82506dfdf1d4/experiments/quantum-geometry/aether-mediator-tensor-principal-repair) [小背景下的物理特征速度](https://github.com/the-omega-institute/trureturing-experiments/tree/c49f86db880bf74b714e52e4eed122f4f9aaa8a3/experiments/quantum-geometry/aether-modified-mediator-small-background-cones)

波速间隙还给出了局部演化的条件。把两种辅助坐标波速放在非张量物理模的速度上界与光速之间，规范固定后的一阶系统仍有正定的能量估计。导数约束随类时向量流输运，度规约束则给出规范波所需的初值。有限媒介模型由此能在小背景的度规类空切片上作局部 Sobolev 演化。两个光滑解若在一片初始区域给出相同的几何数据，且比较点的整个向后度规因果域留在共同坐标邻域内，它们在该域上给出相同的局部几何。 [有限媒介的局部初值问题](https://github.com/the-omega-institute/trureturing-experiments/tree/98c53bf4abb27bea0be490741552f096e3c9c13c/experiments/quantum-geometry/aether-modified-mediator-cauchy) [局部度规因果域](https://github.com/the-omega-institute/trureturing-experiments/tree/9b0c0fd30f3e6e66557fac62a190051a4b16e516/experiments/quantum-geometry/aether-modified-mediator-metric-domain)

在带标记的平直三维环面上，局部演化还需要相容的周期初值。平移对称性使线性扰动能否来自精确解族受到四个二阶积分约束（Taub 荷）的限制。一支以正频率 $\omega$ 传播的横向媒介行波具有正二次能量 $H_T$，其空间荷按所取平移约定为 $P_i=-k_i H_T/\omega$。齐次体积速度能消去能量荷，空间荷仍须独立消去。等能量的反向波给出驻波。对一个显式驻波，先解去掉空间平均值的周期椭圆方程，反射对称性消去平均动量约束，再用平均哈密顿约束中的简单根调节体积速度。这给出一族精确周期初值，驻波与体积扰动是其一阶变分。 [四个周期 Taub 荷](https://github.com/the-omega-institute/trureturing-experiments/tree/f1d0c4626d871794d7a739d23174e6789af9c417/experiments/quantum-geometry/periodic-taub-spin-one) [驻波的精确约束构造](https://github.com/the-omega-institute/trureturing-experiments/tree/8898c1ae0a7a5c8d2ec24698fe83d63dc07886de/experiments/quantum-geometry/standing-mediator-constraints)

轴对称曲环面仍有三个平移 Taub 荷，但背景体积速度非零，空间平均哈密顿约束可在线性阶直接求解。对满足线性约束的光滑初值，成为光滑周期精确初值族的切向量，当且仅当三个二次平移荷同时为零。先用椭圆方程解去非零频率的约束，再在扰动实际打破的平移方向上求解剩余有限维方程。无穷小作用仍固定该扰动的那些平移方向，自动满足相应的平均动量约束。两个没有共同反演中心的谐波也能彼此抵消平移荷，单个带非零荷的行波则无法延拓。 [曲轴对称环面的平移 Taub 判据](https://github.com/the-omega-institute/trureturing-experiments/tree/e8184f987e48f6d0d80c40b71b7c70778028a68a/experiments/quantum-geometry/curved-translation-taub)

把正密度尘埃引入同一曲环面时，约束同时看见参照的能量与动量。取尘埃幅度 $a>0$，把坐标静质量与动量密度分别写成 $a\mu$ 和 $a\mu r_i$。正能支的法向能量密度为 $a\mu\sqrt{1+|r|_\gamma^2}$。若三个平均动量为零，曲背景的约束逆给出随 $a$ 光滑变化的精确初值，在固定齐次剪切的构造中，平均膨胀的一阶变化计入这项相对论能量。若有非零平均动量，原几何与场的总平移生成元从二次项起计，故至少需要 $\sqrt a$ 量级的扰动。可选横向媒介波提供反向二次荷，并调节三个独立方向，使精确初值达到这一量级。 [带引力耦合的尘埃初值](https://github.com/the-omega-institute/trureturing-experiments/tree/b32a167405871266b2c128abf899f57713e2bc76/experiments/quantum-geometry/curved-dust)

有正声速的物质参照可以延拓为局部经典解。取压强 $p=w\rho_{\mathrm f}$，其中 $0<w<1$ 固定。给定正的法向能量和平均为零的坐标动量，若动量模与能量之比一致小于一，可反解出正密度及类时流速，再求解精确周期约束。欧拉方程的正能量与几何一阶系统共用初始时间方向。两个系统之间只通过低阶项耦合，因此两支特征速度重合时仍可作局部演化。由流线运输三个空间标记，并沿流线累积固有时，得到一片物质坐标。用归一化对数密度可让小正振幅的解共用一个局部时间区间。 [正声速物质参照的局部演化](https://github.com/the-omega-institute/trureturing-experiments/tree/4d85ed0de57fc81dbe33f2492a5cf15106edd6db/experiments/quantum-geometry/pressure-reference)

尘埃的零声速极限需要另作检验。在相同导数阶数下计量密度和流速时，尘埃的纵向输运有 Jordan 块。让流速多保留一阶导数，在输运速度与各波支隔开时可得到冻结能量估计。当物质沿标量波传播方向的漂移速度达到 $c_s=\sqrt7/5$ 时，标量波向尘埃速度的驱动有一个非零的规范不变系数。加入密度对标量波的反馈以后，满足导数辅助关系的冻结谐和系统中出现实增长率与波数立方根同阶的分支。固定小的正物质振幅，并将漂移速度保持在 $c_s$。若让声速 $c_f$ 随波数 $k$ 下降，记 $\sigma=(1-c_s^2)c_f k^{2/3}$。在固定 $\sigma$ 的极限里，缩放后的频移满足 $z^3+\sigma^2z-i\kappa_0=0$，其中 $\kappa_0>0$ 来自密度反馈。当且仅当 $4\sigma^6<27\kappa_0^2$ 时，最大的实部为正。等号处有重根。在保留相反传播标量支的四次模型中，它分裂出实部为正的频移，其极限为 $\sqrt{\kappa_0/(6c_s)}$。对完整冻结系统，是否有更高的 $k^{1/6}$ 量级增长，取决于次阶对角系数的组合，尚待计算。 这一分支在有限频率下能否同时满足全部物理约束仍需证明。 [冻结输运与标量共振](https://github.com/the-omega-institute/trureturing-experiments/tree/99cf05f5415c075e0236ddbebc88cfb1f36717a3/experiments/quantum-geometry/dust-characteristics) [带密度反馈的立方根增长](https://github.com/the-omega-institute/trureturing-experiments/tree/0107921638d07a97b46d7f784076994cead49016/experiments/quantum-geometry/dust-spectral) [冷压力截止](https://github.com/the-omega-institute/trureturing-experiments/tree/a124c10149dc351a78dab8fe208b60d9dc7ca750/experiments/quantum-geometry/cold-pressure) [Lean 验证的极限根实部锐界](lean:D5/S3/Quantum/Analysis/NullConeGravity/PressureResonanceGrowth.growth_max) [冷压力重根的分裂](https://github.com/the-omega-institute/trureturing-experiments/tree/74ee2439e4395e224e0193e6f91705ba4fecba7d/experiments/quantum-geometry/cold-pressure-double-root)

沿真实正压参照的初始标量射线，两种速度的重合是横截的。在调谐的旋转流初值上，流体物理速度的时间导数在冷初值联合极限中为 $9\sqrt7 K_0/125$，此处 $K_0>0$ 是真空的平均膨胀率，标量波速的一阶物理变化为零。若三振幅输运模型的相对速度随时间简单过零，频率相关的能量变量给出有限时间的多项式传播界。若物质密度系数有正下界，且压力剖面的相对变化率有界或其平方只有有限个单调区间，该估计覆盖有界冷压力尺度及重根阈值。在这些条件下，时间变系数模型还允许压力参数独立于波数变化，传播仍有一致的多项式界，并能定量收敛到冷系统。在空间圆周上的无压三场模型中，若相对速度在共同切片上横截过零，则只有有限的 Sobolev 导数损失。对非特征交叉图，也可沿与该图平行的切片得到同类估计。完整冷时空的微局部约化与全部物理约束的传播仍待证明。 [引力耦合初值上的速度差](https://github.com/the-omega-institute/trureturing-experiments/tree/608a3466c4bb6d109ee730fa9e15a0fdbd76e4b2/experiments/quantum-geometry/initial-drift-detuning) [冷压力尺度的穿越估计](https://github.com/the-omega-institute/trureturing-experiments/tree/bea15b10aa12455f15c2a72af36bcc5f22f7d3de/experiments/quantum-geometry/drift-crossing) [一致的零压力传播极限](https://github.com/the-omega-institute/trureturing-experiments/tree/7d129a00e4d7ff655568d3aee3e859bde6ad8d2d/experiments/quantum-geometry/drift-crossing) [变空间系数的穿越估计](https://github.com/the-omega-institute/trureturing-experiments/tree/8ea12e92c40bb0eb77499bbd483841e5e0accd84/experiments/quantum-geometry/spatial-crossing)

在满足有限模型小背景与波速间隙条件的解上，线性读数的紧支撑源若满足 Ward 恒等式，受迫规范约束便保持为零。推迟与先进响应之差给出 Peierls 括号。在物理波速间隙内改变彼此分离的辅助谐和规范波速，括号保持相同。度规类空分离使括号为零，因而线性正则对易关系代数中相应的读数对易。具体的关系读数还需要实际参照场。取四个彼此独立且无加速度耦合的有质量极性媒介 $X_A$，以 $g^{-1}(X_A,X_A)$ 作标量参照。用周期约束构造可得到一个精确背景，其四个参照场的微分在一小片上独立。第五个媒介 $Y$ 在背景上为零，此时标量 $g^{-1}(Y,X_0)$ 在固定参照值下的变分为 $g^{-1}(\delta Y,X_0)$。先在空间上涂抹因果核，再对其中一个时间变量求导，所得导数在等时处非零，故在这片参照坐标内可选两个光滑试验函数得到非零括号。 [有限模型的 Peierls 括号](https://github.com/the-omega-institute/trureturing-experiments/tree/a68bb1701e99e896dbd88749e69c27e962b4a627/experiments/quantum-geometry/mediator-peierls-bracket) [精确参照与非零关系配对](https://github.com/the-omega-institute/trureturing-experiments/tree/8438234d9ab625ac77bb66cc8fca08c871f46393/experiments/quantum-geometry/mediator-relational-labels)

在这个精确参照背景上，旁观场的传播锥由声学度规 $g_c=g+(1-c^2)u^\flat\otimes u^\flat$ 决定，其中 $0<c<1$。正定纤维上的波方程给出一个准自由 Hadamard 态。它的关系标量保留了声学零协向量的奇性，这些协向量对物理度规是类空的。因此该线性场的既定对易子与只允许物理度规零协向量的 Hadamard 条件不相容。声学切向量锥包含在物理度规锥内，故度规类空分离处仍然对易。 [关系标量的声学态](https://github.com/the-omega-institute/trureturing-experiments/tree/79c28b1b8efeebf85eb5fbdb0306e756a260e869/experiments/quantum-geometry/mediator-acoustic-hadamard)

在这片参照坐标内，自由旁观场的每个有限次 Wick 幂都可用光滑紧支撑试验函数涂抹。若要求一个点局域场保留给定 Wick 级数的所有真空粒子分量，无穷多个非零系数便会阻止其两点函数成为分布。把两个类空试验窗按尺度 $\epsilon$ 缩到同一点，正协方差至少按 $\epsilon^{-2}$ 增长。第 $n$ 个粒子分量于是给出 $\epsilon^{-2n}$ 阶的正贡献，任一固定的分布阶数都会被足够大的 $n$ 超过。固定非零角度的 Wick 有序相位即是一例。用有限分辨率的线性涂抹构造 Weyl 相位时，标定角取 $\epsilon$ 的固定倍数。单个相位在原 Fock 表示中弱收敛到标量，多个相位的联合关联则保留切空间中无质量声学场的协方差。 [无限 Wick 级数的局域障碍](https://github.com/the-omega-institute/trureturing-experiments/tree/8166cda149632af57a965769f89251e91a51915a/experiments/quantum-geometry/relational-wick-series) [有限分辨率的声学 Weyl 相位](https://github.com/the-omega-institute/trureturing-experiments/tree/9945c1ec8c703c29854a584da3df0f349c9e5574/experiments/quantum-geometry/relational-weyl-scaling)

当两个旁观场有不同的亚光速声锥时，它们的 Feynman 核可在重合处之外相乘。乘积在四维中与对数发散同阶。按相对于对角线的缩放取欧拉留数，平直单位标定给出 $-i/[4\pi^2 cd(c+d)]$。在上述曲背景上，关系坐标的局部雅可比与参照场的投影幅值共同给出这一留数的权重。在平直三速声学模型的三角图中，若在一条边上取两个时间导数，八个相对坐标中的总对角留数是 $1/[4\pi^2(c+d)(d+e)(e+c)]$。改动对应边上的有限二点接触项可改变这个系数。相互作用关系代数所需的规范归一条件仍待建立。 [曲背景的混合二点留数](https://github.com/the-omega-institute/trureturing-experiments/tree/2914f62b42d04721fad2426196df4748b6b5e993/experiments/quantum-geometry/relational-residue) [三速三角图](https://github.com/the-omega-institute/trureturing-experiments/tree/bf3a27ac69f638a2c9ed806fc9910957a421779d/experiments/quantum-geometry/mixed-triangle)

平直周期真空的线性化场还有一个会影响选态的齐次分量。空间度规的无迹平均值给出五个形状方向，周期微分同胚的一阶变化不能消去它们。每个方向都按自由粒子演化，其 Weyl 代数在任一固定非零时间步的剪切下都没有正则不动态。Lean 验证了这一步，条件是单位向量的 Weyl 系数在第一个参数趋零时对每个固定的第二参数连续。在类时向量与切片法向对齐且媒介为零的齐次扇区，非线性约束要求初始外曲率的一阶混合矩阵 $V$ 满足 $\operatorname{tr}V^2=(1+c_2)(\operatorname{tr}V)^2$。因此具有非零纯形状速度的线性数据无法延拓为平直真空附近的光滑周期精确解族。 [齐次形状与约束](https://github.com/the-omega-institute/trureturing-experiments/tree/651372029b46c46f938d3da65ab0a042b7afccda/experiments/quantum-geometry/torus-shape-stationarity) [Lean 验证的离散 Weyl 剪切障碍](lean:D5/S3/Quantum/Analysis/NullConeGravity/DiscreteWeylShear.no_stationary_regular_weyl_shear)

平直周期真空的非零模有独立的平稳性判据。设 $c_{13}=0$、$0<\alpha=c_{14}<2$、$c_2>0$，裸波速和媒介质量均为正。若 $K_{\min}$ 为最小非零动量，则正则平稳态存在的充要条件是 $\sum_j\beta_j^2/(M_j^2+c_j^2K_{\min}^2)<(2-\alpha)/\alpha$。严格低于阈值时，正能量的模式给出准自由基态。等号给出自由粒子型正则对，越界则出现双曲流，两者都排除任何非零时间步下的正则不动态。双曲情形由 Weyl 收缩障碍给出。取 $\alpha=1$、$\beta=3/4$、$M^2=c^2=1/2$，立方周期盒的临界边长为 $4\sqrt2\,\pi$。 [有限盒平稳态阈值](https://github.com/the-omega-institute/trureturing-experiments/tree/0d296ce3f65784ce24aa281eb221f595f65b9dc0/experiments/quantum-geometry/periodic-stationary) [Lean 验证的 Weyl 收缩障碍](lean:D5/S3/Quantum/Analysis/NullConeGravity/WeylContraction.no_regular_weyl_contraction)

同时保留齐次模和可能不稳定的低频模，也能构造完整的平直线性准自由态。有限个低频模用初始切片上的高斯态补足，贡献光滑核，并补足完整的对易子。当非张量模的裸波速都严格低于光速时，该对易子具有度规因果支撑。高频模的正频波前沿各个传播速度的零关系。同速模必须成组处理，速度相同的主项仍可带有不同的有限频移。媒介扰动、类时向量的旋度和投影空间曲率组成一组局部线性读数，合起来保留所有波前分支。在指数为 $(-1/2,-1/2,2)$ 的精确轴对称背景上，沿对称轴传播并在横向取平均的两个张量极化，在时间与轴向构成的圆柱上也有显式 Hadamard 态。其两点核由 Hankel 模与齐次模给出。 [平直真空的多速波前态](https://github.com/the-omega-institute/trureturing-experiments/tree/286b534d5cb72008dce2fcf2db8e42e7a8c4622f/experiments/quantum-geometry/flat-multicone) [曲率背景上的轴向张量态](https://github.com/the-omega-institute/trureturing-experiments/tree/348813f34f68da71c43d9b7a289cd24ae002556b/experiments/quantum-geometry/curved-axial-tensor)

这个轴对称 LRS 解的全线性物理代数也有一个正则纯准自由态。每个非零空间傅里叶模经规范和约束约化后有八对正则变量。齐次体积单调，可在齐次模中用体积条件消去一对变量，留下十一对。取类时向量与媒介的共同裸速为 $1/2$，三支传播速度的平方为 $1,7/25,1/4$，对应的秩为二、一、五。将大动量正频 Cauchy 数据从冻结的辅助过去辛输运到曲背景，可得到沿这三支传播锥的两点波前。共同速度的五维子空间须作整块输运。对满足 Peierls 支撑定理前提的紧支撑不变读数，对易子仍受物理度规的因果域约束。另取不同的类时向量与媒介裸速，可在同一曲几何上构造全环面的局部旋度读数态。其两点核由两个声锥的标量矩阵核作用横向拉普拉斯得到。一般曲背景的全耦合态和相互作用关系代数仍是开放问题。 [全线性代数的曲背景态](https://github.com/the-omega-institute/trureturing-experiments/tree/69e0f032487f33b4971d27bfce01b52899f77b37/experiments/quantum-geometry/curved-full-state) [局部旋度读数](https://github.com/the-omega-institute/trureturing-experiments/tree/8c3c84423fff34937382adf2cb12e6e453b43f9f/experiments/quantum-geometry/curved-curl-state)

对同一曲背景，消去 lapse 函数后的度规速度二次型有一个可达的下界。设 $s$ 为相对体积，$\rho$ 为物理空间频率，$y$ 为频率方向轴向分量的平方。决定下界的曲率比正比于 $(4-11y+8y^2)/\rho^2$。它的格点最大值由一个轴向或横向的基频取得。若三个坐标周期相同，$s^5<4$ 时横向给出最弱的下界，$s^5>4$ 时改由轴向给出，临界点两者并列。Lean 验证了格点极值。 [曲背景的速度二次型锐界](https://github.com/the-omega-institute/trureturing-experiments/tree/0f524fbd4901da23e5da8f3f98d76be32e435007/experiments/quantum-geometry/sharp-curved-kinetic) [Lean 验证的格点极值](lean:D5/S3/Quantum/Analysis/NullConeGravity/CurvedLatticeCoercivity.sharp_lattice_bound)

取最慢传播支的未来声学零协向量所生成的凸锥，可为紧支撑多项式核给出一个共同的波前条件，使普通 Wick 收缩封闭。在满足 Peierls 支撑定理前提的时间薄层上，紧支撑不变 Wick 读数在度规类空分离时对易。度规类空本身不足以保证分布涂抹存在。把媒介读数限制到最慢声锥的零图面，光滑逼近的真空方差呈对数发散，即使图面的共法向量对物理度规类空。对上述不同裸速的局部旋度，自由方程还允许把紧支撑 Wick 多项式等价地移入任一覆盖整个空间截面的柯西时间薄层。 [多声锥 Wick 乘积及奇异涂抹](https://github.com/the-omega-institute/trureturing-experiments/tree/21ebf54b3b8e1c09d34985cf6a9cbe73fb292273/experiments/quantum-geometry/multicone-wick) [局部旋度的自由时间片](https://github.com/the-omega-institute/trureturing-experiments/tree/35dd65ac997c2ac52bb753b105439da25fac0d5d/experiments/quantum-geometry/curved-wick-timeslice)

环面上的平移约束让关系读数需要一次额外的局域性检验。场的零总动量态之间，线性旋度插入的矩阵元为零。分别对两个局部二次读数取平移平均后，即使原来的支撑度规类空分离，平均算符也可能不对易。若引入理想静止的量子位置参照，并对场和参照施加联合的零总动量约束，固定相对位置的旋度读数保留原自由场的对易关系。参照取得有限自由质量时，锚定其瞬时位置的两个读数可在度规类空的相对时空窗口间产生非零的真空到双量子对易子矩阵元。改用同一固定时刻的参照位置可恢复原对易关系。采用正能的相对论色散后，参照的经典速度始终类时，有限质量的非零矩阵元仍然存在。把有限质量量子参照及其引力耦合一同纳入后，完整的关系对易子仍待构造。 [场平移平均的反例](https://github.com/the-omega-institute/trureturing-experiments/tree/77247934a8158259617a86b44b862d1c5f239456/experiments/quantum-geometry/translation-average-locality) [有限质量参照的反冲](https://github.com/the-omega-institute/trureturing-experiments/tree/e4079118398c887afe3d29d7ee608ec734202487/experiments/quantum-geometry/torus-reference-recoil) [类时相对论参照的反例](https://github.com/the-omega-institute/trureturing-experiments/tree/335550e6965add047ad2b296c52e8fecce32fa82/experiments/quantum-geometry/relativistic-reference)

在正声速的引力耦合参照上，可把标记写进作用量。三个物质标记拉回物质空间的体积形式，由此给出守恒粒子流。以几何类时向量的膨胀率为钟，配上三个随流运输的标记，便可在精确发展的背景上定义局部关系读数。满足 Ward 恒等式的紧支撑源有度规因果的 Peierls 括号。平均坐标动量为零的旋转流初值，仍可有非零的保体积重标记荷。 [物质标记作用量与重标记荷](https://github.com/the-omega-institute/trureturing-experiments/tree/019029860e400d18ae8fbcc5d50592b11d6d9632/experiments/quantum-geometry/material-action) [关系读数的因果括号](https://github.com/the-omega-institute/trureturing-experiments/tree/50aac1a5e85fa110131b30709f4c900ce8591e2d/experiments/quantum-geometry/pressure-peierls)

保留物质标记会限制正频量子态。在齐次共动的曲环面上，线性涡量随流线保持。对空间谐波 $n$，用标记梯度的非对角内积读出剪切。这个剪切与相应涡量的 Peierls 括号大小随 $n^2$ 增长。剪切的两点分布只能让其方差随 $n$ 作至多多项式增长，因此不确定性下界迫使涡量方差无法快速衰减。涡量的两点核具有零时间频率的空间奇性，协向量的两个方向都出现。于是同时包含这两种读数的线性代数无法采用只允许传播支正频波前的状态。 [引力耦合参照上的涡量障碍](https://github.com/the-omega-institute/trureturing-experiments/tree/28a4ae8d03f9c4996f9ec965cdb4b3d04a2c314e/experiments/quantum-geometry/gravitating-vorticity)

在同一个小正密度、$w=1/3$ 的曲背景上，保留标记的线性系统确实有正则纯准自由态。把守恒横向动量从传播方程中作辛分离，得到四支正频传播和随时间作正则剪切的静态自由度。涡量的两点核实现整支零时间频率的波前关系，保留两个空间方向。 [保留标记的四支正频与静态量子态](https://github.com/the-omega-institute/trureturing-experiments/tree/7c568d0885a6857bc942c826c4b3f68965918439/experiments/quantum-geometry/marked-horizontal-state)

这一条空间傅里叶射线还有精确的加权方差界。设剪切与涡量的非负方差为 $A_n,V_n$，满足 $4A_nV_n\ge b^2n^4$，其中 $b>0$ 固定。存在这样的两列方差使 $\sum_{n\ge1}n^{2s}A_n$ 与 $\sum_{n\ge1}n^{2t}V_n$ 同时有限，充要条件是 $s+t<-3$。等号时受到调和级数的阻碍，允许区间内的显式序列可逐模使不确定性界取等。 [Lean 验证的加权方差阈值](lean:D5/S3/Quantum/Analysis/NullConeGravity/VorticityVarianceThreshold.variance_threshold)

这个静态分支也限制了局部乘积。固定一次钟平滑，并沿另外两个空间方向取平均。若只保留波数 $1,\ldots,N$ 的实正弦和余弦模，正则准自由态中，剪切平方与涡量平方分别积分后的方差之和至少为 $2b^2\sum_{n=1}^N n^4$。对有限模态，设佩尔斯括号的模长为 $c_i>0$，两组边缘协方差为 $C_A,C_V$，均值为 $m_A,m_V$。联合代价是两组协方差的平方 Frobenius 范数之和乘以二，加上两项均值的协方差二次型各乘以四。在协方差二次型非负、逐模对角项满足 $4(C_A)_{ii}(C_V)_{ii}\ge c_i^2$ 时，代价的最小值为 $\sum_i c_i^2$。取等当且仅当两组协方差都在选定模态上取对角值 $c_i/2$，两组均值为零。减去常数无法改变平方的方差。 [分立 Wick 平方的发散](https://github.com/the-omega-institute/trureturing-experiments/tree/1254df5374b8eccdf8fd89283e6e84257836db08/experiments/quantum-geometry/marked-wick-obstruction) [有限模态的协方差最小值](lean:D5/S3/Quantum/Analysis/NullConeGravity/WickCovarianceBudget.wick_budget)

用这个平衡协方差选取高斯态后，两个正规序平方的等权和却能在光滑有限粒子态上收敛。把剪切和涡量配成一个复场时，等权求和恰好消去双产生与双湮灭项。对圆周上的光滑测试 $f$，极限为 $2b\,d\Gamma(|D|M_f|D|)$，其中 $D=-i\partial_x$，$M_f$ 为乘以 $f$，$d\Gamma$ 在每个粒子上求和。对不相交的空间支撑，两密度在该定义域上的对易子为零，因为夹在两测试之间的 $|D|^2=-\partial_x^2$ 是局部微分算符。[固定钟平均的混合 Wick 密度](https://github.com/the-omega-institute/trureturing-experiments/tree/1e968ce9e000e503e11c7b799df2c74a1e417f79/experiments/quantum-geometry/mixed-wick-density)

固定一次钟平均，取圆周上的光滑测试 $f$。非负测试的傅里叶截断按强预解式收敛到 Friedrichs 自伴实现。实值带符号测试还可按正负区域分别取绝对权重的闭形式，再恢复符号。这给出一种不相交空间支撑上谱投影对易的实现。取 $f=2\cos x$，傅里叶截断的奇、偶子列分别收敛到两个不同的自伴扩张。同一光滑定义域上的公式因此容许不同的谱实现。 [非负测试的谱实现](https://github.com/the-omega-institute/trureturing-experiments/tree/bec3558de996efc081a74e1fa489494160d6b37d/experiments/quantum-geometry/mixed-wick-friedrichs) [带符号测试的截断反例](https://github.com/the-omega-institute/trureturing-experiments/tree/96b4f0edac710b92480af23a6fb1a3f2c8401c44/experiments/quantum-geometry/signed-wick-cutoff) [按支撑构造的自伴实现](https://github.com/the-omega-institute/trureturing-experiments/tree/b58da488810166886f906d13288e5d55c49f44d8/experiments/quantum-geometry/signed-wick-local)

改变钟窗会改变剪切，即使两次读数与涡量的括号已校准相等。在带标记曲背景的同一条轴向射线上，两种剪切的 Peierls 括号为 $C n^2+K$。$C$ 取自累计的物质剪切，$K$ 来自引力移位约束。保留两种实相位，任一共同准自由态中，两次积分混合平方的方差之和在截断 $N$ 上至少为 $2\sum_{n=1}^N(Cn^2+K)^2$，该界可达。有限模态计算把同一中心协方差沿相反方向各剪切 $k$，括号模长为 $c>0$ 时，两次中心 Wick 方差的最小和为 $4c^2k^2$。有严格时间间隔的正钟窗给出 $C\ne0$，方差按 $N^5$ 增长。 [两次钟窗的尖锐方差](https://github.com/the-omega-institute/trureturing-experiments/tree/75af448cee6c79ef9d7a2a3fb2f865ab0d9db03f/experiments/quantum-geometry/two-clock-wick) [有限协方差的最小值](lean:D5/S3/Quantum/Analysis/NullConeGravity/TwoClockWickCost.two_clock_cost)

可以混合两个光滑钟窗，使主阶物质矩与第三个窗相同，并留下 $K\ne0$。在这一情形，两种平衡高斯态的 Fock 表示幺正等价，正算符的二次型定义域相同，共同算符定义域只有零向量。 [共同算符定义域](https://github.com/the-omega-institute/trureturing-experiments/tree/20ce5eb0175537de73608fa4af8928bcb8b17ede/experiments/quantum-geometry/two-clock-domain)

利用静态涡量可定义一个能在钟窗之间搬运的空间读数。先对校准后的剪切施加 $-\partial_x^2$，再加上由两个钟窗矩确定的涡量及其二阶导数。校正后的剪切等于对固定参照窗的剪切取同一二阶导数。当两个引力移位矩不同时，在保留剪切项的常系数空间微分读数中，二阶是最低阶。校正后的读数与涡量允许共用一个高斯态和混合密度。非负空间测试给出强预解式极限，不相交支撑的谱投影对易。以上结果限于轴向投影与线性参考模型。[最小阶微分校正](https://github.com/the-omega-institute/trureturing-experiments/tree/d7640494bd5e8ce6c07a2e98f0c5b0f91af03925/experiments/quantum-geometry/clock-differential-dressing)

在一个固定时刻，可以把这套构造扩展到整个三维环面。取物质应变矩阵 $B$ 的体积钟 $\chi=\tfrac12\log\det B$。膨胀背景上 $\dot\chi$ 非零，固定 $\chi$ 的迹校正消去应变的时间规范项。对校正后的应变取散度和旋度，与 Kelvin 涡量配对。每个非零空间波矢都有两个横向正则偏振。用随物质坐标一起搬运的空间度规配对，余微分像中的一形式上的括号为 $D_0^{-1}\Delta_h^2$，其中 $\Delta_h$ 为 Hodge 拉普拉斯算符，$D_0$ 为恒定物质密度。等权 Wick 密度的非负空间测试给出自伴实现，傅里叶或 Hodge 谱截断按强预解式收敛，不相交支撑的谱投影对易。 [固定体积钟的两个横向偏振](https://github.com/the-omega-institute/trureturing-experiments/tree/3b6e2ad1237c38dfe80d504357c077a587172962/experiments/quantum-geometry/clock-normalized-vector-wick) [物质坐标协变的谱实现](https://github.com/the-omega-institute/trureturing-experiments/tree/f2e25d4c9c3d7d0a64b3b183bd10bd186168c088/experiments/quantum-geometry/material-hodge-wick)

若先取瞬时局部二次密度，再对时间积分，得到的有限协方差问题由两个正定矩阵控制。将两个矩阵在正则坐标中化成 $\sqrt g I$ 和 $\operatorname{diag}(u,v)$，并把中心协方差的行列式下界归一为一。括号模长为 $c>0$ 时，联合中心 Wick 方差的最小值是 $c^2$ 乘以 $\sqrt{(g-uv)^2+g(u+v)^2}-(g+uv)$，仅在 $u=v$ 时为零。对带标记曲背景上两个严格分离的正钟窗，采用全环面的均匀空间测试，轴向模单独给出 $N^{13}$ 阶的联合方差下界。这个下界适用于任一共同正准自由态，减去常数无法消除。 [两窗口的时空方差下界](https://github.com/the-omega-institute/trureturing-experiments/tree/b2f41d229cbc5ec0cf53a3cfa88f267aff6f714d/experiments/quantum-geometry/spacetime-wick-window-obstruction) [两个正二次型的有限最小值](lean:D5/S3/Quantum/Analysis/NullConeGravity/TwoQuadraticWickCost.two_quadratic_cost)

时空关系还可在水平投影上直接检验。沿 LRS 的对称轴取平均后，两个物质横向偏振都有精确的剪切方程。用同一个水平二阶导数与分量化涡量校正，把两个读数都运到固定参照时刻。对非负圆柱时空测试，类空分离保证水平支撑不相交，两个密度的谱投影对易。 [两个偏振的类空圆柱实验](https://github.com/the-omega-institute/trureturing-experiments/tree/50d091cd73fdb838ef23b28f59d282cbeeb26c95/experiments/quantum-geometry/two-polarization-horizontal-transport) 在同时有水平和竖直动量的斜向模中，引力移位约束含一个独立的张量振幅。这个振幅直接驱动物质位移，因此仅用瞬时剪切与涡量无法搬运这一偏振的读数。 [斜向引力移位的耦合](https://github.com/the-omega-institute/trureturing-experiments/tree/613a45da061ca147176c1c70215afd5ac9a6f72c/experiments/quantum-geometry/oblique-clock-mixing)

在带标记的轴对称背景上选取一个包含对称轴的平面，保留与垂直坐标无关的奇扇区。设斜向动量 $k=(k_x,0,k_z)$，且 $k_x k_z(H_x-H_z)\ne0$。守恒涡量 $V$ 给出物质动量。应变 $A$ 给出位移，其一阶固有时导数给出张量旋度，其二阶导数给出旋度速度。这四项重建线性引力–物质初值，以太场和媒介场另有独立初值。 [四项读数与初值重建](https://github.com/the-omega-institute/trureturing-experiments/tree/5b06834199dd5a5b84c8a8441aad414ed02b181e/experiments/quantum-geometry/oblique-gravity-material-jets)

沿 $y$ 的等距方向约化后，张量旋度服从带物质动量源的波动方程。用材料读数消去旋度时，整个方程连同涡量项都含有空间傅里叶符号 $r=\gamma^{xx}k_x^2+\gamma^{zz}k_z^2$ 的平方因子。消去该因子得到应变的三阶局部微分方程。传播根是 $\pm\sqrt r$，材料根的传播速度为零。初值重建仍需逐模反演，且要求斜向动量和非零膨胀率差。 [斜向局部输运与精确复算](https://github.com/the-omega-institute/trureturing-experiments/tree/67cc626bc460ff121146f07273c714c234c17ac7/experiments/quantum-geometry/oblique-local-differential) [符号因子消去的 Lean 验证](lean:D5/S3/Quantum/Analysis/NullConeGravity/OddMaterialTransport.odd_material_transport)

若保留该平面的全部模态，线性应变、涡量及其固有时导数的圆柱测试在度规类空分离时对易。直接删去轴向模会产生一个沿 $z$ 恒定的括号项。取两个在 $z$ 方向支撑不交的单位积分光滑窗，乘同一个 $\cos x$，可使原括号为零而截取斜向模后的括号为 $\gamma^{xx}/(2D_0)$，其中 $D_0$ 是守恒坐标粒子密度。[圆柱因果括号与轴向删模反例](https://github.com/the-omega-institute/trureturing-experiments/tree/4e1ceeeccca193f6f850e4bede5f3a3b3e84be2c/experiments/quantum-geometry/odd-causal-algebra)

同一圆柱扇区也容许一个局部二次量。度规旋度受守恒物质动量驱动的部分按 $|k|^{-2}$ 衰减。即使物质动量协方差恒定，对旋度 Wick 平方作光滑时空涂抹后，截断序列也在有限模态、有限粒子的稠密域上按范数收敛。另取物质动量方差按 $\langle k\rangle^{-4}$ 衰减的纯准自由态，实值涂抹得到本质自伴算符，类空圆柱中两个算符的谱投影对易。 [局部旋度的 Wick 平方](https://github.com/the-omega-institute/trureturing-experiments/tree/3bdf9d8c2cb874328f4a555ab0462e0bed1297a7/experiments/quantum-geometry/odd-curvature-wick) [自伴性与谱投影的局域性](https://github.com/the-omega-institute/trureturing-experiments/tree/1750b035844c54123268c1e286214187761f14fb/experiments/quantum-geometry/odd-curvature-observables)

再将水平旋度与散度用于度规、材料和电型动量，可以在任意三维支撑上定义同一偏振的局部线性读数。电型读数满足带守恒动量源的波动方程，其特征锥由完整的三维背景度规给出。等时括号是对全三维周期 Dirac 分布取空间导数，传播后仍保持度规因果支撑。纯竖直动量被水平导数消去，其他偏振仍需各自的构造。 [三维水平旋度与因果括号](https://github.com/the-omega-institute/trureturing-experiments/tree/d63ee7fdbdeba7e7464e6c7041d9d1d9ef0aeff9/experiments/quantum-geometry/3d-horizontal-curvature)

三维水平旋度比圆柱旋度多两个水平导数，使 Wick 平方的收敛更依赖态的初始制备。若在参照时刻将守恒物质动量驱动的旋度及其速度设为零，动量方差按 $|k|^{-s}$ 衰减时，$s>8$ 足以在有限模态、有限粒子的稠密域上去截断。在参照切片剪切非零、斜向锥内方差有同阶下界、并用空间均匀的非负时窗测试时，$s\le8$ 会使混合的辐射–物质双粒子项发散。若用正则位移使两项初值跟随缓变的源项特解，压去了这个混合项的首项，$s>3/2$ 就已足够。只要时窗内剪切远离零，斜向锥中的物质双粒子项仍使 $s\le3/2$ 发散。这个下界适用于以守恒动量作位移且辐射与物质在新正则变量中独立的制备。 [零源初值制备的门槛](https://github.com/the-omega-institute/trureturing-experiments/tree/14f549195fdde9c7c38d25aaa57e35f8fd63a4c8/experiments/quantum-geometry/3d-curvature-wick) [匹配源项的正则制备](https://github.com/the-omega-institute/trureturing-experiments/tree/18f3e9c35c1666921e38fdcd21755c384a59ec87/experiments/quantum-geometry/3d-curvature-dressing)

即使在中心化的准自由态中容许辐射、物质和不同波数之间的任意相关，也无法让三维旋度平方与材料应变平方在同一态上同时去截断。对剪切远离零、空间均匀的共同非负时窗，旋度的方差下界迫使斜向锥内的物质动量方差趋零。正则不确定性随之迫使共轭位移的方差增大，而应变的时间读数对该位移保持一致的下界。共同径向截断到波数 $R$ 时，两项 Wick 方差之和至少为常数乘以 $R^3$。Lean 验证的是有限模态中允许任意物质–辐射相关的中心动量方差不等式，时域估计由实验给出。 [共同态障碍与精确复算](https://github.com/the-omega-institute/trureturing-experiments/tree/40f79667ce36bd3fe923747fa3d7ff2d0305eb36/experiments/quantum-geometry/3d-curvature-strain-obstruction) [中心动量方差的 Lean 验证](lean:D5/S3/Quantum/Analysis/NullConeGravity/CentralMomentumWickVariance.central_momentum_wick_variance)

如果从一开始就用同一个时窗读取两项平方之和，可以按每个模态自身的二次型制备一个态，使这一总和在共同稠密域上本质自伴。若在剪切处处非零的同一连通区间改用两个空间均匀的非负时窗，共同态要求两个时窗成比例。归一化物质二次型的首项不匹配时，方差和的径向截断增长至少为 $R^{15}$ 阶。首项匹配而下一阶不匹配时，增长至少为 $R^{11}$ 阶，两阶界都可达到。在精确的各向同性辐射背景中，五个加权矩相等即允许两个不同的时窗共用一个纯准自由态，每个算符在共同的稠密域上本质自伴。在这个共同态中，两个时窗的谱测度只有在时窗成比例时才对易。 这一条件由反向辐射模态对的真空矩阵元检出。Lean 验证有限维对易子矩阵元及晶格取样计数。 [辐射对易子的有限证据](lean:D5/S3/Quantum/Analysis/NullConeGravity/RadiationWickWindowCommutator.radiation_wick_window_commutator) [单时窗的算符构造](https://github.com/the-omega-institute/trureturing-experiments/tree/f63aba46797229f72f3dece46205cb108a1af6c9/experiments/quantum-geometry/3d-joint-wick) [非零剪切的分类](https://github.com/the-omega-institute/trureturing-experiments/tree/088a6e245830ea68f41d7fd60918ec32a3d58741/experiments/quantum-geometry/3d-window-rigidity) [各向同性辐射的相容时窗](https://github.com/the-omega-institute/trureturing-experiments/tree/e8a4f69d8c1128663075f4142476e1d0199c58b8/experiments/quantum-geometry/3d-window-isotropic) [辐射模态的强对易条件](https://github.com/the-omega-institute/trureturing-experiments/tree/e0d1762014484ecefe40b6be4ad415e9b484abf5/experiments/quantum-geometry/radiation-window-commutation)

同一个时窗也可以乘以光滑的空间权重。只要权重非常数，即使容许任意跨模态的中心化准自由相关，均匀读出和空间加权读出的 Wick 方差和在共同径向截断下仍至少按 $R^3$ 增长。若空间权重处处严格为正，物理径向截断的预解式仍在均匀时窗的 Fock 表示中强收敛。均匀真空属于极限的二次型定义域，非恒定权重则把它排除在算符定义域之外。固定时窗的两个严格正空间权重只有成比例时才给出强对易的算符。 [任意准自由相关下的方差界](https://github.com/the-omega-institute/trureturing-experiments/tree/14353ede9f5797c466f7a19067e2663ea6682266/experiments/quantum-geometry/localized-correlated-wick) [径向截断与定义域](https://github.com/the-omega-institute/trureturing-experiments/tree/eb8bf63ad3ecbfcb338a0b94c9294fe42b86e664/experiments/quantum-geometry/physical-wick-resolvent) [空间权重的强对易条件](https://github.com/the-omega-institute/trureturing-experiments/tree/5bb7846cd87164f2eb890b4cf1eb667a6a280fa3/experiments/quantum-geometry/spatial-wick-commutation)

覆盖全部物理偏振的三维不同时刻代数、瞬时材料 Wick 密度的去截断时空乘积与非线性作用仍待构造。

若要求所有物质重标记荷为零，环面上的动量一形式既无涡量，也无绕环环量。此时它有全局标量势。在零荷面上再对保持物质体积形式的重标记取商。固定粒子总数并识别标量势的常数平移后，可用压强作用量描述同一引力耦合。两种描述的柯西辛形式一致。该约化保留声学压缩模，同时消去依赖标记的剪切读数。 [零重标记荷的精确标量约化](https://github.com/the-omega-institute/trureturing-experiments/tree/038f70d23b3fecb802e598dbcd40e5028853c691/experiments/quantum-geometry/zero-material-charge)

在小正密度的齐次共动曲背景上，取 $w=1/3$。约化后每个非零空间模多出一对声学正则变量，共九对。固定总粒子数并消去体积规范后，齐次模有十一对。由冻结的辅助过去传播正频数据，得到一个正则纯准自由态。两点波前沿四支传播关系，平方波速为 $1,7/25,1/4,1/3$。标量势梯度在类时向量正交空间上的投影给出局部声学读数。紧支撑源若满足 Ward 恒等式且湮灭标量势的常数平移，其读数在度规类空分离时对易。带相互作用的量子代数仍是开放问题。 [零荷引力耦合参照的四支正频态](https://github.com/the-omega-institute/trureturing-experiments/tree/741ed346dcb4b08779be9af32dbf53d39ca593ac/experiments/quantum-geometry/reduced-gravitating-state)

要把这里的一阶初值延伸成精确的固定粒子数周期初值族，须让每个空间方向的二次平移荷为零。单个行进声学模可携带非零荷，也可由反向荷的横向媒介模抵消。 [带声学参照的平移 Taub 判据](https://github.com/the-omega-institute/trureturing-experiments/tree/2d344eb90e85f22902de8cbdb401864ee5891888/experiments/quantum-geometry/reduced-taub)

回到带标记模型时，三个常数重标记荷可以吸收这项平移反冲。在同一展开背景、固定物质绕数与粒子总数下，坐标平移的积分约束恰好是常数物质荷与以背景为中心的平移生成元之和。允许常数荷变化时，每个光滑的线性物理切向量都能延伸到局部精确初值族，反冲在二阶由相反的中心化平移荷给出。若固定三个常数荷为零，三项二次 Taub 判据恢复，即使非常数的物质荷仍可存在。 [常数物质荷吸收 Taub 反冲](https://github.com/the-omega-institute/trureturing-experiments/tree/f7ec487f742a777d9cbdb833de61746d37c90a87/experiments/quantum-geometry/marked-taub-recoil)

把恒等绕数下的常量材料位置量子化为三维环面转子，对联合平移取 Haar 平均，便精确施加平均约束 $Q+P=0$。物理空间保留全部场动量扇区，参考携带相反的荷。若固定 $Q=0$，则只保留场的零总动量扇区。相对于材料标记定义的 Wick 算符及其强预解式极限通过同一酉同构下降到物理空间。 [紧致反冲约束的量子约化](https://github.com/the-omega-institute/trureturing-experiments/tree/2309a212a89e495ca77bc7dbe30b2e52c6522d9e/experiments/quantum-geometry/marked-quantum-recoil)

在给定的各向同性辐射背景上，均匀参考漂移的能量增量精确按 $a^{-1}$ 红移，二次系数由总焓决定。把补偿平均荷加到同一份非均匀初始数据时，还会出现混合项。横向材料切向给出负的四阶物质能量变化，横向媒介切向给出正值。这个比较固定度规、标签与无均值动量。完整的引力哈密顿量及其非线性量子演化仍待求解。 [总焓与辐射红移](https://github.com/the-omega-institute/trureturing-experiments/tree/0f7c77afcb67d0534c28b686edbe0f7fff1b85d6/experiments/quantum-geometry/material-enthalpy-recoil) [四阶混合能量](https://github.com/the-omega-institute/trureturing-experiments/tree/d8b116902efbb055bdc23691387d381ee8b6337f/experiments/quantum-geometry/mixed-recoil-energy)

只消去平均平移这一行时，其余空间生成元须随材料标记调整。若把材料平均 $A$ 固定在同一个余标架上，反复使用移心后的括号，则 $z^n,z^{-n},z^{2n}$ （$n\ne0$）的循环 Jacobi 和在二倍频处留下 $4n^2(1-|A(z^n)|^2)$，这里取 $D(z^k)=kz^k$，物理空间导数为 $iD$。光滑的正归一化余标架使这个系数严格为正，常余标架也一样。实际的经典 Dirac 括号包含材料平均随场变化的项，恰好抵消这个缺陷。 [冻结括号的反例](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/frozen-jacobi-weight/README.md) [Dirac 括号中的抵消](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/marked-dirac-momentum/README.md) [Lean 验证的 Laurent 系数](lean:D5/S3/Quantum/Analysis/NullConeGravity/WeightedFrozenJacobi.weighted_frozen_jacobi)

如果材料标签是可逆的空间坐标，可在 $Z=x$ 规范中代数消去全部标签动量。在正则 ADM 图内，从修正的以太、极性媒介与标记压力作用量可直接导出母理论的超曲面形变代数。法向变分与正则变分在 Legendre 图上一致，因而闭合关系在施加约束前就成立。余下的标量约束可在可用能量超过空间动量范数的分支上唯一解出正材料密度 $D_*$。规定密度为 $D_0$ 时，约束等价于 $D_*=D_0$，而任意两个涂抹后的 $D_*$ 在整个分支上 Poisson 对易。证明在每个相空间点把外部密度剖面固定为当点的解，再用正密度导数换算两个约束的变分。辐射材料的密度在非零动量的零锥边界按能量差的四分之一次幂消失。 [材料空间规范](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/material-spatial-gauge/README.md) [正密度分支](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/pressure-abelian-density/README.md) [经典母约束代数](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/parent-hypersurface/README.md)

在辐射的 Legendre 反解中，可以按局部动量方向写出有符号的一维关系。设 $E$ 为法向能量密度，$p$ 为该方向的动量密度，$y$ 为反解中的正能量变量，$u$ 为切片法向观测者测得的有符号空间流速。条件 $y>0,\ |u|<1$ 和
$$
E=y(1+u^2/3),\qquad p=4yu/3
$$
在 $E>|p|$ 时恰有一组解。取 $y=(E+\sqrt{E^2-3p^2/4})/2$，再取 $u=3p/(4y)$。在 $E\le |p|$ 时没有满足这些条件的解。正根的选择固定了经典约束所在的能量分支。 [辐射方程的全域反解](lean:D5/S3/Quantum/Analysis/NullConeGravity/RadiationPressureBranch.radiation_pressure_branch)

固定材料密度后，在正则迹动量图内严格推进的局部体积钟给出正 lapse。精确辐射约束中的 $U+9$（记号见附录 Q）若有严格正下界，就存在唯一的 Lipschitz 黏性迹。三维 Hessian 的 Gram 相容性、尖点和全局接触阈值限定其光滑适用范围。弱 lapse 可解并不足以给出完整时空演化。单站波的量子四次截断又有独立的临界定义域障碍。沿实际亚临界膨胀路径可得到强幺正端点，冻结算符的强预解式子序列极限却对应多种临界边界条件。临界后完整自伴定义域的强轨道受到移动边界障碍。在跨越第一临界值的足够短区间上，整个硬占据 Galerkin 序列具有唯一的联合弱传播。出射实现给出完整有序复合律、终点强连续性与边界通量的精确平方范数平衡。每段正时长的严格超临界传播均为紧算符，属于任意正指数 Schatten 类。因此即使源时刻在临界或亚临界区，高 Hermite 初态在严格超临界终点也产生严格损失。解析下移传播子在跨临界时间对上按上述 Schatten 类收敛。波数 $1$ 和 $2$ 的实际站波相互作用的第一次主符号临界时刻恰为单模首次临界共形时间的一半。正的折减漂移给出唯一的总占据联合弱极限，并在几乎每个中间时刻满足有序复合律。耦合模型亦具有入射强幺正端点。临界源逃逸波包证明每个严格超临界终点的正向范数亏损为无穷秩且本质范数为一，幺正分解将此结论推广到亚临界源。完整出射边界通量给出每个固定初态的精确范数损失。在入射分支、临界时刻及第一次严格超临界邻域内，解析下移强收敛，传播满足每个有序时刻的复合律。经混合射线证书验证的超临界时间对上，包括临界及亚临界源，耦合传播及其出射记录均具有本质范数一。同时出现的谱极端给出任意 $0<q<1$ 的无穷维编码，其体空间与出射记录范数平方比例精确互补。固定正下移传播子为紧算符，且具有指数奇异值界。 一切趋零下移量均给出同一个截断弱极限，下移量与截断量的乘积充分大则给出体空间强极限。有界平方截断下移轮廓由非负的物理记录能谱决定，其零能原子决定剩余的次线性增长下移问题。适配能量与对数半径估计证明临界反向原子在第一段耦合短邻域内消失。临界读数的物理记录映射为幺正，下移传播及其伴随在紧有序时间方块上对每个固定向量一致强收敛。公共出射图定义域、硬截断零能谱原子及已证区间以外的传播性质仍是开放问题。三驻波相互作用的第一个临界方向同时含两个奇数模，且该方向的三次项为零。短跨临界区间的入射幺正端点、出射与入射记录及临界记录闭合均已建立。 四驻波多项式模型出现无穷维的弱端点核，其逃逸波包最终进入精确约束的可微偶迹失效区域。相关声学传播、微扰去截断、精确约束和边界论证见[附录 Q](appendix-q.md)。 在连续统的精确辐射背景上，晚时应力读数限制紧支撑共形脉冲。反常修正的辐射分支还给出固定共形真空下的张量回返判据与一圈一阶余尾。两类比较的结果与出处见[附录 Q.1](appendix-q.md#sec-q-exact-radiation-response)。

在精确均匀的对角 Bianchi I 辐射模型中，直接按尺度半轴的 Schrödinger 排序量子化，只有 $|p_\beta|\le\hbar/(6\sqrt{A})$ 的形状动量纤维具有非负的 Friedrichs 实现，可定义密度的四分之三次谱幂，其中 $A=2/3+c_2$。在这些纤维上，固定正密度选定唯一的径向谱值，群平均所得的物理态由这个动量带上的平方可积形状振幅给出。Friedrichs 边界条件把大尺度处正负尺度动量波的振幅以固定相位联系起来。 [Hardy 阈值](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/pressure-hardy/README.md) [固定密度的物理空间](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/pressure-hankel/README.md)

在膨胀的均匀标记辐射背景上，度规的迹扰动与线性化密度约束构成一对正则变量，常数模也有这一配对。用适配这套 Fourier 正则坐标的高斯表示，所有平滑涂抹的线性约束都由相互强对易的乘法算符给出。在圆柱态上，按真空零点概率密度归一化的有限模群平均会稳定，物理空间由其余模构成。推进到第一个非线性阶，保留每个被测约束的共轭变量，便可用同一个三次生成元得到二次项。在下一阶，直接限制原 Taylor 行的尖锐 Fourier 截断会留下非零项。对截止频率 $R$ 和 $0<i<j\le R$，取位置频率 $R$、动量频率 $R+i-j$，截断外的 Laurent 配对只有正向共有模 $R+i$ 贡献。实际媒介算例取 $i=1,j=2$。利用 Jacobi 恒等式和沿迹坐标的径向积分，可以逐阶抵消固定截断内的 Weyl 余项，并保留迹坐标为零时各约束的符号。在非零 Weyl 参数下，一个生成元与任意多项式可观测量的 Weyl 对易子都在该切片上为零，当且仅当它是只依赖迹坐标的偶多项式。 [线性 Weyl 表示](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/linear-density-weyl/README.md) [有限模三次生成元](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/quadratic-density-normal-form/README.md) [尖锐截断的精确余项](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/mediator-cutoff-density/README.md) [保留迹切片的形式修正](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/relative-weyl-repair/README.md) [Lean 验证的 Laurent 配对](lean:D5/S3/Quantum/Analysis/NullConeGravity/SharpCutoffMediator.sharp_cutoff_mediator) [Lean 验证的切片生成元分类](lean:D5/S3/Quantum/Analysis/NullConeGravity/TraceSliceWeylStabilizer.trace_slice_weyl_stabilizer)

去掉截断时，约束作用在真空上是否仍有有限范数，是另一项检验。用匹配均匀媒介频率的乘积高斯表示，将等时二次密度作用于真空，再投影到横向媒介的双粒子分量。对任意非恒定的 $H^2$ 空间测试 $f$，这个分量的范数平方随 Fourier 半径线性增长，系数为 $\pi\hbar^2(c_X/\ell)^2/(30h^2)$ 乘以 $\sum_t|\widehat f(t)|^2|t|^4$。这里 $h$ 是背景膨胀率，$\widehat f$ 采用 Fourier 级数归一化。若 $f$ 光滑且严格为正，这个横向媒介二次子块仍有同一 Fock 空间上的自伴生成元，可把最低能量归零。在 $\hbar=1$ 的归一化下，基态能量的 $\log R$ 系数为 $-\pi c_X/(20h\ell V)$ 乘以 $\int |(\nabla^2 f)_{\rm tf}|^2/f\,dx$，其中 $V$ 是坐标体积。逐个减去基态能量后，径向截断在强预解式意义下收敛到该生成元。 [真空范数的增长率](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/marked-mediator-vacuum/README.md) [单个正权重的生成元](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/marked-mediator-renormalization/README.md) [减去基态能量后的算符极限](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/marked-mediator-resolvent/README.md)

逐个权重存在极限后，还要检验共同定义域。对原来的三次生成元，在真空和一个固定迹模单粒子态上的输出范数平方之和至少线性增长，即使加入与被测线性行对易的项。对已经得到的横向二次生成元，常权重与任一非恒定正权重的二次型定义域只在零向量处相交。 [精确能量对数](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/transverse-ground-log/README.md) [两态三次生成元下界](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/cubic-density-domain/README.md) [横向二次型定义域](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/transverse-common-vector/README.md)

在横向以太与媒介的投影模型中，两个正的传播速度可以不同。沿隔离的横向哈密顿流做时空涂抹时，初始瞬时基态的时间导数可能留下高频配对项。一个可酉实现的初始高斯修正同时消去这一项，使所有时间支撑位于区间内部的光滑时空测试都给出收敛的真空向量。在同一表示中，非负测试若沿每条横向特征射线的加权积分都为正，数算符部分在高频上有一致的能量下界。任意有限组这样的测试共用一次低频排除后，相应的闭二次型有共同的定义域。射线积分依赖整个时间窗，允许每个时间切片的权重都有零点。 [时空真空修正](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/transverse-spacetime-vacuum/README.md) [射线覆盖与共同二次型定义域](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/transverse-spacetime-forms/README.md)

在正体积的辐射切片间，若膨胀或加速度耦合非零，瞬时横向真空的参照能量随动量截止半径作对数发散，真空射线的短时距离则与时间步长的平方根同阶。在两个端点都采用上述带符号的修正，传播保持参照能量的二次型定义域，并给出可微的真空射线。对足够高的模式，修正后的线性哈密顿量在自由参照能量的共同算符定义域上自伴，生成对应的含时酉传播。若有限个低频模式的二次刚度在整个区间为正，结论延及全部非零横向模。 [横向参照能量](https://github.com/the-omega-institute/trureturing-experiments/blob/88aa713f6131d5240f4e3239a8e19390d44af061/experiments/quantum-geometry/transverse-acoustic-energy/README.md) [短时真空射线](https://github.com/the-omega-institute/trureturing-experiments/blob/8d286bd651fc5190795f852e3d9015708acf24fd/experiments/quantum-geometry/transverse-vacuum-regularity/README.md) [共同的算符定义域](https://github.com/the-omega-institute/trureturing-experiments/blob/34506414cbaaabf92d5e8959e159ca236f408153/experiments/quantum-geometry/transverse-schrodinger-domain/README.md)

固定光滑的内部时间窗，在迹坐标的正则高斯表示中，所有光滑空间标签都给出 Cameron–Martin 平移。用迹坐标给出的有符号空间剖面涂抹横向二次算符，可构造一个自伴直积分生成元。用同一个酉群共轭所有线性迹动量，在投影模型中得到强对易的约束族。共轭后的平移酉算符在圆柱测试向量上的一阶变分，再现时空涂抹的横向二次修正。 [光滑空间标签的共同生成元](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/spacetime-continuum-traces/README.md)

原始标记标量约束的完整流另有一条输运关系。在材料空间规范和单位 lapse 下，取初始线性约束的仿射切向扰动，并保留完整流诱发的二阶迹响应。拉回初始切片的归一化二次密度恰好乘以 $h(\tau_0)/h(\tau)$，其中 $\tau$ 是单位 lapse 时间。因此涂抹后只留下有效空间权重 $\int h(\tau_0)F(\tau,x)/h(\tau)\,d\tau$。它非常数时，横向双粒子范数平方在瞬时和修正高斯态中都随截断半径线性发散。 [完整约束流与时空涂抹](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/pressure-constraint-transport/README.md)

原始等时密度的迹动量项可直接从静止辐射材料的正密度根展开。纯迹动量的二次贡献为 $|\nabla P|_{\gamma_0}^2/(12hm_0)-hP^2/(4m_0)$，其中 $P$ 是适配的迹动量，$m_0$ 是背景材料能量密度。用方差 $\langle k\rangle^{-2s_0}$、$s_0>6$ 的独立迹高斯检验常权重时，双迹真空分量的范数平方按 $R^{4s_0+7}$ 增长。 [Lean 验证的辐射密度根二阶系数](lean:D5/S3/Quantum/Analysis/NullConeGravity/RadiationTraceRoot.radiation_trace_root) [原始密度的双迹真空检验](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/marked-trace-vacuum/README.md)

完整二次密度在同一个联合准自由态中仍可检验。将正压强平方与正的密度根 Hessian 项一起保留，若迹坐标的傅里叶剖面带三阶权重几乎必然绝对可和，且其余适配正则场在每个频率块的方差和为 $O(\langle k\rangle^{21/2})$，则常权重下中心化的真空向量范数平方除以 $R^{31}$ 仍趋于无穷。这个界允许迹场与其他场相关。完整非线性密度的共同算符表示仍是开放问题。 [联合准自由态中的完整二次行](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/pressure-square-vacuum/README.md)

回到固定曲几何中的有限质量位置参照。限制制备能量可恢复类空对易。在固定曲几何的自由旋度模型中，取有正类空分离余量的光滑窗口，并令 $L_M$ 和 $E_M$ 分别约束归一化两态的平均场占据数与期望参照动能。要让每对这样的窗口都在此态类上均匀恢复类空对易，充要的极限条件为 $L_M/M\to0$ 及 $\min\{L_M,E_M/M\}\to0$。在线性占据数预算下，反向动量对即使保持参照动能为零，也能放大有限质量的矩阵元。若沿同一子序列，动能预算至少按质量线性增长且占据数预算有正下界，高动量单量子分量对应的类时参照漂移可使两窗落到声学传播关系上。 [有界动能的 $1/M$ 估计](https://github.com/the-omega-institute/trureturing-experiments/tree/682c2e89c16dab51dd14fb9dcfc6bb2504db970d/experiments/quantum-geometry/reference-energy) [占据数与动能的联合阈值](https://github.com/the-omega-institute/trureturing-experiments/tree/5663fc4721d85c138fb31d149d2da6286a5d3481/experiments/quantum-geometry/reference-occupation)

坐标二次反冲还能在整数动量梯上区分两种算符极限。当反冲角趋于零时，一步移位在每个固定向量上恢复原作用，即强收敛。沿角度序列 $\pi/(2j+1)$，算符范数的差始终等于二。约分后的有理角 $\pi p/q$ 给出可达的差值范数，$p,q$ 同奇偶时为二，其余情况为 $2\cos(\pi/(2q))$。Lean 验证了有理相位弦长的锐界及取等整数。 [一步反冲的范数](https://github.com/the-omega-institute/trureturing-experiments/tree/15411976c199935e6f47090f6e1b08298a468b3c/experiments/quantum-geometry/recoil-rational) [Lean 验证的相位锐界](lean:D5/S3/Quantum/Analysis/NullConeGravity/RationalRecoilPhase.phase_distance_max) [Lean 验证的强收敛与范数差](lean:D5/S3/Quantum/Analysis/NullConeGravity/QuadraticRecoilConvergence.recoil_topology)

媒介种类成为连续族时，度规的三个移位分量仍可消元。若裸波速一致远离零与光速，足够小的 $L^2$ 背景使张量模保持度规光锥，其余物理谱仍一致低于光速，包含连续谱。完整的冻结规范系统也保留正能量估计。当质量平方一致有界、加速度耦合平方可积，且周期初始切片的时间法向接近类时向量所定的方向时，连续媒介的规范固定方程也有局部 Sobolev 演化。原物质谱的共同实现和相互作用关系算符仍是开放问题。 [连续媒介的物理谱](https://github.com/the-omega-institute/trureturing-experiments/tree/a9f65c75049e27ff7e810ec9530ef12f51624503/experiments/quantum-geometry/continuous-mediator-principal) [连续谱的完整冻结规范](https://github.com/the-omega-institute/trureturing-experiments/tree/392b7f0a7bd93b52e5fcba1358b47c8e31b5ee27/experiments/quantum-geometry/continuous-mediator-harmonic) [有界质量连续媒介的局部演化](https://github.com/the-omega-institute/trureturing-experiments/tree/1f6dab658484a0c9f0e879e493d978f030c5c5c9/experiments/quantum-geometry/continuum-mediator-cauchy)

对张量源，在固定空间动量下，同种物质对的高能谱权重随能量按四次幂增长，混合通道则趋于常数。偶频部分的色散积分因此需要对平方频率作三次减除。设 $z$ 为平方频率，在首个物质阈值以下，选取色散核为正的响应约定，其三阶 $z$ 导数是正谱矩。允许的偶频接触多项式在 $z$ 中至多二次，因而这个导数由谱决定。 [减除与谱矩复算](https://github.com/the-omega-institute/trureturing-experiments/tree/898409110fb7b2347d04f27c73fe6075df665a09/experiments/quantum-geometry/aether-dispersive-moment)

扩大空间周期箱时，运动硬模态的投影一阶软反冲平方范数可出现红外对数。对有限组给定的未来类时渐近动量，若带符号四动量和为零，连续角积分把对数系数写成洛伦兹不变量的成对和。正质量系数与同一组成对不变量的对数公式之差至多为 $(\sum_i m_i)^2/(64\pi^2)$，允许质量不等速率趋零及共线极限。这些结果给出有限模态与连续软源的检验，实际散射仍需构造相互作用的时间演化。 [等质量三次共振排除](https://github.com/the-omega-institute/trureturing-experiments/tree/d1218af50d08f9f8f3703f92dbedde99353e3e3d/experiments/quantum-geometry/staggered-massive-cubic) [有限网格软反冲](https://github.com/the-omega-institute/trureturing-experiments/tree/b0a940cad35ee1ae9b384e1b268ffba35e456e2f/experiments/quantum-geometry/staggered-soft-tt) [连续软系数的质量极限](https://github.com/the-omega-institute/trureturing-experiments/tree/3c9f9d7b33a91f280f320cee9ec797d045c12be1/experiments/quantum-geometry/staggered-massive-soft)

把两支源的差乘上一个随时长拉伸的给定脉冲，真空可见度指数的对数系数由脉冲的跳跃平方和决定。等峰值的符号回波给出方波的三倍，连续三角脉冲给出正的长时可见度。若初态为固定正温度的自由热场，主导指数随时长线性增长，其速率由脉冲平方积分决定。方波和符号回波的速率相同，三角脉冲的速率为其三分之一。 [真空脉冲复算](https://github.com/the-omega-institute/trureturing-experiments/tree/fff7bbe136387ca56792959aadc537f22fa43848/experiments/quantum-geometry/centered-quantized-source-pulse) [热场交叉极限](https://github.com/the-omega-institute/trureturing-experiments/tree/eb974e1391712f46079bd6230c29f6a955854c2e/experiments/quantum-geometry/centered-thermal-source-pulse)

类光系数消失以后，还要控制接近类光时的响应。对严格满足步长界的无质量标量模型，一对物理频率有界的傅里叶模态在网格加密时给出有界的空间和电型无迹潮汐曲率。固定的共线输入使两种曲率随步长平方衰减。若两输入的方向差和步长同阶，周期算例中的曲率仍可趋于正值。 [近类光潮汐曲率的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/b0070d000ccf5e41c66d53e6d99cbb55d41495ef/experiments/quantum-geometry/scalar-near-null-tidal)

从可解的非类光模态取一个线性潮汐读数，再给两种量子源态标定钟相位 $\pm a$。若模型用源期望值直接指定一个确定相位，在所有端点标定的量子通道中，单份源的最优最坏迹距离为 $(1-\cos a)/2$。对 $N$ 份独立制备，最优误差的首项为 $a^2/(4N)$。若局域均值相同、两两协方差至多为 $\lambda$，最优误差量级为 $a^2(1/N+\lambda)$。当 $1/N$ 和 $\lambda$ 一起趋零时，首项为 $a^2(1/N+\lambda)/4$，两者的相对大小可任意变化。[弱相关下的误差界](https://github.com/the-omega-institute/trureturing-experiments/tree/79799b39d3c02cca5db123fae18ae970088c5c3a/experiments/quantum-geometry/mean-source-asymptotic)两份源且 $0<a\le\pi/2$ 时，精确值为 $(1+\lambda)(1-\cos a)/4$。这些结论以给定的潮汐读数和端点相位标定为前提。 [均值源与钟相位复算](https://github.com/the-omega-institute/trureturing-experiments/tree/00b11560744867399d35ccfc1f63526ca6717e0f/experiments/quantum-geometry/mean-source-phase)

若把离散规范参数直接写成顶点上的标量序列，局部性会给括号加上很强的限制。在一条整数轴上，若系数取自特征零整环，有限支撑的交替模板的形式 Jacobi 劳伦多项式恒为零，当且仅当模板为零。证明从非零模板的有符号极值列中再选出一个极值项，使目标系数只剩所选非零项的平方。 [Lean 验证的单轴刚性](lean:D5/S3/Algebra/ScalarLatticeJacobi.jacobiLaurent_eq_zero_iff)若括号依赖场，Jacobi 恒等式还要计入场变化对括号系数的贡献。一维周期网格的正边长模型给出一个具体构造。固定度规时的中心差分括号有非零 Jacobi 和，计入边长变分后该项精确相消。对秩为 $N-1$ 的差分，正则约束约化后只剩总长度及其共轭动量。 [有限模板的 Jacobi 约束](https://github.com/the-omega-institute/trureturing-experiments/tree/6134e944039d546b1d3202a74993e0874d9a6101/experiments/quantum-geometry/lattice-scalar-jacobi) [一维度规与正则约束](https://github.com/the-omega-institute/trureturing-experiments/tree/6665e0291ebd57cb2cd5f109546f27c3a27c1a14/experiments/quantum-geometry/field-dependent-lattice-bracket)

雅各布森的论证以局部视界的热流和平衡温度为输入。在有限维模型中，可以先问一个更简单的问题：若把完全捏合态的纯度亏损当作熵读数，它能否给出固定参考态的模能量变化？

::: {.proposition #prop-ch39-world-operator-modular-response title="完全捏合时，纯度亏损的一阶变化不能确定模能量的一阶变化" lean="D5/S3/Quantum/Divergence/TraceEntropy/PurityModularResponseRefutation.result"}
令 $\eta=1$，取实振幅 $m=(1,2,4,1,1,1,1,1)$。对扰动 $a(t)=m+tv$，令 $p_i(t)=a_i(t)^2/\|a(t)\|^2$、$\rho(t)=\operatorname{diag}(p_i(t))$，并固定 $K=-\log\rho(0)$。不存在对所有实方向 $v$ 均成立的常数 $c$，使 $\operatorname{tr}(\rho(t)K)$ 在 $t=0$ 的导数等于 $1-\operatorname{tr}(\rho(t)^2)$ 在该点导数的 $c$ 倍。
:::

::: proof
取 $v=(2,-5/4,1/8,0,0,0,0,0)$。振幅平方和起初为 $26$，其导数为零，故 $26p'(0)=(4,-5,1,0,0,0,0,0)$。与参考概率作内积时，前三项给出 $4-20+16=0$，所以纯度亏损的一阶变化为零。与固定的模能级 $-\log p_i(0)$ 作内积时，共同的 $\log 26$ 抵消，所得导数为 $(5\log4-\log16)/26=3\log4/26>0$。完整证明由 Lean 内核检查。
:::

纯度亏损何时足以给出模能量，取决于布居有几个不同的值。取有限个能级上的任意非零实振幅 $m$，在占据能级（$m_i\ne0$）上令 $K_i=-\log p_i(0)$，空能级上的 $K_i$ 可任取。存在同一个常数 $c$，使模能量的一阶变化在每个实方向 $v$ 上都等于纯度亏损一阶变化的 $c$ 倍，当且仅当占据能级的布居 $p_i(0)$ 至多取两个不同的值。这也恰好是另一性质成立的条件：凡使纯度亏损一阶变化为零的方向，也使模能量一阶变化为零。若恰有两个值 $x\ne y$，则 $c$ 唯一，等于 $(\log x-\log y)/(2(x-y))$，且为正。两种一阶变化中的任一种在所有方向上恒为零，当且仅当占据能级的布居全都相等（[`purity_modular_response_criterion`](lean:D5/S3/Quantum/Divergence/TraceEntropy/PurityModularResponseCriterion.purity_modular_response_criterion)）。上例的八个能级全被占据，布居有 $1/26$、$4/26$、$16/26$ 三个不同的值，恰好越过这条界线。这个模能量有直接的读法：在计算基测量每个独立制备的样本，给结果 $i$ 记分 $-\log p_i(0)$，再以样本均值估计模能量。将这个均值解释为视界热流还需要给定物理视界、温度和能量通量。[有理扰动的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/390b256e070216f3f001c700eed98890e800a6d4/experiments/quantum-geometry/replay/world-operator-signed-cut.py)

同一枚世界算符可以组织五类问题的有限算例。每类算例需要给定的输入与观测规则，下面逐项考察这些读数能回答什么。

1. **紫外问题与动量折叠。** 戈罗夫与萨尼奥蒂给出纯引力微扰论的两圈反项。在 $\mathbb F_{64}$ 模型中，有理动量 $\mathbf{k}\in\mathbb Q^3$ 经希尔伯特 90 映射到去掉紫外喉道 $\mathfrak t_\infty=(-1,0,0,0)$ 的有理三球面。距红外原点与喉道的四分之一弦距平方 $d_{\mathbb F}^2$ 之和为 $1$。若 $\mathbf k\ne0$，还有倒数关系。

   $$
   d_{\mathbb{F}}^2(\mathbf{k}, \mathbf{0}) + d_{\mathbb{F}}^2(\mathbf{k}, \mathfrak{t}_\infty) \;=\; \frac{\lVert\mathbf{k}\rVert^2}{1 + \lVert\mathbf{k}\rVert^2} + \frac{1}{1 + \lVert\mathbf{k}\rVert^2} \;\equiv\; 1, \qquad d_{\mathbb{F}}^2(\mathbf{k}, \mathfrak{t}_\infty) \;\equiv\; d_{\mathbb{F}}^2\!\left(\frac{\mathbf{k}}{\lVert\mathbf{k}\rVert^2},\; \mathbf{0}\right)!
   $$

   在 $\|\mathbf k\|^2=1$ 处，两项均为 $1/2$。若 $\|\mathbf k\|^2>7$，紫外喉道距离的平方小于 $1/8$。在正整数径向刻度上，$k=3$ 给 $1/10$，$k=2$ 给 $1/5$。用 $1/8$ 分箱时，前者进入喉道箱。相应的径向差分和有显式上界。

   $$
   \sum_{k=0}^{K-1}\bigl(\Phi_0(k) - \Phi_0(k + 1)\bigr) \;=\; \Phi_0(0) - \Phi_0(K) \;=\; 1 - \frac{1 - K^2}{1 + K^2} \;=\; \frac{2K^2}{1 + K^2} \;<\; \mathbf{2} \qquad (\forall K \ge 1).
   $$

2. **时间问题与固定读出。** 改变捏合率时，纯度与线性熵之和恒为 $1$。固定 $\eta=1$ 并把一个基矢换到沃尔什—阿达玛对偶基，其每个布居都等于 $1/8$，所以线性熵从 $0$ 变为 $7/8$。

   $$
   \delta\bigl(\mathcal{P}_{\mathrm{QM}}(\eta) + \mathcal{S}_{\mathrm{GR}}(\eta)\bigr) \;\equiv\; 0 \quad(\text{归一化恒等式}), \qquad \boldsymbol{\psi}_{\mathrm{basis}} = [1,0^7]^\top:\;\; \mathcal{S}_{\mathrm{GR}}(1) = 0 \;\xrightarrow{\;\mathbf{\Omega}(\mathbf{H}_8\boldsymbol{\psi}_{\mathrm{basis}},\, 1)\;}\; \widetilde{\mathcal{S}}_{\mathrm{GR}}(1) = \mathbf{\frac{7}{8}},
   $$

   两种基底给出的熵差是固定捏合规则的预测。从这一算例得到时钟速率还须给定状态演化与钟读出的关系。

   在有限媒介的周期模型里，二次 Taub 约束给出一种动力学时钟。以对数体积作钟，膨胀分支的生成元与总能量的平方根成正比。空间约束把态限制在零总动量扇区。可用两对反向张量模态编码两个比特，让每个逻辑态都满足动量约束。取辐射能级 $1,25,25,49$，在零形状能量层，归一化对数体积间隔 $s/\sqrt b=\pi/2$ 给出受控符号，其中 $s=\Delta\log(V/V_0)/3$，$-b$ 是钟动量平方的系数。取 $|++\rangle$ 输入与一个支撑在形状能量不超过 $1/4$ 的共同归一波包，迹去形状自由度后，输出与目标最大纠缠态的保真度严格大于 $63/64$。这一计算取正规序后的二次约束与膨胀分支。 [二次周期约束中的体积钟](https://github.com/the-omega-institute/trureturing-experiments/tree/5b79883f158d08183802ade677acb849f69d324e/experiments/quantum-geometry/taub-volume-quantization)

   三对反向张量模态也能编码八个振幅。若三个能隙相等，且在固定形状能量层上，总基能与能隙之比为正有理数，单次体积钟演化配合各比特相位校准无法精确只翻转第八个振幅。取不等能隙 $(106704,426496,482625)$ 和基能 $14400$ 后，八个辐射能级均为整数平方。在零形状能量层，三个二次相位在最早的精确间隔 $s/\sqrt b=\pi/2$ 消去，只留下三次符号。取 $|+++\rangle$ 输入与一个支撑在形状能量至多为一的共同归一波包，同一间隔制备的未捏合态与七正一负的种子相差至多 $179\pi/194880$ 的迹距离。这个误差界也证实输出有真正的三方纠缠。 [等能隙的单次障碍](https://github.com/the-omega-institute/trureturing-experiments/tree/60e605e38214979ead4307e3daa39421c06d79ea/experiments/quantum-geometry/taub-three-code) [不等能隙的符号操作](https://github.com/the-omega-institute/trureturing-experiments/tree/77266fdad5f55ea27bbc174aaf710269d2b9558e/experiments/quantum-geometry/unequal-volume-code) [Lean 验证的整数相位判据](lean:D5/S3/Quantum/Analysis/NullConeGravity/IntegerClockPhase.integer_clock_phase_iff)

   形状波包也能给出精确捏合。迹去形状动量时，每个非对角矩阵元乘上对应的相对相位平均。八个不同辐射能级的平方根相位随钟间隔增大而遍历任意预定的有限组开邻域。在任意给定的正捏合比例下，可用同一个为目标准备的光滑归一波包，在充分长的固定间隔实现所需的捏合信道。最多需要 $57$ 个形状能量支撑彼此分离的子波包。对实际八个能级，若形状能量限制在 $(0,1)$，则完全捏合在每个 $s/\sqrt b\ge415\,000$ 处都可实现，在 $0<s/\sqrt b\le414\,000$ 时不可实现（计算机辅助的证明，见[附录 I.15](appendix-i.md#sec-appendix-i-15)）。不可实现的一侧来自相对相位的一个不含常数项的三角和。它在整段形状能量上为正，任何波包的平均都不能使各相干同时归零。可实现的一侧取 $57$ 个形状能量，使零相干落在它们的相位向量所张单纯形的内部。可实现的间隔构成开集，所以没有最短间隔，只有一个本身不可实现的下确界，它落在这两个数之间。下确界的精确值，以及它以上的间隔是否全部可实现，仍未知。 [精确捏合](https://github.com/the-omega-institute/trureturing-experiments/tree/31958085a70496c2bf49661b32f0f887481d9133/experiments/quantum-geometry/volume-pinching) [较早的初等钟间隔界](https://github.com/the-omega-institute/trureturing-experiments/tree/4481c29aec81a5f5804d760c9cb7eb00854bc215/experiments/quantum-geometry/volume-wait)

   三阶项会改变这套码的动力学。在对数空间度规坐标和正能量有限截断下，两支不同轴向的张量量子可耦合到波矢为两者之和的码外张量态。总动量在耦合前后都为零。三支无质量张量要发生能量共振，波矢必须共线，而共线时这个纯张量三阶项消失。因此可在固定体积读数作一阶基变换，消去三个非零张量模的三阶项。较慢的极性媒介允许另一种过程。一个张量量子和两个媒介量子可以具有相同总能量与总动量，且三阶矩阵元非零。固定媒介质量与波速，Pell 方程给出无穷多个这样的共振，第一组可用到原码的一支张量模。共振阻止指定裸码投影在固定体积读数的一阶不变延拓。 [裸码的三阶耦合](https://github.com/the-omega-institute/trureturing-experiments/tree/3a28dc941c3c5958c8a5e2c97cec48a1ee91d1a5/experiments/quantum-geometry/cubic-tt-clock) [纯张量与混合共振](https://github.com/the-omega-institute/trureturing-experiments/tree/0166715f30ad7cffec3e05744ebbcaeb14cc73e2/experiments/quantum-geometry/cubic-tensor-resonance)

   固定体积的共振障碍也适用于连续形状能量。在同一个实能量附近选取两组范数有界、能量残差趋零的测试向量时，有界算子的两个交叉矩阵元之差趋于零。这一步已有 Lean 验证。缩小形状能量窗口可满足所需的近似能量条件，而混合顶点保留非零极限，所以允许一阶修正混合形状动量仍无法消去此共振。 [Lean 验证的有界交换子极限](lean:D5/S3/Quantum/Analysis/NullConeGravity/ResonantCommutator.tendsto_commutator_entry)

   也可以在固定体积区间直接跟踪转换。对 Pell 共振族保留六个波矢及相关极化，在总动量为零、粒子数一至五的扇区得到 $17$ 个占据态。用随体积变化的瞬时基写传播时，二次基连接的快相位在高波数极限下平均消去。两种相反动量的张量—媒介转换各留下同一耦合 $g=9\sqrt7/64$。若三阶项乘实系数 $\lambda$，对数体积区间长为 $L$，从张量对到指定单侧转换态的旋转表象振幅趋于 $-i\sin(\lambda gL)\cos(\lambda gL)$。在同一移动截断里，把协变导数平方后得到的二阶体积约束也给出这个正频极限，其负频振幅为 $O(w^{-1/2})$，其中 $w$ 是子模在参考体积的共振频率。 [移动截断下的体积演化](https://github.com/the-omega-institute/trureturing-experiments/tree/81c3a5322573df71b82e551aa99077675c9ec5c5/experiments/quantum-geometry/pell-volume-evolution) [二阶约束下的体积演化](https://github.com/the-omega-institute/trureturing-experiments/tree/0b8a9ff0ccd1a861394bcd358a74afd3159712de/experiments/quantum-geometry/pell-second-order)

   去掉动量截断时，两冻结体积的比较给出一个新条件。若直接等同裸张量的正则坐标与动量，体积读数 $a_0,a_1$ 之间的 Bogoliubov 混合系数是 $\sinh(a_1-a_0)$，与波数无关。非零体积差因而使系数平方和发散，冻结张量真空的截断重叠趋于零。相同的正则恒同映射在有质量的协变媒介上给出 $O(|k|^{-2})$ 的混合系数，在三维中可平方求和。两种自由度若要在指定的正则缩放族中分别满足条件，需要不同的缩放。去截断的体积传播和相互作用码空间仍待构造。 时空局域的模式读出仍是开放问题。 [冻结体积的 Fock 比较](https://github.com/the-omega-institute/trureturing-experiments/tree/09b4c803bcbc5747770446234709b66ac9c63cd6/experiments/quantum-geometry/frozen-volume-fock)

3. **死结三（等效原理与量子叠加）——共动归中与闭路输运。** 模型用同一份对角和捏合迹预算表征惯性与引力负载。对自由落体观察者旋量 $a_{\mathrm{fall}}$，按[§39.12.1](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-1) 用 $p \ominus_{\mathcal{Q}} a_{\mathrm{fall}}=\overline{a}_{\mathrm{fall}}\cdot p$ 重定心。取 $p=a_{\mathrm{fall}}$，有

   $$
   a_{\mathrm{fall}} \ominus_{\mathcal{Q}} a_{\mathrm{fall}} \;=\; \bigl[\lVert a_{\mathrm{fall}}\rVert^2 : \mathbf{0}\bigr] \;\equiv\; [1:0:0:0] \;.
   $$

   归中使基点回到单位旋子。若直接把端点比值 $U_{xy}=a_x^{-1}a_y$ 当作边输运，闭路上的因子逐一抵消。取 $a_0=1$、$a_1=(3+4i)/5$、$a_2=(3+4j)/5$，边 $1\to 2$ 的 $k$ 分量为 $-16/25$，三角闭路却满足 $U_{01}U_{12}U_{20}=1$。单边叉乘项描述两旋子之间的相对方向。要得到时空潮汐曲率，模型需要给出能产生非平凡闭路输运的边规则。

   同一个三角形也可以检验单位三球面上的列维–奇维塔输运。沿非对跖端点 $a,b$ 的最短弧，取三元迁移 $[p,q,r]=pq^{-1}r$，在 $a$ 与弧中点依次作测地反射 $s_p(q)=[p,q,p]$。中点的单位四元数为 $m/\lVert m\rVert$，其中 $m=a+b$。两次反射的复合为 $\tau_{a\to b}(q)=m\bar a q\bar a m/\lVert m\rVert^2$。对单位 $p$，线性延拓 $q\mapsto p\bar q p$ 固定 $\mathbb Rp$ 并反转其正交补，因此这两次反射在弧的平面中合成从 $a$ 到 $b$ 的旋转，固定平面的正交补。沿单位速大圆弧 $\gamma$，切向量 $\dot\gamma$ 的环境导数为 $-\gamma$，所以切向投影为零。平面正交补的常向量也始终切于球面，且导数为零。这些方向张成沿弧的切空间，故旋转在切空间上的限制正是平行输运。重合端点给出恒等，反足端点则需要另选弧。

   对单位四元数三角形 $a\to b\to c\to a$，设三条边均非对跖。令 $B=\bar a b$、$C=\bar a c$，并写 $x=\langle a,b\rangle$、$y=\langle b,c\rangle$、$z=\langle a,c\rangle$。左乘 $\bar a$ 是等距变换，把起点移到 $1$。在这组坐标中，把每条边的左因子写成 $1+b\bar a$ 的相应形式，则闭路的左分子为

   $$
   (1+\bar C)(1+C\bar B)(1+B)=2(D+v),
   \qquad D=1+x+y+z,\quad v=\operatorname{Im}B\times\operatorname{Im}C.
   $$

   展开时，$C\bar B+\bar C B=2(y+v)$，其余项给出 $2(1+x+z)$。投影掉基点方向后，$\Delta=\det G_3=(1-x^2)(1-z^2)-(y-xz)^2=\lVert v\rVert^2$。三个边分母的乘积为 $8(1+x)(1+y)(1+z)=4N$，其中 $N=D^2+\Delta>0$。左分子 $L=2(D+v)$ 的模方正是 $4N$，而闭路固定 $1$，故右分子为 $4N L^{-1}=\bar L$。于是闭路在基点坐标中是单位旋子 $(D+v)/\sqrt N$ 的共轭。它固定实方向和 $v$ 轴。当 $\Delta>0$ 时，对垂直于 $v$ 的虚向量 $X$ 展开共轭，得到

   $$
   X\longmapsto \frac{D^2-\Delta}{N}\,X+\frac{2D}{N}\,v\times X.
   $$

   因而按 $v$ 定向有 $\cos E=(D^2-\Delta)/N$、$\sin E=2D\sqrt\Delta/N$。交换 $b,c$ 保持 $D,\Delta$ 并将 $v$ 变号，得到逆映射。在同一条定向轴上，反向角是 $-E$（模 $2\pi$）。$D\ne0$ 时，由半角公式得 $\tan^2(E/2)=\Delta/D^2$。$D=0$ 时，$N>0$ 保证 $\Delta>0$，垂直于轴的平面转过半圈。例如 $1,(3+4i)/5,(-2-2i+j)/3$ 给出 $D=0$、$\Delta=16/225$，各边仍非对跖。$\Delta=0$ 时，旋子为实数 $\pm1$，闭路为恒等。这条冻结声明核对了四元数复合、平面系数、反向与两个退化边界。将边规则解释为列维–奇维塔输运用到上面的几何论证。[冻结声明](lean:D5/S3/Quantum/AURICOmega/HopfTransport/SignedTriangleHolonomy.signed_transport_spec) · [完整矩阵复算](https://github.com/the-omega-institute/trureturing-experiments/blob/c31d44fd9210349a6658eb397bf7f7693c5a503d/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md)

   对开头的三角形，闭路固定 $1,k$，把 $i$ 送到 $(15i+8j)/17$。然而 $1$ 与 $i$ 的固定轴 Hopf 读数原本相同，闭路之后分别为 $i$ 与 $(161i+240j)/289$。因而不存在一个只接受该固定轴 Hopf 读数、却能对每个单位四元数给出正确闭路输出读数的函数。Lean 核对了三个显式反射复合与这一反例。[冻结声明](lean:D5/S3/Quantum/AURICOmega/HopfTransport/DescentRefutation.result)

   这里的输入是固定的单位圆度规、按序给定的顶点和最短弧。格拉姆数据给出转角余弦，定向后的完整输运还用到切空间中的轴 $v$。八分片克莱因瓶还需给定各面度规与边等距粘合，包括反向接缝。八个单位球面八分片在正则部分给出 $K_G=1$，四个锥点各有锥角 $3\pi$ 与角亏 $-\pi$，合并面内的 $4\pi$ 得总曲率零。闭路穿越反向接缝的奇偶性决定其定向符号。球面展开的标架变化也依赖粘合，相关冻结声明覆盖在四个顶点均为简单分支的二重粘合上的有限闭路四面体置换。锥角与曲率积分来自球面度规及高斯–博内手算。[§39.11 八分片粘合与球面展开](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-2) · [有限闭路置换的冻结声明](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/DevelopingTransport.branched_cover_full_holonomy)

   本节下文的洛伦兹输运又需要凸正规邻域内的带符号测地间隔、带标定的端点切标架及探针位置。它从这些数据估计混合导数并取极分解的等距因子，近似短边的平行输运，从小闭路的二阶项读取曲率作用。圆球面闭路和锥度量计算各使用其给定度规，三种构造的输入中都没有捏合率或纯度亏损。[间隔边输运的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/2f43144a406588d5fe62b5043aa85fb0f80c5a42/experiments/quantum-geometry/geodesic-interval-edge)

   若另加一条制备规则，给定射线后均匀抽取相位再输运，结果就变成一个平均操作。写闭路为 $q\mapsto LqR^{-1}$，令 $c$ 为 $R^{-1}iR$ 在 $i$ 轴上的分量。相位平均消去垂直分量，使布洛赫向量先按比例 $c$ 缩放，再由 $L$ 转动。在最后一次旋转之前，保迹映射为 $D_c(X)=cX+(1-c)\operatorname{Tr}(X)I_2/2$。归一化 Choi 矩阵沿 Bell 态的特征值为 $(1+3c)/4$，其三维正交补上的特征值为 $(1-c)/4$。这个平均操作能作用于任意复合态的一侧，当且仅当 $c\ge-1/3$。Lean 核对了均匀相位平均、两点等权平均以及完全正性阈值。[冻结声明](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PhaseAverageChannel.phase_average_spec) 把原三角形整体转到和乐轴与 $i$ 重合的位置，和乐角保持不变，$c$ 却从 $15/17$ 变为 $1$。所以即使采用均匀相位制备，和乐角也不足以确定去极化量。[有理算例与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b6f8c04a52f525737be667c02df47bdebd208d9d/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md)

   固定轴的确定性下降也可用同一条冻结定理判定。任一 $q$ 与 $qi$ 的输入射线相同，其输运输出读数的距离平方为 $4(1-c^2)$。若存在确定性下降，必有 $c^2=1$。反过来，这个条件让每一对的实际输出都等于共同平均，因此输出是 $c\,Lh_i(q)L^{-1}$。单位右旋子下，这正等价于 $R^{-1}iR=\pm i$。在已有的旋量复结构中，右乘 $R^{-1}$ 分别保持或翻转复结构，因而诱导酉或反酉操作。负号对应 $c=-1$，归一化 Choi 谱包含 $-1/2$。

   两个相距四分之一圈的四元数相位等权时，所得平均与均匀制备相同。原三角形取权重 $3/4$ 和 $1/4$ 时，对同一射线换用两个相差四分之一圈的相位原点，平均读数的距离平方变为 $64/289$。逐拍套用均匀平均信道时，在模型中为每一拍重新制备条件相位。[相位偏差复算](https://github.com/the-omega-institute/trureturing-experiments/blob/1741e09ae9d7dd318a579d2ba5bb45397fa803b6/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md)

   若模型允许相位分布随输入射线变化，去掉左端旋转后，输入 Bloch 向量 $r$ 的所有相位读数都在圆心 $cr$、半径 $\sqrt{1-c^2}$ 的切向圆上。若平均读数对 $r$ 是仿射的，径向恒等式 $r\cdot M(r)=c$ 强制它具有形式 $M(r)=cr+a\times r$。比较 $r$ 与 $-r$ 先排除平移项，再由二次型恒定得到线性部分的对称分量为 $cI$。可以用均匀相位读数和指向 $a\times r$ 的圆周读数混合实现这个平均。后者的权重为 $|a\times r|/\sqrt{1-c^2}$，因此对所有射线可行的条件是 $|a|\le\sqrt{1-c^2}$。偏移为零时完全均匀取相位。切向圆上读数的平均落在半径 $\sqrt{1-c^2}$ 的圆盘内，取与 $a$ 正交的 $r$ 便得必要性。半径为零时只能取 $a=0$（手工推导）。 再看两步原生模型。沿最短弧依次经过 $1,(-1+2i-2j)/3,(1+2j-2k)/3$ 回到 $1$，第二步反向绕行。正向输运将 $i,j,k$ 循环送到 $j,k,i$，反向作逆置换。两次输运都把 $i$ 送到与它正交的方向，按所引实验的相位分布单独标定时，两步各自完全退极化。若保留第一步输出的提升态并关联两步的相位符号，射线上的仿射终点仍可有非零振幅。首步选块的概率只能依赖输入射线时，振幅上限为 $288/625$。若可依赖完整输入提升态，上限为 $72/125$，此时归一化 Choi 矩阵的最小特征值为 $-19/500$。 [相位配置与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-native-affine-endpoints.md) · [平衡矩盘的形式证明](lean:D5/S3/Quantum/AURICOmega/HopfTransport/NativeMomentDisks.balanced_law_disks)

   沿非零的 $a$ 选取第三个 Bloch 轴。若 $a=0$，第三轴可任取。记 $w=|a|$，则统一的线性单比特映射把 $(x,y,z)$ 送到 $(cx-wy,wx+cy,cz)$。Lean 验证了它保持迹，并且完全正当且仅当 $-1/3\le c\le1$ 且 $4w^2\le(1-c)(1+3c)$。例如 $c=0$ 时，$w=1/2$ 恰在边界，$w=3/5$ 仍把 Bloch 球映入自身，但其归一化 Choi 矩阵有特征值 $-1/20$。 [冻结声明](lean:D5/S3/Quantum/AURICOmega/HopfTransport/SkewPhaseChannel.skewMap_spec) · [六组有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/034348ffe944299c6f7ac8ea787ea890588e8bdd/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md) 将此原生模型推广到 $n$ 个产品提升态，用乘积为正的均匀符号掩码关联第二步。各真子系统仍完全退极化。设局部斜转移幅度为 $\eta\le72/125$，则联合终点的线性延拓正性恰要求 $(2\eta)^n\le2$，完全正性恰要求 $\eta\le1/2$。折叠区域如何实现 Bell 读出仍开放。 [多原胞复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-native-parity-resets.md)

   两个原胞即使各自测得同一个斜相位信道，也还需指定同次运行中两个误差标签的联合分布。这里取一个预制单态，两边先施加泡利门，再施加同一个固定旋转。令 $d=\sqrt{c^2+w^2}$，边缘概率均为 $(1+c+2d,1-c,1-c,1+c-2d)/4$（按 $I,X,Y,Z$ 排列）。各向同性输出的关联张量为 $-tI_3$ 时，在所有满足边缘条件的联合分布中，可达参数恰为 $\max(-1/3,2d-1)\le t\le1$。[固定泡利边缘下的冻结定理](lean:D5/S3/Quantum/AURICOmega/HopfTransport/WernerPauliCoupling.exists_hopfWernerTensor_iff)

   有理三角形 $1,(3+4i)/5,(-5+12j)/13$ 给出 $c=7/25$，再取 $w=28/75$，则 $d=7/15$，所以最小的 $t$ 是 $-1/15$。同一单胞信道允许 $t=0$ 的完全混合输出，也允许 $t=3/4$。后一组用 $A_0=-X,A_1=-Y$、$B_{0,1}=(3X\pm4Y)/5$ 测得 CHSH 值 $21/10$，超过界 $2$。各分支只施加局域幺正门，可分输入保持可分。共享单态的制备和联合分布的选择都是这套两胞模型的输入。[两胞精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/f01b3a08cf0f927adc04a15ed09303f39524d7ab/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#同一单胞信道的两胞-bell-读数)

   允许三轴相关强度各自变化时，可把输出写成四个 Bell 态的概率混合。记两侧相同的泡利标签边缘为 $p$，异或标签的分布为 $q$，其中 $0$ 表示恒等门。可达的 $q$ 恰好是概率单纯形内满足
   $1-q_0-q_k\le 2\min(p_0+p_k,1-p_0-p_k)$ 的点，其中 $k=X,Y,Z$。每条约束把标签分成 $\{0,k\}$ 和补集。两个方向的跨组概率相等，各自受两侧概率预算的限制。充分性用三个非零差分的边权构造联合表。共同旋转只改变关联张量的坐标。 [三条切割约束的冻结定理](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingCuts.exists_coupling_iff)

   固定两侧的边缘 $p$ 后，还可求输出纠缠负度的最小值。令 $m=\max_i p_i$。最大权重的标签在两侧同时出现的概率至少为 $2m-1$，所以恒等门标签的差分权重满足 $q_0\ge2m-1$。以最大权重标签为中心的星形联合表达到负度下界 $\max(0,2m-3/2)$。Bell 对角态的负度为 $\max(0,\max_k q_k-1/2)$，零负度时可分。因此存在可分输出恰当 $m\le3/4$。对上面的 Hopf 信道，最大边缘权重为 $(1+c+2d)/4$，可分边界是 $c+2d\le2$。在 $d>2/3$ 且 $c+2d\le2$ 的区域，任何可分输出的关联张量都偏离 $-tI_3$ 的形式。 [Bell 对角态的可分条件](ch13-s02-bell-states.md) · [最小 Bell 权重负度的冻结定理](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingNegativity.minimum_bell_weight_negativity) · [精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/f745db156d9c1048899f5e9d3e13f14ee78645c1/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#最小纠缠负度与可分输出)

   两侧的泡利标签边缘也可以不同。仍取预制共享单态，两侧使用同一套泡利标签，允许任意具有固定边缘 $p,r$、且与测量设置无关的联合分布。令 $m_p=\max_i p_i$、$m_r=\max_j r_j$。可达到的最小负度是 $\max(0,m_p+m_r-3/2)$，所以存在可分输出恰当 $m_p+m_r\le3/2$。对固定异或标签 $k$，其权重的尖锐下界是 $\max(0,\max_i(p_i+r_{i\oplus k}-1))$。调换联合表的列使第 $k$ 类移到对角线后，若某个正对角格的行和列之外还有正质量，就能沿一个 $2\times2$ 子表转移质量，保持边缘并严格降低对角和。若各坐标的最小值都低于 $1/2$，可以把一个超出 $1/2$ 的权重通过凸插值调到 $1/2$，其余权重的总和也就降到 $1/2$。例如，$p=(4/5,1/5,0,0)$、$r=(0,1/10,9/10,0)$ 的最大权重出现在不同标签上，仍有至少 $1/5$ 的输出负度，可以取到等号。 [两侧边缘不同时的冻结定理](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingUnequal.minimum_bell_weight_negativity) · [推导与精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/8c3b678aa5e70050facd287d5e81f733d20eebfb/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#两侧泡利边缘不同时)

   已指定目标 Bell 分布 $q$ 时，三个切割也足以判定它能否由同一张联合表产生。对每个非恒等标签 $k$，令 $s,t,u$ 分别为 $p,r,q$ 在 $\{0,k\}$ 的补集上的概率。完整条件是三组都满足 $|s-t|\le u\le\min(s+t,2-s-t)$。单个切割把原问题压成两个二值标签及它们的异或，区间的四条不等式对应四个二值联合概率非负。三组切割的共同充分性来自 Kimura-3 多面体的三叶情形。令 $p=r$ 即还原同边缘的三个上界。精确复算可以从任意可行的有理三元组 $p,r,q$ 重建联合表。 [三条切割的冻结定理](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingUnequalCuts.exists_coupling_iff_cuts) · [原文定理 4.5](https://arxiv.org/pdf/1409.4130#page=10) · [联合表重建](https://github.com/the-omega-institute/trureturing-experiments/blob/5b14911751467365a0e1b40b7f6963dfcf103f80/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#指定-bell-分布的可达性与联合表重建)

   这个可达域还能给出最小的自旋 CHSH 值。记两侧边缘在三个非平凡特征上的期望为 $x_k,y_k$，令 $A_k=\max(0,|x_k|+|y_k|-1)$。单个异或特征的绝对值至少为 $A_k$，而同一张联合表能同时达到三个下界。先优化无迹二值自旋测量的四个方向，再在联合律中求最小，得到 $2\sqrt{A_{(1)}^2+A_{(2)}^2}$，其中 $A_{(1)},A_{(2)}$ 为最大的两个 $A_k$。若允许确定性测量 $\pm I$，还须与 $2$ 取最大，严格违背的条件相同。三个有理例的最小负度同为 $1/5$，最小自旋 CHSH 值的平方分别为 $4$、$116/25$ 和 $72/25$。 [最小平方分数的冻结定理](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingCHSH.optimal_spin_chsh_squared) · [Horodecki 判据](https://doi.org/10.1016/0375-9601(95)00214-N) · [精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2043e3813b8f2052b1fd24bd938434e31ae814fd/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#固定两侧边缘的最小-chsh-值)

   最大自旋 CHSH 值也由这三个切割区间决定。记 $z_k$ 为输出的异或特征期望，$[L_k,U_k]=[|x_k+y_k|-1,1-|x_k-y_k|]$。选两个轴 $i,j$，令 $k$ 为余轴。投影保留的点恰好满足 $z_i\in[L_i,U_i]$、$z_j\in[L_j,U_j]$、$|z_i+z_j|\le 1+U_k$ 与 $|z_i-z_j|\le1-L_k$。在这片区域内，$z_i^2+z_j^2$ 的最大值在四条坐标区间的边上达到。固定一个坐标为边界值，另一个坐标取绝对值较大的可行端点。比较三个轴对的十二个候选并乘以 $4$，就得到最大自旋 CHSH 值的平方。一个联合表达到该上界。 [最大平方分数的冻结定理](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingCHSHUpper.maximal_spin_chsh_squared) · [精确复算与取等表](https://github.com/the-omega-institute/trureturing-experiments/blob/612f17838d8acb5c74f1f7ddd4b754c62ab5e7bb/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#固定两侧边缘的最大-chsh-值)

   逐轴独立取最大可能高估可达分数。若 $p=(1,1,2,7)/11$、$r=(1,4,3,3)/11$，真实最大平方为 $424/121<4$，逐轴估算却是 $648/121>4$。沿两张取到最小值与最大值的联合表作线性插值，最优读数连续变化，所以两端之间的每个值都可达。下端大于 $2$ 时所有联合律都严格违背，上端至多为 $2$ 时没有联合律严格违背，其余情形由联合律决定。这个判定沿用预备共享单态、共同 Pauli 标签和设置独立的联合律。 [校准误差复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#两侧边缘校准误差下的-chsh-判别)

   即使两侧泡利标签边缘固定，从 Bell 输出估计联合噪声的漂移也可能低估其大小。令两侧都在 $0,X,Y$ 上均匀，取 Bell 输出 $q_t=(1,2t,0,2(1-t))/3$，其中 $0\le t\le1$。每个 $q_t$ 对应唯一的联合表 $M_t$。比较任意 $s,t$，联合表的总变差为 $|s-t|$，Bell 输出的总变差为 $2|s-t|/3$。两个端点甚至需要两张支撑不相交的联合表。 [唯一性与总变差定理](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingXorDrift.xor_lift_drift_spec) · [有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#异或输出低估联合表的总变差)

   第三条边能让联合表在 Bell 输出固定时仍然变化。令两侧的 $Z$ 标签质量均为零，记 $b_0=p_0-r_0$、$b_Y=p_Y-r_Y$。把三个标签连成 $0\to X\to Y\to0$ 的三角形，三条边的总质量依次为 $x=q_X,z=q_Z,y=q_Y$。令 $t=M_{Y0}-M_{0Y}$，则沿三条边的有向差依次是 $t+b_0,t-b_Y,t$。每条边的两个表元是边质量加减有向差之后的一半。各对角项是同一标签的两侧边际之和减去相接两条边的质量之后的一半。给定等总质量的 $p,r,q$，当且仅当三个对角项非负且 $L\le U$ 时存在联合表，其中 $L=\max(-x-b_0,-z+b_Y,-y)$，$U=\min(x-b_0,z+b_Y,y)$。所有联合表恰由 $t\in[L,U]$ 给出。 [环流区间定理](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingCirculation.circulation_fiber_iff)

   固定输出和边际时，两张表只在六个非对角项上变化，每项差的绝对值都是环流差的一半。因此联合表总变差的最大值是 $3(U-L)/2$，两张端点表取到该值。取两侧边际均为 $(1,1,1,0)/3$，让三条边各有质量 $\epsilon\in(0,1/3]$，正向与反向的两张端点表相差 $3\epsilon$。在预制共享单态、共同泡利坐标和按联合表随机施加两侧泡利门的模型中，两表给出同一个 Bell 对角输出态。 [联合表总变差直径定理](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingCirculation.circulation_diameter) · [有理数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#三标签联合表的环流区间)

   当四个泡利标签均可出现时，给定两侧边际与 XOR 输出，联合表还剩六个异轴泡利字符系数。可分别在两端制备对应泡利轴的正本征态，沿同一轴读出并取两个符号的乘积均值。这里假设积态读数与预制共享单态的 Bell 读数使用同一个联合泡利律，并共用泡利坐标。若两张表的六项系数各相差至多 $\delta$，其总变差至多 $\min(1,9\delta/8)$。同一组公共的两侧边际和 XOR 分布 $(3,2,2,2)/9$ 对每个 $\delta\ge0$ 都能取等。反演只需六个缺失字符，绝对值和在 64 个符号角点取到最大值。取等的端点表支撑不交，沿两表之间插值便得到较小误差下的见证。 [尖锐总变差界](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingReadoutCalibration.fixed_readout_sharp) · [精确有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#六组局域读数的尖锐误差界)

   若两边的第四个标签 $Z$ 都没有权重，三角形只剩环流一个自由度。任取一项异轴读数，两张表的总变差恰为该项读数绝对差的 $3/4$。若允许两边 $Z$ 的边际权重之和至多为 $\eta$，而这一项读数相差至多为 $\delta$，则总变差的尖锐上界是 $\min(1,3\delta/4+6\eta)$。两个误差源都能达到各自的系数。特别是 $\eta=1/6$ 时，该项读数完全一致的两张表仍可支撑不交。每一对取等表共享相同的两侧边际和 XOR 输出，这组公共分布可随容差与所选轴对变化。 [单项异轴读数的尖锐界](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingTriangleReadout.sharp_single_readout) · [精确有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#单项跨轴读数与第四标签权重)

   若两张表的异轴读数可以精确比较，选择 $(X,Y),(Y,Z),(Z,X)$ 三项，或选择相反方向的三项。两张归一化的非负联合表共用行边际、列边际和 XOR 输出，且在这三项上一致。若两侧 $Z$ 的边际权重之和至多为 $\eta\ge0$，其总变差的尖锐上界为 $\min(1,2\eta)$。若已知两侧各自的 $Z$ 边际权重 $p_Z,r_Z$，总变差还不超过 $4\min(p_Z,r_Z)$。因此，任一侧的 $Z$ 权重为零时，这三项读数与公共分布一起唯一决定联合表。对任意两项异轴读数，都可以构造在这两项上一致、总变差恰为 $\min(1,4\eta)$ 的两张表，并满足同样的分布条件。比如 $\eta=1/8$ 时，三项循环读数将最坏歧义限制在 $1/4$，任意两项则允许至少 $1/2$。循环选择让未测的三个傅里叶系数各占一个行轴和一个列轴。两表之差在第四行与第四列上的绝对值和（交点计两次）恰为全表的一半。取等构造中的公共分布可随 $\eta$ 和测量选择变化。 [三项循环读数的尖锐界](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingReadoutCalibration.cyclic_exact_readout_sharp) · [两项读数的下界](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingReadoutCalibration.two_exact_readouts_obstruction) · [精确有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#多项精确读数的选择)

   实际校准若给定两边的完整边际与 XOR 分布，三项精确循环读数的最坏歧义还可以直接算出。每条 Klein 切割把四个标签分成两类，用这三组分布即可算出两个二元标签的四个联合格概率。把三组分布的 12 个单标签概率和三条切割的 12 个联合格概率一同取最小，记为 $m$。任一有向循环的尖锐总变差界是 $4m$，取等时三个共同读数可随表对变化。例如，若三组分布的最小单标签概率是 $1/5$，而最小切割格的概率是 $1/10$，最大总变差就是 $2/5$。差表的正部与负部在每个单标签和切割格内各占总变差的四分之一。取等构造用三切割判据重建两表共同的剩余质量。 [固定三组分布的尖锐界](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingReadoutCalibration.cyclic_exact_fixed_law_diameter) · [精确有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#固定三组分布下的精确循环直径)

   若三个精确读数的数值也已给定，记下与它们对应的有向循环。从任意一张实现该记录的非负归一化联合表出发，三个未测 Klein 特征标的符号组合把 16 个表格位置分成四块，每块四格。分别减去各块的最小格值，得到剩余表 $C$，记四个最小值之和为 $\rho$。每张实现同一记录的联合表都唯一地由 $C$ 加上四个块常数 $y_s$ 得到，其中 $y_s\ge0$ 且 $\sum_s y_s=\rho$。记录唯一决定 $C$ 与 $\rho$。相容联合表之间的最大总变差是 $4\rho$，且可由单纯形顶点取得。$\rho=0$ 时记录唯一确定联合表。例如，两边的边际与 XOR 分布都均匀时，同一个有向循环的读数 $(0,0,0)$ 允许总变差达到 1，而读数 $(1,0,0)$ 唯一确定联合表。 [固定循环读数记录的单纯形与直径](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingCycleFiber.cyclic_at_record_simplex_diameter) · [精确有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#固定三项循环读数的可行表)

   相容性也能直接从记录判定。令 $g_k$ 是选定循环中第 $k$ 项读数，$(a_k,b_k)$ 是对应的两个轴。先以 $(p_i+r_j+q_{i\oplus j})/4-1/8$ 为第 $(i,j)$ 格的基值，再加上 $\sum_k g_k\chi_{a_k}(i)\chi_{b_k}(j)/16$。所得实数表具有给定的两条边际、XOR 分布和三个读数，且三个未测跨轴系数为零。沿用上面的四个块，记各块最小值的和为 $\rho$。有非负联合表实现该记录，当且仅当 $\rho\ge0$。相容时，最大总变差仍是 $4\rho$。例如，三组分布均匀时，三个读数 $(1,1,-1)$ 各自可实现，但不能由各测量设置共用的一张经典联合表同时实现。 [相容性判据与尖锐直径](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingCycleFiber.cyclic_record_compatibility) · [精确有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#固定三项循环读数的可行表)

   在三组分布都精确均匀时，还可算出误差容许到多大就无法排除共同联合表。设三项测得读数 $g$ 的每个分量都在 $[-1,1]$。对符号乘积为 $1$ 的四个三元组 $t$，计算 $1+g\cdot t$。把这四个数的最小值取负，再与零取较大者，记为 $d$。使三项记录同时相容所需的最小逐项误差是 $d/3$，且存在联合表达到这一容差。例如，测得 $(1,1,-1)$ 时，最小容差是 $2/3$，可由相容读数 $(1/3,1/3,-1/3)$ 达到。精确均匀校准下，若三项的同时误差上界都严格小于 $2/3$，该记录就排除了各设定共用一张经典联合表的假设。 [均匀循环记录的尖锐误差容差](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingCycleTolerance.uniform_cycle_tolerance) · [有理数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#固定三项循环读数的可行表)

   对任意固定且可行的两侧边际和 XOR 分布，也能精确求出最小逐项容差。把有符号表代在观测值 $g$ 上，每个块选一格。所选四格之和乘以 16 记作 $c$，四格的已测符号三元组之和记作 $A$。对单条约束和等权合并后法向量沿坐标轴的约束对，分别计算 $-c/\|A\|_1$，其中合并时同时平均 $c$ 和 $A$。取这些数与零的最大值，便得到最小容差。零法向量无需计入。存在一张共同非负泡利表，在保持三组分布的同时以这一容差实现修正读数。 [固定任意可行分布的容差定理](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingNonuniformTolerance.sharp_nonuniform_cyclic_tolerance)

   满支撑对照取 $p=(17,29,13,5)/64$、$r=(25,5,13,21)/64$、$q=(5,9,33,17)/64$，正向观测为 $(0,-1,0)$。最强单条下界为 $3/8$，约束对给出精确值 $9/16$，在修正读数 $(-1,-7,-1)/16$ 取等。 [两种循环的有理数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#固定非均匀标定的最小循环读数容差)

   这组三项均值也可由同一个固定的双量子比特信道给出。令 $A=X\otimes Y$、$B=Y\otimes Z$、$C=Z\otimes X$，把每次输入替换为 $\rho=(I+A)(I+B)/4$。因为 $AB=BA=-C$，这是秩一态。两侧输出约化态均为 $I_2/2$，局域信道层析对应均匀泡利分布，原坐标系下的四个 Bell 概率也都是 $1/4$。以两端各自的正本征态作输入并沿制备轴读出时，三项乘积均值是 $(1,1,-1)$。因此在该协议下，能以 $\langle A+B-C\rangle$ 区分两种模型。共同经典泡利表的上界是 1，该固定量子过程给出 3。若把输出换成 $v\rho+(1-v)I_4/4$，则三组校准仍均匀，共同表的相容阈值是 $v=1/3$。若两侧独立平衡地选择正负输入并用输入符号校正输出，同一信道的三项读数都为零。[固定替换信道和经典误差阈值](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingFixedReplacement.fixed_replacement_cyclic_separation) · [两种协议的有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#固定替换信道的循环读数对照)

   两种 Bell 校准可以给同一个信道不同的共享表判定。令 $S=\operatorname{diag}(1,i)$。信道以等概率用 $S\otimes S$ 或其伴随作共轭，再以固定权重 $\varepsilon\in[0,1]$ 混入完全退极化。两侧局部律均为 $(1-\varepsilon)(\delta_I+\delta_Z)/2+\varepsilon u$，其中 $u$ 是均匀四标签律。对任一循环方向，四种正负输入的交叉轴读数都为零，平衡符号修正后仍为零。

   只用共享单态校准时，Bell 标签律为 $(1-\varepsilon)\delta_I+\varepsilon u$。共享表的最小逐项容差为 $\max(0,1-2\varepsilon)$。把标签分成 $\{I,Z\}$ 和 $\{X,Y\}$，XOR 律固定跨类质量为 $\varepsilon/2$，两个局部律把非常用标签之间的质量固定为 $\varepsilon/4$。在 $\{I,Z\}$ 内，造成阻碍的异轴符号失配还需要至多 $\varepsilon/4$ 的 XOR $Z$ 质量。因此失配总质量至多为 $\varepsilon$。显式非负表在低噪声取等，从 $\varepsilon=1/2$ 起用全均匀表插值可实现零读数。

   若等概率制备四种 Bell 态并按输入和输出标签的 XOR 评分，无噪声的两支共轭固定 $I,Z$，交换 $X,Y$。所得 XOR 律与局部律相同。将两侧分别在 $\{I,Z\}$ 上独立均匀的表与全均匀表按噪声权重混合，可以同时实现三组校准和零读数。 [两种操作校准的精确容差](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingBellCalibration.correlated_phase_bell_calibration) · [33 个噪声值的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#同一相位信道的两种-bell-标定)

   对所有固定的双量子比特完全正保迹信道，要求两个循环方向各自都有一张非负联合表，同时匹配两侧层析律、Bell 输入输出 XOR 律和该方向的三项有符号读数。这个要求成立当且仅当四种 Bell 输入等概率。表可以随信道和循环方向而变。逆向证明只需要四个输入权重为实数且总和为一。

   若权重不均匀，取一个满足 $M=\mu(I)+\mu(t)\ne 1/2$ 的非单位轴 $t$。以等概率实施 $U_+\otimes U_+$ 和 $U_-\otimes U_-$ 的共轭，其中 $U_{\pm}=(I\pm i\sigma_t)/\sqrt{2}$。两侧层析律都在 $\{I,t\}$ 上等概率，Bell 零 XOR 质量为 $M$。每个循环中恰有一对轴都避开 $t$，它的有符号读数为零。任何具有上述两侧边际的非负表，在这对轴的系数都等于 $2m_0-1$，其中 $m_0$ 是表自己的零 XOR 质量。一旦再匹配 Bell 校准，该系数就是 $2M-1$，与零读数矛盾。同一信道使两个循环都不相容。 [均匀 Bell 抽样的充要条件](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingBellSampling.uniform_bell_sampling_cycle_iff) · [精确有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#均匀-bell-输入与共同泡利表)

   偏置的 Bell 抽样还能使三组校准分布本身就排除同一张非负联合表。令 $\mu$ 为相对于单态标记的四个 Bell 输入标签的分布。若 $\mu$ 非均匀，至少有一个非单位泡利轴 $t$ 使 $\mu(I)+\mu(t)\ne 1/2$。记这对标签与其补对中较重一对的概率为 $M>1/2$。在两端都绕 $t$ 旋转，按哪一对较重选取同向或反向角度，再将同时反转两个角度所得的信道等权混合。这个混合使两端的局部泡利传输都对角化。令 $\lambda$ 为转角参数的平方正弦，两端局部校准律都是 $(1-\lambda)\delta_I+\lambda\delta_t$。Bell 抽样中，较重的一对以概率 $4\lambda(1-\lambda)$ 互换，其余一对保持原标签。因此同一信道测出的 XOR 质量为 $q(t)=4M\lambda(1-\lambda)$。

   若共同非负表有这么两条局部边缘，出现 XOR $t$ 至少要求一端出现 $t$，故 $q(t)\le 2\lambda$。在 $\lambda=(2M-1)/(4M)$，观测超过此上界的差额为 $(2M-1)^2/(4M)>0$。这是固定轴上、该混合旋转族内所有角度与两种方向选择可达到的最大差额。例如，输入始终取单态时，$M=1$，在 $\lambda=1/4$ 有 $q(t)=3/4$，而共同表的上界是 $1/2$。这个反例只用两组局部校准与一组 Bell 校准。 [偏置 Bell 抽样的校准差额](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingBiasedBell.biased_bell_calibration_obstruction) · [精确有理数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#非均匀-bell-输入的标定不相容)

   如果每次 Bell 实验都制备单态，可求出所有双量子比特完全正迹保持信道中的最大校准差。用同一信道得到两侧泡利校准律 $p,r$ 和指定非单位轴 $t$ 的 Bell XOR 概率。对具有边际 $p,r$ 的非负表，XOR 等于 $t$ 的最大概率恰为 $\sum_i\min(p_i,r_{i\mathbin{\oplus}t})$。每个目标格子的共同质量可先取其两侧边际的较小者，再配对剩余质量。[固定边际的锐界](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingSingleXorMass.sharp_single_xor_mass)

   实测 Bell XOR 概率减去这个上界，在全部这样的信道中最大为 $3(1+\sqrt{129})/64$。迹保持的四 Kraus 算符构造在每个非单位轴上达到等号。有理复算给出一组相邻控制，实测概率为 $467/492$，非负表上界为 $91/246$，相差 $95/164$。这里固定了单态输入，并用同一信道进行两侧校准。[单态锐差额](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingSharpSingletGap.sharp_singlet_matching_gap) · [三个轴的精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#单态输入的最大-bell-校准差额)

   固定任意可由共同联合表实现的两侧边际和 XOR 分布后，还能精确限制某一符号型的概率。对选定循环的任一符号乘积为正的三元组 $t$，四个对应格恰好各交每个行、列、XOR 标签及三个二元 Klein 切割中的每个联合格一次。在四格中的每一格，取对应三个单标签概率和三个切割格概率的最小值，四个最小值之和是可达到的最大符号型概率。读数为 $h$ 时，该符号型概率等于 $(1+t\cdot h)/4$，因此上界可直接与三项读数对照。一组有理校准中，单标签概率允许上界 $1/3$，而切割约束使最大概率为零。[符号型概率的可达上界](lean:D5/S3/Quantum/AURICOmega/HopfTransport/PauliCouplingPatternMass.sharp_pattern_mass) · [精确有理数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#固定非均匀分布下的循环符号概率)

   例如，取 $c=3/5$、$w=8/25$、$d=17/25$。在同一单胞信道下，所有各向同性输出均有 $t\ge9/25>1/3$，所以都含纠缠。另一个满足相同边缘的联合表给出三轴反关联强度 $(9/25,9/25,1/5)$。按这三个权重混合对应轴上的反向泡利本征乘积态，再把余下的 $2/25$ 给完全混合态，就得到可分输出。 [联合表与精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9d16431d7bbc81e27d3d57a59e0ed5afb09c64e1/experiments/ch39-omega-research/replay/ch39-hopf-holonomy-channel.md#全部-bell-对角输出的切割条件)

   [@thm-ch34-vacuum-ppwave-weyl-focusing-and-diamond-volume] 的真空平面波提供可区分的对照。对书中的 Brinkmann 度规，取波幅 $A=3/7$，沿 $u,x$ 边长为 $2/5,5/6$ 的定向矩形平行移动，得到零方向旋转，系数为 $s=A(2/5)(5/6)=1/7$。把波幅换成 $-3/7$，系数变为 $-1/7$，平直情形 $A=0$ 给出恒等输运。模型还需从世界算符的网络数据给出一条边规则，在同一取向约定下重现这三种读数。 [有理闭路复算](https://github.com/the-omega-institute/trureturing-experiments/tree/7d4944ab66d7c02c05ac657fead5b417bb08b12b/experiments/quantum-geometry/world-operator-loop-holonomy)。

   若闭路输运只保留洛伦兹共轭类，屏幕半转就会互换上述正负系数。有理洛伦兹助推还能把非零零旋转共轭到一列趋向恒等变换的矩阵。因此，任何连续的共轭不变标量在这一族闭路上都读取平直值。标定观察者的单位时钟向量 $T$ 和有向屏幕轴 $X$ 后，$g(X,(H-I)T)$ 才记录这一方向的有符号分量。这里 $H$ 是同一基点的闭路输运。候选边规则还须在两个端点独立换框时保持协变。 [带标架的闭路复算](https://github.com/the-omega-institute/trureturing-experiments/tree/14ce1d41e7a9b8e83a7eb87d82bec1043808bd4b/experiments/quantum-geometry/world-operator-holonomy-markings)。

   若边规则只能读两个端点的标记，独立换框协变性就要求两个标记的稳定子都平凡。钟向量在其静止空间仍容许全部空间旋转，一个有向轴仍容许绕轴转动，两个独立有向轴可确定正向洛伦兹标架。旋量输运还需给出旋量提升，因为中心元 $-I$ 固定一切向量标记。即使端点已给出完整标架 $g_x,g_y$，同一标架轨道上、对相同标记给出恒等的通用端点规则也只能是 $g_y g_x^{-1}$，沿闭路逐项抵消。若另给边转移 $K_{yx}$，协变边规则 $g_yK_{yx}g_x^{-1}$ 就能承载非平凡闭路。用前面的平面波边数据，正反闭路给出 $\pm1/7$。 [端点标记与边输运的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/8609cdc185ad28a5c8c6f9b8543a54983c675d45/experiments/quantum-geometry/endpoint-frame-marks)

   带标定的测地间隔可以提供这样的边数据。在凸正规邻域中，令 $\sigma(x,y)$ 为带符号的测地间隔平方的一半。把混合导数 $-d_xd_y\sigma$ 的第一个指标抬高，再取洛伦兹极分解的等距因子，就得到从 $y$ 到 $x$ 的协变输运近似。交换端点会得到其逆。对仿射步长 $h$ 的短边，误差从五阶开始，首项是 $h^5[K_0,K_1]/720$，其中 $K_0$ 是平行标架中的测地偏离算子，$K_1$ 是沿边方向的导数。偏振随相位变化的真空平面波可使这一项非零。用标记切向量在两端各取正负探针，最多 64 次精确间隔读数即可保留小闭路输运的二阶曲率项。此构造以探针位置和测地间隔为输入。 [区间边输运的证明与有理复算](https://github.com/the-omega-institute/trureturing-experiments/tree/2f43144a406588d5fe62b5043aa85fb0f80c5a42/experiments/quantum-geometry/geodesic-interval-edge)

   即使已知完整的带标记联络，两条独立的零旋转方向仍容许度规族 $\alpha g+\beta\,du^2$，其中 $\alpha>0$。[有限标架内的不变形式分类](lean:D5/S3/Geometry/Lorentz/PlaneWaves/PlaneWaveMetricCalibration.invariant_iff) 对实对称形式也包含退化情形。两个带标记的仿射测地钟可补足这两个参数，只要两只钟的固有时平方对参数的读数线性独立。有理例中两种度规的全部输运和第一只钟完全一致，第二只钟的固有时分别为 $2$ 与 $3$。两种度规可经改变标记的坐标变换互换。 [带标记度规与两只钟的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/0ba7aa20ac01eeb201942c244b9066c3cccb4d9b/experiments/quantum-geometry/parallel-clock-calibration)

   若两只钟在参考度规下均为单位类时，且快度至多为 $R$，沿零协向量给出的空间轴作相反的最大助推，可使平方时读数的零方向灵敏度取到两个端点 $L,H$。每次平方时的绝对误差至多为 $\varepsilon$ 时，$\alpha$ 与 $\beta$ 的最坏误差分别为 $(H+L)\varepsilon/(H-L)$ 与 $2\varepsilon/(H-L)$。只要先验包含相应的两组可行参数，即使自适应选取更多钟也能得到完全相同的记录，因此这两个界都是最优的。 [快度限制下的两钟复算](https://github.com/the-omega-institute/trureturing-experiments/tree/0c487af7e29c09a040105aff1e5afa600017f277/experiments/quantum-geometry/rapidity-clock-calibration)

   类时间隔也可以直接读出一个事件处的完整曲率。给定正交标架和正规坐标探针，取 20 对有理方向 $v,w$，使 $v$、$w$、$w-v$ 都是未来类时的。连接 $\exp_p(hv)$ 与 $\exp_p(hw)$ 的测地线固有时平方，其四阶系数给出截面量 $R(v,w,v,w)/3$。这 20 个截面量的系数矩阵可逆。若在 $h$ 与 $h/2$ 两个尺度读取，可消去重建中的一阶截断项。每次平方读数的绝对误差至多为 $\varepsilon$ 时，分量误差为 $O(h^2+\varepsilon/h^4)$。 [类时探针的曲率重建与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/ce7c66035c37b4782809f98e2f0fceda34090240/experiments/quantum-geometry/timelike-riemann-fan) 若只求全部 10 个 Ricci 分量，固定类时方向对并读取这些首项系数时，恰好需要 16 对，即使 Weyl 曲率任意。Lean 验证了[指定的 16 对探针足以确定 Ricci 收缩](lean:D5/S3/Geometry/Lorentz/TimelikeRicciDesign4D.sixteen_timelike_ricci_design)。15 对不够，理由见下文。 [16 对有理设计与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/e1312d45d6faa1b39eb460a80d450bdc638dbdd8/experiments/quantum-geometry/timelike-ricci-optimal)

   这 16 对里，有几对只因为用的是钟？只有一对。$16=14+1+1$：四维曲率本身要 14，洛伦兹度规多要 1，只用钟再多要 1（`手工推导`）。两个未来类时方向总张成类时平面，所以钟只读类时平面。现在放宽，容许读任意非退化平面 $\operatorname{span}(v,w)$ 的截面曲率 $R(v,w,v,w)/(g(v,v)g(w,w)-g(v,w)^2)$。设一组平面的读数总能定出 Ricci，记 $r$ 为这些读数限制到 Weyl 张量空间上的秩。读数全为零的曲率张量这时必有 $\operatorname{Ric}=0$，而这正是 Weyl 张量的定义。Weyl 张量共 10 维，所以读数全为零的张量构成 $10-r$ 维空间。四维曲率张量共 20 维，于是读数的秩恰为 $10+r$，平面至少要 $10+r$ 个。不论度规的号差，总有 $r\ge4$；欧氏度规取到 4，最少 14 个平面。洛伦兹度规下 $r$ 最小为 5，最少 15 个平面，例如适当的十个类时平面加上其中五个的正交补。若只用类时平面，$r$ 最小为 6，最少 16 个，正是上面的 16 对。

   第 15 个来自洛伦兹度规。双矢量分成自对偶与反自对偶两半，曲率在两半之间的 $3\times3$ 分块恰好给出 Ricci 的九个无迹分量（欧氏情形见 [I. M. Singer 与 J. A. Thorpe，*The curvature of 4-dimensional Einstein spaces*，1969](https://doi.org/10.1515/9781400871230-021)）。每个平面在两半里各有一个方向 $x$ 与 $y$。无迹 Ricci 经 $x\otimes y$ 进入读数，所以要九个线性无关的 $x\otimes y$；Weyl 部分则分别看 $x$ 与 $y$，不管它们怎样相配。欧氏度规下 $x,y$ 可各自选取，三个互相正交的 $x$ 配三个互相正交的 $y$ 就得九个，此时 $r=4$。洛伦兹度规下两半要复化后才分得开，$y$ 是 $x$ 的复共轭；每个 $x$ 只有一个 $y$ 可配，九个 $x\otimes y$ 就要九个不同的 $x$，$r$ 压不到 4。第 16 个来自只用钟。平面与它的正交补有相同的 $x,y$ 方向，$x\otimes y$ 在两个读数里符号相反，相减便消去 Weyl 部分。例如取 $g=\operatorname{diag}(-1,1,1,1)$ 的正交标架，记 $K_{ab}$ 为 $e_a,e_b$ 所张平面的截面曲率，由 $\operatorname{Ric}_{aa}=g_{aa}\sum_{b\ne a}K_{ab}$ 得 $2(K_{01}-K_{23})=-\operatorname{Ric}_{00}+\operatorname{Ric}_{11}-\operatorname{Ric}_{22}-\operatorname{Ric}_{33}$，右边只有 Ricci。洛伦兹度规下，能定出 Ricci 的 15 个平面总含至少三对这样互补的平面。可是类时平面的正交补是类空的，其中没有钟能走的间隔，只用钟连一对也凑不成。 [完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2af907c0c87c9a8f1c58bc3206773040143d7618/experiments/quantum-geometry/ch39-structure-theorems/ricci-from-sectional-readings-by-signature.md)

   在另一种带标记读出中，可对每个类时方向测量一束测地线的归一化横向 Jacobi 体积。短程的二阶系数为 $-\operatorname{Ric}(u,u)/6$，十个有理单位类时方向的这类标量足以恢复全部 Ricci 分量。若用间隔实现同一个系数，每个方向需三个有限间距的类空对，因而单尺度共用 30 对，两尺度共读 60 次。 [Jacobi 体积与类空间隔的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/c327dc1b85bb0c3724e99610a7e226963d86c3bd/experiments/quantum-geometry/timelike-ricci-volume)

   在一项量子读出模型中，让具有标定能隙 $\omega$ 的二能级钟沿给定测地线演化，末端通过 Ramsey 测量读出固有时相位。每对方向在两个尺度各用 $n$ 只独立钟，在固定置信度下重建误差为 $O(h^2+1/(\omega h^3\sqrt{n}))$。常曲率比较也显示，在预先选好的尺度与独立制备下，即使最后联合测量所有钟，统计误差项仍受同阶下界约束。该读出需要共同相位参照、给定探针位置和固有时驱动的钟哈密顿量。 [Ramsey 读数的误差界与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/35af8980131eeba2dda8b8d21b3858c0a8374da7/experiments/quantum-geometry/ramsey-timelike-curvature)

   若能相干地制备和读出多钟块，每只钟仍只经过路径一次。按二的幂选择块大小并逐级解开相位绕圈，固定置信度下可将统计项降为 $1/(\omega h^3N)$，其中 $N$ 计入全部钟的经过次数。在同一固定尺度模型内，允许一般纠缠制备和联合读出仍受同阶下界约束。 [相干钟的解缠与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/f7a3354c7746c77062fc703c016803f64648cc8f/experiments/quantum-geometry/ramsey-coherent-curvature)

   若每次经过路径都独立损失钟的可见度，设已标定的单次可见度为 $v\in[1/2,1]$，则固定置信度下的统计项为 $\max\{N^{-1},\sqrt{(1-v)/N}\}/(\omega h^3)$ 的量级。常曲率族中可对精确间隔反演，得到同阶的固定尺度最优精度，上限由曲率先验区间宽度截断。对一般曲率张量，两尺度公式还含 $O(h^2)$ 的几何误差。 [独立可见度损失的界与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/dff366d949dcb07ac68b3acf06fed506279b7502/experiments/quantum-geometry/ramsey-visibility-loss)

   固定整段波程的矩形即使保留标架，也只测到潮汐矩阵的积分。对两个分离脉冲交换顺序，积分相同，出射横向速度却可分别为 $(1,4)$ 与 $(1,0)$。同样的读数碰撞也出现在光滑真空平面波中。对任意有限组预设坐标闭路，光滑波形还可以复现平直时空的全部输运读数，同时改变自由落体探针的出射速度。即使按先前读数确定下一条闭路，只要在平直情形作有限次测量，也有同样的反例。由有限读数预测动力学，需要约束允许的波形，或加入独立的运动观测。 [测地记忆与闭路输运复算](https://github.com/the-omega-institute/trureturing-experiments/tree/ed87204a557dad68ce88f8d07700370ab53f2869/experiments/quantum-geometry/ppwave-holonomy-memory) [有限闭路反例](https://github.com/the-omega-institute/trureturing-experiments/tree/1790c7b70be334fa1bb9212945da9dcab0473e3f/experiments/quantum-geometry/ppwave-finite-holonomy)。

   若可以选取任意子区间，固定非零的横向偏移和已标定的钟已足以恢复两种偏振的积分轮廓。令 $F(u)=\int_0^u(a,b)\,dv$，其中 $a,b$ 是真空潮汐矩阵的两个系数。钟的标量读数经已知因子归一化后给出 $\|F(v)-F(u)\|^2$。比较 $[0,u]$、$[0,v]$ 和 $[u,v]$ 可恢复积分向量的内积，从而确定 $F$，只留一个共同的屏幕正交变换。用了两个线性独立的标定向量时，重建误差可由其格拉姆矩阵的最小特征值控制。由有噪积分读数恢复局部曲率还需要波形的正则性。 [标量区间读数的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/d94d2c20443504f1be91438bb73d4c7e71d33bf8/experiments/quantum-geometry/scalar-window-polarizations)

   对带正偏振的真空平面波，可以量化一种先验的作用。固定带标记的布林克曼坐标区间 $u\in[0,1]$，假定光滑紧支撑的曲率系数 $K$ 满足 $\|K\|_\infty\le M\le1$，且 Lipschitz 常数至多为 $L$，其中 $M,L>0$。对初始分离 $X(0)=1$、初始相对速度 $X'(0)=0$，用 $n$ 个等长小区间的中点曲率重建分段常系数，再解 $X''=KX$，可把出射速度 $X'(1)$ 的最坏误差压到 $O(1/n)$。反过来，沿任意确定性算法的零读数序列，在相邻采样点间放置光滑曲率脉冲，就能使两种波形给出相同读数，出射速度却相差至少常数倍的 $1/n$。对固定的 $M,L$，即使可自适应选点，把最坏误差降到 $\varepsilon$ 所需的曲率点读数仍为 $\Theta(\varepsilon^{-1})$。 [曲率采样的误差界与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/df8076e24752ac97d61342e0798d72012adcd1b2/experiments/quantum-geometry/curvature-sampling-velocity)

   改用有符号的子区间矩形输运，已知横向偏移的闭路给出精确的曲率积分。取 $n$ 个等长区间，以各区间的平均曲率重建，最坏出射速度误差降为 $O(n^{-2})$。每个区间内曲率误差的积分为零，在测地偏离方程的出射速度公式中分部积分，就会多出一个区间长度因子。下界从一条先产生非零相对速度的基准波形出发。在所有读数端点之间加上积分为零的扰动，能保持同样的自适应读数序列，并使出射速度相差至少常数倍的 $n^{-2}$。因此在同一波形类上，这种区间读数把达到精度 $\varepsilon$ 所需的次数降为 $\Theta(\varepsilon^{-1/2})$。 [区间输运的误差界与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/1f9558650bed9fb7dfc74714216f4c97d383e6b1/experiments/quantum-geometry/interval-holonomy-memory)

   标量区间读数也能估计完整的横向测地偏离输运。在同一曲率上界和 Lipschitz 条件下，把误差定义为允许一次共同屏幕换框后的输运矩阵算子范数差。$n$ 次精确读数的最坏误差为 $\Theta(n^{-2})$。当每次归一化平方读数的绝对误差至多为 $\varepsilon$ 时，最坏误差为 $\Theta(n^{-2}+\sqrt{\varepsilon})$。上界选取两个可用标定向量，在读数无法分辨额外方向时降低重建秩，再通过曲率积分控制输运。下界既用保持读数端点的扰动，也用能藏在平方读数噪声内、却按振幅的一次方改变出射速度的小波形。 [精确读数的输运复算](https://github.com/the-omega-institute/trureturing-experiments/tree/fdd0aff682706e555e591329ae32887ac697a8a5/experiments/quantum-geometry/scalar-window-jacobi) [带误差读数的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/983afceeb1e6af6031ea965b80c10771018bb017/experiments/quantum-geometry/noisy-scalar-window-jacobi)

   换到量子读出一侧，固定计算基的捏合也对换框规则施加了限制。把可逆旋标架矩阵 $M$ 对态的作用定义为 $F_M(\rho)=M\rho M^\dagger/\operatorname{Tr}(M\rho M^\dagger)$。只要 $\eta>0$，$F_M$ 与固定基捏合在所有输入上交换，当且仅当 $M$ 每行每列恰有一个非零元。对任意自伴对合 $X$，若它在计算基上的对角元全为零，则由 $M=aI+bX$ 给出的归一化滤波在 $0\le b<a$、$0\le\eta\le1$ 下，与捏合互换次序所得两态的迹距离在所有密度矩阵上至少为 $\eta ab/(a^2+b^2)$。令 $X$ 为自旋翻转并让其余四维因子保持恒等，首个计算基纯态对这些参数均达到下界。取自旋因子上的有理洛伦兹助推 $M=\bigl(\begin{smallmatrix}5&4\\4&5\end{smallmatrix}\bigr)/3$ 并让其余四维因子保持恒等，取 $\eta=1/2$。两种操作次序所得状态在所有输入上的最小迹距离为 $10/41$，由[全输入下界](lean:D5/S3/Quantum/Measurement/Dephasing/FixedPinchingBoostDefect.boost_pinching_trace_norm_lower)和[八维取等](lean:D5/S3/Quantum/Measurement/Dephasing/FixedPinchingBoostDefect.boost_pinching_trace_norm_attained)得到。 [固定基捏合的换框复算](https://github.com/the-omega-institute/trureturing-experiments/tree/e1e3f60838407b2f0c524929d703a1dbf57628c9/experiments/quantum-geometry/fixed-pinching-lorentz-covariance)。

   若把正定厄米内积 $h$ 和探测投影 $P_i$ 一起输运，同一助推下的捏合可以协变。用 $h'=(M^{-1})^\dagger hM^{-1}$、$P_i'=MP_iM^{-1}$ 和 $\rho'=M\rho M^\dagger$ 表示新标架中的数据。加权迹 $\operatorname{Tr}(h'\rho')$ 和各探测概率都保留，捏合态也按同一合同变换输运。类时观察者向量能给出 $h$，静止系的旋转对称性仍允许任意自旋方向，选择探测轴需要额外的空间数据。 [随观察者输运内积与探测器的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/c1aac80c8d8d4214cec55252da315aeb38765e4c/experiments/quantum-geometry/transported-observer-pinching)。

   点上的协变性允许时钟标记随态输运。回到同一基点时，两次标定之间的偏差可以从平面波的零旋转读出。在已标定的零旋量标架中，令闭路的旋量提升为 $S=I+zE_{12}$，其中 $z$ 是两个有符号屏幕分量组成的复数。行列式为一的正定内积 $h$ 沿同一闭路输运 $k$ 次后变为 $h_k=(S^{-k})^\dagger hS^{-k}$。相对矩阵 $h^{-1}h_k$ 的行列式为一，迹为 $2+q$，其中 $q=h_{11}^2 k^2|z|^2$。同一旋量的相对平方范数偏差最大为 $(q+\sqrt{q^2+4q})/2$，因此 $kz\ne0$ 时每个正定钟标记都会改变。在此标架中若 $h$ 的条件数至多为 $K$，这一最大偏差的最小值由 $q=k^2|z|^2/K$ 给出，由 $h=\operatorname{diag}(K^{-1/2},K^{1/2})$ 取到。这里的 $q$ 也是对应单位类时时钟输运前后的洛伦兹平方位移。 [闭路钟标记复算](https://github.com/the-omega-institute/trureturing-experiments/tree/8d985097e84d5a33eb1880c014bb6e86e8dab6fd/experiments/quantum-geometry/null-holonomy-clock)

   单次偏差只给出剪切振幅的大小。若每次试验都用同一只钟，并能把待测闭路与同一零方向上独立标定的参照剪切 $w$ 复合，则可从偏差读出 $q(w)=c|z+w|^2$，其中钟标定 $c=h_{11}^2/\det h>0$ 也可以未知。用 $w=0,1,-1,i$ 作四次比较即可恢复带符号的复剪切 $z$ 和 $c$。对任何至多三次的确定性比较规则，即使可依读数选参照，也有两种剪切产生相同读数。参照点共线时可用反射构造，非共线时可用外接圆反演并补偿钟标定。若 $c\ge c_*>0$ 且每个读数误差至多为 $\varepsilon\le c_*/4$，复算中的重建规则把剪切误差控制在 $9\varepsilon/c_*$ 以内。所需方向信息由参照剪切的标定提供。 [校准参照的重建与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/55cec124490bcff3525564c83dc4cc28b90e1067/experiments/quantum-geometry/calibrated-null-shear)

   若两条闭路的零旋转具有不同的固定零方向，共用一只钟会产生与标定上限无关的下界。设两旋量输运为 $S_1=I+A$ 与 $S_2=I+B$。沿各自的固定旋量选基，可写 $A=aE_{12}$、$B=bE_{21}$。若 $h=\bigl(\begin{smallmatrix}u&w\\\overline w&v\end{smallmatrix}\bigr)$，由[冻结的旋量特征多项式](lean:D5/S3/Geometry/Lorentz/SharedNullHolonomyClock.null_shear_clock_pencil)算得两次比较的参数分别为 $q_1=|a|^2u^2/\det h$ 与 $q_2=|b|^2v^2/\det h$。由于 $\det h=uv-|w|^2$，$\max(q_1,q_2)\ge\sqrt{q_1q_2}\ge|\operatorname{Tr}(AB)|$。[冻结的共享钟最小值定理](lean:D5/S3/Geometry/Lorentz/SharedNullHolonomyClock.shared_clock_minimum)给出等号条件。唯一的取等内积（相差正的整体倍数视为同一标定）为 $\operatorname{diag}(|b|,|a|)$。两条闭路若共享固定零方向，则可让钟方向趋近这一零方向，把两个偏差同时压向零。 [双闭路复算](https://github.com/the-omega-institute/trureturing-experiments/tree/974b46abf108c1f6efb3c6b1b038fc4b872efcc0/experiments/quantum-geometry/shared-null-holonomy-clock)

   这种比较可以使用同起点、同终点的未来类时路径。在曲率映射 $R_p\colon\Lambda^2T_pM\to\mathfrak{so}(T_pM)$ 可逆的事件附近，选一条具有三段不同速度的短参考路径，再用六个保持端点的局部变分改变它。输运对这些变分的一阶响应趋于六个独立双矢量的曲率像。逆函数定理于是给出恒等元附近可精确实现的相对旋量输运。非平直史瓦西外部满足这个条件。以同一条参考路径与另外两条类时路径分别比较，就能实现上述两条足够小的零旋转。这里输入的是给定真空度规的 Levi-Civita 联络，从有限世界算符导出该联络仍是开放问题。 [类时路径与史瓦西曲率复算](https://github.com/the-omega-institute/trureturing-experiments/tree/b400d4c7b48f7737af446bc666652d685d7d5bb1/experiments/quantum-geometry/timelike-relative-holonomy)

   回到八维世界算符，令两条闭路只作用于二分量旋量，并在其余四维因子上取恒等。即使允许全空间采用任意正定钟标记，最小偏差仍等于二分量旋量的下界。固定任一非零附加向量就得到一张保持不变的二维平面，每张平面都须满足同一个取等条件。复极化恒等式随即给出全空间的取等形式 $h_\ast\otimes G$，其中 $h_\ast$ 是上述二分量钟，$G$ 是任意正定内积。一个有理算例中的相关项在所有实附加方向上都不可见，却会让一个复方向的参数从 $9/4$ 升到 $225/64$。 [八维共享钟复算](https://github.com/the-omega-institute/trureturing-experiments/tree/c0fa74ba498cedae11fb14cfd72f7bd4ca479f91/experiments/quantum-geometry/spectator-clock-defect)

   能否直接从世界算符的约化态选出一只钟？记二分量自旋约化态为 $\sigma$，要求钟内积行列式为一，并随归一化的 $\mathrm{SL}(2,\mathbb C)$ 合同作用协变。满秩时，$I_2/2$ 的 $\mathrm{SU}(2)$ 对称性迫使该态的钟内积为 $I_2$；由满秩态之间的换框可得唯一规则 $h(\sigma)=\sqrt{\det\sigma}\,\sigma^{-1}$。此时 $\sigma h(\sigma)$ 与恒等成正比，任意秩一自旋探测结果的概率都是 $1/2$。如果为每个态重新选择内积，联合读数还可能依赖混合前后的标定方式。算例中的两个输入对同一附加结果都给出 $1/2$，等权混合给出 $4/5$。

   当 $\sigma$ 降为秩一时，固定该自旋射线的非平凡零旋转也固定这一纯自旋态与任意附加态的直积。正定内积无法在该零旋转下保持不变。因此，对全部状态定义正定协变钟的障碍，在允许规则读取整个八维态时依然存在。沿 $\sigma_t=\operatorname{diag}(t^2,1)/(1+t^2)$ 接近秩一，满秩规则产生的条件数为 $t^2$。 [从约化态选钟的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/f6f11959bacf9cac23c2dd6e34ae474445547755/experiments/quantum-geometry/state-selected-spin-clock)

4. **物质与几何的关系。** 在克莱因喉道模型中，旋量绕行 $m$ 次得到符号 $(-1)^m$（绕行一圈的提升把 $1$ 送到 $-1$，见[圆周双覆叠](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)；逐圈接续各乘一次 $-1$，`手工推导`）。把该振幅与初始振幅相加，奇数圈相消，偶数圈相长。

   $$
   K_{\mathrm{spin}}(\Psi_0,m):=\Psi_0+(-1)^m\Psi_0=\begin{cases}0&m\equiv1\pmod2,\\2\Psi_0&m\equiv0\pmod2.\end{cases}
   $$

   将奇偶扇区与物质、几何相联系属于模型假设。双覆叠的符号律与同点费米反对易各有独立的数学陈述。把这两个扇区与应力张量、度规演化相联系，还须给出独立方程。 [同点费米反对易](lean:D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR)

5. **死结五（奇点与信息丢失）——完全捏合的纯度底线与相位恢复条件。** 在固定的计算基底中，$\eta=1$ 使世界算符只保留布居。若布居为 $p_0,\ldots,p_7$，纯度为 $\sum_i p_i^2\ge 1/8$，仅在均匀布居时取等号。此时模型中的线性熵达到 $7/8$。喉道反演给出史瓦西空间切片的等距，跨视界的演化还需要独立的动力学构造（[喉道反演等距](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)）。

   把八个等概率的沃尔什相位态送入同一个世界算符。各态是 $\mathbf H_8$ 的一列，归一化后对应两两正交的投影 $W_a$，且每个投影的计算基底对角线都是 $1/8$。部分捏合后的态为 $\rho_a=(1-\eta)W_a+\eta I_8/8$。外部读者若只有一份输出，用任意八结果测量 $\{M_a\}$ 猜测输入标签，平均成功率满足

   $$
   \frac{1}{8}\sum_a\operatorname{Tr}(M_a\rho_a) =\frac{1-\eta}{8}\sum_a\operatorname{Tr}(M_aW_a)+\frac{\eta}{8} \le 1-\frac{7\eta}{8}.
   $$

   每项 $\operatorname{Tr}(M_aW_a)\le 1$，因为 $M_a\le I_8$。在沃尔什基底测量即取等号。冻结定理同时给出每个捏合输出、任意测量的得分上界与达到上界的测量。参见[八个沃尔什态的最优单次判别](lean:D5/S3/Quantum/Measurement/Dephasing/FlatBasisDephasingDiscrimination.walsh_eight_optimal_success)。若 $\eta>0$，任何只接收捏合态且能精确复原八个输入的量子信道都会使辨识成功率变为 $1$，违反此界。到 $\eta=1$ 时，八个正交输入都给出 $I_8/8$，单次恢复标签的成功率降到 $1/8$。任何只作用于这个输出的后续变换都会接收同一个态。另一方面，可以用随机对角符号翻转实现同一捏合信道，无翻转的概率为 $1-7\eta/8$，其余七种沃尔什符号翻转各占 $\eta/8$。每种翻转平方为恒等，只要保留分支标签，就能对任意输入逐次复原。对双站波耦合截断，精确边界平衡和逃逸波包给出了可由相干出射记录恢复的编码，对任意未知编码态及其参考系纠缠的带成功标记恢复概率可以任意接近一。其证明采用附录 Q 的时间分辨振幅。推广至完整时空视界仍是开放问题，见 [@prob-appendix-d-time-horizon]。 [精确有理数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/57a0888f30795ecf93d799a4d9b0f6d21b27a7d9/experiments/quantum-geometry/replay/world_operator_horizon.py)。

   若每份样本都按自己的自旋约化态选钟，并在同一坐标表示中比较由此得到的态，则单份沃尔什判别率会改变。对 $0<\eta\le1$，白化后的态在共同沃尔什基上仍为对角。匹配自旋与其余标签的结果权重为 $A_\eta=(8-7\eta)/[8(2-\eta)]$，仅自旋匹配的三个结果各重 $\eta/[8(2-\eta)]$，其余四个各重 $1/8$。对每个观测结果选最大似然标签，就达到全部 POVM 中的最优成功率 $A_\eta$。若制备端另行提供可精确分辨的钟标记，$0<\eta<1$ 时它能确定自旋标签，成功率提高到 $A_\eta+1/8$。完全捏合时所有钟标记相同，两种成功率都是 $1/8$。 [随态校准后的沃尔什读出](https://github.com/the-omega-institute/trureturing-experiments/tree/6cdb061e121e21939c4557969b4959a989513afb/experiments/quantum-geometry/walsh-state-selected-clock)

   还可问一个固定量子信道离这些目标态有多远。三种自旋匹配、其余标签错误的目标权重至多等于原态的白噪声下限 $\eta/8$，在 $0<\eta<1$ 时严格小于该下限。把测这三个结果的投影对八个输入标签求和，得到 $3I_8$。结合正性，若固定操作在八个输入上的总成功权重为正，即使各输入的成功概率不同，[冻结的成功权重下界](lean:D5/S3/Quantum/Measurement/Dephasing/WalshClockChannelGap.walsh_clock_channel_lower)给出最坏条件迹距离至少为 $3\eta(1-\eta)/[8(2-\eta)]$。以 $1/2$ 的概率保留输入，再以各 $1/8$ 的概率施加四种翻转自旋沃尔什位的相移，便得到[在所有标签上取等的冻结信道](lean:D5/S3/Quantum/Measurement/Dephasing/WalshClockChannelGap.walsh_clock_channel_attained)。 [最优固定信道复算](https://github.com/the-omega-institute/trureturing-experiments/tree/2f4bcd5275010c83b9d0439d8e403b745845dc14/experiments/quantum-geometry/walsh-clock-channel-gap)

   若制备端另给一比特钟标记，它以概率 $r\in[1/2,1]$ 报对原始自旋标签，且给定原始标签后标记与捏合后的量子输入独立，则可以按标记选择信道，并把两种标记对应的输出按其概率平均。令 $\lambda=1-\eta$、$k=2r-1$。对 $0<\eta<1$，在所有迹保持信道中，最优的最坏标签迹距离为 $3\eta\lambda^2(1-k)/[8(1+\lambda)(\lambda+k)]$。达到此值的操作先测沃尔什基底。读出的自旋与标记不同时保留读到的标签，相同时以概率 $k/(\lambda+k)$ 保留，否则翻转自旋并均匀重选其余标签。下界只用自旋边缘概率和自旋正确但其余标签错误的概率。随机标记给出前一段的无标记误差，可靠标记使误差为零。完全捏合时，恒等信道已能达到目标态。 [含噪钟标记的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/1389231a7bcf7e30d96ac6e3e1192fc874375971/experiments/quantum-geometry/walsh-noisy-clock-mark)

   若允许按标记决定是否接受输出，权重应先按标记概率汇总成功分支，再用总成功概率归一化。在八个输入上的总成功权重为正时，两种标记所选正映射的[成功权重下界](lean:D5/S3/Quantum/Measurement/Dephasing/WalshMarkedClockError.walsh_marked_clock_lower)给出最坏条件迹距离至少为 $3\eta\max(\lambda-k,0)/[8(1+\lambda)(1+k)]$。[同一误差的取等定理](lean:D5/S3/Quantum/Measurement/Dephasing/WalshMarkedClockError.walsh_marked_clock_attained)给出两种标记各自的量子操作，操作都带有成功和失败输出，且八个标签的总成功率相同并且为正。部分捏合下，只要标记准确率达到 $r=1-\eta/2$，就能在每个标签上以正概率得到目标态。取 $\eta=4/7$，阈值为 $5/7$，复算另外求得在阈值上精确白化的最高最坏标签成功概率为 $20/49$。若标记只由同一份捏合态上的量子操作生成，生成标记并按标记选操作的全过程仍是一项固定操作，因而受无标记的正性下界约束。 [条件白化的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/abcb4d54ffc171a5a2e3cd1f7f0a7b81e7a4ee48/experiments/quantum-geometry/walsh-heralded-clock-mark)

   标记取有限多个值时，记两种原始自旋下的标记分布为 $\mu_0,\mu_1$。在 $0<\eta<1$ 时，若两分布的支持集相同，存在对每个标签都有正成功率的精确白化策略，当且仅当似然比 $\mu_0(m)/\mu_1(m)$ 的最大值除以最小值至少为 $[(2-\eta)/\eta]^2$。若支持集不同，只要有一个标记专属于某一侧，自旋相关的筛选就能在八个标签上以正概率精确白化。 [有限钟标记的判据与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/48eb446eaa15de26e0b9d1711992667327d74d4b/experiments/quantum-geometry/walsh-finite-clock-marks)

   制备端也可另给一只二能级量子侧寄存器。取 $\eta=1/2$，使其在原始自旋 $0$、$1$ 下的密度矩阵分别为 $\frac15\bigl(\begin{smallmatrix}4&1\\1&1\end{smallmatrix}\bigr)$ 和 $\frac15\bigl(\begin{smallmatrix}4&-1\\-1&1\end{smallmatrix}\bigr)$。给定原始沃尔什标签，侧寄存器与捏合态联合为乘积态。任意联合操作精确白化的最高最坏标签成功率为 $6/25$，可先读沃尔什标签，再按读到的自旋选侧寄存器的测量。若先对侧寄存器施行一个固定 POVM，只保留经典结果，则最高成功率为 $3/20$。此时两种自旋读出所需的秩一接受效应必须来自同一个测量，因而受共同归一化约束。 [量子侧寄存器的精确白化复算](https://github.com/the-omega-institute/trureturing-experiments/tree/69110399ec35982118aede872c8f8c41fb1e63e7/experiments/quantum-geometry/walsh-quantum-side-clock)

   这个判据也能接上前面的旋量输运。设制备端按原始自旋选择一条给定路径，把同一正定钟输运成 $h_0,h_1$，并在共同旋标架中制备侧寄存器 $\sigma_s=h_s/\operatorname{Tr}h_s$。令 $L=(2-\eta)/\eta$。对一般的两个满秩侧态，精确白化所需的平衡接受效应存在，当且仅当广义特征值 $\sigma_1^{-1/2}\sigma_0\sigma_1^{-1/2}$ 的最大值与最小值之比至少为 $L^2$。把达到两个极值的接受效应一起缩小，可以让它们来自同一个 POVM，仍保有正的成功概率。对两次行列式为一的旋量输运，令 $q=\operatorname{Tr}(h_0^{-1}h_1)-2$，判据化为 $q\ge L+L^{-1}-2$，也就是相对平方范数偏差 $\Delta\ge L-1$。取同一零方向上的剪切与 $\eta=1/2$，阈值为 $q=4/3$。这里路径、输运和侧寄存器编码均作为模型输入。 [射影度量的态转换判据（定理 21）](https://arxiv.org/abs/1102.5170) [输运与精确白化的证明和复算](https://github.com/the-omega-institute/trureturing-experiments/tree/5aa9eab628f81e93cb613cc219952485bdc57ff1/experiments/quantum-geometry/walsh-carried-clock) [满秩侧态的冻结效应判据](lean:D5/S3/Quantum/Measurement/Dephasing/WalshSideClockProjective.feasible_iff)

   在给定的真空平面波里，可以求出达到这个白化阈值所需的类时路径预算。取仿射参数 $u\in[0,1]$，两条受控路径的横向端点均为零，纵向位移同为 $\Delta v$。设潮汐矩阵 $K(u)$ 非零，且狄利克雷算子 $T=-\partial_u^2+K$ 的二次型强制。记 $Bx=\int_0^1Kx\,du$ 与 $G=BT^{-1}B^*$。要得到相对剪切 $z=B(x_1-x_2)$，两条路径均类时的充要条件是 $\Delta v>z^{\mathsf T}G^{-1}z/8$，最优横向路径关于原点对称。若给定的起点钟标定为 $\alpha=-g(C,\partial_v)>0$，则 $q=\alpha^2|z|^2$。沿 $G$ 最大特征值的方向选择剪切，可把达到 $q_*=L+L^{-1}-2$ 所需的位移门槛降至 $q_*/(8\alpha^2\lambda_{\max}(G))$。 [类时路径预算的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/77481ecfbb4fb1840270396cb87994ce2b6e5c8c/experiments/quantum-geometry/causal-null-budget)

   对常系数 $K=\operatorname{diag}(k,-k)$，$k=\pi^2$ 时出现第一个共轭点。此时可以用聚焦方向的零模态产生剪切，作用量只需支付散焦分量的代价。若 $\pi^2<k<4\pi^2$，两条路径可以同向加上一个聚焦模态，在保持相对剪切的同时降低各自的作用量。全局平面波中允许任意横向幅度时，任意给定的 $\Delta v$ 都可容纳这种比较。若固定横向中点或固定中央参考路径，给定剪切仍有有限的作用量下界。取 $k=16$ 的有理例，两条有界路径具有相同端点和端点切向，两只钟的固有时均为 $1/6$，Levi-Civita 平行输运的标记却产生相对剪切 $16/15$。 [共轭点处的判据与有理复算](https://github.com/the-omega-institute/trureturing-experiments/tree/947efebc6d21409fa0db2d44d6b047c1396b6400/experiments/quantum-geometry/post-conjugate-spin-shear)

   如果钟标记取两条受控路径的共同初始单位切向量，并按 Fermi–Walker 规则输运，两个输运都会把它送到共同的终点切向量，因此读出的正定钟形式相同，$q=0$。一个有理平面波算例用同样的路径和初始标记作 Levi-Civita 平行输运，读得 $q=1/100$。Fermi–Walker 输运仍能让有向陀螺相对转过 $1/10$ 弧度。用哪一种输运定义侧寄存器，会决定它是否有足够的自旋区分信息。 [两种输运的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/372febe23958bd9abc72cb2f058965e88724019c/experiments/quantum-geometry/fermi-walker-clock)

   控制路径还受加速度限制。在常系数平面波的散焦轴 $k>0$ 上，固定固有时率 $\tau$，约束固有加速度不超过 $a_{\max}$，并允许选择共同的纵向端点间隔。若两端的横向位置与速度均为零，则相对剪切最大幅度是 $2\tau^2 a_{\max}(4r-1)$，其中 $\sinh(\sqrt{k}r)=\sinh(\sqrt{k}/2)/2$。分段光滑的反向路径取得极值，光滑路径在正加速度上限下可任意逼近极值。单位参数时最大剪切约为 $0.06149$，相应的切向钟平行输运读数不到 $0.00379$。 [加速度上限的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/80bf423989e2c06c8eab0bc7ee220b724881a97f/experiments/quantum-geometry/acceleration-shear)

   若纵向端点也固定，可在同一散焦轴上同时施加固有时率下限 $\tau_0$ 与坐标控制上限 $A$。最优反向路径由内段的常值控制和外段的饱和控制拼接，切换点由端点速度和二次路径预算共同决定。单位参数与 $\Delta v=101/200$ 时，最大剪切落在 $0.04605$ 与 $0.04653$ 之间，低于分别施加两项约束得到的上界。 [两项控制预算的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/b81d9e89739a2e70cc119ad3a320a872195f71d1/experiments/quantum-geometry/joint-clock-acceleration-budget)

   若直接限制固有加速度为 $a$，固定纵向位移，并允许每条路径从 $\tau\ge\tau_0$ 中选择一个常值，则坐标控制上限随路径能量变为 $A=a(2\Delta v-E)$。最优常值固有时率可严格高于下限，且在达到控制饱和以前取得。若沿路径改变固有时率，还需满足 $f^2+(\tau')^2\le a^2\tau^4$，其中 $f=-x''+kx$。在同一有理参数算例中，光滑的时率调度严格超过最优常值时率的剪切。任意时率调度的最大剪切仍开放。 [常值时率最优解](https://github.com/the-omega-institute/trureturing-experiments/tree/3b8fe08d94adcf00adf527734438d3aa6cbc7857/experiments/quantum-geometry/actual-acceleration-rate) [沿路径调度的严格改进](https://github.com/the-omega-institute/trureturing-experiments/tree/97639a69c7583c04af6f84fef5117a16314ba3c0/experiments/quantum-geometry/scheduled-rate-gain)

   若最优常值时率等于下限，外段的控制乘子 $\phi$ 决定调度能否提高剪切。写 $m=\max|\phi|$，$\mu=k/c$，其中 $c$ 是中央控制值。$2am\le\mu$ 时常值路径已达所有允许调度的最优值，$2am>\mu$ 时可作严格改进。若内外控制均饱和且时率高于下限，调度总能严格改进。 [时率下限的判据](https://github.com/the-omega-institute/trureturing-experiments/tree/d9b8a8046415d38ec4a6cefac3edb9e95caecd2c/experiments/quantum-geometry/floor-rate-shear) [控制饱和时的调度](https://github.com/the-omega-institute/trureturing-experiments/tree/efeffef9d3dc68623a6f0b144bac4472f3b40881/experiments/quantum-geometry/saturated-rate-shear)

   在允许 Lipschitz 固有时率和具有有界弱二阶导数的横向轨迹时，最优相对剪切可以取到。利用横向端点速度约束给出的双曲余弦矩，可得到比只用因果预算更紧的二次上界。取 $k=1$、$2\Delta v=1$、$a=4$、$\tau_0=1/2$，最大剪切严格介于 $0.19$ 与 $0.30$。同一参数下，只用因果预算的上界超过 $0.47$。光滑轨迹的上确界是否总能达到同一个值仍开放。 [调度最优值的存在与上界](https://github.com/the-omega-institute/trureturing-experiments/tree/c2fb7defd2871a5130aa98f92cf3b3986ac698b6/experiments/quantum-geometry/variable-rate-bound)

   若两个侧态具有相同的谱，可以在捏合之前用沃尔什自旋控制幺正耦合来制备侧寄存器。设侧寄存器的初态谱为 $p>q_0>0$、$p+q_0=1$。对原始沃尔什标签，耦合制备相应侧态，再捏合得到与侧态成乘积的量子输入。对平衡自旋叠加，捏合之前迹掉侧寄存器所得的干涉可见度记作 $v$。在此两能级耦合模型中，要让侧态支持精确白化，必须有 $p/q_0\ge L$。在可行时，优化控制相位和侧态的本征方向，得到 $v_{\max}^2=1-pq_0(L+L^{-1}-2)/(p-q_0)^2$。上面的两个二能级态达到半捏合阈值，同一对侧态用两种控制能分别给出 $v^2=9/13$ 和 $9/25$。经过后续捏合的干涉读数还取决于捏合所用的基底。 [幺正钟记录的可见度复算](https://github.com/the-omega-institute/trureturing-experiments/tree/9ba3c07261df64b41e5c9293d07f78f30c877bef/experiments/quantum-geometry/coherent-clock-record)

   给定达到相对偏差阈值的两只钟，可选择让两钟有相同迹权重的实际观测者。设归一化侧态的布洛赫向量在其标架中为 $(\pm x,0,z)$，记 $b^2=x^2+z^2$。阈值上的接受效应只能支撑在两个秩一核上，所以联合操作的最高成功率为 $(1-b^2)/2$，固定侧先测量还要除以 $1+|z|$。改变实际观测者可以保持相对偏差 $q$，同时把最优平方可见度从零提高到趋近一，成功率则趋近零。对 $\eta=2/5$ 的算例，横向助推使联合成功率从 $8/25$ 降到 $72/625$，最优平方可见度升到 $400/481$。被动换坐标保留同一观测者的迹权重。 [观测者标定的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/d166f8bccff5831a033d05561d1210de20d56b1a/experiments/quantum-geometry/observer-whitening-threshold)

   一般实际观测者会给两只输运钟不同的迹权重，所得二能级态的谱也不同。在相对偏差阈值上，两个本征方向固定接受效应。同一快度下，横向观测者使最坏标签成功率最高，沿两钟差向量助推时两种测量次序的最优成功率一致。给定实验室输运矩阵 $A_s$，可从同一初态 $\rho$ 以受控筛选实现异谱侧态。令 $w_s=\operatorname{Tr}(A_s\rho A_s^\dagger)$，成功算符的第 $s$ 块取 $\sqrt{r/w_s}A_s$。若成功分支在所有侧输入上都与指定输运合同映射成比例，则共同成功率的上限为 $\min_s w_s/\|A_s\|_{\mathrm{op}}^2$，并可补上失败分支达到。对固定初态钟，成功保留原沃尔什标签，平衡探针的成功条件可见度为 $|\operatorname{Tr}(\rho A_1^\dagger A_0)|/\sqrt{w_0w_1}$。总体白化成功率还需乘以制备成功率。 [异谱标定的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/fcaf0e74c1919d6633d2290345bac2aefbf2330c/experiments/quantum-geometry/unequal-trace-whitening) [受控输运筛选的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/7073226fc9d695fd146716780b67288e4da8cc08/experiments/quantum-geometry/heralded-clock-transport)

   设两个侧态由同一个幺正对合交换。若以接受并保留测得标签的方式实现白化，只要求 $\sigma_0+\sigma_1$ 正定，允许每个侧态本身奇异。一套含两个接受效应的 POVM 能以正概率满足精确平衡，当且仅当 $L\sigma_0-\sigma_1$ 失去正定性，临界零本征值也允许接受。 [对合侧态的冻结效应判据](lean:D5/S3/Quantum/Measurement/Dephasing/WalshSideClockEffect.accepting_effects_iff)

   对同样由对合交换的满秩侧态，记最大广义特征值为 $M$，则最小值为 $1/M$，精确白化要求 $M\ge L$。把同一控制耦合用于平衡自旋叠加，并在控制基底捏合，路径—钟联合态的部分转置可化为 $(\sigma_0\pm(1-\eta)\sigma_1)/2$ 两块。在这族模型里，可分当且仅当 $(1-\eta)M\le1$。因此两种读出可以同时满足精确白化和可分性，当且仅当 $L\le M\le1/(1-\eta)$，而这个区间首次在 $\eta=2-\sqrt2$ 出现。对上面的非对易侧态，$M=3$，半捏合时有纠缠且可白化，$\eta=2/3$ 时则在可分边界仍可白化。 [两种探针的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/bcdc0b4209021922fd80b9984768958853a5dc49/experiments/quantum-geometry/whitening-entanglement)

   捏合基底和探针相位会改变上述可分性检验。以同一沃尔什基控制耦合，若改在计算基捏合，令 $t=1-\eta$，以 $\phi$ 表示平衡探针的相对相位，则可分性等价于 $(1-t^2)M\sin^2\phi\ge t(M^2-1)$。相位对齐时，两个侧态只要不同且 $t>0$，联合态就有负的部分转置本征值。对 $M=3$、$\eta=2/3$，该本征值为 $-1/15$。取 $\phi=\pi/2$，同一参数回到可分边界。独立的经典标签探针仍用原来的计算基捏合。 [两种基底的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/99fe7dd772290f6d5483d6645077e43bc5353fd1/experiments/quantum-geometry/computational-pinch-entanglement) [任意相位的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/d34a95626ed215d9bc01448de5c226a2963eb3c0/experiments/quantum-geometry/arbitrary-pinch-phase)

   保持捏合样本只有一份，另给 $n$ 份在原始自旋条件下独立同分布的侧寄存器。假定两个侧态满秩且互异，并由一个幺正对合交换。若单份侧态的广义特征值极值之比为 $\kappa$，精确白化有正成功率当且仅当 $\kappa^n\ge L^2$。固定 $0<\eta<1$ 时，联合操作的最高最坏标签成功率从下方趋于 $\eta$，差额以量子相对熵 $D(\sigma_0\Vert\sigma_1)$ 为指数衰减。固定的侧先测量也能达到这个指数。先用数量趋于无穷但占比趋于零的副本粗判自旋，再在其余副本上作相应方向的假设检验，两个拒收结果就能纳入同一个测量。以 $\eta=1/2$ 和两种交换了 $2/3,1/3$ 权重的对角侧态为例，两份侧寄存器首次使精确白化可行，最高成功率为 $1/4$。完全可区分的标记允许成功率达到一。 [重复侧寄存器的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/17d317409d35e4660102b41f93610313347abad6/experiments/quantum-geometry/walsh-repeated-side-clock)

   允许成功输出有迹距离误差 $\varepsilon_n$ 时，多份满秩侧态可以把成功率提高到一，所需误差衰减取决于相对熵 $D=D(\sigma_0\Vert\sigma_1)$。若容差的指数严格低于 $D$，足够多副本就能确定性输出。若严格高于 $D$，最高成功率仍趋于 $\eta$。在临界尺度 $-\log\varepsilon_n=nD+\sqrt n\,\xi+o(\sqrt n)$，令 $V$ 为两侧态的量子相对熵方差、$\Phi$ 为标准正态分布函数。两个读出次序的最高最坏标签成功率都趋于 $\min(1,\eta+(2-\eta)[1-\Phi(\xi/\sqrt V)])$。固定侧先测量用一部分副本粗判自旋，再按粗判方向检验。后续读出的沃尔什标签只用于决定保留、翻转或拒收。 [严格指数两侧的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/7bb61d5e732d459cf821f475f845ded415499c76/experiments/quantum-geometry/walsh-approximate-side-clock) [临界尺度的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/a63017367df9f5e67fb055c7450ddeb20bfd3acd/experiments/quantum-geometry/walsh-critical-fixed-first)

   相对钟偏差固定时，复制侧态的样本代价仍会变。设两只钟同迹，侧态有共同的布洛赫长度 $r_b$。相对熵为 $D=q(1-r_b^2)\operatorname{artanh}(r_b)/(2r_b)$，在共同标定的中点处最大。让两次同向零剪切具有相同且不断增大的虚部，可保持相对偏差 $q=4/3$。在半捏合下，每一对钟都支持单份精确白化，但 $D$ 和方差 $V$ 可以同时趋于零。 [固定相对偏差的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/f864851f42aba14ef1e45b4e9ecf8bccce9f5614/experiments/quantum-geometry/walsh-fixed-clock-distortion)

   在受控制备中，保留一只钟的失败量子输出也会改变可用的信息。取上述固定偏差剪切族和最大共同成功率 $p$，用 $\sqrt{I-K^\dagger K}$ 补出失败算符，其中 $K$ 为成功算符。每种原始自旋的失败输出都是秩一态，两个失败态的重叠幅度 $c<1$。每次制备可在失败时无误地辨出原始自旋，成功辨认的概率为 $(1-p)(1-c)$。若在捏合前用同一个原始沃尔什本征标签控制 $N$ 次独立制备，至少一次辨认成功的概率为 $1-[p+(1-p)c]^N$。当这一概率至少为 $k=(P-1/2)/P$，其中 $P=1-\eta/2$，可按辨认结果选择是否翻转读出的自旋，确定性地得到八个白化目标。若可在读出试样后再选侧钟测量，则锐阈值变为 $1-[p+(1-p)c^2]^N\ge k$。[Lean 验证的单侧读出判据](lean:D5/S3/Quantum/Measurement/Dephasing/WalshRetainedFailureCapacity.retained_failure_threshold) 在成功态一侧正定、失败态为独立重复的纯态、旗标权重服从二项分布的条件下，给出对误判态接受率为零时的完整可达概率区间。由单侧判据转到联合自旋翻转的步骤见复算。先测侧钟的方案也可把所有成功与失败输出交给同一个集体 POVM。在对易中点取 $\eta=2/7$，联合读出与集体先测均只需两次制备，逐次测量需要三次。将所有失败态擦除为同一标志时，每次制备的区分相对熵为 $pD$。 [保留与擦除失败输出的复算](https://github.com/the-omega-institute/trureturing-experiments/tree/943c7def85984c41307b14c206e58a20cfa2bbd1/experiments/quantum-geometry/walsh-retained-clock-failure) [集体读出的锐阈值与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/362c65b1ce9a7b29c9431efd4b22b2207d9c43e9/experiments/quantum-geometry/walsh-collective-clock-failure)

   最大共同制备成功率 $p$ 还容许选择不同的失败算符。记该分支能达到的最高可见度为 $\nu>0$，并给定下界 $0\le v_{\min}\le\nu$。最佳失败输出可取两个重叠幅度为 $r=v_{\min}/\nu$ 的纯态。对每个失败标志，这一对纯态可经同一个量子通道产生任意其他合规的失败侧态。以 $r$ 代入前述的重叠参数 $c$，即可分别求出联合读出与集体先测的阈值。在对易中点取 $\eta=2/3$，若要求 $v_{\min}=\nu/6$，先测侧态也可在一次制备后确定性白化。 [可见度约束下的失败态优化](https://github.com/the-omega-institute/trureturing-experiments/tree/d96fb7bcc69e3de49106d57bb4f56f6dbbde08f9/experiments/quantum-geometry/walsh-failure-visibility)

   若可见度只在至少一次失败的事件上测量，制备端可在得知失败位置后联合处理失败钟，并保留成功输出。设 $m$ 次失败的标志总权重为 $w_m$，给定成功分支的条件可见度为 $\mu$。该组标志可贡献的原始可见度系数为 $a_m=\nu^m\mu^{N-m}$。分别选择失败输出的重叠 $r_m$，可见度随 $\sum_m w_m a_m r_m$ 增长，而联合辨认损失为 $\sum_m w_m r_m^2$。固定总可见度下的最优选择是 $r_m=\min(1,\lambda a_m)$，由同一个 $\lambda$ 达到总约束。在对易中点的一组有理算例中，这种联合制备使两次后可以精确白化，无共享随机性的独立制备在同一可见度下达不到所需的翻转率。 [按失败标志制备的阈值与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/73a7f2c486e14f04252c3849445655d4da46c951/experiments/quantum-geometry/walsh-aggregate-failure-visibility)

   若固定原来的平方根补全，并对每只带失败标志的钟分别施加去极化噪声，满支撑使确定性精确白化成为不可能。对易中点取两次制备与 $\eta=21/23$，最坏标签的最优迹距离随噪声强度 $\delta$ 分别按 $\Theta(\delta^2)$ 与 $\Theta(\delta)$ 缩小，前者允许先读试样再选钟测量，后者先对侧钟施行一个固定测量。幂次由接受效应能排除的错误自旋分量决定。正确翻转目标恰好等于某一级的无噪容量时，可在少一次失败的标志分支作少量补偿，原来的最优幂次保持成立。 [失败钟去极化的误差界与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/b01617507f01e25bd5f7b9d69682b7c3cab4e30c/experiments/quantum-geometry/walsh-depolarizing-failures) [容量边界的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/fffa2ed2163384bb2664412f9ffb157f777c63e5/experiments/quantum-geometry/walsh-critical-noise-tiers)

   单钟的去极化通道也可以来自不同的联合噪声。在一个四次制备的有理例中，所有失败钟共用一次 Pauli 抽样时，错误自旋的联合支撑留下可辨认分量，任何正噪声强度下都能精确白化。若联合噪声由各钟独立抽样产生，最优误差为 $\Theta(\delta^4)$。若共用一次整体替换事件，最优误差为 $\Theta(\delta)$。三种情形的单钟通道相同，接收端只读标志与钟输出。 [相同边缘通道的联合复算](https://github.com/the-omega-institute/trureturing-experiments/tree/220ec0437d831ec670d35fb4e570e22ca64d6778/experiments/quantum-geometry/walsh-dependent-clock-noise)

   若制备装置固定一个未知的沃尔什标签并反复独立制备，最优判别是逐份读出沃尔什标签，再选出现次数最多的标签。剩余相干 $\delta=1-\eta$ 趋于零时，把误判率压到任意固定的 $0<e<7/8$ 所需的副本数按 $\delta^{-2}$ 增长。完全捏合时，任意份数的最优标签判别率仍为 $1/8$。这一重复制备模型给出的是标签辨识的样本代价。 [有限副本计数与误差界](https://github.com/the-omega-institute/trureturing-experiments/tree/1ab3c6ca5547db250f6724bfb89b92f6b9dbb4c5/experiments/quantum-geometry/world-operator-walsh-copies)。

   若观测者只得到一个由翻转标签生成的经典记录，且记录至多取 $m$ 个值，$1\le m\le8$，则这个有限信道对系统与参考系的最优纠缠保真度为 $1-(8-m)\eta/8$。沃尔什翻转在迹内积下彼此正交，所以对每个记录，任何量子恢复的保真度贡献都受该记录与最可能翻转的联合概率所限。施行这个最可能的翻转便达到上界。完全捏合时，保真度为 $m/8$，因此精确恢复需要八个可区分的记录值。 [记录预算与有理数复算](https://github.com/the-omega-institute/trureturing-experiments/tree/5b6cb9b2532a4bbd145a15a817c115fb143801d0/experiments/quantum-geometry/world-operator-phase-record)。

   若允许保留量子寄存器并联合解码，八维部分捏合可以用三能级系统可逆地实现。寄存器初始为 $I_3/3$，计算基底的八个状态分别控制八个 Hesse 射线上的相位旋转。只读系统时得到同一个捏合信道，保有联合输出时施加逆算符即可恢复原态及其与参考系的关联。参见[可逆三能级捏合的冻结定理](lean:D5/S3/Quantum/Measurement/Dephasing/HesseQutritReversiblePinching.qutrit_reversible_partial_pinching)。对任何实现该边缘信道且存在量子左逆的扩展，若寄存器维数为 $m$，纯输入的联合输出秩至多为 $m$，约化后的秩至多为 $m^2$。均匀相干输入在 $0<\eta\le1$ 时约化秩为 $8$，所以 $m\ge3$。$\eta=0$ 时，保留一维寄存器即可。辐射是否提供这种联合解码所需的关联，仍由视界动力学决定。 [三维寄存器的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/tree/543617da092d47d141b0e0d4e9779baf545350dd/experiments/quantum-geometry/world-operator-qutrit-record)。

下表把五个问题与有限模型的读数放在一起。

| 量子引力问题 | 连续统难点 | `RFOG` 的有限模型 | 算例读数 |
| :--- | :--- | :--- | :--- |
| **I. 紫外不可重整** | 纯引力微扰论的两圈反项 | $\mathbb F_{64}$ 的折叠距离与喉道分箱 | $d_{\mathbb F}^2((3,0,0),\mathfrak t_\infty)=1/10<1/8$，径向差分和小于 $2$ |
| **II. 时间冻结问题** | 约束态中的条件演化 | $\mathcal P+\mathcal S=1$ 与沃尔什变基下的捏合 | 同一基矢在两种读出下的线性熵为 $0$ 与 $7/8$ |
| **III. 等效原理对叠加** | 弯曲背景难以定义叠加测地系 | 对角占空比同源读数，共动 $\overline{a}_{\mathrm{fall}}\cdot p$ 免除零归中 | 端点归中的闭路乘积恒为 $1$ |
| **IV. 大理石对木头** | 几何 $G_{\mu\nu}$ 与物质 $T_{\mu\nu}$ 异源 | 克莱因喉道（$\chi = 0$）旋量双覆叠奇偶绕数二分 | $K_{\mathrm{spin}}(\Psi_0,1) = 0$ 对比 $K_{\mathrm{spin}}(\Psi_0,2) = 2\Psi_0$ |
| **V. 奇点与信息丢失** | $r\to 0$ 的奇点与蒸发中的信息恢复 | 完全捏合后的纯度底线与外部相位读出上限 | $\mathcal{P}_{\min}=1/8$，八标签最优成功率 $1/8$ |

---

## 39.13.3 有限读数、算例与证据 {#sec-ch39-43-3}

**有限结果。**

- 固定基捏合保留对角元，把非对角元乘以 $1-\eta$，由此逐项得到平方迹公式。归一密度态的 $\mathcal P+S=1$ 是线性熵定义 $S=1-\mathcal P$ 的恒等式。贝尔种子的互补圆是关于捏合强度的恒等式。参见 [§39.13.1](#sec-ch39-43-1)。
- 半捏合的对角读数和纯度不能决定部分转置是否为正，占据能级的布居至少取三个不同的值时，完全捏合的纯度亏损的一阶变化也不能决定模能量的一阶变化。前者见 [@prop-ch39-world-operator-cut-readout]，后者的一般判据见 [`purity_modular_response_criterion`](lean:D5/S3/Quantum/Divergence/TraceEntropy/PurityModularResponseCriterion.purity_modular_response_criterion)，反例见 [@prop-ch39-world-operator-modular-response]。
- 对八个等概率沃尔什态，固定计算基捏合后的最优单次判别率为 $1-7\eta/8$。在随机相位翻转模型中，从完全捏合精确恢复需要八种可区分的经典记录。允许量子寄存器和联合解码时，三维寄存器足以可逆实现 $0<\eta\le 1$ 的捏合，且维数三为下界。参见 [§39.13.2](#sec-ch39-43-2)。

下表并列标准量子力学、经典广义相对论与世界算符模型（MODEL），用来定位有限构造仍需补上的物理关系。

| 基础物理维度 | 标准量子力学（QM） | 经典广义相对论（GR） | `RFOG` 世界算符模型 |
| :--- | :--- | :--- | :--- |
| **1. 本体基元** | 外置平直时空上的复态矢 $\lvert\psi\rangle \in \mathbb{C}^N$ | 光滑四维伪黎曼流形与度规张量 $g_{\mu\nu}$ | 单一枚 $8 \times 8$ 有理世界算符 $\mathbf{\Omega}(\boldsymbol{\psi},\eta)$：$\mathbf{64} = \mathbf{8}_{\mathrm{GR}} \oplus \mathbf{56}_{\mathrm{QM}}$ |
| **2. 时间与演化** | 哈密顿量生成幺正演化 | 固有时由度规和世界线决定 | 纯度与线性熵的和为 $1$，沃尔什变基可改变捏合读数 |
| **3. 非定域与曲率** | 贝尔—齐雷尔松非定域关联 $\langle\mathcal{C}\rangle^2 \le 8$ | 爱因斯坦场方程 $G_{\mu\nu} = 8\pi G T_{\mu\nu}$ | 无参数互补圆 $\mathcal{E}_{\mathrm{QM}}(\eta)^2 + 2S_{\mathrm{Bell}}(\eta) \equiv 1$（$\eta_c = \frac{4}{7}$ 为 $(3,4,5)$ 测量的交叉点） |
| **4. 短距离／紫外行为** | 量子场论中的短程相互作用 | 量子化后的纯引力微扰论有两圈反项 | $\mathbb F_{64}$ 的动量折叠与给定的喉道分箱 |
| **5. 惯性与等效原理** | 质量 $m$ 作为薛定谔／狄拉克方程外置参数 | 经验假定 $m_i \equiv m_g$，测地自由落体消力 | 同源读取对角占空比预算；共动联络 $\overline{a}_{\mathrm{fall}}\cdot p$ 提供端点归中，潮汐需要独立的闭路读数 |
| **6. 物质与几何关系** | 费米／玻色量子场手工耦合于背景几何 | “大理石” $G_{\mu\nu}$ 与“木头” $T_{\mu\nu}$ 异质并置 | 克莱因（$\chi = 0$）穿喉奇偶绕数：奇圈 $-1$ 费米排斥物质，偶圈 $+1$ 玻色引力场 |
| **7. 视界与奇点归宿** | 量子态及其与参考系的关联 | 史瓦西空间切片的喉道反演 | 均匀布居时线性熵 $7/8$，耦合截断的相干记录可恢复逃逸编码态，完整时空恢复开放 |

**三个二能级因子与实种子（模型）。** 采用 [@rem-ch39-axiom-omega-one-clock-for-composites] 的复合读出，三个二能级因子给 $\mathcal H=(\mathbb C^2)^{\otimes3}$，所以可观测量写作 $8\times8$ 矩阵。使用 [§39.1.3 的换背景读法](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-3) 时，复合条件要求左迁移逐因子作用。确定因子数还要求母模型点 $x\in S^3$ 的门 $g(x)$ 复线性张成共同门的对易代数 $\mathbb C\oplus M_2(\mathbb C)$。由对易代数读出不可约扇区的重数为 $1$ 与 $2$。当张量积至少有两个因子、每个因子维数至少为二时，角动量加法给出最细分解为三个自旋 $1/2$。把其中两个合记为一胞时，它们的表示合为自旋 $0\oplus1$。本节具体算例取固定基中的实整数种子和有理捏合系数，因此矩阵为实对称、有理。复合读出也容许用 $\mathbb Q(i)$ 的振幅计算相位算例。 [三胞上的四元数门](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3) 另见[可数比特射线的乘积模型](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md#thm-ch39-countable-projective-tails)。

**三种 64。** 细分地址有 $4^3$ 个，逐层把中央与三个角标成 $I,X,Y,Z$，便给这一坐标约定下的 $64$ 个泡利串。泡利串和矩阵单位都是复矩阵代数的基，可以线性换基。其中泡利串也是厄米算符的实基，含偶数个 $Y$ 的 $36$ 个串张成实对称子空间。在第三层，反射的奇偶障碍排除了细面到单个矩阵单位的全等变双射（[@thm-klein64-slot-symmetry]）。$8_L\times8_R$ 个双侧四元数门来自两次独立的单位选择，作用在 §39.11 的四元数载荷上。

**贝尔协议的适用条件。** 在复合模型内，两个因子的单态给 $E(a,b)=-a\cdot b$，用独立的局部泡利测量可取到 CHSH 的 $2\sqrt2$。在折叠几何中实现类空分离的两胞实验仍是开放问题。它还需给出两个读数代数在各自类空区域的实现、可以独立选择的局部设置，以及保持单态关联的制备与传输规则。在一个有限折叠钟模型中，位于 $x=32$、作用时段为 $[46,47]$ 的单拍静止探测器，可以同时接收分析器的输出和从 $x=48$ 送来的相干旁观系统。固定分析器和记录匹配器的位置与时段，并要求每段传递至少留一拍余量时，这条直达路径要求旁观系统最迟在第 29 拍释放完毕。对已接受且制备为 $\lvert0+\rangle_{AB}\otimes\lvert\chi\rangle_{STR}$ 的试验，其中 $\lvert\chi\rangle=(2\lvert000\rangle+\lvert011\rangle+\lvert101\rangle)/\sqrt6$，以 $(3/4)E_{AB}$ 为点击效应的 $AB$ 二元测量，在每张图中都复现该图所用参考对测量的贝尔标签与探测位的联合分布。这里 $E_{AB}$ 投影到 $(18\lvert01\rangle+\lvert10\rangle)/\sqrt{325}$ 所张成的射线。改用 $\lvert011\rangle_{STR}$ 制备时，$SR$ 和 $TR$ 对给出的因子分别为 $0$ 和 $1/2$。$AB$ 测量在两种制备下的因子都是 $3/4$。因此，仅凭第一种制备下的联合分布，无法判定是否发生了旁观系统的相干传输。[有限探测器模型与精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ccfb25578cc5c084c2e33de50103be3b07482945/experiments/quantum-geometry/replay/bell-folded-cut/detector-placement.md)

::: {.theorem #thm-ch39-octonion-single-singlet-herald title="八元数压缩态的单支单态预告最优概率" lean="D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/RealCompositionCompression.optimal_singlet_herald"}
取八元数乘法的标准前五坐标 Gram 态 $\rho=G_5^{\mathsf T}G_5/25$，在 $\mathbb C^5\otimes\mathbb C^5$ 上使用它。令 $A,B:\mathbb C^2\to\mathbb C^5$ 为两个局部成功收缩映射的伴随，满足 $A^\dagger A,B^\dagger B\preceq I_2$。若未归一化输出 $(A\otimes B)^\dagger\rho(A\otimes B)$ 是单态投影的倍数，则其迹至多为 $4/25$，并且存在 $A,B$ 取到此值。
:::

**有限预告模型。** 两翼共用一份上述压缩态。除这份输入外，共享量子资源为空。每翼用一个有限的固定局部仪器和预先约定的旗标接受规则，任一成功配对都须在局部修正后产生精确单态。每翼各保留两个成功旗标时，四种配对各占 $4/25$，总成功率 $16/25$ 达到锐界。单向协议也有同一锐界，此时接收方可以按发送方的旗标选择仪器，并在设置抽取前从预告记录确定接受信号。两翼在预定时刻逐轮独立抽取新设置，抽取与上游记录独立，事后再按已确定的预告汇合记录。[固定局部仪器与精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/flat-product-fixed-herald-singlet.md) · [单向协议及分离仪器](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/flat-product-separable-herald.md)

::: {.definition #def-ch39-world-operator-and-complementarity-circle title="有理世界算符、纯度亏损与贝尔种子的互补圆（MODEL）"}
在给定计算基底中，世界算符 $\mathbf{\Omega}(\boldsymbol{\psi},\eta)$ 是纯种子密度矩阵经固定基捏合的结果。$\mathcal G_\Omega$ 与 $\mathcal T_\Omega$ 表示同一个线性熵，互补圆则采用上述贝尔种子和指定的 CHSH 设置。对角布居与线性熵的引力读法属于模型。

$$
\mathcal{G}_\Omega(\boldsymbol{\psi},\eta) \;=\; 1 - \operatorname{Tr}\!\bigl(\mathbf{\Omega}(\boldsymbol{\psi},\eta)^2\bigr) \;=\; \mathcal{T}_\Omega(\boldsymbol{\psi},\eta), \qquad \left(\frac{c}{a + b}\,\langle\mathcal{C}\rangle_\eta - 1\right)^2 + 2\,S_{\mathrm{Bell}}(\eta) \;\equiv\; 1.
$$
:::

::: {.example #ex-ch39-world-operator-five-impasses-rational-audit title="定量核验：紫外—红外折叠、纠缠—曲率四站互补圆、沃尔什时间切片、共动归中与视界相位读出"}
下面用整数与有理数核验这些模型读数。

1. **紫外—红外倒数折叠与 $k \ge 3$ 喉道截断对账表**：对比五组代表性有理动量点 $\mathbf{k} \in \mathbb{Q}^3$ 的红外原点距与紫外喉道距：

| 测试动量向量 $\mathbf{k}$ | 模方 $\lVert\mathbf{k}\rVert^2$ | 红外距 $d_{\mathbb{F}}^2(\mathbf{k},\mathbf{0})$ | 紫外喉道距 $d_{\mathbb{F}}^2(\mathbf{k},\mathfrak{t}_\infty)$ | 精确物理判读 |
| :--- | :---: | :---: | :---: | :--- |
| $\mathbf{k} = (3, 4, 0)$ | $25$ | $\frac{25}{26}$ | $\frac{1}{26}$ | 单位分解 $\frac{25}{26} + \frac{1}{26} = \mathbf{1}$ |
| $\mathbf{k}_{\mathrm{UV}} = (4,0,0)$ 对 $\mathbf{k}_{\mathrm{IR}} = (\frac{1}{4},0,0)$ | $16$ 对 $\frac{1}{16}$ | $\frac{16}{17}$ 对 $\mathbf{\frac{1}{17}}$ | $\mathbf{\frac{1}{17}}$ 对 $\frac{16}{17}$ | 紫外—红外倒数反演精确等距 $\frac{1}{17} = \frac{1}{17}$ |
| $\mathbf{k} = (1, 0, 0)$（普朗克腰点） | $1$ | $\mathbf{\frac{1}{2}} = \kappa^*$ | $\mathbf{\frac{1}{2}} = \kappa^*$ | 自对偶均衡轴 $d_{\mathbb{F}}^2(\mathbf{0}) = d_{\mathbb{F}}^2(\mathfrak{t}_\infty) = \frac{1}{2}$ |
| $k = 2$ 对比 $k = 3$（沿轴波数） | $4$ 对比 $9$ | $\frac{4}{5}$ 对比 $\frac{9}{10}$ | $\frac{1}{5} > \frac{1}{8}$ 对比 **$\mathbf{\frac{1}{10} < \frac{1}{8}}$** | $k\ge3$ 时，至喉道点的四分之一弦距平方小于 $1/8$ |

2. **基频勾股旋子 $(3, 4, 5)$ 纠缠—曲率互补圆四站对账表**：沿 $\eta \in \{0, \frac{1}{3}, \frac{4}{7}, 1\}$ 逐站核验 $\mathcal{E}_{\mathrm{QM}}(\eta)^2 + 2 S_{\mathrm{Bell}}(\eta) \equiv 1$：

| 捏合率 $\eta$ | CHSH 读数 $\langle\mathcal C\rangle_\eta=\frac75(2-\eta)$ | 归一化读数的平方 $(1-\eta)^2$ | 贝尔种子的线性熵 $S_{\mathrm{Bell}}(\eta)=\frac{\eta(2-\eta)}2$ | 单位圆核验 |
| :---: | :---: | :---: | :---: | :---: |
| $\eta = 0$（纯量子极） | $\mathbf{\frac{14}{5}} = 2.8 > 2$ | $1$ | $0$ | $\mathbf{1 + 0 = 1}$ |
| $\eta = \frac{1}{3}$（介观圆弧） | $\mathbf{\frac{7}{3}} \approx 2.333 > 2$ | $\frac{4}{9}$ | $\frac{5}{18}$ | $\mathbf{\frac{4}{9} + \frac{5}{9} = 1}$ |
| **$\eta_c = \frac{4}{7}$（固定测量的交叉点）** | **$\mathbf{2}$（经典 CHSH 边界）** | **$\frac{9}{49}$** | **$\frac{20}{49}$** | **$\mathbf{\frac{9}{49} + \frac{40}{49} = 1}$** |
| $\eta = 1$（纯曲率极） | $\mathbf{\frac{7}{5}} = 1.4 < 2$ | $0$ | $\frac{1}{2}$ | $\mathbf{0 + 1 = 1}$ |

3. **世界算符守恒与沃尔什—阿达玛观察者相对时间切片账本**：对比多模叠加态与单卦限本征态在原基及 $\mathbf{H}_8$ 对偶切片下的读数：

| 检验态与测量切片 | 捏合率 $\eta$ | 量子纯度 $\mathcal{P}_{\mathrm{QM}}(\eta)$ | 引力曲率熵 $\mathcal{S}_{\mathrm{GR}}(\eta)$ | 守恒与时间效应核验 |
| :--- | :---: | :---: | :---: | :--- |
| 三比特 GHZ 态 $\boldsymbol{\psi}_{\mathrm{GHZ8}} = [1,0^6,1]^\top$ | $\frac{2}{5}$ | $\mathbf{\frac{17}{25}}$ | $\mathbf{\frac{8}{25}}$ | $\frac{17}{25} + \frac{8}{25} = \mathbf{1}$（$N^2 = 2, D_4 = 2$） |
| 五模非对称态 $\boldsymbol{\psi}_5 = [1^5, 0^3]^\top$ | $\frac{2}{5}$ | $\mathbf{\frac{61}{125}}$ | $\mathbf{\frac{64}{125}}$ | $\frac{61}{125} + \frac{64}{125} = \mathbf{1}$（$N^2 = 5, D_4 = 5$） |
| 计算基态 $\boldsymbol{\psi}_{\mathrm{basis}} = [1,0^7]^\top$（原基） | $1$ | $\mathbf{1}$ | $\mathbf{0}$ | 零相干，局部本征切片时钟完全冻结 |
| 阿达玛对偶捏合 $\mathbf{\Omega}(\mathbf{H}_8\boldsymbol{\psi}_{\mathrm{basis}}, 1)$ | $1$ | $\mathbf{\frac{1}{8}}$ | $\mathbf{\frac{7}{8}}$ | 对偶切片 $\eta=1$ 捏合解锁满幅时间跨度 $\frac{7}{8}$ |

4. **自由落体的共动归中算例**：取自由落体观察者旋量 $a_{\mathrm{fall}} = (1, 3, -2, 1)$（$\lVert a_{\mathrm{fall}}\rVert^2 = 15$）与邻近测地事件 $p_{\mathrm{near}} = (1, 0, 4, 2)$（$\lVert p_{\mathrm{near}}\rVert^2 = 21$）：

| 共动重定心运算 | 输出齐次整四元组 | 模方核验 | 共动归中与相对方向读数 |
| :--- | :---: | :---: | :--- |
| $a_{\mathrm{fall}} \ominus_{\mathcal{Q}} a_{\mathrm{fall}}$ | $\mathbf{(15, 0, 0, 0)} \equiv [1:0:0:0]$ | $225 = 15 \times 15$ | 自比归到单位旋子 |
| $p_{\mathrm{near}} \ominus_{\mathcal{Q}} a_{\mathrm{fall}}$ | $\mathbf{(-5, 5, 12, -11)}$ | $315 = 15 \times 21$ | 叉乘项 $-\mathbf{x}_a \times \mathbf{x}_p = (8,6,-12)$ 驱动 **$z = -11 \neq 0$** |

5. **克莱因奇偶自旋门与完全捏合的相位读出**：核验 $\Psi_0 = 7$ 下的奇偶穿喉门输出与视界极限纯度底线：

| 穿喉／视界检验项 | 输入参数 | 精确有理输出 | 奇偶读数与外部相位辨识 |
| :--- | :---: | :---: | :--- |
| 奇数单圈穿喉 $K_{\mathrm{spin}}(7, 1)$ | $\Psi_0 = 7,\; m = 1$ | $7 - 7 = \mathbf{0}$ | $360^\circ$ 翻叶给出符号 $-1$，两项相消；把奇数扇区读作费米物质“木头” $T_{\mu\nu}$ 是模型假设（`MODEL`） |
| 偶数双圈穿喉 $K_{\mathrm{spin}}(7, 2)$ | $\Psi_0 = 7,\; m = 2$ | $7 + 7 = \mathbf{14}$ | $720^\circ$ 归位给出符号 $+1$，两项相长；把偶数扇区读作引力几何“大理石” $G_{\mu\nu}$ 是模型假设（`MODEL`） |
| 八个沃尔什相位态的视界极限 | $\eta=1$ | $\rho_a=I_8/8$，$\mathcal{P}_{\mathrm{QM}}(1)=1/8$ | 外部单次读出最多以 $1/8$ 的概率辨识相位标签 |
:::

短片从凯莱折叠、四元数归中与有理贝尔阶梯出发，演示世界算符的互补圆和五个模型构造。

::: {.film src="folded-octarcon-world-operator"}
**折叠八分弧元与世界算符（2 分 40 秒）。** 平直外推越往远场误差越剧：在 $r = 1, 4, 16$ 处平方杠杆间距暴涨至 $\frac{1}{4}, 4, 64$，`IEEE 754 binary64` 双精度浮点下 $(10^{20} + 1) - 10^{20} = 0$。改用凯莱折叠后，有理射影圆在非零极点 $[p : 0] \mapsto (-1, 0)$ 免除零闭合（[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）；远场点对 $(16,0,0)$ 与 $(1000,0,0)$ 的归一化折叠平方弦距仅为 $\frac{968256}{257000257} < \frac{1}{8}$，落入同一喉道仓，而腰点二阶射流 $\langle\frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）、半步三射线格拉姆行列式 $\frac{1}{4}$（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）与 $(2\sqrt{2})^2 = 8$（[`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)）均由本版锁文件解析提交下的零公理 `OmegaMath` 内核验证。免除法四元数重定心完整保真重叠读数，毕达哥拉斯旋子沿有理贝尔阶梯 $\frac{14}{5}, \frac{82}{29}, \frac{478}{169}$（平方 $8 - \frac{4}{c^2}$）逼近固定典范两量子比特 CHSH 见证算符在半正定单位迹密度态上的紧最大值 $2\sqrt{2}$（[`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest)）。一枚 $8 \times 8$ 算符包含 $8$ 个对角槽与 $56$ 座非对角桥；完备正交记录测量的未读映射在 $\eta = 1$ 处构成正交幂等投影（[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)），而开区间 $0 < \eta < 1$ 的非幂等桥幅缩放插值模型在均匀种子上导出纯度 $\frac{1}{8} + \frac{7}{8}(1 - \eta)^2$ 与 $(1 - \eta)^2 + \eta(2 - \eta) = 1$（`手工推导`）；不在零光锥上的非零类空／类时闵氏向量（$q(x), q(y) \neq 0$）的共形反演距离律（[`conformalInv_diff_normSq`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq)）与 $M, r > 0$ 下 $R_{\mathrm{areal}} \ge 2M$ 的史瓦西喉道对合（[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)）锚定喉道对称。片中世界算符、沃尔什时钟与穿喉反弹、`u64` 槽位掩码／编址格式及中央凹注意力树标为紫色 `MODEL`（含 $(3,4,5)$ 旋子阈值 $\eta_c^{(3,4,5)} = \frac{4}{7}$ 的手工推导），连续统爱因斯坦场方程、视界幺正性与大规模 `Octarcon-Transformer` 训练保持红色 `OPEN`。英语旁白，附中英文字幕。
:::

这些读数可以独立核验。§39.13.1 的捏合纯度公式给出贝尔互补圆。半捏合的部分转置反例表明，固定布居和纯度仍可对应不同的纠缠性质。完全捏合的模能量反例给出同样的一阶读出限制。八个沃尔什标签的最优成功率为 $1-7\eta/8$，带三能级寄存器的联合演化给出了可逆实现。 [纯度计算](#sec-ch39-43-1) · [半捏合反例](#prop-ch39-world-operator-cut-readout) · [完全捏合反例](#prop-ch39-world-operator-modular-response)

::: {.remark #rem-ch39-world-operator-epistemic-boundary title="世界算符大一统四层认识论审计：背景定理与部分转置反例、百年量子引力文献、世界算符模型与三大开放桥（文献结果 / MODEL / OPEN）"}
1. **第一层——蓝色零公理与绿色通用 Lean 4 背景定理（`10` 项蓝色 `LEAN ✓ · 无公理` $+$ `20` 项绿色 `LEAN ✓`）**：在本版锁文件解析出的提交下，[@thm-ch39-world-op-omega-axiom-free-anchors] 的十条零公理声明（`axioms = []`）无近似锁定正交三射线余量 $\frac{1}{4}$、二次扩域 $(2\sqrt{2})^2 = 8$、`Jet2` 腰点射流 $\langle\frac{1}{2},-\frac{1}{2},\frac{1}{4}\rangle$ 与 $\eta_{\mathrm{jet}}^3 \equiv 0$、单纯上边缘幂零 $d_2 \circ d_1 \equiv 0$ 与零选择公理二上链正合、赫维茨十二核模方 $4$、引力子偏振计数 $(0, 2, 5)$ 及 FRACTRAN 单步确定性与停机幂等；[@thm-ch39-world-op-wdw-qfc-equivalence-bounce-anchors] 的二十条通用冻结声明锁定有限记录正交捏合与产熵恒等式、零光锥量子膨胀与尾部条件 $\limsup_{u\to\infty}\Theta(u) \ge 0$ 下的 QFC $\implies$ GSL、缀饰时钟有效投影、$D = 4$ 大一统唯一维数、德维特超度规洛伦兹号差、本征态定态性、阿达玛指针基与沃尔什矩分解、四腿软定理与旋量螺旋度引力耦合普适性、雅各布森视界爱因斯坦场方程、圆周双覆叠与约当—维格纳同点 CAR、史瓦西喉道反演等距、黎曼 $\zeta$ 函数临界线 $\frac{1}{2}$ 及 Dottie 不动点收敛；

2. **第二层——百年量子引力外部经典文献与有限有理账本边界（`文献结果` + `手工推导` / `NUM`）**：广义相对论场方程及其“大理石几何 $G_{\mu\nu}$ 对木头物质 $T_{\mu\nu}$”反思见 A. Einstein（*Sitzungsber. Preuss. Akad. Wiss.* 844–847, 1915；*J. Franklin Inst.* **221**, 313–347, 1936）；量子力学算符公设见 P. A. M. Dirac（1930）与 J. von Neumann（1932）；软引力子等效原理普适耦合见 S. Weinberg（*Phys. Rev.* **135**, B1049–B1056, 1964）；惠勒—德维特方程与条件时钟见 B. S. DeWitt（*Phys. Rev.* **160**, 1113–1148, 1967）及 D. N. Page & W. K. Wootters（1983）；两圈微扰引力紫外发散见 M. H. Goroff & A. Sagnotti（*Nucl. Phys. B* **266**, 709–736, 1986）；视界热力学、火墙悖论、热时间假说、克劳修斯视界场方程与量子聚焦猜想（QFC）依次见 Bekenstein—Hawking—Page—AMPS、A. Connes & C. Rovelli（*Class. Quantum Grav.* **11**, 2899–2917, 1994）、T. Jacobson（*Phys. Rev. Lett.* **75**, 1260–1263, 1995）与 R. Bousso, Z. Fisher, S. Leichenauer & A. C. Wall（*Phys. Rev. D* **93**, 064044, 2016），以上归入 **`文献结果`**；而世界算符迹恒等式、无参数纠缠—曲率互补圆与 [@ex-ch39-world-operator-five-impasses-rational-audit] 全部有理对账属 **`手工推导` / `NUM`**；

3. **第三层——世界算符的物理读法（`MODEL`）。** 把布居读成度规权重、把线性熵读成曲率预算，以及用喉道绕数表征物质与几何，都是赋予有限构造的解释。半捏合的部分转置反例与完全捏合的模能量反例给出两处明确的读出限制。回到几何还须额外给定可独立检验的读数。

   取两个槽位作钟的基态和激发态，其余六个振幅置零。每次掷公平硬币，A 组从 $(2,1),(1,-2)$ 中选一个整数种子，B 组从 $(2,-1),(1,2)$ 中选一个。各向量除以 $\sqrt{5}$ 后，每组的两个非对角元贡献分别为 $+2/5$ 和 $-2/5$，对角元的均值都是 $1/2$。两组钟态因此都是 $I_2/2$。若薄壳、相位参考及后续读出能接触的控制记录也给出相同的联合输入，同一线性演化下，任一钟读出结果的概率差为零。

   若薄壳每次按所制备纯态的平均激发能受力，两种激发概率 $1/5$ 与 $4/5$ 会给钟积累不同相位。在薄壳第 3 号径向势阱的谐振子模型中，取无量纲耦合平方 $g^2=0.34410369$，一个径向周期后，调节拉姆齐读出相位，两组同一结果的最大概率差为 $(4/5)|\sin(6\pi g^2/5)|\approx0.770253$。这个条件预测用到了另给的薄壳材料律和施力规则。把读数归因于引力还须独立排除其他耦合。若远端对纠缠伙伴选择测量基也能制备这两个系综，并在类空间隔的本地立即触发同一施力规则，远端选择就会改变本地统计，违反无信号原理。[薄壳计算](https://github.com/the-omega-institute/trureturing-experiments/blob/1a155f237a56a23caae0fa391351a575a5b7365e/experiments/quantum-geometry/interior-clock-mass/same-density.md) · [Simon、Bužek 与 Gisin](https://doi.org/10.1103/PhysRevLett.87.170405)

   局域操作的选择可以用另一只钟来读出。把源 $A$ 制备为 $|+\rangle$，让它和独立制备、在能量基中对角的钟 $B$ 完成第一个条件相位为 $\pi$ 的脉冲及相应的局域旋转。然后才在 $A$ 上选择非选择性捏合的轴，保持因子取 $s=3/8$。完成相同的返回操作后，选能量轴时 $P_B(+X)=(1+s)/2=11/16$，选 $X$ 轴时为 $1$。返回之前，$B$ 的局域概率与此选择无关。远端选择同一密度矩阵的不同系综分解也不能发送信号。若随后丢弃 $A$，第二个脉冲对 $B$ 的作用可由测量 $X_A$、传送一位结果并在 $B$ 上施加相应相位来实现。仅看这两个概率，经典控制器就能仿真。更强的检验将 $A$ 与参考比特纠缠。钟 $B$ 初始独立且双方没有预共享纠缠时，纯经典通信无法使参考与 $B$ 纠缠。脉冲角与保持因子均须校准。锶钟实验测得的是红移和对比度衰减，壳产生所需条件相位的速率还须独立测量。 [迟选轴与因果反馈](https://github.com/the-omega-institute/trureturing-experiments/blob/32212df10d4b9b54eb76d04c7250b7e9ada34ca3/experiments/quantum-geometry/interior-clock-mass/late-axis-feedback.md) · [参考与钟的纠缠读出](https://github.com/the-omega-institute/trureturing-experiments/blob/f2d6fdf7ddfd5ff47e40abbe46201bc4155062f6/experiments/quantum-geometry/interior-clock-mass/one-hold-herald.md) · [壳相位速率与钟线宽](https://github.com/the-omega-institute/trureturing-experiments/blob/02926b3ab35ffb1dbfd715a75dfdaaaa95f2d083/experiments/quantum-geometry/interior-clock-mass/shell-hold-linewidth.md)

4. **第四层——三大红色未闭合开放问题（`OPEN`）**：
   - 从离散世界算符网格严格导出大尺度连续统 $3+1$ 维自旋-$2$ 洛伦兹微分同胚协变与非线性爱因斯坦—希尔伯特作用量极限（[@prob-ch34-gravity-dynamics-and-coupling]）；
   - 零拟合标定标准模型三代费米子质量谱、规范耦合常数、普适常数 $\hbar, G_N, \Lambda$ 及普朗克视界容量 $M_\Omega$（[@prob-ch34-sm-generations-and-couplings]、[@prob-ch34-past-hypothesis-and-cosmological-constant]）；
   - 多体霍金辐射反作用下的跨视界动态幺正演化（[@prob-appendix-d-time-horizon]）严格保持红色 **`OPEN`**。

   静止球壳给出了可严格计算的一种质量响应。在几何单位下，固定中心质量 $c$ 和 $k\ge1$ 层壳的面积半径 $0<R_1<\cdots<R_k$，取 $2c\le R_1$。沿 $m_j(t)=m_j+t v_j$ 改变各层固有质量，并逐层用静态接合式计算外部质量 $M(t)$。若在 $t=0$ 从第二层起每一层的有符号外向平方根均为正，则 $M''(0)\le0$，且等号当且仅当所有 $v_j=0$。[Lean 验证的质量二阶变分](lean:D5/S3/Geometry/Lorentz/NestedShell/MassCurvature.exterior_curvature)

   要用这些质量预测钟读数，还须指定以四个分支的总能量为本征值的哈密顿量，以及共同的外部保持时间。选择使条件相位为 $\pi$ 的保持时间，并校准各钟的局域相位，四个分支的振幅为 $(1,1,1,-1)/2$。固定另一只钟时，将每只钟的相干保留率都校准为 $3/8$。若另取本章的联合捏合信道，两钟各测一次泡利 $Y$，结果乘积的期望为 $3/8$；若两钟独立退相干，期望为 $(3/8)^2=9/64$。相关的经典计时抖动也可模拟联合捏合的读数，引力归因还需要独立证据。[四分支薄壳与两钟复算](https://github.com/the-omega-institute/trureturing-experiments/blob/683def6d5fa5267fed6164845ddafd4014494968/experiments/quantum-geometry/interior-clock-mass/four-branch-pinching.md)

   从两个独立制备的路径比特出发，在同样制备的不同样本上分别测 $X_AX_B$ 和 $Y_AZ_B$。对乘积态，两项均值之和是两个局域布洛赫向量各取两个分量的点积，故 $W=\langle X_AX_B\rangle+\langle Y_AZ_B\rangle\le1$。可分混合态也满足这个界。本章在乘积基底中的标量捏合保持输入的可分性。要越过这个界，须给出额外的相互作用。一组相距 $2.546$ km 的四极源，在相同的局域相位校准和给定的 $18.74$ kHz 窄带驱动下，线性化爱因斯坦真空模型预言两项之和为 $1.271091$。一个与应力张量的迹耦合的无质量标量场，配上两个独立局域浴，可以匹配静态牛顿响应和各自的路径可见度，却预言 $0.614448$。实测时还需独立约束相关驱动和其他双点相互作用。[双点读出与源校准](https://github.com/the-omega-institute/trureturing-experiments/blob/ac87ed42f88a6a0a7321edfc6ced9e1a487f895a/experiments/quantum-geometry/interior-clock-mass/tt-trace-scalar-null.md)

   单激发的相干性也会影响引力辐射计数。在两个共轴平面转子的相同四极矩跃迁之间制备相对相位为 $\phi$ 的平衡叠加，发射后回到同一内部基态及共同装置记录。设相邻距离为 $D$，$y=\omega D/c$，单源辐射率为 $\Gamma_0$。线性化量子引力的长波耦合给出 $\Gamma/\Gamma_0=1+A(y)\cos\phi$，其中 $A(y)=\int_{-1}^1 5(1+6\mu^2+\mu^4)\cos(y\mu)\,d\mu/32$。三个等距源的瞬时最小归一化辐射率满足 $\lambda_{\min}/y^4\to20/1323$，极限取 $y\to0^+$。 [单激发计数与辐射格拉姆矩阵](https://github.com/the-omega-institute/trureturing-experiments/blob/686505974e54c4de73d5565a50b39cb5da6c607b/experiments/quantum-geometry/compact-ward-density/README.md#a-single-shared-rotor-excitation-and-collective-graviton-emission) · [瞬时标量谱的四次极限](lean:D5/S3/Geometry/Lorentz/ThreeEmitterQuadrupole.min_rate_quartic)

   模态寿命还取决于同一延迟潮汐响应的保守交换部分。令 $a=A(y)$、$b=A(2y)$，$j,j_2$ 为相邻与外侧两源的交换频率除以 $\Gamma_0$，$\delta$ 为中间源相对两端已加载频率的偏移除以 $\Gamma_0$。在共同载频、弱耦合与马尔可夫近似下，未调谐阵列（$\delta=0$）的最慢指数衰减率除以 $\Gamma_0$ 渐近为 $(22/21)y^2$。它来自中间源振幅为零的奇模态，该模态的归一化衰减率对任意 $y$ 与 $\delta$ 恰为 $1-b$。偶模态复判别式的冻结结果给出较小偶模态线宽达到偶耗散谱下界的充要条件 $a(j_2-\delta)=bj$。在 $a\ne0$ 时选择 $\delta_*=j_2-bj/a$，可恢复四次律。若相对调谐误差 $(\delta-\delta_*)/j=Cy^2$，其中 $C$ 为固定实常数，四次系数变为 $20/1323+2C^2/27$。物理小间距极限要求源尺寸远小于 $D$，且交换与频移远小于载频，例如取 $\Gamma_0/\omega=o(y^5)$。待测四次尺度还要求独立标定交换、频移、跃迁四极矩、额外线宽及末态记录。由世界算符导出这套动力学仍是开放问题。 [偶模态复判别式恒等式](lean:D5/S3/Geometry/Lorentz/ThreeEmitterExchange.modal_linewidth) · [延迟交换与线宽复算](https://github.com/the-omega-institute/trureturing-experiments/blob/686505974e54c4de73d5565a50b39cb5da6c607b/experiments/quantum-geometry/compact-ward-density/collective-graviton-exchange.md)

   还可以逐对测量四个钟分支的条纹可见度。设已校准的环境只记录第一只钟的比特。按该比特分成两组，每组的两个分支保留全部可见度（因子为 $1$），跨组因子为 $r=3/4$。再加入一个独立的退相干环境，两环境的因子逐对相乘。若六对条纹只测模长，且总可见度因子均为 $s$，则新环境的记录态在组内的重叠模长为 $s$，跨组为 $s/r$。由 $2(s/r)^2\leq 1+s^2$ 得 $s\leq 3/\sqrt{23}$。二维纯记录态即可达到上界。若经相位校准后还要求六个复因子都等于正实数 $s$，同一分组的上界收紧为 $3/5$。一次读数约束的是指定时刻的记录。另一个有限振子模型可以在三个等时间隔内重现逐步独立捏合的所有钟干预概率，而在第六步自由演化后完全恢复条纹。[记录态维数与可见度](lean:D5/S3/Quantum/Measurement/Dephasing/PairedRecordDimension.visibility_iff) · [薄壳记录校准](https://github.com/the-omega-institute/trureturing-experiments/blob/ff2a089c67caae87b42b59828acf399cf5fb7262/experiments/quantum-geometry/interior-clock-mass/shell-record.md) · [有限钟干预与条纹恢复](https://github.com/the-omega-institute/trureturing-experiments/blob/3fb9a296681cd6ab0782a204239a959894bd4853/experiments/quantum-geometry/interior-clock-mass/finite-clock-process.md)

   若记录由一个热振子携带，可检验驱动是否为作用在振子上的同一个幺正算子。每次从已校准的数态布居 $p_n=(1-q)q^n$（$0<q<1$）开始，在驱动前后测量量子数。令 $X,Y,Z$ 分别为末态减初态等于 $0,+1,-2$ 的无条件概率。用初态布居计权时，其余跃迁的总权重是 $L=1-X-Y-Z$。改用末态能级对应的吉布斯权重，同一批跃迁的剩余权重为 $R=1-X-qY-Z/q^2$。写 $[a]_+=\max(0,a)$，单一幺正驱动必须满足
$$
q^2[X-q^3-qL-q^2R]_+[1-q-R-X]_+\leq(1-q^3)(1+q^2)L.
$$

   取 $q=1/2$。按 $3/4$ 的概率对每三个相邻能级实施一次循环置换，其余时候保持恒等，精确得到 $(X,Y,Z)=(1/4,9/14,3/28)$。此时 $L=R=0$，上式的左端为 $1/128$，右端为零。这组模拟读数排除了单一的振子幺正驱动。要用实测频率作此判断，须独立校准温度和数态探测误差，并给频率估计留出统计余量。[三种跃迁的必要界](lean:D5/S3/Entropy/Thermodynamics/ThreeBinUnitaryWork.three_bin_bound) · [热振子三频复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4d91245c7154ad7ebca2334f9519945f61a795bc/experiments/quantum-geometry/interior-clock-mass/three-thermal-frequencies.md)
:::

互补圆给出指定贝尔种子的 CHSH 读数与线性熵之间的精确关系。曲率重建与侧钟干预用到给定的几何、钟哈密顿量和制备规则。由 $\mathbf{\Omega}$ 导出物质耦合、连续引力方程与跨视界动力学仍是开放问题。接下来的[§39.14](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md)回到这些构造所依赖的克莱因 64 和折叠几何。

::: {.viz src="world-operator-quantum-gravity-closure-sandbox" height="620"}
完整实验室（`OMEGA//WORLD-OP64`）：围绕同一枚 $8 \times 8$ 有理世界算符 $\mathbf{\Omega}(\boldsymbol{\psi}, \eta)$ 串联五张递进实验卡（`state-metric-world-operator-56-plus-8`、`entanglement-curvature-pythagorean-circle`、`uv-ir-folding-and-walsh-relative-time`、`free-fall-spinor-equivalence-and-klein-parity`、`unimodular-horizon-bounce-and-panorama`）与五组整幅种子态切换（`[1⁸]`、`GHZ8`、`[1⁵, 0³]`、`Bell`、`[1, 0⁷]`）；双透镜切换在「`精确有理代数与 Lean 内核透镜（LEAN ✓ / NUM）`」与「`世界算符量子引力诠释透镜（MODEL）`」间原地对照；紫色绘制 `8` 个对角格与转轴，青色绘制 `56` 个非对角相干格与线，品红绘制退相干丢掉的那一份与面积，中性墨色绘制底板、尺子与轴，琥珀色专用于当前推动的量（$\eta, k$ 或转角）、激活卡与舞台手柄 `#stageHandle`，红色严格限于依据栏与抽屉中的未决 `OPEN` 边界（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-ch34-sm-generations-and-couplings]、[@prob-appendix-d-time-horizon]、[@prob-ch34-past-hypothesis-and-cosmological-constant]）。
:::
