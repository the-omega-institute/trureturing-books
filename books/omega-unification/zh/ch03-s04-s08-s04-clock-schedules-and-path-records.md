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

`ARGUED` 固定右卦，把两个左卦地址对应的置换相除，得到纯左平移 $x\mapsto l_1 l_2^{-1}x$。由于每个地址在所有寄存器上给固定相位，这些平移的 $f$ 比值也与 $x$ 无关。两卦相除的结果覆盖除 $-1$ 外的全部点，生成整个 $G$。故对每个 $h$ 都有 $f(hx)=f(h)f(x)$，即 $f$ 为群特征标 $\chi$。反过来，对同起点、同终点、同深度的路线，每个这样的特征标都给出相同相位，且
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

对[全部 $528$ 项两步比较](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-minimum-native-clock-comparison-bank)各做 $n$ 次独立试验。若所有端口全暗，而实际至少有一项 $\bar p>b$，发生这一结果的概率至多为 $(1-b)^n$：只看该项的 $n$ 次已给出此界。因此预先指定该全暗认证规则，便能控制错误认证的概率。在通过时用上式作为每项钟差容差 $\epsilon$，若实现同一有向边的所有地址共用一个时长，则每项比较的容差 $\epsilon$ 给出同端 $m$ 步路线钟差的上界 $4m\epsilon$。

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

