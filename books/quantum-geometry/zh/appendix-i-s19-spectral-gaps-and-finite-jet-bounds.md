# I.19 随机匹配谱隙、有限射流可观测量泄漏与 Bogoliubov 块谱界 {#sec-appendix-i-19}

本节汇总三组算子谱不等式与精确代数证书：I.19.1 给出由 Alon–Puder $k$-子集 Loewner 界归纳出的随机匹配平均算子 Loewner 上界，以及次归一占居块截断的迹质量与 Hilbert–Schmidt 界；I.19.2 建立四维可观测量代数反演不对称性的 19 阶有限射流截断定理，并给出一个无嵌套根式的显式 $4 \times 4$ 无迹厄米矩阵见证；I.19.3 给出与 $S^3$ Hopf 孤子稳定性模型对应的显式 $2 \times 2$ 实对称 Bogoliubov 代数块之精确谱、标量能级交叉、临界耦合 $\kappa = 1/2$ 尖锐下界与四次配方法极小值证书。

## I.19.1 随机匹配平均的条件 Loewner 谱界与次归一块截断 {#sec-appendix-i-19-1}

在有限维复矩阵代数中，设 $P_B$ 为由有限子集 $B \subseteq \alpha$ 指标化的正交投影族（$P_B^\dagger = P_B$，$P_B^2 = P_B$），且在不交子集上彼此对易（$A \cap B = \varnothing \Rightarrow P_A P_B = P_B P_A$）。记 $k$-子集均匀投影平均为 $\operatorname{subsetAvg}(P, k, S)$（当 $k > |S|$ 时取 $0$），记 Alon–Puder 有理谱隙函数为

$$
g_k(n) = \frac{(n + 1)\,k(k - 1)}{(k + 1)\,n(n - 1)}
$$

（按实数除零约定在 $n \in \{0, 1\}$ 处取 $0$），并递归定义随机匹配平均算子：$|S| < 2$ 时 $N_S = I$；$|S| \ge 2$ 时

$$
N_S = \frac{1}{\binom{|S|}{2}} \sum_{e \subseteq S,\; |e| = 2} P_e N_{S \setminus e}.
$$

