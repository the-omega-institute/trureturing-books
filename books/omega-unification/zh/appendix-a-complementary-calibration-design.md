# 互补角校准设置的选择

仪器报告原生霍普夫探针的最优盒距。第一、第二制备球心的独立轴向偏移预算分别为 $2v$ 和 $2u$，共同偏移由 $e$ 控制。记 $P=u+v$、$d=v-u$、$Q_+=e+2v$、$Q_-=e+2u$。中央严格平衡支的最优盒距 $\mathscr B(P,Q)$ 对应对角实验室标架中两个取到最小值的球心角 $Q$ 和 $\pi+Q-2P$。制备角 $\pi/4$、$3\pi/4$ 的平衡读数分别是 $\mathscr B(P,Q_+)$、$\mathscr B(P,Q_-)$。中央测地线间隔满足 $0<t_g<t_*$，中央平衡间隔满足 $t_*<t_b\le\pi/4$。[互补制备角反演](https://github.com/the-omega-institute/trureturing-books/pull/5006)

## 极点附近的对称探针如何比较 Gram 块？ {#ou-near-pole-sorted-gram-contrast}

**近极点的 Gram 对比量（`MODEL / ARGUED / CERT`）。** 两种制备共用八个选定的正零点纵标，令 $T_i=(\gamma_i/\gamma_0)^2$。固定两个低点 $t_0=1$、$t_1=T_1$。每种制备在六条尾带 $[T_i-1/100,T_i+1/100]$（$i=2,\ldots,7$）中各选一点。每种制备的质量满足 $X_i\ge0$、$\sum_i X_i=1$、$X_0+X_1\ge\delta^2$。一转制备还须满足 $X_0\ge3X_1$，两转制备还须满足 $X_1\ge3X_0$。对低点 $j=0,1$ 和每个 $\sigma=\pm1$，取三个探针 $h_j+\sigma(\sqrt{t_j}-m\delta)$，其中 $m=1,2,3$。每种制备各自选取 $|h_j|\le\delta/2$。每块测量核 $K(x,y)=\sum_p w_p/[(x-p)(y-p)]$ 的六个不同矩阵元，其中 $w_{\pm\sqrt{t_i}}=X_i/2$。同一站的两块共用增益 $g_j\in[G,18G]$，其中 $G>0$。每块有各自的常数背景，增益之后每个矩阵元可叠加绝对值至多为 $\varepsilon$ 的任意误差。[正零点纵标的包围区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

取 $c=(1,-2,1)$，在每个带标签的站点将两块实测矩阵的 $c^{\mathsf T}Kc$ 对比量排序。六个矩阵元的系数之和为零，绝对值之和为 $16$。所以若两份无误差报告排序后的最大逐项差为 $D_{\rm read}$，逐矩阵元误差只需 $D_{\rm read}/32$ 就能使报告在中点重合。

令 $s=T_1$、$a=T_2-1/100$、$b=T_7+1/100$、$V=24875/7424$。平方高度为 $t$ 的一对极点，在平方高度为 $r$ 的另一站，按单位质量和增益计，对比量的首项为 $\delta^4 k(r,t)$，其中 $k(r,t)=2[(\sqrt r-\sqrt t)^{-6}+(\sqrt r+\sqrt t)^{-6}]$。记 $(A,B,C,D)=(k(1,a),k(1,b),k(s,a),k(s,b))$，并置 $q=VD-3B$。对一转制备 $P$ 与两转制备 $Q$，将 $(g_0^Q/g_0^P)(g_1^P/g_1^Q)$ 限在 $[\kappa^{-1},\kappa]$ 内，取 $\kappa=9-[216(3VC-A-q/6)+24]\delta^4$。

在上述增益约束和确定性误差模型下，两路排序报告相容所需的最小逐矩阵元误差除以 $G\delta^4$，极限为 $(1/9+q/6)/[32(1+V/3)]$，在包围区间中心约为 $0.002510665$。最优拟合的低点总质量首项分别为 $\delta^2$ 和 $3\delta^2$。第 $0$ 站的两个增益和 $Q$ 在第 $1$ 站的增益都可趋于 $G$，其余一个趋于 $9G$。第 $0$ 站在首阶居中，第 $1$ 站的 $|h_1|/\delta\to1/2$。[渐近界与逐矩阵元独立复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7378957517)

**两项混合核值与一个对角均值（`MODEL / CERT`）。** 在超静态乘积度量中，以相同恒定亚光速同步走完两条同端点等长路线的测地线段，直角转弯瞬时完成，中途不停留。平行输运同一单位指针，在终点平分轴标架中，两路的平方份额同为 $48400/48841$ 和 $441/48841$。仪器须固定横向正向，用 $-21/221$、$21/221$ 两个分量分别触发一转制备 $P$、两转制备 $Q$。[有理腰面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

由经典 RH，黎曼 $\zeta$ 函数的非平凡零点都在临界线上。从半宽 $\delta=10^{-6}$ 的包围区间中共用 $\gamma_0,\gamma_1,\gamma_2,\gamma_7$，置 $p_j=\gamma_j/\gamma_0$。在 $(p_0,p_1,p_2)$ 上给 $P$ 配质量 $(L(1-z),Lz,1-L)$，在 $(p_0,p_1,p_7)$ 上给 $Q$ 配质量 $(Lz,L(1-z),1-L)$。每项质量在 $\pm p_j$ 之间平分，由仪器设定。两路独立选择 $L\in[662\delta^2,1]$、$z\in[0,1/4]$。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [正零点纵标的包围区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

每路各取 $t\in[2.17530,2.17532]$、$\eta\in[-\delta,\delta]$，令 $x_m=1+(u+t+\eta-m)\delta$、$y_m=p_1+(v+t+\eta-m)\delta$，其中 $P$ 取 $(u,v)=(-1/2,3/8)$，$Q$ 取 $(1/2,-1/4)$。用上面的核，读出 $A_{\rm mix}=K(x_3,y_3)$、$B_{\rm mix}=K(x_h,y_h)$，其中 $h=53/29+13\delta/2$，另取两个对角核值 $K(x_2,x_2)$、$K(y_2,y_2)$ 的均值 $U$。四项读数共用一个增益 $g\ge g_{\min}>0$ 与同一加性偏置。取差值之比作为报告。

$$
O=\frac{2(U-A_{\rm mix})}{10^5(A_{\rm mix}-B_{\rm mix})}
$$

这个比值消去这两项标定量，对角核值互换也给出同一读数。

在包围区间中心，取 $t=2.17530$、$\eta=0$、$L=662\delta^2$、$z=1/4$，两路的无误差读数约为 $7.388000629$ 和 $89.972139858$。在整个参数盒内，实测分母保持为正。增益后每项绝对误差至多为 $0.0015429\,g_{\min}$ 时，$P$ 的实测比值低于 $55.4815$，$Q$ 的高于该阈值。保持两个混合核值的深度不变，把对角均值移到深度 $5$，在中心例中固定 $z_P=1/1000$，可使无误差读数精确重合，所需的 $z_Q$ 约为 $0.244941098$。[误差界与深度对比的有理复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7387700652)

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

## 两个参考臂如何分别标定尺度与效率？ {#ou-reference-click-scale-efficiency}

**效率未知时的参考点击（手工推导，ARGUED）。** 采用临界线定理 [@thm-ou-ch03-imported-rh]。固定截至 $T$ 的已知正零点高度目录，至少含两个不同高度，按解析重数计入，并以 $C_T=\sum_{0<\gamma\le T}\gamma^{-2}$ 归一化逆平方权重。设 $A>0$ 为待标定的共同尺度。已登记的倍率为 $\sqrt{18}$，相应的未知有效尺度为 $u=\sqrt{18}A$，令 $r_u(\gamma)=\gamma^2/(\gamma^2+u^2)$、$m_j=\mathbb E[r_u^j]$。第一矩即参考预解式 $C_T^{-1}\sum_{0<\gamma\le T}(\gamma^2+u^2)^{-1}$。对于全谱，由配对对数导数得到 $m_1=\xi'(1/2+u)/(2u\xi(1/2+u)C_\infty)$，其中 $C_\infty=\xi''(1/2)/(2\xi(1/2))$。第二矩为 $m_1+(u/2)m_1'(u)$。[共享算术钟](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)

每对实验臂共抽取一次高度。给定高度，两次理想点击独立发生，概率均为 $r_u(\gamma)$。每次点击以未知共同效率 $0<\eta\le1$ 保留，两个保留事件彼此独立，并且独立于高度与两次理想点击。记录保留的点击数 $K$，包括零次点击。于是 $a=\mathbb E[K]/2=\eta m_1$、$b=\Pr(K=2)=\eta^2m_2$。比值 $R=b/a^2$ 消去效率。对核函数求导得到

$$
\frac{d\log R}{d\log u}=4\left(\frac{m_3}{m_2}-\frac{m_2}{m_1}\right)>0.
$$

由柯西–施瓦茨不等式，不同的正高度给出严格不等式 $m_2^2<m_1m_3$。故精确总体读数先确定 $u$，再以 $\eta=a/m_1$ 确定效率。高度接近时，反演可能对误差敏感。

取合成高度 $1,2$，对应逆平方权重 $4/5,1/5$。取 $u^2=1$、$\eta=1/2$，完整点击计数分布为 $(261/500,99/250,41/500)$，且 $R=205/196$。取 $u^2=2$ 时，独立保留模型在任一正效率下均有 $R=10/9$。现允许保留事件相关，记共同边缘保留概率为 $\eta$、联合保留概率为 $\kappa$。在 $u^2=2$ 时取 $\eta=7/10$、$\kappa=369/800$，完整的三格计数分布又为 $(261/500,99/250,41/500)$。这种尺度歧义也适用于实际正零点权重：从 $\eta=1/2$ 的独立保留出发，将 $u^2$ 提高 $25\%$，适当选取相关损失即可使三格计数概率全部保持原值。绝对尺度标定还需要已知增益，因为若将核函数中的 $\gamma^2$ 换为带未知 $g>0$ 的 $g\gamma^2$，则只能确定 $A/\sqrt g$。[推导、素数幂平滑与精确计数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295938557)

## 均值重合时还能辨路吗？ {#ou-waist-cubic-slip-reading-details}

`MODEL` 取附录 A 的两条球腰路线，用静态乘积时空中的时钟、瞬时折转和较短路线上的等待，使两路的端点、到达事件和总固有时相同。沿两路平行输运同一初始指针 $e_1$。以末端指针的角平分线为第一轴安装公共定向标架，两指针方向为 $-J/2$ 和 $J/2$，两项带标号的平方投影逐项相同。[球腰路线与时钟标定](appendix-a-arc-body-transport.md#ou-waist-one-two-right-joins)

在经典 RH [@thm-ou-ch03-imported-rh] 的临界线上，取前两个不同的正零点纵标 $\gamma_a<\gamma_b$ 及其反号。两对总质量为 $1/4$ 和 $3/4$，各对在正负号间平分。以概率 $1/3$ 令 $\Gamma'=\Gamma$，否则独立重抽。令 $W(t)=\sin(\pi t/\gamma_b)$、$S=W(\Gamma)W(\Gamma')/(4\mathbb E[W(\Gamma)^2])$。第二对恰在正弦节点上，故 $S$ 在 $-1,0,1$ 上的概率为 $1/48,7/8,5/48$。每次试验以概率 $7/8$ 独立抽三槽，以概率 $1/8$ 复制第一槽到第二槽、另抽第三槽。[前两个正零点的标定](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

在槽 $j$ 制备 $H_{n,j}=S_j e^{in(\psi+\sigma\ell S_j+\delta_j)}$，其中 $\ell=8\arctan(1/64)$，一次转弯取 $\sigma=-1$，两次转弯取 $\sigma=1$。两阶谐波 $n=1,2$ 共用相位零点 $\psi$ 和该槽滑移 $\delta_j$。取 $Y_j=\operatorname{Im}(H_{1,i}H_{1,k}\overline{H_{2,j}})$，其中 $i,k$ 是其余两槽。读出 $Z=P(Y+e)$，$P$ 减去三槽的平均值。两路共用一个与三槽制备独立的误差律，该律在 $(\delta,e)\mapsto(-\delta,-e)$ 下不变，且 $|\delta_j|\le\eta$、$|e_j|\le\epsilon$。相位滑移与电子误差可以相关。

`ARGUED` 三个谐波的阶数满足 $1+1-2=0$，所以 $\psi$ 消去。两路的带符号平均读数能重合的最小滑移半宽 $\eta_*$ 落在 $(0.4727348667,0.4727348668)$ 弧度。此时若均值重合，滑移只能取 $\pm(\eta_*,\eta_*,-\eta_*)$，各占一半。

取 $x=(Z_1+Z_2)/2-Z_3$、$y=(Z_1-Z_2)/2$。用两次转弯的数据作标定，取正滑移下无电子误差的 $(x,y)$ 律，减去负滑移下无电子误差的 $(x,y)$ 律的中心反射，再除以 $185/147456$，得到有符号测度 $\kappa$。令 $u=\int x^2\,d\kappa$、$v=\int y^2\,d\kappa$。平移坐标时，三次式 $vx^3-3uxy^2$ 的增量对 $\kappa$ 的积分为零。两路的三次式总体均值因此仍有固定的非零差，与每种滑移下的电子误差律无关。在此滑移半宽下，若 $\epsilon=0.30$ 且两路均值重合，带符号报告的总变差距离严格大于 $1.459\times10^{-6}$。若改记 $\{Z,-Z\}$，任意允许的误差预算下两路的分布相同。[临界滑移与三次读数的推导和复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7328232600)

## 失去读数原点的四通道算例 {#ou-waist-four-origin-free-chords}

`MODEL / ARGUED` 取同端点、等长且以相同恒速行进的一转与两转腰面路径。沿两根终点输运指针的内角平分线选取记忆窗口，两路所得投影份额相同。四个通道同时读取，每个通道可各自从经典黎曼 $\zeta$ 的前两个正零点纵标中选取 $H_j$，再取 $u_j=\lambda_jH_j$，其中 $1/24\leq\lambda_j\leq1/22$。令 $S=(S_1,\ldots,S_4)\in\{-1,1\}^4$，各符号向量的概率为 $(1+\eta\prod_j S_j)/16$，其中 $0\leq\eta\leq1$。两转路径用 $T=S$，一转路径只翻转第一个符号来得到 $T$。仪器读出 $Y_j=\beta+e^{i\psi}q(u_j)e^{iT_j u_j}+e_j$，其中 $\beta$ 是共用复偏移，$\psi$ 是共用相位，$|e_j|\leq\epsilon$，而 $q(u)=M(1/2+iu)/M(1/2)$，$M$ 由 Mellin 重构给出。若纵标、增益、偏移、相位和误差的联合律在两路相同且独立于 $S$，则任意真子集上的符号服从同一均匀律，相应的读数也同分布。[腰面路径](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [前两个纵标的证书](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [Mellin 重构](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction)

只保留四点间的六条弦长，共用偏移和相位便消去。取 $\epsilon=0.18$，同号弦长小于 $0.73$，异号弦长大于 $0.73$。若有 $k$ 个负号，超过阈值的弦恰有 $k(4-k)$ 条。这个数为奇数当且仅当符号乘积为负，因此两转与一转路径报告奇数的概率分别是 $(1-\eta)/2$ 与 $(1+\eta)/2$。

取 $a=\gamma_1/24$、$b=\gamma_2/22$，其中 $\gamma_1<\gamma_2$ 为首两枚正纵标，并记 $v(u)=q(u)e^{iu}$。全取正号、令四个 $u_j$ 为 $(a,b,b,b)$，可达到最长理想同号弦 $D=|v(b)-v(a)|$。取符号 $(-,+,+,+)$ 且四个 $u_j$ 均为 $a$，可达到最短理想异号弦 $d=2q(a)\sin a$。每条弦长最多变化 $2\epsilon$，故在 $\epsilon<(d-D)/4$ 时，同号弦与异号弦仍可用一个阈值分开。若两次测量可分别标定，令第一组的单点与重合三点沿弦分开，第二组沿弦靠拢。每点移动 $(d-D)/4\approx0.186174$ 时，三条非零弦在两组中都长 $(d+D)/2$，两种相反符号奇偶性的配置首次给出同一份弦长报告。[弦长界、临界构造与区间核算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331348465)

## 参考点漂移下的折叠时钟 {#ou-folded-clock-drifting-references}

`MODEL / ARGUED / CERT` 对[腰球面上的等长路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)，假设理想测地接合、静态乘积度量、相同的恒定亚光速及共同初始指针的平行输运。以两条不同终端指针的角平分线注册切平面，两路指针的平方分量相同。另设带符号探测器，将相反的横向分量标定为制备 $Re^{\pm ia}$。由引入的临界线定理 [@thm-ou-ch03-imported-rh]，非平凡零点为 $1/2+i\gamma$。取 [@ex-ou-first-two-ordinates-prime-certificate] 中的首两枚正纵标，设 $a=\gamma_1/24$、$b=\gamma_2/22$。用对称 theta 尾部积分 $M(z)=\int_1^\infty\sum_{n\ge1}e^{-\pi n^2t}(t^{z/2}+t^{(1-z)/2})\,dt/t$，记 $Q(t)=M(1/2+it)/M(1/2)$、$R=Q(a)$、$u=R\cos(2a)$、$v=R\sin(2a)$、$k=Q(b)\sin b$。$M$ 的反射对称性由 [Mellin 重构](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction) 给出。

先固定参考点，再等概率抽取两路共用的振子相位 $\pm a$，将两种制备乘以同一个单位复相位因子。第一种制备位于 $(R,0)$ 或 $(u,v)$，第二种位于 $(R,0)$ 或 $(u,-v)$，两路在相反的时钟符号处达到实轴点。三个同时读取的参考通道为 $A=(r,s)$、$B=(j,k+h)$、$C=(l,-k+w)$，每个漂移坐标的绝对值至多为 $\eta=1/20$。每份报告将四点的全部六条平方弦长排序。两路各自的精确报告律相同，当且仅当 $s=0$、$h+w=0$ 且 $j=l$。共同的参考点间弦长在排序表的 $\ell^1$ 距离中相消。

保留共用时钟符号，求两种相位下表距的平均值，并允许每份报告独立地在非负排序表内移动，$\ell^1$ 误差半径为 $\epsilon$。此标定下最坏情形的平均距离为 $2(E-\epsilon)_+$。保持镜像的漂移给出 $E=2v(k-\eta)-(R-u)\eta$，任意共同漂移给出 $E=2v(k-\eta)-(3R-u)\eta$。由纵标区间和 $1-4t^2/121\le Q(t)\le1$，分别得 $1.32<E<1.40$ 和 $1.22<E<1.302$。达到锐阈值时两种相位下的配对报告均可取中点重合。非镜像漂移可能使单个相位更早失去分辨力。

有理算例取 $(R,u,v,k)=(1,5/13,12/13,4/5)$，$A=0$、$B=(1/20,k)$、$C=(-1/20,-k)$。参考点的质心为零，三张表的弦长平方和均为 $407/50$，但以排序表的 $\ell^1$ 距离为代价，两路各自的精确报告律之间的 Wasserstein-1 距离为 $1/13$。估计报告律需要独立试验。探测器、振子和 Mellin 传递均为该几何实验的额外仪器假设。[推导与有理数精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7336413437)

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

## 仿射制备反演的精确误差增益 {#ou-waist-affine-exact-gain-derivation}

`ARGUED` 令制备参数 $t$ 取在 $\mathbb R^d$ 中一个含内点的区域。若单次报告的概率向量为 $p(t)=b+At$，并且 $A$ 满列秩，便可用奇异值标定反演。整轮保持同一 $t$，条件独立曝光 $n\ge1$ 次。比较两份制备，假设其次数低于 $n$ 的各矩都相等。记最高矩的差为 $\Delta M_n$，完整 $n$ 次记录概率张量的差为 $\Delta R_n$。展开条件概率乘积，所有低次项抵消，故

$$
\Delta R_n=A^{\otimes n}\Delta M_n,\qquad
\|\Delta M_n\|_F\le\sigma_{\min}(A)^{-n}\|\Delta R_n\|_F .
$$

这个增益可由两组合法制备精确达到。取对应最小奇异值的单位右奇异向量 $v$，在制备域内选 $n+1$ 个等距点 $t_j=t_*+jh v$，$0\le j\le n$。按 $(-1)^{n-j}$ 的正负，把权重 $\binom nj/2^{n-1}$ 分给两组。每组权重和都是一。$n$ 阶前向差分消去所有低次矩，最高矩差为 $(n!h^n/2^{n-1})v^{\otimes n}$，正好达到上述范数比。

`CERT` 取四个报告，$b=(1,1,1,1)/4$，两个斜率列分别为 $(1,-1,0,0)/8$ 与 $(0,0,1,-1)/16$，参数在 $[-1,1]^2$。两次曝光的精确增益是 $128$。若仅报告第一个结果是否出现，单次比特率只依赖第一参数。四角等权和同符号对角两点等权具有相同的第一参数分布，因而给出任意长度的相同比特律。它们的二阶混合矩分别为零与一，两次完整报告中“先第一结果、再第三结果”的概率差为 $1/128$。[有限差分构造与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346619912)

### 固定制备表上的精确增益 {#ou-waist-catalogue-exact-gain-derivation}

`ARGUED` 若参数只能从非空表 $\{t_1,\ldots,t_N\}$ 选取，由低阶矩相同的两份制备所能产生的最高矩差，其方向恰由子空间

$$
S_n=\left\{\sum_j c_j t_j^{\otimes n}:
          \sum_j c_j t_j^{\otimes k}=0\text{ 对所有 }0\le k<n\right\}
$$

给出。约定 $t_j^{\otimes0}=1$。非零矩差的系数 $c$ 具有相等的正负总质量，分别归一化便得到两份制备，产生同方向的矩差。若 $S_n=\{0\}$，低阶矩已经确定第 $n$ 阶矩。否则把 $A^{\otimes n}$ 限制在 $S_n$ 上。该限制为单射时，最坏反演增益是其最小奇异值的倒数，由一对归一化制备达到。有非零核时，某两份制备的完整记录相同，其最高矩不同。这里允许 $A$ 本身降秩，因为实际制备表决定了需要辨认的方向。

对同一直线上的 $n+1$ 个不同参数点，用标量坐标 $s_j$ 表示其在线上的位置。取系数 $c_j=1/\prod_{k\ne j}(s_j-s_k)$。这是 Lagrange 基多项式的最高次系数，所以 $\sum_jc_j s_j^k=0$ 对 $k<n$ 成立，而 $\sum_jc_j s_j^n=1$。再分开归一化正负权重便得到等低阶矩的两份准备。

`CERT` 沿用上述四报告模型，若制备表只有 $(0,0),(1/3,0),(1,0)$，一份在两个端点以 $2/3,1/3$ 取样，另一份只取表中的 $(1/3,0)$。第一参数的二阶矩差为 $2/9$，而可达差空间仅由该轴的平方张量张成。固定表的精确增益为 $32$。把同一三点表放在第二参数轴上，完整报告的精确增益为 $128$。只记录第一个结果是否发生时，整张第二参数轴制备表给出同一个比特律。[固定表与非等距制备的有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346881922)

### 低阶矩同时变化时的最高矩增益 {#ou-waist-affine-unmatched-moment-gain-derivation}

`ARGUED` 对标量制备参数，令单次概率列向量为 $p(t)=b+ta$，其中 $a\ne0$、$\sum_x b_x=1$、$\sum_x a_x=0$。一次选定 $t$，随后条件独立地曝光 $n\ge1$ 次。假设制备域至少含 $n+1$ 个不同参数。现在比较两份任意制备，允许所有低阶矩同时变化。写 $r=(a\cdot b)^2/(\|a\|^2\|b\|^2)$，则从完整有序概率张量恢复第 $n$ 阶矩的精确 Frobenius 增益为

$$
\sup_{\Delta R_n\ne0}
\frac{|\Delta m_n|}{\|\Delta R_n\|_F}
=\frac{\sqrt{1-r^n}}{\|a\|^n(1-r)^{n/2}} .
$$

设 $S=\operatorname{span}\{a,b\}$，取 $f\in S$ 垂直于 $b$ 的单位向量并令 $f\cdot a>0$。由质量约束，$a,b$ 线性无关，故 $r<1$。投影全一向量到 $S$ 后归一化为 $w$，它垂直于 $a$，且 $(f\cdot w)^2=r$。所有对称的记录差都位于 $\operatorname{Sym}^n S$ 中与 $w^{\otimes n}$ 正交的超平面，因为记录差的概率总和为零。展开 $(b+ta)^{\otimes n}$，各次幂的系数构成 $\operatorname{Sym}^n S$ 的一组基。常数矩在两份制备间抵消，其余系数恰好张成上述超平面。

在该超平面上，$\langle f^{\otimes n},\Delta R_n\rangle=(f\cdot a)^n\Delta m_n$。把 $f^{\otimes n}$ 投影到超平面后，其范数为 $\sqrt{1-r^n}$，由此得到精确的泛函范数。任取制备域中的 $n+1$ 个不同点，Vandermonde 系统可解出实现任意矩差方向的零总量系数。把正负系数各自归一化后即可由两份制备达到取等方向。

`CERT` 取 $b=(3/4,1/4)$、$a=(1/8,-1/8)$、$t\in[-1,1]$。一般 $n$ 的增益平方为 $40^n-8^n$。两次曝光时，一份在 $-1,1$ 处取权 $13/24,11/24$，另一份取 $0$。矩差为 $(-1/12,1)$，完整记录差为 $(0,-1/96,-1/96,1/48)$，精确增益为 $16\sqrt6$。若两份制备的一阶矩匹配，同一仪器的精确二阶增益为 $32$。[两次曝光的有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347644026)

### 多参数制备的误差增益 {#ou-waist-multivariate-free-moment-gain-derivation}

`ARGUED` 令 $p(t)=b+At$，其中 $\mathbf1^\top b=1$、$\mathbf1^\top A=0$，$A$ 满列秩，参数域有内点。整轮保持同一个 $t$，给定它后独立曝光 $n\ge1$ 次。比较两份制备，允许所有低阶矩变化。设 $S=\operatorname{span}(\{b\}\cup\operatorname{im} A)$，$w$ 为全一向量在 $S$ 上投影的单位方向，并令

$$
D=(I-bb^\top/\|b\|^2)A,\qquad L=D^+,\qquad u=(Lw)^{\otimes n},
$$

其中 $D^+$ 是 Moore–Penrose 伪逆。由质量条件，$b$ 与 $A$ 的列线性无关，故 $D$ 仍满列秩。因 $Lb=0$、$LA=I$，$L^{\otimes n}$ 将完整记录差送到第 $n$ 阶矩差。

记录差位于 $\operatorname{Sym}^n S$ 中与 $w^{\otimes n}$ 正交的超平面。在有内点的参数域上，次数至多 $n$ 的非零多项式不能处处消失，因此概率张量 $p(t)^{\otimes n}$ 张成整个 $\operatorname{Sym}^n S$。这些张量都具有单位总质量，所以超平面的任一方向可以写成它们的有限线性组合，系数和为零。将系数的正负部分分别归一化，就能以两份合法制备实现该方向。在对称参数张量空间上取下列算子的最大特征值，便得到精确 Frobenius 增益的平方。

$$
\lambda_{\max}\!\left(\bigl((D^\top D)^{-1}\bigr)^{\otimes n}-u u^\top\right).
$$

投影到零质量超平面产生的这一项秩至多为一。单参数时，上式退回前一节的闭式。

`CERT` 取 $b=(1/4,1/4,3/8,1/8)$，$A$ 的两列分别为 $(1,-1,0,0)/8$ 与 $(0,0,1,-1)/16$，参数在 $[-1,1]^2$。此时 $D^\top D=\operatorname{diag}(1/32,1/144)$，$Lw=(0,-4)$。两次曝光的三个对称方向的特征值为 $1024,4608,20480$，故精确增益为 $64\sqrt5$。一份制备在第二参数轴的 $-1,1$ 处取权 $21/40,19/40$，另一份取原点。其二阶矩差的范数为一，有序记录差的范数平方为 $1/20480$，恰好达到上界。[多参数推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348107619)

### 基准概率何时提高反演增益？ {#ou-waist-affine-gain-growth-derivation}

`ARGUED` 记 $G_0=(A^\top A)^{-1}$、$z=G_0 A^\top b$、$b_\perp=b-Az$，并令 $v=z/\|b_\perp\|$。质量条件给出 $b_\perp\ne0$。由秩一求逆公式，$(D^\top D)^{-1}=G_0+vv^\top$。质量方向为 $w=b_\perp/\|b_\perp\|$，而 $Lw=-v$，所以低阶矩可变化时的平方增益算子为

$$
K_n=(G_0+vv^\top)^{\otimes n}-(vv^\top)^{\otimes n}.
$$

记 $\lambda=\lambda_{\max}(G_0)$、$\Lambda=\lambda_{\max}(G_0+vv^\top)$、$\beta=\|v\|^2$。匹配低阶矩时的平方增益为 $\lambda^n$。在对称张量空间上，$\Lambda^n-\beta^n\le\lambda_{\max}(K_n)\le\Lambda^n$。上界来自减去半正定项，下界用 $G_0+vv^\top$ 的最高单位特征向量的 $n$ 次张量取 Rayleigh 商。因 $G_0$ 正定而 $\Lambda>\beta$，增益的 $n$ 次根趋于 $\sqrt{\Lambda}$。

对每个 $n\ge2$，自由低阶矩严格提高增益恰当 $\Lambda>\lambda$。令 $E$ 为 $G_0$ 的最高特征空间。若 $v$ 在 $E$ 上有非零投影，取单位 $x\in E$ 使 $\gamma=(v\cdot x)^2>0$。$x^{\otimes n}$ 的 Rayleigh 商为 $(\lambda+\gamma)^n-\gamma^n>\lambda^n$。若 $v\perp E$ 且 $\Lambda>\lambda$，取单位 $x\in E$ 和对应 $\Lambda$ 的单位特征向量 $y$，将一个 $x$ 与 $n-1$ 个 $y$ 对称张量化。修正项在这个向量上为零，得到特征值 $\lambda\Lambda^{n-1}>\lambda^n$。若 $\Lambda=\lambda$，则 $v\perp E$，任取单位 $x\in E$ 即由 $x^{\otimes n}$ 达到上界 $\lambda^n$。单次曝光时 $K_1=G_0$。

若 $v\perp E$，可直接用原仪器的 $G_0$ 判定是否越过阈值。$\Lambda>\lambda$ 当且仅当 $v^\top(\lambda I-G_0)^+v>1$。在 $E^\perp$ 上，$\lambda I-G_0$ 正定，用其逆平方根作合同变换后，减去的秩一项的唯一可能非零特征值正是这个量。

`CERT` 取斜率列 $(1,-1,0,0)/8$、$(0,0,1,-1)/9$，参数域为 $[-1/4,1/4]^2$，则 $G_0=\operatorname{diag}(32,81/2)$。两组基准 $(1/2,1/8,3/16,3/16)$ 和 $(9/16,1/16,3/16,3/16)$ 都仅沿第一参数轴偏移。其 $\beta$ 分别为 $144/17$ 和 $256/17$，处于阈值 $17/2$ 的两侧。后一组在每个 $n\ge2$ 都提高增益，前一组保持原增益。[阈值推导和有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348484908)

### 秩一修正造成多大的谱缺口？ {#ou-waist-affine-spectral-deficit-derivation}

`ARGUED` 记 $H=G_0+vv^\top$，$\kappa_n=\lambda_{\max}(K_n)$，并沿用 $\Lambda=\lambda_{\max}(H)$、$\beta=\|v\|^2$。若 $H$ 的最高特征空间中有单位向量 $y\perp v$，则 $y^{\otimes n}$ 恰好达到上界 $\kappa_n=\Lambda^n$。否则最高特征值简单。取其单位向量 $y$，令 $a=|\langle v,y\rangle|^2>0$，则 $\kappa_n<\Lambda^n$，因为 $y^{\otimes n}$ 是 $H^{\otimes n}$ 唯一的最高特征方向，而修正项在这个方向上为正。

在对称张量空间中，写 $e=y^{\otimes n}$、$u=v^{\otimes n}$，记 $w$ 为 $u$ 在 $e^\perp$ 上的投影，$B$ 为 $H^{\otimes n}$ 在 $e^\perp$ 上的限制。至少有两个参数时，记 $H$ 的次大特征值为 $\Lambda_2$。上一节的下界给出 $d_n=\Lambda^{n-1}(\Lambda-\Lambda_2)-\beta^n>0$ 时，$\kappa_n$ 严格超过 $\lambda_{\max}(B)=\Lambda^{n-1}\Lambda_2$。在此区间，秩一特征值方程 $1=\langle u,(H^{\otimes n}-\kappa_n I)^{-1}u\rangle$ 可沿 $e$ 与 $e^\perp$ 分解，得到

$$
\Lambda^n-\kappa_n
=\frac{a^n}{1+\langle w,(\kappa_n I-B)^{-1}w\rangle}.
$$

因 $\|w\|^2=\beta^n-a^n$，右侧介于 $a^n/[1+(\beta^n-a^n)/d_n]$ 与 $a^n$ 之间。由 $\beta<\Lambda$，条件 $d_n>0$ 对充分大的 $n$ 成立，且两界除以 $a^n$ 后都趋于一。因此缺口渐近于 $a^n$，相对缺口渐近于 $(a/\Lambda)^n$。在单参数情形，补空间为空，缺口恒为 $a^n$。[秩一谱缺口推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351563736)

## 观测轴与门读数的依赖段落

<a id="mirror-arc-prime-throat-signed-octant-word"></a>

**同样的生成元各用一次，观察者凭什么读出弧段的拼接顺序？** `MODEL` 从信息可生成性沙盘取范数五素数旋子 $1+2i$。此处让它在四元数寄存器上左乘为 $A(q)=(1+2i)q$；原沙盘在空间方向上用旋子共轭。用三次正交切割所得的八分球符号标记空间分量，另保留四个归一化坐标平方。取 $w>0$ 的输出代表元以固定整体符号。[§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

把咽喉门取为 $J(q)=\bar q i$，即 $J(w,x,y,z)=(x,w,-z,y)$。从 $q=(0,1,1,1)$ 出发，直接用整数计算得到
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` 两个输出的模方都为 $15$，全部四个坐标平方份额都为 $(1,4,9,1)/15$。两者却分别落在空间八分球 $(+,-,-)$ 和 $(-,-,-)$。相对共同腰部射线 $(1,1,0,0)$ 的平方投影 $(w+x)^2/(2\|q\|^2)$ 给出 $3/10$ 和 $1/30$。仅多保留这个有理读数，便能看到次序差 $4/15$。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

再在两条指令末尾各接六个相同的 $A$，所得都是七次 $A$ 加一次 $J$。用已知的共同旋转作逆标定，仍给出同一读数差。这个安排借用 Spectre／Mystic 计数矩阵第一列的七与一作为受控字数。Chair44 的七外围加一中心是空间装配规则；判断拼法是否合法及是否非周期，还需分别使用相应拼片的匹配条件。这里检验的是从计数能恢复多少顺序信息。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

## 沿路标记、轴信息与卦门抽样

<a id="mirror-pole-midpoint-detector-axis-knowledge"></a>

**保持[终点干涉](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-whichway-visibility)相同，观察者能否通过改变记忆窗方向，读到更多的路径信息？** `MODEL` 仍以 $w$ 向纯自旋出发。直达与折行在中点给出的布洛赫向量为 $w$ 与 $v=\cos\alpha\,w-\sin\alpha\,h$。让两份记忆记录自旋沿单位方向 $n$ 的正负本征态，记录内积为固定的 $\kappa\in[0,1)$。两路的记忆混合只有权重不同，因此迹距离为
$$
D_n=\tfrac12 |n\cdot(w-v)|\sqrt{1-\kappa^2}.
$$

`ARGUED` 若已标定 $h$，取 $n$ 平行于 $w-v$，便达到最大值 $\sin(\alpha/2)\sqrt{1-\kappa^2}$。若须在 $h$ 未告知时选定单一固定轴，记 $n_\parallel=n\cdot w$、$n_\perp=n-n_\parallel w$。让 $h$ 遍历横向平面，$|n\cdot(w-v)|$ 的最小值为 $\max\{0,(1-\cos\alpha)|n_\parallel|-\sin\alpha\|n_\perp\|\}$。故只有 $n=\pm w$ 把最坏情形的迹距离提高到 $\sin^2(\alpha/2)\sqrt{1-\kappa^2}$。

在给定 $h$ 的同一实验内，上述两种轴都位于 $(w,h)$ 平面。把标记写成记忆和态乘 $I$ 加记忆差态乘泡利矩阵 $\sigma_n$，两个记忆分量因 $\kappa$ 实而正交。两臂的联合态重叠为 $\big[(1+\kappa)+(1-\kappa)\cos\alpha\big]/2$，因为 $n$ 与逆旋转后的轴相差 $\alpha$，两轴的叉积垂直于初始布洛赫向量 $w$。因此这两种轴给出相同的终点条纹，同时能在记忆中留下不同数量的可辨路径信息。例如 $\cos\alpha=3/5,\ \sin\alpha=4/5,\ \kappa=3/5$ 时，事先知道方位与预先固定纵轴的迹距离分别为 $4/(5\sqrt5)$ 与 $4/25$，两者的可见度同为 $23/25$。

<a id="mirror-pole-marked-clock-two-calibrations"></a>

**若[中途的记忆标记](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-whichway-visibility)与钟差同时影响亮度，怎样分开测量？** `MODEL` 固定已知绕角 $\alpha$，让记忆只标记 $w$ 向自旋。令 $p=(1-\cos\alpha)/2$，则两臂的标记重叠给出可见度 $V=1-p(1-\kappa)>0$。再引入与自旋及记忆独立的标量相位延迟 $d$，在同一事件合束，匹配存储状态并校准其余相位。例如在赤道绕角为 $\pi/2$ 的等钟方案中，保持前半程与标记不变。直达钟后半程以 $v$ 走 $\pi/2$，另停留 $5\pi/4-\pi/(2v)$。首次到达仍对齐，直达减折行的固有时差为 $d=\pi/4-(\pi/2)q(v)$，其中 $q(v)=v/(1+\sqrt{1-v^2})$。速率 $3/5,4/5,12/13$ 分别给出 $+\pi/12,0,-\pi/12$。两路共享一次临界线零点抽样，用完整的正负零点谱、重数和 $1/[Z(1+\gamma^2)]$ 权重，记 $F(t)=\mathbb E\cos(\gamma t)$。可控增益 $g$ 下，暗端口读数为 $P(g)=[1-VF(gd)]/2$。[上游冻结的经典 RH 声明](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` 先测零增益，就有 $V=1-2P(0)$、$\kappa=1-2P(0)/p$。当 $d\ne0$ 时，[显式公式的第一个素数折点](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)给出 $g_*=\log2/|d|$ 与导数跃量 $J=-V|d|\log2/(2Z\sqrt2)$。两次测量合在一起满足
$$
\frac{g_*J}{1-2P(0)}=-\frac{(\log2)^2}{2Z\sqrt2}.
$$
这分别读出了标记重叠与延迟大小。对称的零点谱使 $d$ 与 $-d$ 等读。若只在 $0<g<G$ 找尖点，首跳须满足 $|d|>\log2/G$；$d=0$ 时曲线为常量。零增益亮度上的绝对误差 $\epsilon$ 给 $\kappa$ 带来至多 $2\epsilon/p$ 的绝对误差，故短小绕角会降低标记重叠的反演精度。若能在零增益附近精确读取连续曲线，还可用短延迟式 $ZF(t)=Z+(|t|/2)\log|t|+O(|t|)$，直接得到 $\lim_{g\downarrow0}[P(g)-P(0)]/[g\log(1/g)]=V|d|/(4Z)$。这解释了只找素数尖点与测量整个曲线拥有不同的分辨能力。有限零点表的平滑响应还需单独校准。[短延迟推导](https://github.com/the-omega-institute/trureturing-books/blob/eb0754d540818334186b8b7bf522c16d4735b32f/books/omega-unification/zh/ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-law-local-logarithm)

<a id="mirror-pole-complex-marker-phase-disk"></a>

**若两种中点记忆只相差一个相位，单看记忆辨不出路径，终点条纹还会变化吗？** `MODEL` 沿用[等钟路线的中点自旋标记](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-whichway-visibility)，现在允许等距标记作用中的 $\kappa=\langle m_+|m_-\rangle$ 为复数，$|\kappa|\le1$。相对的受控相位属于装置的标定。只给出两条记忆射线还不足以固定这个相位。令 $p=(1-\cos\alpha)/2$，其中 $0<\alpha<\pi/2$。

`ARGUED` 两臂联合态重叠为 $\zeta=1-p+p\kappa$，记忆单独可见的迹距离为 $D_{\rm mem}=p\sqrt{1-|\kappa|^2}$。两者满足
$$
D_{\rm mem}^2+|\zeta-(1-p)|^2=p^2 .
$$
在二维记忆中任意容许的 $\kappa$ 都可实现，故 $\zeta$ 填满以 $1-p$ 为圆心、$p$ 为半径的圆盘，且 $|\zeta|\ge\cos\alpha>0$。例如 $\kappa=-1$ 时两份记忆为同一射线，$D_{\rm mem}=0$，而 $\zeta=\cos\alpha$，零参考相位下的暗端口概率为 $p$。标记作用在两个自旋分量间留下的相位可以在终点测得。

若同时有[独立的零点相位延迟](#mirror-pole-marked-clock-two-calibrations)，调节参考相位 $\vartheta$ 可测 $P_\vartheta(g)=[1-\mathrm{Re}(e^{i\vartheta}\zeta)F(gd)]/2$。于是 $(1-2P_0(g))+i(2P_{\pi/2}(g)-1)=\zeta F(gd)$。取零增益即可读出 $\zeta$ 的两个分量；再将各增益的复读数除以零增益读数，就得到与标记相位无关的 $F(gd)$。

<a id="mirror-pole-marker-random-axis-disclosure"></a>

**[中点自旋的测量轴](#mirror-pole-midpoint-detector-axis-knowledge)能随机选择并记入日志时，何时应把测量方向放在横向平面？** `MODEL` 未知行程方向 $h$ 先固定，测量者随后独立抽取轴 $n$ 并保留轴标号。制备记忆后，解码者获知 $h$，再判别等先验的直达与折行。令 $A=1-\cos\alpha,\ B=\sin\alpha$。给定 $h$，带轴标号的记忆态迹距离是 $\sqrt{1-\kappa^2}\,\mathbb E_n|n\cdot(Aw+Bh)|/2$。

`ARGUED` 将轴的选择绕 $w$ 随机旋转可使各 $h$ 的性能一致，达到原策略对所有方位的平均值。只需在固定极角 $\delta\in[0,\pi/2]$ 上取均匀方位，再选最佳极角。写 $a=A\cos\delta,\ b=B\sin\delta$，待最大化的是 $|a+b\cos\phi|$ 对均匀 $\phi$ 的均值。$a\ge b$ 时该均值为 $a$。$0\le t=a/b\le1$ 时，积分为
$$
\frac{2AB}{\pi}\frac{\sqrt{1-t^2}+t\arcsin t}{\sqrt{A^2+B^2t^2}} .
$$
导数的符号由 $A^2\arcsin t-B^2t\sqrt{1-t^2}$ 给出。令 $x=\arcsin t$，则 $t\sqrt{1-t^2}/\arcsin t=\sin(2x)/(2x)$ 严格递减，内部临界点只可能为极小值。比较纵轴与横向平面两个端点，最优的最坏情形迹距离是 $\sqrt{1-\kappa^2}\max\{A/2,B/\pi\}$。分界为 $\tan(\alpha/2)=2/\pi$，小绕角时选横向随机轴。

若解码者始终收不到 $h$，以均匀方位作先验便给最坏情形判别率一个上界。此时横向分量平均为零，任意已记入日志的轴分布都有迹距离至多 $\sqrt{1-\kappa^2}\,A/2$；选 $n=w$ 对每个 $h$ 都能取到。路径标签何时进入记忆，决定了随机选轴能否带来增益。

<a id="mirror-pole-marker-optimal-finite-axis-catalogue"></a>

**[随机横向轴](#mirror-pole-marker-random-axis-disclosure)若只能从 $K$ 种仪器设置中挑选，最坏情形会损失多少分辨率？** `MODEL` 仍在标记后公开 $h$。用概率 $p_j$ 抽取横向平面中无向单位轴 $n_j$，并把轴标号写入日志。允许自行选择方向和概率，设置数至多 $K\ge2$。带日志的最坏情形迹距离是 $\sin\alpha\sqrt{1-\kappa^2}/2$ 乘以 $\min_{\|h\|=1}\sum_j p_j|n_j\cdot h|$，其中 $h$ 在横向平面中。

`ARGUED` 后一个因子是平面线段和 $Z=\sum_j p_j[-n_j,n_j]$ 以原点为心的内切圆半径。轴共线时它为零。其余情形 $Z$ 的周长为 $4\sum_jp_j=4$，边数 $m\le2K$，因为每条生成线段沿边界各正反走一遍。若它包含半径 $r$ 的圆，将各边的支撑线平移到与圆相切，所得多边形包含在原图形内。相邻外法线的夹角 $\delta_j$ 之和为 $2\pi$，新周长为 $2r\sum_j\tan(\delta_j/2)\ge2mr\tan(\pi/m)$。$m\tan(\pi/m)$ 随 $m\ge3$ 递减，故
$$
r\le \frac1K\cot\!\left(\frac{\pi}{2K}\right).
$$
等角间隔的 $K$ 条无向轴配等概率，给出正 $2K$ 边形并取等号。两条正交轴时，最坏迹距离是 $\sin\alpha\sqrt{1-\kappa^2}/4$；设置数趋于无穷时，它趋于 $\sin\alpha\sqrt{1-\kappa^2}/\pi$。

<a id="mirror-pole-marking-hexagram-hours"></a>

**若用六十四卦门为中点自旋选择观测轴，一拍与两拍会给出相同的路径信息吗？** `MODEL` 取 $w=i,\ q_0=1$。每拍独立均匀选取左右卦旋子 $l,r\in\{(1\pm i\pm j\pm k)/2\}$，更新 $q\mapsto l q r^{-1}$，以 $n=q i q^{-1}$ 为有向标记轴。解码者保留轴标号，并在标记后获知 $h=h_jj+h_kk$。[《量子几何》§38.18 的双侧门](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` 首拍的六十四种组合在 $+i,-i$ 各有 16 种，在 $+j,-j,+k,-k$ 各有 8 种。忽略正负后，每枚卦旋子把三条坐标轴线循环移一位，正向和反向各有四枚。左右指数之差在三元循环群的非平凡特征标上均值为 $1/4$。因此独立更新 $m$ 拍后的轴线概率为 $P_i=(1+2\cdot4^{-m})/3$、$P_j=P_k=(1-4^{-m})/3$。对 $m\ge1$，每条线上正负等概率：每类四枚旋转的坐标符号模式遍历保持定向的四种对角符号变换，与独立旋转相乘仍在相应类内均匀。

令 $A=1-\cos\alpha,\ B=\sin\alpha$。由[带轴标号的记忆读数](#mirror-pole-marker-random-axis-disclosure)，固定 $h$ 的迹距离为 $\sqrt{1-\kappa^2}[A P_i+B P_j(|h_j|+|h_k|)]/2$。最坏方位使括号中的绝对值之和为一。增加拍数会在 $B>2A$ 时提高最坏迹距离，在 $B<2A$ 时降低它。恰好 $\tan(\alpha/2)=1/2$ 时，$(\cos\alpha,\sin\alpha)=(3/5,4/5)$，每一拍数的最坏迹距离都等于 $\sqrt{1-\kappa^2}/5$。若有向轴标号全部丢弃且仪器保持原来的正负记忆标号，任意 $m\ge1$ 时，正负对称使两路径给出相同的记忆混合。

<a id="mirror-pole-hexagram-minimum-axis-labels"></a>

**[六十四卦产生的观测轴](#mirror-pole-marking-hexagram-hours)有六个带符号的结果，能否把日志压缩成更少的标号？** `MODEL` 取至少一拍，每个 $n\in\{\pm i,\pm j,\pm k\}$ 的概率 $\mu_n$ 均为正。限定为经典日志的确定性压缩，只改变轴标号，不改变已制备的记忆。设 $0\le\kappa<1$，$0<\alpha<\pi/2$，$A=1-\cos\alpha,\ B=\sin\alpha$。若把若干轴归进同一个日志类 $b$，则给定 $h$ 时，可取得的记忆迹距离是
$$
\frac{\sqrt{1-\kappa^2}}2\sum_b\left|\sum_{n\in b}\mu_n\,n\cdot(Ai+Bh)\right|.
$$

`ARGUED` 要在事先未知的每个 $h$ 上保留六种标号的全部分辨力，须在每个类中都使绝对值的三角不等式取等。六个带符号项分别正比于 $\pm A,\ \pm B h_j,\ \pm B h_k$。任取其中两种不同标号，总能找到某个单位方位 $h$ 使它们严格异号。因此只要合并任意两种标号，某个方位的分辨力便会损失。全方位保真所需的最少日志类数是六。

若在压缩前已获知本次 $h$，只需保存一位：按 $n\cdot(Ai+Bh)$ 的正负归类，零项任意分配，即可在这个 $h$ 上取等。若一个轴标号也不保留，两种记忆混合由正负对称完全一致。六个标号与一位日志对应两种不同的披露时序。

## 半圈路线上的指针与自旋观测

<a id="mirror-hexagram-native-semicircle-pointer-gap"></a>

**[两个直角的门路径](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hexagram-antipodal-two-right-count)有平滑半圈给出相同的末端指针，这条半圈本身能否由原有门走出？** `MODEL` 取 $u=i,v=j$，故 $w=(i+j)/\sqrt2$。比较路线须由门的短大圆弧组成，并沿同一平滑大圆半圈首次到达南极。两极切空间沿用同一组环境坐标。

`ARGUED` 一步门不能从北极直达南极，因此半圈内部至少有一个赫维茨端点。如果它在赤道，它是有向坐标轴；若其四个坐标均为 $\pm1/2$，它确定的赤道方向是单位体对角线。每个这样的方向都能借相应中间点用两步实现。面对角 $w$ 所在的直达半圈内部没有这样的门端点。记合法平滑半圈的方向为 $n$，其末端输运为 $H_n=I-2nn^\mathsf T$。面对角 $w$ 与各 $n$ 的最大绝对内积为 $\sqrt{2/3}$，在 $n_\pm=(i+j\pm k)/\sqrt3$ 处达到。因此
$$
\min_n\|H_n-H_w\|_{\rm op}
=\min_n 2\sqrt{1-(w\cdot n)^2}=\frac{2}{\sqrt3}.
$$
把初始指针对准 $w$，两种输运所得向量之间的距离就等于式中的算子范数。让两条路线在终点对准时钟也保留这个差别。这个正下界来自门可提供的中间点。

<a id="mirror-hexagram-native-semicircle-mixture-gap"></a>

**如果每次从[可走的平滑半圈](#mirror-hexagram-native-semicircle-pointer-gap)里随机挑一条，只看平均指针，能否复现两个直角？** `MODEL` 折行目标的平分方向固定为 $w=(i+j)/\sqrt2$。将方向为 $n$ 的平滑半圈以概率 $p_n$ 混合，在相同端点参考系中读取三分量指针的均值。平均输运为 $\overline H=\sum_n p_n H_n$。

`ARGUED` 把初始指针和读出轴都设为 $w$，所得偏差满足
$$
w^\mathsf T(\overline H-H_w)w=2\bigl(1-\mathbb E(n\cdot w)^2\bigr)\ \ge\ 2/3.
$$
在 $n_\pm=(i+j\pm k)/\sqrt3$ 两条线上等概率取样，二阶矩为 $(2/3)ww^\mathsf T+(1/3)kk^\mathsf T$。故 $\overline H-H_w=(2/3)(ww^\mathsf T-kk^\mathsf T)$，算子范数恰为 $2/3$。若想达到这一界，所有概率须放在这两条线上；两线权重不等会留下横向分量，此时沿 $w$ 的输入已给出更大的向量偏差。最优等权混合因而由读数确定到每条线的总概率。

<a id="mirror-hexagram-coherent-pointer-half"></a>

**[随机选择半圈](#mirror-hexagram-native-semicircle-mixture-gap)留下了指针偏差。若到终点才相干擦除路线记录，能否精确复现双直角输运？** `MODEL` 把三分量指针制备成可相干读出的三维态，固定共同端点参考系，校准各支路的时钟、相位及辅助记录。控制寄存器一次选择一条原有平滑半圈。制备和末端成功投影分别是单位向量，成功分支作用为 $K=\sum_n z_n H_n$，其中 $\sum_n|z_n|\le1$ 来自柯西不等式。

`ARGUED` 取 $w=(i+j)/\sqrt2$、$n_\pm=(i+j\pm k)/\sqrt3$。代入 $H_n=I-2nn^\mathsf T$ 得
$$
H_w=\tfrac34(H_{n_+}+H_{n_-})-\tfrac12 H_k.
$$
按概率 $3/8,3/8,1/4$ 的平方根制备三条路线，在 $k$ 支路加负号，再投影回原控制态。由上式 $K=H_w/2$，每个指针输入的成功率都为 $1/4$。成功后，连同与指针纠缠的参考态在内，所得输运与双直角目标完全一致。

这个成功率可从两个矩阵元直接限制。令 $L(X)=X_{kk}-X_{ij}$，每个原有轴向或体对角半圈都有 $|L(H_n)|\le1$，目标则有 $L(H_w)=2$。若 $K=cH_w$，便有 $2|c|\le\sum_n|z_n|\le1$。所以在一次受控选路、一次秩一成功投影的实验中，$1/4$ 已经最优。逐次登记成功旗标仍可辨认这种制备。

<a id="mirror-hexagram-shared-control-spin-or-pointer"></a>

**若同一组平滑路径既要供指针读取，又要允许改用自旋，[相干擦除](#mirror-hexagram-coherent-pointer-half)还有效吗？** `MODEL` 固定书中[左不变自旋参考](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-antipodes-right-joins-bisector-spin)。有向半圈的自旋输运为 $S_n=-n$，反向选择 $-n$ 使自旋矩阵变号。探针可处于指针与自旋两个可区分扇区的直和，目标在两个扇区分别为 $H_w,S_w$。两者的参考相位均已校准。

`ARGUED` 只用自旋时，对 $n_\pm=(i+j\pm k)/\sqrt3$ 等幅制备和擦除，成功自旋算子为 $(S_{n_+}+S_{n_-})/2=\sqrt{2/3}\,S_w$。对任意允许半圈有 $|n\cdot w|\le\sqrt{2/3}$，因此将成功算子的自旋系数投向 $w$ 即知 $2/3$ 已是最佳成功概率。

现在要求一个控制在两个扇区都给相同的成功振幅。沿用[指针实验](#mirror-hexagram-coherent-pointer-half)在三条无向线上的概率 $3/8,3/8,1/4$ 和第三条线的负号。每条体对角线上正、反方向的条件概率之差取 $\sqrt{2/3}$，在 $k$ 线上则各半。指针不受方向翻转影响。自旋的 $k$ 分量相消，而两体对角线给出 $(3/8)\sqrt{2/3}(S_{n_+}+S_{n_-})=S_w/2$。同一个成功操作于是为 $(H_w\oplus S_w)/2$，对任意扇区叠加成功率都是 $1/4$。指针扇区已经给出同样的上界。

<a id="mirror-hexagram-shared-path-tensor-witness"></a>

**观察者让指针和自旋沿同一路线同时穿行，[两者任选其一的模拟](#mirror-hexagram-shared-control-spin-or-pointer)能否保留全部联合读数？** `MODEL` 两件探针同时存在，每条受控平滑半圈对它们施行 $H_n\otimes S_n$。终点可相干比较过程振幅。一次选路后擦除地址所得算子属于这些张量积的复线性张成空间。仍取 $w=(i+j)/\sqrt2$。

`ARGUED` 对指针算子 $A$ 取矩阵元之差 $h(A)=A_{kk}-A_{ii}$。对自旋算子 $B$ 取其四元数 $j$ 系数的负值 $s(B)$，对复振幅线性延拓。用已标定的过程参考可读取线性泛函 $h\otimes s$。在一条半圈上它等于
$$
h(H_n)s(S_n)=2(n_i^2-n_k^2)n_j.
$$
对任一原有轴向，该式为零；对每条体对角线，$n_i^2=n_k^2$，也为零。任意相干权重求和都保留这个零。双直角目标 $H_w\otimes S_w$ 却给出 $1/\sqrt2$。因此使用同一个平滑路线标号输运两件探针时，没有任何非零成功振幅可精确复制整个联合输运。

若改成两件探针各用独立选路控制，[指针成功率](#mirror-hexagram-coherent-pointer-half) $1/4$ 和[自旋成功率](#mirror-hexagram-shared-control-spin-or-pointer) $2/3$ 给出同时成功的概率 $1/6$。两次实验的差别可以追溯到一个具体操作：两件探针是否必须同行。

<a id="mirror-hexagram-coherent-pointer-rh-delay"></a>

**[相干半圈复现双直角指针](#mirror-hexagram-coherent-pointer-half)时，怎样发现其中一条钟与其他支路失步？** `MODEL` 取单位球面与时间的超静态直积，光速为一。双直角路长 $3\pi/2$，以 $3/5$ 匀速在 $T=5\pi/2$ 到达，固有时为 $2\pi$。两条体对角半圈以 $4/5$ 行进，在到达前各停留 $5\pi/4$，两项计时都与折行路相同。第三条 $k$ 半圈改为以 $3/5$ 行进并停留 $5\pi/6$，同时抵达，固有时为 $13\pi/6$。故只有第三支多出 $D=\pi/6$ 的固有时。抹去其余可区分记录，让共同的零点钟在该支保留相位 $e^{i\delta}$，其中 $\delta=g\gamma D$。

`ARGUED` 成功操作变成 $K(\delta)=H_w/2+(1-e^{i\delta})H_k/4$。在两次制备中分别把指针对准 $w=(i+j)/\sqrt2$ 和 $v=(i-j)/\sqrt2$。按[归一化的配对零点钟](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)求平均，每次尝试的成功率为
$$
P_w=\frac{1+F_\eta(gD)}8,\qquad
P_v=\frac{5-3F_\eta(gD)}8,\qquad
P_v-P_w=\frac{1-F_\eta(gD)}2.
$$
在零增益处，两种制备都给 $1/4$。增益增大后，显式公式使成功率之差的全谱曲线在 $g=6\log2/\pi$ 遇到首个正素数折点，右导数减左导数为 $-\pi\eta\log2/(12Z\sqrt2)$。这次测量只需分别登记两种指针输入下的控制成败数。

<a id="mirror-hexagram-rational-second-catalog-tensor"></a>

**[同行探针的联合读数](#mirror-hexagram-shared-path-tensor-witness)区分了原有半圈。若允许同一组门从另一个有理方位实际出发，结论怎样改变？** `MODEL` 折行目标和观测坐标都固定。再给实验台一个绕 $k$ 主动旋转的门设置，余弦 $3/5$、正弦 $4/5$。连同原设置，可选的平滑赤道方向包含
$$
n_1=i,\quad n_2=j,\quad n_3=(3i+4j)/5,\quad n_4=(-4i+3j)/5 .
$$
每个分支都让两件探针沿同一条路线，并在同一已校准的末端参考系中相干擦除。

`ARGUED` 置 $a=(7,-7,35,5)/(24\sqrt2)$。分别展开 $i,j$ 平面内的四个独立三次系数，得 $\sum_r a_r n_r^{\otimes3}=w^{\otimes3}$，其中 $w=(i+j)/\sqrt2$。缩并两个指标还给出 $\sum_r a_r n_r=w$。由于 $H_n=I-2nn^\mathsf T$、$S_n=-n$，这两个恒等式合起来即有 $\sum_r a_r H_{n_r}\otimes S_{n_r}=H_w\otimes S_w$。令 $L=\sum_r|a_r|=9/(4\sqrt2)$。制备、读出均使用幅值 $\sqrt{|a_r|/L}$，各支再加 $a_r$ 的符号，则成功率为 $1/L^2=32/81$，对所有联合输入相同。

这一精确输运还能与单一路线的可达性直接比较。任意有理正交变换若把一条坐标轴或一条体对角线送到 $w$ 所在线，就须把相应整向量送到 $(\lambda,\lambda,0)$，其中 $\lambda$ 为有理数。保范性要求 $2\lambda^2=1$ 或 $3$，两者均无有理解。这里四条有理方位的振幅相加，仍足以精确给出目标的联合读数。

## 单目录与双目录的联合制备

<a id="mirror-hexagram-rational-joint-success-supremum"></a>

**[多加一个有理方位](#mirror-hexagram-rational-second-catalog-tensor)之后，保留联合输运的精确性，能把成功概率推到一吗？** `MODEL` 固定面对角目标 $w=(i+j)/\sqrt2$，允许有限多个有理空间旋转实际改变门的可选方位。控制只选一路，末端只读一个相干成功端口。先选四条半圈，方向依次是 $i,j,ci+sj,-si+cj$，其中 $c,s>0$ 为有理数且 $c^2+s^2=1$。

`ARGUED` 展开四个三阶张量。将它们合成为 $w^{\otimes3}$ 的一组系数为
$$
(a_1,a_2,a_3,a_4)=\frac{(s^2-c^2,\ c^2-s^2,\ c+s,\ s-c)}{2\sqrt2\,cs}.
$$
照前节合成指针与自旋的联合输运，成功率为 $L^{-2}$，其中 $L=\sum_r|a_r|=(\max(c,s)+|s^2-c^2|)/(\sqrt2\,cs)$。令有理参数 $r$ 趋于 $\sqrt2-1$，取 $c=(1-r^2)/(1+r^2),\ s=2r/(1+r^2)$，则 $L\to1$。每个设置在成功支路上都精确给出目标，逐渐趋于一的是成功率。

若某个有限设置真的成功率为一，记各支的联合酉算子为 $U_n=H_n\otimes S_n$，相干系数为 $z_n$。由 $\sum|z_n|\le1$ 及所有 $U_n$ 的希尔伯特–施密特范数相同，三角不等式的等号要求每个非零支路仅差一个相位就等于 $U_w$。简单张量相等使相应的指针反射成比例；它们的迹均为一，故反射相等并要求 $n=\pm w$。由[有理方位的保范条件](#mirror-hexagram-rational-second-catalog-tensor)，这样的单一路线不可达。因此一是此类精确模拟成功率的上确界，任一有限有理设置的成功率都严格小于一。

<a id="mirror-hexagram-uniform-address-joint-synthesis"></a>

**[四条有理方位的精确合成](#mirror-hexagram-rational-second-catalog-tensor)需要怎样的地址资源？** `MODEL` 制备并投影回 $N=64^m$ 个地址串上的均匀态，$m\ge1$。为每个地址设置一个译码结果：选择前述四条实际半圈之一，并附 $+1$ 或 $-1$。这个读头以六十四为地址基数，具体的地址到路径映射由实验给定。设第 $j$ 条路线所得正负地址数之差为 $d_j$，成功算子为 $N^{-1}\sum_j d_j U_j$，$U_j=H_{n_j}\otimes S_{n_j}$。

`ARGUED` 四个 $U_j$ 线性独立。对指针取部分迹可以读出一次系数，因 $\operatorname{tr}H_n=1$；再从原矩阵元扣除一次项，就能读出 $n^{\otimes3}$。四条平面方向的三阶张量线性独立，可由四个不同斜率的齐次三次范德蒙德矩阵验证。故精确合成所需的净地址数只能是 $(7,-7,35,5)$ 的倍数。四个整数互素，该倍数也必须为整数。每用一个正倍数消耗至少 $54$ 个地址，所以可用最大倍数 $t=\lfloor N/54\rfloor$。所余 $N-54t$ 为偶数，分为正负相反、指向同路的地址对即可相消。由此最佳成功率为
$$
P_m=\frac{1152}{N^2}\left\lfloor\frac{N}{54}\right\rfloor^2 .
$$
一层六十四地址给 $P_1=9/32$。随着控制位数增加，$P_m$ 趋于 $32/81$；因 $54$ 含素因子三，有限的 $64^m$ 都不能让余数消失。

<a id="mirror-hexagram-double-catalog-joint-optimum"></a>

**在[余弦 $3/5$、正弦 $4/5$ 的两组方位](#mirror-hexagram-rational-second-catalog-tensor)中，把体对角半圈也用上，能否提高联合探针的成功率？** `MODEL` 每次控制可从两组设置的全部轴向与体对角方向中选择一条平滑半圈，让指针与自旋同行。读出一个相干成功端口，要求对每个输入都精确施行 $U_w=H_w\otimes S_w$。

`ARGUED` 写 $n=(x,y,z)$，取三次多项式
$$
f(n)=x^3+\tfrac92x^2y-y^3.
$$
它是联合过程振幅上的线性读数：对指针取部分迹先得到自旋的一次系数，从联合矩阵元中消去一次项即可得到 $n^{\otimes3}$ 的各项。在 $i,j,(3i+4j)/5,(-4i+3j)/5$ 四个平面方向上，$f$ 依次为 $1,-1,1,1$；在 $k$ 上为零。取体对角线未归一化的平面坐标 $(\pm1,\pm1)$ 或其旋转像，代入三次式得到 $\pm9/2$ 或 $\pm5/2$。还原单位向量再除以 $3\sqrt3$，绝对值至多 $\sqrt3/2$。方向反转只改变符号。

因此每个可选半圈都有 $|f(n)|\le1$，折行目标却有 $f(w)=9/(4\sqrt2)$。若控制给出成功算子 $cU_w=\sum_n z_n U_n$，则 $|c| f(w)\le\sum_n|z_n|\le1$。成功概率的上界是 $32/81$，[四轴构造](#mirror-hexagram-rational-second-catalog-tensor)已经达到。在任何达到上界的控制中，体对角半圈的参与权重都必须为零。

## 单次联合探测与多个平分轴记忆

<a id="mirror-hexagram-joint-choi-one-sided"></a>

**[指针与自旋同行](#mirror-hexagram-shared-path-tensor-witness)时，能否在一次端点测量中得到一个只在双直角目标上出现的结果？** `MODEL` 将六维联合探针与六维参考制成最大纠缠态。沿方向 $n$ 输运后，归一化过程向量为 $v_n=\operatorname{vec}(H_n\otimes S_n)/\sqrt6$。在端点测量原有平滑半圈过程向量张成空间的正交补。所有原有平滑路线及其相干组合在这一端口的计数都为零。

`ARGUED` 设 $d=m\cdot n$。两过程向量的内积为 $d(4d^2-1)/3$，因为指针矩阵积的迹为 $4d^2-1$，自旋矩阵内积为 $2d$。为用整数方向计算，记 $V_a=\|a\|^3 v_{a/\|a\|}$。其格拉姆内积为
$$
G(a,b)=\frac{4(a\cdot b)^3-(a\cdot b)\|a\|^2\|b\|^2}{3}.
$$
取目标方向向量 $a=i+j$，$\|V_a\|^2=8$。令 $b_\pm=i+j\pm k$。将
$$
B=(V_i+V_j)/2+(V_{b_+}+V_{b_-})/4
$$
和 $V_a$ 分别与三个坐标轴及四个无向体对角代表取内积。按上述公式，各读数逐项相同：在 $i,j$ 上均为 $2/3$，在 $b_+,b_-$ 上均为 $20/3$，其余为零。故 $B$ 是正交投影，且 $\|B\|^2=4$。双直角目标在所测端口出现的概率为 $(8-4)/8=1/2$。若某个测量结果对所有平滑半圈零误报，它的正效应算子必须消去这些向量的整个张成空间，故在上述固定制备下，检出概率至多为 $1/2$。

<a id="mirror-hexagram-perfect-one-shot-shared-probe"></a>

**若观察者可以改变[同行探针的制备](#mirror-hexagram-joint-choi-one-sided)，能否把双直角的检出概率从一半推到一？** `MODEL` 已知目标的有向平分点 $w=(i+j)/\sqrt2$，令 $t=(i-j)/\sqrt2$。在同一方向 $d$ 上制备一个自旋一相干态作为三分量指针，并制备一个同向的自旋二分之一态。对 $d=+k,-k,+t,-t$ 四种制备分别取权 $1/6,1/6,1/3,1/3$，用四个正交的参考标签保存其相干纯化，记整个输入为 $\Psi$。终点测量投到已知目标输出 $(U_w\otimes I)\Psi$ 的概率。

`ARGUED` 设 $a=w\cdot n$，相对自旋旋子为 $g=(-w)^\dagger(-n)=-wn=a-w\times n$。它的三维旋转 $R(g)$ 正是相对指针输运，因为 $R(-n)=-H_n$。故联合相对输运是 $R(g)\otimes g$。自旋一相干态可写成两个同向自旋二分之一态的对称积。对同向的三份自旋因子，矩阵元因而是一次因子 $a\pm i(w\times n)\cdot d$ 的三次方，正负号取决于自旋约定。把相反方向成对求和会消去虚部。设 $b=t\cdot n,\ c=k\cdot n$，目标输出与试探输出的内积化为
$$
\langle\Psi|(U_w^\dagger U_n\otimes I)|\Psi\rangle
=a(a^2-b^2-2c^2).
$$
对轴向 $i,j$，有 $a^2=b^2,c=0$；对轴向 $k$ 有 $a=0$；在体对角线上，要么 $a=0$，要么 $b=0$ 且 $a^2=2c^2$。所有原有平滑半圈的内积均为零，其相干组合也为零。双直角目标的内积为一。故这项理想端点测量一次就能分辨指定目标与这些平滑路线。实验用到了已知平分方向、同行输运以及保留至读出的相干参考标签。

<a id="mirror-hexagram-unknown-bisector-universal-port"></a>

**事先只知道实验台的三条坐标轴，不知道双直角路线是哪条面对角，[同行探针](#mirror-hexagram-joint-choi-one-sided)一次能有多大把握识别转折？** `MODEL` 六条无向面对角线中任一条都可能是平分轴。指针与自旋一同走一次，允许携带参考系统。要求同一成功端口对每条原有平滑半圈都零误报，评价六种目标中最低的检出概率。

`ARGUED` 实验台的立方体旋转将六种目标彼此交换。把任意策略在这些转动下平均并保留设置标号，其每个目标的检出率都是原策略的平均值。还可将所得输入纯化。六维探针分解为自旋 $3/2$ 和 $1/2$ 两个扇区，它们在立方体的二重覆盖群上仍不可约且互不等价。可用特征标复核：在恒等、六个四分之一转、八个三分之一转和九个半转上，自旋 $3/2$ 的特征标绝对值为 $4,0,1,0$，自旋 $1/2$ 为 $2,\sqrt2,1,0$，两个特征标的内积为零。因此对称化的探针约化密度矩阵由一个数 $p$ 确定，即自旋 $3/2$ 扇区的权重，两个扇区内都均匀。

记 $d=m\cdot n$。比较两种归一化输运输出时，两扇区分别给出 $2d^3-d$ 和 $d$，总内积为 $G_p(d)=2p\,d^3+(1-2p)d$。令 $v_n$ 为单位方向的输出，记 $V_a=\|a\|^3 v_{a/\|a\|}$。对 $a=i+j$ 作[平滑方向的正交投影](#mirror-hexagram-joint-choi-one-sided)，仍得 $B=(V_i+V_j)/2+(V_{i+j+k}+V_{i+j-k})/4$：将 $G_p$ 分别代入与七条原有方向的内积便可验证。残差满足 $\|V_a-B\|^2=6p$，而 $\|V_a\|^2=8$。零误报端口须消去整个平滑输出空间，故最高检出率为 $3p/4$。取纯化的均匀自旋 $3/2$ 输入及该空间正交补的投影，同一个端口就在六条线上都达到 **$3/4$**。

<a id="mirror-hexagram-six-bisector-rays"></a>

**[统一的赤道平分轴探测](#mirror-hexagram-unknown-bisector-universal-port)成功后，保留下来的联合态还能告诉我们是哪条线吗？** `MODEL` 六条轴先验等概率，以 $i+j,i-j,i+k,i-k,j+k,j-k$ 为代表，除以 $\sqrt2$ 后作为单位方向。在自旋 $3/2$ 实验的成功端口，记归一化残差为 $r_1,\ldots,r_6$。探测成功率对六条线相同，故没有改变先验。

`ARGUED` 用上一节的 $G_1$ 减去平滑分量，再除以残差范数，得六个方向的格拉姆矩阵
$$
G=\frac12\begin{pmatrix}
2&0&-1&-1&-1&-1\\0&2&-1&-1&1&1\\-1&-1&2&0&-1&1\\-1&-1&0&2&1&-1\\-1&1&-1&1&2&0\\-1&1&1&-1&0&2
\end{pmatrix}.
$$
逐项相乘得 $G^2=2G$，且迹为六，所以六个态张成三维空间，满足 $\sum_a|r_a\rangle\langle r_a|=2I$。取六个测量效应 $|r_a\rangle\langle r_a|/2$，每个输入正确辨向的概率都是 $1/2$。任何六结果测量的平均正确率至多为各效应迹之和除以六，即 $3/6$。这就给出成功读出后的最佳正确率。把检出和辨向合并计数，每次尝试既确认转折、又正确猜中目标线的概率为 $3/8$；各接点的先后次序仍由同一条线共享。

<a id="mirror-hexagram-k-successful-bisector-memories"></a>

**若[同一面对角平分轴](#mirror-hexagram-six-bisector-rays)在 $k$ 次独立成功的探测中保持固定，记忆可怎样合读？** `MODEL` 六条线先验等概率，每次成功后保留一份纯态 $r_a$。令 $t=2^{-k}$。联合记忆 $r_a^{\otimes k}$ 的格拉姆矩阵 $G_k$ 是单份矩阵的逐项 $k$ 次方。

`ARGUED` 当 $k$ 为奇数，非对角的符号保留，$G_k$ 的特征值为 $1+2t,1-2t$，各重三。当 $k$ 为偶数，只剩三对相互正交的方向，其他非对角项都为 $t$。由三个二点组的邻接矩阵得特征值 $1+4t,1-2t,1$，重数分别为一、二、三。以 $X$ 表示由六个输入列向量组成的矩阵。平方根测量的列为 $XG_k^{-1/2}$，逆在支撑上取。对称性使 $\sqrt{G_k}$ 的对角元同为 $h=\operatorname{tr}\sqrt{G_k}/6$，故猜中概率为 $h^2$。上界也相同：在输入支撑上取对偶算子 $Y=h\sqrt{XX^\dagger}/6$，每个输入 $x$ 都有 $\langle x|Y^{-1}|x\rangle=6$，从而 $Y\ge |x\rangle\langle x|/6$；其迹为 $h^2$。

若要求给出的线标号永远正确并允许报告“不确定”，可在立方体旋转下平均实验，使每条线的确定率相同。以概率 $s$ 输出六个正交标号，失败支路的格拉姆矩阵必须为 $G_k-sI\ge0$；反过来，任何这样的半正定余量都给出一个等距实现。因此最佳确定率为 $1-2^{1-k}$。一份成功记录只允许猜测，两份成功记录已有一半概率无误认出方向。这些是条件概率。若从头独立尝试 $k$ 次，则全部 $k$ 个转折探测端口都成功的概率还要计入 $(3/4)^k$。

<a id="mirror-hexagram-one-traversal-unambiguous-label-obstruction"></a>

**在一次联合输运后，能否偶尔报出一条具体平分轴，且对所有其他平分轴与所有平滑路线都绝无误报？** `MODEL` 未知路线在[六条面对角线](#mirror-hexagram-six-bisector-rays)和原有平滑半圈之间取值。允许任意输入、参考系统与端点测量。每次只让指针和自旋同行一次。

`ARGUED` 先用完整六维最大纠缠输入把过程算子写为向量。这种向量化是单射。对每条面对角减去它在平滑空间上的投影，所得归一化残差的格拉姆矩阵仍为[六线矩阵](#mirror-hexagram-six-bisector-rays)：把 $G_p(d)$ 中的 $p$ 取为 $2/3$，残差内积按同一因子缩放。故残差满足 $\sum_b |r_b\rangle\langle r_b|=2I$。将此式作用在 $r_a$ 并扣去自身一项，得 $r_a=\sum_{b\ne a}r_b\langle r_b|r_a\rangle$。于是每个目标**过程算子**都在其余五个目标与平滑过程的线性张成空间内。这个线性关系对任意输入与参考仍成立。某个端点效应若对其余所有过程都零误报，也必消去所要标记的目标。

当同一路线可走两次，[双份成功记忆](#mirror-hexagram-k-successful-bisector-memories)给出一种具体办法。每次转折检测以 $3/4$ 成功，两次都成功后，六个方向以 $1/2$ 的条件概率无误标出。因此对任一目标，每对尝试能以 $9/32$ 的概率报出正确平分轴，对平滑路线和其他方向均无误报。

## 原生路径钟的有限校准与稳定性

<a id="mirror-arc-hurwitz-finite-path-clock-condition"></a>

**要让[六十四门](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-uniform-two-step-source)中所有同拍数、同端点的路线严格等时，需要逐条检查任意长的历史吗？** `MODEL` 用二十四个带符号赫维茨旋子作顶点。一次门从 $x$ 可到除 $-x$ 外的每个点，也可停在 $x$。规定一步计时 $W(x,y)$ 只依赖这两个标签，连续行走的计时可加。实验要求任意两个相同起终点的两步走法总计时相等。

`ARGUED` 比较 $x,x,y$ 与 $x,y,y$，可知每处等待都耗同样的时间 $c$。将每一步减去 $c$ 得 $d$。比较等待和往返得 $d(x,y)=-d(y,x)$；若直边 $x\to z$ 存在，比较经 $y$ 的两步路与先在 $x$ 等待再至 $z$，得 $d(x,y)+d(y,z)=d(x,z)$。固定北极 $p$，取 $\phi(x)=d(p,x)$（$x\ne-p$）。对南极置 $\phi(-p)=d(p,t)+d(t,-p)$，其中任取 $t\ne\pm p$；两步条件保证这个值与 $t$ 无关。三角关系给出非南极端点间的边值，经过南极的边由定义和反对称性确定。于是所有可走的边都满足
$$
W(x,y)=c+\phi(y)-\phi(x).
$$
反过来，每条 $m$ 步路径的总时长都等于 $mc+\phi(\mathrm{终})-\phi(\mathrm{始})$。这给出两步实验充分且必要的理由。若还要求反向走同一条边耗时相同，顶点势只能为常数，所有边就等时。若再要求同一条边走一步与插入一次等待走两步也等时，则 $c=0$；在每步计时非负的条件下，正反两步均只能为零。比较一次与两次正交转弯时，必须明确一次转弯占用的拍长与本实验中的一步门如何对应。

<a id="mirror-arc-hurwitz-finite-clock-stability"></a>

**[两步等时检验](#mirror-arc-hurwitz-finite-path-clock-condition)若每次只精确到 $\epsilon$，怎样把误差传到长路线？** `MODEL` 假设相同起终点的任何两条两步路径，真实总计时之差的绝对值至多为 $\epsilon$。固定 $p$ 和一处 $t\ne\pm p$。取 $c=W(p,p)$、$\phi(x)=W(p,x)-c$（$x\ne-p$），并置 $\phi(-p)=W(p,t)+W(t,-p)-2c$。

`ARGUED` 对端点均非南极的每条边，比较 $p,x,y$ 与 $p,p,y$，直接得到 $|W(x,y)-c-\phi(y)+\phi(x)|\le\epsilon$。对进入南极的非等待边，比较 $p,x,-p$ 与 $p,t,-p$，同样得到 $\epsilon$。对离开南极的非等待边，将 $t,-p,y$ 与 $t,p,y$ 比较，再用 $|W(p,t)+W(t,p)-2c|\le\epsilon$，给出 $2\epsilon$。对南极等待边，把 $p$ 与 $t$ 的等待、$t$ 与 $-p$ 的等待分别沿公共边比较，总误差至多 $2\epsilon$。故每步都满足
$$
|W(x,y)-c-\phi(y)+\phi(x)|\le2\epsilon .
$$
沿整条路相加，势差望远镜相消。一条 $m$ 步路的钟与标定值 $mc+\phi(\mathrm{终})-\phi(\mathrm{始})$ 相差至多 $2m\epsilon$，两条同端同拍路线相差至多 $4m\epsilon$。这些界直接使用两步实验的容差。

<a id="mirror-arc-native-unitary-flat-transport"></a>

**把[两步等时比较](#mirror-arc-hurwitz-finite-path-clock-condition)改为比较整套指针或自旋输运，还能从短路径判定所有长路径吗？** `MODEL` 每顶点的探针空间维数相同，每一步 $x\to y$ 有一个酉矩阵 $U_{xy}$。以标定的参考相位比较两条两步路线的完整乘积，从 $x$ 经 $y$ 到 $z$ 按 $U_{yz}U_{xy}$ 记。保留等待步。

`ARGUED` 在参考点 $p$ 定义 $C=U_{pp}$，取 $G_x=U_{px}C^\dagger$（$x\ne-p$），故 $G_p=I$。对南极取 $G_{-p}=U_{t,-p}U_{pt}(C^\dagger)^2$，其中 $t\ne\pm p$。两步乘积相等保证它与 $t$ 无关。比较 $p,x,y$ 与 $p,p,y$，可得不涉及南极的边满足 $U_{xy}=G_y C G_x^\dagger$。进入南极的边由 $G_{-p}$ 的定义给出。比较 $t,-p,y$ 与 $t,p,y$，并用 $U_{tp}U_{pt}=C^2$，即得从南极出发的非等待边；最后用 $-p,-p,t$ 与 $-p,t,t$ 确定南极的等待矩阵。

沿路径依次相乘，中间的 $G_x^\dagger G_x$ 全部消去。因此任意 $m$ 步路线从 $x$ 到 $y$ 的输运都恰为 $G_y C^m G_x^\dagger$。反过来这个形式直接通过每项两步试验。判据适用于所比较的完整算子；只读普通指针时看不见的自旋总负号，需要相干参考单独读出。

<a id="mirror-arc-finite-gain-flat-clock-alias"></a>

**对[两步计时](#mirror-arc-hurwitz-finite-path-clock-condition)的差值 $D$，在若干个增益上都几乎观测不到暗端口，能给 $|D|$ 一个绝对上界吗？** `MODEL` 取配对泊松零点钟，端口概率为 $p_g(D)=[1-F_\eta(gD)]/2$。每个零点有正权重。在一个非零增益上精确测得零，要求每个 $\gamma gD$ 都是整周。若 $gD\ne0$，由书中冻结的 RH 定理 [@thm-ou-ch03-imported-rh] 和[附录 C.1 的尖截断兰道和](appendix-c.md#尖截断的陆道和)，对每个固定非零整数 $k$ 取 $x=e^{|kgD|}>1$，有 $\sum_{0<\gamma\le T}e^{ikgD\gamma}=O_{k,gD}(T)$。除以按重数计的 $N(T)\sim T\log T/(2\pi)$，再用魏尔判据即得相位在圆上等分布。因此精确暗端迫使 $D=0$。

`ARGUED` 现在只规定有限个增益 $g_1,\dots,g_k$ 与任意正容差。先截取有限多个零点使剩余概率质量小于容差的一半。对保留的所有数 $g_j\gamma/(2\pi)$ 同时作整数逼近，便有任意大的整数 $D$ 使全部相位同时接近整周。若这些数有共同整周期，可直接取其倍数；否则同时逼近给出无界的回归序列。截断内各暗端口概率可以任意小，尾项对每个端口至多贡献尾质量。

此效应也能发生在整个带正计时的门图中。给一条原有边的时长增加 $D$，其余边共用一个正拍长。两步比较的差值只会是 $0,\pm D,\pm2D$。将原增益和它们的两倍一起纳入同时逼近，所有被测暗端口可共同小于容差，而某个真实的两步钟差仍达 $D$。有限精度固定增益的实验若要作全局计时推断，需要额外的延迟范围或另一种增益采样。

<a id="mirror-arc-minimum-native-clock-comparison-bank"></a>

**[六十四门的同拍等时条件](#mirror-arc-hurwitz-finite-path-clock-condition)给出了所有边的形式。究竟需要测多少个两步钟差？** `MODEL` 每条可行有向边（含等待）有一个未知实计时，允许比较两个同起终点的两步行程，每次得到一个标量差值。二十四个旋子各有二十三条出边，因此共有 $552$ 个未知量。

`ARGUED` 等时模型用一个拍长 $c$ 和二十四个顶点势表示，势的共同平移无影响，故模型维数为 $24$。要在线性比较下刻画这个子空间，至少需要 $552-24=528$ 个独立钟差。即使要求每边时长非负，在严格正的常数钟附近仍可沿未受约束的方向小幅扰动。

确实只需 $528$ 个。固定两极 $p,S=-p$ 与第三点 $t$。自由读取从 $p$ 出发的二十三条边，再加 $t\to S$。对其余每条边，只用下列一个同端比较：

| 待定边 | 第一条两步路 | 第二条两步路 |
| --- | --- | --- |
| $x\to y$，两端均非 $S$ 且 $x\ne p$ | $p,x,y$ | $p,p,y$ |
| $x\to S$，$x\notin\{p,t,S\}$ | $p,x,S$ | $p,t,S$ |
| $S\to y$，$y\notin\{p,S\}$ | $t,S,y$ | $t,p,y$ |
| $S\to S$ | $S,S,t$ | $S,t,t$ |

按表的顺序，每个等式唯一确定一个新的边值。它们同时通过便强制所有计时符合顶点势公式，证明下界可达。各比较容差若为 $\epsilon$，[相同的分步估计](#mirror-arc-hurwitz-finite-clock-stability)给出同端 $m$ 步路线之间的 $4m\epsilon$ 上界。

<a id="mirror-arc-native-address-clock-ranks"></a>

**[端点钟的 $528$ 项比较](#mirror-arc-minimum-native-clock-comparison-bank)把走同一条边的不同门地址合在一起。若每个地址自带一只钟，需要多少比较？** `MODEL` 登记带符号的起始旋子 $x$ 与门地址 $g=(l,r)$，终点为 $T_gx=l x r^{-1}$。每个寄存器有 $64$ 种地址，所以总共有 $24\cdot64=1536$ 个局部时长。仍要求同拍数、同端点的所有地址历史等时。

`ARGUED` 任一条有向边上，先选一个地址作代表，分别与落到同一终点的其余地址比较。若只允许两步比较，可在两路之后接同一个等待地址。把每边地址的计时合并需要 $1536-552=984$ 个独立差值。再做端点层的 $528$ 个比较，总计 $1512$。平坦计时模型仍只有 $24$ 个自由度，故在每次测一个标量线性差值的约定下，这个数恰好最小。

另有一种仪器只按地址给时长 $w_g$，同一个 $g$ 在所有寄存器上读数相同。若它通过全路径比较，则 $w_g=c+\phi(T_gx)-\phi(x)$。每个 $T_g$ 都是有限集上的置换，沿它的一整条周期求和可得 $w_g=c$。反向显然成立。因此六十四个地址在该仪器下都须等时。把前面的比较限制到地址计时的 $64$ 维空间，零空间维数为一，可从中选出 $63$ 个独立比较。这两种计数对应于实验中实际登记的变量。

## 原生地址相位、标号与闭路校准

<a id="mirror-arc-native-address-flat-phase-characters"></a>

**若六十四个地址只给一个不依赖寄存器的单位复相位，同拍同端路线的相位一致，是否也须给每个地址同一个相位？** `MODEL` 在带符号的赫维茨群 $G$ 上，每步地址 $(l,r)$ 对所有 $x$ 都用同一个 $z_{lr}$，终点为 $l x r^{-1}$。相位比较使用共同参考。对[完整的两步输运](#mirror-arc-native-unitary-flat-transport)取一维，且先对同边的地址作比较，可得 $z_{lr}=C f(l x r^{-1})/f(x)$，其中 $C$ 与 $f$ 均取单位复数，规范化 $f(1)=1$。

`ARGUED` 固定右卦，把两个左卦地址对应的置换相除，得到纯左平移 $x\mapsto l_1 l_2^{-1}x$。由于每个地址在所有寄存器上给固定相位，这些平移的 $f$ 比值也与 $x$ 无关。两卦相除的结果覆盖除 $-1$ 外的全部点，生成整个 $G$。故对每个 $h$ 都有 $f(hx)=f(h)f(x)$，即 $f$ 为群特征标 $\chi$。反过来，每个这样的特征标都使起点、终点和步数分别相同的路线具有相同相位，且

$$
z_{lr}=C\,\chi(lr^{-1}).
$$

二元四面体群的交换子群为 $Q_8$，阿贝尔化为三元循环群，因此除去公共相位，恰有三种分配。三者的差异是路径端点的相位。若相位来自同一组实地址时长，并在两个比值无理的非零增益上都要求同端等深相位相同，则每项实钟差都须为零：两种增益不可能把同一个非零差值都变成整周。[实地址时钟](#mirror-arc-native-address-clock-ranks)此时必须等时。

<a id="mirror-arc-random-gain-flat-clock-certificate"></a>

**怎样消除[固定增益的近回归](#mirror-arc-finite-gain-flat-clock-alias)，使暗端口读数可以界定真实钟差？** `MODEL` 每次试验独立、等概率地从区间 $[0,G]$ 抽取增益，并独立抽取带泊松权的零点纵坐标。设 $\gamma_1$ 为最小正纵坐标，$\operatorname{sinc}(x)=\sin(x)/x$ 且在零处取一。对增益积分得平均暗端口率 $\bar p=[1-\mathbb E_\gamma\operatorname{sinc}(G\gamma D)]/2$。

`ARGUED` 在 $0\le x\le1$ 上，正弦的泰勒上界给 $1-\operatorname{sinc}(x)\ge19x^2/120$。在 $[1,\pi]$ 上 sinc 递减，更大的 $x$ 则有 $\operatorname{sinc}(x)\le1/\pi$。结合 $|\gamma|\ge\gamma_1$ 得

$$
\bar p\ \ge\ \frac{19}{240}\min\{(G\gamma_1D)^2,1\}.
$$

若平均概率的上界 $b<19/240$，则真实钟差满足 $|D|\le\sqrt{240b/19}/(G\gamma_1)$，无须预设延迟范围。

对[全部 $528$ 项两步比较](#mirror-arc-minimum-native-clock-comparison-bank)各做 $n$ 次独立试验。若所有端口全暗，而实际至少有一项 $\bar p>b$，发生这一结果的概率至多为 $(1-b)^n$：只看该项的 $n$ 次已给出此界。因此预先指定该全暗认证规则，便能控制错误认证的概率。在通过时用上式作为每项钟差容差 $\epsilon$，若实现同一有向边的所有地址共用一个时长，则每项比较的容差 $\epsilon$ 给出同端 $m$ 步路线钟差的上界 $4m\epsilon$。

<a id="mirror-arc-native-character-optimal-erased-endpoint"></a>

**同端点的相位配平后，哪种观察还能识别门上采用的相位？** `MODEL` 在[六十四门的有限相干路径和](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-coherent-path-sum)里，从恒等程序出发，固定步数 $m\ge1$。等概率选取三个[地址特征标](#mirror-arc-native-address-flat-phase-characters)中的一个，标号为 $k=0,1,2$。令 $\omega=e^{2\pi i/3}$。逐步把控制投回均匀叠加，仅在每步成功时保留终态。令 $|j\rangle$ 为第 $j$ 个陪集内四个程序的归一化均匀叠加。置 $t=4^{-m}$，$a=(1+2t,1-t,1-t)/3$。特征标的乘积只取决于终点陪集，因此终态为 $\sum_{j=0}^2 b_j\omega^{kj}|j\rangle$，其中 $b=a/\|a\|_2$。按程序基底逐个计数，三个设置的分布相同。

`ARGUED` 允许对一份保留终态做任意测量。三个先验相等，可对测量与猜测标签同时作循环平均而保持平均成绩。对称测量中，猜 $0$ 的效应 $E_0$ 在三维陪集基底中每个对角元都是 $1/3$，由正性可知各非对角元的绝对值至多 $1/3$。所以正确率至多 $(\sum_j b_j)^2/3$。在离散傅里叶基底上测量达到此界。于是

$$
P(\text{猜对}\mid\text{每步擦除成功})=\frac1{1+2\cdot16^{-m}},\qquad
P(\text{每步擦除成功且猜对})=\frac1{12}.
$$

一步和两步的有条件正确率分别为 $8/9$ 与 $128/129$。每次制备都计入分母时，还要乘以擦除成功率 $(1+2\cdot16^{-m})/12$。这个约定把投影失败的试验计为未获得识别结果。

<a id="mirror-arc-hurwitz-minimum-interior-relabels"></a>

**在[带符号的二十四个旋子](#mirror-arc-hurwitz-finite-path-clock-condition)上，两条同端点、同为 $m$ 步的路线最少经几次局部替换才能相互变换？** `MODEL` 每次只换一个内点，并保持左右相邻的两步均可执行。令 $c_i=(-1)^i x_i$，则原规则 $x_{i+1}\ne-x_i$ 正好变成相邻颜色不同。记两条颜色序列为 $a,b$，$D$ 是取值不同的内点集。若相邻两位置的颜色恰好对调，即 $a_i=b_{i+1},\ a_{i+1}=b_i$，便把它们连成一条互换边。设 $\nu$ 是接触每条互换边所需的最少内点数。

`ARGUED` 最少替换次数恰为 $|D|+\nu$。每个不同的内点必须更改；在原本对调的一对中，先动者无法立即改成目标色，故至少有一端需要经过临时色。所有多走一步的点必须覆盖互换边。为达到下界，先把最小覆盖中的点各换一次临时色，避开该点自身的初色与目标色，以及两个邻点的初色、目标色、当前色。二十四种颜色足够。然后规定：若某邻点的当前色挡住本点的目标色，就让邻点先动。沿一条线，这些先后关系形成环只可能是相邻两点互相等待。原有此类边已被临时色打断，也没有引入新的互等。按剩余先后关系逐点换成目标色即完成变换。

有 $m-1$ 个内点时，最坏替换次数为 $(m-1)+\lfloor(m-1)/2\rfloor$。选内点序号的偶数位就能覆盖每条互换边；两个未在端点出现的颜色交替排满内点，再整体互换，达到该数。若每次合法两步替换引起的总钟差至多为 $\epsilon$，则两条指定路线的钟差至多为 $(|D|+\nu)\epsilon$。替换计数是精确的；由三角不等式得到的计时上界还取决于不同局部误差能否同向累积。

<a id="mirror-arc-native-fractional-clock-gate-law"></a>

**一次均匀采样六十四门的更新，能否在相同端点读数下细分成两个半拍？** `MODEL` 在[射影旋子程序](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-coherent-path-sum)的十二个标签上，把输入记为 $x\in A_4$，$H$ 为克莱因四元子群。此实验经典抽取门地址。八个三爻旋子均匀填满 $A_4/H$ 中两个非恒等陪集。给定拍长 $t>0$，以总概率 $s_t=(1+2\cdot4^{-t})/3$ 在左右陪集相同的三十二个地址中均匀抽取，余下概率在另外三十二个地址中均分。

`ARGUED` 对每个输入，输出 $l x r^{-1}$ 在给定终点陪集内均匀。固定左右陪集及一个右旋子时，左旋子遍历四个标签就遍历整个终点陪集。商群上的位移概率为 $s_t,(1-s_t)/2,(1-s_t)/2$。因此转移矩阵 $K_t$ 的三个商群傅里叶乘子是 $1,4^{-t},4^{-t}$，每个陪集内的零和分量均被消去。正拍长上精确有 $K_tK_u=K_{t+u}$。特别地，整拍 $s_1=1/2$ 恢复均匀六十四门，两个 $s_{1/2}=2/3$ 的半拍给出完全相同的终点转移矩阵。

在只读三个陪集的层面，$t\downarrow0$ 时转移趋于恒等，连续时间生成元的非对角元为 $(\log 4)/3$，对角元为 $-2(\log 4)/3$。在十二标签层面，正拍长无论多短，都在起点陪集内部均匀化，零时右极限是陪集平均投影。任一从十二维恒等矩阵连续出发的齐次有限状态马尔可夫半群，在有限时刻都是可逆的矩阵指数，而原整拍转移的秩只有三。这里的半拍由地址概率定义；把它与一次空间正交转向对应，仍需指定转向协议。

## 半拍门与连续标记

<a id="mirror-arc-half-tick-native-address-information"></a>

**在[原生门的半拍细分](#mirror-arc-native-fractional-clock-gate-law)中，若左右三爻各自仍然均匀，两边的抽样至少要有多大关联？** `MODEL` 左右三爻地址分别记为 $L,R$，各自均匀取八个值。它们在两个非恒等陪集中的标签都是公平比特。要实现拍长 $t$ 的端点转移，两比特相等的概率必须为 $s_t=(1+2\cdot4^{-t})/3$。

`ARGUED` 两个均匀边缘使同类的两格联合概率均为 $s_t/2$，异类的两格均为 $(1-s_t)/2$。由数据处理不等式，完整地址的互信息至少为

$$
I(L;R)\ \ge\ \log 2-h(s_t),\qquad h(s)=-s\log s-(1-s)\log(1-s).
$$

给定两端的陪集标签后，将各自的四个内部地址独立均匀抽取，便达到下界并实现所需的完整转移。整拍时关联可以为零，半拍时最小值为 $(5/3)\log2-\log3$，约 $0.0566$ 奈特。

若把整拍切成 $n$ 个独立抽取新地址的等长小拍，完整左右地址序列的最小互信息是 $n[\log2-h(s_{1/n})]$。每小拍的最小值趋于 $\log2$，但一整拍内左右陪集不同的次数服从参数为 $n$ 与 $2(1-4^{-1/n})/3$ 的二项分布，趋于均值 $(2/3)\log4$ 的泊松分布。这两笔开销分别计量两端用多少关联来选门，以及沿途在三陪集之间实际改变了几次位置。

<a id="mirror-arc-coherent-half-gates-memory-cut"></a>

**把[两次半拍](#mirror-arc-native-fractional-clock-gate-law)改为相干操作，观察者在中点的一次记忆能改变末端读数吗？** `MODEL` 在每一步，用振幅 $\sqrt{p_{lr}}$ 制备地址控制，执行受控旋子门，再把控制投回同一制备。成功分支上，程序的未归一化算符为 $K_t=\sum p_{lr}U_{lr}$。于是两次半拍均成功的算符 $K_{1/2}^2$ 与一次整拍成功的算符 $K_1$ 完全相同。对任意输入，包括与外部参照纠缠的输入，两条路线有相同的保留概率与未归一化终态。

`ARGUED` 从恒等程序出发，令 $|j\rangle$ 为每个陪集的归一化均匀叠加。第一次半拍成功后的未归一化向量为 $(2/3,1/6,1/6)/2$，模方为 $1/8$。在这三个基矢上，第二次半拍的矩阵对角元为 $2/3$，非对角元为 $1/6$，故每列模方为 $1/2$。若在两拍之间把陪集 $j$ 写进正交记忆态并忽略这一记录，三条分支的概率相加，两次投影均成功的概率是 $(1/8)(1/2)=1/16$。原先不作记录时，该概率为 $3/32$。

更一般地，把 $|j\rangle$ 关联到单位记忆态 $|m_j\rangle$，不同记忆态间取同一实重叠 $\lambda$。对角贡献仍为 $1/16$，各干涉项乘以 $\lambda$，两次均成功的概率变成 $(2+\lambda)/32$。三态 Gram 矩阵的特征值为 $1+2\lambda,1-\lambda,1-\lambda$，所以全部 $-1/2\le\lambda\le1$ 都可实现。中间记录怎样区分路径，直接决定了整拍与两次半拍的等价性可以在哪个末端计数上被打破。

<a id="mirror-arc-coherent-half-gate-clock-input-sign"></a>

**在[两次相干半拍](#mirror-arc-coherent-half-gates-memory-cut)之间留下可区分的记录，末端成功计数总会减少吗？** `MODEL` 设 $A=K_{1/2}$。程序空间分成三块：十二标签的均匀叠加、三个陪集均匀态之间的二维零和子空间，以及各个陪集内的九维零和子空间。它们的正交投影分别记为 $\Pi_0,\Pi_1,\Pi_2$；$A$ 在其上的特征值分别为 $1,1/2,0$。实验只计两次控制投影都成功的试验。

`ARGUED` 无中途记录时，成功效应为 $A^4$。若用正交记忆记录中途的陪集，记陪集投影为 $P_j$，则成功效应为 $A(\sum_j P_j A^2 P_j)A=A^2/2$，因为 $A^2$ 在每个归一化陪集均匀态上的对角读数均为 $1/2$。于是“无记录减去有记录”的概率差对应效应

$$
A^4-\tfrac12 A^2=\tfrac12\Pi_0-\tfrac1{16}\Pi_1.
$$

制备十二标签的均匀态时，成功概率从 $1$ 降至 $1/2$。制备陪集均匀态之间的任一归一化零和叠加时，则从 $1/16$ 升至 $1/8$。任意混合制备的概率差都落在 $[-1/16,1/2]$ 中，两端均可达到；旁置一份参照系统也保留这一区间。若三个记忆态间取相同实重叠 $\lambda$，对应概率差再乘以 $1-\lambda$。该界描述同一个末端成功计数对中间记录的响应。

<a id="mirror-arc-frequent-marked-native-clock-paths"></a>

**在[相干半拍](#mirror-arc-coherent-half-gates-memory-cut)实验中，把一拍分成越来越多的片段，并把每个片段的端点都记下来，最终会看到移动吗？** `MODEL` 从一个陪集的归一化均匀态出发，把整拍分成 $n$ 个等长的相干小拍。每步把地址控制投回初态，并把该步终点的陪集复制到新的正交记忆。仅保留全部控制投影都成功的试验。三个陪集上的每步振幅矩阵对角元为 $s=(1+2a)/3$，非对角元为 $u=(1-a)/3$，其中 $a=4^{-1/n}$。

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

<a id="mirror-arc-native-clock-continuous-monitor-strength"></a>

**在[逐步记录](#mirror-arc-frequent-marked-native-clock-paths)的实验中，每次只留下微弱印记，怎样从总保留数读出记录强度？** `MODEL` 在三个陪集均匀态张成的空间中，令 $P$ 为全均匀态的投影，$\ell=\log4$。长度为 $h$ 的相干门成功算符是 $K_h=\exp[-h\ell(I-P)]$。每次写入新的单位记忆态，不同陪集的记忆态间重叠均为 $e^{-\kappa h}$，$\kappa\ge0$。忽略记忆的操作为 $e^{-\kappa h}\mathrm{Id}+(1-e^{-\kappa h})\mathcal D$，其中 $\mathcal D$ 只保留陪集基底上的对角元。

`ARGUED` 对固定总拍长取小步极限，有限矩阵每步的一阶展开给出未归一化成功态 $X$ 的方程

$$
X'=-\ell\{I-P,X\}+\kappa(\mathcal D X-X).
$$

这里 $\{A,X\}=AX+XA$。令 $T=\operatorname{tr}X$ 为保留概率，$b=\operatorname{tr}(PX)$ 为均匀态的未归一化权重。每个陪集与全均匀态的重叠模方均为 $1/3$，因此 $T'=-2\ell(T-b)$，$b'=\kappa(T/3-b)$。若输入为一个陪集的均匀态，则

$$
T''+(2\ell+\kappa)T'+\tfrac43\ell\kappa T=0,\qquad T(0)=1,\quad T'(0)=-4\ell/3 .
$$

在 $\kappa=0$ 时得 $T(t)=(1+2e^{-2\ell t})/3$。当 $\kappa\to\infty$ 时，方程的两个特征根中一个趋于 $-4\ell/3$，另一个趋于负无穷；由这两个初值，快项系数趋于零，故固定 $t$ 时 $T(t)\to e^{-4\ell t/3}$。取 $t=1$ 即恢复逐步作完全正交标记所得的保留概率。

<a id="mirror-arc-zero-clock-scale-for-weak-marks"></a>

**用零点钟触发[微弱观察](#mirror-arc-native-clock-continuous-monitor-strength)，该怎样在细分时调节增益？** `MODEL` 每个小拍独立抽取一个有符号零点纵坐标 $\gamma$，采用书中由[经典 RH 的冻结声明](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH.lean#L18)支持的完整配对零点谱与固定宽度的泊松权重，或从一张归一化的有限配对表取样。以 $\sin^2(g\gamma/2)$ 的概率触发一条正交陪集记录，随后忽略记录。触发器独立于程序。未读记忆的平均操作为 $(1-p)\mathrm{Id}+p\mathcal D$，其中 $p=[1-F(g)]/2$，$F(g)=\mathbb E\cos(g\gamma)$。

`ARGUED` 把整拍细分为 $n$ 段。若 $np_n\to\kappa<\infty$，每段成功演化与标记的乘积在一阶上给出强度 $\kappa$ 的连续观察方程。完整谱具有 $1-F(g)\sim c|g|\log(1/|g|)$，$c>0$；固定有限表具有 $1-F(g)=Vg^2/2+O(g^4)$，$V=\mathbb E\gamma^2>0$。[全谱尖点与有限表的误差比例](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-rejected-fraction-small-gain)

固定 $b>0$。取 $g_n=b/(n\log n)$ 时，完整谱给出 $np_n\to cb/2$，有限表给出 $np_n\to0$。若改取 $g_n=b/\sqrt n$，则有限表给出 $np_n\to Vb^2/4$，而完整谱的平均触发次数 $np_n$ 发散。此处统计的是预备好的独立触发信号；在成功后的子样本中数记忆记录，需要另外计入门投影的保留概率。

<a id="mirror-arc-shared-zero-clock-clustered-cuts"></a>

**若整拍共用同一个零点，观察者的记录会分散到同样多的行程上吗？** `MODEL` 采用[完整谱的小拍增益](#mirror-arc-zero-clock-scale-for-weak-marks) $g_n=b/(n\log n)$。一趟实验只抽一次 $\gamma$。给定它，各次触发相互独立，概率均为 $\sin^2(g_n\gamma/2)$。预先生成 $n$ 个触发信号，记 $N_n$ 为总触发数，包括最终没有通过控制投影的行程。与每小拍重新抽样时一样，$\mathbb E N_n=n[1-F(g_n)]/2\to cb/2$。

`ARGUED` 令 $S_n$ 为 $2n$ 个独立公平 $\pm1/2$ 步的和。由于 $\mathbb E e^{ixS_n}=\cos^{2n}(x/2)$，

$$
\Pr(N_n>0)=\mathbb E[1-F(g_n S_n)]\sim\frac{cb}{2\sqrt{\pi n}},\qquad
\mathbb E[N_n\mid N_n>0]\sim\sqrt{\pi n}.
$$

确实，所有非零自变量都满足 $0<g_n|S_n|\le b/\log n$，因而可以一致使用尖点式 $1-F(x)\sim c|x|\log(1/|x|)$。中心极限定理与有界二阶矩给出 $\mathbb E|S_n|/\sqrt n\to1/\sqrt\pi$。把对数拆成 $\log[1/(g_n\sqrt n)]+\log(\sqrt n/|S_n|)$；后一项乘以 $|S_n|/\sqrt n$ 的绝对平均有界，前一项与 $(\log n)/2$ 等价。由此得到第一式，再用总期望得到第二式。

若每个小拍重新独立抽零点，$N_n$ 反而趋于均值 $cb/2$ 的泊松分布。共用同一零点时，总触发均值由越来越少、每次触发越来越密的行程承担。对任一介于零与一的末端计数，共用零点的策略与完全不标记的策略只会在 $N_n>0$ 的行程上产生差别，故总体概率差至多为上述趋零的概率。

## 共享零点钟与有限记忆

<a id="mirror-arc-zero-clock-finite-memory-blocks"></a>

**每次都重新取零点与[整趟共用一个零点](#mirror-arc-shared-zero-clock-clustered-cuts)之间，可以直接按记忆长度标定吗？** `MODEL` 把 $n$ 个小拍分成长度相同的区块，每块有固定的 $m$ 个小拍，$m\mid n$。每块独立抽一次完整谱的零点纵坐标，块内给定它之后，各触发独立。取 $g_n=b/(n\log n)$，每次触发都在同一陪集基底上作正交标记，并忽略记录。观察三陪集空间中全部地址投影成功的分支。

`ARGUED` 若 $S_m$ 是 $2m$ 个公平 $\pm1/2$ 变量之和，则一块至少触发一次的概率是 $p_m=\mathbb E[1-F(g_nS_m)]$。固定 $m$，用完整谱尖点和二项式给出

$$
n p_m\longrightarrow cb\,\mathbb E|S_m|,\qquad
\mathbb E|S_m|=m\binom{2m}{m}4^{-m}.
$$

后一式可将二项和按 $S_m$ 正负对称后，把 $j\binom{2m}{m+j}$ 写成两个相邻二项系数之差再求和。整拍中，有触发的区块数趋于均值为 $\kappa_m=cb\binom{2m}{m}4^{-m}$ 的泊松分布，尽管所有触发信号的总均值仍趋于 $cb/2$。

区块内只要存在一次标记，忽略各步 $O(m/n)$ 的门演化后，所有标记合起来都等于一次对角投影 $\mathcal D$，因为 $\mathcal D^2=\mathcal D$。有标记区块的概率是 $O(1/n)$，因此这一近似对单块平均演化的误差为 $O(n^{-2})$，常数可依赖固定的 $m$。未标记区块按长度 $m/n$ 的相干门演化，从而连续观察方程中的强度正好是 $\kappa_m$。先对每个固定 $m$ 作细分极限，再令 $m$ 增加，有 $\kappa_m\sim cb/\sqrt{\pi m}$。同一零点留在观察者时钟中越久，独立起作用的记忆标记就越稀疏。

## 素数喉道的分母间隔与端点观测

<a id="mirror-arc-klein-throat-prime-denominator-gap"></a>

**允许任意插入[咽喉翻转](#mirror-arc-prime-throat-signed-octant-word)，能否替代可生成性沙盘里缺少的素数弧？** `MODEL` 从整数四元数 $q=1$ 出发。每个素数步用 §30.6 的六个范数五旋子之一左乘，其他步骤可任选 $J(q)=\bar q i$ 或整数坐标的带符号置换。以霍普夫方向 $H(q)=qi\bar q/\|q\|^2$ 读终点。目标是沙盘中的 $T=(3,4,12)/13$。[§30.6 正文](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [素数旋子与目标的沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js)

`ARGUED` 用过 $d$ 个素数步后，$q=(w,x,y,z)$ 仍为整数，模方为 $n=5^d$，独立于其间的翻转与拼接次序。故 $H(q)=(A,B,C)/n$，其中

$$
A=w^2+x^2-y^2-z^2,\qquad B=2(xy+wz),\qquad C=2(xz-wy).
$$

因 $13\nmid n$，无法精确达到 $T$。还可给出定量检验：$A$ 为奇数，$B,C$ 为偶数，故正整数 $13n-3A-4B-12C$ 至少为二。两个方向都是单位矢量，因此

$$
\|H(q)-T\|\ge\frac{2}{\sqrt{13\cdot5^d}} .
$$

这是固定素数步数的弦距下界，随深度增加趋于零。若两个候选读数的欧氏误差都至多为 $\varepsilon<1/\sqrt{13\cdot5^d}$，两个误差球便分离。开放范数十三的旋子 $(2,2,-1,2)$ 后，从起点一步就有 $H=T$。改变中途观察的符号和开放一种新的素数生成元，对精确可达性产生的效应可以由这个目标直接区分。

<a id="mirror-arc-norm-five-dense-two-axis-approximation"></a>

**没有范数十三的弧，探测器能分辨多小的空缺？** `MODEL` 沿用[分母为十三的靶方向](#mirror-arc-klein-throat-prime-denominator-gap) $T=(3,4,12)/13$。把 §30.6 的范数五旋子 $1+2i$ 与 $1+2k$ 作用在 Hopf 方向上，所得分别是绕 $x$ 轴和 $z$ 轴的旋转 $R_x(\alpha),R_z(\alpha)$，其中 $\cos\alpha=-3/5,\ \sin\alpha=4/5$。沙盘也给出两者的逆。取初始方向 $e_x$。[§30.6 沙盘的六个旋子](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js#L188)

`ARGUED` 若 $\alpha/(2\pi)$ 为有理数，则 $2\cos\alpha=-6/5$ 是有理代数整数，矛盾。因此整数倍的 $\alpha$ 在圆周上稠密。只需允许两段旋转 $R_x(m\alpha)R_z(n\alpha)e_x$，两个角便各自可逼近任意角。连续映射 $(a,b)\mapsto(\cos b,\sin b\cos a,\sin b\sin a)$ 覆盖整个单位球面，故这些两段指令的终点也在球面上稠密。对本例可取 $\cos b=3/13,\ \sin b>0$ 及 $\tan a=3,\ 0<a<\pi/2$。

有限步实验同时保留精确分母障碍。例如依次左乘 $1+2j,1+2j,1-2k$ 得 $q=(-3,8,4,6)$，其 Hopf 方向为 $(21,28,120)/125$，到靶的弦长平方为 $4/325$。任给正的测量容差，总有一个有限的范数五指令使距离小于该容差；每一个这样的指令又都留下严格正的距离。加入范数十三的旋子可将距离一次降到零。稠密性论证给出存在性，达到给定容差所需的最短指令长度仍是单独的定量问题。

<a id="mirror-arc-identical-endpoint-midpoint-window"></a>

**两条路线对每个终点窗口都等价，赤道上的同一扇窗还能看出先后吗？** `MODEL` 沿用[子午面指令](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-arc-klein-prime-eight-meridian-words)，令初值 $z=1$，$A(z)=(1+2i)z/\sqrt5$，$J(z)=i\bar z$。每条指令各占四分之一全局比较预算。比较两张按执行顺序书写的表 $J,J,A,A$ 与 $A,A,J,J$，只在全局预算 $1/2$ 处额外读取一次 $I(z)=(\operatorname{Re}z)^2/|z|^2$。该模型的预算按门数校准。

`ARGUED` 在这个子午面上 $J^2=1$，故两条路线的终点是同一个带符号单位旋子 $A^2(1)=(-3+4i)/5$，总预算都是 $1$。因此任取依赖终点的仪器，两条路线的读数相同。半拍时，第一条回到 $1$，第二条已经到达 $(-3+4i)/5$。同一窗口给出 $1$ 与 $9/25$，相差 $16/25$。若每次读数的绝对误差都严格小于 $8/25$，两种半拍读数的允许区间仍然互不相交。两条路线在全局预算和带符号终点上均等价。记录中途切割后，观察者能区分两条路线。将预算与物理固有时对应还需要另外指定沿路径计时的规律。

<a id="mirror-arc-seven-rational-endpoint-windows"></a>

**保留四个坐标平方以后，还要从几个固定方向观察，才能区分所有实四元数端点射线？** `MODEL` 对[素数旋子与咽喉的顺序实验](#mirror-arc-prime-throat-signed-octant-word)，给每个非零四元数 $q$ 和每个非零窗口 $v$ 定义读数 $I_v(q)=(v\cdot q)^2/(\|v\|^2\|q\|^2)$。保留四个坐标窗口，再增加三个整数窗口 $v_t=(1,t,t^2,t^3)$，其中 $t=1,2,3$。这三个方向是给寄存器额外校准的终点投影。目标是覆盖实四元数端点射线构成的整个三维实射影空间 $\mathbb{RP}^3$，包括有零坐标的端点。原顺序实验中的那一对终点只用一扇斜窗就可分辨。

`ARGUED` 七个窗口中任取四个都张成 $\mathbb R^4$。若其中有 $k$ 个斜向窗口，垂直于其余 $4-k$ 个坐标窗口的向量至多有 $k$ 个非零坐标。将这些坐标当作次数至多为三的多项式的系数，垂直于所选的 $k$ 个斜向窗口便要求它在 $k$ 个不同正数处为零。当 $k>0$ 时，至多 $k$ 项的非零多项式最多有 $k-1$ 次符号变化。由笛卡尔符号法则，它无法有 $k$ 个不同正根。$k=0$ 时直接由坐标窗口得证。若两个单位端点的七次读数完全相同，每个窗口必垂直于两端点之差或之和。其中至少四个垂直于同一向量，故两端点相等或互为负号。

增加任意两个固定窗口仍会遗漏一对射线。将四个坐标窗口和这两个窗口分成每组三个，各取一个垂直于该组的非零向量 $u,v$。四个坐标窗口分属这两组，故 $u,v$ 的坐标支撑不相交。$u+v$ 与 $u-v$ 因此等长且代表不同射线，每个窗口却给它们同一个读数。这个界针对保留四轴的固定平方投影仪。新窗口能完整区分终点射线。落在同一射线的历史需要路径相关的额外记录才能分辨。例如，[半拍窗口](#mirror-arc-identical-endpoint-midpoint-window)能区分在该窗口给出不同读数的路线。每个终点投影均满足 $I_v(q)=I_v(-q)$。若要在终点比较自旋符号，可以与校准的参照臂相干干涉。若已知初始自旋子并连续追踪整条射影路径，也可由路径提升的唯一性恢复末端符号。[Balan、Casazza 与 Edidin，命题 2.5、推论 2.6](https://math.umd.edu/~rvbalan/PAPERS/MyPapers/AbsValFrame_ACHAarticle.pdf#page=7)

## 四拍反射路线的定时采样与隐藏控制

<a id="mirror-arc-reflected-block-sampling"></a>

**如果全拍终点和半拍都相同，观察者至少要保存哪些信息才能还原四步的先后？** `MODEL` 沿用[子午面四步实验](#mirror-arc-identical-endpoint-midpoint-window)的 $A(z)=(1+2i)z/\sqrt5$、$J(z)=i\bar z$ 和窗口 $I(z)=(\operatorname{Re}z)^2/|z|^2$。从 $1$ 出发，每一块含四个等预算指令。允许两种按执行顺序书写的块 $P=(J,J,A,A^{-1})$ 和 $Q=(A,A^{-1},J,J)$。每次执行完一条指令后取样，初值另记。

`ARGUED` 两块在初始、半程和终点的带符号状态都是 $1$。按四分之一拍排列，五个强度读数分别是

$$
P:(1,0,1,1/5,1),\qquad Q:(1,1/5,1,0,1).
$$

两者相差一次时间反射。任何关于半拍对称加权的线性和都相等，四分之一拍的单次读数却相差 $1/5$。读数误差严格小于 $1/10$ 即可分辨这一块。

把 $n$ 块独立串接，任意一块都以同一状态开始并返回它。全部 $2^n$ 种历史的逐块起点、半程、终点、门数及门的总用量一致。若观察者只允许在已列的时刻逐点取样 $I$，要在最坏情形辨认整段历史，每一块都须选取至少一个奇数步位置。遗漏一块时，只需翻转该块的选择，所有已取的读数便完全相同。这一论证也允许根据先前读数选择下一次采样。每块读一次四分之一拍即可达到 $n$ 次的下界。这个界的适用范围是指定的逐点观察协议，预算单位由门数给定。

<a id="mirror-arc-native-hexagram-reflected-orders"></a>

**能用 §38.18 的六十四个原生门在整数寄存器上实现同端点、同半拍的时间反射吗？** `MODEL` 记 $G_{l,r}(q)=lq\bar r$。取三个原生卦旋子 $a=(1+i+j+k)/2,\ b=(1-i+j+k)/2,\ c=(1-i-j+k)/2$，令 $U=G_{a,b},\ V=G_{a,c}$。逆门为 $G_{\bar l,\bar r}$，也在同一张表中。按给定次序施门，每门占同样的比较预算，并检查每步整除。这里的选择次序是输入。单个固定优先表如何自动产生这个次序另需控制器。[§38.18 双侧旋子](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) · [沙盘门表](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js)

`ARGUED` 从正整数标量 $q=2$ 出发，$U(2)=(1,1,1,-1)$，$V(2)=(0,0,2,0)$。各自紧随逆门就回到 $2$。两条四步记录 $V,V^{-1},U,U^{-1}$ 与 $U,U^{-1},V,V^{-1}$ 的半程和终点都是同一个带符号整数四元数 $2$。读窗口 $I(q)=(\Re q)^2/\|q\|^2$，在四分之一拍与四分之三拍分别得到 $(0,1/4)$ 和 $(1/4,0)$。种子 $1$ 在执行 $U$ 时产生半整数，故 $2$ 是让这两个完整程序均可执行的最小正整数标量种子。

该种子也允许逐一测试全部六十四个首门。每个 $2l\bar r$ 的坐标都是四个带符号单位的和除以二，故为整数。若两卦三条符号中有 $k$ 条不同，则 $\Re(l\bar r)=1-k/2$。固定左卦时，有 $\binom 3k$ 个相应右卦。遍历门表后，强度 $0,1/4,1$ 分别出现 $24,32,8$ 次。这是在同一初值和同一观察窗下可以直接复算的全表计数。

<a id="mirror-arc-native-prime-tag-controller"></a>

**同一部确定性的整数机器怎样在半拍显示同一旋子，却接着走不同的门？** `MODEL` 取 $G_{l,r}(q)=lq\bar r$，$a=(1+i+j+k)/2,\ b=(1-i+j+k)/2,\ c=(1-i-j+k)/2$，记 $U=G_{a,b}, V=G_{a,c}$。从负载 $q=2$ 出发，$U(2)=(1,1,1,-1)$，$V(2)=(0,0,2,0)$。为执行次序增加素数标签 $p$，编码单一整数四元数 $\Psi=pq$。一条标记为 $p\to r$、负载门为 $G$ 的指令，尝试输出 $(r/p)G(\Psi)$，四个坐标均为整数时可执行。把两行一共八条指令放进同一张固定的优先表。

| 初始标签及后续标签 | 按执行顺序作用的负载门 |
| --- | --- |
| $3\to5\to7\to11\to29$ | $V,V^{-1},U,U^{-1}$ |
| $13\to17\to19\to23\to29$ | $U,U^{-1},V,V^{-1}$ |

`ARGUED` 在每个可达阶段负载的平方范数都是 $4$，指定的门和它的逆都给出整数负载。对一条错误指令，设其分母标签为 $s$。当前标签与 $s$ 是不同奇素数，故 $\Psi$ 模 $s$ 非零。双侧门 $G$ 的矩阵系数以四为公分母，$G$ 在模 $s$ 下可逆，因为其逆门也只有二的幂作分母。该指令自身的分子标签亦与 $s$ 互素。因此错误指令至少留下一个不能被 $s$ 整除的坐标。正确指令恰好唯一，终止标签 $29$ 处无指令可用。

两种输入在半拍均显示负载 $2$，完整寄存器分别为 $14$ 和 $38$，最后都到达 $58$ 并停机。若半拍的完整状态也相等，确定性更新会给出相同的后续负载，但这两条路线的第三步读数不同。因此半拍至少需要两个可区分的控制状态，即一个二元选择。表中在同一程序阶段恰好用了两个标签。比较预算约定为每条成功指令一单位。素数比负责控制，负载部分使用原生双侧门。
