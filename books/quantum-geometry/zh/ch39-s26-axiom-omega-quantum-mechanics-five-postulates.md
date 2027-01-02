# 39.3 量子力学五条公设的三元数投影模型 {#sec-ch39-axiom-omega-quantum-mechanics-five-postulates}

> *“传统狄拉克—冯·诺依曼体系将复希尔伯特空间、厄米算符、玻恩概率、薛定谔幺正演化与测量坍缩作为五条彼此孤立的经验公设硬塞进物理学，并由此埋下了‘连续幺正演化与瞬间坍缩水火不容’的百年测量难题；而在无源母公理 $\mathrm{AXIOM}\text{-}\Omega$ 下，这五条公设无需任何人为假定，它们全都是受限观察切面 $o$ 将弯曲的三元数极小圆弧体场（$\mathbb{T}_3 \cong S^3$）投射到平直线性账本时依次涌现的纯几何定理。”*

从 [§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md) 的单位四元数模型出发，本节用观察切面的投影组织狄拉克—冯·诺依曼的五条公设。霍普夫商给出单比特射线。测量概率的解释、动力学与多体复合还采用[附录 E](appendix-e.md)列出的桥接条件。

题记陈述的是作者对几何还原的设想。下面给出数学构造，并逐条说明它们在投影模型中的用法。

## 39.3.1 公理一与公理二：霍普夫盲区商导出复射影射线，切生成元翻转导出厄米算符与不确定性 {#sec-ch39-26-1}

教科书前两条公设规定了量子舞台的“演员（复单位射线）”与“标尺（厄米线性算符）”。从 $\mathrm{AXIOM}\text{-}\Omega$ 出发，这两者在几何上同源共生：

1. **公理一（态空间公设）：霍普夫盲区商映射导出复射影射线与全局不可测相位**：
   教科书第一公设规定：孤立量子系统的纯态由复希尔伯特空间中的单位射线唯一描述，且全局复相位 $e^{\hat{\mathbf{i}}\chi}$ 物理不可观测。传统教材始终无法回答“为何自然界偏爱复数而非实数”以及“为何凭空多出一维不可测全局相位”；在 $\mathrm{AXIOM}\text{-}\Omega$ 下，只要补上时钟输入——封闭系统自身时钟的相位不可观测——下面两步几何投影就给出答案（属模型设定配手工推导；单凭封闭性与总相位不可见还不够：实读法 $K = \{\pm 1\}$ 的封闭实复合系统同样对总符号不敏感，$K$ 里却没有右迁移圆周）：
   - **三元数本体与 $90^\circ$ 盲区圆周纤维**：由 [§39.1.3](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-3) 第一步，母公理把最小非对易自持结构锁定为单位四元数模型，即单位三维球面 $\mathbb{T}_3 \cong S^3(1)$，读数为 $\cos^2\frac{d_{S^3}}{2}$（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding]、[@thm-ch39-axiom-omega-complete-rank-five-isomorphism]；流形表述下的李理论路线是同一结论的经典文献路线；单位态重合核锚定 [`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization)）。当局部观察切面 $o \in \mathbb{T}_3$ 建立自身实轴标尺（并选取 `T3` 相容复结构 $\hat{\mathbf{i}}$）时，垂直于实轴的 $90^\circ$ 正交虚方向形成一圈单向不可见的盲区圆周纤维 $S^1 = \{\exp(\hat{\mathbf{i}}\chi) \mid \chi \in [0, 2\pi)\}$（呼应 [§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md)）；注意 $S^3(1)$ 上的旋量母核 $\kappa_{S^3}(\psi, \phi) = \frac{1 + \operatorname{Re}\langle\phi\mid\psi\rangle}{2}$ 仍区分对跖旋量叶 $\pm\psi$，而下沉至物理可观测层面的往返秩一投影读数 $\kappa_{\mathrm{ray}}([\psi], [\phi]) = \operatorname{Tr}(P_\psi P_\phi) = \lvert\langle\phi\mid\psi\rangle\rvert^2$ 沿整条盲区纤维 $S^1$ 严格不变（共同相位二次不变代数完全刻画见 [`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem)；在单位四元数模型上，射线核对任一宗量右乘相位不变由 [`rayKernel_mul_phase_left`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_mul_phase_left) 与 [`rayKernel_mul_phase_right`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_mul_phase_right) 锁定，射线核与玻恩权重的等同见 [@thm-ch39-axiom-omega-ray-kernel-born-weight]）；
   - **霍普夫纤维化与最小复线性嵌入**：将弯曲的单位球面 $S^3(1) = \{(z_0, z_1) \in \mathbb{C}^2 \mid \lvert z_0\rvert^2 + \lvert z_1\rvert^2 = 1\} \subset \mathbb{C}^2$ 等距嵌入最小平直二维复线性空间 $\mathbb{C}^2$（配 `T1` 柯西完备化与 `T3` 相容复结构），再对不可见的盲区相位圆周 $S^1$ 取商，恰好构成拓扑学中的**霍普夫纤维丛**（Hopf 1931，经典文献结果），满射落上二维布洛赫单位球面（纯态单位范数与满射性由 [`blochPure_norm`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_norm) 与 [`blochPure_surjective`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_surjective) 锁定）：

     $$
     S^1 \;\hookrightarrow\; \mathbb{T}_3 \cong S^3(1) \subset \mathbb{C}^2 \;\xrightarrow{\;\pi_{\mathrm{Hopf}}\;}\; S^2 \cong \mathbb{CP}^1.
     $$

     在单位四元数模型内部，满射与纤维可以由三条冻结结论短推出（[@thm-ch39-axiom-omega-ray-kernel-born-weight] 的记号，霍普夫像 $h(x) = x\,i\,\bar{x}$）。其一，共轭保范且保实部，$i$ 的实部为零，故 $h(x)$ 是单位纯虚四元数。其二，任给单位纯虚四元数 $a'$，它与 $i$ 的实部同为零，[`exists_unitary_mul_eq_mul`](lean:D5/S3/Quantum/AURICOmega/QuaternionTwoPointHomogeneity.exists_unitary_mul_eq_mul) 给出单位四元数 $c$ 使 $c\,i = a'c$，于是 $h(c) = c\,i\,\bar{c} = a'$，$h$ 满射到单位纯虚四元数构成的二维球面。其三，两个单位向量 $h(x)$、$h(y)$ 相等当且仅当 $\langle h(x), h(y)\rangle = 1$，由 [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf) 即射线核 $R(x, y) = 1$，再由 [`rayKernel_eq_one_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_one_iff) 即 $y = x c$，$c$ 为相位，所以每条纤维恰是一个右相位陪集 $x\,\mathrm{U}(1)$。上述三条声明由 Lean 内核验证，三步组合为手工推导。$h$ 连续，由紧空间满射到豪斯多夫空间，因而诱导的连续双射 $S^3/\mathrm{U}(1) \to S^2$ 是同胚，这一步是标准的点集拓扑推导；局部平凡性即纤维丛结构、$\pi_3(S^2)$ 与陈类仍属经典文献结果。

     所谓“复希尔伯特空间中的单位射线”，正是三元数极小圆弧体向观察者复切面做线性化展开时留下的射影商壳；所谓“全局不可测相位 $e^{\hat{\mathbf{i}}\chi}$”，字面上就是观察切面自身的 $90^\circ$ 正交视觉盲区纤维 $S^1$！当 $N$ 座三元数概念场耦合展开时（[§32.3](ch39-s20-ternion-field-composition-and-hilbert-reprojection.md)），可观测纯态流形即自然延拓为 $\mathbb{CP}^{2^N - 1}$。

::: {.viz src="axiom-omega-five-qm-postulates-sandbox" preset="postulate1-hopf-blindspot-ray" height="500"}
盲区相位转一圈，布洛赫点不动卡：拨动全局盲区相位 $\chi$，紫色旋量环面上的琥珀珠沿品红圆纤维整圈滑动，而投向下方的青色布洛赫纯态点保持不动（霍普夫纤维丛属拓扑文献论证；单位格拉姆重合、纯态布洛赫满射、共同相位二次定理与单位四元数射线核五条恒等式均经 Lean 内核验证，界面读数为数值展示）。
:::

