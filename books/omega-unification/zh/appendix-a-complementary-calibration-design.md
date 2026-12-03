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

## 两个门设置下的圆腰指针 {#ou-two-settings-round-waist-pointers}

`MODEL` 在真实圆腰上，取 $c=12/13$、$s=5/13$。三腿路线依次经过 $e_1$、$(c,s,0)$、$(c^2,cs,s)$、$(c^3-s^2,c^2s+cs,cs)$，两处接合均为直角。记总角长 $A=3\arccos c$，端点内积 $H=1403/2197$。令 $D=\arccos(2H-\cos A)$，两腿路线以角长 $(A+D)/2$ 与 $(A-D)/2$ 在直角处相接。两腿角长的余弦乘积等于 $H$，故可配准到三腿路线的同一对端点。两路去程的腰面弧长同为 $f_0A$，再沿同一段短弧回到 $e_1$。在超静态乘积度规下，从同一时刻出发，以相同的恒定亚光速行进并把转向理想化为瞬时动作，两路的坐标历时相同，固有时也相同。 [真实圆腰的度量与联络](appendix-a-actual-body-transport.md#ou-waist-central-refinement) [短弧转子与接续](appendix-a-arc-body-transport.md#ou-round-frame-common-continuation)

从初始指针 $e_2$ 开始，按上述短弧转子合成输运。选取两腿路线的拐点，使三腿与两腿路线返回时的指针分别为 $p_3=e_2$ 和 $p_2=C e_2+S e_3$。两指针的夹角为 $J$，其中 $S=\sin J=23/144$、$C=\cos J>0$。在名义分析轴 $w=(p_3-p_2)/\|p_3-p_2\|$ 上，两枚指针的带符号投影相反，记忆功率相同。对每条路线分别取两份末态制备，施加原生地址 $30030$ 与 $14$ 对应的门，并用同一实际单位分析轴 $a=(a_1,a_2,a_3)$ 读数。两道门均把 $e_2$ 送到 $e_3$，分别把 $e_3$ 送到 $e_1$ 与 $-e_1$。记录各档带标签的记忆功率及其互补值。

两档中，三腿路线的功率均为 $a_3^2$，两腿路线的功率分别为 $(Ca_3+Sa_1)^2$ 与 $(Ca_3-Sa_1)^2$。两档功率差的绝对值取较大者，得到 $S^2|a_1^2-a_3^2|+2CS|a_1a_3|\ge S^2(1-a_2^2)$。若 $a$ 与 $w$ 的夹角至多为 $J/2$，则 $|a_2|\le S$。在这个范围内，$a=(0,S,-C)$ 达到最小间距 $S^2C^2=10689503/429981696$。若允许偏差达到 $\pi/2-J/2$，则可取 $a=e_2$，两路在两档的记忆功率均为零，而施门前的带符号读数分别为 $1$ 与 $C$。

由经典 RH 的临界线结论写 $\rho=1/2+i\gamma$。把每档的记忆振幅乘以 $2^{\rho-1/2}$，再取相对于共同相位原点 $\vartheta$ 的实部并平方。两条路线与两档共用同一安装和相位原点，两者均不随零点改变。对高度 $23$ 以内的两个正零点 $\gamma_1,\gamma_2$ 等权平均时，每档功率差乘以两个 $\cos^2(\gamma_j\log 2-\vartheta)$ 的平均值。该因子在所有 $\vartheta$ 上的最小值为 $(1-|\cos((\gamma_2-\gamma_1)\log 2)|)/2$，由纵坐标区间可知它至少为 $0.46925$。在 $J/2$ 的安装偏差内，至少一档的总体均值之差的绝对值因此大于 $2\cdot0.0058$。若每条路线的每档总体均值报告的绝对误差至多为 $0.0058$，同一安装和相位原点下，两路仍无法给出相同的两档报告。 [@thm-ou-ch03-imported-rh] · [正零点证书](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery) · [两档安装界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326205247)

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

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-exact-box)

### 统一锐阈值 {#frame-test-antipodal-sine-sharp}

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-sine-sharp)

### 有限角隙的中点检验 {#frame-test-antipodal-midpoint-box}

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-midpoint-box)

### 轴向与体对角标架 {#frame-test-antipodal-frame-comparison}

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-frame-comparison)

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

