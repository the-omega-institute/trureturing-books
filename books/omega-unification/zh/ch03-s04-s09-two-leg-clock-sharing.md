# 两段门路径上的共用与切换

<a id="jump-clock-switch-two-legs"></a>

保留同一谱探针，改变两段钟率的选取规则。首个素数处的响应于是也可能取决于两段钟率的耦合方式。

<a id="clock-first-prime-spliced-tail"></a>

**把一拍分成两半，中途重新抽取路径，会怎样改变素数谱？** `MODEL` 两半的主钟时长各为 $t/2$。在整条路径上保持同一个零点频率 $\Gamma$，独立于钟率。若两半共用速率 $X$，总相位为 $\Gamma tX$。若在中途独立重抽，两半的速率为同分布的 $X_1,X_2$，总相位为 $\Gamma tS$，其中 $S=(X_1+X_2)/2$。例如可把两段设为从同一接点出发再返回的恒速闭路，当 $X_i>0$ 时，类时闭路的速度大小取 $c\sqrt{1-X_i^2}$，每段的长度随抽得的速率调节。$X_i=0$ 表示速度趋于 $c$ 时零钟率的理想极限。相同的主钟时长和重逢事件允许这两种协议，二者的平均走钟时间相同。以下 $Y$ 采用宽度一、未归一化的配对零点全谱单位。令 $F(y)=\Pr(1-X\le y)\sim C y^\alpha$，其中 $C>0,\alpha>0$。

`ARGUED` 全程平均速率距一小于等于 $y$，要求两个钟率的亏损之和至多为 $2y$。记 $D=1-X$，对 $s>0$ 和 $0\le v\le1$，在 $D\le s$ 条件下，$D/s$ 的分布函数 $F(sv)/F(s)$ 趋于 $v^\alpha$。由于分布函数单调且极限连续，这一收敛在单位区间上一致。对第一半的亏损积分第二半通过阈值的概率，再取 $s=2y$，得
$$
\Pr(1-S\le y)\sim C^2(2y)^{2\alpha}\int_0^1(1-v)^\alpha\,d(v^\alpha).
$$
积分为 $\Gamma(\alpha+1)^2/\Gamma(2\alpha+1)$，此处 $\Gamma(\cdot)$ 表示伽马函数。由[最快钟占比与首个素数项的关系](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-first-prime-tail)，两种制备的素数项起始幂分别为 $\alpha+1$ 和 $2\alpha+1$。若 $0<\alpha<1$，两项都可在光滑余项 $O(u^3)$ 之前，用四个主钟延迟的实测均值读出。

取[圆弧参数均匀的制备](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-arc-mixture-moments)，$F(y)=\sqrt{y/(2-y)}$。独立重抽后有 $\Pr(1-S\le y)\sim\pi y/4$。在 $L=\log2$ 之后令 $u=t-L\downarrow0$，以 $J=L/\sqrt2$ 为单位，四点差 $K(u)/J$ 的首项在共用路径时为 $2u^{3/2}/(3\sqrt{2L})$，在中途重抽时为 $\pi u^2/(8L)$。这个比较把路径拼接所用的抽样规则落实为可测的幂次。

<a id="jump-native-two-gate-clock-coupling"></a>

**大壮门走两步与其等价门走一步，可以测出中途是否换了钟吗？** `MODEL` 在 §38.18 中，取 $G=H_{+++,+--}$（编码 $210$）和 $D=H_{---,-++}$（编码 $143$）。由 $u_\alpha^2=-u_{-\alpha}$，左右两个负号抵消，所以 $G^2=D$ 对每个输入旋子成立。把主钟时长 $t$ 分给单门，双门各用 $t/2$，另设只累积相位的被动钟，并在两步共用一个独立抽取的零点频率。单门速率为 $X$，双门为 $X_1,X_2$，三者边缘分布相同。令 $S=(X_1+X_2)/2$，$L=\log2$，$J=L/\sqrt2$。[原生门的路径比较](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates)

`ARGUED` 对 $L<t<\log3$，从均值中扣除光滑背景后，素数 $2$ 的贡献为 $J\mathbb E f(X)$ 或 $J\mathbb E f(S)$，其中 $f(x)=\sinh((tx-L)_+)$。凸性给出 $\mathbb E f(S)\le\mathbb E f(X)$。对固定 $t$，等号当且仅当几乎每次都满足 $X_1=X_2$ 或 $\max(X_1,X_2)\le L/t$。只要一个速率越过阈值且两者不同，两点间就含一段严格凸区间。这给出了钟的相关性在这个延迟上可见的条件。

`CERT` 让两个边缘都以相等概率取 $3/5,4/5$，记错配率为 $r=\Pr(X_1\ne X_2)$。在 $t_*=5L/4$，单门均值的斜率向上跳 $2J/5$。只有两半都取 $4/5$ 才能在同一处触及素数，其概率为 $(1-r)/2$。因此两步均值的跃高是 $2J(1-r)/5$。共用一个钟、独立重抽、每次交换快慢钟分别给出 $2J/5,J/5,0$。在 $t_*-\delta,t_*,t_*+\delta$ 测三个全谱均值，取 $\delta=0.005$。最近的其他跃点距中心超过 $0.12$，代入全谱函数 $Y$ 的所有累计延迟落在 $[0.5,1]$。用[三点窗的光滑曲率界](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-parity)，若每个均值的绝对误差至多 $10^{-5}$，跃高估计的误差至多 $4\delta+4\cdot10^{-5}/\delta=0.028$，三种制备的误差区间互不相交。

<a id="jump-native-clock-jitter-flat-window"></a>

