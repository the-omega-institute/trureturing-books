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
