# 正时钟下的五次获取半径与中心优化 {#sec-appm-positive-clock-acquisition}

[零时刻的五次半径与漂移过渡](appendix-m-quintic-acquisition.md)把预算优化和时钟误差分开；这里保留原始物理实验，完整推导正时钟的临界半径、无噪声端点和中心优化后的下一阶修正。再对固定 $0<\kappa<1$ 求出精确的平衡单根包络，并定位接近漂移上限一的第一个热依赖切换，区分紧化极值与实际源的未取到上确界。原有的[远距噪声与局部分类比较](appendix-m-remote-noise-boundary.md#sec-appm-local-quadrature-positive-clock)保留结论入口及显式工作点。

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
\beta_u&=\beta_f,\\
\beta_j&=b_*-2H_*\sigma\sqrt c\\
&\quad+\frac{-1+3H_*+(\sigma^2/3)(1-2H_*-2H_*^2)}{b_*}c
+O_\kappa(c^{3/2}).
\end{aligned}
$$

共同半径以下有源一致的正加性标量容差；在临界点，无噪声分类仍成立，但每个正一致容差都失败；更大时有满足全部原始预算、标量恰好相同的实际五次源。无噪声允许半径区间因此在临界点闭合。精确相等来自两类极值均选取终时钟，而非相减两个渐近展开；下面给出单根优化峰高的 $c^2$ 阶系数及一致时钟导数。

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

第三式由 $x_*=O(\epsilon)$ 处的一阶导数方程得到；导数余项为 $O(\epsilon^3)$。移到真正峰值后，配方恰好抵消 $c$ 阶漂移罚项。由 $p_2\le1$ 得峰高上界；取 $v=(1/2,1/2,-1/2,-1/2)$ 给出反向界，它对每个 $\kappa>0$ 可行。在定和零平面内略微缩放并扰动到非零互异坐标，便得到保持全部预算的实际源，峰高趋于该紧值。

**优化峰高为何选取终时钟。** 还须控制下一阶及其时钟导数，才能判定未知时钟的精确代价。以下对整个四维单位球、$h\in[0,H_*]$ 及 $9/10\le b\le11/10$ 一致。非零分母给出稍扩大的参数邻域内的联合实解析性，包括重复或零逆根坐标；在 $\epsilon=x=0$，有 $F_{xx}=-2$。隐函数定理和紧性因此给出共同的解析最大点 $x_*(\epsilon,v,h)$。唯一性与上述奇偶关系使 $x_*$ 关于 $\epsilon$ 为奇函数，峰高 $M(c,v,h)=F(\epsilon,x_*;v,h)$ 为偶函数。缩小共同邻域后，所需有限阶导数均一致有界，包括两次 $v$ 导数及一次 $h$ 导数所需的混合导数。

令 $p_j=\sum_{i=1}^4v_i^j$。完整四阶系数可由有限 Laurent 多项式直接求出：

$$
\begin{aligned}
e_3&=(s^3-3sp_2+2p_3)/6,\\
e_4&=(s^4-6s^2p_2+3p_2^2+8sp_3-6p_4)/24,\\
Q_4&=z^4+12hz^2+12h^2,&Q_5&=z^5+20hz^3+60h^2z,\\
C_s&=Q_4/z,&D_s&=Q_5/z,\\
u_1&=-sA_s,&u_2&=e_2B_s,&u_3&=-e_3C_s,&u_4&=e_4D_s,\\
L_1&=u_1,&L_2&=u_2-u_1^2/2,\\
L_3&=u_3-u_1u_2+u_1^3/3,\\
L_4&=u_4-u_1u_3-u_2^2/2+u_1^2u_2-u_1^4/4.
\end{aligned}
$$

这里 $L_j$ 是 $\log[(T_hP_1)/z]$ 的 $\epsilon^j$ 系数；只需在一附近选取解析对数。故负对数导数为 $-1/z-\sum_{j=1}^4\epsilon^jL_j'$ 加解析余项。在 $z=x+i$ 逐项微分，保留总次数至多四的项，得到

$$
\begin{aligned}
\operatorname{Im}(-1/z)&=1-x^2+x^4+O(x^6),\\
\operatorname{Im}(-L_1')&=4hsx-8hsx^3+O(x^5),\\
\operatorname{Im}(-L_2')&=p_2-4h^2s^2+24h^2s^2x^2+O(x^4),\\
\operatorname{Im}(-L_3')&=[2(1+4h^2)p_3-32h^3s^3]x+O(x^3),\\
\operatorname{Im}(-L_4')&=16h^4s^4-4h(1+4h^2)sp_3\\
&\quad+(10h-1)p_4-2hp_2^2+O(x^2).
\end{aligned}
$$

令 $\delta=x-2hs\epsilon$、$E_h(v)=(10h-1)p_4-2hp_2^2$。收集这些系数，所有奇总次数项由奇偶性消失，得完整射流

$$
\begin{aligned}
F&=1+cp_2-\delta^2+\delta^4
+2(1+4h^2)p_3\epsilon^3\delta+c^2E_h(v)\\
&\quad+O((|x|+|\epsilon|)^6),\\
x_*&=2hs\epsilon+(1+4h^2)p_3\epsilon^3+O(\epsilon^5),\\
M(c,v,h)&=1+cp_2+c^2E_h(v)+O(c^3),\\
\partial_hM(c,v,h)&=c^2(10p_4-2p_2^2)+O(c^3).
\end{aligned}
$$

解析 Taylor 余项的一次 $x$ 导数为五阶，一次 $h$ 导数仍为六阶。先在 $x_*=O(\epsilon)$ 的驻点方程中得 $\delta=O(\epsilon^3)$，再代回得 $0=-2\delta+2(1+4h^2)p_3\epsilon^3+O(\epsilon^5)$；这证明中心公式。代入 $F$ 后，$\delta^2$ 与 $\epsilon^3\delta$ 都是 $O(\epsilon^6)$，证明峰高式。解析偶性使峰高余项可写成 $c^3R(c,v,h)$，其中 $R$ 的 $C^2_v$ 范数及一次 $h$ 导数一致有界。一次 $h$ 导数保证最后一式；两次 $v$ 导数将用于下文精确优化。仅有数值余项不足以推出这些导数控制。移动中心既抵消 $c$ 阶漂移罚项，也抵消四阶的全部 $s,p_3$ 项。

四个实坐标满足精确平方和恒等式

$$
4p_4-p_2^2=\sum_{i<j}(v_i^2-v_j^2)^2\ge0,\qquad
10p_4-2p_2^2\ge\frac{p_2^2}{2}.
$$

因为 $10h-1<0$，有 $E_h(v)\le(h/2-1/4)p_2^2$。小 $c$ 时，$t\mapsto ct+(h/2-1/4)c^2t^2$ 在 $[0,1]$ 上递增，故给出整个单根包络的上界；前述平衡可行向量满足 $p_2=1,p_4=1/4,s=0$，给出反向界。因此

$$
S(c,h):=\max_{v\in U}M(c,v,h)
=1+c+(h/2-1/4)c^2+O(c^3).
$$

这不假定精确范数饱和，也不由系数优化断言平衡向量就是精确极大者。由峰高余项的一致性，存在有限 $A$ 使 $|M-(1+cp_2)|\le Ac^2$。若 $p_2<1/2$，则 $M\le1+c/2+Ac^2$；平衡可行向量却给出 $M\ge1+c-Ac^2$。充分小的 $c$ 使后者严格较大，故每个时钟下的任何紧极大者均有 $p_2\ge1/2$。

再由时钟导数的一致余项，存在有限 $B$ 使 $\partial_hM\ge c^2p_2^2/2-Bc^3$。缩小 $c$ 使 $Bc\le1/16$，便在整个时钟区间、每个固定的 $p_2\ge1/2$ 源上有 $\partial_hM\ge c^2/16$。对 $h_1<h_2$，选取在 $h_1$ 达到包络的向量 $v_1$；它在 $h_2$ 仍可行，因为原始准备预算与观察时间无关。积分同一个源的导数给出

$$
\begin{aligned}
S(c,h_2)&\ge M(c,v_1,h_2)\\
&\ge S(c,h_1)+\frac{c^2}{16}(h_2-h_1)>S(c,h_1).
\end{aligned}
$$

没有微分极大向量或包络，也没有声称每个源都严格递增：零向量的峰高恒为一。每个未知时钟的紧整体极大者因而都选取 $H(c)$；物理稠密性把这个值转为实际源的上确界，不断言物理达到。记固定终时钟的包络为 $S_f$、未知时钟的为 $S_u=S_c$，则接近一的所有 $b$ 都满足精确等式

$$
S_u(b)=\max_{0\le h\le H(c)}S(c,h)=S(c,H(c))=S_f(b).
$$

四个非原点根是符号论证的关键。例如六坐标 $v=(-11,-10,-9,9,10,11)/\sqrt{604}$ 满足 $p_2=1$，但 $10p_4-2p_2^2=-13199/45602<0$；七次模型的新增项从 $\epsilon^5$ 开始，不改变四阶射流。此例只限制逐源时钟导数向任意次数推广，不判定七次整体包络。

完整的[远根数与时钟选择比较](appendix-m-polynomial-clock-envelopes.md#sec-appm-polynomial-clock-envelopes) 在相同数值预算下证明：六远根的紧包络选零时钟，而五远根的二阶时钟项抵消后，形变的三正两负极大源以正三阶增益选终点。该页保留整体优化、实际不可达性和六远根帽边界的完整手工证明；下面继续原始五次实验。

**漂移上限小于一时的精确平衡包络。** 对于原始五次实验，上述渐近式及时钟选择对每个固定 $\kappa>0$ 成立，却没有分类精确的逆根极大者。现在另加 $0<\kappa<1$。存在 $0<\widehat c_\kappa\le1/4$，使 $0<c<\widehat c_\kappa$ 时，对所有 $9/10\le b\le11/10$、$0\le h\le H_*$ 同时成立：$M(c,v,h)$ 在 $U$ 上的全部极大者恰为

$$
v_0=(1/2,1/2,-1/2,-1/2)
$$

的置换，最大中心恰为零。这个断言的预算截点依赖固定的 $\kappa$，不声称在 $\kappa\to0$ 或 $\kappa\to1$ 时一致。以下仍为手工证明。

先排除远离平衡向量的竞争者。令 $r=p_2$、$q=p_4-r^2/4\ge0$、$a_h=h/2-1/4$，则 $E_h=a_hr^2-(1-10h)q$。取 $|R|\le B$，以可行的 $v_0$ 比较任意极大者。由 $a_h\ge-1/4$ 及 $1-r^2\le2(1-r)$ 得

$$
(c-c^2/2)(1-r)+(1-10h)c^2q\le2Bc^3.
$$

两项均非负，故 $1-r=O(c^2)$、$q=O(c)$ 一致成立。任何 $c\to0$ 的极大者极限都满足 $r=1,q=0$；平方和恒等式迫使四个坐标的绝对值全为 $1/2$。它们的和只能是 $-2,-1,0,1,2$；固定的闭漂移上限 $\kappa<1$ 只允许和零，即 $v_0$ 的置换。由紧性，任取这些有限点的一组邻域，充分小预算下的全部极大者均落在其中，对时钟及所列半径一致。这一步先排除了远处的全局竞争者。

再取互不相交的足够小邻域，使其闭包及径向投影都满足 $|s|<\kappa$，且投影落在相应的球面坐标邻域中。前述 $C^1_v$ 展开及齐次性给出

$$
v\cdot\nabla_vM=2cp_2+4c^2E_h(v)+O(c^3)>0
$$

在这些邻域内一致成立，因为 $p_2$ 远离零。若极大者的 $p_2<1$，小幅径向外移仍满足不活跃的漂移约束及单位球约束，却增加峰高，矛盾。因此所有极大者都精确满足 $p_2=1$；没有把任意漂移约束活跃的向量径向放大。

在单位球面上，$E_h=(10h-1)p_4-2h$。在 $v_0$ 处，$\nabla p_4=v_0$、普通 Hessian 为 $3I$，故球面 Hessian 为 $2I$，从而

$$
\begin{aligned}
\operatorname{Hess}_{\rm sphere}E_h(v_0)&=2(10h-1)I,\\
v(w)&=\frac{v_0+w}{\sqrt{1+\|w\|^2}},\qquad w\cdot v_0=0.
\end{aligned}
$$

第一个矩阵在整个时钟区间上一致负定。连续性给出第二行坐标中的一个固定凸球，其内 $E_h\circ v$ 的 Hessian 一致负定。在球面上，峰高的首个非常数项为 $c^2E_h$；$C^2_v$ 余项因而保证充分小 $c$ 时 $M\circ v$ 仍严格凹。同样的坐标适用于每个置换点。

还必须证明精确驻定，不能只用渐近驻点。交换前两项或后两项都保持峰高并固定 $v_0$，故 $\nabla M(v_0)=(A,A,B,B)$。把 $v$ 变为 $-v$ 只反射中心，也保持峰高；再交换两对坐标便固定 $v_0$，迫使 $B=-A$。所以梯度精确平行于 $v_0$，球面梯度为零。凸坐标球内的严格凹性使它成为唯一极大点。所有全局极大者已被定位到这些邻域和单位球面，故完整极大者集合就是所述置换轨道，不存在遗漏的随 $c$ 移动的逆根修正。平衡多项式为奇函数，标量关于 $x$ 为偶函数；中心最大点唯一，故恰为零。

这也给出闭式峰高。有限热流直接作用于平衡多项式：

$$
\begin{aligned}
P_{\rm bal}(z)&=z(1-cz^2/4)^2,\\
T_hP_{\rm bal}&=z-\frac c2(z^3+6hz)
+\frac{c^2}{16}(z^5+20hz^3+60h^2z),\\
D_{\rm bal}&=1+(1/2-3h)c+(1-20h+60h^2)c^2/16,\\
N_{\rm bal}&=1+(3/2-3h)c+(5-60h+60h^2)c^2/16,\\
S(c,h)&=N_{\rm bal}/D_{\rm bal}.
\end{aligned}
$$

确实，$T_hP_{\rm bal}(i)=iD_{\rm bal}$、$(T_hP_{\rm bal})'(i)=N_{\rm bal}$，且所列时钟区间内 $D_{\rm bal}>0$。精确微分得到

$$
\begin{aligned}
\partial_hS&=\frac{c^2}{D_{\rm bal}^2}
\left[\frac12+\frac{3(1-10h)}4c
+\frac{5(1-12h+60h^2)}{32}c^2\right]>0,\\
S(c,h)&=1+c+(h/2-1/4)c^2
+\frac{1+4h-36h^2}{16}c^3+O(c^4).
\end{aligned}
$$

正性来自 $1-10h>0$ 及 $1-12h+60h^2=60(h-1/10)^2+2/5>0$。因此未知时钟的精确单根上确界是上述分式在原始 $h=H(c)$ 处的值，与先前更广范围的终时钟定理一致。此处的 $c^3$ 系数属于单根峰高，不是新的获取半径系数，也没有求出完整的双根／单根半径曲线。

紧极大者的正、负逆根各重复两次，违反实际源的非原点根单重承诺，故任何实际源都不达到这个上确界。另一方面，对 $0<d<1/10$ 取

$$
\begin{aligned}
v_d&=\frac{(1/2+3d,\ 1/2+d,\ -1/2+d,\ -1/2-5d)}{1+10d},\\
\sum_i(v_d)_i&=0,&p_2(v_d)&=\frac{1+8d+36d^2}{(1+10d)^2}<1.
\end{aligned}
$$

其坐标非零互异，且趋于 $v_0$。漂移为零，严格小于正的 $\alpha$；原始读数模至多 $1+2\sqrt c\le2+c$，剥离读数模至多 $1+c\le2+c$，尾至多 $c<1/4$。这些是满足全部原始预算的实际精确五次源；$x=0$ 处读数连续性证明实际上确界恰为 $S$，尽管没有达到它。归一化的 $y$ 缩放不改变这些检查。

上限 $\kappa<1$ 对这个覆盖全部时钟的结论是锐的。在 $h=0$，令 $w=(1/2,1/2,1/2,-1/2)$，则 $p_2=1,s=1$，且 $P_w(z)=z(1-\epsilon z/2)^3(1+\epsilon z/2)$ 的实际有理读数 $F_w(x)=I_{P_w}(x,0)$ 满足

$$
F_w(0)=\frac{N_{\rm bal}(c,0)}{D_{\rm bal}(c,0)},\qquad
F_w'(0)=\frac{\epsilon^3}{2(1+c/4)^2}>0.
$$

所以某个足够小的正中心给出严格大于平衡峰高的值。$w$ 对 $\kappa\ge1$ 紧可行；即使 $\kappa=1$，略微收缩后再微扰为非零互异坐标，也能使漂移严格、范数小于一，同时由连续性保留严格改进，其余预算仍由上述界保证。故失败不是重根或非严格漂移造成的假象。此例否定把平衡极大者结论一致推广到 $\kappa\ge1$，并引出下面对原始正时钟下第一个过渡的定位；它本身不分类该区间的极大者。

**接近一的漂移上限与第一个精确切换。** 固定 $\kappa<1$ 的结论在 $\kappa\uparrow1$ 时并不一致。要定位过渡，仍用同一实际热读数和原始预算，但在这一段让漂移上限随预算移动。记 $B(c,h)=N_{\rm bal}/D_{\rm bal}$，并令

$$
\begin{aligned}
L&=\sqrt3/4,&\mathcal I&=[L/2,3L/2],&\kappa&=1-\lambda\epsilon,\\
A(h)&=1-10h,&J(h)&=1+4h-20h^2,&R(h)&=J(h)/A(h),\\
L_0(h)&=\frac{\sqrt3}{4}\sqrt{R(h)},\\
d_\kappa&=\sqrt{(4-\kappa^2)/3},&a_\kappa&=(\kappa+d_\kappa)/4,&
b_\kappa&=(3d_\kappa-\kappa)/4,\\
v_\kappa&=(a_\kappa,a_\kappa,a_\kappa,-b_\kappa),&
E_1(c,\kappa,h)&=M(c,v_\kappa,h).
\end{aligned}
$$

向量 $v_\kappa$ 精确满足 $p_2=1,s=\kappa$。存在 $\epsilon_0>0$，使 $0<\epsilon<\epsilon_0$ 时，对所有 $h\in[0,H_*]$、$9/10\le b\le11/10$ 和 $\lambda\in\mathcal I$ 同时成立：真实紧包络为

$$
\begin{aligned}
S(c,\kappa,h)&:=\max_{v\in U}M(c,v,h)=\max\{B(c,h),E_1(c,\kappa,h)\},\\
\lambda_*(\epsilon,h)&=L_0(h)-\frac{19}{32}R(h)\epsilon+O(\epsilon^2),\\
\kappa_*(c,h)&=1-L_0(h)\sqrt c+\frac{19}{32}R(h)c+O(c^{3/2}).
\end{aligned}
$$

其中 $\lambda_*\in\mathcal I$ 是两精确分支唯一相等的位置，并向 $\epsilon=0$ 及所列时钟区间的邻域联合实解析延拓。$\lambda<\lambda_*$ 时，全部紧极大者恰为 $v_\kappa$ 的置换及共同反射；$\lambda>\lambda_*$ 时恰为 $v_0$ 的置换；相等时恰为这两类轨道的并。每个向量都只有一个中心最大点，与所列半径 $b$ 无关；平衡中心为零，共同反射使另一中心变号。余项及其 $h$ 导数一致，但小预算界和余项常数未数值求出。下面补足精确分类与切换的手工证明。

前述解析峰高可以再展开为

$$
M(c,v,h)=1+cp_2+c^2[-A(h)p_4-2hp_2^2]+c^3G_h(v)+O(c^4),
$$

其中 $G_h$ 解析，余项带一致的 $C^2_v$ 及 $C^1_h$ 控制。解析性与偶性保证这些控制，并非从数值采样推得。首先在整个单位球上 $\nabla_v^2M=2cI+O(c^2)$。若紧极大者满足 $p_2<1$，取穿过它的足够短非零零和弦，两个端点仍在单位球内且漂移和完全不变。沿弦的严格凸性使中点小于两端平均值，与极大性矛盾。因此每个极大者都满足 $p_2=1$，即使漂移约束活跃也成立。

在单位球面上，与可行的平衡向量比较给出

$$
p_4-\frac14=\sum_i(v_i^2-1/4)^2=O(c).
$$

确实，峰高之差给出 $A(h)c^2(p_4-1/4)\le Cc^3$，而 $A$ 一致为正。取 $w_i=\operatorname{sgn}(v_i)/2$，分解平方差便得 $\|v-w\|\le2\sqrt{p_4-1/4}=O(\sqrt c)$。所以所有全局极大者都落在等模符号顶点的固定小球面邻域内。全同号顶点的和为 $\pm2$，由 $\kappa=1-\lambda\epsilon$ 一致排除；余下只有平衡及 3:1、1:3 顶点。此步覆盖了所有全局竞争者。

在每个顶点采用切平面坐标

$$
\begin{aligned}
v(z)&=\sqrt{1-\|z\|^2}\,w+z,\qquad z\cdot w=0,\\
\Phi(c,z,h)&=\frac{M(c,v(z),h)-1-c}{c^2},\\
\Phi&=-A(h)p_4(v(z))-2h+cG_h(v(z))+O(c^2),\\
\nabla_z^2\Phi(0,0,h)&=-2A(h)I.
\end{aligned}
$$

商在 $c=0$ 的奇点可去。有限多个坐标邻域及紧时钟区间给出固定凸切平面球，其内 $\Phi$ 的 Hessian 一致负定。平衡顶点沿用上面两对置换及共同反射的精确驻定论证；此处其漂移约束不活跃，故 $v_0$ 是各平衡邻域中的唯一极大点，峰高为 $B$。

在 $w=(1,1,1,-1)/2$ 处，令 $t=(1,1,1,1)-w$、$\delta=1-\kappa=\lambda\epsilon$。有 $t\cdot w=0$、$\|t\|^2=3$，并且

$$
\begin{aligned}
g(z)&:=\sum_i v_i(z)=\sqrt{1-\|z\|^2}+t\cdot z,\\
z_\delta&=-(\delta/3)t+O(\delta^2),&v(z_\delta)&=v_\kappa,\\
\nabla\Phi(c,z_\delta,h)&=\tau(c,\delta,h)\nabla g(z_\delta),&
\tau&=2A(h)\delta/3+O(\delta^2+c)>0.
\end{aligned}
$$

乘子等式是精确的：前三项置换固定 $v_\kappa$，其在切平面内的固定子空间恰为 $t$ 所张直线，因此两个梯度共线；$\nabla g\ne0$。展开 $\nabla\Phi=-2Az+O(\|z\|^2+c)$ 与 $\nabla g=t+O(\|z\|)$ 给出乘子估计。由于 $\lambda$ 有正下界，$O(\epsilon)$ 主项一致支配 $O(\epsilon^2)$ 误差。又 $\tau\to0$，故整个凸坐标球上 $\Phi-\tau g$ 的 Hessian 仍一致负定，在 $z_\delta$ 梯度为零。Taylor 积分余项给出某个 $\eta>0$，使

$$
\Phi(c,z,h)\le\Phi(c,z_\delta,h)+\tau[g(z)-\kappa]-\eta\|z-z_\delta\|^2.
$$

每个可行点都有 $g(z)\le\kappa$，另一侧漂移不等式在此邻域不活跃，故 $v_\kappa$ 是该邻域唯一可行极大点。这没有假设弯曲可行集是凸集。置换及共同反射覆盖全部其余邻域，证明包络确实是所列两个精确分支的最大值。

决定切换只需两个有限热系数。仍记 $w=(1,1,1,-1)/2$，把它的精确热多项式在 $x=2h\epsilon+a\epsilon^3$ 处相除，得到

$$
\begin{aligned}
[\epsilon^6]I_{P_w}(2h\epsilon+a\epsilon^3,h)
&=\frac{1+4h-28h^2}{8}-(a-h^2-1/4)^2,\\
G_h(v_0)&=\frac{1+4h-36h^2}{16},&
G_h(w)-G_h(v_0)&=\frac{J(h)}{16},\\
p_4(v_{1-\delta})&=\frac14+\frac{\delta^2}{3}+\frac{\delta^3}{9}+O(\delta^4),\\
G_h(v_{1-\delta})&=G_h(w)-\frac{3J(h)}8\delta+O(\delta^2).
\end{aligned}
$$

第一行对 $a$ 最大化取 $a=h^2+1/4$；平衡分式给出第二行。为完整复算最后一行，在 $\delta=0$ 微分以下有限多项式及其热读数：

$$
\begin{aligned}
\widetilde P_\delta(z)&=z[1-\epsilon(1/2-\delta/6)z]^3
[1-\epsilon(-1/2-\delta/2)z],\\
x_\delta&=2h(1-\delta)\epsilon+(1+4h^2)(1/4-3\delta/4)\epsilon^3,\\
q_k&=[\epsilon^k](T_h\widetilde P_\delta)(i+x_\delta),&
n_k&=[\epsilon^k](-(T_h\widetilde P_\delta)')(i+x_\delta),\\
q_0&=i,&r_k&=\frac{n_k-\sum_{j=1}^kq_jr_{k-j}}{i}.
\end{aligned}
$$

递推从 $r_0=n_0/i$ 开始。代入前述 $Q_1,\ldots,Q_5$，对递推式逐项微分并取虚部，所得 $\epsilon^0,\epsilon^2,\epsilon^4$ 系数均为零，$\epsilon^6$ 系数为 $-3J(h)/8$。这里 $v_{1-\delta}'|_{\delta=0}=(-1/6,-1/6,-1/6,-1/2)$，故所用多项式具有精确球面分支的同一切向导数。前述中心展开保证真中心与截断中心只差 $O(\epsilon^5)$；驻定与有界二阶导数使峰高误差为 $O(\epsilon^{10})$，所以这确实计算了 $G_h$ 及其分支导数，而不是固定错误中心的读数。所有余项的一致性来自解析 Taylor 界。

沿精确约束分支，链式法则与乘子等式给出 $\partial_\kappa E_1=c^2\tau>0$。因此 $E_1-B$ 随 $\lambda$ 严格递减。其归一化差解析可除为

$$
\begin{aligned}
\mathcal Q(\epsilon,\lambda,h)
&=\frac{E_1(\epsilon^2,1-\lambda\epsilon,h)-B(\epsilon^2,h)}{\epsilon^6}\\
&=\frac J{16}-\frac{A\lambda^2}{3}
+\epsilon\left[-\frac{A\lambda^3}{9}-\frac{3J\lambda}{8}\right]+O(\epsilon^2).
\end{aligned}
$$

低于 $\epsilon^6$ 的各系数恒为零，故 $\epsilon=0$ 奇点联合解析可去。所列时钟区间上 $A,J>0$ 且 $1\le R<1001/1000$，所以 $\mathcal I$ 两端在 $\epsilon=0$ 的符号相反；其中唯一零点为 $L_0(h)$，且 $\mathcal Q_\lambda(0,L_0,h)=-2AL_0/3<0$。解析隐函数定理及紧性给出一致的局部解析根。端点符号与正 $\epsilon$ 时的精确导数 $\mathcal Q_\lambda=-\tau/\epsilon<0$ 排除整个 $\mathcal I$ 中的其他根，也给出两侧及相等时的完整极大者分类。进一步有

$$
\begin{aligned}
\partial_\epsilon\lambda_*(0,h)
&=\frac{-AL_0^3/9-3JL_0/8}{2AL_0/3}
=-\frac{19J}{32A},\\
R'(h)&=\frac{14-40h+200h^2}{A(h)^2}>0,&
14-40h+200h^2&=200(h-1/10)^2+12.
\end{aligned}
$$

这证明所述两个边界系数。$L_0'(h)$ 在紧时钟区间上有正下界，余项的 $C^1_h$ 控制因而保证充分小正 $\epsilon$ 时精确的 $\partial_h\lambda_*>0$，即 $\partial_h\kappa_*<0$。这是真实切换的热单调性。

未知时钟仍精确选择原始 $H(c)$，且可在这个移动漂移窗口内一致证明。范数饱和后 $p_4\ge1/4$，故 $\partial_hM=c^2(10p_4-2)+O(c^3)\ge c^2/4$。对 $h_1<h_2$，取 $h_1$ 的一个极大向量，保持这个可行源不变积分到 $h_2$，再取最大值，便得 $S(c,\kappa,h_2)>S(c,\kappa,h_1)$。没有微分源的极大化选择，也没有借用非一致的固定 $\kappa$ 小预算界。因此未知时钟的精确分支与切换均使用 $h=H(c)$；只在展开边界时可用 $H(c)=H_*+O(c)$，得到

$$
\kappa_*^{\rm terminal}(c)
=1-L_0(H_*)\sqrt c+\frac{19}{32}R(H_*)c+O(c^{3/2}).
$$

在 $h=0$，$R=1$，恢复先前的零时钟第一切换。对每个所列正时钟，$\kappa=1$ 的紧见证还满足 $M(c,w,h)-B(c,h)=c^3J(h)/16+O(c^4)>0$；收缩及泛型微扰保留严格改进，故上限一的障碍也适用于实际源及原始终时钟，但这里不分类 $\kappa\ge1$ 的全部极大者。

窗口内每个紧极大者都有重复非原点逆根，所以实际互异根源都不能取到峰高，包括两分支相等时。反之，先收缩任意紧极大向量，再在范数和严格漂移余量内泛型微扰，得到四个非零互异实逆根；原始模仍至多 $1+2\sqrt c\le2+c$，剥离模至多 $1+c\le2+c$，单根尾至多 $c<1/4$。这些实际精确五次源的热读数由非零分母界连续趋于紧峰高。因此该最大值就是实际源的未取到上确界。这只给出平衡侧的单根包络平台；双根包络仍依赖漂移上限，并未得到正时钟获取半径平台或新的半径系数。前述所有固定漂移结果及下面的双根、端点和半径论证继续按各自范围适用。

**近最优读数与两个源轨道。** 精确极大者分类还留下一个观测问题：标量接近最大值，是否迫使源接近实际获胜轨道？在第一切换窗口内，一致稳定性必须同时保留两个候选轨道及其精确分支间隙。下面仍为手工推导，沿用上述全部预算、$\lambda\in\mathcal I$、$h\in[0,H_*]$ 和中心半径范围；所有小预算界均可统一缩小。令

$$
\begin{aligned}
W_0&=\{\pi v_0:\pi\in\mathfrak S_4\},&
W_1&=\{\sigma\pi v_\kappa:\pi\in\mathfrak S_4,\ \sigma\in\{-1,1\}\},\\
\Delta_0&=S-B,&\Delta_1&=S-E_1,&r&=\|v\|^2.
\end{aligned}
$$

距离均为 $v$ 坐标中的欧氏距离，已对根置换及共同反射取最小值；即实际非原点逆根距离除以 $\sqrt{C_0}$，不是任意多项式系数或根位置距离。存在与所列参数无关的 $a>0$、$C<\infty$，使充分小 $c>0$ 时每个 $v\in U$ 都满足

$$
\begin{aligned}
S-M(c,v,h)&\ge ac(1-r)
+a\min_{j\in\{0,1\}}\{c^2\operatorname{dist}(v,W_j)^2+\Delta_j\},\\
S-M(c,v,h)\le\rho&\ \Longrightarrow\quad
1-r\le C\rho/c,\qquad
\operatorname{dist}(v,W_0\cup W_1)\le C\sqrt\rho/c.
\end{aligned}
$$

所以 $\rho=O(c^3)$ 只迫使范数亏损为 $O(c^2)$、到两个轨道之并的距离为 $O(\sqrt c)$。这些常数及共同预算界是存在性结果，不是某个有限预算的数值证书。

先把前述球面坐标证明加强为带精确间隙的估计。在平衡坐标邻域，精确驻定及一致负定 Hessian 给出第一行；在 3:1 邻域，前述乘子及 Lagrangian 不等式给出第二行：

$$
\begin{aligned}
S-M(c,v(z),h)&\ge\Delta_0+\eta c^2\|z\|^2,\\
S-M(c,v(z),h)&\ge\Delta_1+c^2\tau[\kappa-g(z)]
+\eta c^2\|z-z_\delta\|^2,\\
\tau&=2A(h)\lambda\epsilon/3+O(\epsilon^2)>0.
\end{aligned}
$$

这里在取 Hessian 时 $\tau$ 固定为候选极大点的乘子。共同反射的邻域取 $g=-\sum_i v_i$，于是漂移余量都是 $\kappa-|s|$。有限个固定小坐标球上，坐标及其逆映射一致 Lipschitz，故坐标差与到对应轨道点的欧氏距离一致可比。没有把精确的 $\Delta_j$ 乘上一个损失系数。

这些邻域之外的所有可行球面点也有统一亏损。在固定紧集 $\{u:\|u\|=1,\ |\sum_i u_i|\le1\}$ 中去掉各坐标邻域的内部，$p_4-1/4$ 有正下界：其零点只能是已被覆盖的等模符号顶点，全同号顶点的和为 $\pm2$，不在该紧集内。因此比较可行的 $v_0$，对某个 $\gamma>0$ 有

$$
S-M(c,u,h)\ge B-M(c,u,h)
=A(h)c^2[p_4(u)-1/4]+O(c^3)\ge\gamma c^2.
$$

在球面上轨道距离至多二，且前述 $\mathcal Q$ 展开给出 $|E_1-B|=O(c^3)$。因此减小一个固定正系数，就可把局部估计与外部亏损合成为所述球面稳定性界。

还须覆盖整个球，不能径向放大一个活跃漂移源。对 $r\ge1/2$，记 $e=(1,1,1,1)$、$q=v-(s/4)e$，采用保持和的路径

$$
\begin{aligned}
v_R&=(s/4)e+\sqrt{\frac{R-s^2/4}{r-s^2/4}}\,q,
\qquad r\le R\le1,&u&=v_1,\\
\sum_i(v_R)_i&=s,&\|v_R\|^2&=R,&
\left\|\frac{dv_R}{dR}\right\|&\le1.
\end{aligned}
$$

因 $|s|\le\kappa<1$，分母 $r-s^2/4\ge1/4$，整条路径保持漂移可行。由 $C^1_v$ 峰高展开，$\nabla_vM=2cv+O(c^2)$；又 $v_R\cdot dv_R/dR=1/2$，故

$$
\begin{aligned}
\frac d{dR}M(c,v_R,h)&=c+O(c^2)\ge c/2,\\
M(c,u,h)-M(c,v,h)&\ge(c/2)(1-r),\\
\|u-v\|&=\sqrt{1-s^2/4}-\sqrt{r-s^2/4}\le2(1-r).
\end{aligned}
$$

若 $u$ 落在第 $j$ 类坐标邻域，局部精确间隙与该路径给出某个一致的 $\eta_0>0$，使

$$
\begin{aligned}
S-M(c,v,h)&\ge(c/2)(1-r)+\Delta_j
+\eta_0c^2\operatorname{dist}(u,W_j)^2,\\
\operatorname{dist}(v,W_j)^2
&\le2\operatorname{dist}(u,W_j)^2+8(1-r)^2.
\end{aligned}
$$

第 1 类还保留非负项 $c^2\tau(\kappa-|s|)$，因为路径保持 $s$。取 $2a\le\eta_0$、$a\le1$ 及 $ac+8ac^2\le c/2$，便得到整个球所需的不等式。若 $u$ 在邻域之外，改用 $\gamma c^2$、上述径向亏损、距离至多二及 $\Delta_j=O(c^3)$，再缩小 $a$ 即可。最后，若 $r<1/2$，一致展开给出 $M\le1+c/2+O(c^2)$，而 $B\ge1+c+O(c^2)$，所以 $S-M\ge c/4$；再统一缩小 $a$，此时右端至多 $ac+a(4c^2+O(c^3))$，也被控制。零向量、活跃漂移和所有非物理紧化点均已覆盖。舍去非负项就得到近最优源的两条结论。

**精确间隙决定可识别的分支。** 解析展开与 $\mathcal I$ 的正下端点保证整个窗口内 $0<m\le-\mathcal Q_\lambda\le M_0<\infty$。从真实解析根 $\lambda_*$ 积分，而非从其截断展开积分，得到

$$
mc^3|\lambda-\lambda_*|\le|E_1-B|
\le M_0c^3|\lambda-\lambda_*|.
$$

严格非平局时，若 $\rho<\min\{c/4,\gamma c^2,\Delta_{\rm loser}\}$ 且 $S-M\le\rho$，低范数估计先保证 $r\ge1/2$。其保持和的球面抬升 $u$ 不能落在邻域外，也不能落在落败分支的邻域：后者的局部估计会给出 $S-M\ge\Delta_{\rm loser}>\rho$。因此它落在获胜邻域，并有 $\operatorname{dist}(v,W_{\rm winner})\le C\sqrt\rho/c$。此处排除的是球面抬升所属的邻域，使用精确局部间隙，而非粗化全局界中的 $a\Delta_j$。若一个实际读数本身已在 $S$ 的 $\rho$ 内，$M$ 至少等于该读数，也适用此充分条件；这不是从任意不完整数据识别源的定理。在第 1 类邻域，保留乘子项还给出

$$
S-M\ge\Delta_1+(c/2)(1-r)+c^2\tau(\kappa-|s|)
+\eta_0c^2\operatorname{dist}(u,W_1)^2,
\qquad \kappa-|s|\le C\rho/c^{5/2}.
$$

后一结论针对该邻域的近最优源。活跃约束的向内损失是线性的，不能一律换成二次漂移惩罚；分支选择的标量尺度则为 $c^3|\lambda-\lambda_*|$。

两个单位范数轨道之间的距离可以精确算出。最大内积把两个正 $a_\kappa$ 配给平衡向量的 $+1/2$，余下一个 $a_\kappa$ 及 $-b_\kappa$ 配给 $-1/2$，得到 $(a_\kappa+b_\kappa)/2=d_\kappa/2$；共同反射不改变最优值。于是

$$
\operatorname{dist}(W_0,W_1)
=\sqrt{2-d_\kappa}
=\sqrt{2-\sqrt{(4-\kappa^2)/3}}\longrightarrow1.
$$

固定 $h$ 及极限切换任一严格侧的 $\lambda$，选择错误的精确分支向量。其到获胜轨道的距离趋于一，标量亏损却只有 $\Theta(c^3)$。因此不存在与 $c$ 无关的 $a_0>0$，使所有可行源一致满足 $S-M\ge a_0c^2\operatorname{dist}(v,W_{\rm winner})^2$，即使每个正预算都只有一个获胜轨道。在精确平局处，极大者本来就是两个轨道之并。

对固定充分小 $c,h$，把包络看作漂移上限 $\kappa$ 的函数，在 $\kappa_*$ 左侧为常数分支 $B$，右侧为 $E_1$。它连续，但链式法则及精确乘子等式给出单侧导数

$$
\begin{aligned}
S_\kappa(\kappa_* -)&=0,&
S_\kappa(\kappa_* +)&=c^2\tau_*>0,\\
c^2\tau_*&=c^{5/2}\left[\frac{\sqrt{A(h)J(h)}}{2\sqrt3}
+O(\sqrt c)\right],\\
\frac{S-B}{c^3}&=\max\{0,\mathcal Q(\epsilon,\lambda,h)\}
\longrightarrow\max\{0,J/16-A\lambda^2/3\}.
\end{aligned}
$$

最后一行在所列紧窗口上一致。前面的轨道间距说明，即使把置换和共同反射视为同一个源，精确紧极大者也不能跨越切换连续选择。归一化逆根几何发生有限跃迁，包络斜率的跳跃却趋于零；这不声称未归一化多项式度量中的跳跃。

**损失尺度的尖锐性与实际源。** 在平衡获胜侧，分别取 $v_t=\sqrt{1-t}\,v_0$（$t>0$）和 $u_t=\cos t\,v_0+\sin t\,(1,-1,0,0)/\sqrt2$。前者的峰高精确为 $B(c(1-t),h)$，后者保持单位范数与零和。由 $B_c=1+O(c)$、精确平衡驻定、$p_4$ 的球面 Hessian 为 $2I$ 及一致 $C^2$ 余项，得到

$$
\begin{aligned}
S-M(c,v_t,h)&=ct[1+O(c)],\\
S-M(c,u_t,h)&=A(h)c^2t^2+O(c^2|t|^3+c^3t^2),\\
E_1(c,\kappa,h)-E_1(c,\kappa-\xi,h)
&=c^2\tau\xi+O(c^2\xi^2),\qquad \xi\downarrow0.
\end{aligned}
$$

第三行在第 1 类获胜侧取固定 $c,h$；球面上 $cr$ 不变，解析分支和峰高展开使其二阶导数为 $O(c^2)$，而 $\tau=\Theta(\sqrt c)$。三行分别证明径向 $c$、切向 $c^2$ 和向内漂移 $c^{5/2}$ 线性损失尺度不可改进。

这些紧见证均可转成实际源：先乘 $1-\eta$，再加范数小于 $\eta/100$ 的泛型零和向量。取足够小扰动便得到范数和严格漂移余量、四个互异非零实逆根及单根原点，仍为精确五次；原始读数、剥离读数和单根尾继续分别满足 $1+2\sqrt c\le2+c$、$1+c\le2+c$ 和 $c<1/4$。非零热分母界保证峰高与其局部中心连续。对每组固定参数把 $\eta$ 取得足够小，错误分支反例及尖锐性尺度因此也存在于实际互异根源；原始实验没有规定根分离的正下界。精确紧极大者的重复坐标仍排除实际取到峰高，不声称存在实际精确极大者的连续族。

独立未知时钟时，在原始终时钟 $H(c)$ 应用这些稳定性界，不能把它换成 $H_*$。对任何 $r\ge1/2$ 的固定源，前述解析展开在整个时钟区间给出 $\partial_hM\ge c^2r^2/2-O(c^3)>0$，所以该源最大化时钟也选择 $H(c)$；低范数源由一致的 $c/4$ 亏损排除。因此对独立优化时钟的近最优源仍有相同结论。以上只处理有限五次单根包络的源稳定性，不产生新的双根／单根半径系数、算术正性证明或实际 $\Xi$ 零点单重性。下面回到完整两类实验的端点与半径。

**四个空间探针辨认源轨道。** 峰高在切换处完全相同，源几何却仍可由空间读数区分。以下给出同一单根实验的完整手工推导，不是 Lean 验证。沿用上述 $U$、$\lambda\in\mathcal I$、$h\in[0,H_*]$ 和 $9/10\le b\le11/10$；物理时钟仍只到 $H(c)$。写 $I_v(x,h)=I_{P_1}(x,h)$、$X=x_*(\epsilon,v,h)$、$p_j=\sum_i v_i^j$。在近似中心 $\zeta=X+e$ 两侧取四个读数，定义

$$
\begin{aligned}
D_d(\zeta)&=I_v(\zeta+d,h)-I_v(\zeta-d,h),\\
\mathcal Z_v(\zeta,h)&=\frac{25}{32}D_{1/2}(\zeta)
-\frac{289}{256}D_{1/4}(\zeta),\\
\mathcal K&=\frac{111}{256},&\mathcal B&=-\frac{5064}{7225}.
\end{aligned}
$$

存在共同的 $e_0,\epsilon_0>0$ 和 $C<\infty$，使对整个四维单位球、上述时钟及 $0<\epsilon<\epsilon_0$、$|e|\le e_0$ 一致成立

$$
\begin{aligned}
\left|\mathcal Z_v(X+e,h)-\mathcal K\epsilon^3p_3\right|
&\le C\left(\epsilon^5+\epsilon^4|e|+|e|^3\right),\\
|\mathcal Z_{\rm obs}-\mathcal Z_v|&\le\frac{489}{128}\eta.
\end{aligned}
$$

第二行假设每个标量读数分别受到绝对值至多 $\eta$ 的确定性加性误差，不要求概率独立性。四个权重的绝对值之和恰为 $2(25/32+289/256)=489/128$，故三角不等式给出该行。可取 $e_0\le1/16$ 并缩小 $\epsilon_0$，使四个探针均在原中心区间内；没有改变高度或延长时钟。所有常数与小预算界均为存在性结论，不是经数值认证的有限工作点。

**分离局部热零点并抵消中心误差。** 记 $e_j$ 为四个坐标的初等对称式，特别地 $e_1=s$。有限热多项式精确为

$$
\begin{aligned}
T_hP_1(z)&=z-\epsilon s(z^2+2h)+\epsilon^2e_2(z^3+6hz)\\
&\quad-\epsilon^3e_3(z^4+12hz^2+12h^2)
+\epsilon^4e_4(z^5+20hz^3+60h^2z).
\end{aligned}
$$

在 $\epsilon=0$，原点根的导数为一。实解析隐函数定理与参数紧性给出零附近唯一的实单根 $R$，并给出共同解析邻域。反射使 $R$ 关于 $\epsilon$ 为奇函数。代入 $R=a\epsilon+d\epsilon^3+O(\epsilon^5)$，逐项得到 $a=2hs$ 和 $d=4h^2(s^3-3se_2+3e_3)=4h^2p_3$。因而

$$
\begin{aligned}
R&=2hs\epsilon+4h^2p_3\epsilon^3+O(\epsilon^5),\\
T_hP_1(z)&=(z-R)V(z),&V(z)&=\sum_{j=0}^4 b_jz^j,\\
b_0&=1+O(\epsilon^2),&
b_j&=(-\epsilon)^je_j+O(\epsilon^{j+2}),\quad 1\le j\le4.
\end{aligned}
$$

最后一行可由高次到低次的综合除法直接核对：$b_j=[z^{j+1}]T_hP_1+Rb_{j+1}$，取 $b_5=0$。热修正比首项至少多两个 $\epsilon$ 次幂，$R=O(\epsilon)$ 保持该估计；反射还给出 $b_j$ 的奇偶性为 $j$。这些都是有限多项式恒等式，不假设正热流后所有根仍为实数。只需局部根 $R$ 为实。

在一个稍大于 $|z|\le2$ 的固定圆盘上，$V$ 一致接近一。展开解析商得到实系数 $\ell_j$，使

$$
\begin{aligned}
-V'/V&=\ell_0+\ell_1z+\ell_2z^2+\ell_3z^3
+O_{C^2}(\epsilon^5),\\
\ell_j&=\epsilon^{j+1}p_{j+1}+O(\epsilon^{j+3}),\qquad 0\le j\le3,\\
I_v(x,h)&=f(x-R)+\ell_1+2\ell_2x+\ell_3(3x^2-1)
+O_{C^2}(\epsilon^5),\\
f(t)&=\frac1{1+t^2}.
\end{aligned}
$$

这里 $O_{C^2}$ 同时控制读数及两次 $x$ 导数。具体地，商中 $z^j$ 的系数没有低于 $\epsilon^{j+1}$ 的项，奇偶性为 $j+1$，首项由牛顿恒等式给出；$j\ge4$ 的项至少从 $\epsilon^5$ 开始。稍大圆盘上的一致解析界控制余项及所需导数，故不是仅逐点的级数运算。虚部消去实常数 $\ell_0$。由已知 $X=O(\epsilon)$ 及峰值驻定性，

$$
\begin{aligned}
0&=f'(X-R)+2\ell_2+6\ell_3X+O(\epsilon^5),\\
X-R&=\epsilon^3p_3+O(\epsilon^5),\\
X&=2hs\epsilon+(1+4h^2)p_3\epsilon^3+O(\epsilon^5).
\end{aligned}
$$

先由第一行与 $f'(t)=-2t+O(t^3)$ 得到 $X-R=O(\epsilon^3)$，再代回便得第二行。令 $t=\zeta-R$。局部极点的对称差满足精确恒等式

$$
\begin{aligned}
\frac{(1+d^2)^2}{4d}\,[f(t+d)-f(t-d)]
&=\frac{-t}{1+\beta_dt^2+\gamma_dt^4},\\
\beta_d&=\frac{2(1-d^2)}{(1+d^2)^2},&
\gamma_d&=\frac1{(1+d^2)^2}.
\end{aligned}
$$

取 $d=1/2,1/4$ 并相减，两权重分别为 $25/32,289/256$，恰好抵消 $-t$ 项；局部极点剩下 $\mathcal B t^3+O(t^5)$，其中 $\mathcal B=\beta_{1/2}-\beta_{1/4}=24/25-480/289$。远端常数 $\ell_1$ 也消去，线性项贡献 $\mathcal K\ell_2$，二次项贡献 $3\mathcal K\ell_3\zeta$，因为 $(1+(1/2)^2)^2-(1+(1/4)^2)^2=\mathcal K$。结合 $t=e+O(\epsilon^3)$ 与 $\zeta=O(\epsilon)+e$，

$$
\mathcal Z_v=\mathcal B t^3+O(t^5)
+\mathcal K\ell_2+3\mathcal K\ell_3\zeta+O(\epsilon^5)
=\mathcal K\epsilon^3p_3
+O(\epsilon^5+\epsilon^4|e|+|e|^3).
$$

这就证明所述一致误差界，包含重复或零紧化坐标与 $v=0$；全程没有对所选源极大者求导。

**从近最优性到轨道标签。** 在 $W_0$ 上 $p_3=0$；在 $W_1$ 上 $p_3=\pm(1/4+O(\epsilon))$。后一式也可由 $p_3(v_{1-\delta})=1/4-3\delta/4+O(\delta^2)$ 直接得到。单位球上 $\|\nabla p_3\|\le3$，故 $p_3$ 为 $3$-Lipschitz。若 $S-M(c,v,h)\le\rho$，前述稳定性给出到 $W_0\cup W_1$ 的距离至多 $C\sqrt\rho/c$；当 $\rho=o(c^2)$ 时，源因两轨道的正分离而接近恰好一种轨道类型。对相应标签，有

$$
\begin{aligned}
\frac{\mathcal Z_{\rm obs}}{\mathcal Kc^{3/2}}
&=\begin{cases}
O(\sqrt\rho/c+c+E),&\text{near }W_0,\\
\pm1/4+O(\sqrt c+\sqrt\rho/c+c+E),&\text{near }W_1,
\end{cases}\\
E&=\frac{c^2|e|+|e|^3+\eta}{c^{3/2}}.
\end{aligned}
$$

因此沿任何满足下列条件的族，充分小的 $c$ 时，以 $|\mathcal Z_{\rm obs}|=\mathcal Kc^{3/2}/8$ 为分界就能识别轨道类型：

$$
\rho=o(c^2),\qquad e=o(\sqrt c),\qquad\eta=o(c^{3/2}).
$$

等价地，三个归一化误差上界的充分小固定正常数也足够，只须进一步缩小共同预算界；这里不计算这些常数。在自然峰高损失尺度 $\rho=O(c^3)$，源距离项为 $O(\sqrt c)$。实际源须有 $\rho>0$，紧化源允许 $\rho=0$。此处识别的是产生读数的几何邻域，不保证它是全局胜出分支：精确分支间隙小于容差时，两类源都可近最优；在精确切换处两峰完全相等，空间对比仍区分其几何。反射改变对比的符号，绝对值判据尊重共同反射商；置换不改变读数。

输入条件仍包括近似中心到该源真实峰位的误差界。这四个读数尚未被证明能自行获取峰位；这里也没有单根与双根的四采样分类定理。

**指定观测实验的尖锐边界。** 对平衡紧化源，对称性给出 $X=R=p_3=0$。在 $e=\tau\epsilon$，上述展开对有界 $\tau$ 和允许时钟一致地给出

$$
\begin{aligned}
\frac{\mathcal Z_{v_0}(\tau\epsilon,h)}{\epsilon^3}
&\longrightarrow\mathcal B\tau^3,&
\frac{\mathcal Z_{v_\kappa}(X,h)}{\epsilon^3}
&\longrightarrow\mathcal K/4,\\
\tau_0&=-\left(\frac{\mathcal K}{4|\mathcal B|}\right)^{1/3}.
\end{aligned}
$$

在精确切换 $\lambda_*(\epsilon,h)$，把两对比之差除以 $\epsilon^3$；低阶系数恒为零，故该商解析延拓至 $\epsilon=0$。在 $\tau=\tau_0$，其 $\tau$ 导数为 $3\mathcal B\tau_0^2\ne0$。隐函数定理遂给出 $e=\epsilon[\tau_0+O(\epsilon)]$，使偏心平衡源与居中三比一源的对比精确相同，且两组探针都留在原区间。因此对这个固定标量对比，任意的 $O(\sqrt c)$ 中心误差不能保证归一化矩误差一致趋零；充分小的固定倍数仍可满足前述判别界。

这不是所有使用四个单独读数的估计法的不可能性定理：未消去的共同奇分量可能携带中心信息。对一个未加权的对称探针对，局部极点项为 $-4de/(1+d^2)^2+O(e^3)$；只用该差分离 $\epsilon^3$ 矩信号，就须有 $e=o(\epsilon^3)$。四探针抵消把这一要求放宽到 $e=o(\epsilon)$，其尖锐性仅指上述固定对比的误差传播幂次。

另一个边界针对分别有界的加性噪声。把中心坐标视为不报告的干扰参数，只观察真实居中的四维记录。令 $\mathcal U=\{-1/2,-1/4,1/4,1/2\}$，则

$$
\begin{aligned}
\mathcal R_v&=(I_v(X+u,h))_{u\in\mathcal U},\\
I_v(X+u,h)&=f(u)+\epsilon^2p_2
+\epsilon^3p_3[2u+f'(u)]+O(\epsilon^4),\\
\frac{\|\mathcal R_{v_\kappa}-\mathcal R_{v_0}\|_\infty}{\epsilon^3}
&\longrightarrow\frac9{100}.
\end{aligned}
$$

第二行由 $X-R=\epsilon^3p_3+O(\epsilon^5)$ 代入读数展开得到。两紧化分支都有 $p_2=1$，而三阶矩之差趋于 $1/4$；在该探针组上，$|2u+f'(u)|=|2u[1-(1+u^2)^{-2}]|$ 的最大值为 $9/25$，取在 $|u|=1/2$。故最后一行在精确切换处乃至整个移动窗口成立。两记录的中点距每个记录均为其间距的一半；分别有界的噪声盒在 $(9/200+o(1))c^{3/2}$ 时相交。结合上面的充分小噪声判别，$c^{3/2}$ 幂次对这四个真实居中且不报告中心位置的读数是尖锐的。没有断言 $9/200$ 是对比或更大观测实验的最优常数；若同时报告 $X$，这个下界便不能直接用于增广数据。

最后将上述见证转为实际源。把各紧化分支乘以 $1-\delta$，再加范数小于 $\delta/100$ 的一般零和扰动，使四个逆根非零互异，并保持严格漂移与范数余量。原始读数、剥离读数及尾仍分别至多 $1+2\sqrt c\le2+c$、$1+c\le2+c$ 和 $c<1/4$。解析界给出 $\nabla_vM=O(c)$；取 $\delta=o(c^2)$，峰高损失便是 $o(c^3)$。分母非零及峰位连续性把对比、居中记录和噪声重叠的渐近式传给这些精确五次源。精确对比碰撞处非零的 $\tau$ 导数在充分小源扰动后仍非零，重调 $e$ 即保留精确碰撞。重复坐标仍使紧化极大值不能由实际源取到。

**原零点坐标已知时的一次读数。** 上述噪声下界依赖中心位置未报告这一条件。若制备时的单根原点坐标已知，并给定同一个允许时钟 $0\le h\le H(c)$，热引起的位移便成为可用信号。仍在第一切换窗口及相同紧化单根源类中，假设 $S-M(c,v,h)\le\rho$。这是假定源近最优，并非用以下读数认证近最优；所有常数与小预算门槛仍为存在性、未求值的手工推导结果。

只在原坐标 $x=1/2$ 读取一次，减去由已知参数计算的平衡参考值。为避免与平衡峰高 $B$ 混淆，记该参考为 $J_0$：

$$
\begin{aligned}
J_0(c,h)&=I_{v_0}(1/2,h),&Y_v&=I_v(1/2,h)-J_0(c,h),\\
w(c,h)&=\sqrt c\left(\frac{32}{25}h+\frac c4\right)>0,\\
A_0&=1-3ch+\frac{15}{4}c^2h^2,&A_2&=-\frac c2+\frac54c^2h,&A_4&=\frac{c^2}{16},\\
J_0(c,h)&=\operatorname{Im}\left[-\frac{A_0+3A_2z^2+5A_4z^4}
{z(A_0+A_2z^2+A_4z^4)}\right],\qquad z=1/2+i.
\end{aligned}
$$

该公式来自 $T_hP_{v_0}(z)=z(A_0+A_2z^2+A_4z^4)$，分母由前述界保证非零。它不需要再测一个参考源，也不使用未知源的峰位。令 $\eta$ 为 $Y_v$ 的总确定性加性误差界；参考值的数值计算误差也必须计入其中，不作概率假设。

复用局部热根消去式即可证明一致单读数展开。因为 $f'(1/2)=-16/25$、$\ell_1=cr+O(c^2)$、$\ell_2=\epsilon^3p_3+O(\epsilon^5)$ 和 $\ell_3=O(c^2)$，在整个单位球及允许时钟上有

$$
\begin{aligned}
I_v(1/2,h)&=f(1/2)+cr
+\epsilon\left(\frac{32}{25}hs+cp_3\right)+O(c(h+c)),\\
Y_v&=c(r-1)+\epsilon\left(\frac{32}{25}hs+cp_3\right)
+O(c(h+c)).
\end{aligned}
$$

具体地，$f(1/2-R)=f(1/2)-Rf'(1/2)+O(R^2)$；根展开中的修正为 $O(h^2\epsilon^3+\epsilon^5)$，且 $R^2=O(h^2c+\epsilon^{10})$。利用 $h^2\le H_*h$，这些误差及远端余项都被 $O(c(h+c))$ 包住；对平衡参考作同一展开即得第二行。因此即使 $h/c$ 趋零、有限值或无穷，也没有丢失相对精度。

设 $d_\rho=C\sqrt\rho/c$。前述稳定性同时给出到 $W_0\cup W_1$ 的距离至多 $d_\rho$ 及 $1-r\le C\rho/c$。后者不可省略：只知道轨道距离趋零，不能在零时钟的较小信号尺度上控制 $c(r-1)$。当 $0\le\rho\le c^2$ 时，由 $w\ge c^{3/2}/4$ 得

$$
\frac{|c(r-1)|}{w}\le C\frac\rho w\le C\sqrt c,
\qquad \frac{c(h+c)}w\le C\sqrt c.
$$

单位球上的 $s$ 与 $p_3$ 分别为 $2$ 与 $3$ Lipschitz。在 $W_0$ 上两者为零；正和的 $v_\kappa$ 满足 $s=\kappa=1+O(\epsilon)$、$p_3=1/4+O(\epsilon)$，反射时两者变号。因此，对足够小的 $c$ 一致有

$$
\begin{aligned}
\frac{|Y_v|}w&\le C_1(d_\rho+\sqrt c),&&\text{near }W_0,\\
\left|\frac{|Y_v|}w-1\right|&\le C_1(d_\rho+\sqrt c),&&\text{near }W_1.
\end{aligned}
$$

这里分别指到相应轨道的距离至多 $d_\rho$。当 $\rho=o(c^2)$ 时两轨道一致分离，源归属于唯一的近邻类型。以上两界和三角不等式表明，沿每个满足下式的参数族，阈值 $|Y_{\rm obs}|=w/2$ 最终正确区分平衡与 3:1／反射类型：

$$
\rho=o(c^2),\qquad \limsup\frac\eta w<\frac12.
$$

低于阈值判为平衡型，其余判为 3:1 型；严格上极限给阈值两侧留下固定正余量。这里识别的是产生数据的几何类型；若精确分支间隙低于 $\rho$，两类都可能近最优，故没有因此识别全局胜出分支。

**这一观测模型的尖锐噪声边界。** 在精确切换处，两紧化分支都是极大点。上面的单读数展开给 $Y_{v_\kappa}=w+O(\epsilon w)$、$Y_{v_0}=0$。两实数记录的闭噪声区间恰在半径达到其间距一半时相交：必要性由三角不等式，充分性取中点。因此本实验的首阶不可辨边界为 $w[1+O(\sqrt c)]/2$，与上述规则的常数匹配。等号是边界，不包含在严格充分条件中。相同已知参数在切换处同时容许两种类型，零次未知源读数不能区分它们。

增加另一个原坐标 $x=-1/2$ 不改善这个首阶常数。保留两个独立记录时，偶的远端项在两单位范数分支间仅差 $O(c^2)$；局部极点的一阶位移和 $2\ell_2x$ 在相反坐标变号。故

$$
\begin{aligned}
\mathcal R_v^{\rm orig}&=(I_v(-1/2,h),I_v(1/2,h)),\\
\mathcal R_{v_\kappa}^{\rm orig}-\mathcal R_{v_0}^{\rm orig}
&=(-w,+w)+O(\sqrt c\,w).
\end{aligned}
$$

余项仍为 $O(c(h+c))$，所以该结论对趋零时钟也一致。两维无穷范数噪声盒同样在间距一半相交，逐坐标中点即可给出重叠记录。中点是可能的噪声数据，不是一个新物理源；没有断言对其他探针位置、附加坐标或任意源类最优。

沿用严格物理源的稠密逼近：把两紧化分支各乘以 $1-\tau$，再加范数小于 $\tau/100$ 的一般零和扰动。取 $\tau=o(c^2)$，四个逆根非零互异，原点坐标保持不变，漂移与范数均有严格余量。原始、剥离读数及尾预算仍分别为 $1+2\sqrt c\le2+c$、$1+c\le2+c$ 和 $c<1/4$。由 $\nabla_vM=O(c)$，切换处峰损失为 $o(c^3)$；读数的统一解析界及 $w\ge c^{3/2}/4$ 使记录改变量为 $o(w)$。因此噪声边界也由满足 $\rho=o(c^2)$ 的实际五次源逼近，不断言物理极大值取到。

噪声边界随时钟发生交叉：

$$
\begin{aligned}
h=0:&\quad w/2=c^{3/2}/8,\\
h=ac:&\quad w/2=c^{3/2}(16a/25+1/8),\\
h/c\to\infty:&\quad w/2\sim(16/25)h\sqrt c,\\
h=H(c):&\quad w/2\sim\sqrt c/51200.
\end{aligned}
$$

其中第二行取固定 $a\ge0$，第三行取允许的时钟族；末行只用 $H(c)\to H_*$ 展开，没有替换物理实验中的原时钟。固定正热时钟使一阶逆根矩通过位移显露；零时钟只剩三阶矩的不对称。

原点配准本身有代价。对未校正的小位置偏差 $e$，一致可微性给 $|I_v(1/2+e,h)-I_v(1/2,h)|\le C_2|e|$。故本规则在 $e=o(w)$ 且总误差仍满足上述严格余量时保持有效；$f'(1/2)=-16/25$ 表明线性敏感性确实存在。这是该规则的误差传播界，不是所有估计器的下界。物理偏差为 $ye$。给定的 $c,h$ 若有误差，还会影响参考值和阈值，本推导没有估计这些误差。未报告时钟时，不能假装已经取得 $J_0$ 和 $w$；独立优化的固定近最优源仍选原来的 $H(c)$，但任意近最优联合观测未必精确在末时钟。源各自未知的平移会移除这里使用的原点信息，所以不能把居中四读数的噪声下界直接移给这一次配准读数。

以上四探针估计包含 $h=0$，并对整个允许时钟一致；独立优化时钟时仍精确用原来的 $h=H(c)$。任何单次允许时钟观测也适用同一主项，未把不同源时钟当成相等。物理坐标中高度为 $y$，横向偏移为 $\pm y/4,\pm y/2$，中心误差为 $ye$；源距离仍用预算归一化的逆根度量。该有限单根源的几何判别既不给出无次数限制的结论，也不证明实际 $\Xi$ 零点单重性、独立算术 RH 路线或一般 Hecke、Dedekind、Artin GRH。下面回到原来的单根与双根端点及半径问题。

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

第一式中各函数的 $b$ 导数一致为负且远离零；使用较小端点的极小向量并积分，便知 $D_c$ 局部严格递减，故 $D_c-S_c$ 也如此。中心半径零处间隙为正，而 $b=1$ 处为负，因为 $H(c)\to H_*>0$、$j_2(1,H(c))<1$ 且 $S_c(1)\ge1$。一致基线估计把所有零点局限在 $b_0(H(c))$ 的小邻域，故连续性与严格递减给出唯一零点。全局单调性使更小半径的间隙为正、更大的为负。固定终时钟时的双根包络同样是 $D_c$，而此邻域内 $S_f=S_u$；两个精确间隙相同，唯一零点遂满足 $\beta_f=\beta_u$。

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

在 $b=\beta_{\rm heat}$，令 $\Theta=S_c(b)=D_c(b)$。每个实际单根标量至多为 $\Theta$，每个实际双根标量严格大于 $\Theta$，所以把不高于 $\Theta$ 的报告判为单根即可精确分类；不必判定单根上确界是否达到。两类的稠密逼近仍使每个正一致误差额度失败，未声称正裕量或阈值的闭式算法。已知固定终时钟情形共用此包络及临界半径，故同一端点证明适用。极小点选择只对充分小预算成立，不断言全部 $c<1/4$ 都适用；也不对时钟上限趋零一致，因为零时刻 $\ell=0$。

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

原始时钟本身满足 $H(c)=H_*(1-c+O(c^2))$，故 $b_0(H(c))=b_*+(H_*/b_*)c+O(c^2)$。展开 $b_{\rm app}$ 即得所述常系数式；若冻结时钟为 $H_*$，便会漏掉 $H_*/b_*$。仅由时钟集合包含关系及 $0\le S_u-S_f\le Cc^2$，相同严格递减界就给出 $0\le\beta_f-\beta_u\le Cc^2/\gamma$，比相减两个 $O(c^{3/2})$ 展开更强。这里已有更精确的终时钟选择：$S_u=S_f$，所以间隙和半径精确相同，原来的非负 $O_\kappa(c^2)$ 半径差恒为零。

常数 $M_\kappa,c_\kappa$ 及新余项界只证存在，未数值求出；单根包络的余项为 $O(c^3)$，未据此求出新的 $c^{3/2}$ 阶半径系数或完整正时刻极小极大曲线。单根终时钟论证一致延伸至 $h=0$，但双根极小点选择仍以 $H\sqrt c$ 压过 $O(c)$ 为前提，故时钟上限趋零时不一致；先作小预算展开再令 $H\to0$ 得到的形式 $c$ 阶系数 $-1+\sigma^2/3$，不必等于真正零时刻系数，也不是 $\sqrt c$ 与 $H$ 可比时的交叉公式。这里保留全部先前显式零时刻估计；标量碰撞不推出完整复读数相等、实际 $\Xi$ 单纯性或其他算术推广。原页的[两组正时刻工作点](appendix-m-remote-noise-boundary.md#sec-appm-local-quadrature-wider-window)仍给出显式噪声常数。
