# 33.9 极小圆弧场大统一理论（AF-GUT）：同心四场圆弧联络、温伯格角 3/8 跑动与主频爱因斯坦收口 {#sec-ch39-af-gut-arc-field-grand-unification}

> *“用场、极小圆弧来统一各种力, 构建大统一理论”*

攀登至第八部暨第三十三章的相互作用最高峰，此前各章与上一节已经为我们锻造好了大统一大厦的两根承重巨柱：早在上一章 [§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md) 中，**三维概念场封顶原理**（本书的模型原理，数学支点见 [@thm-ch39-hilbert-concept-ledger-and-3d-cap]）彻底廓清了高维迷雾——在这一 `MODEL` 读法里，宇宙中并不存在四维以上的平直宏观空间容器，所谓高维与无穷维希尔伯特空间只是将空间、色荷、自旋运动等各自封顶于三维（$D \le 3$）的独立**概念场（concept fields）**投影混编进同一本量子比较账本的代数记分牌；而在紧接的上一节 [§33.8](ch39-s09-unified-arc-forces-and-planck-convergence.md) 中，我们又将电磁、弱、强三种微观规范力与宏观万有引力还原为同一枚极小圆弧体 $\Delta\mathcal{T}_\epsilon$ 的胞内 `1D — 2D — 3D` 纤维角超与胞间 $N \ge 5$ 超静定雷吉角亏。

