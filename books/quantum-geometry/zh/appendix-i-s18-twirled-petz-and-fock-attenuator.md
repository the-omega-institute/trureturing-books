# I.18 旋转 Petz 恢复阈值与平衡 Fock 衰减器优势化障碍 {#sec-appendix-i-18}

本节收录两组围绕量子信道近似恢复与非高斯玻色信道输出谱序的精确形式化结果：I.18.1 在有限维矩阵代数上证明典范旋转 Petz（twirled-Petz）恢复信道的存在性、与普通 Petz 恢复之间的双侧 $4/3$ 不保真度界，以及两者在任意实参数编码与噪声族上具有完全相同的可恢复区与阈值；I.18.2 在完备 Fock 空间中针对 Van Herstraeten、Guha 与 Cerf（2024）所研究的平衡 Fock 衰减器（透射率 $\eta = 1/2$），给出一个固定双光子叠加输入，在一切正偶数环境占居数 $2k \ge 2$ 上严格击破真空输出的 Ky Fan 2-范数上界，从而对所有正偶数占居建立普适真空优势化障碍。

## I.18.1 典范旋转 Petz 恢复信道与阈值等价性 {#sec-appendix-i-18-1}

设 $d, n, s$ 为有限指标集，$\sigma$ 为 $d$ 维密度态，$K : s \to \mathbb{C}^{n \times d}$ 为满足保迹条件 $\sum_{a \in s} K_a^\dagger K_a = I_d$ 的 Kraus 算子族，对应噪声信道 $\mathcal{N}(X) = \sum_{a \in s} K_a X K_a^\dagger$，输出参考态记为 $\tau = \mathcal{N}(\sigma)$，其谱支撑投影记为 $P_\tau$。对任意旋转参数 $t \in \mathbb{R}$，支撑补全的旋转 Petz 映射在 $P_\tau$ 上采用旋转 Petz Kraus 算子，并在输出核 $I_n - P_\tau$ 上以 $\operatorname{Tr}((I_n - P_\tau) Y)\,\sigma$ 重置至参考态；记其相对于 $\sigma$ 与 $\mathcal{N}$ 的典范平方纠缠保真度为 $f_t = \mathrm{rotatedFidelity}(K, \sigma, t)$（其中 $t = 0$ 对应支撑补全的普通 Petz 恢复信道，由 [`ordinaryPetz_fidelity_eq_rotatedFidelity_zero`](lean:D5/S3/Quantum/Recovery/TwirledThreshold/CanonicalTwirledPetzThreshold.ordinaryPetz_fidelity_eq_rotatedFidelity_zero) 确认）。取典范权重密度

$$
\beta_0(t) = \frac{\pi}{2(\cosh(\pi t) + 1)}, \qquad \int_{\mathbb{R}} \beta_0(t)\,dt = 1, \qquad \int_{\mathbb{R}} t^2 \beta_0(t)\,dt = \frac{1}{3},
$$

定义典范旋转 Petz 平方纠缠保真度 $f_{\mathrm{tw}} = \int_{\mathbb{R}} \beta_0(t) f_t\,dt$。

::: {.theorem #thm-appi-18-twirled-petz-channel lean="D5/S3/Quantum/Recovery/TwirledThreshold/CanonicalTwirledPetzThreshold.exists_canonicalTwirledPetzChannel" title="典范旋转 Petz 量子信道的存在性与 4/3 不保真度比较"}
对任意有限维密度态 $\sigma$ 与保迹 Kraus 族 $K$ 所给出的噪声信道 $\mathcal{N}$，将支撑补全的旋转 Petz 映射关于权重 $\beta_0(t)$ 逐元 Bochner 积分，存在一个有限维完全正保迹（CPTP）量子信道 $\mathcal{R}_{\mathrm{tw}}$ 满足：

1. 对任意 $X \in \mathbb{C}^{n \times n}$ 与指标 $i, j \in d$，$\mathcal{R}_{\mathrm{tw}}(X)_{ij} = \int_{\mathbb{R}} \beta_0(t)\,\mathrm{rotatedPetzAction}(K, \sigma, t, X)_{ij}\,dt$；
2. 典范纠缠保真度精确满足 $F(\sigma, \mathcal{R}_{\mathrm{tw}} \circ \mathcal{N}) = f_{\mathrm{tw}}$；
3. 对任意支撑补全的普通 Petz 恢复信道 $\mathcal{R}_{\mathrm{Petz}}$，不保真度满足与维数无关的双侧界

$$
1 - F(\sigma, \mathcal{R}_{\mathrm{Petz}} \circ \mathcal{N}) \le 1 - F(\sigma, \mathcal{R}_{\mathrm{tw}} \circ \mathcal{N}) \le \frac{4}{3}\bigl(1 - F(\sigma, \mathcal{R}_{\mathrm{Petz}} \circ \mathcal{N})\bigr).
$$
:::

::: proof
对每个固定 $t \in \mathbb{R}$，支撑补全的旋转 Petz 映射均为完全正保迹映射；利用复幂算子矩阵元素的连续性与一致有界性，对放大二次型逐点积分即得完全正性，结合 $\int_{\mathbb{R}} \beta_0(t)\,dt = 1$ 得到保迹性。典范纠缠保真度的线性性将复合信道保真度直接化为 $f_{\mathrm{tw}}$，再与下述双侧不保真度界及普通 Petz 保真度恒等式拼合即得结论。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appi-18-twirled-petz-bounds lean="D5/S3/Quantum/Recovery/TwirledThreshold/CanonicalTwirledPetzThreshold.canonical_twirledPetz_infidelity_bounds" title="典范旋转 Petz 不保真度的维数无关双侧界"}
对任意有限维密度态 $\sigma$ 与保迹 Kraus 族 $K$（$\sum_{a \in s} K_a^\dagger K_a = I_d$），均有

