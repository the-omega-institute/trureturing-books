# 4.2.1 相位阻尼、重复记录与保留环境 {#sec-ch04-s02-s01-phase-and-environment}

::: {.theorem #thm-pinching-pythagorean title="单比特捏合投影的希尔伯特—施密特勾股分解与丢弃相干质量" lean="D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass"}
设 $\rho \in M_2(\mathbb{C})$ 为任意单比特复矩阵，记标准基捏合算子为 $\mathcal{P}(\rho)_{ij} = \delta_{ij}\rho_{ij}$，希尔伯特—施密特内积为 $\langle A, B\rangle_{\mathrm{HS}} = \Tr(A^* B)$。则同时成立：

1. **正交勾股分解**：

   $$
   \langle \rho, \rho\rangle_{\mathrm{HS}} = \langle \mathcal{P}(\rho), \mathcal{P}(\rho)\rangle_{\mathrm{HS}} + \langle \rho - \mathcal{P}(\rho),\, \rho - \mathcal{P}(\rho)\rangle_{\mathrm{HS}};
   $$

2. **丢弃相干质量显式公式**：

   $$
   \langle \rho - \mathcal{P}(\rho),\, \rho - \mathcal{P}(\rho)\rangle_{\mathrm{HS}} = |\rho_{01}|^2 + |\rho_{10}|^2.
   $$

:::

::: proof
将 $\rho$ 拆为对角部分 $\mathcal{P}(\rho)$ 与纯副对角残差 $D = \rho - \mathcal{P}(\rho)$。因 $\mathcal{P}$ 在希尔伯特—施密特内积下自伴且 $\mathcal{P}(D) = 0$，交叉内积为零，展开 $\langle \mathcal{P}(\rho) + D,\, \mathcal{P}(\rho) + D\rangle_{\mathrm{HS}}$ 即得正交勾股等式；直接计算 $\Tr(D^* D)$ 即得 $|\rho_{01}|^2 + |\rho_{10}|^2$。完整证明由 Lean 内核检查。
:::

在实际物理时间里，环境很少一步到位地把球压成一根细棍，而是通过一次次微弱碰撞，在严格含噪区间内每次把赤道半径乘上一个保留系数 $c \in [0, 1)$（$c = 1$ 则对应无噪恒等端点）。这就是超导与核磁共振实验里天天测量的**相位阻尼信道**（phase damping，对应横向弛豫时间 $T_2$）：当 $c \in [0, 1)$ 时，每走一步，布洛赫球的南北高度 $r_z$ 纹丝不动，水平腰围 $(r_x, r_y)$ 则按等比数列 $c^N$ 一圈圈往里严格收腰，从圆球瘦身成橄榄形的雪茄椭球，最终在 $N \to \infty$ 时收敛到南北主轴！

::: {.viz src="bloch-noise" preset="dephase" height="500"}
**只收腰，不掉高。** 每一步横向乘 $c = 0.7$，高度不动：青色的球收成竖直的雪茄，再细向紫色的竖轴；$\rho$ 与 $\sigma$ 沿水平方向走向轴线。下方时间轴数的是步数 $N$（[@prop-phase-damping-decay]）。
:::

::: {.proposition #prop-phase-damping-decay title="迭代相位阻尼的矩阵元演化与等权叠加态的相干指数衰减" lean="D5/S3/Quantum/QubitWitnesses.phaseDampingIterate_apply D5/S3/Quantum/Decoherence/CoherenceDecay.equal_superposition_coherence_tendsto_zero"}
设相干保留系数 $c \in [0, 1]$，单步实相位阻尼映射保持对角元不变并将副对角元乘以 $c$，记其 $N$ 次迭代为 $\mathcal{D}_c^{(N)}$（$N \in \mathbb{N}$）。则：

1. 对任意单比特矩阵 $\rho \in M_2(\mathbb{C})$ 及下标 $i, j \in \{0, 1\}$，

   $$
   \bigl(\mathcal{D}_c^{(N)}(\rho)\bigr)_{i, j} = \begin{cases} \rho_{i, j}, & i = j, \\ c^N \rho_{i, j}, & i \neq j; \end{cases}
   $$

2. 若严格阻尼条件 $c < 1$ 成立，记赤道等权叠加态密度矩阵为 $\rho_+ = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$，则当迭代步数 $N \to \infty$ 时，其副对角相干元收敛于零：

   $$
   \lim_{N \to \infty} \bigl(\mathcal{D}_c^{(N)}(\rho_+)\bigr)_{0, 1} = 0.
   $$

:::

::: proof
对步数 $N$ 归纳立得结论 1；代入 $\rho_+$ 得 $(0, 1)$ 元为 $\frac{1}{2}c^N$，因 $0 \le c < 1$ 而趋于 $0$（结论 2）。完整证明由 Lean 内核检查。
:::

在 [@prop-phase-damping-decay] 中，南北极计算基之所以是指针基，是因为相位阻尼直接保留计算基对角元。若改在阿达马（傅里叶）坐标下作用，不动点脊梁便旋转至赤道轴。记自逆的阿达马坐标映射为

$$
\mathcal{H}(\rho) := \begin{pmatrix} \dfrac{\rho_{00} + \rho_{01} + \rho_{10} + \rho_{11}}{2} & \dfrac{\rho_{00} - \rho_{01} + \rho_{10} - \rho_{11}}{2} \\[6pt] \dfrac{\rho_{00} + \rho_{01} - \rho_{10} - \rho_{11}}{2} & \dfrac{\rho_{00} - \rho_{01} - \rho_{10} + \rho_{11}}{2} \end{pmatrix},
$$

并定义傅里叶相位阻尼 $\mathcal{F}_c(\rho) := \mathcal{H}^{-1}\bigl(\mathcal{D}_c(\mathcal{H}(\rho))\bigr)$。在完全退相位端点 $c = 0$ 处手算两枚基准态：赤道态 $\rho_+ = \lvert +\rangle\langle +\rvert$ 经 $\mathcal{H}$ 映为对角阵 $\lvert 0\rangle\langle 0\rvert$，故保持不变；北极态 $\rho_0 = \lvert 0\rangle\langle 0\rvert$ 经 $\mathcal{H}$ 映为 $\rho_+$，被抹去副对角元后退回球心 $\frac{1}{2}I_2$。下面的定理将这一判据推广到一切严格含噪系数 $c \neq 1$。

::: {.theorem #thm-fourier-pointer-fixed title="傅里叶指针基的相位阻尼不动点" lean="D5/S3/Quantum/PointerBasis.fourier_phase_damping_fixed_iff"}
设阻尼系数 $c \in [0, 1]$ 满足 $c \neq 1$，且 $\rho \in M_2(\mathbb{C})$。则 $\rho$ 为傅里叶相位阻尼的不动点，当且仅当其阿达马坐标矩阵的副对角元全为零：

$$
\mathcal{F}_c(\rho) = \rho \iff \forall i, j \in \{0, 1\},\; i \neq j \implies \mathcal{H}(\rho)_{i,j} = 0.
$$
:::

::: proof
利用双射 $\mathcal{H}$ 将不动点等式化为 $\mathcal{D}_c(\mathcal{H}(\rho)) = \mathcal{H}(\rho)$；对角元恒相等，副对角元满足 $(c - 1)\mathcal{H}(\rho)_{i,j} = 0$，由 $c \neq 1$ 即等价于 $\mathcal{H}(\rho)_{i,j} = 0$。完整证明由 Lean 内核检查。
:::

注意两条边界：其一，无噪端点 $c = 1$ 时 $\mathcal{F}_1$ 为恒等映射，故条件 $c \neq 1$ 不可省略；其二，尽管 $\mathcal{H}(\rho)$ 在 $2\times 2$ 矩阵上恰好等于阿达马幺正共轭 $H\rho H$，该定理刻画的是特定傅里叶阻尼模型的不动点，并不声称 $\{\lvert +\rangle, \lvert -\rangle\}$ 是任意环境噪声的普适指针基。

上述单比特公式把环境作用压缩为一个实数 $c$。如果系统有许多分支、环境记录之间还带有复相位，完全正交是否仍是必要的起点？先把每个系统地址 $i$ 配上一个单位环境向量 $E_i$。受控记录映射 $V\lvert i\rangle=\lvert i\rangle\otimes\lvert E_i\rangle$ 对环境求偏迹后，第 $(i,j)$ 个矩阵元恰好乘以 $G_{ij}=\sum_a E_i(a)\overline{E_j(a)}$，即 [`environment_marginal_channel`](lean:D5/S3/Quantum/Decoherence/EnvironmentMarginalChannel.environment_marginal_channel) 的矩阵元公式。于是，“环境记录完全正交”可以放宽为一个带数值误差的充分条件。

::: {.theorem #thm-repeated-record-decay title="重复有限记录对记录类捏合的指数误差界" lean="D5/S3/Quantum/Decoherence/RepeatedRecordExponentialDecay.repeated_record_exponential_decay"}
设 $d,e\in\mathbb{N}$，$E:\mathrm{Fin}\,d\to\mathrm{Fin}\,e\to\mathbb{C}$，且对每个系统地址 $i$ 有 $\sum_a |E_i(a)|^2=1$。定义

$$
G_{ij}=\sum_a E_i(a)\overline{E_j(a)},\qquad
\Phi_E(\rho)_{ij}=G_{ij}\rho_{ij}.
$$

给定 $q\in[0,1)$，假设 $E_i\ne E_j$ 时均有 $|G_{ij}|\le q$。对每个 $v\in\operatorname{range} E$ 定义对角投影

$$
\begin{aligned}
(P_v)_{ij}&=\begin{cases}1,&i=j\text{ 且 }E_i=v,\\0,&\text{其他情形},\end{cases}\\
\Pi_E(\rho)&=\sum_{v\in\operatorname{range}E}P_v\rho P_v.
\end{aligned}
$$

则对任意 $N\in\mathbb{N}$、$\rho\in M_d(\mathbb{C})$ 及 $i,j\in\mathrm{Fin}\,d$，同时成立

$$
\begin{aligned}
\bigl(\Phi_E^N(\rho)\bigr)_{ij}&=G_{ij}^N\rho_{ij},\\
\Pi_E(\rho)_{ij}&=\begin{cases}\rho_{ij},&E_i=E_j,\\0,&E_i\ne E_j,\end{cases}\\
\|\Phi_E^N(\rho)-\Pi_E(\rho)\|_{\mathrm F}
&\le q^N\|\rho-\Pi_E(\rho)\|_{\mathrm F},
\end{aligned}
$$

其中 $\|A\|_{\mathrm F}=(\sum_{i,j}|A_{ij}|^2)^{1/2}$ 为 Frobenius 范数，亦即希尔伯特—施密特范数；$\Phi_E^0$ 为恒等映射。
:::

::: proof
每次作用只将第 $(i,j)$ 元再乘以 $G_{ij}$，归纳得到第一式。对角投影 $P_v$ 的左右乘法只保留同属记录 $v$ 的行列，求和得到第二式。同类记录因归一化而满足 $G_{ij}=1$，故误差在那里为零；不同类的误差则为 $G_{ij}^N\rho_{ij}$，其模不超过 $q^N|\rho_{ij}|$。逐项平方、求和再开方即得第三式。完整证明由 Lean 内核检查。
:::

::: {.example #ex-nonorthogonal-record-decay title="每次只分开一点，十次后的误差有多大？"}
取两条非正交单位记录 $E_0=(1,0)$、$E_1=(1/2,\sqrt{3}/2)$，则 $G_{01}=G_{10}=1/2$，可取 $q=1/2$。两条记录互不相同，记录类都是单点，因而 $\Pi_E$ 就是计算基捏合。对赤道初态 $\rho_+=\frac12\bigl(\begin{smallmatrix}1&1\\1&1\end{smallmatrix}\bigr)$，直接代入上式可得

$$
\Phi_E^N(\rho_+)=\frac12\begin{pmatrix}1&2^{-N}\\2^{-N}&1\end{pmatrix},\qquad
\|\Phi_E^N(\rho_+)-\Pi_E(\rho_+)\|_{\mathrm F}=\frac{2^{-N}}{\sqrt2}.
$$

十次后，相对于初始副对角残差的误差比为 $1/1024$。有限步没有被说成“精确归零”；这里计算的是指定模型下的相干残差。
:::

这里的“类”按**记录向量完全相等**划分，同类内部的相干保留；只有类全是单点时，极限才是逐个基地址的完全去相干。若 $E_1=-E_0$，两向量虽然不相等，却有 $|G_{01}|=1$，不满足严格重叠界：作用只改变相位，不使这项相干的模衰减。向量不同，不能自动当作环境获得了可区分的记录。

::: {.remark #rem-ray-record-orbit title="射线轨道归约、保留环境缺陷界与输出环境纯度约束"}
以下结论描述有限维重复记录模型。第 3 项的迹距离可达区间来自 [@thm-near-pure-environment-region]。其余估计使用 [@thm-repeated-record-decay]、偏迹收缩性和下列逐项公式。

1. **按单位射线分组与旋转相干块轨道**：若定义射线等价 $i \sim j \iff \exists u \in \mathbb{C}\,(|u|=1,\; E_i = u E_j)$，为每条射线选定单位代表 $R_i$ 使 $E_i = u_i R_i$ 并令 $U = \operatorname{diag}(u_i)$，则有限个跨射线对的重叠模长由 Cauchy–Schwarz 严格小于 $1$，从而自动存在一致界 $q \in [0, 1)$。记仅保留同射线矩阵元的捏合为 $P_{\mathrm{ray}}$，由 $\Phi_E^N(\rho) = U^N \Phi_R^N(\rho)(U^N)^*$ 与 [@thm-repeated-record-decay] 立即得出对一切 $N \in \mathbb{N}$ 与 $\rho \in M_d(\mathbb{C})$：
   $$
   \bigl\|\Phi_E^N(\rho) - U^N P_{\mathrm{ray}}(\rho)(U^N)^*\bigr\|_{\mathrm F} \le q^N \bigl\|\rho - P_{\mathrm{ray}}(\rho)\bigr\|_{\mathrm F}.
   $$
   同射线内的相干模长保持不变而条件相位持续旋转（一般量子信道渐近旋转点的文献背景见 V. V. Albert, *Quantum* **3**, 151 (2019), DOI [10.22331/q-2019-06-06-151](https://doi.org/10.22331/q-2019-06-06-151), §2）。
2. **保留环境下的累积因子化缺陷界**：若环境不每步更换而是沿固定联合幺正演化 $\tau_{k+1} = U\tau_k U^*$ 保留，记真实系统边缘态 $\rho_k = \Tr_{\mathrm E}(\tau_k)$、单步重置信道 $R(\rho) = \Tr_{\mathrm E}\bigl(U(\rho \otimes \eta)U^*\bigr)$，以及半迹距离缺陷 $\delta_k = D(\tau_k,\, \rho_k \otimes \eta)$（迹距离 $D = \frac{1}{2}\|\cdot\|_1$ 见 [§4.2.2](ch04-s02-s03-amplitude-and-distance.md) [@def-trace-distance]）。由偏迹与重置信道 $R$ 对迹距离的收缩性及三角不等式，累加 $0 \le k < N$ 得 $D\bigl(\rho_N, R^N(\rho_0)\bigr) \le \sum_{k=0}^{N-1} \delta_k$。当参考态取纯基态 $\eta = \lvert a\rangle\langle a\rvert$ 且 $U$ 的相应列实现受控记录 $U_{(i,b),(j,a)} = [j=i]\,E_i(b)$（列幺正性自动推出 $\sum_b |E_j(b)|^2 = 1$ 且 $R = \Phi_E$）时，结合 $\|M\|_{\mathrm F} \le \|M\|_1 = 2D$ 可得
   $$
   \bigl\|\rho_N - \Pi_E(\rho_0)\bigr\|_{\mathrm F} \le 2\sum_{k=0}^{N-1} \delta_k + q^N \bigl\|\rho_0 - \Pi_E(\rho_0)\bigr\|_{\mathrm F}
   $$
   （射线表述下将 $\Pi_E(\rho_0)$ 换为旋转目标 $U_{\mathrm{ray}}^N P_{\mathrm{ray}}(\rho_0)(U_{\mathrm{ray}}^N)^*$）。
3. **精确与近纯环境边缘态的因子化界及布居支集限制**：以 $p=\lvert a\rangle\langle a\rvert$ 为参考环境纯态。环境在参考射线外的布居漏出是 $\varepsilon=1-\Tr((I\otimes p)X)$。[@thm-near-pure-environment-region] 给出单步因子化缺陷的完整可达区间。$\varepsilon=0$ 时，联合态精确因子化为 $X=\Tr_{\mathrm E}(X)\otimes p$。 若在各输入步 $0 \le k < N$ 上均有 $\Tr_{\mathrm S}(\tau_k) = p$，则 $\rho_N = R_p^N(\rho_0)$。但若进一步要求受控记录跃迁在**输入与输出两端同时保持同一个纯态 $p$**，则布居支集 $S = \{i : \rho_{ii} > 0\}$ 上必有 $E_i = u_i\lvert a\rangle$（$|u_i| = 1$），从而所有矩阵元模长精确守恒 $|R_p(\rho)_{ij}| = |\rho_{ij}|$（且对固定 $U$，该支集子空间不变、后续步自动保纯）。
4. **真实输出环境纯度控制单步系统相干损失**：不预选参考射线时，对受控记录联合态 $X = W\rho W^*$ 及其两真实边缘态 $\sigma_{\mathrm E} = \Tr_{\mathrm S}(X)$、$\rho' = \Tr_{\mathrm E}(X)$，记 $p_i = \rho_{ii}$、输出环境纯度 $q = \Tr(\sigma_{\mathrm E}^2) = \sum_{i,j} p_i p_j |G_{ij}|^2$。由 $|\rho_{ij}|^2 \le p_i p_j$ 逐项比较即得系统纯度（亦即副对角模平方和）损失 $L_2 = \Tr(\rho^2) - \Tr(\rho'^2) = \sum_{i,j} |\rho_{ij}|^2(1 - |G_{ij}|^2)$ 满足
   $$
   0 \le L_2 \le 1 - q = \Delta,
   $$
   纯系统初态取等号。需严格区分：输出环境达到单位纯度 $q = 1$ 只迫使受占记录落在某条公共射线 $E_i = u_i v$ 上——它既不阻止系统被相位翻转（如 $E_0 = v, E_1 = -v$ 将 $\lvert +\rangle$ 翻为 $\lvert -\rangle$，$L_2 = \Delta = 0$ 而 $D(\rho, \rho') = 1$），也不保证公共射线 $v \neq \lvert a\rangle$ 在固定 $U$ 的下一步继续保纯。
:::

**给定布居漏出，因子化缺陷能有多大？** 固定环境单位向量 $a$，令 $p=\lvert a\rangle\langle a\rvert$，$P=I\otimes p$。对联合密度态 $X$，记 $\varepsilon=1-\Tr(PX)$、$\delta=D(X,\sigma\otimes p)$，其中 $\sigma=\Tr_{\mathrm E}X$ 是该 $X$ 的实际系统边缘态。

::: {.theorem #thm-near-pure-environment-region title="布居漏出与因子化缺陷的可达域" lean="D5/S3/Quantum/Decoherence/FixedMarginalTraceDistance.singleton_environment_region D5/S3/Quantum/Decoherence/FixedMarginalTraceDistanceRegion.scalar_system_region D5/S3/Quantum/Decoherence/FixedMarginalTraceDistanceRegion.nontrivial_system_region"}
设系统和环境的维数 $m,n$ 均为正。令 $X$ 取遍联合密度态。若 $n=1$，唯一可达的 $(\varepsilon,\delta)$ 为 $(0,0)$。若 $n\ge2$，可达的点恰好满足

$$
0\le\varepsilon\le1,\qquad
\varepsilon\le\delta\le
\begin{cases}
\sqrt{\varepsilon},&m=1,\\
\dfrac{\varepsilon+\sqrt{4\varepsilon-3\varepsilon^2}}{2},&m\ge2.
\end{cases}
$$
:::

::: proof
对满足 $0<\varepsilon<1$ 的纯联合态，向量在 $P$ 与 $I-P$ 的像中都有非零分量。若 $\varepsilon=0$，联合态等于参考乘积态。若 $\varepsilon=1$，两个态的环境支撑正交，故 $\delta=1$。在中间情形，以两个归一化分量为基。在两个分量张成的空间中，$X-PXP$ 的对角元为 $0,\varepsilon$，副对角元的模为 $\sqrt{\varepsilon(1-\varepsilon)}$，故迹范数为 $\sqrt{4\varepsilon-3\varepsilon^2}$。减去半正定修正项 $(\sigma-\Tr_{\mathrm E}(PXP))\otimes p$ 至多再添它的迹 $\varepsilon$。若系统只有一维，直接比较纯态与参考态，差的对角元为 $-\varepsilon,\varepsilon$，迹范数为 $2\sqrt{\varepsilon}$。利用凹性和纯态分解，两种界都延伸到混态。

构造可达点时，若两个维数均至少为二，取正交归一的系统向量 $s_0,s_1$ 和环境单位向量 $b\perp a$。令 $X$ 在 $s_0\otimes a,s_1\otimes b$ 上的对角元为 $1-\varepsilon,\varepsilon$，交叉项为实数 $0\le c\le\sqrt{\varepsilon(1-\varepsilon)}$。这个族的实际系统边缘态恒定。差算子在 $s_1\otimes a$ 上还有一个对角元 $-\varepsilon$，故 $\delta=(\varepsilon+\sqrt{\varepsilon^2+4c^2})/2$。系统只有一维时，构造中只用一个系统向量，得到 $\delta=\sqrt{\varepsilon^2+c^2}$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-near-pure-environment-lower-equality title="最小缺陷的等号条件" lean="D5/S3/Quantum/Decoherence/FixedMarginalTraceDistance.lower_endpoint"}
每个联合密度态都满足 $\delta\ge\varepsilon$。等号成立当且仅当 $PX(I-P)=0$，即参考环境射线与其正交补之间的相干块为零。
:::

::: proof
测量环境是否离开参考射线给出 $\delta\ge\varepsilon$。若该测量达到迹距离，差算子的正部和负部分别支撑在 $I-P$ 和 $P$ 上。若交叉块为零，正、负两块的迹的绝对值均为 $\varepsilon$。完整证明由 Lean 内核检查。
:::

一般情形的上界也可由 Regula、Lami 和 Datta 的投影估计导出。若测得各输入步的漏出布居 $\varepsilon_k$，可将上端点代入第 2 项，作为各 $\delta_k$ 的上界。[^near-pure-gentle-projection]

[^near-pure-gentle-projection]: Bartosz Regula、Ludovico Lami 与 Nilanjana Datta，*Tight relations and equivalences between smooth relative entropies*，IEEE Trans. Inf. Theory 72(5)（2026），3051–3073，引理 6，式（56）。[期刊](https://doi.org/10.1109/TIT.2026.3661711) · [全文](https://arxiv.org/html/2501.12447v5#S6.E56)

::: {.example #ex-ray-record-rotation title="三条记录的手算：同射线相干旋转与跨射线指数收缩"}
取 $d=3,e=2$ 与单位记录 $E_0=(1,0)$、$E_1=(i,0)$、$E_2=(\frac{3}{5},\frac{4}{5})$，射线类为 $\{0,1\}$ 与 $\{2\}$，相位 $u=(1,i,1)$，跨射线界 $q = \frac{3}{5}$。对全元为 $\frac{1}{3}$ 的等权纯叠加态 $\rho$ 作用 $N$ 步后：同射线元 $(\Phi_E^N(\rho))_{01} = \frac{(-i)^N}{3}$ 模长恒为 $\frac{1}{3}$ 仅作相位旋转；四个跨射线元按 $(\frac{3}{5})^N$ 收缩，到旋转块 $U^N P_{\mathrm{ray}}(\rho)(U^N)^*$ 的 Frobenius 误差为 $\frac{2}{3}(\frac{3}{5})^N$（$N=0,1,10$ 时依次为 $2/3$、$2/5$、$0.0040310784$）。
:::

::: {.example #ex-retained-environment-cnot title="双比特受控翻转：定常混合环境不能保证重置近似"}
考虑双比特受控 $X$ 门 $U = \lvert 0\rangle\langle 0\rvert \otimes I + \lvert 1\rangle\langle 1\rvert \otimes X$、系统初态 $\rho_0 = \lvert +\rangle\langle +\rvert$ 与参考环境态 $\eta_r = \frac{1}{2}(I + rX)$（$0 \le r \le 1$），从乘积态 $\tau_0 = \rho_0 \otimes \eta_r$ 演化。因 $X\eta_r X = \eta_r$，真实环境边缘态步步定常为 $\eta_r$；但真实演化周期为 $2$（偶数步 $\rho_{2m} = \rho_0$），而单步重置信道将横向相干逐次乘以 $r$，故偶数步迹距离偏离为

$$
D\bigl(\rho_{2m},\, R^{2m}(\rho_0)\bigr) = \frac{1 - r^{2m}}{2}, \qquad D\bigl(\eta_r,\, \lvert +\rangle\langle +\rvert\bigr) = \frac{1 - r}{2}.
$$

例如 $r = 0.99$ 时环境距纯态仅 $0.005$，到第 $N = 100$ 步偏离已达 $\frac{1 - 0.99^{100}}{2} \approx 0.31698383$。这清楚区分了两类命题：对固定 $N = 2m$，当 $r \to 1$ 时偏离趋于 $0$（$r = 1$ 时恒为 $0$）；但对任意固定 $r \in [0, 1)$，时间上确界恒为 $\frac{1}{2}$，单纯的环境定常或近纯不能推出对时间一致的重置近似界。
:::

**衰减到零，还算可逆吗？** [@prop-phase-damping-decay] 里的相干元每一步乘以 $c$，$N$ 步后只剩 $c^N\rho_{01}$，最终归零。4.1 节说过，单步退相干可以看成一次可逆耦合之后丢掉环境（[@thm-stinespring-dilation]、[@thm-reduced-access-defect]）。可“每一步都能这样看”与“所有步数合起来仍是同一个可逆演化的影子”是两回事：前者允许每一步各换一个扩张，后者要求一个酉算子 $U$ 一次管住全部的 $T^n$。下面的定理说，后者对任何压缩算子都成立。

::: {.theorem #thm-unitary-power-dilation title="Sz.-Nagy 酉幂扩张：压缩算子的每一次幂都是同一个酉算子的影子" lean="D5/S3/HilbertOperators/UnitaryPowerDilation.exists_unitary_power_dilation"}
设 $E$ 为复希尔伯特空间（完备的复内积空间），$T : E \to E$ 为有界线性算子，且 $\lVert T\rVert \le 1$。则存在复希尔伯特空间 $H$、有界线性算子 $V : E \to H$ 与 $H$ 上的酉算子 $U$，使得：

1. $V$ 保内积：对一切 $x, y \in E$，$\langle Vx, Vy\rangle = \langle x, y\rangle$；
2. 对一切 $n \in \mathbb{N}$ 与 $x \in E$，$V^{\dagger}\,U^n\,V x = T^n x$。
:::

::: proof
Lean 的证明分两步，第二步正是“碰撞模型”。

（1）一步：Halmos 扩张。在 $E \oplus E$ 上取自伴分块算子 $a = \begin{pmatrix} 0 & T \\ T^{\dagger} & 0 \end{pmatrix}$，其范数不超过 $\lVert T\rVert \le 1$；用连续函数演算构造 $\sqrt{I - a^2}$，则 $a + i\sqrt{I - a^2}$ 是酉算子，再乘以交换两个分量的置换，得到酉算子 $J$。由于 $a^2$ 是分块对角的，$\sqrt{I - a^2}$ 也是分块对角的，所以从 $(x, 0)$ 出发，$J$ 输出的第一分量恰是 $Tx$。

（2）全部步数：碰撞模型。取 $H = \ell^2(\mathbb{Z};\, E \oplus E)$，每个整数格点上有一份系统、一份环境。$U$ 先在每个格点上同时做一次 $J$，再让所有环境分量向右移一格；两个酉算子之积仍是酉算子。$V$ 把 $x$ 放进第 0 格的系统分量，$V^{\dagger}$ 读回第 0 格的系统分量。对 $n$ 归纳：$n$ 步之后，第 0 格的系统分量是 $T^n x$，第 0 格的环境分量为零，负号格点全为零。原因是第 0 格的系统每一步都迎来从左边移来的空白环境，用过的环境向右离开，再也不回来。完整证明由 Lean 内核检查。
:::

**为什么总扩张空间 $H$ 必须无穷维。** 当存在非零衰减向量 $x \neq 0$（$\lVert T^n x\rVert \to 0$）且 $(U, V)$ 对一切 $n \in \mathbb{N}$ 满足 $V^{\dagger} U^n V x = T^n x$ 时，总扩张空间 $H$ 不可能有限维（手工应用推导，未在本书形式化）：若 $H$ 有限维，其酉群紧致，故存在严格递增子列 $m_k \to \infty$ 使 $U^{m_k} \to I$，从而

$$
\lVert T^{m_k} x\rVert = \lVert V^{\dagger} U^{m_k} V x\rVert \;\longrightarrow\; \lVert V^{\dagger} I V x\rVert = \lVert x\rVert > 0,
$$

与 $\lVert T^n x\rVert \to 0$ 矛盾！注意紧致性约束的是整个总空间 $H$（在有限维系统如 $E = \mathbb{C}$ 中才等价于辅助环境无穷维），且该回返论证不排除有限步（$n \le N$）的精确扩张或近似。

::: {.example #ex-halmos-one-step-recurrence title="一步扩张只管一步：c = 0.8 时，漏出去的振幅会回来"}
取最简单的压缩：$E = \mathbb{C}$、$T = c = 0.8$，它就是 [@prop-phase-damping-decay] 里相干元每步所乘的那个因子。记 $s = \sqrt{1 - c^2} = 0.6$，证明第（1）步的 Halmos 构造给出

$$
J = \begin{pmatrix} c & i s \\ i s & c \end{pmatrix} = \begin{pmatrix} 0.8 & 0.6\,i \\ 0.6\,i & 0.8 \end{pmatrix}.
$$

第一步它确实把振幅 $1$ 送成 $0.8$，漏进环境的是 $0.6\,i$。若反复使用同一个 $J$、同一份环境，那么 $J = \cos\varphi\, I + i\sin\varphi\,\sigma_x$（$\varphi = \arccos 0.8 = 36.87^\circ$）只是绕 $x$ 轴的转动，$(J^n)_{00} = \cos n\varphi$。下表第四列是对碰撞模型的数值模拟（第 0 格每一步迎来新环境），数值四舍五入到所示位数：

| $n$ | $c^n$（应得） | $(J^n)_{00}$（同一份环境反复用） | 碰撞模型第 0 格 | 漏出的概率 $1 - c^{2n}$ |
| ---: | ---: | ---: | ---: | ---: |
| $1$ | $0.8000$ | $0.8000$ | $0.8000$ | $0.3600$ |
| $2$ | $0.6400$ | $0.2800$ | $0.6400$ | $0.5904$ |
| $3$ | $0.5120$ | $-0.3520$ | $0.5120$ | $0.7379$ |
| $4$ | $0.4096$ | $-0.8432$ | $0.4096$ | $0.8322$ |
| $5$ | $0.3277$ | $-0.9971$ | $0.3277$ | $0.8926$ |
| $6$ | $0.2621$ | $-0.7522$ | $0.2621$ | $0.9313$ |

从第二步起，单份环境就把漏出去的振幅送了回来；到 $n = 39$，$(J^{39})_{00} = 0.99934$，几乎完全复原，而 $c^{39} = 0.00017$。碰撞模型的第 0 格逐行恰是 $c^n$，与证明里的归纳结论一致。漏出的概率 $1 - c^{2n}$ 并没有消失，它散在第 $1, 2, \dots, n$ 格上，总范数始终是 $1$。
:::

::: {.figure src="ch04-fresh-environment"}
**同一份环境会把振幅送回来，新环境才一去不返。** 青色的点列是碰撞模型第 $0$ 格的 $c^n$（$c = 0.8$），每一步迎来一份新环境，一路衰减到零（[@thm-unitary-power-dilation]）；灰色的点列是同一份环境反复使用时的 $(J^n)_{00} = \cos n\varphi$，在 $-1$ 与 $1$ 之间来回摆，到 $n = 39$ 回到 $0.999$（圈出的那一点）。两列数值来自 [@ex-halmos-one-step-recurrence] 的手算；“有限维总扩张空间必回返”是正文的手工应用推导，未在本书形式化。
:::