**主钟的延迟零位有偏差时，还能分辨两腿怎样换钟吗？** `MODEL` 在[大壮双门的三种钟率配对](#jump-native-two-gate-clock-coupling)中，斜率跃点应在 $t_*=5\log2/4$，以 $A$ 记跃高。实际中心为 $t_c=t_*+\eta$，同一组内四个设定共用未知偏差 $|\eta|\le\delta$。令 $G$ 为未归一化全谱均值，形成
$$
B=\frac{G(t_c+2\delta)+G(t_c-2\delta)-G(t_c+\delta)-G(t_c-\delta)}{\delta}.
$$

`ARGUED` 对曲率中距离中心为 $v$ 的贡献，该组合的权为 $[(2\delta-|v|)_+-(\delta-|v|)_+]/\delta$。在 $|v|\le\delta$ 上权重恒为一，随后线性下降至零，整窗面积为 $3\delta$。所以孤立跃点在整个允许偏差范围内都贡献恰好 $A$。若各设定用同一偏差分布抽样，偏差与钟群独立且支在该区间，每个偏差下的估计仍可按该分布取平均。对无约束的四个独立设定误差，应重新计算误差界。

取 $\delta=0.003$，允许的偏差与半宽一样大。这个扩大了的窗口只包含原跃点，代入 $Y$ 的累计延迟都在 $[0.5,1]$，光滑曲率绝对值至多四。四个原始均值各有误差至多 $\epsilon=10^{-6}$ 时，$|B-A|\le12\delta+4\epsilon/\delta<0.038$。共用、独立重抽、必定换钟的相邻跃高差为 $(\log2)/(5\sqrt2)>0.098$，故即使零位偏差未知，三个误差区间仍互不相交。

<a id="jump-clock-two-leg-quantile-band"></a>

**只知道两腿各自的钟率分布，素数 $2$ 的响应能在多大范围内变化？** `MODEL` 沿用[单门与两步门的钟率实验](#jump-native-two-gate-clock-coupling)，两腿等时，共用一个独立零点。记共同边缘分布的分位数为 $q(v)$，$0<v<1$。取 $L=\log2<t<\log3$，令 $f(x)=\sinh((tx-L)_+)$。扣除光滑背景后，双门素数项除以 $J=L/\sqrt2$ 为 $\mathbb E f((X_1+X_2)/2)$。其锐下界与锐上界分别为
$$
\int_0^1 f\!\left(\frac{q(v)+q(1-v)}2\right)dv,\qquad
\int_0^1 f(q(v))\,dv .
$$

`ARGUED` 对 $a\le b,\ c\le d$，凸函数的增量随起点单调，故 $f((a+c)/2)+f((b+d)/2)\ge f((a+d)/2)+f((b+c)/2)$。在等权的有限分位数格上，同行列边缘的配对矩阵是置换配对的凸组合。逐次交换，同序配对给出最大值，反序配对给出最小值。用阶梯函数逼近分位数并取极限；$f$ 在此区间上为利普希茨函数，故结论也包括有原子的边缘分布。两端各由一个固定配对方式在所有延迟同时达到。固定延迟时，按概率混合这两种配对便给出中间的所有数值。

按单位半球面积选路且采用饱和的三事件钟率时，$X$ 在 $[0,1]$ 均匀。反序配对使有效速率恒为 $1/2$，在整个首个素数窗口内响应为零。同序配对的响应为 $[\cosh(t-L)-1]/t$。若两腿独立，有效速率在 $s\ge1/2$ 处的密度为 $4(1-s)$。从 $s=L/t$ 积至一，响应为 $4[\sinh(t-L)-(t-L)]/t^2$。此处三个数都采用同一素数项单位 $J$。[三种圆弧制备](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-arc-mixture-moments)

<a id="ou-zero-difference-two-clock-steps"></a>

**素数平方附近的两段标定。** `MODEL` 由经典 RH [@thm-ou-ch03-imported-rh] 取临界线上的全部带符号纵标 $|\gamma|\le T$，其中 $T\ge4096$，计入重数与截高端点。置 $r=1/64$，按 $3r\operatorname{sinc}^4(r\gamma)$ 加权并归一化，$\operatorname{sinc} x=\sin x/x$ 在零处取一。记偶分布为 $\mu_T$。两次独立抽样的完整差分律 $D_T$ 包含重合抽样，由偶性得 $D_T=\mu_T*\mu_T$。[§3.2 的差分与对角项](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

在固定 Hopf 标架中，直路把 $e_3$ 绕 $e_2$ 转四分之一圈到 $e_1$，折路再绕 $e_3$ 反转四分之一圈到 $-e_2$。两条终端方向的 $e_3$ 投影均为零。另行标定两路总时长为一，折路两腿各占一半。令直路抽一次实线位移 $D_T$，折路每腿独立抽取 $\mu_T$，则两路的完整终端位移律相同。

令 $Y_T(c)$ 为上述权重乘 $\cos(c\gamma)$ 的未归一化和，$\Phi_T(c)=[Y_T(c)/Y_T(0)]^2$ 为 $D_T$ 的特征函数。四重均匀卷积在对数频率上给出支撑于 $[-4r,4r]$ 的样条核。在 $I=[\log4-5r/2,\log4-3r/2]$ 内，显式公式的素数幂项只遇到 $4$。`NUM` 控制光滑项与截高尾项后，$Y_T$ 在左端大于 $0.05364$、右端小于 $-0.07280$，在整个 $I$ 上 $Y_T'<-4.55$。因此 $Y_T$ 有一个简单零点，$\Phi_T$ 在该点恰有二阶零点。[Guinand–Weil 显式公式](lean:D5/S3/Weil/ZetaExplicit/Main.EF_lit_zetaZeroConfig) · [样条及有理尾界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7287930435)

`ARGUED` 若概率律 $\nu^{*n}=D_T$，其支撑中每个 $x$ 都使 $nx$ 落入 $D_T$ 的支撑，因此 $\nu$ 有界支撑，特征函数为整函数。零点阶数必须是 $n$ 的倍数，故 $n$ 只能取一或二。在零频率附近，卷积平方根因特征函数在零处取一而唯一，整函数恒等定理再把唯一性延伸到全部频率。半段律就是 $\mu_T$。独立性是此分类的前提。若全程共用 $X\sim D_T$，取时刻 $t$ 的位移为 $tX$，则任意分段都可相加。[实线钟律的延拓判据](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-identification)

`ARGUED` 若终端特征函数 $\Psi$ 来自任意时长的平稳独立增量钟，其每阶卷积根都存在。对根所对应的单位复数随机变量 $W$，有 $|\mathbb E W^2-(\mathbb E W)^2|\le 1-|\mathbb E W|^2$。应用于 $n$ 阶根得 $|\Psi(2c)|\ge[2|\Psi(c)|^{2/n}-1]_+^n$，令 $n$ 趋于无穷得到 $|\Psi(2c)|\ge|\Psi(c)|^4$。

`NUM` 设 $b=\log4-(196983/100000)r$。允许 $|b'-b|\le1/200000$，在联动频率 $b'/2,b'$ 处读取模值。区间界给出 $\Phi_T(b'/2)>0.02051764495$、$\Phi_T(b')<2.86175358\times10^{-9}$。取下界为 $a$、上界为 $d$，令 $\eta=2^{-23}$，有 $(a-\eta)^4>d+\eta$。所以任意平稳独立增量延拓在两处至少有一个模值与 $D_T$ 相差超过 $\eta$。等时段数的精确分类用的是完整实线律。双频检验用的是两处模值及其逐项误差预算。[双频区间与误差界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7287930435)

<a id="ou-paired-cycle-parity-rank"></a>

**从同环奇偶读出两阶段的残余秩。** `MODEL / ARGUED` 在等端点、等时、等回返迹的两腿与三腿闭路上，用同一个有向端点轴和共同回程。单位四元数的轴坐标平方分别为 $0$ 和 $1/95626$。控制器把两者的中点用作制备阈值。两段都采用宽度 $1/2$ 的完整带符号中心泊松律。由经典 RH [@thm-ou-ch03-imported-rh]，在每个带符号纵标 $\gamma$ 上质量为 $m_\gamma/[2\lambda_1(1/4+\gamma^2)]$，其中 $m_\gamma$ 是解析重数，$\lambda_1$ 是第一 Li 系数。[等时闭路和端点配准](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details) · [零点区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

把前六个正纵标依次两两配对。每对 $u,v$ 排成 $(u,v,-u,-v)$ 一环。若两纵标各自的单符号质量为 $a,b$，置 $k=ab/(a+b)$。每条顺向边放 $k(1+s)/2$，每条逆向边放 $k(1-s)/2$。两个 $u\leftrightarrow -u$ 格各放 $a-k$，两个 $\pm v$ 对角格各放 $b-k$。其余纵标各自留在对角。这样每段都保持原边缘律。将表与转置平均，各环的 $s$ 都变成零，故一次无序记录无法辨别这些制备。

把其余纵标合成第十三个标签。在 $L^2$ 中将第二段的十三个指标函数投影到第一段指标函数张成的空间，再取正交残差的 Gram 秩。零残余方向就是两段都可表示的函数，其取值在二部支撑图的每个连通分量上恒定。每个环在 $|s|<1$ 时贡献一个连通分量，在 $|s|=1$ 时贡献两个。余下的聚合标签贡献一个，故残余秩为 $9-\#\{\text{饱和环}\}$。控制器只在 $(4k)^2$ 最小的一环改变 $s$，两腿取 $1/2$，三腿取 $1$，其余环取零，因此两路的秩分别为 $9$ 和 $8$。这里的秩来自概率指标。固定记忆线下的指针实 Gram 秩与算术旋子轨道是另一项比较。[两个轨道反例](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits)

每条记录独立抽取两个阶段对，只允许同时交换两对的阶段。两对都落在同一环的有向边上时，记下环号和边方向的乘积，否则记为擦除。选定环的保留率是 $\alpha=(4k)^2$，负奇偶概率在两腿为 $3\alpha/8$、在三腿为零。完整记录的似然比只依赖选定环的奇偶及是否保留，因为该环外两律相同，环内的两种方向权重在同时交换后只留下方向乘积。等先验下，有负记录就判两腿，否则判三腿。因此 $N$ 条独立记录的最优错误率是 $\tfrac12(1-3\alpha/8)^N$。

若各环允许 $s\in\{-1,1\}\cup[-1/2,1/2]$，见过负奇偶的环判为未饱和，其余判为饱和。零点包围与 $\lambda_1<0.023096$ 给每个环的保留率下界 $(4k)^2>16/13689$。漏判任一未饱和环的概率至多为 $3(1-2/4563)^N$。$13{,}011$ 条独立记录（含擦除）足以把四种秩的误判率压到 $1\%$ 以下。这个抽样预算假定方向配准理想。若两对的交换符号各自公平、独立于所抽阶段对，而彼此的相关系数为 $r$，同环条件奇偶概率变成 $(1\pm r s^2)/2$。独立交换时 $r=0$，完整记录同律。若两种解释可各自用 $r_-,r_+$，且 $0<r_-\le r_+/4$，单环取 $s=1$ 与 $s=\sqrt{r_-/r_+}$ 也使完整记录同律而秩不同。[支撑秩、似然与有理概率界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320006128)

<a id="ou-six-ordinate-delayed-power-rank"></a>

**两档谱线功率允许多大的秩差。** `MODEL / ARGUED` 取前三个正零点纵标，分别在以 $14.134725,21.022040,25.010858$ 为中心、半径 $10^{-6}$ 的区间内。除以 $50$ 得 $a,b,c$，用 $x=(-c,-b,-a,a,b,c)$ 依序给标签从 $0$ 编号。经典 RH 给出临界线上的谱相位 [@thm-ou-ch03-imported-rh]。两段边缘都均匀，联合表 $P=(p_{ij})$ 在同时反号下不变。每次扫描保留带标签的和频线 $\sigma=x_i+x_j$ 的功率 $|z_d(\sigma)|^2$，其中 $d=0,h$、$0<h\le1$，而 $\tau_d$ 是各档内部稳定的未知时间原点。

$$
z_d(\sigma)=e^{i\tau_d\sigma}\sum_{x_i+x_j=\sigma}p_{ij}e^{idx_j}.
$$

区间保证有十九条不同的谱线，六条是对角单格，十二条是非零的转置格对，零频包含六个有序对跖格。按区间中点计算，异线间距至少为 $2898497/50000000$，实际每条线移动至多 $2/50000000$。非零转置对的两档功率为 $s^2$ 与 $s^2-4\sin^2(h(x_i-x_j)/2)p_{ij}p_{ji}$，其中 $s=p_{ij}+p_{ji}$。正弦系数为正，故可由和与积恢复无序的一对质量。对角质量由零时延功率确定。在零频线上，把第 $i$ 行和第 $i$ 列的边缘方程相加，扣去已知的对角质量与转置对的和，余下是两个对跖格的质量和。反号对称使二者平分该和。因此精确功率固定正质量格数 $E$。

在两段标签的二部支撑图上，每个连通分量给出一条指标关系，去常数后 Gram 秩为 $11-c_P$，其中 $c_P$ 是分量数。均匀边缘强制每个分量的行数与列数相等。反号固定的分量有偶数行，其余分量成对出现。秩为 $5,6,7$ 时，分量行数只能分别为六个 $1$、一个 $2$ 加四个 $1$、两个 $2$ 加两个 $1$，相应 $E$ 至多为 $6,8,10$。再用秩至多为 $\min(E-1,10)$，同一精确报告的秩差至多为二。

取两个后继置换 $u=(1,2,0,5,3,4)$、$v=(4,3,5,0,2,1)$。第一张表沿 $u,v$ 的每条箭头放 $1/12$，第二张表改用 $u,v^{-1}$。每条和频线至多有一个格子被占据，反转 $v$ 保持其和频，故任意时延的功率都相等。交替沿两套箭头走，第一张表有三个分量，第二张有一个，中心化指标的秩分别为 $8,10$。取 $\alpha=-c-b$、$\beta=a+c$。延迟档中 $z_h(\alpha)z_h(\beta)\overline{z_h(\alpha+\beta)}$ 的原点相位相消。三条线上只有和频线的第二段标签从 $a$ 改为 $-b$。两个模为 $12^{-3}$ 的乘积相差相位 $h(a+b)$，除去共同模长后的弦距 $2\sin(h(a+b)/2)>2h/3$。只需保留同一扫描内的相对相位。[四对纵标的外置相干参照](appendix-a-actual-normal-frame-dynamics.md#ou-coherent-rank-unknown-relative-clock) · [零点区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

若每个正质量格至少为 $1/40$，每道功率的确定性绝对误差至多为 $h^2/2000000$ 时，同一报告仍固定 $E$。两张相容表的功率逐道相差至多 $D=h^2/1000000$。区间给出转置对的正弦系数大于 $h^2/200$，故推回的积至多相差 $400D/h^2<(1/40)^2$，足以辨认积是否为零。对角质量、转置对的总质量与由边缘方程恢复的对跖质量也都能辨明是否为零。反过来，仅沿 $u$ 均匀分布的表与它和转置的平均表，秩为 $5,9$，逐道功率中点只需小于 $0.000165h^2$ 的误差。这给出确定性功率误差的二次尺度，锐常数仍待确定。[秩界、相位间隙与误差证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7305536927)

<a id="jump-clock-three-leg-prime-incompatible"></a>

**三段钟率边缘相同，两个延迟还能共用同一个最优配对吗？** `MODEL` 取三段时长之比为 $2:3:4$，全程沿用同一个与钟率独立的零点纵标。每段的归一化钟率为 $X_i=3/4+x_i/1024$，其中各 $x_i$ 在 $-6,-1,1,6$ 上等概率，允许任意联合分布。记 $W=2x_1+3x_2+4x_3$，有效速率为 $S=3/4+W/9216$。由[冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点写成 $1/2+i\gamma$，所以中心化的谱相位沿各段累积为 $\gamma t S$。令 $L=\log 2$、$J=L/\sqrt2$。对 $h=-8,2$，取 $q_h=3/4+h/9216$、$t_h=L/q_h$、$\lambda_h=t_h/9216$。两阈值均在 $(2/3,1)$ 内，故 $L<t_h<\log 3$，其中 $(3/2)\log 2<\log 3$ 来自 $8<9$。扣除已校准的背景后，将素数 $2$ 的响应除以 $J\lambda_h$，读数为 $R_h=\mathbb E[\sinh(\lambda_h(W-h)_+)/\lambda_h]$。[首素数项的显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-first-prime-tail)

::: {.theorem #thm-ou-three-leg-perturbed-hinge-obstruction title="两项扰动折线代价不存在共同最优配对" lean="D5/S3/Geometry/ProbabilityTransport/ThreeLegPrimeCouplingRefutation.result"}
设三个状态 $x_1,x_2,x_3$ 的边缘均为 $\{-6,-1,1,6\}$ 上的均匀分布，允许任意依赖关系，记 $W=2x_1+3x_2+4x_3$。对任意两个状态三元组上的实值代价表 $f,g$，若逐点满足
$$
(W+8)_+\le f\le(W+8)_+ + 1/100,\qquad
(W-2)_+\le g\le(W-2)_+ + 1/100,
$$
则不存在给定边缘的非负联合概率表，使 $\mathbb E f$ 与 $\mathbb E g$ 同时在所有这类表中取最小值。
:::

这个有限障碍来自三个单坐标势函数，按状态次序 $-6,-1,1,6$ 分别是 $(7,5,4,0)$、$(9,4,3,0)$、$(12,9,7,0)$。其均匀边缘平均迫使两项未经扰动的期望之和至少为 $9$。两种竞争配对在各自代价下的未经扰动期望分别为 $8$ 和 $3/4$，所以加上两项扰动之后的和仍严格小于 $9$。

`ARGUED` 对于已经标定的谱读数，记折线读数 $C_h=\mathbb E(W-h)_+$。由于 $0\le (W-h)_+\le62$ 与 $0<\lambda_h<2/9216$，双曲正弦的自变量小于一。在 $0\le u\le1$ 时由 Taylor 余项及 $\cosh(1)<2$ 得 $0\le\sinh u-u\le u^3/3$。于是对每种配对都有
$$
0\le R_h-C_h\le\frac{4\cdot62^3}{3\cdot9216^2}<\frac1{100}.
$$
同一个 Taylor 界在每个状态三元组上逐点成立，因此扰动后的代价函数符合 [@thm-ou-three-leg-perturbed-hinge-obstruction] 的假设。不存在同时使两项谱读数最小的联合配对。这个障碍依赖于相同的三个钟率边缘、固定的非等时权重及已经扣除背景的两个读数。一般边缘约束下没有凸序最小耦合的先例使用了三种不同分布。[Bernard、Jiang 与 Wang，例 3.1](https://www.math.uwaterloo.ca/~wang/papers/2014Bernard-Jiang-Wang-IME.pdf)

<a id="jump-clock-three-leg-address-spacing"></a>

**怎样分配三段时长，才能把全部钟率组合分得最开？** `MODEL` 沿用三段钟率 $3/4+x_i/1024$ 及共用的独立零点纵标。每个 $x_i$ 取 $-6,-1,1,6$ 之一，允许任意联合制备。设三段时长占比为 $a,b,c\ge0$，和为一。先比较 $ax_1+bx_2+cx_3$ 的地址。两种不同的状态若同址，最小间距就记为零。

把权重排序后同乘 $19$，记为 $A\le B\le C$。单个坐标的差集为 $D=\{0,\pm2,\pm5,\pm7,\pm12\}$，而 $D^3$ 中的每种差选择都能在三个坐标中独立实现。

::: {.theorem #thm-ou-three-clock-spacing-exclusion title="排除其他三段钟率间距最优点" lean="D5/S3/Geometry/ProbabilityTransport/ThreeClockSpacing.result"}
若 $0\le A\le B\le C$、$A+B+C=19$，且对每个非零 $d\in D^3$ 都有 $|d_1A+d_2B+d_3C|\ge2$，则 $(A,B,C)=(2,4,13)$，并且其中至少一项差的绝对值为 $2$。
:::

实际系数三元组给出的闭半平面分支排除了所有其他实值时长，包括边界权重。`ARGUED` 达到该值本身是另一个有限算术核查：在 $(2,4,13)$ 上，$728$ 个非零差三元组对应的绝对值都至少为 $2$，其中 $(5,-2,0)$ 取等。除以 $19$，可知最优间距为 $2/19$，恰由所述比例及其换序达到。

`ARGUED` 恢复实际钟率单位后，最优间距为 $\delta=1/9728$。若逐次读出已经标定的有效钟率，最近地址判别容许严格小于 $\delta/2$ 的误差。在误差恰为 $\delta/2$ 时，最近的一对地址可以给出同一个中点读数。

若仪器能在各跃点附近读取总体谱均值，可通过首素数项逐一恢复各地址的概率。令 $s_j$ 为一个有效钟率地址，$p_j$ 为它的概率，$L=\log 2$，$J=L/\sqrt2$。冻结的经典 RH 定理给出 $\rho=1/2+i\gamma$，让三段的中心化相位累积为 $\gamma t s_j$。扣除已校准背景后，首素数窗口的均值为 $F(t)=J\sum_j p_j\sinh((ts_j-L)_+)$。所有地址都在 $[3/4-6/1024,3/4+6/1024]$，所以跃点 $t_j=L/s_j$ 均在 $(L,\log3)$ 内。两跃点至少相隔 $L\delta$，因为 $|t_j-t_k|=L|s_j-s_k|/(s_js_k)$ 且 $s_js_k\le1$。[冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [首素数项的显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-first-prime-tail)

在每个 $t_j$ 选半宽 $h>0$，使三点窗留在首素数窗口内并且 $h<L\delta$。窗内的唯一斜率跃高为 $Js_jp_j$，连续曲率绝对值至多为 $J$，因为 $ts_j-L<\log(3/2)$ 且 $\sinh(\log(3/2))<1$。若每个扣除背景后的读数误差至多为 $\epsilon$，用三点二阶差除以 $hJs_j$ 得到的概率估计满足
$$
|\widehat p_j-p_j|\le\frac{h+4\epsilon/(Jh)}{s_j}.
$$
三角窗的面积给出曲率项 $h$，三个测量系数的绝对值之和给出 $4\epsilon$。每个地址只对应一个状态三元组，因此这些概率就是该联合制备的概率表。这个误差界要求在同一制备下获得各个窗口的读数，并将背景误差计入 $\epsilon$。

<a id="jump-clock-three-leg-minimal-mean-readouts"></a>

**三条边缘已知时，最少需要多少个总体均值？** `MODEL` 沿用 $2:4:13$ 的时长和上述首素数响应。同一联合制备的三个边缘都已知均匀。三段使用同一个与制备独立的零点纵标，且各次总体均值均已扣除背景。

`ARGUED` 至少需要 54 个均值，即使每次根据此前精确读数选时。在任一严格正的合法联合表上执行至多 53 次读数的确定性协议。将这条路径上的线性观测与一条总质量、九条独立的边缘约束合在一起，至多有 63 条约束。取一个非零零空间方向，缩小后加到原表。新表仍严格正，边缘相同，且每一格都可以任意接近原表。两表此前读数相同就会选同一时刻，因而逐次读数和确定性停止决定均相同。[自适应读数的 Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockObservation.adaptive_readings_not_injective)

54 个预定时刻足够，且可控制测量误差。把跃点 $t_i=L/s_i$ 递增排列，令 $d=1/9000$、$t_{65}=t_{64}+d$。最小速率差 $1/9728$ 给出相邻跃点距大于 $d$。速率在 $(37/50,19/25)$，跨度至多 $12/1024$，故 $L<t_1<t_{65}<1<\log3$，且 $t_{65}-t_1<1/50$。完整候选读数取 $t_2,\ldots,t_{65}$，$F(t_1)=0$ 已知。

记 $B$ 为这些 64 项均值的线性观测。对每个 $t_i$ 取右割线斜率减左割线斜率，再除以 $Js_i$，得线性变换 $P$。在 $t_1$ 使用已知的零左斜率。它对线性折角 $s_k(t-t_k)_+$ 恰好读出第 $k$ 格概率。实际核与该折角的差是二次连续可导函数，其曲率至多 $(19/25)^2/49<1/50$，因为当 $0\le x\le1/50$ 时 $\sinh x\le xe^x\le x/(1-x)$。由中值定理，$PB-I$ 的每行绝对值和不超过 $64(1/50)^2/(37/50)<1/20$。

设 $V$ 为固定边缘的扰动空间。任选一个基准格，三个坐标轴上的另外九格可由非基准边缘确定，基准格则由总质量确定，所以 $\dim V=54$。$B|_V$ 单射。在 $V$ 的任意一组基上，取绝对行列式最大的 54 行作为所测时刻。任一未选行用这些行展开时，各系数的绝对值至多一，否则用该行替换会增大绝对行列式。若所选均值各有误差至多 $\epsilon$，在已知边缘的仿射空间内解这个方阵，所得表与真表的逐格误差至多
$$
\frac{20}{19}\frac{4\cdot54}{J(37/50)d}\epsilon\le10^7\epsilon.
$$
这里的 54 是总体均值设置数。仿射解码可给出带符号表，保证的是到真表的误差。最大行列式给出选时定义，选时的计算成本和有限试验的样本数另需分析。[最大体积行选择](https://doi.org/10.1016/s0024-3795(96)00301-1) · [书面证明与误差复算](https://github.com/the-omega-institute/trureturing-books/issues/6059#issuecomment-7353116294)

一组明确的预定设置能给出更小的误差界。从 $t_2,\ldots,t_{65}$ 中去掉编号 $6,16,26,28,31,32,41,48,64,65$ 的十个时刻。余下 54 个设置在给定边缘的仿射空间中有唯一拟合，最大逐格误差至多为 $600000\epsilon$。精确均值可以精确恢复联合表。拟合允许带符号的格值。

用 $B$ 表示所选均值的观测矩阵，用 $M$ 表示总质量和九条非基准边缘约束的矩阵。先用三次多项式包住首素数响应的各项系数。整数核查给出两个缩放后的有理矩阵 $G$ 和 $H$，并在计入真实系数误差后得到 $\lVert G\rVert_\infty\le575000$ 和 $\lVert GB+HM-I\rVert_\infty\le1/100$。同边缘两张表的差 $x$ 满足 $Mx=0$，所以 $(1-1/100)\lVert x\rVert_\infty\le575000\lVert Bx\rVert_\infty$。允许的联合表改变量与读数向量各有 54 个自由度，单射性给出任意读数向量在该仿射空间内的唯一拟合。误差界适用于同一制备下扣除校准背景的总体均值。三段共用一个与整组三段钟率独立的零点纵标。估计均值所需的试验次数仍待分析。[同边缘稳定性](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockDecoder.stable_pair) · [仿射重建与误差界](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockDecoder.stable_reconstruction)

<a id="jump-clock-three-leg-shared-delay-budget"></a>

**时刻原点未知时需要多少读数？** `MODEL` 若时刻命令 $t$ 实际在 $t+\Delta$ 执行，三个边缘仍已知，但要与联合表一起辨认共同偏移 $\Delta$。在 $|\Delta|\le 10^{-10}$ 且联合表严格为正时，最少需要 55 次精确总体均值读数。对于任意半径为正的对称闭区间、其中任意一个起始偏移（包括端点）和任意严格正的起始表，任一使用至多 54 次精确读数的确定性自适应策略，都有任意近的不同对手。对手的偏移留在区间内，联合表具有相同的边缘，策略接收到相同的读数序列。

下界固定原联合表和原偏移产生的命令序列。至多 54 条读数约束连同十条边缘约束，可补成一组 64 行的线性系统。系统奇异时保持偏移不变，沿核小幅移动表格。系统可逆时，在允许区间内稍微移动偏移，再解新系统。逆矩阵的连续性保证所得表仍严格为正。两种构造都逐步复现原读数，因而自适应策略发出同一串命令。

上界适用于边缘相同、最高率格均为正的两张实数表，其余格可以为零，两个偏移都须满足 $|\Delta|\le 10^{-10}$。沿用前述 54 个明确时刻，把首个命令 $t_2$ 提前 $2\cdot10^{-10}$，再加上 $(t_1+t_2)/2$。这两个早期命令在整个偏移区间内都只读到最高率格。将双曲正弦拆成两个指数，就能解出 $p_* e^{s_*\Delta}$ 与 $p_* e^{-s_*\Delta}$。最高率格的质量 $p_*$ 为正，因此两式之比确定 $\Delta$。偏移相等后，54 行观测矩阵随时刻扰动的无穷范数变化至多为 $384\cdot10^{-10}$。乘以前节的固定边缘稳定性常数，得到 $0.02304<1$，所以相同读数的两个表必须相等。这里的辨认使用同一制备下扣除校准背景的精确总体均值，三段共用与整个钟率三元组独立的零点纵标。[至多 54 次读数的下界](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockDelay.adaptive_readings_with_delay_not_injective) · [55 个指定时刻的辨认定理](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockDelay.fixed_schedule_identifies) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/104ced6408e43bb25088d8a7e7a77d17202adc35/Blueprint/D5/S3/Geometry/ProbabilityTransport/ThreeClockDelay.md)

**均值有误差时的稳定性。** 仍用同一组 55 个命令和同一偏移范围。设两张候选概率表具有给定的共同边缘，且每个命令下两者的模型均值相差至多 $\eta$。把最高率格质量不小于 $\mu>0$ 的一张表称为第一张表。两者的偏移差至多为 $80\eta/\mu$，最大的逐格差至多为 $620000(\eta+160\eta/\mu)$。若两个候选对同一组记录均值的逐项拟合误差都至多为 $\epsilon$，可以取 $\eta=2\epsilon$。将两个早期均值差分别乘以第二个偏移在另一命令下的双曲正弦因子，再相减，第二个候选的最高率格质量随之消去。留下的乘积包含第一个候选的最高率格质量，以及偏移差乘最高钟率所取的双曲正弦。先控制偏移差，再对齐第二个偏移，用固定边缘的逆估计控制其余读数所对应的表差。 [联合误差界](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockDelayStability.fixed_schedule_stability)

这一方案的偏移误差界必须依赖 $\mu$。把两个偏移固定在零和 $10^{-10}$。对每个 $0<\mu\le1/64$，都有两张严格正的概率表，三个边缘均匀且相同，最高率格的质量在两表中都等于 $\mu$。55 个模型均值差均至多为固定偏移差的 $128\mu$ 倍。最高率格质量为零时，两个早期均值均为零，其余条件可通过保持边缘的扰动来匹配。把两表分别与同一均匀表混合，最高率格质量升至 $\mu$，读数之差只来自共同的均匀分量。 [小质量反例](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockDelayStability.small_top_mass_delay_ambiguity) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/Blueprint/D5/S3/Geometry/ProbabilityTransport/ThreeClockDelayStability.md)

**最高率格为空时的稳定恢复。** 把 64 个钟率 $s_i$ 从大到小排列，记 $t_i=\log 2/s_i$ 和 $b=10^{-10}$。在每个率的跃迁之后安排两个命令 $t_i+2b$ 和 $t_i+3b$。当 $|\Delta|\le b$，两个实际时刻都在 $t_i+b$ 与 $t_i+4b$ 之间。各率可写成分母为 19456、分子互异的分数，且钟率至多为一，所以相邻跃迁至少相隔 $\log 2/19456>4b$。这两个命令恰好激活截至第 $i$ 个率的各格。最低钟率大于 $0.74$，因此最晚的实际时刻也小于 $1<\log 3$。

记 $A_j^\pm=p_j e^{\pm s_j\Delta}$。拆开双曲正弦后，第 $i$ 个率处的两个读数是这些振幅的线性组合。扣除前面各率的振幅后，留下的两个方程的行列式与 $e^{s_i b}-e^{-s_i b}>0$ 成正比。这个固定分块三角矩阵的逆控制所有振幅误差。任一概率表中总有一格满足 $p_j\ge1/64$。在这一格，利用指数函数在允许偏移区间内斜率有正的下界，由正负两项振幅得到统一的偏移误差界。控制偏移后，由正指数振幅约束每格的质量误差。

对这 128 个命令，存在只依赖钟率和 $b$ 的有限常数 $C$。若两张候选概率表的偏移绝对值都不超过 $b$，且两者在每个命令下的均值都相差至多 $\eta$，则 $|\Delta-\Delta'|$ 和 $\max_j|p_j-p'_j|$ 都不超过 $C\eta$。两表的边缘可以不同，任意格都可以为零。数学上的估计还允许两表含负数，只需第一张表的各项之和为一。这里仍读取同一制备中扣除校准背景的总体均值，三段共用的零点纵标与完整的钟率三元组独立。下面的自适应策略减少了所需命令数。 [联合稳定性](lean:D5/S3/Geometry/ProbabilityTransport/FiniteRateDelayStability.three_clock_uniform_stability) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/5248a0acf8a75fe41db19b14917971dac22f1322/Blueprint/D5/S3/Geometry/ProbabilityTransport/FiniteRateDelayStability.md)

**首素数窗口内最少需要 64 次精确读数。** 仍用已排序的 64 个率、激活时刻 $t_i=\log 2/s_i$ 和偏移上界 $b=10^{-10}$。联合表可以有零格，边缘可以未知。依次发出 $t_i+2b$，直到出现正读数。此时 $i$ 就是第一个质量为正的格，因为前面的格都已判为零，而后来各率还未激活。

若第一个正格在末格之前，就在同一激活区补读一次 $t_i+3b$。展开双曲正弦，两次读数给出关于这一格正负指数振幅的两个线性方程。解出振幅后，取两者的比值即可确定共同偏移。之后每个激活区再读一次，扣除前面各格的贡献后求出当前质量，到倒数第二格为止。末格由总质量为一补齐，省下的一个命令正好用于首个正格的补读。若前 63 个读数全为零，末格的质量为一。末格的单次读数随偏移严格递增，直接确定偏移。

每个有效时刻都严格晚于对应的激活，且至多为 $0.94+4b<\log 3$。由于各率至多为一，激活时刻不早于 $\log2$。因此所有命令在整个偏移区间内都落在首素数窗口。少于 64 次时，即使后续命令可依赖此前的精确读数，在每个严格正表和允许偏移所成的参数对附近，也有任意近的异解产生相同轨迹。表或偏移至少有一项改变。这一预算使用精确总体均值，分支依赖零与正的判别。[窗口内上界](lean:D5/S3/Geometry/ProbabilityTransport/WindowAdaptiveBudget.exists_three_clock_scan) · [自适应下界](lean:D5/S3/Geometry/ProbabilityTransport/AdaptiveOffsetBudget.adaptive_transcript_collision) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/64592e98803f0b5f02132d0342ff2a54d3bfc7b0/Blueprint/D5/S3/Geometry/ProbabilityTransport/WindowAdaptiveBudget.md)

**带误差读数也只需 64 次自适应命令。** 沿用激活时刻和窗口内的成对命令。把正读数测试改为逐级增大的正阈值。前 63 个层级中，首次跨过阈值时在该层级补读一次。随后每层读一次，读到倒数第二格。若前 63 个层级均未跨阈值，则每层读一次，包括末格。

给定实际观测序列，后续命令由已经观测到的前缀决定。若两组候选的真均值在这些命令处都距观测值至多 $\eta$，它们的均值彼此相差至多 $2\eta$。记首阈值为 $c>0$。当 $4\eta<c$ 时，未跨阈值的单读数通过对角项的正下界控制前缀质量。前缀三角估计把误差界写成与 $\eta$ 及「前缀质量乘偏移差」成正比的两项。阈值按几何比例增大，保证跨过阈值的格足以通过双读行列式吸收第二项。若一直读到末格，前面的总质量至多四分之一。归一化控制两张表的末格质量差，末格单读的正斜率控制偏移。对于 $4\eta\ge c$，参数域的直径给出同形的误差界。

因此，一个与 $\eta$ 无关的确定性策略和一个有限常数 $C$，使共用同一带误差轨迹的两组候选满足 $|\Delta-\Delta'|\le C\eta$ 及 $\max_j|p_j-p'_j|\le C\eta$。这涵盖零格、未知边缘和偏移端点。所有命令仍在首素数窗口内。取 $\eta=0$，前面的精确读数下界排除少于 64 次的策略。固定命令的最小预算仍待确定。 [稳定恢复定理](lean:D5/S3/Geometry/ProbabilityTransport/WindowAdaptiveStability.exists_noisy_scan) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/dca028d47383d2a6a22ad0d5be1d3c0a262dd6a2/Blueprint/D5/S3/Geometry/ProbabilityTransport/WindowAdaptiveStability.md)

**每个命令需要多少次独立试验？** 固定制备使用的非负概率表和共同偏移。真实偏移的绝对值至多 $b=10^{-10}$。一次试验从这张表抽取一个率格，读出该格在所选命令下的校准幅值。以 $J=\log 2/\sqrt 2$ 记增益，单次幅值在 $[0,A]$ 内，可取 $A=J\sinh(\log 3)$。每个命令取 $m\ge 1$ 次独立样本，向策略提交这批样本的均值。各批也相互独立，且服从同一制备律。幅值关于所抽格的期望就是此前的模型均值。

阈值策略沿每条历史都执行 64 个不同命令。给定任何先前历史，已读命令的样本结果只约束这些已读批次。下一命令尚未出现，所以先前历史和下一批事件的联合概率等于先前历史的概率乘该批事件的概率。这也覆盖零概率历史。对每一步应用双侧 Hoeffding 界，再沿实际执行的 64 步加总。只考虑偏移绝对值至多 $b$、总质量为一的非负候选表，并要求候选均值与每个读数相差至多 $\eta$。存在这类候选的偏移误差或任一格质量误差超过 $C\eta$ 的概率至多为
$$
128\exp\!\left(-\frac{2m\eta^2}{A^2}\right).
$$

因此给定均值容差 $\eta>0$ 和失败上界 $0<\delta<1$，每批取整数 $m\ge \frac{A^2}{2\eta^2}\log\frac{128}{\delta}$ 次试验，即可保证上述参数误差事件的概率至多为 $\delta$。这个计数假定各批共用固定制备律与共同偏移，批内与批间的试验独立。 [独立批次定理](lean:D5/S3/Estimation/DataProcessing/OrderedCoordinateSampling.reveal_next_mass) · [试验界](lean:D5/S3/Estimation/DataProcessing/OrderedCoordinateSampling.reveal_mean_failure_le) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/950e9e8b5ba2773e375b9afedd83f80ff2d51e2c/Blueprint/D5/S3/Estimation/DataProcessing/OrderedCoordinateSampling.md) · [Hoeffding](https://doi.org/10.1080/01621459.1963.10500830)

**误差半径的显式常数。** 对原首素数窗口，取率格数 $N=64$、偏移半径 $b=10^{-10}$、行系数和偏移敏感度上界 $B=2$，以及对角系数、对角斜率和配对行列式斜率的共同下界 $M=b/64$。以这些数值确定上面的阈值排程。它仍沿每条历史使用 64 个不同命令，误差界覆盖零格和允许的偏移端点。

$$
\begin{aligned}
D&=1+\frac{1+BN}{M}, & T&=D^N, & H&=B(1+BNT),\qquad J=2B(1+H)+2H+1,\\
R&=1+\frac{2N}{M}\left(4B+\frac{4BJ}{M}\right), &
c&=R^{1-N}, & L&=\frac{8BJ}{Mc},\\
C&=L+NT(2+BL)+\frac{4(1+2b)}{c}.
\end{aligned}
$$

精确有理数计算给出 $1.08\cdot10^{59790}<C<1.09\cdot10^{59790}$。给定参数误差容差 $\epsilon>0$ 和失败概率上界 $0<\delta<1$，将均值容差取为 $\epsilon/C$，每批取 $m\ge A^2 C^2\log(128/\delta)/(2\epsilon^2)$ 次试验足以把偏移与每一格的误差同时控制在 $\epsilon$ 内。这个计算沿用固定共同制备律、固定偏移和独立试验。统一常数的量级使对应试验数极大。固定一条历史后，可以直接检验哪些偏移与读数不相容。 [显式稳定界](lean:D5/S3/Geometry/ProbabilityTransport/WindowAdaptiveStability.exists_explicit_noisy_scan) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/578e97ef911bd158ca51e91c629095bb6275bde5/Blueprint/D5/S3/Geometry/ProbabilityTransport/WindowAdaptiveStability.md)

**一条历史能排除哪些偏移？** 固定观测向量 $r$ 和各历史前缀选出的配对命令。记 $a_j(u)_i$ 为偏移 $u$ 下第 $j$ 格对第 $i$ 个命令的均值系数。相容候选使用一张非负、总质量为一的表，各均值与 $r_i$ 的绝对差至多为 $\tau\ge 0$。在固定 $u$ 处无相容表，当且仅当存在实权重 $y$，使每一格 $j$ 都满足
$$
\sum_i y_i a_j(u)_i+\tau\sum_i |y_i|<\sum_i y_i r_i .
$$
所有候选均值组成列向量的凸包。误差盒的每个坐标可按 $y_i$ 的符号选取端点，得到加权最小值 $\sum_i y_i r_i-\tau\sum_i|y_i|$。即使 $\tau=0$，不相交的凸包与闭盒仍有严格分离证据。 [分离判据](lean:D5/S3/Geometry/ProbabilityTransport/ClockOffsetSeparation.no_fit_iff_separates) · [严格分离的原理](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=63)

**每个偏移都能用各自的权重排除吗？**取原有 64 格中最高钟率对应的首对激活命令。在 $u\in[-b,b]$ 内，只有这一格响应。设其钟率为 $s$，记 $d=sb$、$t=s(2b+u)$ 及 $v(u)=J(\sinh t,\sinh(t+d))$。该格质量为 $p$ 的相容表给出均值 $p\,v(u)$，其中 $0\le p\le1$。

在零容差下取候选观测 $r=(v(-b)+v(b))/2$。加法公式给出 $r=\cosh(d)v(0)$。任一可能均值 $(x,y)=p\,v(u)$ 的二次式 $(y-\cosh(d)x)^2-\sinh^2(d)x^2$ 等于 $p^2J^2\sinh^2(d)$。在 $r$ 处，二次式等于 $\cosh^2(d)J^2\sinh^2(d)$，严格超过 $p\le1$ 时的上界。因此每个偏移各自有严格分离证据。对任意固定权重，$r$ 的分值是 $v(-b)$ 与 $v(b)$ 分值的平均，首格的严格比较至少在一个端点失败。此例使用固定的两命令排程与精确的扣除背景后总体均值。 [端点中点定理](lean:D5/S3/Geometry/ProbabilityTransport/ClockOffsetMidpoint.endpoint_midpoint_pointwise_only) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/28d47664db9f3520a71bb0a9c41be8270850349e/Blueprint/D5/S3/Geometry/ProbabilityTransport/ClockOffsetMidpoint.md)

同一个中点有一个严格为正的容差阈值。存在唯一的 $u_*\in(0,b)$，使 $v(u_*)$ 与 $r$ 的坐标和相等。写 $v(u_*)=(x_*,y_*)$、$r=(r_x,r_y)$。让一张归一化质量表同时拟合两条读数的最小容差是 $\tau_*=r_y-y_*=x_*-r_x>0$。恰在阈值处，偏移必须取 $u_*$，全部质量都在首格。若 $u<u_*$，第二坐标随 $u$ 递增，即使取满质量，第二坐标也低于 $r_y-\tau_*$。若 $u>u_*$，第二坐标和第一坐标之比变小。将响应按比例缩小，无法同时让第一坐标不高于 $x_*$、第二坐标不低于 $y_*$。

任取 $0\le\tau<\tau_*$，权重 $(-\cosh(d),1)$ 证实闭区间 $[-b,u_*]$ 中的偏移均不可拟合，权重 $(-y_*,x_*)$ 则覆盖 $[u_*,b]$。两条证据都含分点 $u_*$。能覆盖整段的一组权重也得在零容差下成立，因此在这段容差范围内至少需要两组权重。这里的误差针对原有固定两命令、共用偏移和半径 $b=10^{-10}$ 下的两条精确扣除背景后总体均值。应用于抽样读数时需要经过核验的观测误差界。 [锐容差和区间证据](lean:D5/S3/Geometry/ProbabilityTransport/ClockMidpointTolerance.endpoint_midpoint_sharp_tolerance) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/e8b9354f529d7fa687661caa00b60c4e8a3c49fc/Blueprint/D5/S3/Geometry/ProbabilityTransport/ClockMidpointTolerance.md)

**这个阈值有多小？** 设 $z_0=5d/2$、$z_*=\operatorname{arsinh}(\cosh(d)\sinh z_0)$。首格两条响应之和为 $2J\cosh(d/2)\sinh(t+d/2)$，从和相等得到 $t(u_*)+d/2=z_*$。由两条响应之差得到坐标误差 $J\sinh(d/2)\,[\cosh(d)\cosh z_0-\cosh z_*]$。方括号中两项的平方差等于 $\sinh^2(d)$，于是可用以下正商计算误差。
$$
\tau_* = \frac{J\sinh(d/2)\sinh^2(d)}{\cosh(d)\cosh z_0+\cosh z_*}.
$$
沿满足激活间隔条件的正半径让 $d$ 趋于零，$\tau_* /(Jd^3)$ 趋于 $1/4$。当 $0<d\le 1/1000$ 时，除以增益的阈值介于 $(5/21)d^3$ 与 $(101/100)^3 d^3/4$ 之间。代入原有钟率 $s=387/512$ 和半径 $b=10^{-10}$，得到 $5\cdot10^{-32}<\tau_*<6\cdot10^{-32}$。在整个共用偏移窗口内，固定首对命令的有效时刻都严格位于 $\log 2$ 与 $\log 3$ 之间。$\tau_*$ 的这组界适用于用非负单位质量表拟合两条精确扣背景总体均值时的逐坐标误差。若用抽样读数作比较，需要同单位的观测误差界。 [精确公式](lean:D5/S3/Geometry/ProbabilityTransport/ClockMidpointMagnitude.midpoint_fits_iff_rationalized_tolerance) · [立方极限](lean:D5/S3/Geometry/ProbabilityTransport/ClockMidpointMagnitude.midpoint_tolerance_factor_cubic_limit) · [有限半径界](lean:D5/S3/Geometry/ProbabilityTransport/ClockMidpointMagnitude.midpoint_tolerance_factor_bounds)

**固定的首对命令怎样拟合任意误差矩形？** 设两条均值允许落在 $[x_l,x_h]$ 和 $[y_l,y_h]$。沿用至少 $4b$ 的激活间隔，并留至少一个休眠格承接首格以外的质量。记 $c_i=\sinh((i+1)d)/\sinh(id)$，其中 $i=1,3$，并置
$$
a=\max(0,x_l),\qquad q=\min(J\sinh(3d),x_h),\qquad
U(x)=\min\!\left(c_1 x,\ \cosh(d)x+\sinh(d)\sqrt{J^2+x^2}\right).
$$
存在一个共同偏移和一张非负单位质量表恰好拟合矩形，当且仅当 $a\le q$、$c_3a\le y_h$ 且 $y_l\le U(q)$。固定第一均值 $x$ 后，第二均值恰可在闭区间 $[c_3x,U(x)]$ 内取值。两条响应之比随偏移递减。固定 $x$ 后，每个偏移所需的首格质量随之确定，从而能达到 $x$ 的最早偏移给出上端点，最晚偏移给出下端点。三个不等式成立时，取 $x=\min(q,y_h/c_3)$、$y=\max(y_l,c_3x)$，这个点落在观测矩形内，且由同一个允许偏移和同一张表实现。判据涵盖单点矩形、首格零质量和首格承接全部质量。若矩形来自抽样，需要核验其中同时包含两条扣除背景后的总体均值。 [矩形拟合判据](lean:D5/S3/Geometry/ProbabilityTransport/ClockReadoutBox.first_activation_box_iff)

**何时能用同一组带符号权重排除所有偏移？** 沿用上述首激活条件。写 $t=s(2b+u)$、$V(t)=J(\sinh t,\sinh(t+d))$，其中 $J=\log(2)/\sqrt{2}$、$d=sb>0$。每个精确均值可用一个 $t\in[d,3d]$ 和一个 $p\in[0,1]$ 写成 $pV(t)$。这些均值的凸包是以 $0,V(d),V(3d)$ 为顶点的三角形 $K$。

双曲函数加法公式给出窗口内每个 $t$ 的插值
$$
V(t)=\alpha(t)V(d)+\beta(t)V(3d),\qquad
\alpha(t)=\frac{\sinh(3d-t)}{\sinh(2d)},\qquad
\beta(t)=\frac{\sinh(t-d)}{\sinh(2d)}.
$$
两个系数都非负。令 $a=3d-t\ge0$、$c=t-d\ge0$，由加法公式及 $\cosh\ge1$ 得 $\sinh(a+c)\ge\sinh a+\sinh c$，故 $\alpha+\beta\le1$。于是 $pV(t)$ 对两个非零端点和原点的凸组合权重分别为 $p\alpha,p\beta,1-p(\alpha+\beta)$。三个顶点各自都能用一个允许偏移和一张表实现。

对非空闭读数矩形 $C$，存在同一个权重向量 $w$，使每个允许的 $t,p$ 和每个 $r\in C$ 都满足 $w\cdot pV(t)<w\cdot r$，当且仅当 $C\cap K=\varnothing$。紧致三角形和闭凸矩形不相交时可严格分离。反过来，对每个 $r\in C$，取加权和小于 $w\cdot r$ 的开半空间。它包含可达均值，因此也包含其凸包。要检验指定的 $w$，比较加权和在三个顶点的最大值与在矩形的最小值。求最小值时，非负权重坐标取下端点，负权重坐标取上端点。

两种判据的差异恰好落在可达上界上方的一条带内。写 $V(d)=(x_1,y_1)$、$V(3d)=(x_3,y_3)$。在 $0\le x\le x_3$ 上，三角形的下界仍是 $c_3x$，上界为
$$
T(x)=\min\!\left(c_1x,\ y_1+\frac{y_3-y_1}{x_3-x_1}(x-x_1)\right).
$$
上下界都单调不减。沿用精确拟合判据中的 $a,q,U$，非空矩形与三角形相交当且仅当 $a\le q$、$c_3a\le y_h$ 且 $y_l\le T(q)$。取 $x=\min(q,y_h/c_3)$ 的构造也适用于该三角形。因此，矩形与三角形相交而无法精确拟合，当且仅当 $a\le q$、$c_3a\le y_h$ 且 $U(q)<y_l\le T(q)$。

上文的端点中点位于 $K$ 内，又在单个偏移和一张表的可达均值集之外。它的单点矩形因而无法精确拟合，也不存在能统一严格分离的权重。判据适用于固定的首对命令，且每个非首格的激活时刻都至少晚 $4b$。这些格在整个偏移窗口内休眠，其中至少一格可承接剩余质量。若读数来自有限抽样，矩形须在经核验的误差事件上同时包含两条扣除背景后的总体均值。 [端点凸包与统一分离](lean:D5/S3/Geometry/ProbabilityTransport/ClockOffsetHull.attainable_hull_and_uniform_separation)

**矩形无法拟合时，多少段证据就够？** 沿用同一个首对命令，令 $x_h$ 为第一均值的观测上限。取分点
$$
t_0=\min\!\left(3d,\max\!\left(d,\operatorname{arsinh}(x_h/J)\right)\right).
$$
在 $[d,t_0]$ 和 $[t_0,3d]$ 上各用一个带符号权重向量即可，两段都包含分点。

第一坐标范围不相交时，第一坐标加上合适的符号即可分离全窗。若在第一坐标重叠区上，矩形位于下方射线之下，则可用带符号的第二坐标或下方射线斜率做统一检验。余下情形中，矩形严格高于截取后的第一上限处的可达第二均值上界。如果 $x_h$ 达到或超过最后一个满质量第一读数，只需检验第二坐标。如果 $x_h$ 不超过首个满质量第一读数，只需采用首端点射线的斜率。

在内部分点情形，写 $V(t_0)=(x_h,y_0)$，则 $y_0<y_l$。在前段内，第二响应随偏移递增，任一允许质量给出的第二均值至多为 $y_0$，可取权重 $(0,1)$。在后段内，两条响应之比至多为 $y_0/x_h$，可取权重 $(-y_0/x_h,1)$。这时每个可达均值的带符号和都非正，而矩形中每点的带符号和至少为 $y_l-y_0>0$。公式适用于首格正钟率、正偏移半径、固定首对命令、一个共同偏移和一张非负单位质量表。每个后续激活都至少晚 $4b$，且至少有一个休眠格。若使用抽样读数，须在经核验覆盖两条扣除背景后的精确总体均值的矩形上应用检验。

三角形判据决定能否统一成一组权重。不可拟合的矩形与三角形相交时，需要两段证据。 [两段分离证据](lean:D5/S3/Geometry/ProbabilityTransport/ClockCertificateCover.disjoint_box_has_two_interval_certificates)

**已有两个格子激活时，两段证书还够吗？** 取钟率 $6$ 与 $1$、单位增益，两个命令相隔 $h=\log(5/4)$。用 $z=e^{T+u}$ 表示共用偏移。取 $L=201/100$、$U=83/40$、$R=47/20$，再置 $T=(\log R+\log L)/2$、$b=(\log R-\log L)/2$。于是 $z$ 遍历 $[L,R]$。由于 $L>2$，慢格在第一个命令处已经激活。对于钟率 $n$，置 $f_n(z)=z^n/4-z^{-n}$、$V_n(z)=(f_n(z),f_n(5z/4))$。另有一格休眠时，同一张单位质量表给出固定偏移三角形 $\operatorname{conv}\{0,V_1(z),V_6(z)\}$。

置 $M=(5/4)^6$，观测矩形取单点 $r=(16,16M+3/40)$。在坐标 $(x,y-Mx)$ 中，每个固定偏移的三角形在 $x=16$ 处的竖截面都低于 $r$。慢格顶点一直在截面左侧，快格顶点一直在右侧。快格射线在截面处的高度小于 $3/40$。连接两个顶点的弦与 $r$ 的高度差，清去正分母并按 $t=z-2$ 展开后，由 $160-1800t+19000t^2>0$ 从下方约束。该不等式在整个闭窗内成立。

允许顶点取自不同偏移时，截面会改变。点 $r$ 同时属于
$$
\operatorname{conv}\{0,V_1(L),V_6(U)\},
\qquad
\operatorname{conv}\{0,V_1(U),V_6(R)\}.
$$
两个三角形都可以在 $x=16$ 处用有理算术比较高度。点 $r$ 位于快格射线之上、弦之下。坐标 $U$ 对应的偏移是 $u_*=\log U-T$。分点在 $u_*$ 处或右侧时，左段包含第一个三角形的各顶点。分点在 $u_*$ 左侧时，右段包含第二个三角形的各顶点。若有一个线性泛函能在相应整段上严格分离 $r$，它也必须严格分离该三角形与 $r$，与凸包归属矛盾。这组钟率和命令适用于抽象双活跃格模型。若要应用到指定素数窗，须核对两个活跃响应及承接余量的休眠格。[双活跃格反例](lean:D5/S3/Geometry/ProbabilityTransport/TwoActiveClockCertificateRefutation.result)

首素数窗口中，每个配对系数随偏移的变化量至多为偏移差的两倍。把判据中的 $\tau$ 换成 $\tau+2h$，同一组权重便排除所有满足 $|v|\le 10^{-10}$ 且 $|v-u|\le h$ 的偏移 $v$，其中 $|u|\le 10^{-10}$ 且 $h\ge0$。若中心无相容表，取原不等式的最小严格余量 $g>0$，可用 $h=g/(1+2\sum_i|y_i|)$。这里允许零格和允许区间的端点。有限样本读数须满足前述均值误差事件。要对具体历史计算排除区间，还需对系数和读数有足以核对严格不等式的数值界。 [偏移排除](lean:D5/S3/Geometry/ProbabilityTransport/ClockOffsetSeparation.separates_excludes_near) · [正半径](lean:D5/S3/Geometry/ProbabilityTransport/ClockOffsetSeparation.no_fit_has_radius) · [配对系数界](lean:D5/S3/Geometry/ProbabilityTransport/WindowAdaptiveBudget.paired_command_bounds) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/be8512baba27d9f8e25fe03e0a50b884775c5661/Blueprint/D5/S3/Geometry/ProbabilityTransport/ClockOffsetSeparation.md)

**能否用同一组权重直接检验整个区间？** 固定各配对命令与权重。对某格 $j$，每条命令在整个允许窗口内要么始终激活该格，要么恒给零。把激活项的双曲正弦展开后，该格的带符号总响应是 $A_j e^{s_j u}+B_j e^{-s_j u}$，其中系数由命令与权重确定。要在闭区间上验证同一证据，逐格检查两端点。若 $A_j,B_j<0$，且 $\log(B_j/A_j)/(2s_j)$ 在区间内，还要检查该驻点。这些候选点包含该格的最大响应，因此逐格最大值加上误差盒项小于带符号观测，就是这组权重在整个区间严格分离的充要条件。 [指数响应的最大值](lean:D5/S3/Geometry/ProbabilityTransport/ClockSignedInterval.exp_score_has_endpoint_or_stationary_max) · [整段判据](lean:D5/S3/Geometry/ProbabilityTransport/ClockSignedInterval.paired_certificate_iff_candidates)

这里先固定同一组权重，再检验所有偏移。逐点各自有分离权重时，共用一组权重的条件仍需单独验证。

原有 64 格中，选择最低钟率对应的两个命令，取权重 $(1,-1)$。设 $m_*$ 是第二个命令在最低钟率格、零偏移时的均值系数，$s_*$ 是该格钟率，$J$ 是均值增益。以 $(m_*-Js_*b/2,m_*)$ 作为待检验的读数，零容差时这组权重排除 $[-b,b]$ 的每个偏移。另一方面，把全部质量放在最低钟率格，零偏移时两条读数均落在放大后的 $2b$ 容差内。两条命令来自固定排程。对实际读数采用整段判据时，仍需核对作为输入的数值与观测误差界。 [两命令的严格改进例](lean:D5/S3/Geometry/ProbabilityTransport/ClockSignedInterval.final_pair_strictly_improves_uniform_inflation) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/062eedccdae3f3a2816aa520436647a03bc88ad1/Blueprint/D5/S3/Geometry/ProbabilityTransport/ClockSignedInterval.md)

**固定两个活跃格，所需的证书段数还会无界吗？** 取两个活跃钟率 $1$ 和 $6$、单位增益和命令间距 $\log(5/4)$。在指数偏移坐标 $z=e^{T+u}$ 下取窗口 $[L,R]=[51/25,41/20]$。第一命令 $T$ 与偏移半径分别取 $[\log L,\log R]$ 的中点与半宽。对钟率 $n$ 置 $f_n(z)=z^n/4-z^{-n}$，两个命令的响应为 $(f_n(z),f_n(5z/4))$。共用的非负单位质量表与一个休眠格给出以两个响应和零为顶点的三角形。在 $x=16$ 处采用纵坐标 $y-Mx$，其中 $M=(5/4)^6$。令 $H(a,b)$ 为慢格在 $a$ 处的顶点与快格在 $b$ 处的顶点所连弦的高度。慢格顶点一直在 $16$ 左侧，快格顶点一直在右侧。对角弦高 $H(z,z)$ 是单偏移三角形竖截面的上端，快格射线在其下。

精确的有理数比较给出 $409/200$ 处的对角弦高大于两个端点的弦高，所以在内点 $z_*$ 达到最大值。写 $q=H(z_*,z_*)$。函数 $H(z,z)$ 在此处的导数为零。慢格参数的偏导数严格为负，快格参数的偏导数因而严格为正。任给段数预算 $N\ge1$，取短区间 $[z_*,z_*+\rho]$，使其中的快格参数偏导数至少为 $c>0$。因为对角弦高在 $z_*$ 处的导数为零，可以缩短 $\rho$，使这段内的对角弦高均至少为 $q-c\rho/(4N)$。

在 $x=16$ 处取剪切后高度为 $q+c\rho/(4N)$ 的观测点。它在所有固定偏移三角形的上方。局部严格证书在邻域内由连续性保持，紧致性给出有限个闭子区间的覆盖。若 $N$ 段已足够，$N+1$ 个等距偏移中至少有两个落在同一段内。记为 $a<b$，则 $b-a\ge\rho/N$。混合弦高满足 $H(a,b)\ge H(a,a)+c(b-a)$，高于观测点。快格在 $b$ 处的射线低于观测点。因此该点属于由零点、$a$ 处慢格顶点和 $b$ 处快格顶点构成的三角形，与该段存在同一严格分离权重矛盾。区间允许重叠且含端点。钟率和命令窗固定，只有观测点随 $N$ 改变。应用到指定格子系统须核对两条响应曲线及承接余量的休眠格。[段数无界](lean:D5/S3/Geometry/ProbabilityTransport/TwoActiveClockUnboundedCover.result)

**证书数随竖直余量怎样增长？** 仍取钟率 $1,6$、单位增益、间隔 $\log(5/4)$ 和窗口 $W=[51/25,41/20]$。令 $H(a,b)$ 为剪切坐标 $(x,y-Mx)$ 中，慢格在 $a$、快格在 $b$ 的弦与 $x=16$ 相交的高度。设 $q=\max_{z\in W} H(z,z)$。观测点取 $(16,16M+q+\epsilon)$，其中 $\epsilon>0$。允许证书区间重叠，记覆盖 $W$ 的最少严格分离证书数为 $N(\epsilon)$。存在常数 $c,C,\epsilon_0>0$，使每个 $0<\epsilon<\epsilon_0$ 都有
$$
\frac{c}{\sqrt{\epsilon}}\le N(\epsilon)\le \frac{C}{\sqrt{\epsilon}}.
$$

对角弦高在内部最大点 $z_*$ 的落差与 $(z-z_*)^2$ 同阶。为得下界，在最大点右侧一段长度与 $\sqrt{\epsilon}$ 成正比的区间内放置等距点。证书段数太少时，同一段必含两个相距足够远的点 $a<b$。快格端点从 $a$ 移到 $b$ 带来的弦高增量超过 $\epsilon$ 与 $a$ 处对角弦高落差之和。观测点处在快格射线与混合弦之间，因此属于混合端点三角形。

为构造上界，取坐标
$$
F_\epsilon(t)=\frac{1}{\sqrt{\epsilon}}\arctan\!\left(\frac{t-z_*}{\sqrt{\epsilon}}\right).
$$
其导数为 $1/(\epsilon+(t-z_*)^2)$。用固定步长上限等分这个坐标的值域，便使每一段的长度小到足以将该段内的所有混合弦压在观测下方。快格射线也在观测下方，因此可选一个对慢格、快格和零顶点均严格分离的斜率。坐标值域的长度至多为 $\pi/\sqrt{\epsilon}$，给出所需段数的上界。常数适用于上述固定响应，应用到指定素数窗时须核对两条响应曲线和休眠格。[最小证书数的平方根界](lean:D5/S3/Geometry/ProbabilityTransport/TwoActiveClockClearanceScaling.minimum_count_sqrt_bounds)

**平方根界的领先常数是多少？** 令 $h(t)=H(t,t)$，仍用同一模型、窗口和观测点。记
$$
\beta=\partial_2 H(z_*,z_*),\qquad \kappa=-\frac{h''(z_*)}{2}.
$$
两者均严格为正。最少证书数满足
$$
\lim_{\epsilon\downarrow0}\sqrt{\epsilon}\,N(\epsilon)=\frac{\pi\beta}{\sqrt{\kappa}}.
$$

在 $z_*$ 的一个小邻域内，慢格参数使弦高下降，快格参数使弦高上升。子区间 $[a,b]$ 的最高混合弦因此是 $H(a,b)$。快格射线已有严格余量，所以整段可严格分离的条件恰是 $H(a,b)<q+\epsilon$。这个条件把每段长度与起点处的余量联系起来。用 $\kappa\pm\eta$ 夹住对角落差的二次系数，再用 $\beta\pm\eta$ 夹住快格偏导，可以分别用两套反正切坐标控制下界和上界。覆盖允许重叠。下界把各段裁到同一邻域后相加其坐标长度，仍须达到邻域总宽。

固定邻域后，剩余窗口只需与 $\epsilon$ 无关的有界段数。邻域在二次系数为 $k$ 的反正切坐标中的宽度乘以 $\sqrt{\epsilon}$ 后，趋于 $\pi/\sqrt{k}$。令 $\eta$ 趋于零，所得常数仍只用于上述固定响应。指定素数窗的应用须核对两条响应和休眠格。[最少证书数的精确极限](lean:D5/S3/Geometry/ProbabilityTransport/TwoActiveClockExactLimit.minimum_count_exact_limit)

**严格处于首素数窗内时，弦高能达到驻点吗？** 设两格活动速率为 $0<a<b$，两次命令间距为 $d>0$，加上共用偏移后的第一命令为 $t=T+u>0$。两次读数都除以正增益 $J=\log 2/\sqrt 2$。若 $\log 2<at$ 且 $b(t+d)<\log 3$，速率 $s$ 对应的顶点坐标为 $X_s(t)=\sinh(st-\log 2)$ 和 $Y_s(t)=\sinh(s(t+d)-\log 2)$。固定归一化横坐标 $X_a(t)<x<X_b(t)$，两顶点连成的弦在该处的高度对 $t$ 的导数严格为负。

对速率变量应用柯西中值定理，弦斜率至少为 $(t+d)/t$。每个顶点沿偏移变化的切线斜率为 $\cosh(s(t+d)-\log 2)/\cosh(st-\log 2)$。在这一自变量区间，$\sinh(\log 3-\log 2)=5/12$ 控制 $\cosh$ 的导数，因此分子与分母之差至多为 $(5/12)sd$。由 $st<\log 3<12/5$，两条切线的斜率均严格小于 $(t+d)/t$。固定 $x$ 后，弦高导数是两个修正纵向速度的重心加权平均，每个修正速度等于纵向速度减去弦斜率乘以横向速度。两个修正速度均为负。

只要两条有效时间界和严格横坐标夹逼成立，这条弦就没有内点驻极大值。跨越激活点、可达凸包的其他面和后续素数项仍需各自的估计。[首素数窗内弦高导数为负](lean:D5/S3/Geometry/ProbabilityTransport/FirstPrimeChordMonotonicity.derivative_neg)

**整个首素数窗可共用一条上方分离线。** 固定命令间距 $d>0$ 和第一有效时间的闭区间 $[t_0,t_1]$。活动速率的两个端点 $0<a<b$ 都属于速率集合，且所有活动速率都位于两者之间。假设 $\log 2<at_0$ 且 $b(t_1+d)<\log 3$。在上述归一化坐标中，设起点的极端速率响应为 $A=(X_a(t_0),Y_a(t_0))$ 和 $B=(X_b(t_0),Y_b(t_0))$，并保留响应为零的休眠格。记弦斜率 $c=(B_y-A_y)/(B_x-A_x)$，快顶点射线斜率 $r=B_y/B_x$。所有活动速率扫过的顶点与休眠零点的凸包，公共上方支撑线为
$$
L(x)=B_y+\min(c,r)(x-B_x).
$$

当 $A_x\le x\le B_x$ 时，凸包的上边界恰为 $L(x)$，即过 $A,B$ 的弦高与射线高度 $rx$ 的较大值。达到这一高度的点属于以 $0,A,B$ 为顶点的初始三角形。在这段横坐标范围内，严格高于直线的观测可用同一个上方分离证书处理整个区间，包括不同偏移的顶点所形成的凸组合。

在起点，两条响应对速率的导数之比随速率非减。双曲加法公式将双曲余弦之比写成两个非减项的和。对相邻速率区间应用柯西中值定理比较割线，得到所有中间速率顶点都不高于极端弦。两条起始斜率均至少为 $(t_0+d)/t_0$。对射线，可与从第一坐标激活点出发的割线比较，该处第一坐标为零，第二坐标非负。偏移切线的斜率均小于 $(t+d)/t\le(t_0+d)/t_0$，因此相对于固定直线的带符号高度随有效时间下降。直线下方的半平面遂包含整个扫掠凸包。视两条起始斜率何者较小，取初始弦或初始射线线段即可达到边界。

若按原读数单位表述，则在 $[JA_x,JB_x]$ 上使用直线 $J L(x/J)$。该结论使用贯穿整个区间的两条严格有效时间界和休眠零点，给出初始横坐标区间内的上边界。下文的四顶点表示刻画了其余横坐标处的凸包。[首素数窗的扫掠凸包上边界](lean:D5/S3/Geometry/ProbabilityTransport/FirstPrimeChordMonotonicity.upper_boundary)

**最快活动速率在终点的响应给出下边界。** 保留首素数窗的两条严格界与休眠零点。所有活动速率位于 $a$ 与 $b$ 之间，并包含 $b$。下界 $a$ 可以低于最慢活动速率。令 $F=(X_b(t_1),Y_b(t_1))$。扫掠凸包在第一坐标上的投影恰为 $[0,F_x]$，其上每个 $x$ 对应的最小第二读数为 $F_y x/F_x$。从零点到 $F$ 的线段达到该读数。单一活动速率与仅含一点的扫掠区间 $t_0=t_1$ 都在适用范围内。

第一响应为正时，可按有效时间与速率分别比较两条响应的比值。令 $u=st-\log 2$、$v=s(t+d)-\log 2$。固定速率时，该比值写成 $\sinh(u+sd)/\sinh(u)$，随正数 $u$ 增大而减小。在终点时刻，比值对速率的导数分子为 $d\cosh(v)\sinh(u)-t_1\sinh(sd)$，分母为正数 $\sinh^2(u)$。在首素数窗内，$\cosh(v)\sinh(u)\le 65/144<\log 2<st$，而 $\sinh(sd)\ge sd$，所以速率导数为负。最快活动速率在终点的响应取得最小比值，对各顶点与零点的所有凸组合都有同一条线性下界。

若按原读数单位表述，射线斜率保持不变，横坐标范围为 $[0,JF_x]$。在此范围内，低于射线的观测可与整个扫掠凸包分离。归一化公式的下边界也涵盖上界取等 $b(t_1+d)=\log 3$ 的情形，此时素数 3 的贡献仍为零。[首素数窗的扫掠凸包下边界](lean:D5/S3/Geometry/ProbabilityTransport/FirstPrimeSweptLowerBoundary.lower_boundary)

<a id="ou-actual-two-prime-poisson-response"></a>

**实际零点谱越过第二个素数时，读数怎样改变？** 对宽度 $\eta>0$，令 $Y_\eta(t)$ 为未归一化余弦迹。每个纵坐标为 $\gamma$ 的非平凡零点以 $(\eta^2+\gamma^2)^{-1}$ 加权，求和保留正负纵坐标和解析重数。冻结的经典黎曼猜想定理 [@thm-ou-ch03-imported-rh] 将这些零点置于临界线上，从而可用完整算术公式得到宽度 $1/2$ 的基准迹。在 $0<t<\log 4$ 上，有一个光滑背景函数 $B_\eta$ 满足
$$
Y_\eta(t)-B_\eta(t)=
\frac{\log 2}{\sqrt{2}}\frac{\sinh\bigl(\eta(t-\log 2)_+\bigr)}{\eta}
+\frac{\log 3}{\sqrt{3}}\frac{\sinh\bigl(\eta(t-\log 3)_+\bigr)}{\eta}.
$$
利用可求和的权重界，余弦迹与宽度 $1/2$ 基准迹之差可以逐项求导两次。对每个素数，两种宽度的响应之差在启用点两侧具有相同的函数值和前两阶导数。减去这些响应之差后，余项满足一个强迫项光滑的二阶微分方程，因此同一个背景在两个启用点处也光滑。[光滑背景和精确系数](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/ActualPoissonWidth.exists_background)

每个素数项在 $t\le\log p$ 时为零，在启用点的右导数比左导数大 $\log p/\sqrt p$。对速率为 $s$、共同偏移为 $u$ 的宽度一时钟，取 $\eta=1$，将 $t$ 分别换成实际滞后 $s(T+u)$ 和 $s(T+u+d)$。各速率与两次指令都在相应滞后上使用同一个函数 $B_1$。公式适用于小于 $\log 4$ 的正滞后。用它解释观测均值时，须经标定给出背景贡献。若读数来自有限谱截断或采样，分离证书还需要相对于全谱总体均值的已核验误差界。

**继续越过素数幂时，斜率怎样变？** 当正滞后越过 $\log 4$ 时，新增的一项由 $4=2^2$ 激活，斜率跃迁为 $\log 2/2$。更一般地，对每个 $\eta>0$，在整个 $t>0$ 上有一个光滑背景 $B_\eta$，满足
$$
Y_\eta(t)-B_\eta(t)=
\sum_{q=p^k,\ k\ge 1}\frac{\log p}{\sqrt q}\,
\frac{\sinh\bigl(\eta(t-\log q)_+\bigr)}{\eta},
$$
其中 $p$ 遍历素数。在任一正滞后附近取滞后上界 $U$，只需保留 $q<e^U$ 的项。同一个宽度比较方程因此适用于每个这样的邻域，减去因果项所得的背景也在邻域交叠处一致。对 $0<t<\log 4$，上式只留下前面的两项。

在正滞后上，$Y_\eta$ 恰在 $t=\log q$（$q$ 为素数幂）处不可微。各启用点的左右导数都存在，右侧减左侧恰为 $\log p/\sqrt q$。其它项与背景在该点可微，启用项本身的值仍为零。这给出全谱总体读数在正滞后处的精确斜率，沿用背景标定、截断与采样的条件。 [全正半轴的素数幂跃迁](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/ActualPoissonPrimePowers.classify)

**对同一个零点叠加权重时，跃迁移到哪一阶？** 取 $m\ge1$ 个正的平方宽度 $r_1,\ldots,r_m$，允许重复。对每个带符号、计重数的零点条目 $\gamma$，将各因子相乘作为该条目的权重，再求余弦迹
$$
V(t)=\sum_\gamma \cos(\gamma t)\prod_{j=1}^m\frac1{r_j+\gamma^2}.
$$
全实轴上 $V$ 有 $k=2(m-1)$ 阶连续导数。对任意正滞后，$V^{(k)}$ 恰在 $t=\log q$ 的素数幂位置不可微。设 $q=p^a$，该处两侧斜率均存在，右侧减左侧为 $(-1)^{m-1}\log p/\sqrt q$。例如，两个因子把 $\log 4$ 处的跃迁移到 $V''$ 的斜率，大小带符号为 $-\log 2/2$，等宽时也成立。[乘积权重的精确素数幂跃迁](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/ActualPoissonProduct.primePowerJumps)

直到第 $k$ 阶，逐项导数由可求和的单宽度权重统一控制。最高阶导数把每个额外因子替换为 $x/(r_j+x)$，其中 $x=\gamma^2$，并产生符号 $(-1)^{m-1}$。由 $x(1-\prod_{j=2}^m x/(r_j+x))\le\sum_{j=2}^m r_j$，这一导数与带上述符号的单宽度迹相差一个可微函数。它的斜率在取两侧之差时相消。

公式使用完整、未归一化的谱迹。按谱质量归一化时，跃迁需再除以 $V(0)$。同一个带符号条目承载全部因子，条目含义沿用[零点条目的精确抽样](appendix-c-effective-zero-occurrence-sampling.md)。用有限零点或样本估计高阶导数时，需要相应的截断或采样误差界。

**四个顶点生成整个扫掠凸包。** 保留正命令间距和首素数窗的两条严格界。速率集合落在 $a$ 到 $b$ 的闭区间内，并包含两端点。记 $A=(X_a(t_0),Y_a(t_0))$、$B=(X_b(t_0),Y_b(t_0))$、$F=(X_b(t_1),Y_b(t_1))$，扫掠凸包恰为 $\operatorname{conv}\{0,A,B,F\}$。两条速率界可以重合，时间区间也可以仅含一点。

给定第一读数，从零点到 $F$ 的线段提供下方点。若横坐标在 $A$ 左侧，响应比值的单调性给出从零点到 $A$ 的射线上界。介于 $A$ 与 $B$ 之间时，使用初始三角形中的上方点。在 $B$ 右侧，速率 $s$ 于时刻 $t$ 的第一坐标，等于最快速率在 $st/b$ 时刻的第一坐标。后者的第二有效时间满足 $st+bd\ge st+sd$，所以第二坐标至少同样大。双曲插值把这条最快响应放入以 $0,B,F$ 为顶点的三角形。每个扫掠响应都落在四顶点凸包内的一条竖线段上。反向包含来自这四个生成元本身就是扫掠响应或休眠零点。

线性泛函的极值可在这四个顶点中取得，因此核对整个扫掠凸包的线性分离界只需核对这些点。若要在同一个固定偏移下拟合，两条读数仍须由该偏移下的一张质量表同时给出。[扫掠凸包的四顶点表示](lean:D5/S3/Geometry/ProbabilityTransport/FirstPrimeSweptHull.endpoint_hull)

**同一偏移下的可行域。** 保留上述严格首素数窗和休眠零点。对每个 $t\in[t_0,t_1]$，取该时刻所有活动响应与零点的凸包。所有时刻的这些凸包之并，恰为初始三角形 $\operatorname{conv}\{0,A,B\}$ 与线段族 $[0,V_b(t)]$ 的并，其中 $V_b(t)=(X_b(t),Y_b(t))$。初始三角形在 $t_0$ 实现。最快速率的各条线段由该速率的质量与休眠质量在同一时刻实现。

给定第一读数 $x$，最快终点的射线仍给出最小第二读数。若 $0\le x\le B_x$，初始三角形提供位于初始最快射线以上的可行点。若 $B_x<x\le F_x$，最快速率首次达到 $x$ 的时刻为 $t_*=(\operatorname{arsinh}(x)+\log 2)/b$。任何给出 $x$ 的共同偏移都对应于 $t_*$ 或更晚的时刻。在从 $t_*$ 开始的子区间应用上支撑线，第二读数至多为 $Y_b(t_*)$。从相应的最快上端点到最终下端点，最快响应比值随时间连续变化，因此其中每个第二读数都由某个允许时刻实现。取该时刻最快格质量为 $x/X_b(t)$，其余质量放在休眠格。该结论也涵盖重合的速率界或单点区间。 [共同偏移的可行域](lean:D5/S3/Geometry/ProbabilityTransport/FirstPrimeCommonOffset.common_offset_eq)

**两个闭区间给出分离证书。** 假设读数 $p=(x,y)$ 属于扫掠凸包，却无法由一个共同偏移实现。精确可行域的描述给出 $x>B_x$，且 $y$ 高于最快响应在该横坐标的第二读数。分割时刻 $t_*=(\operatorname{arsinh}(x)+\log 2)/b$ 严格位于窗口内部，前后两个闭子区间都包含 $t_*$。

在前段，第二读数随有效时间和速率增加，最大值在 $V_b(t_*)$ 处取得，因此直接用第二坐标就能严格分离。后段的上支撑线经过 $V_b(t_*)$，在 $x$ 处也严格低于 $y$。速率界重合时，后段用通过该点的最快射线。属于扫掠凸包的读数无法用一条共同的严格界分离。反过来，若在上述匹配最快第一读数的内点处分割，两段证书就排除了在任何允许时刻实现这组读数的可能，而扫掠凸包由有限个点生成，是闭集。若读数位于凸包外，凸分离定理给出一条覆盖整个窗口的严格界。因此，具有这两段证书且缺少一条全窗证书的读数，恰好属于扫掠凸包内的共同偏移不可行域。窗口只有一个时刻时，扫掠凸包就是该时刻的可行凸包，且没有内部时刻可供分割。 [首素数窗的两个分离区间](lean:D5/S3/Geometry/ProbabilityTransport/FirstPrimeTwoIntervalCertificate.exactly_two)

**读数只确定到一个闭矩形时，能否共用两个区间？** 在同一严格首素数窗，把误差盒记为 $C=[x_l,x_h]\times[y_l,y_h]$。它与扫掠凸包相交且与共同偏移的可行域不交，当且仅当以下条件成立。最快响应的第一读数在窗口某个内点等于 $x_h$。以该点分割的前后两个闭区间各有一组权重，严格分离区间内的全部响应和 $C$ 内的每组读数。覆盖整个窗口的一组严格分离权重不存在。

从 $C$ 内属于扫掠凸包的一个点出发。点读数的判据给出，在同一横坐标处，最快响应严格低于所选的点。最快响应本身可实现，因此它的第二读数须低于 $y_l$，才能与盒不交。最快终点给出扫掠凸包第二读数的上界。由连续性，最快响应会达到 $y_l$，此时第一读数已越过 $x_h$，因为横坐标若仍在盒的范围内，就能在盒的下边沿拟合。于是最快第一读数在内点达到 $x_h$。前段用第二坐标，后段用经过该时刻最快响应的上支撑线。速率重合时，后段用最快射线。后段斜率 $m$ 非负，所以 $y-mx$ 在右下角取盒内最小值。两段证书排除每个共同偏移。若 $C$ 与紧扫掠凸包不交，严格凸分离会给出一条全窗证书。判据也覆盖线段或单点盒，仍要求包含两端速率与休眠零点。盒为空或时间窗只含一个时刻时，等价式两侧均不成立。[闭矩形的统一分离证书](lean:D5/S3/Geometry/ProbabilityTransport/FirstPrimeRectangleCertificate.exactly_two_uniform)

**抽象截断双曲正弦模型最少需要多少次读数？** 对任意有限组 $n$ 个互异的正钟率 $s_i$ 和给定的偏移上界 $b$，在抽象的 $F$ 公式中，取足够晚的 $T$，用 $0\le j<n$ 的 $n$ 个命令 $T+j$ 即可同时稳定恢复表和偏移。两张表的总和均为一，允许零格，比较表还可以含负数。若第一张表非负、两偏移的绝对值至多为 $b$，且最大的均值差为 $\eta$，则偏移差及每格的误差都至多为 $C\eta$，其中 $C$ 取决于所选命令和偏移上界。

晚时刻的各钟率均已激活。记 $A_i^\pm=p_i e^{\pm s_i\Delta}$、$V^\pm_{ji}=e^{\pm j s_i}$、$D_T=\operatorname{diag}(e^{-Ts_i})$。用 $(4/J)D_T(V^+)^{-1}$ 乘均值向量，得到 $A^+-4D_T(V^+)^{-1}V^-D_T A^-$。各正钟率互异，保证 $V^+$ 可逆。对正指数振幅，在比较偏移处计算 $\sum_i A_i^+e^{-s_i\Delta'}-1$，各项同号，因而在允许区间内有一个与 $|\Delta-\Delta'|$ 成正比的下界。控制偏移后即可控制逐格误差。负指数振幅对偏移和单格质量满足 Lipschitz 界，乘矩阵后的贡献随 $e^{-2T\min_i s_i}$ 衰减。选取足够晚的 $T$，就能将这一项吸收到误差估计中。

当 $b>0$ 且 $n\ge1$ 时，同时辨认严格正的归一化表和共同偏移，最少需要 $n$ 次精确总体均值。上面的固定命令给出上界。为证下界，从任意严格正表和任意允许的偏移出发，记录确定性策略实际选择的 $m<n$ 个命令。取这些命令的系数行，再加一行全为一来约束总质量，必要时补零行得到方阵。只要存在补入的零行，方阵必定奇异，证明不需用到系数关于偏移的连续性。如果方阵在起始偏移处奇异，沿非零核方向小幅改变质量。如果方阵可逆，在允许区间内取任意近的不同偏移，用该处的逆矩阵解出具有相同读数和总质量的表。系数对偏移连续，新的表可保持严格为正并任意逼近原表。两种构造都保持精确读数一致：只要前面的读数相同，策略就会选同一命令，矩阵对应的行便保证下一读数也相同。偏移区间端点可向区间内部移动。这里各格质量只受总和为一的约束。 [自适应下界](lean:D5/S3/Geometry/ProbabilityTransport/AdaptiveOffsetBudget.adaptive_transcript_collision) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/acd1d41ff97e6db4eadb2fb208529f07658eee83/Blueprint/D5/S3/Geometry/ProbabilityTransport/AdaptiveOffsetBudget.md)

上界适用于这些命令下抽象公式的总体均值。当钟率至少有两个时，物理首素数窗口的长度为 $\log 3-\log 2<1$，容不下两个相距一个单位的命令。窗口内的最少精确读数由前述自适应策略达到。 [Lean 定理](lean:D5/S3/Geometry/ProbabilityTransport/LateRateDelayStability.exists_late_uniform_stable_schedule) · [证明蓝图](https://github.com/the-omega-institute/trureturing/blob/e6e5b2f28e5f4aad332bd481b9f4675e0be9cb7c/Blueprint/D5/S3/Geometry/ProbabilityTransport/LateRateDelayStability.md)

<a id="jump-native-clock-crossing-bound"></a>

**单门和两步门的素数贡献几乎相等时，有多少路径还能在中途把快钟换成慢钟？** `MODEL` 沿用[大壮门的被动计时](#jump-native-two-gate-clock-coupling)，两腿的钟率均在 $[0,1]$，未知联合分布可任意。与整对钟率独立的零点在两腿共用，全谱宽度为一且未经归一化。两条边缘须等于单门钟群的分布。在 $L<t<\log3$ 读素数 $2$ 的校准贡献，$L=\log2$。令 $d$ 为单门减双门的素数项除以 $J=L/\sqrt2$，$q=L/t$。对每个钟率对 $(x,y)$，相应的差为
$$
\frac{f(x)+f(y)}2-f\big((x+y)/2\big),\qquad f(x)=\sinh((tx-L)_+).
$$

`ARGUED` 给定余量 $g>0$。若较慢钟至多为 $q-g$、较快钟至少为 $q+g$，则该对的差至少为 $tg/2$。把 $f$ 写为 $t(x-q)_+$ 与凸余项之和可见这一点。对于 $x\le q\le y$，折线项在中点的凸性差恰为 $t\min(q-x,y-q)/2$。所以隔着这个余量跨阈的概率至多为 $2d/(tg)$。已经都在快区的钟也有限制：当 $\min(x,y)\ge q+g$ 时，整个区间上的 $f''$ 至少为 $t^2\sinh(tg)$。从 $f$ 中减去二次函数 $t^2\sinh(tg)x^2/2$ 再用中点凸性，得
$$
\mathbb E\!\left[(X_1-X_2)^2\mathbf1_{\{\min(X_1,X_2)\ge q+g\}}\right]\le
\frac{8d}{t^2\sinh(tg)} .
$$
例如取 $t=4L/3$ 和 $g=1/20$。若已将 $d$ 的上界测为 $0.001$，则一腿至多 $0.70$、另一腿至少 $0.80$ 的概率小于 $0.044$。若在同一个误差保证下两个校准素数项的绝对误差均至多为 $\epsilon$，可用读得的归一化差加 $2\epsilon/J$ 作为 $d$ 的上界。

<a id="jump-native-clock-cubic-equality"></a>

**能否在第一个素数跃点以前检验每一拍的两腿是否同速？** `MODEL` 在[单门与双门的计时实验](#jump-native-two-gate-clock-coupling)中，两腿速率 $X_1,X_2\in[0,1]$ 均与单门速率 $X$ 同分布，允许任意配对。令 $S=(X_1+X_2)/2$。采用未归一化宽度一全谱 $Y$，两腿共用同一独立零点，比较单门减双门的曲线 $\mathbb E[Y(tX)-Y(tS)]$。由[素数前的对数展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)，$t\log t$ 项系数为零，因为 $\mathbb EX=\mathbb ES$。记 $t^3\log t$ 的系数为 $C$，则
$$
32C=\mathbb E\big[(X_1+X_2)(X_1-X_2)^2\big].
$$
这是因为 $12C=\mathbb EX^3-\mathbb ES^3$，而两数立方的均值减去均值的立方恰为 $3(x+y)(x-y)^2/8$。

`ARGUED` 因此 $C\ge0$，且 $C=0$ 当且仅当两腿几乎处处同速。$X_1+X_2\ge|X_1-X_2|$ 还给出 $\mathbb E|X_1-X_2|\le(32C)^{1/3}$。等概率取 $(d,0)$ 或 $(0,d)$ 即取等，任意 $0<d\le1$ 均可。若两腿速率都至少为 $\eta>0$，则均方根钟率差至多为 $\sqrt{16C/\eta}$。例如用 $3/5,4/5$ 的等权边缘，错配率为 $r$ 时 $C=7r/4000$。这些界使用已取得的对数系数；由有限延迟数据提取它还需[六点差分的读数误差界](ch03-s04-s09-s01-prime-jump-calibration.md#jump-six-delay-third-clock-moment)。

<a id="jump-native-single-delay-clock-sharing"></a>

**在同一延迟各读一次总体均值，怎样检验两段是否共用钟率？** `MODEL` 大壮门 $G$ 的两次作用与单门 $D$ 在每个旋子上有同一端点。给单门总时长 $t$，给两段各 $t/2$。在一次记录中沿途使用同一个与钟率独立的带符号零点纵标，钟只积累标量相位。设直接路径的钟率 $X$ 与两段的钟率 $X_1,X_2\in[0,1]$ 各自同分布，允许两段任意相关。记 $S=(X_1+X_2)/2$，比较两个总体的未归一化均值 $\Delta(t)=\mathbb E Y(tX)-\mathbb E Y(tS)$，其中 $Y(s)=2\sum_{\gamma>0}\cos(\gamma s)/(1+\gamma^2)$，纵标计重。[大壮门的端点及钟的接续方式](#jump-native-two-gate-clock-coupling)

`ARGUED` 取 $0<t\le 1/10$。在 $0<s\le t$ 上，首个素数信号之前的显式公式与 $|Y(s)|<0.047$ 给出
$$
Y''(s)\ge m(t)=\frac{1}{2\sinh t}-2\cosh(t/2)-0.047>0 .
$$
从 $Y(s)$ 减去 $m(t)s^2/2$ 所得函数在 $(0,t]$ 上凸，依连续性也在 $[0,t]$ 上凸。因此，把两端 $tX_1,tX_2$ 与其中点比较，再取期望，得到
$$
\Delta(t)\ge \frac{m(t)t^2}{8}\,\mathbb E (X_1-X_2)^2 .
$$
固定这一延迟，两个精确均值相等当且仅当两段钟率几乎处处相同。在 $t=1/10$，平方差前的系数大于 $0.0036777$。若两组均值的测量各有至多 $10^{-6}$ 的绝对误差且读到同一值，两段钟率差的均方根小于 $0.02332$。这是对校准过的两个总体均值的误差要求。把标量相位解释为实验室的固有时，还需给定仪器与世界线的对应关系。[素数前的显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

<a id="jump-clock-local-entropy-of-legs"></a>

**两段钟率相差多少，会在接近零延迟的读数中留下什么？** `MODEL` 使用等时两段的被动钟，单门钟率 $X$ 与两段钟率 $X_1,X_2\in[0,1]$ 各自同分布，按宽度一的中心谱权重抽取与整对钟率独立的带符号纵标，一次记录沿用该纵标。令 $S=(X_1+X_2)/2$，以未归一化全谱读数比较 $\Delta(t)=\mathbb E[Y(tX)-Y(tS)]$。记 $h(x)=x\log x$，补定义 $h(0)=0$。因为 $\mathbb E X=\mathbb E S$，两边相同的 $t\log t$ 项及解析部分的一次项消去。剩余右斜率为
$$
\Gamma=\lim_{t\downarrow0}\frac{\Delta(t)}t
=\frac12\mathbb E\!\left[\frac{h(X_1)+h(X_2)}2-h(S)\right].
$$
在 $0<t\le1/2$，$Y(s)-h(s)/2$ 的二阶导数绝对值至多为 $3$。两端与中点之差的二阶余项估计给出 $|\Delta(t)/t-\Gamma|\le 3t\,\mathbb E(X_1-X_2)^2/8$，允许任一段钟停走。[短延迟对数展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) · [二阶导数界](ch03-s04-s09-s01-prime-jump-calibration.md#jump-mean-clock-three-samples)

`ARGUED` 令 $\mu=\mathbb E S>0$，$d=\mathbb E|X_1-X_2|$，$f(u)=[(1+u)\log(1+u)+(1-u)\log(1-u)]/2$，端点取连续值。对 $S>0$ 记 $u=|X_1-X_2|/(2S)$，其余处取 $u=0$。逐对代入得到 $2\Gamma=\mathbb E[Sf(u)]$。以 $S/\mu$ 给每对钟率加权后，$u$ 的均值为 $d/(2\mu)$。由凸性及 $f''(u)=1/(1-u^2)\ge1$ 得
$$
\Gamma\ge\frac{\mu}{2}f\!\left(\frac d{2\mu}\right)\ge\frac{d^2}{16\mu}.
$$
所有可行的 $d$ 都满足 $d\le2\min(\mu,1-\mu)$。以相同概率交换两定值 $\mu\pm d/2$，即在只给定 $\mu,d$ 的整个可行范围取到第一道下界。若 $\mu=0$，两钟率均为零。

这个斜率还有一种可以直接从有序钟率对抽样的解释。使用上述加权分布，再以概率 $X_1/(2S)$ 标记第一段，否则标记第二段。两标签的边际概率都为 $1/2$。给定有序对时，标签分布相对均匀分布的相对熵为 $f(u)$。因此有序对与标签间的互信息（自然对数）为 $2\Gamma/\mu$。这里的标签由另一道随机抽样生成。实验上读到这一互信息，需要实际执行该抽样并记录标签。

<a id="jump-clock-finite-catalogue-curvature"></a>

**有限零点目录会把同一次钟率比较的符号读反吗？** `MODEL` 在等时两段实验中，$X_1,X_2\in[0,1]$ 各与直接路径钟率 $X$ 同分布，$S=(X_1+X_2)/2$。同一独立零点纵标贯穿一次记录。设非空目录列全 $0<\gamma\le H$ 的纵标并计重，直接截断全谱和，记 $Y_H(s)=\sum_{0<\gamma\le H}2\cos(\gamma s)/(1+\gamma^2)$。比较 $\Delta_H(t)=\mathbb E[Y_H(tX)-Y_H(tS)]$。在 $0<t<\pi/(2H)$，和中每个余弦在 $[0,t]$ 上严格凹。只要两段钟率有正概率不同，就有 $\Delta_H(t)<0$。[两段钟率的接续实验](#jump-native-two-gate-clock-coupling)

`ARGUED` 取两钟率 $(0,1)$ 与 $(1,0)$ 各半，故 $S=1/2$。固定 $H$，逐项展开得到 $\Delta_H(t)=-M_{2,H}t^2/8+O_H(t^4)$，其中 $M_{2,H}=\sum_{0<\gamma\le H}2\gamma^2/(1+\gamma^2)>0$。对全谱应用 $Y(s)=A(s)+\tfrac12\sinh(s)\log s$ 的局部展开，取 $[Y(0)+Y(t)]/2-Y(t/2)$，得到 $\lim_{t\downarrow0}\Delta(t)/t=(\log2)/4$。因此，对 $\Delta_H(t)/t$ 先缩短延迟再增大目录，极限为零；交换顺序，极限为 $(\log2)/4$。[全谱在零延迟附近的展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

还有一个可核算的有限设置。令 $s_H=H+1/2$，$U(H)=1/s_H+1/(s_H-1)+\tfrac12\log(s_H/(2\pi))$。每条未归一化均值的尾误差至多 $2U(H)/H$，故差值的尾误差至多 $4U(H)/H$。取 $H=10^4$、$t=1/10$，得到尾误差小于 $0.001475$。对上述交替钟，显式公式给 $Y''>2.942$ 于 $(0,1/10]$，故 $\Delta(t)>2.942t^2/8>0.003677$，此时有限目录已保证 $\Delta_H(t)>0.00220$。若仪器只在所保留的纵标中采样，需先把条件余弦均值乘回所保留的总权重。[纵标尾界](ch03-s04-s09-s01-prime-jump-calibration.md#jump-observer-clock-spectral-sampling)

<a id="jump-clock-integrated-memory-partitions"></a>

**即使每次到达都准时，有限记忆窗会漏掉多大的途中钟差？** `MODEL` 令 $v(u)\in[0,1]$ 为一条随机路径上的钟率，$u\in[0,1]$ 为归一化主时，假定钟率关于路径与时刻联合可测。记 $Q(a)=\int_0^a v(u)\,du$、$S=Q(1)$。设参考实验从同批路径抽取一条，再在独立均匀时刻 $U$ 读取所在记忆窗的平均钟率，并按此常数运行全程。从整个区间起，每级都等分上级的每个窗。在第 $n$ 级网格中，记这一窗平均值为 $V_n$，瞬时读数为 $V=v(U)$。在途实验则以实际的积分钟率 $S$ 驱动全程相位。两种实验都按宽度一的中心谱律抽取与路径独立的纵标，并在一条记录中沿用它。[等时两段的钟读数](#jump-native-two-gate-clock-coupling)

`ARGUED` 固定 $t=1/10$，令 $D_n=\mathbb E[Y(tV_n)-Y(tS)]$，$D_\infty=\mathbb E[Y(tV)-Y(tS)]$。由显式公式，未归一化读数在 $(0,t]$ 满足 $Y''\ge m=2.942$。每个父窗的平均钟率是两个子窗均值的中点，故 $0=D_0\le D_1\le\cdots$。对几乎每条路径，二分平均几乎处处收敛到瞬时值。因为 $Y$ 有界连续，$D_n\uparrow D_\infty$。在每个窗内对凸函数 $Y(s)-ms^2/2$ 应用詹森不等式，可得
$$
D_\infty-D_n\ge\frac{mt^2}{2}\,\mathbb E(V-V_n)^2.
$$
于是 $D_\infty=0$ 当且仅当几乎每条路径上的钟率在几乎所有时刻都为该路径自己的常数。在任一固定网格上，每窗前半段用钟率 $0$、后半段用 $1$，便有 $D_n=0$，细分一级却能读出不同。

途中累计钟还满足
$$
|Q(a)-aS|^2\le a(1-a)\int_0^1(v(u)-S)^2\,du,\qquad
\mathbb E\sup_{0\le a\le1}|Q(a)-aS|^2\le\frac{D_\infty}{2mt^2}.
$$
第一式对函数 $\mathbf1_{[0,a]}-a$ 和 $v-S$ 用柯西不等式即得；两段各半、钟率依次为 $0,1$ 时在 $a=1/2$ 取等。第二式用 $a(1-a)\le1/4$ 和 $n=0$ 的窗内方差界。设窗宽 $b=2^{-n}$，$Q_n$ 为窗端点间的线性插值。在窗内相对位置 $z$ 处，$Q-Q_n$ 等于 $bz(1-z)$ 乘以两侧的平均钟率之差，故 $|Q-Q_n|\le b/4$。将上式应用于窗平均钟率后，用三角不等式得到 $(\mathbb E\sup_a|Q(a)-aS|^2)^{1/2}\le\sqrt{D_n/(2mt^2)}+b/4$。上述每窗钟率从零切到一的例子在 $D_n=0$ 时恰达到这项 $b/4$。[素数前显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

<a id="jump-clock-two-rate-single-zero-switch"></a>

**只允许两种钟率时，能从一次相干探测中读出中途有没有换钟吗？** `MODEL` 在等时两段的被动钟实验中，钟率取已知两值 $x<y$，令 $d=y-x$，$S=(X_1+X_2)/2$。选一对已标定的零点纵标 $\pm g$，一次记录由同一纵标驱动两段和速率为 $x$ 的参考臂。平衡合束器读相对相位，对其中一端口有 $p=(1-\cos[gt(S-x)])/2$。这一步要求两臂相干、干涉可见度为一且端口零相位已经校准。两种纵标符号给相同的概率。[两段钟与零点制备](#jump-native-two-gate-clock-coupling)

`ARGUED` 令 $gt=2\pi/d$。两段相同时，$S=x$ 或 $y$，该端口必定无计数。两段不同时，$S=(x+y)/2$，该端口必定有计数。因此这个二值结果逐次记录是否换钟，适用于任意两钟率的联合分布。单门即使每次重新选择 $x$ 或 $y$，在该端口也始终无计数。对于 $\nu=1/3,1/2$ 的有理弧钟率 $4/5,3/5$，所需 $gt=10\pi$。

设实际增益和延迟的乘积误差为 $|\delta|\le\eta$，参考臂跟随实际乘积运行。相位误差至多 $d\eta$。若 $d\eta\le\pi$，每条记录误判的概率至多 $\sin^2(d\eta/2)$。在上述有理例中取 $\eta=0.1$，误判概率小于 $10^{-4}$。作 $300$ 次独立同制备试验，若该端口一次也未计数，则由零计数概率 $(1-p)^{300}$ 得到换钟比例的单侧 $95\%$ 置信上限 $1-0.05^{1/300}+10^{-4}<0.01004$。此处实验主动选取同一零点对，因而每条记录都使用上述增益。

<a id="jump-clock-parity-without-reference"></a>

**纵标符号没有记录，参考臂也不能跟随它时，哪些双钟率仍可逐次判别换层？** `MODEL` 两段各用一半主时，钟率只能取已知的 $0\le x<y\le1$。一次记录保持同一个纵标，正负两个符号等概率。置 $d=y-x$、$\theta=gt>0$，$g$ 为已选纵标的绝对值。在无标记的平衡合束器上，钟率 $z$ 的余弦读数为 $\cos(\theta z)$。额外施加共同的仪器相位 $\beta$ 并对纵标符号求均值，只会把读数乘以 $\cos\beta$。要求两种同层记录（$z=x,y$）必到同一端口，跨层记录（$z=(x+y)/2$）必到另一端口。[等时两段实验](#jump-native-two-gate-clock-coupling)

`ARGUED` 取仪器相位为零。条件要求 $\theta x=\pi a,\ \theta y=\pi b$，其中 $a,b$ 是同奇偶的整数。中点的端口相反当且仅当 $b-a=2k$ 且 $k$ 为正奇数。因此可行设置恰为
$$
\theta=\frac{2\pi k}{d},\qquad k\ {\rm odd},\qquad 2k\,\frac{x}{d}\in\mathbb Z .
$$
若 $x/d=p/q$ 为最简分数，就需 $q\mid 2k$。存在奇数解当且仅当 $4\nmid q$，此时最小的 $k$ 为 $q/\gcd(q,2)$。无理比值不能在有限设置上达到这种确定性读出。对于 $x=3/5,y=4/5$，$x/d=3$，取 $\theta=10\pi$ 就足够。对 $x=1/10,y=1/2$，$x/d=1/4$。任何奇数 $k$ 的候选设置都使三个余弦均为零，两个端口各占一半。若让参考臂实际积累同一带符号纵标驱动的相位 $\pm\theta x$，则读到 $\cos[\theta(z-x)]$，所有两速组都能在 $k=1$ 判别。这一可行性条件取决于观察者保留和补偿了哪一个相位参考。

<a id="jump-clock-reference-marginal-error"></a>

**参考钟的制备稍有偏差，会影响“两段同速”的判断多少？** `MODEL` 两段各占一半主时，钟率在 $[0,1]$ 内。令 $R$ 等概率取两段之一的钟率，$S=(X_1+X_2)/2$。直接路径另按分布 $P$ 抽取 $X$，实测其与 $R$ 的分布 $Q$ 之间的一阶 Wasserstein 距离至多为 $\epsilon\le1$。即能把两个分布配对，使平均绝对钟率差至多为 $\epsilon$。沿途保留同一独立的带符号纵标。取 $t=1/10$，实际比较 $D=\mathbb E[Y(tX)-Y(tS)]$，理想的随机段参考给 $J=\mathbb E[Y(tR)-Y(tS)]$。[短延迟零点谱的曲率及单调性](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

`ARGUED` 记 $\omega_t(u)=Y(0)-Y(tu)$。在 $[0,t]$ 上 $Y$ 递减且凸。长度为 $tu$ 的降幅以从零开始时最大，故 $|Y(tx)-Y(ty)|\le\omega_t(|x-y|)$。$\omega_t$ 递增且凹，取上述配对再用詹森不等式即得 $|D-J|\le\omega_t(\epsilon)$。取 $P=\delta_0,\ Q=\delta_\epsilon$ 可达此误差。如果还测得两路均值 $\widehat D$ 的差值误差至多为 $e$，曲率界 $Y''\ge m=2.942$ 给出
$$
\mathbb E (X_1-X_2)^2\le\frac8{mt^2}\,[\widehat D+e+\omega_t(\epsilon)] .
$$

短延迟展开给 $\omega_t(\epsilon)=(t\epsilon/2)\log(1/\epsilon)+O_t(\epsilon)$。即使参考与随机段的均值相同，也可有这一误差量级。取 $P=(\delta_0+\delta_1)/2$，$Q=(\delta_\epsilon+\delta_{1-\epsilon})/2$，其中 $0<\epsilon<1/2$。有序配对给 $W_1=\epsilon$，两者均值均为 $1/2$。零附近那半份读数贡献 $(t\epsilon/4)\log(1/\epsilon)+O_t(\epsilon)$，靠近单位速率的另一半贡献 $O_t(\epsilon)$。若两种制备的钟率都有共同正下界 $a$，则 $Y'$ 在 $[ta,t]$ 有界，读数偏差至多为 $t\sup_{[ta,t]}|Y'|\,\epsilon$。[零延迟附近的对数项](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

<a id="jump-clock-switch-absolute-calibration"></a>

**把弧参数固定在 $1/3$ 和 $1/2$ 时，零点谱的一次短延迟比较能估计几成路径换了层吗？** `MODEL` 这两层的钟率分别为 $4/5,3/5$。沿用同一独立纵标各走 $t/2$，记 $r=\Pr(X_1\ne X_2)$。两段钟率各自与单门钟率同分布，所以两种换层方向各占 $r/2$。在总延迟 $t=1/10$，单门减两段的未归一化全谱读数恰为 $rK$，其中
$$
K=\tfrac12[Y(0.06)+Y(0.08)]-Y(0.07).
$$
同层记录的贡献逐项消去。两种换层记录都以有效钟率 $7/10$ 运行。[大壮门的被动钟实验](#jump-native-two-gate-clock-coupling)

`ARGUED` 令 $a=0.06,b=0.08$，$w(s)=\min(s-a,b-s)/2$。两次积分得 $K=\int_a^b w(s)Y''(s)\,ds$，其中 $\int_a^b w=1/20000$。显式公式给 $Y''=Y+A$，其中 $|Y|<0.047$，$A(s)=e^{s/2}/(2\sinh s)-2\cosh(s/2)$。第一项的对数导数为 $1/2-\coth s<0$，故 $A$ 递减。[首个素数信号之前的显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

`CERT` 将 $[a,b]$ 等分成 $1000$ 格。在每格 $[l,h]$ 取权重 $(h-l)(w(l)+w(h))/2$，分别乘以 $A(h)$ 和 $A(l)$ 再求和。这两项给 $\int wA$ 的下界和上界，分别向外舍入为 $0.0002706740$ 和 $0.0002707772$。可用 $e^z$ 的十二次泰勒多项式复算，并以 $z^{13}/[13!(1-z/14)]$ 限制正参数余项，用倒数求负指数。计入 $Y$ 的积分误差 $0.047/20000$ 后，
$$
0.00026832<K<0.00027313.
$$
例如两条路线各自的均值误差不超过 $10^{-6}$，观测差为 $0.000135$，则 $0.486<r<0.511$。这一换层比例区间同时计入两路读数误差和无穷谱标定误差。
