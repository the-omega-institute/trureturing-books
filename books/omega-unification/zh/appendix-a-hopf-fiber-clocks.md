# G.8 霍普夫纤维的原生门计时

在霍普夫投影下，同一根纤维上的旋子共享一个基球读数。第三章的球面钟给出立体投影图上的长度密度 $c/(1+|z|^2)$。这里固定标准水平分布，再沿指定的旋子弧测量用时。[返回第三章的计时实验](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-fiber-clock-readouts)。

## 四门闭路量出两个尺度 {#ou-fiber-clock-circuits}

`ARGUED` 基球上的共同度量能确定三维旋子的全部计时吗？在单位四元数群上选取左不变且沿右 $U(1)$ 作用不变的 Berger 度量。在体坐标中设切向量为 $q(xi+yj+zk)$，其范数平方为 $b^2x^2+a^2(y^2+z^2)$，其中 $a,b>0$。霍普夫映射 $q\mapsto qi\bar q$ 的微分在 $j,k$ 方向放大为两倍，在 $i$ 方向为零。于是作黎曼下沉时基球的半径为 $a/2$，水平平面总是 $q\,\mathrm{span}(j,k)$。改变 $b$ 保持基球长度、水平提升以及闭路的几何相位相同，纤维圈长却为 $2\pi b$。前述基球密度的尺度为 $c=a$。此结论在所选齐性度量族内成立。

`CERT` 可用原生门字分别标定两个尺度。起点取 $1$，把相邻门输出之间的运动指定为短的轮圆大弧，以共同 Berger 速率 $v>0$ 遍历。这是补充的路径与速率标定。下面三串地址分别给出完整的带符号顶点轨迹：

$$
\begin{aligned}
(15,6,15,6)&:\quad 1\to j\to-1\to-j\to1,\\
(6,10,6,10)&:\quad 1\to i\to-1\to-i\to1,\\
(15,6,6,10)&:\quad 1\to j\to-1\to-i\to1 .
\end{aligned}
$$

每段的体角为 $\pi/2$。三圈的体轴依次为全 $j$、全 $i$、前两段 $j$ 后两段 $i$，用四元数精确相乘即可核对。总时间分别为 $2\pi a/v,\,2\pi b/v,\,\pi(a+b)/v$。前两圈的时间比（竖直除以水平）直接给出 $b/a$；第三圈的时间应为前两者的算术平均。第三圈的水平半程单独投影成基球上一条完整大圆，终点提升到 $-1$；剩余竖直半圈在相同基点上闭合提升。若实验还要求地址 $30030$ 作为变换保持所有路径的计时，它在 $1$ 处将纤维切向 $i$ 送到水平切向 $j$，从而强制 $b=a$。仅知道该地址的端点矩阵，还不能确定这个度量条件。

<a id="ou-fiber-quarter-turn-crossover"></a>[四分之一转角分配附近的小间隙极限](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-crossover)。

<a id="ou-fiber-quarter-turn-crossover-contact"></a>[二阶下的两个接触坐标](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-crossover-contact)。

<a id="ou-fiber-quarter-turn-crossover-optimum"></a>[从接触问题到两处接触的最优值](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-crossover-optimum)。

<a id="ou-fiber-quarter-turn-native-persistence"></a>[两条原生轴在有限间隙的等式延续](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-native-persistence)。

<a id="ou-fiber-quarter-turn-native-transition"></a>[两条原生轴的有限间隙分支交接曲线](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-native-transition)。

<a id="ou-fiber-quarter-turn-native-frame-optimum"></a>[平衡分支上平面标架的最优性](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-native-frame-optimum)。

## 一个门能测出多大的长度畸变？ {#ou-fiber-clock-distortion}

`ARGUED` 去掉纤维长度处处相同的假设，单门仍可检验三维计时是否轮圆。固定上述基球尺度 $a$ 和标准霍普夫水平分布，在每条纤维上用 $f(H(q))>0$ 代替竖直尺度 $b$，其中 $H(q)=qi\bar q$，$f$ 在基球上光滑。给定一个原生门 $F(q)=Lq\bar R$，其微分在体坐标中为 $u\mapsto Ru\bar R$。对全部 $64$ 个原生门，$Ri\bar R$ 均为 $\pm j$ 或 $\pm k$，故这个旋转把源竖直轴送到目标水平轴，也把一个源水平轴送到目标竖直轴。

在任一 $q$ 处，源纤维方向的长度倍率为 $a/f(H(q))$，送到目标纤维的水平方向倍率为 $f(H(F(q)))/a$，其余水平方向倍率为 $1$。设 $C_F$ 是所有分段光滑曲线 $\sigma$ 的最小双侧长度界，即 $C_F^{-1}\ell(\sigma)\le\ell(F\sigma)\le C_F\ell(\sigma)$。沿曲线积分给出上界。由于 $H$ 和 $H\circ F$ 都满射，取渐短的探测弧可以分别实现最大、最小纤维尺度对应的极限倍率，故 $C_F=\max\{(\max f)/a,\,a/(\min f)\}$。

单门在每个起点、每个切向方向的任意短探测弧上将时间保持到因子 $C$ 内，当且仅当全基球上 $a/C\le f\le Ca$。满足这一界时，全部原生门都满足相同的长度界。特别地，单门处处精确保长便给出 $f\equiv a$。上节的混合闭路可由竖直半圈的用时测出起点处的纤维尺度。全局判据还需改变起点与试探方向。

<a id="ou-fiber-native-all-frame-quarter-turn"></a>[四分之一转角实验室标架](appendix-a-native-frame-return-tests.md#ou-fiber-native-all-frame-quarter-turn) · <a id="ou-fiber-native-frame-cover-chart"></a>[约化空间](appendix-a-native-frame-return-tests.md#ou-fiber-native-frame-cover-chart) · <a id="ou-fiber-native-frame-cover-outer"></a>[外部区间见证](appendix-a-native-frame-return-tests.md#ou-fiber-native-frame-cover-outer) · <a id="ou-fiber-native-frame-cover-local"></a>[局部导数界](appendix-a-native-frame-return-tests.md#ou-fiber-native-frame-cover-local)

## 对径球冠何时满足精确的正弦距离律？ {#ou-fiber-antipodal-exact-box}

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-exact-box)

- <a id="ou-fiber-antipodal-sine-sharp"></a>[统一锐阈值](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-sine-sharp)
- <a id="ou-fiber-antipodal-midpoint-box"></a>[有限角隙的中点检验](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-midpoint-box)
- <a id="ou-fiber-antipodal-frame-comparison"></a>[轴向与体对角标架](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-frame-comparison)

## 收缩的三门闭路 {#ou-fiber-clock-shrinking}

`ARGUED` 能否只用极小闭路读出纤维计时尺度？从 $q_0=w+ri$ 出发，其中 $w=\sqrt{1-r^2}$，$0<r<1$，连续执行地址 $30030$ 三次。三个顶点依次为 $w+ri,w+rj,w+rk$，再回到起点。用处方中的短轮圆大弧连接，三段的体角相同，为 $\alpha=\arccos(1-r^2)$。每段体轴是 $\bar q_{\rm start}q_{\rm end}$ 虚部的单位向量。其竖直分量平方依次为 $u,h,u$，其中 $u=(1-r^2)/(2-r^2)$、$h=r^2/(2-r^2)$。

在齐性 Berger 钟中，把总用时 $T_3$ 除以一段水平弧的标称用时 $a\alpha/v$，便得

$$
\frac{vT_3}{a\alpha}
=2\sqrt{1+((b/a)^2-1)u}+\sqrt{1+((b/a)^2-1)h}
\ \longrightarrow\ 1+\sqrt{2(1+(b/a)^2)} .
$$

极限取 $r\downarrow0$。随 $b/a>0$ 严格递增的极限读数可反演出该比值。在纤维尺度连续变化的模型中，三段弧均收缩到 $q=1$，于是同一极限给出 $b=f(i)$ 处的值。由于归一化时除以 $\alpha$，使用有误差的绝对时钟来取得这个精确极限，需要计时误差为 $o(\alpha)$（时间单位固定）。这里的预设圆弧在非轮圆度量中可以作为规定的实验路径。

取 $r^2=1/2$ 则三段权重都为 $1/3$，而 $\alpha=\pi/3$。用前述水平半圈时间 $T_H=\pi a/v$ 对照，在齐性模型中单次闭路的精确反演为 $b/a=\sqrt{3(T_3/T_H)^2-2}$。这提供了无需趋向零半径的独立标定。

## 两条闭路测出纤维钟的梯度 {#ou-fiber-clock-gradient}

`ARGUED` 从同一条霍普夫纤维上取两个初态 $w\pm ri$。它们投到同一点 $i$，沿闭路行进时却从两侧采样基球。要测纤维钟在哪个方向变快，分别连续使用三次门 $30030$ 与三次门 $910$。前者把虚轴按 $i,j,k,i$ 排列，后者按 $i,k,-j,i$ 排列。沿用上面的短大圆路径、公共度量速率 $v$ 与水平尺度 $a$，记基球上的正纤维比为 $\kappa=f/a$，在极点的值为 $\kappa_0$。令 $B_m^\pm=vT_m^\pm/(a\alpha)$，$D_m=(B_m^+-B_m^-)/(2r)$。若 $\kappa$ 在极点附近为 $C^3$，则

$$
(D_{30030},D_{910})=
\frac{\kappa_0}{\sqrt{2(1+\kappa_0^2)}}
\bigl(\partial_j\kappa-\partial_k\kappa,\,\partial_j\kappa+\partial_k\kappa\bigr)_i+O(r^2).
$$

两次归一化读数的均值为 $1+\sqrt{2(1+\kappa_0^2)}+O(r^2)$。先由均值定标，再把两路差分相加、相减，即可测出两个独立方向的导数。

沿首尾两边，纤维方向的平方权都趋于 $1/2$，中间边的平方权为 $O(r^2)$。在正初态的缩小路径上写 $q=1+rV+O(r^2)$，则 $H(q)=i+2r(V\times i)+O(r^2)$。第一套闭路首尾两边的平均位移系数之和为 $j-k$，第二套为 $j+k$。换负初态使奇次项变号，归一化弧参量在有符号半径上光滑，故中心差分余项为 $O(r^2)$。若每次计时的绝对误差至多 $\eta$，在 $a/v$ 固定时，差分误差另有 $O(\eta/r^2)$。有限精度下缩小闭路有其代价。

## 两条校准横向探针的锐二阶亏量 {#ou-fiber-transverse-quadratic-loss}

