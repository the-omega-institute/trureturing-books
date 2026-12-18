# 第十八章 狄拉克旋量与规范场：为什么粒子要在球外绕行，为什么力是面积的曲率？ {#狄拉克旋量与规范场为什么粒子要在球外绕行为什么力是面积的曲率}

> *“那面积与线、波与粒子,本质上就是一种场呀”*

在[上一章](ch17-lorentz-geometry.md)中，我们看到光锥零线如何把时空二次型锁定为 $t^2 - \norm{w}^2$ 的标量倍（[@prop-null-cone-rigidity]），而双曲旋转器又如何在二维时空平面上保住间隔平方 $t^2 - x^2$（自然单位制 $c = 1$）。现在，让我们把目光投向在这座相对论舞台上穿行的物质与相互作用，追问两个困扰了物理系学生整整一个世纪的核心问题：

1. **为什么有质量的自由狄拉克费米子不能像无质量手性外尔（Weyl）粒子那样将左、右手性分量彻底解耦，而必须由质量项 $m$ 在左右手性分量之间建立非对角线性耦合，使有质量的能量本征态成为左右手性的相干叠加（并在初始纯手性态或正负能叠加波包下展现出可计算的振荡与颤动）？**
2. **为什么规范相互作用（电磁力与杨—米尔斯规范力）在几何上既不是牛顿式的超距拉拽，也不是单根无锚开放线段上的孤立相位，而是沿着闭合小方格绕行一圈后（或跨越锚定参考端点之间）无法被规范变换抹去的相位不变量？**

章首题记点出了连接这两个问题的几何线索：当我们将“一维幂等判别线（粒子）”与“二维双矢量相位旋转（波与面积）”放到同一个时空网络上考察时，手性旋量耦合与规范联络曲率便显现为同一场论骨架的两个侧面。遵循全书的三层认识论契约，本章将先给出经 Lean 内核验证的二阶反交换对（[@lemma-qubit-clifford-pair]）与协变交换子恒等式（[@prop-covariant-commutator]），并在常系数模型中用三次矩形读数反演联络参数（[@thm-constant-su2-three-rectangle-inverse]）。随后严格证明任意命名图选定生成树上的 $U(1)$ 相位输运定理（[@thm-tree-phase-transport]）及有限图锚定回路相位分类定理（[@cor-anchored-phase-classification]），同时在文献注记中精确界定四维狄拉克方程颤动频率与非阿贝尔连续规范场的适用边界。

::: {.figure src="ch18-overview"}
**图 18。** 本章地图：第 I 栏，二分量手性模型 $H = pZ + mX$ 的两个分量——蓝色的上分量 $Z = +1$ 与橙色斜纹的下分量 $Z = -1$——各自只带对角项 $\pm p$，质量 $m$ 是两者之间唯一的连线；第 II 栏，$3 \times 3$ 格点上青色的生成树是三行横边加最左一列，其余 $4 = m + 1 - n$ 条竖边是弦，品红的那一条弦与树一起围出品红的基本回路；第 III 栏，例题的单个方格在紫色的规范 $g = (1, i, -1, -i)$ 下，四条边中点的相位指针读作 $(i, i, i, -1)$，中心品红的回路相位仍是 $i$（[@cor-anchored-phase-classification]）。
:::

## 18.1 手性分解与反交换的手算起点 {#sec-chiral-factorization}

让我们从保罗·狄拉克（Paul Dirac）在 1928 年面对的那道代数难题算起。在相对论力学中，一颗静止质量为 $m$、动量为 $p$ 的自由粒子满足二次色散关系 $E^2 = p^2 + m^2$。然而，量子演化方程对时间是一阶导数——要想写出不含根号 $\sqrt{p^2 + m^2}$ 的一阶线性哈密顿量 $H = p\alpha + m\beta$，我们需要让一次式 $p\alpha + m\beta$ 的平方精确还原出二次平方和 $p^2 + m^2$：

$$
(p\alpha + m\beta)^2 = p^2 \alpha^2 + pm(\alpha\beta + \beta\alpha) + m^2 \beta^2 \stackrel{!}{=} (p^2 + m^2)I.
$$

如果 $\alpha$ 与 $\beta$ 只是普通的实数或复数，交叉项 $2pm\alpha\beta$ 永远消不掉（除非 $p=0$ 或 $m=0$）。怎样才能在保留 $\alpha^2 = I$ 与 $\beta^2 = I$ 的同时，让交叉项 $\alpha\beta + \beta\alpha$ 恒等于零？唯一出路是放弃乘法交换律，令 $\alpha$ 与 $\beta$ 成为一对**反交换**（anticommuting）的对合算子：$\alpha\beta = -\beta\alpha$！

在有限维复矩阵代数中，实现这一反交换对合关系的最小忠实载体，正是我们在[第一章](ch01-measurement.md)已经结识的单量子比特 $2\times 2$ 复矩阵代数 $\operatorname{QubitMatrix} = M_2(\mathbb{C})$ 中的泡利对 $\operatorname{qubitX}$ 与 $\operatorname{qubitZ}$。此处务必分清三个不同层次的维数：承载旋量态的复希尔伯特空间 $\mathbb{C}^2$ 具有**复维数 $2$**（对应 $4$ 个实振幅坐标）；生成空间旋转的李代数 $\mathfrak{su}(2) \simeq \mathbb{R}^3$（由无迹反厄米泡利生成元张成）具有**实维数 $3$**；而全部 $2\times 2$ 复矩阵构成的矩阵代数 $\operatorname{QubitMatrix} = M_2(\mathbb{C})$ 则具有**复维数 $4$** 与**实维数 $8$**（作为实代数同构于三维欧氏空间的 $8$ 维克利福德代数 $\mathrm{Cl}_{3,0}(\mathbb{R})$）。

::: {.lemma #lemma-qubit-clifford-pair title="二阶反交换对" lean="D5/S3/Quantum/FiniteDimensional.qubit_weyl_star"}
在作用于二维复希尔伯特空间 $\mathbb{C}^2$ 的二阶复矩阵代数 $\operatorname{QubitMatrix} = M_2(\mathbb{C})$（复维数为 $4$）中，固定矩阵

$$
\operatorname{qubitX} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad \operatorname{qubitZ} = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}.
$$

记 $\operatorname{star}(A) = A^*$ 为共轭转置，$1 = I_2$ 为二阶单位矩阵，则以下五项性质同时成立：

$$
\begin{aligned}
\operatorname{qubitZ} \cdot \operatorname{qubitX} &= -(\operatorname{qubitX} \cdot \operatorname{qubitZ}), \qquad
\operatorname{star}(\operatorname{qubitX}) = \operatorname{qubitX}, \qquad
\operatorname{star}(\operatorname{qubitZ}) = \operatorname{qubitZ}, \\
\operatorname{qubitX}^2 &= 1, \qquad
\operatorname{qubitZ}^2 = 1.
\end{aligned}
$$
:::

::: proof
在 $\operatorname{Fin} 2 \times \operatorname{Fin} 2$ 的四个矩阵元位置上直接展开乘法与共轭转置：$\operatorname{qubitZ}\cdot\operatorname{qubitX} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$，而 $\operatorname{qubitX}\cdot\operatorname{qubitZ} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = -\operatorname{qubitZ}\cdot\operatorname{qubitX}$；固定矩阵 $\operatorname{qubitX}$ 与 $\operatorname{qubitZ}$ 均为实对称矩阵且各行构成标准正交组，故自伴性与平方归一性逐项成立。完整证明由 Lean 内核检查。
:::

请留意 [@lemma-qubit-clifford-pair] 在本章中的精确角色：它是狄拉克线性化（将平方和 $p^2 + m^2$ 因式分解为一阶矩阵算子平方）在最简二维空间上的**有限维代数起点**，而不是四维时空连续狄拉克偏微分方程的形式化。利用这对二阶反交换矩阵，我们可以立即手算出一个透明的二维手性耦合模型。

