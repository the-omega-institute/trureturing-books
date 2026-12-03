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

<a id="mirror-arc-octant-positive-angular-two-nulls"></a>

**同时消去计数变换的前两对共轭极点，各方向仍保留正权重，需要几阶角分辨率？** `ARGUED` 在[均值为一的角权](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-positive-angular-first-null)中，最小次数从三升至八。令 $\theta=4\alpha$，把第 $k$ 个谐波在按正虚部排序的前两个 ζ 零点所对应位置 $s_j=\rho_j/2$ 的复留数写成实列

$$
M_k=(\Re R_{1,k},\Im R_{1,k},\Re R_{2,k},\Im R_{2,k})^{\mathsf T}.
$$

取 $c_0=1$，同时消去两对的条件是 $\sum_{k=0}^d c_k M_k=0$。将[格壳算法](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-angular-first-zero)扩展到 $1\le k\le8,\ 1\le j\le3$；$k=0$ 用等权分子。对每个 $k$ 截取整格范数 $N=30+8k$，用[首对极点的计算](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-positive-angular-first-null)所给尾界以及 $s_j+4k,1-s_j+4k$ 两个上不完全伽马项。200 位球运算用 FLINT 的 `acb.zeta_zero(j)` 包围零点，对 $\zeta(\rho_j+t)$ 取一次 Taylor 系数包围导数。特别地，$25.01085758<\operatorname{Im}\rho_3<25.01085759$，$1.37172<|\zeta'(\rho_3)|<1.37173$。

先检验七次及以下的情形。取四个有理数 $x=(1/2,3/5,-1,-9/10)$，令 $T_k(\cos\theta)=\cos(k\theta)$。解八个线性方程确定四个权重 $b_i$ 与四维实向量 $y$：

$$
\sum_i b_i=1,\qquad \sum_i b_iT_k(x_i)=y^{\mathsf T}M_k\quad(1\le k\le7).
$$

按上式先列归一化行，后依次列七个次数行，未知量先排四个 $b_i$ 再排四个 $y$ 分量，并将等式右侧移至左侧。八阶矩阵行列式位于 $(0.0000499028,0.0000499029)$。用 $T_0=1,\ T_1=x,\ T_{k+1}=2xT_k-T_{k-1}$ 填矩阵，区间消元得四个 $b_i$ 依次落在 $(.639,.641),(.179,.181),(.105,.107),(.073,.075)$ 内。若两对留数为零，这四个方向的角权平均必为

$$
\sum_i b_i w(\arccos x_i)=1-y^{\mathsf T}M_0\in(-.155,-.154).
$$

正系数平均为负，排除了全部非负七次角权；更低次数只需把后面系数补零。

八次时可显式取 $(c_5,c_6,c_7,c_8)=(-1/4,-1/16,1/3,1/3)$。由列 $M_1,\ldots,M_4$ 顺序组成的矩阵行列式位于 $(-0.0000120205,-0.0000120204)$。前四个系数由 $\begin{pmatrix}M_1&M_2&M_3&M_4\end{pmatrix}\,(c_1,c_2,c_3,c_4)^{\mathsf T}=-M_0-\sum_{k=5}^8c_kM_k$ 唯一确定，约为 $(.534854,.032539,-.378016,-.670774)$。消去使用该方程的精确解。用区间系数在 $\theta=j\pi/512$、$0\le j\le512$ 的每个节点求值，最小读数大于 $0.2884$。又有 $|w'|\le\sum k|c_k|<11.043$，任一角距最近节点至多 $\pi/1024$（用偶性与周期性归入 $[0,\pi]$）。故每个方向都保留超过 $0.254$ 的权重。第三对未参与定权，区间计算表明 $s_3=\rho_3/2$ 处保有一个极点，其留数模在 $(0.15217869067,0.15217869070)$ 内。

<a id="mirror-arc-directional-quarter-clock-blindness"></a>

