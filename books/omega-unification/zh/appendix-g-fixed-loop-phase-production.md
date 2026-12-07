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