$$
1 - f_0 \le 1 - f_{\mathrm{tw}} \le \frac{4}{3}(1 - f_0).
$$
:::

::: proof
将旋转保真度写为余弦加权和可得逐点上界 $f_t \le f_0$；另一方面，利用复幂差值估计与 Gram 算子输运可证逐点不保真度界 $1 - f_t \le (1 + t^2)(1 - f_0)$。对两条不等式关于 $\beta_0(t)\,dt$ 积分并代入前两阶矩 $\int_{\mathbb{R}} \beta_0(t)\,dt = 1$ 与 $\int_{\mathbb{R}} t^2 \beta_0(t)\,dt = 1/3$，即得系数 $1$ 与 $1 + 1/3 = 4/3$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appi-18-twirled-petz-threshold lean="D5/S3/Quantum/Recovery/TwirledThreshold/CanonicalTwirledPetzThreshold.kim_recoverable_region_and_threshold_eq" title="典范旋转 Petz、固定旋转 Petz 与普通 Petz 的可恢复区及阈值严格相等"}
设 $(d(p, k), n(p, k), s(p, k))$ 为由实参数 $p \in \mathbb{R}$ 与序号 $k \in \mathbb{N}$ 指标化的有限维状态与保迹 Kraus 噪声族，则当 $k \to \infty$ 时，使纠缠保真度趋于 $1$ 的参数集合完全重合：

$$
\begin{aligned}
\bigl\{p \in \mathbb{R} : f_{\mathrm{tw}}(p, k) \to 1\bigr\} &= \bigl\{p \in \mathbb{R} : f_0(p, k) \to 1\bigr\}, \\
\sup\bigl\{p \in \mathbb{R} : f_{\mathrm{tw}}(p, k) \to 1\bigr\} &= \sup\bigl\{p \in \mathbb{R} : f_0(p, k) \to 1\bigr\}.
\end{aligned}
$$

且对任意固定旋转参数 $t \in \mathbb{R}$，集合 $\{p \in \mathbb{R} : f_t(p, k) \to 1\}$ 亦与 $\{p \in \mathbb{R} : f_0(p, k) \to 1\}$ 及其上确界完全相同。此处 $\sup$ 取 Lean 实数全函数上确界 `sSup`（空集或无上界集约定取 $0$，定理不对可恢复集的有界性或非空性作额外假设）。
:::

::: proof
在任意滤子上，由 [@thm-appi-18-twirled-petz-bounds] 与逐点界 $1 - f_t \le (1 + t^2)(1 - f_0)$ 及 $f_t \le f_0 \le 1$ 夹逼可得更一般的滤子收敛等价性 [`kim_twirled_petz_threshold_equivalence`](lean:D5/S3/Quantum/Recovery/TwirledThreshold/CanonicalTwirledPetzThreshold.kim_twirled_petz_threshold_equivalence)；特化至自然数趋于无穷的滤子即令所有可恢复参数集逐点相等，从而其上确界必然相同。完整证明由 Lean 内核检查。
:::

## I.18.2 正偶占居平衡 Fock 衰减器的普适真空优势化障碍 {#sec-appendix-i-18-2}

考虑无穷维完备 Bargmann–Fock 空间上的平衡（透射率 $\eta = 1/2$）非高斯 Fock 衰减器信道 $\mathcal{A}_{1/2, |2k\rangle\langle 2k|}$（Van Herstraeten, Guha, and Cerf, 2024, *Int. J. Quantum Inf.*, DOI `10.1142/S0219749924400033`），其环境处于正偶数光子 Fock 态 $|2k\rangle$（$k \ge 1$）。记真空输入 $|0\rangle\langle 0|$ 的输出算子为 $A_{\mathrm{vac}}$，其对角谱服从二项分布，中心权重与邻项比分别为

