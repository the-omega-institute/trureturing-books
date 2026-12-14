# 全局原始钟下零点绝对高度的均值与增益

两条带标记的边在指令历元上概率相同，若一条用时是另一条的两倍，在普通时刻看到它的概率也就是另一条的两倍。若按指令次数抽样时零点绝对高度的均值已经无穷，改按用时抽样能把它变成有限值吗？对[固定的原生半步边流及其唯一缩放](appendix-h-native-weight-canonicality.md#ou-native-weight-data)，**让时长从小到大、高度从大到小，按概率配对。两者乘积的均值有限，恰好等价于每个有限正增益下原始钟读到的平均高度有限。** 在这一情形下，增益越大，均值越低。否则，任何有限正增益都给出无穷均值。

每个固定实中心、正宽度的泊松准备，历元均值都无穷，有限正增益下的原始钟均值却有限。先分别归一再混合，有限混合仍有这个性质，可数无穷混合则两种情形都有。

原始钟均值有限，独立读数的样本均值就有有限的均方误差吗？**要看同一配对中时长与高度平方的乘积是否可积。** 每个固定泊松准备都是反例。独立副本的样本均值几乎必然趋于原始钟均值，每个有限样本量的均方误差却都无穷。以下是同一 `MODEL` 内的手工推导 `ARGUED`。

## 两个边缘给出的判据 {#ou-raw-mean-criterion}

在有符号有理单位球 $Q=S^3\cap\mathbb Q^4$ 上，$q$ 与 $-q$ 分开。门址 $a=(\alpha,\beta)$ 两边各为坐标独立取 $\pm1$ 的纯虚三元组。全部 $64$ 个有序门址逐个计数，后继相同也不合并。写

$$
\begin{aligned}
M_a q&=(3+\alpha)q(3-\beta)/12,\\
s_a(q)&=q\cdot M_a q.
\end{aligned}
$$

沿用[带址边流的定义](appendix-h-native-weight-canonicality.md#ou-native-weight-data)。不动位置 $s=1$ 质量为零。合法位置 $1/2\le s<1$ 用原来的 $L(q,a)=c_{C(q)}F(s)$，包括 $1/2$ 处的双倍权。令 $I$ 为实际达到的合法重叠集，$r_s$ 为 $L$ 在重叠 $s$ 上的总质量。每个 $r_s>0$，$\sum_s r_s=1$。记

$$
\tau_s=-\log s,\qquad D=\sum_s r_s\tau_s.
$$

时长属于 $(0,\log 2]$。从 $1$ 出发有 $24,24,8$ 个合法位置分别给出 $5/6,2/3,1/2$，故时长非常数，$0<D<\log 2$。

经典 RH [@thm-ou-ch03-imported-rh] 给出非平凡零点的表示 $1/2+i\gamma_\ell$。[出现项集](appendix-a-native-factor-halving.md#ou-factor-half-product) $\Lambda$ 分列正负号与每个解析重数位置。那里另证 $\zeta(1/2)\ne0$，并由计重数的零点计数式得到绝对高度 $Y_\ell=|\gamma_\ell|$ 逐项有限、正、整体无界，在有界区间内只有有限项。取任一 $p_\ell>0$、$\sum_{\ell\in\Lambda}p_\ell=1$ 的准备。记历元均值为 $M=\sum_\ell p_\ell Y_\ell$，允许 $M=\infty$。

在边缘 $r,p$ 下分别看 $\tau,Y$。对 $X=\tau,Y$，用其分布函数 $F_X(t)=\Pr(X\le t)$ 定义下分位数

$$
Q_X(u)=\inf\{t:F_X(t)\ge u\},\qquad 0<u<1.
$$

令

$$
B=\int_0^1 Q_\tau(u)Q_Y(1-u)\,du .
$$

这就把两个边缘沿相反方向排列，会按概率切分原子，不要求有最短边或最高零点。积分取非负扩展值，无须在端点给分位数赋值。

**均值的全部取值。** 固定 $L,p$，每次改变增益 $\kappa$ 都按同一规则重新缩放，使历元边缘仍为 $r,p$。以 $R_\kappa$ 表示一次全局归一的原始钟系综中 $Y$ 的均值。

- 若 $B<\infty$，则 $\kappa\mapsto R_\kappa$ 从 $(0,\infty)$ 到 $(B/D,M)$ 是连续严格递减的双射。$\kappa\downarrow0$ 时均值趋于 $M$，$\kappa\to\infty$ 时趋于 $B/D>0$。即使 $M=\infty$，每个有限正增益仍给出有限值。
- 若 $B=\infty$，则 $M=\infty$，所有有限正增益的均值以及两端极限都为无穷。

因此检验一个有限正增益下的可积性与检验全部等价。判据只用 $r,p$ 与相应的时长、高度，无须先求共用权。

**二阶矩与抽样。** 仍用同一对分位数，令

$$
B^{(2)}=\int_0^1 Q_\tau(u)Q_Y(1-u)^2\,du .
$$

在每个有限正增益下，[原始钟二阶矩有限当且仅当 $B^{(2)}<\infty$](#ou-raw-mean-second)。平方只用于读数，缩放核仍按高度的一次方倾斜。若 $B<\infty$，从同一全局平稳系综的独立副本各读一次，[普通样本均值](#ou-raw-mean-sampling)在 $L^1$ 和概率意义下都趋于 $R_\kappa$，沿同一独立序列还几乎必然收敛。对每个整数 $N\ge1$，它的均方误差有限也恰好要求 $B^{(2)}<\infty$。

## 一次全局归一读到了什么 {#ou-raw-mean-clock}

对 $0<\kappa<\infty$，由[缩放的存在性与唯一性](appendix-h-native-weight-canonicality.md#ou-native-weight-limit)，历元上的重叠与标记有唯一的正缩放表

$$
\begin{aligned}
T_\kappa(s,\ell)&=A_s B_\ell e^{-\kappa\tau_sY_\ell},\\
\sum_\ell T_\kappa(s,\ell)&=r_s,\qquad
\sum_s T_\kappa(s,\ell)=p_\ell .
\end{aligned}
$$

逐项有限正的因子随增益而定，列因子 $B_\ell$ 与积分 $B$ 区分。[回到带址路径](appendix-h-native-weight-canonicality.md#ou-native-weight-lift)时，合法边上带标记的历元质量为 $L(q,a)T_\kappa(s,\ell)/r_s$。这给出平稳双侧链律 $\mathcal Q_\kappa$，按 $p$ 只抽一次 $\ell$，从相应的条件起点律出发，每一步都保留该标记。

由[双向不爆炸](appendix-a-native-factor-halving.md#ou-factor-half-words)及[两种悬挂的平稳性证明](appendix-a-native-factor-halving.md#ou-factor-half-suspension)，把链律乘以当前时长与平均时长的比值 $\tau_0/D$，再在当前边上均匀抽年龄 $v$，便得平稳测度

$$
\mathcal Q_\kappa(d\omega)\,\frac{dv}{D},
\qquad 0\le v<\tau_0(\omega).
$$

这里 $\tau_0$ 指第零步的时长，其期望由行和给出，恒为 $D$。年龄端点为零测集。积掉年龄，按同一重叠合计门址，所得表与标记律分别为

$$
\begin{aligned}
P_\kappa(s,\ell)&=\tau_s T_\kappa(s,\ell)/D,\\
\rho_\kappa(\ell)&=p_\ell m_\ell/D,\\
m_\ell&=\sum_s\tau_s T_\kappa(s,\ell)/p_\ell .
\end{aligned}
$$

每个 $0<m_\ell<\log 2$，因为每一列都在所有行上为正。两表 $P_\kappa,T_\kappa$ 的零测集相同。对任一边缘为 $r,p$ 的非负表 $X$，记

$$
C(X)=\sum_{s,\ell}\tau_sY_\ell X(s,\ell).
$$

由非负性和 Tonelli 定理，

$$
R_\kappa=\sum_\ell Y_\ell\rho_\kappa(\ell)
=C(T_\kappa)/D .
$$

若先给定 $\ell$，将条件链律乘以 $dv/m_\ell$ 限制在同一年龄区间内，再按 $p$ 混合，标记律仍为 $p$，均值仍为 $M$。两种悬挂中，一条路径上任意正长度时间窗的高度平均值都只是该路径的 $Y_\ell$。延长观察这一个标记的时间，不能得到系综中各标记的频率。

## 短时长能分给多少高零点 {#ou-raw-mean-minimum}

取两行 $\tau_s<\tau_t$ 和两列 $Y_\ell<Y_j$。把 $(s,\ell),(t,j)$ 两格的质量各移出 $\epsilon>0$，分别交给 $(s,j),(t,\ell)$，只要原两格各有这么多质量，两个边缘就保持不动。四格对 $C$ 的贡献减少

$$
\epsilon(\tau_t-\tau_s)(Y_j-Y_\ell).
$$

时长或高度相同则变化为零。要在可数表上找到最低代价，可以一次比较所有尾部，避开无穷次搬移的收敛问题。

令 $a(x)=r\{\tau>x\}$、$b(y)=p\{Y>y\}$。对 $x,y\ge0$，任一这样的表 $X$ 都满足

$$
X\{\tau>x,Y>y\}\ge\max(0,a(x)+b(y)-1).
$$

这是因为并集质量至多为一。取 $U$ 在 $(0,1)$ 上均匀分布，用 $(Q_\tau(U),Q_Y(1-U))$ 配对。由分布函数右连续，$Q_X(u)\le t$ 当且仅当 $u\le F_X(t)$，这里 $X$ 指任一边缘变量。故两个坐标各有原分布，超过门槛分别要求 $U>1-a(x)$ 与 $U<b(y)$，交集长度恰为上式右端。单个端点无质量。这也证明分位数几乎处处取实际的有限正值，即使重叠集有聚点。

记 $p(y)=\sum_{\ell:Y_\ell=y}p_\ell$。在每个实际高度 $y$，将配得的每行质量按 $p_\ell/p(y)$ 分回该高度的各列，所得表记作 $T_\infty$。只在 $p(y)>0$ 时作此分配。对任一表，$\tau_sY_\ell$ 是矩形 $[0,\tau_s)\times[0,Y_\ell)$ 的面积。用 Tonelli 积分上面的尾概率便得

$$
\begin{aligned}
C(X)&\ge\int_0^\infty\!\int_0^\infty
\max(0,a(x)+b(y)-1)\,dy\,dx\\
&=C(T_\infty)=B>0 .
\end{aligned}
$$

对乘积表另有 $C(r\otimes p)=DM$，故 $B=\infty$ 时所有表代价都无穷，包含乘积表和各增益的缩放表。

何时能在每一对门槛处同时取到下界？记两个读数都超过门槛和都不超过门槛的质量分别为

$$
h=X\{\tau>x,Y>y\},\qquad
l=X\{\tau\le x,Y\le y\}.
$$

由 $h-l=a(x)+b(y)-1$，取等恰好要求 $h,l$ 至少一个为零。两块都正就各有一个正格，给出上面能严格节省的那对格。反过来，任何这样的一对格都能用两个门槛隔开。因此没有这样的正格对，恰好就给出全部下界。全部联合尾概率与边缘决定联合分布，用两方向的差分就得到任意半开矩形的质量，再缩到单点即可。因 $s\mapsto\tau_s$ 单射，这唯一确定合并同高列后的表。

当 $B<\infty$ 时，代价为 $B$ 的表不能有可严格节省的格对，否则四格搬移会突破下界。故所有极小表恰好是上述反向配对在同高各列间保持边缘的全部拆分。若还要求同高各列除以各自列和后相同，就只能取 $T_\infty$。当 $B=\infty$ 时，代价相等已不能决定配对，但逐门槛取等的刻画仍然成立。

## 为什么有限的最低代价就够了 {#ou-raw-mean-scaling}

以下先设 $B<\infty$。反向配对可能有零格，实际的正缩放却要给每个格子分质量。关键是原生边流本身限制了这种分配所需的互信息。

### 只在时长一侧估计熵

对离散概率律 $\nu$ 写 $H(\nu)=\sum_i\nu_i\log(1/\nu_i)$，零项取零。由[逐点高度律](appendix-h-native-weight-canonicality.md#ou-native-weight-data)，$\mu(q)=h(Gq)^{-6}/Z$，高度为 $h$ 的点至多有 $288(2h+1)^4$ 个。因此

$$
\sum_q\mu(q)\log h(Gq)
\le\frac{288}{Z}\sum_{h\ge1}
\frac{(2h+1)^4\log h}{h^6}<\infty .
$$

于是 $H(\mu)=\log Z+6\sum_q\mu(q)\log h(Gq)<\infty$。给定 $q$，门址的条件律 $u_a=L(q,a)/\mu(q)$ 至多有 $64$ 个正项。由对数的凹性，

$$
\sum_{u_a>0}u_a\log(1/u_a)
\le\log\left(\sum_{u_a>0}u_a/u_a\right)\le\log64 .
$$

把 $L$ 分成起点质量与条件概率两因子，再把带址边按重叠合并，得

$$
H(r)\le H(L)\le H(\mu)+\log 64<\infty .
$$

第一个不等式逐边使用 $r_s\ge L(q,a)$，所有熵的拆分都只加非负项。

写 $b_{s\ell}=r_sp_\ell$。用逐格非负的形式定义互信息

$$
\begin{aligned}
d(x,b)&=x\log(x/b)-x+b,\qquad x,b>0,\\
d(0,b)&=b,\\
\mathcal I(X)&=\sum_{s,\ell}d(X(s,\ell),b_{s\ell}).
\end{aligned}
$$

$d$ 对 $x\ge0$ 连续，在 $x=b$ 唯一取到最小值零，因为正半轴上导数为 $\log(x/b)$。由 $X(s,\ell)\le p_\ell$，

$$
d(X(s,\ell),b_{s\ell})\le
X(s,\ell)\log(1/r_s)-X(s,\ell)+b_{s\ell}.
$$

右端各部分都可求和，故 $0\le\mathcal I(X)\le H(r)$，且 $\mathcal I(X)=0$ 恰在乘积表上成立。全程无须 $H(p)$ 有限。

### 在全表上极小化

固定边缘的表集有如下紧性。从任一序列在 $[0,1]$ 中逐格抽取对角子列。对有限行列集 $S,V$，每张表在 $S\times V$ 外的质量至多为 $r(I\setminus S)+p(\Lambda\setminus V)$。由非负项的 Fatou 引理，极限表也有同一尾界。先让有限矩形内的绝对误差和趋零，再让两项尾界趋零，便得 $\ell^1$ 收敛，故极限保留所有边缘。逐格连续和非负性还由 Fatou 引理给出 $C,\mathcal I$ 的下半连续性。

对 $\kappa>0$ 有限，极小化

$$
\Phi_\kappa(X)=\mathcal I(X)+\kappa C(X).
$$

$T_\infty$ 给出有限值，故从趋近下确界的序列取上述子列便得到有限代价的极小表。若其中 $(s,\ell)$ 为零，正边缘保证能找到正格 $(s,j),(t,\ell)$。从这两格各移出小量 $\epsilon>0$，给 $(s,\ell),(t,j)$ 各加 $\epsilon$。每个由零变正的格子使互信息改变 $\epsilon\log\epsilon+O(\epsilon)$，原正格可微，只变 $O(\epsilon)$。代价也只变 $O(\epsilon)$，因为只涉及四个有限的乘积。这与极小性矛盾。

所以每格都正。现在任意四格矩形都可作双向小扰动。导数为零给出

$$
\log\frac{X(s,\ell)}{r_s p_\ell}+\kappa\tau_sY_\ell
$$

在矩形上的交错和为零。行列边缘的对数各自抵消，故 $U(s,\ell)=X(s,\ell)e^{\kappa\tau_sY_\ell}$ 的所有二阶子式为零。固定一格 $(t,j)$，有 $U(s,\ell)=U(s,j)U(t,\ell)/U(t,j)$。这就给出逐项有限正的缩放，故由[因子比的有界比较](appendix-h-native-weight-canonicality.md#ou-native-weight-unique)，极小表唯一且正是 $T_\kappa$。

与 $T_\infty$ 比较，并在正表中作一次严格节省的四格搬移，得到

$$
0<C(T_\kappa)-B
\le\frac{\mathcal I(T_\infty)-\mathcal I(T_\kappa)}{\kappa}
\le\frac{H(r)}{\kappa}.
$$

严格性用到了两种不同时长和两种不同高度。由此既得充分性，又得无穷增益端的均值极限。这里没有对缩放因子的对数作无穷求和，也没有假设核有一致正下界。

## 改变增益时，表与均值怎样收敛 {#ou-raw-mean-gain}

### 不论代价是否有限，先看表

在 $\kappa=0$ 处，指数因子为一，正缩放就是 $T_0=r\otimes p$。取 $A_s=r_s$、$B_\ell=p_\ell$，[恢复共用权](appendix-h-native-weight-canonicality.md#ou-native-weight-ray)得 $w=F$ 于 $I$ 上，带标记边流为 $L(q,a)p_\ell$。同一悬挂公式给出 $m_\ell=D$、$\rho_0=p$ 与 $R_0=M$。

对每个有限 $\kappa\ge0$，缩放因子在交叉乘积中消去。若 $\tau_s<\tau_t$、$Y_\ell<Y_j$，就有

$$
\begin{aligned}
T_\kappa(s,\ell)T_\kappa(t,j)
&=e^{-\kappa\Delta}T_\kappa(s,j)T_\kappa(t,\ell),\\
\Delta&=(\tau_t-\tau_s)(Y_j-Y_\ell)>0 .
\end{aligned}
$$

同高时仍有此式，$\Delta=0$。由[相同倾斜量的列公式](appendix-h-native-weight-canonicality.md#ou-native-weight-ray)，同高列除以各自的 $p_\ell$ 后相同。正表上只要取一个 $\Delta>0$ 的矩形，交叉比就区分所有有限增益。

沿增益趋于有限 $k\ge0$ 的任一序列，用上面的固定边缘紧性抽取收敛子列。交叉乘积等式逐个传到极限，指数因子仍有限正。任何零格都会与同行、同列各一个正格矛盾。因此极限逐格除以 $e^{-k\tau_sY_\ell}$ 后为正，二阶子式全为零，唯一缩放迫使极限为 $T_k$。

若增益趋于无穷，每个 $\Delta>0$ 的等式右边都趋零，因为表项至多为一。极限中没有可以严格节省的正格对，故[联合尾概率的刻画](#ou-raw-mean-minimum)确定所有合并同高列后的质量。同高列的比例也逐格传到极限，恰给出 $T_\infty$，包括某行分给某高度的质量为零时该处所有列都为零。这里说的是表的极限，不在无穷增益处用正缩放公式定义转移核。

每个子列都能再取到上述同一极限，故整列依 $\ell^1$ 收敛。乘上有界的 $\tau_s/D$ 再取边缘，也给出全局原始钟下的表与标记律在全变差下的相应收敛。极限表上仍有 $p_\ell>0$，每列归一后的平均时长仍严格为正。它等于 $\log 2$ 恰好要求该列的全部质量都落在 $s=1/2$ 行。乘以时长不改变零格，无须在零格上取条件律。

### 所有正增益下的尾部比较

固定有限正增益，写 $f_\ell(s)=T_\kappa(s,\ell)/p_\ell$。同高给出相同的条件时长律。若 $Y_\ell<Y_j$，则

$$
\begin{aligned}
m_\ell-m_j
={}&\sum_{\tau_s<\tau_t}(\tau_t-\tau_s)\\
&\quad\cdot\big(f_j(s)f_\ell(t)-f_\ell(s)f_j(t)\big)>0 .
\end{aligned}
$$

将 $m_\ell$ 乘以 $\sum_s f_j(s)=1$，将 $m_j$ 乘以 $\sum_s f_\ell(s)=1$，再把交换行号的项配对即得等式。时长有界，两个乘积和都绝对收敛，交叉乘积公式使每一对的贡献都严格为正。因此 $m_\ell=m_j$ 当且仅当 $Y_\ell=Y_j$。标记概率保持不变，即 $\rho_\kappa(\ell)=p_\ell$，恰在 $m_\ell=D$ 时成立，至多涉及一个高度。

对任一高度上尾 $E$（含或不含门槛均可），若 $0<p(E)<1$，则

$$
D p(E)-\sum_{j\in E}p_jm_j
=\sum_{j\in E,\ \ell\notin E}p_jp_\ell(m_\ell-m_j)>0.
$$

故 $\rho_\kappa(E)<p(E)$。空尾或全尾取等，零增益时所有尾都取等。即使两边均值都无穷，这个有限概率比较仍然有效。它用到了固定边流的缩放结构。[允许类混合随标记变化的尾部定理](appendix-h-native-mark-tails.md#ou-mark-tail-law)另在其准备条件下处理充分高的门槛。

### 均值的严格性与连续性

回到 $B<\infty$。写 $C_k=C(T_k)$、$\mathcal I_k=\mathcal I(T_k)$。对 $0<k<h<\infty$，两表不同，各自又是唯一极小表。把一张表代入另一张表的目标函数，得到

$$
k(C_k-C_h)<\mathcal I_h-\mathcal I_k<h(C_k-C_h).
$$

因此 $C_k>C_h$。若 $M<\infty$，还可把乘积表代入，得 $\mathcal I_k+kC_k<kDM$，故 $C_k<DM$。若 $M=\infty$，有限的 $C_k$ 已给出严格不等式。

令 $k_n\to k>0$，各增益有限正。由表的收敛和下半连续性，

$$
C_k\le\liminf_n C_{k_n},\qquad
\mathcal I_k\le\liminf_n\mathcal I_{k_n}.
$$

反方向，把 $T_k$ 代入第 $n$ 个极小化问题，

$$
k_n C_{k_n}\le k_n C_k+\mathcal I_k-\mathcal I_{k_n}.
$$

取上极限得 $\limsup_n k_n C_{k_n}\le kC_k$，因 $k>0$ 即得连续性。若 $k_n\to0$，由 $T_{k_n}\to T_0$ 及 Fatou 引理，$\liminf_n C_{k_n}\ge DM$。当 $M$ 有限时已有反向上界，无穷时这个下界本身就给出发散。无穷增益端已有 $H(r)/k$ 的误差界。除以 $D$，再用介值定理，便得到开头的精确开区间，两个端点都不在有限正增益处取得。

**为什么不能只用有限表的全变差收敛？** 设 $M=\infty$ 且 $B<\infty$，下节就有这样的准备。固定一个有限正增益。任取递增穷竭的非空有限行集 $I_n$，令 $d_n=\min_{s\in I_n}\tau_s>0$。取递增有限列集 $V_n$，包括某一枚举的前 $n$ 项，并使

$$
\sum_{\ell\in V_n}p_\ell Y_\ell\ge n/d_n .
$$

这由正项级数发散保证。把两个边缘分别限制后归一，所得有限表的代价至少为 $n$，因为归一化只会放大保留的列质量。平均时长至多为 $\log2$，所以相应时长加权均值至少为 $n/\log2$。尽管[补零的有限缩放表](appendix-h-native-weight-canonicality.md#ou-native-weight-limit)仍依全变差趋于 $T_\kappa$，这些均值却趋于无穷。

## 泊松准备与混合的分界 {#ou-raw-mean-poisson}

### 实际边流中有多短的指令

取 $\alpha=\beta=i+j+k$，对整数 $n\ge1$ 取

$$
q_n=\frac{n^2-1+2ni}{n^2+1}\in Q .
$$

分子范数平方为 $(n^2+1)^2$。此门固定 $\operatorname{span}(1,\alpha)$，在正交平面转过 $\pi/3$。因 $i$ 在正交平面上的投影范数平方为 $1-1/3=2/3$，由[平面分解](appendix-a-native-factor-halving.md#ou-factor-half-midpoints)，有

$$
\begin{aligned}
1-s_a(q_n)&=\tfrac12\cdot\tfrac23
\left(\frac{2n}{n^2+1}\right)^2,\\
0<\tau_{s_a(q_n)}&\le 2(1-s_a(q_n))\le\frac{8}{3n^2}.
\end{aligned}
$$

这里 $1-s_a(q_n)\le1/3$，门址合法，时长界来自在 $[s,1]$ 上积分 $1/t\le2$。最小分母 $d$ 整除 $n^2+1$，后者模三为一或二。所以 $d_0\le n^2+1$，重叠的分母整除 $12d^2$，$e(s)\le1$。由[原来的 $F$ 与 $c_C$](appendix-h-native-weight-canonicality.md#ou-native-weight-data)，$F(s)\ge1/27$，从这一个门址就得到

$$
\begin{aligned}
r\{\tau\le 8/(3n^2)\}
&\ge L(q_n,a)\\
&\ge\frac{(n^2+1)^{-6}}{27(400/3)Z}
\ge c n^{-12},
\end{aligned}
$$

其中 $c=2^{-6}/(27(400/3)Z)>0$。没有把不同 $n$ 的贡献叠加。对充分小的 $u>0$，取 $n=\lfloor(c/u)^{1/12}\rfloor$。这时 $c n^{-12}\ge u$，且 $n\ge(c/u)^{1/12}/2$，故

$$
Q_\tau(u)=O(u^{1/6})\qquad(u\downarrow0).
$$

特别地，每个正时长门槛以下都有正质量，而 $r\{\tau=0\}=0$。

### 每个固定中心

对实中心 $v$ 和有限宽度 $a>0$，按[逐出现项的泊松准备](appendix-a-native-factor-halving.md#ou-factor-half-product)取

$$
\begin{aligned}
b_\ell(v,a)&=\frac{a}{a^2+(v-\gamma_\ell)^2},\\
Z(v,a)&=\sum_\ell b_\ell(v,a),\\
p^{v,a}_\ell&=b_\ell(v,a)/Z(v,a).
\end{aligned}
$$

用[右闭计数式 (9) 与 (10)](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-premises)中的 $N_+(t)$，正高度至 $t$ 全计解析重数。该处用 $t-1,t+1$ 处的半权端点计数夹住它，主项移动一个单位只变 $O(\log t)$。因此

$$
\begin{aligned}
N_+(t)&=\frac{t}{2\pi}\left(\log\frac{t}{2\pi}-1\right)
+\frac78+O(\log t),\\
2(N_+(2t)-N_+(t))&=\frac{t\log t}{\pi}+O(t).
\end{aligned}
$$

第二行恰数 $t<Y\le2t$ 的出现项，因为共轭保持重数。对充分大的 $t=2^k$，这一带每项都有 $t/2\le|v-\gamma_\ell|\le3t$，且 $a\le t$，故

$$
\frac{a}{10t^2}\le b_\ell(v,a)\le\frac{4a}{t^2}.
$$

每个有界区间项数有限，各项有限正，高带总权为 $O((k+1)2^{-k})$，所以 $0<Z(v,a)<\infty$。对任一固定 $\beta\ge0$，这带对 $\mathbb E_{p^{v,a}}Y^\beta$ 的贡献夹在 $k2^{(\beta-1)k}$ 的两个正倍数之间。故恰在 $\beta<1$ 时收敛，特别是历元均值无穷。

另一方面，只要 $K=\mathbb E_p Y^{9/10}<\infty$，Markov 不等式给出

$$
Q_Y(1-u)\le (K/u)^{10/9}.
$$

因为超过右端的概率至多为 $u$，原子也适用。乘上时长分位数，在零附近至多为常数乘 $u^{1/6-10/9}=u^{-17/18}$，可积。离开零后，时长至多 $\log2$，高度分位数也有界。故 $B<\infty$。这是判断泊松准备的充分估计，开头的充要判据对任一逐项正准备都成立。

### 分别归一后再混合

取概率系数 $\lambda_n\ge0$、$\sum_n\lambda_n=1$，令

$$
p_\ell=\sum_n\lambda_n p^{v_n,a_n}_\ell .
$$

零系数项略去。由 Tonelli，总质量仍为一，每个标记质量严格为正，历元均值仍为无穷。对实中心与有限正宽度 $(v,a)$ 上的任一概率测度也一样。各 $b_\ell(v,a)$ 连续，归一化分母是有限正的可测和，故各 $p^{v,a}_\ell$ 可测。由 Tonelli，混合的历元均值就是各分量无穷均值的积分。以下每次都把**混合后的 $p$** 送入缩放。各分量的共用权可以不同，不能把分量均值的加权和当作这里的公式。

有限混合仍有有限的 $9/10$ 阶矩，故所有有限正增益下的原始钟均值都有限。下面两例都取 $n\ge1$、$\lambda_n=2^{-n}$、$a_n=1$。

**有界中心给出有限均值。** 取 $v_n=1/n$。上面的高带上界对 $0\le v\le1$ 一致成立，有界首段每项至多为一。固定一个出现项 $\ell_*$，则

$$
Z(v,1)\ge \frac{1}{1+(1+Y_{\ell_*})^2}>0.
$$

故各分量的 $9/10$ 阶矩有共同上界，由 Tonelli 混合后仍有限。

**移向高零点的中心可以给出无穷均值。** 对每个 $n$ 先选 $\delta_n>0$ 使

$$
r\{\tau<\delta_n\}\le\lambda_n/4 .
$$

这是因为当门槛降到零时，这些集合递减到空集。取中心 $v$ 为一个正零点高度，至少一个出现项给 $Z(v,1)$ 贡献一。当 $Y_\ell<v/2$ 时，$|v-\gamma_\ell|\ge v/2$，故

$$
p^{v,1}\{Y<v/2\}
\le \frac{8N_+(v/2)}{v^2}
=O(\log v/v).
$$

可逐个选严格递增的正零点高度 $v_n$，使这个概率至多为 $1/2$ 且 $\delta_n v_n\lambda_n/8\ge n$，因为正高度无界。混合后 $p\{Y\ge v_n/2\}\ge\lambda_n/2$。无论怎样配对，至多有 $\lambda_n/4$ 的质量能放在 $\tau<\delta_n$ 处。因此对同一张任意可行表 $X$，每个 $n$ 都有

$$
\begin{aligned}
X\{\tau\ge\delta_n,Y\ge v_n/2\}&\ge\lambda_n/4,\\
C(X)&\ge\delta_n v_n\lambda_n/8\ge n .
\end{aligned}
$$

这些下界逐个使用，无须假定各尾互不相交。取 $X=T_\infty$ 即得 $B=\infty$。

## 高度平方后，原来的倾斜还够吗 {#ou-raw-mean-second}

对同一组边缘的任一表 $X$，写

$$
\begin{aligned}
C_2(X)&=\sum_{s,\ell}\tau_sY_\ell^2X(s,\ell),\\
H_X(x,y)&=X\{\tau>x,Y>y\},\\
g(x,y)&=[b(y)-F_\tau(x)]_+ ,
\end{aligned}
$$

其中 $[z]_+=\max(z,0)$。由[反向配对](#ou-raw-mean-minimum)，$H_X\ge g=H_{T_\infty}$。把高度方向的面积元换成 $2y\,dy$，由 $Y_\ell^2=\int_0^{Y_\ell}2y\,dy$ 和 Tonelli 定理，

$$
\begin{aligned}
C_2(X)&=\int_0^{\log 2}\!\int_0^\infty
  2y H_X(x,y)\,dy\,dx\\
&\ge C_2(T_\infty)=B^{(2)}>0,\\
D\,\mathbb E_{\rho_\kappa}Y^2&=C_2(T_\kappa).
\end{aligned}
$$

平方保持正高度的严格次序与并列。四格搬移的节省量只需把 $Y_j-Y_\ell$ 换成 $Y_j^2-Y_\ell^2$。故最低代价有限时，取等的仍恰是反向配对在同高列间保持边缘的全部拆分。正表总能严格减少某四格的贡献，因而不能达到这个有限的最低代价。若 $B^{(2)}=\infty$，所有表代价都无穷，逐门槛取等的条件仍是原来的条件。

### 两道门槛之间的余量

只剩下证明 $B^{(2)}<\infty$ 时 $C_2(T_\kappa)<\infty$。极小化中的代价是 $C$，直接换成 $C_2$ 会改变核。固定 $0<\kappa<\infty$，写 $T=T_\kappa$。对 $x,y>0$，取

$$
\begin{aligned}
H&=H_T(x,y),\\
J&=T\{\tau\le x/2,Y\le y/2\},\\
E&=[H-g(x/2,y/2)]_+ .
\end{aligned}
$$

降到一半门槛后，$H_T(x/2,y/2)-J=b(y/2)-F_\tau(x/2)$。因 $H\le H_T(x/2,y/2)$，超出反向配对在低门槛处分配的那部分满足 $E\le\min(H,J)$。因此只需估计一对相隔的矩形。

从 $H,J$ 所在区域各取一格，两行时长相差大于 $x/2$，两列高度相差大于 $y/2$。对这些格对求和，用[原核的交叉乘积式](#ou-raw-mean-gain)交换两列，得到

$$
\begin{aligned}
HJ&\le e^{-\kappa xy/4}
   T\{\tau>x,Y\le y/2\}\\
  &\qquad\cdot T\{\tau\le x/2,Y>y\}\\
  &\le e^{-\kappa xy/4}.
\end{aligned}
$$

交换给出新两块中格对的一一对应，各项非负，故可用 Tonelli 分成两个和。两块质量各至多为一。若 $H$ 或 $J$ 为零，$E$ 就是零。一般由 $E^2\le HJ$ 和 $E\le J$ 得

$$
E\le\min\big(e^{-\kappa xy/8},F_\tau(x/2)\big).
$$

短时长这一项使我们能积到 $x=0$。由[合法边的时长下界](appendix-h-native-mark-tails.md#ou-mark-duration-moment)，$\tau>1/(6h^2)$，其中 $h=h(Gq)$ 是起点的有理高度。用[有符号点的逐层计数](appendix-h-native-mark-tails.md#ou-mark-tail-lines)与 $\mu(q)=h^{-6}/Z$，得

$$
\begin{aligned}
\mathbb E_\mu h^{5/2}
&=\frac{24}{Z}\sum_h h^{-3/2}\prod_{b\mid h}(1+1/b)\\
&\le\frac{24}{Z}\sum_k k^{-3/2}\sum_d d^{-5/2}<\infty .
\end{aligned}
$$

乘积取素因子，和取正奇数。展开乘积，将无平方因子的约数放宽到全部约数 $d$，再写 $h=kd$ 即得。因 $L$ 的起点律为 $\mu$，对 $\tau\le x/2$ 有 $1<(3x)^{5/4}h^{5/2}$，故 $F_\tau(x/2)\le A x^{5/4}$，其中 $A=3^{5/4}\mathbb E_\mu h^{5/2}$。

将时长概率界取 $9/10$ 次方，指数界取 $1/10$ 次方，再相乘，便有

$$
\begin{aligned}
E&\le A^{9/10}x^{9/8}e^{-\kappa xy/80},\\
\int_0^\infty 2yE\,dy
&\le 2A^{9/10}(80/\kappa)^2 x^{-7/8}.
\end{aligned}
$$

第二行用 $\int_0^\infty t e^{-t}\,dt=1$，右端在 $(0,\log 2]$ 上可积。另一方面，$g(x/2,y/2)$ 对 $2y\,dy\,dx$ 的积分至多为 $8B^{(2)}$，因为两个变量各减半后时长积分只到 $(\log 2)/2$。合并 $H\le g(x/2,y/2)+E$ 即证充分性。全程无须对 $p$ 预加矩条件。

### 为什么泊松准备全都落在二阶矩无穷的一侧

同一[时长倒数估计](appendix-h-native-mark-tails.md#ou-mark-duration-moment)只用合法边的几何与起点律 $\mu$ 就给出 $\mathbb E_r(1/\tau)\le45/4$。对任一可行表 $X$，将 $Y$ 写成 $\sqrt{\tau}Y$ 与 $1/\sqrt{\tau}$ 的乘积，在有限格集上用 Cauchy–Schwarz 不等式，再单调穷竭全表，得到

$$
M^2\le C_2(X)\,\mathbb E_r(1/\tau)\le(45/4)C_2(X).
$$

取 $X=T_\infty$ 即知，$B^{(2)}$ 有限必有 $M$ 有限，进而 $B\le DM<\infty$。每个[固定泊松准备及其分别归一后的任一概率混合](#ou-raw-mean-poisson)都有 $M=\infty$，所以全都给出无穷的原始钟二阶矩。它们的原始钟均值是否有限仍由 $B$ 判定，包括上面均值一有限、一无穷的两种可数混合。

有限二阶矩也能在同一原生边流上实现。枚举全部出现项 $\ell_n$，$n\ge1$，把 $2^{-n}/(1+Y_{\ell_n}^2)$ 归一。总权有限正，逐项正，归一前的二阶矩至多为一。因 $\tau\le\log 2$，每张可行表都有 $C_2(X)\le(\log 2)\mathbb E_p Y^2<\infty$。

## 独立读数的误差 {#ou-raw-mean-sampling}

固定 $L,p,\kappa$，假定给出**同一全局平稳悬挂的独立副本**，各读一次绝对高度 $Y^{(i)}$。它们独立同分布，标记律为 $\rho_\kappa$。下文期望与概率均按此抽样，记

$$
R=R_\kappa,\qquad \bar Y_N=\frac1N\sum_{i=1}^N Y^{(i)} .
$$

[用完整时长的倒数恢复历元律](appendix-h-native-mark-tails.md#ou-mark-duration-recovery)需要标记与时长的联合分布。那里[有界读数的抽样误差界](appendix-h-native-mark-tails.md#ou-mark-duration-risk)针对历元期望，不能直接代入无界的 $Y$。这里要读的正是按时长加权后的均值，样本无需再加权。

**有限均值。** 若 $B<\infty$，则 $\mathbb E\bar Y_N=R$。对每个整数 $N\ge1$，

$$
\mathbb E(\bar Y_N-R)^2=
\begin{cases}
(\mathbb E Y^2-R^2)/N,& B^{(2)}<\infty,\\
\infty,& B^{(2)}=\infty .
\end{cases}
$$

第一行用上述独立副本的方差恒等式，中心化后不同副本的交叉项期望为零。因每个出现项的 $\rho_\kappa$ 质量都正，至少两个不同高度有正概率，故方差严格为正。第二行在 $Y^{(1)}>2NR$ 上有 $\bar Y_N-R\ge Y^{(1)}/(2N)$，去掉有界的首段仍留下无穷二阶矩。特别地，每个固定泊松准备和每个有限混合的普通样本均值都无偏，均方误差却在每个有限 $N$ 都无穷。

沿同一无限独立序列取前 $N$ 项。因 $\mathbb E|Y|=R<\infty$，独立同分布可积变量的强大数律给出 $\bar Y_N\to R$ 几乎必然成立。见 Terence Tao 的讲义 [275A, Notes 3: The weak and strong law of large numbers](https://terrytao.wordpress.com/2015/10/23/275a-notes-3-the-weak-and-strong-law-of-large-numbers/)（2015，定理 4(ii)，证明见引理 22 后、习题 23 前）。又因 $0\le\min(\bar Y_N,R)\le R$，支配收敛给出

$$
\mathbb E|\bar Y_N-R|
=2R-2\mathbb E\min(\bar Y_N,R)\longrightarrow0 .
$$

由 Markov 不等式也依概率收敛。

**无穷均值。** 若 $B=\infty$，每个有限样本的均值都是有限数，期望却为无穷，$R$ 已非有限的估计目标。对任一有限实数 $u$，$\mathbb E(\bar Y_N-u)^2=\infty$，否则由 Cauchy–Schwarz 不等式可知 $\bar Y_N$ 可积。对每个正整数 $m$，将强大数律用于 $\min(Y,m)$。在这些概率一事件的可数交上，$\liminf_N\bar Y_N\ge\mathbb E\min(Y,m)$ 对所有 $m$ 成立。让 $m\to\infty$，由单调收敛得 $\bar Y_N\to\infty$ 几乎必然成立，因而超过任一固定有限门槛的概率趋于一。

每个 $N$ 另取一批内部独立的副本，样本均值的分布与取前 $N$ 项时相同，故上述逐批误差、$L^1$ 和概率结论在各自条件下照旧。几乎必然的论证用的是同一序列。沿一条保留标记的路径反复读数，均值始终是同一个有限的 $Y_\ell$。在有限均值情形，它以正概率偏离 $R$ 一段固定距离，因为至少有一个正概率高度与 $R$ 不同。

### 让读数上限随样本量增加

仍用原来的副本。对预先选定的有限 $t>0$，把每个读数换成 $U_t=\min(Y,t)$，记其样本均值为 $\bar U_{N,t}$。超过上限的质量全部保留在 $t$，故

$$
R_t^*=\mathbb E U_t
=\frac1D\sum_{s,\ell}\tau_s T_\kappa(s,\ell)\min(Y_\ell,t).
$$

若 $R<\infty$，相对于 $R$ 的偏差是 $-d_t$，其中 $d_t=R-R_t^*=\mathbb E[(Y-t)_+]>0$，因为任一有限上限之上都有正质量。把误差拆成均值为零的抽样项与常数偏差，得

$$
\mathbb E(\bar U_{N,t}-R)^2
=\frac{\mathbb E U_t^2-(R_t^*)^2}{N}+d_t^2.
$$

有界区间只有有限项，故存在最小高度。若 $t$ 不超过它，所有读数都变成 $t$，方差项为零。若 $t$ 超过它，最小高度与上限 $t$ 都有正概率，方差项严格为正。

当 $R<\infty$ 时，取确定的 $t_N\to\infty$，满足 $t_N\le cN$，其中 $c>0$ 固定。逐项有 $U_{t_N}^2/N\to0$ 且 $U_{t_N}^2/N\le cY$，又有 $0\le(Y-t_N)_+\le Y$。两次支配收敛给出对原均值 $R$ 的均方误差趋于零，即使 $\mathbb E Y^2=\infty$ 也成立。由 Cauchy–Schwarz 和 Markov 不等式也得 $L^1$ 与概率收敛。

沿同一独立序列，几乎必然收敛只需 $t_N\to\infty$。对每个固定正整数 $m$，最终有 $\bar U_{N,m}\le\bar U_{N,t_N}\le\bar Y_N$。各 $U_m$ 有界，故可在同一个概率一事件上对所有 $m$ 用强大数律，得到

$$
\liminf_N\bar U_{N,t_N}\ge R_m^*\quad(m\ge1).
$$

再令 $m\to\infty$，由单调收敛有 $R_m^*\uparrow R$。当 $R<\infty$ 时，普通均值的极限 $R$ 也给出上极限的界。当 $R=\infty$ 时，单凭这个下界就知截顶样本均值几乎必然趋于无穷。

**为什么精度依赖准备？** 固定增益、$N$、误差门槛 $z>0$ 和 $0<\eta<1$。在两个分别归一的泊松准备的混合中，就能让两种样本均值都以大于 $1-\eta$ 的概率低估 $R$ 超过 $z$。固定第一份 $p_0$，取有限 $A$ 使 $p_0\{Y>A\}<\eta/(2N)$。以权重 $0<\lambda<\eta/(2N)$ 混入 $p^{v,1}$。对混合后的 $p$，[上尾比较](#ou-raw-mean-gain)给出 $\rho_\kappa\{Y>A\}\le p\{Y>A\}<\eta/N$，故由并集界，所有读数都不超过 $A$ 的概率大于 $1-\eta$。

另一方面，取 $\delta>0$ 使 $r\{\tau<\delta\}\le\lambda/4$。如[移向高零点的构造](#ou-raw-mean-poisson)，取充分高的正零点为中心 $v$，就有 $p\{Y\ge v/2\}\ge\lambda/2$，从而

$$
\infty>R\ge\delta v\lambda/(8D)>A+z .
$$

有限性来自有限混合，末个不等式只须把 $v$ 选得够大。即使把读数截顶，上述事件上的样本均值也至多为 $A$。

## 从均值能辨认什么 {#ou-raw-mean-reading}

给定 $L,p$ 且 $B<\infty$，区间内一个准确的系综均值恰好对应一个有限正增益。若 $B=\infty$，均值无法区分增益，尽管交叉比仍能区分表。

**只在开区间内反演。** 设 $B<\infty$，记均值曲线的反函数为 $\mathcal G$。对样本均值 $Z_N$，只有 $B/D<Z_N<M$ 时才报告 $\mathcal G(Z_N)$，等于端点也没有对应的有限正增益。

实际的最小高度 $y_*$ 满足 $y_*<B/D$，因为 $T_\infty$ 仍有正质量在更高处，且时长处处正。每个有限 $N$ 都有正概率全读到 $y_*$，普通均值和截顶均值都会低于区间。若 $M<\infty$，还有正概率全读到同一个超过 $M$ 的高度，普通均值便高于区间。若 $M=\infty$，有限样本无法触及上端点。更一般地，每个可能的有限高度序列在各有限正增益下都有正概率。同一序列不能同时给出两个不同的正确答案。因此即使 $L,p$ 已知，也没有仅凭这些读数对每个增益都几乎必然答对的有限样本规则。

固定真实增益 $\kappa$，任取 $0<a<\kappa<b<\infty$。由严格递减性，

$$
\Delta_*=\min(R_a-R_\kappa,R_\kappa-R_b)>0 .
$$

只要 $|Z_N-R_\kappa|<\Delta_*$，反演就有定义且 $a<\mathcal G(Z_N)<b$。故未能报告区间 $(a,b)$ 内增益的概率至多为 $\Pr\{|Z_N-R_\kappa|\ge\Delta_*\}$，均方误差有限时再由 Markov 不等式界为 $\mathbb E(Z_N-R_\kappa)^2/\Delta_*^2$。这个间隔依赖真实增益和准备。

取普通均值或上面 $t_N\to\infty$、$t_N\le cN$ 的截顶均值，失败概率逐点趋零。沿同一独立序列，在读数均值收敛的概率一事件上，反演最终有定义且趋于 $\kappa$，因为 $a,b$ 可以任意逼近它。这没有给出增益的均方误差界。

若 $p$ 未知，即使固定增益，也可在同高的正负出现项之间重新分配正质量并保持总量。由同高列的比例公式，相应地按新比例拆分这些列，只改变列因子就给出新边缘的唯一缩放，故平均绝对高度不变。

**未知准备时，增益也会有歧义。** 枚举所有出现项 $\ell_n$，将 $2^{-n}/(1+Y_{\ell_n})$ 归一，$n\ge1$。分母有限正，且归一前的一阶矩至多为一，所以这份逐项正的 $p$ 有 $M<\infty$。选 $Y_j>M$，以小比例 $0<\epsilon<1$ 混入该项的点质量，得到 $p'=(1-\epsilon)p+\epsilon\delta_j$。新准备仍逐项正，历元均值 $M'>M$。把 $T_\infty$ 与 $r\otimes\delta_j$ 按同样比例混合，就得到新边缘的一张可行表。因此新最低代价满足

$$
B'/D\le (1-\epsilon)B/D+\epsilon Y_j<M ,
$$

末个不等式由 $B/D<M$ 和充分小的 $\epsilon$ 保证。以 $R'_k$ 表示新准备的原始钟均值。因 $R'_k\to M'>M$ 当 $k\downarrow0$，可取 $h>0$ 使 $R'_h>M$。任取

$$
\max(B'/D,R_h)<z<M .
$$

由两条均值曲线的值域与严格单调性，读数 $z$ 在原准备下对应小于 $h$ 的增益，在新准备下对应大于 $h$ 的增益。

这里的辨认以固定边流的规范缩放和全局平稳系综为前提。独立副本是额外的观测假设。结论不推广到只规定起点与标记边缘的全部平稳耦合，也没有从物理原理选定边流、准备、增益或主作用量。[四问总账](README.md#sec-ou-0-1)仍是 $4/4$ 项有 `MODEL` 内见证，$0/4$ 项由同一主联络无事后拟合地完整推出。
