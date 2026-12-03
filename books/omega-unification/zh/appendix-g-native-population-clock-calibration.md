# G.8.3 从总体记录标定原生钟的增益与权重

考虑[完整原生轨道的原始钟历史](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification)。每条路径保持一个谱标记。以下实验使用独立制备路径的时长联合律，辨认共同增益及合法门址的相对权重。

若同一完整 Poisson 制备的宽度和中心也未知，[总体律的等价分类](#ou-population-unknown-preparation)仍能确定增益、宽度、中心的平方及相对权重。中心反号和共同权重尺度不可见；在预声明紧盒内，有限但尚未求值的前缀长度足够。先证明已知制备的显式长度结论，再处理未知制备，保留两者不同的前提。

若连起始原生轨道也未知，[共轭种子对](#ou-population-unknown-native-orbit)给出两个不同有理单位轨道，其所有有限长度的原始时长律完全相同，甚至可以共用已标定权重及同一增益和制备。非例外时仍可标定增益与制备，但轨道与权重只通过时长支撑及聚合系数的比例进入观测，不能把地址重数当作另一个已观测量。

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

## 起始原生轨道未知时，原始时长能分辨什么？ {#ou-population-unknown-native-orbit}

`MODEL` 每条独立路径在普通指令历元从同一个未知但确定的有理单位种子 $q$ 开始，沿完整原生轨道 $O_q=Gq$ 运行，其中 $G=(H\times H)/\{(1,1),(-1,-1)\}$，$H$ 是 24 元 Hurwitz 单位群。只观察每次完成的原始时长，擦去地址与射线。保留全部 64 个双侧地址、严格有符号守卫 $0<u_\alpha<1$、时长 $-\log u_\alpha$、全部重数及正有限权重；每条路径从上一节的同一有符号、计重数的单中心完整 Poisson 族抽一次绝对纵坐标标记，并一直保留。增益、宽度、有限中心与权重在路径间共用，没有种子或轨道的随机混合。

**不同轨道的全长度碰撞（`ARGUED`）。** 取已有[有理霍普夫制备](appendix-a-arc-body-taiji-subarc-clocks.md#ou-fiber-fixed-axis-gate-depth)及其四元数共轭

$$
q=\frac{1+2i+2j+4k}{5},\qquad q'=\bar q=\frac{1-2i-2j-4k}{5}.
$$

两者属于不同的内禀原生 $G$ 轨道，却对任意共同的 $\kappa>0,a>0,u\in\mathbb R$ 及任意共同的正有限重叠权重 $w$，给出相同的每个有限长度时长总体律。这里的共轭是已有字母表对称；下面证明它在原守卫与持久核中保留什么。

**有理单位与轨道分离。** 两个种子的范数平方均为 $(1+4+4+16)/25=1$。由[Hurwitz 原生作用的坐标描述](appendix-a-rational-orthogonal-gates.md#ou-native-integral-clock-gap)，每个 $G$ 作用的矩阵或者是底层置换为偶置换的带符号坐标置换，或者全部矩阵元为 $\pm1/2$；这些作用的行列式均为一。令 $X=(1,2,2,4)$、$X'=(1,-2,-2,-4)$。半整数矩阵的每个输出坐标都是一个奇整数的一半，因为 $X$ 的坐标和为奇数，故不能得到整数向量 $X'$。在坐标置换情形，匹配绝对值只允许恒等或交换两个值为二的坐标；后者是奇置换，故只能取恒等。此时需要三个坐标变号，与行列式一矛盾。所以 $q'\notin Gq$。又因 $-I\in G$，两者的射线轨道也不同。

**守卫、重数与整条路径。** 写 $Jx=\bar x$、$g_{\ell,r}x=L_\ell x\overline{R_r}$，其中两侧因子各取遍 $(1\pm i\pm j\pm k)/2$ 的八个值。反自同构直接给出

$$
Jg_{\ell,r}J=g_{r,\ell},\qquad
u_{r,\ell}(Jx)=(Jx)\cdot g_{r,\ell}(Jx)=x\cdot g_{\ell,r}x=u_{\ell,r}(x).
$$

因此交换两侧地址是全部 64 个字母的双射，$J$ 将 $O_q$ 送到 $O_{q'}$。它保持带符号重叠本身：负值仍被排除，重叠零与一仍被排除，没有改为绝对重叠。合法地址的原始时长与重数逐项相同，故 $T_{O_q}=T_{O_{q'}}$ 且 $c_{O_q}(t)=c_{O_{q'}}(t)$。这两个轨道不是常时长例外：用[原地址重叠公式](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-guarded-addressed-state) $u_{\ell,r}(q)=(1+\ell^{\mathsf T}\operatorname{Ad}_q r)/4$，取 $\ell=(1,1,1)$、$r=(1,1,1)$ 或 $(1,1,-1)$，上述已给共轭旋转分别给出 $21/25$ 与 $1/50$，均严格合法且不同。

对每个有限标记 $\lambda$，上述双射保持原核的分子及完整归一量 $D_O(\kappa\lambda)$。从对应起点逐步交换地址，将每条合法路径双射到其共轭路径，保持每一步时长及条件路径概率。按同一个完整 $p_{a,u}(\lambda)$ 求和便保持混合路径律；混合质量非负且和为一，条件路径概率至多为一，故无需谱矩或截断。于是擦去地址和射线后，每个有限长度的时长律都相同，原始总时长也相同。这是同一持久标记的路径论证，不是从一步边缘相同推断联合律相同；两边没有重标度时长或重新抽取标记。

**未知轨道下的参数商。** 更一般地，比较任意两个上述候选轨道及各自在路径间共用的允许参数组。先由一次完成的精确总体律读取支撑 $T_O$：每个合法地址与每个谱质量都严格为正，因此每个 $t\in T_O$ 都有正概率，支撑外概率为零。全长度等价必先有相同的实际支撑 $T=T_O=T_{O'}$。此后置

$$
\begin{aligned}
b_O(t)&=c_O(t)w(e^{-t}),\quad b_{O'}(t)=c_{O'}(t)w'(e^{-t}),\\
f_{O,\kappa\lambda}(t)&=\frac{b_O(t)e^{-\kappa\lambda t}}
{\sum_{s\in T}b_O(s)e^{-\kappa\lambda s}}.
\end{aligned}
$$

[原持久核的直方图证明](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail)保证在给定标记后，相继时长条件独立同分布。以 $Q_\ell^O$ 表示前 $\ell$ 次完成的时长联合律。若 $|T|\ge2$，上一节的有序原子、指数和与 Poisson 质量恢复证明只用相同的实际 $T$、正系数 $b$、正增益及该完整制备族。因此逐项适用，给出精确的充要条件

$$
Q_\ell^{O}=Q_\ell^{O'}\ (\ell\ge1)
\quad\Longleftrightarrow\quad
\begin{cases}
\kappa'=\kappa,\quad a'=a,\quad (u')^2=u^2,\\
\exists C>0:\ b_{O'}(t)=C b_O(t)\quad(t\in T).
\end{cases}
$$

其中支撑相同是已先核对的前提。反向由相同条件时长行与混合质量直接成立。总体律确定的是 $b$ 的比例类，不分别观测 $c_O$ 与 $w$。若两边共用同一已标定 $w$，最后一个条件化为 $c_{O'}(t)=C c_O(t)$；上面的共轭对有 $C=1$。若权重可作为干扰参数分别自由拟合，相同支撑上的任意两个候选都可取

$$
w'(e^{-t})=C\frac{c_O(t)}{c_{O'}(t)}w(e^{-t})\qquad(t\in T)
$$

使全部时长律相同；这些权重仍正、有限且各自在所有路径间固定。轨道外的权重不可见。已知制备的 $2|T|-2$ 结论及紧盒逆界仍须满足各自前提，这里没有给未知种子一个统一前缀或统一逆界。

**例外与仍待分类的几何。** [常时长行的完整分类](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure)表明，有理单位种子中 $|T_O|=1$ 恰是单个 Hurwitz 轨道：$T_O=\{\log2\}$，每行有 24 个合法地址，重叠全为 $1/2$；重叠零与一均不进入守卫。此时时长记录恒为 $\log2$ 的重复，增益、制备与该唯一权重都不可见。其余有理单位轨道均适用上面的非例外参数商。共轭对已证明这个时长投影不能确定内禀轨道；尚未分类的是全部有理单位种子中 $T_{O_q}$ 的等值纤维，尤其已验证字母表对称之外是否还有相同支撑，以及共享已标定权重时何时另有成比例直方图。已有[匿名转角多重集分类](appendix-a-hopf-fiber-clocks.md#ou-anonymous-gate-turn-spectrum)在指定角域保留全部 64 个转角及重数，观测不同，不能代替这里经守卫与随机抽样后的时长记录。上一节按已知轨道重建地址的核也依赖该轨道；它不把未知轨道上的擦除时长自动提升为固定标签或射线观测。

**有限数据的支撑边界。** 对任意固定候选，有限条独立路径的已实现时长记录有严格正似然，当且仅当每个已见时长都属于其 $T_O$：支撑内每个有限词的条件概率乘积严格正，再对正谱质量混合；支撑外则为零。因此一个支撑外时长可排除候选，有限次未见某时长则不能证明其概率为零。同支撑候选的每个有限数据律互相绝对连续，给不出普遍零错误的精确参数证书；不同支撑不能沿用这个共同似然断言。上面的共轭对更强，所有有限总体律本来就完全相同。这些结论是原 `MODEL` 内的 `ARGUED` 数学，未选择物理制备或建立完整统一。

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
