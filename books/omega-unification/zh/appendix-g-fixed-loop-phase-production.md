# 固定指令环的相位制备

固定的 $30^3$ 指令环如何提供同一算术条目的相位副本？本页完整给出两种制备及其来源边界：完整水平载体经固定转换产生 $2mJ$ 相位；全分支受控投影把权重一的 $mJ$ 写入混合探针。后者的模长损失为 $O(m/M)$，辐角误差为 $O(m/M^2)$，因此在固定正半径下界上，每份相位误差 $\delta_\phi$ 可用 $O(\delta_\phi^{-2})$ 次受控调用保证。[有限李系数估计与相位访问](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score)证明混合读数与原律评分的合成。所有状态、重置、参考与联合操作的物理实现及校准费用保持 `MODEL` 身份。

## 固定指令环到带参考的相位态

<a id="mirror-arc-qomega-route-fixed-loop-compiler"></a>

**固定环给出什么，有限编译还缺什么？** `ARGUED / MODEL` [固定时间原生环 §G.3.2](ch03-s04-s03-native-directions-and-loop-calibration.md#calibration-ou-native-clock-loops) 的字是三个逐条执行的地址 $30$，不是把整字端点接成一条常值弧。沿用其 $L=(1+i+j+k)/2$、$H_{30}(q)=LqL$ 与连接 $\alpha=\langle q^{-1}dq,i\rangle$。令 $v=(i+j+k)/\sqrt3$。由于 $L=e^{\pi v/3}$、$L^3=-1$，从 $1$ 出发的顶点为 $1,L^2,L^4,1$；三个最短有向弧拼成

$$
q(s)=e^{sv},\quad 0\le s\le2\pi,\qquad
\alpha(q'(s))=\frac1{\sqrt3},\qquad J=\frac{2\pi}{\sqrt3}.
$$

每步角长 $2\pi/3$、端点重叠 $-1/2$；整字的原始端点仍是 $1$，在任意输入上也是恒等作用。右纤维作用为 $q\mapsto qe^{i\phi}$，故水平提升为 $\widetilde q(s)=q(s)e^{-is/\sqrt3}$：其连接值为 $1/\sqrt3-1/\sqrt3=0$。保留该提升并连续绕基路径 $N$ 次，终端为

$$
h_N=e^{-iNJ},\qquad H_i(h_N)=h_Ni\bar h_N=i.
$$

这是四个不同对象：连接积分 $NJ$、完整水平载体 $h_N$、恒定终端射线 $i$，以及切向量的平行移动。圆 $S^3$ 的 Levi-Civita 移动在这条整大圆上是恒等：沿圆的单位切向量回到自身，垂直于圆平面的两个常向量始终平行。投影球面上的切向量移动又属于另一个切丛；其读数不自动是可执行的完整四元数。重复读取一个数值 $J$ 也不提供副本或相位门。

**已有固定字可转换完整载体。** 对已提供的 $h_N$，执行地址 $1\to30$。由前节的地址公式及 $L^2=-\bar L$，其完整端点映射为

$$
\begin{aligned}
K(q)&=H_{30}(H_1(q))=qL^2=-q\bar L,\\
H_i(K(h_N))&=h_N(\bar L iL)\bar h_N
 =h_Nk\bar h_N\\
&=\cos(2NJ)k+\sin(2NJ)j.
\end{aligned}
$$

所以在同一 $X=k,Y=j,Z=-i$ 标架中，转换后的纯态是 $\tau_{2NJ}$，不是 $\tau_{-NJ}$。这里仅用了两个固定端点作用，没有可变斜率、反向环或任意角控制。一次已有手征右门 $q\mapsto q\bar L$ 也给同一射线；以下统一按两个地址计费。该转换必须作用于完整载体：$h_N$ 与 $h_Ne^{i\chi}$ 的输入霍普夫射线相同，输出相位却相差 $-2\chi$。例如 $1,i$ 的输入射线均为 $i$，转换后分别为 $k,-k$。故不存在仅以输入霍普夫射线为参数的同一映射 $K$；它也不是由这个四维公式自动得到的量子比特信道。允许的整体符号 $h_N\mapsto-h_N$ 不改变输出。无已保留的水平载体时，原始 $30^{3N}$ 后接 $K$ 始终给 $H_i(K(1))=k$，与 $N$ 无关。

**有限正索引编译，含显式常数。** 给定有理容差 $0<\varepsilon\le1$ 和目标相位 $e^{i\theta}$，假定选择侧提供一个有理转数 $\widehat y$，满足 $2\pi d_{\mathbb T}(\widehat y,\theta/(2\pi))\le\varepsilon/4$；这里 $d_{\mathbb T}(x,y)=\min_{a\in\mathbb Z}|x-y-a|$。存在有限可计算的正整数 $N\le Q<672/\varepsilon$，使

$$
d_{\rm ang}(2NJ,\theta)<\frac\varepsilon2,
\qquad |e^{2iNJ}-e^{i\theta}|<\frac\varepsilon2,
\qquad d_{\rm ang}(a,b)=2\pi d_{\mathbb T}(a/(2\pi),b/(2\pi)).
$$

完整构造如下。从 $(U_0,V_0)=(1,0)$ 递推

$$
U_{r+1}=7U_r+12V_r,\qquad V_{r+1}=4U_r+7V_r.
$$

取第一个 $U_r\ge48/\varepsilon$，令 $Q=U_r,P=2V_r$。递推保持 $U_r^2-3V_r^2=1$、$U_r$ 奇、$V_r$ 偶，因而 $\gcd(P,Q)=1$。当 $r\ge1$ 时 $1/2<V_r/U_r<1/\sqrt3$，故相邻 $U$ 的比值小于 $7+4\sqrt3<14$，首次越阈保证 $48/\varepsilon\le Q<672/\varepsilon$。令 $\beta=2/\sqrt3$，有严格估计

$$
0<\beta-\frac PQ
=\frac{2}{\sqrt3 Q(Q+\sqrt3 V_r)}<\frac1{Q^2}.
$$

最后一个不等式由 $V_r>Q/2$ 得出。将有理数 $Q\widehat y$ 舍入到最近整数 $k$，每次半整数平局均取较小整数，再将 $k$ 模 $Q$ 化。用欧几里得算法解 $PN\equiv k\pmod Q$，取 $1\le N\le Q$；余数零对应 $N=Q$。于是

$$
\begin{aligned}
d_{\mathbb T}(N\beta,\widehat y)
&\le N|\beta-P/Q|+\frac1{2Q}<\frac3{2Q},\\
d_{\rm ang}(2NJ,\theta)
&<\frac{3\pi}{Q}+\frac\varepsilon4
\le\left(\frac\pi{16}+\frac14\right)\varepsilon
<\frac\varepsilon2.
\end{aligned}
$$

此处 $2NJ=2\pi N\beta$。弦长不大于最短圆弧长，给出第二个结论。所有比较、舍入和模逆均为有限有理或整数运算；递推每步至少乘七，故阈值搜索也有限。这个证明检验了固定环控制下的 $O(1/\varepsilon)$ 环数；仅援引稠密性不能给出这条界。若要覆盖整个圆周，至多 $M$ 次环产生的 $M+1$ 个候选角以半径 $a<\pi$ 覆盖圆周，长度比较迫使 $M+1\ge\pi/a$。这只是整圆覆盖的下界；不能将它当作实际离散 RH 相位支持上的最坏情形下界。

**带符号条目、平局与极限。** 选择器接收本批保留的原始条目 $o$，不重新抽样。目标可直接由无分支跳跃的圆周值

$$
z(\gamma)=\frac{\gamma^2-1/4+i\gamma}{\gamma^2+1/4}
$$

解码。对非零 $\gamma$ 它等于 $e^{i\theta_o}$；负号取共轭，重数标签始终分别保留。沿实 $\gamma$ 轴的圆周速度为 $|z'(\gamma)|=1/(\gamma^2+1/4)\le4$。因此一个误差至多 $\varepsilon/32$ 的带符号高度证书，连同误差至多 $\varepsilon/8$ 的有理转数圆周近似，足以提供编译器要求的 $\varepsilon/4$ 输入证书。这里后一个误差用角度计。舍入仅作用于已取得的有理 $\widehat y$；无须判断真实相位恰好是否落在网格分界。$\gamma=0$ 时圆周公式连续给 $-1$，可用 $\theta=\pi$；实际非平凡零点不含此条目。$|\gamma|\to\infty$ 时 $z\to1$；若已有 $|\gamma|\ge8/\varepsilon$ 的证书，可用目标近似零，因为 $|\theta|\le1/|\gamma|\le\varepsilon/8$。这仍保留每个原条目的质量和记录。

有理高度代理之后的转数计算也可完全有限化。令 $B=\lceil128/\varepsilon\rceil$，用 $S_B(x)=\sum_{a=0}^B(-1)^a x^{2a+1}/(2a+1)$ 在 $|x|\le1$ 逼近 $\arctan x$，交错级数余项至多 $1/(2B+3)$，并取有理 $\widehat\pi=4S_B(1)>3$；下界由 $S_7(1)>3/4$ 及奇数部分和递增得到。当 $|x|>1$ 时用 $\arctan x=\operatorname{sgn}(x)\pi/2-\arctan(1/x)$，其中 $x=1/(2\widehat\gamma)$。用 $S_B$ 与 $\widehat\pi$ 替换后再乘二，所得有理角 $\widehat\theta$ 的误差至多 $3\varepsilon/128$，且 $|\widehat\pi-\pi|\le\varepsilon/64$。于是取 $\widehat y=\widehat\theta/(2\widehat\pi)$，相对于代理目标的角误差至多 $\varepsilon/32+\varepsilon/48=5\varepsilon/96<\varepsilon/8$。这里用了 $|\theta|\le\pi<4$、$\widehat\pi>3$；代理为零时直接取 $\widehat y=1/2$。这给出所需有理转数证书的一个显式算法，不要求无误差实数比较。

编译对目标 $\theta=0$ 同样成立；正整数 $N$ 时 $N\beta$ 不可能为整数，所以不能声称此目标被精确命中。若允许零次环，零目标可由 $N=0$ 精确给出。容差 $\varepsilon=0$ 不在有限编译结论内，对其他实际目标也未证明有限精确命中。条目标签、RH 和一个形式上的实数表达式都不自动给出高度证书；取得证书的费用记为 $C_{\rm occ}(o,\varepsilon)$，没有在无界高度上给出统一时间或位复杂度界。

**时钟、漂移与费用。** 理想编译每份指定 $3N$ 个原始路径地址及两个转换地址，合计 $3N+2<2016/\varepsilon+2$。每地址耗时 $\tau$ 的约定时钟给 $(3N+2)\tau$；这是路径指令的约定时间，水平跟踪、重置与证书若占用额外时间必须另计。若原始圆 $S^3$ 指令弧以角速率 $w>0$ 遍历，环段耗时 $2\pi N/w$，转换时间另计。水平路径的单位参数速率为 $|v-i/\sqrt3|=\sqrt{2/3}$，故其长度为 $2\pi N\sqrt{2/3}$；不能把不同路径的速率偷换成同一个物理时钟。这里的负重叠不在 $-c\log\cos a$ 的正重叠时钟定义域内；不能用该时钟的小弧估计替固定环计费。

一个明确噪声模型是：每环在理想水平终端上增加一个右纤维角误差 $\Delta_r$，$|\Delta_r|\le\eta$；共同参考的纤维角误差至多 $\sigma_0$；转换与最终状态校准的复布洛赫坐标误差至多 $\kappa$。假定这些证书对实际发出的状态成立，则三角不等式和相位加倍给每份

$$
|z_{\rm out}-e^{i\theta_o}|
\le E:=\min\left(2,\frac\varepsilon2+2Q\eta+2\sigma_0+\kappa\right).
$$

同向相干漂移可累积为 $N\eta$，独立中心随机误差则不同：若各 $\Delta_r$ 均值零、方差至多 $\sigma^2$，则 $\mathbb E|\sum_r\Delta_r|\le\sigma\sqrt N$，给平均坐标误差上界 $\varepsilon/2+2\sigma\sqrt Q+2\sigma_0+\kappa$，再以二截断。该结论须用所声明的独立性；其他方向噪声需另给状态证书。例如 $\eta\le\varepsilon/(8Q)$ 且 $2\sigma_0+\kappa\le\varepsilon/4$ 时，确定性界为 $E\le\varepsilon$；这要求的逐环精度随 $Q$ 增长而收紧。达到这些证书的校准费用 $C_{\rm cal}(\eta,\sigma_0,\kappa)$ 与水平装置费用均另计。这里没有证明噪声地板、最优性或物理加速。

**接回完整原律的消费者。** 尚需的 `MODEL` 生产者映射可精确写为

$$
(o,\varepsilon,\text{共同参考},\text{新鲜重置})
\longmapsto N(o,\varepsilon)
\longmapsto h_{N(o,\varepsilon)}
\mathrel{\mathop{\longmapsto}^{K}}\rho_{o,j,\ell}.
$$

中间一步须沿相同基环跟踪水平提升、保留完整终端及参考，在环与环之间不丢失纤维相位；不把原始门端点改称水平端点。由于 $H_{30}(qe^{i\chi})$ 一般不等于 $H_{30}(q)e^{i\chi}$，直接把同一地址作用到上次水平终端并不保证重走相同基环。每个局部副本从同一已校准的初始纤维重新执行整个过程，所有副本使用同一原条目，且在隐藏旋子之前交付。读出后未知态的克隆或重用不在此合同内；若转换读取消耗载体，就必须重新制备。给定条目与声明的共同校准变量后，还须有条件乘积重置，或改用[相关输入的联合误差证书](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-correlated-precision)。仅有一个射线、一个积分的测量值或普通端点门都不实现中间生产者映射。

若 $t\ge2$、活跃集非空，且每份满足统一的 $E$ 证书及上述条件乘积约定，[制备精度结论](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-preparation-precision) 直接给

$$
\left|\frac{\mathbb EX_{\rm p}}{g_t}-\lambda_n\right|
\le\frac{L_n E}{2A},\qquad
X_{\rm p}\in\left\{c-\frac{T_n}{4A},c+\frac{T_n}{4A}\right\}.
$$

每个活跃谐波 $j$ 用 $j$ 个新鲜过程，至多 $j(3Q+2)$ 个生产地址，另加已有局部读出及 $t$ 个辨路探针。$C_{\rm occ}$、有限选择运算、逐份重置、参考保持、水平跟踪和 $C_{\rm cal}$ 是不同的费用，不能由地址数替代。实际两端点仍均可发生，方差仍为 $T_n^2/(16A^2)-(\mathbb EX_{\rm p}-c)^2$。有限原质量公式仍是 $a_0m_R+\sum_j a_j\sum_{\mathcal O_R}p_oh_j(o)$，所以先取 $R\to\infty$、再在固定 $n,b,t,A$ 下令 $E\to0$，可用前面的遗漏矩界及有界收敛得到理想的一、二阶矩。没有尾部删除、后选择、操作性重加权或目标值系数。空活跃集与 $t=1$ 仍用前面的常数或零评分。

这条完整载体路线仍须在已登记的端点控制以外，提供保留共同参考的水平载体装置及可重复重置，证明其输出经同一个固定 $K$ 后满足两坐标与条件乘积证书，并计入 $C_{\rm cal}$ 与实际时钟。有限编译已解决“需要多少次理想固定环才能近似一个已解码目标”。下面在同一条基路径上给出另一种明确的联合操作模型，直接把环相位写入探针；其输入是受控投影操作，不是预先供应的未知相位副本。

## 同一固定环上的全分支受控投影制备

<a id="mirror-arc-qomega-route-controlled-projector-copy"></a>

**能否在一个明定的相干模型中，有限地把环相位变成相对相位副本？** `ARGUED / MODEL` 可以。对上述完整 $q(s)=e^{sv}$，$0\le s\le2\pi$，在每个采样点给一个相位已固定的受控投影扩张，保留所有分支。每环 $M$ 个采样、共 $m$ 环的探针坐标如下精确给出，并以有限误差趋于 $e^{imJ}$。这里 $m$ 表示环数，谐波阶仍用 $j$。这个权重一的探针读数不经过旧的完整姿态转换器 $K$，因而没有它的相位加倍。所有新增联合控制、共同参考、路径采样及条目精度证书都是明确的 `MODEL` 输入；下面的信道与误差证明是手工推导，未新增 Lean 验证声明。

**先给出实际作用的系统。** 信号 $S$、探针 $C$ 和每步旗标 $E_a$ 均为普通复量子比特。信号的右手泡利标架将四元数轴 $(i,j,k)$ 对应于 $(\sigma_x,\sigma_y,\sigma_z)$。令

$$
\begin{aligned}
G&=(\sigma_x+\sigma_y+\sigma_z)/\sqrt3,\qquad R(s)=e^{-isG},\\
P_0&=|\psi_0\rangle\langle\psi_0|=(I+\sigma_x)/2,\\
|\psi(s)\rangle&=R(s)|\psi_0\rangle,\qquad
P(s)=R(s)P_0R(s)^\dagger.
\end{aligned}
$$

这是 $H_i(q(s))$ 的同一投影曲线：布洛赫向量绕 $v$ 转过 $2s$，与轴的内积恒为 $1/\sqrt3$。因此 $s=0$ 到 $2\pi$ 包含投影圆的**两次**遍历，$R(2\pi)=I$。取整数 $M\ge1,m\ge0$，置 $h=2\pi/M$、$N=mM$，按次序使用 $P_a=P(rh)$，其中 $r=1+((a-1)\bmod M)$，$1\le a\le N$，并置 $Q_a=I-P_a$。采样族与条目无关，条目只选环数。

每个 $E_a$ 新鲜初始化为 $|0\rangle$。另行提供的已知联合门是

$$
\begin{aligned}
W_a&=P_a\otimes I_{E_a}+Q_a\otimes X_{E_a},\\
U_a&=\Pi_0\otimes I_{SE_a}+\Pi_1\otimes W_a,
\qquad \Pi_c=|c\rangle\langle c|_C.
\end{aligned}
$$

$P_aQ_a=0$、$X_{E_a}^2=I$ 证明两个门均为酉。规定 $W_a$ 的分支相位及其相对于闲置臂的相位，不能只规定普通信号信道。全字为 $U_N\cdots U_1$，最早作用在右边。对历史 $e\in\{0,1\}^N$，令 $A_{a,0}=P_a,A_{a,1}=Q_a$ 和 $K_e=A_{N,e_N}\cdots A_{1,e_1}$。新鲜旗标定义域上的完整等距映射为

$$
\begin{aligned}
|0\rangle|\psi\rangle&\longmapsto|0\rangle|\psi\rangle|0^N\rangle,\\
|1\rangle|\psi\rangle&\longmapsto|1\rangle\sum_eK_e|\psi\rangle|e\rangle,
\qquad \sum_eK_e^\dagger K_e=I.
\end{aligned}
$$

最后的完备性从末步开始用 $P_a+Q_a=I$ 逐次求和。$N=0$ 用空乘积和唯一空历史。任意控制块输入 $\sigma=(\sigma_{cd})_{c,d=0}^1$，迹掉全部旗标后精确得到

$$
\sigma\longmapsto
\begin{pmatrix}
\sigma_{00}&\sigma_{01}K^\dagger\\
K\sigma_{10}&\Lambda(\sigma_{11})
\end{pmatrix},\qquad
K=K_{0^N},\quad \Lambda(D)=\sum_eK_eDK_e^\dagger.
$$

这是迹保持完全正映射，不以任何旗标结果为条件。只有全零历史能与闲置臂干涉，其余历史仍全部进入 $\Lambda$，不从概率质量中删除。

**精确相位、混合度与方向。** 初始化为 $|+\rangle_C\langle+|\otimes P_0$。因 $G^2=I$、$\langle\psi_0|G|\psi_0\rangle=1/\sqrt3$，每对相邻提升满足

$$
\begin{aligned}
\langle\psi(s+h)|\psi(s)\rangle
&=f:=\cos h+i\sin h/\sqrt3,\\
KP_0&=f^NP_0,\qquad z_{m,M}=f^N,\\
\rho_C(m,M)&=\frac12
\begin{pmatrix}1&\overline{z_{m,M}}\\z_{m,M}&1\end{pmatrix},\\
\operatorname{Tr}(\rho_CX_C)+i\operatorname{Tr}(\rho_CY_C)&=z_{m,M}.
\end{aligned}
$$

投影乘积逐步留下上述相邻内积，且每环末端 $|\psi(2\pi)\rangle=|\psi_0\rangle$，证明第二行。信号也并未无扰返回：相邻布洛赫向量内积为 $k_M=1-(4/3)\sin^2h$，每次未读投影将向量投到新轴，故 $\Lambda(P_0)=(I+k_M^N\sigma_x)/2$，$N=0$ 时按空积取 $k_M^0=1$。联合 $CS$ 输出的四块是 $P_0/2,\overline zP_0/2,zP_0/2,\Lambda(P_0)/2$。在保留旗标的纯扩张中，活动臂为

$$
z|\psi_0\rangle|0^N\rangle+
\sqrt{1-|z|^2}|F\rangle,
\qquad |F\rangle\perp\mathcal H_S\otimes|0^N\rangle.
$$

仅在系数非零时定义归一化 $F$。因此损失的可见度由其余历史承担，并非归一化后消失。对 $m>0,M\ge3$，$|z|^2=[1-(2/3)\sin^2h]^N<1$，探针本征值为 $(1\pm|z|)/2$，有限输出严格混合。$m=0$ 给 $|+\rangle$；$M=1,2$ 仅采到 $P_0$，给 $z=1$，漏掉中间几何。纯相位态只在精细采样极限出现。

同一曲线的两次有向球冠面积为 $\Omega=4\pi(1-1/\sqrt3)$，所以自旋相位 $-\Omega/2\equiv J\pmod{2\pi}$，与固定 $m$ 时 $f^{mM}\to e^{imJ}$ 一致。也可直接核对符号：四元数 $h_m=e^{-imJi}$ 在此自旋表示中为 $e^{imJ\sigma_x}$，作用于 $\psi_0$ 给 $e^{imJ}$。反向次序将 $z$ 共轭。旧 $K$ 转换的是完整姿态，通过共轭得到 $2mJ$；这里读的是控制两臂间的相对系数 $mJ$。探针 $X_C,Y_C$ 到消费端 $X,Y$ 的固定标架对齐须实际校准。使用过且不再相互作用的旗标在计算基中退相干，不改变此约化输出；使 $C$ 退相干则抹去该相对系数。

**一个有限的一致误差界。** 令一个仅用于代数证明的符号变量 $B\in\{\pm1\}$ 满足 $\mathbb EB=1/\sqrt3$。则 $f=\mathbb Ee^{ihB}$、$\operatorname{Var}B=2/3$。由 $|e^{ix}-1-ix|\le x^2/2$，中心化后得 $|f-e^{ih/\sqrt3}|\le h^2/3$。逐因子伸缩且各因子模不超过一，便有

$$
|z_{m,M}-e^{imJ}|
\le\min\left(2,\frac{4\pi^2m}{3M}\right),\qquad
D(\rho_C,\tau_{mJ})=\frac12|z_{m,M}-e^{imJ}|.
$$

迹距离等式由两态之差的本征值 $\pm|z-e^{imJ}|/2$ 得出。代数变量 $B$ 没有给装置添加随机噪声假设。

**权重一相位的有限环数选择。** 给定有理 $0<\varepsilon\le1$，条目侧提供有理转数 $\widehat y$，其与 $\theta_o/(2\pi)$ 的圆周距离至多 $\varepsilon/32$。从 $(D_0,F_0)=(1,0)$ 递推

$$
D_{r+1}=2D_r+3F_r,\qquad F_{r+1}=D_r+2F_r.
$$

取第一个 $D=D_r\ge8/\varepsilon$，置 $F=F_r$。恒等式 $D^2-3F^2=1$ 给 $\gcd(D,F)=1$；$r\ge1$ 时 $1/2\le F/D<1/\sqrt3$，且 $D_{r+1}/D_r<4$。故搜索有限，$8/\varepsilon\le D<32/\varepsilon$，并且

$$
0<\frac1{\sqrt3}-\frac FD
=\frac1{\sqrt3 D(D+\sqrt3 F)}<\frac1{3D^2}.
$$

将有理 $D\widehat y$ 舍入到最近整数 $k$，每次半整数平局均取较小整数，解 $mF\equiv k\pmod D$，取 $0\le m<D$。这给

$$
\begin{aligned}
d_{\mathbb T}(m/\sqrt3,\widehat y)&<\frac1{3D}+\frac1{2D}=\frac5{6D},\\
d_{\rm ang}(mJ,\theta_o)&<\frac{5\pi}{3D}+\frac{\pi\varepsilon}{16}
\le\frac{13\pi\varepsilon}{48}<\varepsilon.
\end{aligned}
$$

所有步骤都是有限整数或有理运算，不比较真实相位是否恰在分界。前段的有理转数算法以容差 $\varepsilon/2$ 执行即可供应所需输入：带符号高度误差至多 $\varepsilon/64$ 给总角误差至多 $\varepsilon/8$，故转数误差小于 $\varepsilon/32$。仍须付取得该高度证书的 $C_{\rm occ}(o,\varepsilon/64)$。符号通过 $z(\gamma)$ 保留；负纵标选共轭目标，重数标签不合并。$\gamma=0$ 的连续目标为 $-1$，高处趋于 $1$，均无分支跳跃。允许 $m=0$ 时零目标可精确命中；正 $m$ 的 $m/\sqrt3$ 非整数。零容差与其他目标的有限精确命中不由此证明。

**采样、重置与相位参考如何一起计入？** 对有理坐标容差 $0<E\le1$，令

$$
\varepsilon=E/3,\qquad B_E=\lceil96/E\rceil,\qquad
M=\left\lceil\frac{4(22/7)^2B_E}{E}\right\rceil.
$$

所有条目用同一个 $M$ 和同一采样路径，仅选择 $m<B_E$。因 $\pi<22/7$，网格误差小于 $E/3$，选择角误差小于 $E/3$，每份最多 $N\le B_EM$ 次受控调用。设信号、探针初态的联合迹距离误差为 $d_0$，每步新鲜独立旗标制备或替换的半 diamond 误差至多 $r$，受控门相对于指定相位门的算子范数误差至多 $\nu$，采样投影误差为 $\|\widetilde P_a-P_a\|\le d_P$，最终参考对齐误差为 $d_f$。这些是对实际相关系统的证书；半 diamond 范数采用 $\|\cdot\|_\diamond/2$，故允许保留任意旁观系统。

由 $\|W_P-W_{\widetilde P}\|\le2d_P$、酉共轭的半 diamond 距离不超过酉算子距离，以及信道收缩和逐步三角不等式，实际探针到理想有限电路的距离至多

$$
d=d_0+N(r+\nu+2d_P)+d_f,
\qquad
|z_{\rm out}-e^{i\theta_o}|
\le\min\left(2,\varepsilon+\frac{4\pi^2m}{3M}+2d\right).
$$

最后的 $2d$ 界也适用于非赤道误差：沿两复坐标之差方向取一个范数一泡利算子即可用迹对偶性。取 $d_0,d_f\le E/48$，并使 $r,\nu,2d_P$ 各不超过 $E/[24(B_EM+1)]$，则 $d\le E/6$，总坐标误差不超过 $E$。参数误差 $|\Delta s|\le\xi$ 给 $d_P\le\sqrt{2/3}\xi$，因为 $\|P'(s)\|=\sqrt{2/3}$。相对活动臂的系统相位属于 $\nu$，不能当成无关整体相位。若用量子记忆实现参考，须以包含下述参考返回条件的联合信道误差替代相应门误差；理想外部经典标架是另一项明定模型。只校准平均边缘态不提供这些证书。

上述确定性界不要求逐步噪声独立。另在独立于过程的、相互独立且均值零的标量活动臂相位误差模型中，若每步方差至多 $\sigma^2$，则 $|\mathbb Ee^{i\Delta_a}-1|\le\sigma^2/2$，乘积伸缩给平均坐标的额外误差至多 $N\sigma^2/2$。这不是任意随机门误差的界，也不是噪声地板。

**实际资源与时钟。** 指定扩张每份需 $N=mM$ 次受控操作、$N$ 个清洁旗标输入、一份固定 $P_0$ 和一份 $|+\rangle_C$。完整酉实现保留 $N$ 枚旗标和两枚数据比特；逐步迹掉已用旗标等价。重用一枚旗标时，首次制备后需 $N-1$ 次无条件替换；若还须清洁归还它，再加一次替换。废弃浴可以保留信息，无须酉地恢复全部环境；再次使用的记忆或浴则须计入证书。$N=0$ 时不需旗标。采样表有 $M$ 项，单项索引用 $\lceil\log_2M\rceil$ 位；控制序列可循环执行。全门的共轭分解至多使用 $N$ 次固定耦合和 $2N$ 次信号转动，均是新增模型操作。

若串行时钟给每次受控操作 $\tau_U$、每次清洁旗标输入 $\tau_E$，该部分为 $N(\tau_U+\tau_E)\le B_EM(\tau_U+\tau_E)$。将各 $C$ 暂以耗时计，完整串行账为

$$
\begin{aligned}
T_{\rm copy}={}&T_{\rm init}+N(\tau_U+\tau_E)
+C_{\rm occ}+C_{\rm select}\\
&+C_{\rm sample}+C_{\rm cal}+C_{\rm reference}+T_{\rm align}.
\end{aligned}
$$

$T_{\rm init}$ 包含每份新鲜信号、探针的准备或重置，$C_{\rm select}$ 是有限选择运算；其他项分别支付证书、采样校准及参考过程。若另行执行原生路径骨架，再加 $3m$ 个地址，每地址 $\tau$ 则为 $3m\tau$；若另定原始弧角速率 $w$，相应环段为 $2\pi m/w$。这两种原始路径时钟不能替新增耦合计时，也不与负重叠弧上未定义的正对数时钟混用。充分的模型调用上界是 $m=O(E^{-1}),M=O(E^{-2}),N=O(E^{-3})$，不是最优性、物理加速或无界高度上统一运行时间。取得上述精度的 $C_{\rm cal}$、$C_{\rm sample}$、$C_{\rm reference}$ 及 $C_{\rm occ}$ 尚无装置费用界。

**接入同一个完整原律李系数消费者。** 给定同一条目 $o$，在乘积初态、互不反馈的环境和固定独立控制上重复 $j$ 次，逐份迹掉环境，联合输出恰为 $\rho_C(m(o),M)^{\otimes j}$。这是重新执行已知制备，不是克隆未知态。共同经典校准变量下逐分支满足乘积和坐标界也足够。有限量子参考若被重复使用，单份边缘态结论不能代替联合返回或重置证书。

在此前提下，令 $h_j(o)=\operatorname{Re}\prod_{\ell=1}^jz_{o,j,\ell}$。沿用 $v_j=2^{1-j}$、$T_v=T_n$、$w_j=|a_j|/(v_jT_n)$，逐因子伸缩给 $|h_j-C_j|\le\min(2,jE)$。仍对每个带符号解析条目及其重数使用 $p_o=A/(b^2+\gamma_o^2)$，不重抽批内持续标记。用偶子集读数返回的符号选一次切向，整批共享同一独立八卦旋子；$H_{\rm fin}$ 的探测器、原标签、公平核平局、等路线先验与事后路线比较全都沿用。于是

$$
\begin{aligned}
X_{\rm p}&=c+\frac{T_n\operatorname{sgn}(a_J)}{2A}(U-1/2)
\in\{c-T_n/(4A),c+T_n/(4A)\},\\
\mathbb E[X_{\rm p}\mid o]&=\frac{g_t}{2A}\left(a_0+\sum_{j\in I_n}a_jh_j(o)\right),\\
\left|\mathbb EX_{\rm p}/g_t-\lambda_n\right|&\le\frac{L_nE}{2A}.
\end{aligned}
$$

每个 $j$ 至多需 $jB_EM$ 次新增受控调用，另有原消费者的 $j$ 次局部测量、$j-1$ 枚选择位及 $t$ 份辨路探针。两收益端点仍实际发生，方差为 $T_n^2/(16A^2)-(\mathbb EX_{\rm p}-c)^2$，上界取等恰在均值为 $c$。有限原质量公式仍为

$$
\mathbb E[X_{\rm p}\mathbf1_{\{O\in\mathcal O_R\}}]
=\frac{g_t}{2A}\left(a_0m_R+
\sum_{j\in I_n}a_j\sum_{o\in\mathcal O_R}p_oh_j(o)\right).
$$

以 $B_{\rm score}=c+T_n/(4A)$ 控制遗漏一阶、二阶矩，分别至多 $B_{\rm score}\epsilon_R$、$B_{\rm score}^2\epsilon_R$，先令 $R\to\infty$；固定 $n,b,t,A$ 后令 $E\to0$，由前面的有界收敛论证得到理想一、二阶矩。没有操作性截尾、后选择、重加权或依赖未知答案的系数。$n=1,b=1/2$ 用常数 $g_t/(2A)$，无需生产者；$t=1$ 用零评分而不除以 $g_1$，其余零系数按原活动集略去。若实际输出仅有相关联合证书，则用前述 $\Gamma_j$ 界；不能把边缘精度套入此乘积结论。

## 分离模长与辐角的固定下界证书

<a id="mirror-arc-qomega-route-radius-argument-certificate"></a>

**必须把混合探针制得接近纯态，才能准确给定相位吗？** 不必。仍用刚证明的全分支坐标 $z=f^{mM}$，令 $a=1/\sqrt3$、$h=2\pi/M$。对 $m\ge0,M\ge8$，有一个显式实辐角提升 $\Phi$ 满足

$$
\begin{aligned}
r=|z|&=[1-(2/3)\sin^2h]^{mM/2}>0,\\
0\le1-r&\le\frac{4\pi^2m}{3M},\\
0\le\Phi-mJ&\le\frac{8\pi^3m}{3\sqrt3 M^2},\qquad z=re^{i\Phi}.
\end{aligned}
$$

这条模长界与原有复坐标证书同时有效；新的辐角界小一阶。在 $0\le u\le h\le\pi/4$，$\cos u>0$，故 $\alpha(u)=\arctan(a\tan u)$ 为连续辐角，$\alpha(0)=0$，且

$$
0\le\alpha'(u)-a
=\frac{(2a/3)\sin^2u}{1-(2/3)\sin^2u}
\le a\sin^2u\le au^2.
$$

分母至少为 $2/3$。积分得 $0\le\alpha(h)-ah\le ah^3/3$；取 $\Phi=mM\alpha(h)$ 即得辐角界。投影到圆周只会减小距离，故此界跨越主辐角切口仍有效。对模长，$m>0$ 时置 $s=mM/2\ge1$、$x=(2/3)\sin^2h<1$；恒等式

$$
(1-x)^s-(1-sx)=s\int_0^x[1-(1-u)^{s-1}]\,du\ge0
$$

给 $1-r\le sx\le mMh^2/3$。$m=0$ 则 $r=1,\Phi=0$，两式同样成立。

记此赤道输出为 $\rho(r,\phi)=(I+r\cos\phi\,X_C+r\sin\phi\,Y_C)/2$；相位参考对齐后以消费端的 $X,Y$ 表示同一态。

**一个覆盖所有原条目的共同网格。** 固定有理 $0<\delta_\phi\le1$、$0<r_*<1$ 和 $0<\eta\le1-r_*$。可取 $\eta=1-r_*$。指定实数下界时，提供介于它与一之间的认证有理上界作为设计下界即可。定义完全有理的设计参数

$$
\begin{aligned}
p_c&=22/7,\quad R_c=4p_c^2/3,\quad C_c=8p_c^3/3,\\
\sigma&=\delta_\phi/2,\quad B_\phi=\lceil64/\delta_\phi\rceil,\\
M_\phi&=\lceil R_cB_\phi/\eta\rceil,\qquad Q_\phi=B_\phi M_\phi.
\end{aligned}
$$

仅制备侧取得 $d_{\mathbb T}(\widehat y,\theta_o/(2\pi))\le\delta_\phi/64=\sigma/32$ 的有理转数证书。按上节的权重一 Pell 选择器，以容差 $\sigma$ 取第一个 $D\ge8/\sigma$；其已证界为 $D<32/\sigma=64/\delta_\phi$。将 $D\widehat y$ 舍入到最近整数 $k$，**每次半整数平局均取较小整数**，解 $mF\equiv k\pmod D$，取 $0\le m<D$。这样 $m<B_\phi$，而且

$$
d_{\rm ang}(mJ,\theta_o)
<\frac{5\pi}{3D}+\frac{\pi\sigma}{16}
\le\frac{13\pi\sigma}{48}<\sigma.
$$

取较小整数的规则满足 $k(x+Dq)=k(x)+Dq$，$q\in\mathbb Z$，包括负半整数；所以换转数代表不改变模 $D$ 的选择。舍入比较只针对有理估计，不要求判定真实相位在分界上的等号。

$M_\phi>8$，且由分离证书及 $\pi<p_c$，

$$
\begin{aligned}
1-r&\le R_cm/M_\phi<R_cB_\phi/M_\phi\le\eta,\\
0\le\Phi-mJ&\le C_cm/M_\phi^2
<\frac{C_c\eta^2}{R_c^2B_\phi}
=\frac{3\eta^2}{2p_cB_\phi}
\le\frac{3\delta_\phi}{128p_c}<\delta_\phi/2.
\end{aligned}
$$

因此每个原条目都满足 $r>r_*$、$d_{\rm ang}(\arg z,\theta_o)<\delta_\phi$。这里用上界 $m<B_\phi$，没有把随精度变化的 $m$ 当成固定整数再取极限。又因 $B_\phi\le65/\delta_\phi$、$M_\phi<R_cB_\phi/\eta+1$，每份实际调用数 $P=mM_\phi$ 满足

$$
P<Q_\phi\le(4225R_c/\eta+65)\delta_\phi^{-2}.
$$

固定 $r_*$ 时这是充分的二次调用界；常数含 $(1-r_*)^{-1}$，若 $1-r_*$ 也按 $\delta_\phi$ 缩小，预算可再次为三次阶。原坐标误差 $E$ 的三次预算仍保证更强的近纯坐标证书。这是两种充分界的比较，不是最优性或实际 RH 支撑上的必要下界。

**条目读取确实可以有限完成到所需精度。** 使用本页完整载体节的有理转数算法，令其容差为 $\varepsilon=\delta_\phi/4$。带符号高度误差至多 $\delta_\phi/128$，由圆周速度界四给角误差至多 $\delta_\phi/32$；有限有理转数运算另加至多 $\varepsilon/8=\delta_\phi/32$。合计角误差至多 $\delta_\phi/16$，小于 $\delta_\phi/64$ 转，供应上述选择器证书。取得它的费用仍是 $C_{\rm occ}(o,\delta_\phi/128)$；未给无界高度上的统一耗时。负纵标取共轭目标，重数标签不合并；$\gamma\to0$ 的圆周值为 $-1$，$|\gamma|\to\infty$ 为 $1$，$0$ 与 $\pm\pi$ 都按圆周距离处理。

每份仍用 $P$ 次受控操作及 $P$ 次清洁旗标输入，采样表共有 $M_\phi$ 项；重置、参考返回、标架对齐、精度证书和时钟沿用前节的实际合同。新鲜乘积系统和互不反馈环境使重复输出为同一 $\rho(r_o,\phi_o)$ 的条件张量积；复用量子记忆时须用下节的联合返回证书。[混合读数、完整原律评分及总资源](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score)据此给出有限 RMS 保证。$m=0$ 为零调用、$z=1$；$M=1,2$ 的混叠和 $3\le M<8$ 不在本辐角证书内。$r_*=1$ 不覆盖非空非混叠输出，$r_*=0$ 不能保证相位访问；零角容差也未被本有限构造包含。

## 联合操作与重置的来源边界

<a id="mirror-arc-qomega-route-coherent-source-boundary"></a>

**哪些原文操作已经足够，哪些联合信息仍未给出？** `ARGUED / MODEL` [《量子几何》的读写合同](https://github.com/the-omega-institute/trureturing-books/blob/484a02c6a690b647dd63639e48ce01cbfce8c67c/books/quantum-geometry/zh/ch34-s21-perception-action-holonomy.md#sec-ch34-21-1)给出未读捏合、按已存经典记录选择的 WRITE、装置转向和共同标架变换；其重置例子还明确给出 $\mathcal R_0(A)=\operatorname{Tr}(A)|0\rangle\langle0|$。这些数学合同各有作用，但经典记录选择尚未指定相干控制的非对角块。

对单步 $P$，字面扩张要求的新鲜旗标等距映射是 $|0\rangle\psi\mapsto|0\rangle\psi|0\rangle$、$|1\rangle\psi\mapsto|1\rangle(P\psi|0\rangle+Q\psi|1\rangle)$。不过，只要已用环境永不反馈，生产者只需更弱的保留 $CS$ 信道。令 $B_P=\Pi_1\otimes Q$、$A_P=I-B_P$，则

$$
\begin{aligned}
\Phi_P(\sigma)&=A_P\sigma A_P+B_P\sigma B_P,\\
\Phi_P\!\begin{pmatrix}D_{00}&D_{01}\\D_{10}&D_{11}\end{pmatrix}
&=\begin{pmatrix}
D_{00}&D_{01}P\\PD_{10}&PD_{11}P+QD_{11}Q
\end{pmatrix}.
\end{aligned}
$$

$A_P,B_P$ 是互补投影，秩分别为三、一。这是**联合二结果捏合**；三维补空间内部的相干性须保留，不能再把它拆成三个经典结果。上式由新鲜旗标扩张直接迹掉 $E$ 得到。之后每步只作用当前 $CS$ 和新旗标，与迹掉所有旧旗标交换；归纳即得整个有限字的相同 $CS$ 输出，包括与任意保留旁观系统的关联。因此一个真正提供 $\{A_P,B_P\}$ 的联合 READ 已足够。无需在新鲜 $|0\rangle_E$ 定义域以外对任意旗标输入实施完整 Toffoli，也无需在采用此约化合同的装置中保留完整扩张。

同一恒等式覆盖整个路径族及两次遍历：

$$
U_{P(s)}=(I_C\otimes R(s)\otimes I_E)U_{P_0}
(I_C\otimes R(s)^\dagger\otimes I_E).
$$

$\Phi_{P(s)}$ 也有相应的信道共轭式。在 $P_0,Q_0$ 基中，$U_{P_0}$ 当且仅当 $C=1,S\in Q_0$ 时翻转 $E$；这给出字面模型的固定耦合。把同一 $R(s)$ 与逆变换分别乘匹配的整体相位，两相位恰抵消，$P(s)$ 和两个联合公式均不变。真正需要单独固定的是**活动臂相对闲置臂**的相位。

为证明来源上的不蕴含，即使额外允许全部普通 $SE$ 酉信道，也可将 $W_P$ 换成 $e^{i\chi}W_P$，普通信道和经典两分支均完全相同；受控扩张的 $01$ 块却变成 $e^{-i\chi}D_{01}P$，$10$ 块取共轭因子。这仍是合法完全正迹保持扩张。在实际第一步的输入 $|+\rangle\langle+|\otimes P_0$，

$$
p(s)=\operatorname{Tr}(P(s)P_0)
=1-\frac23\sin^2s\ge\frac13.
$$

$\chi=0,\pi$ 给出的探针边缘态距离为 $p(s)$，保留 $CS$ 态距离为 $\|P_0P(s)\|_1=\sqrt{p(s)}$；后者由差矩阵的非对角块 $P_0P(s)$ 的奇异值求得。所以歧义出现在实际可达输入上。任一非空有限字中，各步相位使 $z$ 乘 $e^{i\sum_a\chi_a}$，在一步插入 $\pi$ 就翻转非零 $z$。控制比特退相干也是相同经典分支的另一扩张。这些例子证明受限来源合同没有决定联合相干作用，并非反驳已明确给定 $U_P$ 的模型。若另行授予任意复合系统上的任意联合信道或上述联合 READ，它本身就提供了额外模型权限。

[原生双侧门](https://github.com/the-omega-institute/trureturing-books/blob/484a02c6a690b647dd63639e48ce01cbfce8c67c/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)作用于四元数 $q\mapsto aq\bar b$，六位地址是经典标签；原文未把它们绑定到独立的 $C,S,E$ 张量端口。单射线也不是自动合适的全门载体：取 $G(q)=Lq\bar L$，则 $H_i(1)=H_i(i)=i$，但 $G(1)=1,G(i)=j$，输出读数为 $i,-i$。原文还给出双参考与单重态联合读出，故不能凭空假定所有操作都局部，或用有限端点群否定路径 holonomy。此处结论是载体与相干扩张尚未被来源实例化，不是物理不可实现定理。

**原文的局部重置已经证明什么？** 一旦指定 $E$ 是 $\mathcal R_0$ 的局部端口，对任意旁观系统 $A$，把 $\omega_{AE}=\sum_{a,b}\omega_{ab}\otimes|a\rangle\langle b|$ 展开便得

$$
(\operatorname{id}_A\otimes\mathcal R_0)(\omega_{AE})
=\operatorname{Tr}_E(\omega_{AE})\otimes|0\rangle\langle0|.
$$

所以这一替换信道对纠缠输入也精确解耦；半 diamond 误差 $r$ 自动给相关输入上的误差 $r$。这不需要再加一个“重置后无旁观关联”的独立公理。它也不恢复另一个已经关联的参考 $R$，或证明重用浴没有反馈。

有限混合输出恰好说明只归还参考边缘态为何不足。令其谱分解为 $\rho=\lambda_+\rho_++\lambda_-\rho_-$，其中正交纯态权重 $\lambda_\pm=(1\pm|z|)/2$。参考保存一个按这些权重抽取的位，每次据此输出同一个本征态，参考边缘和每份输出边缘都正确；两份却为 $\lambda_+\rho_+^{\otimes2}+\lambda_-\rho_-^{\otimes2}$。对 $O=\rho_+-\rho_-$，联合 $O\otimes O$ 均值为一，乘积输出为 $|z|^2<1$。精确纯边缘的极限则强制乘积，此反例不适用于该边界。

对一个具体的重复使用实现，充分的联合证书可写为

$$
\frac12\left\|\widehat{\mathcal G}_a\circ\mathcal I_\eta
-\mathcal I_\eta\circ\mathcal G_a\right\|_\diamond\le e_a,
\qquad \mathcal I_\eta(D)=D\otimes\eta_R.
$$

这里 $R$ 列全复用记忆，$\mathcal G_a$ 是理想保留信道及所需替换，实际 $\widehat{\mathcal G}_a$ 包含相应参考操作。证书同时给正确相干作用和与任意旁观系统的参考解耦。收缩与逐步三角不等式给整个有限字、再给 $j$ 次制备的误差至多初态误差加 $\sum_a e_a$，重置和准备步骤均须计入。全 diamond 域是一个充分条件；若证明全部可达联合输入在一个不变域内，只在该域及其旁观关联上给同样证书也足够。丢弃且不再使用的浴无须返回初态，复用记忆必须计入。

由此，同一环在明确相干模型中的有限相位复制和原律消费者已经接通；原生张量编码、相位固定的联合耦合或联合 READ、以及带实际费用的重复参考过程仍未实例化。下一项有用的来源工作是对**一个实际提出的原生联合端口**核对 $D_{01}P,PD_{10}$、三维补空间相干性和上述有限时域的参考返回证书，并核对其费用；这会直接决定现有生产者能否落到该端口。没有新的端口或过程证据时，本来源判断止于这条精确边界，重复假设同一受控接口不能进一步推出内生物理来源或统一理论。

## 由端点反射产生相干重叠相位 {#ou-actual-balanced-coherent-overlap-reflections}

`MODEL / ARGUED` 在平衡路径上，记已走长度为 $h$ 的一段的带符号单位 Gauss 法向为 $u,v$，快门处的末段可以只走一部分。四元数 AXIOM-Ω 的读数为 $(1+u\cdot v)/2$。在正则邻域内，时钟单位下的亏量为 $1-u\cdot v=O(h^2)$，且 $-\log(u\cdot v)=1-u\cdot v+O(h^4)$。在任一前缀和终点，替换误差之和均为 $O(L^4)$。[平衡路径的前缀和终点比较](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

假设可按快门和段号相干制备端点法向并撤回制备，可作受控反射 $R_u=I-2|u\rangle\langle u|$、$R_v=I-2|v\rangle\langle v|$，且保留带符号谱纵坐标 $\Gamma$，使辅助位可在预设有符号作用时间 $t$ 上获得转动 $e^{-it\Gamma Z_{\rm P}/2}$。两条路径臂共用一次标记与已校准的计时。法向制备由其逆操作擦除，缺少的段可用 $v=u$ 补齐，令两臂采用相同段数。本节计数包括该接口内的反射及驱动调用。物理实现须提供这些相干控制和共同计时。

### 反射序列

令 $\phi=2\arccos(u\cdot v)$。在两法向张成的平面内，$W=R_vR_u$ 的特征相位为 $\pm\phi$。在辅助位为零时选择 $W$，为一时选择 $W^{-1}$，便在带符号特征相位 $\alpha=\pm\phi$ 上得到 $e^{i\alpha Z_{\rm P}}$。对辅助位施加共轭可得到 $A=e^{i\alpha X}$ 与 $B_b=e^{i\alpha(\cos b\, X+\sin b\,Y)}$。其中 $B_b$ 是 $e^{-ibZ_{\rm P}/2}$ 对 $A$ 的共轭。令 $K(\alpha,b)=AB_bA^{-1}B_b^{-1}$ 以及 $S(\alpha,b)=K(\alpha,b)K(-\alpha,b)$。因 $iX$ 与 $i(\cos b\,X+\sin b\,Y)$ 的对易子为 $-2i\sin b\,Z_{\rm P}$，泰勒展开给出
$$
S(\alpha,b)=E(\alpha,b)+O(\phi^4),\qquad E(\alpha,b)=e^{-4i\phi^2\sin b\,Z_{\rm P}}。
$$
相乘时三次项消去。泰勒系数和其导数在一个周期内一致有界，故对 $b$ 求一阶、二阶导后仍有上述误差界。两个特征空间上的首项相位相同。当 $u=v$ 时，这里的每个受控反射乘积都是恒等。

要给正弦乘以权重 $w\in[-2,2]$，取 $\xi=\arcsin(w/2)$，定义
$$
P_w(b)=S(\alpha,b-\pi/2+\xi)S(\alpha,b-\pi/2-\xi)^\dagger,\qquad
D_w(b)=e^{-4i\phi^2 w\sin b\,Z_{\rm P}}。
$$
由正弦减法，对应的两个 $E$ 因子之积为 $D_w$。差 $P_w-D_w$ 及其 $b$ 导数在 $\xi=0$ 时均为零。由上面的二阶导数界，它们对 $\xi$ 的导数均为 $O(\phi^4)$。因此差的 $C^1$ 范数为 $O(|w|\phi^4)$。使用在原点校准过的酉算子 $P_w(b)P_w(0)^\dagger$。它与 $D_w(b)$ 的差在 $b=0$ 为零，范数与导数一致为 $O(|w|\phi^4)$，故误差至多为 $O(|w|\phi^4\min(1,|b|))$。较大权重拆成绝对值至多为二的片段。若序列满足 $\sum_jw_j\sin b_j=-\kappa\Gamma/32$，辅助位零支的首项相位就是 $e^{i\Gamma\kappa(1-u\cdot v)}$，因为 $1-\cos(\phi/2)=\phi^2/8+O(\phi^4)$。在法向平面内制备载体，最后施加逆制备，上式给出联合态的向量范数误差。

### 选择驱动转动

固定有限带符号谱表时，取互异正高度 $\gamma_1,\dots,\gamma_J$，选 $a>0$ 使 $a\gamma_j<\pi/2$。矩阵 $\sin(k a\gamma_j)$ 在 $1\le k\le J$ 时可逆。各行除以 $\sin(a\gamma_j)$ 后，是第二类 Chebyshev 多项式依次在互异的 $\cos(a\gamma_j)$ 处取值。因此用 $b_k=k a\Gamma$ 构造固定正弦和，可在正负标记上实现 $-\kappa\Gamma/32$。权重由谱表确定，驱动通过线性转动使用保留标记。调用数对 $L$ 固定，每段向量误差为 $O(h^4)$。

对 $|\Gamma|\le T$ 的连续谱或增长谱表，取 $T\ge1$、$a=\pi/(4T)$，将 $\arcsin x$ 的泰勒级数截在奇数阶 $n=O(\log(1/L))$。代入 $x=\sin(a\Gamma)$ 后乘以 $-\kappa/(32a)$。正的泰勒系数总和为 $\pi/2$。当 $|x|\le1/\sqrt2$ 时，尾项界为 $O(|x|(1/\sqrt2)^{n+1})$。选截断阶使误差为 $O(|\Gamma|L^2)$。由复指数展开，正弦的每个奇次幂，所含正弦项系数的绝对值之和至多为一。于是 $\sum_k|w_k|=O(T)$，且只用 $1\le k\le n$。拆分权重后需要 $O(T+n)$ 个序列。因 $\min(1,|b_k|)\le ka|\Gamma|$，对权重求和后，在原点校准的误差为 $O(|\Gamma|nh^4)$。加上多项式截断，每段向量误差为 $O(|\Gamma|(nh^4+h^2 L^2))$，总调度中，端点反射与带符号驱动的调用数分别为 $O(T+n)$。若驱动每分段的物理位移有固定正上限，谱带内的第 $k$ 个谐波至多需 $O(k)$ 个分段。在 $\sin^{2r+1}$ 的复指数展开中，系数绝对值按频率绝对值加权之和是 $2r+1$ 步对称随机游走的平均绝对位移，至多为 $\sqrt{2r+1}$。由中心二项系数界，$\arcsin$ 系数为 $O((r+1)^{-3/2})$，故 $\sum_k k|w_k|=O(T\log(n+1))$。对各谐波的分片数向上取整，共增加 $O(n^2)$ 个分段。总驱动分段数是 $O(T\log(n+1)+n^2)$，同一加权界还将原点校准后的向量误差收紧到 $O(|\Gamma|h^4\log(n+1))$。

### 平衡路径的相干比较

用同一标记写入已完成各段和当前部分段的相位，再按参考路径的替换时钟计算校准滞后，使其前缀和终点抵消。该滞后与待测路径无关，也由同一线性带符号驱动提供。替换时钟与重置时钟相差 $O(L^4)$。在连接带之后的快门处，另一条路径的滞后绝对值为 $D+O(L^4)$，其中 $D=\Theta(L^3)$。合并至多三段及校准滞后的误差，在增长谱带上，与理想相位比较的联合输出向量误差为 $O(|\Gamma|L^4\log(1/L))$。固定谱表用固定权重时为 $O(L^4)$。

在有界谱下，一个块内用同一标记调用 $m$ 次。对理想干净输入上的酉算子作逐次替换，可将各次向量误差相加。投影到暗端并取平方积分范数后，暗端概率的平方根变化至多为同一累积误差。若 $mTD$ 被一个足够小的常数所界，而有界谱律固定且二阶矩为正，理想信号幅度为 $mD$ 阶。向量误差是 $o(mD)$，所以参考路径暗端概率为 $o(m^2D^2)$，另一条仍为 $m^2D^2$ 阶。以两个条件均值之间的阈值计数，即得到终点测试在新抽取及复用标记时的比较次数阶。

对每次新抽取的全 Poisson 谱，取 $T=\Lambda/D$，其中 $\Lambda$ 为足够大的固定常数。在 $|\Gamma|\le1/(2D)$ 内，向量误差为 $o(|\Gamma|D)$，另一条路径的暗端概率下界为 $\Gamma^2D^2$ 的正数倍。截断二阶矩给出 $D\log(1/D)$ 阶的平均下界。参考路径上，将误差平方在 $T$ 内平均，得到 $O(L^8\log^2(1/L)\,T\log T)=o(D\log(1/D))$。超过 $T$ 时，驱动的任意有效结果对单次概率的贡献至多为 Poisson 谱尾 $O(D\log(1/D)/\Lambda)$。实验可以用全谱上有定义的驱动，也可用条件化到 $T$ 的谱律并去掉谱尾项。暗端概率之差为 $D\log(1/D)$ 阶，两条路径的暗端概率均不超过这一阶的常数倍。因此只需 $1/[D\log(1/D)]$ 阶的新标记比较。该次数未计入各次比较内部的反射与驱动调用。

### Poisson 截断高度下的相位估计

在 $T$ 为 $D^{-1}$ 阶时，还可把每次比较的反射调用数降到 $O(L^{-2})$。沿用可逆法向制备和受控 $W$，辅助系统另用 Fourier 变换及可逆有限精度算术。令 $m$ 为正弦窗长度，选二的幂 $Q$ 使 $m+1\le Q<2(m+1)$。在 $Q$ 点寄存器上制备系数 $c_k=\sqrt{2/(m+1)}\sin(\pi(k+1)/(m+1))$，其中 $0\le k<m$。受控的 $W$ 幂在特征相位 $\alpha$ 上给出系数 $c_ke^{ik\alpha}$。施加逆 Fourier 变换，将可能的相位估计记为 $\theta_j=2\pi j/Q$。

对相应概率，$\mathbb E[e^{i(\theta_j-\alpha)}]=\sum_{k=0}^{m-2}c_kc_{k+1}=\cos(\pi/(m+1))$。Fourier 求和只选取模 $Q$ 等于一的指标差，而支撑范围排除了同一剩余类的其余指标差。最后一个等号来自正弦向量的相邻坐标递推。由于平方圆周距离至多为平方弦距的 $\pi^2/4$ 倍，圆周误差的均方根对 $\alpha$ 一致为 $O(m^{-1})$。

固定 $C$ 使相关法向对满足 $|\alpha|\le CL$。以 $d$ 表示圆周距离，定义 $f(\theta)=1-\cos(\min\{d(\theta,0),CL\}/2)$。它的 Lipschitz 常数为 $O(L)$，在两个真实特征相位上均等于 $1-u\cdot v$。可逆地计算 $f(\theta_j)$ 的非负二进分数近似，误差至多为 $\eta<L^2$，寄存器需 $O(1+\log(L^2/\eta))$ 位。把每一位作为相位量子位，施加对应的固定二进带符号作用时间，再撤回算术和相位估计。对滞后位施加带标记的 $Z_{\rm P}$ 转动，便得到一相对零的相位。两臂使用相同的作用时间序列，闲置臂上的滞后位取零，故共同的标量相位抵消。

由酉性，最终联合向量误差至多为撤回计算前相位误差的均方根。因此误差在两个特征空间上均为 $O(|\Gamma|(L/m+\eta))$，对制备的法向载体也成立。相位估计的受控幂及其逆共需 $O(m)$ 次反射。二进作用时间之和为 $O(L^2)$。给定固定的单位分段位移上限，在保留谱带上拆分这些作用时间需 $O(TL^2+1+\log(L^2/\eta))$ 个驱动分段。已知的 $L^2$ 阶校准滞后可由同一作用时间模型给出。

取 $m$ 为 $L^{-2}$ 的充分大常数倍，$\eta$ 为 $L^3$ 的充分小常数倍。对任意预定的固定 $\zeta>0$，当 $L$ 充分小时，保留谱带内的比较向量误差至多为 $\zeta|\Gamma|D$，其中已计入对数时钟的四阶替换误差。在 $T=\Lambda/D$ 时，参考路径的谱带内暗端概率至多为 $O(\zeta^2\Lambda D\log(1/D))$。$\zeta$ 足够小时，另一条路径在 $|\Gamma|\le 1/(2D)$ 的子带仍给出 $D\log(1/D)$ 阶下界。用无条件驱动时先取足够大的 $\Lambda$，再相对于此固定值选足够小的 $\zeta$。同一计数测试需 $O(L^{-3}/\log(1/L))$ 次新标记比较，共调用 $O(L^{-5}/\log(1/L))$ 次反射。条件化到 $T$ 的谱律可直接省去谱尾项。

在统一实现单段相位的反射预言机模型中，此截断下有同阶下界。固定 $u$，使第二个法向在一固定实平面内以 $L$ 阶夹角 $\theta$ 变化。同取 $|\Gamma|\asymp T$，选两个相差 $(TL)^{-1}$ 阶的角，使 $\Gamma\kappa(1-\cos\theta)$ 改变一个小于 $\pi$ 的固定非零角。$T\asymp L^{-3}$ 时这两个角仍在短段范围内。每个受控反射的算子范数差至多为夹角差的两倍。若还提供制备端点的平面转动及其逆，其范数差至多为夹角差。若通过这些预言机访问端点，逐次替换论证表明，要在充分小的固定误差内同时实现两个受控相位，需 $\Omega(TL)=\Omega(L^{-2})$ 次查询。该下界适用于谱带顶端的统一相位合成。

## 复用最后接合点的法向重叠 {#ou-actual-balanced-last-join-reuse}

`MODEL / ARGUED` 保留两条平衡路径及接合带之后的快门 $s_0=1/2+ML$。记公共终点的单位 Gauss 法向为 $E$，路径 $i$ 的最后接合点法向为 $J_i$，快门处法向为 $P_i$。置 $a_i=1-J_i\cdot E$。从最后接合点到快门只走了 $O(L^2)$ 的长度。每条路径在终点时钟减去前缀时钟时，已完成的段抵消，故
$$
C_i(L)-C_i(s_0L)=-\log(J_i\cdot E)+\log(J_i\cdot P_i)=a_i+O(L^4)。
$$
由于 $1-J_i\cdot E=O(L^2)$，第一项的替换误差为 $O(L^4)$。又因 $1-J_i\cdot P_i=\|J_i-P_i\|^2/2=O(L^4)$，第二个对数也是 $O(L^4)$。精确终点时钟相等，故 $\kappa[C_2(s_0L)-C_3(s_0L)]=\kappa(a_3-a_2)+O(L^4)$。[平衡路径及终点参照](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

也可直接从两个最后接合点法向算出系数。设 $p$ 为共同起点，$e_1,e_3$ 为首尾两段的极限方向。首段长度差为 $cL^2/2+O(L^3)$，起始方向差为 $cLe_3+O(L^2)$，中间段长为 $O(L^3)$。在物理法坐标下因此有
$$
J_2-J_3=\frac{cL^2}{2}\,dN_p(e_1+e_3)+O(L^3),\qquad
E-J_3=\frac L2\,dN_p(e_3)+O(L^2)。
$$
法向映射的光滑性保留这些首项。用 $a_i=\|E-J_i\|^2/2$ 相减，得到 $a_3-a_2=cK_tL^3/4+O(L^4)$。平衡安装满足 $dN_p^{\mathsf T}dN_p(e_1+e_3)=K_t(e_1+e_3)$。法向位移为 $\Theta(L^2)$，投影为时钟差则是三阶。[前缀展开](appendix-g-calibrated-path-noise.md#ou-actual-balanced-prefix-clock)

### 整个实验共用一次几何估计

设被测几何在整个实验中固定。提供共同终点法向、已校准的参考 $a_3$，以及对被测最后接合点的相干制备和反射接口。记 $D=|\kappa(C_2(s_0L)-C_3(s_0L))|$。对两个法向反射作一次正弦窗相位估计，用 $O(m)$ 次端点调用和舍入精度 $\eta$ 可得到均方根误差 $O(L/m+\eta)$ 的 $a_i$ 估计。取 $m$ 为 $L^{-2}$ 的充分大常数倍，$\eta$ 为 $D$ 的充分小常数倍。这样以任意给定的高固定概率，乘上 $\kappa$ 后的误差小于预先指定的任一正比例的 $D$。共同终点与参考校准也可在抽取谱标记前取得所需精度。[反射相位估计](#ou-actual-balanced-coherent-overlap-reflections)

计算有符号滞后 $e=\kappa(a_3-\widehat a_i)$，以充分大的固定 $K$ 将其截到 $[-KD,KD]$，再按 $D$ 的一个小固定倍数作量化。目标错误率固定时，有符号二进位数为常数。估计值可存作经典数，也可保存在按基标签编码的量子寄存器里。每次相位比较独立抽取新的带符号谱标记，并对该寄存器按标签对角地施加标记驱动。对量子寄存器，正交的标签块给出各标签条件下独立比特律的混合，权重为原标签概率。给定标签后，各读数独立且共享同一滞后。测量结果可以与所保留的寄存器产生关联。

对精度达标的标签，参考滞后的绝对值至多为 $\epsilon D$，而 $L$ 充分小时另一条路径的滞后绝对值介于 $(1-\epsilon)D$ 和 $KD$ 之间。选取适当的固定置信度，可使常数 $\epsilon>0$ 任意小。将 Poisson 谱条件化到 $|\Gamma|\le T=\Lambda/D$，其中 $\Lambda>0$ 固定。暗端概率为 $\mathbb E\sin^2(\Gamma e/2)$。截断二阶矩给出参考概率上界 $O(\epsilon^2\Lambda D\log(1/D))$。另一条路径在 $|\Gamma|\le\min(T,1/(2KD))$ 内给出 $D\log(1/D)$ 阶的下界，而 Poisson 尾界与矩界给出同阶上界。取 $\epsilon$ 足够小即可分开这两个条件暗端概率。对 $O(1/[D\log(1/D)])$ 次新标记比较作计数阈值测试，计入初始估计出错概率后，仍能达到任意固定目标错误率。若驱动在整个谱上都有有效响应，也可用无条件模型。先取充分大的 $\Lambda$ 以容纳超出截断高度的任意贡献，再选 $\epsilon$。

整个实验的几何估计共用 $O(L^{-2})$ 次端点调用。每次新标记重复驱动和暗端读出。在条件化的谱律下，若每段位移有固定正上限，则每次比较只需 $O(1)$ 个带符号驱动分段，因为二进滞后的绝对值之和为 $O(D)$ 且 $TD=\Lambda$。若直接测量保留的滞后标签，精度达标的标签本身也能判别两条路径。标记计数实现的是指定的谱读出。

在端点预言机计数模型中，这一几何成本对实际路径对是锐利的。两种制备的扩展可相差一个将 $J_3$ 送到 $J_2$ 的最小平面转动。受控制备之差与受控反射之差均为 $O(\|J_2-J_3\|)=O(L^2)$。共同法向、校准及带符号谱律在两个假设下相同。如果只有计数的最后接合点预言机依赖路径，则逐次替换给出调用 $q$ 次后输出距离为 $O(qL^2)$。因此固定且低于一半的判别错误率需要 $\Omega(L^{-2})$ 次调用。

### 法向副本与原生分析器

副本模型提供独立的实四能级最后接合点法向副本，允许在固定标量投影前用 64 个双侧门的端点操作选择分析方向。共同终点法向可预先已知或以同样方式提供。写单位法向 $q=\sum_{j=0}^3q_j e_j$。使用四个坐标分析器和八个半单位分析器 $h_\sigma=(e_0+\sigma_1e_1+\sigma_2e_2+\sigma_3e_3)/2$，它们均为 Hurwitz 单位。对任一分析器 $r$，纯左乘 $\bar r$ 将它送到标量轴。所需的正半单位、虚坐标单位及其共轭，均可写成两个实部为 $1/2$ 的 Hurwitz 单位之积。两步的右因子可取互逆。标量轴直接用恒等算子。这里对四能级载体使用已校准的端点作用。

坐标轴概率为 $q_i^2$。令 $\sigma_0=1$，记 $p_\sigma=|\langle h_\sigma,q\rangle|^2$。由六个互异的非恒定立方体特征函数 $\sigma_i\sigma_j$，得 $q_iq_j=2\mathbb E_\sigma[\sigma_i\sigma_j p_\sigma]$，其中 $i<j$。以固定置信度将十二项概率估到 $L^2$ 的小倍数精度，需要 $O(L^{-4})$ 个副本。于是 $qq^\mathsf T$ 的算子范数误差也同阶。单位特征间隙把恢复射线的误差界为矩阵误差的常数倍。选取符号使接合点与终点正向对齐。再算 $\|\widehat E-\widehat J_i\|^2/2$，时钟误差至多是射线误差乘 $O(L)$ 再加其平方，因而以同样置信度达到 $D$ 的所需小倍数。所有法向副本均在标记相位比较前读取。

在最后接合点的副本模型中，$\langle J_2,J_3\rangle=1-\Theta(L^4)$。$q$ 个纯态副本的迹距离为 $\sqrt{1-|\langle J_2,J_3\rangle|^{2q}}$。即使可作联合测量并使用公共终点与标记输入，要达到固定且低于一半的错误率也需要 $\Omega(L^{-4})$ 个副本。原生分析器构造对两个已校准的备择达到这一阶。

### 用固定快门恢复最后接合点

可以在与路径无关的固定时刻读取最后接合点法向。于 $0,L/8,L/4,3L/4,7L/8,L$ 取得带符号法向读数，欧氏误差至多为 $\delta$。以物理时间延拓前、后两条外段测地线，得到法向曲线 $F(t)$ 和 $B(t)$。在共同的正则邻域内，两者延拓到中间窗口后三阶导数一致有界。前三次读数在 $F$ 上，后三次在 $B$ 上。两曲线在 $t_0=L/2$ 的极限速度为 $dN_p(e_1)$ 和 $dN_p(e_3)$。

对前三个读数作二次外推，对后三个读数按逆序独立外推。在 $t_0$ 取值时，两组权重均为 $(3,-8,6)$。取导数时，正序权重为 $(20,-48,28)/L$，逆序取其相反数。公式对时间的二次多项式精确。由泰勒公式和读数误差，取值误差为 $O(L^3+\delta)$，导数误差为 $O(L^2+\delta/L)$。以帽号表示这些估计，令 $\widehat g=\widehat F'(t_0)-\widehat B'(t_0)$。当 $\delta=O(L^2)$ 时，其范数有正下界，因为 $dN_p(e_1-e_3)\ne0$。

最后接合时刻 $t_i$ 满足 $t_i-t_0=O(L^2)$。此时 $B(t_i)=J_i$，而 $F(t_i)-B(t_i)=O(L^3)$。两段路径的此差为零。三段路径的中间段和首段额外延拓的时间都是 $O(L^3)$。令 $g=F'(t_0)-B'(t_0)$，由泰勒展开得
$$
F(t_0)-B(t_0)+g(t_i-t_0)=O(L^3)。
$$
取 $\widehat t=t_0-\widehat g\cdot(\widehat F(t_0)-\widehat B(t_0))/\|\widehat g\|^2$。代入误差为 $O((L^2+\delta/L)L^2+L^3+\delta)=O(L^3+\delta)$，故 $\widehat t-t_i=O(L^3+\delta)$。将 $\widehat B(t_0)+\widehat B'(t_0)(\widehat t-t_0)$ 归一化，即得欧氏误差为 $O(L^3+\delta)$ 的接合点法向。终点法向也读取到 $\delta$ 精度时，计算平方弦长所得 $a_i$ 的误差为 $O(L^4+L\delta+\delta^2)$。因此取 $\delta$ 为 $L^2$ 的充分小倍数，就能保持同样的新标记比较次数阶。

在六个快门用原生分析器重建法向，以固定置信度达到此精度共需 $O(L^{-4})$ 个独立副本。可选择与起始法向内积为正来统一附近各法向的符号。在反射模型中，已知分析方向 $r$ 的反射与未知 $q$ 的反射相乘，其法向平面特征相位 $\alpha$ 满足 $|\langle q,r\rangle|^2=(1+\cos\alpha)/2$。正负相位与零及 $\pi$ 的极限均给出同一公式。将载体制备于未知法向态，正弦窗估计对此 Lipschitz 函数给出一致的 $O(1/m)$ 均方根误差，故使用同一组固定分析方向时，全套调度需要 $O(L^{-2})$ 次受控端点调用。

若依赖路径的输入只有各时刻的法向预言机或副本，即使可自由选择同步快门，这两个阶也都是锐利的。方向差为 $O(L)$，各段时刻差为 $O(L^2)$，对应外段的位置一致相差 $O(L^2)$。接合带本身只有 $O(L^2)$ 宽，因而带内也满足同一界。法向映射保留该阶。用平面转动扩展法向制备时，逐次替换给出 $q$ 次调用后输出距离为 $O(qL^2)$。若采用新法向副本，每个共同快门下的态重叠至少为 $1-CL^4$。允许带量子记忆的自适应经典快门选择时，对选择快门后的记录和记忆取平方根保真度。追加一个副本使各经典记录块的保真度至多损失因子 $1-CL^4$，而后续处理不会降低保真度。故 $q$ 个副本后保真度至少为 $(1-CL^4)^q$。由保真度与迹距离的关系，要达到固定且低于一半的判别错误率，需要 $q=\Omega(L^{-4})$。

### 两条外段使用独立的仿射采样时钟

设仪器在每条外段上提供三次等间隔法向读数。两段的实际采样步长未知，各自在 $L$ 的两个固定正倍数之间。需要时另外提供终点法向。用各组自己的采样序号 $0,1,2$ 作坐标，假设已知固定区间 $[-M,M]$ 包含这些序号与两条外段各自真实的接合序号 $s_*,t_*$。在该区间内，以序号为自变量的两条法向曲线 $F(s),B(t)$ 三阶导数为 $O(L^3)$。若法向噪声至多为 $\delta$，二次外推的取值误差在整个区间上一致为 $O(L^3+\delta)$。

令 $G(s,t)=F(s)-B(t)$。它的导数矩阵与常矩阵的差一致为 $O(L^2)$，该常矩阵的两列为 $h_F dN_p(e_1)$ 和 $-h_B dN_p(e_3)$，其中 $h_F,h_B$ 是实际步长。常矩阵的最小奇异值有 $L$ 的正倍数作为下界。沿参数矩形内的线段积分导数矩阵之差，知当 $L$ 充分小时，$\|G(s,t)-G(s',t')\|\ge c_0 L\|(s,t)-(s',t')\|$。步长和起点只用于证明，无须在估计时求其数值。

由中间段长度，真实首、末接合点满足 $\|G(s_*,t_*)\|=O(L^3)$。在参数矩形上极小化 $\|\widehat F(s)-\widehat B(t)\|$。与 $(s_*,t_*)$ 比较可知极小点上的真实残差为 $O(L^3+\delta)$，因此两个序号的误差均为 $O((L^3+\delta)/L)$。在拟合序号处取 $\widehat B$ 并归一化，即得误差为 $O(L^3+\delta)$ 的最后接合点法向。终点亏量的误差仍为 $O(L^4+L\delta+\delta^2)$。只要各组内部等间隔且采样位置满足上述范围，两条外段的时钟偏置和增益都可以独立未知。

## 两条校准路径的精确相干读出 {#ou-actual-balanced-exact-route-readout}

`MODEL / ARGUED` 在接点后的快门处，两条路径的最后接点法向直线夹角为 $\delta=\arccos|J_2\cdot J_3|=\Theta(L^2)$。设 $R_i=I-2|J_i\rangle\langle J_i|$。一次查询给出待测路径的受控 $R_i$。校准已知基准直线 $J_3$、角度 $\delta$ 和有符号时滞 $d=\kappa[C_2(s_0L)-C_3(s_0L)]$。已知操作与基准反射免费时，精确判别的最坏查询次数为
$$
n=\left\lceil\frac{\pi}{4\delta}\right\rceil.
$$
[最后接点的法向分离](#ou-actual-balanced-last-join-reuse)

令 $W_i=R_iR_3$。$W_3=I$，而 $W_2$ 在两法向张成的平面内转过大小 $2\delta$ 的角度。取 $b=\cos(2n\delta)\le0$ 和 $p=1/(1-b)$。制备 $|v\rangle=(\sqrt{1-p}|0\rangle+\sqrt p|1\rangle)|J_3\rangle$，在控制开启的支路上执行 $W_i^n$。路径三的输出仍为 $v$，路径二的输出与它的重叠为 $1-p+pb=0$。当 $2\delta<\pi/2$ 时，$2n\delta$ 是首个进入 $[\pi/2,\pi]$ 的倍数。当 $2\delta\ge\pi/2$ 时一次即到达该区间。控制关闭的支路提供了所需的不动分量，制备只需基准直线和夹角。用 $|v\rangle\langle v|$ 及其补投影可精确读出路径。

为证最优性，把共同操作与测量膨胀为保留记录的等距操作，用关闭查询的支路补足提前停止的步骤。一次查询的两种实现的相对酉矩阵，其特征值属于 $\{1,e^{2i\delta},e^{-2i\delta}\}$。当 $\delta<\pi/4$ 时，该矩阵在任一单位态上的期望实部至少为 $\cos(2\delta)$。替换一次查询造成的射影角变化至多 $2\delta$。三角不等式把 $q$ 次查询的最终射影角界在 $2q\delta$。精确判别要求膨胀后的输出正交，故 $q\ge\pi/(4\delta)$。当 $\delta\ge\pi/4$ 时零次查询给出相同输出，一次查询即为最优。$\delta=0$ 时两个反射相同。

### 可逆使用路径位

设待测反射可由路径寄存器相干控制，保持路径不变，并在两条路径上遵循同一相位约定。令 $P_v=|v\rangle\langle v|$，用 $P_v\otimes I+(I-P_v)\otimes X$ 将判别结果写入干净量子位。路径二得到一，路径三得到零。该位控制有符号时滞 $d$，在比较臂上使用同一个标记 $\Gamma$ 写入相位 $e^{i\Gamma d}$。随后逆转位写入及反射序列，恢复探针和路径位。这个操作同样作用在路径叠加态上。正向判别用 $n$ 次待测反射，清除再用 $n$ 次。路径与时滞表固定时，可以用同一个位控制一串标记和比较，再统一清除。

对非零时滞，已登记的有符号位移回波用 $z=\Gamma d/4$。固定弧图的位移上限为 $z_{\max}>0$ 时，一次回波覆盖 $|\Gamma|\le4z_{\max}/|d|$，此处 $|d|=\Theta(L^3)$。取固定的 $0<\Lambda\le4z_{\max}$，保留高度 $\Lambda/|d|$ 的有符号泊松频带。由截断二阶矩与一个足够小的固定子带，每次使用新标记得到暗端口事件的概率阶为 $|d|\log(1/|d|)$。构造需要受控最后接点反射、两条路径的校准和同标记有符号驱动。64 门对该反射的实现需要进一步核对。 [有符号回波及保留频带成本](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

### 校准精度

设基准直线的射影角误差为 $\eta$，使用角度 $\widehat\delta\in(0,\pi/2]$，并令 $\widehat n=\lceil\pi/(4\widehat\delta)\rceil$。先只替换角度。路径三仍确定地得到零，路径二错误投影的振幅由余弦的 Lipschitz 界控制在 $2\widehat n|\delta-\widehat\delta|$。把探针、已知反射和判别投影中的参考直线也换成估计值。两个参考投影相差 $\sin\eta$，因此反射序列的混合论证给出至多 $2\widehat n\sin\eta$ 的误差，制备和最终判别还各有 $O(\eta)$ 的误差。合起来，路径位的相干写入对任意路径叠加以及纠缠辅助系统均有 $O(\widehat n(|\delta-\widehat\delta|+\eta))$ 的范数误差。

记两条路径中最大的错误位振幅为 $\sigma$。上述估计给出
$$
\sigma\le \min(1,2\widehat n|\delta-\widehat\delta|+2\widehat n\sin\eta+2\sin(\eta/2)+2\sin\eta).
$$
在逆转判别器前减去正确位对应的理想程序，差算子在正确位分支上为零，在错误位分支上的范数至多为二。因此任意一串按路径位控制的操作及其后的清除，来自判别的相干范数误差至多为 $2\sigma$。对固定的经典路径，整个记录是正确位程序和错误位程序的完整记录律的混合。来自判别的总变差误差至多为 $\sigma^2$，整串记录只计一次。

逐次替换标记相位给出的相干时滞误差至多为 $\min(2,|\widehat d-d|\sum_j|\Gamma_j|)$。对使用独立新标记的暗端口读出，还可利用平均谱矩。设 $D=|d|$，截止高度 $T=\Lambda/D$，且 $|\widehat d-d|\le rD$、$0\le r\le1$。暗概率 $p_T(x)=\mathbb E[\sin^2(\Gamma x/2)\mid |\Gamma|\le T]$ 的导数由 $|x|\mathbb E[\Gamma^2\mid|\Gamma|\le T]/2$ 控制。连接 $d$ 与 $\widehat d$ 的区间上 $|x|\le2D$，截断二阶矩为 $O(T\log T)$，故单次概率差为 $O_\Lambda(rD\log(1/D))$。对每次读出使用公共的均匀变量进行耦合，在 $O(1/[D\log(1/D)])$ 次比较的预算下，全记录的总变差误差至多 $\sigma^2+O_\Lambda(r)$。 [保留频带的谱矩](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

## 最后接点反射与双侧旋子门字 {#ou-actual-balanced-native-reflector}

`MODEL / ARGUED` 在四模载体上采用带符号的实四元数端点矩阵。64 个字母都是 $x\mapsto ax\bar b$，其中 $a,b$ 是 Hurwitz 单位。每个门字保持取向。对单位法向直线 $J$ 记 $P_J=|J\rangle\langle J|$ 和 $R_J=I-2P_J$。任何门字端点与 $R_J$ 的算子范数距离恰为 $2$。相对正交映射的行列式为 $-1$，故有特征值 $-1$。 [64 门及其十二条探测直线](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

再给定带符号的标量直线反射 $R_1(x)=-\bar x$。记 $H$ 为 24 个 Hurwitz 单位。四元数共轭交换双侧作用的两个因子，所以扩充后的门字形如 $ax\bar b$ 或 $-a\bar x b$，其中 $a,b\in H$。后一类用左乘 $a$ 共轭后化为 $x\mapsto-\bar x c$，$c=\bar a b\in H$。写 $c=\cos\alpha+u\sin\alpha$，其中 $u$ 为单位虚四元数且 $0\le\alpha\le\pi$。在 $\operatorname{span}(1,u)$ 上该映射是平面反射，在正交补上是右乘 $c$，即转过大小 $\alpha$ 的角。单位的实部给出 $\alpha\in\{0,\pi/3,\pi/2,2\pi/3,\pi\}$。

当 $\alpha=0$ 时所得反射为 $R_a$。其余情况下，门字减去恒等的第二奇异值为 $2\sin(\alpha/2)\ge1$。$P_J$ 的核与前两个右奇异向量的张成空间相交，所以减去恒等的任意秩一扰动后，范数仍至少为第二奇异值。因此距任意秩一反射小于 $1$ 的门字只能是十二个 Hurwitz 直线反射之一。双侧门字生成 Hurwitz 双侧群，且 $R_a=L_aR_1L_a^{-1}$，所以十二个均可实现。

两条不同 Hurwitz 直线的夹角至少为 $\pi/3$。对平衡路径令 $0<\delta=\arccos|J_2\cdot J_3|$，并设 $\sin\delta\le\sqrt3/4$。若两个扩充门字对 $R_{J_2},R_{J_3}$ 的最大误差 $e<\sin\delta$，它们都必须是 Hurwitz 直线反射。若两者相同，三角不等式与 $\|R_{J_2}-R_{J_3}\|=2\sin\delta$ 矛盾。若两者不同，它们的距离至少为 $\sqrt3$，但三角不等式给出至多 $2e+2\sin\delta<\sqrt3$。故 $e\ge\sin\delta$。在固定标架的单载体端点模型中，即使加入标量反射，仍无法以 $o(L^2)$ 的误差同时实现这对反射。 [平衡路径的接点分离](#ou-actual-balanced-last-join-reuse)

### 实现所需反射的相干接口

在同一四模载体上，若可逆制备 $A_i|1\rangle=|J_i\rangle$ 保持路径寄存器的相干性，则在受控 $R_1$ 之前执行 $A_i^\dagger$，之后执行 $A_i$，即可得到受控 $R_{J_i}$。每次反射用一次正向和一次逆向制备。两次制备的相位在每个分支上相消。另一做法是提供带固定支路相位的旗标翻转 $P_{J_i}\otimes I+(I-P_{J_i})\otimes X$。将旗标制备为 $|{-}\rangle$ 后相干调用，旗标原样返回，开启臂得到 $-R_{J_i}$。在该控制臂再乘 $-1$ 即可。此做法需要四模信号上完整的旗标算子及两臂之间的相位约定。已有固定环路模型在两模信号上使用类似的膨胀。原文规定的未读投影删除 $P$ 与 $I-P$ 之间的非对角块，复位则是替换通道，这两条通道规格无法确定四模相干旗标算子。 [联合读出与复位的原文契约](#mirror-arc-qomega-route-coherent-source-boundary)

若只给 $k$ 份待测法向副本，任意公共确定性处理器都无法在任意输入上精确实现这对反射。将处理器膨胀为等距映射。输出信号为纯态，线性性使环境态 $e_i$ 与信号输入无关。保持两种程序输入之间的内积要求
$$
\langle J_2,J_3\rangle^k I=\langle e_2,e_3\rangle R_{J_2}^\dagger R_{J_3}.
$$
两条直线不同且成锐角时，左侧为非零标量矩阵，右侧的相对反射为非标量矩阵。这给出了有限副本的确定性精确实现障碍。

### 带成功旗标的精确实现

仍假定两条候选直线已校准。若允许消耗 $k\ge1$ 份程序副本，并允许失败时改变信号，则可用公共处理器在成功支路上精确执行一次反射。该操作适用于任意信号及其纠缠辅助。设 $c=\cos^k\delta$、$\theta=2\delta$。在两条路径和任意输入上取同一成功概率时，最优值为
$$
s_*=\begin{cases}
1-c,&\theta\ge\pi/2,\\
1-c\sin\theta,&\theta<\pi/2,\quad c(\cos\theta+\sin\theta)\le1,\\
(1-c^2)/[2(1-c\cos\theta)],&\theta<\pi/2,\quad c(\cos\theta+\sin\theta)>1.
\end{cases}
$$
受控反射具有相同的最优成功率。固定 $k$ 而令 $\delta\to0$，有 $s_*=k/(k+4)+O_k(\delta^2)$。该结论针对单次成功操作。失败后的信号没有恢复保证，故原精确路径判别所用的可复用接口仍需要独立实现。

记目标算子为 $U_i$，相对算子为 $V=U_2^\dagger U_3$。把处理器膨胀到具有正交成功和失败旗标的公共等距映射。成功支路的环境态 $e_i$ 与信号无关，记 $z=\langle e_2,e_3\rangle$。成功率 $s$ 与输入无关，故归一化的失败支路 $F_i$ 也是等距映射。保持输入的交叉内积给出
$$
cI=szV+(1-s)F_2^\dagger F_3.
$$
当 $0<s<1$ 时，可行性等价于存在 $|z|\le1$ 使 $\|cI-szV\|\le1-s$。为证充分性，选取内积为 $z$ 的成功环境态。令 $K=(cI-szV)/(1-s)$，取 $F_2=(I,0)^{\mathsf T}$ 和 $F_3=(K,\sqrt{I-K^\dagger K})^{\mathsf T}$。它们满足 $F_2^\dagger F_3=K$。两条程序输入及任意信号在映射前后具有相同的 Gram 矩阵，因此在其联合张成空间上定义了公共等距映射，并可添加环境维数延拓。

$V$ 的谱为 $1,e^{i\theta},e^{-i\theta}$，忽略重数。当 $\theta\ge\pi/2$ 时，谱的凸包含零。因此对任意 $w$，三个 $|c-w\lambda|$ 的最大值至少为 $c$。$w=0$ 达到该值。当 $\theta<\pi/2$ 时，对固定 $r=|w|$，$we^{i\theta}$ 与 $we^{-i\theta}$ 的较小实部至多为 $r\cos\theta$。取 $w=r$ 达到此界，且谱点 $1$ 的距离不更大。故在 $0\le r\le s$ 上取 $r=\min(s,c\cos\theta)$。若 $1-c\sin\theta\ge c\cos\theta$，最优点满足第二种公式。否则可行区间的右端低于 $c\cos\theta$，将 $\sqrt{c^2+s^2-2cs\cos\theta}\le1-s$ 平方即得第三种公式。最后由 $1-c^2=k\delta^2+O_k(\delta^4)$ 及 $2(1-c\cos(2\delta))=(k+4)\delta^2+O_k(\delta^4)$ 得到小角渐近式。

### 失败后恢复信号

若要求整个失败支路在计入所有恢复后精确返回原信号通道，则对两条不同的锐角直线，最大公共成功率为 $1-c=1-\cos^k\delta$。这个模型中的每个正概率精确成功支路都在膨胀环境中留下彼此正交的路径记录。

恒等通道的膨胀形如 $F_i|x\rangle=|x\rangle|f_i\rangle$，其中 $f_i$ 与输入 $x$ 无关。交叉内积恒等式化为
$$
cI=szV+(1-s)\langle f_2,f_3\rangle I.
$$
$V$ 为非标量矩阵，故 $z=0$ 且 $c\le1-s$。取等号时，将两个程序态送到 $\sqrt{1-c}|1\rangle|i\rangle+\sqrt c|0\rangle|f\rangle$，其中成功记录 $|i\rangle$ 两两正交，失败态 $|f\rangle$ 公共。两输出的重叠恰为 $c$，因而此映射有等距延拓。由成功记录控制已校准的 $U_i$ 即完成构造。它在失败时保持原信号。若成功支路还需保留两条相干路径之间的非对角块，两个环境态须按给定相位一致，正交记录的要求迫使成功率为零。固定 $k$ 时，经典路径假设下的成功率为 $k\delta^2/2+O_k(\delta^4)$。

若固定 $k$、保持常数成功率并要求成功时反射精确，则条件失败误差的最优阶为 $\delta$。以两个失败通道到恒等通道的半菱形距离的最大值度量该误差。为证下界，设任意输入上的成功率为 $s\ge s_0>0$，条件失败误差至多为 $\epsilon$。用新鲜程序模拟需要 $n=\lceil\pi/(4\delta)\rceil$ 次反射的精确判别器。已校准旋转平面和一个不变的正交方向时，可直接使用普通反射。最多尝试 $m=\lceil4n/s_0\rceil$ 次。若把失败通道全部换成恒等，则二项分布下尾给出成功不足 $n$ 次的概率至多 $e^{-9n/8}$，成功够 $n$ 次即精确判别。逐次替换给出每条路径上实际和理想结果的总变差距离至多 $m\epsilon$。实际协议至多消耗 $km$ 份副本，两个总程序态的迹距离至多 $\sqrt{1-\cos^{2km}\delta}\le\sqrt{km}\sin\delta=O(\sqrt\delta)$。由收缩性得
$$
1-2e^{-9n/8}-2m\epsilon\le\sqrt{1-\cos^{2km}\delta},
$$
所以 $\epsilon=\Omega(\delta)$。 [精确查询判别器](#ou-actual-balanced-exact-route-readout)

上界取任意固定 $0<s<k/(k+4)$，在足够小的 $\delta$ 下取 $z=1$ 使用收缩算子构造。路径二的条件失败算子为 $I$。路径三的 Kraus 算子为 $K$ 和 $\sqrt{I-K^\dagger K}$，其中 $K=(cI-sV)/(1-s)$。由 $V$ 的酉性和 $c=1-O(\delta^2)$，有 $\|K-I\|=O(\delta)$、$\|I-K^\dagger K\|=O(\delta^2)$。即使输入与辅助系统纠缠，第一项与恒等通道的差也在迹范数下由 $(1+\|K\|)\|K-I\|$ 控制，第二项由 $\|I-K^\dagger K\|$ 控制。故条件失败误差为 $O(\delta)$。

## 三个快门共用一个原生种子 {#ou-native-three-shutter-midpoint}

`MODEL / ARGUED` 记 $x$ 为带符号单位四元数，$G$ 为 64 个原双侧门字的端点群，其阶为 $288$。若三次输出共用一个种子，将第一个门字吸收到种子中，并统一登记标架，则三个输出可写为 $x,Ax,Bx$，其中 $A,B\in G$。有最优不等式
$$
\left\|Ax-\frac{x+Bx}{2}\right\|
 \ \ge\ \frac{3-2\sqrt2}{2}\,\|Bx-x\|。
$$
它适用于带符号输出，也适用于向同一局部弧定向的射线。因为中心符号 $-I$ 属于 $G$，选符号后仍在同一轨道上。公共等距变换保持两项范数。[原双侧门群](appendix-a-actual-body-transport.md)

对任何固定有限等距群，上述比值在弦长非零时都有正下界。令 $H=2A-I-B$，则其核是 $\operatorname{Fix}A\cap\operatorname{Fix}B$。若 $Hx=0$，由 $Ax=(x+Bx)/2$ 和三项范数相等，必有 $Bx=x=Ax$。在核的正交补上，$\|(B-I)x\|$ 受 $\|Hx\|$ 的固定倍数所界，而有序对只有有限个。

`CERT` 对双侧门群，使用两倍整数矩阵 $N_A=2A$ 与 $N_B=2B$，置 $P=2N_A-2I-N_B$ 及 $Q=N_B-2I$。对全部 $288^2$ 个有序对，$P^\mathsf TP-(17-12\sqrt2)Q^\mathsf TQ$ 均为半正定。精确复算用 $24$ 个 Hurwitz 单位生成矩阵并按同时反号取商，在 $\mathbb Z[\sqrt2]$ 中由各阶主子式之和计算 $\det(tI+P^\mathsf TP-(17-12\sqrt2)Q^\mathsf TQ)$ 的系数。系数非负排除正根，因而排除对称矩阵的负特征值。达到等号的 $A$ 的两倍左、右单位为 $((1,1,1,1),(1,-1,-1,-1))$，$B$ 为 $((1,1,1,-1),(0,0,-2,0))$。矩阵作用于 $(3-\sqrt2,-3-6\sqrt2,5+3\sqrt2,7)$ 为零，而 $Q$ 作用于该向量非零。按中点残差与端点弦长的各自尺度换算，即得上式常数。

### 实际弧法向采样的界

在一条正则外段上，用物理时间取三个等间隔快门，步长为 $L$ 阶，法向记为 $n_0,n_1,n_2$。光滑性给出 $\|n_1-(n_0+n_2)/2\|=O(L^2)$。Gauss 微分非零，故对某个 $d>0$ 有 $\|n_2-n_0\|\ge dL$。若各带符号原生输出误差至多为 $\varepsilon$，其自身的中点误差至多为 $O(L^2)+2\varepsilon$，弦长至少为 $dL-2\varepsilon$。因此纯态输出的最大误差至少为 $L$ 阶，即使共同种子与标架可以随 $L$ 改变。平衡路径的六个固定快门在每条外段上都包含这样的三点，法向读数需要 $O(L^2)$ 精度。[平衡比较的固定快门](#ou-actual-balanced-last-join-reuse)

若各快门报告的是同一轨道射线的经典混合，且每项相对纯目标的迹距离误差至多为 $\eta$，则每个快门都有至少一条轨道射线与目标的重叠平方不低于 $1-\eta$。朝目标定向后，其向量误差至多为 $\sqrt{2\eta}$。由纯态界，最差快门的迹距离误差至少为 $L^2$ 阶。对单组三点，若可自由选择公共标架，这一阶可达到。将原生半转登记为固定 $n_1$、反转其单位切向 $v$ 的变换。取种子 $\cos(s)n_1+\sin(s)v$ 及其半转像作为端点，其中 $s$ 是快门步长乘中点法向速度。两者逼近 $n_2,n_0$ 的误差为 $O(L^2)$。把两端点等权混合用于中点快门，所得态相对目标的迹距离为 $\sin^2s$。这个构造使用可调的公共标架与种子。

### 从已校准坐标相干制备法向

给定法向的经典坐标，可用原门字的相干选择实现可逆制备。对共同单位种子 $q$ 和目标单位法向 $n$，写 $a=n\bar q=\sum_{k=0}^3a_ke_k$，记左乘为 $U_a=L_a$。各带符号坐标左乘 $L_{\pm e_k}$ 均为原生端点。用概率 $p_{\pm,k}=\max(0,\pm a_k)/2$ 的平方根作选择辅助位的初始振幅。因 $\sum_k|a_k|\le2$，将余下概率等分给 $+1$ 和 $-1$。各选中操作的加权和便是 $U_a/2$。施加受控选择再撤回辅助位制备，所得联合酉算子 $W$ 的辅助位零块为 $M=U_a/2$。

令 $P_0$ 投影到辅助位零态，置 $R=I-2P_0$。$-WRW^\dagger RW$ 的辅助位零块为 $3M-4MM^\dagger M=U_a$。因此这个联合酉算子对任意载体输入都把辅助位送回零态，并把种子送到 $n$。用该算子共轭已知的种子反射，即在初始化子空间上得到关于 $n$ 的反射。构造使用三次受控门字选择或其逆、相干辅助位转动、两次辅助位反射及带符号操作的共同相位约定。制备本身受控时，整体负号也属于这一相位约定。

若编程概率的绝对总误差至多为 $\delta$，则 $\widetilde M$ 仍是实四元数左乘，且与 $M$ 的范数差至多为 $\delta$。写 $\widetilde M=sV$，其中 $V$ 为单位四元数左乘，$s=1/2+O(\delta)$。放大后的块为 $(3s-4s^3)V$，标量为 $1-O(\delta^2)$，且 $V=U_a+O(\delta)$。所以泄漏的向量范数为 $O(\delta)$，初始化后的联合输出与理想值也相差 $O(\delta)$。给定已校准的目标坐标，$O(L^2)$ 的二进概率精度可以达到法向重建需要的 $L^2$ 小倍数误差。目标坐标和相干控制是该制备的输入。

## 原生轨道混合态的法向主射线 {#ou-native-mixed-shutter-eigenray}

`MODEL / ARGUED` 若可选择公共标架和可调共同种子，可用四个原生端点的混合恢复小邻域内任一指定法向射线。固定中心单位法向 $p$，用公共标架将标量轴送到 $p$。在切空间中，由 $1,i,j,k$ 给出的四个原生共轭构成对角半转群。单位对角切向的轨道为正四面体的四个顶点 $v_1,\dots,v_4$。由一个种子得到四个端点 $x_j=\cos r\,p+\sin r\,v_j$。

取角半径 $\theta_{\max}=O(L)$ 的帽内任一目标 $n$，并取 $r$ 使 $\tan r=3\tan\theta_{\max}$。切空间四面体包含半径 $1/3$ 的球，故切向斜率 $z=[n-(p\cdot n)p]/[(p\cdot n)\tan r]$ 有非负且和为一的重心权重 $b_j$。于是 $\sum_j b_j x_j=\cos r\,n/(p\cdot n)$。$L$ 足够小时各 $x_j\cdot n>0$。置
$$
w_j=\frac{b_j/(x_j\cdot n)}{\sum_k b_k/(x_k\cdot n)},\qquad
\rho_n=\sum_j w_j x_jx_j^\mathsf T。
$$
则 $\rho_n n$ 严格等于 $n$ 的正倍数，特征值 $\lambda=\sum_j w_j(x_j\cdot n)^2\ge\cos^2(r+\theta_{\max})=1-O(L^2)$。其余特征值和为 $1-\lambda$。因此 $n$ 是唯一的最大特征值射线，混合态相对 $nn^\mathsf T$ 的迹距离为 $1-\lambda$。帽内各目标共用同一标架与种子。设置权重需要已校准的目标射线。

权重的绝对总误差为 $\delta$ 时，密度算子的算子范数变化至多为 $\delta$。特征间隙有正下界，故恢复射线的变化为 $O(\delta)$。坐标和半单位分析器的概率通过同样的对角及立方体特征函数恒等式，可恢复任一实对称密度矩阵。将矩阵估到 $L^2$ 的固定小倍数精度需 $O(L^{-4})$ 个副本，所得射线达到平衡时钟重建所需精度。混合态在此提供主射线读数。制备对应纯态可使用另述的相干接口。[原生中点界与相干制备](#ou-native-three-shutter-midpoint) · [法向分析器](#ou-actual-balanced-last-join-reuse)

### 自由轨道点的固定标架

固定标架，且设极限法向 $p$ 在原生端点群中的射影稳定子平凡。对三个趋向 $p$、首末射线相隔 $\Theta(L)$ 的纯目标，同一种子的轨道混合误差至少为 $L$ 阶。设各项最大迹误差为 $\eta=o(L)$。纯态投影测试给出一条到 $p$ 距离为 $O(\sqrt\eta+L)$ 的轨道射线。轨道群有限，而 $p$ 的其余不同轨道射线与它正距离分离，所以当 $L$ 充分小时只有这条射线靠近 $p$。由同一投影测试，远处射线的平方重叠亏量有一致正下界，因此各混合态在远处射线上的权重为 $O(\eta)$。于是各混合报告都与唯一近处轨道投影相距 $O(\eta)$。三角不等式与首末目标的分离矛盾。该界对选定的固定标架不变。

### 固定标架下何时可达二阶迹误差

设有限个目标法向有展开 $n_j=p+Ld_j+O(L^2)$，其中 $d_j\perp p$。以固定 $p$ 的带符号原生算子代表已登记的射影稳定子 $H_p$。取一个随 $L$ 调整的共同种子，各目标都可由其轨道混合到迹距离误差 $O(L^2)$ 的充要条件是，存在 $z\perp p$ 使每个 $d_j$ 都属于 $\operatorname{conv}(H_p z)$。

必要性来自纯态投影测试。它给出一条距 $p$ 为 $O(L)$ 的原生轨道射线。取它的正向代表为种子，写为 $p+Lz_L+O(L^2)$，其中切空间向量 $z_L$ 有界。稳定子之外的轨道射线与各目标保持固定正距离，在每份报告中的总权重为 $O(L^2)$。置 $P_\perp=I-pp^\mathsf T$，则 $P_\perp\rho_j p/L$ 与 $hz_L$ 的一个凸平均相差 $O(L)$，且趋于 $d_j$。对种子与有限权重列表取收敛子序列，即得必要性。反过来，给定将 $hz$ 平均为 $d_j$ 的权重，以 $(p+Lz)/\|p+Lz\|$ 为共同种子，在第 $j$ 个快门使用该权重列表。投影算子的一阶展开为 $pp^\mathsf T+L(pd_j^\mathsf T+d_jp^\mathsf T)+O(L^2)$，即得所需误差。

稳定子在 $p^\perp$ 上的作用是两个四面体转动群的交。若交包含 Klein 四元群，两组坐标半转轴便重合。相对安装于是保持八面体转动群及其四面体子群，两个四面体群相同。稳定子可能的阶数为 $1,2,3,12$。

平衡路径的六个快门斜率包含零，并张成首尾外段的两个 Gauss 方向。二阶稳定子只能给出一条线段，因此不满足条件。对三阶稳定子，所有轨道点在其固定切轴上的投影相同。由于有零斜率目标，投影必须为零，故条件要求固定轴垂直于两个首项方向。这也足够，因为可放大正三角形轨道以包含全部斜率。完整四面体稳定子可容纳任意有限斜率集。该判据确定这一制备模型的误差阶。

## 三阶标架下远端轨道权重的最优首项 {#ou-native-c3-sharp-remote-weight}

`MODEL / ARGUED` 固定原生端点群 $G$ 的登记，以及具有三阶射影稳定子的起始 Gauss 法向 $p$。取固定 $p$ 的带符号稳定子 $H$，其固定单位切轴为 $\xi$，转动平面为 $E=\{p,\xi\}^{\perp}$。附近的目标射线统一朝 $p$ 定向。局部组分取自同一可调种子的 $H$ 轨道，报告的远端权重为射影稳定子之外各门字的投影权重之和。有限个目标包含起始快门 $p$，并满足 $n_j=p+Ld_j+O(L^2)$、$d_j\in E$ 及 $f_j=\lim_{L\to0}\xi\cdot n_j/L^2$。置 $\Delta f=\max_j f_j-\min_j f_j$。[固定标架的凸轨道条件](#ou-native-mixed-shutter-eigenray)

对极限种子 $q=a p+e$，其中 $e\in E$、$\|q\|=1$、$a>0$，记
$$
m_g(q)=\frac{(p\cdot gq)(\xi\cdot gq)}{a^2},\qquad
W(q)=\max_{g\in G}m_g(q)-\min_{g\in G}m_g(q)。
$$
在最大主射线向量误差为 $o(L^2)$ 的制备中，最坏快门远端权重的最优首项系数为
$$
\frac{\Delta f}{\displaystyle\max_{q\in K}W(q)},\qquad
K=\{ap+e:\ e\in E,\ \|ap+e\|=1,\ a\ge 1/\sqrt3\}。
$$
这里的系数是各制备族的最大远端权重除以 $L^2$ 后取上极限，再取下确界。所有制备族均有对应的下极限下界，而且有精确恢复主射线的制备达到所给系数。若还要求报告态相对纯目标的迹距离为 $O(L^2)$，则最优系数为 $\Delta f/W(p)$。

证明下界时，只需考察最大远端权重为 $O(L^2)$ 的子序列。记种子为 $q_L=a_Lp+b_L\xi+e_L$，必要时取统一符号。局部密度的支撑维数至多为三，故各报告的最大特征值至少是 $(1-O(L^2))/3$。局部射线的 $p$ 分量一致，所以报告在 $\widehat n_j=p+O(L)$ 的 Rayleigh 商为 $a_L^2+O(L)$。因此 $a_L$ 有正下界。向量 $\xi-(b_L/a_L)p$ 与局部支撑正交。在起始快门将严格的主射线特征方程与该向量取内积，得到 $b_L/a_L=O(L^2)$。取子序列使种子趋向 $q\in K$，且 $B=\lim b_L/(a_LL^2)$ 存在。对各快门作同样计算，得
$$
f_j-B=\sum_{g\notin\{\pm h:h\in H\}}\frac{w_{j,g}}{L^2}m_g(q)+o(1)。
$$
特征值趋于 $a^2$，给出了分母。若最大归一化权重趋于 $m$，令 $M_+=\max_g m_g(q)$、$M_-=-\min_g m_g(q)$，则所有 $f_j$ 落在 $[B-mM_-,B+mM_+]$ 内。该区间须覆盖 $\Delta f$。在迹精度模型中，报告在 $p$ 的 Rayleigh 商趋于一，故 $a\to1$。

证明可达性时，固定一个 $W(q)>0$ 的种子极限。纯左乘坐标单位将每个实单位种子送成一组正交基，故全群轨道投影的平均为 $I/4$，两个 $M_+,M_-$ 均为正。取 $B=(M_-\max_j f_j+M_+\min_j f_j)/(M_++M_-)$。设局部轴向斜率为 $BL^2$。当 $1/\sqrt3<a<1$ 时，局部三角形在轴向中心附近有固定正内切半径。当 $a=1$ 时，取局部外接半径为 $K_0L$，其中固定 $K_0$ 足够大，使投影斜率都留有余量。在下端点取 $a_L^2=1/3+\sqrt L$，种子极限保持相同。对每个目标选择符号与轴向差相同的远端极值射线，定向使其 $p$ 分量为正。目标斜率是该射线斜率和局部三角形内一点的凸组合，远端斜率权重为 $O(L^2)$。若凸权重为 $c_g$，将投影权重取成与 $c_g/[(p\cdot gq_L)(n_j\cdot gq_L)]$ 成正比。由此 $n_j$ 成为精确特征射线。当 $a<1$ 时局部权重趋于等权，极限特征值为 $a^2,(1-a^2)/2,(1-a^2)/2,0$。在下端点，正特征间隙为 $\sqrt L$ 阶，而相对带轴向偏置的等权局部轨道的扰动范数为 $O(L)$。当 $a=1$ 时，报告趋向纯目标。因此各情形的 $n_j$ 都是唯一的主射线。将投影权重归一化的分母趋于 $1/a^2$，故非零轴差的远端权重首项系数是 $(f_j-B)/m_g(q)$，零轴差的首项为零。取最大的 $W$ 即达下界。若 $a=1$，精确主射线与 $O(L)$ 的局部半径还给出 $O(L^2)$ 的迹距离。

### 用原生端点群计算响应宽度

令 $q=(p+x)/\sqrt{1+\|x\|^2}$，其中 $x\in E$、$\|x\|\le\sqrt2$。在这个圆盘上，$W(q)$ 等于二次式 $(p\cdot g(p+x))(\xi\cdot g(p+x))$ 的最大差。因而可逐一求各有序差在圆盘上的最大值，再取其中最大值。仅计算迹精度所需的 $W(p)$ 时，还有更小的公式。对左、右坐标分别使用八面体正规化子，可将固定轴对齐为 $d=(i+j+k)/\sqrt3$，从而 $p=e^{dt}$、$\xi=pd$。两条被对齐的三阶轴都是体对角线，且正规化子保持原生端点群。记 $\mu_k$ 为 $k$ 次单位根。复投影 $z=p\cdot gp+\mathrm i\,\xi\cdot gp$ 的取值集合为
$$
\mu_6\ \cup\ \frac{\mathrm i}{\sqrt3}\mu_6\
 \cup\ \frac13\mu_6(1+2e^{-2\mathrm it}\mu_3)。
$$
用 $\mathbb H=\mathbb C_d+\mathbb C_d j_d$，其中 $j_d$ 为正交虚单位，将左、右因子写为 $\alpha+\beta j_d$ 与 $\gamma+\delta j_d$。复投影即 $\alpha\bar\gamma+e^{-2\mathrm it}\beta\bar\delta$。$\mathbb C_d$ 内六个 Hurwitz 单位给出对齐项，其余三个左陪集由 $i,j,k$ 代表。三者的第一分量均为 $\mathrm i/\sqrt3$，第二分量模为 $\sqrt{2/3}$，相位相隔 $2\pi/3$。于是得到上述三个集合。$W(p)$ 即 $\operatorname{Im}(z^2)/2$ 在该集合上的极差。

两种精度要求的最优系数严格不同。总有 $W(p)\le1$。在对角轴标架取 $q=(1/\sqrt2+(i-j)/2)p$，故 $a^2=1/2$。纯左乘半单位门字 $(-1+i-j\pm k)/2$ 的响应分别为 $\mp(3+2\sqrt2)/(4\sqrt3)$，故 $W(q)\ge(3+2\sqrt2)/(2\sqrt3)>1$，且极限特征间隙为正。只要求主射线精度的制备可以使用更小的首项远端权重。

### 实际平衡路径的轴向极差

取垂直于两条外段首项 Gauss 方向的三阶固定轴。沿用平衡安装的物理子午方向 $U$、极限外段方向 $e_1,e_3$，以及外段平面的物理法向 $n_*=e_1\times e_3$。写 $(dN)^\mathsf T\xi=\alpha_* n_*$，其中 $\alpha_*\ne0$。令 $b=1/\sqrt2$、$R=b\cos\lambda-1/2$、$x=U\cdot e_1=-U\cdot e_3$、$a_s=\min(s,1/2)$、$d_s=(s-1/2)_+$。任一路径在 $sL$ 的物理法坐标为 $L(a_se_1+d_se_3)+O(L^2)$，其在 $n_*$ 方向的分量为 $O(L^3)$。安装转动及外段的一阶方向变化都在外段平面内。中间段和法坐标平行移动修正均为 $O(L^3)$。这些界也适用于宽度为 $O(L^2)$ 的接合带。因此两条路径有相同的轴向二阶轮廓。

在纬度图中，以圆球 Gauss 度规的 Christoffel 符号减去物理度规的对应符号。对物理向量 $r=XU+Y$，所得 Gauss 加速度拉回后的子午分量为 $b^2\sin\lambda\,\|Y\|^2/R^2$，角向分量为 $\sin\lambda\,XY/(bR\cos\lambda)$。当 $r$ 在外段平面内时，以 $\alpha_* n_*$ 收缩可用 $n_*\cdot Y=-X(n_*\cdot U)$。在法坐标上作 Gauss 映射的泰勒展开，得到
$$
\lim_{L\to0}\frac{\xi\cdot N_i(sL)}{L^2}
=A_0[a_s^2+d_s^2-\chi(a_s-d_s)^2],\qquad
A_0=\frac{\alpha_*(n_*\cdot U)\sin\lambda\,b^2}{2R^2},
\quad
\chi=x^2\left(1+\frac{R}{b^3\cos\lambda}\right)。
$$
因 $0<x^2<1/2$ 且 $0<R<b^3\cos\lambda$，有 $0<\chi<1$。方括号内的量由零递增到 $1/2$。六个快门的 $\Delta f$ 因此等于 $|\alpha_*(n_*\cdot U)\sin\lambda|/(8R^2)$，两条路径一致。该量为正，所以局部三阶轨道有曲率误差下界，最坏快门的远端权重恰为二阶。[平衡分支及 Gauss 法向](appendix-g-calibrated-path-noise.md#ou-actual-balanced-one-two-match)

实际弧体在腰部以外的正则区域存在所需的固定标架。在原生标架中取 $p=i e^{d\pi/12}$、$\xi=pd$。它将体对角线 $d$ 送到 $i d\bar i$，故具有三阶稳定子。去掉原生左因子 $i$ 后，其共轭是在体对角线周围转动 $\pi/6$，超出八面体正规化子，所以稳定子恰为三阶。$p$ 的标量坐标为 $-\sin(\pi/12)/\sqrt3$，位于正则带内且偏离腰部。$\xi$ 在法向球面的子午分量大小为 $\cos(\pi/12)/\sqrt{3-\sin^2(\pi/12)}$，介于零与一之间。于是 $(dN)^\mathsf T\xi$ 的子午和角向分量均非零。取其方向为外段平面的物理法向 $n_*$，再在该平面内选垂直 $U$ 的角平分向量 $h$ 及垂直 $h$ 的另一平分向量 $k$。此时 $U\cdot n_*$ 与 $U\cdot k$ 均非零，满足平衡构造的条件。本节的混合权重由已校准的目标法向设定。

### 两条路径共用远端混合

两条平衡路径在各快门可共用一组远端投影权重，并保持最优首项成本。两条法向迹的范数差为 $O(L^2)$，而一致的二阶展开使两条路径的轴向斜率只差 $O(L^3)$。两个精确构造共用种子、偏置及两个远端极值门字。远端斜率权重由轴向差的正负部分除以相应远端斜率差得到，分母有正下界。故即使轴向差变号，两条路径的远端斜率权重仍只差 $O(L^3)$。局部三角形半径至少为 $L$ 的固定正倍数，而总斜率差为 $O(L^2)$，所以局部重心权重相差 $O(L)$。从斜率权重转换到投影权重时，各分母相差 $O(L^2)$，最终归一化分母相差 $O(L)$。各远端斜率权重为 $O(L^2)$，故远端投影权重也只相差 $O(L^3)$。

两条路径都用参考路径的精确远端权重，对另一条路径按比例缩放局部权重以补足总质量。其密度算子只改变 $O(L^3)$。若种子极限满足 $a^2>1/3$，特征间隙有正下界，主射线改变 $O(L^3)$。若极限在边界，取 $a_L^2=1/3+\sqrt L$，特征间隙为 $\sqrt L$ 阶，射线改变量为 $O(L^{5/2})$。两者均为 $o(L^2)$。在六快门接合点重建中，时钟误差因此为 $o(L^3)$。共同远端权重保留最优首项系数，局部概率仍由已校准的路径法向设定。

也可直接用已校准的轮廓设定共同调度。记实际种子 $q_L$ 的定向极值轨道射线为 $x_\pm$，置 $\omega_\pm(L)=(p\cdot x_\pm)(\xi\cdot x_\pm)/a_L^2$，故 $\omega_+>0>\omega_-$。在快门 $s$ 给两条远端射线分配权重 $L^2[\pm(f(s)-B)]_+/|\omega_\pm(L)|$。任一路径转换为投影权重的精确归一化分母都是 $1/a_L^2+O(L)$，故上述权重与任一路径的精确远端权重相差 $O(L^3)$。即使种子趋向 $K$ 的边界，公式也使用有限 $L$ 时的实际种子。

## 用一个原生分析方向分辨逆对的方向 {#ou-native-c3-directional-intensity}

共同三阶轨道中的两个非平凡逆字输出为 $q_\pm=A\pm(\sqrt3/2)r y$，其中 $y$ 为单位向量、$A\perp y$、$\|A\|^2=1-3r^2/4$ 且 $0\le r\le1$。种子和标架确定 $A,y$，待测输入为两个输出之一。两者与共同种子的有符号自重叠相同。沿已知分析直线 $z$ 的登记标量强度为 $|z\cdot q_\pm|^2$，两者之差为 $2\sqrt3r(z\cdot A)(z\cdot y)$。 [原生标量分析直线](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

十二条分析直线是四条坐标轴和四个坐标绝对值都相同的八条直线。在这十二条直线上，$(z\cdot A)^2(z\cdot y)^2$ 的平均为 $\|A\|^2/24$。改用八个带符号坐标轴向量及十六个带符号的半坐标向量。坐标轴贡献 $\sum_j A_j^2y_j^2/12$，半坐标向量的加权贡献由独立符号平均给出
$$
\frac{\|A\|^2\|y\|^2+2(A\cdot y)^2-2\sum_j A_j^2y_j^2}{24}.
$$
对角项相消，因此至少有一条分析直线给出不小于 $r\|A\|/\sqrt2$ 的概率差。可在得知待测逆字前确定该分析直线，用一个原生双侧字母及登记标量测量实现。

对充分小的 $r>0$，在这两个已校准的候选输入之间以固定的低于二分之一的错误率判别，需要 $\Theta(r^{-2})$ 份独立副本。重复所选标量测量并在两个概率的中点设阈值，由 Bernoulli 集中性给出上界。由于 $q_+\cdot q_-=1-3r^2/2$，两组 $n$ 份纯态的迹距离至多为 $\sqrt{3n}\,r$，给出任意联合测量的下界。这里的方向读出使用同一待测输入的独立副本。

## 从实际法向副本抽样校准后的局部门字权重 {#ou-native-c3-directional-feedforward}

`MODEL / ARGUED` 在实际平衡路径上，取相容的固定三阶标架、局部轨道半径为 $L$ 阶的共同种子，并在校准快门处使用共同远端权重。本结果给定实际路径在该快门处的登记法向副本。给定路径和保留的有符号标记后，副本相互独立。两条候选路径的法向轮廓、共同种子及所需门字权重均已校准。选择器测量待测实际路径的法向副本，保留有符号标记，并使用独立辅助随机性。在此模型中，每个快门使用 $O(L^{-2})$ 份法向副本即可精确抽取所需的局部门字分布。混合输出的主法向误差为 $o(L^2)$，迹误差为 $O(L^2)$。使用共同远端权重与局域种子时，若某快门的两法向相差 $L^2$ 阶，则此副本数阶也是必要的。 [共同远端权重](#ou-native-c3-sharp-remote-weight) · [原生标量分析方向](#ou-native-c3-directional-intensity)

令 $n_i$ 为该快门处两个候选单位法向，记 $\delta=\|n_2-n_3\|=O(L^2)$。当 $\delta>0$ 时，取 $A=(n_2+n_3)/2$、$y=(n_2-n_3)/\delta$。两者正交，且 $\|A\|=1-O(L^4)$。十二条分析直线的四阶矩给出一条 $z$，满足 $|(z\cdot A)(z\cdot y)|\ge\|A\|/\sqrt{24}$。在 $n_i$ 的副本上，读出概率为 $p_i=(z\cdot n_i)^2$，故 $|p_2-p_3|\ge c_0\delta$。乘积下界及 $A\perp y$ 使两个 $p_i$ 均落在 $(0,1)$ 的同一固定紧子区间内。收到待测副本前，已可从校准的候选对选定该分析直线。

记 $\boldsymbol w_i$ 为采用共同远端权重后，对三个局部门字的条件分布。可取每个分量至少为 $\eta>0$，且
$$
\|\boldsymbol w_2-\boldsymbol w_3\|_\infty\le K\delta/L.
$$
把共同局部三角形轨道放大到目标帽半径的足够大固定倍数，使修正后的局部斜率均落在三角形的固定内部区域。每条路径的精确制备按轴向偏差的符号选择两个已校准的远端极值字。远端轴向分母有一致正下界，取正部是 Lipschitz 操作，因此远端斜率权重对法向具有一致 Lipschitz 界。去除远端斜率后，两局部斜率之差仍为 $O(\delta)$。局部三角形的重心逆映射导数为 $O(L^{-1})$。用目标重叠的倒数修正权重再归一化，导数有界且保持分量的正下界。共同远端方案使用这些局部条件权重，把各精确混合态在算子范数下改变 $O(L^3)$。特征间隙有正下界，故主法向误差为 $o(L^2)$。

对 $m=\lceil C L^{-2}\rceil$ 份独立副本执行选定的分析测量，其中 $C$ 为足够大的固定数。若点击数至少为最接近 $m(p_2+p_3)/2$ 的整数 $k$，输出二元结果一。记在路径 $i$ 上此事件的概率为 $a_i$。尾概率对参数 $p$ 的导数为
$$
m\Pr\{\operatorname{Bin}(m-1,p)=k-1\}.
$$
对 $p_2,p_3$ 之间每个 $p$，该单点位于均值附近有界个标准差内，因为所取固定 $C$ 下 $\sqrt m\,|p_2-p_3|=O(L)$。紧概率区间上的 Stirling 估计给出此单点概率至少为 $c_1/\sqrt m$。因此 $|a_2-a_3|\ge c_2\sqrt m\,\delta$，其中 $c_2>0$ 固定。

令 $\boldsymbol v=(\boldsymbol w_2-\boldsymbol w_3)/(a_2-a_3)$。二元结果为零时，从 $\boldsymbol w_3-a_3\boldsymbol v$ 抽取门字，结果为一时，从 $\boldsymbol w_3+(1-a_3)\boldsymbol v$ 抽取。增大固定 $C$ 可使 $\|\boldsymbol v\|_\infty\le\eta/2$，故两列权重均非负且总和为一。在路径 $i$ 上，两列的混合精确等于 $\boldsymbol w_i$。若 $\delta=0$，直接用共同局部分布。再结合共同远端抽样，就在保留同一标记的条件下实现了任一路径的指定权重。该构造给出主法向混合态所需的测量及随机控制，方向输入来自实际路径的法向副本。

下界取首段内的快门，例如弧长 $L/4$。首段方向变化为 $cLe_3+O(L^2)$，故两法向之差为 $(cL^2/4)dN(e_3)+O(L^3)$，其中 $c\ne0$。共同远端权重及局域种子下，两输出密度的算子范数差至多为 $C_3 L\|\boldsymbol w_2-\boldsymbol w_3\|_1$。由于权重之差的和为零，可从差式中每个局部投影都减去同一个局部投影。其余各项由局部投影的 $O(L)$ 直径控制。由一致的特征间隙和要求的 $o(L^2)$ 主法向误差，两个门字分布的总变差至少为 $\Omega(L)$。使用 $m$ 份独立法向副本和与路径无关的辅助系统的选择器，输出总变差至多为 $\sqrt{1-|\langle n_2,n_3\rangle|^{2m}}\le\sqrt m\,\delta$。因此此经典门字选择需 $m=\Omega(L^{-2})$。 [平衡首段展开](appendix-g-calibrated-path-noise.md#ou-actual-balanced-prefix-clock)

该构造还给出精度界。若各条件副本独立，且每份的分析概率与标定值相差至多 $\varepsilon$，用单调耦合把阈值概率夹在参数 $p_i\pm\varepsilon$ 的两个二项尾概率之间。由二项单点概率的一致上界，紧概率区间内的尾概率导数为 $O(\sqrt m)$，故局部门字分布的总变差误差为 $O(\varepsilon/L)$。若两组局部输出分布的实现误差分别至多为 $\eta_{\rm loc}$，共同远端抽样误差至多为 $\eta_{\rm rem}$，则最终密度的算子范数误差为 $O(\varepsilon+L\eta_{\rm loc}+\eta_{\rm rem})$。这里局部投影的直径为 $O(L)$，远端投影的直径有界。一致的特征间隙将同一误差界传给主法向。

### 重复分析读出与复位接口

阈值法需要的是分析记录满足条件概率约束。独立纯态副本可给出这一约束。若在给定保留标记、路径和全部先前记录后，每次点击的条件概率与 $p_i$ 相差至多 $\varepsilon$，仍可用两个二项尾概率夹住阈值概率。具体地，用新的均匀随机数按该条件概率生成下一位，同时用同一个随机数在 $p_i-\varepsilon$ 和 $p_i+\varepsilon$ 处生成两个比较序列。因此前文的精度界也适用于这个条件概率模型。

一种实现精确条件的方式是在每次调用时使用新的读出寄存器，从共同起点复演实际路径至校准快门，并将保留标记放在独立的旁路寄存器中。复演只作用在新的读出寄存器和新鲜或已解耦的环境上。原文的替换复位可提供解耦的空白态，因为对旁路系统和待复位寄存器的状态，它作用为 $\omega\mapsto\operatorname{Tr}_E(\omega)\otimes|0\rangle\langle0|_E$。还需要一个保持实际路径选择的复演操作。原生守卫核由共轭不变的时长直方图证明了时长的条件独立性。分析概率依赖当前射线，适用上述复演或条件概率约束。例如只抽取一次参数为 $p_i$ 的 Bernoulli 位并在每次调用返回该位，单次概率均正确，但整个输出的总变差只有 $|p_2-p_3|=O(L^2)$，低于门字分布所需的 $\Omega(L)$ 分离。 [原文复位与参考系统恢复](#mirror-arc-qomega-route-coherent-source-boundary) · [原生条件时长律](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail)

若源只给一份未知法向，之后再无实际路径输入，则由总变差的收缩性，任意共同通道的输出总变差至多为 $\delta=O(L^2)$。对试图从 $k$ 份副本制备 $m$ 份独立法向的共同通道，也可定量约束。记 $s=|\langle n_2,n_3\rangle|$、$e$ 为两条路径中输出到理想 $m$ 副本态的最大迹距离。由三角不等式与收缩性，
$$
2e\ge\sqrt{1-s^{2m}}-\sqrt{1-s^{2k}}.
$$
在 $\delta\asymp L^2$ 的快门，若 $m\asymp L^{-2}$ 且联合迹误差要求 $o(L)$，则 $k=\Omega(L^{-2})$。

### 端点反射的相干查询

端点反射接口给出另一种构造。一次相干查询施加实际快门法向的 $R_i=I-2|n_i\rangle\langle n_i|$，并给定已知基准反射 $R_3$ 和基准态 $n_3$ 的制备。有符号标记保留在旁路寄存器。记 $\theta=\arccos\langle n_2,n_3\rangle$。门字 $W_i=R_iR_3$ 在路径三为恒等，在路径二的校准法向平面上旋转 $2\theta$。从 $n_3$ 出发重复 $m=\lceil C/L\rceil$ 次，其中 $C$ 为足够大的固定数。两个候选输出可由校准计算，且因 $\theta=O(L^2)$，其距离为 $2|\sin(m\theta)|\asymp m\delta$。十二个原生分析方向中有一条使点击概率差至少为 $m\delta$ 的正倍数。用点击作二元观测，再使用前文的两列概率表。取足够大的 $C$，每个快门用 $O(L^{-1})$ 次相干查询就能精确抽取两条候选路径的目标分布。 [端点反射接口](#ou-actual-balanced-coherent-overlap-reflections)

在有分离的快门处，两反射矩阵之差的范数为 $2\sin\theta=O(L^2)$。逐次替换查询，并把共同测量和辅助操作膨胀为等距映射，可知 $m$ 次查询使输出门字分布的总变差至多为 $O(mL^2)$。若反射是唯一依赖路径的输入，要达到所需的 $\Omega(L)$ 分离，便需 $\Omega(L^{-1})$ 次查询。若每次实现的反射在算子范数下误差至多为 $\varepsilon$，概率误差为 $O(\varepsilon/L)$，局部轨道的直径把主法向误差控制在 $O(\varepsilon)$。

### 与三阶固定轴对齐的实际路径 Hopf 读出

写三阶固定切向为 $\xi=pd$，其中 $d=\bar p\,\xi$ 为单位虚四元数。只观察 Bloch 方向 $H_d(n_i)=n_i d\bar n_i$。对实际平衡快门，共同轴向展开一致给出 $\xi\cdot(n_2-n_3)=O(L^3)$。以 $\rho_i$ 表示这个 Bloch 方向的纯量子位态，记 $s=\langle n_2,n_3\rangle$、$f=\langle n_3d,n_2\rangle$。把 $\bar n_3n_2$ 分解到 $\operatorname{span}(1,d)$ 及其正交补，得到
$$
\operatorname{Tr}(\rho_2\rho_3)=\frac{1+H_d(n_2)\cdot H_d(n_3)}{2}=s^2+f^2 .
$$
由 $n_3-p=O(L)$ 及 $\delta=\|n_2-n_3\|=O(L^2)$，有 $|f|=O(L^3+L\delta)=O(L^3)$。因此量子位迹距离 $t=\sqrt{1-s^2-f^2}$ 满足 $\delta\le C(t+L^3)$ 及 $t\le\delta$。 [共同轴向轮廓](#ou-native-c3-sharp-remote-weight)

若校准的 $t<L^3$，使用共同的基准局部权重。由局部轨道直径和条件权重差的上界，主法向误差为 $O(L^3)$。其余情形 $t$ 与 $\delta$ 同阶。选择一条 Pauli 轴，使两个 Bloch 方向之差在该轴上的投影绝对值至少为 $2t/\sqrt3$。Bloch 中点与其差正交，所以中点在该轴上的投影绝对值至多为 $\sqrt{2/3}$。充分小的 $L$ 下，两候选点击概率均与零和一有固定间距。对这个单轴 Hopf 量子位取 $O(L^{-2})$ 份独立副本，用同一阈值及仿射抽样即精确得到局部权重。合并两种情形，校准快门的主法向误差为 $O(L^3)$。在首段分离快门，$t\asymp L^2$，副本下界也直接适用于 Hopf 量子位。所需观测为实际路径的一条对齐的有向 Hopf 方向及前文的逐次条件点击保证。

### 体法向堆表达式与端点副本访问

设单位端点 $q=(a,b)$，$s=|b|$。已配准堆表达式给出法向分子 $n(q)=[-s+b,q,1]$，其第一项依赖端点。在实射线或 Choi 编码中，取正则端点 $q_A=(4/5,3/5,0,0)$ 和 $q_B=(4/5,9/25,12/25,0)$，内积为 $107/125$。法向射线的代表为 $(-1,7,0,0)$ 和 $(-5,21,28,0)$，归一化内积为 $76/125$。法向的迹距离平方为 $9849/15625$，高于端点的 $4176/15625$。由迹距离的压缩性，不存在对全弧图通用的固定确定性通道，把一份未知端点副本变成其法向态。 [已配准 Gauss 法向](appendix-a-actual-body-transport.md#ou-normal-clock-selection)

靠近塌缩端点时，所需端点副本数还会增长。取 $0<s<1/\sqrt2$ 和单位虚四元数 $v$，比较端点 $\sqrt{1-s^2}\pm sv$。两端点内积为 $1-2s^2$，故 $k$ 份副本的迹距离至多为 $2s\sqrt{k}$。由同一堆表达式，两个法向代表可取为 $\exp(\pm(3\pi/4-\arcsin s)v)$，内积为 $-2s\sqrt{1-s^2}$，迹距离为 $1-2s^2$。若通道输出任一法向的迹距离误差均至多为 $e$，则必有 $2s\sqrt{k}\ge1-2s^2-2e$。固定 $e<1/2$ 时，$s\to0$ 给出 $k=\Omega(s^{-2})$。此界针对只可访问未知端点副本的情形。可重复快门仪器提供了不同的输入。

### 用于快门法向的正向量子位过程

若快门提供共同四元数标架内矩阵为 $U(n_i)$ 的普通量子位酉通道，就可在新鲜 Bell 态的一半上调用一次以得到法向编码 $J(n_i)$，也可对沿 $d$ 极化的固定输入调用以得到上述单轴 Hopf 量子位。若给定路径与标记后，通道在探针上的作用独立于保留的历史，则新鲜输入满足分析记录契约。原文的 Choi 比较给出该编码和同一组十二个标量分析方向。 [Choi 与原生分析实现](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout)

若通道在每个可达探针与参照态上保持相干，还可得到相干查询速率。在 Bell 态的一半上先施加已知的 $U(n_3)^\dagger$，再施加待测的 $U(n_i)$，重复该对 $m=\lceil C/L\rceil$ 次，得到 $J((n_i\bar n_3)^m)$。令 $\theta=\arccos s=O(L^2)$，则两个四元数代表的距离为 $2|\sin(m\theta/2)|\asymp m\delta$。因此一个标定的原生分析方向与两列概率表再次给出精确局部权重。待测执行器只用正向，其整体旋量符号在强度读出中消去。单次调用在两种假设之间的半菱形距离至多为 $\|U(n_2)-U(n_3)\|=\delta$。由逐次替换及输出在分离快门所需的总变差，得匹配下界 $\Omega(L^{-1})$。这给出了实际体上快门所需的一种探针过程。

### 快门端点副本的精确次数

在选定的共同快门处，给定路径和保留标记，提供实际编码端点 $J(q_i)$ 的独立副本。这里 $q_i$ 是正则体弧图中的归一化旋量。控制器知道两个候选射线和两组目标条件门字律 $\boldsymbol w_2,\boldsymbol w_3$。对任意已校准的联合测量，令
$$
c=|\langle J(q_2),J(q_3)\rangle|,\qquad F_w=\sum_j\sqrt{w_{2j}w_{3j}}.
$$
当 $0<c,F_w<1$ 时，此快门处所需的最少副本数恰为 $\lceil\log(F_w)/\log(c)\rceil$。若两组门字律相同，直接从共同分布抽样。

两条路径的 $m$ 份输入态的平方根保真度是 $c^m$，经典输出的平方根保真度是 $F_w$。共同测量只能提高保真度。反过来，设 $c^m\le F_w$，选取两输入向量的相位使内积为 $c^m$。对每个门字 $j$，在两向量张成的空间内，按此输入基给正效应算子指定矩阵元
$$
B_j=
\begin{pmatrix}
w_{2j} & (c^m/F_w)\sqrt{w_{2j}w_{3j}}\\
(c^m/F_w)\sqrt{w_{2j}w_{3j}} & w_{3j}
\end{pmatrix}.
$$
这些矩阵半正定，且总和是输入的 Gram 矩阵，也就是单位效应在此基下的矩阵元。所得测量给出指定的对角概率。在载体的正交补上，把单位效应分配给任意一个门字即可扩展。测量使用校准输入对，把有符号标记留在旁路。 [端点 Choi 编码](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout)

对自适应的副本协议，设 $c_*>0$ 为所有准许的共同快门处两端点射线绝对内积的下界。用 $Q$ 表示副本数，下一次调用及快门由经典记录决定。比较两条路径在每次调用时的记录与量子存储态。在任一经典历史 $h$ 上，添入新副本将该未归一化块的平方根保真度乘以相应内积的绝对值 $c_h\ge c_*$。在第 $j$ 次调用处，以两个迹质量的几何平均界住各块，再用 Cauchy–Schwarz 不等式，得到正在调用的块的保真度总和至多为 $\sqrt{\Pr_2(Q\ge j)\Pr_3(Q\ge j)}$。相邻调用之间的共同操作只能提高保真度。若最多调用 $m$ 次，末态保真度至少为 $c_*^m$。对几乎必然终止的协议，先设有限执行长度并加入超时输出。将可能损失的保真度求和并取极限，得
$$
1-F_w\ \le\ (1-c_*)\sum_{j\ge1}\sqrt{\Pr_2(Q\ge j)\Pr_3(Q\ge j)}
\ \le\ (1-c_*)\sqrt{\mathbb E_2 Q\,\mathbb E_3 Q}.
$$
该界允许在按经典记录发起的调用之间保留量子存储。

在实际平衡支上，首段方向相差 $c_0Le_3+O(L^2)$，其中 $c_0\ne0$。在共同弧长分数 $1/4$，体法坐标中的端点位移为 $c_0L^2e_3/4+O(L^3)$。正则旋量弧图局部双 Lipschitz，且 Choi 内积等于旋量内积，故 $1-c\asymp L^4$。两轨迹在任意共同快门处的距离至多为 $O(L^2)$，故有 $1-c_*=O(L^4)$。权重的正余量和所需的 $L$ 阶总变差给出 $1-F_w=\frac12\sum_j(\sqrt{w_{2j}}-\sqrt{w_{3j}})^2\asymp L^2$。因此分离快门的端点测量使用 $\Theta(L^{-2})$ 份副本，而精确实现同一输出律的自适应副本协议须满足 $\max_i\mathbb E_i Q=\Omega(L^{-2})$。将两个输入射线换成法向射线，同一构造也适用于法向副本。使用原始端点需要可重复的快门制备和副本联合读出。 [平衡首段位移](appendix-g-calibrated-path-noise.md#ou-actual-balanced-prefix-clock)

十二条原生重叠平方分析线用逐份测量即可从 $J(q_i)$ 达到同阶副本数。把上面的四阶矩界中的 $n_2,n_3$ 换成 $q_2,q_3$。该快门处的 Bernoulli 点击差为 $L^2$ 阶，故二项阈值和两列表给出精确门字概率。任意已校准联合测量的精确最优次数由效应 $B_j$ 达到。对固定初始旋量 $q_0$，只用原 64 门的端点门字制备时，射线留在有限轨道 $[Gq_0]$。两条路径沿非平凡首段使快门射线趋向 $[q_0]$，故充分小的正 $L$ 下，两条快门射线均落在该轨道之外。轨道制备的经典混合只有在所有正权项共用一条射线时才是一秩态。因此固定种子、字面门字及其经典混合无法提供这些精确的新鲜端点态。 [原生锐角轨道](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

## 由带标记的前缀相位抽取局部原生门字权重 {#ou-actual-balanced-spectral-word-selection}

`MODEL / ARGUED` 使用已校准的局域三阶制备、共同远端权重及局部条件权重 $\boldsymbol w_2,\boldsymbol w_3$。校准输出密度有一致为正的主特征值间隙。各分量有一致正下界，且 $\|\boldsymbol w_2-\boldsymbol w_3\|_\infty=O(L)$。在固定的内部弧长分数处，例如 $1/4$，若主法向误差要求 $o(L^2)$，两条路径的输出门字分布须有 $\Omega(L)$ 的总变差。同一快门处的校准时滞 $d_s=\kappa(C_2(sL)-C_3(sL))$ 为 $L^3$ 阶，因为首项系数为 $\kappa c b s^2$，且 $bc\ne0$。选取任一这样的快门，令 $D_s=|d_s|\asymp L^3$。原文的终点参照比较在路径三上给出相对因子 $1$，在路径二上给出 $e^{i\Gamma d_s}$。各次调用共用同一保留标记。在频带 $\gamma_1\le\gamma=|\Gamma|\le T=O(L^{-2})$ 内可用高度 $\gamma$ 校准。下文分别计数实际路径比较和基准操作。 [局部门字选择](#ou-native-c3-directional-feedforward) · [前缀与终点相位接口](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

符号可用时，记 $a=\gamma D_s$。在同一等权量子位上比较 $m$ 次，使 $K L\le ma\le K L+a$，其中 $K$ 为足够大的固定数。全频带内相位均为小量。校准的正交相位读出在路径三上的点击概率为 $1/2$，在路径二上与之相差 $|\sin(ma)|/2$。该差至少为 $K L$ 的正倍数。用方向前馈构造中的两列概率表处理这个点击，即可在每个标记条件下精确实现指定权重。分离快门处的最优实际路径比较次数为 $\Theta(\max\{1,L/(\gamma D_s)\})$。为证下界，允许自适应选择满足 $|d_s|\le D_{\max}=O(L^3)$ 的快门。固定标记后，逐次替换酉查询给出输出总变差上界 $O(m\gamma D_{\max})$。达到所需的 $\Omega(L)$ 分离且至少调用一次即得该阶。

若只有高度可用，且唯一相位查询为实际路径比较，则在给定 $\gamma$ 后对两种符号取平均。此模型在分离快门的最优次数为 $\Theta(\max\{1,\sqrt L/(\gamma D_s)\})$。取 $m$ 使 $K\sqrt L\le ma\le K\sqrt L+a$。路径三的暗概率为零，路径二的暗概率为 $\sin^2(ma/2)$，对两种符号相同，且至少为 $K^2 L$ 的正倍数。用这两个概率即可使用同样的两列表。为证下界，把共同测量和控制膨胀为等距操作，并用关闭查询的槽补足提前停止。由乘积法则，分组通道关于谱参数的二阶导数的菱形范数为 $O(m^2D_{\max}^2)$。两符号平均消去原点的一阶导数，输出总变差至多为 $O((m\gamma D_{\max})^2)$。将其与所需的 $\Omega(L)$ 比较便得下界。两种构造均保留所用的标记及共同远端抽样。

若已登记的零–$\pi$ S 有符号位移回波能作为同标记的独立基准，则可用它校准符号。取基准时滞 $\pi/(2\gamma)$，产生 $e^{\pm i\pi/2}$。它们在等权量子位上给出两个正交态，用 Pauli $Y$ 测量精确读出符号。若弧图的位移上限为 $z_{\max}>0$，将时滞分给 $r\ge\pi/(8z_{\max})$ 个相同回波。每段位移绝对值为 $\pi/(8r)$，所以全频带只需常数次基准回波。完成基准读出后使用有符号的正交相位构造即可。实际路径的前缀臂和终点臂提供随路径变化的相位差。 [已登记的坐标驱动](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-registered-spectral-axis-drive) · [四段位移回波](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

在归一化的泊松频带下，$T\to\infty$ 时 $\mathbb E_T[\gamma^{-1}]$ 有有限正极限，因为谱有严格正的首个高度。因此分离快门处，符号校准接口及仅按高度的比较接口的平均次数分别为 $L^{-2}$ 阶和 $L^{-5/2}$ 阶。逐高度估计给出了该平均中的各项成本。终点参照补偿的时滞为 $O(L^2)$，所以在整个频带内，每次比较只需有界次数的限幅回波。对正的可计算高度，可找固定相对宽度的包络来选取同阶的 $m$。理想输出概率使用已校准的条件点击律。

### 没有单独高度标签时校准同一标记

给定同标记基准回波。它在等权量子位上写入有符号相位 $\Gamma\tau$，且在给定标记与记录后可独立制备新的基准探针。仅假定已知频带 $\gamma_1\le|\Gamma|\le T$。选固定 $b\in(0,\pi/4)$，使 $b/4$ 落在位移弧图内，取 $\tau_0=b/T$。每次以此时滞执行的回波都在弧图内。串联 $2^j$ 次，在探针上写入相位 $2^j\theta$，其中 $\theta=\Gamma\tau_0$。

对 $j=0,\ldots,J$，用新的探针测量 Pauli $X,Y$，将 $2^j\theta$ 的正余弦估计到固定精度，使角度估计在模 $2\pi$ 意义下误差至多为 $h<\pi/8$。由 $|\theta|\le b$，在零附近确定初值。在 $j>0$ 时，取与上一轮 $\theta$ 估计的 $2^j$ 倍最接近的角度提升。若上一轮误差至多为 $h/2^{j-1}$，正确提升距预测至多为 $3h$，严格近于其他提升。除以 $2^j$ 后新误差至多为 $h/2^j$。取 $2^J$ 为 $T/(\varepsilon\gamma_1)$ 阶，使有符号估计 $\widehat\Gamma$ 的绝对误差至多为 $\varepsilon\gamma_1$。当 $0<\varepsilon<1/2$ 时，符号正确且相对误差至多为 $\varepsilon$。

第 $j$ 层对每个正交分量用 $O(1+\log(1/\eta)+J-j)$ 份探针。由有界独立观测的集中界，该层的失败概率至多为 $\eta 2^{-(J-j+1)}$。求和给出对每个保留标记一致的失败概率上界 $\eta$。按相反顺序对几何成本求和，所需限幅基准回波数为
$$
N_{\rm ref}=O\!\left(\frac{T}{\varepsilon\gamma_1}[1+\log(1/\eta)]\right).
$$
校准出现不一致旗标时，可将估计模长裁剪到 $[\gamma_1,T]$。当 $T\ge2\gamma_1$ 且 $\varepsilon$ 充分小时，若连续频带校准要求一致相对精度及低于二分之一的固定失败率，至少需 $\Omega(T/(\varepsilon\gamma_1))$ 次调用。取靠近 $\gamma_1$、精度区间互不相交的两个正高度，间距为 $\varepsilon\gamma_1$ 阶。逐次替换并用单次时滞上限 $b/T$，输出总变差至多为 $O(N_{\rm ref}\varepsilon\gamma_1/T)$。

用裁剪后的 $\widehat\Gamma$ 选择有符号正交相位比较次数及两组概率表。校准成功时，相位误差至多为 $mD_s|\widehat\Gamma-\Gamma|=O(\varepsilon L)$。两组概率表之差有界，故在每个实际标记上，局部门字分布的总变差误差为 $O(\varepsilon L+\eta)$。局部投影直径为 $O(L)$，共同远端权重已校准，所以主法向误差为 $O(L^3+\varepsilon L^2+L\eta)$。取 $\eta=L^2$、$\varepsilon\to0$，则 $O(L^{-2})$ 次实际路径比较配合上述基准回波预算，可使误差达到 $o(L^2)$。该校准利用有符号基准相位，对相邻零点高度的分离量无要求。

### 已登记有限高度表上的精确校准

设有限保留频带中的不同有符号相位值已登记为 $x_1<\cdots<x_K$，其中 $K\ge2$，并给定已校准的赤道量子位测量。相同有符号值的重数项具有同一相位，可共用校准结果。若尚有两个候选 $x_a<x_b$，在等权探针上施加基准时滞 $\tau=\pi/(x_b-x_a)$。因 $(x_b-x_a)\tau=\pi$，这两个候选的输出态正交。用对应的校准基测量，删去与观测正交的那个候选。若真实值在这一对中，必删去另一个。若真实值在对外，删去哪一个都有效。重复至多 $K-1$ 次二元观测即可确定真实值。

每次选择剩余候选中最小和最大的两个。若最小正间距为 $\Delta$，剩余 $k$ 个候选时的宽度至少为 $(k-1)\Delta$。把每个基准时滞分给绝对时滞至多为 $b/T$ 的若干回波，使每段都落在弧图内。总回波数有上界
$$
O\!\left(K+\frac{T}{\Delta}\sum_{k=1}^{K-1}\frac1k\right).
$$
在最坏情形，任何用这些限幅回波的精确校准都需 $\Omega(T/\Delta)$ 次。取间距为 $\Delta$ 的一对并逐次替换，因为单次回波相位之差至多为 $b\Delta/T$。得到真实值后，有符号正交相位选择器可精确抽取条件权重。有限高度表和校准测量基是该实验的输入。前节的多尺度校准只要求频带端点与目标相对精度。

在只使用这些相位接口时，具有有限深度、有限观测结果和有限个编程时滞的控制器，无法在一整个隐藏高度区间上精确实现两组不同且固定的门字分布。对每个门字，两条路径的输出概率之差都是 $\Gamma$ 的实解析函数。沿经典记录展开，可将概率写为相位矩阵元及其共轭的有限和积，每条记录上的中间控制矩阵固定。在 $\Gamma=0$ 时，所有依赖路径的相位因子相同。若某门字的概率差在一个区间上恒取非零常数，实解析性将它延伸至 $\Gamma=0$，得到矛盾。这给出仅知连续频带时的精确性边界。

### 由首次暗结果直接抽取权重

同标记基准也可直接用于门字抽样。给定用于实际路径比较的新探针，另用基准回波在新探针上写入路径二的校准相位 $\Gamma d_s$。所选快门满足 $D_s=|d_s|\asymp L^3$。给定保留标记后，每次试验用满足上述响应的新鲜制备。随机选取相干调用次数，可使全频带的基准暗概率都有固定正下界。

具体而言，从 $1,\ldots,M$ 均匀抽取 $m$，其中 $M=\lceil4\pi/(\gamma_1D_s)\rceil$。相干调用 $m$ 次后测量暗端口。基准暗概率为
$$
q(\Gamma)=\frac1M\sum_{m=1}^M\sin^2(m\Gamma d_s/2)
=\frac12-\frac12\operatorname{Re}\frac1M\sum_{m=1}^M e^{im\Gamma d_s}.
$$
当 $0<|x|=|\Gamma d_s|\le\pi$ 时，几何和除以 $M$ 后的模至多为 $1/(M|\sin(x/2)|)\le\pi/(M|x|)\le1/4$。充分小的 $L$ 下，$T=O(L^{-2})$ 的频带位于此范围，故 $q(\Gamma)\ge3/8$。每次试验先公平选择实际或基准探针，再独立抽取调用次数。若测得亮结果则继续。首次暗结果来自实际探针的概率在路径三为零，在路径二为 $1/2$，因为后者在每个标记条件下两臂暗概率相同。每次试验的条件终止概率至少为 $3/16$。

以私有概率 $\lambda=K_0 L$ 启动此循环，$K_0$ 为足够大的固定数。循环未启动或首次暗结果来自基准时，按 $\boldsymbol w_3$ 抽取门字。若首次暗结果来自实际探针，则按 $\boldsymbol w_3+2(\boldsymbol w_2-\boldsymbol w_3)/\lambda$ 抽取。由权重的正余量及 $O(L)$ 的分离，第二组权重非负且和为一。两条路径使用第二组权重的概率分别为 $\lambda/2$ 和零，所以在每个有符号标记条件下都精确得到指定分布。整个频带内，以 $d_s$ 为时滞的基准调用均落在弧图内。启动后的循环次数有几何尾，因此每个输出门字的实际比较次数及基准调用次数的期望均为 $O(\lambda M)=O(L^{-2})$。循环几乎必然终止。

若要求有限最坏次数，把活跃循环截断在 $k$ 次试验，超时时用 $\boldsymbol w_3$。路径三的门字律保持不变。路径二与目标门字律之差为 $(1-q(\Gamma))^k(\boldsymbol w_3-\boldsymbol w_2)$。由 $O(L)$ 的局部轨道直径和一致为正的主特征值间隙，主法向至多改变 $O(L^2(13/16)^k)$。最坏次数至多为 $kM$，期望仍为 $O(L^{-2})$。此控制始终使用二元观测和已校准的共同路径二基准。

暗端概率也可以依赖历史。固定有符号标记，在任何尚未终止的历史下，令 $a_i,r_i$ 分别为路径 $i$ 上实际探针与基准探针的暗端概率，已对新抽取的调用次数取平均。假设两条路径均有 $r_i\ge q_0>0$，并有 $a_3\le\varepsilon$、$|a_2-r_2|\le\varepsilon$。这些界须对每个尚未终止的历史成立。每次试验的条件终止概率至少为 $q_0/2$，故启动后试验次数的期望至多为 $2/q_0$。记首次暗端来自实际探针的概率为 $p_i$，则 $p_3\le\varepsilon/q_0$。在路径二，实际探针和基准探针获胜概率之差，是把条件差 $(a_2-r_2)/2$ 按到达各次试验和历史的概率加权求和，因此 $|p_2-1/2|\le\varepsilon/(2q_0)$。使用原先两列概率表，局部门字律误差为 $O(L\varepsilon/q_0)$，主法向误差为 $O(L^2\varepsilon/q_0)$。所以即使基准响应随历史变化，只要路径二的逐历史暗端概率相等、路径三的实际暗端概率为零，仍可精确抽样。固定正的 $q_0$ 时，$o(1)$ 的匹配误差足以达到 $o(L^2)$ 的主法向误差。两探针的匹配必须在给定先前亮端结果后仍成立。

在残余时延模型中，基准探针仍取理想响应。设每个尚未终止的历史中，长度为 $m$ 的实际探针获得的额外相位绝对值至多为 $m\gamma\ell$，其中 $\ell$ 是按时钟单位计的单次残余时滞。令 $\alpha=\ell/D_s$。函数 $u\mapsto\sin^2(u/2)$ 的 Lipschitz 常数为 $1/2$，其值也至多为 $u^2/4$。因 $m\le M=O(1/D_s)$，路径二的暗端概率匹配误差为 $O(\min(1,\alpha\gamma))$，路径三的误暗端概率为 $O(\min(1,\alpha^2\gamma^2))$。在上述相位界内，允许残余项依赖历史。两条路径均保留原期望查询阶。若要在频带上一致达到 $o(L^2)$ 的主法向误差，只需 $\alpha T=o(1)$。

带符号泊松频带上的条件主法向平均误差只要求 $\alpha=o(1)$。频带至少保留首个高度的质量，所以充分大的 $h$ 下，尾界 $\Pr_T(\gamma>h)=O(\log(h)/h)$ 对 $T\ge\gamma_1$ 一致成立。若 $0<\alpha<1/2$，分别以 $\alpha\,dh$ 与 $2\alpha^2h\,dh$ 将此界积分至 $1/\alpha$。所得路径二和路径三的额外误差分别为 $O(L^2\alpha[1+\log^2(1/\alpha)])$ 与 $O(L^2\alpha[1+\log(1/\alpha)])$。这些界之外仍计入校准制备本身的误差。 [残余时滞与泊松尾界](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

对于按经典记录决定是否调用查询的协议，最低保留高度处有匹配的平均次数下界。先给整个协议（包括共同操作）设有限执行长度并保留超时记录。在第 $j$ 个混合协议中，前 $j$ 次实际比较采用路径三，其余采用路径二。比较相邻混合协议时，直到是否执行第 $j$ 次比较的决策为止，两者共享路径三的前缀。该步的迹距离变化至多为 $\gamma D_{\max}$ 的常数倍乘以路径三上执行该查询的概率。先前的经典记录为块对角，未调用的记录不贡献差。求和得到输出总变差上界 $O(\gamma D_{\max}\mathbb E_3 Q)$，其中 $Q$ 是实际比较次数。对几乎必然终止的协议扩大截断，可得到同一界。在 $\gamma=\gamma_1$ 时，所需的 $\Omega(L)$ 分离给出 $\mathbb E_3 Q=\Omega(L^{-2})$。泊松平均因首个高度有正质量而保留此下界。精确协议达到该平均次数阶，其比较深度允许无上界。

## 新鲜法向副本与带成功旗标的谱读出 {#ou-actual-balanced-heralded-marked-copies}

`MODEL / ARGUED` 两条校准路径的最后接点法向夹角为 $\delta$，前缀时滞为 $d$，记 $D=|d|$。每次试验消耗 $k\ge1$ 份待测法向副本，两个程序态的重叠为 $c=\cos^k\delta$。公共处理器由设定相位的同一个有符号标记 $\Gamma$ 驱动，输出成功或失败旗标。成功时，它对任意比较信号精确执行 $U_3=I$ 或 $U_2=\operatorname{diag}(1,e^{i\Gamma d})$。给定标记后，两条路径和所有信号输入的成功概率相同。暗事件要求先成功，再在比较信号及未参与处理的辅助系统上通过一个在路径三上概率为零的检测。失败试验同样计入成本。该模型给定校准后的联合处理及同标记驱动。

记 $\varepsilon=\sqrt{1-c^2}$ 与 $x=|\sin(\Gamma d/2)|$。每个标记的最优暗事件概率满足
$$
\frac14\min(x^2,\varepsilon^2)\le p_{\mathrm{dark}}^*(\Gamma)\le\min(x^2,\varepsilon^2).
$$
成功时，相对酉算子两个谱点的连线给出两个输出的重叠模下界 $\sqrt{1-x^2}$，也适用于与辅助系统纠缠的输入。故拒绝基准输出的测量在另一路径上的条件概率至多为 $x^2$。另一方面，固定标记及其余输入后，整个暗事件也是程序态上的测量效应。该效应在基准程序态上的概率为零，所以在另一个程序态上的概率至多为 $1-c^2=\varepsilon^2$。

为构造下界，把相对算子的两个谱点乘同一标量后居中为 $e^{\pm i\theta}$，其中 $0\le\theta\le\pi/2$ 且 $\sin\theta=x$。利用带成功旗标的等距映射条件，选取相同成功环境射线，并用环境重叠中的相位实现谱点居中。取
$$
s=\frac{1-c^2}{2(1-c\cos\theta)}.
$$
对居中后的相对算子 $V$，有 $\|cI-sV\|=1-s$，所以该成功率可实现。用等权比较信号和基准暗投影达到成功条件下的暗概率 $x^2$。由 $1-c\cos\theta\le\varepsilon^2+x^2$，有 $sx^2\ge\varepsilon^2x^2/[2(\varepsilon^2+x^2)]$。当 $x=0$ 时暗概率为零，可直接应用公共恒等通道。 [旗标反射的等距映射条件](#ou-actual-balanced-native-reflector)

对权重正比于 $(1/4+\gamma^2)^{-1}$ 的完整有符号临界线频谱，设 $H=\varepsilon/D\to\infty$。每次计费试验的最优暗概率为
$$
\Theta\!\left(D\varepsilon\log(\varepsilon/D)\right).
$$
上界在 $|\Gamma|=H$ 处分割。内带由 $O(D^2\mathbb E[\Gamma^2;|\Gamma|\le H])$ 控制，外带由 $O(\varepsilon^2\Pr(|\Gamma|>H))$ 控制。零点计数分别给出截断二阶矩 $O(H\log H)$ 和尾概率 $O(\log H/H)$。下界取带 $H/2\le |\Gamma|\le H$，由 Riemann–von Mangoldt 计数及泊松权重，其概率阶为 $\log H/H$。带内 $|\Gamma d|/2$ 介于 $\varepsilon/4$ 和 $\varepsilon/2$，逐点下界为 $\Theta(\varepsilon^2)$。只在该带编程且计费所有采样即可达到下界。成功率可随标记变化，计算使用的是条件化前的原谱律。

在已知标记的程序模型中，逐点最优值为 $x^2s_*$。记 $q_0=\sqrt{1-x^2}$，则
$$
s_*=\begin{cases}1-cx,&c(q_0+x)\le1,\\
(1-c^2)/(2(1-cq_0)),&c(q_0+x)>1.
\end{cases}
$$
成功旗标的收缩条件要使两个居中特征值乘以模至多为 $s$ 的同一复数后，到 $c$ 的最大距离最小。非负实乘子在半径 $\min(s,cq_0)$ 达到最小值。若 $s$ 达到 $cq_0$，最小距离为 $cx$。否则将收缩不等式平方便得第二支。平衡输入达到条件暗端因子 $x^2$。

若 $\varepsilon\to0$ 且 $H=\varepsilon/D\to\infty$，全谱计费暗端概率渐近于 $D\varepsilon\log H/(8Z)$。截断在 $T/H\to\tau\in(0,\infty)$ 时，除以 $D\varepsilon\log H$ 后的常数为 $\arctan(\tau/2)/(4\pi Z)$。固定 $y=\gamma/H>0$，使用第二支，并在正的紧区间上一致有 $x^2s_*/\varepsilon^2\to y^2/(4+y^2)$。在这些区间上，重标后的纵坐标律乘以 $H/\log H$ 收敛到 $dy/(2\pi Z y^2)$。截断二阶矩和尾界使积分区间扩大时，两端贡献消失。对 $1/(4+y^2)$ 作积分得到两个常数。试验前条件化也有同一首项，因为保留的质量趋于一。

若只使用这些单侧暗事件，任一固定错误目标所需的独立计费试验数为 $\Theta(1/[D\varepsilon\log(\varepsilon/D)])$。对实际平衡路径，$\delta=\Theta(L^2)$、$D=\Theta(L^3)$。当 $k$ 固定时，试验数为 $\Theta(L^{-5}/\log(1/L))$，实现下界的频带高度为 $\Theta(L^{-1})$。这个次数计入每次使用的新鲜法向程序及旗标失败。 [截断频谱矩](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

总法向副本数作预算时，每次一份达到这个暗事件模型的最优阶。由 $1-\cos^{2k}\delta\le k\sin^2\delta$，$k$ 份副本的逐点上界至多为 $k\min(x^2,\sin^2\delta)$。一份副本的逐点下界在四倍常数内达到这个每副本的成本界。若在新标记抽取之前按历史记录选择本次副本数，对计费试验求和仍得同一上界。因此最优总副本数的阶为 $\Theta(L^{-5}/\log(1/L))$。

若每次失败均须精确恢复比较信号，逐标记最优暗概率为 $(1-c)x^2$。$x\ne0$ 时相对相位门为非标量，恢复失败的内积恒等式给出成功率至多 $1-c$。对两个程序做无歧义判别，成功后在等权信号上施加校准相位，即达到上界。$x=0$ 时暗概率为零。在完整有符号泊松谱下，计费暗概率为 $(1-c)(1-F(D))/2=\Theta((1-c)D\log(1/D))$，其中 $F$ 是谱律的特征函数。对平衡路径，最优总法向副本数为 $\Theta(L^{-7}/\log(1/L))$。由 $1-\cos^k\delta\le k(1-\cos\delta)$ 得每副本下界，一次一份达到该界。每个非平凡标记上的精确成功支路均在环境中留下正交的路径记录。 [失败恢复条件](#ou-actual-balanced-native-reflector) · [泊松谱的小滞后渐近](appendix-g-calibrated-path-noise.md#ou-actual-balanced-prefix-clock)

### 隐藏标记下的一次正向回波精确编程

保留两个已经校准、内积为 $c\in(0,1)$ 的纯程序态，可编码 $k$ 份新鲜法向副本或正则快门原始端点副本。令 $z=e^{i\Gamma d}$、$D(z)=\operatorname{diag}(1,z)$。处理器只通过一次正向调用同标记基准回波 $D(z)$ 访问 $z$。其他控制均与标记无关。成功时须按程序在任意比较信号上实现 $I$ 或 $D(z)$。在每个标记处，成功概率对两条路径及所有信号输入相同。若许诺集合包含至少三个不同的 $z$ 值，则每个许诺值上的最优成功概率均为 $1-c$。此结论涵盖连续相位弧及包含三个不同相位的保留有限频带。 [已配准的同标记回波](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

为证上界，膨胀共同电路并取等距映射中携带成功旗标的部分。延迟读出，并在空闲分支对 $|0\rangle$ 调用回波，便可把成功映射的每项写成关于 $z$ 的至多一次的环境向量多项式。对程序二，成功通道等于目标酉通道乘以成功概率，故信号的两个非对角项为零，且对角项满足 $S_{11}(z)=zS_{00}(z)$。这些向量多项式恒等式的次数至多为二，因此三个不同的值便使恒等式扩展至整个圆周。特别地，$S_{00}$ 为常量，故路径二的成功概率为常量。对程序三，同理非对角项为零且两对角项相等。其成功概率为至多一次的实三角多项式。在三个不同相位与路径二的常量相等，迫使整个多项式为该常量。

因此，在形式槽 $D(z)$ 中令 $z=-1$ 时，电路仍给出相同成功率的两种精确操作。对输入 $|+\rangle$，两种成功信号正交。整个等距映射的成功分支之间内积为零。两个输入的内积 $c$ 等于失败分支的内积，而这两分支的范数均为 $\sqrt{1-s}$，故 $s\le1-c$。证明使用形式槽到整个圆周的数学延拓。物理弧图只需提供许诺相位。等号可由无歧义区分两程序态达到，两条路径的成功率均为 $1-c$。确定为路径二时使信号通过回波。确定为路径三时让信号闲置，用 $|0\rangle$ 通过回波。失败时程序尚未与信号交互。接受的仪器保留确定的路径记录。

对平衡信号测暗端口给出最优计费暗端概率 $(1-c)\sin^2(\Gamma d/2)$。对两个特征值的弦作界，可知任意输入及单侧暗端测试均满足同一上界，包括带未触及的辅助系统时。对带符号泊松频带 $|\Gamma|\le\Lambda/|d|$，在回波弧图内取充分小的固定 $\Lambda>0$，由截断二阶矩得计费暗端概率为 $(1-c)|d|\log(1/|d|)$ 阶。在平衡快门处，固定 $k$ 给出 $1-c=\Theta(L^4)$ 及 $|d|=\Theta(L^3)$，以固定错误率检出暗端需要 $\Theta(L^{-7}/\log(1/L))$ 次计费试验。由 $1-\cos^k\delta\le k(1-\cos\delta)$，每次用一份副本即达到总副本数的最优阶。

### 有限次正向回波

若对同一次槽最多正向调用 $r$ 次，向量多项式的次数至多为 $r$。当许诺相位至少有 $2r+1$ 个不同值，精确接受操作的恒等式扩展至圆周，且在 $z=e^{ix}$ 处，两条路径的成功概率均为同一函数 $s(x)$。路径二的成功环境多项式次数至多为 $r-1$，故 $s(x)$ 的三角次数至多为 $r-1$。因此 $s(\pi)\le1-c$。特别地，若成功概率在许诺集合上为常量，其最优值仍为 $1-c$。

若 $r\ge2$，零相位附近还有定量限制。在整个信号空间上，交叉内积恒等式给出 $cI=h(x)D(e^{ix})+K(x)$，且 $\|K(x)\|\le1-s(x)$。用两个对角项给 $\|K(x)\|$ 作下界，至少是 $c$ 和 $ce^{-ix}$ 的距离的一半，即 $c|\sin(x/2)|$。令 $f(x)=1-s(x)$，将其与 $f(-x)$ 平均。所得偶三角多项式次数至多为 $r-1$，值在 $[0,1]$ 内，且不小于 $c|\sin(x/2)|$。Bernstein 不等式给出二阶导数绝对值至多为 $(r-1)^2$。取 $t=c/[\pi(r-1)^2]$，结合下界 $ct/\pi$ 和上界 $f(0)+(r-1)^2t^2/2$，得 $1-s(0)\ge c^2/[2\pi^2(r-1)^2]$。此界约束允许成功旗标重加权谱标记的有限深度契约。

### 达到小相位成功率阶

令 $\ell_2,\ell_3$ 为两个校准程序向量在其张成空间中的对偶线性泛函。取次数至多为 $r-1$ 的多项式 $a(z)$。对信号分量 $0,1$，分别指定成功行 $a(z)(\ell_3+\ell_2)$ 和 $a(z)(\ell_3+z\ell_2)$。各行使两个程序在成功时都产生同一标量 $a(z)$，并在信号上给出所需相位。由输入 Gram 矩阵的逆得，第二行的平方范数为
$$
|a(z)|^2\frac{2(1-c\cos x)}{1-c^2}
=|a(z)|^2\left(\frac{2}{1+c}+\frac{c|1-z|^2}{1-c^2}\right),\qquad z=e^{ix}.
$$
第一行的平方范数为 $2|a(z)|^2/(1+c)$，至多等于第二行。若两个范数都至多为一，可各加一列使其在圆周上的范数为一。该列的模平方是由一减去行平方范数所得的非负三角多项式。标量 Fejér–Riesz 分解给出次数至多为 $r$ 的多项式列。

实现时把所得行写成 $w(z)=\sum_{j=0}^d w_j z^j$。范数恒定给出 $w_0w_d^\dagger=0$。若 $d>0$，令 $P$ 为到 $w_d^\dagger$ 张成空间的投影，再将行右乘 $I-P+z^{-1}P$。最低负次项和最高正次项均消失，次数减一。反复操作可将该行写成常量单位行乘上至多 $r$ 个因子 $I-P+zP$。每个因子使用一次正向回波。用清洁量子位计算是否在固定投影内，在该位施加回波，再反计算投影信息。信号标签相干控制固定投影及最后的常量酉操作。两个信号标签用同一个成功投影，读取选定行的输出坐标。信号在成功时保持相干，旗标可重加权标记。失败分支可能扰动信号。

对两次调用且 $c>1/3$，取 $a(z)=\sqrt{c(1-c)/(1+c)}(1+z)$。因为 $(1-cu)(1+u)$ 在 $-1\le u\le1$ 上的最大值为 $(1+c)^2/(4c)$，在 $u=(1-c)/(2c)$ 处达到，所以行范数至多为一。由此 $s(0)=4c(1-c)/(1+c)>1-c$，且在零的某个邻域内仍严格提高。

对一般 $r\ge2$，令 $q_r(z)=r^{-1}\sum_{j=0}^{r-1}z^j$、$a(z)=Aq_r(z)$，其中 $A^{-2}=2/(1+c)+4c/[r^2(1-c^2)]$。由 $|q_r(z)|\le1$ 和 $|(1-z)q_r(z)|\le2/r$ 得行是收缩的。在 $|x|\le1/r$ 内，$q_r(e^{ix})$ 的实部至少为 $\cos 1$，故 $s(x)=\Theta(\min(1,r^2(1-c)))$ 一致成立。这个阶是最优的。为证上界，对输入 $|+\rangle$ 只在成功时计暗端。程序三发生该事件的概率为零，故由效应的正性知程序二发生该事件的概率至多为 $1-c^2$。因此在整个解析延拓圆周上 $s(x)\sin^2(x/2)\le1-c^2$。设 $S=\max_x s(x)$，由 Bernstein 一阶导数界得 $|s'|\le(r-1)S$。在最大点的 $1/[2(r-1)]$ 邻域中，可以选一个至零的圆周距离至少为 $1/[2(r-1)]$ 的点，且该点有 $s\ge S/2$。代入即得 $S=O(\min(1,r^2(1-c)))$。当 $r=1$ 时，一次回波公式给出相同的阶。

### 路径相干性与代数控制

若给定相干路径寄存器，可进一步要求成功处理保留预定相对相位的非对角块。此时两个程序的成功环境必须相同。在相同的三相位许诺下，一次正向调用的常值成功率上界变为 $(1-c)/2$。在 $z=-1$ 时，交叉内积恒等式是 $cI=sD(-1)+K$，且 $\|K\|=c+s\le1-s$。上面的两条成功行取常量 $a(z)=\sqrt{(1-c)/2}$，便用一次正向调用达到此界。多次调用的多项式构造也使用共同的成功环境。

更一般地，对 $r$ 次正向调用，保持路径相干性的成功率函数恰为次数至多为 $r-1$ 且满足下式的非负三角多项式
$$
s(x)\le\frac{1-c^2}{2(1-c\cos x)}.
$$
必要性由成功环境相同的交叉内积恒等式及范数界 $|c-se^{ix}|\le1-s$ 得出。充分性可取 $s$ 的 Fejér–Riesz 因子 $a$，再实现上面的两条成功行。特别地，两次调用在零相位的路径相干最优成功率，当 $c\le1/3$ 时为 $(1+c)/2$，当 $c\ge1/3$ 时为 $4c(1-c)/(1+c)$。将 $s$ 与反相位的值平均使其为偶函数。它对 $u=\cos x$ 是仿射的，由 $S=s(0)$ 及 $s(\pi)\ge0$ 决定。固定 $S$，取 $s(\pi)=0$ 可使各点的值最小，得到 $S(1+u)/2$。再用 $(1-cu)(1+u)$ 的最大值求上述界允许的最大 $S$。

固定计算标架中的精确综合还有算术限制。取两个程序为 $|0\rangle$ 和 $c|0\rangle+\sqrt{1-c^2}|1\rangle$，设固定门、旗标和辅助态的振幅在此标架中均为代数数，并保留 $2r+1$ 个不同相位的许诺。若在某个许诺相位的成功率为正，该多项式就非零。可选代数单位相位 $z_0\ne1$ 使其成功率为正，具有有理坐标的单位相位已构成稠密集。固定 $z_0$ 后，接受映射作为程序的线性函数具有代数系数。取信号的 $11$ 项减去 $z_0$ 乘以 $00$ 项的环境向量，记为程序的线性函数 $E$。它满足 $E(|0\rangle)\ne0$，且 $E(c|0\rangle+\sqrt{1-c^2}|1\rangle)=0$。在 $E(|0\rangle)$ 的任一非零坐标上，可将 $c/\sqrt{1-c^2}$ 写成两个代数数的比。因此在此标架中，这类控制实现精确正成功率要求 $c$ 为代数数。结论使用指定的程序对编码，涵盖采用代数辅助制备与读出的字面双侧门字控制。

### 带符号泊松律下的计费暗端概率

记 $e=1-c$、$R=\min(r,e^{-1/2})$。令 $D=|d|$，假设 $DR\to0$，并以弧图内充分小的固定正常数 $\Lambda$ 保留 $|\Gamma|\le\Lambda/D$。在此频带要求同一精确接受操作契约。当 $r\le e^{-1/2}$ 时，假设频带至少有 $2r+1$ 个不同相位以使用多项式界。每次新鲜试验的最优计费暗端概率为
$$
\Theta\bigl(eDR\log(1/(DR))\bigr).
$$
由 $s(x)\le C\min(1,r^2e)$ 及 $s(x)\sin^2(x/2)\le1-c^2$，得逐点上界 $C'e\min(1,R^2D^2\Gamma^2)$。在 $|\Gamma|=1/(DR)$ 截断，利用泊松尾界和截断二阶矩即得所述上界。为证下界，取 $r_0=\lfloor R\rfloor\ge1$ 次调用及上述多项式构造，在 $r_0=1$ 时取一次回波最优方案。在 $1/(Dr_0)$ 的两个固定正倍数间可选子带，落在弧图及成功窗口内。该子带的成功率至少为 $r_0^2e$ 的正常数倍，成功后的暗端概率为 $r_0^{-2}$ 阶。子带质量为 $Dr_0\log(1/(Dr_0))$ 阶。因此在平衡支，固定程序副本数给出 $e=\Theta(L^4)$ 和 $D=\Theta(L^3)$，达到已知标记时的暗端概率阶所需的回波深度为 $r\asymp e^{-1/2}$。

在平衡支的相关深度上，不同相位数的条件成立。按重数计的零点数为 $T\log T$ 阶，而单位区间的计数把 $T$ 以下各高度的重数界在 $O(\log T)$。故不同的正高度有 $\Omega(T)$ 个。它们在所选弧图内给出不同相位。当 $T=\Theta(L^{-3})$、$r=O(L^{-2})$ 时，已有多于 $2r+1$ 个不同相位。
