# 双侧原胞寄存器的观测设置

[八槽双侧寄存器](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-bilateral-register)给出准备态和输运。本页比较不同读数设置能够区分哪些状态，以及它们对有限精度的要求。

## 寄存器读数与谱相位设置

<a id="mirror-arc-qomega-eight-right-records"></a>

**行观察者须做几种实验才能预报全部右素数单项式的结果？** `MODEL / ARGUED` 在[六素数双侧系数表](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-bilateral-register)上，取非零实 $8\times8$ 表 $X$，以 $x_j$ 表示其第 $j$ 列，$j$ 用三个位标记。令 $C_j=x_jx_j^\top/\operatorname{Tr}(XX^\top)$。右侧每个素数 $p\in\{7,11,13\}$ 采用成功分支 $B_p/p$。对固定子集 $T$ 将其中的滤波各做一次，记录成功频率及成功样本的行密度矩阵，两者之积为

$$
M_T=\sum_j W_{Tj}C_j,\qquad W_{Tj}=\prod_{p\in T}p^{2(j_p-1)} .
$$

空集给出未滤波的行边缘态。每个生成元的平方是标量，故任意重复滤波的成功矩阵由其奇偶子集与已知标量给出。八个设置足以解出八个 $C_j$。系数矩阵是三张 $\bigl(\begin{smallmatrix}1&1\\p^{-2}&1\end{smallmatrix}\bigr)$ 的张量积，逆矩阵的最大绝对行和为 $\prod_p2p^2/(p^2-1)=143143/17280$。这是逐个矩阵元反演在任意加性报告误差下的最大范数放大倍数。原始统计误差若另有约束，需在该约束上再求界。

对于预先选定的单项式设置，即使只考虑整振幅且秩为二的纯制备，最坏情形也确实需要八种。设省略子集 $S$，在列 $j$ 写入振幅 $b_j=\prod_{p\notin S,\ j_p=0}p$。第一张表按 $j$ 中一位的个数的奇偶性将此列放入行 $0$ 或 $1$，第二张表交换两行，其余行填零。两者迹归一化的分母相同。偶数行概率的未归一化差正比于 $\sum_j(-1)^{|j|}b_j^2W_{Tj}$，其中 $|j|$ 为一位的个数。按三位因式分解，$T\ne S$ 时至少一个因子为零，因此七种设置的完整成功矩阵都逐项相同。即使在省略的 $S$ 上，两者的总成功概率也相同；条件于成功，偶数行的概率差的绝对值却为 $\prod_p(p^2-1)/(p^2+1)=24192/25925$。这一区别来自被丢掉的行列关联。

<a id="mirror-arc-qomega-two-full-rank-readings"></a>

**满秩原胞为何只需两次行态层析便能预报八种滤波？** `MODEL / ARGUED` 在[固定八种单项式设置](#mirror-arc-qomega-eight-right-records)中另加一项制备条件：同一纯制备的实系数表 $X$ 可逆，两次均取得完整、精确的条件行密度矩阵。第一次测空设置 $\rho_0=XX^\top/N$，$N=\operatorname{Tr}(XX^\top)$。第二次将三个右素数都滤过一次，测成功样本的行态 $\rho_*=XDX^\top/N_*$，$D=\operatorname{diag}(d_j)$，$d_j=\prod_p p^{2j_p}$，$N_*=\operatorname{Tr}(XDX^\top)$。归一化已消去滤波器共同的标量。考察

$$
A=\rho_*\rho_0^{-1}=(N/N_*)XDX^{-1}.
$$

素数唯一分解使 $d_j$ 两两不同，最小值为 $1$，故 $A$ 的最小特征值 $\lambda$ 直接给出 $N/N_*$。令 $A'=A/\lambda$。第 $j$ 个地址的谱投影为 $P_j=\prod_{k\ne j}(A'-d_kI)/(d_j-d_k)$。这一投影在原行基中未必对称，但代回相似变换得到 $P_j\rho_0=x_jx_j^\top/N=C_j$。因此任意滤波的成功频率与条件行态均可从两张归一化矩阵预报。二者的设置数是实验种类数，每次行态层析本身需要多份同样的制备。

单个固定单项式设置 $T$ 在满秩类中仍有歧义。令 $D_T=\operatorname{diag}(\prod_{p\in T}p^{2j_p})$。对非空 $T$ 取 $X=D_T^{-1/2}$ 与 $X'=UD_T^{-1/2}$，其中 $U$ 交换一对不同 $D_T$ 权重的行。两次 $T$ 设置得到同一 $I/8$ 与同一成功率，空设置的行分布不同。对空设置本身，取 $I$ 和交换相邻行的置换矩阵，再用右素数 $7$ 即有不同读数。这些表都可用公共分母化为整振幅。因此在此有限设置族、满秩纯制备和精确层析的条件下，两种设置已达最小值。接近奇异时还要核算层析噪声经 $\rho_0^{-1}$ 和谱投影后的误差。

<a id="mirror-arc-qomega-uniform-half-gate"></a>

对自对偶读数 $\kappa^*=1/2$，可以问同一个可逆有理矩阵能否把每一条非零有理射线都送到平方重叠恰为一半的射线？

::: {.theorem #thm-ou-rational-half-fidelity-law title="所有有理输入上半保真度的门" lean="D5/S3/Geometry/Orthogonality/RationalHalfFidelity.characterization"}
在有限非空的有理坐标空间中使用通常点积，选一个坐标 $o$。对有理方阵 $A$ 定义 $r_A(x)=(x\cdot Ax,\|Ax\|^2)$，以 $H_A(x)$ 表示 $2(x\cdot Ax)^2=\|x\|^2\|Ax\|^2$。有以下四个结论。

1. 对可逆的 $A$，所有有理 $x$ 均满足 $H_A(x)$，当且仅当存在 $\lambda\in\mathbb Q\setminus\{0\}$ 和有理矩阵 $J$，使 $A=\lambda(I+J)$、$J^\top=-J$、$J^2=-I$。
2. 给坐标任选一个全序，记 $\ell=A_{oo}$。对任意 $A$，在各 $e_i$ 及所有 $e_i+t e_j$（$i<j$，$t\in\{1,-1,2\}$）上均满足 $H_A$，当且仅当下列三式同时成立。此时有 $A+A^\top=2\ell I$，$A^\top A=2\ell^2 I$，并且对每个有理 $x$ 都有 $r_A(x)=(\ell\|x\|^2,2\ell^2\|x\|^2)$。
3. 若可逆的 $A$ 对所有有理输入满足 $H_A$，则每个有理 $x$ 都满足 $x\cdot A^2x=0$，并有 $A^4=-4(A_{oo})^4 I$。
4. 存在一个对所有有理输入满足 $H_A$ 的可逆有理矩阵，当且仅当维数为偶数。
:::

::: proof
每个坐标轴的测试先把该列的平方范数与对应对角元联系起来。每个坐标平面上的三个斜率再将 $A$ 的两个相应对角元固定为同一值，并消去对称部分和列内积矩阵的非对角项。这给出第二项的三式。可逆性保证 $\ell\ne0$，于是 $J=A/\ell-I$ 为反对称矩阵且 $J^2=-I$。反向代入即给出所有输入的等式。两次作用得到 $A^2=2\ell^2J$，故输入与两步输出正交，再平方得到四次幂。奇数维反对称矩阵的行列式为零，偶数维则可用平面四分之一圈旋转作对角块构造 $J$。完整证明由 Lean 内核检查。
:::

例如 $[1:0]\to[1:1]\to[0:1]$。取正的提升和短弧插值，两小段走过的正是直接正交转动的同一条有向弧，长度与输运一致，按同一速率行走也等时。若指定中点同时垂直于两端，则两段各走四分之一圈，路径长度加倍。八模原胞可容纳上述全态门。$65$ 维的矩形时钟若也要求对每条射线执行这个门，添一个坐标进入 $66$ 维即足够。该计算给出保真度 $1/2$ 的可执行含义；将它映射为引力仍需动力学规律。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407542713)

<a id="mirror-arc-qomega-native-half-gap"></a>

§38.18 的指令作用为 $H(x)=u x\bar v$，任意指令串的左右因子都在 $24$ 个 Hurwitz 单位中。原生门保范，故有理输入 $x$ 与 $Hx$ 的保真度等于有理数 $x^\top Hx/(x^\top x)$ 的平方，不能精确取到 $1/2$。章中两个坐标平面各占一半的读数仍可直接得到。若只要求 $H^2x$ 对所有 $x$ 都与 $x$ 正交，极化给出 $H^2$ 反对称，从而 $H^4=-I$。两因子的阶均整除 $12$，所以 $H^{12}=I$，与此条件矛盾。 [十二次迭代的 Lean 验证](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.native_word_twelfth) · [二次迭代障碍的 Lean 验证](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.native_word_second_nonorthogonal)

以所有有理输入上的保真度绝对误差上确界评价单个固定指令串，最小值为 $1/4$。输入 $1$ 的输出是 Hurwitz 单位，保真度只有 $0,1/4,1$。仅作左乘或右乘且乘子的实部为 $\pm1/2$ 时，每个输入都达到 $1/4$。若两因子的实部分别是 $\alpha,\beta$，在实单位球上有向重叠度的值域以 $\alpha\beta$ 为中心、半宽为 $\sqrt{(1-\alpha^2)(1-\beta^2)}$。两个因子都非中心时区间包含零，由有理射线稠密性，误差上确界为 $1/2$。达到最优的 $32$ 个带号算符均恰需两条指令；按整体正负认同后剩 $16$ 个。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407651273) [最优误差的 Lean 验证](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.native_minimax) · [带符号重叠区间的 Lean 验证](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzRealOverlap.signed_overlap_interval) · [最优算子的 Lean 分类](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.optimal_native_operators) · [最短指令数的 Lean 验证](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.optimal_native_length_two) · [射影等价类的 Lean 验证](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.projective_operator_iff) [非中心情形的误差上确界](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.noncentral_error_isLUB)

<a id="mirror-arc-qomega-real-clock-twist"></a>

**所有两两读数相同，实射影时钟能否暗藏两圈才复位的符号？** `MODEL / CERT` 对[六十五态时钟](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-clock-fidelity-compression)，另取 $b_j\in\{1,-1\}^{65}$，前 $j$ 项为负，其余为正，$0\le j<65$。内积为 $65-2|j-k|$。取单位代表 $(-1)^jb_j/\sqrt{65}$，其循环 Gram 第一行是 $(-1)^{\min(\ell,65-\ell)}g_\ell$。两两保真度与矩形窗完全一致。把末坐标移到首坐标时变号的移位 $S$ 给出 $S^{65}=-I,\ S^{130}=I$。选择相邻内积为正的提升时，这条射影路径一圈回到负向量，两圈才复位。对态 $0,22,43$ 读巴格曼乘积，两钟分别给出 $+10143/274625$ 与 $-10143/274625$。

在具有 $65$ 周期的实循环 Gram 约定下，这两种第一行给出完整分类。写 $a_\ell=65g_\ell$，未知量是各滞后的符号。对 $1\le j\le27$，若三态 $(0,1,j+1)$ 的符号乘积为负，代入其三阶主子式就得负数。故前 $28$ 个滞后的符号由第一个决定，仅余 $32$ 种候选。对放大 $65$ 倍的整数矩阵，全部候选的行列式之积模 $101$ 为 $86$，故均非奇异。逐个检验顺序主子式，恰有上述两种为正定。这个分类要求实数和循环协变；[六十五态保真度压缩实验](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-clock-fidelity-compression)用复相位将秩降至至多 $64$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407244638)

<a id="mirror-arc-qomega-three-clock-readout"></a>

`ARGUED` 在上节两种有理时钟模型中，任选两个时刻，保真度读数都相同。若观察者能同时保存三份按指定时刻制备的时钟态，分辨翻面就有了一个直接测法。将控制位置于正叠加态，按控制位循环置换三份寄存器，再沿 $X$ 轴读控制位。对于三个纯态投影 $P_i,P_j,P_k$，读到正号的概率为 $(1+\operatorname{Re}\operatorname{Tr}(P_iP_jP_k))/2$，因为循环置换对乘积态的期望值正好将三个投影首尾相接取迹。

`ARGUED` 把三个时刻在 $65$ 拍圆周上依次排开，记三个正间隔为 $a,b,c$。当且仅当三个间隔都不超过 $32$ 拍时，两种模型给出相反的三点积符号。此时正号概率之差的绝对值是 $(65-2a)(65-2b)(65-2c)/65^3$。将最长间隔的一拍移给最短间隔，只要二者原来至少相差两拍，乘积就严格上升。于是最灵敏的位置恰是按 $21,22,22$ 拍间隔分布的 $65$ 组。例如选 $0,22,43$，矩形窗口和翻面时钟的正号概率依次为 $142384/274625$ 和 $132241/274625$。这里优化的是上述循环置换测量可选的三个时刻。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407340830)

<a id="mirror-arc-qomega-half-catalyst"></a>

`MODEL` 令 $J$ 为有理矩阵，$A=I+J$，$J^\top=-J,\ J^2=-I$。扩充一个二态观察者，允许它与数据共同执行有理正交操作。取 $W=\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)$ 和 $U=(W\otimes A)/2$。这里把允许操作从数据上的原生门扩展到联合有理正交门。设 $T=A/\sqrt2$，则每一次使用都有 $U=(W/\sqrt2)\otimes T$，因而所有输入数据都经历 $\rho\mapsto A\rho A^\top/2$，任一纯有理输入与其输出的保真度均为 $1/2$。两因子的列互相正交、模方都是 $2$，于是 $U$ 正交且 $U^2=I\otimes J$。初始记忆 $[1:0]$ 第一拍到 $[1:1]$，第二拍回到 $[1:0]$，数据恰好转过一次正交。若每个输入 $x$ 在同一纯有理记忆射线 $[a]$ 上操作后都要求还回 $[a]$ 且与数据分离，则 $U(a\otimes x)=a\otimes Bx$。取 $a$ 的任一非零有理坐标，从对应输出块除以该坐标就得到有理线性 $B$。联合保范时两端的 $\|a\|^2$ 抵消，$B$ 保范，故有理数据的保真度是有理平方，无法恒为 $1/2$。 对标准二态转动取 $a=d=1$，[Lean 验证正交性和两拍恒等式](lean:D5/S3/Quantum/Measurement/Dephasing/PellPureMemoryGate.gate_norm_and_square)。

`ARGUED` 若初始记忆是混态，可每拍原样返还。固定上述操作，在实对称有理密度矩阵中，恰是 $D_t=(I+tW)/2,\ t\in\mathbb Q,\ 2t^2\le1$ 满足这个条件。具体地，设 $D=\left(\begin{smallmatrix}p&q\\q&1-p\end{smallmatrix}\right)$。记忆复原等价于与 $W$ 对易，因此 $2p-1=2q=t$。此时 $\det D=(1-2t^2)/4$，给出所列正性范围。故每一次都有 $U(D_t\otimes\rho)U^\top=D_t\otimes A\rho A^\top/2$。记忆的线性熵为 $1/2-t^2$。若 $t=a/b$ 是最简分数，$b^2-2a^2$ 是正整数，所以线性熵至少为 $1/(2b^2)$。佩尔方程 $b^2-2a^2=1$ 在 $t=2/3,12/17,70/99,\ldots$ 上取等，给出可复用记忆的算术精度成本。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407695893) [平稳混合态的 Lean 分类](lean:D5/S3/Quantum/Measurement/Dephasing/PellMixedMemoryGate/Stationary.stationary_mixed_state_iff) · [联合精确回返的 Lean 验证](lean:D5/S3/Quantum/Measurement/Dephasing/PellMixedMemoryGate/Stationary.mixed_joint_reuse_iff) · [分母下界的 Lean 验证](lean:D5/S3/Quantum/Measurement/Dephasing/PellMixedMemoryGate/Stationary.mixed_state_denominator_bound) · [Pell 取等的 Lean 验证](lean:D5/S3/Quantum/Measurement/Dephasing/PellMixedMemoryGate/Stationary.mixed_state_pell_entropy)

<a id="mirror-arc-qomega-diagonal-observer-floor"></a>

`ARGUED` 若记忆只保存经典概率，增加位置能否让它以更高纯度反复执行同一半步？设记忆在固定位置基中为 $D=\operatorname{diag}(p_1,\dots,p_k)$，各 $p_i$ 为有理数。要求对任意数据 $\rho$，有理正交联合操作都将 $D\otimes\rho$ 送到 $D\otimes A\rho A^\top/2$，其中 $A=I+J$。恰当且充分的条件是每个正概率值都出现偶数次。 [偶重数判据的 Lean 验证](lean:D5/S3/Quantum/Measurement/Dephasing/PellMixedMemoryGate/Diagonal.diagonal_memory_return_iff) · [对角熵下界的 Lean 验证](lean:D5/S3/Quantum/Measurement/Dephasing/PellMixedMemoryGate/Diagonal.diagonal_linear_entropy_lower)

`ARGUED` 输入最大混合数据可知，联合操作与 $D\otimes I$ 对易，因此保留每个正概率 $p$ 的坐标子空间 $E_p$ 与数据构成的子空间。接着输入坐标射线 $e$，比较变换前后的支撑。在 $E_p\otimes\mathbb Re$ 上，联合算符只能取 $h\otimes e\mapsto Ch\otimes Ae$，其中 $C$ 是有理方阵，因为输出与 $Ae$ 均有有理坐标。保范要求 $2C^\top C=I_m,\ m=\dim E_p$，故 $(\det C)^2=2^{-m}$ 的 $2$ 进赋值强制 $m$ 为偶数。反向构造将同概率位置两两配对，每一对采用上一节的联合算符，零概率部分可取恒等。于是 $p_{\max}\le1/2$，线性熵 $1-\operatorname{Tr}D^2\ge1/2$，等权的两个位置达到下界。容许位置相干后，上节的有理二态记忆 $D_{2/3}$ 只需 $1/18$ 的线性熵就能逐拍复原。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407813694)

<a id="mirror-arc-qomega-real-two-slope-square"></a>

