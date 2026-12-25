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

## 最优斜率的有限候选集

仍取带标签的非空有限载体。令 $B$ 包含零以及每对不同时刻给出的比值 $(F_i-F_j)/(t_i-t_j)$。带容量约束的原问题最大值等于
$$
\min_{b\in B}\min_k H_b(d_k(b)).
$$
若有 $n$ 个标签，候选斜率至多有 $1+n(n-1)/2$ 个。同一时刻的不同标签仍可有不同的读出与独立的容量。所有时刻相同时，候选集只含零。

从一组达到原最优值的斜率与截点出发。把截点下移到不超过它的最大观测亏差，截点上方的严格权重不变，含截点的上方权重只能增加。零总是一个观测亏差。取最接近原最优斜率的候选斜率，再取它关于原最优斜率的对称点。到达任一端点都不会反转残差直线的次序。固定最大残差标签和截点标签后，代价在这段区间上是仿射函数，端点允许出现新的并列。两个端点的代价都是原问题最大值的上界，而它们的平均值等于该最大值，因此两端都达到最优值。该论证也覆盖最外侧交点之外的斜率。 [Lean 有限斜率与截点定理](https://github.com/the-omega-institute/trureturing/blob/e6dbe7b57aeab303df1c8c98af508d28d2056ce8/D5/S3/Geometry/ProbabilityTransport/JointCappedSlope.lean#L176)

时刻为 $(0,1,2)$，读出为 $(0,3,4)$，容量为 $(1,1,1)$，预算为 $2$ 时，候选斜率为 $0,1,2,3$，各自的最小截点代价为 $4,2,1,2$。在这组容量和预算下，每个斜率的最大亏差都是最优截点，代价等于残差的极差。若 $b<2$，中间残差比第一个大 $3-b>1$。若 $b>2$，中间残差比最后一个大 $b-1>1$。因此 $2$ 是唯一的最优斜率。扰动 $(-1/2,1,-1/2)$ 保持两个矩并取得损失 $1$。

## 紧支撑上的测度松弛

有限支撑时，最优增加量可以集中在个别站点。对一般紧支撑，允许这种集中后仍可比较两类可行扰动的上界。设有限参考测度 $Q_*$ 在实直线上的支撑 $K$ 为紧集，读出 $F$ 在 $K$ 上连续，且基线密度 $h$ 可积且几乎处处非负。对带符号密度 $u$ 要求
$$
\int u\,dQ_*=\int t u\,dQ_*=0,\qquad h+u\ge0,\qquad
\int |u|\,dQ_*\le\rho.
$$
要求 $u$、$tu$ 与 $Fu$ 可积，且 $h+u\ge0$ 几乎处处成立。容许支撑在 $K$ 上的非负有限测度 $P,N$，要求 $N\le hQ_*$，两者质量相同且至多为 $\rho/2$，一阶矩也相同。在各自的可行域中，$\int Fu\,dQ_*$ 与 $\int F\,dP-\int F\,dN$ 有完全相同的上界。 [Lean 紧支撑等价](https://github.com/the-omega-institute/trureturing/blob/416b5b554def706d750218051144aac1e168eb72/D5/S3/Geometry/ProbabilityTransport/JointCappedCompact.lean#L396)

把 $u$ 分解为正部和负部即可得到一对可行测度。反过来固定 $N$。将参考测度限制在支撑点的小邻域并归一化，可以逼近该点的时刻与读出。绝对连续的概率测度所给出的期望值对构成凸集。其闭包含有支撑上每个点的时刻与读出，因此也包含将归一化 $P$ 的时刻与读出取期望所得的值。若目标均值在支撑的两端之间，就将逼近密度与均值位于另一侧的密度混合。逼近密度的均值趋近目标时，校正所需的混合系数趋于零，因此读出收敛，校正后的均值则始终精确。若均值位于端点，两份质量都集中在该点，受容量限制的移除测度本身即可作为绝对连续的增加量。将校正后的概率测度乘回共同质量，再与 $N$ 的密度相减，就得到满足两矩约束的 $u$。由于 $N\le hQ_*$，有 $h+u\ge0$。绝对值积分至多为两份质量之和。质量为零时取零密度。

若容量测度有限，且预算非负，松弛问题总能取到最大值。把容量写成 $C=N+S$，其中 $S$ 是未使用的部分。$P,N$ 的质量由 $\rho/2$ 控制，$S$ 的质量由 $C(K)$ 控制。支撑在 $K$ 上的这三族有界测度在弱收敛拓扑中为紧集。质量与一阶矩相等、$N+S=C$ 都给出闭条件。取零增加量与移除量，并令 $S=C$，即可得到可行点。读出差在这个紧可行集上连续，因而取得最大值。前面的等价结论把这个最大值识别为密度问题的上确界。 [Lean 取到定理](https://github.com/the-omega-institute/trureturing/blob/4abf93e4c9964160c7df429a9fb27517cfd29103/D5/S3/Geometry/ProbabilityTransport/JointCappedAttainment.lean#L31)

取 $[1,3]$ 上的勒贝格测度，令 $h=\mathbf{1}_{[3/2,5/2]}$、$\rho=2$、$F(t)=(t-2)^2$。在测度松弛中，向两个端点各加半单位质量，并移除 $[3/2,5/2]$ 上的全部基线。两份测度的质量都是 $1$，均值都是 $2$。增加量的读出为 $1$，移除量的读出为 $1/12$。任一可行测度对的读出差至多为 $\int(1-F)\,dN\le\int(1-F)h\,dQ_*=11/12$。在密度问题中，若搬运质量为正，由于 $F<1$ 几乎处处成立，第一个不等式严格。密度问题的上确界为 $11/12$，且无法取到。例如，将增加量等分后均匀放入两个宽度为 $0<\delta\le1/2$ 的端点区间，移除量保持不变。此时读出差为 $11/12-\delta+\delta^2/3$，随 $\delta$ 趋于零逼近松弛最大值。

即使载体紧，容量测度的质量为无穷时，松弛问题也可能无法取到上确界。仍取 $[1,3]$ 上的勒贝格测度为 $Q_*$，令 $F(t)=(t-2)^2$、$\rho=2$。在 $t\ne2$ 时设 $h(t)=1/|t-2|$，并令 $h(2)=0$。向两个端点各加半单位质量。对 $0<\delta\le1$，在 $[2-\delta,2+\delta]$ 均匀移除一单位质量。区间上的移除密度 $1/(2\delta)$ 几乎处处不超过 $h$。两份测度的一阶矩相同，读出差为 $1-\delta^2/3$，趋于 $1$。任一可行对的增加读出至多等于增加质量，且移除读出非负，因此读出差至多为 $1$。要取等，移除量须有一单位质量集中在 $\{2\}$，而 $hQ_*$ 在该点的质量为零。松弛问题的上确界为 $1$，无法取到。

## 紧支撑上的仿射对偶

保留有限容量、共同质量至多为 $\rho/2$ 以及紧载体 $K$ 的条件，暂时允许一阶矩不同。记可行对的矩差为 $x=\int t\,dP-\int t\,dN$，读出差为 $y=\int F\,dP-\int F\,dN$。对每个实斜率 $b$，令 $H(b)$ 为这些可行对上 $y-bx$ 的最大值。若 $M$ 是 $x=0$ 时的最大值，则
$$
M=\inf_{b\in\mathbb R}H(b).
$$
若可行对能分别实现正的和负的 $x$，则存在有限斜率取得这个下确界。 [仿射对偶的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/09bce69237d2f027e2747bc235555f386f1b7649/D5/S3/Geometry/ProbabilityTransport/JointCappedCompactDual.lean#L240)

在施加一阶矩相等之前，引入未用容量的同一构造给出紧可行集。混合两对可行测度保留容量、共同质量和预算，故其 $(x,y)$ 像为凸集，并包含 $(0,M)$。对任意 $\varepsilon>0$，将该像与 $(0,M+\varepsilon)$ 严格分离。在同一条竖线上比较分离线性泛函的这两个取值，可知 $y$ 的系数为正。除以该系数即可得到使 $H(b)<M+\varepsilon$ 的斜率。在 $(0,M)$ 处代入表明每个斜率均有 $H(b)\ge M$。

对 $x>0$，不等式 $y-bx\le M$ 要求 $b\ge(y-M)/x$。对 $x<0$，要求 $b\le(y-M)/x$。任取一个正 $x$ 点和一个负 $x$ 点，两点连线与零矩差轴的交点仍在可行像内，高度至多为 $M$。因此每个斜率下界都不超过每个斜率上界。两族约束均非空时，取所有下界的上确界即可得到同时满足两族约束的有限斜率。

取紧载体 $K=[0,1]$、容量 $C=\delta_0$、预算 $\rho=2$ 和读出 $F(t)=\sqrt t$。移除量集中在 $\{0\}$。一阶矩相等迫使增加量也集中在该点，因此 $M=0$。对任意有限的 $b$，存在 $t\in(0,1]$ 使 $\sqrt t-bt>0$，可行对 $(\delta_t,\delta_0)$ 给出 $H(b)>0$。当 $b>0$ 时，配方得到 $\sqrt t-bt\le1/(4b)$，故 $0<H(b)\le1/(4b)$。下确界为零，在 $b$ 趋于正无穷时逼近。

## 端点情形下何时存在最优斜率

设非空紧载体的端点为 $a=\min K$ 和 $z=\max K$，读出 $F$ 在 $K$ 上连续，容量测度有限且集中在 $K$ 上，预算为正。可行对能实现正的一阶矩差，当且仅当 $C(t<z)>0$。取 $C$ 的足够小的正倍作为移除测度，再把等量质量加到 $z$，移除部分的平均时间严格小于 $z$。若严格尾部质量为零，移除测度集中在 $\{z\}$，而增加部分的平均时间至多为 $z$。把增加质量集中在 $a$，同理可知能实现负矩差当且仅当 $C(t>a)>0$。 [端点分类的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/770d681a7ea058bdeeda184ca1770b51cbab0981/D5/S3/Geometry/ProbabilityTransport/JointCappedEndpointSlope.lean#L370)

两侧严格尾部的质量均为正时，由上一节的判据可知斜率下确界可以取到。若容量质量为正且一侧尾部质量为零，容量便集中在对应端点 $e$。一阶矩相等也迫使增加测度集中在该点，因此 $M=0$。斜率要取到最优值，须对所有 $t\in K$ 满足 $F(t)-bt\le F(e)-be$。只要某点违反该不等式，就能从 $e$ 移走许可范围内的一小份质量并加到该点，得到正的校正收益。反过来，这个不等式把所有校正收益界在零以内。在下端点，这要求 $b$ 不小于所有 $t>e$ 的割线斜率 $(F(t)-F(e))/(t-e)$。在上端点，则要求 $b$ 不大于所有 $t<e$ 的对应割线斜率。

若预算为零、容量为零或载体只有一点，所有可行对的矩差和读出差均为零，每个斜率都能取到下确界。在 $[0,1]$ 上，容量集中在 $0$ 且 $F(t)=t^2$ 时，最优斜率恰为 $b\ge1$。平方根算例在 $t>0$ 的割线斜率为 $1/\sqrt t$，无上界。若容量集中在 $1$ 且 $F(t)=(1-t)^2$，最优斜率恰为 $b\le-1$。

## 用截点评估固定斜率

固定实斜率 $b$，记 $G(t)=F(t)-bt$ 和 $m_b=\max_{t\in K}G(t)$。设 $K$ 非空且紧，$F$ 在 $K$ 上连续，有限容量测度 $C$ 集中在 $K$ 上。令 $B=\rho/2$ 为共同质量上限，$d(t)=m_b-G(t)$ 为亏差。固定斜率的最大值为
$$
H(b)=\min_{\tau\ge0}\left[B\tau+\int_K(d(t)-\tau)_+\,dC(t)\right].
$$
可以选取满足 $C(d>\tau)\le B$ 的最优截点。截点为正时，它还满足 $B\le C(d\ge\tau)$。 [固定斜率截点的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/e5ab22dbc620ee452356eac66fda4152e29baf15/D5/S3/Geometry/ProbabilityTransport/JointCappedMeasureCutoff.lean#L214)

给定质量至多为 $B$ 的移除测度 $N$，把等量质量放在 $G$ 的一个最大值点上，得到收益 $\int d\,dN$。相同质量的任何增加测度都无法超过该收益。由 $d\le\tau+(d-\tau)_+$ 以及 $N\le C$ 即得公式中的上界。截点为正时，先取 $C$ 在 $d>\tau$ 上的全部质量，再按比例取用 $d=\tau$ 上的容量，补足 $B$。这样的移除测度取到上界。截点为零时，只取亏差为正的部分即可。零亏差部分的收益为零，即使 $B>C(K)$ 也可留空。这个带正部积分的标量最小值也出现在一般损失分布的尾部平均公式中。 [Rockafellar 与 Uryasev，定理 10](https://doi.org/10.1016/S0378-4266(02)00271-6)

取 $K=[0,1]$、$G(t)=t$、$C=\delta_0+\delta_1$ 与 $B=1/2$。截点为 $1$，严格上尾为空，截点水平集有一单位容量。从 $0$ 移走半单位质量并移到 $1$，便得到 $F(t)=t$ 时的 $H(0)=1/2$。把截点公式代回上一节的斜率下确界，即得一阶矩相等时的最大值。斜率下确界仍可能无法取到，上一节的平方根算例就是这种情况。

## 紧集载体上的截点等号与近最优界

沿用上文的 $K,F,C,B,b$。选取 $G$ 的一个最大点和非负最优截点 $\tau$。对共同质量为 $u\le B$ 的任意可行增加测度 $P$ 和移除测度 $N$，记未用容量为 $S=C-N$，校正收益为 $Q$。精确损失为

$$
H(b)-Q
=\int d\,dP+\tau(B-u)+\int(\tau-d)_+\,dN+\int(d-\tau)_+\,dS.
$$

共同质量相等给出 $Q=\int d\,dN-\int d\,dP$。在截点公式中，用 $C=N+S$ 拆开正部积分，再在移除测度上代入 $d=\tau+(d-\tau)_+-(\tau-d)_+$，即可得到恒等式。读出在紧集载体上连续，因此各项积分有限。 [损失恒等式的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/1afae5cea753038bb7a1b45522623b43b752ea82/D5/S3/Geometry/ProbabilityTransport/JointCappedCutoffLoss.lean#L27)

四项皆非负。等号成立当且仅当 $P$ 集中于 $G$ 的最大点集合，$\tau>0$ 时有 $u=B$，并且 $N$ 在 $d<\tau$ 上、$S$ 在 $d>\tau$ 上的质量均为零。两者都可以在 $d=\tau$ 的水平集上有质量。上面的半单位移除算例中，$0$ 处未用的半单位容量就位于这个水平集。若 $\tau=0$，即使预算超过可用容量，预算项也为零。 [等号条件的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/1afae5cea753038bb7a1b45522623b43b752ea82/D5/S3/Geometry/ProbabilityTransport/JointCappedCutoffLoss.lean#L143)

对任意 $\epsilon>0$，同一恒等式给出远离接触集合的三种质量之和的上界。

$$
P\{d\ge\epsilon\}+N\{d\le\tau-\epsilon\}
+S\{d\ge\tau+\epsilon\}\ \le\ \frac{H(b)-Q}{\epsilon}.
$$

在各自的集合上，对应的非负被积函数至少为 $\epsilon$。系数一恰好可达。取 $K=\{0,1\}$、$F(t)=-t$、$b=0$、$C=\delta_1$ 以及 $B=\tau=\epsilon=1$。可行对 $P=N=\delta_1$ 的收益为零，违反条件的质量为一。把增加测度改为集中于 $0$ 即达到 $H(0)=1$。 [质量上界的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/1afae5cea753038bb7a1b45522623b43b752ea82/D5/S3/Geometry/ProbabilityTransport/JointCappedCutoffLoss.lean#L189)

## 正截点下的一阶矩匹配

设 $B>0$ 且正截点 $\tau$ 满足 $C\{d>\tau\}\le B\le C\{d\ge\tau\}$。令 $T=\{t\in K:d(t)=0\}$ 为 $G$ 的最大点集合，$C_>$ 和 $C_=$ 分别是 $C$ 在 $d>\tau$ 与 $d=\tau$ 上的限制。每个取到最优值的测度对都有共同质量 $B$。它的移除测度为 $C_>+R$，其中 $R\le C_=$ 的质量为 $r=B-C_>(K)$。

集中在 $T$ 上的增加测度可实现 $[B\min T,B\max T]$ 中的任一一阶矩。把全部质量集中在 $T$ 的两个极端点可取到区间端点，混合两者可取到中间值。移除测度的一阶矩由严格上尾的矩 $s=\int t\,dC_>(t)$ 加上质量为 $r$ 的子测度 $R\le C_=$ 的一阶矩组成。

求水平集上的最小矩 $\ell$ 时，先取坐标最小的容量。求最大矩 $u$ 时，先取坐标最大的容量。在阈值坐标按比例取用，补足质量 $r$。分位数的尾部界保证这样的阈值存在。对坐标阈值为 $q$ 的上端填充，任一候选均满足 $\int t\,dR\le qr+\int (t-q)_+\,dC_=$，上端填充达到此界。反转坐标可得下端填充。混合两端填充可取到中间任意矩。若 $r=0$，水平集上的矩为零。若用尽水平集容量，它就是 $C_=$ 的一阶矩。 [积分分位数公式](https://doi.org/10.15559/17-vmsta88) [上端填充的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/643a5e42005b5394f6a61ea8c1c46768db4a4fdf/D5/S3/Geometry/ProbabilityTransport/JointCappedPlateauMoments.lean#L126) [积分区间的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/643a5e42005b5394f6a61ea8c1c46768db4a4fdf/D5/S3/Geometry/ProbabilityTransport/JointCappedPlateauMoments.lean#L239)

等矩对达到截点最优值，当且仅当 $[B\min T,B\max T]$ 与 $[s+\ell,s+u]$ 相交。共同的一阶矩使斜率校正项为零，因而原收益达到等矩最大值，所选斜率也使固定斜率最大值最小。零截点允许预算有剩余。 [一阶矩判据的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/643a5e42005b5394f6a61ea8c1c46768db4a4fdf/D5/S3/Geometry/ProbabilityTransport/JointCappedPlateauMoments.lean#L462)

在 $[0,1]$ 上取 $G(t)=1-2|t-1/2|$、$C=2\delta_0+\delta_1$ 与 $B=\tau=1$。增加测度的一阶矩为 $1/2$。两个容量原子都在截点水平集上，移除测度的一阶矩范围为 $[0,1]$。每个原子取三分之一得到矩 $1/3$。从两端各取半单位可得到矩 $1/2$，把一单位质量增加到 $1/2$ 即可达到收益 $1$。

## 零截点下的一阶矩匹配

设 $C\{d>0\}\le B$，记 $A=C|_{\{d>0\}}$、$D=C|_{\{d=0\}}$。截点最优值为 $\int d\,dC$。达到此值的增加测度支撑在 $T$ 上，移除测度用尽 $A$，未使用的容量也支撑在 $T$ 上。

令 $m=\min(B,C(K))$。若达到此值的一对测度具有共同质量 $u$，未使用容量的质量至少为 $m-u$。从中取质量为 $m-u$ 的子测度，同时加到两侧，收益差和一阶矩差保持原值。因此可以用共同质量 $m$ 判定等矩对能否达到最优值，即使预算超过总容量也成立。 [共同补足的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/a6cbc43243687c0f2d304bf50a9dbac0a06b89bd/D5/S3/Geometry/ProbabilityTransport/JointCappedZeroMoments.lean#L93)

在共同质量 $m$ 下，移除测度为 $A+R$，其中 $R\le D$ 且 $R(K)=r=m-A(K)$。记 $s=\int t\,dA(t)$，沿用上面的坐标填充方法，求得 $D$ 的质量为 $r$ 的子测度的一阶矩区间 $[\ell,u_D]$。等矩对达到零截点最优值，当且仅当
$$
[m\min T,m\max T]\cap[s+\ell,s+u_D]\ne\varnothing .
$$
交集中的每个值都可由两侧质量为 $m$ 的测度实现。预算或总容量为零时，两个区间都等于 $\{0\}$。若 $B\ge C(K)$，补足后移除测度等于整个容量测度。 [矩区间与饱和实现的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/a6cbc43243687c0f2d304bf50a9dbac0a06b89bd/D5/S3/Geometry/ProbabilityTransport/JointCappedZeroMoments.lean#L141)

若 $T=\{t_0\}$，增加测度的一阶矩为 $mt_0$，水平集填充的一阶矩为 $rt_0$。判据化为 $\int t\,dA(t)=A(K)t_0$，也适用于严格尾部质量为零的情形。取 $K=[0,1]$、$F(t)=-t^2$、$b=0$、$C=\delta_1$、$B=1$，唯一最大点为 $0$，严格尾部的一阶矩为 $1$。固定斜率最大值为 $1$，达到此值的测度对的一阶矩均不相等。 [单点判据的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/a6cbc43243687c0f2d304bf50a9dbac0a06b89bd/D5/S3/Geometry/ProbabilityTransport/JointCappedZeroMoments.lean#L199)

## 矩差与斜率的左右导数

取满足 $C\{d>\tau\}\le B$ 的截点 $\tau\ge0$。若 $\tau>0$，还须有 $B\le C\{d\ge\tau\}$。记增加矩区间为 $[a_-,a_+]$，移除矩区间为 $[n_-,n_+]$。正截点采用共同质量 $B$，零截点采用 $\min(B,C(K))$。在选定质量下，两个区间各取任意一个矩，都可由同一对最优测度实现。增加测度支撑在最大点集合上，移除测度由严格尾部及受容量支配的水平集填充组成。在零截点下，共同补足可把质量较小的最优对补到选定质量，保持一阶矩差。因此最优对的增加矩减移除矩恰好取遍
$$
[a_- - n_+,\,a_+ - n_-].
$$
[矩差区间的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/c182ae127d021d7285c9323df695b1843cf1662c/D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/Derivatives.lean#L42)

记该矩差为 $x$，未校正的收益差为 $y$。固定斜率目标 $H(b)=\max(y-bx)$ 在 $(x,y)$ 的紧可行像上取最大值。每个达到最大值的仿射函数的斜率为 $-x$。由 Danskin 公式，右导数取这些斜率的最大值，左导数取最小值。因此
$$
H'_-(b)=n_- - a_+,\qquad H'_+(b)=n_+ - a_-.
$$
这些公式适用于紧载体上的测度松弛。容量或预算为零时，$H$ 恒为零，两个导数也都为零。 [左右导数的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/c182ae127d021d7285c9323df695b1843cf1662c/D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/Derivatives.lean#L287)

取 $K=\{0,1\}$、$F=0$、$C=\delta_0+\delta_1$ 和 $B=1$，则 $H(b)=|b|$。在 $b=0$ 时，所有可行对都达到校正后的最大值。从一个端点向另一个端点移动一单位质量，给出矩差的两个端点 $-1$ 与 $1$。零点的左导数为 $-1$，右导数为 $1$。斜率为负时，最优矩差只能为 $1$。斜率为正时，最优矩差只能为 $-1$。

## 固定斜率最优值的强凸性

当载体为区间 $K=[a,z]$ 时，还能定量估计最优值包络随斜率弯曲的幅度。设 $F$ 在 $K$ 的每一点可微，且对某个 $M>0$ 有
$$
F'(x)-F'(y)\le M(y-x)\qquad(a\le x\le y\le z).
$$
导数满足 $M$-Lipschitz 条件时，上式成立。设 $I$ 是凸的斜率集合。对每个 $b\in I$，要求 $F(t)-bt$ 在 $K$ 上至少有一个最大点 $x$ 满足 $F'(x)=b$。内点最大值满足这个条件，端点在导数等于 $b$ 时也适用。记有效共同质量为 $m=\min(B,C(K))$。则对任意 $b,c\in I$ 和 $0\le\lambda\le1$，
$$
H((1-\lambda)b+\lambda c)\le
(1-\lambda)H(b)+\lambda H(c)
-\frac{m}{2M}\lambda(1-\lambda)(c-b)^2.
$$
[Lean 强凸性定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/Derivatives.envelope_strongConvexOn)

把取得 $H(b)$ 的可行对共同补足至质量 $m$，再把添加集中于选定的 $x$。取斜率 $c$ 下满足驻点条件的最大点 $y$。比较两点在两个斜率下的读出，得到 $(c-b)(x-y)\ge0$。结合单侧导数界以及 $F'(x)=b$、$F'(y)=c$，可知 $u=x-(c-b)/M$ 位于 $x$ 与 $y$ 之间。由 $F(t)+Mt^2/2$ 的凸性可得切线下界
$$
F(u)\ge F(x)+b(u-x)-\frac{M}{2}(u-x)^2.
$$
把添加移到 $u$ 并保留同一移除测度，就得到斜率 $c$ 下的可行值。若移除测度的一阶矩为 $s$，该值至少为 $H(b)+(s-mx)(c-b)+m(c-b)^2/(2M)$。因此从包络减去 $mb^2/(2M)$ 后，在 $I$ 的任一点都有仿射下支撑。对插值点的下支撑取加权平均，即得所示不等式。证明允许最大点并列，也允许最优移除测度随斜率改变。驻点条件保证试探点留在受约束的区间内。无约束凸函数的 Lipschitz 梯度与 Fenchel 共轭强凸性之间的关系见 [Zhou，定理 1(ii)](https://arxiv.org/abs/1803.06573)。

取 $K=[-1,1]$、$F(t)=-t^2$、$C=\delta_0$、$B=1$，强凸模数为 $m/M=1/2$。当 $|b|\le2$ 时，最大点为 $-b/2$，且 $H(b)=b^2/4$，上式取等。当 $b\ge2$ 时，最大点为 $-1$，且 $H(b)=b-1$。这个外侧范围内的任何正长度斜率区间曲率都为零。

## 均匀容量下斜率的精确分段

移除测度的变化能给包络增加曲率。取 $K=[-1,1]$、$F(t)=-t^2$ 与 $C=\kappa\,\mathrm{Leb}|_K$，其中 $\kappa>0$。给定 $B\ge0$，记 $m=\min(B,2\kappa)$、$q=m/\kappa$、$r=1-q/2$ 和 $s=|b|$。原预算下的最优值包络为
$$
H(b)=
\begin{cases}
\kappa s^2/2+2\kappa(1-r^3)/3,&s\le q,\\
ms^2/4+\kappa(q-q^2/2)s+\kappa(q-q^2+q^3/3),&q\le s\le2,\\
m(s-1)+\kappa(q-q^2/2)s+\kappa(q-q^2+q^3/3),&2\le s.
\end{cases}
$$
[Lean 分段包络定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticUniform.quadratic_uniform_envelope)

若 $b\ge0$，添加集中在 $\max(-1,-b/2)$。当 $b\le q$ 时，以 $-b/2$ 为中心、$r$ 为半径的区间包含在 $K$ 内，最优移除取区间外的两尾。两尾总长为 $2-2r=q$。读出亏损为 $(t+b/2)^2$，用它在 $K$ 上的积分减去中段上的积分，得到第一式。当 $b\ge q$ 时，欠损较大的上尾为 $[1-q,1]$，端点的测度为零。后两式的移除项都由 $t^2+bt$ 在此上尾的积分给出。斜率达到 $b=2$ 时，添加的最大点到达 $-1$，添加值随之改变。关于零点的反射保持容量测度，给出负斜率的公式。

各式在 $s=q$ 与 $s=2$ 处一致，包括容量用满时 $q=2$ 的情形。预算为零时 $H=0$。当预算为正时，三个区间内部的二阶导数分别为 $\kappa$、$m/2$ 和零。双尾区间内，最优移除随斜率变化而贡献的曲率为 $\kappa-m/2$。

## 非均匀容量下的双尾曲率

保留 $K=[-1,1]$ 与 $F(t)=-t^2$，把容量改为 $C=f\,\mathrm{Leb}|_K$，其中 $f$ 在 $K$ 上连续且严格为正。在斜率 $b_0$ 处，若内点 $-1<L_0<R_0<1$ 满足 $L_0+R_0=-b_0$，且两尾 $[-1,L_0)\cup(R_0,1]$ 的总容量为 $B$，则存在截点函数 $L(b),R(b)$，在 $b_0$ 处取值 $L_0,R_0$，并在其邻域内保持 $-1<L(b)<R(b)<1$、$L(b)+R(b)=-b$ 及两尾容量为 $B$。原包络在 $b_0$ 的二阶导数为
$$
H''(b_0)=\frac B2+(R_0-L_0)\frac{f(L_0)f(R_0)}{f(L_0)+f(R_0)}.
$$
[Lean 双尾曲率定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticTwoTailCurvature.quadratic_two_tail_curvature)

固定两尾容量等价于固定中段质量。由于 $f(R_0)>0$，可在右截点附近反演密度的原函数，用左截点确定右截点。两截点的和随左截点严格递增，故再次局部反演可令 $L+R=-b$。对两条约束求导，得到 $L'+R'=-1$ 和 $f(L)L'=f(R)R'$。截点水平集的容量为零，最优移除由两尾给出。添加集中在唯一最大点 $-b/2$，所以 $H'(b)$ 等于两尾一阶矩加上 $Bb/2$。对两尾一阶矩求导，再代入截点的导数，便得到上式的第二项。

若 $f=\kappa$，两尾总长度给出 $R_0-L_0=2-B/\kappa$，曲率还原为 $\kappa$。当 $B=1$、$b_0=0$ 时，密度 $1+t/2$ 在截点 $-1/2,1/2$ 处的读数为 $3/4,5/4$，两尾容量仍为 $1$，曲率为 $31/32$。任一截点接触载体端点时，需要单独分析分段交界。两截点合并时中段消失，容量用满的情形也落在本公式的适用范围之外。

## 双尾转为单尾时的曲率

保留正连续密度 $f$、容量 $C=f\,\mathrm{Leb}|_{[-1,1]}$ 和二次读出 $F(t)=-t^2$。选取 $-1<r<1$ 并固定预算 $B=C((r,1])$。在斜率 $b_*=1-r$ 处，左截点到达 $-1$，右截点为 $r$。包络在 $b_*$ 的邻域内有连续的一阶导数，且
$$
H'(b_*)=\int_{(r,1]}t\,dC(t)+\frac{B b_*}{2}.
$$
一阶导数在该点的左右导数分别为
$$
(H')'_-(b_*)=\frac B2+(r+1)\frac{f(-1)f(r)}{f(-1)+f(r)},
\qquad
(H')'_+(b_*)=\frac B2.
$$
[Lean 截点交界定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffBoundary.quadratic_cutoff_boundary)

在交界左侧，固定中段质量并增大两截点之和，会把左截点移入载体，两尾共同提供预算 $B$。在交界右侧，与 $r$ 等亏损的另一根为 $-b-r\le -1$，固定上尾 $(r,1]$ 单独提供预算。两边的一阶矩在交界处吻合。右侧移除的一阶矩固定，故只有添加端贡献的曲率 $B/2$。左侧还含移除的运动项，该项因两处密度为正而严格为正。取 $f=1$、$r=0$，转变发生在 $b_*=1$、$B=1$，左右曲率分别为 $1$ 和 $1/2$。此结论针对左截点到达 $-1$ 且右截点仍在内部的局部转变。

### 端点密度为零时的二阶光滑性

两侧曲率公式可推广到 $[-1,1]$ 上连续非负且满足 $f(r)>0$ 的密度。密度可以在远离 $r$ 的区间上为零。仍取 $B=C((r,1])$ 和 $b_*=1-r$。包络在 $b_*$ 的某个邻域内二阶连续可微，当且仅当 $f(-1)=0$。此时 $H''(b_*)=B/2$。例如 $f(t)=1+t$、$r=0$ 时，预算为 $3/2$，切换点的曲率为 $3/4$。
[Lean 二阶光滑性判据](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffBoundary.quadratic_cutoff_boundary_nonnegative)

密度原函数只需在上截点局部可逆，该处有 $f(r)>0$。原函数在左端点的导数可以为零。截点之和对下截点的导数仍为 $1+f(-1)/f(r)>0$，于是切换点的左侧仍可构造两尾。当 $f(-1)=0$ 时，两尾侧的曲率修正趋于零，二阶导数在切换处连续。当 $f(-1)>0$ 时，左侧修正严格为正，两侧曲率不同。

### 上截点密度为零时的光滑性

对 $[-1,1]$ 上任意连续非负密度及内点 $r$，仍取 $B=C((r,1])$、$b_*=1-r$。$H$ 在 $b_*$ 的某个邻域内二阶连续可微，当且仅当 $f(-1)f(r)=0$。乘积为零时，$H''(b_*)=B/2$。密度可以在包含 $r$ 的整个区间上为零。
[涉及两处截点密度的 Lean 判据](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffSmoothness.quadratic_cutoff_boundary_smoothness)

将密度原函数在 $-1$ 以下作常值延拓。满足预算的截点对 $(L,R)$ 保持中段质量 $P(R)-P(L)$ 固定，并满足 $L+R=-b$。若截点之和变化 $\delta$，分别把全部位移 $\delta$ 分给一个截点，所得中段质量夹住所需值。由连续性可取中间的截点对，使两处位移沿 $\delta$ 的方向或为零，且绝对值均不超过 $|\delta|$。因此密度间隙中的截点可以不唯一。

记 $m$ 为转入下尾的带符号质量。若两处截点的单侧密度读数为 $a$ 和 $d$，原函数的增量满足
$$
 m=a\,\Delta L+o(|\delta|)=d\,\Delta R+o(|\delta|).
$$
结合 $\Delta L+\Delta R=\delta$，质量转移率为 $ad/(a+d)$，两处读数均为零时取零。去除部分的一阶矩变化为 $(L-R)m+o(|\delta|)$。当 $L=-1$ 时，下截点的两个单侧密度读数 $a$ 可以不同。若 $f(r)=0$，有这一下截点且满足预算的截点对满足 $P(R)=P(r)$，连续性与非负性给出 $f(R)=0$。质量转移率的上界为上截点密度，故曲率修正趋于零。

取 $r=0$ 时，密度 $f(t)=t^2$ 给出 $B=1/3$ 和 $H''(1)=1/6$。密度 $f(t)=\max(|t|-1/2,0)$ 给出 $B=1/8$ 和 $H''(1)=1/16$，且 $r$ 周围整个区间内的密度均为零。

### 截点处的首个幂律修正

沿用上述 cap，固定 $B=C((r,1])$。设 $M=\int_{(r,1]}x\,dC(x)$，则二次函数
$$
Q(b)=H(b_*)+M(b-b_*)+\frac{B}{4}(b^2-b_*^2)
$$
在 $b_*\le b<2$ 时与 $H$ 一致。设 $t\downarrow0$ 时，$f(-1+t)/t^{p_L-1}\to c_L>0$ 且 $f(r+t)/t^{p_R-1}\to c_R>0$，其中 $p_L,p_R\ge1$。记 $p=\max(p_L,p_R)$、$A_i=c_i/p_i$，则
$$
\lim_{\varepsilon\downarrow0}
\frac{H(b_*-\varepsilon)-Q(b_*-\varepsilon)}{\varepsilon^{p+1}}
=\frac{r+1}{p+1}
\left(\sum_{i\in\{L,R\}:\,p_i=p} A_i^{-1/p}\right)^{-p}.
$$

[首项余量的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffPowerRemainder.quadratic_cutoff_boundary_power_remainder)

在双尾一侧，两处截点位移之和为 $\varepsilon$。两边转移的质量均为 $m$，第 $i$ 侧的原函数给出 $m\sim A_i\Delta_i^{p_i}$。将位移和除以 $m^{1/p}$ 后，$p_i<p$ 一侧在极限中的贡献为零。指数相等时，两项逆幂系数都参与。$H(b_*-\varepsilon)-Q(b_*-\varepsilon)$ 对 $\varepsilon$ 的导数是上侧转移质量的一阶矩减去下侧一阶矩。两份质量都集中在距原截点不超过 $\varepsilon$ 的范围内，故矩差除以 $m$ 后趋于 $r+1$。对 $\varepsilon$ 积分得到因子 $1/(p+1)$。

取 $r=0$，密度 $f(x)=x^2$ 给出 $p_L=1$、$p_R=3$，首项修正为 $\varepsilon^4/12$。在 $[-1,1]$ 上取 $f(x)=(1+x)|x|$，则 $p_L=p_R=2$、$c_L=c_R=1$，首项修正为 $\varepsilon^3/24$。任一截点正右侧若有一段零密度区间，该侧就没有正的幂律系数。

### 双尾一侧的首项曲率修正

右侧二次式 $Q$ 的曲率为 $B/2$。双尾一侧的曲率还取决于移动截点处的密度。在同一组正的单侧密度极限下，所有充分接近且小于 $b_*$ 的斜率处都存在通常意义下的二阶导数。记 $A=\left(\sum_{i\in\{L,R\}:\,p_i=p} A_i^{-1/p}\right)^{-p}$ 为前文的共同转移质量系数，则
$$
\lim_{\varepsilon\downarrow0}
\frac{H''(b_*-\varepsilon)-B/2}{\varepsilon^{p-1}}
=(r+1)pA.
$$

[首项曲率修正的 Lean 证明](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffCurvatureRate.quadratic_cutoff_boundary_curvature_power)

密度极限本身推出 $p_L,p_R\ge1$。若 $p_i<1$，除以 $t^{p_i-1}$ 相当于将有界密度乘以 $t$ 的正次幂，所得极限为零。

设 $m$ 为两侧共同的转移质量，$A_i=c_i/p_i$。第 $i$ 处移动截点的密度渐近于 $p_i A_i^{1/p_i}m^{1-1/p_i}$。双尾曲率公式取两处密度倒数之和的倒数。将倒数和乘以 $m^{1-1/p}$ 后，只有 $p_i=p$ 的截点保留贡献。取倒数、乘以截点间距，并代入 $m\sim A\varepsilon^p$，即得上述极限。

取 $r=0$，平方密度的曲率超额首项为 $\varepsilon^2$。指数并列的密度 $(1+x)|x|$ 的首项为 $\varepsilon/4$。

### 原函数幂律下的曲率振荡

原函数的幂律控制积分后的修正。为考察它能确定多少点态曲率，在 $[-1,1]$ 上令 $d(x)=\min(|x+1|,|x|)$，取
$$
f(x)=d(x)\bigl(1+\tfrac12\sin(1/d(x))\bigr),
$$
并在 $d(x)=0$ 时取零。这一连续非负密度取 $r=0$，固定预算为 $B=C((0,1])$。在两处截点右侧，对 $0<t\le 1/2$，密度都等于 $t(1+\tfrac12\sin(1/t))$。对 $t^3\cos(1/t)$ 求导可得 $\left|\int_0^u t\sin(1/t)\,dt\right|\le 4u^3$。因此两个原函数除以 $t^2$ 后都趋于 $1/2$。

当 $0<\varepsilon<1$ 时，斜率 $1-\varepsilon$ 对应的两截点为 $-1+\varepsilon/2$ 和 $\varepsilon/2$。把下段平移一单位可与上段重合，因而两处转移质量相等，上段与下段的转移一阶矩之差恰等于共同质量。沿用前文固定上尾的二次式 $Q$，此处 $b_*=1$。差值 $H(1-\varepsilon)-Q(1-\varepsilon)$ 对 $\varepsilon$ 的导数正是共同质量，其首项为 $\varepsilon^2/8$。积分可得
$$
\lim_{\varepsilon\downarrow0}
\frac{H(1-\varepsilon)-Q(1-\varepsilon)}{\varepsilon^3}
=\frac1{24}.
$$
曲率公式读取移动截点处的密度。在本例中，
$$
\frac{H''(1-\varepsilon)-B/2}{\varepsilon}
=\frac14\bigl(1+\tfrac12\sin(2/\varepsilon)\bigr).
$$
沿 $2/(\pi/2+2\pi n)$ 与 $2/(3\pi/2+2\pi n)$，这一比值分别趋于 $3/8$ 与 $1/8$。通常二阶导数在这段双尾区间内处处存在，并趋于 $B/2$。归一化的曲率修正在截点处没有单侧极限。

[振荡密度反例的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffOscillatoryCurvature.quadratic_cutoff_primitive_rates_allow_oscillatory_curvature)

### 互补密度振荡下的稳定曲率

仍取 $r=0$、读出 $-x^2$ 与预算 $B=C((0,1])$。对 $0<s\le1/4$，选取两侧位移
$$
\Delta_\pm(s)=\frac{s}{2}\pm\frac{s^2}{16}\sin(1/s),\qquad
\Delta_\pm(0)=0.
$$
当 $0<s\le1/4$ 时，两侧导数都在 $[13/32,19/32]$ 内。每条分支严格递增，并有连续的逆。定义两侧的移入密度剖面
$$
g_\pm(\Delta_\pm(s))=\frac{s/4}{\Delta_\pm'(s)},\qquad g_\pm(0)=0.
$$
界 $0\le g_\pm(\Delta_\pm(s))\le8s/13$ 保证剖面在零点连续。将负号剖面置于距 $-1$ 为 $x+1$ 的位置，将正号剖面置于距零点为 $x$ 的位置。从左侧剖面末端线性接到 $x=0$ 处的零值，并将右侧剖面的末端值保持到 $x=1$。由此得到同一个连续非负密度 $f$。帽测度 $C$ 由密度 $f$ 乘以限制在 $[-1,1]$ 上的 Lebesgue 测度得到。

链式法则给出 $\int_0^{\Delta_\pm(s)}g_\pm(t)\,dt=s^2/8$。由于 $\Delta_\pm(s)/s\to1/2$，两侧的移入原函数除以位移平方均趋于 $1/2$。斜率为 $1-s$ 时，截止点 $L=-1+\Delta_-(s)$ 与 $R=\Delta_+(s)$ 之和为 $-(1-s)$。左尾增加的质量等于右尾失去的质量，因此两个严格尾部的总质量仍为 $B$。$H(1-s)-Q(1-s)$ 对 $s$ 的导数等于右侧减左侧的转移一阶矩。两个转移区间分别缩向 $0$ 和 $-1$，因此这项一阶矩之差除以共同质量趋于一。锚定二次式 $Q$ 在 $[1,2)$ 上等于 $H$。对这项一阶矩之差积分得到 $(H(1-s)-Q(1-s))/s^3\to1/24$。

当 $0<s<1/4$ 时，通常的二阶导数存在，曲率公式中的密度倒数和为
$$
\frac{1}{f(L)}+\frac{1}{f(R)}
=\frac{4}{s}\bigl(\Delta_-'(s)+\Delta_+'(s)\bigr)=\frac4s.
$$
将此和的倒数乘以 $R-L=1+s^2\sin(1/s)/8$，得到
$$
\frac{H''(1-s)-B/2}{s}
=\frac14+\frac{s^2}{32}\sin(1/s)\ \longrightarrow\ \frac14.
$$
取 $s=1/(2\pi(n+1))$，数对 $(f(L)/\Delta_-(s),f(R)/\Delta_+(s))$ 趋于 $(8/9,8/7)$。取 $s=1/(\pi+2\pi(n+1))$，则趋于 $(8/7,8/9)$。两侧的归一化逐点密度均无极限。这两个例子说明，曲率极限取决于两个密度读数在同一转移质量处如何组合。

[互补密度振荡的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffComplementaryCurvature.quadratic_cutoff_complementary_densities_allow_stable_curvature)

### 有界曲率聚点区间的完整分类

保持 $[-1,1]$ 上的读数 $-x^2$、$r=0$ 和预算 $B=C((0,1])$。取相对于限制 Lebesgue 测度连续且非负的容量密度，并要求它在 $-1$ 和 $0$ 右侧紧邻的短开区间上严格为正。设两个入端原函数的二次系数均为 $1/2$，且锚定余量 $E(s)=H(1-s)-Q(1-s)$ 满足 $E(s)/s^3\to1/24$。如果
$$
K(s)=\frac{H''(1-s)-B/2}{s}
$$
对充分小的 $s>0$ 有界，那么它在 $s$ 从右趋于零时的聚点集恰为某个闭区间 $[l,u]$，其中 $0\le l\le 1/4\le u$。所有这样的有限区间均可实现，包括 $l=0$ 的情形和单点 $l=u=1/4$ 的情形。

对每个充分小的 $s>0$，位移 $p$ 处左侧增加的质量与位移 $s-p$ 处右侧减少的质量在某个内点 $0<p<s$ 相等。入端区间内的密度严格为正，因此两侧转移质量之差在位移区间两端异号。配平后的两尾总质量为 $B$。常规曲率公式给出在去心区间上连续且非负的 $K$。由有界性和介值定理，聚点覆盖下极限与上极限之间的整个区间。

在锚点处有 $E(0)=E'(0)=0$，截断尾的导数公式给出 $E'$ 在该处连续。在内点有 $E''(s)=sK(s)$。先对 $E$ 和 $s^3$ 应用柯西中值定理，再对 $E'$ 和 $s^2$ 应用一次。每个充分小的 $s>0$ 都有对应的 $0<\rho<s$，使得
$$
\frac{E(s)}{s^3}=\frac{K(\rho)}6.
$$
三次系数 $1/24$ 因而迫使 $1/4$ 落在聚点区间内。

反过来，从 $n=0$ 开始编号，取中心 $a_n=2^{-n-3}$ 及半宽为 $a_n^2$ 的互不相交区间。构造正半轴上的连续剖面，在脉冲之间取值 $1/4$，在每个脉冲内从两端线性插值到中心值。偶数编号的中心取 $u$，奇数编号的中心取 $l+(1/4-l)/(n+2)$。记此剖面为 $k$，并令 $g(t)=4tk(t)$，取 $g(0)=0$。每个脉冲相对基线 $g(t)=t$ 的变化对原函数的贡献至多为常数乘 $a_n^3$。若脉冲与 $[0,t]$ 相交，则 $a_n\le 8t/7$，所以几何级数求和给出
$$
\int_0^t g(y)\,dy=t^2/2+O(t^3).
$$
即使 $l=0$，奇数编号的中心值仍严格为正。两列中心值分别趋于聚点区间的两端，脉冲上的介值补齐整个 $[l,u]$。

取同一个容量密度 $f(x)=g(\min(|x+1|,|x|))$，便在两个入端同时实现这个剖面。对 $0<s<1$，截点 $L=-1+s/2$、$R=s/2$ 转移的质量相等，预算保持为 $B$。两个截点相距一且密度相同。常规曲率公式给出 $K(s)=k(s/2)$。两段转移区间相差一个单位的平移，故上端转移的一阶矩减去下端转移的一阶矩，等于共同转移质量。于是 $E'(s)=s^2/8+O(s^3)$，得到三次系数 $1/24$。

[有界曲率聚点区间的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffCurvatureCluster.quadratic_cutoff_curvature_cluster_classification)

### Lipschitz 入端剖面迫使曲率收敛

记两个入端密度剖面为 $g_L(t)=f(-1+t)$ 与 $g_R(t)=f(t)$，并令 $P_i(t)=\int_0^t g_i(y)\,dy$，其中 $i=L,R$。保持 $[-1,1]$ 上的连续非负密度、读数 $-x^2$ 与固定预算 $B=C((0,1])$。假设两个剖面在某个 $0<\delta\le1$ 对应的 $[0,\delta]$ 上分别满足统一的两点 Lipschitz 界，且当 $t\downarrow0$ 时有 $P_i(t)/t^2\to c_i>0$。两个系数 $c_i$ 可以不同。

固定任意 $\eta>0$，在 $t$ 与 $(1+\eta)t$ 之间对 $P_i$ 应用中值定理。设 $M_i$ 是 $g_i$ 的 Lipschitz 常数，则
$$
\left|\frac{g_i(t)}{t}-\frac{P_i((1+\eta)t)-P_i(t)}{\eta t^2}\right|\le M_i\eta.
$$
绝对值内第二项趋于 $(2+\eta)c_i$。先令 $t\downarrow0$，再令 $\eta\downarrow0$，得到 $g_i(t)/t\to2c_i$。

在实际配平截点上，把这些密度极限作为一次幂输入代入常规曲率公式。上端密度极限给出 $f(0)=0$。边界光滑性判据随即给出 $1$ 处的 $C^2$ 正则性和 $H''(1)=B/2$。对充分小的 $s>0$，一阶和二阶常规导数均在 $1-s$ 处存在，且
$$
K(s)=\frac{H''(1-s)-B/2}{s}
\longrightarrow \frac{2}{\bigl(c_L^{-1/2}+c_R^{-1/2}\bigr)^2}.
$$
特别地，系数 $c_L=c_R=1/2$ 给出极限 $1/4$。原函数的极限和 Lipschitz 界足以推出此结论。

[Lipschitz 截断曲率的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffLipschitzCurvature.quadratic_cutoff_curvature_of_lipschitz)

### 临界阶的小余量迫使 Hölder 截断曲率收敛

沿用同一载体和读数。设实值剖面 $f$ 的正部 $\max(f,0)$ 在载体上连续。取 $C$ 在载体上的密度为该正部，预算仍按原规则确定。两个入端剖面由 $f$ 本身给出。设两个剖面各自满足统一的两点 $\alpha$-Hölder 界，适用于 $[0,\delta]$，其中 $0<\alpha\le1$ 且 $0<\delta\le1$。对 $i=L,R$，取 $c_i>0$ 并假设
$$
R_i(t)=P_i(t)-c_i t^2=o(t^{1+1/\alpha}).
$$

Hölder 界给出各入端区间内的连续性。取长度为 $h=\eta t^{1/\alpha}$ 的较短前向区间，固定 $0<\eta\le1$。设 $M_i$ 是 $g_i$ 的 Hölder 常数，由中值定理得
$$
\left|\frac{g_i(t)}{t}-2c_i\right|
\le M_i\eta^\alpha+c_i\frac{h}{t}
 +\frac{|R_i(t+h)|+|R_i(t)|}{ht}.
$$
由于 $ht=\eta t^{1+1/\alpha}$，且 $0<t\le1$ 时 $(t+h)/t\le1+\eta$，余量项趋于零。又有 $h/t\le\eta$。先令 $t\downarrow0$，再令 $\eta\downarrow0$，两端分别得到 $g_i(t)/t\to2c_i$。

两个一次密度系数均为正，因此入端附近的剖面已经为正，取正部不改变这些邻域里的剖面。截点配平公式给出 $K(s)\to 2/(c_L^{-1/2}+c_R^{-1/2})^2$。对每个充分小的 $s>0$，两阶常规导数均在 $1-s$ 处存在。上端密度在零点消失，因此 $H$ 的 $C^2$ 正则性成立于 $1$ 处，且 $H''(1)=B/2$。特别地，$c_L=c_R=1/2$ 给出唯一极限 $1/4$。当 $\alpha=1$ 时，余量假设化为 $P_i(t)/t^2\to c_i$。

[Hölder 原函数余量与常规截断曲率的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffHolderPrimitiveRate.quadratic_cutoff_curvature_of_holder_primitive_remainder)

### 低于 Lipschitz 阈值时仍可实现每个容许区间

固定 $0<\alpha<1$ 与 $0\le l\le1/4\le u<\infty$。令 $\beta=1/\alpha$，取中心 $a_n=2^{-n-3}$ 和半宽 $w_n=a_n^\beta/8$。在互不相交的三角脉冲上，从基线 $1/4$ 线性插值到中心值，偶数中心取 $u$，奇数中心取 $l+(1/4-l)/(n+2)$。记读数为 $k$，令 $g(t)=4tk(t)$。两列中心值与区间内的插值给出聚点集 $[l,u]$。即使 $l=0$，每个 $t>0$ 处的入端密度仍严格为正。

同一加权脉冲在两点的差可用常数乘以下式控制：
$$
a_n\min\{1,|x-y|/w_n\}\le 8^\alpha|x-y|^\alpha .
$$
其中幅度界来自脉冲高度，斜率界来自脉冲宽度。每个扰动在支持区间端点为零，因此估计也覆盖一点在区间外的情形。对任意两点，最多两个扰动对差值有贡献，所以跨脉冲以及包含原点的两点对都满足同一个 Hölder 界。

每个脉冲对原函数绝对余量的贡献至多为 $O(a_n w_n)$。与 $[0,t]$ 相交的脉冲满足 $a_n\le8t/7$，对几何尾和求和得到
$$
P(t)=\int_0^t g(y)\,dy=t^2/2+O(t^{1+\beta}).
$$

当聚点区间含多个点时，这一构造的原函数余量达不到 $o(t^{1+\beta})$。跨越整个脉冲时，余量的增量是 $4(v_n-1/4)a_nw_n$，其中 $v_n$ 为对应中心值。存在一列脉冲使 $|v_n-1/4|$ 具有远离零的下界。脉冲的两个端点均渐近于 $a_n$，且 $a_nw_n=a_n^{1+\beta}/8$，故增量的绝对值至少为 $a_n^{1+\beta}$ 的固定正倍数。当 $\alpha>1/2$ 时，由 $1+\beta<3$ 还可排除这一构造具有统一的 $O(t^3)$ 界。

取同一个对称容量剖面 $f(x)=g(\min(|x+1|,|x|))$。实际截点 $-1+s/2,s/2$ 交换的质量均为 $P(s/2)$，两尾的常规曲率公式给出 $K(s)=k(s/2)$。两个转移区间相差一个单位平移，故 $E'(s)=P(s/2)$，从而 $E(s)/s^3\to1/24$。统一两点 Hölder 界与完整聚点区间在同一个容量及其固定预算下同时实现。锚点密度为零，因此锚点仍有 $C^2$ 正则性，且 $H''(1)=B/2$。

[Hölder 曲率区间实现的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffHolderCurvature.quadratic_cutoff_holder_cluster_realization)

[二进 Hölder 剖面与原函数估计的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/DyadicHolderCurvaturePulseProfile.dyadic_holder_curvature_pulse_profile)

### 两个入端可取不同幂次

设 $P'=g$ 成立于右侧区间，且 $g$ 在该区间满足统一的两点 $\alpha$-Hölder 界。对 $\alpha>0$ 与 $p\ge1+\alpha$，令 $\beta=(p-1)/\alpha$，$q=p-1+\beta$。若 $t\downarrow0$ 时 $P(t)=ct^p+o(t^q)$，则 $g(t)/t^{p-1}\to pc$。系数 $c$ 和剖面都允许取负。取长度为 $h=\eta t^\beta$ 的前向区间。Hölder 误差除以 $t^{p-1}$ 后至多为常数乘 $\eta^\alpha$。固定 $\eta$ 时，由于 $ht^{p-1}=\eta t^q$，且 $t\le1$ 时有 $1\le(t+h)/t\le1+\eta$，归一化后的原函数余量趋于零。由幂函数在 $1$ 处的连续性，$ct^p$ 的归一化割线斜率在 $\eta\downarrow0$ 时一致趋向 $pc$。当 $p=1+\alpha$ 时，$q=p$，只需原函数的首项渐近式。

[幂次密度恢复的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/PowerCutoffHolderPrimitiveRate.density_rate_of_holder_power_primitive)

对 $[-1,1]$ 上的二次包络，固定 $r\in(-1,1)$，取 $B=C((r,1])$，$b=1-r$。容量的密度为 $\max(f,0)$，并在载体上连续。令 $g_L(t)=f(-1+t)$，$g_R(t)=f(r+t)$，并取 $P_i(t)=\int_0^t g_i(y)\,dy$。分别对两个原函数应用上述密度估计，允许两端各取 Hölder 指数 $\alpha_i>0$、幂次 $p_i\ge1+\alpha_i$ 和系数 $c_i>0$。两点 Hölder 界均成立于载体内同一个闭右侧区间。恢复出的系数 $p_i c_i$ 为正，因此取正部不改变入端附近的两个剖面。令 $p=\max(p_L,p_R)$，$\sigma=\sum_{i:\,p_i=p}c_i^{-1/p_i}$。在同一容量和固定预算下，包络在 $b$ 处为 $C^2$，且 $H''(b)=B/2$。对每个充分小的 $s>0$，两阶常规导数都存在于 $b-s$，并且
$$
\frac{H''(b-s)-B/2}{s^{p-1}}\longrightarrow (r+1)p\,\sigma^{-p}.
$$
两端幂次不同时，只有较大幂次所在一端对 $\sigma$ 有贡献。幂次相同时，两端系数都参与。

[固定预算下幂次曲率的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/PowerCutoffHolderPrimitiveRate.quadratic_cutoff_power_curvature_of_holder_primitive_remainders)

例如，取 $r=0$ 与 $f(x)=\min(|x+1|,|x|^2)$。靠近各自入端时，左剖面为 $t$，右剖面为 $t^2$，相应的原函数分别为 $t^2/2$ 与 $t^3/3$。可取 $(\alpha_L,\alpha_R)=(1,1/2)$。右入端的幂次 $p_R=3$ 决定归一化尺度，曲率极限为 $3((1/3)^{-1/3})^{-3}=1$。

对 $0<\alpha\le1$、$c>0$ 和 $p>1+\alpha$，若原函数余量放宽到 $O(t^q)$，密度结论可以失效。在 $[0,T]$ 上取中心 $a_n=T2^{-n}$，其中 $0<T\le1$、$n\ge1$， 和半宽 $w_n=a_n^\beta/8$，在基线 $pc t^{p-1}$ 上叠加高度为 $a_n^{p-1}$ 的非负三角脉冲。由于 $t^{p-1}=(t^\alpha)^\beta$，内层 $t^\alpha$ 满足 $\alpha$-Hölder 界，且 $\beta>1$ 时外层幂函数在有界非负区间上满足 Lipschitz 界，基线也满足所需的 Hölder 界。由 $a_n^{p-1}/w_n^\alpha=8^\alpha$，每个脉冲满足统一的两点 Hölder 界。取上确界仍保持这一界，而支持互不相交使上确界与逐点求和一致。对原函数积分有贡献的脉冲满足 $a_n\le8t/7$，每个脉冲的总质量是 $a_n^q/8$，故几何尾和把余量控制在 $O(t^q)$。由于 $q>p$，原函数首项系数仍为 $c$。归一化密度在中心处为 $pc+1$，在空隙点 $3a_n/4$ 处为 $pc$。这一构造给出了密度结论适用边界的书面论证。

[临界大 $O$ 密度构造的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/PowerCutoffHolderSharpness.power_primitive_sharpness)

这一构造也给出固定预算曲率的反例。取 $f(x)=g(\min(|x+1|,|x|))$ 及 $r=0$。令 $s=2t$，实际截点是 $-1+t$ 与 $t$，两点的密度相同。对每个充分小的 $t>0$，有 $H''(1-2t)-B/2=g(t)/2$。归一化曲率 $(H''(1-s)-B/2)/s^{p-1}$ 沿中心序列趋于 $2^{-p}(pc+1)$，沿空隙序列趋于 $2^{-p}pc$。两端原函数仍具有相同的首项系数与临界大 $O$ 余量。包络在锚点为 $C^2$，$H''(1)=B/2$，并在相应的邻近斜率 $1-s$ 处具有一阶和二阶常规导数。当 $p>2$ 时，这一构造也适用于 $\alpha=1$。

[临界大 $O$ 尺度下固定预算曲率不收敛的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/PowerCutoffHolderSharpness.quadratic_cutoff_power_bigO_nonconvergence)

## 近最优对的一阶矩差能偏离多远

沿用上文的非空紧载体、连续读出、有限容量、共同预算和合格截点。令 $J$ 为固定斜率 $b$ 下所有最优对的一阶矩差区间。对矩差为 $x$、校正收益为 $Q$ 的可行对，记 $\delta=H(b)-Q$。令 $l,u$ 为最大点集合 $T$ 的最小点和最大点，定义
$$
\omega(\eta)=\sup_{t\in K,\ d(t)<\eta}\operatorname{dist}(t,[l,u]),
\qquad D=\max K-\min K.
$$
对任意 $\eta>0$，矩差到最优区间的距离满足
$$
\operatorname{dist}(x,J)\le
m\omega(\eta)+D\left(
\min\bigl\{m,\,\max\{C(0<\tau-d<\eta),C(0<d-\tau<\eta)\}\bigr\}+\frac{\delta}{\eta}
\right).
$$

正截点取共同质量 $m=B$，零截点取 $m=\min(B,C(K))$。截点的尾质量条件保证任意可行对都能在两侧用同一份未用容量的子测度补到 $m$，保持 $x$ 和 $Q$。移除端去掉截点以下的质量，补满严格尾部，再通过缩减现有平台填充或取用部分剩余平台容量来调节质量。若截点以下的移除质量为 $\alpha$，严格尾部缺少的质量为 $\beta$，原移除测度和修复后的移除测度可保留一份共同子测度，两侧各自剩余的质量恰为 $\max(\alpha,\beta)$。这两份剩余测度的一阶矩落在同一个长度为 $D\max(\alpha,\beta)$ 的区间内。

[Lean 截点矩差稳定性定理](https://github.com/the-omega-institute/trureturing/blob/4f13595ec399f2cecc47757608730d1118b4876b/D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/Stability.lean#L346)

增加端在 $d<\eta$ 处的质量距 $[l,u]$ 至多 $\omega(\eta)$。其余部分造成的矩误差至多是其质量乘以 $D$。截点损失恒等式把三项偏差至少为 $\eta$ 的质量合起来控制在 $\delta/\eta$ 以内。截点两侧去掉水平集后的窄带取较大的容量，再以共同质量 $m$ 为上限。截点以下的移除质量与严格尾部的容量都至多为 $m$。最后，分别把增加质量集中在 $l$ 和 $u$，与修复后的移除测度配对，即可把原矩差与最优区间比较。

这个界允许截点处有原子，也允许平台只填入部分容量。预算或总容量为零时，每个可行对都为零，因而 $J=\{0\}$。移除端的直径因子可取等号。取 $K=\{0,1,2\}$、$d(t)=2-t$、$\tau=1$，三个点的容量依次为 $(1/2,1,1/2)$。质量为一的移除权重 $(0,1/2,1/2)$ 修复为 $(1/2,1/2,0)$，两侧剩余质量均为 $1/2$，一阶矩恰好相差一。

## 二次增长与线性窄带下的平方根界

设常数 $A,L$ 满足下列增长与窄带条件
$$
\operatorname{dist}(t,[l,u])^2\le A d(t)\quad(t\in K),\qquad
\max\{C(0<\tau-d<s),C(0<d-\tau<s)\}\le Ls\quad(s>0).
$$
用同一份未用容量的子测度将两侧补到有效共同质量 $m$。对补足后的测度 $P,N$，依次用 $\delta_-$ 和 $\delta_+$ 表示两个移除铰链积分，并记
$$
\delta_P=\int d\,dP,\qquad
\delta_N=\int(\tau-d)_+\,dN+\int(d-\tau)_+\,d(C-N).
$$
截点损失恒等式给出 $\delta=\delta_P+\delta_N$。在窄带条件中取 $s=1$ 得 $L\ge0$。预算项为零，因为正截点时补足后的共同质量为 $B$，另一种情形的截点本身为零。原矩差 $x$ 到最优区间 $J$ 的距离满足
$$
\operatorname{dist}(x,J)
\le \sqrt{mA\delta_P}+D\sqrt{2L\max(\delta_-,\delta_+)}
\le \sqrt{mA\delta_P}+D\sqrt{2L\delta_N}
\le \sqrt{(mA+2LD^2)\delta}.
$$

[Lean 截点矩差平方根界](https://github.com/the-omega-institute/trureturing/blob/59398d7727466aec256191ff0fd0da5c024d7318/D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/SquareRoot.lean#L259)

由柯西–施瓦茨不等式和增长条件，增加端的一阶矩到 $[ml,mu]$ 的距离至多为 $\sqrt{mA\delta_P}$。对任一侧的移除偏差，把相应测度限制在铰链函数严格为正的集合上。若该限制测度的质量为 $a$，则线性窄带条件保证铰链函数值大于等于 $s$ 的质量至少为 $a-Ls$。当 $L>0$ 时，对 $s$ 从 $0$ 积分到 $a/L$，代价至少为 $a^2/(2L)$。当 $L=0$ 时，每个尺度的质量下界都为 $a$，故可积性迫使 $a=0$。移除修复移动两侧偏差质量的较大值。每侧偏差质量的平方至多为对应铰链积分的 $2L$ 倍。两侧修复的质量均为 $m$，截点区间的同一构造允许原子及分数填充。以两侧损失之和界其较大值，再应用柯西–施瓦茨不等式，得到总缺口的界。若 $A<0$，增长条件迫使 $d$ 在 $K$ 上恒为零。正截点的闭尾容量为零，故 $m=0$。零截点的两个铰链积分直接为零。两种情形下所有损失项均为零。窄带去除了整个平台及其原子。已有的定量浴缸原理在正则阈值和正的法向导数条件下，对 Lebesgue 体积的移除轮廓给出相对于 $L^1$ 距离平方的缺口下界。 [Mazari–Ruiz-Balet，命题 24](https://arxiv.org/abs/2010.10798)

在 $K=[0,1]$ 上，取 $d(t)=t^2$、$b=0$、$B=\tau=1$、$C=2\delta_1$。测度对 $(\delta_t,\delta_1)$ 取用了截点原子容量的一半。此时 $J=\{-1\}$，$\delta_P=t^2$、$\delta_N=0$，距离为 $t$，从而在 $A=1$ 和 $L=0$ 时达到增加端的界。只含移除损失的例子可取 $0<\epsilon\le1$、$d(t)=(2t-1)^2(1+\epsilon t)$、$C=2\delta_0+\epsilon\delta_1$、$B=\tau=1$。测度对 $(\delta_{1/2},\delta_0)$ 的 $\delta_P=0$、$\delta_N=\epsilon^2$，其矩差到 $J=\{1/2-\epsilon\}$ 的距离为 $\epsilon$。整个参数族都满足 $A=1/4$、$L=1$ 的增长与窄带条件，给出移除端的平方根量级。

## 小容量增量下的稳定性

保持非空紧载体 $K$、在其上连续的读出 $F$ 与非负预算不变，记容量为 $C$ 时的固定斜率最大值为 $H_C(b)$。对集中在 $K$ 上的任意有限容量增量 $E$，
$$
0\le H_{C+E}(b)-H_C(b)\le E(K)\bigl(\max_K G-\min_K G\bigr),
\qquad G(t)=F(t)-bt.
$$
增加容量保留原来的所有可行对。求上界时，把 $C$ 的一个最优截点代入增容后的截点公式。新增正部积分至多等于 $E(K)$ 乘以 $G$ 的振幅。 [容量比较的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/1656c3002ab8002798f9f32d2b08642c579106c7/D5/S3/Geometry/ProbabilityTransport/JointCappedTailPerturbation.lean#L36)

现在设 $C$ 的正质量全部集中在下端点 $a$，预算为正，且从 $a$ 出发的割线斜率无上界。随着 $E(K)$ 趋于零，$C+E$ 的等矩最大值一致趋于零。由端点容量下的斜率下确界为零，先固定一个使 $H_C$ 足够小的试探斜率，再在该斜率处应用容量比较。只要 $a$ 以上新增容量为正，两侧矩差判据就保证存在最优斜率。 [端点扰动的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/1656c3002ab8002798f9f32d2b08642c579106c7/D5/S3/Geometry/ProbabilityTransport/JointCappedTailPerturbation.lean#L91)

给定任意 $L$，当新增容量质量足够小时，每个最优斜率都大于 $L$。在 $K$ 中选取一个从 $a$ 出发的割线斜率大于 $L$ 的点 $t>a$。从 $a$ 向 $t$ 移动一份固定的许可正质量，即使在斜率 $L$ 处也有严格正收益。对每个 $b\le L$，同一移动的收益至少这么大，且在 $C+E$ 下仍然可行。一旦等矩最大值低于这条正下界，任何 $b\le L$ 都无法最小化斜率目标。上端点的割线斜率无下界时，逃逸方向相反。因此在 $[0,1]$ 上，以 $0$ 为初始容量端点、读出为平方根时，随端点外增量消失，每个最优斜率都趋于正无穷。初始容量集中在 $1$ 且 $F(t)=\sqrt{1-t}$ 时则趋于负无穷。

## 两端点容量的精确值

取载体 $[0,1]$。设连续读出 $F$ 为凹函数，容量 $C=c_0\delta_0+c_1\delta_1$，其中 $c_0,c_1\ge0$。记共同质量上限为 $B=\rho/2$，并令 $m=\min(B,c_0+c_1)$。当 $m=0$ 时，最大值为零。当 $m>0$ 时，记
$$
I_m=\left[\max(0,1-c_0/m),\,\min(1,c_1/m)\right],
\qquad D(q)=F(q)-(1-q)F(0)-qF(1).
$$
等矩最大值为 $m\max_{q\in I_m}D(q)$。取到最大值的均值 $q$ 对应增加测度 $m\delta_q$ 和移除测度 $m(1-q)\delta_0+mq\delta_1$。 [精确最大值的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/eac6de5d21c050e96f60714179c609388a747259/D5/S3/Geometry/ProbabilityTransport/JointCappedTwoAtom.lean#L346)

对共同质量为 $u\le m$ 的可行对，未使用容量的质量至少为 $m-u$。从中取质量为 $m-u$ 的子测度，同时加到两侧，矩差和读出差保持原值。 [共同补足质量的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/eac6de5d21c050e96f60714179c609388a747259/D5/S3/Geometry/ProbabilityTransport/JointCappedTwoAtom.lean#L34)共同质量补足到 $m$ 后，记在 $1$ 处移除的质量为 $mq$，两条容量约束恰好给出 $I_m$。增加测度的均值同为 $q$，Jensen 不等式将其读出界在 $mF(q)$ 以内。把增加测度集中到 $q$ 即可达到这一上界。若一个端点没有容量，均值区间缩成一点，收益为零。

取 $F(t)=\sqrt t$ 和 $B=1$，弦差为 $\sqrt q-q$，峰值在 $q=1/4$。当 $(c_0,c_1)=(1,1/16)$ 时，许可区间是 $[0,1/16]$，在右端点取到最大值 $3/16$。当 $(c_0,c_1)=(19/100,1)$ 时，许可区间是 $[81/100,1]$，在左端点取到最大值 $9/100$。凹读出 $F(t)=\min(t,2(1-t))$ 在 $q=2/3$ 取峰值 $2/3$。若 $B=2$ 且 $(c_0,c_1)=(1/4,3/4)$，容量全部用尽，唯一均值是 $3/4$，最大值为 $1/2$。

## 预算覆盖全部容量时的最优斜率

设 $c_0=A>0$、$c_1=E>0$ 且 $B\ge A+E$。容量全部用尽时，均值为 $q=E/(A+E)$。对于连续凹读出，斜率 $b$ 最小化 $H_C$，当且仅当对每个 $t\in[0,1]$ 有 $F(t)-bt\le F(q)-bq$。 [最优斜率的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/8edc807b152fff52449f10eb3c8830a6bbaae94a/D5/S3/Geometry/ProbabilityTransport/JointCappedFullCapSlope.lean#L229)

取移除测度 $C$ 和增加测度 $(A+E)\delta_q$，即可达到等矩最大值。若斜率最优，把增加测度换成 $(A+E)\delta_t$ 后，校正收益至多等于原收益，因此得到上述支撑不等式。反过来，取任意可行对，把共同质量补足到 $A+E$。补足不改变校正收益，并使移除测度等于 $C$，因为被容量支配且总质量相等的有限测度必等于容量。支撑不等式控制校正后的增加读出，因此把所有校正收益界在等矩最大值以内。

对于 $F(t)=\sqrt t$，均值 $q$ 位于区间内部，唯一支撑斜率为 $1/(2\sqrt q)$，精确最大值为 $(A+E)(\sqrt q-q)$。 [平方根精确最优值的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/8edc807b152fff52449f10eb3c8830a6bbaae94a/D5/S3/Geometry/ProbabilityTransport/JointCappedFullCapSlope.lean#L309) [平方根最优测度对的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/8edc807b152fff52449f10eb3c8830a6bbaae94a/D5/S3/Geometry/ProbabilityTransport/JointCappedFullCapSlope.lean#L338)所以
$$
b=\frac12\sqrt{\frac{A+E}{E}},
\qquad M=\sqrt{E(A+E)}-E.
$$
固定 $A>0$，令 $E$ 在满足 $B\ge A+E$ 的范围内趋于零，归一化斜率 $\sqrt E\,b$ 趋于 $\sqrt A/2$，归一化最大值 $M/\sqrt E$ 趋于 $\sqrt A$。 [归一化极限的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/8edc807b152fff52449f10eb3c8830a6bbaae94a/D5/S3/Geometry/ProbabilityTransport/JointCappedFullCapSlope.lean#L387)

## 质量预算先用尽时的最优斜率

仍设两端点容量为正，并且 $B>0$。取饱和质量 $m=\min(B,A+E)$，令 $q$ 为弦差 $D$ 在 $I_m=[L,U]$ 上的任一最大点。记校正读出为 $G_b(t)=F(t)-bt$，端点弦为 $C_b(r)=(1-r)G_b(0)+rG_b(1)$。斜率 $b$ 最小化 $H_C$，当且仅当 $q$ 同时最大化 $G_b$ 在 $[0,1]$ 上的值，并最小化 $C_b$ 在 $I_m$ 上的值。 [最优斜率的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/4418cb13924e7f5ebd352149596dcc0dadc0d239/D5/S3/Geometry/ProbabilityTransport/JointCappedActiveBudgetSlope.lean#L336)

等矩最优对的校正收益为 $mD(q)$。固定移除测度，把增加测度替换为 $m\delta_t$，即可检验第一个条件。固定增加测度，对 $r\in I_m$ 把移除测度替换为 $m(1-r)\delta_0+mr\delta_1$，即可检验第二个条件。反过来，把任意可行对的共同质量补足到 $m$。校正后的增加读出至多为 $mG_b(q)$，移除读出至少为 $mC_b(q)$。两者之差至多为 $mD(q)$，而等矩最优对达到该值。

当 $L<U$ 时，若 $q=L$，移除条件要求 $b\le F(1)-F(0)$。若 $q=U$，则要求 $b\ge F(1)-F(0)$。若 $q$ 位于区间内部，则要求等号成立。当 $L=U$ 时，每个 $b$ 都满足移除条件，和满容量情形一致。 [端点弦条件的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/4418cb13924e7f5ebd352149596dcc0dadc0d239/D5/S3/Geometry/ProbabilityTransport/JointCappedActiveBudgetSlope.lean#L214)

对 $F(t)=\sqrt t$，取 $q=\max(L,\min(U,1/4))$。两端点容量为正保证 $0<q<1$。在 $q$ 处唯一的支撑斜率为 $b=1/(2\sqrt q)$，它也满足移除条件。该斜率下的最大值为 $m(\sqrt q-q)$。在上面的两个 $B=1$ 算例中，裁剪到右端点 $1/16$ 得到斜率 $2$，裁剪到左端点 $81/100$ 得到斜率 $5/9$。当 $A=E=B=1$ 时，均值为 $1/4$，最优斜率为 $1$，最大值为 $1/4$。 [平方根最优值的 Lean 声明](https://github.com/the-omega-institute/trureturing/blob/4418cb13924e7f5ebd352149596dcc0dadc0d239/D5/S3/Geometry/ProbabilityTransport/JointCappedActiveBudgetSlope.lean#L369)
