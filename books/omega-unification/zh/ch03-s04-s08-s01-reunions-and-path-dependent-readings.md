# D.5.17 时钟重逢与依赖路径的读数

## D.5.17.1 推力受限时固有时的锐界 {#reunion-bounded-thrust-time}

**若每次转弯都有推力上限，完成这次等钟重逢至少要多少固有时？** `MODEL` 在[有限加速度重逢实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-smooth-reunion-velocity-triangle)中，两只钟须以相反次序依次访问 $U,V$，始末均静止。在 $U,V$ 上规定的匀速固有时分别为 $3h/5,4h/5$，$h>0$。给定固有加速度上限 $A>0$，允许重逢事件的位置和实验室时刻随所选方案而定。此时两只钟共同读数的锐下界为

$$
P_{\inf}=\frac{7h}{5}+\frac1A\log\frac{25+\sqrt{481}}2 .
$$

`ARGUED` 固有加速度的大小是四速度在单位未来双曲面上的运动速率。每段切换时长至少为两端双曲距离除以 $A$。对 $T,U,V,T$ 依次得到距离 $\operatorname{arcosh}(5/3),\operatorname{arcosh}(25/12),\operatorname{arcosh}(5/4)$；其和为上式中的对数。允许加速度分段连续时，在三条最短测地线上以恒定双曲速率 $A$ 行进，即可同时达到三个下界。给另一只钟取逆序的四速度历程，它就以同一固有时重逢并保留上述方向差。

若要求整个速度历程光滑，在每段正时长匀速运动的边界，加速度须连续降到零，故无法处处以 $A$ 完成最短切换。把恒定加速的首尾各换成越来越短的光滑过渡并保持速率不超过 $A$，再调整历时使积分恰好等于该段双曲距离，总历时就能任意逼近上式。因此同一个数对分段连续的加速度是最小值，对光滑历程是下确界。

返回[两条速度路线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-steering-time-infimum)。

## D.5.17.2 用场梯度与场矩区分路径 {#reunion-field-path-moments}

<a id="reunion-route-reunion-path-field-gradient"></a>

**两只钟重逢时，若钟面和陀螺都相同，哪一种局部读数还能区分它们走过的路？** `MODEL` 在平直实验室规定两段运动 $X,Y$，分别沿正 $x$ 轴走 $a>0$、沿正 $y$ 轴走 $b>0$。每段都从静止开始，平滑加速、减速，末尾静止，再把同一速度历程平移到下一处使用。每一段的速度始终共线，故费米–沃克输运在返回静止时对标架的作用为恒等。凡是使用同样数量 $X,Y$ 的两条路径，都在同一时空事件重逢，累计的固有时相同，陀螺也同向。[重逢与标架输运](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-smooth-reunion-velocity-triangle)

另装一只被动相位探针，给定静态阿贝尔联络 $\alpha$，其曲率为 $d\alpha=f(x)\,dx\wedge dy$。假定导轨维持上述运动且探针相干。取 $A_0=XY,\ B_0=YX$，反复拼接 $A_{m+1}=A_m B_m,\ B_{m+1}=B_m A_m$；按字母的书写次序行走。以 $L_m(f)$ 记沿 $A_m$ 与 $B_m$ 所积 $\alpha$ 的差。斯托克斯公式给出 $L_0(f)=b\int_0^a f(x)\,dx$。第 $m$ 对有共同空间位移 $(2^m a,2^m b)$，所以设 $T_d f(x)=f(x+d)$，路径拼接立即给出 $L_{m+1}(f)=L_m(f)-L_m(T_{2^m a}f)$。

`ARGUED` 两条四段路线 $XYYX$ 与 $YXXY$ 对任意常量 $f$ 的读数相同。施加线性梯度 $f(x)=B_0+gx$，两路的积分差恰为 $-g a^2b$。更一般地，每次有限差分让多项式降一次，故 $L_m$ 对低于 $m$ 次的任意多项式均为零，首个可见的幂给出

$$
L_m(x^m)=(-1)^m m!\,2^{m(m-1)/2} a^{m+1}b .
$$

相位仪实际读取的是乘以耦合常数后的角度模 $2\pi$。要辨认上述带符号的积分差，可标定增益并在小相位区读出，或连续扫描增益展开相位。用这个给定的探针，观测者能够检验两条等钟路线对哪一类场分布具有相同响应。

<a id="reunion-route-reunion-gradient-finite-resolution"></a>

