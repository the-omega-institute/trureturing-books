# G.8.3 从总体记录标定原生钟的增益与权重

考虑[完整原生轨道的原始钟历史](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification)。每条路径保持一个谱标记。以下实验使用独立制备路径的时长联合律，辨认共同增益及合法门址的相对权重。

若同一完整 Poisson 制备的宽度和中心也未知，[总体律的等价分类](#ou-population-unknown-preparation)仍能确定增益、宽度、中心的平方及相对权重。中心反号和共同权重尺度不可见；在预声明紧盒内，有限但尚未求值的前缀长度足够。先证明已知制备的显式长度结论，再处理未知制备，保留两者不同的前提。

## 从钟历史辨认持续标记 {#ou-population-mark-clock-histories}

**有限合法记录永不确定标记。** 每个有限支持标记下，每条原合法边的概率严格正。因此任一有限合法记录在每个支持标记下都有正似然，后验 $\pi_n(\lambda)>0$。至少两个支持标记时，这否定“每条有限精确射线／原始钟记录唯一确定其持久纵坐标”这一断言。即使观察者按已经读到的历史选择停止，只要停在有限前缀，同一前缀在其他标记下也有正概率且触发相同停止决定。给定初始射线的可数个有限停止前缀遂不能给出零错误的标记证书。这个结论允许单步条件分布彼此不同；分布可辨识不等于有限随机实现已辨认。

**精确条件总体律识别有效标记。** 在非例外轨道选择两个不同时长 $t_1,t_2$，置 $b_j=c_O(t_j)w(e^{-t_j})$。若已知某一固定标记的精确条件时长概率 $f_j=f_{O,z}(t_j)$，则

$$
z=\frac{\log(f_1b_2/(f_2b_1))}{t_2-t_1}.
$$

这是原有限指数族概率比的反演。用单地址概率时去掉 $c_O$，用后继射线概率时采用相应地址重数。已知 $\kappa$ 后再除以它得到 $\lambda$。先对不同路径的隐藏标记混合而成的总体行，不等于某条路径的条件行，也不分配该路径的实际标记。在 $\mathcal E$ 上全部未来律均与标记无关，精确总体律也无法区分它们。

**无限原始钟几乎必然识别。** 在一个固定非例外轨道上，记

$$
m_O(z)=\sum_{t\in T_O}t f_{O,z}(t)=-\frac{d}{dz}\log D_O(z).
$$

对有限和直接微分得 $m_O'(z)=-\operatorname{Var}_{O,z}(\tau)<0$。所以 $m_O$ 连续且严格递减。前述共轭对称证明给出：给定全部过去及标记，下一时长总有相同的 $f_{O,z}$ 律。迭代条件概率即证明条件独立同分布，适用于任一初始点，而不需要轨道图不可约或返回某点。

为写清极限步骤，取有界独立中心变量 $Z_j=\tau_j-m_O(z)$。独立与零均值给出

$$
\mathbb E\left(\sum_{j=1}^n Z_j\right)^4
=n\mathbb EZ_1^4+3n(n-1)(\mathbb EZ_1^2)^2=O(n^2).
$$

对每个固定 $\varepsilon>0$，四阶 Markov 不等式使 $\sum_n\Pr(|S_n/n-m_O(z)|>\varepsilon)<\infty$。这些事件从任意 $N$ 起发生一次的概率至多为对应尾和，令 $N\to\infty$ 得它们不会无穷次发生。再同时取可数个正有理 $\varepsilon$，得到

$$
S_n/n\longrightarrow m_O(z)\quad\text{几乎必然}.
$$

严格单调性恢复唯一 $z$，已知增益时恢复同一个持久 $\lambda$。这个证明逐个适用于每个有限支持标记；按原可数先验求和仍有概率一。不同标记的无限历史律因其不同的均值极限而互相奇异，尽管全部有限历史律有共同支撑。它不声称每条合法无限词都恢复标记。例如在非例外轨道选一条合法边并交替执行该门及其逆：此无限词在每个有限前缀都有正似然，却是每个标记下的零概率事件。每条所选地址的概率小于一，重复前缀的概率因而趋零；其每步固定时长不能代表一般样本。

原准备中的例外不能在取极限时抹掉。Hurwitz 轨道有 24 个有理单位点、最小高度一，故其原质量为 $24/Z$。在此事件上任意长历史均与标记独立，后验始终是 $p$。所以完整有理高度准备下，几乎必然恢复标记的无条件断言为假；上述几乎必然识别结论的适用部分是其质量为 $1-24/Z$ 的补集。另外指定的实 Haar 准备使有限集 $\mathcal E$ 为零测，因而有相应几乎必然恢复。固定轨道的 $\min T_O>0$，无限指令历史也必消耗无界原始总时长；没有有限物理时间内无限观察的推论。

**有限时间与稳定性的范围。** 令 $t_*=\min T_O$，$\Delta>0$ 为它到下一时长的间隙，并置

$$
B_t=c_O(t)w(e^{-t}),\qquad C_O=\frac{\sum_{t>t_*}B_t}{B_{t_*}}.
$$

从原归一量可得 $\epsilon_z:=\Pr_z(\tau>t_*)\le C_O e^{-z\Delta}$。在每个状态的最短时长地址上条件抽样，全部地址有同一权重，所以条件选择均匀且与 $z$ 无关。将原路径与这一极限选择逐步耦合，长为 $n$ 的完整地址／射线路径律的总变差距离至多为 $n\epsilon_z$。两个标记的路径律因而相距至多 $n(\epsilon_z+\epsilon_{z'})$。完整实际零点支持无界，因此任意固定 $n$ 都有两个不同的高标记任意接近，等先验二元检验的最佳成功率 $(1+\mathrm{TV})/2$ 任意接近 $1/2$。不存在覆盖所有标记、具有统一非零检验优势的固定有限样本数。固定原始钟预算 $T$ 内，至多记录 $\lfloor T/t_*\rfloor+1$ 条已完成或跨过预算的指令，预算停止记录是这一有限前缀的函数，同一障碍因而也排除全谱统一的有限原始钟预算；这里的极限选择只用于比较，没有替换任何有限标记的原过程。

若声明一个紧参数区间 $I\subset(0,\infty)$，则连续正方差给出 $c_I=\min_{z\in I}\operatorname{Var}_{O,z}(\tau)>0$。令 $R=\max T_O-\min T_O$。由 $(\tau-\min T_O)(\max T_O-\tau)\ge0$ 取期望，得 $\operatorname{Var}(\tau)\le(m_O(z)-\min T_O)(\max T_O-m_O(z))\le R^2/4$，条件独立性因此对每个 $\varepsilon>0$ 给出

$$
\Pr_z\big(|S_n/n-m_O(z)|\ge\varepsilon\big)
\le\frac{R^2}{4n\varepsilon^2}.
$$

若另假定每条时长报告误差至多为 $\delta$，样本均值误差只增至 $\varepsilon+\delta$。先将报告均值投影至区间 $m_O(I)$ 再反演，均值定理给出 $z$ 误差至多 $(\varepsilon+\delta)/c_I$，$\lambda$ 误差再除以已知 $\kappa$。这些界要求真实 $z\in I$、相对权重已标定及已声明的时长误差合同。它们不控制守卫边界附近的带噪射线重建；$z\to\infty$ 时方差趋零，上述反演常数没有全谱统一下界。

## 联合标定增益与门权重 {#ou-population-calibrating-gain-and-weights}

**准备、核与读数。** `MODEL` 固定已知的非例外完整有限原生 $G$ 轨道 $O$，其合法时长有 $m\ge2$ 个不同值，且增益 $\kappa>0$。令 $N=2m-2$，保留每条独立制备路径的前 $N$ 次指令完成记录。每条路径从一个已知射线的指令历元独立开始，初始射线的选取与标记独立。用当前射线的单位提升 $q$ 和原双侧门 $g_\alpha$，保留全部 64 地址及严格守卫 $0<u_\alpha(q)=q\cdot g_\alpha q<1$，每个合法地址的原时长为 $\tau_\alpha(q)=-\log u_\alpha(q)$。在轨道所取重叠处要求 $0<w(u)<\infty$。每条路径只抽一次隐藏标记 $\Lambda$，此后一直保留。固定且已知的 Poisson 宽度 $a>0$ 与中心 $u_0\in\mathbb R$ 给出

$$
p_\lambda=\Pr(\Lambda=\lambda)
=\frac{a m_\lambda}{Z_a(u_0)}
\left[\frac1{a^2+(u_0-\lambda)^2}+\frac1{a^2+(u_0+\lambda)^2}\right].
$$

这里 $\lambda$ 遍历全部不同正零点纵坐标，$m_\lambda$ 是重数，$Z_a(u_0)$ 是[原有符号全谱准备](ch03-s04-poisson-preparations-and-clock-readouts.md)的归一量。两种符号和全部重数已合并，$\sum_\lambda p_\lambda=1$；无限多个不同有限正标记各有正质量。经典 RH 的冻结定理 [@thm-ou-ch03-imported-rh] 给出这些零点的临界线位置。以下概率论证使用已指定的完整共同律 $p$，不从 RH 推出抽样或时钟标定。

记 $T_O=\{t_1<\cdots<t_m\}$，$c_j=c_O(t_j)$ 为原合法地址数，并置

$$
b_j=c_jw(e^{-t_j})\quad(1\le j\le m),\qquad
r_j=b_j/b_1,\quad d_j=t_j-t_1\quad(2\le j\le m).
$$

共轭 $\alpha\mapsto h\alpha h^{-1}$ 保持原字母表并将 $q$ 处的重叠直方图送到 $hq$ 处，所以 $c_j$ 不依赖轨道中的当前点。保留原核

$$
K_z(q,\alpha)=\frac{w(u_\alpha(q))e^{-z\tau_\alpha(q)}}{D_O(z)},\qquad
D_O(z)=\sum_{j=1}^m b_je^{-zt_j},\qquad z=\kappa\lambda.
$$

在给定标记与全部过去时，下一时长的概率总是 $f_z(t_j)=b_je^{-zt_j}/D_O(z)$。迭代条件概率得到条件独立同分布，射线本身则不必独立。这正是[持久核的直方图论证](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail)，没有更换动力学或刷新标记。

记录每次完成的精确原始时长，统一停在第 $N$ 次完成；不丢弃任何路径、地址类别或完成事件，也不按观测值筛选。原始总时长至多为 $Nt_m$。在[源保持的完整射线合同](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction)下，每条合法指令都改变射线，完整后继射线及每次跳跃的精确时刻同样给出这些时长。端点快照、隐藏中间跳跃、未知时钟比例或随机时刻的平稳／Palm 起始均不属于此合同。

**精确等价与有限矩。** 该协议的时长总体律为

$$
Q_N(j_1,\ldots,j_N)
=\sum_\lambda p_\lambda\prod_{h=1}^N f_{\kappa\lambda}(t_{j_h}).
$$

我们证明，对于任意两组允许的 $(\kappa,w)$ 和 $(\kappa',w')$，

$$
Q_N=Q_N'\quad\Longleftrightarrow\quad
\kappa'=\kappa,\qquad
w'(e^{-t_j})=Cw(e^{-t_j})\ (1\le j\le m),\quad C>0.
$$

因此同一结论也适用于保留地址或完整射线的更丰富记录。轨道未取到的重叠处的权重任意改变，均不可见。

令最短时长的条件概率为

$$
x(\lambda)=f_{\kappa\lambda}(t_1)
=\left(1+\sum_{j=2}^m r_je^{-\kappa d_j\lambda}\right)^{-1}.
$$

因 $r_j,d_j,\kappa>0$，$x'(\lambda)=\kappa x(\lambda)^2\sum_{j=2}^m r_jd_je^{-\kappa d_j\lambda}>0$，故 $x$ 在实轴上严格递增且取值于 $(0,1)$。从 $Q_N$ 的边缘可读出

$$
M_h=\Pr(\tau_1=\cdots=\tau_h=t_1)
=\sum_\lambda p_\lambda x(\lambda)^h,\qquad 1\le h\le N.
$$

持久性使这里出现同一个 $x(\lambda)$ 的幂；逐步重抽标记会得到另一个公式。每个被积函数都在 $[0,1]$，故全谱混合绝对收敛，无需 $\mathbb E\Lambda$ 或任何正阶谱矩。[原 Poisson 律的尾估计](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation)给出一阶矩发散，也不影响以下论证。

**指数和的零点界。** 以加撇记号表示第二组参数的相应权重比，用 $y(\lambda)$ 表示其最短时长概率，并令

$$
H(\lambda)=\sum_{j=2}^m r_je^{-\kappa d_j\lambda}
-\sum_{j=2}^m r'_je^{-\kappa'd_j\lambda}.
$$

合并同指数项并删去零系数后，若 $H$ 不恒为零，它有 $L\le2m-2$ 个不同实指数项，至多 $L-1$ 个不同实零点。证明按 $L$ 归纳：一个非零指数项没有零点；除以一个处处正的指数函数后出现非零常数项，求导剩下恰好 $L-1$ 个不同指数项。若原函数有 $L$ 个不同零点，Rolle 定理会给出至少 $L-1$ 个导数零点，与归纳上界 $L-2$ 矛盾。这也排除了无限多个不同零点。

**有界多项式分隔。** 设 $H$ 不恒为零。在 $\lambda>0$ 内，列出 $x-y$ 真正变号的零点 $\ell_1<\cdots<\ell_k$。因 $x-y=-xyH$，有 $k\le2m-3$；仅相切而不变号的零点不列入。令 $s_i=x(\ell_i)=y(\ell_i)$。两函数都严格递增，故 $s_1<\cdots<s_k$。取多项式 $P$ 满足

$$
P'(s)=\varepsilon\prod_{i=1}^k(s-s_i),\qquad \varepsilon\in\{1,-1\},
\qquad \deg P=k+1\le N.
$$

若 $k=0$，空乘积取一。对任意相邻交点之间的 $\lambda$，$x(\lambda)$、$y(\lambda)$ 同在相应的 $(s_i,s_{i+1})$ 中；第一个交点之前、最后一个之后也有相应的单侧不等式。因此连接 $x(\lambda)$ 与 $y(\lambda)$ 的区间内部不含任何 $s_i$，$P'$ 在其上符号固定。由 $P(x)-P(y)=\int_y^xP'(s)\,ds$，该差的符号是 $x-y$ 的符号乘上该区间内 $P'$ 的符号。越过一个真变号交点，两者同时变号；越过相切零点，两者均不变号。选择一次整体符号 $\varepsilon$ 后，遂在每个正 $\lambda$ 上有 $P(x(\lambda))-P(y(\lambda))\ge0$，且只要 $x(\lambda)\ne y(\lambda)$ 就严格大于零。

若 $Q_N=Q_N'$，则 $M_h=M_h'$，$1\le h\le N$。常数矩也相同，均为一，故 $P$ 的次数界给出

$$
\sum_\lambda p_\lambda\bigl[P(x(\lambda))-P(y(\lambda))\bigr]=0.
$$

多项式在 $[0,1]$ 上有界，所以上式的有限线性组合与无限混合可以交换。若 $H$ 不恒为零，它的有限个零点不能包含无限正质量支撑的全部标记。至少一项严格正，其余非负，与和为零矛盾。必有 $H\equiv0$。这里无限支撑和两组参数使用同一个已知 $p$ 都是必要的证明前提；没有用有限谱截断替代它们。

**恢复参数与逆向验证。** 有限个不同实指数函数线性无关：按指数从小到大排列，将恒等式除以衰减最慢的项，令 $\lambda\to\infty$ 得其系数为零，再逐项重复。因两边原系数均严格正，$H\equiv0$ 迫使指数集合 $\{\kappa d_j:j\ge2\}$ 与 $\{\kappa'd_j:j\ge2\}$ 相同。比较最小指数 $\kappa d_2=\kappa'd_2$ 得 $\kappa=\kappa'$，再由线性无关得每个 $r_j=r_j'$。因此 $b_j'=Cb_j$，已知且非零的地址重数 $c_j$ 给出所述权重比例。反过来，同增益及共同权重倍数在每个原核的分子、分母中抵消，逐个标记的完整地址路径律不变，混合后的任意长度记录律也不变。这证明等价的两个方向，而非仅证明最短时长统计量能分辨某些参数。

完整 Pell 轨道 $q=(1+2j+2k)/3$ 的[八种重叠及原地址重数](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation)给出 $m=8$，所以每条路径的前 14 次完成足够。这里未证明该界最小。

**边界与数据的含义。** 在常时长例外轨道 $m=1$ 上，全部合法地址等权，增益完全不可见。$\kappa=0$ 也使核与标记无关，但总体行 $b_j/\sum_i b_i$ 仍确定轨道内的权重比；本结论要求严格正增益。零权重会删除支撑，非有限权重可能破坏核的定义，均未获准。未知或改变的先验、选择性保留以及带隐藏年龄的起始不满足上述共同混合公式，不能套用此结论。原零点的符号和同一绝对纵坐标内的出现标签始终不可识别。

任意有限组实际路径记录，在每组允许参数下都有严格正似然。参数无关、按已见历史决定且几乎必然有限的停止，也只选择这些共同支撑中的有限前缀。因此两组参数的有限数据律相互绝对连续，不可能存在对每组参数都零错误的精确参数证书。精确 $Q_N$ 的可辨识性不提供有限样本的精确辨认，也不提供无约束参数域上的统一逆稳定性、噪声误差界或有效精度证书。前述大有效标记的饱和界仍适用。制备、每次完成的可见性和原始时长单位仍是独立的 `MODEL` 前提；这个书面推导没有建立物理标定或完整统一。

零与正增益的区分只需保留两次完成的联合依赖，和上述全部正参数识别是不同问题。[零增益边界的完整向量展开与权重优化](appendix-a-native-population-stability.md#ou-native-zero-record-law)证明：一个完成可由零增益重新标定精确匹配；每个固定长度至少为二的完整记录保留 $\kappa\log(1/\kappa)$ 阶信号，并给出信息距离、独立路径风险界及趋零时联合逆界失去一致性的证明。[增长记录的完成预算结论](appendix-a-native-population-stability.md#ou-native-growing-record-budget)另从完整混合律证明全长度 Hellinger 界：在同一未知真实正权重固定、零增益比较行可任意重新标定且跨路径共用时，预声明预算 $B_0(k)$ 可支持一致检验当且仅当 $kB_0(k)\to\infty$，并给出不使用权重的分配与检验。单路径及固定路径数的碰撞障碍、其长度边界和字面时长成本也在该处证明；这不把一条实现路径当作总体律，亦不将固定长度展开用于增长长度。

返回[标定结论与观测条件](appendix-a-hopf-fiber-clocks.md#ou-native-finite-population-calibration)。

## 同一 Poisson 制备未知时的总体等价 {#ou-population-unknown-preparation}

`MODEL` 保留上一节的完整非例外轨道、全部实际时长与重数、严格有符号守卫、正有限权重、固定原始单位及普通指令历元的独立制备。每条路径仍只抽一次标记。现在共同但未知的参数是 $\kappa>0$、$a>0$、$u\in\mathbb R$ 及被取到的权重；$u$ 表示原制备中心 $u_0$，不表示门重叠。没有改变全谱制备族。置

$$
A=a^2>0,\quad V=u^2\ge0,\quad s=A+V,\quad c=A-V,\quad
R_{A,V}(y)=\frac{y+s}{y^2+2cy+s^2},\qquad
\mathcal S(A,V)=\sum_\lambda m_\lambda R_{A,V}(\lambda^2).
$$

将原正负纵坐标两项通分，恰得 $Z_a(u)=2a\mathcal S(A,V)$，因而

$$
p_{A,V}(\lambda)=\frac{m_\lambda R_{A,V}(\lambda^2)}{\mathcal S(A,V)},\qquad
M_h=\sum_\lambda p_{A,V}(\lambda)x(\lambda)^h\quad(h\ge1).
$$

$x(\lambda)$ 仍是上一节的最短时长条件概率；$M_h$ 是前 $h$ 次完成全为 $t_1$ 的原事件概率。特别地，改变未知参数不改变实际零点集合、重数或单位。

**精确分类（`ARGUED` 书面推导）。** 当 $m\ge2$ 且两组增益严格正时，以下三项等价：所有有限长度的原总体记录律相同；所有 $M_h$ 相同；参数满足

$$
\kappa'=\kappa,\qquad a'=a,\qquad (u')^2=u^2,\qquad
w'(e^{-t_j})=Cw(e^{-t_j})\quad(1\le j\le m),\quad C>0.
$$

这给出完整的可观察参数商。轨道外权重、中心符号、纵坐标符号及同一绝对纵坐标的出现标签仍不可见。此处用全部前缀证明全域分类；[紧盒有限前缀与逆界](appendix-a-native-population-stability.md#ou-native-unknown-preparation-stability)另证明有限、依盒而定的充分长度，不能直接沿用已知制备的 $2m-2$。

**由矩恢复有序原子。** 将实际不同纵坐标依次写成 $\lambda_1<\lambda_2<\cdots\to\infty$。严格递增的 $x$ 使

$$
\mu=\sum_{n\ge1}p_{A,V}(\lambda_n)\delta_{x(\lambda_n)}
$$

成为 $[0,1]$ 上的概率测度；其原子严格递增、各自孤立，唯一聚点为一，且一处无原子。相等的全部 $M_h$ 和 $M_0=1$ 给出相等的多项式积分。这正是[紧区间的 Hausdorff 矩唯一性](https://mathworld.wolfram.com/MomentProblem.html)所用情形。其所需逼近可直接证明：对连续 $g$，Bernstein 多项式 $B_ng(z)=\mathbb E g(K/n)$，$K\sim\operatorname{Bin}(n,z)$。在 $|K/n-z|\le\delta$ 上用 $g$ 的一致连续性，补集用 $\Pr(|K/n-z|>\delta)\le1/(4n\delta^2)$，先令 $n\to\infty$ 再令 $\delta\downarrow0$，得到一致多项式逼近。因此两测度对所有连续函数积分相等。用收缩到每个点的连续三角形函数及支配收敛可读出各点原子质量；两测度均纯原子，故它们相等。

全部质量严格正，使两列原子必须按递增顺序一一对齐：$x(\lambda_n)=x'(\lambda_n)$ 且 $p_{A,V}(\lambda_n)=p_{A',V'}(\lambda_n)$。这是从原子位置推得的排序，不是假定观测到了隐藏标签；完整正支撑也不允许跳过首个标记或重标度零点集。$x=x'$ 在无限多个实际纵坐标成立，故上一节的指数零点界使

$$
\sum_{j=2}^m r_je^{-\kappa d_j\lambda}
=\sum_{j=2}^m r_j'e^{-\kappa'd_j\lambda}
$$

恒成立。比较最小指数并用指数线性无关，得到 $\kappa=\kappa'$ 及所有 $r_j=r_j'$。这里先恢复原子，完全没有将不同制备当作一个共同已知先验来积分。

**由质量恢复宽度与中心平方。** 消去已知 $m_{\lambda_n}$ 后，相等质量给出 $R_{A,V}(\lambda_n^2)/\mathcal S=R_{A',V'}(\lambda_n^2)/\mathcal S'$。因 $yR_{A,V}(y)\to1$，沿 $\lambda_n\to\infty$ 得 $\mathcal S=\mathcal S'$。两个有理函数遂在无限多个不同点相等，通分后的多项式恒为零，即

$$
(y+s)(y^2+2c'y+(s')^2)=(y+s')(y^2+2cy+s^2).
$$

常数系数给出 $s(s')^2=s's^2$。$s,s'>0$，故 $s=s'$；再比 $y^2$ 系数得 $c=c'$。于是 $A=A'$、$V=V'$，也即 $a=a'$、$(u')^2=u^2$。这个通分证明包括 $u=0$，不要求分子分母没有约去的因子。已知 $c_j>0$ 把相等的 $r_j$ 还原为被取权重的同一个正倍数。反向则逐项可见：这些参数关系保持原混合质量与每个条件核，故保持全部有限记录律。

**原地址记录没有增加隐藏传感器。** 对任意长度 $\ell$，令 $Q_\ell(J)=\sum_\lambda p_{A,V}(\lambda)\prod_hf_{\kappa\lambda}(t_{j_h})$。从已知起点递归跟随合法地址词 $\boldsymbol\alpha$，其时长类词 $J=(j_1,\ldots,j_\ell)$ 满足

$$
\Pr(\boldsymbol\alpha)=\frac{Q_\ell(J)}{\prod_hc_{j_h}}.
$$

每个类词恰有 $\prod_hc_{j_h}$ 个兼容地址词。给定类词，在实际当前状态的该类地址中逐步均匀选择，便是与全部未知参数无关的重建核；反向擦去地址标签得到类词。因此精确等价及总变差距离都保留。[完整射线及精确跳跃时刻合同](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction)也恢复类词，并是地址记录的确定读出，故有同一参数商。

在 $\kappa=0$，完整行 $b_j/\sum_i b_i$ 仍识别权重比，任意 $a,u$ 则完全不可见。$m\ge2$ 时 $M_2-M_1^2=\operatorname{Var}(x(\Lambda))$ 在正增益严格正、零增益为零，故两者被精确总体律区分。$m=1$ 时每步在唯一时长类中均匀选择，任何增益和制备都不可见。任意有限组实际合法记录在每组允许参数下仍有正似然，故全域分类或紧盒有限总体识别都不给出普遍零错误的有限随机数据证书。物理制备、增益及钟单位的选择仍是独立问题；这里的新分类是既定 `MODEL` 中的 `ARGUED` 数学，不是新的 Lean 验证或完整统一。

## 一位参考读数怎样改变恢复时钟分组律的采样代价？ {#ou-reference-partition-sampling-cost}

`MODEL` 从十二条原生 Hurwitz 射线中固定一条已知起始射线，采用[六时钟实验](appendix-d-agreement-counts-and-height-reuse.md#ou-six-clock-partition-three-rates)的三个带标签深度四偏移设定。所有试验共用调制幅度 $a\in[\eta,2\eta]$，其中 $0<2\eta\le1$。给定此前全部观测，每个新普通批次仍从同一未知分布独立抽取六个素数时钟的一个分组，在至多十次正交试验中保持它。每次试验重置射线，各块独立地从前两个正零点纵标中等概率重抽一个纵标，并重新抽取偏移。每次试验可任选三个带标签设定之一，只记录所选设定及其正交比特。每次参考抽样前，实验者选定当前设定，并指定一个已知分组。给定模型参数、截至此时的观测及刚选定的设定和分组，下一参考比特按相应的伯努利分布用新鲜独立随机数抽取。参考与普通试验共用同一幅度。

`CERT` 参考批次将六个时钟合为一块，按素数次序 $(2,3,5,7,11,13)$ 选择设定 $(5,3,0,-1,-2,0)$。其成功概率为 $75/512+s_Fa$，其中带符号斜率 $s_F$ 由标架决定。在固定选取一个设定与一个参考分组的 $3\cdot203$ 种方案中，此方案使十二个标架上的最小 $|s_F|$ 达到最大。最小值介于 $1.61314411615\times10^{-6}$ 与 $1.61314411616\times10^{-6}$ 之间。恰有五个完整分组达到该值，四个受调制时钟在这些分组中同属一块。另两个时钟的频率为零，不影响各块频率和，故每个设定只需比较十五种限制分组。区间计算严格分开了最优者与其余 44 种选择。[Loning，参考设定，`main()`](https://github.com/the-omega-institute/trureturing-experiments/blob/e9b36a6aaebee2548ccca0c14522bd7189c0a973/experiments/ch39-omega-research/replay/native-axis-order/reference-partition-design.py)

`ARGUED` 记普通批次数预算为 $N$，独立参考比特数预算为 $M$。固定严格介于 $1/2$ 与 $1$ 之间的成功概率，总变差精度取 $0<\delta\le0.49477761893237$。当 $\eta$ 趋于零时，要对幅度区间中每一幅度及 203 个分组上的任意分布都达到该精度，必须有

$$
N\eta^{18}\ge c,\qquad N\eta^{20}+M\eta^2\ge c.
$$

将 $c$ 换为足够大的常数后，两式同时成立也足以恢复。常数可依赖所选精度、置信度及原生仪器。对有限个已知标架可以统一取常数。

下述秩、分布对及十次矩分离均由区间算术证书给出。第一个下界来自秩为 165 的八次矩矩阵。非零核向量的正负部分分别归一化，得到支撑互不相交、在同一幅度下八次及以下矩完全相同的两个分布。其参考比特同分布。每份普通记录的概率差最早出现在 $\eta^9$ 阶。零调制时，给定设定决策树的每份十位记录均有正概率，故每个普通批次的相对熵为 $O(\eta^{18})$。第二个下界使用幅度分别为 $\eta$ 和 $10051\eta/10000$ 的区间算术认证分布对。二者的含幅度观测矩直到九次都相同，总变差距离超过 $0.98955523786474$。每个普通批次的相对熵为 $O(\eta^{20})$，每个参考比特的相对熵为 $O(\eta^2)$。每次采集先给定此前历史、公开随机种子和当前选择，再产生观测。各步的条件相对熵界由此适用于自适应设定树。相对熵链式法则与两个不交精度球之间的检验给出上述两式。[已知幅度的普通批次](https://github.com/the-omega-institute/trureturing-books/blob/ca0e649d91d50f89010c456231cec3c0c1eeb981/books/omega-unification/zh/appendix-d-agreement-counts-and-height-reuse.md#L137) · [仅用普通批次的反演](https://github.com/the-omega-institute/trureturing-books/blob/ca0e649d91d50f89010c456231cec3c0c1eeb981/books/omega-unification/zh/appendix-d-agreement-counts-and-height-reuse.md#L145) · [Loning，矩阵秩，`main()`](https://github.com/the-omega-institute/trureturing-experiments/blob/852ef8056b50d1555143c408ff324c182ddcb8a8/experiments/ch39-omega-research/replay/native-axis-order/repeated-orthogonality-partition-law.py) · [Loning，碰撞复算，`main()`](https://github.com/the-omega-institute/trureturing-experiments/blob/a018d63a8c7334866ec52ab3b826bb25a7b5d20d/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-weak-modulation-cost.py)

为证充分性，若 $N\eta^{20}$ 足够大，将每个 $d$ 次中心化乘积除以 $\eta^d$ 及已知非零的标架与设定因子，即可联合拟合十次及以下的矩。在归一化幅度 $a/\eta\in[1,2]$ 与分组律构成的紧参数集上，分离证书保证任意两个至少相距预定精度的分布，其观测之间有统一的正间隔。其余情形由第二式得到足够多的参考比特，将参考频率减去 $75/512$ 再除以 $s_F$，即可按任意预定的固定相对精度估计 $a$。对普通批次中预定的 $d$ 次试验序列，给定该批次的分组后，$d$ 个中心化比特之积的条件期望等于各自条件期望之积。每一项条件期望都含幅度因子 $a$，因此总体乘积矩含因子 $a^d$。给每种所需的设定序列分配固定比例的普通批次。对任意固定 $\epsilon>0$，取足够大的预算常数后，由第一式可将各 $d\le9$ 次中心化乘积样本均值的绝对误差控制在 $\epsilon\eta^d$ 以内。再除以已知非零的标架与设定因子及估计幅度的 $d$ 次幂。由 $a\ge\eta$ 和 $d\le9$，抽样误差及幅度相对误差引起的归一化误差均可一致控制。对秩为 203 的九次矩矩阵施加一个固定左逆，得到接近真实分布的向量。按总变差距离投影到概率单纯形，误差至多放大两倍，据此选取抽样和校准容差。这种参考测量要求能够指定时钟分组，并使调制幅度与普通批次一致。[Loning，十次矩反演，`verify_separators()`](https://github.com/the-omega-institute/trureturing-experiments/blob/ca5b08db195c143cd47a53b99994737bf53a5908/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-partition-inverse.py) · [Loning，有理数见证数据](https://github.com/the-omega-institute/trureturing-experiments/blob/ca5b08db195c143cd47a53b99994737bf53a5908/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-partition-witnesses.json) · [统计推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359341190)

## 起始射线未知时，几次试验能识别分组律？ {#ou-unknown-frame-partition-depth}

`MODEL` 在[六时钟实验](appendix-d-agreement-counts-and-height-reuse.md#ou-six-clock-partition-three-rates)中，幅度区间的尺度 $\eta$ 满足 $0<2\eta\le1$，所有试验共用固定但未知的幅度 $a\in[\eta,2\eta]$。每次试验都重置到同一条未知起始射线，它是十二条原生 Hurwitz 射线之一。每个普通批次独立地从同一未知分布中抽取 203 个分组之一，并在批内保持。每次试验中，各块分别等概率独立重抽前两个正零点纵标之一，偏移也重新抽取。普通记录含所选设定的标签和正交比特。不同批次可为三个带标签设定安排不同序列。

`CERT` 无需参考比特，至多十次试验的全部记录的总体概率即可确定分组律。在设定 $j$ 下，标架 $F$、幅度 $a$ 和分组 $P$ 对应的成功概率为 $p_j(F,a,P)=b+aC_{F,j}H_jx_{P,j}$，其中 $b=75/512$，$C_{F,j}$ 是带符号的标架系数，$H_j$ 是已知的非零载频因子，$x_{P,j}$ 是各块余弦的乘积。比较候选 $(F_1,a_1)$ 与 $(F_2,a_2)$ 时，将两方的概率减去 $b$，再逐设定除以 $a_1H_j$。两方的分组节点在设定 $j$ 的坐标分别为 $C_{F_1,j}x_{P,j}$ 和 $rC_{F_2,j}x_{P,j}$，其中 $r=a_2/a_1\in[1/2,2]$。对每一方，在其 203 个分组节点上取总次数至多十的单项式向量。这些向量的凸包就是所有分组律能实现的混合矩。一个分离多项式给出一个线性泛函，在两个凸包上有不交的值域。

66 对不同标架中，36 对在第三个设定的中心化均值异号。单位射线与 $(1,1,1,1)$ 的射线具有成比例的斜率三元组。对这一对及同标架的两个候选，另用径向分离排除不同的有效尺度。尺度相同时，九次矩矩阵满列秩保证分布相同。对于剩下的 29 对，482 个闭区间覆盖全部幅度比范围。其中 181 个区间内，两方的投影节点区间交替成组，相邻组之间有严格间隙。每个间隙取一个根，即得次数至多为十的一元分离多项式。另 301 个区间使用 Chebyshev 多项式乘积的有理线性组合。对这 301 个见证，验证程序以 192 位球算术核对多项式在固定节点集上取正值，且在缩放节点集的每条径向线段上，Bernstein 系数全为严格负值。区间覆盖用有理算术核对。[十次矩验证程序](https://github.com/the-omega-institute/trureturing-experiments/blob/c84428c8e586412f74e1ed9b4954a4dab367d164/experiments/ch39-omega-research/replay/native-axis-order/unknown-frame-partition-inverse.py) · [区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/c84428c8e586412f74e1ed9b4954a4dab367d164/experiments/ch39-omega-research/replay/native-axis-order/unknown-frame-separators.json) · [径向分离](https://github.com/the-omega-institute/trureturing-experiments/blob/ca5b08db195c143cd47a53b99994737bf53a5908/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-partition-inverse.py) · [九次矩秩](https://github.com/the-omega-institute/trureturing-experiments/blob/852ef8056b50d1555143c408ff324c182ddcb8a8/experiments/ch39-omega-research/replay/native-axis-order/repeated-orthogonality-partition-law.py)

`CERT` 九次矩碰撞在同一已知标架中已经出现，两幅度分别为 $\eta$ 和 $10051\eta/10000$。由此在上述可分别安排设定且无参考的总体实验中，每批十次是保证识别分组律的最小深度。两组参数仍可具有相同的分组律和记录分布，而标架及幅度的取值分别不同。[碰撞证书](https://github.com/the-omega-institute/trureturing-experiments/blob/a018d63a8c7334866ec52ab3b826bb25a7b5d20d/experiments/ch39-omega-research/replay/native-axis-order/uncalibrated-weak-modulation-cost.py) · [成比例标架](https://github.com/the-omega-institute/trureturing-experiments/blob/a7788034b916e50fb3081d46daa7fb3775288007/experiments/ch39-omega-research/replay/native-axis-order/two-reference-frame-calibration.py)

`ARGUED` 固定成功概率 $1/2<p<1$ 和总变差精度 $0<\delta\le0.49477761893237$。在允许的标架、幅度和分组律上，深度十且无参考时所需的独立普通批次数的极小极大阶为 $\Theta(\eta^{-20})$，其中 $\eta\to0$。下界来自九次矩相同、总变差距离大于 $2\delta$ 的两个分布。每份十位记录的概率差为 $O(\eta^{10})$。零调制时各叶端的概率有正极限，因此即使设定取决于此前的比特，每个批次的相对熵仍为 $O(\eta^{20})$。为证上界，将每个 $d$ 次中心化矩除以 $\eta^d$。归一化后的总体观测在标架、$a/\eta\in[1,2]$ 及分组律构成的紧参数集上连续。由十次矩的结果，距离至少为 $\delta$ 的分布对在归一化观测上有统一的正间隔。为每个所需序列分配固定比例的批次，将同一批内 $d$ 次不同试验的中心化比特相乘，再跨批求均值，便可将各矩估计到最小距离拟合所需的精度。预算常数依赖仪器、精度和置信度。[抽样论证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360488230)

`CERT` 设独立参考试验能将六个时钟合为一块，记此分组为 $P_*$，并与普通试验保持**同一标架和幅度**。若设定 $j$ 的参考成功概率为 $m_j=\mathbb E[Y_j]$，则设定 $j,k$ 的中心化参考向量为 $(m_j-75/512,m_k-75/512)$。设定 $j$ 的中心化均值除以已知非零的全共用节点坐标 $x_{P_*,j}$，即得普通试验在该设定的有效尺度 $aC_{F,j}H_j$。对任意一对不同的带标签设定，十二个标架的中心化参考向量落在十一条正射线上。唯一成比例的一对标架在三个设定中共用同一比例。每个单独的参考设定都存在参考均值相同而另一设定的尺度不同的碰撞。八次与九次矩矩阵的秩分别为 165 和 203。[参考验证程序](https://github.com/the-omega-institute/trureturing-experiments/blob/a7788034b916e50fb3081d46daa7fb3775288007/experiments/ch39-omega-research/replay/native-axis-order/two-reference-frame-calibration.py) · [矩阵秩](https://github.com/the-omega-institute/trureturing-experiments/blob/852ef8056b50d1555143c408ff324c182ddcb8a8/experiments/ch39-omega-research/replay/native-axis-order/repeated-orthogonality-partition-law.py)

`ARGUED` 将中心化参考向量除以 $\eta$，不同射线上的紧线段两两不交。对成比例的一对标架，第三个尺度与任一已观测尺度之比都相同。因此两个参考均值确定全部三个有效尺度。将 $O(\eta^{-2})$ 个独立参考比特分配到这两个设定，利用样本均值的集中性，即可在固定置信度下将三个尺度估计到任意预定的固定相对精度。校准后，用九次普通试验序列估计矩，再应用九次矩矩阵的左逆，便可用 $O(\eta^{-18})$ 个独立普通批次按固定精度和置信度恢复分组律。八次矩矩阵的核给出两个分布，二者在同一尺度下支撑不交且直到八次的矩都相同，所以即使准确校准，八次普通试验也不足以恢复分组律。

## 用素数跳跃标定三通道共用比例 {#ou-population-prime-jump-sharing}

<a id="jump-clock-prime-fractions-two-exposures"></a>

**如果能分别制备三种已知抽样方式，还需要在跳跃处测导数吗？** `MODEL` 对[三通道共用实验](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions)，用 $P_3,P_2,P_1$ 表示全部共用、恰两只共用、独立抽取三种纯制备的同暗概率曲线。混合比例在各曝光设置间固定。令 $F=P_3-P_1$，$G=P_2-P_1$，于是 $P-P_1=r_3F+r_2G$。

`ARGUED` 取任一内部含 $\log(2)/3,\log(2)/2$ 的正曝光区间。若其中所有 $(F(s),G(s))$ 都在一条过原点的直线上，就有 $(a,b)\ne(0,0)$ 满足 $aF+bG=0$。在第一处取二阶导数跳跃，只有 $F$ 的跳跃非零，故 $a=0$。在第二处 $G$ 的跳跃非零，故 $b=0$，矛盾。因此存在两个设置 $x,y$，满足 $\Delta=F(x)G(y)-F(y)G(x)\ne0$；由连续性，两个设置都可取有理数。此时解两条线性方程，便得到 $r_3,r_2$ 及余量 $r_1$。只取一个设置时，一个标量均值把占比三角形投影到一条直线上，内点沿某个方向作充分小的正负移动总能保持这个读数。

实际定标时，在 $x,y$ 两处分别给出三个纯制备概率的近似值，逐项误差至多 $\delta$。用这些近似值形成 $\widetilde F,\widetilde G,\widetilde\Delta$，并选取 $|\widetilde\Delta|>0$ 的设置。混合制备的概率读数误差至多为 $\eta$。三个真实占比非负、和为一，故在真实占比上，每一行混合方程的残差至多为 $\eta+\delta$。用近似矩阵求解所得的绝对误差满足

$$
|\widehat r_3-r_3|\le(\eta+\delta)\frac{|\widetilde G(x)|+|\widetilde G(y)|}{|\widetilde\Delta|},\qquad
|\widehat r_2-r_2|\le(\eta+\delta)\frac{|\widetilde F(x)|+|\widetilde F(y)|}{|\widetilde\Delta|}.
$$

余量的误差至多为两界之和。重复次数应按所选设置的实测分母和定标精度决定。

<a id="jump-clock-labelled-prime-sharing"></a>

**能否从同一条暴露曲线辨认究竟哪一对仪器共用纵标？** `MODEL` 在三只仪器的共同活动格内，让探测增益依次为 $g_1=1,g_2=2,g_3=4$。沿用均匀钟差和带符号纵标的宽度一全谱制备，五种抽取机制的比例为全部共用 $f_3$、仅第 $i,j$ 两只共用 $f_{ij}$、三次独立抽取 $f_0$，总和为一。把均匀观察起点拆成格号和独立均匀的格内位置。三格同时活动只发生在起始格号为零时，此时共同钟差由格内位置决定，在 $[0,a]$ 上均匀。抽取机制和各块的谱抽样独立于观察起点及曝光设置。设 $M=Y/Z,\ Z=Y(0)$，$L=\log2$。记 $K$ 为三格活动时三端口同暗概率，整条记录的概率仍为 $P(\ell)=(12\ell)^{-1}\int_0^\ell K(s)\,ds$。[三端口共用比例实验](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions)

`ARGUED` 在仅 $i,j$ 两只共用时，设 $k$ 为余下的通道，则

$$
K_{ij}(s)=\frac{1-M(g_i s)-M(g_j s)+[M((g_i+g_j)s)+M(|g_i-g_j|s)]/2}{8}\,[1-M(g_k s)] .
$$

全部共用的一项为 $K_3=\mathbb E\prod_i[1-\cos(g_i\gamma s)]/8$。余弦相乘产生的 $M(7s)$ 系数为 $-1/32$，其余各项的频率倍数最多为六。在 $\ell=L/7$，只有这一项能读到第一个素数。$Y'$ 在 $L$ 处的跳跃为 $L/\sqrt2$，故 $P''$ 此处的右减左跳跃为 $-49 f_3/(384\sqrt2\,Z)$。

利用这个跳跃求 $f_3$，再从整条曲线扣除已定的全部共用贡献。依次处理 $(d,ij,k)=(6,23,1),(5,13,2),(3,12,3)$，每次在 $\ell=L/d$ 读剩余曲线的二阶导数跳跃，并扣去刚确定的整项。三个跳跃依次等于

$$
\frac{d^2}{192\sqrt2\,Z}\,[1-M(g_k L/d)]\,f_{ij}.
$$

这一步取的是剩余配对中该对独有的和频 $g_i+g_j=d$，来自其他已识别项的素数幂信号已随整项扣除。在最后一步，独立通道中的 $4L/3$ 位于 $\log2$ 和 $\log3$ 之间，故也没有斜率跳跃。括号里的完整谱余弦损失在这些正延迟处都非零，遂能求出三对比例，并由总和求出 $f_0$。仪器在四个指定位置均要覆盖两侧，所取跳幅可为零。特别在 $L/3$，扣除项包括和频 $6$ 处的素数幂 $4$ 以及 $4-1=3$ 的差频。各系数中余弦损失严格为正：若 $M(u)=1$，正谱权重迫使每个纵标都满足 $\cos(\gamma u)=1$，从而 $u$ 是周期。则 $L$ 的非零斜率跳跃会在 $L+u$ 重现；上述三个 $L+u$ 都不是素数幂的对数。

<a id="jump-clock-prime-fractions-differences"></a>

**探测器只能给出有误差的点击频率时，怎样读出首个素数的两处跳幅？** `MODEL` 沿用[三通道共用比例](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions)的制备与已标定的纵轴 $P$ 和横轴 $\ell$。在十二格表 $A$ 上，$P$ 是采用完整零点谱时同一条记录中三个探测器都在暗端口计数的概率，已包含三格同时活动的概率 $1/12$。在 $x=\log(2)/3$ 或 $x=\log(2)/2$ 两侧各取宽 $2h$ 的区间，使 $x-2h>0$，区间内只有中心可能有跳跃。给定两侧的光滑度界 $|P'''|\le B$，四个设置上各次概率估计的绝对误差至多为 $\epsilon$。这些条件分别约束真实曲线、设置位置和计数误差。

`ARGUED` 用四个读数估计 $D=P''(x+)-P''(x-)$，

$$
\widehat D_h=\frac{\widehat P(x+2h)-2\widehat P(x+h)+2\widehat P(x-h)-\widehat P(x-2h)}{h^2},
\qquad |\widehat D_h-D|\le 2Bh+\frac{6\epsilon}{h^2}.
$$

右侧二阶差分除以 $h^2$ 后，是 $P''$ 对支撑在 $[x,x+2h]$ 上的三角形概率密度的平均，密度的重心为 $x+h$。左侧差分有对称的表示。两项相减时 $P(x)$ 抵消，每侧相对单侧极限的偏差至多为 $Bh$，四个测量系数的绝对值之和为 $6/h^2$。当 $B,\epsilon>0$ 且窗口容许时，取 $h=(6\epsilon/B)^{1/3}$ 使上界最小。同一制备在八个设置各重复 $n$ 次，每个设置内各记录独立、每条记录以三个探测器是否都在暗端口计数作为二值观测。以 $\epsilon=\sqrt{\log(16/\alpha)/(2n)}$ 代入，两个跳幅的界以至少 $1-\alpha$ 的概率同时成立。

设两处跳幅误差上界为 $E_3,E_2$，取 $k=\sqrt2\,Z$、$m=1-M(\log(2)/2)>0$，把所得跳幅代入书中的线性方程。三个共用比例的误差依次至多为 $e_3=128kE_3/3$、$e_2=(48kE_2+3e_3)/m$ 和 $e_3+e_2$。如有已定界的截断或读出偏差，将它加到各设置的 $\epsilon$ 中。若 $m,k$ 仅有定标区间，可在 $m$ 的正下界以上按区间计算。固定的有限零点目录给出光滑曲线，目录对完整谱的误差亦须计入。两窗都取 $0<h\le 10^{-3}$ 即可避开其余可能的素数幂跳点，其中最近的是 $\log(3)/3$。[泊松谱的显式公式及连续背景](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

例如 $h\le10^{-3}$ 时可直接给出 $B$。所有 $j\ell$（$j=1,2,3$）均在 $[0.22,1.06]$。在 $[0.2,1.09]$ 的光滑段上，$|Y|<0.047$ 和显式公式给出 $|Y''|\le0.047+2\cosh(1.09/2)+(1-e^{-0.4})^{-1}<6$。以 $\log 2$ 为分界，从每个所需点沿所在光滑段至少可走 $0.1$；单侧泰勒公式给出 $|Y'|\le 2(0.047)/0.1+6(0.1)/2<1.25$。置 $U=1.25/Z$、$V=6/Z$。对三种条件概率逐项求导，利用 $0\le\mathbb E q,\mathbb E q^2\le1$，其中 $q=(1-\cos(\gamma\ell))/2$，得 $|K'|\le3U/2$、$|K''|\le3(V+U^2)/2$。在每个开半窗内对 $12\ell P=\int_0^\ell K$ 求三次导，并用 $|K-12P|\le1$，便可取

$$
B=\frac{3(V+U^2)}{24b}+\frac{3U}{8b^2}+\frac{1}{2b^3},\qquad b=0.22.
$$

<a id="jump-clock-prime-fractions-short-exposures"></a>

**在首个素数跳跃以前，只用一次短曝光及其两倍时长，能区分共用方式吗？** `MODEL` 取三种[纯制备的同暗概率](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions) $P_3,P_2,P_1$，各共用块之间独立抽取纵标，起点分布、零点谱和端口校准固定。令 $w(s)=s\log(1/s)$。由[完整泊松谱的局部展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)，任一固定正整数 $j$ 满足 $1-M(js)\sim j w(s)/(2Z)$。

`ARGUED` 在三个活动格内，对给定的实际相位延迟 $t$，令 $q=(1-\cos(\gamma t))/2$，期望对所抽纵标 $\gamma$ 取。余弦的倍角公式分别给出 $\mathbb E q,\mathbb E q^2,\mathbb E q^3$ 的首项（$w=w(t)$）为 $w/(4Z),w/(8Z),3w/(32Z)$。按共用方式分别用 $\mathbb E q^3$、$\mathbb E q^2\,\mathbb E q$ 或 $(\mathbb E q)^3$，再从 $0$ 到 $s$ 积分并除以 $12s$。因为 $\int_0^s w(t)^j\,dt\sim s w(s)^j/(j+1)$，三个读数满足

$$
P_3(s)\sim A w(s),\quad P_2(s)\sim B w(s)^2,\quad P_1(s)\sim \frac{w(s)^3}{3072Z^3},
\qquad A=\frac1{256Z},\quad B=\frac1{1152Z^2}.
$$

取 $F=P_3-P_1$、$G=P_2-P_1$，以 $s,2s$ 为两行，列分别取 $F,G$。由于 $w(2s)/w(s)\to2$，该矩阵的行列式满足 $\Delta(s,2s)\sim2ABw(s)^3=w(s)^3/(147456Z^3)>0$。所以任何充分小的正有理 $s$ 及其两倍都能从总体均值确定三个比例。若纯制备模板准确、两个混合均值各有绝对误差至多 $\eta$，逆矩阵两行的绝对系数之和分别渐近于 $5/(2Aw(s))$ 和 $3/(2Bw(s)^2)$。它们乘以 $\eta$ 给出全部共用、恰两只共用两个比例的最坏误差上界。曝光越短，后一项对读数精度的要求上升得越快。

<a id="jump-clock-prime-fractions-rational-certificate"></a>

**哪两次曝光能给出数值上可验证的区分？** `CERT` 在[三台仪器的实验](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions)中取 $x=1/120$ 和 $y=1/30$。由于 $\ell=t/240$，仪器曝光设为 $t=2,8$。下表给出完整零谱下总体概率的区间。以 $x,y$ 为两行，以 $F=P_3-P_1$、$G=P_2-P_1$ 为两列，得到 $2.10\times10^{-6}<\det(F,G)<3.45\times10^{-6}$。

| $\ell$ | $F(\ell)$ | $G(\ell)$ |
|---|---|---|
| $1/120$ | $(0.003155,0.003317)$ | $(0.0003625,0.0003857)$ |
| $1/30$ | $(0.007627,0.008126)$ | $(0.001661,0.001871)$ |

令 $h=1/10$、$D(v)=1-M(v)$。[全谱区间](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)给出 $Y(h)\in(-0.007181,-0.006647)$ 及 $Z<0.04614$。对零点表前 $10142$ 个正纵坐标累加 $2/(1+(\widehat\gamma+3\times10^{-9})^2)$，得到 $Z>0.04586$。在 $0<v\le h$ 上，显式公式给出 $|Y''(v)-1/(2v)+7/4|<1/12$。其中把 $e^{v/2}v/\sinh v$ 换为 $1+v/2$ 的误差至多为 $v^2 e^{h/2}(1/8+\cosh(h)/6)$，其余误差至多为 $Z+2(\cosh(h/2)-1)$。从 $Y$ 减去 $v\log(v)/2-7v^2/8$，对所得函数在 $0,h$ 两端作线性插值。约定零点处 $v\log(h/v)=0$，则 $D(v)$ 落在
$$
\frac vh+\frac1Z\left(-\frac vhY(h)+\frac v2\log(h/v)-\frac78v(h-v)\ \pm\frac{v(h-v)}{24}\right).
$$

将每个曝光区间 $[0,\ell]$ 均分成 $2048$ 段。对每一段 $[a,b]$ 和 $j=1,2,3$，由 $D$ 在 $[0,h]$ 上单调递增，$d_j=D(js)$ 介于 $ja$ 处的下界与 $jb$ 处的上界之间。记 $k=(d_1/2)^3$，分别累加 $(15d_1-6d_2+d_3)/32-k$ 和 $(4d_1-d_2)d_1/16-k$ 的区间值，再各除以 $12\cdot2048$。上下矩形和已计入积分误差。对数向外舍入到 35 位有效数字，其余端点用有理数运算，便可复算表值。纯制备的模板精确时，若每个混合概率的绝对误差至多为 $\eta>0$，则三台全共享与仅一对共享的比例误差分别小于 $1080\eta$、$5500\eta$。有限样本的不确定度须计入 $\eta$。[零点表及所给精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## 四拍重逢的门与水平提升

<a id="mirror-arc-native-gate-right-turn-clock-reunion"></a>

**在 64 个原生双侧卦门里，能否让一次与两次直角转向在四拍后同钟重逢？** `MODEL` 取[§38.18 的卦门](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)中两侧都用同一三爻旋子 $u_\sigma=(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2$ 的门，作用为 $q\mapsto u_\sigma q\bar u_\sigma$。在单位纯虚四元数球面从 $q_0=-k$ 出发。设 $A=(1+i+j+k)/2$、$B=(1-i+j+k)/2$，以随动标架中的门字 $AABB$、$ABBA$ 各走四拍。若累积标架为 $P$，下一拍取 $G=A$ 或 $B$，就在标架中置 $P\gets PG$。实验室施加的旋子为更新前的 $PGP^{-1}$，对当前状态按通常的左共轭作用。

`ARGUED` 每个实验室旋子仍是原生三爻，左右两侧取同一符号串。直接相乘得到逐拍的实验室门和状态。

| 随动门字 | 实验室三爻，按时间顺序 | 含起点的球面状态 |
| --- | --- | --- |
| $AABB$ | $(+++),(+++),(++-),(++-)$ | $-k,-i,-j,-i,k$ |
| $ABBA$ | $(+++),(+-+),(+-+),(+--)$ | $-k,-i,-k,j,k$ |

为检验两门之间的圆弧，规定每拍历时 $D$，让 $G$ 在单位四元数中沿主值单参数子群匀速走到相应的三爻。两生成元分别是 $(i+j+k)$、$(-i+j+k)$ 乘以 $\pi/(3\sqrt3 D)$。在 $q_0$ 对易子给出的两个切向量，除去同一尺度因子，分别是 $-2i+2j$ 与 $-2i-2j$。它们正交且等长。每个接点的两切向量均由当前 $P$ 共轭这两个起始向量得到，所以每次换字母都严格转过直角，重复字母则光滑续接。两条路的球面速率同为 $v=2\sqrt2\pi/(3\sqrt3 D)$。在时空度规 $-dt^2+d\ell^2$ 中选 $D$ 使 $v<1$，两只钟都积累 $4D\sqrt{1-v^2}$。

两条路的最终标架却分别为 $A^2B^2=-j$ 与 $AB^2A=-i$。它们都把 $-k$ 送到 $k$，若按沿途门的微分同时携带有向切标 $i$，到达时标记分别指向 $-i$ 与 $i$。这是一组明确的端点、计时和标架读数。拍内插值与度规是实验的附加规定，表内的四拍地址是预设的门序列。

<a id="mirror-arc-four-native-ticks-horizontal-hopf-phase"></a>

**四拍重逢的两条原生路线，在标准霍普夫联络下相差多少？** `MODEL` 在[原生门的一次与两次转向实验](#mirror-arc-native-gate-right-turn-clock-reunion)中，球面状态从 $q_0=-k$ 到达 $k$。相同的标准球面度规还给出霍普夫投影 $\pi(P)=Pq_0P^{-1}$，右纤维群为 $\exp(q_0 u)$。以 $u$ 增大为正，取标准联络 $\mathcal A=\langle\operatorname{Im}(P^{-1}dP),q_0\rangle$。两条路线均从提升 $P(0)=1$ 出发。这里比较球面状态路线在这个主丛中的水平提升。

`ARGUED` 每拍历时 $D$，随动生成元分别是 $(i+j+k)\pi/(3\sqrt3D)$ 与 $(-i+j+k)\pi/(3\sqrt3D)$。它们沿 $q_0$ 的分量同为 $-\pi/(3\sqrt3D)$，故两条四拍路线的联络积分都是 $-4\pi/(3\sqrt3)$。把提升 $P(t)$ 在右侧乘以 $\exp(-q_0\int_0^t\mathcal A)$ 就得到起点相同的水平提升 $\widehat P(t)$。原始提升到达 $P_1=-j$ 与 $P_2=-i$。公共水平修正位于同一交换纤维群，而 $P_2^{-1}P_1=-k=q_0$，所以

$$
\widehat P_2(4D)^{-1}\widehat P_1(4D)=q_0=\exp(q_0\pi/2).
$$

在这个取向下，第一条路线的水平提升比第二条多四分之一圈。单独减去两个原始提升的联络积分会漏掉末端两标架之间的纤维转角。

在单位球面上还可以只携带切向箭头。若 $\widehat P^{-1}\dot{\widehat P}$ 垂直 $q_0$，则空间角速度 $2\widehat P(\widehat P^{-1}\dot{\widehat P})\widehat P^{-1}$ 垂直当前位置 $q$。它与被携带的切向箭头作叉积只产生球面法向分量，所以箭头的球面协变导数为零。水平提升因而给出标准球面的平行输运。纤维元 $\exp(q_0\pi/2)$ 的共轭把每个起始切向量转过 $\pi$，两只相同的有向箭头重逢时正好反向。计时读数、球面的方向读数和带相位参照的纤维读数在同一对路线中都有精确结果。

## 四拍重逢的条件、执行与后缀 {#four-turn-gates}

<a id="four-turn-gates-all-diagonal-trigram-right-turn-reunions"></a>

**四拍直角重逢在整个连续起点球上还允许哪些三爻？** `MODEL` 在[同一三爻作用于两侧的实验](#mirror-arc-native-gate-right-turn-clock-reunion)中，从八个三爻任取有序对 $A=u_\sigma,B=u_\tau$，在随动标架中比较 $AABB$ 与 $ABBA$。允许起点 $q$ 是任意单位纯虚四元数。记 $h$ 为两符号串不同的位置数。两路的球面终点相同且换字母处恰为非零速度的直角，当且仅当 $h=1$ 且 $q$ 在下文给出的两个起点中。

`ARGUED` 令 $P=A^2B^2$、$Q=AB^2A$。终点重合等价于相对旋子 $C=Q^{-1}P$ 与 $q$ 交换。若 $h=0$ 或 $3$，两个生成轴相同或相反，任何起点的两种非零切向都共线。对 $h=1$ 或 $2$，立方体的 24 个保向旋转可把有序符号对分别化到下表代表。每类共有 $8\cdot3=24$ 对。保持两个不平行向量的保向旋转只能是恒等，故每类只有一个轨道。表内 $A$ 的符号均为 $(+++)$，切向量去掉了相同的正速度因子。

| $h$ | $B$ 的符号 | $C$ | 取 $q=C$ 时的两切向 | 终点 |
| --- | --- | --- | --- | --- |
| $1$ | $(-++)$ | $-k$ | $-i+j,\ -i-j$ | $k$ |
| $2$ | $(--+)$ | $-k$ | $-i+j,\ i-j$ | $i$ |

可直接计算第一行的 $P=-j,Q=-i$，第二行的 $P=(1+i-j-k)/2,Q=(1-i-j+k)/2$。在这两类中 $C$ 是单位纯虚旋子。由于两个纯虚四元数的对易子等于其叉积的两倍，连续球面上的全部重逢起点正好是 $q=\pm C$。更换起点符号使两切向与终点同时变号，转角不变。于是恰有 24 个有序三爻对各给出两个直角重逢起点，共 48 个带起点的制备，且均到达自己的对跖点。其余非平行三爻对在各自的重逢起点上发生反向折返。这一计数限于所给门字与两侧三爻相同的地址。

- <a id="mirror-arc-same-clock-one-two-turn-spin-readout"></a> [同钟到达的两条直角路线，在怎样的自旋观察下仍等价？](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#four-turn-phase-same-clock-one-two-turn-spin-readout)

<a id="four-turn-gates-all-bilateral-native-right-turn-reunions"></a>

**放开左右三爻相同的限制，64 个地址中哪些门对能在 $S^3$ 上直角重逢？** `MODEL` 沿用[四拍随动门字 $AABB,ABBA$](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-all-diagonal-trigram-right-turn-reunions)。令 $A=(a_L,a_R)$、$B=(b_L,b_R)$ 分别按 $q\mapsto a_L q a_R^{-1}$ 等作用，各因子均为 §38.18 的八个三爻之一。每拍历时 $D$，使用相同的主值单参数旋子插值。记 $h_L,h_R$ 为每一侧从 $A$ 到 $B$ 翻转的符号位数。允许 $q$ 为任意单位四元数，要求换字母处两条切向都非零且正交。

`ARGUED` 每侧分别计算 $P=a^2b^2$、$Q=ab^2a$ 及 $C=Q^{-1}P$。两路在 $q$ 上重逢恰当 $C_L q=q C_R$。若仅有一侧的位数属于 $\{1,2\}$，左、右的 $C$ 一个是单位纯虚元，一个是 $1$，无重逢起点。若两侧的位数都属于 $\{1,2\}$，可在左右各自作保向立方体换标来化到上一节的代表。此时 $C_L=C_R=-k$，全部重逢起点组成大圆 $q=\exp(kt)$。

在这套坐标中，$A$ 在两侧的无尺度生成向量均为 $(1,1,1)$。$B$ 的左右生成向量都保留第三分量 $1$，前两分量分别把 $(1,1)$ 旋转 $\delta_L,\delta_R$。其中 $h=1$ 对应 $\delta=\pi/2$，$h=2$ 对应 $\delta=\pi$。令 $x=e^{2it}$。把切向从 $q$ 右移到单位元，第三分量相消，剩下的平面复向量在同一个非零因子下是 $1-x$ 与 $e^{i\delta_L}-xe^{i\delta_R}$。把各指数之差写成正弦，可见两者非零时方向差模 $\pi$ 等于 $(\delta_L+\delta_R)/2$。因此只有 $(h_L,h_R)=(1,1)$ 给直角。其第二切向是第一切向的 $i$ 倍，速度相等。大圆上除 $q=\pm1$ 两个静止点外皆可。该类占 $24^2=576$ 个有序门对。

最后，两侧位数若都属于 $\{0,3\}$，两个门字在整个 $S^3$ 上给同一终端映射。写 $\ell,r$ 为 $A$ 的左右三符号向量，$R_q r=qrq^{-1}$。当两个位数相同时，$B$ 的切向与 $A$ 的切向共线。当一个为零、另一个为三时，两切向去掉同一尺度及可能的总符号，分别为 $\ell-R_qr$ 与 $\ell+R_qr$，由于两向量 $\ell,r$ 等长，它们正交。所有满足 $R_q r\ne\pm\ell$ 的起点都给真正的转向，且两轴速率相等恰当 $\ell\cdot R_qr=0$。该类占 $2\cdot8^2=128$ 个有序门对。

这样，全部 $64^2$ 对中恰有 $704$ 对容许某个非退化直角重逢起点。各个运动段在自身生成流下速率恒定，每个门字都各用两拍走 $A$ 与 $B$。因此选足够长的 $D$ 使速度均小于一时，两条路线在乘积度规 $-dt^2+d\ell^2$ 中累积相同的固有时，即使两轴速度彼此不同也成立。

`CERT` 在书库根目录运行 `python3 books/omega-unification/replay/native-four-tick-reunion.py`，可用 Python 标准库逐拍核对两条路线的球面节点、标架和 FRACTRAN 整数。程序对全部 4096 个有序门对计算左右相对因子，在24 个有符号 Hurwitz 起点中的每一个数出 96 对全空间重逢和 72 对等速大圆重逢；对固定起点 $q=(3+4k)/5$，再从两个终点直接求弦长八次矩并与相对因子算法对照。[复算源码](https://github.com/the-omega-institute/trureturing-books/blob/0910e4e72557c38e6b7469f8909c2ec78a470a20/books/omega-unification/replay/native-four-tick-reunion.py)

<a id="four-turn-gates-native-four-tick-fractran-address-trace"></a>

**一次与两次转向的四拍重逢能否由一个整数 FRACTRAN 程序实际读出？** `MODEL` 在[原生四拍路线](#mirror-arc-native-gate-right-turn-clock-reunion)中，用 §38.18 的六素数 $2,3,5,7,11,13$ 编译两侧相同的三爻。正号置位，六素数乘积为 $M=30030$。四个实验室地址 $(+++),(++-),(+-+),(+--)$ 分别为 $30030,462,910,14$。取一个普通有序 FRACTRAN 程序，每步使用从左到右第一条使当前整数乘积仍为整数的分式。每次成功转移时，先从转移前的整数 $n$ 读出 $\gcd(n,M)$，再在球面寄存器上施加这个地址的双侧门。

$$
\left(\frac{19}{17},\ \frac{23}{1235},\ \frac{29}{23},\ \frac{47}{13398},\
\frac{37}{1023},\ \frac{41}{37},\ \frac{43}{2665},\ \frac{47}{602}\right).
$$

`ARGUED` 两条整数轨迹可以逐项乘回核验。

| 选路标记 | 含停机值的整数轨迹 | 四次门地址 |
| --- | --- | --- |
| $17$ | $510510,\ 570570,\ 10626,\ 13398,\ 47$ | $30030,\ 30030,\ 462,\ 462$ |
| $31$ | $930930,\ 33670,\ 37310,\ 602,\ 47$ | $30030,\ 910,\ 910,\ 14$ |

证明每步唯一，可把每个活动整数写为 $p_j a_j$，其中 $a_j\mid M$ 是表中地址。两行的阶段素数依次为 $(17,19,23,29)$ 与 $(31,37,41,43)$，全部互异且均不整除 $M$。约分前，程序分式是下一个整数除以当前整数，在末步分子取 47。约分后每个阶段素数只出现于它自身出发分式的分母，并且保留为该分母的因子。在该状态上恰有一个分式可用，到达 47 后全部失效。因而两次运行都从球面状态 $-k$ 与同一首拍地址出发，四拍到达球面状态 $k$ 和相同整数 47。不同的初始整数保存选路标记。步内固有时与标架输运仍由圆弧实验的插值规定。

- <a id="mirror-arc-analytic-history-quarter-dwell-threshold"></a> [已知时程只有有限个傅里叶模时，最短停留时间留下的盲区还会破坏精确辨认吗？](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#four-turn-phase-analytic-history-quarter-dwell-threshold)

- <a id="mirror-arc-phase-grid-sharp-minimax-error"></a> [每格均值相对参考格的最坏误差能否精确算出？](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#four-turn-phase-phase-grid-sharp-minimax-error)

<a id="four-turn-gates-native-suffix-traces-compose"></a>

**同端点、同钟而末标架不同的两条路，拼接同一个卦门后还能怎样比较？** `MODEL` 取[四拍重逢](#mirror-arc-native-gate-right-turn-clock-reunion)的末端算子 $P=T(-j,-j)$ 与 $Q=T(-i,-i)$，其中 $T(l,r)x=lx\bar r$。从 $-k$ 出发的单个末态在两路上都是 $k$，因此再施加同一实验室门 $S$ 后，单个末态仍相同。考察另一种可实际标定的整体读数。依次用 $1,i,j,k$ 作基准输入，各取输出沿同名基准的带符号分量并求和，就是复合算子 $SP$ 或 $SQ$ 的四维实迹。

`ARGUED` 四元数乘法给出 $\operatorname{tr} T(l,r)=4\operatorname{Re}(l)\operatorname{Re}(r)$。原来两条路的迹都为零。拼接 $S=T(u_\sigma,u_\tau)$ 后，两个迹分别为 $\sigma_j\tau_j$ 和 $\sigma_i\tau_i$，下标指三爻的相应虚部符号。64 个后缀中，有 32 个仍给相同读数，另外各有 16 个给出迹差 $+2$ 或 $-2$。例如左侧 $(+++)$、右侧 $(-++)$ 使两迹分别为 $+1,-1$。原有共轭类读数相等，在这一后续实验中已可区别。

对任一真正的四维实线性输运 $M$，只用 16 个这类后缀就可完全重建它。令两侧三爻各从 $(+++),(+--),(-+-),(--+)$ 四个取值中选择。对应四元数构成 $\mathbb R^4$ 的标准内积下的一组正交单位基。对两侧的所有组合组成集合 $\mathcal S$，由上述迹公式得到 $\operatorname{tr}(S^T S')=4\delta_{SS'}$。于是

$$
\begin{aligned}
M&=\tfrac14\sum_{S\in\mathcal S}\operatorname{tr}(SM)S^T,\\
\sum_{S\in\mathcal S}\big|\operatorname{tr}(S(M-N))\big|^2&=4\|M-N\|_F^2 .
\end{aligned}
$$

这一实验允许把“对所有后续拼接可互换”落实为一组有限的标定读数。若目标包括所有四维实线性算子，其空间有 16 维，少于 16 个固定的实迹线性读数不足以辨认全部参数。式中的精确比例也给出该线性读出在这套范数下的误差倍率。

<a id="four-turn-gates-native-reunion-sign-tag-visibility"></a>

**两条原生弧都保持相干，为什么合并记录后仍可能看不见条纹？** `MODEL` 在[四拍霍普夫重逢](#mirror-arc-four-native-ticks-horizontal-hopf-phase)中令 $C=P_2^{-1}P_1=-k$。每次制备先确定一个球面起点 $q_0=\sigma C$，其中 $\sigma=\pm1$。在同一次制备里，把两条路线等幅相干合束，以已标定的公共相位 $u$ 扫描一个输出端。选取纤维正向 $\exp(q_0 v)$，并在两种制备间校准扫描的零点和正向。两条路线取相同的动力学相位。不同起点对应分别完成的实验，探测概率在读出后合并。

`ARGUED` 两门字各走两次 $A$ 和两次 $B$，所以沿原始提升的联络积分相等，对两个起点都成立。由于 $C=\exp(q_0\sigma\pi/2)$，第 $\sigma$ 种制备的相对水平相位为 $\sigma\pi/2$。等幅合束后的概率是

$$
p_+(u\mid\sigma)=\frac{1+\cos(u+\sigma\pi/2)}{2}
=\frac{1-\sigma\sin u}{2}.
$$

令每个相位设置下两种起点均等频。合并这些记录时，每个 $u$ 的概率都为 $1/2$。若在发射前记录一个标签 $b=\pm1$，以概率 $e$ 对真实符号作独立的对称翻转，且给定真实符号后该翻转与端口结果、所选路线和相位设置均独立，则 $\mathbb E[\sigma\mid b]=(1-2e)b$。按标签分组的条纹为 $p_+(u\mid b)=[1-(1-2e)b\sin u]/2$，可见度为 $|1-2e|$。在 $u=\pi/2$，干涉仪把两种制备分别送入不同输出端，理想标签如实记录各自的起点。作为对照，同一起点内的两路若已完全退相干，两个标签子集在每个 $u$ 均给出 $1/2$。这里标签记录的是共同起点的极性，读取它不曾标记一次转向与两次转向两条路中的哪一条。

<a id="four-turn-gates-four-tick-single-shot-prime-tag"></a>

**每个零点只读一次四拍合束器，随机的探测结果还能保留素数幂极限吗？** `MODEL` 用[四拍重逢的起点极性标签](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-reunion-sign-tag-visibility)。对每个正零点纵标 $\gamma$（按解析重数）做一次独立制备，等概率选择真实起点符号 $\sigma=\pm1$，记其可能误读的标签为 $b$。标记以固定概率 $e$ 对称翻转，给定 $\sigma$ 后独立于端口。取固定整数 $m\ge2$，把扫描相位设为 $u_\gamma=\pi/2+2\gamma\log m$。在 $+$ 端口记 $Y=-1$，在另一个端口记 $Y=1$。仪表每次只记录 $bY$ 这个符号。

`ARGUED` 由 $p_+(u\mid\sigma)=(1-\sigma\sin u)/2$ 与 $\mathbb E[b\mid\sigma]=(1-2e)\sigma$，得到 $\mathbb E[bY]=(1-2e)\cos(2\gamma\log m)$。对整数高度 $X$，令 $L_X=X^{-1}\sum_{0<\gamma\le X}b_\gamma Y_\gamma$。利用[书中冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)和[附录 C.1 的显式公式](appendix-c.md)，取 $x=m^2$，可知

$$
\lim_{X\to\infty}\mathbb E L_X=-(1-2e)\frac{\Lambda(m)}{2\pi m}.
$$

若 $N(X)$ 为参与的行数，由各行独立且每行取值为 $\pm1$，Hoeffding 不等式直接给出

$$
\mathbb P\{|L_X-\mathbb E L_X|\ge\delta\}
\le 2\exp\!\left(-\frac{\delta^2 X^2}{2N(X)}\right).
$$

当 $N(X)>0$ 且 $X$ 趋于无穷时，$N(X)=O(X\log X)$。对任何固定 $\delta>0$，右端沿正整数高度可求和。先取 $\delta=1/j$，再用 Borel–Cantelli 引理，即得实际单次读数的 $L_X$ 几乎必然收敛到同一极限。$e=1/2$ 时该极限对所有 $m$ 都为零。这里零点用于设置参照相位，四拍卦门负责产生可由标签定向的四分之一圈相差，统计结论依赖逐行独立制备。

- <a id="mirror-arc-all-bilateral-native-right-turn-reunions"></a> [放开左右三爻相同的限制，64 个地址中哪些门对能在 $S^3$ 上直角重逢？](appendix-g-native-population-clock-calibration.md#four-turn-gates-all-bilateral-native-right-turn-reunions)

- <a id="mirror-arc-native-suffix-traces-compose"></a> [同端点、同钟而末标架不同的两条路，拼接同一个卦门后还能怎样比较？](appendix-g-native-population-clock-calibration.md#four-turn-gates-native-suffix-traces-compose)

## 时钟精度、分母与向量矩

<a id="mirror-arc-rational-equal-speed-approach"></a>

**在两路已经精确同钟的条件下，有理起点能否让两个方向也逐段等速？** `MODEL` 取[四拍双侧实验](#four-turn-gates-all-bilateral-native-right-turn-reunions)中只在右侧反转全部符号的门对。令 $A$ 左右三爻均为 $(+++)$，$B$ 左侧为 $(+++)$、右侧为 $(---)$。写 $\ell=r=(1,1,1)$、$R_qr=qrq^{-1}$，每拍时长 $D$，取 $\mu=\pi/(3\sqrt3D)$。在起点 $q$ 上，两轴速率分别是 $v_A=\mu|\ell-R_qr|$ 和 $v_B=\mu|\ell+R_qr|$。两门字各用两拍走每一轴，所以当两轴速度都小于一时，它们有完全相同的总固有时。另一个实验读数是 $\left|v_B^2-v_A^2\right|=4\mu^2|\ell\cdot R_qr|$。

`ARGUED` 若 $q$ 的坐标均为有理数，设 $R_qr=(x,y,z)/d$ 是最简公分母表示。平方范数为三，即 $x^2+y^2+z^2=3d^2$。模四考察，若 $d$ 偶，则三个分子都偶，违背最简性。因此 $d$ 奇，且三个分子都奇。于是 $\ell\cdot R_qr$ 的分子也是奇数，精确等速不可能。若 $q$ 的最简公分母为 $H$，四元数共轭给出 $d\mid H^2$，故平方速差至少为 $4\mu^2/H^2$。例如 $q=(-2-2i+k)/3$ 满足 $\ell\cdot R_qr=-1/9$，达到这个界。

有理制备仍能任意逼近等速。对正整数 $n$ 写 $Q+P\sqrt3=(2+\sqrt3)^n$，则 $Q^2-3P^2=1$。令

$$
H=Q^2+P^2,\qquad q=(Q^2-P^2+2PQk)/H .
$$

$P,Q$ 互素且奇偶不同，所以该单位旋子的公分母恰为 $H$。绕 $k$ 的旋转给出

$$
\ell\cdot R_qr=\frac{(3Q^2-P^2)(Q^2-3P^2)}{H^2}=\frac{2H+1}{H^2}.
$$

随 $n$ 增大，平方速差趋零。族内两切向始终非零且正交。这里精确实现的是端点与两路总计时等价，只能逼近的是两轴的局部等速。

<a id="mirror-arc-axial-rational-height-sharp-law"></a>

**沿一条固定坐标轴调节起点，局部等速的精度要付出多少分母？** `ARGUED` 沿用[右侧三爻反转实验](#mirror-arc-rational-equal-speed-approach)，把初态限制为围绕 $k$ 轴的有理单位旋子 $q=(a+bk)/H$。取 $H>0$ 为最小公分母，于是 $a^2+b^2=H^2$。用两条轴向速度的平方差定义无量纲读数 $E=|v_B^2-v_A^2|/(4\mu^2)$。转轴保留 $k$ 分量，在赤道平面上的旋转余弦为 $(a^2-b^2)/H^2$，给出

$$
E=\left|1+2\frac{a^2-b^2}{H^2}\right|=\frac{|4a^2-H^2|}{H^2}\ \ge\ \frac{2H-1}{H^2}.
$$

本原勾股三元组的斜边 $H$ 为奇数，两个直角边有一个为零时也成立。因此偶数 $2|a|$ 与 $H$ 至少相差一。小于 $H$ 时，它的平方最大为 $(H-1)^2$，大于 $H$ 时，平方最小为 $(H+1)^2$。两侧较小的平方差正是 $2H-1$。

无穷多个分母能取等。令 $Q+P\sqrt3=(2+\sqrt3)^{2m+1}$，$m\ge0$。二项式展开给出 $Q\equiv2\pmod3$。取 $a=(Q-2)/3$、$b=P$、$H=2a+1$。将 $Q^2-3P^2=1$ 代入可得 $b^2=3a^2+4a+1$，从而 $a^2+b^2=H^2$。又因 $\gcd(a,H)=1$，$H$ 确为最小分母。前两个非平凡初态为 $(8+15k)/17$ 与 $(120+209k)/241$。所以在该固定轴的全部有理制备中，随分母趋于无穷，$HE$ 的下极限恰为 $2$。该精度限制作用于局部速度读数，两条四拍路线在每次实验中的端点和总钟读数仍然严格相合。

<a id="measurement-arc-one-prime-speed-resolution-frequency"></a>

**§30.6 的一条素数弧，能以多高的频率通过局部等速检测？** `MODEL` 在[固定转轴实验](#mirror-arc-axial-rational-height-sharp-law)中，只保留[§30.6 的范数五旋子](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) $1+2k$。把其归一化后连用两次，得到单位旋子 $z=(-3+4k)/5$。第 $m$ 次实验从 $q_m=z^m$ 出发，$m=1,2,\ldots$。以 $E_m=|v_B^2-v_A^2|/(4\mu^2)$ 读取同一对四拍路线的局部速度差。若 $\alpha=\arg z$，则 $E_m=|1+2\cos(2m\alpha)|$。

`ARGUED` 对检测阈值 $0\le e\le1$，通过检测的实验占有自然密度

$$
\lim_{N\to\infty}\frac{\#\{1\le m\le N:E_m\le e\}}{N}
=\frac{\arccos((-1-e)/2)-\arccos((-1+e)/2)}{\pi}.
$$

在平面 $\mathbb Z[k]$ 上，$z=(1+2k)/(1-2k)$ 的分子与分母是互不相伴的高斯素数，因此 $z$ 的任意正整数次幂都不等于一。对任意非零整数 $h$，把 $z^{2hm}$ 从 $m=1$ 加到 $N$ 是公比异于一的有限几何级数，除以 $N$ 后趋于零。由圆周等分布判据，$2m\alpha$ 的极限分布均匀。阈值约束给出 $(-1-e)/2\le\cos(2m\alpha)\le(-1+e)/2$，两段圆弧的总长度除以整圆长度即得上式。$e$ 趋于零时，密度与 $2e/(\pi\sqrt3)$ 之比趋于一。每个正阈值都能被无穷多次达到；精确等速受有理起点的奇偶性排除。这里在固定轴轨道上按实验序号计频。

<a id="measurement-arc-pell-sharp-full-rational-speed-gap"></a>

**改变初始旋子的转轴，能在任意大的精度分母上达到局部速差的下界吗？** `ARGUED` 在[双侧反转门实验](#mirror-arc-rational-equal-speed-approach)中写 $\ell=(1,1,1)$、$q=(a+bi+cj+dk)/H$，$H>0$ 为最小公分母。定义带符号的读数 $F=\ell\cdot R_q\ell$。两段速度平方之差的绝对值为 $4\mu^2|F|$。用 $a^2+b^2+c^2+d^2=H^2$ 展开共轭，有

$$
H^2 F=6a^2+2(b+c+d)^2-3H^2 .
$$

已有奇偶性下界 $|F|\ge1/H^2$。当分子绝对值为一时，模三余数为 $2(b+c+d)^2$，故只能取 $-1$。

下面构造无穷多种取等的分母。从 $(s,H)=(1,1)$ 出发，迭代 $(s,H)\mapsto(5s+6H,4s+5H)$。直接展开可见 $2s^2-3H^2=-1$ 保持不变，$H$ 为严格递增的奇数。取 $S=\pm s$ 使 $S\equiv1\pmod3$，并令

$$
z=(S-1)/3,\qquad x+y=(2S+1)/3,\qquad x-y=H .
$$

右侧给出的和与差均为奇数，所以 $x,y,z$ 为整数。它们的和为 $S$，平方和为 $H^2/2+(2S^2+1)/6=H^2$。若有公共素因子同时整除 $H,x,y,z$，它也整除 $H,S$，这与 Pell 恒等式矛盾。因此纯单位旋子 $q=(xi+yj+zk)/H$ 的最小分母就是 $H$，代入首式精确给出 $F=-1/H^2$。开头的两个非平凡起点是 $(i-8j-4k)/9$ 与 $(81i-8j+36k)/89$。沿这族制备 $H^2|F|$ 恒等于一，固定坐标轴制备则有[一阶精度下限](#mirror-arc-axial-rational-height-sharp-law)。共同拍长取 $D>2\pi/3$ 时，两条四拍路线在每个起点都有同一端点和同一总固有时。

<a id="measurement-arc-rational-height-prime-obstruction"></a>

**能达到 $1/H^2$ 的分母有无穷多个，哪些分母一定错过？** `ARGUED` 在[有理旋子速差实验](#measurement-arc-pell-sharp-full-rational-speed-gap)中，设 $H$ 为奇数，$s=b+c+d$，记 $N=H^2F$。则

$$
s^2+3a^2=(3H^2+N)/2,\qquad N\equiv3\ \text{或}\ 11\pmod{12}.
$$

模四结论来自四个分子恰有一个奇数，所以 $a,s$ 的奇偶性相反；模三有 $N\equiv2s^2$。对任意奇素数 $p\equiv2\pmod3$，若 $p\mid s^2+3a^2$，则 $p$ 同时整除 $a,s$。否则 $s/a$ 在模 $p$ 下给出 $-3$ 的平方根，$(-1+s/a)/2$ 将是非平凡三次单位根，与 $3\nmid(p-1)$ 矛盾。因此右侧出现这种素数的一次赋值就排除该 $N$。

取 $N=-1$、$p=11$。奇分母 $H\equiv\pm2\pmod{11}$ 时分子 $3H^2-1$ 被 11 整除。每一类有 11 个模 121 的提升，因为导数 $6H$ 模 11 非零，其中恰有一个被 $121$ 整除。故在全部奇数分母中，至少 $20/121$ 的自然相对密度由此一条规则排除取等。

例如 $H=13$ 时，绝对值小于 11 的容许分子只有 $-1,3,-9$。相应右侧分别是 $253=11\cdot23$、$255=3\cdot5\cdot17$、$249=3\cdot83$，均含上述类型的一次素因子。取 $(a,b,c,d)=(-9,-6,-4,6)$，平方和为 $169$，最小分母为 $13$，得到 $N=11$。所以此分母的最小归一化速差恰为 $11/169$。

<a id="measurement-arc-native-clock-spectrum-height-doubling"></a>

**把起点的最小分母从奇数 $h$ 翻倍，能获得新的局部钟读数吗？** `ARGUED` 沿用[双侧反转实验](#measurement-arc-pell-sharp-full-rational-speed-gap)的带符号读数 $F(q)=\ell\cdot(q\ell q^{-1})$，其中 $\ell=i+j+k$。令 $\mathcal F_H$ 为最小分母恰为 $H$ 的所有有理单位旋子的 $F$ 值集合。对每个奇数 $h$ 都有

$$
\mathcal F_{2h}=\mathcal F_h .
$$

取原生 Hurwitz 单位 $t=(1+i+j+k)/2$。它与 $\ell$ 可交换，因此右乘 $t$ 或 $\bar t$ 保留完整向量 $q\ell q^{-1}$。若 $q=(a+bi+cj+dk)/h$，四个整数的平方和等于奇数平方，模四可知恰有一个为奇数。将 $qt$ 写到分母 $2h$ 上，四个分子各为这四个数的带符号和，均为奇数。若某个整除 $h$ 的奇素数整除全部新分子，右乘共轭并清去二的幂，旧分子也均被它整除，违背最小分母。因此 $qt$ 恰有高度 $2h$。

反过来，设 $q$ 最小分母为偶数 $H$。四个分子模四的平方和为零，最小性迫使它们全为奇数；模八再知 $H=2h$ 且 $h$ 为奇数。把 $qt,q\bar t$ 都写到分母 $4h$ 上。对第一组，标量分子为 $a-b-c-d$，其余三个与它的差依次为 $2(b+c),2(c+d),2(b+d)$，均被四整除。又有 $qt+q\bar t=q$，所以第二组每一项与第一组对应项之和为原奇分子的两倍。两组中恰有一组的四个分子全被四整除。所得旋子最小分母恰为 $h$，因为再出现的公因子只能是一个奇素因子，而逆乘保轴单位后它也会约去原始分母。这种简并由旋子制备的对称性决定。沿 Pell 取等族，分母为 $2h$ 时可达到的最小绝对读数同样是 $1/h^2$。

<a id="measurement-arc-octant-prime-fourth-clock-measure"></a>

**三个正交切口的八个方向在长期采样中等频，能确定起点制备分布吗？** `MODEL` 在[单条范数五弧的实验](#measurement-arc-one-prime-speed-resolution-frequency)中加上[§30.7 的八分体切割](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)。对每个正整数 $m\le N$，为固定的一对路线各取四个起点 $q=h z^m$，$h=1,i,j,k$；四个起点等权。对全部 $4N$ 次制备取平均，再令 $N\to\infty$。取单位半径和单位光速，所有制备共用拍长 $D>2\pi/3$，所以两段速度都小于一。记 $\ell=(1,1,1)$、$X=R_q\ell$，局部速差的无量纲读数为 $E=|\ell\cdot X|$。另一组按 $S^3$ 上归一化 Haar 测度制备起点。

`ARGUED` 第一组的 $X$ 总在高度 $+1,-1$ 的两条纬圈上。固定 $h$ 后，绕轴的素数旋转使平面角等分布。四个 $h$ 保留或翻转坐标符号，两个保留高度，两个翻转高度，因此极限分布可写作 $X=(\sqrt2\cos\phi,\sqrt2\sin\phi,\epsilon)$，其中 $\phi$ 均匀、$\epsilon=\pm1$ 各半且独立。Haar 组的 $X$ 均匀覆盖半径 $\sqrt3$ 的整球面。两组都在每个开八分体给出 $1/8$ 的权重，并满足 $\mathbb E[XX^{\mathsf T}]=I_3$。

在每拍内分别测得速度后，由两段速度平方之差计算 $E$。纬圈上的 $E$ 与 $|1+2\cos\phi|$ 同分布，利用 $\mathbb E[\cos^2\phi]=1/2$、$\mathbb E[\cos^4\phi]=3/8$ 及奇次矩消失，得 $\mathbb E[E^4]=19$。在均匀球面上，等厚球带面积相同，因此沿 $\ell$ 的有符号投影 $\ell\cdot X$ 均匀分布于 $[-3,3]$，有 $\mathbb E[E^4]=81/5$。四次矩相差 $14/5$。所以八分体的极限频率和二阶矩只能约束起点制备在 $X$ 上诱导的分布。即使用每条路线累计的固有时也能检验这个差别。每条路线在两种速度下各走两拍，平方速度的无序对为 $\{\mu^2(6-2E),\mu^2(6+2E)\}$，故同一制备下两条路线的总钟读数都为

$$
\tau(E)=2D\bigl(\sqrt{1-\mu^2(6-2E)}+\sqrt{1-\mu^2(6+2E)}\bigr).
$$

在 $0<E\le3$ 上，第一项的导数为正且绝对值比第二项的负导数小，因此 $\tau$ 在 $[0,3]$ 上严格递减。两种制备有不同的 $E$ 分布，故也有不同的总钟读数分布。

## 有理钟差的分母、出现频率与带符号读数

<a id="mirror-arc-rational-clock-phase-sign-decoder"></a>

**只看两个局部速度的差距大小，能知道哪一段更快吗？** `ARGUED` 在[原生反转门实验](#measurement-arc-native-clock-spectrum-height-doubling)中，带符号差为 $v_B^2-v_A^2=4\mu^2F$。对任意有理单位旋子，若把测得的无量纲绝对差写成最简正分数 $|F|=u/v$，则 $u,v$ 均为奇数，并有

$$
F=+u/v\quad\Longleftrightarrow\quad u\equiv-v\pmod4 .
$$

确实，每个制备都有产生相同向量的奇数高度表示。设该高度为 $h$，带符号分子 $N=h^2F$ 满足 $N\equiv3\bmod4$。当 $F>0$ 时，$h^2u=Nv$，故 $u\equiv-v\bmod4$；当 $F<0$ 时则 $u\equiv v\bmod4$。既约分母整除奇平方 $h^2$，分子也是奇数，两个判据不能同时成立。解码仅用精确绝对差，连制备分母也无需提供。

若观察者知道奇高度 $h$，各可能绝对差为奇数除以 $h^2$，不同值间隔至少 $2/h^2$。误差绝对值严格小于 $1/h^2$ 即可按最近值解码。以 $h=3$ 为例，$N=-9$ 与 $N=11$ 都可实现，在误差半径 $1/9$ 时存在兼容两者的中点读数。若完全放开高度，则正负两种读数的绝对值都在 $(0,3)$ 中稠密。因为有理球极参数在单位旋子球面上稠密，而连续函数 $q\mapsto\ell\cdot R_q\ell$ 的值域为 $[-3,3]$。所以精确有理表现恢复的顺序，在分母无界时没有统一的正误差容限。

<a id="mirror-arc-exact-sharp-height-factorization"></a>

**给定一个奇分母，能只用整数运算判定是否达到局部分段速度平方差的下界，并给出制备吗？** `ARGUED` 设 $H$ 为正奇数，令 $n=(3H^2-1)/2$。在[双侧反转读数](#measurement-arc-rational-height-prime-obstruction)中，用 $|F|=|v_B^2-v_A^2|/(4\mu^2)$ 表示归一化分段速差。两条四拍路线在每次类时实验中的累计固有时相同。存在一个最小分母为 $H$ 的起点达到 $|F|=1/H^2$，当且仅当 $n$ 的分解中每个 $p\equiv2\pmod3$ 的素因子指数都是偶数。

先把制备条件化成 $n=S^2+3a^2$。取等强制 $H^2F=-1$，故这个表示必要。反过来，给定表示，用 $S$ 的符号使 $S\equiv1\pmod3$（因 $n\equiv1\bmod3$）。取 $d=(S-1)/3$、$b+c=(2S+1)/3$、$b-c=H$。和与差都是奇数，故 $b,c,d$ 均为整数，且 $b+c+d=S$。直接求平方和得 $b^2+c^2+d^2=H^2/2+(2S^2+1)/6=H^2-a^2$。于是 $(a+bi+cj+dk)/H$ 是单位旋子且读数为 $-1/H^2$。若有公因子同时约去分母与四个分子，它的平方将整除 $H^2F=-1$ 的整数展开式，故此制备具有所求最小分母。

再检验这个二元表示。$n$ 为奇数且 $3\nmid n$。前文的模素数论证表明，$p\equiv2\bmod3$ 出现时须同时整除 $S,a$，迭代即知其指数为偶数。

对充分性，使用欧几里得环 $\mathbb Z[\omega]$，其中 $\omega^2+\omega+1=0$。若 $p\equiv1\bmod3$，取模 $p$ 的非平凡三次单位根 $r$，则 $\gcd(p,r-\omega)$ 的范数为 $p$。事实上，两者都在代入 $\omega\mapsto r\bmod p$ 的核中，因此最大公因子非单位；同时 $p$ 不整除 $r-\omega$，所以这个因子的范数是 $p^2$ 的非平凡真因子。把这些范数为 $p$ 的因子按指数相乘，对指数 $2e$ 的惰性素数则乘入整数 $p^e$，得到范数为 $n$ 的元素。模二商环为四元域，$1,\omega,\omega^2$ 枚举其全部非零剩余类。乘一个单位即可使所得 $x+y\omega$ 模二为一，于是 $y$ 为偶数，$n=(x-y/2)^2+3(y/2)^2$。这给出了上一步要求的 $S,a$。在 $1\le H\le999$ 的 500 个奇数中，判据选出 299 个可取等高度。

<a id="mirror-arc-native-clock-divisor-multiplicity"></a>

**能从素数分解算出指定钟读数的全部制备数吗？** `ARGUED` 把[奇分母取等判据](#mirror-arc-exact-sharp-height-factorization)扩展到带符号读数 $F=N/H^2$。固定奇数 $H>0$，取 $|N|<3H^2$、$N\equiv3$ 或 $11\bmod12$。定义 $M=(3H^2+N)/2$、$K=(3H^2-N)/4$。令 $f(t)=\sum_{d\mid t}\chi_{-3}(d)$，其中 $\chi_{-3}$ 对剩余类 $0,1,2\bmod3$ 分别取 $0,1,-1$。先计所有平方和为 $H^2$ 的有符号整数四元数组，允许有公因子。给出该读数的数量为

$$
C(H,N)=
\begin{cases}
12f(M)f(K),&3\mid N,\\
6f(M)f(K),&3\nmid N .
\end{cases}
$$

令 $s=b+c+d$、$u=b-c$、$v=c-d$。读数与归一化条件化成 $s^2+3a^2=M$ 及 $u^2+uv+v^2=K$。逆向重建只需 $c=(s-u+v)/3$ 为整数，此时 $b=c+u$、$d=c-v$。两个范数方程保证 $s^2\equiv(u-v)^2\bmod3$。若 $3\mid N$，余数均为零，所有配对都可用；否则 $(u,v)\mapsto(-u,-v)$ 使每个 $s$ 恰有一半配对可用。

由 Eisenstein 整数唯一分解，正整数 $t$ 的范数表示数为 $6f(t)$。六个单位给出因子六，分裂素数指数 $e$ 在两个共轭因子间有 $e+1$ 种分法，惰性素数须有偶指数，分歧素数三只有一种分法。第二个方程直接有 $6f(K)$ 个解。$M$ 为奇数，模二恰有三种非零单位类，取元素模二为一的那一类正好对应 $s^2+3a^2=M$ 的有符号解，因此第一个方程有 $2f(M)$ 个解。合并并施加模三条件即得上式。

取不满足上述同余条件的读数时，约定 $C=0$。若只取最小分母恰为 $H$ 的制备，数量为 $\sum_{e\mid H,\,e^2\mid N}\mu(e)\,C(H/e,N/e^2)$，此处 $\mu$ 为算术 Möbius 函数。四个分子同时含因子 $e$ 时，除去它使高度除以 $e$、整数读数分子除以 $e^2$，故可反演计数。例如 $H=3,N=-1$ 给出 $24$ 个有符号制备，$H=13,N=11$ 给出 $48$ 个。若观察者把 $q$ 与 $-q$ 识别为同一旋转，每一项计数都除以二。

<a id="mirror-arc-zero-density-sharp-rational-heights"></a>

**按分母高度取样，达到最优局部速差的制备高度有多常见？** `ARGUED` 从所有不超过 $X$ 的正奇数中等权取 $H$。称 $H$ 可取等，若有最小分母恰为 $H$ 的有理单位旋子给出 $|F|=1/H^2$。用[惰性素数障碍](#measurement-arc-rational-height-prime-obstruction)可证明：可取等高度有无穷多个，但在全部奇数中自然密度为零。

对每个素数 $p\equiv11\pmod{12}$ 都有 $p\equiv2\pmod3$，而二次互反律给出 $(3/p)=1$。故 $3H^2-1$ 模 $p$ 有两个非零单根，每个根的 $p$ 个模 $p^2$ 提升中恰有一个仍为根。取等要求 $H^2F=-1$，因此 $H$ 必须避开模 $p^2$ 下使 $v_p(3H^2-1)=1$ 的 $2(p-1)$ 个剩余类。对任一有限的这类素数集 $P$，中国剩余定理给出所有初筛条件同时满足的奇数相对密度

$$
\prod_{p\in P}\left(1-\frac{2(p-1)}{p^2}\right).
$$

可取等高度的上密度至多是这项乘积。固定模数 $12$ 的等差数列 Mertens 公式给出 $\sum_{p\le y,\ p\equiv11\bmod12}1/p=\tfrac14\log\log y+O(1)$，见 [Languasco 与 Zaccagnini 的公式](https://arxiv.org/abs/0906.2132)。因此令 $P$ 逐渐包含该剩余类的全部素数时，乘积趋于零。此处先对固定有限 $P$ 令 $X\to\infty$。前述 Pell 序列给出的每个高度仍精确取等，密度描述的是按高度等权取样的结果。

<a id="mirror-arc-fixed-quadratic-speed-precision-density"></a>

**若允许常数倍的误差，会有正比例的分母达到二次精度吗？** `ARGUED` 固定实数 $B>0$。在所有正奇数高度 $H$ 中，存在最小分母为 $H$ 的有理单位旋子且 $|F|\le B/H^2$ 的高度，仍具有相对自然密度零。这个结论把[精确取等的零密度](#mirror-arc-zero-density-sharp-rational-heights)扩展到每个固定精度常数。

只需考察有限多个非零整数 $N=H^2F$，满足 $|N|\le B$ 且 $N\equiv3$ 或 $11\pmod{12}$。它们均非有理平方，因为两种余数都等于 $3\bmod4$。固定一个这样的 $N$。我们需要一条既满足 $p\equiv2\pmod3$ 又使 $-3N$ 成为非零平方剩余的素数等差数列，从中略去有限多个整除 $6N$ 的素数。

若 $-3N$ 是整数平方，任取 $p\equiv5\pmod6$ 即可。其余情形取 $\mathbb Q(\sqrt{-3N})$ 的二次特征 $\chi$ 与 $\mathbb Q(\sqrt{-3})$ 的二次特征 $\psi$。在两基本判别式绝对值的最小公倍数的单位群上，它们都是非平凡特征，而且不同，因为两个平方类之比 $N$ 不是有理平方。因此 $\ker\chi$ 中存在 $\psi=-1$ 的单位剩余类，否则两个指数二的核必相等，特征也相等。在选定的素数类上，$\psi(p)=-1$ 给出 $p\equiv2\bmod3$，而 $\chi(p)=1$ 给出所需的平方剩余。

对其中每个素数，$3H^2+N\equiv0\bmod p$ 有两个单根，因为 $(3H)^2\equiv-3N\bmod p$。若 $p$ 恰整除 $3H^2+N$ 一次，恒等式 $s^2+3a^2=(3H^2+N)/2$ 即不可能成立。沿这条固定等差数列的素数倒数之和发散，前文的有限中国剩余筛于是给出固定 $N$ 的上密度零。最后对允许的有限个 $N$ 取并集。Pell 初态仍给出无穷多个 $H$ 上的精确 $1/H^2$ 读数，而对高度等权取样时，任何固定 $B$ 的成功比例都趋于零。

<a id="mirror-arc-native-speed-cubic-prime-readout"></a>

**同一对四拍路线能用局部钟速读出素数幂频率吗？** `MODEL` 取[原生双侧反转实验](#mirror-arc-rational-clock-phase-sign-decoder)的有符号读数 $F=(v_B^2-v_A^2)/(4\mu^2)$。拍长固定为 $D>2\pi/3$。给定一个单位旋子，把它四个实坐标的全部 $24$ 种排列和 $16$ 种符号选择作为等权初始制备，每次都运行相同的两条路线。某些制备在坐标上可以重复。用 $\mathbb E$ 表示这 $384$ 次制备的平均。

`ARGUED` 令 $p_j=\sum_{r=0}^3 q_r^{2j}$，所以 $p_1=1$。上述制备给出

$$
\mathbb EF=0,\qquad \mathbb EF^2=3,\qquad
\mathbb EF^3=30-120p_2+96p_3.
$$

为检验公式，把本次排列的坐标记为 $(a,b,c,d)$。有 $F=4a^2-1+4K$，其中 $K=bc+bd+cd$。先固定四个坐标的绝对值和标量位置，按符号取平均。$K$ 的前三个矩依次为 $0$、$b^2c^2+b^2d^2+c^2d^2$、$6b^2c^2d^2$。将它们代入 $F$ 的前三次幂，再对四种标量位置等权平均，即得上式。对轴向种子 $q=\cos(\theta/2)+k\sin(\theta/2)$，令 $u=\cos^2(\theta/2)\sin^2(\theta/2)$，则 $p_2=1-2u$、$p_3=1-3u$，因此 $\mathbb EF^3=6\cos(2\theta)$。

固定整数 $m\ge2$，在每个正零点纵坐标 $\gamma$ 所在的实验行上预设 $\theta=\gamma\log(m)/2$，按解析重数计数。结合[仓库冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)与[附录 C.1 的显式公式](appendix-c.md)，得到

$$
\frac1T\sum_{0<\gamma\le T}\frac{\mathbb E_\gamma F^3}{6}
=-\frac{\Lambda(m)}{2\pi\sqrt m}+O_m\!\left(\frac{\log^2 T}{T}\right).
$$

这里每次两条路线的累计固有时相同。测量使用拍内分段平方速差，零点纵坐标和制备角由外部给定。

<a id="mirror-arc-cubic-clock-sharp-axial-trough"></a>

**在上一实验中，波形的正峰和负峰都能用有理起点精确制备吗？** `ARGUED` 对[三次钟读数](#mirror-arc-native-speed-cubic-prime-readout)写 $C=\mathbb EF^3/6$、$y_i=q_i^2$。四个 $y_i$ 非负且和为一，$C=5-20\sum_i y_i^2+16\sum_i y_i^3$。其值域为 $[-1,1]$。正峰出现在坐标平方为 $(1,0,0,0)$ 或 $(1/4,1/4,1/4,1/4)$ 的排列上，具有有理制备。负峰只出现在 $(1/2,1/2,0,0)$ 的排列上，其中非零旋子坐标的绝对值为 $1/\sqrt2$。

为核查端点，在每个单纯形面的相对内部施加拉格朗日乘数。每个正坐标都满足同一方程 $48y^2-40y=\lambda$。若 $k$ 个正坐标相等，$k=1,2,3,4$ 时 $C$ 分别为 $1,-1,1/9,1$。若出现两种不同值，其和为 $5/6$。结合总和为一及重数，可能的正坐标只有 $(2/3,1/6,1/6)$ 和 $(3/4,1/12,1/12,1/12)$ 的排列，分别给出 $-1/9,1/9$。连续性给出完整值域。

对轴向有理种子 $q=(a+bk)/H$，取 $H$ 为最小分母并记 $d=\bigl||a|-|b|\bigr|$。本原勾股制备有一奇一偶的两个直角边，故 $1\le d\le H$。倍角公式给出

$$
1+C=\frac{2(a^2-b^2)^2}{H^4}=\frac{2d^2(2H^2-d^2)}{H^4}\ \ge\ \frac4{H^2}-\frac2{H^4}.
$$

右侧由 $d^2(2H^2-d^2)$ 在此范围单调得出。无穷多个高度取等：令 $s+H\sqrt2=(1+\sqrt2)(3+2\sqrt2)^n$，取 $a=(s+1)/2$、$b=(s-1)/2$。$s^2-2H^2=-1$ 给出 $a^2+b^2=H^2$，相邻整数互素，$d=1$。前三个非平凡高度为 $5,29,169$。因此即使连续目标波形在负峰取到 $-1$，有理轴向实验在每个有限高度仍有可量化的偏差。

<a id="mirror-arc-two-unsigned-speed-reads-prime-signal"></a>

**取绝对值的观察者，最少需要哪些制备来读出同一轴角的素数幂信号？** `MODEL` 在[三次矩实验](#mirror-arc-native-speed-cubic-prime-readout)中取 $q=a+bk$，$a=\cos(\theta/2)$、$b=\sin(\theta/2)$。令 $x=\cos\theta$、$y=\sin\theta$。把两非零位置之一移到标量位置，得到带符号的分段平方速差 $1+2x$ 或 $1-2x$。把两者都放入虚部并选择相对符号，则得到 $-1+2y$ 或 $-1-2y$。即使有零坐标或取值重合，按制备重数计，这四种结果各占四分之一。可分别采用 $a+bk$、$b+ak$、$ai+bj$、$ai-bj$。

`ARGUED` 若仪器只给无符号的归一化局部速差，保留前两个设置，记 $E_1=|1+2x|$、$E_2=|1-2x|$。则

$$
\cos(2\theta)=\frac{E_1^2+E_2^2-6}{4}.
$$

所以即使丢失两个数之间的次序，也可重建高度和中的每一项。若各读数受绝对值不超过 $\eta$ 的扰动，因 $E_1+E_2\le4$，上式的绝对误差至多 $2\eta+\eta^2/2$。这对所有实轴角成立，解码时无需输入 $\theta$。

在只准从上述四个设置中预选一个、仪器只读大小、角度未知且可连续变化时，一次读数不足。对设置 $|1+2x|$，$x=0,-1$ 都给出一，而目标 $\cos(2\theta)$ 分别为 $-1,1$。对 $|1-2x|$ 取 $x=0,1$；对 $|-1\pm2y|$ 可类似取 $y=0,\pm1$。故在这个仪器范围内，两次是最少的。若已知起点有理且读数精确，则[模四判据](#mirror-arc-rational-clock-phase-sign-decoder)可从 $E_1$ 恢复带符号的 $1+2x$，一个设置即能算出目标。

<a id="mirror-arc-unsigned-axial-phase-collision"></a>

**从钟速大小能否重建整个轴向角？** `MODEL` 沿用[四种无符号读数](#mirror-arc-two-unsigned-speed-reads-prime-signal)。令 $x=\cos\theta,\ y=\sin\theta$，先记录带有设置标签的一对数 $U=|1+2x|,\ V=|1+2y|$。相位按 $2\pi$ 取模。

`ARGUED` 除了 $(-1,0)$ 和 $(0,-1)$ 同给 $(U,V)=(1,1)$，这对读数唯一决定圆上的点。事实上，同一 $U$ 要求 $x'=x$ 或 $x'=-1-x$，同一 $V$ 要求 $y'=y$ 或 $y'=-1-y$。只在一个坐标取第二种值且仍在单位圆上，必有该坐标不变。两个坐标都取第二种值时，两单位圆方程相减得 $x+y=-1$，再代回得到 $xy=0$。因此只在读到 $(1,1)$ 时补测 $|1-2x|$ 即可，它在两点分别为 $3$ 和 $1$。

即使第二次设置允许根据第一次的数值选择，在连续角的全域上，最坏情形仍需三次。由坐标和符号对称性，第一次可取 $U$。若 $U=1$，候选有 $(-1,0),(0,-1),(0,1)$ 三点。余下三种设置在这三点上各只给出两个不同的值。若已知轴向单位旋子 $a+bk$ 的 $a,b$ 都有理，则 $x=a^2-b^2$ 不能等于零，因为这将给出 $a^2=1/2$。上述二读数在这一域上处处唯一。此精确辨认仍有精度限制。轴向有理单位旋子在单位圆上稠密，故其倍角能任意接近缺失方向 $(0,-1)$。所得读数任意接近可实现方向 $(-1,0)$ 的读数，而两方向的欧氏距离趋于 $\sqrt2$。即使两次局部读数都有同一对误差界，也没有随该误差界趋零而对整个有理域一致趋零的方向恢复误差保证。

## 有理标架平均与黎曼零点的角向读出

<a id="mirror-arc-octant-angular-clock-common-slope"></a>

**遮住前两对零点以后，钟计数的平均斜率和波动怎样变化？** `ARGUED` 对[两对零点的八次角权](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-positive-angular-two-nulls)，线性基准仍为 $X/\pi$。事实上，取任意固定、均值为一、有界变差的偶周期角权 $w$（周期 $2\pi$）。记 $C_w(X)$ 为既约分母不超过 $X$ 的正边界钟之加权和。则

$$
C_w(X)=X/\pi+O\!\left((\|w\|_\infty+\operatorname{Var}(w))\sqrt X\log(2X)\right),\qquad X\ge2 .
$$

为看清角度，把勾股参数写为 $m>n>0$，$\vartheta=\arg(m+in)\in(0,\pi/4)$。两条有序直角边对应的角权都是 $w(8\vartheta)$，因为交换把四倍角变为它的负值模 $2\pi$。给定任意前缀扇区 $0<\vartheta\le u\le\pi/4$，先数 $m^2+n^2\le Y$ 且 $m,n$ 奇偶不同的格点。两种模二格类合占面积的一半，所得为 $uY/4+O(\sqrt Y+1)$，误差对 $u$ 一致：每个格类用边长二的方格覆盖，只有沿两条直边及圆弧的 $O(\sqrt Y+1)$ 个边界格可能影响计数。再按奇公因子作莫比乌斯反演并乘二，扇区原始有序读数为 $4uX/\pi^2+O(\sqrt X\log(2X))$。这里用了 $\prod_{p>2}(1-p^{-2})=8/\pi^2$。对这个一致的前缀估计按角权作分部求和，主项系数为 $(4/\pi^2)\int_0^{\pi/4}w(8u)\,du=1/\pi$，误差按总变差控制；取扇区端点的单侧极限也服从同一界。

对于上述八次权，令 $E_w(X)=C_w(X)-X/\pi$。第三对零点处的累计计数留数模大于 $0.15217869067$。沿用[非负 Mellin 积分的双侧论证](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-two-sided-first-zero-bound)，得到

$$
\limsup_{X\to\infty}E_w(X)/X^{1/4}\ge0.15217869067,\qquad
\liminf_{X\to\infty}E_w(X)/X^{1/4}\le-0.15217869067 .
$$

应用时只需在实半轴 $s>1/4$ 延拓，$s=1$ 的极点已减去，$s=1/4$ 本身正则。正阶角特征的 Hecke 分子为整函数，分母的非平凡零点位置使用书中经典 RH。等权读数在同一枚第三零点的留数模介于 $0.06565043827$ 与 $0.06565043829$。因此，在相同线性主项下，被保留的这个特定频率放大到原来的 $2.318$ 倍以上。总误差还同时受其他频率影响。

<a id="mirror-arc-rational-angular-frame-averages"></a>

**把观察标架转几次再作正权平均，能保证读回等权钟计数吗？** `MODEL` 保持有理边界点不动，将角响应 $w(4\alpha)$ 的探测器转过物理角 $\delta_j$，记录 $w(4\alpha-4\delta_j)$。容许权函数整体的标定初相未知。要求对每个均值为一、次数至多为 $d$ 的角响应，以及每个方向，都以同一组非负读数权恢复常数一。于是逐点恢复的等权计数也恢复了[被角向选择消去的零点信号](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-positive-angular-two-nulls)。

`ARGUED` 记不同的有效节点为 $z_j=e^{4i\delta_j}$，正权为 $b_j$。判据是 $\sum b_j=1$ 且 $\sum b_jz_j^k=0$ 对 $1\le k\le d$ 成立。充分性来自有限傅里叶展开；必要性只需用带任意初相的非负测试权 $1+\cos(k\theta+\beta)$。负频率由共轭恢复。对任意实旋转角，最少需要 $d+1$ 次。事实上，函数 $1,z,\ldots,z^d$ 在该离散测度中有单位 Gram 矩阵，所以至少要有 $d+1$ 个节点；均匀正多边形达到此数。

若要求每个物理标架都有有理坐标，即 $\cos\delta_j,\sin\delta_j\in\mathbb Q$，三次和八次角响应所需的最少次数分别增至 **七次和十七次**。证明所用的是四倍角节点：等式 $\cos4\delta=1-8\cos^2\delta\sin^2\delta$ 和 $\sin4\delta=4\cos\delta\sin\delta(\cos^2\delta-\sin^2\delta)$ 给出 $z_j\equiv1\bmod 8$。这里在分母为奇数的有理高斯数中取同余，有理单位圆的既约勾股分母为奇数，两坐标的分子至少一个为偶数。

设节点数为 $n$ 且 $d<n\le2d$。首一多项式 $P(z)=\prod_{j=1}^n(z-z_j)$ 在所有节点为零，故离散平均 $z^{-d}P(z)$ 得零。其所有幂都在 $[-d,d]$ 内，矩条件说明所得平均恰为 $P$ 的 $d$ 次项系数。然而 $P(z)\equiv(z-1)^n\bmod8$。依次取 $n=d+1,\ldots,2d$，$\binom nd$ 模八在 $d=3$ 时为 $4,2,4$，在 $d=8$ 时为 $1,5,5,7,7,3,3,6$；均与零矛盾。

两个下界都可用有理正权取到。令 $e^{i\delta}=(64+im)/(64-im)$。三次用 $m=0,7,15,22,31,40,51$；八次用 $m=0,3,6,9,12,15,18,21,25,28,32,36,40,44,48,53,58$。以 $1,\Re z,\Im z,\ldots,\Re z^d,\Im z^d$ 为矩行，解有理线性系统，右侧为 $(1,0,\ldots,0)^{\mathsf T}$。两组最小权重分别在 $(.1284,.1285)$ 与 $(.0456,.0457)$ 内，所有等式均可用分数逐项核对。这里的控制是假定能另行设置所列有理标架，实际门库能合成哪些标架属于装置条件。

<a id="mirror-arc-rational-angular-all-degrees"></a>

**上一实验所需的七次和十七次，是否来自同一条计数律？** `ARGUED` 对每个整数 $d\ge1$，在[有理物理旋转的四倍角读出](#mirror-arc-rational-angular-frame-averages)中，精确恢复所有次数至多为 $d$ 的均值所需的最少标架数恰为 $2d+1$。

::: {.theorem #thm-ou-dyadic-central-elementary title="中央基本对称和非零" lean="D5/S3/Analytic/Interpolation/DyadicCentralElementary.central_elementary_ne_zero"}
设 $R$ 为特征零交换整环，$2$ 在 $R$ 中不可逆。对任意非负整数 $d$ 以及任意 $u_1,\ldots,u_{2d}\in R$，令 $z_j=1+4u_j$。则
$$
\sum_{\substack{S\subseteq\{1,\ldots,2d\}\\ |S|=d}}\prod_{j\in S} z_j\ne0.
$$
求和按指标的子集进行，允许不同指标取相同的值。
:::

::: proof
令 $V$ 为 $\binom{2d}{d}$ 中因子 $2$ 的指数。展开乘积后，常数项为该二项式系数，每个含 $h\ge1$ 项扰动的单项式有系数 $4^h\binom{2d-h}{d-h}$，可被 $2^{V+1}$ 整除。若总和为零，约去 $2^V$ 就得到一个奇整数在 $R$ 中是 $2$ 的倍数，从而 $2$ 可逆。应用时取奇分母高斯有理数环，其中 $2$ 不可逆，且本文的四倍角节点满足 $z_j-1\in8R\subseteq4R$。这给出下界论证所需的非零系数。正权标架的构造见下文。
:::

假设至多 $2d$ 个节点可行，把节点列表用 $1$ 补至 $2d$ 项以构造首一多项式 $P(z)=\prod_{j=1}^{2d}(z-z_j)$。补项只是加在多项式中。原来每个实测节点仍是根，故对原数据取平均有 $\sum b_j z_j^{-d}P(z_j)=0$。从 $-d$ 到 $d$ 的矩条件迫使 $P$ 的中心系数为零。这一系数等于 $(-1)^d e_d(z_1,\ldots,z_{2d})$，其中 $e_k$ 是基本对称多项式。

令 $t_j=z_j-1$。在奇分母高斯有理数环中有 $t_j\in8\mathbb Z_{(2)}[i]$。选定含 $h$ 个 $t$ 的因子后，其余单位因子的选法给出

$$
\frac{e_d(1+t_1,\ldots,1+t_{2d})}{\binom{2d}{d}}
=1+\sum_{h=1}^d \frac{(d)_h}{(2d)_h}\,e_h(t_1,\ldots,t_{2d}),
$$

其中 $(a)_h=a(a-1)\cdots(a-h+1)$。分母 $(2d)_h$ 中有 $\lceil h/2\rceil$ 个偶因子。各自提出二以后，剩余的这些因子恰是 $(d)_h$ 开头的 $\lceil h/2\rceil$ 项，其余分母因子均为奇数。故该比值的分母中至多有 $2^{\lceil h/2\rceil}$ 的二幂。$e_h(t)$ 能被 $8^h$ 整除，所以右侧每个修正项都能被二整除。整个中心系数除去二项式系数和符号后模二等于一，必不为零，得到矛盾。

为证上界，先在单位圆上放 $2d+1$ 个等距的有效节点。实矩行 $1,\Re z,\Im z,\ldots,\Re z^d,\Im z^d$ 构成可逆方阵：非零 $d$ 次三角多项式乘 $z^d$ 后成为次数至多 $2d$ 的多项式，不能在这些节点全为零。相应权重全为 $1/(2d+1)$。矩阵的逆在这些节点附近连续，充分小的扰动仍给出正权。有理物理旋转 $(1+iu)/(1-iu)$、$u\in\mathbb Q$ 在圆上稠密，四次幂也稠密。因此每个节点都可独立换作足够近的有理标架四次幂。矩阵和右侧随之都是有理数，解出的正权亦全为有理数。

## 有限门制备与球面时钟场

<a id="mirror-arc-hexagram-prime-lapse-calibration"></a>

**若 §38.18 的六十四卦门能到达的每只静止钟都同速，还能漏掉哪一片空间？** `MODEL` 在[正交光程无法测出共形钟速的模型](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-light-conformal-clock-rates)中，取

$$
V(n)=1+\eta n_1n_2n_3,\qquad |\eta|\le1 .
$$

由 $|n_1n_2n_3|\le1/(3\sqrt3)$，这是正钟速。由带符号旋子 $q=1$ 开始，卦门作 $q\mapsto lq\bar r$，把 $H(q)=qi\bar q/\|q\|^2$ 选为接收钟的位置。读同一路线上的两个相继脉冲，按两地静止钟的接收周期与发射周期之比记录 $V(H(q))/V(e_1)$。[原生卦门的六个有向轴](#mirror-pole-marking-hexagram-hours)

`ARGUED` 任意多次卦门只产生赫维茨单位，它们的共轭作用由坐标循环置换与偶数次变号生成。因而从单位初值选出的接收钟只能在六个坐标轴端，全部给出周期比一。上述 $V$ 在整个四面体旋转群下也不变。对这种对称性的球面多项式，没有次数一或二的非恒定例子：偶数次变号消去一次项和全部混合二次项，循环置换给三个平方项相同系数，而球面上平方和为一。因此三次是可以隐藏此种对称钟差的最低次数。

再允许[§30.6 的范数五素旋子](#mirror-arc-prime-throat-signed-octant-word)左乘，其六个轴向选项为 $1\pm2i,1\pm2j,1\pm2k$。即使前后免费插入任意卦门，单枚素旋子 $p$ 只能使末态成为 $h_1 p h_2$，其中 $h_1,h_2$ 是赫维茨单位。$h_2$ 先把被共轭的 $i$ 送到某个带符号坐标轴；$p$ 绕一个坐标轴旋转，所得向量至少有一个零坐标，$h_1$ 仍保留这项性质。这些钟依旧读一。

两枚素旋子就足够。依次左乘 $1+2k$ 与 $1+2i$，得 $q=1+2i-4j+2k$，霍普夫位置为 $(-15,-12,16)/25$。那里相对于 $e_1$ 的脉冲周期比为 $1+(2880/15625)\eta$。只要 $\eta\ne0$，两步就使隐藏钟差显现，一步的下界说明它已最短。这里的门数计算的是把接收器指向指定位置的代价，脉冲时间在制备完成后测量。

<a id="mirror-arc-two-prime-gate-lapse-tomography"></a>

**把[两素数门的钟差检验](#mirror-arc-hexagram-prime-lapse-calibration)用于任意球面多项式钟场，可完整恢复到几次？** `MODEL` 固定发射钟 $e_1$，以 $V(e_1)$ 为单位，逐点记录正的周期比 $V(x)/V(e_1)$。原生卦门免费，额外允许至多两枚范数五旋子。每一类原生共轭都把六枚素旋子置换为同一集合；把其间的原生因子移到字的两端，只须从六个有向轴逐次作轴向旋转。由此可达点数在零、一步、两步时分别为 $6,30,150$。两步清单可由下列五种坐标取全部排列和符号形成：

$$
(25,0,0),\ (15,20,0),\ (7,24,0),\ (12,15,16),\ (9,12,20)
$$

每个三元组都除以 $25$。例如把第一轴转动 $(y,z)\mapsto((-3y\mp4z)/5,(\pm4y-3z)/5)$ 及其坐标循环依次施于六个起点，便可逐项核实。两步清单包括少走的路线。

`ARGUED` 零、一步、两步可唯一确定的最高球面总次数分别为 **一、二、八**。零步由各轴正负差恢复线性项，$xy$ 在轴上消失。一步再以同一坐标平面内的两种符号分离混合二次项，轴端已确定纯平方与常数在球面上的组合。三次的 $xyz$ 仍在一步清单处处为零。

两步时按三个坐标的符号奇偶分解。含 $k$ 个奇坐标的分量是这些坐标的乘积，再乘 $X=x^2,Y=y^2$ 的多项式，总次数至多 $\lfloor(d-k)/2\rfloor$，因为 $z^2=1-X-Y$。全部符号均有读数，故各分量可分别求出。给出一个整数秩证书：取上述五种整数三元组的非负排列去重，按字典序排列，保留前 $k$ 个坐标都非零的行。取列 $X^iY^{s-i}$，依次增加 $s$，同一 $s$ 内递增 $i$；在整数坐标的平方处求值只按列改变尺度。模素数 $65537$ 自上而下保留使秩增加的行。$d=8$ 时结果如下；坐标置换覆盖同一 $k$ 的所有奇偶类。

| $k$ | 列数 | 所选方阵的行列式模 $65537$ |
| ---: | ---: | ---: |
| 0 | 15 | 28400 |
| 1 | 10 | 40747 |
| 2 | 10 | 51354 |
| 3 | 6 | 57365 |

$d=9$ 时 $k=0,2$ 沿用表中结果，$k=1$ 有 15 列，行列式为 $7240$。$k=3$ 的 10 列中，依次扫描所有行保留增秩行，再删去编号 8 的列（从 0 编号），九阶子式为 $14782$。恰有一个球面零方向。写 $p=x^2y^2+y^2z^2+z^2x^2,\ q=x^2y^2z^2$，它由下式张成：

$$
xyz\,(9974016-56250000p+244140625q).
$$

在含零坐标的三类上前因子消失；余下两类代入括号都为零。该球面函数在一般位置非零，故配合子式也给出九次情形的精确核维数。将它乘以足够小的非零系数加入常数正钟，所有 150 个周期比仍等于一。

<a id="mirror-arc-prime-gate-exact-denominator-depth"></a>

**若接收钟的位置已经给出，有办法读出它到六个原生轴端的最短素旋子路线吗？** `MODEL` 沿用[两门取样](#mirror-arc-two-prime-gate-lapse-tomography)的六个范数五转动，原生门可免费把起点选在任一有向轴端。所有原生标架变换均可移到素数门字的两端，并相应置换轴向门。先固定外部标架，把路线记录为对空间方向逐次施行的轴向转动。

`ARGUED` 能恰好到达的有理单位方向，恰为最小公分母是五的幂的那些方向。若最小分母为 $5^d$，最短素数门数就是 $d$。每一步的转动矩阵分母为五，给出门数下界。为构造最短路线，写 $n=(A,B,C)/5^d$，其中 $d>0$ 且三个分子不都被五整除。因三平方和为 $5^{2d}$，平方模五只能取 $0,1,4$，必有恰一个坐标被五整除；循环置换坐标，设它为 $A$。于是 $B,C$ 都是模 $25$ 的单位，且 $B^2+C^2=0\bmod25$。故 $C/B$ 只能为 $7$ 或 $-7\bmod25$：$(v-7)(v+7)$ 被 $25$ 整除，两个因子不可能同时被五整除。

选绕第一轴的门，将分子写在分母 $5^{d+1}$ 上，三元组为 $(5A,-3B\mp4C,\pm4B-3C)$。若 $C/B=7\bmod25$，选 $(-3B+4C,-4B-3C)$，其两项均被 $25$ 整除；另一根选相反的门。所得三坐标一同约去 $25$，分母至多为 $5^{d-1}$，逆向做一步的分母下界又保证恰为 $5^{d-1}$。绕此轴的另一门会在横向留下模五非零的项；绕其他轴的四门把一个五的倍数与一个单位混合，也留下模五非零的项。因此后五者全把分母提升到 $5^{d+1}$，退层门唯一。重复退层直至分母一，倒序取逆门即得路线。

每个轴端的六门中有两门固定该点、四门生成不同的一层点。每个更深的点有一条退层边、五条升层边；两个升层结果若相同，唯一退层门也必须相同。故最小深度恰为 $d\ge1$ 的点数是 $24\cdot5^{d-1}$，至多 $d$ 步的点数是 $6\cdot5^d$。该唯一性描述固定标架下的素数转动路径。插入免费的卦门或选用不同地址来实现同一转动，仍可有多套控制记录。

<a id="mirror-arc-two-prime-gate-positive-cubature"></a>

**若观察者只要整个球面的平均钟速，同样的两枚素数门能测到多高的次数？** `MODEL` 对[两步可达的 150 个钟点](#mirror-arc-two-prime-gate-lapse-tomography)，在每一类带符号排列中均匀选点，用一组固定正权在类间选取。目标是单位圆球上归一化面积测度的积分。采用发射钟作单位，所积函数为各接收钟的周期比。

`ARGUED` 零步、至多一步、至多两步的最高精确积分次数分别为三、五、十一。对任意候选权重，可先在所有带符号坐标置换下取平均。面积测度有相同对称性，精确次数予以保留。只须在对称多项式上检验，因为其他多项式的积分与实验都等于其对称化后的值。写 $X=x^2,Y=y^2,Z=z^2$，有 $X+Y+Z=1$；因此对称化后只余 $p=XY+YZ+ZX,\ q=XYZ$ 两个生成元，球面次数分别为四、六。轴端有 $p=0$，故零步精确到三次。一步目录增加 $(3,4,0)/5$ 一类，在此类上的 $p=144/625$；给它总质量 $125/144$，其余给轴端，即使 $p$ 的均值为 $1/5$。所有一步点的 $q$ 均为零，而面积平均为 $1/105$，故五次已最优。

两步依上节的五种坐标型顺序取列。以 $1,p,q,p^2,pq$ 取行得到 $5\times5$ 矩阵 $A$。求解

$$
A w=(1,\ 1/5,\ 1/105,\ 1/21,\ 1/385)^{\mathsf T}.
$$

右列可由球面对称的高斯积分求出：$\mathbb E[X^aY^bZ^c]=(2a-1)!!(2b-1)!!(2c-1)!!/(2a+2b+2c+1)!!$，其中 $(-1)!!=1$。把每个有理元映到模 $65537$ 的域，行列式为 $37004$。有理解的五个分量分别落在 $(.011,.012),(.248,.249),(.284,.285),(.054,.055),(.402,.403)$。所取权重是方程的精确解，每个有向钟点都保留正权。以上各行已穷尽次数十一以内的对称单项式。

若想精确到十二次，先前五行仍迫使这一组质量。但对 $q^2$，这组权给出的均值减去面积平均 $1/5005$ 恰为 $11681279/1221923828125$。即使允许各钟点另取有符号权重，对称化后也会遇到同一差额。于是两步可以精确积分任意十一次钟场；前节的九次不可见方向依然存在，它含 $xyz$ 因子且面积平均为零。这两项结论分别由测量平均和恢复全场的需求决定。

<a id="mirror-arc-two-prime-gate-landau-residual"></a>

**对十一次球面多项式都准确的素旋子制备，在黎曼零点驱动的振荡实验里仍会留下什么？** `MODEL` 取[两门的 150 点正权](#mirror-arc-two-prime-gate-positive-cubature)。固定极轴 $e_1$，读数端在一个标记为 $n$ 的制备和一个正纵坐标 $\gamma$ 上输出 $\cos(t\gamma\, n\cdot e_1)$。这样共轭的两枚零点给相同的实读数。使用书中[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)及[附录 C 的定频 Landau 公式](appendix-c.md)，按解析重数累加正纵坐标。输入频率和角度耦合由这个实验指定。

`ARGUED` 连续均匀球面的单行读数为 $\sin(t\gamma)/(t\gamma)$，因为 $n\cdot e_1$ 在 $[-1,1]$ 上均匀。离散角权的单行读数在 $t\gamma=0$ 附近与它的差至多为 $2|t\gamma|^{12}/12!$：至十一次的泰勒多项式被精确积分，两端的余项分别按导数界估计。然而在 $t\gamma=50\pi$ 时，150 个端点全报一而面积平均为零。这可用第一枚零点和一次已知延迟 $50\pi/\gamma_1$ 检查。

要在整个零点谱上比较，令 $m\ge2$ 为整数，$t=25\log m$。记 $b_k$ 为 $k=25|n\cdot e_1|$ 的门权重，按前节各类的概率 $w_s$ 将该类三个绝对坐标各计 $w_s/3$。所得 $k$ 为 $0,7,9,12,15,16,20,24,25$，其中 $b_0=128635798163/695280402432$。用 $A_m(T)$ 表示对每个 $0<\gamma\le T$ 的门平均相加后除以 $T$ 的读数，$N(T)$ 为计入的零点数。去掉恰在赤道的制备后，

$$
\lim_{T\to\infty}\left(A_m(T)-b_0\frac{N(T)}{T}\right)
 =-\frac1{2\pi}\sum_{k>0} b_k\frac{\Lambda(m^k)}{m^{k/2}}.
$$

对每个非零坐标把定频公式用于 $m^k>1$ 即得上式，求和只有八项。若改用连续球面，整个归一化读数趋于零，因为 $\sum_{0<\gamma\le T}1/\gamma=O(\log^2(2+T))$，由 $N(T)=O(T\log(2+T))$ 分部求和可得。扣除赤道项后的离散余量在 $m$ 是素数幂时严格为负，在 $m$ 含两个不同素因子时为零。直接读 $A_2(T)-A_6(T)$ 可消去公共的赤道项，所得极限位于 $(-0.001934025,-0.001934024)$。这里连续平均对每一个 $m$ 都给零极限；剩下的素数幂读数来自固定有理观测方向与谱频率的配合。

在书库根目录运行 `python3 books/omega-unification/replay/two-gate-clock-sampling.py` 可复算这三个实验。程序只使用 Python 标准库。它枚举全部 150 个制备点，给出八次与九次取值矩阵的秩、五个轨道的有理权重，以及扣除赤道项后 $m=2$ 和 $m=6$ 的固定频率极限。

<a id="mirror-arc-conformal-wave-propagation-and-cut"></a>

**若传播在观察者的中间切面上拼接，共形钟速会被计算两次吗？** `MODEL` 在[正交光程实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-light-conformal-clock-rates)的三维时空 $g=V^2\bar g$ 上另设一台波动仪器。这次选无质量、共形耦合的标量场，$P_g=\Box_g-R_g/8$，$R_g$ 表示标量曲率。用推迟基本解表示脉冲响应，核按源处的时空体积元归一化。背景是无边界的全局双曲圆球柱，$V$ 为与时间无关的光滑正函数。该方程指定了相干传播的动力学。[共形标量场与推迟解的方法](https://arxiv.org/abs/0806.0803)

`ARGUED` 写 $f=\log V$，以下内积和微分先按 $\bar g$ 取。由三维变换式 $\Box_g\phi=V^{-2}(\bar\Box\phi+\langle df,d\phi\rangle)$ 及 $R_g=V^{-2}(\bar R-4\bar\Box f-2\langle df,df\rangle)$，对乘积微分可得 $P_g(V^{-1/2}\psi)=V^{-5/2}P_{\bar g}\psi$。两度规有同样的因果支撑，体积元则乘 $V^3$，所以推迟核满足分布恒等式

$$
G_g(b,a)=V(b)^{-1/2}G_{\bar g}(b,a)V(a)^{-1/2}.
$$

具体读数可在固定的两个空间位置用光滑时间脉冲与时间窗取样，选择基准响应非零的窗口；空间端点的 $V$ 可移到时间积分之外。若源强、探测增益及坐标时间窗都按上述核的约定标定，响应幅度比为 $H=(V(a)V(b))^{-1/2}$。再从 $a$ 向 $b$ 连续发出两个脉冲。定常性使发射与接收的坐标时间间隔相同。比较接收周期与发射周期，得到 $r=V(b)/V(a)$。同一对端点于是分别给出 $V(a)=1/(H\sqrt r)$ 与 $V(b)=\sqrt r/H$。绝对增益的标定提供了周期比所欠的共同尺度。

中间切面上的拼接使用场及其法向导数。对两份光滑波包写 $J^a=\phi\nabla^a\psi-\psi\nabla^a\phi$。两场各乘 $V^{-1/2}$、逆度规乘 $V^{-2}$，对该因子求导的两项相消，故 $J_g^a=V^{-3}J_{\bar g}^a$。切面单位法协向量乘 $V$，二维面积元乘 $V^2$，于是逐点有

$$
J_g^a (n_g)_a\,d\Sigma_g=J_{\bar g}^a(n_{\bar g})_a\,d\Sigma_{\bar g}.
$$

在源时间支撑之后、探测窗之前取一张类空柯西面。令 $\phi$ 为源激发的推迟场，$\psi$ 为伴随探测源 $h$ 的超前场，故在切面以后 $P_g\phi=0,\ P_g\psi=h$。由 $\nabla_aJ^a=\phi P_g\psi-\psi P_g\phi$ 在未来半区积分，超前场在探测窗之后为零，于是以朝未来的单位法协向量计，$\int_\Sigma J^a(n_g)_a\,d\Sigma_g=\int\phi h\,d{\rm vol}_g$ 就是完整探测响应。可先对光滑源和探测包作此计算，再按核归一化取时间抹平的定点探测。后者的前向场相对基准在切面点 $z$ 多出 $V(a)^{-1/2}V(z)^{-1/2}$，后向场多出 $V(b)^{-1/2}V(z)^{-1/2}$。由逐点流关系，取同一窗口只留下公共端点因子 $(V(a)V(b))^{-1/2}$。窗口读数等于完整响应的条件是补集中净通量为零。这里明确选择了波方程、源与积分元，故可直接检验一次读完和中途切割后的比较。

## 观测轴与门读数的依赖段落

<a id="mirror-round-shell-one-two-orthogonal-same-clocks"></a>

**能否在同一个紧致三维球面上实际画出一次与两次正交转弯，使两路同长、同钟，末端的普通指针也重合？** `MODEL` 在单位 $S^3$ 内取全测地的单位 $S^2$，用余纬 $\chi$ 与经度 $\phi$ 表示。允许走经线和纬线圆弧，接点处连续进行空间平行输运。取
$$
c=\arcsin(3/5),\qquad b=\pi-\arcsin(4/5),\qquad a=c+\pi/7,\qquad \theta=10\pi/7 .
$$
有 $0<c<a<b<\pi$。两路从 $(a,0)$ 出发，以 $(b,\theta)$ 为终点。甲沿经线走到 $b$，再沿纬线扫过 $\theta$，只转一个直角。乙先反向沿经线走到 $c$，再沿纬线扫过 $\theta$，最后沿经线走到 $b$，共转两个直角。两路的初始速度方向可以区分它们。

`ARGUED` 甲的长度是 $b-a+(4/5)\theta$，乙的长度是 $a-c+(3/5)\theta+b-c$，两式都等于 $L=b-c+\pi$。在时间与圆球空间的超静态直积模型内，两路均以 $3/5$ 的速率行进，光速取一，则两只钟同时在 $T=5L/3$ 抵达，固有时同为 $4L/3$。每个只耦合这项固有时的相同零点相位读数也相等。

平行指针沿经线相对极坐标正交标架的转角为零，沿一条纬线则为 $-\cos\chi\,d\phi$。甲减乙的累计转角为 $\theta(\cos c-\cos b)=2\pi$，故有向量标架的整个末端输运相同。此 $S^2$ 在 $S^3$ 内的单位法向沿两路也平行。在覆盖这两路的同一极坐标片上连续提升到自旋标架，一圈的差给出相对符号 $-1$。相干支路参考可测这个符号。这里规定了圆弧、共同速率、接点不额外旋转指针和自旋读出；所得等价精确到指定的观测量。

<a id="mirror-antipodes-great-arc-right-join-classification"></a>

**若把过去极点和未来极点指定为 $S^3$ 上的对径点，圆弧的选取怎样改变[一次与两次转弯的比较](#mirror-round-shell-one-two-orthogonal-same-clocks)？** `MODEL` 令两极为 $p,-p$，规定每一段都走长度严格介于 $0$ 与 $\pi$ 的短大圆弧。“正交”指接点处的两条切线正交，另允许用一个平滑的大圆半圈作基准路线。

`ARGUED` 一次直角转弯的路线 $p\to u\to-p$ 不存在。两段同在由 $p,u$ 张成的二维平面与球面的交圆上，到达和离开 $u$ 的切线重合。对于两次直角转弯，写成 $p\to u\to v\to-p$，并令 $x=p\cdot u,\ y=u\cdot v,\ z=p\cdot v$。在 $u$ 处把 $p,v$ 投到球面切空间，两投影正交给出 $z=xy$。同理，在 $v$ 处得到 $x=yz$。中段非退化意味着 $|y|<1$，从而 $x=z=0$。反过来，任选赤道 $p^\perp\cap S^3$ 上两点 $u,v$，只要它们既不重合也不对径，就能给出两个直角。两外段的长度都为 $\pi/2$，全长为 $\pi+\arccos(u\cdot v)$。因此从极点到极点的提问既要指定能走哪些弧，也要区分“走过一个象限”和“在接点转一个直角”。

<a id="mirror-antipodes-right-joins-bisector-spin"></a>

**[赤道上的两个正交接点](#mirror-antipodes-great-arc-right-join-classification)能让末端指针看起来恰好走过了哪一条直达半圈？** `MODEL` 沿用 $p\to u\to v\to-p$，令 $w=(u+v)/\|u+v\|$。在环境四维空间中，两极的切空间都是 $p^\perp$。经赤道点 $w$ 直达的半圈把 $w$ 送到 $-w$，固定与它垂直的切向量，故它的输运写成 $H_w x=x-2(w\cdot x)w$。

`ARGUED` 在折行路线上，初始切向量 $u$ 先变为 $-p$，在中间赤道大圆弧上保持 $-p$，最后变为 $-v$。另取 $y=u\cdot v$，切向量 $(v-yu)/\sqrt{1-y^2}$ 在中段沿切线输运至 $(yv-u)/\sqrt{1-y^2}$，在首尾两段均不变。垂直于 $\operatorname{span}(p,u,v)$ 的向量也全程平行不变。将两极的切空间用同一个环境坐标表示，沿每条路线的输运行列式都是 $-1$，因为两个端点的外法向相反，而内禀输运保持定向。折行路线在 $\operatorname{span}(u,v)$ 上因而是一个把 $u$ 送到 $-v$ 的反射，正是 $H_w$。末端普通标架只把直达半圈限定到 $w,-w$ 两种选择。

若实验有带符号的相干自旋参考，把中段连续缩短到 $v=u$，折行路线与经 $w=u$ 的直达路线重合。沿此连续变形，两种普通标架的输运一直相同，故相对自旋提升恒为 $+1$。换作经 $-w$ 的直达参考，相对符号是 $-1$：在单位四元数对应的左平移标架中，取 $p=1$，沿 $\exp(tw)$ 的切向量输运相对标架绕 $w$ 旋转 $-t$，半圈的自旋因子为 $\exp(-\pi w/2)$；换成 $-w$ 得其负值。例取 $u=i,\ v=(7i+24j)/25$，正向平分点 $w=(4i+3j)/5$ 也有有理坐标。各类指针能读出的区别由此可以逐项计算，折行全长仍比直达半圈多一个赤道弧长。

<a id="mirror-poles-equal-clock-midpoint-transport"></a>

**两路若从同一极点出发，在赤道相遇后又在对极相遇，两次相遇时所有固有时相位都相同，中途还能测出什么？** `MODEL` 在单位 $S^3$ 与时间的超静态直积内，令 $p=1,\ u=i,\ v=j,\ w=(i+j)/\sqrt2$。折行路 $p\to u\to v\to-p$ 以 $3/5$ 的恒速走三段四分之一大圆弧，中间有两个直角接点。直达路走经 $w$ 的平滑大圆半圈，以 $4/5$ 的速率移动，并在距起点弧长 $\pi/4$ 和 $3\pi/4$ 处各停留 $5\pi/8$。光速取一，指针在移动时作空间平行输运，停留和转角都不另加旋转。

`ARGUED` 折行路的赤道中段以 $w$ 为中点。两钟都在 $t=5\pi/4$ 首次到达 $w$，其固有时都是 $\pi$：折行钟按 $4/5$ 的钟速积累，直达钟的前半程累计 $3\pi/8+5\pi/8$。随后两钟在 $t=5\pi/2$ 首次到达 $-p$，固有时同为 $2\pi$。每个只与固有时耦合的零点钟，因而在这两次共同事件上逐频相等。末端任意有向指针与带相干参考的自旋也相同，因为 $w$ 是[正向平分点](#mirror-antipodes-right-joins-bisector-spin)。

但在共同赤道事件 $w$，直达前半程的参考与折行前半程围成球面三角形 $p,u,w$。它的三个内角为 $\pi/4,\pi/2,\pi/2$，所以单位球上的平行输运转角相差 $\pi/4$。在该三角形的切平面内放一根指针，就能在两钟完全一致的时刻分出走法。后半程的反向转角使这项差异在终点抵消。

<a id="mirror-pole-midpoint-whichway-visibility"></a>

**如果观察者在[两钟相遇的赤道事件](#mirror-poles-equal-clock-midpoint-transport)给自旋留下一份记忆，再让两路相干抵达对极，终点会看到什么？** `MODEL` 以直达路线校准中点标架，直达和折行的中途自旋输运分别为 $I,R$，在布洛赫平面 $(w,h)$ 中相对旋转 $-\alpha$。两路的完整带符号输运原本相同。准备 $w$ 向纯自旋，在中点给两路施加同一个标记作用 $M|\pm w\rangle=|\pm w\rangle|m_\pm\rangle$。两份归一化记忆的内积标定为实数 $\kappa\in[0,1]$。两路径等幅，补偿其他相位并使末端模式重合。

`ARGUED` 扣除共同的完整输运后，两臂的联合态由 $M$ 和 $(R^\dagger\otimes I)MR$ 分别作用于 $|+w\rangle$ 得到。令 $p=(1-\cos\alpha)/2$。直达路只留下 $m_+$；在折行路上单独读取记忆，得到权重 $1-p,p$ 的 $m_+,m_-$ 混合。两份记忆态的迹距离为 $D_{\rm mem}=p\sqrt{1-\kappa^2}$。两臂纯联合态的内积则为 $V=1-p(1-\kappa)$：投到初始自旋与 $m_+$ 的联合方向上，折行的两个投影贡献 $1-p$ 和 $p\kappa$。校准暗端口的概率为 $P_{\rm dark}=(1-V)/2$，所以
$$
\left(1-\frac{2P_{\rm dark}}{p}\right)^2+\left(\frac{D_{\rm mem}}{p}\right)^2=1 .
$$
在 $\alpha=\pi/4$ 且两份记忆正交时，$P_{\rm dark}=(1-1/\sqrt2)/4$。这项终点变化来自中途记录，两臂的钟时和无标记时的末端输运已分别对齐。

<a id="mirror-pole-midpoint-detector-axis-knowledge"></a>

**保持[终点干涉](#mirror-pole-midpoint-whichway-visibility)相同，观察者能否通过改变记忆窗方向，读到更多的路径信息？** `MODEL` 仍以 $w$ 向纯自旋出发。直达与折行在中点给出的布洛赫向量为 $w$ 与 $v=\cos\alpha\,w-\sin\alpha\,h$。让两份记忆记录自旋沿单位方向 $n$ 的正负本征态，记录内积为固定的 $\kappa\in[0,1)$。两路的记忆混合只有权重不同，因此迹距离为
$$
D_n=\tfrac12 |n\cdot(w-v)|\sqrt{1-\kappa^2}.
$$

`ARGUED` 若已标定 $h$，取 $n$ 平行于 $w-v$，便达到最大值 $\sin(\alpha/2)\sqrt{1-\kappa^2}$。若须在 $h$ 未告知时选定单一固定轴，记 $n_\parallel=n\cdot w$、$n_\perp=n-n_\parallel w$。让 $h$ 遍历横向平面，$|n\cdot(w-v)|$ 的最小值为 $\max\{0,(1-\cos\alpha)|n_\parallel|-\sin\alpha\|n_\perp\|\}$。故只有 $n=\pm w$ 把最坏情形的迹距离提高到 $\sin^2(\alpha/2)\sqrt{1-\kappa^2}$。

在给定 $h$ 的同一实验内，上述两种轴都位于 $(w,h)$ 平面。把标记写成记忆和态乘 $I$ 加记忆差态乘泡利矩阵 $\sigma_n$，两个记忆分量因 $\kappa$ 实而正交。两臂的联合态重叠为 $\big[(1+\kappa)+(1-\kappa)\cos\alpha\big]/2$，因为 $n$ 与逆旋转后的轴相差 $\alpha$，两轴的叉积垂直于初始布洛赫向量 $w$。因此这两种轴给出相同的终点条纹，同时能在记忆中留下不同数量的可辨路径信息。例如 $\cos\alpha=3/5,\ \sin\alpha=4/5,\ \kappa=3/5$ 时，事先知道方位与预先固定纵轴的迹距离分别为 $4/(5\sqrt5)$ 与 $4/25$，两者的可见度同为 $23/25$。

<a id="mirror-pole-marker-random-axis-disclosure"></a>

**[中点自旋的测量轴](#mirror-pole-midpoint-detector-axis-knowledge)能随机选择并记入日志时，何时应把测量方向放在横向平面？** `MODEL` 未知行程方向 $h$ 先固定，测量者随后独立抽取轴 $n$ 并保留轴标号。制备记忆后，解码者获知 $h$，再判别等先验的直达与折行。令 $A=1-\cos\alpha,\ B=\sin\alpha$。给定 $h$，带轴标号的记忆态迹距离是 $\sqrt{1-\kappa^2}\,\mathbb E_n|n\cdot(Aw+Bh)|/2$。

`ARGUED` 将轴的选择绕 $w$ 随机旋转可使各 $h$ 的性能一致，达到原策略对所有方位的平均值。只需在固定极角 $\delta\in[0,\pi/2]$ 上取均匀方位，再选最佳极角。写 $a=A\cos\delta,\ b=B\sin\delta$，待最大化的是 $|a+b\cos\phi|$ 对均匀 $\phi$ 的均值。$a\ge b$ 时该均值为 $a$。$0\le t=a/b\le1$ 时，积分为
$$
\frac{2AB}{\pi}\frac{\sqrt{1-t^2}+t\arcsin t}{\sqrt{A^2+B^2t^2}} .
$$
导数的符号由 $A^2\arcsin t-B^2t\sqrt{1-t^2}$ 给出。令 $x=\arcsin t$，则 $t\sqrt{1-t^2}/\arcsin t=\sin(2x)/(2x)$ 严格递减，内部临界点只可能为极小值。比较纵轴与横向平面两个端点，最优的最坏情形迹距离是 $\sqrt{1-\kappa^2}\max\{A/2,B/\pi\}$。分界为 $\tan(\alpha/2)=2/\pi$，小绕角时选横向随机轴。

若解码者始终收不到 $h$，以均匀方位作先验便给最坏情形判别率一个上界。此时横向分量平均为零，任意已记入日志的轴分布都有迹距离至多 $\sqrt{1-\kappa^2}\,A/2$；选 $n=w$ 对每个 $h$ 都能取到。路径标签何时进入记忆，决定了随机选轴能否带来增益。

<a id="mirror-pole-marking-hexagram-hours"></a>

**若用六十四卦门为中点自旋选择观测轴，一拍与两拍会给出相同的路径信息吗？** `MODEL` 取 $w=i,\ q_0=1$。每拍独立均匀选取左右卦旋子 $l,r\in\{(1\pm i\pm j\pm k)/2\}$，更新 $q\mapsto l q r^{-1}$，以 $n=q i q^{-1}$ 为有向标记轴。解码者保留轴标号，并在标记后获知 $h=h_jj+h_kk$。[《量子几何》§38.18 的双侧门](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` 首拍的六十四种组合在 $+i,-i$ 各有 16 种，在 $+j,-j,+k,-k$ 各有 8 种。忽略正负后，每枚卦旋子把三条坐标轴线循环移一位，正向和反向各有四枚。左右指数之差在三元循环群的非平凡特征标上均值为 $1/4$。因此独立更新 $m$ 拍后的轴线概率为 $P_i=(1+2\cdot4^{-m})/3$、$P_j=P_k=(1-4^{-m})/3$。对 $m\ge1$，每条线上正负等概率：每类四枚旋转的坐标符号模式遍历保持定向的四种对角符号变换，与独立旋转相乘仍在相应类内均匀。

令 $A=1-\cos\alpha,\ B=\sin\alpha$。由[带轴标号的记忆读数](#mirror-pole-marker-random-axis-disclosure)，固定 $h$ 的迹距离为 $\sqrt{1-\kappa^2}[A P_i+B P_j(|h_j|+|h_k|)]/2$。最坏方位使括号中的绝对值之和为一。增加拍数会在 $B>2A$ 时提高最坏迹距离，在 $B<2A$ 时降低它。恰好 $\tan(\alpha/2)=1/2$ 时，$(\cos\alpha,\sin\alpha)=(3/5,4/5)$，每一拍数的最坏迹距离都等于 $\sqrt{1-\kappa^2}/5$。若有向轴标号全部丢弃且仪器保持原来的正负记忆标号，任意 $m\ge1$ 时，正负对称使两路径给出相同的记忆混合。

<a id="mirror-arc-prime-throat-signed-octant-word"></a>

**同样的生成元各用一次，观察者凭什么读出弧段的拼接顺序？** `MODEL` 从信息可生成性沙盘取范数五素数旋子 $1+2i$。此处让它在四元数寄存器上左乘为 $A(q)=(1+2i)q$；原沙盘在空间方向上用旋子共轭。用三次正交切割所得的八分球符号标记空间分量，另保留四个归一化坐标平方。取 $w>0$ 的输出代表元以固定整体符号。[§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

把咽喉门取为 $J(q)=\bar q i$，即 $J(w,x,y,z)=(x,w,-z,y)$。从 $q=(0,1,1,1)$ 出发，直接用整数计算得到
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` 两个输出的模方都为 $15$，全部四个坐标平方份额都为 $(1,4,9,1)/15$。两者却分别落在空间八分球 $(+,-,-)$ 和 $(-,-,-)$。相对共同腰部射线 $(1,1,0,0)$ 的平方投影 $(w+x)^2/(2\|q\|^2)$ 给出 $3/10$ 和 $1/30$。仅多保留这个有理读数，便能看到次序差 $4/15$。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

再在两条指令末尾各接六个相同的 $A$，所得都是七次 $A$ 加一次 $J$。用已知的共同旋转作逆标定，仍给出同一读数差。这个安排借用 Spectre／Mystic 计数矩阵第一列的七与一作为受控字数。Chair44 的七外围加一中心是空间装配规则；判断拼法是否合法及是否非周期，还需分别使用相应拼片的匹配条件。这里检验的是从计数能恢复多少顺序信息。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)
