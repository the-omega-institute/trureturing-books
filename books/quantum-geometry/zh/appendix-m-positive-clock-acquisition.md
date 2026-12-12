# 正时钟下的五次获取半径与中心优化 {#sec-appm-positive-clock-acquisition}

[零时刻的五次半径与漂移过渡](appendix-m-quintic-acquisition.md)把预算优化和时钟误差分开；这里保留原始物理实验，完整推导正时钟的临界半径、无噪声端点和中心优化后的下一阶修正。原有的[远距噪声与局部分类比较](appendix-m-remote-noise-boundary.md#sec-appm-local-quadrature-positive-clock)保留结论入口及显式工作点。

零时刻的锐界不能直接搬到正时刻：热流把实规范漂移转成位置偏移。以下给出保留原始预算的手工推导，不是 Lean 验证。固定 $y,\kappa>0$，令

$$
\begin{aligned}
\epsilon&=\sqrt c,& C_0&=c/y^2,&\alpha&=\kappa\epsilon/y,\\
K&=2+c,&H(c)&=\frac1{8192(2+c)^2},&T&=y^2H(c),\\
\sigma(\kappa)&=\min\{\kappa,\sqrt{12/7}\},&H_*&=1/32768.
\end{aligned}
$$

每次实验中的这些预算固定。源仍是精确五次实根多项式，原点阶数为一或二，其余根单重；典范高斯系数为零，$|a|<\alpha$，非零根逆平方和不超过 $C_0$，原始及剥离的初始读数模均不超过 $K$，单根类仍有 $1/4$ 尾预算。不在热流前乘指数。记同一物理源的标量为

$$
I_F(x,h)=\operatorname{Im}\left[-y\frac{(T_{y^2h}F)'(y(x+i))}{(T_{y^2h}F)(y(x+i))}\right],\qquad
|x|\le b,\quad 0\le h\le H(c).
$$

两个候选的中心与时钟可独立未知，记其唯一临界稳健半径为 $\beta_u=\beta_{\rm heat}$；若两个时钟都已知固定为 $H(c)$，记相应半径为 $\beta_f$。令 $H=H(c)$、$b_0=\sqrt{1-2H}$、$\sigma=\sigma(\kappa)$、$b_*=\sqrt{1-2H_*}$。对每个固定 $\kappa>0$，存在有限 $M_\kappa,c_\kappa>0$，使 $0<c<c_\kappa$ 时，两种半径均在 $(0,1)$ 且满足

$$
\begin{aligned}
\mathcal A(H)&=1-\frac{2H^2}{1-2H},\\
b_{\rm app}&=b_0-2H\sigma\sqrt c-b_0\left(1-\frac{\sigma^2 \mathcal A(H)}3\right)c,\\
|\beta_j-b_{\rm app}|&\le M_\kappa c^{3/2},\quad j\in\{u,f\},\\
0&\le\beta_f-\beta_u\le M_\kappa c^2,\\
\beta_j&=b_*-2H_*\sigma\sqrt c\\
&\quad+\frac{-1+3H_*+(\sigma^2/3)(1-2H_*-2H_*^2)}{b_*}c
+O_\kappa(c^{3/2}).
\end{aligned}
$$

每种半径以下有源一致的正加性标量容差；在相应临界点，无噪声分类仍成立，但每个正一致容差都失败；更大时有满足全部原始预算、标量恰好相同的实际五次源。无噪声允许半径区间因此在临界点闭合。两种精确半径未必相等，以下不选择单根最大点的时钟，也不计算其 $c^2$ 阶峰高系数。

**保留原始读数的紧化。** 写 $\zeta=z/y$，用逆根坐标

$$
P_m(\zeta)=\zeta^m\prod_{i=1}^{5-m}(1-\epsilon v_i\zeta),\qquad
p_2=\sum_i v_i^2\le1,\quad s=\sum_i v_i,\quad |s|\le\kappa.
$$

原点最低系数始终为一；零坐标与重复坐标只在紧化中使用。实际逆根是 $\epsilon v_i/y$，漂移为 $-\epsilon s/y$。当 $c<1/4$，单根尾至多为 $c$。在初始点，令 $u=\epsilon v$，则

$$
q_m(i,0)=A(u)+iB_m(u),\qquad
A(u)=\sum_i\frac{u_i}{1+u_i^2},\quad B_m(u)=m+\sum_i\frac{u_i^2}{1+u_i^2}.
$$

剥离读数减去实数 $\sum_i u_i$，其非原点各项模为 $u_i^2/\sqrt{1+u_i^2}$，故总模至多 $m+c\le2+c$。单根原始读数模至多 $1+2\sqrt c\le2+c$。因此两个精确紧参数集为

$$
\begin{aligned}
U&=\{v\in\mathbb R^4:p_2\le1,\ |s|\le\kappa\},\\
V_c&=\{v\in\mathbb R^3:p_2\le1,\ |s|\le\kappa,\ A(\epsilon v)^2+B_2(\epsilon v)^2\le(2+c)^2\}.
\end{aligned}
$$

双根类的原始模约束不能删去。在单位球上一致地有

$$
A(\epsilon v)^2+B_2(\epsilon v)^2=4+c(4p_2+s^2)+r,\qquad |r|\le9c^2.
$$

确实，$|A-\epsilon s|\le\epsilon^3$、$|A|+\epsilon|s|\le2\sqrt3\epsilon$；令 $q=B_2-2$，则 $0\le cp_2-q\le c^2$、$q^2\le c^2$，两平方项误差分别小于 $4c^2$ 与不超过 $5c^2$。由 $p_2\ge s^2/3$，可行向量满足 $7s^2/3\le4+10c$。反之取 $s_c=(1-2c)\sigma(\kappa)$ 与三项均为 $s_c/3$ 的向量；其范数平方至多 $4/7$，原始模平方至多 $4+4c-7c^2+16c^3<(2+c)^2$，其中 $0<c<1/2$。连同反射得

$$
\sigma(\kappa)-3c\le\max_{v\in V_c}|s|\le\sigma(\kappa)+2c.
$$

这正是 $\sqrt{12/7}$ 的来源；只保留范数预算会错误地给出 $\sqrt3$。

对充分小的 $c>0$，还能精确求出支撑。记 $R_c(v)=A(\epsilon v)^2+B_2(\epsilon v)^2$、$\bar v=(s/3,s/3,s/3)$。解析偶性把上述展开加强为一致 $C^2$ 余项 $O(c^2)$；对 $\sum_iw_i=0$，有 $w^T\nabla^2R_c\,w=8c\|w\|^2+O(c^2)\|w\|^2\ge4c\|w\|^2$。由置换对称性，$\bar v$ 处梯度平行于 $(1,1,1)$；沿单位球内的定和线段积分得 $R_c(v)\ge R_c(\bar v)+2c\|v-\bar v\|^2$。故平均保留原始模预算，也保留漂移并改善范数。令 $t=\epsilon s/3$，直接算得

$$
\begin{aligned}
R_c(\bar v)&=\frac{4+25t^2}{1+t^2}=4+\frac{21t^2}{1+t^2},\\
\sigma_c&=3\sqrt{\frac{4+c}{21-4c-c^2}},&
\max_{v\in V_c}|s|&=\min\{\kappa,\sigma_c\}.
\end{aligned}
$$

确实，原始预算等价于 $(21-4c-c^2)t^2\le c(4+c)$；当 $c<1/4$，分母为正且 $\sigma_c<\sqrt3$，所以对角范数约束自动成立。平均给出支撑的上界，每个允许和的对角向量给出反向包含。并且 $\sigma_c=\sqrt{12/7}(1+37c/168+O(c^2))$；先前的显式粗界仍保持。

实际精确五次源在这两个紧集中稠密：先缩小向量，再微扰为非零互异坐标，便有严格漂移及范数余量。对 $V_c$ 还须证明原始模也改善。令 $\mathcal R(u)=A(u)^2+B_2(u)^2$；其解析偶性给出一致展开

$$
\frac d{d\lambda}\mathcal R(\lambda u)
=2\lambda\left(4\|u\|^2+\left(\sum_i u_i\right)^2\right)+O(\lambda^3\|u\|^4)>0,
\qquad 0<\lambda\le1,\quad 0<\|u\|\ll1.
$$

主项至少 $8\lambda\|u\|^2$，一致支配余项。故缩小后原始模有严格余量；零向量本来就有严格余量。足够小的泛型微扰保持全部约束，先前证明的剥离模与单根尾界也保持。这证明了实际源的稠密性，而非假设一般原始模约束呈星形。

**热流把漂移变成中心偏移。** 对实根次数至多五的源，在 $\operatorname{Im}\zeta\ge1$ 上乘积微分给出 $|P^{(k)}/P|\le5!/(5-k)!$。因此对 $0\le h\le H_*$，

$$
\left|\frac{T_hP}{P}-1\right|\le20h+60h^2<\frac1{1000},\qquad
T_h(\zeta f)=\zeta T_hf+2h(T_hf)'.
$$

所有实际分母均非零；没有假设正热流保持实根。记 $q_m^0=-(T_h\zeta^m)'/(T_h\zeta^m)$、$j_m=\operatorname{Im}q_m^0(x+i,h)$。由 $P_m=\zeta^m-\epsilon s\zeta^{m+1}+O(c)$ 和上述交换恒等式，得到

$$
\begin{aligned}
q_{P_m}(\zeta,h)&=q_m^0(\zeta,h)+\epsilon s\left[1-2h(q_m^0)'(\zeta,h)\right]+O(c),\\
I_{P_m}(x,h)&=j_m(x,h)-2h\epsilon s\,\partial_xj_m(x,h)+O(c)\\
&=j_m(x-2h\epsilon s,h)+O(c).
\end{aligned}
$$

在有界中心区间上，这些余项及所需中心、时间导数一致受控：有限多项式热流、紧性和分母下界保证其解析 Taylor 界。取虚部时实的一阶偏置消失，但热诱导的位置偏移保留。直接计算

$$
\begin{aligned}
j_1(x,h)&=\frac1{1+x^2},&
j_2(x,h)&=\frac{2(x^2+1-2h)}{(x^2-1+2h)^2+4x^2},\\
b_0(h)&=\sqrt{1-2h},&j_2(b_0(h),h)&=1,\qquad
\partial_xj_2(b_0(h),h)=-\frac1{b_0(h)}.
\end{aligned}
$$

**优化单根中心。** 对固定 $v\in U$ 和 $h\in[0,H_*]$，令 $F(\epsilon,x;v,h)=I_{P_1}(x,h)$。在 $\epsilon=0$，整个族均为 $1/(1+x^2)$。在接近一的闭半径区间上，一致收敛给出中心零的小邻域之外的固定峰高间隙；该邻域内二阶导数一致收敛，故小 $|\epsilon|$ 时 $F_{xx}<-1$。每个源及时钟因而恰有一个内部最大点 $x_*$。由 $F_x(0)=O(\epsilon)$ 及中值定理，有 $x_*=O(\epsilon)$，对全部参数一致。

令 $e_k$ 为四个坐标的第 $k$ 个初等对称式，$e_2=(s^2-p_2)/2$，并在此段令 $Q_j=T_hz^j$。有限热流给出精确恒等式及其对数导数展开：

$$
\begin{aligned}
T_hP_1&=Q_1-\epsilon sQ_2+ce_2Q_3-\epsilon^3e_3Q_4+c^2e_4Q_5,\\
Q_1&=z,&Q_2&=z^2+2h,&Q_3&=z^3+6hz,\\
A_s&=Q_2/Q_1=z+2h/z,&B_s&=Q_3/Q_1=z^2+6h,\\
-\frac{(T_hP_1)'}{T_hP_1}
&=-\frac1z+\epsilon sA_s'
+c\left[\frac{s^2}2(A_s^2)'-e_2B_s'\right]+O(\epsilon^3),\\
\frac{s^2}2(A_s^2)'-e_2B_s'&=p_2z-\frac{4h^2s^2}{z^3}.
\end{aligned}
$$

在 $z=x+i$，一阶项的虚部为 $4h\epsilon sx/(1+x^2)^2$；二阶系数在 $x=0$ 的虚部为 $p_2-4h^2s^2$。实系数及奇偶性给出 $F(-\epsilon,-x;v,h)=F(\epsilon,x;v,h)$，因为热多项式在 $(-\epsilon,-\bar z)$ 的值是原值共轭的负数。故 $(\epsilon,x)$ 的所有奇总次数项消失。前述非零分母保证固定紧邻域内解析性，Taylor 余项及一次中心导数一致受控，于是

$$
\begin{aligned}
F&=1-x^2+4h\epsilon sx+c(p_2-4h^2s^2)
+O((|x|+|\epsilon|)^4)\\
&=1+cp_2-(x-2h\epsilon s)^2+O((|x|+|\epsilon|)^4),\\
x_*&=2h\epsilon s+O(\epsilon^3),&
\max_{|x|\le b}F&=1+cp_2+O(c^2).
\end{aligned}
$$

第三式由 $x_*=O(\epsilon)$ 处的一阶导数方程得到；导数余项为 $O(\epsilon^3)$。移到真正峰值后，配方恰好抵消 $c$ 阶漂移罚项。由 $p_2\le1$ 得峰高上界；取 $v=(1/2,1/2,-1/2,-1/2)$ 给出反向界，它对每个 $\kappa>0$ 可行。在定和零平面内略微缩放并扰动到非零互异坐标，便得到保持全部预算的实际源，峰高趋于该紧值。令 $S_f$ 为固定 $H(c)$ 的单根包络，$S_u=S_c$ 为未知时钟包络；对接近一的 $b$ 一致，有 $S_f(b)=1+c+O(c^2)$、$S_u(b)=1+c+O(c^2)$，且 $0\le S_u(b)-S_f(b)\le Cc^2$。非负性只用时钟集合包含关系，不假设最大时钟在终点。

**端点定位与稳健阈值。** 令 $S_c(b)$ 为 $U$、$|x|\le b$、$0\le h\le H(c)$ 上的最大标量，$D_c(b)$ 为 $V_c$ 上同一区间内的最小标量。紧性、连续性和物理稠密性使它们等于实际源的上、下确界。代入 $x=br$、$|r|\le1$ 得二者关于 $b$ 连续；$S_c$ 不减，$D_c$ 不增。前述峰值计算已给出接近一时 $S_c(b)=1+c+O(c^2)$，且每个单根中心最大点为 $O(\epsilon)$。

双根最小点恰在 $x=\pm b,h=H(c)$。为核实这一步，零时刻基线 $2/(1+x^2)$ 在 $|x|\le9/10$ 与接近一的外端点间有固定严格间隙；它在整个 $[0,H_*]$ 及小 $c$ 的一致扰动下仍保持。外带上的导数符号由以下多项式直接给出：

$$
\begin{aligned}
\mathcal D&=(x^2-1+2h)^2+4x^2,\\
N_x&=(1+x^2)^2+4h(1-x^2)-12h^2,&\partial_xj_2&=-4xN_x/\mathcal D^2,\\
N_h&=3x^4+2x^2-1+4h(x^2+1)-4h^2,&\partial_hj_2&=-4N_h/\mathcal D^2.
\end{aligned}
$$

在 $9/10\le|x|\le11/10$、$0\le h\le H_*$，有 $N_x,N_h>0$：第一式的扰动绝对值小于 $1/1000$，而 $(1+x^2)^2\ge1$；第二式的无热主项大于二。分母在此带有正下界及有限上界，故两个负导数有一致严格余量，实际源的 $C^1$ 扰动保持符号。把中心向外、时钟向后移动便降低读数。反射全部逆根同时反射中心，所以两侧端点包络相同，因而

$$
D_c(b)=\min_{v\in V_c}I_{P_2}(b,H(c)),\qquad
D_c(\beta_{\rm heat})=S_c(\beta_{\rm heat}).
$$

第一式中各函数的 $b$ 导数一致为负且远离零；使用较小端点的极小向量并积分，便知 $D_c$ 局部严格递减，故 $D_c-S_c$ 也如此。中心半径零处间隙为正，而 $b=1$ 处为负，因为 $H(c)\to H_*>0$、$j_2(1,H(c))<1$ 且 $S_c(1)\ge1$。一致基线估计把所有零点局限在 $b_0(H(c))$ 的小邻域，故连续性与严格递减给出唯一零点。全局单调性使更小半径的间隙为正、更大的为负。

正间隙的一半给出中点阈值的容差。临界点的物理稠密性给出任意接近的相反标签记录，中点使任何正一致容差失败。超过临界点，先由稠密性取实际单根读数 $s_0<2$ 与更低的实际双根端点读数；同一双根源在同一时钟的中心零处为 $2+O(\epsilon)>s_0$。非零分母与介值定理便给出精确标量碰撞。更大半径沿用刚越过阈值的见证。若两源时钟都固定为 $H(c)$，相同证明仍成立；单根包络的 $1+O(c)$ 界和中心零处比较均保持。

**不被物理源达到的精确双根包络。** 取包含极限半径 $b_0(H_*)$ 的固定小闭邻域 $J\subset(9/10,11/10)$；充分小的 $c$ 使临界半径位于其中。以下对 $b\in J$ 一致。令 $H=H(c)$、$z=b+i$、$Q_j=T_Hz^j$、$A_0=Q_3/Q_2$、$B_0=Q_4/Q_2$，撇号表示 $z$ 导数。由 $e_2=(s^2-p_2)/2$、$e_3=v_1v_2v_3$ 及精确恒等式 $T_HP_2=Q_2-\epsilon sQ_3+ce_2Q_4-\epsilon^3e_3Q_5$，展开对数导数得到

$$
\begin{aligned}
F_{c,b}(v)&:=I_{P_2}(b,H)=j_2(b,H)+\epsilon s\ell+c(ap_2+ds^2)+O_{C^2}(\epsilon^3),\\
\ell&=\operatorname{Im}A_0'=-2H\partial_xj_2,&
d&=\tfrac12\operatorname{Im}[(A_0^2)'-B_0'],\\
B_0&=z^2+10H-\frac{8H^2}{z^2+2H},&
a&=\tfrac12\operatorname{Im}B_0'=1+8H^2\operatorname{Im}\frac z{(z^2+2H)^2}>\frac{99}{100}.
\end{aligned}
$$

余项包含对 $v$ 的两阶导数：有限热多项式及非零分母在固定紧邻域上解析，故参数 Taylor 展开及这些导数一致受控。最后一界用 $|z|<3/2$、$|z^2+2H|\ge1-2H$，给出 $a\ge1-12H_*^2/(1-2H_*)^2>99/100$。在定和方向上，$s,s^2$ 项的二阶导数为零，故 $w^T\nabla^2F_{c,b}\,w=2ca\|w\|^2+O(c^{3/2})\|w\|^2\ge c\|w\|^2$。对称性及沿同一定和线段的积分于是给出严格方差界

$$
F_{c,b}(v)\ge F_{c,b}(\bar v)+\frac c2\|v-\bar v\|^2.
$$

平均后的向量仍可行，所以任何紧极小点均为对角向量。令 $g(s)=F_{c,b}(s/3,s/3,s/3)$，则 $g'(s)=\epsilon\ell(b,H)+O(c)$，对 $|s|\le\sqrt3$ 一致。由 $H(c)\ge H_*/2>0$ 及前述严格空间导数符号，$\ell$ 有一致正下界；充分小的 $c$ 使 $g'>0$，保留的 $O(c)$ 不能忽略。故右端点唯一紧极小向量及整个局部双根包络为

$$
\begin{aligned}
s_*&=-\min\{\kappa,\sigma_c\},&t_*&=\epsilon s_*/3,&v_*&=(s_*/3,s_*/3,s_*/3),\\
W_t&=Q_2-3tQ_3+3t^2Q_4-t^3Q_5,&
D_c(b)&=\operatorname{Im}\left[-\frac{W_{t_*}'(b+i,H)}{W_{t_*}(b+i,H)}\right].
\end{aligned}
$$

此处 $Q_j(z,H)=T_Hz^j$；左端点的唯一向量是 $-v_*$。因为 $\kappa>0$，有 $t_*\ne0$，源 $z^2(1-t_*z)^3$ 的非原点根三重，不属于要求其余根单重的物理类。实际双根向量非对角，方差界严格；端点及时钟定位遂使其每个允许读数均严格大于 $D_c(b)$。先把 $v_*$ 缩为 $\lambda v_*$、$\lambda<1$，精确原始模公式给出严格余量，再加足够小的 $(\delta,0,-\delta)$ 使坐标非零互异。令 $\lambda\uparrow1,\delta\to0$，全部预算保持，实际端点读数趋于 $D_c(b)$。故它是真实下确界，却不被达到。

在 $b=\beta_{\rm heat}$，令 $\Theta=S_c(b)=D_c(b)$。每个实际单根标量至多为 $\Theta$，每个实际双根标量严格大于 $\Theta$，所以把不高于 $\Theta$ 的报告判为单根即可精确分类；不必判定单根上确界是否达到。两类的稠密逼近仍使每个正一致误差额度失败，未声称正裕量或阈值的闭式算法。已知固定时钟情形必须使用其自身的单根包络及临界半径，双根证明不变。极小点选择只对充分小预算成立，不断言全部 $c<1/4$ 都适用；也不对时钟上限趋零一致，因为零时刻 $\ell=0$。

**下一阶半径与时钟代价。** 现在写 $H=H(c)$、$b_0=b_0(H)$、$\sigma=\sigma(\kappa)$。精确支撑公式和 $\min\{\kappa,\cdot\}$ 的一阶 Lipschitz 性给出 $s_*=-\sigma+O(c)$，即使在 $\kappa=\sqrt{12/7}$ 也成立。代入精确双根展开及 $p_2=s_*^2/3$，对 $b\in J$ 一致得到

$$
D_c(b)=j_2(b,H)-\epsilon\sigma\ell(b,H)
+c\sigma^2\left(\frac{a(b,H)}3+d(b,H)\right)+O_\kappa(\epsilon^3).
$$

支撑的 $O(c)$ 修正只贡献 $O(\epsilon^3)$，不能把原始读数预算的 $\sqrt{12/7}$ 换成 $\sqrt3$。在 $z=b_0+i$，有 $Q_2=2ib_0$；直接微分 $B_0=z^2+10H-8H^2/Q_2$ 和 $A_0=z-2Hq_2^0$ 得

$$
\begin{aligned}
j_2&=1,&j_{2,x}&=-1/b_0,&j_{2,xx}&=3/b_0^2-2,\\
a&=1-2H^2/b_0^2=\mathcal A(H),&d&=2H^2j_{2,xx},&\ell_x&=-2Hj_{2,xx}.
\end{aligned}
$$

把试探半径 $b_0+B_1\epsilon+B_2c$ 代入双根展开。一阶系数为 $j_{2,x}B_1-\sigma\ell$，故 $B_1=-2H\sigma$；二阶系数为

$$
\begin{aligned}
j_{2,x}B_2+\tfrac12j_{2,xx}B_1^2-\sigma\ell_xB_1
+\sigma^2(a/3+d)
&=j_{2,x}B_2+\sigma^2a/3,\\
B_2&=-b_0(1-\sigma^2\mathcal A(H)/3).
\end{aligned}
$$

第一行用了 $d=2H^2j_{2,xx}$，使位移带来的曲率项抵消；令它等于单根峰高的 $c$ 阶系数一，便得第二行。因此 $D_c(b_{\rm app})-(1+c)=O_\kappa(c^{3/2})$。所有 Taylor 导数在 $J$ 上有界，两种实际间隙 $G_j=D_c-S_j$ 在该点都有同阶余量。前述双根严格导数界及单根包络单调性给出某个固定 $\gamma>0$，使 $G_j(b_2)-G_j(b_1)\le-\gamma(b_2-b_1)$，$b_1<b_2$；与唯一零点比较，得 $|\beta_j-b_{\rm app}|\le|G_j(b_{\rm app})|/\gamma$。这把系数匹配变成真正余项界。

原始时钟本身满足 $H(c)=H_*(1-c+O(c^2))$，故 $b_0(H(c))=b_*+(H_*/b_*)c+O(c^2)$。展开 $b_{\rm app}$ 即得所述常系数式；若冻结时钟为 $H_*$，便会漏掉 $H_*/b_*$。两种问题共用同一个双根包络，而 $S_u\ge S_f$，所以 $\beta_u\le\beta_f$。在 $b=\beta_f$ 有 $G_u=S_f-S_u\in[-Cc^2,0]$；将严格递减界用于两个零点之间，得 $\gamma(\beta_f-\beta_u)\le Cc^2$。这比直接相减两个 $O(c^{3/2})$ 展开更强。

常数 $M_\kappa,c_\kappa$ 只证存在，未数值求出；单根包络只展开到 $O(c^2)$，完整正时刻极小极大曲线仍未计算。极小点选择以 $H\sqrt c$ 压过 $O(c)$ 为前提，故时钟上限趋零时不一致；先作小预算展开再令 $H\to0$ 得到的形式 $c$ 阶系数 $-1+\sigma^2/3$，不必等于真正零时刻系数，也不是 $\sqrt c$ 与 $H$ 可比时的交叉公式。这里保留全部先前显式零时刻估计；标量碰撞不推出完整复读数相等、实际 $\Xi$ 单纯性或其他算术推广。原页的[两组正时刻工作点](appendix-m-remote-noise-boundary.md#sec-appm-local-quadrature-wider-window)仍给出显式噪声常数。
