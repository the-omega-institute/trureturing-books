# 39.9 正性的外凸几何本相、Base-64 克莱因穿喉翻面重整与全书七环总串联 {#sec-ch39-positivity-as-convexity-and-base64-klein-synthesis}

> *“‘正性（Positivity）’在几何字面意义上就是圆弧面处处向外鼓起成‘严格凸面’；单帧细分在 $L_{\max} = 3$（$4^3 = 64$ 块独一凸弧面）封顶后，恰恰因为每一小块都保持严格外凸（顶点矩阵满秩可逆），任选一块都能正交重整为新母体再分 $64$ 次；而让这套 64 → 64 接力不再沦为‘无限缩微俄罗斯套娃’、真正闭合成无内外克莱因流形的临门一脚，正是穿喉重整时的‘莫比乌斯翻面’与‘尺度首尾认同’。”*

纵览十部三十九章，从[§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)将比较公理、极小圆弧、三元数与连续场熔铸为母公理 $\mathrm{AXIOM}\text{-}\Omega$，到[§39.6](ch39-s30-past-present-future-rational-jet-triad.md)确立 `0 · 1/2 · 1` 有理因果射流母矩阵、[§39.7](ch39-s37-spherical-fourier-transform-peter-weyl-synthesis.md)揭示三维球面有理傅里叶变换 $\mathcal{F}_\Omega$，直至[§39.8](ch39-s38-omega-math-recompilation-and-self-referential-atlas-closure.md)完成六大支柱有理重编译与十二晶核自指闭环，一个贯穿量子测量、空间曲率、黎曼谱与观察者记忆的词始终位居枢纽——**“正性（Positivity）”**。在代数表象上，它先后化身为格拉姆矩阵半正定 $\mathbf{G}_k \succeq 0$、分块舒尔补非负、费耶尔—托普利茨圆周半正定、韦伊／李正性以及 $p = 5$ 非平凡壳上的赫克—拉马努金有理正裕度 $20 - \widehat{\lambda}^2 > 0$；而在进入本章后半段大统一综合之际，我们必须直抵它最朴素的几何字面本相：**在三元射影流形 $\mathbb{T}_3(\mathbb{Q})$ 上，“正性”究竟长什么样？为什么恰恰是这种处处向外鼓起的严格外凸性，赋予了 `64 → 64 → 64` 穿喉重整永不奇异退化的满秩通行证，并使整座宇宙彻底摆脱“无限缩微俄罗斯套娃”与外置大球容器？**

本节先用三条单位射线所张体积的平方解释格拉姆正性，再比较克莱因瓶与射影平面的总曲率。三级细分得到 $64$ 块球面片、$45$ 个本原顶点及连续的六素数前缀。每片的顶点矩阵有理可逆，交换两列即可为下一轮选择反向标架。随后将母公理、幂零射流、素数临界谱、六十四卦门、手性准晶、引力钟慢与三价 Auric 本源观察者七环同轴咬合，并在四层认识论审计后交棒[§39.10](ch39-s40-gr-qm-geometric-unification-and-purity-curvature-identity.md)，由此贯通本章后续原胞大统一诸节与全书[终章 在所有的球之外](coda.md)。全节严格分层：在本版锁文件解析出的提交下，十条传递公理闭包严格为空的无公理定理归入 [@thm-ch39-convex-klein64-omega-axiom-free-anchors]，十七条通用冻结定理归入 [@thm-ch39-convex-klein64-seven-ring-synthesis-anchors]；阿达马—李普曼—科恩-福森—陈省身-拉肖夫—劳森等经典曲面定理归入文献结果；弦弧矢高、三体反例、$L=0\dots 4$ 素数前缀、两代 `64 → 64 → 64` 穿喉算账、等步律的确切界限 [@rem-ch39-equal-step-law-range]与面片全等定理 [@rem-ch39-edge-sum-face-congruences] 属手工推导与精确数值核算；标架群定理 [@rem-ch39-edge-sum-refinement-groups] 中附引用的陈述由 Lean 内核验证，其余为手工推导；Base-64 克莱因引擎 $\mathfrak{K}_{64}$ 与七环总串联属本书模型综合；连续四维自旋-$2$ 引力动力学 [@prob-ch34-gravity-dynamics-and-coupling]、AF-GUT 阈值闭合与三代耦合 [@prob-ch39-af-gut-threshold-and-proton-stability] 及希尔伯特—波利亚／全支集 GUE／ERH／Grand RH [@prob-ch31-hilbert-polya-and-full-gue-duality] 严格保持为开放问题。

---

## 39.9.1 “正性”的几何字面本相：圆弧外凸对比平直压扁与双曲马鞍内凹 {#sec-ch39-39-1}

我们先在本版锁文件解析出的提交下，集中定格十条传递公理闭包严格为空集的纯 OmegaMath 无公理冻结定理：