现在，章首这句力透纸背的原声纲领，将这两根支柱在峰顶严丝合缝地合拢为一整座可算、可验、可证伪的物理统一体系（其规范扇区的低能判据与标准模型相同；按其自身公设做出的一圈耦合预言与实验不符，见 [§33.9.2](#sec-ch39-11-2)；定量闭合仍属开放问题）——**极小圆弧场大统一理论（Arc-Field Grand Unified Theory，简称 AF-GUT）**（本书顶层综合模型，底层协变换位子、正交盲区复结构、锚定阿贝尔环路分类、旋量双覆叠提升、四面体上边缘缺陷正合与拉格朗日—格拉姆勾股恒等式由下文 [@thm-ch39-af-gut-arc-field-unification] 的六条 Lean 4 内核冻结声明锚定，大统一群论、非交换几何与视界热力学经典文献归入 [@rem-ch39-georgi-glashow-connes-jacobson-literature]，未决能标阈值与三代汤川谱边界坦诚立案于 [@prob-ch39-af-gut-threshold-and-proton-stability]）：**大统一既不需要像乔吉—格拉肖 $\mathrm{SU}(5)$ 或 $\mathrm{SO}(10)$ 那样把夸克与轻子硬塞进同一张巨型单群矩阵而招致质子衰变与磁单极子灾变，也不需要像卡鲁扎—克莱因或超弦理论那样向不可见的十维、十一维紧致流形借用额外空间坐标；自然界的一切相互作用，原本就是并列栖居于三维空间圆弧复形之上的各支有界概念场（电磁 `1D`、弱同位旋 `2D`、强色荷 `3D` 与空间刚性桁架 `3D`），凭同心极小圆弧联络与普适比较主频 $\nu_0$ 织就的同一首无量纲弧度交响曲！**

## 33.9.1 告别巨型单群矩阵与高维额外空间：并列概念场丛 $\mathcal{E}_{\mathrm{total}}$ 与同心圆弧主联络 {#sec-ch39-11-1}

回望过去一个世纪人类构建大统一理论（GUT）与万有理论（ToE）的两条主流路径，每一次试图强行“抹平概念边界”的代数扩充，都还没有得到低能可观测宇宙的实验确认，其中最小非超对称 $\mathrm{SU}(5)$ 更撞上了冷峻的实验反证（文献结果，详见 [@rem-ch39-georgi-glashow-connes-jacobson-literature]；带中间破缺标度的非超对称 $\mathrm{SO}(10)$ 模型仍能同时拟合低能规范耦合与核子衰变下界，见 [Particle Data Group 2024，*Grand Unified Theories*，第 93.5 节](https://pdg.lbl.gov/2024/reviews/rpp2024-rev-guts.pdf)）：

1. **第一条旧路——巨型单群矩阵强行并表（$\mathrm{SU}(5)$ / $\mathrm{SO}(10)$ 路线）**：
   1974 年，乔吉与格拉肖（Georgi & Glashow）把标准模型规范群 $G_{\mathrm{SM}} = \mathrm{SU}(3)_C \times \mathrm{SU}(2)_L \times \mathrm{U}(1)_Y$（实李代数维数 $8 + 3 + 1 = 12$）强行嵌进秩 $4$ 的单李群 $\mathrm{SU}(5)$（$\dim\mathfrak{su}(5) = 24$，或进一步嵌进 $\dim\mathfrak{so}(10) = 45$ 的 $\mathrm{SO}(10)$），将色荷概念与轻子概念塞进同一个矩阵列向量（$\bar{\mathbf{5}} \oplus \mathbf{10}$）。这一“概念混装”付出了两笔沉重代价：其一，矩阵非对角块凭空多出 $24 - 12 = 12$ 种同时携带色荷与轻子数的超重 $(X, Y)$ 轻子夸克规范玻色子（电荷 $\pm\frac{4}{3}, \pm\frac{1}{3}$），在树图阶直接诱发 $\Delta B = \Delta L = -1$ 的质子衰变 $p \to e^+ \pi^0$，其最小非超对称预言寿命（$\sim 10^{29\text{–}31}\;\mathrm{yr}$）已被超级神冈探测器 $\tau / B(p \to e^+\pi^0) > 2.4 \times 10^{34}\;\mathrm{yr}$ 的铁证彻底排除；其二，单连通单群向含 $\mathrm{U}(1)$ 子群破缺时必满足第二同伦群 $\pi_2\bigl(\mathrm{SU}(5) / [(\mathrm{SU}(3)\times\mathrm{SU}(2)\times\mathrm{U}(1))/\mathbb{Z}_6]\bigr) \cong \mathbb{Z}$，不可避免地在早期宇宙相变中暴发超重特胡夫特—波利亚科夫（'t Hooft–Polyakov）磁单极子过密危机，且万有引力依旧被排斥在规范矩阵之外。
2. **第二条旧路——额外物理空间维膨胀（$5\mathrm{D}$ 卡鲁扎—克莱因与 $10\mathrm{D}/11\mathrm{D}$ 超弦路线）**：
   另一条自卡鲁扎（1921）与克莱因（1926）延续至超弦与 M 理论的纲领，试图把内部规范对称性解释为四维时空之外紧致卷曲的 $6$ 至 $7$ 个“真实物理额外空间维”的等距变换群。然而按 [§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md) 的三维封顶模型，一旦把内部概念硬充作物理空间坐标，不仅违背结合律旋量传输与三锚格拉姆刚性锁死的三维空间封顶律，更在低能有效场论中孳生出无穷阶卡鲁扎—克莱因（KK）大质量激发塔与海量紧致化模空间（landscape moduli）自由参数，至今未在实验上观测到任何一颗 KK 伴随粒子。

一旦站到 [§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md) 的**三维概念场混编账本**高度，两条旧路的病根便一目了然：色荷从来不是第四、第五、第六根空间坐标轴，轻子也无需与夸克混装进破坏重子数守恒的 $5\times 5$ 单群矩阵！在 AF-GUT 模型中，底层只存在由极小圆弧体 $\Delta\mathcal{T}_\epsilon$ 共棱编织的三维空间单纯比较复形 $\mathcal{K}$；在每一枚空间原胞之上，四支各司其职的有界概念场——三维空间切标架场 $\mathcal{E}_{\mathrm{space}}^{(3)}$、一维盲平面超荷相位场 $\mathcal{E}_{Y}^{(1)}$、二维左手双矢量旋量场 $\mathcal{E}_{\mathrm{weak}}^{(2)}$ 与三维幺模色体积场 $\mathcal{E}_{\mathrm{color}}^{(3)}$——按**参数账本直和 $\oplus$、量子态纤维张量积 $\otimes$** 的精确语法同心并列（呼应 [@thm-ch39-hilbert-concept-ledger-and-3d-cap] 第 2 款 [`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot) 对局域克罗内克直和生成元与跨概念张量关联的严格分账）：

$$
\mathcal{E}_{\mathrm{total}} \;=\; \mathcal{E}_{\mathrm{space}}^{(3)} \;\oplus\; \mathcal{E}_{Y}^{(1)} \;\oplus\; \mathcal{E}_{\mathrm{weak}}^{(2)} \;\oplus\; \mathcal{E}_{\mathrm{color}}^{(3)}, \qquad \mathfrak{g}_{\mathrm{AF\text{-}GUT}}^{\mathrm{gauge}} \;=\; \mathfrak{u}(1)_Y \;\oplus\; \mathfrak{su}(2)_L \;\oplus\; \mathfrak{su}(3)_C \quad (\dim_{\mathbb{R}} = 1 + 3 + 8 = 12).
$$

你一定会立刻追问最关键的物理问题：**既然局域规范李代数是维数恰好为 $12$ 的直和 $\mathfrak{u}(1)_Y \oplus \mathfrak{su}(2)_L \oplus \mathfrak{su}(3)_C$，没有借用 $\mathrm{SU}(5)$ 的大矩阵外壳，凭什么在单原胞极小圆弧紫外标度 $\mu_{\mathrm{arc}}$ 处三支规范耦合不是三个互不相干的任意自由常数，反而锁死精确有理温伯格角 $\sin^2\theta_W(\mu_{\mathrm{arc}}) = \frac{3}{8}$？** 答案就在“极小圆弧比较账本”本身——三支规范场虽然作用于不同的概念子空间，却**读取同一套手性外尔费米子比较寄存器 $\mathcal{H}_{\mathrm{Weyl}}$，并共同支取同一台普适比较主频时钟 $\nu_0$ 的弧度相位预算**！我们将这一几何统一核心正式凝练为如下主联络定义：

::: {.definition #def-ch39-af-gut-master-connection title="极小圆弧场大统一主联络与普适圆弧迹刚度公设（AF-GUT 模型）"}
在极小圆弧比较复形 $\mathcal{K} = \{\Delta\mathcal{T}_\epsilon\}$ 与普适比较主频 $\nu_0 \equiv c / \ell_P$（[§33.7](ch39-s08-universal-clock-and-gravitational-dilation.md)）之上，**极小圆弧场大统一理论（AF-GUT）**作为本书模型架构，由以下三层同心极小圆弧几何结构与一条普适刚度公设共同界定：

1. **水平概念内圆弧规范输运（Intra-Concept Horizontal Arc Holonomy）**：沿 $\mathcal{K}$ 的空间有向边 $\ell = (x \to y)$，比较态在单代手性外尔费米子总账本 $\mathcal{H}_{\mathrm{Weyl}} = \mathcal{H}_L \oplus \mathcal{H}_R$ 上执行保概念分块的幺正圆弧平行移动

   $$
   U_\ell \;=\; \exp\!\Bigl(i\,\epsilon_\ell\,\mathcal{A}_\ell\Bigr) \;\in\; \mathrm{U}(1)_Y \times \mathrm{SU}(2)_L \times \mathrm{SU}(3)_C, \qquad \mathcal{A}_\ell \;=\; g_Y B_\ell\,Y \;+\; g_2 W_\ell^i\,T_2^i \;+\; g_3 G_\ell^a\,T_c^a,
   $$

   其中无非对角轻子夸克规范场（零 $(X, Y)$ 玻色子），沿单枚原胞边界 $\partial\Delta\mathcal{T}_\epsilon$ 的闭合乘积 $U_{\partial\Delta\mathcal{T}_\epsilon} = \exp\bigl(i\Omega_{\mathrm{gauge}}(\Delta\mathcal{T}_\epsilon)\bigr)$ 给出微观规范三力曲率；
2. **垂直跨概念手征折叠桥（Cross-Concept Vertical Higgs–Zitterbewegung Bridge）**：在同一空间顶点 $x \in \mathcal{K}^{(0)}$ 处，算子 $D_{\mathrm{int}}\!\bigl(\Phi_H(x)\bigr) \in \operatorname{Hom}(\mathcal{H}_L, \mathcal{H}_R) \oplus \operatorname{Hom}(\mathcal{H}_R, \mathcal{H}_L)$ 在左手二重态概念纤维 $\mathcal{H}_L$ 与右手单态概念纤维 $\mathcal{H}_R$ 之间执行 $90^\circ$ 正交圆弧折叠（[`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary)），与水平边输运 $U_\ell$ 按协变换位子恒等式 [`covariant_commutator_formula`](lean:D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula) 合成统一协变差分；
3. **胞间超静定铰链角亏与主频勾股收口（Inter-Cell Regge–$\nu_0$ Closure）**：在节点规模 $N \ge 5$ 的共棱四面体桁架中，公共余维 $2$ 铰链 $h \in \mathcal{K}^{(1)}$ 上的雷吉二面角亏 $\delta_h = 2\pi - \sum_{k \ni h}\theta_k$ 与胞内规范/希格斯圆弧主频负载共用同一无量纲总相位配分函数

   $$
   \mathcal{Z}_{\mathrm{AF\text{-}GUT}} \;=\; \sum_{\{\Delta\mathcal{T}_\epsilon,\, U_\ell,\, \Phi_H,\, \psi\}} \exp\!\Biggl\{\,i\Bigl(\Phi_{\mathrm{arc\text{-}gauge}}[U_\ell] \;+\; \Phi_{\mathrm{Higgs\text{-}Zitter}}[U_\ell, \Phi_H, \psi] \;+\; \frac{1}{8\pi}\sum_{h \in \mathcal{K}^{(1)}} N_h\,\delta_h(\Delta\mathcal{T}_\epsilon)\Bigr)\Biggr\};
   $$

4. **普适圆弧迹刚度公设（模型公设）**：在单枚极小圆弧体的紫外合流标度 $\mu_{\mathrm{arc}}$ 处，比较账本不偏袒任何特定概念轴向——任意未重标度概念生成元 $X_A$（作用于共享手性外尔费米子账本 $\mathcal{H}_{\mathrm{Weyl}}$）每扭转单位极小弧度角 $\delta\vartheta_A$，均按同一普适无量纲圆弧刚度系数 $\kappa_{\mathrm{arc}} > 0$ 支付正比于外尔二次迹 $\operatorname{Tr}_{\mathrm{Weyl}}(X_A^2)$ 的相位作用量代价；折算为连续统规范动能标准归一 $-\frac{1}{4}\int F_{\mu\nu}^A F^{A\,\mu\nu}\,d^4x$ 后，各概念通道在 $\mu_{\mathrm{arc}}$ 处的逆耦合平方直接等于其外尔圆弧迹权重：

   $$
   \frac{1}{g_A^2(\mu_{\mathrm{arc}})} \;=\; \kappa_{\mathrm{arc}}\,\operatorname{Tr}_{\mathrm{Weyl}}\!\bigl(X_A^2\bigr).
   $$

:::

请注意 [@def-ch39-af-gut-master-connection] 第 4 款与单群嵌入的区别（这条公设在数学上等价于 $\mathrm{SU}(5)$/$\mathrm{SO}(10)$ 中“所有生成元在一代费米子上等迹归一”的边界条件，下文 $\frac{3}{8}$ 的计算就是乔吉—格拉肖 1974 的标准迹计算，见 [@rem-ch39-georgi-glashow-connes-jacobson-literature] 第 2 条；同一归一化关系 $g_3^2 = g_2^2 = \frac{5}{3}g_Y^2$ 在谱作用量框架中同样出现，见 [@rem-ch39-georgi-glashow-connes-jacobson-literature] 第 4 条）：在传统 $\mathrm{SU}(5)$ 大统一中，$g_3^2 = g_2^2 = \frac{5}{3}g_Y^2$ 是靠“把强、弱、电强行塞进同一个 $5 \times 5$ 矩阵表示”换来的，顺带捆绑了致命的 $(X, Y)$ 质子衰变玻色子；而在 AF-GUT 的**普适圆弧迹刚度公设**下，规范群始终保持纯净的 $12$ 维直和 $\mathrm{U}(1)_Y \times \mathrm{SU}(2)_L \times \mathrm{SU}(3)_C$，耦合常数的紫外对齐纯粹源于**同一本手性外尔费米子账本 $\mathcal{H}_{\mathrm{Weyl}}$ 上每一弧度极小圆弧扭转的公平计费**！这条公设取的读数是整本账本 $\mathcal{H}_{\mathrm{Weyl}}$ 上的迹，也就是唯一在账本的全体酉变换下不变的读数；若只要求读数在 $\mathrm{U}(1)_Y \times \mathrm{SU}(2)_L \times \mathrm{SU}(3)_C$ 下不变，各不可约多重态可以带不同的权 $w_Q, w_u, w_d, w_L, w_e > 0$，此时 $g_3^2/g_2^2 = \frac{3w_Q + w_L}{2w_Q + w_u + w_d}$ 可取任意正值。数值 $\frac{3}{8}$ 还依赖账本由完整的费米子代组成：一代外尔费米子作为规范群表示是 $\mathrm{SU}(5)$ 的 $\bar{\mathbf{5}} \oplus \mathbf{10}$ 的限制；单独一个希格斯二重态给出 $\frac{1}{2}$。

::: {.viz src="af-gut-arc-field-unification-sandbox" preset="concentric-four-field-monad" height="500"}
旋转单枚极小圆弧体 $\Delta\mathcal{T}_\epsilon$ 并拨动琥珀色读头，检视同心嵌套在三维原胞外的四片有界概念场圆弧壳：青色标示三维空间切标架与引力角亏壳 $F_{\mathrm{pos}}$，银白色标示一维 $\mathrm{U}(1)_Y$ 超荷相位圆弧，紫色标示二维 $\mathrm{SU}(2)_L$ 旋量双覆叠壳，蓝色标示三维 $\mathrm{SU}(3)_C$ 三锚点色体积锁——规范代数严守 $1 + 3 + 8 = 12$ 维直和，零 $(X, Y)$ 轻子夸克矩阵混装（绿色框锚定阿贝尔环路分类与旋量双覆叠提升定理，四场壳读法属本书模型诠释）。
:::

## 33.9.2 手征—矢量圆弧迹定理、色数 $N_c = 3$ 处的唯一双曲线交点与温伯格角 $\frac{3}{8}$ 跑动 {#sec-ch39-11-2}

现在，让我们在草稿纸上把 [@def-ch39-af-gut-master-connection] 的普适圆弧迹刚度公式一笔一划算到底（以下外尔迹与跑动公式的核心代数恒等式亦在文末 [§33.9.5](#sec-ch39-11-5) 的 [@thm-ch39-gut-one-loop-rg-and-weyl-traces-4d] 中经 Lean 4 内核验证；符号严格沿用 [§33.6](ch34-s25-generations-and-quantitative-boundary.md#sec-ch34-generations-and-quantitative-boundary) [@ex-ch34-anomaly-and-yukawa-countermodels] 的盖尔曼—西岛电荷约定 $Q = T_3 + Y$，其中左手轻子二重态 $L_L = (\nu_L, e_L)^\top$ 超荷为 $Y_L = -\frac{1}{2}$，右旋正电子共轭单态 $e_R^c$ 超荷为 $Y_{e^c} = +1$）。为了检验 [§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md) “色概念场封顶于三维（$N_c = 3$）”在电弱—强统一中的定量含金量，我们不妨先将色空间的维数放开为任意正整数 $N_c \ge 1$，考察完整一代手性外尔费米子（共 $4N_c + 3$ 个二分量左手外尔旋量：$Q_L : (\mathbf{N}_c, \mathbf{2}, Y_Q)$、$u_R^c : (\overline{\mathbf{N}}_c, \mathbf{1}, -Q_u)$、$d_R^c : (\overline{\mathbf{N}}_c, \mathbf{1}, -Q_d)$、$L_L : (\mathbf{1}, \mathbf{2}, -\frac{1}{2})$、$e_R^c : (\mathbf{1}, \mathbf{1}, +1)$；若添入全规范单态右手中微子 $\nu_R^c : (\mathbf{1}, \mathbf{1}, 0)$，一切规范生成元在其上恒为零，全部迹丝毫不变）：

1. **色荷矢量迹 vs. 弱同位旋单手征迹——强弱合一直接点名 $N_c = 3$**：

   - 对强相互作用 $\mathrm{SU}(N_c)_C$（$N_c \ge 2$）的任意标准归一生成元 $T_c^a$（基础表示与反基础表示的邓肯指标恒为 $T(\mathbf{N}_c) = T(\overline{\mathbf{N}}_c) = \frac{1}{2}$）：左手夸克二重态 $Q_L = (u_L, d_L)^\top$ 贡献 $2$ 份色基础表示，右手共轭单态 $u_R^c, d_R^c$ 贡献 $2$ 份色反基础表示（左右手双翼矢量等权参与！），故单代外尔色迹对一切 $N_c \ge 2$ 恒定等于

     $$
     \operatorname{Tr}_{\mathrm{Weyl}}\!\bigl((T_c^a)^2\bigr) \;=\; 2 \cdot \frac{1}{2} \;+\; 1 \cdot \frac{1}{2} \;+\; 1 \cdot \frac{1}{2} \;=\; 2.
     $$

   - 对弱相互作用 $\mathrm{SU}(2)_L$ 的第三分量生成元 $T_3 = \operatorname{diag}(+\frac{1}{2}, -\frac{1}{2})$：**唯有左手二重态**携带非零弱同位旋（右手单态恒有 $T_3 = 0$，单手征耦合！）。轻子二重态 $L_L$ 贡献 $(\frac{1}{2})^2 + (-\frac{1}{2})^2 = \frac{1}{2}$，$N_c$ 色夸克二重态 $Q_L$ 贡献 $N_c \times \frac{1}{2}$，合计

     $$
     \operatorname{Tr}_{\mathrm{Weyl}}(T_3^2) \;=\; \frac{1}{2} + \frac{N_c}{2} \;=\; \frac{N_c + 1}{2}.
     $$

   代入普适圆弧迹刚度律 $g_A^{-2}(\mu_{\mathrm{arc}}) = \kappa_{\mathrm{arc}}\operatorname{Tr}_{\mathrm{Weyl}}(X_A^2)$，紫外强弱耦合平方比当场化为 $N_c$ 的一次线性函数：

   $$
   \frac{g_3^2(\mu_{\mathrm{arc}})}{g_2^2(\mu_{\mathrm{arc}})} \;=\; \frac{\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2)}{\operatorname{Tr}_{\mathrm{Weyl}}\!\bigl((T_c^a)^2\bigr)} \;=\; \frac{(N_c + 1)/2}{2} \;=\; \frac{N_c + 1}{4}!
   $$

   看！单手征弱二重态亏欠的那一半手征自由度，恰恰要靠**三维色场（$N_c = 3$）加一份无色轻子通道（$3 + 1 = 4$）**来填平：在一切正整数色维数中，**当且仅当 $N_c = 3$** 时，$(3 + 1)/4 = 1$，强耦合与弱耦合在极小圆弧紫外标度自动等强锁死 $g_3^2(\mu_{\mathrm{arc}}) = g_2^2(\mu_{\mathrm{arc}})$！

2. **反常相消曲线 vs. 固定电荷曲线与手征—矢量因子 `2`：唯一交点 $N_c = 3 \implies \sin^2\theta_W(\mu_{\mathrm{arc}}) = \frac{3}{8}$**：
   再算电磁荷 $Q = T_3 + Y$ 与温伯格混合角。在每个左手二重态上 $\operatorname{Tr}_{\mathbf{2}}(T_3 Y) = (+\frac{1}{2} - \frac{1}{2})Y = 0$，而在右手单态上 $T_3 = 0$，故正交交叉迹恒为零 $\operatorname{Tr}_{\mathrm{Weyl}}(T_3 Y) = 0$！由 $Q = T_3 + Y$ 及普适圆弧迹刚度律，无偏电磁耦合满足 $\frac{1}{e^2(\mu_{\mathrm{arc}})} = \frac{1}{g_2^2(\mu_{\mathrm{arc}})} + \frac{1}{g_Y^2(\mu_{\mathrm{arc}})} = \kappa_{\mathrm{arc}}\operatorname{Tr}_{\mathrm{Weyl}}(Q^2)$，紫外温伯格角遂精确等于弱同位旋圆弧迹占电磁总圆弧迹的份额：

   $$
   \sin^2\theta_W(\mu_{\mathrm{arc}}) \;=\; \frac{g_Y^2(\mu_{\mathrm{arc}})}{g_2^2(\mu_{\mathrm{arc}}) + g_Y^2(\mu_{\mathrm{arc}})} \;=\; \frac{e^2(\mu_{\mathrm{arc}})}{g_2^2(\mu_{\mathrm{arc}})} \;=\; \frac{\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2)}{\operatorname{Tr}_{\mathrm{Weyl}}(Q^2)}.
   $$

   此处有一道**生死攸关的手征—矢量因子 `2` 算术铁律**，绝不容半点含糊：$\mathrm{SU}(2)_L$ 是**单手征**规范场，只有左手外尔分量对分子 $\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2)$ 有贡献；而未破缺电磁场 $\mathrm{U}(1)_{\mathrm{em}}$ 是**左右手等权矢量型**规范场——左旋粒子 $(\nu_L, e_L, u_L, d_L)$ 与右旋共轭伴侣 $(e_R^c, u_R^c, d_R^c)$ **双方都携带完全相同的电荷平方 $Q^2$**！因此在整本手性外尔账本上求和时，分母 $\operatorname{Tr}_{\mathrm{Weyl}}(Q^2)$ 必定显式带出一枚**双翼矢量加倍因子 `2`**：

   $$
   \operatorname{Tr}_{\mathrm{Weyl}}(Q^2) \;=\; \mathbf{2}\,\Bigl[\bigl(0^2 + (-1)^2\bigr) \;+\; N_c\bigl(Q_u^2 + Q_d^2\bigr)\Bigr]!
   $$

   （读者可当场做一次反证检核：倘若在 $N_c = 3,\; Q_u = +\frac{2}{3},\; Q_d = -\frac{1}{3}$ 时漏掉分母前的双翼矢量因子 `2`，误把单手征电荷平方和 $1 + 3\times(\frac{4}{9} + \frac{1}{9}) = \frac{8}{3}$ 当作外尔全迹，就会算出荒谬的 $\frac{2}{8/3} = \frac{3}{4} = 0.75 \neq \frac{3}{8}$！唯有乘上左右双翼因子 `2` 得到精确外尔全迹 $\operatorname{Tr}_{\mathrm{Weyl}}(Q^2) = 2 \times \frac{8}{3} = \frac{16}{3}$，同时核对勾股拆账 $\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2) + \operatorname{Tr}_{\mathrm{Weyl}}(Y^2) = 2 + \frac{10}{3} = \frac{16}{3}$，分式才严丝合缝给出 $\frac{2}{16/3} = \frac{6}{16} = \frac{3}{8} = 0.375000$！）

   现在比较任意色维数 $N_c > 0$ 上的两条物理约束曲线：

   - **曲线 I（手征反常相消锁定曲线）**：要求 $[\mathrm{SU}(2)_L]^2\mathrm{U}(1)_Y$ 混合反常归零，即 $N_c Y_Q + Y_L = N_c Y_Q - \frac{1}{2} = 0$，唯一锁死夸克二重态超荷 $Y_Q = \frac{1}{2N_c}$，进而定出上下夸克电荷 $Q_u = \frac{1}{2} + \frac{1}{2N_c} = \frac{N_c + 1}{2N_c}$ 与 $Q_d = -\frac{1}{2} + \frac{1}{2N_c} = -\frac{N_c - 1}{2N_c}$（此时 $[\mathrm{SU}(N_c)]^2\mathrm{U}(1)_Y$、$\mathrm{grav}^2\mathrm{U}(1)_Y$ 与 $[\mathrm{U}(1)_Y]^3$ 反常亦对一切 $N_c$ 恒等全消，而威滕 $\mathrm{SU}(2)_L$ 全局同伦无反常还要求二重态总数 $N_c + 1$ 为偶数，即 $N_c$ 必为奇数）。在此曲线上，超荷二次迹与电磁二次迹化为优美的有理闭式：

     $$
     \begin{aligned}
     \operatorname{Tr}_{\mathrm{Weyl}}(Y^2)_{\mathrm{anom}} &\;=\; 2\!\left(-\frac{1}{2}\right)^2 + 1^2 + 2N_c\!\left(\frac{1}{2N_c}\right)^2 + N_c\!\left[\left(\frac{N_c+1}{2N_c}\right)^2 + \left(\frac{N_c-1}{2N_c}\right)^2\right] \;=\; \frac{(N_c + 1)(N_c + 2)}{2N_c}, \\
     \operatorname{Tr}_{\mathrm{Weyl}}(Q^2)_{\mathrm{anom}} &\;=\; \operatorname{Tr}_{\mathrm{Weyl}}(T_3^2) + \operatorname{Tr}_{\mathrm{Weyl}}(Y^2)_{\mathrm{anom}} \;=\; \frac{N_c + 1}{2} + \frac{(N_c + 1)(N_c + 2)}{2N_c} \;=\; \frac{(N_c + 1)^2}{N_c}!
     \end{aligned}
     $$

     两者相加竟分毫不差配成完全平方 $(N_c + 1)^2 / N_c$！超荷典范归一化因子与反常锁定温伯格角立得：

     $$
     k_Y(N_c) \;:=\; \frac{\operatorname{Tr}_{\mathrm{Weyl}}(Y^2)_{\mathrm{anom}}}{\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2)} \;=\; \frac{N_c + 2}{N_c}, \qquad \sin^2\theta_W^{\mathrm{(anom)}}(N_c) \;=\; \frac{(N_c + 1)/2}{(N_c + 1)^2 / N_c} \;=\; \frac{N_c}{2(N_c + 1)}.
     $$

   - **曲线 II（固定夸克电荷 $(+\frac{2}{3}, -\frac{1}{3})$ 曲线）**：若保持实验测得的分数夸克电荷 $Q_u = +\frac{2}{3},\; Q_d = -\frac{1}{3}$ 不变（$Q_u^2 + Q_d^2 = \frac{5}{9}$），则 $\operatorname{Tr}_{\mathrm{Weyl}}(Q^2)_{\mathrm{fixed}} = 2\bigl(1 + \frac{5}{9}N_c\bigr) = \frac{2(9 + 5N_c)}{9}$，给出固定电荷温伯格角曲线

     $$
     \sin^2\theta_W^{\mathrm{(fixed)}}(N_c) \;=\; \frac{(N_c + 1)/2}{2(9 + 5N_c)/9} \;=\; \frac{9(N_c + 1)}{4(9 + 5N_c)}.
     $$

   将两条曲线相减并通分因式分解，一次项 $18N_c$ 奇迹般精确抵消：

   $$
   \sin^2\theta_W^{\mathrm{(anom)}}(N_c) \;-\; \sin^2\theta_W^{\mathrm{(fixed)}}(N_c) \;=\; \frac{2N_c(9 + 5N_c) - 9(N_c + 1)^2}{4(N_c + 1)(9 + 5N_c)} \;=\; \frac{N_c^2 - 9}{4(N_c + 1)(9 + 5N_c)} \;=\; \frac{(N_c - 3)(N_c + 3)}{4(N_c + 1)(9 + 5N_c)}!
   $$

   在 $N_c > 0$ 上，上式的唯一正根是 $N_c = 3$。这个交点与一条线性条件有同一个解：实测电荷给出 $Y_Q = Q_u - \frac{1}{2} = \frac{1}{6}$，反常相消要求 $N_c Y_Q = \frac{1}{2}$，故 $N_c = 3$；曲线 II 所固定的电荷 $(+\frac{2}{3}, -\frac{1}{3})$ 正是曲线 I 在 $N_c = 3$ 处的取值，所以交点把实测电荷与色数联系起来，不是独立于电荷输入的第二重约束。若只固定夸克电荷、让轻子超荷自由，四个微扰反常条件同样只容许 $N_c = 3$，起作用的是 $[\mathrm{U}(1)_Y]^3$，轻子超荷随之定出（[@rem-ch39-anomaly-free-hypercharge-lines] 第 3 条）；这一选法同样以电荷为输入。四项结论中，(a) 在曲线 I 的电荷下对一切奇数 $N_c$ 成立（在固定的实测电荷下，或只固定实测的夸克电荷时，只在 $N_c = 3$ 成立）；(c)、(d) 是曲线 I 在 $N_c = 3$ 处的取值；不依赖电荷输入而单独选出 $N_c = 3$ 的只有 (b)：在刚度公设下 $g_3^2 = g_2^2$ 当且仅当 $N_c = 3$。在实测的 $N_c = 3$ 处，以下四项同时成立：**（a）全部局域与全局手征反常归零**、**（b）紫外强弱耦合等强 $g_3^2 = g_2^2$**、**（c）超荷归一化因子 $k_Y(3) = \frac{5}{3}$（令 $g_1^2 := \frac{5}{3}g_Y^2 = g_2^2 = g_3^2$）**，以及**（d）紫外温伯格混合角精确钉死在**

   $$
   \sin^2\theta_W(\mu_{\mathrm{arc}}) \;=\; \frac{\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2)}{\operatorname{Tr}_{\mathrm{Weyl}}(Q^2)} \;=\; \frac{2}{16/3} \;=\; \frac{3}{8} \;=\; 0.375000!
   $$