**若一只钟还对行进方向敏感，换遍所有正交标架能够检出多少变化？** `MODEL` 在[标量钟的正交比较](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-orthogonal-clock-triads)中，给球面上一点 $x$ 配上单位切向 $u$。设每单位角长的读数是连续正函数 $W(x,u)$，往返同一小段时读数相等，即 $W(x,u)=W(x,-u)$。沿大圆行进角度 $t$ 后的位置与切向为 $G_t(x,u)=(x\cos t+u\sin t,-x\sin t+u\cos t)$。仪器按角长积分，仍将两段绕行的读数除以二，与一段直达读数比较。

`ARGUED` 对所有有符号正交标架、所有直达边均报告相等，当且仅当存在同一个常数 $c$，使 $W-c$ 在每条大圆运动轨道上以 $\pi/2$ 为周期，且在该周期内均值为零。为看出必要性，任取正交三角形，轮换直达边即得三边读数相等。反向对称允许交换一条边的起点和终点。相邻两个象限借公共垂直轴构成的两组三角形，给出相等的象限弧读数。因此沿任意大圆滑动起点，所得四段连续象限弧各占整圆读数的四分之一。对滑动积分求导，得 $W(G_{\pi/2}(x,u))=W(x,u)$。一条大圆的象限读数现只取决于其无向法轴。法轴互相正交的两圆可作为同一个正交三角形的两个边面，故其读数相等。任意两根法轴都有公共垂轴，于是全部象限读数都等于同一个 $c\pi/2$。反之，所述周期与均值立即给出全部相等报告。

取单位向量 $a$、$0<|\eta|<1$，令 $W(x,u)=1+\eta\,\operatorname{Re}[(a\cdot x+i\,a\cdot u)^4]$。括号内的模至多为一，反向行进使其变成复共轭。沿大圆行进 $t$ 使括号内乘以 $e^{-it}$，故变化部分在任一象限积分为零。取 $a=x=e_1,u=e_2$，只走到有理端点 $(3/5,4/5,0)$。记这段角长为 $\alpha$，所读超过均匀钟基线的有符号差为 $\eta\sin(4\alpha)/4=-84\eta/625$。

同一种短弧也能检出整个不可见族。保持象限实验，在所有起点与切向上补测固定角长 $\alpha=\arccos(3/5)$。若每次都读到 $c\alpha$，对滑动积分求导可知 $\alpha$ 也是每轨道的周期。若 $\alpha/\pi$ 为有理数，$e^{i\alpha}$ 为单位根，故 $2\cos\alpha$ 为代数整数；其值 $6/5$ 却是非整数有理数。因此由 $\alpha$ 与 $\pi/2$ 生成的角度在整圆上稠密，连续性迫使每条轨道恒为其共同均值 $c$。这是关于球面上方向敏感计时器的读数判据；应用到物理钟须另给其运动与读数定律。

<a id="mirror-arc-directional-clock-minimum-angular-degree"></a>

