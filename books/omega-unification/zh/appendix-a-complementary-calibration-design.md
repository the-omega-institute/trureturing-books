# 互补角校准设置的选择

仪器报告原生霍普夫探针的最优盒距。第一、第二制备球心的独立轴向偏移预算分别为 $2v$ 和 $2u$，共同偏移由 $e$ 控制。记 $P=u+v$、$d=v-u$、$Q_+=e+2v$、$Q_-=e+2u$。中央严格平衡支的最优盒距 $\mathscr B(P,Q)$ 对应对角实验室标架中两个取到最小值的球心角 $Q$ 和 $\pi+Q-2P$。制备角 $\pi/4$、$3\pi/4$ 的平衡读数分别是 $\mathscr B(P,Q_+)$、$\mathscr B(P,Q_-)$。中央测地线间隔满足 $0<t_g<t_*$，中央平衡间隔满足 $t_*<t_b\le\pi/4$。[互补制备角反演](https://github.com/the-omega-institute/trureturing-books/pull/5006)

## 三个原生直角回路的相位怎样确定同一根 Hopf 轴？ {#calibration-three-scale-corner-axis}

`MODEL` 三次独立制备都使用同一根有向单位轴 $n$，以四元数左平移确定共同的 $i,j,k$ 坐标，并使用一致的相位符号。令两直角边的弧长分别在三次试验中取 $h,2h,3h$。每次从 $q_t=(1+ti+tj+t^2k)/(1+t^2)$ 出发，其中 $t$ 为本次弧长的一半的正切。用 $W_i=(1,33)$、$W_j=(1,65)$ 的词端点确定两条短弧，再沿 $W_k=(1,14)$ 确定的直达弧反向闭合。取联络 $\langle q^{-1}dq,n\rangle$。对边长为 $s$ 的试验，有符号相位积分为 $J_n(s)=V(s)\cdot n$，其中
$$
V(s)=(f-s\cos s,\ f\cos s-s,\ s\sin s),\qquad
f=\frac{\arccos(\cos^2 s)}{\sqrt{1+\cos^2 s}} .
$$
即使仪器只能记录复相位 $e^{-iJ_n}$，充分小的 $h$ 也使三个积分对所有单位 $n$ 都落入 $(-\pi,\pi)$，因而可以用主辐角还原符号和数值。[回路、联络与逐边计算](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

`ARGUED` 令 $A_h$ 的三行为 $V(mh)^\mathsf{T}$，$m=1,2,3$。于是三读数组成 $A_hn$。记 $v_r=(1,2^r,3^r)^\mathsf{T}$。按 $k,(2i-j)/\sqrt5,(i+2j)/\sqrt5$ 排列三个正交单位方向，前述逐边公式给出矩阵三列
$$
h^2v_2+O(h^4),\qquad
\frac{\sqrt5}{3}h^3v_3+O(h^5),\qquad
-\frac{1}{5\sqrt5}h^5v_5+O(h^7).
$$
由 $v_2\times v_3=(36,-18,4)$ 和 $(v_2\times v_3)\cdot v_5=432$ 得 $|\det A_h|\sim144h^{10}/5$。前两列的叉积为五阶，其余两对列的叉积为更高阶。故二阶外幂的算子范数，即两大奇异值的乘积，等价于 $(\sqrt5/3)\|v_2\times v_3\|h^5$。由行列式除以这个乘积得到
$$
\sigma_{\min}(A_h)\sim\frac{216}{5\sqrt{2045}}\,h^5 .
$$

对所有充分小的正 $h$，三读数因此唯一确定 $n$。若三个相位积分的误差向量的欧氏范数至多为 $\varepsilon$，线性反演给出轴向量误差上界 $\varepsilon/\sigma_{\min}(A_h)$。单位长度先验也无法一致改善此误差阶。取最小奇异值的右奇异向量 $v$ 和与它正交的单位向量 $w$，则两根单位轴 $\sqrt{1-r^2}\,w\pm rv$ 的读数距离恰为 $2r\sigma_{\min}(A_h)$。令 $r=\min(1,\varepsilon/\sigma_{\min}(A_h))$，两根轴就允许同一份带噪记录，任何估计的最坏误差至少为 $r$。于是当 $h\to0$ 时，一致恢复轴方向恰需 $\varepsilon=o(h^5)$。若只留任意两种尺度 $a h,b h$，两行的叉积首项是 $(\sqrt5/3)a^2b^2(b-a)h^5(i+2j)/\sqrt5$，故它们在充分小的正 $h$ 上线性独立。其正交方向为 $V(ah)\times V(bh)$。沿这条线的两根单位轴给出相同的两个零读数。这条线在 $h\to0$ 时趋向 $i+2j$ 所在的直线。

`MODEL` 若基本尺度满足 $t=\tan(h/2)\in\mathbb Q$ 且 $0<t<2-\sqrt3$，则三次有理制备分别使用 $t$、$2t/(1-t^2)$ 和 $(3t-t^3)/(1-3t^2)$，三者均落在 $(0,1)$。例如 $t=1/20$ 给出另两个参数 $40/399$ 和 $1199/7940$。有理性保证三个初态、门端点及它们的内积可以精确构造。三次初态由制备提供，积分值则由所选联络和逐边相位读出确定。

### 同一尺度的十二个原生回路能从平方相位恢复轴线吗？ {#calibration-tetrahedral-squared-phase-axis}

`MODEL` 固定探测轴 $n$，在同一边长 $h$ 下分别制备上述直角回路的十二个共轭。门址 $30030$ 循环置换 $i,j,k$，门词 $W_i=(1,33)$ 和 $W_j=(1,65)$ 绕对应轴转半周，产生偶数个坐标换号。它们的十二种组合写成 $P$。对选定的原生共轭 $q\mapsto u q\bar u$，制备共轭后的初态和各词端点，沿共轭后的短弧行进。共轭是等距变换，保留弧长、端点内积和对数钟时。它把 $q^{-1}dq$ 变为 $u(q^{-1}dq)\bar u$，故回路积分向量变为 $PV(h)$。若原初态坐标有理，这些原生共轭的端点也都有理。十二次试验只转动回路，探测器的坐标标定在各次试验间保持一致。若连探测轴也一起转动，每次内积都会回到原值。[原生共轭与逐边约定](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

设探测器报告实相位积分的平方 $y_P=(n\cdot PV)^2$，其中 $V=(a,b,c)=V(h)$。具有标定增益的余弦探测器在小相位也可给出这一记录。令 $x=J^2$，则 $2(1-\cos J)=2(1-\cos\sqrt{x})=x+O(x^2)$，在零附近可平滑反演。以上记录要求探测器具有指定的响应。[七条固定射线的标架读出](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-periodic-so3-extension)

`ARGUED` 以 Frobenius 范数比较对称矩阵，以欧氏范数比较十二项原始读数。令 $(\mathcal L_h D)_P=(PV)^\mathsf T D(PV)$。对每个循环置换，按四种偶换号取平均，就得到平方分量 $a^2,b^2,c^2$ 的循环排列对 $D$ 对角元的作用。设这三行为矩阵 $C$，则从对角元到十二项读数的奇异值是 $2C$ 的奇异值。因为 $a\sim2h^3/3$、$b\sim-h^3/3$、$c\sim h^2$，故 $C/h^4$ 趋于一个置换矩阵，三个奇异值都等价于 $2h^4$。

在每组四个读数中，三种交叉项的符号函数两两正交，且与常量正交。对非对角方向 $(E_{ij}+E_{ji})/\sqrt2$，设 $E_{ij}$ 为矩阵单位，其系数为 $\sqrt2(PV)_i(PV)_j$。在十二次读数上平方求和，非对角三列得到相同的长度
$$
\lambda_h=\sqrt{8(a^2b^2+b^2c^2+c^2a^2)}
\sim \frac{2\sqrt{10}}{3}\,h^5 .
$$
三列相互正交，也与全部对角列正交。因此对于所有充分小的 $h>0$，最小奇异值恰为 $\lambda_h$。十二个读数确定 $nn^\mathsf T$，其正负两种单位代表给出同一记录。

这个最弱增益可以用真正的轴线达到。沿 $(i+j)/\sqrt2$、$(i-j)/\sqrt2$ 的两根轴线，其投影矩阵之差只有非对角元，Frobenius 长度为 $\sqrt2$，读数距离恰为 $\sqrt2\lambda_h$。更一般地，$\cos\beta\,i\pm\sin\beta\,j$ 的投影矩阵距离为 $\sqrt2|\sin(2\beta)|$，其读数距离恰为该值乘以 $\lambda_h$。若总测量误差至多为 $\varepsilon$，线性反演所得矩阵误差至多为 $\varepsilon/\lambda_h$。对于读数距离至多 $2\varepsilon$ 的一对轴线，二者的读数中点都可能被观测到。因此在 $h\to0$ 时，一致恢复轴线的充要精度是 $\varepsilon=o(h^5)$。这是十二个实际收缩回路在绝对平方相位误差下的界。

## 最少标量设置与极限增益下确界 {#ou-native-complementary-design}

`ARGUED` 在这组已标定的设置中，两条精确标量读数无法局部确定三个预算，即使第二个设置由第一条读数按确定规则选出。在正预算的开扇区内，第一条读数连续，选定分支后局部解析。若它在开集上恒定，其等值集包含一个圆盘。否则由隐函数定理，正则等值集包含一个二维圆盘。取圆盘中的小圆，第二个设置在圆上固定，第二条读数连续。若它非常值，极小点与极大点之间的任一中间值都会在连接两点的两段弧上各出现一次。因此有两个不同的预算三元组共报。两个互补平衡读数与一个测地线读数达到最少读数数目。

在严格分支的互补角方案中，最大极限噪声系数为 $L_e$。对平衡间隙 $t_b$，令 $h=\sin(\pi/4-t_b)$、$B=\sqrt{(1-h)/2}$、$K=\sqrt{1-h^2}$、$r=\sqrt2$ 和 $\kappa=1+1/r$。再写 $a=\sqrt{1+B^2+rh}-rB$、$S=1-B^2-a^2$ 和 $D_0=(K+2B^2-1+\kappa S)/r$。轴向导数和合预算 $P$ 的导数分别为

$$
c_b=\frac{-H'(D_0-S)-L'D_0}{L'-H'},\qquad
p_b=-\frac{a}{r}\bigl[4B-2\kappa(B+a\,a_B)\bigr],
$$

其中 $L'=r(B-a)$、$H'=-r(B+a)-2a$、$a_B=-(ra+B)/(rB+a)$。对 $P$ 求导时取 $u=P$ 且 $v=e=0$，故 $Q=0$。球边界方程 $b\cos P+a_+(b)\sin P=B$ 在零点给出 $b_P=-a$，第一球与方位角固定。

令 $z_g=1/(2\cos t_g)$。因 $p_b<0<c_b$，$L_e=(1-p_b/c_b)z_g+1/c_b$ 大于其余各行。在同时以三个预算的最大绝对误差计分时，这也是极限系数。各坐标的中点给出上界，$e$ 坐标给出下界。

将 $0\le h\le996/4096$ 等分为 996 个小区间。用精确有理区间算术与外舍入的 192 位平方根端点包围各区间内所列公式的导数，得到 $c_b'>0.46$、$p_b<-0.167$ 和 $\partial_h L_e<-0.11$。因对 $h$ 的导数关于 $z_g$ 为仿射式，只需代入 $z_g=1/2$ 和 $z_g=1/(2\cos t_*)$。令 $y=\tan(t_*/2)$ 为 $(\sqrt2+1)y^2+2(\sqrt2-1)y+1-\sqrt2=0$ 的正根，并用 $h_*=(1-y^2-2y)/[\sqrt2(1+y^2)]<996/4096$。

最大增益随任一间隙严格递增。其下确界在 $(3.34141,3.34142)$ 内，由 $t_g\downarrow0$ 与从平衡侧的 $t_b\downarrow t_*$ 逼近。每个增益都先固定设计，再取小预算极限。随着两个间隙趋近各自端点，严格测地线分支与严格平衡分支仍约束可用的预算。

## 四分之一转角全部间隙的最优原生实验室标架 {#calibration-native-all-frame-quarter-turn}

`ARGUED` 固定 $\alpha=\pi/4$ 及两条原生横向探针 $j,k$。从以恒等、绕 $i$ 半转为球心，转角半径分别为 $\pi/4-t$、$3\pi/4-t$ 的两球各取一条旋转。两条旋转后的探针都在实验室三条正交轴上报告。把六个坐标差的绝对值的最大值对候选对最小化，再对标架取最大。对每个 $0<t\le\pi/4$，横向平面绕 $i$ 转 $\pi/4$ 的标架都取得最大值。

写 $h=\sin(\pi/4-t)$、$\beta=(1-h)/2$、$B=\sqrt\beta$、$m=\sqrt{1-h^2}-h$、$\kappa=1+1/\sqrt2$。令

$$
a_*=\sqrt{1+\beta+\sqrt2h}-\sqrt{2\beta},
\qquad S=1-\beta-a_*^2,\qquad F=\frac{m+\kappa S}{\sqrt2}.
$$

最优盒距为 $\min(2\sin t,F)$。平面切向对准计算已经证明取等。测地线见证对所有标架给出 $2\sin t$ 的上界。为在有限阈值 $t_*$ 以上给出 $F$ 的上界，下面的证书覆盖 $0\le h\le1/4$。当 $h=1/4$，由 $\sqrt{15}>1+2\sqrt2$ 得 $\sqrt2\cos t-(\sqrt2-1)\sin t>1$。此式对 $t$ 严格下降，因此 $h_*=\sin(\pi/4-t_*)<1/4$。在 $t\ge t_*$，离开对准标架的见证给出严格上界，所以最优标架在允许改号换序后唯一。左乘半转交换两球，把结果转到 $\alpha=3\pi/4$。[切向对准时的精确盒距](https://github.com/the-omega-institute/trureturing-books/pull/4873) · [平衡见证的标架导数](https://github.com/the-omega-institute/trureturing-books/pull/4906)

### 约化实验室标架空间 {#calibration-native-frame-cover-chart}

改一条实验室轴的符号可把标架变成正向，盒范数保持不变。相对于切向对准标架，把其旋转提升到单位四元数。在保持正向的所有实验室坐标改号换序中，选取使四元数实部 $q_0$ 的绝对值最大者，再取 $q_0>0$ 的提升。乘以绕任一坐标轴的带符号四分之一转都不能增大 $q_0$，故对任一虚部坐标 $q_j$ 都有 $|q_0\pm q_j|/\sqrt2\le q_0$。形如

$$
q=\frac{(1,r_1,r_2,r_3)}{\sqrt{1+\|r\|^2}}
$$

的坐标因此满足 $|r_j|\le\sqrt2-1$。用绕 $j$ 的半转或绕 $i$ 的四分之一转作共轭，两个球保持，探针和切向对准实验室轴只改号或换序。坐标 $r$ 也作相同的空间转动。半转允许取 $r_3\ge0$，四分之一转可把前两个分量放进第一象限。证书覆盖更大的立方体 $0\le r_j\le27/64$。

### 远离对准标架的区间见证 {#calibration-native-frame-cover-outer}

对四个变量 $h,r_1,r_2,r_3$ 的每个通过盒，使用一族固定形式的见证。第一旋子是符号固定的轴向边界旋子。第二旋子的轴向分量为 $B$，实部为 $\xi\sqrt{1-\beta}$，其中 $\xi\in[-1,1]$ 是保存的二进制分数。横向半径为 $\sqrt{(1-\beta)(1-\xi^2)}$，方向由另两个保存的二进制分数归一化给出。这样对盒中每个 $h$ 都得到严格满足约束的提升。

候选检索用普通浮点数选常数。接受步骤用外舍入区间包住六个报告差和 $F$。每个差必须严格落在以 $F$ 的区间下界为半径的对称区间内。标架坐标的报告转动可由 $r$ 的有理式精确写出。若标准标架读数为 $v$，倾斜标架读数为

$$
v+\frac{2[r\times(r\times v)-r\times v]}{1+\|r\|^2}.
$$

二分时保留两个闭半盒。每个外部盒都通过上述检查，或者完整落入局部立方体 $|r_j|\le1/512$。

### 局部立方体的导数界 {#calibration-native-frame-cover-local}

在 $r=0$，正向平衡见证的平面报告差为 $\left(\begin{smallmatrix}2S-F&-F\\ F&-F\end{smallmatrix}\right)$。两个非对角项和右下项达到范数，轴向读数有严格余量。记两个非对角绝对项对第二提升实部的共同导数为 $L'$，右下绝对项的导数为 $H'$。两者异号，$L'>0>H'$。横向平方相位的变化使两个非对角项的绝对值以速率 $S>0$ 朝相反方向改变。

使用能在零点调平三个取等项导数的实部与横向平方相位的线性变化。若所需相位变化为 $\delta\theta$，重放程序用精确的复因子 $(1-\tau^2+2\mathrm{i}\tau)/(1+\tau^2)$ 转动横向提升，其中 $\tau=\delta\theta/4$。这样同时给出平方相位所需的首阶变化并保持因子模长为一。设三个共同的物理转动向量导数为 $\ell$，则在零点的四元数坐标梯度均为 $2\ell$。

共轭轨道使 $\ell_\perp$ 转过四个直角，并可反转 $\ell_3$。因此对每个 $r$，有一个轨道见证的线性变化至多为 $-2\min(\|\ell_\perp\|/\sqrt2,\ell_3)\|r\|$，其中正向见证有 $\ell_3>0$。在 $h$ 的 1024 个区间上，重放程序验证这个正系数，并把三个取等项各自的梯度误差的欧氏范数验证为严格小于该系数。它也验证整个局部立方体中的第二提升横向平方量为正，其余三个读数有严格余量。于是沿从零点到所取坐标点的线段积分区间梯度，得到盒距至多为 $F$ 的见证。

重放使用 binary64 就近舍入，并在每次算术运算后用 `nextafter` 外舍入。接受步骤所用的三角函数数据仅用于选择可行见证方向。已核对的运行有 446,554 个通过的外部盒、9,081 个局部盒，待处理列表为空，局部梯度比较余量大于 $0.1982$。在仓库根目录，用支持 binary64 的 C++17 工具链运行。

```sh
c++ -std=c++17 -O2 -fno-fast-math -ffp-contract=off \
  books/omega-unification/replay/native-quarter-turn-frame-certificate.cpp \
  -o /tmp/native-quarter-turn-frame-certificate
/tmp/native-quarter-turn-frame-certificate
```

## 对径球冠何时满足精确的正弦距离律？ {#frame-test-antipodal-exact-box}

取单位球面上对径的名义方向 $n,-n$，球冠半径为 $\alpha-t,\pi-\alpha-t$，其中 $0<t\le\min(\alpha,\pi-\alpha)$。两候选的角间隙为 $2t$。记 $s=\sin\alpha$。在固定三坐标标架里，令 $\sigma_i>0$ 为各坐标的误差单位，盒范数为 $\|x\|_{\infty,\sigma}=\max_i|x_i|/\sigma_i$。定义 $B_\sigma=\prod_i[-\sigma_i,\sigma_i]$、$S=\|\sigma\|_2$，并取

$$
h_*=\max\{n\cdot w:w\in B_\sigma,\ 0\le n\cdot w\le s\|w\|_2\}.
$$

### 统一锐阈值 {#frame-test-antipodal-sine-sharp}

当 $\sin t\le\min_i\sigma_i/S$，完整盒距恰为 $D=2s\sin t/h_*$。阈值含等号。超过阈值时，有允许的半径分配与名义方向使公式失效。等误差单位下，阈值为 $1/\sqrt3$。

交换两候选可令 $\alpha\le\pi/2$。将单位球面报告差写成 $2\sin\ell\,v$，其中 $v$ 是单位方向且 $n\cdot v=\sin\beta>0$，$\beta,\ell\in[0,\pi/2]$。中点在 $v^\perp$，长度为 $\cos\ell$。它的可达高度区间和球冠限定的高度区间相交，恰当且仅当 $\sin\beta\sin\ell\ge s\sin t$ 且 $|\beta-\ell|\le\alpha-t$。若 $\sin\beta\le s$，把 $v$ 放缩进 $B_\sigma$ 就得到盒距下界。若 $\sin\beta>s$，转角 $\delta=\beta-\alpha$ 达到高度 $s$。设 $a=\min_i\sigma_i/S$，转后与转前的盒范数之比至多为 $\cos\delta+\sqrt{a^{-2}-1}\sin\delta$，适用于 $\delta\le\arccos a$。更大转角使用下界 $\|v\|_{\infty,\sigma}\ge1/S$ 给出的比值上界 $1/a$。可行的 $\ell$ 至少为 $t+\delta$。若 $\sin t\le a$，正弦增长比 $\sin(t+\delta)/\sin t$ 支配相应盒范数增益。

若 $h_*<\sum_i|n_i|\sigma_i$，最优盒点处的锥约束取等，其单位方向和 $\ell=t$ 可实现距离。若最优高度已经达到 $\sum_i|n_i|\sigma_i$，取最高盒角。其单位高度 $r$ 介于 $\sin t$ 和 $s$，令 $\sin\ell=s\sin t/r$ 同样可达。锐性来自靠近盒角的名义轴。选最窄误差坐标使盒范数旋转的一次增益为 $\sqrt{a^{-2}-1}$。若 $\cot t$ 小于这个量，则高度略大于 $s$ 的可行报告差优于锥内候选。 [异权锐阈值](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296135853) · [等权阈值的证明与反例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295924532)

### 有限角隙的中点检验 {#frame-test-antipodal-midpoint-box}

也可把球冠写为 $n\cdot p\ge A$ 和 $n\cdot q\le B$，其中 $-1\le B<A\le1$。测试盒距是否至多 $\tau>0$ 时，写 $p-q=\tau w$ 并设 $h=n\cdot w$、$R=\|w\|_2^2$。只需检查 $h\ge(A-B)/\tau$ 的盒切片。若 $R\le4/\tau^2$，中点正交于 $w$，长度平方为 $1-\tau^2R/4$。它在 $n$ 方向的最大可达高度为

$$
P=\sqrt{(1-\tau^2R/4)(1-h^2/R)}.
$$

球冠条件给中点高度区间的中心 $(A+B)/2$，半宽为 $(\tau h-A+B)/2$。两个区间相交即可恢复球面报告。固定 $h$ 时，盒切片上的平方长度填满一个闭区间。把其上端裁到 $4/\tau^2$ 后，$P$ 在离 $2h/\tau$ 最近的允许平方长度取得最大值。最大平方长度来自盒切片的顶点。最小值由 $w_i=\operatorname{sgn}(n_i)\min(\sigma_i,\mu|n_i|)$ 给出，$\mu\ge0$ 由高度方程确定。对实代数输入，消去正平方根后每支至多需要判定四次多项式的符号。 [精确中点判定与最大长度反例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295662701)

### 轴向与体对角标架 {#frame-test-antipodal-frame-comparison}

等误差单位下，交换候选可令 $\alpha\le\pi/2$。名义轴对准坐标轴时，完整盒距在整个角域为 $2\sin t\max(s,\cos\alpha/\sqrt2)$。若名义轴对准体对角，定义 $\mu(s)=\sqrt{(1-3s^2)/2}$（$s\le1/3$）与 $\mu(s)=s/\sqrt3+\sqrt{1-s^2}/\sqrt6$（$s\ge1/3$）。当 $s\le1/3$，距离是 $2\sin t\,\mu(s)$。当 $s\ge1/3$，两项 $2\sin t\,\mu(s)$ 与 $2\cos(\alpha-t)/\sqrt3$ 取小值。后一比较来自沿允许报告差方向的对数凹性，所以只需比较高度为 $s$ 的方向与名义轴。 [两种标架的全角域计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296041567)

例如 $s=1/2$ 时，体对角标架把盒距除以 $2\sin t$ 的系数从 $\sqrt6/4$ 提到 $(3\sqrt2+2\sqrt3)/12$，增幅约 $4.88\%$。角预算相同，变化来自逐坐标误差单位所定义的盒。 [两种标架的系数交叉区间](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295654466)

## 实旋子射线上的标定 {#calibration-ou-return-real-spinor-ray-calibration}

`ARGUED` 若探测器只能比较实旋子射线 $[q]=\{q,-q\}$，哪些制备可以检验双侧标架？采用[原生门标定的三条混合四门回路](appendix-a-native-gate-calibration-and-clocks.md#ou-protocol-four-body-diagonals)及其[第四条体对角线回路与双侧反演式](appendix-a-native-frame-return-tests.md#ou-native-four-word-bilateral-bound)。所有负分量门共用同一个双侧坐标变换，正分量门沿用参考标定。取三个独立标定的初态

$$
x_1=1,\qquad x_2=(1+i+j+k)/2,\qquad x_3=(1+i-j-k)/2 .
$$

在参考标架中，后两者分别是原生地址 $165,10010$ 作用于 $1$ 的结果。实际制备须具有已知的相对射线，不宜从待测标架推定它们。三个向量线性无关，而且 $\langle x_1,x_2\rangle=\langle x_1,x_3\rangle=1/2$。若一个混合回路的实作用 $T\in SO(4)$ 使这三条射线分别返回自身，即有 $Tx_j=s_j x_j$，正交性便迫使三个符号 $s_j$ 一致。其三维张成空间的正交补上也必须取同一个符号，因为 $\det T=1$。所以 $T=I$ 或 $T=-I$。

对这里的四门交换子，负恒等作用实际不可能。若 $K_L q\overline{K_R}=-q$ 对一切 $q$ 成立，则由 $q=1$ 得 $K_L=-K_R$，再用全部四元数得知这两个单位因子只能是符号相反的实标量。它们当中有一个到 $1$ 的弦长为 $2$，超过原生交换子上界 $3/2$。因此这三个射影制备逐个通过一条回路就足以推出该回路在所有有符号输入上恒等。对上述三条不同体对角线的混合回路都通过时，前面的交换子判据就约束了两个固定标架。相反，四个互相正交的基射线 $[1],[i],[j],[k]$ 都不能看见[实际共轭回路](appendix-a-native-frame-return-tests.md#ou-native-bilateral-conjugation-example) $q\mapsto jq\bar j$ 的符号翻转。

`ARGUED` 若待测闭路本身由参考标架的 64 枚原生门生成，只报绝对迹的读头能分辨哪些作用？两侧旋子都属于由 24 个 Hurwitz 单位组成的群 $2T$。每侧独立忽略整体符号，得到 $(2T/\{\pm1\})^2$ 中的 $144$ 个射线作用。对后接的三爻对 $(a_s,a_t)$ 和待测的 $(u,v)$，读数为 $4|\operatorname{Re}(a_su)|\,|\operatorname{Re}(a_tv)|$。单侧的四个射线 $1,\mathbf i,\mathbf j,\mathbf k$ 都给八个相同的 $1/2$；其余八个射线则各在自己的逆三爻处出现唯一峰值 $1$。遍历全部后续指令后，仍有一个包含 $16$ 个作用的平表类，还有 $16$ 个四元类与 $64$ 个单元素类。平表类中的每个作用都在所有地址报 $1$。

`CERT` 按升序用前十二个素数在同一正零点选取两步的地址位，经区间定号，第三与第六个正零点分别给出射线因子 $(\mathbf j,\mathbf i)$ 与 $(\mathbf i,\mathbf k)$。这两种作用都落在平表类里。给它们后接同一条第三零点的两步词，绝对迹分别成为 $4$ 和 $0$。

`ARGUED` 在上述有限群中，每个射线作用的逆都有两步原生表示，接上候选作用的逆时，绝对迹 $4$ 唯一标记该候选。若已知落在平表类，行与列各做三个测试即可认出其中一格。两步后续在此类中只能标记一行、一列、单独一格，或给出常数；任意五项固定设置至多产生 $12$ 份不同报告。因此在这个类内，六项附加设置是最少的。[真实零点的两步见证与射线分组的整数复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314670038)

有限精度下仍有一个简明的符号同步检验。设各射影弦长 $\min_{s=\pm1}\|Tx_j-sx_j\|$ 至多为 $\eta<1/2$，取最接近的各符号。用单位向量内积的三角不等式，$|\langle Tx_1,Tx_j\rangle-s_1s_j\langle x_1,x_j\rangle|\le2\eta$。对 $j=2,3$，异号要求左边等于 $1$，故这一误差窗内三个符号仍须一致。此有限误差结论只同步符号，转角的定量反演另需约束测得的回返大小。

`ARGUED` 上述三个射影输入也能给出带误差的有符号回返界。任选上述四个混合交换子词中的一个，设三个输入在这个词上的真实射影弦长均不超过 $\eta$。对带误差报告，可取最大报告值加上单项绝对误差上界作为 $\eta$。记 $\lambda=1-1/\sqrt2$，$C=\sqrt{3/\lambda}$。若 $\eta<\sqrt{7\lambda/12}$，则该词在所有有符号单位输入上的回返弦长都不超过 $C\eta$。

三个初态的 Gram 矩阵对角元为 $1$，第一个初态与后两个的内积都为 $1/2$，后两个互相正交。其最小特征值为 $\lambda$。所要求的 $\eta$ 小于 $1/2$，故三个最接近的符号已经同步为某个 $s$。设 $U$ 为三态张成的空间，$\Pi_U$ 为其正交投影，$A=T-sI$。由 $\sum_j x_jx_j^\mathsf T\ge\lambda\Pi_U$ 得

$$
3\eta^2\ge\sum_j\|Ax_j\|^2\ge\lambda\,\operatorname{tr}(\Pi_U A^\mathsf T A)\ge\lambda\|A\|_{\rm op}^2 .
$$

最后一步来自四维保向旋转的两个主平面。$sT$ 仍为保向旋转，所以 $A$ 的最大奇异值至少出现两次，删去一个方向的贡献后仍保留其平方。若 $s=-1$，左右交换子实部 $a,b\in[-1/8,1]$ 蕴含 $\|T+I\|_{\rm op}^2\ge2(1+ab)\ge7/4$，其中中间项是正交基上的平均平方弦长。此值与 $C^2\eta^2<7/4$ 冲突。故三个射影观测选定正号，得到所给的有符号误差界。

若四条回路的三个射影输入都满足 $\eta<\sqrt{2\lambda/9}$，则 $C\eta<\sqrt{2/3}$。在[双侧标架的角度公式](appendix-a-native-frame-return-tests.md#ou-native-four-word-bilateral-bound)中取 $D$ 的上界 $C\eta$，就可同时约束两侧转角。这样共有 $12$ 个射影读数，并且允许实际仪器分不清一条射线上的两个符号。这些有限误差阈值是充分条件。

`CERT` 用同样的三个输入，可以选到对测量误差更有利的原生射线。保留 $x_1=1$ 和 $x_2=(1+i+j+k)/2$，把第三态改为 $x_3'=(1+i+j-k)/2$。在独立参考标定下，地址 $165$ 和 $3$ 分别从 $1$ 制备后两态。三对内积全为 $1/2$。Gram 矩阵的特征值为 $2,1/2,1/2$，故上一段的系数改为 $C=\sqrt6$。对上述四个交换子词中的任一个，只要三个真实射影弦长都不超过 $\eta<1/3$，便有 $C\eta<\sqrt{2/3}$。这样对四个词的 $12$ 个报告采用同一真实误差上界，就能用前面的双侧公式约束两个转角。

在 $24$ 个 Hurwitz 单位确定的 $12$ 条实射线中，这个选择使三输入符号同步法所用的 Gram 最小特征值达到最大。这里要求初态内积非零的边将三个顶点连通。任意两条不同的原生射线，其绝对内积只能为 $0$ 或 $1/2$，可由坐标基与半整数符号向量直接核对。连通三元组至少有一对绝对内积为 $1/2$，那一对的二阶 Gram 子矩阵最小特征值为 $1/2$。把这两个坐标上的最小特征向量补零，在三阶矩阵中代入瑞利商，就得 $\lambda_{\min}\le1/2$。上述三元组达到上界。该最优性针对这一个 Gram 误差估计；双侧标架的实际测量容差还受各回路结构影响。

[续读在一个初态上重合的门作用。](appendix-a-rational-orthogonal-gates.md#sec-ou-gate-coincidences)

## 探测器的共同增益与偏差 {#ou-native-complementary-affine-detector}

`ARGUED` 允许每条分辨率读数共用一个未知乘性增益 $a>0$。取两个严格测地线间隙 $0<t_1<t_2<t_*$，并在 $t_b$ 取一对互补平衡设置。令 $W=\max(Q_+,Q_-)-P$，测得 $g_j=2a\sin(t_j-P)\cos W$，其中 $j=1,2$，以及 $b_\pm=a\mathscr B(P,Q_\pm)$。比值 $g_1/g_2=\sin(t_1-P)/\sin(t_2-P)$ 随 $P$ 严格递减。其导数为 $-\sin(t_2-t_1)/\sin^2(t_2-P)$。

已知 $P$ 后，因 $\mathscr B$ 在第二坐标上递减，较小的平衡读数对应 $M=\max(Q_+,Q_-)$。比值 $g_2/\min(b_+,b_-)$ 等于 $2\sin(t_2-P)\cos(M-P)/\mathscr B(P,M)$。它在零预算处对 $M$ 的导数为 $2\sin t_2\,c_b/\mathscr B(0,0)^2>0$，故对小预算可以恢复 $M$。用 $2\sin(t_2-P)\cos(M-P)$ 除 $g_2$ 得到 $a$。两条带标签的平衡读数各除以 $a$ 后反演，得到 $Q_+,Q_-$。同一反演适用于 $u=v$。固定间隙且增益取自正数的紧区间时，分母和单调导数的绝对值都远离零，所以反演局部为 Lipschitz。

若还含有共同的加性偏差，用第五个设置 $t=0$ 读出。名义两球有公共轴向点。独立偏移取零，再施加任一允许的共同偏移，即可构造重合的可行对。该设置的无误差分辨率为零，所以读数就是偏差。四个非零间隙读数减去此读数后，沿用增益反演。若原始读数每项误差至多为 $\xi$，每项修正读数误差至多为 $2\xi$。作两条平衡读数之差时，共同零间隙读数的误差会抵消。

共同的含噪零间隙读数进入全部四个修正读数。用原始坐标中逆矩阵各行的绝对值之和，可将其作用计入锐局部误差系数。在名义增益 $a_0$ 处，写 $B_0=\mathscr B(0,0)$、$s_j=\sin t_j$、$c_j=\cos t_j$、$\Delta=\sin(t_2-t_1)$。记原始读数增量为 $z_0,z_1,z_2,z_+,z_-$，令 $\widehat z_i=z_i-z_0$。逆线性化为

$$
\begin{aligned}
\Delta b&=z_0,\\
\Delta P&=\frac{s_1\widehat z_2-s_2\widehat z_1}{2a_0\Delta},&
\Delta a&=\frac{c_1\widehat z_2-c_2\widehat z_1}{2\Delta},\\
\Delta d&=\frac{z_--z_+}{2a_0c_b},\\
\Delta e&=(p_b/c_b-1)\Delta P+
\frac{B_0}{a_0c_b}\Delta a-\frac{\widehat z_++\widehat z_-}{2a_0c_b},\\
\Delta u&=(\Delta P-\Delta d)/2,&\Delta v&=(\Delta P+\Delta d)/2.
\end{aligned}
$$

因此 $P,a,d$ 的原始误差系数分别为 $s_2/(a_0\Delta)$、$c_1/\Delta$ 和 $1/(a_0c_b)$。若 $R_1,R_2$ 是 $e$ 行中 $z_1,z_2$ 的系数，则该行的误差系数为 $|R_1|+|R_2|+1/(a_0c_b)+|1/(a_0c_b)-R_1-R_2|$。末项是 $z_0$ 的贡献。在半径为 $\rho$ 的参数邻域内，正向和反向余项的相对 Lipschitz 量级均为 $O(\rho)$。因此可行范围的中点与内部点的原始坐标相反扰动给出匹配的极小极大极限。极限次序沿用三条标定读数的比较。
