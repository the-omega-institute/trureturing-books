# D.5.20 同弧钟时分配与路径记录

## D.5.20.1 终点钟读数、离散差与有向面积

<a id="schedule-rational-clock-dispersion"></a>

**[有理极小圆弧分配](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget)在每个时刻都满足平方和一。走完整条路后，两项平均读数在什么条件下仍满足同一个等式？** `MODEL` 采用书中的随行钟标定，取光速为一。令 $r=2\nu/(1+\nu^2)$ 为沿导轨的空间速率，$q=(1-\nu^2)/(1+\nu^2)$ 为钟速，其中 $0\le\nu\le1$。按实验室时长 $T$ 均匀抽样。设 $M=(Q,R)=(\tau/T,\ell/T)=\mathbb E(q,r)$，分别由沿途固有时与路程得到。

`ARGUED` 在两个独立均匀时刻读取参数 $u,v$。将有理分式通分，得到
$$
\Delta=1-Q^2-R^2
=2\,\mathbb E\frac{(u-v)^2}{(1+u^2)(1+v^2)}.
$$
这是两时刻单位圆读数的平均平方弦长的一半。故平均读数仍在单位圆上，当且仅当分配几乎处处恒定。还有 $\operatorname{Var}(\nu)\le\Delta\le4\operatorname{Var}(\nu)$：分母介于一与四，两次独立抽样的平方差均值是方差的两倍。用集中于一或零附近的两个不同有理值可分别逼近两端的系数。

若一条路先后使用两段，时长占比为 $p,1-p$，段内平均向量和亏量分别记为 $M_j,\Delta_j$。将两段合起来恰得
$$
\Delta=p\Delta_1+(1-p)\Delta_2+p(1-p)\|M_1-M_2\|^2 .
$$
末项只需两段的钟面读数与路程就能算出，给出了拼接时用一个恒速步骤替代两段所遇到的偏差。

<a id="schedule-four-rates-endpoint-clock-match"></a>

**同一条导轨、同一实验室总时长、同一终点固有时，能由两套完全不同的[有理速率](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget)实现吗？** `MODEL` 在平直惯性实验室取总时长一、光速一，只固定两个端点事件，中途经过各处的时刻由速率调度决定。两钟从同一起点向前行进，瞬时读数 $(r,q)$ 分别为空间速率和固有时速率，满足 $r^2+q^2=1$。以下时间份额均按实验室时钟计。

| 路线 | 第一段 $(r,q)$ 与时间份额 | 第二段 $(r,q)$ 与时间份额 |
| --- | --- | --- |
| 甲 | $(5/13,12/13)$，$13/48$ | $(4/5,3/5)$，$35/48$ |
| 乙 | $(3/5,4/5)$，$35/48$ | $(12/13,5/13)$，$13/48$ |

`ARGUED` 对两行分别求加权和，路程与固有时都为 $11/16$，故两钟在同一导轨上同时到达同一点。若将同一个零点频率只耦合到总固有时，终点相位逐频相同。若另记速率平方的时间平均，甲比乙大 $7/520$。两路线异速的时间分布由此可以区分。

为何四个速率已经足够？若所有可能速率预先给定且至多有三个，则对应的三个不同圆点不共线。总时长、路程与固有时唯一决定这三点的时间份额。圆上四个不同点的四个时间份额只有三个独立线性约束，恰有一个可能的差分方向。表中的两行在这个方向上给出了非负、归一且支撑互不相交的具体解。时间份额本身仍容许重新排列分段。

<a id="schedule-clock-spatial-signed-order-area"></a>