## 径向支撑缺口导致的读数误差 {#ou-noisy-radial-clock-gaps-calculation}

**`ARGUED`** 若参考原子附近存在缺口，还可给出**非零读数误差**的显式下界。设参考律 $\nu$ 与候选律 $\mu$ 均为 $[0,\infty)$ 上的概率测度，令钟亏量为 $D_\lambda(n)=\int_{[0,\infty)} n^2/(n^2+u^2)\,d\lambda(u)$。设 $\nu$ 在 $r>0$ 处有质量 $w>0$，且对某个 $\delta>0$，$\mu$ 在开区间 $(r-\delta,r+\delta)$ 内质量为零。取 $\epsilon=\min(1,\delta\sqrt w/2)$、$z_0=\epsilon+ir$，并令

$$
 B_N(z)=\prod_{n=1}^N\frac{z-n}{z+n},\qquad
 b_n=\frac{2(n!)^2(N-n)!}{(N+n)!},\qquad C_N=\sum_{n=1}^N\frac{2}{nb_n}.
$$

只要 $|B_N(z_0)|<w/16$，前 $N$ 个时刻的最大误差就满足

$$
 \max_{n\le N}|D_\mu(n)-D_\nu(n)|
 \ \ge\ \frac{w/16-|B_N(z_0)|}{\epsilon C_N(1+|B_N(z_0)|)} .
$$

在右半平面取 $F_\lambda(z)=\tfrac12\int((z-iu)^{-1}+(z+iu)^{-1})\,d\lambda(u)$。其实部为正，且 $nF_\lambda(n)=D_\lambda(n)$。在 $z_0$ 处，参考实部至少为 $w/(2\epsilon)$，候选实部至多为 $\epsilon/\delta^2$；两者都满足 $|\epsilon F_\lambda(z_0)|\le1$。令 $S_\lambda=(\epsilon F_\lambda-1)/(\epsilon F_\lambda+1)$，则 $g=(S_\nu-S_\mu)/2$ 的范数至多为一，且 $|g(z_0)|\ge w/16$。在整数处有 $|g(n)|\le\epsilon E/n$，其中 $E$ 为最大钟亏量误差。从 $B_N$ 略去第 $n$ 个因子得到 $B^{(n)}$。使用函数 $2n B^{(n)}(z)/((z+n)B^{(n)}(n))$ 插值 $g(n)$，由 $|B^{(n)}(n)|=b_n$，所需上确界范数至多为 $\epsilon E C_N$。插值余项在全部 $N$ 个整数处为零，反复应用 Schwarz 引理，得其在 $z_0$ 处的模至多为 $(1+\epsilon E C_N)|B_N(z_0)|$，即得该界。对每个固定的正 $\delta$，由于 $|B_N(z_0)|=O_{z_0}(N^{-2\epsilon})$，检验终将在有限步内达到条件。[带误差的有限时刻分离](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7307744274)

