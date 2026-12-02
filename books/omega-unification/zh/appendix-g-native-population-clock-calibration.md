# G.8.2 从总体记录标定原生钟的增益与权重

考虑[完整原生轨道的原始钟历史](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification)。每条路径保持一个谱标记。以下实验使用独立制备路径的时长联合律，辨认共同增益及合法门址的相对权重。

**准备、核与读数。** `MODEL` 固定上述完整 $G$ 轨道 $O$，每条路径从一个已知射线的指令历元独立开始，初始射线的选取与标记独立。用当前射线的单位提升 $q$ 和原双侧门 $g_\alpha$，保留全部 64 地址及严格守卫 $0<u_\alpha(q)=q\cdot g_\alpha q<1$，每个合法地址的原时长为 $\tau_\alpha(q)=-\log u_\alpha(q)$。在轨道所取重叠处要求 $0<w(u)<\infty$。每条路径只抽一次隐藏标记 $\Lambda$，此后一直保留。固定且已知的 Poisson 宽度 $a>0$ 与中心 $u_0\in\mathbb R$ 给出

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

返回[标定结论与观测条件](appendix-a-hopf-fiber-clocks.md#ou-native-finite-population-calibration)。