$$
b_k = \frac{\binom{2k}{k}}{2^{2k}}, \qquad r_k = \frac{k}{k + 1}.
$$

固定与 $k$ 无关的单位纯态输入

$$
|\psi_*\rangle = \frac{3|0\rangle + |2\rangle}{\sqrt{10}},
$$

记其对应输出算子为 $A_{\mathrm{out}}$，并在完备 Fock 空间中取 $k$-依赖的标准正交探针对

$$
|e_1^{(k)}\rangle = |k\rangle, \qquad |e_2^{(k)}\rangle = \frac{|k - 1\rangle - |k + 1\rangle}{\sqrt{2}}.
$$

单位范数与正交性分别由 [`obstructionInput_norm`](lean:D5/S3/Quantum/QuantumChannels/FockAttenuator/BalancedEvenMajorizationObstruction.obstructionInput_norm) 与 [`probe_orthonormal`](lean:D5/S3/Quantum/QuantumChannels/FockAttenuator/BalancedEvenMajorizationObstruction.probe_orthonormal) 确立。

::: {.theorem #thm-appi-18-fock-vacuum-kyfan2 lean="D5/S3/Quantum/QuantumChannels/FockAttenuator/BalancedEvenMajorizationObstruction.balanced_even_vacuum_kyfan2_le" title="正偶平衡 Fock 衰减器真空输出的 Ky Fan 2-和精确上界"}
对任意正整数 $k \ge 1$ 以及完备 Fock 空间中任意标准正交向量对 $(u_1, u_2)$（$\|u_1\| = \|u_2\| = 1$，$\langle u_1, u_2\rangle = 0$），真空输出 $A_{\mathrm{vac}}$ 的二维期望和满足

$$
\operatorname{Re}\langle u_1, A_{\mathrm{vac}} u_1\rangle + \operatorname{Re}\langle u_2, A_{\mathrm{vac}} u_2\rangle \le b_k(1 + r_k).
$$
:::

::: proof
在 Fock 基底下，$A_{\mathrm{vac}}$ 对角化为二项权重 $p_a = \binom{2k}{a}/2^{2k}$，其最大与次大特征值恰为 $p_k = b_k$ 与 $p_{k-1} = p_{k+1} = b_k r_k$。对标准正交对 $(u_1, u_2)$，Parseval 不等式保证每个基矢上的总权重不超过 $1$ 且全空间总权重为 $2$，从而二维子空间迹受最大两项之和 $b_k + b_k r_k = b_k(1 + r_k)$ 控制。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appi-18-fock-obstruction-separation lean="D5/S3/Quantum/QuantumChannels/FockAttenuator/BalancedEvenMajorizationObstruction.balanced_even_strict_kyfan2_separation" title="固定双光子叠加态对所有正偶占居的普适严格 Ky Fan 2-和分离"}
对任意正整数 $k \ge 1$ 以及完备 Fock 空间中任意标准正交向量对 $(u_1, u_2)$，恒有严格分离

$$
\operatorname{Re}\langle u_1, A_{\mathrm{vac}} u_1\rangle + \operatorname{Re}\langle u_2, A_{\mathrm{vac}} u_2\rangle < \operatorname{Re}\langle e_1^{(k)}, A_{\mathrm{out}} e_1^{(k)}\rangle + \operatorname{Re}\langle e_2^{(k)}, A_{\mathrm{out}} e_2^{(k)}\rangle.
$$
:::

::: proof
直接计算无穷维衰减器算子在固定输入 $|\psi_*\rangle = (3|0\rangle + |2\rangle)/\sqrt{10}$ 上的作用，并向正交对 $(|e_1^{(k)}\rangle, |e_2^{(k)}\rangle)$ 投影，可得定量超额下界 $\operatorname{Re}\langle e_1^{(k)}, A_{\mathrm{out}} e_1^{(k)}\rangle + \operatorname{Re}\langle e_2^{(k)}, A_{\mathrm{out}} e_2^{(k)}\rangle \ge b_k(1 + r_k) + b_k / 40$（见 [`balanced_even_obstruction_kyfan2_gt`](lean:D5/S3/Quantum/QuantumChannels/FockAttenuator/BalancedEvenMajorizationObstruction.balanced_even_obstruction_kyfan2_gt)）。结合 [@thm-appi-18-fock-vacuum-kyfan2] 与 $b_k > 0$ 即得对全部 $k \ge 1$ 成立的严格分离，说明真空输出在一切正偶占居数 $2k \ge 2$ 上都不能优势化 $|\psi_*\rangle$ 的输出。完整证明由 Lean 内核检查。
:::
