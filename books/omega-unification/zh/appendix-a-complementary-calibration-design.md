# 互补角校准设置的选择

仪器报告原生霍普夫探针的最优盒距。第一、第二制备球心的独立轴向偏移预算分别为 $2v$ 和 $2u$，共同偏移由 $e$ 控制。记 $P=u+v$、$d=v-u$、$Q_+=e+2v$、$Q_-=e+2u$。中央严格平衡支的最优盒距 $\mathscr B(P,Q)$ 对应对角实验室标架中两个取到最小值的球心角 $Q$ 和 $\pi+Q-2P$。制备角 $\pi/4$、$3\pi/4$ 的平衡读数分别是 $\mathscr B(P,Q_+)$、$\mathscr B(P,Q_-)$。中央测地线间隔满足 $0<t_g<t_*$，中央平衡间隔满足 $t_*<t_b\le\pi/4$。[互补制备角反演](https://github.com/the-omega-institute/trureturing-books/pull/5006)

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

## 对径球冠何时满足精确的正弦距离律？ {#frame-test-antipodal-exact-box}

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-exact-box)

### 统一锐阈值 {#frame-test-antipodal-sine-sharp}

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-sine-sharp)

### 有限角隙的中点检验 {#frame-test-antipodal-midpoint-box}

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-midpoint-box)

### 轴向与体对角标架 {#frame-test-antipodal-frame-comparison}

[见完整推导](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-frame-comparison)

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
