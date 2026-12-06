# 19.2 宽度三桥图的秩与割容量 {#sec-bridge-flow-cut}

现在我们来数一数：源码用哪三项割容量上界，来约束 $\operatorname{flow}(M, N) = \sum_{r=0}^2 M_r \otimes N_r$ 从输入端 $(\operatorname{Fin} b \times \operatorname{Fin} c)$ 到输出端 $(\operatorname{Fin} a \times \operatorname{Fin} d)$ 的信息通道的秩？

1. **左外边界割（行空间瓶颈）**：矩阵 $\operatorname{flow}(M, N)$ 只有 $|\operatorname{Fin} a \times \operatorname{Fin} d| = ad$ 行，因此其秩绝不可能超过 $ad$；
2. **右外边界割（列空间瓶颈）**：矩阵 $\operatorname{flow}(M, N)$ 只有 $|\operatorname{Fin} b \times \operatorname{Fin} c| = bc$ 列，因此其秩绝不可能超过 $bc$；
3. **中间三桥内部割（跨桥瓶颈）**：对每个桥指标 $r \in \operatorname{Fin} 3$，$M_r \in M_{a\times b}(\mathbb{C})$ 的秩至多为 $a$，$N_r \in M_{d\times c}(\mathbb{C})$ 的秩至多为 $c$，故单个克罗内克积 $M_r \otimes N_r$ 的秩至多为 $ac$；将 $r = 0, 1, 2$ 三路相加，由矩阵秩的次可加性知总秩至多为 $3ac$。

把源码采用的这三项割容量上界取最小值，就是 Lean 模块中定义的**离散量子最小割容量** `QMinCut`：

$$
\operatorname{QMinCut}(a, b, c, d) = \min\bigl(3ac,\, \min(ad, bc)\bigr) \in \mathbb{N}.
$$

一般维数下，图中另有容量为 $3bd$ 的第四道割；当 $a \le b$ 且 $c \le d$ 时，$3bd \ge 3ac$，这一项冗余。

::: {.figure src="ch19-three-cuts"}
**图中画出源码采用的三项割容量上界，QMinCut 取三者中最小的。** 取 $(a, b, c, d) = (2, 3, 2, 3)$：上面的虚线横切腿 $a$、$d$，容量 $ad = 6$；下面的虚线横切腿 $b$、$c$，容量 $bc = 6$；斜着的灰色虚线切过腿 $a$、三条桥与腿 $c$，容量 $3ac = 12$。两道品红的外割并列最小，$\operatorname{QMinCut} = 6$。
:::

下面的命题证明了：无需任何额外参数限制，对一切自然数 $a, b, c, d \in \mathbb{N}$，宽度三桥图的量子最大流永远不超过这一最小割容量。