::: {.theorem #thm-appi-19-kac-matching-loewner lean="D5/S3/Quantum/RandomCircuits/KacRandomMatchingGap.random_matching_uniform_spectral_gap" title="随机匹配平均算子的条件 Loewner 序谱界"}
若正交投影族 $P_B$ 在不交子集上对易，且对任意满足 $|T| \ge 4$ 的有限偶数集 $T$ 与 $k \in \{2, |T| - 2\}$ 满足 Alon–Puder Loewner 界

$$
\operatorname{subsetAvg}(P, k, T) \preceq \bigl(1 - g_k(|T|)\bigr)(I - P_T) + P_T,
$$

则对任意有限偶数集 $S$（令 $d = |S| \ge 2$），均有

$$
N_S \preceq \left(\frac{3}{4} - \frac{1}{d(d - 1)^2}\right)(I - P_S) + P_S.
$$
:::

::: proof
对偶数规模 $d = |S|$ 施行强归纳。对任意 $2$-子集 $e \subseteq S$，由 $P_e$ 与 $N_{S \setminus e}$ 对易及归纳假设 $N_{S \setminus e} \preceq \frac{3}{4}(I - P_{S \setminus e}) + P_{S \setminus e}$，将 $P_e N_{S \setminus e}$ 在 Loewner 序下上界控制为 $\frac{3}{4} P_e + \frac{1}{4} P_e P_{S \setminus e}$ 并在所有二元子集上求平均，再套用 $k = 2$ 与 $k = d - 2$ 处的条件 Alon–Puder 界以及精确有理恒等式 $\frac{3}{4} g_2(d) + \frac{1}{4} g_{d-2}(d) = \frac{1}{4} + \frac{1}{d(d - 1)^2}$（见 [`alonPuder_matching_gap_identity`](lean:D5/S3/Quantum/RandomCircuits/KacRandomMatchingGap.alonPuder_matching_gap_identity)）即得 Loewner 序结论。完整证明由 Lean 内核检查。
:::

对有限指标集 $\Gamma$ 上的半正定复矩阵块族 $\sigma_a$ 与阈值 $\mathrm{cap} \ge 0$，定义截断权重 $\theta(p, \mathrm{cap}) = 1$（$p \le 0$）与 $\theta(p, \mathrm{cap}) = \min(1, \mathrm{cap}/p)$（$p > 0$），并令截断块 $\tau_a = \theta(\operatorname{Re}\operatorname{Tr}\sigma_a, \mathrm{cap})\,\sigma_a$。

::: {.theorem #thm-appi-19-subnormalized-block-clipping lean="D5/S3/Quantum/RandomCircuits/KacRandomMatchingGap.subnormalized_block_clipping" title="次归一占居块截断与 Hilbert–Schmidt 上界"}
设 $(\sigma_a)_{a \in \Gamma}$ 为有限个半正定复方阵，满足总迹归一 $\sum_{a \in \Gamma} \operatorname{Re}\operatorname{Tr}(\sigma_a) = 1$，且 $\mathrm{cap} \ge 0$。则截断块族 $(\tau_a)_{a \in \Gamma}$ 满足：

1. 对每个 $a \in \Gamma$，有 $0 \preceq \tau_a \preceq \sigma_a$；
2. 截去的总迹质量精确等于 $\sum_{a \in \Gamma} \operatorname{Re}\operatorname{Tr}(\sigma_a - \tau_a) = \sum_{a \in \Gamma} \max\bigl(\operatorname{Re}\operatorname{Tr}(\sigma_a) - \mathrm{cap},\, 0\bigr)$；
3. Hilbert–Schmidt 平方和满足 $\sum_{a \in \Gamma} \operatorname{Re}\operatorname{Tr}(\tau_a^2) \le \mathrm{cap}$。
:::

::: proof
逐块放缩因子落在 $[0, 1]$ 内直接给出 $0 \preceq \tau_a \preceq \sigma_a$ 与截去迹质量公式；由半正定矩阵特征值非负得 $\operatorname{Re}\operatorname{Tr}(\tau_a^2) \le (\operatorname{Re}\operatorname{Tr}\tau_a)^2 \le \mathrm{cap}\cdot \operatorname{Re}\operatorname{Tr}\tau_a$，再对 $a \in \Gamma$ 求和并利用总迹 $\le 1$ 即得 $\mathrm{cap}$ 上界（配合纤维超额转移引理 [`fiber_excess_le_marginal_excess`](lean:D5/S3/Quantum/RandomCircuits/KacRandomMatchingGap.fiber_excess_le_marginal_excess) 可将块超额回溯至边际分布）。完整证明由 Lean 内核检查。
:::

## I.19.2 四维可观测量代数泄漏的 19 阶有限射流截断与显式 4×4 厄米见证 {#sec-appendix-i-19-2}

考察分解后的四维可观测量反演不对称性乘积 $4\Delta(t) = \zeta(t)\,D(t)$。设复矩序列 $(a_n)_{n \in \mathbb{N}}$ 满足实无迹四次 Cayley–Hamilton 递推 `SatisfiesCH4`：

$$
a_0 = 0, \qquad a_n = -e_2 a_{n-2} + e_3 a_{n-3} - e_4 a_{n-4} \qquad (n \ge 4,\; e_2, e_3, e_4 \in \mathbb{R}),
$$

记其奇数阶非对角不对称系数为 $\zeta_m = \operatorname{zetaCoeff}(a, m)$（对应 $t^{2m+1}$ 项）。对四个实特征值 $\lambda \in \mathbb{R}^4$ 与权重 $p, q \in \mathbb{R}^4$，记偶阶 Bohr 隙对角失衡矩为

$$
D_k(\lambda, p, q) = 2 \sum_{0 \le i < j \le 3} (p_i p_j - q_i q_j)(\lambda_i - \lambda_j)^{2k},
$$

并记组合后的 $(2N+1)$ 阶奇数 Cauchy 乘积系数为

$$
\Delta_N^{\mathrm{odd}} = \frac{1}{4}\sum_{m=1}^{N-1} \zeta_m \cdot \frac{(-1)^{N - m - 1}}{(2(N - m))!}\,D_{N - m}(\lambda, p, q).
$$

::: {.theorem #thm-appi-19-order19-cutoff lean="D5/S3/Quantum/Thermal/ObservableLeakageOrder19Cutoff.order19_finite_jet_cutoff" title="四维可观测量反演不对称性的 19 阶有限射流截断"}
若复矩序列 $(a_n)$ 满足实无迹四次 Cayley–Hamilton 递推 `SatisfiesCH4` $(e_2, e_3, e_4)$，且对任意 $1 \le N \le 9$（奇数阶 $3$ 至 $19$）均有 $\Delta_N^{\mathrm{odd}} = 0$，则对一切自然数 $N \in \mathbb{N}$ 恒有 $\Delta_N^{\mathrm{odd}} = 0$。
:::

::: proof
非对角侧的 7 阶截断 [`zetaCoeff_all_zero_of_three_five_seven`](lean:D5/S3/Quantum/Thermal/ObservableLeakageOrder19Cutoff.zetaCoeff_all_zero_of_three_five_seven) 证明 $\zeta_1 = \zeta_2 = \zeta_3 = 0 \Rightarrow \forall m,\,\zeta_m = 0$；对角侧由六条平方 Bohr 隙的六阶零化多项式推出 12 阶截断 [`diagGapMoment_all_zero_of_first_six`](lean:D5/S3/Quantum/Thermal/ObservableLeakageOrder19Cutoff.diagGapMoment_all_zero_of_first_six)，即 $D_1 = \cdots = D_6 = 0 \Rightarrow \forall k \ge 1,\,D_k = 0$。若两侧皆非恒零，取最小非零指标 $m_0 \in \{1, 2, 3\}$ 与 $k_0 \in \{1, \dots, 6\}$，则首个非零 Cauchy 乘积项必出现在 $N_0 = m_0 + k_0 \le 9$（至多 19 阶），与前九项全零矛盾。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appi-19-order19-witness lean="D5/S3/Quantum/Thermal/ObservableLeakageOrder19Witness.ord19_witness_certificate" title="显式无嵌套根式 4×4 厄米矩阵 H_ord19 的精确 19 阶证书"}
存在仅含无嵌套有理数平方根项的显式 $4 \times 4$ 复矩阵 $H_{\mathrm{ord19}}$（见 [`H_ord19`](lean:D5/S3/Quantum/Thermal/ObservableLeakageOrder19Witness.H_ord19)）满足：

1. $H_{\mathrm{ord19}}^\dagger = H_{\mathrm{ord19}}$，$\operatorname{Tr}(H_{\mathrm{ord19}}) = 0$，且特征零化式为 $H_{\mathrm{ord19}}^4 - 4400 H_{\mathrm{ord19}}^2 - 5280 H_{\mathrm{ord19}} + 1522224 I_4 = 0$；
2. 非对角矩序列 $a_n = (H_{\mathrm{ord19}}^n)_{01}$ 满足 `SatisfiesCH4` $(-4400, 5280, 1522224)$，其奇数不对称系数在 $m \in \{0, 1, 2\}$ 处全为零，且在 $m = 3$（7 阶）精确等于 $-\frac{2560}{3}\sqrt{7341026}$；
3. 对角矩阵幂实部 $\operatorname{Re}(H_{\mathrm{ord19}}^n)_{11}$ 与 $\operatorname{Re}(H_{\mathrm{ord19}}^n)_{00}$ 严格服从整数四阶递推 $x_{n+4} = 4400 x_{n+2} + 5280 x_{n+1} - 1522224 x_n$（初值分别为 $(1, 11, 396, 4516)$ 与 $(1, -13, 444, -7772)$），对应的对角失衡 Taylor 系数在 $k = 1, \dots, 5$ 全为零并在 $k = 6$（12 阶）精确等于 $-\frac{12419686400}{7}$；
4. 由此构成的矩阵奇数 Cauchy 乘积系数在 $1 \le N \le 8$（3 至 17 阶）全为零，且在 $N = 9$（19 阶）精确等于 $\frac{7948599296000}{21}\sqrt{7341026}$。
:::

::: proof
逐行计算 $H_{\mathrm{ord19}}$ 的平方、立方与四次幂直接验证厄米性、无迹性与整数四次零化多项式，由此导出全部矩阵元序列的四阶线性递推；再对有限阶 Taylor 与 Cauchy 乘积作精确有理与根式展开即得各阶零化值与 19 阶非零系数（同时立即证得非对角 7 阶截断不可收紧至 5 阶，见 [`exists_order7_ch4_sharpness`](lean:D5/S3/Quantum/Thermal/ObservableLeakageOrder19Witness.exists_order7_ch4_sharpness)）。完整证明由 Lean 内核检查。
:::

## I.19.3 2×2 Bogoliubov 块精确谱、标量能级交叉与四次配方法证书 {#sec-appendix-i-19-3}

以下结果针对受 $S^3 \to S^2$ Hopf 孤子稳定性问题启发的显式代数模型定义给出精确证明（此处将矩阵块、标量分支与四次能量泛函直接作为代数定义处理，不声称在 Lean 中推导连续统 PDE Hessian 或 $S^3$ 上的 Peter–Weyl 谐波分解）。记加倍自旋指标 $n = 2j \in \mathbb{N}$、加倍磁指标 $\ell = 2(m - 1) = 2k \in \mathbb{N}$ 与实耦合 $\kappa \in \mathbb{R}$，定义二次 Casimir $J = \frac{n}{2}\left(\frac{n}{2} + 1\right)$、半迹 $T = (1 + \kappa)J - 2 + \kappa k^2$、判别式被开方数 $R = \kappa^2(J - k^2)^2 + 4(1 - \kappa)k^2$、归一化 $2 \times 2$ 实对称块

$$
\widetilde{M}(n, \ell; \kappa) = \begin{pmatrix} T + (\kappa - 2)k & -\kappa\sqrt{(J - k^2)^2 - k^2} \\ -\kappa\sqrt{(J - k^2)^2 - k^2} & T - (\kappa - 2)k \end{pmatrix},
$$

以及缩放谱分支 $\lambda_\mp(n, \ell; \kappa) = 8(T \mp \sqrt{R})$、整数指标 $j \in \mathbb{N}$ 上的自配对标量分支 $E_{\mathrm{sd}}(j) = 8(j(j + 1) - 2)$、共形标量分支 $E_{\mathrm{conf}}(\kappa) = 4\kappa - 2$ 与临界四次能量泛函

$$
C_4(\alpha, \beta, q_\perp) = \frac{7}{12} - \frac{1}{3}\alpha - \frac{1}{8}\beta + \frac{1}{16}\alpha^2 + \frac{1}{24}\beta^2 + q_\perp.
$$

::: {.theorem #thm-appi-19-bogoliubov-trace-det lean="D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.bogoliubovMatrix_trace_det" title="精确实数域上 2×2 Bogoliubov 块的对称性、迹、行列式与缩放 Vieta 恒等式"}
对任意满足精确实数条件 $\ell \neq n + 1$ 的自然数 $n, \ell$ 以及任意实数 $\kappa \in \mathbb{R}$，矩阵 $\widetilde{M}(n, \ell; \kappa)$ 实对称，且满足

$$
\begin{aligned}
\operatorname{Tr}\widetilde{M}(n, \ell; \kappa) &= 2T, & \det\widetilde{M}(n, \ell; \kappa) &= T^2 - R, \\
\lambda_-(n, \ell; \kappa) + \lambda_+(n, \ell; \kappa) &= 8\operatorname{Tr}\widetilde{M}(n, \ell; \kappa), & \lambda_-(n, \ell; \kappa)\,\lambda_+(n, \ell; \kappa) &= 64\det\widetilde{M}(n, \ell; \kappa).
\end{aligned}
$$
:::

::: proof
非对角被开方数精确因式分解为 $(J - k^2)^2 - k^2 = \frac{1}{16}(n - \ell)(n + 2 - \ell)(n + \ell)(n + \ell + 2)$，当且仅当 $\ell \neq n + 1$ 时非负，从而同时推出判别式 $R \ge 0$ 与平方根消去恒等式（行列式关于 $\kappa$ 的精确二次分解见 [`bogoliubovDet_eq_quadratic`](lean:D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.bogoliubovDet_eq_quadratic)）。完整证明由 Lean 内核检查。
:::

在加倍编码下，物理 $SU(2)$ Peter–Weyl 模满足最高权界 $\ell + 2 \le n$（即 $m \le j$）与宇称条件 $n \equiv \ell \pmod 2$；以下两条定理在放宽宇称条件后的最高权代数超集上成立。

::: {.theorem #thm-appi-19-bogoliubov-lower-pos lean="D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.bogoliubovLower_pos" title="最高权域上 Bogoliubov 下支严格正性与二次型正定性"}
对任意满足 $n \ge 3$、$\ell + 2 \le n$ 的自然数以及任意 $\kappa \ge 0$，恒有 $\lambda_-(n, \ell; \kappa) > 0$，且对一切非零向量 $v \in \mathbb{R}^2$ 均有 $v^\top \bigl(8\widetilde{M}(n, \ell; \kappa)\bigr) v > 0$。
:::

::: proof
在 $n \ge 3$、$\ell + 2 \le n$ 上有 $J \ge 15/4$ 与 $J - 2 - 2k \ge 3/4 > 0$，故对一切 $\kappa \ge 0$ 有 $T > 0$、行列式二次分解的各项系数非负且常数项严格为正，从而 $\det\widetilde{M} > 0$ 且 $\lambda_- > 0$；结合首主元 $\widetilde{M}_{00} > 0$ 做 Sylvester 配方法即得二次型严格正定。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appi-19-bogoliubov-paired-gap lean="D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.paired_mode_gt_spectral_gap" title="配对下支对共形标量分支的全局严格超越"}
对任意满足 $\ell \ge 1$、$\ell + 2 \le n$ 的自然数以及任意 $\kappa \ge 0$，恒有

$$
E_{\mathrm{conf}}(\kappa) = 4\kappa - 2 < \lambda_-(n, \ell; \kappa).
$$
:::

::: proof
按 $\kappa \ge 1$ 与 $0 \le \kappa \le 1$ 分为两段：在 $\kappa \ge 1$ 上直接以 $\sqrt{R} \le \kappa(J - k^2)$ 上界之；在 $0 \le \kappa \le 1$ 上以 $\sqrt{R} \le \kappa(J - k^2) + 2k$ 上界之。两段分别结合 $J \ge 15/4$、$k \ge 1/2$ 与 $J - 2 - 2k \ge 3/4$ 均直接给出 $8(T - \sqrt{R}) > 4\kappa - 2$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appi-19-scalar-crossing lean="D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.nine_fold_level_crossing" title="标量分支在 κ = 17/2 处的精确能级交叉"}
对任意 $\kappa \in \mathbb{R}$，有 $E_{\mathrm{sd}}(2) = 32$，对一切自然数 $j \in \mathbb{N}$ 且 $j \ge 2$ 均有 $E_{\mathrm{sd}}(j) \ge 32$，且

$$
E_{\mathrm{conf}}(\kappa) = E_{\mathrm{sd}}(2) \iff \kappa = \frac{17}{2}.
$$
:::

::: proof
直接代入 $E_{\mathrm{sd}}(j) = 8(j(j+1) - 2)$ 与 $E_{\mathrm{conf}}(\kappa) = 4\kappa - 2$ 核验单调下界与线性方程唯一解即可。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appi-19-threshold-first-positive lean="D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.threshold_first_positive_eigenvalue" title="临界耦合 κ = 1/2 处首个配对正特征值与 n ≥ 4 尖锐一致下界"}
在 $\kappa = 1/2$ 处：

1. $\lambda_-(3, 1; 1/2) = 30 - 2\sqrt{57} > 0$；
2. $\lambda_-(4, 0; 1/2) = 32$，且对一切满足 $n \ge 4$ 的自然数 $n$ 与任意自然数 $\ell \in \mathbb{N}$，恒有尖锐下界 $\lambda_-(n, \ell; 1/2) \ge 32$（特别地 $30 - 2\sqrt{57} < 32 \le \lambda_-(n, \ell; 1/2)$）。
:::

::: proof
直接计算 $(3, 1)$ 与 $(4, 0)$ 的精确根式值，并用恒等式 $(T - 4)^2 - R = 2(J - 6)(J - 3) + 2(J - 4)k^2$ 立即验证对所有 $n \ge 4$（$J \ge 6$）与任意 $\ell \in \mathbb{N}$ 均有 $\sqrt{R} \le T - 4$，即 $\lambda_- \ge 32$，且在 $(4, 0)$ 处精确取等。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appi-19-quartic-certificate lean="D5/S3/Quantum/Gauge/FaddeevSkyrmeHopfSpectralGap.hopf_quartic_completing_square_certificate" title="临界四次能量泛函的精确配方法极小值与基准比值"}
对任意实数 $\alpha, \beta, q_\perp \in \mathbb{R}$，恒有配方法恒等式

$$
C_4(\alpha, \beta, q_\perp) = \frac{13}{288} + \frac{1}{16}\left(\alpha - \frac{8}{3}\right)^2 + \frac{1}{24}\left(\beta - \frac{3}{2}\right)^2 + q_\perp.
$$

当 $q_\perp \ge 0$ 时，$C_4(\alpha, \beta, q_\perp) \ge 13/288$，且取等当且仅当 $(\alpha, \beta, q_\perp) = (8/3, 3/2, 0)$；此外基准比值精确满足

$$
\frac{C_4(3, 1, 0)}{C_4(8/3, 3/2, 0)} = \frac{18}{13}, \qquad \frac{C_4(3, 3/2, 0)}{C_4(8/3, 3/2, 0)} = \frac{15}{13}.
$$
:::

::: proof
将二次项配成完全平方即得非负分解、可达到的极小值 $13/288$ 及唯一极小点条件，代入有理点 $(3, 1, 0)$、$(3, 3/2, 0)$ 与 $(8/3, 3/2, 0)$ 即得精确比值 $18/13$ 与 $15/13$。完整证明由 Lean 内核检查。
:::