**若转动钟的行进方向，只到二阶的各向异性能否瞒过全部正交弧？** `MODEL` 在[往返同读的方向钟实验](appendix-a-complementary-calibration-design.md#mirror-arc-directional-quarter-clock-blindness)中固定位置 $x$，令单位切向 $u$ 在切平面内旋转。用此角的最高傅里叶次数衡量钟的方向依赖；允许各系数随位置连续变化。往返对称使有效次数为偶数。

`ARGUED` 能通过全部正交比较的非均匀正钟，最低方向次数恰为四。此前的四次正钟已经给出上界。取 $x\perp a$ 时，其角变量部分正比于 $(a\cdot u)^4$，确实含四阶。要证明下界，将钟减去公共均值，称所得为 $F$。用有向标架 $(x,u,x\times u)$ 把它写成 $SO(3)$ 上的连续函数。绕第一根体轴转动改变切向；绕第三根体轴转动则沿大圆行进。若方向次数至多二，绕第一轴仅有权 $-2,0,2$。每条大圆轨道的四分之一周期和零均值又使第三轴仅有非零的四倍数权。

按 Peter–Weyl 分解，逐个考察右旋转的整数自旋 $\ell$ 分量。第三轴四分之一转保持该分量，而它把第一轴送到第二轴，故两个轴的角动量算符均满足 $\|J_xv\|,\|J_yv\|\le2\|v\|$。第三轴满足 $\|J_zv\|\le\ell\|v\|$。三个算符的平方和为 $\ell(\ell+1)$ 倍恒等；对非零分量，这给出 $\ell(\ell+1)\le8+\ell^2$。另一方面，非零四倍数权需要 $\ell\ge4$。只剩五次有限计算。[Peter–Weyl 分解](https://www.math.columbia.edu/~woit/notes14.pdf) · [旋转群的齐次多项式表示，第 8 章](https://www.math.columbia.edu/~woit/QMbook/qmbook.pdf)

在次数 $2\ell$ 的二元齐次单项式基中由 $j=0,\ldots,2\ell$ 编号，第三轴权为 $j-\ell$。令 $M=2J_x$，其仅有的非零候选元为 $M_{j+1,j}=2\ell-j,\ M_{j-1,j}=j$，越界项略去。第一轴权条件要求 $T v=0$，其中 $T=M(M^2-16I)$。下表保留第三轴准许的全部列；所列行、列按权编号，子式均非零。

| $\ell$ | 列 | 行 | 子式 |
| --- | --- | --- | ---: |
| 4 | $-4,4$ | $-3,1$ | 16128 |
| 5 | $-4,4$ | $-5,1$ | 6048 |
| 6 | $-4,4$ | $-5,1$ | 69120 |
| 7 | $-4,4$ | $-7,1$ | 5940 |
| 8 | $-8,-4,4,8$ | $-7,-5,1,5$ | 817496064000 |

每组保留列都线性无关，故所有分量为零。连续性给出 $F$ 处处为零。特别地，若每单位角长直接读切向的二次型，正交预算已能判定均匀；把读数定为二次型的平方根会改变其方向傅里叶次数，需要另作检验。

<a id="mirror-arc-riemannian-quarter-clock-rigidity"></a>

**若时钟沿已知轨道测量一个未知正定度规的长度，所有正交比较相等能否确定这个度规？** `MODEL` 轨道由仪器固定为单位圆球的大圆。对圆球标准单位切向 $u$，每单位标准角长的读数为 $W(x,u)=\sqrt{g_x(u,u)}$，其中 $g$ 是连续正定的黎曼度规。实验逐一比较一段象限弧与两段象限弧平均的长度。规则指定了用哪条路量尺；只要求它是标准圆球的大圆。

`ARGUED` 全部比较相等迫使 $g=c^2g_{\rm round}$，其中 $c>0$ 是共同平均读数。由[方向钟的判据](appendix-a-complementary-calibration-design.md#mirror-arc-directional-quarter-clock-blindness)，$W$ 沿每条大圆运动有四分之一周期，均值为 $c$。先考察 $h=W^2$。它绕第一体轴的权仅为 $-2,0,2$，绕第三体轴的权可以是四的任意倍数，这次包括零。沿用[方向次数计算](appendix-a-complementary-calibration-design.md#mirror-arc-directional-clock-minimum-angular-degree)的角动量界，仍有 $\ell\le8$。只有 $\ell=8$ 能带权 $\pm8$。以该节的 $T=M(M^2-16I)$ 取列 $-8,-4,0,4,8$ 与行 $-7,-5,-3,1,5$，子式为 $274678677504000$，故这一阶完全消失。沿任一初始标架 $b$ 的大圆运动遂有

$$
h_b(t)=A+P\cos(4t)+Q\sin(4t).
$$

$A,P,Q$ 随标架而变，都是旋转矩阵各项的多项式限制：保留下来的有限个整数自旋矩阵元可由标准三维表示的张量幂实现，从一个有限三角多项式提取三项也是线性运算。正定性给出 $A>\sqrt{P^2+Q^2}$。

置 $v=(P^2+Q^2)/A^2$。轨道上的共同均值意味着 $\sqrt A\,F(v)=c$，其中

$$
F(v)=\frac1{2\pi}\int_0^{2\pi}\sqrt{1+\sqrt v\cos t}\,dt,\qquad 0\le v<1.
$$

这里 $F$ 在 $0<v<1$ 解析，并且不可能满足非零的多项式关系 $H(v,F(v))=0$。事实上，当 $v\uparrow1$，$-F'(v)$ 按 $\log(1/(1-v))$ 的量级发散：微分后在 $t=\pi$ 的固定小邻域中，负导数的被积函数夹在 $1/\sqrt{1-v+(t-\pi)^2}$ 的两个正常数倍之间，邻域外的贡献有界。代数函数的导数仍是代数函数，可对其最小多项式作隐式微分。一个趋于无穷、却比 $(1-v)$ 的任一负幂增长都慢的函数 $Y$ 不会满足多项式关系：把 $\sum a_j(v)Y^j=0$ 中系数在一处的最小消失阶提出来，再除以该阶对应的最高 $Y$ 次幂；让 $v\uparrow1$，恰有一项留有非零极限。这里消失阶均取在 $v=1$。

若 $v$ 随标架而变，在旋转群的稠密有理 Cayley 坐标图中可取一条直线，使 $v$ 为非常数有理函数 $v(s)$，$A$ 也是 $s$ 的有理函数。参数 $s$ 在 $\mathbb C(v)$ 上代数，故 $F(v(s))=c/\sqrt{A(s)}$ 在 $v$ 上代数。该关系在一个开区间成立后由解析性延伸至 $0<v<1$，与前段矛盾。于是 $v$ 为常数，$A$ 也为常数。

若常数 $v>0$，$(P+iQ)/|P+iQ|$ 就给出 $SO(3)$ 到单位圆上的连续映射。沿第三轴转过一圈只改变大圆运动的起相，因而像绕单位圆四圈（符号由参数方向决定）。同一标架转过两圈的回路在 $SO(3)$ 中可缩，像的绕数却为 $\pm8$，矛盾。这正是 §30.8 的 $720^\circ$ 闭合在计量判别中的用途。故 $P=Q=0$，$h=c^2$。逐点极化切向二次型即给出所称度规。此处得到的是指定二维空间轨道的长度标定；对运动钟的固有时仍须给出时空模型。

<a id="mirror-arc-octant-all-frame-holonomy"></a>

**若所有观察标架都给一次与两次正交相同的相位输运，曲率一定为零吗？** `MODEL` 独立于[局部钟权](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-orthogonal-clock-triads)，在有向单位球面上给定一个光滑的 $U(1)$ 联络。以实单位写其曲率为 $B\,dS$，取约定使闭路相位为 $\exp(i\int B\,dS)$。从 $x$ 直到 $y$，与从 $x$ 经 $z$ 到 $y$ 比较。三个端点正交，三条短大圆边围出面积 $\pi/2$ 的八分球面。选择相反的绕向只会把相位共轭。这里允许连续转动整个测试三角形。读出量是两条空间路线平行输运的相对几何相位。上面的标量钟实验用两种恒定角速度、全程不停等来对齐到达时刻。若另一种对时程序插入原地等待，空间切向在等待期间为零，该段的空间输运为恒等。用物理仪器测这一相位时，须消去等待与运动可能积累的动力学相位。

`ARGUED` 若每一个转动的八分球都能读出真实通量，其读数唯一确定 $B$。为证此点，设连续差场在全部八分球上的积分为零。八个带符号八分球的指标函数可线性组合出常数、$\operatorname{sgn}z$ 和 $\operatorname{sgn}x\,\operatorname{sgn}y$，因此差场与它们的所有旋转均正交。常数项检测球谐零阶。对每一奇阶 $\ell$，$\operatorname{sgn}z$ 与轴对称谐波 $P_\ell(z)$ 的配对非零，因为

$$
\int_0^1 P_\ell(t)\,dt=\frac{P_{\ell-1}(0)-P_{\ell+1}(0)}{2\ell+1}\ne0
$$

（相邻偶阶在零点交替取正负值）。对于每一偶阶 $\ell\ge2$，$\operatorname{sgn}x\,\operatorname{sgn}y=\operatorname{sgn}(\sin 2\phi)$ 与实球谐 $P_\ell^2(z)\sin2\phi$ 的配对非零。方位角积分为四，且

$$
\int_{-1}^1P_\ell^2(t)\,dt=\int_{-1}^1(1-t^2)P_\ell''(t)\,dt=4
$$

由分部积分、$P_\ell(\pm1)=1$ 及 $\int_{-1}^1P_\ell=0$ 得到。这里上标 $2$ 是陪伴勒让德函数的阶。球面上每一阶球谐在旋转下不可约且只出现一次，故所有旋转的闭线性张成包含每一阶，差场只能为零。[球谐与旋转表示，§8.3](https://www.math.columbia.edu/~woit/QMbook/qmbook.pdf)

若仪器只读单位复相位，所有上述回路均报一的充要条件却是 $B$ 为常数 $4m$，其中 $m\in\mathbb Z$。每个八分球的真实积分连续地依赖于旋转，又必须落在 $2\pi\mathbb Z$，故在连通旋转群上恒为 $2\pi m$。减去常数场 $4m$ 后八分球的真实通量全为零，前段的唯一性给出结论。反向代入也立即成立。总通量除以 $2\pi$ 得第一陈数 $8m$。对全局有势的一形式，斯托克斯公式给出总通量为零，于是只剩 $m=0$。

一次额外的有理制备即可在理想精读下排除所有 $m\ne0$。取端点 $e_1,e_2$ 与中转点 $(2,2,1)/3$，其短弧三角形面积 $\Omega$ 满足 $\tan(\Omega/2)=1/7$，所以 $\cos\Omega=24/25$。若 $\Omega/\pi$ 有理，$e^{i\Omega}$ 是单位根，而有理代数整数 $2\cos\Omega=48/25$ 必须是整数，矛盾。故额外相位 $\exp(4im\Omega)$ 恰在 $m=0$ 时为一。此结论使用精确相位；要给有噪声的判别设统一误差阈值，还需限制候选陈数。

<a id="mirror-arc-orthogonal-clock-synchronization-drift"></a>

**若顺行和逆行的钟速可以不同，怎样判别这种差异来自局部漂移，还是来自两端的对时约定？** `MODEL` 在单位球面取连续标量 $L(x)$ 和光滑实一形式 $\alpha$。沿单位切向 $u$，每单位角长的读数为 $W(x,u)=L(x)+\alpha_x(u)>0$，不在停等期间积累。记边 $x\to y$ 上的漂移积分为 $J(x,y)=\int_x^y\alpha$，它在反向时换号。沿用[全部标架的半权绕行实验](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-orthogonal-clock-triads)，在每一组三正交轴上，从各端点和两个方向都读表。

`ARGUED` 如果每次直达读数等于绕行两段之和的一半，则 $L$ 必为常数且 $\alpha=0$。把同一比较及其全程反向实验的结果相加，标量部分满足原有的标架判据，故为常数。相减后，沿一个正向三角依次写三条漂移读数为 $a,b,c$。轮换直达边给出 $2a=-b-c,\ 2b=-c-a,\ 2c=-a-b$，故三者全为零。每个转动的八分球边界于是有真实循环积分零。由斯托克斯公式及[转动八分球的真实通量唯一性](appendix-a-complementary-calibration-design.md#mirror-arc-octant-all-frame-holonomy)，$d\alpha=0$。球面单连通，故 $\alpha=df$。对任意正交的 $x,y$，$0=J(x,y)=f(y)-f(x)$；经共同垂轴即可比较任意两点，得 $f$ 为常数。

同一台仪器也能记录两条路线各自的累计读数，先用反向实验提取漂移，再取直达减去绕行，两路都按原数使用。在此读法下，所有标架的差都为零的充要条件是 $\alpha=df$：其闭环积分恰测 $d\alpha$ 的八分球通量，任意端点对时偏移 $f(y)-f(x)$ 在这个差中抵消。若回到半权绕行，纯对时偏移会在每次比较中留下 $(f(y)-f(x))/2$。例如取 $f(x)=h x_1$，从 $e_1$ 到 $e_2$ 的该项是 $-h/2$。若所有半权比较对此纯漂移的绝对读数至多为 $\epsilon$，任意两个正交端点的 $f$ 值相差至多 $2\epsilon$，因而全球 $\sup f-\inf f\le4\epsilon$。选择哪一种比较，决定了对时偏移本身是否可测。

<a id="mirror-arc-orthogonal-light-conformal-clock-rates"></a>

**在一个明确的时空模型里，每个标架的正交光程预算都相等，位于不同地方的钟还可以走得不同吗？** `MODEL` 在 $\mathbb R\times S^2$ 取定常时空度规

$$
ds^2=-V(x)^2(dt-\omega_x(dx))^2+h_x(dx,dx).
$$

$V$ 为光滑正函数，$h$ 为正定空间二次型，$\omega$ 为光滑实一形式。固定同步坐标 $t$，令 $\|\omega\|_{h/V^2}<1$，使未来向的光在每一空间方向均有正坐标传播时间。用导轨把光脉冲约束在标准圆球指定的大圆边上，转弯处不计延迟。直达一段与经第三轴转弯两段都以实际光速行进。数据处理中把绕行用时除以二，称为每段的预算。[定常时空的光学度规](https://arxiv.org/abs/0811.2877)

`ARGUED` 在这个模型中，所有有向正交比较均等价，当且仅当度规在指定同步下可写成

$$
ds^2=V(x)^2\bigl(-dt^2+c^2\,d\Omega^2\bigr),\qquad c>0 .
$$

事实上，让 $ds^2=0$ 并取未来支，得 $dt=\sqrt{h(dx,dx)}/V+\omega(dx)$。把同一比较与两条路线反向后的比较相加，得到正定光学度规 $h/V^2$ 的全标架比较。[固定圆球导轨上的度规结论](appendix-a-complementary-calibration-design.md#mirror-arc-riemannian-quarter-clock-rigidity)给出 $h/V^2=c^2g_{\rm round}$。相减则单独测到有向漂移。由[一形式的正交比较](appendix-a-complementary-calibration-design.md#mirror-arc-orthogonal-clock-synchronization-drift)，$\omega=0$。反向代回，两路的坐标经过时间分别为 $c\pi/2$ 和 $c\pi$，归一化预算严格一致。任一光滑正 $V$ 都给出这些读数。若将两条实际记录直接比较，到达时刻相差 $c\pi/2$。

静止于 $x$ 的理想钟满足 $d\tau_x=V(x)\,dt$。例如取 $V(x)=(5+x_3)/5$。从南极连续发出两个脉冲，沿同一条固定路线到北极。定常性保证发射与接收的坐标时间间隔相等；两只当地钟测得的接收周期与发射周期之比为 $(6/5)/(4/5)=3/2$，相应频率比为 $2/3$。改用 $V\equiv1$ 时，正交光程预算逐项相同，极点钟的周期比却变为一。正交光程能标定光学几何；要确定不同区域的固有钟速，还要用钟或脉冲周期作比较。这个例子给出了可检验的自由度，未对产生该度规的物质或引力场方程作假设。

<a id="mirror-arc-prime-throat-signed-octant-word"></a>

**同样的生成元各用一次，观察者凭什么读出弧段的拼接顺序？** `MODEL` 从信息可生成性沙盘取范数五素数旋子 $1+2i$。此处让它在四元数寄存器上左乘为 $A(q)=(1+2i)q$；原沙盘在空间方向上用旋子共轭。用三次正交切割所得的八分球符号标记空间分量，另保留四个归一化坐标平方。取 $w>0$ 的输出代表元以固定整体符号。[§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

把咽喉门取为 $J(q)=\bar q i$，即 $J(w,x,y,z)=(x,w,-z,y)$。从 $q=(0,1,1,1)$ 出发，直接用整数计算得到
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` 两个输出的模方都为 $15$，全部四个坐标平方份额都为 $(1,4,9,1)/15$。两者却分别落在空间八分球 $(+,-,-)$ 和 $(-,-,-)$。相对共同腰部射线 $(1,1,0,0)$ 的平方投影 $(w+x)^2/(2\|q\|^2)$ 给出 $3/10$ 和 $1/30$。仅多保留这个有理读数，便能看到次序差 $4/15$。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

再在两条指令末尾各接六个相同的 $A$，所得都是七次 $A$ 加一次 $J$。用已知的共同旋转作逆标定，仍给出同一读数差。这个安排借用 Spectre／Mystic 计数矩阵第一列的七与一作为受控字数。Chair44 的七外围加一中心是空间装配规则；判断拼法是否合法及是否非周期，还需分别使用相应拼片的匹配条件。这里检验的是从计数能恢复多少顺序信息。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)