::: {.proposition #prop-bridge-flow-cut-bound title="秩不超过割容量" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowBound.QMaxFlow_le_QMinCut"}
对任意自然数 $a, b, c, d \in \mathbb{N}$，恒有

$$
\operatorname{QMaxFlow}(a, b, c, d) \le \operatorname{QMinCut}(a, b, c, d) = \min\bigl(3ac,\, \min(ad, bc)\bigr).
$$

:::

::: proof
由 [@lemma-bridge-flow-attained] 取达到最大流 $\operatorname{QMaxFlow}(a, b, c, d)$ 的矩阵对 $(M, N)$。一方面，矩阵 $\operatorname{flow}(M, N)$ 的维数为 $(ad)\times (bc)$，矩阵的秩不超过其行数 $ad$ 且不超过其列数 $bc$，故 $\operatorname{rank}(\operatorname{flow}(M, N)) \le \min(ad, bc)$（对应源码中的 `flow_rank_le_outer`）。另一方面，源码通过显式矩阵因式分解 $\operatorname{flow}(M, N) = \operatorname{cutLeft}(N) \cdot \operatorname{cutRight}(M)$（`flow_factor`）将桥流拆成经过中间指标集 $\operatorname{Fin} 3 \times (\operatorname{Fin} a \times \operatorname{Fin} c)$（维数恰为 $3ac$）的两个矩阵乘积，从而由乘积秩不等式得 $\operatorname{rank}(\operatorname{flow}(M, N)) \le 3ac$（对应源码中的 `flow_rank_le_inner`）。两项上界合并即得 $\operatorname{QMaxFlow}(a, b, c, d) \le \operatorname{QMinCut}(a, b, c, d) = \min(3ac, \min(ad, bc))$。完整证明由 Lean 内核检查。
:::

必须明确的是：[@prop-bridge-flow-cut-bound] 中的 $\operatorname{QMinCut}(a, b, c, d)$ 是纯粹的**有限维矩阵秩上界**，而不是连续弯曲时空中的微分几何面积。为了直观看到三路克罗内克积（各自秩不超过 $ac = 4$，具体秩分别为 $4, 1, 1$）如何协同撑满边界割容量 $\min(ad, bc) = 6$，让我们亲手构造一个 $a = c = 2, b = d = 3$ 的满秩算例。

::: {.example #ex-bridge-two-three title="a = c = 2、b = d = 3 时六阶满秩桥流的手算构造"}
取维数参数 $a = c = 2$，$b = d = 3$。首先核对二次锥不等式：

$$
a^2 + b^2 = c^2 + d^2 = 2^2 + 3^2 = 13 \le 3 \cdot 2 \cdot 3 = 18.
$$

此时三道候选割的容量分别为 $3ac = 12$、$ad = 6$、$bc = 6$，最小割容量为 $\operatorname{QMinCut}(2, 3, 2, 3) = \min(12, \min(6, 6)) = 6$。虽然单路张量积 $M_r \otimes N_r$ 的秩至多只有 $ac = 2 \times 2 = 4 < 6$，但把三路（$r = 0, 1, 2$）叠加起来，就能恰好拼出一张满秩的 $6\times 6$ 置换矩阵！显式取如下三对矩阵：

$$
\begin{aligned}
M_0 &= \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}, \qquad
&N_0 &= \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}, \\
M_1 &= \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}, \qquad
&N_1 &= \begin{pmatrix} 0 & 0 \\ 0 & 0 \\ 1 & 0 \end{pmatrix}, \\
M_2 &= \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad
&N_2 &= \begin{pmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 1 \end{pmatrix}.
\end{aligned}
$$

让我们直接核对三项克罗内克积之和 $\operatorname{flow}(M, N) = M_0 \otimes N_0 + M_1 \otimes N_1 + M_2 \otimes N_2$ 的作用：

- $M_0 \otimes N_0$ 将输入子空间 $\{0, 1\} \times \{0, 1\}$（共 $4$ 个基向量）恒等映射到输出行 $\{0, 1\} \times \{0, 1\}$，贡献秩 $4$；
- $M_1 \otimes N_1$ 仅在列指标 $(2, 0)$、行指标 $(0, 2)$ 处取 $1$，单独补上第 $5$ 个独立基方向；
- $M_2 \otimes N_2$ 仅在列指标 $(2, 1)$、行指标 $(1, 2)$ 处取 $1$，单独补上第 $6$ 个独立基方向。

将列指标 $\operatorname{Fin} 3 \times \operatorname{Fin} 2$ 与行指标 $\operatorname{Fin} 2 \times \operatorname{Fin} 3$ 的六个基配对逐一列出，即可一眼看清这三路桥通道是如何做到“零重叠、全覆盖”的：

| 通道指标 $r \in \operatorname{Fin} 3$ | 输入列指标 $(j, l) \in \operatorname{Fin} 3 \times \operatorname{Fin} 2$ | 输出行指标 $(i, k) \in \operatorname{Fin} 2 \times \operatorname{Fin} 3$ | 对应非零矩阵元 $(M_r)_{i,j}(N_r)_{k,l}$ |
| :---: | :---: | :---: | :---: |
| $r = 0$ | $(0, 0),\; (0, 1),\; (1, 0),\; (1, 1)$ | $(0, 0),\; (0, 1),\; (1, 0),\; (1, 1)$ | $(M_0)_{i,i}(N_0)_{k,k} = 1 \cdot 1 = 1$ |
| $r = 1$ | $(2, 0)$ | $(0, 2)$ | $(M_1)_{0,2}(N_1)_{2,0} = 1 \cdot 1 = 1$ |
| $r = 2$ | $(2, 1)$ | $(1, 2)$ | $(M_2)_{1,2}(N_2)_{2,1} = 1 \cdot 1 = 1$ |

三项之和共有 $6$ 个互不同行、互不同列的非零元 $1$，构成一个标准的 $6\times 6$ 置换矩阵，故 $\operatorname{rank}(\operatorname{flow}(M, N)) = 6 = \operatorname{QMinCut}(2, 3, 2, 3)$，结合 [@prop-bridge-flow-cut-bound] 当场证实 $\operatorname{QMaxFlow}(2, 3, 2, 3) = 6$！
:::

::: {.figure src="ch19-permutation"}
**三条桥合起来正好铺满一张 $6 \times 6$ 置换矩阵。** 青色的格是 $\operatorname{flow}(M, N)$ 的非零元，格里的数是放下它的桥 $r$：桥 $0$ 铺满左上的 $4$ 格，桥 $1$、桥 $2$ 各补 $1$ 格；六格互不同行、互不同列，秩为 $6$（[@ex-bridge-two-three]）。
:::

把三道割、上界与这张置换的拼法连起来看，就是下面这部短片；锥域内最大流等于最小割，要到 19.4 节才证明。

::: {.film src="min-cut-bridge"}
**最窄的腰（2 分 29 秒）。** 一条进来六道、中间十二道、出去六道的路上，能并排开过去的车始终只有六辆：这是比方，不是证明，而且张量网络的容量是各腿维数相乘，不是相加。宽度三桥图画成一束束线：腿 $a$、$d$ 出，腿 $b$、$c$ 进，三座青色的桥连着 $M$ 与 $N$。取 $(a, b, c, d) = (2, 3, 2, 3)$，品红虚线切过出口与入口，容量都是 $6$；灰色斜虚线切过腿 $a$、三座桥与腿 $c$，容量 $3ac = 12$；最小割为 $6$。对一切自然数 $a, b, c, d$，最大流不超过最小割（[@prop-bridge-flow-cut-bound]）。六个输入随后沿桥 $0$ 直走四路，桥 $1$、桥 $2$ 各送一路，竖直落到六个不同的输出，秩为 $6$（[@ex-bridge-two-three]）；在 $0 < a \le b$、$0 < c \le d$ 且 $a^2 + b^2 \le 3ab$、$c^2 + d^2 \le 3cd$ 时，最大流等于最小割，且都等于 $\min(ad, bc)$（[@thm-bridge-quantum-maxflow-mincut]），这里 $4 + 9 = 13 \le 18$；紫色格言只说锥内的这张图。片尾写明边界：锥外定理不断言相等，$(1, 5, 1, 5)$ 的最小割是容量为 $3$ 的桥割；秩不决定各路信号分得是否均匀；定理只讲这一张三座桥的小图，在一般张量网络里最大流可能小于最小割（文献结果，见 19.1 节）；Ryu–Takayanagi 公式是文献结果，片中没有推出它。片中数字都是屏幕上的计算。
:::

上面的六阶置换矩阵还满足一个比满秩更精确的等式：它的每一列都是不同的标准基向量，故 $F^*F=I_6$。把右侧因子的输入、输出维数写成 $c=2q$、$d=3q$，同一构造可以延伸到全部允许的左侧维数。关键是把每个输入坐标放到唯一的输出坐标，并保证不同输入不会相撞。

::: {.theorem #thm-bridge-native-saturation-iff title="原生三项张量和的精确列 Gram 饱和条件" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeSaturation.native_saturation_iff"}
对任意自然数 $a,b,q\in\mathbb N$，若 $q>0$，则存在复矩阵族

$$
\begin{aligned}
M_r&\in M_{a\times b}(\mathbb C),\\
N_r&\in M_{3q\times2q}(\mathbb C)
\qquad(r=0,1,2),
\end{aligned}
$$

使其张量和满足

$$
\begin{aligned}
F&=\sum_{r=0}^2M_r\otimes N_r,\\
F^*F&=I_{2bq},
\end{aligned}
$$

当且仅当 $2b\le3a$。这里 $F^*$ 是共轭转置，$F$ 的行指标为 $\operatorname{Fin}a\times\operatorname{Fin}(3q)$，列指标为 $\operatorname{Fin}b\times\operatorname{Fin}(2q)$，而 $I_{2bq}$ 是该列指标集上的单位矩阵。
:::

::: {.proof #pf-bridge-native-saturation-iff}
必要性由乘积秩界 $2bq = \operatorname{rank}(F^*F) \le \operatorname{rank}F \le 3aq$ 在 $q > 0$ 时直接给出 $2b \le 3a$。充分性把 $2bq$ 个输入标准基按三段互不相交的坐标路由（$j < a$ 走第 $0$ 路，$j \ge a$ 再按 $k < q$ 与 $k \ge q$ 分入第 $1, 2$ 路的偶、奇行槽）单射映到不同输出基向量，使交叉项为零、对角投影恰好分划全部输入坐标，从而 $F^*F = I_{2bq}$（含 $a = 0$ 或 $b = 0$ 的退化情形）。完整证明由 Lean 内核检查。
:::

取 $a=2$、$b=3$、$q=1$，这六张切片就是 [@ex-bridge-two-three] 中列出的矩阵：前四个输入基向量保持其坐标，另外两个按

$$
\begin{aligned}
(2,0)&\longmapsto(0,2),\\
(2,1)&\longmapsto(1,2)
\end{aligned}
$$

补齐六个输出基向量。[@thm-bridge-native-saturation-iff] 因而是该置换例子在 $c=2q$、$d=3q$ 这一族中的全参数延伸；一般情形只需占据不同的输出坐标，不要求铺满全部输出。

在 $a<b$ 且 $2b\le3a$ 的区间，这族构造取到 $3c=6q=2d$，其中 $c=2q$、$d=3q$。后文的 [@thm-bridge-native-three-rectangular-bound] 将证明 $3c\le2d$ 对任何左侧缩维的三项正标量列 Gram 都是必要的。

右侧的两段其实不必等长。把 $c$ 个输入坐标分成长度为 $\lfloor c/2\rfloor$ 与 $\lceil c/2\rceil$ 的两段，让它们分别使用左侧的偶数槽与奇数槽，就能沿用同一套路由。因此，$c$ 为偶数、$d$ 恰好等于 $3c/2$ 都不是这一存在性构造所必需的限制；右侧只需容纳原来的 $c$ 行和长度为 $\lceil c/2\rceil$ 的余带。

::: {.theorem #thm-bridge-native-scalar-gram-exists title="第一区域内原生三项张量和的正标量列 Gram 存在性" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeScalarGram.native_scalar_gram_exists"}
对任意自然数 $a,b,c,d\in\mathbb N$，若

$$
2b\le3a,\qquad3c\le2d,
$$

则对每个满足 $\lambda>0$ 的实数 $\lambda$，存在复矩阵族

$$
\begin{aligned}
M&:\operatorname{Fin}3\longrightarrow M_{a\times b}(\mathbb C),\\
N&:\operatorname{Fin}3\longrightarrow M_{d\times c}(\mathbb C),
\end{aligned}
$$

使原始张量和满足

$$
\begin{aligned}
F&=\sum_{r=0}^2M_r\otimes N_r,\\
F^*F&=\lambda I_{bc}.
\end{aligned}
$$

这里 $F^*$ 是共轭转置，$F$ 的行指标为 $\operatorname{Fin}a\times\operatorname{Fin}d$，列指标为 $\operatorname{Fin}b\times\operatorname{Fin}c$；$I_{bc}$ 是该列指标集上的单位矩阵，实数 $\lambda$ 经自然嵌入视为复标量。不要求 $a<b$、$c$ 的奇偶性、$d$ 取某个精确值、因子线性无关或任何维数严格为正。
:::

::: {.proof #pf-bridge-native-scalar-gram-exists}
沿用上一构造的三段单射坐标路由，将右侧 $c$ 个输入坐标拆为长 $q = \lfloor c/2\rfloor$ 与 $c - q = \lceil c/2\rceil$ 的两段，$3c \le 2d$ 恰保证右侧余带至少有 $\lceil c/2\rceil$ 行可容纳较长一段；先得列 Gram 为 $I_{bc}$ 的三项张量和，再将左侧三张切片同乘实标量 $\sqrt{\lambda}$ 即得 $F^*F = \lambda I_{bc}$（含零维与 $c = 1$ 的边界情形）。完整证明由 Lean 内核检查。
:::

::: {.example #ex-bridge-native-scalar-gram-odd title="奇数右输入维数的九列路由"}
取

$$
(a,b,c,d,\lambda)=(2,3,3,5,2).
$$

此时 $2b=6=3a$、$3c=9\le10=2d$，$q=1$，两段右侧输入的长度分别为 $1$ 和 $2$。原始左因子是三张 $2\times3$ 矩阵：

$$
\begin{aligned}
M_0&=\sqrt2\begin{pmatrix}1&0&0\\0&1&0\end{pmatrix},\\
M_1&=\sqrt2\begin{pmatrix}0&0&1\\0&0&0\end{pmatrix},\\
M_2&=\sqrt2\begin{pmatrix}0&0&0\\0&0&1\end{pmatrix}.
\end{aligned}
$$

原始右因子都是 $5\times3$ 矩阵。$N_0$ 的非零元为 $(N_0)_{00}=(N_0)_{11}=(N_0)_{22}=1$；$N_1$ 只有 $(N_1)_{30}=1$；$N_2$ 只有 $(N_2)_{31}=(N_2)_{42}=1$，其余元素均为零。由此 $F=\sum_{r=0}^2M_r\otimes N_r$ 有 $10$ 行、$9$ 列。前六列 $(j,k)$（$j=0,1$，$k=0,1,2$）分别等于 $\sqrt2\,U_{j,k}$；其余三列为

$$
\begin{aligned}
F E_{2,0}&=\sqrt2\,U_{0,3},\\
F E_{2,1}&=\sqrt2\,U_{1,3},\\
F E_{2,2}&=\sqrt2\,U_{1,4}.
\end{aligned}
$$

九个输出坐标互异，只有输出坐标 $(0,4)$ 未被占据。因此每列范数平方为 $2$，任意两列内积为零，直接得到 $F^*F=2I_9$。这说明右侧两段不等长时，原始三项因子仍能给出精确的标量列 Gram。
:::

上面的三项坐标路由在 $2b\le3a$ 与 $3c\le2d$ 时给出所需的列 Gram。对于具有正标量列 Gram 的任意三对因子，只要左侧缩维，右侧就必须满足这条界。

::: {.theorem #thm-bridge-native-three-rectangular-bound title="宽度三桥接的矩形维数界" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeThreeRectangularBound.native_three_rectangular_bound"}
设 $a,b,c,d\in\mathbb N$，取任意复矩阵 $M_r\in M_{a\times b}(\mathbb C)$、$N_r\in M_{d\times c}(\mathbb C)$（$r=0,1,2$），令 $F=\sum_{r=0}^{2} M_r\otimes N_r$。若 $\lambda>0$ 为实数，且 $F^*F=\lambda I_{bc}$、$a<b$，则 $3c\le2d$。
:::

::: {.proof #pf-bridge-native-three-rectangular-bound}
略去平凡的 $c = 0$ 后，将 $F/\sqrt{\lambda}$ 写成最短张量和（项数 $m \le 3$），使两侧因子均线性无关，并按右因子 Hilbert–Schmidt 内积白化，令左叠映射 $Sx = (X_rx)_r$ 成为等距映射（$b \le ma$，排除 $m \le 1$）。展开等距条件可见各右输入残差系数矩阵的厄米部分均落入压缩核 $\Phi(T) = S^*(T\otimes I_a)S = 0$，且 $a < b$ 排除核中出现半定或可逆不定厄米矩阵。于是 $m = 2$ 时核为零、直接给出 $2c \le d$；$m = 3$ 时由[系数核几何定理](lean:D5/S3/Quantum/Algebra/CompressionKernel/NativeThreeKernelGeometry.native_three_compression_kernel_geometry)分两种情形——存在共同核向量 $v$ 时在 $Z = \sum_s v_s Y_s$ 的正交补上叠出单射得 $c \le 2(d - c)$，存在共同二维中性平面 $L$ 时直接得 $2c \le d$——两者均推出 $3c \le 2d$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-bridge-native-scalar-gram-iff title="宽度三正标量列 Gram 的全维数充要分类" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeScalarGramClassification.native_scalar_gram_iff"}
对任意 $a,b,c,d\in\mathbb N$ 和实数 $\lambda>0$，存在复矩阵 $M_r\in M_{a\times b}(\mathbb C)$、$N_r\in M_{d\times c}(\mathbb C)$（$r=0,1,2$），使 $F=\sum_{r=0}^{2} M_r\otimes N_r$ 满足 $F^*F=\lambda I_{bc}$，当且仅当下列至少一项成立。

1. $b=0$ 或 $c=0$。
2. $b\le a$ 且 $c\le d$。
3. $a<b$，且下列三行中至少一行的全部不等式成立。

   $$
   \begin{aligned}
   2b &\le 3a, & 3c &\le 2d,\\
   3a &< 2b,\quad b\le2a, & 2c &\le d,\\
   2a &< b\le3a, & 3c &\le d.
   \end{aligned}
   $$

4. $d<c$，且下列三行中至少一行的全部不等式成立。

   $$
   \begin{aligned}
   2c &\le 3d, & 3b &\le 2a,\\
   3d &< 2c,\quad c\le2d, & 2b &\le a,\\
   2d &< c\le3d, & 3b &\le a.
   \end{aligned}
   $$

在 $0<b$ 且 $0<c$ 时，$a=0$ 或 $d=0$ 均排除实现。此时 $b>3a$ 或 $c>3d$ 也排除实现。
:::

::: {.proof #pf-bridge-native-scalar-gram-iff}
零维与双侧可嵌入（$b \le a, c \le d$）情形直接成立。当 $a < b$ 时，左叠映射单射要求 $b \le 3a$，三段区间上的必要界依次由 [@thm-bridge-native-three-rectangular-bound]、[@thm-bridge-native-rectangular-bound] 与 [@thm-bridge-scalar-gram-obstruction] 给出；充分性第一段由 [@thm-bridge-native-scalar-gram-exists] 实现，其余各段按 $k \in \{1, 2, 3\}$ 块互斥右输出坐标嵌入再乘 $\sqrt{\lambda}$ 即可。由左右张量因子酉置换对称性，把维数换成 $(d, c, b, a)$ 即得 $d < c$ 的全部等价条件。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-bridge-native-four-staircase title="宽度四正标量列 Gram 的阶梯构造与大比例充要分类" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourStaircase.staircase_sufficient, D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourStaircase.native_four_scalar_gram_iff, D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourStaircase.native_four_scalar_gram_swap_iff, D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourStaircase.pure_rank_two_kernel_bound, D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourStaircase.exact_width_four_at_three_four"}
对任意 $a,b,c,d\in\mathbb N$ 和实数 $\lambda>0$，记 $G_4(a,b,c,d;\lambda)$ 为如下命题：存在 $X_r\in M_{a\times b}(\mathbb C)$、$Y_r\in M_{d\times c}(\mathbb C)$（$r=0,1,2,3$），使 $F=\sum_{r=0}^3 X_r\otimes Y_r$ 满足 $F^*F=\lambda I_{bc}$。

**八级阶梯充分条件。** 记 $\mathcal S(a,b,c,d)$ 表示下列八行中至少一行的全部不等式成立。

$$
\begin{aligned}
b &\le a, & c &\le d,\\
a &< b,\quad 3b\le4a, & 4c &\le3d,\\
4a &< 3b,\quad 2b\le3a, & 3c &\le2d,\\
3a &< 2b,\quad 3b\le5a, & 5c &\le3d,\\
5a &< 3b,\quad b\le2a, & 2c &\le d,\\
2a &< b,\quad 2b\le5a, & 5c &\le2d,\\
5a &< 2b,\quad b\le3a, & 3c &\le d,\\
3a &< b,\quad b\le4a, & 4c &\le d.
\end{aligned}
$$

若 $b=0$、$c=0$、$\mathcal S(a,b,c,d)$ 或 $\mathcal S(d,c,b,a)$ 中至少一项成立，则 $G_4(a,b,c,d;\lambda)$ 成立。

**大比例充要分类。** 若 $0<c$ 且 $2a<b$，则 $G_4(a,b,c,d;\lambda)$ 成立当且仅当下列条件成立。

$$
\begin{aligned}
&(2a<b\land 2b\le5a\land 5c\le2d)\\
{}\lor{}&(5a<2b\land b\le3a\land 3c\le d)\\
{}\lor{}&(3a<b\land b\le4a\land 4c\le d).
\end{aligned}
$$

若 $0<b$ 且 $2d<c$，则 $G_4(a,b,c,d;\lambda)$ 成立当且仅当下列条件成立。

$$
\begin{aligned}
&(2d<c\land 2c\le5d\land 5b\le2a)\\
{}\lor{}&(5d<2c\land c\le3d\land 3b\le a)\\
{}\lor{}&(3d<c\land c\le4d\land 4b\le a).
\end{aligned}
$$

两条等价都允许 $a$ 或 $d$ 为零。

**纯秩二核的必要界。** 对上述尺寸的任意四对因子，令 $Sx=(X_rx)_r$，并对 $T\in M_4(\mathbb C)$ 定义 $\Phi(T)=S^*(T\otimes I_a)S$。若 $a<b$、左因子线性无关、$F^*F=I_{bc}$、$\sum_r X_r^*X_r=I_b$，且每个满足 $\Phi(T)=0$ 的非零厄米矩阵 $T$ 的秩均为 $2$，则 $4c\le3d$。

**精确最小宽度。** 在 $(3,4,3,4)$，对每个 $\lambda>0$，四项可实现 $F^*F=\lambda I_{bc}$，而三项不可实现。更短的和可补零成为三项和，故最小宽度为四。
:::

::: {.proof #pf-bridge-native-four-staircase}
八级阶梯充分性把输入网格划分为至多四个矩形，按 $k \in \{1,2,3,4\}$ 整块及 $4/3$、$3/2$、$5/3$、$5/2$ 四档余带切割分别平移至输出网格内互不相交的矩形，补零并按 $\sqrt{\lambda}$ 缩放即得；交换张量因子覆盖对称情形。大比例必要性先由左叠映射单射得 $b \le 4a$，若因子线性相关则归约至三项并用 [@thm-bridge-scalar-gram-obstruction]；若线性无关，白化右因子后由[厄米秩界](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourKernel.hermitian_rank_bound)知 $2a < b$ 时厄米压缩核元素秩至多为 $2$（$3a < b$ 时核为零），再依[系数核几何定理](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourKernel.coefficient_geometry)的零核、共同三维中性子空间或共同核向量三支归约（后者限制到 $\ker U$ 降回三项并调用 [@thm-bridge-native-three-rectangular-bound] 与 [@thm-bridge-native-rectangular-bound]）锁死全部临界不等式，并同样给出纯秩二核的 $4c \le 3d$ 界。在 $(3,4,3,4)$ 上，$4/3$ 级阶梯给出四项实现，而三项必要界要求 $9 \le 8$，故精确最小宽度为四。完整证明由 Lean 内核检查。
:::

纯秩二只是压缩核的一种情形。还可以从整个核的矩阵结构，或从核内单个秩三矩阵，分别推出右侧维数的限制。

::: {.theorem #thm-bridge-native-four-clifford-rank-three title="宽度四的 Pauli–Clifford 压缩核与秩三压缩核维数界" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourCliffordRankThree.clifford_kernel_four_bound, D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourRankThree.rank_three_small_defect_four_bound"}
设 $a,b,c,d\in\mathbb N$ 且 $a<b$。任取 $X\colon\operatorname{Fin}4\to M_{a\times b}(\mathbb C)$、$Y\colon\operatorname{Fin}4\to M_{d\times c}(\mathbb C)$ 和实数 $\lambda>0$，使 $F=\sum_{i=0}^3 X_i\otimes Y_i$ 满足 $F^*F=\lambda I_{bc}$。对厄米矩阵 $T\in M_4(\mathbb C)$，记 $\operatorname{compression}(X,T)=\sum_{i,j=0}^3 T_{ij}X_i^*X_j$。

1. **Pauli–Clifford 压缩核。** 若存在 $P\in\operatorname{GL}_4(\mathbb C)$，使每个满足 $\operatorname{compression}(X,T)=0$ 的厄米矩阵 $T$ 经合同变换所得的 $P^*TP$ 都属于

   $$
   \operatorname{span}_{\mathbb R}\{\sigma_x\otimes I_2,\ \sigma_y\otimes I_2,\ \sigma_z\otimes\sigma_x,\ \sigma_z\otimes\sigma_y,\ \sigma_z\otimes\sigma_z\},
   $$

   则 $4c\le3d$。这里 $\sigma_x,\sigma_y,\sigma_z$ 为 Pauli 矩阵，这五个张量积正是 [pauliClifford](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourCliffordRankThree.pauliClifford)。
2. **秩三厄米压缩核元。** 若存在厄米矩阵 $T$，使 $\operatorname{compression}(X,T)=0$ 且 $\operatorname{rank}T=3$，则 $6c\le5d$。若还满足行亏量条件 $ad-bc<2c-d$，则 $4c\le3d$。这里的减法均为自然数减法，负差截为零。
:::

::: {.proof #pf-bridge-native-four-clifford-rank-three}
$c = 0$ 平凡，右因子线性相关时归约至三项并由 [@thm-bridge-native-three-rectangular-bound] 得 $3c \le 2d$。第 1 项在合同变换后的 Pauli–Clifford 块结构下对角化两对 $2\times 2$ 块，利用相反对角偏差在较小的配对 Gram 和 $M + N$ 中抵消给出秩和下界 $\ge c$，无论对角系数是否有严格差距均可压出 $4c \le 3d$（无差距时更得 $2c \le d$）。第 2 项对角化秩三核元析出一个与三项组合 $V$ 正交的右等距因子 $J = Y_3$，限制到 $\ker V$ 降回三项即得 $6c \le 5d$；在 $ad - bc < 2c - d$ 下进一步利用行亏投影压缩迫使与 $J$ 配对的左因子满行秩，从而排除 $4c > 3d$。完整证明由 Lean 内核检查。
:::

在 $(4,5,4,5)$、$(5,6,4,5)$ 和 $(5,6,5,6)$，行亏量 $ad-bc$ 分别为 $0,1,0$，低于各自的阈值 $2c-d=3,3,4$，而三组尺寸都满足 $4c>3d$。因此第 2 项逐一排除了含秩三厄米矩阵的压缩核，第 1 项也排除了可合同嵌入 Pauli–Clifford 张成空间的压缩核。秩二与秩四混合的厄米压缩核、小比例区间 $a<b\le2a$ 的一般必要条件，以及这三组尺寸的四项实现问题仍然开放。

对 $k\ge1$，族 $(2k,5k,2k,5k)$ 落在左侧缩维的第三区间，但 $3c=6k>d=5k$，故宽度三下的精确平坦谱无法达到。对这族维数，归一化列 Gram 的熵与最大值之间还有一个与 $k$ 无关的下界。

**宽度三桥接的一致平坦谱熵隙（手工推导）。** 设 $k\ge1$ 为整数，$(a,b,c,d)=(2k,5k,2k,5k)$，$D=bc=10k^2$，$F=\sum_{r=1}^3 M_r\otimes N_r\ne0$。归一化 $\rho_{BC}=F^*F/\operatorname{Tr}(F^*F)$，记 $G=D\rho_{BC}$ 与 $\eta=\|G-I_D\|_1/D$，其中 $\|\cdot\|_1$ 是迹范数。若至多用 $2$ 项，则 $\operatorname{rank}F\le 2ac=8k^2$，故 $G-I_D$ 的负部迹至少为 $2k^2$。由于该矩阵无迹，$\eta\ge 2/5$。

否则取最短的三项表示。右因子线性无关，可改变基并把逆变换吸收到左因子，使 $\operatorname{Tr}(N_r^*N_s)=c\delta_{rs}$。缩放 $F$ 使 $G=F^*F$，设 $Sx=(M_rx)_{r=1}^3$、$B=S^*S=c^{-1}\operatorname{Tr}_C G$ 和 $T=(N_r^*N_s)_{r,s=1}^3-I_{3c}$。右因子拼接矩阵至多有 $d$ 个独立行，其 Gram 矩阵有迹 $3c$，因此 $\|T\|_1\ge2(3c-d)=2k$。偏迹对厄米矩阵收缩迹范数，因为其对偶 $X\mapsto X\otimes I_c$ 保持算子范数，所以 $\|B-I_b\|_1\le b\eta$。又 $\operatorname{Tr}B=b$，故 $B$ 小于 $1/2$ 的特征值至多有 $b\eta$ 个。记其余特征空间为 $E$。当 $\eta\ge1/5$ 时结论已成立。否则令 $J=(B|_E)^{-1/2}$ 与 $W=S|_EJ$，则 $W$ 等距且 $\|J\|\le\sqrt2$。用 $J\otimes I_c$ 压缩并共轭 $G-B\otimes I_c$，所得算子迹范数至多为 $2\|G-B\otimes I_c\|_1\le4D\eta$。

对每个单位向量 $z\in\mathbb C^3$，$W(E)\cap(z\otimes\mathbb C^a)$ 的维数至少为 $\dim E-2a\ge k(1-5\eta)$。限制到该交空间的原像，上述算子是重复块 $I\otimes Q(z)$，其中 $Q(z)=\sum_{r,s}\bar z_rz_s T_{rs}$。令 $\widetilde F=F\rvert_{E\otimes\mathbb C^c}(J\otimes I_c)$，则限制到上述原像之前的算子为 $\widetilde F^*\widetilde F-I_E\otimes I_c$。当 $Wx=z\otimes u$ 时，$\widetilde F(x\otimes y)=u\otimes\sum_r z_rN_ry$，得到该重复块。因此 $\|Q(z)\|_1\le L=4D\eta/[k(1-5\eta)]$。取 $z=e_r$ 给出对角块界 $L$。取 $(e_r\pm e_s)/\sqrt2$ 与 $(e_r\pm i e_s)/\sqrt2$，分别相减并合并，给出非对角块界 $2L$。三块对角加六块非对角，得到

$$
\begin{aligned}
2k &\le\|T\|_1\le15L=\frac{600k\eta}{1-5\eta},\\
\eta &\ge\frac1{305}.
\end{aligned}
$$

对 $\rho_{BC}$ 的本征值与均匀分布应用 Pinsker 不等式，以自然对数计，有 $\log D-S(\rho_{BC})\ge\eta^2/2\ge 1/186050$。在 $(2k,5k,2k,5k)$ 上，两个方形 Gram 矩阵 $F^*F$ 与 $FF^*$ 同为 $D$ 阶，非零谱相同，故两侧归一化态均有此熵隙。见论文二附录 *Tensor-network results used for cap entropies* 中的 *Uniform entropy gap for width-three bridges*。一般维数下，若宽度三的流 $F\ne0$ 且 $q=\operatorname{QMinCut}(a,b,c,d)<D=bc$，则 $1\le R=\operatorname{rank}F\le q$。设 $p_i$ 为 $\rho_{BC}$ 的非零本征值，由 Cauchy–Schwarz 不等式得 $\sum_i p_i^2\ge1/R\ge1/q$，故

$$
\lVert D\rho_{BC}-I_D\rVert_{\mathrm F}^2 =D^2\sum_i p_i^2-D\ge\frac{D(D-q)}{q}.
$$

支撑上的均匀分布使熵最大，故 $\log D-S(\rho_{BC})\ge\log(D/q)$。两条只依赖秩的界均在 $R=q$ 且非零谱均匀时取等。
