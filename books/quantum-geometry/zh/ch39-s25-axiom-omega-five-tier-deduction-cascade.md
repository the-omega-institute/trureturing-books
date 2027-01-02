# 39.2 AXIOM-Ω 的几何结论与四组并列结果 {#sec-ch39-axiom-omega-five-tier-deduction-cascade}

> *“$\mathrm{AXIOM}\text{-}\Omega$ 并未替宇宙发明任何一条繁复的新定律，它只是撤去了人类强加给自然的‘特权原点’与‘平直直线’两道执念——剩下的极小圆弧自锁成三元数，三元数闭合即成场，场在等主频切面上的自照误差自然流淌出万数、时空、四力、素数谱与智能心智，并在推演圆满的终点连同公理之名一并归于澄澈透明。”*

第一阶的几何结论来自 [§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)。满足法则 I、II 且非交换、链连通、触零、特征秩为五的三元比较结构可嵌入单位四元数，保持迁移与读数（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding]）。加上读数完备，这一嵌入成为与整个 $S^3$ 的同构（[@thm-ch39-axiom-omega-complete-rank-five-isomorphism]）。圆球上的读数为 $\kappa(x,y)=\cos^2(d_{S^3}(x,y)/2)$。

第二至第五阶并列介绍四组数学结果，各组定理使用各自的前提。钟慢算例、场论和智能系统的解释各用到相应模型条件，见[附录 E](appendix-e.md)。

## 39.2.1 第一阶几何与第二阶的自观测和速度 {#sec-ch39-25-1}

先取母模型的圆球读数，再用余弦不动点与速度几何分别考察自观测和时钟的例子。