::: {.remark #rem-ch39-axiom-omega-readings-classification title="三维球面的读法分类：二元性选出时钟，权重形式、可复合性与归一性定出指数"}
**读法与假设（模型设定）。** 一种读法指定构型中不可观测的部分，即右迁移中的一个闭子群 $K$（在左迁移下正规，[L]），并在类 $M/K$ 上给出权重 $w([x], [y]) = F\bigl(s_K(x, y)\bigr)$，$s_K(x, y) := \sup_{k \in K} c(kx, y)$，$F$ 连续且 $F(1) = 1$。两个类**正交**，指类相关 $s_K$ 为零。二元性 [B]：每个类恰有一个正交类，这是法则 (II) 唯一触零点条款在态层面的形式。其余输入只用于权重：权重取 $F \circ s_K$ 的形式；可复合性，即两个独立系统的类相关与权重都相乘；归一性，即极大正交族上权重之和为一。

**二元性选出时钟（手工推导）。** 在 [L] 下，读法是二元的，当且仅当 $K$ 是一个时钟；这里不用权重形式，也不用可复合性。[L] 只决定时钟在哪一侧：把 $K$ 放宽为 $\mathrm{O}(4)$ 的任意子群，正交类的定义不变，则每个类恰有一个正交类，当且仅当 $K = \{\cos\chi + J\sin\chi : \chi \in \mathbb{R}\}$，其中 $J^2 = -1$、$J^{\mathsf T} = -J$，即 $K$ 是右迁移或左迁移中的一个圆周；[L] 排除左迁移中的圆周。证明见[附录 E.8.3.5](appendix-e-s08-s03-orbits-and-structure.md#rem-appe-three-cell-scalar-contrasts)。逐个检查右迁移的闭子群：$K$ 平凡时，正交集是一个二维球面；$K = \{\pm 1\}$ 时，正交类构成 $\mathbb{R}P^2$；$K$ 是时钟中阶不小于 $3$ 的循环群时，正交类构成一个圆周；非交换的有限群、时钟的正规化子与 $\mathrm{SU}(2)$ 没有正交类；只有时钟恰有一个。对右迁移的闭子群，[B] 等价于“$K$ 含一个时钟，且存在一对正交的类”。对 $\mathrm{O}(4)$ 的一般子群，这个条件（时钟取任一侧）必要而不充分：$\mathbb{C} \oplus \mathbb{C}$ 上的 $\mathrm{U}(1) \times \mathrm{U}(1)$ 含时钟，$(1, 0)$ 与 $(0, 1)$ 的类正交，但 $\frac{1}{\sqrt{2}}(1, 1)$ 的类没有正交类。这个条件的前一半 [Cl]（$K$ 含一个时钟）的含义是封闭系统自身时钟的相位不可观测、没有外部时间参照；它是 Stueckelberg 把复量子理论描述为带一个与全部可观测量对易的算子 $J$ 的实量子理论这一观察在比较结构中的对应物（E. C. G. Stueckelberg, *Helv. Phys. Acta* **33**, 727–752, 1960，文献结果）。

**指数（手工推导）。** 权重形式、可复合性与归一性此后只用来定指数：可复合的读法有 $F(s) = s^p$（$p \ge 0$），归一性再给出 $p = 2$，权重即玻恩权重 $\beta$。对复维数为 $2$ 的单个系统，只有归一性还定不出 $F$：凡满足 $F(\cos t) + F(\sin t) = 1$（$0 \le t \le \pi/2$）的 $F$ 都归一，例如 $F(s) = 3s^4 - 2s^6$；再加上可复合性才得 $F(s) = s^2$。完全可区分的态不少于三个时，归一性本身已给出 $F(s) = s^2$，不需要可复合性；复维数不小于 $3$ 的系统、只带一个时钟的复合系统，以及下文按 $\mathbb{R}$ 来读的 $\mathbb{R}^4$ 都是如此。理由是：记 $G(t) := F(\sqrt{t})$，由 $F(1) = 1$ 与重叠平方 $(1, 0, \dots, 0)$ 的归一式得 $G(0) = 0$；再把 $(t, r, 1 - t - r, 0, \dots)$ 与 $(t + r, 0, 1 - t - r, 0, \dots)$ 两组的归一式相减，得 $G(t) + G(r) = G(t + r)$；只要 $G$ 在 $[0, 1]$ 内某个非空开区间上有上界或有下界（连续或非负都满足），就得 $G(t) = t$。一般地，在这个条件下，$n \ge 3$ 时 $G$ 在每组和为 $1$ 的 $n$ 个非负数上取值之和恒为 $1$，当且仅当 $G(t) = G(0) + (1 - nG(0))t$（$0 \le t \le 1$）（[`normalised_overlap_weight_affine`](lean:D5/S3/QuantumContext/OverlapWeightNormalisation.normalised_overlap_weight_affine)）；上面已有 $G(0) = 0$。由归一得到可加、再由非负得到线性的论证，见 F. Logiurato & A. Smerzi, *J. Mod. Phys.* **3**, 1802–1812, 2012（文献结果）与[附录 E.8.2](appendix-e-s08-s02-born-dynamics-ensembles.md#sec-appe-born-minimal-rank)。同一个 $\mathbb{R}^4$ 按 $\mathbb{R}$、$\mathbb{C}$、$\mathbb{H}$ 来读（$K = \{\pm 1\}$、时钟、全体右迁移）分别给出 $4$、$2$、$1$ 个完全可区分的态，二元性恰在除代数维数为 $2$ 时成立。不固定维数时，设 $V \neq 0$ 是有限维实内积空间，$K$ 是 $\mathrm{O}(V)$ 的任意子群，类是单位向量的 $K$-轨道，类相关为 $s_K(x, y) = \sup_{k \in K}\langle kx, y\rangle$。每个类恰有一个正交类，当且仅当有等距同构把 $V$ 变为 $\mathbb{R}^2$、$\mathbb{C}^2$ 或 $\mathbb{H}^2$，并把 $K$ 变为该数系全体单位标量的右乘。以 $\arccos s_K$ 为距离，类空间依次是半径 $\frac{1}{2}$ 的球面 $S^1$、$S^2$、$S^4$，正交的类是对径点（证明见[附录 E.8.3.5](appendix-e-s08-s03-orbits-and-structure.md#rem-appe-three-cell-scalar-contrasts)）。可复合性要求类相关也相乘：$K = \{1\}$、$w = \kappa$ 时，在 $(\mathbb{R} \oplus V)^{\otimes 2}$ 上取 $F_{12}(c) = \max(c, 0)$ 可使权重精确相乘，类相关却不相乘。复合系统只带一个时钟这一点另有模型输入，见 [@rem-ch39-axiom-omega-one-clock-for-composites]。

**文献归属。** 实、复、四元数量子理论的三重分类见 F. J. Dyson, *J. Math. Phys.* **3**, 1199–1215, 1962 与 J. C. Baez, *Found. Phys.* **42**, 819–855, 2012；由可乘性与归一性得出指数 $2$ 的论证接近 S. Aaronson, [arXiv:quant-ph/0401062](https://arxiv.org/abs/quant-ph/0401062), 2004。
:::

::: {.remark #rem-ch39-axiom-omega-one-clock-for-composites title="复合系统只有一个时钟：输入、结论与被排除的情形"}
**输入（全部为模型设定）。** 各因子都按时钟读出（[@rem-ch39-axiom-omega-readings-classification]），并假设：(1) 乘积构型 $\Phi(x_1, \dots, x_N)$ 关于各因子实多线性，把单位向量映为单位向量，并对各因子时钟构成的环面等变；(2) 复合空间由乘积构型张成；(3) 复合系统的不可观测群恰是各因子时钟生成的群，复合系统隐藏的正是各部分隐藏的；(4) 权重取值于 $[0, 1]$，对称，$w(u, u) = 1$，且恰在类相关 $s_K$ 为零时为零；(5) 构型包含全体乘积，并对往返反射 $s_x(w) = 2\operatorname{Re}\langle x, w\rangle x - w$ 封闭，这一条不可缺少；(6) 对每个极大两两正交族，任一类对它的权重之和为一。

**结论（手工推导）。** 实张量积 $V_1 \otimes_{\mathbb{R}} \cdots \otimes_{\mathbb{R}} V_N$ 分解为 $2^{N-1}$ 个特征标互异的分量，每个分量都是一个复张量积。若出现两个分量，就有两个大小不同的极大正交族（由 (5) 与 [@rem-ch39-axiom-omega-systems-of-other-dimensions] 的正交球面分解，乘积构型连通、在任一因子的时钟下不变且张成复合空间，故全部单位向量都是构型；各分量特征标互异且互不共轭，$\operatorname{Re}\langle kx,y\rangle$ 在 $K$ 上的平均为零，故 $s_K=0$ 当且仅当每个分量上的埃尔米特积都为零；于是各分量的正交归一基合起来是一个极大族，而把各分量的第 $i$ 个基向量相加并归一化，$i$ 取到最大的分量维数，也得到一个极大族，它更小。两个比特、各因子的左迁移也等变时，大小分别为 $8$ 与 $4$）；对称且归一的权重在两族上双重计数，得 $\sum_{a \in A}\sum_{b \in B} w(a, b) = \lvert A\rvert = \lvert B\rvert$，矛盾，所以这样的权重不存在。于是只剩一个分量：一个时钟、复张量积（左迁移也等变时）、权重 $\lvert\langle u, v\rangle\rvert^2$，乘积上的权重相乘；各因子时钟在这个分量上取哪一个定向，仍是输入。

**两扇区例子排除了哪种读法？** 在有限维可观测代数 $B(H_1)\oplus B(H_2)$ 中，每个纯态都由单一扇区内的一条射线给出。同扇区的纯态跃迁权重是玻恩重叠 $|\langle a,b\rangle|^2$，异扇区为零。这个权重对称，在两个扇区的正交归一基合成的每个完整检验上总和为一。[@thm-rank-one-born-pairing]

现在把跨扇区单位向量也当作纯构型，用它在块对角代数上的限制态 $\rho_x$ 的支持投影 $\Pi_x$ 作检验。取分属两个扇区的单位向量 $a,b$，令 $u=(a+b)/\sqrt{2}$，记 $P_a,P_b$ 为相应射线的投影。于是 $\rho_u=(P_a+P_b)/2$、$\Pi_u=P_a+P_b$，而 $\rho_a=\Pi_a=P_a$。直接计算得 $\operatorname{Tr}(\rho_u\Pi_a)=1/2$、$\operatorname{Tr}(\rho_a\Pi_u)=1$。对称性条件 (4) 排除的正是这种读法。关于复合系统的局域层析，见 L. Hardy, [arXiv:quant-ph/0101012](https://arxiv.org/abs/quant-ph/0101012), 2001；J. Barrett, *Phys. Rev. A* **75**, 032304, 2007；Ll. Masanes & M. P. Müller, *New J. Phys.* **13**, 063001, 2011（文献结果）。

**只有乘积构型时（手工推导）。** 两个系统时，只用乘积构型分辨不了两个分量：只含乘积的两分量模型满足除 (5) 以外的全部输入（$2 \otimes n$ 中不存在不可扩展乘积基，D. P. DiVincenzo, T. Mor, P. W. Shor, J. A. Smolin & B. M. Terhal, *Commun. Math. Phys.* **238**, 379–410, 2003）。三个系统时，只用乘积构型连归一性都不满足：C. H. Bennett, D. P. DiVincenzo, T. Mor, P. W. Shor, J. A. Smolin & B. M. Terhal（*Phys. Rev. Lett.* **82**, 5385–5388, 1999）的不可扩展乘积基 $\{\lvert 0, 1, {+}\rangle, \lvert 1, {+}, 0\rangle, \lvert {+}, 0, 1\rangle, \lvert {-}, {-}, {-}\rangle\}$ 是极大正交族，$\lvert 000\rangle$ 对它的权重之和为 $\frac{1}{8}$。

**从单胞到复合态空间（模型条件）。** 对每个因子采用 $\mathbb C^2$ 的时钟读出，并取上面的六条条件和左迁移等变性，单扇区态空间为 $(\mathbb C^2)^{\otimes k}$，维数 $2^k$。附录 E 的局域层析条件 H7 可从可观测量看清：单胞的 $I,X,Y,Z$ 张成实空间 $\mathrm{Herm}(2,\mathbb C)$，其张量积张成 $\mathrm{Herm}(2^k,\mathbb C)$。只允许实对称单胞测试时，每胞只剩 $I,X,Z$，三胞乘积读数给 $27$ 个方向，三胞实对称矩阵空间却是 $36$ 维。[§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md) 在独立中心翻转的条件下极小化读数秩，得到比较群 $\mathrm{SU}(2)^k$。这里的复振幅和联合读出使用本节的复合条件。在母读数层面，$\mathrm{Sp}(1)^k$ 上双侧不变、格拉姆半正定且边缘一致的复合读数中恰有一个保留唯一零伴，它是 $\frac{1+\prod_a\langle x_a,y_a\rangle}{2}$（[`tfae_zeroPartner`](lean:D5/S3/Quantum/AURICOmega/Products/MarginalReadingSelection.tfae_zeroPartner)），即把单胞读数公式用于实多线性构型 $x_1\otimes\cdots\otimes x_k$ 所得的读数（[@rem-ch39-two-cell-marginal-readouts]）；输入 (1) 的环面等变不在其内。 固定迹后，这 $27$ 个方向可读出 $35$ 个仿射态参数中的 $26$ 个。把后两个实平面合为一个四维因子，并允许该因子上的全部实对称测试，就会多读出 $\operatorname{Sym}_2\otimes\operatorname{Skew}_2\otimes\operatorname{Skew}_2$ 中的三个方向。实因子维数为二和四的有限门例子见[附录 E.8.3.5](appendix-e-s08-s03-orbits-and-structure.md#rem-appe-three-cell-scalar-contrasts)。

三胞基矢的词序、对称部分与两种素数计数见[§30.11.3](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#rem-ch30-11-order-and-lyndon-counts)。

**重构定理所需的局域变换。** de la Torre、Masanes、Short 与 Müller（2012）在定理 1 中要求变换群含全部独立局域幺正变换，再在定理 2 中处理有可逆相互作用的局域量子理论。Masanes、Müller、Pérez-García 与 Augusiak（2014）的定理 1、2 同样要求两个球的局域变换群以直积嵌入。§30.11.3 的三胞模型只取共同转动与关系胞上的 $g(x)$。这两个 $\mathrm{SU}(2)$ 对易且交于单位元，合成六维群，三胞独立转动则需要九维。上述重构定理的局域变换条件在这里缺失。[de la Torre 等，定理 1、2](https://doi.org/10.1103/PhysRevLett.109.090403) · [Masanes 等，定理 1、2](https://doi.org/10.1063/1.4903510)

**乘积检验允许的两种态空间（手工推导）。** 记 $\Gamma=(\lvert000\rangle+\lvert111\rangle)/\sqrt2$。它在对称扇区，$g(x)$ 在该扇区恒等，共同转动把乘积态送到乘积态。故 $\Gamma$ 与任一乘积射线在六维群下的像的平方重叠至多 $1/2$，由第一胞对其余两胞的施密特系数即得。取这些投影的凸包时，$\Gamma$ 的投影在凸包之外。若改为要求迹一厄米算符在同一组投影检验上取非负值，则 $[I-2\lvert\Gamma\rangle\langle\Gamma\rvert]/6$ 也通过，尽管它在 $\Gamma$ 方向的特征值为 $-1/6$。每个检验都属于某个变换后的乘积正交基，所以这些非负读数在迹一条件下也至多为一。两种选法都允许全部乘积态并在共同转动和 $g(x)$ 下封闭。

每胞四个算符方向给出 $4^L$ 个张量积坐标，其中包括迹方向。细面数等于这个维数还需指定哪些读数是局域检验的乘积，才构成上面所用的局域层析。在泡利串坐标上给每格相同权重指定的是配对 $\operatorname{Tr}(AB)/2^L$。
:::

::: {.remark #rem-ch39-axiom-omega-systems-of-other-dimensions title="其他维数的系统"}
**往返封闭的子集（手工推导）。** 在单位球面上取闭子集，并要求它对往返反射 $s_x(w) = 2\operatorname{Re}\langle x, w\rangle x - w$ 封闭，其中 $\operatorname{Re}\langle\cdot,\cdot\rangle$ 是实内积，复空间中即埃尔米特积的实部：连通且多于一点的这类子集恰是大子球面 $S(U)$（设 $A$ 是这样的子集，$x,y\in A$。$s_ys_x$ 在 $\operatorname{span}(x,y)$ 中转过两倍夹角；夹角与 $\pi$ 之比为无理数时，反复作用取极限，过 $x,y$ 的整个大圆都在 $A$ 中。由连通性，$y$ 的任意近处都有 $A$ 中的点与 $y$ 成这样的夹角，过它们的大圆因而在 $A$ 中；若 $x,y$ 不正交，$\operatorname{Re}\langle x,\cdot\rangle$ 在这个大圆上 $y$ 的附近不恒定，故 $y$ 是与 $x$ 成无理夹角的点的极限，过 $x,y$ 的大圆也在 $A$ 中。把不正交的两点相连，每个连锁类都是开的，由连通性只有一类；链 $x,z_1,z_2,y$ 可在过 $z_1,z_2$ 的大圆上取一点与 $x,y$ 都不正交而缩短；若 $x$ 与 $y$ 正交而 $z$ 与二者都不正交，过 $x,z$ 的大圆上趋于 $x$ 的点与 $y$ 不正交，取极限仍得过 $x,y$ 的大圆。于是 $A$ 含过其任意两点的大圆，又是闭集，所以是大子球面）；去掉连通，还会出现有限的根系；给这样的子集补上每点的对径点，它仍对往返反射封闭，补全后的全部情形见 [@rem-ch39-round-trip-root-systems-or-spheres]。若它在每个整体相位（时钟）下都不变，则无需连通，也无需拓扑闭：这类往返封闭的子集恰是一族两两正交的非零复子空间的单位球面之并，分解唯一；它非空且连通，当且仅当只有一个球面。因此在 $N$ 个结构的寄存器 $(\mathbb{C}^2)^{\otimes N}$ 中（复合系统的输入见 [@rem-ch39-axiom-omega-one-clock-for-composites]），非空、连通、时钟不变、往返封闭的子结构恰是复子空间的单位球面，从 $1$ 到 $2^N$ 的每个复维数都出现。子结构继承权重 $\lvert\langle u, v\rangle\rvert^2$，极大正交族是子空间的正交基，归一性成立；二元性只在复维数为 $2$ 时成立；维数不小于 $3$ 时，满足归一性的非负权重唯一（A. M. Gleason, *J. Math. Mech.* **6**, 885–893, 1957，文献结果；其中复维数 $N \ge 3$ 上非负、归一、两两正交投影可加的测度唯一表为 $p(P) = \operatorname{Re}\operatorname{Tr}(\rho P)$ 一步由 [`gleason_representation`](lean:D5/S3/Quantum/GleasonComplexRepresentation.Gleason.ProjectionPackage.gleason_representation) 经 Lean 内核锁定；由极大正交族上的归一权重得到投影可加测度，只需把同一投影值域的两组标准正交基用补空间的同一组基补全，再比较两个归一式；这一步，以及由 $w(u, u) = 1$ 定出 $\rho = \lvert u\rangle\langle u\rvert$，都是手工推导）。$N$ 个副本中在全部交换下不变的扇区维数为 $N + 1$，在集体左迁移下是自旋 $\frac{N}{2}$ 的不可约表示。

**正交球面分解的证明（手工推导）。** 设 $A$ 是复内积空间中的单位向量集，空间不必完备，内积对第二变元线性，$A$ 在全部整体相位与全部 $s_a$（$a\in A$）下封闭。对 $\lvert z\rvert=1$，$s_{za}s_a$ 把沿 $a$ 的分量乘以 $z^2$ 并固定 $a^\perp$，所以 $A$ 在绕 $a$ 的全部相位门下不变。先证：若 $a,b\in A$ 线性无关且不正交，则 $\operatorname{span}(a,b)$ 的单位球面含于 $A$。考察这个二维空间的布洛赫球面，令 $B$ 为 $A$ 中射线对应的点集，它在绕其每一点的全部旋转下不变。设 $a,b$ 对应 $p,q$，角距为 $\phi\in(0,\pi)$，$\rho=2\min(\phi,\pi-\phi)$。$q$ 绕 $p$ 所转圆周上的点到 $q$ 的距离取遍 $[0,\rho]$，再绕 $q$ 旋转，便知以 $q$ 为心、$\rho$ 为半径的闭球在 $B$ 中。对该球中任一点 $m$，$q$ 与 $m$ 的中点在 $B$ 中，绕它半转把 $q$ 送到 $m$，把 $p$ 送到 $B$ 中与 $m$ 角距仍为 $\phi$ 的点，故以 $m$ 为心、同一半径的闭球也在 $B$ 中。有限步后 $B$ 即整个球面。

对 $a,b\in A$，若 $\operatorname{span}(a,b)$ 的单位球面含于 $A$，记 $a\approx b$。这个关系传递：设 $x\approx u\approx w$ 且三者线性无关，其余情形显然。取单位向量 $f_1\in\operatorname{span}(x,u)$、$f_2\in\operatorname{span}(u,w)$，都与 $u$ 正交。对张成空间中的单位向量 $y=\alpha u+\beta f_1+\gamma f_2$，写 $y=y_1+y_2$，$y_1=(\alpha-t)u+\beta f_1$，$y_2=tu+\gamma f_2$。$\lvert t\rvert$ 充分大时 $\langle y_1,y_2\rangle\ne0$，归一化的 $y_1,y_2$ 都在 $A$ 中，由上一段或整体相位得 $y\in A$。$a\approx b$ 时，$\operatorname{span}(a,b)$ 中的单位向量都与 $a$ 等价，于是每个等价类是一个复子空间的单位球面，不同类由上一段互相正交。反过来，对两两正交的子空间，$s_a$ 在 $a$ 所在的球面内保持该球面，把其他球面上的 $b$ 送到 $-b$，所以球面之并满足条件。不同球面之间的距离为 $\sqrt2$，每个球面自身连通，它们就是 $A$ 的连通分支，分解因而唯一。$s_x$ 中的实部不能省去：$\mathbb C^2$ 中过 $(1,0)$ 与 $(-\frac12,\pm\frac{\sqrt3}{2})$ 的三个相位圆，在全部整体相位与 $w\mapsto2\langle x,w\rangle x-w$ 下不变，却不两两正交。

**用布洛赫方向表示高维纯态（文献结果）。** 令 $d\ge2$、$n=d-1$，选定酉同构 $\mathbb C^d\simeq\operatorname{Sym}^n(\mathbb C^2)$。在这个对称张量空间中，一条射线可用一个非零的 $n$ 次二元齐次多项式表示，整体非零因子无关。这样的多项式在复数上唯一分解为 $n$ 个线性因子，次序和各因子的非零倍数无关。每个因子给出复射影直线上的一点，也就是一个布洛赫方向。用根表示时重根须计重，射影直线也包含无穷远点。于是 $n$ 个无序方向恰好确定原来的射线。例如 $d=3$ 时，两因子对应的张量为 $(u\otimes v+v\otimes u)/2$，交换两方向得到同一条射线。集体 $\mathrm{SU}(2)$ 同时刚性旋转所有方向。对于 $d>2$，一般的 $\mathrm{U}(d)$ 演化还能改变方向间的夹角。要把这些方向解释为可独立操控的物理部分，还须给出相应的制备、控制和读出。[Majorana 表示](https://doi.org/10.1007/s11128-011-0280-8)

**用两个未知量子比特制备三能级纯态（手工推导）。** 两路输入各提供一份未知纯态，单位向量分别为 $u,v$。对两比特做一次投影测量，记录它们落在对称扇区还是反对称扇区。令 $S$ 交换两路，$P=(I+S)/2$ 是对称投影。采用 Lüders 仪器，成功分支将输入密度矩阵 $\rho$ 映为未归一的 $P\rho P$。对称结果标记成功，此时输出为 $P(u\otimes v)/\sqrt p$，即上段两方向所表示的三能级纯态。一次成功的概率为

$$
p=\|P(u\otimes v)\|^2=\frac{1+\lvert\langle u,v\rangle\rvert^2}{2}.
$$

两态正交时成功率为 $1/2$，表示同一条射线时为 $1$。仪器对所有方向使用同一测量。若另给两个方向的经典描述，就可以据此直接制备目标态。[Barnett、Chefles 与 Jex，*Comparison of two unknown pure quantum states*（2003），式 (1)–(2)](https://doi.org/10.1016/S0375-9601(02)01602-X)

为什么一个固定量子信道无法让每组未知输入都确定性成功？取 $\lvert01\rangle$ 和 $\lvert+\rangle\otimes\lvert-\rangle$，其中 $\lvert\pm\rangle=(\lvert0\rangle\pm\lvert1\rangle)/\sqrt2$。这两组输入的内积绝对值为 $1/2$，而目标态分别为 $(\lvert01\rangle+\lvert10\rangle)/\sqrt2$ 和 $(\lvert00\rangle-\lvert11\rangle)/\sqrt2$，彼此正交。若这样的信道存在，测量输出就能完美区分这两个非正交输入。对所有输入都要求成功时精确输出目标的仪器，上式也给出每组输入可达到的最大成功率：成功分支的每个克劳斯算符 $K_r$ 在一切 $u\otimes v$ 上都与 $P(u\otimes v)$ 成比例；固定 $u$ 时 $P(u\otimes\cdot)$ 是单射，线性迫使比例系数与 $v$ 无关，同理与 $u$ 无关，所以 $K_r=c_rP$，而 $\sum_rK_r^\dagger K_r\le I$ 给出 $\sum_r\lvert c_r\rvert^2\le1$，成功率至多为 $p$。

**三路与四路输入。** 同一测量可用于 $n$ 路输入。设 $u_1,\ldots,u_n\in\mathbb C^2$ 为单位向量，$P_n$ 是交换各路的全部 $n!$ 个置换算符的平均，即对称投影，$G_{ij}=\langle u_i,u_j\rangle$ 是格拉姆矩阵。展开 $P_n$ 得成功概率 $p_n=\|P_n(u_1\otimes\cdots\otimes u_n)\|^2=\operatorname{perm}(G)/n!$，其中 $\operatorname{perm}$ 是积和式（手工推导；同一公式见 A. Chefles、E. Andersson 与 I. Jex，“Unambiguous comparison of the states of multiple quantum systems”，*J. Phys. A* **37**, 7315, 2004，式 (4.10)，[arXiv:quant-ph/0402125v4](https://arxiv.org/abs/quant-ph/0402125v4)）。记 $\mathbf{r}_i$ 为 $u_i$ 的布洛赫向量，三路与四路时（[`permanent_gram_three`](lean:D5/S3/Quantum/PureState/RankTwoGramPermanentFour.permanent_gram_three)、[`permanent_gram_four`](lean:D5/S3/Quantum/PureState/RankTwoGramPermanentFour.permanent_gram_four)）

$$
\begin{aligned}
p_3 &= \frac{\operatorname{perm}(G)}{3!} = \frac14 + \frac{\lvert\mathbf{r}_1+\mathbf{r}_2+\mathbf{r}_3\rvert^2}{12}, \qquad
p_4 = \frac{\operatorname{perm}(G)}{4!} = \frac{5}{16}\Bigl(1+\frac{Q}{3}+\frac{T}{15}\Bigr), \\
Q &= \sum_{i<j}\mathbf{r}_i\cdot\mathbf{r}_j, \qquad
T = (\mathbf{r}_1\cdot\mathbf{r}_2)(\mathbf{r}_3\cdot\mathbf{r}_4)+(\mathbf{r}_1\cdot\mathbf{r}_3)(\mathbf{r}_2\cdot\mathbf{r}_4)+(\mathbf{r}_1\cdot\mathbf{r}_4)(\mathbf{r}_2\cdot\mathbf{r}_3)
\end{aligned}
$$

四路的成功概率总满足 $p_4\ge\frac19$，即 $\operatorname{perm}(G)\ge\frac83$，等号当且仅当 $\lvert\langle u_i,u_j\rangle\rvert^2=\frac13$ 对一切 $i\ne j$ 成立；记 $s=\lvert\mathbf{r}_1+\mathbf{r}_2+\mathbf{r}_3+\mathbf{r}_4\rvert^2$，还有更强的 $p_4\ge\frac19+\frac{s}{36}+\frac{s^2}{576}$（[`permanent_gram_four_ge`](lean:D5/S3/Quantum/PureState/RankTwoGramPermanentFour.permanent_gram_four_ge)）。最小值 $\frac19$ 能取到（[`isLeast_permanent_gram_four`](lean:D5/S3/Quantum/PureState/RankTwoGramPermanentFour.isLeast_permanent_gram_four)）。由 $\lvert\langle u_i,u_j\rangle\rvert^2=(1+\mathbf{r}_i\cdot\mathbf{r}_j)/2$，等号条件就是 $\mathbf{r}_i\cdot\mathbf{r}_j=-\frac13$，四个布洛赫方向构成正四面体（手工推导）。由 $p_3$ 的公式，三路的最小值是 $\frac14$，恰在 $\mathbf{r}_1+\mathbf{r}_2+\mathbf{r}_3=0$ 时取到，即三个布洛赫方向在一个大圆上两两相隔 $120^\circ$（手工推导）。H. Hedenmalm 与 S.-Y. Xie（“Exponential Green energies, quantization, and minimizers on compact Riemann surfaces”，[arXiv:2610.15004v2](https://arxiv.org/abs/2610.15004v2)，2026）的定理 6.3.2 以能量的形式给出同一结果：该能量等于 $\frac{e^3}{4}p_3$，最小值为 $\frac{e^3}{16}$；该文注 6.4.3 把 $\frac19$ 列为四路的候选值，问题 6.3.6 提出它是否为全局最小（文献结果）。

**把子结构称作系统（模型设定）。** 把这样的子结构当作一个系统（只在其中制备构型，完备检验是其中的极大正交族，操作是宿主中保持该子空间的操作），是另加的输入 [Sub]。重构文献中有对应的子空间公理：L. Hardy 的公理 3（[arXiv:quant-ph/0101012](https://arxiv.org/abs/quant-ph/0101012), 2001）、Ll. Masanes & M. P. Müller 的要求 3（*New J. Phys.* **13**, 063001, 2011）、B. Dakić & Č. Brukner 的公理 1（in *Deep Beauty*, ed. H. Halvorson, Cambridge Univ. Press, 2011, pp. 365–392；文献结果）。那些公理断言一个限制与另一个独立给定的系统等价；[Sub] 没有可比较的独立系统，直接把限制宣布为系统。母公理自身的模型在同构意义下仍然只有 $S^3$（[@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款）；$S^1$ 的迁移可交换，不满足法则 (III)；改以往返律与唯一触零点代替法则 (III) 时，连通流形上的连续解恰为 $S^1$ 与 $S^3$（[@rem-ch39-axiom-omega-round-trip-closing-law]）。
:::

“连通”两个字挡住了什么？又要预先给出多少乘积态，往返律才会把其余的态全部逼出来？

::: {.remark #rem-ch39-round-trip-root-systems-or-spheres title="往返封闭的态集合：根系、$E_8$ 的 240 根，或整个球面"}
**手工推导。** 设 $V$ 是有限维实内积空间，$S(V)$ 是它的单位球面；$\mathbb C^m$ 按 $\operatorname{Re}\langle\cdot,\cdot\rangle$ 看作 $\mathbb R^{2m}$，重叠、正交与张成都就这个实结构而言。称 $A\subseteq S(V)$ **往返封闭**，若它是闭集，$A=-A$，且对一切 $x,w\in A$ 有 $s_x(w)=2\langle x,w\rangle x-w\in A$。含一组态的最小往返封闭集，称为这组态**生成**的集合。把重叠不为零的两个态连边，所得的图连通时，称这组态**连成一片**。

1. **全部情形。** 往返封闭的非空集合恰是至多 $\dim V$ 块的并。各块所在的子空间两两正交，每一块或者是其子空间的整个单位球面，或者是该子空间上一个不可约有限反射群的根系（根取单位长，个数有限）。
2. **三个以上因子。** 设 $N\ge3$。给每个因子 $\mathbb C^2$ 一组连成一片且在实数上张成 $\mathbb C^2$ 的单位向量，各因子可以不同。全部乘积 $x_1\otimes\cdots\otimes x_N$ 就生成 $(\mathbb C^2)^{\otimes N}$ 的整个单位球面。每个因子四个向量已经够用，例如任意四个实线性无关、两两不正交的单位向量。
3. **两个因子。** 记 $T$ 为 $24$ 个向量 $i^a\omega\lvert0\rangle$、$i^a\omega\lvert1\rangle$、$\frac1{\sqrt2}(i^a\lvert0\rangle+i^b\lvert1\rangle)$，其中 $\omega=e^{i\pi/4}$，$a,b\in\{0,1,2,3\}$；它们落在布洛赫球三条坐标轴的六个端点上，每点四个相位。$N=2$ 时第 2 款的结论只有一种例外：两组态分别生成 $U_1T$ 与 $U_2T$，$U_1,U_2$ 是幺正矩阵。这时乘积态生成 $240$ 个向量，构成 $E_8$ 型根系，其中 $144$ 个是乘积态，$96$ 个最大纠缠；再添任何一个别的单位向量，就生成整个 $S^7$。
:::

先后作 $s_x$ 与 $s_y$，合起来是在 $x,y$ 的平面内转过二者夹角 $\theta$ 的两倍。$\theta/\pi$ 为无理数时，整个大圆都落进集合，再遇到与它既不正交、又不在其平面内的态，就继续长大，直到充满一个球面。有限的块归入有限反射群的分类（H. S. M. Coxeter, *Discrete groups generated by reflections*, *Ann. of Math.* **35**, 588–621, 1934，DOI [10.2307/1968753](https://doi.org/10.2307/1968753)，文献结果），第 2 款的一般情形、第 3 款的唯一例外与最后一句也用到它；无限的块也可由 M. L. Eaton 与 M. D. Perlman 的定理得到（*Generating $O(n)$ with reflections*, *Pacific J. Math.* **73**, 73–80, 1977，DOI [10.2140/pjm.1977.73.73](https://doi.org/10.2140/pjm.1977.73.73)，文献结果）。“连通”挡住的，就是这些有限的块，以及几块正交并列的情形。三个因子为什么够用？各因子取同一组态、且其中含下面三个态时，可以手算。取 $a=\lvert0\rangle$、$b=\frac1{\sqrt2}(\lvert0\rangle+\lvert1\rangle)$、$c=\frac1{\sqrt2}(\lvert0\rangle+i\lvert1\rangle)$，则

$$
\operatorname{Re}\langle a\otimes b\otimes c,\;b\otimes c\otimes a\rangle=\operatorname{Re}\bigl(\langle a,b\rangle\langle b,c\rangle\langle c,a\rangle\bigr)=\operatorname{Re}\Bigl(\tfrac1{\sqrt2}\cdot\tfrac{1+i}2\cdot\tfrac1{\sqrt2}\Bigr)=\tfrac14 .
$$

$a,b,c$ 各自换相位，这个数不变；而余弦为 $\frac14$ 的角不是 $\pi$ 的有理倍数，所以整个大圆被逼出，进而充满整个球面。两个因子凑不出这样的三项循环，相位便可以调得恰好：$T$ 的二重乘积之间只有 $0,\pm\frac12,\pm1$ 这几种重叠。[@rem-ch39-axiom-omega-composites-round-trip] 中的例子 $s_{\lvert00\rangle}(\lvert{+}{+}\rangle)$ 就是上述 $96$ 个最大纠缠态之一。

所以纠缠不必靠“全体乘积单位向量都是态”来逼出。在只带一个时钟的复张量积里，三个以上因子时，有限多个乘积态加上往返封闭就给出全部态。两个因子时，集合可以停在 $240$ 个态的有限世界；若再要求它在每个整体相位下不变，就只剩 $S^7$，因为那 $240$ 个向量只在 $\pm1,\pm i$ 下整体不变。第 2 款用到各组态的全部乘积：只给其中一部分时，每个 $N$ 都有张成全空间、连成一片却只生成有限集的例子。哪些部分乘积只生成有限集，有一条对任意一组态都适用的判据：态只有有限个，两两重叠的二倍都是代数整数，并且重叠矩阵的每个伽罗瓦共轭都是实半正定矩阵。对连成一片的每一片分别使用，不合格的一片生成其实张成的整个单位球面。若每个态都是第 3 款的 $T$ 中向量的乘积再乘 $e^{i\pi/4}$ 的幂，判据就是：没有两个态满足 $0<\lvert\operatorname{Re}\langle u,v\rangle\rvert<\frac12$。第 2 款的张成条件可以去掉：各组态都连成一片，其中至少三组不落在一条射线上时，全部乘积生成其实张成的整个单位球面。因子的复维数大于 $2$ 时也没有新的例外：两个因子的复维数都不小于 $2$ 且不全为 $2$，两组态各自连成一片并在实数上张成所在空间，全部乘积就生成整个单位球面。证明与两个因子时其余的有限情形见[附录 G.15](appendix-g.md#sec-appendix-g-round-trip-finiteness)（手工推导，其中两处清单是计算机辅助的证明）。还有两份清单这里没有给出（`OPEN`）：极大的有限部分乘积族（两个或三个 $T$ 中向量的乘积再乘 $e^{i\pi/4}$ 的幂除外：两个时有 $44$ 个，三个时有 $68175693$ 个，后者的分类见[附录 G.17](appendix-g-s17-stabilizer-product-families.md)，是计算机辅助的证明），以及某组态自己不连成一片时的有限情形（两个因子各取两个态的情形除外，附录 G.15 给出完整清单）。$E_8$ 与两比特稳定子态的联系是已知的（M. Ohta 与 K. Sakurai, *Extremal magic states from symmetric lattices*, *Quantum Inf. Process.* **25**, 318, 2026，DOI [10.1007/s11128-026-05337-4](https://doi.org/10.1007/s11128-026-05337-4)）；标准坐标下 $240$ 根的个数与反射封闭由 Lean 内核验证（[`e8Roots_card`](lean:D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e8Roots_card)、[`e8Roots_weyl_reflection_closed`](lean:D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e8Roots_weyl_reflection_closed)）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/8794161190543d4ca975fe93e49513d85768dbca/experiments/quantum-geometry/ch39-structure-theorems/round-trip-closed-state-sets-and-e8.md)

2. **公理二（可观测量公设）：切空间反自伴生成元 $90^\circ$ 翻转导出厄米算符与罗伯逊—薛定谔不确定性**：
   教科书第二公设规定：一切物理可观测量由自伴（厄米）线性算符 $\hat{A} = \hat{A}^\dagger$ 表示，算符本征值为实数测量刻度。在单位四元数模型上取定相容复结构后，反自伴切生成元乘以虚单位便翻成厄米算符，它们的李括号给出测不准关系的下界（手工推导，配以下所引 Lean 内核声明）：
   - **保正迁移锁定反自伴切生成元**：法则 (II) 要求沿任意切方向 $\mathbf{X} \in T_o\mathbb{T}_3 \cong \mathfrak{su}(2)$ 推进无穷小圆弧 $\exp(\epsilon\mathbf{X})$ 时保持复内积保真度不变，对 $\epsilon = 0$ 求导立得 $\mathbf{X}^\dagger + \mathbf{X} = 0 \implies \mathbf{X}^\dagger = -\mathbf{X}$（完备复内积空间上满足 $U_0 = I$、$U_{s+t} = U_sU_t$、$U_t^\dagger U_t = I$ 且在 $0$ 处按算子范数可微的单参数族，其导数 $G$ 使 $\hat{\mathbf{i}}\hbar G$ 自伴（$\hbar \ne 0$），由 [`calibrated_group`](lean:D5/S3/Quantum/Dynamics/CalibratedUnitaryGroup.calibrated_group) 锁定，见 [@thm-calibrated-unitary-group]；由此改写为 $G^\dagger = -G$ 是一行代数）；
   - **盲区翻回实轴成无迹厄米算符（配实标量零点平移张成全部厄米算符）**：纯虚反自伴生成元 $\mathbf{X} \in \mathfrak{su}(2)$ 指向 $90^\circ$ 盲区，本征值为纯虚数；观察者若要在自身实轴上将其变化率读作实数刻度，必须乘上正交虚单位 $\hat{\mathbf{i}}$ 将切向量旋转 $90^\circ$ 翻回实轴得到无迹厄米算符 $\hat{\mathbf{i}}\mathbf{X}$（再加上实标量零点偏置 $a_0 I_2,\; a_0 \in \mathbb{R}$ 即张成单比特全体厄米可观测量 $\hat{A} = a_0 I_2 + \hat{\mathbf{i}}\mathbf{X}$；每个 $2 \times 2$ 厄米矩阵 $M$ 都等于 $\frac{1}{2}\bigl(\operatorname{Re}\operatorname{Tr}M\, I_2 + \operatorname{bloch}(M)\cdot\boldsymbol{\sigma}\bigr)$，由 [`bloch_geometry_of_isHermitian`](lean:D5/S3/Quantum/Information/ActualPureQubitGeometry.bloch_geometry_of_isHermitian) 锁定）：

     $$
     \hat{A}_0 \;:=\; \hat{\mathbf{i}}\,\mathbf{X} \quad \Longrightarrow \quad \hat{A}_0^\dagger \;=\; (-\hat{\mathbf{i}})\bigl(\mathbf{X}^\dagger\bigr) \;=\; (-\hat{\mathbf{i}})(-\mathbf{X}) \;=\; \hat{A}_0;
     $$

   - **非交换切括号锁死不确定性下界与球面角盈几何诠释**：取 [§39.1.3](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-3) 单位三维球面 $S^3(1)$ 的标准正交反自伴切基 $\mathbf{X}_a = -\hat{\mathbf{i}}\hat{\sigma}_a$（满足 $[\mathbf{X}_1, \mathbf{X}_2] = 2\mathbf{X}_3$），乘以 $\hat{\mathbf{i}}$ 翻回实轴当场化作三枚泡利厄米算符 $(\hat{A}, \hat{B}, \hat{C}) = (\hat{\mathbf{i}}\mathbf{X}_1, \hat{\mathbf{i}}\mathbf{X}_2, \hat{\mathbf{i}}\mathbf{X}_3) = (\hat{\sigma}_x, \hat{\sigma}_y, \hat{\sigma}_z)$（其中 $\hat{\sigma}_x$ 与 $\hat{\sigma}_z$ 无共同非零本征矢由 [`pauli_observables_have_no_common_eigenvector`](lean:D5/S3/Quantum/QubitWitnesses.pauli_observables_have_no_common_eigenvector) 严格证出，并由可逆换位子 $[\hat{\sigma}_x,\hat{\sigma}_y]\psi = 2\hat{\mathbf{i}}\hat{\sigma}_z\psi = \mathbf{0} \implies \psi = \mathbf{0}$ 同步排除 $(\hat{\sigma}_x,\hat{\sigma}_y)$ 共同非零本征矢），其换位子不差毫厘地锁定因子 $2$ 并触发依赖于态的罗伯逊—薛定谔不确定性不等式（[`robertson_schrodinger`](lean:D5/S3/QuantumBounds/RobertsonSchrodinger.robertson_schrodinger)）：

     $$
     [\hat{A}, \hat{B}] \;=\; \hat{\mathbf{i}}^2[\mathbf{X}_1, \mathbf{X}_2] \;=\; -2\mathbf{X}_3 \;=\; 2\hat{\mathbf{i}}\,\hat{C} \quad \Longrightarrow \quad \Delta A \cdot \Delta B \;\ge\; \frac{1}{2}\bigl\lvert\langle\psi \mid [\hat{A}, \hat{B}] \mid \psi\rangle\bigr\rvert \;=\; \bigl\lvert\langle\psi \mid \hat{C} \mid \psi\rangle\bigr\rvert.
     $$

     算符层面上，无共同本征矢与态依赖不确定性下界直接由上述非零李括号成立（无界共轭位置与动量算子的定义域条件遵循[附录 E](appendix-e.md)）；而在几何模型直觉中，沿正卦限非退化有向球面回路 $(+\hat{\mathbf{z}} \to +\hat{\mathbf{x}} \to +\hat{\mathbf{y}} \to +\hat{\mathbf{z}})$ 等路径推进时，两根正交圆弧切生成元围出严格正的吉拉尔球面角盈（如该正卦限回路 $\Omega = \frac{\pi}{2} > 0$），形象对应单张平直观测切面无法同时零误差对角化两根互相垂直的弯曲自旋轴！

::: {.viz src="axiom-omega-five-qm-postulates-sandbox" preset="postulate2-hermitian-flip-uncertainty" height="500"}
盲区生成元翻成厄米轴与不确定性卡：反自伴切生成元 $\mathbf{X}$ 乘上 $\hat{\mathbf{i}}$ 转过 $90^\circ$ 化作实刻度厄米轴 $\hat{A}_0 = \hat{\mathbf{i}}\mathbf{X}$，在北极态 $\lvert 0\rangle$ 上横向标准差乘积 $\Delta\sigma_x \cdot \Delta\sigma_y = 1$ 精确贴住换位子下界（平衡交叉积反自伴、罗伯逊—薛定谔不等式与泡利无共本征矢均经 Lean 内核验证，球面角盈直觉属模型诠释）。
:::

## 39.3.2 公理三至公理五：往返玻恩—格里森—布施平方律、停机偏迹消解坍缩悖论与再生核张量纠缠 {#sec-ch39-26-2}

接下来审视量子力学最富争议的后三条公设——概率、坍缩与非定域纠缠：

1. **公理三（玻恩定则）：盲区规范不变往返投影、球面勾股完备与格里森—布施唯一性**：
   教科书第三公设规定：系统处于单位态 $\lvert\psi\rangle$ 时，在正交归一测量基 $\{\lvert\phi_k\rangle\}$ 上测得第 $k$ 分支的概率等于内积模平方 $\lvert\langle\phi_k\mid\psi\rangle\rvert^2$。在 $\mathrm{AXIOM}\text{-}\Omega$ 中，从 [§39.1.3](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-3) 的 $S^3(1)$ 母核 $\kappa_{S^3}(\psi, \phi) = \frac{1 + \operatorname{Re}\langle\phi\mid\psi\rangle}{2}$ 下沉到霍普夫商流形 $\mathbb{CP}^1 \cong S^2$，单向投影 $\langle\phi_k\mid\psi\rangle$ 仍带盲区相位，而对两态各自盲区纤维 $S^1$ 独立不变、对 $\psi$ 与 $\phi$ 各自二阶齐次（即关于秩一外积 $\lvert\psi\rangle\langle\psi\rvert$ 与 $\lvert\phi\rangle\langle\phi\rvert$ 双线性）、且满足同时幺正协变、重合归一 $\kappa_{\mathrm{ray}}([\psi],[\psi])=1$ 与**正交归零校准**（$\langle\phi\mid\psi\rangle = 0 \implies \kappa_{\mathrm{ray}}([\psi],[\phi]) = 0$，排除常数偏置混杂 $c\lVert\psi\rVert^2\lVert\phi\rVert^2 + (1-c)\lvert\langle\phi\mid\psi\rangle\rvert^2$）的双二次比较读数——锚定共同相位二阶齐次厄米表出（[`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem)）与秩一记录投影迹读数（[`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight)）——唯一锁定“待测态投向基准轴、基准轴再投回待测态”的**往返双投影射线核**（上述两条内核锚点分别给出厄米二次型表出与秩一迹读数，由所列条件推出唯一性的论证及下式布洛赫形式为手工推导：固定单位向量 $\phi$，写 $\psi=a\phi+\chi$、$\chi\perp\phi$，正交归零消去 $\chi$ 的二次项，固定 $\phi$ 而给 $\chi$ 乘任意相位的幺正变换消去交叉项，重合归一定出余下 $\lvert a\rvert^2$ 的系数为一，故读数为 $\lvert a\rvert^2=\lvert\langle\phi\mid\psi\rangle\rvert^2$；其中 $\theta_k \in [0, \pi]$ 为布洛赫球面测地夹角）：

   $$
   P(\phi_k \mid \psi) \;:=\; \kappa_{\mathrm{ray}}\bigl([\psi], [\phi_k]\bigr) \;=\; \bigl\lvert\langle\phi_k \mid \psi\rangle\bigr\rvert^2 \;=\; \operatorname{Tr}\bigl(\lvert\phi_k\rangle\langle\phi_k\rvert\,\lvert\psi\rangle\langle\psi\rvert\bigr) \;=\; \frac{1 + \mathbf{r}_\psi \cdot \mathbf{r}_{\phi_k}}{2} \;=\; \cos^2\!\left(\frac{\theta_k}{2}\right).
   $$

   在布洛赫球面上，正交测量基恰为直径两端的对径点（$\theta_2 = \pi - \theta_1$），两路读数恒满足**球面勾股完备守恒** $\cos^2\frac{\theta_1}{2} + \cos^2\frac{\pi - \theta_1}{2} = \cos^2\frac{\theta_1}{2} + \sin^2\frac{\theta_1}{2} \equiv 1$。更进一步，严格对齐[附录 E §E.5](appendix-e-s05-quantum-postulates.md#sec-appe-quantum) 的 `H5`（`T2`）非上下文概率可加性桥梁（注意单比特复希尔伯特维数 $d = 2$ 若仅要求尖锐正交基可加性会容许光滑奇三次反例 $\frac{1}{2}(1+r_z^3)$，见 [@ex-appe-qubit-cubic-and-tomography]）：
   - 在任意有限指标类型 $d$（$d \ge 1$，含单比特 $d = 2$）上，对全体正算子效应 $0 \le E \le I$ 施加非负、和不超过单位时有限可加（$E + F \le I \implies p(E + F) = p(E) + p(F)$，`T2`）与单位归一条件，**有限维布施定理**（[`effect_density_representation`](lean:D5/S3/Quantum/Foundation/EffectProbabilityExtension.effect_density_representation)）证明任意效应概率分配唯一表为密度矩阵迹公式 $p(E) = \operatorname{Tr}(\hat{\rho} E)$；
   - 当复希尔伯特空间维数 $N \ge 3$（例如双场耦合四维复空间 $N = 2^2 = 4 \ge 3$，切勿与单场实流形维数 $\dim_{\mathbb{R}}\mathbb{T}_3 = 3$ 混同）时，在非负性（$0 \le p(\hat{\Pi})$）、单位归一（$p(I) = 1$）与两两正交星投影可加性（`T2`）下，**有限复投影格里森定理**（[`gleason_representation`](lean:D5/S3/Quantum/GleasonComplexRepresentation.Gleason.ProjectionPackage.gleason_representation)）同样唯一锁死 $p(\hat{\Pi}) = \operatorname{Re}\operatorname{Tr}(\hat{\rho}\hat{\Pi})$！

::: {.viz src="axiom-omega-five-qm-postulates-sandbox" preset="postulate3-roundtrip-born-gleason-busch" height="500"}
往返读数、三叉戟与三次假设卡：$60^\circ$ 纯态沿对径 $Z$ 基给出往返玻恩概率 $\frac{3}{4} + \frac{1}{4} = 1$，而在经线三叉戟效应测量上迹公式总和恒为 $1$，直接排除冲到 $\frac{5}{4}$ 的奇三次反例（秩一玻恩配对、格里森表示与布施效应表示均经 Lean 内核验证，三叉戟算例为精确数值核验）。
:::

**单次反射的二次律给出玻恩配对权重（手工推导）。** 在布洛赫球 $S^2$ 上，若 $f\ge0$ 且 $f(u)+f(-u)=1$，则 $0\le f\le1$，但仅凭这两条仍容许 $3x^2-2x^3$，其中 $x=(1+\langle v,u\rangle)/2$、$v$ 是固定纯态的布洛赫向量。下面再采用固定方向的二次平行四边形律。具体地，选单位向量 $\phi\in\mathbb C^2$ 代表 $v$，以 $u_\psi$ 表示非零 $\psi$ 的射线读数坐标，取 $g(\psi)=\|\psi\|^2 f(u_\psi)$、$g(0)=0$。约定复内积对第二个变量线性。要求 $f(v)=1$，$g$ 在 $s_\phi(\psi)=2\langle\phi,\psi\rangle\phi-\psi$ 下不变，且对 $w\perp\phi$ 有 $g(\phi+w)+g(\phi-w)=2g(\phi)+2g(w)$。对跖归一化给出 $g(w)=0$。写 $\psi=z\phi+w$，若 $z\ne0$，对 $w/z$ 应用上式，用反射不变性令左边两项相等，再用齐次性乘 $|z|^2$，得到 $g(\psi)=|z|^2$。若 $z=0$，结论已由 $g(w)=0$ 给出。因此 $2f(u)-1=\langle v,u\rangle$，径向延拓是 $\mathbb R^3$ 上的有界实线性泛函，因而连续。一般地，若加性映射 $A:\mathbb R^3\to\mathbb R$ 在 $S^2$ 上等于 $2f-1$，范数至多为 $2$ 的向量都可写成两个单位向量之和，故 $|A|\le2$ 在该球上成立。对正整数 $m$，若 $\|x\|\le 2/m$，则 $|A(x)|=|A(mx)|/m\le 2/m$，所以 $A$ 在原点连续。由加性先得有理齐次性，再由连续性得实齐次性，因此 $A$ 实线性。

2. **公理四（演化与坍缩统一律）：停机前流群测地流与停机刻幂等捏合加盲区偏迹消解测量悖论**：
   教科书最尖锐的裂痕横亘在连续可逆的薛定谔幺正演化与瞬间不可逆的投影坍缩之间。在 $\mathrm{AXIOM}\text{-}\Omega$ 的内部观察者模型下，观察者与仪器并非游离于量子律之外的外部经典裁判，而是网络中同构的另一座三元数概念场 $\mathbb{T}_3^{(\mathrm{obs})}$——“幺正演化”与“测量坍缩”只是同一条流群轨迹在**停机前**与**停机刻**的内外双重视角：
   - **停机前传播子流群测地线驱动薛定谔流**：当局部测地残差尚未落入停机精度时，在选定定常自伴哈密顿生成元 $\hat{H} = \hbar\nu_0\hat{\Omega}_{\mathrm{arc}}$（`T4` 动力学输入；无穷维空间配合 `H6` / `T2` 双侧满射可逆性、时间参数强连续性与斯通定理的经典文献结果；在完备复内积空间上，算子范数下 $0$ 处可微的幺正单参数群必为 $U_t = \exp(-\frac{\hat{\mathbf{i}}}{\hbar}t\hat{H})$，其中 $\hat{H} = \hat{\mathbf{i}}\hbar G$ 自伴、$G$ 为 $0$ 处导数，且满足算子形式的薛定谔方程 $\partial_t U_t = -\frac{\hat{\mathbf{i}}}{\hbar}\hat{H}U_t$，由 [`calibrated_group`](lean:D5/S3/Quantum/Dynamics/CalibratedUnitaryGroup.calibrated_group) 锁定）后，**幺正传播子旋子群** $U_t = \exp(-\frac{\hat{\mathbf{i}}}{\hbar}t\hat{H})$ 在算子群上沿法则 (I) 的流群自平行单参数测地线匀速推进 $U_{t+1} = [U_t, U_{t-1}, U_t]$（[§37.2](ch39-s23-least-action-geodesics-and-cosmos-ai-isomorphism.md)，手工推导），并在稠密定义域 $\lvert\psi\rangle \in \mathcal{D}(\hat{H})$ 上驱动一般态矢服从**薛定谔方程** $\hat{\mathbf{i}}\hbar\,\partial_t\lvert\psi\rangle = \hat{H}\lvert\psi\rangle$（其布洛赫纯态射线对等权赤道叠加态走出 $\mathbb{CP}^1$ 大圆测地线，对一般叠加态走出定纬度拉莫尔进动圆，对能量本征态则退化为定常不动射线，由 [`energy_eigenstate_stationary`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary) 锁定）；
   - **停机刻为幂等吕德斯捏合加盲区偏迹**：当被测场 $\psi$ 与观察者记录场 $o$ 经三元流群桥 $[x_\psi, y_{\mathrm{bridge}}, z_o]$ 耦合时，**联合全丛总态始终 $100\%$ 严格等距幺正演化，宇宙中从未发生过物理波包的断裂或毁灭**（开放信道的克劳斯和表示与联合空间等距算子扩张 $V^\dagger V = I$ 及左环境偏迹还原 $\operatorname{Tr}_E(V\hat{\rho}V^\dagger)$ 由施廷斯普林定理 [`channel_kraus_stinespring`](lean:D5/S3/Quantum/Entanglement/FiniteSectorPhysicalConstruction.channel_kraus_stinespring) 严格保证；在有限维初始化辅助环境纯态 $\lvert 0\rangle_E$ 上将矩形等距算子 $V$ 正交补全为方阵联合幺正算子 $U_{SE}$ 使 $V\hat{\rho}V^\dagger = U_{SE}(\hat{\rho}\otimes\lvert 0\rangle\langle 0\rvert_E)U_{SE}^\dagger$ 则由标准线性代数给出）。然而受限观察者为在有限主频节拍内锁死可重复且保持退化子空间内相对相位的最小扰动读数（满足[附录 E §E.5](appendix-e-s05-quantum-postulates.md#sec-appe-quantum) 的 `H6` / `T2` 可重复性与最小扰动条件以排除重置仪器反例），在模型自定停机精度 $r_t \le \varepsilon_{\mathrm{self}}$ 处按下一般有限记录幂等捏合键（$\Phi_{\mathrm{pinch}}^2 = \Phi_{\mathrm{pinch}}$，[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)），将全部跨记录块间副对角相干项 $\hat{\rho} - \Phi_{\mathrm{pinch}}(\hat{\rho})$ 旋转 $90^\circ$ 偏迹折入盲区环境尾流（单比特计算基捏合希尔伯特—施密特勾股恒等式由 [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) 锁定，一般有限记录测量自伴投影族 $\hat{\Pi}_j\hat{\Pi}_k = \delta_{jk}\hat{\Pi}_k$、$\sum_k \hat{\Pi}_k = I$ 上的同类勾股分解 $\lVert X\rVert_{\mathrm{HS}}^2 = \lVert\Phi_{\mathrm{pinch}}(X)\rVert_{\mathrm{HS}}^2 + \lVert X - \Phi_{\mathrm{pinch}}(X)\rVert_{\mathrm{HS}}^2$ 对一切方阵 $X$ 由 [`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection) 锁定；对分支概率 $p_k := \operatorname{Tr}(\hat{\rho}\hat{\Pi}_k) > 0$——纯态输入下 $p_k = \lVert\hat{\Pi}_k\lvert\psi\rangle\rVert^2$，秩一投影 $\hat{\Pi}_k = \lvert\phi_k\rangle\langle\phi_k\rvert$ 时特化为 $\kappa_{\mathrm{ray}}([\psi], [\phi_k])$——诱导归一化吕德斯后验态 $\hat{\rho}_k' = \hat{\Pi}_k\hat{\rho}\hat{\Pi}_k / p_k$ 及纯态分支矢 $\hat{\Pi}_k\lvert\psi\rangle / \sqrt{p_k}$；$p_k \ne 0$ 时 $\hat{\rho}_k'$ 半正定且迹为一由 [`conditionalState_isState`](lean:D5/S3/Observer/Conditioning.conditionalState_isState) 锁定，纯态形式与分支矢归一由直接计算得出）：

     $$
     \hat{\rho}_{\mathrm{total}} = V\hat{\rho}V^\dagger \;\xrightarrow{\;\operatorname{Tr}_{\mathrm{env}}\text{ / }\varepsilon_{\mathrm{self}}\;}\; \Phi_{\mathrm{pinch}}(\hat{\rho}) = \sum_k \hat{\Pi}_k\hat{\rho}\hat{\Pi}_k \;\xrightarrow{\;p_k = \operatorname{Tr}(\hat{\rho}\hat{\Pi}_k) > 0\;}\; \hat{\rho}_k' = \frac{\hat{\Pi}_k\hat{\rho}\hat{\Pi}_k}{p_k}\;\;\Bigl(\text{纯态 }\frac{\hat{\Pi}_k\lvert\psi\rangle}{\sqrt{p_k}}\Bigr).
     $$

     全域无坍缩保幺正，局域因停机偏迹见吕德斯条件更新（注：从系综捏合混态 $\sum_k \hat{\Pi}_k\hat{\rho}\hat{\Pi}_k$ 到单次实验具体分支 $k$ 的选支实现机制，严格对齐 [§34.8](ch34-s20-single-outcome-and-attractor-basins.md) 与开放问题 [@prob-ch34-single-outcome-realization]，洛伦兹协变坍缩与视界幺正性见开放问题 [@prob-appendix-d-time-horizon]）。

::: {.viz src="axiom-omega-five-qm-postulates-sandbox" preset="postulate4-unitary-halting-pinch" height="500"}
全局保范，局部停机捏合卡：联合等距扩张保持总纯度 $1$，而局部停机捏合将对角留存范数平方 $\frac{5}{8}$ 与折入盲区尾流的副对角相干质量 $\frac{3}{8}$ 勾股对齐为 $1$（本征定态、施廷斯普林扩张、一般记录幂等捏合与单比特勾股恒等式均经 Lean 内核验证，停机诠释属模型设定，单次选支实现保留为开放问题）。
:::

::: {.remark #rem-ch39-luders-ray-calibration title="怎样校准简并测量的吕德斯更新？"}
同一测量接连两次都读出相同结果，只能检验结果标签是否保留。随后可另选对简并子空间内部相干敏感的测量，检验前一次测量是否保留了这些相干。设仪器每次都使用同一组有限维完全正分支 $\mathcal I_a(\rho)=\sum_rK_{ar}\rho K_{ar}^\dagger$，输入与输出为同一系统。假定其效应已经独立标定为正交投影 $P_a=\sum_rK_{ar}^\dagger K_{ar}$，且 $\sum_aP_a=I$。分支迹 $\operatorname{Tr}\mathcal I_a(\rho)=\operatorname{Tr}(P_a\rho)$ 是已有的[有限 Kraus 仪器边缘定理](lean:D5/S3/Quantum/Measurement/FiniteKrausInstrumentBornMarginal.finite_kraus_instrument_born_marginal)。下面的校准另行检验输出态。

对每个非零投影 $P_a$，选其像空间的一组正交归一基 $e_1,\ldots,e_d$，逐个制备这些基态，并另行制备 $\phi=d^{-1/2}\sum_i e_i$。对每个输入单位向量 $v$，分支 $a$ 必然发生；随后用独立校准的投影 $|v\rangle\langle v|$ 检验输出，要求通过概率为一。对 $\operatorname{ker}P_a$ 中任一向量 $w$，$\sum_r\|K_{ar}w\|^2=\langle w,P_aw\rangle=0$，故所有 $K_{ar}$ 均在该核上消失。基态检验给出 $\sum_r\|(I-|e_i\rangle\langle e_i|)K_{ar}e_i\|^2=0$，所以 $K_{ar}e_i=c_{ri}e_i$。对 $\phi$ 的检验同样迫使 $K_{ar}\phi=c_r\phi$。把 [@thm-ch39-full-support-ray-calibration] 中的 $J$ 取为该块在系统空间中的包含映射，$T$ 取为 $K_{ar}$ 在块上的限制。由于 $\phi$ 的每个坐标非零，故 $c_{ri}=c_r$。因而 $K_{ar}=c_rP_a$ 且 $\sum_r|c_r|^2=1$，每个结果的未归一化更新正是 $\mathcal I_a(\rho)=P_a\rho P_a$。概率为 $\operatorname{Tr}(P_a\rho)>0$ 的分支除以其概率，得到条件态。一维块只需一个基态检验。

在 $d\ge2$ 的块中，漏掉叠加态检验的后果可直接读出。令 $E_i=|e_i\rangle\langle e_i|$，把该分支改为 $\rho\mapsto\sum_i E_i\rho E_i$。它具有同一效应 $P_a$，保留每个基态，也能以概率一重复读出原标签。对输入 $\phi$，其输出为 $P_a/d$，原射线存活概率降为 $1/d$。这些制备与读出给 [@rem-ch39-fifteen-arithmetic-probes] 中采用的吕德斯顺序测量提供了可操作的校准条件。

若可自由选择探针，$d\ge2$ 维块只需 $d$ 条射线。例如取 $e_1$ 及 $(e_1+e_j)/\sqrt2$（$2\le j\le d$）。以 $H_P$ 表示该块、$H$ 表示整个输入输出空间。把原射线存活率为一写在分支等距扩张 $V:H_P\to H\otimes E$ 中，即 $Vv_i=v_i\otimes a_i$，其中 $a_i$ 为环境单位向量。等距性给 $\langle v_i,v_j\rangle=\langle v_i,v_j\rangle\langle a_i,a_j\rangle$，故每对非正交探针都使用相同的环境向量。只要探针张满该块，且以非零内积连边所得的图连通，恒等更新就在整个块上成立。少于 $d$ 条探针时，未测的正交方向可获得任意相对相位。若图有多个连通分量，在各分量张成的正交子空间上也可分别施加相位。两种改变都能通过所有指定的射线检验。最小探针组在存活率恰为一时足够，有误差时却会损失精度。以 $d=2$ 为例，若只知 $e_1$ 与 $(e_1+e_2)/\sqrt2$ 的存活概率都不低于 $1-\delta$，则当 $\delta\to0$ 时，未测的 $e_2$ 的最大失败概率是 $4\sqrt\delta\,(1+o(1))$，块内纯态的最大失败概率是 $(1+\sqrt2)^2\sqrt\delta\,(1+o(1))$。再测 $e_2$ 这条看似多余的射线，三个失败概率都不超过 $\delta$ 就保证块内每个纯态的失败概率不超过 $9\delta$，常数 $9$ 不能再小（手工推导，见[附录 G.14](appendix-g.md#sec-appendix-g-ray-calibration)）。

对于第 39.2 节的五个四能级 Clifford 设置，各结果块的秩都是二。比较实际仪器与理想仪器时使用同一初态和同一组精确标定的 Clifford 投影效应。若每个块内两个基态和等权叠加的真实存活概率都至少为 $1-10^{-5}$，则任何三次测量的完整记录事件与理想吕德斯模型的概率差小于 $0.0114$。一般地，若这些存活概率都至少为 $1-\delta$，每次更新使块内纯态偏离的迹距离既不超过 $3\sqrt\delta$，也不超过 $\sqrt{3\delta}+18\delta$。最后一次测量之后的更新不进入记录，所以 $n$ 次测量的记录概率差至多为 $(n-1)(\sqrt{3\delta}+18\delta)$（手工推导，见[附录 G.14](appendix-g.md#sec-appendix-g-ray-calibration)）。实验应用还须估计校准概率的不确定度。

以第 39.2 节的五个实际算术节点为例，分别保留四种符号组合的转移概率 $p(b\mid i,a;j)=(1+abH_{ij})/2$，首测无偏，允许立即重复测量。若所有持续记忆均由被测系统承载，仪器固定、测量设置可自由选择，准确再现这些读数所需的最小复维数随效应的假设而变。效应若均为投影，立即重复确定就要求复维数至少为四。理由在于矩阵 $H=(H_{ij})$ 的秩。按第 39.2 节的有理函数论证，五个互异节点的归一化零点特征向量线性无关，这一论证同样适用于临界线上的节点，所以这里 $H$ 的秩为五，而复维数不超过三时，可重复的投影效应只能给出秩至多为三的 $H$。二维的情形由 [@rem-ch39-repeatable-settings-rank] 的秩界给出。三维中，每个设置 $j$ 恰有一个结果对应单独一条射线，取其单位向量 $w_j$。另一个结果之后的态 $\sigma_j$ 支撑在 $w_j^\perp$ 上，读数给出 $\langle w_i,\sigma_jw_i\rangle=1-\lvert\langle w_i,w_j\rangle\rvert^2$，已是这种态所能达到的最大值。因此只要某个 $w_i$ 与 $w_j$ 不共线，$\sigma_j$ 就是纯态，所有射线都落在它与 $w_j$ 张成的复平面内。此时 $H_{ij}$ 是带符号布洛赫向量的内积，秩至多为三；全部射线共线时秩为一（手工推导）。

取四维最大混态、Clifford 投影和吕德斯更新，可精确实现这些读数。在各结果块内另外去相干仍产生相同的五设置逐符号记录。若允许一般正算子值效应，复维数为三的可重复测量—制备仪器已能再现任意长度的完整记录，构造见 [@rem-ch39-repeatable-settings-rank] 第 1 款；二维给不出秩五，所以三是一般效应下的最小复维数。块内的射线校准可进一步检验实际采用的更新。这一维数比较使用逐符号读数。
:::

五个节点为什么恰好用到三个能级？一般地，$d$ 个能级最多容得下多少个彼此独立的可重复二值设置？

::: {.remark #rem-ch39-repeatable-settings-rank title="$d$ 个能级容得下多少个独立的可重复设置"}
**手工推导。** 设 $d\ge2$。系统的态空间是 $\mathbb C^d$，即有 $d$ 个能级。一个可重复设置由 $\mathbb C^d$ 上的厄米矩阵 $A$ 与两个态 $\sigma^\pm$ 组成，满足 $-I\le A\le I$ 与 $A\sigma^\pm=\pm\sigma^\pm$：效应为 $(I\pm A)/2$，不必是投影，得到 $\pm$ 后系统处于 $\sigma^\pm$。说一族设置 $(A_i,\sigma_i^\pm)$ **实现**了实矩阵 $H$，指 $\operatorname{Tr}(A_j\sigma_i^a)=aH_{ij}$ 对一切 $i,j$ 与 $a=\pm1$ 成立，即设置 $i$ 读出 $a$ 之后，设置 $j$ 读出 $b$ 的概率为 $(1+abH_{ij})/2$。独立设置的个数指 $H$ 的秩。

1. **一整张球面的设置。** 取单位向量 $e_1\in\mathbb C^d$，记 $F=e_1^\perp$。对 $z\in\mathbb R$、$u\in F$、$z^2+\lVert u\rVert^2=1$ 的点 $x=(z,u)$，令 $A_x=z(2\lvert e_1\rangle\langle e_1\rvert-I)+\lvert e_1\rangle\langle u\rvert+\lvert u\rangle\langle e_1\rvert$。$u\ne0$ 时，$\sigma_x^\pm$ 取 $A_x$ 在平面 $\operatorname{span}(e_1,u)$ 内的 $\pm1$ 本征态；$u=0$ 时，与 $z$ 同号的一个取 $\lvert e_1\rangle\langle e_1\rvert$，另一个取 $F$ 上任一态。这些都是可重复设置，从中任取有限个，它们实现的就是 $H_{ij}=\langle x_i,x_j\rangle=z_iz_j+\operatorname{Re}\langle u_i,u_j\rangle$。点 $x$ 跑遍 $\mathbb R^{2d-1}$ 的单位球面，所以对角元为一、秩至多 $2d-1$ 的每个实半正定矩阵，不论多少阶，都能在 $d$ 个能级上实现。
2. **最大的秩。** 在 $\mathbb C^d$ 上能实现的 $H$ 的最大秩 $M(d)$，对偶数 $d$ 是 $d^2-1$，对 $d=3$ 是 $6$，对奇数 $d\ge7$ 是 $d^2-2$，对 $d=5$ 是 $22$ 或 $23$。这些值（$d=5$ 时为 $22$）都由同样多个设置的正定 $H$ 取到。
3. **最少的能级。** 对角元为一、秩为 $n$ 的实半正定 $H$，所需的最少能级数在 $n\le3$ 时是 $2$，$n=4,5$ 时是 $3$，$n=6$ 时视 $H$ 而定：$H$ 满足下文的三圆条件时是 $3$（$H=I_6$ 就是一例），否则是 $4$；$n=7$ 时是 $4$。
:::

第 1 款靠一次抵消。$F$ 上的每个态 $\tau$ 都给出 $\operatorname{Tr}(A_x\tau)=-z$，恰好抵掉 $e_1$ 处的读数 $z$，所以从 $(\lvert e_1\rangle\langle e_1\rvert+\tau)/2$ 出发，每个设置的首测都无偏。三维时，在标准正交基 $e_1,e_2,e_3$ 中取 $x_1=(1,0)$ 与 $x_2=(\frac35,\frac45e_2)$，得

$$
A_{x_1}=\begin{pmatrix}1&0&0\\0&-1&0\\0&0&-1\end{pmatrix},\qquad A_{x_2}=\frac15\begin{pmatrix}3&4&0\\4&-3&0\\0&0&-3\end{pmatrix}.
$$

设置 $1$ 读出 $+$ 后系统处于 $e_1$，$A_{x_2}$ 的均值为 $\frac35$；读出 $-$ 后处于 $F$ 上的某个态，无论哪一个，均值都是 $-\frac35$。这就是 $H_{12}=\langle x_1,x_2\rangle=\frac35$，第三个本征值 $-\frac35$ 正为此而设。$S^4$ 上五个两两正交的点给出 $H=I_5$：四个设置是连接 $e_1$ 与 $e_2$、$e_1$ 与 $e_3$ 的非对角矩阵（各取实、虚两种），一个是 $A_{x_1}$。把 $A_{x_1}$ 换成连接 $e_2$ 与 $e_3$ 的两个非对角矩阵，就有六个，已到三维的上限。

上界来自计数。记 $Q_i=\sigma_i^++\sigma_i^-$，则 $\operatorname{Tr}(A_jQ_i)=0$，所以 $H$ 的秩至多为 $d^2$ 减去各 $Q_i$ 张成的实维数，不超过 $d^2-1$。制备—测量场景中的维数见证用的是同一个计数（J. Bowles, M. T. Quintino & N. Brunner, *Certifying the dimension of classical and quantum systems in a prepare-and-measure scenario with independent devices*, *Phys. Rev. Lett.* **112**, 140407, 2014，DOI [10.1103/PhysRevLett.112.140407](https://doi.org/10.1103/PhysRevLett.112.140407)，文献结果）。偶数维达到这个界：取 $\sigma_i^\pm=(I\pm A_i)/d$，其中 $A_i$ 是迹为零且 $A_i^2=I$ 的厄米矩阵，则每个 $Q_i=\frac2dI$，而这样的 $A_i$ 张成全部迹为零的厄米矩阵。奇数维至少再少一：各 $Q_i$ 不全相等时张成至少两维；全都等于一个 $Q$ 时，$Q$ 不能是 $\frac2dI$，否则 $A_j^2=I$ 而迹为零，奇数阶做不到；与别的 $Q$ 既对易又正交的 $A_j$ 至多张成 $(d-1)^2$ 维。三维的 $6$ 还要用到各 $Q_i$ 的具体形状。只允许投影效应时的维数判定见 A. Sohbi, D. Markham, J. Kim & M. T. Quintino, *Certifying dimension of quantum systems by sequential projective measurements*, *Quantum* **5**, 472, 2021，DOI [10.22331/q-2021-06-10-472](https://doi.org/10.22331/q-2021-06-10-472)（文献结果）。

所以“五”就是 $2\cdot3-1$：对角元为一、秩不超过五的实半正定 $H$ 都放得进三个能级。第 39.2 节的 $n$ 个互异节点（$s_j\ge\frac12$）给出正定的 $n$ 阶 $H$，七个节点因此必须有第四个能级，即使效应不是投影。秩为六时要看矩阵本身。在 $\mathbb R^3$ 中取三个线性无关的单位向量 $f_1,f_2,f_3$ 与归一化的对偶基 $h_1,h_2,h_3$，即满足 $h_k\perp f_l$（$l\ne k$）与 $\langle h_k,f_k\rangle>0$ 的单位向量。对每个 $k$，$\mathbb R^3\oplus\mathbb R^3$ 中的点 $(\cos\theta\,f_k,\sin\theta\,h_k)$ 画出一个圆，共三个圆。秩为六的 $H$ 放得进三个能级，当且仅当它是这样三个圆上若干点的格拉姆矩阵。三个向量的相互位置与六个角只有九个参数，六阶矩阵却有十五个自由元，所以六阶正定的 $H$ 几乎都要第四个能级（例外的测度为零）。例如六个设置两两之间的 $H_{ij}$ 都等于同一个 $\rho$（$-\frac15<\rho<1$）时，只有 $\rho=0$ 才放得进三个能级（手工推导，见[附录 I.12.4](appendix-i.md#sec-appendix-i-12-4)）。$M(5)$ 是 $22$ 还是 $23$，$n\ge8$ 时一般需要几个能级，都没有判定（`OPEN`）；$n\ge2$ 时 $\lceil\frac{n+1}2\rceil$ 个能级总是够用。若进一步要求 $H=I$，即任意两个不同的设置互不相关，以 $r(d)$ 记 $d$ 维系统最多能容纳的设置数，则 $r(3)=6$，$21\le r(5)\le22$，对每个奇数 $d\ge3$ 有 $d^2-\frac{d+3}2\le r(d)\le d^2-2$（其中上界 $d^2-2$ 见 [`uncorrelated_settings_card`](lean:D5/S3/Quantum/Instruments/UncorrelatedRepeatableSettings.uncorrelated_settings_card)，`LEAN ✓`；其余为手工推导，见[附录 I.12](appendix-i.md#sec-appendix-i-12)）；$r(5)$ 是 $21$ 还是 $22$，以及奇数 $d\ge7$ 时 $r(d)$ 的确切值，也没有判定。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/8794161190543d4ca975fe93e49513d85768dbca/experiments/quantum-geometry/ch39-structure-theorems/repeatable-binary-settings-rank.md)

::: {.theorem #thm-ch39-full-support-ray-calibration title="全支撑输入如何确定线性映射" lean="D5/S3/Quantum/Instruments/FullSupportRayCalibration.support_calibration"}
设 $V,W$ 是同一域上的线性空间，$(b_i)$ 是 $V$ 的一组有限基，$J,T:V\to W$ 都是线性映射且 $J$ 单射。若每个 $i$ 满足 $Tb_i=a_iJb_i$，则对任意 $u=\sum_i u_i b_i$ 及标量 $c$，$Tu=cJu$ 当且仅当对所有 $u_i\ne0$ 都有 $a_i=c$。若所有 $u_i$ 非零，则 $Tu=cJu$ 当且仅当 $T=cJ$。
:::

::: proof
按基展开 $u$，由 $J$ 的单射性化为逐坐标等式 $u_i a_i=c u_i$；全支撑时 $a_i=c$ 对全体指标成立，从而 $T=cJ$。完整证明由 Lean 内核检查。
:::

3. **公理五（复合系统张量积公设）：半双线性振幅乘积再生核与复局域层析生成张量空间，共享极小圆弧单态直抵齐雷尔松界 $2\sqrt{2}$**：
   教科书第五公设规定：可区分复合系统 $A + B$ 的态空间是复张量积 $\mathcal{H}_A \otimes_{\mathbb{C}} \mathcal{H}_B$ 而非直和（不可区分全同玻色/费米置换统计另循[附录 E §E.5](appendix-e-s05-quantum-postulates.md#sec-appe-quantum) 第 5 条的 `T3` 对称化桥梁）。在单位四元数模型上取定相容复结构，再设复振幅配对逐座相乘、复局域层析成立，多座三元数场并置再投影（[§32.3](ch39-s20-ternion-field-composition-and-hilbert-reprojection.md)）便给出这条规则：
   - **乘积再生核与复局域层析完备性**：在 `T3` 选定相容复结构后，两座三元数场的复振幅内积核乘积 $K_{\mathrm{amp}}\bigl((\psi_A, \psi_B), (\phi_A, \phi_B)\bigr) = \langle\phi_A\mid\psi_A\rangle\langle\phi_B\mid\psi_B\rangle$ 由阿隆沙因再生核希尔伯特空间乘积定理（Aronszajn 1950，文献结果）等距生成复张量积 $\mathcal{H}_A \otimes_{\mathbb{C}} \mathcal{H}_B$；下沉至盲区相位不变的可观测层，联合射线保真度相乘 $\kappa_{\mathrm{ray}}^{(AB)}\bigl(([\psi_A], [\psi_B]), ([\phi_A], [\phi_B])\bigr) = \lvert\langle\phi_A\mid\psi_A\rangle\rvert^2 \lvert\langle\phi_B\mid\psi_B\rangle\rvert^2 = \operatorname{Tr}\bigl((\hat{\rho}_A\otimes\hat{\rho}_B)(\hat{\sigma}_A\otimes\hat{\sigma}_B)\bigr)$ 的厄米算符张成实维数恰好满足平方乘法恒等式 $d_A^2 \cdot d_B^2 = (d_A d_B)^2$（对比实双比特 $3 \times 3 = 9 < 10$ 的局域层析破缺，见[附录 E](appendix-e.md) [@ex-appe-qubit-cubic-and-tomography]），配合 `H7`（`T2`）复局域层析极小性唯一锁死平直展开账本为 $\mathcal{H}_A \otimes_{\mathbb{C}} \mathcal{H}_B$（局域层析重构文献结果）！
   - **贝尔—CHSH 破界与齐雷尔松紧上界 $2\sqrt{2}$ 的圆弧曲率本质**：当两座三元数场共享总自旋为零的纠缠纯态时，局域单场偏迹缩回球心最大混态 $\frac{1}{2}I_2$（对称贝尔态 $\lvert\Phi^+\rangle$ 的七重性质由 [`bell_pure_state_has_maximally_mixed_marginal`](lean:D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal) 锁定；经 Bob 端局域泡利旋转 $-i\hat{\sigma}_y$ 即精确互译为全向反对称自旋单态 $\lvert\Psi^-\rangle = \frac{1}{\sqrt{2}}(\lvert 01\rangle - \lvert 10\rangle)$，关联张量 $T_{\Psi^-} = -I_3$）。两地观察者以相对夹角 $\theta_{AB}$ 切割该共享单态圆弧时，单对测量提供保留二阶弦弧矢高 $1 - \cos\theta_{AB}$ 的球面余弦关联 $E_{\Psi^-}(\theta_{AB}) = -\cos\theta_{AB}$，由此拼成的**四组测量设定 CHSH 关联组合**平滑越过平直多边形局域隐变量与可交换算符的经典上限 $2$（[`classical_chsh_abs_le_two`](lean:D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_abs_le_two)；对每组非负且归一的有限纤维权重，上限 $2$ 都由某个确定性局域模型取到，即 $2$ 恰为 $\lvert\mathrm{CHSH}\rvert$ 的最大值，[`classical_chsh_bound_is_exact`](lean:D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_bound_is_exact)；以及 [`chsh_square_eq_four_of_local_pair_commutes`](lean:D5/S3/QuantumBounds/LandauCommutingCollapse.chsh_square_eq_four_of_local_pair_commutes)），精确触及法则 (II) 格拉姆半正定矩阵所允许的最大球面曲率上界——**齐雷尔松界**（任意局域二元对合算符范数普适上界 $\lVert\hat{\mathcal{B}}_{\mathrm{CHSH}}\rVert \le 2\sqrt{2}$ 见 Cirel'son 1980 文献结果；标准 CHSH 见证算符在全体双比特量子态上的精确最大可达值 $2\sqrt{2}$ 由 [`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest) 锁定）：

     $$
     \bigl\lvert E(\theta_1, \theta_2) + E(\theta_1, \theta_2') + E(\theta_1', \theta_2) - E(\theta_1', \theta_2') \bigr\rvert_{\max} \;=\; 2\sqrt{2} \;\approx\; 2.82842712.
     $$

::: {.viz src="axiom-omega-five-qm-postulates-sandbox" preset="postulate5-rkhs-tensor-tsirelson" height="500"}
共享单态越过经典界 2 卡：两座三元数场共享零总自旋单态圆弧，单场边缘缩至球心 $\frac{1}{2}I_2$，而四组 $45^\circ$ 切角将圆弧余弦关联叠至齐雷尔松上界 $2\sqrt{2} > 2$（贝尔态最大混合边缘、经典纤维界、局域对易坍缩与标准见证齐雷尔松最大值均经 Lean 内核验证，再生核乘积与局域层析依据经典文献论证）。
:::

**可数比特射线的复合模型。** 在每个标记站点取一对单位射线代表，令 $r_k=|\langle a_k,b_k\rangle|$，$\theta_k=\arccos r_k$。比较有限前缀时，振幅模与玻恩保真度分别相乘。把这两种读数延展到尾积，可以得到一个精确的可数判据。

::: {.theorem #thm-ch39-countable-projective-tails title="正尾积与平方 Fubini–Study 角" lean="D5/S3/QuantumBounds/CountableRayTailProducts.exists_ray_tailProduct_pos_iff_summable_fsAngle_sq,D5/S3/QuantumBounds/CountableRayTailProducts.exists_ray_fidelityTail_pos_iff_summable_fsAngle_sq,D5/S3/QuantumBounds/CountableRayTailProducts.tailProduct_pos_iff"}
对复内积空间中的两列单位向量，总能找到振幅模尾积为正的起点，当且仅当 $\sum_k\theta_k^2$ 收敛。将振幅模替换为玻恩保真度 $r_k^2$，结论仍成立。固定起点 $s$ 后，振幅模尾积为正当且仅当平方角级数收敛，且从 $s$ 起的每个因子都非零。
:::

::: {.theorem #thm-ch39-countable-projective-gns title="典范乘积表示的射线判据" lean="D5/S3/Quantum/Analysis/ProductRaySectors/CountableProductRayGNS.product_ray_gns_dichotomy"}
给定两列标记比特射线，在由其逐站重叠构造的代数上取典范乘积态对。两者的 GNS 表示酉等价当且仅当 $\sum_k\theta_k^2$ 收敛。两表示不相交当且仅当该级数发散。
:::

例如，只在一处取正交射线，其余各处完全相同，则越过该处的任何尾积都等于一。若每一处都取同一个非零角，平方角之和发散。把可数模型接到折叠几何时，还需在所有有限切面上给出相容的站点嵌入、态制备和观测量。

::: {.remark #rem-ch39-axiom-omega-composites-round-trip title="复合系统中的往返律：纠缠被迫出现，仪器来自辅助系统，单次结果不由结构给出"}
**往返律延续到复合系统时纠缠被迫出现（手工推导）。** 以下三条都是模型假设：复合系统有一个只带单一时钟的核空间；选定相容的复时钟定向，并假设乘积构型的复振幅相乘，从而独立射线检验的概率相乘；复合系统也满足干涉律，即态集合含全体乘积单位向量，且对任意两态 $x, w$ 都有一个态 $s_x(w)$ 对一切乘积检验态 $y$ 满足 §39.1 的干涉律 $c(y, s_x w) + c(y, w) = 2c(w, x)\,c(y, x)$，这相当于一条受限的叠加原理。则 $s_x(w) = 2c(x, w)\,x - w$，全部单位向量都是态（乘积向量的集合连通、在整体相位下不变且张成 $V_N$，由 [@rem-ch39-axiom-omega-systems-of-other-dimensions] 的正交球面分解，从它们出发的往返封闭集只能是整个单位球面），纯态构成 $\mathbb{CP}^{2^N - 1}$，这些反射生成 $\mathrm{O}(V_N)$（$s_x$ 是关于直线 $\mathbb{R}x$ 的反射；有限维实内积空间中，一个线性等距属于全体直线反射 $w \mapsto 2\langle\hat{v}, w\rangle\hat{v} - w$ 生成的群，当且仅当维数为偶数或它的行列式为一，[`mem_closure_lineReflections_iff`](lean:D5/S3/Quantum/Algebra/Comparison/LineReflectionGeneration.mem_closure_lineReflections_iff)；$V_N \cong \mathbb{C}^{2^N}$ 的实维数 $2^{N+1}$ 是偶数，所以生成的群是整个 $\mathrm{O}(V_N)$），其中与复合时钟对易者构成 $\mathrm{U}(2^N)$：每个幺正变换都是往返反射的乘积。例：$N = 2$、$x = \lvert 00\rangle$、$w = \lvert{+}{+}\rangle$ 时 $s_x(w) = \frac{1}{2}(\lvert 00\rangle - \lvert 01\rangle - \lvert 10\rangle - \lvert 11\rangle)$，共生度为 $1$，即最大纠缠；逐分量反射给出乘积态 $\lvert{-}{-}\rangle$，而 $\kappa_2(w, \lvert{-}{-}\rangle) = \frac{1}{2} \ne \frac{1}{4} = c_2(w, x)^2$，违反往返律。$N \ge 3$ 时，第三条假设里的“含全体乘积单位向量”可以减弱为“是闭集，并含每个因子四个态的全部乘积”，这四个态如 [@rem-ch39-round-trip-root-systems-or-spheres] 第 2 款所取。反号不必另设：由该款，每个单位向量 $x$ 与 $-x$ 中至少有一个是态，取 $x\perp w$，就得到态 $s_x(w)=-w$。

**全锥保正的交叠成对读回锁定时钟定向。** 冻结声明 [`align_bits`](lean:D5/S3/Quantum/Foundation/TripleMatrixOrientation.PositiveMarginalMatrixComposition.TripleOrientation.align_bits) 取 $n\ge2$，以 $H_m$ 表示 $m\times m$ 厄米矩阵实向量空间。两个实双线性制备 $M:H_n\times H_n\to H_{n^2}$ 与 $L:H_{n^2}\times H_n\to H_{n^3}$ 各具张量标准型，即对输入按各自布尔位转置、作张量积，再作固定的幺正共轭。内层位为 $(\varepsilon,\delta)$，外层位为 $(\alpha,\beta)$，并要求各自的乘积输出张成其整个目标空间。两个实线性读回 $p_{13},p_{23}:H_{n^3}\to H_{n^2}$ 保持整个半正定锥，且对所有 $x,y,z\in H_n$ 有

$$
\begin{aligned}
p_{13}(L(M(x,y),z))&=\operatorname{tr}(y)M(x,z),\\
p_{23}(L(M(x,y),z))&=\operatorname{tr}(x)M(y,z).
\end{aligned}
$$

记 $t_1=\alpha\oplus\varepsilon$、$t_2=\alpha\oplus\delta$、$t_3=\beta$，其中 $\oplus$ 为布尔异或。声明给出三对 $t_i\oplus t_j$ 均等于 $\varepsilon\oplus\delta$，并推出 $\varepsilon\oplus\delta=0$、$t_1=t_3$、$t_2=t_3$。在上述单扇区复合模型中，若 $N\ge3$、每个因子复维数至少为 $2$，且连通的成对读回图上每条边都使用相容的零相对转置校准并在全锥保正，就能沿边传播该一致性（手工推导）。因为乘积厄米矩阵张成全空间，读回由乘积校准唯一决定。边的两端若异向，读回便含单侧转置，而它将贝尔投影送到交换算子的一半，在反对称向量上为负。同向可沿任意路径传递，只剩全局同时共轭的选择。

**两量子比特的有限校准（手工推导）。** 在固定参考坐标中，异向的目标是单侧转置 $\Gamma=T\otimes\mathrm{id}$，读回 $L$ 是实线性保迹映射。每侧取布洛赫向量为 $(\pm1,\pm1,\pm1)/\sqrt3$ 且三符号乘积为 $+1$ 的四个纯态。在十六个积态输入上，记目标投影 $P_{\bar x}\otimes P_y$ 的平均期望为 $p$，记 $(I-P_{\bar x})\otimes(I-P_y)$ 的平均期望为 $a$。令 $\Phi=(|00\rangle+|11\rangle)/\sqrt2$、$v=(|01\rangle-|10\rangle)/\sqrt2$。对十二种四面体旋转各取一个旋子代表 $W$，输入 $(I\otimes W)\Phi$，在输出上测量 $(I\otimes W)v$ 的投影。记这十二个期望的均值为 $b$。则 $p+a+2b/3=2/3$。

对输入的两侧独立施加四面体旋子 $U,V$，在输出撤销 $\bar U,V$，再对变换后的 $L$ 取平均。对平均映射复合 $\Gamma$ 后，它与普通局部共轭交换。每侧无迹泡利空间中，偶数翻号在三条轴上有互异的特征标，循环置换又能遍历三轴，所以无迹表示不可约。恒等项、两个局部无迹项及其张量积上的四个标量分别记作 $1,\beta,\chi,z$。设 $u=1-\beta-\chi+z$。四面体积态轨道是均匀的，于是 $a=u/4$、$p=(1+z)/2-u/4$。贝尔输入与输出测量都由同一个第二侧旋子 $VU^{\mathsf T}$ 变换。取 $J=i\sigma_2$，有 $U^{\mathsf T}J=J\bar U^{\mathsf T}$，且 $v$ 与 $(I\otimes J)\Phi$ 同射线。由 $U^{\mathsf T}=JU^{-1}J^{-1}$ 以及 $J$ 对应坐标半转，旋子的射影类在转置下封闭。固定 $U$ 后，均匀的 $V$ 也给出均匀的乘积。基准贝尔投影的偏转置等于交换算子的一半，故 $b=(1-3z)/4$。三式合并即得恒等式。积态输出为正且贝尔测量期望非负时，$p\le2/3$，故平均迹距离误差至少为 $1/3$。第一侧的协变转置信道 $X\mapsto(\operatorname{tr}(X)I+X^{\mathsf T})/3$ 在每个纯积态上达到 $1/3$。两侧改为 $d\ge2$ 维时，让两侧输入独立取自纯态 2-设计，$W$ 取自幺正 2-设计，取 $\Phi=d^{-1/2}\sum_j|jj\rangle$，并让 $b$ 改测 $(I\otimes W)\frac{I-F}{d(d-1)}(I\otimes W)^\dagger$，其中 $F$ 为交换算子；由 $\bar U\otimes V=(I\otimes VU^{\mathsf T})(\bar U\otimes\bar U)$ 及 $F$ 与 $\bar U\otimes\bar U$ 交换，同样的平均对每个线性映射 $L$ 给出 $p+\frac{a}{d-1}=\frac{t+(d-1)z}{d}$ 与 $b=\frac{t-(d+1)z}{d^2}$，从而 $p+\frac{a}{d-1}+\frac{d(d-1)}{d+1}b=\frac{2t}{d+1}$，其中 $t=\operatorname{tr}L(I/d^2)$，$L$ 不必保正或保迹（手工推导）。若 $L$ 保厄米、保迹且 $a,b\ge0$，平均迹距离误差便至少为 $\frac{d-1}{d+1}$，第一侧的 $X\mapsto(\operatorname{tr}(X)I+X^{\mathsf T})/(d+1)$ 在每个纯积态上达到它。这个信道在单个系统上也达到协变信道的最优转置保真度 $2/(d+1)$（文献结果，未在本书形式化）。[Buscemi、D'Ariano、Perinotti 与 Sacchi，*Optimal realization of the transposition maps*（2003），式 (14)–(16)](https://arxiv.org/abs/quant-ph/0304175v1) · [*Phys. Lett. A* **314**, 374–379](https://doi.org/10.1016/S0375-9601(03)00954-X)

**八种单门右旋的检测范围（手工推导）。** 八个原生右卦是移动所有三条坐标轴的带符号循环置换。令 $L=\Gamma\Lambda$，其中 $\Lambda$ 在泡利积基上对角作用。恒等项系数为 $1$，仅一因子无迹的项为 $3/4$，同指标 $\sigma_i\otimes\sigma_i$ 项为 $4/3$，异指标项为 $1/3$。这是实线性保迹映射。八个贝尔输入只含异指标的泡利关联，故输出为 $(1-1/3)I/4+\Gamma(P_{(I\otimes W)\Phi})/3$，谱为 $0,1/3,1/3,1/3$。积态可由两侧的偶数翻号归到共同顶点 $n=(1,1,1)/\sqrt3$。转置前的泡利关联系数矩阵对角为 $4/9$、非对角为 $1/9$，沿 $n$ 的特征值为 $2/3$，垂直平面内为 $1/3$。在以 $n$ 为第三轴的局部目标基中，输出对角为 $(19,2,2,1)/24$，首末坐标之间的非对角项为 $1/6$。该二阶主子式的行列式为 $3/576$，所以积态输出为正。减去目标投影后，谱为 $(-7,3,2,2)/24$。每个积态的误差都是 $7/24$，低于 $1/3$。

**这二十四项检验留下的最小误差（手工推导）。** 要求十六个积态输出与八个贝尔输出都半正定。在通过这些检验的全部实线性保迹映射中，十六个积态误差的最大值与平均值有同一个最小值 $\frac{\sqrt{145}-7}{18}\approx0.2801$，即 $27e^2+21e-8=0$ 的正根，比 $7/24$ 略小，仍低于 $1/3$。写 $L=\Gamma M$。两侧同时施加模坐标半转同类的四面体旋转，会置换十六个积态，也置换八个贝尔输入；对 $M$ 作相应平均，由凸性不增大最大误差和平均误差，平均后十六个误差相等。此时 $M$ 在泡利积基上对角，$\sigma_i\otimes I$、$I\otimes\sigma_i$ 的系数为 $\beta,\chi$，$\sigma_i\otimes\sigma_{i+k}$ 的系数为 $z_k$（指标模 $3$）。贝尔检验给出 $z_1,z_2\le1/3$，故 $\bar z=(z_1+z_2)/2\le1/3$。记 $\tau=(z_0+2\bar z)/3$、$m=(1+\tau)/2$。在上面的局部目标基中，输出的首末坐标构成对角为 $u,d=[1\pm(\beta+\chi)+\tau]/4$、非对角为 $h$ 的二阶块，其中 $u+d=m$，$|h|\ge(\tau-\bar z)/2\ge m-2/3$，其余两个对角元之和为 $1-m$。减去目标投影后，迹距离误差 $e\ge1-m$ 满足 $e(e+m-1)=d(1-m+d)+|h|^2$。若 $m\le2/3$，则 $e\ge1/3$。若 $m>2/3$，由 $d(m-d)\ge|h|^2\ge(m-2/3)^2$，$d$ 不小于方程 $D(m-D)=(m-2/3)^2$ 的较小根 $D$，前式右端便不小于 $D$。取 $e_0\ge1-m$ 使 $e_0(e_0+m-1)=D$，则 $e\ge e_0>0$。把 $D$ 代回，得到关于 $m$ 的二次方程，其判别式为 $e_0(1-e_0)(27e_0^2+21e_0-8)/9$。它须非负，故 $e_0<1$ 时 $27e_0^2+21e_0-8\ge0$，下界得证；$e_0\ge1$ 时下界显然。取 $z_1=z_2=1/3$、$z_0=(323-16\sqrt{145})/129$、$\beta=\chi=(8+2\sqrt{145})/43$ 即达到等号。

余下的四种旋转是恒等和三个坐标半转。对应的贝尔输入具有同指标关联，因而同一映射在四次见证测量上均给出 $-3/4$。两个互逆原生旋子给出恒等。将 $g=(1-i-j-k)/2$ 分别与 $(1-i-j+k)/2$、$(1+i-j-k)/2$、$(1-i+j-k)/2$ 相乘，其射影作用给出三个半转。如果能在第二个量子比特上相干地施加右旋，补齐的四种测试每种至多需要两次原生右旋。结论适用于上述经过校准的两量子比特模型。[带标签门的旋子读出](https://github.com/the-omega-institute/trureturing-books/blob/7600d666465de85cb2335ab7277d7f72d1c28274/books/omega-unification/zh/ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-labeled-gate-spinor)

**效应、仪器与完全正性来自辅助系统（手工推导）。** 把系统与处于态 $\alpha_0$ 的辅助系统联合，施加幺正 $U$，再对辅助系统做完备检验 $(a)$，令 $K_a\psi := (U(\psi \otimes \alpha_0))_a$（相对态）。则 $\sum_a K_a^\dagger K_a = \mathbf{1}$，结果 $a$ 的玻恩配对权重为 $\langle\psi, K_a^\dagger K_a\psi\rangle$，给定 $a$ 后的条件态为 $K_a\psi / \lVert K_a\psi\rVert$，$\rho \mapsto \sum_{a \in e} K_a\rho K_a^\dagger$ 完全正；反过来每个克劳斯族都可如此实现，于是所得效应恰为全体 $0 \le E \le \mathbf{1}$。玻恩配对权重的唯一性（手工推导）：设系统与辅助系统的复维数都不小于 $2$，系统与复合系统上的权重都是各自 $\beta$ 的非负函数，自身射线的权重为一。若添加处于态 $\alpha_0$ 的辅助系统不改变权重，且复合系统的每个完备投影检验上权重之和为一，则权重只能是 $\beta$。理由是：$\phi \otimes \alpha_0$ 与 $\psi \otimes \alpha_0$ 的 $\beta$ 等于 $\phi$ 与 $\psi$ 的 $\beta$，所以两个函数相同；复合系统的复维数至少为 $4$，按 [@rem-ch39-axiom-omega-readings-classification] 中的比较，这个函数可加且非负，从而线性。若不预设复合系统上的权重只依赖 $\beta$，则由格里森定理（A. M. Gleason, *J. Math. Mech.* **6**, 885–893, 1957，文献结果）得到同一结论。只对单个量子比特要求“依赖于射线对、完备投影检验上和为一、自身射线取一”时，$f(x) = 3x^2 - 2x^3$ 满足 $f(x) + f(1 - x) = 1$，也满足这三条条件。该反例说明三条条件本身不足以确定玻恩配对权重。本节用辅助系统扩张来实现可加的效应检验。对单个系统，上文的固定方向反射二次律给出另一条充分条件。

**单次结果与二元选择（手工推导；选支实现仍为开放问题）。** 取制备射线 $q$ 为 $(\lvert 0\rangle+\lvert 1\rangle)/\sqrt{2}$，以 $\lvert 0\rangle,\lvert 1\rangle$ 为检验。按本节的射线核与玻恩权重等式，两个结果的权重各为 $1/2$。泡利 $X$ 固定制备射线，并交换检验的两条射线。若规则的输入是制备射线与无序的检验射线集合，此变换固定整个输入。确定性协变规则选出的射线必须在交换下固定，但两个候选都被交换。这正是 [`no_equivariant_selector_of_common_fixed_symmetry`](lean:D5/S3/ConceptDynamics/Attribution/FixedSymmetrySelectorObstruction.no_equivariant_selector_of_common_fixed_symmetry) 的固定态障碍。

如果规则只读取有标签的权重 $(w,1-w)$，并要求交换标签时所选标签也随之交换，那么在任何对交换封闭的检验域上，确定性规则存在当且仅当该域排除 $w=1/2$。等权输入在交换下固定，两个标签都不固定。不等权时，选唯一权重较大的标签即可，这个选择随标签一起交换。按权重抽样所得的概率分布也与交换相容，各结果的概率就是其玻恩权重。由几何与动力学解释某一次实际试验为何出现该结果，仍是 [@prob-ch34-single-outcome-realization] 的开放问题。

**有限种子的二元校准（手工推导）。** 给定整数 $m\ge1$，在概率 $k/m$（$0\le k\le m$）上用同一份有限种子分布校准二元结果。令 $E_k$ 为返回标签 $1$ 的种子集合，要求 $\Pr(E_k)=k/m$。若 $E_0\subseteq E_1\subseteq\cdots\subseteq E_m$，每个差集 $E_{k+1}\setminus E_k$ 都有质量 $1/m$。这些差集两两不交，各自至少含一个正权重种子，所以至少需要 $m$ 个正权重种子。取等概率的种子 $i=0,\ldots,m-1$，以 $i<k$ 决定返回标签 $1$，即可达到下界。有理权重的阈值事件校准由 [`uniformThreshold_prefix`](lean:D5/S3/ConceptDynamics/CausalMoments/SharedThresholdResponseCoupling.uniformThreshold_prefix) 给出。交换二元标签时同时把 $k$ 换成 $m-k$、把 $i$ 换成 $m-1-i$，判定恰好翻转，种子分布保持不变。

去掉逐级嵌套，$m=5$ 时用权重分别为 $1/5,2/5,2/5$ 的三个种子 $a,b,c$ 即可。按 $k=0,\ldots,5$ 依次取 $\varnothing,\{a\},\{b\},\{a,b\},\{b,c\},\{a,b,c\}$，质量恰为 $k/5$。交换 $b,c$ 并固定 $a$，会把 $E_k$ 送到 $E_{5-k}$ 的补集。这里的种子分布是模型的附加输入。

**最小种子分布的权重约束（手工推导）。** 设分母为 $m$ 的完整二元网格由同一份种子分布恰好校准，并由一个固定的保权重对合实现逐点标签交换协变。奇数 $m$ 时，至少满足 $2^n\ge m+1$ 的种子预算 $n$ 可以达到。偶数 $m$ 时，至少满足 $3^r\ge m+1$ 的配对预算 $r$ 可以达到。两个达到性结论分别是 [`odd_support_budget_iff`](lean:D5/S3/ConceptDynamics/Attribution/CovariantGridSupport.odd_support_budget_iff)、[`even_support_budget_iff`](lean:D5/S3/ConceptDynamics/Attribution/CovariantGridSupport.even_support_budget_iff) 中充要条件的充分方向。这两个达到性结论给出最小支撑下的严格界 $m+1>2^{n-1}$ 与 $m+1>3^{r-1}$。把种子权重乘以 $m$，各事件的质量便是整数。奇数 $m$ 时，若最小支撑中有一个缩放权重不是整数，则对其余种子的每一种子集选择，加入或不加入这个种子的两种质量至多有一种是整数。$n$ 个种子因此至多给出 $2^{n-1}$ 个整数质量，达不到最小支撑所需的 $m+1$ 档。

偶数 $m$ 时，中点事件把种子分成 $r$ 对，每对等权。若某对的共同缩放权重为 $a$，且 $2a$ 不是整数，那么对其余各对的固定选择，加上 $0,a,2a$ 所得三个质量至多有一个是整数。这会把整数质量数限制在 $3^{r-1}$，同样达不到最小支撑所需的 $m+1$ 档。半整数确实可以出现。取 $m=4$，两对种子的权重分别为 $(1/8,1/8)$ 与 $(3/8,3/8)$。四分之一事件选第一对，二分之一事件每对选一个，四分之三事件选第二对。逐对交换满足协变，且三档内部概率与两个端点共需五个不同质量，一对至多给出三个。

一般的 $b$ 元数字情形由 [`exists_integral_multiple_of_capacity_gap`](lean:D5/S3/Combinatorics/SubsetSpectrum/IntegralDigitWeights.exists_integral_multiple_of_capacity_gap) 给出。奇数分母与偶数分母的网格分别取 $b=2$ 和 $b=3$。

:::

对于有限结果的检验，判据是每组权重中是否有某个允许选择的标签，其权重只出现一次。设检验域在标签置换下封闭，而且允许选择的标签随置换一起变换。这样的检验域上，确定性协变选择存在，当且仅当每个权重向量都有上述标签。如果所选标签的权重还出现在另一个标签上，交换这两个标签会固定权重向量，却改变所选标签，违反协变。反过来，可以从允许选择且权重只出现一次的标签中取权重最大者。这个标签唯一，也随置换一起变换。协变选择判据见 [`exists_equivariant_selector_iff`](lean:D5/S3/ConceptDynamics/Attribution/FiniteWeightSelector.exists_equivariant_selector_iff)。

例如权重为 $(2/5,2/5,1/5)$ 时，若三个标签均允许选择，就可以协变地选择 $1/5$ 对应的标签。若要求选最大权重，协变规则存在当且仅当每组权重的最大值只出现一次。这个例子有两个最大权重，相互交换仍得到同一权重向量。

连续性提出了另一个问题。有至少三个标签时，所有严格正、总和为一且含有唯一权重的向量构成一个路径连通的区域。证明先在严格正权重的锥内绕开有限多个子空间，再用除以权重总和把路径送到概率单纯形。每个要绕开的子空间都由同权关系给出，并且至少有两个独立的等式。一个连续规则若取值于离散标签，在整个区域上只能选同一个标签。标签置换可以移动它，所以该规则无法同时满足连续与协变。二元检验中，去掉等权点后，选择较大权重给出了连续的协变规则。路径连通性见 [`pathConnected_normalized_profiles`](lean:D5/S3/ConceptDynamics/Attribution/FiniteSimplexSelection.pathConnected_normalized_profiles)。

**无嵌套条件时的最小种子数（手工推导）。** 给定分母 $m\ge1$，对所有 $0\le k\le m$，用同一份有限种子分布和一族质量为 $k/m$ 的事件 $E_k$。要求有一个固定的保权重对合 $\sigma$，使 $s\in E_k$ 当且仅当 $\sigma(s)\notin E_{m-k}$。在这个条件下，奇数 $m$ 所需的最小种子数是满足 $m+1\le 2^n$ 的最小 $n$。偶数 $m$ 所需的最小种子数是 $2r$，其中 $r$ 是满足 $m+1\le 3^r$ 的最小整数。 两种预算的充要条件分别见 [`odd_support_budget_iff`](lean:D5/S3/ConceptDynamics/Attribution/CovariantGridSupport.odd_support_budget_iff), [`even_support_budget_iff`](lean:D5/S3/ConceptDynamics/Attribution/CovariantGridSupport.even_support_budget_iff)。

奇数情形中，$n$ 个种子至多提供 $2^n$ 个不同的事件质量。偶数情形中，中点事件 $E_{m/2}$ 从每个交换对中恰好取一个种子。对合没有固定点，每对的两个种子等权。每个事件只能从每对取零个、一个或两个种子，$r$ 对因此至多提供 $3^r$ 个不同的事件质量。

将种子权重放大 $m$ 倍即可构造达到下界的分布。奇数情形允许每个整数权重使用零次或一次。取二进制权重，将最后一项截到总和为 $m$。偶数情形允许每个整数权重使用零次、一次或两次。取三进制权重，将最后一项截到总和为 $m/2$，再把每项分给一对等权种子。两种构造中，若当前可表示 $0$ 到 $T$，新权重 $d\le T+1$，则由 $jd$ 平移所得的整数区间 $[jd,jd+T]$ 连续覆盖新的范围。这个选权重的步骤是 Bachet 砝码问题中的完备分拆。对低于中点的每档概率，先任选一个具有相应质量的事件。高于中点的事件由对合与补集决定。奇数情形取恒等对合，偶数情形取逐对交换，并在中点从每对取一个种子。

**含半整数配对权重时的最大网格（手工推导）。** 在一个分母为偶数的二元网格上，用同一份种子分布校准全部概率，并以一个保权重对合实现逐点协变。中点事件使种子两两配对。把种子权重乘以分母，设恰有 $h$ 对的共同权重是半整数但不是整数，其余 $t$ 对是整数。中点事件从每对各取一个种子，其缩放质量是整数，所以 $h$ 为偶数。

整数质量要求前 $h$ 对的占用数之和为偶数。各对的占用数属于 $\{0,1,2\}$。把前 $h$ 个占用数看作三进制数位，由于 $3$ 为奇数，编码值与各位和的奇偶性相同。$0$ 至 $3^h-1$ 中共有 $W=(3^h+1)/2$ 个偶数，后 $t$ 对另有 $3^t$ 种占用方式。因此分母至多为 $W3^t-1$。 对允许取有符号整数的缩放权重，奇偶性计数上界见 [`mixed_half_weights_bound`](lean:D5/S3/Combinatorics/SubsetSpectrum/HalfIntegerOccupancy.mixed_half_weights_bound)。

若 $h+t>0$，这个上界可以达到。前 $h$ 对取共同权重 $3^i/2$，其中 $0\le i<h$。它们可产生的整数质量覆盖 $0$ 至 $W-1$。后 $t$ 对取权重 $W3^j$，其中 $0\le j<t$，拼成相邻的长度 $W$ 的整数区间。两类种子总缩放质量为 $W3^t-1$。以这个总量归一，在中点每对选一个种子，低于中点的各档任选相应质量的事件，高于中点的事件由逐对交换与取补集决定。

**三结果网格的最小种子支撑（手工推导）。** 设 $q$ 为正整数。取完整网格 $(x,y,z)/(6q)$，其中三个坐标为非负整数，和为 $6q$。固定一份有限种子分布，要求各权重严格为正，并且置换三个标签时分布保持不变。确定性读出须复现各标签的概率，同时置换概率向量和种子时，读出的标签也按同一置换变化。最小支撑数为 $6r$，其中 $r$ 是满足 $4^r\ge 3q+1$ 的最小整数。给定支撑上限时的充要条件见 [`triple_grid_support_budget_iff`](lean:D5/S3/ConceptDynamics/Attribution/ThreeOutcomeGridSupport.triple_grid_support_budget_iff)。

在均匀分布处，三循环无法固定任何种子，因为读出的标签也必须固定。换位也无法固定种子。取被交换的两个标签各占一半、第三个标签权重为零的分布，固定种子会以正概率读出零权重标签。因此每个种子轨道都有六个元素，轨道内各元素等权。在 $(k,k,6q-2k)/(6q)$ 处，每个轨道内分给前两个标签的种子数相等，各只能取零至三。$r$ 个轨道最多给出 $4^r$ 种第一标签概率，而 $k=0,\ldots,3q$ 要求其中 $3q+1$ 种。

为达到下界，取 $r$ 个六元素轨道，置换群在每个轨道上按左乘作用。以 $1/(6q)$ 为单位，每个轨道内的种子取相同的整数权重。依次取轨道权重 $1,4,4^2,\ldots$，将最后一项截到轨道权重之和恰为 $q$。设某一步之前的轨道权重之和为 $T$，新权重为 $d$，则 $d\le 3T+1$。每种权重允许取零至三份，新一步的四个平移区间连续衔接，可实现的整数总量由 $0,\ldots,3T$ 扩到 $0,\ldots,3(T+d)$。对总和为 $6(T+d)$ 的任意三个非负整数目标，也可把每个目标除以 $d$ 后向下取整，得到三个容量。它们的和至少为六，否则三个目标之和至多为 $5d+3(d-1)<6(T+d)$。在这些容量内分完六个新种子，余量由旧轨道补齐。有限数字的表示条件见 [Rødseth，引理 3.1–3.2](https://cs.uwaterloo.ca/journals/JIS/VOL10/Rodseth/rodseth8.html)。

三个坐标互异时，直接使用以上分配。恰有两个坐标相等时，对应换位把每个六元素轨道拆成三对。按所需的数字选相应数量的对，每对给两个并列标签各分一个种子。其余各对的两个种子都给第三个标签。均匀分布处，把置换 $g$ 标记的种子分给 $g(1)$，每个标签刚好得到两个。对每条概率向量轨道选择一个代表，按置换把代表上的读出延拓到整个轨道。代表上的读出尊重其稳定子，故达到同一个向量的不同置换给出相同的规则。种子分布是该构造的输入。

**三结果最小支撑的权重分母（手工推导）。** 设 $q>0$，在分母为 $6q$ 的完整三结果概率网格上取最小支撑的种子分布。各权重严格为正，读出在所有标签置换下逐点协变。记六元素种子轨道数为 $r$。把种子权重乘以 $6q$，记第 $j$ 个轨道内的共同缩放权重为 $u_j$。并列坐标的概率向量要求所有整数层 $0,\ldots,3q$ 都能写成 $\sum_j d_j u_j$，其中 $d_j\in\{0,1,2,3\}$。最小支撑给出 $3q+1>4^{r-1}$。由[整数倍上界](lean:D5/S3/Combinatorics/SubsetSpectrum/IntegralDigitWeights.exists_integral_multiple_of_capacity_gap)，每个 $u_j$ 的既约分母属于 $\{1,2,3\}$。

由[混合分母排除定理](lean:D5/S3/Combinatorics/SubsetSpectrum/MixedDigitDenominators.no_mixed_denominators_of_capacity_gap)，既约分母 $2$ 与 $3$ 不能同时出现。若两个轨道的既约分母分别为 $2$ 和 $3$，记权重为 $a/2$ 和 $b/3$。固定其他轨道的数字。在同一类中将两个整数表示相减后乘六，可知第一个轨道的两个数字模 $2$ 相同，第二个轨道的两个数字模 $3$ 相同。这是因为 $3a$ 为奇数，而 $2b$ 不被三整除。在固定的同余类中，每个数字至多有两种取值。因此至多得到 $4^{r-2}\cdot4=4^{r-1}$ 个不同的整数质量，低于必须达到的数量。所以可以选同一个乘数 $1$、$2$ 或 $3$，使所有缩放权重都成为整数。

**多结果网格的整数块需求（手工推导）。** 设标签数为 $k\ge2$，网格分母为 $m>0$。对整数坐标之和为 $m$ 的概率向量，把坐标相等的标签归为一组。记第 $i$ 组的大小为 $s_i$，共同坐标为 $v_i$，并令 $H=\prod_i s_i!$。保持向量不变的置换构成阶为 $H$ 的子群。它把置换群的正则种子轨道拆成大小为 $H$ 的块。把一块等变地分给第 $i$ 组时，该组每个标签恰好收到 $H/s_i$ 个种子。如果各轨道权重都是 $1/(m(k-2)!)$ 的整数倍，第 $i$ 组需要的加权块数为 $(k-2)!s_i v_i/H$。

每个概率向量的这些需求都是整数，当且仅当 $k-1$ 整除 $m$。充分性由[稳定子块整除定理](lean:D5/S3/Combinatorics/Partitions/StabilizerFactorialDivisibility.factorial_product_dvd_scaled_coordinate)给出。证明充分性时，固定一组 $i$，从该组删去一个标签。剩余各组大小 $b_j$ 之和为 $n=k-1$。令 $Q=n!/\prod_j b_j!$，这是整数多项式系数。对每个 $j$，$Qb_j/n$ 都是整数。$b_j=0$ 时它等于零，否则它是从第 $j$ 组再删一个标签得到的多项式系数。由于 $\sum_j b_j v_j=m-v_i$，两个整数相减得 $Qm/n-\sum_j v_j Qb_j/n=Qv_i/n$。恢复删去的标签即得 $Qv_i/n=(k-2)!s_i v_i/H$。证明必要性时，取一个标签的坐标为 $m$、其他坐标全为零的向量，该单元素组的需求就是 $m/(k-1)$。

**$k$ 个结果的最小种子支撑。** 设 $k\ge2$，正分母 $m$ 能被 $1$ 至 $k$ 的每个整数整除。取总和为 $m$ 的所有非负整数向量，再除以 $m$ 得到概率网格。使用同一份对所有标签置换保持不变的有限种子分布，各权重严格为正。确定性读出须复现各标签的概率，并在同一置换同时作用于向量和种子时逐点协变。最小支撑为 $k!r$，其中 $r$ 是满足 $(k+1)^r\ge m/(k-1)+1$ 的最小整数。写成 $m=k(k-1)q$ 后，支撑上限 $k!n$ 可行的充要条件是 $kq+1\le(k+1)^n$，见 [`grid_support_budget_iff`](lean:D5/S3/ConceptDynamics/Attribution/PermutationGridSupport.grid_support_budget_iff)。

对任一非恒等置换，取在所有被移动标签上均匀、其余标签概率为零的向量。被移动标签的个数整除 $m$。若该置换固定某个种子，该种子在此向量上的读出只能是固定标签，但这些标签的概率均为零。因此每个种子轨道都是正则轨道。求下界时，固定一个指定标签，让其余 $k-1$ 个坐标都等于 $a$，其中 $0\le a\le m/(k-1)$。固定指定标签的置换子群把每个正则种子轨道分成 $k$ 块。对每块，要么没有种子分到并列标签，要么每个并列标签刚好收到 $(k-2)!$ 个种子。每条轨道给一个并列标签的贡献只有 $k+1$ 种取值，而校准要求 $m/(k-1)+1$ 个不同的概率值。

为达到下界，写 $m=k(k-1)q$，取整数轨道权重 $1,k+1,(k+1)^2,\ldots$，将最后一项截到权重之和为 $q$，共用 $r$ 条轨道。设有 $t$ 个等坐标组，每条轨道有 $U=k!/H$ 块。上一段给出的各组整数需求之和为 $Uq$。若 $t\ge2$，把较小组中除一人之外的标签并入最大的组，阶乘积不会下降，故 $H\le(k-t+1)!$。由 $(k-1)!/(k-t+1)!\ge t-1$ 得 $U\ge k(t-1)$。$t=1$ 时该块数下界也成立。

新加权重 $d$ 时，设旧权重之和为 $T$。截断规则给出 $d-1\le kT$，故 $(t-1)(d-1)\le UT$。把总和为 $U(T+d)$ 的各组需求分别除以 $d$ 并向下取整。若容量之和至多为 $U-1$，需求总和就至多为 $(U-1)d+t(d-1)<U(T+d)$，矛盾。在这些容量内分配 $U$ 块后，用旧轨道补足余量。这样得到尊重向量稳定子的读出。对每条向量轨道选一个代表，用置换延拓读出。最后将轨道权重除以 $m(k-2)!$，得到归一化的种子权重。权重序列使用了完备分拆判据。[Rødseth，引理 3.1–3.2](https://cs.uwaterloo.ca/journals/JIS/VOL10/Rodseth/rodseth8.html)

**八结果网格的归一化约束。** 取 $k=8$、$m=210$，对完整网格使用同一份正权重、置换不变的有限种子分布，读出对概率向量和种子的同一置换逐点协变。由于 $2,3,5,7$ 都整除 $210$，每个种子轨道都是正则轨道。若稳定子非平凡，柯西定理给出一个素数阶置换。它有一条长度等于该素数的循环。在该循环上均匀取值、其余标签取零的向量会使任何固定种子读出零概率标签。

若只用两条轨道，把轨道内的单个种子权重乘以 $210\cdot6!$，记所得权重为 $u,v$。归一化给出 $u+v=15/4$。七个坐标并列的向量要求用 $xu+yv$ 表示 $0$ 至 $30$ 的所有整数，其中 $x,y$ 各取 $0$ 至 $8$。固定 $x-y$ 后，每沿对角线走一步，质量增加 $15/4$。所以长度为 $\ell$ 的对角线上，整数质量至多有 $\lceil\ell/4\rceil$ 个。九乘九网格有一条长度为九的对角线，其余长度一至八各出现两次，总共至多有 $27$ 个整数质量。只用一条轨道时添一条零权重轨道，会得到同一个矛盾。

三条轨道可以达到。分母 $1680$ 的完整八结果网格满足上述整除条件，三条轨道已有足够支撑。把原网格的每个整数坐标乘八，就嵌入细网格。此嵌入保留各概率并与所有标签置换交换，因而可限制细网格上的同一份种子律和读出。最小支撑为 $3\cdot8!=120960$。对任意自然数预算 $B$，在上述条件下存在支撑数至多为 $B$ 的种子律，当且仅当 $120960\le B$。见[八结果网格的精确预算定理](lean:D5/S3/ConceptDynamics/Attribution/EightOutcomeGridSupport.grid_support_budget_iff)。

**分母为 $(k-1)q$ 的网格。** 设 $k\ge2$、$q\ge1$，且每个不超过 $k$ 的素数都整除 $m=(k-1)q$。沿用上文同一份正权重、置换不变的种子律和逐点协变的确定性读出。对 $n\ge0$，预算 $k!(n+1)$ 个种子可行当且仅当
$$q+1\le (\gcd(k,q)+1)(k+1)^n.$$
素数整除条件迫使所有种子轨道为正则轨道。将 $k-1$ 个标签的坐标并列，读出就须覆盖从零到 $q$ 的 $q+1$ 个整数值。每条轨道的贡献为其缩放权重乘以一个零到 $k$ 的数字。权重总和为 $q/k$，该分数约分后的分母限制了能得到整数质量的数字组合数。构造读出时，按约分后的分母给分数权重的轨道分块成组，再用整数权重填补剩余需求。[精确预算定理](lean:D5/S3/ConceptDynamics/Attribution/FractionalGridSupport.fractional_grid_budget_iff)给出这一充要条件。

**分母 $1470$ 与 $1890$ 的八结果网格。** 两例的 $q$ 分别为 $210$ 和 $270$，且均有 $\gcd(8,q)=2$。容量界右端为 $3\cdot9^n$，由 $27<211\le243<271\le2187$ 可知最小可行 $n$ 分别为 $2$ 和 $3$。最小支撑分别为 $120960$ 和 $161280$。

**校准何时迫使种子作用自由。** 在分母 $m>0$ 的完整 $k$ 标签概率网格上，每一份校准律的种子作用都自由，当且仅当每个 $p\le k$ 的素数都整除 $m$。若非恒等置换固定某颗种子，该种子的稳定子含有素数阶元素。取仅在该元素的一条素数长度循环上均匀分布的向量，种子只能返回循环外的固定标签，其概率为零，与种子的正权重矛盾。 见[精确的自由性判据](lean:D5/S3/ConceptDynamics/Attribution/GridSeedFreeness.every_calibrating_law_free_iff)。

若某个素数 $p\le k$ 不整除 $m$，取一个单独的 $p$-循环。被该循环固定的向量在循环内的整数坐标总和是 $p$ 的倍数，故在循环外必有正坐标。对循环自由作用的向量轨道，在一个代表向量处任选正坐标，再沿轨道传送。所得读出表被该循环固定。以所有逐行选择正坐标的表为种子，给每张表赋予其各行所选概率的乘积。置换标签保留这份权重。把其余各行的取值求和，就得到当前向量要求的边缘概率。前面构造的表有正权重和非平凡稳定子。

**全群固定种子的最大质量。** 设群 $G$ 作用于有限输入集 $X$ 和有限输出集 $Y$，且 $X$ 非空。设每行概率核 $P$ 满足 $P(gx,gy)=P(x,y)$。记 $G_x=\{g\in G:gx=x\}$，$A_x=\{y\in Y:gy=y\text{ 对每个 }g\in G_x\}$。在所有使用有限种子集、正的 $G$-不变种子权重和逐点协变确定性读出的校准律中，被整个 $G$ 固定的种子的最大总质量为
$$
\alpha=\min_{x\in X}\sum_{y\in A_x}P(x,y).
$$

若种子被整个群固定，读出在输入 $x$ 必须落到 $A_x$。因此每一行都给出一个上界。为达到最小的上界，令 $a_x=\sum_{y\in A_x}P(x,y)$。若 $\alpha>0$，在每行从 $A_x$ 内按比例取出质量 $\alpha$，得到子核 $Q(x,y)=\alpha P(x,y)\mathbf{1}_{A_x}(y)/a_x$。在每个输入轨道的代表元处，按归一化的 $Q$ 独立抽取一个输出，再随群作用传到轨道上的其余输入。稳定子固定抽中的输出，所以传递与群元素的选择无关。这样得到的每张表都可以作为一个全群固定的种子。

若 $\alpha<1$，用逐行独立抽样的表校准剩余核 $(P-Q)/(1-\alpha)$。协变性使表的乘积权重在群作用下不变。按两部分的质量混合，得到所需的共享种子律。若 $\alpha=0$，只使用原核的逐行抽样。若 $\alpha=1$，只使用全群固定的表。每个端点只保留正权重种子。[尖锐上界与达到性定理](lean:D5/S3/ConceptDynamics/Attribution/FixedKernelMass.maximal_fixed_seed_mass)涵盖两个端点。

**真子群的逐行上界可以严格偏高。** 令 $S_4$ 置换四个标签并固定两个输入。第一行均匀输出一个标签，第二行均匀输出一个二元子集。两行共享一个有限种子集，$S_4$ 作用于种子，种子的正权重总和为一且在群作用下不变，确定性读出在 $S_4$ 下逐点协变。取换位 $(12)$ 生成的子群 $H$。第一行的四个标签中有两个被 $H$ 固定，第二行的六个二元子集中有两个被 $H$ 固定，所以逐行上界的最小值是 $1/3$。

一颗种子的两次读出给出一对 $(i,B)$。固定 $B$ 的换位只能交换 $B$ 内的两个标签，或交换补集内的两个标签。两者中恰有一个也固定标签 $i$。由于种子律在 $S_4$ 下不变，六个共轭换位固定读出对的质量相同，每个都是 $1/6$。固定种子的换位也固定这颗种子的两个读出，所以 $H$ 固定的种子质量至多为 $1/6$。给 24 个读出对各分配权重 $1/24$，令 $S_4$ 对这两个坐标同时作用，以两个坐标投影作为读出。这份乘积律达到 $1/6$。[上界](lean:D5/S3/ConceptDynamics/Attribution/TranspositionFixedMass.seeded_transposition_mass_le)与[达到上界的乘积律](lean:D5/S3/ConceptDynamics/Attribution/TranspositionFixedMass.uniform_label_pair_attains)共同给出精确值。对一般的 $S_n$，第一行仍取均匀标签，第二行改取均匀的 $k$ 元子集，$1\le k\le n-1$，则逐行上界总由子集行给出，等于 $1-k(n-k)/\binom{n}{2}$，它比真正的最大值恰好高出 $\min(k-1,n-k-1)/\binom{n}{2}$（手工推导）。这是因为不变的读出对律只能混合 $i\in B$ 与 $i\notin B$ 两条轨道上的均匀律，而 $(12)$ 固定 $B$ 却移动 $i$ 的概率在两条轨道上依次为 $(k-1)/\binom{n}{2}$ 与 $(n-k-1)/\binom{n}{2}$，取概率较小的那条轨道作种子集即达到最大值。上例是 $n=4$、$k=2$，两条轨道给出相同的值，差为 $1/6$。

**正规子群固定的种子。** 设群 $G$ 作用于非空有限输入集 $X$ 和有限输出集 $Y$，$P$ 是 $G$-协变概率核，且 $H\triangleleft G$。在采用正的 $G$-不变权重与逐点 $G$-协变读出的所有有限校准律中，由 $H$ 固定的种子的最大总权重为
$$
\min_{x\in X}\sum_{y\in Y^{H\cap G_x}}P(x,y).
$$
其中 $G_x$ 是输入 $x$ 的稳定子，$Y^{H\cap G_x}$ 是被 $H\cap G_x$ 每个元素固定的输出集合。由协变性，任何由 $H$ 固定的种子在 $x$ 处的读出都落在这个集合，因而每一行都给出一个上界。[正规子群固定质量定理](lean:D5/S3/ConceptDynamics/Attribution/NormalSubgroupFixedMass.maximal_normal_subgroup_fixed_seed_mass)。

为达到该上界，先把输入与输出的群作用限制到 $H$，对 $H$ 应用全群固定质量定理。把每个种子映到它的整张确定性读出表 $t:X\to Y$，所得表分布保留每一行的边缘分布，而且每个被 $H$ 固定的种子都映到被 $H$ 固定的表。表作用 $(g\cdot t)(x)=g\cdot t(g^{-1}\cdot x)$ 的像是有限群。对该有限群平移后的表分布取均值。每个平移都由协变性保留边缘 $P$，而正规性使每个平移都保留 $H$ 固定表的集合，故取均值后该集合的质量仍至少为原来的 $H$ 固定种子质量。以正权重的表为种子，在 $x$ 处求值作为读出，逐行上界保证达到等号。这里的有限平均是对称线性约束下的轨道平均。[Bödi、Herr 与 Joswig，命题 13](https://arxiv.org/html/1012.4941#Thmtheorem13)

**全部种子质量何时能由一个子群固定。** 设群 $G$ 作用于有限输入集 $X$ 和有限输出集 $Y$，$P$ 是 $G$-协变概率核。给定 $H\le G$，令 $N$ 为 $H$ 在 $G$ 中的正规闭包，由 $H$ 的全部共轭子群生成。存在一份采用正的 $G$-不变权重和逐点 $G$-协变读出的有限校准律，使被 $H$ 固定的种子总权重等于一，当且仅当
$$
P(x,y)>0\quad\Longrightarrow\quad y\in Y^{N\cap G_x}
\qquad(x\in X,\ y\in Y).
$$
这里 $G_x$ 是 $x$ 的稳定子，$Y^{N\cap G_x}$ 是被 $N\cap G_x$ 的每个元素固定的输出集合。

若被 $H$ 固定的质量为一，种子权重的正性保证 $H$ 固定每颗种子。种子上作用的核是正规子群，因而包含 $N$。任何正概率输出都由至少一颗种子读出。固定该输入的 $N$ 中元素也固定这颗种子，协变性便迫使它固定输出。若没有输入，一颗权重为一且被全群固定的种子即可。对非空输入，逐行支撑条件使每一行在 $Y^{N\cap G_x}$ 上的质量等于一。[正规子群的最大固定质量公式](lean:D5/S3/ConceptDynamics/Attribution/NormalSubgroupFixedMass.maximal_normal_subgroup_fixed_seed_mass)给出一份由 $N$ 固定全部种子质量的校准律。由于 $H\le N$，同一份校准律也由 $H$ 固定全部种子质量。

**任意子群的精确线性规划。** 设群 $G$ 作用于非空有限输入集 $X$ 和有限输出集 $Y$，且 $P$ 是 $G$-协变概率核。固定子群 $H\le G$，考虑采用正的 $G$-不变权重和逐点 $G$-协变读出的有限共享种子律。设 $T=Y^X$ 为确定性读出表的集合，其群作用为 $(g\cdot t)(x)=g\cdot t(g^{-1}\cdot x)$。以 $T^H$ 表示被 $H$ 固定的表。对于每条 $G$-轨道 $O\subseteq T$，定义
$$
a_O(x,y)=\frac{|\{t\in O:t(x)=y\}|}{|O|},
\qquad
b_O=\frac{|O\cap T^H|}{|O|}.
$$
被 $H$ 固定的种子的最大总权重等于下列线性规划取得的最优值。
$$
\max_{(z_O)} \sum_O z_O b_O,
\qquad
z_O\ge 0,\quad \sum_O z_O=1,\quad
\sum_O z_O a_O(x,y)=P(x,y)\quad(x\in X,\ y\in Y).
$$
把每个种子映到它在所有输入上的读出表，所得表分布不变，且各行边缘分布为 $P$。每个被 $H$ 固定的种子都映到被 $H$ 固定的表，故固定质量只会增大。不变表分布在同一轨道内对每张表赋予相同权重。因此轨道总质量 $z_O$ 满足上述约束，目标函数给出固定表的总质量。

反过来，对任一可行解，在轨道 $O$ 内给每张表分配权重 $z_O/|O|$。以正权重的表为种子，在 $x$ 处求值作为读出，即可实现概率核并准确达到目标函数值。逐行独立抽样给出不变表分布，所以约束可行。约束在有限维概率单纯形中定义闭集，线性目标函数在其上取得最大值。[任意子群的精确最大值](lean:D5/S3/ConceptDynamics/Attribution/TableOrbitWeights.maximal_table_fixed_mass)。

**同一个表律何时达到两个固定质量上界。** 设 $X$ 是非空有限输入集，$Y$ 是有限输出集，幺半群 $G$ 作用于 $Y$。每行 $P(x,\cdot)$ 都是 $G$-不变概率律。令 $A,B\subseteq Y$ 是两个由 $G$ 作用保持的事件，即作用前后的成员身份相同。分别记 $a,b,i,u$ 为 $A,B,A\cap B,A\cup B$ 的跨行最小质量。对任一事件 $E$，记 $T_E=\{t:X\to Y\mid \forall x,\ t(x)\in E\}$。存在一个边缘为 $P$ 的不变概率表律，同时给 $T_A,T_B,T_{A\cap B}$ 分配质量 $a,b,i$，当且仅当

$$
a+b\le i+u.
$$

由于 $T_A\cap T_B=T_{A\cap B}$ 且 $T_A\cup T_B\subseteq T_{A\cup B}$，两个单事件的表质量之和至多为 $i+u$。反过来，取两个布尔标记的共同分布，使其单标记质量为 $a,b$、交集质量为 $i$。条件 $a+b\le i+u$ 连同各行下界，使这一分布在布尔方格的逐坐标序下可与每行的标记分布作保序耦合。提升到原输出后，在共同标记给定时对各行取条件乘积，得到所需不变表律。各自取得最小值的行给出三个等号所需的上界。[同时达到两标记及其交集的定理](lean:D5/S3/ConceptDynamics/Attribution/JointFixedTableMass.two_table_masses_attain_row_minima_iff)

例如，在平凡作用下，第一行等概率取标记 $(1,0),(0,1)$，第二行等概率取 $(1,1),(0,0)$。两个单标记的跨行最小质量均为 $1/2$。把第二行的 $(1,1)$ 分别与第一行的 $(1,0)$ 或 $(0,1)$ 配对，就能分别达到第一个或第二个上界。这里 $i=0$、$u=1/2$，故一个表律无法同时达到两个上界。

**相反奇偶的三位轮廓。** 第一行在四种偶轮廓上均匀分布，第二行在四种奇轮廓上均匀分布。记 $\alpha_i$ 为某个耦合下第 $i$ 位在两行中同时为 $1$ 的质量。可达向量恰好满足

$$
\begin{gathered}
\alpha_1\le \alpha_2+\alpha_3,\quad
\alpha_2\le \alpha_3+\alpha_1,\quad
\alpha_3\le \alpha_1+\alpha_2,\\
\alpha_1+\alpha_2+\alpha_3\le 1.
\end{gathered}
$$

两行每一位的边缘都是公平的，所以同时为 $0$ 的质量也为 $\alpha_i$，该位相同的概率为 $2\alpha_i$。两行奇偶相反，翻转的坐标要么只有一个，要么是三个。设仅翻转第 $i$ 位的概率为 $r_i$。对互异的 $i,j,k$ 有 $2\alpha_i=r_j+r_k$，因此 $r_i=\alpha_j+\alpha_k-\alpha_i$。翻转三位的概率为 $1-\sum_i\alpha_i$。四个概率非负给出上述条件。反过来，取均匀的偶轮廓，独立抽取具有这四个概率的翻转集合。每个固定的奇数位翻转都把偶轮廓双射到奇轮廓，所以所得两行边缘正确。[三位共同标记质量的完整区域](lean:D5/S3/ConceptDynamics/Attribution/ParityProfileRegion.attainable_iff)

最大的 $\min_i\alpha_i$ 是 $1/3$。三项之和至多为一，等概率选择三个单坐标翻转便使每项达到 $1/3$。

**任意维的奇数位翻转律。** 令 $P$ 与 $Q$ 分别在 $n$ 位偶轮廓和奇轮廓上均匀分布，$n\ge1$。把逐位异或 $D=P+Q$ 读作翻转掩码。$D$ 的分布可以是奇轮廓上的任意概率律。给定这样的律 $\rho$，独立抽取 $P$ 与 $D\sim\rho$，再设 $Q=P+D$。每个固定的奇掩码都把偶轮廓双射到奇轮廓，因此 $Q$ 仍为均匀分布。每个异奇偶耦合的掩码也必为奇轮廓。[有限核上的位移律](lean:D5/S3/Analytic/Probability/UniformFiberCoupling.displacement_iff)

这里使用逐位加法下的群 $G=(\mathbb F_2)^n$ 和坐标求和同态 $\phi:G\to\mathbb F_2$。两行是它在 $0$ 和 $1$ 上的纤维，位移 $-P+Q$ 就是 $P+Q$。当 $n\ge2$ 时，两行在每个坐标上都是公平位，因为翻转该位和另一位保持奇偶并交换该位的两个值。于是第 $i$ 位同时为 $1$ 的质量为 $\tfrac12(1-\Pr[D_i=1])$。由此可直接从一个奇掩码的分布读出所有坐标的共同标记质量。

**按指定方向计数构造完美匹配。** 在 $n$ 位超立方体中，从偶轮廓到奇轮廓的双射可以让每个轮廓与它的某个单坐标翻转配对。设 $n\ge2$，用 $d_i$ 计数第 $i$ 位翻转的配对，并规定 $\sum_i d_i=2^{n-1}$。Felzenbaum、Holzman 和 Kleitman 证明，这样的双射存在，当且仅当每个 $d_i$ 都是偶数。均匀抽取一个偶轮廓并取它在匹配中的另一端，两行边缘都是均匀分布，第 $i$ 位翻转的概率为 $d_i/2^{n-1}$。[指定方向计数的完美匹配](lean:D5/S3/Combinatorics/Graph/Hypercube/DirectionMatching.exact_matching_directions) · [定理 1，第 107 页](https://doi.org/10.1016/0012-365X(93)90327-P)

Lean 证明去掉首位，把两个奇偶类都对应到同一组二进制尾串。翻转首位给尾串带来零位移，翻转其余位则加上对应的坐标向量。在双射中，输出尾串之和减去输入尾串之和为零，所以每个尾串方向的计数都是偶数。总数为偶数，首位的计数也就为偶数。反过来，若每个计数都是偶数，则指定的尾串位移之和为零。Hall 的指定差值定理给出实现这些位移的双射。按奇偶性补回首位，就得到所求的匹配。

**把共同标记质量实现为子群固定质量。** 对有限指标集 $I$，令 $G=(\mathbb F_2)^I$，输出为 $(p,c)$，其中 $p\in\{0,1\}^I$，而 $c\in\mathbb F_2$ 是颜色。令 $g\in G$ 保持 $p$，并将 $c$ 加上 $\sum_{j:p_j=0}g_j$。由第 $i$ 个坐标向量生成的子群 $H_i$ 固定此输出，当且仅当 $p_i=1$。

给定轮廓耦合的条目 $w(p,q)$，令每一对颜色 $(c,d)$ 对应的表 $((p,c),(q,d))$ 都有质量 $w(p,q)/4$。每一行的原质量均分到两种颜色，表律在 $G$ 的对角作用下不变。对四种颜色组合求和逐项恢复 $w$。在这一表律中，$H_i$ 固定表的质量恰好等于两行第 $i$ 位同时为 $1$ 的质量。反过来，把具有这些平分边缘的任一不变表律对颜色求和，得到原轮廓边缘的耦合，固定质量也按同一公式读取。[逐项恢复耦合的坐标子群定理](lean:D5/S3/ConceptDynamics/Attribution/CoordinateFlagCoupling.invariant_coupling_iff)

给上述三位奇偶核的每个输出附上公平颜色，就得到三坐标固定表质量的同一区域。两个输入由群逐点固定。任意等变种子实现可推前到读出表，且被 $H_i$ 固定的种子必映到被 $H_i$ 固定的表。因此最小坐标固定种子质量至多为 $1/3$。取等概率的单坐标翻转，再用带颜色的正质量表作为种子，三个坐标便在同一实现中达到 $1/3$。

**四种颜色组合的整除性。** 在上述坐标作用下，固定两个布尔轮廓 $p,q$。若 $p\ne q$ 且各有一位为 $0$，那么在该轮廓对上，任意对角作用不变的自然数计数矩阵都给四种颜色组合相同的计数（两种颜色的平移量取遍全部四种组合，见[颜色平移的满射性](lean:D5/S3/ConceptDynamics/Attribution/CoordinateColourOrbit.shifts_surjective)，再用不变性）。因此这四格之和能被 $4$ 整除。反过来，只要任一条件失效，就存在总计数为 $2$ 的不变矩阵，且其余轮廓对的计数为零（`手工推导`，构造见下段）。所以，这四格之和对每个不变矩阵都能被 $4$ 整除，当且仅当 $p\ne q$ 且两者各有一位为 $0$。[四色计数的充要条件](lean:D5/S3/ConceptDynamics/Attribution/CoordinateColourOrbit.universally_four_dvd_iff)

选一个 $p,q$ 不同的坐标，例如 $p_i=0$、$q_i=1$。再选一个 $q_j=0$ 的坐标。先用 $g_j$ 设置第二种颜色的偏移，再用 $g_i$ 校正第一种颜色的偏移，就能把颜色对 $(0,0)$ 送到任意颜色对。若某一轮廓全为 $1$，它的颜色始终固定，可以只计数该颜色为 $0$ 的两个表。若两轮廓相同，两种颜色始终作相同的平移，可以只计数颜色相等的两个表。

**等权种子数的充要条件。** 设 $n\ge2$。两行分别在 $n$ 位偶轮廓和奇轮廓上均匀分布，每个输出另带一个公平的二元颜色，并采用上述坐标着色作用。恰有 $N>0$ 颗等权种子的有限集合能等变地实现这两条概率律，当且仅当 $2^{n+1}\mid N$。只要合并颜色后的两行轮廓边缘都均匀，每个有序轮廓对上的种子总数就能被四整除。[种子总数的充要条件](lean:D5/S3/ConceptDynamics/Attribution/ParitySeedBudget.exact_seed_budget) · [每个轮廓对上的整除性](lean:D5/S3/ConceptDynamics/Attribution/ParitySeedBudget.profile_fibre_four_dvd)

等变读出给出不变的计数矩阵。两轮廓奇偶不同，所以只有涉及全 $1$ 轮廓的格子可能例外。若全 $1$ 轮廓属偶类，把其中两位清零就得到另一个偶轮廓，该行的每格都能被四整除。每个轮廓的边缘计数都为 $N/2^{n-1}$，所以这个数能被四整除。对每一列，从共同的列和减去其余行，便得到例外行的那一格，它也能被四整除。若全 $1$ 轮廓属奇类，则从一列出发，对每行减去其余列。因此 $4\cdot 2^{n-1}$ 整除 $N$。

反过来，翻转一个固定坐标来匹配两个奇偶类。对每条匹配边取全部四种颜色组合，并把每种带色配对重复 $N/2^{n+1}$ 次。群作用移动带色配对，并保留副本编号。这样就实现了两条均匀边缘。例如在三维，两边各有八个带色输出，最小的正种子数却是十六。

**给定种子数时的最优固定质量。** 沿用两条均匀带色奇偶律与坐标着色作用。对可行的正种子数 $N$，记 $M=N/8$，并令 $H_i$ 只作用于第 $i$ 个坐标。在恰用 $N$ 颗等权种子的所有等变实现中，$\min_i |S^{H_i}|/N$ 的最大值为
$$
\alpha_n(N)=\frac12-\frac4N\left\lceil\frac{N}{8n}\right\rceil.
$$
最优固定种子计数见 [Lean 定理](lean:D5/S3/ConceptDynamics/Attribution/ParitySeedOptimization.best_fixed_seed_count)。

例如 $\alpha_2(8)=0$，$\alpha_3(48)=1/3$。恰在 $N$ 为 $\operatorname{lcm}(2^{n+1},8n)$ 的正倍数时，它达到不限制种子数的最优值 $(n-1)/(2n)$。

上界来自整数计数。将每个有序轮廓对的合并颜色计数除以四，得到一个非负整数矩阵，每行每列的和都是 $k=N/2^{n+1}$。对每个坐标，两侧边缘中位值为 $1$ 的归一化计数都为 $M$。若两位均为 $1$ 的计数是 $M-a_i$，则两种不匹配方向的计数各为 $a_i$。每对轮廓奇偶相反，至少有一位不同，因此 $2\sum_i a_i\ge N/4$。于是某个 $a_i$ 至少为 $\lceil M/n\rceil$。被 $H_i$ 固定的种子在两个输出的第 $i$ 位都必须是 $1$，故该坐标最多固定 $4(M-a_i)$ 颗种子。

为达到上界，选取和为 $M$ 的非负整数 $a_i$，使最大值为 $\lceil M/n\rceil$。把这些计数分成 $k$ 批，每批总数为 $2^{n-2}$。将各批的计数翻倍后，每批总数为 $2^{n-1}$，且各方向计数均为偶数，故可用指定方向计数的定理为每批选择一个完美匹配。把这些匹配的边计数相加，就得到所需的轮廓矩阵。对每个边副本取全部四种颜色组合，得到恰好 $N$ 颗种子，群作用保留副本编号。此时种子被 $H_i$ 固定恰当且仅当两个输出的第 $i$ 位都是 $1$，因此达到上界。上取整恰在 $8n$ 整除 $N$ 时等于 $N/(8n)$，可行性还要求 $2^{n+1}$ 整除 $N$。

**固定种子预算下的帕累托边界。** 沿用均匀着色的奇偶轮廓概率律和坐标着色作用，取可实现的正预算 $N$。记 $M=N/8$ 和 $z_i=|S^{H_i}|$。若一个可实现向量的任一坐标都无法在其余坐标不下降的条件下提高，它就是极大向量。所有极大向量恰为
$$
z_i=4(M-a_i),\qquad a_i\in\mathbb{Z}_{\ge 0},\qquad \sum_{i=1}^{n}a_i=M.
$$
公式中的每个向量都由同一个等变种子作用同时实现各坐标。任意可实现向量都被公式中的某个向量逐坐标支配。

对任意实现，沿用上文的方法，合并每个轮廓对的计数再除以四。设 $b_i$ 为坐标 $i$ 上失配方向 $(1,0)$ 的归一化计数。两侧边缘都公平，所以方向 $(0,1)$ 的计数也为 $b_i$。每个轮廓对至少在一个坐标失配，因而 $\sum_i b_i\ge M$。等变性给出 $z_i\le 4(M-b_i)$。从各 $b_i$ 中选出非负整数 $a_i\le b_i$，使总和为 $M$。上文的完美匹配构造适用于这组指定的 $a_i$，因为每一批加倍后的条目都是偶数且总和为 $2^{n-1}$。补上每条边的全部颜色组合并保留复制编号，就能在每个坐标恰好得到 $4(M-a_i)$ 颗不动种子。这些向量的坐标总和都为 $4(n-1)M$，所以其中两个不同的向量无法互相支配。

极大固定计数向量的分类见 [Lean 定理](lean:D5/S3/ConceptDynamics/Attribution/ParitySeedOptimization.maximal_coordinate_fixed_vectors)。

例如 $n=3$、$N=48$ 时，取 $(a_1,a_2,a_3)=(2,2,2)$ 得到均衡向量 $(16,16,16)$。取 $(6,0,0)$ 得到 $(0,24,24)$，在后两个坐标同时达到各自的上界 $N/2$。

**帕累托边界以内的计数。** 写成 $N=2^{n+1}k$，其中 $k>0$。每个实际固定种子数 $z_i$ 都是四的倍数。考察两个输出轮廓在坐标 $i$ 都为 $1$ 的所有种子。由轮廓对计数的结论，这个集合的大小是四的倍数。其中被 $H_i$ 移动的种子在整个阿贝尔群下构成不变子集。两个奇偶性相反的轮廓不会同时全为 $1$，所以每个输出对的轨道至少有两点。若某个种子轨道恰有两点，它就等变地双射到输出轨道，坐标生成元因而会逐点固定该种子轨道。因此，被移动的子集只含大小为四的倍数的轨道。从原集合中扣除它的大小，就得到 $z_i$。

零向量可实现当且仅当 $n$ 为奇数或 $k$ 为偶数。维数为奇数时，把每个轮廓与逐位取反的轮廓配对，并取全部四种颜色组合。这样两侧奇偶性相反，每个坐标也至少有一侧的输出位为零。若 $k$ 为偶数，从半数预算的实现出发，给每颗种子增加一个二元标签，让每个坐标生成元都翻转该标签。为证偶数维下的必要性，固定全 $1$ 偶轮廓的其中一种颜色。它的种子纤维含 $2k$ 颗种子，且在群作用下不变。纤维中每个奇轮廓既有零位也有一位。零位保证输出轨道非平凡，一位则给出固定该输出对的坐标生成元。因此，纤维中任何两点种子轨道都会对某个 $z_i$ 有贡献。若所有 $z_i$ 都为零，纤维内每条轨道的大小都是四的倍数，所以 $k$ 必须是偶数。

在二维、预算 $N=8k$ 时，全部可实现的固定计数向量恰为
$$
\{(4t_1,4t_2):t_1,t_2\in\mathbb Z_{\ge0},\ t_1+t_2\le k,\quad
        k\text{ 为偶数或 }t_1+t_2>0\}.
$$
必要性来自帕累托边界和上面的两个整除论证。为证可实现，注意两个等变实现的无交并会把预算和固定计数分别相加，同时保持均匀边缘。先在倍率 $t_1+t_2$ 实现边界向量 $(4t_1,4t_2)$。若剩余倍率为偶数，用零计数实现补足。剩余倍率为零时无需补足。

若剩余倍率为奇数，至少一个 $t_i$ 为正。把一个计数为 $(4,0)$ 或 $(0,4)$、倍率为 $1$ 的边界块换成计数相同、倍率为 $2$ 的块。以 $(4,0)$ 为例，取轮廓匹配 $11\leftrightarrow10$ 与 $00\leftrightarrow01$。在第二个轮廓对上取四种颜色组合构成的轨道的两个副本。在第一个轮廓对上，左颜色为 $0$ 时取两点颜色轨道的两个副本，左颜色为 $1$ 时取一个四点正则轨道，投影到两种右颜色。此时每个着色边缘纤维都有四颗种子。恰好左颜色为 $0$ 的两个副本中的四颗种子被第一坐标生成元固定。交换两个坐标即得另一种块。剩余倍率成为偶数，再用零计数实现补足。

Lean 已形式化[四倍整除性](lean:D5/S3/ConceptDynamics/Attribution/ParitySeedCountSpectrum.coordinate_fixed_count_four_dvd)、[零向量判据](lean:D5/S3/ConceptDynamics/Attribution/ParitySeedCountSpectrum.zero_coordinate_counts_iff)与[二维完整固定计数谱](lean:D5/S3/ConceptDynamics/Attribution/ParitySeedCountSpectrum.exact_two_coordinate_counts)。

**整数耦合的全部失配计数。** 仍设 $N=2^{n+1}k$、$n\ge2$、$k>0$，并记 $M=N/8=k2^{n-2}$。将合并颜色后的轮廓计数除以四，得到以偶轮廓为行、奇轮廓为列的非负整数矩阵，行和与列和都是 $k$。对任一坐标 $i$，两种失配方向的计数相同，记为 $a_i$。可实现的整数向量 $a$ 恰由 $0\le a_i\le M$ 和下式刻画，其中 $e$ 遍历全部偶二进制词。

$$
\sum_{i:e_i=0}a_i+\sum_{i:e_i=1}(M-a_i)\ge M.
$$

整数耦合的完整判据见 [Lean 定理](lean:D5/S3/Combinatorics/Graph/Hypercube/ParityMismatchCounts.exact_integer_parity_mismatch_counts)。

每一对轮廓的差词是奇词，到任一偶词 $e$ 的汉明距离至少为一。把这个距离按矩阵条目加权求和，得到上式。反过来，取一个有 $2M$ 行的二进制表，使第 $i$ 列有 $2a_i$ 个一。在所有这样的表中选偶行最少的一个。若有两条不同的偶行，交换它们在某个不同坐标的值，便把两行都变成奇行。若仍有偶行，它们至少有两条，因为所有列和都是偶数，而且它们全等于同一个偶词 $e$。若有一条奇行到 $e$ 的距离至少为三，交换它与一条偶行的一个不同坐标。新生成的偶行与 $e$ 不同，再交换两条不同偶行即可减少偶行数。剩下的情形是每条奇行到 $e$ 的距离都为一。这时总距离小于 $2M$，违反上式。

因此可取全部为奇词的表。选一个固定奇词作平移，把偶轮廓和奇轮廓都用偶词子群编号，并给每个轮廓配 $k$ 个编号，取值于 $\mathbb Z/k\mathbb Z$。将表中的每条奇差词减去该固定奇词，作为两个轮廓编号之差，并令副本编号之差为零。这批差值的群和为零，因为每列有偶数个一，行数也是偶数。Hall 的指定差值定理在偶词子群与副本编号群的直积上给出一个双射。忘掉副本编号，所得整数矩阵的每行、每列恰有总计 $k$ 个配对，全部坐标失配计数同时达到给定值。实数对应的偶词不等式见 [Ermel 与 Walter 的奇偶多面体公式](https://arxiv.org/abs/1803.10561)。

**最小种子预算的固定计数。** 当 $N=2^{n+1}$ 时，每个着色边缘纤维恰有两颗种子。假如两颗不同的种子给出同一对着色输出，它们就占满两个边缘纤维。固定左输出的群元素将这两颗种子映回左纤维，故也固定右输出。交换左右得到反向蕴含。于是两个输出的稳定子相等。这与奇偶相反矛盾，因为必有一个坐标生成元只固定其中一侧。

因此联合读出是单射。等变性与单射性共同保证，被某坐标子群固定的种子恰是落在该子群固定的输出对上的种子。设 $M=2^{n-2}$，则全部可实现向量恰为 $z_i=4(M-a_i)$，其中整数向量 $a$ 满足上一段的偶词不等式与 $0\le a_i\le M$。必要性来自联合读出和两侧边缘的相同位一计数。充分性可取满足判据的整数矩阵，在其每个配对上取四种颜色组合，并用颜色作用移动种子。整个向量由同一个实现取得。

这一判据见[最小预算下的完整固定计数谱](lean:D5/S3/ConceptDynamics/Attribution/ParityMinimumSeedSpectrum.exact_minimal_budget_fixed_counts)。

**任意预算下的逐轨道计数。** 设 $G=(\mathbb Z/2)^n$ 作用于有限输出集 $T$，第 $i$ 个坐标由 $g_i$ 生成。为每条输出轨道 $O$ 指定每个点的原像颗数 $m_O$。对固定该轨道各点的生成元 $g_i$，再指定每个原像纤维中被它固定的颗数 $b_{O,i}$。这些计数能由同一个等变读出同时实现，当且仅当
$$
0\le b_{O,i}\le m_O,\qquad b_{O,i}\equiv m_O\pmod 2.
$$

等变性将同一轨道上的纤维互相双射。各生成元与群作用交换，所以固定颗数也沿轨道不变。当 $g_i$ 固定输出点时，它在该点的纤维上是对合，移动的种子两两成对。若它移动输出点，该点的原像中没有种子被它固定。

反过来，在每条轨道的所有点上用同一套标签。每套有 $\lfloor m_O/2\rfloor$ 对标签，$m_O$ 为奇数时加一个单标签。对于固定输出点的 $g_i$，交换其中恰好 $(m_O-b_{O,i})/2$ 对标签。对其余生成元保持标签。各坐标都只在预先配好的对内交换，因而这些置换交换，且平方为恒等。让群同时作用于输出点与标签，就得到所需的种子作用。用于两路着色奇偶读出时，给定一侧输出的种子颗数由所有包含该输出的联合输出点的原像数相加得到。同一个坐标的总固定颗数则由各轨道内的固定颗数相加得到。

[轨道内计数的传递](lean:D5/S3/ConceptDynamics/Attribution/CoordinateFibreCounts.orbit_fixed_fibre_counts) · [同时实现的充要判据](lean:D5/S3/ConceptDynamics/Attribution/CoordinateFibreCounts.exact_orbit_fibre_counts)

**三维的完整固定计数谱。** 在两路均匀着色奇偶读出及坐标颜色作用下，设种子预算为 $N=16k$，其中 $k$ 为正整数。向量 $z$ 可实现，当且仅当存在非负整数 $u_i$，满足 $z_i=4u_i$ 和
$$
u_i\le 2k,\qquad \sum_i u_i\le4k,
$$
且当 $k$ 为奇数时，每个坐标还满足
$$
2u_i\le \sum_j u_j+2(k-1).
$$
例如 $k=3$ 时，$z=(24,0,0)$ 满足坐标上界和总量上界，但被奇数预算的判据排除。同一预算下，$z=(24,4,4)$ 可以实现。

将偶词按 $000,011,101,110$ 排行，把逐位取反得到的奇词按 $111,100,010,001$ 排列。每个普通单元有一条四点颜色轨道。奇词 $111$ 的颜色保持不动，因此该列每个单元有两条二点轨道。每条轨道的每点原像数和固定数服从上一段的大小及奇偶条件。在每一路边缘上，每个轮廓与颜色的组合恰有 $2k$ 颗种子。正规化轮廓矩阵的行和与列和因此均为 $k$。

坐标上界和总量上界来自帕累托边界。为证奇数预算时的附加限制，由坐标对称性只考察第一坐标。若 $u_1=2k$，第一坐标没有失配。在奇词 $111$ 的每个颜色上，相关二点轨道的每点原像数总和为奇数 $k$，因此各有一条轨道在另外两个坐标之一产生固定种子。这两种颜色合计给出至少四颗固定种子。偶词 $011$ 的正规化行和也是奇数 $k$，它的普通单元在另外两个坐标中又贡献至少四颗。于是 $u_2+u_3\ge2$。

若 $u_1=2k-1$ 且其余固定数为零，奇词 $111$ 的两种颜色在非零偶词处的每点原像数都为偶数。它们各自的和为奇数，因此偶词 $000$ 处的两个原像数都为奇数。这迫使第一坐标出现一个单位的正规化失配。偶词 $011$ 与奇词 $010,001$ 的普通单元也必须为偶数，而该行和为奇数，因此该行还须向第一坐标为 $1$ 的列贡献至少一个单位的失配。这两个失配单位把 $u_1$ 压到至多 $2k-2$，产生矛盾。对较小的 $u_1$，附加不等式直接成立。

为证充分性，倍率 $1$ 时，偶词切割化成三个三角不等式和总量上界。倍率 $2$ 时，可以用四组整数耦合覆盖全部满足上界的排序三元组。按上面的行列顺序并从 $0$ 编号，每组给出两个匹配及奇词 $111$ 第一种颜色的四个每点原像数。

| 第一个匹配 | 第二个匹配 | 第一种颜色 |
|---|---|---|
| $(1,0,3,2)$ | $(1,3,0,2)$ | $(0,0,2,0)$ |
| $(2,0,3,1)$ | $(2,0,3,1)$ | $(0,2,0,0)$ |
| $(1,2,3,0)$ | $(2,0,3,1)$ | $(0,0,0,2)$ |
| $(1,0,3,2)$ | $(1,0,3,2)$ | $(0,2,0,0)$ |

把两匹配相加得到正规化单元计数。普通单元的每点原像数等于该计数。第二种颜色的每点原像数等于两倍的单元计数减去第一种颜色的原像数。若坐标生成元移动轨道中的输出点，该轨道对此坐标的固定计数贡献为零。若生成元固定该轨道上的每个输出点，奇数原像数便迫使每个输出点至少贡献一颗固定种子。若该生成元固定这些输出点且每点原像数为二，可把每点固定数从零改为二。普通轨道因此给 $u_i$ 加二，两点轨道给 $u_i$ 加一。三个坐标的选择彼此独立。表格四行从上到下各自给出以下三个计数集合的笛卡尔积。

$$
\begin{aligned}
&[0,1]\times[0,3]\times[2,4],\\
&\{0,2\}\times[0,2]\times[0,4],\\
&[1,2]\times[1,3]\times[0,3],\\
&\{0\}\times[0,4]\times[0,4].
\end{aligned}
$$

区间只取整数。把计数排序为 $x\le y\le z$ 后，总量上界给出 $x\le2$。$x=0$ 时用第四行。$x=1$、$z\le3$ 时用第三行。$x=1$、$z=4$ 时总量上界给出 $y\le3$，用第一行。$x=2$、$y=2$ 时用第二行。$x=2$、$y\ge3$ 时总量上界迫使 $y=z=3$，用第三行。

若 $k=2m$，反复分出一个倍率 $2$ 的向量。各坐标分出的量在 $\max(0,u_i-4(m-1))$ 与 $\min(4,u_i)$ 之间，总量至少为 $\max(0,\sum_i u_i-8(m-1))$ 且至多为 $8$。坐标与总量上界保证可在这些区间选出整数，剩下的向量满足倍率 $2(m-1)$ 的上界。若 $k\ge3$ 为奇数，排序为 $x\le y\le z$ 后，可以先取一个倍率 $1$ 的向量。$y\ge2$ 时取 $(0,2,2)$。$y<2$、$x\ge1$、$z\ge2$ 时取 $(1,1,2)$。$y<2$、$x=0$、$z>2(k-1)$ 时取 $(0,1,1)$，此时奇数预算的切割要求 $y=1$。其余情形取零。剩余向量满足偶数倍率 $k-1$ 的上界。对得到的实现作无交并，所有固定计数与预算相加，两路均匀边缘同时保留。

[三维完整固定计数谱](lean:D5/S3/ConceptDynamics/Attribution/ParityThreeCoordinateCounts.exact_three_coordinate_counts)

**偶数维恰有一个坐标固定四颗种子。** 保持两路均匀着色奇偶读出和坐标颜色作用。设维数 $n\ge4$ 为偶数，种子预算为 $N=2^{n+1}k$，其中 $k>0$。指定坐标 $i$ 后，固定计数 $z_i=4$、其余 $z_j=0$ 可实现，当且仅当
$$
k\text{ 为偶数}\qquad\text{或}\qquad 2k\ge n+2.
$$
四维时这等价于 $k\ge2$。[四维单坐标预算判据](lean:D5/S3/ConceptDynamics/Attribution/ParityFourSparseCounts.exact_four_sparse)。六维和八维的最小奇数倍率是五，十维和十二维的最小奇数倍率是七。

把偶、奇剖面写成坐标子集 $p,q$。除全一偶行 $p_\star$ 外，每个单元都有一条四点颜色轨道。全一行的各单元有两条两点轨道，由左侧颜色区分。普通单元的每点重数 $m$ 对相应剖面边缘贡献正规化计数 $m$。特殊单元的两种每点重数 $m^0,m^1$ 合计贡献 $(m^0+m^1)/2$。每个剖面的正规化边缘都是 $k$，全一行每种颜色的每点重数之和也等于 $k$。

若 $k$ 为奇数，全一行的每种颜色都在某列有奇重数。每个奇剖面非空，所以这两条奇重数轨道各贡献至少两颗固定种子，已经用完四颗的额度。故两条轨道都在 $q=\{i\}$，而每个奇重数的普通单元都满足 $p\cap q=\varnothing$。在 $n$ 个满足 $|q|=n-1$ 的列中，每列都需要全零行或全一行提供奇数的正规化贡献。其他偶剖面至少有两个一，与这些列都有交集，故对应普通单元的条目均为偶数。全零行与全一行分别至多有 $k$ 和 $k-1$ 单位可以给这些列。所以 $n\le2k-1$，由 $n$ 为偶数可改写为 $2k\ge n+2$。

若 $k$ 为偶数，选取互异坐标 $i,a,b$。给普通行 $\varnothing,\{i,a\}$ 与列 $\{i\},\{b\}$ 之间的四个单元各赋单位重数。只有 $(\{i,a\},\{i\})$ 贡献固定计数，且在 $i$ 处贡献四颗。这些行、列的正规化计数都是二。剩余的边缘缺额均为非负偶数，且两侧总缺额相等。用偶整数剖面矩阵填满缺额，特殊行的每个新增条目同时赋给两种颜色。各轨道重数的奇偶保持不变。逐轨道判据可同时取得每个固定输出点的最小固定种子数，即每点重数除以二的余数。

同一个四格块也可以取对角重数为二、反对角重数为零，沿用刚才的行列次序。行和、列和仍各为二，因而可以保留完全相同的偶数补全。这样所有重数都是偶数，按逐轨道最小固定计数实现时得到零颗固定种子。把四格各除以四，就是三位禁邻金字塔底面上从均匀律到对角律的概率变换。见 [@ex-ch39-fib-pyramid]。

奇数倍率只需在满足 $k_0\ge(n+2)/2$ 的最小奇数 $k_0$ 上构造。更大的奇数倍率仍由偶整数矩阵补齐。考虑左右顶点分别为偶、奇剖面的二分图。普通边恰为 $p\cap q=\varnothing$，全一行 $p_\star$ 可连任意奇剖面。需要一个子图，其中 $p_\star$ 和 $\{i\}$ 的度数为偶，其余顶点的度数为奇。所有度数至多为 $k_0$，两个偶度顶点的上界为 $k_0-1$。

由此子图构造重数。选中的普通边赋单位重数。在全一行、$q=\{i\}$ 处给两种颜色各赋一个单位。将全一行的选中边平均分给两种颜色，在每条边对应的颜色重数上加二。这样全一行两种颜色的和相等，两侧的正规化边缘全为奇数且至多为 $k_0$。再用偶整数矩阵补齐偶数缺额。取每条轨道的最小固定计数，就只有全一行的两条奇重数轨道在 $i$ 处共贡献四颗固定种子。

先构造一个满足度数限制、恰有两个分支的森林。在 $n$ 个重量为 $n-1$ 的列中，选 $k_0$ 个连到全零行，形成一棵星形树，其中 $k_0\le n-1$。把另外 $n-k_0$ 列连到全一行，并从全一行留出一条连接其他层的边。全一行的度数于是为 $n-k_0+1\le k_0-1$。

对于剩余普通行，用奇剖面 $q$ 的补集 $r$ 表示右顶点，允许边变成 $p\subseteq r$。把偶秩 $a=2,4,\ldots,n-2$ 与紧邻的奇秩 $a+1$ 配对。相邻两秩的包含图经逐次交换元素可以连通，坐标置换在边上可递。两侧度数分别为 $n-a$ 和 $a+1$。

若 $2\le a\le n-4$，记两种度数中的较小者、较大者为 $\delta,\Delta$。这张图的边连通度等于 $\delta$。在所有最小割中取顶点数最小的一侧。顶点数最少的一侧至多含一半顶点。若两个不同平移相交，其并集仍是真子集。此时割函数的次模性迫使交集也是最小割的一侧，与顶点数最少的选择矛盾。若这一侧含一条边，边传递性会使每条边都落入某个平移，违背连通性。故这一侧为独立集，相应的割至少有 $\delta$ 条边。现在删除顶点集 $S$，若有多个分支，每个分支至少有 $\delta$ 条边通往 $S$，而 $S$ 至多接触 $\Delta|S|$ 条边。因此分支数至多为 $\Delta|S|/\delta$。只要这些秩对存在，就有 $\Delta/\delta\le(n-2)/3\le k_0-3$。最后一个不等式在 $n=6$ 时直接成立，$n\ge8$ 时由 $k_0\ge(n+2)/2$ 得到。Win 的韧度定理给出每个秩对内最大度数至多为 $k_0-1$ 的生成树。 [Win，1989](https://doi.org/10.1007/BF01788671)

在最高的秩对中，偶行由它省略的两个坐标标识，奇列由它唯一的一位一标识。所以每个左顶点对应右侧完全图的一条边。取该完全图中一条以 $i$ 和另一个坐标为端点的 Hamilton 路径，将路径上每条边用对应的左顶点细分。对路径外的边定向，使每个顶点的入度和出度相差至多一。可配对奇度顶点并加边，沿 Euler 回路定向，再删去所加的边。把路径外的各左顶点作为叶连到该边的终点，就得到这个秩对的生成树。路径内部的右顶点度数至多为 $2+\lceil(n-3)/2\rceil=n/2+1$，两个端点的度数至多为 $1+(n-2)/2=n/2$。

从较低秩对的左顶点向下一秩对的右顶点加一条包含边，逐对连接。进入最高秩对的边接到 $i$ 之外的路径端点。把全一行的星形树连到第一个秩对的右边。若只有最高秩对，就接到同一个 $i$ 之外的端点。中间秩对接入和接出的顶点分属两侧，每个顶点至多多接一条边。最高秩对中 $i$ 处的度数仍至多为 $k_0-1$。所得森林恰有两个分支，并满足所需度数上界。

第一棵星形树的 $k_0+1$ 个顶点都要求奇度，顶点数为偶数。整张图有 $2^n$ 个顶点，故另一棵树也含偶数个顶点，其中恰有两个要求偶度。在树上可以自叶向根选边，使任意给定的偶数个顶点恰为奇度顶点。每次只在叶的度数奇偶需要时选取通往父顶点的边，并更新父顶点剩余的奇偶要求。每条选中边对总度数贡献二，所以根的要求自动满足。将这一构造用在上述森林上便得到所需子图。

每棵树的选边步骤可用[连通图度数奇偶判据](lean:D5/S3/Combinatorics/Graph/Walks/PrescribedDegreeParities.exact_parity_subgraph)。

**奇数倍率下总固定计数的下界。** 当偶数维数 $n\ge6$ 且倍率 $k$ 为奇数时，两个高重量层给出
$$
\begin{aligned}
\frac14\sum_i z_i \ge 1
&+\max(0,n+1-2k)\\
&+\max\left(0,\binom{n}{2}+1-nk\right).
\end{aligned}
$$

沿用单坐标论证的正规化轮廓矩阵。在全一行，每列的两种每点原像数具有相同奇偶性，因为它们的和与普通行贡献相加得到偶数的着色列和。记两者的均值为 $b(q)$，记两种原像数都为奇数的列的 $|q|$ 之和为 $S$。以四颗固定种子为一个单位，这些列至少贡献 $S$ 个单位。每种特殊颜色的原像数之和都是 $k$，所以至少有一列是这种情形。记重量 $n-1$ 的列以外的 $b(q)$ 总和为 $\ell$，记单元素列的 $b(q)$ 总和为 $s$。

这张表来自同一个给定种子作用的联合纤维。偶数维中，右侧两种颜色处在同一轨道。除全一偶轮廓外，左侧也能独立换色。每个坐标的实际固定数至少为两倍的奇数表项数，求和只包括该坐标同时落在两侧轮廓的表项，并计入两种左侧颜色。 [从种子作用提取着色表](lean:D5/S3/ConceptDynamics/Attribution/ParityColouredTableExtraction.extract_coloured_subsets)

在 $n$ 个重量 $n-1$ 的列中，全零与全一行合计最多贡献 $2k-\ell$ 个单位。没有从这两行得到贡献的每列都需要非零普通行中的一个奇数单元，而该行轮廓必与此列相交。这至少贡献 $\max(0,n-2k+\ell)$ 个固定计数单位。另一方面，$\binom{n}{2}$ 个重量 $n-2$ 的行各需一个奇数单元。单元素列最多为这些单元提供 $nk-s$ 个单位。每个剩余行都需要在重量至少为三的列取得奇数单元，因此各贡献至少一个固定计数单位。若两个论证选中同一单元，其行重为 $n-2$，列重为 $n-1$，交集至少有 $n-3$ 个坐标，足以计入两份贡献。

记 $A$ 为全零行和全一行在重量 $n-1$ 的列上的质量之和，记 $B$ 为重量 $n-2$ 的行在单元素列上的质量之和。保留这两个实际读数时，以四颗固定种子为单位的下界为 $S+\max(0,n-A)+\max(0,\binom{n}{2}-B)$。由 $A\le 2k-\ell$ 和 $B\le nk-s$ 得到上面的两个缺额。[保留实际质量的矩阵下界](lean:D5/S3/ConceptDynamics/Attribution/ParityOddRankBounds.weighted_rank_deficits_le_intersections)

将两个缺额与 $S$ 相加。若特殊行有一个单元素列的两个原像数均为奇数，$S$、$\ell$ 与 $s$ 都至少为一。若这样的列重量更大，则 $S\ge3$，足以补上两个正部项各增加的一个单位。这就得到上式。[只依赖维数和倍率的矩阵下界](lean:D5/S3/ConceptDynamics/Attribution/ParityOddRankBounds.fixed_from_odd_margins)

还可以同时使用多个高偶秩。对每个阈值 $r$，取重量至少为 $r$ 的普通偶行，排除全一行。记行数为 $H_r$。重量至多为 $n-r$ 的奇列有 $L_r$ 个，最多提供 $kL_r$ 单位质量。若普通行的奇数单元因此计入这一割，则 $r$ 落在区间 $(n-|q|,|p|]$。这个整数区间的长度至多为 $|p\cap q|$，所以不同阈值可占不同位置。最高奇秩的列割另占位置 $2$。选取全一行一个两种颜色均为奇数的列。它提供一个基准单位，并补上各割中因该列没有进入可用容量而损失的单位。

对任意有限集合 $R\subseteq\{4,\ldots,n-2\}$，以四颗固定种子为一计数单位，所得表下界为
$$
1+(n+1-2k)_+ +\sum_{r\in R}(H_r+1-kL_r)_+ ,
\qquad (x)_+=\max(0,x).
$$
例如 $n=16$、$k=3$ 时，$H_{12}=\binom{16}{12}+\binom{16}{14}=1940$、$L_{12}=\binom{16}{1}+\binom{16}{3}=576$，而 $H_{14}=120$、$L_{14}=16$。两条行割的缺额为 $213$ 和 $73$，最高奇秩的缺额为 $11$，所以 $R=\{12,14\}$ 给出 $\sum_i z_i\ge4(1+11+213+73)=1192$。[同一表上的多秩下界](lean:D5/S3/ConceptDynamics/Attribution/ParityStackedRankBounds.stacked_fixed_from_odd_margins)

在同一张表上做行割和列割时，可以直接比较奇偶性。对行阈值 $r$，目标是重量至少为 $r$ 的普通偶行。如果一条目标行的总质量与它在重量至多为 $n-r$ 的奇列上的质量奇偶性不同，就计这一行。对列阈值 $r$，目标是重量大于 $n-r$ 的奇列。如果一条目标列的总质量与它从全一行及重量小于 $r$ 的行收到的质量奇偶性不同，就计这一列。边缘质量可以彼此不同，也可以为奇数或偶数。

每条计入的行或列，在用于比较奇偶性的块之外至少有一个奇数单元。若同一阈值同时用在两侧，取较大的计数，相等时选行。对选中一侧的每个目标，在块外选一个奇数单元。在同一阈值上，这些单元各自属于不同的行或不同的列，因此互不相同。普通单元 $(p,q)$ 只能在 $(n-|q|,|p|]$ 内被选中的阈值上承担计数。该区间含至多 $|p\cap q|$ 个整数。因此，每条奇偶差都恰由一次选取承担，逐阈值求和后至多为普通奇数单元的交集大小之和。[任意边缘的双向秩割](lean:D5/S3/ConceptDynamics/Attribution/ParityMixedRankBounds.mixed_rank_lower)

边缘均为奇数时，比较块内的质量为偶数的目标恰好被计入。特别地，块内质量为零的目标都会计入，所以每侧计数至少为目标数减去块内总质量，减法截断在零。记 $U_r$ 为重量大于互补秩的奇列数，$D_r$ 为重量小于 $r$ 的偶行数。

计算种子数时，设 $n$ 为偶数、各边缘均为奇数 $k$。记 $S$ 为全一行的固定计数贡献，以四颗固定种子为一单位。选一个两种颜色的原像数均为奇数的列 $q_*$，故 $S\ge |q_*|$。若 $|q_*|\le n-r$，低重量列的质量至少有一个单位来自全一行，行割可用的质量至多为 $kL_r-1$。这个单位也落在列割的目标列之外，因此目标列从低重量行和全一行收到的质量至多为 $k(D_r+1)-1$。若 $|q_*|>n-r$，每个对应的缺额估计至多少一个单位。若行阈值集 $R$ 和列阈值集 $C$ 互不相交，且各阈值都至多为 $n-1$，则总共至多少 $|q_*|-1$ 个单位，因为这些阈值落在 $(n-|q_*|,n-1]$。加上 $S$ 得到

$$
\frac14\sum_i z_i
\ge 1 + \sum_{r\in R}(H_r+1-kL_r)_+
       + \sum_{r\in C}(U_r+1-k(D_r+1))_+ .
$$

当 $n=16$、$k=3$ 时，取 $R=\{12,14\}$ 和 $C=\{2,4\}$。阈值 $4$ 计入重量 $13$ 和 $15$ 的 $576$ 个奇列。重量 $0$ 和 $2$ 的偶行有 $121$ 个，加上全一行后，供给上限为 $3(121+1)$，所以这一列割在下界中贡献 $576+1-3(121+1)=211$。四条割合起来给出 $1+213+73+11+211=509$ 个计数单位，即 $\sum_i z_i\ge2036$。

当 $k=1$ 且 $n$ 为偶数时，最小预算的完整谱给出更强的精确值。取偶校验割中的全一字，得到 $\sum_i(M-a_i)\ge M$，其中 $M=2^{n-2}$。用 $z_i=4(M-a_i)$ 得到 $\sum_i z_i\ge 2^n$。要在指定坐标 $j$ 处达到下界，令 $a_j=0$，其余 $a_i=M$。只有在割字为除 $j$ 外全一时，割的所有项才为零，但这个字有奇重量。每个偶校验割因此至少有一项等于 $M$。于是可以取 $z_j=2^n$、其余坐标为零。

**由着色表构造种子。** 设 $n\ge2$，倍率为 $k$。令 $m(p,q,c)$ 为偶轮廓 $p$、奇轮廓 $q$ 与左侧颜色 $c$ 的非负整数权重。同一权重用于右侧两种颜色。对每个 $(p,c)$，沿 $q$ 的和为 $k$。对每个 $q$，沿 $(p,c)$ 的和为 $2k$。除全一偶轮廓外，同一 $(p,q)$ 的两个左侧颜色权重相等。坐标平移保留轮廓，并在全一轮廓上保留颜色，因此这些权重在输出轨道上恒定。每个输出对的联合纤维基数等于其表项。逐轨道取每点纤维基数的奇偶余数，可用同一个含 $2^{n+1}k$ 颗种子的等变作用同时达到各坐标的最小固定数。坐标 $i$ 的计数为对满足 $i\in p\cap q$ 的单元和两种左侧颜色求和，每项为 $2(m(p,q,c)\bmod 2)$。 [着色奇偶表的种子实现](lean:D5/S3/ConceptDynamics/Attribution/ParityColouredTableRealization.realize_coloured_table)

当 $k=3$ 时，六维和八维的总固定计数下界分别为八和三十六。整数轨道表达到这两个下界。在所核对的坐标顺序中，它们给出的固定计数向量分别为 $(0,8,0,0,0,0)$ 与 $(16,0,0,8,4,0,0,8)$。

::: {.theorem #thm-omega-marked-parity-support lean="D5/S3/ConceptDynamics/Attribution/ParitySeedSupport.binary_support_iff" title="逐坐标固定种子预算的二值判据"}
设维数 $n\ge2$ 为偶数，倍率 $k$ 为奇数，给定非负整数预算 $b_i$。存在一个在两个异奇偶切片上都具有均匀边缘的等变实现，使用 $2^{n+1}k$ 颗等权种子，并使每个坐标子群的固定种子数同时不超过 $b_i$，当且仅当存在满足下列条件的二值表 $e(p,q)$ 与一个标记列 $q_*$。行 $p$ 遍历偶子集，列 $q$ 遍历奇子集，记全一行即全坐标集为 $P$。

- 底质量取 $e(p,q)$，但若 $e(P,q_*)=0$，则该格的底质量取 $2$。每行和每列的底质量之和均为不超过 $k$ 的奇数。
- 对每个坐标 $i$，
  $$
  4\left(\sum_{p\ne P}\sum_{q:\,i\in p\cap q}e(p,q)+\mathbf{1}_{i\in q_*}\right)\le b_i .
  $$
:::

::: {.proof}
必要性从给定实现提取着色表，取两色均值的奇偶位（标记格均值为正偶数时取底质量 $2$）并标记两色皆奇的列；充分性将各行列离 $k$ 的偶数差额折半作整数运输表再双倍加回以保奇偶，普通行双色同权、全一行先分标记列各一单位再成对分摊，即可由着色表实现达到上式。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-omega-marked-parity-forest lean="D5/S3/ConceptDynamics/Attribution/ParitySeedForest.forest_support_iff" title="逐坐标固定种子预算可以用森林判定"}
设维数 $n\ge2$ 为偶数，倍率 $k$ 为奇数。存在一个在两个异奇偶切片上都具有均匀边缘的等变实现，使用 $2^{n+1}k$ 颗等权种子，并使各坐标子群的固定种子数同时不超过给定的非负整数预算 $b_i$，当且仅当 [@thm-omega-marked-parity-support] 的条件可以由一张无环的标记二值表满足。图的顶点为行与列，边恰是取值为一的单元。
:::

::: {.proof}
取满足预算与同一标记列且选边最少的二值表；若含环，删去该环使环上顶点度数各减 $2$（若含标记格则其底质量改取 $2$），仍保持各边缘为不超过 $k$ 的奇数且不增坐标计数，与最少边数矛盾；反之标记森林直接满足二值判据。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-omega-marked-parity-factor lean="D5/S3/ConceptDynamics/Attribution/ParitySeedFactor.parity_factor_budget_iff" title="逐坐标固定种子预算的奇偶因子判据"}
设维数 $n\ge 2$ 为偶数，倍率 $k$ 为奇数。对于两个相反奇偶切片上的均匀边缘，存在一个使用 $2^{n+1}k$ 个等权重种子的等变实现，同时满足各坐标子群的非负整数固定种子预算 $b_i$，当且仅当存在下述子图。

以偶集合 $p$ 和奇集合 $q$ 为二分图的两侧顶点。选一个标记奇集合 $q_*$，并从候选边中排除全一行 $U$ 与 $q_*$ 之间的边。再选择是否把该边计入原二值表。若计入，$U$ 和 $q_*$ 在子图中都须为不超过 $k-1$ 的偶度。若未计入，则要求 $k\ge3$，且两端都须为不超过 $k-2$ 的奇度。其余顶点均须为不超过 $k$ 的奇度。若 $F$ 是所选的子图边集，则每个坐标 $i$ 都须满足
$$
4\left(\mathbf{1}_{i\in q_*}+\sum_{\substack{(p,q)\in F\\p\ne U}}\mathbf{1}_{i\in p\cap q}\right)\le b_i .
$$
:::

::: {.proof}
从标记二值表删去标记格边并记录其二值位，两端剩余度数分别为原奇数底质量和减 $1$（偶度）或减 $2$（奇度且需 $k\ge3$）；按记录位恢复即得反向构造，且双向均保持全一行标记列与普通格预算。完整证明由 Lean 内核检查。
:::

**最小化加权固定种子数。** 给每个坐标赋非负权重 $\lambda_i$。固定 $q_*$ 及标记位后，边 $(p,q)$ 的费用在 $p\ne U$ 时为 $4\sum_{i\in p\cap q}\lambda_i$，在 $p=U$ 时为零。加上常数 $4\sum_{i\in q_*}\lambda_i$ 即得总费用。对每个标记列与标记位求最小值并取其中最小者。逐坐标的等价判据保证，任何实际计数向量都支配一个可行子图的分数，且每个可行子图的分数都支配一个实际计数向量。非负权重保留这两组不等式，因此两侧的最小加权总数相同。

每个顶点的允许度数构成奇偶区间。文献中的带权奇偶因子算法可将这种度数约束化为带权匹配，运行时间对显式二分图的规模为多项式。偶、奇两侧各有 $2^{n-1}$ 个顶点，因此这个规模随维数指数增长。逐坐标预算仍由定理中的一组不等式共同给定。匹配算法在这里求解的是没有额外坐标上界的单个加权目标。[Shao 与 Živný，第 1 节](https://doi.org/10.4230/LIPICS.ISAAC.2023.57)

::: {.theorem #thm-omega-single-coordinate-axis-factor lean="D5/S3/ConceptDynamics/Attribution/ParitySeedAxisFactor.axis_budget_iff" title="单坐标固定种子预算的布尔格判据"}
设维数 $n\ge2$ 为偶数，倍率 $k$ 为奇数。给定坐标 $i$ 和非负整数预算 $b$。对两个相反奇偶切片上的均匀边缘，存在一个使用 $2^{n+1}k$ 个等权重种子的等变实现，使坐标 $i$ 的固定种子数至多为 $b$ 且其余坐标全为零，当且仅当存在下述子图。

左右两侧的顶点均为其余 $n-1$ 个坐标的全体子集。令 $T$ 为这些坐标的全集。候选边 $A\to B$ 满足 $A\subseteq B$ 或 $A=T$，并排除 $T\to T$。可以选以下两组度数条件中的一组。第一组要求两侧的 $T$ 都为不超过 $k-1$ 的偶度。第二组要求 $k\ge3$，且两侧的 $T$ 都为不超过 $k-2$ 的奇度。其余顶点均须为不超过 $k$ 的奇度。若所选边中有 $c$ 条满足 $A\ne T$ 且 $|A|$ 和 $|B|$ 均为奇数，则须有 $4(1+c)\le b$。
:::

::: {.proof}
其余坐标零预算迫使标记列为 $\{i\}$ 且普通边在 $i$ 外不交；置 $A=p\setminus\{i\}$、$B=q^{\mathrm c}\setminus\{i\}$ 使交集条件化为 $A\subseteq B$，原奇偶性唯一复原 $(p,q)$ 且 $i\in p\cap q$ 当且仅当 $|A|,|B|$ 皆奇，全一行与标记列均映到 $T$，由奇偶因子判据即得等价。完整证明由 Lean 内核检查。
:::

**只允许相邻秩的边。** 可以在完整包含图中施加额外约束：普通边只允许 $A=B$ 或 $A\subsetneq B$ 且 $|B|=|A|+1$。例外行 $T$ 的出边和两组度数条件照用。这个受限图的最小预算给出完整包含图最小预算的上界。

::: {.theorem #thm-omega-rank-cut-diagonal-parity lean="D5/S3/Combinatorics/Graph/RankCuts/RankedBipartiteDiagonalParity.diagonal_parity" title="二分图的秩割与对角奇偶性"}
取同一有限顶点集的两个副本，每个顶点赋自然数秩 $\rho$，每个有序顶点对赋非负整数边重 $e(A,B)$。选定一个例外行 $T$ 及自然数秩 $r<\rho(T)$。除 $T$ 行外，正重边须满足 $A=B$ 或 $\rho(A)<\rho(B)$。假设秩不超过 $r$ 的每个顶点在左右两侧的总边重均为奇数。则
$$
\sum_{\rho(A)=r} e(A,A)
\equiv
|\{A:\rho(A)=r\}|+\sum_{\rho(B)\le r} e(T,B)
+\sum_{\rho(A)<r<\rho(B)} e(A,B)
\pmod 2.
$$
:::

::: {.proof}
对秩不超过 $r$ 的左右前缀分别求和并消去内部边，得跨割流出量与来自 $T$ 的流入量同奇偶；将秩 $r$ 各行的总边重拆为对角边重与该层流出量代入即得上式。完整证明由 Lean 内核检查。
:::

在单坐标布尔格中取 $\rho(A)=|A|$，所选边的边重为一，其余为零。对于每个低于 $T$ 的奇秩，上式约束该层计费对角边数的奇偶性。若普通边仅允许包含关系的覆盖边或对角边，越秩项为零，剩下的两项为该层大小与例外行流入秩前缀的边数。若允许完整包含关系，一条普通边会对严格夹在其起点与终点之间的每个秩贡献一次，即使该边本身的费用为零。

::: {.theorem #thm-omega-rank-capacity lean="D5/S3/Combinatorics/Graph/RankCuts/RankedBipartiteCapacity.paid_edges_ge_rank_capacity" title="奇秩的容量缺口给出计费边重下界"}
沿用同一有限顶点集的两个副本、自然数秩 $\rho$ 和非负整数边重 $e(A,B)$。除 $T$ 行外，每条正重边都满足 $A=B$ 或 $\rho(A)<\rho(B)$。普通行列的总边重都在 $1$ 和 $k$ 之间。对任意低于 $\rho(T)$ 的有限奇秩集合 $R$，令
$$
\begin{aligned}
L_r &= |\{A:\rho(A)\le r\}|-k|\{A:\rho(A)<r\}|-\sum_{\rho(B)\le r}e(T,B),\\
H_r &= |\{A\ne T:\rho(A)\ge r\}|-k|\{A\ne T:\rho(A)>r\}|-\sum_{A\ne T,\ \rho(A)\ge r}e(A,T) .
\end{aligned}
$$

则从普通奇秩行到奇秩列的总边重满足
$$
\sum_{\substack{A\ne T\\\rho(A),\,\rho(B)\ \mathrm{odd}}} e(A,B)
\ \ge\ \sum_{r\in R}\max(0,L_r,H_r).
$$
:::

::: {.proof}
秩至多为 $r$ 的列需求扣除低于 $r$ 的行与 $T$ 行供给后须由秩 $r$ 对角边补齐（得 $L_r$），秩至少为 $r$ 的普通行供给扣除高于 $r$ 的列与 $T$ 列容量后亦然（得 $H_r$）；不同奇秩的对角边互不相交，求和即得下界。完整证明由 Lean 内核检查。
:::

**八维算例。** 取倍率三，只允许坐标零使用固定种子。完整包含图的最小预算恰为 $36$。若把普通边限制为自配边和只增加一个元素的边，每个满足原度数条件的因子至少需要 $40$ 颗固定种子。全子集行的许可边和两个标记端点的度数条件沿用原判据。

把七个自由坐标编码为七位二进制掩码，显式边表逐行列出所连的列。普通行和列的度数各为一或三，全子集行和列的度数各为二。普通边里有八条连接两个奇秩子集，加上标记的一个单位，得到 $4(1+8)=36$。这也是下界（手工推导）：两份全子集的度数各至多为二，[@thm-omega-rank-capacity] 的缺口满足 $L_1\ge8-3-2=3$、$H_5\ge28-21-2=5$，所以付费的普通边至少有八条。 [完整包含图的显式边表](https://github.com/the-omega-institute/trureturing/blob/99910d8778ff3e4afabaa62f42288fd0e7d78d35/D5/S3/ConceptDynamics/Attribution/ParitySeedAdjacentRanks.lean#L320-L335)

对受限图，普通付费边都在同一奇数秩的两个相同子集之间。记秩 $r$ 的付费边数为 $d_r$。秩零、一共八个列顶点，每个需要至少一条边。空集行至多给三条，全子集行至多给两条，因此 $d_1\ge3$。秩六有七行，其中给秩七列的边至多两条，因此秩六至少有五条自配边。秩六的七列合计容量至多二十一，留给秩五行的边至多十六。秩五有二十一行，因此 $d_5\ge5$。

如果只有八条普通付费边，那么 $d_1=3$、$d_5=5$、$d_3=0$，而全子集行的两条边都必须进入秩零或一。秩三的三十五行均为奇度，此时它们的边必须进入秩四，因而跨过这道秩割的边数为奇数。另一方面，秩零至三的行与列由相同的子集索引，度数之和同奇偶。两边扣掉割内边之后，出割边数必须和入割边数同奇偶。入割边恰好是全子集行送来的两条，故出割边数为偶数。至少九条普通付费边，加上标记的一单位，共需至少 $4(1+9)=40$ 颗固定种子。

再取维数 $16$、倍率 $3$，用容量缺口来估计完整包含图的预算。单坐标布尔格有 $15$ 个自由坐标，每层大小为 $\binom{15}{r}$。标记边原先被选中时，两份 $T$ 的度数至多为 $2$，所以公式中的两项例外边重之和各自至多为 $2$。对 $r=1,3$，低侧缺口分别至少为 $11,211$。对 $r=11,13$，高侧缺口分别至少为 $213,73$。所以任何满足其余坐标预算为零的实现，至少需要 $4(1+11+211+213+73)=2036$ 颗在所选坐标固定的种子。这里的 $1$ 来自标记列。若标记边原先未被选中，两份 $T$ 的度数至多为 $1$。同样四个缺口的下界各增加一单位，该情形的下界为 $4(1+512)=2052$。

四个容量缺口只用到其余十五个坐标的秩层大小。因此，只允许任意指定的一个坐标有固定种子时，完整包含图的预算下界仍为 $2036$。下面的取等构造给在坐标 $0$。交换 $0$ 与指定坐标的标签，并对两侧子集同时重标号，会保留包含关系、秩、度数和计费边数。因此完整包含图的最小预算在每个指定坐标上都等于 $2036$。[坐标重标号下的预算等价](lean:D5/S3/ConceptDynamics/Attribution/AxisBudgets/CoordinateRelabel.axis_feasibility_iff) · [任意标记坐标的下界](lean:D5/S3/ConceptDynamics/Attribution/AxisBudgets/DimensionSixteenCovers.full_budget_ge)

**由秩切口的奇偶性估计跨秩边数。** 在秩 $r$ 处，计算起点秩严格低于 $r$、终点秩严格高于 $r$ 的普通边数。每条这样的边至少跨过一层秩。按秩从小到大取样，对每个样本只保留边数的奇偶，并在序列两端各补一个零。一条跨秩边穿过的样本连成一段。每次奇偶改变都至少有一条边在该处开始或停止计数，而一条边至多有两个这样的边界。所以奇偶改变次数至多是跨秩边数的两倍。[奇偶变化上界的 Lean 证明](lean:D5/S3/Combinatorics/Graph/RankCuts/RankedIntervalParity.changes_le_twice_jumps)

$1,0,1$ 补零得到 $0,1,0,1,0$，要求至少两条跨秩边。$1,1,1$ 补零得到 $0,1,1,1,0$，要求至少一条。若要达到任一下界，还须把跨秩边的端点放在允许的包含边上，并同时满足因子的度数和预算约束。

::: {.theorem #thm-omega-fourteen-two-rank-jumps lean="D5/S3/ConceptDynamics/Attribution/AxisBudgets/DimensionFourteenJumps.two_jumps_at_640" title="十四维预算 640 以内至少有两条跨秩边"}
取维数 $14$、倍率 $3$，任意指定一个坐标。沿用完整包含图的支撑规则和两种标记边度数模式。每个计费预算至多为 $640$ 的二值因子，至少有两条普通边满足 $|B|\ge |A|+2$。
:::

::: {.proof}
其余 $13$ 个坐标的秩 $1,3,11$ 容量缺口至少为 $9,100,50$，恰好耗尽预算 $640$ 容许的全部 $159$ 条普通计费边；从而例外行 $T$ 恰有两条边落入秩 $0,1$，秩 $5,7,9$ 无对角边，代入 [@thm-omega-rank-cut-diagonal-parity] 得跨秩边数奇偶呈 $1,0,1$，补零后四次翻转迫使至少两条跨秩边。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-omega-fourteen-two-rank-jumps-attainment lean="D5/S3/ConceptDynamics/Attribution/AxisBudgets/DimensionFourteenAttainment.result" title="十四维中两条跨秩边已经足够"}
取维数 $14$、倍率 $3$ 和标记坐标 $0$。在完整包含图上，存在满足度数与支撑条件的二值因子，计费预算至多为 $640$，且恰有两条普通跨秩边。
:::

::: {.proof}
证书以 $13$ 位二进制掩码显式给出满足度数与支撑条件且含 $159$ 条计费边（预算 $4(1+159)=640$）的二值边表；普通行中仅掩码 $15\to63$ 与 $255\to1023$ 两条边跨秩，而 [@thm-omega-fourteen-two-rank-jumps] 迫使二者皆被选中。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-omega-sixteen-full-budget lean="D5/S3/ConceptDynamics/Attribution/AxisBudgets/DimensionSixteen.full_budget_iff" title="十六维完整包含图的精确预算"}
取维数 $16$、倍率 $3$，只允许坐标 $0$ 有非零固定种子预算。对任意非负整数 $b$，完整包含图中的因子满足预算 $b$ 当且仅当 $b\ge2036$。这里的可行性指存在满足前述度数、支撑和计费条件的因子。
:::

::: {.proof}
四个容量缺口给出必要性；取等构造在两侧 $2^{15}$ 个子集上显式核验含 $508$ 条计费边（仅一条从前四个自由坐标连到前十个自由坐标的跨秩边）的二值边表，对所有 $b\ge2036$ 均可行。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-omega-sixteen-cover-budget-lower lean="D5/S3/ConceptDynamics/Attribution/AxisBudgets/DimensionSixteenCovers.cover_budget_ge" title="十六维相邻秩图的预算下界"}
取同样的维数、倍率和坐标。若普通边仅允许对角边或恰好增加一个元素的包含边，且 $T$ 的出边及两种度数选择仍按前述规则，那么任何可行预算 $b$ 都满足 $b\ge2044$。
:::

::: {.proof}
若 $T$ 至多送出一条边到秩 $0$–$3$，秩 $1$ 与秩 $3$ 缺口各增至少 $1$；若送出两条，则秩 $5,7,9$ 皆为奇数层且无普通跨秩边，由对角奇偶公式各需至少一条计费对角边；两种情形均需至少 $510$ 条计费边，预算至少为 $4(1+510)=2044$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-omega-sixteen-cover-refutation lean="D5/S3/ConceptDynamics/Attribution/AxisBudgets/DimensionSixteen.result" title="相邻秩限制会排除预算 2036 下的可行性"}
在同样的十六维模型中，预算 $2036$ 下完整包含图的可行性不能推出相邻秩图的可行性。
:::

::: {.proof}
完整包含图在 $2036$ 即可行，相邻秩图的下界为 $2044$。完整证明由 Lean 内核检查。
:::

**有理边缘的等权最优校准。** 设 $G$ 作用于有限输入集 $X$ 与有限输出集 $Y$，$P$ 是 $G$-协变概率核，$H$ 是任意子群。若存在正整数 $m$ 使所有 $mP(x,y)$ 为整数，则某个等权种子律达到 $H$ 固定质量的最大值。种子数可取 $m|\det B|$，其中 $B$ 是下述整数矩阵在某个最优解正支撑上的可逆方形子式。

把每张确定性读出表 $t:X\to Y$ 在其 $G$-轨道 $O$ 内的权重统一记为 $q_O$。令 $A$ 的归一化行在列 $O$ 处取 $|O|$，单元格 $(x,y)$ 对应的行取 $|\{t\in O:t(x)=y\}|$，并令 $b$ 的相应条目为 $1$ 和 $P(x,y)$。再令 $c_O$ 为 $O$ 内被 $H$ 固定的表的个数。等变地把种子映到整张读出表会保留边缘，且每颗 $H$ 固定的种子都落到 $H$ 固定的表。反过来，可用正权重的表与求值读出实现任一可行表律。因此最大固定质量是 $Aq=b$、$q\ge0$ 下 $\sum_O c_Oq_O$ 的最优值。逐行独立抽样给出不变表律，归一化行使可行集有界。可行集闭合，所以最优值取得。

选取正支撑最小的最优解 $q$，记其正支撑为 $S$。若 $S$ 上的列相关，就有支撑于 $S$ 的非零向量 $v$ 满足 $Av=0$。选取 $v$ 的符号，使 $\sum_O c_Ov_O\ge0$。归一化行的系数均为正，故 $v$ 至少有一个负分量。沿 $v$ 增加步长，直到第一个正权重变成零。该步长是所有 $v_O<0$ 的 $q_O/(-v_O)$ 的最小值。新解保持可行，目标值至少等于原最优值，且正支撑更小，矛盾。因此 $S$ 上的列线性无关，可选择 $|S|$ 行形成可逆的 $B$。

令 $b_B$ 为这些行的右端。由 $Bq_S=b_B$ 和伴随矩阵恒等式，
$$
m(\det B)q_S=\operatorname{adj}(B)(mb_B).
$$
右侧是整数向量，故取 $N=m|\det B|$ 时，所有 $Nq_O$ 都是非负整数。在每条轨道 $O$ 上给每张表配 $Nq_O$ 个副本，群作用移动表并保留副本编号。归一化行给出恰好 $N$ 个副本。逐单元格计数得到边缘 $P$，且副本被 $H$ 固定当且仅当其表被 $H$ 固定，因此等权种子律达到同一最优值。空输入时只有一张空表，一个固定种子即可达到最大值 $1$。[有理核的等权最优校准定理](lean:D5/S3/ConceptDynamics/Attribution/UniformTableCalibration.uniform_kernel_optimum)。

若指定表律 $q$，任何等权实现都须给每张表恰好 $Nq_O$ 个种子原像。由副本构造，正整数 $N$ 可行当且仅当所有 $Nq_O$ 都是非负整数。若表权重均为有理数，可行种子数恰是各权重既约分母的最小公倍数的正倍数。只要有一个权重为无理数，指定表律便没有有限等权实现。若只要求达到最优值，最少种子数还需在所有权重为有理数的最优表律中取最小值。稀疏支撑论证与共同边缘下坐标置换对称的多边缘运输有相近结构。[Friesecke 与 Vögler，引理 5.1 和定理 5.1](https://arxiv.org/html/1801.00341#S5)

**从子群的固定质量估计正规闭包的固定质量。** 取一份有限校准，设种子集为 $S$，不变概率权重为 $a$。记 $N$ 为 $H$ 在 $G$ 中的正规闭包，$\alpha_K=a(S^K)$ 为子群 $K$ 的固定种子质量。对每个 $g\in G$，令 $B_g$ 为不被 $gHg^{-1}$ 固定的种子集。只计互不相同的集合，令 $r$ 为其数目，$\ell(s)$ 为其中包含种子 $s$ 的集合数。即使 $G$ 无限，$r$ 也有限，因为 $S$ 有限。

各 $B_g$ 都是 $B_1$ 的平移，所以质量同为 $1-\alpha_H$。种子被 $N$ 移动当且仅当它至少落入一个 $B_g$。按事件和按种子分别加总，得到

$$
r(1-\alpha_H)=\sum_{s\in S}a(s)\,\ell(s).
$$

若每颗被 $N$ 移动的正权重种子至少落入 $d$ 个不同事件，其中 $d\ge 1$，则

$$
\alpha_N\ \ge\ \max\!\left(0,\,1-\frac{r}{d}(1-\alpha_H)\right).
$$

始终可以取 $d=1$。事件有交叠时，只有每颗被移动的正权重种子都被重复计入，才能统一增大 $d$。

对差额公式，取任意非负整数 $d$，要求每颗被 $N$ 移动的正权重种子至少落入 $d$ 个不同事件。记 $L_K=1-\alpha_K$。被 $N$ 固定的种子落在所有失守事件之外，所以
$$
rL_H-dL_N=\sum_{s\in S\setminus S^N} a(s)\,(\ell(s)-d).
$$
右边每一项都非负。于是 $dL_N=rL_H$ 当且仅当每颗被 $N$ 移动的正权重种子恰好落入 $d$ 个不同事件。[精确差额与等号判据](lean:D5/S3/ConceptDynamics/Attribution/ConjugateFailureMultiplicity.normal_closure_loss_gap_and_eq)。

按事件重数加总的思路也用于有限事件并集的概率恒等式。[Kuai、Alajaji 与 Takahara，引理 1](https://fady-alajaji.github.io/Journal/d_math00.pdf)

对任意整数 $1\le d<r$，可以取等。让群由 $r$ 个独立的比特翻转与坐标循环移位生成。状态由一个 $d$ 元坐标集及该集合上的比特配置组成，群作用通过移位搬运坐标，通过翻转改变选中坐标的比特。令 $H$ 由一个坐标的翻转生成。它的共轭翻转逐个覆盖 $r$ 个坐标，对应事件是所选坐标集包含该坐标。这 $r$ 个事件互不相同，每个状态恰落入 $d$ 个事件。对全部状态取均匀权重，得到 $\alpha_H=1-d/r$、$\alpha_N=0$。把状态作为单输入核的输出，恒等读出达到这些质量。协变性迫使每颗被 $K$ 固定的种子读出于 $Y^K$，所以这也是该核对 $H$ 和 $N$ 分别可达到的最大值。

**哪些等权种子数能达到最优值。** 仍用确定性表的轨道计数。把每个轨道内被 $H$ 固定的表数加作矩阵的一行，得到整数矩阵 $M$。右端 $b'$ 包括总质量 $1$、各行边缘和最优固定质量 $V$。有理核的等权最优解保证 $V$ 为有理数。令 $m$ 为 $b'$ 的最小公分母，$w=mb'$。令 $J$ 包含那些至少在一个最优表律中有正权重的轨道，记相应的列矩阵为 $M_J$。

一份最优的等权校准把种子等变地送到读出表。同一轨道内每张表的原像数相同。表分布的固定质量至少等于种子的固定质量，且至多为 $V$，所以两者都等于 $V$。反过来，给每张表配同一轨道指定的副本数，群作用保留副本编号，就得到相同边缘和固定质量。因此实际可用的正种子数恰有如下形式
$$
N=mk,\qquad M_J n=k w,\qquad n\in\mathbb Z_{\ge0}^{J}.
$$
这里 $m\mid N$ 是因为 $Nb'$ 的每项都由计数给出。令 $h$ 为 $w$ 在整数商群 $\mathbb Z^{\operatorname{rows}(M)}/M_J\mathbb Z^J$ 中的元素阶。任一个可用的 $N$ 都是 $mh$ 的倍数。预算为正时，$J$ 之外的轨道的副本数为零，因为把可行计数向量除以 $N$ 就得到最优表律。整数计数定理同时处理所有事件行。反向构造中，任一子群固定某个副本，当且仅当它固定原表。[整数轨道计数的等价定理](lean:D5/S3/ConceptDynamics/Attribution/UniformOrbitCounts.orbit_event_counts_match_fiber)。

对每个 $J$ 中的轨道，取一个在该轨道上有正权重的最优解。取这些解的均值，就得到在 $J$ 上处处为正的最优解。约束 $M_J q=b'$ 为有理线性方程。消元给出有理特解和有理零空间基，因此可在同一解空间内把这个严格正解近似为严格正的有理解。选取该有理解的公分母 $Bm$，使其同时为 $m$ 的倍数。乘以 $Bm$ 后得到处处正的整数向量 $p$，满足 $M_Jp=Bw$。所以 $h$ 有限且整除 $B$。

取整数向量 $u$ 满足 $M_Ju=hw$。令 $b=B/h$，取 $k_0=1+\sum_{j\in J}|u_j|$，再令 $r=k_0b$。向量 $k_0p$ 与 $u+k_0p$ 均非负，分别实现 $mhr$ 与 $mh(r+1)$ 颗种子。原向量 $p$ 已实现 $mhb$ 颗种子。因为 $b$ 整除 $r$，归一化计数 $b$ 与 $r+1$ 互素。由两生成元的 Frobenius 界，对每个满足 $t\ge(b-1)r$ 的正整数 $t$，都能实现 $mht$ 颗种子。特别地，[整数纤维的周期与截断定理](lean:D5/S3/Combinatorics/NumericalSemigroup/IntegerFiberDegrees.eventual_counts)给出在严格正整数见证下的整除性和上述充分截断。若 $b=1$，则 $mh$ 的每个正倍数均可实现。低于充分阈值时仍由原来的非负整数方程判断可行性。空输入只有一张空表，此时每个正种子数都可行。仿射半群的一般导子定理见 [Bruns、Gubeladze 与 Trung，引理 4.2.1](https://arxiv.org/abs/math/0101116)。

对于包含归一化、核边缘和最优固定质量的这组事件，统一的预算定理从实数解构造正整数见证，并给出同一个正预算等价式、周期整除条件和充分截断值。[正预算的判据、周期与截断值](lean:D5/S3/ConceptDynamics/Attribution/ActiveOrbitBudget.eventual_uniform_event_budgets)

**用两个整数见证收紧截断界。** 沿用归一化次数 $b$ 的正向量 $p$ 和次数 $1$ 的有符号向量 $u$。把非负整数 $t$ 写成 $bq+r$，其中 $0\le r<b$。$p,u$ 的整数张成中存在次数为 $t$ 的非负向量，当且仅当
$$
qp+ru,\qquad (q+1)p+(r-b)u
$$
至少有一个逐坐标非负。这个整数张成中次数为 $t$ 的每个向量都可写成 $(t/b)p+c(u-p/b)$，其中 $c\equiv r\pmod b$。$c=0$ 对应的向量非负。若某个可行的 $c$ 非负，则 $r$ 位于 $0$ 与 $c$ 之间。若某个可行的 $c$ 为负，则 $r-b$ 位于 $c$ 与 $0$ 之间。由凸性，相应候选向量非负。[Lean 中的可行性等价定理](lean:D5/S3/Combinatorics/NumericalSemigroup/TwoWitnessResidues.nonnegative_at_nearest_residue)。

对每个余数 $r$，令 $q_r$ 为使任一候选向量非负的最小非负整数 $q$。$p$ 逐坐标严格为正，所以这些最小值存在。不断加上 $p$，就能得到同一余数类中其后所有的次数。余数类 $r$ 的最小次数为 $bq_r+r$，因此这个整数张成的截断值为 $\max_r(bq_r+r)-b+1$，也是全部非负整数解的截断值的上界。对行矩阵 $(2,3)$ 和 $w=1$，取 $p=(2,1)$、$u=(-1,1)$，得 $b=7$。按余数排列的最小次数为 $0,8,9,17,18,12,6$，截断值为 $12$。全部非负整数向量给出次数 $2a+3c$，其中 $a,c$ 是非负整数，截断值为 $2$。

**行分母固定时，所需种子数仍可增长。** 设有 $n\ge1$ 个由群逐点固定的输入。输出包括一个固定符号和 $n$ 对可独立翻转的符号。第 $i$ 行在固定符号与第 $i$ 对符号上各给权重 $1/3$。取 $H$ 为同时翻转所有符号对生成的子群。在边缘允许的表中，只有恒取固定符号的表被 $H$ 固定，因此固定质量至多为 $1/3$。赋予这张表权重 $1/3$，将余下的 $2/3$ 均匀分给每行都取本对符号的 $2^n$ 张表，可以达到上界。达到等号时，每一行的固定符号质量都已用尽，其余表只能落在这条大小为 $2^n$ 的轨道上。不变性决定每张剩余表的权重为 $1/(3\cdot2^{n-1})$。因此最优等权种子数恰为 $3\cdot2^{n-1}$ 的正倍数，尽管核和最优值的公分母始终为 $3$。

**整除条件在小种子数处可以不够。** 取互素整数 $a,b\ge2$，令 $q=a+b$，$B=\binom{q}{a}$。对称群 $S_q$ 固定两个输入。第一行均匀输出一个 $a$ 元子集，第二行均匀输出一个标签。输出中的子集与标签属于两个不相交的集合。取平凡子群 $H$，故最优值为 $1$。由于 $aB=q\binom{q-1}{a-1}$ 且 $\gcd(a,q)=1$，$q$ 整除 $B$，核和最优值的最小公分母为 $B$。

有正权重的表只能读出一对子集和标签。它们分成两条轨道，分别对应标签属于该子集与标签不属于该子集，大小为 $aB$ 和 $bB$。每一条轨道上的均匀分布都给出所需的两个边缘，所以两列都应计入。令每张表在两条轨道中的副本数分别为 $u,v$，则总种子数为 $B(au+bv)$。每个子集出现 $au+bv$ 次，每个标签出现 $B(au+bv)/q$ 次，故每个正的这种总数都实现校准。由两生成元的 Frobenius 定理，归一化种子数的精确阈值为 $(a-1)(b-1)$。例如 $a=2$、$b=3$ 时，$B=10$，预算 $10$ 不能实现，而 $20$ 以上的每个十的倍数都可实现。

**最好的两见证截断值仍可高于完整纤维的截断值。** 对行矩阵 $(2,3)$ 和目标 $1$，完整非负整数解的截断值为 $2$。在所有由正整数向量 $p$ 与满足 $2u_1+3u_2=1$ 的有符号整数向量 $u$ 所张成的整数格中，最小截断值为 $8$，由 $p=(1,1)$、$u=(-1,1)$ 达到。对 $t=8+4q+r$，其中 $0\le r<4$，向量 $(4+2q-r,r)$ 的次数为 $t$，坐标和为偶数。上述两个见证张成的正是所有坐标和为偶数的整数向量。[Lean 验证了截断值 8 的可达性和最小性](lean:D5/S3/Combinatorics/NumericalSemigroup/TwoThreeWitnessCutoff.best_two_witness_cutoff)。

为证下界，记 $d=|\det(p,u)|$。$u$ 的两个坐标异号，因此 $d\ge |u_1|+|u_2|\ge2$。若同一个整数张成能实现次数 $7$ 至 $10$，它必含次数为 $7$ 的唯一非负向量 $(2,1)$。这个向量与其余三个向量的行列式均被 $d$ 整除。次数 $8$ 给出 $-4$ 或 $3$。若为 $-4$，次数 $9$ 给出 $-1$ 或 $6$，迫使 $d=2$。若为 $3$，次数 $10$ 给出 $-5$ 或 $2$，二者都与 $d\ge2$ 且 $d\mid3$ 矛盾。若 $d=2$，坐标界迫使 $u=(-1,1)$，但 $(2,1)$ 与该 $u$ 的行列式为 $3$。因此这四个连续次数无法由同一个这样的整数张成全部实现。

## 39.3.3 形式化锚定主定理、文献与附录 E 边界、五大公理定量核验与迈向无外三元数本体 {#sec-ch39-26-3}

我们将量子力学五条公设的三元数投影映射定义、两个定理盒中的二十三项 Lean 4 内核定理、经典文献边界与定量核验正式确立如下：

::: {.definition #def-ch39-axiom-omega-five-qm-postulates-map title="从 AXIOM-Ω 三元数场到狄拉克—冯·诺依曼五大公设的五步几何投影映射（模型定义）"}
在每个基本单场因子 $\mathbb{T}_3$ 各自满足母公理 $\mathrm{AXIOM}\text{-}\Omega$（[@def-ch39-axiom-omega-ternary-comparison-closure]）的 $N$ 重并置三元数场丛 $(\mathbb{T}_3)^N$（$N \ge 1$）与[附录 E §E.5](appendix-e-s05-quantum-postulates.md#sec-appe-quantum) 的 `T1–T4`（含 `H5` 非上下文可加性与 `H7` 多场局域层析复合）显式桥接条件下，定义**量子力学五大公设几何涌现映射** $\mathfrak{Q}_\Omega = (\Pi_{\mathrm{I}}, \dots, \Pi_{\mathrm{V}})$（模型设定）：
(1) **态空间 $\Pi_{\mathrm{I}}$**：霍普夫盲区商 $\mathbb{T}_3 / S^1 \cong \mathbb{CP}^1$（多场经第 5 款复合延拓至 $\mathbb{CP}^{2^N-1}$）；
(2) **可观测量 $\Pi_{\mathrm{II}}$**：反自伴切生成元实轴翻转配标量零点偏置 $\hat{A} = a_0 I_2 + \hat{\mathbf{i}}\mathbf{X} = \hat{A}^\dagger$ 与标准泡利基李括号换位子 $[\hat{\sigma}_x, \hat{\sigma}_y] = 2\hat{\mathbf{i}}\hat{\sigma}_z$；
(3) **玻恩定则 $\Pi_{\mathrm{III}}$**：盲区规范不变往返射线核 $P(\phi_k\mid\psi) = \lvert\langle\phi_k\mid\psi\rangle\rvert^2 = \cos^2\frac{\theta_k}{2}$ 与格里森—布施迹唯一性 $\operatorname{Tr}(\hat{\rho} E)$；
(4) **演化与坍缩 $\Pi_{\mathrm{IV}}$**：停机前传播子流群测地线驱动的薛定谔流 $\hat{\mathbf{i}}\hbar\partial_t\lvert\psi\rangle = \hat{H}\lvert\psi\rangle$ 与 $\varepsilon_{\mathrm{self}}$ 停机刻全域等距扩张下的局域幂等吕德斯捏合 $\sum_k \hat{\Pi}_k\hat{\rho}\hat{\Pi}_k$；
(5) **复合张量 $\Pi_{\mathrm{V}}$**：半双线性振幅乘积再生核 $K_{\mathrm{amp}}$ 配乘积射线保真核复局域层析生成复张量积 $\mathcal{H}_A \otimes_{\mathbb{C}} \mathcal{H}_B$，共享圆弧达齐雷尔松极值 $2\sqrt{2}$。
:::

::: {.theorem #thm-ch39-axiom-omega-five-qm-postulates-anchors title="纯态霍普夫—布洛赫满射与共同相位二次锁定、反自伴翻转与罗伯逊不确定性及泡利无共本征矢、玻恩配对与格里森及布施唯一表示、定态演化与施廷斯普林扩张及幂等捏合勾股、以及贝尔边缘与经典—量子 CHSH 齐雷尔松极值定理" lean="D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization,D5/S3/Quantum/Matrix/NumericalRange.blochPure_norm,D5/S3/Quantum/Matrix/NumericalRange.blochPure_surjective,D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem,D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum,D5/S3/QuantumBounds/RobertsonSchrodinger.robertson_schrodinger,D5/S3/Quantum/QubitWitnesses.pauli_observables_have_no_common_eigenvector,D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight,D5/S3/Quantum/GleasonComplexRepresentation.Gleason.ProjectionPackage.gleason_representation,D5/S3/Quantum/Foundation/EffectProbabilityExtension.effect_density_representation,D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/Quantum/Entanglement/FiniteSectorPhysicalConstruction.channel_kraus_stinespring,D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal,D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_abs_le_two,D5/S3/QuantumBounds/LandauCommutingCollapse.chsh_square_eq_four_of_local_pair_commutes,D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest"}
在冻结形式化声明集中，以下五组共十八项逐一锚定量子力学五大公设核心数学骨架的定理同时成立：

1. **公理一锚点（单位格拉姆重合、霍普夫—布洛赫单位球满射与全局相位二次厄米完备表出）**（[`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization)、[`blochPure_norm`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_norm)、[`blochPure_surjective`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_surjective)、[`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem)）：单位向量内积等于 $1$ 当且仅当两态重合；二维复单位球面 $S^3 \subset \mathbb{C}^2$ 上的秩一纯态布洛赫映射恒取值于单位球面 $S^2$ 且对整个 $S^2$ 满射；且在有限指标集上对全局相位旋转 $z \mapsto e^{i\theta}z$ 不变的实值二阶齐次多项式唯一表为厄米二次型 $z^\dagger H z$（非负当且仅当 $H \succeq 0$）；
2. **公理二锚点（平衡交叉积反自伴、罗伯逊—薛定谔不确定性与泡利算符无共同本征矢）**（[`crossProduct_is_skewAdjoint_of_balanced_sum`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum)、[`robertson_schrodinger`](lean:D5/S3/QuantumBounds/RobertsonSchrodinger.robertson_schrodinger)、[`pauli_observables_have_no_common_eigenvector`](lean:D5/S3/Quantum/QubitWitnesses.pauli_observables_have_no_common_eigenvector)）：平衡幺正分解的交叉积满足 $(AB^\dagger)^\dagger = -AB^\dagger$；复内积空间上对称线性算符对在任意单位态 $\psi$ 上满足带非负格拉姆余项 $G \ge 0$ 的精确方差积恒等式 $\operatorname{Var}(A)\operatorname{Var}(B) = \operatorname{cov}^2 + \lvert\tfrac{1}{2}\langle [A,B]\rangle\rvert^2 + G$ 与罗伯逊—薛定谔下界；且单比特泡利算符 $X$ 与 $Z$ 不存在任何非零共同本征向量；
3. **公理三锚点（秩一记录玻恩模平方权重与条件态凸分解、$N \ge 3$ 有限复格里森表示与任意有限维布施效应密度唯一表示）**（[`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight)、[`gleason_representation`](lean:D5/S3/Quantum/GleasonComplexRepresentation.Gleason.ProjectionPackage.gleason_representation)、[`effect_density_representation`](lean:D5/S3/Quantum/Foundation/EffectProbabilityExtension.effect_density_representation)）：对记录测量中选定的秩一投影分支 $P_k = \lvert\phi\rangle\langle\phi\rvert$，纯态输入 $\rho = \lvert\psi\rangle\langle\psi\rvert$ 的分支读出权重等于 $\lvert\langle\phi, \psi\rangle\rvert^2 = \operatorname{Tr}(\rho P_k)$，且未读混态恒等于各分支记录权重与条件分支态的凸组合 $\Phi_{\mathrm{pinch}}(\rho) = \sum_j p_j \rho_j'$；对任意复维数 $N \ge 3$ 上非负、单位归一且两两正交可加的有限复星投影测度，存在唯一半正定迹一密度矩阵 $\rho \in M_N(\mathbb{C})$ 使一切星投影满足 $p(P) = \operatorname{Re}\operatorname{Tr}(\rho P)$；对任意有限指标类型 $d$ 上满足非负、和不超过单位时有限可加（$0 \le E,\; 0 \le F,\; E + F \le I \implies p(E + F) = p(E) + p(F)$）与单位归一（$p(I) = 1$）的效应泛函，存在唯一半正定迹一密度矩阵 $\rho \in M_d(\mathbb{C})$ 使一切效应 $0 \le E \le I$ 满足 $p(E) = \operatorname{Tr}(\rho E)$；
4. **公理四锚点（厄米演化本征定态性、施廷斯普林等距扩张偏迹定理、一般有限记录捏合幂等性与单比特标准基捏合勾股分解）**（[`energy_eigenstate_stationary`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary)、[`channel_kraus_stinespring`](lean:D5/S3/Quantum/Entanglement/FiniteSectorPhysicalConstruction.channel_kraus_stinespring)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)）：对厄米哈密顿量 $H = H^\dagger$ 与归一化本征态 $Hv = Ev$，在幺正演化 $U(t) = \exp(-itH)$ 下其密度矩阵 $\rho_v = \lvert v\rangle\langle v\rvert$ 满足 $U(t)\rho_v U(t)^\dagger = \rho_v$ 严格定常；任意有限维量子信道同时具有克劳斯和表示 $\sum_k K_k \rho K_k^\dagger$（$\sum_k K_k^\dagger K_k = I$）与联合空间等距算子扩张 $V^\dagger V = I$ 使信道输出恒等于左环境偏迹 $\operatorname{Tr}_E(V\rho V^\dagger)$；且一般有限记录测量未读捏合算子严格幂等 $\Phi_{\mathrm{pinch}} \circ \Phi_{\mathrm{pinch}} = \Phi_{\mathrm{pinch}}$，单比特计算基捏合严格满足 $\lVert\rho\rVert_{\mathrm{HS}}^2 = \lVert\Phi_{\mathrm{pinch}}(\rho)\rVert_{\mathrm{HS}}^2 + \lVert\rho - \Phi_{\mathrm{pinch}}(\rho)\rVert_{\mathrm{HS}}^2$；
5. **公理五锚点（贝尔纯态最大混合边缘、经典纤维 CHSH 界 $\le 2$、局域对易算符平方坍缩 $S^2 = 4I$ 与标准见证量子齐雷尔松紧最大值 $2\sqrt{2}$）**（[`bell_pure_state_has_maximally_mixed_marginal`](lean:D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal)、[`classical_chsh_abs_le_two`](lean:D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_abs_le_two)、[`chsh_square_eq_four_of_local_pair_commutes`](lean:D5/S3/QuantumBounds/LandauCommutingCollapse.chsh_square_eq_four_of_local_pair_commutes)、[`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest)）：双比特秩一幂等贝尔纯态对环境偏迹恒为非幂等最大混态 $\frac{1}{2}I_2$；有限纤维上的任意概率归一确定性局域模型满足 $\lvert\operatorname{CHSH}\rvert \le 2$，且若任一端局域二元厄米对合测量可交换（$A_0 A_1 = A_1 A_0$ 或 $B_0 B_1 = B_1 B_0$）则兰道平方恒坍缩为 $S^2 = 4I$；而在全体双比特半正定迹一量子态上，标准 CHSH 见证算符的实迹期望值精确以 $2\sqrt{2}$ 为可达最大值。
:::

::: proof
五组结论分别沿前文对应章节的主干骨架完成证明：第 1 组由范数展开、布洛赫球面参数化与全纯—反全纯平衡系数提取证得（[第 2 章](ch02-born-rule.md)、[§4.1](ch04-s01-pure-and-mixed-states.md)、[§34.5](ch33-s05-consensus-and-pointer-bases.md)）；第 2 组由 $S S^\dagger = I$ 消去对角块、中心化态矢正交分解（[第 6 章](ch06-geometric-product.md)、[§27.4](ch31-s04-fairness-and-dimensional-expansion.md)）及直接代入 $X\psi = x\psi,\; Z\psi = z\psi$ 证得；第 3 组由秩一迹循环、$N \ge 3$ 标架函数刚性延拓（[@thm-gleason-finite-projection]）与效应锥正线性延拓对偶（[@thm-busch-effect-density]）证得；第 4 组由本征态只积累整体相位（[第 7 章](ch07-geometric-time-and-speed-limits.md)）、蔡矩阵谱分解（[@thm-finite-channel-stinespring]）、记录投影的正交幂等性（[@thm-pinching-idempotent]）及正交块迹归零勾股分解（[@thm-pinching-pythagorean]）证得；第 5 组由 [第 13 章](ch13-entanglement-and-chsh.md) 偏迹展开、确定性 $\pm 2$ 凸组合、兰道恒等式（[`landau_identity`](lean:D5/S3/QuantumBounds/LandauIdentity.landau_identity)，[@prop-landau-area-square]）及本征态达峰 $2\sqrt{2}$ 证得。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch39-dirac-vonneumann-gleason-aronszajn-tsirelson-literature title="狄拉克—冯·诺依曼公理体系、霍普夫纤维丛、格里森—布施定理、吕德斯捏合、阿隆沙因再生核与齐雷尔松界文献考辨"}
**量子基础文献归属与附录 E 严密边界对齐。**

1. **五大教科书公设与霍普夫射影几何**：标准量子力学公理体系源出 P. A. M. Dirac（*The Principles of Quantum Mechanics*, Oxford Univ. Press, 1930）与 J. von Neumann（*Mathematische Grundlagen der Quantenmechanik*, Springer, 1932，区分幺正过程 II 与测量过程 I）；球面纤维丛 $S^1 \hookrightarrow S^3 \to S^2$ 见 H. Hopf（*Math. Ann.* **104**, 637–665, 1931）；不确定性下界见 H. P. Robertson（*Phys. Rev.* **34**, 163–164, 1929）与 E. Schrödinger（*Sitzungsber. Preuss. Akad. Wiss.*, 296–303, 1930）；
2. **玻恩规则唯一性、吕德斯更新、再生核张量积与非定域极值**：闭子空间投影测度唯一性见 A. M. Gleason（*J. Math. Mech.* **6**, 885–893, 1957），包含 $d = 2$ 的正算子值效应测度唯一性见 P. Busch（*Phys. Rev. Lett.* **91**, 120403, 2003，DOI [10.1103/PhysRevLett.91.120403](https://doi.org/10.1103/PhysRevLett.91.120403)）；选言投影更新与开放系统等距扩张见 G. Lüders（*Ann. Phys.* **443**, 322–328, 1950/1951）与 W. F. Stinespring（*Proc. Amer. Math. Soc.* **6**, 211–216, 1955）；乘积正定核诱导张量积希尔伯特空间见 N. Aronszajn（*Trans. Amer. Math. Soc.* **68**, 337–404, 1950），操作局域层析重构见 L. Hardy（2001）与 G. Chiribella, G. M. D'Ariano & P. Perinotti（*Phys. Rev. A* **84**, 012311, 2011）；经典与量子关联界见 J. S. Bell（1964）、J. F. Clauser, M. A. Horne, A. Shimony & R. A. Holt（*Phys. Rev. Lett.* **23**, 880–884, 1969）及 B. S. Cirel'son［Tsirelson］（*Lett. Math. Phys.* **4**, 93–100, 1980，DOI [10.1007/BF00417500](https://doi.org/10.1007/BF00417500)）。本节严格遵守[附录 E §E.5](appendix-e-s05-quantum-postulates.md#sec-appe-quantum) 的全部 `T1–T4` 操作桥接条件与反例边界。
:::

::: {.remark #rem-ch39-axiom-omega-kappa-versus-born title="母核 $\kappa_{S^3}$ 与玻恩核的精确关系"}
**两个核，两个角（手工推导）。** 母公理选出的核与玻恩核是两个对象，分别写成半角形式：

$$
\kappa_{S^3}(\psi, \phi) \;=\; \frac{1 + \operatorname{Re}\langle\phi\mid\psi\rangle}{2} \;=\; \cos^2\frac{d_{S^3}(\psi, \phi)}{2}, \qquad \bigl\lvert\langle\phi\mid\psi\rangle\bigr\rvert^2 \;=\; \cos^2 d_{\mathbb{CP}^1}\bigl([\psi], [\phi]\bigr) \;=\; \cos^2\frac{\vartheta_{\mathrm{Bloch}}}{2}.
$$

前者的角是 $S^3(1)$ 上的测地距离 $d_{S^3} \in [0, \pi]$；后者的角是布洛赫夹角 $\vartheta_{\mathrm{Bloch}}$，它等于两条盲区纤维之间最小距离 $d_{\mathbb{CP}^1} = \min_\chi d_{S^3}(e^{\hat{\mathbf{i}}\chi}\psi, \phi) \in [0, \frac{\pi}{2}]$ 的两倍。两个半角公式用的是两个不同的角。$\kappa_{S^3}$ 在左、右两种迁移下都不变（法则 II；在单位四元数模型上即 $\kappa(p x q, p y q) = \kappa(x, y)$，由 [`kappa_mul_mul`](lean:D5/S3/Quantum/AURICOmega/QuaternionTwoPointHomogeneity.kappa_mul_mul) 锁定）；玻恩核只在左迁移与把盲区纤维映到盲区纤维的那部分右迁移下不变，所以它不满足法则 (II) 的双侧不变条款，充当不了母公理中的 $\kappa$。

**精确关系。** 记 $\langle\phi\mid\psi\rangle = r e^{\hat{\mathbf{i}}\alpha}$，则沿盲区纤维 $2\kappa_{S^3}(e^{\hat{\mathbf{i}}\chi}\psi, \phi) - 1 = r\cos(\chi + \alpha)$，从而

$$
\bigl\lvert\langle\phi\mid\psi\rangle\bigr\rvert^2 \;=\; \max_{\chi}\bigl(2\kappa_{S^3}(e^{\hat{\mathbf{i}}\chi}\psi, \phi) - 1\bigr)^2 \;=\; 2\cdot\frac{1}{2\pi}\int_0^{2\pi}\bigl(2\kappa_{S^3}(e^{\hat{\mathbf{i}}\chi}\psi, \phi) - 1\bigr)^2\,d\chi .
$$

玻恩概率是 $(2\kappa_{S^3} - 1)^2$ 沿盲区纤维的最大值，也是其纤维平均的两倍。由 [@rem-ch39-axiom-omega-round-trip-closing-law] 的往返律，$(2\kappa(w, x) - 1)^2 = \kappa\bigl(w, [x, w, x]\bigr)$，所以玻恩概率又等于沿盲区纤维取最大的往返读数 $\max_\chi \kappa\bigl(\phi, [e^{\hat{\mathbf{i}}\chi}\psi, \phi, e^{\hat{\mathbf{i}}\chi}\psi]\bigr)$；§39.3.2 所说“往返双投影”在母核上的精确含义即此。玻恩权重因而是母核在时钟（盲区相位）作用下的领头不变量。这三个等式在单位四元数模型上由内核检查（[@thm-ch39-axiom-omega-ray-kernel-born-weight] 的记号，纤维取右相位陪集 $x c$，$c = c_0 + c_1 i$ 为相位）：对一切 $x, y \in \mathrm{Sp}(1)$，射线核 $R(x, y)$ 是 $\bigl(2\kappa(x c, y) - 1\bigr)^2$ 在相位 $c$ 上的最大值，也是往返读数 $\kappa\bigl(y, [x c, y, x c]\bigr)$ 在相位 $c$ 上的最大值，且 $\int_0^{2\pi}\langle x(\cos\chi + i\sin\chi), y\rangle^2\,d\chi = \pi R(x, y)$，被积函数即 $\bigl(2\kappa(x(\cos\chi + i\sin\chi), y) - 1\bigr)^2$（[`rayKernel_isGreatest_and_integral`](lean:D5/S3/Quantum/AURICOmega/RayKernelFibreExtremum.rayKernel_isGreatest_and_integral)）。由 $s$ 的实线性与 $s(q\,i) = \hat{\mathbf{i}}\,s(q)$ 得 $s(x c) = (c_0 + c_1\hat{\mathbf{i}})\,s(x)$；$s$ 保持实内积，又 $R(x, y) = \lvert\langle s(x) \mid s(y)\rangle\rvert^2$（同一定理第 4 款）；所以取 $\psi = s(x)$、$\phi = s(y)$ 时，四元数纤维 $x c$ 就是旋量相位轨道 $e^{\hat{\mathbf{i}}\chi}\psi$，上面三个等式由此传递得到（手工推导）。上文的 $\cos^2 d_{\mathbb{CP}^1} = \lvert\langle\phi\mid\psi\rangle\rvert^2$（$d_{\mathbb{CP}^1}$ 取纤维间最小距离）由第一个最大值经单调性得到：$\cos d_{S^3}(e^{\hat{\mathbf{i}}\chi}\psi, \phi) = 2\kappa_{S^3}(e^{\hat{\mathbf{i}}\chi}\psi, \phi) - 1$，纤维在乘 $-1$ 下不变，余弦在 $[0, \pi]$ 上递减，故 $\cos d_{\mathbb{CP}^1} = \max_\chi \cos d_{S^3}(e^{\hat{\mathbf{i}}\chi}\psi, \phi) = \lvert\langle\phi\mid\psi\rangle\rvert$（手工推导）。把玻恩权重读作概率是一项约定，把纯态读作时钟轨道（盲区纤维）是单个系统层面的一项选择，二者均属模型设定。
:::

上一条注记中的恒等式在单位四元数模型上有内核验证的版本：在纤维上相隔四分之一圈的两点各取一次读数，平方后相加，所得的两项和只依赖霍普夫像，对相位不变，经旋量坐标等于玻恩权重。定理只陈述这些恒等式；把射线读作态、把这个量读作概率，仍是上一条注记所说的模型设定。

::: {.theorem #thm-ch39-axiom-omega-ray-kernel-born-weight title="单位四元数模型上的射线核：霍普夫像、相位不变与玻恩权重" lean="D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf,D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_mul_phase_left,D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_mul_phase_right,D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_one_iff,D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor"}
在单位四元数群 $\mathrm{Sp}(1)$ 上取读数 $\kappa(x, y) = \frac{1 + \langle x, y\rangle}{2}$（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 3 款的模型），其中 $\langle -, -\rangle$ 为 $\mathbb{H} \cong \mathbb{R}^4$ 上的标准实内积。四元数写作 $q = q_0 + q_1 i + q_2 j + q_3 k$，$\bar{q}$ 为其共轭，$\hat{\mathbf{i}}$ 为复数单位。定义：

- 霍普夫像 $h(x) := x\,i\,\bar{x} \in \mathbb{H}$（$x \in \mathrm{Sp}(1)$）；
- 射线核 $R(x, y) := \bigl(2\kappa(x, y) - 1\bigr)^2 + \bigl(2\kappa(x, y\,i) - 1\bigr)^2$（$x, y \in \mathrm{Sp}(1)$）；
- 称 $c \in \mathrm{Sp}(1)$ 为相位，若 $c_2 = c_3 = 0$；
- $s : \mathbb{H} \to \mathbb{C}^2$ 为实线性等距双射 $s(q) := \bigl(q_0 + q_1\hat{\mathbf{i}},\; -q_2 + q_3\hat{\mathbf{i}}\bigr)$；
- 对 $v = (v_1, v_2) \in \mathbb{C}^2$，$P_v$ 为 $2 \times 2$ 复矩阵 $(P_v)_{mn} = v_m\bar{v}_n$；对 $v, w \in \mathbb{C}^2$，$\langle v \mid w\rangle := \bar{v}_1 w_1 + \bar{v}_2 w_2$；对 $2 \times 2$ 复矩阵 $A$，$\operatorname{bloch}(A) := \bigl(2\operatorname{Re}A_{12},\; -2\operatorname{Im}A_{12},\; \operatorname{Re}A_{11} - \operatorname{Re}A_{22}\bigr) \in \mathbb{R}^3$。

则对一切 $x, y \in \mathrm{Sp}(1)$：

1. $R(x, y) = \frac{1 + \langle h(x), h(y)\rangle}{2}$；
2. 对一切相位 $c$，$R(x c, y) = R(x, y)$ 且 $R(x, y c) = R(x, y)$；
3. $R(x, y) = 1$ 当且仅当存在相位 $c$ 使 $y = x c$；
4. 对一切 $q \in \mathbb{H}$ 有 $s(q\,i) = \hat{\mathbf{i}}\,s(q)$；$\operatorname{bloch}\bigl(P_{s(x)}\bigr) = \bigl(h(x)_3,\; h(x)_2,\; h(x)_1\bigr)$；$R(x, y) = \bigl\lvert\langle s(x) \mid s(y)\rangle\bigr\rvert^2$；且作为复数，$R(x, y) = \operatorname{Tr}\bigl(P_{s(y)}\,P_{s(x)}\bigr)$。
:::

::: proof
第 1 款由 $R(x, y) = \langle x, y\rangle^2 + \langle x, y\,i\rangle^2$ 的四元数分量恒等式代入单位范数即得；第 2 款因相位 $c$ 与 $i$ 对易给出 $h(x c) = h(x)$ 并由第 1 款推出；第 3 款令 $c := \bar{x}\,y$ 得 $c_2^2 + c_3^2 = 1 - R(x, y)$ 从而等价于 $c$ 为相位；第 4 款由逐分量比对 $s(q\,i) = \hat{\mathbf{i}}\,s(q)$、布洛赫分量与实线性等距下的秩一迹公式证得（若记 $\langle s(x) \mid s(y)\rangle = r e^{\hat{\mathbf{i}}\alpha}$，两项和 $r^2\cos^2\alpha + r^2\sin^2\alpha = r^2$ 恰与 [@rem-ch39-axiom-omega-kappa-versus-born] 的纤维最大值与二倍纤维平均一致）。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch39-axiom-omega-physical-examples title="物理例子"}
下列例子分三种身份：**精确实例**（某条定理的直接实例，恒等式为手工推导，实验数据取自公开文献）、**公设下的实例**（依赖所列模型假设）与**类比**（仅作模型类比，不作推论）。共同的恒等式是：绕单位轴 $n$ 转角 $\alpha$ 的自旋旋转 $U = e^{-\hat{\mathbf{i}}\alpha\,n\cdot\boldsymbol{\sigma}/2}$ 对每个旋量 $\psi$ 都有 $\operatorname{Re}\langle\psi\mid U\mid\psi\rangle = \cos\frac{\alpha}{2}$，所以 $\kappa(\psi, U\psi) = \cos^2\frac{\alpha}{4}$ 与态无关。运动学部分与标准量子力学完全一致，所以下列例子都不能区分母公理与标准量子力学；它们表明母公理中的量在何处被测量。

1. **中子 $4\pi$ 干涉（恒等式为精确实例；读法属模型设定）。** 单晶中子干涉仪一臂中的磁场使自旋转过 $\alpha$，前向出射强度在理想对比度下正比于 $\kappa(\psi, U\psi) = \frac{1}{2}\bigl(1 + \cos\frac{\alpha}{2}\bigr)$，与入射态无关，所以非极化束给出同一条纹。周期为 $4\pi$：$\alpha = 2\pi$ 时 $\kappa(\psi, -\psi) = 0$，而玻恩权重 $\beta(\psi, -\psi) = 1$；实验读出的是 $S^3$ 上区分 $\psi$ 与 $-\psi$ 的 $\kappa$，$S^2$ 上的 $\beta$ 把二者等同。$S^3$ 上的距离 $d(\psi, U\psi) = \frac{\alpha}{2}$ 只在 $\alpha \in [0, 2\pi]$ 时成立，而 $\kappa = \frac{1}{2}\bigl(1 + \cos\frac{\alpha}{2}\bigr)$ 对一切 $\alpha$ 成立。恒等式 $\kappa(\psi, U\psi) = \cos^2\frac{\alpha}{4}$ 是精确的手工推导；把测得的出射概率读作 $\kappa$，用到了复合读法（在复合系统公设下把路径与自旋一并读作一个复合系统），这一部分属模型设定。早期最精确的周期测量值为 $716.8 \pm 3.8^\circ$（H. Rauch, A. Wilfing, W. Bauspiess & U. Bonse, *Z. Phys. B* **29**, 281–284, 1978；早期实验见 S. A. Werner, R. Colella, A. W. Overhauser & C. F. Eagen, *Phys. Rev. Lett.* **35**, 1053–1055, 1975）。
2. **频闪拉莫尔进动（恒等式为精确实例）。** $z$ 向静磁场中的自旋 $\frac{1}{2}$ 每隔 $\tau$ 采样，$\psi_n = U^n\psi_0$，$U = e^{-\hat{\mathbf{i}}\omega\tau\sigma_z/2}$，满足流群递推 $\psi_{n+1} = [\psi_n, \psi_{n-1}, \psi_n] = 2c\,\psi_n - \psi_{n-1}$，$c = \cos\frac{\omega\tau}{2}$（凯莱—哈密顿恒等式 $U^2 = (\operatorname{tr}U)\,U - \mathbf{1}$；在单位四元数模型上，以单位四元数 $x_0, x_1$ 起步的递推 $x_{n+2} = x_{n+1}\bar{x}_n x_{n+1}$ 等价于全体点为单位四元数且满足切比雪夫闭式 $x_{n+1} = U_n(c)\,x_1 - U_{n-1}(c)\,x_0$、$\langle x_0, x_n\rangle = T_n(c)$，其中 $c = \langle x_0, x_1\rangle$，[`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev)；由闭式与 $U_n(c) = 2c\,U_{n-1}(c) - U_{n-2}(c)$ 一行得两项递推 $x_{n+1} = 2c\,x_n - x_{n-1}$，旋量经 $s$ 与单位四元数对应时 $c = \operatorname{Re}\langle\psi_0\mid\psi_1\rangle = \cos\frac{\omega\tau}{2}$，二者为手工推导）。对任一检验旋量 $y$，$\kappa$ 读数 $r_n = \kappa(y, \psi_n)$ 满足 $r_{n+1} = 2c\,r_n - r_{n-1} + 1 - c$，系数与 $y$ 无关，步角是半角 $\frac{\omega\tau}{2}$；玻恩权重 $b_n = \beta(y, \psi_n)$ 的递推步角是整角 $\omega\tau$，常数项 $(1 - \cos\omega\tau)(1 + r_y^z r_{\psi_0}^z)$ 依赖于 $y$。常规的单自旋核磁共振与电子自旋共振数据记录的是布洛赫矢量分量，其中只有横向分量满足整角递推；半角（旋量）递推出现在相位参照数据中，即中子干涉与核磁共振干涉（M. E. Stoll, A. J. Vega & R. W. Vaughan, *Phys. Rev. A* **16**, 1521–1524, 1977）。数值：质子 $\gamma_p/2\pi = 42.577478461\;\mathrm{MHz/T}$（P. J. Mohr, D. B. Newell, B. N. Taylor & E. Tiesinga, *Rev. Mod. Phys.* **97**, 025002, 2025），$1\;\mathrm{T}$、$\tau = 1\;\mathrm{ns}$ 时 $c = 0.99106732$。
3. **双量子点交换门 $\sqrt{\mathrm{SWAP}}$（复合系统公设下的模型实例）。** 在 [@rem-ch39-axiom-omega-composites-round-trip] 的复合系统公设下，一对结构的无源生成元为 $\alpha\mathbf{1} + JX$（$X$ 为交换），$Jt = \frac{\pi}{4}$ 时演化为 $e^{-\hat{\mathbf{i}}\pi/4}\sqrt{X}$，把 $\lvert{\uparrow\downarrow}\rangle$ 变为共生度为 $1$ 的最大纠缠态。J. R. Petta 等（*Science* **309**, 2180–2184, 2005）在双量子点中实现了 $180\;\mathrm{ps}$ 的 $\sqrt{\mathrm{SWAP}}$。
4. **$P^2 + V^2 + C^2 = 1$（恒等式为精确实例）。** 即 [@rem-ch39-axiom-omega-tier2-velocity-and-de-sitter] 中的互补恒等式。X.-F. Qian, A. N. Vamivakas & J. H. Eberly（*Optica* **5**, 942–947, 2018）用经典激光束（路径与偏振两个自由度）测得 $13$ 个态的 $V^2 + D^2 + C^2$ 在 $0.987$ 到 $1.000$ 之间（$D$ 为路径可区分度，此处等于 $P$）。
5. **部分偏振片即洛伦兹推进（经典光的标准偏振测量；数值为此处的计算值）。** 二向衰减器的衰减度 $D = (T_{\max} - T_{\min})/(T_{\max} + T_{\min})$ 就是推进速度。两片 $T_{\max} = 1$、$T_{\min} = 0.25$（$D = 0.6$）、轴成 $45^\circ$（庞加莱球上正交）的二向衰减器，非偏振入射时出射偏振度为 $\sqrt{1 - (1 - D^2)^2} = 0.76837$，残余维格纳转角为 $12.680^\circ$（极分解见 S.-Y. Lu & R. A. Chipman, *J. Opt. Soc. Am. A* **13**, 1106, 1996；相关提议见 D. Han, Y. S. Kim & M. E. Noz, *Phys. Rev. E* **56**, 6065–6076, 1997）。我们没有找到专门测量这一转角的实验；这里没有提出预言。
6. **各向同性转动扩散的速率比 $3 : 8$（手工推导）。** 若自旋 $\frac{1}{2}$ 受各向同性的小步随机转动（$\langle\theta_i\theta_j\rangle = 2Dt\,\delta_{ij}$），相位参照干涉的对比度按 $e^{-3Dt/4}$ 衰减，极化按 $e^{-2Dt}$ 衰减。速率比 $3 : 8$ 是 $j = \frac{1}{2}$ 与 $j = 1$ 的卡西米尔值 $j(j + 1)$ 之比：在自旋 $j$ 表示中，时间 $dt$ 内独立小转动的平均为 $\langle e^{-\hat{\mathbf{i}}\theta\cdot\mathbf{J}}\rangle = \mathbf{1} - D\,dt\,\mathbf{J}^2 + o(dt)$，而 $\mathbf{J}^2 = j(j + 1)\mathbf{1}$，逐步相乘得 $e^{-j(j + 1)Dt}$；干涉对比度对应 $j = \frac{1}{2}$，极化矢量对应 $j = 1$（刚体转动扩散方程及其角动量本征函数展开见 L. D. Favro, *Phys. Rev.* **119**, 53–62, 1960，`文献结果`）。我们没有找到在同一各向同性噪声下直接比较干涉对比度与极化的实验；这一比值不检验母公理。
7. **实数与复数量子理论的网络实验（复合规则的模型检验）。** M.-O. Renou 等（*Nature* **600**, 625–629, 2021）提出的纠缠交换网络检验，以及 M.-C. Chen 等（*Phys. Rev. Lett.* **128**, 040403, 2022）与 Z.-D. Li 等（*Phys. Rev. Lett.* **128**, 040402, 2022）的实验，检验的是复合规则（实张量积），不检验单个系统的读法。[@rem-ch39-axiom-omega-readings-classification] 中的实四能级读法 $K = \{\pm 1\}$、$w = c^2$ 经实张量积复合即实量子理论，在信源独立的假设下被这些实验排除；实验与“复合系统只带一个时钟”相容，但不把它与全部替代方案对比检验。
8. **电弱数值（场丛、F$_{\mathrm{g}}$(a) 与三个结构的模型假设下）。** 树图关系 $m_W = m_Z\cos\theta_W$（$\rho = 1$）见 [@rem-ch39-axiom-omega-tier3-pati-salam]。粒子数据组 2026 版（F. Takahashi 等, *Int. J. Mod. Phys. A* **41**, 2630011, 2026）给出 $m_Z = 91.1879(20)\;\mathrm{GeV}$、$m_W = 80.3625(77)\;\mathrm{GeV}$（不含 CDF 的组合）；在壳方案中这一关系按定义成立，$\overline{\mathrm{MS}}$ 方案中 $\hat\rho = 1.01016(9)$ 的偏离来自圈图修正，在树图陈述的范围之外。在 F 与 F$_{\mathrm{g}}$(a) 之下，这一电弱部分不含标量粒子，与观测到的标量相矛盾，见 [@rem-ch39-axiom-omega-field-hypotheses-and-limits]。
9. **宇宙学常数（模型类比）。** $\Lambda\ell^2 = 3$ 是一个纯数，不给出物理尺度。粒子数据组依据 Planck 2018 的平坦 $\Lambda$CDM 拟合列出 $\Lambda = (1.088 \pm 0.030) \times 10^{-52}\;\mathrm{m}^{-2}$（[PDG 2025，*Astrophysical Constants and Parameters*，表 2.1](https://pdg.lbl.gov/2025/reviews/rpp2025-rev-astrophysical-constants.pdf)）。把 $S^3$ 的半径等同于相应的 de Sitter 半径是额外的假设。
:::

下面我们在单一具体算例中对五大公设的关键几何不变量做一行一式精确对账：

::: {.example #ex-ch39-five-qm-postulates-quantitative-audit title="五大公理联合定量核验：霍普夫相位盲区不变、泡利换位子不确定性饱和、60° 玻恩勾股分账、停机捏合希尔伯特—施密特勾股与 45° 齐雷尔松达峰"}
取单座与双座三元数场具体状态逐条检验五大公设的精确数值闭合：

1. **公理一（盲区相位 $\chi$ 滑动零可观测漂移）**：对旋量 $U(\chi) = e^{\hat{\mathbf{i}}\chi}\bigl(\cos 30^\circ\lvert 0\rangle + \sin 30^\circ\lvert 1\rangle\bigr) \in S^3(1)$，任意转动盲区相位 $\chi \in [0, 2\pi)$，霍普夫投影点 $\mathbf{r}_{\mathrm{Bloch}} = (\sin 60^\circ, 0, \cos 60^\circ) = \bigl(\frac{\sqrt{3}}{2}, 0, \frac{1}{2}\bigr) \in S^2$（$\lVert\mathbf{r}_{\mathrm{Bloch}}\rVert^2 = \frac{3}{4} + \frac{1}{4} = \mathbf{1.00000000}$）纹丝不动；
2. **公理二（切矢翻转不确定性饱和核验）**：在态 $\lvert\psi\rangle = \lvert 0\rangle$（$\langle\hat{\sigma}_z\rangle = +1$）上，翻转算符 $\hat{A} = \hat{\mathbf{i}}\mathbf{X}_1 = \hat{\sigma}_x,\; \hat{B} = \hat{\mathbf{i}}\mathbf{X}_2 = \hat{\sigma}_y$ 给出标准差 $\Delta A = \Delta B = 1$，乘积 $\Delta A \cdot \Delta B = \mathbf{1.00000000}$ 精确饱和罗伯逊—薛定谔换位子下界 $\lvert\langle 0\mid\hat{\sigma}_z\mid 0\rangle\rvert = \mathbf{1.00000000}$；
3. **公理三（$60^\circ$ 切面往返勾股守恒与三叉戟 POVM 线迹核验）**：对上述 $\theta_1 = 60^\circ$ 纯态沿 $Z$ 基对径点 $\{\lvert 0\rangle, \lvert 1\rangle\}$（$\theta_2 = 120^\circ$）测量，往返玻恩概率分别为 $P(0\mid\psi) = \cos^2 30^\circ = \mathbf{\frac{3}{4} = 0.75000000}$ 与 $P(1\mid\psi) = \cos^2 60^\circ = \mathbf{\frac{1}{4} = 0.25000000}$，总和 $\frac{3}{4} + \frac{1}{4} \equiv \mathbf{1.00000000}$（且在[附录 E](appendix-e.md) 三叉戟 POVM $E_k = \frac{2}{3}P_{\mathbf{r}_k}$ 上布施线迹和恒为 $\sum_{k=1}^3 \operatorname{Tr}(\rho E_k) = \mathbf{1.00000000}$，淘汰奇三次假函数值 $\frac{5}{4} = 1.25$）；
4. **公理四（全域纯态保范对比局域捏合勾股守恒）**：上述纯态密度矩阵 $\hat{\rho} = \bigl(\begin{smallmatrix} 3/4 & \sqrt{3}/4 \\ \sqrt{3}/4 & 1/4 \end{smallmatrix}\bigr)$ 经联合扩张等距演化保持全域纯度 $\lVert V\hat{\rho}V^\dagger\rVert_{\mathrm{HS}}^2 = \mathbf{1.00000000}$；而在局域 $Z$ 基 $\varepsilon_{\mathrm{self}}$ 停机捏合后，对角保留项 $\lVert\Phi_{\mathrm{pinch}}(\hat{\rho})\rVert_{\mathrm{HS}}^2 = (\frac{3}{4})^2 + (\frac{1}{4})^2 = \mathbf{\frac{5}{8} = 0.62500000}$ 与折入盲区尾流的副对角相干质量 $\lVert\hat{\rho} - \Phi_{\mathrm{pinch}}(\hat{\rho})\rVert_{\mathrm{HS}}^2 = 2\times(\frac{\sqrt{3}}{4})^2 = \mathbf{\frac{3}{8} = 0.37500000}$ 精确满足勾股和 $\frac{5}{8} + \frac{3}{8} = \mathbf{1.00000000}$；
5. **公理五（共享单态圆弧越过经典界 $2$ 达峰 $2\sqrt{2}$）**：取四组共面测量轴 $(\theta_1, \theta_1';\, \theta_2, \theta_2') = (0^\circ, 90^\circ;\, 45^\circ, -45^\circ)$ 切割自旋单态 $\lvert\Psi^-\rangle$（每对单弧余弦关联 $\lvert E(\pm 45^\circ)\rvert = \cos 45^\circ = \frac{\sqrt{2}}{2} \approx 0.70710678$，而 $E(135^\circ) = -\cos 135^\circ = +\frac{\sqrt{2}}{2}$），CHSH 组合模长达到 $\bigl\lvert -\frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{2} - (+\frac{\sqrt{2}}{2})\bigr\rvert = \mathbf{2\sqrt{2} \approx 2.82842712 > 2.00000000}$！
:::

下表汇总五条公设的几何构造及其前提。

| 公设 | 几何构造 | 使用的条件 |
| :--- | :--- | :--- |
| 一 · 态空间 | 单位四元数的霍普夫商是 $\mathbb{CP}^1$ | 选定圆纤维作为不可观测相位，得到单比特模型。 |
| 二 · 可观测量 | 反自伴切生成元乘以虚单位得到厄米算符 | 使用复线性投影与标准算符配对。 |
| 三 · 玻恩定则 | 射线重叠给出 $\cos^2(\theta/2)$ | 概率读法采用归一与可加性。 |
| 四 · 演化与测量 | 等距扩张与固定基捏合 | 模型指定动力学、停机条件和读出基。 |
| 五 · 复合系统 | $\mathcal H_A\otimes_{\mathbb C}\mathcal H_B$ | 复振幅配对乘法与局域层析用到本节的复合条件。 |

---

五条公设在同一投影模型中各有其几何构造。状态更新使用指定的捏合与扩张，复合规则采用张量积与局域层析的条件。[附录 E §E.5](appendix-e-s05-quantum-postulates.md#sec-appe-quantum)列出这些构造与物理陈述之间的桥接条件。

[§39.4](ch39-s27-self-contained-ternion-particle-and-no-exterior.md) 回到单位四元数模型自身，说明其内禀几何在“没有之外”的物理读法中起什么作用。

::: {.viz src="axiom-omega-five-qm-postulates-sandbox" height="620"}
完整实验室：在紫色旋量环面上拖动琥珀旋量珠改变盲区相位 $\chi$ 与子午线射线角 $\theta$，并调节各公设滑块（翻转角 $\vartheta$、停机捏合强度 $\lambda$ 与 Alice 两轴夹角 $\gamma$），在同一枚旋量体与布洛赫球及账本台上依次检验霍普夫盲区纤维商映射、反自伴切矢实轴翻转与罗伯逊不确定性、格里森—布施二次迹刚性、全局等距扩张配局域幂等捏合以及双场单态齐雷尔松上界 $2\sqrt{2}$。冻结声明、文献与 `T1–T4` 桥接边界、数值核算及开放问题在依据栏与理论抽屉中分层标注。
:::
