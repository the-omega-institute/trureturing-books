# 32.9 Klein64 为何取三维？同维旋度、球面细分与六项模型条件 {#sec-ch32-why-three-dimensions-klein64-field-and-zero-leakage}

> *“现在似乎可以回答为什么是三维的了, 因为我们找到了一个闭合克莱因64空间, 内部全部都是三维的场, 自相似嵌套又无信息泄漏”*

三维怎样进入闭合克莱因 64 空间（`Klein64`）？在[母公理模型 §39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)中，非交换、链连通、触零且读数完备的三元比较结构，按母公理取最小特征秩。该秩为 $5$。下文所引的同构给出实单位四元数，读数诱导的弦距 $2\sqrt{1-\kappa(x,y)}$ 把载体识别为三维流形 $S^3$。这里的三维是这些假设的推论。

在较一般的有理折叠弧元几何动力学（`RFOG`）中，本节选取 $d=3$ 来构造 `Klein64`。题记所说的同维场、自相似嵌套和零信息泄漏，在下文分别落实为带前提的几何构造与计数。尤其要分清三维方向空间 $\mathbb Q^3$、读数球面 $S^2$ 的八分球以及母模型的单位四元数载体 $S^3$。

本节的证据包括两组 Lean 声明、经典文献、五项 `手工推导` / `NUM` 核验与六项 `MODEL` 条件。连续统引力动力学、三代耦合与大统一跑动阈值仍属 `OPEN`，见 [@rem-ch32-why-three-dimensions-epistemic-boundary]。

---

## 32.9.1 同维旋度、结合旋量与中点细分 {#sec-ch32-09-1}

本版所钉提交中，下列八条声明的官方公理列表为空。其中七条的官方记录列出 `[Init, OmegaMath]`，严格端记录的公理列表也为空。引力子偏振计数的官方记录只列 `[Init]`，没有严格端记录。