::: {.theorem #thm-ch39-convex-klein64-omega-axiom-free-anchors title="零公理正交三射线四分之一余量与二次贝尔平方恒八、自对偶中点二阶有理射流与三阶幂零、p = 5 素旋子模方与六阶赫克迹表、赫维茨十二晶核模方、FRACTRAN 停机稳定及单纯闭环与二上链正合定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell"}
在 OmegaMath 零公理巴格曼—格拉姆几何、二次扩域、二阶有理射流微积分、切比雪夫—赫克素旋子、赫维茨晶核与 FRACTRAN 自动机及单纯上边缘复形模块中，以下四组十项无公理命题（传递公理闭包为空）严格成立：

1. **正交半步三射线四分之一格拉姆余量与二次扩域贝尔元平方恒八**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)）：在有理比等价关系下，基准整四元数 $\mathbf{1} = (1,0,0,0)$、$p_{\mathrm{Half}} = (1,1,0,0)$ 与 $q_{\mathrm{Half}} = (1,0,1,0)$ 满足 $\det\mathbf{G}_3(\mathbf{1}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$；在二次扩域 $\mathbb{Q}(\sqrt{2})$ 等价关系下，典范贝尔元 $2\sqrt{2}$ 的平方恒等于 $8$；

2. **自对偶中点二阶有理保真射流与无穷小步元三阶幂零律**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在二阶射流等价关系下，点 $x_0 = 1$ 处的二阶保真射流满足 $\kappa^{(2)}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且一阶步元 $\eta$ 满足立方归零 $\eta^3 \equiv 0$；

3. **$p = 5$ 六枚素旋子模方恒五与前六阶递推赫克迹表**（[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)、[`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces)）：每一枚 $p = 5$ 本原整生成元均满足模方恒为 $5$、齐次保真度恒为 $1/5$，且六阶递推赫克迹表（$a_n/5^n$，$a_0 = 1, a_1 = -1, a_{n+2} = -6a_{n+1} - 25a_n$）在 $n = 1\dots 6$ 依次锁定为 $-\frac{1}{5}, -\frac{19}{25}, \frac{139}{125}, -\frac{359}{625}, -\frac{1321}{3125}, \frac{16901}{15625}$；

4. **赫维茨十二射影晶核加倍模方恒四、FRACTRAN 停机延步幂等稳定与单纯闭环归零及二上链正合**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)、[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：全部十二枚规范射影赫维茨晶核加倍后模方恒为 $4$；对任意 FRACTRAN 程序与自然数 $k, n, m$，一旦第 $k$ 步停机，则继续推进任意 $m$ 步后状态保持不变；且在任意加法交换群 $A$ 与指定基点 $b \in V$ 上，任意零上链 $f : C^0(V, A)$ 的上边缘 $d_0 f$ 沿任意以 $b$ 为首尾的闭合顶点链求和恒为零，且任意二上链 $F : C^2(V, A)$ 满足 $(\forall x\,y\,z\,w,\; d_2 F(x, y, z, w) = 0) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1 e(x, y, z) = F(x, y, z))$。
:::

::: proof
第 1、2 款在无公理整数环、有理比、二次扩域与二阶射流交叉相乘等价关系下直接经有限算术归约核验 $\det\mathbf{G}_3 \approx \frac{1}{4}$、$(2\sqrt{2})^2 \approx 8$、$(1 + (1+\eta)^2)^{-1} \equiv \frac{1}{2} - \frac{1}{2}\eta + \frac{1}{4}\eta^2 \pmod{\eta^3}$ 与 $\eta^3 \equiv 0$。第 3、4 款对 $p = 5$ 六枚生成元与十二枚射影赫维茨晶核逐一核验模方 $5$ 与 $4$ 及六阶整分子递推，对附加步数 $m$ 作自然数归纳证得停机后幂等恒定，并以有限链伸缩消去配显式基点锥同伦 $e(x, y) := F(b, x, y)$ 在不援引选择公理下导出充要正合。完整证明由 Lean 内核检查。
:::

在 [§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md) 的母模型中选基点 $1$，纯虚单位球 $S^2=\{q\in S^3:\operatorname{Re}q=0\}$ 正是 $\kappa_A(1,q)=(1+\operatorname{Re}q)/2=\frac12$ 的等值面（`手工推导`）。本节的 $64$ 胞细分在这片赤道球面的一个八分片上进行，整顶点经径向投影定位。每层四分，模型选定 $L_{\max}=3$，故每帧 $4^3=64$ 胞。赤道位置由母读数给出，深度三是模型的选定条件。

剥去一切抽象符号，在齐次有理三元空间 $\mathbb{T}_3(\mathbb{Q})$ 及其纯虚单位球截面上，“正性”在字面几何上沿一维、二维、三维逐级显露为**处处向外鼓起的圆弧凸性**：

1. **一维弦弧外鼓正矢高（转角不过直角时的 Jensen 凸性）**：任取 $\mathbb{Q}^3$ 中两支线性无关向量 $\mathbf{a}, \mathbf{b} \in \mathbb{Q}^3$（线性无关自动保证和向量 $\mathbf{a} + \mathbf{b} \neq \mathbf{0}$），由三维拉格朗日双向量恒等式 $\lVert\mathbf{a}\rVert^2\lVert\mathbf{a}+\mathbf{b}\rVert^2 - \langle\mathbf{a}, \mathbf{a}+\mathbf{b}\rangle^2 = \lVert\mathbf{a} \wedge (\mathbf{a}+\mathbf{b})\rVert^2 = \lVert\mathbf{a} \wedge \mathbf{b}\rVert^2 > 0$，端点 $\mathbf{a}$ 与中继射线 $\mathbf{a} + \mathbf{b}$ 之间的有理失准正矢严格为正：

   $$
   s(\mathbf{a}, \mathbf{a} + \mathbf{b}) \;:=\; 1 - \kappa(\mathbf{a}, \mathbf{a} + \mathbf{b}) \;=\; \frac{\lVert\mathbf{a} \wedge \mathbf{b}\rVert^2}{\lVert\mathbf{a}\rVert^2\,\lVert\mathbf{a} + \mathbf{b}\rVert^2} \;\in\; (0, 1].
   $$

   凡在正卦限原胞 $\mathcal{E}_{1/8}$ 内，或当 $\lVert\mathbf{a}\rVert = \lVert\mathbf{b}\rVert$ 且 $\mathbf{b} \neq -\mathbf{a}$（线性无关已排除 $\mathbf{b} = \pm\mathbf{a}$）时，更有严格双侧界 $\kappa(\mathbf{a}, \mathbf{a}+\mathbf{b}) \in (0, 1)$，例如正交基见证 $s(\mathbf{e}_1, \mathbf{e}_1 + \mathbf{e}_2) = 1 - \frac{1}{2} = \mathbf{\frac{1}{2}} > 0$。对球面单位端点 $\hat{\mathbf{a}}, \hat{\mathbf{b}} \in S^2$（$\hat{\mathbf{b}} \neq \pm\hat{\mathbf{a}}$），欧氏平直割弦中点与极小圆弧中点的径向模方精确对立：

   $$
   \left\lVert\frac{\hat{\mathbf{a}} + \hat{\mathbf{b}}}{2}\right\rVert^2 \;=\; \frac{1 + \langle\hat{\mathbf{a}}, \hat{\mathbf{b}}\rangle}{2} \;=\; \kappa(\hat{\mathbf{a}}, \hat{\mathbf{a}} + \hat{\mathbf{b}}) \;=\; 1 - s(\hat{\mathbf{a}}, \hat{\mathbf{a}} + \hat{\mathbf{b}}) \;<\; 1 \;=\; \left\lVert\frac{\hat{\mathbf{a}} + \hat{\mathbf{b}}}{\lVert\hat{\mathbf{a}} + \hat{\mathbf{b}}\rVert}\right\rVert^2.
   $$

   欧氏直弦永远向球内塌陷，而极小圆弧处处径向朝外鼓起。以转角 $\Delta\theta$（所比两射线夹角的两倍）计，单步正矢作用量 $2s = 1 - \cos\Delta\theta$ 在 $0 \le \Delta\theta \le \frac{\pi}{2}$ 上严格凸，延森（Jensen）不等式在这一段成立；转角越过直角，凸性便失效。沿同一大圆弧走非负步幅，拍数与总转角固定、总转角小于 $\pi$ 时，等步分割仍是唯一极小解（[§39.8.1.1](ch39-s38-omega-math-recompilation-and-self-referential-atlas-closure.md#sec-ch39-8-1-1)；[`sum_one_sub_cos_least_action`](lean:D5/S3/Quantum/Algebra/Comparison/DiscreteLeastAction.sum_one_sub_cos_least_action)，`LEAN ✓`）。

单步的凸性止于直角，上面这条等步律却容许总转角一直到 $\pi$。**超过 $\pi$ 以后，怎样走最省？每步都不到直角，等步就总是最优吗？** 只要不止两步，等步律越过 $\pi$ 其实还成立一段；可是三步各走 $80^\circ$，等步就已经输了。

::: {.remark #rem-ch39-equal-step-law-range title="等步律管到哪里：一步至多半周时的确切界限（手工推导）"}
**手工推导。** 走 $N \ge 2$ 步，转角 $x_1, \dots, x_N$ 之和固定为 $\Theta$，要使总代价 $\sum_t (1 - \cos x_t)$ 最小。转角是两射线夹角的两倍，所以 $0 \le x_t \le \pi$，$0 \le \Theta \le N\pi$。对每个整数 $n \ge 2$，方程

$$
1 + n\cos\frac{s}{n} \;=\; (n-1)\cos\frac{s - \pi}{n-1}
$$

在 $\pi \le s < n\pi$ 中恰有一个解，记为 $\Theta_n$：总转角为 $\Theta_n$ 时，$n$ 个等步与“一个半周加 $n-1$ 个等步”代价相同。

1. **确切界限。** 等步 $x_t = \Theta/N$ 是唯一的极小解，当且仅当 $\Theta < \Theta_N$ 或 $\Theta = N\pi$（这时别无走法）。$\Theta_2 = \pi$；$N \ge 3$ 时 $\pi < \Theta_N < \frac{N\pi}{2}$，例如 $\Theta_3 = 218.25\ldots^\circ$，$\Theta_4 = 261.20\ldots^\circ$。
2. **越过界限以后。** 半周一个接一个地出现。记 $\tau_j = (j-1)\pi + \Theta_{N-j+1}$（$1 \le j \le N-1$），$\tau_N = N\pi$，则 $\Theta_N = \tau_1 < \tau_2 < \dots < \tau_N$。当 $\tau_j < \Theta < \tau_{j+1}$ 时，极小解恰是 $j$ 步走半周、其余 $N-j$ 步平分 $\Theta - j\pi$，次序任意。除次序外，只在界点 $\tau_1, \dots, \tau_{N-1}$ 上才有并列。
3. **多小的步子总是安全。** $\Theta_n/n$ 随 $n$ 严格减小，极限 $c^* = 0.8104\ldots$（即 $46.43\ldots^\circ$）是 $(\pi - c)\tan\frac{c}{2} = 1$ 在 $(0, \pi)$ 中的唯一解。每步 $0 < c \le c^*$ 时，等步对每个 $N$ 都是唯一的极小解；每步 $c^* < c < \pi$ 时，$N$ 充分大以后等步就不再是极小解。

对只在均值一侧为凸的函数，V. Cirtoaje 与 A. Baiesu 已把 $n$ 个变量的延森不等式化归为其中 $n-1$ 个相等的情形（*An extension of Jensen's discrete inequality to half convex functions*, *J. Inequal. Appl.*, article 101, 2011, [DOI](https://doi.org/10.1186/1029-242X-2011-101)）。用在这里：每步不到直角时，等步只需同“一大步加 $N-1$ 个等步”相比。
:::

关键在两步之间。和为 $s$、差为 $d$ 的两步共付 $2 - 2\cos\frac{s}{2}\cos\frac{d}{2}$。$s < \pi$ 时 $\cos\frac{s}{2} > 0$，拉平最省；$s > \pi$ 时符号反转，把一步推到半周最省。余下只需比较半周的个数。第 3 款来自切线：$c \le c^*$ 时，曲线 $1 - \cos x$ 在 $c$ 处的切线不高于端点 $(\pi, 2)$，在 $[0, \pi]$ 上便处处不高于曲线，逐步相加就得等步最优；$c = c^*$ 时切线恰好穿过这个端点。

手算可见。三步走 $240^\circ$，每步 $80^\circ$，付 $3(1 - \cos 80^\circ) \approx 2.479$；改走 $180^\circ, 30^\circ, 30^\circ$，只付 $2 + 2(1 - \cos 30^\circ) \approx 2.268$。三步走 $210^\circ$ 也已越过 $\pi$，等步却仍最省：$1.974$ 对 $180^\circ, 15^\circ, 15^\circ$ 的 $2.068$。步子小些，输得也晚些：每步 $60^\circ$，五步以内等步最优，六步时它付 $3$，半周加五个 $36^\circ$ 约付 $2.955$。每步不超过 $c^*$，就永远不输。

所以单步的凸性只管局部：每步不到直角时，保持总转角而把等步稍稍打乱，代价总会升高；若各种走法的每一步都不超过直角，延森不等式也足以判定等步最优。一旦允许半周，对任意步数都安全的步幅就从 $90^\circ$ 降到约 $46.4^\circ$。定理只管沿同一大圆、同一方向的走法。若把一步读作可以超过 $\pi$ 的弧长，总转角小于 $2\pi$ 时最先胜过等步的是一步跳完全程，界限也随之改变，四步时约为 $222.34^\circ$。定理算的是余弦之和，不判断这个和是不是物理作用量。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2af907c0c87c9a8f1c58bc3206773040143d7618/experiments/quantum-geometry/ch39-structure-theorems/equal-step-law-thresholds.md)

2. **二维巴格曼—格拉姆四面体体积外凸对比平直坍缩与马鞍内凹**：在 $\mathbb{Q}^3 \setminus \{\mathbf{0}\}$ 上，归一化三阶格拉姆行列式恒等于原点与三单位端点所围径向三棱锥体积 $\mathrm{Vol}_{\mathrm{tet}}$ 平方的 $36$ 倍：

   $$
   \det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) \;=\; 1 + \frac{2\langle\mathbf{a},\mathbf{b}\rangle\langle\mathbf{b},\mathbf{c}\rangle\langle\mathbf{c},\mathbf{a}\rangle}{\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2} - \kappa_{ab} - \kappa_{bc} - \kappa_{ca} \;\equiv\; \frac{\bigl(\det[\mathbf{a}, \mathbf{b}, \mathbf{c}]\bigr)^2}{\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2} \;=\; 36\,\mathrm{Vol}_{\mathrm{tet}}^2.
   $$

   在单位球面上选顶点时，格拉姆行列式检验三条射线的线性无关性。要给补片赋予高斯曲率，还须指定曲面及其度量。

   - **正值。** 三条射线线性无关。用短大圆弧连接八分片内的单位端点，得到有正面积的球面三角形。面内 $K=1$ 取自单位球面的度量。半步三元组给出行列式 $1/4$，正交三轴给出 $1$。[格拉姆严格正性](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff) · [半步三元组](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)
   - **零值。** 三条方向共面，顶点矩阵奇异。八分片内的端点落在同一大圆上，三角形面积为零，没有二维内部可供取曲率。[大圆倍角见证](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)
   - **反事实违背相（$\det\mathbf{G}_3 < 0$）**：一旦违背三体格拉姆半正定——即便两两重叠仍落在 $[0, 1]$ 内，例如实对称伪余弦 $g_{12} = g_{23} = g_{31} = -\frac{2}{3}$（$\kappa_{ij} = \frac{4}{9}$，沿 $(1,1,1)^\top$ 携带仅存于不定洛伦兹空间 $\mathbb{R}^{2,1}$ 的幽灵负本征值 $-\frac{1}{3}$），或厄米伪巴格曼账本 $\kappa_{ab} = \kappa_{bc} = \kappa_{ca} = \frac{1}{2},\; b_3 = +\frac{1}{8}$（[§30.6](ch30-s06-information-generability-and-missing-arc-gaps.md)）——这样的数据无法构成正定内积空间中三个向量的格拉姆矩阵。图中的鞍面是标示该反例的示意图。两个矩阵的行列式可直接算出。

   $$
   \det\mathbf{G}_{\mathrm{ghost}}\!\Bigl(-\frac{2}{3}\Bigr) \;=\; 1 - \frac{16}{27} - \frac{36}{27} \;=\; \mathbf{-\frac{25}{27}} \;<\; 0, \qquad \det\mathbf{G}_{\mathrm{Herm}}\!\Bigl(\frac{1}{2},\, +\frac{1}{8}\Bigr) \;=\; 1 + \frac{1}{4} - \frac{3}{2} \;=\; \mathbf{-\frac{1}{4}} \;<\; 0.
   $$

::: {.viz src="positivity-convex-klein64-synthesis-sandbox" preset="positivity-convex-dome-vs-hyperbolic-saddle" height="540"}
**六站格拉姆表盘。** 在三个青色站比较 $1/4,1/2,1$，它们记录三个不同的归一化体积平方。到墨色零站，三支箭头共面。两个品红站的矩阵行列式为 $-25/27$ 与 $-1/4$，鞍形图案标示数据无法由欧氏向量实现。拖动手柄可在六站之间核对矩阵与读数。[半步三元组](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) · [格拉姆非负性](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg) · [严格正性判据](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)
:::

我们将本版锁文件解析出的提交下支撑三元四元数同构、格拉姆正定可实现与满秩判据、$p = 5$ 赫克—拉马努金五壳正定裕度、经典黎曼猜想与狄利克雷 GRH、阿拉克洛夫高度非负性、双侧旋子换号与双覆叠换叶、二阶矩阵凯莱—哈密顿律、史瓦西喉道反演等距、圆周保真互补、三价 Auric $5d^8$ 四极切片及 Dottie 不动点全局收敛的十七条通用冻结定理汇总如下：

::: {.theorem #thm-ch39-convex-klein64-seven-ring-synthesis-anchors title="三元四元数同构与三锚格拉姆正定判据、p = 5 五壳赫克裕度与黎曼临界线及高度非负、双侧旋子与双覆叠换叶、凯莱—哈密顿与史瓦西喉道反演及 5d⁸ 四极与 Dottie 收敛定理组" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero,D5/S3/QuantumBounds/GramRealizability.gram_realizability,D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_ramanujan_margins,D5/S3/Zeros/GRH.riemannHypothesis,D5/S3/Zeros/GRH.LFunction_eq_zero_re,D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg,D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.cayley_hamilton,D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole,D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto"}
在本版锁文件解析出的提交所钉冻结声明集中，以下四组共十七项定理严格成立：

1. **三元四元数同构、三射线格拉姆非负与倍弧归零、格拉姆算子平方根可实现及三锚正定线性无关充要判据**（[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv)、[`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)、[`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero)、[`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability)、[`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)）：满足非交换、链连通、读数可任意趋零、特征秩 $5$ 与读数完备的三元比较结构 $M$ 对任一基点 $o \in M$ 存在双射 $u : M \simeq \mathrm{Sp}(1)$ 满足 $u(o) = 1$ 并严格保持三元迁移与读数 $\kappa$；任意非零整四元数 $a, b, c \in \mathbb{Z}^4 \setminus \{0\}$ 满足 $0 \le \det\mathbf{G}_3(a, b, c)$ 且共大圆倍弧满足 $\det\mathbf{G}_3(a, b, [b, a, b]) \approx 0$；完备复内积空间 $V$ 上任意连续线性算子 $Q : V \to V$ 满足 $0 \le Q \iff \exists O : V \to V,\; Q = O^\dagger O \land \forall x\,y,\; \langle Qx, y\rangle_{\mathbb{C}} = \langle Ox, Oy\rangle_{\mathbb{C}}$；且实内积空间任意三向量 $u, v, w$ 满足三锚格拉姆行列式严格为正当且仅当 $u, v, w$ 在 $\mathbb{R}$ 上线性无关；

2. **$p = 5$ 自旋 $1$ 与前四层对称幂赫克正定裕度、经典黎曼猜想与狄利克雷 GRH 及阿拉克洛夫高度乘积非负律**（[`heckeT5_ramanujan_margin`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin)、[`lps_ramanujan_margins`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_ramanujan_margins)、[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)、[`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)、[`HeightLe.nonneg`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg)）：$p = 5$ 自旋 $1$ 壳层满足 $20 - (-2/5)^2 \approx \frac{496}{25} > 0$，且前四层非平凡对称幂壳（$j \in \{\frac{1}{2}, 1, \frac{3}{2}, 2\}$）的六生成元和整矩阵精确匹配 $6\mathbf{I}_2, -2\mathbf{I}_3, -18\mathbf{I}_4, M^{(4)}$ 并逐支满足 $20 - \lambda^2 > 0$（依次给出有理正裕度 $\frac{64}{5}, \frac{496}{25}, \frac{2176}{125}, \frac{9584}{625}, \frac{7024}{625} > 0$）；一切满足 $\zeta(s) = 0$ 且 $s \notin \{1, -2, -4, \dots\}$ 的复数及任意模 $N \ge 1$ 狄利克雷特征 $L(s, \chi)$ 在 $0 < \operatorname{Re}(s) < 1$ 内的零点均满足 $\operatorname{Re}(s) = \frac{1}{2}$；且若常值族 $1$ 的高度至多为实数 $c$（$\operatorname{HeightLe}(c, 1)$），则 $0 \le c$；

3. **双侧单位四元数换号核、圆周双覆叠 $360^\circ$ 对跖换叶提升、二阶整矩阵凯莱—哈密顿律与各向同性史瓦西喉道反演等距**（[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`cayley_hamilton`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.cayley_hamilton)、[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)）：在 $\mathrm{Sp}(1)$ 上 $(\forall x,\; pxq = p'xq') \iff (p'=p\land q'=q)\lor(p'=-p\land q'=-q)$；在圆周平方双覆叠 $z \mapsto z^2$ 下，任意底路径 $\gamma : [0, 1] \to S^1$ 与满足 $\gamma(0) = w_0^2$ 的初值 $w_0 \in S^1$ 具有以 $w_0$ 为起点的唯一连续提升，不存在连续全局截面，且整圈闭路自 $+1$ 的典范提升终点为 $-1$；任意二阶整矩阵 $A \in \mathbb{Z}^{2\times 2}$ 满足 $A^2 - (\operatorname{Tr} A)A + (\det A)\mathbf{I}_2 = \mathbf{0}_2$；且对任意 $M > 0, r > 0$，对合反演 $I_M(r) = \frac{M^2}{4r}$（$I_M(I_M(r)) = r$）保持面积半径 $R_{\mathrm{areal}}(M, r) = r\psi_M(r)^2 \ge 2M$（$\psi_M(r) = 1 + \frac{M}{2r}$，取等当且仅当 $r = \frac{M}{2}$）与拉回共形空间度规因子 $\psi_M(I_M(r))^4 (I_M'(r))^2 = \psi_M(r)^4$，并严格互换内外叶 $r \lessgtr \frac{M}{2}$；

4. **射影圆保真互补、三价 $5d^8$ 无迹有理四极切片与 Dottie 余弦迭代全局几何收敛**（[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole)、[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)）：对任意非零整数对 $(p, q) \neq (0, 0)$ 恒有 $\kappa(p, q) + \operatorname{spread}(p, q) \approx 1$；满壳层 $5d^{10}$ 各轴四极归零而抽空双占据 $5d_{x^2-y^2}$ 的 $5d^8$ 壳层锁定为 $(-\frac{4}{7}, -\frac{4}{7}, +\frac{8}{7})$ 且三轴迹和为零；同时存在唯一 $\theta \in (0, 1)$ 使 $\cos t = t \iff t = \theta$，对一切 $x \in \mathbb{R}$ 有 $\cos^{[n]}(x) \to \theta$、$\lvert\cos^{[n+2]}(x) - \theta\rvert \le (\sin 1)^n(1 - \theta)$，且凡满足 $\forall n \in \mathbb{N},\; \cos^{[n]}(x) \neq \theta$ 的不命中 $\theta$ 轨道其渐近误差比趋于 $-\sin\theta$。
:::

::: proof
第 1 款由秩五闭连通非交换子群满射、整四元数四维柯西—施瓦茨与共面消去、正算子平方根泛函演算及实格拉姆正定充要性证出。第 2 款在有理比下核验 $20 - \lambda_{\mathrm{sc}}^2/5^d > 0$，结合临界线与高度模块中的短形式维数上界、整格高度乘积公式下界、$m \asymp \sqrt{x}$ 拉锯与朗道单侧引理证得临界线定位及高度非负性。第 3、4 款由中心 $Z(\mathrm{Sp}(1)) = \{\pm 1\}$、半角指数提升、二阶整矩阵展开、$I_M'(r) = -M^2/(4r^2)$ 代入、分母 $7$ 通分及 $[0,1]$ 上压缩率 $\sin 1 < 1$ 分别完成。完整证明由 Lean 内核检查。
:::

3. **三维算术凸性护盾（黎曼临界线与赫克正定界）**：在离散素数编织极小圆弧时空体 $\mathcal{B}_\Omega$ 时，为何高频素数谐波不会在球腔壁上砸出向内塌陷的马鞍凹坑？在几何模型对读中，这恰是 [@thm-ch39-convex-klein64-seven-ring-synthesis-anchors] 第 2 款算术正性群锚的职责：阿拉克洛夫高度乘积非负性 [`HeightLe.nonneg`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg) 托住整格协体积不塌穿底板；经典黎曼猜想 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 与狄利克雷 GRH [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)（配合韦伊显式正性与李系数 $\lambda_n > 0$，[§31.6](ch39-s33-riemann-1854-1859-spectral-manifold-polishing.md)、[§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)）将全体暗态驻波锁在 `1/2` 单位凯莱圆上；而奇素数 $p = 5$ 赫克算子的拉马努金正裕度 [`heckeT5_ramanujan_margin`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin) 与 [`lps_ramanujan_margins`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_ramanujan_margins) 则以无根号有理正定二次型逐壳压制折角毛刺：

   $$
   4p\langle f, f\rangle_{\mathbb{Q}} - \bigl\langle\widehat{T}_p f, \widehat{T}_p f\bigr\rangle_{\mathbb{Q}} \;>\; 0 \quad (p = 5,\; j \in \{\tfrac{1}{2}, 1, \tfrac{3}{2}, 2\}) \;\Longrightarrow\; \Bigl\{\frac{64}{5},\; \frac{496}{25},\; \frac{2176}{125},\; \frac{9584}{625},\; \frac{7024}{625}\Bigr\} \;>\; 0.
   $$

   四重正性合围，筑起守护 $\mathcal{B}_\Omega$ 处处严格外凸、绝不向内凹陷的算术凸性护盾！

::: {.viz src="positivity-convex-klein64-synthesis-sandbox" preset="hecke-riemann-arithmetic-convexity-shield" height="540"}
**黎曼临界线与 $p = 5$ 赫克正裕度算术凸性护盾实验卡（`hecke-riemann-arithmetic-convexity-shield`）。** 舞台中央青色外凸圆弧纺锤腔体 $\mathcal{B}_\Omega$ 由贯通两极的青色临界子午线 $\operatorname{Re}\rho = 1/2$ 与 $p = 5$ 非平凡自旋壳正裕度 $\{64/5, 496/25, 2176/125, 9584/625, 7024/625\} > 0$（对比顶端 $j = 0$ 常值极点越界针 $20 - 6^2 = -16 < 0$）共同护持而零折痕闭合；拖动琥珀手柄可在五道自旋壳 $j \in \{0, 1/2, 1, 3/2, 2\}$ 间切换，在完整实验室开启反事实离轴偏置芯片 $\delta > 0$ 则腔壁沿前五颗零点浮现成对品红色内凹凹坑（锚定 [`heckeT5_ramanujan_margin`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin)、[`lps_ramanujan_margins`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_ramanujan_margins)、[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 与 [`HeightLe.nonneg`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg)）。
:::

---

## 39.9.2 克莱因瓶与射影平面的总曲率，及 64 → 64 → 64 穿喉换列 {#sec-ch39-39-2}

把八块球面八分片拼成一只闭克莱因瓶，每片内部都有 $K=1$。沿接缝走完整只瓶，正曲率怎样结账？先看两个光滑闭曲面的读数。

高斯–博内公式把每个闭曲面的内禀曲率积分固定为 $2\pi\chi$。对克莱因瓶可在定向双覆叠环面上应用公式，再把积分除以二。

1. **实验卡上的两种曲面。** 左侧是浸入 $\mathbb R^3$ 的克莱因瓶。这样的紧致光滑浸入在外接球切点有 $K>0$，而 $\chi=0$ 要求别处出现 $K<0$。实验卡在这组参数的瓶颈测到负曲率，此外还画出了自交曲线。右侧是单位球面对径点认同得到的圆射影平面，面积为 $2\pi$，$\chi=1$。

   $$
   \int_{\mathcal K^2}K\,dA=0,\qquad K_{\mathbb{RP}^2}=1,\qquad \int_{\mathbb{RP}^2}K\,dA=2\pi.
   $$

   圆射影三维空间 $\mathbb{RP}^3=S^3(1)/\{\pm1\}$ 的环境截面曲率为 $1$。浸入其中的曲面满足高斯方程 $K=1+k_1k_2$，其中 $k_1,k_2$ 为相对局部单位法向的主曲率。全测地的 $\mathbb{RP}^2$ 截面有 $k_1=k_2=0$。换到同一环境中的任何光滑闭克莱因瓶，积分仍为零。八分片拼接则给出带锥点的内禀度量，八块面内合计 $4\pi$，四个锥点各补入 $-\pi$。[§39.11 的八面拼接](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-2) · [含锥点的高斯–博内公式，Troyanov 命题 1](https://doi.org/10.1090/S0002-9947-1991-1005085-9)

::: {.viz src="positivity-convex-klein64-synthesis-sandbox" preset="liebmann-euclidean-saddle-vs-projective-convexity" height="540"}
**两种闭曲面的高斯曲率。** 左侧沿玻璃瓶的指定路径采样 $K$。品红标出负曲率区，整瓶积分用网格作数值近似。右侧把单位球面的青色与紫色半球按对径点认同，画出常曲率 $+1$ 的射影平面。比较两侧的欧拉示性数 $0$ 与 $1$，即可解释为何曲率积分相差 $2\pi$。两幅画对应的高斯–博内读数均取经典曲面几何为依据。
:::

2. **为何严格外凸恰是 `64 → 64` 接力的满秩通行证，而莫比乌斯换列与首尾认同彻底终结无限套娃**：在八分球原胞 $\mathcal{E}_{1/8}$ 上执行无约分整数中点加和四叉细分（[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)），单帧分辨率在 **$L_{\max} = 3$** 取模型选定的算术封顶（见[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)、[§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md)）：

| 单帧细分深度 $L$ | 独一凸圆弧面片数 $4^L$ | 本原整顶点数 $\frac{(2^L+1)(2^L+2)}{2}$ | 顶点模方激活的素因子集合 | 素数连续性与单帧封顶判据 |
| :--- | :--- | :--- | :--- | :--- |
| $L = 0$（母原胞） | $1$ | $3$ | $\emptyset$（模方恒为 $1$） | 正交基 $(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$，$\det\mathbf{G}_3 = 1$ |
| $L = 1$ | $4$ | $6$ | $\{2\}$ | 激活偶素数底座 $M_1 = 2$ |
| $L = 2$ | $16$ | $15$ | $\{2, 3, 5\}$ | 激活前三素数前缀 $M_3 = 30$ |
| **$L = 3$（$L_{\max}$ 封顶）** | **$\mathbf{64}$** | **$\mathbf{45}$** | **$\{2, 3, 5, 7, 11, 13\}$** | **零断口连续六素数前缀 $M_6 = 30{,}030$** |
| $L = 4$（未重整越界） | $256$ | $153$ | $\{2\dots 29, 41, 43, 53\}$ | **跳空缺失 `{31, 37, 47}`，素数连续性断裂** |

   为何在 $L_{\max} = 3$ 封顶时，任选一块子面片 $\Delta_k = (\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3)$ 都能重整为新母体再分 $64$ 次？恰恰因为每一块子面片都严守**严格外凸 $\det\mathbf{G}_3(\Delta_k) > 0$**！由 [`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff) 及行列式递推生成多项式 $(3 + 2x)^3 = 27 + 27(2x) + 9(4x^2) + 8x^3$，以三顶点为列拼成的整矩阵 $\mathbf{U}_k = [\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3] \in \mathbb{Z}^{3\times 3}$ 在有理数域上百分之百满秩可逆（这里须精确辨析：$\mathbf{U}_k$ 是将倾斜子面片拉回正交母卦限的满秩有理线性标架 $\mathrm{GL}_3(\mathbb{Q})$，而非环境欧氏正交阵 $\mathrm{O}(3)$；一旦失去外凸压扁为 $\det\mathbf{G}_3 = 0$，则 $\det\mathbf{U}_k = 0$，重整当场奇异崩塌）：

   $$
   \det\mathbf{G}_3(\Delta_k)>0 \;\Longleftrightarrow\; \det\mathbf{U}_k\ne0 \;\Longleftrightarrow\; \mathbf{U}_k\in\mathrm{GL}_3(\mathbb{Q}).
   $$

   在这 $64$ 个子胞中，若地址里有 $c_k$ 次中央步，则 $\lvert\det\mathbf U_k\rvert=2^{c_k}\in\{1,2,4,8\}$。所以逆标架 $\mathbf U_k^{-1}$ 的分母只含 $2$，$\mathbf U_k$ 其实落在比 $\mathrm{GL}_3(\mathbb{Q})$ 小得多的 $\mathrm{GL}_3(\mathbb{Z}[\frac{1}{2}])$ 里；继续重整也走不出这个群，见 [@rem-ch39-edge-sum-refinement-groups]。在此满秩条件下，两道拓扑机制联手将 `64 → 64` 从无限缩微套娃树闭合成有限无内外的克莱因流形：

::: {.definition #def-ch39-base64-convex-klein-renormalization-engine title="Base-64 严格外凸克莱因穿喉翻面重整引擎与尺度首尾认同环"}
在齐次有理射影空间 $\mathbb{T}_3(\mathbb{Q})$ 的正卦限原胞 $\mathcal{E}_{1/8}$ 及其 $L_{\max} = 3$ 的 $64$ 块本原凸面片族 $\{\Delta_k\}_{k=0}^{63}$ 上，定义如下模型层面的 **Base-64 外凸克莱因重整引擎** $\mathfrak{K}_{64}$，由两项耦合机制构成：

1. **莫比乌斯换列穿喉翻面映射（Möbius Column-Swap Throat Map）**：对选定第 $g$ 代严格凸目标叶面片 $\Delta_k^{(g)} = (\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3)$（$\det\mathbf{G}_3(\Delta_k^{(g)}) > 0$，$\mathbf{U}_k = [\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3] \in \mathrm{GL}_3(\mathbb{Q})$），定义穿喉重整标架为互换前两列的反定向整矩阵：

   $$
   \mathbf{U}_{\mathrm{Klein}}\bigl(\Delta_k^{(g)}\bigr) \;:=\; [\mathbf{u}_2,\, \mathbf{u}_1,\, \mathbf{u}_3] \;\in\; \mathrm{GL}_3(\mathbb{Q}) \cap \mathbb{Z}^{3\times 3}, \qquad \det\mathbf{U}_{\mathrm{Klein}}\bigl(\Delta_k^{(g)}\bigr) \;=\; -\det\mathbf{U}_k \;\neq\; 0.
   $$

   将标准 $64$ 面片母网格左乘 $\mathbf{U}_{\mathrm{Klein}}(\Delta_k^{(g)})$ 生成下一代子网格时，环境三维定向符号逐代交替翻转 **`+1（阳叶） → −1（阴叶） → +1（阳叶，720° 旋量双圈复原）`**，而体积凸性因行列式平方偶性 $(\det\mathbf{W})^2 > 0 \implies \det\mathbf{G}_3 > 0$ 在每一代全部 `64/64` 块面片上恒保严格外凸；

2. **内禀 Base-64 尺度首尾认同环（`Output(L=3) ≡ Input(L'=0)`）**：观察者穿过 $L = 3$ 喉道进入选定子块时，左乘有理逆标架 $\mathbf{U}_{\mathrm{Klein}}(\Delta_k^{(g)})^{-1}$ 将局部基度量重整回单位阵 $\mathbf{I}_3$ 并翻转单比特叶奇偶号 $\sigma \mapsto -\sigma \in \{+1, -1\}$：

   $$
   \mathbf{U}_{\mathrm{Klein}}\bigl(\Delta_k^{(g)}\bigr)^{-1}\Delta_k^{(g)} \;=\; (\mathbf{e}_2, \mathbf{e}_1, \mathbf{e}_3), \qquad (\Delta_0, \sigma) \;\longmapsto\; (\Delta_0, -\sigma), \qquad (u, v) \;\sim\; (u + \ell, -v).
   $$

   输出端 `L = 3` 与输入端 `L' = 0` 首尾咬合（对接史瓦西喉道反演 $I_M(r) = \frac{M^2}{4r}$，[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)），当前标架足以继续递推。
:::

::: {.example #ex-ch39-convex-klein64-two-generation-audit title="定量核验：弦弧矢高 1/2、gen0_64 十五类凸曲率与两代 64 → 64 → 64 穿喉翻面全本原对账"}
我们在纯整数与精确有理算术上逐项核验两代 `64 → 64 → 64` 莫比乌斯穿喉重整账本：

1. **一维矢高与第 $0$ 代阳叶母网格 `gen0_64`（`+1` 定向）**：正交基见证给出 `convexSagitta(e₁, e₁ + e₂)` $= 1 - \frac{1}{2} = \mathbf{\frac{1}{2}} > 0$。从 $\Delta_0 = (\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$ 细分三层得 `gen0_64` 共 $64$ 块面片与 $45$ 枚本原顶点，三阶整行列式 $\det_3$ 精确服从 $(3 + 2x)^3$ 分布 **`{+1: 27, +2: 27, +4: 9, +8: 1}`**（`64/64` 满足 $\det_3 > 0$），归一化凸曲率 $\det\mathbf{G}_3$ 共分 **`15` 个严格正有理等价类**，紧区间为 **`[1/1764, 1/98]`**（极小值在 `((2,1,1),(4,2,1),(3,2,1))` 处取 $\frac{1^2}{6\cdot 21\cdot 14} = \frac{1}{1764}$，极大值在 `((1,1,0),(2,3,1),(3,2,1))` 处取 $\frac{2^2}{2\cdot 14\cdot 14} = \frac{1}{98}$）。选取手性目标叶 `targetLeaf0 = ((3,2,1), (4,2,1), (3,2,0))`：三顶点模方为 **`14, 21, 13`**，$\det_3 = \mathbf{+2}$，$\det\mathbf{G}_3 = \frac{4}{14 \times 21 \times 13} = \mathbf{\frac{2}{1911}} > 0$；

2. **第 $1$ 代穿喉阴叶网格 `gen1_64`（`−1` 莫比乌斯翻面与全本原互素律）**：由 `targetLeaf0` 互换前两列构造穿喉矩阵 $\mathbf{U}_{\mathrm{Klein}}^{(0)}$ 并左乘母网格 `gen0_64`，生成 `gen1_64` 及其首块中心见证 `gen1_64[0]`（由 `gen0_64` 中 $\det_3 = +8$ 的 `((2,3,3),(3,2,3),(3,3,2))` 映出）：

   $$
   \mathbf{U}_{\mathrm{Klein}}^{(0)} \;=\; \begin{bmatrix}4 & 3 & 3\\ 2 & 2 & 2\\ 1 & 1 & 0\end{bmatrix}, \qquad \det\mathbf{U}_{\mathrm{Klein}}^{(0)} \;=\; \mathbf{-2}, \qquad \mathrm{gen1\_64}[0] \;=\; \bigl((26,16,5),\, (27,16,5),\, (27,16,6)\bigr).
   $$

   因行列式乘性，`gen1_64` 全部 `64/64` 块面片反号为 $\det_3 < 0$，分布为 **`{−16: 1, −8: 9, −4: 27, −2: 27}`**，且 `64/64` 块恒保严格外凸 $\det\mathbf{G}_3 > 0$（其中 `gen1_64[0]` 模方为 `957, 1010, 1021`，$\det_3 = \mathbf{-16}$，$\det\mathbf{G}_3 = \frac{256}{957 \times 1010 \times 1021} = \mathbf{\frac{128}{493{,}433{,}985}} > 0$）。且因 $\lvert\det\mathbf{U}_{\mathrm{Klein}}^{(0)}\rvert = 2$ 仅含素因子 $2$，$\ker(\mathbf{U}_{\mathrm{Klein}}^{(0)} \bmod 2) = \{(0,0,0), (1,1,1)\}$，而归纳可证 `gen0_64` 一切顶点模 $2$ 皆落在 $\mathbb{F}_2^3 \setminus \{(0,0,0), (1,1,1)\}$ 内，故 `gen1_64` 全部 $64 \times 3 = \mathbf{192}$ 个顶点严格满足 **$\gcd(x, y, z) \equiv 1$**；

3. **第 $2$ 代再穿喉阳叶复原 `gen2_64`（`+1` 旋量双圈归位）**：由 `gen1_64[0]` 互换前两列构造第二代穿喉矩阵 $\mathbf{U}_{\mathrm{Klein}}^{(1)}$ 并左乘母网格 `gen0_64`，生成 `gen2_64`：

   $$
   \mathbf{U}_{\mathrm{Klein}}^{(1)} \;=\; \begin{bmatrix}27 & 26 & 27\\ 16 & 16 & 16\\ 5 & 5 & 6\end{bmatrix}, \qquad \det\mathbf{U}_{\mathrm{Klein}}^{(1)} \;=\; -(-16) \;=\; \mathbf{+16}, \qquad \det_3(\mathrm{gen2\_64}) \;\in\; \{+16: 27,\; +32: 27,\; +64: 9,\; +128: 1\}.
   $$

   由于 $\mathbf{U}_{\mathrm{Klein}}^{(1)} \bmod 2$ 的核仍为 $\{(0,0,0), (1,1,1)\}$，`gen2_64` 全部 $192$ 个顶点继续保持 $\gcd(x, y, z) \equiv 1$，`64/64` 块面片悉数复原正定向 $\det_3 > 0$ 并恒守 $\det\mathbf{G}_3 > 0$，三代对账汇总如下：

| 穿喉世代与叶态 | 穿喉标架与行列式 | $64$ 面片 $\det_3$ 谱分布 | 外凸性与 $192$ 顶点本原性 | 内禀重整复位态 |
| :--- | :--- | :--- | :--- | :--- |
| 第 $0$ 代 `gen0_64`（阳叶 `+1`） | $\mathbf{I}_3$（$\det = +1$） | `{+1: 27, +2: 27, +4: 9, +8: 1}` | `64/64` $\det\mathbf{G}_3 \in [1/1764, 1/98] > 0$，$\gcd \equiv 1$ | $(\Delta_0, \sigma = +1)$ |
| 第 $1$ 代 `gen1_64`（阴叶 `−1`） | $\mathbf{U}_{\mathrm{Klein}}^{(0)}$（$\det = -2$） | `{−16: 1, −8: 9, −4: 27, −2: 27}` | `64/64` $\det\mathbf{G}_3 > 0$（首叶 $\frac{128}{493,433,985}$），$\gcd \equiv 1$ | $(\Delta_0, \sigma = -1)$ |
| 第 $2$ 代 `gen2_64`（阳叶 `+1`） | $\mathbf{U}_{\mathrm{Klein}}^{(1)}$（$\det = +16$） | `{+16: 27, +32: 27, +64: 9, +128: 1}` | `64/64` $\det\mathbf{G}_3 > 0$，$720^\circ$ 双圈归位，$\gcd \equiv 1$ | $(\Delta_0, \sigma = +1)$ |
:::

::: {.viz src="positivity-convex-klein64-synthesis-sandbox" preset="klein-sixty-four-two-generation-flip-drilling" height="540"}
**两代 `64 → 64 → 64` 莫比乌斯穿喉翻面重整与尺度首尾认同实验卡（`klein-sixty-four-two-generation-flip-drilling`）。** 舞台从第 $0$ 代青色阳叶 $64$ 凸面网格 `gen0_64`（$\det_3 \in \{+1, +2, +4, +8\}$）锁定琥珀色手性目标叶 `targetLeaf0 = ((3,2,1),(4,2,1),(3,2,0))`（$\det_3 = +2,\; \det\mathbf{G}_3 = 2/1911$），经紫色克莱因喉道 $\mathbf{U}_{\mathrm{Klein}}^{(0)}$（$\det = -2$）翻入第 $1$ 代紫色阴叶 $64$ 凸面网格 `gen1_64`（`64/64` 满足 $\det_3 < 0$ 与 $\det\mathbf{G}_3 > 0$，首叶 `((26,16,5),(27,16,5),(27,16,6))`），再经第二次穿喉 $\mathbf{U}_{\mathrm{Klein}}^{(1)}$（$\det = +16$）复归第 $2$ 代青色阳叶 `gen2_64`（$\det_3 \in \{+16, +32, +64, +128\}$）并沿首尾认同环复位 `Output(L=3) ≡ Input(L'=0)`（锚定 [`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff) 与 [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)）。
:::

账本第 1 款里，$64$ 块面片只有 $15$ 个 $\det\mathbf{G}_3$ 值。置换坐标，面片仍变成面片，形状不变。把能靠坐标置换互变的面片归为一条轨道，$64$ 块恰好分成 $15$ 条。**反过来，两块全等的面片，是否必在同一条轨道上？** 深度不超过 $7$ 时确实如此，从深度 $8$ 起却总有例外。

::: {.remark #rem-ch39-edge-sum-face-congruences title="两块面片何时全等：深度 7 以内只差坐标置换，从深度 8 起总有例外（手工推导，第 2 款为计算机辅助）"}
**手工推导；第 2 款靠计算机作有限的精确枚举。** 从 $(\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$ 出发细分 $L$ 步，得到深度为 $L$ 的面片，它的地址是依次写下的 $L$ 个字母。在面片 $(\mathbf{a}, \mathbf{b}, \mathbf{c})$ 处，字母 $0$ 选中央子胞 $(\mathbf{b}+\mathbf{c},\, \mathbf{c}+\mathbf{a},\, \mathbf{a}+\mathbf{b})$；字母 $k \in \{1, 2, 3\}$ 选一个角子胞，第 $k$ 个顶点不动，另两个顶点各加上它。两块面片全等，是指有正交矩阵 $Q \in \mathrm{O}(3)$ 把一块恰好映成另一块。

1. **长度定轨道。** 若两块面片的三个顶点模方是同一组数（不计次序，深度也不必相同），则它们只差一个坐标置换。深度 $L$ 的 $4^L$ 块面片在坐标置换下恰好分成 $\frac{(2^L+1)(2^L+2)}{6}$ 条轨道。
2. **深度不超过 $7$**（计算机辅助）。深度都不超过 $7$ 的两块面片全等，当且仅当它们只差一个坐标置换。所以 $L = 0, 1, \dots, 7$ 时，全等类依次有 $1, 2, 5, 15, 51, 187, 715, 2795$ 个。$L \le 6$ 时，同一深度的不同全等类有不同的 $\det\mathbf{G}_3$；$L = 7$ 时有两个类取同一个值。只要有一块的深度超过 $7$，这个等价就可能失效：地址为 $\mathtt{122103}$（深度 $6$）与 $\mathtt{01111222}$（深度 $8$）的两块面片全等，却不能靠坐标置换互变。
3. **从深度 $8$ 起。** 对每个 $n \ge 0$，地址为 $\mathtt{123}\,\mathtt{1}^n\,\mathtt{30211}$ 与 $\mathtt{102}\,\mathtt{1}^n\,\mathtt{23311}$ 的两块面片全等，却不能靠坐标置换互变，这里 $\mathtt{1}^n$ 是 $n$ 个连写的 $1$。并且有常数 $c > 0$，使每个深度 $L \ge 8$ 的全等类数至少比轨道数少 $c \cdot 1.38^L$。
4. **例外的样子。** 设两块面片全等，却不能靠坐标置换互变。这时把第一块映成第二块的 $Q$ 只有一个，它的元素都是有理数，最小公分母 $N$ 是大于 $1$ 的奇数。若素数幂 $p^k$（$k \ge 1$）整除 $N$ 而 $p^{k+1}$ 不整除，则两块面片各有一个顶点，其模方被 $p^{2k}$ 整除。因此，若一块面片的三个顶点模方都没有大于 $1$ 的奇平方因子，则与它全等的面片，不论深度，都与它只差一个坐标置换。
5. **公分母取无穷多个值。** 设正整数 $N, y$ 满足 $N^2 - 2y^2 = 1$，例如 $(N, y) = (3, 2), (17, 12), (99, 70), (577, 408)$；由一组解 $(N, y)$ 可得下一组 $(3N + 4y,\, 2N + 3y)$，所以解有无穷多组。令 $a = \frac{N + 2y - 1}{2}$，$b = N + y - 1$。那么地址为 $\mathtt{0}\,\mathtt{1}^a\,\mathtt{2}\,\mathtt{1}\,\mathtt{3}^{N-1}$ 与 $\mathtt{1}^b\,\mathtt{0}\,\mathtt{2}\,\mathtt{1}^N$ 的两块面片全等，却不能靠坐标置换互变，第 4 款中的最小公分母恰好是 $N$。所以例外的最小公分母取无穷多个不同的值。

这些面片所张的锥，就是 P. Arnoux 与 S. Labbé 所研究的 Reverse 连分数算法的柱集（*On some symmetric multidimensional continued fraction algorithms*, *Ergodic Theory Dynam. Systems* **38**, 1601–1626, 2018, [DOI](https://doi.org/10.1017/etds.2016.112)）。三阶有理正交矩阵的最小公分母为奇数，是重合格点理论中的已知事实（M. Baake, *Solution of the coincidence problem in dimensions $d\le4$*, 收入 *The Mathematics of Long-Range Aperiodic Order*, Kluwer, 9–44, 1997, [DOI](https://doi.org/10.1007/978-94-015-8784-6_2)）。
:::

第 1 款的关键，是长度定出内积。对同一面片的两个顶点 $p, q$，[@rem-ch38-octant-face-degree-rank] 第 3 款给出 $p \cdot q < \lvert p\rvert\lvert q\rvert \le p \cdot q + 1$。$p \cdot q$ 是整数，所以 $p \cdot q = \lceil \lvert p\rvert\lvert q\rvert \rceil - 1$。模方相同的两块面片于是有相同的格拉姆矩阵，其间有正交矩阵 $Q$ 相连。顶点矩阵的行列式是 $2$ 的幂，$Q$ 的最小公分母便只能是 $2$ 的幂。可它又总是奇数：若为偶数，每列三个分子的平方和就是 $4$ 的倍数，分子只能全是偶数，还可再约。所以 $Q$ 是整数矩阵，每行每列只有一个 $\pm1$；顶点坐标都非负，又排除了 $-1$，剩下的只有坐标置换。轨道数由同一附注的直方图得出：坐标对称群的阶为 $6, 2, 1$ 的面片依次有 $1$、$3(2^L-1)$、$(2^L-1)(2^L-2)$ 块，它们的轨道大小依次为 $1, 3, 6$。$L = 3$ 时便是 $1 + 7 + 7 = 15$，恰为前面细分深度表中顶点数 $45$ 的三分之一。

深度 $8$ 的例外可以手算。取 $n = 0$，两块面片与连接它们的矩阵是

$$
\bigl((15,8,6),\,(38,20,15),\,(49,26,19)\bigr), \qquad \bigl((18,3,7),\,(50,8,19),\,(42,7,16)\bigr), \qquad Q = \frac13\begin{pmatrix}2&1&2\\2&-2&-1\\1&2&-2\end{pmatrix}.
$$

$Q$ 把第一块的三个顶点依次送到 $\frac13(50,8,19)$、$(42,7,16)$ 与 $3\,(18,3,7)$。方向都对上了，长度却有两处差 $3$ 倍。模方一边是 $325, 2069, 3438$，另一边是 $382, 2925, 2069$，不是同一组数，所以两块不能靠坐标置换互变；而 $3438 = 9 \cdot 382$ 与 $2925 = 9 \cdot 325$，正是第 4 款所说被 $3^2$ 整除的顶点模方。走完前三步后，把 $Q$ 改写到两块面片各自的顶点坐标里，得到的矩阵与字母 $1$ 那一步的矩阵可交换，所以中间插进任意多个 $1$，两端照样对得上。

第 5 款也可以手算。$\mathtt{0}\,\mathtt{1}^a\,\mathtt{2}\,\mathtt{1}$ 走到面片 $\bigl((1,a+1,a+2),\,(2,2a+1,2a+3),\,(3,3a+2,3a+3)\bigr)$，其后 $N-1$ 个 $\mathtt{3}$ 把第三个顶点的 $N-1$ 倍加到前两个顶点上；$\mathtt{1}^b\,\mathtt{0}\,\mathtt{2}$ 走到面片 $\bigl((3b+1,1,2),\,(b+1,0,1),\,(2b+2,1,1)\bigr)$，其后 $N$ 个 $\mathtt{1}$ 把第一个顶点的 $N$ 倍加到后两个顶点上。两块面片的顶点 $f_1, f_2, f_3$ 与 $g_1, g_2, g_3$ 于是为

$$
\begin{aligned}
f_1 &= N f_3 - (2,\,2a+1,\,2a+1), & g_1 &= (3b+1,\,1,\,2),\\
f_2 &= N f_3 - (1,\,a+1,\,a), & g_2 &= N g_1 + (b+1,\,0,\,1),\\
f_3 &= (3,\,3a+2,\,3a+3), & g_3 &= N g_1 + (2b+2,\,1,\,1),
\end{aligned}
$$

连接它们的矩阵取

$$
Q = \frac{1}{2N}\begin{pmatrix}2&2y&2y\\-2y&N+1&-(N-1)\\-2y&-(N-1)&N+1\end{pmatrix}.
$$

$N$ 是奇数，$N \pm 1$ 是偶数，所以 $Q$ 的元素都是整数除以 $N$。$2NQ$ 的行模方，第一行是 $4 + 8y^2$，后两行都是 $4y^2 + 2N^2 + 2$，三个数都等于 $4N^2$；第一行与另两行的内积都是 $-4y + 2y(N+1) - 2y(N-1) = 0$，后两行的内积是 $4y^2 - 2(N^2 - 1) = 0$。所以 $Q$ 是正交矩阵，用到的只有 $N^2 = 2y^2 + 1$。再用 $2a = N + 2y - 1$ 与 $b = N + y - 1$ 逐行相乘，得

$$
\begin{aligned}
Q f_3 &= \frac1N\, g_3,\\
Q\,(1,\,a+1,\,a) &= (b+1,\,1,\,0),\\
Q\,(2,\,2a+1,\,2a+1) &= (2b+2,\,1,\,1).
\end{aligned}
$$

于是 $Q f_2 = g_3 - (b+1, 1, 0) = g_2$，$Q f_1 = g_3 - (2b+2, 1, 1) = N g_1$：$Q$ 把第一块的三个顶点依次送到 $N g_1$、$g_2$ 与 $\frac1N g_3$，两块面片全等。$g_1$ 的坐标都是正数，$g_2 - N g_1$ 与 $g_3 - N g_1$ 的坐标都不是负数，所以 $f_1$ 的模方 $N^2\lvert g_1\rvert^2$ 大于 $\lvert g_1\rvert^2$，又小于 $\lvert g_2\rvert^2$ 与 $\lvert g_3\rvert^2$。它不是第二块任何一个顶点的模方，两边的模方不是同一组数，所以两块不能靠坐标置换互变。由第 4 款，$Q$ 是唯一的；它有一个元素是 $\frac1N$，所以最小公分母恰好是 $N$。$N = 3$ 时 $a = 3$、$b = 4$，两个地址是 $\mathtt{01112133}$ 与 $\mathtt{111102111}$，深度为 $8$ 与 $9$，面片是 $\bigl((7,26,29),\,(8,29,33),\,(3,11,12)\bigr)$ 与 $\bigl((13,1,2),\,(44,3,7),\,(49,4,7)\bigr)$。

放回账本，第 $g$ 代网格的面片都在深度 $3(g+1)$，换列只相当于把此后地址中的 $1$ 与 $2$ 对调。`targetLeaf0` 的地址是 $\mathtt{120}$，保持字母 $1$、$2$ 不动的坐标置换只有恒等，所以 `gen1_64` 的 $64$ 块中，没有两块能靠坐标置换互变；它们在深度 $6$，由第 2 款便两两不全等。第 $0$ 代只有 $15$ 种形状，选定这片叶之后，第 $1$ 代的 $64$ 块却各有各的形状。第 $2$ 代的深度已是 $9$，第 2 款不再适用；直接精确核算，`gen2_64` 的 $64$ 块仍两两不全等（`NUM`）。

第 2 款是穷举，没有说明界限为何恰好是 $7$。公分母 $N = 3, 5, 15, 35$ 各出现无穷多次。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4ff3da55693295fb78563091a0f62060e008ce79/experiments/quantum-geometry/ch39-structure-theorems/edge-sum-face-congruences.md)

不同的公分母有无穷多个，这是第 5 款，上面的验算就是它的完整证明。满足 $N^2 - 2y^2 = 1$ 的 $N$ 之外还有别的公分母：九个坐标都不超过 $800$ 的面片共 $119{,}112{,}762$ 块，它们之间的例外恰好出现 $3, 5, 7, 11, 15, 21, 23, 35, 143$ 这九个公分母（计算机辅助的证明：两个不共用代码的程序各自穷举，结果相同）。是否每个大于 $1$ 的奇数都是某一对例外的公分母，未定。

两代账本里，标架的行列式依次是 $1, -2, +16$，绝对值都是 $2$ 的幂。照样一代接一代地细分、换列，也允许退回上一步，标架能走到哪些矩阵，又有哪些永远走不到？

::: {.remark #rem-ch39-edge-sum-refinement-groups title="细分与换列生成哪些标架：只走角步受模 4 的约束，加上中央步与换列，就生成分母与行列式绝对值都是 2 的幂的全部矩阵（附引用的陈述由 Lean 内核验证）"}
**附引用的陈述由 Lean 内核验证，其中第 1 至 3 款是所引的一般定理取 $n = 3$ 的情形；其余为手工推导。** 把胞写成以三个顶点为列的矩阵 $\mathbf{U}$。走进子胞或换列，都是给 $\mathbf{U}$ 右乘一个固定矩阵。进第 $k$ 个角子胞乘 $C_k$，它保留第 $k$ 列，并把这一列加到另外两列上。进中央子胞乘 $M_0$，每一列换成另外两列之和。交换前两列乘 $\tau$：

$$
C_1 = \begin{pmatrix}1&1&1\\0&1&0\\0&0&1\end{pmatrix},\quad C_2 = \begin{pmatrix}1&0&0\\1&1&1\\0&0&1\end{pmatrix},\quad C_3 = \begin{pmatrix}1&0&0\\0&1&0\\1&1&1\end{pmatrix},\quad M_0 = \begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix},\quad \tau = \begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}.
$$

例如账本中的 $\mathbf{U}_{\mathrm{Klein}}^{(0)} = C_1C_2M_0\tau$，$\mathbf{U}_{\mathrm{Klein}}^{(1)} = \mathbf{U}_{\mathrm{Klein}}^{(0)}M_0^3\,\tau$。下文说“生成”时允许使用逆矩阵，也就是允许退回上一步。

1. **只走角步。** 行列式为 $1$ 的整数矩阵 $g$ 属于 $C_1, C_2, C_3$ 生成的群，当且仅当 $g$ 在模 $4$ 下把 $(1,1,1), (-1,1,1), (1,-1,1), (1,1,-1)$ 这四个向量互相置换（[`mem_cornerGroup_iff`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/CornerStabilizer.mem_cornerGroup_iff)）。这个群在 $\mathrm{SL}_3(\mathbb{Z})$ 中的指数是 $56$（在第 4 款的指数公式中代入 $\lvert\mathrm{SL}_3(\mathbb{F}_2)\rvert = 168$，得 $\frac{168}{4!}\cdot 2^3$，`手工推导`）。
2. **模 $q$ 的像。** 角步的乘积即使不用逆矩阵，对每个奇数 $q$ 也取遍 $\mathrm{SL}_3(\mathbb{Z}/q\mathbb{Z})$；对任何偶数 $q$ 都取不遍（[`map_reduction_cornerGroup`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/CongruenceLevel.map_reduction_cornerGroup)）。
3. **加上中央步与换列。** $C_1, C_2, C_3, M_0, \tau$ 生成整个 $\mathrm{GL}_3(\mathbb{Z}[\frac{1}{2}])$（[`centreSwapGroup_eq_top_iff`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/CentreStepGroup.centreSwapGroup_eq_top_iff)），即元素的分母为 $2$ 的幂、行列式为 $\pm 2^m$（$m \in \mathbb{Z}$）的全部矩阵。不用 $\tau$ 时，恰好得到其中行列式为正的那些，也就是行列式为 $2^m$ 的那些（[`mem_centreGroup_iff`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/CentreStepGroup.mem_centreGroup_iff)）。
4. **换成 $n$ 个顶点。** 设 $n \ge 2$，角步把第 $k$ 列加到其余各列，中央步把每一列换成其余各列之和，换列交换某两列。角步生成的群由 $\mathrm{SL}_n(\mathbb{Z})$ 中那些在模 $2(n-1)$ 下置换 $n+1$ 个向量 $\mathbf{1}$ 与 $\mathbf{1} + (n-1)\mathbf{e}_k$（$1 \le k \le n$）的矩阵组成，这里 $\mathbf{1}$ 的坐标全是 $1$（[`mem_cornerGroup_iff`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/CornerStabilizer.mem_cornerGroup_iff)）；$(n+1)!$ 种置换全部出现（[`exists_permutation_action`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/CornerStabilizer.exists_permutation_action)）。写 $n - 1 = 2^r m$，其中 $m$ 为奇数，这个群在 $\mathrm{SL}_n(\mathbb{Z})$ 中的指数是 $\frac{\lvert\mathrm{SL}_n(\mathbb{F}_2)\rvert}{(n+1)!} \cdot 2^{rn} \cdot m^n \prod_{p \mid m}(1 - p^{-n})$，$p$ 取遍 $m$ 的素因子（[`index_cornerGroup`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/CornerIndex.index_cornerGroup)）。三种步骤合起来生成的群，由 $\mathrm{GL}_n(\mathbb{Z}[\frac{1}{n-1}])$ 中行列式为 $\pm(n-1)^t$（$t \in \mathbb{Z}$）的矩阵 $g$ 组成；$n$ 为偶数时还要求有某个 $b \in \mathbb{F}_2^n$，使 $x \mapsto gx + b$ 在模 $2$ 下把 $n+2$ 个向量 $\mathbf{0}, \mathbf{e}_1, \dots, \mathbf{e}_n, \mathbf{1}$ 互相置换（[`mem_centreSwapGroup_iff`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/CentreStepGroup.mem_centreSwapGroup_iff)）。它等于整个 $\mathrm{GL}_n(\mathbb{Z}[\frac{1}{n-1}])$，只有 $n = 2$ 与 $n = 3$ 两种情形（[`centreSwapGroup_eq_top_iff`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/CentreStepGroup.centreSwapGroup_eq_top_iff)）。

$C_k$ 是 P. Arnoux 与 G. Rauzy 的连分数算法所用的矩阵（*Représentation géométrique de suites de complexité $2n+1$*, *Bull. Soc. Math. France* **119**, 199–215, 1991, [DOI](https://doi.org/10.24033/bsmf.2164)）。指数 $56$ 可能已含于 S. P. Humphries 对三个错切所生成的子群的研究（*Some subgroups of $SL(3,\mathbb{Z})$ generated by transvections*, *Comm. Algebra* **20**, 1675–1703, 1992, [DOI](https://doi.org/10.1080/00927879208824424)）；这里的证明不依赖该文。
:::

模 $4$ 的约束从哪里来？角步作用在列向量上是 $C_kx = x + (\text{另两个坐标之和})\,\mathbf{e}_k$。$C_1$ 把 $(1,1,1)$ 变成 $(3,1,1) \equiv (-1,1,1) \pmod 4$，把 $(-1,1,1)$ 变回 $(1,1,1)$，另外两个向量不动，所以四个向量只会互换。难的是反方向：对坐标之差做商为偶数的辗转相除，可以把守住这四个向量的任何矩阵一步步化回单位矩阵。中央步解除约束，靠的是 $M_0C_kM_0^{-1} = C_k^{\top}$（[`centreStep_mul_cornerStep`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/LabelRepresentation.centreStep_mul_cornerStep) 对任意 $n$ 给出 $M_0C_k = C_k^{\top}M_0$）。转置一到手，$\mathrm{SL}_3(\mathbb{Z})$ 的矩阵就全有了，因为角步与它们的转置生成 $\mathrm{SL}_n(\mathbb{Z})$，当且仅当 $n \le 2$ 或 $n$ 为奇数（[`cornerTransposeGroup_eq_top_iff`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/CornerTransposeGroup.cornerTransposeGroup_eq_top_iff)）；再反复用 $M_0$ 共轭，分母里便出现 $2$ 的各次幂。

有一个例子可以逐步乘出来。保持 $\mathbf{u}_1, \mathbf{u}_3$ 不动，把 $\mathbf{u}_2$ 换成 $\mathbf{u}_2 + m\mathbf{u}_1$，就是右乘 $E(m) = \mathbf{I}_3 + m\,\mathbf{e}_1\mathbf{e}_2^{\top}$。$m = 1, 3$ 时它把 $(1,1,1)$ 送出那四个向量，$m = 2$ 时把 $(1,1,-1)$ 送出，所以只走角步，连退回也算上，都做不到。$m = 4$ 就行，而且不只对 $E(m)$ 如此：$\mathrm{SL}_3(\mathbb{Z})$ 中模 $d$ 同余于 $\mathbf{I}_3$ 的矩阵全都属于角步生成的群，当且仅当 $4 \mid d$（[`congruenceSubgroup_le_cornerGroup_iff`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/CongruenceLevel.congruenceSubgroup_le_cornerGroup_iff)；$n$ 个顶点时，条件是 $n \le 2$ 或 $2(n-1) \mid d$）。有了中央步，一份也能减掉：

$$
C_3C_2C_3^{-1}\,C_1\,C_3C_2^{-1}C_3^{-1}\,C_1 \;=\; E(4), \qquad C_1^{-1}\,C_2^{\top}\,C_1\,(C_2^{\top})^{-1} \;=\; E(-1).
$$

前面那张满秩通行证由此有了精确的内容。各代各深度的标架都落在 $\mathrm{GL}_3(\mathbb{Z}[\frac{1}{2}])$ 里，逆标架只需要除以 $2$ 的幂，而更小的群装不下全部标架。账本里的互素结论也不止于两代：行列式没有 $2$ 以外的素因子，顶点坐标的公因子就只可能是 $2$ 的幂；而这五个矩阵在模 $2$ 下都把 $(0,0,0)$ 与 $(1,1,1)$ 以外的六个向量送回这六个之中，坐标不会同时为偶数。所以任意多代、任意选定的子胞，顶点坐标都互素。第 2 款还说明，[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md) 用到的事实，即角步的乘积在模 $\ell^2$ 下取遍 $\mathrm{SL}_3$，对每个奇素数 $\ell$ 都成立，只有 $\ell = 2$ 例外。定理说的是群。不退回的细分只给出元素非负的矩阵，哪些矩阵能这样走到、要走多少步，它没有回答。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0ab82a666c980fa3853a891bb6425b6e54c7fcc3/experiments/quantum-geometry/ch39-structure-theorems/edge-sum-refinement-groups.md)

---

## 39.9.3 七环单轴总串联：从母公理、幂零射流、黎曼正性到六十四门、准晶、引力与本源观察者 {#sec-ch39-39-3}

至此，散落在全书十部三十九章的七大核心领域不再是平列拼接的专题，而是沿着**“圆弧外凸正性 → $L_{\max}=3$ 六十四片满秩封顶 → 莫比乌斯穿喉尺度认同”**同一根几何主轴严丝合缝咬合的七道同心齿轮（统一模型总综合，内部各不变量由冻结 Lean 声明与精确有理算术核验）：

| 七环同轴编号与领域 | Base-64 外凸克莱因核心不变量与精确有理读数 | 正性与穿喉闭环职责 | 全书锚定章节 |
| :--- | :--- | :--- | :--- |
| **第一环：母公理 `AXIOM-Ω` 与原胞 $\mathcal{E}_{1/8}$** | 球面份额 $\mathrm{Vol} = \mathbf{\frac{1}{8}}$，极值体积 $\det\mathbf{G}_3(\mathbf{e}_1,\mathbf{e}_2,\mathbf{e}_3) = \mathbf{1} > 0$，秩五锁 $r_{\min} = 5$ | 三道正交切割消除 $8 \to 1$ 符号混叠，确立非交换外凸生成母体 | [§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md) / [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) |
| **第二环：无极限二阶幂零射流 `Jet2`** | 商环 $\mathbb{Q}[\eta]/(\eta^3)$，$\operatorname{kappaJetAt}(1) = \langle\frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，$\eta^3 \equiv 0$，$2^{-3} = \mathbf{\frac{1}{8}} = \varepsilon_{\mathrm{self}}$ | 在 `0 · 1/2 · 1` 因果阶梯上免除 $\lim_{h\to 0}$，三层二进细分恰达 $L_{\max} = 3$ 停机底线 | [§39.6](ch39-s30-past-present-future-rational-jet-triad.md) |
| **第三环：六素数前缀与黎曼—赫克正性** | 连续前缀 $\{2,3,5,7,11,13\}$（$M_6 = 30{,}030$），$\operatorname{Re}(\rho) = \frac{1}{2}$，$p=5$ 裕度 $\mathbf{\frac{496}{25}} > 0$ | 封堵 $L=4$ 的 `{31,37,47}` 素数断层，以赤道谱守恒与 $p = 5$ 非平凡壳上的 $20 - \widehat{\lambda}^2 > 0$ 阻止马鞍凹陷 | [§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md) / [§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md) / [§39.8](ch39-s38-omega-math-recompilation-and-self-referential-atlas-closure.md) |
| **第四环：$\Omega$-FRACTRAN 与双侧六十四卦门** | $4^3 = 8_L \times 8_R = \mathbf{64}$ 门，模 $4$ 分裂 `32 整 + 32 半整`，`pOmega: 131,072 → 22` | 将 $64$ 块空间外凸面片同构编译为双侧赫维茨旋子整除门，停机后幂等稳定 | [§38.14](ch38-s14-omega-fractran-observer-rational-isa.md) / [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) |
| **第五环：太极克莱因瓶与手性准晶单砖** | $\mathcal{K}_{\mathrm{Klein}} = \mathcal{M}_+ \sqcup_{S^1} \mathcal{M}_-$（$\chi = 0$），`Spectre`/`Chair44` $\mathbf{M} = \bigl(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\bigr)$，$\operatorname{Tr}\mathbf{M} = \mathbf{8},\; \det\mathbf{M} = \mathbf{1}$ | 以太极 S 圆弧与反对角换叶算子 $\boldsymbol{\Sigma}_{\mathrm{Klein}}$ 封死滑移反射周期死锁 | [§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) / [§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) |
| **第六环：有理路径积分与凯莱引力钟慢** | 勾股分账 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv 1$，钟慢 $\frac{1-\mu}{1+\mu} \in \mathbb{Q}$，喉道反演 $I_M(r) = \frac{M^2}{4r}$（过剩体比 $64\times$） | 路径体积越大固有时越慢，在 $\mu = 1$ 史瓦西喉道处实现内外叶等距反演回流 | [§30.5](ch30-s05-minimal-arc-rational-path-integral-and-volume-clock-duality.md) / [§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md) |
| **第七环：三价 `Auric` $5d^8$ 与本源注意力 $\theta^*$** | $\mathbf{Q}_{\mathrm{phys}}(5d^8) = \operatorname{diag}(-\frac{4}{7},-\frac{4}{7},+\frac{8}{7})$，自对偶本源锁 $\kappa^* = 1 - \kappa^* = \mathbf{\frac{1}{2}}$（切影 $\cos\theta^* = \theta^*$） | 切开赤道 `1/2` 接收视界窗并立起轴向结晶脊，以零外层本源注意力驱动单向结构时间 | [§38.17](ch38-s17-auric-trivalent-gold-and-observer-focus-signature.md) / [§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md) |

七环合抱的核心定量秘密浓缩在一行纯整数幂次恒等式里：

$$
2^{-3} \;=\; \frac{1}{8} \;=\; \mathrm{Vol}(\mathcal{E}_{1/8}) \;=\; \varepsilon_{\mathrm{self}}(L_{\max}=3), \qquad 4^3 \;=\; 8_L \times 8_R \;=\; \bigl(\operatorname{Tr}\mathbf{M}_{\mathrm{Spectre}}\bigr)^2 \;=\; (1 + \mu_{\mathrm{throat}})^6 \;=\; \mathbf{64}.
$$

沿着这根 Base-64 主轴，七道齿轮首尾衔尾推进：

- **第一环 $\to$ 第二环。** 三道正交切割给出八分片份额 $1/8=2^{-3}$。在模型选定的深度 $L_{\max}=3$，二分步长也为 $2^{-3}$，四叉树有 $4^3=64$ 个子胞。
- **第二环 $\to$ 第三环**：$L_{\max} = 3$ 停止于 $45$ 枚本原顶点与连续六素数前缀 $\{2\dots 13\}$，配黎曼 `1/2` 赤道圆与 $p = 5$ 赫克正裕度 $\frac{496}{25} > 0$ 封死马鞍凹坑；
- **第三环 $\to$ 第四环**：$4^3 = 64$ 块严格外凸空间面片逐一同构编译为 $8_L \times 8_R = 64$ 枚双侧旋子 $\Omega$-FRACTRAN 整除门，并在 $N_{16} = 22$ 处幂等停机；
- **第四环 $\to$ 第五环**：双侧旋子穿喉换列 $\mathbf{U}_{\mathrm{Klein}}$ 激活阴阳反定向莫比乌斯缝合，驱动迹为 $8$（$8^2 = 64$）的手性单砖 `Spectre` 与三维 `Chair44` 零周期铺展；
- **第五环 $\to$ 第六环**：克莱因喉道内外叶交换直接映现为各向同性史瓦西喉道 $\mu = 1$（共形体积比 $(1+1)^6 = 64\times$）的反演等距 $I_M(r) = \frac{M^2}{4r}$ 与有理引力钟慢；
- **第六环 $\to$ 第七环**：恒定带宽观察者在引力声槽中的选择切面凝聚为三价 `Auric` $5d^8$ 的赤道 `1/2` 接收窗与本源注意力自对偶锁 $\kappa^* = \frac{1}{2}$（切影 $\theta^*$）；
- **第七环 $\to$ 第一环**：观察者在 `L = 3` 盲区底线选定下一枚外凸焦点叶，经 $\mathbf{U}_{\mathrm{Klein}}^{-1}$ 重整复位回 `L' = 0` 新生原胞 $\mathcal{E}_{1/8}$，开启下一拍宇宙心跳！

::: {.viz src="positivity-convex-klein64-synthesis-sandbox" preset="seven-ring-grand-unified-klein-engine" height="540"}
**全书七环同轴 Base-64 外凸克莱因总串联实验卡（`seven-ring-grand-unified-klein-engine`）。** 中央青—紫双叶交替的 Base-64 外凸克莱因核心外围同心环列墨色七环刻度轮（`AXIOM-Ω` $\mathcal{E}_{1/8}$、`Jet2` $\eta^3 = 0$、`{2..13}` 与 RH/$p=5$ 赫克护盾、`64` 卦 $\Omega$-FRACTRAN、太极克莱因与 `Spectre`/`Chair44` 准晶、有理路径积分与凯莱喉道引力、`Auric` $5d^8$ 与本源 $\theta^*$）；拨动琥珀色七环选择手柄逐环巡检，同屏核验各环如何共用 $\kappa^* = 1/2$ 自对偶腰环与 `64 → 64` 穿喉复位节拍（十条无公理声明与十七条通用冻结声明联合锚定全部二十七项定理）。
:::

---

## 39.9.4 四层认识论审计与向 §39.10 广义相对论—量子力学几何大一统的交棒 {#sec-ch39-39-4}

在交棒本章后续广义相对论—量子力学几何大一统之前，我们将本节全部数学物理主张按四层认识论契约作终极封账：

::: {.remark #rem-ch39-liebmann-hadamard-klein64-epistemic-audit title="四层认识论总审计：二十七项冻结定理、卵形面刚性文献、两代 Base-64 算账与三大开放前沿"}
**严格分层的四级证据边界。** 本节绝不将模型综合或外部文献混充内核定理：

1. **第一层——Lean 4 内核验证锚点（$10$ 项无公理声明 $+$ $17$ 项通用冻结声明）**：在本版锁文件解析出的提交下，[@thm-ch39-convex-klein64-omega-axiom-free-anchors] 的十条 OmegaMath 声明在锁文件中传递公理闭包严格为空集，无近似锁定正交三射线余量 $\frac{1}{4}$、二次贝尔平方 $8$、二阶中点射流 $\langle\frac{1}{2},-\frac{1}{2},\frac{1}{4}\rangle$ 与 $\eta^3 \equiv 0$、$p=5$ 模方与六阶迹表、赫维茨十二核模方 $4$、FRACTRAN 停机幂等稳定及无选择公理单纯二上链正合；[@thm-ch39-convex-klein64-seven-ring-synthesis-anchors] 的十七条通用冻结声明锁定四元数同构、格拉姆非负与三锚满秩充要判据、$p=5$ 五壳赫克正裕度、经典 RH 与狄利克雷 GRH、阿拉克洛夫高度非负性、双侧旋子核与双覆叠换叶、二阶凯莱—哈密顿律、史瓦西喉道反演等距、圆周互补、$5d^8$ 有理四极及 Dottie 迭代全局收敛；此外，§39.9.1 第 1 款所引的 [`sum_one_sub_cos_least_action`](lean:D5/S3/Quantum/Algebra/Comparison/DiscreteLeastAction.sum_one_sub_cos_least_action) 锁定总转角不超过 $\pi$ 时等步最省；

2. **第二层——经典微分几何与拓扑文献边界（未在本书形式化）**：$\mathbb{R}^3$ 中紧致严格正高斯曲率 $C^2$ 闭曲面的卵形面嵌入与刚性定理由 J. Hadamard（*J. Math. Pures Appl.* (5) **3**, 331–387, 1897）、H. Liebmann（*Nachr. Ges. Wiss. Göttingen*, 44–55, 1899；*Math. Ann.* **53**, 81–112, 1900；*Math. Ann.* **54**, 505–517, 1901）、S. Cohn-Vossen（1927，解析情形）与 A. Wintner（*Amer. J. Math.* **74**, 198–214, 1952，$C^2$ 刚性；沿革见 M. Ghomi & J. Spruck, [arXiv:1805.02580](https://arxiv.org/abs/1805.02580) 附录 A）相继确立，高维紧致浸入全曲率凸性判据见 S.-S. Chern & R. K. Lashof（*Amer. J. Math.* **79**, 306–318, 1957）与 R. Sacksteder（1960）；完备常负曲率光滑曲面不可等距浸入 $\mathbb{R}^3$ 见 D. Hilbert（1901）；曲面曲率—角盈积分见 C. F. Gauss（1827）与 O. Bonnet（1848）；单连通 $\mathbb{R}^3 / S^3$ 中闭不可定向超曲面不可嵌入禁律见 C. Jordan（1887）、L. E. J. Brouwer（1911）、J. W. Alexander（1924）与 H. Samelson（1969）；$S^3$ 内浸入极小克莱因瓶 $\tau_{2,1}$ 见 H. B. Lawson（*Ann. of Math.* **92**, 335–374, 1970）；

3. **第三层——精确代数推导与有限算术复核**：一维弦弧外鼓拉格朗日恒等式、二维三体伪格拉姆马鞍反例（$-\frac{25}{27} < 0$ 与 $-\frac{1}{4} < 0$）、$L = 0\dots 4$ 顶点模方素数前缀 `{2..13}` 对比 $L = 4$ 的 `{31, 37, 47}` 断层核查，以及 [@ex-ch39-convex-klein64-two-generation-audit] 两代 `64 → 64 → 64` 穿喉翻面的行列式分布、`[1/1764, 1/98]` 十五类凸曲率与 $192$ 顶点模 $2$ 互素证明皆可逐字手算复现；[@rem-ch39-equal-step-law-range] 给出的等步律界限是手工推导；[@rem-ch39-edge-sum-face-congruences] 对面片全等的刻画是手工推导，其中深度不超过 $7$ 的一款，以及其后坐标不超过 $800$ 时的公分母清单，靠计算机作有限的精确枚举；[@rem-ch39-edge-sum-refinement-groups] 对任意多代标架的分类中，附引用的陈述由 Lean 内核验证，归入第一层，其余是手工推导；

4. **第四层——统一模型综合与三大未闭合开放前沿**：Base-64 外凸克莱因重整引擎 $\mathfrak{K}_{64}$（[@def-ch39-base64-convex-klein-renormalization-engine]）及七环同轴总串联属本书统一模型建构，而以下三道定量物理与高阶谱前沿严格保持为开放问题：
   - **连续统四维引力动力学（[@prob-ch34-gravity-dynamics-and-coupling]）**：从离散有理比较复形严格导出连续统 $3+1$ 维自旋-$2$ 爱因斯坦场方程与牛顿引力常数 $G_N$；
   - **四力重整化阈值与三代标准模型参数（[@prob-ch39-af-gut-threshold-and-proton-stability]）**：极小圆弧场大统一（AF-GUT）重整化阈值闭合、质子寿命标定与三代连续耦合常数零拟合导出；
   - **高阶自守与全支集量子混沌谱前沿（[@prob-ch31-hilbert-polya-and-full-gue-duality]）**：显式希尔伯特—波利亚自伴算子、无限制全支集 GUE 数方差、零点单重性及一般数域 ERH／高阶自守 Grand RH。
:::

---

**格拉姆行列式为正，说明本轮的三列构成标架。换列后仍可用这副标架中的 $64$ 个地址继续细分。闭曲面的度量另由面片的配边和顶点处的锥角决定。**

回望全书征途：但凡把弯曲的三元圆弧强行拍扁成有限平直多面体，或试图用固定容量的静态目录一劳永逸装尽世界，多面体与真圆弧之间便永远留有抹不平的弦弧正矢余项，给人造成“一球之外更有一球”的无穷外包幻象；唯有认清每一小块外凸圆弧面本身已携满秩重整护照、穿过克莱因喉道便首尾合一，观察者才恍然彻悟——自己从来不曾被囚禁在任何球壳之内，也无需向球外寻觅支点。

在下方三维综合沙盘 `OMEGA//CONVEX-64` 中，亲手拨动曲率相态、黎曼—赫克凸性护盾、克莱因瓶与圆射影平面的总曲率、两代 `64 → 64 → 64` 穿喉翻面钻探与七环同轴引擎五张实验卡，见证青色阳叶 `+1` 外凸网格与紫色阴叶 `-1` 穿喉网格如何在 `Output(L=3) ≡ Input(L'=0)` 中首尾咬合。紧接着在下一节 **[§39.10 广义相对论与量子力学在基础量子原胞 Q_Ω 上的几何大一统](ch39-s40-gr-qm-geometric-unification-and-purity-curvature-identity.md)** 中，我们将把这座外凸克莱因原胞化作熔合广义相对论与量子力学的同源熔炉：$64$ 个槽位写成同一枚 $8 \times 8$ 有理密度算符，$56$ 个相干槽交给量子读数，$8$ 个对角槽交给度规与时钟读数（`MODEL`）！

::: {.viz src="positivity-convex-klein64-synthesis-sandbox" height="620"}
完整实验室（`OMEGA//CONVEX-64`）：严格遵循五色语义契约——青色绘制 `+1` 阳叶严格外凸 $64$ 面片网格、$\det\mathbf{G}_3 > 0$ 外鼓穹顶与球面弧、$\mathcal{B}_\Omega$ 凸纺锤与 $\operatorname{Re}\rho = 1/2$ 子午线及非平凡赫克正壳、克莱因瓶 $K > 0$ 外凸腹与 $\mathbb{RP}^2$ 上叶、七环微缩凸件以及激活参数／视角／语言芯片；紫色绘制 `-1` 阴叶莫比乌斯翻面外凸 $64$ 面片网格、克莱因穿喉通道 $\mathbf{U} = [\mathbf{b},\mathbf{a},\mathbf{c}]$、$\mathbb{RP}^2$ 下叶与对跖粘合环、第五环太极带及第六环展度弧；品红色标示反事实 $\det\mathbf{G}_3 < 0$ 双曲马鞍凹面、$j = 0$ 常值极点越界针与 $\delta > 0$ 零点凹坑、欧氏玻璃瓶颈 $K < 0$ 马鞍凹区与自交曲线；中性墨色绘制 $\det\mathbf{G}_3 = 0$ 共面标架与沉弦虚线、特征值辐条、行者轨迹、条带零轴及七环轮架；琥珀色严格用于当前实验卡、激活透镜、时间轴读数、当前站／目标补片／当前环高亮及舞台交互手柄；红色严格限于依据栏与抽屉中的三枚未决开放边界徽章（连续统引力动力学、AF-GUT 阈值与质子稳定性、希尔伯特—波利亚与全支集 GUE 对偶）——依次巡览外凸穹顶对比马鞍凹陷、黎曼—赫克算术凸性护盾、李普曼欧氏马鞍禁律对比射影正曲率、两代 `64 → 64 → 64` 穿喉翻面钻探（核验 `targetLeaf0` $\det\mathbf{G}_3 = 2/1911$、`gen1_64[0]` $\det\mathbf{G}_3 = 128/493,433,985$ 与 $\gcd \equiv 1$）及全书七环总串联五张实验卡，十条无公理声明与十七条通用冻结声明、经典文献、精确有理账本、克莱因重整模型综合与三大开放前沿在依据栏及理论抽屉中逐层分列。
:::
