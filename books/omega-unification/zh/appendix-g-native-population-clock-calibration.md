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

## 仿射制备反演的精确误差增益 {#ou-waist-affine-exact-gain-details}

[腰面曝光模型](appendix-g-waist-spin-calibration.md#ou-waist-affine-preparation-moments)由完整记录辨认制备矩。以下误差界量化报告误差如何传到这些矩。

`ARGUED` 令制备参数 $t$ 取在 $\mathbb R^d$ 中一个含内点的区域。若单次报告的概率向量为 $p(t)=b+At$，并且 $A$ 满列秩，便可用奇异值标定反演。整轮保持同一 $t$，条件独立曝光 $n\ge1$ 次。比较两份制备，假设其次数低于 $n$ 的各矩都相等。记最高矩的差为 $\Delta M_n$，完整 $n$ 次记录概率张量的差为 $\Delta R_n$。展开条件概率乘积，所有低次项抵消，故

$$
\Delta R_n=A^{\otimes n}\Delta M_n,\qquad
\|\Delta M_n\|_F\le\sigma_{\min}(A)^{-n}\|\Delta R_n\|_F .
$$

这个增益可由两组合法制备精确达到。取对应最小奇异值的单位右奇异向量 $v$，在制备域内选 $n+1$ 个等距点 $t_j=t_*+jh v$，$0\le j\le n$。按 $(-1)^{n-j}$ 的正负，把权重 $\binom nj/2^{n-1}$ 分给两组。每组权重和都是一。$n$ 阶前向差分消去所有低次矩，最高矩差为 $(n!h^n/2^{n-1})v^{\otimes n}$，正好达到上述范数比。

`CERT` 取四个报告，$b=(1,1,1,1)/4$，两个斜率列分别为 $(1,-1,0,0)/8$ 与 $(0,0,1,-1)/16$，参数在 $[-1,1]^2$。两次曝光的精确增益是 $128$。若仅报告第一个结果是否出现，单次比特率只依赖第一参数。四角等权和同符号对角两点等权具有相同的第一参数分布，因而给出任意长度的相同比特律。它们的二阶混合矩分别为零与一，两次完整报告中“先第一结果、再第三结果”的概率差为 $1/128$。[有限差分构造与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346619912)

### 固定制备表上的精确增益 {#ou-waist-catalogue-exact-gain-details}

`ARGUED` 若参数只能从非空表 $\{t_1,\ldots,t_N\}$ 选取，由低阶矩相同的两份制备所能产生的最高矩差，其方向恰由子空间

$$
S_n=\left\{\sum_j c_j t_j^{\otimes n}:
          \sum_j c_j t_j^{\otimes k}=0\text{ 对所有 }0\le k<n\right\}
$$

给出。约定 $t_j^{\otimes0}=1$。非零矩差的系数 $c$ 具有相等的正负总质量，分别归一化便得到两份制备，产生同方向的矩差。若 $S_n=\{0\}$，低阶矩已经确定第 $n$ 阶矩。否则把 $A^{\otimes n}$ 限制在 $S_n$ 上。该限制为单射时，最坏反演增益是其最小奇异值的倒数，由一对归一化制备达到。有非零核时，某两份制备的完整记录相同，其最高矩不同。这里允许 $A$ 本身降秩，因为实际制备表决定了需要辨认的方向。

对同一直线上的 $n+1$ 个不同参数点，用标量坐标 $s_j$ 表示其在线上的位置。取系数 $c_j=1/\prod_{k\ne j}(s_j-s_k)$。这是 Lagrange 基多项式的最高次系数，所以 $\sum_jc_j s_j^k=0$ 对 $k<n$ 成立，而 $\sum_jc_j s_j^n=1$。再分开归一化正负权重便得到等低阶矩的两份准备。

`CERT` 沿用上述四报告模型，若制备表只有 $(0,0),(1/3,0),(1,0)$，一份在两个端点以 $2/3,1/3$ 取样，另一份只取表中的 $(1/3,0)$。第一参数的二阶矩差为 $2/9$，而可达差空间仅由该轴的平方张量张成。固定表的精确增益为 $32$。把同一三点表放在第二参数轴上，完整报告的精确增益为 $128$。只记录第一个结果是否发生时，整张第二参数轴制备表给出同一个比特律。[固定表与非等距制备的有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346881922)

### 低阶矩同时变化时的最高矩增益 {#ou-waist-affine-unmatched-moment-gain-details}

`ARGUED` 对标量制备参数，令单次概率列向量为 $p(t)=b+ta$，其中 $a\ne0$、$\sum_x b_x=1$、$\sum_x a_x=0$。一次选定 $t$，随后条件独立地曝光 $n\ge1$ 次。假设制备域至少含 $n+1$ 个不同参数。现在比较两份任意制备，允许所有低阶矩同时变化。写 $r=(a\cdot b)^2/(\|a\|^2\|b\|^2)$，则从完整有序概率张量恢复第 $n$ 阶矩的精确 Frobenius 增益为

$$
\sup_{\Delta R_n\ne0}
\frac{|\Delta m_n|}{\|\Delta R_n\|_F}
=\frac{\sqrt{1-r^n}}{\|a\|^n(1-r)^{n/2}} .
$$

设 $S=\operatorname{span}\{a,b\}$，取 $f\in S$ 垂直于 $b$ 的单位向量并令 $f\cdot a>0$。由质量约束，$a,b$ 线性无关，故 $r<1$。投影全一向量到 $S$ 后归一化为 $w$，它垂直于 $a$，且 $(f\cdot w)^2=r$。所有对称的记录差都位于 $\operatorname{Sym}^n S$ 中与 $w^{\otimes n}$ 正交的超平面，因为记录差的概率总和为零。展开 $(b+ta)^{\otimes n}$，各次幂的系数构成 $\operatorname{Sym}^n S$ 的一组基。常数矩在两份制备间抵消，其余系数恰好张成上述超平面。

在该超平面上，$\langle f^{\otimes n},\Delta R_n\rangle=(f\cdot a)^n\Delta m_n$。把 $f^{\otimes n}$ 投影到超平面后，其范数为 $\sqrt{1-r^n}$，由此得到精确的泛函范数。任取制备域中的 $n+1$ 个不同点，Vandermonde 系统可解出实现任意矩差方向的零总量系数。把正负系数各自归一化后即可由两份制备达到取等方向。

`CERT` 取 $b=(3/4,1/4)$、$a=(1/8,-1/8)$、$t\in[-1,1]$。一般 $n$ 的增益平方为 $40^n-8^n$。两次曝光时，一份在 $-1,1$ 处取权 $13/24,11/24$，另一份取 $0$。矩差为 $(-1/12,1)$，完整记录差为 $(0,-1/96,-1/96,1/48)$，精确增益为 $16\sqrt6$。若两份制备的一阶矩匹配，同一仪器的精确二阶增益为 $32$。[两次曝光的有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347644026)

### 多参数制备的误差增益 {#ou-waist-multivariate-free-moment-gain-details}

`ARGUED` 令 $p(t)=b+At$，其中 $\mathbf1^\top b=1$、$\mathbf1^\top A=0$，$A$ 满列秩，参数域有内点。整轮保持同一个 $t$，给定它后独立曝光 $n\ge1$ 次。比较两份制备，允许所有低阶矩变化。设 $S=\operatorname{span}(\{b\}\cup\operatorname{im} A)$，$w$ 为全一向量在 $S$ 上投影的单位方向，并令

$$
D=(I-bb^\top/\|b\|^2)A,\qquad L=D^+,\qquad u=(Lw)^{\otimes n},
$$

其中 $D^+$ 是 Moore–Penrose 伪逆。由质量条件，$b$ 与 $A$ 的列线性无关，故 $D$ 仍满列秩。因 $Lb=0$、$LA=I$，$L^{\otimes n}$ 将完整记录差送到第 $n$ 阶矩差。

记录差位于 $\operatorname{Sym}^n S$ 中与 $w^{\otimes n}$ 正交的超平面。在有内点的参数域上，次数至多 $n$ 的非零多项式不能处处消失，因此概率张量 $p(t)^{\otimes n}$ 张成整个 $\operatorname{Sym}^n S$。这些张量都具有单位总质量，所以超平面的任一方向可以写成它们的有限线性组合，系数和为零。将系数的正负部分分别归一化，就能以两份合法制备实现该方向。在对称参数张量空间上取下列算子的最大特征值，便得到精确 Frobenius 增益的平方。

$$
\lambda_{\max}\!\left(\bigl((D^\top D)^{-1}\bigr)^{\otimes n}-u u^\top\right).
$$

投影到零质量超平面产生的这一项秩至多为一。单参数时，上式退回前一节的闭式。

`CERT` 取 $b=(1/4,1/4,3/8,1/8)$，$A$ 的两列分别为 $(1,-1,0,0)/8$ 与 $(0,0,1,-1)/16$，参数在 $[-1,1]^2$。此时 $D^\top D=\operatorname{diag}(1/32,1/144)$，$Lw=(0,-4)$。两次曝光的三个对称方向的特征值为 $1024,4608,20480$，故精确增益为 $64\sqrt5$。一份制备在第二参数轴的 $-1,1$ 处取权 $21/40,19/40$，另一份取原点。其二阶矩差的范数为一，有序记录差的范数平方为 $1/20480$，恰好达到上界。[多参数推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348107619)

### 基准概率何时提高反演增益？ {#ou-waist-affine-gain-growth-details}

`ARGUED` 记 $G_0=(A^\top A)^{-1}$、$z=G_0 A^\top b$、$b_\perp=b-Az$，并令 $v=z/\|b_\perp\|$。质量条件给出 $b_\perp\ne0$。由秩一求逆公式，$(D^\top D)^{-1}=G_0+vv^\top$。质量方向为 $w=b_\perp/\|b_\perp\|$，而 $Lw=-v$，所以低阶矩可变化时的平方增益算子为

$$
K_n=(G_0+vv^\top)^{\otimes n}-(vv^\top)^{\otimes n}.
$$

记 $\lambda=\lambda_{\max}(G_0)$、$\Lambda=\lambda_{\max}(G_0+vv^\top)$、$\beta=\|v\|^2$。匹配低阶矩时的平方增益为 $\lambda^n$。在对称张量空间上，$\Lambda^n-\beta^n\le\lambda_{\max}(K_n)\le\Lambda^n$。上界来自减去半正定项，下界用 $G_0+vv^\top$ 的最高单位特征向量的 $n$ 次张量取 Rayleigh 商。因 $G_0$ 正定而 $\Lambda>\beta$，增益的 $n$ 次根趋于 $\sqrt{\Lambda}$。

对每个 $n\ge2$，自由低阶矩严格提高增益恰当 $\Lambda>\lambda$。令 $E$ 为 $G_0$ 的最高特征空间。若 $v$ 在 $E$ 上有非零投影，取单位 $x\in E$ 使 $\gamma=(v\cdot x)^2>0$。$x^{\otimes n}$ 的 Rayleigh 商为 $(\lambda+\gamma)^n-\gamma^n>\lambda^n$。若 $v\perp E$ 且 $\Lambda>\lambda$，取单位 $x\in E$ 和对应 $\Lambda$ 的单位特征向量 $y$，将一个 $x$ 与 $n-1$ 个 $y$ 对称张量化。修正项在这个向量上为零，得到特征值 $\lambda\Lambda^{n-1}>\lambda^n$。若 $\Lambda=\lambda$，则 $v\perp E$，任取单位 $x\in E$ 即由 $x^{\otimes n}$ 达到上界 $\lambda^n$。单次曝光时 $K_1=G_0$。

若 $v\perp E$，可直接用原仪器的 $G_0$ 判定是否越过阈值。$\Lambda>\lambda$ 当且仅当 $v^\top(\lambda I-G_0)^+v>1$。在 $E^\perp$ 上，$\lambda I-G_0$ 正定，用其逆平方根作合同变换后，减去的秩一项的唯一可能非零特征值正是这个量。

`CERT` 取斜率列 $(1,-1,0,0)/8$、$(0,0,1,-1)/9$，参数域为 $[-1/4,1/4]^2$，则 $G_0=\operatorname{diag}(32,81/2)$。两组基准 $(1/2,1/8,3/16,3/16)$ 和 $(9/16,1/16,3/16,3/16)$ 都仅沿第一参数轴偏移。其 $\beta$ 分别为 $144/17$ 和 $256/17$，处于阈值 $17/2$ 的两侧。后一组在每个 $n\ge2$ 都提高增益，前一组保持原增益。[阈值推导和有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348484908)

### 秩一修正造成多大的谱缺口？ {#ou-waist-affine-spectral-deficit-details}

`ARGUED` 记 $H=G_0+vv^\top$，$\kappa_n=\lambda_{\max}(K_n)$，并沿用 $\Lambda=\lambda_{\max}(H)$、$\beta=\|v\|^2$。若 $H$ 的最高特征空间中有单位向量 $y\perp v$，则 $y^{\otimes n}$ 恰好达到上界 $\kappa_n=\Lambda^n$。否则最高特征值简单。取其单位向量 $y$，令 $a=|\langle v,y\rangle|^2>0$，则 $\kappa_n<\Lambda^n$，因为 $y^{\otimes n}$ 是 $H^{\otimes n}$ 唯一的最高特征方向，而修正项在这个方向上为正。

在对称张量空间中，写 $e=y^{\otimes n}$、$u=v^{\otimes n}$，记 $w$ 为 $u$ 在 $e^\perp$ 上的投影，$B$ 为 $H^{\otimes n}$ 在 $e^\perp$ 上的限制。至少有两个参数时，记 $H$ 的次大特征值为 $\Lambda_2$。上一节的下界给出 $d_n=\Lambda^{n-1}(\Lambda-\Lambda_2)-\beta^n>0$ 时，$\kappa_n$ 严格超过 $\lambda_{\max}(B)=\Lambda^{n-1}\Lambda_2$。在此区间，秩一特征值方程 $1=\langle u,(H^{\otimes n}-\kappa_n I)^{-1}u\rangle$ 可沿 $e$ 与 $e^\perp$ 分解，得到

$$
\Lambda^n-\kappa_n
=\frac{a^n}{1+\langle w,(\kappa_n I-B)^{-1}w\rangle}.
$$

因 $\|w\|^2=\beta^n-a^n$，右侧介于 $a^n/[1+(\beta^n-a^n)/d_n]$ 与 $a^n$ 之间。由 $\beta<\Lambda$，条件 $d_n>0$ 对充分大的 $n$ 成立，且两界除以 $a^n$ 后都趋于一。因此缺口渐近于 $a^n$，相对缺口渐近于 $(a/\Lambda)^n$。在单参数情形，补空间为空，缺口恒为 $a^n$。[秩一谱缺口推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351563736)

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

### 若不标顶点，组内共用的装架还能辨别镜像吗？ {#ou-population-tetrahedral-orbits}

保留左右两臂的六位符号，允许十二个保向四面体旋转同时改变每次试验的坐标。令 $P_T$ 是实际零点的地址律，$S_T$ 是各段从实际零点纵标起扫、按总长归一的[连续扫描地址律](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7365477663)。记地址为 $a\in\{-1,1\}^6$，两臂系数为 $c=(x,y)$。经典 RH [@thm-ou-ch03-imported-rh] 将 $p^{\rho-1/2}$ 化为纯相位。给定纵标，各位置按相应素数相位余弦作均值独立抽样。固定频率的 Landau 公式给出 $\log T\,[P_T(a)-S_T(a)]\to-a\cdot c/64$。以下对固定的有界报告取独立试次的归一化乘积差极限。单次观测把未标方向的系数平均为零。同一装架上独立取样两次，左右臂符号向量的内积却是可报告的量。对两次各选逐点或扫描，以乘积差取四种均值的交替和，再乘以 $(\log T)^2$，得到 $x\cdot y$ 的极限。同理，$k$ 个试次的乘积差乘以 $(-\log T)^k$，可读出 $c$ 的每个四面体不变的 $k$ 次齐次多项式。对每个单项式，把坐标符号分给不同试次，再对十二个共同旋转平均即可。

取 $L_i=sx_i+ty_i$。二、三、四次观测给出 $\sum_i L_i^2$、$\prod_i L_i$、$\sum_i L_i^4$，从而可求出以三个 $L_i^2$ 为根的多项式。分解它可将两臂恢复到坐标置换及偶数次共同轴翻转。要决定剩余的镜像，把各坐标对表示为点 $(x_i^2,x_i y_i,y_i^2)$。两臂线性独立且三点互异时，三点必不共线，其在至少一个坐标平面上的有向面积给出非零四次读数，交换两轴便变号。若有两点重合，交换它们已与保向装架等价。对实际六素数 $(2,3,5;7,11,13)$，区间计算判定一个四次有向行列式约为 $-0.00269085187961$。在一至三次试验中，这些共同装架报告的归一化乘积差极限与镜像相同。[实际系数的镜像与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366186423)

对退化输入也可给出统一界。若三个平方形式互异，再读 $(L_1^2-L_2^2)(L_2^2-L_3^2)(L_3^2-L_1^2)$ 即可决定镜像。这项六次读数在 $x=(1,2,3),y=0$ 与交换前两轴的输入上分别为 $120,-120$，而五次以内的归一化乘积差极限均相同。因此至多四次足以覆盖两臂线性独立的情形，对全体实系数对的统一最坏情形界恰为六次。这里计算的是同一组内的独立试次数，估计每个均值仍需重复实验。[一般因式分解、四次面积与六次反例](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366251920)

若仪器只刻出四条无向体对角线，同时保留空间手性，容许的共同旋转增加到 24 个。此时至多四次试验的归一化乘积差极限均与镜像相同。五次量 $(x\times y)\cdot(x_1^3,x_2^3,x_3^3)$ 在保向旋转下不变，交换前两轴时变号。实际六素数给出约 $-0.00384812164$。若连手性也擦去，轴交换本身就是允许的重标记。在圆 $S^3$ 上，对同端点的直接弧与正交两折采用 Levi-Civita 平行输运，所得相对变换是一个微小的保向旋转。用同一副完整材料标架，可在终点测得它对标线的作用。[无向线、五次手性和实际输运角](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366767278)

## 带等待的指针怎样区分半拍与隐藏站点？ {#ou-calibrated-station-clock-waiting}

沿用[有限温度转移谱的素数与五个标定站](appendix-a-transfer-spectrum.md)，比较直接作用在指针上的转移与含隐藏站点的制备。

`MODEL` 令指针以概率 $0<h<1$ 原地等待，其余时候独立抽两站取相位差。[带等待的整拍制备](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7333692548)

`ARGUED` 以 $P$ 表示独立双站转移，新转移 $K=hI+(1-h)P$ 的全部乘子落在 $[h,1]$，其实数幂 $K^t$（$t\ge0$）给出范数连续的半正定自伴半群。整拍相位律的支撑仍是 $S$，所以上述支撑排除仍适用。[带等待的半拍比较](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7333692548)

`MODEL` 用前面证书唯一确定的标定权重，取 $h=1/2$。在相位 $z$ 上记录非负量 $f(z)=|\sum_{j=0}^{10}c_jz^j|^2$，系数按升幂为 $(5,5,2,-3,-6,-6,-6,-3,2,5,5)$。 [半拍读数的制备](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7333692548)

`CERT` 在这组权重及 $h=1/2$ 下，180 位 Arb 复算验证 $(K^{1/2}f)(1)<-0.51$，且半拍矩矩阵 $[\sqrt{(1+|M_{j-k}|^2)/2}]_{j,k=0}^{9}$ 的十个顺序主子式严格为正。[半拍矩矩阵、断言及输出](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7333692548)

`ARGUED` 非负读数在随机相位下的均值必为非负。由 Fejér–Riesz 分解，次数至多九的非负三角多项式都是次数至多九的多项式的模平方。这个十阶矩阵的正定性保证谱半拍在单位相位对这些读数取非负值。换起始相位只会给因式分解中的系数乘以相应的单位相位，结论适用于每个起点。上述 $f$ 表明，在这组标定权重及 $h=1/2$ 下，能使谱半拍取负值的非负三角读数最低为十次。[读出判据](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7333692548)

`MODEL` 再让仪器保存一个隐藏相位 $y$。起始时 $y$ 在圆周上均匀分布，站点 $j$ 独立按上述标定权重抽取，指针只显示 $u=yz_j$。保存 $y$，经过 $t$ 拍以概率 $h^t$ 留在原站，否则按原权重重抽站点。 [隐藏站点制备](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7333760562)

`ARGUED` 给定 $y$ 重抽站点的条件期望是正交投影 $A$，所以 $A+h^t(I-A)$ 是平稳可逆的马尔可夫半群。给定可见相位 $u$，原站仍按标定权分布，一拍转移因此与 $K$ 相同。两拍时，第 $k$ 个谐波的相关在隐藏相位模型中为 $h^2+(1-h^2)|M_k|^2$，独立整拍给出 $[h+(1-h)|M_k|^2]^2$。 [一拍核与两拍相关的推导](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7333760562)

`CERT` 取 $h=1/2$ 并代入前述标定的第三谐波区间，两种两拍相关分别约为 $0.611488$ 和 $0.549069$。[第三谐波输入区间](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7338163233) · [隐藏重抽与独立整拍的两拍区间输出](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7333760562)

`ARGUED` 采用上述标定与 $h=1/2$，同一指针也能检验更一般的隐藏空间。记 $e_n(u)=u^n$，$\kappa_n=h+(1-h)|M_n|^2$，设隐藏状态由平稳强连续自伴马尔可夫半群 $U_t$ 演化。假定固定指针观测把平稳概率推前为圆周 Haar 概率。它的拉回 $J$ 保非负且等距。若一拍和两拍的自相关分别等于 $\kappa_n$ 和 $\kappa_n^2$，展开平方得 $\|(U_1-\kappa_n)Je_n\|_2^2=\kappa_n^2-2\kappa_n^2+\kappa_n^2=0$。它的正自伴半拍必将这个读数乘以 $\sqrt{\kappa_n}$。若这对 $n=1,\ldots,10$ 同时成立，常数由马尔可夫性保持，负指标由共轭得到。半拍读数的三角展开在单位相位取证书给出的负值，并在邻近一段正 Haar 测度的圆弧上仍为负。拉回后与 $U_{1/2}$ 保非负矛盾。上述隐藏站点能复现 $K$ 的一拍核。要求同一固定 Haar 指针同时复现 $K$ 和 $K^2$ 的前十个正谐波自相关，便排除上述这类平稳可逆实现。[固定指针的二滞后排除证明](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7333760562)

## 两步原生回返所见的等价 {#ou-native-two-step-overlap-quotient-detail}

`ARGUED` 对自由单位旋量，记字面 Hurwitz 地址的严格合格重叠为 $u_a$，令 $Z(s)=\sum_a u_a^s$。群坐标中的各地址是右增量，逆元的重叠相同。由自由性，两步有符号回返概率为 $p(s)=Z(2s)/Z(s)^2$。射影回返概率也相同。若两个字面地址的乘积是中心反足元，一项必为中心反号乘另一项的逆元。这种元素为六阶，而每个字面作用为三阶。[完整急性轨道与重叠核](appendix-a-actual-body-transport.md#ou-boundary-native-acute-spectral-gap)

令 $U=\max_a u_a$，则 $F(s)=\log[Z(s)/U^s]$ 满足 $F(2s)-2F(s)=\log p(s)$ 及 $0\le F(s)\le\log64$。因此
$$
F(s)=-\sum_{j\ge0}2^{-j-1}\log p(2^j s).
$$
取前 $K$ 项的截断误差至多 $2^{-K}\log64$。由 $p(s)\ge1/64$，读数一致的小误差也能控制这个对数幂和。正标记的幂和 $e^{F(s)}$ 确定有限多重集 $r_a=u_a/U$，例如逐次取出当前最大尺度及其重数。

在单位范数下，取符号积为正的四个四面体方向 $\alpha_i$，记 $D_{ij}=\langle\bar q\alpha_i q,\alpha_j\rangle$。每个位置的两个未守卫重叠 $(1\pm D_{ij})/4$ 之和为 $1/2$，各有二重逆地址计数。全部重叠的平方和为 $(16+\|D\|_{\mathrm F}^2)/4=16$。自由输入无重叠一的地址。每个遗漏的负项与某个保留的 $u_a>1/2$ 配对。因此 $U$ 是 $\sum_a(Ur_a)^2+\sum_a(Ur_a-1/2)_+^2=16$ 的唯一正解。实际值 $u_a>1/4$ 给出绝对矩阵元 $4u_a-1$，按该重叠计数的一半计重。$u_a=1/4$ 的重数除以四给出零项数。

也可只比较固定 $\kappa>0$ 下 $s=\kappa\gamma$ 的实际正 RH 纵坐标。若两组剖面在该无界序列相同，则 $Z(2s)\widetilde Z(s)^2-\widetilde Z(2s)Z(s)^2$ 在这些标记为零。任何非零有限实指数和最终都有主导项，故交叉乘积恒为零，并给出反演所需的各标记回返概率。[临界线冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

记 $W$ 为 $F_4$ 根的反射群。二十四个单位短根是 Hurwitz 单位 $H$。左乘 $\sigma q=(1+i)q/\sqrt2$ 把它们与二十四个单位化长根互换。它置换两类根方向的并集，故正规化反射群。其平方是左乘 $i$，属于 $W$ 中的带符号坐标置换。记 $\widehat W=\langle W,\sigma\rangle$。单位法向为 $h$ 的根反射写作 $q\mapsto-h\bar q h$。它和 $\sigma$ 均保持字面重叠多重集，因为单位根方向是 Hurwitz 正规化子，而四元数共轭交换两个字面因子。这些作用也保持自由性。

为证明反演确定 $\widehat W$ 轨道，把 $D_{ij}$ 在任意范数下写为二次齐次式，令 $S_k=\sum_{i,j}D_{ij}^k$，其中 $k$ 为偶数。它们是次数 $2k$ 的 $\widehat W$ 不变量。令 $n=\|q\|^2$，$I_d(q)=\sum_{h\in H}\langle h,q\rangle^d$。四个 $W$ 不变量
$$
n,\quad A=I_6-I_6\circ\sigma,\quad B=I_8+I_8\circ\sigma,\quad C=I_{12}-I_{12}\circ\sigma
$$
的次数为 $2,6,8,12$。`CERT` 在 $(8,4,2,1)$ 的有理 Jacobian 行列式为 $-3706409460289536000000$。`ARGUED` 由代数独立性和 $F_4$ 多项式不变量环的四个基本次数，按分次 Hilbert 级数比较可知四者生成该环。额外对合使 $A,C$ 反号，固定 $n,B$，故扩展不变量由 $n,B,A^2,AC,C^2$ 生成。

四个偶阶矩逐次读出这些生成元。`CERT` $S_4,S_6,S_{10},S_{12}$ 中 $B,A^2,nAC,C^2$ 的系数分别为 $2048/5$、$16384/9$、$-268435456/81$、$68719476736/2025$。按此顺序，各式的其余项只依赖已确定的量及已知范数。从仓库根运行 `python3 books/omega-unification/replay/native-overlap-quotient-certificate.py` 可复算。它枚举总奇偶为偶的齐次单项式，在十四个整数旋量上检查有理插值满列秩。`ARGUED` 多项式不变量定理与 $F_4$ 的基本次数见 Humphreys 的 *Reflection Groups and Coxeter Groups*。有限群的多项式不变量分离各轨道，因为对于轨道 $X$，不变量乘积 $\prod_{x\in X}\|q-x\|^2$ 恰在 $X$ 为零。因此两步剖面等价恰为 $\widehat W$ 轨道等价。

此扩展群有 $2304$ 元，由双侧正规化变换及其与四元数共轭的复合组成。它含 $288$ 元的原生有符号群，所以泛型自由回返纤维含八条不同原生轨道。实际弧体的登记把遇到短根墙的轨道合并，而扩展群交换短根墙和单位化长根墙。例如 $(7,7,2,1)/\sqrt{103}$ 只在一面长根墙上，避开短根墙。它的反射群稳定子仅有一个非平凡反射，故为自由起点。左乘 $\sigma$ 得到 $(0,14,1,3)/\sqrt{206}$，属于合并尖点类且两步剖面完全相同。此纤维的短根墙一半合并为尖点，长根墙一半由 $1152/(2\cdot288)=2$ 条未合并原生类组成。[原生类的弧体登记](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

### 推广到非自由轨道 {#ou-native-two-step-nonfree-detail}

`ARGUED` 记从 $q$ 到某一有符号端点 $x$ 的合格地址数为 $m_x$，重叠为 $u_x=\langle q,x\rangle$。由可逆性，$p(s)=\sum_x m_x^2u_x^{2s}/(\sum_xm_xu_x^s)^2$。双侧正规化映射和四元数共轭都置换字面地址，并以同一个等距映射带动地址的实际终点，因而保持终点重数 $m_x$ 与重叠。射影回返同样如此。第一步若与 $q$ 具有正重叠，中间旋量与 $-q$ 的重叠必为负。有限指数和论证仍能把无界 RH 标记上的相等推广到所有正标记，再由连续性得到 $p(0)$ 相等。

非自由起点的共轭作用配准了 $H$ 的某个坐标轴或体对角轴。两个坐标轴匹配会保持第三轴。两个不同体对角轴上的半单位通过 $A_4$ 的不同三阶子群生成 $H$。坐标轴与体对角轴同时匹配也生成 $H$，因为一个半单位循环置换三个坐标轴。这些情形均使起点正规化 $H$。所以非正规化子的非自由起点只有一个匹配轴。正规化子有二十四个重叠为 $1/2$ 的合格地址，均匀分给八个端点，故 $p(s)=1/8$。

经左右正规化变换，可把唯一匹配轴两侧化成同一个有向轴，起点因而与该轴交换。绕坐标轴和体对角轴的正规化旋转周期分别为 $\pi/2$ 与 $2\pi/3$。按该周期约化角度再作四元数取逆，可归为坐标型 $(1,t,0,0)$，$0<t\le\sqrt2-1$，或体对角型 $(1,t,t,t)$，$0<t\le1/3$，再作归一化。每段的稳定子固定，因此实际地址端点相等当且仅当其关于 $t$ 的一次多项式相等。`CERT` 乘开六十四个字面地址，得到以下正的非自环重叠分子，两型分母分别是 $1+t^2$ 与 $1+3t^2$。

| 轴型 | 重叠分子 | 端点数与地址重数 |
| --- | --- | --- |
| 坐标轴 | $1,\ (1+t)^2/2,\ (1-t)^2/2,\ t^2$ | 每项四端点，每端点两个地址 |
| 坐标轴 | $(1-t^2)/2,\ t$ | 每项八端点，每端点一个地址 |
| 体对角轴 | $1-t^2,\ 2t(t+1)$ | 每项三端点，每端点两个地址 |
| 体对角轴 | $(1+4t-t^2)/2$ 及取正时的 $(1-4t-t^2)/2$ | 每项六端点，每端点一个地址 |
| 体对角轴 | $(1+3t^2)/2$ | 十二端点，每端点一个地址 |

`CERT` 同一算术脚本校验两张表。`ARGUED` 坐标型的 $p(0)$ 为 $5/144$。令 $t_c=\sqrt5-2$，体对角型在 $t<t_c$ 时为 $1/27$，其余为 $7/150$。这些值区分两种非自由型与正规化子。自由旋量的每个四面体位置至少有一个正向值及其逆地址对，所以至少有三十二个合格地址，$p(0)\le1/32$。

设 $U,V$ 为最高与次高的不同合格重叠，字面重数分别为 $M_U,M_V$。$p(\infty)$ 的首项修正为 $-2p(\infty)(M_V/M_U)(V/U)^s$，因为分子的修正从 $(V/U)^{2s}$ 开始。坐标型的 $p(\infty)=1/8$ 识别端点并列 $t=\sqrt2-1$。其余 $p(\infty)=1/4$，由 $V/U=(1+t)^2/2$ 确定 $t$。体对角型的两个最大候选为 $1-t^2$ 和 $(1+4t-t^2)/2$，在 $t_c$ 并列时给出 $p(\infty)=1/8$。低侧 $p(\infty)=1/3$，高侧为 $1/6$。分别把 $V/U$ 读作 $(1+4t-t^2)/(2(1-t^2))$ 或其倒数，由单调性确定 $t$。在 $t=1/3$，次高值与 $2t(t+1)$ 并列，只改变其重数，保有上述比值。计入守卫及全部地址重数后，回返剖面便在所有单位起点上精确给出扩展 $F_4$ 轨道。

有限个互异正标记也足够精确识别，取任意 $13{,}824$ 个即可。$D$ 的各行和为零，平方范数为十二。若三项绝对值小于一，由零和可知第四项绝对值小于三，与平方范数矛盾。因此十六个位置中至多八个贡献为正的较小朝向值，每条轨道至多有二十四个不同正重叠层。若两轨道层数为 $L,L'$，将两步概率的分子写作 $u^{2s}$ 的和，分母写作 $u^s$ 的和的平方。交叉乘积中，每对层的两条对角项指数相同，可合并。剩余至多 $LL'(L+L')/2\le13{,}824$ 个指数项。非零的 $M$ 项互异实指数和至多有 $M-1$ 个不同实零点。除以最小指数项，再反复用 Rolle 定理即可归纳。因此在上述有限列表上相等便迫使交叉乘积恒零。列表可以取固定标定下的实际正 RH 零点纵坐标。

### 选取七个标记即可判定回返等价 {#ou-native-seven-selected-marks-detail}

`ARGUED` 从任何预先给定的无限正标记集中，可以选出七个互异标记，使精确两步报告判定所有单位起点的扩展 $F_4$ 轨道。第 3.1 节的黎曼猜想冻结定理给出每个非平凡零点的实部为 $1/2$。`MODEL` 读出取固定标定 $\kappa>0$，以正纵坐标 $\gamma$ 给出标记 $s=\kappa\gamma$。`ARGUED` 可从该无限集中选出七个标记。[临界线冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

概率 $p_q(s)$ 在实指数域 $\mathbb R_{\exp}$ 中可定义。其守卫和端点重数由 $q$ 的多项式符号及等式条件指定，正权重的幂写成 $u^s=\exp(s\log u)$。不同轨道的点对构成 $S^3\times S^3$ 中维数至多六的可定义集 $X$。由上面的非零指数交叉积，每个点对仅在有限个正标记上同报。

设 $X_j$ 为选过 $j$ 个标记后仍无法区分的点对集。若 $X_j$ 维数为 $d\ge0$，点对与其额外同报标记的关联集维数至多 $d$，因为每个点对的标记纤维有限。极小结构的纤维维数定理给出，点对纤维维数至少 $d$ 的标记构成维数至多零的可定义集。该集合有限。从预设的无限集中排除它与已选标记，再取一个，即有 $\dim X_{j+1}<d$。在零维时这一步清空所有剩余点对，故至多七次足够。实指数域的极小性用到 Wilkie 定理。

允许任取正标记时，不同轨道点对与七项同报列表的关联集同样维数至多六，因为点对上的纤维有限。把它投影到七维标记空间，再取闭包，维数仍至多六。因此一个开稠密的七项互异正标记集合可用。选取的列表可精确判定。上面的任意列表上界提供无需挑选的另一保证。

### 用三个符号确定登记后的原生类 {#ou-native-return-registered-three-signs-detail}

`ARGUED` 取首个非零坐标为正的短根和长根方向，略去正的归一化常数后，其乘积分别为
$$
P_{\mathrm S}(q)=q_0q_1q_2q_3\prod_{\epsilon_i=\pm1}(q_0+\epsilon_1q_1+\epsilon_2q_2+\epsilon_3q_3),
\qquad
P_{\mathrm L}(q)=\prod_{i<j}(q_i^2-q_j^2).
$$
两者次数均为十二，故在反足 lift 上符号相同。$W$ 的元素在各根长度内置换带符号的因子，因此两乘积各按一个特征标变换。短根反射只改变短根特征标，长根反射只改变长根特征标。可在反射墙附近取一般位置比较前后各线性因子，只有该墙的因子越过零，而仅有对应长度的乘积含此因子。联合核的阶为 $288$，包含由三阶字面地址生成的 $G\subset W$，因为每个三阶地址在两个符号特征标下均平凡。故联合核就是 $G$。

在同一 $W$ 轨道内，两种墙符号区分全部原生轨道。若 $q'=wq$ 且某个墙乘积非零，符号相等使 $w$ 的相应特征标为正。若乘积为零，存在通过 $q$ 的相应类型反射墙。在 $w$ 右侧复合这个固定 $q$ 的反射，只调整该类型的特征标。因此两墙符号相等就给出从 $q$ 到 $q'$ 的原生作用。

回返数据确定 $(A,C)$ 到共同符号。取首个非零坐标的符号，两项均为零时记零。对非零对，$\sigma$ 同时反号，故此符号确定扩展轨道中的 $W$ 轨道。两项均零时，$q$ 与 $\sigma q$ 的四个 $W$ 生成量相同，属于同一 $W$ 轨道。再加两个墙符号即可精确恢复原生射影轨道。泛型起点的回返纤维含八个原生轨道，所以至少需要三个额外二值读数，这三个符号恰达到该数。齐次式可直接施于有理射线代表。

实际登记先检验 $P_{\mathrm S}=0$。一切满足此式的起点均登记为同一合并尖点类。若 $P_{\mathrm S}\ne0$，登记类由回返剖面和三个符号确定。[由急性词可达性得到的登记](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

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

### 共享装架的时间会怎样改变素数镜像的识别成本？ {#ou-population-tetrahedral-hold-time}

组内各次六位报告独立抽样，保留它们在十二个共同保向四面体旋转下的轨道，因而可读出相对方向。纵标 $u$ 处，素数 $p$ 对应符号的均值为 $\cos(u\log p)$，两臂依次取 $p=(2,3,5;7,11,13)$。高窗逐点制备按解析重数抽取纵标。每发均匀选择六个位置中的一个，再等概率选择实际零点逐点抽样或按几何间距连续扫描。扫描时保留该位的符号，逐点时将其翻转，其余五位独立公平填充。这样在每个有限窗得到精确概率 $2^{-6}(1+b\cdot\theta_T)$，其中 $b$ 是报告的符号向量。扫描按实际总长度归一。经典 RH [@thm-ou-ch03-imported-rh] 定位零点，固定频率 Landau 公式与扫描误差给出 $(\log T)\theta_{T,i}\to\log(p_i)/(12\sqrt{p_i})$。比较的镜像同时交换两臂的前两个坐标。[概率制备与根积和](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366408527)

还可在同一位置先比两臂的符号。两臂同号时把左符号送到左输出，异号时送到右输出；制备翻号与其余五个公平符号照旧。输出的一阶均值此时是两臂制备均值差的和与差，比例均为 $1/12$。在对任意两种输入制备都给出精确线性概率律、且与共同四面体旋转交换的六位读出器中，这个电路使最坏欧氏反演增益由 $12$ 降为锐值 $6\sqrt2$。整场保持时镜像轨道间距放大 $\sqrt2$，四发重装时高窗根积和亏量的首项放大十六倍。[非负性、两臂门实现与最坏方向的锐界](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366702515)

若每组 $B$ 发共用同一未标记的四面体标架，组间独立重装，则前三次的联合项在镜像间精确抵消。第一项可辨信号出现于四发。令 $a=(\log T)^2$。在 $4\le B=o(a)$ 时，达到固定错误率的总发数为 $\Theta(Ba^4/\binom B4)$。每四发重装时，发数随 $(\log T)^8$ 增长；装架保持到 $B\asymp\log T$ 时，降为 $(\log T)^5$。若装架能保持到 $B\asymp a$，则 $\Theta(a)$ 发足够且必要。[成组读数的二项式展开与高斯极限](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366485711)

回到只保留一个均匀随机位置符号的单坐标电路。用一对有限零点就能比较它的两种装架方式。等概率取第 6709、6710 个零点作逐点制备，从首个零点起扫描长度 $\ell=M/2$，其中 $M$ 是两路线的归一角差。用区间相位积分包住许可的全部扫描长度。若每四发重装，在已知实际长度时，将等先验错误率降至 $10\%$ 需要至少 $1.98\times10^{36}$ 个独立组。若整场保持装架，比较六个样本均值与两个候选轨道，至多 $1.23\times10^{12}$ 发便已足够，即使只知道扫描长度的区间。[实际零点、角差及有限样本界](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366547480)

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

### 重逢、制备权重与素数频率

上面的分类给出了可以重逢的门对。要计算它们重逢的频率，还需要指定地址与起始态的制备方式。

<a id="measurement-arc-four-tick-reunion-resolution-law"></a>

**仪器把距离不超过 $\epsilon$ 的两个末端读作重合时，会登记多少次重逢？** `MODEL` 在[四拍双侧门实验](#four-turn-gates-all-bilateral-native-right-turn-reunions)中独立均匀抽取有序地址 $A,B$，只比较两末端在单位 $S^3$ 中的欧氏弦长 $D$。每对门字从同一个 $q$ 出发。连续制备时 $q$ 独立于 $(A,B)$ 按 Haar 测度抽取，原生制备时取任一固定 Hurwitz 单位元。这项读数覆盖所有门字，包括共线转向或局部静止的情形。沿用两侧相对旋子 $C_L,C_R$。由四元数范数在单位元乘法下不变，

$$
D=|C_L q-qC_R|=|C_L-qC_Rq^{-1}| .
$$

`ARGUED` 在 $64^2$ 个有序门对中，256 对两侧相对旋子均为 $1$，给出 $D=0$。1536 对一侧为 $1$、另一侧为纯虚单位，给出 $D=\sqrt2$。余下 2304 对两侧均为带符号坐标轴。当 $q$ 按 Haar 制备时，$qC_Rq^{-1}$ 均匀分布在单位球面，它与固定 $C_L$ 的点积 $u$ 在 $[-1,1]$ 上均匀。因此这一类的 $D^2=2-2u$ 在 $[0,4]$ 上均匀。对 $0\le\epsilon\le2$，完整累积分布为

$$
\mathbb P(D\le\epsilon)=\frac1{16}+\frac9{64}\epsilon^2+\frac38\,\mathbf1_{\{\epsilon\ge\sqrt2\}}.
$$

若 $q$ 是任一给定的 Hurwitz 单位元，在上述第三类中 $C_L$ 和 $qC_Rq^{-1}$ 是独立均匀的带符号坐标轴。它们同向、正交、反向的概率分别为 $1/6,\,2/3,\,1/6$。合并三类后，$D$ 仅取 $0,\sqrt2,2$，相应概率为 $5/32,\,3/4,\,3/32$。

两种制备的 $\mathbb E D^2,\mathbb E D^4,\mathbb E D^6$ 同为 $15/8,\,9/2,\,12$。首次不同的平方弦长整数矩是四阶，也就是 $\mathbb E D^8$，Haar 起点给 $174/5$，原生起点给 $36$。其中连续分支的第 $j$ 个平方弦长矩为 $4^j/(j+1)$，可逐项复核。于是仅以低阶矩标定的端点仪表会给相同的读数。直接测严格重逢率或扫描分辨阈值就能区分这两种制备。

<a id="measurement-arc-native-reunion-preparation-measure"></a>

**两次均匀选择卦门，直角重逢的频率如何随起点的制备方式改变？** `MODEL` 在[全部双侧卦门的四拍分类](#four-turn-gates-all-bilateral-native-right-turn-reunions)中，两个地址独立、均匀且有序地从 64 个地址抽取。成功要求两路同端点、每次换向的两切向均非零且正交。比较两种与地址选择独立的起点制备，在 $S^3$ 上按归一化 Haar 测度抽取，或者取 24 个带符号 Hurwitz 单位元中的任意一个。

`ARGUED` 对 Haar 起点，需要落在特定重逢大圆上的 576 对各自成功概率为零。具有全空间相同终端映射而左右翻转奇偶不同的 128 对只排除 $R_qr=\pm\ell$ 的起点，这两个纤维都是零测集。因此成功概率为 $128/4096=1/32$。若还要求两轴的瞬时速率相等，又须 $\ell\cdot R_qr=0$，它是球面赤道在霍普夫投影下的原像，三维 Haar 测度也为零。在乘积度规中，取每拍时长使两轴速率均低于光速。两门字以每种速率各走两拍，因此总固有时相同。

对任一个 Hurwitz 起点 $q$，共轭 $r\mapsto qrq^{-1}$ 置换八个三爻。把所有右侧因子按此置换即可在 $q=1$ 做计数。全空间重逢的 128 对中，左轴固定时右轴的八种符号有两种平行或反平行，剩 $96$ 对非退化。体对角的点积只能是 $\pm1,\pm3$（未归一化），所以这 96 对的两轴速率均不同。在左右都翻一位的类中，每侧 24 对的相对旋子 $C$ 等量分布于六条带符号坐标轴，每个取值四次。这来自保向立方体旋转对六个取值的可迁性。要求 $C_L=C_R$ 留下 $6\cdot4^2=96$ 对。静止要求 $A$ 的左右轴相等。两轴速度相等便也迫使 $B$ 的左右轴相等，故恰好删去左右两对完全一致的 24 种。剩余 72 对在等速下重逢。

于是每个原生起点恰有 $168$ 个成功的有序门对，频率 $21/512$，其中 $72/4096=9/512$ 还满足逐段等速。24 个起点可以用双倍整数四元数逐个复算。枚举门对，先检验 $C_Lq=qC_R$，再对 $A,B$ 的切向检验非零且点积为零。满足上述条件即计为成功。只在成功项内比较平方范数，统计等速子类。两个制备使用同一组门和同一判别式，频率差来自起点落在精确重逢集合上的概率。

<a id="measurement-arc-native-eighth-chord-prime-frequency"></a>

**每行内共用一个起点、各行可取不同起点时，四拍弦长的哪个偶次矩首次反映这一选择？** `MODEL` 在[末端弦长实验](#measurement-arc-four-tick-reunion-resolution-law)中，固定单位旋子 $q$，遍历全部 $4096$ 个有序门对。令 $R$ 表示 $w\mapsto qwq^{-1}$ 在 $i,j,k$ 标架中的三维旋转矩阵，$D$ 为两条门字的末端弦长，$\mathbb E$ 只对门对取均值。

`ARGUED` 在两相对因子均为纯虚单位的分支（占 $9/16$）中，点积 $u$ 取 $\pm R_{ij}$，每个坐标对与每个符号等权。于是 $\mathbb E[u^2\mid\text{此分支}]=1/3$，因为旋转矩阵三个列向量各有单位长度，所有奇次矩为零。结合另外两个分支的固定弦长，得到对每个 $q$ 都成立的公式

$$
\begin{aligned}
(\mathbb E D^2,\mathbb E D^4,\mathbb E D^6)&=(15/8,9/2,12),\\
\mathbb E D^8&=33+\sum_{i,j=1}^3 R_{ij}^4 .
\end{aligned}
$$

例如 $q=(3+4k)/5$ 给出 $\mathbb E D^8=13949604/390625$，可逐项对整数卦门求和核验。若沿 $k$ 轴制备 $q=\exp(k\theta/2)$，则上式化为 $2\mathbb E D^8-71=\cos(4\theta)$。这一步只需测末端弦长。把持续变化的制备角赋给每一行需要外部校准。

取固定整数 $m\ge2$，在第 $\gamma$ 行指定 $\theta=\gamma\log m$，其中 $0<\gamma\le X$ 按解析重数计入。利用[书中冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，在[附录 C.1 的显式公式](appendix-c.md)中取 $x=m^4$，得到

$$
\frac1X\sum_{0<\gamma\le X}(2\mathbb E_\gamma D^8-71)
=-\frac{\Lambda(m)}{2\pi m^2}+O_m\!\left(\frac{\log^2 X}{X}\right).
$$

`CERT` 用 [128 位球算术程序](https://github.com/the-omega-institute/trureturing-books/blob/fe7b0e3656d47d1b1798b0ed4b5d9af84d58e17b/books/omega-unification/replay/native-eighth-chord-window.py)（Python 3 与 python-flint 0.8）可复核这组数值。 以 128 位球算术计算高度 284 以内的 128 个正纵标，该归一化和在 $m=2,4,6$ 时分别为 $-0.01192,-0.02951,-0.06245$（五位小数）。相同的四拍门中，二、四、六次弦长矩对所有选择角均给常数。算术读数通过八次矩进入。

<a id="measurement-arc-two-labelled-native-chords-determine-zero-phase"></a>

**知道每条弦来自哪个地址，能否找回无标签统计中丢失的零点相位方向？** `MODEL` 沿用[轴向起点 $q=\exp(k\theta/2)$ 的四拍实验](#measurement-arc-native-eighth-chord-prime-frequency)，每次仍比较 $AABB$ 与 $ABBA$。让 $A$ 的两侧都是 $(+++)$。第一种设置让 $B$ 的左右侧都是 $(+-+)$。第二种让 $B$ 的左侧为 $(++-)$、右侧为 $(+-+)$。分别测两个设置的末端弦长 $D_1,D_2$，保留设置编号。

`ARGUED` 一侧 $a=(+++)$、$b=(+-+)$ 时，相对旋子 $(ab^2a)^{-1}a^2b^2=-i$。把 $b$ 换为 $(++-)$ 时该旋子为 $-j$。因此第一种设置在左右两侧比较 $-i,-i$，第二种比较 $-j,-i$。沿 $k$ 轴的旋转把 $i$ 送到 $i\cos\theta+j\sin\theta$，从而

$$
(D_1^2,D_2^2)=(2-2\cos\theta,\,2-2\sin\theta).
$$

两读数确定 $\theta\bmod 2\pi$。对于任意两个输入角，读数向量的欧氏距离精确等于 $4|\sin((\theta-\phi)/2)|$。若要求在整个相位圆上通过固定、连续的单个实数读数作唯一辨认，则不可能，因为圆不能连续单射到实直线上。对 $\theta=\gamma\log m$，把纵标选为共轭的 $-\gamma$ 会保持第一项，第二项关于 $2$ 反射。它在 $\sin\theta\ne0$ 时辨认纵标方向。

若仍走全部 $4096$ 对却丢掉设置编号，活动分支的点积仅按等概率记录带双符号的矩阵条目 $\pm R_{ij}$，只剩 $|\cos\theta|,|\sin\theta|$ 的无序信息及固定条目。两个轴向角的全体无标签弦长分布相同，恰好等价于 $\phi=\pm\theta+n\pi/2$（模 $2\pi$）。正向可由此前的八次矩恢复 $\cos4\theta$ 得到。反向由两个绝对值的交换和反号不改变分布得到。这给出了同一批原生门实验在保留和丢弃地址标签时各自的精确观测等价关系。

<a id="measurement-arc-rational-seeds-preserve-prime-frequency"></a>

**只允许有理单位旋子作为起点，还能得到四拍弦长的素数幂极限吗？** `MODEL` 在[八次弦长矩实验](#measurement-arc-native-eighth-chord-prime-frequency)中固定整数 $m\ge2$。每行把 $\gamma\log m$ 化为主角 $\theta\in[-\pi,\pi]$，取 $t=\tan(\theta/4)$。对整数精度参数 $Q\ge1$，以最近整数 $b$ 近似 $Qt$，平局任选其一。实际制备如下有理旋子。

$$
q_{Q,b}=\frac{Q^2-b^2+2Qb\,k}{Q^2+b^2}.
$$

其范数恰为一，两个非零坐标的公分母至多 $2Q^2$。所有卦门因子均有有理坐标，所以转移后的四个拍末状态和弦长平方也都是有理数。

`ARGUED` 制备角为 $\widehat\theta=4\arctan(b/Q)$。由于 $\arctan$ 的导数绝对值至多一，$|\widehat\theta-\theta|\le2/Q$。每行的实际读数 $2\mathbb E D^8-71=\cos(4\widehat\theta)$ 与目标余弦最多相差 $8/Q$。若 $N(X)$ 为高度 $X$ 以下计入重数的正零点数，则在原有显式公式误差之外，高度归一化和只增加至多 $8N(X)/(XQ)$ 的绝对误差。取 $Q=\lceil(\log X)^2\rceil$，由 $N(X)=O(X\log X)$ 得到与连续制备相同的固定频率极限 $-\Lambda(m)/(2\pi m^2)$。这里的[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)用于确定零点项，而门的有理坐标负责每一行的精确执行。

`CERT` 用 [128 位球算术程序](https://github.com/the-omega-institute/trureturing-books/blob/fe7b0e3656d47d1b1798b0ed4b5d9af84d58e17b/books/omega-unification/replay/native-eighth-chord-window.py)（Python 3 与 python-flint 0.8）可复核这组数值。 在 $X=284,\ Q=32$ 时，用 128 位球算术将首 128 个正零点对应的 $b$ 各自确定为唯一整数，再用有理切比雪夫恒等式计算 $\cos(4\widehat\theta)$。得到的高度归一化和在 $m=2,4,6$ 时分别为 $-0.01122,-0.03115,-0.06458$（五位小数）。同一批行与连续制备之差的绝对值分别小于 $0.00070,0.00165,0.00213$。

若要比较已重逢路线的局部速率，可先求[有理起点的速率差](#mirror-arc-rational-equal-speed-approach)，再用[轴向分母界](#mirror-arc-axial-rational-height-sharp-law)判断给定制备精度下能分辨多小的差异。

### 用整数程序复算四拍重逢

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

::: {.theorem #thm-ou-pell-sharp-diagonal-rotors title="任意大最小公分母上的 Pell 旋子" lean="D5/S3/Geometry/UnitQuaternions/PellSharpDiagonal.unbounded_pell_rotors"}
对每个自然数 $N$，存在整数 $H,x,y,z$，其中 $H>N$。纯有理四元数 $q=(xi+yj+zk)/H$ 的范数平方为 $1$。对 $\ell=i+j+k$，令 $F$ 为 $q\ell\bar q$ 的三个虚部坐标之和，则
$$
2(x+y+z)^2-3H^2=-1,\qquad H^2F=-1 .
$$
$Hq$ 的各坐标都是整数。对任意整数 $k$，若 $kq$ 的各坐标都是整数，则 $H\mid k$。因此 $H$ 是 $q$ 的最小正公分母。
:::

::: proof
从 $(s,H)=(1,1)$ 出发，沿 Pell 递推 $(s,H)\mapsto(5s+6H,4s+5H)$ 每次取两步。所得 $H$ 趋于无穷，$s\equiv 1\pmod 3$ 且 $2s^2-3H^2=-1$。取 $z=(s-1)/3$、$x+y=(2s+1)/3$、$x-y=H$，则 $x+y+z=s$ 且 $x^2+y^2+z^2=H^2$。代入共轭读数公式得到 $H^2F=-1$。若整数 $k$ 消去 $q$ 的所有分母，则 $H\mid ks$。由 $k=3kH^2-2s(ks)$ 得 $H\mid k$。完整证明由 Lean 内核检查。
:::

这族每次迭代两步的构造给出的前两个非平凡起点是 $(81i-8j+36k)/89$ 与 $(7921i-800j+3560k)/8721$。沿这族制备 $H^2|F|$ 恒等于一，固定坐标轴制备则有[一阶精度下限](#mirror-arc-axial-rational-height-sharp-law)。共同拍长取 $D>2\pi/3$ 时，两条四拍路线在每个起点都有同一端点和同一总固有时。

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

- <a id="mirror-arc-rational-clock-phase-sign-decoder"></a> [只看两个局部速度的差距大小，能知道哪一段更快吗？](appendix-g-rational-clock-gap-readouts.md#mirror-arc-rational-clock-phase-sign-decoder)
- <a id="mirror-arc-exact-sharp-height-factorization"></a> [给定一个奇分母，能只用整数运算判定是否达到局部分段速度平方差的下界，并给出制备吗？](appendix-g-rational-clock-gap-readouts.md#mirror-arc-exact-sharp-height-factorization)
- <a id="mirror-arc-native-clock-divisor-multiplicity"></a> [能从素数分解算出指定钟读数的全部制备数吗？](appendix-g-rational-clock-gap-readouts.md#mirror-arc-native-clock-divisor-multiplicity)
- <a id="mirror-arc-zero-density-sharp-rational-heights"></a> [按分母高度取样，达到最优局部速差的制备高度有多常见？](appendix-g-rational-clock-gap-readouts.md#mirror-arc-zero-density-sharp-rational-heights)
- <a id="mirror-arc-fixed-quadratic-speed-precision-density"></a> [若允许常数倍的误差，会有正比例的分母达到二次精度吗？](appendix-g-rational-clock-gap-readouts.md#mirror-arc-fixed-quadratic-speed-precision-density)
- <a id="mirror-arc-native-speed-cubic-prime-readout"></a> [同一对四拍路线能用局部钟速读出素数幂频率吗？](appendix-g-rational-clock-gap-readouts.md#mirror-arc-native-speed-cubic-prime-readout)
- <a id="mirror-arc-cubic-clock-sharp-axial-trough"></a> [在上一实验中，波形的正峰和负峰都能用有理起点精确制备吗？](appendix-g-rational-clock-gap-readouts.md#mirror-arc-cubic-clock-sharp-axial-trough)
- <a id="mirror-arc-two-unsigned-speed-reads-prime-signal"></a> [取绝对值的观察者，最少需要哪些制备来读出同一轴角的素数幂信号？](appendix-g-rational-clock-gap-readouts.md#mirror-arc-two-unsigned-speed-reads-prime-signal)
- <a id="mirror-arc-unsigned-axial-phase-collision"></a> [从钟速大小能否重建整个轴向角？](appendix-g-rational-clock-gap-readouts.md#mirror-arc-unsigned-axial-phase-collision)

## 半拍门转移与两种盲切

<a id="mirror-arc-native-tick-readout-law-gap"></a>

**六十四门的仪表要保留哪些标签，才分得出一拍和两拍？** `MODEL` 从十二个射影旋子标签 $x\in A_4$ 中任选起点，每一拍独立、等概率抽取一个原生地址。按[原生门的转移律](appendix-a-complementary-calibration-design.md#mirror-arc-native-fractional-clock-gate-law)，终点分为三个各含四个标签的陪集。仪表用同一个确定函数 $f$ 给每个标签指定一种输出。令 $\mu_i$ 为第 $i$ 个陪集内四个输出各取权 $1/4$ 所得的分布，$\bar\mu=(\mu_1+\mu_2+\mu_3)/3$。对同一起点重复试验，比较一拍和两拍的完整输出分布。

`ARGUED` 若起点属于陪集 $i$，经过 $t=1,2$ 拍所得的读数分布为 $\bar\mu+4^{-t}(\mu_i-\bar\mu)$。因为终点在每个陪集内均匀，而三个陪集间的转移保留常数分量、每拍将零和分量乘 $1/4$。所以在所有起点上两种输出分布都相同，恰好要求三个陪集各自的四个输出构成相同的多重集。举例来说，在各陪集内分别把四个标签赋予数字 $1,2,3,4$，观察者每拍后都能读到两比特，却不能由这个末端读数的分布分辨拍数。

若多重集不同，在最容易区分的起点，两分布之间的总变差至少为 $1/32$，至多为 $1/8$。总变差按事件概率之差的最大绝对值定义。选一个在三个陪集出现次数 $n_i$ 不全相等的输出，令 $\bar n=(n_1+n_2+n_3)/3$。三个整数若极差至少为二，则 $\max_i|n_i-\bar n|\ge1$；极差为一时，一侧有两个相同整数，最大偏差为 $2/3$。这一事件在一拍与两拍的概率差为 $3|n_i-\bar n|/64$。仅给一个标签亮灯的二值仪表达到下界。另一方面，$\bar\mu$ 中有 $1/3$ 来自 $\mu_i$，故 $\|\mu_i-\bar\mu\|_{\rm TV}\le2/3$；乘上 $1/4-1/16=3/16$ 即得上界。输出陪集名的仪表达到上界。这里检验的是独立抽取原生门地址的端点分布。

<a id="mirror-arc-two-blind-cuts-same-endpoint"></a>

**两位观察者各自看不出走了一拍还是两拍，把同一终点的读数对齐以后能看出吗？** `MODEL` 使用[十二个射影标签上的六十四门实验](appendix-a-complementary-calibration-design.md#mirror-arc-native-fractional-clock-gate-law)，每拍独立均匀抽取地址。将三个四元陪集标为 $C_0,C_1,C_2$。在每个陪集内任选两个标签记作 $u=0$，余下两个记作 $u=1$。第一只仪表读 $F=u$，第二只读 $G=u\mathbin{\oplus}\mathbf1_{C_0}$，其中 $\oplus$ 是模二加法。两只仪表可共同读取一个终点，不改变经典门抽样。

`ARGUED` 无论给定哪一个输入和哪一个输出陪集，两只仪表的单独读数都各为公平比特。对只保留 $F$ 的观察者，即使把许多拍后的比特按顺序记下来，每一步的新比特在给定全部过去状态后仍然公平；故任意固定次数的读数是独立公平的。观察者若在相邻两次读数之间插入一个未记录的原生门拍，同一串记录仍有同样的分布。单独使用 $G$ 也一样。

在同一终点共同读取时，$F\oplus G=\mathbf1_{C_0}$。从 $C_0$ 中的任意初态出发，一拍后该事件概率为 $1/2$；两拍后为 $1/3+(2/3)4^{-2}=3/8$。因此同一终点的联合读数在一拍与两拍间有 $1/8$ 的总变差。给定异或结果后，$F$ 是公平比特，$(F,G)$ 的剩余分布与拍数无关，所以 $1/8$ 也是精确值。若两只仪表各自读取一次独立重复制备，两读数的联合分布在两种拍数下都是均匀的四种组合。这个实例把“同一空间的两个观测切片”落实为可检验的操作要求，即保留它们是否来自同一个终点。
