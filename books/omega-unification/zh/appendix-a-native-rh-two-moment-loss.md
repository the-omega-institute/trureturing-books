# 两矩守恒下的读出损失

在门计时的阈值比较中，读出为两个阈值的铰链差。若扰动同时保持总质量和倒数矩，有限载体上的三个站点就足以检验无容量限制时的最坏损失。施加非负性后，每个站点可移出的质量受到基线限制。以下从三点判据出发，给出带容量约束的最优值和证书。

## 同时守恒两个矩时的三点判据

设载体为 $Q_*=\sum_{x\in S}m_x\delta_x$，其中 $S$ 是有限正时间集合且 $m_x>0$，并同时要求误差守恒未加权质量与倒数矩，令 $u_x=m_x e(x)/x$，可由 $e(x)=xu_x/m_x$ 恢复误差。两条条件分别给出 $\sum_{x\in S}xu_x=0$ 和 $\sum_{x\in S}u_x=0$，预算为 $\sum_{x\in S}|u_x|\le\rho$。固定一对阈值，并沿用其铰链差 $F$。最大残差损失是 $\rho$ 乘以下式在 $S$ 中所有 $x<y<z$ 上的最大值，最大值计算中也纳入零。
$$
\frac12\left|F(y)-\frac{(z-y)F(x)+(y-x)F(z)}{z-x}\right|.
$$
给定容差 $d$，每个时间对仿射拟合系数 $(a,b)$ 施加带状约束 $|F(x)-a-bx|\le d$。在三个点上，把两端点连线平移中间误差的一半，便达到最小容差。系数平面中的 Helly 定理将所有三点拟合合并为一个全局拟合。扣除仿射项不改变配对。达到最大值的三点可取带号权重正比于 $(z-y,-(z-x),y-x)$，两矩同时消去。按预算缩放并选取符号即可取到锐界。少于三个支撑点时最大损失为零。 [Helly (1930)](https://doi.org/10.1007/bf01696777) · [两矩锐界的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/26f47f5db1c8e85b6dfe10be80532f01fcefc048/D5/S3/Geometry/ProbabilityTransport/JointMomentTripleLoss.lean#L262)

对有限个位于正时间的正质量原子，令基准倒数坐标为 $h_x=m_xg(x)/x$，扰动坐标仍为 $u_x=m_xe(x)/x$。非负约束是在每个位置有 $h_x+u_x\ge0$。对预算 $\rho\ge0$，所有满足预算和两个零矩的带号扰动都保持非负，当且仅当每个位置满足 $h_x\ge\rho k_x$。其中 $k_x$ 是位置 $x$ 的最大归一化减量。载体不足三个点时，所有 $k_x$ 均为零。内点的系数为 $1/2$。极端位置的系数为其余各点的跨度除以全跨度，再乘 $1/2$。 [自动保持非负的 Lean 判据](https://github.com/the-omega-institute/trureturing/blob/8442fd47809a63c423f2c7c3c4f69810dc3adcc5/D5/S3/Geometry/ProbabilityTransport/JointPositivityRadius.lean#L288)

位置 $x$ 的减量等于扰动与该位置负指示函数的配对。任取载体中的三点 $a<x<b$，该三点组给出半偏差 $1/2$。在最小位置，端点插值权重的单调性使第二小和最大位置给出最大系数。在最大位置采用最小和第二大位置。取位置 $(1,2,3)$ 与基准倒数坐标 $(1/5,1/2,1/4)$，三个系数是 $(1/4,1/2,1/4)$，自动保持非负的精确预算为 $4/5$。预算为一时，带号向量 $(-1/4,1/2,-1/4)$ 守住两个矩，但会使第一个坐标为负。超出自动保持非负的范围时，优化须纳入每个 $u_x$ 的下界。

对支撑在 $[c,s]$ 上的一般有限载体，其中 $c>0$，取可积带号密度 $u$，以 $e(w)=wu(w)$ 恢复误差。两个约束是 $\int u\,dQ_*=\int wu\,dQ_*=0$，预算为 $\int|u|\,dQ_*\le\rho$。取连续读出 $F$ 及支撑中任意三个依次递增的点，记上方插值偏差公式的值为 $\Delta$，其中已含系数 $1/2$。若 $0\le d<\Delta$ 且 $\rho>0$，就存在误差使 $\int uF\,dQ_*>\rho d$。 [严格下界的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/b625a7aa9fa4750cc0715791de9ad3849451de89/D5/S3/Geometry/ProbabilityTransport/JointMomentLocalization.lean#L227)

分别取三个点的正质量小邻域，将其指示函数归一化到积分为一。记三个局部时间均值为 $a<b<k$。将系数向量 $(k-b,-(k-a),b-a)$ 乘以 $\rho/[2(k-a)]$，用所得系数组合三个归一化指示函数。系数的总和与按时间均值加权的总和均为零。缩放后系数绝对值之和为 $\rho$，从而控制密度绝对值的积分。邻域缩小时，时间均值和读出均值都趋向对应的点值。整体符号取为使配对非负的一侧，邻域充分小时严格不等式成立。

取 $[1,3]$ 上的 Lebesgue 测度与 $F(w)=|w-2|$，三点 $5/4,2,11/4$ 给出 $\Delta=3/8$。预算为一时，存在带号误差使配对超过 $1/4$。对每个 $0\le d<\Delta$，上述构造都给出严格大于 $\rho d$ 的配对。

对实线上一般有限测度 $Q_*$，设基准密度 $h$ 可积且几乎处处非负。若支撑包含 $x<y<z$，且 $Q_*(\{y\})=0$，则对每个 $\rho>0$，存在带号密度 $u$，使 $u$ 与 $wu$ 可积，$\int u\,dQ_*=\int wu\,dQ_*=0$ 且 $\int|u|\,dQ_*\le\rho$，同时 $h+u$ 在一个正测度集上为负。在正时间上取 $h=g/w$、$e=wu$，两个零积分分别表示倒数矩与未加权质量守恒，且 $g+e=w(h+u)$ 与 $h+u$ 同号。 [不能自动保持非负的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/e565f342913af09cd1463112d52e2b41f266b683/D5/S3/Geometry/ProbabilityTransport/JointAtomlessPositivity.lean#L39)

取 $y$ 的一个不含 $x,z$ 的球邻域，使 $h$ 在其中的积分小于 $\rho/4$。球邻域缩至零测单点，而 $h$ 可积，故可这样选取。取连续帐篷函数 $F$，使其在 $y$ 处等于 $-1$、在球外等于零、取值在 $[-1,0]$。此时该三点组的半偏差为 $1/2$。对 $d=1/4$ 使用严格配对构造，得到 $\int uF\,dQ_*>\rho/4$。若 $h+u$ 几乎处处非负，则几乎处处有 $uF\le h|F|$，配对至多为球上 $h$ 的积分。

对限制在 $[1,3]$ 上的 Lebesgue 测度取 $h=1$，支撑点 $5/4,2,11/4$ 满足上述条件。只有预算为零时，每个双矩扰动都保持非负，因为绝对值积分为零迫使 $u$ 几乎处处为零。在施加非负约束后求最大残差损失仍需另外求解。

对实线上支撑无限的有限测度 $Q_*$，任取可积且几乎处处非负的基准密度 $h$，自动保持非负的预算为零。对每个 $\rho>0$，存在带号密度 $u$，使 $u$ 与 $wu$ 可积，$\int u\,dQ_*=\int wu\,dQ_*=0$ 且 $\int|u|\,dQ_*\le\rho$，同时 $h+u$ 在一个正 $Q_*$ 测度集上为负。 [无限支撑情形的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/a509ce9740e0ce81a719ff9010664df2c96b5c4e/D5/S3/Geometry/ProbabilityTransport/JointInfiniteSupportPositivity.lean#L78)

选取依次递增的 $N+2$ 个支撑点，使 $N\rho/4>\int h\,dQ_*$。取所选的两端点为锚，在其余 $N$ 个点周围取两两不交的球，且每个球都避开两锚。各球上的基准积分之和至多为 $\int h\,dQ_*$，故至少有一个球的基准积分低于 $\rho/4$。在该球上取负帐篷函数，严格配对下界就超过非负性所允许的上界。纯原子测度也适用。例如给每个正整数 $n$ 赋质量 $2^{-n}$，并取 $h=1$。所有正整数点都有正质量，破坏非负性所需的绝对值积分代价下确界为零。预算为零时，扰动几乎处处为零。

同一个三点检验也给出全局上界。固定连续读出 $F$、有限载体和正预算 $\rho$。对 $d\ge0$，所有可行配对都至多为 $\rho d$，当且仅当支撑中每个有序三点组的上式半偏差都至多为 $d$。若有三点组违反条件，其邻域构造给出严格下界。上界方向取两个不同的支撑点，将仿射系数限制在一个紧平行四边形内。任取有限族闭拟合带，加入这两个点后应用有限拟合，得到该有限族与平行四边形的交点。由紧性可得一个在整个支撑上绝对残差至多为 $d$ 的仿射函数。两个矩约束保证扣掉该函数不改变配对。支撑至多一个点时可以精确拟合。 [全局判据的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/fecb3211cedd48ef737de4a4db4eb4df98f814d5/D5/S3/Geometry/ProbabilityTransport/JointGlobalFit.lean#L82)

在紧支撑载体上，读出的连续性保证三点偏差有界。配对上确界等于 $\rho$ 乘以所有三点半偏差与零的上确界。只要带号密度及其与时间、读出的乘积可积，这个统一阈值判据也适用于无界支撑。对正时间上的倒数坐标误差，取 $u=e/w$ 并要求这两个乘积可积。该判据针对固定读出，例如两个固定阈值对应的铰链函数之差。精确取到与 $g+e\ge0$ 约束仍各有额外条件。

若带号密度 $u$ 满足两个零矩 $\int u\,dQ_*=\int wu\,dQ_*=0$ 与预算 $\int|u|\,dQ_*\le\rho$，给定仿射上界后可判定何时取等。设 $u$、$wu$ 和 $uF$ 均可积。设 $R(w)=F(w)-a-bw$ 几乎处处满足 $|R(w)|\le d$，其中 $d>0$。两个矩约束给出 $\int uF\,dQ_*=\int uR\,dQ_*$。配对等于 $\rho d$ 当且仅当 $\int|u|\,dQ_*=\rho$，且几乎处处在 $u>0$ 时有 $R=d$，在 $u<0$ 时有 $R=-d$。这是因为 $d|u|-uR$ 非负，取等时它的积分必为零。 [取等判据的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/c10331d17b235b6bdfaa8cb75a67b4496db98943/D5/S3/Geometry/ProbabilityTransport/JointMomentAttainment.lean#L20)

对 $[1,3]$ 上的 Lebesgue 测度与 $F(w)=|w-2|$，常数拟合 $1/2$ 给出上界 $\rho/2$。支撑三点 $1,2,3$ 的一半插值偏差恰为 $1/2$，故严格下界的构造可逼近这个值。余项 $|w-2|-1/2$ 的两个取等水平集为 $\{1,3\}$ 与 $\{2\}$，均为零测集。取等会迫使 $u$ 几乎处处为零，与用满正预算矛盾。因此当 $\rho>0$ 时，上确界为 $\rho/2$，任何带号密度都无法取到。 [严格下界的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/b625a7aa9fa4750cc0715791de9ad3849451de89/D5/S3/Geometry/ProbabilityTransport/JointMomentLocalization.lean#L227)

预算为正时，取等条件可等价地写成均值条件。水平集 $R=d$ 和 $R=-d$ 各自须能承载一个非负、积分为一且时间乘积可积的密度，两个密度的时间均值须相同。由零总量和用满预算可知，取等密度 $u$ 的正负部分各自积分为 $\rho/2$。分别除以 $\rho/2$ 即得所需的单位密度。反过来，将两个单位密度作差后乘以 $\rho/2$，所得密度的两个矩均为零，且配对达到 $\rho d$。 [均值匹配判据的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/f8ea79b99c8d100952b3fbbcc1d237ba5f5bffd6/D5/S3/Geometry/ProbabilityTransport/JointContactMean.lean#L56)

设基准密度 $h$ 几乎处处非负。要求 $h+u\ge0$ 几乎处处成立时，要在时间均值匹配的基础上取到 $\rho d$，还须让负接触水平的单位密度 $n$ 满足 $(\rho/2)n\le h$ 几乎处处成立。取等扰动用满预算，且 $u$ 的负部不能超过 $h$。反过来，若接触水平上的单位密度 $p,n$ 具有共同均值并满足这个上限，则取 $u=(\rho/2)(p-n)$ 可同时守住两个矩与 $h+u\ge0$。绝对余项界、正预算、正容差和接触密度的可积条件仍适用。 [含基准上限的 Lean 判据](https://github.com/the-omega-institute/trureturing/blob/271a732ca61f67952c7ffcb7e489c4dd5317d536/D5/S3/Geometry/ProbabilityTransport/JointCappedContacts.lean#L23)

取 $\{1,3,4,5\}$ 上的计数测度，令 $F$ 在 $3,4$ 处等于 $1$，在 $1,5$ 处等于 $-1$。零仿射拟合给出 $d=1$。在 $1$ 和 $5$ 处分别取基准质量 $9/10$、$1/10$，其余两点取零。只看接触水平，两边都能实现均值 $3$。施加基准上限后，正接触水平的均值至少为 $3$，所以要移走总质量 $\rho/2$，至少须从 $5$ 处移走 $\rho/4$。该处仅有 $1/10$，故取等要求 $\rho\le2/5$。对不超过 $2/5$ 的每个正预算，从 $1,5$ 各移走 $\rho/4$，一并加到 $3$ 即可。对 $2/5<\rho\le2$，负接触水平的总质量仍足以提供 $\rho/2$，但可行时间均值与正接触水平的可行均值无交集。

对依次递增的四点 $a<b<c<d$，在端点给定基准容量 $A,D\ge0$，两内点的基准为零，读出取 $(-1,1,1,-1)$。在非负预算 $\rho$ 下，满足非负约束的最大配对可取到，其值为
$$
2\min\left(\frac{\rho}{2},\,A+D,\,\frac{(d-a)D}{b-a},\,\frac{(d-a)A}{d-c}\right).
$$
扰动在 $b,c$ 加入非负质量。未加权质量与一阶矩守恒迫使 $a,d$ 两端都移出非负质量，其总量 $M$ 等于加入的质量。记从 $d$ 移出的质量为 $y$，则内点的时间均值要求
$$
\frac{(b-a)M}{d-a}\le y\le\frac{(c-a)M}{d-a}.
$$
两端容量另要求 $M-A\le y\le D$。两区间相交当且仅当 $M\le A+D$、$(b-a)M\le(d-a)D$、$(d-c)M\le(d-a)A$。交点给出两端移出量 $M-y,y$，也确定在 $b,c$ 间总质量与一阶矩相同的非负分配。$M=0$ 时四处的分配量均为零。绝对值代价与配对都等于 $2M$，所以取可行的最大 $M$ 即得上式。上面的四点例子的最大配对为 $\min(\rho,2/5)$，也覆盖超出带号取等范围的预算。 [四点锐界可取到的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/d01c2c4daa602ebfcd8dcb47fe4b5a5116d5bdf5/D5/S3/Geometry/ProbabilityTransport/JointFourSiteLoss.lean#L79)

取 $[1,5]$ 上的 Lebesgue 测度。令连续读出在 $[1,2]$ 上为 $+1$，在 $[3,4]$ 上为 $-1$，在 $[2,3]$ 和 $[4,5]$ 上线性连接，并在 $5$ 处取 $+1$。零仿射拟合将配对界在 $\rho$ 以内。三点 $(2,3,5)$ 的一半插值偏差等于 $1$，严格下界的构造因此可逼近 $\rho$。两个取等水平集都有正质量。水平集 $+1$ 等于 $[1,2]\cup\{5\}$，由于单点零测，它所承载的单位密度的时间均值至多为 $2$。水平集 $-1$ 等于 $[3,4]$，其时间均值至少为 $3$。两个水平集无法给出相同的均值，因而锐上界无法取到。

## 有限支撑上带容量约束的损失线性规划

设站点 $t_1<\cdots<t_n$ 互异，基准质量为 $h_i\ge0$，实数读出为 $F_i$。在有限载体上取各站点的实际质量变化 $u_i$，输入若为密度则乘入载体在该点的质量。要求 $\sum_i u_i=\sum_i t_i u_i=0$、$h_i+u_i\ge0$，且绝对值代价 $\sum_i|u_i|\le\rho$。对每个 $i<j<k$，取三点转移 $v$，其在这三点的分量依次为
$$
\left(-\frac{t_k-t_j}{t_k-t_i},\ 1,\ -\frac{t_j-t_i}{t_k-t_i}\right),
$$
其余分量为零，并纳入反向转移 $-v$。给各带方向的转移分配非负系数 $\lambda_v$。可达到的配对值恰为下列约束下 $\sum_v\lambda_v\sum_i F_i v_i$ 的取值
$$
2\sum_v\lambda_v\le\rho,\qquad
\sum_v\lambda_v\max(0,-v_i)\le h_i\quad\text{对每个 }i.
$$
当 $\rho<0$ 时，两侧的可行域均为空。预算非负时，系数的可行域非空且紧，线性规划取到最大值。在预算非负的范围内，若站点不足三个或预算为零，唯一可达的配对值为零。

满足两矩条件的非零极小支撑方向恰占三个站点。两个互异站点迫使两处变化都为零，任意三个站点都允许上面的方向。中间分量决定方向和尺度。将可行扰动分解为极小支撑方向，使各项的非零分量与原扰动同号。绝对值代价和每个站点的移出量分别等于各项对应读数的和。反过来，任意可行系数组合的带号和保持两矩，三角不等式和站点容量保证可行。此结论适用于互异实数站点构成的有限支撑。 [同号分解，定理 3](https://arxiv.org/pdf/1512.00267v2) · [有限线性规划等价的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/7fa79531ac55d68b13c3e4d8742fb368b8806deb/D5/S3/Geometry/ProbabilityTransport/JointCircuitPacking.lean#L354)

取时间 $(0,1,2,3)$、基准质量 $(1,0,0,1)$、读出 $(-1,1,1,-1)$ 和预算 $4$。用三点 $(0,1,3)$ 与 $(0,2,3)$ 分别向站点 $1,2$ 加入一单位质量。两组重心权重使两端各移出一单位，配对达到预算上界 $4$。可行的单个转移要获得正配对，必须从两端移出并在一个内点加入。它至少在一端消耗系数的 $2/3$，因此系数至多为 $3/2$，配对至多为 $3$。

## 最大值的仿射证书

对有限族时间 $t_i$、读出 $F_i$、基准质量 $h_i\ge0$ 和预算 $\rho\ge0$，带容量约束的最大配对也等于下列可取到的最小值
$$
\min_{a,b\in\mathbb R,\ \lambda\ge0,\ g_i\le\lambda\ \forall i}
\left(\lambda\rho+\sum_i h_i\max(0,-g_i-\lambda)\right),
\qquad g_i=F_i-a-bt_i.
$$
两矩守恒给出 $\sum_i F_i u_i=\sum_i g_i u_i$。在加入质量的坐标，$g_i\le\lambda$ 将配对贡献界在 $\lambda|u_i|$ 以内。在移出质量的坐标，由 $-u_i\le h_i$，配对贡献至多为 $\lambda|u_i|+h_i\max(0,-g_i-\lambda)$。因此每组可行的证书参数都给出一个上界。

为取到此界，把 $u_i$ 写成 $p_i-n_i$，其中 $p_i,n_i\ge0$、$n_i\le h_i$，且 $\sum_i(p_i+n_i)\le\rho$。取正负部即可表示每个可行扰动，任一可行拆分的差也满足绝对值代价约束。应用有限线性规划对偶，两矩的乘子 $a,b$ 可取任意实数，预算乘子 $\lambda$ 和各坐标的移出容量乘子 $z_i$ 都非负。加入、移出对应的对偶约束分别为 $g_i\le\lambda$ 和 $z_i\ge-g_i-\lambda$。由 $h_i\ge0$，取允许的最小乘子 $z_i=\max(0,-g_i-\lambda)$ 即得上式。此推导允许重复时间，容量仍逐个带标签的坐标施加。 [有限线性规划强对偶](https://arxiv.org/pdf/2409.08119v3) · [Lean 等值与取到定理](https://github.com/the-omega-institute/trureturing/blob/084bc29764b5dc12042c0be48b4d825e38e4c6a4/D5/S3/Geometry/ProbabilityTransport/JointCappedDual.lean#L219)

在时间 $(1,3,4,5)$ 的非对称算例中，证书 $(a,b,\lambda)=(0,0,1)$ 给出 $\rho$。取仿射函数 $t-2$ 和 $\lambda=0$，残差为 $(0,0,-1,-4)$，证书值为 $4/10=2/5$。对任意非负预算，四点计算得到的可行配对 $\min(\rho,2/5)$ 都等于较小的上界。

## 固定斜率下的最优截点

对非空有限族固定斜率 $b$，置 $r_i=F_i-bt_i$、$R=\max_i r_i$、$d_i=R-r_i$，并记 $M=\rho/2$。非负截点 $\tau$ 给出截距 $a=R-\tau/2$ 和预算乘子 $\lambda=\tau/2$，相应的证书值为
$$
H_b(\tau)=M\tau+\sum_i h_i\max(0,d_i-\tau).
$$
给定此斜率下任意可行的截距与乘子，取 $\tau=\max(0,R-a+\lambda)$。由 $R\le a+\lambda$ 得 $\tau\le2\lambda$，且 $d_i-\tau\le a-\lambda-r_i$。所以按截点构造的证书值至多为原证书值。

截点在固定斜率下使证书值最小，当且仅当
$$
\sum_{d_i>\tau}h_i\le M,\qquad
\tau=0\quad\text{或}\quad M\le\sum_{d_i\ge\tau}h_i.
$$
函数 $H_b$ 的左、右斜率分别是 $M-\sum_{d_i\ge\tau}h_i$ 与 $M-\sum_{d_i>\tau}h_i$，在零截点只需检验右斜率。这一判据覆盖并列差值、零权重和零预算。代价连续且越过 $\max_i d_i$ 后不递减，因此在 $[0,\max_i d_i]$ 上存在最小值。再对斜率与合格截点取最小，便得到可取到的带容量两矩最大配对。 [截点判据与最小值取到的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/ba56bd9292e268d1882648d9de9f0c9c244abee0/D5/S3/Geometry/ProbabilityTransport/JointCappedCutoff.lean#L300)

取差值 $(0,2,5)$、权重 $(7,3,1)$ 和 $M=2$。严格大于 $2$ 的差值权重为 $1$，大于等于 $2$ 的权重为 $4$。截点小于 $2$ 时，严格更大的差值权重至少为 $4$。截点大于 $2$ 时，大于等于截点的差值权重至多为 $1$。所以唯一截点为 $2$，代价为 $7$。