**[终点钟与路程](#schedule-four-rates-endpoint-clock-match)相等时，怎样从沿途记录中读出两段的先后？** `MODEL` 在同一导轨上记累积路程 $X$ 和累积固有时 $\Theta$，均从零开始。在 $(X,\Theta)$ 读数平面记录有向面积 $A=\tfrac12\int(X\,d\Theta-\Theta\,dX)$。用直线弦把终点接回原点，这段弦在积分中贡献零。实验所需输入是随时间登记的两个读数。

`ARGUED` 若一段 $P$ 的终点读数向量为 $D_P$，再走 $Q$ 时须把第二段记录平移 $D_P$。因此
$$
A(PQ)=A(P)+A(Q)+\tfrac12\det(D_P,D_Q).
$$
对两个恒速段，每段自身的面积为零。互换次序保留总路程和总固有时，把面积变为相反数。例取两段 $(r,q)=(3/5,4/5),(4/5,3/5)$，各走半拍。两种顺序的终点均为 $(7/10,7/10)$，先慢后快的面积是 $-7/200$，先快后慢则是 $7/200$。以终点的线性和替代路径拼接时，丢失的正是这个有向行列式项。

## D.5.20.2 共用零点与行程顺序的有限读数

<a id="schedule-two-segment-shared-zero-covariance"></a>

**[快慢两段倒置](#schedule-clock-spatial-signed-order-area)后，总固有时逐频相等。若观察者在半拍处切开，共用一个零点还能留下什么？** `MODEL` 两个半段的钟速分别为 $4/5,3/5$，两路的施行顺序相反。甲减乙的分段钟差为 $D_1=1/10,D_2=-1/10$。用同一带符号纵坐标 $\gamma$ 对这两个差值分别做带参考的相位测量，每段的正交分量读数 $Y_j$ 取 $\pm1$，其条件均值为 $\sin(g\gamma D_j)$。两件探针在给定 $\gamma$ 后独立制备。总路程和总固有时相同，合并路径的相对相位恒为一。

`ARGUED` 配对使两项单独的均值为零。共用纵坐标时，乘积的均值却是
$$
\mathbb E(Y_1Y_2)=-\mathbb E\sin^2(g\gamma/10)
=-\frac{1-F_\eta(g/5)}2 .
$$
若各段独立抽取零点，乘积均值为零。依[全谱显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)，共用零点的协方差在 $g=5\log2$ 遇到首个正素数折点，右导数减左导数为 $\eta\log2/(10Z\sqrt2)$。检验需要保留每次实验的两段配对记录；只留下两份独立的均值会丢失这项关联。

<a id="schedule-palindrome-clock-order-moment"></a>

**两条路径若连[钟与路程的有向面积](#schedule-clock-spatial-signed-order-area)都相同，还能记录什么？** `MODEL` 取一拍时长为一，使用 $a=(r,q)=(3/5,4/5)$ 与 $b=(4/5,3/5)$。甲依次走四分之一拍 $a$、半拍 $b$、四分之一拍 $a$；乙把 $a,b$ 全部交换。两条路每种速率各用半拍，终点都是 $(X,\Theta)=(7/10,7/10)$。两个速率调度都关于半拍对称，拼接行列式中每项都有一个倒序项，故有向面积均为零。

`ARGUED` 令 $U(t)=5[X(t)-\Theta(t)]$。实验室时间也能由 $t=5[X(t)+\Theta(t)]/7$ 复原。在甲上，$U'$ 在三段分别是 $-1,+1,-1$；乙上的值逐点取反。当场积累一个带时间权的数 $C=\int_0^1 t\,U(t)\,dt$。因为 $U(0)=U(1)=0$，分部积分给出
$$
C=-\tfrac12\int_0^1 t^2 U'(t)\,dt.
$$
甲的积分结果为 $C=1/32$，乙为 $-1/32$。所以总路程、总固有时、速率出现的时间份额与有向面积全都相同时，一个保留先后权重的沿途读数仍能分出两种调度。

<a id="schedule-hurwitz-finite-path-clock-condition"></a>

**要让[六十四门](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-uniform-two-step-source)中所有同拍数、同端点的路线严格等时，需要逐条检查任意长的历史吗？** `MODEL` 用二十四个带符号赫维茨旋子作顶点。一次门从 $x$ 可到除 $-x$ 外的每个点，也可停在 $x$。规定一步计时 $W(x,y)$ 只依赖这两个标签，连续行走的计时可加。实验要求任意两个相同起终点的两步走法总计时相等。

`ARGUED` 比较 $x,x,y$ 与 $x,y,y$，可知每处等待都耗同样的时间 $c$。将每一步减去 $c$ 得 $d$。比较等待和往返得 $d(x,y)=-d(y,x)$；若直边 $x\to z$ 存在，比较经 $y$ 的两步路与先在 $x$ 等待再至 $z$，得 $d(x,y)+d(y,z)=d(x,z)$。固定北极 $p$，取 $\phi(x)=d(p,x)$（$x\ne-p$）。对南极置 $\phi(-p)=d(p,t)+d(t,-p)$，其中任取 $t\ne\pm p$；两步条件保证这个值与 $t$ 无关。三角关系给出非南极端点间的边值，经过南极的边由定义和反对称性确定。于是所有可走的边都满足
$$
W(x,y)=c+\phi(y)-\phi(x).
$$
反过来，每条 $m$ 步路径的总时长都等于 $mc+\phi(\mathrm{终})-\phi(\mathrm{始})$。这给出两步实验充分且必要的理由。若还要求反向走同一条边耗时相同，顶点势只能为常数，所有边就等时。若再要求同一条边走一步与插入一次等待走两步也等时，则 $c=0$；在每步计时非负的条件下，正反两步均只能为零。比较一次与两次正交转弯时，必须明确一次转弯占用的拍长与本实验中的一步门如何对应。

<a id="schedule-arbitrary-finite-clock-signature"></a>

**保留[有向面积及更高阶记录](#schedule-palindrome-clock-order-moment)，读到某一固定阶就足以确定所有路径吗？** `MODEL` 时长一，以 $a=(3/5,4/5)$、$b=(4/5,3/5)$ 作为两种恒定的 $(r,q)$。第零对调度 $P_0,Q_0$ 各用一个设置 $a,b$。构造下一对时，各把原调度压入半拍且保持速率，按 $P_m Q_m$ 与 $Q_m P_m$ 拼接。记录由 $dX,d\Theta$ 依时序组成的各阶迭代积分；第零阶约定为一。

`ARGUED` 切分有序积分域可知，拼接的积分序列按张量乘法相乘。压入半拍使第 $j$ 阶分量乘 $2^{-j}$。若两序列 $S,T$ 至 $m$ 阶相同，则倒序拼接之差 $ST-TS=(S-T)(T-1)-(T-1)(S-T)$ 至 $m+1$ 阶都为零。归纳可知 $P_m,Q_m$ 在所有不高于 $m$ 阶的读数上一致。

要找到实际有别的下一项，取 $u=5(r-q)$，在 $P_m$ 的第 $j$ 个等长小格上它等于 $-(-1)^{b(j)}$，其中 $b(j)$ 为二进制一的个数。利用 $\sum_{j<2^m}(-1)^{b(j)}z^j=\prod_{k=0}^{m-1}(1-z^{2^k})$ 在 $z=1$ 处的 $m$ 重零点，逐格积分得到
$$
\int_0^1 t^m u_{P_m}(t)\,dt=(-1)^{m+1}m!\,2^{-m(m+3)/2}.
$$
$Q_m$ 给出相反数。这里 $dt=5(dX+d\Theta)/7$、$u\,dt=5(dX-d\Theta)$，故该积分是 $m+1$ 阶读数的线性组合。每给定一个有限读出阶数，都能用有理速率和二进制分点造出一对到该阶完全相同的走法。

<a id="schedule-hurwitz-finite-clock-stability"></a>

**[两步等时检验](#schedule-hurwitz-finite-path-clock-condition)若每次只精确到 $\epsilon$，怎样把误差传到长路线？** `MODEL` 假设相同起终点的任何两条两步路径，真实总计时之差的绝对值至多为 $\epsilon$。固定 $p$ 和一处 $t\ne\pm p$。取 $c=W(p,p)$、$\phi(x)=W(p,x)-c$（$x\ne-p$），并置 $\phi(-p)=W(p,t)+W(t,-p)-2c$。

`ARGUED` 对端点均非南极的每条边，比较 $p,x,y$ 与 $p,p,y$，直接得到 $|W(x,y)-c-\phi(y)+\phi(x)|\le\epsilon$。对进入南极的非等待边，比较 $p,x,-p$ 与 $p,t,-p$，同样得到 $\epsilon$。对离开南极的非等待边，将 $t,-p,y$ 与 $t,p,y$ 比较，再用 $|W(p,t)+W(t,p)-2c|\le\epsilon$，给出 $2\epsilon$。对南极等待边，把 $p$ 与 $t$ 的等待、$t$ 与 $-p$ 的等待分别沿公共边比较，总误差至多 $2\epsilon$。故每步都满足
$$
|W(x,y)-c-\phi(y)+\phi(x)|\le2\epsilon .
$$
沿整条路相加，势差望远镜相消。一条 $m$ 步路的钟与标定值 $mc+\phi(\mathrm{终})-\phi(\mathrm{始})$ 相差至多 $2m\epsilon$，两条同端同拍路线相差至多 $4m\epsilon$。这些界直接使用两步实验的容差。

## D.5.20.3 用钟读数标定原生输运

<a id="schedule-native-unitary-flat-transport"></a>

**把[两步等时比较](#schedule-hurwitz-finite-path-clock-condition)改为比较整套指针或自旋输运，还能从短路径判定所有长路径吗？** `MODEL` 每顶点的探针空间维数相同，每一步 $x\to y$ 有一个酉矩阵 $U_{xy}$。以标定的参考相位比较两条两步路线的完整乘积，从 $x$ 经 $y$ 到 $z$ 按 $U_{yz}U_{xy}$ 记。保留等待步。

`ARGUED` 在参考点 $p$ 定义 $C=U_{pp}$，取 $G_x=U_{px}C^\dagger$（$x\ne-p$），故 $G_p=I$。对南极取 $G_{-p}=U_{t,-p}U_{pt}(C^\dagger)^2$，其中 $t\ne\pm p$。两步乘积相等保证它与 $t$ 无关。比较 $p,x,y$ 与 $p,p,y$，可得不涉及南极的边满足 $U_{xy}=G_y C G_x^\dagger$。进入南极的边由 $G_{-p}$ 的定义给出。比较 $t,-p,y$ 与 $t,p,y$，并用 $U_{tp}U_{pt}=C^2$，即得从南极出发的非等待边；最后用 $-p,-p,t$ 与 $-p,t,t$ 确定南极的等待矩阵。

沿路径依次相乘，中间的 $G_x^\dagger G_x$ 全部消去。因此任意 $m$ 步路线从 $x$ 到 $y$ 的输运都恰为 $G_y C^m G_x^\dagger$。反过来这个形式直接通过每项两步试验。判据适用于所比较的完整算子；只读普通指针时看不见的自旋总负号，需要相干参考单独读出。

<a id="schedule-finite-gain-flat-clock-alias"></a>

**对[两步计时](#schedule-hurwitz-finite-path-clock-condition)的差值 $D$，在若干个增益上都几乎观测不到暗端口，能给 $|D|$ 一个绝对上界吗？** `MODEL` 取配对泊松零点钟，端口概率为 $p_g(D)=[1-F_\eta(gD)]/2$。每个零点有正权重。在一个非零增益上精确测得零，要求每个 $\gamma gD$ 都是整周。对任何非零 $gD$，按高度计数的零点相位在圆上均分布，故这个精确条件迫使 $D=0$。

`ARGUED` 现在只规定有限个增益 $g_1,\dots,g_k$ 与任意正容差。先截取有限多个零点使剩余概率质量小于容差的一半。对保留的所有数 $g_j\gamma/(2\pi)$ 同时作整数逼近，便有任意大的整数 $D$ 使全部相位同时接近整周。若这些数有共同整周期，可直接取其倍数；否则同时逼近给出无界的回归序列。截断内各暗端口概率可以任意小，尾项对每个端口至多贡献尾质量。

此效应也能发生在整个带正计时的门图中。给一条原有边的时长增加 $D$，其余边共用一个正拍长。两步比较的差值只会是 $0,\pm D,\pm2D$。将原增益和它们的两倍一起纳入同时逼近，所有被测暗端口可共同小于容差，而某个真实的两步钟差仍达 $D$。有限精度固定增益的实验若要作全局计时推断，需要额外的延迟范围或另一种增益采样。

<a id="schedule-minimum-native-clock-comparison-bank"></a>

**[六十四门的同拍等时条件](#schedule-hurwitz-finite-path-clock-condition)给出了所有边的形式。究竟需要测多少个两步钟差？** `MODEL` 每条可行有向边（含等待）有一个未知实计时，允许比较两个同起终点的两步行程，每次得到一个标量差值。二十四个旋子各有二十三条出边，因此共有 $552$ 个未知量。

`ARGUED` 等时模型用一个拍长 $c$ 和二十四个顶点势表示，势的共同平移无影响，故模型维数为 $24$。要在线性比较下刻画这个子空间，至少需要 $552-24=528$ 个独立钟差。即使要求每边时长非负，在严格正的常数钟附近仍可沿未受约束的方向小幅扰动。

确实只需 $528$ 个。固定两极 $p,S=-p$ 与第三点 $t$。自由读取从 $p$ 出发的二十三条边，再加 $t\to S$。对其余每条边，只用下列一个同端比较：

| 待定边 | 第一条两步路 | 第二条两步路 |
| --- | --- | --- |
| $x\to y$，两端均非 $S$ 且 $x\ne p$ | $p,x,y$ | $p,p,y$ |
| $x\to S$，$x\notin\{p,t,S\}$ | $p,x,S$ | $p,t,S$ |
| $S\to y$，$y\notin\{p,S\}$ | $t,S,y$ | $t,p,y$ |
| $S\to S$ | $S,S,t$ | $S,t,t$ |

按表的顺序，每个等式唯一确定一个新的边值。它们同时通过便强制所有计时符合顶点势公式，证明下界可达。各比较容差若为 $\epsilon$，[相同的分步估计](#schedule-hurwitz-finite-clock-stability)给出同端 $m$ 步路线之间的 $4m\epsilon$ 上界。

## D.5.20.4 钟时分配、分区测量与端点校相 {#schedule-regional-rate-and-phase-calibration}

<a id="schedule-native-address-clock-ranks"></a>

**[端点钟的 $528$ 项比较](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-minimum-native-clock-comparison-bank)把走同一条边的不同门地址合在一起。若每个地址自带一只钟，需要多少比较？** `MODEL` 登记带符号的起始旋子 $x$ 与门地址 $g=(l,r)$，终点为 $T_gx=l x r^{-1}$。每个寄存器有 $64$ 种地址，所以总共有 $24\cdot64=1536$ 个局部时长。仍要求同拍数、同端点的所有地址历史等时。

`ARGUED` 任一条有向边上，先选一个地址作代表，分别与落到同一终点的其余地址比较。若只允许两步比较，可在两路之后接同一个等待地址。把每边地址的计时合并需要 $1536-552=984$ 个独立差值。再做端点层的 $528$ 个比较，总计 $1512$。平坦计时模型仍只有 $24$ 个自由度，故在每次测一个标量线性差值的约定下，这个数恰好最小。

另有一种仪器只按地址给时长 $w_g$，同一个 $g$ 在所有寄存器上读数相同。若它通过全路径比较，则 $w_g=c+\phi(T_gx)-\phi(x)$。每个 $T_g$ 都是有限集上的置换，沿它的一整条周期求和可得 $w_g=c$。反向显然成立。因此六十四个地址在该仪器下都须等时。把前面的比较限制到地址计时的 $64$ 维空间，零空间维数为一，可从中选出 $63$ 个独立比较。这两种计数对应于实验中实际登记的变量。

<a id="schedule-bounded-switch-clock-moments"></a>

**若事先知道一拍最多换速 $s$ 次，[有限个矩](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-arbitrary-finite-clock-signature)能否辨认路径上的全部变速时刻？** `MODEL` 使用两种已知速率，令 $u(t)=5(r-q)\in\{-1,1\}$。容许任意实数切换时刻，忽略在单个分点的取值。观察者保留连续一组读数 $L_j=\int_0^1 t^j u(t)\,dt$。

`ARGUED` 两套不同调度之差在非零区间上的符号最多改变 $s$ 次。因为每从一种先后符号转到另一种，两套调度在这两个取样点之间都必须各换速至少一次。取一个至多 $s$ 次的实多项式，在每个变号间隙放一个根，并选定总符号，就能使其乘以差值后几乎处处非负且在正长度区间上为正。若两套记录的 $L_0,\dots,L_s$ 完全相同，这个积分却必须为零，矛盾。这些矩因此唯一确定整拍调度到几乎处处相等。

而只读 $L_0,\ldots,L_{s-1}$ 时，对 $s\ge1$ 可取分点 $t_j=[1-\cos(j\pi/(s+1))]/2$，在各段上交替使用正负号。令 $t=(1-\cos\theta)/2$，符号函数即 $\operatorname{sgn}\sin((s+1)\theta)$。对 $k<s$，$(1-\cos\theta)^k\sin\theta$ 只含频率不高于 $s$ 的正弦项，均与上述符号函数在 $[0,\pi]$ 上正交。故这套调度和它的反号调度在前 $s$ 个矩上全给零。两个瞬时速率均可取有理值，锐性例的换速时刻容许无理数。

<a id="schedule-static-lapse-radar-through-clocks"></a>

**所有匀速穿越钟都在终点对时，能据此确定不同区域的时间流速吗？** `MODEL` 在 $1+1$ 维静态带 $0\le x\le L$ 内取光速为一，度规为 $ds^2=N(x)^2(-dt^2+dx^2)$，两端 $N(0)=N(L)=1$。原点的静止钟记录 $t$，向静止反射镜发光再收回，以往返时间的一半测得其位置 $x$。因为光线满足 $dx/dt=\pm1$，各镜的雷达读数与 $N$ 的内部分布无关。另让一只钟沿导轨以恒定雷达速率 $0<v<1$ 穿过全带，其固有时为 $\sqrt{1-v^2}\int_0^L N(x)\,dx/v$。

`ARGUED` 对照平直带 $N=1$ 与 $N_\epsilon=1+\epsilon u(1-u)(2u-1)$，其中 $u=x/L,\ 0<|\epsilon|<1$。扰动的原函数为 $-u^2(1-u)^2/2$，所以每个 $v$ 的全程穿越钟与每面镜的雷达读数在两带都相同。在 $x=L/2$ 读取穿越钟，曲带减平带的钟差为 $-\epsilon L\sqrt{1-v^2}/(32v)$。在 $x=L/4$ 固定一只钟，它的速率是 $d\tau/dt=1-3\epsilon/32$。两带确有几何差异。取标量曲率约定 $R=-2N^{-2}\partial_x^2\log N$，中点曲率分别为 $0$ 与 $\epsilon^2/(2L^2)$。

若在同一速率下记录到每个雷达位置的累计钟面 $\tau_v(x)$，则 $N(x)=v\,\partial_x\tau_v(x)/\sqrt{1-v^2}$。在这个实验中，端点钟给出空间平均，沿途校准的钟给出局部速率。把[极小圆弧体的走钟率](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget)解释为某一区域中静止钟的性质，便有了可独立检验的观测量。

<a id="schedule-native-address-flat-phase-characters"></a>

**若六十四个地址只给一个不依赖寄存器的单位复相位，同拍同端路线的相位一致，是否也须给每个地址同一个相位？** `MODEL` 在带符号的赫维茨群 $G$ 上，每步地址 $(l,r)$ 对所有 $x$ 都用同一个 $z_{lr}$，终点为 $l x r^{-1}$。相位比较使用共同参考。对[完整的两步输运](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-unitary-flat-transport)取一维，且先对同边的地址作比较，可得 $z_{lr}=C f(l x r^{-1})/f(x)$，其中 $C$ 与 $f$ 均取单位复数，规范化 $f(1)=1$。

`ARGUED` 固定右卦，把两个左卦地址对应的置换相除，得到纯左平移 $x\mapsto l_1 l_2^{-1}x$。由于每个地址在所有寄存器上给固定相位，这些平移的 $f$ 比值也与 $x$ 无关。两卦相除的结果覆盖除 $-1$ 外的全部点，生成整个 $G$。故对每个 $h$ 都有 $f(hx)=f(h)f(x)$，即 $f$ 为群特征标 $\chi$。反过来每个这样的特征标都使等深路线相位相同，且
$$
z_{lr}=C\,\chi(lr^{-1}).
$$
二元四面体群的交换子群为 $Q_8$，阿贝尔化为三元循环群，因此除去公共相位，恰有三种分配。三者的差异是路径端点的相位。若相位来自同一组实地址时长，并在两个比值无理的非零增益上都要求同端等深相位相同，则每项实钟差都须为零：两种增益不可能把同一个非零差值都变成整周。[实地址时钟](#schedule-native-address-clock-ranks)此时必须等时。

<a id="schedule-random-gain-flat-clock-certificate"></a>

**怎样消除[固定增益的近回归](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-finite-gain-flat-clock-alias)，使暗端口读数可以界定真实钟差？** `MODEL` 每次试验独立、等概率地从区间 $[0,G]$ 抽取增益，并独立抽取带泊松权的零点纵坐标。设 $\gamma_1$ 为最小正纵坐标，$\operatorname{sinc}(x)=\sin(x)/x$ 且在零处取一。对增益积分得平均暗端口率 $\bar p=[1-\mathbb E_\gamma\operatorname{sinc}(G\gamma D)]/2$。

`ARGUED` 在 $0\le x\le1$ 上，正弦的泰勒上界给 $1-\operatorname{sinc}(x)\ge19x^2/120$。在 $[1,\pi]$ 上 sinc 递减，更大的 $x$ 则有 $\operatorname{sinc}(x)\le1/\pi$。结合 $|\gamma|\ge\gamma_1$ 得
$$
\bar p\ \ge\ \frac{19}{240}\min\{(G\gamma_1D)^2,1\}.
$$
若平均概率的上界 $b<19/240$，则真实钟差满足 $|D|\le\sqrt{240b/19}/(G\gamma_1)$，无须预设延迟范围。

对[全部 $528$ 项两步比较](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-minimum-native-clock-comparison-bank)各做 $n$ 次独立试验。若所有端口全暗，而实际至少有一项 $\bar p>b$，发生这一结果的概率至多为 $(1-b)^n$：只看该项的 $n$ 次已给出此界。因此预先指定该全暗认证规则，便能控制错误认证的概率。在通过时用上式作为每项钟差容差 $\epsilon$，同端 $m$ 步路线之间的全局界为 $4m\epsilon$。

<a id="schedule-static-lapse-clock-cell-reconstruction"></a>

**只能在终点读钟，怎样找出[静态时空带](#schedule-static-lapse-radar-through-clocks)里究竟哪一段走钟较慢？** `MODEL` 把雷达长度 $L$ 分成 $k\ge1$ 个等长区间。记 $I_j=\int_{\text{第 }j\text{ 段}}N(x)\,dx$，$J=\sum_j I_j$。第 $j$ 次穿越时，仅在第 $j$ 段以雷达速率 $3/5$ 走，其余各段均取 $4/5$，允许段界处作理想换速。把这些穿越看作从同一事件出发的多只钟。它们抵达同一终点事件，雷达时长都是 $5L/4+5L/(12k)$。

`ARGUED` 对给定雷达速率 $v$，每单位雷达距离的固有时是 $N(x)\sqrt{1-v^2}/v$。两个速率对应的系数分别为 $4/3$ 与 $3/4$。于是各钟的终点读数满足
$$
\tau_j=\tfrac34 J+\tfrac7{12}I_j,\qquad
J=\frac{\sum_j\tau_j}{3k/4+7/12},\qquad
I_j=\tfrac{12}{7}(\tau_j-\tfrac34J).
$$
所求各段平均钟速为 $kI_j/L$。当 $k=2$ 时，上一实验的三次扰动给出 $\tau_1-\tau_2=-7\epsilon L/192$，符号指出把慢速段安排在哪一半会多积累固有时。

在未预先获知 $J$ 的条件下，若各次速率函数均事先指定，少于 $k$ 个标量终点钟读数无法在所有正的光滑 $N$ 上恢复这 $k$ 个平均值。每个区间内部可独立加一个积分非零的光滑小凸起。每个终点读数对这 $k$ 个振幅给出一个线性式，少于 $k$ 式就有非零核向量。将它缩小可保持 $N>0$ 和端点归一化，同时改变至少一个区间平均值。

## D.5.20.5 原生回返读数与观察者的钟度量 {#schedule-native-return-and-observer-isometry}

<a id="schedule-native-character-optimal-erased-endpoint"></a>

**同端点的相位配平后，哪种观察还能识别门上采用的相位？** `MODEL` 在[六十四门的有限相干路径和](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-coherent-path-sum)里，从恒等程序出发，固定步数 $m\ge1$。等概率选取三个[地址特征标](#schedule-native-address-flat-phase-characters)中的一个，标号为 $k=0,1,2$。令 $\omega=e^{2\pi i/3}$。逐步把控制投回均匀叠加，仅在每步成功时保留终态。令 $|j\rangle$ 为第 $j$ 个陪集内四个程序的归一化均匀叠加。置 $t=4^{-m}$，$a=(1+2t,1-t,1-t)/3$。特征标的乘积只取决于终点陪集，因此终态为 $\sum_{j=0}^2 b_j\omega^{kj}|j\rangle$，其中 $b=a/\|a\|_2$。按程序基底逐个计数，三个设置的分布相同。

`ARGUED` 允许对一份保留终态做任意测量。三个先验相等，可对测量与猜测标签同时作循环平均而保持平均成绩。对称测量中，猜 $0$ 的效应 $E_0$ 在三维陪集基底中每个对角元都是 $1/3$，由正性可知各非对角元的绝对值至多 $1/3$。所以正确率至多 $(\sum_j b_j)^2/3$。在离散傅里叶基底上测量达到此界。于是
$$
P(\text{猜对}\mid\text{每步擦除成功})=\frac1{1+2\cdot16^{-m}},\qquad
P(\text{每步擦除成功且猜对})=\frac1{12}.
$$
一步和两步的有条件正确率分别为 $8/9$ 与 $128/129$。每次制备都计入分母时，还要乘以擦除成功率 $(1+2\cdot16^{-m})/12$。这个约定把投影失败的试验计为未获得识别结果。

<a id="schedule-antipodal-winding-dark-readout"></a>

**从圆的一端走到对径点，两种方向在什么相位下会完全相消？** `MODEL` 在单位圆上，以整数 $k$ 标记从 $0$ 到 $\pi$ 的提升，终点坐标为 $(2k+1)\pi$。取热时间 $s>0$，给正交绕数标签分配权重 $h_k=(4\pi s)^{-1/2}\exp[-\pi^2(2k+1)^2/(4s)]$。制备振幅为 $\sqrt{h_k/\sum_l h_l}$ 的归一化叠加，施加相位 $e^{i\alpha(k+1/2)}$，再投回同一制备。相邻绕数的相对相位为 $e^{i\alpha}$。这里的热权重规定了制备。[紧致圆上的路径权重与作用相位](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-compact-rational-path-integral)

`ARGUED` 记 $q=e^{-\pi^2/s}$。投回振幅与概率分别为
$$
A_s(\alpha)=\frac{\sum_{k\in\mathbb Z}q^{(k+1/2)^2}e^{i\alpha(k+1/2)}}{\sum_{k\in\mathbb Z}q^{(k+1/2)^2}}
=\frac{\vartheta_2(\alpha/2,q)}{\vartheta_2(0,q)},\qquad P_s=|A_s|^2 .
$$
在 $\alpha=\pi$ 时，$k$ 与 $-k-1$ 的权重相同、相位相反，每对均相消。这一步对任意可归一化的非负对称权重都成立。对这里选取的热权重，雅可比乘积中除 $\cos(\alpha/2)$ 外的各因子在实轴上严格为正，乘积收敛到非零值。因此全部暗点恰是 $\alpha=\pi\bmod 2\pi$，振幅在各暗点均为一阶零点。增加一圈相位周期 $2\pi$ 会改变振幅的符号，投回概率保持原值。给定共同终点后，实验仍须指明绕数如何制备、获得何种相对相位，以及最后投到哪个态上。[NIST，雅可比第二 theta 函数乘积式](https://dlmf.nist.gov/20.5.E2)

<a id="schedule-static-balanced-observer-clock-isometry"></a>

**观察者用线性读数比较一段空间里各地的钟，会怎样改变差异的大小？** `MODEL` 在[终点读钟的分段实验](#schedule-static-lapse-clock-cell-reconstruction)中，取 $k=2^p,\ p\ge1$ 个等长雷达区间，各段积分为 $I_j$，总和为 $J$。取由 $\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)$ 做 $p$ 次张量积得到的符号矩阵。除全正行外，每行 $h$ 恰有一半正号，一半负号。在正号区间以 $3/5$ 的速率行进，在负号区间取 $4/5$。第二只钟把正负安排互换。所有安排的雷达时长都是 $35L/24$，适于比较相同起讫事件。

`ARGUED` 这对安排给出 $\tau_{\pm h}=25J/24\pm(7/24)\,h\cdot I$。标定后的差分 $Y_h=12(\tau_h-\tau_{-h})/(7\sqrt{k})$ 正好等于 $h\cdot I/\sqrt{k}$。由矩阵行的正交性，
$$
\sum_{h\ \text{非恒定}} |Y_h|^2=\sum_{j=1}^k |I_j-J/k|^2.
$$
所以对任意两套区域钟速剖面，标定差分读数之间的欧氏距离恰好等于两套去平均积分之间的距离。每对钟的和还给出 $J=12(\tau_h+\tau_{-h})/25$。若只求精确恢复，取所有非恒定行各一个方向，再给其中一行加做反向，共需 $k$ 次穿越。这里的等距性指给定单位后的正交线性变换；实际两只钟的读数噪声还会随差分与标定系数传入结果。

## D.5.20.6 从自由穿越与折返恢复区域钟率 {#schedule-passive-clock-reconstruction}

<a id="schedule-free-through-clock-lapse-histogram"></a>

**如果让钟自由穿越，反复改变发射能量，两端的观察者能确定哪些区域走时较慢吗？** `MODEL` 取[雷达坐标中的静态时空带](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-static-lapse-radar-through-clocks)，度规为 $ds^2=N(x)^2(-dt^2+dx^2)$，两端 $N=1$。向右发射自由的类时钟，守恒能量为 $E=N^2\,dt/d\tau$，可由起点静止观察者测得的发射速率 $v_0$ 标定为 $E=(1-v_0^2)^{-1/2}$。只考察 $E>\max_x N(x)$ 的全程穿越。以同一静态时间同步两端，记录坐标时长 $T$ 和随钟固有时 $U$。

`ARGUED` 把守恒能量代入四速度归一化，沿右行支积分得
$$
T(E)=\int_0^L\frac{E\,dx}{\sqrt{E^2-N(x)^2}},\qquad
U(E)=\int_0^L\frac{N(x)^2\,dx}{\sqrt{E^2-N(x)^2}} .
$$
所以这两整条读数曲线都由在雷达坐标中均匀取样所得的 $N^2$ 分布决定。反过来，即使只给出沿一列已知 $E\to\infty$ 的精确 $T(E)$，分布也已唯一确定。令 $z=E^{-2}$，则 $T/L$ 在零附近解析，$z^n$ 的系数是 $\binom{2n}{n}4^{-n}$ 乘以 $N^2$ 的第 $n$ 阶矩。解析函数唯一性给出全部矩，多项式在紧区间上稠密，故矩唯一确定分布。

两种空间排列可以给出同一分布。取 $N_j(x)=1+\epsilon\sin(2\pi jx/L)$，$j=1,2$，其中 $0<\epsilon<1$。两者分别遍历一遍和两遍相同的速率分布，给出相同的穿越读数。在雷达位置 $L/4$ 固定一只钟，两个速率却为 $1+\epsilon$ 与 $1$。自由穿越记录足以识别钟速值各占多少路程，沿途定位还需要位置标记或分段干预。

<a id="schedule-free-clock-histogram-precision"></a>

**[自由穿越钟](#schedule-free-through-clock-lapse-histogram)的两条曲线都测得很准时，钟速平方的分布能恢复到多准？** `MODEL` 固定 $a>b>0,\ a+b=1,\ 0<\eta<1$。对整数 $m\ge1$，在 $0\le\theta\le2\pi$ 上令
$$
x_\pm(\theta)=\frac{L}{2\pi}\left(\theta\pm\frac{\eta}{m}\sin(m\theta)\right),
\qquad N_\pm(x_\pm(\theta))^2=a+b\cos\theta .
$$
两套雷达坐标都严格递增，得到的静态钟速光滑且为正，在两端均归一到一。记 $\rho_\pm$ 为均匀雷达取样得到的 $N_\pm^2$ 分布。

`ARGUED` 在 $\theta$ 坐标里，两种取样密度是 $(1\pm\eta\cos m\theta)/(2\pi)$。由于 $\cos m\theta$ 是 $\cos\theta$ 的多项式，合并同一钟速平方的两个原像时，密度差同号相加。因此两分布的总变差距离（密度差绝对值积分的一半）恒为 $2\eta/\pi$。由余弦正交性，小于 $m$ 阶的矩全部相等。第 $m$ 阶矩之差为 $\eta\,2^{1-m}b^m$。

固定最小发射能量 $E_0>1$，置 $z_0=E_0^{-2}$。对所有 $E\ge E_0$，在两剖面间取差。展开 $(1-N^2/E^2)^{-1/2}$，系数至多为一，且 $0<N^2\le1$，从第一项尚未匹配的矩开始累加即得
$$
|\Delta(T/L)|\le\frac{2z_0^m}{1-z_0},\qquad
|\Delta(EU/L)|\le\frac{2z_0^{m-1}}{1-z_0}.
$$
指定任意正的测量容差后，可选 $m$ 使整段高能区间上的两种读数都相差小于容差，而钟速平方分布仍相距 $2\eta/\pi$。这个精度限制涉及总变差距离，且实验只使用高于固定阈值的穿越钟。

<a id="schedule-return-clock-abel-location"></a>

**[高能穿越](#schedule-free-through-clock-lapse-histogram)只给出钟速分布。从两端各自发射会折返的自由钟，能定位钟速吗？** `MODEL` 在同一静态带上写 $q=N^2$。设 $q(0)=q(L)=1$，在 $x_*$ 处有唯一峰值 $M>1$，左侧导数为正、右侧导数为负。对 $1<e<M$，从左端以能量 $E=\sqrt e$ 发射。钟走到左侧 $q(x_L(e))=e$ 的位置，自由折回同一端点。该端点自身的静止钟读出往返时间 $T_L(e)$。

`ARGUED` 令 $H_L(e)=T_L(e)/(2\sqrt e)$。沿去程的积分给出 $H_L(e)=\int_0^{x_L(e)} [e-q(x)]^{-1/2}\,dx$。对任意 $1<u<M$，再做一次积分就得到有长度单位的位置
$$
x_L(u)=\frac1\pi\int_1^u\frac{H_L(e)}{\sqrt{u-e}}\,de .
$$
换序后，每个满足 $q(x)<u$ 的位置贡献内积分 $\int_{q(x)}^u [(e-q(x))(u-e)]^{-1/2}\,de=\pi$。从右端发射同样得到从右端至右侧转向点的距离 $L-x_R(u)$。让 $u$ 遍历峰值以下的全部高度，由严格单调性，两侧的钟速剖面都确定。对某个高度 $u$，若已标定的 $H_L$ 在 $(1,u)$ 上的绝对误差至多为 $\delta$，则重建的左侧位置误差至多为 $2\delta\sqrt{u-1}/\pi$，右侧同理。这个界以雷达长度衡量定位误差。

<a id="schedule-two-barrier-free-clock-blind-region"></a>

**[单峰折返实验](#schedule-return-clock-abel-location)能找出整条剖面。若有两座等高峰，两端的自由钟还能看见它们之间的钟速排列吗？** `MODEL` 沿雷达坐标设 $q=N^2$。在基线 $q=1$ 上放置两座支撑不相交的光滑隆起，各有同一高度 $M>1$ 的非退化单峰，其朝向最近端点的一侧在高于一、低于峰值处导数非零。两座隆起之间留一段平地。在平地内加入第三座支撑紧、峰值严格低于 $M$ 的小隆起，把它平移到另一个不重叠的位置。端点和两座高峰的位置固定。实验从任一端发射自由钟，记录钟的去向、端点时间和随行固有时。

`ARGUED` 对 $1<E^2<M$，钟遇到的第一个转向点位于近侧的固定高峰，去程和回程均不接触小隆起。对 $E^2>M$，钟可全程穿过，两种时长都仅依赖 $q$ 在均匀雷达长度下的分布；在平地内平移小隆起保持这个分布。对 $E^2=M$，非退化峰顶附近 $M-q(x)$ 与距峰顶的距离平方同阶，抵达峰顶的时间积分按对数发散。因此两端在任何可发射的非零初速下获得相同的上述记录。雷达光程也相同，但固定在小隆起原来所在处的静止钟可直接读到改变。

另作一次[分段控速穿越](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-static-lapse-clock-cell-reconstruction)。选一个区间只包住所比较两种放置中的一座小隆起，在此段减速，其余全程用同一个较高速率。两剖面的全程 $\int N\,dx$ 相同，此段的 $\int N\,dx$ 不同，故控制钟的终点固有时能区分两种放置。由此可以具体指出，加入哪一种沿途操作会缩小端点观察的等价类。

<a id="schedule-high-energy-clock-transport-resolution"></a>

**若按搬移钟速值的代价来衡量误差，[高能钟的分辨率限制](#schedule-free-clock-histogram-precision)还有多大？** `MODEL` 使用前述两种光滑剖面和相同的固定参数 $a,b,\eta,E_0$。用一阶 Wasserstein 距离 $W_1$ 比较均匀雷达取样下 $q=N^2$ 的两个分布。它衡量把一个分布的质量搬到另一个分布所需的最小平均钟速平方位移，在实线上等于两个累积分布函数之差的绝对值积分。

`ARGUED` 对 $u=a+b\cos\theta,\ 0\le\theta\le\pi$，积分两个低于 $u$ 的角区间得到 $F_+(u)-F_-(u)=-2\eta\sin(m\theta)/(\pi m)$。于是
$$
W_1=\frac{2\eta b}{\pi m}\int_0^\pi\sin\theta\,|\sin(m\theta)|\,d\theta
\sim\frac{8\eta b}{\pi^2m}.
$$
求渐近式时，在 $m$ 个长度为 $\pi/m$ 的半波上分别积分。每个半波内 $|\sin(m\theta)|$ 的平均值是 $2/\pi$，而将 $\sin\theta$ 换成该半波起点的值只产生趋于零的总误差。

在 $E\ge E_0$ 上，两个归一化钟面 $T/L$ 与 $EU/L$ 的差异都至多为 $\delta_m=2z_0^{m-1}/(1-z_0)$，$z_0=E_0^{-2}<1$。若反演对于这些曲线有统一的误差上界函数 $\omega(\delta)$，就必须有 $\omega(\delta_m)\ge W_1$。因此任何固定的正次幂 $\delta^\alpha$ 都不能给出统一的 Hölder 稳定界。空间剖面自身已有共同的斜率上界 $|N_\pm'|\le\pi b/[L(1-\eta)\sqrt{a-b}]$。这个例子把由穿越数据造成的精度限制落实到可搬移的钟速差，而不依赖空间钟速的斜率发散。

## D.5.20.7 从成对零点读出区域钟差 {#schedule-paired-zero-regional-clock-readouts}

<a id="schedule-rh-first-prime-regional-clock-distances"></a>

**把不同导轨安排的终点钟差送入配对零点探针，首个素数拐点能读出哪一段走得更快吗？** `MODEL` 沿用[相同起讫事件的分段穿越](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-static-lapse-clock-cell-reconstruction)。区间积分为 $I_i$、总和为 $J$，第 $i$ 只钟给出 $\tau_i=3J/4+7I_i/12$。采用书中核验的[经典 RH](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH.lean#L18)及宽度一的完整配对零点分布。两臂等振幅，把 $\tau_i-\tau_j$ 作为相对延迟，在正增益 $g$ 下记录暗端口概率 $[1-F_1(g(\tau_i-\tau_j))]/2$。[配对零点与显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

`ARGUED` 余弦配对使响应为偶函数。正延迟轴上第一个导数跳跃位于 $\log 2$。因此，只要 $I_i\ne I_j$，正增益轴上第一个拐点 $g_{ij}$ 就给出
$$
d_{ij}=|I_i-I_j|=\frac{12\log 2}{7g_{ij}} .
$$
相同积分给出恒暗曲线。设已知一对不同的区间 $a,b$，取坐标 $y_a=0,\ y_b=d_{ab}$。除 $a,b$ 外，每个区间与它们各比较一次，就有 $y_j=(d_{aj}^2+d_{ab}^2-d_{bj}^2)/(2d_{ab})$。这共用 $2k-3$ 对曲线，其中 $k\ge2$。所有带标签的位置相差一个共同平移和可能的一次反射。若独立测得 $J$，将所得坐标移到平均值 $J/k$ 即可，相容的两种安排为 $I_j$ 和 $2J/k-I_j$，还须满足已知的钟速范围。独立读取一对不同区间钟差的符号即可定向。若所有区间读数相同，则给定 $J$ 后每段都是 $J/k$。

限于 $0<g<G$ 的装置只有在 $d_{ij}>12\log 2/(7G)$ 时才能在窗口内看到这个首拐点。此阈值只适用于在窗口内寻找首拐点。完整曲线的近零形状仍含钟差信息。有限零点表的响应是解析的有限余弦和。以上定位使用完整谱及精确曲线，给出了该观测协议的可辨识性。

<a id="schedule-rh-biased-window-signed-clock"></a>

**[首个素数拐点](#schedule-rh-first-prime-regional-clock-distances)只依赖延迟绝对值。能否用一次相位扫描同时读出钟差的符号？** `MODEL` 已知有符号钟差 $D$ 满足 $|D|\le A$。在配对零点探针的参考臂施加已标定的延迟偏置，使总延迟为 $B+D$，其中 $B>A$。仪器只在开区间 $g_0<g<G$ 观测，$0<g_0<G$。目标是对每一个允许的 $D$ 都能在窗口内找到全局第一个正素数拐点。

`ARGUED` 置 $\lambda=\log 2$。全局首拐点位于 $g_*=\lambda/(B+D)$。对全部候选值满足窗口要求，当且仅当
$$
A+\frac{\lambda}{G}<B<\frac{\lambda}{g_0}-A .
$$
存在这样的偏置，恰好等价于 $2A<\lambda(1/g_0-1/G)$。若取 $B=(\lambda/G+\lambda/g_0)/2$，则延迟区间两端到可见边界的余量相等。在此先验下，窗内的第一个拐点就是全局首拐点，单次扫描给出 $D=\lambda/g_*-B$。若估计值 $\widehat g$ 与真实 $g_*$ 均在窗内且相差至多 $\delta$，误差满足 $|\widehat D-D|\le\lambda\delta/g_0^2$。这项窗口条件描述用首拐点解码的访问范围；偏置与原有两只钟的读数须独立标定。

## D.5.20.8 半拍卦门的耦合与中点观察 {#schedule-half-tick-gate-couplings}

<a id="schedule-native-fractional-clock-gate-law"></a>

**一次均匀采样六十四门的更新，能否在相同端点读数下细分成两个半拍？** `MODEL` 在[射影旋子程序](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-coherent-path-sum)的十二个标签上，把输入记为 $x\in A_4$，$H$ 为克莱因四元子群。此实验经典抽取门地址。八个三爻旋子均匀填满 $A_4/H$ 中两个非恒等陪集。给定拍长 $t>0$，以总概率 $s_t=(1+2\cdot4^{-t})/3$ 在左右陪集相同的三十二个地址中均匀抽取，余下概率在另外三十二个地址中均分。

`ARGUED` 对每个输入，输出 $l x r^{-1}$ 在给定终点陪集内均匀。固定左右陪集及一个右旋子时，左旋子遍历四个标签就遍历整个终点陪集。商群上的位移概率为 $s_t,(1-s_t)/2,(1-s_t)/2$。因此转移矩阵 $K_t$ 的三个商群傅里叶乘子是 $1,4^{-t},4^{-t}$，每个陪集内的零和分量均被消去。正拍长上精确有 $K_tK_u=K_{t+u}$。特别地，整拍 $s_1=1/2$ 恢复均匀六十四门，两个 $s_{1/2}=2/3$ 的半拍给出完全相同的终点转移矩阵。

在只读三个陪集的层面，$t\downarrow0$ 时转移趋于恒等，连续时间生成元的非对角元为 $(\log 4)/3$，对角元为 $-2(\log 4)/3$。在十二标签层面，正拍长无论多短，都在起点陪集内部均匀化，零时右极限是陪集平均投影。任一从十二维恒等矩阵连续出发的齐次有限状态马尔可夫半群，在有限时刻都是可逆的矩阵指数，而原整拍转移的秩只有三。这里的半拍由地址概率定义；把它与一次空间正交转向对应，仍需指定转向协议。

<a id="schedule-half-tick-native-address-information"></a>

**在[原生门的半拍细分](#schedule-native-fractional-clock-gate-law)中，若左右三爻各自仍然均匀，两边的抽样至少要有多大关联？** `MODEL` 左右三爻地址分别记为 $L,R$，各自均匀取八个值。它们在两个非恒等陪集中的标签都是公平比特。要实现拍长 $t$ 的端点转移，两比特相等的概率必须为 $s_t=(1+2\cdot4^{-t})/3$。

`ARGUED` 两个均匀边缘使同类的两格联合概率均为 $s_t/2$，异类的两格均为 $(1-s_t)/2$。由数据处理不等式，完整地址的互信息至少为
$$
I(L;R)\ \ge\ \log 2-h(s_t),\qquad h(s)=-s\log s-(1-s)\log(1-s).
$$
给定两端的陪集标签后，将各自的四个内部地址独立均匀抽取，便达到下界并实现所需的完整转移。整拍时关联可以为零，半拍时最小值为 $(5/3)\log2-\log3$，约 $0.0566$ 奈特。

若把整拍切成 $n$ 个独立抽取新地址的等长小拍，完整左右地址序列的最小互信息是 $n[\log2-h(s_{1/n})]$。每小拍的最小值趋于 $\log2$，但一整拍内左右陪集不同的次数服从参数为 $n$ 与 $2(1-4^{-1/n})/3$ 的二项分布，趋于均值 $(2/3)\log4$ 的泊松分布。这两笔开销分别计量两端用多少关联来选门，以及沿途在三陪集之间实际改变了几次位置。

<a id="schedule-coherent-half-gates-memory-cut"></a>

**把[两次半拍](#schedule-native-fractional-clock-gate-law)改为相干操作，观察者在中点的一次记忆能改变末端读数吗？** `MODEL` 在每一步，用振幅 $\sqrt{p_{lr}}$ 制备地址控制，执行受控旋子门，再把控制投回同一制备。成功分支上，程序的未归一化算符为 $K_t=\sum p_{lr}U_{lr}$。于是两次半拍均成功的算符 $K_{1/2}^2$ 与一次整拍成功的算符 $K_1$ 完全相同。对任意输入，包括与外部参照纠缠的输入，两条路线有相同的保留概率与未归一化终态。

`ARGUED` 从恒等程序出发，令 $|j\rangle$ 为每个陪集的归一化均匀叠加。第一次半拍成功后的未归一化向量为 $(2/3,1/6,1/6)/2$，模方为 $1/8$。在这三个基矢上，第二次半拍的矩阵对角元为 $2/3$，非对角元为 $1/6$，故每列模方为 $1/2$。若在两拍之间把陪集 $j$ 写进正交记忆态并忽略这一记录，三条分支的概率相加，两次投影均成功的概率是 $(1/8)(1/2)=1/16$。原先不作记录时，该概率为 $3/32$。

更一般地，把 $|j\rangle$ 关联到单位记忆态 $|m_j\rangle$，不同记忆态间取同一实重叠 $\lambda$。对角贡献仍为 $1/16$，各干涉项乘以 $\lambda$，两次均成功的概率变成 $(2+\lambda)/32$。三态 Gram 矩阵的特征值为 $1+2\lambda,1-\lambda,1-\lambda$，所以全部 $-1/2\le\lambda\le1$ 都可实现。中间记录怎样区分路径，直接决定了整拍与两次半拍的等价性可以在哪个末端计数上被打破。

<a id="schedule-coherent-half-gate-clock-input-sign"></a>

**在[两次相干半拍](#schedule-coherent-half-gates-memory-cut)之间留下可区分的记录，末端成功计数总会减少吗？** `MODEL` 设 $A=K_{1/2}$。程序空间分成三块：十二标签的均匀叠加、三个陪集均匀态之间的二维零和子空间，以及各个陪集内的九维零和子空间。它们的正交投影分别记为 $\Pi_0,\Pi_1,\Pi_2$；$A$ 在其上的特征值分别为 $1,1/2,0$。实验只计两次控制投影都成功的试验。

`ARGUED` 无中途记录时，成功效应为 $A^4$。若用正交记忆记录中途的陪集，记陪集投影为 $P_j$，则成功效应为 $A(\sum_j P_j A^2 P_j)A=A^2/2$，因为 $A^2$ 在每个归一化陪集均匀态上的对角读数均为 $1/2$。于是“无记录减去有记录”的概率差对应效应
$$
A^4-\tfrac12 A^2=\tfrac12\Pi_0-\tfrac1{16}\Pi_1.
$$
制备十二标签的均匀态时，成功概率从 $1$ 降至 $1/2$。制备陪集均匀态之间的任一归一化零和叠加时，则从 $1/16$ 升至 $1/8$。任意混合制备的概率差都落在 $[-1/16,1/2]$ 中，两端均可达到；旁置一份参照系统也保留这一区间。若三个记忆态间取相同实重叠 $\lambda$，对应概率差再乘以 $1-\lambda$。该界描述同一个末端成功计数对中间记录的响应。

## D.5.20.9 共用与独立零点钟的频繁观察 {#schedule-frequent-clock-observations}

<a id="schedule-frequent-marked-native-clock-paths"></a>

**在[相干半拍](#schedule-coherent-half-gates-memory-cut)实验中，把一拍分成越来越多的片段，并把每个片段的端点都记下来，最终会看到移动吗？** `MODEL` 从一个陪集的归一化均匀态出发，把整拍分成 $n$ 个等长的相干小拍。每步把地址控制投回初态，并把该步终点的陪集复制到新的正交记忆。仅保留全部控制投影都成功的试验。三个陪集上的每步振幅矩阵对角元为 $s=(1+2a)/3$，非对角元为 $u=(1-a)/3$，其中 $a=4^{-1/n}$。

`ARGUED` 从每个陪集出发，该步保留概率都是 $d=s^2+2u^2=(1+2a^2)/3$。一条带记录的路径按各步矩阵元的模方相乘，整拍保留概率为
$$
d^n=\left(\frac{1+2\cdot16^{-1/n}}{3}\right)^n\longrightarrow 16^{-2/3}.
$$
在保留样本中，每步换陪集的概率都是 $p_n=2u^2/d$，与此前的记录无关，因而换陪集次数服从 $\mathrm{Binomial}(n,p_n)$。令 $\ell=\log4$，展开 $u=\ell/(3n)+O(n^{-2})$，得到
$$
\Pr(\text{至少换一次陪集}\mid\text{全部保留})
=1-(1-p_n)^n\sim\frac{2\ell^2}{9n}.
$$
频繁的正交记录使保留路径在原陪集停留的概率趋于一，但整批试验仍只有上述比例保留。两项读数使用不同的分母，也分别检验了路径记录与控制投影。

<a id="schedule-native-clock-continuous-monitor-strength"></a>

**在[逐步记录](#schedule-frequent-marked-native-clock-paths)的实验中，每次只留下微弱印记，怎样从总保留数读出记录强度？** `MODEL` 在三个陪集均匀态张成的空间中，令 $P$ 为全均匀态的投影，$\ell=\log4$。长度为 $h$ 的相干门成功算符是 $K_h=\exp[-h\ell(I-P)]$。每次写入新的单位记忆态，不同陪集的记忆态间重叠均为 $e^{-\kappa h}$，$\kappa\ge0$。忽略记忆的操作为 $e^{-\kappa h}\mathrm{Id}+(1-e^{-\kappa h})\mathcal D$，其中 $\mathcal D$ 只保留陪集基底上的对角元。

`ARGUED` 对固定总拍长取小步极限，有限矩阵每步的一阶展开给出未归一化成功态 $X$ 的方程
$$
X'=-\ell\{I-P,X\}+\kappa(\mathcal D X-X).
$$
这里 $\{A,X\}=AX+XA$。令 $T=\operatorname{tr}X$ 为保留概率，$b=\operatorname{tr}(PX)$ 为均匀态的未归一化权重。每个陪集与全均匀态的重叠模方均为 $1/3$，因此 $T'=-2\ell(T-b)$，$b'=\kappa(T/3-b)$。若输入为一个陪集的均匀态，则
$$
T''+(2\ell+\kappa)T'+\tfrac43\ell\kappa T=0,\qquad T(0)=1,\quad T'(0)=-4\ell/3 .
$$
在 $\kappa=0$ 时得 $T(t)=(1+2e^{-2\ell t})/3$。当 $\kappa\to\infty$ 时，方程的两个特征根中一个趋于 $-4\ell/3$，另一个趋于负无穷；由这两个初值，快项系数趋于零，故固定 $t$ 时 $T(t)\to e^{-4\ell t/3}$。取 $t=1$ 即恢复逐步作完全正交标记所得的保留概率。

<a id="schedule-zero-clock-scale-for-weak-marks"></a>

**用零点钟触发[微弱观察](#schedule-native-clock-continuous-monitor-strength)，该怎样在细分时调节增益？** `MODEL` 每个小拍独立抽取一个有符号零点纵坐标 $\gamma$，采用书中由[经典 RH 的冻结声明](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH.lean#L18)支持的完整配对零点谱与固定宽度的泊松权重，或从一张归一化的有限配对表取样。以 $\sin^2(g\gamma/2)$ 的概率触发一条正交陪集记录，随后忽略记录。触发器独立于程序。未读记忆的平均操作为 $(1-p)\mathrm{Id}+p\mathcal D$，其中 $p=[1-F(g)]/2$，$F(g)=\mathbb E\cos(g\gamma)$。

`ARGUED` 把整拍细分为 $n$ 段。若 $np_n\to\kappa<\infty$，每段成功演化与标记的乘积在一阶上给出强度 $\kappa$ 的连续观察方程。完整谱具有 $1-F(g)\sim c|g|\log(1/|g|)$，$c>0$；固定有限表具有 $1-F(g)=Vg^2/2+O(g^4)$，$V=\mathbb E\gamma^2>0$。[全谱尖点与有限表的误差比例](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-rejected-fraction-small-gain)

固定 $b>0$。取 $g_n=b/(n\log n)$ 时，完整谱给出 $np_n\to cb/2$，有限表给出 $np_n\to0$。若改取 $g_n=b/\sqrt n$，则有限表给出 $np_n\to Vb^2/4$，而完整谱的平均触发次数 $np_n$ 发散。此处统计的是预备好的独立触发信号；在成功后的子样本中数记忆记录，需要另外计入门投影的保留概率。

<a id="schedule-shared-zero-clock-clustered-cuts"></a>

**若整拍共用同一个零点，观察者的记录会分散到同样多的行程上吗？** `MODEL` 采用[完整谱的小拍增益](#schedule-zero-clock-scale-for-weak-marks) $g_n=b/(n\log n)$。一趟实验只抽一次 $\gamma$。给定它，各次触发相互独立，概率均为 $\sin^2(g_n\gamma/2)$。预先生成 $n$ 个触发信号，记 $N_n$ 为总触发数，包括最终没有通过控制投影的行程。与每小拍重新抽样时一样，$\mathbb E N_n=n[1-F(g_n)]/2\to cb/2$。

`ARGUED` 令 $S_n$ 为 $2n$ 个独立公平 $\pm1/2$ 步的和。由于 $\mathbb E e^{ixS_n}=\cos^{2n}(x/2)$，
$$
\Pr(N_n>0)=\mathbb E[1-F(g_n S_n)]\sim\frac{cb}{2\sqrt{\pi n}},\qquad
\mathbb E[N_n\mid N_n>0]\sim\sqrt{\pi n}.
$$
确实，所有非零自变量都满足 $0<g_n|S_n|\le b/\log n$，因而可以一致使用尖点式 $1-F(x)\sim c|x|\log(1/|x|)$。中心极限定理与有界二阶矩给出 $\mathbb E|S_n|/\sqrt n\to1/\sqrt\pi$。把对数拆成 $\log[1/(g_n\sqrt n)]+\log(\sqrt n/|S_n|)$；后一项乘以 $|S_n|/\sqrt n$ 的绝对平均有界，前一项与 $(\log n)/2$ 等价。由此得到第一式，再用总期望得到第二式。

若每个小拍重新独立抽零点，$N_n$ 反而趋于均值 $cb/2$ 的泊松分布。共用同一零点时，总触发均值由越来越少、每次触发越来越密的行程承担。对任一介于零与一的末端计数，共用零点的策略与完全不标记的策略只会在 $N_n>0$ 的行程上产生差别，故总体概率差至多为上述趋零的概率。

## D.5.20.10 正交八分弧的对时、投影相位与曲率 {#schedule-octant-clock-and-transport}

<a id="schedule-orthogonal-octant-clock-matching"></a>

**在 $S^3$ 上，直接走一个正交弧段与经另一个方向走两个正交弧段，何时能在同一终点对时？** `MODEL` 取超静态时空 $ds^2=-dt^2+R^2d\Omega_3^2$，光速为一。在单位旋子坐标中令 $p=1,\ q=i,\ m=j$。比较直达 $p\to q$ 与绕行 $p\to m\to q$，各腿均沿短大圆弧。每一腿连接内积为零的两点，长 $L=\pi R/2$；绕行在 $m$ 处的两切向也正交。这里的端点互相正交。两钟从同一事件出发，在坐标时间 $T$ 时抵达 $q$。允许原地等待和理想瞬时变速，沿导轨单向行进，速限为 $0<w\le1$。

`ARGUED` 令 $f(v)=v/(1+\sqrt{1-v^2})$，取 $f(0)=0$。在弧长 $\ell$ 上只要 $T\ge\ell/w$，最大固有时为 $T\sqrt{1-(\ell/T)^2}$，由凹性在匀速时取到。钟损为 $\int f(v)\,ds$，所以最小固有时为 $T-\ell f(w)$，由以速限走完全程、其余时间等待取到。在平均速率与速限之间连续改变巡航速率，用等待补足 $T$，可以取到中间各值。因此在绕行可行的条件 $T\ge2L/w$ 下，两路能对时当且仅当
$$
2 f(2L/T)\le f(w).
$$
这是直达钟的最大损失至少等于绕行钟的最小损失。允许光速段、取 $w=1$ 时，阈值是 $T\ge5L/2$，等号需要直达路线包含一段零固有时的光速运动。

纯类时例子可取 $T=10L/3,\ w=12/13$。绕行全程用 $3/5$，直达先等 $9L/4$，再用 $12/13$ 走完，两钟读数都为 $8L/3$。若另按空间圆度规平行输运一个初始指向 $i$ 的单位矢量，则直达后指向 $-1$，经 $j$ 后指向 $-j$。两终端指针的欧氏距离为 $\sqrt2$，初始指向 $k$ 的指针则在两路均保持 $k$。这样就能在相同起讫事件和相同固有时下，逐一指定能区分路线的观测方向。

<a id="schedule-orthogonal-projected-maurer-cartan-phase"></a>

**对[同钟面的正交弧](#schedule-orthogonal-octant-clock-matching)，能否给出一种两路完全相同的输运，又给出另一个可分辨方位的相位读数？** `MODEL` 在 $S^3=SU(2)$ 上固定左不变标架，写 $\omega=x^{-1}dx$。矩阵指针按 $dU=-\omega U$ 输运；另一个可标定的标量相位探针只积分选定方向 $a$ 的实一形式 $\alpha_a=\langle a,\omega\rangle$。对所有从 $p=1$ 到 $q=i$ 的路线，第一种输运都是 $q^{-1}p=-i$，由直接微分 $x^{-1}p$ 可得。

`ARGUED` 一条大圆弧 $x=x_0\exp(un)$ 有 $\omega=n\,du$。直达路的生成方向是 $i$，经 $m=j\cos\phi+k\sin\phi$ 绕行的两段生成方向是 $m$ 和 $-mi$，各段参数长均为 $\pi/2$。先走绕行再反走直达，分量积分组成的矢量为
$$
V=\oint\omega=\frac{\pi}{2}\bigl[-i+(\cos\phi-\sin\phi)j+(\sin\phi+\cos\phi)k\bigr].
$$
沿 $i$ 的积分恒为 $-\pi/2$。分别沿 $j,k$ 读取标量探针的相位 $e^{i\lambda V_j}$、$e^{i\lambda V_k}$，在 $0<\lambda<\sqrt2$ 时两个主辐角都能唯一解包。由 $\cos\phi=(V_j+V_k)/\pi$ 和 $\sin\phi=(V_k-V_j)/\pi$ 即可恢复中点方位。

这里完整联络服从 $d\omega+\omega\wedge\omega=0$。对两个左不变向量场 $X,Y$，标量分量却有 $d\alpha_a(X,Y)=-\langle a,[X,Y]\rangle$，取括号在固定标架中的分量。选定标架并读取一种标量联络，是明确另加的测量操作。它与先完成矩阵输运再看终点指针，给出两种可分别检验的预言。

<a id="schedule-octant-spin-connection-strength"></a>

**对同一组[正交弧段](#schedule-orthogonal-projected-maurer-cartan-phase)，若能改变指针服从的联络，闭路回指会怎样变化？** `MODEL` 写 $\omega=x^{-1}dx$，固定左不变标架，取自旋联络 $A_t=t\omega$，$t\in\mathbb R$ 为标定参数。其曲率为 $t(t-1)\omega\wedge\omega$。在切向量的伴随表示中，左不变场满足 $\nabla_XY=t[X,Y]$，故 $t=1/2$ 给出双不变圆度规的 Levi–Civita 联络。

`ARGUED` 比较 $1\to i$ 和 $1\to j\to i$，用直达输运的逆标定绕行。三腿的正向生成元分别为 $i,j,k$，弧参数长都是 $\pi/2$。记 $c=\cos(\pi t/2),\ s=\sin(\pi t/2)$，则自旋闭路及半迹为
$$
W_t=(c+si)(c-sk)(c-sj),\qquad \tfrac12\operatorname{tr}W_t=c^3+s^3.
$$
将 $j$ 绕 $i$ 轴转动只会共轭这一闭路，故半迹与中点方位无关。在 $0\le t\le1$ 上，$t$ 和 $1-t$ 的半迹相同，唯一最小值 $1/\sqrt2$ 出现在 $t=1/2$，对应矢量指针转过 $\pi/2$。

若只要求矢量回指，须有 $|c^3+s^3|=1$。由 $|c|^3+|s|^3\le1$ 且等号要求 $cs=0$，可知恰为整数 $t$。其中 $t\equiv0,1\pmod4$ 给出 $W_t=+1$，而 $t\equiv2,3\pmod4$ 给出 $W_t=-1$。例如 $t=4$ 时这整个旋转方位族的自旋闭路都回到 $+1$，但该联络的曲率非零。由一类回路推断整个几何，还取决于能检验哪些形状的回路。

## D.5.20.11 用固定与纠缠探针辨认绕行方位 {#schedule-octant-waypoint-probes}

<a id="schedule-orthogonal-four-native-detour-azimuths"></a>

**两步[正交绕行](#schedule-orthogonal-octant-clock-matching)若都能与直达路对时，终点的指针能看出中途到底有多少种方向吗？** `MODEL` 固定 $p=1,q=i$，在与两者正交的圆中取 $m(\phi)=j\cos\phi+k\sin\phi$。二十四个带符号的赫维茨标签里，此圆上恰有 $\pm j,\pm k$。比较两种制备：均匀选这四个中点，或在整圆均匀选方位。每趟选定一次中点，沿同一绕行输运多枚自旋指针，输入的布洛赫矢量都为 $i$。在终点用直达输运的逆作标定，输出指向 $-m(\phi)$。在以 $i$ 为极轴的基底中，这是方位 $\phi+\pi$ 的赤道纯态。

`ARGUED` $h$ 枚指针的联合密度矩阵中，比特串 $a,b$ 的矩阵元含相位 $e^{i(|a|-|b|)(\phi+\pi)}$，其中 $|a|$ 为一的个数。四个等分方位与连续圆平均在一至三阶傅里叶谐波上全都为零，所以 $h\le3$ 时，任何终点联合测量都给出相同分布。$h=4$ 时，两种平均态相减为
$$
\rho_{\rm native}-\rho_{\rm circle}
=\frac{|0000\rangle\langle1111|+|1111\rangle\langle0000|}{16}.
$$
迹距离为 $1/16$，等先验的一次最优判别正确率为 $17/32$。在这两个比特串的对称和反对称叠加上作投影即可达到。若每枚指针各自重新抽方向，终点态是同一个单枚平均态的张量积，任意份数都给出相同统计。四枚的门槛对应同一方向驱动、同一初始极化的制备。

<a id="schedule-orthogonal-two-entangled-detour-probes"></a>

**把[固定极化的指针](#schedule-orthogonal-four-native-detour-azimuths)换成两枚能联合制备的自旋，同一个中点方向能留下多强的终点差异？** `MODEL` 保留直达路逆输运标定。绕行相对直达路的布洛赫输运为绕赤道轴的一次四分之一转，转轴方位 $\theta$ 比中点方位相差固定的四分之一周。取相应基底使四个原生轴的 $e^{4i\theta}=1$。自旋提升可选为
$$
U_\theta=\frac{I-i(e^{-i\theta}|0\rangle\langle1|+e^{i\theta}|1\rangle\langle0|)}{\sqrt2}.
$$
两枚指针并行经过同一未知中点的输运，可另携外部参照。每种转轴只施加它自己的酉共轭，整体符号不影响概率。

`ARGUED` 对一枚指针的任意输入，共轭至多含第二谐波，四点与整圆平均始终相同。对两枚，只有正负第四谐波保留下两种平均的差。令 $A=|00\rangle\langle11|$，原生减整圆的输出通道差为 $\Delta(X)=(AXA+A^\dagger X A^\dagger)/4$，有参照时各因子在参照上作用为恒等。把输入密度矩阵按两枚指针分块，输出差的迹范数为 $\|X_{11,00}\|_1/2$。正性给出 $\|X_{11,00}\|_1\le\sqrt{p_{11}p_{00}}\le1/2$，其中 $p_{aa}=\operatorname{tr}X_{aa,aa}$。故可达最大迹距离为 $1/8$，等先验最优正确率为 $9/16$。用 $(|00\rangle+|11\rangle)/\sqrt2$ 制备两枚指针即可达到。这个门槛衡量允许选择输入及终点联合测量的两次并行输运。

<a id="schedule-orthogonal-repeated-turn-query-limit"></a>

**若可以重复输运同一枚指针，并在两次输运间调整它，多久能分辨离散绕行方位？** `MODEL` 沿用[正交绕行的自旋算符](#schedule-orthogonal-two-entangled-detour-probes)，令同一趟实验的全部输运共用 $\theta$。比较已对准参照的 $2r$ 个等分方位和整圆均匀分布，$r\ge1$；原生四方位对应 $r=2$。每次调用都是普通正向输运。可以带辅助系统、作中途测量，并根据已有记录选取与未知角无关的控制。

`ARGUED` 将中途测量保留在辅助寄存器中，末端再读。经过 $k$ 次后振幅的方位傅里叶次数至多为 $k$，输出密度矩阵至多为 $2k$。当 $k<r$ 时，两种方位平均对这些谐波全都相同。在 $k=r$ 时，分辨信息只来自正负 $2r$ 阶，分别由振幅中全取升算符或全取降算符的极端历史配对产生。把这两条历史各自的公共系数 $(-i)^r2^{-r/2}$ 提出，剩余向量记为 $u_+,u_-$。它们的模方分别至多为第一次输入处两种相反极化的概率，因为后续算符与控制均不增加范数。于是输出差为 $2^{-r}(|u_+\rangle\langle u_-|+|u_-\rangle\langle u_+|)$，迹距离至多为 $2^{-r-1}$。

以 $|+\rangle=(|0\rangle+|1\rangle)/\sqrt2$ 开始，相邻两次输运之间翻转比特。这样两条极端历史的模都为 $1/\sqrt2$，末端正交，达到上界。等先验最佳正确率是 $1/2+2^{-r-2}$。对四个赫维茨中点，两次输运加一次中途翻转就有 $9/16$ 的正确率，可与两枚并行指针的结果直接比较。