**若按搬移钟速值的代价来衡量误差，[高能钟的分辨率限制](#schedule-free-clock-histogram-precision)还有多大？** `MODEL` 沿用该高能分辨率算例中的光滑剖面 $N_+,N_-$ 和固定参数 $a,b,\eta,E_0$。用一阶 Wasserstein 距离 $W_1$ 比较均匀雷达取样下 $q=N^2$ 的两个分布。它衡量把一个分布的质量搬到另一个分布所需的最小平均钟速平方位移，在实线上等于两个累积分布函数之差的绝对值积分。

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

## D.5.20.12 有理路点、平坦性检验与未知方位参照 {#schedule-rational-octant-control}

<a id="schedule-all-hurwitz-holonomy-alias-classes"></a>

**对[同一族自旋联络](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-spin-connection-strength)，把所有原生路径都查一遍，能认证连续空间的平坦性吗？** `MODEL` 在二十四个带符号赫维茨旋子构成的群 $G$ 上，每一步可沿短大圆弧从 $x$ 到任意 $y\ne-x$。令 $h=x^{-1}y$，边输运为 $h^{-t}$，沿短弧选定幂。用校准参照区分自旋回指的 $+1$ 和 $-1$。

`ARGUED` 每条原生闭路都回到 $+1$，恰好等价于
$$
t\equiv0\quad\text{或}\quad t\equiv1\pmod{12}.
$$
八分球闭路先迫使 $t$ 是模四余零或一的整数。此时取各段输运逆并按路径次序相乘，得到增量的普通整数幂 $h^t$。若所有闭路都平凡，从恒等元沿任一路径相乘就定义一个群同态。确实，将一条路径左平移不改变各步增量，故路线拼接给出乘法。对缺少的单步增量 $-1$ 可用 $i^2$，该同态也在此取 $(-1)^t$。

若 $t\equiv0\pmod4$，四元子群 $Q_8$ 全映为恒等。于是 $h$ 和 $uhu^{-1}$ 对每个 $u\in Q_8$ 有相同的像，同时普通幂满足 $(uhu^{-1})^t=uh^tu^{-1}$。因此 $h^t$ 与 $Q_8$ 对易，只能是 $\pm1$。取六阶元 $h=(1+i+j+k)/2$ 得 $3\mid t$。若 $t\equiv1\pmod4$，同态在 $Q_8$ 上恒等，故 $h^t$ 与 $h$ 对 $Q_8$ 作相同共轭，得 $h^{t-1}\in\{\pm1\}$，于是 $3\mid(t-1)$。反过来，群中各元的阶都整除十二；上式的两类参数在原生边上逐条重现 $t=0$ 或 $t=1$ 的输运。这解释了为何 $t=12$ 时全部原生自旋闭路都平凡，而连续联络仍有曲率。

<a id="schedule-shared-unknown-reference-two-detours"></a>

**若原生四方位的零方向没有对准实验室，[重复自旋输运](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-repeated-turn-query-limit)中还能读到格点吗？** `MODEL` 每趟实验的格点整体转过均匀角 $\theta_0$。两条路线分别独立选取四个格点之一，但共享 $\theta_0$。对照制备为两条路线各自独立选取连续均匀方位。允许多次调用同一路线的固定输运，将调用安排预先指定。对任一单独路线取边缘分布，所得方位在两个模型里都是整圆均匀。

`ARGUED` 对两路线的谐波 $e^{i(k\theta_1+l\theta_2)}$，格点平均要求 $k,l$ 各为四的倍数，而共同零方位平均又要求 $k+l=0$。第一次有信息的阶数组合为 $(4,-4)$ 和 $(-4,4)$。若沿每条路线仅送入相同的初始极化 $i$，至少每路四枚指针才能访问它。恰取四枚时，两种两路联合态之差为 $(|1111,0000\rangle\langle0000,1111|+\text{其厄米共轭})/256$，迹距离为 $1/256$。

允许自由选输入和中途控制时，每次正向输运最多为该路线的密度矩阵增加两阶谐波，故至少各需两次调用。各用两次时，仅有每条路线内全升或全降、两路彼此符号相反的两条振幅历史可形成上面的一对谐波。交叉项的公共系数是 $1/16$，两向量在提出振幅系数后，范数乘积至多 $1/2$，由第一次调用前的两种极化概率给出。因此终点迹距离至多 $1/32$。先将一枚 $|+\rangle$ 自旋在第一路用两次，再在第二路用两次。每路的两次调用之间翻转自旋，在转到第二路时直接接续。两条极端历史范数相等且末端正交，得到等先验最优正确率 $33/64$。这项读数只需两条路线在同一观测框架中选定，不需要知道它们共享的零方向。

<a id="schedule-two-rational-triangles-exact-flatness"></a>

**增加一条有理路线，能否排除[原生闭路的平坦假象](#schedule-all-hurwitz-holonomy-alias-classes)？** `MODEL` 仍只检验联络族 $A_t=t\omega$。先测八分球路线 $1\to j\to i$ 相对直达 $1\to i$ 的自旋回指，再允许一个原生目录之外的有理中点 $m=(3+4j)/5=\exp(j\alpha)$，用同一参照测 $1\to m\to i$。有 $\cos\alpha=3/5$，而 $\alpha/\pi$ 无理，否则 $e^{i\alpha}$ 为单位根，其与倒数之和 $2\cos\alpha=6/5$ 会是有理代数整数。

`ARGUED` 第一次准确读到 $+1$ 后，$t$ 必为模四余零或一的整数。第二条绕行的末腿长 $\pi/2$，生成元是 $m^{-1}i=i\cos\alpha+k\sin\alpha$。若 $t\equiv0\pmod4$，直达及末腿输运均为恒等，闭路为 $\exp(-jt\alpha)$。若 $t\equiv1\pmod4$，直达逆与末腿的乘积为 $m$，闭路为 $\exp[-j(t-1)\alpha]$。由 $\alpha/\pi$ 无理，两次同时准确回到 $+1$ 恰好给出 $t=0$ 或 $t=1$。在设定的联络族里，这两者正是曲率为零的全部参数。

有限精度仍须另计。取 $6\alpha/\pi$ 的连分数收敛分母 $q$，令 $t=12q$。全部原生路径读数与 $t=0$ 相同，第二条闭路到恒等的四元数距离却可小至 $2\pi/q$ 以内，因为 $12q\alpha$ 与某个 $2\pi$ 的整数倍相差至多 $2\pi/q$。当 $q$ 增大，曲率系数 $t(t-1)$ 可以无界。两个有理三角形给出精确辨识；要把仪器容差换成曲率上界，还需掌握参数范围或更多测量。

<a id="schedule-rational-waypoint-random-spin-test"></a>

**在[有理中点的检验](#schedule-two-rational-triangles-exact-flatness)中，若观察者每次随机选一个中点，有限精度能否稳定识别所有原生平坦假象？** `MODEL` 已知全部原生回指精确平凡，所以 $t=12k$ 或 $t=1+12k$，$k\in\mathbb Z$。相对直达路，经过 $m=\exp(j\alpha)$ 的绕行在这两类里都有闭路 $\exp(-12kj\alpha)$。相对于标定参照作相干比较，暗端口概率为 $p(\alpha)=[1-\cos(12k\alpha)]/2$。

`ARGUED` 若在 $(0,\pi/6)$ 上连续均匀采样，则 $k=0$ 时暗端口恒零，每个非零 $k$ 却都有 $\mathbb E p=1/2$，因为积分正好覆盖整数个余弦周期。对任意固定的可数离散取样律，包括只支持有理坐标中点的律，存在任意大的 $k$ 使 $\mathbb E p$ 任意接近零。取有限多个中点使剩余概率小于 $\delta$。由有限维环面上的同时逼近，存在任意大的 $k$ 使所有选中相位 $12k\alpha$ 同时接近 $2\pi$ 的倍数；若它们有共同精确周期，取其倍数即可。未选中点对均值的贡献至多为 $\delta$。

若已知 $|k|\le K$，$K\ge1$ 为整数，则可改用有限有理标定。取 $M=K+1$ 个目标角 $\alpha_r=(r+1/2)\pi/(6M)$，$0\le r<M$，等权采样。单位根求和使每个 $1\le|k|\le K$ 的平均暗端口概率为 $1/2$。在同一圆弧上各选一个角度相差至多 $\varepsilon$ 的有理坐标点，两种平均读数之差至多 $6K\varepsilon$。故 $\varepsilon\le1/(24K)$ 即可为所有这些非零参数保证至少 $1/4$ 的暗端口概率。

<a id="schedule-logarithmic-rational-waypoint-bank"></a>

**在[随机中点检验](#schedule-rational-waypoint-random-spin-test)中，已知 $1\le |k|\le K$ 时，要用多少个固定中点才能保证平均暗端口概率至少 $1/4$？** `MODEL` 允许事先选定中点 $\alpha_l$ 及非负归一化权重，端口概率为 $p_k(\alpha_l)=[1-\cos(12k\alpha_l)]/2$。取 $K\ge1$ 为整数。

`ARGUED` 若中点数为 $m$，把每个相位圆分成六个半开等区间。对 $j=0,\ldots,K$，将 $m$ 维相位向量 $(12j\alpha_l\bmod 2\pi)_l$ 投入 $6^m$ 个方盒。若 $K+1>6^m$，有两向量共盒，指标差给出某个 $1\le k\le K$，使每个相位离零均小于 $\pi/3$。该 $k$ 的所有端口概率均小于 $1/4$。所以至少需要 $\log_6(K+1)$ 个中点。

反向取 $m=\lceil32\log(2K)\rceil$ 个角，在 $(0,\pi/6)$ 独立均匀采样、等权使用。对每个正 $k\le K$，均值为 $1/2$，Hoeffding 不等式使样本均值小于 $3/8$ 的概率至多为 $e^{-m/32}$。对 $K$ 个正指标求并，失败概率至多 $1/2$。选一份成功样本，各角用误差至多 $1/(48K)$ 的有理圆点替代，平均读数的改变量至多 $1/8$。因此固定有理中点数的最优量级为 $\log(K+1)$。给定有理圆点，可以用复数有理幂的实部直接验算每个 $k$ 的保证。

<a id="schedule-three-rational-waypoints-thirty-six"></a>

**对 $1\le |k|\le36$，[固定中点的最少数量](#schedule-logarithmic-rational-waypoint-bank)能否精确算出？** `ARGUED` 取三个等权有理圆点
$$
z_1=(35+12i)/37,\qquad z_2=(40+9i)/41,\qquad z_3=(285+68i)/293 .
$$
使用它们的辐角作上一实验的中点参数。平均暗端口概率为 $p_k=(3-\sum_l\operatorname{Re}z_l^{12k})/6$。以下全有理递推可复算证书：对每个 $z_l$ 置 $C_0=1,\ C_1=\operatorname{Re}z_l^{12}$，依次作 $C_{j+1}=2C_1C_j-C_{j-1}$ 至 $j+1=36$，逐列合成 $p_j$。正指标中的唯一最小值出现在 $j=16$，满足 $255/1000<p_{16}<256/1000$，故所有目标指标均超过 $1/4$。若只取两个中点，$37>6^2$ 给出某个正指标让两处读数同时低于 $1/4$。在所指定的加权端口实验里，恰需三个设置。

## D.5.20.13 素数喉口、八分弧门字与克莱因展开 {#schedule-prime-throat-octant-words}

<a id="schedule-prime-throat-signed-octant-word"></a>

**同样的生成元各用一次，观察者凭什么读出弧段的拼接顺序？** `MODEL` 从信息可生成性沙盘取范数五素数旋子 $1+2i$。此处让它在四元数寄存器上左乘为 $A(q)=(1+2i)q$；原沙盘在空间方向上用旋子共轭。用三次正交切割所得的八分球符号标记空间分量，另保留四个归一化坐标平方。取 $w>0$ 的输出代表元以固定整体符号。[§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

把咽喉门取为 $J(q)=\bar q i$，即 $J(w,x,y,z)=(x,w,-z,y)$。从 $q=(0,1,1,1)$ 出发，直接用整数计算得到
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` 两个输出的模方都为 $15$，全部四个坐标平方份额都为 $(1,4,9,1)/15$。两者却分别落在空间八分球 $(+,-,-)$ 和 $(-,-,-)$。相对共同腰部射线 $(1,1,0,0)$ 的平方投影 $(w+x)^2/(2\|q\|^2)$ 给出 $3/10$ 和 $1/30$。仅多保留这个有理读数，便能看到次序差 $4/15$。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

再在两条指令末尾各接六个相同的 $A$，所得都是七次 $A$ 加一次 $J$。用已知的共同旋转作逆标定，仍给出同一读数差。这个安排借用 Spectre／Mystic 计数矩阵第一列的七与一作为受控字数。Chair44 的七外围加一中心是空间装配规则；判断拼法是否合法及是否非周期，还需分别使用相应拼片的匹配条件。这里检验的是从计数能恢复多少顺序信息。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

<a id="schedule-klein-prime-eight-meridian-words"></a>

**在[素数旋子与咽喉门实验](#schedule-prime-throat-signed-octant-word)里，七次旋转与一次翻转的全部排列都能区分吗？** `MODEL` 把寄存器限制在子午面 $z=w+ix$，以单位长度标定 $A(z)=e^{i\theta}z$，$\tan\theta=2,\ 0<\theta<\pi/2$。咽喉操作为 $J(z)=i\bar z$。取初值 $1$，先作 $h$ 次旋转，再过一次咽喉，最后作 $7-h$ 次旋转，$0\le h\le7$。所有位置均作为抽象门序列开放。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js) · [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

`ARGUED` 子午面上 $J^2=1$ 且 $JAJ=A^{-1}$，故终点为 $z_h=i e^{i(7-2h)\theta}$。因 $\cos(2\theta)=-3/5$，$\theta/\pi$ 为无理数，否则单位根及其倒数之和 $2\cos(2\theta)=-6/5$ 将是有理代数整数。因此八个终点在射影线上也两两不同。只读两个坐标平方，则恰好将 $h$ 与 $7-h$ 配对，留下四个结果。这是因为两指数 $u,v$ 的 $\sin^2(u\theta)$ 与 $\sin^2(v\theta)$ 相等恰需 $u=\pm v$。共同腰部射线的投影是 $[1-\sin(2(7-2h)\theta)]/2$，每一对中的两值严格不同。八分球符号与腰部读数因而可以补回在平方坐标中丢失的手性。

<a id="schedule-klein-word-growth-and-octree"></a>

**第一级数到八个的两种展开，在第二级还能数到同样多吗？** `MODEL` 采用 [§30.9 的替换计数](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)，令 $(S_d,M_d)^\mathsf T=\left(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\right)^d(1,0)^\mathsf T$。把这些数用作[子午面门实验](#schedule-klein-prime-eight-meridian-words)的旋转和咽喉门数量，开放具有相同计数的全部指令顺序。固定初始射线 $[1:0:0:0]$。在子午面上读取 $(w^2,x^2)/(w^2+x^2)$，另用斜向窗口 $[1:1:0:0]$ 读取 $(w+x)^2/[2(w^2+x^2)]$。另将 [§30.7 的嵌套](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) 中的八分支规则作比较。原沙盘在 $L_{\max}$ 截止。为比较增长率，这里将该规则形式地延伸到任意深度，第 $d$ 层有 $8^d$ 个空间地址。

`ARGUED` 由于 $J^2=1,\ JA=A^{-1}J$，每个门词可写成 $A^eJ^{M_d\bmod2}$，其中 $e$ 在 $-S_d,-S_d+2,\dots,S_d$ 中。对 $d\ge1$ 至少有一次 $J$，可在两组旋转之间放一次 $J$，把其余 $J$ 放在同一端，因而每个指数都能取到。旋转角与 $\pi$ 之比无理，所以有 $S_d+1$ 条可辨射影射线；坐标平方只读得 $|e|$，结果有 $\lfloor S_d/2\rfloor+1$ 种。每对非零相反指数的 $wx$ 异号，斜向窗口能把两者区分开。第一层 $(7,1)$ 给出八条射线和四个平方读数；第二层 $(55,8)$ 给出五十六条射线、二十八个平方读数，而八叉地址已到六十四。替换矩阵的主特征值为 $4+\sqrt{15}<8$，故 $(S_d+1)/8^d\to0$。

上述计数分别针对指令终点及空间地址。子午面上的咽喉翻转两次复原；离开子午面，$J^2(w,x,y,z)=(w,x,-y,-z)$。检验 $720^\circ$ 自旋复原还需跟踪旋转的连续自旋提升与中心符号。仅凭替换计数，无法判定 Spectre 或 Chair44 拼接的平移周期。

<a id="schedule-klein-throat-prime-denominator-gap"></a>

**允许任意插入[咽喉翻转](#schedule-prime-throat-signed-octant-word)，能否替代可生成性沙盘里缺少的素数弧？** `MODEL` 从整数四元数 $q=1$ 出发。每个素数步用 §30.6 的六个范数五旋子之一左乘，其他步骤可任选 $J(q)=\bar q i$ 或整数坐标的带符号置换。以霍普夫方向 $H(q)=qi\bar q/\|q\|^2$ 读终点。目标是沙盘中的 $T=(3,4,12)/13$。[§30.6 正文](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [素数旋子与目标的沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js)

`ARGUED` 用过 $d$ 个素数步后，$q=(w,x,y,z)$ 仍为整数，模方为 $n=5^d$，独立于其间的翻转与拼接次序。故 $H(q)=(A,B,C)/n$，其中
$$
A=w^2+x^2-y^2-z^2,\qquad B=2(xy+wz),\qquad C=2(xz-wy).
$$
因 $13\nmid n$，无法精确达到 $T$。还可给出定量检验：$A$ 为奇数，$B,C$ 为偶数，故正整数 $13n-3A-4B-12C$ 至少为二。两个方向都是单位矢量，因此
$$
\|H(q)-T\|\ge\frac{2}{\sqrt{13\cdot5^d}} .
$$
这是固定素数步数的弦距下界，随深度增加趋于零。若两个候选读数的欧氏误差都至多为 $\varepsilon<1/\sqrt{13\cdot5^d}$，两个误差球便分离。开放范数十三的旋子 $(2,2,-1,2)$ 后，从起点一步就有 $H=T$。改变中途观察的符号和开放一种新的素数生成元，对精确可达性产生的效应可以由这个目标直接区分。

<a id="schedule-klein-spin-periodic-unfolding-control"></a>

**克莱因缝合与 $720^\circ$ 自旋复原，能否单独迫使平面展开失去平移周期？** `MODEL` 在整点方格上取 $a(x,y)=(x+1,y)$、$b(x,y)=(-x,y+1)$。沿 $a,b$ 识别得到紧致平坦克莱因瓶，因为 $bab^{-1}=a^{-1}$，且 $b^2$ 是竖直平移二。给第 $r$ 行的格子加两种独立标记。第一种是 [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) 的咽喉作用 $J^r(1,2,3,4)$，第二种是一个内部自旋参照 $i^r$，表示同轴半周旋转的连续提升。水平一步保持两种标签，跨行滑移使它们各前进一步。

`ARGUED` 两步后横向咽喉坐标换号，自旋标签也取得负号；四步后两种标签都复原。平面覆盖上带完整标签的图形仍有彼此独立的平移周期 $(1,0),(0,4)$。在每格内附上同一套局部八分球标记，并按各行的翻转传送，四行周期仍成立。这里的自旋是附在格子上的内部参照，其变换已明确指定。

[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) 的 Spectre 与 Chair44 因而给出了另一项可单独检验的要求：在各自的维数中，边界或接触规则究竟排除了哪些全局平移。上面的周期例子没有使用这两套拼片规则。它给出一张可以与非周期展开比较的对照图形，即使观察者已经保留了取向反转和自旋回程也可使用。

## D.5.20.14 原生门轴、有限探针分辨率与更新细分 {#schedule-native-axes-and-subdivisions}

<a id="schedule-native-register-axis-ambiguity"></a>

**把所有地址的六个素数指数分别相加，能否判定三步后回到原来的轴？** `MODEL` 用 §38.18 的平方自由地址 $N\mid30030$ 代表已选的双侧旋子。这里测量的是 $i,j,k$ 的无向轴。右因子对三个轴的置换总是两个相反三循环中的一个。记 $\chi(N)=(N\mid71)$ 为模 71 的勒让德符号。它在地址素数 $2,3,5,7,11,13$ 上依次为 $+,+,+,-,-,-$。若右卦的三个符号为 $\beta_l$，则 $\chi(N)=-\beta_1\beta_2\beta_3$。直接共轭 $i$ 可见，它流向 $j$ 轴当且仅当 $\beta_1\beta_2\beta_3=1$。因此选定三循环的正向后，字中各步的有向步长为 $\chi(N)$ 或统一取其负号，终轴回返恰当这些步长之和模三为零。

`ARGUED` 按时间次序比较两个地址字 $(1,462,1)$ 与 $(14,33,1)$。它们每个地址的左右卦相同，因此带符号起点 $1$ 全程固定。两个字的地址乘积均为 $462$，六个素数寄存器的累计指数完全相同。第一个字的特征为 $(+,+,+)$，直接共轭得到终点 $-i$。第二个为 $(-,-,+)$，共轭得到 $j$。第一个返回 $[i]$，第二个离开它。在固定字长的一步实验中没有回返，二步回返恰当两个特征异号，而这一条件由地址乘积的特征决定。因此三步是相同总账掩盖不同回返的最短字长。结论比较已选择的地址所实施的旋转。运行按优先级选取首个可整除分式的程序还取决于输入寄存器。

<a id="schedule-quarter-hopf-fixed-resolution"></a>

**参考旋子固定为 $1$，只读一根霍普夫轴需要多精细的角度分辨率？** `ARGUED` 比较 $i$ 与 $q i\bar q$ 所在的无向直线，其中 $q=(a+bi+cj+fk)/D$ 属于另外任一正交分支，约分分母 $D\le B$，$B\ge2$。四个分子都是奇数。记两条无向直线的较小夹角为 $\theta\in[0,\pi/2]$，则
$$
\sin^2(\theta/2)=\frac{\min(a^2+b^2,c^2+f^2)}{D^2}.
$$
这是因为两条定向单位向量的内积为 $(a^2+b^2-c^2-f^2)/D^2$。最小值的分子可能为二，下一种可能至少为十。

设 $D_*$ 为上限内满足 $D\equiv2\bmod4$ 且 $D^2-2$ 可写成两个整数平方和的最大 $D$。则最小夹角恰为 $2\arcsin(\sqrt2/D_*)$。用 $D^2-2=a^2+b^2$ 的表示并令 $c=f=1$，即有原始解，且共轭给出另一个分支。这一选择优于所有分子至少为十的候选，证明如下。取 $F_t=2(t^2+t+1)$、$t\ge0$ 整数，则 $(F_t-1)^2+(2t+1)^2+2=F_t^2$。若 $T$ 是上限内最大模四余二数，选 $F_t\le T<F_{t+1}$，便有 $T\le F_t+4t\le5F_t/3$。所以 $10/T^2>2/F_t^2$。最优点必取分子二，继而由 $D_*$ 达到。[可达分支与两平方和检验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-hopf-axis-parity)

因 $F_{t+1}-F_t=O(\sqrt{F_t})$，这一最小角距为 $\sqrt8/B+O(B^{-3/2})$。作为同一标定的参照，[完整旋子的角距](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-finite-resolution)具有 $B^{-1/2}$ 的尺度。两种读数都能精确指认分支，但只取一根轴会使不同分支在实角度上更接近。

<a id="schedule-quarter-hopf-fixed-copy-instrument"></a>

**能否只用自旋输出模拟[零点钟暗端口](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-hopf-dark-zero-budget)，不另外输入延迟？** `MODEL` 给仪器 $m$ 份相同的纯自旋态，$u$ 是它与亮参考态的平方重叠损失。要求在参考态上零误报，且响应不依赖绕参考轴的方位。若只校准一个已知备择 $u>0$，暗概率的最大值是 $1-(1-u)^m$：暗效应在全亮参考张量上为零，故至多是其正交补投影，而该投影可直接达到上界。对 $0<u<1$，模拟指定概率 $0<p(u)<1$ 的最少份数是 $\lceil\log(1-p(u))/\log(1-u)\rceil$；达到上界后按已标定概率随机保留点击即可。完整零点钟的短时式给出 $m\sim\log(1/u)/(4Z)$。

`ARGUED` 若要求同一仪器对未知 $u$ 工作，对参考轴方位取平均后，任意暗效应在对称子空间的激发数基底上对角化。因此可实现的响应恰是
$$
h(u)=\sum_{k=0}^m e_k{m\choose k}u^k(1-u)^{m-k},\quad
0\le e_k\le1,\quad e_0=0.
$$
反过来，测量激发数 $k$ 后以概率 $e_k$ 触发暗端口就得到该式。固定 $m$ 的 $h(u)/u$ 在零点附近有界，完整零点钟的 $p(u)/u$ 却随 $\log(1/u)$ 增长。因此任何固定份数都无法在趋零的一串正损失上精确复现该响应。

对于已知的有限目录 $u_1,\dots,u_r\in(0,1)$，情形不同。假定互异项目的目标值 $p_j$ 都在 $(0,1)$。令 $\Delta$ 为 $\{0,1,u_1,\dots,u_r\}$ 的最小间距，$s=\min_j\min(p_j,1-p_j)$。若 $m\ge(2/\Delta^2)\log(4/s)$，可用同一仪器逐项精确匹配。取互不相交的计数区间 $|k/m-u_j|<\Delta/2$，记 $A_{ij}$ 为真实值 $u_i$ 时落入区间 $j$ 的二项概率。Hoeffding 界给 $1-A_{ii}\le\eta=2e^{-m\Delta^2/2}\le s/2$，故 $\|I-A\|_\infty\le2\eta$。在区间外令暗概率为零，区间内令其为 $c_j$。解 $Ac=p$，则 $\|c-p\|_\infty\le\eta/(1-2\eta)\le s$，所有 $c_j$ 均在 $[0,1]$。这样可同时判读所有目录项并保持参考态零误报。

<a id="schedule-native-subdivide-one-law"></a>

**如果把一次转动和两次转动使用同一套抽取规则，究竟哪种观测会保持等价？** `MODEL` 取第 38.18 节原生旋子的 24 个带符号 Hurwitz 单位组成的群 $G$。一次操作独立抽取 $g\sim\mu$，两次操作读乘积 $g_2g_1$，分布为 $\mu*\mu$。这里比较的是独立的经典抽取；相干路径求和需要另行指定振幅。

`ARGUED` 若读出完整群元素，一次与两次的分布一致恰在 $\mu$ 为某个子群的均匀分布时成立。因为正概率支撑 $H$ 满足 $HH=H$，有限性使它成为子群。取概率最大处 $x$，则 $\mu(x)=\sum_{h\in H}\mu(h)\mu(h^{-1}x)$ 是最大值的加权平均，因而每个 $h^{-1}x$ 都取到最大值。这些点遍历 $H$，故分布均匀。反向结论直接由群乘法的置换性得到。

具体地，按 $1,i,j,k$ 的坐标顺序，从每一对 $g,-g$ 中取第一个非零坐标为正者，构成 12 个代表的集合 $S$，令 $\mu$ 在 $S$ 上均匀。忽略中心符号的空间标架在一次与两次后都均匀分布于 12 种四面体旋转。有符号记录则只需判断乘积是否落在 $-S$。一次抽取该概率为零，两次为 $50/144=25/72$。可直接枚举：在二倍坐标中，$S$ 由四个正坐标轴向量与八个 $(1,\pm1,\pm1,\pm1)$ 构成；轴向量的非零坐标取 $2$。将两个向量作四元数乘法后除以 $2$，在 $12^2$ 个有序结果中计数。每一对相反结果的计数和为 $12$，故落入 $-S$ 的概率也是两分布的总变差。实际读出此符号需要保留有向旋子记录或相干参考。

<a id="schedule-native-subdivision-coherent-signed-register"></a>

**把一段演化在中间切开，什么时候真的保留了路径振幅？** `MODEL` 取第 38.18 节的双侧旋子门，按执行顺序，地址字 $(2,455,429)$ 在带符号寄存器上作用为 $I$，而 $(2,286,154)$ 作用为 $J:g\mapsto-g$。由六个地址按左右因子分别相乘即可核对两项作用。从 $+1$ 或 $-1$ 出发，两种字的每一步相邻单位旋子内积都是 $1/2$；在 $-\kappa\log(\text{内积})$ 的时钟下，两路均耗时 $3\kappa\log2$。取 $|+1\rangle,|-1\rangle$ 为两个可区分的寄存器态，另行制备两字的相干系数。若只读在初点、中点和末点的空间旋转，$+1$ 与 $-1$ 投影到同一点。

`ARGUED` 令 $P_\pm=(I\pm J)/2$，$U(t)=P_++e^{-i\omega t}P_-$。这给出严格的拼接律 $U(T/2)^2=U(T)$，取 $T=6\kappa\log2$ 时每一半正好符合三步门的时钟。由 $|+1\rangle$ 出发，最终读到 $|-1\rangle$ 的概率为 $\sin^2(\omega T/2)$。若中点的两个有向态各留下归一化记录 $e_+,e_-$，最后忽略该记录，写 $c=\langle e_-,e_+\rangle$。在两条翻号历史中，中点分别为 $+1,-1$，两项的系数都是 $(1-e^{-i\omega T})/4$。相加后得到
$$
P_{\rm flip}=\tfrac12(1+\operatorname{Re}c)\sin^2(\omega T/2).
$$
当 $\omega T=\pi$，相同记录给出必然翻号；正交记录给出翻号概率 $1/2$。两种设置使用相同门字、半程时长及端点投影，区分它们的是中途记录对相干交叉项的影响。

## D.5.20.15 门字长度、终点逼近与观测窗口 {#schedule-prime-endpoint-approximation-and-windows}

<a id="schedule-arc-hurwitz-minimum-interior-relabels"></a>

**在[带符号的二十四个旋子](#schedule-hurwitz-finite-path-clock-condition)上，两条同端点、同为 $m$ 步的路线最少经几次局部替换才能相互变换？** `MODEL` 每次只换一个内点，并保持左右相邻的两步均可执行。令 $c_i=(-1)^i x_i$，则原规则 $x_{i+1}\ne-x_i$ 正好变成相邻颜色不同。记两条颜色序列为 $a,b$，$D$ 是取值不同的内点集。若相邻两位置的颜色恰好对调，即 $a_i=b_{i+1},\ a_{i+1}=b_i$，便把它们连成一条互换边。设 $\nu$ 是接触每条互换边所需的最少内点数。

`ARGUED` 最少替换次数恰为 $|D|+\nu$。每个不同的内点必须更改；在原本对调的一对中，先动者无法立即改成目标色，故至少有一端需要经过临时色。所有多走一步的点必须覆盖互换边。为达到下界，先把最小覆盖中的点各换一次临时色，避开该点自身的初色与目标色，以及两个邻点的初色、目标色、当前色。二十四种颜色足够。然后规定：若某邻点的当前色挡住本点的目标色，就让邻点先动。沿一条线，这些先后关系形成环只可能是相邻两点互相等待。原有此类边已被临时色打断，也没有引入新的互等。按剩余先后关系逐点换成目标色即完成变换。

有 $m-1$ 个内点时，最坏替换次数为 $(m-1)+\lfloor(m-1)/2\rfloor$。选内点序号的偶数位就能覆盖每条互换边；两个未在端点出现的颜色交替排满内点，再整体互换，达到该数。若每次合法两步替换引起的总钟差至多为 $\epsilon$，则两条指定路线的钟差至多为 $(|D|+\nu)\epsilon$。替换计数是精确的；由三角不等式得到的计时上界还取决于不同局部误差能否同向累积。

<a id="schedule-arc-norm-five-dense-two-axis-approximation"></a>

**没有范数十三的弧，探测器能分辨多小的空缺？** `MODEL` 沿用[分母为十三的靶方向](#schedule-klein-throat-prime-denominator-gap) $T=(3,4,12)/13$。把 §30.6 的范数五旋子 $1+2i$ 与 $1+2k$ 作用在 Hopf 方向上，所得分别是绕 $x$ 轴和 $z$ 轴的旋转 $R_x(\alpha),R_z(\alpha)$，其中 $\cos\alpha=-3/5,\ \sin\alpha=4/5$。沙盘也给出两者的逆。取初始方向 $e_x$。[§30.6 沙盘的六个旋子](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js#L188)

`ARGUED` 若 $\alpha/(2\pi)$ 为有理数，则 $2\cos\alpha=-6/5$ 是有理代数整数，矛盾。因此整数倍的 $\alpha$ 在圆周上稠密。只需允许两段旋转 $R_x(m\alpha)R_z(n\alpha)e_x$，两个角便各自可逼近任意角。连续映射 $(a,b)\mapsto(\cos b,\sin b\cos a,\sin b\sin a)$ 覆盖整个单位球面，故这些两段指令的终点也在球面上稠密。对本例可取 $\cos b=3/13,\ \sin b>0$ 及 $\tan a=3,\ 0<a<\pi/2$。

有限步实验同时保留精确分母障碍。例如依次左乘 $1+2j,1+2j,1-2k$ 得 $q=(-3,8,4,6)$，其 Hopf 方向为 $(21,28,120)/125$，到靶的弦长平方为 $4/325$。任给正的测量容差，总有一个有限的范数五指令使距离小于该容差；每一个这样的指令又都留下严格正的距离。加入范数十三的旋子可将距离一次降到零。稠密性论证给出存在性，达到给定容差所需的最短指令长度仍是单独的定量问题。

<a id="schedule-arc-identical-endpoint-midpoint-window"></a>

**两条路线对每个终点窗口都等价，赤道上的同一扇窗还能看出先后吗？** `MODEL` 沿用[子午面指令](#schedule-klein-prime-eight-meridian-words)，令初值 $z=1$，$A(z)=(1+2i)z/\sqrt5$，$J(z)=i\bar z$。每条指令各占四分之一全局比较预算。比较两张按执行顺序书写的表 $J,J,A,A$ 与 $A,A,J,J$，只在全局预算 $1/2$ 处额外读取一次 $I(z)=(\operatorname{Re}z)^2/|z|^2$。该模型的预算按门数校准。

`ARGUED` 在这个子午面上 $J^2=1$，故两条路线的终点是同一个带符号单位旋子 $A^2(1)=(-3+4i)/5$，总预算都是 $1$。因此任取依赖终点的仪器，两条路线的读数相同。半拍时，第一条回到 $1$，第二条已经到达 $(-3+4i)/5$。同一窗口给出 $1$ 与 $9/25$，相差 $16/25$。若每次读数的绝对误差都严格小于 $8/25$，两种半拍读数的允许区间仍然互不相交。两条路线在全局预算和带符号终点上均等价。记录中途切割后，观察者能区分两条路线。将预算与物理固有时对应还需要另外指定沿路径计时的规律。

<a id="schedule-arc-seven-rational-endpoint-windows"></a>

**保留四个坐标平方以后，还要从几个固定方向观察，才能区分所有实四元数端点射线？** `MODEL` 对[素数旋子与咽喉的顺序实验](#schedule-prime-throat-signed-octant-word)，给每个非零四元数 $q$ 和每个非零窗口 $v$ 定义读数 $I_v(q)=(v\cdot q)^2/(\|v\|^2\|q\|^2)$。保留四个坐标窗口，再增加三个整数窗口 $v_t=(1,t,t^2,t^3)$，其中 $t=1,2,3$。这三个方向是给寄存器额外校准的终点投影。目标是覆盖实四元数端点射线构成的整个三维实射影空间 $\mathbb{RP}^3$，包括有零坐标的端点。原顺序实验中的那一对终点只用一扇斜窗就可分辨。

`ARGUED` 七个窗口中任取四个都张成 $\mathbb R^4$。若其中有 $k$ 个斜向窗口，垂直于其余 $4-k$ 个坐标窗口的向量至多有 $k$ 个非零坐标。将这些坐标当作次数至多为三的多项式的系数，垂直于所选的 $k$ 个斜向窗口便要求它在 $k$ 个不同正数处为零。当 $k>0$ 时，至多 $k$ 项的非零多项式最多有 $k-1$ 次符号变化。由笛卡尔符号法则，它无法有 $k$ 个不同正根。$k=0$ 时直接由坐标窗口得证。若两个单位端点的七次读数完全相同，每个窗口必垂直于两端点之差或之和。其中至少四个垂直于同一向量，故两端点相等或互为负号。

增加任意两个固定窗口仍会遗漏一对射线。将四个坐标窗口和这两个窗口分成每组三个，各取一个垂直于该组的非零向量 $u,v$。四个坐标窗口分属这两组，故 $u,v$ 的坐标支撑不相交。$u+v$ 与 $u-v$ 因此等长且代表不同射线，每个窗口却给它们同一个读数。这个界针对保留四轴的固定平方投影仪。新窗口能完整区分终点射线。落在同一射线的历史需要路径相关的额外记录才能分辨。例如，[半拍窗口](#schedule-arc-identical-endpoint-midpoint-window)能区分在该窗口给出不同读数的路线。每个终点投影均满足 $I_v(q)=I_v(-q)$。若要在终点比较自旋符号，可以与校准的参照臂相干干涉。若已知初始自旋子并连续追踪整条射影路径，也可由路径提升的唯一性恢复末端符号。[Balan、Casazza 与 Edidin，命题 2.5、推论 2.6](https://math.umd.edu/~rvbalan/PAPERS/MyPapers/AbsValFrame_ACHAarticle.pdf#page=7)

## D.5.20.16 反射路线次序的定时采样 {#schedule-reflected-clock-orders}

<a id="schedule-arc-reflected-block-sampling"></a>

**如果全拍终点和半拍都相同，观察者至少要保存哪些信息才能还原四步的先后？** `MODEL` 沿用[子午面四步实验](#schedule-arc-identical-endpoint-midpoint-window)的 $A(z)=(1+2i)z/\sqrt5$、$J(z)=i\bar z$ 和窗口 $I(z)=(\operatorname{Re}z)^2/|z|^2$。从 $1$ 出发，每一块含四个等预算指令。允许两种按执行顺序书写的块 $P=(J,J,A,A^{-1})$ 和 $Q=(A,A^{-1},J,J)$。每次执行完一条指令后取样，初值另记。

`ARGUED` 两块在初始、半程和终点的带符号状态都是 $1$。按四分之一拍排列，五个强度读数分别是
$$
P:(1,0,1,1/5,1),\qquad Q:(1,1/5,1,0,1).
$$
两者相差一次时间反射。任何关于半拍对称加权的线性和都相等，四分之一拍的单次读数却相差 $1/5$。读数误差严格小于 $1/10$ 即可分辨这一块。

把 $n$ 块独立串接，任意一块都以同一状态开始并返回它。全部 $2^n$ 种历史的逐块起点、半程、终点、门数及门的总用量一致。若观察者只允许在已列的时刻逐点取样 $I$，要在最坏情形辨认整段历史，每一块都须选取至少一个奇数步位置。遗漏一块时，只需翻转该块的选择，所有已取的读数便完全相同。这一论证也允许根据先前读数选择下一次采样。每块读一次四分之一拍即可达到 $n$ 次的下界。这个界的适用范围是指定的逐点观察协议，预算单位由门数给定。

<a id="schedule-arc-native-hexagram-reflected-orders"></a>

**能用 §38.18 的六十四个原生门在整数寄存器上实现同端点、同半拍的时间反射吗？** `MODEL` 记 $G_{l,r}(q)=lq\bar r$。取三个原生卦旋子 $a=(1+i+j+k)/2,\ b=(1-i+j+k)/2,\ c=(1-i-j+k)/2$，令 $U=G_{a,b},\ V=G_{a,c}$。逆门为 $G_{\bar l,\bar r}$，也在同一张表中。按给定次序施门，每门占同样的比较预算，并检查每步整除。这里的选择次序是输入。单个固定优先表如何自动产生这个次序另需控制器。[§38.18 双侧旋子](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) · [沙盘门表](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js)

`ARGUED` 从正整数标量 $q=2$ 出发，$U(2)=(1,1,1,-1)$，$V(2)=(0,0,2,0)$。各自紧随逆门就回到 $2$。两条四步记录 $V,V^{-1},U,U^{-1}$ 与 $U,U^{-1},V,V^{-1}$ 的半程和终点都是同一个带符号整数四元数 $2$。读窗口 $I(q)=(\Re q)^2/\|q\|^2$，在四分之一拍与四分之三拍分别得到 $(0,1/4)$ 和 $(1/4,0)$。种子 $1$ 在执行 $U$ 时产生半整数，故 $2$ 是让这两个完整程序均可执行的最小正整数标量种子。

该种子也允许逐一测试全部六十四个首门。每个 $2l\bar r$ 的坐标都是四个带符号单位的和除以二，故为整数。若两卦三条符号中有 $k$ 条不同，则 $\Re(l\bar r)=1-k/2$。固定左卦时，有 $\binom 3k$ 个相应右卦。遍历门表后，强度 $0,1/4,1$ 分别出现 $24,32,8$ 次。这是在同一初值和同一观察窗下可以直接复算的全表计数。

## D.5.20.17 平移的零点钟、校准误差与素数窗口 {#schedule-shifted-prime-clock-windows}

<a id="schedule-arc-paired-zero-quarter-shift"></a>

**把观察中心移动四分之一拍，能用同一组黎曼零点辨认时间反射吗？** `MODEL` 两条四步记录的强度分别为 $(1,0,1,1/5,1)$ 和 $(1,1/5,1,0,1)$。以半拍为原点，五个取样时刻是 $u=-1/2,-1/4,0,1/4,1/2$。第一条减第二条给出带符号测度 $D=(\delta_{1/4}-\delta_{-1/4})/5$。书中冻结的[经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出非平凡零点的实部 $1/2$。利用共轭对称，选取非空有限组正零点纵坐标 $0<\gamma\le H$，每个共轭对的总权重为 $w_\gamma>0$，在正负纵坐标间平分，所有对的总权重之和为一。以 $g>0$ 校准增益，定义实探测核 $C(u)=\sum_\gamma w_\gamma\cos(g\gamma u)$。

`ARGUED` 关于半拍对称的观测严格给出 $\int C(u)\,dD(u)=0$。把同一探测器的参考时刻从 $u=0$ 移到 $u=+1/4$，即向后一整个采样间隔，差分读数变为
$$
\int C(u-1/4)\,dD(u)=\frac15\sum_\gamma w_\gamma[1-\cos(g\gamma/2)]
=\frac25\sum_\gamma w_\gamma\sin^2(g\gamma/4).
$$
若 $0<g\le4/H$，则所有正弦自变量都在 $(0,1]$ 中。由该区间上 $\sin x\ge x\sin 1$ 可得差分至少为 $g^2\sin^2(1)\sum_\gamma w_\gamma\gamma^2/40>0$。同一对路径在中心读数下等价，在移窗读数下可区分。RH 在此确定谱的位置，路径样本和仪器增益另由模型指定。

<a id="schedule-arc-calibrated-prime-window-smoothing"></a>

**在相同带宽下，给旋子路径读数加平滑窗，能把素数项的一阶校准误差消掉吗？** `MODEL` 半拍镜像路径给出移窗因子 $(1-\cos(at))/5$，取 $a=\log2+\delta$。令 $K_W(x)=(1-|x|/W)_+$，比较两种用于显式公式的频窗 $F_1=K_{2L}$ 和 $F_2=(K_L*K_L)/(2L/3)$，星号表示卷积。二者中心值为一，支集都是 $[-2L,2L]$。取 $L>0,\ |\delta|+2L<\log(3/2)$。移窗后的正素数幂中只有 $2$ 能贡献，在 $|\delta|\le L$ 时其系数为 $[\log2/(10\pi\sqrt2)]F_j(\delta)$。这里所比的是[显式公式](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-bridge-weil-prime-trace)中的素数项。

`ARGUED` 写 $r=|\delta|/L\le1$。三角窗的相对损失为 $1-F_1(\delta)=r/2$。求卷积时把 $y$ 换成 $y/L$，在两个分段线性因子的折点分段积分，得到 $(K_L*K_L)(\delta)=L(2/3-r^2+r^3/2)$。于是
$$
1-F_2(\delta)=\frac32r^2-\frac34r^3 .
$$
两种窗的逆傅里叶权重均非负，因为三角窗对应平方 sinc，卷积对应这些权重的平方乘正常数。以 $r=1/10$ 为例，相同支持宽度下，前一窗损失 $1/20$，平滑窗损失 $57/4000$。对全部 $0<r<1-1/\sqrt3$，平滑窗的损失严格更小。对完整谱读数的误差评估还须计入极点项与伽马项对校准的响应。

<a id="schedule-arc-quarter-shift-one-prime-weil"></a>

**四分之一拍的移窗差能否在显式公式的素数项中只选中一个素数？** `MODEL` 在[移窗实验](#schedule-arc-paired-zero-quarter-shift)中，用强度序列 $(1,0,1,1/5,1)$ 减去 $(1,1/5,1,0,1)$。其移窗差在零点纵坐标 $t$ 上为 $(1-\cos(at))/5$，其中 $a$ 等于增益的一半。取 $a=\log 2$，选 $0<L<\log(3/2)$。令 $K_L(x)=(1-|x|/L)_+$，并用它的傅里叶逆变换 $b_L(t)=L\,\operatorname{sinc}^2(Lt/2)/(2\pi)$ 对各频率加权，这里 $\operatorname{sinc}(y)=\sin(y)/y$，在零点连续延拓。记 $h(t)=b_L(t)(1-\cos(at))/5$。按[本书采用的显式公式和变换约定](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-bridge-weil-prime-trace)，$\widehat h(x)=\int h(t)e^{-ixt}\,dt$。

`ARGUED` 调制使 $\widehat h(x)=[K_L(x)-(K_L(x-a)+K_L(x+a))/2]/5$。在正素数幂的对数中，只有 $\log 2$ 落入支集，其值是 $\widehat h(\log 2)=-1/10$。基带止于 $\log 2$ 之前，正向移窗止于 $\log 3$ 之前。由书中[冻结的经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)，在实纵坐标上对全部非平凡零点按重数求和，得到
$$
\sum_\gamma h(\gamma)=h(i/2)+h(-i/2)+\frac1{2\pi}\int_{\mathbb R}h(t)\bigl[\Re\psi(1/4+it/2)-\log\pi\bigr]\,dt+\frac{\log2}{10\pi\sqrt2},
$$
其中 $\psi=\Gamma'/\Gamma$。函数 $h$ 是整函数，在任一固定水平带中按 $O((1+|t|)^{-2})$ 衰减，零点和及积分绝对收敛。左端是未归一化、非负的谱读数。最后一项是这个带宽下的全部素数幂贡献，完整读数还含极点与伽马项。

## D.5.20.18 绕行记录、零点钟记忆与隐藏控制 {#schedule-winding-and-clock-memory}

<a id="schedule-arc-antipodal-winding-observer-memory"></a>

**观察者只记住绕数除以 $d$ 的余数，[对径绕行实验](#schedule-antipodal-winding-dark-readout)的半通量暗点还能保留多少？** `MODEL` 写 $p_k=h_k/\sum_l h_l$。把 $k\bmod d$ 可逆地写入 $d$ 个正交记忆态，施加 $\alpha=\pi$ 的相位，把绕数寄存器投回初态，最后忽略记忆。此时各余数类内的振幅相加，不同余数类的概率相加。

`ARGUED` 对每个余数类求和，再用有限傅里叶正交性，得到投回概率
$$
P_d=\sum_{r=0}^{d-1}\left|\sum_{k\equiv r\bmod d}p_k e^{i\pi(k+1/2)}\right|^2
=\frac1d\sum_{j=0}^{d-1}|A_s(\pi+2\pi j/d)|^2 .
$$
所以 $P_1=0$，而只记录奇偶性时，在任意热时间 $s$ 都有 $P_2=1/2$。对任何偶数 $d$，和式含有一个模 $2\pi$ 为零的角，其模方为一，故 $P_d\ge1/d$。当 $s\downarrow0$ 时，两个最短提升 $k=0,-1$ 各占一半，任意 $d\ge2$ 的投回概率均趋于 $1/2$。

当 $s\to\infty$，偶数 $d$ 的极限为 $1/d$，对固定奇数 $d\ge3$ 则有 $P_d\sim(2/d)e^{-s/(2d^2)}$。这是因为高斯泊松求和给出
$$
A_s(\alpha)=
\frac{\sum_{n\in\mathbb Z}(-1)^n e^{-s(\alpha-2\pi n)^2/(4\pi^2)}}
{\sum_{n\in\mathbb Z}(-1)^n e^{-sn^2}} .
$$
奇数 $d\ge3$ 的采样角中恰有两个距最近的 $2\pi$ 倍数为 $\pi/d$，其余距之更远。这里的“观察者记忆”就是与绕数纠缠的正交寄存器，各概率都对应同一个明确指定的最终投影。

<a id="schedule-arc-zero-clock-finite-memory-blocks"></a>

**每次都重新取零点与[整趟共用一个零点](#schedule-shared-zero-clock-clustered-cuts)之间，可以直接按记忆长度标定吗？** `MODEL` 把 $n$ 个小拍分成长度相同的区块，每块有固定的 $m$ 个小拍，$m\mid n$。每块独立抽一次完整谱的零点纵坐标，块内给定它之后，各触发独立。取 $g_n=b/(n\log n)$，每次触发都在同一陪集基底上作正交标记，并忽略记录。观察三陪集空间中全部地址投影成功的分支。

`ARGUED` 若 $S_m$ 是 $2m$ 个公平 $\pm1/2$ 变量之和，则一块至少触发一次的概率是 $p_m=\mathbb E[1-F(g_nS_m)]$。固定 $m$，用完整谱尖点和二项式给出
$$
n p_m\longrightarrow cb\,\mathbb E|S_m|,\qquad
\mathbb E|S_m|=m\binom{2m}{m}4^{-m}.
$$
后一式可将二项和按 $S_m$ 正负对称后，把 $j\binom{2m}{m+j}$ 写成两个相邻二项系数之差再求和。整拍中，有触发的区块数趋于均值为 $\kappa_m=cb\binom{2m}{m}4^{-m}$ 的泊松分布，尽管所有触发信号的总均值仍趋于 $cb/2$。

区块内只要存在一次标记，忽略各步 $O(m/n)$ 的门演化后，所有标记合起来都等于一次对角投影 $\mathcal D$，因为 $\mathcal D^2=\mathcal D$。有标记区块的概率是 $O(1/n)$，因此这一近似对单块平均演化的误差为 $O(n^{-2})$，常数可依赖固定的 $m$。未标记区块按长度 $m/n$ 的相干门演化，从而连续观察方程中的强度正好是 $\kappa_m$。先对每个固定 $m$ 作细分极限，再令 $m$ 增加，有 $\kappa_m\sim cb/\sqrt{\pi m}$。同一零点留在观察者时钟中越久，独立起作用的记忆标记就越稀疏。

<a id="schedule-arc-native-prime-tag-controller"></a>

**同一部确定性的整数机器怎样在半拍显示同一旋子，却接着走不同的门？** `MODEL` 取 $G_{l,r}(q)=lq\bar r$，$a=(1+i+j+k)/2,\ b=(1-i+j+k)/2,\ c=(1-i-j+k)/2$，记 $U=G_{a,b}, V=G_{a,c}$。从负载 $q=2$ 出发，$U(2)=(1,1,1,-1)$，$V(2)=(0,0,2,0)$。为执行次序增加素数标签 $p$，编码单一整数四元数 $\Psi=pq$。一条标记为 $p\to r$、负载门为 $G$ 的指令，尝试输出 $(r/p)G(\Psi)$，四个坐标均为整数时可执行。把两行一共八条指令放进同一张固定的优先表。

| 初始标签及后续标签 | 按执行顺序作用的负载门 |
| --- | --- |
| $3\to5\to7\to11\to29$ | $V,V^{-1},U,U^{-1}$ |
| $13\to17\to19\to23\to29$ | $U,U^{-1},V,V^{-1}$ |

`ARGUED` 在每个可达阶段负载的平方范数都是 $4$，指定的门和它的逆都给出整数负载。对一条错误指令，设其分母标签为 $s$。当前标签与 $s$ 是不同奇素数，故 $\Psi$ 模 $s$ 非零。双侧门 $G$ 的矩阵系数以四为公分母，$G$ 在模 $s$ 下可逆，因为其逆门也只有二的幂作分母。该指令自身的分子标签亦与 $s$ 互素。因此错误指令至少留下一个不能被 $s$ 整除的坐标。正确指令恰好唯一，终止标签 $29$ 处无指令可用。

两种输入在半拍均显示负载 $2$，完整寄存器分别为 $14$ 和 $38$，最后都到达 $58$ 并停机。若半拍的完整状态也相等，确定性更新会给出相同的后续负载，但这两条路线的第三步读数不同。因此半拍至少需要两个可区分的控制状态，即一个二元选择。表中在同一程序阶段恰好用了两个标签。比较预算约定为每条成功指令一单位。素数比负责控制，负载部分使用原生双侧门。

## D.5.20.19 用有限钟读数比较固有时与速度预算 {#schedule-matching-clock-rates-and-speeds}

<a id="schedule-smooth-reunion-velocity-triangle"></a>

**用有限推力转弯，两只钟仍能在同一事件重逢、钟面相同而陀螺方向不同吗？** `MODEL` 取[速度三角形](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-ordered-velocity-triangle)的三个单位未来四速度 $T,U,V$。给定固有加速度上限 $A>0$。把每次从 $u$ 到 $v$ 的切换改成一段固有时长 $d$ 的平滑加速。在单位速度双曲面上令 $\eta=\operatorname{arcosh}\langle u,v\rangle$，取光滑递增的 $f:[0,1]\to[0,1]$，$f(0)=0,\ f(1)=1$，所有正阶导数在两端均为零。例如把 $\exp[-1/(z(1-z))]$ 在 $(0,1)$ 上积分并归一化。以 $\sigma=f(\tau/d)$ 指定四速度

$$
w(\tau)=\frac{\sinh((1-\sigma)\eta)\,u+\sinh(\sigma\eta)\,v}{\sinh\eta}.
$$

`ARGUED` 这条双曲面测地线的固有加速度大小是 $\eta|f'(\tau/d)|/d$。取 $d\ge\|f'\|_\infty\max\eta/A$ 就能在三段加速中都满足上限。第一只钟按 $T,U,V,T$ 的次序运动，并在 $U,V$ 匀速段分别走固有时 $3h/5,4h/5$。总固有时为 $P=3d+7h/5$。给第二只钟规定四速度 $w_2(\tau)=w_1(P-\tau)$。四速度值本身仍指向未来，两只钟都从静止出发又回到静止。换元给出 $\int_0^P w_2\,d\tau=\int_0^P w_1\,d\tau$，故两钟在同一个时空事件重逢，且都读 $P$。加速段的位移已包含在这个共同端点中。

沿每条速度测地线，费米–沃克输运恰由[两速度平面内的助推](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-ordered-velocity-triangle)给出。取与 $w$ 正交的标记 $E$，在号差 $(+,-,-)$ 下满足 $\dot E=-\langle\dot w,E\rangle w$。在该平面内取随快度变化的单位切向标记，直接求导即满足此式；垂直于整个平面的标记保持恒定，也满足此式。因此改变加速段的历时或速率曲线，并不改变它的末端标记。两条速度三角形的遍历方向相反，重逢时两根陀螺轴之间的余弦仍为 $1081/1369$，有向正弦仍为 $840/1369$。这里相同的钟时与端点依靠的是四速度历程的逆序；方向读数依靠的是逐段输运的拼接。

<a id="schedule-reunion-steering-time-infimum"></a>

**若每次转弯都有推力上限，完成这次等钟重逢至少要多少固有时？** `MODEL` 在[有限加速度重逢实验](#schedule-smooth-reunion-velocity-triangle)中，两只钟须以相反次序依次访问 $U,V$，始末均静止。在 $U,V$ 上规定的匀速固有时分别为 $3h/5,4h/5$，$h>0$。给定固有加速度上限 $A>0$，允许重逢事件的位置和实验室时刻随所选方案而定。此时两只钟共同读数的锐下界为

$$
P_{\inf}=\frac{7h}{5}+\frac1A\log\frac{25+\sqrt{481}}2 .
$$

[推力受限时固有时的锐界](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md)。

<a id="schedule-arc-rational-clock-and-speed-square-match"></a>

**走两倍长的正交弧，能否同时匹配固有时和低增益下的首个计时响应？** `MODEL` 在[同起止事件的球面导轨](#schedule-orthogonal-octant-clock-matching)中取光速为一，选择长度单位使每条正交短弧长 $60$。两条路线均用实验室时间 $T=559$，在下列非负速度上停留表中的时长。绕行在经过中间正交点时沿第二腿继续行进，允许理想转向。

| 实验室速度 $v$ | $0$ | $13/85$ | $4/5$ | $15/17$ |
| --- | ---: | ---: | ---: | ---: |
| 直达一条弧 | $484$ | $0$ | $75$ | $0$ |
| 绕行两条弧 | $0$ | $510$ | $15$ | $34$ |

`ARGUED` 各列固有时速率 $\sqrt{1-v^2}$ 依次为 $1,84/85,3/5,8/17$。按实验室时长加权相加，两条路线的固有时均为 $529$，而路程 $\int v\,dt$ 分别为 $60$ 与 $120$。两条路线还有相同的 $\int v^2dt=48$。设辅助读数 $C(\lambda)=\int\sqrt{1-\lambda v^2}\,dt$，即有 $C(0)=559,\ C'(0)=-24,\ C(1)=529$ 三项完全相合。第四次速度矩 $\int v^4dt$ 在直达与绕行路线分别为 $768/25$ 与 $664032/24565$。因 $C''(0)=-\int v^4dt/4$，两份读数之差在零附近具有非零的二阶项。因此在足够小的正增益上可以用同一设置区分两条路线。所有速度都严格小于光速，全部数值来自有限有理运算。

<a id="schedule-arc-length-double-evades-finite-clock-gains"></a>

**预先选定有限种速率读数，能否保证区分一次与两次正交的弧长？** `MODEL` 在[球面正交弧实验](#schedule-orthogonal-octant-clock-matching)中保持共同的实验室起止时刻。直达路线长 $L$，绕行两腿各长 $L$。允许等待和分段匀速前进，速限为 $0<w<1$。取有限个互异设置 $0<\lambda_1,\ldots,\lambda_m\le1$，$m\ge1$。每个仪器都沿整条路积累 $C_\lambda=\int_0^T\sqrt{1-\lambda v(t)^2}\,dt$。$\lambda=1$ 是这个度规的固有时。其他设置是另行定义的速率探测器。

`ARGUED` 对任何这样的有限设置，都存在共同的 $T$ 和两份速度表，使所有仪器同时读得相等。令 $F_i(v)=1-\sqrt{1-\lambda_i v^2}$。这些函数在 $(0,w)$ 线性独立，因为比较泰勒级数中 $v^2,\ldots,v^{2m}$ 的系数，得到非零对角因子乘以可逆的范德蒙德矩阵。因此可以在 $(0,w)$ 内选定 $m$ 个速度 $r_j$ 使矩阵 $M_{ij}=F_i(r_j)$ 可逆。取很小的 $\varepsilon>0$，小于所有 $r_j$，解 $Mc=-F(\varepsilon)$。所有 $c_j=O(\varepsilon^2)$。构造带符号的实验室时间分布
$$
\sigma=\delta_\varepsilon-\delta_0+\sum_{j=1}^m c_j(\delta_{r_j}-\delta_0).
$$
总质量为零，且每个 $\int F_i\,d\sigma=0$。正负部分分别有相同总质量 $s$，其速度一阶矩记为 $P,N$。速度 $\varepsilon$ 处有一个完整的正单位原子，所以 $P\ge\varepsilon$。负部分在非零速度处的权重为 $O(\varepsilon^2)$，故 $N=O(\varepsilon^2)$。取 $\varepsilon$ 足够小使 $P>2N$。

给正负两部分各加入公共原子 $z\delta_{r_1}$，其中 $z=(P-2N)/r_1$，再分别除以 $s+z$。两份概率分布仍有完全相同的全部速率读数，平均速度变成 $\bar v_+=2\bar v_->0$。令 $T=L/\bar v_-$，把各原子的权重乘以 $T$ 作为在相应速度所花的时间，就得到直达与绕行的速度表。绕行经过中点时可以切开一个匀速段。这个构造允许实验时长随所选仪器改变。

<a id="schedule-arc-fixed-duration-finite-separator"></a>

**实验时长在选仪器之前已经固定，一组有限读数能否分清单弧与双弧？** `MODEL` 固定[正交弧实验](#schedule-orthogonal-octant-clock-matching)的长度单位 $L>0$、共同实验室时长 $T$ 和速限 $0<w<1$，使 $2L/T\le w$。记 $m=L/T$。令 $\mu$ 为在各非负速度上所花实验室时间的概率分布，等待对应速度零。探测器返回归一化读数 $A_\mu(\lambda)=\int_0^w\sqrt{1-\lambda v^2}\,d\mu(v)$，取 $0<\lambda\le1$。直接走单弧要求平均速度 $m$，沿两条等长弧绕行要求平均速度 $2m$。

`ARGUED` 若两份曲线在一列向零聚集的正设置上相同，解析性使它们在零附近恒等。逐阶求导得到全部偶次速度矩相同，因为 $\sqrt{1-x}$ 的每个正阶泰勒系数均非零。$v^2$ 的分布支撑在紧区间 $[0,w^2]$ 上，多项式一致逼近任意连续函数，故两份分布对 $\sqrt{x}$ 的积分相同，即平均速度相同。

平均速度分别为 $m,2m$ 的两类概率测度在弱收敛拓扑下各自紧致。对它们的任意一对，刚才的论证保证至少一个有理设置 $\lambda\in(0,1]$ 的读数不同。由于每个被积函数有界连续，该设置也能区分这对测度的一个开邻域。对两类测度的乘积取有限子覆盖，即可预先选定有限个有理设置 $\lambda_j$。连续函数 $\max_j|A_\mu(\lambda_j)-A_\nu(\lambda_j)|$ 在这个紧乘积上有正的最小值 $\delta$。若各读数绝对误差均严格小于 $\delta/2$，两种弧长的可能读数仍分离。

这里先给定 $L/T$ 再选仪器。对于[先给定有限仪器再选时长的实验](#schedule-arc-length-double-evades-finite-clock-gains)，时长可以随仪器增长，使每单位实验室时间的弧长差变小。紧致性给出了固定时长下的存在性，具体设置数和噪声余量仍取决于实验参数。

## D.5.20.20 等钟时回路与绕行的相对输运 {#schedule-equal-time-relative-turns}

<a id="schedule-arc-equal-clock-spin-two-circuits"></a>

**沿同一赤道走一圈与两圈，怎样让时钟相同，却在相干合束时读到圈数？** `MODEL` 取[壳内赤道输运](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-shell-return-order-125)的 $r=3/2$，以 $L$ 表示其周长，并设 $c=1$。第一臂先静止 $9L/4$，再以 $12/13$ 走一圈；第二臂以 $3/5$ 走两圈。两臂都在实验室时刻 $10L/3$ 重逢，固有时同为 $8L/3$。在转入和转出运动时允许理想瞬时变速。使两臂在同一实验室标架中静止重逢，并匹配终端动量。若第 $j$ 臂的自由自旋输运为 $F_j$，目标空间平行输运的连续提升为 $H_j$，静止标架中的补偿器施加 $H_j F_j^{-1}$。对每个重复次数，使用相对自旋作用已知的匹配对照设定零相位。将导轨、等待、脉冲、补偿及可能用于筛选成功试次的测量所引入的两臂标量相位差计入 $\phi$。在保留的试次中，两臂等幅且终端记录态相同。在有向心加速度的圆周上，用自由陀螺执行这个协议还需另行校准运动所产生的转动。

`ARGUED` 令 $\beta=3\pi/125$，以平直参考固定提升的符号。重复 $N$ 次整套历程，再合并等幅的两臂，匹配空间模式并校准导轨相位。设初始自旋沿转轴的极化分量为 $s\in[-1,1]$，按所选轴向令相对自旋幅为 $C_N=\cos(N\beta)+i s\sin(N\beta)$。外加相位 $\phi$ 给出 $P_+(\phi)=[1+\operatorname{Re}(e^{i\phi}C_N)]/2$。故对零相位偏置，端口读数与初始极化无关。到 $N=125$，两路的矢量标架第一次完全复原，而相对自旋为 $-1$，初始亮端口完全变暗；到 $N=250$ 恢复原端口。

无极化制备的条纹可见度为 $|\cos(3\pi N/125)|$。由于分母 $125$ 为奇数，整数圈数无法使条纹完全消失。最小可见度为 $\sin(\pi/250)$，第一次出现在 $N=21$，因为 $3\cdot21=63$ 是离 $125/2$ 最近的整数之一。单看实验室用时与固有时，两路在每次重逢都一致。读取中心符号用到了相干参考和预先规定的自旋输运。

<a id="schedule-arc-relative-detour-finite-order-trigram"></a>

**两条绕行的完整速率记录都相同，哪几类有理中点会使相对平行输运在有限次后复原？** `MODEL` 在[圆球正交弧实验](#schedule-orthogonal-octant-clock-matching)中固定 $p=1,q=i$。取 $\operatorname{span}(j,k)$ 内的单位中点 $m,n$。两条路线分别经过 $m$ 和 $n$，沿各自两段短大圆弧采用完全相同的速度表。路程、实验室时间、固有时及所有仅对速率积分的读数都相同。记 $P_m$ 为经 $m$ 的空间 Levi–Civita 平行输运，$D$ 为直达短弧的输运，均从 $T_pS^3$ 到 $T_qS^3$。在有向正交基 $(i,j,k)$ 中比较 $P_n^{-1}P_m$。

`ARGUED` 大圆弧的切向沿弧平移，弧平面以外的常向量保持不变。由此 $D^{-1}P_m$ 将 $i$ 送到 $-m$，将 $m$ 送到 $i$，并固定与两者正交的方向。这是绕 $a_m=m\times i$ 正转四分之一圈，取自旋提升 $h_m=(1+a_m)/\sqrt2$。相对提升 $\bar h_n h_m$ 的实部为 $(1+m\cdot n)/2$。若 $m\cdot n$ 有理，有限阶要求 $1+m\cdot n$ 是一个根单位与其逆之和。因此它是位于 $[0,2]$ 的有理代数整数，只能取 $0,1,2$。反过来，这三种情形都出现。当 $m\cdot n=-1,0,1$ 时，相对向量输运的阶分别为 $2,3,1$，所取提升的阶分别为 $4,6,1$。其他有理点积给出无限阶输运。

例如 $m=j,n=k$ 时，$\bar h_k h_j=(1-j)(1-k)/2=(1+i-j-k)/2$，恰为 §38.18 的一个三爻旋子。对它的共轭作用可以直接取六十四卦表中左右因子相同的门。向量框架三次复原，这一有号自旋提升的三次幂为 $-1$，六次幂为 $1$。此处取的是圆球的空间联络。比较重复实验时使用同一参考架与同一回路方向。[§38.18 原生门](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

## D.5.20.21 单钟分离与有限读数重建 {#schedule-clock-rate-range-and-reconstruction}

<a id="schedule-arc-one-clock-complete-range-threshold"></a>

**在给定时长和速限下，一只可调速率仪什么时候就足以辨认绕行？** `MODEL` 保持[正交弧实验](#schedule-orthogonal-octant-clock-matching)的长度 $L,2L$ 和共同实验室时长 $T$。设 $0<w<1$ 为速限，$r=L/(Tw)\in(0,1/2]$。选定增益 $0<\lambda\le1$，仪器读取时间平均 $A=\langle\sqrt{1-\lambda v^2}\rangle$。$\lambda=1$ 给出固有时与实验室时长之比。

`ARGUED` 令 $F(v)=1-\sqrt{1-\lambda v^2}$。这是 $[0,w]$ 上严格凸的函数，$F(0)=0$。若路线平均速度为 $b$，损失 $1-A$ 的完整区间是 $[F(b),(b/w)F(w)]$。匀速给出下端点，在静止与速限之间分时给出上端点，两种速度分布的任意混合都保持平均速度 $b$。因此两条路线的所有可能读数彼此分离，当且仅当 $F(2rw)>rF(w)$。写 $u=1-\sqrt{1-\lambda w^2}$，平方时 $1-ru>0$，化简后条件为
$$
r>\frac{2}{5+3\sqrt{1-\lambda w^2}}.
$$
严格不等式给出邻近读数之间的正余量 $F(2rw)-rF(w)$，取等时两个闭区间恰好接触。

右端随 $\lambda$ 严格递增，$\lambda\downarrow0$ 时趋于 $1/4$，故存在一只可预先校准、对所有允许速度表都有效的探测器，当且仅当 $L/(Tw)>1/4$。例如 $w=12/13,\ T=10L/3$ 时 $r=13/40$，固有时读数的两个区间在一端恰好相等。任意 $0<\lambda<1$ 则使区间严格分离。这个结论涉及整类速度表，且允许每条路线按自己的速度表通过同一几何终点。

<a id="schedule-arc-finite-gain-speed-reconstruction-bound"></a>

**固定实验时长后，怎样实际选取一组有限增益，并把读数误差换算为弧长误差？** `MODEL` 设实验室速度分布为 $\mu$，$0\le v\le w<1$，$w>0$。在有理设置 $\lambda=jh,\ j=1,\ldots,N$ 上读取归一化损失 $D(\lambda)=1-\int\sqrt{1-\lambda v^2}\,d\mu(v)$，$D(0)=0$ 已知。这里 $h>0,\ Nh\le1$。写 $1-\sqrt{1-x}=\sum_{k\ge1}b_kx^k$，有 $b_k>0,\ \sum b_k=1$。用第 $i$ 阶前向差分 $\Delta_h^iD(0)/(i!\,b_i h^i)$ 估计速度矩 $\int v^{2i}d\mu$，$1\le i\le N$。

`ARGUED` 写 $T_k(\cos\theta)=\cos(k\theta)$。对 $|y|$ 的切比雪夫展开截取
$$
P_N(y)=\frac2\pi+\frac4\pi\sum_{k=1}^N\frac{(-1)^{k+1}T_{2k}(y)}{4k^2-1}=\sum_{i=0}^N a_i y^{2i}.
$$
系数来自 $|\cos\theta|$ 的余弦级数。利用 $|T_{2k}|\le1$ 和望远镜求和得到 $||y|-P_N(y)|\le 2/[\pi(2N+1)]$，$|y|\le1$。把上面的矩估计代入 $w\int P_N(v/w)d\mu(v)$，得到平均速度估计 $\widehat m$。每个实测损失的绝对误差若至多为 $\epsilon$，则
$$
|\widehat m-\textstyle\int v\,d\mu|\le
\frac{2w}{\pi(2N+1)}+
\sum_{i=1}^N \frac{|a_i|\,w^{1-2i}2^i}{i!b_i h^i}
\left[(ihw^2)^{i+1}+\epsilon\right].
$$
因为对设置 $jh,\ j\le i$，损失的第 $i$ 阶泰勒余项至多为 $(ihw^2)^{i+1}$，而差分系数的绝对值总和为 $2^i$。差分消去低于 $i$ 次的项，并把 $\lambda^i$ 变为 $i!h^i$。

在已知时长 $T$ 下，估计弧长 $T\widehat m$ 的绝对误差至多为上式右端乘以 $T$。对于长度 $L$ 与 $2L$ 的路线，依次选择 $N$、足够小的有理 $h$ 与允许的 $\epsilon$，使上述平均速度误差界小于 $L/(2T)$，等价地使弧长误差界小于 $L/2$，即可用平均速度门槛 $3L/(2T)$ 分类。第一项随 $N$ 增大而减小，固定 $N$ 后，截断差分的误差随 $h$ 线性趋零，而高阶噪声因子会按 $h^{-i}$ 增长。这些参数同时决定所需的观测精度。

## D.5.20.22 零点钟的探测增益选择 {#schedule-zero-clock-gain-calibration}

<a id="schedule-zero-literal-pointer-finite-scan"></a>

**只测[零点相位钟](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-literal-pointer-prime-gains)的斜率跳变，增益要扫到多大才能恢复指针的三个平方分量？** `MODEL` 使用全体带重数的正负零点、理想的尖点位置及带符号跳高。设三个亏量按 $d_1\ge d_2\ge d_3$ 排列。每项在 $[0,1]$，且 $\sum d_a=2$。因此 $d_1\ge2/3$，又因 $d_1\le1$ 而有 $d_2\ge1/2$。

`ARGUED` 开区间 $0<g<2\log2$ 足够。第一处跳变给出 $d_1$ 及其重数。从跳变数据中扣去这些通道的全部贡献，包括较高素数幂。若最大值只出现一次且 $d_2>1/2$，第二个亏量的首跳仍在区间内，剩下一个由总和给出。若余下两项在区间内都没有跳变，则二者都至多为 $1/2$。总和迫使三项为 $(1,1/2,1/2)$。这也解释了为何无需测量右端点。

对任何 $0<G<2\log2$，取小量 $0<\epsilon<1/2$ 使 $(1/2+\epsilon)G<\log2$。两组亏量 $(1,1/2,1/2)$ 与 $(1,1/2+\epsilon,1/2-\epsilon)$ 都来自单位指针，在 $0<g<G$ 内只有共同的 $d=1$ 通道可能产生跳变。故二者的跳变记录完全相同。这个下界针对只记录跳变位置和跳高的仪器，光滑区间内的函数值是另一种数据。

<a id="schedule-zero-clock-cuts-first-prime-ratio"></a>

**在[快慢顺序相反的两次行程](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-clock-stations-invisible-speed-orders)间，能否用书中已核验的 RH 零点钟定位观察切面？** `MODEL` 区间长 $L$，中途站的弧长坐标为 $0<x<L$，记 $m=\min(x,L-x)$。两次首次到站的坐标时差 $d_t=5m/12$，固有时差 $d_\tau=7m/12$。将钟差送入两路等幅相干的暗端口，两路共享一次零点抽样，不留可区分的路径记录。装置将两路的首次到站读数相干存储，补偿抵达时差，以同一增益单位在同一事件合束，并在零增益时标定为全暗。选取完整的带重数正负零点谱，权重为 $1/[Z(1+\gamma^2)]$，记 $F(s)=\mathbb E\cos(\gamma s)$。两种钟各给出 $P_X(g)=[1-F(gd_X)]/2$。此耦合使用[经典 RH 冻结声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)所确定的临界线谱。[上游冻结项 GRH.riemannHypothesis](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` 由[显式公式的素数折点](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)，首次正增益跳变的位置与导数跃量为
$$
g_X=\frac{\log2}{d_X},\qquad J_X=-\frac{d_X\log2}{2Z\sqrt2}.
$$
故 $g_t/g_\tau=J_\tau/J_t=7/5$，且两个通道都满足 $g_XJ_X=-(\log2)^2/(2Z\sqrt2)$。固有时通道给出 $m=12\log2/(7g_\tau)$，两个镜像站位 $x,L-x$ 仍给出相同读数。若仪器只在开区间 $0<g<G$ 记录尖点，须有 $m>12\log2/(7G)$ 才能检出这个素数折点。弧长中点最早可检出，条件为 $G>24\log2/(7L)$。有限零点截断给出的光滑曲线需要另行规定有限精度下的检测程序。

<a id="schedule-zero-full-zero-trace-symmetric-error"></a>

**把增益向两侧各偏移一次，能否直接控制整份零点读数的误差？** `MODEL` 对记录 $(1,0,1,1/5,1)$ 减去 $(1,1/5,1,0,1)$，把半拍置于零，得到 $D=(\delta_{1/4}-\delta_{-1/4})/5$。将实余弦探测中心移至 $+1/4$ 后，单频差为 $(1-\cos(a\gamma))/5$，这里 $a$ 是增益的一半。取 $L>0$，令 $B(t)=\operatorname{sinc}^4(Lt/2)$，其中 $\operatorname{sinc}(y)=\sin(y)/y$ 并在 $0$ 取 $1$。采用书中[冻结的经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)，对所有有符号零点纵坐标按重数求和，定义 $S(a)=\sum_\gamma B(\gamma)(1-\cos(a\gamma))/5$ 和 $M_2=\sum_\gamma B(\gamma)\gamma^2$。利用 $N(T)=O(T\log T)$ 及 $B(t)=O((1+|t|)^{-4})$，按倍增区间求和可得 $M_2<\infty$。

`ARGUED` 在 $a+\eta$ 和 $a-\eta$ 分别取一次读数并做等权平均，其偏离 $S(a)$ 的量为
$$
\frac{S(a+\eta)+S(a-\eta)}2-S(a)=\frac15\sum_\gamma B(\gamma)\cos(a\gamma)[1-\cos(\eta\gamma)].
$$
因此任意实数 $a,\eta$ 均有绝对误差上界 $M_2\eta^2/10$。在 $a=0$ 处用支配收敛可得该差除以 $\eta^2$ 趋于 $M_2/10$，给出全域常数的锐性。若装置只取一次 $S(a+\eta)$，一般仍有 $S'(a)\eta$ 这一项。同样的扫描可选在 $a=\log2$，但此处上界已经覆盖全部谱贡献。双侧方案使用相对目标大小相等、方向相反的半增益偏移，使两次读数的一阶项相消。在 $a=0$ 处，偶性给出 $S(-\eta)=S(\eta)$，只取其中一次也足够。

<a id="schedule-zero-clock-optimal-single-gain-gap"></a>

**面对有误差的速率读数，一只仪器应调到哪个增益？** `MODEL` 在[单表判别实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-one-clock-complete-range-threshold)中令 $r=L/(Tw)$，其中单弧长 $L$，公共时长 $T$，速限 $0<w<1$。设 $1/4<r\le1/2$，使某个设置足以分开两类完整速度表。归一化读数为 $T^{-1}\int_0^T\sqrt{1-\lambda v^2}\,dt$。记 $x=\lambda w^2$。两类损失区间之间的有向间隔为
$$
G(x)=1-\sqrt{1-4r^2x}-r(1-\sqrt{1-x}).
$$

`ARGUED` 导数的符号等于 $4r\sqrt{1-x}-\sqrt{1-4r^2x}$ 的符号。两项均非负，比较平方得到唯一可能的转折点 $x_0=(16r^2-1)/(12r^2)$，在其左侧 $G$ 递增，右侧递减。因此最大最坏情形间隔的设置是 $\lambda_*=\min(1,x_0/w^2)$。若 $x_0\le w^2$，最大间隔可化成 $1-r-(\sqrt3/2)\sqrt{1-4r^2}$。若 $x_0>w^2$，取实验的固有时设置 $\lambda_*=1$，间隔为 $G(w^2)$。

在 $w=12/13,\ T=10L/3$ 时，固有时区间恰好接触。最佳辅助设置为 $\lambda_*=23/36$，得到精确间隔 $(27-3\sqrt{77})/40$。两边最近的读数都可由允许的路线达到，故逐次绝对误差严格小于该间隔的一半时可以可靠分类。在误差恰等于一半时，两类输出可以给出相同的观测值。

## 四拍路径上的时钟、相位与地址 {#schedule-four-tick-measurements}

<a id="schedule-four-native-ticks-horizontal-hopf-phase"></a>

**四拍重逢的两条原生路线，在标准霍普夫联络下相差多少？** `MODEL` 在[原生门的一次与两次转向实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-gate-right-turn-clock-reunion)中，球面状态从 $q_0=-k$ 到达 $k$。相同的标准球面度规还给出霍普夫投影 $\pi(P)=Pq_0P^{-1}$，右纤维群为 $\exp(q_0 u)$。以 $u$ 增大为正，取标准联络 $\mathcal A=\langle\operatorname{Im}(P^{-1}dP),q_0\rangle$。两条路线均从提升 $P(0)=1$ 出发。这里比较球面状态路线在这个主丛中的水平提升。

`ARGUED` 每拍历时 $D$，随动生成元分别是 $(i+j+k)\pi/(3\sqrt3D)$ 与 $(-i+j+k)\pi/(3\sqrt3D)$。它们沿 $q_0$ 的分量同为 $-\pi/(3\sqrt3D)$，故两条四拍路线的联络积分都是 $-4\pi/(3\sqrt3)$。把提升 $P(t)$ 在右侧乘以 $\exp(-q_0\int_0^t\mathcal A)$ 就得到起点相同的水平提升 $\widehat P(t)$。原始提升到达 $P_1=-j$ 与 $P_2=-i$。公共水平修正位于同一交换纤维群，而 $P_2^{-1}P_1=-k=q_0$，所以

$$
\widehat P_2(4D)^{-1}\widehat P_1(4D)=q_0=\exp(q_0\pi/2).
$$

在这个取向下，第一条路线的水平提升比第二条多四分之一圈。单独减去两个原始提升的联络积分会漏掉末端两标架之间的纤维转角。

在单位球面上还可以只携带切向箭头。若 $\widehat P^{-1}\dot{\widehat P}$ 垂直 $q_0$，则空间角速度 $2\widehat P(\widehat P^{-1}\dot{\widehat P})\widehat P^{-1}$ 垂直当前位置 $q$。它与被携带的切向箭头作叉积只产生球面法向分量，所以箭头的球面协变导数为零。水平提升因而给出标准球面的平行输运。纤维元 $\exp(q_0\pi/2)$ 的共轭把每个起始切向量转过 $\pi$，两只相同的有向箭头重逢时正好反向。计时读数、球面的方向读数和带相位参照的纤维读数在同一对路线中都有精确结果。

<a id="schedule-clifford-path-sum-depends-on-route-measure"></a>

**同一紧致环面上，等预算、共端点的弧是否唯一确定归一化路径和？** `MODEL` 沿用[克利福德环面的同端点弧与联络](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier)。本实验允许细分格之间任意转向。把实验室时间 $T$ 分为 $M=2N$ 个等长格，$\Delta=T/M$。每条路线在恰好 $N$ 格走第一轴、其余格走第二轴。所有路线同一时刻抵达同一旋子端点。取各格内度规时程 $d$ 的平均值为 $D_j$，把第一轴记为 $\sigma_j=1$、第二轴记为 $\sigma_j=-1$。以标准圆球输运为参照，给每条路的相位取 $\Phi=(s\Delta/\sqrt2)\sum_j\sigma_jD_j$，对 $e^{i\Phi}$ 作归一化加权和。这里明确给定了联络、权重与相位参照。

`ARGUED` 首先，令所有 $\binom{M}{N}$ 条平衡路线权重相等。互补路线使 $\Phi$ 反号，因而路径和 $V_M=\mathbb E e^{i\Phi}=\mathbb E\cos\Phi$ 为实数。由对称性 $\mathbb E\sigma_i=0$。对 $\sum_i\sigma_i=0$ 平方取平均得 $i\ne j$ 时 $\mathbb E(\sigma_i\sigma_j)=-1/(M-1)$。令 $\bar D=M^{-1}\sum_jD_j$，于是

$$
\begin{aligned}
\operatorname{Var}\Phi
&=\frac{s^2\Delta^2}{2}\frac{M}{M-1}\sum_{j=1}^{M}(D_j-\bar D)^2,\\
0\le 1-V_M&\le\tfrac12\operatorname{Var}\Phi .
\end{aligned}
$$

最后一个界来自 $1-\cos x\le x^2/2$。若 $|d|\le d_{\max}$，就有 $1-V_M\le s^2 T^2 d_{\max}^2/[4(M-1)]$。因此即使大多数路线有很多次转向，沿这套权重细分仍得到 $V_M\to1$。

再在相同实验中固定 $d(t)=\epsilon\sin(4\pi t/T)$。取 $M$ 为四的倍数，仅给第一轴时间集 $[0,T/4]\cup[T/2,3T/4]$ 和它的补集各一半权重。两路线的相位为 $\pm\sqrt2s\epsilon T/\pi$，在任一级细分的相干和都是 $\cos(\sqrt2s\epsilon T/\pi)$。取 $0<\sqrt2s\epsilon T/\pi<\pi/2$ 就与前一种极限严格不同。紧致空间、旋子端点、实验室总时间和输入历史在两次比较中相同。要由路径积分预测干涉幅，还需要指定路径如何制备或赋权，以及沿途积累的作用量或相位。

<a id="schedule-native-four-tick-fractran-address-trace"></a>

**一次与两次转向的四拍重逢能否由一个整数 FRACTRAN 程序实际读出？** `MODEL` 在[原生四拍路线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-gate-right-turn-clock-reunion)中，用 §38.18 的六素数 $2,3,5,7,11,13$ 编译两侧相同的三爻。正号置位，六素数乘积为 $M=30030$。四个实验室地址 $(+++),(++-),(+-+),(+--)$ 分别为 $30030,462,910,14$。取一个普通有序 FRACTRAN 程序，每步使用从左到右第一条使当前整数乘积仍为整数的分式。每次成功转移时，先从转移前的整数 $n$ 读出 $\gcd(n,M)$，再在球面寄存器上施加这个地址的双侧门。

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

<a id="schedule-analytic-history-quarter-dwell-threshold"></a>

**已知时程只有有限个傅里叶模时，最短停留时间留下的盲区还会破坏精确辨认吗？** `MODEL` 在[带最短停留时间的三转向实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-three-turn-minimum-dwell-invisible-intervals)中，保持每轴总时长 $H=T/2$，令每段至少持续 $h$。取 $0<s<1/\sqrt2$，连续时程的值在 $(-1,1)$ 内。现增加一个可检验的模型限制，令时程在包含整个观测区间的连通开区间上实解析，有限傅里叶多项式满足此条件。

`ARGUED` 若 $0<h<T/4$，三个转向时刻仍有开集可选。之前的区间积分论证表明，两种制备的相位完全相同时，$f=\tilde d-d$ 在一个非空开区间内恒定。两种制备的终点钟也相同时，$g(\tilde d)-g(d)$ 在该区间内恒定，其中 $g(x)=\sqrt{1-s^2-s^2x}-\sqrt{1-s^2+s^2x}$。两种差都实解析，故各自在全观测区间上恒定。于是 $\tilde d=d+k$。若 $d$ 非恒定，对其值域内部有 $g'(x+k)=g'(x)$，而 $g'$ 随 $|x|$ 严格递减，故 $k=0$。此论证使用全部允许路线的精确读数与解析先验。

阈值 $T/4$ 已对一次谐波达到。取 $0<b<c$、$b+c<1$ 及 $d_\pm(t)=\pm c+b\cos(2\pi t/T)$。当 $T/4\le h\le H$ 时，至多三次转向的任何合法设置都是完整四分之一拍的并。相位中的恒定差 $2c$ 被两轴等时长消去。记 $u=b\cos(2\pi t/T)$，两轴钟率之和是 $d$ 的偶函数，所以它在两种制备上的全拍积分由平移半周期而相同。两轴钟率之差的制备对比则为 $g(c+u)+g(c-u)$，它是 $u$ 的偶函数，四个季度内的积分完全相等。任一合法设置恰选两个季度走第一轴，便消去了这部分钟差。因此这两条处处相差 $2c$ 的解析时程同时给出相同的末钟与末端相位。