第十二章的单位尺度 $\xi$ 逆平方参考律在每个不同的正零点纵坐标 $\gamma$ 处取质量 $m_\gamma/(S_2\gamma^2)$，其中 $m_\gamma$ 为解析重数，$S_2=\sum_{\gamma>0}m_\gamma/\gamma^2$。经典 RH 的冻结定理给出临界线上的零点，正纵坐标证书给出 $\gamma>14$。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [第十二章参考律及归一化](ch12-shared-arithmetic-clock.md#sec-ou-ch12-hadamard-endpoint-and-haar-sharpening) · [正零点纵坐标证书](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

**三档曝光标定（模型算例）。** 令 $x=\gamma^2$，从这套完整参考律抽样。设曝光量 $E\in[1,6]$，在三档 $z=a,b,c$（依次为 $25/4,49/4,81/4$）分别测量点击均值 $p_z$。给定 $x$ 时，点击概率为 $q(x)+\eta Ez/(x+Ez)\in[0,1]$。偏移 $q(x)$ 可随 $x$ 变动，但三档共用同一函数和抽样律。增益 $\eta>0$ 在所有高度和档位上固定。每档只保留点击总数和试验总数。

相邻两档相减时，平均偏移消失。令 $\Delta_{uv}=(p_v-p_u)/(v-u)$，$A_J(E)=\sum_\gamma m_\gamma/\prod_{z\in J}(\gamma^2+Ez)$，则 $\Delta_{ab}=\eta E A_{\{a,b\}}/S_2$，$\Delta_{bc}=\eta E A_{\{b,c\}}/S_2$。两条斜率的比值再消去增益，得到

$$
D(E)=1-\frac{\Delta_{bc}}{\Delta_{ab}}
     =(c-a)E\frac{A_{\{a,b,c\}}(E)}{A_{\{a,b\}}(E)}.
$$

由于 $\gamma^2\ge196$，三因子和的对数导数 $d\log A_{\{a,b,c\}}/d\log E$ 至少为 $-\sum_{z\in\{a,b,c\}}zE/(196+zE)$，分母的对数导数非正。于是 $d\log D/d\log E\ge600194/3261995$，三档总体均值在这段区间内唯一确定 $E$。在 $E=1$，配对 $\xi$ 乘积给出的预解式在参数 $25/4,49/4,81/4$ 的值对应实轴上的 $\xi'/\xi$ 在 $3,4,5$ 的值。用级数余项界核得 $0.04906233<D(1)<0.04906235$。作为两档比较，取合成平方高度 $196,289,400$，重数为 $1,2,1$，仍按质量与 $m/x$ 成正比的概率律抽样。曝光量 $2$ 和 $4$ 可通过分别拟合增益和常数偏移使前两档均值完全相同。以曝光量 $2$ 下的增益和偏移均为 $1/4$ 作基准，第三档均值相差 $0.0009$ 至 $0.001$。[三档标定推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320808786)

**`CERT`** 对同一参考律，若 $[0,\infty)$ 上的候选概率律在某行所列开区间内质量为零，则该行指定时刻中至少有一个的钟亏量绝对误差严格超过所列数值。对尺度为 $A>0$ 的零点律，区间指缩放半径 $u=\gamma/A$。第十二章读数为 $1-D_\lambda(n)$，故绝对误差相同。

| 排除的开区间 | 整数时刻 | 误差严格超过 |
|---|---|---:|
| $(12,18)$ | $3,6,\ldots,45$ | $3.5\times10^{-8}$ |
| $(13,16)$ | $3,5,\ldots,31$ | $1.5\times10^{-10}$ |
| $(14,15)$ | $3,4,\ldots,19$ | $1.5\times10^{-16}$ |

正零点纵坐标证书给出前两个单零点的纵坐标范围 $\gamma_1\in[14.134724,14.134726]$、$\gamma_2\in[21.022039,21.022041]$，且按解析重数计 $N(23)=2$。因此 $14.13<\gamma_1<14.14$，下一个不同的纵坐标 $\gamma_2>21$。在第十二章的临界线约定下，$S_2=\xi''(1/2)/(2\xi(1/2))<0.024$（用 FLINT 以 $128$ 位精度求 $\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$ 在 $s=1/2$ 处的二次 Taylor 展开），故首个权重 $w_1=1/(S_2\gamma_1^2)>1/5$。[正零点纵坐标证书](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery) · [双纵坐标窗的区间](appendix-a-window-cutoffs-and-path-memory.md#ou-app-li-two-axis-short-time)

将区间两端平方得 $a,b$，记该行的时刻集合为 $S$，取 $Q(x)=\prod_{n\in S}(x+n^2)$。在所列区间外的非负半径 $u$ 上，有理分离函数 $R(x)=(x-a)(b-x)/Q(x)$ 在 $x=u^2$ 处非正。其部分分式中 $n^2/(n^2+x)$ 的系数为 $c_n=(-n^2-a)(b+n^2)/(n^2\prod_{j\ne n}(j^2-n^2))$，此处 $j\in S$。取 $x_-=14.13^2$、$x_+=14.14^2$、$X=441$。在第一个原子处，$R\ge P=(x_--a)(b-x_+)/Q(x_+)$。在其他原子处有 $R\ge-T$，其中 $T=X^2/Q(X)$，因为 $\sum_{n\in S}X/(X+n^2)\ge2$ 使 $x^2/Q(x)$ 在 $X$ 以上递减。于是 $\mathbb E_\nu R(u^2)-\mathbb E_\mu R(u^2)\ge w_1P-(1-w_1)T>(P-4T)/5$，由部分分式展开，该期望差至多为 $E\sum_{n\in S}|c_n|$，其中 $E=\max_{n\in S}|D_\nu(n)-D_\mu(n)|$。用精确有理数代入可知 $(P-4T)/(5\sum|c_n|)$ 大于表中各行向下取整的界。在单位尺度下，略去首个正零点纵坐标便满足三个区间的缺口条件。[有理数证书](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7307744274)

**球腰上的双指令标定（模型算例）。** 取经典 RH 为输入 [@thm-ou-ch03-imported-rh]，沿用上面的全谱逆平方律。给定平方高度 $x=\gamma^2$，曝光量为 $H$ 的路线在指令 $z$ 下以概率 $q_H(x)+g_H(x)z\lambda H/(x+z\lambda H)$ 点击。独立参考臂的曝光量 $P$ 已标定。每次制备中，两臂共用同一谱律和未知尺度 $\lambda\in[1/2,2]$。每臂 $i$ 的剖面在各指令间固定，并且逐点满足 $1/4\le g_i\le3/4$、$0\le q_i\le1-g_i$ 及 $|g_H/g_P-1|\le\eta$。观察者保留两臂各两道带标签均值、带符号端点与用时记录。

在诱导体度规的圆球腰上取 $\beta=\arctan(1/10)$、$\chi=2\arctan((1+\sqrt2)/10)$、$\alpha=\beta+\chi/2$。沿大圆分别走 $(\alpha,\alpha)$ 和 $(\beta,\chi,\beta)$，各直角转向取同一手性。两路等长，固定起点的旋转可对齐终点。在超静态度规下同时出发，并以同一恒定亚光速行进，两路的坐标时间与固有时间分别相同。将朝向终点的初始短弧单位切向量沿路线平行输运，在终点读出角向切平面内垂直于短弧的分量平方 $h$。按给定标定 $H=16(1+64h)$，一次、两次转向的曝光量分别为 $E\approx19.40611147$、$G\approx18.36096121$。[诱导体度规](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)

取 $\eta=(E-G)/(E+G)-10^{-4}$，选指令 $0,0.0096$，参考曝光量取 $P=2EG/(E+G)\approx18.86907481$。先在每臂内对均值作差，再用路线臂的增量减去参考臂的增量。与指令无关的偏置随之消去。各谱原子的贡献同号，仅首个原子给出的绝对值就超过 $8\times10^{-10}$。一次转向的对比量为正，两次转向的为负。故四道原始均值各有至多 $2\times10^{-10}$ 的误差时，符号仍保持。

在这一漂移额度下，$[0,1]$ 内任意双指令设计都有一对可行报告，其逐坐标中点到两份报告的最大范数距离均小于 $3.1\times10^{-8}$。若两道指令都在 $[1/2,1]$，漂移额度取 $2.62\%$，对任何已标定的 $P>0$ 都存在完全相同的报告。在尺度 $\lambda=2$ 下，取常数路线增益使两条路线的增量相等，再取常数偏置使两条路线各自的一对均值以 $1/4$ 为中心。配上相同的参考均值即得到同一记录，而两路的角向溢出读数仍有差别。[双指令误差界与可复算推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324898444)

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

## 仪器增益与偏差未知时的最少设置数 {#ou-native-affine-minimum-settings}

`ARGUED` 同时恢复三个正预算和仪器增益、偏差至少需要五个标量设置。允许下一设置由此前的精确读数任意确定。沿用原生探针的最优盒距，制备角和间隔可取使旋转球有定义的任意固定值。固定设置的标量读数是 $\tan u,\tan v,\tan(e/2),a,b$ 的半代数函数。用单位圆上的余弦和正弦编码每次轴向旋转。三类短弧偏移分别满足 $\cos\delta_v\ge\cos(2v)$、$\cos\delta_u\ge\cos(2u)$、$\cos\delta_e\ge\cos e$，三个余弦阈值都是所列正切坐标的有理函数。单位四元数、固定半径的旋转球与正交实验室标架均为半代数集。两个探针列之差的盒范数是有限个绝对值的最大值。把紧集上的内层极小与外层极大写成带量词的条件，实量词消去即给出半代数性。仪器用仿射映射 $y\mapsto ay+b$ 作用于此最优值。

从预算和增益为正的五维开集开始。给定此前全部读数，在仍相容的半代数参数流形上取一个相对开、且当前标量读数可微的胞腔。若读数局部常值，保留同维开片。若读数在满维连通可微胞腔上变化，则某点的微分非零，正则水平集局部只降一维。把该水平集限制在足够小的半代数邻域。水平集上各点对应的下一设置相同。至多四次读数以后，仍有一个正维参数集产生同一串读数。即使选择设置的规则不连续，下界仍成立。五设置解码器在其局部严格支达到该下界。

## 五设置的最小极限预算误差系数 {#ou-native-affine-optimal-gaps}

`ARGUED` 每条原始读数的绝对误差至多 $\xi$，以 $u,v,e$ 中最大的绝对误差计量反演损失。固定标称增益 $a_0>0$。对一个严格平衡间隔 $t_b$ 和两个严格测地线间隔 $0<t_1<t_2<t_*$，记 $A=1-p_b/c_b$、$m=B_0/c_b$、$N(t)=m\cos t-A\sin t$。最大的极限预算误差系数来自 $e$。
$$
L_e=\frac1{a_0}\left[\frac2{c_b}+\frac{N(t_2)}{\sin(t_2-t_1)}\right].
$$

其逆矩阵行的两个测地线系数为 $R_1=-N(t_2)/(2a_0\sin(t_2-t_1))$ 和 $R_2=N(t_1)/(2a_0\sin(t_2-t_1))$。记 $\mu=(t_1+t_2)/2$、$\nu=(t_2-t_1)/2$，两系数之和为 $(A\cos\mu+m\sin\mu)/(2a_0\cos\nu)$。代入前述 $p_b,c_b$ 及 $B_0=D_0$，996 个有理区间给出
$$
m\cos t_*-(A+1/2)\sin t_*>0.5,\qquad
\frac1{c_b}-\frac{A+m\sin t_*}{2\cos(t_*/2)}>0.4.
$$

这些界给出 $R_1<0<R_2$，且零间隔读数的系数为正。把 $e$ 行各项的绝对值相加即得所列 $L_e$。第一个界也给出 $N(t_2)>\sin t_2/2$，因此 $L_e$ 大于 $u,v$ 的共同系数 $\sin t_2/[2a_0\sin(t_2-t_1)]+1/(2a_0c_b)$。各取相容坐标范围的中点便得到联合上界，由 $e$ 坐标给出下界。

由于 $N(t_2)>0$，该系数随 $t_1$ 严格增加。它对 $t_2$ 的导数为 $-N(t_1)/(a_0\sin^2(t_2-t_1))<0$。固定 $t_b$ 时，下确界由 $t_1\downarrow0$、$t_2\uparrow t_*$ 逼近，值为 $a_0^{-1}[2/c_b+m\cot t_*-A]$。同一组区间以外向二进有理数包住平方根，给出方括号内表达式对 $h=\sin(\pi/4-t_b)$ 的导数严格为负。因此让 $t_b\downarrow t_*$ 从平衡侧逼近，下确界落在 $(6.00979,6.00980)/a_0$。先在各个固定严格支设计下取噪声系数的极限，再让设计间隔逼近各端点。

## 所有间隔均为正时的变化 {#ou-native-affine-positive-geodesic-gaps}

`ARGUED` 保留两个互补严格平衡设置，以第三个中央严格测地线正间隔替换零间隔设置。正测地线间隔的线性化读数为 $\Delta b-2a_0\cos t\,\Delta P+2\sin t\,\Delta a$。三个不同间隔确定这三个增量，因为一条直线与单位圆至多相交两点。$e$ 的反演行给两个平衡读数各分配权重 $-1/(2a_0c_b)$。以 $1/a_0$ 为单位的三个测地线权重 $W_j$ 必须满足
$$
\sum_j W_j=1/c_b,\qquad
\sum_j W_j\cos t_j=A/2,\qquad
\sum_j W_j\sin t_j=m/2.
$$

记 $s=t_*/2$、$C=\cos s$、$S_s=\sin s$、$X=(AC+mS_s)/2$、$Y=(-AS_s+mC)/2$。函数 $[1+C-2\cos(t-s)]/(1-C)$ 在 $[0,t_*]$ 上的绝对值至多为一。将其与各权重相乘并求和，即得到 $\sum_j|W_j|$ 的下界。再计入两个平衡读数权重的绝对值，得到
$$
a_0 L_e\ge\frac{2(1/c_b-X)}{1-C}.
$$

固定任意多个正测地线设置时，同一个下界仍成立。在切模型中取 $\Delta b=(1+C)/(1-C)$、$\Delta P=C/[a_0(1-C)]$、$\Delta a=-S_s/(1-C)$、$\Delta d=0$。每个测地线增量都等于上述测试函数。再取 $\Delta e=2(1/c_b-X)/[a_0(1-C)]$，使两条平衡读数的增量都等于 $-1$。沿此方向作相反扰动，可以产生同一带噪读数。因此下界也适用于非线性反演。

令三个测地线间隔分别逼近 $0,s,t_*$，即可在极限中达到该下界。两端点权重之和为 $(1/c_b-X)/(1-C)$，右端权重减左端权重为 $Y/S_s$。中点权重为 $(X-C/c_b)/(1-C)$。同一组有理区间给出两个正端点权重和一个负中点权重，与测试函数的符号一致。在这些极限测地线节点，$u,v$ 的共同系数乘以 $a_0$ 后等于 $C/[2(1-C)]+1/(2c_b)$，小于 $e$ 系数。该下界对 $h$ 的导数在 996 个区间严格为负。再优化平衡间隔后，下确界落在 $(46.15693,46.15694)/a_0$。

逐个固定正测地线间隔计算时，所列 $P$ 导数随间隔趋零而趋向 $-2a_0$。实际零间隔设置的可行集合已相交，其读数对三个预算的导数均为零。两种设置由此给出不同的极限误差系数。

## 观测轴与门读数的依赖段落

<a id="mirror-pole-marking-hexagram-hours"></a>

**若用六十四卦门为中点自旋选择观测轴，一拍与两拍会给出相同的路径信息吗？** `MODEL` 取 $w=i,\ q_0=1$。每拍独立均匀选取左右卦旋子 $l,r\in\{(1\pm i\pm j\pm k)/2\}$，更新 $q\mapsto l q r^{-1}$，以 $n=q i q^{-1}$ 为有向标记轴。解码者保留轴标号，并在标记后获知 $h=h_jj+h_kk$。[《量子几何》§38.18 的双侧门](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` 首拍的六十四种组合在 $+i,-i$ 各有 16 种，在 $+j,-j,+k,-k$ 各有 8 种。忽略正负后，每枚卦旋子把三条坐标轴线循环移一位，正向和反向各有四枚。左右指数之差在三元循环群的非平凡特征标上均值为 $1/4$。因此独立更新 $m$ 拍后的轴线概率为 $P_i=(1+2\cdot4^{-m})/3$、$P_j=P_k=(1-4^{-m})/3$。对 $m\ge1$，每条线上正负等概率：每类四枚旋转的坐标符号模式遍历保持定向的四种对角符号变换，与独立旋转相乘仍在相应类内均匀。

<a id="mirror-arc-prime-throat-signed-octant-word"></a>

**同样的生成元各用一次，观察者凭什么读出弧段的拼接顺序？** `MODEL` 从信息可生成性沙盘取范数五素数旋子 $1+2i$。此处让它在四元数寄存器上左乘为 $A(q)=(1+2i)q$；原沙盘在空间方向上用旋子共轭。用三次正交切割所得的八分球符号标记空间分量，另保留四个归一化坐标平方。取 $w>0$ 的输出代表元以固定整体符号。[§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

把咽喉门取为 $J(q)=\bar q i$，即 $J(w,x,y,z)=(x,w,-z,y)$。从 $q=(0,1,1,1)$ 出发，直接用整数计算得到
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` 两个输出的模方都为 $15$，全部四个坐标平方份额都为 $(1,4,9,1)/15$。两者却分别落在空间八分球 $(+,-,-)$ 和 $(-,-,-)$。相对共同腰部射线 $(1,1,0,0)$ 的平方投影 $(w+x)^2/(2\|q\|^2)$ 给出 $3/10$ 和 $1/30$。仅多保留这个有理读数，便能看到次序差 $4/15$。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

再在两条指令末尾各接六个相同的 $A$，所得都是七次 $A$ 加一次 $J$。用已知的共同旋转作逆标定，仍给出同一读数差。这个安排借用 Spectre／Mystic 计数矩阵第一列的七与一作为受控字数。Chair44 的七外围加一中心是空间装配规则；判断拼法是否合法及是否非周期，还需分别使用相应拼片的匹配条件。这里检验的是从计数能恢复多少顺序信息。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)