::: {.example #ex-chiral-two-by-two title="二维手性哈密顿量 H = 3Z + 4X 的手算本征谱"}
在自然单位制（$\hbar = c = 1$）下，考虑一维空间中的二分量手性哈密顿量 $H = pZ + mX$（其中 $Z = \operatorname{qubitZ}$，$X = \operatorname{qubitX}$），取动量 $p = 3$、质量耦合参数 $m = 4$：

$$
H = 3Z + 4X = \begin{pmatrix} 3 & 4 \\ 4 & -3 \end{pmatrix}.
$$

无需解特征多项式，直接利用 [@lemma-qubit-clifford-pair] 的五条性质展开 $H^2$：

$$
H^2 = 3^2 Z^2 + 3\cdot 4(ZX + XZ) + 4^2 X^2 = 9I + 12(0) + 16I = 25I.
$$

由此当场读出本征能量平方为 $E^2 = 25$，即正负能级 $E = \pm 5$（恰为勾股三元组 $3^2 + 4^2 = 5^2$）！

观察 $H = \begin{pmatrix} 3 & 4 \\ 4 & -3 \end{pmatrix}$ 的矩阵结构：当质量 $m = 0$ 时，$H = 3Z = \operatorname{diag}(3, -3)$ 是对角矩阵，上分量（$Z = +1$ 手性本征模）与下分量（$Z = -1$ 手性本征模）各自独立传播、互不耦合；一旦引入非零质量 $m = 4$，副对角线上的算子 $mX$ 便在两个手性分量之间建立起非对角线性耦合（耦合角频率尺度为 $m/\hbar$）。需要严格区分**算子耦合**与**特定量子态的时间演化**：对于 $H = 3Z + 4X$ 的能量本征态（例如对应 $E = +5$ 的归一化本征矢 $\frac{1}{\sqrt{5}}(2, 1)^\top$ 与对应 $E = -5$ 的本征矢 $\frac{1}{\sqrt{5}}(1, -2)^\top$），左、右手性分量已被锁定为固定比例的平稳叠加，时间演化仅乘以全局相位 $e^{\mp 5it}$，其手性分量概率（分别为 $4/5$ 与 $1/5$）保持恒定不变；只有当系统初态制备在单一手性基矢（如 $(1, 0)^\top$，即正负能本征态的相干叠加）时，两个手性分量的布居数才会随时间发生周期振荡。在此教学模型中，我们只作精确的 $2\times 2$ 厄米矩阵演算，既不把 $m$ 无条件解释为随机测量反射率，也不把这一二维代数模型等同于完整的四维狄拉克旋量动力学。
:::

::: {.figure src="ch18-chiral-levels"}
**质量把 $\pm 3$ 两个手性能级推开成 $\pm 5$。** 左列 $m = 0$：$E = +3$ 的横条全蓝（上分量 $Z = +1$），$E = -3$ 的全是橙色斜纹（下分量 $Z = -1$）；右列 $m = 4$：两条横条被推到 $E = \pm 5$，$+5$ 的横条 $4/5$ 蓝、$1/5$ 橙色斜纹，$-5$ 的横条反过来。每个能量本征态都成了两个手性分量按固定比例的叠加。
:::

能级图里 $+5$ 横条的 $4/5$ 与 $1/5$ 不随时间改变；从纯上分量 $(1, 0)^\top$ 出发时，上分量的布居却随时间来回摆动。

::: {.figure src="ch18-chiral-precession"}
**从纯上分量出发，上分量的布居来回摆动；从能量本征态出发，它停着不动。** 左栏是布洛赫球的 $x$–$z$ 截面：紫色的转轴指向 $(4, 0, 3)/5$，即 $H = 3Z + 4X$ 的方向，轴端紫色的点是 $E = +5$ 的本征态；琥珀色的箭头是纯上分量 $(1, 0)^\top$，它绕紫轴转出的圈在截面里侧着成了一条琥珀色虚线，这条虚线落在 $z$ 轴上的青色影子从 $P = 1$ 到 $P = 9/25$。右栏：青色曲线是从 $(1, 0)^\top$ 出发时上分量的布居，在 $1$ 与 $9/25$ 之间往返；紫色的水平线是从本征态 $\tfrac{1}{\sqrt{5}}(2, 1)^\top$ 出发的情形，停在 $4/5$（[@ex-chiral-two-by-two]）。曲线是按 $2\times 2$ 矩阵逐点算出的数值。
:::

::: {.remark #rem-dirac-zitterbewegung-literature title="四维狄拉克方程与颤动频率辨析（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 在 $1 + 3$ 维闵可夫斯基时空中，由于三个空间动量分量 $(p_x, p_y, p_z)$ 与质量项 $m$ 需要四个两两反交换的算子，克利福德代数关系升级为四维狄拉克矩阵满足的

$$
\gamma^\mu \gamma^\nu + \gamma^\nu \gamma^\mu = 2\eta^{\mu\nu} I_4 \qquad (\mu, \nu \in \{0, 1, 2, 3\}),
$$

在手性（Weyl）表象下，质量项 $m$ 恰在二维左手 Weyl 旋量 $\psi_L$ 与二维右手 Weyl 旋量 $\psi_R$ 之间充当越野耦合桥梁。

在物理文献中，围绕狄拉克粒子的微观振荡存在三个必须严格区分、绝不可混为一谈的量：

1. **手性耦合角频率 $\omega_{\mathrm{couple}} = mc^2/\hbar$**：哈密顿量中质量项 $mc^2\beta$ 连接左右手性分量的矩阵元尺度；
2. **自由狄拉克颤动（Zitterbewegung）角频率 $\omega_{\mathrm{Z}} = 2mc^2/\hbar$**：同时包含正能分量（$+mc^2$）与负能分量（$-mc^2$）的自由狄拉克波包，因正负能级跨越能隙 $2mc^2$ 发生拍频干涉而在静止尺度上展现出的位置算子振荡角频率；
3. **费曼棋盘路径积分模型中的步进折返参数**：费曼在 $1+1$ 维晶格路径积分中用每步附加虚数折返幅 $i\varepsilon m c^2/\hbar$ 构造的离散教学模型，其复数权重并非经典马尔可夫随机反射概率。

参见 R. P. Feynman & A. R. Hibbs, *Quantum Mechanics and Path Integrals* (McGraw–Hill, 1965)；以及 D. Hestenes, *Space-Time Algebra* (Gordon and Breach, 1966)。
:::

## 18.2 小方格平行移动与交换子 {#sec-curvature-plaquette}

从手性旋量往前再走一步：当一个携带内部相位的量子态从空间中的一点移动到相邻一点时，我们怎样比较两个不同位置上的相位箭头？

这正是规范场论（gauge theory）的几何起点。在没有绝对外部坐标架的世界里，相邻两点之间的比较必须借助连接这两点的**平行移动算子**（parallel transporter）$U$。假设在某个结合环 $B$ 中，算子 $U$ 将现场量 $f$ 协变地推演（半共轭，[`SemiconjBy`](lean:D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula)）为推移后的量 $\mathit{translated}$：即先乘 $f$ 再走一步 $U$（$Uf$），等于先走一步 $U$ 再在目标端读取推移量 $\mathit{translated}$（$\mathit{translated}\cdot U$）。那么，“先作用 $f$ 再移动 $U$”与“先移动 $U$ 再在原处作用 $f$”之间的非对易差值 $Uf - fU$ 等于什么？

Lean 的 `CovariantCommutator` 模块证明了：这个交换子不需要任何微积分近似，在任意结合环上都精确分解为“推移前后之差 $(\mathit{translated} - f)$”左乘平行移动算子 $U$！

::: {.proposition #prop-covariant-commutator title="协变交换子的因式分解" lean="D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula"}
设 $B$ 为任意带单位元的环（`Ring B`，不要求交换性、拓扑或范数），$U, f, \mathit{translated} \in B$。若满足半共轭条件 $\operatorname{SemiconjBy}\;U\;f\;\mathit{translated}$（即 $U \cdot f = \mathit{translated} \cdot U$），则

$$
U \cdot f - f \cdot U = (\mathit{translated} - f) \cdot U.
$$
:::

::: proof
由半共轭假设 `hcov : SemiconjBy U f translated` 知 $U \cdot f = \mathit{translated} \cdot U$。在环 $B$ 中应用乘法对减法的右分配律（`sub_mul`）：

$$
(\mathit{translated} - f) \cdot U = \mathit{translated} \cdot U - f \cdot U = U \cdot f - f \cdot U.
$$

完整证明由 Lean 内核检查。
:::

[@prop-covariant-commutator] 的代数结构极其精炼：它不预设 $B$ 是微分子代数，也不把 $\mathit{translated}$ 自动解释为连续可微流形上的时空微分平移算子；它纯粹揭示了“交换子 $Uf - fU$ 就是沿 $U$ 输运产生的协变差分 $(\mathit{translated} - f)U$”这一普遍环论机制。当我们将两条不同方向的输运步进组合起来、沿着一个小方格（plaquette）的四条边绕行一圈时，局部相位的比较差就凝聚成了闭合回路的规范曲率。

::: {.remark #rem-gauge-holonomy-literature title="协变导数交换子、非阿贝尔和乐与阿哈罗诺夫—玻姆效应（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 在连续统微分几何与杨—米尔斯（Yang–Mills）规范场论中，若采用数学联络约定将协变导数写为 $D_\mu = \partial_\mu + A_\mu$，则两个方向协变导数的交换子直接给出规范场强（曲率二形式分量）：

$$
F_{\mu\nu} = [D_\mu, D_\nu] = \partial_\mu A_\nu - \partial_\nu A_\mu + [A_\mu, A_\nu].
$$

若采用电磁学与量子力学中的物理势约定 $D_\mu = \partial_\mu - \frac{iq}{\hbar} A^{\mathrm{phys}}_\mu$，则交换子为 $[D_\mu, D_\nu] = -\frac{iq}{\hbar} F^{\mathrm{phys}}_{\mu\nu}$（此时阿贝尔情形 $[A_\mu, A_\nu] = 0$，闭合环路积分为磁通量，对应阿哈罗诺夫—玻姆效应中的干涉相移 $\Delta\varphi = q\Phi_B/\hbar$）。在连续场的晶格离散化文献中，若光滑规范势沿由无穷小位移 $\Delta x^\mu$ 与 $\Delta x^\nu$（固定指标 $\mu, \nu$ 不求和）张成的正向（逆时针）小方格边界依次积分，其小方格闭合和乐在 $\Delta x \to 0$ 的渐近极限下展开为
$$
U_\square = \exp\left(\frac{iq}{\hbar} F^{\mathrm{phys}}_{\mu\nu}\Delta x^\mu \Delta x^\nu\right) + O\bigl(\norm{\Delta x}^3\bigr) \qquad (\text{连续小方格近似}).
$$

对于非阿贝尔规范群（如 $SU(N)$），沿闭合回路绕行一周的平行移动和乐（holonomy）在基点规范变换下按群共轭 $U_\square \mapsto g_0 U_\square g_0^{-1}$ 变换，因此只有其**共轭类**或威尔逊圈迹（Wilson loop trace，$\Tr U_\square$）才是规范不变量。必须明确：上述无穷小方格展开式属于连续统微积分近似，而本章随后两节经 Lean 验证的定理（[@thm-tree-phase-transport] 与 [@cor-anchored-phase-classification]）严格建立在命名图上的精确离散阿贝尔单位圆群 $\operatorname{Circle} = U(1)$ 相位之上，既不依赖任何连续极限近似，也不能直接提升为非阿贝尔连续规范场定理。参见 Y. Aharonov & D. Bohm, *Phys. Rev.* **115**, 485 (1959), DOI: [10.1103/PhysRev.115.485](https://doi.org/10.1103/PhysRev.115.485)；以及 K. G. Wilson, *Phys. Rev. D* **10**, 2445 (1974), DOI: [10.1103/PhysRevD.10.2445](https://doi.org/10.1103/PhysRevD.10.2445)。
:::

::: {.remark #rem-actual-small-loop-cubic-remainder title="实际小回路的三阶余项（手工应用，未在本书形式化）"}
**手工应用，未在本书形式化。** 上一注记的小方格近似可以在一个明确的局部矩阵模型中给出统一误差界。这里逐边求解同一联络的平行移动方程，再计算闭合乘积；不把四条边的输运当作可自由指定的晶格数据。下面的推导由作者与评审负责，没有对应这一完整推论的 Lean 内核证明或公理闭包核验；一般的输运存在性、泰勒估计与指数尾项估计本身不等于已经形式化了它们在这里的组合应用。

设 $n\geq1$，$\Omega\subset\mathbb{R}^4$ 为开集，$A=\sum_{k=0}^3 A_k\,dx^k$ 为光滑矩阵一形式，且每个 $A_k(y)\in M_n(\mathbb{C})$ 都反厄米，即 $A_k(y)^*=-A_k(y)$。固定 $x\in\Omega$ 与不同的坐标方向 $\mu,\nu$，采用 $D_k=\partial_k+A_k$，记

$$
F=F_{\mu\nu}(x)
=\bigl(\partial_\mu A_\nu-\partial_\nu A_\mu+[A_\mu,A_\nu]\bigr)(x).
$$

所有矩阵都使用标准厄米内积在 $\mathbb{C}^n$ 上诱导的算子范数 $\|\cdot\|_{\mathrm{op}}$；$\exp Z=\sum_{m=0}^{\infty}Z^m/m!$ 是普通矩阵幂级数指数。下文中的常数只由这个固定的局部模型选定，先于边长 $s,t$ 的选择。结论是：存在 $C\geq0$、$\delta>0$，对一切 $s,t\geq0$、$s+t<\delta$，正向矩形

$$
x\longrightarrow x+s e_\mu
\longrightarrow x+s e_\mu+t e_\nu
\longrightarrow x+t e_\nu\longrightarrow x
$$

位于 $\Omega$ 内，各边有唯一的实际平行移动解，第一条边以 $I$ 为初值，以后各边继承上一边的终值；其最终值 $H$ 满足

$$
\|H-\exp(-stF)\|_{\mathrm{op}}\leq C(s+t)^3.
$$

**共同邻域与实际边解。** 选 $R>0$ 使闭球 $\overline B(x,2R)\subset\Omega$，再固定 $0<\delta\leq\min(R,1)$。当 $y\in\overline B(x,R)$、$|h|\leq\delta$、$0\leq u\leq1$ 时，所有带符号的坐标边 $y+uh e_k$ 都留在大闭球内。由光滑性与紧性，先取共同常数 $M_0,M_1,M_2\geq0$，使大闭球上所有 $k$ 满足

$$
\|A_k\|_{\mathrm{op}}\leq M_0,\qquad
\|DA_k\|\leq M_1,\qquad
\|D^2A_k\|\leq M_2.
$$

后两个范数用欧氏输入范数与矩阵算子输出范数诱导。对边 $\gamma(u)=y+uh e_k$，令 $K_h(u)=-hA_k(y+uh e_k)$，递归定义

$$
\begin{aligned}
T_0(u)&=I,\\
T_m(u)&=\int_0^u K_h(v)T_{m-1}(v)\,dv\quad(m\geq1),\\
W_k(y,h;u)&=\sum_{m=0}^{\infty}T_m(u),\qquad
U_k(y,h)=W_k(y,h;1).
\end{aligned}
$$

迭代积分给出 $\|T_m(u)\|_{\mathrm{op}}\leq(M_0|h|u)^m/m!$，故级数一致收敛。把级数代入积分方程并逐项积分，得到 $W_k(u)=I+\int_0^u K_h(v)W_k(v)\,dv$；连续的被积函数保证 $W_k$ 为 $C^1$ 且 $W_k'=K_hW_k$。因此，对任意继承的初值矩阵 $P$，$V(u)=W_k(y,h;u)P$ 确实满足

$$
V'(u)=-A(\gamma(u))[\gamma'(u)]V(u),\qquad V(0)=P.
$$

若两个解初值相同，其差 $Z$ 的积分方程迭代 $m$ 次给出 $\|Z(u)\|_{\mathrm{op}}\leq\sup_{[0,1]}\|Z\|_{\mathrm{op}}(M_0|h|u)^m/m!$；令 $m\to\infty$ 即得唯一性。这是通常的 Dyson 构造及线性 ODE 唯一性论证，实际输运的存在性已经在构造中给出，并非额外假设。特别地，$h=0$ 时 $W_k=U_k=I$。

**对正负边长统一的二阶展开。** 暂记 $f(u)=A_k(y+uh e_k)$、$c=A_k(y)$、$d=\partial_kA_k(y)$。一阶积分项的泰勒积分余项给出

$$
\left\|-h\int_0^1 f(u)\,du+hc+\frac{h^2}{2}d\right\|_{\mathrm{op}}
\leq\frac{M_2}{6}|h|^3.
$$

二阶 Dyson 项是 $h^2\int_0^1\int_0^u f(u)f(v)\,dv\,du$。利用保持乘法次序的恒等式

$$
f(u)f(v)-c^2=(f(u)-c)f(v)+c(f(v)-c)
$$

以及 $\|f(u)-c\|_{\mathrm{op}}\leq M_1|h|u$，其与 $h^2c^2/2$ 的差不超过

$$
M_0M_1|h|^3\int_0^1\int_0^u(u+v)\,dv\,du
=\frac{M_0M_1}{2}|h|^3.
$$

阶数至少为三的尾项满足

$$
\left\|\sum_{m\geq3}T_m(1)\right\|_{\mathrm{op}}
\leq\sum_{m\geq3}\frac{(M_0|h|)^m}{m!}
\leq\frac{e^{M_0\delta}M_0^3}{6}|h|^3.
$$

三式相加，取 $K=M_2/6+M_0M_1/2+e^{M_0\delta}M_0^3/6$，得到对上述所有 $y,k$ 及正、负、零 $h$ 共同成立的估计

$$
\left\|U_k(y,h)-I+hc-\frac{h^2}{2}(c^2-d)\right\|_{\mathrm{op}}
\leq K|h|^3.
$$

**四条实际边的展开与次序。** 记 $a=A_\mu(x)$、$b=A_\nu(x)$、$a_\ell=(\partial_\ell A_\mu)(x)$、$b_\ell=(\partial_\ell A_\nu)(x)$。沿上面的正向路径，分别取

$$
\begin{aligned}
U_1&=U_\mu(x,s),&
U_2&=U_\nu(x+s e_\mu,t),\\
U_3&=U_\mu(x+s e_\mu+t e_\nu,-s),&
U_4&=U_\nu(x+t e_\nu,-t).
\end{aligned}
$$

设 $\rho=s+t<\delta$。这些基点都在小闭球内。为将各边的展开搬到同一基点 $x$，对所需位移 $z$（$\|z\|\leq\rho$）使用

$$
\begin{aligned}
\|A_k(x+z)-A_k(x)-DA_k(x)z\|_{\mathrm{op}}
&\leq\tfrac12M_2\rho^2,\\
\|A_k(x+z)^2-A_k(x)^2\|_{\mathrm{op}}
&\leq2M_0M_1\rho,\\
\|\partial_kA_k(x+z)-\partial_kA_k(x)\|_{\mathrm{op}}
&\leq M_2\rho.
\end{aligned}
$$

第一式的误差再乘 $|h|$，后两式的误差再乘 $h^2/2$，都至多为固定常数乘 $\rho^3$。因而可统一取 $K'=K+M_0M_1+M_2$，逐边得到

$$
\begin{aligned}
U_1&=I-sa+\tfrac12s^2(a^2-a_\mu)+R_1,\\
U_2&=I-tb-stb_\mu+\tfrac12t^2(b^2-b_\nu)+R_2,\\
U_3&=I+sa+\tfrac12s^2(a^2+a_\mu)+sta_\nu+R_3,\\
U_4&=I+tb+\tfrac12t^2(b^2+b_\nu)+R_4,\\
\|R_j\|_{\mathrm{op}}&\leq K'\rho^3\quad(j=1,2,3,4).
\end{aligned}
$$

这里第三条边从右上角向左走，第四条边向下走；其正号由带符号的 $h$ 自动产生。以 $W_j(u)$ 记第 $j$ 条边相应的单位初值解，各边继承初值的解依次为 $W_1$、$W_2U_1$、$W_3U_2U_1$、$W_4U_3U_2U_1$，所以终值的乘法次序确实为 $H=U_4U_3U_2U_1$。

**乘积余项有界，而不只写阶符号。** 写 $U_j=P_j+R_j$，其中 $P_j=I+L_j+Q_j$ 是上式的一次、二次多项式部分。可先选共同常数 $B\geq1$ 界定所有 $\|U_j\|_{\mathrm{op}}$ 与 $\|P_j\|_{\mathrm{op}}$：前者由 Dyson 级数不超过 $e^{M_0\delta}$，后者由固定系数及 $\rho\leq1$ 有界。用空乘积为 $I$ 的约定，望远镜分解为

$$
H-P_4P_3P_2P_1
=\sum_{j=1}^4 U_4\cdots U_{j+1}R_jP_{j-1}\cdots P_1,
$$

故其范数至多 $4B^3K'\rho^3$。多项式乘积的一次项消去，二次项可直接核算为

$$
\begin{aligned}
\sum_j Q_j&=s^2a^2+t^2b^2+st(a_\nu-b_\mu),\\
\sum_{i>j}L_iL_j&=-s^2a^2-t^2b^2+st(ba-ab),\\
\sum_j Q_j+\sum_{i>j}L_iL_j&=-stF.
\end{aligned}
$$

其余部分是对非负整数 $p,q$ 的有限和 $\sum_{3\leq p+q\leq8}s^pt^q C_{pq}$，系数矩阵仅由固定的 $a,b,a_\ell,b_\ell$ 决定。先取 $C_{\mathrm{pol}}=\sum\|C_{pq}\|_{\mathrm{op}}$；由于 $s^pt^q\leq\rho^{p+q}\leq\rho^3$，这部分的范数至多 $C_{\mathrm{pol}}\rho^3$。于是

$$
\|H-I+stF\|_{\mathrm{op}}\leq C_0\rho^3,
\qquad C_0=4B^3K'+C_{\mathrm{pol}}.
$$

最后，普通矩阵指数的尾项给出

$$
\begin{aligned}
\|\exp(-stF)-I+stF\|_{\mathrm{op}}
&\leq\tfrac12e^{st\|F\|_{\mathrm{op}}}(st\|F\|_{\mathrm{op}})^2\\
&\leq\tfrac12e^{\delta^2\|F\|_{\mathrm{op}}}\|F\|_{\mathrm{op}}^2\rho^4.
\end{aligned}
$$

取 $C=C_0+e^{\delta^2\|F\|_{\mathrm{op}}}\|F\|_{\mathrm{op}}^2/2$，由三角不等式与 $\rho\leq1$ 将四阶项吸收到三阶界中，即得所述结论。$R,\delta,M_0,M_1,M_2,K,K',B,C_{\mathrm{pol}},C$ 均不随 $s,t$ 改选。零边长没有被排除：零边解为 $I$。对一条边，时间反向的解 $W_k(y,h;1-u)$ 与 $W_k(y+h e_k,-h;u)U_k(y,h)$ 满足同一个反向边 ODE，且在 $u=0$ 都取值 $U_k(y,h)$。由唯一性，在 $u=1$ 得

$$
U_k(y+h e_k,-h)U_k(y,h)=I.
$$

故 $s=0$ 或 $t=0$ 时正反向边恰好消去，整个回路给出 $H=I$，估计仍成立。

**文献与适用边界。** R. L. Karp、F. Mansouri 与 J. S. Rno，`hep-th/9903221v1`，定理 8（DOI: [10.48550/arXiv.hep-th/9903221](https://doi.org/10.48550/arXiv.hep-th/9903221)）给出的是有序曲率曲面积分关系，并非这里逐字陈述的统一三阶界。其式 (48) 在 $(A_1,A_0)=(-A_\mu,-A_\nu)$ 的代入下给出 $-F$；式 (49)–(50) 的指标与路径次序须连同原文约定阅读，这里的符号则由上述 ODE 和四边顺序直接固定。[arXiv:2004.04700v2](https://arxiv.org/abs/2004.04700v2) 的式 (1.1)（DOI: [10.1088/1361-6382/abb874](https://doi.org/10.1088/1361-6382/abb874)）只给出正方形小回路的 $o(\varepsilon^2)$ 渐近式，也不是本注记的双边长统一三阶估计。这里的定量界是上面完整写出的手工应用，不冒用这些文献或一般估计的形式化证据。在物理势约定下，$-stF=(iq/\hbar)stF^{\mathrm{phys}}_{\mu\nu}(x)$，与上一注记的相位和定向一致。适用对象始终是固定邻域内同一光滑反厄米矩阵联络的实际平行移动；常数是局部的，不提供全局一致界、物理实证或任意晶格模型的连续极限。
:::

**用有限矩形读回联络参数。** 小回路近似说明曲率怎样进入输运。当两个坐标方向上的 $\mathfrak{su}(2)$ 联络系数恒定时，三个有限回路可以反过来确定部分联络参数。按上面的输运方程，设这两个系数为 $-\alpha u$ 和 $-\beta v$，其中 $\alpha,\beta\ge0$，$u,v$ 是单位纯四元数。记两条正向边长为 $s,t>0$，令累积角 $a=s\alpha$、$b=t\beta$。直接用这些累积角施加下文的角度界。两条正向边的输运分别为 $A=\cos a+u\sin a$ 和 $B=\cos b+v\sin b$。按上面输运方程的顺序，正向回路为 $B^{-1}A^{-1}BA$。用 $1$ 减去回路的归一化迹，等价于 $1$ 减去回路四元数的实部。记完整矩形与两次单独减半边长所得的这个差值为 $R,P,Q$，第一条边减半时读 $P$。

::: {.theorem #thm-constant-su2-three-rectangle-inverse title="从三个矩形读数恢复参数" lean="D5/S3/Quantum/Gauge/ConstantSU2Plaquette.inverse_readings D5/S3/Quantum/Gauge/ConstantSU2Plaquette.positive_image"}
若 $0<a,b<\pi$、$\kappa=1-(u\cdot v)^2>0$，则三个读数均为正，且

$$
x=\frac{R}{2P}-1=\cos a,\qquad y=\frac{R}{2Q}-1=\cos b,\qquad
\kappa=\frac{R}{D(x,y)},\qquad D(x,y)=2(1-x^2)(1-y^2).
$$

正读数三元组可以在这一分支上实现，当且仅当 $x,y\in(-1,1)$、$R\le D(x,y)$。转角 $\arccos x,\arccos y$ 可取得该三元组。
:::

::: {.proof #pf-constant-su2-three-rectangle-inverse}
对单位四元数 $U$，有 $1-\operatorname{Re}U=\|U-1\|^2/2$。将群交换子减一后乘以单位四元数，范数保持不变，并得到差 $BA-AB$。对单位纯轴，$uv-vu=2u\times v$，且 $\|u\times v\|^2=1-(u\cdot v)^2$。因此 $R=2\kappa\sin^2a\sin^2b$，$P$、$Q$ 的公式把对应角换成半角。半角公式先给出两个余弦，再由 $R$ 求出 $\kappa=R/D(x,y)$。若正三元组满足所述不等式，取 $a=\arccos x$、$b=\arccos y$ 并选点积为 $\sqrt{1-\kappa}$ 的单位轴，代回正向公式就得到三个读数。

完整证明由 Lean 内核检查。
:::

在上述角度分支上，已知边长即可恢复两个系数的大小 $\alpha=a/s$、$\beta=b/t$。读数还确定两根轴的点积平方。

::: {.theorem #thm-constant-su2-rectangle-omission title="短角分支的零读数与缺项读数" lean="D5/S3/Quantum/Gauge/ConstantSU2Plaquette.blind_iff D5/S3/Quantum/Gauge/ConstantSU2Plaquette.short_image D5/S3/Quantum/Gauge/ConstantSU2Plaquette.omission_fibers"}
当 $0\le a,b\le\pi/2$ 时，三个读数全为零，当且仅当 $a=0$、$b=0$ 或两根轴共线。短角像集恰由零三元组与满足上一条像集条件且 $x,y\ge0$ 的正三元组组成。再取满足 $0<x,y<1$、$R<D(x,y)$ 的正短角读数。固定任意两项，余下的一项都可以在一个小的开区间内变化。三种改动都可实现，且每次非零改动都会改变恢复出的 $(x,y,\kappa)$。
:::

::: {.proof #pf-constant-su2-rectangle-omission}
正弦在 $[0,\pi/2]$ 中只在零点消失，所以 $R$ 的乘积公式要求某个角为零或 $\kappa=0$。这些情形下 $P$ 和 $Q$ 也为零。足够小的改动仍满足像集的严格不等式，把反演结果代回正向公式又会得到改动后的三项读数。

完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-constant-su2-rectangle-stability title="三个读数的反演稳定性" lean="D5/S3/Quantum/Gauge/ConstantSU2Plaquette.inverse_stable"}
设两组正短角读数的完整矩形读数为 $R,R'$，且 $\max(R,R')\ge\rho>0$。记对应读数之差的绝对值的最大值为 $\varepsilon$。两个余弦的差均至多为 $10\varepsilon/\rho$，两个 $\kappa$ 的差至多为 $(1/\rho+40/\rho^2)\varepsilon$。
:::

::: {.proof #pf-constant-su2-rectangle-stability}
交换两组的次序，使 $R\ge\rho$。将 $2P(1+x)=R$ 与 $2P'(1+x')=R'$ 相减，得到 $2P(x-x')=(R-R')-2(1+x')(P-P')$。因为 $P\ge\rho/4$，第一个余弦的界成立。对 $Q$ 应用同一公式得到第二个界。$D$ 的两个偏导数的绝对值和在 $[0,1]^2$ 上至多为 $4$，故 $|D-D'|\le40\varepsilon/\rho$。最后用 $D(\kappa-\kappa')=R-R'-\kappa'(D-D')$，结合 $D\ge R\ge\rho$ 与 $0<\kappa'\le1$，就得到 $\kappa$ 的误差界。

完整证明由 Lean 内核检查。
:::

下一节改看图上的 $U(1)$ 边输运，那里每条边的相位是模型的直接输入。

## 18.3 选定生成树上的相位输运 {#sec-tree-gauge-transport}

现在，让我们在无需任何连续统微积分近似的前提下，把图上的阿贝尔 $U(1)$ 规范场彻底算穿。

设有一张由顶点类型 $V$ 与命名有向边类型 $E$ 构成的图（注意：在本节中，$V$ 与 $E$ 可以是任意类型，**不需要任何有限性假设**），每条边 $e \in E$ 有起点 $s(e) \in V$ 与终点 $t(e) \in V$。每条有向边上附着一个单位圆相位 $u(e) \in \operatorname{Circle} = \{z \in \mathbb{C} \mid |z| = 1\}$；当顶点处发生局部规范变换 $g : V \to \operatorname{Circle}$ 时，边相位按标准配对规则变换为

$$
\operatorname{gauge}(s, t, g, u)(e) = g\bigl(t(e)\bigr) \cdot u(e) \cdot g\bigl(s(e)\bigr)^{-1}.
$$

::: {.viz src="lattice-gauge-loop" preset="twist" height="500"}
**拧一个顶点，相邻两条边的相位转遍所有值。** 单个方格上只拧顶点 1 一整圈（琥珀色的规范指针）：$e_0$ 与 $e_1$ 上的指针一个顺转、一个逆转，各自经过 $1, i, -1, -i$，淡白的弧是它们已经扫过的角度；方格中心品红的回路相位始终停在 $i$，表盘上没有弧。
:::

为什么两端互异、均未锚定的单条开放边，其相位 $u(e)$ 本身不是物理可观测量？因为只要自由调整端点 $s(e)$ 与 $t(e)$ 的局部相位基准 $g$，就能把这条边上的相位拧成任意值！要在整张图上建立一套统一的相位参照系，最自然的几何操作是在图上选定一棵**命名生成树**（`NamedSpanningTree`）$T \subseteq E$ 与一个参考根顶点 $r \in V$：

- 树边集合 $T$ 中的每条边都不是自环（$\forall e \in T,\; s(e) \neq t(e)$）；
- 树边到无向边集合的映射 $e \mapsto \{s(e), t(e)\}$ 是单射（$T$ 内无平行重边）；
- 由 $T$ 诱导的简单支撑图 $\operatorname{treeSupport}(s, t, T)$ 是一棵连通无圈树（`IsTree`），而 $T$ 之外的弦边 $e \notin T$ 则完全允许包含平行重边与自环！

在选定生成树 $T$ 与根 $r$ 后，从根 $r$ 到任意顶点 $a \in V$ 在 $\operatorname{treeSupport}(s, t, T)$ 中存在唯一一条简单树路径 $\operatorname{rootPath}(ht, r, a)$。沿着这条唯一树路径把每一步的边相位（顺向乘 $u(e)$、逆向乘 $u(e)^{-1}$）累乘起来，就得到了顶点 $a$ 相对于根 $r$ 的**树输运相位** `rootPhase` $\operatorname{rootPhase}(ht, r, u, a) \in \operatorname{Circle}$。下面的定理一次性确立了树输运相位的六大核心性质。

::: {.figure src="ch18-root-path"}
**树输运相位沿唯一一条树路径连乘。** 青色的是生成树 $T$，灰色虚线是树外的弦，其中有一条自环、一条与树边平行的重边。从根 $r$ 到 $a$ 的粗青色路径经过 $e_1$、$e_2$、$e_3$：顺着边的箭头走乘 $u(e)$，逆着箭头走（$e_2$）乘 $u(e)^{-1}$，得到 $\operatorname{rootPhase}(a) = u(e_1)\,u(e_2)^{-1}\,u(e_3)$。
:::

::: {.theorem #thm-tree-phase-transport title="选定树上的相位输运" lean="D5/S3/Observer/AgencyHolonomy/NamedTreePhaseTransport.selected_tree_transport"}
设 $V, E$ 为任意类型，$s, t : E \to V$ 为起点与终点映射，$T \subseteq E$ 为选定边集，$ht : \operatorname{NamedSpanningTree}\;s\;t\;T$ 为命名生成树证明，$r \in V$ 为选定根顶点。则对单位圆群 $\operatorname{Circle}$ 上的边相位场，以下六项性质同时成立：

1. **根点归一性**：对所有 $u : E \to \operatorname{Circle}$，$\operatorname{rootPhase}\;ht\;r\;u\;r = 1$；
2. **树边重建恒等式**：对所有树边 $e \in T$ 与所有 $u : E \to \operatorname{Circle}$，

$$
\operatorname{rootPhase}\;ht\;r\;u\;\bigl(t(e)\bigr) = u(e) \cdot \operatorname{rootPhase}\;ht\;r\;u\;\bigl(s(e)\bigr);
$$

3. **端点规范协变性**：对所有顶点规范 $g : V \to \operatorname{Circle}$、所有边场 $u : E \to \operatorname{Circle}$ 与所有顶点 $a \in V$，

$$
\operatorname{rootPhase}\;ht\;r\;(\operatorname{gauge}\;s\;t\;g\;u)\;a = g(a) \cdot \operatorname{rootPhase}\;ht\;r\;u\;a \cdot g(r)^{-1};
$$

4. **连续性**：对所有顶点 $a \in V$，映射 $u \mapsto \operatorname{rootPhase}\;ht\;r\;u\;a$ 在乘积拓扑下连续；
5. **逐点乘法性**：对所有 $u, w : E \to \operatorname{Circle}$ 与所有 $a \in V$，

$$
\operatorname{rootPhase}\;ht\;r\;(u \cdot w)\;a = \operatorname{rootPhase}\;ht\;r\;u\;a \cdot \operatorname{rootPhase}\;ht\;r\;w\;a;
$$

6. **单位场保一性**：对所有顶点 $a \in V$，$\operatorname{rootPhase}\;ht\;r\;1\;a = 1$。
:::

::: proof
在树支撑图 $\operatorname{treeSupport}(s, t, T)$ 中，从 $r$ 到 $r$ 的唯一简单路径为空路径 `.nil`，故输运乘积为 $1$（性质 1）。对任意树边 $e \in T$，唯一树路径从 $r$ 到 $t(e)$ 与经由 $e$ 拼接的路径具有相同的无回溯简约形式，单步相位抵消给出 $\operatorname{rootPhase}(t(e)) = u(e)\operatorname{rootPhase}(s(e))$（性质 2）。在任意行走路径上对步进作归纳，中间顶点的规范因子 $g(v)^{-1} g(v) = 1$ 逐站望远镜相消，只剩首尾端点因子 $g(a)$ 与 $g(r)^{-1}$（性质 3）。由于每条固定树路径仅涉及有限步乘积与求逆，且 $\operatorname{Circle}$ 为阿贝尔拓扑群，乘积拓扑下的连续性、乘法同态性与常值 $1$ 保持性（性质 4–6）沿路径归纳直接成立。完整证明由 Lean 内核检查。
:::

把 18.2 的交换子与这里的树输运放在一张小地图上手算一遍，就能看清下一节要追问的东西：树枝上的相位可以改名改掉，绕回来的那一圈改不掉。

::: {.film src="force-is-curvature"}
**绕一圈差多少（2 分 30 秒）。** 开场拿着琥珀色的箭头绕街区一圈，箭头只在标着 $+30^\circ$ 与 $+60^\circ$ 的两条街上转动，紫色的“宇宙大表盘”被划掉，这一段与之后的汇率比方都标作比方。两座房子之间的对调 $U = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ 作用在场 $f = \operatorname{diag}(2, 5)$ 上：先读再走与先走再读相差琥珀色的 $\begin{pmatrix} 0 & 3 \\ -3 & 0 \end{pmatrix}$，正是 $(f' - f)U$，$f' = \operatorname{diag}(5, 2)$（[@prop-covariant-commutator]）。五座小镇、六条路的地图上，每条路的表盘是一个单位复数；蓝色的改名指针拧动小镇 2 时，连着它的三条路一起重新报价。选首都 $r$ 与青色的四条树路后，根相位依次是 $1, i, i, -i, i$；三条规则（首都为 $1$、树路添上自己的转角、改名只动首尾两端）出现在绿框里（[@thm-tree-phase-transport] 第 1–3 条），中间小镇逐站抵消的式子随后出现在琥珀色框里。按根相位的倒数改名后，青色树路全部读作 $1$，树外两条品红虚线上剩下 $i$ 与 $-1$：品红方格顺着 $e_5$ 的方向（品红环形箭头）读作 $i$，外圈读作 $-1$。再任意改名，每只表盘都在转，品红读数用当前表盘现算的两个回路连乘仍是 $i$ 与 $-1$——这一步由第 3 条直接推出。片中数字都是屏幕上的计算；绕最小回路的转角叫曲率、大回路的叫和乐，是物理上的叫法，把它对上场强以及不可交换的连续规范场，都是文献结果，本书没有形式化。
:::

## 18.4 闭合回路相位与锚定规范等价 {#sec-gauge-loop-coordinates}

仔细端详 [@thm-tree-phase-transport] 的第 3 条性质：当顶点规范变换发生时，从根 $r$ 到顶点 $a$ 的树路径相位变化为 $g(a)\cdot\operatorname{rootPhase}(u, a)\cdot g(r)^{-1}$。这意味着什么？

- 如果我们取一条**不在生成树中**的弦边（chord）$e \notin T$，把“从根 $r$ 沿树走到起点 $s(e)$”、“跨过弦边 $e$ 本身”、再“从终点 $t(e)$ 沿树倒退回根 $r$”这三段合成为一条**基本闭合回路**（fundamental cycle），那么起点与终点的局部规范因子 $g(s(e))$、$g(t(e))$ 就会与弦边自身的规范变换 $g(t(e))u(e)g(s(e))^{-1}$ 严丝合缝地全部抵消！

::: {.viz src="lattice-gauge-loop" preset="chord" height="500"}
**弦的基本回路不随规范变换而变。** 两格的格点上，青色的生成树是上下两行与最左一列；右边那条弦的基本回路是品红虚线围出的整个长方形。除根以外的顶点一起拧，每条边的指针都在转，淡白的弧是它们扫过的角度；两格与外圈的品红指针都不动，表盘上没有弧（[@thm-tree-phase-transport] 第 3 条）。
:::

- 更进一步，如果观察者在顶点集合中指定了一组不允许随意拧动相位的**参考锚点集** $R \subseteq V$（包含根顶点 $r \in R$），并将允许的规范变换限制在固定所有锚点的子群

$$
\operatorname{anchoredGroup}(R) = \bigl\{\, g : V \to \operatorname{Circle} \;\big|\; \forall a \in R,\; g(a) = 1 \,\bigr\}
$$

之内，那么除了每条弦边 $e \notin T$ 对应的基本回路相位之外，从根 $r$ 沿树走到其余每个非根锚点 $a \in R \setminus \{r\}$ 的开放树路径相位 $\operatorname{rootPhase}\;ht\;r\;u\;a$ 也因为首尾两端 $g(a) = g(r) = 1$ 而成为严格的规范不变量！

::: {.viz src="lattice-gauge-loop" preset="anchor" height="500"}
**两个锚点之间的树路径相位拧不动。** 四格的格点上，根 $r$ 与右上角 $a$ 都是锁住的方块，其余顶点随意拧：青色带子标出的树路径 $r \to a$ 上每条边都在转（淡白的弧是扫过的角度），右侧青色指针给出的路径相位却不动，表盘上没有弧。
:::

在有限图（`[Fintype V] [Fintype E]`）情形下，模块 [`AnchoredPhaseClassification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification) 将这两类不变量打包成乘积坐标空间

$$
\operatorname{Coordinates}(T, R, r) = \bigl(\{e : E \mid e \notin T\} \to \operatorname{Circle}\bigr) \times \bigl(\{x : V \mid x \in R \land x \neq r\} \to \operatorname{Circle}\bigr),
$$

由 `coordinateHom` 给出连续乘法同态 $\chi(u) = \bigl(e \mapsto \operatorname{rootPhase}(s(e))\,u(e)\,\operatorname{rootPhase}(t(e))^{-1},\; a \mapsto \operatorname{rootPhase}(a)\bigr)$，并由 `phaseSection` 构造标准截面 $\sigma(z) = \operatorname{gauge}\bigl(s, t, \operatorname{sectionPotential}(R, r, z), \operatorname{sectionLoops}(T, R, r, z)\bigr)$（其中 `sectionLoops` 将所有生成树边 $e \in T$ 置为 $1$、弦边 $e \notin T$ 赋为回路坐标 $z_1(e)$，而 `sectionPotential` 在非根锚点 $a \in R \setminus \{r\}$ 处赋为锚点坐标 $z_2(a)$、在根 $r$ 与非锚点处取 $1$）。下面的推论给出了有限图上锚定阿贝尔规范场的完整拓扑群分类与自由度计数。

::: {.corollary #cor-anchored-phase-classification title="锚定相位分类" lean="D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification"}
设 $V, E$ 为有限类型（`[Fintype V] [Fintype E]`），$s, t : E \to V$，$T \subseteq E$，$ht : \operatorname{NamedSpanningTree}\;s\;t\;T$，$R \subseteq V$ 为锚点集，$r \in V$ 且满足 $r \in R$。令 $\chi = \operatorname{coordinateHom}\;ht\;R\;r$，$\sigma = \operatorname{phaseSection}\;s\;t\;T\;R\;r$，$N = \operatorname{range}(\operatorname{coboundary}\;s\;t\;R)$ 为锚定上边缘子群，并记基数 $c = |\{e : E \mid e \notin T\}|$、$a = |\{x : V \mid x \in R \land x \neq r\}|$、$n = |V|$、$m = |E|$、$k = |R|$。则以下结论同时成立：

1. **坐标规范不变性与轨道完全判据**：对所有 $g \in \operatorname{anchoredGroup}(R)$ 与 $u : E \to \operatorname{Circle}$，恒有 $\chi(\operatorname{gauge}\;s\;t\;g\;u) = \chi(u)$；且对任意 $u, w : E \to \operatorname{Circle}$，

$$
\chi(u) = \chi(w) \iff \exists g \in \operatorname{anchoredGroup}(R),\; \operatorname{gauge}\;s\;t\;g\;u = w;
$$

2. **连续乘法截面与核等于上边缘**：$\operatorname{RightInverse}\;\sigma\;\chi$（即 $\chi \circ \sigma = \mathrm{id}$），$\sigma$ 连续，且对所有 $z, z' \in \operatorname{Coordinates}(T, R, r)$ 有 $\sigma(z \cdot z') = \sigma(z) \cdot \sigma(z')$；同时 $\ker(\chi) = N$，且商群相等判据为

$$
[u]_N = [w]_N \iff \exists g \in \operatorname{anchoredGroup}(R),\; \operatorname{gauge}\;s\;t\;g\;u = w;
$$

3. **商拓扑群同构与紧 Hausdorff 性质**：存在拓扑群同构 $q : ((E \to \operatorname{Circle}) / N) \simeq_{\mathrm{t}*} \operatorname{Coordinates}(T, R, r)$，使得对所有 $u$ 有 $q([u]_N) = \chi(u)$、对所有 $z$ 有 $q^{-1}(z) = [\sigma(z)]_N$；商空间 $(E \to \operatorname{Circle}) / N$ 为紧空间（`CompactSpace`）、Hausdorff 空间（`T2Space`）与拓扑群（`IsTopologicalGroup`），且 $N$ 为闭集（`IsClosed`）；
4. **组合维数恒等式与环面同构**：

$$
\begin{aligned}
|T| + 1 &= n, \qquad c + |T| = m, \qquad a + 1 = k, \qquad c + a + n = m + k, \\
c + a &= m + k - n, \qquad c = m + 1 - n, \qquad c + a = c + k - 1,
\end{aligned}
$$

且坐标空间与 $(m + k - n)$ 维环面拓扑群同构：$\operatorname{Nonempty}\bigl(\operatorname{Coordinates}(T, R, r) \simeq_{\mathrm{t}*} (\operatorname{Fin}(m + k - n) \to \operatorname{Circle})\bigr)$。
:::

::: proof
由 [@thm-tree-phase-transport] 的端点规范协变性（性质 3），弦边回路坐标中 $g(s(e))$ 与 $g(t(e))$ 成对消去，而锚点 $a \in R$ 满足 $g(a) = g(r) = 1$，故对两分量应用函数外延性（`Prod.ext` 与 `funext`）知 $\chi$ 在锚定规范轨道上恒定；反之，若 $\chi(u) = \chi(w)$，定义以根 $r$ 为基准的顶点树势比值 $g(v) = \operatorname{rootPhase}(w, v) \cdot \operatorname{rootPhase}(u, v)^{-1}$，则由根归一性与非根锚点坐标相等知 $g \in \operatorname{anchoredGroup}(R)$，且在树边（由性质 2 `hedge`）与弦边上逐边（`funext e`）验证 $\operatorname{gauge}(s, t, g, u) = w$。对于截面 $\sigma(z)$，由于 `sectionLoops` 在生成树 $T$ 上恒取 $1$，树支撑图上的边差分核定理给出 $\operatorname{rootPhase}(\operatorname{sectionLoops}(z), v) = 1$，再由端点规范协变性知 $\operatorname{rootPhase}(\sigma(z), v) = \operatorname{sectionPotential}(z, v)$，从而 $\chi(\sigma(z)) = z$（`RightInverse`）且 $\ker(\chi) = N$（结论 1–2）。由于 $\chi$ 与 $\sigma$ 均为紧 Hausdorff 拓扑群之间的连续同态且 $\chi \circ \sigma = \mathrm{id}$，商群诱导双边连续的拓扑群同构 $q$（结论 3）。最后，连通生成树满足树边数 $|T| = n - 1$，弦边数（独立基本回路数）为 $c = m - |T| = m + 1 - n$，非根锚点数为 $a = k - 1$，两者相加即得独立环面坐标维数 $c + a = m + k - n$（结论 4）。完整证明由 Lean 内核检查。
:::

::: {.viz src="lattice-gauge-loop" preset="two" height="500"}
**相邻两格的回路相位相乘，就是外圈的回路相位。** 两格的格点上只转中间那条公共边（琥珀色）：左格的品红指针转了 $+150^\circ$，右格转了 $-150^\circ$（淡品红的弧），外圈的品红指针不动、没有弧。公共边在两格里走的方向相反，相乘时抵消，所以三个回路里只有 $c = m + 1 - n = 7 + 1 - 6 = 2$ 个独立（[@cor-anchored-phase-classification] 第 4 条）。
:::

**哪些相位乘积足以恢复？** 以圈数记录两个小方格的相位 $p,q$，外圈相位便是模 $1$ 的 $p+q$。若读出 $p$ 与 $p+q$，作差就能恢复 $q$。若读出 $p+q$ 与 $p-q$，同时把两格各转半圈，$(p+\tfrac12,q+\tfrac12)$ 的读数完全相同。这恰好给出同一对读数的两种可能。两解之差须满足 $2\Delta p=2\Delta q=0$，并且 $\Delta p=\Delta q$，等式均在 $\mathbb R/\mathbb Z$ 中成立。仅固定根锚点时，由 [@cor-anchored-phase-classification]，两种可能都对应实际的规范等价类。

为了考察误差，记 $\mathbb T=\mathbb R/\mathbb Z$，以圈数为单位。用任意实数代表元定义相位距离 $d_{\mathbb T}(x,y)=\min_{k\in\mathbb Z}|x-y-k|$，并以各坐标距离的最大值度量相位元组。整数矩阵 $A$ 在 $\mathbb T$ 上按加法作用，因为将输入代表元改动整数圈，只会使每个输出代表元改动整数圈。

::: {.theorem #thm-integer-phase-readout-stability title="整数相位读出的最优恢复误差" lean="D5/S3/Geometry/AngularReadouts/IntegerPhaseReadoutStability.sharp_inverse_bound"}
在任意有限指标集上，若整数方阵 $A,B$ 满足 $BA=I$，则使 $d_\infty(x,x')\le C\,d_\infty(Ax,Ax')$ 恒成立的最小非负常数是 $C=\max_i\sum_j|B_{ij}|$。维数为零时取 $C=0$。 指标集非空时，对任意参考元组 $y$ 与任意 $0<t\le 1/(2\max(1,C))$，存在 $x$ 使 $d_\infty(Ax,Ay)=t$ 且 $d_\infty(x,y)=Ct$。
:::

::: proof
把每个观测差选在 $[-\tfrac12,\tfrac12]$。乘以 $B$ 得到原相位差的一组代表元。模 $1$ 化简只会缩短各坐标到零的距离，因此各行绝对值之和给出上界。取绝对值之和最大的那一行，让观测差沿着该行各项的符号方向，再乘 $t$。由 $BA=I$ 也有 $AB=I$，因此应用 $B$ 就能实现这组观测差。平移见证可将基点移到给定的参考元组。观测差与逆像的每个坐标便都落在半圈之内。选定行的各项同向相加，达到上界。 完整证明由 Lean 内核检查。
:::

对读数 $(p,p+q)$，逆变换将 $(u,v)$ 送到 $(u,v-u)$，第二行的绝对值之和为 $2$。若读数误差为 $(-\varepsilon,\varepsilon)$，且 $0<\varepsilon<\tfrac14$，恢复的 $q$ 恰好偏离 $2\varepsilon$ 圈。这里度量的是规范等价类在相位坐标中的距离。坐标截面可以实现这样一对等价类，无需给依赖规范的边相位另定距离。

> 未受锚点锁定的自由树枝相位可由局部规范变换抹平；而基本闭合回路围出的回路相位与连接各参考锚点的树路径相对相位，则是任何锚定规范变换都无法擦除的不变量。

### 一个环路相位的冗余读数

设环路相位 $x\in\mathbb T$ 有两个绕行读数 $px$、$qx$，其中 $p,q$ 是互素正整数。由平移不变性，比较两个输入相位等价于比较它们的相位差与零。记 $\|x\|_{\mathbb T}=d_{\mathbb T}(x,0)$，两个观测距离取较大者。

::: {.theorem #thm-two-integer-phase-readouts title="两个互素相位读数的尖锐恢复界" lean="D5/S3/Geometry/AngularReadouts/RedundantIntegerPhaseReadout.coprime_pair_sharp_inverse_factor"}
最小恢复因子等于满足 $pu+qv=1$ 的整数系数中 $|u|+|v|$ 的最小值 $C$。输入相位 $x=[C/(p+q)]$ 到零的距离为 $C/(p+q)$，两个观测相位到零的距离都是 $1/(p+q)$。
:::

::: proof
任一贝祖系数对都给出 $x=u(px)+v(qx)$，由圆周距离的三角不等式得到上界。沿 $(q,-p)$ 的整数倍移动一组贝祖系数，使差 $s=u-v$ 落在 $[-(p+q)/2,(p+q)/2]$。由于两个乘数为正，加权和为一，两系数异号或有一个为零，所以 $|s|=|u|+|v|$。由 $ps=1-(p+q)v$ 和 $qs=(p+q)u-1$，输入 $[s/(p+q)]$ 的两个读数互为相反相位，距离均为 $1/(p+q)$。输入的居中提升给出距离 $|s|/(p+q)$，所以该系数代价达到最小值。相位取反保持这些距离。
:::

**三个连续奇数绕数。** 令 $m\ge1$ 为整数，三个绕数为 $2m-1,2m+1,2m+3$。给定相位差 $z\in\mathbb T$，记 $D_m(z)$ 为三个读数到零的距离中的最大值。

::: {.theorem #thm-three-integer-phase-readouts title="三个连续奇数绕数的精确恢复界" lean="D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.sharp_inverse_factor D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.extremal_phase_readings D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.phase_eq_iff_of_two_le D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.unit_winding_phase_eq_iff"}
使 $\|z\|_{\mathbb T}\le C D_m(z)$ 对所有相位成立的最小常数是 $C=m$。在 $z=[m/(2m+1)]$ 处，三个读数到零的距离依次为 $1/(2m+1),0,1/(2m+1)$。当 $m\ge2$ 时，取等恰发生在 $0$ 和 $\pm[m/(2m+1)]$。当 $m=1$ 时，取等相位到零的距离恰为 $\|z\|_{\mathbb T}\in\{0,\tfrac14\}\cup[\tfrac13,\tfrac12]$。
:::

::: {.proof #pf-three-integer-phase-readouts}
利用相位取负的对称性，选代表元 $r\in[0,\tfrac12]$。若 $m\ge2$、$0<r<\tfrac12$ 且 $D_m(z)\le r/m$，则三个提升读数的最近整数成等差数列，因为它们的二阶差是绝对值至多为 $4D_m(z)<1$ 的整数。公差介于 $2r-2D_m(z)$ 与 $2r+2D_m(z)$ 之间。该区间包含于 $(0,2)$，所以公差为 $1$。此时最大误差等于中央读数的绝对误差加 $1-2r$。于是 $r\ge m/(2m+1)$，而中央误差至少为 $(2m+1)r-m$。合起来只能有 $r=m/(2m+1)$，代入即得取等读数。在 $r=\tfrac12$ 时三个读数到零的距离均为 $\tfrac12$。当 $m=1$ 时，第一个读数的距离就是 $r$，后两个读数到整数的距离同时不超过 $r$ 恰好给出定理中的取等范围。完整证明由 Lean 内核检查。
:::

固定整数行把三个读数线性组合后取模一，恢复原相位。该行的代价是三个系数绝对值之和，由圆周上的三角不等式给出恢复因子的上界。

::: {.theorem #thm-consecutive-odd-winding-integer-row-cost title="固定整数重构的最小代价" lean="D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.minimum_integer_row_cost D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.odd_minimizing_row D5/S3/Geometry/AngularReadouts/ConsecutiveOddPhaseReadout.even_minimizing_rows"}
满足 $(2m-1)u+(2m+1)v+(2m+3)w=1$ 的整数行中，最小代价为 $2\lfloor m/2\rfloor+1$。当 $m=2h+1$ 时，唯一最优行为 $(h+1,0,-h)$。当 $m=2h>0$ 时，最优行为 $(h,1,-h)$、$(h+1,-1,1-h)$ 和 $(-h-1,0,h)$。
:::

::: {.proof #pf-consecutive-odd-winding-integer-row-cost}
令 $S=u+v+w$、$T=w-u$，则重构方程为 $(2m+1)S+2T=1$，所以 $S$ 和行代价都是奇数。若行代价至多为 $m+1$，则 $|T|\le m+1$，只有 $(S,T)=(1,-m)$ 和 $(-1,m+1)$ 两种可能。两种情形的代价都至少为 $m$。当 $m$ 为奇数且代价为 $m$ 时，只能取第一组，且 $v=0$，从而得到所列的唯一一行。当 $m$ 为偶数时，代价至少为 $m+1$。取第一组时，$|v|\le1$，且 $u+w$ 为偶数，因此 $v$ 只能取 $1$ 或 $-1$，分别得到前两行。取第二组时，$|T|$ 已用尽全部代价，故 $v=0$，由此得到第三行。直接代入可核对各行的方程和代价。 完整证明由 Lean 内核检查。
:::

取 $m=2$ 就得到 $(3,5,7)$，在读数像集上的最优常数是 $2$，而固定整数重构的代价至少为 $3$。每个偶数 $m$ 都有这一单位的差距。

::: {.viz src="lattice-gauge-loop" preset="tree" height="500"}
**沿生成树拧平：树边全变成 1，弦上只剩回路相位。** 四格的格点上，时间轴把每个顶点拧到它的树输运相位的倒数：青色的 8 条树边全部转到 $1$，4 条弦上剩下各自基本回路的相位——中间一列的弦等于它左边那一格，右边一列的弦等于同一行两格相乘。这正是截面 $\sigma$ 的形状（[@cor-anchored-phase-classification]）。
:::

让我们用一个四顶点单方格闭合回路的具体算例，亲手体验 [@cor-anchored-phase-classification] 是如何把四条边上的冗余相位洗成唯一一个闭合回路不变量的。

::: {.example #ex-plaquette-phase title="四顶点单方格闭合回路的规范变换与坐标计数"}
考察由四个顶点 $V = \{0, 1, 2, 3\}$ 与四条有向边 $0 \xrightarrow{e_0} 1 \xrightarrow{e_1} 2 \xrightarrow{e_2} 3 \xrightarrow{e_3} 0$ 组成的单方格闭合回路（plaquette）。

1. **初始边场与方格和乐**：给定初始边相位场 $u = (u(e_0), u(e_1), u(e_2), u(e_3)) = (1, 1, 1, i) \in \operatorname{Circle}^4$，绕方格一周的闭合乘积为

$$
U_\square = u(e_0)u(e_1)u(e_2)u(e_3) = 1 \cdot 1 \cdot 1 \cdot i = i.
$$

2. **锚定顶点规范变换**：取单点锚定集 $R = \{0\}$ 与根 $r = 0$，施加满足 $g(0) = 1$ 的顶点规范变换 $g = (g(0), g(1), g(2), g(3)) = (1, i, -1, -i)$。按 $u'(e) = g(t(e))u(e)g(s(e))^{-1}$ 逐边计算变换后的边相位：

$$
\begin{aligned}
u'(e_0) &= g(1) u(e_0) g(0)^{-1} = i \cdot 1 \cdot 1 = i, \\
u'(e_1) &= g(2) u(e_1) g(1)^{-1} = (-1) \cdot 1 \cdot (-i) = i, \\
u'(e_2) &= g(3) u(e_2) g(2)^{-1} = (-i) \cdot 1 \cdot (-1) = i, \\
u'(e_3) &= g(0) u(e_3) g(3)^{-1} = 1 \cdot i \cdot i = -1.
\end{aligned}
$$

变换后的边场变成 $u' = (i, i, i, -1)$——原本集中在第四条边 $e_3$ 上的相位被均匀摊到了前三条边上，但绕行一周的回路乘积依然纹丝不动：$u'(e_0)u'(e_1)u'(e_2)u'(e_3) = i \cdot i \cdot i \cdot (-1) = i = U_\square$！

3. **生成树坐标分类与维数核对**：选前三条边 $T = \{e_0, e_1, e_2\}$ 作为生成树，唯一弦边为 $e_3 \notin T$。代入 [@cor-anchored-phase-classification] 的计数公式：顶点数 $n = 4$，边数 $m = 4$，锚点数 $k = 1$，树边数 $|T| = n - 1 = 3$，弦边数 $c = m + 1 - n = 1$，非根锚点数 $a = k - 1 = 0$，独立规范不变相位坐标总数为

$$
c + a = m + k - n = 4 + 1 - 4 = 1.
$$

在唯一弦边 $e_3$（从 $s(e_3) = 3$ 到 $t(e_3) = 0$）上，树输运给出 $\operatorname{rootPhase}(u, 3) = 1 \cdot 1 \cdot 1 = 1$ 与 $\operatorname{rootPhase}(u', 3) = i \cdot i \cdot i = -i$，从而坐标映射给出 $\chi(u)(e_3) = 1 \cdot i \cdot 1^{-1} = i$ 且 $\chi(u')(e_3) = (-i) \cdot (-1) \cdot 1^{-1} = i$，精确验证了 $\chi(u) = \chi(u')$。
:::

::: {.viz src="lattice-gauge-loop" preset="plaquette" height="500"}
**例题的四条边：相位摊开了，回路还是 $i$。** 边相位从 $(1, 1, 1, i)$ 出发，紫色指针把规范从 $1$ 拧到 $g = (1, i, -1, -i)$；走完时间轴，四条边读作 $(i, i, i, -1)$，淡白的弧是各边指针扫过的角度；方格中心品红的回路相位始终是 $i$，表盘上没有弧。
:::

从二阶反交换矩阵的手性耦合（[@lemma-qubit-clifford-pair]）到闭合回路与参考锚点的相位分类（[@cor-anchored-phase-classification]），我们看到：未锚定顶点上的局部规范冗余可在生成树自由枝条上被抹平，而真正不可磨灭的规范不变内容，则完整驻留在跨越树外弦边的 $c = m + 1 - n$ 个基本闭合回路相位与连接非根参考锚点的 $a = k - 1$ 个根到锚点树路径相位之中（在单锚点 $k = 1$ 情形下，$a = 0$，全部不变量恰由闭合回路和乐给出）。那么，当无数个这样的局部量子态通过张量指标交织成一张庞大的纠缠网络时，网络的“最大信息流”与几何截面的“最小割面积”之间又会涌现出怎样的定量定律？让我们翻开[下一章](ch19-tensor-networks-and-holography.md)。

::: {.viz src="lattice-gauge-loop" height="560"}
**格点规范实验室。** 在 1、2、4 个方格之间切换，拖动边上的指针改边相位，拖动顶点的紫色指针做规范变换，或锁住远角 $a$ 作第二个锚点：读数栏随时给出 $c = m + 1 - n$、$a = k - 1$ 与不变相位的个数 $c + a = m + k - n$，而品红的回路相位只在改边相位时才动。
:::