3. **从紫外极小圆弧基准 $\frac{3}{8}$ 向电弱 $Z$ 极点 $M_Z = 91.1876\;\mathrm{GeV}$ 的单圈重整化群跑动（手工推导与文献结果）**：
   为什么大型正负电子对撞机（LEP）与斯坦福直线对撞机（SLC）在红外电弱标度 $M_Z = 91.1876\;\mathrm{GeV}$ 处测得的五味 $\overline{\mathrm{MS}}$ 温伯格角不是 $0.37500$，而是 $\sin^2\widehat{\theta}_W(M_Z) = 0.23129 \pm 0.00004$（PDG 2024）？因为在低能多胞观测窗口下，一维阿贝尔超荷圆弧 $\mathrm{U}(1)_Y$（一维阿贝尔商环面分类见 [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification)）遭遇真空极化正屏蔽（$b_1 = +\frac{41}{10} > 0$，耦合向红外变弱），而二维非交换旋量双覆叠 $\mathrm{SU}(2)_L$（$720^\circ$ 双覆叠提升见 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)）遭遇非阿贝尔规范自耦合反屏蔽（$b_2 = -\frac{19}{6} < 0$，耦合向红外变强）！按乔吉—奎因—温伯格（Georgi–Quinn–Weinberg, 1974）重整化群积分公式，将 $\alpha_1(\mu_{12}) = \alpha_2(\mu_{12})$（即 $\sin^2\widehat{\theta}_W(\mu_{12}) = \frac{3}{8}$）沿最小标准模型单圈斜率差 $b_1 - b_2 = \frac{41}{10} - (-\frac{19}{6}) = \frac{109}{15}$ 向下演化至 $M_Z$（本节 $b_i$ 的符号按 $\alpha_i^{-1}(\mu) = \alpha_i^{-1}(\mu_0) - \frac{b_i}{2\pi}\ln(\mu/\mu_0)$ 取；[@thm-ch39-gut-one-loop-rg-and-weyl-traces-4d] 第 1、3 款取相反的符号，代入该处公式须用 $b_1 = -\frac{41}{10}$、$b_2 = +\frac{19}{6}$），得到精确跑动偏移恒等式：

   $$
   \sin^2\widehat{\theta}_W(M_Z) \;=\; \frac{3}{8} \;-\; \frac{5(b_1 - b_2)}{16\pi}\,\widehat{\alpha}(M_Z)\,\ln\!\left(\frac{\mu_{12}}{M_Z}\right) \;=\; 0.37500 \;-\; \frac{109}{48\pi}\,\widehat{\alpha}(M_Z)\,\ln\!\left(\frac{\mu_{12}}{M_Z}\right).
   $$

   代入 $\widehat{\alpha}(M_Z)^{-1} = 127.930$：在 $\alpha_1 = \alpha_2$ 的标度 $\mu_{12} = 1.014 \times 10^{13}\;\mathrm{GeV}$（$\ln(\mu_{12}/M_Z) \approx 25.4345$；它由输入的 $\sin^2\widehat{\theta}_W(M_Z) = 0.23129$ 解出）处，单圈对数跑动量为 $0.14371$，$\frac{3}{8} - 0.14371$ 回到作为输入的 **$0.23129$**：这是一个标度对一个数据的拟合，不是预言（数值核验）。同时，严守 [§33.8](ch39-s09-unified-arc-forces-and-planck-convergence.md) 与 [§33.6](ch34-s25-generations-and-quantitative-boundary.md#sec-ch34-generations-and-quantitative-boundary) 的科学诚实准则，我们绝不掩饰最小标准模型无阈值单圈近似的定量缺口：本节的刚度公设要求 $\alpha_3$ 也在同一单点交汇（$g_3^2 = g_2^2$），据此用 $\alpha_3(M_Z) = 0.1180$ 反推单一标度 $\mu_{\mathrm{GQW}} \approx 6.75 \times 10^{14}\;\mathrm{GeV}$，最小标准模型三线 GQW 公式给出的无阈值单圈预言值为 $\sin^2\widehat{\theta}_W^{\mathrm{(GQW)}}(M_Z) \approx 0.2076$，比实验值 $0.23129 \pm 0.00004$ 低约 $0.024$（约 $600$ 个标准差）：在一圈、无阈值的层次上，这条公设与数据不符，与最小非超对称 $\mathrm{SU}(5)$ 的已知失败相同（同一缺口反映在 $10^{13}\text{–}10^{17}\;\mathrm{GeV}$ 近交汇三角区的逆耦合残差 $\Delta\alpha^{-1} > 3.66$，精确差值约 $3.664$）。在 AF-GUT 中，如何由离散极小圆弧配分函数的晶格—连续统匹配阈值与高圈/引力修正非微扰地闭合这一 $\Delta\alpha^{-1} \approx 3.664$ 逆耦合三角残差，已诚实列入下文开放界碑 [@prob-ch39-af-gut-threshold-and-proton-stability] 第 1 款。

::: {.viz src="af-gut-arc-field-unification-sandbox" preset="weinberg-angle-rg-running" height="500"}
沿银白色能标轴拖动琥珀色能标游标 $\mu$（$\log_{10}(\mu/\mathrm{GeV})$ 从 $M_Z$ 直抵普朗克标度），同步对账两条温伯格角曲线与三支逆耦合单圈跑动：反常相消曲线 $\frac{N_c}{2(N_c+1)}$ 与固定夸克电荷曲线 $\frac{9(N_c+1)}{4(9+5N_c)}$ 仅在蓝色色体积锁 $N_c = 3$ 处唯一相交于 $\sin^2\theta_W = \frac{3}{8} = 0.375000$，并在电弱交汇点 $\log_{10}(\mu_{12}/\mathrm{GeV}) = 13.0060$ 与红外实验基准 $\sin^2\widehat{\theta}_W(M_Z) = 0.23129$ 之间定量衔接（结合单圈跑动文献基准与交点残差实算，阈值闭合归入抽屉内开放问题）。
:::

曲线 I 用一个反常条件定出 $Y_Q$，其余三个反常随之为零。把四个微扰反常条件一起解出来，可以看清哪些结论对一切色数成立、哪些只在 $N_c = 3$ 成立：

::: {.remark #rem-ch39-anomaly-free-hypercharge-lines title="一代费米子的反常相消解集与色数（手工推导与文献结果）"}
**手工推导；$N_c = 3$ 时反常相消给出两组超荷赋值、威滕全局反常以及一般 $N_c$ 下的电荷为文献结果，未在本书形式化。** 记一代左手外尔场 $Q_L : (\mathbf{N}_c, \mathbf{2}, y_Q)$、$u_R^c : (\overline{\mathbf{N}}_c, \mathbf{1}, y_u)$、$d_R^c : (\overline{\mathbf{N}}_c, \mathbf{1}, y_d)$、$L_L : (\mathbf{1}, \mathbf{2}, y_L)$、$e_R^c : (\mathbf{1}, \mathbf{1}, y_e)$，$N_c \ge 2$，不含右手中微子（或只含超荷为 $0$ 的全规范单态，它不进入任何反常）。基础与反基础表示的邓肯指标取 $\frac{1}{2}$，四个微扰反常条件（各差一个正的归一常数）为

$$
\begin{aligned}
&[\mathrm{SU}(N_c)]^2\mathrm{U}(1)_Y : && 2y_Q + y_u + y_d = 0, \\
&[\mathrm{SU}(2)_L]^2\mathrm{U}(1)_Y : && N_c y_Q + y_L = 0, \\
&\mathrm{grav}^2\,\mathrm{U}(1)_Y : && 2N_c y_Q + N_c y_u + N_c y_d + 2y_L + y_e = 0, \\
&[\mathrm{U}(1)_Y]^3 : && 2N_c y_Q^3 + N_c y_u^3 + N_c y_d^3 + 2y_L^3 + y_e^3 = 0;
\end{aligned}
$$

$[\mathrm{SU}(N_c)]^3$ 由两份 $\mathbf{N}_c$ 与两份 $\overline{\mathbf{N}}_c$ 相消，$[\mathrm{SU}(2)_L]^3$ 恒为零。

1. 前三条给出 $y_d = -2y_Q - y_u$、$y_L = -N_c y_Q$、$y_e = 2N_c y_Q$。记 $t = y_u + y_Q$，第四条化为 $6N_c\,y_Q\,(N_c y_Q - t)(N_c y_Q + t) = 0$。所以在有理数或实数中，解集恰是三条过原点的直线：$a\bigl(1, -(N_c + 1), N_c - 1, -N_c, 2N_c\bigr)$；它交换 $u_R^c$、$d_R^c$ 标签后的那一条；以及 $(0, b, -b, 0, 0)$。最后一条上夸克二重态与轻子都不带超荷，电子电荷不能是 $-1$。前提不能省：$N_c = 1$ 时没有第一个条件，$(1, 1, -1, -1, 0)$ 满足其余三条而不在三条直线上；右手中微子的超荷可以不为零时，解集也更大。
2. 在第一条直线上取 $y_L = -\frac{1}{2}$，得 $Q_u = \frac{N_c + 1}{2N_c}$、$Q_d = -\frac{N_c - 1}{2N_c}$、$Q_\nu = 0$、$Q_e = -1$，即上文曲线 I。对每个 $N_c \ge 2$：四个反常为零，一代总电荷 $N_c(Q_u + Q_d) + Q_\nu + Q_e = 0$，电荷是 $\frac{1}{2N_c}$ 的整数倍。威滕全局反常要求 $\mathrm{SU}(2)_L$ 二重态的总数为偶数；每代有 $N_c + 1$ 个，代数为奇数（如三代）时这就要求 $N_c$ 为奇数。$N_c$ 为奇数时，由 $\frac{N_c + 1}{2}$ 个上型与 $\frac{N_c - 1}{2}$ 个下型夸克组成的重子电荷为 $1$，其同位旋镜像为 $0$。
3. 只固定夸克电荷 $(+\frac{2}{3}, -\frac{1}{3})$，即 $(y_Q, y_u, y_d) = (\frac{1}{6}, -\frac{2}{3}, \frac{1}{3})$，而让轻子超荷自由：第一条自动成立，第二、三条给出 $y_L = -\frac{N_c}{6}$、$y_e = \frac{N_c}{3}$，此时第四条的左端是 $\frac{N_c(N_c - 3)(N_c + 3)}{36}$。所以四个条件成立当且仅当 $N_c = 3$，且此时 $y_L = -\frac{1}{2}$、$y_e = 1$。若改为固定 $y_L = -\frac{1}{2}$ 与 $y_Q = \frac{1}{6}$，第二条单独给出 $N_c = 3$。两种选法都以实测电荷为输入。
4. 只在 $N_c = 3$ 成立的是 $Q_u = \frac{2}{3}$；在 [@def-ch39-af-gut-master-connection] 第 4 款之下还有 $g_3^2 = g_2^2$、$k_Y = \frac{5}{3}$ 与 $\sin^2\theta_W = \frac{3}{8}$。

$N_c = 3$、不提希格斯粒子时反常相消（含混合引力反常）给出两组超荷赋值、其一为标准赋值，见 J. A. Minahan、P. Ramond 与 R. C. Warner（*Phys. Rev. D* **41**, 715, 1990，DOI [10.1103/PhysRevD.41.715](https://doi.org/10.1103/PhysRevD.41.715)）；此前 C. Q. Geng 与 R. E. Marshak（*Phys. Rev. D* **39**, 693, 1989，DOI [10.1103/PhysRevD.39.693](https://doi.org/10.1103/PhysRevD.39.693)）由三角反常、$\mathrm{SU}(2)$ 全局反常与混合引力反常的相消条件得出的结论是极小外尔表示及其荷唯一确定；威滕全局反常要求 $N_c$ 为奇数、三角反常相消决定随 $N_c$ 变化的夸克电荷，见 O. Bär 与 U.-J. Wiese（*Nucl. Phys. B* **609**, 225, 2001，arXiv:`hep-ph/0105258`）；含右手中微子的推广见 R. Shrock（*Phys. Rev. D* **53**, 6465, 1996，arXiv:`hep-ph/9512430`）；威滕全局反常见 E. Witten（*Phys. Lett. B* **117**, 324, 1982）。
:::

上一条注记不含超荷不为零的右手中微子。把它加进来，解集从三条直线变成三张平面，电荷量子化随之改变：

::: {.remark #rem-ch39-anomaly-right-handed-neutrino-planes title="加入右手中微子后的反常相消解集与电荷量子化（手工推导与文献结果）"}
**手工推导；右手中微子、$B - L$ 方向与电荷量子化之间的关系为文献结果，未在本书形式化。** 在 [@rem-ch39-anomaly-free-hypercharge-lines] 的五个左手外尔场之外加入 $\nu_R^c : (\mathbf{1}, \mathbf{1}, y_n)$，$N_c \ge 2$，电荷仍按 $Q = T_3 + Y$ 读取。前两个反常条件不变，引力混合反常多一项 $y_n$，三次反常多一项 $y_n^3$；$\nu_R^c$ 是 $\mathrm{SU}(2)_L$ 单态，不改变威滕全局反常的条件。

1. 线性条件给出 $y_d = -2y_Q - y_u$、$y_L = -N_c y_Q$、$y_e + y_n = 2N_c y_Q$。记 $t = y_u + y_Q$，$y_e = N_c y_Q + w$，$y_n = N_c y_Q - w$。由 $y_u^3 + y_d^3 = -2y_Q^3 - 6y_Qt^2$ 与 $y_e^3 + y_n^3 = (y_e + y_n)^3 - 3(y_e + y_n)y_ey_n$，三次条件化为 $6N_c\,y_Q\,(w - t)(w + t) = 0$。所以在实数中解集是三张过原点的平面：

   $$
   \begin{aligned}
   \Pi_+ &: \ (y_Q, y_u, y_d, y_L, y_e, y_n) = a\,(1, -1, -1, -N_c, N_c, N_c) + t\,(0, 1, -1, 0, -1, 1), \\
   \Pi_- &: \ \Pi_+ \text{ 中交换 } u_R^c, d_R^c \text{ 的标签（等价地，交换 } e_R^c, \nu_R^c\text{）}, \\
   \Pi_0 &: \ (0, b, -b, 0, c, -c).
   \end{aligned}
   $$

   $\Pi_+$ 的第一个方向取 $a = \frac{1}{N_c}$ 时就是 $B - L$ 的取值（夸克的重子数为 $\frac{1}{N_c}$；$N_c = 3$ 时为 $(\frac{1}{3}, -\frac{1}{3}, -\frac{1}{3}, -1, 1, 1)$），所以加入 $\nu_R^c$ 后 $B - L$ 对每个 $N_c$ 都无反常；第二个方向只作用在单态上。上一条注记的三条直线依次是 $\Pi_+$、$\Pi_-$、$\Pi_0$ 与 $\{y_n = 0\}$ 的交线，其中第一条是 $t = -N_c a$。
2. 在 $\Pi_+$ 上 $Q_\nu = \frac{1}{2} - N_c a$，$Q_e = -\frac{1}{2} - N_c a$。固定 $Q_e = -1$ 即 $a = \frac{1}{2N_c}$，于是 $Q_\nu = 0$，二重态中夸克的电荷 $\frac{N_c + 1}{2N_c}$、$-\frac{N_c - 1}{2N_c}$ 也随之确定；单态的超荷则沿 $t$ 自由移动，只靠反常条件定不出 $u_R^c, d_R^c, e_R^c, \nu_R^c$ 的电荷。
3. 设希格斯场为 $H : (\mathbf{1}, \mathbf{2}, y_H)$。四个汤川项 $Q_LHu_R^c$、$Q_LH^*d_R^c$、$L_LH^*e_R^c$、$L_LH\nu_R^c$ 的规范不变性在 $\Pi_+$ 上合成同一个条件 $t = -y_H$：狄拉克质量只把 $t$ 与 $y_H$ 联系起来，$a$ 仍然自由。取 $y_H = \frac{1}{2}$，使 $H$ 的中性分量满足 $T_3 + Y = 0$；这时 $\Pi_+ \cap \{t = -\frac{1}{2}\}$ 是一条直线 $Y_0 + \varepsilon(B - L)$（$\varepsilon$ 任意），$Y_0$ 为 $a = \frac{1}{2N_c}$ 的赋值（$N_c = 3$ 时即标准超荷）。电荷随之变为 $Q + \varepsilon(B - L)$，例如 $Q_\nu = -\varepsilon$、$Q_e = -1 - \varepsilon$：电荷不再量子化。
4. 若 $\nu_R^c$ 有马约拉纳质量项（要求 $2y_n = 0$），或根本没有 $\nu_R^c$，解集回到上一条注记的三条直线；在第一条直线上取 $Q_e = -1$ 时，电荷是 $\frac{1}{2N_c}$ 的整数倍（上一条注记第 2 条）。

前提不能省：$N_c = 1$ 时 $(1, 1, -1, -1, 0, 0)$ 满足后三个条件；各代超荷可以不同时解集更大。上面只用到四个微扰反常条件，并假设一代费米子（或各代超荷相同）。“只有狄拉克中微子时反常相消与费米子质量留下沿 $B - L$ 的一参数族，中微子为马约拉纳粒子时电荷被量子化”见 K. S. Babu 与 R. N. Mohapatra（*Phys. Rev. Lett.* **63**, 938, 1989，DOI [10.1103/PhysRevLett.63.938](https://doi.org/10.1103/PhysRevLett.63.938)；*Phys. Rev. D* **41**, 271, 1990）以及 R. Foot、H. Lew 与 R. R. Volkas 的综述（*J. Phys. G* **19**, 361, 1993，arXiv:`hep-ph/9209259`）。
:::

与本节单圈重整化群跑动及传统大统一基准（$\mathrm{SU}(5)/\mathrm{SO}(10)$、Pati–Salam、$E_6/E_8$、BPS 磁单极子、手征破缺与强 CP 轴子）对应的 Lean 4 扩展形式化定理套件集中归档于文末 [§33.9.5](#sec-ch39-11-5)。

## 33.9.3 跨概念希格斯颤动桥、主频 $\nu_0$ 爱因斯坦场方程收口与质子寿命—磁单极子四重拓扑审计 {#sec-ch39-11-3}

解决了三支规范耦合的同源统合，大统一拼图上还剩三块最关键的试金石：**物质与弱玻色子的静止质量从何而来？四支微观概念场如何与弯曲时空几何写入同一道引力场方程？以及 AF-GUT 如何干净利落地躲开压垮传统单群 GUT 的质子衰变与磁单极子灾难？**

1. **希格斯场 $\Phi_H \leftrightarrow D_{\mathrm{int}}$：连接左右手概念纤维的跨概念圆弧颤动（Zitterbewegung）桥（模型与代数支点，对比 Connes 谱标准模型文献结果）**：
   在无希格斯凝聚的对称相中，一切手性外尔费米子将 $100\%$ 的普适比较主频 $\nu_0$ 投入沿三维空间格网的前向跨胞寻址（$\beta = 1,\; d\tau/dt = 0$，受零光锥度规刚性 [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null) 锁定），全部以光速 $c = \ell_P\nu_0$ 无质量传播。为什么世界没有停留在纯光速流散的失忆态（[§35.2](ch36-s01-light-and-memory.md)）？因为如 [@def-ch39-af-gut-master-connection] 第 2 款所示，除了连接相邻空间顶点的**水平边联络** $U_\ell$，同一空间原胞内部还存在连接左手二重态纤维 $\mathcal{H}_L$ 与右手单态纤维 $\mathcal{H}_R$ 的**垂直跨概念圆弧跃迁算子** $D_{\mathrm{int}}(\Phi_H)$！
   由内核冻结的协变换位子分解定理 [`covariant_commutator_formula`](lean:D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula)（$U\cdot f - f\cdot U = (\mathit{translated} - f)\cdot U$），当比较探针先执行跨概念手征翻转 $f = \Phi_H$ 再跨空间边输运 $U_\ell$，与先跨边输运再翻转手征相减时，非对易余项 $(\mathit{translated} - f)U_\ell$ 在本模型中读作希格斯协变导数项 $D_\mu\Phi_H$；而双阱势 $V(\Phi_H) = -\mu_H^2\Phi_H^\dagger\Phi_H + \lambda(\Phi_H^\dagger\Phi_H)^2$ 不出自这条恒等式：纯垂直方向只有同一算子与自身的换位子 $[\Phi_H, \Phi_H] = 0$，给不出任何势，势的形式与次数、$-\mu_H^2$ 的符号以及各项系数都是另加的输入（手工推导；选这一两项势作匹配样例属模型设定）。当真空凝聚在非零跨概念倾角 $\langle\Phi_H\rangle = \frac{1}{\sqrt{2}}(0, v)^\top$（$v \approx 246.22\;\mathrm{GeV}$）时，两幕物理奇迹同步发生（树图电弱对称性破缺与三戈德斯通谱的完整 Lean 4 验证见文末 [§33.9.5](#sec-ch39-11-5) [@thm-ch39-electroweak-higgs-ssb-and-custodial-rho-4d]）：

   - **规范扇区 `2 + 1 = 3` 纵向吸收**：三枚破缺陪集生成元对应的纵向圆弧相位被 $W^\pm, Z^0$ 的两个横向偏振吞并，闭合成三维完整偏振的有质量驻波体 $m_W = \frac{1}{2}g_2 v$ 与 $m_Z = \frac{1}{2}\sqrt{g_2^2 + g_Y^2}\,v = m_W / \cos\theta_W$，而未破缺电荷组合 $Q = T_3 + Y$ 严格湮灭真空（$Q\langle\Phi_H\rangle = 0$），保住光子绝对零质量 $m_\gamma \equiv 0$；
   - **费米子扇区手征颤动驻波成质**：汤川耦合项 $-y_\psi\overline{\psi}_L\Phi_H\psi_R + \mathrm{h.c.}$ 迫使原本沿零光锥单向奔逃的左右手外尔分量在原胞内部以角频率 $\omega_{\mathrm{couple}} = m_\psi c^2/\hbar$（自由波包正负能拍频颤动角频率 $\omega_Z = 2m_\psi c^2/\hbar$，见[第十八章](ch18-spinors-and-gauge-curvature.md) [@rem-dirac-zitterbewegung-literature]）往复 $90^\circ$ 正交折叠，截留一部分普适主频预算化作局域三维驻波静止质量（这一折叠是物理图像而非普遍动力学机制：静止的自由狄拉克演化 $e^{-i\gamma^0 m_\psi c^2 t/\hbar}$ 只给正能本征态一个整体相位，左右手概率不随时间变化，$2m_\psi c^2/\hbar$ 拍频要求正负能分量相干叠加，所以静止质量并不对应一个普适的内部振荡；下式只来自手征翻转场的真空矩阵元）

     $$
     m_\psi \;=\; \frac{y_\psi\,v}{\sqrt{2}}.
     $$

   在学术脉络上，这一“水平规范联络 $\oplus$ 垂直内空间希格斯算子”结构与孔涅（Connes, 1995）及沙姆塞丁—孔涅（Chamseddine & Connes, 1997, 2008, 2012）的**几乎交换非交换几何谱标准模型** $M_4 \times F$ 遥相呼应（完整连续统四维谱作用量归属文献结果，见 [@rem-ch39-georgi-glashow-connes-jacobson-literature] 第 4 条；其有限内部空间 $F$ 的单代 $\mathrm{KO}$-维数 $6$ 实谱三元组、幺模覆叠核、希格斯内涨落与谱作用量破缺阈值已由 [§33.2](ch34-s14-lorentz-and-standard-model-octave.md) [@thm-ch34-connes-chamseddine-finite-spectral-triple] 及文末 [@thm-ch39-finite-spectral-triple-sm] 经 Lean 4 内核验证）。两者的本体论边界仍须清晰分账：有限内部代数 $F$ 虽可无背景流形地锁定单代规范与希格斯内涨落骨架，但传统四维谱作用量 $\operatorname{Tr}\!\bigl(f(D/\Lambda)\bigr)$ 仍需预设一块光滑四维欧氏黎曼流形 $M_4$（且系数 $(a, b)$ 的紫外来源、$N_{\mathrm{gen}} = 3$ 与 $m_H \approx 125.2\;\mathrm{GeV}$ 匹配——早期最小谱模型预言约 $170\;\mathrm{GeV}$，至 2012 年计入实标量单态后方与实测兼容——均未由有限代数 $F$ 单独确定），而 AF-GUT 则进一步追问空间骨架如何与内禀纤维同由极小圆弧比较复形与主频 $\nu_0$ 织就。

::: {.viz src="af-gut-arc-field-unification-sandbox" preset="higgs-cross-concept-zitterbewegung" height="500"}
调节琥珀色跨概念希格斯桥倾角手柄 $\tilde{\Phi}_H$，观察空间边水平圆弧输运与原胞内左右手概念纤维 $\mathcal{H}_L \leftrightarrow \mathcal{H}_R$ 垂直 $90^\circ$ 折叠的非对易交织：紫色 $\mathrm{SU}(2)_L$ 旋量壳与银白色 $\mathrm{U}(1)_Y$ 相位壳经 `2 + 1 = 3` 吞并纵向相位生成 $W^\pm, Z^0$ 驻波质量并保住无质量光子，费米子前向光速步进折返为局域手征颤动静止质量（绿色框锚定协变换位子与正交复结构定理，结合电弱破缺文献、质量比实算与跨概念桥模型读法）。
:::

2. **普适比较主频 $\nu_0$ 勾股收口：四场总时钟负载直写爱因斯坦场方程右端（模型与勾股/上同调支点）**：
   回到 [§33.7](ch39-s08-universal-clock-and-gravitational-dilation.md) 的等主频硬件账本：全宇宙每一枚极小圆弧原胞都按恒定总主频 $\nu_0 \equiv \mathrm{const}$ 运转。在等主频预算公设下（拉格朗日—格拉姆恒等式与玻恩权重非负只提供“平方项非负”这一代数支点，预算等式本身是模型公设），由拉格朗日—格拉姆勾股守恒恒等式 [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity)（[@thm-ch39-af-gut-arc-field-unification] 第 6 款）与秩一玻恩非负模平方权重 [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight)，无论是电磁阿贝尔圆弧通量 $\Omega_{\mathrm{U}(1)}$、弱双覆叠曲率 $\Omega_{\mathrm{SU}(2)}$、强胶子色通量管 $\Omega_{\mathrm{SU}(3)}$，还是跨概念希格斯—汤川颤动驻波 $\Phi_H$，它们在每一拍底层比较节拍中占用的平方时钟负载都**严格非负、同号累加**：

   $$
   \nu_\tau^2 \;+\; \nu_{\mathrm{move}}^2 \;+\; \nu_{\mathrm{arc\text{-}load}}^2\!\bigl[\Omega_{\mathrm{U}(1)},\,\Omega_{\mathrm{SU}(2)},\,\Omega_{\mathrm{SU}(3)},\,\Phi_H\bigr] \;=\; \nu_0^2.
   $$

   当大量概念节点并入比较网跨越静定边界进入 $N \ge 5$ 时，四面体二阶上链曲率缺陷定理 [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness)（[@thm-ch39-af-gut-arc-field-unification] 第 5 款）证明：一旦四面体上边缘不为零（$\operatorname{tetraDefects}(F) > 0$），任何一维平直边势赋值都无法消除曲率阻挫（定理本身是交换群系数二上链的正合判据：四面体上边缘处处为零当且仅当 $F$ 是某个边势的上边缘；把非零缺陷读作引力曲率阻挫是本书的模型类比）！在胖单纯形粗粒化与局域因果视界热力学平衡（萨哈罗夫 1967 诱导真空弹性与雅各布森 1995 视界状态方程 $\delta Q = T\,dS$，文献结果）下，总相位泛函驻相变分 $\delta\Phi_{\mathrm{AF\text{-}GUT}} = 0$ 把方程左端的**胞间空间桁架雷吉角亏曲率**与方程右端的**胞内四支概念场总主频时钟负载**对应起来，在这些文献前提下可以读作宏观爱因斯坦场方程（模型连续统靶标，完整自旋-$2$ 洛伦兹极限由 [@prob-ch34-gravity-dynamics-and-coupling] 审计）：

   $$
   G_{\mu\nu} \;+\; \Lambda_{\mathrm{cos}}\,g_{\mu\nu} \;=\; \frac{8\pi G}{c^4}\,T_{\mu\nu}\!\bigl[\Omega_{\mathrm{U}(1)},\,\Omega_{\mathrm{SU}(2)},\,\Omega_{\mathrm{SU}(3)},\,\Phi_H\bigr].
   $$

   这幅几何收口自带两道天然极值护栏：在**紫外短距端**，一旦缩回单枚三角形面或四面体极小圆弧壳（$N \in \{3, 4\}$；$N = 1, 2$ 单点/单杆退化态亦零冗余约束），非共线欧拉计数（$N \ge 3$，球面欧拉链见 [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact)）锁定的刚性盈余 $\Delta E(N) = \frac{(N-3)(N-4)}{2}$ 精确归零（且准晶切投模型集具有严格正的装球分离半径，一维形式化原型见[第 35 章 §35.7](coda-s03-golden-cut-observers.md#sec-coda-trureturing-golden-cut-observer) [`exists_golden_modelSet_delone`](lean:D5/S3/Fourier/GoldenModelSetDelone.exists_golden_modelSet_delone)），在本模型中单胞以下没有独立的胞间角亏自由度（这不是紫外有限性的证明）；在**红外宇宙学视界端**，横跨 $N_{\mathrm{horizon}} \sim R_H/\ell_P \sim 10^{61}$ 枚原胞的极小圆弧步长 $\epsilon_{\min} \sim N_{\mathrm{horizon}}^{-1}$ 伴随最小正矢高余项 $1 - \cos\epsilon_{\min} \approx \frac{1}{2}\epsilon_{\min}^2 \sim N_{\mathrm{horizon}}^{-2} \sim 10^{-122}$（运动学尺度呼应；恪守 [§34.11](ch34-s23-cosmological-arrow-and-horizon-floor.md#sec-ch34-cosmological-arrow-and-horizon-floor) [@ex-ch34-horizon-blindspot-anticircularity] 反循环护栏，不预设 $R_H$ 的非循环导出归入 [@prob-ch39-af-gut-threshold-and-proton-stability] 第 4 款）。

::: {.viz src="af-gut-arc-field-unification-sandbox" preset="einstein-pythagorean-clock-balance" height="500"}
在普适比较主频 $\nu_0$ 勾股天平上检视引力如何与微观规范负载同源闭合：银白色 $\mathrm{U}(1)_Y$ 相位、紫色 $\mathrm{SU}(2)_L$ 旋量、蓝色 $\mathrm{SU}(3)_C$ 色通量与琥珀色希格斯桥 $\tilde{\Phi}_H$ 的非负平方负载共同压低青色固有时留存分量 $\nu_\tau / \nu_0$，并在 $N \ge 5$ 超静定四面体桁架上驱动青色空间壳 $F_{\mathrm{pos}}$ 的雷吉二面角亏曲率（绿色框锚定拉格朗日—格拉姆恒等式与四面体缺陷定理，配合勾股天平与缺陷计数实算，连续统自旋-$2$ 极限归入抽屉内开放问题）。
:::

3. **质子稳定性、零磁单极子与非微扰拓扑扇区的四重精确审计（手工推导与文献结果）**：
   AF-GUT 的规范群就是标准模型的规范群，所以它在重子数守恒与拓扑缺陷上继承标准模型的**四条精确选择定则**；这四条把它与单群大统一区分开，但不把它与标准模型本身区分开：

   - **（i）零规范轻子夸克质子衰变（$\Gamma_{\mathrm{gauge}}(p \to e^+\pi^0) \equiv 0$）**：由于色概念纤维 $\mathcal{E}_{\mathrm{color}}^{(3)}$ 与电弱概念纤维 $\mathcal{E}_{\mathrm{weak}}^{(2)} \oplus \mathcal{E}_Y^{(1)}$ 通过主频与圆弧迹刚度公设耦合，而非嵌入 $\mathrm{SU}(5)/\mathrm{SO}(10)$ 单群矩阵，理论谱中**严格不存在 $(X, Y)$ 超重轻子夸克规范玻色子**。因此树图与圈图规范媒介单核子衰变率恒等于零：

     $$
     \Gamma_{\mathrm{gauge}}^{\mathrm{AF\text{-}GUT}}(p \to e^+ \pi^0) \;\equiv\; 0,
     $$

     自然满足超级神冈实验测定的严苛下界 $\tau / B(p \to e^+\pi^0) > 2.4 \times 10^{34}\;\mathrm{yr}$（$90\%$ 置信度，**A. Takenaka et al.**, *Phys. Rev. D* **102**, 112011, 2020）。至于单原胞普朗克尺度（$E_P \approx 1.22 \times 10^{19}\;\mathrm{GeV}$）是否容许被 $M_P^{-2}$ 压低的六维四费米子算符 $\frac{c_6}{M_P^2}qqq\ell$：即便 $c_6 \sim \mathcal{O}(1)$，其量纲估算寿命亦高达 $\tau_p^{\mathrm{Planck}} \sim M_P^4 / m_p^5 \sim 10^{45}\;\mathrm{yr} \gg 2.4 \times 10^{34}\;\mathrm{yr}$，远在当前实验排除线之上（概念正交性是否进一步严格令 $c_6 = 0$ 见 [@prob-ch39-af-gut-threshold-and-proton-stability] 第 3 款）。
   - **（ii）零大统一拓扑磁单极子（$\pi_2(S^3) = 0$）**：AF-GUT 在紫外端不存在从单连通单群向 $\mathrm{U}(1)_Y$ 的高能自发破缺；全能区唯一的规范陪集破缺是电弱破缺 $[\mathrm{SU}(2)_L \times \mathrm{U}(1)_Y] / \mathrm{U}(1)_{\mathrm{em}} \cong S^3$。由于三维球面的第二同伦群恒为零

     $$
     \pi_2(S^3) \;=\; 0,
     $$

     理论中**严格不存在任何拓扑稳定的特胡夫特—波利亚科夫大统一磁单极子**，这一结论只对乘积规范群加单个希格斯二重态成立。若高能端还有 Pati–Salam 阶段（本书第三阶的结构来源），其伴随破缺的真空轨道 $\mathrm{SU}(4)/\mathrm{S}(\mathrm{U}(3)\times\mathrm{U}(1)) \cong \mathbb{CP}^3$ 由霍普夫纤维化 $S^1 \to S^7 \to \mathbb{CP}^3$ 给出 $\pi_2 = \mathbb{Z}$，第一次相变即容许单极子拓扑；能否避开普雷斯基尔（Preskill, 1979）过密危机，取决于规范群的选择与宇宙学丰度计算。
   - **（iii）矢量型强色瞬子严格保重子数（$\Delta B_{\mathrm{QCD}} = 0$）与红外斯格明子拓扑保护**：在三维色概念纤维上，尽管第三同伦群 $\pi_3(\mathrm{SU}(3)_C) = \mathbb{Z}$ 分类了非平凡的欧氏 BPST 胶子瞬子（Belavin–Polyakov–Schwarz–Tyupkin, 1975），但由于 $\mathrm{SU}(3)_C$ 对左右手夸克作**严格等权的矢量耦合**，胶子瞬子仅破坏轴矢味对称性 $\mathrm{U}(1)_A$（赋予 $\eta'$ 介子质量），而使矢量重子流散度恒为零，**严格保持 $\Delta B_{\mathrm{QCD}} \equiv 0$**；与此同时，在低能禁闭相中，手征介子陪集流形 $\mathrm{SU}(2)_L \times \mathrm{SU}(2)_R / \mathrm{SU}(2)_V \cong S^3$ 的绕数群 $\pi_3(S^3) = \mathbb{Z}$ 从红外拓扑上保护了核物质的整数重子荷（[§33.4](ch34-s16-coset-breaking-and-conservation.md#sec-ch34-coset-breaking-conservation-towers)）。
   - **（iv）手征电弱瞬子选择定则 $\Delta B = \Delta L = 3\Delta N_{\mathrm{CS}} \in 3\mathbb{Z}$ 与隧穿振幅 vs. 跃迁率的指数二倍铁律**：唯有单手征耦合的弱同位旋群 $\mathrm{SU}(2)_L$（$\pi_3(\mathrm{SU}(2)_L) = \mathbb{Z}$）通过特胡夫特手征反常（'t Hooft, 1976）诱发陈—西蒙斯绕数跃迁 $\Delta N_{\mathrm{CS}} \in \mathbb{Z}$，使三代夸克与轻子同步改变重子数与轻子数：

     $$
     \Delta B \;=\; \Delta L \;=\; N_{\mathrm{gen}}\,\Delta N_{\mathrm{CS}} \;=\; 3\,\Delta N_{\mathrm{CS}} \;\in\; 3\mathbb{Z}!
     $$

     这一精确拓扑公式同时锁死两项硬结论：第一，在可重整的标准模型规范结构内（不计 (i) 中的高维算符 $\frac{c_6}{M_P^2}qqq\ell$），选择定则 $\Delta B \in 3\mathbb{Z}$ **在所有微扰与非微扰阶严格禁戒 $|\Delta B| = 1$ 的单质子衰变**（$p \nrightarrow e^+\pi^0,\; p \nrightarrow \bar{\nu}K^+$）与 $|\Delta B| = 2$ 的双核子衰变，至多容许 $|\Delta B| = 3$ 的三核子协同隧穿（以及早期宇宙 $T \gtrsim 130\text{–}160\;\mathrm{GeV}$ 电弱斯法勒龙热跃迁的重子数破坏，速率与冻结温度见 M. D'Onofrio, K. Rummukainen & A. Tranberg, *Phys. Rev. Lett.* **113**, 141602, 2014, DOI [10.1103/PhysRevLett.113.141602](https://doi.org/10.1103/PhysRevLett.113.141602)）；第二，在零温实验室环境下，务必严格区分**欧氏瞬子隧穿振幅 $\mathcal{A}_{\mathrm{inst}}$** 与**玻恩模平方物理跃迁率 $\Gamma_{\Delta B = 3} \propto |\mathcal{A}_{\mathrm{inst}}|^2$**——由单枚电弱 BPST 瞬子作用量 $S_{\mathrm{inst}} = \frac{8\pi^2}{g_2^2(M_Z)} = \frac{2\pi}{\alpha_2(M_Z)} \approx 2\pi \times 29.59 \approx 185.9$，半经典 WKB **隧穿振幅**为

     $$
     \mathcal{A}_{\mathrm{inst}} \;\propto\; \exp\!\left(-\frac{8\pi^2}{g_2^2}\right) \;=\; e^{-S_{\mathrm{inst}}} \;\approx\; e^{-185.9} \;\sim\; 1.8 \times 10^{-81},
     $$

     而可观测的零温三核子消失**跃迁率**则是振幅的模平方（再次印证玻恩平方律 [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight)），指数上严格多出因子 $2$：

     $$
     \Gamma_{\Delta B = 3}^{(T = 0)} \;\propto\; \bigl\lvert\mathcal{A}_{\mathrm{inst}}\bigr\rvert^2 \;\propto\; \exp\!\left(-\frac{16\pi^2}{g_2^2}\right) \;=\; e^{-2 S_{\mathrm{inst}}} \;\approx\; e^{-371.8} \;\approx\; 3.3 \times 10^{-162},
     $$

     比宇宙年龄倒数还要微弱逾百个数量级，令日常核物质坚如磐石！

## 33.9.4 形式化锚点定理、对账总算例、开放界碑与迈向均匀本体场及因陀罗网的终极合拢 {#sec-ch39-11-4}

下面我们将支撑极小圆弧场大统一理论（AF-GUT）六大数学支柱——水平输运与垂直希格斯折叠的统一协变换位子、$90^\circ$ 正交盲区复结构 $R^2 = -I_n$、有限交互图锚定阿贝尔圆弧和乐环面分类、二维双矢量旋量 $360^\circ$ 对跖换叶双覆叠提升、四面体二阶上链曲率缺陷与边势正合判据、以及主频 $\nu_0$ 下固有时与概念场负载的拉格朗日—格拉姆勾股恒等式——的**六条 Lean 4 内核冻结声明**汇编如下：

::: {.theorem #thm-ch39-af-gut-arc-field-unification title="协变换位子因式分解、正交反自伴复结构、锚定阿贝尔圆弧和乐分类、圆周双覆叠换叶提升、四面体上边缘缺陷正合与拉格朗日—格拉姆勾股收口定理" lean="D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula,D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary,D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness,D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity"}
在已形式化并冻结的量子代数、观察者锚定和乐、概念拓扑双覆叠、单纯二上链特征修补与量子界模块中，以下六项定理同时成立：

1. **协变换位子的普遍环论因式分解**：对任意带单位元的环 $B$ 与满足半共轭条件 $U \cdot f = \mathit{translated} \cdot U$ 的元素 $U, f, \mathit{translated} \in B$，恒有 $U \cdot f - f \cdot U = (\mathit{translated} - f) \cdot U$。
2. **反自伴右幺正矩阵的负恒等平方复结构**：对有限维复矩阵 $R \in M_n(\mathbb{C})$，若 $R^\dagger = -R$ 且 $R R^\dagger = I_n$，则 $R^2 = -I_n$。
3. **有限图锚定阿贝尔圆弧相位分类与商环面同构**：对有限图 $(V, E)$（$|V| = n, |E| = m$）、生成树 $T$ 及含基点 $r$ 的锚点集 $R$（$|R| = k$），坐标同态 $\chi$ 精确分类锚定规范轨道，具备连续乘法右逆截面 $\sigma$ 与闭核 $N$，并诱导紧豪斯多夫拓扑群同构 $((E \to S^1)/N) \simeq_{\mathrm{t}*} (S^1)^{m + k - n}$。
4. **圆周平方双覆叠唯一路径提升与 $360^\circ$ 对跖换叶**：沿平方覆叠 $z \mapsto z^2$，任意连续底路径与相容初值存在唯一连续提升，圆周上不存在连续全局平方根截面，且整圈底回路 $t \mapsto e^{2\pi i t}$ 自 $1$ 出发的唯一提升在 $t = 1$ 落于 $-1$。
5. **有序单纯形四面体上边缘缺陷计数与一维边势正合判据**：对有限非空顶点集 $V$ 上取值于加法交换群 $A$ 的二上链 $F$，全顶点锚定面误差之和等于四面体上边缘缺陷总数 $\operatorname{tetraDefects}(F)$，存在锚点使 $|V|\cdot\operatorname{faceErrors}(F, r) \le \operatorname{tetraDefects}(F)$，对一切边势有 $\operatorname{tetraDefects}(F) \le 4|V|\cdot\operatorname{edgeErrors}(F, \mathrm{edge})$，且四面体上边缘恒为零当且仅当 $F$ 是某个边势的上边缘。
6. **拉格朗日—格拉姆勾股守恒恒等式**：对有限指标集 $s$ 上任意实函数 $u, v$，恒有 $\bigl(\sum_s u_i^2\bigr)\bigl(\sum_s v_i^2\bigr) - \bigl(\sum_s u_i v_i\bigr)^2 = \frac{1}{2}\sum_{i,j\in s}(u_i v_j - u_j v_i)^2$。
:::

::: proof
第 1、2、6 款由环的右分配律、矩阵反自伴与右幺正代入及双重求和平方展开直接证得（参见 [@prop-covariant-commutator]、[@lemma-skew-adjoint-unitary-square]）；第 3、4、5 款分别由生成树规范消元与紧商群同构（[@cor-anchored-phase-classification]）、平方覆叠唯一路径提升与半角路径 $e^{i\pi t}$ 检验、以及锚定面差分求和与边势构造（[@thm-ch34-trihedron-rigidity-and-complete-graph] 第 8 款）导出。完整证明由 Lean 内核检查。
:::

本节在对比额外维统一、单群大统一、拓扑瞬子/单极子、非交换谱几何与热力学诱导引力时援引的外部经典物理学文献集中归档如下：

::: {.remark #rem-ch39-georgi-glashow-connes-jacobson-literature title="卡鲁扎—克莱因额外维、单群大统一与温伯格角跑动、质子寿命与拓扑瞬子/单极子、孔涅非交换谱几何及萨哈罗夫—雅各布森引力文献边界（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 本节构建的极小圆弧场大统一理论（AF-GUT）模型与以下五组外部理论物理与实验文献形成严格对照（单代有限内部空间 $F$ 的 $\mathrm{KO}$-$6$ 实谱三元组、幺模覆叠与有限希格斯内涨落已由 [§33.2](ch34-s14-lorentz-and-standard-model-octave.md) [@thm-ch34-connes-chamseddine-finite-spectral-triple] 及文末 [@thm-ch39-finite-spectral-triple-sm] 形式化，而下列四维连续统量子场论、完整 $M_4 \times F$ 谱作用量与宇宙学定理均未在本书形式化）：

1. **卡鲁扎—克莱因高维几何统一纲领**：在四维时空外引入第五维紧致圆周度规分量以几何化电磁规范势的构想由 T. Kaluza（*Sitzungsber. Preuss. Akad. Wiss. Berlin*, 966–972, 1921）与 O. Klein（*Z. Phys.* **37**, 895–906, 1926, DOI [10.1007/BF01397481](https://doi.org/10.1007/BF01397481)）开创，并成为后世 $10\mathrm{D}/11\mathrm{D}$ 超弦与 M 理论紧致化的先声；
2. **$\mathrm{SU}(5)$ / $\mathrm{SO}(10)$ 单群大统一与温伯格角 $\frac{3}{8}$ 重整化群跑动**：将标准模型规范群嵌入秩 $4$ 单群 $\mathrm{SU}(5)$（含 $12$ 种 $(X, Y)$ 轻子夸克玻色子并在大统一标度给出 $\sin^2\theta_W = \frac{3}{8}$）由 H. Georgi 与 S. L. Glashow（*Phys. Rev. Lett.* **32**, 438–441, 1974, DOI [10.1103/PhysRevLett.32.438](https://doi.org/10.1103/PhysRevLett.32.438)）提出；利用单圈重整化群方程将紫外 $\sin^2\theta_W = \frac{3}{8}$ 向电弱标度跑动修正的计算由 H. Georgi, H. R. Quinn 与 S. Weinberg（*Phys. Rev. Lett.* **33**, 451–454, 1974, DOI [10.1103/PhysRevLett.33.451](https://doi.org/10.1103/PhysRevLett.33.451)）奠定；将一代 $16$ 分量手性外尔旋量（含 $\nu_R$）整体装入旋量表示的 $\mathrm{SO}(10)$ 大统一模型由 H. Fritzsch 与 P. Minkowski（*Ann. Phys.* **93**, 193–266, 1975, DOI [10.1016/0003-4916(75)90211-0](https://doi.org/10.1016/0003-4916(75)90211-0)）独立建立；
3. **磁单极子、BPST 瞬子、电弱重子数反常与超级神冈质子寿命实验界**：非阿贝尔规范破缺产生的 $\pi_2(G/H) = \mathbb{Z}$ 拓扑磁单极子及早期宇宙单极子过密问题分别出自 G. 't Hooft（*Nucl. Phys. B* **79**, 276–284, 1974）、A. M. Polyakov（*JETP Lett.* **20**, 194–195, 1974）与 J. P. Preskill（*Phys. Rev. Lett.* **43**, 1365–1368, 1979, DOI [10.1103/PhysRevLett.43.1365](https://doi.org/10.1103/PhysRevLett.43.1365)）；四维欧氏杨—米尔斯 $\pi_3(\mathrm{SU}(2)) = \mathbb{Z}$ 自对偶瞬子解（$S_{\mathrm{inst}} = 8\pi^2/g^2$）出自 A. A. Belavin, A. M. Polyakov, A. S. Schwarz 与 Yu. S. Tyupkin（*Phys. Lett. B* **59**, 85–87, 1975, DOI [10.1016/0370-2693(75)90163-X](https://doi.org/10.1016/0370-2693(75)90163-X)）；电弱手征反常选择定则 $\Delta B = \Delta L = N_{\mathrm{gen}}\Delta N_{\mathrm{CS}}$ 与零温瞬子率压低 $\propto e^{-16\pi^2/g_2^2}$ 出自 G. 't Hooft（*Phys. Rev. Lett.* **37**, 8–11, 1976, DOI [10.1103/PhysRevLett.37.8](https://doi.org/10.1103/PhysRevLett.37.8)；*Phys. Rev. D* **14**, 3432–3450, 1976），电弱经典场方程的静态不稳定鞍点解斯法勒龙（sphaleron）出自 F. R. Klinkhamer 与 N. S. Manton（*Phys. Rev. D* **30**, 2212–2220, 1984, DOI [10.1103/PhysRevD.30.2212](https://doi.org/10.1103/PhysRevD.30.2212)），早期宇宙等离子体中反常重子数破坏过程的热速率估计出自 V. A. Kuzmin、V. A. Rubakov 与 M. E. Shaposhnikov（*Phys. Lett. B* **155**, 36–42, 1985, DOI [10.1016/0370-2693(85)91028-7](https://doi.org/10.1016/0370-2693(85)91028-7)）；质子衰变通道 $p \to e^+\pi^0$ 部分寿命下界 $\tau / B(p \to e^+\pi^0) > 2.4 \times 10^{34}\;\mathrm{yr}$（$90\%$ 置信度）由超级神冈合作组 **A. Takenaka et al.**（*Phys. Rev. D* **102**, 112011, 2020, DOI [10.1103/PhysRevD.102.112011](https://doi.org/10.1103/PhysRevD.102.112011)）测定；
4. **几乎交换非交换几何与谱作用量标准模型**：将希格斯场诠释为乘积几何 $M_4 \times F$ 有限内部空间方向上的离散狄拉克算子分量并由谱作用量统一导出杨—米尔斯—希格斯与引力项的框架，由 A. Connes（*J. Math. Phys.* **36**, 6194–6231, 1995, DOI [10.1063/1.531241](https://doi.org/10.1063/1.531241)）及 A. H. Chamseddine 与 A. Connes（*Commun. Math. Phys.* **186**, 731–750, 1997, DOI [10.1007/s002200050126](https://doi.org/10.1007/s002200050126)；含实标量单态修正以匹配 $125\;\mathrm{GeV}$ 希格斯质量的更新见 *J. High Energy Phys.* **2012**(09), 104, 2012, DOI [10.1007/JHEP09(2012)104](https://doi.org/10.1007/JHEP09(2012)104)）发展，该框架在截断标度给出与 $\mathrm{SU}(5)$ 相同的规范耦合关系；
5. **量子真空诱导引力与局域因果视界热力学场方程**：将爱因斯坦—希尔伯特引力诠释为微观量子场涨落对时空度规形变的弹性刚度响应出自 A. D. Sakharov（*Dokl. Akad. Nauk SSSR* **177**, 70–71, 1967；英译 *Sov. Phys. Dokl.* **12**, 1040–1041, 1968）；由局域林德勒视界纠缠熵面积律与克劳修斯关系 $\delta Q = T\,dS$ 导出爱因斯坦场方程出自 T. Jacobson（*Phys. Rev. Lett.* **75**, 1260–1263, 1995, DOI [10.1103/PhysRevLett.75.1260](https://doi.org/10.1103/PhysRevLett.75.1260)）。

:::

我们在下述综合算例中，将任意色维数 $N_c \in \{1 \dots 5\}$ 圆弧迹双曲线唯一交点表、从 $M_Z$ 到 $E_P$ 的单圈温伯格角跑动对账表、跨概念希格斯颤动质量谱以及主频爱因斯坦与电弱瞬子指数审计一次算透：

::: {.example #ex-ch39-af-gut-weinberg-higgs-einstein-audit title="AF-GUT 四联定量对账：色数 N_c=3 唯一双曲线交点、温伯格角 3/8 跑动、希格斯颤动质量谱与主频瞬子审计"}
**手工推导与文献/实验基准核验（配 CODATA 2022 / PDG 2024 数值输入）。** 以下四组显式演算覆盖本节全部核心定量断言：

1. **第一联：$N_c \in \{1, 2, 3, 4, 5\}$ 手征—矢量外尔圆弧迹与温伯格角双曲线唯一交点表**：
   按 [§33.9.2](#sec-ch39-11-2) 公式 $\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2) = \frac{N_c+1}{2}$、$\operatorname{Tr}_{\mathrm{Weyl}}(Y^2)_{\mathrm{anom}} = \frac{(N_c+1)(N_c+2)}{2N_c}$、$\operatorname{Tr}_{\mathrm{Weyl}}(Q^2)_{\mathrm{anom}} = \frac{(N_c+1)^2}{N_c}$、$\frac{g_3^2}{g_2^2} = \frac{N_c+1}{4}$（$N_c = 1$ 列为其代数延拓值）、$\sin^2\theta_W^{\mathrm{(anom)}} = \frac{N_c}{2(N_c+1)}$ 与 $\sin^2\theta_W^{\mathrm{(fixed)}} = \frac{9(N_c+1)}{4(9+5N_c)}$ 逐列核算：

   | 色维数 $N_c$ | 弱迹 $\operatorname{Tr}(T_3^2)$ | 反常超荷迹 $\operatorname{Tr}(Y^2)_{\mathrm{anom}}$ | 反常电荷迹 $\operatorname{Tr}(Q^2)_{\mathrm{anom}}$ | 紫外强弱比 $g_3^2 / g_2^2$ | 反常曲线 $\sin^2\theta_W^{\mathrm{(anom)}}$ | 固定荷曲线 $\sin^2\theta_W^{\mathrm{(fixed)}}$ | 双曲线差 $\Delta\sin^2\theta_W$ |
   | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
   | $1$ | $1$ | $3$ | $4$ | $0.5000$（代数延拓） | $\frac{1}{4} = 0.250000$ | $\frac{9}{28} \approx 0.321429$ | $-\frac{1}{14} \approx -0.071429$ |
   | $2$ | $\frac{3}{2}$ | $3$ | $\frac{9}{2}$ | $0.7500$（奇二重态反常） | $\frac{1}{3} \approx 0.333333$ | $\frac{27}{76} \approx 0.355263$ | $-\frac{5}{228} \approx -0.021930$ |
   | **$3$** | **$2$** | **$\frac{10}{3}$** | **$2\times\frac{8}{3} = \frac{16}{3}$** | **$1.0000$（$k_Y = \frac{5}{3}$ 锁死）** | **$\frac{3}{8} = 0.375000$** | **$\frac{3}{8} = 0.375000$** | **$0.000000$（唯一物理根）** |
   | $4$ | $\frac{5}{2}$ | $\frac{15}{4}$ | $\frac{25}{4}$ | $1.2500$（奇二重态反常） | $\frac{2}{5} = 0.400000$ | $\frac{45}{116} \approx 0.387931$ | $+\frac{7}{580} \approx +0.012069$ |
   | $5$ | $3$ | $\frac{21}{5}$ | $\frac{36}{5}$ | $1.5000$ | $\frac{5}{12} \approx 0.416667$ | $\frac{27}{68} \approx 0.397059$ | $+\frac{1}{51} \approx +0.019608$ |

2. **第二联：从电弱极点 $M_Z$ 到单原胞普朗克极限 $E_P$ 的单圈耦合与温伯格角跑动表**：
   取 PDG 2024 初值 $M_Z = 91.1876\;\mathrm{GeV}$、$\widehat{\alpha}(M_Z)^{-1} = 127.930$、$\sin^2\widehat{\theta}_W(M_Z) = 0.23129$、$\alpha_3(M_Z) = 0.1180$ 及单圈系数 $(b_1, b_2, b_3) = (+\frac{41}{10}, -\frac{19}{6}, -7)$，核算五道特征能标处的逆耦合三元组、有效混合角 $\sin^2\widehat{\theta}_W(\mu) = \frac{\alpha_2^{-1}(\mu)}{\frac{5}{3}\alpha_1^{-1}(\mu) + \alpha_2^{-1}(\mu)}$ 与引力无量纲耦合 $\alpha_G(\mu) = (\mu / E_P)^2$：

   | 能标节点与物理含义 | 能量标度 $\mu\;(\mathrm{GeV})$ | $\log_{10}(\mu/\mathrm{GeV})$ | $(\alpha_1^{-1},\, \alpha_2^{-1},\, \alpha_3^{-1})(\mu)$ | 跑动温伯格角 $\sin^2\widehat{\theta}_W(\mu)$ | 引力耦合 $\alpha_G(\mu) = (\mu/E_P)^2$ |
   | :--- | :---: | :---: | :---: | :---: | :---: |
   | **电弱 $Z$ 共振极点 $M_Z$** | $91.1876$ | $1.96$ | $(59.00,\, 29.59,\, 8.47)$ | **$0.23129$**（PDG 实验基准） | $5.58 \times 10^{-35}$ |
   | **电弱圆弧交汇点 $\mu_{12}$（$\alpha_1 = \alpha_2$）** | $1.014 \times 10^{13}$ | $13.01$ | $(42.41,\, 42.41,\, 36.81)$ | **$\frac{3}{8} = 0.37500$** | $6.90 \times 10^{-13}$ |
   | **超荷—色交汇点 $\mu_{13}$（$\alpha_1 = \alpha_3$）** | $2.41 \times 10^{14}$ | $14.38$ | $(40.34,\, 44.00,\, 40.34)$ | $0.39559$（最小三线差 $\Delta\alpha^{-1} > 3.66$，约 $3.664$） | $3.89 \times 10^{-10}$ |
   | **弱—色交汇点 $\mu_{23}$（$\alpha_2 = \alpha_3$）** | $9.78 \times 10^{16}$ | $16.99$ | $(36.42,\, 47.03,\, 47.03)$ | $0.43655$ | $6.41 \times 10^{-5}$ |
   | **普朗克单原胞极限 $E_P$** | $1.2209 \times 10^{19}$ | $19.09$ | $(33.27,\, 49.46,\, 52.41)$ | $0.47146$ | **$1.0000$**（单胞合流） |

3. **第三联：跨概念希格斯颤动桥（$v \approx 246.22\;\mathrm{GeV},\; v/\sqrt{2} \approx 174.10\;\mathrm{GeV}$）代表粒子账本**：

   | 典型场激发 | 极小圆弧跨概念耦合机制 | 耦合系数或规范组合 | 静止质量（PDG 2024） | 单拍普朗克主频负载比 $m / M_P$ |
   | :--- | :--- | :---: | :---: | :---: |
   | **光子 $\gamma$** | 未破缺 $Q = T_3 + Y$ 纯水平盲平面圆弧（$Q\langle\Phi_H\rangle = 0$） | $e = g_2\sin\theta_W$ | $0$（严格保护，$\beta = 1$） | $0$ |
   | **弱玻色子 $W^\pm,\, Z^0$** | `2 + 1 = 3` 吞并破缺陪集纵向圆弧闭合成普罗卡驻波 | $\frac{1}{2}g_2,\; \frac{1}{2}\sqrt{g_2^2 + g_Y^2}$ | $80.369,\; 91.188\;\mathrm{GeV}/c^2$ | $6.58 \times 10^{-18},\; 7.47 \times 10^{-18}$ |
   | **电子 $e^-$** | $\mathcal{H}_L \leftrightarrow \mathcal{H}_R$ 极弱跨概念汤川颤动折叠 | $y_e \approx 2.935 \times 10^{-6}$ | $0.5110\;\mathrm{MeV}/c^2$ | $4.19 \times 10^{-23}$ |
   | **顶夸克 $t$** | 近满额 $\mathcal{O}(1)$ 跨概念手征颤动锁死 | $y_t \approx 0.9912$ | $172.57\;\mathrm{GeV}/c^2$ | $1.41 \times 10^{-17}$ |
   | **希格斯玻色子 $H^0$** | 跨概念折叠倾角径向模自耦合振荡 | $\lambda = \frac{m_H^2}{2v^2} \approx 0.129$ | $125.20\;\mathrm{GeV}/c^2$ | $1.03 \times 10^{-17}$ |

4. **第四联：主频爱因斯坦勾股分账与电弱瞬子“振幅 vs. 率”二倍指数核对**：

   - 在半径 $r > r_s$ 的静态球对称场外，四支概念场凝聚成的总静止质能 $E = Mc^2$ 施加背景主频负载 $\eta_{\mathrm{info}}(r) = \frac{2GM}{rc^2}$，由 $\nu_\tau^2 + \nu_{\mathrm{arc\text{-}load}}^2 = \nu_0^2$ 给出 $d\tau/dt = \sqrt{1 - 2GM/(rc^2)}$ 及弱场向心驻相折射 $\mathbf{a} = -c^2\nabla\ln(d\tau/dt) \to -(GM/r^2)\hat{\mathbf{r}}$；
   - 对电弱 $\mathrm{SU}(2)_L$ BPST 瞬子，代入 $\alpha_2^{-1}(M_Z) \approx 29.5889$ 得 $S_{\mathrm{inst}} = \frac{8\pi^2}{g_2^2(M_Z)} = 2\pi\alpha_2^{-1}(M_Z) \approx 185.91$：隧穿**振幅**为 $e^{-S_{\mathrm{inst}}} \approx 1.82 \times 10^{-81}$，而零温 $\Delta B = \Delta L = 3$ 玻恩平方**跃迁率**为 $e^{-2 S_{\mathrm{inst}}} = \exp(-16\pi^2/g_2^2) \approx 3.30 \times 10^{-162}$（计入汤川与高能跑动前因子约 $10^{-162\text{–}165}$），二者指数相差精确因子 $2$，且（不计高维算符时）单质子衰变 $\Delta B = 1$ 概率严格为 $0$。

:::

秉承全书始终如一的反数字命理学铁律与认识论契约，我们将极小圆弧场大统一理论（AF-GUT）从“几何统一架构与有理迹锚点”迈向“无自由参数第一性原理定量完备理论”尚待攻克的四道定量高峰，正式立为第三十三章相互作用统一的开放问题：

::: {.problem #prob-ch39-af-gut-threshold-and-proton-stability title="极小圆弧场大统一（AF-GUT）能标阈值闭合、格点手征三代谱与引力连续统标定的开放问题"}
在 [@def-ch39-af-gut-master-connection] 的同心概念场圆弧主联络框架下，不引入事后曲线拟合参数并严格衔接全书三大前沿界碑（[@prob-ch34-past-hypothesis-and-cosmological-constant]、[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-ch34-sm-generations-and-couplings]），能否从第一性原理严格解决以下四项尚未闭合的数学物理定量问题：

1. **离散圆弧重整化阈值闭合 $10^{13}\text{–}10^{17}\;\mathrm{GeV}$ 近交汇三角与希格斯质量标定**：从离散极小圆弧配分函数 $\mathcal{Z}_{\mathrm{AF\text{-}GUT}}$ 严格推算晶格—连续统匹配阈值、高圈规范修正与单胞引力算符贡献，闭合最小标准模型单圈跑动中的逆耦合三角残差（$\Delta\alpha^{-1} > 3.66$，精确差值约 $3.664$，消解无阈值三线 GQW 值 $0.2076$ 与实验值 $\sin^2\widehat{\theta}_W(M_Z) = 0.23129$ 的偏移），并定量导出希格斯自耦合 $\lambda \approx 0.129$（$m_H \approx 125.2\;\mathrm{GeV}/c^2$）与电弱破缺标度 $v / M_P \sim 10^{-17}$；
2. **非微扰四维格点手征外尔实现与三代重数 $N_{\mathrm{gen}} = 3$ 截断**（对接 [@prob-ch34-sm-generations-and-couplings]）：在三维极小圆弧单纯复形与主频时序步进上构造严格规避尼尔森—二宫（Nielsen–Ninomiya）费米子倍增定理的手征 $\mathrm{SU}(2)_L \times \mathrm{U}(1)_Y$ 算子，并由离散拓扑指标或接受窗上同调唯一导出 $N_{\mathrm{gen}} = 3$ 代截断；
3. **三代汤川奇异值谱、混合矩阵与普朗克高维重子算符选择定则**（对接 [@prob-ch34-sm-generations-and-couplings]）：从跨概念圆弧折叠算子 $D_{\mathrm{int}}(\Phi_H)$ 计算跨越五个数量级的费米子汤川耦合矩阵 $(Y_u, Y_d, Y_e)$、CKM/PMNS 混合角与中微子质量机制，并严格判定并列概念场正交性是在全阶精确封禁六维普朗克压低算符 $\frac{c_6}{M_P^2}qqq\ell$（$c_6 \equiv 0$）还是留有 $\tau_p \sim 10^{45}\;\mathrm{yr}$ 量级的超微弱残余信号；
4. **四维洛伦兹自旋-$2$ 引力连续统极限与 $\Lambda_{\mathrm{cos}}\ell_P^2 \sim 10^{-122}$ 非循环导出**（对接 [@prob-ch34-gravity-dynamics-and-coupling] 与 [@prob-ch34-past-hypothesis-and-cosmological-constant]）：从离散雷吉角亏与普适主频 $\nu_0$ 负载严格导出微分同胚协变的无质量螺旋度 $\pm 2$ 引力传播子与牛顿常数 $G_N$ 归一化，并在不预先输入哈勃视界半径 $R_H$ 的前提下非循环地定出真空暗能量符号与 $10^{-122}$ 量级比值？

:::

在探索上述四道开放问题的离散原型时，几组初步数值检验已经给出清醒的反证与约束边界：一方面，在等边雷吉四球（$24$ 与 $28$ 单形）的对比模型上，相对对数权重比 $\Phi_{24}/\Phi_{28}$ 对任意公共正质量谱都受锐界约束，可供检验相对几何权重却仍无法独立标定绝对引力尺度；另一方面，在有限贝伦德球壳（如平方半径 $17$ 的九点壳与平方半径 $867$ 的十九点壳）上结合两圈规范跑动、手征零模陈数与希格斯四次势稳定性的区间核算表明，在单一质量单位 $M_F = M_S$ 假定下，超荷两圈跑动与重标量匹配窗口互相排斥（$\mu/M_F < 288.133$ 与 $\mu_G/M_S > 385.44$ 不可兼得），可见简单的离散壳层启发式并不能自动弥合 $\Delta\alpha^{-1} \approx 3.664$ 残差或同时锁定三代手征谱与希格斯质量——这正说明 [@prob-ch39-af-gut-threshold-and-proton-stability] 的四项定量问题绝非微调可解，而是需要真正第一性原理的离散动力学突破。

最后，我们将 **AF-GUT（极小圆弧场大统一）** 与二十世纪两大传统统一范式——**$\mathrm{SU}(5)/\mathrm{SO}(10)$ 巨型单群矩阵大统一**及 **$10\mathrm{D}/11\mathrm{D}$ 超弦／卡鲁扎—克莱因额外空间维统一**——放在同一张可证伪判据总表上正面交锋：

| 核心物理与认识论维度 | 传统单群矩阵 GUT（$\mathrm{SU}(5) / \mathrm{SO}(10)$） | 额外空间维统一（$5\mathrm{D}$ KK / $10\text{–}11\mathrm{D}$ 弦论） | **极小圆弧场大统一（AF-GUT，本书模型）** |
| :--- | :--- | :--- | :--- |
| **宏观物理空间维数** | 预设 $3+1$ 维光滑闵可夫斯基背景流形 | 假定 $9\text{–}10$ 维物理空间（$6\text{–}7$ 维紧致卷曲） | **严格封顶 $D = 3$ 空间维**（三维概念场封顶原理，模型；见 §32.1） |
| **高维希尔伯特身份** | 夸克与轻子强行并入 $\mathbf{5}^*,\mathbf{10},\mathbf{16}$ 大矩阵列 | 紧致流形卡鲁扎—克莱因谐波无穷态塔 | **并列有界概念场混编账本** $\mathcal{E}_{\mathrm{space}}^{(3)}\oplus\mathcal{E}_Y^{(1)}\oplus\mathcal{E}_{\mathrm{weak}}^{(2)}\oplus\mathcal{E}_{\mathrm{color}}^{(3)}$ |
| **局域规范代数与新玻色子** | $\dim\mathfrak{su}(5)=24$，必含 $12$ 种 $(X,Y)$ 轻子夸克玻色子 | 高维规范/弦激发，伴随无穷阶超重 KK 伴随态与模场 | **纯净 $12$ 维直和** $\mathfrak{u}(1)_Y\oplus\mathfrak{su}(2)_L\oplus\mathfrak{su}(3)_C$，**零 $(X,Y)$、零 KK 塔** |
| **紫外 $\sin^2\theta_W = \frac{3}{8}$ 起源** | 单群生成元嵌进同一 $5\times 5$ 矩阵迹归一 | 依赖特定紧致化流形拓扑、通量与膜相交选择 | **共享外尔账本手征—矢量圆弧迹比** $\frac{2}{2\times(8/3)}=\frac{3}{8}$（唯 $N_c=3$ 双线相交；与左栏是同一等迹归一条件，此处作为公设假定） |
| **质子衰变 $p \to e^+\pi^0$ 判据** | 树图 $(X,Y)$ 媒介，最小 $\mathrm{SU}(5)$ 预言 $\sim 10^{29\text{–}31}\;\mathrm{yr}$（**已排除**） | 模型依赖（六维或五维超对称算符常逼近实验界） | **规范媒介 $\Gamma_{\mathrm{gauge}} \equiv 0$**（契合 Super-K $>2.4\times 10^{34}\;\mathrm{yr}$）；电弱瞬子仅许 $\Delta B\in 3\mathbb{Z}$ |
| **拓扑磁单极子与万有引力** | $\pi_2(G/H)=\mathbb{Z}$ 必产超重磁单极子；**不含引力** | 含引力子弦激发，但受困于约 $10^{500}$ 真空景观欠定 | **$\pi_2(S^3)=0$ 零大统一磁单极子**；胞间 $N\ge 5$ 雷吉角亏与主频 $\nu_0$ 同源收口引力（开放目标） |

::: {.viz src="af-gut-arc-field-unification-sandbox" preset="afgut-ledger-split-vs-unify" height="500"}
拉动琥珀色账本收拢读头，在“四栏并列概念账本展开态”（青色 $F_{\mathrm{pos}}$、银白色 $\mathrm{U}(1)_Y$、紫色 $\mathrm{SU}(2)_L$、蓝色 $\mathrm{SU}(3)_C$ 各守正交分块边界，零 $(X, Y)$ 质子衰变、$\pi_2(S^3) = 0$ 零大统一磁单极子）与“紫外单枚极小圆弧体 $\Delta\mathcal{T}_\epsilon$ 同心四壳合一态”之间连续过渡，直观对比极小圆弧大统一与单群矩阵及高维额外空间路线的可证伪判据（对照文献基准、耦合与拓扑实算、连续收拢模型与抽屉内四项开放问题）。
:::

---

**从万力同弧迈向均匀本体海与观测切面：推开本章收官节之门。** 至此，我们在 [§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md) 的三维概念场封顶原理与本章 [§33.1](ch34-s13-point-volume-octave.md#sec-ch34-point-volume-octave-and-particle-field)–[§33.8](ch39-s09-unified-arc-forces-and-planck-convergence.md) 的八度概念塔、定量护栏、普适比较主频 $\nu_0$ 钟慢与万力归弧之上，正式立起了**极小圆弧场大统一理论（AF-GUT）**的相互作用峰顶——让电磁、弱、强与万有引力连同希格斯手征颤动质量机制，全部还原为并列有界概念场上的同心极小圆弧，并在内核形式化锚点、经典文献与手算推导、本书模型综合与 [@prob-ch39-af-gut-threshold-and-proton-stability] 四道开放界碑之间划出澄澈边界。

然而，站在这座四力同源的山脊上放眼整座宇宙，第八部收官的最后一道宇宙学追问正迎面涌来：**既然宇宙每一个格点都同心叠放着完全相同的有界三维概念场丛，为什么我们抬头看见的星空不是一片平权无反差的均匀相干海，而是分化出了定域粒子、星系长城、星际巨洞与神秘暗晕？** 让我们紧接着步入本章暨第八部收官节 [§33.10 均匀各向同性三维场本体与观察者观测切面显影](ch39-s12-uniform-field-and-observer-slice.md#sec-ch39-uniform-field-and-observer-slice)，看清哈尔全单态本体与佩奇—伍特斯莫尔观测切面如何为第九部的多观察者互照与第十部 [§38.5](ch39-s13-single-cosmic-field-and-indra-net.md#sec-ch39-single-cosmic-field-and-indra-net) 的**因陀罗网**铺开壮阔底色。

::: {.viz src="af-gut-arc-field-unification-sandbox" height="640"}
完整交互实验室（`AFGUT//UNIFY`）：自由切换五张递进实验卡并联动琥珀色能标 $\mu$、跨概念希格斯桥 $\tilde{\Phi}_H$ 与账本收拢读头，同台贯通 $\Delta\mathcal{T}_\epsilon$ 四片同心圆弧场壳、$N_c = 3$ 温伯格角 $\frac{3}{8}$ 双曲线唯一交点与单圈跑动、手征颤动质量桥、主频 $\nu_0$ 爱因斯坦勾股天平及单胞连续收拢，全面对照内核冻结锚点、经典文献基准、定量实算与抽屉内四道开放界碑。
:::

### 33.9.5 扩展形式化基准参考：四维规范统一、单极子、手征破缺、强 CP 与有限谱三元组 {#sec-ch39-11-5}

为保持本节物理主线的连贯节奏，下文集中归档与 [§33.9.2](#sec-ch39-11-2)–[§33.9.3](#sec-ch39-11-3) 相互对照的十组四维经典大统一与规范破缺 Lean 4 形式化基准定理（完整证明均由 Lean 内核检查）。定理之外另有两点补充（手工推导）：[@thm-ch39-pati-salam-unification-and-so10-cover-4d] 中同态的像恰为 $\mathrm{SO}(6)\times\mathrm{SO}(4)$，故 $\mathrm{SU}(4)_C \times \mathrm{SU}(2)_L \times \mathrm{SU}(2)_R$ 是它的四重覆盖（核有限，两侧维数同为 $21$，而 $\mathrm{SO}(6)\times\mathrm{SO}(4)$ 连通）；[@thm-ch39-qcd-chiral-gmor-abj-skyrme-4d] 中的陪集空间 $(\mathrm{SU}(2)_L\times\mathrm{SU}(2)_R)/\mathrm{SU}(2)_V$ 同胚于 $\mathrm{SU}(2) \cong S^3$（紧空间到豪斯多夫空间的连续双射是同胚）。

::: {.theorem #thm-ch39-gut-one-loop-rg-and-weyl-traces-4d title="四维单圈规范重整化群渐近自由、任意色数与 15 态外尔迹 N_c = 3 唯一选色、sin²θ_W = 3/8 及 SM/MSSM 三线交汇判据" lean="D5/S3/Quantum/Gauge/GaugeUnificationRG4D.asymptotic_freedom_iff, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.qcd_asymptotic_freedom_iff, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.qcd_six_flavors_beta, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.rgInvCoupling_hasDerivAt, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.rg_asymptotic_freedom_limit, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.rg_zero_scale_iff, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.rg_zero_scale_unique, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.rg_confinement_scale_lt, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.rg_landau_pole_gt, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.weylT3SqTrace_eq, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.weylColorSqTrace_eq, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.color_weak_unification_iff_three, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.weylT3YTrace_eq_zero, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.weylYSqTraceAnom_eq, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.weyl_pythagoras, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.weylQSqTraceAnom_eq, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.gut_hypercharge_norm_anom, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.gut_hypercharge_norm_three, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.gut_weinberg_anom, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.gut_weinberg_three_eighths, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.weinberg_anom_sub_fixed, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.weinberg_curves_cross_iff_three, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.sm15_trace_T3_sq, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.sm15_trace_Y_sq, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.sm15_trace_Q_sq, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.sm15_trace_T3_Y, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.sm15_trace_Y, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.sm15_trace_Y_cube, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.sm_beta_standard_values, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.sm_beta_diff_independent_of_ng, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.three_coupling_unification_iff, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.sm_B_ratio_eq, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.mssm_B_ratio_eq, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.sm_B_ratio_lt_mssm, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.gut_weinberg_running_formula, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.gut_weinberg_at_unification, D5/S3/Quantum/Gauge/GaugeUnificationRG4D.gut_weinberg_running_offset"}

1. **单圈渐近自由与 RG 流**：$\mathrm{SU}(N)$ 耦合 $n_f$ 狄拉克费米子与 $n_s$ 复标量满足 $b_0 > 0 \iff 4n_f + n_s < 22N$（纯 QCD 即 $n_f \le 16$，六味 $b_0 = 7$）；逆耦合流 $\alpha^{-1}(\mu) = a_0 + \frac{b_0}{2\pi}\ln(\mu/\mu_0)$ 存在唯一零点标度 $\Lambda = \mu_0 e^{-2\pi a_0/b_0}$（$b_0 > 0$ 为红外禁闭标度，$b_0 < 0$ 为紫外朗道极点）。
2. **$N_c$ 色与 $15$ 态外尔迹及 $N_c = 3$ 唯一交点**：$\operatorname{Tr}(T_3^2) = \frac{N_c+1}{2}$、$\operatorname{Tr}((T_c^a)^2) = 2$（相等当且仅当 $N_c = 3$）、$\operatorname{Tr}(Q^2) = \frac{(N_c+1)^2}{N_c}$；反常曲线与固定荷曲线差为 $\frac{N_c^2 - 9}{4(N_c+1)(9+5N_c)}$，唯一相交于 $N_c = 3$（$k_Y = \frac{5}{3}$、$\sin^2\theta_W = \frac{3}{8}$），并与 $15$ 态枚举全部一致。
3. **三线交汇比与 GQW 跑动**：标准模型单圈斜率差独立于世代数 $n_g$，三线交汇比满足最小标准模型 $\frac{115}{218} < \frac{5}{7}$（MSSM），且温伯格角精确满足 $\sin^2\theta_W(\mu) - \frac{3}{8} = \frac{5}{16\pi}\alpha_{\mathrm{em}}(\mu)(b_2 - b_1)\ln(\mu/\mu_{\mathrm{GUT}})$。
:::

::: {.theorem #thm-ch39-su5-so10-grand-unification-4d title="四维 Georgi–Glashow SU(5) 嵌入、24 伴随五块不可约分解、5̄⊕10 反常相消与 SO(10) 16 旋量统一" lean="D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_embedding_traceless_hermitian, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_sm_blocks_commute, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_trace_normalization, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_electric_charge_traceless, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_weinberg_angle_from_trace, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_adjoint_decomposition, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_adjoint_dimensions, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_adjoint_block_action, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_sm_embedding_injective, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_adjoint_blocks_irreducible, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_adjoint_hypercharge_eigenvalues, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_leptoquark_electric_charges, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_exterior_product_rule, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_fermion_weight_actions, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_bar5_plus_10_dim, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_bar5_plus_10_matches_sm_hypercharges, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.suN_antisym_cubic_anomaly, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_cubic_anomaly_cancellation, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_b_minus_l_conserved, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_to_so10_injective, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.so10_su5_fermion_branching, D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.so10_su5_b_minus_l_compatibility"}

1. **$\mathrm{SU}(5)$ 块嵌入与 $\mathbf{24}$ 伴随分解**：$\mathfrak{su}(3)_C \oplus \mathfrak{su}(2)_L \oplus \mathfrak{u}(1)_Y \hookrightarrow \mathfrak{su}(5)$ 单射并锁定 $k_1 = \frac{5}{3}$、$\operatorname{Tr}(Q) = 0$ 与 $\sin^2\theta_W = \frac{3}{8}$；$\mathbf{24}$ 唯一不可约分解为 $(\mathbf{8},\mathbf{1})_0 \oplus (\mathbf{1},\mathbf{3})_0 \oplus (\mathbf{1},\mathbf{1})_0 \oplus (\mathbf{3},\mathbf{2})_{-5/6} \oplus (\bar{\mathbf{3}},\mathbf{2})_{+5/6}$，$(X, Y)$ 轻子夸克电荷为 $\mp\frac{4}{3}, \mp\frac{1}{3}$。
2. **$\bar{\mathbf{5}}\oplus\mathbf{10}$ 反常抵消与 $\mathrm{SO}(10)$ $\mathbf{16}_+$ 分支**：$\bar{\mathbf{5}}\oplus\Lambda^2\mathbf{5}$ 与 $15$ 态标准模型逐态匹配，由 $\mathcal{A}(\Lambda^2\mathbf{N}) = N - 4$ 在 $N = 5$ 精确抵消三次反常并守恒 $B - L$；单射实化 $\mathrm{SU}(5) \hookrightarrow \mathrm{SO}(10)$ 下正手征旋量精确分支为 $\mathbf{16}_+ = \mathbf{1}_{+5}(\nu_R^c) \oplus \mathbf{10}_{+1} \oplus \bar{\mathbf{5}}_{-3}$（下标 $X$ 满足 $B - L = \frac{1}{5}(X + 4Y)$）。
:::

::: {.theorem #thm-ch39-pati-salam-unification-and-so10-cover-4d title="四维 Pati–Salam SU(4)_C×SU(2)_L×SU(2)_R 大统一、15 伴随不可约分解、16 态自动反常相消与 SO(6)×SO(4)↪SO(10) 四元核与忠实商嵌入" lean="D5/S3/Quantum/Gauge/PatiSalamUnification4D.su4_bMinusL_traceless_and_norm, D5/S3/Quantum/Gauge/PatiSalamUnification4D.su4_adjoint_decomposition, D5/S3/Quantum/Gauge/PatiSalamUnification4D.su4_sm_subalgebra_commute, D5/S3/Quantum/Gauge/PatiSalamUnification4D.su4_sm_embedding, D5/S3/Quantum/Gauge/PatiSalamUnification4D.su4_adjoint_leptoquark_bMinusL, D5/S3/Quantum/Gauge/PatiSalamUnification4D.su4_adjoint_blocks_irreducible, D5/S3/Quantum/Gauge/PatiSalamUnification4D.ps16_left_right_dims, D5/S3/Quantum/Gauge/PatiSalamUnification4D.ps16_anomalies_vanish, D5/S3/Quantum/Gauge/PatiSalamUnification4D.ps16_traces_and_gut_matching, D5/S3/Quantum/Gauge/PatiSalamUnification4D.ps16_matches_so10_spinor16, D5/S3/Quantum/Gauge/PatiSalamUnification4D.so6SO4ToSO10_injective, D5/S3/Quantum/Gauge/PatiSalamUnification4D.patiSalamToSO10_hom, D5/S3/Quantum/Gauge/PatiSalamUnification4D.patiSalamToSO10_special_orthogonal, D5/S3/Quantum/Gauge/PatiSalamUnification4D.patiSalamToSO10_kernel, D5/S3/Quantum/Gauge/PatiSalamUnification4D.patiSalamQuotientToSO10_injective"}

1. **$\mathfrak{su}(4)_C$ 分解与十六态反常全消**：$\mathbf{15} = \mathbf{8}_0 \oplus \mathbf{1}_0 \oplus \mathbf{3}_{+4/3} \oplus \bar{\mathbf{3}}_{-4/3}$ 四块不可约；$(\mathbf{4},\mathbf{2},\mathbf{1})\oplus(\bar{\mathbf{4}},\mathbf{1},\mathbf{2})$ 令全部 $11$ 项规范与引力反常归零，满足 $\alpha_1^{-1} = \frac{3}{5}\alpha_{2R}^{-1} + \frac{2}{5}\alpha_{4C}^{-1}$ 并与 [@thm-ch39-su5-so10-grand-unification-4d] 的 $\mathbf{16}_+$ 逐态双射。
2. **构造性 $\mathrm{SO}(6)\times\mathrm{SO}(4) \hookrightarrow \mathrm{SO}(10)$ 与四元核**：$\mathrm{SU}(4)_C \times \mathrm{SU}(2)_L \times \mathrm{SU}(2)_R \to \mathrm{SO}(10)$ 以四元中心 $\{(\pm I_4, \varepsilon I_2, \varepsilon I_2)\}$ 为核，诱导忠实商嵌入 $G_{\mathrm{PS}} / \mathbb{Z}_2^2 \hookrightarrow \mathrm{SO}(10)$。
:::

::: {.theorem #thm-ch39-e6-72roots-trinification-and-freudenthal-cubic-4d title="四维例外大统一 E₆ 七十二根系（dim 78, det C = 3）、27 = 16⊕10⊕1 全反常相消、三化 SU(3)³⋊ℤ₃ 双射与 Freudenthal 三次汤川不变量" lean="D5/S3/Quantum/Gauge/E6TrinificationUnification4D.state_card, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.spinor_sm_bridge, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.spinor_occupation_bridge, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.linear_traces, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.trace_pairing, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.pairwise_orthogonality, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.quadratic_traces, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.weinberg_trace_ratio, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.universal_abelian_cubic, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.mixed_abelian_cubic, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.color_content, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.color_anomalies, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.trinification_weights, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.trinification_extra_charges, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.trinification_color, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.e6Roots_card, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.e6Roots_in_rank6_subspace, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.e6_lie_algebra_dimension, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.e6Roots_simply_laced, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.e6Roots_crystallographic_inner_products, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.e6Roots_weyl_reflection_closed, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.e6_dynkin_simple_roots, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.e6_root_span, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.trinification_diagonal_generators, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.trinif_dimension, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.trinif_cyclic_equivariance, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.trinif_action_kernel, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.trinif_cartan_cubic_anomaly, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.freudenthalCubic_sl3_cubed_invariant, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.freudenthalCubic_z3_cyclic_invariant, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.freudenthalCubic_homogeneous_degree_3, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.trinif_cubic_stabilizer, D5/S3/Quantum/Gauge/E6TrinificationUnification4D.freudenthalCubic_contains_sm_yukawa"}

1. **$E_6$ 七十二根系与 $\mathbf{27}$ 全反常相消**：在六维超平面 $H_6 \subset \mathbb{R}^8$ 内构造 $72$ 枚单链根（$\dim E_6 = 78$、$\det C_{E_6} = 3$、外尔反射封闭）；$\mathbf{27} = \mathbf{16}_{+1} \oplus \mathbf{10}_{-2} \oplus \mathbf{1}_{+4}$ 满足四阿贝尔荷两两正交、$\sin^2\theta_W = \frac{3}{8}$ 及全部三次与色反常归零。
2. **三化双射与 Freudenthal 三次不变量**：$\mathbf{27}$ 保荷保色双射至 $(\mathbf{3},\bar{\mathbf{3}},\mathbf{1}) \oplus (\mathbf{1},\mathbf{3},\bar{\mathbf{3}}) \oplus (\bar{\mathbf{3}},\mathbf{1},\mathbf{3})$（核为 $\mathbb{Z}_3$）；三次多项式 $I_3(Q, L, Q^c) = \det Q + \det L + \det Q^c - \operatorname{Tr}(Q L Q^c)$ 在 $\mathrm{SL}(3, \mathbb{C})^3 \rtimes \mathbb{Z}_3$ 下严格不变并包含全部标准模型夸克与轻子汤川项。
:::

::: {.theorem #thm-ch39-e8-240roots-and-three-generations-branching-4d title="例外大统一 E₈ 二百四十根单模体系（dim 248, det C = 1）与精确根级三代分支 248 = (78,1) ⊕ (1,8) ⊕ (27,3) ⊕ (27̄,3̄)" lean="D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e8Roots_card, D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e8_lie_algebra_dimension, D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e8Roots_simply_laced, D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e8Roots_crystallographic_inner_products, D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e8Roots_weyl_reflection_closed, D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e8_dynkin_simple_roots, D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e6_and_a2_subsystems_in_e8, D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e8_e6_x_su3_branching_248, D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e8_family_weight_fibers, D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e8_e6_generation_weights, D5/S3/Quantum/Gauge/E8RootSystemUnification4D.e8_family_root_steps"}
$112$ 枚 $D_8$ 整数根与 $128$ 枚半整数旋量根构成 $240$ 枚单链 $E_8$ 根（$\dim E_8 = 248$、$\det C_{E_8} = 1$、外尔封闭）；在正交子系 $E_6 \times \mathrm{SU}(3)_F$ 下无重无漏地分解为 $240 = 72 + 6 + 81 + 81$（$248 = 78 + 8 + 81 + 81$），其中三支 $27$-根代纤维逐态保权双射至 [@thm-ch39-e6-72roots-trinification-and-freudenthal-cubic-4d] 的 $\mathbf{27}$（$16 + 10 + 1$）并由两枚 $A_2$ 单根相接。
:::

::: {.theorem #thm-ch39-bps-monopole-dsz-and-sl2z-sduality-4d title="四维 Bogomolny 双子下界、Prasad–Sommerfield 精确磁单极子质量 4πv/g、DSZ 量子化与 SL(2,ℤ) 强弱 S-对偶" lean="D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.bogomolny_dyon_completion, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.bogomolny_dyon_lower_bound, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.bogomolny_dyon_saturation_iff, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.bogomolny_monopole_bound, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.ps_solves_bogomolny_ode, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.ps_radial_energy_exact_deriv, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.ps_total_deriv, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.ps_origin_and_infinity_limits, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.ps_monopole_exact_mass, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.dsz_half_integer_angMom_iff, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.dirac_charge_quantization, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.sl2z_charge_action, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.dsz_pairing_sl2z_invariant, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.sl2z_preserves_upper_half_plane, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.bpsDyonMass_sl2z_invariant, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.bpsDyonMass_S_duality, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.bpsDyonMass_T_duality, D5/S3/Quantum/Gauge/BPSMonopoleDiracQuant4D.sl2z_weak_strong_coupling"}

1. **Bogomolny 界与 Prasad–Sommerfield 精确解**：能量密度满足 $\mathcal{E} \ge \sqrt{(E \cdot D\Phi)^2 + (B \cdot D\Phi)^2}$ 及其饱和充要判据；径向轮廓 $K(u) = u/\sinh u$、$H(u) = u\coth u - 1$ 严格求解一阶 Bogomolny 方程组，勒贝格积分给出精确磁单极子质量 $M_{\mathrm{PS}} = 4\pi v/g$。
2. **DSZ 量子化与 $\mathrm{SL}(2, \mathbb{Z})$ S-对偶**：半整数电磁角动量等价于 $q_1 g_2 - q_2 g_1 \in 2\pi\mathbb{Z}$；$\mathrm{SL}(2, \mathbb{Z})$ 莫比乌斯作用严格保持 DSZ 配对与 BPS 双子质谱 $M_{\mathrm{BPS}} = v|n_E + n_M\tau|/\sqrt{\operatorname{Im}\tau}$（含 $S, T$ 对偶与强弱反演 $g \mapsto 4\pi/g$）。
:::

::: {.theorem #thm-ch39-qcd-chiral-gmor-abj-skyrme-4d title="四维 QCD 手征破缺 SU(2)_L×SU(2)_R → SU(2)_V、精确矩阵指数 π 场、GMOR 质量、ABJ 色数检验与 Skyrme–Derrick 稳定化" lean="D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.chiral_vacuum_stabilizer_iff, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.chiral_orbit_transitive, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.chiralField_mem_su2, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.chiralField_zero, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.chiralField_eq_exp, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.chiral_kinetic_quadratic_normalization, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.chiralPotential_global_min_at_one, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.gmor_exact_hessian, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.gmor_pion_mass_relation, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.abj_anomaly_free_general_Nc, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.abj_fixed_charges_color_test, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.faddeev_bogomolny_skyrme_bound, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.faddeev_bogomolny_saturation_iff, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.derrick_no_pure_sigma_soliton, D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.derrick_skyrme_virial_minimum"}

1. **手征陪集与 GMOR 关系**：手征群 $\mathrm{SU}(2)_L\times\mathrm{SU}(2)_R$ 在 $\mathrm{SU}(2)$ 上作用可迁，真空 $I_2$ 的稳定子恰为 $\mathrm{SU}(2)_V$；$U(\pi) = \exp(\frac{i}{f_\pi}\pi\cdot\sigma)$ 具典范动能，夸克质量势于 $U = I_2$ 取唯一全局极小并导出精确 GMOR 关系 $m_\pi^2 f_\pi^2 = (m_u + m_d)B_0 f_\pi^2$。
2. **ABJ 色数检验与 Skyrme–Derrick 稳定化**：固定夸克电荷下 ABJ 迹 $N_c(Q_u^2 - Q_d^2) = N_c/3$ 使 $N_c = 3$ 宽度为无色的 $9$ 倍；Faddeev–Bogomolny 界 $6|\lambda_1\lambda_2\lambda_3| \le \sum\lambda_i^2 + \sum_{i<j}\lambda_i^2\lambda_j^2$ 与四阶 Skyrme 项的维里极小 $2\sqrt{E_2 E_4}$ 克服纯西格玛模型的 Derrick 塌缩。
:::

::: {.theorem #thm-ch39-strong-cp-theta-vacuum-and-pq-axion-4d title="四维强 CP 问题、QCD θ-真空精确极小能、Vafa–Witten 与 Dashen 尖点、拓扑磁化率与 Peccei–Quinn 轴子质量/四次吸引自耦合" lean="D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.thetaChiralPotential_zero_eq_chiralPotential, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.thetaBar_chiral_rotation_invariant, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.thetaChiralPotential_ge_qcdThetaEnergy, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.qcdThetaEnergy_attained_on_diagonal_su2, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.massless_quark_theta_unobservable, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.vafa_witten_cp_conserving_minimum, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.qcdThetaEnergy_periodic_and_even, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.dashen_degenerate_cusp_and_spontaneous_cp_breaking, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.nondegenerate_smooth_at_pi, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.qcd_topological_susceptibility_exact, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.peccei_quinn_relaxation_and_axion_mass, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.axion_quartic_self_coupling_exact_and_attractive, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.instanton_dilute_gas_bridge, D5/S3/Quantum/Gauge/StrongCPAxionThetaVacuum4D.domain_wall_vacuum_count_and_fa_invariance"}
$\bar\theta = \theta + \arg\det M_q$ 在轴矢手征旋转下不变，$\mathrm{SU}(2)$ 上精确真空极小能 $V_{\min}(\bar\theta) = -B_0 f_\pi^2 \sqrt{m_u^2 + m_d^2 + 2m_u m_d\cos\bar\theta}$ 在 $m_u = 0$ 时独立于 $\bar\theta$、对 $m_u, m_d > 0$ 于 $\bar\theta \in 2\pi\mathbb{Z}$ 取 CP 守恒全局极小（Vafa–Witten），并于 $m_u = m_d$、$\bar\theta = \pi$ 呈现 Dashen 不可微尖点与自发 CP 破缺；二/四阶导数导出精确拓扑磁化率 $\chi_{\mathrm{top}} = \frac{m_u m_d}{(m_u + m_d)^2}m_\pi^2 f_\pi^2$、Weinberg–Wilczek 轴子质量 $m_a^2 f_a^2 = \chi_{\mathrm{top}}$、严格吸引四次耦合 $\lambda_a < 0$、BPST 稀薄瞬子气体桥接与 $N_{\mathrm{DW}}$ 畴壁不变性。
:::

::: {.theorem #thm-ch39-electroweak-higgs-ssb-and-custodial-rho-4d title="四维电弱希格斯自发对称破缺、精确无质量光子、W/Z 质量、树图护卫对称性 ρ = 1 与三戈德斯通谱" lean="D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.higgsPotential_nonneg, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.higgsPotential_eq_zero_iff, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.higgsPotential_vacuum_zero, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.higgs_vacuum_stabilizer_iff, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.higgs_group_stabilizer_iff, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.gaugeDerivative_eq_generator_action, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.ew_mass_quadratic_form, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.ew_neutral_rotation_orthogonal, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.ew_mass_diagonalized, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.ew_gauge_mass_matrix, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.ew_W_mass_sq, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.ew_photon_massless, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.ew_Z_mass_sq, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.ew_mass_order, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.ew_custodial_rho_eq_one, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.ew_electric_charge_relations, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.higgs_fluctuation_expansion, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.higgs_fluctuation_homogeneous_terms, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.higgs_hessian_diagonal, D5/S3/Quantum/Gauge/ElectroweakHiggsMechanism4D.higgs_hessian_spectrum"}
在复希格斯二重态墨西哥帽势 $V(\Phi) = \lambda(\|\Phi\|^2 - v^2/2)^2$ 的真空 $\Phi_0 = (0, v/\sqrt{2})^\top$ 处，李代数与满群稳定子精确为未破缺电磁群 $\mathrm{U}(1)_{\mathrm{em}}$；$4\times 4$ 规范质量平方矩阵经正交中性旋转对角化，给出精确零质量光子、$0 < M_W^2 = \frac{1}{4}g^2 v^2 < M_Z^2 = \frac{1}{4}(g^2 + g'^2)v^2$、树图护卫对称性 $\rho = \frac{M_W^2}{M_Z^2\cos^2\theta_W} = 1$ 与 $e^{-2} = g^{-2} + g'^{-2}$，且势能 Hessian 谱精确给出一枚径向希格斯模（$m_H^2 = 2\lambda v^2$）与三枚无质量戈德斯通模。
:::

::: {.theorem #thm-ch39-finite-spectral-triple-sm title="单代标准模型 KO-6 有限实谱三元组粒子分块相位与希格斯内涨落单射性补充" lean="D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.lift_particle_phase, D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.higgsForm_injective"}
承接 [§33.2](ch34-s14-lorentz-and-standard-model-octave.md) [@thm-ch34-connes-chamseddine-finite-spectral-triple] 已形式化的单代 $\mathrm{KO}$-$6$ 有限实谱三元组、$\mathbb{Z}/6\mathbb{Z}$ 覆叠核、超荷反常相消与四次谱作用量破缺阈值，补充两项显式结构刻画：幺模覆叠元在粒子分块上按精确相位块 $\operatorname{diag}(1, t^{-6})$、$\operatorname{diag}(t^4, t^{-2})\otimes\bar{g}$、$t^{-3}\operatorname{quatMatrix}(q)$ 与 $t\,\operatorname{quatMatrix}(q)\otimes\bar{g}$ 作用；且只要汤川四元组 $(y_\nu, y_e, y_u, y_d)$ 至少有一项非零，四元数希格斯一形式映射严格单射。
:::