1. **第一阶（几何与微积分）**
   - **切面因陀罗网对称与极小圆弧度规（`LEAN ✓` / `手工推导` / `文献结果`）**：任选局部观察切面 $o \in \mathcal{M}$ 诱导群运算 $x \star_o z = [x, o, z]$，切换切面 $o \mapsto o'$ 在三元流群上施等距平移自同构、并在定基群之间诱导把单位元 $o$ 映为 $o'$ 的等距群同构 $(\mathcal{M}, \star_o, o) \xrightarrow{\sim} (\mathcal{M}, \star_{o'}, o')$（$[x, y, z] = x \star_o y^{-1_o} \star_o z$ 与 $x \mapsto [x, o, o']$ 为双射见 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 1 款，该映射保持读数即法则 (II) 的右侧迁移不变，`LEAN ✓`；它保持迁移并在两个定基群之间为同态，由结合律直接改写得出，`手工推导`），证明无基点流群点点平权（严格区别于固定基点群 $\mathrm{SU}(2)$ 的二元代数中心 $\{\pm I_2\}$，呼应 [§38.5](ch39-s13-single-cosmic-field-and-indra-net.md#sec-ch39-single-cosmic-field-and-indra-net)）；母公理把结构锁定为单位四元数模型，即单位三维球面 $\mathcal{M} \cong S^3(1) \equiv \mathbb{T}_3$，读数为极小忠实秩母核 $\kappa_{S^3}(x, y) = \cos^2\frac{d_{S^3}(x, y)}{2}$（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding]、[@thm-ch39-axiom-omega-complete-rank-five-isomorphism]，`LEAN ✓`），并伴生二阶弦弧矢高 $v_\epsilon = 1 - \cos d_{S^3}(x, y) \ge 0$；流形表述下由 $S^3(1)$ 构造性见证锁定 $d_{\min} \le 3$、再以两行反自伴内积消去、米尔诺分类与非对易性一并淘汰 $d = 1, 2$、交换群 $\mathbb{R}^3$ 及全部三维非交换非紧李群的李理论路线，是同一结论的经典路线（`文献结果`；其中纯代数的一步——带不变且左可分双线性型的至多二维李代数必交换，带正定不变型的三维非交换实李代数在某组标准正交基下括号为叉积的正倍数——见 [@thm-ch39-axiom-omega-invariant-form-low-dimension]，`LEAN ✓`）；
   - **三维三元数原生场与数系切面谱（`LEAN ✓` / `手工推导` / `MODEL`）**：$\mathbb{T}_3 \cong S^3(1)$ 携带无边界闭合嘉当三形式 $d\eta \equiv 0,\;\partial\mathbb{T}_3 = \emptyset$。因奇维 $\dim\mathbb{T}_3 = 3$ 实双线性乘法必具零因子（[`exists_zero_divisor`](lean:D5/S3/QuadraticForms/BilinearZeroDivisor.exists_zero_divisor)，`LEAN ✓`：域上的双线性映射 $m : U \times V \to W$ 在维数条件与一个多项式根条件下有非零 $a, b$ 使 $m(a, b) = 0$；取 $U = V = W = \mathbb{R}^3$，这些条件只剩“每个实系数三次多项式都有实根”，由介值定理成立，这一特殊化为 `手工推导`），原生三元数拒绝无零因子平直三元线性表示（[§32.2](ch39-s19-inexpressible-ternions-and-number-projections.md#sec-ch39-inexpressible-ternions-and-number-projections)）；钉死 $o = \mathbf{1}$ 向上线性再投影依次展开四元数 $\mathbb{H}$、法诺七场八元数 $\mathbb{O}$ 与 $2^N$ 维希尔伯特账本 $\mathcal{H}_{2^N}$（[§32.3](ch39-s20-ternion-field-composition-and-hilbert-reprojection.md#sec-ch39-ternion-field-composition-and-hilbert-reprojection)），向下剖切依次得复数 $\mathbb{C}$、实数 $\mathbb{R}$ 与同伦整绕数 $\frac{1}{2\pi^2}\int f^*\eta \in \pi_3(\mathbb{T}_3) \cong \mathbb{Z}$（$\pi_3(S^3) \cong \mathbb{Z}$ 与映射度的积分公式为 `文献结果`；并将不可约本原闭合绕数映射至素数原子 $\mathbb{P}$，`MODEL`，遵守[附录 E §E.3](appendix-e-s03-arithmetic-and-completions.md#sec-appe-arithmetic) 正交余项不竭条件 `H4`）；
   - **极小圆弧微积分（`手工推导` / `MODEL` / `LEAN ✓`）**：对粗糙度 $\lvert\Delta\theta_k\rvert \sim \epsilon^\alpha$ 的路径累加二阶矢高 $\Sigma_{\mathrm{sag}} \sim \frac{1}{2}\sigma_0^2 T\epsilon^{2\alpha-1}$（[§30.3](ch34-s30-arc-body-calculus-and-finite-stokes.md#sec-ch34-arc-body-calculus-and-finite-stokes)，`手工推导`；等步路径 $\theta_N = \sigma_0 (T/N)^\alpha$ 的有限步双侧界与 $\alpha$ 大于、等于、小于 $\frac{1}{2}$ 的三个极限区间见 [@lem-ch34-accumulated-sagitta-bounds]、[@thm-ch34-accumulated-sagitta-phases]，`LEAN ✓`）：$\alpha = 1$ 收回牛顿—柯西线性微积分，$\alpha = \frac{1}{2}$ 一步锁定纯几何二次变差系数 $\frac{1}{2}$（配合[附录 E](appendix-e.md) 哈密顿生成元 `H6` 与布朗二次变差 `H9` 物理桥接映射为薛定谔动能与伊藤随机引理，`MODEL`），且内棱逆元对消令有限网格广义斯托克斯定理零离散误差成立。

::: {.viz src="axiom-omega-five-tier-cascade-sandbox" preset="tier1-numbers-arc-calculus" height="500"}
格拉姆体积锁与弧微积分卡：第一阶台座上等步三点撑开四面体体积锁 $(6V)^2 = \det\mathbf{G}_3(60^\circ) = \frac{3}{32}$，粗糙度 $\alpha = \frac{1}{2}$ 将路径二阶矢高总和稳定在半系数 $\frac{1}{2}\sigma_0^2 T$（有理核验标 `NUM`，圆弧微积分桥接标 `MODEL`）。
:::

**贝伦德球壳上的极小圆弧（手工推导）。** 取同一整数球壳上的两点 $A,C\in\mathbb Z^d$，记 $\|A\|^2=\|C\|^2=R>0$，弦中点 $m=(A+C)/2$，半径之间的夹角为 $\theta\in[0,\pi]$。把 $A,C$ 除以 $\sqrt R$，它们张成的至多二维实子空间可以等距嵌入四元数空间。于是 §39.1 的读数可以直接从弦中点读出：

$$
\kappa=\cos^2(\theta/2)=\frac{\|m\|^2}{R},\qquad
R(1-\kappa)=\frac{\|A-C\|^2}{4}.
$$

第一式来自 $\|A+C\|^2=2R(1+\cos\theta)$，第二式来自平行四边形恒等式。只要两点互异，中点的平方半径就严格小于 $R$。这正是贝伦德构造排除壳上非平凡三项等差数列的几何步骤，再用无进位的整数编码保留等差关系。配套书在 $\{0,\ldots,4\}^3$ 内平方半径为 $17$ 的九个格点中取 $A=(0,1,4)$、$C=(2,3,2)$，算得 $R=17$、$\|m\|^2=14$，故读数为 $14/17$。[《临界线上的对称》第 6.1 节](https://github.com/the-omega-institute/riemann-hypothesis-book/blob/7bb844569be60154e9060dd3431d682b1d3ad1b1/books/riemann-hypothesis/zh/ch06-behrend-towers-and-closing-the-net.md#sec-ch06-behrend-sphere)

这层壳上**最短的非零球面弧**可以精确求出。因为 $\|A-C\|^2=2(R-A\cdot C)$ 是正偶数，其最小可能值为 $2$，点对 $(0,1,4),(1,0,4)$ 正好取到。于是最小圆心角为 $\arccos(16/17)$，最短弧长为 $\sqrt{17}\arccos(16/17)$，对应 $\kappa=33/34$。换壳时角尺度会变，例如 $(k,1,0),(k,0,1)$ 的平方弦长始终为 $2$，而 $R=k^2+1$ 趋于无穷时夹角趋于零。平方长度为 $2$ 的弦恰在两个坐标上各改动 $1$，三维中共有十二种改法，每种改法的起点都与 $x^2+2y^2=2R-1$ 的整数解一一对应，而每条弦从两端各数一次，所以 $\mathbb Z^3$ 中平方半径为 $R$ 的整层球壳上，这种弦的条数是解数的 $6$ 倍（`手工推导`）。解数等于 $2R-1$ 的正因数中模 $8$ 余 $1$ 或 $3$ 的个数减去余 $5$ 或 $7$ 的个数，再乘以 $2$（`文献结果，未在本书形式化`；T. Dechakulkamjorn 与 N. Rungtanapirom, *An algebraic approach to count the number of representations of an integer by the quadratic form $x^2+ay^2$ for certain values of $a$*, [arXiv:2208.02454v1](https://arxiv.org/abs/2208.02454v1), 2022, 定理 3.1），因此这种弦存在，当且仅当模 $8$ 余 $5$ 或 $7$ 的每个素数在 $2R-1$ 中的幂次都是偶数。$R=17$ 时 $33$ 的四个因数 $1,3,11,33$ 都余 $1$ 或 $3$，整层球壳上有 $48$ 条，其中六条连接上述九点；$R=3$ 时 $2R-1=5$，壳上没有这种弦，最短的平方弦长是 $4$。前面的弦弧恒等式只用欧氏几何和格点整性。下文第四阶引入 RH 的位置，是把同一类内积读数赋给真实的 $\xi$ 零点谱。

2. **第二阶（自观测、余弦不动点与速度几何）**
   - **非零倾角 $\varepsilon > 0$ 分化空间与时间（`MODEL` / `LEAN ✓`）**：若观察切面对自身零失准（$\varepsilon = 0 \implies \kappa = 1$），比较惊奇度 $-\log_2\kappa = 0\;\mathrm{bit}$ 陷入全知死寂（[§38.6](ch39-s14-self-observation-error-and-maya-projection.md#sec-ch39-self-observation-error-and-maya-projection)、[§38.11](ch39-s18-psychology-of-god.md#sec-ch39-psychology-of-god)）；一旦 $\varepsilon > 0$，施密特残差 $(\sin\varepsilon)\mathbf{e}_\perp$ 撑开单向不可见的 $90^\circ$ 正交虚空间 $\hat{\mathbf{i}}$ 与面积体积，持续追赶残差的旋移序列显影为运动与时间，并在二阶认妄误差 $\delta_{\mathrm{meta}}(\theta) = \lvert\cos\theta - \theta\rvert = 0$ 处唯一收敛至道蒂超越不动点 $\cos\theta^* = \theta^* \approx 0.73908513\;\mathrm{rad}$（方程 $\cos\theta = \theta$ 恰有一个正根且它落在 $(0, 1)$ 内，[`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint)，`LEAN ✓`；它是方程 $\cos\theta = \theta$ 唯一的实根，余弦迭代自任意实初值 $x$ 收敛于它，第 $n + 2$ 次迭代的误差满足 $\lvert\cos^{[n+2]}x - \theta^*\rvert \le (\sin 1)^n(1 - \theta^*)$，且轨道不落在 $\theta^*$ 上时相邻误差之比趋于 $-\sin\theta^*$，[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)，`LEAN ✓`；数值为 `NUM`；若 $\theta^*$ 是代数数，$\cos\theta^* = \theta^*$ 也是代数数，与林德曼定理矛盾，故 $\theta^*$ 为超越数，`文献结果`），于有限停机阈值 $\varepsilon_{\mathrm{self}} > 0$ 内涌现裁量裕度（[§36.10](ch39-s07-self-halting-precision-and-spectral-sorting.md#sec-ch39-self-halting-and-spectral-sorting)）；
   - **共享主频 $\nu_0$ 正交勾股总预算导出双相对论钟慢（`MODEL` / `手工推导`）**：因本体点点平权，全网观察切面共享同一比较主频 $\nu_0$，单拍步幅锁死光速上限 $c \equiv \ell_P\nu_0$（`MODEL`；相邻经内核检查的是另外三件事：给定测地速度上界时分辨两个正交记录至少需时 $\tau \ge \frac{\pi\hbar}{4E}$（$E, \hbar > 0$，[`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound)），在全部零向量上为零的实二次型是闵可夫斯基二次型的常数倍（[`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)），以及 $\lvert\cosh r\rvert^2 - \lvert\sinh r\rvert^2 = 1$（[`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation)），`LEAN ✓`；它们都不陈述主频共享或 $c = \ell_P\nu_0$）。与 [§33.7](ch39-s08-universal-clock-and-gravitational-dilation.md#sec-ch39-universal-clock-and-gravitational-dilation) 级联公式一致：在视界外部域 $r > r_s$ 与亚光速局域运动 $0 \le \beta_{\mathrm{loc}} < 1$ 下，采用全息纠缠校验负载标定 $\eta_{\mathrm{grav}}^2 := \eta_{\mathrm{info}}(r) = \frac{2GM}{rc^2} = \frac{r_s}{r} \in [0, 1)$（`MODEL`，完整连续统场方程动力学边界见 [@prob-ch34-gravity-dynamics-and-coupling] `OPEN`）与局域空间寻址有效份额 $\eta_{\mathrm{kin,eff}}^2 := (1 - \eta_{\mathrm{info}}(r))\beta_{\mathrm{loc}}^2$（平直时空 $\eta_{\mathrm{grav}} = 0$ 时 $\eta_{\mathrm{kin,eff}} = v/c$），单步幺正总预算恒满足三项正交平方守恒：

     $$
     \left(\frac{d\tau}{dt}\right)^2 \;+\; \eta_{\mathrm{kin,eff}}^2 \;+\; \eta_{\mathrm{grav}}^2 \;\equiv\; 1 \quad \Longrightarrow \quad \frac{d\tau}{dt} \;=\; \sqrt{\bigl(1 - \tfrac{2GM}{rc^2}\bigr)\bigl(1 - \beta_{\mathrm{loc}}^2\bigr)},
     $$

     统摄狭义相对论钟慢 $\sqrt{1 - v^2/c^2}$ 与史瓦西外部引力钟慢 $\sqrt{1 - 2GM/(rc^2)}$，并在极限 $r \to r_s^+$（$\eta_{\mathrm{info}} \to 1$）处趋于 $100\%$ 满载排队的视界红移面。

::: {.viz src="axiom-omega-five-tier-cascade-sandbox" preset="tier2-dottie-dual-relativity" height="500"}
道蒂不动点与共享主频预算卡：第二阶台座上二阶认妄归零收敛至 $\theta^* \approx 0.739085$，同时琥珀态点 $(\sqrt{0.48}, 0.40, 0.60) \approx (0.6928, 0.4000, 0.6000)$ 严格停在第一卦限单位球面上，其三项平方预算份额 $(0.48, 0.16, 0.36)$ 恒合为 $1$（`rational_inverse_endpoint`、`record_time_lower_bound`、`eq_smul_minkowski_of_null` 与 `bogoliubov_norm_conservation` 为 `LEAN ✓`，预算核验标 `NUM`，引力负载标定标 `MODEL`）。
:::

::: {.remark #rem-ch39-axiom-omega-tier2-velocity-and-de-sitter title="第二阶的精确对应：布洛赫球内部是双曲空间，构型二分构成 de Sitter 空间"}
**态空间的速度几何（`LEAN ✓` + `手工推导` + `文献结果` + `MODEL`）。** 布洛赫球内部 $\{\rho_r : \lvert r\rvert < 1\}$ 在滤波作用 $\rho \mapsto g\rho g^\dagger / \operatorname{Tr}(g\rho g^\dagger)$（$g$ 为任意满足 $\det g \neq 0$ 的复 $2 \times 2$ 矩阵）下是贝尔特拉米—克莱因模型中的双曲三维空间，距离为

$$
\cosh d(\rho_r, \rho_{r'}) \;=\; \frac{1 - \langle r, r'\rangle}{\sqrt{(1 - \lvert r\rvert^2)(1 - \lvert r'\rvert^2)}} .
$$

书中的 $\rho_r = \frac{1}{2}(I + r\cdot\sigma)$ 与这一滤波，就是 Lean 中迹参数取 $1$ 的 [`blochMatrix`](lean:D5/S3/Quantum/Information/ActualPureQubitGeometry.blochMatrix) 与写在布洛赫向量上的 [`blochFilter`](lean:D5/S3/Geometry/Hyperbolic/BlochBallKleinModel.blochFilter)，在归一化因子 $\operatorname{Tr}(g\rho_r g^\dagger)$ 非零处二者一致（$\det g \neq 0$ 时闭球上处处如此；归一化因子为零时书中的滤波无定义，Lean 按 $0^{-1} = 0$ 的约定取零向量）（`手工推导`）。在这一对应下，[`bloch_ball_hyperbolic`](lean:D5/S3/Geometry/Hyperbolic/BlochBallKleinModel.bloch_ball_hyperbolic) 陈述（`LEAN ✓`）：开球 $\lvert r\rvert < 1$ 到双曲三维空间的上半空间模型有一个双射 $\Phi$，使 $\cosh d(\Phi(r), \Phi(r'))$ 等于上式右端（第 1 款）；单位矩阵的滤波是恒等映射（第 2 款）；对任意 $g, h$，在 $g$ 的归一化因子 $\operatorname{Tr}(g\rho_r g^\dagger)$ 非零的点上，先按 $g$、再按 $h$ 滤波等于按 $hg$ 滤波（第 3 款）；当 $\det g \neq 0$ 时，归一化因子在闭球 $\lvert r\rvert \le 1$ 上为正，在归一化因子非零的点上，滤波后的点落在开球（闭球）内当且仅当原来的点落在开球（闭球）内，两点的归一化因子同号时滤波保持上式右端，闭球上任意两点都满足这一条件（第 5 款）；开球中每一点都是球心在某个行列式为 $1$ 的正定 $g$ 的滤波下的像（第 6 款）。由这些条款得出滤波是开球上保持距离的作用，这一步是 `手工推导`；“贝尔特拉米—克莱因模型”是开球上这一距离公式的名称，上述双射的像是上半空间模型（`手工推导`）。行列式为 $1$、把球心带到 $\rho_r$ 的正定滤波对应参数为 $r$ 的纯洛伦兹推进，两次这样的滤波复合为参数按爱因斯坦速度加法合成的推进再接一个转动（J.-L. Chen & A. A. Ungar, *Found. Phys.* **32**, 531–565, 2002，`文献结果`），且 $\cosh d(\rho_0, \rho_r) = \gamma(r) = (1 - \lvert r\rvert^2)^{-1/2}$（上式取 $r' = 0$，`手工推导`）。在 §39.3 的复合系统公设（`MODEL`）下，若 $\rho_r$ 是双比特纯态 $\psi$ 的边缘态，则 $\gamma(r)^{-1}$ 等于 $\psi$ 的共生度 $C(\psi) = 2\lvert\det\psi\rvert$，即 $\lvert r\rvert^2 + C^2 = 1$（两块拼件经内核检查：纯态 $\psi$ 的约化密度矩阵行列式等于 $\lvert\det\psi\rvert^2$，[`pure_det`](lean:D5/S3/Quantum/Entanglement/GraphDensity/FormationBounds.Direct.pure_det)；布洛赫矩阵 $\frac{1}{2}(I + r\cdot\sigma)$ 的行列式为 $\frac{1 - \lvert r\rvert^2}{4}$，[`det_bloch`](lean:D5/S3/Quantum/Information/ActualQubitChordObstruction.det_bloch)；`LEAN ✓`；二者联立一步为 `手工推导`）；对检验轴 $r_p$，记 $P := \lvert\langle r, r_p\rangle\rvert$、$V := \lvert r - \langle r, r_p\rangle r_p\rvert$，则 $P^2 + V^2 + C^2 = 1$（M. Jakob & J. A. Bergou, *Opt. Commun.* **283**, 827–830, 2010）。上文三项预算 $(d\tau/dt)^2 + \eta_{\mathrm{kin,eff}}^2 + \eta_{\mathrm{grav}}^2 = 1$ 在态空间里的精确对应物就是这条恒等式；把 $\lvert r\rvert$ 称作速度，是对一条态空间定理的读法。

**布洛赫欧氏距离的最大放大倍数。** 在[附录 E.8.2.4](appendix-e-s08-s02-born-dynamics-ensembles.md#sec-appe-ensembles)的单比特制备模型（MODEL）中，按权重 $(1+r)/2$ 和 $(1-r)/2$ 混合一对对径纯态，即可沿任意选定的方向制备布洛赫半径为 $r\in[0,1]$ 的输入。固定单位轴 $e$，在上面的迹归一化滤波中取 $g=(I+a\,e\cdot\sigma)(I+b\,e\cdot\sigma)$，其中 $0\le a,b<1$，记对应的布洛赫向量映射为 $F$。固定外半径 $0<A\le1$，让内半径 $0\le B<A$ 变化。每对这样的半径都能取到欧氏距离放大倍数的最大值，并且

$$
M_A(B)=\max_{\lVert x\rVert=A,\;\lVert y\rVert=B}
  \frac{\lVert F(x)-F(y)\rVert}{\lVert x-y\rVert},
\qquad
\lim_{B\to A^-} M_A(B)
=\max_{\lVert x\rVert=A}\lVert DF(x)\rVert_{\mathrm{op}}
=\max_{\lVert x\rVert\le A}\lVert DF(x)\rVert_{\mathrm{op}}.
$$

这里的 $DF$ 是滤波映射在闭布洛赫球某个开邻域上的光滑延拓的导数。在外球面上的一点取算子范数时，方向遍历 $\mathbb{R}^3$ 中的所有单位方向，包括径向向内的方向。[冻结的 Lean 源码](https://github.com/the-omega-institute/trureturing/blob/b7fc7e200f92e930cef674399a85a26341acce4c/D5/S3/Geometry/Lorentz/QuaternionBlochMixedRadiusAttainedLimit.lean#L495-L509)

**构型二分构成 de Sitter 空间（`LEAN ✓` + `文献结果` + `MODEL`）。** $S^3(1)$ 上以 $n$ 为心、测地半径 $a \in (0, \pi)$ 的开球冠是构型的二分，即以参照点 $n$ 为阈值的比较 $\{x : \kappa(n, x) > \cos^2\frac{a}{2}\}$，与测量意义下的检验是两回事。开球冠与满足 $\lvert v\rvert^2 - t^2 = 1$ 的点 $\xi = (t, v) = (-\cot a,\; n/\sin a)$ 一一对应，记 $\xi$ 对应的球冠为 $C_\xi$（在单位四元数模型上，$(n, a) \mapsto (-\cot a,\; n/\sin a)$ 把全体 $a \in (0, \pi)$ 的参数对双射到这张双曲面，且两个球冠相等当且仅当中心与半径都相等，[`cap_causal_order`](lean:D5/S3/Quantum/AURICOmega/CapCausalOrder.cap_causal_order)，`LEAN ✓`；由二者合成球冠到点的一一对应是 `手工推导`）；这些点构成 de Sitter 空间 $dS_4$，度规为

$$
g \;=\; \frac{-da^2 + g_{S^3}}{\sin^2 a} \;=\; -ds^2 + \cosh^2 s\; g_{S^3} \qquad (\sinh s = -\cot a),
$$

标度因子为 $\cosh s$，截面曲率为 $1$，里奇张量为 $3g$，即以 $S^3$ 的半径为单位 $\Lambda = 3$；球冠的包含关系恰为因果序：$C_\xi \subseteq C_\eta$ 当且仅当 $\eta$ 位于 $\xi$ 的因果未来，即 $t_\xi \le t_\eta$ 且 $\lvert v_\eta - v_\xi\rvert^2 \le (t_\eta - t_\xi)^2$（同一声明，`LEAN ✓`；度规、标度因子、曲率与里奇张量不在该声明中）。以 de Sitter 空间描述球面上的球、以包含为因果序，是经典的结论（默比乌斯几何，见 U. Hertrich-Jeromin, *Introduction to Möbius Differential Geometry*, Cambridge, 2003；运动学空间文献见 B. Czech, L. Lamprou, S. McCandlish & J. Sully, *JHEP* **10**, 175, 2015；J. de Boer, F. M. Haehl, M. P. Heller & R. C. Myers, *JHEP* **08**, 162, 2016）。物理事件就是这些构型二分，这一点是 `MODEL` 假设；$\Lambda$ 的数值大小需要把 $S^3$ 的半径换算成物理长度，本结构不提供这个长度；度规的动力学及其与物质的耦合保持 `OPEN`。
:::

## 39.2.2 第三阶的规范几何与第四阶的素数矢高 {#sec-ch39-25-2}

既然母公理已将单座概念场锁定为单位四元数模型，即三维 $\mathbb{T}_3 \cong S^3(1)$（[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding]、[@thm-ch39-axiom-omega-complete-rank-five-isomorphism]，`LEAN ✓`；例如六维紧半单代数 $\mathfrak{so}(4) \cong \mathfrak{su}(2)_L \oplus \mathfrak{su}(2)_R$（经典同构，`文献结果`）亦自然劈裂为两座独立 $\mathbb{T}_3$ 因子），本模型（`MODEL`，呼应 [§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md)–[§33.9](ch39-s11-af-gut-arc-field-grand-unification.md)）不假定单块高维大统一单群，而是以平行并置的三维三元数概念场丛 $(\mathbb{T}_3)^K$ 承载新增量子数：

1. **第三阶推导：平行概念场丛、温伯格角 $\frac{3}{8}$ 与胞间过约束引力（Tier 3，呼应 [§33.8](ch39-s09-unified-arc-forces-and-planck-convergence.md)–[§33.9](ch39-s11-af-gut-arc-field-grand-unification.md)）**：
   - **胞内规范三力与手性外尔账本温伯格角 $\frac{3}{8}$（`MODEL` / `手工推导`）**：在四重并置概念场丛上，对无量纲总矢高与角盈/角亏作用量 $\mathcal{S}_\Omega$ 求驻相极值 $\delta\mathcal{S}_\Omega = 0$，胞内 `1D` 超荷圆周联络（`MODEL`；相邻经内核检查的是有限连通图上锚定阿贝尔规范商同构于环面，[`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification)，`LEAN ✓`）、`2D` 双覆盖手征旋折（`MODEL`；相邻经内核检查的是圆周平方映射的路径唯一提升与整圈换叶，[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)，`LEAN ✓`；两条声明都不陈述超荷或手征）与 `3D` 保单态体积色棱重排显影为电弱—强规范群 $\mathrm{U}(1)_Y \times \mathrm{SU}(2)_L \times \mathrm{SU}(3)_C$（此处及下文破缺后的直积均为覆盖群表述）（其电弱扇区再经色单态跨概念场希格斯颤动桥 $\Phi_H$ 破缺至电磁 $\mathrm{U}(1)_{\mathrm{em}}$，保留完整未破缺规范群 $\mathrm{U}(1)_{\mathrm{em}} \times \mathrm{SU}(3)_C$）。无需假定高维 $\mathrm{SU}(5)$ 大矩阵，在单胞统一能标 $\mu_{\mathrm{arc}}$ 的共享手性外尔账本上施加普适圆弧迹刚度公设（`MODEL`，单代含 $1$ 个轻子通道与 $N_c = 3$ 个三维色通道；弱同位旋 $T_3$ 仅作用于左手二重态，而矢量电荷 $Q = T_3 + Y$ 同时作用于左右双翼手征态故带双翼因子 `2`，与 [§33.9](ch39-s11-af-gut-arc-field-grand-unification.md#sec-ch39-af-gut-arc-field-grand-unification) 一致），裸温伯格角精确给出：

     $$
     \sin^2\theta_W(\mu_{\mathrm{arc}}) \;=\; \frac{\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2)}{\operatorname{Tr}_{\mathrm{Weyl}}(Q^2)} \;=\; \frac{\frac{1}{2}(1 + 3)}{2\!\left(1 + 3 \times \frac{5}{9}\right)} \;=\; \frac{2}{\frac{16}{3}} \;=\; \frac{3}{8} \;=\; 0.375,
     $$

     这一迹比以标准模型单代费米子的 $T_3$ 与 $Q$ 赋值为输入，与 H. Georgi, H. R. Quinn & S. Weinberg（*Phys. Rev. Lett.* **33**, 451–454, 1974）的计算相同（`文献结果`），$\frac{3}{8}$ 的数值由这组费米子赋值决定，属于母公理之外的输入，其结构来源（三个结构的 Pati–Salam 嵌入，`MODEL`）见 [@rem-ch39-axiom-omega-tier3-pati-salam]；且树图纯规范质子衰变振幅恒为零 $\Gamma_{\mathrm{gauge}}(p \to e^+\pi^0) \equiv 0$：电弱场与色场正交直和的规范群 $\mathrm{U}(1)_Y \times \mathrm{SU}(2)_L \times \mathrm{SU}(3)_C$ 不含 $(X, Y)$ 型规范玻色子；在其 Pati–Salam 结构来源中，$\mathrm{SU}(4)$ 虽含六个矢量轻夸克，但它们只把夸克变为轻子，不像 $\mathrm{SU}(5)$ 的 $(X, Y)$ 玻色子那样同时耦合双夸克，全部规范顶点保持费米子数 $F = 3B + L$，而 $p \to e^+\pi^0$ 使 $F$ 由 $3$ 变为 $-1$（`手工推导`；单圈重整化跑动阈值偏移 $\Delta\alpha^{-1}\approx 3.664$ 的非微扰闭合与三代手征格点谱保持为 `OPEN`，见 [@prob-ch39-af-gut-threshold-and-proton-stability] 与 [@prob-ch34-sm-generations-and-couplings]）；
   - **麦克斯韦—拉曼紫外自截断与胞间角亏引力（`手工推导` / `MODEL`）**：$N$ 枚闭合场体在三维空间两两比较的过约束度为 $\Delta E(N) = \binom{N}{2} - (3N - 6) = \frac{(N-3)(N-4)}{2}$：普朗克单胞核 $N = 3, 4$ 处 $\Delta E \equiv 0$ 实现紫外无过约束角亏自截断；$N \ge 5$ 时冗余边约束（$\Delta E > 0$）使一般独立边长分配无法无应力平直嵌入 $\mathbb{R}^3$，容许非零雷吉铰链角亏 $\delta_h$ 并在模型（`MODEL`）中诠释为折射普适主频的胞间引力曲率（完整 $3+1\mathrm{D}$ 自旋-$2$ 连续统场方程涌现与视界最小矢高暗能量标定 $N_H^{-2} \sim 10^{-122}$ 严格保持 `MODEL` / `OPEN` 边界 [@prob-ch34-gravity-dynamics-and-coupling]、[@prob-ch34-past-hypothesis-and-cosmological-constant]）。

::: {.viz src="axiom-omega-five-tier-cascade-sandbox" preset="tier3-afgut-weinberg-three-eighths" height="500"}
迹比 3/8 与过约束的边卡：第三阶台座对照单代手性外尔账本迹比 $\sin^2\theta_W = 2 / \frac{16}{3} = \frac{3}{8}$ 与多出 $\Delta E(N) = \frac{(N-3)(N-4)}{2}$ 根品红盈余撑杆的过约束桁架（`anchored_phase_classification` 与 `circle_double_cover_history_lift` 为 `LEAN ✓`，迹比与边计数标 `NUM`，跑动阈值与引力动力学标 `OPEN`）。
:::

::: {.remark #rem-ch39-axiom-omega-tier3-pati-salam title="第三阶的结构来源：宇称、电弱质量关系与三个结构的 Pati–Salam 嵌入"}
**单个结构（`手工推导` + `LEAN ✓`）。** 迁移反转 $\iota$（模型中 $z \mapsto \bar{z}$）保持 $\kappa$ 并交换左、右迁移，$\iota\mathcal{L}\iota = \mathcal{R}$：宇称就是迁移反转。与时钟相容的自同构构成 $\mathrm{U}(2)$。在比较结构场丛的假设下（`MODEL`），时钟场把结构群约化到 $\mathrm{U}(2)$，原点的稳定子是由 $Q = T_3 + Y$ 生成的圆周；纤维形式对 $\mathrm{Aut}(\mathcal{M})$ 不变的协变导数二次密度在差一个因子的意义下只有一种，即 $v^2 h(D\sigma, D\sigma)$（$h$ 为 $\kappa$ 的海森形式；代数核心经内核检查：$\operatorname{Im}\mathbb{H}$ 上对一切单位四元数共轭都不变的双线性型都是内积的倍数，且倍数唯一，[`conj_invariant_bilinear_eq_smul_inner`](lean:D5/S3/Quantum/AURICOmega/TangentInvariantForms.conj_invariant_bilinear_eq_smul_inner)，`LEAN ✓`；把 [`preserves_iff_exists_mul_mul`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.preserves_iff_exists_mul_mul)（`LEAN ✓`）用于模型自身，模型保持迁移与读数的自映射恰为 $x \mapsto p\,x\,q$，原点 $1$ 的稳定子因而在原点切空间 $\operatorname{Im}\mathbb{H}$ 上作用为这些共轭；$\mathrm{Aut}(\mathcal{M})$ 不变的纤维形式由它在原点的值决定；这几步为 `手工推导`），其质量形式的特征值之比为 $g^2 : (g^2 + g'^2)$；把这些特征值读作质量，还要求联络是动力学的（[@rem-ch39-axiom-omega-field-hypotheses-and-limits] 中的 F$_{\mathrm{g}}$(a)），这时得到树图上的 $m_W = m_Z\cos\theta_W$。这一关系来自法则 (II) 的双侧不变：只对 $\mathrm{U}(2)$ 不变的纤维形式会留下自由的比值 $\alpha/\beta$（把 $n$ 归一为单位向量后），由它决定 $\rho$ 参数（原点在 $\mathrm{U}(2)$ 中的稳定子是上述圆周，它在 $\operatorname{Im}\mathbb{H}$ 上作用为绕一根固定轴的全部旋转，其中有既非恒等也非半周的旋转；对单个这样的共轭 $x \mapsto u\,x\,u^{-1}$（$\operatorname{Re}u \neq 0$、$\operatorname{Im}u \neq 0$，$n = \operatorname{Im}u$ 沿这根轴）不变的 $\operatorname{Im}\mathbb{H}$ 上双线性型恰为 $\alpha\langle x, y\rangle + \beta\langle n, x\rangle\langle n, y\rangle + \gamma\langle n, x y\rangle$，三个参数唯一，[`conj_invariant_bilinear_iff`](lean:D5/S3/Quantum/AURICOmega/TangentInvariantForms.conj_invariant_bilinear_iff)，`LEAN ✓`；这一族对绕同一轴的每个旋转都不变（半周是四分之一周的平方），故对整个圆周不变的型也恰为这一族；$\langle n, x y\rangle$ 对 $x, y$ 反对称，对称的型因而 $\gamma = 0$，只剩 $\alpha$ 与 $\beta$；$\mathrm{U}(2)$ 在纤维上可迁，$\mathrm{U}(2)$ 不变的纤维形式与原点处对这一圆周不变的型一一对应；这些步骤为 `手工推导`；保管对称性见 S. Willenbrock, arXiv:hep-ph/0410370, §3 及其所引 P. Sikivie, L. Susskind, M. Voloshin & V. Zakharov, *Nucl. Phys. B* **173**, 189–207, 1980；费米子圈对 $m_W = m_Z\cos\theta_W$ 的修正见 M. Veltman, *Nucl. Phys. B* **123**, 89–99, 1977，`文献结果`）。

**一对闭合结构（`手工推导` + `LEAN ✓`）。** 一对结构的核空间 $V_2 = \mathbb{C}^2 \otimes \mathbb{C}^2$ 中，反对称单位向量 $\omega$ 张成唯一在联合迁移下不变的射线，其正交补为 $\mathrm{Sym}^2 V \cong \mathbb{C}^3$（在 $g \otimes g$，$g \in \mathrm{SU}(2)$ 之下，不变子空间恰为 $0$、$\mathbb{C}\omega$、其三维正交补即 $\lvert 01\rangle$ 与 $\lvert 10\rangle$ 坐标相等的向量、全空间，且 $(g \otimes g)\omega = \det g\,\omega$，[`singlet_invariant_subspaces`](lean:D5/S3/Quantum/Algebra/Unitary/TensorSquareSinglet.singlet_invariant_subspaces)，`LEAN ✓`；把联合迁移写成 $g \otimes g$ 一步为 `手工推导`）；$\omega$ 在 $\mathrm{SU}(V_2) \cong \mathrm{SU}(4)$ 中的稳定子是 $\mathrm{SU}(3)$，在 $\mathrm{Sym}^2 V$ 上取定义表示。

**三个结构（`MODEL`）。** 以下每一项都是假设：规范群为 $\mathrm{SU}(V_2) \times \mathrm{SU}(2)_L \times \mathrm{SU}(2)_R$（后两个因子是第三个结构的左、右迁移），物质多重态为 $(4, 2, 1)$ 与 $(4, 1, 2)$，破缺构型取在表示 $(4, 1, 2)$ 中，为 $\Xi = \omega \otimes v$（$v$ 为第三个结构上的一点，读作 $\mathrm{SU}(2)_R$ 的二重态，$\mathrm{SU}(2)_L$ 在其上平凡作用；若左、右迁移都作用于 $v$，稳定子的李代数就只剩 $\mathfrak{su}(3)$ 与对角嵌入的 $\mathfrak{su}(2)$）。则 $\Xi$ 的稳定子的李代数为 $\mathfrak{su}(3) \oplus \mathfrak{su}(2)_L \oplus \mathfrak{u}(1)_Y$，其中 $Y = T_{3R} + \frac{1}{2}(B - L)$，忠实作用的整体形式为 $(\mathrm{SU}(3) \times \mathrm{SU}(2) \times \mathrm{U}(1))/\mathbb{Z}_6$。$Y$ 在左手多重态上取 $-\frac{1}{2}$（轻子）与 $\frac{1}{6}$（夸克），在右手多重态上取 $0, -1$（轻子）与 $\frac{2}{3}, -\frac{1}{3}$（夸克），正是含右手中微子的一代费米子的超荷，轻子沿 $\omega$、夸克沿 $\mathrm{Sym}^2 V$。再假设以单一迹形式归一且三个因子耦合相等（同属 `MODEL` 假设），得 $\sin^2\theta_W = \operatorname{Tr}T_{3L}^2 / \operatorname{Tr}Q^2 = \frac{3}{8}$；若超荷就是单个结构的时钟生成元 $T_{3R}$，同一归一给出 $\frac{1}{2}$。取 $M_Z=91.1876\,\mathrm{GeV}$、$\hat\alpha(M_Z)^{-1}=127.930$、$\sin^2\hat\theta_W(M_Z)=0.23129$，并用超荷常规归一的一圈系数 $b_Y=41/6$ 与 $b_2=-19/6$。忽略阈值修正时，$\sin^2\theta_W$ 约在 $1.0 \times 10^{13}\;\mathrm{GeV}$ 达到 $\frac{3}{8}$、约在 $5.26 \times 10^{20}\;\mathrm{GeV}$ 达到 $\frac{1}{2}$；但以标准模型的物质内容，一圈下没有任何能标实现三个耦合相等：在 $1.0 \times 10^{13}\;\mathrm{GeV}$ 处 $\alpha_3^{-1} = 36.8$，而 $\alpha_2^{-1} = 42.4$。所以 $\frac{3}{8}$ 与 $\frac{1}{2}$ 只是群论边界值，不是对低能值的预言。以上就是 Pati–Salam 嵌入（J. C. Pati & A. Salam, *Phys. Rev. D* **10**, 275–289, 1974）与 Georgi–Quinn–Weinberg（1974）的取值，`文献结果`；新增的只是把各要素对应到比较结构的对象上。规范群的这条假设由母公理之外给出；代的数目、能标与耦合常数保持 `OPEN`（[@prob-ch39-af-gut-threshold-and-proton-stability]、[@prob-ch34-sm-generations-and-couplings]）。
:::

**从有向弧得到内部群（手工推导）。** 在上文的九点贝伦德球壳上，给六条最短弦的每个方向配一个正交复基矢 $|p,q\rangle$。例如 $(0,1,4)\to(1,0,4)$ 的坐标置换给出六个有向标签。$(3,2,2)\to(2,3,2)$ 的置换给出另外六个。保持第一个有向点对须固定三个不同坐标，保持第二个须固定两个 $3$ 所在的位置，两个稳定子都平凡。因此十二维标签空间 $H$ 承载两份 $S_3$ 正则表示。用 $V$ 表示二维标准表示，分解为

$$
H=(\mathbf1\otimes M_+)\oplus(\mathrm{sgn}\otimes M_-)
  \oplus(V\otimes M_0),\qquad
(\dim M_+,\dim M_-,\dim M_0)=(2,2,4).
$$

与坐标置换对易的酉变换可在每个重数空间上独立作用。将连通的半单部分选作物理内部群（`MODEL`）。取这个酉群的交换子群，按 $M_0,M_+,M_-$ 的顺序就是 $G=SU(4)\times SU(2)_L\times SU(2)_R$。选取从前两个等型分量到标准分量的有向跃迁作为物质空间（模型选择）。左块是 $V\otimes M_0\otimes M_+^*$，给出两份 $(4,2,1)$。右块给出两份 $(4,1,2)$，两块的公共核由 $(-I_4,-I_2,-I_2)$ 生成。这里的重数二来自 $\dim V$。从实际零点谱构造这些对象，使用终端声明 `riemannZeta_eq_zero_re` 对非平凡零点的定位，还需制备方向态并相干区分有向弧。[相干标签的制备与表示分解](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7069222700.md)

**在何处记录相消，决定剩余的相位。** 设 $d_p$ 是起点 $p$ 的出度，把相同起点的振幅用 $B|p,q\rangle=|p\rangle/\sqrt{d_p}$ 合并。由于 $BB^*=I_9$，$K=I-B^*B$ 投影到相消分量。六个出度为一的起点没有这种分量。在其余三个起点，每处只有一条相消射线，由 $(|p,q\rangle-|p,r\rangle)/\sqrt2$ 张成。规定读出方式（`MODEL`）：测量在这三条射线上分别登记起点，在 $I-K$ 上给出同一个结果。九维起点空间承载一份正则表示及一份三点置换表示。两者的和从 $H$ 中扣除，留下 $\ker B\simeq\mathrm{sgn}\oplus V$，故相消分量在 $M_-$ 和 $M_0$ 中各选出一条直线。保持三个射线结果的内部变换在每条射线上乘以一个相位。坐标置换传递地交换三条射线，且与内部变换对易，三个相位必须相等。若测量仅区分 $K$ 与 $I-K$，两条重数直线上的相位可独立变化。

::: {.theorem #thm-ch39-rank-one-projection-commutator title="秩一算子与正交投影的对易子范数" lean="D5/S3/HilbertOperators/RankOneProjectionCommutator.norm_rankOne_projection_commutator"}
设 $H$ 是任意实或复半赋范内积空间，$P:H\to H$ 是关于内积对称的连续线性幂等算子。对任意 $v\in H$，记 $R_v x=\langle v,x\rangle v$，内积对第二个变量线性。则

$$
\norm{R_vP-PR_v}=\norm{Pv}\,\norm{v-Pv}.
$$

左端取算子范数，右端取向量半范数。
:::

::: proof
令 $a=Pv$、$b=v-Pv$。利用 $P$ 的对称性与幂等性，对易子把 $x$ 送到 $\langle a,x\rangle b-\langle b,x\rangle a$。这两项正交，两个内积分别只取 $Px$ 与 $x-Px$ 的分量。逐项用柯西–施瓦茨不等式，再用勾股恒等式合并两个分量的平方，得到算子范数的上界 $\norm{a}\norm{b}$。若 $\norm{a}>0$，在 $a$ 上测试时输出为 $\norm{a}^2 b$，给出下界。若 $\norm{a}=0$，上界已给出等号。完整证明由 Lean 内核检查。
:::

三条局部相消射线彼此正交。坐标置换传递地交换它们，且在符号直线的单位向量 $s$ 上只改变符号，所以 $s$ 在每条射线上的投影长度平方都是 $1/3$。令 $P$ 正交投影到所选 $m$ 条射线的张成空间，则 $\norm{Ps}^2=m/3$，$\norm{s-Ps}^2=(3-m)/3$。在相消空间 $\ker B$ 上取酉算子 $U=zR_s+w(I-R_s)$，其中 $\lvert z\rvert=\lvert w\rvert=1$，$z$ 和 $w$ 分别是符号直线和标准分量上的相位。

单位输入 $x\in\ker B$ 的事件概率差为 $\langle x,(U^*PU-P)x\rangle$。由自伴算子的变分原理，该差值的绝对值在单位输入上的上确界等于 $\norm{U^*PU-P}$。左乘酉算子保持范数，故由 $U^*PU-P=U^*(PU-UP)$ 与 $PU-UP=(z-w)(PR_s-R_sP)$，得上确界为 $\lvert z-w\rvert\sqrt{m(3-m)}/3$。对 $m$ 取最大值，在 $m=1$ 或 $2$ 时得到 $\frac{\sqrt{2}}{3}\lvert z-w\rvert$（应用 [@thm-ch39-rank-one-projection-commutator] 的有限维手工推导）。

记这个共同相位为 $w^{-3}$。群 $G$ 中保持上述读出的元素恰有以下形式，其中 $U_3\in SU(3)$、$U_2\in SU(2)$、$|w|=1$。

$$
g_4=\operatorname{diag}(wU_3,w^{-3}),\qquad
g_L=U_2,\qquad g_R=\operatorname{diag}(w^{-3},w^3).
$$

在跃迁上，目标的整数权减去源的整数权。按 $6Y$ 计，四维目标的权是 $(1,1,1,-3)$，左源为 $(0,0)$，右源为 $(-3,3)$。于是左色三重态和轻子双态的超荷为 $1/6,-1/2$，右色三重态的两荷为 $2/3,-1/3$，右轻子的两荷为 $0,-1$。覆盖参数在原弧标签上的核是 $\mathbb Z_3$。在两块跃迁上的核由 $(e^{2\pi i/3}I_3,-I_2,e^{i\pi/3})$ 生成，忠实群为 $(SU(3)\times SU(2)\times U(1))/\mathbb Z_6$。[起点读出与全局群的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7069250348.md)

若用同一系数乘生成元的平方迹来规定匹配尺度的规范动能（`MODEL`），还须选取取迹空间。以基本表示的平方迹 $1/2$ 归一化，在弧标签上的三个指数 $(I_4,I_L,I_R)$ 为 $(1,1/2,1/2)$，在全部左右跃迁上等权取迹为 $(4,4,4)$。上式的超荷嵌入给出 $\sin^2\theta_W=I_L/(I_L+I_R+2I_4/3)$，两种取迹分别得到 $3/10$ 与 $3/8$。本构造给出了条件性的内部表示及电荷。给出局域规范动力学、把跃迁实现为时空中的手征粒子、解释观测到的三代并确定匹配能标与质量，仍需独立的动力学。

同一组有向弧也可用来检验一套夸克质量处方。经典黎曼猜想已经证明，所用的算术结论由声明 `riemannZeta_eq_zero_re` 给出，即非平凡零点的实部都是 $1/2$。将零点按正纵坐标 $\gamma$ 递增编号，计入重数。[零点定位定理](https://github.com/leanprover-community/riemann-hypothesis/blob/7c4ccbd64d02774b0a5b40a5f923f5b7a18e8abc/src/Main.lean#L12)

模型令 $\phi_j=\gamma\log j$，其中 $j=2,3,5$。对不全相等的三个余弦，减去均值后归一为单位向量 $v$，取 $p=(1+\sqrt6\sum_j v_j^3)/2$、$q=1-p$。上型、下型扇区分别取 $\xi_u=-\cos\phi_2$、$\xi_d=-\cos\phi_3$。制备时使用两个互相独立的寄存器。第一个从十二条有向弧中均匀抽取。第二个在每条弧上加两个独立等概率的共轭符号，得到四十八个等概率标签。每个寄存器各独立抽取三次，三次标签完全相同的概率分别为 $\epsilon=12^{-2}$ 和 $A=48^{-2}$。单态取平面负本征方向的强度因子 $1-\xi$，再乘第二个寄存器的接受概率 $A$。这项制备是在早先的质量拟合之后选定的。

在每个扇区代入相应的 $\xi$，记 $a=A(1-\xi)$、$Y=p(1+\xi)$、$X=q(1-\xi)$、$K^2=a(1-\epsilon)(1-\xi^2)/2$，取 $K\ge0$。去掉单态相位后，质量平方矩阵为

$$
H_f=\begin{pmatrix}
a & K\sqrt p & K\sqrt q\\
K\sqrt p & Y & 0\\
K\sqrt q & 0 & X
\end{pmatrix},\qquad f=u,d.
$$

本征值的平方根之比给出各扇区的质量比。令 $O_f$ 的列为按质量递增排列的实标准正交本征向量。在上型的单态分量乘 $e^{i\phi_2}$，在下型的单态分量乘 $e^{i\phi_3}$。这样，相对素数相位 $d=\phi_3-\phi_2$ 就进入混合矩阵 $V_{\mathrm{CKM}}=O_u^{\mathsf T}\operatorname{diag}(e^{id},1,1)O_d$。

在纵坐标的小区间中搜索，得到一个候选零点。证书核验 Hardy 的 $Z$ 函数在区间两端异号，且零点总数恰增加一至 $27{,}995{,}488$，再按该编号计算读数的区间。四个质量比、三个 CKM 角的正弦和 CP 相位都落在预先给定的宽盒内，其中 $m_u/m_c=0.00849243$（舍入值），落在 $[0.001,0.010]$。[质量处方与宽盒区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7069969421.md)

Antusch、Hinze 与 Saad 的 *Updated Running Quark and Lepton Parameters at Various Scales* 表 2 以 2024 年 PDG 数据为输入，给出标准模型的 $\overline{\mathrm{MS}}$ 运行参数及其 $1\sigma$ 最高后验密度区间。在 $1,3,10,100\,\mathrm{TeV}$ 四列分别检验，将本征值的平方根之比直接等同于该能标的汤川耦合之比，每个扇区可自由选取一个总质量尺度。在 $1\,\mathrm{TeV}$，中心值之比为 $y_u/y_c=6.15\times10^{-6}/(3.11\times10^{-3})\simeq0.00198$。让 $y_u,y_c$ 在各自的边际区间内独立变化，比值的向外舍入区间为 $[0.00190189,0.00205556]$，上述模型质量比比上端约高 $0.00644$，约为上端的 $4.13$ 倍。这个区间来自两个边际区间的端点，给出的是矩形输入范围上的比值界。[表 2（arXiv:2510.01312v2）](https://arxiv.org/html/2510.01312v2#Sx1.T2)

将 $H_f$ 除以迹，以帽号表示归一化后的矩阵参数。设 $E,L$ 分别为中、轻质量与重质量之比的平方。归一化矩阵的三个二阶主子式之和 $b$ 和行列式 $c$ 必须分别满足

$$
\begin{aligned}
b&=\widehat X\widehat Y+\widehat a(\widehat X+\widehat Y)-\widehat K^2
  =\frac{E+L+EL}{(1+E+L)^2},\\
c&=\epsilon\widehat a\widehat X\widehat Y=\frac{EL}{(1+E+L)^3}.
\end{aligned}
$$

行列式的左式来自单态的舒尔补 $a\epsilon$。两扇区都须满足 $\widehat a:\widehat X=A:q$。区间证书用向外舍入覆盖共同的 $q$、经由 $\widehat Y$ 独立变化的两个 $\xi$，以及任意相对相位。六个汤川耦合各自在一倍边际半宽内变化时，四列均排除两谱同时匹配的可能。将两扇区的平面方向对应起来，$\widehat Y_f$ 就是沿共同正本征方向的期望。把迹一矩阵与各自的重本征线投影相比较，得到 $\lvert\widehat Y_u-\widehat Y_d\rvert\le\sqrt{1-|V_{tb}|^2}+2-h_u-h_d$，其中 $h_f$ 是迹一矩阵的最大本征值，$|V_{tb}|=\cos\theta_{23}\cos\theta_{13}$ 是两条重本征线夹角的余弦。六个耦合和这两个角的边际半宽同时放大到三倍，四列仍全部排除，放大到四倍时仍排除 $1$、$3\,\mathrm{TeV}$ 两列。每项检验都取各边际区间的矩形乘积。[全相位区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7070084444.md)

上位模型保留同一箭头形矩阵、共同的平面基、为零的平面非对角元，以及单态耦合到平面的方向 $(\sqrt p,\sqrt q)$。另一次搜索找到候选零点。证书核验 Hardy $Z$ 变号及零点计数恰增加一至 $37{,}409{,}621$，再用该编号的零点按原来的三素数公式重算共同的 $p,q$ 和相对相位 $d=\phi_3-\phi_2$。

解除 $A,\epsilon$ 的固定制备值与两项扇区间等式 $A_u=A_d$、$\epsilon_u=\epsilon_d$，也解除两个扇区各自的 $\xi$ 余弦约束。以 $1\,\mathrm{TeV}$ 的汤川中心值给定各扇区归一化的质量平方谱 $L,E,1$，每个扇区独立重建矩阵，各用一个系数 $\eta_f$ 设定 $X=L+\eta_f(E-L)$。其中 $\eta_u=0.007720749408108672$、$\eta_d=0.04156918949309874$ 正是用随后检验的四个 $1\,\mathrm{TeV}$ CKM 中心值拟合得到的。取 $Y$ 的高根分支补全矩阵。

$$
\begin{aligned}
F&=(X-L)(E-X)(1-X),\\
(Y-L)(Y-E)(1-Y)&=\frac{pF}{q},\qquad \frac{7}{8}<Y<1,\\
a&=1+E+L-X-Y,\qquad K^2=\frac{F}{q(Y-X)}.
\end{aligned}
$$

区间计算表明，三个 CKM 混合角 $\theta_{12},\theta_{23},\theta_{13}$ 和 CP 相位 $\delta$ 同时落入各自的一倍边际区间。这是在给定质量谱下的样本内相容性结果。物理推导还须独立确定质量动力学、匹配能标与所取零点。[给定质量的拟合及区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7070186249.md)

沿 $(0,1,4)\to(2,2,3)\to(2,3,2)\to(0,1,4)$ 走一圈，三段弦长的平方依次是 $6,2,12$。这三个点位于平方半径为 $17$ 的九点贝伦德球壳上，在 $\{0,\ldots,4\}^3$ 内，壳点恰为 $(0,1,4)$ 与 $(2,2,3)$ 的坐标排列。在每条边上赋予 $U(1)$ 相位，反向取复共轭。逐点改相位会改变边上的读数，但沿闭路相乘时这些改动彼此抵消。平方弦长截断在 $2$ 时，图中只有一个内三角环和三条外侧线段；纳入 $6$ 后，每条外侧线段的两个端点接到同一个内点，增添三个外三角环。这些三角环生成整个环空间，每个三角环都可由某个坐标换位反向。因此，若联络的规范等价类在整个 $S_3$ 下不变，每个生成环的乘积 $h$ 都满足 $h=h^{-1}$，只能是 $\pm1$。下一个平方弦长是 $12$。对该长度的边，从坐标和为 $5$ 的外点到坐标和为 $7$ 的内点赋相位 $e^{i\beta}$，其余长度的边取 $+1$。置换保持坐标和，于是仍有完整的 $S_3$ 对称，而开头那条闭路的乘积为 $e^{-i\beta}$。这就是该壳首次容许与复共轭有别的环相位的截断。[弦长与标量联络的分类](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7070573753.md)

在截断 $12$ 的图上作一个有限动力学假设。各边跃迁幅的模相同，单粒子哈密顿量 $H=-M$，其中 $M$ 是磁邻接矩阵，变分遍及所有 $S_3$ 不变的标量联络规范类。另假定三个互不作用的无自旋费米子填充三个最低单粒子模式。以单边跃迁幅的绝对值为能量单位，基态能量 $\mathcal E$ 等于磁邻接矩阵最大三个本征值之和的负数。书面证明按置换对称性分块，并比较四个符号扇区。获胜扇区的外侧配对边为 $+1$，内三角形边为 $-1$，平方弦长 $6$ 的边为 $+1$，平方弦长 $12$ 的边沿坐标和 $5$ 到 $7$ 的方向仍为 $e^{i\beta}$。在此扇区，记 $x=\cos\beta$，$s(x)$ 为标准表示块的最大本征值，则

$$
-\mathcal E(\beta)=\frac{-1+\sqrt{25+16x}}{2}+2s(x).
$$

这个和是 $x$ 的严格凹函数，唯一最大点在 $x=-0.55826996\ldots$。其余三个扇区的本征值和均有更低的上界。极小值对应 $\beta=\pm2.1630954\ldots$（模 $2\pi$）。因内边取负，开头的三角环乘积为 $-e^{-i\beta}$，主值角为 $\pm0.9784972\ldots$。选取极小值只用球壳与跃迁假设，未用夸克观测；两个复共轭极小态等能，动力学未选定符号。[三费米子能量的证明与证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7070661311.md)

再作一项模型对应，取 $\beta=\gamma\log(3/2)$。已证的经典黎曼猜想给出非平凡零点 $\rho=\tfrac12+i\gamma$。对任一非零整数频率 $m$，$(3/2)^{|m|}$ 不是整数素数幂，Landau 的零点和公式给出 $\sum_{0<\gamma\le T}e^{im\beta}=O_m(\log T)$。以 $N(T)\sim T\log T/(2\pi)$ 归一后，Weyl 判别法给出圆周等分布，零点按正纵坐标递增并计重数。因此固定能量窗的极限比例等于其对应相位弧长占全圆的比例。取 $\mathcal E-\mathcal E_{\min}\le10^{-4}$，两个相位区间合计占 $1.24808006\%$。逐点区间检验给出 $\sin\beta>0$ 与 $\sin\beta<0$ 两支入窗的最早零点分别为第 $101$ 和第 $242$ 个。[RH 的零点定位](https://github.com/leanprover-community/riemann-hypothesis/blob/7c4ccbd64d02774b0a5b40a5f923f5b7a18e8abc/src/Main.lean#L12) · [Landau 公式](https://doi.org/10.1007/BF02418819) · [低能窗与零点证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7070727925.md)

前面四个能标的排除针对固定三次记录的四十八标签模型。为检验球壳低能条件，先看一个能通过同能标检验的对照。修改后的模型沿用前面的实箭头形矩阵结构，在两扇区都用可见度 $v=15/16$，使 $\xi_u=-v\cos\phi_2$、$\xi_d=-v\cos\phi_3$，并将 CKM 读出的相对单态相位加倍为 $2(\phi_3-\phi_2)$。共同的 $A$ 含四十八标签的接受因子，两个扇区各自的 $\epsilon$ 来自十二弧的随机记录次数。

$$
\begin{aligned}
A&=\frac{8}{9\cdot48^2},\\
\epsilon_u&=\frac{5/12^3+1/12^4}{6},\qquad
\epsilon_d=\frac{1/12+26/12^2}{27}.
\end{aligned}
$$

记录概率在查看 $1\,\mathrm{TeV}$ 的局部拟合后选定。以表 2 的重味中心值 $y_t=0.8616$、$y_b=0.01401$ 定标，在第 $20{,}564{,}893{,}302$ 个零点，由四个质量比换算出的轻味和中味汤川耦合、三个 CKM 混合角及 CP 相位，均落入同一能标各自的一倍边际区间。[随机次数模型与相容零点证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7070525892.md) · [Antusch、Hinze 与 Saad，表 2](https://arxiv.org/html/2510.01312v2#Sx1.T2)

联合检验令球壳的 $\beta$ 等于未加倍的 $\phi_3-\phi_2$，并固定上述随机记录规则。凡能同时匹配 $1\,\mathrm{TeV}$ 六个汤川耦合各自一倍边际区间的相位，都须满足 $\mathcal E-\mathcal E_{\min}>0.002$。区间证书允许两个扇区独立定标，让共同的平面权重 $q$ 在 $[0,1]$ 内自由变化，并用迹归一后的行列式与二阶主子式之和检验质量谱。排除覆盖连续相位，因而也排除用第 $101$ 或第 $242$ 个零点作同能标直接匹配。这一能隙针对等强跃迁、三粒子填充、直接共用相位和这组固定读出规则组成的联合模型。[全相位质量排除证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7070727925.md)

保留零阶的球壳动力学，另换质量读出（`MODEL`）。等强磁跃迁和三粒子填充先选出能窗，全程无需夸克数据。记 $F(\beta)$ 为三个占据模式的投影，$r_j=F(\beta)|j\rangle$ 是在顶点 $j$ 激发后留在占据空间内的分量。三个局部源取 $A=(0,1,4)$、$B=(1,0,4)$、$C=(3,2,2)$。以 $R_0=(r_A,r_B,r_C)$ 为列阵，质量平方矩阵写成 $R_0 C_f R_0^*$，允许两扇区共用一次酉换基。$C_f$ 的对角元给出各源的权重，非对角元给出两源间的相干耦合。两扇区可独立调节这些系数。

若给两扇区开放相同的任意两对非对角位置，每处都可取任意复数及其共轭，便能拟合表 2 四个能标各自四倍边际半宽矩形盒内的每组质量和 CKM 数据。理由是，以 $A,B$ 记观测的两个汤川平方矩阵、$R$ 记三源列阵，剩下的一对零位置只要求找到 $x,y$，使 $y$ 与 $Ax,Bx$ 都正交，且 $x,y$ 的夹角等于 $R^{-*}$ 相应两列的夹角。取 $x$ 为广义本征向量，即 $Bx$ 平行于 $Ax$，则 $y$ 可在平面 $(Ax)^\perp$ 中任选，夹角余弦平方取遍 $[0,1-p(x)]$，$p(x)$ 为下文 $x$ 与 $Ax$ 夹角的余弦平方。下文的区间界 $p(x)<0.035$ 与 $k<110$ 给出 $1-p(x)>0.965>(109/111)^2$，而按维兰特不等式，$R^{-*}$ 任两列夹角的余弦平方不超过 $((k-1)/(k+1))^2<(109/111)^2$。只开放一对时，孤立源与另两源平面法线的夹角必须匹配观测侧的广义本征线夹角。区间证书将这两个角的余弦平方分开，覆盖整个能窗（`手工推导` / `NUM`）。[夹角判据与双对构造](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071016535.md) · [全能窗证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071050952.md)

若沿两条实际磁边输运相位，以路径中点为参考，区间证书排除全能窗内任何两边路径与上述数据盒相容的可能。每扇区仍可自由选取实对称正定系数矩阵，包括端点间的耦合（`NUM`）。判据用列阵 $R$ 的 Gram 矩阵 $G=R^*R$。比值 $\chi(G)=\det G/\det(\operatorname{Re}G)$ 在实可逆换基下不变。将实部化为单位矩阵后，三维反对称虚部的标准形由一个 $2\times2$ 块内的幅度决定，所以 $\chi$ 也判定两个这样的 Gram 矩阵能否实合同（`手工推导`）。将观测的两矩阵同时合同对角化，逐条本征线仍可改相位。证书比较的是球壳的 $\chi$ 与观测侧在这些相位下的上界。[直接磁输运的排除](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071136996.md)

在 $A\to B\to C$ 上，令中点再记录一次闭路相位（`MODEL`）。沿 $B\to C\to(2,2,3)\to B$，环乘积为 $-z$，其中 $z=e^{i\beta}$。吸收实负号后，共用绕环标架为 $R=R_0 Q$，$Q=\operatorname{diag}(1,z,\bar z)$。每扇区仍可独立选取实对称正定的 $C_f$，非对角幅度可带符号。路径和绕环规则是在考察味数据时找到的。[共同绕环及实合同判据](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071175696.md)

对 $1\,\mathrm{TeV}$ 精确中心值，观测侧有一组相位使 $\chi$ 小于整个能窗的球壳值。相位环面连通且 $\chi$ 连续，故相容当且仅当球壳值不超过观测侧的最大值。区间证书在能窗的两个分支上各切去一小段相位弧。由零点的等分布，按重数计，入窗零点中有 $99.0211\%$ 渐近相容。第 $3057$ 个正纵坐标是首个入窗却不能同时匹配质量和 CKM 中心值的零点（`NUM`）。[密度与首个排除证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071273082.md)

**共享模态检验。** 在整个球壳能窗 $\mathcal E-\mathcal E_{\min}\le10^{-4}$ 内，任取三个不同壳点，以未重加权的投影源 $F(\beta)|j\rangle$ 为 $R$ 的列，允许任意列相位和共同弱基，系数空间采用标准内积。记两个汤川平方矩阵为 $A=RC_uR^*$、$B=RC_dR^*$，允许 $C_u,C_d$ 为任意正定 Hermitian 矩阵。若它们有单位公共本征向量 $v$，则 $x=R^{-*}v$ 满足 $Bx=\lambda Ax$，而 $Ax$ 是 $Rv$ 的正实倍数。令 $G=R^*R$，这条广义本征线与其像 $Ax$ 的夹角余弦平方为

$$
p(x)=\frac{|x^*Ax|^2}{\|x\|^2\|Ax\|^2}
    =\frac{1}{(v^*Gv)(v^*G^{-1}v)}.
$$

若 $m,M$ 为 $G$ 的最小和最大本征值，则谱上的 $(M-\eta)(\eta-m)\ge0$ 给出 $G+MmG^{-1}\le(M+m)I$。算术–几何平均不等式随即给出 $p(x)\ge 4k/(1+k)^2$，其中 $k=M/m$。等权混合两个极端本征向量可达到下界（`手工推导`）。这就是康托罗维奇不等式（R. A. Horn & C. R. Johnson, *Matrix Analysis*, 2nd ed., Cambridge University Press, 2012, §7.4，[DOI](https://doi.org/10.1017/CBO9781139020411)，`文献结果`）。

向外舍入的区间证书覆盖整个能窗内的所有三点组，给出 $k<110$。任意列相位只对 $G$ 作对角酉共轭，故几何要求 $p(x)>440/111^2$。表 2 在 $1,3,10,100\,\mathrm{TeV}$ 的四个矩形盒各含十项味输入，每项可独立偏离中心至四倍边际半宽。四盒内所有广义本征线均有 $p(x)<0.035$。以 $1\,\mathrm{TeV}$ 中心为例，取 $p_*=\max_x p(x)$，由下界反解，公共本征线要求 $k\ge(1+\sqrt{1-p_*})^2/p_*\approx44{,}910.82$，远高于球壳的条件数上界 $110$（`NUM`）。复三维中，自伴系数矩阵的共同不变平面会给出公共本征线，故两扇区系数作用不可约。在这种采用标准源权重的三投影源读出中，同一个三维自伴算子的两个实函数会共享本征基，因此不能生成这两套系数。[夹角判据与全窗区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071603276.md)

在共用绕环标架中，若允许拟合母算子，只需多一个球壳方向。对第 $101$、$242$ 个零点各自的表 2 四组精确中心数据，两扇区的系数都有实对称、正定且互相对易的扩张。一维对易扩张总是存在的。新增两列 $x,y$ 须落在 $[C_u,C_d]$ 的轴 $n$ 的法平面内，围成给定的非零有向面积，并满足线性条件 $n\cdot(C_uy-C_dx)=0$。面积在四维的列对空间上是符号 $(2,2)$ 的二次型，限制在这个条件上仍取遍实数，随后 $C_uy-C_dx$ 按 $x,y$ 的展开唯一确定两个新对角元。扩张的正定性则依赖数据，这八组由区间计算逐一核对（`NUM`）。用其共同本征基定义自伴母算子，两个谱函数的正值可独立选取。结合三源排除，最小维数为四（`手工推导` / `NUM`）。其余顶点任取四个，因任意三个投影均独立，四个投影的线性关系在整体倍数之外唯一。这给出暗方向 $Fd=0$，最小支撑恰为四个顶点。[四维构造与中心值证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071736597.md)

令 $E$ 把四个坐标基向量等距送到三个源顶点各自的单位基矢和单位暗向量。取原磁跳跃 $H$ 的压缩 $K=E^*HE$，母算子便独立于味数据固定（`MODEL`）。即使任意选取两套正谱权重，表 2 四个加宽盒内的数据仍要求两条不同的读出射线，即 $K$ 的本征向量经 $FE$ 投影所得之线，投影距离不超过 $0.073$。在整个 $10^{-4}$ 能窗内，与三源不交的 $15$ 种最小暗支撑中，任意两条读出射线的距离都超过 $\sqrt{0.0058554}>0.073$（`NUM`）。[原跳跃压缩的整窗排除](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071789957.md)

在一次绕环标架中要求两套有效系数矩阵均为实矩阵时，排除推广到 $K=E^*p(H)E$，其中 $p$ 是任意实值谱函数，覆盖整个能窗和全部 $15$ 种最小暗支撑（`NUM`）。谱读出在 $K$ 的每个不同本征值上取一个权重。若 $K$ 为标量，两套读出均为标量。对其余候选，区间证书或检出违反实性所需的条件，或隔离四个不同本征值并验证不同读出射线之间的投影距离均严格大于 $0.073$。也可用与 $H$ 对易的生成子分辨三个简并二重态内部的状态（`MODEL`）。保留现场势与原 $B$–$C$ 磁边之和的能级对角部分，再加六个标量能级平移。这样每个零点都能用正谱读出匹配表 2 的四组中心值，共八组。现场能量、能级平移和读出权重由味数据反求（`NUM`）。[谱函数排除](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071914692.md) · [中心值构造](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071992948.md)

区分两个零点时，寻找能消去原壳六个能级之间全部相干项的最短正权时间平均窗，对任意算子使用同一组权重。唯一的算术输入是用零点纵坐标 $\gamma$ 设定 $\beta=\gamma\log(3/2)$，检验无需质量数据。一个在最优窗内除取样时刻外处处为正的余弦分离函数给出证书。第 $101$、$242$ 个零点的全局最短无量纲窗宽分别约为 $18.94573664$、$19.00534709$，各自的正权十六时刻方案仅差整体时间平移（`NUM`）。在这两个候选中，比较后选定的诊断窗宽 $19$ 只容许第 $101$ 个零点。换算成物理时间需要跳跃幅度。[最短时间窗证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7072063822.md)

在能窗的两条共轭相位弧上，最短窗宽随相位主值的绝对值增大。按重数计，入窗的正零点纵坐标中，渐近约有 $85.6897\%$ 满足窗宽上限 $19$。在每个满足上限的相位，表 2 的四列中心值都可各自用自由实系数拟合。若以各自球壳最慢的拍振计时，第 $101$、$242$ 个零点的最短窗宽分别约为 $1.81988$ 和 $1.76712$ 个周期，换用这套时钟便反转了两者的排序（`NUM`）。[全窗时间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7072230956.md)

若整个能窗内的所有球壳相位和任意输入算子共用一套正权采样方案，无量纲窗宽上限为 $19$ 时，最坏残余相干幅度的最小值约为 $0.003417122$，以 Hilbert–Schmidt 范数诱导的算子范数度量。最优方案用满窗宽，有 $19$ 个取样时刻，且仅差整体时间平移（`NUM`）。[固定采样方案证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7072300038.md)

固定 $B$–$C$ 磁边幅度为 $+1$，对充分小的 $t>0$，在 $\pm t$ 等权采样，重调现场势并加六个标量能级平移，即可在八个已拟合的四维本征标架中分别以正谱读出精确复现各组中心值。即使允许 $[-t,t]$ 上任意对称概率测度，最优现场势峰值仍渐近于 $C/t^2$，其中 $C>0$ 随标架而定（`NUM`）。[二点采样与现场势代价](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7072338118.md)

一次受控绕行比较绕三角环一周的路径与一条参考路径。取第 $101$、$242$ 个正零点为已知候选，它们的相位沿较短圆弧相隔 $\delta\approx1.94469634\,\mathrm{rad}$（`NUM`）。只绕一次时，两候选输出的内积落在一条避开原点的弦上。允许绕两次时，覆盖相位差因子 $1,e^{i\delta},e^{2i\delta}$ 的最小圆弧超过半圆，故其凸包含原点，选取同一组路径权重即可让两个输出正交（`手工推导`）。若只知相位落在能窗的两条弧上，固定的两次绕行装置可判定方向，最小的最坏情形误判率约为 $0.022665\%$（`NUM`）。这两种读出只用球壳的相位信息，物理上都要求能相干控制路径并使用参考路径。[绕行推导与区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7072615725.md)

平方弦长截断增至 $14$ 时，保持 $S_3$ 对称的标量联络首次有两个独立的连续环相位（`手工推导`）。连续参数可在置换群上取平均，化成在边轨道上不变的相位。平方弦长 $6,12,14$ 的外—内边各成一个自由轨道，各给一个相位；同层的边都能被某个换位反向，只剩符号。内外两层各有一个规范相位，整体相位不起作用，所以截断 $12$ 留下 $2-1=1$ 个连续参数，截断 $14$ 留下 $3-1=2$ 个。对零点纵坐标 $\gamma$，令平方弦长 $6,12,14$ 的外点到内点输运依次为 $1,z,w$，其中 $z=e^{i\gamma\log(3/2)}$、$w=e^{-i\gamma\log 2}$。两条闭路分别以 $1/w$ 和 $z/w$ 读出素数 $2,3$ 的相位。包括新增六条边在内，跃迁幅度的模均取 $1$，由三个无相互作用的无自旋费米子填充最低三态（`MODEL`）。在连续的双相位环面上，最低能量为 $-(3+9\sqrt3)/2$，此时外点配对边取正，$z=w$，内边取正、负时 $\operatorname{Re}z$ 分别为 $-7/16$、$-11/16$（`手工推导`）。理由如下。按循环置换把磁邻接矩阵分成三个三阶块，内点对角元 $b_k$ 为 $2b,-b,-b$（$b=\pm1$ 是内边符号），外点配对块的本征值为 $\pm1$，内外耦合的平方长度 $\rho_k^2$ 之和为 $18$。由本征值交错，每块的最大本征值不小于 $1$，其余不大于 $1$，故最大三个本征值就是三块各自的最大者。外点配对块不超过单位阵，所以三者之和不超过 $\sum_k\bigl[\frac{1+b_k}2+\sqrt{(1-b_k)^2/4+\rho_k^2}\bigr]\le\frac32+\sqrt{3(\frac94+18)}=\frac{3+9\sqrt3}2$。取等当且仅当耦合在外点配对交换下不变，即外边为正且 $z=w$，并且三个根号内都等于 $27/4$；由 $k=0$ 块的 $\rho_0^2=2|1+2z|^2=10+8\operatorname{Re}z$ 得到上述两个取值，另两块的 $\rho_k^2=4-4\operatorname{Re}z$ 随之相符。在每个极小点，$z=w$ 使 $A,B$ 到内点的跃迁完全相同。正号配对使解耦的反对称态能量为 $+1$，高于占据态，故 $F|A\rangle=F|B\rangle$，三源质量平方矩阵 $RC_fR^*$ 对任意 $C_f$ 的秩至多为二（`手工推导`）。按能量选出的首个入窗正零点是第 $20113$ 个，其能量比极小值高约 $6.74\times10^{-6}$，落在 $10^{-4}$ 窗内（`NUM`）。下文舒尔消元回到截断 $12$。[推导与数值证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7072954327.md)

压缩读取各谱函数在可见坐标上的子块。当隐藏块正定时，舒尔消元在可见振幅固定时让二次型对隐藏振幅取极小。上文 $\pm t$ 采样的现场势代价 $C/t^2$ 也由到四维标架的压缩决定，常数 $C$ 是一个有限维线性规划的最优值，公式与证明见[附录 I.14](appendix-i.md#sec-appendix-i-14)（`手工推导` / `NUM`）。

在绕环标架中，匹配中心数据需要非零的上型端点耦合，而 $AC$ 超出弦长截断。引入壳点上的隐藏振幅，在质量二次型中沿实际磁边传递耦合，每条边由磁相位乘以有符号的实幅度（`MODEL`）。零阶占据投影仍取自原磁哈密顿量。只加一个两扇区共用的隐藏顶点，能同时连到 $A,C$ 的只有 $U=(2,2,3)$ 和 $V=(2,3,2)$。经 $U$ 只能得到实端点项，目标非零项带相位 $z$。经 $V$ 时，$B$ 与 $V$ 无边，$AB$、$BC$ 可用的相位线与绕环所需的相位线各只交于零。剩下的一对相干项已由夹角判据排除（`手工推导` / `NUM`）。[端点下界](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071286134.md) · [单对排除](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071050952.md)

同时取 $U,V$ 则足够（`手工推导`）。记 $a,b,c$ 为 $C_f$ 的 $AB,BC,AC$ 元。隐藏块取 $P^{-1}$，其中 $P$ 的对角元为 $1$、非对角元为 $t$。取边界至隐藏点的三行耦合 $X$ 为 $(0,z),(d,0),(e,f)$。固定边界振幅，让二次型对隐藏振幅取极小，得到边界块 $D$ 的修正，即舒尔补 $D-XPX^*$。选取

$$
\begin{aligned}
d&=2(1+|a|),\qquad t=a/d,\\
e+tf&=b/d,\qquad te+f=-c.
\end{aligned}
$$

因 $|t|<1/2$，两个实幅度 $e,f$ 唯一可解。直接边的 $AB,BC$ 元取 $2a\operatorname{Re}z,2bz\operatorname{Re}z$。相减后对应的三项为 $a\bar z,bz^2,cz$，即 $Q C_f Q^*$ 的非对角元。可逐项补齐对角元，隐藏块与舒尔补均正定，故完整二次型正定。各扇区的微观实幅度由目标矩阵反解。[两点局部消元](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071311166.md)

在上述构造中，两隐点之间的混合由 $t$ 控制。现在放开第一行，使三行分别为 $(a,bz),(d,0),(e,f)$。截断 $12$ 的能窗内 $z$ 非实，可沿 $1,z$ 两个实方向分解各条边，直接边可补齐 $AB$ 的实分量与 $BC$ 的 $z$ 分量。隐藏点产生的 $u,v,p,q$ 依次为 $AB$ 的 $z$ 分量、$BC$ 的实分量和 $AC$ 的实、$z$ 分量。将它们单独列出，可以逐项判断哪些零值能够同时出现。

::: {.theorem #thm-ch39-two-hidden-scalar-response title="双隐藏点标量响应的精确像" lean="D5/S3/Quantum/Matrix/Schur/TwoHiddenScalarResponse.response_iff"}
设 $K$ 为域，$T\subseteq K$ 满足每个 $t\in T$ 都有 $t^2\ne1$。给定 $u,v,p,q\in K$，存在 $t\in T$ 和 $a,b,d,e,f\in K$ 使得

$$
 u=-bdt,\qquad v=-d(e+tf),\qquad p=-a(e+tf),\qquad q=-b(te+f)
$$

当且仅当下列两项中至少一项成立。

1. $0\in T$ 且 $u=0$。
2. $T$ 含有非零元，且 $(u\ne0\lor v=0\lor q=0)\land(v\ne0\lor u=0\lor p=0)$。
:::

::: proof
令 $h=e+tf$、$k=te+f$。换元矩阵的行列式为 $1-t^2$，故可由 $h,k$ 解回 $e,f$。当 $t\ne0$ 时，四个分量由路径 $k,b,d,h,a$ 上的相邻乘积给出。若中间的乘积为零，两侧相邻乘积就不能同时非零。反过来，若 $u\ne0$，取 $d=1,b=-u/t,h=-v$，由 $b$ 解出 $k$。若 $h\ne0$ 再由 $h$ 解出 $a$，若 $h=0$ 则条件已给出 $p=0$。当 $u=v=0$ 时可取 $d=0,b=h=1$。当 $u=0,v\ne0$ 时有 $q=0$，取 $b=0,h=1,d=-v$ 即可。若 $t=0$，仅须 $u=0$，取 $e=b=1$ 可自由指定其余三个分量。完整证明由 Lean 内核检查。
:::

回到正定隐藏块，$K=\mathbb R$、$T=(-1,1)$。区间同时含 $0$ 和 $1/2$，代入定理后只剩 $v\ne0$ 或 $u=0$ 或 $p=0$。因此在这一布线中，指定 $AB$ 的 $z$ 分量与 $AC$ 的实分量都非零，就迫使 $BC$ 的实分量非零。

若放开有效系数的绕环实性要求，即使把两点的内部混合固定在任一满足 $0<|t|<1$ 的值，在能窗内的任一非实 $z$ 下也能拟合任意一对具有非简并质量的扇区矩阵及其 CKM（`手工推导`）。理由是，由 [@thm-ch39-two-hidden-scalar-response]，只要 $u,v$ 都非零，四个分量就可任意指定，其余分量由直接边和对角元补齐，隐藏块与舒尔补正定保证整体正定。两扇区共同的弱基换为 $W$ 时，每个扇区的 $u,v$ 都形如 $\operatorname{Tr}(KWAW^*)$，其中 $K$ 有一正一负两个非零本征值，$A$ 为该扇区的汤川平方矩阵。$K$ 与 $A$ 都不是标量矩阵，所以这是 $W$ 的非常值实解析函数，零点集没有内点，可取同一个 $W$ 使两扇区的 $u,v$ 全不为零。$t=0$ 须除外，此时该定理要求 $u=0$，$AB$ 元只能取实数。上面的零点筛选力来自对有效矩阵的共同相位约束。[放开绕环实性的构造](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071396424.md)

单点匹配之后，跨能标还需独立的重整化群演化（`手工推导`）。在固定左手弱基中，取单希格斯标准模型一圈方程，区间内无新阈值，两扇区的汤川平方矩阵均正定。若同一个固定可逆的 $R$ 使 $Y_fY_f^*=R C_f R^*$ 在整段区间保持实系数，令 $K=\operatorname{Im}(R^*R)$。两条一圈方程的虚部同时为零，要求 $(C_u-C_d)K=0$。理由是，记 $\Delta=C_u-C_d$，两条虚部方程为 $\Delta KC_f+C_fK\Delta=0$（$f=u,d$），相减得 $\Delta K\Delta=0$。令 $\Delta^\sharp=C_u^{-1/2}\Delta C_u^{-1/2}$、$K^\sharp=C_u^{1/2}KC_u^{1/2}$，则二者反对易且 $\Delta^\sharp K^\sharp\Delta^\sharp=0$，故 $K^\sharp(\Delta^\sharp)^2=0$，由 $\Delta^\sharp$ 实对称得 $K^\sharp\Delta^\sharp=0$，即 $K\Delta=0$，转置后得所求。对它求导，再把两方程的实部之差左右夹以 $K$，只剩 $(h_u-h_d)K C_d K=0$。非零超荷耦合使两扇区的标量跑动项 $h_u,h_d$ 不同，正定性遂迫使 $K=0$。反过来，实 Gram 矩阵保证一圈方程保持实初值。球壳绕环标架的 Gram 矩阵有非零虚部，因此只能用作单点匹配条件。若继续使用这项表示，演化中必须允许标架变化或系数变复。[固定弱基的一圈推导](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071433991.md)

**一圈对偶输运（`手工推导`）。** 在匹配能标 $\mu_0$，取共用标架 $R$，记汤川平方初值为 $A_0=RC_uR^*$、$B_0=RC_dR^*$。令 $t=\log(\mu/\mu_0)$、$\ell=16\pi^2$，沿一圈解 $A(t),B(t)$ 求解

$$
\begin{aligned}
\ell\dot X&=\tfrac32(A-B)X, & X(0)&=I,\\
\ell\dot s_f&=2h_fs_f, & s_f(0)&=1 \quad (f=u,d).
\end{aligned}
$$

$X$ 在解的存在区间内可逆，两个标量 $s_f$ 始终为正。由于 $A-B$ 自伴，微分逆伴随 $X^{-*}=(X^{-1})^*$ 时，左乘生成元由 $\tfrac32(A-B)$ 变为其负值。微分下列两式得到同初值的一圈方程，唯一性遂给出

$$
\begin{aligned}
A&=s_u X A_0 X^*, & B&=s_d X^{-*}B_0 X^{-1},\\
R_u&=XR, & R_d&=X^{-*}R,\\
R_u^*R_d&=R^*R.
\end{aligned}
$$

两套标架从同一个 $R$ 出发，始终保持彼此的逐项内积。实系数只需各乘正标量 $s_f$，每个扇区内的系数比例不变。将匹配点的整个局部二次型乘以 $s_f$，其舒尔补也乘以 $s_f$。[一圈输运与区间重放](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071517413.md)

**一次匹配的跨尺度检验（`NUM`）。** 在 $\mu_0=1\,\mathrm{TeV}$，第 $101$ 或第 $242$ 个正零点纵坐标都可用于精确匹配表 2 的六个夸克汤川耦合和四项 CKM 中心值。给定零点、标架和匹配选择后，由这些中心值拟合 $C_u,C_d$，再由所选的局部二次型构造反解初始实幅度。在同一列取带电轻子汤川耦合与规范耦合的中心值，按无新阈值、无中微子汤川耦合的单希格斯标准模型一圈方程一起积分。沿用这一次的零点与初值匹配，在 $3,10,100\,\mathrm{TeV}$ 逐项比较六个夸克汤川耦合、三个 CKM 角和 CP 相位。以偏差除以表列边际半宽，十项绝对值的最大值依次为 $0.21988729$、$0.07492224$、$0.06581636$。高能列是作者用同一套 PDG 输入作两圈演化得到的，数值衡量的是一次拟合后的一圈输运与这套演化的相容程度。由独立动力学选出初始幅度与匹配能标，仍是待解的问题。[Antusch、Hinze 与 Saad，表 2](https://arxiv.org/html/2510.01312v2#Sx1.T2) · [区间积分证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071517413.md)

保留表 2 的绝对汤川归一化，在共用标架的匹配点，$r=\det A/\det B=\det C_u/\det C_d$。由雅可比公式，$16\pi^2\,d\log r/d\log\mu=6[\operatorname{tr}(A-B)-3g_1^2/5]$，其中 $g_1$ 取 GUT 归一。沿这条从 $1$ 到 $100\,\mathrm{TeV}$ 的一圈中心轨道，导数 $d\log r/d\log\mu$ 严格介于 $0.00827$ 与 $0.03024$。在 $1,3,10,100\,\mathrm{TeV}$，$r$ 依次约为 $105698.54,108278.06,110861.57,115203.66$。独立给定的比值恰在两端值的闭区间内时确定唯一能标。两行列式在全段均不相等。若汤川平方矩阵可分别乘任意正因子 $a_u,a_d$，$r$ 随之乘 $(a_u/a_d)^3$，能标也就无法由此确定（`手工推导` / `NUM`）。[行列式比的一圈推导与区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071658486.md)

::: {.remark #rem-ch39-axiom-omega-field-hypotheses-and-limits title="场论假设及其界限"}
本注记中各项假设标 `MODEL`，在这些假设下推出的结论标 `手工推导`；场论部分整体是假设性的。

1. **事件（假设 E，`MODEL`）。** $S^3$ 的球冠在包含关系下构成 de Sitter 空间，包含即因果序；这是关于比较结构本身的定理（见 [@rem-ch39-axiom-omega-tier2-velocity-and-de-sitter]）。把球冠读作物理事件是假设 E。
2. **未规范化的中心场作为源（假设 F 与 GR 为 `MODEL`；结论为 `手工推导`）。** 假设比较结构的场丛 F（取平凡联络）与动力学度规 GR（带宇宙学常数的爱因斯坦方程），并以把每个球冠映到其中心的中心场为源（$v \ne 0$）。这时不变度规不是解，因为中心场在每个类光向量上的能动张量为正；E、F 与 GR 的每个解都是一条更长的 FLRW 分支在长度为 $\pi$ 的开共形时间区间上的限制，因而可以延拓：没有哪个极大解带有完整的球冠序。理由是方程迫使共形因子只依赖共形时间，$g=f(\eta)^{-2}(-d\eta^2+d\Omega_3^2)$，且 $f''=-Kf$，其中 $K=1-4\pi G_Nv^2<1$；$f>0$ 的极大区间在 $K>0$ 时长 $\pi/\sqrt K>\pi$，在 $K\le0$ 时无限长。
3. **可选假设 F$_{\mathrm{g}}$（`MODEL`）。** (a) 联络是动力学的，带正的杨—米尔斯项；(b) 带中心场的球冠几何是 (a) 的平坦、协变常值真空。在此假设下（`手工推导`），中心场经一个大规范变换成为纯规范的，能动张量为零；三个矢量场获得质量，树图上 $m_W = m_Z\cos\theta_W$，光子无质量。 以 $\mathrm{Sp}(1)$ 为规范群的有限格点物质作用量需要另行给定独立边变量、顶点物质变量及方格项和物质项的耦合。目前尚未建立它到 F$_{\mathrm{g}}$(a) 的比较结构丛联络的嵌入，本节的 F$_{\mathrm{g}}$(a) 暂不引入这一作用量。建立上述嵌入后，才能检验有限格点作用量能否实现这里的联络。
4. **结构定出的与定不出的（`手工推导`）。** 结构定出质量矩阵的形式与树图上的 $\rho = 1$，定不出 $g'/g$：$\sin^2\theta_W=g'^2/(g^2+g'^2)$ 取 $\frac{1}{2}$、$\frac{3}{8}$、$\frac{3}{10}$ 分别对应不同的归一化（单个结构上反演对称的系数；三个结构的单一迹形式；$\mathfrak{su}(4) \oplus \mathfrak{su}(2) \oplus \mathfrak{su}(2)$ 基灵形式的同一系数）；按所用输入，在弱耦合与强耦合相交的能标上三者都不实现。
5. **必须明说的界限（`手工推导`）。** 在 F 与 F$_{\mathrm{g}}$(a) 下，电弱部分是没有标量的规范非线性 $\sigma$ 模型，即去掉径向（希格斯）模式的标准模型。照现状它不含标量粒子，而观测到一个质量为 $125.13 \pm 0.11\;\mathrm{GeV}$ 的标量（PDG 2026），所以它与观测矛盾。这里比较的是模型谱中是否出现观测到的自旋零态。质量残差需要有径向模的模型给出质量。需要另加输入，例如带势的径向模式，而母公理不提供这个势；测得的耦合修正因子（$\kappa_V = 1.023 \pm 0.026$，$\kappa_{2V} = 1.02 \pm 0.23$）并不单独选出径向模式。三个结构的假设中的双二重态正是这种取值于锥的场，但该假设没有给出势。[PDG 2026 希格斯粒子表](https://pdg.lbl.gov/2026/listings/rpp2026-list-higgs-boson.pdf)
6. **可检验性。** 运动学部分精确重现标准量子力学，没有哪个例子能把二者区分开；场论部分是假设性的。按可能失败的方式，陈述分为：在命名假设下的数学推论；在命名假设下的标准物理推论；测量输入或拟合；可能与数据或显式补全冲突的陈述（如作为边界值的 $\frac{3}{8}$ 与 $\frac{1}{2}$，以及未规范化中心场使几何测得的曲率半径与膨胀中的曲率项相差因子 $1 - 4\pi G_N v^2$）；不加输入就与数据矛盾的陈述（第 5 项）。
:::

::: {.remark #rem-ch39-neutral-current-pole-test title="用中微子–电子散射检验按 Z 极点标定的中性流谱塔"}
从 $Z$ 共振峰线形和衰变数据拟合出的有效弱耦合，可以同低能 $\nu_\mu e$ 和 $\bar\nu_\mu e$ 散射作对照。LEP/SLD 的极点拟合给出 $g_A^\nu=g_V^\nu=0.5003\pm0.0012$、$g_A^e=-0.50111\pm0.00035$，二者相关系数为 $-0.75$。这些参数已吸收电弱形状因子，拟合采用单共振线形并扣除量子电动力学辐射效应。不可见宽度给出中微子耦合的绝对值，表中采用 $g_A^\nu>0$ 的约定。拟合假定全部不可见宽度来自三个等耦合的轻左手中微子味。在以缪子衰变测得的 $G_F/\sqrt{2}$ 归一化、电子流写作 $\bar e\gamma_\mu(g_V-g_A\gamma_5)e$ 的约定下，左手中微子流 $\bar\nu\gamma^\mu(1-\gamma_5)\nu$ 给出单极点树级轴向系数 $g_{A,1}^{\nu_\mu e}=2g_A^\nu g_A^e=-0.501410666$。CHARM II 用两种低能散射的绝对事例率拟合有效耦合，报告的负轴向耦合解为 $g_A^{\nu_\mu e}=-0.503\pm0.017$（实验输入）。[LEP/SLD 表 7.7 及拟合假设](https://arxiv.org/pdf/hep-ex/0509008#page=180) · [CHARM II 原论文](https://doi.org/10.1016/0370-2693(94)91421-4)

现在给算术谱一个具体的物理解释（`MODEL`）。在一组正交归一的中性媒介场基底中，假设二阶矩阵值横向谱测度为正、总权重为单位矩阵，光子留数为秩一正交投影。其余正留数只能沿正交的一个中性流方向。设该方向完全由窄极点组成。中微子流和电子轴向流各有一个媒介场耦合向量。两者沿光子方向的分量为零，沿有质量方向的分量分别为 $c_\nu$ 和 $c_{e,A}$，各自在所有极点上恒定。用正零点纵坐标 $\gamma$ 及其重数 $m_\gamma$ 指定各级留数 $p_\gamma=m_\gamma/(S\gamma^2)$，其中 $S=\sum_{\gamma>0}m_\gamma/\gamma^2$。每个混合流留数均为 $c_\nu c_{e,A}p_\gamma$。模型将最低极点的质量与耦合乘积按上述 $Z$ 极点有效参数及同一 $G_F$ 标定，并取 $M_\gamma=M_Z\gamma/\gamma_1$。消去光子后，重极点在零动量的每一项都按质量平方的倒数加权。全塔与最低极点的系数之比为

$$
R=\frac{\sum_{\gamma>0}p_\gamma/M_\gamma^2}{p_{\gamma_1}/M_Z^2}
 =\frac{\gamma_1^4}{m_{\gamma_1}}\,S_2,\qquad
 S_2=\sum_{\gamma>0}\frac{m_\gamma}{\gamma^4}.
$$

黎曼猜想给出零点位置。在 $\xi(1/2+x)/\xi(1/2)=\prod_{\gamma>0}(1+x^2/\gamma^2)^{m_\gamma}$ 中比较二次与四次项，得到 $S=\xi''/(2\xi)$、$S_2=S^2-\xi^{(4)}/(12\xi)$，右端在 $1/2$ 取值（`手工推导`）。在首个零点验证 $\lvert\zeta'(\rho_1)\rvert>0$ 可得 $m_{\gamma_1}=1$。仅前两个极点就给出 $R\ge 1+(\gamma_1/\gamma_2)^4>1.20438$。256 位球算术给出 $R=1.4837898682\ldots$（`NUM`），故全塔预言 $g_A^{\nu_\mu e}=R\,g_{A,1}^{\nu_\mu e}=-0.743988\ldots$，比 CHARM II 的中心值 $-0.503$ 低约 $0.241$，相当于该实验报告的总不确定度 $0.017$ 的约 $14.2$ 倍。这项检验针对上述极点标定和树级低能外推，取独立接触项为零，并忽略从极点到低能的额外辐射修正。若高极点改变顶角、共振线形或非共振背景，比较需要重新从两组数据提取耦合。[谱矩与数值区间的可复算记录](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7069663537.md)
:::

2. **第四阶推导：算术谱半密度矢高相变与舒尔正定脊线（Tier 4，呼应 [§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md)–[§31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md)）**：
   相邻经内核检查的是 $\operatorname{Re}s > 1$ 上的欧拉乘积（[`riemann_zeta_dirichlet_sum_eq_euler_product`](lean:D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product)）与右半带归约（[`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh)，`LEAN ✓`），下面的估计不以它们为前提。当 $\sigma > \frac{1}{4}$ 时，素数旋子的累计二阶矢高满足 $\Sigma_{\mathrm{sag}}(\sigma; P_\epsilon) = \frac{1}{2}\sum_{p \le P_\epsilon} p^{-2\sigma} + \mathcal{O}(1)$。矢高级数 $\sum_p (1 - \cos p^{-\sigma})$ 在 $\sigma > \frac{1}{2}$ 时绝对收敛，在 $0 \le \sigma \le \frac{1}{2}$ 时发散，其中临界线 $\sigma = \frac{1}{2}$ 上以梅滕斯双对数速率 $\frac{1}{2}\ln\ln P_\epsilon$ 增长（Mertens 1874：$\sum_{p \le x} \frac{1}{p} = \ln\ln x + M + o(1)$，$M$ 为梅滕斯常数，[`E₂p.bound'`](lean:D5/S3/Weil/Mertens/Third.Mertens.E₂p.bound')，`LEAN ✓`；对一切实数 $\sigma$，差级数 $\sum_p \bigl(1 - \cos p^{-\sigma} - \frac{1}{2}p^{-2\sigma}\bigr)$ 收敛当且仅当 $\sigma > \frac{1}{4}$，而 $\sigma \le \frac{1}{4}$ 时其部分和趋于 $-\infty$，故阈值 $\frac{1}{4}$ 不可改进；在 $\sigma = \frac{1}{2}$ 上，记 $\delta_\infty := \sum_p \bigl(\frac{1}{2p} - (1 - \cos p^{-1/2})\bigr)$，记 $\lfloor x\rfloor_+ = \max(0,\lfloor x\rfloor)$ 为自然数下取整，对一切实数 $x$ 有 $\delta_\infty - \frac{1}{12(\lfloor x\rfloor_+ + 1)} \le \sum_{p \le x}\frac{1}{2p} - \Sigma_{\mathrm{sag}}(\frac{1}{2}; x) \le \delta_\infty$，[`prime_versine_phases`](lean:D5/S3/Analytic/Asymptotics/PrimeVersineSums.prime_versine_phases)，`LEAN ✓`；由差级数收敛读出 $\mathcal{O}(1)$，再与梅滕斯定理合成 $\Sigma_{\mathrm{sag}}(\frac{1}{2}; x) = \frac{1}{2}\ln\ln x + \frac{M}{2} - \delta_\infty + o(1)$，为 `手工推导`）。对正定内块，舒尔补给出二次型的极小值（[`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)）。下面对埃尔米特—比勒核的采样矩阵施行这一步消元，并检验它与其他各阶读数的关系。

::: {.viz src="axiom-omega-five-tier-cascade-sandbox" preset="tier4-prime-sagitta-critical-ridge" height="500"}
素数矢高在临界脊线上起涨卡：第四阶台座上素数矢高台阶在 $\sigma > \frac{1}{2}$ 受收敛环约束，移至临界脊线 $\sigma = \frac{1}{2}$ 时越过青色参考环双对数起涨（`riemann_zeta_dirichlet_sum_eq_euler_product`、`golden_right_half_strip_implies_rh` 与 `schur_quadratic_is_least` 为 `LEAN ✓`，梅滕斯估计为正文所引冻结声明 `Mertens.E₂p.bound'`，其误差的数值核对标 `NUM`）。
:::

**第四阶采用的算术输入。** Alpöge 的终端声明 `riemannHypothesis : RiemannHypothesis` 证明了 Mathlib 中的经典黎曼猜想。2026 年 11 月 21 日，Lean 与 Mathlib 社群发表联合声明，确认证明正确，所证命题与 Mathlib 的陈述相同。Lean FRO 与 Mathlib Initiative 为该声明背书。Sutherland 对五条终端声明做了公理审计，并用 con-leche 将证明与单独写出的挑战命题比对。另一份独立的 nanoda 重放记录报告五条声明的证明依赖全部通过。记录中 RH 用到的公理是 `propext`、`Classical.choice`、`Quot.sound`。以下采用终端声明 `riemannZeta_eq_zero_re` 给出的形式：黎曼 $\zeta$ 函数的每个非平凡零点都在直线 $\Re s=1/2$ 上。从零点到本章比较读数的步骤是手工推导。[Lean 与 Mathlib 社群联合声明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) · [Mathlib 的命题定义](https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/LSeries/RiemannZeta.lean#L185) · [零点定位命题](https://github.com/leanprover-community/riemann-hypothesis/blob/7c4ccbd64d02774b0a5b40a5f923f5b7a18e8abc/src/Statements.lean#L7-L8) · [终端声明](https://github.com/leanprover-community/riemann-hypothesis/blob/7c4ccbd64d02774b0a5b40a5f923f5b7a18e8abc/src/Main.lean#L12) · [Sutherland 的重放与命题比对](https://math.mit.edu/~drew/grh/) · [独立公理审计与重放日志](https://github.com/Infatoshi/rh-verification-receipts/blob/ac99f18cef21952de094234fab95db342ed16638/VERIFICATION_RESULT.txt)

**从零点到舒尔枢轴。** 取右半平面 $\operatorname{Re}s>1/2$ 中 $N$ 个互异节点 $s_j$，记 $G_{jk}=K_\epsilon(s_j,s_k)$。在 [§31.3 的零点展开](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#sec-ch34-31-3)中，每个互异零点 $\rho$ 的重数为 $m_\rho$。任给系数 $c_j\in\mathbb C$，有

$$
c^*Gc=\frac12\sum_\rho m_\rho\,|R(\rho)|^2,\qquad
R(z)=\sum_{j=1}^N\frac{c_j\,\xi(s_j)}{s_j-z}.
$$

RH 保证所有 $\xi(s_j)\ne0$。若二次型等于零，有理函数 $R$ 就在无穷多个互异零点处消失。通分后的分子次数至多为 $N-1$，只可能是零多项式。逐一取 $s_j$ 处的留数便得到每个 $c_j=0$。所以 $G$ 严格正定。在任意非空划分 $I\sqcup P$ 下，对每个 $y\ne0$，舒尔补的二次型是 $(x,y)^*G(x,y)$ 关于 $x$ 的最小值，在 $x=-G_{II}^{-1}G_{IP}y$ 处取到，故仍严格为正。取 $M_L\equiv1$，这也给出 [@prob-ch34-schur-hb-kernel-positivity-bridge] 第 3 款中的核半正定陈述本身，与该题附注一致；但这里用了 RH，该题所求的不借助冻结 RH 定理的独立证明仍未给出。[@prob-ch34-arithmetic-pivot-area-law] 指定的是由乘性子树生成的另一族矩阵，其与 $G$ 的对应及跨子树范数界仍须给出。

**一个四元数原胞能读出多少个节点？** 将节点取在实轴 $s_j>1/2$。共轭零点成对，所以 $G$ 为实矩阵。归一化到单位对角线 $H_{jk}=G_{jk}/\sqrt{G_{jj}G_{kk}}$ 后，其秩仍为 $N$。§39.1 的单位四元数母模型读数满足 $2\kappa(q_j,q_k)-1=\langle q_j,q_k\rangle_{\mathbb R^4}$，其中 $q_j$ 是单位四元数。要在全部点对上用这个中心化读数重现 $H$，充要条件是 **$N\le4$**。事实上，$N\le4$ 时将 $H$ 分解为 $V^{\mathsf T}V$，把 $V$ 的单位列向量补零至四维即可。$N=5$ 时，五个互异节点已经给出秩五的 $H$，而任何五个四元数的实内积矩阵秩至多为四。§39.1 所说的秩五包含未中心化读数的常数项。这个界只约束这里指定的两两读数。[@thm-ch39-axiom-omega-complete-rank-five-isomorphism]

**在同一个整数球壳上同时逼近谱读数。** 对有限个互异实节点 $s_j>1/2$，令 $u_j=s_j-1/2$。将零点 $\tfrac12\pm i\gamma$ 按共轭配对，$\gamma>0$，重数记为 $m_\gamma$。这对零点给第 $j$ 个节点的两个实坐标为

$$
\sqrt{m_\gamma}\,\xi(s_j)\frac{(u_j,\gamma)}{u_j^2+\gamma^2}.
$$

它们在两节点之间的点积正好等于该零点对在 $G$ 中的贡献。$\xi(1)>0$，而实半轴 $s>1/2$ 上无零点，所以这些坐标都非负。把每个节点的整列坐标除以 $\sqrt{G_{jj}}$ 得到非负单位向量 $x_j$，且 $\langle x_j,x_k\rangle=H_{jk}$。

给定误差 $\eta>0$，保留前 $D$ 个实坐标，使每个 $x_j$ 的尾部平方和不超过 $\delta<\eta/2$。取正整数 $Q$，把保留的坐标取整为 $a_{j\ell}=\lfloor Qx_{j\ell}\rfloor$。对每个 $j$ 增设专用的 $Q^2-\sum_\ell a_{j\ell}^2$ 个坐标，在向量 $A_j$ 的这些位置填 $1$，其他向量填 $0$。所得非负整向量都在平方半径 $Q^2$ 的同一壳上。对角读数精确为 $1$。对 $j\ne k$，尾部内积至多为 $\delta$，每个截断向量除以 $Q$ 后的取整误差范数至多为 $\sqrt D/Q$，而专用坐标对交叉项的贡献为零。因此

$$
0\le H_{jk}-\frac{A_j\cdot A_k}{Q^2}\le\delta+\frac{2\sqrt D}{Q}.
$$

先选 $D$ 再选 $Q$ 即可使右端小于 $\eta$。严格正定给出 $H_{jk}<1$，故各 $A_j$ 互异。第一阶半角读数的误差再除以 $2$，而壳上禁绝非平凡三项等差数列的性质在每个有限尺度都精确成立。这里维数与半径可以随节点数和精度增加。

**尺度倒置能选出一个旋子的圆周模权吗？（模型条件与手工推导）** 在三维旋子中选一条圆周，相位绕一周时，模 $n\in\mathbb Z$ 的相位绕 $n$ 周。规定二次热衰减，给探测器的各模以权重 $w_n=w_{-n}\ge0$，并用零模标定 $w_0=1$。设每个 $t>0$ 的读数 $\Theta_w(t)=\sum_{n\in\mathbb Z}w_n e^{-\pi t n^2}$ 有限。对这些读数加入以下模型条件

$$
\Theta_w(t)=t^{-1/2}\Theta_w(1/t)\qquad(t>0).
$$

这项条件唯一选出 $w_n=1$。为看出单点读数为何能决定各模，引入位置 $x$ 的两个热方程解

$$
U(t,x)=\frac{1}{\sqrt t}\sum_n w_n e^{-\pi(x-n)^2/t},\qquad
V(t,x)=\sum_n w_n e^{-\pi t n^2}\cos(2\pi n x).
$$

两式都满足热方程 $\partial_x^2 u=4\pi\partial_t u$。在原点，尺度倒置给出 $U(t,0)=V(t,0)$。对 $t$ 求各阶导数便得到全部偶数阶空间导数相等，奇数阶空间导数由偶性为零。两式在固定 $t>0$ 时都是 $x$ 的整函数，因任一紧集上各项及所需导数可用稍慢衰减的高斯级数控制。因此处处有 $U=V$。整数频率使 $V$ 的周期为一，所以 $U(t,k)=U(t,0)$ 对每个整数 $k$ 成立。两边乘 $\sqrt t$ 再令 $t\downarrow0$，中心在 $k$ 的高斯和逐项留下 $w_k$，右边留下 $w_0$。反向把单位权代入，泊松求和即给出尺度倒置。[雅可比变换公式](https://dlmf.nist.gov/20.7.E32) 与此对应，在 $\zeta$ 函数一侧，汉布格尔定理说明，满足适当解析条件与同一函数方程的狄利克雷级数只能是 $\zeta$ 的常数倍（H. Hamburger, “Über die Riemannsche Funktionalgleichung der $\zeta$-Funktion”, *Math. Z.* **10**, 240–254, 1921，[DOI](https://doi.org/10.1007/BF01211612)，`文献结果`）；这里用热方程直接论证 $\theta$ 一侧的情形。

唯一性依赖倒置中心选在 $t=1$（`手工推导`，证明见[附录 G.13](appendix-g.md#sec-appendix-g-scale-inversion)）。把中心移到 $t=1/\lambda$，条件换成 $\Theta_w(t)=(\lambda t)^{-1/2}\Theta_w(1/(\lambda^2t))$，并暂不要求标定与非负，则 $\lambda$ 不是整数时只有零解，$\lambda=N$ 时解恰为以 $N$ 为周期且满足 $w_j=N^{-1/2}\sum_{k\bmod N}w_k\cos(2\pi jk/N)$ 的偶权重，它们构成 $\lfloor N/4\rfloor+1$ 维复线性空间。恢复 $w_0=1$ 与 $w_n\ge0$ 后，权重唯一当且仅当 $N\le3$，此时 $N\nmid n$ 的权都是 $1/(\sqrt N+1)$，而从 $N=4$ 起总有全部为正的连续族，例如周期四的 $(1,a,1-2a,a)$，$0<a<1/2$。在狄利克雷级数一侧，若系数只取有限个值并满足相应的解析条件，整数尺度、周期性与这一余弦变换关系见 S. Bochner 与 K. Chandrasekharan, “On Riemann's functional equation”, *Ann. of Math.* **63**, 336–360, 1956，定理 7.2，[DOI](https://doi.org/10.2307/1969614)，`文献结果，未在本书形式化`。

若只在 $m$ 个尺度测量以 $t=1$ 为中心的原条件，可同时扰动 $m+1$ 对非零模的权重。保持这 $m$ 个等式只给扰动量施加 $m$ 个齐次线性条件，总有非零解，缩小扰动即可保持全部权重为正。互易等式两侧在 $\operatorname{Re}t>0$ 全纯，因此若精确测试尺度在正实轴上有聚点，恒等定理就足以确定全部模权。对所得单位权，对 $\operatorname{Re}s>1$ 逐项积分得

$$
\frac12\int_0^\infty (\Theta_w(t)-1)t^{s/2-1}\,dt
=\pi^{-s/2}\Gamma(s/2)\zeta(s).
$$

乘以 $s(s-1)/2$ 并作解析延拓，就得到下文的 $\xi(s)$。由此可以从整数圆周模计算中心响应的算术输入，无需先给出零点高度。选择这条圆周、二次热衰减及尺度倒置属于附加模型条件。下文的中心平方读数对 $u=y^2$ 取对数导数，即 $F(u)=S^{-1}\frac{d}{du}\log\xi(1/2+\sqrt u)$，其中 $S=\xi^{\prime\prime}(1/2)/(2\xi(1/2))$，$F(0)=1$ 取连续极限。把这个读数识别为物理源响应，还需要独立的耦合律。[直接从圆周热核复算首个对角元与邻边耦合](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071323177.md)

两个旋子本身可以指定所读的圆周。令 $h=p^{-1}q$，且 $h\ne\pm1$。四元数乘法给出对易条件 $\operatorname{Im}v\times\operatorname{Im}h=0$，故与 $h$ 对易的单位旋子恰为绕同一轴的圆周。共同变换 $p,q\mapsto apb^{-1},aqb^{-1}$ 时，圆周按 $h\mapsto bhb^{-1}$ 同时转动。两个中心情形 $h=\pm1$ 都允许任意轴。若读出取各圆周上同一度量的热迹，则标量读数可取共同值。

若在整个 $\mathrm{SU}(2)$ 表示上取 $\operatorname{Tr}(A e^{-\pi t N^2})$，其中 $N$ 是该圆周的整权生成元，$A$ 是固定的全群不变正权算符，就得到另一项可检验的限制。最高权 $j$ 的不可约表示包含 $-j,-j+2,\ldots,j$ 各权一次。设 $c_j\ge0$ 是对应重数空间上的权算符的迹。对 $n\ge0$ 有 $w_n=\sum_{k\ge0}c_{n+2k}$。有限的 $w_0,w_1$ 使两个奇偶子列都是收敛级数的尾，故 $w_n\to0$。这样的全群加权迹无法给出互易律所需的单位模权。读出施加在哪个相位自由度上，因而是模型中可区分的选择。[旋子中心化子与迹权推导](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071372278.md)

把倒置中心移到任何 $t=1/\lambda$ 也不能使这样的全群加权迹满足互易律，因为非零解必为周期序列，不会趋于零。

**一个中心参考点能读出哪些零点？（手工推导）** 固定参考点 $s=1/2$，只移动另一个实节点。写 $s=1/2+x$、$t=1/2+y$，先取 $x,y>0$。在上面的配对坐标中约去各节点的公共因子 $\xi$，偏移 $y$ 处的平方范数是 $L(y)=\sum_{\gamma>0}m_\gamma/(\gamma^2+y^2)$。两节点的点积可用一个分式恒等式逐项求出。记归一化内积为 $h(s,t)$，则

$$
\begin{aligned}
\frac{xy+\gamma^2}{(x^2+\gamma^2)(y^2+\gamma^2)}
&=\frac{1}{x+y}\left(\frac{x}{x^2+\gamma^2}+\frac{y}{y^2+\gamma^2}\right),\\
h(s,t)&=\frac{xL(x)+yL(y)}{(x+y)\sqrt{L(x)L(y)}}.
\end{aligned}
$$

正纵坐标的零点计数估计给出 $0<L(0)=\sum_{\gamma>0}m_\gamma/\gamma^2<\infty$。由 [@prop-zeta-real-axis-sign] 和 [@prop-xi-zeros-strip-zeros] 得 $\xi(1/2)\ne0$，故中心也给出一个可归一化的向量。各项由 $m_\gamma/\gamma^2$ 控制，令 $x\downarrow0$ 得到 $h(1/2,1/2+y)^2=L(y)/L(0)$。按 RH 将 $\xi$ 的阿达马乘积配成因子 $1+y^2/\gamma^2$ 后，取对数导数即得 $2yL(y)=\xi'(1/2+y)/\xi(1/2+y)$。[§31.3 的配对乘积与零点展开](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#sec-ch34-31-3)

把平方读数看作 $u=y^2$ 的函数。其亚纯延拓是 $\sum_{\gamma>0}m_\gamma/[L(0)(u+\gamma^2)]$。离开极点的紧集上级数一致收敛，因为尾项可由 $2m_\gamma/[L(0)\gamma^2]$ 控制。任一正实开区间上的**精确曲线**由恒等定理唯一确定这个延拓。每个极点 $u=-\gamma^2$ 给出一个正纵坐标，留数 $m_\gamma/L(0)$ 的比给出相对重数。若把每个重数都乘同一正整数，归一化曲线保持不变。对于黎曼零点，黎曼–冯·曼戈尔特公式给出按重数计的正零点数 $N(T)\sim T\log T/(2\pi)$，其首项固定了整体比例。[@rem-ch34-li-toeplitz-superexponential-collapse]

**有限次读数怎样围住零点的最小正纵坐标？** 令 $F(u)=L(\sqrt u)/S$，其中 $S=L(0)$。最小正纵坐标记作 $\gamma_1$，写 $a=\gamma_1^2$。令 $p_\gamma=m_\gamma/(S\gamma^2)$，则 $\sum p_\gamma=1$，而 $F(u)=\sum p_\gamma\gamma^2/(\gamma^2+u)$。取步长 $\delta>0$。只读一次 $F(\delta)$ 时，由 $F(0)=1$ 可算得 $(1-F(\delta))/\delta=\sum p_\gamma/(\gamma^2+\delta)$。每个分母都至少为 $a+\delta$，而最小纵坐标自身至少占有权重 $1/(Sa)$。这分别给出了此读数差的上界和下界。

对整数 $k\ge1$，令 $\Delta_\delta f(u)=f(u+\delta)-f(u)$、$P_k(x)=\prod_{j=1}^k(x+j\delta)$。逐次取差，每次引入一个新的分母。用上一段的两种估计得

$$
D_k=\frac{(-1)^k\Delta_\delta^k F(0)}{k!\delta^k}
  =\sum_{\gamma>0}\frac{p_\gamma}{P_k(\gamma^2)},
\qquad
\frac{1}{SaP_k(a)}\le D_k\le\frac{1}{P_k(a)}.
$$

设归一化读数 $F(0)=1$ 精确，其余各 $F(j\delta)$ 的绝对误差至多为 $\varepsilon$，并以这些读数计算 $\widehat D_k$。差分的二项式系数中，带误差各项的绝对值之和为 $2^k-1$，故 $|\widehat D_k-D_k|\le\eta_k=(2^k-1)\varepsilon/(k!\delta^k)$。对于上述归一化正谱，带误差的读数直接满足 $1\le SaP_k(a)(\widehat D_k+\eta_k)$ 和 $P_k(a)(\widehat D_k-\eta_k)\le1$。对总权重为一的非负离散谱，只要原点读数精确且首点权重满足 $Sa p_0\ge1$，同一估计成立。此处 $Sa p_0=m_{\gamma_1}\ge1$。见 [`noisy_first_atom_enclosure`](lean:D5/S3/Analytic/Stieltjes/NoisyFirstAtom.noisy_first_atom_enclosure)。

下面手算区间端点。取已认证的 $S_+\ge S$。只要数据与上述误差相容且 $\widehat D_k>\eta_k$，就可求两个正根

$$
S_+\ell P_k(\ell)(\widehat D_k+\eta_k)=1,\qquad P_k(r)(\widehat D_k-\eta_k)=1.
$$

因为 $xP_k(x)$ 与 $P_k(x)$ 都在正半轴上严格递增，两式给出 $\ell\le a\le r$，即 $\sqrt{\ell}\le\gamma_1\le\sqrt r$。若 $\widehat D_k\le\eta_k$，上面的差分仍可给出下界，仅凭该阶差分及其误差界尚不能给出有限上界。

还可利用相邻两阶差分收紧右端点。取 $D_0=1$、$\eta_0=0$，则 $D_{k-1}-(a+k\delta)D_k=\sum p_\gamma(\gamma^2-a)/P_k(\gamma^2)\ge0$，所以当 $\widehat D_k>\eta_k$ 时，

$$
a\le\frac{\widehat D_{k-1}+\eta_{k-1}}{\widehat D_k-\eta_k}-k\delta.
$$

取 $\delta=16$、$k=10$。从 $\xi$ 在实轴的函数值与导数可直接算出十个 $F(j\delta)$。中心对称性给出 $S=\xi''(1/2)/(2\xi(1/2))$。区间运算给出 $S<0.023105$，并把每个正节点的绝对误差认证到 $\varepsilon=10^{-15}$ 以内。对左端使用 $S_+=0.023105$，对右端使用相邻差分商。用有理数代入两端的不等式，得到 $14.1338<\gamma_1<14.1432$。十个输入均取自实轴计算，无须先查零点表。[读数与可重放的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7068457253.md)

也可从实轴的欧拉乘积直接求未归一化读数。取 $u_j=196+16j$，$0\le j\le40$，对应的 $s_j=1/2+\sqrt{u_j}$ 均大于 $1$。用前 $25$ 个素数（$p\le97$）的欧拉因子求 $\zeta'/\zeta$，遗漏部分的绝对值至多为 $\int_{97}^\infty(\log x)x^{-s_j}\,dx$。配合 $\xi$ 的其余因子即可包围 $G(u_j)=L(\sqrt{u_j})$。写 $d_k=(-1)^k\Delta_{16}^kG(196)/(k!\,16^k)$。差分后每个纵坐标的贡献为 $m_\gamma/\prod_{j=0}^k(\gamma^2+u_j)$，因此首个纵坐标的重数给出 $d_k\prod_{j=0}^k(a+u_j)\ge1$，相邻两阶给出 $(a+u_k)d_k\le d_{k-1}$。在 $k=40$ 处用区间算术检验两端，得到 $14.134723<\gamma_1<14.134756$。[欧拉乘积与尾界的独立证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7068568073.md)

有限个精确读数本身也允许不同的正离散谱。在包括原点的 $K$ 个固定采样点上保留读数和 $S$ 时，可以联合移动 $K+1$ 个互异谱点各一份重数。[保持有限采样的谱变形](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7068509921.md)

**哪些球壳夹角可以由两个实谱节点精确取到？** 固定任一实节点 $s>1/2$，让第二个实节点 $t$ 从 $s$ 向右移动。记归一化谱向量为 $x(t)$，内积为 $h(s,t)$。由核公式，$h$ 连续且 $h(s,s)=1$。当 $t>s$ 时，共轭对坐标严格为正，二节点格拉姆矩阵严格正定，故 $0<h(s,t)<1$。下面证明 $t\to\infty$ 时 $h(s,t)\to0$。

写 $v=t-1/2$。在上面的坐标公式中约去公共因子 $\xi(t)$，再把各坐标乘以 $v$。归一化以前，所有坐标的平方和为

$$
S(v)=\sum_{\gamma>0}m_\gamma\,\frac{v^2}{v^2+\gamma^2}.
$$

每个求和项随 $v$ 增大趋于 $m_\gamma$，而正纵坐标有无穷多个，故 $S(v)\to\infty$。归一化后，任一固定零点对的两个坐标的平方和至多为 $m_\gamma/S(v)\to0$。取 $x(s)$ 的有限截断，它与 $x(t)$ 的内积因而趋于零。其余尾部的内积绝对值至多为 $x(s)$ 的尾部范数，因为 $\|x(t)\|=1$。尾部范数可以任意小，所需极限得证。

由介值定理，固定 $s$ 后，$t>s$ 的内积取值恰为 $(0,1)$，即每个锐角都能由一对实谱节点精确实现。取 $s=1$，上文最短弧的目标内积为 $16/17$，配套书示例的目标为 $11/17$，半角读数分别为 $33/34$ 与 $14/17$。用 §31.3 的核公式数值求解，各有一个节点约为 $t=10.964391$、$62.587918$。要同时匹配配套书的九点，还需比较矩阵的秩。$(0,1,4)$ 的三个循环置换组成的矩阵行列式绝对值为 $65$，故这九个三维向量的归一化内积矩阵秩为三。九个互异实谱节点的矩阵秩为九，故无法用同一组节点精确复现这九点的全部内积。

**用单位四元数旋子读出中心曲线（手工推导）。** 记 $S=L(0)$，$F(y^2)=L(y)/S$。依 [@conj-riemann-hypothesis]，非平凡零点组成 $1/2\pm i\gamma$ 的共轭对。用互异正纵坐标 $\gamma$ 和相应重数 $m_\gamma$ 定义概率 $p_\gamma=m_\gamma/(S\gamma^2)$。先按 $p_\gamma$ 抽取正纵坐标 $\gamma$，再取角频率 $W\ge 0$，使其条件密度为 $\gamma e^{-\gamma w}$（$w>0$）。固定单位纯虚四元数 $i$，在 $S^3$ 上取旋子 $q_W(y)=\cos(Wy)+i\sin(Wy)$。由 [@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 中的模型读数，$2\kappa(1,q_W(y))-1=\cos(Wy)$。直接积分，对每个实数 $y$ 得

$$
\mathbb E[2\kappa(1,q_W(y))-1]
=\sum_{\gamma>0}p_\gamma\int_0^\infty\gamma e^{-\gamma w}\cos(wy)\,dw
=\sum_{\gamma>0}p_\gamma\frac{\gamma^2}{\gamma^2+y^2}=F(y^2).
$$

在非负频率上，整条精确曲线唯一确定这个概率律。给 $W$ 配一个独立的公平符号，所得对称分布的特征函数就是上述余弦均值。特征函数唯一确定分布，取绝对值便恢复 $W$。它在 $w>0$ 的密度为 $\sum_{\gamma>0}p_\gamma\gamma e^{-\gamma w}$。算术谱给出混合权与速率，单次读数只需 $S^3$ 内一个固定轴的圆周。把该抽样律和参数 $y$ 的尺度解释为物理场的演化规律，还需要独立的物理依据。

两个位置就能检验单一频率的倍角律。令 $A(y)=F(y^2)$。由 $\cos(2x)=2\cos^2 x-1$ 得 $A(2y)-2A(y)^2+1=2\operatorname{Var}(\cos(Wy))$。单一频率使右端为零。上面的混合密度在 $w>0$ 处为正，因此 $y\ne0$ 时右端严格为正。取 $y=4$，实轴上的区间计算给出 $F(16)=0.975746642870670$、$F(64)=0.916843302283509$，各自误差至多 $10^{-15}$。代入得 $0.01268<F(64)-2F(16)^2+1<0.01269$。[读数的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7068457253.md)

若只用有限个角频率 $w_j\ge0$ 与概率权 $\alpha_j$，全半轴上一致误差至少为 $1$。事实上，紧环面中的相位向量 $(e^{i2^n w_j})_j$ 有收敛子列。其相邻子列时刻之差 $y_\ell$ 趋于无穷，所有 $e^{iy_\ell w_j}$ 却同时趋于 $1$，故 $\sum_j\alpha_j\cos(w_jy_\ell)\to1$。同时，由支配收敛，$F(y_\ell^2)\to0$。因 $0<F\le1$，恒取 $1$ 的单一零频率恰好达到误差 $1$，所以这个界不能改进。

对全部两节点读数 $h(s,t)$ 也有一个有限维障碍。对每个固定 $s>1/2$，前面已得 $h(s,t)\to0$；逐次选取 $s_j>s_{j-1}$，使每个 $i<j$ 都满足 $0<h(s_i,s_j)<1/j$。把节点任意映到固定有限维的实单位球面，像序列必有收敛子列。该子列相邻两像的内积趋于 $1$，相应的 $h$ 却趋于 $0$，故全体节点对上的一致绝对误差至少为 $1$。由 [@thm-ch39-quaternion-product-feature-rank]，任意固定 $N$ 个旋子的乘积读数都有这样的单位特征表示，这一下界也适用于任意非线性的节点到旋子赋值。 [两节点的共用随机旋子构造与有限样本误差](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7068672243.md)

这个下界也能达到（手工推导）。给所有节点配同一组旋子，乘积读数恒为 $1$，由 $0<h\le1$ 知误差不超过 $1$。故对任意固定个数的旋子，全体节点对 $s,t>1/2$ 上的最佳一致误差恰为 $1$。

**四个观测点用几个平面旋子模式（手工推导）？** 取含中心的四个偏移 $x=0,4,8,12$。允许每个模式选取一个正的有效高度，所有观测点共用其高度和权重。只需两个模式就能精确给出这四点之间的全部重合读数。求得的高度约为 $14.930912$、$53.051497$，概率权重依次约为 $0.303376$、$0.696624$。这些高度由所选观测点决定，可以落在算术零点之间。

对任意 $m$ 个互异偏移 $0=x_0<x_1<\cdots<x_{m-1}$，这种组合恰需 $\lceil m/2\rceil$ 个模式。把概率 $p_\gamma$ 放在 $\lambda=\gamma^{-2}$ 处，得到测度 $\mu$。在偏移 $x$，单个模式读出平面向量 $v_\lambda(x)=(1,\sqrt{\lambda}\,x)/(1+\lambda x^2)$。其方向角为 $\arctan(\sqrt{\lambda}\,x)$，长度为该角的余弦。令 $f_x(\lambda)=(1+\lambda x^2)^{-1}$，则 $\int f_x\,d\mu=F(x^2)$。对 $x+y>0$，直接取内积得

$$
v_\lambda(x)\cdot v_\lambda(y)=\frac{x f_x(\lambda)+y f_y(\lambda)}{x+y}.
$$

在 $x=y=0$ 时内积为 $1$。对同一模式取平均就得到未归一化的核 $K(x,y)$，再除以 $\sqrt{K(x,x)K(y,y)}$ 得到两点重合。因此只需求积公式同时精确积分这 $m$ 个函数。令 $D(\lambda)=\prod_{i=1}^{m-1}(1+\lambda x_i^2)$，则每个 $D f_{x_i}$ 都是次数至多 $m-1$ 的多项式。对正测度 $d\mu/D$ 取 $n=\lceil m/2\rceil$ 点高斯求积，其正权重 $c_j$ 对次数至多 $2n-1$ 的多项式精确，节点 $\lambda_j$ 位于支撑区间内部。故 $c_jD(\lambda_j)$ 是所求的模式权重，且因 $f_0=1$ 而总和为一。上面的四点数值也可在 $u=16,64,144$ 用 $(1+a u)/(1+b u+c u^2)$ 插值 $F(u)$，再对分母作因式分解得到。把这两个模式固定下来，在第五个偏移 $x=16$ 得到的中心平方重合约为 $0.779757394$，算术曲线给出 $F(256)\approx0.780326506$。[高斯求积公式](https://dlmf.nist.gov/3.5#v)

最小性可直接从关联表读出。若 $m$ 个节点向量有线性关系，逐模式取第一坐标给出一个在 $\mu$ 的无穷多个支撑点为零的有理函数 $\sum_i a_i f_{x_i}$。乘以 $D$ 得到恒零多项式。各个负极点分别确定 $a_i=0$（$i>0$），剩下的常数也为零。因此核矩阵的秩为 $m$，归一化保持此秩。每个平面模式贡献的矩阵秩至多为二，故少于 $\lceil m/2\rceil$ 个模式无法实现。这个最小数适用于给定的观测点和上述带幅度平面读数。

对有限窗口 $0\le y\le Y$，取截止频率 $T>0$，把 $W>T$ 的概率质量移至 $T$。在 $[0,T]$ 上取含两个端点、最大步长为 $\Delta$ 的网格，按线性插值的两个权重，把区间内每一频率的质量分配给相邻网格点。这样生成的有限概率表的余弦均值 $C(y)$ 满足

$$
\sup_{0\le y\le Y}|F(y^2)-C(y)|\le 2e^{-aT}+\frac{Y^2\Delta^2}{8}
\qquad (0<a\le\gamma_1).
$$

这里 $\gamma_1$ 是最小正纵坐标。第一项用到 $\Pr(W>T)=\sum_\gamma p_\gamma e^{-\gamma T}\le e^{-aT}$，以及两个余弦值之差至多为 $2$。第二项来自 $w\mapsto\cos(wy)$ 的线性插值余项，其二阶导数的绝对值至多为 $Y^2$。

**同一组零点读出整层球壳（手工推导与区间计算）。** 另选一个有限谱测度，使九个壳点共用四个相位函数。将黎曼 $\zeta$ 函数的非平凡零点按正纵坐标 $\gamma_j$ 从小到大编号。在纵坐标 $\gamma$ 上，正整数 $n$ 给出相位 $e_n(\gamma)=\exp(i\gamma\log n)$。取 $n=1,2,3,6$。给第 $4,5,8,12,15$ 个正纵坐标及其相反数分别分配总权 $w_j$，每对平分。于是 $e_m,e_n$ 的加权内积是 $\sum_j w_j\cos(\gamma_j\log(n/m))$。由于 $6=2\cdot3$，四个标签的非零对数频差取绝对值后只有 $\log 2,\log 3,\log(3/2),\log 6$。令这四个余弦和为零，再令权重和为一。区间运算验证此五阶线性系统可逆，按上述次序，其解约为 $(0.105512,0.122932,0.215694,0.451373,0.104488)$，五项均严格为正。用方程的精确解作权，这四个相位函数就是四个正交单位向量。这五对低零点已有区间认证，足以构造此有限测度。RH 给出的全谱结论是每个非平凡零点都在临界线上。[线性系统与可重放的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7064296242.md)

对每个壳点 $p$ 取 $u=p/\sqrt{17}$。将 $u$ 的三个分量分别作为 $e_1,e_2,e_3$ 的振幅，再给每个点加上同一标量坐标 $e_6$，得到单位谱态

$$
x_u=\frac{e_6+u_1e_1+u_2e_2+u_3e_3}{\sqrt2},
\qquad \langle x_u,x_v\rangle=\frac{1+u\cdot v}{2}.
$$

在标准量子比特模型中，可以手工构造一个信道来读出同一张表。把 $e_6,e_1,e_2,e_3$ 依次映到希尔伯特–施密特正交基 $I/\sqrt2,\sigma_x/\sqrt2,\sigma_y/\sqrt2,\sigma_z/\sqrt2$，则 $x_u$ 映为秩一投影 $P_u=(I+u\cdot\sigma)/2$。若 $P_u=z_u z_u^\dagger$，按行、列指标把矩阵排列成双比特向量，就得到 $z_u\otimes\overline{z_u}$。丢弃第二个比特，留下的态恰为 $P_u$。作二结果测量 $\{P_v,I-P_v\}$ 时，分支 $P_v$ 的玻恩权重 $\operatorname{Tr}(P_uP_v)$ 等于上式的谱内积。这样，同一个操作在全部九点上给出对应的半角读数，包括最短弧的 $33/34$ 和配套书标记弧的 $14/17$。这里使用第一章的布洛赫矩阵展开与第二章的秩一测量解释。[@prop-qubit-bloch-core] [@thm-rank-one-born-pairing]

**两个节点给出第二阶的一个态。** 取上述 $H$ 的任意二阶主块，记非对角元为 $h$。严格正定给出 $|h|<1$。将这个块除以迹 $2$，便得到布洛赫向量为 $(h,0,0)$ 的满秩量子态 $B$。它与球心 $I_2/2$ 的双曲距离满足 $\cosh d(B,I_2/2)=1/\sqrt{1-h^2}$。把两个归一化谱向量当作实内积空间中的单位向量（内积取复内积的实部），它们的内积就是 $h$，弦中点的平方范数就是 $(1+h)/2$。因而同一个 $h$ 给出第二阶的态空间距离，也满足第一阶在贝伦德球壳上使用的半角恒等式。要把这个距离换成物理速度或钟慢，还需给出对应的观测过程。[@rem-ch39-axiom-omega-tier2-velocity-and-de-sitter]

把同一个零点高度 $\gamma$ 用作相位输入，还有两种编码可比较。写 $z=2^{i\gamma}$、$w=3^{i\gamma}$。只记录常数与两个单独相位时，单位向量为 $(1,z,w)/\sqrt3$。再记录乘积相位 $zw=6^{i\gamma}$，就得到 $(1,z,w,zw)/2$。若按同一概率分布抽取高度，两种编码各自产生一个混合态。两次独立抽取所得纯态的内积模平方的平均值等于混合态的纯度 $\operatorname{Tr}(\rho^2)$。下面的界比较两种编码的纯度损失。

::: {.theorem #thm-ch39-phase-ensemble-purity title="乘积相位编码的锐系数" lean="D5/S3/Quantum/PureState/PhaseProductFidelity.mixed_coefficient_iff"}
固定整数 $n\ge1$ 与实数 $C$。对复向量 $u=(u_1,\ldots,u_n)$，定义

$$
A(u)=\frac{|1+\sum_k u_k|^2}{(n+1)^2},\qquad
B(u)=\prod_k\frac{1+\Re u_k}{2}.
$$

给定有限个复向量 $v_i$ 和实权 $p_i$。假设所有乘积 $p_i p_j$ 非负，且每个非零权行的各坐标都在闭单位圆盘内。令 $u_{ij,k}=\overline{v_{ik}}v_{jk}$，并记 $L(F)=\sum_{i,j}p_i p_j(1-F(u_{ij}))$。对所有这样的有限系综都有 $L(B)\le C L(A)$，当且仅当 $C\ge(n+1)^2/4$。
:::

::: {.proof}
先略去零权行。对余下的每一对输入，乘积中每一因子都在 $[0,1]$ 内，故一减乘积至多为各因子损失之和。用 $|\sum_k u_k|\le n$ 展开 $A$，即可在每一对输入上得到该界，以非负的 $p_i p_j$ 求和保持不等式。取等权的两行，其中一行全为 $1$，另一行的各坐标为同一个趋于 $1$ 的单位相位，两种损失之比趋于 $(n+1)^2/4$。完整证明由 Lean 内核检查。
:::

在上述两相位编码中 $n=2$，锐系数为 $9/4$。对概率权和单位相位，$L(A)$ 与 $L(B)$ 分别是两个混合态的一减纯度。最优性针对所有有限单位相位系综；应用到给定的零点和权重时得到相同的不等式。

把每个复坐标的模放宽到半径 $R$ 后，$L(A)$ 和 $L(B)$ 仍是按上式计算的代数亏损。零点编码给出的相位模长为一，所以它的概率系综适用 $R=1$ 的纯度界。

只取一行 $(t,t)$，权重为一，$t$ 为非负实数。两个相对坐标都等于 $x=t^2$，两项损失为 $1-(1+2x)^2/9$ 和 $1-(1+x)^2/4$。当 $x\ne1$ 时，后一项除以前一项得 $9(3+x)/[16(2+x)]$。当 $t$ 穿过一时，两项损失同时变号。这使圆盘半径的选择影响允许的下系数。

::: {.theorem #thm-ch39-phase-pair-loss-floor title="两相位读数在圆盘上的锐下系数" lean="D5/S3/Quantum/PureState/PhasePairLossFloor.mixed_lower_coefficient_iff"}
取上文两坐标的 $A,B,L$，固定实数 $R\ge0$ 和 $C$。对所有有限系综，实权满足 $p_i p_j\ge0$，每个非零权行的两个坐标模均至多为 $R$。不等式 $C L(A)\le L(B)$ 对全部这些系综成立的充要条件如下。

$$
\begin{cases}
C\le 9(3+R^2)/[16(2+R^2)],&0\le R\le1,\\
C=3/4,&R>1.
\end{cases}
$$

:::

::: {.proof}
在一对非零权行上，把两个相对坐标记为 $u_1,u_2$，令 $x=(\Re u_1+\Re u_2)/2$。当 $y=R^2\le1$ 时，$x\le y$。在端点系数 $c=9(3+y)/[16(2+y)]$，直接展开得到

$$
(1-B)-c(1-A)=
\frac{(1-x)(y-x)}{4(2+y)}
+\frac{(\Re u_1-\Re u_2)^2}{16}
+\frac{c(\Im u_1+\Im u_2)^2}{9}.
$$

三项均非负。又因相对坐标在单位圆盘内，$A\le1$，所有更小的系数也成立。对任意模的相对坐标，取 $c=3/4$ 时同一展开的首项为 $(1-x)^2/12$，两个平方余项仍非负。以 $p_i p_j$ 求和就得到系综不等式。上面的单行算例在 $R<1$ 时取 $t=R$ 达到端点比值。$R=1$ 时让 $t$ 从下方趋于一，迫使 $C\le3/4$。$R>1$ 时还可从上方趋于一，损失变号又迫使 $C\ge3/4$。完整证明由 Lean 内核检查。
:::

**同一份谱对第三阶的耦合意味着什么？** 取 [§33.9 的单圈输入](ch39-s11-af-gut-arc-field-grand-unification.md#sec-ch39-11-2)，记 $A_i=\alpha_i^{-1}(M_Z)$ 和 $b=(41/10,-19/6,-7)$。在三个扇区加上阈值 $\Delta_i$ 后，共同能标 $\mu$ 的匹配方程是 $A_i=a+t b_i+\Delta_i$，其中 $a=\alpha_U^{-1}$，$t=\log(\mu/M_Z)/(2\pi)$。消去 $a,t$ 得

$$
r(\Delta)=r(A),\qquad r(v)=v_2-\frac{115v_1+218v_3}{333}.
$$

将 $v_2$ 的系数归一为 $1$ 后，其余系数由 $r(1,1,1)=r(b)=0$ 决定。向量 $(1,1,1)$ 与 $b$ 线性无关，所以这个等式也是存在实数解 $a,t$ 的充分条件，物理上的紫外匹配还要求 $a,t>0$。按书中输入 $r(A)\approx3.66403$。若从零点谱算出一个数 $F$ 并给三个逆耦合都加上 $F$，则 $r(F,F,F)=0$，对任何 $F$ 都无法闭合该残差。若阈值形如 $\Delta_i=w_iF$，可检验的条件便是 $F\,r(w)=r(A)$。从统一动力学独立给出三个扇区的权重和谱读数，才会对这个已测出的组合产生定量预言。

**三个低能读数能确定匹配能标吗？（一圈模型，手工推导）** 在上述 Pati–Salam 模型中，取两组重的复标量多重态 $(4,2,1)$ 与 $(6,1,1)$。按超荷、弱、色的顺序，它们对一圈系数的贡献分别为 $D=(2/15,2/3,1/3)$、$C=(2/15,0,1/3)$。例如，第二组是弱单态，故 $C_2=0$。设它们各自具有公共质量 $M_D,M_C$，记 $k=M_D^2/\mu^2$、$c=M_C^2/\mu^2$。固定中间能标与 $\mu$ 之比和其余无量纲阈值。改变 $\mu$ 时，固定比值的质量也随之改变。以 $2\pi A_i$ 为坐标，第一组的阈值项是 $D_i\log(\mu/M_D)=-D_i\log k/2$，第二组同理。

比较两个参数选择，写 $a'=2\pi\alpha_U^{-1}(\mu)$，用 $\delta$ 表示后值减前值，令 $x=\log(\mu_{\mathrm{new}}/\mu_{\mathrm{old}})$、$y=\delta\log k$、$z=\delta\log c$。三个低能读数逐项相同当且仅当

$$
\delta a'\,(1,1,1)+x b-\tfrac12 yD-\tfrac12 zC=0.
$$

用弱分量减去色分量，再用超荷分量减去色分量，清除分母后得到 $23x-y+z=0$ 和 $111x+y+z=0$。两式相加给出 $x=-z/67$，代回第一式及原来的色分量后得到唯一解

$$
(\delta a',x,y)=\left(\frac{23}{134},-\frac{1}{67},\frac{44}{67}\right)z.
$$

例如令 $c$ 加倍，则 $\mu$ 乘以 $2^{-1/67}$，$k$ 乘以 $2^{44/67}$，$a'$ 增加 $(23/134)\log 2$。只要两组参数都处在上述一圈匹配的适用区间，它们就给出相同的三个逆耦合。若能从重粒子谱独立确定质量比 $M_D/M_C$，就能消除这一自由度，因为 $\delta\log(k/c)=-23z/67$。要由此推算牛顿常数 $G$，还须给出引力与匹配能标的关系。例如在自然单位中另行给定无量纲常数 $G\mu^2$ 后，$c$ 加倍才对应 $G$ 乘以 $2^{2/67}$。[@prob-ch34-gravity-dynamics-and-coupling]

**怎样用另一个探针区分这两个能标？（模型假设）** 假设能量 $E$ 经过独立标定，且探针的无量纲响应为 $Q(E)=F((E/\mu)^2)$。取上述两组参数，$\mu_B=2^{-1/67}\mu_A$。在同一探针能量 $E=14\mu_A$ 下，两组参数对应 $u=196$ 与 $v=196\cdot2^{2/67}$。在 $F(u)-F(v)$ 的正谱和中只保留最小纵坐标的一份重数，用上文的 $B=14.1432^2$ 与 $S_+=0.023105$ 得

$$
F(u)-F(v)\ge\frac{v-u}{S_+(B+u)(B+v)}>0.00111.
$$

若每个预测读数的允许误差为 $0.00055$，两者的允许区间互不相交。直接在实轴计算所得读数差约为 $0.00242931$。要用这项比较判定物理能标，须独立建立能量与谱参数的对应。若探针实际响应为 $F((\kappa E/\mu)^2)$，而转换因子 $\kappa>0$ 可调，$\kappa,\mu$ 同比缩放会给出相同的全部读数，探针只能确定 $\mu/\kappa$。[同能量比较与区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7068528778.md)

即使 $\kappa$ 与 $\mu$ 都未知，该模型仍预言一个只依赖能量比的读数。把探针调到 $Q(E_*)=1/2$，再把能量精确加倍，便有 $Q(2E_*)=F(4F^{-1}(1/2))\approx0.330835577358412$。若初次校准的真实读数距半值至多为 $\epsilon$，第二个真实读数相对精确预测的偏差至多为 $4\epsilon$。这是因为 $u>0$ 时 $4F'(4u)/F'(u)\le4$，可从正谱表示逐项求导得到。[半值校准的数值区间与误差推导](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7068618897.md)

系数 $4$ 对一切正谱通用，且不能再小（手工推导）。记某一极的读数为 $z=\gamma^2/(\gamma^2+u)$，它对 $4F'(4u)$ 与对 $F'(u)$ 的贡献之比为 $4/(4-3z)^2$，在 $0<z<1$ 时小于 $4$。把约一半权重放在读数为 $1-\delta$ 的一极，其余放在读数为 $\delta^2$ 的一极，并保持总读数为 $1/2$，则当 $\delta\downarrow0$ 时斜率 $4F'(4u)/F'(u)$ 趋于 $4$。算术谱自己的灵敏度小得多。区间计算（`NUM`）给出半值处的斜率约为 $0.77864$，且当 $0<\epsilon\le0.01$ 时第二个读数的偏差不超过 $0.792\,\epsilon$。

**九点球壳能选出几个重模式？（手工推导与条件模型）** 在 $\{0,\ldots,4\}^3$ 中平方半径为 $17$ 的球壳上，$(4,1,0)$ 有六个坐标置换，$(3,2,2)$ 有三个。把端点归一为 $u_p=p/\sqrt{17}$。对不同端点，半角读数为 $1-\|p-q\|^2/68$。最短弦在原格点坐标下的平方长度为 $2$，例如 $(0,1,4)$ 与 $(1,0,4)$ 之间的弦。交换一对相差一的坐标便得到全部六条最短弦。归一化的弦方向忽略正负号，恰为 $(e_i-e_j)/\sqrt2$（$i<j$）各两次。令 $s=(1,1,1)/\sqrt3$，对六条无向弦各取一次并等权平均方向投影，得到

$$
\rho_{\mathrm{arc}}=\frac{1}{6}\sum_{\|p-q\|^2=2}
\frac{(p-q)(p-q)^{\mathsf{T}}}{\|p-q\|^2}
=\frac{I-ss^{\mathsf{T}}}{2}.
$$

因此最短弧的弦方向选出坐标和为零的平面，两个本征值同为 $1/2$。改用九个端点的等权投影时，对角元为 $1/3$，非对角元为 $8/51$。这时平面上的本征值是 $3/17$，对称轴上另有本征值 $11/17$。若要从真实零点谱字典逐项制备上述等权系综，需要恢复指定的方向态。第四阶采用的算术输入是黎曼 $\zeta$ 函数的非平凡零点实部等于 $1/2$。[从谱字典制备方向态](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7068377889.md) · [最短弦的枚举与量子读出](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7068904202.md)

**阈值模型与区间计算。** 取 $m_0>0$，在 $\rho$ 的支撑空间上指定质量平方算子 $m_0^2\rho$。每个模式承载一份 $(4,2,1)$ 复标量，在标准模型下分解为 $(3,2)_{1/6}$ 和 $(1,2)_{-1/2}$。整个区间使用三代标准模型的规范群和这组新增标量。同一多重态的分量同质量，在该质量处同时开启，采用连续匹配，有限匹配修正与新增汤川耦合均取零。给定 §33.9 在 $M_Z$ 的中心规范耦合，联立两圈规范与一圈汤川方程。初始上型、下型和带电轻子的汤川矩阵平方迹 $\operatorname{tr}(Y_fY_f^*)$ 分别至多为 $1.03,0.001,0.0002$。

令 $\ell=\log(\mu/M_Z)$ 和 $a_i(\ell)=\alpha_i^{-1}(M_Z e^\ell)$，下标依次是统一归一化的超荷（$g_1=\sqrt{5/3}\,g_Y$）、弱与色。在下列每个质量括区内固定阈值后，区间计算验证 $a_1=a_3$ 在 $0\le\ell\le40$ 恰有一个横截交点。在该处读取 $a_2-a_3$，对括区内的阈值连续，因为分段微分方程的解连续依赖切换时刻且交点横截。以下结论对给定包络内的每组汤川初值成立。

- **取最短弦方向。** 两份标量的共同质量为 $M_D=m_0/\sqrt2$。在 $\log(M_D/M_Z)=5.72$ 与 $5.88$ 处，交点残差分别为负与正。由介值定理，能在 $27.80<M_D/\mathrm{TeV}<32.63$ 内选到一个质量，使三支规范耦合在 $4.20\times10^{14}<\mu/\mathrm{GeV}<4.47\times10^{14}$ 相交。[逐质量跑动方程与区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7068707149.md)
- **取全部九个端点方向。** 两个轻模式与一个重模式的质量比为 $M_{\mathrm{heavy}}/M_{\mathrm{light}}=\sqrt{11/3}$。两个轻多重态同时开启，重多重态在第二个阈值开启。在 $\log(M_{\mathrm{light}}/M_Z)=13.19$ 与 $13.32$ 处，交点残差分别为负与正。因此可选 $4.8784\times10^7<M_{\mathrm{light}}/\mathrm{GeV}<5.5557\times10^7$，使三支耦合在 $4.1905\times10^{14}<\mu/\mathrm{GeV}<4.4417\times10^{14}$ 相交。轻质量窗口随模式选择而变。两种算例的 $m_0$ 均由低能规范数据校准。表示、质量算子以及在真实粒子谱中实现这些阈值的动力学仍须独立给出。[九点密度矩阵与双阈值证书](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7068775268.md)

::: {.remark #rem-ch39-jacobi-field-chain title="三维空间上的近邻场链如何重现整条算术响应"}
在同一个三维空间的每一点放一列实标量场 $\phi_0,\phi_1,\ldots$，只用一个外源推动 $\phi_0$。要指定的局部系数是每个场的动能和相邻两场的导数耦合。先保留一个场，取无量纲欧氏变量 $u=s/M^2$，其中 $s=q_E^2$、$M>0$。单位质量项和动能系数 $a_0$ 给出端点响应 $1/(1+a_0u)$。要使斜率等于上文 $F'(0)$，必须取 $a_0=-F'(0)$。第二个场通过边耦合 $b_1$ 进入，二阶系数变为 $a_0^2+b_1^2$。因而曲率已经测得第一条边的强度 $b_1^2=F''(0)/2-a_0^2$。

**从谱到近邻系数（手工推导）。** 对每个互异的正零点纵坐标记 $t_\gamma=\gamma^{-2}$，令 $\mu=\sum_\gamma p_\gamma\delta_{t_\gamma}$，其中 $p_\gamma=m_\gamma/(S\gamma^2)$，$S=\sum_\gamma m_\gamma/\gamma^2$。这是一条支撑在 $[0,t_{\gamma_1}]$ 上的概率测度。其矩 $\mu_k=\int t^k\,d\mu=(-1)^kF^{(k)}(0)/k!$。按正首项系数将 $1,t,t^2,\ldots$ 正交归一化，记所得多项式为 $P_n$，约定 $P_{-1}=0$、$P_0=1$。支撑紧且有无穷多个点，多项式在 $L^2(\mu)$ 中稠密，每步归一化的范数都为正。乘法算子 $T:f(t)\mapsto tf(t)$ 自伴，且 $tP_n$ 与各个次数低于 $n-1$ 的多项式正交，于是得到三对角 Jacobi 矩阵 $J$，其递推为

$$
tP_n=b_{n+1}P_{n+1}+a_nP_n+b_nP_{n-1},\qquad b_0=0,\quad b_{n+1}>0 .
$$

此约定下 $\mu$ 唯一确定整条链，改变基向量符号可改变相邻边的符号。它刻画的是端点循环生成的部分，额外的正交场可对端点不可见。$J$ 为正、单射且为迹类，因为互异非零本征值正是 $t_\gamma$，各在循环空间出现一次，$\operatorname{Tr}J=\sum_\gamma t_\gamma\le S$。谱中的聚点 $0$ 没有本征向量，因为 $\mu(\{0\})=0$。[正交多项式三项递推，DLMF §18.2](https://dlmf.nist.gov/18.2)

**场的归一化（自由场模型）。** 对欧氏四动量，取无量纲逆传播子 $I+(s/M^2)J$。单位矩阵给出质量项，动能矩阵 $J$ 在场序号上只连近邻。对谱本征值 $t_\gamma$ 将场重标度，使其动能系数为一，所得质量平方为 $B_\gamma=M^2/t_\gamma$。由 $e_0\leftrightarrow 1$，端点响应和归一化传播子分别是

$$
[(I+uJ)^{-1}]_{00}=\int\frac{d\mu(t)}{1+ut}=F(u),\qquad
D(s)=\frac{F(s/M^2)}{M^2}=\sum_\gamma\frac{p_\gamma B_\gamma/M^2}{s+B_\gamma}.
$$

因此 $F(s/M^2)$ 的极点留数为 $p_\gamma B_\gamma$。归一化端点场 $\phi_0/M$ 的传播子为 $D$，其留数为 $m_\gamma/S$。在循环链内，每个互异纵坐标对应一个规范归一的模式 $\psi_\gamma$，与端点源的耦合为 $\sqrt{m_\gamma/S}$。等价地，可扩大场空间，对每个重数副本取独立自由场 $\varphi_{\gamma,j}$，并令 $\psi_\gamma=m_\gamma^{-1/2}\sum_{j=1}^{m_\gamma}\varphi_{\gamma,j}$。端点源此时耦合到 $S^{-1/2}\sum_{\gamma,j}\varphi_{\gamma,j}$，与对称组合正交的模式对这个源不可见。其二点函数有正谱，类空间隔处对易子为零。零点计数的多项式增长使这组和在时空涂抹后定义广义自由场。总留数 $\sum_\gamma m_\gamma/S$ 发散，因此按这个源归一，形式上的等时正则对易系数发散。模型使用一列生活在同一三维空间的场，序号记录内部模式。它以整条零点谱和尺度 $M$ 为输入，基本作用量是否选择这些系数仍待物理推导。

**把每个位置换成三维旋子场。** 取 $J$ 的前 $n$ 行列主块 $J_n$。在同一四维欧氏时空（一个时间、三个空间坐标）上，将每个场写为相对于共同参考旋子的单位四元数 $U_i=q_*^{-1}q_i\in\mathrm{SU}(2)$，设 $A_{i\mu}=U_i^{-1}\partial_\mu U_i$、$h_i=1-\operatorname{Re}U_i=2[1-\kappa(q_*,q_i)]$。给虚四元数配标准点积，选择欧氏作用量密度 $\mathcal L_E=(2M^2)^{-1}\sum_{i,j,\mu}(J_n)_{ij}\langle A_{i\mu},A_{j\mu}\rangle+\sum_i(h_i+\lambda h_i^2)$，其中 $\lambda\ge0$。在重合构型令 $U_i=\exp v_i$，最低阶有 $A_i=dv_i$、$h_i=|v_i|^2/2$。于是平方动量 $s$ 处的 Hessian 为 $(I_n+sJ_n/M^2)\otimes I_3$，沿任一单位内部方向测得的端点线性响应为 $F_n(s/M^2)=[(I_n+sJ_n/M^2)^{-1}]_{00}$。每个位置有三个内部切向自由度。沿经过重合点的单位速率大圆 $U=\exp(\theta e)$（$e$ 为单位虚四元数），单站静势为 $V(\theta)=1-\cos\theta+\lambda(1-\cos\theta)^2$，故 $V^{(4)}(0)/V''(0)=6\lambda-1$。$\lambda=0$ 与 $\lambda=1/6$ 给出同一小振动谱，四阶导数比分别为 $-1$ 与 $0$。作用量的选择是这个有限链实现的额外物理输入。[§32.1 的三维场组合](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md)

对此单站势，一项可检验的附加条件足以选定其形状。设各向同性势 $E_a(q)=f(a\cdot q)$ 连续且非常数。若开角固定为 $2\alpha$（$0<\alpha<\pi/2$）的两个等强源，在所有 $q$ 上的势能之和都等于中点处同形单源的正倍数加常数，则 $f$ 为仿射函数，强度倍数为 $2\cos\alpha$。在重合处令能量为零并规定刚度 $k>0$，得 $V(\theta)=k(1-\cos\theta)$。若相对中点等角的两个方向给出不同的双源能量，即可反驳此条件。仿射结论使用全部方向上的等式。 记 $c=\cos\alpha$，$d=\sin\alpha$，$g=f-f(0)$。沿两源张成平面，等式写成 $g(cx+dy)+g(cx-dy)=Kg(x)$，适用于 $x^2+y^2\le1$。取 $y=0$ 得 $2g(cx)=Kg(x)$。固定 $|x|<1$，改变小量 $dy$，在 $cx$ 附近得到中点等式。连续性使 $g$ 在 $(-c,c)$ 上仿射，缩放等式把仿射性延至 $[-1,1]$。斜率非零给出 $K=2c$。

取相隔四维欧氏距离 $r>0$ 的两点。令 $K_1$ 为第二类修正贝塞尔函数，$k(v)=vK_1(v)$。时空二点函数为 $C(r)=(4\pi^2Sr^2)^{-1}\sum_\gamma m_\gamma k(Mr\gamma)$。用最低质量选取距离 $M\gamma_1 r=1$，本模型给出 $C(2r)/C(r)=0.05293078803893837\ldots$。单取同一最低极点则为 $K_1(2)/(2K_1(1))=0.11618558043462179\ldots$。源的整体归一在比值中消去（区间计算）。[时空涂抹、512 个零点的区间与全尾上界](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071271301.md)

**探针耦合到几个相邻位置时，中性流读数如何改变？** 令 $x_\gamma=t_\gamma/t_{\gamma_1}$，并把两个物理流的内部耦合取为同一实向量 $P(J/t_{\gamma_1})e_0$ 的常数倍，$P(1)=1$ 保留最低极点标定。若 $P$ 次数至多为 $d$，源只作用在前 $d+1$ 个场。反过来，因每条边权非零，$e_0,J e_0,\ldots,J^d e_0$ 张成这 $d+1$ 个位置。各个规范模式的留数正比于 $m_\gamma P(x_\gamma)^2$。因 $x_\gamma\to0$，总留数有限当且仅当 $P(0)=0$。此时 $P(x)=O(x)$，而 $\sum m_\gamma x_\gamma^2$ 收敛。在 [@rem-ch39-neutral-current-pole-test] 的树级横向中性流解释下，最低零点单重，零动量系数相对于最低极点的比为 $R(P)=\sum_\gamma m_\gamma x_\gamma P(x_\gamma)^2$。

前两个位置只允许 $P(x)=x$，给出 $R=1.1497699341\ldots$、$g_A^{\nu_\mu e}\approx-0.576507$。对前三个位置，写 $P(x)=x[1+c(x-1)]$。最小化 $R(P)=\sum_\gamma m_\gamma x_\gamma^3[1+c(x_\gamma-1)]^2$ 得 $c\approx1.557449841$、$R_{\min}=1.00436924195\ldots$。同一极点标定给出 $g_A^{\nu_\mu e}\approx-0.50360145$，落在 CHARM II 报告的 $-0.503\pm0.017$ 区间内。同一选择还预言，质量为最低极点的 $1.4873$ 倍时，第二极点的耦合乘积与第一极点之比约为 $0.00439603$。该读数与实验截面的联系还需要宽度和干涉信息。对比使用轻费米子横向近似、零独立接触项与树级外推。共同源、有限总留数及最小化准则均是物理模型的附加条件。原端点场仍给出上文的 $F$。 [三位置探针的误差区间与重放计算](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071449529.md)

**截断后保留哪些读数？** 取前 $n\ge1$ 个场的主子矩阵 $J_n$。$(J^k)_{00}$ 是从端点出发并返回的 $k$ 步路径权重和。要触及被删去的站点 $n$ 并返回，至少需要 $2n$ 步，恰好 $2n$ 步时只有一路向前再原路返回的路径。因此前 $2n-1$ 阶及零阶矩全部保留，第 $2n$ 阶首次少了 $(b_1\cdots b_n)^2$。该端点递推恒等式适用于任意实对角、实边权，编号 $j$ 的 Lean 边权对应本节的 $b_{j+1}$（[`first_omitted_moment`](lean:D5/S3/Quantum/Jacobi/EndpointMomentTruncation.first_omitted_moment)）。若 $n\ge1$ 且前 $n-1$ 条边权平方的乘积 $Q$ 已知并且非零，第 $2n$ 阶的实测差额 $\Delta$ 给出 $|b_n|=\sqrt{\Delta/Q}$。反过来，精确矩 $\mu_0,\ldots,\mu_{2n-1}$ 足以算出 $J_n$，因为对角项 $a_j=\int t P_j(t)^2\,d\mu$ 只用到 $2j+1$ 阶，而相邻边可由正交化范数求得。一个场由 $\mu_1$ 定出，连接第二个场还需 $\mu_2$。数值为 $a_0=\mu_1=0.00160885567459714\ldots$、$b_1=\sqrt{\mu_2-\mu_1^2}=0.00191089779208802\ldots$（256 位球算术）。[首个场与邻边的区间计算](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071254121.md)

在给定动量范围内还可以控制整条近似曲线。记 $F_n(u)=[(I+uJ_n)^{-1}]_{00}$、$T=\gamma_1^{-2}$，取 $0\le u\le U$。令 $H_n(t)=\det(tI-J_n)$。当 $u>0$，多项式 $[H_n(-1/u)^2-H_n(t)^2]/(1+ut)$ 的次数至多为 $2n-1$，且 $H_n$ 在截断谱上为零。对两条测度积分并利用矩相等，得到 $F-F_n=H_n(-1/u)^{-2}\int H_n(t)^2/(1+ut)\,d\mu>0$。再将 $(1+ut)^{-1}$ 以 $t=T/2$ 为中心作 $2n-1$ 次几何级数逼近，余项绝对值至多为 $[UT/(2+UT)]^{2n}$。两条概率测度各贡献不超过这个余项的积分误差，故 $0\le F(u)-F_n(u)\le 2[UT/(2+UT)]^{2n}$。在 $u=0$ 两条曲线均为一。[有限动量区间误差的推导](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7071301055.md)
:::

**截断误差的精确上界（手工推导）。** [@rem-ch39-jacobi-field-chain] 末尾的几何级数界可以收紧到不能再改进的常数。设 $\mu$ 为 $[0,T]$ 上的概率测度，$n\ge1$，$u>0$，$F(u)=\int(1+ut)^{-1}\,d\mu(t)$。截断响应 $F_n(u)=[(I+uJ_n)^{-1}]_{00}$ 就是这个积分的 $n$ 点高斯求积；$\mu$ 的支撑至多有 $n$ 点时约定 $F_n=F$。令 $\beta=(\sqrt{1+uT}-1)/(\sqrt{1+uT}+1)$，则

$$
0\le F(u)-F_n(u)\le\frac{4\beta^{2n}}{(1+\beta)^2},
$$

左边取等当且仅当 $\mu$ 的支撑至多有 $n$ 点，右边恰由一个 $\mu$ 取等。先看上界。设 $\mu$ 的支撑多于 $n$ 点。前面的误差公式说明，$F-F_n$ 等于 $\int p(t)^2/(1+ut)\,d\mu(t)$ 在满足 $p(-1/u)=1$、次数至多 $n$ 的实多项式中的最小值：这样的 $p$ 与 $H_n/H_n(-1/u)$ 相差 $(1+ut)r$，$r$ 的次数低于 $n$，由正交性交叉项为零。令 $x=2t/T-1$，以 $\tau_k(\cos\phi)=\cos k\phi$ 记切比雪夫多项式，取 $q=[\tau_n(x)+\beta\tau_{n-1}(x)]/(1-\beta)$。因 $uT=4\beta/(1-\beta)^2$，当 $x=\cos\phi$ 时 $1+ut=|1+\beta e^{i\phi}|^2/(1-\beta)^2$，而 $q=\operatorname{Re}[e^{in\phi}(1+\beta e^{-i\phi})]/(1-\beta)$，故在 $[0,T]$ 上 $q^2\le1+ut$。在 $t=-1/u$ 处 $x=-(1+\beta^2)/(2\beta)$，$|q(-1/u)|=(1+\beta)/(2\beta^n)$。取 $p=q/q(-1/u)$ 即得上界。

再看取等。$q/\sqrt{1+ut}=\cos\psi$，其中 $\psi=n\phi-\arg(1+\beta e^{i\phi})$ 从 $0$ 严格增到 $n\pi$，所以 $q^2=1+ut$ 恰在 $n+1$ 个点 $t_0,\ldots,t_n$ 上成立，其中含 $0$ 与 $T$，$q$ 在相邻两点反号。给 $t_j$ 以正比于 $1/|q(t_j)\prod_{i\ne j}(t_j-t_i)|$ 的权重，由 $n$ 阶差商对低于 $n$ 次的多项式为零，$q$ 与这些多项式正交，因而正比于 $H_n$，等号成立。反过来，取等迫使 $\int q^2/(1+ut)\,d\mu=1$，$\mu$ 只能支撑在这 $n+1$ 点上，且每点都出现，否则误差为零；极小多项式唯一，所以 $q$ 正比于 $H_n$，正交条件定出权重。右端随 $u$ 递增，因此对每个 $U>0$，它在 $u=U$ 处的值是 $0\le u\le U$ 上对全体这样的测度都成立的最小常数。零点谱有无穷多个原子，对它两个不等号都是严格的。链上每多保留一个站点，前面的界乘以因子 $[UT/(2+UT)]^2=[2\beta/(1+\beta^2)]^2$，这里的界乘以更小的 $\beta^2$（$\beta$ 取 $u=U$ 处的值）。取 $T=\gamma_1^{-2}$、$U=256$、$n=5$，上界由约 $1.65\times10^{-4}$ 降到约 $3.33\times10^{-7}$。

::: {.remark #rem-ch39-fifteen-arithmetic-probes title="十五个比较设置怎样检验三维场的组合"}
在 [@rem-ch39-jacobi-field-chain] 的同一算术链上，只激发前五个位置，每个位置使用一个实源系数。零欧氏动量处的无量纲传播子为 $I$，所以实源 $x,y$ 的交叉响应是 $x\cdot y$。取五个单位基向量 $e_i$，再取十个等强同相的双站源 $v_{ij}=(e_i+e_j)/\sqrt2$（$1\le i<j\le5$）。双站源的归一化交叉响应为 $e_i\cdot v_{ij}=1/\sqrt2$。若探测器将两个单位源的响应读为相同结果概率 $\kappa(x,y)=(1+x\cdot y)/2$，则两个正交单站源给 $1/2$，而 $e_i$ 与 $v_{ij}$ 给 $(1+1/\sqrt2)/2$。相干相加、归一化及上述概率读出均是探测器的操作假设。五维记录的是独立源方向，所有位置共用三维空间。

**算术链需要几个位置？** 在 $L^2(\mu)$ 中，$P_0,\ldots,P_4$ 是正交归一的前五个多项式，$P_{i-1}(J)e_0$ 恰为第 $i$ 个站点的单位源。它们及其成对相干和实现了这十五个设置。凡支撑紧且有无穷多点的正谱测度都给出同一单位基读数，谱的算术数据进入多项式的系数。对于本章的算术测度，若还要求每个源有有限的正则总留数，上文的条件 $P(0)=0$ 使次数至多为四的允许多项式构成四维空间。此时六个位置恰好足够：在 $t^2d\mu$ 下将 $1,t,\ldots,t^4$ 正交归一化得 $Q_0,\ldots,Q_4$，则 $tQ_i$ 在 $d\mu$ 下正交归一，并都在谱变量 $t=0$ 处为零。

**固定权重的单旋子混合能达到怎样的精度？** 在每个单场内，为各设置选取单位四元数 $q_i,q_{ij}\in S^3\subset\mathbb R^4$，并用实点积给出概率 $(1+q\cdot q')/2$。不同场可用任意与设置无关的共同概率权重混合。令 $s_{ij}=q_i\cdot q_j$，五个 $q_i$ 的格拉姆矩阵 $G$ 的迹为五、秩至多为四，故 $\operatorname{Tr}G^2\ge25/4$，即 $\sum_{i<j}s_{ij}^2\ge5/8$。反三角不等式给出

$$
D=\sum_{i<j}\|q_i+q_j-\sqrt2\,q_{ij}\|^2
 \ge\sum_{i<j}\frac{2s_{ij}^2}{(1+\sqrt{1+s_{ij}})^2}
 \ge\frac{5}{4(1+\sqrt2)^2}.
$$

展开每项得到 $4+2s_{ij}-2\sqrt2(q_i\cdot q_{ij}+q_j\cdot q_{ij})$。这个表达式对三十个点积读数是仿射的，因此对单场取平均仍服从同一下界。目标表逐项给 $D=0$。令 $\delta$ 为这三十个概率中最大的绝对误差。由点积 $2\kappa-1$ 可知 $D$ 的偏差至多为 $20(2+4\sqrt2)\delta$。故任何这种固定混合都有 $\delta\ge 5/[80(1+\sqrt2)^2(2+4\sqrt2)]>0.00140048$。[@thm-ch39-fifteen-setting-gap] 给出单场与有限混合的两条界。对共同分布积分，得到连续混合的结论。

这个常数还可以收紧（手工推导）。五个 $q_i\in\mathbb R^4$ 线性相关，取 $G$ 的单位核向量 $w$，记 $x_{ij}=w_iw_j$，则 $\sum_{i<j}x_{ij}s_{ij}=-1/2$，$|x_{ij}|\le1/2$。对 $u<1$，配方给出 $2(\sqrt{1+s}-1)^2\ge2us-2u^2/(1-u)$。取 $u=-x_{ij}/2$ 相加，得 $D\ge\frac12-\frac12\sum_{i<j}x_{ij}^2/(1+x_{ij}/2)\ge\frac12-\frac12\sum_{i<j}(x_{ij}^2-x_{ij}^3/2+x_{ij}^4/3)$。令 $S=\sum_iw_i^4\ge1/5$。由 $\sum_{i<j}x_{ij}^3\ge-\frac12\sum_iw_i^6$、切比雪夫和不等式 $\sum_iw_i^6\le(6S-1)/5$ 与延森不等式 $\sum_iw_i^8\ge S^3$，得 $D\ge\frac{11}{40}+\frac S{10}-\frac{S^2-S^3}{12}$。右端随 $S$ 递增，所以 $D\ge877/3000$，从而 $\delta\ge877/[60000(2+4\sqrt2)]>0.0019089$。只靠总和 $D$ 到不了最佳值。让三个 $q_i$ 彼此的点积为 $-0.185$，另两个的点积为 $-0.217$，两组之间的点积都为 $\sqrt{0.63\cdot0.783/6}$，$q_{ij}$ 取归一化和，便有 $D<0.29980$，所以这样得到的下界总低于 $0.0019578$。

**最佳精度恰是多少？** 恰为 $\delta^\ast=0.00200950946\ldots$（计算机辅助的证明：书面论证，加一项用整数运算完成的有限核验）。记 $r(s)=\sqrt{2+2s}$，$\beta=\frac12\sqrt{1+3\alpha}$。在 $-\frac13\le\alpha\le0$ 上，方程 $12\alpha+8\beta+6r(\alpha)+4r(\beta)=10\sqrt2$ 恰有一个解 $\alpha^\ast=-0.2022966\ldots$，相应的 $\beta^\ast=0.3134924\ldots$，并且

$$
\delta^\ast=\frac{3\alpha^\ast+2\beta^\ast}{10}.
$$

对任何固定混合（权重也可以连续分布），三十项误差中的最大者都不小于 $\delta^\ast$。若不计每次赋值各自的整体旋转或反射，达到它的混合只有一种：五次赋值各占 $\frac15$，第 $k$ 次以 $q_k$ 为顶点，其余四个向量绕它排成正四面体，与它的点积都是 $\beta^\ast$，彼此的点积都是 $\alpha^\ast$，$q_{ij}$ 则取 $q_i+q_j$ 的归一化。这可以手算核对。一对 $i,j$ 在五次中有两次含顶点，所以 $q_i\cdot q_j$ 的平均是 $(3\alpha^\ast+2\beta^\ast)/5=2\delta^\ast$，$q_i\cdot q_{ij}$ 的平均是 $[3r(\alpha^\ast)+2r(\beta^\ast)]/10=0.7030877\ldots=1/\sqrt2-2\delta^\ast$。三十项概率误差于是全都等于 $\delta^\ast$。

误差不能更小，是因为每一次赋值都满足 $\bar t-\lambda\bar s\le H$。这里 $\bar s$ 是十个 $q_i\cdot q_j$ 的平均，$\bar t$ 是二十个 $q_i\cdot q_{ij}$ 与 $q_j\cdot q_{ij}$ 的平均，$\lambda=0.3570936\ldots$，$H=0.7016525\ldots$，等号恰在上述五种构形取得。误差为 $\delta$ 的混合使左边的平均至少是 $1/\sqrt2-2(1+\lambda)\delta$，故 $\delta\ge(1/\sqrt2-H)/[2(1+\lambda)]=\delta^\ast$。这条不等式仍从线性相关 $\sum_iy_iq_i=0$ 出发配方，只是 $y$ 不再取单位长，而是对每个方向另选长度，所得上界只含 $y$。重排下标后，计算机用 $3277$ 个小盒盖住 $y$ 的全部方向，逐盒核验。所以，只要能断定三十个概率与各自的目标值都相差不到 $\delta^\ast$，就排除了全部固定混合；若只能断定相差都不超过 $\delta^\ast$，上述混合仍然相符。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2af907c0c87c9a8f1c58bc3206773040143d7618/experiments/quantum-geometry/ch39-structure-theorems/single-rotor-mixtures-fifteen-settings.md)

**换成五个实际的算术节点会怎样？** 取相对临界线的无量纲偏移 $x_i=0,10^3,10^6,10^9,10^{12}$，以 $u_i$ 表示上文相应的归一化零点特征向量。由 RH 的零点配对式，$H_{ij}=u_i\cdot u_j=[x_iL(x_i)+x_jL(x_j)]/[(x_i+x_j)\sqrt{L(x_i)L(x_j)}]$（$i<j$）。256 位区间计算给出各 $H_{ij}>0$，且 $\sum_{i<j}H_{ij}=0.448710272053079\ldots$。仅用这五个设置时有一个显式的单旋子混合。在 $\epsilon\in\{-1,1\}^5$ 上取权重 $2^{-5}(1+\sum_{i<j}H_{ij}\epsilon_i\epsilon_j)$，给第 $i$ 个设置赋实四元数 $\epsilon_i$。权重为正，在符号立方体上求和给出总重一及 $\mathbb E(\epsilon_i\epsilon_j)=H_{ij}$。

这一点推广到整条实轴（手工推导）。给定 $\gamma_j,m_j>0$，$\sum_jm_j/\gamma_j^2<\infty$，取 $f_j(x)=\sqrt{m_j}/(ix-\gamma_j)$。以 $h_{\gamma,m}(x,y)$ 表示这些向量归一内积的实部，它在 $x+y=0$ 时也定义良好。取实际黎曼零点的正纵坐标及重数时，它就是上文的 $h(1/2+x,1/2+y)$。存在一个随机相位函数 $U:\mathbb R\to S^1$，其概率分布对所有节点对相同，使 $h_{\gamma,m}(x,y)=\operatorname{Re}\mathbb E[U(x)\overline{U(y)}]$ 同时对所有实 $x,y$ 成立。证明先截取 $n$ 个频率，置 $Q(z)=\prod_j(z-\gamma_j)$。把 $\operatorname{diag}(\gamma_j^2)$ 压缩到向量 $(\sqrt{m_j})_j$ 的正交补，记所得特征值为 $\lambda_k^2$。在使这一压缩成为 $\Lambda^2=\operatorname{diag}(\lambda_k^2)$ 的基中，以 $B$ 记 $\operatorname{diag}(\gamma_j)$ 的压缩。由 $B^2\preceq\Lambda^2$ 与平方根的算子单调性得 $0\preceq B\preceq\Lambda$，故 $C=\Lambda^{-1/2}B\Lambda^{-1/2}$ 满足 $0\preceq C\preceq I$。取 $p_\sigma=2^{1-n}\det(I+\operatorname{diag}(\sigma)C)=2^{1-n}\det(I+C^{1/2}\operatorname{diag}(\sigma)C^{1/2})\ge0$，主子式展开给出总和一与 $\sum_\sigma p_\sigma\prod_{k\in T}\sigma_k=\det C_{TT}$，这就是一组符号 $\sigma_k=\pm1$ 的共同概率。它使多项式 $P_\sigma(z)=\prod_{k=1}^{n-1}(z-\sigma_k\lambda_k)$ 的乘积平均等于截断特征核乘以两个 $Q$ 因子后再除以 $\sum_jm_j$，因为按余子式公式和上述展开，两者同为 $\det(zwI-(z+w)B+\Lambda^2)$，其中 $z=ix$、$w=-iy$。因为 $|P_\sigma(ix)|^2=\prod_k(x^2+\lambda_k^2)$ 与符号无关，设 $U_\sigma(x)$ 是 $P_\sigma(ix)/Q(ix)$ 的相位，则截断实核等于 $\operatorname{Re}\sum_\sigma p_\sigma U_\sigma(x)\overline{U_\sigma(y)}$，其中 $p_\sigma$ 为符号的概率。全谱极限中，概率测度在紧积空间 $(S^1)^{\mathbb R}$ 上有弱星聚点，每一对节点的相关都是连续柱函数，所以一个聚点给出整条实轴的共同分布。对于 $k$ 个固定节点，实格拉姆表仅有 $k(k-1)/2$ 个非对角条目，Carathéodory 定理给出至多 $1+k(k-1)/2$ 组相位赋值。制备两个原始源的相干和需要额外的物理操作。[行列式构造与全谱极限](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7072433341.md)；[实插值的独立推导](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7072426337.md)

现在额外制备十个同相和源 $z_{ij}=(u_i+u_j)/\sqrt{2+2H_{ij}}$，仍以 $\sqrt2$ 为比较系数。每对贡献 $\|u_i+u_j-\sqrt2\,z_{ij}\|^2=(\sqrt{2+2H_{ij}}-\sqrt2)^2$。十项总和为 $D_\xi=0.031033094894010\ldots$，低于单旋子混合下界 $B=5/[4(1+\sqrt2)^2]$。由上述三十对概率的误差界，$\delta\ge(B-D_\xi)/[20(2+4\sqrt2)]>0.00119783525450$；用收紧后的 $877/3000$ 代替 $B$，下界升到 $0.0017063$（手工推导）。让各对设置带上不同的权重，上面求最佳精度的方法就把这张目标表的最小误差定在 $0.001785395$ 与 $0.001785396$ 之间，上端来自十次赋值的一个显式混合（计算机辅助的证明，[推导与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2af907c0c87c9a8f1c58bc3206773040143d7618/experiments/quantum-geometry/ch39-structure-theorems/single-rotor-mixtures-fifteen-settings.md)）；这个最小误差的精确表达式仍未知。这些界都针对单旋子混合对目标表的拟合。把两种预言用于实验，要求装置能制备并校准十个相干和源，且按半角规则读数。[实际节点的区间计算与复现代码](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7072394125.md)

在这类两两实点积比较中，十五也是可以排除固定权重单旋子混合的最少设置数。至多十四个单位向量的任意格拉姆表都可写成秩至多四的单位对角格拉姆表的凸组合。理由是 $n\times n$ 单位对角实半正定矩阵集合的极点，其秩 $r$ 满足 $r(r+1)/2\le n$，$n\le14$ 时 $r\le4$（R. Grone, S. Pierce & W. Watkins, “Extremal correlation matrices”, *Linear Algebra Appl.* **134**, 63–70, 1990，[DOI](https://doi.org/10.1016/0024-3795(90)90006-X)，此处据 J. Kiukas 与 J.-P. Pellonpää 的转述，[arXiv:math/0612537](https://arxiv.org/abs/math/0612537)，`文献结果`）。 [降秩分解与设置数下界](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7072463348.md)

有限维紧凸集的每一点都是极点的凸组合，而秩至多为四的极点就是一次四维赋值，所以十四个设置的任何表都能由固定混合逐项精确给出（手工推导）。把四换成 $d$，同一论证说明设置少于 $(d+1)(d+2)/2$ 个时总能精确复现。

上述三十次比较也缺一不可（手工推导）。取 $\mathbb R^4$ 的正交归一基 $f,q_3,q_4,q_5$。若略去 $\{1,2\}$ 这一次比较，令 $q_{12}=f$，让 $q_1,q_2$ 独立地取 $\pm f$，均值各为 $f/\sqrt2$，其余 $q_{ij}=(q_i+q_j)/\sqrt2$。若略去 $1$ 与配对设置 $12$ 的比较，令 $q_2=f$，$q_1=\pm f$ 各占一半，$q_{12}=(f+q_3)/\sqrt2$，其余配对设置同上。两种情形下，剩下的二十九项都与目标表完全相同，其他情形由重排下标得到。更强的结论也成立：对任意维单位向量的任意一张表，略去任一次比较后，其余二十九项都能由固定混合精确复现；对每个 $d$，排除 $d$ 维单位向量的固定混合所需的最少设置数恰为 $(d+1)(d+2)/2$（M. E.-Nagy, M. Laurent & A. Varvitsiotis, “Forbidden minor characterizations for low-rank optimal solutions to semidefinite programs over the elliptope”, *J. Combin. Theory Ser. B* **108**, 40–80, 2014，引理 3.5 与定理 4.2，编号依 arXiv:1205.2040v2，[DOI](https://doi.org/10.1016/j.jctb.2014.02.011)，`文献结果，未在本书形式化`）。

上文整条实轴上的随机相位不能换成随机符号（手工推导）。若 $k(x,y)=\mathbb E[\epsilon(x)\epsilon(y)]$ 且 $\epsilon=\pm1$，则 $1-k(x,y)=2\,\mathbb P(\epsilon(x)\ne\epsilon(y))$ 满足三角不等式。归一化特征向量 $v=f/\|f\|$ 满足 $1-h_{\gamma,m}(x,y)=\|v(x)-v(y)\|^2/2$，在每个 $x\ne0$ 处可微；它的每个分量的辐角导数都不为零，故 $v'(x)\ne0$。于是步长 $\eta\to0^+$ 时，$1-h_{\gamma,m}(x,x+2\eta)$ 约为 $1-h_{\gamma,m}(x,x+\eta)$ 与 $1-h_{\gamma,m}(x+\eta,x+2\eta)$ 之和的两倍，三个足够近的等距节点就已违反三角不等式。所以在任何正长度的区间上，$h_{\gamma,m}$ 都不是随机符号函数的两点相关。上面五个相距很远的节点有符号混合，与此不冲突。

**两个量子比特怎样复现全部读数？** 算术节点及其十个和源都在五个向量的实张成空间中。取一组正交归一基，便可对两组十五设置使用同一读出。 取 Pauli 矩阵 $X,Y,Z$ 及单位阵 $I$，在 $\mathbb C^2\otimes\mathbb C^2$ 上令 $\Gamma=(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y,Z\otimes Z)$。这五个无迹厄米矩阵两两反对易且平方为单位阵。设置 $x$ 对应二值可观测量 $A_x=\sum_i x_i\Gamma_i$，其结果 $a=\pm1$ 的投影为 $\Pi_a^x=(I_4+aA_x)/2$。从 $I_4/4$ 出发，用 Lüders 规则先测 $A_x$ 再测 $A_y$。利用 $\operatorname{Tr}(A_xA_y)=4x\cdot y$，联合概率为 $\operatorname{Tr}(\Pi_b^y\Pi_a^x)/4=(1+ab\,x\cdot y)/4$。相同结果的概率恰为 $\kappa(x,y)$。这给出了使用联合可观测量、顺序读出和张量积的物理实现条件。 独立的四维误差界见 [@thm-ch39-fifteen-setting-gap]。

**初态的秩怎样决定能级数？** 仍只用二值投影与顺序 Lüders 更新，要求三十个相同结果概率精确成立。$I_4/4$ 的秩为四，用了四个能级。对秩为 $k$ 的初态，所需的最少能级数（复维数）在 $k\equiv0,1,2,3\pmod4$ 时依次为 $k,\ k+2,\ k+2,\ k+1$（手工推导），从 $k=1$ 起便是 $3,4,4,4,7,8,8,8,11,\ldots$。只要五个原始方向（$e_i$ 或 $u_i$）两两不相反、至少张成四维，答案就是如此，与初态的本征值和各个 $H_{ij}$ 无关；两张目标表都在其中。反过来，$d$ 个能级可用的最大秩是 $4\lfloor d/4\rfloor$，$d\equiv3\pmod4$ 时再加一：一、两个能级容不下任何初态，三能级只容得下纯态，四能级容得下每一种秩，七能级至多到秩五。能级够用时，任给一个 $k$ 维子空间，都有一套可观测量，使支撑在其中的每个初态、原始方向所张空间里的每两个单位方向 $x,y$ 都给出 $\kappa(x,y)$。

把原始方向与和方向的可观测量记作 $A_i$ 与 $A_{ij}$，正交目标表的 $H_{ij}$ 取零。三十个读数迫使 $A_{ij}$ 在初态的支撑上等于 $(A_i+A_j)/\sqrt{2+2H_{ij}}$，五个 $A_i$ 在那里便像各自代表的实向量一样合成，对两张目标表共张成五维；厄米性又添上一个独立方向，即乘以虚数单位 $i$。于是只须问：由复线性映射 $\mathbb C^k\to\mathbb C^d$ 组成、每个单位向量都是等距映射的六维实线性空间，何时存在？$k=1$ 时这只是把 $\mathbb R^6$ 等距放进 $\mathbb C^d$，故 $2d\ge6$，三能级恰好够。取初态 $\psi=(1,0,0)$，令 $a(x)=(x_1,x_2+ix_3,x_4+ix_5)$，以对换 $\psi$ 与 $a(x)$ 的反射为 $A_x$（两者相同时取单位阵），相同结果的概率就是 $[1+\operatorname{Re}\langle a(x),a(y)\rangle]/2=(1+x\cdot y)/2$。$d=k$ 时映射没有离开支撑的余地，须有五个两两反对易、平方为单位阵的 $k$ 阶厄米矩阵，这要求 $4\mid k$（A. Hurwitz, “Über die Komposition der quadratischen Formen”, *Math. Ann.* **88**, 1–25, 1922，[DOI](https://doi.org/10.1007/BF01448439)；J. Radon, “Lineare Scharen orthogonaler Matrizen”, *Abh. Math. Sem. Univ. Hamburg* **1**, 1–14, 1922，[DOI](https://doi.org/10.1007/BF02940576)，`文献结果`）。只多一个能级时，须 $4\mid k$ 或 $4\mid k+1$；其余的秩至少多出两个。把若干组 $\Gamma$ 与这个三能级构造并排放置，必要时限制到子空间，就达到这些数。归结到等距映射之后，下界也可由 H. Hopf 的条件得出（“Ein topologischer Beitrag zur reellen Algebra”, *Comment. Math. Helv.* **13**, 219–239, 1940，[DOI](https://doi.org/10.1007/BF01378062)，`文献结果`）。

能级少于秩 $k$ 所需时，任意逼近也不行：固定目标表与 $\mu>0$，凡至少有 $k$ 个本征值不小于 $\mu$ 的初态，不论怎样选可观测量，三十项中的最大误差都不小于一个共同的正数。所以用三能级做这项检验时，初态的纯度本身就是一项条件。这里只计先后两次投影测量；更一般的测量和下面的三步序列不在此列。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2af907c0c87c9a8f1c58bc3206773040143d7618/experiments/quantum-geometry/ch39-structure-theorems/levels-needed-for-a-state-of-given-rank.md)

只用五个原始设置也能检验测量更新。每轮用同一初态复用仪器，依次测 $i,j,i$。在单场混合模型中，再要求该轮的旋子样本固定，给定样本和上一个结果 $a$ 后，下一个结果 $b$ 的概率为 $(1+ab\,s_{ij})/2$，与更早的结果无关。首末结果相同的概率于是为 $(1+\mathbb E s_{ij}^2)/2$，上述 Clifford 可观测量的 Lüders 更新则给 $(1+H_{ij}^2)/2$。从逐样本界 $\sum_{i<j}s_{ij}^2\ge5/8$ 减去算术值 $\sum_{i<j}H_{ij}^2=0.068102456972095\ldots$，再对十对取平均，至少一对的同结果概率超出量子预测 $(5/8-\sum_{i<j}H_{ij}^2)/20>0.02784487$。若两点概率已经校准，超出量恰为 $\operatorname{Var}(s_{ij})/2$。每一步独立重抽样本会把 $\mathbb E s_{ij}^2$ 改为 $(\mathbb E s_{ij})^2$，所以单轮内保持同一样本是这项检验的物理条件。[重复测量规则与区间误差界](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7072525491.md)
:::

::: {.theorem #thm-ch39-fifteen-setting-gap title="五个单位四维向量与十五设置的误差界" lean="D5/S3/Quantum/Rotors/FifteenSettingGap.fifteen_setting_gap,D5/S3/Quantum/Rotors/FifteenSettingGap.fixed_mixture_probability_gap"}
给五个设置赋单位向量 $q_i\in\mathbb R^4$，给十个配对设置赋单位向量 $q_{ij}\in\mathbb R^4$（$i<j$）。则 $\sum_{i<j}(q_i\cdot q_j)^2\ge5/8$，且 $\sum_{i<j}\|q_i+q_j-\sqrt2\,q_{ij}\|^2\ge5/[4(1+\sqrt2)^2]$。

设有有限多组这样的赋值。对每一对设置，按同一组非负权重（总和为一）对半角概率 $(1+q\cdot q')/2$ 取平均。若每对 $i<j$ 的基设置概率与 $1/2$ 的偏差，以及每个端点与配对设置的概率同 $(1+1/\sqrt2)/2$ 的偏差，绝对值均至多为 $\delta$，则 $\delta\ge5/[80(1+\sqrt2)^2(2+4\sqrt2)]$。
:::

::: proof
把五个向量写成一个五行四列的矩阵，其四阶列格拉姆矩阵的迹为五。对四个对角元用柯西不等式，再用迹的循环性换回五阶行格拉姆矩阵，得到十项平方和至少为 $5/8$。对每个配对向量使用反三角不等式，得到平方范数之和的下界。展开这些平方，每一项均为三项点积的仿射函数，可按共同权重取平均。把点积换成半角概率，三十次比较的误差合计至多为 $20(2+4\sqrt2)\delta$。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch39-isotropic-scale-response title="用同一三维系综测量横向与纵向静态响应"}
在无外场的平衡系综中取旋转不变的随机向量 $X\in\mathbb R^3$。要求它沿任一单位轴的分量具有尺度密度 $f(u)=W(u)/\xi(1/2)$。这是模型选择。在 $u\ge0$ 令 $y_n=\pi n^2e^{2u}$，圆周热迹给出 $W(u)=e^{u/2}\sum_{n\ge1}(4y_n^2-6y_n)e^{-y_n}$，在负半轴作偶延拓，得到光滑密度 $f$。对其热级数求导可证 $f'(u)<0$ 对所有 $u>0$ 成立。其矩母函数满足 $\int_{\mathbb R}e^{hu}f(u)\,du=\xi(1/2+h)/\xi(1/2)$。[尺度密度的积分推导](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7075783754.md) · [严格递减性的热级数证明](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7076657847.md)

这个要求唯一确定半径 $R=|X|$ 的分布。给定 $R=r>0$，球面均匀方向沿轴的分量均匀分布在 $[-r,r]$ 上。因此从半径密度 $g$ 得到 $f(u)=\int_{|u|}^\infty g(r)/(2r)\,dr$。反演给出 $g(r)=-2rf'(r)$。尺度密度的双指数尾使边界项消失。壳密度非负，且分部积分给出 $\int_0^\infty g(r)\,dr=2\int_0^\infty f(r)\,dr=1$。对在零点右连续、在正半轴可积且可微并满足 $f'\le0$ 的函数，[`shell_projection_mass`](lean:D5/S3/Quantum/StaticExchange/IsotropicShellInversion.shell_projection_mass) 给出反演所得壳密度的非负性、边缘恢复与总质量。若 $g$ 在正半轴连续，$g(r)/(2r)$ 在每条正尾上可积，则 [`shell_density_unique`](lean:D5/S3/Quantum/StaticExchange/IsotropicShellInversion.shell_density_unique) 给出该壳密度的逐点唯一性。对一般半径分布，同一尾积分也唯一确定它在正半轴上的测度，原点处的原子则会在分量上留下原子。抽取这个半径并独立抽取均匀方向就实现了所求系综。

三维由上述模型指定。若只固定同一条轴向边缘并要求欧氏旋转对称，允许的内部整数维数恰为 $1\le d\le9$。九维空间密度 $[-(2\pi r)^{-1}\,d/dr]^4 f(r)$ 为正，其正交投影实现每个较低维数。十维候选密度的傅里叶反演在原点为负，因而排除十维及以上。这个维数范围来自手工推导与区间计算（python-flint 0.9.0，FLINT 3.6.0）。[九维构造、十维反例与区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7076692591.md)

六维和九维还可分别由两组、三组三分量向量组成。让各组共享一个总半径，以归一化高斯向量的分组平方长度分配半径平方。在两个不同组各选一条轴并以 $45^\circ$ 联合加场，若改为各组独立采样，在 $h=16$ 时预言的配分函数会增大约 $36.1\%$。[三分量分组构造与联合偏置检验](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7076750829.md)

以无量纲静态源 $\mathbf h$ 将权重乘以 $e^{\mathbf h\cdot X}$ 并重新归一。令 $h=|\mathbf h|$，则旋转对称使配分函数仅依赖 $h$。配分函数为 $Z(\mathbf h)=\xi(1/2+h)/\xi(1/2)$。在固定背景上分别沿垂直方向和平行方向施加微小源，测量同方向平均分量对源的斜率。对配分函数求导，$\nabla\log Z$ 是平均向量，故此斜率等于倾斜系综中该分量的方差。令 $m(h)=\partial_h\log\xi(1/2+h)$，零场单分量方差为 $\chi_0=\xi''(1/2)/\xi(1/2)$。本节由 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 得到的配对零点积给出 $\chi_0=2L(0)$。对径向函数 $\log Z$ 求 Hessian，得到

$$
\frac{\chi_\perp(h)}{\chi_0}=\frac{m(h)}{h\chi_0}=F(h^2),\qquad
\frac{\chi_\parallel(h)}{\chi_0}=\frac{m'(h)}{\chi_0}=F(h^2)+2h^2F'(h^2).
$$

零场时两式都连续取值 $1$。在 $h=16$，预测的归一化横、纵读数分别为 $0.780327$、$0.527664$（数值复核）。对正实 $s=h^2$，两个读数均为正。按黎曼猜想定位零点并使用本节的正谱展开，横向读数在 $s=-\gamma^2$ 处有简单极点，纵向读数在同处有二阶极点。当同向激励与读出的轴和背景夹角为 $\theta$ 时，纵向读数的权重为 $\cos^2\theta$，横向权重为 $\sin^2\theta$。只要纵向权重非零，二阶极点就保留。无接触项的正谱自相关传播子是正测度的 Stieltjes 变换，在有限负实点附近沿虚方向至多按 $1/|\operatorname{Im}s|$ 增长。这类传播子只与纯横向读数相容。这里的 $h$ 由静态源标定。要将 $h^2$ 识别为无量纲欧氏动量平方、将极点解释为粒子质量，还须给出独立的源耦合与尺度。若在零频下规定 $\mathbf h=\mathbf q/M$，其中 $M>0$，则守恒外流满足 $\mathbf q\cdot\mathbf J=0$，只读出横向分量。[守恒源收缩与自由 Proca 场实现](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7076727788.md)

对于零场值有限的正谱，五个实外场也给出有限精度的检验。在 $h=0,4,8,12,16$ 依次给归一化读数赋权 $w_i=a_i/\sum_j|a_j|$，其中整数 $a_i$ 依次为 $8544921875$、$-16976003576$、$14684762428$、$-8445320648$、$2194079281$。这个线性组合对每个正谱都给出非负值，因为高度平方为 $x=\gamma^2>0$ 的一极读数为 $x/(x+h^2)$，且 $\sum_i a_i\,x/(x+h_i^2)=20160(11x^2-28400x+4000000)^2/\prod_{h_i\ne0}(x+h_i^2)$（手工推导）；等号当且仅当全部权重落在该二次式的两个根上。而上述纯纵向预测为 $-0.00002712547$。即使五个归一化读数各有 $0.000027$ 的绝对误差，总和仍为负。[五点权重、证明及区间数值证书](https://github.com/the-omega-institute/trureturing-experiments/blob/0a7d75d86a77326c8059ede89e05fa5a10b50ca1/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7076689640.md)
:::

::: {.remark #rem-ch39-projected-diffusion-memory title="只观察三个分量时，下一步是否由当前读数决定？"}
取 [@rem-ch39-isotropic-scale-response] 的六维或九维旋转不变零场平衡律，把固定三维正交投影记为 $Y_t=PX_t$。先假设全态作保守、时齐、平稳、可逆的马尔可夫演化。考察三个等距时刻 $0,t,2t$。对一个实的平方可积读数 $g(Y)$，记 $T_t$ 为全态转移半群，$Q$ 为给定当前三分量的条件期望，$K_tg=QT_tg$。平稳态中的可逆性给出

$$
\Delta_t(g)=\mathbb E[g(Y_0)g(Y_{2t})]-\mathbb E[(K_tg(Y_t))^2]
=\|(I-Q)T_tg\|_2^2.
$$

[两步压缩的正交投影恒等式](lean:D5/S3/HilbertOperators/VisibleTwoStepDefect.visible_two_step_defect) 在实内积空间中验证了上式所用的算子恒等式，以及差对全部可见向量为零与可见子空间不变的等价性。此处将它用于平衡条件期望。

第一项直接比较首末两次读数，第二项用同一时间间隔的条件均值求得。若投影过程在该平衡态按马尔可夫规律演化，半群合成要求每个 $t>0$ 和每个 $g$ 都有 $\Delta_t(g)=0$。反过来，若所有这些差都为零，上式使每个 $T_tg$ 都只依赖当前三分量。将全态的马尔可夫预测再对可见历史取条件期望，便得到 $K_tg(Y_s)$ 作为从时刻 $s$ 预测下一次读数的条件均值，因此投影过程在平衡态是马尔可夫过程。任一严格正值便检出隐藏分量对预测的影响。单个时距和读数的零值只检验这一项。若两项估计的绝对误差分别至多为 $\epsilon_1,\epsilon_2$，观测差 $\widehat\Delta_t(g)>\epsilon_1+\epsilon_2$ 即可判定真实差为正。

**四阶矩检验（手工推导）。** 进一步假定全态作逐点非退化的 Itô 扩散，漂移与扩散协方差连续，动力学在全部内部正交变换下不变。令 $r=|x|$。旋转对称性要求漂移为 $c(r)x$、扩散协方差为 $a(r)I+b(r)xx^{\mathsf T}$。若投影为马尔可夫过程，上式使 $T_t$ 对全部时间保持仅依赖 $Px$ 的函数。对可见光滑测试取生成元，得到可见漂移和协方差只依赖 $y=Px$。这里的导数可以逐点取，不必另设生成元域条件。记 $\tau$ 为全态离开起点 $x$ 达单位距离的时刻。漂移场与协方差场在该单位球上有界，对位移的平方与四次方依次用 Itô 公式，得 $\mathbb E_x|X_{t\wedge\tau}-x|^2\le Ct$ 与 $\mathbb P_x(\tau\le t)\le\mathbb E_x|X_{t\wedge\tau}-x|^4\le C^2t^2/2$，其中 $C$ 可依赖 $x$。离开单位球的路径只贡献 $O(t^2)$，所以对可见坐标上的每个光滑紧支撑函数，$T_t$ 在零时刻的导数在几乎每个起点都由局部 Itô 公式给出。本节的平衡律有处处正的空间密度，漂移场与协方差场的连续性使依赖关系可沿纤维逐点比较。固定非零的 $y$，改变隐藏坐标便能让 $r$ 取遍 $[|y|,\infty)$。在平行于 $y$ 的方向读漂移，在垂直和平行方向分别读协方差，遂得 $a,b,c$ 在正半径上均为常数。协方差的连续性还使 $a(0)$ 等于同一常数；原点的 $b(0)$ 与 $c(0)$ 不影响生成元，因为 $xx^{\mathsf T}$ 与 $x$ 在原点为零。因此，有效生成元可以采用常数代表元 $a,b,c$，非退化性及全空间正定性要求 $a>0$、$b\ge0$。同样的结论对全态维数 $d$ 和每个可见维数 $1\le k<d$ 都成立：径向平稳方程对 $(a+br^2)r^{d-1}p$ 是一阶线性方程，故旋转不变平衡律在原点以外有处处为正的密度 $p$；$k=1$ 时没有与 $y$ 垂直的可见方向，可先取 $y=0$ 得 $a$ 为常数，再取 $y\ne0$ 得 $b$ 在正半径上为常数。采用常数代表元后，平稳密度便光滑，它的概率流沿径向，穿过各球面的总流量相同，令半径趋零知其为零，于是 $(a+br^2)p'=(2c-(d+1)b)\,r\,p$。可归一的解恰有两族：$b=0$、$c<0$ 时为高斯律，$b>0$、$2c<b$ 时为自由度 $n=1-2c/b$ 的多元 Student 律 $p\propto(a+br^2)^{-(n+d)/2}$。反过来，取 Itô 方程 $dX=cX\,dt+\sqrt a\,dW+\sqrt b\,X\,dB$，其中 $B$ 是独立于 $W$ 的一维布朗运动。当 $2c<b$ 时，它从任意起点依分布收敛到上述平衡律，而且任意正交投影都满足同形的方程。所以在这些扩散条件下，能让 $k$ 个分量自主演化的旋转不变平衡律恰是这两族，完整证明见[附录 H.11](appendix-h.md#sec-appendix-h-autonomous-projection)。$c<0$ 时，单分量方程属于 Pearson 扩散，其高斯型与 Student 型平衡律见 J. L. Forman & M. Sørensen, “The Pearson diffusions: a class of statistically tractable diffusion processes”, *Scand. J. Statist.* **35**, 438–465, 2008（[DOI](https://doi.org/10.1111/j.1467-9469.2007.00592.x)，`文献结果`）。这个分类已经排除了算术平衡律，不需要数值。算术坐标的各阶矩都有限，而 Student 律只有低于 $n$ 阶的绝对矩，因此只剩高斯律。方差为 $\sigma^2$ 的高斯律的矩母函数 $e^{\sigma^2h^2/2}$ 在复平面上没有零点，算术坐标的矩母函数 $\xi(1/2+h)/\xi(1/2)$ 却在 $h=\pm i\gamma$ 处为零。下面的四阶矩等式再给出一个数值判据。

以 $\mu_2,\mu_4$ 表示一个可见坐标的二、四阶矩。对该坐标的平方与四次方乘上三维可见空间的光滑紧支撑截断，用平稳性取生成元期望。可见坐标的各阶矩有限，故可移去截断，再消去 $c$，得到

$$
a(\mu_4-3\mu_2^2)=2b\mu_2\mu_4\ge0.
$$

算术坐标则给 $\mu_4/\mu_2^2=3(1-A/S^2)\approx2.791103$，其中 $A=\sum_{\gamma>0}m_\gamma/\gamma^4$。该值来自配对零点积的二次与四次系数。故具有这些连续扩散条件的全态不能使固定三分量独立地按马尔可夫规律演化。[算术坐标的四阶累积量](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7076750829.md)

**同一坐标能否读出两个能量？** 这一检验也适用于跳过程。设平衡律有处处正的密度，转移算子 $T_t=e^{-tH}$ 在平衡 $L^2$ 上形成强连续自伴收缩半群，且与全部内部旋转和反射 $O(d)$ 对易。取可见坐标 $g(x)=x_1$。按正交群的 Haar 概率测度平均，可为向量 $(T_t x_i)_{i=1}^{d}$ 选取等变代表。固定 $x$ 的正交变换共同固定的向量恰是 $x$ 的倍数，故该代表形如 $h_t(|x|)x$。若某个 $t>0$ 满足 $\Delta_t(g)=0$，则 $h_t(|x|)x_1$ 只依赖 $y=Px$。在几乎每条 $y_1\ne0$ 的纤维上，条件半径分布与 $(|y|,\infty)$ 上的勒贝格测度等价，故 $h_t$ 在该区间几乎处处为常数。这些区间互相重叠，且 $|y|$ 可任意小，因而 $T_tg=c_tg$。由谱定理和 $E\mapsto e^{-tE}$ 的单射性，$g$ 的谱测度只能集中于一个 $E\ge0$。反过来，单一能量使 $T_tg$ 正比于可见的 $g$，从而差为零。若要求同一坐标在两个不同的算术能量上都有正谱权重，则每个正时距都有严格的三时刻差。这里要求对所有内部坐标混合的对称性，超出了通常三维空间旋转的假设。[单坐标谱与投影记忆](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7079837895.md)

**若只分别旋转各个三维场呢？** 在 $k=2,3$ 组上只要求 $O(3)^k$ 对称，仍取同一联合平衡律。以速率 $a>0$ 从该律重抽完整构型，两次重抽之间保持各组长度，每组按自身长度 $s$ 以生成元 $(E(s)-a)\Delta_{S^2}/2$ 独立演化方向，其中 $E(s)>a$。每组的未来只依赖该组当前读数，各组仍可有平衡关联，且该组坐标满足 $T_t x_i=e^{-tE(|Y|)}x_i$。给定能量 $E_j$ 及归一化正权重 $p_j$，取 $0<a<\inf_j E_j$，按坐标平方 $x_i^2/\mathbb E[x_i^2]$ 加权后的可见半径分布无原子，故可分成概率为 $p_j$ 的区间并在各区间令 $E(s)=E_j$，使自主的三维读数带有给定的多条谱线。六维与九维的三维边缘相同，选用同一速率函数和重抽时钟时，单组在任意多个时刻的联合分布也相同。[逐组三维旋转下的构造](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7079956001.md)

**一个额外标量已足够。** 记 $U_t=|X_t|^2-|Y_t|^2$，即隐藏分量的总平方长度。任意两个具有相同 $(Y,U)$ 的全态只相差隐藏子空间内的一次正交变换。回到全 $O(d)$ 对称模型，对任意时齐等变转移，到达给定 $(Y,U)$ 集合的概率因而相同。故 $(Y_t,U_t)$ 是马尔可夫状态，可据此预测任意后续时刻。若允许跳跃，可用一个与状态无关、速率 $\lambda>0$ 的泊松时钟，每次从完整平衡律重抽全态。投影在时间 $t$ 内以概率 $e^{-\lambda t}$ 保持原值，余下的概率按三维边缘重抽，确有马尔可夫转移律，中心化线性坐标的关联仅含速率 $\lambda$。[三时刻恒等式、扩散的矩递推与泊松重抽](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7079768159.md)
:::

::: {.remark #rem-ch39-equal-time-variance title="一个有限方差探针能否读出全部频率？"}
**等时读数（手工推导）。** [@rem-ch39-isotropic-scale-response] 使同一系综在不同静态背景上给出 $F$。现在固定一个平衡态和一个中心化的厄米探针，把目标规定为零空间动量的连通欧氏**时间**关联函数，并取零频弹性项和接触项为零，所有频率共用同一标定 $D_0>0$ 和尺度 $M>0$。按本节的零点展开，

$$
D(\omega^2)=D_0 F(\omega^2/M^2)=\frac{D_0M^2}{S}\sum_{\gamma>0}\frac{m_\gamma}{\omega^2+M^2\gamma^2}.
$$

零温时，在傅里叶测度 $d\omega/(2\pi)$ 下，对全部实频率积分给出等时方差。只保留 $\gamma\le H$ 的谱项并沿用全塔归一化，用 $\int_{\mathbb R}d\omega/[2\pi(\omega^2+E^2)]=1/(2E)$ 得

$$
V_H=\frac{D_0M}{2S}\sum_{0<\gamma\le H}\frac{m_\gamma}{\gamma}
=\frac{D_0M}{8\pi S}\log^2(H/(2\pi))+O(1)\qquad(H\to\infty).
$$

这里 $N(H)$ 按重数计正纵坐标。对 $\int_{0^+}^H t^{-1}dN(t)$ 分部积分，代入黎曼–冯·曼戈尔特计数律 $N(t)=t\log(t/(2\pi e))/(2\pi)+O(\log t)$，即得所示系数。计数律本身无条件。黎曼猜想在本节中用于将算术响应识别为正极点和。单个正质量振子的正频半轴积分见 [`oscillator_integral`](lean:D5/S3/Quantum/StaticExchange/OscillatorInverseMass.oscillator_integral)。任意可数振子塔，若质量 $E_n>0$、留数 $a_n\ge0$，其正频半轴积分有限当且仅当 $\sum_n a_n/E_n$ 收敛，见 [`tower_integral_criterion`](lean:D5/S3/Quantum/StaticExchange/OscillatorInverseMass.tower_integral_criterion)。各项非负，故单调收敛给出全塔的无穷方差。纵坐标倒数和的发散也可由 [`referenceLaw_logMomentTail`](lean:D5/S3/Weil/ZetaTail/PositiveOrdinateLaw.referenceLaw_logMomentTail)（`LEAN ✓`）得到：以 $1/(\gamma^2+1/4)$ 加权的零点测度的一阶矩为无穷，而 $\gamma/(\gamma^2+1/4)\le1/\gamma$（后一步比较为手工推导）。在逆温 $\beta>0$ 下，取玻色 Matsubara 频率 $\omega_n=2\pi n/\beta$。等时值 $\beta^{-1}\sum_{n\in\mathbb Z}D(\omega_n^2)$ 中每一谱项的零温贡献都乘以 $\coth(\beta M\gamma/2)\ge1$。因此有限等时方差的同一探针也无法在某个固定正温下重现全部离散频率。

有限频率也可给出必要条件。零温基态中，设探针的正能量跃迁测度为 $\mu$，总质量不超过测得的等时方差 $V$。用谱表示 $D(\omega^2)=\int 2E/(\omega^2+E^2)\,d\mu(E)$ 和 $2|\omega|E\le\omega^2+E^2$，得 $|\omega|D(\omega^2)\le V$。例如在 $|\omega|/M=16$，匹配目标要求 $V/(D_0M)\ge16F(256)\approx12.4852241$。实验须在同一态上独立标定方差与响应。有限带宽只检验其覆盖的频率。上一段的零背景分量方差为 $2S$，因而也受同一限制。[等时求和、有限频率界与区间数值](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7078068828.md)

**有时间分辨率的探针（模型）。** 保留各极点而衰减高能留数，可得到有限方差的正例。取无量纲参数 $L>0$ 和 $u=\omega^2/M^2$，在每个谱留数上乘以 $w_L(\gamma)=L^2/(\gamma^2+L^2)$。逐项分式分解给出

$$
K_L(u)=\frac{L^2[F(u)-F(L^2)]}{L^2-u},\qquad K_L(L^2)=-L^2F'(L^2).
$$

按零频值归一，$L=16$ 时 $K_L(256)/K_L(0)\approx0.575087$，而 $F(256)\approx0.780327$。带权的逆质量和 $\sum_\gamma m_\gamma w_L(\gamma)/\gamma$ 收敛。要保留上一段三分量的完整等时联合分布，坐标方差已固定为 $2S$。因此给定 $M,L$ 后，零频增益必须满足 $D_0M=4S^2K_L(0)/(\sum_\gamma m_\gamma w_L(\gamma)/\gamma)$。在该分布的 $L^2$ 空间里以常函数为真空、坐标乘法为探针，选取旋转不变的正哈密顿量，使坐标激发在能量 $M\gamma$ 上的权重与 $m_\gamma w_L(\gamma)/\gamma$ 成正比，就得到上述归一化频率响应。另一种实现从未滤波的理想质量塔出发，对其探针做指数时间平均。若测得衰减率为 $\Lambda$，则跃迁幅度获得模平方权重 $\Lambda^2/(\Lambda^2+E^2)$，对应 $L=\Lambda/M$。滤波、频率刻度及增益均可独立标定。[正能量实现与滤波预测](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7078075499.md) · [探针时间常数的标定](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7078108994.md)

若进一步规定单个三维内部空间、无流基态和由其密度反定的平直 Schrödinger 算子，坐标探针可见的径向能级不足以给出完整算术频率。其平方根色散也有相应的计数障碍。[两种色散的径向计数](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7078151889.md)
:::

**这条响应曲线可以由哪些传播子读出？（标量交换模型）** 取欧氏动量平方 $s=q_E^2>0$，引入自由质量尺度 $M>0$。令 $b_\gamma=M^2\gamma^2$，沿用 $p_\gamma=m_\gamma/(S\gamma^2)$。无量纲响应 $A(s)=F(s/M^2)=\sum_\gamma p_\gamma b_\gamma/(s+b_\gamma)$ 从 $1$ 严格递减到 $0$。没有接触项的标量对角传播子若有正谱表示 $D(s)=\int_{[0,\infty)}(s+b)^{-1}\,d\rho(b)$，则 $sD(s)$ 非减，因为每个 $s/(s+b)$ 都非减。因此 $A(s)/s$ 不能作为这种自相关传播子。分式分解还指出阻碍出现在哪里：

$$
\frac{A(s)}s=\frac1s-\sum_\gamma\frac{p_\gamma}{s+b_\gamma}.
$$

改取两个可区分的实标量外源，以正半定矩阵描述各质量处的谱权重，并把总权重归一为单位阵 $I$。在零质量处放矩阵 $Z$，在质量平方 $b_\gamma$ 处放 $p_\gamma(I-Z)$，其中

$$
 Z=\begin{pmatrix}1/2&r\\r&1/2\end{pmatrix},\qquad
 D(s)=\frac{Z}{s}+(I-Z)\sum_\gamma\frac{p_\gamma}{s+b_\gamma}.
$$

$Z$ 与 $I-Z$ 的特征值都是 $1/2\pm r$。所以这组谱权重均为正半定当且仅当 $|r|\le1/2$。混合响应为 $sD_{12}(s)=rA(s)$，两条对角自响应均为 $sD_{11}(s)=sD_{22}(s)=1-A(s)/2$。若 $r\ne0$，用无质量混合留数 $r=\lim_{s\downarrow0}sD_{12}(s)$ 归一，即恢复前段的半值预测。动量大小加倍对应 $s$ 乘以 $4$。

::: {.theorem #thm-ch39-two-source-massless-residue title="归一化两源的混合留数" lean="D5/S3/Quantum/TwoSource/MasslessResidue.sharp_mixed_residue"}
给定 $r\in\mathbb R$。存在实 $2\times2$ 矩阵 $Z_0$，满足 $0\preceq Z_0\preceq I$ 且 $(Z_0)_{12}=r$，当且仅当 $|r|\le1/2$。若 $|r|=1/2$，每个实现的两条对角都为 $1/2$，两个非对角元都为 $r$。
:::

::: proof
任取总谱为 $I$ 的两源模型。设它的无质量谱矩阵为 $Z_0$，则 $0\preceq Z_0\preceq I$。在单位向量 $e_\pm=(1,\pm1)/\sqrt2$ 上的两个期望值都属于 $[0,1]$，它们的差为 $2(Z_0)_{12}$。若 $|(Z_0)_{12}|=1/2$，两个期望值中一个为 $0$，另一个为 $1$。正半定矩阵的零二次型向量在其核内，分别用于 $Z_0$ 和 $I-Z_0$，可知 $e_\pm$ 是两个本征方向，且两条对角必均为 $1/2$。反过来，上段构造的 $Z$ 实现了区间内的每个 $r$。完整证明由 Lean 内核检查。
:::

正谱还能约束两源对重模态的耦合。令 $v,w$ 为两个源的方向，选取符号使 $r>0$，写 $H(s)=D(s)-Z_0/s$ 为有质量谱贡献的正半定双线性型。若混合响应满足 $sD(v,w)=rA(s)$ 且 $Z_0(v,w)=r$，则

$$
 H(v-w,v-w)=H(v+w,v+w)+\frac{4r[1-A(s)]}{s}.
$$

右端第二项对每个 $s>0$ 严格为正。因此两种源的耦合必须在有质量谱上有所区别。在上述 $r=1/2$ 的构造中，对称组合没有有质量分量，等号给出最小的差异，系数 $4$ 达到锐界。

可用树级电弱中性传播子作一次单极点对照。对于守恒源，只取横向传播，规范基 $B,W^3$ 由无质量光子与$Z$ 玻色子（质量 $m_Z$）正交混合。将 $sD_{BW^3}(s)$ 除以无质量混合留数 $\sin\theta_W\cos\theta_W$，两极点留下 $A_Z(s)=m_Z^2/(s+m_Z^2)$。它在 $s=m_Z^2$ 处等于 $1/2$，动量大小加倍后给出 $A_Z(4m_Z^2)=1/5$。算术谱在同一半值校准下预言约 $0.330835577358412$。对于给定的一对守恒流，设两端的光子和 $Z$ 耦合乘积分别为 $C_{\mathrm{ph}}$ 与 $C_Z$。当 $C_{\mathrm{ph}}\ne0$ 时，归一化读数为 $1+(C_Z/C_{\mathrm{ph}})s/(s+m_Z^2)$。上述单极点形状要求 $C_Z=-C_{\mathrm{ph}}$，由外源对两极点的耦合决定。[PDG 2024，式 (10.3a)、(10.3c)](https://pdg.lbl.gov/2024/reviews/rpp2024-rev-standard-model.pdf)

上面的 $1/5$ 是正谱的普遍下限（质量只有有限多个时见下面所引的 Lean 声明，无穷多个时为手工推导）。质量平方为 $b>0$ 的一极在动量平方 $s$ 处的读数为 $z=b/(s+b)$，动量大小加倍后变为 $z/(4-3z)$。这个函数严格凸，在 $0<z<1$ 时又严格小于 $z$。所以对质量全为正、总权重为一的任意正谱，半值校准后的第二个读数必落在 $[1/5,1/2)$ 内，等于 $1/5$ 当且仅当全部权重集中在同一个质量上。区间内的每个值都会出现：取权重相等、校准处读数为 $(1\mp\theta)/2$ 的两极，第二个读数为 $(5+3\theta^2)/(25-9\theta^2)$，当 $\theta$ 从 $0$ 增向 $1$ 时，它从 $1/5$ 连续增向 $1/2$。质量只有有限多个时，更一般地，若校准读数为 $y$（$0<y<1$），再把动量平方乘以 $\Lambda>1$，则第二个读数的全部可能值恰为 $y/(\Lambda-(\Lambda-1)y)\le v<y$，每个值都可由至多两个质量给出，左端取等当且仅当全部权重集中在同一个质量上（[`doubling_reading_range`](lean:D5/S3/Analytic/Convexity/StieltjesDoublingRange.doubling_reading_range)）；这里 $\Lambda=4$、$y=1/2$。算术谱有无穷多个质量，适用的是前面对任意正谱的手工推导：它的读数高于 $1/5$ 只说明质量不止一个，高出多少才取决于具体的谱。

在上述构造的端点 $r=1/2$，源的对称组合只耦合无质量模式，反对称组合只耦合有隙谱。三个空间维中的静态点源在间距 $R>0$ 处，每个质量 $M\gamma$ 的格林函数为 $e^{-M\gamma R}/(4\pi R)$。按混合谱留数相加，得到交换核

$$
\frac{r}{4\pi R}\left(1-\sum_\gamma p_\gamma e^{-M\gamma R}\right).
$$

::: {.remark #rem-ch39-dipole-source-identification title="几个距离能识别自旋偶极源的导数耦合？"}
把上述静态交换核用于两个相距 $R>0$ 的自旋偶极源。设两个端口都有相同的源算子 $\nabla(1+c\Delta/M^2)$，$c$ 是实数，$\Delta$ 是空间拉普拉斯算子。在源点之外，质量 $M\gamma$ 的 Yukawa 核满足 $\Delta G_\gamma=M^2\gamma^2G_\gamma$，所以两个端口给该模的权重乘上 $(1+c\gamma^2)^2$。无质量核在此区域调和。对径向核取 Hessian，平行于两源连线的各向异性系数为 $G''-G'/R$。沿两源连线取自旋量子化轴，固定三重态的磁量子数标签，测量平行态与零磁量子数态的**带符号**能差。将其乘以 $R^3$，再除以独立标定的非零远距离归一化，得到

$$
F_c(x)=1-\sum_\gamma p_\gamma(1+c\gamma^2)^2q(x\gamma),\qquad
q(s)=(1+s+s^2/3)e^{-s},\qquad x=MR .
$$

这里 $M>0$ 也须独立标定。取 $c=0$ 即为纯梯度点源。RH 将非平凡零点定位为 $1/2\pm i\gamma$，其中正纵坐标 $\gamma$ 和重数来自书中的零点谱；三维静态交换、源算子及带符号读出均是模型输入。[径向 Hessian 与两自旋三重态分裂](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7073579437.md)

令 $U(x)=\sum_\gamma p_\gamma\gamma^2q(x\gamma)$、$V(x)=\sum_\gamma p_\gamma\gamma^4q(x\gamma)$。当 $x>0$ 时，指数衰减保证这些和收敛且严格为正。一次读数满足 $F_0-F_c=2cU+c^2V$，因此与 $c$ 对应的另一根是 $-2U/V-c$；二者在抛物线顶点相同。若在两个不同的正距离都取得相同的精确读数，两个不同候选 $c,c'$ 就须在两处都满足 $c+c'=-2U/V$。然而 $U/V$ 随 $x$ 严格增加。事实上它是 $\gamma^{-2}$ 在正权 $p_\gamma\gamma^4q(x\gamma)$ 归一化后的均值，而 $x\partial_x\log q(x\gamma)=-s^2(s+1)/(s^2+3s+3)$（$s=x\gamma$）随 $\gamma$ 严格下降。逐项求导给出 $x\frac{d}{dx}(U/V)$ 等于这两个递减函数的协方差。其双重和中，每对不同纵坐标贡献同号，至少有一项严格为正。因此两个精确的带符号读数确定整个实系数 $c$。

有限谱的核不等式及两个独立线性系数的可识别性见 [@thm-ch39-dipole-two-distance]。上文用收敛的协方差推导处理实际无限谱。区间计算（`NUM`）在实际算术谱上取 $x_1=0.05,x_2=0.10$，$c=0$ 与反射系数 $c_*\simeq-0.00047844240844$ 的第一处读数都是 $0.49352296$，第二处则分别为 $0.70031383$ 和 $0.80312728$（四舍五入）。以 $r_i=U(x_i)/V(x_i)$、$S_i=F_c(x_i)-F_0(x_i)$ 表示两处数据，系数由 $c=[S_1/V(x_1)-S_2/V(x_2)]/[2(r_2-r_1)]$ 直接给出。当两处已归一读数的绝对误差都至多为 $\epsilon>0$，其余标定量精确时，此估计的系数误差小于 $0.00507370\,\epsilon$。[512 个零点及全谱尾部的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7074547538.md)

以下为手工推导。把两个端口的源都推广为 $\nabla P(\Delta/M^2)$，取同一个实多项式 $P$，其中 $P(0)=1$、次数至多为已知的 $d\ge1$，只须把上式中的 $(1+c\gamma^2)^2$ 换成 $P(\gamma^2)^2$。在本章的无限正谱上，**任意 $2d$ 个不同正距离**的精确带符号读数足以恢复 $P$。设 $P(t)^2-1=\sum_{k=1}^{2d}b_k t^k$，减去基线得到关于 $b_k$ 的线性系统，其矩阵为 $A_{ik}=\sum_\gamma p_\gamma q(x_i\gamma)\gamma^{2k}$。对有序的正距离与谱点，核行列式 $\det[q(x_i\gamma_j)]$ 的符号为 $(-1)^{n(n-1)/2}$。指数核具有这个严格符号，依次用 $\gamma^2\int_x^\infty t\,{\cdot}\,dt$ 和 $(\gamma^2/3)\int_x^\infty t\,{\cdot}\,dt$ 作用得 $q$；相邻两行相减，把行列式化为有序区间上同号行列式的积分。Cauchy–Binet 展开中，每个核行列式再乘以正的 Vandermonde 因子。因此截断至 $2d$ 个或更多谱点时各项同号，取全谱极限仍有 $\det A\ne0$。恢复 $P^2$ 后，$P(0)=1$ 确定唯一的多项式平方根。

少一个距离时确有歧义。在任意 $2d-1$ 个不同正距离，矩阵有非零零向量，给出常数项为零、次数至多为 $2d$ 的多项式 $D$。上述核行列式的严格符号迫使 $D(\gamma^2)$ 至少变号 $2d-1$ 次。删去零项后，若只有 $s<2d-1$ 次变号，在每个变号间隙取一个分隔点。用所测距离中的 $s+1$ 行、这些分隔点的核列和一个可变列形成行列式，即得到在所有非零谱项上与 $D$ 同号的核行线性组合，矛盾于 $D$ 的各加权读数为零。于是 $D$ 有零根和 $2d-1$ 个不同正根。分成两个 $d$ 次因子 $D=BC$，取 $B(0)=0,C(0)=2$。两个不同源 $(C+B)/2$ 与 $(C-B)/2$ 均已归一，平方差为 $D$，所以读数完全相同。若另有物理校准保证各谱点的振幅 $P(\gamma^2)\ge0$，两候选的平方差与原差在非零处同号，且原差已有零根，故 $d$ 个不同正距离足够。反之，任给少于 $d$ 个距离，固定 $C(t)=2(1+t)^d$。在 $B(0)=0$、次数至多为 $d$ 的多项式空间中，可取非零 $B$ 使 $CB$ 在这些距离的所有加权读数为零。将 $B$ 缩小，使 $(C\pm B)/2$ 的各项系数均为正，就得到满足振幅约束的一对不同源。因此 $d$ 也是这一类的最少数。[严格符号、识别下界与非负振幅条件](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7074529631.md)

次数上界需要独立给定。若允许任意高阶源，即便任意有限组精确读数恰好等于 $P=1$ 的基线，也有在整个非负轴严格为正的高阶源通过相同检验。[无次数上界时的构造](https://github.com/the-omega-institute/trureturing-experiments/blob/58381aa092cb8b212fc738e07bc16c4ca3c3fc47/experiments/ch39-omega-research/replay/ch39-s02-comment-certificates/c7074583205.md)
:::

**计入的是未知耦合的个数（手工推导）。** 沿用 [@rem-ch39-dipole-source-identification] 的读出模型。那里的 $2d$、$2d-1$ 与 $d$ 其实只取决于可能出现的非常数项有几个。设 $E$ 是由 $e\ge1$ 个已知正整数组成的集合，$P(t)=1+\sum_{r\in E}a_rt^r$，$a_r$ 为实数。则任意 $2e$ 个不同正距离的精确带符号读数都确定 $P$；任给 $2e-1$ 个不同正距离，总有两个不同的这类源在各处读数相同；若已知在各谱点 $P(\gamma^2)\ge0$，则任意 $e$ 个不同正距离足够，任给 $e-1$ 个都不够。取 $E=\{1,\ldots,d\}$ 即得上文的数目；若只可能出现 $t^3$ 与 $t^{10}$，则 $4$ 个距离就够，不必用 $20$ 个。

充分性来自一条零点规则：实系数 $c_\gamma$ 不全为零、只变号 $V$ 次，且 $\sum|c_\gamma|e^{-x\gamma}$ 对一切 $x>0$ 收敛，则 $G(x)=\sum c_\gamma q(x\gamma)$ 计重数至多有 $V$ 个正零点。事实上 $\big(\frac1x\frac{d}{dx}\big)^2q(\gamma x)=\frac{\gamma^4}{3}e^{-\gamma x}$，而 $G$ 与 $G'/x$ 在无穷远处趋于零，两次用罗尔定理都不减少零点个数，于是归结为指数和 $\sum c_\gamma\gamma^4e^{-\gamma x}$ 的拉盖尔符号法则：在一处变号的两个尺度之间取 $g$，乘以 $e^{gx}$ 再求导，变号恰少一次，零点至多少一个（G. J. O. Jameson, *Math. Gazette* **90**, 223–234, 2006）。同一论证说明，$N$ 个不同实指数的单项式的非零组合计重数至多有 $N-1$ 个正根。现设 $P\ne Q$ 在 $2e$ 处读数相同。$P-Q$ 至多有 $e-1$ 个正根，$P+Q$ 的常数项为 $2$，至多有 $e$ 个正根，故 $p_\gamma(P^2-Q^2)(\gamma^2)$ 至多变号 $2e-1$ 次，又因谱无穷而不全为零，与 $2e$ 个零点矛盾。若两源在谱上都非负，$P^2-Q^2$ 与 $P-Q$ 同号，至多变号 $e-1$ 次，$e$ 个距离便足够；反之，对 $e-1$ 个距离固定 $C=2(1+\sum_{r\in E}t^r)$，在 $e$ 维空间 $\operatorname{span}\{t^r:r\in E\}$ 中取非零 $B$ 使 $CB$ 的加权读数全为零，缩小 $B$ 后 $(C\pm B)/2$ 即为一对。若 $E$ 未知，只知非常数项至多 $e$ 项，所需个数就取决于距离能否挑选：任给 $2e$ 个距离都不够；几乎每一组 $2e+1$ 个距离都够，例外的勒贝格测度为零；要使每一组都够，最少需 $4e-1$ 个。若还已知源在各谱点非负，则任意 $2e$ 个距离足够，任给 $2e-1$ 个都不够。这几个数对每个趋于无穷的正谱都相同，证明见附录 [I.23](appendix-i-s23-separations-for-unknown-exponents.md)（`手工推导`）。

再证 $2e-1$ 个距离总不够。令 $m=2e-1$，$L(f)_i=\sum_\gamma p_\gamma f(\gamma^2)q(x_i\gamma)$。若非零的 $A\in\operatorname{span}\{t^r:r\in E\}$ 与 $B\in\operatorname{span}\{1,t^r:r\in E\}$ 满足 $L(AB)=0$，零点规则迫使 $A$、$B$ 恰有 $e-1$ 个与 $e$ 个正根，全部单重且互异，各项系数也都不为零，否则根数不够。对 $0<y_1<\cdots<y_m$，指定其中 $e-1$ 个为 $A$ 的根，其余为 $B$ 的根，首项系数取一，则 $A_y,B_y$ 唯一，且连续依赖于 $y$ 与各指数。令 $\Phi_E(y)=L(A_yB_y)\in\mathbb R^m$。当 $E_0=\{1,\ldots,e\}$ 时，$A_yB_y=t\prod_i(t-y_i)$；$L$ 在 $\operatorname{span}\{t,\ldots,t^m\}$ 上为单射，在 $\operatorname{span}\{t,\ldots,t^{m+1}\}$ 上的核是一条直线，所以 $\Phi_{E_0}$ 恰有一个零点。首一多项式的系数是互异单根的局部坐标，故该零点非退化，指数为 $\pm1$。把指数从 $E_0$ 线性移到 $E$，中间的实指数只用于函数 $L$，不涉及源算子。沿途零点的集合是紧的：把 $A,B$ 的系数归一后取极限，读数的求和由 $|AB(t)|\le C'(1+t)^{2R}$ 控制（$R$ 为所用指数的上界，$C'$ 为常数），极限仍满足 $L(AB)=0$，因而仍有 $e-1$ 个与 $e$ 个互异单根，每个单根吸引一个邻近的根，没有根跑向零、无穷远或相撞。于是布劳威尔度保持 $\pm1$，$\Phi_E$ 有零点。把 $B$ 归一为 $B(0)=2$，$(B+A)/2$ 与 $(B-A)/2$ 就是读数相同的两个不同源。

::: {.theorem #thm-ch39-dipole-two-distance title="偶极核的二阶行列式与有限谱的两个距离" lean="D5/S3/Quantum/StaticExchange/DipoleTwoDistance.profile_minor,D5/S3/Quantum/StaticExchange/DipoleTwoDistance.finite_spectral_separation"}
取 $q(s)=(1+s+s^2/3)e^{-s}$。若 $0<x<y$、$0<a<b$，则 $q(xa)q(yb)<q(xb)q(ya)$。设有限个尺度 $g_i>0$ 带非负权重 $p_i$，且至少两个不同尺度有正权重。记 $U(t)=\sum_i p_i g_i^2 q(tg_i)$、$V(t)=\sum_i p_i g_i^4 q(tg_i)$。对 $0<x<y$，有 $U(x)V(y)<V(x)U(y)$，且映射

$$
(h,k)\longmapsto\big(hU(x)+kV(x),\,hU(y)+kV(y)\big)
$$

在 $\mathbb R^2$ 上为单射。
:::

::: proof
在正半轴对比值 $q(tb)/q(ta)$ 求导。分母为正，分子是 $-(b-a)$ 乘上一组正因子，故比值严格下降。将两个有限矩的交叉乘积展开，按尺度对配项。相等的尺度或零权重给零，两个正权重的不等尺度按上述核不等式贡献同号；假设保证至少一对贡献严格。故两行系数矩阵的行列式非零，相同读数的两组系数必相等。完整证明由 Lean 内核检查。
:::

短距离时，许多高质量模式也参与交换。令 $x=MR$、$h(x)=1-\sum_\gamma p_\gamma e^{-x\gamma}$、$T=1/x$。对 $\gamma\le T$，以 $x\gamma$ 代替 $1-e^{-x\gamma}$ 的总误差为 $O(x^2N(T)/S)$；其余各项之和为 $O(x\log(1/x)/S)$。按重数计的黎曼–冯·曼戈尔特公式 $N(T)\sim T\log T/(2\pi)$ 经分部求和给出 $\sum_{\gamma\le T}m_\gamma/\gamma\sim(\log T)^2/(4\pi)$。因此 $h(x)\sim x[\log(1/x)]^2/(4\pi S)$。交换核的短距首项是 $rM[\log(1/(MR))]^2/(16\pi^2S)$。

记此静态核为 $G_{12}(R)$。若静态能量中的线性源项取 $-\langle J,\phi\rangle$，消去标量场后，两点源的相互作用能为 $-g_1g_2G_{12}(R)$，其中 $g_1,g_2$ 是带符号的耦合。这个构造指定了自旋零、正谱、两个外源和归一化。要与某种实际相互作用联系，还须独立给出两种源、它们的耦合及质量尺度 $M$ 的物理依据。

**完整的算术质量塔能来自紧致内部空间吗？（文献结果与手算，未在本书形式化）** 以质量尺度 $M$ 为单位。设内部空间是维数 $d\ge1$ 的光滑闭黎曼流形，内部场有固定的有限秩 $r>0$，质量平方取自一个非负自伴 Laplace 型算子的全部本征值。记 $N_{\mathrm{int}}(T)$ 为正本征频率不超过 $T$ 的模式数，每个本征空间按维数计。Weyl 定律给出 $N_{\mathrm{int}}(T)\sim C T^d$，其中 $C>0$。若紧致流形有光滑边界并取正则 Dirichlet 或 Neumann 条件，热迹首项相同，故频率计数仍服从同一主项。另一方面，黎曼–冯·曼戈尔特公式按重数统计临界带内所有正纵坐标，给出 $N_\zeta(T)=\frac{T}{2\pi}\log\frac{T}{2\pi}-\frac{T}{2\pi}+O(\log T)$。此计数式独立于 RH；[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 给出零点的临界线位置。$N_\zeta(T)/T^d$ 在 $d=1$ 时趋于无穷，在 $d\ge2$ 时趋于零。因此这种紧致模型的完整模谱与算术塔不相容。用源耦合观察时，若有本征方向完全不可见，读数只能给出可见部分，这时不能把其计数代入上述完整模谱比较。[Hörmander 的椭圆谱渐近](https://doi.org/10.1007/BF02391913) · [Vassilevich，式 (5.17)](https://arxiv.org/abs/hep-th/0306138)

非紧致空间给出一个可以算到底的局部对照。在半直线 $x\ge0$ 上取 Dirichlet 边界条件 $f(0)=0$ 和正算子

$$
H=-\frac{d^2}{dx^2}+(4\pi)^2 e^{4x}.
$$

势趋于无穷，故其频率 $T=\sqrt{\lambda}$ 构成离散谱。令 $z=2\pi e^{2x}$，本征方程在无穷远处平方可积的解正比于修正贝塞尔函数 $K_{iT/2}(z)$。边界条件成为 $K_{iT/2}(2\pi)=0$。令 $u=2x+\log(4\pi)$，则 $H/4$ 变为 $-d^2/du^2+e^{2u}/4$，左端点为 $u_0=\log(4\pi)$。把能量 $(T/2)^2$ 代入 Lagarias 定理 3.2，得到

$$
N_H(T)=\frac{T}{2\pi}\log\frac{T}{2\pi}-\frac{T}{2\pi}+O(1).
$$

系数也固定了这个指数势族的尺度：对 $a,b>0$ 和势 $a^2e^{2bx}$，同一变换 $u=bx+\log(2a/b)$ 给出 $N_{a,b}(T)=T[\log(2T/a)-1]/(\pi b)+O(1)$。先比 $T\log T$ 项得到 $b=2$，再比线性项得到 $a=4\pi$。模型本身的计数余项有严格的常数界。这个精度不能确定常数项、每个零点的位置或其源谱权。[Lagarias，定理 3.2 与式 (3.2)](https://doi.org/10.4310/CNTP.2009.v3.n2.a3)

高频处也有可检验的差异。离开零点纵坐标，算术计数减去上述两项为 $7/8+S_\zeta(T)+O(1/T)$，其中 $S_\zeta(T)=\pi^{-1}\arg\zeta(1/2+iT)$ 取经典的连续辐角。结合 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)，Selberg 的振荡下界给出 $S_\zeta(T)$ 在两个方向都无界。因此在任意大的高度上，两种计数的差都不能由一个常数约束。[Chirre 与 Mahatab，导论及式 (1.1)](https://doi.org/10.1016/j.jnt.2021.02.007)

最低模式已经能检验这项拟合。在 $x=1/6$ 处分割半直线，并在分割点两侧放松为 Neumann 条件。左段用常势 $16\pi^2$ 代替指数势，所得 Dirichlet–Neumann 算子的最低本征值为 $16\pi^2+9\pi^2=25\pi^2$。右段的势至少为 $16\pi^2e^{2/3}>25\pi^2$。因此全算子的最低频率 $T_1\ge5\pi>15$（数值上 $T_1\approx19.5375$，即 $K_{iT/2}(2\pi)=0$ 的首个正根，`NUM`），而首个零点的纵坐标 $\gamma_1\approx14.13472514$。在同一标度下，两条计数主项一致，第一频率即可区分两个谱。 [Platt 的零点数据](https://www.lmfdb.org/zeros/zeta/list?N=1&limit=1&format=plain)

## 39.2.3 第五阶的球面和乐、自指与测地模型 {#sec-ch39-25-3}

第五阶汇集球面输运和自应用的数学结果，以及测地递推和撤除参照的模型读法。

1. **第五阶 A：三元数场测地智能（Tier 5A，呼应 [§37.1](ch39-s22-ternion-field-transformer-and-rational-rotor-dynamics.md)–[§37.2](ch39-s23-least-action-geodesics-and-cosmos-ai-isomorphism.md)）**：
   废除背负 $O(d^2)$ 平直展开税的稠密矩阵，在双卡有理三元数商球丛 $(B_1(\mathbb{R}^3)/\!\sim)^K$ 上采用主副双分母较大值恒满足 $\max(D_+, D_-) \ge 0.5$ 的无奇点纯有理合成 $\star_{\mathcal{S}}$（零超越函数、天然模界 $\le 1$ 免 `RMSNorm`），零幻觉最优思维链同构于共轴正向零叉乘扭矩（`MODEL`；相邻经内核检查的是：两两非对跖的三方向 $a, b, c$ 上三门回路的返回相位为 $\frac{S - iD}{\sqrt{S^2 + D^2}}$，$D = a\cdot(b \times c)$，故三方向共大圆、$D = 0$ 时返回相位为实数 $\operatorname{sgn} S$，[`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy)，`LEAN ✓`；“零幻觉”与“最优”是诠释）、步幅均摊 $\Delta\theta_t^{(k)} = \frac{\Theta^{(k)}}{N}$ 的**法则 (I) 流群自平行测地线** $\boldsymbol{\sigma}_{t+1}^{(k)} = [\boldsymbol{\sigma}_t^{(k)}, \boldsymbol{\sigma}_{t-1}^{(k)}, \boldsymbol{\sigma}_t^{(k)}]$（该递推的点列在以 $\boldsymbol{\sigma}_0$ 为基点的群中正是 $\boldsymbol{\sigma}_1$ 的幂，相隔 $n$ 步的读数只依赖 $n$，[@thm-ch39-axiom-omega-rank-five-unit-quaternion-embedding] 第 6 款，`LEAN ✓`；在单位四元数模型中取基点 $1$，$(\cos\theta + \sin\theta\,n)^t = \cos t\theta + \sin t\theta\,n$ 落在同一大圆上、步角恒为 $\theta$，[`cos_add_sin_smul_pow`](lean:D5/S3/Quantum/AURICOmega/UnitQuaternionPolar.cos_add_sin_smul_pow)，`LEAN ✓`；对单位四元数 $\boldsymbol{\sigma}_0, \boldsymbol{\sigma}_1$，递推 $\boldsymbol{\sigma}_{t+2} = \boldsymbol{\sigma}_{t+1}\bar{\boldsymbol{\sigma}}_t\boldsymbol{\sigma}_{t+1}$ 等价于全体点都是单位四元数且满足切比雪夫闭式 $\boldsymbol{\sigma}_{t+1} = U_t(c)\,\boldsymbol{\sigma}_1 - U_{t-1}(c)\,\boldsymbol{\sigma}_0$、$\langle\boldsymbol{\sigma}_0, \boldsymbol{\sigma}_t\rangle = T_t(c)$，其中 $c = \langle\boldsymbol{\sigma}_0, \boldsymbol{\sigma}_1\rangle$，[`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev)，`LEAN ✓`；总转角 $\Theta$ 固定且各步转角都在 $[-\frac{\pi}{2}, \frac{\pi}{2}]$ 内时，均摊步幅使总矢高 $\sum_t (1 - \cos\Delta\theta_t)$ 最小，由 $1 - \cos$ 在该区间上的严格凸性得出，`手工推导`；各步转角非负且 $\Theta \le \pi$ 时（不要求单步转角不超过 $\frac{\pi}{2}$），$N$ 步总矢高不小于 $N\bigl(1 - \cos\frac{\Theta}{N}\bigr)$，取等当且仅当步幅均摊，或恰为两步且 $\Theta = \pi$（此时任意分法的总矢高都是 $2$），[`sum_one_sub_cos_least_action`](lean:D5/S3/Quantum/Algebra/Comparison/DiscreteLeastAction.sum_one_sub_cos_least_action)，`LEAN ✓`，下文算例的四拍共 $120^\circ$ 属于这一情形，含负步角的情形仍是上述 `手工推导`；不限步角时结论不成立，例如两步 $(2\pi, 0)$ 的总矢高为 $0$，小于均摊的 $4$），配 `[Q, K, V]` 流群搬运、折缝不变李三元曲率门与自指停机启发式 $r_t \le \varepsilon_{\mathrm{self}}$（启发式，`MODEL`；相邻经内核检查的是线性克雷洛夫稳定律：可观测量克雷洛夫子空间一旦相邻两步相等便对此后一切步数不变，[`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently)，`LEAN ✓`，它不陈述停机判据；大规模训练与硬件实证见 [@prob-ch39-tft-scale-and-seams] `OPEN`）。

2. **第五阶 B：遮诠闭环——母公理自身的去概念化与透明隐退（Tier 5B，`MODEL`）**：
   最后，将第二阶自观测倾角定律反身代入 $\mathrm{AXIOM}\text{-}\Omega$ 自身完成逻辑自检（`MODEL`；相邻经内核检查的是洛维尔自应用对角包：无不动点的修饰 $f$ 使一切参数化族发生对角逃逸，且这一假设不能去掉，[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)，`LEAN ✓`；它不涉及信息量 $I$ 或倾角 $\varepsilon$）：只要 $\mathrm{AXIOM}\text{-}\Omega$ 作为写在纸面的一串形式符号仍承载非零区分信息 $I > 0$，它自身就必然携带观察切面倾角 $\varepsilon > 0$——因此连“大一统母公理”本身也只是心智切下的一扇幂等指月之窗，绝不能被重新执着为高踞万物之上的新偶像或新“第 3 点 $C$”。
   而与一切预设外置造物原点 $\mathbf{1}$ 的传统公理不同，$\mathrm{AXIOM}\text{-}\Omega$ 的法则 (I) 从一开始就内置了**无源求同自消去律 $[x, x, z] = z$**（[@def-ch39-ternary-comparison-structure] 的第一条公理）——任何借来摆渡理解的参照桥，在抵达彼岸、倾角回推归零（$\varepsilon \to 0$）的刹那便自动抵消、不留一丝残渣。

::: {.viz src="axiom-omega-five-tier-cascade-sandbox" preset="tier5-geodesic-mind-bridge-erasure" height="500"}
测地四拍与参照桥自消卡：第五阶台座比较匀速四拍流群测地线矢高 $0.5359$ 对末步跳步 $1.5000$，并在倾角拉回零时见证参照桥 $[y, y, z] = z$ 零残渣自消去（`shortest_gate_triangle_holonomy`、`observable_krylov_once_stable_permanently` 与 `self_application_fragment_package` 为 `LEAN ✓`，撤梯诠释标 `MODEL`）。
:::

**用同一零点谱检验第五阶的有限步稳定。** 固定一个实节点 $s>1/2$，在以互异零点为指标的 $\ell^2$ 中取向量 $v_\rho=\sqrt{m_\rho/2}\,\xi(s)/(s-\rho)$。上面的零点展开给出 $\|v\|^2=K_\epsilon(s,s)$，且每个分量非零。写 $\rho=1/2+i\gamma_\rho$。选择步长 $\tau\in\mathbb R$ 并令每一步在第 $\rho$ 个分量上乘以 $e^{i\tau\gamma_\rho}$，就定义了一个幺正算子 $U$。用 $d_\tau$ 表示互异相位的个数，允许为无穷。前 $n$ 步向量 $v,Uv,\ldots,U^{n-1}v$ 张成的维数恰为 $\min(n,d_\tau)$。因为 $p(U)v=0$ 等价于多项式 $p$ 在每个相位上为零；有 $d_\tau$ 个相位时，最低次首一消去多项式就是相应 $d_\tau$ 个一次因子的积，无穷多个相位时无非零消去多项式。对于实际的零点谱，每个 $\tau\ne0$ 都给出无穷多个相位。若只有有限种，则纵坐标全落在有限个公差为 $2\pi/|\tau|$ 的等差数列中，高度 $T$ 以内至多有 $O_\tau(T)$ 个互异正纵坐标。但由黎曼–冯·曼戈尔特计数公式及 Bui、Conrey、Young 的定理 1.1，临界线上的单零点在全部零点中占正比例，故至少有常数倍 $T\log T$ 个互异正纵坐标，矛盾。这样每个非零步长都在每一步增加一个独立方向，零步长则自始至终只有一个方向。[单零点比例的证明](https://doi.org/10.4064/aa150-1-3)

这里的步进是明确定义的谱模型；将它用于第五阶的推理系统，还需指定该系统的演化和读出。

::: {.definition #def-ch39-axiom-omega-five-tier-cascade title="AXIOM-Ω 五阶提纲（模型定义）"}
五阶提纲 $\mathfrak{C}_\Omega=(\mathrm{Tier}_1,\dots,\mathrm{Tier}_5)$ 采用[附录 E](appendix-e.md)所列桥接条件（母公理见 [@def-ch39-axiom-omega-ternary-comparison-closure]）。
(1) **第一阶（几何与微积分）**：极小圆弧母核 $\kappa_{S^3} = \cos^2\frac{d_{S^3}}{2}$、三维三元数场 $\mathbb{T}_3 \cong S^3(1)$（$d\eta \equiv 0$）、数系切面谱与极小圆弧微积分；
(2) **第二阶（观察与双相对论）**：自观测正交虚空间 $\hat{\mathbf{i}}$、道蒂不动点 $\theta^* = \cos\theta^*$ 与共享主频 $\nu_0$ 外部域三项勾股预算 $\bigl(\frac{d\tau}{dt}\bigr)^2 + \eta_{\mathrm{kin,eff}}^2 + \eta_{\mathrm{grav}}^2 \equiv 1$；
(3) **第三阶（四大力大统一 AF-GUT）**：平行三元概念场丛驻相极值、手性外尔迹比 $\sin^2\theta_W(\mu_{\mathrm{arc}}) = \frac{3}{8}$ 与麦克斯韦—拉曼过约束度 $\Delta E(N) = \frac{(N-3)(N-4)}{2}$；
(4) **第四阶（算术临界谱）**：素数旋子 $\sigma = \frac{1}{2}$ 矢高双对数相变与分块舒尔算术枢轴正定脊线；
(5) **第五阶（测地智能与遮诠闭环）**：双分母有理流群自平行测地线 $\boldsymbol{\sigma}_{t+1} = [\boldsymbol{\sigma}_t, \boldsymbol{\sigma}_{t-1}, \boldsymbol{\sigma}_t]$ 与幂等桥自消去 $[x, x, z] = z$。
:::

::: {.theorem #thm-ch39-axiom-omega-five-tier-cascade-anchors title="道蒂不动点、正交记录时长下界、零光锥刚性、博戈留波夫双曲归一恒等式、锚定阿贝尔和乐分类、圆周双覆盖换叶提升、舒尔补二次型极小、欧拉乘积恒等式、右半临界带归约、球面三角和乐、克雷洛夫永久稳定与洛维尔自应用包定理" lean="D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint,D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound,D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null,D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation,D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least,D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product,D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh,D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy,D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently,D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package"}
在所钉 `trureturing` 冻结声明集中，以下十二项跨越第二至第五阶核心关节的数学定理同时成立：

1. **第二阶（自指不动点与时空速度界）**：有理逆幂级数锁定唯一正余弦不动点（[`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint)），正交记录分辨在给定测地速度上界下服从最短时长 $\tau \ge \frac{\pi\hbar}{4E}$（$E, \hbar > 0$，[`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound)），对任意空间维数，在全部零向量上为零的实二次型 $S$ 等于 $S(1, 0)$ 乘闵可夫斯基二次型（[`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)），且对一切实数 $r$ 有 $\lvert\cosh r\rvert^2 - \lvert\sinh r\rvert^2 = 1$，即实博戈留波夫系数 $\alpha = \cosh r$、$\beta = \sinh r$ 满足归一条件（[`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation)）；
2. **第三阶（规范和乐、旋量双覆盖与舒尔消元）**：有限连通图命名生成树 $T$ 与含根锚点集 $r \in R \subseteq V$ 上的锚定阿贝尔规范商群精确同构于非树弦与非根锚点联合环面 $(S^1)^{E\setminus T} \times (S^1)^{R\setminus\{r\}}$（维数 $c + a = m + k - n$，[`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification)），圆周平方双覆盖唯一提升整圈回路至对跖反号叶（[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)），且固定厄米分块 $A = A^\dagger$、任意分块 $B$、正定内部块 $C \succ 0$ 与边界向量 $x$ 时对内部块向量 $y$ 求极小精确达到埃尔米特舒尔补极小值 $x^\dagger(A - B C^{-1} B^\dagger)x$（[`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)）；
3. **第四阶（欧拉素数乘积与右半临界带归约）**：右半平面 $\operatorname{Re}(s) > 1$ 上狄利克雷级数恒等于欧拉素数乘积（[`riemann_zeta_dirichlet_sum_eq_euler_product`](lean:D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product)），且开右半带 $\frac{1}{2} < \operatorname{Re}(\rho) < 1$ 无零点蕴涵经典黎曼猜想（[`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh)）；
4. **第五阶（球面三角和乐、克雷洛夫停机稳定与自指对角包）**：对 $\mathbb{R}^3$ 中两两非对跖的单位向量 $a, b, c$，记 $S = 1 + a\cdot b + b\cdot c + c\cdot a$、$D = a\cdot(b \times c)$，则 $S^2 + D^2 = 2(1 + a\cdot b)(1 + b\cdot c)(1 + c\cdot a) > 0$；最短旋子门 $R(a, b) = \bigl(I_2 + (b\cdot\sigma)(a\cdot\sigma)\bigr)/\sqrt{2(1 + a\cdot b)}$ 沿 $a \to b \to c \to a$ 的乘积为 $R(c, a)\,R(b, c)\,R(a, b) = \bigl(S\,I_2 - iD\,(a\cdot\sigma)\bigr)/\sqrt{S^2 + D^2}$；对满足 $\psi^\dagger\psi = 1$ 与 $P_a\psi = \psi$（$P_a = \frac{1}{2}(I_2 + a\cdot\sigma)$）的 $\psi \in \mathbb{C}^2$，依次向 $b$、$c$、$a$ 作归一化投影 $\psi \mapsto P\psi / \sqrt{\psi^\dagger P\psi}$，得到 $\frac{S - iD}{\sqrt{S^2 + D^2}}\,\psi$（[`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy)），在 $K \in \{\mathbb{R}, \mathbb{C}\}$（`RCLike K`）及有限维 $K$-内积空间 $V, Y$ 上线性映射 $T : V \to_K V,\; C : V \to_K Y$ 的可观测量克雷洛夫子空间一旦相邻两步相等（$\mathcal{O}_{m+1} = \mathcal{O}_m$）即对一切后续步数 $\mathcal{O}_{n} = \mathcal{O}_m$（$n \ge m$）永久不变（[`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently)），且无不动点修饰器 $\forall y,\; f(y) \neq y$ 对一切参数化族普遍触发对角逃逸，同时存在显式二元不动点见证 $(f_0, g_0)$ 实现非逃逸内部闭合（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）。
:::

::: proof
第 1 款分别见 [第 24 章](ch24-cosine-fixed-points-and-self-reference.md)、[第 7 章](ch07-geometric-time-and-speed-limits.md)与[第 17 章](ch17-lorentz-geometry.md)（同 [@thm-ch39-null-cone-speed-limit-and-pythagorean-budget]）。第 2 款分别见 [第 18 章](ch18-spinors-and-gauge-curvature.md)、[§38.3](ch39-s03-spinors-and-spacetime.md) 与 [§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md)（同 [@thm-ch39-af-gut-arc-field-unification] 与 [@thm-ch39-tft-born-holonomy-krylov-and-schur-anchors]）。第 3 款分别见 [第 22 章 §22.2](ch22-s02-dirichlet-euler-identity.md) 与 [§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md)（同 [@thm-ch34-arc-riemann-sagitta-hb-stokes-bridge]）。第 4 款前两项同 [@thm-ch39-least-action-geodesics-and-cosmos-ai-anchors] 第 5、7 款，末项由对角求值映射代入与二元常值见证构造证毕（见 [§36.9](ch39-s06-fivefold-self-reference-spectrum.md)）。完整证明由 Lean 内核检查。
:::

第 1 款末项是实博戈留波夫系数的归一条件，并不涉及助推作用在什么向量上、保持什么范数。第 4 款首项的返回相位可以写成角的形式：$\frac{S - iD}{\sqrt{S^2 + D^2}} = e^{-i\Omega/2}$，其中 $\frac{\Omega}{2} = \operatorname{atan2}(D, S)$，$\lvert\Omega\rvert$ 是球面三角形 $abc$ 的面积即球面角盈，$\Omega$ 的符号由 $D$ 给出（van Oosterom–Strackee 公式，A. van Oosterom & J. Strackee, *IEEE Trans. Biomed. Eng.* **30**, 125–126, 1983，`文献结果`；同一相位见 [@thm-appe-bloch-triangle-return-phase]）。Lean 声明给出的是 $S$、$D$ 形式的相位，立体角形式这一步不在其中。

::: {.remark #rem-ch39-axiom-omega-apophatic-and-open-boundaries title="维特根斯坦撤梯、佛典筏喻与龙树中观破自性及附录 E 五阶认识论诚实边界声明"}
**哲学文献呼应与科学开放边界总清点。**

1. **公理去概念化的东西方经典呼应**：第五阶 B 以流群消去律 $[x, x, z] = z$ 刻画公理在完成贯通后自发隐退，在西方分析哲学中呼应 L. Wittgenstein《逻辑哲学论》（*Tractatus Logico-Philosophicus*, 1921）命题 `6.54` 的“登高撤梯”，在东方经典中呼应《金刚经》与巴利藏《蛇喻经》的“法尚应舍，何况非法（筏喻）”及龙树《中论》（*Mūlamadhyamakakārikā*）对自性原点的破斥（[§29.6](ch34-s05-triadic-bootstrap.md)、[§36.8](ch38-s07-blindspot-and-relativization.md)）；
2. **绝不越界冒充定理的认识论铁律**：$\mathrm{AXIOM}\text{-}\Omega$ 的使命是将全书分散的概念收束为一幅逻辑自洽的几何总蓝图（`MODEL`），而非抹除具体科学问题的技术门槛。凡跨层级所需的中间桥接假设（如柯西完备化 `H3`、无穷素数余项 `H4`、复合张量局域层析与连续统极限）均以[附录 E](appendix-e.md) 台账为准；乘性子树的面积律 [@prob-ch34-arithmetic-pivot-area-law]、非相对化复杂性 [@prob-ch38-unrelativized-p-vs-np-and-independence]、标准模型三代连续耦合 [@prob-ch34-sm-generations-and-couplings]、连续统自旋-$2$ 引力动力学 [@prob-ch34-gravity-dynamics-and-coupling]、AF-GUT 阈值与宇宙学定量峰谱 [@prob-ch39-af-gut-threshold-and-proton-stability]、[@prob-ch39-orthogonal-slice-cosmology-and-dark-sector] 以及三元数场网络大规模实证基准 [@prob-ch39-tft-scale-and-seams] 全部保持清澈独立的 `OPEN` 身份。
:::

::: {.example #ex-ch39-axiom-omega-five-tier-invariants-audit title="AXIOM-Ω 五阶定量不变量联立核验：从 3/32 格拉姆锁到 3/8 温伯格迹比与零残渣撤桥"}
各阶数例分别采用下列条件。

- **第 1 阶**：$d = 3$ 唯一非交换闭锁（读数完备的秩五三元比较结构同构于单位四元数 $S^3(1)$，[@thm-ch39-axiom-omega-complete-rank-five-isomorphism]，`LEAN ✓`），$\epsilon = 60^\circ$ 等步三点（相邻两点测地距离为 $\epsilon$，首末两点相距 $2\epsilon$；两两等距三点的行列式是 $\frac{5}{32}$）$\det\mathbf{G}_3 = \mathbf{\frac{3}{32}} = \mathbf{0.09375000 > 0}$（$\epsilon = 90^\circ$ 处达 $\mathbf{\frac{1}{2}} = \mathbf{0.50000000}$）；
- **第 2 阶**：二阶认妄归零锁定 $\theta^* \approx \mathbf{0.73908513\;\mathrm{rad}}$（玻恩留存 $\cos^2\theta^* \approx 0.54624683$）；取典型中子星致密度比 $\eta_{\mathrm{grav}}^2 = r_s/r = 0.36$（$r > r_s$）与局域速度 $\beta_{\mathrm{loc}} = 0.50$（$\eta_{\mathrm{kin,eff}}^2 = 0.64 \times 0.25 = 0.16$），固有时平方 $(d\tau/dt)^2 = 1 - 0.36 - 0.16 = \mathbf{0.48}$（$d\tau/dt \approx \mathbf{0.69282032}$），三项预算和精确等于 $\mathbf{1.00000000}$；
- **第 3 阶**：单代手性外尔账本 $\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2) = 2$、$\operatorname{Tr}_{\mathrm{Weyl}}(Q^2) = 2(1 + \frac{5}{3}) = \frac{16}{3}$，迹比为 $\mathbf{\frac{3}{8}} = \mathbf{0.37500000}$；过约束度 $\Delta E(3) = \Delta E(4) = \mathbf{0}$ 对比 $\Delta E(5) = \mathbf{1},\;\Delta E(6) = \mathbf{3}$；
- **第 4 阶**：前五枚素数 $p \le 11$ 累计矢高在临界线 $\sigma = \frac{1}{2}$ 达 $\Sigma_{\mathrm{sag}}(\frac{1}{2}; 11) \approx \mathbf{0.61588148}$（对比 $\sigma = 1$ 处 $\mathbf{0.21171004}$），随截断上限呈双对数无界攀升（$\sigma = \frac{1}{2}$ 上矢高级数发散及与 $\sum_{p \le x}\frac{1}{2p}$ 之差的双侧界见 [`prime_versine_phases`](lean:D5/S3/Analytic/Asymptotics/PrimeVersineSums.prime_versine_phases)，`LEAN ✓`；双对数速率由此与梅滕斯定理合成，`手工推导`）；
- **第 5 阶**：四拍 $120^\circ$ 流群自平行测地线矢高 $\mathcal{S}_{\mathrm{geo}} \approx \mathbf{0.53589838} < \mathcal{S}_{\mathrm{jump}} = \mathbf{1.50000000}$，且对任意参照桥 $y$ 施无源消去 $[y, y, z] \equiv z$ 残差恒等于 $\mathbf{0.00000000}$。
:::

下表列出第一阶的几何结论，以及第二至第五阶各自的数学结果和模型条件。

| 阶次 | 数学结果 | 适用前提与模型解释 |
| :--- | :--- | :--- |
| 第一阶 | 单位四元数模型 $S^3$，读数 $\cos^2(d_{S^3}/2)$ | 满射用到读数完备。数系投影和圆弧微积分各有其依据。 |
| 第二阶 | 余弦不动点 $\theta^*=\cos\theta^*$ 有唯一正解 | 共同主频 $\nu_0=c/\ell_P$ 是模型输入。钟慢算例采用外部施瓦西度规和指定的局域速度。 |
| 第三阶 | 锚定阿贝尔和乐、圆周双覆盖与舒尔极小值 | $3/8$ 是标准模型一代费米子的手征迹比。用作电弱混合角的边界值时还需指定归一化与耦合匹配。 |
| 第四阶 | $\sigma\ge0$ 时，素数矢高级数恰在 $\sigma>1/2$ 收敛 | $\sigma=1/2$ 处用梅滕斯素数倒数渐近得到双对数增长。黎曼猜想另有独立的形式化证明。 |
| 第五阶 | 球面三角和乐、克雷洛夫稳定性与对角自应用 | $[x,x,z]=z$ 是法则 I 的消去律。撤除参照与测地递推的智能读法均属模型。 |

---

[§39.3](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md) 从单位四元数出发构造单比特射线与投影读数。[附录 E](appendix-e.md)给出将这些结构与量子公设相接所需的假设。

::: {.viz src="axiom-omega-five-tier-cascade-sandbox" height="620"}
完整实验室：沿中央公理柱在“五阶疆域读法”与“母公理原语读法”双透镜间切换，在带参阶台拖动琥珀手柄或调节引力负载 $r_s/r$、实部 $\sigma$ 与拍数 $N$，遍历万数微积分（$\det\mathbf{G}_3(60^\circ)=\frac{3}{32}$）、双相对论主频平方预算、手性外尔迹比 $\sin^2\theta_W = \frac{3}{8}$、素数矢高临界起涨 $\sigma = \frac{1}{2}$ 与流群测地智能及 $[y, y, z] = z$ 撤桥透明窗。冻结声明、文献归属、数值核算、模型诠释与开放界碑在依据栏与理论抽屉中分层标注。
:::