::: {.theorem #thm-ch32-dim3-klein64-omega-axiom-free-anchors title="零公理正交三射线四分之一余量、自对偶腰环二阶射流与三阶幂零、赫维茨十二晶核与五阶素旋子模方、引力子偏振维数、单纯上边缘幂零及 FRACTRAN 停机稳定定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在本版锁文件解析出的提交下，上述八条声明的公理列表均严格为空（`axioms = []`），给出以下四组精确代数保证：

1. **正交半步三射线四分之一格拉姆余量、自对偶腰点二阶有理保真射流与三阶严格幂零律**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `IntRatio.Equivalent` 下，极点基准 $\mathrm{Quad4.one} = (1,0,0,0)$ 与正交半步射线 $p_{\mathrm{Half}} = (1,1,0,0)$、$q_{\mathrm{Half}} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$；在二阶有理射流环 `Jet2`（$\mathbb{Q}[\varepsilon]/(\varepsilon^3)$）的 `Jet2.Equivalent` 下，自对偶点 `IntRatio.one`（$x_0 = 1$）处的保真射流与一阶步元三次幂分别满足：

   $$
   \operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \;\approx\; \frac{1}{4}, \qquad \operatorname{kappaJetAt}(1) \;\approx\; \Bigl\langle \frac{1}{2},\; -\frac{1}{2},\; \frac{1}{4} \Bigr\rangle, \qquad (\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \;\approx\; 0;
   $$

2. **赫维茨射影十二晶核加倍模方恒四与五阶素旋子模方保真律**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)）：每一枚射影核心代表元 `u : Hurwitz.Core`（含 $4$ 枚坐标轴代表元与 $8$ 枚卦限体对角旋量代表元）及每一枚五阶素旋子生成元 `g : S5.Generator`（对应 $(1,\pm 2,0,0),(1,0,\pm 2,0),(1,0,0,\pm 2)$ 六枚坐标四元组）分别满足：

   $$
   \forall u : \mathrm{Hurwitz.Core},\quad u.\mathrm{doubled.normSq} = 4, \qquad \forall g : \mathrm{S5.Generator},\quad g.\mathrm{coordinates.normSq} = 5,\;\; g.\mathrm{coordinates.kappa} = \frac{1}{5};
   $$

3. **时空维数 $D = 3, 4, 5$ 的无质量引力子横向无迹偏振维数精确计数**（[`graviton_polarizations_three_four_five`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five)）：横向无迹（TT）引力子偏振自由度计数函数 $\operatorname{gravitonPolarizationCount}(D) = \frac{D(D-3)}{2}$ 在 $D = 3, 4, 5$ 处精确给出：

   $$
   \operatorname{gravitonPolarizationCount}(3) \;=\; 0, \qquad \operatorname{gravitonPolarizationCount}(4) \;=\; 2, \qquad \operatorname{gravitonPolarizationCount}(5) \;=\; 5;
   $$

4. **单纯两阶上边缘恒等幂零与标量 `Fractran` 停机后延步幂等稳定**（[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：在满足群律 `laws : G.Laws` 的任意交换加群 `G : AddCommGroup A` 上，任意一上链 $e : C^1(V, A)$ 与任意 `prog : Fractran.Program` 停机状态分别满足：

   $$
   d_2\bigl(G,\, d_1(G, e)\bigr)(x, y, z, w) \;=\; G.\mathrm{zero}, \qquad \mathrm{Fractran.Halts}\;\mathrm{prog}\;(\mathrm{run}\;\mathrm{prog}\;k\;n) \;\Longrightarrow\; \mathrm{run}\;\mathrm{prog}\;(k + \mathrm{extra})\;n \;=\; \mathrm{run}\;\mathrm{prog}\;k\;n.
   $$
:::

::: proof
第 1、2 款在 `IntRatio.Equivalent` 与 `Jet2.Equivalent` 整数交叉相乘等价关系下直接执行有限算术归约，验证三阶格拉姆行列式等于 $\frac{1}{4}$、$t = 1 + \varepsilon$ 处 $(1+t^2)^{-1}$ 的二阶有理逆元与 `Jet2.var` 三次幂全零，并逐枚计算十二枚 `Hurwitz.Core` 与六枚 `S5.Generator` 的四平方整模方。

第 3、4 款直接化简自然数算式 $\frac{D(D-3)}{2}$ 在 $D = 3, 4, 5$ 的取值 $0, 2, 5$，由交换加群加减配对消去 $d_2(d_1 e)$ 的交错项，并对附加步数 `extra` 作归纳结合停机态 `advance` 恒等性证毕。完整证明由 Lean 内核检查。
:::

以下三项几何检验各有前提。限定旋度的目标空间，或限定输运代数，都能得到有条件的维数结论。中点细分则检验一项指定的构造。

1. **同维旋度（`MODEL` + `手工推导`）。** 若规定有向环流的所有二矢量分量须一一对应于同一 $d$ 维欧氏方向空间的一阶矢量分量，就要求 $\Lambda^2(\mathbb Q^d)$ 与 $\Lambda^1(\mathbb Q^d)$ 同维。在 $d\ge2$ 时，标准度量与定向给出的霍奇星将二阶外幂送到 $(d-2)$ 阶外幂。把 $d=1$ 的零维二阶外幂也计入比较，得到下式。

   $$
   \dim\Lambda^2(\mathbb{Q}^d) \;=\; \dim\Lambda^1(\mathbb{Q}^d) \;\Longleftrightarrow\; \frac{d(d - 1)}{2} \;=\; d \;\Longleftrightarrow\; d^2 - 3d \;=\; 0 \;\Longrightarrow\; d \;=\; \mathbf{3} \quad (d \ge 1). \tag{32.9.1}
   $$

   在这个条件下，各维数的差别可直接从外幂看出。

   - **$d=1$。** $\binom{1}{2}=0$，没有二矢量分量。
   - **$d=2$。** $\binom{2}{2}=1$，霍奇对偶给出平面内禀的标量旋度。平面旋转群 $\mathrm{SO}(2)$ 交换。
   - **$d=3$。** $\binom{3}{2}=3$，霍奇星把二矢量送回矢量。外幂维数为 $(1,3,3,1)$，来自各阶独立基元的计数。[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1) 给出另一项性质，即相邻单纯上边缘的复合为零，对顶点集的维数没有要求。若另取 $D=d+1=4$，[`graviton_polarizations_three_four_five`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five) 中的偏振计数为 $2$。
   - **$d\ge4$。** 二矢量比矢量多，无法按所设条件逐分量对应。四维欧氏空间的二形式仍可按霍奇星的本征值分解。

   $$
   \begin{aligned}
   d = 3:\quad &\dim\Lambda^\bullet(\mathbb{Q}^3) = (\mathbf{1, 3, 3, 1}), \qquad \star : \Lambda^2(\mathbb{Q}^3) \xrightarrow{\;\sim\;} \Lambda^1(\mathbb{Q}^3), \qquad \mathfrak{so}(3) \cong \mathfrak{su}(2)\;\;(\text{单李代数}), \\
   d = 4:\quad &\dim\Lambda^\bullet(\mathbb{Q}^4) = (1, 4, \mathbf{6}, 4, 1), \qquad \star^2\big|_{\Lambda^2} = +1 \;\Longrightarrow\; \mathfrak{so}(4) \;\cong\; \mathfrak{su}(2)_L \oplus \mathfrak{su}(2)_R \;\;(6 = 3 + 3).
   \end{aligned}
   $$

   四维中分出的 $3+3$ 是自对偶与反自对偶二形式的分量数。这里检验的 `MODEL` 条件是旋度折回同一空间的矢量。更一般的二形式场方程可在其他维数中表述。参见[§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md)。

2. **保范、非交换且结合的旋量输运（`MODEL` + `文献结果` + `手工推导`）。** 对于重定心 $p\ominus_{\mathcal Q} a=\overline a\cdot p$，模型要求 $1+d$ 维载体上的乘法双线性、有单位、严格结合且非交换，并满足欧氏模方乘性 $\lVert ab\rVert^2=\lVert a\rVert^2\lVert b\rVert^2$。有理载体上的乘法与模方恒等式可扩张到实数。正定且乘性的范数使非零元素的左、右乘法可逆。赫维茨定理把实赋范可除代数的总维数限于 $\{1,2,4,8\}$，Frobenius 的结合情形只剩 $\mathbb R,\mathbb C,\mathbb H$，其中只有 $\mathbb H$ 非交换（`文献结果`）。因此这些假设选出 $d=3$，有理四元数给出一例。对照下式，有理凯莱八元数 $\mathbb O(\mathbb Q)=\mathbb H(\mathbb Q)\oplus\mathbb H(\mathbb Q)\ell$ 的乘法为 $(a,b)(c,d)=(ac-\overline d b,\, da+b\overline c)$，取 $o_1=(i,0)$、$o_2=(j,0)$、$o_4=(0,1)$ 即可手算结合子。

   $$
   \begin{aligned}
   d = 3\;\bigl(\mathbb{H}(\mathbb{Q})\bigr):&\quad ij = k \neq -k = ji, \qquad (ij)k = k^2 = \mathbf{-1} \;=\; i^2 = i(jk), \\
   d = 7\;\bigl(\mathbb{O}(\mathbb{Q})\bigr):&\quad (o_1 o_2)o_4 = (k, 0)(0, 1) = \mathbf{+(0, k)} \;\neq\; \mathbf{-(0, k)} = (0, ji) = (i, 0)(0, j) = o_1(o_2 o_4).
   \end{aligned} \tag{32.9.2}
   $$

   非零结合子 $[o_1,o_2,o_4]=2(0,k)$ 让两种括号次序给出相反的分量。在三维四元数虚部上，正交定向约定下的同维霍奇对偶也可写为 $\star(u\wedge v)=\tfrac12(uv-vu)$，所以第一项与第二项在这个模型中共享同一几何结构。[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) 与 [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five) 核验的是特定代表元的模方。

3. **中点细分与中心核 $\Delta(d,2)$（`MODEL` + `手工推导` / `NUM`）。** 把 $S^{d-1}$ 的正交卦限径向投到 $\sum_i x_i=1$，得到以 $\mathbf e_i$ 为顶点的仿射单形。边的球面中点射线由 $\mathbf m_{ij}=\mathbf e_i+\mathbf e_j$ 代表，对应仿射边中点 $\mathbf m_{ij}/2$。切去 $d$ 个顶角子单形，中心核是 $\tfrac12\Delta(d,2)$，有 $\binom d2$ 个顶点。若额外要求中心核本身是一个同维单形，就须有 $\binom d2=d$。这与第一项是同一个计数，分别数坐标对和顶点对。只要求中点直接分出的满维块都是单形时，非退化情形容许 $d=2,3$。

   - **$d=2$。** 四分之一圆弧在 $(1,1)$ 的方向分成两段，仍全是单形。中心只有一个零维接点，因而不满足同维中心核的附加要求。
   - **$d=3$。** 读数球面 $S^2$ 的八分球分成一个中心三角形与三个顶角三角形，整个剖分保留 $S_3$ 轴置换对称性。三条中心中点射线两两内积为 $1$，归一后各重叠为 $\frac12$，格拉姆行列式为 $\frac12$。顶角三角形的行列式为 $\frac14$，见 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)。
   - **$d=4$。** 四坐标载体的 $S^3$ 正卦限是球面四面体。其仿射像有六个棱中点，围成正八面体核。

   $$
   \begin{aligned}
   d = 3:\quad &\bigl\lvert\mathcal{M}_3\bigr\rvert = \binom{3}{2} = \mathbf{3} = d, \qquad \det\mathbf{G}_3^{\mathrm{core}} = \frac{1}{2}, \qquad \det\mathbf{G}_3^{\mathrm{corner}} = \frac{1}{4} \quad (\mathbf{1 + 3 = 4}\text{ 纯三角单形，保 }S_3), \\
   d = 4:\quad &\bigl\lvert\mathcal{M}_4\bigr\rvert = \binom{4}{2} = \mathbf{6} \neq 4, \qquad \operatorname{dot}_4\bigl((1,1,0,0),(0,0,1,1)\bigr) = \mathbf{0} \;\neq\; \mathbf{1} = \operatorname{dot}_4\bigl((1,1,0,0),(1,0,1,0)\bigr), \\
   &\Delta(4, 2) \cong \text{正八面体}, \qquad \text{选一条内对角线作无新顶点剖分}\;\Longrightarrow\; S_4\;(24) \;\longrightarrow\; D_4\;(8).
   \end{aligned} \tag{32.9.3}
   $$

   六枚中点代表向量分为三对相对的顶点 $\{(1,1,0,0),(0,0,1,1)\}$、$\{(1,0,1,0),(0,1,0,1)\}$ 与 $\{(1,0,0,1),(0,1,1,0)\}$。每对的内积为 $0$、距离平方为 $4$，相邻顶点的内积为 $1$、距离平方为 $2$。在仿射单形中，每个顶角子四面体占父胞体积的 $\frac18$，故八面体核占一半。若只用这六个顶点将核剖成四个四面体，就必选三条内对角线中的一条。所选对角线在 $S_4$ 下的稳定子是八阶 $D_4$。破缺发生在所选的四面体剖分，八面体核本身仍保有 $S_4$。这一局部计算与[§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)的椅砖构造可作对照（`文献结果`）。

   **单位四元数载体上的 24 胞体（手工推导）。** 把 $S^3$ 的十六个符号卦限合在一起，全部棱中点的方向由 $24$ 个向量 $\pm\mathbf e_i\pm\mathbf e_j$（$i<j$，符号独立）给出。其凸包是正 24 胞体。它可由 $|x_i|\le1$ 与 $\sum_i |x_i|\le2$ 描出。在每个符号卦限，这些不等式截出的多面体顶点至多有两个非零坐标，非零坐标的绝对值均为 $1$。零点和单坐标点都可由两坐标点取平均得到。把绝对值拆开，得到八个轴向支撑面与十六个符号向量支撑面，每面取到等号的六个顶点构成正八面体。十六个体对角向的面就是各卦限的 $\Delta(4,2)$，其余八面由围绕各坐标轴的顶角四面体拼合后作径向投影得到。单位外法向是八个轴单位与十六个 $(\pm1,\pm1,\pm1,\pm1)/2$，恰为 $24$ 枚赫维茨单位。左右单位乘法 $x\mapsto ux\overline v$ 正交且置换这些法向，因而置换八面体胞。对径相认后留下十二对胞，对应 `Hurwitz.Core` 的四个轴向与八个体对角向代表元。这里的八面体胞属于 $S^3$ 载体，与读数球面 $S^2$ 上作四分细分的三角胞各有其用。

---

## 32.9.2 第三层计数、六素数寄存器与霍普夫链环 {#sec-ch32-09-2}

来到第三层，先对照球面细面与矩阵槽位，再问素因子和链环分别记录了什么。以下十二条冻结声明给出各自的数学结果。

::: {.theorem #thm-ch32-dim3-klein64-hopf-gram-primes-anchors title="三锚格拉姆正定与双轴有限旋转字、三元比较四元数同构与流群保真、大一统 D = 4 唯一性、霍普夫核与双覆叠捏合勾股、素数自由交换幺半群与四分深度及凯莱对径闭合与单卡不连续定理组" lean="D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff,D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant,D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.grand_unification_unique_dimension_four,D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure,D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous"}
在本版锁文件解析出的提交所钉冻结声明集中，以下五组共十二项定理严格成立：

1. **三锚实格拉姆行列式正定充要判据与三维空间双斜轴有限旋转字生成定理**（[`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)、[`two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word)）：任意实内积空间 $E$ 中三向量 $u, v, w \in E$ 满足 $0 < \det(\operatorname{threeAnchorGram}(u, v, w)) \iff \operatorname{LinearIndependent}_{\mathbb{R}}(!\,[u, v, w])$；在 $\mathrm{Space} = \mathbb{R}^3$ 上，凡满足严格柯西—施瓦茨不等式 $\langle a, b\rangle_{\mathbb{R}}^2 < \lVert a\rVert^2\lVert b\rVert^2$ 的两轴 $a, b$，对任意保定向线性等距 $R \in \mathrm{Orthogonal}$（$\operatorname{determinant}(R) = 1$）均存在有限列表 $l$ 满足 $\operatorname{IsAxisWord}(a, b, l)$ 且 $l.\mathrm{prod} = R$；

2. **三元比较单位四元数同构、有理流群迁移保真与大一统时空维数 $D = 4$ 唯一锁**（[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv)、[`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant)、[`grand_unification_unique_dimension_four`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.grand_unification_unique_dimension_four)）：非交换、链连通、触零、特征秩 $5$ 且读数完备的三元比较结构 $M$ 对任一基点 $o \in M$ 存在保 `tri` 与 `kappa` 的双射 $u : M \simeq \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 使 $u(o) = 1$；对任意整四元数 $a, b$ 与非零整四元数 $u, v$，三元流群平移保持有理重叠，且对 $D \ge 3$，外尔张量正维数、零锥主导模可求和、麦克斯韦共形权重为一与横偏振平面维数 $D - 2 = 2$ 四项合取唯一锁定 $D = 4$：

   $$
   \kappa\bigl(\operatorname{triad}(a,u,v),\, \operatorname{triad}(b,u,v)\bigr) \approx \kappa(a, b), \quad \Bigl(0 < \dim_{\mathbb{R}}\mathrm{Weyl}(D) \land \operatorname{Summable}\bigl(\operatorname{leadingModeWeight}(D)\bigr) \land \bigl(\forall\Omega > 0,\, \operatorname{maxwellConformalWeight}(D,\Omega)=1\bigr) \land D - 2 = 2\Bigr) \iff D = 4;
   $$

3. **四元数霍普夫球面内积核、圆周双覆叠 $360^\circ$ 翻叶提升与去相干捏合勾股守恒**（[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)）：单位圆平方双覆叠下整圈闭路自 $+1$ 的唯一连续提升必达 $-1$，且任意 $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 与任意二阶算符 `rho : QubitMatrix` 恒满足：

   $$
   \operatorname{rayKernel}(x, y) = \frac{1}{2}\bigl(1 + \langle\operatorname{hopf}(x), \operatorname{hopf}(y)\rangle_{\mathbb{R}}\bigr), \qquad \langle\rho, \rho\rangle_{\mathrm{HS}} = \langle\operatorname{pinching}(\rho), \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \operatorname{pinching}(\rho), \rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}};
   $$

4. **正自然数在素数集上的自由交换幺半群同构与算术视界四分深度整数界**（[`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes)、[`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound)）：正自然数乘法幺半群 $\mathbb{N}_+$ 同构于 `Nat.Primes` 上的自由交换幺半群且满足 $\operatorname{factorization}(mn, p) = \operatorname{factorization}(m, p) + \operatorname{factorization}(n, p)$；对自然数 $c, d, p, q, N$（$0 < d,\; 0 < p$），$\operatorname{quarterDepth}(c, d, p, q) \le N$ 蕴涵精确整数不等式 $c \cdot q < (d \cdot p) \cdot 4^{N+1}$；

5. **射影圆无穷远槽无除零对径闭合与有理圆壳单卡实解码器处处不连续定理**（[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)、[`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous)）：对任意非零整数 $p \neq 0$，射影对径槽 $(p, 0)$ 无除零归约为 $\kappa(p, 0) \approx 0$、$\operatorname{spread}(p, 0) \approx 1$、$\operatorname{cayleyX}(p, 0) \approx -1$ 与 $\operatorname{cayleyY}(p, 0) \approx 0$；而在任意有理圆壳 $N \in \mathbb{Q}_{>0}$ 上，尽管对读数集 `shellReadings N` 存在实右逆解码器，**任何**单卡实右逆解码器 $f : \mathbb{R} \to \mathbb{R}$ 在每一处有理壳点 $(a, b) \in \mathbb{Q}^2$（$a^2 + b^2 = N$）的读数 `measured N a b` 上均不满足壳内相对连续（`¬ ContinuousWithinAt f (shellReadings N) (measured N a b)`）。
:::

::: proof
第 1、2 款由实内积格拉姆正定零核等价性、球面带交替共轭有限覆盖、特征秩五格拉姆四元数嵌入、整四元数共轭模方消去以及 `weylDim_pos_iff`（$D \ge 4$）、`leadingModeWeight_summable_iff`（$D \le 5$）、`maxwellConformalWeight_eq_one_iff`（$D = 4$）与 $D - 2 = 2$ 的四重交集证得；第 3 款展开霍普夫映射 $\operatorname{hopf}(x) = x\mathbf{i}x^*$、半角提升 $\operatorname{Circle.exp}(\pi t)$ 及对角—非对角希尔伯特—施密特迹正交性证得。

第 4、5 款由唯一素因子分解诱导自由交换幺半群同构、四分深度燃料归纳导出 $4^{N+1}$ 上界、$q = 0$ 代入齐次多项式直接归约，并用趋向同一读数、却趋向不同解码值的有理镜像点序列，证得壳内相对不连续。完整证明由 Lean 内核检查。
:::

下面三项把深度、素因子和拓扑条件分别写到计算中。

1. **固定深度的胞数与矩阵槽数（`MODEL` + `手工推导`）。** 按模型的计数规则，一个 $(d-1)$ 维球面卦限的细面每层增至原来的 $2^{d-1}$ 倍，$L$ 层后有 $N_{\mathrm{cell}}(d,L)=2^{(d-1)L}$ 个细面。另一侧以全部 $2^d$ 个卦限为行列指标，完整矩阵共有 $N_{\mathrm{op}}(d)=2^{2d}$ 个槽位。槽位计数适用于全矩阵，密度算符还受对称性、正性和归一化等条件约束。[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) 给出二阶算符的捏合勾股恒等式。

   [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube) 给出选定二阶射流中步元的三次幂零。[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) 给出已到停机态后的延步稳定性。两式都没有把几何细分与射流或某个程序的步数等同。下表采用[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)的单帧截止选定 $L_{\max}=3$。

   $$
   \begin{aligned}
   N_{\mathrm{cell}}(d,3) = N_{\mathrm{op}}(d) &\;\Longleftrightarrow\; \bigl(2^{d-1}\bigr)^3 = \bigl(2^d\bigr)^2 \;\Longleftrightarrow\; 2^{3d - 3} = 2^{2d} \;\Longleftrightarrow\; 3d - 3 = 2d \;\Longleftrightarrow\; d = \mathbf{3}, \\
   \bigl(N_{\mathrm{cell}}(d,3),\, N_{\mathrm{op}}(d)\bigr)_{d=1,2,3,4,7} &\;=\; \bigl((1,4),\; (8,16),\; \mathbf{(64,64)},\; (512,256),\; (262{,}144,\, 16{,}384)\bigr).
   \end{aligned} \tag{32.9.4}
   $$

   保留 $L$ 可见计数相等要求 $(d-1)L=2d$。$d=1$ 无解，$d\ge2$ 时 $L=2+2/(d-1)$，故正整数解为 $(d,L)=(2,4),(3,3)$。若用[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)的孔径对齐规定 $2^{-L}=2^{-d}$，就先设了 $L=d$。从 $d=3$ 用孔径对齐选出 $L=3$，再把该深度代入式（32.9.4）去论证 $d=3$，两步互为前提。

   当 $d=L=3$，一个八分球的 $64$ 个细面与 $8\times8$ 的 $64$ 个矩阵槽等势。按 [§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md) 的逐层读法，细面地址标记三个二能级因子上的泡利串，矩阵槽标记矩阵单位。两者给出同一复矩阵代数的两组基。[@thm-klein64-slot-symmetry] 给出保持槽乘法的编号所受的奇偶限制。$d=2$ 的 $8<16$ 和 $d=4$ 的 $512>256$ 比较的是本项固定深度下的两个计数。这里 $\varepsilon_{\mathrm{self}}=2^{-3}=\tfrac18$ 来自孔径对齐，$M_6$ 另记六素数乘积。

2. **两平方和的素数禁阻与第三层读数（`文献结果` + `手工推导` / `NUM`）。** [`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes) 给出正自然数乘法的素因子分解结构。对任意互素整数 $x,y$，$p\equiv3\pmod4$ 的素数不能整除 $x^2+y^2$，因为否则 $-1$ 将为模 $p$ 的平方。这与二维边和细分做到第几层无关。在选定的三维八分球及三层本原边和规则下，模方 $6,14,22$ 补出了二维遗漏的 $3,7,11$。

   $$
   \begin{aligned}
   d = 2,\ L = 3:\quad &\mathcal{N}_3^{(2\mathrm{D})} = \{1,2,5,10,13\} \;\Longrightarrow\; \mathcal{P}_3^{(2\mathrm{D})} = \{2,5,13\}, \\
   d = 3,\ L = 3:\quad &(1,1,2)\mapsto 6,\; (1,2,3)\mapsto 14,\; (2,3,3)\mapsto 22 \;\Longrightarrow\; \mathcal{P}_3^{(3\mathrm{D})} = \{2,3,5,7,11,13\},\quad M_6 = 30{,}030.
   \end{aligned} \tag{32.9.5}
   $$

   只要求在 $[2,13]$ 内覆盖这六个素数时，含同样三坐标子面的 $d\ge4$ 构造也可覆盖它们。若再要求每个生成模方都满足 $N\equiv1,2\pmod4$，则在剖分八面体核时沿内对角线取边和会得到 $(1,1,1,1)$，其模方为 $4$。这违反的是附加的模四条件。该方向归一后为 $\tfrac12(1,1,1,1)$，正是 $S^3$ 上的赫维茨单位之一。

3. **射影商的欧拉示性数与霍普夫链环（`MODEL` + `文献结果`）。** 本项选用对径商 $\mathbb{RP}^d=S^d/\{\pm1\}$。[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure) 求的是非零 $p$ 时 $(p,0)$ 槽的四个有理读数。[`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous) 给出正有理圆壳上的解码器存在性，以及每一有理壳点读数处的相对不连续性。商空间的选择属于本项的模型假设。射影空间每一阶有一个胞，故欧拉示性数按奇偶交替。偶数维时，非零欧拉示性数阻碍处处非零切向量场。

   [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) 的两座实心环体取在 $S^3$ 上，可用其核圆 $\{(z,0):|z|=1\}$ 和 $\{(0,z):|z|=1\}$ 看出霍普夫链环。在第一条核圆的补空间中，第二坐标的相位 $z_2/|z_2|$ 沿第二条核圆走一圈，故链环数为 $\pm1$，符号依定向而定。余维二给出横截圆。对 $d\ge4$，横截球面的基本群平凡，且经典霍普夫链环放入更高维欧氏空间后可借额外维数解开。这里的链环在 $S^3$ 上，欧拉示性数取的是载体的射影商，读数球面仍是 $S^2$。[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf) 与 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) 分别验证射线核恒等式与圆周双覆盖路径提升，链环数用的是经典拓扑结果。

   $$
   \begin{aligned}
   \chi(\mathbb{RP}^d) = \frac{1 + (-1)^d}{2} = 0 &\;\Longleftrightarrow\; d \equiv 1 \pmod 2, \\
   d \ge 2 \;\land\; \pi_1\bigl(S^{d-2}\bigr) \cong \mathbb{Z} &\;\Longleftrightarrow\; d = 3, \qquad \forall d \ge 4,\;\; \pi_1\bigl(S^{d-2}\bigr) = 0.
   \end{aligned} \tag{32.9.6}
   $$

下表逐项列出条件与有限计算的结果。总评记录各列通过的部分及其限制。

| 模型条件与计数 | $d=1$ | $d=2$ | $d=3$ | $d=4$ | $d=7$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. 同维旋度** | $0\ne1$ | $1<2$，标量旋度 | $3=3$，霍奇对偶 | $6>4$，分成 $3+3$ | $21>7$ |
| **2. $1+d$ 维保范结合输运** | $\mathbb Q(i)$ 交换 | 总维数 $3$ 不可取 | $\mathbb H(\mathbb Q)$ 保范、非交换且结合 | 总维数 $5$ 不可取 | 八元数不结合 |
| **3. 同维中点中心核** | 无中点 | 两段仍为单形，中心核仅一点 | 三角核，保 $S_3$ | 八面体核，择对角线才破 $S_4$ | $21$ 顶点的超单形 |
| **4. $L=3$ 细面数与矩阵槽数** | $1<4$ | $8<16$ | $64=64$ | $512>256$ | $262{,}144>16{,}384$ |
| **5. $L=3$ 素数与附加模四条件** | 范数 $1$，无素因子 | $\{2,5,13\}$，缺 $3,7,11$ | $\{2,3,5,7,11,13\}$，模方均为 $1,2\bmod4$ | 三坐标子面含六素数，所述对角细分出现 $4\equiv0\bmod4$ | 同样包含这些子面及所述模四反例 |
| **6. 射影欧拉示性数与载体链环** | $\chi=0$，无余维二核圆 | $\chi=1$，无霍普夫链环 | $\chi=0$，$S^3$ 上链环数为 $\pm1$ | $\chi=1$，横截球面为 $S^2$ | $\chi=0$，横截球面为 $S^5$ |
| **合取结果** | 欧拉条件成立，其余全条件均未通过 | 中点细分保持单形，附加的同维中心核条件失败 | 给定这些模型条件与 $L=3$，各项相容 | 保留八面体与六素数读数，同维旋度等条件失败 | 保留六素数覆盖与 $\chi=0$，结合输运等条件失败 |

---

## 32.9.3 模型条件、有限核验与二次—三次过渡 {#sec-ch32-09-3}

将上述条件合用，就得到本节对 `Klein64` 构造的相容性检验。

::: {.definition #def-ch32-klein64-three-dimensional-uniqueness-sieve title="Klein64 构造的六项相容性条件（MODEL）"}
在 `RFOG` 的比较中，取正整数 $d\ge1$，逐项核对以下条件。

1. **同维旋度。** 规定 $\binom d2=d$，使二矢量能通过霍奇对偶折回一阶矢量。
2. **旋量输运。** 要求 $1+d$ 维载体具有带单位的、保范、非交换且结合的可除乘法。
3. **中点中心核。** 要求 $S^{d-1}$ 的正卦限中点剖分留下一个与母胞同维的单形中心核，并保持 $S_d$ 轴置换对称性。
4. **槽数相等。** 取单帧深度 $L_{\max}=3$，要求一个卦限的细面数 $2^{3d-3}$ 等于以全部卦限为指标的矩阵槽数 $2^{2d}$。
5. **六素数及模四。** 给定第三层本原边和顶点规则，素因子须覆盖 $\{2,3,5,7,11,13\}$，每个生成模方还须满足 $N\equiv1,2\pmod4$。
6. **商空间与链环。** 要求 $\chi(\mathbb{RP}^d)=0$，并要求载体中指定的核圆以余维二形成非平凡霍普夫链环。

在这些条件下，第 1 项已把 $d$ 限为 $3$，其余各项由上文的三维构造核对。第 3 项的同维核计数重用了第 1 项的方程，第 4 项固定了深度，第 6 项中的欧拉条件单独只约束奇偶。这里的单点解说的是上述条件的合取。若模型另取一个时间维，$D=d+1=4$。[`grand_unification_unique_dimension_four`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.grand_unification_unique_dimension_four) 在自然数 $D\ge3$ 的范围内验证四项合取，其中霍奇二形式次数条件 $D-2=2$ 已定出 $D=4$。引力子偏振态的计数由单独的声明给出。
:::

下面用整数与有理算术复核五项模型读数（`手工推导` / `NUM`）。

::: {.example #ex-ch32-why-three-dimensions-finite-audit title="五项有限算术核验"}
我们对候选维数窗口 $d \in \{1, \dots, 8\}$ 及低维整格点执行零浮点、零近似的有限算术核验（`手工推导` / `NUM`）：

1. **见证一（外微分旋度同维筛选）**：逐一代入 $d \in \{1, 2, 3, 4, 5, 6, 7, 8\}$ 计算二项式系数序列 $\bigl(\binom{d}{2}\bigr)_{d=1}^8 = (0, 1, \mathbf{3}, 6, 10, 15, 21, 28)$ 并与 $(1, 2, \mathbf{3}, 4, 5, 6, 7, 8)$ 逐位比对，满足 $\frac{d(d-1)}{2} = d$ 的子集严格为单点集：

   $$
   \Bigl\{\, d \in \{1,\dots,8\} \;\Big|\; \frac{d(d - 1)}{2} = d \,\Bigr\} \;=\; \mathbf{\{3\}};
   $$

2. **见证二（固定 $L=3$ 的细面与矩阵槽计数）**：在 $d \in \{1, \dots, 8\}$ 上逐项计算有序对 $\bigl(N_{\mathrm{cell}}(d,3), N_{\mathrm{op}}(d)\bigr) = \bigl(2^{3d-3}, 2^{2d}\bigr)$，在 $d = 2, 3, 4, 7$ 处分别给出 `(8, 16)`、**`(64, 64)`**、`(512, 256)` 与 `(262144, 16384)`，满足计数等式 $2^{3d-3} = 2^{2d}$ 的唯一维数为：

   $$
   \bigl\{\, d \in \{1,\dots,8\} \;\big|\; 2^{3d - 3} = 2^{2d} \,\bigr\} \;=\; \mathbf{\{3\}} \qquad \bigl(N_{\mathrm{cell}}(3) = 64 = N_{\mathrm{op}}(3)\bigr);
   $$

3. **见证三（三角形中心核与八面体中心核）**：枚举三维正卦限中点集 $\mathcal{M}_3 = \{(1,1,0), (1,0,1), (0,1,1)\}$ 与四维正卦限中点集 $\mathcal{M}_4 = \{(1,1,0,0), (1,0,1,0), (1,0,0,1), (0,1,1,0), (0,1,0,1), (0,0,1,1)\}$，基数与点积谱显式分离为：

   $$
   \lvert\mathcal{M}_3\rvert = \mathbf{3},\quad \lvert\mathcal{M}_4\rvert = \mathbf{6} \neq 4,\quad \operatorname{dot}_4\bigl((1,1,0,0),(0,0,1,1)\bigr) = \mathbf{0} \neq \mathbf{1} = \operatorname{dot}_4\bigl((1,1,0,0),(1,0,1,0)\bigr);
   $$

4. **见证四（$L = 3$ 在 `[2, 3, 5, 7, 11, 13]` 上的激活素数对比）**：对二维象限弧执行三层未约分边和细分得 $9$ 枚互素顶点 $\{(1,0),(3,1),(2,1),(3,2),(1,1),(2,3),(1,2),(1,3),(0,1)\}$，模方集 $\{1, 2, 5, 10, 13\}$ 筛出 $\mathcal{P}_3^{(2\mathrm{D})} = \{2, 5, 13\}$（缺失 **`3, 7, 11`**）；对三维八分球执行三层边和细分得 $45$ 枚本原顶点，模方集 $\{1, 2, 5, 6, 10, 13, 14, 18, 21, 22\}$ 筛出 **$\mathcal{P}_3^{(3\mathrm{D})} = \{2, 3, 5, 7, 11, 13\}$**（`6 / 6` 全满）；

5. **见证五（四元数结合自锁对比八元数结合子泄漏）**：在整四元数基元上，$i j = k \neq -k = j i$，且 $(i j) k = k \cdot k = \mathbf{-1}$ 与 $i (j k) = i \cdot i = \mathbf{-1}$ 严格相等；而在凯莱—迪克森八元数对 $(a,b)(c,d) = (ac - \overline{d}b,\, da + b\overline{c})$ 上，对 $o_1 = (i, 0),\, o_2 = (j, 0),\, o_4 = (0, 1)$ 逐步求积得：

   $$
   (o_1 o_2) o_4 = (k, 0)(0, 1) = \mathbf{+(0, k)} \;\neq\; \mathbf{-(0, k)} = (i, 0)(0, j) = o_1 (o_2 o_4), \qquad [o_1, o_2, o_4] = \mathbf{2(0, k)} \neq (0, 0).
   $$

| 跨维有限见证审计项 | $d = 2$ 或 $d = 4 / 7$ 对照计算输出 | $d = 3$（`Klein64`）精确计算输出 | 核验结果 |
| :--- | :---: | :---: | :--- |
| **1. 旋度同维筛 $\{d \le 8 : \binom{d}{2}=d\}$** | $d=2 \mapsto 1\neq 2$；$d=4 \mapsto 6\neq 4$ | $d = 3 \mapsto \mathbf{3 = 3}$ | 唯一解 **$\{3\}$** |
| **2. 固定深度计数 $\{d \le 8 : 2^{3d-3}=2^{2d}\}$** | $d=2:(8,16)$；$d=4:(512,256)$；$d=7:(262144,16384)$ | $d = 3 : \mathbf{(64, 64)}$ | 唯一解 **$\{3\}$** |
| **3. 中点中心核顶点数与点积谱** | $\lvert\mathcal{M}_4\rvert = \mathbf{6 \neq 4}$，点积 $\{0, 1\}$ | $\lvert\mathcal{M}_3\rvert = \mathbf{3}$，点积全为 $\{1\}$ | $d=4$ 中心核为八面体 |
| **4. $L=3$ 激活素数（`[2..13]`）** | $\mathcal{P}_3^{(2\mathrm{D})} = \{2, 5, 13\}$（漏 `3,7,11`） | **$\mathcal{P}_3^{(3\mathrm{D})} = \{2, 3, 5, 7, 11, 13\}$** | 所列六素数均出现 |
| **5. 赫维茨基元结合律检验** | 八元数 $(o_1 o_2)o_4 = +(0,k) \neq -(0,k) = o_1(o_2 o_4)$ | 四元数 $ij = -ji = k$，**$(ij)k = -1 = i(jk)$** | $d=7$ 的八元数例子不结合 |
:::

::: {.remark #rem-ch32-why-three-dimensions-epistemic-boundary title="空间维数的文献与本节证据（文献结果 / OPEN）"}
本节各类主张的依据如下。

1. **内核验证。** [@thm-ch32-dim3-klein64-omega-axiom-free-anchors] 中的八条声明在官方端均为零公理，其中七条使用 `OmegaMath`，引力子偏振计数只使用 `Init`。[@thm-ch32-dim3-klein64-hopf-gram-primes-anchors] 给出包括秩五同构、霍普夫射线读数与单卡解码在内的十二条一般结果。

2. **第二层——空间维数科学史与纯数学经典文献（`文献结果`，超出上述冻结声明的部分未在本书形式化）**：从平方反比引力律与牛顿—玻尔中心力闭合稳定轨道及惠更斯波阵面无尾迹传播论证 $d = 3$ 特殊性的动力学传统始于 I. Kant（*Gedanken von der wahren Schätzung der lebendigen Kräfte* §§9–11, 1747）与 P. Ehrenfest（*Proc. Amsterdam Acad.* **20**, 200–209, 1917；*Ann. Phys.* **366**, 440–446, 1920）；实赋范可除代数维数 $\{1, 2, 4, 8\}$ 定理源于 A. Hurwitz（*Nachr. Ges. Wiss. Göttingen*, 309–316, 1898；结合代数情形见 F. G. Frobenius, 1878）；二平方和素因子模 $4$ 判据与三平方和模 $8$ 定理源于 P. de Fermat（1640）、L. Euler（1749/1754）与 A.-M. Legendre（*Essai sur la théorie des nombres*, 1797/1798）；$S^3 \to S^2$ 纤维化链环不变量及一维链环在 $\mathbb{R}^d$（$d \ge 4$）中的平凡解扣定理见 H. Hopf（*Math. Ann.* **104**, 637–665, 1931）与 H. Seifert & W. Threlfall（*Lehrbuch der Topologie*, Teubner, 1934）；三维强非周期单砖 `Chair44` 同手性锁定对比四维对称锁标超椅粗粒化破缺见 I. Tsiokos（*arXiv:2609.19214v1*, 2026）、F. Flicker（*arXiv:2609.23783*, 2026）、C. Goodman-Strauss（*arXiv:2609.24779*, 2026）与 D. Kamenetsky（*arXiv:2610.00916*, 2026）；

3. **手工推导与有限算术（`NUM`）。** 同维方程、固定深度的计数、24 胞的支撑面以及 [@ex-ch32-why-three-dimensions-finite-audit] 的五项核验都给出具体的计算依据。

4. **模型与开放问题（`MODEL` / `OPEN`）。** [@def-ch32-klein64-three-dimensional-uniqueness-sieve] 给出本节构造的相容条件。从离散 `Klein64` 原胞网格严格导出连续统 $3+1$ 维非线性爱因斯坦场方程与物质耦合（[@prob-ch34-gravity-dynamics-and-coupling]）、零拟合导出标准模型三代费米子质量与连续耦合常数（[@prob-ch34-sm-generations-and-couplings]），以及精确合拢极小圆弧大统一（AF-GUT）重整化群跑动阈值与质子稳定性界（[@prob-ch39-af-gut-threshold-and-proton-stability]）仍是开放问题。
:::

取定 $d=3$ 后，沿正对角射线 $x_1=x_2=x_3=x>0$，二次度规条件 $3x^2=1$ 与三次三元体积条件 $3x^3=1$ 分开了。二维单位圆上的 $2x^2=1$ 恰好让维数与阶数同为 $2$。下一节用这一区分讨论有理三立方，以及纯三次域与循环三次行列式的模型。

$$
\begin{aligned}
\text{§32.9（取 }d=L=3\text{）}\quad &4^3=8^2=64,\qquad \mathcal P_3=\{2,3,5,7,11,13\}, \\
\text{§32.10（三维二次—三次职责拆解）}\quad &2x^2 = 1\;(d = p = 2) \;\xrightarrow{d = 3,\, x_i = x > 0}\; 3x^2 = 1\;(p = 2) \;\oplus\; 3x^3 = 1\;(p = 3).
\end{aligned}
$$

参见 **[§32.10 从 2x² = 1 到 3x² = 1 与 3x³ = 1：维数—阶数退化拆解、有理三立方素数补缺、ℚ[x]/(3x³ − 1) 夸克禁闭与无负号涌现洛伦兹光锥](ch32-s10-cubic-ternary-norm-3x3-confinement-and-lorentz-cone.md#sec-ch32-cubic-ternary-norm-3x3-confinement-and-lorentz-cone)**。

::: {.viz src="klein64-why-three-dimensions-sieve-sandbox" height="620"}
完整实验室（`OMEGA//DIM3-SIEVE`）：在三栏暗色实验室中跨越候选维数 $d \in \{1, 2, 3, 4, 7\}$ 并排运行五张维数筛实验卡（`codimensional-bivector-field-closure`、`midpoint-simplex-vs-d4-octahedron-shattering`、`klein64-operator-geometry-zero-leakage`、`fermat-prime-blind-holes-vs-six-primes`、`hopf-link-and-associator-master-sieve`）；双透镜切换在「`数学筛：计数、格拉姆与 Lean（LEAN ✓ / NUM）`」与「`物理读法：旋度场、相干与拓扑锁（MODEL）`」间原地对照；青色绘制留在空间内的坐标轴、`56` 个非对角胞与无缺口点亮的六素数 `{2, 3, 5, 7, 11, 13}`，品红绘制溢出的转动面、`d = 2` 空格、`d = 4` 幽灵胞与两平方和盲洞 `{3, 7, 11}`，紫色绘制转轴、对偶、角上单形与 `8` 个对角胞，琥珀色专用于当前维数、激活卡与进度手柄 `#stageHandle`，红色严格限于依据栏与抽屉中的三枚未决 `OPEN` 边界（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-ch34-sm-generations-and-couplings]、[@prob-ch39-af-gut-threshold-and-proton-stability]）。
:::