在一般配置角下，自由选取两条横向探针会产生二阶分辨率亏量。原生探针在同一比较中可有一阶亏量。两者的接触点计算与随间隙改变标架的估计见[横向探针的完整计算](appendix-a-two-shape-tangent-clocks.md#ou-fiber-transverse-quadratic-loss-derivation)。

- <a id="ou-fiber-transverse-quadratic-contact"></a>[接触点的二阶问题](appendix-a-two-shape-tangent-clocks.md#ou-fiber-transverse-quadratic-contact-derivation)
- <a id="ou-fiber-transverse-quadratic-moving-frame"></a>[随间隙改变的实验室标架](appendix-a-two-shape-tangent-clocks.md#ou-fiber-transverse-quadratic-moving-frame-derivation)
- <a id="ou-fiber-transverse-quadratic-tilt"></a>[实验室正交补的最小化](appendix-a-two-shape-tangent-clocks.md#ou-fiber-transverse-quadratic-tilt-derivation)
- <a id="ou-fiber-transverse-native-mixtures"></a>[原生门字母表保留的分辨率](appendix-a-two-shape-tangent-clocks.md#ou-fiber-transverse-native-mixtures-derivation)

## 三套逐边计时能恢复什么？ {#ou-fiber-clock-local-metric}

三套闭路的逐边计时给出六个方向的读数，从中可恢复局部计时度量。[计算与条件性](appendix-a-two-shape-tangent-clocks.md#ou-three-circuit-metric-recovery)

## 两道门之间的相位误差会留下什么读数？ {#ou-fiber-intergate-phase-drift}

见[原生门间相位与有限目录读数](appendix-g-native-phase-readouts.md#ou-fiber-intergate-phase-drift-details)。

### 完整方向和完整旋子能分开同一组高度吗？ {#ou-fiber-intergate-full-reports}

见[原生门间相位与有限目录读数](appendix-g-native-phase-readouts.md#ou-fiber-intergate-full-reports-details)。

### 哪些门间边界可以重置相位？ {#ou-fiber-intergate-checkpoints}

见[原生门间相位与有限目录读数](appendix-g-native-phase-readouts.md#ou-fiber-intergate-checkpoints-details)。

- <a id="ou-fiber-quarter-turn-threshold"></a> [两个四分之一转角分配的精确有限间隙临界点](appendix-a-native-frame-return-tests.md#frame-test-quarter-turn-threshold)
- <a id="ou-fiber-quarter-turn-reduction"></a> [约化平面盒距](appendix-a-native-frame-return-tests.md#frame-test-quarter-turn-reduction)
- <a id="ou-fiber-quarter-turn-loss"></a> [测地线上界何时开始失效](appendix-a-native-frame-return-tests.md#frame-test-quarter-turn-loss)

当 $\alpha=t=\pi/4$ 时，第一球只有恒等，$\beta=1/2$、$h=0$、$m=1$。于是平衡根满足 $2a_+=1/2-a_+^2$，代入得对准标架的精确盒距为 $(2+\sqrt2)(\sqrt3-1)/2$。在 $t$ 从 $\pi/4$ 下降时，第二球包含这个角隙的最优见证，第一球仍含恒等，故该数值也是同一标架上的上界。[单点端点的另一种计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298479126)

## 用两根原生参考射线标定固定时滞读出 {#ou-fiber-clock-affine-references}

推导与校准界见[用两根原生参考射线标定固定时滞读出](appendix-a-native-frame-return-tests.md#ou-fixed-lag-two-ray-calibration).

### 参考射线有误差时的高度区间 {#ou-fiber-reference-errors}

推导与校准界见[参考射线有误差时的高度区间](appendix-a-native-frame-return-tests.md#ou-fixed-lag-reference-errors).

### 两根参考射线共同转动时 {#ou-fiber-common-reference-rotation}

推导与校准界见[两根参考射线共同转动时](appendix-a-native-frame-return-tests.md#ou-fixed-lag-common-rotation).

[读取两坐标时的分辨率](appendix-g-spherical-cap-box-distance.md#ou-fiber-cap-tangency-box)

## 换一条水平联络，哪些纤维计时仍然可见？ {#ou-fiber-clock-connection-alias}

`CERT` 从 $x=(-109,25,63,-13)/\sqrt{16644}$ 出发，用门 $30030,14$ 得到 $y,z$，门 $910$ 则从 $x$ 直接到 $z$。在短轮圆大圆上三边组成精确直角，另作三个共轭初态的镜像实验。[整数直角的计算](appendix-a-rational-orthogonal-gates.md)。在 $H(x)$ 处，首边与直达边的未归一化水平体切向坐标分别为 $(5548,-9728)$ 和 $(5256,-8436)$，行列式为 $4327440$。其余四条投影弧均不经过 $H(x)$，因为各自端点的实张成平面与 $\operatorname{span}_{\mathbb R}(x,xi)$ 的交只有零。因此可在 $H(x)$ 附近选基球坐标 $(s,t)$，让这两条投影弧分别沿坐标轴并用原来的轮圆弧长作参数。

`ARGUED` 固定基球度量 $g_B$，取标准联络 $\alpha_0=\langle dq,qi\rangle$，初始纤维半径为一。允许总空间度量取 $H^*g_B+\ell^2(\alpha_0+H^*d\chi)^2$。取光滑截断 $\eta$，在 $[-1/4,1/4]$ 为一，在 $[-1/2,1/2]$ 外为零。取足够小的 $R>0$ 使坐标方块避开其余四边。置 $f(s)=s^2\eta(s/R)/R$，$\ell^{-1}=1+c f'(s)\eta(t/R)$，$\chi=c p f(s)\eta(t/R)$。这里 $c>0$ 足够小以使 $\ell>0$，$p$ 为首边单位切向的恒定 $\alpha_0$ 读数。方块外延拓为原度量。沿首边，$\ell(\alpha_0+d\chi)$ 对提升切向的取值恰为 $p$，沿直达边两种扰动的切向贡献都为零。故六条规定弧的逐点速率均相同。联络之差为恰当微分，所有闭路的霍普夫相位相同，$\chi$ 又在各个制备端点消失。

在初始基点，原来 $d\ell=0$，新的 $d\ell=-2c\,ds/R$。这一差异有独立读数：在 $(R/8,0)$ 走完一整圈纤维，周长与初始纤维周长之比从一变为 $1/(1+c/4)$。因此这组有限的直角及镜像路径，即使记录全程速率与闭路相位，仍容许不同的纤维长度梯度。直接改变基点测量纤维周长可以区分它们。

## 原生词与半拍词的六个精确算术状态 {#ou-fiber-six-state-native-continuation}

`ARGUED` 在 64 个双侧原生门之外，加入有理半拍连接门 $1+i,1+j$ 的左乘、右乘及其有理逆。对非零有理四元数 $q$，令 $N(q)=q\cdot q$，两个层由 $s=v_2(N(q))\bmod2$ 编号。用二的幂缩放代表使其模平方阶恰为 $s$。剩余的奇清分母 $D$ 与余类无关，可取使以下坐标为整数的任意正奇数。在层零写 $2Dq=B(X)$，在层一写 $2Dq=(1+i)B(X)$，其中

$$
B(a,b,c,d)=(2a+d,2b+d,2c+d,d),\qquad X=(a,b,c,d)\in\mathbb Z^4.
$$

为证此坐标图，将归一化四元数写为整分子除以 $2^jD$，分子至少一项奇。由平方模八，分子分别有一、二、三、四个奇坐标时，模平方的二阶依次为 $0,1,0,2$。故层零为一个奇分母上的奇模整数，或奇分母上的四个严格半整数坐标。层一恰为奇分母上的两个奇整数坐标。后一情形将整数分子乘 $1+i$ 的共轭，在倍增坐标图中四坐标同奇偶。上述 $B$ 正是两情形的同奇偶整数坐标图，其逆取 $d=B_z$ 以及三个偶差 $(B_l-d)/2$。

$B(X)/2$ 的模平方为 $a^2+b^2+c^2+d(a+b+c)+d^2$。模二为 $r+rd+d$，其中 $r=a+b+c\pmod2$。其为奇数当且仅当 $(r,d\bmod2)\ne(0,0)$。将三种可能 $(1,0),(0,1),(1,1)$ 依次标记为 $k=0,1,2$。奇缩放保持这些余数，故 $(s,k)$ 为有理射线的内在数据。等价地，它记录去除层一因子 $1+i$ 后的整数或两种严格半整数 Hurwitz 余类。

对于原生门 $q\mapsto a q\bar b$，令 $A,B\in\{1,-1\}\subset\mathbb Z/3$ 分别为其倍增三爻旋子 $(1,\pm1,\pm1,\pm1)$ 的三个符号之积。精确续接律为

| 门 | 由 $(s,k)$ 出发的输出 |
|:--|:--|
| 原生 $(a,b)$ | $(s,k+(-1)^s A-B)$ |
| 左乘 $1+i$ | $(1-s,k)$ |
| 左乘 $1+j$ | $(1-s,k+(-1)^s)$ |
| 右乘 $1+i$ | $(1-s,-k)$ |
| 右乘 $1+j$ | $(1-s,1-k)$ |

第二坐标皆模三，逆门采用逆排列。归一化连接因子恰在源层为一时除以二。逆连接门的字面实现另有本身的分母二，实际执行须另行保留。

`CERT` 任意输入律有有限整数证书。定义 $Q_0(X)=B(X),Q_1(X)=(1+i)B(X)$。原生门的分子矩阵 $M$ 为 $Y\mapsto(2a)Y\overline{2b}$，清分母 $E=4$。连接门为指定的整数左或右乘，$E=2^s$。对每个门及源层，把每个坐标基向量 $e_l$ 的整数输出除入目标坐标图并验证 $M Q_s(e_l)=E Q_{s'}(v_l)$。四个解码列向量定义整数线性图 $C$，因线性分配得任意整数 $X$ 的恒等式。余数 $(a+b+c,d)\bmod2$ 的核由 $e_0+e_1,e_0+e_2$ 及所有整数向量的两倍生成。测试两个生成元及三个余类代表 $(1,0,0,0),(0,0,0,1),(-1,0,0,1)$ 即证任意 $X$ 的输出律。对全部 64 原生地址及八个正逆连接门，遍历两层，精确复算给出 576 个列恒等式、288 个核检查及 432 个代表检查，均为有限清分母整数等式及余数比较。随后由对字母归纳得到任意词定理。

更明确地，令 $P$ 为始于 $Q_s(X)$、含 $n$ 个原生门和 $m$ 个任一方向连接门的某前缀未约分整数输出。置 $s'=(s+m)\bmod2,e=\lfloor(s+m)/2\rfloor$。反复坐标图恒等式给出 $P=4^n2^e Q_{s'}(X')$。层零取 $T=P$，层一取 $T=\overline{(1+i)}P$，并置 $L=4^n2^{e+s'}$。于是 $T=L B(X')$。若 $k'=0$，全部坐标模 $2L$ 为零。若 $k'=1,2$，全部坐标模 $2L$ 为 $L$，且四坐标和模 $4L$ 分别为零或 $2L$。由此无需实数归一化即可恢复每一前缀的精确余类。

六状态是预测全部原生续接下归一化余类测试 $k=0$ 的最小数目。按 $(0,0),(0,1),(0,2),(1,0),(1,1),(1,2)$ 次序，六代表的整数输入 $Q_s(R_k)$ 为 $(2,0,0,0),(1,1,1,1),(-1,1,1,1),(2,2,0,0),(0,2,0,2),(-2,0,0,2)$。依次测试各单地址 $(2,1,14,7)$ 后，四比特签名为 $0110,1000,0001,1001,0100,0010$，两两不同。故任何更小确定性商均无法预测全部测试。特别地，地址 1 与 30030 在层零移位相同，在层一不同。在输入 $1$ 上先左乘 $1+i$ 再施这两个原生门，输出分别为 $1+k$ 与 $1+j$，后续原生余类测试能够区分。

两层上的四种原生移位对为 $(0,\pm1),(\pm1,0)$，各由十六个地址给出。故原生词生成两层独立的 $C_3$ 平移。左 $1+i$ 连接交换两层，左扩展排列群阶为 18，同构于 $S_3\times C_3$。右 $1+i$ 连接交换两层并取余类负号。两交换对合在独立平移坐标 $(A,B)$ 上分别翻转符号，给出阶 36 的 $S_3\times S_3$，这是对应 $S_4\times S_4$ 射影连接动作的精确算术商（核为两个 Klein 四元群）。加入半拍菱形 Householder 得到保持或交换两个三元素集的 72 阶群。这些动作使用指定归一化射影余类。

**字面整数前缀还读取尺度。** 对固定非零有理提升值保留 $h=v_2(N(q))$ 本身。正连接门将 $h$ 加一、逆连接门减一，原生门保持之。坐标均属二进有理数的性质在这些可逆二进矩阵下保持。若某一坐标约分后有奇分母，则每一字面整数门禁失败。对二进输入，由上述整数模平方图可知端点为整数当且仅当 $h>0$ 或 $h=0,k=0$。对包含初始值的每个前缀使用此判据即可确定字面全前缀执行。在正逆连接门下，阶与 $k$ 对任意端点续接均必要：用若干 $1+i$ 连接门或逆门将两个同阶状态调至阶零（保持 $k$），再用原生移位将恰一个余类送至零。若阶不同，将较高阶调至零，较低阶变为负。故有限射影商与字面积分性由精确可计算尺度计数连接。连续四个左 $1+i$ 连接门为 $-4I$，其射线动作恒等。对输入 $1$ 在此词后追加逆连接门得 $-2+2i$，而在空词后追加则得 $(1-i)/2$，仅前者通过整数门禁。当实际整数前缀属于物理执行的一部分时，64 门词代数保留额外算术数据。

## 用原生门串实现连续纤维相位 {#ou-fiber-phase-native-word-readouts}

一个固定纤维相位能把两条完整提升路线拉近多少？`MODEL / ARGUED` 在单位基球上，让直达短弧 $PQ$ 与经直角拐点 $O$ 的折行路 $POQ$ 从同一旋子出发作水平提升。设 $a=|PO|$、$b=|OQ|$ 均在 $(0,\pi/2)$ 内，$d=\arccos(\cos a\cos b)$，拐点到底弧的球面高为 $h=\arctan((\cot^2a+\cot^2b)^{-1/2})$。在单位四元数球面的标准距离下，允许两条提升路线按序重新校时，所得弗雷歇距离与像集的豪斯多夫距离均为 $h_3=\arcsin(\sin(a/2)\sin b/\sin d)$。把拐点投到直达大圆面的垂足，按序配对两段提升，其余位置与直达大圆的距离都不超过拐点的距离。固定共同起点时，先走哪一条腿会影响这个值。

若直达路的整条提升可以额外右乘同一相位 $e^{i\psi}$，最小距离降为 $h/2$。霍普夫投影至单位基球至多将距离放大两倍，而把直达路在基底垂足上的提升调至最靠近拐点，就达到下界。[两条水平提升与相位校准](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299845774)

要求一条原生门词在所有输入上逐点保持霍普夫读数时，左因子必须是中心元，右因子必须与 $i$ 交换。在二元四面体群里，可能的右因子恰为 $1,-1,i,-i$。因此可用的相对相位仅是 $\pi/2$ 的整数倍。对上述锐角范围，任何非平凡相位在共同起点造成的距离至少为 $\pi/2>h_3$，最优的原生调整就是恒等。若换用可调相位仪，$a=p\epsilon,b=q\epsilon$ 时，自由连续校准比共同起点少付的距离为 $p^5q\,\epsilon^3/[16(p^2+q^2)^{3/2}]+O(\epsilon^5)$。[原生门的全基球约束与可调相位的精度](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299950315)

`MODEL` 对于 $0\le a\le\pi/2$，$64$ 个原生门能以多大精度实现连续纤维相位 $T_a(q)=q(\cos a+i\sin a)$？允许任意长的门串，用带符号旋子上的实算子范数衡量误差。最佳单一门串的误差为 $2\sin(\min(a,\pi/2-a)/2)$。输入 $1$ 时，每串门输出一个赫尔维茨单位元。这 $24$ 个单位元分为 $8$ 个带符号的坐标单位元 $\{\pm1,\pm i,\pm j,\pm k\}$ 和 $16$ 个半整单位元 $(\pm1\pm i\pm j\pm k)/2$，后式的四个符号独立选取。全部 $24$ 个可能输出与 $\cos a+i\sin a$ 的内积至多为 $\max(\cos a,\sin a)$。当 $0\le a\le\pi/4$ 时，恒等变换使误差最小。当 $\pi/4\le a\le\pi/2$ 时，右乘 $i$ 使误差最小。在 $a=\pi/4$ 处，两者在每个单位旋子上的误差都是 $2\sin(\pi/8)$。依次施加门 $1$ 和 $330$ 即实现右乘 $i$。

如果探测器对随机抽取门串所得的带符号输出向量求平均，最小的算子误差为 $(\cos a+\sin a-1)/\sqrt2$。输入 $1$ 的每个赫尔维茨输出 $(w,x,y,z)$ 都满足 $w+x\le1$。将目标垂直投影到 $w+x=1$ 上，投影落在连接 $1$ 与 $i$ 的边内。混合相应的两种右乘，在每个单位输入上均可实现这一投影对应的误差。探测器若再用平均向量的模作归一化，便可对每个输入精确复现目标方向。让两串门的概率分别正比于 $\cos a$ 和 $\sin a$ 即可。此时保留的模为 $1/(\cos a+\sin a)$，这是输入 $1$ 时要求平均向量沿目标方向所能保留的最大值。同时记录这个模，即可分辨方向一致与逐个旋子上作用相同。

### 原生门串在霍普夫观测下的相位逼近 {#ou-fiber-phase-hopf-direction-errors}

上文的单串与随机模拟读出带符号旋子。这里仍以右乘 $T_a$ 为目标，改为逐条读取霍普夫方向。输入在 $24$ 个赫尔维茨旋子上均匀分布，门串独立于输入抽取。

下文的数值例采用[第 14 章的四中心制备](ch14-624-channels-and-memory-rank.md)。短时误差用到这套制备的[实部尖点](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)和[带符号斜率](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-paired-ordinate-sine-derivative)。

`MODEL` 逐条记录读取霍普夫方向再求平均，可以进一步检验原生门串对连续纤维相位的模拟。以相等频率制备全部 $24$ 个赫尔维茨输入旋子 $q$，独立于输入随机抽取原生门串 $W$。写 $h_n(q)=qn\bar q$，读取两项相关量，

$$
I=\mathbb E[h_i(Wq)\cdot h_i(q)],\qquad C=\mathbb E[h_j(Wq)\cdot h_k(q)] .
$$

第一项测量原纤维轴保留了多少，第二项测量带符号的横向旋转。对任意长度的原生门串作任意概率混合，可取得的读数对恰好为 $|I|+|C|\le1$。

`ARGUED` 固定 $Wq=u q\bar v$。在赫尔维茨输入上平均，使输入标架中的左旋转 $R_u$ 平均为 $(\operatorname{tr}R_u)I_3/3$。右因子对三个坐标轴作带符号的循环置换。若 $R_{\bar v}$ 把 $j$ 送到 $\pm k$，它便将 $i$ 送离 $i$ 轴，故对每个门串至多一项相关量非零。纯右作用能取到 $(1,0),(-1,0),(0,1),(0,-1)$，再作概率混合即得整个区域。精确纤维相位 $q\mapsto qe^{ia}$ 的读数为 $(1,\sin(2a))$。原生概率混合对这两项相关量所能达到的最小最大绝对误差为 $|\sin(2a)|/2$。当 $0<a<\pi/2$，这个误差严格为正，而前一实验中归一化的带符号旋子平均已经能精确复现目标方向。

`MODEL` 共享带符号纵标的时钟在每条记录上把 $q$ 送到 $qe^{i\gamma t/2}$。对每个单位输入 $q$ 和每个单位分析轴 $n$ 分别测量平均霍普夫方向。在输入旋转 $R_q$ 的标架中，对 $n$ 的平均作用固定 $i$，并将横向平面视作复直线乘以 $F(t)=A+iB$。模拟器可独立于 $q,n$ 随机抽取任意原生门串。以全部 $q,n$ 上两个平均向量的最大欧氏距离衡量误差。若 $|A|\le1-2|B|/3$，可实现的最小误差恰为 $2|B|/3$。

`ARGUED` 为得下界，在输入标架内对 $24$ 个赫尔维茨输入的响应取平均。以 $I$ 记轴向矩阵元，以 $S$ 记横向两项相对的非对角元之差的一半，选取符号使目标给出 $S=B$。固定门串给出一个四面体旋转乘以其左旋转的归一化迹。将 $j$ 送到 $\pm k$ 或将 $k$ 送到 $\pm j$ 的右作用，其轴向元为零，这两个非对角元至多一个非零。因此每种混合都有 $|S|\le(1-I)/2$。误差至多为 $\epsilon$ 要求 $I\ge1-\epsilon$ 且 $|S-B|\le\epsilon$。反过来，把权重 $2|B|/3$ 分给横向反对称分量与 $B$ 同号且绝对值为 $1/2$ 的四个纯右作用，让它们等概率出现。其平均的轴向元和对角元均为零，横向保留了这一带符号的反对称分量。用剩余权重混合恒等变换和右乘 $i$，即可把横向实部调到 $A$。这一制备在整个球面上都达到下界。若 $B=0$，只需最后两种门串。

`CERT` 在 $t=1/7000$ 与宽度 $10^{-5}$ 下，四中心完整泊松制备满足上述实部条件，最佳一致误差介于 $0.6664115762$ 与 $0.6664115771$。区间计算保留每个分量的中心原子，再用剩余总质量界定其他全部带符号纵标的贡献。关于原生门串的下界与 $A,B$ 条件适用于具有该均值的任意相位分布。

`ARGUED` 对**任意**复平均相位 $A+iB$，同一模拟器都有一个精确的优化公式。令 $u=1-|A|$、$b=|B|$，记 $x_+=\max(x,0)$。其最佳一致误差为

$$
\min_{0\le f\le\min(1,2b)}\max\left\{ f,\ \sqrt{(f-u)_+^2+(b-f/2)^2}\right\}.
$$

求下界时，先在赫尔维茨输入标架中平均，再对所得矩阵取绕 $i$ 轴的四分之一转共轭平均。这些平均保持目标且不会增大算子误差。以 $I$ 记所得轴向元，以 $C+iS$ 记横向分块。每个原生门串都满足 $I+2|S|\le1$ 及 $|C|+2|S|\le1$。取 $f=2|S|$ 即得上述下界，超过 $2b$ 的设置可将其降至 $2b$ 而改善或保持结果。用前文的混合取 $I=1-f$，让横向反对称分量与目标同号，并取容许范围内最接近目标的实部，即可实现每个试探值。

对固定的非零纵标 $\gamma$，$F(t)=e^{i\gamma t}$ 满足 $u/b\to0$，最佳误差渐近于 $2|\gamma t|/\sqrt5$。在该极限下，横向距离在 $f=(4u+2b)/5$ 处最小，该处的横向误差仍超过轴向误差。四中心完整带符号时钟的 $u$ 为 $|t|\log(1/|t|)$ 阶，$b\sim|I'(0)t|$，其中 $I(t)=\Im F(t)$。因此，对充分小的非零 $t$，它的最优误差恰为 $2|\Im F(t)|/3$。每对远处正负零点的权重之差是 $O(|\gamma|^{-3})$，从而带符号斜率有限。原生门模拟误差的变化取决于谱分布的平均相位如何趋于实点 $1$。

`ARGUED` 上述输入标架平均至少需要多少种不同的原生制备？旋子整体变号不改变其旋转，因此将 $24$ 个赫尔维茨单位元中的对跖点合并为 $12$ 条射线。若对每个实矩阵 $M$ 都要求 $R_q^T M R_q$ 的平均为 $(\operatorname{tr} M)I_3/3$，则**十二条射线的权重必须全部等于 $1/12$**。每条射线在坐标上施加三种循环置换之一，并附上四种乘积为 $1$ 的符号模式之一。以对角矩阵单位测试，得到每种置换的总权重为 $1/3$。对于一个非对角矩阵单位，各置换分别向不同的矩阵元贡献数值，符号则是两个符号的乘积，等于第三个符号。故每种置换内的三个带符号权重和都必须为零。把它们连同总权重一起反演，得到该置换内的四项等概率。

这项标定还给出锐利的有限误差界。若所有矩阵单位测试的每个矩阵元都准确到 $\eta$，则每条射线的概率与 $1/12$ 之差至多为 $\eta$。这是因为每个概率等于该置换的总权重与三个带相应符号的权重和相加后除以四，四项的误差各不超过 $\eta$。因此，遗漏一条射线必使某个受测矩阵元出现至少 $1/12$ 的误差。在同组其余三条射线上保留原权重，把缺失质量均分给另外两组的八条射线，正好达到这个界。此处的最少制备数针对用同一分布标定整个共轭平均的要求。

<a id="ou-native-hurwitz-triple-distance"></a>

**三次重用同一旋子时，偏离最近原生方向能保证多大的告警概率？** `MODEL` 令 $\mathcal H$ 为十二条赫尔维茨射线，代表元取四个坐标单位向量及八个 $(1,\pm1,\pm1,\pm1)/2$。在标定好的标架内，用同一未知单位旋子 $q$ 制备三个独立的归一化 Choi 态。把 $q^{\otimes3}$ 投到 $\{h^{\otimes3}:h\in\mathcal H\}$ 的张成空间的正交补，告警概率为 $F(q)=5\sum_i q_i^4-4\sum_i q_i^6-1$。到最近原生射线的重叠亏损记为 $d(q)=1-\max_{h\in\mathcal H}|q\cdot h|^2$。

`ARGUED / CERT` 全部单位旋子都满足 **$F(q)\ge(5/6)d(q)$**。系数不能提高。在 $(2,1,1,0)/\sqrt6$ 处，$F=5/18$、$d=1/3$。此向量各坐标独立变号、任意置换所得的方向，给出全部非原生取等情形。特别地，若已知 $d(q)\ge\delta$，在 $N$ 个独立的三次重用实验中始终未告警的概率至多为 $(1-5\delta/6)^N$。

可用如下有限整数计算复核这个全局界。将绝对坐标递减排列，写成 $q=x/\sqrt S$，其中 $x_0\ge x_1\ge x_2\ge x_3\ge0$、$S=\sum_i x_i^2$。最近射线的绝对重叠为 $M/(2\sqrt S)$，其中 $M=\max(2x_0,\sum_i x_i)$。把下式看成四个非负变量 $\lambda_j$ 的多项式：
$$
24S^3(F-5d/6)=120S\sum_i x_i^4-96\sum_i x_i^6-44S^3+5M^2S^2,\qquad x=\sum_{j=1}^4\lambda_j v_j.
$$
取生成向量 $A=(1,0,0,0)$、$B=(1,1,0,0)$、$C=(2,1,1,0)$、$D=(3,1,1,1)$、$E=(1,1,1,0)$、$G=(1,1,1,1)$。在截面 $x_0=1$ 上，排序区域是四面体 $ABEG$。平面 $\sum_{i>0}x_i=1$ 经过 $B$，在 $AE,AG$ 上分别切出射线 $C,D$。平面的另一侧为以 $B$ 为顶点、底面为 $CEGD$ 的四棱锥，以 $CG$ 切底得到后两行。

| 有序生成向量与 $M$ | 正系数个数（共 84 个） | 最小正系数 | 四个纯六次系数 | 六个 $\lambda_i^3\lambda_j^3$（$i<j$）的最小系数 |
|---|---:|---:|---|---:|
| $A,B,C,D$，$2x_0$ | 78 | 16 | $0,16,0,576$ | 112 |
| $B,C,E,G$，$\sum_i x_i$ | 78 | 9 | $16,0,9,0$ | 448 |
| $B,C,D,G$，$\sum_i x_i$ | 78 | 16 | $16,0,576,0$ | 896 |

逐行按所列向量形成四个线性式 $x_i=\sum_j(v_j)_i\lambda_j$，代入上式，收集所有 $\lambda_1^{k_1}\cdots\lambda_4^{k_4}$、$\sum k_j=6$ 的系数即可再生表格。每行另外六个系数均为零。任意两个 $\lambda_j$ 同为正时，混合三次乘三次项严格为正；只剩一个正坐标时，纯六次项仅在 $A,C,G$ 上消失。其中 $A,G$ 属于原生射线，$C$ 给出上面的非原生取等方向。

### 实旋子射线上的标定 {#ou-fiber-real-spinor-ray-calibration}

[实旋子射线的三轴标定与复算](appendix-a-native-frame-return-tests.md#ou-return-real-spinor-ray-calibration)。

### 增设有理右旋子后的纤维覆盖 {#ou-fiber-rational-right-rotor}

`MODEL` 上面的四个相位限定了逐点保持霍普夫读数的原生门词。设想另给制备装置两个生成元，分别右乘 $c=(3+4i)/5$ 和 $c^{-1}=(3-4i)/5$。这里的步数只计这两个新增操作，64 个原生地址仍由前面的门词规则描述。

`ARGUED` 写 $h_i(q)=qi\bar q$。因 $c\bar c=1$ 且 $ci=ic$，有 $h_i(qc)=qci\bar c\bar q=h_i(q)$。逆元也如此，故由这两个新增操作组成的词在每个前缀都保留读数。写 $q=z_1+jz_2$，$z_1,z_2\in\mathbb{C}_i$，右乘 $c$ 就是给两个复分量同时乘 $c$。令 $\theta=\arctan(4/3)$ 为弧度角，$\xi=\theta/(2\pi)$ 为以整周计的转角。若 $\xi$ 有理，$c$ 就是单位根，$c+c^{-1}=6/5$ 便是有理代数整数，必为整数，矛盾。

取 $\xi$ 的相邻连分数收敛分数 $p/n$、$p'/m$，$n>m>0$。误差 $e=n\xi-p$、$e'=m\xi-p'$ 异号，行列式恒等式给出 $n|e'|+m|e|=1$。在 $0,\ldots,n-1$ 中按 $j\mapsto j+\operatorname{sgn}(e')m\bmod n$ 行进。因 $n,m$ 互素，恰好走遍这 $n$ 个索引。相位 $j\xi\bmod 1$ 每次向前走 $|e'|$，索引回绕时多走 $|e|$。恰有 $m$ 次回绕，步长之和为一整周，所以这就是圆周顺序，最大间隙为 $|e'|+|e|$ 周。

令 $F_N=\{c^j:|j|\le N\}$。取 $N=\lfloor n/2\rfloor$，平移上述索引便可把这 $n$ 点纳入 $F_N$。每个间隙的中点离两侧相位最远。取最大间隙的一半并换算成弧度，覆盖半径满足

$$
\delta_N\le\pi(|e'|+|e|)<2\pi/n.
$$

末一界用了 $|e'|<1/n$ 和 $|e|<1/n$。收敛分母无界，故对任意单位旋子 $q$，整数次幂轨道 $\{qc^j:j\in\mathbb{Z}\}$ 在 $qU(1)_i$ 上稠密。用 $\theta$ 等于八分之一周加 $\arctan(1/7)$，以反正切交错级数和 Machin 恒等式夹出 $0.14758361765043327417<\xi<0.14758361765043327418$。该区间给出相邻收敛分数 $2043/13843$、$6526/44219$，代入半间隙公式得到 $N=22109$ 时 $\delta_N<9.504\times10^{-5}$ 弧度。

### 配对高斯核的误差与奇模符号 {#ou-fiber-rational-rotor-paired-gaussian}

`MODEL` 在十九站零移位的共同标架端点高斯模型中，固定一个由制备端外部给定的复增益 $K$，写 $s=|K|$、$D>s$、$x,y\in\mathbb{C}^2$ 和 $v=x^*y$。左、右端分别转过 $\alpha,\beta$ 时，$v$ 乘上 $e^{i(\beta-\alpha)}$，旋转核为

$$
\exp[-D(\|x\|^2+\|y\|^2)+2\Re(Kve^{i(\beta-\alpha)})].
$$

以均匀角概率为基准，泊松密度为 $P_z(\gamma)=(1-|z|^2)/|e^{i\gamma}-z|^2$。取 $M=32>s$，令 $a=\bar K/M$，$b=\sqrt{s/M}(1+\bar K/s)/2$，在 $s=0$ 时置 $b=0$。右端角密度为 $(P_a(2\gamma)+P_b(\gamma))/2$，左端把同一公式用于 $\bar K$。给定 $K$ 后独立抽取两角。将原核与在同一标架交换端点后的核等权平均。固定 $x,y$ 写交换项时，把 $(K,\alpha,\beta)$ 换成 $(\bar K,\beta,\alpha)$。记连续配对核为 $G$，两角各自先舍入到 $F_N$ 最近相位时记为 $G_N$。并列最近点在两端各自等概率选取，使舍入律与角度取反相容。

`ARGUED` 在同一对原始角上比较两核，相对角的圆周距离至多 $2\delta_N$。指数由 $D>s$ 和 $2|v|\le\|x\|^2+\|y\|^2$ 保证非正，故旋转核对相对角的导数绝对值至多 $2s|v|$。对抽取及交换取平均可得

$$
\sup_{\|x\|,\|y\|\le L}|G_N(x,y)-G(x,y)|\le 4sL^2\delta_N .
$$

十九站模型的增益界 $s<26.286$ 给出 $L=1$、$N=22109$ 时的核误差小于 $0.01$。若把配对核对单位质量的正背景测度积分，此匀界仍成立。对支撑于单位球、按勒贝格测度积分的反射测试 $f$，把核误差乘以 $\|f\|_1^2$ 即得二次型误差。实四维单位球的体积小于 $5$，故误差小于 $0.05\|f\|_2^2$（$f\ne0$）。

`MODEL` 也可按弧长权重在相邻两个轨道相位之间随机取整。对间隙内的输入角 $\gamma$，取相邻端点的实数提升 $\ell<\gamma<r$，跨过切口时将端点平移一整周。令 $a_\gamma=\gamma-\ell$、$b_\gamma=r-\gamma$，以概率 $b_\gamma/(a_\gamma+b_\gamma)$ 取 $\ell$，以概率 $a_\gamma/(a_\gamma+b_\gamma)$ 取 $r$，再将输出按整周取模。网格点确定取自身。给定原始两角，两端独立取整，所得配对核记为 $G_N^{\mathrm{cen}}$。数值界采用十九站精度证书给出的 $D-s>0.6723$。对消去变量极小化全精度二次型，将全精度的特征值下界传给端点 Schur 补，因为全向量的范数不小于端点向量的范数。端点 Schur 补的最小特征值为 $D-s$。

`ARGUED` 在同一提升上，带符号误差 $E_\gamma$ 取值 $-a_\gamma,b_\gamma$，条件均值为零，条件方差为 $V_\gamma=a_\gamma b_\gamma\le\delta_N^2$，因为间隙长度至多为 $2\delta_N$。网格点处 $V_\gamma=0$。因两端条件独立，相对角误差 $E=E_\beta-E_\alpha$ 的条件均值为零，方差满足

$$
\operatorname{Var}(E\mid\alpha,\beta)=V_\alpha+V_\beta\le 2\delta_N^2.
$$

对实值 $2\pi$ 周期的 $C^2$ 相对角函数 $g$ 用泰勒公式，线性项的条件期望为零。条件平均误差的绝对值至多为 $\tfrac12(V_\alpha+V_\beta)\|g''\|_\infty\le\delta_N^2\|g''\|_\infty$。

令 $A=\|x\|^2+\|y\|^2$、$d=2s|v|$。两种取向下的旋转核都可经移相或反向写成 $F(t)=e^{-DA+d\cos t}$。取 $w=d(1-\cos t)$，直接求导得

$$
F''(t)=d e^{-DA+d-w}\bigl[w+(w-1)\cos t\bigr].
$$

当 $0\le w\le1$ 时，方括号在 $[2w-1,1]$ 内，故其绝对值至多为 $1\le e^w$。当 $w\ge1$ 时，它在 $[1,2w-1]$ 内，且 $2w-1\le1+w+w^2/2\le e^w$。故 $\|F''\|_\infty=d e^{-DA+d}$，等号在 $t=0$ 取得。再用 $d\le sA$，对角度及两种取向取平均，得到

$$
\begin{aligned}
|G_N^{\mathrm{cen}}(x,y)-G(x,y)|&\le \delta_N^2 d e^{-DA+d}\\
&\le \delta_N^2 s A e^{-(D-s)A}.
\end{aligned}
$$

在 $\|x\|,\|y\|\le L$ 上，末式在 $A_*=\min\{2L^2,1/(D-s)\}$ 处取最大值，且同时受 $2sL^2\delta_N^2$ 与 $s\delta_N^2/[\mathrm{e}(D-s)]$ 控制。将 $s<26.286$、$D-s>0.6723$ 和 $\delta_N<9.504\times10^{-5}$ 代入后一界，得到单位球上的核误差小于 $1.300\times10^{-7}$（$N=22109$）。区间消元采用固定的十九站矩阵，在每个时钟的 32 个等距节点检验精度下界，再用钟相位移动的算子范数外推到全相位环面。[十九站矩阵](https://github.com/the-omega-institute/trureturing-experiments/blob/d5403d62c7ad07fc0bf1b984099403b6155a2730/experiments/ch39-omega-research/replay/ch39-arc-relative-determinant.py)

`ARGUED` 连续配对核在此制备下给出非负二次型。记右端角矩为 $\mu_k=\mathbb E e^{ik\beta}$。左右律互为角度取反，独立抽取使相对角矩等于 $\mu_k^2$。当 $s>0$ 时，令 $t=(1+\Re K/s)/2$，则 $b^2=at$。展开泊松密度的几何级数，得 $\mu_{2j}=a^j(1+t^j)/2$（$j\ge1$）、$\mu_{2j+1}=ba^jt^j/2$（$j\ge0$）。于是 $K^k\mu_k^2=s^k|\mu_k|^2$（$k>0$）。展开高斯核的交叉指数，$v^m\bar v^n$ 的系数为 $s^{m+n}|\mu_{m-n}|^2/(m!n!)$，其中 $\mu_0=1$。乘上两端高斯因子后，每项都是映射 $x\mapsto e^{-D\|x\|^2}x^{\otimes m}\otimes\bar x^{\otimes n}$ 的 Gram 核乘以非负系数。级数在有界端点球上一致绝对收敛。$K=0$ 时只剩两端高斯因子的乘积。

`ARGUED` 在固定的负实增益 $K=-s<0$，交换律 $L_K=R_{\bar K}$ 使独立抽取的左右角律相同。记共同角律的第 $k$ 矩为 $\nu_k$，相对角矩就是 $|\nu_k|^2$。把端点限制在第一复坐标轴上平方半径为 $u>0$ 的圆，配对核在两端角差上的第 $k$ 个傅里叶系数（$k>0$）为

$$
(-1)^k e^{-2Du}|\nu_k|^2
\sum_{h\ge0}\frac{(su)^{2h+k}}{h!(h+k)!}.
$$

这是把两个共轭交叉指数展开并保留幂差 $k$ 所得。奇矩非零时，相应角模的环上二次型严格为负。先用有限个点质量的加权和逼近环上测试，再把每个点质量换成积分为一的光滑小支撑函数，保留原权重。取足够细的分点和足够小的支撑，核的连续性保证严格负号传给有界紧支撑的体积测试。

连续泊松律在 $K=-s$ 时有 $b=0$，所有奇矩都为零。若共同角律支撑在有限的 $F_N$ 上，设其支撑点和质量为 $z_\ell,w_\ell$，共有 $J$ 点。$c$ 的非零整数次幂不可能等于 $-1$，故 $z_\ell^2$ 两两相异。前 $J$ 个奇矩是以 $z_\ell^2$ 为节点的 Vandermonde 矩阵乘向量 $(w_\ell z_\ell)_\ell$。矩阵可逆且该向量非零，因此某个奇 $k\le 2J-1\le 4N+1$ 给出严格负号。角度取反交换两侧距离，因此中心化取整与取反相容，两端仍是 $F_N$ 上的独立抽取，奇模障碍依然成立。这一障碍针对固定增益和指定交换下的独立抽取。要判定背景混合后的符号，还需用指定权重积分。

## 通过隐藏原生门字恢复相对相位 {#ou-fiber-hidden-native-phase}

`MODEL` 在登记的四元数比较中，可重复取得 $q_D=q$ 与 $q_B=q\exp(i\beta/2)$ 的新副本，其中 $q$ 为共同但未知的单位旋子。固定相位集合 $\beta\in\{0,\pi,+\alpha,-\alpha\}$、$0<\alpha\le\pi/2$。在同一隐藏原生门字 $G(z)=az\bar b$ 之前，选取纯右原生标记 $t$ 及待测端点。唯一报告是在共同输出标架内的有向向量 $H_i(G(q_Dt))$ 或 $H_i(G(q_Bt))$，每个报告允许至多 $\eta$ 的任意加性欧氏误差。恢复带符号正弦或完整相位对的最优一致阈值均为 $\eta<\sin(\alpha/4)$。在该范围内，最坏情形分别恰需四次与五次观测，即使允许自适应选择标记。

`ARGUED` 记 $(e_0,e_1,e_2)=(i,j,k)$、$R_z$ 为旋子 $z$ 的共轭作用。赫尔维茨射影群在三轴上作循环置换及偶数个符号反转。把每个标记写为 $R_t e_l=s_t(l)e_{l+p(t)}$，下标模三。对隐藏的拉回轴 $R_b^{-1}i=\sigma e_l$，记 $M=\sigma R_{a q}$。准确原始报告为

$$
D_t=s_t(l)M e_{l+p(t)},\qquad B_t=s_t(l)M R_i(\beta)e_{l+p(t)},
$$

其中 $R_i(\beta)$ 为绕 $i$ 轴的带符号角 $\beta$ 的旋转。任意 $l$ 和正交标架 $M\in O(3)$ 均可同时实现，取 $\sigma=\det M$、适当的原生拉回轴及把 $\sigma M$ 提升为单位四元数即可。这样保留了每个标记符号对隐藏轴的依赖。

用三个循环标记 $u^p$，$p=0,1,2$、$u=(1+i+j+k)/2$，其中 $p=0$ 用空门字，$p=1,2$ 分别用按时间顺序的地址对 $(30030,1001)$ 及 $(1,30)$。第一对在右侧给出 $-u$，其符号不进入霍普夫读数。简记原生报告为 $D_p,B_p$。随 $l$ 变化，三项 $(D_1\cdot B_0,D_0\cdot B_2,-D_1\cdot B_2)$ 分别为 $(0,0,\sin\beta)$、$(\sin\beta,0,0)$ 或 $(0,\sin\beta,0)$。求和可从四次观测恢复正弦。第五次观测 $B_1$ 后，余弦为 $\min(D_0\cdot B_0,D_1\cdot B_1)$，因为两条查询轴至少一条是横向轴。

把带噪报告归一成单位向量，由到报告正射线的距离知其角误差至多为 $\arcsin\eta$。带符号向量对的角误差因而至多为 $2\arcsin\eta$。三项正弦所在的理想角属于 $\{\pi/2-\alpha,\pi/2,\pi/2+\alpha\}$。低于所列阈值时，按最近角归类即可恢复三项理想值。非零正弦确定相位类别。若正弦为零，第五次观测利用两同标记角的最大值区分零与 $\pi$，它在无噪声时分别为零与 $\pi$。

为取观测次数下界，预留三个彼此正交的输出单位向量，并按循环位置编号。循环位置在两个端点均未出现时，返回其预留向量。在首次发生同端点重复循环位置或两端点共用一个位置之前，暂不指定 $l$。前一种情况令首个被查询位置成为轴向位置，后一种情况令共用位置成为轴向位置。此前各不相同的轴报告均可与这样的 $l$ 相容。重复位置现在返回其先前向量乘以已知符号比 $s_{\rm new}(l)s_{\rm old}(l)$。两端点共用轴向位置时使用同样符号比，新位置仍返回预留向量。

若两端点总共查询三次，该规则可使其中一个端点只查询过的唯一循环位置成为轴向位置。保持另一个端点的标架固定，把 $\beta$ 从 $+\alpha$ 改为 $-\alpha$，得到相同报告。仅查询一个端点时也有两种相位相容。因此恢复正弦至少需四次。查询四次而没有共用横向位置时，零相位的报告还可通过改变未定标架轴的符号实现相位 $\pi$。具体取对角正交修正，在 $D$ 的每条查询轴上为 $+1$，在 $B$ 的查询轴上取 $R_i(\pi)$ 的相应元素。共用轴向位置处两个要求相容。共用横向位置的第二次查询最早出现在第四次，因为此前确定 $l$ 时已经用去了一次重复或共用查询。此时此前的报告仅涉及轴向及该横向位置。在两轴所张平面上作标架反射并把 $\alpha$ 改为 $-\alpha$，可保持此前报告与最终旋转后的横向报告相同。各个改变后的标架都可在隐藏模型内实现，所以这些假设对也给出相同自适应报告序列。完整相位恢复至少需要五次。

在噪声阈值处，所有可能的标记都有共同报告。取同一隐藏门字和初始 $q_0$，比较零相位的 $q_D=q_B=q_0$ 与相位 $\alpha$ 的 $q_D=q_0e^{-i\alpha/4}$、$q_B=q_0e^{i\alpha/4}$。每个理想输出均绕同一登记轴作角度大小为 $\alpha/2$ 的空间旋转，所以欧氏差至多为 $2\sin(\alpha/4)$。当 $\eta\ge\sin(\alpha/4)$ 时，中点在两种假设内均为有效报告。它们的正弦及完整相位不同，故任意重复观测次数也无法越过该阈值。在独立零点律和时滞指令可用时，所得带符号值可以接入已标定的固定 RH Fejér 读数。

单个续接门里，哪一侧的标签保留了素数钟？固定 Hopf 读数 $H_i(q)=qi\bar q$，令右卦 $b=(1+si+tj+uk)/2$。在左旋转可撤销的标架内，拉回的轴 $\bar b i b=((st-u)j+(su+t)k)/2$ 落在 $j,k,-j,-k$ 四个顶点，每个顶点对应两个右卦。右卦等权且标签擦除时，八分体两路的横向四分之一转保持整个方形分布。若用右侧三个素数 $7,11,13$ 的余弦符号在前十万个表列正零点上产生标签，四分之一转前后分布的总变差为 $5447/100000$。[方形枚举与零点表复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294007564)

要从首矩中提取单独的素数项，可在给定正纵坐标 $\gamma$ 后独立抽取六个符号，各位的条件均值为 $\cos(\gamma\log p)$，其中 $p=2,3,5,7,11,13$。取 [@thm-ou-ch03-imported-rh] 的临界线零点并按解析重数计数。给定高度的右轴均值含有右侧三个素数的单频项与乘积项。由 Landau 固定参数公式，乘积项在 $2\pi/T$ 缩放的高度和中消失，余项趋于 $w=(\log13)j/(2\sqrt{13})-(\log11)k/(2\sqrt{11})$。这里 $N(T)$ 是截至 $T$ 的正零点总数，按重数计。相同的缩放用于均匀抽取这 $N(T)$ 个高度时的总体均值，乘数为 $L_T=2\pi N(T)/T$，下文每个标签条件下的总体均值也用 $L_T$ 缩放。若擦去左卦，其八个旋转之和为零，这一阶向量随之消失。只记录左卦是否为指定的 $a_0$，对是与否分别赋 $+1,-1$，带符号的缩放首矩趋于 $R_{a_0}R_qw/4$。若将两个类别的缩放条件均值的极限分别取模平方，再按类别概率加权，所得为 $\|R_qw\|^2/7$，因为另外七个左旋转之和恰为 $-R_{a_0}$。记录左卦前两位可使同一平方指标达到 $\|R_qw\|^2/2$。[素数项和带符号首矩](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294007564) · [条件均值的平方增益](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294081712)

### 四个锐角地址足以读取横向 Hopf 方向 {#ou-acute-transverse-hopf-menu}

`ARGUED` 在完整四坐标载体上，把已注册单位旋子的固定读数记为 $H_i(q)=qi\bar q$。固定坤外卦 $b=(1-i-j-k)/2$。左符号 $\alpha\in\{\pm1\}^3$ 给出左旋子 $a=(1+\alpha)/2$，对应一步 $q\mapsto a q\bar b$。由 $\bar b i b=j$，所测方向为 $aH_j(q)\bar a$。保留所用地址并消去已知左旋转，即得 $H_j(q)$。

在纯虚坐标中记 $x=q(2b-1)\bar q$，于是 $|x|^2=3$。该地址输入与输出的有符号重合量为 $(1+\alpha\cdot x)/4$。先配合 $x$ 的符号，再翻转绝对值最小的一个坐标。此时点积为最大的两个绝对坐标之和减去最小的一个。它至少等于最大绝对坐标，因此不小于 $1$，且不超过 $\sqrt6$。所选原生步的重合量位于 $[1/2,(1+\sqrt6)/4]$。选择地址所需的是已标定的 $x$ 符号和绝对值次序，或等价的重合量比较。

一个固定的四地址集合也足够。取 $\alpha=(-1,-1,-1)$ 和 $\beta=(1,-1,-1)$ 生成的两对相反左符号，坤外卦下地址为 $1,2,15,30$。先选点积绝对值较小的一对，再取使点积非负的符号。所得点积非负，且
$$
\min(|\alpha\cdot x|,|\beta\cdot x|)
\leq\frac{|\alpha\cdot x|+|\beta\cdot x|}{2}
\leq\frac{\sqrt8\sqrt3}{2}=\sqrt6,
$$
其中两生成元的带符号和的范数平方为 $4$ 或 $8$。所以重合量位于 $[1/4,(1+\sqrt6)/4]$ 内，步进角始终严格为锐角。

固定这个右因子并要求实际执行一次严格锐角步时，四个地址是最小数目。当 $x$ 为立方体角点时，合格的左符号恰为与 $x$ 汉明距离为一的三个邻点。每个符号奇偶类有四个角点，要覆盖它们，另一奇偶类至少须选两个左符号。整数射线已实现全部角点。记 $u=2b-1$，当 $x\ne-u$ 时取 $x+u$ 的射线，此时 $(x+u)u=x(x+u)$。当 $x=-u$ 时，取与 $u$ 垂直的任意非零整数纯虚四元数。

立方体角点的覆盖条件要求四地址集合在每个奇偶类各取两个符号。集合还必须含有一对反点。把偶符号类的四面体顶点记为 $e_1,e_2,e_3,e_4$。重新编号后，无反点对的集合只能是 $e_1,e_2,-e_3,-e_4$。这四个向量与 $e_1+e_2$ 的点积均为 $2$，故 $x=-\sqrt{3}(e_1+e_2)/2$ 使四个重合量均为负。含有反点对的集合总可使用。取该对中使点积非负的符号。若该步重合量等于一，剩下的另一奇偶类符号与 $x$ 的汉明距离为一，重合量为 $1/2$。因此恰有 $36-6=30$ 个可行的四地址集合。对任何这样的集合，在反点对的垂直平面内取 $x$，使它与其余两个符号的投影均有非正点积。所对应的两个闭半圆必相交。此时最大重合量为 $1/4$，证明 $1/4$ 是四地址集合可保证的最优重合量下界。

对于有理输入射线，先取整数代表 $X$，再以 $4X$ 为种子。所选指令的分子使用 $2a$ 与 $2b$，分母为 $4$，输出仍为整数。输出归一化后施加 $H_i$，即可恢复已标定的横向方向。每次制备使用可复位的副本，并选择该制备对应的地址。[严格重合量约定](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

### 用平滑素数幂窗比较同钟卦门 {#ou-same-clock-prime-gate-pairings}

看过单侧标签之后，再问两侧怎样配对。如果各次用时一样，两侧各自的标签分布也一样，一项有向读数还能分辨联合制备吗？

**共同钟与读数（`MODEL`）。** 每次都从单位旋子 $1$ 出发。左右标签依次取 $(1,10)$ 与 $(7,13)$，以乘积 $N$ 为门址。按 §38.18.4，用 $2,3,5$ 与 $7,11,13$ 的整除位分出左右两组三爻。整除记 $+1$，否则记 $-1$。对符号三元组 $\sigma$ 取 $u_\sigma=(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2$。以有理单位旋子上的三元迁移 $[x,y,z]=xy^{-1}z$ 写，门先作 $[u_L,1,q]$，再将所得旋子 $x$ 送到 $[x,u_R,1]$，于是 $q\mapsto u_Lq\bar u_R$。规定从 $1$ 到门输出沿单位 $S^3$ 的短大圆弧行进，四格共用角速率 $v>0$。此处的钟由给定的圆度量与路径定义。实际圆弧体的固有时和两次正交的折行计时各需相应的路径与度量。[双侧门的整除编码（§38.18.4）](https://github.com/the-omega-institute/trureturing-books/blob/8921a429ca1c47c0f619bc11e22e331286f67668/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4) · [三元比较迁移（§1.3）](https://github.com/the-omega-institute/trureturing-books/blob/8921a429ca1c47c0f619bc11e22e331286f67668/books/omega-math/zh/ch01-axiom-omega-and-cic.md#def-ch01-axiom-omega) · [一次与两次正交（§15.5.2）](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-2)

**四格乘积（`ARGUED`）。** 记 $H_n(q)=qn\bar q$，取固定方向 $d=(i+j)/\sqrt2$。用整坐标 $(2,0,0,0)$ 表示初态时，门公式中待除以 $4$ 的四个坐标均为 $\pm4$，因此四门都可执行。归一化后得到下表，四格实部都是 $1/2$，所以每次用时 $\arccos(1/2)/v=\pi/(3v)$。

| 格 $(a,b)$ | 门址 $N$ | $2q_N$ 的坐标 | $k\cdot H_k$ | $d\cdot H_d$ | $i\cdot H_k$ |
| --- | ---: | --- | ---: | ---: | ---: |
| $(0,0)$ | $7$ | $(1,-1,1,-1)$ | $0$ | $-1/2$ | $+1$ |
| $(0,1)$ | $13$ | $(1,1,-1,-1)$ | $0$ | $-1/2$ | $-1$ |
| $(1,0)$ | $70$ | $(1,-1,-1,1)$ | $0$ | $1/2$ | $-1$ |
| $(1,1)$ | $130$ | $(1,1,1,1)$ | $0$ | $1/2$ | $+1$ |

例如在首格，$u_L=(1-i-j-k)/2$、$u_R=(1+i-j-k)/2$，故 $q_7=u_L\bar u_R=(1-i+j-k)/2$，共轭作用将 $k$ 送到 $i$，将 $i+j$ 送到 $-j-k$。其余三格按同一乘法计算。

**配对（`MODEL / ARGUED`）。** 按下文的窗口权 $w_N/Z$ 抽原格 $(a,b)$，其中 $Z$ 是四格权重之和。再独立掷一枚公平位 $F$。正制备执行 $(a\oplus F,b\oplus F)$ 所指的门，负制备执行 $(a\oplus F,b\oplus F\oplus1)$ 所指的门。条件于任一原格，输出的每一侧各自都等权。共同翻位保留 $a+b$ 的奇偶性，额外翻一侧则反转它。记

$$
Z=w_7+w_{13}+w_{70}+w_{130},\qquad
D=w_7-w_{13}-w_{70}+w_{130},\qquad M=D/Z .
$$

正制备的两个对角格各有概率 $(1+M)/4$，两个反对角格各有概率 $(1-M)/4$。负制备交换这两个概率。独立重抽两侧等权边缘的对照中，四格各为 $1/4$。三种制备的两项自投影逐项同分布，第一项恒为 $0$，第二项等概率取 $\pm1/2$。第三项的均值依次是 $M,-M,0$。正权也可能给出 $D=0$，例如四格权按行取 $(1,2,3,4)$，此时三种制备完全同律。

表中的 $H_k$ 只有 $+i,-i$ 两种有向值。在四格内，两者在 `RayEquiv` 下属于同一射影类，逐次平方的 $(i\cdot H_k)^2$ 也恒为 $1$。旋子自身整体换号仍给出同一个 $H_k$。将分析轴从 $i$ 转到 $\cos\theta\,i+\sin\theta\,j$ 时，以上三个有向均值都乘以 $\cos\theta$，在 $\theta=\pi/2$ 时同时为零。

**四个窗口权（`MODEL / ARGUED`）。** 直接使用 $\Lambda(N)$ 会删去 $70,130$ 两格，使翻位前的左边缘集中在一个标签。沿用 §38.18.4 的模 $71$ 同余代表规则，改取最小素数 $p_N\equiv N\pmod{71}$，依次为 $(7,13,283,59)$。设 $b_0=1/3200$，$U$ 是 $[-b_0,b_0]$ 上的均匀密度。令 $\eta$ 为偶的光滑凸起，在 $|x|<b_0/2$ 时正比于 $\exp(-1/(1-(2x/b_0)^2))$，在其余位置为零，积分归一为 $1$。定义

$$
g=\mathbf1_{[-9b_0,9b_0]}*U^{*8}*\eta,\qquad
f_p(u)=g(u-\log p),\qquad W(u)=\sum_N f_{p_N}(u).
$$

$g$ 在 $|u|\le b_0/2$ 等于 $1$，支撑半宽为 $17.5b_0$，积分为 $18b_0$。把 $W$ 中落在 $|u-\log p_N|<18b_0$ 的读数送回门址 $N$，因此门的整除位仍由 $N$ 决定。四个路由区间互不相交。令 $r=18b_0$，用 $[p(1-r),p/(1-r)]$ 外包每段对应的整数范围。枚举 $n\le285$ 的全部素数幂，每段只含代表 $p$，故 $w_N=\sum_{n\ge2}\Lambda(n)f_{p_N}(\log n)/\sqrt n=\log p_N/\sqrt{p_N}$。

**从零点复算同一窗口（`ARGUED`）。** 记 $F_p(z)=\int f_p(u)e^{zu}\,du$、$h_p(t)=\operatorname{Re}F_p(it)$，并用 $w_p$ 表示代表 $p$ 对应的权。经典黎曼猜想给出非平凡零点 $1/2+i\gamma$ 的临界线表示。结合共轭对称和 $\zeta(1/2)\ne0$，对 $f_p$ 使用正半轴的 Guinand–Weil 恒等式得到

$$
\begin{aligned}
w_p &= B_p-2\sum_{\gamma>0}m_\gamma h_p(\gamma),\\
B_p &= \int f_p(u)\left[2\cosh(u/2)-\frac{e^{-u/2}}{1-e^{-2u}}\right]du\\
&=F_p(1/2)-\sum_{k\ge1}F_p(-1/2-2k).
\end{aligned}
$$

这里 $m_\gamma$ 是解析重数。最后一式用伽马项几何级数的首项抵消 $F_p(-1/2)$。只保留 $k\le16$ 时，因支撑上 $u>\log 6$，遗漏项至多为 $(18b_0)6^{-34}/(1-6^{-2})$。参见 [@thm-ou-ch03-imported-rh] · [G.5.2 的光滑测试恒等式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

卷积给出 $h_p(t)=\cos(t\log p)(2\sin(9b_0t)/t)\operatorname{sinc}(b_0t)^8\widehat\eta(t)$，其中 $\operatorname{sinc}(x)=\sin(x)/x$ 按连续性取原点值，$\widehat\eta(t)=\int\eta(u)\cos(tu)\,du$。由 $|\widehat\eta|\le1$，对 $|t|>T>0$ 有 $|h_p(t)|\le2\cdot3200^8/|t|^9$。在临界线上，带重数的双侧第一李质量为 $L=2+\gamma_E-\log(4\pi)$，其中 $\gamma_E$ 是欧拉常数。减掉有限部分后，将剩余质量乘以递减包络在 $T$ 处的值，得到遗漏零点项的统一界

$$
E_T=\frac{2\cdot3200^8(T^2+1/4)}{T^9}
\left[L-2\sum_{0<\gamma\le T}\frac{m_\gamma}{\gamma^2+1/4}\right].
$$

[第一李质量的冻结求和恒等式](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_complex_pairWeight_hasSum)

**区间复算（`CERT`）。** 取 $T=32768$。用 Python-flint 0.9.0 与 FLINT 3.6.0，`arb.zeta_nzeros` 给出正侧含重数计数 $39424$。用 `acb.zeta_zeros` 以 $72$ 位精度、每批至多 $2048$ 项从序号 $1$ 起包围前 $39425$ 个正高度。各区间严格分离，实部均为 $1/2$，最后两个高度分别约为 $32767.37149755632$、$32768.06722190967$，严格夹住截点。不同零点的区间数达到含重数计数，故截内各根均单重。第一李剩余质量落在 $(9.28601846476108,9.28601846476110)\times10^{-5}$，给出 $E_T<5.0340\times10^{-8}$。[FLINT 3.6.0 的零点程序](https://github.com/flintlib/flint/tree/v3.6.0/src/acb_dirichlet) · [Python-flint 0.9.0](https://pypi.org/project/python-flint/0.9.0/)

有限和用 $112$ 位 Arb 运算。以 `acb.integral` 的绝对与相对容差 $2^{-90}$，对 $j=0,\ldots,24$ 积分 $x^{2j}\exp(1/(x^2-1))$ 从 $0$ 到 $127/128$，剩余端部的积分以 $e^{-16384/255}/128<2^{-98}$ 为上界。每项扩张 $2^{-98}$ 后包围完整的矩 $I_j$。用 $P(z)=\sum_{j=0}^{24}(I_j/I_0)z^j/(2j)!$ 计算 $\widehat\eta(t)$，代入 $z=-(b_0t/2)^2$。对 $F_p(\lambda)$ 用

$$
F_p(\lambda)=p^\lambda\frac{2\sinh(9b_0\lambda)}{\lambda}
\left(\frac{\sinh(b_0\lambda)}{b_0\lambda}\right)^8
\int\eta(u)\cosh(\lambda u)\,du .
$$

末积分以 $P((b_0\lambda/2)^2)$ 包围。两种多项式求值均加半径 $2^{-70}$，覆盖小于 $512\cdot 6^{50}/50!$ 的泰勒余项，因为所需的余弦与双曲余弦自变量的绝对值均小于 $6$。有限零点端（包含伽马积分余项）的四个球半径均小于 $10^{-16}$，和独立素数端的差均小于 $4\times10^{-14}$。再加遗漏零点项，每格算术总误差小于 $5.04\times10^{-8}$。直接以素数端的 $\log p/\sqrt p$ 作区间运算得到 $Z\approx2.313311003947714$ 及

$$
0.094824743543422138 < M < 0.094824743543422139 .
$$

**读数误差（`ARGUED`）。** 若每格权的绝对误差至多 $e$ 且 $Z>4e$，则分子和分母各改变至多 $4e$。把两比值通分，得到均值误差至多 $4e(1+|M|)/(Z-4e)$。代入 $e=5.04\times10^{-8}$，该界小于 $9.6\times10^{-8}$。若报告使用单位旋子及单位轴，且旋子、探针 $k$ 和分析轴 $i$ 的弦误差分别至多 $\eta_q,\eta_k,\eta_i$，则逐项替换给出额外标量误差 $2\eta_q+\eta_k+\eta_i$。例如若方向、制备与均值估计的其余误差合计每份至多 $0.02$，则正制备与独立对照的理想均值差 $M$ 大于四倍每份总误差半径。因此两份报告区间的距离大于两倍该半径。$0.02$ 是给定的误差预算，实际同次制备的计时、探针与联合抽样仍需标定。

### 两次续接读数共用谱高 {#ou-native-continuations-shared-ordinate}

`MODEL / ARGUED` 两次读数共用一个谱高时，即使擦除两个完整门址，点积仍保留球面超额。直接弧和直角折弧从同一旋量水平提升，终态分别写成 $q_D$ 与 $q_D\exp(iE/2)$。由[经典 RH 的临界线结论](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)，在 $T$ 以下计重数的正纵坐标中均匀抽取 $\gamma$。给定该纵坐标，在每个门内独立抽取均值为 $\cos(\gamma\log p)$ 的六个符号；左右两侧的素数依次为 $(2,3,5)$ 和 $(7,11,13)$。两门也在给定 $\gamma$ 后独立。第一门作用于直接弧，第二门作用于待测路线，取所得两个 Hopf 单位向量的点积。对固定直接标架，极限均值是 $(9/64)\cos E$。在八分体，两个直接弧的均值趋于 $9/64$，直接弧与折弧的均值趋于零。这里独立的是给定谱高后的门抽样；若连纵坐标也各自重抽，两个向量均值的点积趋于零。

若要测小角的一阶信号，可在待测旋量上再加正四分之一转。令 $P,Q,\lambda>0$ 固定，两腿长度为 $P\epsilon,Q\epsilon$，其中 $\epsilon=\lambda\gamma/(\gamma^2+1/4)$。选正向使 $\tan(E_\gamma/2)=\tan(P\epsilon/2)\tan(Q\epsilon/2)$，令直接标架随尺度光滑变化并有极限。在 $T\le\gamma<2T$ 中按重数平均，用同一四分之一转下的直接基线减折弧均值，其 $T^2$ 倍趋于 $9PQ\lambda^2/256$。这是由上述共谱高制备和附加相位得到的响应。[条件门矩、四分之一转与倍频程计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298546612)

若仪器误差保持固定，平均多少次才能看清这道小转角？先在每个谱高把直达标架校准为恒等。点积读数写作 $a\cos E+b\sin E$。两地址抽好后，独立掷一枚公平硬币，两个地址共用其结果。正面时，对六个符号乘积为正的每个地址翻转末两位，反面时保持原地址。未执行对合时，这两种正弦读数在有限截断下可能不等重。例如直达标架为恒等且 $T=23$ 时，前两枚正零点给出的平均正弦系数约为 $0.0240383$。[两枚零点的独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300055461) 这个对合保持每一对的 $a$ 并把 $b$ 变为 $-b$，故仅需在每个实际谱高内平均这枚硬币，两种正弦读数就等重。执行对合时，每地址至多翻两位，均匀地址平均翻一位。在同时保留所有余弦系数并反转所有正弦系数的双射重标记中，这两项代价都已最小。

`MODEL / ARGUED` 令 $\kappa=PQ\lambda^2/2$。从 $[T,2T)$ 中按重数均匀有放回地抽取零点，每次独立制备并给标量读数加上独立的固定高斯误差，标准差 $\sigma>0$。记录可以保留谱高，擦去地址、硬币及具体翻位。直达减转角的均差在零相位时满足 $T^4\Delta_0\to21\kappa^2/1024$，在正四分之一转时满足 $T^2\Delta_+\to9\kappa/128$。前者要用 $\Theta(T^8)$ 次独立读数才能得到固定的检验优势，后者只需 $\Theta(T^4)$ 次。用两种假设下均值的中点作阈值即得上界。零相位的镜像对称消掉密度的一阶变化，使单次相对熵为 $O(E_\gamma^4)$，四分之一转时为 $O(E_\gamma^2)$。独立样本的相对熵相加，给出相应下界。[镜像操作、最少翻位与谱高复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299009577)

`MODEL / ARGUED` 若标架方位未知，每次同时读出参考路线和待测路线的两维正交分量，能否检验转角？固定谱高和已知角 $0<E\le\pi$。令 $v_\phi=(\cos\phi,\sin\phi)$，$R_E$ 为平面转角 $E$。在 $N$ 次独立重复中，幅度 $r>0$ 和未知方位 $\phi$ 相同。在无转动时，两路的均值同为 $rv_\phi$；有转动时分别为 $rv_\phi,rR_Ev_\phi$。每路每个坐标各加独立的方差 $\sigma^2$ 的零均值高斯误差。记两路样本均值为 $X,Y$。当 $Y\cdot(R_E-I)X>0$ 时判为有转动，便使最坏误判概率最小。对均匀方位积分后的似然随 $\|X+R_{-\delta}Y\|$ 递增，其中待比较的 $\delta$ 是 $0$ 或 $E$。判别式由两范数的平方差给出。两类误判概率相等，且随共同的标架转动保持不变。

令 $S=Nr^2/\sigma^2$、$s=\sin(E/2)$。矩阵 $B=(R_E-I)/(2s)$ 正交，$(Y+BX)/\sqrt2$ 与 $(Y-BX)/\sqrt2$ 是独立高斯向量。比较它们的模平方可得误判率 $\Pr\{U>V\}$，其中 $U,V$ 独立，分别服从非中心卡方分布 $\chi^2_2(S(1-s))$、$\chi^2_2(S(1+s))$。例如 $E=\pi/2$、$S=4$ 时，误判率约为 $0.1639075$。两种假设容许的联合均值集合之间的最短距离平方为 $4r^2[1-\cos(E/2)]$，由此得到每对观测的大样本误差指数 $r^2\sin^2(E/4)/\sigma^2$。参考方位已知时，简单假设的指数是 $r^2\sin^2(E/2)/(2\sigma^2)$。在本节的临界线谱高模型中，$E_\gamma\sim\kappa/\gamma^2$，所以含噪参考实验的每对指数首项为 $r^2\kappa^2/(16\sigma^2\gamma^4)$。[有限样本判别、指数与独立数值复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301235480)

只要标记后的某一标量总体均值有非零响应，就能继续测量有向输运角。设两路共用响应 $r(t)=o+A\cos t+B\sin t$，其中 $A^2+B^2>0$，偏置、增益和安装相位在测量间保持固定。若能在抽样后、施门前改写右卦，四种观测相位每次试验各用一个原生门即可实现。令 $P(s,t,u)=(s,-u,t)$。上式的右轴坐标 $(J,K)$ 遇到 $P$ 即变为 $(-K,J)$。在基本抽样律、原左卦与左标签相同的条件下，把所抽右卦改写为 $P^m(s,t,u)$，即可给右轴加上 $m\pi/2$。两个有向四分之一转各恰改一位。若地址封闭且不可改写，八个右卦元生成的 $24$ 个 Hurwitz 单位中与 $i$ 对易者只有 $\{\pm1,\pm i\}$，其纯纤维相位只有 $0,\pi\bmod 2\pi$。这时可经外部相位器或方向已标定的八分球闭路及其反向闭路施加额外的纯纤维相位 $q\mapsto q\exp(i\theta/2)$，其中 $\theta=\pm\pi/2$。[可编程原生门的逐地址验证](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294771014)

先在直达路读取 $x=r(0),y=r(\pi/2)$，再在折行路读取 $z=r(E)$。若 $|z-y|\ge|z-x|$，第四次取 $w=r(E+\pi/2)$，用 $(x_0,y_0)=(x,y)$。另一种情况取 $w=r(E-\pi/2)$，交换前两项得到 $(x_0,y_0)=(y,x)$。令 $V=y_0+w-x_0-z$、$U=z+w-x_0-y_0$。只要 $V^2+U^2>0$，$(V^2-U^2,2VU)/(V^2+U^2)$ 就给出 $(\cos\delta,\sin\delta)$，其中两种选择分别对应 $\delta=E$ 和 $\delta=\pi/2-E$。所选分支恰有 $V=U=0$ 时，四个读数相同且 $E=0\bmod 2\pi$。因此四个自适应选取的精确总体均值即可恢复整圆上的有向角。三个自适应设置不足，预先固定全部设置时最少要五个。[可辨识性的下界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294460374) · [四个四分之一周设置与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294551316)

::: {.theorem #thm-ou-native-adaptive-quarter-readout title="四次自适应正交读数确定有向旋转" lean="D5/S3/Observer/Tomography/AdaptiveQuarterObserver.trace_identifies"}
在任一线性有序交换环中，给定四个读数 $x,y,z,w$。若一对坐标 $(c,s)$ 可由某组 $o,a,b$ 拟合，须有 $a^2+b^2>0$、$c^2+s^2=1$、$x=o+a$、$y=o+b$、$z=o+ac+bs$。若 $|z-x|\le|z-y|$，还要求 $w=o+bc-as$；否则要求 $w=o+as-bc$。任意两组拟合这四个读数的参数给出相同的 $(c,s)$。
:::

::: proof
在第一分支取上述 $V,U$，单位圆等式给出 $(V^2+U^2)c=V^2-U^2$ 和 $(V^2+U^2)s=2VU$。若 $V^2+U^2>0$，消去共同因子即可比较任意两组拟合。第二分支交换参考读数以及相应的旋转坐标。若两辅助量均为零，分支选择规则迫使四个读数相同，正响应能量随即固定 $(c,s)=(1,0)$。完整证明由 Lean 内核检查。
:::

## 同一原生过程的原始钟历史 {#ou-native-clock-history-identification}

`ARGUED` 在[持久原生核及其后验](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail)的观测合同下，有限记录、精确总体律和无限历史具有不同的识别能力。这里使用同一 $G$ 轨道 $O$、有限时长集 $T_O$、原地址重数 $c_O(t)$、正权重及固定有效标记 $z=\kappa\lambda$。完整射线与逐条原始钟都被记录；没有重复制备同一几何点，也没有重抽标记。例外集 $\mathcal E$ 的[完整分类及不变性](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure)决定以下每个严格性条件。

[有限记录、无限历史与稳定性](appendix-g-native-population-clock-calibration.md#ou-population-mark-clock-histories)。

<a id="ou-native-censored-epoch-filter"></a>

**未完成指令的年龄删失。** [完整滤波与识别论证](appendix-h-native-reflection-and-elapsed-time.md#ou-native-censored-epoch-filter-detail)
将上述历元后验延至源保持切口，分别处理已观测年龄、隐藏平稳年龄、有限记录与无限流逝时间。

### 有界记录的总体律能否同时标定增益与相对权重？ {#ou-native-finite-population-calibration}

`ARGUED` 若共同增益 $\kappa>0$ 和相对权重 $w$ 都未知，单条路径的有效标记与权重倾斜有歧义；已知的共同先验却能使独立路径的总体律消除这一歧义。在一个已知、固定、非例外的完整有限原生轨道上，设有 $m\ge2$ 个不同时长。每条独立制备路径保留前 $N=2m-2$ 次原指令完成，其精确联合总体律便唯一确定 $\kappa$ 及轨道所取各重叠处的全部权重比。两组参数产生同一总体律，当且仅当增益相同、这些权重相差一个共同正因子。这里的有限界限制每条路径的长度；精确总体律仍不是有限次随机实现提供的数据。

[总体标定的证明](appendix-g-native-population-clock-calibration.md)推导有限矩检验，并说明例外轨道。

上述观测考察持久谱标记及其共同标定。接下来改用同一标定输入的独立副本和已知续接词，辨认未知门作用。

<a id="ou-fiber-timed-native-corner-probe"></a>[途中一次霍普夫读数可分辨的快门误差](appendix-a-native-gate-calibration-and-clocks.md#ou-native-path-shutter-corner-probe)。

<a id="ou-four-projective-continuation-readings"></a>[用四项标量读数辨认门作用](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-four-projective-continuation-readings)。

- <a id="ou-fiber-three-scale-corner-axis"></a> [三个原生直角回路的相位怎样确定同一根 Hopf 轴？](appendix-a-complementary-calibration-design.md#calibration-three-scale-corner-axis)
- <a id="ou-fiber-tetrahedral-squared-phase-axis"></a> [同一尺度的十二个原生回路能从平方相位恢复轴线吗？](appendix-a-complementary-calibration-design.md#calibration-tetrahedral-squared-phase-axis)

## 一条霍普夫方向给有符号比较留下多大误差？ {#ou-fiber-clock-signed-score-interval}

`ARGUED` 固定参考虚轴 $i$，对两次单位旋子制备 $p,q$ 只保留 $H_i(p),H_i(q)$，设两条基球方向的夹角为 $\beta\in[0,\pi]$。AXIOM-Ω 的有符号得分为 $K=(1+\langle p,q\rangle)/2$。令相对旋子 $\bar p q=w+xi+yj+zk$。基球内积为 $\cos\beta=2(w^2+x^2)-1$。沿同一纤维将 $q$ 右乘 $e^{ti}$，两个已测方向保持不变，而有符号内积成为 $w\cos t-x\sin t$。因此对于给定的这对方向，所有可达到的得分恰好组成区间

$$
\frac{1-\cos(\beta/2)}{2}\le K\le\frac{1+\cos(\beta/2)}{2}.
$$

若以绝对误差评价单次估计，区间中点 $1/2$ 达到最小的最坏误差 $\cos(\beta/2)/2$。当两个基球方向相反，得分唯一确定为 $1/2$。当它们相同，同一组方向允许从零到一的全部得分。若另由独立标定得知 $\langle p,q\rangle\ge m\ge0$，设 $M=\cos(\beta/2)\ge m$。此时上下端点为 $(1+m)/2,(1+M)/2$，最小的最坏误差缩至 $(M-m)/4$。这给出了距离很近的已制备旋子所需的额外信息：只有在已知有符号提升也很近时，单方向才给出相应的小误差。

<a id="ou-fiber-right-corner-two-lifts"></a>

**一条直达弧和一个直角折弯可以同时给出相同的钟时和霍普夫末方向吗？** `MODEL` 固定有符号的单位起点 $P$。每条锐角短弧 $X\to Y$ 计时 $-K_0\log(X\cdot Y)$，其中 $K_0>0$。仪器读总时 $T$ 和完整末方向 $h=H_i(Q)$。直达弧给出 $P\cdot Q=c=e^{-T/K_0}$。球面折线在中点 $M$ 的两条切线垂直时，$P\cdot Q=(P\cdot M)(M\cdot Q)$，同一式子仍成立。

`ARGUED` 令 $R^2=(1+H_i(P)\cdot h)/2$。在具有指定末方向的整条纤维上，$\bar P Q$ 的实部与 $i$ 分量描出半径 $R$ 的圆，因为右乘 $e^{i\theta}$ 会一起转动这两个分量。因此当 $c>R$ 时没有相容末态，$c=R>0$ 时恰有一个，$0<c<R$ 时恰有两个。后二者的附加有符号读数 $(Pi)\cdot Q$ 分别为 $\pm\sqrt{R^2-c^2}$。符号参考 $Pi$ 可用门字 $(1,330)$ 制备；此读数的绝对误差严格小于 $\sqrt{R^2-c^2}$ 时，两支可分。在此前提下，只用 $T,h$ 重读任意次都会保留两支。[原生纤维相位的门字](appendix-a-rational-orthogonal-gates.md#sec-ou-native-fiber-approximation)

`CERT` 取坐标次序 $(1,i,j,k)$。下列四行须同除以 $\sqrt5$ 才是单位旋子：

$$
P=(0,1,0,2),\qquad M=(-3,3,1,1)/2,\qquad
D=(3,-1,3,1)/2,\qquad E=(-3,-1,-3,1)/2.
$$

从 $P$ 用地址 $273$ 制备 $D$；从 $P$ 依次用 $1,2310$ 制备 $M$，再用 $14$ 制备 $E$。分别沿 $PD$ 和 $PM,ME$ 的短圆弧运动，按这些弧的端点计时。制备 $M$ 的两条指令合在一起给出第一条弧的终点。四个内积为 $P\cdot M=1/2$、$M\cdot E=1/5$、$P\cdot D=P\cdot E=1/10$。故 $M$ 处严格正交，两路均用时 $K_0\log10$。它们都报告 $H_i(D)=H_i(E)=-k$，有符号末态却相差纤维相位 $\bar D E=(-4-3i)/5$。

仪器若保留完整旋子直至施加双侧门，同一门和同一探测轴就能区分这两个制备。若仪器只存下最初读出的量子比特射线，两个密度矩阵相同，对该存储态的任何测量都会给出相同的统计。对两个末态都施加地址 $1$，新的霍普夫方向依次为 $(4i-3k)/5$ 与 $(4i+3k)/5$。沿固定 $+k$ 轴的自旋端口概率为 $1/5$ 和 $4/5$，概率误差小于 $3/10$ 即可区分，等于 $3/10$ 时中点读数 $1/2$ 与两者均相容。理想独立重复七次取多数票，任选一路的误判率均为 $521/15625$。该测量比较指定原生制备的几何弧，逐条指令的物理用时需另行标定。

<a id="ou-fiber-right-corner-closed-phase"></a>

**把两条等时路径闭合，三个基球顶点能确定干涉相位吗？** `MODEL` 沿[前一算例](#ou-fiber-right-corner-two-lifts)的旋子短弧投影作霍普夫水平输运，起点都取 $P$，联络取 $\alpha=\langle\bar q\,dq,i\rangle$。先走折路的投影，再逆行直路的投影。两路末方向相同，此回路的相位 $W$ 也等于分别接上同一条基球返回臂所得的两个闭路相位之比。共用返回臂的输运在比值中消去。

`ARGUED` 对一条短弧 $X\to Y$ 写 $\bar X Y=c+xi+yj+zk$，$I_{XY}=\int_{XY}\alpha$。以单位速率沿 $X\exp(su)$ 走过此弧，体轴 $u$ 的 $i$ 分量恒为 $x/\sqrt{1-c^2}$，故 $I_{XY}=x\arccos(c)/\sqrt{1-c^2}$。为使提升水平，每路末态须右乘该路的 $e^{-i\int\alpha}$。本例给出
$$
W=\bar D E\, e^{i(I_{PD}-I_{PM}-I_{ME})}=-e^{i\eta},\qquad
\eta=\arctan(3/4)+\frac{\arccos(1/10)}{\sqrt{11}}
-\frac{\arccos(1/2)}{\sqrt3}-\frac{\arccos(1/5)}{\sqrt6}.
$$
只改变描述提升的纤维相位 $q\mapsto q e^{i\chi}$ 时，积分增加 $\chi_{\rm end}-\chi_{\rm start}$，末态因子 $\bar D E$ 的变化恰好抵消积分差的变化。因此即使单路的两个因子随规范变化，同一起点得到的 $W$ 也是确定的。

`CERT` 现在只保存基球顶点 $( -3i+4k)/5,(4i+3k)/5,-k$，依次用基球的最短大圆弧闭合。这三个方向沿同一大圆绕行一周，其两两点积依次为 $0,-3/5,-4/5$，标量三重积为零。三个自旋投影算子的乘积迹为 $(1-3/5-4/5)/4=-1/10$，归一化相位恰为 $-1$。按原来的旋子弧投影输运则有 $-0.076759<\eta<-0.076757$，$0.0766828<\operatorname{Im}W<0.0766830$；这些界可用 $\arccos c=\pi/2-\arctan(c/\sqrt{1-c^2})$ 及反正切交错级数核对。设两臂相干、对比度为一，已扣除动力学相位，参考相位校准到读出 $p=(1+\operatorname{Im}W)/2$。两种插值的端口概率分别约为 $0.53834146$ 与 $1/2$，保证区分的绝对概率误差界为严格小于 $\operatorname{Im}W/4\simeq0.01917073$。保留同一组顶点再插值，足以改变这个闭路读数。

<a id="ou-fiber-hidden-loop-clock-budget"></a>

**没有记录到的闭圈需要多长，才能抹去两种插值的相位差？** `MODEL` 上一算例的两种插值给出圆周距离为 $d=|\eta|\simeq0.07675827$ 的闭路相位。在基球的一个已知顶点预留时窗，允许连续控制沿一条分段光滑曲线离开并回到此点，其余路径固定。把这个额外圈的弧长记为 $\ell$，基球半径为一。沿同一曲线保持取向地重新计时或增添采样点，均保留几何相位；两臂共用的额外回程也在相对相位中消去。

`ARGUED` 在标准霍普夫联络下，产生主相位大小 $\theta\in[0,\pi]$ 的闭圈至少要走 $L(\theta)=2\sqrt{\theta(2\pi-\theta)}$。纯态几何相位的等周界给出这个下界，单位布洛赫球弧长为 Fubini–Study 弧长的两倍。取一条过插入点的小圆，选取极角 $r$ 使球冠的一半面积为 $\pi(1-\cos r)=\theta$，其周长 $2\pi\sin r$ 恰为 $L(\theta)$。沿相反方向走可改变相位符号。[纯态几何相位的最短路界](https://doi.org/10.1088/1402-4896/acf8a2)

若只有一种插值容许这样的额外圈，另一种作为精确参考，则两相位首次可重合的长度为 $L(d)\simeq1.38042688$。若两种候选各自都允许长度至多 $\ell$ 的未知圈，每种朝相位中点移动 $d/2$ 即可重合，临界预算降为每种 $L(d/2)\simeq0.97912258$。相位圆上的三角不等式给出相应的下界。当 $\ell<L(d/2)$ 时，二者至少相距 $d-2[\pi-\sqrt{\pi^2-\ell^2/4}]>0$。若基球速率至多为 $v$，且每种候选在该顶点只有 $\Delta t$ 的空档，$v\Delta t<L(d/2)$ 就保证剩余间隔为正。取等的构造假定仪器能转向并走完相应的小圆。

逐段对数钟提供另一种记录。长度为 $\ell$ 的基球圈的水平旋子提升长度为 $\ell/2$。将同一光滑提升分成 $N$ 个等弧长段，记端点为 $q_j$。相邻旋子的球距至多为 $\ell/(2N)$，故当 $\ell/(2N)<\pi/2$ 时，
$$
0\le -K_0\sum_{j=0}^{N-1}\log(q_j\cdot q_{j+1})
\le -N K_0\log\cos\!\left(\frac{\ell}{2N}\right)
=\frac{K_0\ell^2}{8N}+O(N^{-3}).
$$
同一个产生相位 $d$ 的小圆，可让这个钟的总读数随细分趋零。用时窗排除该圈需要独立校准基球速率。每次细分时，干涉仪始终沿原曲线输运。

<a id="ou-fiber-four-address-contrast"></a>

**合并原生门地址的读数，会掩盖等钟路线的差异吗？** 经典 RH 的算术证明在单侧判据中选取二次扭转，使扭转后的 $L$ 函数在包含待排除零点的整个矩形内非零。待检验的对数导数极点便不会被扭转项抵消。实验中遇到符号抵消时，也可以保留探针标签。下面的计算用双侧门模型及沿 $+k$ 的自旋端口。[单侧判据中的扭转选择](https://github.com/the-omega-institute/trureturing/blob/16e7c342b89d321134d741b131168ac1dbf2b96b/D5/S3/Zeros/GRH/New/Endgame/OneSidedCriterion.lean#L43)

`MODEL` 可重复制备两个单位旋量 $Q,Q'=Qe^{i\theta}$，它们有相同的 Hopf 方向 $h=Qi\bar Q$。保留旋量，先施地址 $(L,R)$，再测端口。记 $O_Qv=Qv\bar Q$，则点击概率为 $p=(1+n\cdot O_Qv)/2$，其中 $n=\bar L kL$、$v=\bar R iR$。在全部 64 个地址上，两根有效轴独立均匀遍历 $\{\pm i,\pm j\}$ 和 $\{\pm j,\pm k\}$。抹去地址后，两种制备的平均点击概率都恰为 $1/2$。四个地址 $1,11,2,22$ 依次给出正向轴对 $(i,j),(i,k),(j,j),(j,k)$。对于钟时均为 $K_0\log10$ 的[直达弧和直角折路](#ou-fiber-right-corner-two-lifts)，四次设置的点击概率分别是 $(1/5,9/10,9/10,4/5)$ 和 $(4/5,9/10,9/10,1/5)$。

`ARGUED` 设 $\Delta p$ 是同一带标号地址上两种制备的点击概率差。它在四个设置上的均方与全 64 址上的均方相同，满足
$$
\operatorname{mean}\bigl((\Delta p)^2\bigr)=\frac{\sin^2\theta}{4}\bigl(1+(k\cdot h)^2\bigr).
$$
当 $\sin\theta\ne0$ 时，$O_{Q'}-O_Q$ 限于 $i^\perp$ 等于一个到 $h^\perp$ 的等距映射乘以 $2|\sin\theta|$。该平面在 $k^\perp$ 上的投影有两个奇异值 $1,|k\cdot h|$。四个概率差正是投影后矩阵的四个元素除以二，因此至少一项的绝对值 $\ge|\sin\theta|/2$。当 $\theta\in\pi\mathbb Z$ 时四项均为零。上述路线对的均方为 $9/50$。

在端口固定、每次只接一个门地址、公共 Hopf 方向和旋量均可自由选择的条件下，固定地址表最少需要四项。若忽略正负号后仍缺轴对 $(u,v)$，取 $O_Q$ 将 $v$ 送到 $u$，将另一根横向坐标轴送到 $k$，第三根轴的像由定向决定。令 $\theta=\pi/2$，四个矩阵元素中只有所缺的那项改变。故任取三个固定地址都存在不可辨的旋量对。这个下界针对连续输入。在列出的这对原生路线中，仅用已知地址 $1$ 即可区分终点。

<a id="ou-fiber-twin-coordinate-decisions"></a>

**在同钟时、同霍普夫末方向的两条路之间，只调换原生门和坐标探针，能把判别次数减到多少？** `MODEL` 在[直达弧与直角折线](#ou-fiber-right-corner-two-lifts)中，以相等先验一次选定 $Q=D$ 或 $E$，每一份独立制备都重复同一路，每份只读一个端口。允许按过去的记录选择任意原生门字 $T(q)=Lq\bar R$，然后测量 $H_i(T(Q))$ 在一个有符号坐标轴上的投影。一次允许的点击概率都形如 $(1+n\cdot Qm\bar Q)/2$，其中 $n,m$ 是有符号坐标轴。理由是原生旋子的共轭置换这些轴，可把门字的左右因子分别吸收到两根探针上。

`ARGUED` 以 $i,j,k$ 为行、列，计算 $v\mapsto Qv\bar Q$ 的三个列向量，得到

$$
R_D=\frac15\begin{pmatrix}0&-3&4\\0&4&3\\-5&0&0\end{pmatrix},\qquad
R_E=\frac15\begin{pmatrix}0&3&4\\0&4&-3\\-5&0&0\end{pmatrix}.
$$

两个矩阵的对应元素或相同，或为符号相反的 $\pm3/5$。因此每个设置给出的二元读数，或与路线无关，或等效于分别以 $1/5,4/5$ 点击的已知探针（容许交换位标）。前一种读数可以用独立的随机数模拟，后一种可以由同一探针的下一份读数直接生成。逐步按已有记录作此模拟，任意选择坐标探针的反馈规则都能由同样数量的固定探针读数重现。地址 $1$ 与固定 $+k$ 探针实际达到这组概率。

等先验判别取多数票，平票时随机。六份的两侧误判率都是 $181/3125$，七份都是 $521/15625$。可丢弃多出的读数，因此在两条路上均要求误判率至多 $5\%$ 时，七份是整个上述测量类的最少数目。

<a id="ou-fiber-twin-rational-feedback"></a>

**若记忆窗只保存上一位读数，能用几份制备辨认同钟的两条路线？** `MODEL` 对[两条等时圆弧](#ou-fiber-right-corner-two-lifts)各施加同一地址 $1$，将末态读作理想纯量子比特。路线等先验选定一次，各副本条件独立。把折线记为 $+$，直达记为 $-$，布洛赫向量为 $(a,0,\pm b)$，$a=4/5,\ b=3/5$。额外标定下述有理方向的投影仪。第一份沿 $+k$ 测量并记结果 $s=\pm1$。第二份沿 $(3s/5,0,4/5)$ 测量，第三、四份各沿 $(4s/5,0,3/5)$ 测量，每次都用最新结果覆盖 $s$，最终报其符号。

`ARGUED` 设当前判错的概率为 $q$。采用探针 $(sd,0,e)$ 时，若上次判断正确，下一次判错的概率为 $(1-ad-be)/2$，若上次错误则再增加 $ad$。两条真实路线对称，故各自误判率都按 $q'=(1-ad-be)/2+adq$ 递推。第一份后 $q_1=1/5$，第二份后 $q_2=29/250$。最后两次，已选中正确方向时读数确定，已有错误则各以 $16/25$ 的概率保留。最终

$$
q_4=\frac{29}{250}\left(\frac{16}{25}\right)^2
=\frac{3712}{78125}<0.05 .
$$

四份也达到这个误差目标的副本数下界。两纯态重叠平方为 $16/25$。在两个乘积态的张成平面上，对角化等先验密度矩阵之差，任意联合测量的最低平均误判率为 $(1-\sqrt{1-(16/25)^n})/2$，三份时超过 $0.05$。这个下界适用于指定的纯比特输出。探针的斜轴是相对于共同标架标定的，副本序号由实验时钟提供。[两纯态的自适应逐份判别，Acín 等](https://doi.org/10.1103/PhysRevA.71.032338) · [书中的两态联合测量下界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-lune-gram-width)

<a id="ou-fiber-two-clock-phase-law"></a>

**同一纤维上的末态每次都重新制备，两只参考钟能恢复整个相位分布吗？** `MODEL` 固定末方向 $h$，令[纤维半径](#ou-fiber-right-corner-two-lifts) $R>0$ 已知。相位 $\theta$ 在完整圆周上服从固定概率律 $\mu$。把已标定的起点换成 $P e^{i\beta}$，端点内积除以 $R$ 得 $X_\beta=\cos(\theta-\beta)$。每个设置独立重复制备，读取带符号的 $X_\beta$。用弧钟实现时，可用互为相反数的两个参考，记录哪一侧为正，并从该侧钟时恢复内积绝对值；零读数单列。所有记录均计入概率。两设置之间只比较总体分布。

`ARGUED` 记 $C_n=\int\cos(n\theta)\,d\mu$、$S_n=\int\sin(n\theta)\,d\mu$，并用切比雪夫多项式 $T_n(\cos u)=\cos(nu)$。在参考角 $0,\alpha$，两台钟分别给出

$$
\mathbb E T_n(X_0)=C_n,\qquad
\mathbb E T_n(X_\alpha)=C_n\cos(n\alpha)+S_n\sin(n\alpha).
$$

当 $\alpha/\pi$ 无理时，可逐阶求出所有 $S_n$。三角多项式在连续圆周函数中稠密，因此这些矩唯一确定 $\mu$，包括带原子的分布。外部参考旋子 $(3+4i)/5$ 就有此性质。若其相位为有理倍 $\pi$，它将为单位根，从而它与共轭之和 $6/5$ 是有理代数整数，矛盾。

反过来，在均匀圆周测度上取密度 $1\pm\eta\sin(n\theta)$，$0<\eta\le1$。两种制备的总变差为 $2\eta/\pi$。第一只钟的两种输出律相同，而第二只钟相对于反正弦分布的密度为 $1\pm\eta\sin(n\alpha)T_n(x)$，所以输出总变差为 $(2\eta/\pi)|\sin(n\alpha)|$。当 $\alpha/\pi$ 有理，可选 $n$ 使其为零；无理时也有任意接近零的值。两个理想参考因而可以唯一确定相位律，而任意有限精度都可能漏过某个高阶相位差。 [第二章的圆周航向反演](ch02-quaternion-clocks-and-haar-zeros.md#ou-norm17-three-lap-heading-tomography) · [二次曲面上两投影的唯一性，Gröchenig 与 Jaming](https://arxiv.org/abs/1608.06738)

<a id="ou-fiber-finite-band-clock-design"></a>

**若仪器只要读出前 $N$ 阶相位矩，应把两只参考钟隔开多大角度？** `MODEL` $N\ge1$。使用[两参考角的相位矩](#ou-fiber-two-clock-phase-law)，把两个设置的切比雪夫矩误差各限为 $\delta$。求 $S_n$ 时需除以 $\sin(n\alpha)$。对有限目录，最有利的最小分母为

$$
\max_\alpha\ \min_{1\le n\le N}|\sin(n\alpha)|
=\sin\frac{\pi}{N+1},\qquad \alpha_*=\frac{\pi}{N+1}.
$$

`ARGUED` 在周长 $\pi$ 的圆上放置 $0,\alpha,\ldots,N\alpha$。重合给出零分母，否则至少一对相邻点的间距不超过 $\pi/(N+1)$。两点指标之差不超过 $N$，其正弦绝对值给出上界。取 $\alpha_*$ 时所有点等距，故可达到。两个输入矩的误差在第 $n$ 阶至多放大为 $\delta(1+|\cos(n\alpha)|)/|\sin(n\alpha)|$。这个系数仅取决于 $n\alpha$ 到 $\pi\mathbb Z$ 的角距 $d$，等于 $\cot(d/2)$。所以 $\alpha_*$ 同时最小化最坏阶的系数，值为 $\cot(\pi/[2(N+1)])$。

设第一参考准确，第二参考的实际角度离 $\alpha_*$ 至多 $b$ 弧度。第 $n$ 阶的第二个期望相对标称值最多偏移 $nb$。每个设置用 $m$ 份独立制备，每份读数同时计算所有 $N$ 个值域在 $[-1,1]$ 的切比雪夫量。取 $\delta=\sqrt{2\log(4N/\varepsilon)/m}$，由 Hoeffding 不等式与并集界，以至少 $1-\varepsilon$ 的概率全部 $S_n$ 的误差同时不超过

$$
\delta\cot\frac{\pi}{2(N+1)}+\frac{Nb}{\sin(\pi/(N+1))}.
$$

这里优化的是已指定的逐矩反演。所得有理倍 $\pi$ 的夹角足以读取此带宽，恰在阶 $N+1$ 出现第一个零分母。

<a id="ou-fiber-haar-clock-branches"></a>

**同一末方向和钟时容许两个旋子时，两支各占多少？** `MODEL` 固定有符号的起点 $P$ 和参考方向 $i$。先按单位三球面的均匀 Haar 测度抽取末态 $Q$，保留 $c=P\cdot Q>0$ 的锐角弧。记 $h=H_i(Q)$、$R^2=(1+H_i(P)\cdot h)/2$，并令 $c=R\cos\theta$、$(Pi)\cdot Q=R\sin\theta$。忽略零测的 $R=0$。右乘 $e^{i\varphi}$ 保持 $h$，Haar 不变性给出条件均匀的纤维角。锐角弧条件保留每条纤维的正好一半，故 $h$ 仍在基球上均匀，$R^2$ 在 $[0,1]$ 上均匀，$\theta$ 在 $(-\pi/2,\pi/2)$ 上独立均匀。[同一钟时容许的两个提升](#ou-fiber-right-corner-two-lifts)

`ARGUED` 在这个制备下，给定 $h$ 和 $0<c<R$，纤维角的两个符号等概率。由弧钟 $T=-K_0\log c$ 换元，其条件密度和边缘密度为

$$
f_{T\mid h}(t)=\frac{2c}{\pi K_0\sqrt{R^2-c^2}}
\quad(t>-K_0\log R),\qquad
f_T(t)=\frac{4c\sqrt{1-c^2}}{\pi K_0}
\quad(t>0),\qquad c=e^{-t/K_0}.
$$

两式均在所列支撑外取零。第一式的因子二来自两支，第二式对 $R^2$ 从 $c^2$ 到 $1$ 积分。可检验这个选择测度的作用：把锐角弧 Haar 密度乘以 $1+\eta\sin\theta$，其中 $|\eta|\le1$。两支的密度因子加起来仍为二，故 $(T,h)$ 的整个联合分布都相同，但正支的条件概率变为

$$
\Pr_\eta(\theta>0\mid c,h)=\tfrac12\left(1+\eta\sqrt{1-c^2/R^2}\right).
$$

在每个末态上再记一位 $(Pi)\cdot Q$ 的符号，其总体均值为 $2\eta/\pi$，可以检出偏置。这是末态制备的概率模型。从这些钟时和方向的统计出发，要给整条路径指派相干振幅，还需指定路径测度与作用相位。

<a id="ou-fiber-winding-paired-clocks"></a>

**读数保持在同一条霍普夫纤维上时，怎样知道闭路向哪边绕、绕了几圈？** `MODEL` 固定一个 $R>0$ 的末方向和共同标架。每条路径在一个外部单位周期内按 $\theta(t)=U+2\pi Mt$ 运行，其中初相位 $U$ 在圆周均匀，整数绕数 $M$ 与 $U$ 独立。路径在 $t=1$ 回到自己的初态。对同一个 $|M|$，正、反两种运行以相同的速率沿同一纤维走完相同长度。两只有符号参考钟的归一化几何读数为 $X(t)=\cos\theta(t)$、$Y(t)=\sin\theta(t)$，要求可以在同一条路径上配对两个读数，或在初相位与绕数都已配准的副本上读出。

`ARGUED` 只保留 $X$ 时，同时把 $(U,M)$ 换为 $(-U,-M)$，逐时刻的读数完全相同。因此即使观测整个周期也无法辨认绕数分布的反对称部分。配对记录却给出

$$
\Phi(t)=2\,\mathbb E\!\left[X(0)(X(t)+iY(t))\right]
       =\mathbb E\,e^{2\pi iMt}.
$$

展开 $\cos U$ 后，含 $e^{2iU}$ 的项平均为零。在 $[0,1]$ 上将 $\Phi(t)e^{-2\pi i m t}$ 积分，得到 $\Pr(M=m)$。只在 $t=j/n$，$j=0,\ldots,n-1$ 采样并作同样的离散平均，则得到 $\Pr(M\equiv m\bmod n)$；这是有限时间格的精确歧义。若两个时刻独立重抽初相位，该相关为零。

若已知 $M=\pm1$，只需成对读取 $X(0)$ 和 $Y(1/4)$，因为 $Y(1/4)=MX(0)$。精确读数除一个零测集合外当场判定绕向。两项读数绝对误差均不超过 $0\le\delta<1$ 时，只要 $|\cos U|>\delta$，取两者乘积的符号依然正确。即使其余记录全部误判，误判概率也不超过 $2\arcsin(\delta)/\pi$。

<a id="ou-fiber-winding-orthogonal-references"></a>

**如果观察起点偏向某些绕数，两只正交参考钟还能分清有向输运吗？** `MODEL` 设起点相位为 $U$，经过时长 $t$ 后相位为 $U+D$，允许 $U,D$ 具有任意联合分布。给每对读数抽取同一参考角 $\beta$，与路径独立，记 $X_\beta(t)=\cos(\theta(t)-\beta)$。一组配对记录测 $X_\beta(0)X_\beta(t)$，另一组在同样制备条件下测 $X_\beta(0)X_{\beta+\pi/2}(t)$。用这两个总体实数构成复数 $V$，分别作为其实部、虚部再同乘二。[均匀起点时的绕数读数](#ou-fiber-winding-paired-clocks)

`ARGUED` 对每条路径展开余弦，令 $m_2=\mathbb E e^{-2i\beta}$，得到

$$
V=\mathbb E e^{iD}+m_2\,\mathbb E e^{i(2U+D)}.
$$

所以对任意初相位和输运律都准确读出 $\mathbb E e^{iD}$ 的充要条件为 $m_2=0$。残余偏差的模至多为 $|m_2|$，固定 $U,D$ 即能达到。若只用两个不同的参考，两个单位复数的加权均值为零要求权重各半且两者互为相反数。换回原参考角，就是等概率选择 $0,\pi/2$（角差按模 $\pi$ 计，允许共同平移），对应标尺 $P,Pi$。这两次正交选择容许初相位与绕数任意相关。

若首个参考的实际概率为 $p$，第二个与第一个相隔 $\pi/2+e$，且末端虚部通道相对每个实际参考的 $\pi/2$ 偏移已独立校准，则上述总体估计的最坏绝对偏差恰为

$$
|m_2|=\sqrt{(2p-1)^2+4p(1-p)\sin^2e}.
$$

对整数绕数 $M$ 取 $D=2\pi Mt$，在 $n$ 个等距时刻作傅里叶平均，若第 $r$ 类的概率为 $\pi_r$，离散傅里叶正交性给出该类的偏差为 $m_2\mathbb E[e^{2iU}\mathbf 1_{M\equiv r\pmod n}]$，其模至多为 $|m_2|\pi_r$。实验中的正交关系指两把参考尺的相位差；这个估计式在同一次配对内共享基础参考角，并读取同一路径的两个端点。独立重抽参考角会改变相关量，须另行校准。

### 从一根霍普夫方向读取半径 {#ou-hopf-radius-camera}

两个旋子可以在基球上指向同一点，纤维相位仍有自由。反过来，基球上的两条曲线已经分开时，一架只读坐标的相机会看见多少？`MODEL` 固定仪器的纤维轴，或用已知的右卦把该轴换回标定位置。在基球上把 Cayley 半径为 $R$ 的外半圆写作 $p_c(\phi)=(s\cos\phi,s\sin\phi,c)$，其中 $c=(1-R^2)/(1+R^2)$，$s=\sqrt{1-c^2}$，$-\pi/2\le\phi\le\pi/2$。与同一进度的赤道轨迹 $p_0$ 比较。冻结经典 RH 使实际非平凡零点取 $c=0$；偏离中线的复数用作标定输入。

`ARGUED` 只装一个有符号探头，并允许两种解释各选一套固定安装方位。测试侧沿 $(1,0,0)$，赤道侧沿 $(s,0,|c|)$，全程都读到 $s\cos\phi$。若完整记录基球方向，两个端点的球面角距分别为 $\pi-2\arcsin|c|$ 与 $\pi$。两份报告的逐帧角误差至少要达到 $\arcsin|c|/2$ 才能共报；同一方位下取各时刻的测地中点恰好取到。

在相机上装两根有序正交探头，把误差改用平面坐标的欧氏距离计。独立安装时，首次共报的逐帧误差为 $c^2/[2(2+\sqrt3s)]$。在赤道侧的探测平面内总能选出一根水平单位方向。沿它读出的赤道信号振幅为一；测试侧相应探头若有竖直分量绝对值 $z$，其振幅为 $s\sqrt{1-z^2}$，常量偏移绝对值为 $|c|z$。半圈内有过零点也有正弦波的绝对极值。用这两项限制配平误差，在 $z=|c|/(2+\sqrt3s)$ 时可令另一个坐标沿程完全相合。若两路必须共用安装方位，两坐标阈值升至 $(1-s)/2$。同一个半径信号能否由换视角而消失，取决于仪器存留的坐标和两次制备是否共享标定。[逐份误差下界与各方位的取等构造](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299897261)

`ARGUED / CERT` 如果右卦连仪器所读的纤维轴也能改变，基球的轨迹本身会变。八个原生右卦把 $i$ 各两次送到 $\pm j,\pm k$ 四个方向。隐藏一枚门时，这四个探头在单位半径上都拍出共面的点。对 $0<|c|<1$，横向探头的竖直分量随 $\cos(\delta+c\phi)$ 改变，水平分量含有频率 $1+c,1-c$，其中 $\delta$ 是未知的固定初相。最高频只来自水平坐标，因此没有仿射平面能容纳整条曲线。七张等间隔照片足以检验，基准侧甚至可以自行选择拍点。在 $c=4/3141$ 处，区间证书把共面性检验所需的快门数降到五张；四张的有向体积在初相平移 $\pi$ 时反号，总有一个初相使它归零。若隐藏两枚连续原生门，测试侧可以把探头送回 $i$，基准侧可以把探头送到 $k$ 并用初相调到相同纬度。两条纬圈半弧同速运动，一次固定方位配准便能使它们全程同读。报告门字把仪器轴送到平行类还是横向类，即可消除这种歧义。[原生卦枚举、共面性判别与双字同读构造](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299986042)

`ARGUED / CERT` 也可以直接改变探头的安装方向。《Omega 数学》第 14 章的赫维茨单位核保证原生卦旋子的归一化。对仪器的单位探头 $v=(v_1,v_2,v_3)$，任意原生右字的共轭只会对三轴作带符号置换。它能留下的最小横向长度是 $\sqrt{1-\max_j v_j^2}$。把探头装在体对角线上，可令该长度对每个字都等于 $\sqrt{2/3}$，达到所有安装方向的最优保证。非零横向分量会在标定曲线的水平坐标中留下频率 $1+|c|$。竖直分量仍随 $\delta+c\phi$ 改变，故加入轴向分量后仍无法共面。九次等距曝光足以应对任意长的固定原生门字。仪器必须能直接读取斜向探头，或能对其安装方向作额外标定。[赫维茨归一化的冻结声明](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) · [斜向探头的推导与九帧复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300152336)

`ARGUED / CERT` 在下面的快门实验中，探头固定在体对角线上，每种解释可取自己的原生门字、实验室方位和初相，三者在一次试验中均固定。快门先记录探头在一根固定检测轴上的有向投影，双轴实验再记录第二根垂直检测轴的投影。考虑一条带标定偏移 $c=4/3141$ 的外弧。把半程记作 $x=0$，令 $L=\pi/2$。可选取固定检测轴与初相，使标量曲线 $F(x)$ 关于中点对称，从峰值 $F(0)$ 严格降到端值 $F(L)$。单位半径一侧调节纬度和检测轴，便能给出 $F(L)+[F(0)-F(L)]\cos y$。沿每一半弧按同一读数配对，可得到光滑的相对时钟 $y(x)$。它在出发、半程、到达三处完全对齐，全程相对速率在 $0.9996129$ 和 $1.0010411$ 之间，两部单轴录像逐帧同读。若把同一试次截到 $Q=4096$、只含素数二的窗也当作线性标定的进度读数，这一对解释要同时交出相同的窗值，每份读数所需的最小绝对误差约为 $1.74\times10^{-7}$。[相对时钟的构造、素数窗单位与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300649263)

`ARGUED / CERT` 半程两侧再各登记一次，仍有一根固定检测轴能让整段录像同读。把上例的水平读数与竖直读数作单位向量投影，选择倾角使四分之一程处的读数相等。曲线关于中点对称，四分之三程也就同时对齐。在同一个 $c=4/3141$ 下，这对时钟的全程相对速率介于 $0.99993437$ 和 $1.00001663$。两台相机在五个刻度间的时差低于总时长的 $2.201\times10^{-6}$。若仍用同一素数二窗，要排除这对解释，逐份窗值误差就须小到约 $4.7\times10^{-9}$。如果每张照片都精确对时，包含两端的等距单轴快门最少要七次。六张照片容许两个半径给出相同的六个数。七张照片可把关于中点的半和与半差分开，每一组都限制了同一根检测轴的倾角，而两组要求彼此不相容。在这个标定点，每份原始坐标读数的绝对误差低于 $1.1584\times10^{-10}$ 时，七张照片仍能区分两个半径。[六帧反例、七帧推导与误差界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300774264)[五次对时的倾角、连续时钟与窗值阈值](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300717136)

`ARGUED / CERT` 靠近临界半径时，七帧读数还能分辨多小的偏移？对 $0<|c|\le1/256$，把两种半径的七帧读数全部解释为同一组报告，所需最小逐份误差 $\epsilon_7(c)$ 满足 $10^{-5}c^2\le\epsilon_7(c)<0.252c^2$。下界来自奇、偶两组残差对同一检测轴的约束。上界由竖直检测轴实现到这个精度，它只看到随偏移二次改变的高度。因此，将这类单坐标误差反推成最坏可隐藏的半径偏移，要取误差的平方根。[全邻域的二次误差界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300849056) 在充分靠近临界半径的一整个邻域，即使六个拍点可自由选在弧上，两种解释也都能用固定的探头方位给出相同读数。把六个时刻的标量插值为常项、基频与三个额外分量，调一个初相和两个方位分量就能使后三项同时消失。可选邻域对所有六点布局相同。[任意六个快门的同读构造](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300987618)

连续反馈也有同样的限制。若六帧含两端，下一次快门依此前读数连续选定，且对允许的全部历史严格递增，则对每个 $0<c\le1/780$，两种半径都能以各自固定的方位拍出相同的时刻和坐标。排定六点后，同读解的基准正弦随六点连续变化。用它的读数驱动快门，固定点就给出双方都能重现的记录。即使使用量程 $[-1,1]$ 的均匀八位编码，也有六个原始坐标全落在第 23 格的见证（从零编号）。[反馈的六帧下界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301787978)

精确读取首帧后再选时刻，五次曝光能否区分两种半径？保留两端和中点，另两帧放在 $\pm rL$，其中 $L=\pi/2$。对每个 $0<c\le1/780$ 和 $1/5\le r\le2/3$，两种半径各有固定安装，五帧同读且首值为 $-\sqrt{2/3}$。在 $c=4/3141$ 时可把内点放在任意 $0<r<1$，甚至可预先从 $[0.816,0.832]$ 任取 $m$，使两份记录同以 $-m$ 开头。因此相机读到这样的首值时，无论选哪一个 $r$，都存在一对安装完成相同的记录。[固定首值的构造](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302286417) · [覆盖全部内点的首值区间](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7303258969)

在同五个时刻用另一根垂直的单位轴同时拍摄，结果就不同了。取 $c=4/3141$ 和 $1/5\le r\le2/3$。两种半径的十个对应坐标中，总有一项真值之差超过 $3.891\times10^{-9}$。所以每份记录的每个坐标可容许 $1.9455\times10^{-9}$ 的绝对误差。单轴可与偶、奇两个残差同时正交，而两根正交轴要同时看不到这些残差，就要求两个残差落在同一条法线上。其叉积的严格下界给出上述分辨精度。[双轴分离与同试次素数窗的精度换算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7303258969)

若首帧能触发一个细阈值开关，六帧就能保证分辨。取 $c=4/3141$，以起点为零、终点为一，备好两张表。第一张将全程五等分，第二张取 $0,1/6,1/3,2/3,5/6,1$。六帧同读要求首尾坐标相等，基准侧的首值因而恰是受可实现纬度约束的常数项。两张表各只允许一个首帧幅值。首帧幅值超过 $0.815757654$ 就选第二张，否则选第一张，恰好避开各表能够同读的值。阈值本身可向任一侧偏移 $9\times10^{-9}$。[首帧幅值与两张曝光表](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301829181)

六帧开关的分辨力还取决于坐标的精度。阈值准确时，每帧绝对误差至多 $4.990\times10^{-14}$ 仍能保证分辨；误差容许到 $5.231\times10^{-14}$ 时，两种半径已有安装能交出同一份六帧报告。若阈值可有 $5\times10^{-9}$ 的设定误差，这两个界分别为 $2.369\times10^{-14}$ 和 $2.474\times10^{-14}$。后一组共报取阈值的正端偏移。两台仪器都以记录中的首帧选表，余下五帧各取两侧真值的中点。[误差的保证界与可实现的六帧报告](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302415617)

在同一试次中，用 $Q=4096$ 的素数二窗随实际弧进度触发曝光。把归一化实际弧进度记为 $t\in[0,1]$。预先标定窗心 $u(t)$，使整个行程中 $R_Q(u(t))=R_Q(-2)+Wt$，其中 $W=R_Q(2)-R_Q(-2)>0$。原始读数的触发残差至多为 $\eta$ 时，实际进度与目标进度相差至多 $\eta/W$。要求窗口在允许的时间内达到每一帧的目标读数，包括起点与末帧。每次曝光时，原始窗测量误差与触发判定容差之和至多为 $2.71\times10^{-17}$。另容许 $10^{-18}$ 的光学误差和 $10^{-19}$ 的独立归一化进度误差。用实际零点谱的两个窗端读数以及弧上坐标的速率界换算后，每帧的总坐标误差小于 $2\times10^{-14}$。[素数窗校时与精度](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302072893) · [逐帧误差换算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302141466)

### 哪些种子让双侧门沿同一大圆同向续行？ {#ou-bilateral-gate-continuation-fibers}

`ARGUED` 把八条有向体对角线写成单位虚四元数 $u_a=(\pm i\pm j\pm k)/\sqrt3$。令 $\alpha=\pi/3$，则归一化的八卦因子为 $r_a=e^{\alpha u_a}=(1+\sqrt3\,u_a)/2$。从任意单位种子 $X\in S^3$ 出发，把门的两个因子依次走成有向大圆弧。令 $P=r_aX$，$u=\bar X u_aX$，$v=-u_b$。第一段为 $Xe^{tu}$，第二段为 $Pe^{tv}$，两段各取 $0\le t\le\alpha$，终点为 $Q=r_aX\bar r_b$。这里的弧长来自乘积分解。将它用于编译后的门时钟或平面 S 弧，需要另行标定。[第 15.5.3 节的双侧门](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

在 $P$ 处，入射与出射的单位速度分别为 $Pu$ 和 $Pv$。于是转角 $\theta\in[0,\pi]$ 满足 $\cos\theta=\zeta=u\cdot v=u_a\cdot H_v(X)$，其中 $H_v(X)=Xv\bar X$。若沿第一段同向再走 $\alpha$，堆运算给出的终点为 $Q_*=P\bar XP=r_a^2X$。以种子和续行终点分别作参考，$\bar XQ=e^{\alpha u}e^{\alpha v}$ 和 $\bar Q_*Q=e^{-\alpha u}e^{\alpha v}$ 的实部给出两个有符号内积

$$
s=\langle X,Q\rangle=\frac{1-3\zeta}{4},\qquad
s_*=\langle Q_*,Q\rangle=\frac{1+3\zeta}{4}.
$$

相对于这两个参考态，AXIOM-Ω 的有符号得分分别为 $(1+s)/2$ 和 $(1+s_*)/2$。将内积平方得到射影保真度。用两项保真度的差即可在球面度量中反求转角。

$$
F=\kappa(X,Q)=\frac{(1-3\zeta)^2}{16},\qquad
F_*=\kappa(Q_*,Q)=\frac{(1+3\zeta)^2}{16},\qquad
\theta=\arccos\!\left(\tfrac43(F_*-F)\right).
$$

若两项保真度的绝对误差上限分别为 $\epsilon,\epsilon_*$，则估计值 $\hat\zeta=\tfrac43(\hat F_*-\hat F)$ 的绝对误差至多为 $\Delta=\tfrac43(\epsilon+\epsilon_*)$。将 $[\hat\zeta-\Delta,\hat\zeta+\Delta]\cap[-1,1]$ 的右、左端点依次取反余弦，即得转角的下、上界。同向续行恰在 $\zeta=1$，此时 $Q=Q_*$，$s=-1/2$。终点与种子正交恰在 $\zeta=1/3$，此时转角为 $\arccos(1/3)$。在 $X=1$ 处，$\zeta=2d_H(a,b)/3-1$，故两种条件分别选出 $d_H=3$ 的 $8$ 个门和 $d_H=2$ 的 $24$ 个门。

门的右因子取共轭，故源轴为 $v=-u_b$，沿 $u_b$ 读取的高度为 $u_a\cdot H_{u_b}(X)=-\zeta$。例如取 $u_a=v=(i+j+k)/\sqrt3$，种子 $1$ 与 $i$ 的固定轴读数均为 $H_i(X)=i$。绕 $i$ 共轭使 $j,k$ 变号，因此两个种子的 $\zeta$ 分别为 $1,-1/3$。二者的 $F$ 同为 $1/4$，有符号内积 $s$ 却分别为 $-1/2,+1/2$，续行保真度 $F_*$ 分别为 $1,0$。

取单位四元数 $A,B$ 使 $u_a=Ai\bar A$，$v=Bi\bar B$。写 $Y=\bar AXB=y_0+y_1i+y_2j+y_3k$，则 $\zeta=i\cdot(Yi\bar Y)=y_0^2+y_1^2-y_2^2-y_3^2$。在这组坐标中，第 15.5.3 节的平面权重 $\kappa_+(Y),\kappa_-(Y)$ 就是两个半径的平方，每条纬线的原像由它们确定。

$$
y_0^2+y_1^2=(1+\zeta)/2,\qquad y_2^2+y_3^2=(1-\zeta)/2.
$$

当 $-1<\zeta<1$ 时，原像是两个圆的乘积。与种子内积为零时，原像是半径为 $(\sqrt{2/3},\sqrt{1/3})$ 的环面。两段切向正交时 $\zeta=0$，得到等半径克利福德环面。两极 $\zeta=\pm1$ 的原像各退化成一条霍普夫核心圆，正极对应续行，负极对应原路折返。$F=1/4$ 的原像由续行圆和半径互换后的环面 $(\sqrt{1/3},\sqrt{2/3})$ 组成。

对全部种子比较，三种精确条件的最大门数不同。同向续行最多 $8$ 门，两弧切向正交最多 $16$ 门，起终重叠为零最多 $24$ 门。固定一条源线，将其旋转像的绝对分量排为 $a\ge b\ge c\ge0$。除以 $\sqrt3$ 前，四种有符号和的绝对值为 $a+b+c,a+b-c,a-b+c,|a-b-c|$。起终零重叠要求 $1/\sqrt3$，首项不能达到。后三项同时达到该值恰在体对角线上。因此四条源线一同达满时，旋转必在立方体群。群外的次大门数为 $18$，由 $192$ 个射影旋转取得。每个旋转将一条源送到体对角线，其余三像的绝对分量为 $((\sqrt5+1)/(2\sqrt3),(\sqrt5-1)/(2\sqrt3),0)$ 的排列。固定体对角线像后，另外三像只能形成两个有向坐标循环之一，各有三个保定向分配。

两弧切向正交则要求有符号和为零。每条源线最多配两个有向目标，但若其像是面对角线则有四个。由源线之间的点积，至多一条源能成为面对角线。固定它的像后，其余三像绕该轴的方位角相隔 $2\pi/3$。正交目标条件分别化为 $\sin t=\pm1/2$ 或 $\tan t=\pm\sqrt2$。三像至多有两个满足，取 $t=\pi/6,5\pi/6,3\pi/2$ 时恰有两个。源靶同取反使门数加倍，得 $16$。 [最大门数与取等见证](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299797851)

三种测试的门数全集也不同。同向续行允许 $0,2,8$ 门，两弧切向正交允许 $0,4,8,12,16$ 门，起终零重叠允许 $0,2,4,6,12,18,24$ 门。对于最后一种，若两条源的像各配两个目标，四面体补全关系会迫使另一个像成为体对角线。固定一个体对角像后，绕它转三分之一周同时置换其余三像和目标集，因此三像各有相同的配对数。若没有体对角像且只有一条源配两个目标，对八个锥面方程取模 $2\pi/3$ 可知，其他三源至多再配一个目标。若四条源各配一条目标线，则形成一次置换。复合立方体旋转化为恒等置换后，四个对角条件共同迫使出现体对角像，排除了起终零重叠恰有八门的情形。所列门数均可取得。 [门数全集与取值构造](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300102821)

固定门，若种子 $X$ 服从归一化 Haar 测度，旋转不变性使 $H_v(X)$ 在单位二球面上均匀分布。高为 $d\zeta$ 的球带面积为 $2\pi\,d\zeta$，故 $\zeta$ 在 $[-1,1]$ 上均匀，$s$ 在 $[-1/2,1]$ 上均匀。给定 $F=t$，落在该区间里的根 $s=\pm\sqrt t$ 分别给出 $\zeta=(1\mp4\sqrt t)/3$。$\Pr(F\le t)$ 等于 $[-\sqrt t,\sqrt t]$ 与该区间的交长除以 $3/2$（$t\ge0$），即

$$
\Pr(F\le t)=
\begin{cases}
0 & t<0,\\
4\sqrt t/3 & 0\le t\le 1/4,\\
(1+2\sqrt t)/3 & 1/4<t<1,\\
1 & t\ge1.
\end{cases}
$$

在 $t=0$ 处两根合并。在 $t=1/4$ 处负根到达 $-1/2$，此后只剩正根，到 $t=1$ 达到 $1$。该分布以 Haar 种子为前提。若按黎曼零点选种子，还需给出相应的取样律。

对全部 $64$ 个门，续行条件是 $H_v(X)=u_a$。任取一个解 $X_0$，全部解构成大圆 $X_0e^{tv}$，因为与 $v$ 交换的单位四元数恰为 $e^{tv}$。同时反转源轴与目标轴给出同一条圆上的两个门标签。在四条无向源体对角线上各选定一个方向，每个源轴定义一个霍普夫纤维化，八个有向目标在其中选出八条互不相交的纤维。不同族若在 $X$ 相交，其切线为 $\mathbb R Xv$ 与 $\mathbb R Xv'$，夹角为 $\arccos(1/3)$，故共有 $32$ 条不同的圆。

一个交点指定两条不平行的有向源轴及其像。两轴和它们的叉积唯一确定一个保定向旋转，所以每对不同的圆至多有一个射影交点。对点积 $+1/3$ 或 $-1/3$ 分别计数，有向体对角线组成的有序对各有 $8\cdot3=24$ 个。立方体的 $3!\,2^2=24$ 个保定向带符号坐标置换在每组上自由作用，因为固定一对轴的旋转必为恒等。因此作用也传递，任一可相交的两组轴对应都由唯一一个立方体旋转实现。

反过来，每个立方体旋转都为四条源轴各选定一个目标，故有四条圆经过它。共轭作用把 $X$ 与 $-X$ 映到同一旋转，每个旋转恰有这两个提升，因此 $24$ 个射影交点对应 $S^3$ 上的 $48$ 个有符号种子。旋转群在八条有向体对角线上传递，故每条圆经过 $24/8=3$ 个射影交点（六个有符号点）。每点遇到的另外三条圆在各点间互不重复，所以每条圆与九条别的圆相交，共 $32\cdot9/2=144$ 对。圆外、仅在一条圆上、在交点处的种子，其同向续行的门标签数依次为 $0,2,8$。

**有限转角容差下的续行。** 允许转角至多为 $\theta$，令 $r=\theta/2$。种子满足某门的容差条件，当且仅当到相应续接圆的射影球面距离至多为 $r$。单个圆管的 Haar 概率为 $\sin^2r$。当 $0\le\theta<\arcsin(1/3)$ 时，不相容圆管两两不交，所有交叠都落在 $24$ 个立方体旋转各自独立的邻域。每个交叠点将最近的入射方向计一次，再扣除其余重复计入的方向。最近的体对角线由节点处三个虚部坐标的符号决定。圆度量的 Hopf 坐标体积元为 $\rho\,d\rho\,dt\,da$。将一个圆管在其最近的两个八分体以外积分，再对四个方向求和，得到精确概率
$$
P(\theta)=32\sin^2r-\frac{24}{\pi^2}E(r),\qquad
E(r)=24\int_0^{\sin r}\rho\,d\rho
 \int_{-\pi/3}^{\pi/3}
 \arcsin\!\left(\frac{\sqrt2\,\rho\cos a}{\sqrt{1-\rho^2}}\right) da.
$$
特别地，$P(\theta)=32\sin^2(\theta/2)-(24\sqrt6/\pi^2)\theta^3+O(\theta^5)$。三次修正来自节点附近同一个种子同时满足多条续接圆的容差。 [圆管几何与体积计算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299380882)

**从实际零点制备种子。** 由[经典 RH 的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点的实部为 $1/2$。从正纵标 $\gamma\le T$ 中按重数均匀、独立抽取三次，各令 $U=\{\gamma\log6/(2\pi)\}$。对非素数幂 $6^j$ 应用一致 Landau 公式，再用 Erdős–Turán 不等式，得到区间差异 $D_T=O(1/\log T)$。将三次读数用作 Hopf 坐标的平方平面半径和两个相位，再左乘一个固定的单位四元数 $A$，使 $Ai\bar A=(i+j+k)/\sqrt3$。这样两条极纤维都与全部续接圆分离。固定其中两个坐标，角度不等式沿第三个坐标只给出有界个数的区间。使截面非空的另外两个坐标落在有限条投影曲线的 $O(r)$ 邻域内。逐次替换三个边缘分布，得到
$$
|P_T(\theta)-P(\theta)|=O\bigl(D_T(r+D_T)\bigr).
$$
若 $\theta$ 趋零且 $\theta^2\log T\to\infty$，实际零点制备仍保留 Haar 概率的三次修正。估计使用独立抽样及上述种子映射。 [零点抽样迁移的证明](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299380882)

`ARGUED` 对已知种子 $X$，令 $R=\operatorname{Ad}_X$。把两段有向圆弧在 $P$ 处的转角放宽到 $\theta\le\delta$，门标签 $(a,b)$ 便在 $\angle(Rv,u_a)\le\delta$ 时通过，其中 $v=-u_b$。设 $0\le\delta<\delta_0=\arcsin(1/3)$，记 $\gamma=\arccos(1/3)=\pi/2-\delta_0$。不同有向目标之间至少相隔 $\gamma$。由于 $2\delta<2\delta_0=\pi-2\gamma<\gamma$，每个有向源至多有一个目标通过。源与目标同时反向保持转角，故通过的标签成对出现。

若两条不同的无向源线上各有一个方向通过，可将其中一组源与目标同时反向，使有序源对 $x,y$ 的夹角为 $\gamma$。旋转保持夹角，而球面三角不等式使有序目标对的夹角与 $\gamma$ 至多相差 $2\delta$。体对角线的有向夹角只取 $0,\gamma,\pi-\gamma,\pi$，离 $\gamma$ 最近的另一取值相距 $2\delta_0$，所以目标夹角也等于 $\gamma$。由上面对有序对的计数，恰有一个立方体保定向旋转 $C$ 把两源送至各自的目标。若把上限也纳入容差，夹角就可能改变。取相隔 $\pi-\gamma$ 的两个目标，在连接它们的短弧上从两端各向内走 $\delta_0$，所得两点恰好相隔 $\gamma$。一个保定向旋转可把源对送到这两点，在 $\delta=\delta_0$ 时两者都通过。

以 $C$ 为参照，令 $E=C^{-1}R$，其主旋转角 $\tau\in[0,\pi]$ 就是 $R$ 到 $C$ 的 $\mathrm{SO}(3)$ 距离。设 $n$ 为单位旋转轴。单位向量 $z$ 的垂轴分量沿半径为 $\sqrt{1-(n\cdot z)^2}$ 的圆转过 $\tau$，故两方向间的弦长满足

$$
\|Ez-z\|=2\sin\bigl(\angle(Ez,z)/2\bigr)
=2\sin(\tau/2)\sqrt{1-(n\cdot z)^2}.
$$

对 $z=x,y$，弦长都至多为 $2\sin(\delta/2)$。矩阵 $xx^{\mathsf T}+yy^{\mathsf T}$ 在 $x+y,x-y$ 上的特征值分别为 $1+1/3,1-1/3$，在二者的正交补上为零。因此 $(n\cdot x)^2+(n\cdot y)^2\le4/3$，至少有一个平方投影至多为 $2/3$。代入弦长公式即得

$$
\tau\le\tau_\delta=2\arcsin\!\left(\sqrt3\sin(\delta/2)\right).
$$

沿短弧的角平分线 $n=(x+y)/\|x+y\|$，两个平方投影都等于 $2/3$。取 $E$ 绕此轴转过 $\tau_\delta$，则 $R=CE$ 的两个转角都恰为 $\delta$，上界取到等号。当 $\delta>0$ 时，取等要求两个平方投影之和达到最大特征值 $4/3$，故旋转轴必沿这条平分线。又因 $\cos\tau_\delta=3\cos\delta-2>2\sqrt2-2>\cos(\pi/4)$，故 $\tau_\delta<\pi/4$。不同立方体保定向旋转之间的最小距离为 $\pi/2$（绕面心轴转四分之一圈），其余立方体保定向旋转到 $R$ 的距离至少为 $\pi/2-\tau>\tau$。所以 $C$ 也是唯一最近的立方体保定向旋转。

固定任意 $0<\delta<\delta_0$，取 $n=(1,2,6)/\sqrt{41}$，取种子族 $X=e^{\tau n/2}$，让旋转角 $\tau$ 从 $0$ 增至 $\pi/4$。四条体对角线在 $n$ 上的平方投影为 $m^2/123$，其中 $m=3,5,7,9$ 来自 $|\pm1\pm2\pm6|$。由弦长公式，源方向与自身匹配恰在

$$
\sin(\tau/2)\le\frac{\sin(\delta/2)}{\sqrt{1-m^2/123}}.
$$

这四个阈值严格递增。因 $81/123<2/3$，最大者也小于 $\sqrt3\sin(\delta/2)=\sin(\tau_\delta/2)<\sin(\pi/8)$。在整个转动过程中，任一源方向移动的球面角至多为 $\tau$，其像到任何其他有向目标的距离至少为 $\gamma-\pi/4>\delta_0$，最后一个不等式来自 $\cos(\gamma-\delta_0)=4\sqrt2/9<\cos(\pi/4)$。每越过一个阈值便失去一对标签，故通过数依次取遍 $8,6,4,2,0$。

若先固定 $X,\delta$，再从 $0<\operatorname{Im}\rho\le T$ 的零点中按解析重数等权抽样，则经典 RH 六素数地址律为每个深度一地址赋予概率 $(1+O(1/\log T))/64$。将其对通过的 $N$ 个标签求和，通过概率即为 $(N/64)(1+O(1/\log T))$。零点在此选取门标签，几何转角由种子与标签确定。把转角换算成物理时长仍需时钟标定。[第 3 章的六素数门词频率](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

### 对数霍普夫步的有限平稳律 {#ou-log-hopf-stationary-laws}

`ARGUED` 在带符号的单位四元数上，令 $q=z_1+z_2j$，$U=|z_1|^2$。固定 $K>0$ 和步长 $t\ne0$，取 $h(U)=-(K/2)\log U$（$U>0$），并在 $U=0$ 处指定共同的有限值 $h(0)$。要求概率律在每个双侧门及 $F_t(q)=q\exp(ith(U))$ 下分别不变。轮圆 Haar 概率总是平稳。事实上，在 $0<U<1$ 写 $z_1=\sqrt U e^{i\alpha}$、$z_2=\sqrt{1-U}e^{i\beta}$，轮圆度量的三个对角元为 $1/[4U(1-U)],U,1-U$，故体积密度为常数。$F_t$ 固定 $U$，并将两角平移 $(th(U),-th(U))$。两个极端纤维的 Haar 测度为零，双侧门本身是轮圆等距变换。

令 $T$ 为 24 元 Hurwitz 单位群，$B$ 为 48 元二元八面体群。双侧门 $q\mapsto r_aq\bar r_b$ 的两因子都在 $T$ 中，因此保持 $B$ 中的两个 $T$ 陪集。固定右因子，复合一个门与另一个门的逆，可实现左乘 $r_a\bar r_c$。取 $r_c$ 为 $r_a$ 的相反体对角线所对应的因子，得 $r_a^2$。又有 $(1+i+j+k)(1+i-j+k)/4=i$，其中第二因子是某个卦因子的共轭。循环置换 $i,j,k$ 即得左乘 $j,k$，平方可得 $-1$。由 $r_a^3=-1$，左乘 $r_a^2$ 与 $-1$ 也给出左乘 $r_a^{-1}$。八个 $r_a$ 及其负元，连同 $\pm1,\pm i,\pm j,\pm k$，就是 $T$。故两个陪集各自是双侧门的传递轨道。

在 $T$ 上，$U$ 只有 $0,1/2,1$ 三个值。令 $\zeta=e^{i\pi/4}$，则 $B=T\cup T\zeta$，右乘 $\zeta$ 保持 $U$，故另一个陪集也恰有这三个值。圆 $\{e^{i\theta}\}$ 与 $B$ 的交是 $\langle\zeta\rangle$，因为其共轭作用是绕 $i$ 轴的立方体旋转，转角须为 $\pi/2$ 的整数倍。与 $T$ 的交是 $\{\pm1,\pm i\}$。对 $q\in B$，$F_t(q)$ 留在 $B$ 当且仅当 $\exp(ith(U))\in B$。因此，若 $\theta_1=(Kt/2)\log2$ 或 $\theta_0=th(0)$ 有一个不在 $(\pi/4)\mathbb Z$ 中，两个陪集都会有点被送出 $B$，因而没有支撑于 $B$ 的共同平稳概率律。若两角都在 $(\pi/2)\mathbb Z$ 中，每个陪集均被置换，其均匀律各自平稳。其余两角都在 $(\pi/4)\mathbb Z$ 中的情形，至少有一类 $U$ 使点跨越陪集。$F_t$ 在固定 $U$ 上可逆，故它置换 $B$。结合双侧门的传递性，$B$ 上唯一的共同平稳律是 48 点均匀律。[平稳律及例外步长的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310238760)

### 擦去门地址后，转角谱还能确定哪个旋转？ {#ou-anonymous-gate-turn-spectrum}

`ARGUED` 在同一个固定种子 $X$ 上，让每个有向门各报告一次两段弧在接点的转角。擦去地址，保留全部 $64$ 个值及其重数。若读出的是两项保真度，须先在同一个门内配对，算出 $s_{uv}=4(F_*-F)/3=u\cdot Rv$，再擦去地址。这里 $R=\operatorname{Ad}_X$，目标 $u=u_a$ 和源 $v=-u_b$ 都取遍八个有向单位体对角线组成的集合 $V$。若保留标签，$\sum_{v\in V}vv^{\mathsf T}=(8/3)I$ 给出 $R=(9/64)\sum_{u,v}s_{uv}uv^{\mathsf T}$。在下面的角域内，擦去标签仍可恢复到最近立方体节点的距离。

取最近的立方体保定向旋转 $C$，记 $E=C^{-1}R$ 的主转角为 $\tau$。对应于 $u=Cv$ 的八个转角至多为 $\tau$，其余转角由球面三角不等式至少为 $\gamma-\tau$，其中 $\gamma=\arccos(1/3)$。故在 $\tau\le\gamma/2$ 时，最大的八个余弦就是 $v\cdot Ev$ 这一组数值，端点的并列不影响读数。它们的均值 $M$ 由体对角线的二阶矩给出

$$
M=\tfrac18\sum_{v\in V}v\cdot Ev=\tfrac13\operatorname{tr}E,
\qquad \cos\tau=\tfrac{3M-1}{2}.
$$

即使不知道 $C$，也可以用读数确认适用范围。若精确读数在 $0\le\delta<\delta_0=\arcsin(1/3)$ 下至少有四个转角通过，每条无向源线至多贡献一对地址，故至少两条源线通过。由双线界，$\cos\tau\ge3\cos\delta-2>2\sqrt2-2>\sqrt{2/3}=\cos(\gamma/2)$。若排序后的各角误差至多为 $\epsilon$，只需第四小的报告角加 $\epsilon$ 仍不超过 $\delta$，便可沿用此判据。对所有转轴统一适用的半径 $\gamma/2$ 已经最优。取 $x,y\in V$ 满足 $x\cdot y=1/3$，绕 $x\times y$ 的方向将 $x$ 朝 $y$ 转过 $\gamma/2<\tau<\pi/4$。恒等旋转仍是唯一最近节点，$x$ 到自身的转角为 $\tau$，到 $y$ 的转角仅为 $\gamma-\tau$。于是最大八项的和严格超过八个自身匹配项的和。[两条源线的续弧界](appendix-a-hopf-fiber-clocks.md#ou-bilateral-gate-continuation-fibers)

在上述闭角域内，取 $\tau>0$，把 $E$ 的单位轴 $n$ 的三个坐标绝对值排为 $a\ge b\ge c$。每个匹配余弦 $s$ 满足 $s=\cos\tau+(1-\cos\tau)(n\cdot v)^2$。对最大八项各算 $t=\sqrt{3(s-\cos\tau)/(1-\cos\tau)}$，将每个数值的重数减半以合并对跖方向，所得四数从大到小为 $a+b+c,\ a+b-c,\ a-b+c,\ |a-b-c|$。写前三数为 $t_1,t_2,t_3$，即得

$$
(a,b,c)=\tfrac12(t_2+t_3,\ t_1-t_3,\ t_1-t_2).
$$

所以在这个角域内，留下的歧义可以说尽。独立地用立方体保定向旋转重标源、目标标架，只会重排谱。转置 $R$ 则交换两个地址指标。反过来，同谱必有相同的 $\tau$ 和相同的 $(a,b,c)$。移去各自的最近节点后，两轴相差一个带符号坐标置换。行列式为正时这就是立方体共轭，行列式为负时先反转轴（取转置），再作保定向共轭即可。$\tau=0$ 时只得到零距离，残余旋转没有确定的轴。

误差取决于仪器报告什么。设已知 $\tau\le T\le\gamma/2$，按大小匹配后每个角度的绝对误差至多为 $\epsilon$。排序不会放大逐项误差。用最小八个报告角的余弦求均值，将 $(3M-1)/2$ 的估计截入 $[\cos T,1]$ 再反演，则

$$
|\widehat\tau-\tau|\le L(T)\epsilon,\qquad
L(T)=\sqrt{\frac{2+\cos T}{1+\cos T}}.
$$

在未截断处，各角的偏导非负。记当前反演值为 $t$，则偏导之和为 $3\,\overline{\sin\theta}/(2\sin t)$，横线表示八项平均。由 $\overline{\sin\theta}\le\sqrt{1-M^2}$ 得到上界 $L(t)\le L(T)$。沿两份排序角度之间的线段积分，并在端点取连续极限，即得上式。绕坐标轴时八角相等，一起微调便达到这个局部斜率。若只报告有加性误差 $|\widehat M-M|\le\eta$ 的标量均值，同样截断后，角误差至多为 $\arccos(\max\{\cos T,1-3\eta/2\})$，因为余弦对同一角增量在零角处下降最少。零角处报告 $1-\eta$ 即达到此界，对固定 $T>0$ 其首项为 $\sqrt{3\eta}$。

保留全部 $64$ 个余弦则能在零角附近线性反演。取 $\tau<\delta_0$，把降序得分与节点处同序的 $1,1/3,-1/3,-1$（重数依次为 $8,24,24,8$）逐项相减，记差向量的欧氏范数为 $D$。首尾八项分别来自同向与反向匹配。中间两组到直角原有的角距均为 $\delta_0$，故各自保号。排序只在相同的基准值内重排，两次使用体对角线的二阶矩得到

$$
D^2=\sum_{u,v\in V}\bigl(u\cdot(E-I)v\bigr)^2
=\tfrac{64}{9}\|E-I\|_F^2=\tfrac{512}{9}\sin^2(\tau/2).
$$

若完整的报告谱与真谱按大小匹配后，每个余弦相差至多 $\eta$，则 $|\widehat D-D|\le8\eta$。以 $2\arcsin(3D/(16\sqrt2))$ 反演（先将输入截入已知角域对应的区间），角误差至多为 $(3/\sqrt2)\sec(\delta_0/2)\eta$。

一次直角折行就能让固定阈值的所有通过位与恒等旋转相同。取模长 $25$ 的三个四元数 $25,\ 20+15i,\ 16+12i+15j$，除以 $25$ 得圆单位 $S^3$ 上的 $x,y,z$。两段短弧和直达短弧的内积依次为 $u=v=4/5,\ w=16/25=uv$，故接角为直角，两路的书内对数钟同读 $-K_0\log(16/25)$。由 Gram 公式，直达与折行的输运保真度损失为 $1/82$。在共用的左平移标架中，先走折行输运再作直达的逆输运，其旋子正比于 $9+k$。把此标架的 $i,j,k$ 对准门所用立方体的三条坐标轴，取相对旋子 $X=(9+k)/\sqrt{82}$ 作门种子，与 $X=1$ 比较。前者的最近节点角为 $\tau=2\arctan(1/9)$，后者为零。前者八个自身匹配余弦均为 $121/123$，其余转角至少为 $\gamma-\tau$。固定 $\delta=\arccos(49/50)$，因 $121/123>49/50$ 且 $\tau,\delta<\delta_0<\gamma/2$，两种种子都恰好在 $u_a=-u_b$ 的八个地址通过。[直达与折行输运的 Gram 公式](appendix-a-arc-body-transport.md#ou-s3-transport-gram-deficit-transport)

两种种子连带标签的通过位都相同，故在任一共用的地址权重下，通过概率完全相等。由冻结的临界线定理 [@thm-ou-ch03-imported-rh]，非平凡零点全在临界线上。先固定种子与容差，再按解析重数抽取零点，已有的深度一地址律仅为每个标签给出 $(1+O(1/\log T))/64$ 的权重，这里的 $T$ 为零点高度上限。几何上测得的 $\tau$ 是 $\mathrm{SO}(3)$ 转角，单位 $S^3$ 上到最近节点的两个提升之中较近者的测地距离为 $\tau/2$。平面 S 分界弧的半径由其自身的长度标定给出。在实际圆弧体上，腰部的配准比较给出了一次与两次正交的等时例子。 [固定门词的六素数地址律](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words) · [一次与两次直角转弯](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram) · [实际体边界的联络](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport) · [实际边界的腰部路线](appendix-a-arc-body-transport.md#ou-waist-one-two-right-joins)

### 多个轴的点积能恢复符号吗？ {#ou-fiber-scalar-triad}

`ARGUED` 让两个制备各自转动一组相同的参考针。每根针只报告两个末方向的点积 $d_n=H_n(p)\cdot H_n(q)$。把相对旋子写成 $\bar p q=w+v$，其中 $v$ 是虚部。四元数共轭给出 $d_n=2w^2-1+2(v\cdot n)^2$。只读正交的两根针 $i,j$ 时，记 $A=(1+d_i)/2,\ B=(1+d_j)/2$。则 $t=w^2$ 的可达范围恰为

$$
\max(0,A+B-1)\le t\le \min(A,B).
$$

事实上，$v$ 的三个分量的平方分别为 $A-t,B-t,1-A-B+t$。在这个区间任选 $t$，都能取平方根构成一个单位旋子。加入 $k$ 针就得到 $w^2=(1+d_i+d_j+d_k)/4$。

若各单位针的权重 $a_n>0$ 的和为 $1$，定义 $D=\sum_n a_n d_n$ 及 $M=\sum_n a_n nn^\mathsf T$。由上式，估计量 $(1+3D)/4$ 相对 $w^2$ 的偏差等于 $(3/2)v^\mathsf T(M-I/3)v$。对所有旋子精确的充要条件是 $M=I/3$。固定 $|w|$ 时，最大绝对偏差为 $(3/2)(1-w^2)\|M-I/3\|_{\rm op}$，沿绝对特征值最大的特征向量即可达到。

这些针可分别旋转标定方向，记录每根针的回返点积。若实验同时保留八个带标签的原生读数，额外一根针可分辨原生读数相同的不同闭路旋转。两路共用一套安装与分别安装时，可容许的方向误差不同。[第九探针的选择与安装误差](appendix-a-arc-body-transport.md#ou-native-tangent-probe-calibration)

固定相对半角 $0<c\le\pi/6$ 后，还可以问相同的几点读数能否确定整条方向响应。采用[两段正交轴旋转的同钟标定](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-native-orthogonal-turn-clock)，把折线末端写作 $q=e^{dU}$，其中两腿各长 $a$、$d=\arccos(\cos^2a)$。直弧沿同一合成轴行进至 $p=e^{2aU}$。两路同速走完相同弧长 $2a$，而相对半角 $c=2a-d$ 随 $a$ 从零增至 $\pi/4$ 严格增至 $\pi/6$。把整对路径共同旋转，可以在保持时钟与 $c$ 的同时改变相对轴。探针标架在比较这些制备时固定。

`ARGUED` 写 $\bar p q=\cos c+\sin c\,u$，其中 $u$ 为单位虚轴。令 $P=uu^\mathsf T$、$g=2\sin^2c$，则 $d_n=1-g+g\,n^\mathsf T P n$。全方向读数确定投影矩阵 $P$，即无向轴。若 $\bar p q$ 的轴分别沿 $i$ 和 $j$，四条体对角针均给出 $1-2g/3$，沿 $i$ 的读数却分别为 $1$ 和 $1-g$。

对所选针集 $N$，在无迹对称矩阵空间上写 $A_N(D)=(n^\mathsf T Dn)_{n\in N}$。两条无向轴可以有相同报告，当且仅当核中有非零奇异矩阵。这样的矩阵有谱 $(t,-t,0)$，除以 $t$ 就是两个正交轴的投影之差。若至多测三针，五维空间里至少留下二维核。核中可逆矩阵与其相反数的行列式异号，在核内沿不经过零矩阵的半圈相连，必经过一个奇异矩阵。四针足够的条件是核恰由一个可逆矩阵张成。这个判据采用了给定秩约束时的层析方法。 [Heinosaari、Mazzarella 与 Wolf，命题 4–5](https://arxiv.org/html/1109.5478#S3.SS2)

把 $(1,1,1),(1,-1,1),(-1,1,1),(7,1,5)$ 各自归一化作为四针。前三针的零差方程使三个非对角元为零，第四针给出 $49D_{11}+D_{22}+25D_{33}=0$。结合迹零，核恰由 $K=\operatorname{diag}(1,1,-2)$ 张成。若只从三条坐标轴和四条体对角线选针，四针始终留下奇异差矩阵。至多一条坐标针时，两个未测坐标轴同报。两条坐标针配两条体对角线时，取对角为零，三个非对角元组成的向量垂直于两行符号。两行的叉积恰有一个零分量，使行列式为零。三条坐标针配一条体对角线时，只要用两个非对角元抵消该行，也得到奇异矩阵。两条坐标针加任意三条体对角线则张满全部五维，因此这两个原生方向轨道内最少需要五针。

四针的行 Gram 矩阵是 $G_{rs}=(n_r\cdot n_s)^2-1/3$。直接代入给出 $G-I/16$ 正定，因此 $A_N$ 在 $K$ 的正交补上的最小奇异值大于 $1/4$。两根确定轴的差 $D=P-P'$ 有 $|\langle D,K\rangle|=3|D_{33}|\le3\|D\|_{\rm F}/\sqrt2$，且 $\|K\|_{\rm F}=\sqrt6$，故 $D$ 到核的距离至少为 $\|D\|_{\rm F}/2$。若两组四针报告的欧氏距离为 $\delta$，投影矩阵的 Frobenius 距离至多 $8\delta/g$，任意新方向上的原始读数差至多 $4\sqrt2\,\delta$。若每次制备的轴可以随机变化而仪器只保存均值，则四针同报还允许一个确定轴沿 $k$，另一制备在 $i,j$ 两轴间等概率选取。两者的二阶矩之差为 $-K/2$，沿 $k$ 的读数相差 $g$。

`MODEL` 取经区间认证的非平凡零点，其正纵坐标 $\gamma$ 接近 $14.134725$。经典黎曼猜想的冻结定理给出 $\rho=1/2+i\gamma$。把凯莱相位 $(\rho-1)/\rho$ 的正实部平方根用作相对半角标定，得到 $c=\arctan(1/(2\gamma))$ 和 $g=2/(4\gamma^2+1)$。此时上述同钟制备的四针体对角读数仍完全相同，遗漏的坐标针读数差介于 $0.00249$ 与 $0.00250$。把零点标签用作角度是给定的仪器标定。[认证高度区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) · [经典黎曼猜想的冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

相同标架若能跨多次相干调用保持，可用[未知高度的返回判别](appendix-a-two-shape-tangent-clocks.md#ou-untagged-coherent-hopf-returns)定量比较同一条路径与折线路径。

再让参考制备固定为 $p=1$，连续观察所有针的点积，并在开始时标定 $w$ 的正号。在 $-1<t<1$ 上令 $b(t)=e^{-1/t^2}$，取 $b(0)=0$。两条单位旋子路径均写成 $q=w+\sqrt{1-w^2}\,i$，第一条取 $w=b(t)$，第二条在 $t\le0$ 取 $b(t)$，在 $t>0$ 取 $-b(t)$。两条路径均光滑，并在每一时刻给出完全相同的逐针点积，却在 $t>0$ 给出不同的有符号得分 $(1+w)/2$。若额外要求 $w$ 在一个连通时间区间内实解析，并在某一非零读数处标定符号，则解析恒等定理使整条路径的符号延拓唯一。实际仪器能否满足这种约束，需要独立论据。

**共同空间、观测截面与作用类。** 取 $M=\mathbb R_t\times\mathrm{Sp}(1)$，后者用 $q=(1+jz)/\sqrt{1+|z|^2}$ 标定为 §38.18 的 Clifford--Hopf 单位旋子，度规为 $-dt^2+g_{a,b}$，其中
$g_{a,b}(q(xi+yj+zk),q(xi+yj+zk))=b^2x^2+a^2(y^2+z^2)$。固定初态 $q_0$ 的两种端点观测写成
$$
O_H=(T,\tau(T),H_i(q(T))),\qquad
O_S=(T,\tau(T),q_0^{-1}q(T)),
$$
其中 $H_i(q)=qi\bar q$，$\tau(T)=\int_0^T\sqrt{1-\lVert\dot q\rVert_{g_{a,b}}^2}\,dt$。共同左作用 $q\mapsto gq$ 是等距的，若基球坐标也随 $g$ 共轭，则 $O_H$ 只作同一坐标搬运而 $O_S$ 的相对旋子不变。端点映射 $H_i$ 的等值集是整条 $qU(1)_i$ 纤维。给定起点 $q_0$、坐标时 $T$ 与固有时 $\tau$ 后，$O_H$ 的可能终点是该纤维与这三项条件下可达集的交。对整条路径作右乘搬运时，起点也随之搬运。$O_S$ 的带符号相对旋子配合 $q_0$ 唯一确定终点。若 $q,-q$ 均可达，射影读数仍将二者认同。把双侧门写成 $q\mapsto Lq\bar R$，要求它在全部输入上等于右乘 $-i$ 时，只有 $(L,R)=(1,i)$ 与 $(-1,-i)$ 两个同一作用的标签；只固定一个输入则有稳定子族。因此“唯一”必须指全输入算子作用类。以下比较的是同一 $T$、同一终点纤维校准、同一 $\tau(T)$ 和带符号终端旋子，途中基球位置和 $\tau(t)$ 仍是更细观测。

### 哪些带符号相位能恢复双侧原生门地址？ {#ou-native-triangle-phase-address}

`ARGUED / CERT` 取双侧门编码中的一个原生门 $G(q)=u q\bar v$，其中 $u=(1+b_L)/2$、$v=(1+b_R)/2$，而 $b_L,b_R\in\{-1,1\}^3$ 是虚四元数坐标中的左右地址。因为 $G$ 正交且 $G^3=I$，三点 $q_0=q,q_1=Gq,q_2=G^2q$ 的两两带符号内积同为 $c$。一次逆门和两次正门都到达 $q_2$，分别走直接短弧和经过 $q_1$ 的两段短弧。取 $0\le c<1$，写 $\ell=\arccos c$。每条弧都长 $\ell$。平面的零–$\pi$ S 弧比较提示应分别登记弧长标定和沿路搬运读数。[双侧门与 S 弧（§38.18）](https://github.com/the-omega-institute/trureturing-books/blob/8921a429ca1c47c0f619bc11e22e331286f67668/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

对单位虚四元数 Hopf 轴 $n$，取 $H_n(q)=qn\bar q$。从 $x$ 到 $y$ 的短弧为 $x\cos s+(y-cx)\sin s/\sin\ell$，其左平凡化切向量恒定，联络系数为 $n\cdot\operatorname{Im}(\bar xy)/\sin\ell$。逐腿抵消竖直相位，再按固定顺序比较两个终点 lift，得到

$$
\Delta(n)=\frac{\ell}{\sin\ell}\,n\cdot A,\qquad A=\operatorname{Im}(\bar q_0q_1+\bar q_1q_2-\bar q_0q_2).
$$

以 $\bar q$ 左移，设 $d=\bar q b_L q$ 和 $U=(1+d)/2$。三点变成 $1,U\bar v,\bar U v$。$A$ 中首末两项的虚部之差为 $(d-b_R)/2$。中间乘积为 $v\bar U^2v=-vUv$，其虚部为 $-d/2-(1-d\cdot b_R)b_R/4$。由 $c=(1+d\cdot b_R)/4$ 得 $A=-(1-c)b_R$ 和 $\Delta(n)=-a\,n\cdot b_R$，其中 $a=\ell\tan(\ell/2)$。

在该范围内相位幅度至多为 $\sqrt3\pi/2<\pi$。两路终点的水平 lift 及其诱导旋转标架相等，当且仅当 $n\cdot b_R=0$。即使种子和弧长改变，相位方向仍由右地址给出。

对已标定分支的实值带符号相位，令 $M$ 的 $m$ 行为单位观测轴。按固定顺序调正符号后，理想报告是 $aMb_R$。最近角判别只用方向。若 $p=Mb$ 与 $q=Mb'$ 的夹角为 $\theta$，两者到等角平面的距离为 $\|p\|\sin(\theta/2)$ 和 $\|q\|\sin(\theta/2)$。较小者至多为 $\|p-q\|/2$，仅当两者长度相等时取等号。若两个字仅有一个坐标不同，后一量就是对应列的范数。三个列范数的平方和为 $m$，故最短列给出 $\sqrt{m/3}$ 上界。

当 $m\ge3$ 时，紧框架 $M^{\mathsf T}M=(m/3)I$ 达到该界。所有报告向量的长度均为 $\sqrt m$，汉明距离为 $h$ 时半角正弦的平方为 $h/3$。最优时每条翻转一个坐标的边都连接等长向量，所以 $\|Mb\|^2$ 在符号立方体上恒定。其 $b_i b_j$ 项系数迫使 $M^{\mathsf T}M$ 的非对角元为零。取高度为 $1/\sqrt3$ 的纬线上等间隔的单位轴，对每个 $m\ge3$ 都得到紧框架。锐欧氏误差半径为 $a\sqrt{m/3}$。取最短边的中点，即使判别器已知幅度也得到同一上界。若按圆周相位计误差，将三个坐标轴各测 $k$ 次，则对 $m=3k$ 达到 $a\sqrt{k}$。不同地址在幅度 $a,a'\le\pi/2$ 下的报告间距至少为 $\sqrt{k}(a+a')$，相应半径的开球互不相交。

两个轴已足以恢复右地址。取 $n_\pm=(9,\pm5,\pm8)/\sqrt{170}$。两读数取和与差再除以 $\sqrt2$，单位幅度的结果是 $(9b_1,5b_2+8b_3)/\sqrt{85}$。设 $\beta=\arctan(1/3)$，一个半平面的四个方向为 $-3\beta,-\beta,\beta,3\beta$。三个相邻间距都是 $2\beta$，到另一半平面的末段间距是 $\pi-6\beta$。最短角平分线距离为 $3/\sqrt{85}$，故欧氏误差小于 $3a/\sqrt{85}$ 时可判别。所有两轴设计中的全局最优值仍开放。

整个双侧门字也可由两个带符号报告恢复，每种联络各测一次。对三顶点取四元数共轭会交换 $u$ 与 $v$，所以共轭三角上的右相位以同一 $a$ 读取 $b_L$。分别让左轴平行于 $(4,7,21)$，右轴平行于 $(7,9,20)$。两组点积绝对值为 $2\{5,9,12,16\}/\sqrt{506}$ 与 $2\{2,9,11,18\}/\sqrt{530}$，十六个正比值互异。计入两坐标的符号后，64 个门字给出 64 条不同的有向射线。复算核对了 2,016 对，证实小于 $19a/1000$ 的误差下仍可作最近角判别。若报告只含固定一侧的一个带符号相位和共同重叠 $c$，且种子可以随门字变化，另一侧地址仍不唯一。因为共轭 $b_L$ 可遍历半径为 $\sqrt3$ 的球面，各门字都能用合适的实单位种子实现同一个 $c$。

由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，在正零点纵坐标 $\gamma$ 处指定 Cayley 半角 $\ell=\arctan(1/(2\gamma))$。于是 $a=1/(8\gamma^2)+O(\gamma^{-4})$。圆弧长度为 $\gamma^{-1}$ 阶，分辨地址的相位误差半径为 $\gamma^{-2}$ 阶。在指定零点处精确制备有理种子仍受独立的算术条件约束。

## 有限纤维变速率下的同钟区间 {#ou-fiber-clock-finite-slew}

[有限纤维变速率下的同钟区间](appendix-g-s-arc-common-native-readout.md#s-arc-clock-finite-slew)

### 两路同时补相且始末纤维静止 {#ou-fiber-clock-rest-cap}

[两路同时补相且始末纤维静止](appendix-g-s-arc-common-native-readout.md#s-arc-clock-rest-cap)

## 用基球位置分辨同钟的 S 弧和外半圆 {#ou-s-arc-ordered-hopf-tracks}

[用基球位置分辨同钟的 S 弧和外半圆](appendix-g-s-arc-common-native-readout.md#s-arc-ordered-base-tracks)

### 平面计时、弧体固有时与原生门可达性 {#ou-s-arc-actual-spindle-metric}

[平面计时、弧体固有时与原生门可达性](appendix-g-s-arc-common-native-readout.md#s-arc-actual-spindle-metric)

[S 弧限域急性门词、最短时钟及其谱](appendix-g-s-arc-common-native-readout.md#ou-s-arc-confined-acute-words)。

## 四项读数能多精确地恢复高度？ {#ou-four-exposure-box-height}

`ARGUED` 取临界线坐标 $W(h)=((h^2-p)/(h^2+p),2h\sqrt p/(h^2+p))$，其中 $p=(\lambda/2)^2>0$。在地址 $1,30,1001,30030$ 各作一次单门曝光，四项读数共享未知右相位。校准已知符号后，记录为 $uW(h)^{\mathsf T}$，其中 $u$ 是单位相位向量。每项报告的绝对误差至多为 $\epsilon$。制备取实际零点时，冻结定理 [@thm-ou-ch03-imported-rh] 给出 $\rho=1/2+ih$。代入已标定的霍普夫读数即得 $W(h)$。 [临界线高度读数](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

对候选高度 $x,y$，设 $D=W(y)-W(x)$、$S=W(y)+W(x)$、$A=\|D\|_2$、$B=\|S\|_2$。高度 $y$ 的相位向量 $u$ 和高度 $x$ 的相位向量 $v$ 可以不同。写成 $u=ce+sf$、$v=ce-sf$，其中 $e,f$ 为正交单位向量，$c,s\ge0$ 且 $c^2+s^2=1$。记录之差可写为 $ceD^{\mathsf T}+sfS^{\mathsf T}$。每列的最大绝对坐标至少为其欧氏范数除以 $\sqrt2$。令 $t=c^2$，则最大的列范数平方是两个仿射函数 $tD_i^2+(1-t)S_i^2$ 的最大值。其最小值在端点或平衡点 $t=B^2/4$ 取得。由于 $D,S$ 正交且 $A^2+B^2=4$，平衡点的两列正交且等长，长度为 $AB/2$。在端点，各非零列同向或反向。两种情况下，旋转 $e,f$ 使各列沿对角线，即可实现逐项下界。若 $A$ 或 $B$ 为零，取相同或相反的相位即可得到相同记录。因此最小盒距离为

$$
\frac{1}{\sqrt2}\min\{\|D\|_\infty,\ \|S\|_\infty,\ AB/2\}.
$$

对互反高度 $xy=p$，取 $W(x)=(-k,j)$、$W(y)=(k,j)$，其中 $k,j>0$。盒距离为 $\sqrt2\,kj$。距离不超过 $2\epsilon$ 时，两份闭误差盒相交。等号处可共享一对最近记录的中点。 [一般盒距离](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289645403) · [互反高度的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7288512255)

在高度带 $[H,2H]$ 上给定目标高度差 $Hd$，其中 $0<d\le1$，令 $t=d/(4-d)$。任一点对的弦长满足 $A\le2(y-x)/(y+x)\le2/3$。第一项界由 $(p+x^2)(p+y^2)-p(x+y)^2=(p-xy)^2$ 给出，两个高度不同时恰在 $p=xy$ 取等。一般盒距离不超过 $A\sqrt{1-A^2/4}/\sqrt2$，而此式在 $A\le2/3$ 的范围严格递增。因此顶端对 $H(2-d),2H$ 把可保证的距离限制在 $\sqrt2\,t\sqrt{1-t^2}$，只有在 $p=H^2(4-2d)$ 才能达到该界。

取该尺度，临界线 $k$ 坐标的割线界给出每一对合格高度的 $\|D\|_\infty\ge2t$，也给出 $A\ge2t$。由 $A\le2/3$，和向量满足 $\|S\|_\infty\ge B/\sqrt2\ge4/3$。距离公式的三项都达到所需下界，顶端对实现等号。高度差大于 $Hd$ 时，由 $k$ 坐标的严格单调性，割线界也严格，故盒距离严格更大。 [割线界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285122865)

当 $0<\epsilon\le2/9$ 时，令 $t_\epsilon=\sqrt{(1-\sqrt{1-8\epsilon^2})/2}$、$d_\epsilon=4t_\epsilon/(1+t_\epsilon)$。相差 $Hd_\epsilon$ 的顶端对在任何尺度都可共享报告，因为其最佳盒距离等于 $2\epsilon$。选取 $d_\epsilon$ 对应的最佳尺度后，与同一报告兼容的紧高度集合不能含距离更远的点对。取极端兼容高度的中点，即达到最坏误差 $Hd_\epsilon/2$。零噪声时可以精确恢复高度。当 $\epsilon\ge2/9$ 时，带端点在任一尺度均可共享报告，返回带中心达到误差 $H/2$。 [连续高度的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289894566)

另见 [任意带宽的四项读数与闭误差反演](appendix-g-native-phase-readouts.md#ou-four-exposure-wide-band)与[制备之间的右相位重置](appendix-g-native-phase-readouts.md#ou-fiber-clock-exposure-resets)。

[实际圆弧体注册与切标架输运](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection) 延续几何构造与精确法线时钟。

## 极小圆弧体的全局有理射影反射 {#ou-revolved-projective-reflection}

见[极小圆弧体的全局有理射影反射](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection)。

### 边界注册与原生平稳观测 {#ou-boundary-native-observation}

见[边界注册与原生平稳观测](appendix-a-actual-body-transport.md#ou-boundary-native-observation)。

### 几何反射与原生路径配对 {#ou-boundary-native-geometric-reflection}

见[几何反射与原生路径配对](appendix-a-actual-body-transport.md#ou-boundary-native-geometric-reflection)。

## 实际边界上的法线输运

同一起点出发的直达与折行路径，可以依次比较边界输运、旋子表示、时钟和 Gram 亏损。

- <a id="ou-actual-body-holonomy"></a>[短正交双路的实际边界输运](appendix-a-actual-body-transport.md#ou-actual-body-holonomy)
- <a id="ou-body-normal-bilateral-rotor"></a>[实际法线联络的双侧有理旋子](appendix-a-actual-body-transport.md#ou-body-normal-bilateral-rotor)
- <a id="ou-body-normal-right-join"></a>[实际圆弧路径上的精确法线正交接合时钟](appendix-a-actual-body-transport.md#ou-body-normal-right-join)
- <a id="ou-s3-transport-gram-deficit"></a>[Gram 行列式度量直达与折行切标架输运之差](appendix-a-actual-body-transport.md#ou-s3-transport-gram-deficit)

## 用共轭类与纤维探针辨认四分之一转分支 {#hopf-native-component-probes}

<a id="hopf-probe-quarter-class-coherent-query-count"></a>

**若测站以自旋门作用在探针上，要查询多少次才能分出一对已知候选？** `MODEL` 以标准二维酉表示编码两个无噪声单位四元数 $p,q$。已知这两个候选，给出其中一个的黑箱。全局符号不影响对应量子信道，取 $\delta=\arccos|\langle p,q\rangle|\in(0,\pi/2]$。两相对本征相位可取为 $\pm\delta$。允许相干探针、无噪声控制及末端联合测量。

`ARGUED` 最少需要 $N_*=\lceil\pi/(2\delta)\rceil$ 次查询来完美分辨。当 $N<N_*$ 时，等先验最小错误率为 $(1-\sin(N\delta))/2$。对任何单次输入，即使带辅助系统，两输出纯态夹角也至多为 $\delta$，因为相对门的期望是 $e^{i\delta},e^{-i\delta}$ 的凸组合，绝对值至少为 $\cos\delta$。把两种自适应电路逐次替换为对方的门，纯化测量并用射影角的三角不等式，最终夹角至多 $N\delta$。并行使用 $N$ 次时，可在全正与全负两个本征张量上各给一半概率，达到内积 $\cos(N\delta)$。阈值处 $\pi/2\le N_*\delta<\pi$（$\delta=\pi/2$ 时取单次）。两端本征相位的平均实部非正，而中间一对相位的平均实部非负：偶数次时可取零相位，奇数次时取 $\pm\delta$。适当加权可使内积为零。这给出可实施的并行测量。

对于[分母至多为 $B$ 的跨分支候选](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-two-station-distance)，令 $O$ 为上限内最大奇数，$T$ 为上限内最大模四余二数。将任意测站换成对跖点保持分支和分母，故最小射影角为 $\delta_B=\arccos(1-1/(OT))$。于是在所有已校准的跨分支二选一问题中，最难一对的查询数为 $\lceil\pi/(2\delta_B)\rceil\sim\pi B/(2\sqrt2)$。例 $B=14$ 时，$\cos\delta_B=181/182$，15 次相干调用可完美分开。若另行限制每次制备独立的最优单次纯探针，$N$ 个输出的内积为 $(181/182)^N$。即使保留末端联合测量，也需要 151 次才能把等先验错误率降至 $5\%$。这些次数适用于已知两候选的实验。

<a id="hopf-probe-quarter-hopf-axis-parity"></a>

**丢弃旋子的纤维相位，只留下它把 $i$ 送往的方向，还能读出正交分支吗？** `ARGUED` 对有符号有理单位四元数 $q$ 读 $v=q i\bar q$。将纯单位 $v=(A i+B j+C k)/D$ 约到最小正公分母。$D$ 必为奇数，$A,B,C$ 中恰有一个奇数：三个平方模四的和不能在有奇项时为零，而范数一又迫使它们中恰一项为奇。在 $i,j,k$ 三个位置出现奇数，分别对应 $q$ 属于[三个正交分支](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-rational-quarter-components)中的 $K,HK,H^2K$。对于 $q\in K$，模二约化后 $q$ 是四个坐标单位之一，其共轭作用固定 $i\bmod2$。再左乘 $H=(1+i+j+k)/2$ 使输出虚坐标循环 $i\to j\to k\to i$。将方向整体取负保持这一判别。这是对精确有理坐标的读数。

哪些方向确实能由这样的旋子产生？写 $v=x i+y j+z k$。若 $v\ne-i$，令 $g=(1-v i)/2$，则 $g i=v g$，$N(g)=(1+x)/2$。所有非零有理解 $q i=vq$ 恰为 $g c$，其中 $c$ 是交换 $i$ 的非零有理复数。范数一的解存在，当且仅当 $(1+x)/2$ 是两个有理平方的和，因为高斯有理数的范数在取逆下封闭。正有理数满足此条件，当且仅当每个模四余三素数的赋值都是偶数；清分母再用整数的两平方和分类即可。$v=-i$ 时直接取 $q=j$。例如 $v=(i+2j+2k)/3$ 是有理单位方向，但 $(1+x)/2=2/3$ 在素数三处的赋值为奇数，从 $i$ 出发没有有理单位提升。[冻结的两平方和分类](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization)

<a id="hopf-probe-quarter-hopf-dark-zero-budget"></a>

**要做多少次暗端口试验，才能分辨霍普夫轴的小偏转？** `MODEL` 取参考旋量 $1$ 和另一制备 $q=(D-1+b i+j+k)/D$，其中 $b$ 为正奇数，$D=(b^2+3)/2$。其范数为一。沿 $i$ 测量布洛赫方向为 $v=q i\bar q$ 的量子位，暗端口概率为 $u=(1-v\cdot i)/2=2/D^2$。另一台仪器接受单独标定的延迟输入，参考制备取零，另一制备取 $u$。每轮独立试验都从指定的宽度一泊松零点谱重抽一个有符号纵坐标。以 $F$ 记其余弦均值，暗端口概率为 $P=(1-F(u))/2$。两种实验的理想参考都只会出亮。两种制备等先验时，只要出现一次暗结果，最优判别便选另一制备。若其暗概率为 $p>0$，固定做 $m$ 轮的平均误判率为 $(1-p)^m/2$。[单轴观测](#hopf-probe-quarter-hopf-axis-parity)

`CERT` 下表给出平均误判率至多 $5\%$ 的最少轮数，区间表示该最少轮数的上下界，含两端。目录按前 10,142 对零点自身的总质量归一化。

| 制备 | 直接测轴 | 目录延迟 | 完整谱延迟 |
|---|---:|---:|---:|
| $b=5$，$D=14$，$u=1/98$ | 225 | 13 | 12 |
| $b=49$，$D=1202$，$u=1/722402$ | 1,663,391 | 10,869,425 | 25,263–25,451 |

将每个已列正纵坐标圈在半径 $3\cdot10^{-9}$ 的区间内，令 $w_\gamma=2/(1+\gamma^2)$，对 $w_\gamma\sin^2(\gamma u/2)$ 求和，再除以前缀质量。完整谱使用 $S=1/8$ 的端点标定和已有的正格林核。令 $C=\cosh S$，对其正则源项 $f$ 使用同一组初等不等式，得到
$$
-1.84<-2\cosh(S/2)+\frac1{4C}-\frac{7SC}{12}
\le f(x)\le-2+\frac{e^{S/2}}4+\frac{SC}{12}<-1.72 .
$$
格林核对 $f$ 的积分因此介于 $-1.84J$ 与 $-1.72J$ 之间，$J$ 为该核对常数一的积分。代入得两行完整谱暗概率依次落在 $(0.1755479,0.1775390)$ 和 $(0.00009047057,0.00009114311)$ 内。用概率区间的原精度计算 $\lceil\log10/[-\log(1-p)]\rceil$，再舍入展示的概率端点。[格林核与端点标定](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hurwitz-pell-full-spectrum-sample-bracket)

`ARGUED` 固定探测器仅凭一份未知输出量子位，能取得这样的增益吗？令 $E$ 为暗结果的效应算子，$\lvert+i\rangle$ 为亮参考态。参考态的暗概率为零，由正性得 $E\lvert+i\rangle=0$。再由 $0\le E\le I$ 得 $E\le I-\lvert+i\rangle\langle+i\rvert$。故这一量子位上的最大暗概率恰为 $u$，沿轴直接测量即达此界。$D=14$ 时，同一损失 $1/98$ 对应的完整谱暗概率超过 $0.175$。其轮数预算以制备端另行提供延迟为条件。

## 角分辨率、有理轨道与重复霍普夫测量 {#hopf-native-station-resolution}

<a id="hopf-probe-quarter-hopf-two-station-resolution"></a>

**两端测站都可以移动时，单轴读数会把两个不同分支拉得多近？** `ARGUED` 在[单轴夹角公式](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-hopf-fixed-resolution)中以相对旋子 $r=\bar p q=(a+bi+cj+fk)/m$ 代替 $q$。若两端分母的奇数部分为 $d,e$，则 $m\mid M=2de$。四个分子均为奇数，故两条无向轴的最短弦长至少为 $\sqrt8/M$。在两端分母均至多为 $B$ 的条件下，$C_0$ 与任一非平凡类间的最小轴夹角为 $(\sqrt8+o(1))/B^2$，两个非平凡类间则为 $(2\sqrt8+o(1))/B^2$。

为达到首项，取 $b^2+3=4de$，则 $r=(M-1+bi+j+k)/M$ 的范数为一，夹角为 $2\arcsin(\sqrt2/M)$。其实部具有全分母 $M$，故[Hurwitz 整环的因子分解构造](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-two-station-distance)可将它分配到指定的两端高度；共轭可交换非平凡的相对分支。两个非平凡类的情形取 $d=n^2+n+1,\ e=n^2-n+1,\ b=2n^2+1$。选最大的 $n$ 使 $2d\le B$，则两端高度均为 $B-O(\sqrt B)$，得到 $M\sim B^2/2$。

在一端分母为奇数的情形，取 $u^2-2v^2=-1$ 的正奇数解，使 $v$ 与 $B^{1/6}$ 同阶。这可从 $(1,1)$ 用递推 $(u,v)\mapsto(3u+4v,2u+3v)$ 完成。因 $u,v$ 互素，$xv-yu=2$ 有奇数解，保持奇性的步幅为 $(2u,2v)$。令
$$
d=(x^2+3u^2)/4,\qquad e=(y^2+3v^2)/4,\qquad b=(xy+3uv)/2 .
$$
它们满足 $4de-b^2=3$，$d,e$ 均为奇数。沿此等差数列取最大正 $x$，使 $d,2e$ 都不超过 $B$。由 $y=(vx-2)/u$ 及 $u^2=2v^2-1$，两高度的差为 $O(B/v^2+\sqrt B/v+1)$。每次推进两高度的改变量均为 $O(v\sqrt B)$，所以两个高度都为 $B-O(B^{2/3})$。这给 $M\sim B^2$。最后用小角弦长与角度之比趋于一即得两种常数。例如 $p=(6-2j+3k)/7,\ q=(5+i-j+3k)/6$ 给出 $r=(41+9i+j+k)/42$，其定向轴内积已达 $440/441$。

<a id="hopf-probe-quarter-three-label-universal-probe"></a>

**只知道一个自旋门的分母上限，不预先给出两个候选，怎样读出它属于哪个正交分支？** `MODEL` 黑箱提供同一个无噪声 $SU(2)$ 门，单位四元数分母不超过 $B\ge2$。给定 $B$ 可以枚举有限目录，符号相反的两站同属一类。[不同分支的最小射影角](#hopf-probe-quarter-class-coherent-query-count)记为 $\delta_B$。先估计门的方向，再输出距估计值最近的目录测站的类别。若角误差小于 $r=\delta_B/2$，返回的类别必正确。

`ARGUED` 每轮并行调用 $2m$ 次，使所有整数自旋 $j=0,\ldots,m$ 都可用。在每个自旋空间取一份不可约表示及同维辅助空间，令 $d_j=2j+1$、$\Phi_j$ 为两者上的归一化最大纠缠态。输入各 $\Phi_j$ 的等幅相干叠加。用 Haar 概率测度在 $SU(2)$ 上作协变读出，其种子向量为 $\sum_j d_j\Phi_j$。群平均消去不同自旋之间的交叉项，并在每个自旋与辅助空间之积上给出单位算子，故这是一项归一化测量。由表示特征标，估计值相对于真门的密度为 $|\sum_{j=0}^m\chi_j(\theta)|^2/(m+1)$，其中 $\chi_j(\theta)=\sin((2j+1)\theta)/\sin\theta$。Haar 径向密度为 $2\sin^2\theta/\pi$。折叠到射影角 $\delta=\min(\theta,\pi-\theta)$，利用奇数频率正弦和可得精确密度
$$
\frac{4\sin^4((m+1)\delta)}{\pi(m+1)\sin^2\delta},\qquad 0<\delta<\pi/2 .
$$
所以 $\Pr(\delta\ge r)\le4\cot r/[\pi(m+1)]$，对所有未知输入成立。选 $m+1\ge16\cot r/\pi$ 可令每轮误判概率至多 $1/4$。独立重复 $K$ 轮并取多数，误判概率至多 $e^{-K/8}$。固定目标误差 $0<\varepsilon<1/2$，查询数上界随 $B$ 线性增长；允许变化的误差时，上界为 $O(B\log(1/\varepsilon))$。反过来，三类判别必须也能区分目录中最近的跨类已知二选一，自适应查询角界给出固定误差下 $\Omega(B)$ 的下界。这里计数的是门的调用，目录枚举和协变读出的实现属于另一项资源。

<a id="hopf-probe-quarter-hopf-rational-orbits"></a>

**改变仪器的起始方向，哪些有理切片可以由同一个旋子相连？** `ARGUED` 对有理纯单位 $w\ne-i$ 定义 $g_w=(1-wi)/2$、$\sigma(w)=N(g_w)=(1+w_i)/2$；取 $g_{-i}=j$、$\sigma(-i)=1$。这里 $N$ 为四坐标的平方和。用 $L(w)$ 记录 $\sigma(w)$ 在模四余三的素数上赋值为奇数的那些素数。给定起始轴 $n$ 和读出轴 $v$，有理单位 $q$ 使 $q n\bar q=v$ 的充要条件就是 $L(n)=L(v)$。事实上 $g_w i=w g_w$，故所有非零有理输运元都是 $g_v z g_n^{-1}$，其中 $z\in\mathbb Q(i)^\times$。将其范数取为一，等价于 $\sigma(n)/\sigma(v)$ 是高斯有理数的范数。这正是[两平方和判据](#hopf-probe-quarter-hopf-axis-parity)。在输运存在时，两读数的奇坐标位置之差按模三给出 $q$ 的分支。每个素数标签的轨道都含有三种奇坐标位置，因为 $H$ 会循环坐标。

所有由模四余三素数组成的有限集合都能出现。令 $M$ 为所选素数的乘积，由四有理平方和表示取有理四元数 $a$ 满足 $N(a)=M$。则 $w=a i a^{-1}$ 是有理纯单位，且 $g_w^{-1}a$ 交换 $i$，从而 $\sigma(w)$ 和 $M$ 相差一个高斯有理范数因子。例如 $(i+2j+2k)/3$ 和 $(-i+2j+2k)/3$ 均有标签 $\{3\}$，有理单位 $(2+j+2k)/3$ 将前者送至后者。[冻结的四有理平方和表示](lean:D5/S3/Quantum/Entanglement/Marginals/RationalQubitMixedEndpoint.four_rational_squares)

若要同时匹配两对非平行输入与输出 $(n_1,v_1),(n_2,v_2)$，还须检验一个平方条件。先核对两对轴的格拉姆矩阵相同，再解有理线性方程 $a n_r=v_r a$，$r=1,2$。格拉姆条件确定一个保定向的实转动，故有非零实解；两个非平行虚四元数的公共交换元只有实标量，解空间维数为一。有理行消元给出非零有理生成元 $a$。共同单位提升存在，当且仅当 $N(a)$ 是有理平方；存在时为 $\pm a/\sqrt{N(a)}$。取 $i\mapsto i$ 和 $j\mapsto(-3j+4k)/5$，两项各自可制备，格拉姆矩阵及奇位置移位也一致。共同生成元却是 $1+2i$，范数为五，故两次读数不能来自同一个有理单位旋子。

<a id="hopf-probe-quarter-hopf-two-input-risk"></a>

**只有独立制备的自旋态可读时，增加一根正交输入轴能节省多少次重复？** `MODEL` 已知两个跨分支候选 $p,q$，等先验。一次使用把指定输入方向的正自旋态送给未知门，保留输出，可在末端联合测量。设相对旋子 $r=(a+bi+cj+fk)/m$ 已约分。输入 $+i$ 时两纯输出的平方重叠为 $F_i=1-(c^2+f^2)/m^2$。输入 $+j$ 时为 $F_j=1-(b^2+f^2)/m^2$。给定 $N$ 个独立的同样探测单元，若单元平方重叠为 $F$，等先验最优错误率为 $(1-\sqrt{1-F^N})/2$。

`ARGUED` 只输入 $+i$ 时，最难一对在高度上限 $B$ 下需要 $\Theta(B^4)$ 份输出才能达到固定的错误率 $0<\varepsilon<1/2$。这是因为[双端单轴构造](#hopf-probe-quarter-hopf-two-station-resolution)使 $1-F_i$ 达到 $B^{-4}$ 量级，而所有跨分支候选均有 $c^2+f^2\ge2$、$m\le B^2$。改用每轮独立制备 $+i,+j$ 各一份，单元平方重叠为 $F_iF_j$。由于 $|a|\le m-1$，
$$
1-F_iF_j\ \ge\ \tfrac12[(1-F_i)+(1-F_j)]
\ \ge\ \frac{b^2+c^2+f^2}{2m^2}
\ \ge\ \frac{2m-1}{2m^2}.
$$
所以 $O(B^2)$ 轮足够。反向取[完整旋子距离的达界对](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-two-station-distance)，其 $a=m-1$ 且 $m$ 与 $B^2$ 同阶。对这对候选，$1-F_iF_j\le(1-F_i)+(1-F_j)\le2(2m-1)/m^2$。故两轴所需轮数确为 $\Theta(B^2)$，每轮含两次调用。两项结论都保留了指定输入方向上的单次制备限制。

<a id="hopf-probe-quarter-hopf-spectrum-band"></a>

**把细小的霍普夫轴读数差编码为延迟后，零点钟需要多宽的谱带才能辨认它？** `MODEL` 固定零假阳性的两种已知制备。对[可动测站的单轴例子](#hopf-probe-quarter-hopf-two-station-resolution)，令 $u$ 为正自旋参考端口的失配概率。直接沿参考轴测量时，暗概率为 $u$。另一个实验在制备端把该损失独立地标定为延迟 $u$，用[中心配对零点钟](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-zero-clock-frequent-observation)照射平衡干涉端口。相对于零延迟，暗概率为 $p(u)=[1-F(u)]/2$。每轮重抽零点，零延迟端口理想消光。等先验时 $N$ 轮的最优错误率为 $(1-p)^N/2$。

`ARGUED` 完整谱下 $p(u)\sim u\log(1/u)/(4Z)$，其中 $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ 按重数计。固定非空有限目录、且在目录内重新归一，则 $p_H(u)\sim u^2\mathbb E_H\gamma^2/4$。两端可动时可取 $u$ 与 $B^{-4}$ 同阶；在这族制备上，达到固定错误率的轮数在完整谱下为 $\Theta(B^4/\log B)$，在固定目录下为 $\Theta(B^8)$，直接测轴则为 $\Theta(B^4)$。

将截止高度也随 $u\downarrow0$ 增大。若 $Hu\to0$，余弦展开在目录内一致，$\mathbb E_H\gamma^2\sim H\log H/(\pi Z)$ 给出 $p_H(u)/u\sim uH\log H/(4\pi Z)$。故 $uH\log H\to v$ 时比值趋于 $v/(4\pi Z)$。若 $Hu$ 趋于正数或无穷，取 $0<\alpha<\liminf Hu$ 并只计 $\alpha/(2u)<\gamma<\alpha/u$ 的项，令 $\alpha<1$。此区间零点数与 $\log(1/u)/u$ 同阶，每项质量与 $u^2$ 同阶，且 $1-\cos(u\gamma)$ 有正下界。因此 $p_H(u)/u$ 趋于无穷。比较的是两个已规定输入资源的实验：零点钟的延迟必须由制备端提供，直接测轴只接收自旋输出。
