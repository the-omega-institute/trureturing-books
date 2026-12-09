# 19.4 从离散桥图到 RT 文献边界 {#sec-rt-literature-bridge}

在确立了任意参数下的上界 $\operatorname{QMaxFlow} \le \operatorname{QMinCut}$（[@prop-bridge-flow-cut-bound]）以及锥域内的最小割化简 $\operatorname{QMinCut} = \min(ad, bc)$（[@cor-bridge-cone-mincut]）之后，最后一步硬骨头是反方向的下界：在有序锥域 $0 < a \le b$、$0 < c \le d$ 且 $a^2 + b^2 \le 3ab$、$c^2 + d^2 \le 3cd$ 内，能否总是显式构造出三对矩阵 $(M, N)$，使 $\operatorname{flow}(M, N)$ 的秩精确达到 $\min(ad, bc)$？

Lean 的 `D5.S3.Quantum.TensorNetworks.BridgeGraph.QuantumMaxFlowMinCut` 模块给出了肯定的形式化证明。在源码中，目标命题 `claim` 展开为对全部六个前提条件的全称蕴含，并由主定理 [`result`](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result) 彻底锁定。

::: {.theorem #thm-bridge-quantum-maxflow-mincut title="离散桥图量子最大流最小割" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result"}
对任意自然数 $a, b, c, d \in \mathbb{N}$，若同时满足正性与顺序条件 $0 < a$、$a \le b$、$0 < c$、$c \le d$ 以及二次锥条件

$$
a^2 + b^2 \le 3ab \qquad\text{与}\qquad c^2 + d^2 \le 3cd,
$$

则宽度三桥图的量子最大流与量子最小割相等，且同时等于外边界割容量：

$$
\operatorname{QMaxFlow}(a, b, c, d) = \operatorname{QMinCut}(a, b, c, d) \qquad\text{且}\qquad \operatorname{QMinCut}(a, b, c, d) = \min(ad, bc).
$$

:::

::: proof
第二项等式 $\operatorname{QMinCut}(a, b, c, d) = \min(ad, bc)$ 直接由 [@cor-bridge-cone-mincut] 给出，而上界 $\operatorname{QMaxFlow}(a, b, c, d) \le \operatorname{QMinCut}(a, b, c, d)$ 已由 [@prop-bridge-flow-cut-bound] 确立。为证核心等式 $\operatorname{QMaxFlow}(a, b, c, d) = \min(ad, bc)$，模块 [`QuantumMaxFlowMinCut.result`](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result) 中的 `claim_of_hypotheses` 对外腿维数之和 $n = b + d$ 施加强归纳法（`Nat.strong_induction_on`）：

1. **等宽与混合宽度区间的显式有理证人（`widthTwo_proved`）**：当 $a = b$ 或 $c = d$（`square_left`、`square_right`），或一侧处于大比值区间而另一侧处于小比值区间（$2a \le b \land d \le 2c$ 的 `mixed_left`，及由转置对偶 `witness_swap` 诱导的 $b \le 2a \land 2c \le d$ 的 `mixed_right`）时，直接用分块部分单位矩阵构造有理矩阵证人（`RationalWitness`），在 $\operatorname{flow}(M, N)$ 中嵌出阶数为 $\min(ad, bc)$ 的单位子矩阵；
2. **双小比值基底区间（`base_witness`）**：当 $a < b < 2a$ 且 $c < d < 2c$ 时，调用基底模块构造满秩有理证人；
3. **双大比值区间的二次锥同步无穷递降（`cone_descent` 与 `full_rank_of_descent`）**：当 $2a \le b$ 且 $2c \le d$ 时，利用整系数恒等式 $(3a - b)^2 + a^2 - 3(3a - b)a = a^2 + b^2 - 3ab \le 0$，将四元组映射为严格更小的锥域四元组 $(a', b', c', d') = (3a - b,\, a,\, 3c - d,\, c)$（其外腿和 $b' + d' = a + c < b + d$）。由归纳假设知较小四元组达到满秩 $\min((3a-b)c,\, a(3c-d))$，再结合移位易位亏格守恒恒等式（`castling_proved`：$u y - \operatorname{QMaxFlow}(u, x, v, y) = x(3y - v) - \operatorname{QMaxFlow}(x, 3x - u, y, 3y - v)$）与割容量平衡关系 $(3a - b)c + bc = a(3c - d) + ad$，推出原四元组 $(a, b, c, d)$ 的亏格为零，即 $\operatorname{QMaxFlow}(a, b, c, d) = \min(ad, bc)$。

完整证明由 Lean 内核检查。
:::

请务必看清 [@thm-bridge-quantum-maxflow-mincut] 的严格适用范围：

- 定理中的“桥图”并非附加的抽象几何类型，而是特指由三路克罗内克积求和定义的显式矩阵收缩 $\operatorname{flow}(M, N) = \sum_{r \in \operatorname{Fin} 3} M_r \otimes N_r$；
- 等式 $\operatorname{QMaxFlow} = \operatorname{QMinCut} = \min(ad, bc)$ 严格依赖于桥宽 $\operatorname{Fin} 3$ 以及显式列出的正性、顺序与二次锥不等式（$0 < a \le b$，$0 < c \le d$，$a^2 + b^2 \le 3ab$，$c^2 + d^2 \le 3cd$）；
- 该定理**不能**无条件推广到任意拓扑的张量网络、完整的 MERA 多尺度重整化树、连续统 AdS/CFT 对偶或 Ryu–Takayanagi 极小曲面公式。

[@thm-bridge-quantum-maxflow-mincut] 确定的是可达秩，而不是奇异值的分布。设非零桥流 $F$ 的非零奇异值为 $\sigma_1,\ldots,\sigma_R$；将它作为行、列两侧的纯态振幅矩阵归一化后，施密特权重为 $p_j=\sigma_j^2/\sum_k\sigma_k^2$。秩只数有多少个 $p_j$ 非零；纠缠熵达到 $\ln R$ 还要求它们全部等于 $1/R$。[@ex-bridge-two-three] 的置换矩阵恰好兼具满秩与平坦谱，但秩定理本身没有保证每组允许维数都能如此。

仍按 19.1 节的原始分组，取 $M_r\in M_{a\times b}(\mathbb C)$、$N_r\in M_{d\times c}(\mathbb C)$，并令

$$
F=\sum_{r=0}^2 M_r\otimes N_r: \mathbb C^b\otimes\mathbb C^c\longrightarrow \mathbb C^a\otimes\mathbb C^d.
$$

这里 $F^*$ 表示共轭转置。比秩可达更强的要求，是存在同一组矩阵族 $M,N$ 和同一个正实数 $\lambda$，使

$$
\begin{aligned}
bc\le ad&\ \Longrightarrow\ F^*F=\lambda I_{bc},\\
ad\le bc&\ \Longrightarrow\ FF^*=\lambda I_{ad}.
\end{aligned}
$$

它们分别要求列或行构成范数为 $\sqrt{\lambda}$ 的正交族，使较小一侧的奇异值全部等于 $\sqrt{\lambda}$。在接缝 $ad=bc$ 上，两项蕴含同时生效，使用的是同一个 $F$ 与同一个 $\lambda$。下面的必要条件说明，这种加强受到秩本身看不见的限制。

先看结论中 $2c$ 的几何含义。当 $c=1$，若能从右侧因子中组合出 $y_0,y_1\in\mathbb C^d$，满足 $y_0^*y_0=y_1^*y_1=1$、$y_0^*y_1=0$，就必须有 $d\ge2$。推广到一般 $c$，所需的是两个等距映射 $J_0,J_1:\mathbb C^c\to\mathbb C^d$，满足 $J_\alpha^*J_\beta=\delta_{\alpha\beta}I_c$：两个 $c$ 维像彼此正交，因而 $d\ge2c$。下面先找出共同的两个系数方向，再从原始 Gram 恒等式导出这样的映射。

::: {.theorem #thm-bridge-common-coefficient-plane title="所有 Hermitian 系数核的共同复二维中性平面" lean="D5/S3/Quantum/Algebra/GenericCommonCoefficientPlane.common_plane"}
设 $a,b\in\mathbb N$ 满足严格阈值 $3a<2b$。令

$$
X:\operatorname{Fin}3\longrightarrow M_{a\times b}(\mathbb C)
$$

是复线性无关的三元组，并令系数指标在前的堆叠 $S=\operatorname{stack}(X)$（行指标为 $(r,i)\in\operatorname{Fin}3\times\operatorname{Fin}a$）满足 $S$ 的线性映射是单射。则存在复二维子空间 $L\subset\mathbb C^3$，使得对每个 Hermitian 系数矩阵 $T\in M_3(\mathbb C)$，只要

$$
S^*(T\otimes I_a)S=0,
$$

就有完整的复半双线性配对

$$
u^*Tv=0\qquad(u,v\in L).
$$

这里的量词包含 Hermitian 系数核只有零矩阵的情形；定理没有另加非零核、签名或正性假设。
:::

::: proof
记压缩 $\Phi_X(T) = S^*(T\otimes I_a)S = \sum_{r,s} T_{rs}X_r^*X_s$（见源码 [compression](lean:D5/S3/Quantum/Algebra/CommonCoefficientPlane.compression) 与 [compression_eq_sum](lean:D5/S3/Quantum/Algebra/CommonCoefficientPlane.compression_eq_sum)）。由秩下界与阈值 $3a < 2b$ 知核中每个非零厄米矩阵秩至多为 $2$，且独立性排除半定核元，故其必恰有一正、一负、一零特征值。核为零时结论平凡；否则经可逆合同将某一非零核元化为 $\operatorname{diag}(1,-1,0)$，使 $X_1 = UX_0$（$U$ 酉），随后按全部核元的交叉项是否全为零分两支——交叉项非零时由维数计数找到共享的 $U$ 特征向量，交叉项全零时由实向量空间不能被有限个真子空间覆盖选出共享单位相位 $w$——共同得出中性平面 $L = \operatorname{span}_{\mathbb C}\{(0,0,1),(1,w,0)\}$，再由合同变换运回原坐标。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-bridge-native-rectangular-bound title="原生三项矩形张量和的列 Gram 维数界" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeRectangularBound.bound"}
对任意自然数 $a,b,c,d$，任取复矩阵族

$$
M_r\in M_{a\times b}(\mathbb C),\qquad N_r\in M_{d\times c}(\mathbb C)\qquad(r=0,1,2),
$$

令原始收缩（行指标为 $\operatorname{Fin}a\times\operatorname{Fin}d$，列指标为 $\operatorname{Fin}b\times\operatorname{Fin}c$）

$$
F=\sum_{r=0}^2M_r\otimes N_r: \mathbb C^b\otimes\mathbb C^c\longrightarrow\mathbb C^a\otimes\mathbb C^d.
$$

若 $\lambda\in\mathbb R$ 满足 $\lambda>0$，且

$$
F^*F=\lambda I_{bc},\qquad 3a<2b,
$$

则

$$
2c\le d.
$$

不要求原始三元组独立、白化或归一化，也不加维数正性、顺序或二次锥条件；所有自然维数都在量词内，包括零维情形。
:::

::: proof
平凡情形 $c = 0$ 直接成立；当 $c > 0$ 时（更强区间 $2a < b$ 已有 [@thm-bridge-scalar-gram-obstruction] 给出 $3c \le d$），将 $F/\sqrt{\lambda}$ 写成最短张量和 $\sum_{r<k} A_r \otimes D_r$（$k \le 3$）使两侧因子各自线性无关，再以右因子归一 Hilbert–Schmidt Gram $H_{rs} = c^{-1}\Tr(D_r^*D_s)$ 作配对逆转置白化，使左叠映射 $S$ 满足 $S^*S = I_b$（从而排除 $k \le 1$）。展开等距条件后，每个右输入指标对的 Gram 缺陷 $R_{\ell m} = G_{\ell m} - \delta_{\ell m}I_k$ 及其两个伴随厄米部分都落入压缩核 $\Phi_X(T) = 0$。当 $k = 2$ 时，由 $3a < 2b$ 与秩界得核为零，两右因子像正交，故 $2c \le d$；当 $k = 3$ 时，[@thm-bridge-common-coefficient-plane] 给出同时消去全部厄米缺陷的二维中性平面 $L$，取其正交归一基矩阵 $V \in M_{3\times 2}(\mathbb C)$ 令 $C = V\otimes I_c$、$W = [Y_0\ Y_1\ Y_2]$，即得 $(WC)^*(WC) = I_{2c}$ 与 $2c \le d$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-bridge-scalar-gram-obstruction title="宽度三桥流的标量 Gram 障碍" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/RestrictedFlatSpectrum.obstruction"}
设 $a,b,c,d\in\mathbb N$，$c>0$、$b>2a$。对任意三个 $a\times b$ 复矩阵 $M_r$、三个 $d\times c$ 复矩阵 $N_r$ 及正实数 $\lambda$，若

$$
F=\sum_{r=0}^2M_r\otimes N_r,\qquad F^*F=\lambda I_{bc},
$$

则 $d\ge3c$。不另要求 $a>0$，也不加顺序条件或二次锥条件。
:::

::: {.proof #pf-bridge-scalar-gram-obstruction}
竖直堆叠 $Vx = \sum_{r=0}^2 e_r \otimes M_rx$ 由 $F^*F = \lambda I_{bc}$ 与 $c > 0$ 保证单射，故 $\dim\operatorname{range}V = b$；因 $b + a > 3a$，对任意非零 $z \in \mathbb C^3$ 都有 $\operatorname{range}V \cap (z\otimes \mathbb C^a) \ne \{0\}$，用对应输入配对即可推出复二次型恒零，从而九个 $M_r^*M_s$ 复线性无关。展开 $\sum_{r,s}(M_r^*M_s)\otimes(N_r^*N_s) = \lambda I_b\otimes I_c$ 并逐块比对即得全部交叉 Gram 为标量矩阵 $N_r^*N_s = H_{rs}I_c$，且 $V^*(H\otimes I_a)V = \lambda I_b$ 在 $b > 2a$ 下迫使 $3\times 3$ 矩阵 $H$ 满秩（$\operatorname{rank}H = 3$）。横向拼接 $C = [N_0\ N_1\ N_2]$ 的 Gram 为 $C^*C = H\otimes I_c$，于是 $3c = \operatorname{rank}(C^*C) \le \operatorname{rank}C \le d$。完整证明由 Lean 内核检查。
:::

::: {.example #ex-bridge-two-five-flat-spectrum title="秩达到 10，谱却不能平坦：$(2,5,2,5)$"}
取 $(a,b,c,d)=(2,5,2,5)$。正性、顺序条件与两条二次锥条件全部成立：

$$
\begin{aligned}
0<a=2&\le b=5,\qquad 0<c=2\le d=5,\\
a^2+b^2=c^2+d^2&=29\le30=3ab=3cd.
\end{aligned}
$$

即使再加上两条比值限制 $2b\le5a$、$2d\le5c$，这一点仍被允许，因为 $2b=5a=10$ 且 $2d=5c=10$。

此时 $ad=bc=10$、$3ac=12$，所以 [@thm-bridge-quantum-maxflow-mincut] 给出 $\operatorname{QMaxFlow}=\operatorname{QMinCut}=10$；由 [@lemma-bridge-flow-attained]，确有某组三对矩阵使 $F$ 的秩达到 $10$。然而 $b=5>2a=4$，列 Gram 恒等式 $F^*F=\lambda I_{10}$ 若对某个 $\lambda>0$ 成立，[@thm-bridge-scalar-gram-obstruction] 就要求 $d\ge3c=6$，与 $d=5$ 矛盾。因此，对任意这样的复矩阵三元组和任意正 $\lambda$，该恒等式都不成立。

这个反例恰好位于 $ad=bc$ 的接缝，两项标量 Gram 要求同时生效；列恒等式的不可能性已经排除了它们在同一证人下的联合成立。这里存在满秩桥流，却不存在十个奇异值全部相等且为正的桥流：在这一行列二分下，秩达到 $10$ 并不使归一化纠缠熵达到 $\ln10$。
:::

上述施密特权重与熵的讨论是归一化纯态的谱解释；定理本身只给出矩阵维数的必要条件。这一障碍针对既定分组下的三项复矩阵收缩与精确平坦谱；它不给出近似平坦的误差界，也不建立一般张量网络、物理实现或连续统全息对偶的结论。

那么，把比值收紧为 $b\le2a$、$d\le2c$，能否保证精确平坦谱？$b>2a$ 的旧障碍不再适用，但 [@thm-bridge-native-rectangular-bound] 仍可能排除它。下面保留已经给出的固定尺寸结果及其来源；它也是一般界在 $(3,5,3,5)$ 处的特例。

::: {.theorem #thm-bridge-three-five-flat-spectrum-obstruction title="$(3,5,3,5)$ 的正标量 Gram 障碍" lean="D5/S3/Quantum/Algebra/NativeWidthAtMostThreeRefutation.positive_scalar_obstruction"}
对任意复矩阵三元组 $M_r\in M_{3\times5}(\mathbb C)$、$N_r\in M_{5\times3}(\mathbb C)$（$r=0,1,2$）以及任意实数 $\lambda>0$，令

$$
F=\sum_{r=0}^2M_r\otimes N_r: \mathbb C^5\otimes\mathbb C^3\longrightarrow \mathbb C^3\otimes\mathbb C^5.
$$

则 $F^*F\ne\lambda I_{15}$，其中 $I_{15}$ 的指标集为 $\operatorname{Fin}5\times\operatorname{Fin}3$。
:::

::: {.proof #pf-bridge-three-five-flat-spectrum-obstruction}
反设 $F^*F=\lambda I_{15}$。由于 $3a=9<10=2b$，[@thm-bridge-native-rectangular-bound] 要求 $2c=6\le d=5$，矛盾。一般证明在此正是把两个正交的三维像放入五维空间的不可能性；原固定尺寸 [common_plane](lean:D5/S3/Quantum/Algebra/CommonCoefficientPlane.common_plane) 也给出这里所用的共同系数平面。本条保留其独立来源 [positive_scalar_obstruction](lean:D5/S3/Quantum/Algebra/NativeWidthAtMostThreeRefutation.positive_scalar_obstruction)。完整证明由 Lean 内核检查。
:::

::: {.example #ex-bridge-three-five-flat-spectrum title="八个前提成立，秩达到 15，谱仍不能平坦：$(3,5,3,5)$"}
取 $(a,b,c,d)=(3,5,3,5)$。逐项核对原始全称主张 [`claim`](lean:D5/S3/Quantum/Algebra/NativeWidthAtMostThreeRefutation.claim) 的八个前提：

$$
\begin{aligned}
0<a&:\quad0<3,& a\le b&:\quad3\le5,\\
0<c&:\quad0<3,& c\le d&:\quad3\le5,\\
a^2+b^2\le3ab&:\quad34\le45,\\
c^2+d^2\le3cd&:\quad34\le45,\\
b\le2a&:\quad5\le6,& d\le2c&:\quad5\le6.
\end{aligned}
$$

前六个正是 [@thm-bridge-quantum-maxflow-mincut] 的全部前提；该秩定理没有额外的平坦谱承诺。由于 $ad=bc=15$、$3ac=27$，它给出 $\operatorname{QMaxFlow}=\operatorname{QMinCut}=15$；再由 [@lemma-bridge-flow-attained]，存在某组矩阵使 $\operatorname{rank}F=15$。这里是在相同 `flow` 定义与行列指标下组合已有声明的结论。

然而 [@thm-bridge-three-five-flat-spectrum-obstruction] 排除了任意矩阵三元组在任意 $\lambda>0$ 下满足 $F^*F=\lambda I_{15}$，因此不可能有长度为 $15$ 的精确正平坦奇异值谱。旧的 [@thm-bridge-scalar-gram-obstruction] 不能用于这一点，因为 $b=5\le2a=6$。

原始全称主张要求同一组 $M,N$ 和同一个正 $\lambda$ 同时见证本节开头的两条条件 Gram 等式。此处 $ad=bc$ 使两条条件都生效，而列等式单独就与新定理矛盾。因此，即便补上 $b\le2a$、$d\le2c$，也不能把锥域中的秩可达性加强为精确平坦谱可达性。
:::

在正标量列 Gram 条件下，若 $a<b$，则 [@thm-bridge-native-three-rectangular-bound] 给出 $3c\le2d$。结合这一界，[@thm-bridge-native-scalar-gram-iff] 给出了各区间的精确阈值和全维数充要分类。在有序锥域内，$(3,4,3,4)$ 与 $(5,6,5,6)$ 都落在第一个缩维区间，但各自违反 $3c\le2d$，因而均无三项实现。$(2,3,2,3)$ 同时达到 $2b=3a$ 和 $3c=2d$，可以实现。下文的三十维算例讨论 $(5,6,5,6)$ 下是否存在四项酉实现。一般维数下近似平坦谱的定量间隙仍有待确定。

[@thm-bridge-native-four-staircase] 确定了 $(3,4,3,4)$ 的最小宽度恰为四，并给出 $2a<b$ 或 $2d<c$ 时的充要分类（另一侧输入非空）。[@ex-bridge-rectangular-partition-5-6] 中 $(5,6,5,6)$ 的四项酉实现，以及小比例区间 $a<b\le2a$ 的一般必要条件，仍是开放问题。
[@thm-bridge-native-four-clifford-rank-three] 在 $(4,5,4,5)$、$(5,6,4,5)$ 和 $(5,6,5,6)$ 排除了可合同嵌入 Pauli–Clifford 张成空间或含秩三厄米矩阵的压缩核，而秩二与秩四混合的情形仍未解决，$(5,6,5,6)$ 的最小宽度仍有待在 $4$ 与 $5$ 之间确定。

## 19.4.1 矩形分块与同一算子的精确分解宽度 {#sec-bridge-rectangular-partition}

现在保留原始局部输入、输出空间，允许任意有限项。将坐标矩形分成两侧等势的分块，块内的双射就能同时给出一个酉算子及其最少乘积项数。

::: {.theorem #thm-bridge-rectangular-partition title="矩形分块的酉路由与精确分解宽度" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/RectangularBlockPartition.unitary_exact_width"}
设 $X,Y,T$ 为任意有限集。每个 $t\in T$ 给出子集 $I_t\subseteq X$、$J_t\subseteq Y$ 和双射 $\phi_t:J_t\to I_t$，且每个 $(x,y)\in X\times Y$ 恰属于一个矩形 $I_t\times J_t$。定义矩阵 $A_t\in M_{X\times Y}(\mathbb C)$：当 $j\in J_t$ 且 $i=\phi_t(j)$ 时 $(A_t)_{ij}=1$，其余为零。令

$$
\begin{aligned}
U&=\sum_{t\in T}A_t\otimes A_t^*,\\
U&:\mathbb C^Y\otimes\mathbb C^X\longrightarrow\mathbb C^X\otimes\mathbb C^Y,\\
T_+&=\{t\in T:J_t\ne\varnothing\}.
\end{aligned}
$$

这里 $A_t^*$ 表示 $A_t$ 的共轭转置。按原始局部指标定义重排矩阵

$$
\begin{aligned}
\mathcal R(U)_{(i,j),(k,l)}&=U_{(i,k),(j,l)},\\
i,l&\in X,\qquad j,k\in Y.
\end{aligned}
$$

则 $U^*U=I_{Y\times X}$、$UU^*=I_{X\times Y}$，且

$$
\begin{aligned}
\operatorname{rank}\mathcal R(U)&=|T_+|,\\
U&=\sum_{t\in T_+}A_t\otimes A_t^*.
\end{aligned}
$$

此外，存在行映射 $r:T_+\to X\times Y$、列映射 $s:T_+\to Y\times X$，使 $\mathcal R(U)_{r(t),s(u)}=\delta_{tu}$ 对所有 $t,u\in T_+$ 成立。对任何有限集 $R$ 及任意复矩阵 $M_r\in M_{X\times Y}(\mathbb C)$、$N_r\in M_{Y\times X}(\mathbb C)$，若同一个 $U=\sum_{r\in R}M_r\otimes N_r$，必有 $|T_+|\le|R|$。允许空指标集和空分块；任意分解中的因子无需线性无关或非零。
:::

::: {.proof #pf-bridge-rectangular-partition}
矩形分块的唯一覆盖性使每个输入坐标 $(j, l)$ 仅命中唯一一块 $t$ 并按双射路由 $(j, l) \mapsto (\phi_t(j), \phi_t^{-1}(l))$ 映至互异输出，故 $U$ 是置换矩阵且两侧均满足酉等式 $U^*U = I_{Y\times X}$、$UU^* = I_{X\times Y}$。对每个非空块 $t \in T_+$ 任取一个代表格点 $(i_t, j_t)$（$i_t = \phi_t(j_t)$），在重排矩阵 $\mathcal R(U)$ 中即切出 $|T_+|$ 阶单位子矩阵，给出 $\operatorname{rank}\mathcal R(U) \ge |T_+|$；同时删去空块得到 $|T_+|$ 项分解，而任意 $|R|$ 项分解均给出经 $|R|$ 维中间空间的因式分解 $\mathcal R(U) = BC$，故 $|T_+| = \operatorname{rank}\mathcal R(U) \le |R|$（含空集与空分块情形）。完整证明由 Lean 内核检查。
:::

这里的“精确宽度”针对已构造的同一个 $U$：它的分解恰需 $|T_+|$ 项。另一个具有相同局部维数的酉算子能否使用更少项，仍须另行研究。也没有通过复合一次物理交换操作，把这里的局部空间换成另一种算子 Schmidt 分割。

::: {.theorem #thm-bridge-square-block-small-partitions title="四块以内的方块分割分类" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/SquareBlockSmallPartitions.small_budget_iff"}
设 $X,Y$ 为非空有限集，把 $X\times Y$ 分割成满足 $|I_t|=|J_t|$ 的直积块 $I_t\times J_t$，只计非空块。将下表中的每对维数同时乘以同一正整数，也可以交换两维。所得各对恰好是最少块数不超过四的维数组合。

| 最少块数 | 维数组合 |
| :--- | :--- |
| 1 | $(1,1)$ |
| 2 | $(1,2)$ |
| 3 | $(1,3),(2,3)$ |
| 4 | $(1,4),(2,5),(3,4),(3,5)$ |
:::

::: {.proof #pf-bridge-square-block-small-partitions}
记 $a=|X|<b=|Y|$。假设没有一块覆盖全部 $a$ 行，每列便至少属于两块。每块所含的行数和列数相等，因此行与块的隶属关系至少有 $2b>2a$ 对。于是某一行至少属于三块。每列与这一行恰好共用一块，还必须属于这三块以外的一块。总数至多为四，外面最多只剩一块。它必须覆盖全部 $b$ 列，也就需要 $b$ 行，产生矛盾。所以有一块覆盖全部行，且恰好覆盖 $a$ 列。

其余块避开这 $a$ 列。去掉方块后，剩余维数是 $a$ 与 $b-a$，块数少一。反过来，剩余部分的任意分割都能加回这一块。正方形只需一块。从正方形出发，依次加回至多三块，就得到表中所有维数以及它们第一次出现时的块数。
:::

::: {.example #ex-bridge-rectangular-partition-5-6 title="一个恰需五项的三十维酉算子"}
取 $X=\{0,1,2,3,4\}$、$Y=\{0,1,2,3,4,5\}$，按下表划分五个矩形：

| $t$ | $I_t$ | $J_t$ | 大小 |
| :--- | :--- | :--- | :--- |
| $0$ | $\{0,1,2\}$ | $\{0,1,2\}$ | $3\times3$ |
| $1$ | $\{0,1,2\}$ | $\{3,4,5\}$ | $3\times3$ |
| $2$ | $\{3,4\}$ | $\{0,1\}$ | $2\times2$ |
| $3$ | $\{3,4\}$ | $\{2,3\}$ | $2\times2$ |
| $4$ | $\{3,4\}$ | $\{4,5\}$ | $2\times2$ |

例如，在各自的 $J_t$ 上具体取

$$
\begin{aligned}
\phi_0(j)&=j,&\phi_1(j)&=j-3,\\
\phi_2(j)&=j+3,&\phi_3(j)&=j+1,\\
\phi_4(j)&=j-1.
\end{aligned}
$$

这些都是从表中 $J_t$ 到 $I_t$ 的双射；表中每块内的任意双射也都适用。前三行被两个 $3\times3$ 块覆盖，后两行被三个 $2\times2$ 块覆盖，每个格点恰出现一次。五个块都非空，所以上述构造给出

$$
\begin{aligned}
U&:\mathbb C^6\otimes\mathbb C^5\longrightarrow
\mathbb C^5\otimes\mathbb C^6,\\
\operatorname{rank}\mathcal R(U)&=5.
\end{aligned}
$$

对上述具体双射，可依次选取代表格点

$$
(0,0),\quad(0,3),\quad(3,0),\quad(3,2),\quad(3,4).
$$

以它们为重排矩阵的行指标，以各对坐标颠倒后的格点为列指标，得到实际的 $5\times5$ 单位子矩阵。五个块同时给出五项分解，所以下界确实达到。

这个 $U$ 是三十维酉算子，并且它在所示原始局部分割下恰需五项。此例给出该维数下的五项实现；另一个同维酉算子能否用四项实现，在这里仍是开放问题。此例没有确定所有同维酉算子的全局最小项数。
:::

::: {.theorem #thm-bridge-square-block-five-by-six title="五乘六网格的五块路由下界" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/SquareBlockSmallPartitions.minimum_five"}
把 $5\times6$ 网格分割成方形直积块，至少需要五个非空块。五块可以达到。
:::

::: {.proof #pf-bridge-square-block-five-by-six}
长短边之比 $6/5$ 不在表中。上例用两个边长为三的块和三个边长为二的块达到五。根据 [@thm-bridge-rectangular-partition]，在这两个局域空间上，所有用这一路由构造得到的酉算符之中，最小的乘积分解宽度是五。相同局域维数下的一般酉算符仍是本节的开放问题。
:::

::: {.theorem #thm-bridge-nonspanning-five-blocks title="首次无法剥去整条短边方块的情形" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/FiveSquareNonspanning.nonspanning_iff"}
设行集和列集的基数分别为 $0<a<b$。若只用至多五个非空方形直积块，且没有任何一块包含全部 $a$ 行，则可分割的维数恰为 $(5d,6d)$ 和 $(6d,7d)$，其中 $d$ 是正整数。每种这样的分割都恰好用五块。若预先指定一个有限的标签集，标签数至少为五，多出的标签可以对应空块。
:::

::: {.proof #pf-bridge-nonspanning-five-blocks}
每列至少属于两块。每块所含行数和列数相同，所以行与块的隶属关系总数等于列与块的隶属关系总数。由于 $a<b$，有一行至少属于三块。每列和这一行恰好共用一块，还需在外面另有一块。若外面只有一块，它就要包含全部列，也就需要 $b>a$ 行。因此这一行恰好经过三块，外面恰好两块。

经过该行的三块，其列集分割全部列。外面两块的列集也覆盖全部列。若它们共用某一列，为避免重叠，行集就必须不交。由于方块的行数和列数相等，两块的列数之和至多为 $a$，无法覆盖 $b$ 列。所以外面两块的列集也构成分割。

如果外面两块的行集相同，它们用两个相等的方块填满一个行带，余下三个方块则填满互补的行带。两条行带的总列数相同，得到 $b=2(3d)=3(2d)$，于是 $a=5d$。

如果外面两块的行集不同，选一行，使它只属于外面两块之一。经过这一行的内侧方块，其列集分割另一个外侧方块的列集。余下内侧方块的列集分割第一个外侧方块的列集。三组非空列集因此按一组和两组分开。在只有一组的列带中，两块方块有相同的列集，行集互补，所以列带宽为 $a/2$。另一个列带设宽为 $w$，其中两个内侧方块的边长都为 $a-w$。由此得到 $w=2(a-w)$，所以 $b=a/2+2a/3=7a/6$。

对 $5d\times6d$，先分出 $3d$ 行和 $2d$ 行，再分别用两块和三块填满。对 $6d\times7d$，先分出宽 $3d$ 和宽 $4d$ 的两个列带。第一带用两个边长为 $3d$ 的方块。第二带用一个边长为 $4d$ 的方块，并在剩下的 $2d$ 行中放两个边长为 $2d$ 的方块。
:::

::: {.theorem #thm-bridge-square-block-budget-five title="五块预算下的完整分类" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/SquareBlockSmallPartitions.budget_five_iff"}
令 $a\le b$ 为非空有限直积网格从小到大排列的两维。它可以用至多五个非空方形直积块分割，当且仅当至少满足下列一项。

- $a=b$。
- $a<b$，且维数为 $a$ 与 $b-a$ 的网格可以用至多四个非空方形直积块分割。
- $(a,b)=(5d,6d)$ 或 $(6d,7d)$，其中 $d$ 为正整数。
:::

::: {.proof #pf-bridge-square-block-budget-five}
正方形只需一块。对 $a<b$，若某一块覆盖全部行，它恰好占 $a$ 列。其他块分割的是维数为 $a$ 与 $b-a$ 的网格。反过来，任取 $a$ 列，先用至多四块分割剩余部分，再加入覆盖全部行的方块。若没有任何一块覆盖全部行，应用 [@thm-bridge-nonspanning-five-blocks]。
:::

::: {.theorem #thm-bridge-square-block-least-five title="最少需要五块的维数组合" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/SquareBlockSmallPartitions.least_five_iff"}
非空方形直积块的最少块数恰好为五，当且仅当从小到大排列的两维等于下表中某一对数同时乘以同一正整数。

| 短边 | 长边 |
| :--- | :--- |
| $1$ | $5$ |
| $2$ | $7$ |
| $3$ | $7$ 或 $8$ |
| $4$ | $5$ 或 $7$ |
| $5$ | $6$、$7$ 或 $8$ |
| $6$ | $7$ |
:::

::: {.proof #pf-bridge-square-block-least-five}
在 [@thm-bridge-square-block-small-partitions] 中取按大小排列的剩余维数 $(p,q)$。加回方块后，得到 $(p,p+q)$ 或 $(q,p+q)$，两维还可同时乘以同一正整数。对最少块数不超过三的剩余维数做这一步，得到的仍是四块以内的情形。其余四对剩余维数给出八个新比例。没有跨短边方块的两种比例给出另外两个。这十个比例互异，且都没有出现在四块分类中。
:::

::: {.figure src="ch19-discrete-vs-rt"}
**本章证明的只到左边为止。** 左边是宽度三桥图，绿色标签是锥域内的最大流等于最小割（[@thm-bridge-quantum-maxflow-mincut]）；右边圆盘是连续体时空的一张切片，青色的弧是边界区域 $A$，紫色的弧 $\gamma_A$ 从 $A$ 两端垂直于边界伸入内部，是 RT 公式里的极小曲面（文献结果，未在本书形式化）。中间被划掉的箭头：从左到右的连续极限，本书没有证明。
:::

为了将这一精确的有限维离散定理与高能物理文献中的连续统全息纠缠熵公式清晰对照而不越界，我们在下述文献注记中给出 Ryu–Takayanagi 公式的标准界定。

::: {.remark #rem-ryu-takayanagi-literature title="Ryu–Takayanagi 全息纠缠熵公式与适用边界（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 在静态、经典引力背景下的领先阶半经典反德西特/共形场论（AdS/CFT）全息对偶中（采用光速 $c = 1$ 的单位制），边界共形场论子区域 $A$ 的冯·诺依曼纠缠熵 $S(A) = -\Tr(\rho_A \ln\rho_A)$ 由著名的 **Ryu–Takayanagi（RT）公式**给出：

$$
S(A) = \frac{\operatorname{Area}(\gamma_A)}{4 G_N \hbar},
$$

其中 $G_N$ 为高维体时空（bulk）的牛顿引力常数，$\gamma_A$ 为体时空中以边界子区域边缘 $\partial A$ 为锚定边界（$\partial\gamma_A = \partial A$）、且与 $A$ 满足同调条件（homologous to $A$）的**极小面积余维二曲面**（minimal codimension-two surface）。体量子场纠缠修正（Faulkner–Lewkowycz–Maldacena 修正）以及非静态含时背景下的协变极值曲面推广（Hubeny–Rangamani–Takayanagi，简称 HRT 公式）均不在本章冻结陈述的范围之内。

在将本章的离散桥图定理与全息文献作启发式对比时，必须严守两条红线：

1. **绝不将纠缠熵写成双矢量外积 $S(A) = a \wedge b$**，也绝不宣称任意张量网络在任意参数下都普遍达到最小割饱和；
2. **严守 R3 离散分片边界**：本章从 [@thm-bridge-quantum-maxflow-mincut] 到全息几何的联系，仅限于 [@ex-log-capacity-facets] 所示的“离散对数容量多面体分片、最小割瓶颈与分片接缝粘接”的数学结构示意，并不证明张量网络的连续统极限或连续时空的全息对偶。

参见 S. Ryu & T. Takayanagi, *Phys. Rev. Lett.* **96**, 181602 (2006), DOI: [10.1103/PhysRevLett.96.181602](https://doi.org/10.1103/PhysRevLett.96.181602)；B. Swingle, *Phys. Rev. D* **86**, 065007 (2012), DOI: [10.1103/PhysRevD.86.065007](https://doi.org/10.1103/PhysRevD.86.065007)；以及 J. D. Bekenstein, *Phys. Rev. D* **7**, 2333 (1973), DOI: [10.1103/PhysRevD.7.2333](https://doi.org/10.1103/PhysRevD.7.2333)。
:::

::: {.viz src="layered-network-cut" preset="grow" height="500"}
**区间翻倍，割只多约两条腿。** 琥珀色区间右端不动，从 1 格长到 16 格；品红的最小割一层层往上爬，只从 1 条长到 8 条，而直接剪断每条腿要 16 条。这张 32 格网络的每一段区间，割都不超过 $2\log_2 L + 1$（页面逐个算过）。把割断的腿数读作 RT 极小曲面的“面积”，是 Swingle 用 MERA 作的类比（文献结果，未在本书形式化）。
:::

区间不止一段时，候选割也不止一道：两段可以各割各的，也可以用一道大割把它们连同中间的空隙一起包住、再单独剪断空隙的腿；最小割取割断键数最少的那种割法。

::: {.viz src="layered-network-cut" preset="two" height="500"}
**两段区间：分开割，还是一起割。** 琥珀色的 A、B 之间空 2 格，A 从 1 格往左长。A 短时，品红的最小割是两道各自的割；A 长到 7 格起，一道包住 A、B 与空隙的大割，加上剪断空隙两条腿的小割，反而更省：A 长 10 格时一起割 10 条，分开割 13 条。最小割总是在候选割中取最少的那道，宽度三桥图上的同类上界见 [@prop-bridge-flow-cut-bound]。
:::