**若固定出发点和重逢点，把两条路线切得越来越细，还能测出多大的差异？** 沿用[正交两段的拼接](#reunion-route-reunion-path-field-gradient)，固定共同空间端点 $(X,Y)$，令 $N=2^m,\ a=X/N,\ b=Y/N$。两条路各包含 $N$ 次水平和 $N$ 次竖直移动。再给场的空间分辨率一个明确约束，设 $|f^{(m)}|\le M$ 于 $[0,X]$。则以整个包围矩形的面积作单位，有锐界

$$
\frac{|L_m(f)|}{XY}\le M X^m\,2^{-m(m+5)/2}.
$$

`ARGUED` 将每个差分 $f(x)-f(x+d)$ 写成 $-\int_0^d f'(x+y)\,dy$。迭代后得到 $m$ 重积分，移距依次是 $a,2a,\ldots,2^{m-1}a$，最外层仍对一个宽 $a$ 高 $b$ 的小格积分。乘起这些长度并代入 $a,b$ 即得上界，$f(x)=Mx^m/m!$ 达到等号。若只给幅度界 $|f|\le C$，由 $N$ 个列内小格的有符号和立得 $|L_m|/(XY)\le C/N$。让每个列区间的场分别逼近相应符号乘 $C$，用越来越窄的光滑过渡连接，就能任意逼近此幅度界。

还可分别施加正弦场与余弦场来测复响应。对 $f(x)=e^{i\kappa x}$ 写 $\operatorname{sinc}u=\sin(u)/u$，$\operatorname{sinc}0=1$，则

$$
\frac{|L_m(f)|}{XY}=\frac{1}{N^2}
\left|\operatorname{sinc}\frac{\kappa X}{2N}\right|
\prod_{\ell=0}^{m-1}2\left|\sin\frac{2^\ell\kappa X}{2N}\right|.
$$

第一个因子来自单个小格内的积分，每次交换顺序再引入一个正弦因子。例如 $m\ge1$ 时，若 $\kappa X$ 为 $4\pi$ 的整数倍，最长移距 $X/2$ 对应的因子即为零。于是两条不同的路线在整个这组场上都给相同读数；改变空间频率则可检验差异是否重新出现。

<a id="reunion-route-monotone-path-moment-completeness"></a>

**知道端点和每个方向的总步数，哪些场读数足以识别整条路线？** `MODEL` 在[正交移动实验](#reunion-route-reunion-path-field-gradient)中容许全部单调路线，每条含 $n$ 个宽 $a$ 的水平步和 $m$ 个高 $b$ 的竖直步，$n\ge2$。从零起计，路线横穿第 $j$ 列时的高度是 $b h_j$，其中 $0\le h_0\le\cdots\le h_{n-1}\le m$ 为整数。这组高度给出全部转弯的位置。取探针联络 $\alpha=-yf(x)\,dx$，并以先水平走完再竖直走完的路线作参照。相对积分为

$$
-b\sum_{j=0}^{n-1} h_j\int_{ja}^{(j+1)a}f(x)\,dx .
$$

`ARGUED` 依次设置 $f(x)=1,x,\ldots,x^{n-1}$。对幂 $x^k$，列积分是关于 $j$ 的 $k$ 次多项式，首项系数为 $a^{k+1}$。这些多项式构成一组基，在 $n$ 个相异列上取值的矩阵可逆。因此这组已展开的相位读数能逐列恢复高度。

如果只测到 $n-2$ 次，两条不同路线能否把所有读数都藏起来，取决于竖直步数。两组高度之差 $d_j$ 必为 $\lambda(-1)^j\binom{n-1}{j}$，因为这个有限差分向量消去所有较低阶幂，而相应矩阵只有一维零空间。由此非零的 $\lambda=d_0$ 为整数。补上 $d_{-1}=d_n=0$，所有正增量的和不能超过单条路线的竖直步数 $m$。由于 $d_j$ 交替变号，正增量之和恰为 $\sum_j|d_j|=2^{n-1}|\lambda|$。反过来，将 $d$ 的各正增量给第一条路线，各负增量的绝对值给第二条，剩余相同的竖直步在终列后补齐，即得所求的一对。因此存在这样的两路当且仅当 $m\ge2^{n-1}$。下一项 $x^{n-1}$ 给出的读数差绝对值为 $b|\lambda|a^n(n-1)!$。例如 $n=3,m=4$ 时，高度 $(1,1,4)$ 与 $(0,3,3)$ 对常量场和线性场读数相同，二次场的积分差绝对值为 $2ba^3$。

## D.5.17.3 以零点谱标定的场 {#reunion-field-spectral-clocks}

<a id="reunion-route-reunion-zero-spectrum-field"></a>

**用零点钟标定探针的空间分布时，等钟路线能分辨完整谱与有限截断吗？** `MODEL` 在[固定端点的场探针](#reunion-route-reunion-gradient-finite-resolution)上作两次拼接换序，四列小格的符号为 $+,-,-,+$。对已标定的 $s>0$，规定静态曲率密度 $f(x)=M(sx/X)$，其中 $M(t)=\mathbb E\cos(\gamma t)$ 为同一中心零点制备的归一化余弦读数。记 $C(s)=L_2(f)/(XY)$，$J(t)=\int_0^t M(v)\,dv$。逐列积分得到

$$
4sC(s)=J(s)-2J(3s/4)+2J(s/4).
$$

`ARGUED` 写 $r=x/X$，以 $\mathcal L(g)=\tfrac14\int_0^1 e(r)g(r)\,dr$ 表示四列符号 $e(r)$ 的作用。它消去 $1,r$，且 $\mathcal L(r^2)=1/64$。对任一固定的非空有限零点截断，$C(s)=-\mathbb E(\gamma^2)s^2/128+O(s^4)$。对书中以经典 RH 为输入的、宽度为一的完整谱，[局部显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)给出的非解析项为 $\sinh(t)\log t/(2Z)$，其中 $Z$ 为归一化质量。代入 $t=sr$ 时，$sr\log s$ 也被消去，留下

$$
C(s)=\frac{s}{128Z}\left(16\log2-9\log3\right)+O(s^2).
$$

括号为正，因为 $2^{16}>3^9$。因此对充分小的正 $s$，完整谱与每个固定有限截断的读数符号相反；可用的 $s$ 的范围依赖截断。完整谱在 $s=\log2$ 还留下一项可定位的特征：只有 $J(s)$ 到达首个素数幂，$C$ 与 $C'$ 连续，$C''$ 的右极限减左极限为 $1/(4Z\sqrt2)$。这个信号取决于所规定的场分布与相位读出。

## D.5.17.4 卦门输运与寄存器执行 {#reunion-field-hexagram-execution}

<a id="reunion-route-hexagram-path-concatenation-census"></a>

**把正交两段的次序反复对换，六十四卦的输运最终会一致吗？** `MODEL` 将[场探针](#reunion-route-reunion-path-field-gradient)的两段移动 $X,Y$ 分别配上一个固定的[§38.18 双侧门](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)。每个门作用为 $q\mapsto u_s q u_t^{-1}$，其中 $u_s=(1+s_1i+s_2j+s_3k)/2$，左右各自独立取八个符号三元组。这里只比较选定门的旋子作用；若作带优先级的整除程序，还须另行规定输入寄存器与门的启用条件。按算子乘法写 $P_0=XY,\ Q_0=YX$，随后取 $P_{m+1}=P_mQ_m,\ Q_{m+1}=Q_mP_m$。表中“相等”指作用于所有初态都相等。

| 换序层数 | 单侧相同、相反、其余（共 64 对） | 双侧在带符号旋子上相等（共 4096 对） | 双侧在射线上相等（共 4096 对） |
| --- | --- | --- | --- |
| $0$ | $16,0,48$ | $256$ | $256$ |
| $1$ | $16,24,24$ | $832$ | $1600$ |
| $m\ge2$ | $40,0,24$ | $1600$ | $1600$ |

`ARGUED` 可用整数复算整张表。单侧先枚举八个 $s$ 与八个 $t$。存储二倍坐标 $(r,v)=2u$（$v$ 为三维向量），每次乘法用 $((r w-v\cdot z),\,r z+w v+v\times z)/2$；输出仍为二倍坐标。对每对分别由 $(u_su_t,u_tu_s)$ 开始迭代。符号三元组有零个或三个位置不同时，两因子对易，共 $16$ 对。仅有一个位置不同时，$24$ 对在第 $1$ 层两积互为负数，下一层起相同。有两个位置不同时，$24$ 对的有序积在第 $4$ 层逐对回到第 $0$ 层，且前四层均不互为正负。检查这四次迭代即验证全部层数。带符号双侧作用相等要求左右两侧各自相同或各自相反，且两侧符号一致；在射线上比较时，两侧符号独立。从这两个条件得到表的后两列。

例如给 $X,Y$ 的左侧分别取 $(1+i+j+k)/2$ 与 $(1+i-j-k)/2$，右侧取相同的旋子。第 $1$ 层的两个左侧积恰为原来的第二、第一旋子。相同的右侧输运不能消去它们的差别。随层数增长，低阶静态阿贝尔场读数可全部相等，而这两个固定卦门仍能辨认次序。

<a id="reunion-route-hexagram-executable-prefixes"></a>

**若每一步都要通过整数整除门，何时能从停机时刻直接认出换序？** `MODEL` 对[六十四卦的成对门字](#reunion-route-hexagram-path-concatenation-census)，以实际执行顺序从头读指令，每步只尝试该字指定的门，记录首次失败前执行了几步。两个字都有相同数量的 $X,Y$，而且开头两步分别为 $XY$ 与 $YX$（互换两字名不影响计数）。用[整数门的陪集准则](ch03-s04-s11-composable-smoothing-windows.md)，坐标和为偶数的输入在每一步都可执行。坐标和为奇数时，一个门可执行恰当且仅当左右三爻属于 $Q_8$ 的同一陪集；若可执行，输出仍为奇坐标和。六十四门中有 $32$ 个满足此条件。

`ARGUED` 对奇坐标和输入，在 $4096$ 个有序门对中，有 $1024$ 对使两条路线都完成，$1024$ 对使两条都立即停下，其余 $2048$ 对在一臂走一步、另一臂走零步后停下。对两条都完成的 $1024$ 对，再比较末端输运。下表分别要求对所有奇坐标和输入带符号值相同，或实四元数射线 $[q]=\{q,-q\}$ 相同（在固定范数上）。

| 换序层数 | 带符号输出相同 | 实射影输出相同 |
| --- | --- | --- |
| $0$ | $64$ | $64$ |
| $1$ | $352$ | $544$ |
| $m\ge2$ | $544$ | $544$ |

要复算，按单侧两组三爻间的 Hamming 距离分奇偶。从前一表的单侧分类看，偶距离的 $32$ 对在每一层有 $8$ 对相同、$24$ 对非中心。奇距离在第 $0$ 层也如此，第 $1$ 层变成 $8$ 对相同、$24$ 对相反，从第 $2$ 层起全部相同。两门都可执行要求左右距离奇偶相同，还须左右第一个三爻的陪集相同；给定距离类别时后一条件恰好保留一半配对，因为同时翻转一侧两组三爻的全部符号会互换两个陪集并保留上述分类。例如第 $1$ 层的带符号计数为 $(8^2+8^2+24^2)/2=352$。测试整数基向量及 $e_i+2e_j$ 足以使逐输入的射影符号一致。这些结论固定了每步要尝试的门；改为在多条指令中按优先级选出首个可整除门，还需给出具体指令表。

## D.5.17.5 含噪读数的傅里叶重建 {#reunion-field-fourier-reconstruction}

<a id="reunion-route-reunion-column-fourier-noise"></a>

**有读数误差时，怎样知道恢复的路线仍然唯一？** 在[逐列恢复路线](#reunion-route-monotone-path-moment-completeness)的实验中，设水平步数 $n\ge3$ 为奇数，竖直步数至少为一。让场依次取 $e^{2\pi i kx/(na)}$ 的实部与虚部，$|k|\le(n-1)/2$。将带方向的相位积分除以 $-abn$，两项读数合成 $Z_k$。在每个宽 $a$ 的小格内积分，恰得

$$
Z_k=e^{\pi ik/n}\operatorname{sinc}(\pi k/n)H_k,\qquad
H_k=\frac{1}{n}\sum_{j=0}^{n-1}h_j e^{2\pi ikj/n}.
$$

`ARGUED` 读数可除去已知的复因子。对正负频率共轭的误差，Parseval 恒等式给出 $\|\Delta h\|_2/\sqrt n=\|\Delta H\|_2$。因此从未经校正的频率误差 $\|\Delta Z\|_2$ 到高度的均方根误差，放大倍数至多为 $1/\operatorname{sinc}(\pi(n-1)/(2n))<\pi/2$。若允许任意实高度扰动，在最高的一对频率上取误差即可达到此界。

再用路径高度均为整数这一条信息。在校正后的频率读数上，任意两条不同路线间的欧氏距离至少为 $1/\sqrt n$。这个距离可以达到，例如全部高度为零与仅最后一列高度为一。于是总读数误差 $\|\Delta H\|_2<1/(2\sqrt n)$ 时，选择最近的可行路线便唯一恢复真实顺序。在等号处，这对路线的中点读数同时符合两种解释。误差范数在全部 $n$ 个频率上计算，负频率由共轭补齐；相位积分使用已标定的展开值。

## D.5.17.6 零点谱符号与有界读出误差 {#reunion-field-spectral-sign-and-noise}

<a id="reunion-route-reunion-four-strip-zero-sign-test"></a>

**上述符号差在一个具体延迟和有限读数精度下能测出来吗？** 取[四列换序探针](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-zero-spectrum-field)的 $s=3/20$。经过面积归一化，单个正负纵坐标对的信号为

$$
K(t)=\frac{\sin t-2\sin(3t/4)+2\sin(t/4)}{4t},\qquad t=s|\gamma|.
$$

`CERT` 用 $\gamma_1=14.134725142\pm3\cdot10^{-9}$ 得 $-0.015994<K(s\gamma_1)<-0.015993$。同一延迟下，完整中心谱的读数却在 $(0.02240,0.02549)$。因此给定两种制备之一，归一化读数即使有至多 $0.018$ 的绝对误差，两个可能区间仍然分离。例如以 $0.003$ 作门槛即可分类。

复算时将前 $10142$ 个正纵坐标分别包在表值的 $\pm3\cdot10^{-9}$ 区间，以向外舍入累加 $Z_n=\sum 2/(1+\gamma^2)$ 与 $N_n=\sum 2K(s\gamma)/(1+\gamma^2)$。得到 $0.04586940495<Z_n<0.04586940499$ 与 $0.00110121561<N_n<0.00110121563$。由四列余弦的带符号积分，$|K|\le1/4$。将未列分子的绝对值界为 $(0.04614-\inf Z_n)/4$，再用 $Z\in[\inf Z_n,0.04614]$ 除整个分子区间即可。[完整中心谱的质量界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="reunion-route-reunion-raw-frequency-radius"></a>

**若噪声界给在仪器原始端口上，最近的两条路线相差多少？** 沿用[频率探针](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-column-fourier-noise)的单位振幅与归一化。令 $n=2K+1\ge3,\ s_k=\operatorname{sinc}(\pi k/n)$，在正负共轭频率上一起计算误差范数。在未经列宽校正的读数 $Z_k$ 上，最近两条不同路线的距离为

$$
d_1=\frac1n\sqrt{\sum_{k=-K}^K s_k^2}.
$$

`ARGUED` 仅一列高度相差一时，每个归一化傅里叶系数之差的模均为 $1/n$，所以恰得 $d_1$。只要有一个竖直步，这种配对就可实现。其他整数高度差若平方和至少为二，Parseval 恒等式给出原始读数距离平方至少为 $2q/n$，其中 $q=s_K^2$。

比较两界可用 $g(y)=\operatorname{sinc}^2(\sqrt y)=2\int_0^1(1-v)\cos(2v\sqrt y)\,dv$。在 $0\le y\le(\pi K/n)^2$ 上，余弦项关于 $y$ 的二阶导数在内点与 $\sin z-z\cos z$ 同号，其中 $z=2v\sqrt y\in[0,\pi]$，该量从零开始且导数为 $z\sin z\ge0$。故 $g$ 凸，其值在端点连线下方。取 $y=(\pi k/n)^2$ 并对全部频率平均，得到 $\sum s_k^2/n\le1-(1-q)(K+1)/(3K)\le(2+q)/3<2q$；最后一步用 $q>4/\pi^2>2/5$。因此改变多列或增大整数差均不能缩短距离。原始读数误差小于 $d_1/2$ 时真实路线唯一，在等号处取最近两条路线的中点就产生歧义。

## D.5.17.7 三站钟率的标定与谱漂移 {#reunion-field-three-station-rate-inversion}

<a id="reunion-route-four-leg-linear-lapse-clock"></a>

**若实验室各处的静止钟率不同，原来的四段换序还给出相同固有时吗？** `MODEL` 在[四段重逢实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-path-field-gradient)上用静态度规 $d\tau^2=N(x)^2dt^2-dx^2-dy^2$，取 $c=1$，并令 $N(x)=1+gx>0$ 于整个装置。固定每种移动的坐标速度曲线和坐标历时，使每一段均为类时。$XYYX$ 与 $YXXY$ 仍在同一个时空事件重逢，并各横穿两个水平列区间一次。水平贡献因时空度规与 $y,t$ 无关而逐列相等。两条竖直步的放置不同，第一条路线的两步都在 $x=a$，第二条分别在 $x=0,2a$。

`ARGUED` 令一段竖直运动的坐标速度为 $v(t)$，历时 $h$，写 $W(N)=\int_0^h\sqrt{N^2-v(t)^2}\,dt$。第一只钟减第二只钟的读数为 $\Delta\tau=2W(1+ga)-W(1)-W(1+2ga)$。若竖直段实际发生位移且 $ga\ne0$，则 $W''(N)=-\int_0^h v(t)^2/(N^2-v(t)^2)^{3/2}\,dt<0$，所以 $\Delta\tau>0$。在零梯度附近展开得到

$$
\Delta\tau=(ga)^2\int_0^h\frac{v(t)^2}{(1-v(t)^2)^{3/2}}\,dt+O((ga)^3).
$$

例如在理想瞬时启停而途中 $v=3/5$ 的方案中，二次项系数为 $45h/64$。这里的一阶项相消依靠两条路线的竖直段平均位置相同。即使时空平直，也能实现此计时实验：当 $g\ne0$ 时取惯性坐标 $T=(x+1/g)\sinh(gt),\ \xi=(x+1/g)\cosh(gt)-1/g$，原度规就化为 $dT^2-d\xi^2-dy^2$。实验改变了静止观察者及其控制的世界线。单凭这项重逢钟差不能确定时空曲率。

<a id="reunion-route-three-station-first-prime-inverse"></a>

**三处钟率都未知时，全谱的第一个素数尖点能识别哪只钟？** `MODEL` 设两端与中央的常数钟率为 $N_-,N_+,N_c>0$，共用已标定的延迟单位。每一处单独测量同一中心、宽度一的泊松零点谱均值 $M(sN)$，保留带符号的组合 $C(s)=M(sN_-)+M(sN_+)-2M(sN_c)$。这里 $M(t)=Z^{-1}\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$，零点按重数计。探测器对驻留时间的相位耦合和各通道的绝对增益属于实验标定。书中冻结的经典 RH 声明给出临界线位置，谱使用零点的实际虚部。[冻结声明](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18) · [全谱显式公式的正延迟跃变](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` 将相同速率 $r$ 的权重相加，记 $w_r=\mathbf1_{N_-=r}+\mathbf1_{N_+=r}-2\mathbf1_{N_c=r}$。若仍有非零权，令 $R$ 为其中最大速率。曲线第一个正延迟斜率跃变必在 $u=\log 2/R$，因为其余项的自变量均小于 $\log2$。以右导数减左导数，跃幅为 $J=w_R R\log 2/(\sqrt2 Z)$。位置给出 $R$，带符号的跃幅给出整数 $w_R$。扣除整条 $w_R M(sR)$ 后，再从余曲线取第一个正尖点。对每个非零权做一次便恢复全部可见速率。如果只记录每次余曲线的首个尖点位置和跃幅，三个互异速率在最坏情况下确需三次。固定两个较高速率及其权重，较低的第三速率可在下方连续移动，前两条记录保持原值。一次尖点记录需要能读取单侧斜率的总体延迟扫描。任何有限零点表的余弦和都是光滑函数。

三速率互异时，权重 $-2$ 标出中央，两端以无序对出现。两端速率相等而中央不同，权重为 $+2,-2$。中央与一端相等而另一端不同，权重为 $-1,+1$，其中 $-1$ 标出中央与重合端。三者全相等时 $C$ 恒为零，每个共同正速率都相容。原曲线上的其他素数尖点可能完全抵消。例如取 $N_-=N_+=2,\ N_c=4$，在 $s=\log2$ 处遇到 $4$ 和 $16$。由于 $2\Lambda(4)/\sqrt4=4\Lambda(16)/\sqrt{16}=\log2$，总跃幅为零。逐次扣除法依旧从 $\log2/4,\log2/2$ 识别两种速率。

<a id="reunion-route-three-station-origin-and-anchor"></a>

**原点读数能省去一次尖点扫描吗？还需保留哪个站点的标签？** `ARGUED` 对[三站带符号读数](#reunion-route-three-station-first-prime-inverse)，完整零点谱在原点的 $M(t)=1+t\log t/(2Z)+O(t)$ 给出一个速率读数
$$
 S=2Z\lim_{s\downarrow0}\frac{C(s)}{s\log s}=N_-+N_+-2N_c=\sum_r w_r r .
$$
三种速率互异时，从前两个余曲线尖点得到 $(r_1,w_1),(r_2,w_2)$。第三个权重是 $w_3=-w_1-w_2$，其速率是 $(S-w_1r_1-w_2r_2)/w_3$。若前两个权重之和为零，则三钟的权重模式已经穷尽，无需第三个速率。对仅有两种不同速率的已知情形，首个尖点和 $S$ 已足够。三个互异时，一个尖点加 $S$ 在一般情形仍有二义。例如中央速率为 $4$，端点为 $1,3$ 或 $3/2,5/2$，两个配置的首个尖点及 $S=-4$ 完全相同。这里计数的是总体曲线的特征，各特征本身都需要一组延迟测量。[原点的对数展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

完整 $C$ 对交换两端始终不变。另行保留有标签的负端通道 $M(sN_-)$ 的一个首尖点 $u_-$，即得 $N_-=\log2/u_-$，从而确定端点顺序。若 $C\equiv0$，这也给出三只钟共有的速率。在有界先验 $N_-\le B$ 下，甚至可以只保留一次有标签的总体均值。局部显式公式的解析余项给出 $M'(t)=\log t/(2Z)+O(1)$，故存在 $t_0>0$ 使 $M$ 在 $(0,t_0)$ 上严格递减。选择 $0<s<t_0/B$，即可在已知的单调区内由 $M(sN_-)$ 反演。对两个候选端速率 $a,b$，该单点读数绝对误差小于 $|M(sa)-M(sb)|/2$ 即足以辨别。仅保留 $C$ 时，任何精度都无法定出不同端率的排列。

即使三站的绝对钟率及标签均已确定，中间的场仍有自由度。在静态空间弧长坐标 $x=-h,0,h$，已刊例中的正钟率函数 $1+z/4$ 与 $1+z/4+z^2(1-z^2)/8$（$z=x/h$）在三站逐点一致。在 $-N^2dt^2+dx^2$ 中，它们在中央的标量曲率分别为零与 $-1/(2h^2)$，所以本节的所有驻留谱均值及尖点都一致。这些观测检验站点钟率，沿路径的固有时还依赖中间的度规与世界线。[三只静止钟的曲率例](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-static-three-clock-curvature)

<a id="reunion-route-three-clock-affine-spectral-sign"></a>

**三个等距站的静止钟率成等差数列。用黎曼零点作频率时，读数也成等差数列吗？** `MODEL` 取正钟率 $A-d,A,A+d$，其中 $0<d<A$。每个站各自用本地静止钟计时，对同一坐标时长 $s$ 读取已标定的余弦均值 $M$。比较 $C(s)=M(s(A-d))+M(s(A+d))-2M(sA)$。零点钟是规定的探测器制备，三处均值可以分次读取。若以非空有限表的正权配对零点为频谱，则余弦展开给出 $C(s)=-\mathbb E(\gamma^2)d^2s^2+O(s^4)$。

`ARGUED` 由[冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每个非平凡零点的实部均为 $1/2$。宽度一的完整配对谱有[局部显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)。正延迟时，$ZM(t)=H(t)+\tfrac12\sinh(t)\log t$，$H$ 在原点解析，$Z$ 为总谱质量。在三站的差中，常数、线性项和 $s\log s$ 项都消去，于是

$$
\lim_{s\downarrow0}\frac{2Z C(s)}{s}
=(A-d)\log(A-d)+(A+d)\log(A+d)-2A\log A>0 .
$$

严格正号来自 $x\log x$ 的严格凸性。在足够短的正延迟下，每一张固定有限表都给出负号，完整谱给出正号。首个正折点位于 $s=(\log2)/(A+d)$。只有最快的站钟触及素数二，其右导数减左导数等于 $(A+d)\log2/(Z\sqrt2)$。

`CERT` 这一差异也可在给定延迟上复算。取 $A=1,\ d=1/2,\ s=2/25$。对纵坐标 $\gamma$，单次谱贡献为 $2\cos(s\gamma)(\cos(s\gamma/2)-1)$。第一对零点给 $-0.1326<C<-0.1325$。取[列出的前 10142 个正纵坐标及总质量界](#reunion-route-reunion-four-strip-zero-sign-test)，各纵坐标误差至多 $3\cdot10^{-9}$，以权重 $2/(1+\gamma^2)$ 作向外舍入求和。前缀质量大于 $0.04586940$，总质量小于 $0.04614$，故遗漏质量小于 $0.00027060$。遗漏分子的绝对值至多是该遗漏质量的四倍。完整谱给 $0.1423<C<0.1906$。三处均值各有至多 $0.03$ 的绝对误差时，钟差组合的误差至多为 $0.12$，仍可用符号区分第一对零点与完整谱。

<a id="reunion-route-three-station-common-drift-resolution"></a>

**两只或三只驻留钟怎样在三个有限延迟上消去仪器漂移？** `MODEL` 在每个标号钟道 $i$ 同步测量 $s_j=u+jh$（$j=-1,0,1$，$u>h>0$）。五项合在一条记录中，$y_{ij}=M(N_i s_j)+d(s_j)+a_i+b_i s_j+e_{ij}$。公共加性漂移 $d$ 在各钟道上相同，$a_i,b_i$ 分别为各道未知的零点和线性漂移，原始读数各有 $|e_{ij}|\le\epsilon$。采用[三站谱均值](#reunion-route-three-station-first-prime-inverse)的共同增益标定。令 $K_i=y_{i,-1}-2y_{i,0}+y_{i,1}$。差 $K_i-K_l$ 同时消去公共漂移和各道线性项，其误差至多 $8\epsilon$。公共漂移可以任意光滑，三处的值可以由二次多项式插值。若每道还叠加二阶导数绝对值至多为 $L_i$ 的余项，差值误差再加 $(L_i+L_l)h^2$ 即为充分界。

`ARGUED` 对两个指定的钟率配置，以 $F_{ij}$ 记它们理论净读数的差，令 $k_i=F_{i,-1}-2F_{i,0}+F_{i,1}$，$W=\max_i k_i-\min_i k_i$。允许上述公共漂移与各道仿射项后，两个无噪声配置在原始读数最大范数下的最小距离恰为 $W/8$。任意一对行之差再作三点差分，绝对系数和为八，给出下界。取 $m=(\min k_i+\max k_i)/2$，选一条二阶差分为 $m$ 的公共漂移。余下第 $i$ 行有二阶差分 $k_i-m$，减去一条仿射函数就可留下 $(1,-1,1)(k_i-m)/4$，达到下界。因此允许各读数独立取任意有界误差时，保证区分两配置的充要条件为 $W>16\epsilon$。等号时两组最近无噪声记录的中点就是共同记录。一个钟道的任何三点模板都可被公共漂移吸收；只有两个延迟时各道仿射项可吸收任何差异。至少两道和三个同步延迟才可能在此模型下区分速率配置。

<a id="reunion-route-three-station-prime-drift-margin"></a>

**三个有限延迟能否可靠地给快、慢钟道标号？** `CERT` 只在两个候选速率 $1,2$ 之间裁决。取 $u=\log2/2,\ h=1/8$，使用[同步三次测量](#reunion-route-three-station-common-drift-resolution)和完整宽度一泊松零点谱。记 $Q_r=M(r(u-h))-2M(ru)+M(r(u+h))$，$D=Q_2-Q_1$。快速通道的自变量在扫描区间穿过 $\log 2$，下一个尖点 $\log3$ 在其外；慢通道的区间整个处在首个素数之前。有限差分也含平滑部分。它判断的是这两种速率模板。

对[表列的前 10142 个正零点高度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)，在每个表值两侧各留 $3\cdot10^{-9}$，用外向舍入累加 $Z_n=\sum w_\gamma$、$P_n=\sum w_\gamma f(\gamma)$，其中 $w_\gamma=2/(1+\gamma^2)$ 且
$$
 f(\gamma)=-4\cos(2u\gamma)\sin^2(h\gamma)+4\cos(u\gamma)\sin^2(h\gamma/2).
$$
这给出 $0.04586940495<Z_n<0.04586940499$ 和 $0.05441077<P_n<0.05441079$。由 $|f|\le8$，未观测分子绝对值至多 $8(0.04614-\inf Z_n)$。用 $Z\in[\inf Z_n,0.04614]$ 除整个分子区间，得 $1.13233<D<1.23341$。只采用此前缀并重新归一时，则有 $1.18620<P_n/Z_n<1.18622$。[完整谱质量上界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

若两道的速率顺序是 $(2,1)$ 或 $(1,2)$，观测 $K_1-K_2$ 的符号即可标号。各原始读数的绝对误差 $\epsilon<D/8$ 时保证成功，这也是允许任意公共漂移与各道独立仿射漂移时的精确阈值。三道中恰有一只速率为 $2$ 时，选 $K_i$ 最大的一只，同样在 $\epsilon<D/8$ 时保证选对；任意两种快钟位置在边界处均可产生相同记录。若还需区分三钟全为 $1$ 与指定站点为 $2$，精确阈值变为 $D/16$。因此对完整谱，原始误差分别小于 $0.14154$ 和 $0.07077$ 就已足够。此界适用于已给定的两个速率，要求各道同步且增益已经校准。

<a id="reunion-route-three-station-drift-channel-bounds"></a>

**三个曝光的误差和各钟道的漂移曲率不同时，如何检验一组候选钟率？** `ARGUED` 沿用[同步差分](#reunion-route-three-station-common-drift-resolution)记号。设每项原始误差分别在 $[-\epsilon_{ij},\epsilon_{ij}]$ 内，每道独立的平滑漂移满足 $|d_i''|\le L_i$，其零点和一阶趋势任意，另有一条任意的公共漂移。给候选速率配置 $A$ 算出理论二阶差分 $Q_i^A$。每道独立误差折算为
$$
 t_i=\epsilon_{i,-1}+2\epsilon_{i,0}+\epsilon_{i,1}+L_i h^2 .
$$
于是记录 $K_i$ 与配置 $A$ 相容，当且仅当各闭区间 $[K_i-Q_i^A-t_i,\ K_i-Q_i^A+t_i]$ 有公共点。公共点就是公共漂移的二阶差分。三点差分对 $d_i''$ 的权为面积 $h^2$ 的三角形，常数二阶导数可实现整段 $[-L_i h^2,L_i h^2]$；独立曝光误差也实现相应整段。各道剩余的零二阶差分由仿射项拟合。这给出原始三个读数的完整相容性检验。

令 $k_i=Q_i^A-Q_i^B$。两种配置可产生共同记录，当且仅当区间 $[k_i-2t_i,k_i+2t_i]$ 共交。实直线的有限个闭区间共交等价于两两相交，故保证区分恰需存在一对 $i,l$ 满足 $|k_i-k_l|>2(t_i+t_l)$。例如用[素数 2 窗口](#reunion-route-three-station-prime-drift-margin)，测试某指定钟道由慢变快，其余钟作参考。取该道 $t_i=0.30$，两参考道分别为 $0.20,0.60$。前一个参考给出阈值 $1.00$，小于已认证的 $D>1.13233$；单用后一参考的阈值为 $1.80$，大于 $D<1.23341$，容许一组完全相同的记录。额外参考钟的作用可直接由它的独立误差标定判定。

## D.5.17.8 沿途静止钟率与潮汐剪切 {#reunion-field-clock-rate-and-curvature}

<a id="reunion-route-reunion-redshift-acceleration-curvature"></a>

**四段重逢在平直加速实验室里也会产生钟差。增加什么读数能检验潮汐曲率？** `MODEL` 沿用[静态四段实验](#reunion-route-four-leg-linear-lapse-clock)，令 $x$ 是径向固有距离，度规为 $N(x)^2dt^2-dx^2-dy^2$，$N>0$ 二次连续可微。两只钟由 $x_0$ 走到 $x_1>x_0$，采用同一水平速度历程。其中一只在出发前等待坐标时长 $h$，另一只在抵达后等待同样久。两者同事件重逢，后者减前者的累计读数为 $h(N_1-N_0)$。用出发站静止钟对同一段坐标时长的读数 $hN_0$ 作标定，就得到钟率比 $r=N_1/N_0$。再用两处静止加速度计沿共同的正 $x$ 方向测得 $g_i$。

`ARGUED` 静止世界线的单位切向量为 $N^{-1}\partial_t$，其有向固有加速度为 $g=N'/N$。在本度规中定义径向潮汐量 $E=N''/N$，其符号取为瞬时共动的自由钟之间的径向相对加速度等于 $-E$ 乘以无穷小间距。由微积分基本定理直接得到

$$
r g_1-g_0=\frac{N'(x_1)-N'(x_0)}{N_0}
=\int_{x_0}^{x_1}\frac{N(x)}{N_0}\,E(x)\,dx .
$$

若左侧非零，这段区间内必有非零潮汐曲率。它在每个子区间都为零恰当且仅当 $N$ 为仿射函数，此时该时空平直。在已知 $E$ 不变号的区间，一次零读数也足以推出 $E$ 在区间内处处为零。对可变号的曲率，一对端点会遗漏内部差异。例如在 $[0,L]$ 上将 $N=1+gx$ 换为 $1+gx+\varepsilon x^2(x-L)^2$，取 $\varepsilon\ne0$ 足够小以保持 $N>0$。两端钟率与加速度完全相同，中间的 $E$ 却有非零值。

<a id="reunion-route-static-hidden-rate-bound"></a>

**两端钟和加速度计都与匀加速坐标的预言吻合，中间的钟最多还能偏离多少？** `MODEL` 在[端站对钟实验](#reunion-route-reunion-redshift-acceleration-curvature)中固定钟率的归一化，以径向固有距离 $x\in[0,L]$ 为尺。设正的仿射参考钟率为 $b(x)$，实测的 $N,N'/N$ 在两端都与它相符。还需一项独立的先验界 $|N''|\le K$。两端数据由此保证

$$
\max_{0\le x\le L}|N(x)-b(x)|\le \frac{KL^2}{16}.
$$

`ARGUED` 令 $u=N-b$，则两端都有 $u=u'=0$。取 $|u|$ 的内部最大点 $z$，此处 $u'(z)=0$。在 $[0,z]$，导数的绝对值至多为 $K\min(x,z-x)$。积分得 $|u(z)|\le Kz^2/4$。从右端倒着积分又得 $K(L-z)^2/4$，取两界中较小的一项即可。取 $u''$ 在首尾各四分之一段为 $K$、中间半段为 $-K$，从 $u(0)=u'(0)=0$ 积分。得到 $u(L)=u'(L)=0$，而 $u(L/2)=KL^2/16$。此轮廓的一阶导数为 Lipschitz 函数。把轮廓缩进区间内部，按长度比例的平方缩放高度，向外补零，再作光滑化，便得到保持导数界与四个端点读数的光滑逼近。

若端站只测钟率，抛物线包络给出锐界 $KL^2/8$，$u=Kx(L-x)/2$ 取得等号。增设加速度计把最大隐蔽偏差减半。若若干站都符合同一仿射参考，只需把 $L$ 替换为最大站距。若输入的是潮汐界 $|N''/N|\le\kappa$，已标定的上界 $N\le U$ 给出可用的 $K=U\kappa$。

<a id="reunion-route-three-column-finite-clock-inverse"></a>

**能从两次重逢的钟差算出两侧站钟走多快吗？** `MODEL` 沿用[四段换序](#reunion-route-four-leg-linear-lapse-clock)的路线，允许一般正的静态钟率 $N(x)$。每次实验中的两条路线重逢，两次实验的重逢事件可以不同。中站的静止钟率 $N_c$ 已相对坐标钟标定。一次令两段横向运动各以恒定坐标速率 $v>0$ 行走时长 $T$，另一次把两段各换成同长的静候。两次实验均以中站双段的钟读数减去两侧站各一段的读数。各次内部的径向运动相消。设三站钟率都大于 $v$，记 $f(N)=\sqrt{N^2-v^2}$。若所得钟差分别为 $\Delta_v,\Delta_0$，则可直接读出两个均值

$$
A=N_c-\frac{\Delta_0}{2T}=\frac{N_-+N_+}{2},\qquad
B=f(N_c)-\frac{\Delta_v}{2T}=\frac{f(N_-)+f(N_+)}{2}.
$$

`ARGUED` 把较大的端站钟率写作 $A+d$，较小的写作 $A-d$，并令 $B\pm e=f(A\pm d)$。比较平方的和与差，得到 $Be=Ad$，以及 $B^2+e^2=A^2+d^2-v^2$。消去 $e$ 得

$$
d^2=\frac{B^2(A^2-B^2-v^2)}{A^2-B^2}.
$$

$f$ 严格凹，故 $B\le f(A)$，分母至少为 $v^2$。例如 $v=3/5,\ N_c=1$，若 $\Delta_0/T=1/4,\ \Delta_v/T=7/20$，便有 $A=7/8,\ B=5/8,\ d=1/8$。两端钟率是 $3/4$ 与 $1$。在三个等距站点上，中站钟率有别于两端均值，因此本例要求非仿射钟率。交换端站会保留两次读数，一次带站名的端钟比较即可确定次序。两站之间的钟率曲线仍可取无穷多种形状。

<a id="reunion-route-two-orthogonal-clock-tidal-vector"></a>

**直连一次和沿两个正交方向分段比较，在哪些读数上严格等价？** `MODEL` 把[径向端站实验](#reunion-route-reunion-redshift-acceleration-curvature)放到带有平直空间标尺的静态度规 $ds^2=N(x,y)^2dt^2-dx^2-dy^2$ 中，取正的 $C^2$ 钟率 $N$。取光速为一，各站用同一个平行空间轴系记录静止加速度 $\mathbf g=\nabla\log N$。从 $p$ 到 $q$，记录静止钟率比 $r_{pq}=N(q)/N(p)$，从起站发光到终站时，接收频率与发射频率之比为 $1/r_{pq}$。把终站的加速度按钟率比换算后减去起站读数，记为 $\mathbf T_{pq}$。对任意分段光滑路线 $\Gamma$，

$$
\mathbf T_{pq}=r_{pq}\mathbf g(q)-\mathbf g(p)
=\frac{\nabla N(q)-\nabla N(p)}{N(p)}
=\frac{1}{N(p)}\int_{\Gamma}(\operatorname{Hess}N)\,d\mathbf x .
$$

`ARGUED` 于是 $r_{pu}=r_{pq}r_{qu}$，而 $\mathbf T_{pu}=\mathbf T_{pq}+r_{pq}\mathbf T_{qu}$。后一式的权重把第二段读数换算到起站钟。直连与正交折线给出同一对终点数据。取边长 $h$ 的正方形，$p=(0,0),\ q=(h,0),\ u=(h,h)$，并取在正方形上为正的 $N=1+\lambda xy$。第一段的加速度差为 $(0,\lambda h)$，第二段为 $(\lambda h,0)$，而 $r_{pq}=1$。两段之和恰为直连的 $(\lambda h,\lambda h)$。沿 $x$ 方向移站得到 $y$ 分量的变化，正好测出了混合二阶导数。在本度规下潮汐张量取 $\operatorname{Hess}N/N$ 的符号约定，两对角分量均为零，非对角分量为 $\lambda/N$。对初始时相对于局部静止标架静止的自由下落质点，沿 $x$ 方向的无穷小分离 $\xi^x$ 给出测地偏离分量 $(D^2\xi/d\tau^2)^y=-(\lambda/N)\xi^x$。取 $\lambda\ne0$ 即可同时观察到端点比较等价与局部潮汐剪切。这个拼接律适用于静止站之间的校准比较；随身钟沿路线积累的固有时另由世界线积分给出。

## D.5.17.9 正交孔径、回返与输运方向 {#reunion-field-accelerometers-and-aperture}

<a id="reunion-route-octant-route-accelerometers"></a>

**球面上走一次直角弧，或转折后走两次，端站钟与沿路传回的加速度计各会读到什么？** `MODEL` 在[八分球面三角形](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octahedral-phase-readout)上取半径 $R$ 的圆球作空间标尺，时空度规为 $N^2dt^2-R^2d\Omega^2$，光速取一。设 $N=1+\lambda X$，其中 $X$ 为球面点除以 $R$ 后的第一坐标，$0<|\lambda|<1$。用单位径向量标记三个站 $p=e_z,\ q=e_x,\ u=e_y$。直连 $p\to u$ 走一段四分之一大圆；经 $q$ 的路线走两段，且两段在 $q$ 正交。两条路的端站静止钟率比均为 $r=N(u)/N(p)=1$。

`ARGUED` 加速度计的记录是切向量。令 $\mathbf g=\operatorname{grad}\log N$，把终站记录沿指定路线用空间标尺的 Levi-Civita 平行输运移回起站，比较 $\mathbf T_\Gamma=r P_\Gamma^{-1}\mathbf g(u)-\mathbf g(p)$。两端的 $\mathbf g$ 在环境坐标中均为 $\lambda e_x/R$。沿直接的 $yz$ 大圆，常向量 $e_x$ 始终切于球面，移回后仍为 $e_x$。经 $q$ 移回时，$u$ 处的 $e_x$ 在 $q$ 变为 $-e_y$，接着沿 $xz$ 大圆保持 $-e_y$。故

$$
\mathbf T_{\rm direct}=0,\qquad
\mathbf T_{\rm via}=-\frac{\lambda}{R}(e_x+e_y),\qquad
\|\mathbf T_{\rm via}-\mathbf T_{\rm direct}\|=\frac{\sqrt2\,|\lambda|}{R}.
$$

两个旋转顺序在此由实际路线规定。全程只比较端站钟率时，两种行程等价；另外标定沿路传递的空间方向后，可以在同一双端站上测出差值。这个算例使用静态度规与指定的空间平行输运。随旅者的计时还需要给出行程的速度历史。

<a id="reunion-route-quarter-hop-finite-aperture"></a>

**观察窗有有限宽度时，两次正交步有多大比例会落进一次正交步的切片？** `MODEL` 在单位四元数球面 $S^3$ 上固定起点 $p$。从 $p^\perp$ 的单位二球均匀抽取中点 $v$，再从 $v^\perp$ 的单位二球均匀抽取终点 $w$。每一步均走四分之一大圆弧。此规则只规定相邻站点正交；若还要求两段弧的切线在中点正交，得到书中另一种[正交转弯制备](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-isotropic-continuations)。

令 $t=p\cdot w$，并将 $w$ 在起点赤道的投影归一化为 $n=(w-tp)/\sqrt{1-t^2}$。因 $p\perp v$，给定 $v$ 后的 $t$ 是均匀二球上沿一条单位轴的坐标，故在 $[-1,1]$ 均匀。给定 $t$ 时，保持 $p$ 的旋转群仍在赤道上可迁，因而 $n$ 在赤道均匀且与 $t$ 独立。$t=\pm1$ 两个例外值的概率为零。

`ARGUED` 对 $0<\varepsilon\le1$，观察窗 $|t|\le\varepsilon$ 恰接受 $\varepsilon$ 比例的试次。只要记录通过者的 $n$，便在任何正开口下准确重现一次正交步的终点分布。若同时记录原始纵向分量，其条件平方均值为 $\varepsilon^2/3$，一次正交步则恒为零。给定一般终点 $w$，中点 $v$ 仍均匀分布在 $p^\perp\cap w^\perp$ 的单位圆上，因为固定 $p,w$ 的旋转保持整个制备，且在该圆上可迁。规定这条圆上的条件测度也给出了零宽切片的几何解释。这里按正概率相加；若要计算量子相干路径和，还需为各条路径指定振幅与相位。

<a id="reunion-route-four-ray-random-hop-test"></a>

**每走一步都用起点作参照测回返概率，能区分四条原生射线和整个四元数球面吗？** `MODEL` 从 $p=1$ 出发。连续制备的下一站均匀取自当前点的正交二球。离散制备在[§38.18 可制备的四条正交射线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup) $1,i,j,k$ 中，每次等概率选取当前射线以外的一条。设第 $n$ 步终点为 $w_n$，以 $Q_n=|p\cdot w_n|^2$ 为投影成功率。给定当前点，$p$ 在其正交空间内的平方长度为 $1-Q_n$，均匀二球将其平均分给三个正交坐标。离散情形从起点离开时回返率为零，从别处出发则有三个选择之一回到起点。故二者在任意步数都给出

$$
\mathbb E(Q_{n+1}\mid Q_n)=\frac{1-Q_n}{3},\qquad
\mathbb E Q_n=\frac14+\frac34(-1/3)^n .
$$

`ARGUED` 两步后单份制备的回返概率均为 $1/3$。若同一次抽到的终点制备成两份乘积态，分别投影到 $p$，两次都成功的概率为 $\mathbb E Q_2^2$。连续球面上，第二步的 $p\cdot w_2$ 在 $[-1,1]$ 均匀，故其四次矩为 $1/5$。离散射线只给 $Q_2=0,1$，故二次矩为 $1/3$。共享一个终点时，两种制备的双成功率相差 $2/15$。两次独立重抽终点会让双成功率在两者中都变成 $1/9$。这个差异可以用同一仪器检验，改变的是两份样本如何制备。

<a id="reunion-route-right-turn-midpoint-vector"></a>

**只带一个方向标记，抵达后能读出经过的中点吗？** `MODEL` 在圆度规的单位四元数球面上取带符号的起点 $p=1$ 与终点 $u=i$。直连沿四分之一大圆。经 $m$ 的两段路线若每段均为四分之一大圆，则 $m\perp p,u$，所以中点遍历圆 $m=j\cos\theta+k\sin\theta$，两段在中点正交。沿每条路线将起点处的同一单位切向量 $u$ 用圆球的 Levi-Civita 联络平行输运。

`ARGUED` 直接弧可写为 $p\cos t+u\sin t$。它的单位切向量从 $u$ 变为 $-p$。折线路线的首段在 $\operatorname{span}(p,m)$ 中，常向量 $u$ 垂直于该平面，故输运至 $m$ 仍为 $u$。第二段写成 $m\cos t+u\sin t$，它把初始切向量 $u$ 带至 $-m$。于是到站后把输运向量记为 $V$，直连给 $|\langle V,p\rangle|^2=1$，所有经中点的路线均给零，两种向量的距离恒为 $\sqrt2$。再读取带方向的完整 $V$，即可由 $m=-V$ 恢复所经中点。若仪器只记录一条无定向直线，则恢复的是中点射线。终点位置在整族路线中完全相同；比较方向需要一个沿路输运的参照。

<a id="reunion-route-finite-aperture-right-turn-continuation"></a>

**两条路线在观察窗内投影出相同的方向，再走一步还能分辨它们吗？** `MODEL` 沿用[有限开口的中点路径实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-hop-finite-aperture)。两步路线从 $p$ 经 $v$ 到 $w$，通过条件为 $|t|\le\varepsilon$，其中 $t=p\cdot w$，$0<\varepsilon\le1$。仪器显示 $w$ 在 $p^\perp$ 内的归一化投影，旅者实际仍在 $w$。从实际终点再走一段四分之一大圆，要求转向与来路切线正交。新终点 $z$ 均匀取自 $v^\perp\cap w^\perp$ 的单位圆。一条直接路线的前站是 $p$，用同一续接规则得到 $p\cdot z=0$。

`ARGUED` 对两步路线，$p\perp v$，故 $p$ 在续接平面内的投影长为 $\sqrt{1-t^2}$。设 $\phi$ 为均匀圆周角，则 $p\cdot z$ 条件于 $t$ 的分布是 $\sqrt{1-t^2}\cos\phi$。在通过者中 $t$ 均匀分布于 $[-\varepsilon,\varepsilon]$，所以

$$
\mathbb E\!\left[(p\cdot z)^2\,\middle|\,|t|\le\varepsilon\right]
=\frac12\left(1-\frac{\varepsilon^2}{3}\right).
$$

完全放开观察窗时该读数为 $1/3$。把开口收窄到零时，通过率趋于零，条件读数趋于 $1/2$。因此即使投影方向在任意开口下都与直接路线同分布，一次共同续接仍能测出路线记忆。这里必须保留旅者的实际终点和来路，才能规定下一步所用的平面。

## D.5.17.10 中点相干振幅与绕数 {#reunion-midpoint-direction-and-winding}

<a id="reunion-route-coherent-midpoint-fourier-modes"></a>

**经过不同中点的路线若相干重合，哪些相位能被读出？** `MODEL` 固定[正交路线的两端与输运标记](#reunion-route-right-turn-midpoint-vector)。给中点圆用归一化测度 $d\theta/(2\pi)$。额外制备一个可相干控制的中点标签；它和方向标记的联合态在角度 $\theta$ 的波函数为 $\Psi_d(\theta)=-e^{\mathrm i d\theta}(j\cos\theta+k\sin\theta)$，其中 $d$ 是设定的整数。这里 $\mathrm i$ 是复相位单位，$j,k$ 是方向空间中两个正交单位向量。联合态的范数为一。在共同标定的 $j,k$ 定向标架下，对整数 $\ell$ 沿圆的正交模式 $e^{\mathrm i\ell\theta}$ 读出标签时，方向标记的未归一化振幅为

$$
V_\ell=\int_0^{2\pi}e^{-\mathrm i\ell\theta}\Psi_d(\theta)\frac{d\theta}{2\pi}.
$$

`ARGUED` 将正弦与余弦各展开为两个指数，得 $V_{d+1}=-(j-\mathrm i k)/2$，$V_{d-1}=-(j+\mathrm i k)/2$，其余均为零。模式的无条件概率为 $\|V_\ell\|^2$，两个模式各占一半。若只读出方向标记，其约化态是在 $j,k$ 两方向各占一半的混合态，与 $d$ 无关。因此相位绕行数是联合读数能测到的信息。若把中点限制到 $\theta=0,\pi/2,\pi,3\pi/2$ 四个已标定的带符号方向，以四个采样值的平均 $\tfrac14\sum$ 代替上式的归一化积分，四点离散傅里叶读数只保留 $d\pm1$ 的模四剩余类，各占一半。将 $d$ 加四会保留四点制备的全部振幅，连续圆上的两条模式各平移四格。若只保留四点的模式概率，$d$ 与 $d+2$ 也重合。每条折线的空间弧长都等于 $\pi$，若要比较沿途固有时，还需指定时空度规和运动。此处可计算的路径和来自指定的测度、相位与读出操作。

<a id="reunion-route-midpoint-winding-one-shot"></a>

**中点的相位绕数需要积累许多次试验才能知道吗？** `MODEL` 在[中点圆的相干制备](#reunion-route-coherent-midpoint-fourier-modes)中，同时测量路径标签的傅里叶模式 $\ell$ 和标记的两个圆偏振方向 $h_\pm=(j\mp\mathrm i k)/\sqrt2$。这两个标记态在复内积下正交。设制备绕数为整数 $d$。

`ARGUED` 联合读数只会是 $(d+1,h_+)$ 或 $(d-1,h_-)$，两种概率各为一半。一次试验即可从 $\ell$ 按偏振标签分别减一或加一，求出 $d$。若只有四个等距中点，完全相同的规则给出 $d\bmod4$。读数所需的相位基准已包括在制备与偏振测量中。

丢弃方向标记后，连续圆上的路径标签是两个相邻于 $d$ 的正交模式的等权混合。若只允许 $d$ 与 $d+2$ 两个等先验候选，共用的模式 $d+1$ 占一半概率，只在另外一半试验中能确定候选；最优单次成功率是 $3/4$。因两种约化态在模式基底都对角化，其他仅作用于标签的测量也满足这个界。在四点制备中，这两个候选的两个模式完全重合，标签只给出绕数的奇偶性。保留方向后，四点联合读数仍能准确区分它们。

<a id="reunion-route-midpoint-aperture-winding-overlap"></a>

**观察者放行同样多的中点路径，能保留下多少绕数信息？** `MODEL` 在[相干中点圆](#reunion-route-coherent-midpoint-fourier-modes)上，比较两个整数绕数 $d$ 与 $d+k$，其中 $k\ne0$。观察窗以实振幅 $\sqrt{w(\theta)}$ 相干透过路径，$0\le w\le1$。只记录通过，不记录通过的位置。对两种制备，通过概率均为 $\alpha=\int w(\theta)\,d\theta/(2\pi)>0$。方向标记在每个中点处归一化，所以通过后两联合态的内积为

$$
F_k=\frac{1}{2\pi\alpha}\int_0^{2\pi}w(\theta)e^{\mathrm i k\theta}\,d\theta,\qquad
0\le |F_k|\le\frac{\sin(\pi\alpha)}{\pi\alpha}.
$$

`ARGUED` 将复平面旋转到 $F_k$ 的方向后，只需在总权重固定时最大化 $\cos(k\theta-\beta)$ 的加权积分。把权重从余弦较低的点移到较高的点会增大积分。取 $w=1$ 恰在 $\cos(k\theta-\beta)\ge\cos(\pi\alpha)$ 处，其余取零，即得上界。因整数 $k\ne0$，相位在圆周上均匀，积分给出同一个正弦因子。常量窗 $w=\alpha$ 给内积零；在两种窗之间作凸组合可实现中间的所有模长。两种制备等先验时，通过一次后的最优辨认概率为 $(1+\sqrt{1-|F_k|^2})/2$。

四个等距中点给出一个极端例子。取 $k=2$，只通过四个中点中的两个。相邻两点的相位因子 $e^{2\mathrm i\theta}$ 异号，归一化内积为零，可以完全区分。对径两点的相位因子相同，内积模为一，最优成功率为 $1/2$。两扇窗的通过率均为一半，差别只在放行了哪些方向。

## D.5.17.11 谱奇偶、模式漏失与有限次观测 {#reunion-midpoint-zero-clock-spectrum}

<a id="reunion-route-midpoint-rh-parity-clock"></a>

**怎样把零点钟接入正交中点实验，并用一个二值读数区分短延迟的响应？** `MODEL` 在[中点圆的联合制备](#reunion-route-coherent-midpoint-fourier-modes)上固定整数绕数 $d$。一次试验抽取一个带符号零点纵坐标 $\gamma$，让这一频率作用于所有中点的相干分量。给角度 $\theta$ 的分量设定延迟 $T+a\cos\theta$，其中 $T\ge a>0$。共同相位 $e^{\mathrm i\gamma T}$ 不影响概率。若读到傅里叶模式 $\ell$ 和圆偏振符号 $\sigma=\pm1$，记 $n=\ell-d-\sigma$。去掉已知的模式平移后，$n$ 的条件分布是单位相位函数 $e^{\mathrm i a\gamma\cos\theta}$ 的傅里叶系数模方，即[圆周自相关](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-observer)中的 $J_n(a\gamma)^2$。这里 $J_n$ 为第一类贝塞尔函数。

`ARGUED` 半周平移使模式 $n$ 取得因子 $(-1)^n$。对相位函数作这一平移，再与原函数取内积，得到一个能直接计数的奇模式概率。记 $M(t)=\mathbb E\cos(\gamma t)$，则

$$
P_{\rm odd}(a)=\frac12\left(1-\frac1{2\pi}\int_0^{2\pi}M(2a\cos\theta)\,d\theta\right).
$$

固定非空有限零点表给出 $P_{\rm odd}(a)=a^2\mathbb E(\gamma^2)/2+O(a^4)$。对采用书中经典 RH 的宽度一完整谱，归一化总质量为 $Z$。[原点展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)为 $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$。用 $|\cos\theta|$ 的均值 $2/\pi$ 得 $P_{\rm odd}(a)=a\log(1/a)/(\pi Z)+O(a)$。对单个频率，相位函数的角导数经 Parseval 恒等式给 $\mathbb E(n^2\mid\gamma)=a^2\gamma^2/2$。完整谱中每对零点的权重正比于 $2/(1+\gamma^2)$，故任意 $a>0$ 都有 $\mathbb E(n^2)=\infty$，上述奇偶概率仍有定义。

<a id="reunion-route-rh-midpoint-mode-tail"></a>

**方向仪只接受有限个角模式，完整零点钟会漏掉多少试次？** `MODEL` 在[中点相位读数](#reunion-route-midpoint-rh-parity-clock)中固定 $0<2a<\log2$。完整宽度一配对谱的角模式概率记作 $p_n=\mathbb E J_n(a\gamma)^2$。由[圆周自相关](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-observer)，$p_n$ 是 $H(\phi)=\mathbb E_\theta M(a x\cos\theta)$ 的第 $n$ 个傅里叶系数，其中 $x=2|\sin(\phi/2)|$，$\theta$ 均匀。

`ARGUED` 取总谱质量 $Z$。[显式公式在零处的解析分解](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)给 $H(\phi)$ 的首个对数项 $[a/(\pi Z)]x\log x$。系数来自 $\mathbb E|\cos\theta|=2/\pi$。减去这一项，余项的一阶导数具有有界变差。具体地，在原点邻域，先把解析部分按 $x$ 展开，再平均 $\sinh(a x|\cos\theta|)\log(a x|\cos\theta|)$，下一对数项为 $O(x^3\log x)$；线性项在原点只带一个有限的折角。其余角度上，延迟均低于首个素数，函数光滑。因此余项的傅里叶系数为 $O(n^{-2})$。对 $n\ge1$，圆周幂 $x^\alpha$ 在 $\alpha=1$ 附近的系数为

$$
-\frac{\Gamma(\alpha+1)\sin(\pi\alpha/2)}{\pi}\,
\frac{\Gamma(n-\alpha/2)}{\Gamma(n+1+\alpha/2)} .
$$

它由余弦积分的贝塔公式得到。对 $\alpha$ 求导并用伽马函数比值的渐近式，$x\log x$ 的系数为 $(\log n+O(1))/(\pi n^2)$。所以，对固定的 $a$ 和趋于无穷的整数 $B$，

$$
p_n=\frac{a}{\pi^2Z}\frac{\log|n|}{n^2}+O(n^{-2}),\qquad
\Pr(|n|>B)\sim\frac{2a}{\pi^2Z}\frac{\log B}{B}.
$$

取两侧角模式求和还给出 $\mathbb E[|n|\mathbf1_{|n|\le B}]\sim a(\log B)^2/(\pi^2 Z)$。正阶绝对矩 $\mathbb E|n|^r$ 恰在 $0<r<1$ 时有限。这些是完整谱在指定角度范围内的解析结论。

<a id="reunion-route-rh-midpoint-fifty-two-trials"></a>

**需要多少次独立试验，才看得出角模式的响应来自第一对零点还是完整谱？** `MODEL` 在[中点零点钟](#reunion-route-midpoint-rh-parity-clock)上令 $a=1/40$。每轮独立制备，读出一个模式的奇偶性。假定仪器已正确标定，候选是第一对零点或完整的宽度一配对谱。以 $\gamma$ 为频率时，奇模式概率为 $[1-J_0(\gamma/20)]/2$。

`CERT` 第一对的奇模式概率小于 $0.06052$。完整谱的概率大于 $0.21792$，只需用[已列纵坐标与总谱质量界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-four-strip-zero-sign-test)的前 32 对即可核对。每个正纵坐标取表值两侧 $3\cdot10^{-9}$ 的闭区间。置 $y=\gamma/20$，以区间算术对 $J_0(y)=\sum_{k\ge0}(-1)^k(y/2)^{2k}/(k!)^2$ 求和至 $k=40$。此段表中 $0<y<7$，余项的绝对值至多为第 41 项的绝对值。把各奇概率以 $2/(1+\gamma^2)$ 加权求和，再除以总质量上界 $0.04614$，所得区间的下端大于 $0.2179254$。前 32 对的质量大于 $0.03470583$，故遗漏质量小于 $0.01143417$。遗漏的每项奇概率均在 $[0,1]$ 内，取下界时可略去其加权贡献。

`ARGUED` 做 52 轮。若至少 7 轮出现奇模式，判为完整谱，否则判为第一对。在第一对制备下，误判概率至多是二项分布 $\operatorname{Bin}(52,0.06052)$ 的上尾 $\Pr(X\ge7)<0.03639$。在完整谱下，误判概率至多是 $\operatorname{Bin}(52,0.21792)$ 的下尾 $\Pr(X\le6)<0.04535$。两界均用有限二项和及其对成功率的单调性得到。它们量化的是独立制备的抽样误差。

## D.5.17.12 圆周和四个方向上的素数幂信号 {#reunion-midpoint-window-and-sampling}

<a id="reunion-route-four-midpoint-prime-corners"></a>

**把连续中点圆换成四个方向，素数折点会呈现什么形状？** `MODEL` 在[零点钟的奇偶读数](#reunion-route-midpoint-rh-parity-clock)中，均匀相干制备四个带符号的中点角 $\theta_j=\delta+j\pi/2$，$j=0,1,2,3$。标定各点的延迟 $T+a\cos\theta_j$，测量四点傅里叶模式与圆偏振，再去掉已知的绕数和偏振模式平移。模四读数仍能判定余下模式的奇偶性。记 $R=2a$，$c=\cos\delta,\ s=\sin\delta$，取 $0\le\delta\le\pi/4$。半周平移交换两对相对中点，故

$$
G_{4,\delta}(R)=1-2P_{\rm odd}(R/2)=\tfrac12\bigl(M(cR)+M(sR)\bigr).
$$

`ARGUED` 在 $\delta=0$ 方位，$M(R)=2G_{4,0}(R)-1$；在 $\delta=\pi/4$ 方位，读数直接为 $M(R/\sqrt2)$。若 $c>s>0$，第一个素数折点位于 $R=(\log2)/c$，对应的右导数减左导数为 $cJ_2/2$，其中 $J_2=\log2/(Z\sqrt2)$。第二处是 $(\log2)/s$ 与 $(\log3)/c$ 中较早的一处；若重合则两项跃幅相加。例取 $c=4/5,\ s=3/5$，前两处依次为 $5\log2/4$ 和 $5\log2/3$，均来自素数二，第二处跃幅是第一处的 $3/4$。当两速率相等时，首处的完整跃幅为 $cJ_2$。相同的零点输入，连续圆给[二分之三次幂的起始项](#reunion-route-midpoint-parity-prime-abel)，四个方向给一阶导数跃变。差别可以通过改变同一实验的中点制备来检验。

<a id="reunion-route-four-angle-clock-inverse"></a>

**从一个固定的四方向观察角连续扫描，能否解开两种延迟的混合？** `MODEL` 在[四中点制备](#reunion-route-four-midpoint-prime-corners)中取 $0<s<c$，设 $q=s/c$，重新标定横轴得 $D(t)=G_{4,\delta}(t/c)=[M(t)+M(qt)]/2$。若 $M$ 在原点连续且 $M(0)=1$，逐次代入可得

$$
M(t)-1=2\sum_{j=0}^{m-1}(-1)^j[D(q^jt)-1]+(-1)^m[M(q^mt)-1].
$$

`ARGUED` 令 $m\to\infty$，余项消失，因而精确的扫描唯一确定 $M$。若 $D$ 的绝对误差至多 $\epsilon$，又已标定 $|M(u)-1|\le\omega(u)$，截断到 $m$ 次给出误差界 $2m\epsilon+\omega(q^mt)$。

一般正权频谱给出反演放大的明确例子。取 $q=1/3$，两套制备分别从 $3^j$ 中的偶数号和奇数号 $j=0,\ldots,2m-1$ 等概率抽频率，并各自等概率配上正负号。两均值之差是 $\Delta M(t)=m^{-1}\sum_j(-1)^j\cos(3^jt)$。在 $t=\pi/4$，余弦按 $\sqrt2/2,-\sqrt2/2$ 交替，故 $\Delta M(\pi/4)=\sqrt2$。而在混合读数中所有内部频率都抵消，$\Delta D(t)=[\cos(t/3)-\cos(3^{2m-1}t)]/(2m)$，全轴上模至多 $1/m$。由此可见，若允许任意有限偶对称频谱，单凭正权性无法给出与频率范围无关的反演误差保证。若选定书中的 RH 谱，则其原点展开另行提供 $\omega$。

<a id="reunion-route-midpoint-rotated-grid-mode-error"></a>

**每次把有限采样格转过一个随机角度，能否定量比较它和连续中点圆？** `MODEL` 在[中点零点钟](#reunion-route-midpoint-rh-parity-clock)中，每次选择 $N\ge3$ 个角 $\delta+2\pi j/N$，$0\le j<N$。偏移量 $\delta$ 在 $[0,2\pi/N)$ 均匀，与本轮频率 $\gamma$ 独立。每次仍在所选的 $N$ 个中点间作相干制备和离散傅里叶测量。按偏振读数去除绕数和方向标记带来的模式平移。设 $b_k(\gamma)$ 是连续相位 $e^{\mathrm i a\gamma\cos\theta}$ 的傅里叶系数。

`ARGUED` 在给定的 $\gamma,\delta$ 下，余数 $r$ 的概率为 $\big|\sum_j b_{r+jN}(\gamma)e^{\mathrm i(r+jN)\delta}\big|^2$，其中 $j$ 遍历整数。这由有限格上的指数正交性得到，各项对固定 $\gamma$ 绝对收敛。对 $\delta$ 平均，所有不同 $j$ 间的交叉项为零。对频率再平均，用各项非负性求和，便有

$$
Q_r=\sum_{j\in\mathbb Z}p_{r+jN},\qquad p_k=\mathbb E|b_k(\gamma)|^2.
$$

令 $N=2B+1$，把余数报告成 $[-B,B]$ 内的代表元。所报分布在窗口内每处均至少为 $p_r$，在窗外为零。因此它与完整角模式分布的总变差距离恰为 $\sum_{|k|>B}p_k$。据[完整配对谱的窗口尾部](#reunion-route-rh-midpoint-mode-tail)，当 $0<2a<\log2$ 固定时，此距离渐近为 $2a\log B/(\pi^2 ZB)$。同一公式量化两个测量的总体分布差。若每次固定同一采样方位，则相干交叉项会保留。

<a id="reunion-route-midpoint-parity-prime-abel"></a>

**沿中点圆平均会把素数的信号抹去哪一部分？又能从扫描中恢复什么？** `MODEL` 令 $R=2a$，用[奇模式的总体概率](#reunion-route-midpoint-rh-parity-clock)定义 $G(R)=1-2P_{\rm odd}(R/2)$。因 $M$ 为偶函数，将圆周上的余弦变量换为延迟 $t$ 得

$$
G(R)=\frac{2}{\pi}\int_0^R\frac{M(t)}{\sqrt{R^2-t^2}}\,dt,\qquad
\int_0^s\frac{R\,G(R)}{\sqrt{s^2-R^2}}\,dR=\int_0^s M(t)\,dt .
$$

`ARGUED` 交换两次积分后，内层积分为 $\int_t^s R\,dR/\sqrt{(s^2-R^2)(R^2-t^2)}=\pi/2$，可令 $R^2=t^2+(s^2-t^2)y$ 验证。因 $|M|\le1$，绝对可积。故连续精确扫描经一次求导便能恢复 $M(s)$。若 $G$ 的一致误差至多 $\delta$，恢复的**累积读数** $\int_0^s M$ 的误差至多 $s\delta$。这个积分界适用于求导前的量。

设 $b=\log(p^k)>0$，完整谱的[显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)在 $b$ 给出 $M$ 的导数跃幅 $J=\log(p)/(Z\sqrt{p^k})$。把 $M$ 的光滑背景扣除后，向右的新增项以 $J(t-b)$ 起始。令 $R=b+h$，在积分中代入 $t=b+hy$。因 $\int_0^1y/\sqrt{1-y}\,dy=4/3$，得到奇偶读数 $G$ 的新增项为

$$
\frac{8J}{3\pi\sqrt{2b}}\,h_+^{3/2}+O(h_+^{5/2}),\qquad h_+=\max(h,0).
$$

来自远低于 $b$ 的延迟项在此处光滑，原点的对数也可积。因此 $G$ 的一阶导数在 $b$ 连续，而以 $b$ 为中心的二阶差分除以 $h^{3/2}$ 收敛到上述系数。仪器参数 $a$ 的首个素数位置为 $(\log2)/2$。

<a id="reunion-route-midpoint-prime-three-sample-noise"></a>

**三个有限精度的奇偶读数能检出一个给定的素数幂响应吗？** `MODEL` 使用[角平均](#reunion-route-midpoint-parity-prime-abel)后的量 $G=1-2P_{\rm odd}$，在 $b-h,b,b+h$ 三处采样，其中 $b=\log(p^k)$，$0<h<b$，窗口内没有其他素数幂位置。比较两个标定好的仪器模型，其中一个含有幅度 $J=\log(p)/(Z\sqrt{p^k})$ 的响应，另一个将这一已知响应扣除。显式公式的局部算子为 $\partial_t^2-1$，故单位导数跃变对应从 $b$ 开始的 $\sinh(t-b)$。三个位置只有最后一个得到新增读数 $JL_b(h)$，其中

$$
L_b(h)=\frac2\pi\int_b^{b+h}\frac{\sinh(t-b)}{\sqrt{(b+h)^2-t^2}}\,dt
\ \ge\ \frac{8h^{3/2}}{3\pi\sqrt{2(b+h)}}.
$$

下界使用 $\sinh(t-b)\ge t-b$ 和 $b+h+t\le2(b+h)$。每个模型允许独立拟合一个背景 $B$，其常数项和线性项未知，外部标定给出 $|B''|\le K$。若每个 $G$ 读数的绝对误差至多为 $\epsilon$，在这个加性误差模型下，对所有允许的背景和误差保证区分的充要条件是

$$
J L_b(h)>2Kh^2+8\epsilon .
$$

`ARGUED` 三点二阶差分消去常数与线性项。背景差分落在 $[-Kh^2,Kh^2]$，用二次函数即可取遍。读数误差在差分上落在 $[-4\epsilon,4\epsilon]$，也能取遍。因此两个模型的全部差分区间恰相隔上述平移量。若区间相交，任取共同差分，两组三点数组余下的差是仿射函数，可由背景吸收。等号处也有共同记录。以 $p^k=2,\ h=(\log3-\log2)/4$ 为例，用 $Z<0.04614$ 得 $JL_b(h)>0.230848$。若已标定 $K\le10$ 且每个 $G$ 读数误差至多 $0.00316$，则三点足以区分。换成原始奇模式概率，每处误差至多 $0.00158$ 即可。

## D.5.17.13 固定端点之间的中点射线与算术高度 {#reunion-rational-midpoint-lift}

<a id="reunion-route-native-fixed-endpoint-midpoint-circle"></a>

**保持起点和终点固定时，§38.18 的 64 个地址可以把中点窗转到哪些方位？** `MODEL` 有符号的端点取 $1,i$，[中点圆](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-right-turn-midpoint-vector)为 $m=j\cos\theta+k\sin\theta$。在固定外部标架内比较[原生双侧旋子](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup)的地址作用。每一步为 $x\mapsto u_s x\bar u_t$，$u_s=(1+s_1i+s_2j+s_3k)/2$，三个符号各取 $\pm1$。合成后仍为 $x\mapsto Lx\bar R$，$L,R$ 在由 24 个 Hurwitz 单位构成的群中。

`ARGUED` 保持 $1$ 强制 $L=R$，再保持 $i$ 强制 $Ri=iR$。单位中只有 $\pm1,\pm i$ 位于 $\operatorname{span}(1,i)$。因此有符号中点只会保持或变成 $-m$。若两个端点只按带标签的射线保持，则 $L=\pm R$，且 $Ri\bar R=\pm i$。与 $i$ 反对易的单位位于 $\operatorname{span}(j,k)$，只有 $\pm j,\pm k$。允许的 $R$ 于是恰在八元四元数群内。它们在 $j,k$ 平面上的作用是两坐标分别取号；对中点射线，即 $\theta$ 模 $\pi$，只剩 $\theta$ 与 $-\theta$ 两种作用。

这些作用均可由合法地址实现。以 $u_{+++}$ 左乘 $u_{+-+},u_{++-},u_{-++}$，依次得到 $i,j,k$。在两侧同步选取同样的两个因子即可分别实现这三种共轭。恒等变换可用一个因子与其逆元配对合成。单步若保持射线 $[1]$，正实部要求两因子相同，而每个这种因子的共轭都把 $i$ 轴送到另一个坐标轴。故没有单个地址同时保持这两条带标签射线。即使任意多步，固定两端的门字也不能把中点 $j$ 送到射线 $[k]$。实验中额外旋转一个观察窗，需要标定实施该旋转的操作。

<a id="reunion-route-hurwitz-hub-midpoint-rationality"></a>

**两个端站都是有理单位旋子，就能选到一条经过有理单位中点的双段路线吗？** `MODEL` 取起点 $p=1$，终点为[原生中心旋子](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup) $H=(1+i+j+k)/2$。要求两段都是四分之一大圆弧，因此单位中点 $m$ 必须同时正交于 $p,H$。在实数球面上，所有解组成圆。例如 $(i-j)/\sqrt2$ 是其中一点。此处约束的是每段的圆心角。由于 $p\cdot H=1/2$，两段在中点的入射与出射切向内积是 $-1/2$。

`ARGUED` 若 $m$ 是有理单位旋子，写成 $(Xi+Yj+Zk)/D$，其中 $D>0$ 且四个整数无公因子。两条条件给出 $X+Y+Z=0$ 和 $X^2+Y^2+Z^2=D^2$，从而 $D^2=2(X^2+XY+Y^2)$。所以 $D$ 为偶数，$X^2+XY+Y^2$ 亦为偶数。模二检查表明这要求 $X,Y$ 都为偶数，再由 $Z=-X-Y$ 知 $Z$ 为偶数，矛盾。有理射线 $[i-j]$ 的归一化需要 $\sqrt2$。读射影方向的仪器与要求有理单位制备的仪器在这里给出不同的可行性条件。

保持两个带符号端点的原生门字必为与 $H$ 交换的 Hurwitz 单位的共轭。其虚部必须平行于 $i+j+k$，这样的单位只有 $\pm1,\pm H,\pm H^2$。共轭作用在中点圆上留下三个转动。用左、右因子相同且取 $H$ 或 $\bar H$ 的单个合法地址就能实现两个非平凡转动。

<a id="reunion-route-midpoint-exchanging-endpoints"></a>

**如果仪器允许起点和终点交换，原生门能否把中点 $j$ 送到 $k$？** `MODEL` 在[固定两端的中点实验](#reunion-route-native-fixed-endpoint-midpoint-circle)中，取 $p=1,\ u=i$，中点位于 $j,k$ 平面的单位圆。先保留端点符号，只允许把两端还原到原来的位置或对调。写门字为 $T(x)=Lx\bar R$。若 $T(1)=i$ 且 $T(i)=1$，就有 $L=iR$ 和 $Ri\bar R=-i$，所以 $R=\pm j,\pm k$。取 $(L,R)=(k,j)$，直接计算得到 $j\mapsto k,\ k\mapsto j$。取 $R=k$ 得到这两个输出的相反数。合上逐点保持端点的两种作用，整个有符号中点圆上恰有 $I,-I,S,-S$，其中 $S$ 交换 $j,k$。

`ARGUED` 若仪器对端点只保留无序的两条射线，逐点保持射线允许两坐标分别换号。再加交换两端的作用 $S$，便得到平面内全部八个带符号的坐标置换。对中点也只读射线时，整体负号不可见，只剩四种变换。所有作用至多需要两个原生地址，因为两个八分体因子的乘积可以分别实现 $1,i,j,k$，左右两侧可独立选择。任一负的轴单位也可由正轴单位的分解取逆得到。单个地址无法把端点射线对保持为同一对：若它固定或交换两条射线，必须有 $Ri\bar R=\pm i$，而每个单步右因子都把 $i$ 轴送到另一个坐标轴。因此 $j\mapsto k$ 可以在两步中实现，此时两端的有序标记也随之改变。

<a id="reunion-route-hurwitz-hub-midpoint-height"></a>

**有理单位中点要用多大的分母，才能把第二段逼近四分之一圆弧？** `MODEL` 对[原生中心旋子](#reunion-route-hurwitz-hub-midpoint-rationality) $H=(1+i+j+k)/2$，让首段从 $1$ 到 $m=(Xi+Yj+Zk)/D$，这段严格为四分之一圆弧。设 $D>0$ 且四个整数无公因子。单位条件给 $X^2+Y^2+Z^2=D^2$。若 $D$ 偶，模四看三个平方都必须为偶数的平方，与既约性矛盾。故 $D$ 奇，且 $X+Y+Z$ 奇。于是第二段的重叠与偏离直角的角度满足

$$
|\langle m,H\rangle|=\frac{|X+Y+Z|}{2D}\ge\frac1{2D},\qquad
\left|\arccos\langle m,H\rangle-\frac{\pi}{2}\right|\ge\arcsin\frac1{2D}.
$$

`ARGUED` 令 $D_r+X_r\sqrt2=(3+2\sqrt2)^r$，$r\ge1$。佩尔等式 $D_r^2-2X_r^2=1$ 保证 $m_r=(X_ri-X_rj+k)/D_r$ 恰为单位旋子，$k$ 分量的分子为一保证既约。每一项都有 $\langle m_r,H\rangle=1/(2D_r)$，分母从 $3,17,99$ 开始且无界。中点收敛到 $(i-j)/\sqrt2$。因此误差以 $1/D$ 为最优阶，系数 $1/2$ 在无穷多个分母处精确取到。仪器若报告平方重叠，下界相应为 $1/(4D^2)$。

## D.5.17.14 区分相邻的佩尔中点制备 {#reunion-rational-midpoint-pell}

<a id="reunion-route-hurwitz-pell-zero-dark-samples"></a>

**用零点钟读 Pell 有理中点时，分母增长会怎样改变样本数？** `MODEL` 对[有理中点](#reunion-route-hurwitz-hub-midpoint-height) $m_r=(X_ri-X_rj+k)/D_r$，给探测器增加一个已标定的耦合，将 $s=|\langle m_r,H\rangle|^j=(2D_r)^{-j}$ 作为相位延迟，$j=1$ 或 $2$。每次独立抽取宽度一泊松谱的一个零点纵坐标 $\gamma$，只保留平衡干涉仪的暗端点击，条件概率为 $\sin^2(\gamma s/2)$。增益取一，暗计数为零。通过把参考臂的延迟设为零制备对照。这样两种制备都可实施，零延迟是仪器设置。几何路线自身并未给出从内积到相位延迟的转换。

给定等先验风险 $0<\alpha<1/2$，记 $A=\log(1/(2\alpha))$。把本制备代入[最优暗端检验](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-stopped-dark-port)，完整谱所需的最少独立记录数满足
$$
 N_{\rm full}\sim\frac{4ZA(2D_r)^j}{j\log(2D_r)},\qquad
 N_{\rm prefix}\sim\frac{4A(2D_r)^{2j}}{\mathbb E_n\gamma^2}.
$$
第一个式子用完整泊松质量 $Z$ 及首素数前的对数展开，第二个固定一个非空有限前缀，在该前缀内归一。将仪器耦合从内积换为平方时，所需样本数的比值在完整谱下渐近于 $D_r$，在固定有限谱下渐近于 $4D_r^2$。

`CERT` 取 $\alpha=0.05$，用[前 10142 个正高度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)配上负高度，每个高度读作表值两侧各 $3\cdot10^{-9}$ 的闭区间。以下是重新归一的有限谱在两种耦合下的**精确最少记录数**。将 $P_n=\sum_{\gamma>0}2\sin^2(s\gamma/2)/(1+\gamma^2)$ 和 $Z_n=\sum_{\gamma>0}2/(1+\gamma^2)$ 用区间算术累加。取 $p=P_n/Z_n$，用 $\lceil A/[-\log(1-p)]\rceil$ 检验每个整数门槛。

| Pell 分母 $D_r$ | 内积延迟 | 平方延迟 |
|---|---:|---:|
| 3 | 3 | 6 |
| 17 | 6 | 98 |
| 99 | 21 | 32,075 |

<a id="reunion-route-hurwitz-pell-neighbor-counts"></a>

**只比较两个可制备的有理中点，需要多少次暗端读数？** `ARGUED` 比较相邻的 Pell 中点 $m_r,m_{r+1}$，沿用[已标定的相位延迟](#reunion-route-hurwitz-pell-zero-dark-samples) $s_r=(2D_r)^{-j}$。在等先验下记 $p_r$ 为 $m_r$ 的暗端概率。由于 $D_{r+1}/D_r\to3+2\sqrt2$，令 $v=3-2\sqrt2$，则 $p_{r+1}/p_r\to c$，完整谱取 $c=v^j$，固定非空零点表取 $c=v^{2j}$。前者来自 $s\log(1/s)$ 的首项，后者来自 $s^2$。两种制备都使用其几何残余提供的非零延迟。

取 $n$ 个独立单比特记录，点击总数对这组二选一实验充分。当 $r\to\infty$ 且 $np_r\to\lambda>0$，两个二项分布在总变差意义下分别趋于均值 $\lambda,c\lambda$ 的泊松分布。逐个计数概率收敛，尾部由有界均值控制。令 $k=\lceil\lambda(1-c)/\log(1/c)\rceil$，泊松似然比在 $k$ 处跨过一。因此最优风险趋于
$$
 R_c(\lambda)=\tfrac12\{\Pr_{\lambda}(K<k)+\Pr_{c\lambda}(K\ge k)\}.
$$
该函数从 $1/2$ 连续降到零。固定 $k$ 时其导数为 $(-\Pr_{\lambda}(K=k-1)+c\Pr_{c\lambda}(K=k-1))/2$，在每段内部严格为负；整阈值处的平局保持连续。趋零也可由相对于两个均值中点的集中性得到。因此若 $R_c(\lambda_c)=0.05$，借助增加样本不会提高最优风险，用 $\lambda_c$ 两侧的固定值夹逼，得最少记录数 $n_{\min}p_r\to\lambda_c$。

| 概率比极限 $c$ | $\lambda_c$ 的区间 | 判向 $m_r$ 的最少点击数 $k$ |
|---|---|---:|
| $v$ | $(7.5435,7.5436)$ | 4 |
| $v^2$ | $(3.9716,3.9717)$ | 2 |
| $v^4$ | $(2.3228,2.3230)$ | 1 |

用 $\Pr_\lambda(K<k)=e^{-\lambda}\sum_{a=0}^{k-1}\lambda^a/a!$ 检验每个区间端点即可复算。表给的是以 $p_r$ 缩放的渐近常数。例如完整谱、内积延迟在风险 $5\%$ 时要约 $7.5435/p_r$ 次记录，明显区别于零延迟参考的 $\log10/p_r$。

<a id="reunion-route-hurwitz-pell-full-spectrum-sample-bracket"></a>

**平方延迟很小时，如何认证完整谱的样本需求？** `ARGUED` 对[Pell 中点暗端实验](#reunion-route-hurwitz-pell-zero-dark-samples)，记完整谱 $Y=ZM$、$p=(1-M)/2$。取 $S=1/8$，在 $0<s<S$ 用[首个素数之前的显式方程](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)。写 $V(x)=Y(x)-\tfrac12\sinh x\log x$，则 $V(0)=Z$，且 $V''-V=f$，其中
$$
 f(x)=-2\cosh(x/2)+\frac{e^{x/2}}{2\sinh x}
             -\frac{\cosh x}{x}+\frac{\sinh x}{2x^2}.
$$
在 $(0,S]$ 上 $-2<f<-3/2$。可先消去 $1/(2x)$，再用 $x\le\sinh x\le x\cosh S$、$0\le\sinh x-x\le x^3\cosh S/6$、$0\le\cosh x-1\le x^2\cosh S/2$ 及 $x/2\le e^{x/2}-1\le x e^{S/2}/2$ 夹逼各差项。

令 $r=\sinh s/\sinh S$，$J=1-\cosh s+r(\cosh S-1)$。区间上 $-\partial_x^2+1$ 的零边值格林核 $G(s,x)$ 非负，其对 $x$ 的积分为 $J$，因为 $J$ 两端为零且 $-J''+J=1$。将解写成两端值的齐次插值减去 $\int Gf$，得到
$$
 p(s)=\frac J2+rp(S)+
 \frac{\tfrac12\sinh s\log(S/s)+E}{2Z},
 \qquad -2J\le E=\int_0^S G(s,x)f(x)\,dx\le-3J/2 .
$$
在 $S$ 只需一次谱校准。用前 10142 个正高度的 $Z_n,P_n(S)$ 区间和 $Z<0.04614$，遗漏暗端分子在 $[0,Z-Z_n]$ 中，所以 $P_n(S)/0.04614\le p(S)\le1-(Z_n-P_n(S))/0.04614$，外向舍入给出 $0.59428546<p(S)<0.60015014$。[完整质量界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

`CERT` 取平方延迟 $s=1/(4D_r^2)$ 和等先验风险 $5\%$，在上式代入 $\inf Z_n\le Z\le0.04614$ 后，以 $\lceil\log10/[-\log(1-p)]\rceil$ 转成记录预算。对 $D_r=17,99,577$，完整谱的最少记录数分别位于闭区间 $[85,87]$、$[1801,1824]$、$[44231,44724]$。对 $D_r=99$，$p(s)$ 位于 $(0.00126161,0.00127822)$。相比之下，该分母的同一前缀单独归一时需要 32,075 次。该区间估计同时使用谱质量及显式方程，适用于按所给零点律独立采样的探测器。

<a id="reunion-free-shell-pell-calibration"></a>

**两臂各自始终只用一个有理速度参数，和理想标定能相差多少？** `MODEL` 沿用等钟圆周协议，双圈臂取既约分数 $w=p/q\in(0,1/2)$，单圈臂取 $2w$。记 $\gamma(w)=(1+w^2)/(1-w^2)$，$\Delta=2\gamma(w)-\gamma(2w)$。以目标 $\Delta=-1$ 为参照，精确误差为
$$
s_q=\Delta+1=\frac{2(1-7w^2)}{(1-w^2)(1-4w^2)} .
$$
有限分母无法使 $q^2-7p^2$ 为零。若沿一列分母趋于无穷的标定有 $s_q\to0$，必有 $w\to1/\sqrt7$。因此 $q^2|s_q|$ 的下极限至少为 $49/9$，因为分子含非零整数 $|q^2-7p^2|\ge1$，分母趋于 $18/49$。

`ARGUED` 展开 $(8+3\sqrt7)^j=q_j+p_j\sqrt7$。每一对正整数都满足 $q_j^2-7p_j^2=1$，故互素，并从下方逼近 $p_j/q_j\to1/\sqrt7$。在这列有理参数上 $q_j^2s_{q_j}\to49/9$，达到下界。前三个参数为 $3/8,\ 48/127,\ 765/2024$。在径向系数 $A$ 已定的壳上，每次重逢的未折回自旋半角偏差是 $-\pi s_q/A$，连续重复 $N$ 次则累积为 $-N\pi s_q/A$。这一分母界对应每臂恒速的约束；改变速度段会改变可用的标定。

<a id="reunion-free-shell-pell-paired-zero"></a>

**同一个有理标定误差，用几何指针和零点钟去读，会多大？** `MODEL` 取 $q^2-7p^2=1$ 的[佩尔标定](#reunion-free-shell-pell-calibration)，在 $A=125/128$ 的赤道上将单圈与双圈协议重复 $125$ 次。理想标定下整个矢量标架复原。对 $w=p/q$，记误差 $s_q=\Delta+1$。当 $q$ 充分大，实际标架相对于理想标架的主角为 $\theta_q=256\pi s_q$，因为自旋半角每次偏移 $-\pi s_q/A$，矢量转角是其两倍。因此
$$
q^2\theta_q\longrightarrow C=\frac{12544\pi}{9}.
$$

`ARGUED` 指针方案选取垂直于转轴的纯自旋，测量其正交输出，概率 $P_{\rm geom}=\sin^2(\theta_q/2)\sim C^2/(4q^4)$。另一方案记录同一个矢量主角，以单位增益把它送入[共用带符号纵坐标的合束器](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)。按书内[经典临界线声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)取有符号 $\gamma$，按重数赋予每条 $(1+\gamma^2)^{-1}/Z$ 的概率。写 $F(u)=\mathbb E\cos(\Gamma u)$。由完整配对谱的原点尖点 $1-F(u)\sim |u|\log(1/|u|)/(2Z)$，暗端概率满足
$$
P_{\rm zero}=\frac{1-F(\theta_q)}2\sim\frac{C}{2Z}\,\frac{\log q}{q^2}.
$$
在无背景、独立制备并逐次记录的实验模型中，到第一次暗端事件的平均次数分别为 $1/P_{\rm geom}$ 与 $1/P_{\rm zero}$。若始终使用同一张有限零点表，余弦和在原点有有限二阶导数，相应概率恢复为 $q^{-4}$ 阶。读数差异取决于谱带与制备，壳上的几何误差是同一个。

## D.5.17.15 用有限分母制备有理直角路线 {#reunion-rational-midpoint-preparation}

<a id="reunion-route-rational-quarter-midpoint-criterion"></a>

**给定任意两个有理单位端点，怎样判定是否存在精确有理的双段中点？** `ARGUED` 给定 $p,q\in S^3(\mathbb Q)$，记 $c=\langle p,q\rangle=A/B$ 为既约分数，$B>0$。若 $|c|<1$，则两段四分之一大圆弧有有理单位中点，当且仅当正整数 $B^2-A^2$ 的每个模四余三的素因子都出现偶数次。

左乘 $\bar p$ 保持有理坐标、单位长度和内积，把端点化为 $1$ 与 $(c,v)$，其中 $v\in\mathbb Q^3$ 满足 $|v|^2=1-c^2$。所需中点便是 $v^\perp$ 中的有理单位向量。若有这样的向量 $m$，用有理正交反射把 $m$ 送到 $e_3$，$v$ 随之落在坐标平面中，所以 $1-c^2$ 是两个有理平方之和。反之，若 $a^2+b^2=1-c^2$，用反射把 $(a,b,0)$ 送到 $v$，同一反射便把 $e_3$ 送到所需的中点。将等长有理向量 $u$ 送到 $v$ 的反射有公式 $z\mapsto z-2\langle z,u-v\rangle(u-v)/|u-v|^2$，两者重合时用恒等变换。

最后 $1-c^2=(B^2-A^2)/B^2$。若它是有理两平方和，清除分母给出某个平方倍的 $B^2-A^2$ 是整数两平方和。平方倍保持所有素因子指数的奇偶性。[冻结的自然数两平方和分类](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization)于是给出上述判据，也保证反向构造所需的平方表示。若 $q=\pm p$，可直接选 $p\,i$ 为中点。比如 $c=1/2$ 留下素因子 $3$ 的奇指数，得到[中心旋子障碍](#reunion-route-hurwitz-hub-midpoint-rationality)。对 $p=1,\ q=(2+i+2j)/3$，$B^2-A^2=5$，$k$ 就是一个有理单位中点。

<a id="reunion-route-native-quarter-midpoint-census"></a>

**§38.18 的原生端点中，哪些可以通过两段有理四分之一弧相连？** `ARGUED` 将起点 $p$ 和终点 $q$ 取自 24 个有符号 Hurwitz 单位，左乘 $\bar p$ 即化为从 $1$ 到相对单位 $\bar p q$。若该单位为 $\pm1$，原生中点有六个，即三个虚坐标轴的两种符号。若终点为带符号的虚坐标轴，中点有四个，即另两轴的两种符号。其余 16 个半整单位均由[中心旋子的奇偶性论证](#reunion-route-hurwitz-hub-midpoint-rationality)排除。改变分量符号保持该论证。因此 $24^2=576$ 个有序端点对中，有 $24\cdot 8=192$ 个容许有理单位中点。若端点只认射线，则 $12^2=144$ 对中有 $48$ 对。

`CERT` 每个起点的 64 个单地址有不同的权重。以 $p=1$ 为例，输出 $1$ 的有 8 个，各个虚轴单位有 4 个，实部 $+1/2$ 的各单位有 3 个，实部 $-1/2$ 的各单位有 1 个。故一步地址中有 32 个的端点可以用两个有理四分之一弧连接。复算可将每个符号三元组 $s$ 写为 $u_s=(1+s_1i+s_2j+s_3k)/2$，对八种 $s$ 与八种 $t$ 各取一遍，统计 $u_s p\bar u_t$ 的四个倍整坐标。在任一原生起点，相对的一步分布相同，因为原生单位的共轭会置换八个单侧因子。

对均匀选择的两条地址，第一步恰走四分之一弧有 24 种，第二步也有 24 种，合计 $576$ 个有序字，占 $4096$ 个字的 $9/64$。每个可行的有向几何中点与终点组合有 $4\cdot4=16$ 个字。返回 $p$ 和到达 $-p$ 各有 96 个字，到达与 $p$ 正交的六个原生终点各有 64 个字。最后这 $384$ 个字的两条切线还在中点正交，因为入射与出射切线的内积为 $-\langle p,q\rangle$。

<a id="reunion-route-rational-quarter-path-denominator"></a>

**若两个有理端点之间没有精确的有理双段路线，多走几段一定能补上吗？** `ARGUED` 这里每一站均须是有理单位旋子，相邻两站的实内积为零。对于一步 $x\to y$，相对旋子 $\bar x y$ 是有理纯虚单位。在既约表示中，三个虚分量分子的平方和等于分母的平方。偶分母会由模四同余强制三个分子全偶，故既约分母必奇。任意有限条这样的路线从 $p$ 走到 $q$，其各步相对旋子依次相乘恰为 $\bar p q$。四元数乘法只用整系数，奇分母的乘积约分后仍有奇分母。

因此从 $1$ 经此类步进，任意有限步都到不了 $H=(1+i+j+k)/2$。这与[实球面上的中点圆](#reunion-route-hurwitz-hub-midpoint-rationality)及有理近似并存。也有端点在多走一步后就能精确相连。取 $u=(3+4i)/5,\ w=(1+2j+2k)/3$，则 $\langle u,w\rangle=1/5$，所以单段不可行。由[两平方和判据](#reunion-route-rational-quarter-midpoint-criterion)，$5^2-1=24$ 的素因子 $3$ 具有奇指数，双段亦不可行。三段路线 $u\to j\to i\to w$ 各相邻端点恰好正交。这个端点对在上述有理路径规则下所需的最少段数是三。

<a id="reunion-route-hurwitz-hub-station-error"></a>

**如果终站方位只标定到一个误差角，两段有理正交弧的障碍还能被检出吗？** `MODEL` 首站固定为 $1$，名义终站为 $H=(1+i+j+k)/2$，中点限于[分母至多 $B$ 的有理纯单位](#reunion-route-hurwitz-hub-midpoint-height)。对给定的 $m$，真实终站 $H'$ 若与它正交，所需的最小方位偏移为 $\arcsin|\langle m,H\rangle|$。这是 $H$ 到单位球上 $m^\perp$ 截面的球面距离。把 $H-\langle m,H\rangle m$ 归一化便得到最近的实单位终站。

`ARGUED` 因 $|\langle m,H\rangle|\ge1/(2B)$，小于 $\delta_B=\arcsin(1/(2B))$ 的标定误差排除所有这样的中点。若 $B=3,17,99,\ldots$ 为佩尔族分母，该族中点恰有重叠 $1/(2B)$。因此允许实单位终站时，偏移恰等于 $\delta_B$ 即可实现两段精确正交。

若真实终站也限为有理单位，临界点的结论会改变。在这些佩尔分母处，达到临界角要求投影的归一化因子为 $2B/\sqrt{4B^2-1}$。由于 $4B^2-1$ 严格位于相邻整数平方 $(2B-1)^2$ 与 $(2B)^2$ 之间，非零有理投影的归一化不是有理点。另一方面，截面 $S^3\cap m^\perp$ 包含有理点 $1$。穿过该点的有理直线与单位球的第二交点为有理点，用这些直线逼近实直线表明有理点在截面上稠密。因此在佩尔分母处，允许的角度只要严格大于 $\delta_B$，便能找到满足标定精度的有理终站。

<a id="reunion-route-two-leg-joint-denominator-bound"></a>

**允许两段都偏离正交，能否在同样的分母预算下做得更好？** `MODEL` 保持端点 $1,H=(1+i+j+k)/2$，取既约有理单位中点 $m=(W+Xi+Yj+Zk)/D$。把两段端站重叠的最大绝对值作为误差

$$
E(m)=\max\left\{\frac{|W|}{D},\frac{|W+X+Y+Z|}{2D}\right\}.
$$

`ARGUED` 四平方之和为 $D^2$。若 $D$ 奇，则四个分子的和为奇数，故 $E(m)\ge1/(2D)$。若 $D$ 偶，模四的约束和既约性强制四个分子全奇，继而模八可知 $D$ 是奇数的两倍。于是 $|W|\ge1$，故 $E(m)\ge1/D$。

两界都有无穷多个取等例。令 $D_0^2-2X^2=1$ 为[纯中点族](#reunion-route-hurwitz-hub-midpoint-height)中的佩尔解，$D_0$ 奇。在分母 $D_0$ 取 $m=(Xi-Xj+k)/D_0$，首段严格正交而第二段的重叠为 $1/(2D_0)$。将它用法向量 $1-H$ 的欧氏反射交换两个端点，得到

$$
m'=\frac{1+(2X-1)i-(2X+1)j+k}{2D_0}.
$$

此时第二段严格正交，首段的重叠为 $1/(2D_0)$。分子含一，故新分母 $2D_0$ 已既约。这个反射的行列式为 $-1$，原生双侧门的行列式为 $+1$。若只需把给定的纯中点 $m$ 变为 $m'$，单个合法地址 $x\mapsto\bar H x\bar H$ 就够了。对纯虚 $x$，直接展开可得它与上述反射在 $x$ 上的值相同。该地址把 $1$ 送到 $-H$，把 $H$ 送到 $\bar H$。

<a id="reunion-route-rational-quarter-path-three-classes"></a>

**除了判定从 $1$ 能走到哪一侧，还能为每个起点标记所有有理正交步必定保持的量吗？** `ARGUED` 记 $\mathbb Z_{(2)}$ 为能够用奇分母表示的有理数。单位四元数群 $S^3(\mathbb Q)$ 中，四个坐标均在 $\mathbb Z_{(2)}$ 的元素组成子群 $K$。乘法和共轭取逆都保持这一性质。[每条有理四分之一弧的相对旋子](#reunion-route-rational-quarter-path-denominator)属于 $K$。

取 $H=(1+i+j+k)/2$。共轭 $x\mapsto Hx\bar H$ 循环置换三个虚坐标，故保持 $K$。设有理单位旋子 $x$ 的既约分母为偶数。由模四与模八的平方余数，该分母是奇数的两倍，四个分子全奇。因此 $2x=(a,b,c,d)$ 的四坐标在 $\mathbb Z_{(2)}$ 中为奇数，取模四时按奇分母的逆元计算。$\bar H x$ 与 $H x$ 的实部分别是

$$
\frac{a+b+c+d}{4},\qquad \frac{a-b-c-d}{4}.
$$

两个分子均偶，其和为 $2a\equiv2\bmod4$，故恰有一个分子是四的倍数。每个乘积的其他分量，其分子均与该实部分子模四相同或相反。相应符号和只在偶数个位置变号，或整体取负。因而 $\bar Hx,Hx$ 恰有一个在 $K$。由于 $H^3=-1\in K$ 而 $H,H^2\notin K$，得到三个互异陪集 $K,HK,H^2K$。$H$ 规范化 $K$ 且这三个陪集覆盖全群，所以 $K$ 正规，陪集在乘法下构成三阶循环群。

每一步的相对旋子都在 $K$，故沿有理正交步的路径这个三值标签恒定。在 24 个原生单位内，每类恰有 8 个。同类两点的相对旋子在八元四元数群中，可以用至多两段原生四分之一弧连接。对于全部有理单位旋子，这里的论证给出标签相同这一必要条件。

<a id="reunion-route-hub-two-paths-same-transport"></a>

**两个端站和全部方向输运都已确定，随身钟还可能区分路线吗？** `MODEL` 在单位圆球 $S^3$ 取 $p=1,\ q=H=(1+i+j+k)/2$。用 $m=i$ 或 $m'=-(i+2j+2k)/3$ 作中点，每段沿短大圆弧行走。两条首段都是四分之一弧。第二段的端点重叠分别为 $1/2$ 与 $-5/6$，所以两条总弧长分别是 $L=\pi/2+\pi/3$ 和 $L'=\pi/2+\arccos(-5/6)$。

`ARGUED` 在非对径端点 $x,y$ 间，圆度规的平行输运为 $P_{xy}(v)=v-\langle v,y\rangle(x+y)/(1+\langle x,y\rangle)$，其中 $v\perp x$。将首段和第二段各代入一次，两种中点在起站切向基 $i,j,k$ 上都给出同一个矩阵。按 $1,i,j,k$ 的环境坐标书写，它的三列是

$$
\frac16
\begin{pmatrix}
-5 &-1 &-1\\
3 &-3 &-3\\
1 &5 &-1\\
1 &-1 &5
\end{pmatrix}.
$$

因此携带任意多个初始方向并在终站读取，都得到相同的平行输运。在静态乘积时空 $dt^2-ds_{S^3}^2$ 中另作计时实验。规定共同的出发和重逢时刻，实验室总时长 $T>L'$，每条路线分别以恒定空间速率走完，转角处允许瞬时改变方向。两只钟分别累计 $\sqrt{T^2-L^2}$ 与 $\sqrt{T^2-(L')^2}$，后者更小。这个钟差来自明确给定的度规、行程和速度协议。

<a id="reunion-route-rational-quarter-components"></a>

**同一个标签能保证两个有理测站之间存在有限条正交弧吗？** `ARGUED` 可以。[三个标签](#reunion-route-rational-quarter-path-three-classes)给出的就是连通分支。这里允许所有有理单位四元数作为有符号测站。令 $G=S^3(\mathbb Q)$，令 $N$ 为全体有理纯单位四元数生成的子群。从 $1$ 起逐次右乘这些生成元，恰好遍历从 $1$ 经有限步可达的点，因为 $\langle p,q\rangle=\operatorname{Re}(p^{-1}q)$。共轭保持实部和范数，所以 $N$ 正规，又因它含有 $i,j$ 而非中心。

用 $G_2$ 表示哈密顿四元数在 $\mathbb Q_2$ 上的范数一群。这里可用 Margulis 的正规子群定理，取原定理中的有限指数子群为 $G$ 本身。唯一的有限分歧素数是 $2$。在 $\mathbb Q_2$ 上，若四平方和为零，清分母并约去公因子后有奇坐标。模四迫使四项全奇，模八的和便为四，矛盾。在奇素数 $\ell$ 处，平方剩余集合与负一减平方剩余集合各有 $(\ell+1)/2$ 个元素，必有交点。方程 $x^2+y^2=-1$ 在模 $\ell$ 下有解且有非零偏导，由 Hensel 引理可提升，给出范数的非零迷向量。故这些处的代数分裂。Margulis 的定理遂给出 $N=G\cap W$，其中 $W$ 是 $G_2$ 的开子群。开子群也是闭集，所以 $N=G\cap\overline N$，闭包取在 $G_2$ 中。[Margulis，定理 1](https://www.mathnet.ru/eng/dan43603)

现在计算这个闭包。令 $K_2$ 为四坐标均在 $\mathbb Z_2$ 的范数一子群。纯有理单位的分母为奇数，故 $\overline N\subset K_2$。对 $x\in K_2$，模四恰有一个奇坐标。左乘 $\{\pm1,\pm i,\pm j,\pm k\}\subset N$ 中的元素可将它移到实部并使其为 $1\bmod4$。模八的范数条件表明，三个虚坐标中为 $2\bmod4$ 的有零个或两个。单位元、$((i+2j+2k)/3)i$ 及后者在 $H,H^2$ 下的共轭给出全部四种情形。因此 $N$ 命中 $K_2$ 在模四下的每一种剩余类。

设已逼近到模 $2^r$，$r\ge2$。置 $t=2^{r-1}$。对 $e=i,j,k$ 有

$$
C_e=\frac{1-t^2+2te}{1+t^2}\equiv 1+2^r e\pmod{2^{r+1}}.
$$

取与 $e$ 垂直的坐标单位 $f$，则 $f^{-1}C_e$ 是纯单位，故 $C_e\in N$。剩余因子 $1+2^rz$ 的范数为一给出 $\operatorname{Re}z=-2^{r-1}\lVert z\rVert^2$。下一位实部已定，三个 $C_e$ 的乘积能校正三个虚部的任意下一位。由归纳，$\overline N=K_2$，再取全局交集得 $N=G\cap K_2=K$。于是同标签的两个测站之间必有一条有限有理正交路径。逐位逼近在证明中确定的是闭包；有限路径的存在还用到了正规子群定理。此论证没有给出所需步数的上界。

<a id="reunion-route-hub-full-transport-mates"></a>

**读出整个标架的输运后，中间测站还剩多少种可能？** `ARGUED` 在[两路同输运](#reunion-route-hub-two-paths-same-transport)的实验中取 $p=1$，$q=H=1/2+h$，$h=(i+j+k)/2$。每段都沿短大圆弧。把纯有理单位测站写成 $m=(4t/3)h+v$，其中 $t=m\cdot h$，$v\perp h$。将实测输运接上从 $q$ 直返 $p$ 的公共弧，在 $T_pS^3$ 得旋转 $U$。用有序基 $i,j,k$ 取叉积。把前节的逐弧输运公式依次用于三条边，得 $U$ 的 Cayley 向量

$$
w=\frac{m\times h}{3/2+t},\qquad
U=(I+[w]_\times)(I-[w]_\times)^{-1},\qquad [w]_\times a=w\times a.
$$

因此完整的定向输运给出 $w$。设 $u=1+t>0$，则 $\lVert w\rVert^2=-1+3u/(u+1/2)^2$。两条路线有相同的 $w$ 时，比较其平方长度，可得 $u'=u$ 或 $uu'=1/4$。给定 $u$ 后，向量 $v=(4/3)(u+1/2)(h\times w)$ 唯一。于是另一中点由下式给出：

$$
u'=\frac1{4u},\qquad v'=\frac v{2u},\qquad
m'=\frac{4(u'-1)}3 h+v'.
$$

这个变换保持有理性。由 $3/4-(u'-1)^2=(3/4-(u-1)^2)/(4u^2)$ 得 $m'$ 仍是单位，又由 $u'+1/2=(u+1/2)/(2u)$ 得它产生同一 $w$。再施一次返回 $m$。所以每个可达输运恰有两个有理测站，固定纬度 $t=-1/2$ 上恰有一个。平行于 $h$ 的两个实单位点的坐标含 $1/\sqrt3$，不属于有理测站。

[Pell 路径](#reunion-route-hurwitz-hub-midpoint-height)给出一个可以计时的区别。若一条路有 $t=1/(2D)$，另一条路便有 $t'=-(3D+2)/(2(2D+1))$。增大 $D$ 时，第一条的第二段趋于四分之一大圆，另一条的第二段趋于 $\arccos(-3/4)$，约 $138.6^\circ$。每一对的全标架输运都相同。测量第二段端点的有符号内积或已校准的弧长，就能区分两路。

## D.5.17.16 四分之一转路线的中途观察与零点钟记忆 {#reunion-quarter-observation-and-clock-memory}

<a id="reunion-bridge-quarter-native-bridge-observation"></a>

**在相同总时长内，中途记录一次正交连通分支，会改变最后重逢的概率吗？** `MODEL` 把[三模相干结点](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-coherent-cut)放到双侧旋子门可以执行的整数壳上。取 24 个有符号 Hurwitz 单位作为正交量子基。在整数寄存器中用 $2x$ 表示测站 $x$。令 $A$ 为实内积为零的测站之间的邻接矩阵，它在[三个正交分支](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-rational-quarter-path-three-classes)之内移动。在 §38.18 的六素数编码中，地址 $1001=7\cdot11\cdot13$ 的左右旋子为 $(\bar H,H)$，地址 $30=2\cdot3\cdot5$ 给出逆门。前者在归一化测站上执行 $Vx=\bar Hx\bar H$，其中 $H=(1+i+j+k)/2$。双倍测站的中间和最终旋子乘积均为整数坐标，因为 Hurwitz 单位在乘法下封闭。$V^3=I$，每步的分支标签前进一位，24 个点组成八个三循环。

规定哈密顿量 $\mathsf H=aA+b(V+V^{-1})$，$a,b$ 为实数，取 $\hbar=1$。这里选定的跃迁振幅和探测器给出了有限路径求和实验。任取初态支撑在一个分支上。每个分支含有八个模式。$A$ 保持分支又与等距变换 $V$ 对易，其演化不影响分支概率。置 $B=V+V^{-1}$，则 $B^2=B+2I$。故 $e^{-ibtB}$ 中 $I$ 的系数为 $(e^{-2ibt}+2e^{ibt})/3$，$V,V^{-1}$ 的系数各为 $(e^{-2ibt}-e^{ibt})/3$。三个像分别位于三个分支，对任意初始内部态，到另两个分支的概率各为 $c(t)=4\sin^2(3bt/2)/9$，留在原分支的概率为 $1-2c(t)$。

`ARGUED` 设 $b\ne0$，在 $T=2\pi/(3|b|)$ 读出分支。只在终点探测时，返回原分支的概率为一。若在 $T/2$ 再作一次分支投影并丢弃结果，走完半程后各分支的概率为 $(1,4,4)/9$，以初始分支居首。每个被选中的态又支撑在单个分支上，所以第二程服从相同转移律。重逢时返回原分支的概率为 $(1^2+4^2+4^2)/81=11/27$，另两支各为 $8/27$。推广至任意总时长 $s$ 和 $n$ 个等时段，每段后读取分支，共有 $n-1$ 次中途记录和一次终端读数，最终返回概率为

$$
P_n(s)=\frac{1+2\big[(1+2\cos(3bs/n))/3\big]^n}{3}.
$$

这是每段三态转移矩阵在常量方向上有特征值一、在零和子空间上有特征值 $(1+2\cos(3bs/n))/3$ 的结果。在固定 $s$ 下，$1-P_n(s)=2b^2s^2/n+O(n^{-2})$。此处“观察”的可执行含义是记录分支的投影仪器；它可让同一分支内的八个测站继续相干。单独读到终端频率 $11/27$，也与[其他相干损失机制](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-record-tomography)相容。

<a id="reunion-bridge-quarter-native-zero-clock-three-returns"></a>

**同一段钟时能否分辨中途观测与重抽谱纵标？** `MODEL` 在[双侧卦门分支实验](#reunion-bridge-quarter-native-bridge-observation)中，校准两段相等的时长 $t$ 和跃迁系数 $b=\gamma$。每次试验从宽度一的带符号泊松零点律独立抽样，独立于初态和分支测量；固定制备机制。写 $F(u)=\mathbb E\cos(u\gamma)$，每个正零点及其负伴合计的权重为 $2/((1+\gamma^2)Z)$，计入重数。冻结的经典 RH 声明给出临界线实部 $1/2$，谱纵标采用实际虚部。把纵标作为跃迁系数是额外的制备。记录两段后是否回到初始分支。[冻结声明](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

设 $f=F(3t),g=F(6t)$。同一抽样贯穿两段、只在终点观测时，返回概率为 $P_0=(5+4g)/9$。在中点作一次分支投影并丢弃结果时，每段的分支转移矩阵在零和子空间上的特征值为 $\lambda=(1+2\cos(3\gamma t))/3$。两段保持同一纵标时，返回概率为 $P_1=(1+2\mathbb E\lambda^2)/3$；第二段独立重抽纵标时为 $P_2=(1+2(\mathbb E\lambda)^2)/3$。因此
$$
 P_0-P_1=\frac8{27}(g-f),\qquad
 P_1-P_2=\frac8{27}\operatorname{Var}(\cos(3\gamma t)).
$$
第二个式子度量投影后跨两段的谱关联。第一个式子比较保持同一谱样本时中途是否测量分支，其符号取决于时长。

`CERT` 取 $t=\log(2)/3$。用[前 10142 个表列正高度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)，每个高度留 $3\cdot10^{-9}$ 半径，累加 $Z_n=\sum w_\gamma$、$S_n(u)=\sum w_\gamma\cos(u\gamma)$，其中 $w_\gamma=2/(1+\gamma^2)$。配对的 $\xi$ 乘积给出总质量 $Z=\xi'(3/2)/\xi(3/2)$。对 $\xi(s)=s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)/2$ 的对数导数作区间计算，得 $0.04613592806046257535<Z<0.04613592806046257537$。两种 $u$ 的遗漏分子绝对值都至多为此上端点减去 $\inf Z_n$。用同一 $Z$ 区间除所得分子区间，代入返回率后有
$$
 0.53241<P_0<0.53777,\quad 0.43449<P_1<0.44042,\quad 0.33742<P_2<0.33846.
$$
在这一个时长设置下，机制的总体返回率区间相距均大于 $0.09198$。若返回频率与真概率之差小于 $0.0459$，取最近区间即可鉴别。在理想投影与独立重复试验的模型下，880 次返回比特已足以使误判概率小于 $5\%$，由 $2\exp(-2\cdot880\cdot0.0459^2)<0.05$。该次数是充分界。[完整谱质量界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="reunion-bridge-quarter-bridge-mixture-two-times"></a>

**只看末端分支，怎样估计三种制备各占多少？** `MODEL` 每次试验先用固定概率 $(w_0,w_1,w_2)$ 选择[三种制备](#reunion-bridge-quarter-native-zero-clock-three-returns)之一，依次为只测终点且保持纵标、中点投影且保持纵标、中点投影且重抽纵标。两种时长使用同一组概率，给定机制后的谱抽样及投影均沿用前节的标定。对半段时长 $t_q=\log(q)/3$，写 $f=F(\log q),g=F(\log(q^2))$，则三个纯制备的末端返回率分别为
$$
 P_{0q}=(5+4g)/9,\quad P_{1q}=(15+8f+4g)/27,\quad P_{2q}=(9+2(1+2f)^2)/27 .
$$
只用一个时长时，观测值在二维权重单纯形内部留下一个自由方向。用两个时长，令 $a_q=P_{0q}-P_{2q}$，$b_q=P_{1q}-P_{2q}$，从实测返回率 $y_q$ 得 $z_q=y_q-P_{2q}$。把两行 $(a_q,b_q)$ 依次写作 $(a,b),(c,d)$，相应的 $z_q$ 写作 $z,z'$。只要 $D=ad-bc\ne0$，反演式为
$$
 \widehat w_0=(dz-bz')/D,\quad \widehat w_1=(az'-cz)/D,\quad
 \widehat w_2=1-\widehat w_0-\widehat w_1.
$$
在谱模板精确标定时，各返回率的绝对误差至多为 $\delta$，则各权重绝对误差至多为 $K\delta$。此线性反演的精确最大范数放大倍数为 $K=\max\{|d|+|b|,|c|+|a|,|c-d|+|a-b|\}/|D|$，包括从归一条件求出的第三个权重。

`CERT` 固定第一行 $q=2$。完整宽度一谱在第二行取 $q=3$ 时有 $-0.00772<D<-0.00296$ 且 $54.24<K<150.04$。改取 $q=121=11^2$ 时，第二行三个纯返回率分别位于 $(0.47437,0.48007)$、$(0.59452,0.60031)$、$(0.48814,0.49382)$，且 $0.02074<D<0.02402$、$K<10.88$。两个设置下均独立抽取同一机制混合，前一个时长已足以让三个纯制备给出相异返回率，而第二个时长提供辨认三项比例所需的另一行。

复算时，用前 10142 个正高度的 $3\cdot10^{-9}$ 区间计算 $F$ 的相应余弦分子，逐项加入前节的遗漏质量界。对每一行直接计算 $a_q=(4+12g-8f-8f^2)/27$、$b_q=(4+4g-8f^2)/27$ 和 $a_q-b_q=8(g-f)/27$，再做行列式及 $K$ 的区间运算。若只用此零表重新归一来标定 $(2,121)$ 的模板，其逆放大倍数小于 $9.765$。比较归一前缀和完整谱的六个纯返回率区间，各项误差小于 $0.00331$；非负混合的每个返回率因而也满足同一界。用这个前缀反演完整谱数据时，各权重误差至多为 $9.765(\delta+0.00331)$。前项来自返回率测量，后项是采用有限校准表的确定性预算。[零点表及全谱尾界](#reunion-bridge-quarter-native-zero-clock-three-returns)

<a id="reunion-bridge-native-bridge-signed-revival"></a>

**任意多次分支读数都相同，两种传播还能在终点分开吗？** `MODEL` 在[24 个有符号测站](#reunion-bridge-quarter-native-bridge-observation)上比较两个作用。一个是双侧门 $Vx=\bar Hx\bar H$，满足 $V^3=I$。另一个是左乘 $Sx=Hx$，满足 $S^3=P$，其中 $P|x\rangle=|-x\rangle$ 对换对跖点。两者都将分支前移一位。对 $Z=V,S$ 分别取哈密顿量 $aA+b(Z+Z^{-1})$。初态位于一个给定分支，每次投影只读分支。

`ARGUED` $P$ 与分支投影及两种演化均对易。在 $P=+I$ 的子空间上，$S$ 满足与 $V$ 相同的三循环恒等式。在 $P=-I$ 的子空间上改用 $-S$，它的立方也是 $I$，只把耦合 $b$ 的符号翻转。每段到各分支的概率仅依赖 $\sin^2(3bt/2)$，而分支探测消去两个奇偶子空间之间的交叉项对概率的贡献。每次分支记录后，给定结果的态又支撑在单一分支。因此两种传播在任意指定的读数时刻都给出相同的整串分支记录分布。

改在终点分辨有符号测站。设 $a=0$、$b>0$，等待 $\tau=2\pi/(3b)$，中途保持相干。写 $\Pi_\pm=(I\pm P)/2$、$\omega=e^{2\pi i/3}$。双侧门演化为 $\omega I$，左乘演化为 $\omega\Pi_++\bar\omega\Pi_-$。输入 $|1\rangle$ 时，前者读到 $|-1\rangle$ 的概率为零，后者为 $|\omega-\bar\omega|^2/4=3/4$。等先验下，单次最优测量的错误率是 $(2-\sqrt3)/4$。理由是两输出态的内积绝对值最小为 $1/2$，由两个奇偶分量等重的输入达到，随后用二元纯态的 Helstrom 测量。

两次并行调用还可完全区分。令 $|\pm\rangle=(|1\rangle\pm|-1\rangle)/\sqrt2$，制备 $(|++\rangle+|+-\rangle+|--\rangle)/\sqrt3$。两个探针各自在同一初始分支。忽略已知公共相位，三项在两种演化下的相对相位为 $1,\omega,\omega^2$，所以两输出的内积为零。这个检验要求保留对跖点的相干性，并在终点联合测量两个探针。

<a id="reunion-bridge-quarter-zero-clock-frequent-observation"></a>

**在固定总时长内越来越频繁地读出分支，两种零点钟是否都会回到出发分支？** `MODEL` 沿用[双侧卦门与零点钟](#reunion-bridge-quarter-native-zero-clock-three-returns)。总时长为 $s\ne0$，分为 $n$ 个等时段，各段末端作理想分支投影。给每个正纵标及其负伴以概率 $2/[Z(1+\gamma^2)]$，按重数计，$Z$ 为全部配对权之和。令 $\lambda(x)=(1+2\cos x)/3$。给定纵标时，转移矩阵在零和子空间的特征值为 $\lambda(3s\gamma/n)$。整程保留同一次抽样与逐段独立重抽的返回率分别为

$$
P_{\rm keep}=\tfrac13+\tfrac23\mathbb E[\lambda(3s\gamma/n)^n],\qquad
P_{\rm draw}=\tfrac13+\tfrac23[\mathbb E\lambda(3s\gamma/n)]^n.
$$

`ARGUED` 在完整谱上，保持纵标使 $P_{\rm keep}\to1$，逐段重抽使 $P_{\rm draw}\to1/3$。两者还有可比较的速率。固定 $s$ 时，
$$
1-P_{\rm keep}\sim\frac{|s|}{Z\sqrt{3\pi}}\frac{\log n}{\sqrt n},
\qquad P_{\rm draw}-\tfrac13=n^{-|s|/Z+o(1)}.
$$

对第一式取 $L=\sqrt n$。[正纵标计数公式](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)给出 $N(T)\sim T\log T/(2\pi)$。在任意紧区间 $0<\varepsilon\le y\le R$，测度 $(L/\log L)\Pr(|\gamma|/L\in dy)$ 弱收敛到 $dy/(\pi Z y^2)$。令 $y=|\gamma|/L$，则 $1-\lambda(3sy/L)^n$ 局部一致趋于 $1-e^{-3s^2y^2}$。由 $|\lambda|\le1$ 及幂差分解，该核全局受 $\min(2,3s^2y^2)$ 控制。用同一计数公式分部求和，缩放后的两端积分分别为 $O_s(\varepsilon)$ 和 $O((1+\log R)/R)$。因而可取极限，使用 $\int_0^\infty(1-e^{-3s^2y^2})\,dy/y^2=|s|\sqrt{3\pi}$ 得首式。对第二式，将同一计数代入中心余弦核，得 $1-\mathbb E\cos(u\gamma)\sim |u|\log(1/|u|)/(2Z)$，其中 $\int_0^\infty(1-\cos y)\,dy/y^2=\pi/2$。代入 $u=3s/n$ 后取 $n$ 次幂即得。全程使用同一测量，极限的分化来自纵标跨时段的关联。

<a id="reunion-bridge-quarter-zero-clock-memory-scale"></a>

**记录次数增加时，同一个零点钟要保留多少段，才能在终点看出记忆？** `MODEL` 保持[逐段读取分支](#reunion-bridge-quarter-zero-clock-frequent-observation)的装置、完整配对谱和非零总时长 $s$。每 $k$ 段共用同一次纵标抽样，各块独立重抽，取 $k\mid n$。令 $\theta_{n,k}=\mathbb E[\lambda(3s\gamma/n)^k]$。全部 $n/k$ 个块的转移矩阵在零和子空间上相乘，返回概率为 $(1+2\theta_{n,k}^{\,n/k})/3$。

`ARGUED` 记 $C_s=|s|\sqrt{3/\pi}/Z$。当 $k/(\log n)^2$ 分别趋于零、有限正数 $v$ 和无穷时，返回率分别趋于
$$
\frac13,\qquad \frac{1+2e^{-C_s/\sqrt v}}3,\qquad 1 .
$$
因此固定总时长和同一观测频率后，只改变跨段复用同一纵标的次数便能产生三种极限。

对于 $k\to\infty$，取 $L=n/\sqrt k$。把纵标写为 $Ly$ 时，单块核为 $1-\lambda(3sy/\sqrt k)^k$。它局部一致趋于 $1-e^{-3s^2y^2}$，且受 $\min(2,3s^2y^2)$ 控制。用前节的缩放计数及尾界，得 $1-\theta_{n,k}\sim C_s\log(L)/L$。这是趋零量，取 $n/k$ 次幂后的指数主项为 $-C_s\log(n/\sqrt k)/\sqrt k$。在临界尺度上 $\log(n/\sqrt k)\sim\log n$。若 $k=K$ 固定，令 $S_K$ 为 $K$ 个独立均匀取值于 $\{-1,0,1\}$ 的整数之和，$\lambda(x)^K=\mathbb E\cos(x S_K)$。代入中心余弦核的短时式，得 $1-\theta_{n,K}\sim3|s|\mathbb E|S_K|\log n/(2Zn)$。因 $\mathbb E|S_K|>0$，有界块长也给出第一种极限。

<a id="reunion-bridge-quarter-zero-clock-height-scale"></a>

**同样逐段重抽，有限零点表和完整谱为什么会给出不同的返回率？** `MODEL` 在[频繁分支读出](#reunion-bridge-quarter-zero-clock-frequent-observation)中，每次独立抽样只取 $0<\gamma\le H$ 的零点对，并用这段目录自己的权重和 $Z_H$ 归一。令 $\mathbb E_H$ 表示这种抽样，$m_{n,H}=\mathbb E_H\lambda(3s\gamma/n)$。终点返回率为 $(1+2m_{n,H}^{\,n})/3$。总时长 $s\ne0$ 固定。

`ARGUED` 同时增加观测次数 $n$ 和截止高度 $H$。若 $H\log H/n\to v$，其中 $0\le v\le\infty$，则
$$
P_{n,H}\ \longrightarrow\ \frac{1+2\exp[-3s^2 v/(\pi Z)]}{3}.
$$
无穷端点的指数因子按零计。临界高度约为常数倍的 $n/\log n$。若只用一份固定且非空的零点目录，返回率趋于一。

证明从截断谱二阶矩开始。因为 $\gamma^2/(1+\gamma^2)=1-1/(1+\gamma^2)$，有 $\mathbb E_H\gamma^2=2N(H)/Z_H-1\sim H\log H/(\pi Z)$。当 $H=o(n)$，余弦的二阶展开在全部保留纵标上一致，故 $n(1-m_{n,H})\sim3s^2\mathbb E_H\gamma^2/n$。这给出有限 $v$ 的结论。对于 $H\log H/n\to\infty$，只用 $h=\min(H,n/\sqrt{\log n})$ 以下的非负损失；$h=o(n)$ 且 $h\log h/n\to\infty$，这部分已使 $n(1-m_{n,H})\to\infty$。同时 $m_{n,H}\to1$，因为先固定一个有限低频目录再控制其上方的完整谱尾即可。于是 $m_{n,H}^{\,n}\to0$。此界使用投影后逐段独立重抽的机制，故实验上可分别调节可用谱带和观测频率。

## D.5.17.17 分支的分辨与钟的校准 {#reunion-quarter-class-and-clock-resolution}

<a id="reunion-bridge-quarter-class-finite-resolution"></a>

**有理正交路径的三个分支，能用有限精度的方向读数分辨吗？** `ARGUED` 从 $p=1$ 标定角度。在[有理正交图](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-rational-quarter-components)中，$K$ 含有约分后公分母为奇数的测站，另两类的公分母都为 $2\bmod4$。若终点的公分母至多为 $B\ge2$，记 $T$ 为不超过 $B$ 且模四余二的最大整数。则从 $1$ 到另外任一类的最近角距恰为
$$
\arccos(1-1/T).
$$
事实上，任一这样的终点 $q=(a,x,y,z)/D$ 有 $a\le D-1$，故 $\langle1,q\rangle\le1-1/T$。对每个 $D\equiv2\bmod4$，$2D-1\equiv3\bmod8$ 可由三个奇数平方相加得到。取 $q=(D-1,x,y,z)/D$，便有范数一，首坐标保证公分母已约分。四元数共轭交换非平凡的两个分支，并保持实部。取 $D=T$ 同时证明两类均能达到等号。例如 $B=14$ 时，$(13,5,1,1)/14$ 和它的共轭达到该界。[三平方表示的形式化证明](https://isa-afp.org/entries/Three_Squares.html)

取消分母上限后，这个精确离散标签无法由连续角度函数读出。将有理三元组 $t=(2u,2v,2w)/m$（$m$ 为正奇数）代入球极参数 $((1-\lVert t\rVert^2),2t)/(1+\lVert t\rVert^2)$，得到的单位四元数分母为奇数。这些 $t$ 在 $\mathbb R^3$ 稠密，所以 $K$ 在实单位球面稠密；左乘 $H$ 或 $H^2$ 使其余两个分支也稠密。任何在每条有理正交边上取值不变、又能连续延拓到整个实球面的实标量，都因在稠密分支上恒定而处处恒定。实验若比较两侧都含误差的方向，判断阈值还要计入双方的角误差。

<a id="reunion-bridge-quarter-class-two-station-distance"></a>

**如果出发与到达的有理测站都可选择，哪两个不同正交分支能靠得最近？** `ARGUED` 记三个分支为 $C_0=K,C_1=HK,C_2=H^2K$。对 $j\ne k$，指定两端公分母的奇数部分 $d,e$。在 $C_0$ 中分母为该奇数，在 $C_1,C_2$ 中为它的两倍。取 $p\in C_j,q\in C_k$，则两点间最小弦长平方恰为 $1/(de)$。事实上，相对四元数 $r=\bar p q$ 属于非平凡分支，约分分母只含一个因子二，其奇数部分整除 $de$。于是 $\operatorname{Re}r<1$ 且 $1-\operatorname{Re}r\ge1/(2de)$，弦长平方是后者的两倍。

为达到此界，令 $M=2de$，如[固定端点构造](#reunion-bridge-quarter-class-finite-resolution)那样取 $x^2+y^2+z^2=2M-1$ 的奇数解。目标相对单位为 $r=(M-1,x,y,z)/M$。必要时取共轭，便可指定它的分支为 $C_{k-j}$，下标按模三计算。Hurwitz 整环 $R=\mathbb Z^4\cup(\mathbb Z+1/2)^4$ 中的 $\alpha=de\,r$ 具有范数 $N(\alpha)=(de)^2$。对每个奇素数 $\ell\mid de$，$\ell$ 均不能整除 $\alpha$，因为两倍实部 $M-1$ 与 $\ell$ 互素。

可在 $R$ 中写 $\alpha=\beta\delta$，其中 $N(\beta)=d^2$、$N(\delta)=e^2$。理由如下。$R$ 按范数可作欧几里得除法：将商的四坐标舍入到整数，平方误差至多一；若等于一，商本身就是半整数格点，可精确选取。对于 $\ell\mid N(a)$ 且 $a\notin\ell R$，右理想 $aR+\ell R=gR$ 的生成元是公共左因子，故 $N(g)\mid\ell^2$。若 $N(g)=1$，有 $au+\ell v=1$，取范数模 $\ell$ 得矛盾。若 $N(g)=\ell^2$，则 $\ell$ 为 $g$ 乘以一个单位，迫使 $a\in\ell R$。所以 $N(g)=\ell$。按重数剥下 $d^2$ 的每个素因子即可；若余因子可被 $\ell$ 整除，中心性将推出 $\alpha$ 也可被整除。此步骤也适用于 $d,e$ 含有公共素因子。

现在取 $p_0=\bar\beta/d,\ q_0=\delta/e$，其相对单位正是 $r$。同时左乘 $H$ 的同一次幂，把两点移入 $C_j,C_k$。两端的奇分母部分各自整除 $d,e$，而相对实部 $(M-1)/M$ 已约分，迫使两者恰为 $d,e$。这同时验证了所需高度和最小弦长。

若只规定两个高度均至多为 $B\ge2$，令 $O$ 为不超过 $B$ 的最大奇数，$T$ 为不超过 $B$ 的最大模四余二整数。$C_0$ 到另一类的最小弦长为 $\sqrt{2/(OT)}$，两个非平凡类之间为 $2/T$。例如 $B=14$，测站 $(12,5,0,0)/13$ 到 $(13,5,1,1)/14$ 的弦长平方为 $1/91$。将后一测站的第三坐标变号，则两个分母为 14 的测站弦长平方为 $1/49$。两个测站可变时的最小距离随 $1/B$ 缩小，而固定在 $1$ 的标定距离随 $1/\sqrt B$ 缩小。

<a id="reunion-bridge-quarter-zero-clock-joint-resolution"></a>

**频繁测量时，谱带变窄和同一零点被多次复用，都能增加返回率。怎样区分两者？** `MODEL` 同时调节[探测高度](#reunion-bridge-quarter-zero-clock-height-scale)和[零点复用段数](#reunion-bridge-quarter-zero-clock-memory-scale)。总时长为 $s$，每段结束都记录分支。每 $k$ 段独立抽取一次截至高度 $H$ 的纵标，$k\mid n$。考虑 $k\sim v(\log n)^2$、$H\sim c\,n/\log n$，其中 $c,v$ 有限且为正。令 $P(s)$ 为极限返回率，其对比度的负对数为
$$
D(s)=-\log\frac{3P(s)-1}{2}
=\frac{I_s(c\sqrt v)}{\pi Z\sqrt v},\qquad
I_s(b)=\int_0^b\frac{1-e^{-3s^2y^2}}{y^2}\,dy.
$$

`ARGUED` 在块长计算中令 $L=n/\sqrt k$，谱只截取到 $y=H/L\to c\sqrt v$。缩放零点计数的极限密度连续，截点没有原子，而 $Z_H\to Z$。单块损失与 $(\log L/L)I_s(c\sqrt v)/(\pi Z)$ 等价，乘以 $n/k$ 后得到上式。固定 $v$ 增加 $c$ 至无穷时，积分趋于 $|s|\sqrt{3\pi}$。固定 $c$ 令 $v\downarrow0$，则 $D(s)\to3cs^2/(\pi Z)$，与单独调节两个参数的极限相接。

若 $Z$ 已知，两个绝对值不同且非零的时长足以求回 $c,v$。取 $0<s_1<s_2$，观察比值 $D(s_2)/D(s_1)=I_{s_2}(b)/I_{s_1}(b)$，其中 $b=c\sqrt v$。对 $a_i=3s_i^2$，函数 $(1-e^{-a_2z})/(1-e^{-a_1z})$ 在 $z>0$ 上严格递减，因为其对数导数为 $a_2/(e^{a_2z}-1)-a_1/(e^{a_1z}-1)<0$。积分之比是被积函数之比在 $(0,b)$ 上的正权平均，也随 $b$ 严格下降，端值分别为 $(s_2/s_1)^2$ 和 $s_2/s_1$。测得内点比值便唯一确定 $b$，继而 $\sqrt v=I_{s_1}(b)/(\pi ZD(s_1))$，$c=b/\sqrt v$。这一反演使用已标定的极限返回率。

<a id="reunion-bridge-quarter-zero-clock-calibration-corners"></a>

**若相干可见度也有误差，哪些素数幂读数能辨认中途发生了什么？** `MODEL` 在[三种零点钟制备](#reunion-bridge-quarter-native-zero-clock-three-returns)中依次记权重为 $w_0,w_1,w_2$，总和为一。它们对应整程相干保持、中途测量并保留纵标、中途测量后重抽纵标。扫描 $x=3t$，其中 $t$ 为每个半程的时长。读数为 $Y(x)=V\sum_iw_iP_i(x)+g(x)$，可见度 $V>0$ 固定且未知，背景 $g$ 连续可微。令 $\Delta(x)$ 为 $Y$ 的右导数减左导数。显式公式在 $x=\log m$ 给 $F'$ 的跃变 $J_m=\Lambda(m)/(Z\sqrt m)$。[完整谱中的素数幂斜率](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` 置 $C_i=Vw_i$、$L=\log2$。在 $L/2$ 只有 $F(2x)$ 产生折点。在 $\log p$（$p=2,4$）处，$F(x)$ 与 $F(2x)$ 都有折点，其跃变量分别为 $J_p$ 与 $2J_{p^2}$。由于背景的一阶导数连续，得到
$$
A=\frac{27\Delta(L/2)}{8J_2}=3C_0+C_1,\qquad
B_p=\frac{27\Delta(\log p)}{8J_p}-\frac{J_{p^2}}{J_p}A
=C_1+[1+2F(\log p)]C_2.
$$
两式相减给 $C_2=(B_2-B_4)/(2[F(L)-F(2L)])$。将它代回即可求 $C_1=B_2-[1+2F(L)]C_2$、$C_0=(A-C_1)/3$、$V=\sum_i C_i$、$w_i=C_i/V$。已校准的谱界给出 $0.31648<F(2L)-F(L)<0.34252$，所以该反演也适用于某个制备权重为零的情况。若 $V$ 已知，只需前两个扫描位置，$C_2=(3V-A-2B_2)/(1-4F(L))$。[配对零点余弦的区间标定](#reunion-bridge-quarter-native-zero-clock-three-returns)

固定有限零点表给出光滑的余弦多项式。上述跃变使用完整谱的总体读数。有限采样若以对称差分估计折点，高度值的绝对误差 $\epsilon$ 在半宽 $h$ 上最多贡献 $4\epsilon/h$；控制其余偏差还需要给出一侧曲率界和背景导数在窗口内的变化量。

<a id="reunion-bridge-quarter-class-local-resolution"></a>

**只考察某个实方向附近的测站，能改善最难区分的两个分支之间的距离吗？** `ARGUED` 固定实单位球面上的任一非空开集 $U$。把两端测站都限制在 $U$ 中，分母上限仍为 $B$。则[全局最小弦长](#reunion-bridge-quarter-class-two-station-distance)的首项系数在这个窗口内也能达到。$C_0$ 与任一非平凡类之间为 $\sqrt2/B+O_U(B^{-3/2})$，两个非平凡类之间为 $2/B+O_U(B^{-3/2})$。

先取正奇数 $n$、$D=(n^2+1)/2$，构造三点
$$
p=(D-1,n,0,0)/D,\qquad q_\pm=(D,n,\pm1,1)/(D+1).
$$
它们分别占据三个分支并都趋于 $1$。将原始测站 $A/E$ 提升为 $X=(E,A)$；双线性型 $\ell(X,Y)=E_XE_Y-A_X\cdot A_Y$ 给出弦长平方 $2\ell(X,Y)/(E_XE_Y)$。从 $p$ 到两点的配对均为一，两点之间为二。

在 $U$ 中选一有理方向，其原始提升为 $u$。以 $P=(1,1,0,0,0)$ 表示参考提升。若 $P$ 的方向已经落在 $U$，直接用上述三点。否则，选非零整向量 $w=(0,\mathbf w)$ 满足 $\ell(w,u)=0$，置 $d=-\ell(w,w)>0$。对 $m\in4\mathbb Z$ 作变换
$$
S_m X=X+m[\ell(X,u)w-\ell(X,w)u]+\tfrac12m^2d\,\ell(X,u)u .
$$
这是先对 $w$ 再对 $w+(md/2)u$ 作双线性型反射的复合，故保持 $\ell$。它与逆 $S_{-m}$ 都是整矩阵且模四等于单位阵，保持提升的原始性、测站的分支标签及未来零锥。因 $\ell(P,u)>0$，$S_mP$ 的方向随 $m\to\infty$ 趋于 $u$ 的方向。固定一个使其落入 $U$ 的 $m$。

把此变换同时用于三点的提升。所得三方向都趋于 $S_mP$ 的方向，各高度都有相同正首项 $a n^2$，余项为 $O_U(n)$。于是对所有充分大的 $B$ 都可选奇数 $n$ 使三个高度均在 $[B-O_U(\sqrt B),B]$。配对仍为一、一、二。代入弦长公式给出所述上界，再用全局下界即可。该结论固定了开窗口，允许达到误差项所需的高度随窗口变化。

## D.5.17.18 连续正交加速的钟与输运标架 {#reunion-three-boost-clock-and-frame-comparisons}

<a id="reunion-boost-orthogonal-boost-clock-and-frame"></a>

**同一末态速度能否把两次正交变换等同于一次直达变换？** `MODEL` 给[圆弧的有理钟率](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget)选定平直 $2+1$ 维时空的解释，取光速一。令 $\nu=\tanh(\eta/2)$，则空间速度为 $2\nu/(1+\nu^2)=\tanh\eta$，走钟率为 $q=(1-\nu^2)/(1+\nu^2)=1/\cosh\eta$。在已标定的实验室轴上，依次作快度为 $\alpha,\beta$ 的正向 $x,y$ 主动助推。令 $L=B_y(\beta)B_x(\alpha)$；与之比较的单次操作 $C$ 是由静止态到同一个末态四速度的标准无旋转助推。此处比较的是速度空间中的端点。

`ARGUED` 对静止四速度 $e_0=(1,0,0)$ 作矩阵乘法得 $Le_0=(g,X,Y)=(\cosh\alpha\cosh\beta,\sinh\alpha,\cosh\alpha\sinh\beta)$。因此在末态匀速飞行的同一段实验室时长内，两种制备给出相同钟率 $1/g=q_1q_2$。再给静止标架画一根有向轴，比较两种制备对它的输运。写 $u=(X,Y)^\mathsf T$，标准助推的两个非对角块为 $u^\mathsf T,u$，空间块为 $I+uu^\mathsf T/(1+g)$。以 $C^{-1}$ 消去共同末态速度，乘积 $C^{-1}L$ 固定 $e_0$；它在空间平面上的作用为

$$
\frac{1}{1+p^2}
\begin{pmatrix}1-p^2&-2p\\2p&1-p^2\end{pmatrix},
\qquad p=\tanh(\alpha/2)\tanh(\beta/2).
$$

例如两段取 $\nu_1=1/2,\nu_2=1/3$，其基本钟率为 $3/5,4/5$，末态四速度为 $(25/12,4/3,5/4)$，共同走钟率为 $12/25$。返回末态静止系比较两根标记轴，内积为 $35/37$，有向正弦为 $12/37$。所以同一观测切片上，末态钟与标记轴分别给出了精确可比的量。若还要比较整个加速过程的累计固有时与重逢事件，须指定助推在何处、经历多久。[§38.18 的双侧旋子门](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)给出另一种正交变换的实现；本例的变换属于洛伦兹群。

<a id="reunion-boost-reunion-ordered-velocity-triangle"></a>

**若要求在同一事件真正重逢，并把途中走过的钟时也算进去，能否留下次序的痕迹？** `MODEL` 令光速为一。两只钟从平直实验室的同一事件静止出发。第一只沿 $x$ 方向以 $4/5$ 速率走实验室时长 $h>0$，再沿 $y$ 方向以 $3/5$ 速率走同样的 $h$，随后停下。第二只交换两段的先后。转速在起点、拐点和终点瞬时改变，位置连续。两只钟同时在事件 $(2h,4h/5,3h/5)$ 重逢并恢复静止。两段的固有时分别为 $3h/5,4h/5$，两只钟面都读出 $7h/5$。

`ARGUED` 给两只钟各带一根起初指向 $x$ 的标记轴，并指定转弯时怎样传送。对相邻未来单位四速度 $u,v$，取在两者所张平面内将 $u$ 送到 $v$、在其洛伦兹正交补上为恒等的助推 $H(u,v)$。在度规 $(+,-,-)$ 下，写 $S_w z=z-2\langle w,z\rangle w/\langle w,w\rangle$。由 $\langle u+v,u+v\rangle=2(1+\langle u,v\rangle)$ 可直接核对 $H(u,v)=S_{u+v}S_u$；故 $H(v,u)=H(u,v)^{-1}$。匀速段保持标记。令 $T=(1,0,0),\ U=(5/3,4/3,0),\ V=(5/4,0,3/4)$。沿 $T\to U\to V\to T$ 用三次上述乘法，初始标记 $(0,1,0)$ 变为 $(0,35/37,-12/37)$。交换次序使速度三角形反向遍历，在共同的末态实验室中读得 $(0,35/37,12/37)$。

因此重逢时的两根单位标记轴，其夹角余弦为 $1081/1369$，从第一根转向第二根的有向正弦为 $840/1369$。这一次可以同时核对出发和抵达事件、累计固有时、末态速度与方向标记。前三项相等，最后一项仍读得出路径拼接的次序。该数值采用理想瞬时助推和指定的标架输运规则。

<a id="reunion-boost-orthogonal-boost-inverse"></a>

**一只末态钟与一根标记轴能反推出两次正交助推各自的钟率吗？** 沿用[同速端点的洛伦兹模型](#reunion-boost-orthogonal-boost-clock-and-frame)。设两次有限助推的基本钟率为 $q_i=1/\cosh\eta_i$，末态率 $q=q_1q_2$。从标记轴测得残余转角大小 $|\Omega|$，记 $p=|\tan(\Omega/2)|$。在这个模型内允许连续快度。

`ARGUED` 令 $S=q_1+q_2$。由 $\tanh^2(\eta_i/2)=(1-q_i)/(1+q_i)$ 得

$$
p^2=\frac{1+q-S}{1+q+S},\qquad
S=(1+q)\cos\Omega,\qquad
q_1,q_2=\frac{S\pm\sqrt{S^2-4q}}{2}.
$$

因此两项末态读数确定无序的两段率。固定 $0<q<1$ 时，$q_1$ 可取 $[q,1]$，$q_2=q/q_1$，所以 $S$ 恰好遍历 $[2\sqrt q,1+q]$。相应 $p$ 从零到 $(1-\sqrt q)/(1+\sqrt q)$ 的每个值都可实现。端点 $p=0$ 允许某一段快度为零；最大转角只在两段率相等时达到。例如 $q=12/25,\cos\Omega=35/37$ 给出 $S=7/5$，两段率为 $3/5,4/5$。

转角的极值还标出了反演的精度限制。保持 $q$ 不变，把 $\cos\Omega$ 从可行最小值 $2\sqrt q/(1+q)$ 提高 $\varepsilon$，两率之差恰为 $\sqrt{4(1+q)\sqrt q\,\varepsilon+(1+q)^2\varepsilon^2}$。在平衡点附近，余弦读数的线性小变化可对应平方根量级的两段率差。恢复两段的先后次序还需要方向标签。

## 一次与两次转向的终点及自旋读数 {#reunion-four-tick-measurements}

<a id="reunion-native-gate-right-turn-clock-reunion"></a>

**在 64 个原生双侧卦门里，能否让一次与两次直角转向在四拍后同钟重逢？** `MODEL` 取[§38.18 的卦门](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)中两侧都用同一三爻旋子 $u_\sigma=(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2$ 的门，作用为 $q\mapsto u_\sigma q\bar u_\sigma$。在单位纯虚四元数球面从 $q_0=-k$ 出发。设 $A=(1+i+j+k)/2$、$B=(1-i+j+k)/2$，以随动标架中的门字 $AABB$、$ABBA$ 各走四拍。若累积标架为 $P$，下一拍取 $G=A$ 或 $B$，就在标架中置 $P\gets PG$。实验室施加的旋子为更新前的 $PGP^{-1}$，对当前状态按通常的左共轭作用。

`ARGUED` 每个实验室旋子仍是原生三爻，左右两侧取同一符号串。直接相乘得到逐拍的实验室门和状态。

| 随动门字 | 实验室三爻，按时间顺序 | 含起点的球面状态 |
| --- | --- | --- |
| $AABB$ | $(+++),(+++),(++-),(++-)$ | $-k,-i,-j,-i,k$ |
| $ABBA$ | $(+++),(+-+),(+-+),(+--)$ | $-k,-i,-k,j,k$ |

为检验两门之间的圆弧，规定每拍历时 $D$，让 $G$ 在单位四元数中沿主值单参数子群匀速走到相应的三爻。两生成元分别是 $(i+j+k)$、$(-i+j+k)$ 乘以 $\pi/(3\sqrt3 D)$。在 $q_0$ 对易子给出的两个切向量，除去同一尺度因子，分别是 $-2i+2j$ 与 $-2i-2j$。它们正交且等长。每个接点的两切向量均由当前 $P$ 共轭这两个起始向量得到，所以每次换字母都严格转过直角，重复字母则光滑续接。两条路的球面速率同为 $v=2\sqrt2\pi/(3\sqrt3 D)$。在时空度规 $-dt^2+d\ell^2$ 中选 $D$ 使 $v<1$，两只钟都积累 $4D\sqrt{1-v^2}$。

两条路的最终标架却分别为 $A^2B^2=-j$ 与 $AB^2A=-i$。它们都把 $-k$ 送到 $k$，若按沿途门的微分同时携带有向切标 $i$，到达时标记分别指向 $-i$ 与 $i$。这是一组明确的端点、计时和标架读数。拍内插值与度规是实验的附加规定，表内的四拍地址是预设的门序列。

<a id="reunion-all-diagonal-trigram-right-turn-reunions"></a>

**四拍直角重逢在整个连续起点球上还允许哪些三爻？** `MODEL` 在[同一三爻作用于两侧的实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-gate-right-turn-clock-reunion)中，从八个三爻任取有序对 $A=u_\sigma,B=u_\tau$，在随动标架中比较 $AABB$ 与 $ABBA$。允许起点 $q$ 是任意单位纯虚四元数。记 $h$ 为两符号串不同的位置数。两路的球面终点相同且换字母处恰为非零速度的直角，当且仅当 $h=1$ 且 $q$ 在下文给出的两个起点中。

`ARGUED` 令 $P=A^2B^2$、$Q=AB^2A$。终点重合等价于相对旋子 $C=Q^{-1}P$ 与 $q$ 交换。若 $h=0$ 或 $3$，两个生成轴相同或相反，任何起点的两种非零切向都共线。对 $h=1$ 或 $2$，立方体的 24 个保向旋转可把有序符号对分别化到下表代表。每类共有 $8\cdot3=24$ 对。保持两个不平行向量的保向旋转只能是恒等，故每类只有一个轨道。表内 $A$ 的符号均为 $(+++)$，切向量去掉了相同的正速度因子。

| $h$ | $B$ 的符号 | $C$ | 取 $q=C$ 时的两切向 | 终点 |
| --- | --- | --- | --- | --- |
| $1$ | $(-++)$ | $-k$ | $-i+j,\ -i-j$ | $k$ |
| $2$ | $(--+)$ | $-k$ | $-i+j,\ i-j$ | $i$ |

可直接计算第一行的 $P=-j,Q=-i$，第二行的 $P=(1+i-j-k)/2,Q=(1-i-j+k)/2$。在这两类中 $C$ 是单位纯虚旋子。由于两个纯虚四元数的对易子等于其叉积的两倍，连续球面上的全部重逢起点正好是 $q=\pm C$。更换起点符号使两切向与终点同时变号，转角不变。于是恰有 24 个有序三爻对各给出两个直角重逢起点，共 48 个带起点的制备，且均到达自己的对跖点。其余非平行三爻对在各自的重逢起点上发生反向折返。这一计数限于所给门字与两侧三爻相同的地址。

<a id="reunion-same-clock-one-two-turn-spin-readout"></a>

**同钟到达的两条直角路线，在怎样的自旋观察下仍等价？** `MODEL` 在[克利福德环面的同端点路线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier)中取各向同性时程 $d(t)=0$，比较一次转向（第一轴、第二轴，各半拍）和两次转向（第一轴四分之一拍、第二轴半拍、第一轴四分之一拍）。两路线的旋子端点、固有时和标准霍普夫输运相同。现在给随行探针另设一项可校准的自旋输运。沿第一轴、第二轴分别使用正交单位虚四元数 $I,J$ 作生成元。设沿任一轴连续走半拍的旋子参数都是 $u$，记 $X=\exp(Iu/2)$、$Y=\exp(Ju)$。按行进顺序向右乘入各段，则探针记录 $U_1=X^2Y$ 与 $U_2=XYX$。

`ARGUED` 因为 $U_2=X^{-1}U_1X$，只看单个探针旋子的共轭类时，两个结果对任何 $u$ 都相同。在公用固定自旋标架中，由标定的模型可算出相对旋子 $C=U_1^{-1}U_2$。所测的是两个制备输出射线的保真度，它在 $C$ 换号时不变。要测得旋子符号，还需带已知相位参照的两臂相干比较。由 $IJ=-JI$ 得 $|U_1-U_2|=|XY-YX|=2|\sin(u/2)\sin u|$。两者都是单位四元数，故

$$
r=\operatorname{Re} C=1-2\sin^2(u/2)\sin^2 u .
$$

把 $C$ 的虚部向量记为 $v$。用布洛赫向量 $n$ 的纯态作为探针，两路线输出射线的保真度为 $r^2+(v\cdot n)^2$，这是 $|\langle n|C|n\rangle|^2$ 的泡利矩阵展开。若 $v\ne0$，沿它制备时保真度为一，垂直制备时保真度降到 $r^2$。例如 $u=\pi/2$ 时 $U_1=IJ$、$U_2=J$、$C=I$。若输入态的布洛赫向量沿 $I$ 轴，两条路线给出相同的输出射线。若输入态的布洛赫向量垂直于 $I$ 轴，两条路线给出正交的输出射线。这里明确给定了额外探针的输运规则和读出标架，才有这个可区分的量。

<a id="reunion-all-bilateral-native-right-turn-reunions"></a>

**放开左右三爻相同的限制，64 个地址中哪些门对能在 $S^3$ 上直角重逢？** `MODEL` 沿用[四拍随动门字 $AABB,ABBA$](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-all-diagonal-trigram-right-turn-reunions)。令 $A=(a_L,a_R)$、$B=(b_L,b_R)$ 分别按 $q\mapsto a_L q a_R^{-1}$ 等作用，各因子均为 §38.18 的八个三爻之一。每拍历时 $D$，使用相同的主值单参数旋子插值。记 $h_L,h_R$ 为每一侧从 $A$ 到 $B$ 翻转的符号位数。允许 $q$ 为任意单位四元数，要求换字母处两条切向都非零且正交。

`ARGUED` 每侧分别计算 $P=a^2b^2$、$Q=ab^2a$ 及 $C=Q^{-1}P$。两路在 $q$ 上重逢恰当 $C_L q=q C_R$。若仅有一侧的位数属于 $\{1,2\}$，左、右的 $C$ 一个是单位纯虚元，一个是 $1$，无重逢起点。若两侧的位数都属于 $\{1,2\}$，可在左右各自作保向立方体换标来化到上一节的代表。此时 $C_L=C_R=-k$，全部重逢起点组成大圆 $q=\exp(kt)$。

在这套坐标中，$A$ 在两侧的无尺度生成向量均为 $(1,1,1)$。$B$ 的左右生成向量都保留第三分量 $1$，前两分量分别把 $(1,1)$ 旋转 $\delta_L,\delta_R$。其中 $h=1$ 对应 $\delta=\pi/2$，$h=2$ 对应 $\delta=\pi$。令 $x=e^{2it}$。把切向从 $q$ 右移到单位元，第三分量相消，剩下的平面复向量在同一个非零因子下是 $1-x$ 与 $e^{i\delta_L}-xe^{i\delta_R}$。把各指数之差写成正弦，可见两者非零时方向差模 $\pi$ 等于 $(\delta_L+\delta_R)/2$。因此只有 $(h_L,h_R)=(1,1)$ 给直角。其第二切向是第一切向的 $i$ 倍，速度相等。大圆上除 $q=\pm1$ 两个静止点外皆可。该类占 $24^2=576$ 个有序门对。

最后，两侧位数若都属于 $\{0,3\}$，两个门字在整个 $S^3$ 上给同一终端映射。写 $\ell,r$ 为 $A$ 的左右三符号向量，$R_q r=qrq^{-1}$。当两个位数相同时，$B$ 的切向与 $A$ 的切向共线。当一个为零、另一个为三时，两切向去掉同一尺度及可能的总符号，分别为 $\ell-R_qr$ 与 $\ell+R_qr$，由于两向量 $\ell,r$ 等长，它们正交。所有满足 $R_q r\ne\pm\ell$ 的起点都给真正的转向，且两轴速率相等恰当 $\ell\cdot R_qr=0$。该类占 $2\cdot8^2=128$ 个有序门对。

这样，全部 $64^2$ 对中恰有 $704$ 对容许某个非退化直角重逢起点。各个运动段在自身生成流下速率恒定，每个门字都各用两拍走 $A$ 与 $B$。因此选足够长的 $D$ 使速度均小于一时，两条路线在乘积度规 $-dt^2+d\ell^2$ 中累积相同的固有时，即使两轴速度彼此不同也成立。

在书库根目录运行 `python3 books/omega-unification/replay/native-four-tick-reunion.py`，可用 Python 标准库逐拍核对两条路线的球面节点、标架和 FRACTRAN 整数。程序对全部 4096 个有序门对计算左右相对因子，在每个有符号 Hurwitz 起点数出 96 对全空间重逢和 72 对等速大圆重逢；对固定起点 $q=(3+4k)/5$，再从两个终点直接求弦长八次矩并与相对因子算法对照。[复算源码](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/native-four-tick-reunion.py)