**删去负斜率，分开测试还能保证每条射线都达到半保真度吗？** `MODEL` 沿用[所有有理输入上半保真度的门](#mirror-arc-qomega-uniform-half-gate)的普通点积。现允许实方阵 $A$，记 $F_A(x)=2(x^\top Ax)^2-(x^\top x)\|Ax\|^2$。按坐标的给定顺序，只在每个 $e_i$ 以及每对 $i<j$ 的 $e_i+e_j,e_i+2e_j$ 上要求 $F_A=0$，共 $n^2$ 次测试。对非零 $x,Ax$，这个等式表示平方重叠等于 $1/2$。

::: {.theorem #thm-ou-rational-two-slope-test title="两条有理斜率判定所有输入" lean="D5/S3/Geometry/Orthogonality/RationalHalfFidelityProbeSlopes.finite_test"}
取 $n\ge1$、有序坐标和任意 $n$ 阶有理方阵 $A$。设 $p,q\in\mathbb Q$ 均非零，且 $(1+p^2)(1+q^2)$ 在 $\mathbb Q$ 中不是平方。对全部 $x\in\mathbb Q^n$ 有 $F_A(x)=0$，当且仅当每条坐标轴 $e_i$ 及每对 $i<j$ 的两个向量 $e_i+p e_j,e_i+q e_j$ 均满足该等式。特别地，可取 $p=1,q=2$。
:::

::: {.proof}
两条坐标轴的读数确定相应两列的平方范数。将两个混合方向的读数代入同一坐标平面的余量多项式。若对称部分的交叉项非零，消元将给出 $(1+p^2)(1+q^2)$ 的有理平方根。因而交叉项为零，平面上的所有斜率都通过，此时可应用前文三斜率判据。取 $p=1,q=2$ 时范数乘积为 $10$，所用方向数为 $n+2\binom n2=n^2$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-rational-planar-probe-minimum title="有理平面恰需四条预定方向" lean="D5/S3/Geometry/Orthogonality/RationalHalfFidelityPlanarOptimality.optimality"}
对任意二阶有理方阵，四个向量 $(1,0),(0,1),(1,1),(1,2)$ 的余量均为零，当且仅当所有有理输入的余量均为零。任取至多三条预先固定、两两不同的有理射影方向，都存在一个可逆有理方阵，通过这些方向的检验，却在某个非零有理输入上余量非零。因此，适用于所有矩阵的固定非自适应方向族最小基数为四。
:::

::: {.proof}
上一个定理给出四个足够的方向。对三条不同的射线，重排代表元 $u,v,w$，使 $w$ 与 $u,v$ 的点积均非零。在基 $u,v$ 中可选取具有两个不同非零有理特征值的对角映射 $D$，使 $w\cdot Dw=0$。取平面四分之一转 $J$，则 $A=(I+J)D$ 可逆。其余量的两个因子分别正比于 $x\cdot Dx$ 与 $\det(x,Dx)$，后者在 $u,v$ 为零，前者在 $w$ 为零。在 $u+tv$ 上取 $t=1,2,3$，行列式均非零，而点积关于 $t$ 是常数项非零的二次多项式，因此至少一个输入未通过。任意更小的方向族可补成三条不同的射线。完整证明由 Lean 内核检查。
:::

`ARGUED` 记 $a=A_{ii}, b=A_{jj}, s=A_{ij}+A_{ji}, g=(A^\top A)_{ij}$。通过坐标轴测试后，$F_A(e_i+t e_j)$ 在 $t,t^2,t^3$ 上的系数分别为 $4as-2g,2(s^2-(a-b)^2),4bs-2g$。令 $t=1,2$，消元得 $s=(-3\pm\sqrt{10})(a-b)$ 以及 $g=(4b-2a)s$。这时整条坐标平面上的余量是 $4(a-b)s\,t(t-1)(t-2)$。保留负斜率 $t=-1$ 也会排除 $a\ne b$ 的分支。

`CERT` 对 $3\times3$ 实方阵，九次测试只允许零矩阵。对三对坐标逐对选根，共八种情形。以三个对角元和三个上三角元为变量，下三角元由上述线性式给出。矩阵自身的三个列范数方程和三个列内积方程给出六个齐次二次式。将它们分别乘全部 $252$ 个五次单项式，得到一个 $1512\times792$ 的七次系数矩阵。在模 $31$ 运算中取 $\sqrt{10}\mapsto14$，八种情形的列秩均为 $792$。每个非零子式由此提升为 $\mathbb Q(\sqrt{10})$ 中的非零子式。因而每个变量的七次幂都在这些方程生成的理想中，公共实零点只能是原点。[八份消元证书与复算程序](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410802148)

`ARGUED / CERT` 在 $42$ 维，存在可逆实代数方阵通过全部 $1764$ 次测试。构造把坐标分为 $2+40$ 两组，对角值分别为 $a=101/100$ 和 $b=1$，记 $d=a-b$。令 $c_\pm=-3\pm\sqrt{10}$。取两行矩阵 $M$，依次放入一列 $(c_+,c_+)$、一列 $(c_-,c_-)$、十九列 $(c_+,c_-)$ 和十九列 $(c_-,c_+)$，即得 $MM^\top=760I_2$。公开构造用同一个矩阵 $A$ 实现跨组对称和 $dM$、跨组列内积 $(4b-2a)dM$，组内格拉姆块为 $2a^2I_2,2b^2I_{40}$，组内非对角对称和均为零。于是 $42$ 个轴、$781$ 对组内坐标和 $80$ 对跨组坐标逐项通过所选测试。在第一组首轴与第二组首轴上取负斜率，得到 $F_A(e_1-e_3)=-3(\sqrt{10}-3)/1250\ne0$。最小反例维数仍待确定。[精确矩阵构造与全部探针复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410929251)

## 连续测量与未读取的结果

<a id="mirror-arc-qomega-simultaneous-cuts"></a>

::: {.proposition #prop-ou-unread-projective-composition title="两次未读投影测量的复合" lean="D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.single_cut_iff D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.single_quantum_channel_iff D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.nonzero_joint_realizes D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.every_realizing_port D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.ray_of_port"}
**两次正交切割何时可合为原胞上的一次测量？** 采用[八槽密度矩阵](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-prototile-inherited-cut)。先后作两次理想投影测量，两次都丢弃结果，中间无额外演化。令两组正交投影为 $\{P_i\}$ 和 $\{Q_j\}$，每组之和都是单位阵。我们要求对**每个输入态**，两次测量的末态都等于某一次未读投影测量的末态。充要条件是对所有 $i,j$ 有 $P_iQ_j=Q_jP_i$。条件成立时，一次测量的各端口可取非零的 $P_iQ_j$。代入 $\mathcal D_P(X)=\sum_i P_iXP_i$ 即得 $\mathcal D_Q\mathcal D_P(X)=\sum_{i,j}(P_iQ_j)X(P_iQ_j)$。

反向也可用原胞内的纯态检验。假定一次测量 $\{E_k\}$ 复现两次测量。取一组与各 $E_k$ 相容的完备正交基。每个基向量 $u$ 的纯态 $X=uu^\dagger$ 都被一次测量固定。对希尔伯特–施密特内积，$\mathcal D_P$ 与 $\mathcal D_Q$ 各自正交投影到对应的分块对角矩阵空间。于是 $\|X\|_2=\|\mathcal D_Q\mathcal D_P X\|_2\le\|\mathcal D_P X\|_2\le\|X\|_2$；正交投影取等必固定输入。故 $X$ 逐次被两组测量固定，每个 $u$ 都是全部 $P_i,Q_j$ 的共同本征向量。它们在这组基上同时对角化。这给出整个密度矩阵的操作等价判据。比较特定路径的端点、经过的拍数或某个观察方向，只要求相应读数一致。
:::

<a id="mirror-arc-qomega-arc-purity-clock"></a>

**有理弧的时间、空间两分量能给出一次可测的纯度损失吗？** `MODEL / ARGUED` 将八槽写成二槽与四槽的张量积，四槽旁观因子固定为纯态。二槽从 $|0\rangle$ 出发，在每一轮先按坐标基作一次[未读测量](#mirror-arc-qomega-simultaneous-cuts)，再按 $(1,\nu),(-\nu,1)$ 的两条正交射线作一次，$0\le\nu\le1$。所有投影矩阵在有理 $\nu$ 上均为有理矩阵。记 $c=(1-\nu^2)/(1+\nu^2)$、$R=2\nu/(1+\nu^2)$。在实布洛赫平面，两个未读测量分别将向量正交投到轴 $z$ 与 $b=(R,0,c)$ 上，$z\cdot b=c$。第一轮结束时向量为 $cb$，每追加一轮其系数乘以 $c^2$。于是 $m\ge1$ 轮后，
$$\mathcal P_m=\tfrac12(1+c^{4m-2}),\qquad 1-\mathcal P_1=\tfrac12 R^2.$$
取 $\nu=1/2$ 得 $c=3/5$、$R=4/5$，两轮末纯度依次为 $17/25$、$8177/15625$。两基首端口的重叠度为 $\kappa=1/(1+\nu^2)$，故 $c=2\kappa-1$。在自对偶值 $\kappa=1/2$，两次未读测量即把二槽变成均匀混合，整个八槽的纯度仍为 $1/2$，因为四槽旁观因子保持纯态。这个读数把书中的有理弧恒等式落实为已指定仪器的线性熵 $1-\operatorname{Tr}(\rho^2)$；从它换算物理固有时还需独立的钟律与标定。

<a id="mirror-arc-qomega-walsh-two-cuts"></a>

::: {.proposition #prop-ou-walsh-two-cut-choi-rank title="八模坐标与沃尔什测量" lean="D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi"}
**哪两次切割会让八槽原胞的纯度对所有输入都到达 $1/8$？** 在[未读投影测量](#mirror-arc-qomega-simultaneous-cuts)中，先测三位坐标地址 $i$，再测沃尔什地址 $j$，丢弃两次结果。令 $h_j(i)=(-1)^{i\cdot j}/\sqrt8$，点积按二进制位计算。任意两基端口的重叠概率都是 $1/8$。若输入为 $\rho$，第一步后权重为 $\rho_{ii}$，第二步每个 $j$ 的权重都是 $\sum_i\rho_{ii}/8=1/8$。于是末态为 $I_8/8$，纯度为 $1/8$。从任一纯输入出发，线性熵增加 $7/8$。沃尔什投影矩阵的各项都是 $\pm1/8$，可在有理数内复算。单次理想未读投影测量总会保留其某个端口内的纯态，因此无法在全部输入上给出上述恒定输出。

这里的 $64$ 还可用一次独立实验解释。对两次测量都记端口，分支算子为 $K_{ji}=\langle h_j|i\rangle\,|h_j\rangle\langle i|$。它们的 $64$ 个希尔伯特–施密特方向两两正交且全部非零，因此信道的 Choi 矩阵秩为 $64$，任意 Kraus 表示至少需要 $64$ 项。密度矩阵的 $8$ 个对角位置与 $56$ 个有序非对角位置是另一种计数。要把这些测量分支逐一落实为 §38.18 的双侧旋子门，还需给出实现同一信道的门作用。沃尔什列内积及全部八个坐标输入的输出系数已用有限整数求和逐项复算。[八槽系数证书与形式化请求](https://github.com/the-omega-institute/trureturing-requests/issues/1389)
:::

<a id="mirror-arc-qomega-partial-walsh-sectors"></a>

**两位注意力各只开启一部分时，$56$ 个非对角位置怎样分化？** `MODEL / ARGUED` 令 $D_Z,D_H$ 分别为[坐标与沃尔什测量](#mirror-arc-qomega-walsh-two-cuts)。二者按任何顺序复合都把 $T$ 送到 $I_8\operatorname{Tr}(T)/8$。因此它们作为矩阵空间上的正交投影彼此对易，具体端口的投影算子仍有非零交换子。将任意输入态按希尔伯特–施密特内积分解成 $\rho=I_8/8+Z+H+F$，其中 $Z=D_Z\rho-I_8/8$、$H=D_H\rho-I_8/8$，$F$ 是余项。四部分两两正交。在复矩阵空间里它们所在子空间的维数依次是 $1,7,7,49$。沃尔什的七个无迹对角方向在坐标基中都只有非对角项，因此原有 $56$ 个有序非对角位置可按这次测量分成维数 $7+49$ 的两个子空间。若只允许实对称矩阵，四部分的实维数为 $1,7,7,21$，固定迹再去掉一维。

按强度 $a,b\in[0,1]$ 先后施加 $(1-a)\mathrm{id}+aD_Z$ 与 $(1-b)\mathrm{id}+bD_H$。对上述四部分，幅度因子依次为 $1,1-b,1-a,(1-a)(1-b)$。故输出纯度恰为

$$
\tfrac18+(1-b)^2\|Z\|_2^2+(1-a)^2\|H\|_2^2+(1-a)^2(1-b)^2\|F\|_2^2 .
$$

例如坐标基纯态只有 $Z$ 部分携带超出 $1/8$ 的纯度；沃尔什基纯态则由 $H$ 携带。这解释了相同的 $8+56$ 位置表如何在给定注意力方向后产生不同的衰减率。

<a id="mirror-arc-qomega-eight-slot-purification"></a>

**八个卦限去相干后，有理纯化需要几维环境？** `MODEL` 取 §30.12 的八个非零有理态幅 $\psi_i$。用有理矩阵 $X$ 表示系统与环境的联合射影纯态，丢弃环境后得到 $XX^\top/\operatorname{Tr}(XX^\top)$。环境维数是 $X$ 的列数。对有理的 $0<\eta\le1$，令 $s=(8-7\eta)/\eta$。 `ARGUED` 当 $s$ 为有理平方时最少需要八维，其余情形最少九维。除去两侧可逆的态幅对角矩阵后，需分解的是 $G=\eta I+(1-\eta)J$，其中 $J$ 为全一矩阵。八列分解要求 $\det G=\eta^7(8-7\eta)$ 为平方。有理沃尔什矩阵把问题化为为 $\operatorname{diag}(s,1,\ldots,1)$ 找正比例的有理格拉姆分解。若 $s$ 非平方，以四平方定理取模方为 $s$ 的有理四元数，用其左乘矩阵的两块构造七个正交行，各有模方 $s$；余下一行放在第九坐标，模方为 $s^2$。取 $\eta=1/2$，一次去相干只需八维。连续两次独立施加同一通道，非对角项只余四分之一，等效 $\eta=3/4$，此时 $s=11/3$，最小环境升至九维。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403300780)

<a id="mirror-arc-qomega-rational-dephasing-echo"></a>

**两次切割之间保留环境，会看到什么？** `MODEL` 从初始环境向量 $e=(1,0,\ldots,0)$ 出发，给八个卦限各配一个有理单位向量 $v_i=(3,h_{i1},\ldots,h_{i7})/4$，其中七个符号是八阶沃尔什矩阵第 $i$ 行的非常数列。 `ARGUED` 不同向量的内积均为 $1/2$。令 $R_i$ 为以 $e-v_i$ 为法向的正交反射，便有 $R_ie=v_i$、$R_iv_i=e$。以卦限控制相应反射，一次作用后的系统约化密度中，全部非对角项保留一半。第二次使用新环境时，全部非对角项只余四分之一；若两次之间保留同一环境和系统的关联，同一反射再次作用便完全恢复初态。对于均匀输入，把系统投影回原始射线，就能以最优等先验正确率 $53/64$ 区分这两种两次切割。两次反射之间不实施测量；在独立制备的单次对照实验中，两种方案具有相同的约化密度。第二次的差异记录了环境是否穿过中间切面。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403419176)

<a id="mirror-arc-qomega-second-cut-range"></a>

**一次切割能约束第二次返回到什么程度？** `MODEL` 实环境的初态是单位向量 $e$。在卦限 $i$ 上两次使用同一个正交门 $U_i$，下述端点构造均有有理矩阵，中途保存环境，不作测量。置 $v_i=U_i e,\ w_i=U_i^2e$。给系统均匀初态，以第一次切割的全部非对角项保留一半作为校准条件。 `ARGUED` 第二次返回原射线的概率为 $P_2=\|\sum_iw_i/8\|^2$。 若还测知每个 $\langle e,v_i\rangle=3/4$，则 $\langle v_i,w_i\rangle=3/4$，由垂直于 $v_i$ 的分量得 $\langle e,w_i\rangle\ge1/8$，故 $P_2\ge1/64$。[八维沃尔什向量](#mirror-arc-qomega-rational-dephasing-echo)取 $w_i=(3/2)v_i-e$ 达到下界，取 $w_i=e$ 达到 $1$。也可把同样的首步向量全部放在与 $e$ 垂直的子空间，再将第二步向量置于其正交补；选和为零的八个有理正则单形向量，便达到 $P_2=0$。相继作以 $e-v_i$ 和 $e-w_i$ 为法向的两次反射，（零法向量时取恒等操作），就能实现所需的同一个门 $U_i$。两个不同下界衡量了环境校准比单次系统密度多给出多少信息。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403578191)

<a id="mirror-arc-qomega-double-dephase-curve"></a>

**两次同强度的部分去相干。** `MODEL` 对由八个非零有理态幅构成的射影纯态，设一次操作保留各非对角项的有理比例 $0<t<1$。 `ARGUED` 独立执行两次后保留 $t^2$，其有理射影纯化总是需要九维环境。若八维足够，前述判据要求 $(1+7t^2)/(1-t^2)$ 为有理平方，从而 $y^2=(1-t^2)(1+7t^2)$ 有非零有理解。置 $X=-7t^2,Y=7ty$，即得 $Y^2=X(X-1)(X+7)$ 的一个 $Y\ne0$ 的点。此曲线仅有无穷远点和三个二阶点。二同源下降的一个检验是 $-u^4+6u^2v^2+7v^4$ 在 $u,v$ 互素时模 $16$ 只取 $7,12,15$，由此排除平方类 $-1$；对偶曲线的下降像至多含 $1,2$，因此秩为零。模 $3,5$ 的良约化各有四点，限定了有理挠点。对均匀初态，投影回原射线即可区分一次与两次操作，先验各半时最优成功率为 $1/2+7t(1-t)/16$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403362544)

<a id="mirror-arc-qomega-prime-threshold-width"></a>

**用素数相位选择一次操作。** `MODEL` 从前十万个正零点纵坐标中均匀择 $\gamma$，若 $\cos(\gamma\log p)>0$ 则保留系统态，其余情形在八个卦限中作完全去相干。这样实际的非对角保留率是正号次数除以 $100000$。 `CERT` 对 $p=2,3,5,7,11,13$，经区间计算逐项确定的正号次数为 $46742,45608,44877,44664,44602,44733$。六个有理保留率的 $(1+7t)/(1-t)$ 都不是平方。 `ARGUED` 将八个非零有理坐标表示的射影纯态输入各通道，依照[有理射影纯化判据](#mirror-arc-qomega-eight-slot-purification)，输出的有理射影纯化最小环境维数均为九。 `ARGUED` 对固定 $p$，[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 与[附录 C.1](appendix-c.md)的固定频率公式给出各余弦谐波平均趋零；在两个符号边界之外用偶三角多项式逼近，得 $t\to1/2$。极限通道一次作用的平方比恰为 $9$，对同一类有理输入，输出的最小有理射影纯化维数为八。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403488378)

<a id="mirror-arc-qomega-walsh-frame-decoding"></a>

**把三根测量轴写入八个卦限，抹去标签间的相干后还能读回多少？** 以八个符号三元组 $a$ 作行，置 $S_{ai}=a_i$。三列互相正交且平方长度皆为 $8$，故 $V=S/\sqrt8$ 给出一种等距编码。三维实对称偏振密度 $X$ 写成 $\rho=SXS^\top/8$，编码子空间的投影为 $SS^\top/8$；有理输入得到有理矩阵。让八标签去相干操作以强度 $\eta\in[0,1]$ 抑制全部 $56$ 个非对角位置，得到 $\rho_\eta=(1-\eta)\rho+\eta\,\mathrm{diag}(\rho)$。然后投影到编码子空间，成功时解码。

对迹一输入写 $X=I/3+D+O$，其中 $D$ 为无迹对角部分，$O$ 为非对角部分。对八个符号逐项求和得 $V^\top\mathrm{diag}(\rho)V=I/8+O/4$。成功率因此恒为 $p_\eta=1-5\eta/8$，成功后的读数为 $I/3+[(1-\eta)/p_\eta]D+[(1-3\eta/4)/p_\eta]O$。完全去相干时，只用 $3/8$ 的概率回到编码空间；三维偏振中的对角差消失，非对角部分仍保留 $2/3$。例如沿第一轴或第二轴制备的两种纯偏振，此时均给出相同的八标签态 $I_8/8$。若取模型参数 $\eta=1/8$，成功率为 $59/64$，两种保留因子分别为 $56/59,58/59$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404601711)

<a id="mirror-arc-qomega-two-octant-observers"></a>

**从两个角度观察八分体，能否恢复同一偏振的全部五个参数？** `MODEL` 在共同空间标架中重复制备同一实对称迹一偏振矩阵 $X$。第一套仪器沿四条无向卦限对角线 $a=(1,\pm1,\pm1)$ 读 $q_a=a^\top Xa/3$。第二套仪器按已记录的圆弧输运转动，另作相同制备。两套仪器的相对朝向已知，在[固定基去相干](#mirror-arc-qomega-walsh-frame-decoding)抹去信息之前各自测量新制备的同一 $X$。若态本身经历一次未记录的旋转，或只能取得抹去信息后的样本，原态的五个分量仍可能有歧义。

`ARGUED` 第一套读数给出 $X_{ij}=(3/8)\sum_a a_i a_j q_a$（$i\ne j$），无迹对角扰动对它完全不可见。在第二套坐标中仍然不可见的扰动须在两套坐标中都对角化。非零实对称无迹矩阵至少有一个简单特征值，所以这样的扰动必有一条公共坐标轴。反过来，若 $v$ 是一条共有单位轴，$vv^\top-I/3$ 便是两套读数都看不到的扰动。故两套坐标轴没有一条重合时，才可恢复全部参数。

`ARGUED` 选[两拍闭路](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-closure-conditioning)绕 $(1,1,1)$ 半转，一条体对角线保持原方向，另三条成为 $v_i$，即把 $5$ 放在位置 $i$、其余位置放 $-1$ 的射线。已知非对角部分 $O$ 后，有 $X_{ii}=(27q_{v_i}-1-v_i^\top O v_i)/24$，其中 $q_{v_i}=v_i^\top Xv_i/27$。首套四个强度之和为 $4/3$，所以取其中三个即可，再测第二套中的两个 $v_i$，用迹一补足第三个对角元。五个标量强度正好与实对称迹一输入内部的维数相等。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404833556)

<a id="mirror-arc-qomega-octant-phase-observer"></a>

**沿用实观察切面时，相位的哪一部分仍无法分辨？** `MODEL` 写三轴复密度为 $\rho=S+iA$，其中 $S$ 实对称、$A$ 实反对称。实方向概率只依赖 $S$。要读取 $A_{ij}$，给两轴加一个经校准的相对四分之一圈相位，用 $(e_i+i e_j)/\sqrt2$ 测量。八个强度均在同一已登记标架内对新制备的相同输入估计，分析器的相对相位 $\pm\pi/2$ 以制备相位为参考。

`ARGUED` 该概率为 $(S_{ii}+S_{jj})/2-A_{ij}$。对三对坐标各测一个这样的强度，再配合[两套实观察标架](#mirror-arc-qomega-two-octant-observers)的五个强度，便可恢复迹一厄米密度的八个实参数。

`MODEL` 固定素数 $p$，选定一个调谐量 $\omega_\pm=\log p\pm\pi/T$ 并令 $x_\pm=e^{\omega_\pm}$。在 $0<\gamma\le T$ 的正非平凡零点纵坐标上按重数均匀抽样，两种等先验假设在同一调谐下分别直接制备相对相位为 $+\gamma\omega_\pm$ 与 $-\gamma\omega_\pm$ 的两轴等幅态。接收者看不到抽出的纵坐标或相位。记 $M_\pm=N(T)^{-1}\sum_{0<\gamma\le T}e^{i\gamma\omega_\pm}$，其中 $N(T)>0$。

`ARGUED` 两个共轭假设对实方向给出相同读数。以同一相位参考测 $(e_1\pm i e_2)/\sqrt2$ 可达到最优的单次判准率 $(1+|\Im M_\pm|)/2$。充分大的 $T$ 使 $x_\pm>1$ 且最近的素数幂为 $p$。由[经典黎曼猜想定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)和[附录 C.1 的兰道界](appendix-c.md#尖截断的陆道和)，$J_T(\pm\pi/T)=\pm 2iT/\pi$ 给出 $M_\pm=\mp iT\log p/(\pi^2\sqrt{x_\pm}\,N(T))+O_p(\log^2 T/N(T))$。两个调谐的虚部主项符号相反，实部均落在余项内。

`NUM` 取表中前十万条正纵坐标，按最后一条表值设 $T$。在 $p=13$ 的正调谐 $\omega_+$ 上得 $\Im M_+\approx-0.0540072$，相应单次判准率约 $0.527004$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404910416)

<a id="mirror-arc-qomega-relative-phase-zero"></a>

**实仪器怎样读出两路的相对相位？** `MODEL` 一路相位 $\theta$ 表示制备 $(e_1+e^{i\theta}e_2)/\sqrt2$。等概率比较 $(\theta,\varphi)$ 与 $(\theta,-\varphi)$ 两种制备，抽出的相位标签对观察者不可见。令 $Y$ 为泡利矩阵 $\left(\begin{smallmatrix}0&-i\\i&0\end{smallmatrix}\right)$。算子 $Y\otimes Y$ 有实矩阵元，两种结果的投影 $(I\pm Y\otimes Y)/2$ 均为有理矩阵。

`ARGUED` 记 $U=\mathbb E[\sin\theta\sin\varphi]$。用 $(I+\cos\theta\,X+\sin\theta\,Y)/2$ 展开单路密度，其中 $X$ 为泡利翻转矩阵。两个联合态之差在实测量可见的部分为 $(U/2)Y\otimes Y$，所以最优单次判准率为 $(1+|U|)/2$，测量上述两个投影即可达到。取 $\theta=\gamma\log p$，在 $0<\gamma\le T$ 的非平凡零点上按重数抽取，其中 $p$ 是固定素数。两路独立抽取时 $U=(\mathbb E\sin\theta)^2$；共享同一个零点时 $U=\mathbb E\sin^2\theta$。后一种判准率为 $3/4-\mathbb E[\cos(\gamma\log(p^2))]/4$。由[书中冻结的经典黎曼猜想定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)与[尖截断兰道和](appendix-c.md#尖截断的陆道和)，其渐近值为 $3/4+(\log p)/(4p\log T)+o_p(1/\log T)$。两种采样的判准率之差恰为 $\operatorname{Var}(\sin\theta)/2$。

`NUM` 在表列的前十万个正纵坐标上，$p=2$ 时独立与共享两种判准率分别约为 $0.50000000$ 和 $0.76032617$；$p=13$ 时分别约为 $0.50000000$ 和 $0.75586367$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404979520)

<a id="mirror-arc-qomega-native-query-parity"></a>

**同一隐藏卦门的一次与两次调用分别能读出什么？** `MODEL` 在有序基 $(1,\mathbf i,\mathbf j,\mathbf k)$ 中，令 $a,b\in\{-1,1\}^3$ 为按 $(\mathbf i,\mathbf j,\mathbf k)$ 排列的左右卦符号，采用[本章的门](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-second-cut) $H(q)=u_a q\bar u_b$。记 $\epsilon=\prod_{t=1}^3a_tb_t$，六个符号中的负号有偶数个时为 $+1$，有奇数个时为 $-1$。两类等先验，每类内均匀抽取地址。每次试验只抽一次，两个并行寄存器调用同一个地址。观察者只可相干调用四维寄存器上的信道，可自带辅助参考寄存器。

`ARGUED` 约定 $\mathrm{vec}(M)=\sum_{r,s}M_{rs}|r,s\rangle$。对 $|\Phi_4\rangle=\sum_{t=0}^3|t,t\rangle/2$ 的第一半使用信道，一枚门对归一化 Choi 矩阵的贡献是 $|\mathrm{vec}(H)\rangle\langle\mathrm{vec}(H)|/4$。门矩阵元对左右符号各至多一次，信道项对每侧各至多二次。乘以六符号的积后在全部地址上平均，每项都因有符号未成对而消去。两类平均信道完全相同，逐项复算其 Choi 矩阵均为 $I_{16}/16$。即便带参考寄存器，一次输出也相同，最优判准率为 $1/2$。若每次都在同一奇偶类内独立重抽地址，任意多次调用这个退极化信道的判准率仍为 $1/2$。

`ARGUED` 写 $M_{r,s}(q)=r q\bar s$，$v_{r,s}=\mathrm{vec}(M_{r,s})/2$。制备 $v_{\mathbf i,\mathbf i}$，其中 $M_{\mathbf i,\mathbf i}=\mathrm{diag}(1,1,-1,-1)$。两个寄存器各作用一次相同的 $H$，输出 $\mathrm{vec}(HM_{\mathbf i,\mathbf i}H^\top)/2$。因 $HM_{\mathbf i,\mathbf i}H^\top=M_{u_a\mathbf i\bar u_a,u_b\mathbf i\bar u_b}$，左符号积为正时第一轴到带符号的 $\mathbf j$，为负时到带符号的 $\mathbf k$；右侧同理。四条 $v_{r,s}$（$r,s\in\{\mathbf j,\mathbf k\}$）两两正交。测量它们各自的秩一投影及十六维空间中余下的正交补，每条射线对应 $16$ 个地址，补空间概率为零。两轴相同给偶、不同给奇，所有地址均可判准。每个单独寄存器的边缘密度都是 $I_4/4$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405115791)

<a id="mirror-arc-qomega-minimal-pair-probe"></a>

**这两次调用可以用多简单的仪器判读？** `MODEL` 沿用[隐藏门实验](#mirror-arc-qomega-native-query-parity)，以 $(0,1,2,3)$ 标记四元数坐标 $(1,\mathbf i,\mathbf j,\mathbf k)$。在两个寄存器制备 $(|00\rangle-|33\rangle)/\sqrt2$，各通过一次同一隐藏地址，两台检测器分别读出坐标编号。

`ARGUED` 偶地址给带符号的置换矩阵，奇地址给每项绝对值皆为 $1/2$ 的实正交矩阵。对标量输入，这从两组三个符号的差异位数直接得到。其余坐标列只需用四元数坐标单位共轭右旋量，翻转偶数个符号，故同一判据适用于每列。一般地，给实系数 $s,t\ge0$ 且 $s^2+t^2=1$，态 $s|00\rangle-t|33\rangle$ 的输出系数矩阵是 $H\operatorname{diag}(s,0,0,-t)H^\top$。偶地址使两个坐标必然相同。奇地址使四个对角系数皆为 $(s-t)/4$。猜相同为偶、不同为奇，等先验成功率为 $1-(s-t)^2/8$。取 $s=t=1/\sqrt2$，全部 $64$ 个地址判准。

`ARGUED` 若跨两次调用只制备乘积态，把每个偶地址和只翻转第一个左符号的奇地址配成一对。其相对门 $W$ 满足 $(W+W^\top)/2=I/2$，因相应左旋量内积为 $1/2$。任何单次纯输入的两个可能输出的内积实部皆为 $1/2$，加局部参考寄存器也如此。两次乘积输入的输出重叠幅绝对值至少 $1/4$，两态不正交。故纯并行输入达到确定判别所需的最小施密特秩为二。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405253149)

<a id="mirror-arc-qomega-serial-three-query"></a>

**只有一个持续演化的寄存器，几次调用能判准卦门奇偶？** `MODEL` 保留[隐藏门实验](#mirror-arc-qomega-native-query-parity)的等先验和类内均匀选址，每轮保持同一地址。给观察者一个四维寄存器，可制备任意初态、在调用之间施行已知的幺正控制、最后作任意测量。本实验中没有额外的量子存储或中途测量记录。

`ARGUED` 两次串行调用之间插入任一复幺正矩阵 $C$。对单位初态 $x$，终态向量为 $HCHx$。[一次调用隐藏门实验中各奇偶类的归一化 Choi 恒等式](#mirror-arc-qomega-native-query-parity)给出，两个奇偶类分别都满足 $\mathbb E[H_{ik}H_{\ell j}\mid\epsilon]=\delta_{i\ell}\delta_{kj}/4$。逐项收缩后，两个终态系综有相同的向量均值 $v=C^\top x/4$，平方长度为 $1/16$。由于协方差半正定，两个平均密度都含有公共正半定部分 $vv^\dagger$。各自减去它后，剩余迹均为 $15/16$，故等先验时两次串行调用的判准率至多 $1/2+(15/16)/2=31/32$。混合初态按纯态分解也满足此界。

`ARGUED` 三次调用足够。从标量坐标 $1$ 出发，先施 $H$ 两次，再施已知门 $M_{\mathbf i,\mathbf i}(q)=\mathbf i q\bar{\mathbf i}$，最后再施 $H$。两侧旋量均有三次方 $-1$，故 $H^3=I$，前两次合成 $H^\top$。终态为 $(HM_{\mathbf i,\mathbf i}H^\top)(1)$。两条转后坐标轴相同时终态在 $[1]$，相异时在 $[\mathbf i]$。测坐标即可逐地址确定奇偶，因此在这个单寄存器可逆模型中，最少调用次数恰为三。

`CERT` 逐一生成 $64$ 个 $4\times4$ 有理门矩阵。对每组 $32$ 个矩阵，把归一化向量 $\operatorname{vec}(H)/2$ 的外积取平均，均得 $I_{16}/16$。再逐个作用上述三次调用，全部 $32$ 个偶地址到达 $[1]$，全部 $32$ 个奇地址到达 $[\mathbf i]$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405472241)

<a id="mirror-arc-qomega-ordered-octant-chirality"></a>

**看不到绝对方位时，观察者怎样认出八分球三顶点的取向？** `MODEL` 在三个带顺序的位置各制备一份量子比特，将两种等先验的三元组编码为布洛赫方向 $(e_1,e_2,\pm e_3)$。三份态共用从 $24$ 个保定向带号坐标置换中均匀抽取的一个旋转。记 $\chi=\sum_{\pi\in S_3}\operatorname{sgn}(\pi)\,\sigma_{\pi(1)}\otimes\sigma_{\pi(2)}\otimes\sigma_{\pi(3)}$，其中 $\sigma_1,\sigma_2,\sigma_3$ 为三个泡利矩阵。两个平均密度之差为 $\chi/24$；单位置与双位置读数完全相同。$\chi$ 的特征值为 $2\sqrt3,-2\sqrt3,0$，重数依次为 $2,2,4$，所以三位置联合测量的最佳判对率为 $1/2+\sqrt3/12$。

`ARGUED` 若测量可分离，在归一到迹一的乘积效应上，$\chi$ 的期望是三个布洛赫向量组成的行列式，绝对值至多为一。沿三条坐标轴分别测量再读取三个正负结果的乘积，恰达到最佳判对率 $7/12$。若转动只在四面体群的 $12$ 个元素内均匀抽取，则三项偶置换泡利积两两反对易，联合与可分离的最佳判对率分别升至 $1/2+\sqrt3/6$ 和 $2/3$。回到 $24$ 个转动，把初态换成任意三个定向单位布洛赫向量并与其镜像比较，两种测量超过随机猜测的概率分别为 $\sqrt{\det G}/(4\sqrt3)$ 和 $\sqrt{\det G}/12$。这里 $G$ 是三个向量的格拉姆矩阵。把这项取向判别解释为物理空间的宇称实验，还需规定器件如何制备镜像。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408890212)

<a id="mirror-arc-qomega-parity-volume-permanent"></a>

**三个共面方向的镜像也能辨认吗？** `MODEL` 仍用[三个有序量子比特](#mirror-arc-qomega-ordered-octant-chirality)，把三个单位布洛赫方向排成列矩阵 $V$，以同一坐标反射产生另一个等先验输入。对隐藏的保向坐标旋转，在轴排列的两种奇偶类内部各取均匀分布。令 $h$ 为取偶类与取奇类的概率差。记 $d=\det V$，$p=\operatorname{per}V$，后者把行列式展开中的所有排列符号换成正号。令 $E,O$ 分别为三种偶排列与三种奇排列的泡利串之和，$\chi=E-O,\ B=E+O$。

`ARGUED` 对坐标符号与排列逐项平均，镜像前后的密度差为 $\Delta=(d\chi+hpB)/24$。计算得 $E^2=O^2=3I$ 且 $EO=OE$，四种联合本征值符号各出现两次，故最优联合判别成功率为 $1/2+\sqrt3(|d|+|hp|)/12$。按中央分支记为 $3$ 的编码，三级重心射线 $333,033,030$ 可取向量 $(1,1,1),(3,1,1),(5,2,2)$。三者均在 $y=z$ 平面内，分别单位化后 $d=0,\ p=26/33$。均匀使用全部 $24$ 种旋转时，成功率恰为 $1/2$。只用偶类的 $12$ 种旋转时，读数升为 $1/2+13\sqrt3/198$。这个增量测出了观察者保留的坐标参照。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408967175)

## 地址因子之间的共相位

<a id="mirror-arc-qomega-minimal-phase-ports"></a>

**要辨别三个地址因子共用相位还是独立抽取，最少须看几个因子？** `MODEL / ARGUED / CERT` 在[配对零点制备](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-common-zero-phase)的一次实验中，令两种制备的先验各为 $1/2$。一个因子的约化态在两种制备下相同。看两个因子，记 $t=cR$、$v_x=(1+M_2)/2-M_1^2$、$v_y=(1-M_2)/2$；后两者是 $\cos\phi,\sin\phi$ 的方差。共同制备减独立制备的密度矩阵为

$$
\Delta_2=\tfrac{t^2}{4}(v_x X\otimes X+v_yY\otimes Y).
$$

在贝尔基中，四个特征值为 $t^2(\pm v_x\pm v_y)/4$ 的全部符号组合。最优二元判决取 $\Delta_2$ 的正谱子空间，成功率为 $1/2+t^2\max(v_x,v_y)/4$。有方位标定时，在方差较大的轴上各测一次泡利符号，只记录两个结果是否相同，即达到该值。只要 $t\ne0$ 且 $M_1^2<1$，两个因子足够。若只保留一个秩一端口，可问是否投到 $(|01\rangle+|10\rangle)/\sqrt2$；两种制备的无条件点击概率之差为 $t^2(1-M_1^2)/4$。

若观察者没有共同方位的外部标尺，要求测量效应在绕 $z$ 的共同旋转下不变。三个因子的等重量块中，重量一与二各形成一块 $3\times3$ 的差矩阵，对角为零，非对角各自恒为 $ab^2(1-M_1^2)$、$db^2(1-M_1^2)$，其中 $a=(1+c^2)/2$、$d=1-a$、$b=t/2$。每块的等权向量给出唯一正特征方向（在上述可辨条件下），另两个方向的特征值为非对角元的相反数。问“三个因子是否处于全对称子空间”即达到无方位标尺的最优成功率 $1/2+t^2(1-M_1^2)/4$；对应的双因子最优值为 $1/2+t^2(1-M_1^2)/8$。例如 $\nu=1/2$，取底数 $2$ 的前十万个正纵标及其共轭，双因子有标尺时成功率约 $0.52998957$，无标尺时约 $0.52870172$，三因子无标尺时约 $0.55740343$。这是预先指定一次制备、等先验与仪器权限后可达到的判别率。[有限系数与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394390313)

<a id="mirror-arc-qomega-third-harmonic-prime"></a>

**同一底数下，单个观察者看不到的素数幂能在三个观察者合读时出现吗？** `MODEL / ARGUED / CERT` 在[三因子共相位制备](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-common-zero-phase)中选素数 $p$ 与底数 $x=p^{1/3}$。只看一个因子，横向读数为 $cR M_1$；$x$ 不是整数素数幂，所以按高度归一后这一读数趋于零。让三个观察者联合测量厄米算子 $G=|000\rangle\langle111|+|111\rangle\langle000|$，它的非零特征值为 $\pm1$。由 $X+iY=2|0\rangle\langle1|$，有 $G=\operatorname{Re}[(X+iY)^{\otimes3}]/4$，其中 $\operatorname{Re} T=(T+T^\dagger)/2$。共同抽取同一方位时，三个横向振幅的乘积带相位 $3\phi$，故 $\langle G\rangle=(cR)^3 M_3/4$；独立抽取时变为 $(cR)^3M_1^3/4$。

由于 $x^3=p$，固定底数兰道公式给出共同读数的极限 $(N/Y)\langle G\rangle\to-(cR)^3\log p/(8\pi\sqrt p)$。独立读数用同样归一化则趋于零。取 $\nu=1/2$、$p=2$，前十万个正纵标及其共轭的 $128$ 位球算术给出，共同读数介于 $-0.00161514$ 与 $-0.00161512$ 之间，独立读数介于 $1.47\cdot10^{-16}$ 与 $1.49\cdot10^{-16}$ 之间（纵标输入半径 $3\cdot10^{-9}$）。$G$ 直接读取 $8\times8$ 矩阵里互为共轭的一对非对角项；这是 $56$ 个有序非对角位置中的一对。相位制备和复合测量确定了哪一阶算术谐波能够显现。 [Odlyzko 零点原表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1) · [十万个零点的区间复算](https://github.com/the-omega-institute/trureturing-books/pull/7100#issuecomment-7396662034)

<a id="mirror-arc-qomega-fifty-six-phase-sectors"></a>

**$64=8+56$ 的矩阵中，哪些具体位置保存了共同相位？** `MODEL / ARGUED` 对[三因子制备](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-common-zero-phase)，用三位串 $u,v$ 标记矩阵的行与列。令 $|u|$ 为串中 $1$ 的个数。相位条件态的单因子对角元为 $a=(1+c^2)/2$、$d=(1-c^2)/2$，非对角元的幅度为 $b=cR/2$。共用一个相位时，整个矩阵元获得因子 $e^{i(|u|-|v|)\phi}$。从生成函数 $(1+t)^3(1+t^{-1})^3$ 的系数扣除八个对角项，得到 $56$ 个有序非对角位置按谐波阶数 $k=|u|-|v|$ 的分布：

$$
\begin{array}{c|rrrrrrr}
k&-3&-2&-1&0&1&2&3\\
\text{位置数}&1&6&15&12&15&6&1 .
\end{array}
$$

共同抽取时，每项乘以 $M_{|k|}$，取 $M_0=1$。独立抽取时每项乘以 $M_1^{d_H(u,v)}$，其中 $d_H$ 是两串不同的位数。因此当 $0<c,R<1$ 时，固定底数扩大窗口后，共同抽取准确保留同重量不同地址之间的 $12$ 个中性位置。其中六项为 $ab^2$，另六项为 $db^2$；独立抽取的非对角项全趋于零。剩余的六对共轭项给出的纯度差正好为 $6b^4(a^2+d^2)=3(1+c^4)c^4R^4/16$。例如 $001$ 与 $010$ 交换了一位激发，二者之间的相干在共用方位时始终保留。该分账由给定相位作用决定；把它解释为引力源还需要独立的动力学关系。

<a id="mirror-arc-qomega-three-factor-phase-reference"></a>

**给三因子观察者加一根方位标尺，判断同源相位的成功率能提高多少？** `MODEL / ARGUED / CERT` 沿用[最少端口实验](#mirror-arc-qomega-minimal-phase-ports)的等先验与单次制备。记 $m=M_1,\ u=M_2-m^2,\ v=M_3-m^3,\ w=1-m^2$，以及 $\alpha=ab^2w,\ \delta=db^2w,\ g=b^3mw,\ l=\sqrt3\,ab^2u,\ r=\sqrt3\,db^2u,\ j=b^3v$。把每种重量的三位地址等权相加并归一，按重量零至三排列。在这个四维对称子空间，共同与独立制备的差矩阵为

$$
S=\begin{pmatrix}0&0&l&j\\0&2\alpha&g&r\\l&g&2\delta&0\\j&r&0&0\end{pmatrix}.
$$

用已占的位标记重量一的地址、空缺的位标记重量二的地址。在每类地址的零和子空间，差矩阵另给出两份 $\bigl(\begin{smallmatrix}-\alpha&g\\g&-\delta\end{smallmatrix}\bigr)$，均为负半定，因为 $ad\ge b^2m^2$。所以加标尺后的最优成功率为 $1/2+\operatorname{Tr}(S_+)/2$；相对无标尺对称测量的增益为 $\operatorname{Tr}(S_-)/2$，其中 $S_-$ 取负谱的绝对值。在 $0<c,R<1,\ w>0$ 时，增益为零恰在 $u=v=0$。半正定矩阵中为零的对角元要求整行全零，而当 $u=v=0$ 时剩余的中央二阶块为正定。

将端点行移到前两行，把矩阵写作 $\bigl(\begin{smallmatrix}E&T\\T^\top&H\end{smallmatrix}\bigr)$，其中 $E$ 对角为零、非对角为 $j$。在 $b\ne0$、$w>0$ 的非退化制备中，中央块为 $H=b^2w\bigl(\begin{smallmatrix}2a&bm\\bm&2d\end{smallmatrix}\bigr)$，且 $a,d>0$。由 $ad\ge b^2m^2$ 得 $\det H=b^4w^2(4ad-b^2m^2)>0$，故 $H$ 正定。若 $b=0$，所有横向记录都消失；若 $w=0$，则 $|M_1|=1$，成对相位集中于 $0$ 或 $\pi$，从而 $M_2=M_1^2,\ M_3=M_1^3$。两种边界情形中共同与独立制备均一致，标尺增益为零。回到非退化情形，令 $D=TH^{-1}T^\top$。只取端点负谱得到下界；从矩阵减去端点块 $E-D$ 后剩下半正定矩阵，给出上界。于是标尺增益介于 $|j|/2$ 与 $(|j|+\operatorname{Tr}D)/2$ 之间。对固定素数 $p$，取 $x=p^{1/3}$，由兰道公式 $u=o(Y/N)$，$Nv/Y\to-\log p/(2\pi\sqrt p)$，并且 $D=O(u^2)$。所以将增益乘以 $N/Y$ 后，极限为 $b^3\log p/(4\pi\sqrt p)$。例如 $\nu=1/2$，前十万个正纵标给底数 $2^{1/3}$ 的增益 $(0.0004037831,0.0004037833)$，给 $13^{1/3}$ 的增益 $(0.0005862267,0.0005862269)$。这些数字是判断制备协议时增加的成功概率。[矩阵系数、区间和输入表](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394465865)

<a id="mirror-arc-qomega-relative-word-capacity"></a>

**三个内部探针能区分多少种一次、两次正交闭路的拼接记录？** 在每个时隙，输入字选择 [@thm-ou-eight-loop-native-word] 中的闭路 $A$ 或 $B$。两条路等长，有相同的带符号输运，循环直角数分别为一和二。预先为每个时隙 $t$ 指定掩码 $(s_{1,t},s_{2,t},s_{3,t})\in\{0,1\}^3$，对所有输入字使用相同的排程。掩码指定哪些探针在该拍采样相位门，其余探针保留记忆。固定内部弧参数，使相关振幅为正。相位门只改变相位。设三因子共享同一个初相位，读出对共同方位旋转不变，且两种闭路的相位差满足 $\delta/(2\pi)\notin\mathbb Q$。将末态密度算符对共同方位旋转取平均，得到旋转不变末态。以全 $A$ 字为基线、第三个探针为参照，第 $t$ 拍的 $B$ 增加一列 $(s_{1,t}-s_{3,t},s_{2,t}-s_{3,t})$。重量一子空间的非零相干项读出两个相对相位，整数乘以 $\delta$ 后在模整圈意义下仍可区分。在这些实验条件下，两条字产生相同的旋转不变末态恰在两个相对整数计数都相同。一次制备能以多大概率区分这些末态，还取决于测量。[内部参考协议](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394540935)

零列对相对计数没有贡献。每个非零列可取 $(1,0),(0,1),(1,1)$ 或其相反数。把负列上的二进制选择取补，相当于对记录集作固定平移。记三种无向列的重数为 $a,b,c\in\mathbb N$，允许重数为零。平移后的记录集为

$$
R(a,b,c)=\{(i+k,j+k):i,j,k\in\mathbb N,\ i\le a,\ j\le b,\ k\le c\}.
$$

::: {.theorem #thm-ou-relative-record-count title="整数记录的准确数目" lean="D5/S3/Combinatorics/Lattices/RelativePhaseRecordCapacity.record_count"}
对任意 $a,b,c\in\mathbb N$，$|R(a,b,c)|=1+a+b+c+ab+ac+bc$。
:::

::: proof
把 $(a+1)\times(b+1)$ 的矩形点阵依次平移 $(k,k)$，$0\le k\le c$。每次平移增加一条有 $a+1$ 个点的上边和一条有 $b+1$ 个点的右边，两边共用一个角点。此前的点阵都达不到这两条新边，而上一层点阵覆盖了本层的其余部分。初始点阵有 $(a+1)(b+1)$ 个点，故总数为 $(a+1)(b+1)+c(a+b+1)$。当 $a=b=0$ 时，两条新边合为同一个点。 完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-relative-record-bound title="给定有效时隙数的容量上界" lean="D5/S3/Combinatorics/Lattices/RelativePhaseRecordCapacity.balanced_bound"}
记 $m=a+b+c$ 为有效时隙数，$M(m)=1+m+\lfloor m^2/3\rfloor$。对任意三种重数，$|R(a,b,c)|\le M(m)$。
:::

::: proof
$m^2-3(ab+ac+bc)=\big((a-b)^2+(a-c)^2+(b-c)^2\big)/2\ge0$。对整数 $ab+ac+bc$ 取上界即得。 完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-relative-record-zero title="有效时隙数为 $3q$ 时的达成" lean="D5/S3/Combinatorics/Lattices/RelativePhaseRecordCapacity.attain_zero"}
每个 $q\in\mathbb N$ 都满足 $|R(q,q,q)|=M(3q)$。
:::

::: proof
取 $(a,b,c)=(q,q,q)$。三组两两乘积都是 $q^2$，其和为 $3q^2=(3q)^2/3$。代入准确计数式得到 $1+3q+3q^2=M(3q)$。 完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-relative-record-one title="有效时隙数为 $3q+1$ 时的达成" lean="D5/S3/Combinatorics/Lattices/RelativePhaseRecordCapacity.attain_one"}
每个 $q\in\mathbb N$ 都满足 $|R(q,q,q+1)|=M(3q+1)$。
:::

::: proof
取 $(a,b,c)=(q,q,q+1)$。两两乘积和为 $q^2+2q(q+1)=3q^2+2q$，而 $(3q+1)^2=3(3q^2+2q)+1$。因此该和等于 $\lfloor(3q+1)^2/3\rfloor$，代入准确计数式便达到 $M(3q+1)$。 完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-relative-record-two title="有效时隙数为 $3q+2$ 时的达成" lean="D5/S3/Combinatorics/Lattices/RelativePhaseRecordCapacity.attain_two"}
每个 $q\in\mathbb N$ 都满足 $|R(q,q+1,q+1)|=M(3q+2)$。
:::

::: proof
取 $(a,b,c)=(q,q+1,q+1)$。两两乘积和为 $2q(q+1)+(q+1)^2=3q^2+4q+1$。由 $(3q+2)^2=3(3q^2+4q+1)+1$ 得到所需的整数商，准确计数式给出 $M(3q+2)$。 完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-relative-record-exist title="每个有效时隙数的容量都能达到" lean="D5/S3/Combinatorics/Lattices/RelativePhaseRecordCapacity.exists_attain"}
每个 $m\in\mathbb N$ 都存在 $a,b,c\in\mathbb N$，使 $a+b+c=m$ 且 $|R(a,b,c)|=M(m)$。
:::

::: proof
按 $m$ 除以三的余数选取上面的重数组合。三者的两两乘积和依次为 $3q^2$、$3q^2+2q$、$3q^2+4q+1$，恰为各自的 $\lfloor m^2/3\rfloor$。 完整证明由 Lean 内核检查。
:::

例如 $M(12)=61$，$M(13)=70$。六位地址足以逐一登记第一种最优排程中的全部记录，第二种最优排程需要更多地址。

`ARGUED` 设完整输入字有 $D$ 个时隙，其中 $m$ 个有效。若还要求从记录恢复 $B$ 的总数，也就恢复了循环直角数 $D+\#B$，约束会进一步收紧。零列可隐藏一个 $B$；一对反向列可隐藏两个 $B$；三种无向列各出现一次时，三列间必有系数均为 $\pm1$ 的零和关系，关系两侧所选位数奇偶不同。反之，若只用至多两种独立方向且每类朝向固定，可以从两个坐标解出各类的 $B$ 数。在这样的掩码排程中，容量的最大值为 $(1+\lfloor D/2\rfloor)(1+\lceil D/2\rceil)$。$D=14$ 可恰好填满 $64$ 个地址，并对每个记录保留总直角数。 [整数掩码模型](https://github.com/the-omega-institute/trureturing-requests/issues/1391)

<a id="mirror-arc-qomega-partial-spin-reference"></a>

**有限可见度的参考臂能认出旋量符号，也能认出整条路线吗？** `MODEL / ARGUED` 对[六次择面的 $64$ 条等时路线](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-face-spin)，给出精确的终点切标架，再用该标架的一个指定提升校准参考臂。设两种符号在平衡参考臂上给出 $(I\pm v\sigma_x)/2$，$0\le v\le1$ 是可见度。两个矩阵可同时对角化。若一个标架上的两种提升分别有 $a\ge b$ 条路线，则对符号的正确猜测数按概率加权为 $(a+b+\max(a-b,v(a+b)))/2$。在 $v<(a-b)/(a+b)$ 时，始终报告较常见符号可达最优值。

`CERT` 对全部 $64$ 个词计数，$(a,b)=(5,1),(4,1),(7,0),(1,1),(2,2),(8,0)$ 的标架数依次为 $4,2,2,2,1,1$。求和并除以 $64$ 得到猜符号的正确率；$v=0,1/2,1$ 时分别是 $54/64,7/8,1$。如果要求答对完整六步词，每个单词的先验都相等，同一提升内仍无法区分单词。只有一个符号的标架对总分子贡献 $1$，两种符号齐全的标架贡献 $1+v$。因此完整路线的最优恢复率恰为 $(12+9v)/64$。这里所求的是给定单次参考臂输出及精确标架时的判准率。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406806915)

<a id="mirror-arc-qomega-spin-odd-spectrum"></a>

**对反号敏感的观察者还在同一条谱线上吗？** `CERT` 对[两面回路的旋量提升](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-face-spin)，在 $48$ 个元素上各沿 $x,y$ 左乘一次构造计数矩阵。偶函数给出原来的 $24$ 标架读数。在满足 $f(-g)=-f(g)$ 的 $24$ 维空间中，$n$ 次幂的迹为 $24(w_n(1)-w_n(-1))$，$w_n$ 为带符号的整数词数。计算至 $n=24$，再用牛顿恒等式得特征多项式 $z^8(z^2+1)^4(z^4-2z^2+9)^2$。四次因子的根满足 $z^2=1\pm2\sqrt{-2}$，模为 $\sqrt3$。以同一个 $u=2^{-s}$ 计时，这些模态的极点落在 $\Re s=\log_2\sqrt3$。

`ARGUED` 记 $P_n$ 为只知终点标架时猜中带符号提升的最优概率。对每个对径类取两种提升词数之差的绝对值，再除以全部词数并求和，得 $d_n=2P_n-1$。独立等概率择面给出单位四元数的均值 $((x+y)/2)^n$，其模为 $(\sqrt3/2)^n$。把均值按对径类求和，三角不等式给出 $d_n\ge(\sqrt3/2)^n$。另一方面，$d_n$ 是反号奇子空间上归一化转移矩阵幂作用于初始差向量所得的范数，常数因子与 $n$ 无关。有限维矩阵幂的谱半径界给出 $\limsup d_n^{1/n}\le\sqrt3/2$。故猜测优势的精确指数为 $\lim_{n\to\infty}(2P_n-1)^{1/n}=\sqrt3/2$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406595747)

<a id="mirror-arc-qomega-coherent-word-recombination"></a>

**记录路线后，六拍相干束在出口重新合成的概率是多少？** `MODEL` 等幅制备六位路径寄存器，让每个词 $w$ 条件施行其[旋量提升](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-face-spin) $U_w$ 于单位态 $\psi$。把所选记录复制到相互正交的指针态，最后把路径寄存器投影回初始均匀态，指针不读。以 $R$ 标记不同记录，出口概率是 $4^{-6}\sum_R\|\sum_{w\in R}U_w\psi\|^2$。每条路径从制备和末次投影各得振幅因子 $1/8$。

`CERT / ARGUED` 无指针时，概率是 $(3/4)^6$，因为 $\|(x+y)/2\|^2=3/4$。只记录终点标架时，按两种旋量的词数 $a,b$ 求和，出口概率为 $\sum(a-b)^2/4096=61/1024$。若再记录旋量符号，则为 $\sum(a^2+b^2)/4096=39/512$。区分相反符号后，这个出口失去一部分相消干涉，读数因而升高。每个词都单独留存时，出口概率为 $1/64$。

若记录终点标架，并对其中一方提升的词另加相位 $e^{i\theta}$，读数为 $(78-17\cos\theta)/1024$，交换标架的正负代表给出相同结果。固定素数 $p$，取 $\theta=\gamma\log p$，在 $0<\gamma\le T$ 的非平凡零点上按重数等概率抽取。由[冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)和[尖截断兰道和](appendix-c.md#尖截断的陆道和)，平均读数为 $78/1024+17T\log p/(2048\pi\sqrt p\,N(T))+O_p(\log^2(3T)/N(T))$。共轭配对保留相同余弦读数。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406896381)

<a id="mirror-arc-qomega-sharp-record-separation"></a>

**量到什么精度，才能把三探针留下的不同路线记录分开？** `MODEL / ARGUED / CERT` 沿用[相对字记录](#mirror-arc-qomega-relative-word-capacity)。取无外部方位读出、共同初相位及内部弧参数，令 $b_0=c_{\rm arc}R/2>0$。两条整数记录之差为 $(u,v)$，其有效密度矩阵的迹距离（迹范数的一半）为

$$
T(u,v)=2b_0^2\sqrt{\sin^2(u\delta/2)+\sin^2(v\delta/2)+\sin^2((u-v)\delta/2)}.
$$

这来自重量一、二两个块的秩一外积差。设三个掩码方向的计数为 $a,b,c$，至少一个非零。全部可实现差恰满足 $|u|\le a+c,\ |v|\le b+c,\ |u-v|\le a+b$。事实上，要找的公共位移 $k$ 须属于三个整数区间 $[-c,c]$、$[u-a,u+a]$、$[v-b,v+b]$。以上三条件正是区间两两相交，最大左端点给出共同整数。

令 $h$ 为三个上界的中位数。不同记录间的最小迹距离恰为

$$
T_{\min}=2\sqrt2\,b_0^2\min_{1\le j\le h}|\sin(j\delta/2)|.
$$

三项中至少两个的整数上界不超过 $h$。若两项均非零，各给一份平方下界；若其中一项为零，其余两项绝对值相等且也在该界内。令上界最小的一项为零，把另外两项的绝对值取为极小化的 $j$ 即能达成。给定估计态，迹距离误差严格小于 $T_{\min}/2$ 可唯一解码最近记录。误差等于该值时，最近两态的等权混合可同时解释为两种输入。

在原生右 $k$ 轴、$\nu=1/2$ 时，$h\le24$ 的极小值由 $j=1$ 给出，$T_{\min}\approx0.02037296$。到 $h=25$，第 $25$ 次转动逼近整圈，$T_{\min}$ 骤降到约 $0.00115911$。同为 $37$ 拍，$(12,12,13)$ 留下 $494$ 种记录并进入这一近重合区；改用 $(11,13,13)$ 仍有 $493$ 种记录，并保住原间距。区分记录所需的精度由排程与相位绕圈共同决定。[完整整数差集与区间复算](https://github.com/the-omega-institute/trureturing-requests/issues/1391#issuecomment-7395076751)

<a id="mirror-arc-qomega-nested-prime-frame"></a>

**穿过喉道后，什么读数能检验前一帧的相位是否仍可调用？** 若每个 $64$ 槽原胞都采用[六素数相位](#mirror-arc-qomega-six-prime-frame-harmonics)，且在最后一次信号测量前丢弃一切旧参照，单帧的素数平方仍无匹配边。若让 $r$ 帧共用同一零点相位并保留联合相干参照，六个素数的可用指数则为 $\{0,\ldots,r\}^6$。固定有限 $r$ 并令零点目录高度增长。沿一根素数轴读取 $p^h$ 时，步长为 $h$ 的最长链有 $\lfloor r/h\rfloor+1$ 个位置，可见度因子的最优值为 $\cos(\pi/(\lfloor r/h\rfloor+2))$。平方频率在一帧时为零，在两帧时首次达到 $1/2$。这个比较指定了跨帧共用相位和相干存储两项资源。

若先制备同一个参照，再任由观察者选取非零指数偏移 $d\in\{-1,0,1\}^6$，则对所有方向能保证的最优可见度因子恰为 $\cos^6(\pi/(r+2))$。只对六维都非零的方向在整体反号下取 $32$ 项平均，就得到六个链算符 $A/2$ 的张量积，其中 $A$ 为路径 $0,\ldots,r$ 的邻接矩阵。其算符范数给出上界。取六条链正弦振幅的张量积，每个偏移所得因子是 $\cos^{|\operatorname{supp}d|}(\pi/(r+2))$，全部 $728$ 个有向请求达到所需下界。$r=1,2,4$ 时最坏方向分别为 $1/64,1/8,27/64$。这个实振幅最优值也是有理射影制备的上确界。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401817783)

<a id="mirror-arc-qomega-record-copy-cost"></a>

**第 $25$ 次转动的近重合要多制备多少个原胞才能分辨？** `MODEL / ARGUED / CERT` 对[最近的两种记录](#mirror-arc-qomega-sharp-record-separation)取等先验，重复独立制备，每份先丢弃共同方位，即按汉明重量作未读投影。允许对这些有效态的张量幂联合读出。记单份两态的迹距离为 $T$，单因子对角元为 $a,d$，非对角幅度为 $b_0$。令 $h=ad+2b_0^2,\ \ell=ad-b_0^2$。在重量一块，去掉公因子 $a$ 后，每个候选都在一条相位本征线上取值 $h$，在正交补上取值 $\ell$；重量二块同样去掉因子 $d$。这两条本征线之间的重叠度 $f$ 满足 $T^2=9b_0^4(1-f)$。

量子切尔诺夫系数 $\min_{0\le s\le1}\operatorname{Tr}(\rho^s\sigma^{1-s})$ 的变项正比于 $h^s\ell^{1-s}+\ell^s h^{1-s}$，算术–几何平均给出极小点 $s=1/2$。对两个活动权重块分别求和，再加上共同的一维端口，得到系数 $Q$ 及根保真度 $F=\|\sqrt{\rho}\sqrt{\sigma}\|_1$：

$$
Q=1-\frac{T^2}{(\sqrt h+\sqrt\ell)^2},\qquad F=1-h-\ell+\sqrt{(h+\ell)^2-T^2}.
$$

第二式可在两条本征线张成的二维空间用迹与行列式复算。对 $n$ 次独立制备，最优错误率介于 $(1-\sqrt{1-F^{2n}})/2$ 与 $Q^n/2$ 之间，渐近错误指数为 $-\log Q$。[量子切尔诺夫界](https://doi.org/10.1103/PhysRevLett.98.160501)、[保真度与迹距离界](https://arxiv.org/abs/quant-ph/9712042)

原生右 $k$ 轴、$\nu=1/2$ 时，$j=1$ 的最近态对要把错误率压至 $5\%$，至少须 $1\,971$ 份，$5\,294$ 份足够；$j=25$ 的新近态对至少须 $609\,142$ 份，$1\,635\,513$ 份足够。这里的两个数分别是必要和充分界，所问的是事先给定的一对候选记录。[整数门槛与区间复算](https://github.com/the-omega-institute/trureturing-requests/issues/1391#issuecomment-7395205538)

<a id="mirror-arc-qomega-throat-square-memory"></a>

**只用一个素数位，能量出[跨帧参照](#mirror-arc-qomega-nested-prime-frame)究竟保留了多少相干性吗？** 固定其余五位，让 $h$ 帧共用同一纵坐标，并读取 $p^h$。在目录高度增长的极限中，唯一匹配边连接 $0^h$ 与 $1^h$。归一化可见度就是 $|\rho_{0^h,1^h}|$。由正性它至多为 $1/2$，两端字的等幅叠加达到上界。若每个纯分量只在至多 $k$ 帧的块内纠缠，跨块取积，不同分量可取不同分块，则凸混合的上界为 $2^{-\lceil h/k\rceil}$。这是因为每块的对应矩阵元至多为 $1/2$，而这些矩阵元相乘。分成最少块、各块取两端字的等幅叠加可达上界。若第 $j$ 帧的独立相位阻尼把非对角元乘 $\lambda_j\in[0,1]$，所有这些读数都再乘 $\prod_j\lambda_j$。两帧无阻尼时，可分态上限为 $1/4$，两帧联合叠加可达 $1/2$。

在有限目录中也可校准完全重置的背景。记 $c_j=\mathbb E_T\cos(j\gamma\log p)$，正负纵坐标对称取样。若较早的一位彻底去相干且只剩与所抽零点独立的经典标记，则可对各标记分别优化新的单位参照。一般地，对电荷 $0,d$ 上的纯态，令 $x,y$ 为两槽概率，$x+y=1$。平方信号的归一化可见度平方为 $c_2^2+xy(c_{2+d}^2+c_{2-d}^2-2c_2^2+2|c_2^2-c_{2+d}c_{2-d}|)$，由二阶矩阵的迹范数公式直接得到。括号非负，故等权最大。重置模型取 $d=1$，两帧的两端字联合叠加取 $d=2$。在前十万个正零点及其共轭上取 $p=13$，前者上限约为 $0.045714$，后者实得约 $0.500647$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401817783)

<a id="mirror-arc-qomega-phase-informed-reset"></a>

**若第一帧在重置前已经测过相位，平方频率还能指认相干记忆吗？** 沿用[两帧平方实验](#mirror-arc-qomega-throat-square-memory)，只启用一个素数位，两帧各有一次 $U_\phi=\operatorname{diag}(1,e^{i\phi})$ 曝光。允许第一帧对量子位作任意测量，将经典结果 $m$ 交给第二帧，由后者选取新的单位参照并与平方信号联合读出。等先验下用信号对比度 $b>0$ 归一化可见度。当共同相位均匀未知时，此协议的最优值恰为 $1/4$。若第一帧的输入为 $\rho$，测量效果为 $E_m$，结果概率 $w_m(\phi)$ 的一次傅里叶系数模长为 $|\rho_{01}(E_m)_{10}|$。由正性、效果之和为单位矩阵及柯西不等式，所有模长之和至多 $1/2$。在第二帧还须乘一个至多 $1/2$ 的非对角元才能匹配二次谐波。第一帧等幅制备并测量余弦，得到概率 $(1\pm\cos\phi)/2$；传这一个二值结果，第二帧取等幅参照即可达界。跨帧保留一个量子位并让它连续受两次曝光，可达 $1/2$。

对有限共轭零点目录，写 $c_j=\mathbb E_T\cos(j\phi)$。第一帧各结果可写成 $\alpha_m[1+\operatorname{Re}(t_m e^{-i\phi})]$，$|t_m|\le1,\ \sum_m\alpha_m=1,\ \sum_m\alpha_m t_m=0$。记 $z_j=c_j+(t_m c_{j-1}+\bar t_m c_{j+1})/2$、$(a,u,v)=(z_2,z_3,z_1)$。第二帧最优归一化读数是对 $f(t_m)=\sqrt{2|a|^2+|u|^2+|v|^2+2|a^2-uv|}/2$ 作 $\alpha_m$ 加权平均。对前十万个正纵坐标及其共轭取 $p=2,3,13$，区间多项式检验给出覆盖整个单位圆盘且在 $t_m=\pm i$ 取等的仿射上界。因此只测正弦端口、传递一个比特即为最优。三种素数的值分别约为 $0.279664,0.281451,0.269475$。在 $p=13$，若第一帧留下的记录独立于相位，上限约为 $0.045714$；若保留量子位，两次相干曝光可实得 $0.500647$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401945206)

<a id="mirror-arc-qomega-harmonic-classical-cuts"></a>

**在同一素数相位上走 $h$ 次，端点读数记得中途有多少次经典切割吗？** 将[第一帧可以先测相位的实验](#mirror-arc-qomega-phase-informed-reset)推广到 $h$ 次单位曝光。所有曝光共用一个均匀未知相位，最终信号的相位为 $h\phi$。预先将曝光分成 $g$ 个非空连续段，段长之和为 $h$。段内可保留量子辅助态并作与未知相位无关的相干控制。段间测量并丢弃所有量子记忆，可携带任意经典记录。以信号对比度归一化后，最高谐波的最优可见度为 $2^{-g}$。因此相同的曝光总数和相同的终点相位仍允许不同的读数。

长 $k$ 的一段内，纯态输出可写作 $\sum_{j=0}^k e^{ij\phi}v_j$。平均归一化给出 $\sum_j\|v_j\|^2=1$。对该段末的测量效果 $E_m$，其结果概率的最高傅里叶系数模长为 $|\langle v_0,E_m v_k\rangle|$。对所有结果求和，由两次柯西不等式至多为 $\|v_0\|\|v_k\|\le1/2$。最后一段用最高系数算符的迹范数，也至多 $1/2$。各段要共同达到 $h$ 次谐波，每段必须用足本段的最高频率。沿历史相乘、对所有历史求和就给出 $2^{-g}$。要达到它，每段只需令同一个等幅量子位经历该段全部曝光；段末读取余弦端口，跨切口只保存先前端口符号的累积乘积。$h=3$ 时，三次连续、先一后二或先二后一、以及三段各一次，分别给出 $1/2,1/4,1/8$。固定有限 $h$ 时，同一素数的零点相位渐近均匀，给出相同的极限读数。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401983983)

<a id="mirror-arc-qomega-cayley-third-cut"></a>

**已经匹配零点相位的前两矩，怎样在第三次曝光时看见差别？** 取对称相位 $z=e^{\pm i\gamma\log p}$，记 $X=\operatorname{Re}z,\ m=\mathbb EX,\ s=\mathbb EX^2$，设 $-1<m<1$。所有具有这些矩的共轭对称相位律，其第三余弦矩 $c_3=4\mathbb EX^3-3m$ 的精确上界为 $U=4[s-(s-m)^2/(1-m)]-3m$。令 $u=(m-s)/(1-m)$，展开 $\mathbb E(1-X)(X-u)^2\ge0$ 即得此界，取支撑 $\{1,u\}$ 且匹配均值的概率律达到上界。内点 $u$ 在单位圆上对应一对共轭相位。由[冻结的 Cayley 三阶分离定理](lean:D5/S3/Weil/CayleyLaguerre/CayleyThirdHarmonicSeparator.cayley_third_harmonic_separator)，源目录上以这三个相位为根的首一三次多项式，其模平方均值恰为 $2(U-c_3)$。同理以 $-1$ 为端点得下界 $4[-s+(s+m)^2/(1+m)]-3m$。

对等先验的两个候选律，只要前两阶复矩完全匹配，两次以内的单位相位曝光就给出相同的所有结果概率，因为每个概率的傅里叶次数都不超过曝光数。做三次曝光且按[经典切口](#mirror-arc-qomega-harmonic-classical-cuts)预分为 $g$ 个相干段时，最优单轮判对概率恰为 $1/2+|\Delta c_3|/2^{g+1}$。测量效果最高系数的模长和至多 $2^{-g}$，各段独立读余弦端口并取符号乘积达到此界。在前十万个正纵坐标及其共轭上取 $p=13$，源目录的 $c_3$ 约 $-0.0063361$，匹配上界 $U$ 约 $0.996530$。对这两个相位律，三次曝光全程相干、途中一次经典切割及两次经典切割，判对率分别约为 $0.75072,0.62536,0.56268$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402369557)

## 副本数与方向信息

<a id="mirror-arc-qomega-bilateral-hopf-cuts"></a>

**同一原胞，固定左卦与固定右卦各能看见多少？** `MODEL / ARGUED` 在《量子几何》§38.18 的原生双侧门中，取有理制备 $q=[1:2:3:4]$。左右卦各取八个旋子 $u_\sigma=(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2$，输出 $g=u_\sigma q\bar u_\tau$。用同一根单位观察轴 $n$ 读取有向霍普夫向量 $g n\bar g/\|g\|^2$。在 $n=i$ 固定左卦时，右侧八个地址两两同读，等权叠加分为四对。反过来固定右卦，左侧八个地址给出八个不同读数。设环境把不同读数复制到两两正交的记录，随后丢弃记录。大小为 $k$ 的地址类在约化密度矩阵中留下一块各项皆为 $1/8$ 的方阵，其唯一非零本征值为 $k/8$。两种切片的纯度因此分别为 $1/4$ 和 $1/8$。八维矩阵原有的 $56$ 个有序非对角项，在第一种切片还有 $8$ 项存留，在第二种切片全部消失。若按比例 $\eta$ 将这个记录信道与恒等信道混合，则两者的线性熵分别为 $\tfrac34\eta(2-\eta)$ 与 $\tfrac78\eta(2-\eta)$。

观察轴可以选在哪里？两个地址 $g,h$ 同读，等价于相对四元数 $\bar h g$ 与 $n$ 交换。本例的 $64$ 个输出旋子在射影空间两两不同，故每对只贡献一条例外轴线 $\mathbb R\,\operatorname{Im}(\bar h g)$。

`CERT` 固定上述有理制备，对全部 $2016$ 对地址作整数约分，得到 $367$ 条例外线。其中 $272$ 条各留下 $60$ 个不同读数，$88$ 条各留下 $56$ 个，另 $7$ 条各留下 $32$ 个。将轴取在 $(1,1,0)$ 方向，每一行、每一列都能区分八个地址，同时隐藏左右两卦仍有八对混淆。沿 $(1,2,0)$ 方向，同一仪器一次区分全部 $64$ 门，输出单位向量间最小弦距平方为 $2/375$。这里的时钟和引力诠释仍需各自给出动力学，计数只使用有向读数及所声明的记录信道。[完整有理计算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397249297)

**有向霍普夫读数相近，两个旋子能相距多远？** `MODEL / ARGUED` 沿刚才的极 $p=(i+2j)/\sqrt5$，$1$ 和 $(2+i+2j)/3$ 都是与 $p$ 交换的有理单位旋子，所以读数都是 $p$。换一根极，有时能把所有有理单位旋子区分到只差整体符号。即便如此，单极在任意正容差下仍可混淆相距最远的一对。要使读数之差趋零时旋子间距一致趋零，充要条件是至少有两极不平行。

取 $Q=S^3\cap\mathbb Q^4$，只把 $q$ 与 $-q$ 视为同一状态。任取有限列 $P=(p_1,\ldots,p_m)$，$m\ge1$，每个极都是实三维空间中的单位向量，视为纯虚四元数。记录 $\Phi_P(q)=(q p_j\bar q)_{j=1}^m$，保留各向量的正负。用欧氏范数，对 $q,r\in Q$ 和实数 $\varepsilon\ge0$ 定义

$$
\begin{aligned}
d(q,r)&=\min\{\|q-r\|,\|q+r\|\},\\
\delta_P(q,r)^2&=\sum_{j=1}^m\|q p_j\bar q-r p_j\bar r\|^2,\\
\omega_P(\varepsilon)&=\sup\{d(q,r)\mid q,r\in Q,\ \delta_P(q,r)\le\varepsilon\}.
\end{aligned}
$$

这里 $\delta_P\ge0$，每个通道等权计入，重复的极和互为对径的极都分别计数。歧义模 $\omega_P$ 比较两个来自 $Q$ 的读数，不涉及对任意含噪报告的估计。

每个极都给出一个垂直于它的平面。把相对旋子的虚部投影到这个平面，投影长度的两倍就是该通道的弦距。令 $A=\sum_{j=1}^m(I_3-p_jp_j^\top)$，记其最小特征值为 $\lambda$，对应特征空间为 $E$，并记 $K=\ker A$。设 $\tau=2\sqrt\lambda$，$D(t)=\sqrt{2-2\sqrt{1-t^2}}$（$0\le t\le1$）。精确的歧义模为

$$
\omega_P(\varepsilon)=
\begin{cases}
0 & \varepsilon=0,\ K\cap\mathbb Q^3=\{0\},\\
\sqrt2 & \varepsilon=0,\ K\cap\mathbb Q^3\ne\{0\},\\
D(\varepsilon/\tau) & 0<\varepsilon\le\tau,\\
\sqrt2 & \varepsilon>\tau.
\end{cases}
$$

当 $\tau=0$ 时第三种情形为空。上确界能否取到，还要看有理向量能在哪些方向上达到指定的长度。

**从相对旋子读出两种距离。** 依《OMEGA MATH》第 3.2、5.3 节，非零有理四元数 $b$ 的伴随作用为 $\operatorname{Ad}(b)x=bx\bar b/N(b)$，其中 $N(b)=b\bar b=\|b\|^2$。给出同一作用的两个代表之商与 $i,j,k$ 都交换，故虚部为零，商为非零有理数。要把 $b$ 乘以有理数变成单位旋子，乘数必须是 $\pm1/\sqrt{N(b)}$。故射线上的单位代表 $\pm b/\sqrt{N(b)}$ 属于 $Q$ 当且仅当 $N(b)$ 是有理平方数。比如 $N(1+i)=2$，故该射线不在 $Q/\{\pm1\}$ 中。

哈密顿乘法给出 $N(xy)=xy\bar y\bar x=N(x)N(y)$，对实坐标也成立。因此乘单位四元数保距。乘法与共轭还保持有理性。固定任意 $r\in Q$，令 $h=\bar r q=a+v\in Q$，实部为 $a$，虚部为 $v$。反过来每个 $h\in Q$ 都给出 $q=rh\in Q$。这里 $a=\langle r,q\rangle$，$a^2+\|v\|^2=1$，从而 $d^2=2-2|a|$，即 $d=D(\|v\|)$。改变一个提升的符号只使 $h$ 整体反号。

将两读数之差用 $\bar r$ 共轭，再右乘 $h$。对纯虚向量有 $xy=-x\cdot y+x\times y$，故

$$
\begin{aligned}
\|q p_j\bar q-r p_j\bar r\|&=\|h p_j-p_j h\|=2\|v\times p_j\|,\\
\delta_P^2&=4v^\top A v\ge \tau^2\|v\|^2.
\end{aligned}
$$

事实上 $x^\top A x=\sum_j\|x\times p_j\|^2$，所以 $A$ 半正定，$K=\bigcap_j\mathbb R p_j$。在实对称矩阵 $A$ 的正交归一特征基中，二次型按各特征值加权求坐标平方和，故上式取等号当且仅当 $v\in E$，包括最小特征值有重数的情形。于是 $\lambda=0$ 当且仅当所有极共线，单极也在此列。

这也给出 [C.7.2 的双探针重建](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-rational-quarter-turn-parity)。单位四元数的共轭作用保持乘积，因而保持叉积。已知两个不平行的极的像，便能求出它们的叉积的像，从而确定旋转在一组基上的作用。恰有两极时，令 $z=p_1\cdot p_2$。若不平行，$p_1\pm p_2$ 分别是 $2I_3-A$ 的特征向量，特征值为 $1\pm z$，垂直于两极的方向对应 $0$。故 $\lambda=1-|z|$，平行时也成立。

**零容差下的纤维。** 与 $r$ 同读的旋子恰为 $rh$，其中 $h=a+v\in Q$ 且 $v\in K$。在实单位球面上，若 $K$ 是直线，相对旋子组成整圆，取该线上的纯虚单位旋子便达到直径 $\sqrt2$。在 $Q$ 中，若 $K\cap\mathbb Q^3=\{0\}$，则只剩 $\pm r$，最大距离为零。例如单极 $(1,\sqrt2,0)/\sqrt3$ 的轴线上，非零向量的第二坐标与第一坐标之比为无理数。

若 $K$ 含非零有理向量，清分母可写成 $K=\mathbb R b$，$b$ 是非零整向量，记 $B=\|b\|^2$。比较 $b$ 的一个非零坐标可知 $v=c b$，$c\in\mathbb Q$。方程 $a^2+Bc^2=1$ 除 $h=-1$ 外的全部有理解由下式给出。代入可验，反解为 $u=c/(1+a)$。

$$
h(u)=\frac{1-Bu^2+2u b}{1+Bu^2},\qquad u\in\mathbb Q.
$$

让有理数 $u$ 趋于 $1/\sqrt B$，则 $a\to0$，距离趋于 $\sqrt2$，而读数始终相同。取到直径要求且只要求 $a=0$，即 $v=\pm b/\sqrt B$。这恰在 $B$ 是完全平方数时可行，因为整数的有理平方根约分后分母只能为一。

**正容差下怎样逼近？** 对 $k=2,3$，有理点在 $S^k$ 上稠密。考察映射

$$
x\longmapsto \frac{(1-\|x\|^2,2x)}{1+\|x\|^2},\qquad x\in\mathbb R^k.
$$

由 $(1-z)^2+4z=(1+z)^2$（$z=\|x\|^2$）可知，像落在单位球面上，有理参数给出有理点。除本身有理的 $(-1,0)$ 外，点 $(s,y)$ 的原像为 $y/(1+s)$。逐坐标用有理数逼近原像，再用映射的连续性即得。

取 $E$ 中的实单位向量 $e$。当 $0<\varepsilon\le\tau$ 时，令 $t=\varepsilon/\tau$。由 $\delta_P\ge\tau\|v\|$ 得 $\|v\|\le t$，而 $D$ 严格递增，故 $d\le D(t)$。实旋子 $\sqrt{1-t^2}+te$ 达到此界。

为免逼近时越界，先取 $t_n=(1-1/n)t$，$n\ge2$。实旋子 $\sqrt{1-t_n^2}+t_ne$ 的读数差为 $\tau t_n<\varepsilon$。因读数差的平方是连续二次型，可在每个这样的旋子距离 $1/n$ 以内选取仍满足严格不等式的 $h_n\in Q$。于是 $d(rh_n,r)\to D(t)$，包括 $t=1$ 的端点。

当 $\varepsilon>\tau$ 时，即使 $\lambda=0$，也可在 $S^2$ 上选取充分接近 $e$ 的有理单位向量 $v$，因为 $4e^\top A e=4\lambda<\varepsilon^2$。取 $h=v$ 即达到直径。反过来，达到直径必有 $a=0$，所以所有极值点都由满足 $4v^\top A v\le\varepsilon^2$ 的有理单位向量 $v$ 给出。

**正容差不超过临界值时，何时取到上确界？** 设 $0<\varepsilon\le\tau$，$t=\varepsilon/\tau$。要使 $d=D(t)$，必须有 $\|v\|=t$，于是 $\varepsilon\ge\delta_P\ge\tau t=\varepsilon$ 迫使 $v\in E$。反过来，所有这样的 $v$ 配上 $a=\pm\sqrt{1-t^2}$ 都给出实极值点。在 $Q$ 上，充要条件为

$$
\sqrt{1-t^2}\in\mathbb Q,\qquad
t^2=\left\|\sum_{\ell=1}^k c_\ell b_\ell\right\|^2,\quad c_\ell\in\mathbb Q,
$$

其中 $b_1,\ldots,b_k$ 为 $E\cap\mathbb Q^3$ 的任一有理基。这是因为每个有理极值点的 $v$ 都能按此基展开，反之取 $v=\sum_\ell c_\ell b_\ell$ 即可。若 $k=0$，则只能逼近。若 $k=1$，长度条件等价于 $t^2/\|b_1\|^2$ 是有理平方数。当 $\varepsilon=\tau$ 时，条件简化为 $E$ 含有理单位向量。

即使整个空间都是最小特征空间，也不能省去长度条件。取三个坐标单位向量为极，则 $A=2I_3$。在 $\varepsilon=\sqrt{30}/2$ 处，$t^2=15/16$，所需的 $|a|=1/4$ 是有理数。若存在这样的有理 $v$，将 $4v$ 通分写成 $(X,Y,Z)/H$，便有 $X^2+Y^2+Z^2=15H^2$。若 $H$ 为偶数，模 $4$ 可知三个分子全偶，可同时除以二，直至 $H$ 为奇数。此时右边模 $8$ 为 $7$，而平方数模 $8$ 只能为 $0,1,4$，任取三项相加也得不到 $7$。

**长度条件的有限检验。** 给定这组基并确认标量条件后，$t^2$ 已是有理数。这里不假定能从任意实数输入求出全部有理关系。设 $k>0$，对基作格拉姆–施密特正交化。投影系数是内积与模方之比，仍为有理数。正交基不作单位化，则向量的长度平方是各坐标平方按基向量模方加权的和。将坐标写成 $x/H$，把权重与 $t^2$ 同乘公分母，得到

$$
x^\top Lx=B_0 H^2,\qquad x\in\mathbb Z^k,\quad H\in\mathbb Z_{>0},
$$

其中 $L$ 是正定整对角阵，$B_0$ 是正整数。取正整数 $M$ 使 $M^2>\operatorname{tr} L$。若有解，最小的 $H$ 不超过 $M^k$，而方程随即界定每个分子的范围。

假设最小的 $H$ 反而更大。将 $jx/H$（$0\le j\le M^k$）的逐坐标小数部分放入单位立方体的 $M^k$ 个边长 $1/M$ 的半开小立方体。其中两项同格，相减得整数 $1\le d_0\le M^k<H$ 和 $y\in\mathbb Z^k$，使 $z=y-d_0x/H$ 的每个坐标绝对值小于 $1/M$。若 $z=0$，$(y,d_0)$ 已使分母变小。否则 $0<z^\top Lz<\operatorname{tr}(L)/M^2<1$。

写 $C=\operatorname{diag}(L,-B_0)$，$F(X)=X^\top CX$，$X=(x,H)$，$Y=(y,d_0)$。令 $W=F(Y)X-2(X^\top CY)Y$。展开得 $F(W)=F(Y)^2 F(X)=0$。整向量 $W$ 的末坐标为

$$
HF(Y)-2d_0 X^\top CY=H z^\top Lz,
$$

其中用到了 $x^\top Lx=B_0 H^2$。它严格介于 $0$ 和 $H$ 之间，与最小性矛盾。

**稳定性的界线。** 若 $\lambda=0$，每个 $\varepsilon>0$ 都允许在任意固定的 $r$ 处取到直径。特别地，若共线的极没有非零有理方向，取 $\varepsilon=1/n$ 便知，虽能精确辨认状态，定义在读数像集上的逆映射却处处不连续。

若 $\lambda>0$，由 $D(t)/t=\sqrt{2/(1+\sqrt{1-t^2})}$（$t>0$）得到

$$
\lim_{\varepsilon\downarrow0}\frac{\omega_P(\varepsilon)}{\varepsilon}
=\frac{1}{2\sqrt\lambda}.
$$

全局最优常数则由 $\|v\|^2=(1-|a|)(1+|a|)$ 给出。

$$
\delta_P^2\ge 2\lambda(1+|a|)d^2\ge 2\lambda d^2.
$$

当 $d>0$ 时，$d\le\delta_P/\sqrt{2\lambda}$ 取等号当且仅当 $h$ 是 $E$ 中的纯虚有理单位旋子。让纯虚有理单位旋子趋于 $E$ 中的实单位向量，则 $d=\sqrt2$ 而 $\delta_P\to\tau$，故即使没有等号，常数也不能减小。

**回到原来的观测极。** 上述 $64$ 个地址的代表 $g$ 都有 $N(g)=30$，因为两侧乘的都是单位旋子。它们的射线本身没有有理单位提升。不过，固定其中一个 $f$，则 $\bar f g/30\in Q$，读数统一经 $\operatorname{Ad}(\bar f)$ 旋转，故这组有理单位旋子仍保有 `CERT` 给出的最小弦距平方 $2/375$。在整个 $Q$ 上只取 $p=(i+2j)/\sqrt5$，则 $B=5$，零容差下的上确界为 $\sqrt2$，却取不到。

若改用 $P=(p,p,e_3)$，其中 $e_3=(0,0,1)$，则 $A=3I_3-2pp^\top-e_3e_3^\top$ 在 $p,e_3,p\times e_3$ 三个方向上的特征值依次为 $1,2,3$。此时 $\tau=2$，$E=\mathbb R p$。在 $\varepsilon=2\sqrt5/3$ 处，开头的 $h=(2+i+2j)/3$ 以无理长度 $\|v\|=\sqrt5/3$ 取到上界。到 $\varepsilon=2$，因该轴线上没有有理单位向量，直径只能逼近。以上只对旋子取了对径商，若连读出的向量也取对径商，同读条件就会改变。

<a id="mirror-arc-qomega-bilateral-ray-readout"></a>

**探头若也服从对径认同，会丢失哪些地址？** `MODEL / ARGUED` 沿用[双侧原胞](#mirror-arc-qomega-bilateral-hopf-cuts)的 $q=[1:2:3:4]$，让探头只返回轴线 $[d]$，也就是投影矩阵 $dd^\top/(d^\top d)$。当探测极有有理齐次坐标时，这个矩阵的元素均为有理数。两地址同读时，相对旋转可能把探测极 $n$ 送回 $n$，还可能送至 $-n$。后一种情况要求相对旋转为半圈，且探测极垂直其转轴。因此在探测极的实射影平面上，除先前的 $367$ 个例外点，还要取若干整条射影直线的并。枚举 $2016$ 对地址得到 $192$ 对相对半转，转轴恰有 $27$ 条，贡献 $27$ 条射影直线。计数容许例外点落在直线上。

沿 $(1,2,0)$，有向探头曾能区分所有 $64$ 门，改读投影矩阵则恰好合成 $32$ 对。在整数方向 $(1,2,1)$ 上，读同一个投影矩阵已经足以辨清全部地址。按互素三坐标的最大绝对值定义高度，所有高度一的方向均有混淆，高度至多二的 $49$ 条无向轴中已有 $8$ 条能辨清全部地址。这给出了可操作的差别：旋子相差整体负号天然产生同一个旋转，而探测向量的正负是否合并，取决于仪器实际保存哪一个量。[整数组合复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397291038)

<a id="mirror-arc-qomega-bilateral-single-qubit"></a>

**只交给观察者一份量子比特，他能猜中哪一卦？** `MODEL / ARGUED` [有向霍普夫读数](#mirror-arc-qomega-bilateral-hopf-cuts)给出三个精确坐标。现在把可用的物理资源改为一份自旋 $1/2$ 纯态，地址等概率，允许任意量子测量。观察者预先获知固定的左卦或右卦后，猜中另一卦的最佳概率均为 $1/4$。同时隐藏左右卦时，猜中整对的最佳概率为 $1/32$。这两项对任意初始旋子和任意单位探测极都成立。

设 $R_\sigma$ 为八枚卦限旋子对应的三维旋转。其矩阵对角项均为零，非对角项是单个符号与两符号乘积的带号半和。八卦等权求和，每个这样的项都抵消，故 $\sum_\sigma R_\sigma=0$。在 $R_\sigma R_q R_\tau^\top n$ 中平均任意一个卦，布洛赫向量均值就归零。于是 $N=8$ 或 $64$ 个候选量子态满足 $\sum_j\rho_j=NI/2$。对任何正算子值测量 $\{M_j\}$，由 $\rho_j\le I$ 得到猜中率至多为 $\sum_j\operatorname{Tr}(M_j)/N=2/N$。取 $M_j=2\rho_j/N$ 正好构成测量，并由纯态的 $\operatorname{Tr}\rho_j^2=1$ 取等。八维路径记录的纯度给出各个等读类大小平方之和除以 $64$。要确定具体存留的相干项，还须知道每个地址属于哪一类；单份量子比特的猜中率还取决于可供观察者测量的系统维数。[推导与有限几何证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397346399)

<a id="mirror-arc-qomega-octant-second-copy"></a>

**哪一份量子态开始显出左右切片的差别？** `MODEL / ARGUED` 在前述单份量子比特实验中，两种切片猜中地址的概率同为 $1/4$。现在让同一隐藏地址制备两份相同的态，允许联合测量，仍取 $q=[1:2:3:4]$、探测极 $i$。已知左卦时，八个右地址对应绕一条大圆等间隔的四个方向，每个方向出现两次。两份态在四分之一圈相位的三个已占据分量上权重为 $1/4,1/2,1/4$。借四重旋转对称性将测量平均后，单个判定项在这些分量上的对角均为 $1/4$，正性限定各非对角模至多为 $1/4$。令所有项同相即取等，算得猜中原地址的概率为 $(3+2\sqrt2)/16\simeq0.364277$。

已知右卦时，左卦产生两个各含四个方向的符号旋转轨道。在自旋一的三个笛卡尔分量上记其代表的权重为 $A_i=(1-v_{i+1}^2)/2,\ B_i=(1-v_{i+2}^2)/2$（下标循环），其中 $v$ 依已知地址取 $\pm(2,-5,14)/15$ 或 $\pm(11,10,2)/15$。对偶测量问题沿符号旋转平均后成为三个正数 $y_i$ 的最小化：在 $\sum_i A_i/y_i,\sum_i B_i/y_i\le1$ 下最小化 $\sum_i y_i/8$。令 $m_i=tA_i+(1-t)B_i$。柯西不等式给出下界 $(\sum_i\sqrt{m_i})^2/8$。使该式在 $0\le t\le1$ 达到极大的 $t$ 位于内部，取 $y_i=\sqrt{m_i}\sum_j\sqrt{m_j}$，导数为零恰使两个约束同时取等。两类右卦的最佳猜中率分别为 $0.3678436711$ 和 $0.3721259232$。所以同一副原胞要到第二份量子态，才在这个判别任务中显出左右切片的差别。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397473281)

<a id="mirror-arc-qomega-route-copy-count"></a>

**同到 $e_2$ 的一段弧和两段弧，几份量子态能辨出所走的路？** `MODEL / ARGUED` 沿《量子几何》§30.10 的两条路径，从 $e_1$ 直接到 $e_2$，或经 $e_3$ 再到 $e_2$。在起点放置切向探针 $e_2$，每一段都用最短旋转输运它。直接走，探针指向 $-e_1$；经北极走，探针指向 $-e_3$。把这个方向编码为 $t$ 份自旋量子比特的共同布洛赫方向，再施加同一枚等概率、对观察者隐藏的八卦旋子。坐标轴在八种旋转下均匀落到另外两轴的四个带号方向。两路都含有沿 $\pm e_2$ 的输出，而且权重相等。

令 $P_a$ 投影到 $\lvert +a\rangle^{\otimes t},\lvert -a\rangle^{\otimes t}$ 的张成空间。两路的密度矩阵作差，共同项消去，得到 $\pm(P_z-P_x)/4$。在两组基之间，重叠矩阵仅差行列相位即为 $2^{-t/2}\left(\begin{smallmatrix}1&1\\1&(-1)^t\end{smallmatrix}\right)$。一个奇异值 $s$ 对投影之差贡献一对本征值 $\pm\sqrt{1-s^2}$，零值可略。两路等概率时，最佳猜中率为 $1/2+g_t$，其中

$$
g_t=\begin{cases}\tfrac14\sqrt{1-2^{1-t}},&t\text{ 为奇数},\\[2pt]\tfrac18(1+\sqrt{1-2^{2-t}}),&t\text{ 为偶数}.\end{cases}
$$

一份态的猜中率为 $1/2$，两份为 $5/8$，份数趋大时为 $3/4$。若每份独立重抽隐藏旋子，两路均给出 $(I/2)^{\otimes t}$，此时任意份数的猜中率都是 $1/2$。两路端点相合，切向输运相差一个直角。每批 $t$ 份制备共用一次隐藏旋子抽样，才会留下上述可读的跨副本关联。 [多副本判别推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397473720)

<a id="mirror-arc-qomega-many-copy-arc-error"></a>

**第六份态显出差异以后，增加份数能把误判率压到多少？** `MODEL / ARGUED` 仍取[均衡的四面体观察标架](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-balanced-six-copies)，所有副本共享同一枚未知旋转。切向为 $ce_2+se_3$，两路等概率，观察者可以联合测量。若 $cs(c^2-s^2)=0$，两路的方向集合相同，任意份数都只能各以一半概率猜测。否则两边各有十二个方向，彼此不重合。取 $r=\max(|c|,|s|)/\min(|c|,|s|)>1$，同一坐标面内两路的最大点积为 $2r/(1+r^2)$，分属不同坐标面时为 $r^2/(1+r^2)$。因此最难区分的一对有保真度 $f=(1+\max(2r,r^2)/(1+r^2))/2$。

在 $t$ 份态上，最佳误判率渐近于 $m f^t/48$。其中 $1<r<2$ 时最近对有 $m=12$ 对，$r=2$ 时有 $36$ 对，$r>2$ 时有 $24$ 对。证明可从两列态表入手：分别用矩阵 $U,V$ 的列收纳两路的十二个张量幂态。同路不同方向的内积随 $t$ 指数衰减，故两张格拉姆矩阵都趋于单位阵。两路等权混态便可分别由各自张成空间上的均匀态作乘性夹逼，上下因子趋于一。两个支撑空间的重叠奇异值 $s_j$ 都趋于零，相应误判率为 $\sum_j(1-\sqrt{1-s_j^2})/24$，渐近于 $\|U^*V\|_F^2/48$。展开平方和，首项只留下上面的最近对。坐标比 $2:1$ 给出最佳固定指数，误判率渐近于 $\tfrac34(9/10)^t$。这里优化的是对两条同端点弧的辨认，固定切向和共享标架都是实验条件。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397976052)

<a id="mirror-arc-qomega-hidden-tangent-onset"></a>

**观察者只知道切向的分布，几份态还能看出两条弧的差异？** `MODEL / ARGUED` 在[均衡标架](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-balanced-six-copies)内，先抽一次切向再制备整组副本，观察者只获知抽样规律。记 $X=c^2-s^2$，$C=(1+X)/2$，$S=(1-X)/2$，并令 $A_j=\mathbb E[X^{2j+1}(1-X^2)]$。若第一个非零量为 $A_j$，则首次能使等先验辨路率超过 $1/2$ 的副本数恰为 $4j+6$。

因为一个坐标为零，符号平均后仅有沿两个活动坐标取偶次幂的矩可能分辨路线。只读一个坐标时两路相同。沿两轴读 $2a,2b$ 份时，乘积期望相差 $\pm\mathbb E[C^a S^b-C^b S^a]/3$。括号中是 $X(1-X^2)$ 乘以 $X^2$ 的多项式，后者的次数至多为 $\lfloor(a+b-3)/2\rfloor$；$a=b$ 时差为零。取 $a=2j+2,b=1$，所有低阶量消去后，差的绝对值恰为 $|A_j|/(12\cdot4^j)$。张量态的各项由这些矩决定，所以低于这个份数的任意联合测量都不能提前分出两路。

取 $64$ 个等概率地址，让 $27,36,1$ 个地址分别选切向比 $2:1,1:3,1:1$，并隐藏实际地址。对应的 $X$ 为 $3/5,-4/5,0$。前九份的两路读数分布完全相同；第十份时沿一轴读八份、另一轴读两份，乘积期望差的绝对值为 $189/200000$。在任意多份的极限，误判率仍有 $1/128$：等腰切向占一个地址，又只能猜对一半。其余两个制备在两路上产生的四组方向轨道两两分离。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398044847)


## 起步记录与记忆

<a id="mirror-arc-qomega-launch-rational-qubit"></a>

**把[起步记号](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-bend-three-symbols)放进一个量子比特，最难区分的一对能有多准？** 编码器只看到起步斜率，按预先约定制备一个态。解码器先收到钟与输运记录，再对两条等先验候选路线作一次测量。两端没有额外共享随机数或纠缠辅助态。斜率 $1/7,1,7$ 每两者都有可能同时成为候选。它们的布洛赫向量 $b_1,b_2,b_3$ 满足 $\sum_{i<j}|b_i-b_j|^2=3\sum_i|b_i|^2-|\sum_i b_i|^2\le9$。因而最难的一对距离至多 $\sqrt3$，其最优成功率至多 $1/2+\sqrt3/4$。给三个比较结果分配球面上互成 $120^\circ$ 的三个单位向量，每对候选都会得到这项成功率。

若布洛赫坐标都须为有理数，则该值是上确界。达到它要求三个单位向量两两点积为 $-1/2$。用有理豪斯霍尔德反射把第一个向量送到北极后，第二个的第三坐标为 $-1/2$，其余两坐标的平方和应为 $3/4$。约去公因子后就会有 $a^2+b^2=3c^2$；模三先推出 $3$ 整除 $a,b$，继而整除 $c$，矛盾。取北极以及 $(\pm2t/(1+t^2),0,(1-t^2)/(1+t^2))$，令正有理数 $t$ 趋于 $\sqrt3$ 即可逼近。若允许三个正交记忆态，用有理坐标就能逐对完全区分。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400389230)

<a id="mirror-arc-qomega-launch-angle-noise"></a>

**角度读数带误差时，多一个记忆符号能容纳多少偏差？** 沿用[双折点排程](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-bend-three-symbols)。以 $L,\Omega$ 及首末两段的弧长作为终点输入，这四个坐标在 $4002$ 个不同记录之间的最小最大范数间距超过 $0.00066058$ 弧度。因此各输入误差都小于 $0.00033029$ 时，最近记录仍唯一。若末段弧长来自两个有误差的时刻之差，应计入两项时刻误差。

把起步角写为 $\theta=\arctan(z_u/y_u)-\pi/4$。置 $\alpha=\arctan(3/4)$、$\beta=\arctan(1/7)$。三个两两可能混淆的方向为 $-\alpha,0,\alpha$，最近的一对互为倒数的斜率对应 $-\beta,+\beta$。起步编码先完成，终点记录随后才交给解码器。若角误差上界 $\varepsilon<\beta/2$，在 $-\beta/2,+\beta/2$ 设置两道阈值，用三个符号便可逐对分开。反过来，三个互相混淆的方向必须各自独占一个符号，故零方向的整个误差区间都只能写同一符号。达到 $\varepsilon=\beta/2$ 时，这个区间同时接触 $-\beta,+\beta$ 的误差区间，二者失去可保证的区别。若可用四个符号，则在 $-\alpha/2,0,+\alpha/2$ 设置三道阈值，能应付每个 $\varepsilon<\beta$。到 $\varepsilon=\beta$ 时，最近的两方向可产生完全相同的输入角。故第四个符号将这个模型的可容许角误差上确界从约 $0.070949$ 加倍到 $0.141897$ 弧度。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400521926)

<a id="mirror-arc-qomega-uniform-reset-history"></a>

**每一帧都能重置，事后怎样读回完整行程？** 将[双折点实验](#mirror-arc-qomega-launch-angle-noise)独立重复 $n\ge1$ 帧，帧间走固定的 $B\to A$ 返回弧。编码器只见各帧带有角误差的起步方向，可把整串联合编码。解码时再给每帧的钟和输运记录，要求对所有合法行程和误差都能恢复每个途经点。记 $\beta=\arctan(1/7)$。在 $\varepsilon<\beta/2$ 时至少要 $3^n$ 个可区分记录；在 $\beta/2\le\varepsilon<\beta$ 时至少要 $4^n$ 个，逐帧编码都能取到这两个界。前一区间有三个两两可混淆的起步读数。后一区间取中心化角值 $-\alpha,-\beta/2,\beta/2,\alpha$，其中 $\alpha=\arctan(3/4)$。中间两值既可分别来自最近的一对方向，也都可来自零方向；零与两侧外角各有共同终点记录，两外角亦有。故四值两两可混淆。取字母表上的任意两个不同的长 $n$ 字，逐帧为它们选共同的解码旁信息，便知整串编码必须不同。若 $\varepsilon\ge\beta$，单帧已有两种排程能给出完全相同的输入。这里恢复的是保留各个中途标记的整段历史。

现取三掩码相对相位记录器作为最后的整数输出，令 $m$ 为非零掩码差列数。由 [@thm-ou-relative-record-bound] 和 [@thm-ou-relative-record-exist]，其最优记录数为 $1+m+\lfloor m^2/3\rfloor$。对需要 $k^n$ 条消息的误差区间，至少须 $m\ge\lceil(\sqrt{12k^n-3}-3)/2\rceil$。若允许另设编码器将每条消息分配到可达整数记录，再选取一个产生该记录的二进制字，这个输出容量条件也充分。$64$ 个有效列最多给出 $1430$ 条记录，只够完整区分低误差时的六帧或中等误差时的五帧。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400581734)

<a id="mirror-arc-qomega-streaming-frame-writes"></a>

**只看到当前一帧的起步记号，能把[整段行程](#mirror-arc-qomega-uniform-reset-history)依次写入相对相位计数器吗？** 对六个三值记号，奇数帧送入第一轴，偶数帧送入第二轴。每轴依次用位权 $1,3,9$。当前值为 $d$、位权为 $w$ 时，在预留的 $2w$ 列中开启 $dw$ 列。共用 $52$ 列就写出两个独立的 $0$ 至 $26$ 的整数，可逐位读回 $729$ 种行程。若每帧有四个记号，把它拆成两个二进制位，各轴使用位权 $1,2,4,8,16$，共用 $62$ 列，五帧的 $1024$ 种行程都有不同的输出。由 [@thm-ou-relative-record-bound]，$64$ 个有效列至多给出 $1430$ 个整数记录，因此这两种误差范围分别能容纳的完整帧数恰为六和五。以上把理想整数读数交给解码器。

在三帧三值实验中，预先固定每列的所属帧和有向掩码。控制标记只从这组列中挑选要开启的列。若每帧的表只能依赖当前记号，穷举每帧可达整数点的所有三元子集，得到最少九列。若允许最后一帧额外读取一个经典控制标记，则八列可行。前两帧的三值数为 $a,b$，分别使用两个对角列及两个纵轴列，把计数置为 $(a,a+b)$。末帧保留两个横轴列和两个对角列。若 $a=0$，三个末帧增量依次取 $(0,0),(1,0),(2,0)$；若 $a>0,b=2$，取 $(0,0),(2,2),(4,2)$；其余情形取 $(2,0),(2,2),(4,2)$。全部 $27$ 个输出互异。在前两帧用固定表、控制标记只由前两帧的 $(a,b)$ 决定、对三个可能的末帧记号共用同一值的协议中，有限穷举排除了八列配二值控制的所有情形，故八列时最少需要三值控制。若允许控制标记同时改设末帧列方向，已有八列配二值控制的排程。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400828783)


## 探测对比与对径奇偶性

<a id="mirror-arc-qomega-octant-sign-fringe"></a>

**在基础量子几何原胞上，端点和纯度都相同，能否读出一次与两次正交的路径差？** 取单位球面八分胞，直接走 $e_1\to e_3$，或经 $e_2$ 走两段。以每段短大圆弧的最小旋转携带标架，两个总旋转分别为 $D(x,y,z)=(-z,y,x)$ 与 $T(x,y,z)=(-y,-z,x)$。二者都送 $e_1$ 到 $e_3$，相对输运 $H=D^{-1}T$ 却把 $(x,y,z)$ 送到 $(x,-z,y)$，绕出发轴转四分之一圈。若各段按单位速率行走，两臂弧长分别为 $\pi/2$ 与 $\pi$。若给两臂各记一拍，计时由这条约定给定。

保留八个有向卦限，将 $H$ 表为置换 $P$。它在 $x>0$ 和 $x<0$ 的卦限上各作一个四循环。取实符号 $s_i=\pm1$，初始密度元为 $\rho_{ij}=s_i s_j/8$。取去相干强度 $0\le\eta\le1$，卦限基去相干后 $\rho_\eta=(1-\eta)\rho+\eta I/8$。所有符号态都有相同的[线性熵](#mirror-arc-qomega-arc-purity-clock) $1-\operatorname{Tr}\rho_\eta^2=(7/8)\eta(2-\eta)$。将两臂等幅同相制备并重新合束，加号输出端概率为 $(1+C)/2$，其中 $C=\operatorname{Re}\operatorname{Tr}(\rho_\eta P)=(1-\eta)\sum_i s_i s_{Hi}/8$。这项读数取用 $56$ 个有序非对角元中的八个。一个四循环的相邻符号乘积和只能为 $4,0,-4$，各有 $2,12,2$ 种选法。合并两个循环并除去整体符号后，$0\le\eta<1$ 时 $C/(1-\eta)$ 的五档 $-1,-1/2,0,1/2,1$ 各有 $2,24,76,24,2$ 个不同的密度态。$\eta=0$ 时，同样的端点和纯度容许加号端从全暗到全亮。$\eta=1$ 时，五档都回到 $1/2$。这里的五档来自所选置换表示和干涉测量。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401288557)

<a id="mirror-arc-qomega-pulse-observer-axis-conic"></a>

**两条正交路线接受相同总曝光时，观察者把第二次脉冲的轴固定在哪里？** `MODEL` 在[根八分球标架实验](#mirror-arc-qomega-octant-sign-fringe)中，底空间两条弧预先给定，脉冲只作用在沿路携带的辅助自旋上。直达旋子取 $D=(1-j)/\sqrt2$，绕行依次取 $A=(1+k)/\sqrt2,\ B=(1+i)/\sqrt2$，故 $H=D^{-1}BA=(1+i)/\sqrt2$。取单位虚轴 $n=xi+yj+zk$、脉冲 $P=\cos(\phi/2)+n\sin(\phi/2)$。直达臂在出发前接受两次脉冲，成为 $DP^2$。绕行臂在每段出发前接受一次。

`ARGUED` 若第二轴随标架转动，它为 $APA^{-1}$，总输运为 $BAP^2$，相对旋子为 $P^{-2}HP^2$，实部恒为 $1/\sqrt2$。若第二轴固定于实验室，绕行成为 $BPAP$。利用 $A^{-1}nA=yi-xj+zk$，此时完全混合自旋的实干涉系数为

$$
C=\frac{1+K+(1-K)\cos\phi+(x-y)\sin\phi}{2\sqrt2},\qquad K=z^2-z(x+y).
$$

`MODEL` 若取 $\phi=\pm\gamma\log p$ 并等权合并共轭零点，正弦项消失。

`ARGUED` 只要目录的平均余弦不等于一，实验室与随动协议读数相同的观察轴恰落在射影圆锥曲线 $X^2+Y^2+Z(X+Y)=0$ 上，其中 $[X:Y:Z]$ 是轴的齐次坐标。若分辨相位正负，并要求对所有角度的实干涉系数均相同，还须 $x=y$，仅余 $[0:0:1]$ 和 $[1:1:-1]$。若要求相对旋子本身相同，则 $A^{-1}PA=P$；对 $\sin(\phi/2)\ne0$ 的脉冲只余 $[0:0:1]$。这里把算术相位指定给自旋脉冲是一项耦合选择。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402220172)

<a id="mirror-arc-qomega-grid-positive-phase-copy"></a>

**把[两轴整数记录](#mirror-arc-qomega-streaming-frame-writes)写进相位，哪些历史能被无误地认出？** 对 $0\le X,Y<M$，另行制备三能级纯态 $(|0\rangle+q^X|1\rangle+q^Y|2\rangle)/\sqrt3$。观察者知道单位相位 $q$，并取得同一未知地址的 $n$ 份独立制备。允许回答“无法判定”，要求每个地址都有严格正的正确报告概率，且绝无错报。若 $1,q,\dots,q^{M-1}$ 互异，$n$ 份态的占据数行正比于 $(q^X)^a(q^Y)^b$，其中 $a+b\le n$。用多项式 $\prod_{j=0}^{M-1}(Z-q^j)$ 分别对两个变量降幂，总次数不会增加。剩余矩形中的单项式由两个范德蒙德矩阵的张量积保证线性无关。因此秩恰为满足 $0\le a,b<M$、$a+b\le n$ 的整数对数，全体地址可无误辨认的门槛为 $n=2M-2$。

以本书经典 RH [@thm-ou-ch03-imported-rh] 取一个固定正纵坐标 $\gamma$，在每份制备中使用相同的 $q=\exp(i\gamma\log p)$。当仪器已标定这个相位时，最优测量在最困难地址上的成功率等于格拉姆矩阵的最小特征值。$M=27$ 取第 $82216$ 个正零点、$p=2$，用 $52$ 份时此值介于 $5.3837\cdot10^{-8}$ 与 $5.5958\cdot10^{-8}$ 之间。$M=32$ 取第 $39785$ 个正零点、$p=13$，用 $62$ 份时介于 $1.2064\cdot10^{-9}$ 与 $1.2577\cdot10^{-9}$ 之间。区间计算约束的是各个真实相位所能达到的最优值；测量仍须知道该相位。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400892012)

<a id="mirror-arc-qomega-antipodal-proper-rotations"></a>

**保留对径奇偶性时，哪种旋转能读到它？** `MODEL` 在[两条正交路线的干涉实验](#mirror-arc-qomega-octant-sign-fringe)中记 $Jv=-v$，并固定 $s_{Jv}=\epsilon s_v$，$\epsilon=\pm1$。

`ARGUED` 由于 $JH=HJ$，两个四循环具有相同的相邻符号乘积。每种奇偶性在除去整体符号后各有八个态，其归一化干涉系数 $-1,0,1$ 各有 $1,6,1$ 个。故单次路线对照对两种提升给出同一组统计。

`MODEL` 若以共轭零点 $1/2\pm i\gamma$ 在一臂设置参考相位 $\pm\gamma\log p$，原来的实干涉系数 $C$ 乘以 $\cos(\gamma\log p)$，同样保留这种简并。这里需指定相位与路径的耦合。

`MODEL` 若可在八槽表示中受控施加立方体的 $24$ 个保向旋转，令 $E$ 为绕相对棱中点轴的六个半转的置换平均，$Q$ 为绕面心轴的六个有向四分之一转的置换平均，则 $J=2E-Q$。

`ARGUED` 对任一顶点，前六个旋转三次送它到对径点，各一次送到三个邻点。后六个旋转各两次送到三个邻点。于是把两组干涉系数的平均值取 $2: {-1}$ 的带符号和，便读得 $\operatorname{Tr}(\rho_\eta J)=\epsilon(1-\eta)$。在全八槽上重建此算符时，旋转系数的绝对值总和最少为三。因为均匀向量给出系数和为一，而每个保向旋转至多把八个顶点中的四个送到各自对径点，正系数总量至少为二。该平均式达到下界。这个实验保留对径点的两个槽；若先取四槽标量商，$J$ 在商上恒为恒等。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401348227)

<a id="mirror-arc-qomega-common-zero-sign-threshold"></a>

**若只忘了零点纵坐标的正负号，观察者需要多付出什么？** `MODEL` 在[三能级地址网格](#mirror-arc-qomega-grid-positive-phase-copy)中，标定 $q=p^{i\gamma}$，取 $M\ge2$，令 $m=M-1$，并要求 $q^{-m},\ldots,q^m$ 互异。若整次实验共享一个隐藏符号，则可能节点为 $(q^{\pm X},q^{\pm Y})$，两处符号相同。

`ARGUED` 只提供地址态时，无误报告地址的准确门槛是 $2M-1$ 份。上界来自直线 $z=q^k w$ 的插值。在 $k=0$ 线上有 $2M-1$ 个节点，$k=\pm j$ 两线上各有 $2(M-j)$ 个。按点数递减排序，为第 $i$ 根线设置修正时，先乘前 $i-1$ 根线的方程，再对本线的 $n_i$ 个点作一元插值。所需总次数至多为 $\max_i(i-1+n_i-1)=2M-1$。

为证必要性，考察报告零地址的振幅多项式 $F$。若总次数至多 $2m$，则 $F(w,w)$ 在 $2m$ 个非零地址点消失而在 $w=1$ 非零，故可归一化 $F(0,0)=1$。在 $k=\pm1$ 两根线上也各有 $2m$ 个竞争节点。由三条线上的根计算 $F(q^k w,w)$ 的一次系数 $c_k$，得 $c_1-c_0=q^{-m}-1$、$c_{-1}-c_0=q^m-1$。但链式法则给出 $c_k=q^k F_z(0,0)+F_w(0,0)$，两侧差商必须相同，推出 $q^{m+1}=1$，与假设矛盾。两张网格的门槛遂为 $53,63$ 份。若另给共享同一隐藏符号的单位参照 $(|0\rangle+q^{\pm1}|1\rangle)/\sqrt2$，其两个射线相异。可先无误且有时成功地确定符号，再用已标定的测量读取地址。给定任一符号，参照与地址无关，故仍至少要 $2M-2$ 份地址态；两张网格分别恰需 $52,62$ 份地址态加一份参照。若每份地址态都重新等概率抽取符号，水平轴上每个非零地址的密度算符支撑空间均为 $\{(a,b,a):a,b\in\mathbb C\}$。对 $M\ge3$ 至少有两个地址共享该支撑空间，无论取多少有限份，都无法在每个地址上得到有时成功且从无错报的读数。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401021537)

<a id="mirror-arc-qomega-unknown-phase-pilot-threshold"></a>

**若相位只知道属于一个角区间，用多少内部参照可识别矩形地址？** `MODEL` 对[公共相位制备](#mirror-arc-qomega-grid-positive-phase-copy)，取 $0\le X<M_x,\ 0\le Y<M_y$，其中 $M_x,M_y$ 为正整数。所有地址态及单位参照 $(|0\rangle+t|1\rangle)/\sqrt2$ 共用未知单位相位 $t$。要求同一测量在有内点的整个角区间都能无误且有时成功地报告每个地址，并假定在该区间内 $t^j\ne1$ 对 $1\le j<\max(M_x,M_y)$ 成立。给 $n$ 份地址、$s$ 份参照，一个测量振幅为 $F(z,w,t)$，其中 $z=t^X,w=t^Y$，在 $z,w$ 的总次数至多为 $n$，在 $t$ 的次数至多为 $s$。

`ARGUED` 两个同时可达的精确下界为 $n\ge M_x+M_y-2$ 和 $s\ge\binom{M_x}{2}+\binom{M_y}{2}$。对目标取滤波多项式 $\prod_{0\le i<M_x,\ i\ne X}(z-t^i)\prod_{0\le j<M_y,\ j\ne Y}(w-t^j)$，仅在目标处非零，统一缩放所有测量效果即可。固定一个相位后，在两轴的张量插值基中，报告一个角点的基多项式含有 $z^{M_x-1}w^{M_y-1}$ 项，给出地址次数下界。为证参照下界，取报告原点的非零振幅，在 $\mathbb C[t]$ 上分别模首一多项式 $\prod_{0\le i<M_x}(z-t^i)$ 与 $\prod_{0\le j<M_y}(w-t^j)$ 取余。区间上的恒零成为多项式恒等式。在 $\mathbb C(t)$ 上插值，余式为 $A(t)\prod_{i=1}^{M_x-1}(z-t^i)\prod_{j=1}^{M_y-1}(w-t^j)$，其最高双次项系数 $A(t)\in\mathbb C[t]$。令 $z=w=1$，两个乘积的次数相加即给出所需参照数。例如 $2\times3$ 时恰需 $(n,s)=(3,4)$。书中两张方格分别为 $(52,702)$ 和 $(62,992)$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400943978)

<a id="mirror-arc-qomega-six-parity-settings"></a>

**读出对径奇偶性需要逐一试遍两类旋转吗？** `MODEL` 在[八槽重建式](#mirror-arc-qomega-antipodal-proper-rotations)中，记 $F_i$ 为只翻转第 $i$ 个坐标的置换。

`ARGUED` 平面 $x_i=0$ 内两条对角轴的半转，其置换之和为 $J+F_i$。对任一顶点，其中一次把它送到对径点，另一次只翻转第 $i$ 个坐标。绕第 $i$ 轴正反两个四分之一转的置换之和为 $F_j+F_k$，其中 $\{i,j,k\}=\{1,2,3\}$。因此任定一根轴 $i$，给平面 $x_j=0$ 和 $x_k=0$ 内共四个半转各配系数 $1/2$，给绕 $i$ 轴的两个四分之一转各配系数 $-1/2$，六个设置就恢复了 $J$。

在系数绝对值总和达到最优值三的条件下，六个也是下限。对径项取等号迫使正系数全部用于棱轴半转，并排除对径点上的负贡献。所有正项只到对径点或邻点。在其余矩阵元上，$J$ 与正项都是零，任何负项到达都将破坏算符恒等式。因此负系数的旋转必须把每个顶点都送到邻点，逐类检验只有六个面轴四分之一转满足。顶点符号记为 $(x,y,z)$。各平面内哪一个半转击中对径点由 $xy,xz,yz$ 之一决定，这三个函数与常数独立，故每平面内的两个正系数相等，记为 $A_i$。同理，要求第 $k$ 坐标翻转邻点的系数与顶点无关，便迫使绕各轴的两个负系数绝对值相等，记为 $B_i$。邻点项相消给出 $A_k=B_i+B_j$，负系数绝对值总量给出 $\sum_i B_i=1/2$。至少一对四分之一转和两对半转必有非零系数。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401348227)

<a id="mirror-arc-qomega-parity-fixed-shot-minimax"></a>

**每份原胞只能读出一个比特，辨认对径奇偶性需要多少份？** `MODEL` 假设每次独立制备同一密度态，态支撑在固定的奇偶扇区 $\epsilon=\pm1$，容许混态。卦限基去相干强度为 $0\le\eta\le1$，记 $r=1-\eta$。每份只做一次等幅双臂干涉，选择一个保向立方体旋转并读取端口。均匀选取[六个设置](#mirror-arc-qomega-six-parity-settings)，把读数乘以旋转系数的符号，所得 $\pm1$ 比特的均值恰为 $\epsilon r/3$。

`ARGUED` 这是最坏情形下的最优性能。取偶扇区的三个归一化符号向量 $xy,xz,yz$ 作等权混合，再与奇扇区的 $x,y,z$ 等权混合比较。两者对角均为 $I/8$。对这对输入，十二个有鉴别力的旋转只给出偏置 $r/3$ 或其符号翻转，其余旋转的读数与奇偶性无关。即使按先前读数选择下一旋转，也可逐步用独立偏置比特模拟同样的记录。

`MODEL` 若在每次干涉前还能随机施加对角符号 $D(x,y,z)=xy$，选择平面 $x=0$ 中两个棱轴半转之一，并独立决定是否施加 $D$。

`ARGUED` 两半转之和是 $J+F_x$，其中 $F_x$ 只翻转第一坐标。由于 $DJD=J$、$DF_xD=-F_x$，四种设置的平均为 $J/2$，比特均值增至 $\epsilon r/2$。这也达到最优：均匀扇区混态 $(I+\epsilon J)/8$ 去相干后成为 $(I+\epsilon rJ)/8$，任何保持奇偶性的对角掩码都保持它。只有六个棱轴半转依赖其奇偶性，均给出偏置 $r/2$。若可直接作奇偶投影，偏置为 $r$。在三种协议中，累计独立比特后按多数决策，平局时等概率选取。由二项分布的精确尾和，使最坏误判率不超过 $5\%$ 的最小制备数依次为：$\eta=0$ 时 $23,9,1$；$\eta=1/2$ 时 $97,43,9$；$\eta=3/4$ 时 $389,173,43$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401464012)

<a id="mirror-arc-qomega-pure-octant-decision-tree"></a>

**若观察者每次拿到同一纯态，能保证无误地判断其对径奇偶性吗？** `MODEL` 在[单比特奇偶测量](#mirror-arc-qomega-parity-fixed-shot-minimax)中把输入限定为同一个实等幅符号态，先取 $\eta=0$。

`ARGUED` 八个卦限满足 $s_{-v}=\epsilon s_v$，除去整体符号后，每种奇偶性恰有八个候选态。每个设置的干涉系数都在 $\{-1,0,1\}$ 内。系数为零时两个端口都可能出现。

`CERT` 若仅允许保向旋转，预定设置保证无误所需的最少制备数为八，按前次读数选取下一设置时降为六。若额外允许输入掩码 $D(x,y,z)=xy$，两数分别为八和五。若可施加任一满足 $d(-v)=d(v)$ 的实符号掩码，则分别为六和三。

`ARGUED` 固定方案中，两个相反奇偶候选态的全部读数序列互不相交，当且仅当某一设置对二者给出相反的确定端口。对 $8\times8$ 对候选态求最小覆盖便得到上述三个固定数。自适应方案在每个节点保存全部仍有可能的态，系数为零的态传给两个分支。对两个分支都能在余下深度内确定奇偶的设置取最小深度，即得三个自适应数。若 $0<\eta\le1$，每个等幅态去相干后都满秩，任意有限张量幂具有同一支撑，保证零误判的制备数随即失去有限上界。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401508326)

## 贝尔态的回返与连续观测

<a id="mirror-arc-qomega-bell-return-field"></a>

**一次贝尔返回测量能保留整个最短弧系数域吗？** `MODEL` 制备一对最大纠缠自旋。第一颗沿一个叶胞的最短弧边界绕行，另一颗作参照，最后投影回初始贝尔态。

`ARGUED` 若 $U_f$ 是该面闭路的旋子，返回概率为 $\kappa_f=|\operatorname{tr}U_f/2|^2=\cos^2(\Omega_f/2)$，其中 $\Omega_f$ 为球面角盈。对整数顶点 $a,b,c$，置 $A=a\cdot a,B=b\cdot b,C=c\cdot c$，$D=\det[a,b,c]$，$X=\sqrt{ABC}+(a\cdot b)\sqrt C+(b\cdot c)\sqrt A+(c\cdot a)\sqrt B$。立体角公式给出 $\kappa_f=Y/(1+Y)$，其中 $Y=X^2/D^2$。第三层每个面的三个边点积均正，故 $Y$ 的根号展开具有正系数，含有生成[该面射影域](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-six-prime-transport-field)的三个平方类。改变其中任一生成元符号都会降低 $Y$，所有共轭值仍为非负平方，故也降低 $\kappa_f$。任取一组面并赋予严格正的有理采样概率，其平均返回概率生成各面射影域的合成域。

`NUM` 对全部 $64$ 面等概率取样，该概率约为 $0.99981730880844$。`ARGUED` 单个精确值在 $\mathbb Q$ 上的次数为 $64$。

`CERT` 最少三个面就能达到这个次数：按上游三角角支 $0,1,2$、中央支 $3$ 的顺序，$001,011,301$ 就是一组。一共有 $1080$ 组三面可以做到。有限次实验只给出对这一精确概率的估计。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399414202)

<a id="mirror-arc-qomega-bell-field-twelve-faces"></a>

**删掉哪些面会让平均返回概率的系数域变小？** `MODEL` 在[贝尔返回实验](#mirror-arc-qomega-bell-return-field)中，对保留的每个面赋予严格正的有理权重并令总和为一。

`ARGUED` 一个根号符号变换固定平均概率，当且仅当它固定每个被保留的面域。

`CERT` 逐一比较六个素数根号的 $63$ 种非恒等符号变换，单种变换最多固定 $52$ 个面；唯一达到上限的是仅翻转 $\sqrt{11}$。

`ARGUED` 因此无论删去哪八个面，甚至任意删去十一个，剩余平均概率仍生成六素数域。

`CERT` 真正能使域缩小的最少删法恰有一组十二面：按上游分支编号，删去全部 $3ij$、$i\ne j$（$i,j\in\{0,1,2,3\}$）。余下 $52$ 面的域为 $\mathbb Q(\sqrt2,\sqrt3,\sqrt5,\sqrt7,\sqrt{13})$，次数 $32$。若预先选面，只需选中特定三个面就可得到完整域；这里的 $53$ 是对任意保留集都有效的保证。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399414202)

<a id="mirror-arc-qomega-bell-composed-monitoring"></a>

**走完六十四个面，什么时候测量？** `MODEL` 对[短弧贝尔返回实验](#mirror-arc-qomega-bell-return-field)中的每个面，先从同一基点沿连接路径到达该面，再正向绕边一周，最后沿连接路径逆向输运回基点。

`ARGUED` 每条闭路都绕同一基点法轴转过该面的球面面积 $\Omega_f$。各面铺满八分球，故 $\sum_f\Omega_f=\pi/2$。

`MODEL` 制备一对最大纠缠自旋，让第一颗依次走完所有闭路，第二颗留作参照。

`ARGUED` 仅在最后投影回初始贝尔态，成功率为 $\cos^2((\sum_f\Omega_f)/2)=1/2$。若每走完一面就作一次二元投影并要求每次都通过，成功率变为 $\prod_f\kappa_f\approx0.9883737138$，其中 $\kappa_f=\cos^2(\Omega_f/2)$。若同样逐面测量，但只保留最后一次的结果，则最终通过率为 $(1+\prod_f(2\kappa_f-1))/2\approx0.9884391838$。`NUM` 所列两个小数由两个有限乘积求得。

`ARGUED` 原因是可达的两个正交贝尔态在每次未读测量后，以概率 $1-\kappa_f$ 交换占据。前一种事件要求全程通过，后一种还计入中途离开又返回的记录。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399682045)

<a id="mirror-arc-qomega-leaf-holonomy-budget"></a>

**根八分球的四分之一圈输运差，细分后还能读到多少？** `MODEL` 在[根胞两路实验](#mirror-arc-qomega-octant-sign-fringe)的实际边和剖分中，对每个叶胞 $f$ 比较一条短边直达和经另外两条短边绕行，二者端点相同。子胞沿自身短弧输运。所有叶胞取与根相同的定向。每次选路后沿同一条直达边作逆向参照输运，回到出发顶点。两种假说均沿相同连接路径作保向球面平行输运以衔接各出发标架，只测旋量。要求共边的两胞从公共边的同一顶点出发并各自返回。

`ARGUED` 单位球面平行输运的相对转角等于叶胞立体角 $A_f$。取连续的自旋提升，所有相对旋子共轴。两个等先验假说分别在所有叶胞上都取直达或都取绕行，每叶只访问一次。若每组 $B$ 内相干，组间制备独立探针，组角为 $s_B=\sum_{f\in B} A_f$。赤道自旋态使两候选输出的重叠达到最小值 $\cos(s_B/2)$。允许最后联合测量，最优判对率为
$$P=\frac{1+\sqrt{1-\prod_B\cos^2(s_B/2)}}2.$$
单个探针相干走遍全体时 $\sum_f A_f=\pi/2$，故各深度均有 $P=(1+1/\sqrt2)/2$。

`NUM` 在第三级每胞各制备一份，$P$ 降至约 $0.553913$。若四个生产子胞共用一个探针，$P$ 约为 $0.601030$，等于对第二级父胞逐个读出的结果。

`ARGUED` 若每个探针最多串联两胞且容许任意转移，把面积最大的两胞配对，再依次配下去，得到 $P\approx0.576013$。这是因为这些组和按降序排列后，其每个前缀和都最大，而 $\log\cos(s/2)$ 为凹函数。若要求配对共边，可用 $(36,28)$ 两类三角形构成的二分图。每配一对 $f,g$，重叠对数减少 $-\log(1-\tan(A_f/2)\tan(A_g/2))$。

`CERT` 区间计算配合整数最大权匹配的原始与对偶界，得到最优 $P\approx0.573135$，其中 $28$ 对共边，余下八胞各自读出。

`MODEL` 此处自由转移和共边转移是两种给定的探针访问条件。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402490541)

<a id="mirror-arc-qomega-blind-cut-inverse"></a>

**切口在哪里、切得有多强，能用同一组终点读数反推吗？** `MODEL` 取总转角为 $\pi/2$ 的共轴贝尔输运。在 $m$ 个内点可分别开启未读测量，累积角 $0<t_1<\cdots<t_m<\pi/2$ 和每点可重复的去相干强度 $0<s_i\le1$ 都未知。开启时非对角元乘以 $1-s_i$，关闭时相干穿过。对开启点集 $T$，只记录终点返回概率 $P_T$，记 $Z_T=2P_T-1$。置 $x_i=\tan t_i$。

`ARGUED` 只开一处给出 $G_i=Z_{\{i\}}=s_ix_i/(1+x_i^2)$。同时开启 $i<j$ 两处，利用完整投影与相干直通的概率混合可得 $H_{ij}=(G_i+G_j-Z_{\{i,j\}})/(G_iG_j)=x_i+1/x_j$，未知强度恰好约去。若 $m\ge4$，从 $H_{3m}-H_{2m}$ 得到 $x_3-x_2$，从 $H_{12}-H_{13}$ 得到 $1/x_2-1/x_3$。两者之比为 $x_2x_3$，于是两个有序正数都已确定。回代再得其余位置和 $s_i=G_i(x_i+1/x_i)$，合计只需 $m$ 次单点设置及 $m$ 次双点设置，每种设置的概率可用重复制备估计。

`CERT` 三个内点时已经存在两组不同的有理切向坐标和强度，在全部八种终点设置下完全重合。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399847080)

<a id="mirror-arc-qomega-partial-bell-order"></a>

**绕同一根轴的三个闭路，交换前两圈能读出来吗？** `MODEL` 仍取有向面积为 $A,B,C$ 的三条共基点正向闭路，先制备前述返回实验中的贝尔对。每两圈之间在可达的两个贝尔态基底内作部分去相干：保持两个对角元，令非对角元乘以相同的 $r\in[0,1]$。最后投影回初态，记命中率为 $P$。

`ARGUED` 在此二维子空间里，每一圈对应一个平面旋转，每次切割把横向分量压为原来的 $r$ 倍；相乘得

$$
P(A,B,C;r)-P(B,A,C;r)=\tfrac12r(1-r)\sin(A-B)\sin C.
$$

当 $r=0,1$ 时，两种次序的读数相同；在八分球网格的中间保留率下，只要 $A\ne B$ 就可辨。

`MODEL` 用底数 $x>1$ 的黎曼零点相位作校准时，每次切割都从共轭配对的非平凡零点 $0<|\operatorname{Im}\rho|\le T$ 中按重数独立抽取两个相位，将相对相位施于第二个贝尔态，并丢弃抽样记录。各切割独立。

`ARGUED` 本书的经典 RH [@thm-ou-ch03-imported-rh] 给出单位相位，故 $r=(N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log x))^2$。固定 $x=p$ 为素数时，定底数兰道公式表明两种次序的命中率之差乘以 $(N(T)/T)^2$ 后趋于 $(\log p)^2\sin(A-B)\sin C/(8\pi^2p)$。该算术系数依赖这里指定的独立抽样方式。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399682045)

<a id="mirror-arc-qomega-hidden-station-order"></a>

**如果连站点的先后也忘了，终点读数还保留什么？** `MODEL` 在[四分之一圈的贝尔实验](#mirror-arc-qomega-bell-composed-monitoring)中，给每个中途切割站保留一个可开关的标签。各站的损耗固定且严格为正。设第 $i$ 个标签处的累积转角为 $t_i\in(0,\pi/2)$，各角互异，置 $x_i=\tan t_i$。

`ARGUED` 由单站与双站的终点概率算出的量满足 $H_{ij}=\min(x_i,x_j)+1/\max(x_i,x_j)$。从任一标签出发，向左或向右走远时，这个量各自严格减小。因此取其最小值就能找到一个端站，并列时两个都是端站。从选出的端站按 $H$ 递减排列其余标签，便得到沿途次序。设共有 $m\ge4$ 站，取齐 $m$ 个单站读数后，用至多 $2m-3$ 个双站设置排序。按新次序编号，端站与其余各站的配对已在手，再取 $(2,m),(3,m)$，即可恢复[各段转角和切割强度](#mirror-arc-qomega-blind-cut-inverse)。把所有 $t_i$ 同时换成 $\pi/2-t_i$ 则留下相同的单站读数，且每条混合差分中的相邻配对乘积只会倒序。故就算逐一查询所有开关组合，仍保留整条路线反向的自由。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399968570)


## 素数相位接收器与地址滤波

<a id="mirror-arc-qomega-optimal-prime-launch-qubit"></a>

**即使针对素数时钟重新选择记忆态，最困难的起步方向对还剩多少相干增益？** 沿用[三个两两可能混淆的方向](#mirror-arc-qomega-launch-rational-qubit)与等先验单次测量。对布洛赫球作去相干 $(x,y,z)\mapsto(rx,ry,z)$。置 $d_*(r)$ 为输出三个向量的最小两两距离在所有制备中的最大值。互为候选的三方向给出上界，按三个斜率比较结果编码即可在整张混淆图取得该三态性能。最优最坏成功率为 $P_*(r)=1/2+d_*(r)/4$。

北极、赤道上一点与南极给出 $d_*(r)\ge\sqrt{1+r^2}$。将一个最优三态组按纵坐标排序。因横向输出距离至多 $2r$，两个相邻纵向间距都至少为 $h=\sqrt{1-3r^2}$。当 $0\le r\le1/2$，最外两态的纵坐标模至少为 $2h-1$，去相干前其横向半径至多为 $a=\sqrt{1-(2h-1)^2}=O(r)$。两个相邻纵向间距中有一个至多为 $1$，该对的输出距离至多为 $\sqrt{1+r^2(1+a)^2}$。夹逼给出 $P_*(r)=3/4+r^2/8+O(r^3)$。若按重数从共轭配对的零点纵坐标中独立均匀抽取两次，把底数二的相对相位加于第二槽，则经典 RH [@thm-ou-ch03-imported-rh] 给出 $r=(N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log2))^2$。定底数兰道公式给出 $(N(T)/T)^4(P_*(r)-3/4)$ 的极限为 $(\log2/(2\pi\sqrt2))^4/8$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400625570)

<a id="mirror-arc-qomega-exact-prime-launch-qubit"></a>

**在强去相干区，[最优起步记忆](#mirror-arc-qomega-optimal-prime-launch-qubit)能否精确写出？** 令 $q=r^2$。在按纵坐标排序的三个输入态中，若中间纵坐标非负，就与最上方一态比较；否则就与最下方一态比较。记选中的外侧纵坐标模为 $z$，该对纵向距离至多 $z$，横向输出距离至多 $r(1+\sqrt{1-z^2})$。置 $u=\sqrt{1-z^2}$，任意三态的最小距离平方至多为 $1-u^2+q(1+u)^2$ 在 $0\le u\le1$ 上的最大值。对 $q\le1/2$，最大值为 $1/(1-q)$，在 $u=q/(1-q)$ 取得。用这一 $u$ 制备 $(-1,0,0)$ 与 $(u,0,\pm\sqrt{1-u^2})$ 三个布洛赫向量。前者和其余两态的输出距离平方均达上界，余下一对的距离平方为 $4(1-u^2)$，在 $q\le3/7$ 时也不低于上界。因此该区间的最优最坏成功率为 $P_*(r)=1/2+1/(4\sqrt{1-r^2})$。

对上述独立取样的底数二零点时钟，前十万个正纵坐标给出计算值 $P_*\approx0.750001455767$。用经典 RH [@thm-ou-ch03-imported-rh] 及定底数兰道公式，在减去当次实际保留率对应的 $r^2/8$ 后，$(N(T)/T)^8(P_*(r)-3/4-r^2/8)$ 趋于 $3(\log2/(2\pi\sqrt2))^8/32$。此处二阶项使用有限截断的 $r$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400625570)

<a id="mirror-arc-qomega-prime-path-phase-bit"></a>

**读回原胞奇偶性时，保存零点相位的哪一位最直接？** `MODEL` 在[单比特实验](#mirror-arc-qomega-parity-fixed-shot-minimax)的每份制备中，独立等概率抽取 $0<\gamma\le T$ 的一个正零点纵坐标，按重数计。在一臂施加参考相位 $\gamma\log p$，其中 $p$ 为固定素数。保向旋转读数取 $b=(1-\eta)/3$，允许前述掩码时取 $b=(1-\eta)/2$。

`ARGUED` 给定该零点，端口符号的期望为 $\epsilon b\cos(\gamma\log p)$。只读端口时，可用目录的已知均值符号统一校正，单比特偏置为 $b|\mathbb E_T\cos(\gamma\log p)|$。若每份能额外读到余弦的符号，先乘入端口再丢去参考位，则同样只留下一个比特，其偏置为 $b\mathbb E_T|\cos(\gamma\log p)|$。

`ARGUED` 用[书中冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)和[附录 C.1](appendix-c.md) 在 $p$ 的 Landau 公式，第一种余弦均值渐近于 $-(\log p)/(\sqrt p\log T)$。对每个固定的 $p^k$ 用同一公式即得圆周均匀分布，第二种绝对均值趋于 $2/\pi$。对 $b>0$ 与固定误判上限 $0<\alpha<1/2$，因此第一种多数表决所需制备数渐近于 $[\Phi^{-1}(1-\alpha)]^2 p(\log T)^2/[b^2(\log p)^2]$，其中 $\Phi$ 为标准正态分布函数；第二种所需制备数有界。

`CERT` 在前十万个正零点上，每个表值取半径 $3\cdot10^{-9}$ 的区间，设 $\eta=0,\ p=2$。用精确二项尾和的区间包络判定 $5\%$ 门槛，保向旋转在隐藏、保留符号时分别需 $7135,63$ 份，允许掩码时分别需 $3171,27$ 份。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401544880)

<a id="mirror-arc-qomega-paired-zero-reference"></a>

**观察者能用同一个零点给两条路径作内部参照吗？** `MODEL` 在[带素数相位的端口](#mirror-arc-qomega-prime-path-phase-bit)旁再制备一条可见度为一的参照路径。每对内，信号和参照都经历 $\phi=\gamma\log p$，给定 $\phi$ 后两个端口独立采样。

`ARGUED` 余弦端口的符号乘积期望为 $\epsilon b\,\mathbb E\cos^2\phi$。若两个端口各自独立抽取零点，期望则为 $\epsilon b(\mathbb E\cos\phi)^2$。用 $\cos^2\phi=(1+\cos2\phi)/2$ 和[附录 C.1](appendix-c.md) 在 $p^2$ 的 Landau 公式，共用零点时的乘数为 $1/2-(\log p)/(2p\log T)+o(1/\log T)$。

`NUM` 在前十万个正零点上取 $p=2$，两个乘数分别约为 $0.479348$ 和 $0.003413$。

`MODEL` 还可以每对独立等概率同测两路的余弦或同测两路的正弦。

`ARGUED` 即使两路相位分别为 $\phi_s,\phi_r$，平均乘积仍严格等于 $\epsilon b\cos(\phi_s-\phi_r)/2$。共同相位完全抵消。若将两条路径量子位保留到联合测量，分辨单激发态 $(|01\rangle\pm|10\rangle)/\sqrt2$，把其余输出记为无判定，则共同相位下三种概率恰为 $(1+\epsilon b)/4,(1-\epsilon b)/4,1/2$。保留无判定标记后，只在有效对中多数表决。若每对共享相位独立且均匀，两个平均密度矩阵在这个测量基中同时对角化，所得误判率也是任意联合测量可以达到的最小值。

`CERT` 设 $\eta=0$，要求误判率至多 $5\%$。保向旋转信号（$b=1/3$）用正交端口乘积需 $97$ 对，保留无判定标记需 $47$ 对；允许输入掩码（$b=1/2$）时分别需 $43,20$ 对。每对消耗一份信号和一份参照。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401614408)

<a id="mirror-arc-qomega-charge-ladder"></a>

**六十四槽都可寻址时，相位参照能跨过哪些缺口？** `MODEL` 在[共相位实验](#mirror-arc-qomega-paired-zero-reference)中，让信号只接受一单位相位，参照可用整数电荷集合 $S$。同一未知均匀相位 $\phi$ 在电荷 $j$ 上作用为 $e^{ij\phi}$。为每个扇区选一单位方向，其振幅模长为 $a_j$，$\sum a_j^2=1$。

`ARGUED` 按总电荷分块，两候选信号的密度差仅在同块的 $|0,j\rangle$ 与 $|1,j-1\rangle$ 之间有大小为 $b a_ja_{j-1}$ 的非对角元。最优等先验成功率为 $(1+b\sum_j a_ja_{j-1})/2$。若 $S$ 中最长连续段有 $\ell$ 个电荷，该和的最大值为 $\cos(\pi/(\ell+1))$，因为它是连续链邻接矩阵的一半的瑞利商。链上最大特征向量按正弦取值。

将六个二元位置指定为相位参照，若每位各有单位曝光，电荷为 $0,\ldots,6$，可见度因子最高为 $\cos(\pi/8)$。若位权为 $1,2,4,8,16,32$，可得 $\cos(\pi/65)$，总曝光为 $63$。将这些位权全数加倍，仍有六十四种不同电荷，却无相差一的电荷，故单位信号的可见度为零。若有 $k\ge1$ 个单位位置且在计算基中要求纯态有理射影振幅，最优值恰在 $k=1,2,4$ 可达。最优扇区模长满足 $a_1^2/a_0^2=2+2\cos(2\pi/(k+2))$。对有理振幅，此比值既有理又是代数整数，故须为整数。这给出上述三个 $k$；相应的扇区模方可取 $[1,1]$、$[1,2,1]$、$[1,3,4,3,1]$。最后一例在一位和三位扇区各放三个单位分量，在两位扇区放一个大小为二的分量。六位时整数振幅可逼近上确界。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401689017)

<a id="mirror-arc-qomega-six-prime-frame-harmonics"></a>

**若六个卦位直接接到六个素数寄存器，哪种路径相位能够保留？** `MODEL` 取 $P=\{2,3,5,7,11,13\}$，为六位地址 $a$ 指定无平方因子乘积 $m_a=\prod_j p_j^{a_j}$，在零点纵坐标 $\gamma$ 处作用为 $m_a^{i\gamma}$。信号的相位为 $s^{i\gamma}$，其中 $s>0$ 有理。从满足 $0<|\gamma|\le T$ 的全部非平凡零点纵坐标中按重数等概率抽取一个带符号纵坐标。信号与参照共用这次抽取，记 $C_T(x)=\mathbb E_T\cos(\gamma\log x)$。

`ARGUED` 参照振幅为 $u_a$ 时，两个奇偶候选的密度差具有非对角块 $bK$ 及其伴随，其中 $K_{ab}=u_a\overline{u_b}C_T(m_a/(s m_b))$。故单次最佳成功率为 $(1+b\|K\|_1)/2$，$\|\cdot\|_1$ 为奇异值之和。由[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 和[附录 C.1](appendix-c.md) 的固定频率公式，极限只保留 $m_a=s m_b$ 的边。一个帧内素数有 $32$ 条互不相交的边，两个不同帧内素数之比有 $16$ 条。等幅占据一条边即得最优可见度因子 $1/2$。素数平方及帧外素数均无精确配对。作为对照，若把同六个素数用作[同一相位的整数位权](#mirror-arc-qomega-charge-ladder)，最长连续段为 $7,\ldots,34$，单位信号的最优因子是 $\cos(\pi/29)$。

缺口仍有有限高度读数。对帧外素数 $\ell$，只有 $a=b$ 时频率或其倒数可为素数幂，故任何单位参照都有 $\|K\|_1\sim(\log\ell)/(\sqrt\ell\log T)$。若 $s=p^h$，其中 $p\in P,\ h\ge2$，首项按其余五位分块。除去公因子 $-(\log p)/(p^{h/2}\log T)$，每个有振幅的二阶块秩为一。写 $x=|u_0|^2,y=|u_1|^2$，其奇异值为 $\sqrt{(x+py)(x+y/p)}$，在 $x+y$ 固定时于 $x=y$ 最大。故相对于只占一个地址，首项最多放大 $(p+1)/(2\sqrt p)$ 倍，占据一对等幅地址就达到。

`NUM` 在前十万个正零点及其共轭上，以该参照读取 $13^2$，可见度因子约为 $0.045714$，单槽参照约为 $0.023455$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401718717)

<a id="mirror-arc-qomega-matched-filter-prime-bias"></a>

**[内部参考滤波器](#mirror-arc-qomega-unknown-phase-pilot-threshold)的命中强度处处非负，其零点平均相对圆周均值偏向哪一侧？** `MODEL` 记 $m=M-1$，在目标地址本身代入滤波器，略去模为一的因子，得到 $P_{XY}(t)=\prod_j\prod_{d=1}^j(1-t^d)$，其中 $j$ 按重数取 $X,m-X,Y,m-Y$。

`ARGUED` 未作共同测量缩放的强度为 $H=|P_{XY}|^2=h_0+\sum_{k\ge1}h_k(t^k+t^{-k})$，这里的和有限。圆周均匀平均为 $h_0$。取固定素数 $p$，用经典黎曼猜想的冻结定理 [@thm-ou-ch03-imported-rh] 给出 $t=p^{i\gamma}$，按重数平均正纵坐标 $0<\gamma\le T$。逐项对 $p^k$ 使用定底数兰道公式，则 $(N(T)/T)(\mathbb E_T H-h_0)$ 趋于 $-(\log p/\pi)\sum_{k\ge1}h_k p^{-k/2}$。去掉已知因子后，余下的符号可在 $\mathbb Q(\sqrt p)$ 中精确比较。

`CERT` 将每个坐标与其关于 $m/2$ 的反射相认，再允许交换两轴。$M=27,p=2$ 的 $105$ 个地址类中，这个中心化极限有 $41$ 个为正、$64$ 个为负。$M=32,p=13$ 的 $136$ 类中有 $21$ 个为正、$115$ 个为负。

`NUM` 取前十万个正零点，$27$ 阶网格上 $(0,0)$ 的 $\mathbb E_T H/h_0$ 约为 $0.72566$，$(2,10)$ 约为 $1.04931$。

`ARGUED` 同一算术输入与同一种非负测量容许相反的中心化偏差。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401103902)

## 谱采样与带符号的输运

<a id="mirror-arc-qomega-prime-word-phase-slope"></a>

**把六个素数开关串起来，观察者能还原哪些动作？** `MODEL` 相对于未翻转制备，翻转素数 $p$ 引入单位模传递因子 $h_p(z)=(p+z)/(1+pz)$。一个拼接词在各素数上的有向净次数为 $n_p$，总传递为 $\prod_p h_p^{n_p}$。

`ARGUED` 完整复传递只依赖六个净次数；在整圆上两传递相同，其在 $-p$ 的零极点阶数也相同，故六个净次数逐一相等。总绕数为 $-\sum_p n_p$。在 $z=e^{i\phi}$ 处相对未翻转参照读负相位导数，所得 $\sum_p n_p(p^2-1)/(p^2+1+2p\cos\phi)$ 对拼接可加。

`CERT` 对 $64$ 个二元地址，仅取 $\cos\phi=0$，此斜率已有 $64$ 个不同值，最小间隔 $24/5185$；在 $\cos\phi=1$ 则只得 $52$ 个值。

`ARGUED` 对任意实权重，任选六个不同的余弦即可恢复全部权重：两条响应之差通分后分子次数至多五，在六点消失便恒为零；各极点互异，可逐个取出系数。这里的斜率是相对于相位设定的导数。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398813859)

<a id="mirror-arc-qomega-spectral-centroid-map"></a>

**黎曼零点的谱正性怎样传到原胞？** `MODEL` 取固定素数 $p$。书中经典 RH [@thm-ou-ch03-imported-rh] 给出 $z=p^{\rho-1/2}=p^{i\gamma}$。下列两种编码均采用[六十四条顶点和重心射线](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-centroid-gram-flats)的正本原代表，每条射线由对应叶胞的三个顶点相加得到。负纵坐标给出其正伙伴的共轭相位，两者等权平均相当于取正纵坐标平均的实部。对同一批正零点按重数取平均，以 $\operatorname{Re}\mathbb E(f\bar g)$ 为内积。把重心 $v$ 编为 $v_1+v_2z+v_3z^2$，令 $c_j=\mathbb E\cos(j\gamma\log p)$。

`ARGUED` 三根坐标轴像的格拉姆矩阵 $H$ 对角元为 $1$，相邻元为 $c_1$，首尾元为 $c_2$。展开行列式得 $\det H=(1-c_2)(1+c_2-2c_1^2)=4\,\mathbb E[\sin^2(\gamma\log p)]\,\operatorname{Var}[\cos(\gamma\log p)]$。

`CERT` 当 $p=2$ 时，仅用前两个正零点就得到 $0.12460375\pm8\cdot10^{-9}$。

`ARGUED` 任意三条重心射线以 $V$ 为列矩阵，都满足 $\det(V^\top H V)=\det(H)\det(V)^2$。在上述底数 $2$、前两个正零点的样本上，半正定矩阵 $H$ 的行列式严格为正，故实线性映射是单射，$\operatorname{rank}(V^\top H V)=\operatorname{rank}(V)$。全部 $684$ 个共面三元组及 $40980$ 个满秩三元组都保持各自的秩。

`MODEL` 第二种编码先取正本原坐标，再为同一个 $v$ 编入乘法地址 $(2^{v_1}3^{v_2}5^{v_3})^{i\gamma}$。

`CERT` 共面的 $[1:1:1],[3:1:1],[5:2:2]$ 在同一零点样本中得到行列式 $0.7496831\pm6\cdot10^{-8}$。两种观察方式均给出半正定格拉姆矩阵，保留共面性的机制可由显式映射逐项检验。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-spectral-octant-holonomy"></a>

**同端点的两条路，钟差和输运是否随零点谱一起变化？** `MODEL` 在[三个相位通道的线性编码](#mirror-arc-qomega-spectral-centroid-map)中，以下球面构造要求 $H$ 正定。

`ARGUED` 固定 $p$ 时，$b_T=N(T)/T\to\infty$，下述兰道公式给出 $H\to I$，故充分大高度满足此条件。

`MODEL` 令单位球上的短大圆弧以单位速度运行。

`ARGUED` 从第一轴直接到第二轴，或经第三轴再到第二轴，两路用时之差（绕行减直达）恰为 $\ell=\arccos c_2$。采用第一、第二、第三轴为正序，沿第一轴到第二轴到第三轴再返回的闭路取有向面积 $+\Omega$。先绕行再逆走直达的闭路取负号。正面积读数代表正向闭路的转角（模一圈），其值为 $\Omega=2\operatorname{atan2}(\sqrt{\det H},1+2c_1+c_2)$。取 $0<\gamma\le T$ 的全部正零点，固定素数 $p$，写 $b_T=N(T)/T$、$a=\log(p)/(2\pi)$。定底数兰道公式给出 $b_T c_j\to-a/p^{j/2}$。在正交原胞附近，$\Omega-\pi/2=-2c_1-c_2+O(\max_j|c_j|^2)$，$\ell-\pi/2=-c_2+O(|c_2|^3)$，式中的指标取 $j=1,2$。直达和绕行时长分别为 $\arccos c_1$ 与 $\arccos c_1+\arccos c_2$；减去各自基线 $\pi/2,\pi$ 后乘 $b_T$，依次趋于 $a/\sqrt p$ 和 $a(1/\sqrt p+1/p)$。因此 $b_T(\ell-\pi/2)\to a/p$、$b_T(\Omega-\pi/2)\to a(2/\sqrt p+1/p)$，两种修正的比值趋于 $1+2\sqrt p$。同一度量的体积平方因子满足 $b_T^2(1-\det H)\to a^2(2/p+1/p^2)$，晚一阶才改变。

`NUM` 取 $p=2$ 和前十万个正零点，两种修正之比约 $4.040395$，极限约 $3.828427$。这些计时值依赖所选单位速度。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-clock-transport-inverse"></a>

**只看钟差和输运，能找回原胞的度量吗？** `MODEL` 对[三通道零点相位度量](#mirror-arc-qomega-spectral-centroid-map)，记相邻轴的点积为 $a$，首尾两轴的点积为 $b$，并取正定情形。

`ARGUED` 绕行与直达的单位速度用时之差为 $\ell=\arccos b$。按三轴正向绕行，取闭路有向转角的球面面积代表 $\Omega\in(0,2\pi)$。置 $k=\cos(\ell/2)$、$t=a/k$，立体角公式化为 $\cos(\Omega/2)=(k+t)/(1+kt)$。因此令 $h=\cos(\Omega/2)$ 就能反解 $a=k(h-k)/(1-kh)$、$b=\cos\ell$，恢复全部点积。若观察者仅保留无向切线，两个相差 $\pi$ 的转角作用相同。

`ARGUED` 例如在 $\ell=\pi/2$ 时，$(a,b)=(0,0)$ 与 $(-2/3,0)$ 的格拉姆行列式分别为 $1$ 与 $1/9$，有向输运分别转 $\pi/2$ 与 $3\pi/2$。它们在每条无向起始切线上给出完全相同的末线。记住切向箭头或单独记录直达时长就能分辨。

`CERT` 底数 $2$ 时，这两个度量均可用真零点上的正权重实现，分别用第 $1,2,6$ 和第 $1,2,4$ 个正零点。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399233171)

<a id="mirror-arc-qomega-zero-phase-coherent-sampling"></a>

**正零点的相位能采样多少个实振幅？** `MODEL` 给观测装置配备共同相位参照，在每个 $z=2^{i\gamma}$ 处记录实系数多项式 $P(z)=\sum_{j=0}^{d-1}v_jz^j$ 的实部与虚部。

`ARGUED` 如果 $d=2n$，少于 $n$ 个正零点只能提供少于 $d$ 个实线性读数。若所取 $n$ 个相位都不在实轴且实部互异，零读数意味着 $P$ 在这 $n$ 个相位连同共轭处都消失；次数至多 $2n-1$，于是全部系数为零。

`CERT` 用含误差区间的零点表核验，前四个正零点足以区分任意八个实振幅，前三十二个足以区分任意六十四个实系数。此处每个系数都是独立的线性输入。

`NUM` 恰取这三十二个零点时，六十四维归一化格拉姆行列式的常用对数约为 $-202.8340$。

`CERT` 增至前十万个正零点，各行所有非对角绝对值之和均小于 $0.468$，故每个输入的观测范数平方介于原值的 $0.532$ 倍与 $1.468$ 倍之间。此读数要求保留相位；仅测强度时可出现前述八槽制备的整圆歧义。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-positive-zero-octant-rule"></a>

**最早用哪几个零点就能把三根相位轴调回正交？** `MODEL` 在底数 $2$ 处记 $u_i=\cos(\gamma_i\log2)$，按正零点高度排序。对实系数输入，令 $z_i=2^{i\gamma_i}$，采用实内积 $\langle f,g\rangle=\operatorname{Re}\sum_i w_i f(z_i)\overline{g(z_i)}$。等价地，在复格拉姆矩阵中分别以 $w_i/2$ 的权重采样 $z_i$ 和 $\overline{z_i}$。幂通道的第 $(j,k)$ 项于是等于 $\sum_i w_i\cos((j-k)\gamma_i\log 2)$。

`ARGUED` 要使 $1,z,z^2$ 三个通道的格拉姆矩阵恰等于 $I_3$，归一化非负权重需要满足 $\sum_i w_i u_i=0$ 及 $\sum_i w_i u_i^2=1/2$。取第 $1,2,6$ 个零点。对这三个不同节点，二次拉格朗日插值给出精确权重 $w_i=(1/2+u_ju_k)/[(u_i-u_j)(u_i-u_k)]$，其中 $j,k$ 为其余两节点。

`CERT` 区间计算证实三者为正，`NUM` 约为 $0.31229,0.12252,0.56519$。

`ARGUED` 按精确权重平均，三维线性编码的每个点积都恢复，包括八分球的原始边长与四分之一圈的输运转角。

`CERT` 前五个节点做不到：其余弦范围 $[m,M]$ 满足 $-mM<0.055$；任意支持在此区间且均值为零的分布都满足 $\mathbb E u^2\le-mM$，达不到 $1/2$。因此第六个零点首次使这种正权校准成为可能。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-positive-eight-phase-rule"></a>

**八个系数可以读出之后，何时能把它们的距离也精确还原？** `MODEL` 底数固定为 $2$，沿用复振幅读数和归一化非负采样权重。输入系数为实数。用测得振幅的加权内积的实部计算格拉姆矩阵，等价地，把每个权重均分给一对共轭相位。

`ARGUED` 要使 $1,z,\ldots,z^7$ 的格拉姆矩阵等于 $I_8$，必须且只需让从一阶到七阶的余弦矩同时为零。

`CERT` 前十八个正零点首次允许这种选择。取序号 $1,2,3,4,6,7,8,18$，用总权为一和七项矩约束解八个权重，区间线性代数验证了唯一解的每个分量均严格为正。前十七个零点还有一项可直接复算的排除凭证：以 $-43618,-39865,0,0,1330,19528,12005$ 为一阶至七阶余弦的系数，所得函数在十七个采样点的值都超过 $9999$。任何归一化非负平均都为正，而七项余弦矩若全为零，此函数的平均也必须为零。

`ARGUED` 在这个观察方案中，前四个正零点足以区分所有八维输入，第十八个才首次允许精确保持每个输入的长度。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-positive-sixtyfour-rule"></a>

**扩大到六十四个独立实振幅。** `MODEL` 将第 $j$ 个通道编为 $z^j$，$0\le j<64$，在成对零点相位上读取复振幅。将每个正纵标的权重均分给两个共轭相位，则通道 $j,k$ 的格拉姆矩阵元等于 $|j-k|$ 阶加权余弦矩。

`CERT` 取底数 $2$，前三十二个正零点足以区分任意两个输入。若要求同一套归一化非负权重精确保留所有输入的点积，最早可用的前缀则止于第 $301$ 个正零点。上界来自在此前缀中选出的 $64$ 个节点，对零至六十三阶余弦矩列方程；用零点区间解线性系统，每个权重都严格为正。下界由一组公开的整数系数给出：相应的余弦多项式无常数项，在前 $300$ 个采样点均大于 $9985$。

`ARGUED` 若存在等距的正权采样，六十三个非恒定余弦矩应全为零，故多项式均值为零，与逐点正性冲突。这一门槛针对任意六十四个独立系数。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

## 六区块寄存器的读数

<a id="mirror-arc-qomega-six-block-records"></a>

**六个原生闭路拼成的 $64$ 条路线，末端能读出几种？** `MODEL / ARGUED` 沿用[两块换序实验](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-cut-order-bracket)的观察寄存器。每块之后都施行一次 $F(p,q)=(q,p+q)$；末块之后的这一步对所有路线相同，且可逆。在射影坐标中，块 $A,B$ 连同更新分别施行 $FJ,F$。由 $JFJ^{-1}=-F^{-1}$，每个长 $n\ge1$ 的词作用为 $F^kJ^e$，差一个公共符号。记 $a_i=1$ 表示 $A$，$a_i=0$ 表示 $B$，并取后缀奇偶 $s_j=\sum_{i>j}a_i\bmod2$，$0\le j\le n$。则 $e=s_0,\ s_n=0$。令 $m=s_1+\cdots+s_{n-1}$，从右向左把 $J$ 移过各个 $F$，得到 $k=n-2m$。又因 $a_i=s_{i-1}\mathbin{\mathrm{xor}}s_i$，每对 $(m,e)$ 恰对应 $\binom{n-1}{m}$ 个词。

这 $2n$ 种末端在任一非零有理输入射线上均可区分。固定 $e$ 时，两个不同指数若给出同一条射线，就会产生 $F$ 的某个非零幂的有理特征线。$F$ 的两个特征值绝对值不同，其两条特征线的斜率均为无理数，故无此可能。若 $e$ 不同，两指数之差为偶数，重合就要求 $F^{2j}J$ 有实特征线，而 $(F^{2j}J)^2=-I$。

取 $n=6$，全部 $64$ 条路径均有 $48$ 条原生边和带符号输运 $H^6$。寄存器给出 $12$ 种有理射影末端。带符号代表的整体符号可随路径词而变。每个奇偶类中六种射影末端的重数为 $1,5,10,10,5,1$。再固定恰有三块 $A$，留下 $20$ 条总直角数同为九的路径。此时 $s_0=1,s_6=0$，后缀串恰有两段连续的 $1$ 和两段连续的 $0$。对 $m=1,2,3,4$，把 $m+1$ 个 $1$ 和 $6-m$ 个 $0$ 各拆成两段正长度，给出 $m(5-m)$ 种，重数依次为 $4,6,6,4$。若这 $20$ 条等概率，只读一次末端来猜整条路径，最优成功率为 $4/20$。这里的 $64$ 计长为六的路径词，与 §38.18 的双侧门之间若要逐门对应，须另给编码。

<a id="mirror-arc-qomega-six-native-reading-cost"></a>

**只在五个接缝更新，怎样从一个末端读出六块的先后？** `MODEL / ARGUED / CERT` 在[六块闭路的次序读数](#mirror-arc-qomega-six-block-records)中，让五个接缝分别执行 $c_1,\dots,c_5$ 次 $F$。每个 $c_j$ 都是正整数，且所有候选路线使用同一日程。读数在末块结束时取得。记 $C=\sum_j c_j$，$M=\sum_j c_js_j$，其中 $s_j$ 是第 $j$ 个接缝以后的 $A$ 块数奇偶。则末端射线为 $F^{C-2M}J^{s_0}[v]$。沿用非零有理输入，两条末端射线相同恰在 $(M,s_0)$ 相同。五个后缀位独立，所以要找回全部 $64$ 个词，每种奇偶下都须有 $32$ 个不同的子集和。子集和是 $0$ 至 $C$ 内的整数，故至少需要 $31$ 次更新。取 $(1,2,4,8,16)$ 恰好达到。

若已知恰有三块 $A$，则共同的原生读数为 $48$ 条边、输运 $H^6$、九个直角。要把这 $20$ 条路线全部分开，最少只需 $26$ 次更新。例如 $(1,2,4,12,7)$ 给出不同的 $20$ 个 $M$，依次为 $2,4,5,6,7,8,10,12,13,14,15,16,17,18,19,20,22,23,24,25$。下界可有限核验：将五个正权重各减一，费用至多 $25$ 对应五个非负数之和至多 $20$，共有 $\binom{25}{5}=53130$ 种日程。按六位词的字典序取恰有三块 $A$ 的 $20$ 项，再由后缀奇偶计算分数，核验每个日程中至少有两个分数相同。Lean 内核已检查穷举、它与二十个分数的联系，以及费用为 $26$ 的见证。这项费用计量观察寄存器的更新次数。[逐项分数与内核复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396754336)

<a id="mirror-arc-qomega-six-finite-resolution"></a>

**有限位宽的读数还能分开同样的路径吗？** `MODEL / ARGUED / CERT` 沿用[六块路径的更新日程](#mirror-arc-qomega-six-native-reading-cost)，把末端的互素整数向量模 $m$ 读作射影点，即忽略可逆标量。两末端的模 $m$ 射影读数相同，恰在其行列式被 $m$ 整除。事实上，第一向量可以补成整数幺模基，在此基中第二向量的横向坐标就是行列式；横向坐标模 $m$ 消失时，由于第二向量也本原，其纵坐标必可逆。

取制备 $v=(p,q)$、缺额 $d=p^2+pq-q^2$。两词总 $A$ 数奇偶相同，接缝分数为 $M,M'$ 时，行列式的绝对值为 $|d|f_{2|M-M'|}$，其中 $f_k$ 是斐波那契数。这由 $\det(v,F^kv)=d f_k$ 及 $\det F=-1$ 得到；对 $Jv$ 缺额只变号。令 $u=m/\gcd(m,d)$。若 $u=1$，所有同奇偶的分数均重合；否则令 $z(u)$ 为首个满足 $u\mid f_z$ 的正整数。由于 $F^k=f_kF+f_{k-1}I$，零余数恰在 $F^k$ 模 $u$ 为标量时出现，所有这样的指数构成 $z(u)$ 的倍数。故读数只保留 $M$ 模 $z(u)/\gcd(2,z(u))$ 的信息。

| 候选路径 | 更新次数 | 最小可用整数模数 | 最小可用素数 |
| --- | ---: | ---: | ---: |
| $20$ 条，总直角均为九 | $26$ | $25$，制备 $(3,1)$ | $53$，同一制备 |
| 全部 $64$ 条 | $31$ | $50$，制备 $(0,1)$ | $67$，任意本原制备 |

对 $20$ 条路径，小于 $25$ 的模数均容不下同奇偶的 $20$ 个分数。取模 $25$，更新日程 $(1,2,4,12,7)$ 的分数逐个不同。小于 $53$ 的素数中只有 $43$ 的分数周期达到 $20$，实际为 $22$；在循环群中枚举五个权重，仍有两个分数必然重合。模 $53$ 的分数周期为 $27$。对全部 $64$ 条，每种奇偶各需 $32$ 个分数；小于 $50$ 的模数均不足。模 $50$ 以 $(0,1)$ 制备，五个权重 $1,2,4,8,16$ 给出 $64$ 个不同的末端。小于 $67$ 的素数射影直线至多有 $62$ 个点。模 $67$ 时同奇偶的分数周期为 $34$，且 $F^{2j}J$ 的平方为 $-I$，因 $-1$ 模 $67$ 不是平方，异奇偶的射线不能相等。这里比较的是同一套单次末端读数允许的模数和制备。[周期、枚举与见证](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396970189)

<a id="mirror-arc-qomega-six-prime-preparation-cost"></a>

**同一条路线换一个初始方向，要多付多少辨认代价？** `MODEL / ARGUED` 取[有限模数读数](#mirror-arc-qomega-six-finite-resolution)中的 $N=20$ 条九直角路径，等概率选择路径，五个接缝仍用 $(1,2,4,12,7)$。对固定制备 $v=(p,q)$，记 $b_m(v)$ 为不同的模 $m$ 末端射影读数个数。每个读数最多能正确辨认其所在类中的一条路径，故最优误判率恰为 $1-b_m(v)/N$。取参照制备 $v_*=(0,1)$，令 $b_1=1$。若 $\ell$ 为素数、$h=v_\ell(|p^2+pq-q^2|)$，则对所有 $j\ge1$，

$$
b_{\ell^j}(v)=b_{\ell^{\max(0,j-h)}}(v_*).
$$

这是逐对碰撞判据的直接结果：同奇偶词的每个行列式都含同一个缺额因子。若 $j\le h$，所有词在模 $\ell^j$ 下合为一类；超过这 $h$ 级，整张分类表才开始重现参照制备的精度层级。

现在独立抽取模数：给 $m$ 的权重为 $\Lambda(m)e^{-m/X}$，其中 $\Lambda$ 为冯·曼戈尔特函数。素数定理与分部求和给出总权重渐近于 $X$。两条不同有理射线的非零整数行列式只有有限个因子，故有误判贡献的模数只有有限多个。记抽样后的最优误判率为 $P_v(X)$，则

$$
\lim_{X\to\infty}XP_v(X)=K(v)
=\frac1N\sum_\ell\log\ell\sum_{j\ge1}\bigl(N-b_{\ell^j}(v)\bigr)
=K(v_*)+\frac{N-1}{N}\log|p^2+pq-q^2|.
$$

最后一式来自每颗素数额外的 $h$ 个全碰撞层，每层增加 $N-1$。例如 $K(0,1)\simeq47.84723987$，$K(3,1)\simeq50.12524038$，差恰为 $(19/20)\log11$。所有单位缺额制备均在每个给定模数达到最小误判率，故在任意非负模数权重下也达到最小值。这个对数项度量初始标架对辨路造成的损失。[逐层计数与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397086134)

<a id="mirror-arc-qomega-six-octant-cut"></a>

**把六拍切成前后三拍，仪器留下哪几个比特？** `MODEL / ARGUED` 在[六块路径标记](#mirror-arc-qomega-six-finite-resolution)中，取初始列 $(0,1)$，五处接缝依次作 $1,2,4,8,16$ 次更新。把六位地址写作 $(x_1x_2x_3,y_1y_2y_3)$，沿模 $7$ 射影直线读取末端。仪器恰好看见

$$
(x_1,\ x_2,\ x_3\mathbin\oplus y_1\mathbin\oplus y_2\mathbin\oplus y_3).
$$

`CERT` 对上述初始列和接缝次序穷举全部 $64$ 个六位地址。八种三位读数按二进次序对应斜率 $\infty,0,2,3,6,1,5,4$。可先手算 $F^8=-I\bmod 7$，最后两处接缝遂在射影读数中消失。末三拍只按奇偶决定是否多作一次直角转动。逐项代入八种前三拍便得到上表。

固定前三位，八个后缀按奇偶分为两个四元类。固定后三位，八个前缀各自单独成类。若均匀叠加这八个候选，将末端读数复制到正交的环境记录后忽略环境，则每个大小为 $k$ 的类贡献一个本征值 $k/8$。前一种切片给出纯度 $1/2$、最优猜中率 $1/4$，后一种给出纯度 $1/8$、猜中率 $1$。这两次实验使用同一组原生闭路和同一台仪器。六位字与两个卦限的对应属于所选编码，寄存器的等读关系依赖指定的接缝操作。[可重放的有限验证](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397220615)

<a id="mirror-arc-qomega-six-prime-smoothing-crossings"></a>

**按素数幂抽读时，线性归一化会朝哪个方向偏？** `MODEL / ARGUED` 沿用[九直角路径实验](#mirror-arc-qomega-six-prime-preparation-cost)的二十条路径，制备取 $(3,1)$。用 $g(t)=t^4e^{-t}/24$ 调节观察尺度，模 $m$ 的抽样权重为 $\Lambda(m)g(m/X)$。令 $b_m$ 为可辨类别数，记

$$
 A(X)=\sum_m(1-b_m/20)\Lambda(m)g(m/X),\qquad Z(X)=\sum_m\Lambda(m)g(m/X).
$$

每对不同射线只有有限个可碰撞的模数，因此分子是有限和。精确误判率为 $A/Z$。把归一化换成素数定理给出的线性主项 $X$，即得 $A/X$。

`CERT` 固定这二十条路径、制备和核函数。在 $X=70,80,90$，精确误判率减去线性估计依次约为 $+5.87\cdot10^{-9},-2.98\cdot10^{-9},+8.50\cdot10^{-10}$。区间计算逐项累加素数幂，并用正项几何上界控制尾和。三个区间均排除零，故误差在 $(70,80)$ 和 $(80,90)$ 中各至少换号一次。

这项观察里，几何决定哪些模数会混淆路径，算术决定这些模数获得多少权重。将 $Z(X)$ 作梅林反演，其因子为 $-\Gamma(s+4)\zeta'(s)/(24\zeta(s))$。书中冻结的[临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)将非平凡零点对应的极点定位在 $\operatorname{Re}s=1/2$；具体三个尺度的符号由上述有限区间计算给出。[逐项核算与尾界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397309042)

## 同一标架中的素数幂

<a id="mirror-arc-qomega-frame-prime-squares"></a>

**素数一次项能看出闭路标架的转动吗？** 取[闭路平均](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-closed-transport-spectrum)中的 $t_k=\operatorname{Tr}K^k=6/2^k+12/8^k$、$r_k=\operatorname{Tr}P^k=1+2/4^k$。定义一个算术观测：在每个素数 $p$ 放同一局部因子 $\det(I-p^{-s}K)^{-1}$，在 $\Re s>1$ 将所有因子相乘得到 $F_K$，对终点算子同样定义 $F_P$。把三个方向与三次终点读数相较，素数幂 $p^k$ 的迹权差为 $d_k=t_k-3r_k=(6\,2^{-k}-3)r_k$。于是 $d_1=0$，$d_2=-27/16$，以后每项都严格为负。写 $\Delta\Psi(X)=\sum_{p^k\le X}d_k\log p$。第 15 章引用的[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给[冻结的 Schoenfeld 界](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le)提供参数 `hRH`。对实数 $y\ge5000$，该界给出 $|\psi(y)-y|\le(7/8)\sqrt y\log^2 y$。 `ARGUED` 定义 $\theta(y)=\sum_{p\le y}\log p$。在 $\psi(y)$ 中减去 $j\ge2$ 的素数幂，每个 $j$ 的和至多为 $y^{1/j}\log y$，指数个数至多为 $\log_2 y$，故 $\theta(y)=y+O(\sqrt y\log^2 y)$。取 $y=\sqrt X$，平方项是 $-(27/16)\theta(\sqrt X)$，其误差为 $O(X^{1/4}\log^2X)$。权重 $d_k$ 一致有界，用同一计数从 $k=3$ 起求和得尾项 $O(X^{1/3}\log^2X)$。于是 $\Delta\Psi(X)=-(27/16)\sqrt X+O(X^{1/3}\log^2X)$。 [第 15 章的两步引用](https://github.com/the-omega-institute/trureturing-books/blob/930e7c6b17b0fec7e57ce785a171b6decef2dbad/books/omega-unification/zh/ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#L47)

这项消去还可直接在零点上检验。因 $t_1=9/2,\ t_2=27/16$，欧拉乘积的对数逐项给出

$$F_K^{32}=\zeta(s)^{144}\zeta(2s)^{-45}E_K(s),\qquad (F_K/F_P^3)^{32}=\zeta(2s)^{-27}E_\Delta(s).$$

余因子的对数均从 $p^{-3s}$ 起，系数有界，所以 $E_K,E_\Delta$ 在 $\Re s>1/3$ 全纯且无零点。由上述冻结定理，$\zeta(2s)$ 的非平凡零点实部为 $1/4$，故在 $\Re s>1/3$ 的所有有限值均非零。第一式中每个重数为 $m$ 的非实经典零点具有重数 $144m$，第二式中这些零点全部消去。因 $\zeta(1/2)\ne0$，$\zeta(2s)$ 在 $s=1/2$ 的一阶极点分别在 $F_K^{32}$ 与 $(F_K/F_P^3)^{32}$ 留下 $45$ 阶和 $27$ 阶实零点。给每个素数配置同一输运算子，是这项比较所选的定义。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404367955)

<a id="mirror-arc-qomega-prime-cube-frame"></a>

**能构造一个在素数与素数平方上都读零的标架观测吗？** 沿用上述门与素数幂的对应。令 $P,K,Q$ 分别输运端点质量、三维切向量、五维实对称无迹偏振张量，张量沿闭路按 $X\mapsto R X R^\top$ 变换。记 $h_k=\operatorname{Tr}Q^k-\operatorname{Tr}K^k-2\operatorname{Tr}P^k$。若一条闭路的标架转角为 $\phi$，三个表示的迹之差逐路便是 $(1+2\cos\phi+2\cos2\phi)-(1+2\cos\phi)-2=-4\sin^2\phi$。一拍或两拍返回时只能转零圈或半圈，因此 $h_1=h_2=0$。三拍已有四分之一圈，之后可在起点追加静止门，故所有 $k\ge3$ 都有 $h_k<0$。

对三拍闭路，记 $z=\operatorname{tr}R$。此路的差为 $(z+1)(z-3)$。逐项累加[一门与双门的标架计数](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-full-frame)，反转直达门即闭合第三条边。固定起点的 $22528$ 个返回字按十二个起点与门权重乘 $12/64^3$，给出 $h_3=-157/192$。第 15 章引用的[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给[冻结的 Schoenfeld 界](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le)提供参数 `hRH`。对 $y\ge5000$，$|\psi(y)-y|\le(7/8)\sqrt y\log^2y$。 `ARGUED` 在 $\psi(y)$ 中减去 $j\ge2$ 的素数幂，它们合计为 $O(\sqrt y\log^2y)$，故 $\theta(y)=\sum_{p\le y}\log p=y+O(\sqrt y\log^2y)$。取 $y=X^{1/3}$，立方项 $h_3\theta(X^{1/3})$ 的误差为 $O(X^{1/6}\log^2X)$。各 $h_k$ 一致有界，逐指数用 $X^{1/k}\log X$ 估计从 $k=4$ 开始的尾和，得 $O(X^{1/4}\log^2 X)$。因此 $\sum_{p^k\le X}h_k\log p=-(157/192)X^{1/3}+O(X^{1/4}\log^2 X)$。系数的符号来自各闭路的几何量。 [第 15 章的两步引用](https://github.com/the-omega-institute/trureturing-books/blob/930e7c6b17b0fec7e57ce785a171b6decef2dbad/books/omega-unification/zh/ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#L47) [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404542689)
