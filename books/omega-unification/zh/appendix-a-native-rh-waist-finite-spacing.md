# 赤道弧长的有限间距临界比

最小门间距固定时，一个切线条件决定原有门数与角长边界何时能够达到。在闭预算中，若一列可行门律在支撑点 $b<a$ 处逼近平稳下界，则正增益率趋于 $\rho_b>0$。正增益集中在门字为 $B_2 R B_1$、两段归一化间距均趋于一的三门组上。首末增量的内积为负，故当首末重叠长度为正时，端点亏损低于仿射预测值。由此得到适用于任意平稳门律的逆向界。两周期构造可达到这些支撑点。当 $b=a$ 时，增益的极限为零，单门律即可逼近该支撑端点，无需三门组的贡献。结合两个观测滞后可得刚越过临界比时的完整边界，以及最小角长率的二次增量。 [短视窗预算](appendix-a-native-rh-waist-length-optimum.md#sec-waist-finite-tolerance-budget)

## 临界比与仍可达到的支撑点 {#sec-waist-finite-spacing-threshold}

**ARGUED.** 沿用短视窗预算中的有符号赤道平稳模型。原生门的步角严格为锐角且每步均改变状态，视窗为 $H$，容差为 $\delta=m(a\tau)$，最小间距为 $\tau$。初始方向可以是实方向或满足守卫的偶范数整数方向。记角长率为 $L$，门数率为 $n$，目标核的归一化亏损为 $u$。视窗内的实际弧长为 $H\rho_0L$。设
$$
P=\pi/2,\quad T=(\sqrt5-1)/2,\quad Q=\frac{6T}{6T-1},\quad k=\frac{3+T}{2T},
\qquad m(x)=u(x)-xu'(x),\qquad \rho_b=\frac{\delta-m(b\tau)}{\tau}.
$$
当 $s\ge b$ 时，切线超额除以 $\tau$ 为
$$
I_\tau(b,s)=\int_b^s \frac{(s-y)m'(\tau y)}{y}\,dy.
$$
在构造中将该表达式于 $s<b$ 延拓为零。冻结核给出 $m'(x)=xD_2(x)/\mathsf M$，其中 $\mathsf M$ 是核的质量。由二阶导数的显式公式和核的连续性，$D_2$ 在 $0<x<\log2$ 上连续，且 $m'(x)\to\kappa=1/(2\mathsf M)>0$。 [冻结核的导数](https://github.com/the-omega-institute/trureturing/blob/b0a096f62db56e6c6723ee6f539660f1aaa70b2c/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelLocalPositivity.lean#L151)

对充分小的 $\tau$，定义 $a_c=a_{\mathrm c}(\tau)$ 满足
$$
\frac{m(a_c\tau)-m(Q\tau)}{\tau}
=\min_{2<s\le13/4}\frac{I_\tau(Q,s)}{k(s-2)}.
$$
唯一的极小滞后 $s_\tau$ 小于三。当 $a\in[Q,a_c]$ 时，原联合边界在闭预算中全部达到。当 $a>a_c$ 且充分靠近 $a_c$ 时，令 $b_\tau(a)$ 为下式在 $Q$ 附近的唯一根
$$
\min_{2\le s\le13/4} E(a,b,s)=0,\qquad E(a,b,s)=I_\tau(b,s)-k(s-2)\rho_b .
$$
由 $b\in[Q,a]$ 标记的原支撑界恰在 $b\in[b_\tau(a),a]$ 时达到。对其中的每个接触点，门数上限为 $n(b)$ 时的最小角长率为 $L(b)$，其中
$$
c=\frac1{2T}-1,\qquad n(b)=u'(b\tau)+c\rho_b,\qquad
L(b)=P u'(b\tau)-P\rho_b/Q .
$$
在较小的 $b$ 上，原支撑值严格低于可行下确界。

## 取等强制的第三门项 {#sec-waist-finite-spacing-third-gate}

对每对相继的有符号顶点记 $d_i=1-q_{i-1}\cdot q_i$ 与 $e_i=\theta_i-Pd_i$。用 $d,e,p$ 分别记 $d_i$、$e_i$ 与单门余弦的率。于是 $n=d+p$，$L=Pd+e$。相邻门对的有符号增益是其端点亏损减去两个单门亏损。用 $G$ 记增益正部的率。角长与余弦的闭游走界给出 $G\le Ce$ 和 $G\le 2Tp$，其中 $C=12T/\pi$。各率按原时间单位计算。以 $D_s$ 表示滞后 $s\tau$ 的期望亏损除以 $\tau$。 [闭游走界与加权支撑](appendix-a-native-rh-waist-length-optimum.md#sec-waist-finite-tolerance-budget)

当 $1\le s<2$ 时，半开时间窗至多包含两个门。归一化间距为 $h_i$ 的相邻门对，其重叠长度为 $(s-h_i)_+$。定义非负松弛量
$$
S_b=bd+(b-1)G-D_b,\qquad S_2=Ce-G,\qquad Q\le b<2 .
$$
以下三门估计中的有限常数 $K$ 对间距、门律与 $b$ 一致
$$
D_s\le s(d+G)-G-kG(s-2)+K(S_b+S_2),\qquad 2\le s\le3 .
$$

计算重叠项时使用范数为二的顶点，相继增量记为 $J_i$。窗口内的亏损为 $\|\sum J_i\|^2/8$。单门项贡献 $sd$。归一化间距为 $h$ 的两个增量贡献其内积乘以 $(s-h)_+/4$。长度为三个最小间距的窗口可包含相邻门对，或三个相继门的首末两门。这些公式也适用于轨道混合。在长时间区间上，对平移窗口起点的标记和取平均并除以区间长度。三门强度的前后两个门对边缘均为相邻门对强度，因为端点遗漏至多两个三门组。门对强度的首尾边缘同理等于单门强度。平稳性给出归一化期望亏损，遗漏的边界贡献趋于零。对固定间距，各强度有限，因为 $n\le1/\tau$。以下估计用松弛量控制误差，因此也适用于此门数界发散的情形。

初始方向所属类别与符号平面参数 $t$ 沿门字保持。已建立的闭游走界在符号平面外有一致的严格间隙。在符号平面内，每个门对的角长松弛量是 $C(e_i+e_{i+1})/2$ 减去增益正部。当增益为正时，原闭游走证明中的 $AB,AR,AS$ 不等式有一致的严格间隙。对 $BR$ 门对，两余弦之和为 $1/2$，所以角长项至少为 $T/2$，增益至多为 $w(t)=t/(t^2+t+1)$。在 $B$ 门为锐角的范围 $t<T$ 内，远离 $T$ 时它严格小于 $T/2$。零增益门对的整个角长项均计入松弛量。因此在符号平面上 $T$ 的固定小邻域之外，角长超额与正增益率均至多为 $S_2$ 的常数倍。其他方向类别的一致比值间隙给出同样的估计。 [符号平面及其他方向界](appendix-a-native-rh-waist-length-optimum.md#sec-waist-finite-tolerance-onset)

对至多三门的任意门字，端点亏损超出各单门亏损之和的部分至多为 $\sum e_i$ 的常数倍。把不大于 $P/2$ 的步角称为小步角。小步角的 $e_i/\theta_i$ 有正的下界，在零点的极限为一。较大步角的 $e_i/\cos\theta_i$ 有正的下界，在 $P$ 处的极限为 $P-1$。如果至多有一个较大步角，用球面三角不等式与 $1-\cos\theta$ 的 Lipschitz 常数一。如果至少有两个较大步角，端点亏损至多为二，各单门亏损之和至少为二减去这些步角的余弦之和。因此，对于所选邻域外的轨道，超过单门项的贡献由 $O(S_2)$ 控制。

在 $T$ 的邻域内，含非 $B$ 门且在 $T$ 处的门对松弛量为零的只有 $B_2R$ 与 $RB_1$，其增益均为 $T/2$。这是因为 $A$ 与 $S$ 在 $T$ 处有正的角长超额，并且将下列映射代入可见，$BR$ 类的其他方向组合达不到 $w(T)$。把邻域取得充分小，其余含非 $B$ 门的门对均有一致的正松弛量。因此这类门对的率为 $O(S_2)$，含其中任一门对的三门组也由前后门对边缘控制为 $O(S_2)$。如果一个三门组的两个门对均允许，且中间是 $R$，门字必为 $B_2RB_1$。

在锐参数上，取范数为二的 $v=(T,1,-1-T)$，使用映射
$$
R(x,y,z)=(x,-y,z),\qquad B_1(x,y,z)=(-y,-z,x),\qquad B_2(x,y,z)=(z,-x,-y).
$$
对门字 $h_1h_2h_3$，每个相对映射都从当前标架的右侧复合。将映射作用于 $v$，再用 $T^2=1-T$，得到首末增量的内积。

| 三门组 | 首末增量内积 |
| --- | ---: |
| $B_2 R B_1$ | $-6-2T$ |
| $B_1 B_2 R,\ R B_1 B_2$ | $-2T$ |
| $B_2 B_2 R,\ R B_1 B_1$ | $-2-4T$ |
| $B_iB_iB_i$ | $-4$ |
| $B_iB_iB_{3-i},\ B_iB_{3-i}B_{3-i}$ | $4$ |
| $B_iB_{3-i}B_i$ | $8$ |

例如 $B_2 R B_1$ 翻转最后一个坐标，其亏损为 $1+T/2$。减去总计 $5/2$ 的单门亏损和总计 $T$ 的两个正增益，得到 $-(3+T)/2$。仅含 $B$ 的相邻门对均为负内积，同向时绝对值为四，反向时为八。仅含 $B$ 的三门组中，每个正的首末项至多为两个相邻项绝对值的均值乘以首末重叠长度。该长度不超过任一相邻重叠长度，故可对两个相邻项各计一半。根据门对边缘，每个相邻门对至多被计两次。严格负的项和非交替混合组的严格均值比较在 $T$ 邻域内仍成立。交替组在邻近初始方向上仍取等，因为 $B_1$ 和 $B_2$ 互为逆。$R$ 在首或末的允许三门组，其首末增量的内积也在充分小的邻域内保持为负。

中间是 $R$ 的 $B_2 R B_1$ 三门组，其首末项系数与 $-(3+T)/2$ 相差 $O(T-t)$，两个相邻增益之和为 $T+O(T-t)$。由于 $w'(T)>0$，任一个相邻门对的松弛量至少是 $T/2-w(t)$，在邻域内下界为 $T-t$ 的正倍数。每个允许的正增益门对都属于一个这种三门组，除非其 $R$ 的另一侧门对已经计入 $S_2$。故这类三门组的率乘以 $T$ 为 $G+O(S_2)$。对任一个相邻间距，$b$ 处的相位松弛等于其正增益乘以 $\min(h_i-1,b-1)$，这些增益有一致的正下界。将间距截到三后，对 $b\ge Q$ 一致有 $h_i-1\le 2\min(h_i-1,b-1)/(b-1)$。因此用 $s-2$ 替代首末重叠长度，在率中产生 $O(S_b)$ 的误差。相邻正项至多贡献 $(s-1)G$。加上单门项，首末修正除两项松弛误差之外为 $-kG(s-2)$，即得三门估计。

## 各接触点的必要条件与构造 {#sec-waist-finite-spacing-supports}

对 $b\in[Q,a]$ 取 $\lambda=P(b/Q-1)/(1+cb)$ 与 $C_\lambda^{-1}=C^{-1}+\lambda/(2T)$。滞后 $b\tau$ 处的支撑界来自两项非负表达式
$$
S_b=bd+(b-1)G-D_b,\qquad E_\lambda=e+\lambda p-G/C_\lambda .
$$
记 $S(b)=(P+\lambda)[u(b\tau)-\delta]/(b\tau)$。恒等式 $b/[(P+\lambda)C_\lambda]=b-1$ 给出
$$
S_b+\frac b{P+\lambda}E_\lambda
\le \frac b{P+\lambda}\{L+\lambda n-S(b)\}.
$$
此外 $S_2\le CE_\lambda$。如果有一列可行律逼近取等，由 $n\le1/\tau$ 可取各率收敛的子列，其松弛量均趋于零。在 $[1,2)$ 上，仿射上界 $s(d+G)-G$ 于内点 $b$ 与 $[u(s\tau)-\delta]/\tau$ 相切。斜率相等给出 $d+G=u'(b\tau)$ 与 $G=\rho_b$。三门估计要求 $E(a,b,s)\ge0$ 对 $2<s\le3$ 成立。若 $\lambda>0$，非负项 $e-G/C$ 与 $\lambda(p-G/(2T))$ 都趋于零，因此取等时的两个率唯一，为 $n(b),L(b)$。

比值 $I_\tau(Q,s)/(s-2)$ 在 $s$ 右趋于二时发散。其导数分子为 $(s-2)\partial_s I_\tau(Q,s)-I_\tau(Q,s)$，在 $s>2$ 时严格递增。由尖点估计在根邻域内一致收敛，分子的零点收敛到方程 $s-Q=2\log(s/Q)$ 在二以上的唯一根 $s_\dagger$。特别地，$2.799871<s_\dagger<2.799872$，小间距时 $s_\tau<3$。因 $m'$ 为正，定义 $a_c$ 的方程在 $A_\dagger=Q+T(s_\dagger-Q)/(3+T)$ 附近有唯一解。在 $(a_c,Q)$，早期余量 $E$ 有唯一的零极小值，滞后为 $s_\tau$。因 $E_{ss}=m'(\tau s)/s>0$，在邻域内其极小值仍位于三以下的内点。设
$$
B=k(s_\tau-2)-(s_\tau/Q-1)>0,\qquad M_Q=m'(Q\tau),\qquad M_c=m'(a_c\tau),\qquad
\gamma_\tau=\frac{k(s_\tau-2)M_c}{BM_Q}.
$$
对极小值函数求导，它在 $(a_c,Q)$ 对 $a,b$ 的导数分别是 $-k(s_\tau-2)M_c$ 与 $BM_Q$。隐函数定理给出截点 $b_\tau(a_c)=Q$ 与 $b_\tau'(a_c)=\gamma_\tau>0$。截点以下的负极小值出现在小于三的滞后处，因此必要条件排除了原支撑点。

对 $2\le s\le23/2$，当 $a$ 位于临界范围附近时，比值 $I_\tau(b,s)/\rho_b$ 随 $b\in[Q,a)$ 增加。其导数的符号与 $I_\tau(b,s)-(s/b-1)\rho_b$ 相同。由一致尖点估计，利用 $J_b(s)\ge(s/b-1)(2sb/(s+b)-b)$ 与 $2sb/(s+b)-a\ge4Q/(2+Q)-a>0$ 得到正号，其中 $J_b(s)=s\log(s/b)-s+b$。故截点上方邻域内的严格早期余量延续到所有较大的 $b<a$。当 $Q\le a<a_c$ 时，减小 $a$ 只会减小 $\rho_b$，且 $a>Q$ 时早期余量在 $b=Q$ 已经严格为正。

采用同一受守卫的六门字和权重为 $71/200,129/200$ 的两个周期。用 $K(s)$ 表示由此得到的缩放相位亏损，$\mathcal L(s)=(S+G_{\rm cyc})s-G_{\rm cyc}$ 为相应仿射比较函数，$q$ 为趋于 $b$ 的严格初始方向接触点。令 $\beta=\rho_q/G_{\rm cyc}$，其中 $G_{\rm cyc}$ 是周期内的正增益总和，并取
$$
F(s)=\big(\mathcal L(s)-I_\tau(q,s)/\beta\big)_+,\qquad
v(x)=u(x)-\beta\tau F(x/\tau).
$$
在二之前，相位比较沿用原构造的精确等式。从二至 $13/4$，极限差 $\mathcal L_*-K_*$ 为 $(3+T)(s-2)$，正余量使得对邻近的严格初始方向也有 $F\le K$。在 $(A_\dagger,Q,0)$ 处，区间 $[13/4,23/2]$ 上的有理切线比较有严格余量。比值的单调性使它对更大的 $b$ 保持成立。在截断点，$I_\tau(q,s)/\beta$ 的斜率也大于仿射比较函数的斜率。对 $q\ge Q$ 可用趋于 $2T\log((23/2)/A_\dagger)/(A_\dagger-Q)>5+2T$ 的斜率下界。由凸性可知截断之后 $F=0$。由于 $\rho_b\le\rho_Q$，先前相位最大值给出的严格晚期不等式 $\beta\tau\sup K<2\delta$ 仍成立。 [两周期相位表与宽度律](appendix-a-native-rh-waist-length-optimum.md#sec-waist-finite-tolerance-budget)

在 $q\tau$ 之前，$v=u-\beta\tau\mathcal L_+$ 是凹函数。在此之后，$v$ 是 $u$ 与 $u$ 在 $q\tau$ 处的切线减去 $\beta\tau\mathcal L$ 二者的最小值。两边在接触点的导数相同。近零处扰动的导数一致有界，所以小间距时仍保持递增。$v$ 在该点的切线截距为 $\delta$。宽度亏损 $V$ 在接触前是由切线斜率决定的直线，在接触后等于 $v-\delta$。因 $4u(H)<1$ 且周期质量之和为 $O(\tau)$，宽度律与周期可以放入同一概率预算。在接触前，$0\le v-V\le\delta$ 且 $0\le K-F\le G_{\rm cyc}$。因此有符号误差 $v-V-\beta\tau(K-F)$ 落在 $-\delta$ 与 $\delta$ 之间。在接触后，用 $v-V=\delta$ 与 $\beta\tau\sup K<2\delta$ 得到同样的两侧界。所有宽度至少为 $q\tau>\tau$，周期也符合最小间距。当单门亏损趋于一且严格六门初始方向趋于锐极限时，宽度部分与周期部分的代价之和趋于 $n(b),L(b)$。单门律给出 $b=a$。由连续性，在闭上预算中得到截点和 $a=a_c,b=Q$ 的端点。

在每个恢复的支撑点，门数不超过 $n(b)$ 时减小角长会违反该支撑不等式。因此该曲线上的末端门数为 $n(b_\tau(a))$，并且
$$
j_\tau(Q)-j_\tau(b_\tau(a))=M_Q(1/Q+c)\gamma_\tau(a-a_c)+o(a-a_c).
$$
这由 $j_\tau$ 对积分下限的导数和 $b_\tau'(a_c)=\gamma_\tau$ 得出。

## 刚越过临界比时的完整边界 {#sec-waist-finite-spacing-supercritical}

当 $a-a_c$ 为充分小的正数时，已构造的截点也给出任意更大门数上限下的最小角长率。固定 $b=b_\tau(a)$，令 $s\in(2,3)$ 为 $E(a,b,\cdot)$ 的极小点，于是 $I_\tau(b,s)=k(s-2)\rho_b$。对 $0\le\lambda\le\lambda(b)$ 置
$$
H_\lambda=\frac{C_\lambda^{-1}}{P+\lambda},\qquad
\alpha_\lambda=b-1-bH_\lambda,\qquad
B_\lambda=k(s-2)-(s-1)+sH_\lambda,\qquad w=\alpha_\lambda/B_\lambda .
$$
$H_\lambda$ 的导数为 $[P/(2T)-1/C]/(P+\lambda)^2>0$。因 $H_0=1-1/Q$ 且 $bH_{\lambda(b)}=b-1$，有 $0\le\alpha_\lambda\le b/Q-1$ 与 $B_\lambda\ge B_0$。由正极限 $B_0\to k(s_\dagger-2)-(s_\dagger/Q-1)$，在临界比附近 $B_\lambda$ 有一致的正下界。因此当 $\tau$ 与 $a-a_c$ 都趋于零时，$w$ 在这些价格上一致趋于零。固定充分小的 $\tau$，当 $a\downarrow a_c$ 时亦然。

记 $W=L+\lambda n$。将 $d=W/(P+\lambda)-H_\lambda G-E_\lambda/(P+\lambda)$ 代入两个时间窗的界，并用 $S_2\le CE_\lambda$，得到
$$
\begin{aligned}
D_b&=\frac{bW}{P+\lambda}+\alpha_\lambda G-S_b-\frac{bE_\lambda}{P+\lambda},\\
D_s&\le\frac{sW}{P+\lambda}-B_\lambda G+KS_b+
\left(KC-\frac{s}{P+\lambda}\right)E_\lambda .
\end{aligned}
$$
将第一个表达式与第二个表达式的 $w$ 倍相加，消去 $G$。两项松弛量的系数为 $-1+wK$ 与 $-(b+ws)/(P+\lambda)+wKC$，充分接近临界比时二者均非正。以 $f(y)=[u(y\tau)-\delta]/\tau$ 记目标下界，在 $b,s$ 两处使用容差下界，得到
$$
W\ge(P+\lambda)\frac{f(b)+wf(s)}{b+ws}.
$$
置 $d_b=u'(b\tau)-\rho_b$、$G_b=\rho_b$。两项切线恒等式给出 $f(b)=bd_b+(b-1)G_b$ 和 $f(s)=sd_b+[(s-1)-k(s-2)]G_b$。又因 $L(b)=Pd_b+G_b/C$，$n(b)=d_b+G_b/(2T)$，用同样的权重消去 $G_b$，右端恰为 $L(b)+\lambda n(b)$。因此截点在从零到 $\lambda(b)$ 的每个价格下均为最优点。特别地，所有大于 $n(b)$ 的门数上限均有相同的最小角长率 $L(b)$。

在曲线的其余部分，$n(b')$ 在 $[b,a]$ 上严格递减，因为其导数是 $-m'(b'\tau)(1/b'+c)<0$。滞后 $a\tau$ 的门数界要求每个门律满足 $n\ge r_\delta$，而 $n(a)=r_\delta$。结合 $[b,a]$ 上已达到的支撑点以及两个预算的向上闭性，即得到刚越过临界比时的整个闭区域。

## 角长超额的二次项 {#sec-waist-finite-spacing-quadratic}

令 $L_0=P[u(Q\tau)-\delta]/(Q\tau)$。刚越过临界比时，不限门数的精确角长率下确界满足
$$
L_{\min}(\tau,a)-L_0=P\int_Q^{b_\tau(a)}m'(y\tau)(1/Q-1/y)\,dy .
$$
这是 $L(b_\tau(a))$ 与原支撑值的差。对充分小的固定 $\tau$，当 $h=a-a_c\downarrow0$ 时，
$$
L_{\min}(\tau,a)-L_0=\frac{PM_Q\gamma_\tau^2}{2Q^2}h^2+o(h^2).
$$
因为 $b_\tau(a)-Q=\gamma_\tau h+o(h)$，而被积函数在 $Q$ 处为零，导数为 $M_Q/Q^2$。

在联合极限 $\tau,h\downarrow0$ 下，超额除以 $h^2$ 趋于 $P\kappa\gamma_\infty^2/(2Q^2)\simeq1.366220779\,\kappa$，其中 $\gamma_\infty=k(s_\dagger-2)/[k(s_\dagger-2)-(s_\dagger/Q-1)]$。为验证这一联合极限，固定任意 $\gamma>\gamma_\infty$ 并取 $b=Q+\gamma h$。$(a_c,Q)$ 的早期基准余量一致趋于只有 $s_\dagger$ 一个零点的函数。由 $m'(\tau y)$ 一致趋于 $\kappa$，沿 $(1,\gamma)$ 的方向导数在该零点的固定邻域上最终严格为正。在邻域之外，极限余量严格为正。因此对充分小的 $\tau,h$ 有 $b_\tau(a)\le Q+\gamma h$。若 $0<\gamma<\gamma_\infty$，在 $s_\tau$ 处比较同样的位移得到负余量，因而 $b_\tau(a)>Q+\gamma h$。于是 $(b_\tau(a)-Q)/h\to\gamma_\infty$。代价积分中的曲率一致收敛，给出上述系数。

当 $\tau\to0$、$a\to a_0>A_\dagger$ 且 $a_0$ 有限时，可行角长率下确界超出无权支撑值的量有严格为正的下极限。假设 $\Delta=L-L_0\to0$。滞后 $\tau$ 的单门界给出 $d\ge[u(\tau)-\delta]/\tau$，由尖点估计可知 $e=L-Pd$ 有界，因而 $G\le Ce$ 也有界。$Q$ 处的两项松弛都趋于零。沿着 $G\to G_0$ 的子列，从短滞后不等式减去 $sL_0/P$。目标下界趋于 $\kappa[s\log(Q/s)+a_0(s/Q-1)]$，仿射上界趋于 $G_0(s/Q-1)$。两者在内点 $Q$ 相切，斜率相等给出 $G_0=\kappa(a_0-Q)$。$s_\tau$ 处的三门估计于是要求
$$
B(\rho_Q-G)\ge k(s_\tau-2)(\rho_Q-\rho_c)-O(\Delta),
\qquad \rho_c=\frac{m(a_c\tau)-m(Q\tau)}{\tau}.
$$
代入 $d=L/P-(G+S_2)/(PC)$ 后，$G$ 的系数为 $-B$，而松弛量至多为 $\Delta$ 的常数倍。上述不等式左边趋于零，右边则趋于 $k(s_\dagger-2)\kappa(a_0-A_\dagger)>0$。当 $\tau\to0$ 且 $a\to A_\dagger$ 时，超额趋于零。对任意固定的 $Q<a'<A_\dagger$，小间距时可在更严格的容差 $m(a'\tau)$ 下达到支撑值。该支撑值与 $L_0$ 的差趋于 $P\kappa(A_\dagger-a')/Q$，再令 $a'\uparrow A_\dagger$ 即趋于零。

## 冻结 RH 核的临界比偏移 {#sec-waist-finite-spacing-rh-shift}

冻结核还给出 $m'(x)=\kappa+r x+o(x)$，其中 $r=(\mathsf M-7)/(4\mathsf M)<0$。这来自从核曲率中扣除 $1/(2x)$ 后的有限项。于是
$$
a_c=A_\dagger-\sigma\tau+o(\tau),\qquad
\sigma=-\frac{r}{2\kappa}
\left[
\frac{(s_\dagger-Q)^2}{k(s_\dagger-2)}-(A_\dagger^2-Q^2)
\right]>0 .
$$
在 $s_\dagger$ 邻域内一致有 $I_\tau(Q,s)=\kappa J_Q(s)+r\tau(s-Q)^2/2+o(\tau)$。用 $s_\dagger$ 给出极小值的上界，再用实际极小点给出下界，即得极小值的一阶系数。临界方程的左边为 $\kappa(a_c-Q)+r\tau(a_c^2-Q^2)/2+o(\tau)$。由 $T,Q,s_\dagger$ 的界，方括号中的值位于 $0.14$ 与 $0.15$ 之间，且 $\mathsf M<1$。 [冻结的曲率余项](https://github.com/the-omega-institute/trureturing/blob/b0a096f62db56e6c6723ee6f539660f1aaa70b2c/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean#L166)

在名义临界比 $a=A_\dagger$ 处，联合极限因此给出正的角长超额首项 $P\kappa\gamma_\infty^2\sigma^2\tau^2/(2Q^2)$。有限间距对代价的影响由平稳模型中同一个冻结谱核的曲率决定。

## 正增益上限与门数、角长的联合边界 {#sec-waist-finite-spacing-gain-cap}

**ARGUED.** 刚越过临界比时，若限制相邻门对的正增益率，最小角长率会怎样改变？上限从 $\rho_b$ 降到零，最优接触点便沿原支撑曲线从截点 $b$ 移到单门端点 $a$。这段曲线还决定了每个非负门价下的最小代价。下文证明，每个边界点都可用单条周期门轨道逼近。

沿用[有限间距模型](#sec-waist-finite-spacing-threshold)，取充分小的 $\tau>0$ 和 $h=a-a_c(\tau)>0$，使 $1<Q<b=b_\tau(a)<a<2$。容差为 $\delta=m(a\tau)$。以下结论对实初始方向和满足守卫的偶范数整数初始方向均成立。给定 $g\ge0$，在满足容差、间距及 $G\le g$ 的平稳门律上取代价下确界。记

$$
W_\lambda=L+\lambda n,\qquad \Phi_\lambda(g)=\inf_{G\le g}W_\lambda,\qquad
\lambda(z)=\frac{P(z/Q-1)}{1+cz},\qquad \lambda_*=\lambda(b).
$$

由于 $\rho'_z=-m'(z\tau)<0$ 且 $\rho_a=0$，上限唯一确定接触点 $v$。该点和曲线上各点的门数率、角长率满足

$$
\rho_v=\bar g=\min\{g,\rho_b\},\quad v\in[b,a],\qquad
n(z)=u'(z\tau)+c\rho_z,\quad L(z)=Pu'(z\tau)-P\rho_z/Q .
$$

固定 $g$。若存在这样的门律满足 $n\le N$ 和 $L\le U$，就称 $(N,U)$ 为可行上预算。在可行上预算的闭包中，最小门数预算为 $n(a)$，给定 $N$ 时的最小角长预算为

$$
U_g(N)=
\begin{cases}
 L(z), & n(a)\le N\le n(v),\quad n(z)=N,\quad v\le z\le a,\\
 L(v), & N\ge n(v).
\end{cases}
$$

对每个非负门价都有

$$
\Phi_\lambda(g)=L(z_\lambda)+\lambda n(z_\lambda),\qquad
z_\lambda=\min\!\left\{a,\max\!\left\{v,\frac{P+\lambda}{P/Q-\lambda c}\right\}\right\},
\qquad \lambda\ge0 .
$$

特别地，在截点所支撑的价格区间内，

$$
\Phi_\lambda(g)=(P+\lambda)u'(v\tau)-(P/Q-\lambda c)\bar g,
\qquad 0\le\lambda\le\lambda_* .
$$

**上限给出的下界。** 先取 $0\le\lambda\le\lambda_*$ 和 $g\le\rho_b$。沿用[两滞后证明](#sec-waist-finite-spacing-supercritical)中的 $f,H_\lambda,E_\lambda$，令 $\alpha_\lambda(y)=y(1-H_\lambda)-1$。由 $E_\lambda\ge0$ 及滞后 $v\tau$ 处的[两门重叠公式](#sec-waist-finite-spacing-third-gate)，

$$
f(v)\le D_v\le vd+(v-1)G
=\frac{v(W_\lambda-E_\lambda)}{P+\lambda}+\alpha_\lambda(v)G
\le\frac{vW_\lambda}{P+\lambda}+\alpha_\lambda(v)g .
$$

最后一步用到 $H_\lambda$ 递增及 $H_{\lambda_*}=1-1/b$，故 $\alpha_\lambda(v)\ge v/b-1\ge0$。代入 $f(v)=vu'(v\tau)-g$ 和 $(P+\lambda)(1-H_\lambda)=P/Q-\lambda c$ 即得所需下界。若 $g>\rho_b$，则 $v=b$，直接用[不限增益的截点下界](#sec-waist-finite-spacing-supercritical)。

**在上限内逼近。** 对每个 $z\in[v,a)$，先固定 $z'\in(z,a)$。由[接触点构造](#sec-waist-finite-spacing-supports)，可行律的两个率可同时趋于 $n(z'),L(z')$。在价格 $\lambda(z')$ 下逼近支撑等式，故 $S_{z'}$ 与 $E_{\lambda(z')}$ 均趋于零。固定 $\tau$ 时各率由 $n\le1/\tau$ 控制。于是对 $d,G$ 的任一子列极限，仿射上界 $y(d+G)-G$ 在 $(1,2)$ 内的 $z'$ 处与 $f(y)$ 相切。斜率和函数值分别给出 $d+G=u'(z'\tau)$ 和 $G=\rho_{z'}$。因此整列增益率趋于 $\rho_{z'}<\rho_z$。令 $z'\downarrow z$，每次选取足够靠后的门律，使三个率的误差都趋于零且逐项满足 $G\le\rho_z\le g$。

当 $z=a$ 时，单门律每次都沿原边折返。每对相邻门的端点亏损为零，有符号增益为两个单门亏损之和的相反数。因此每个严格初始方向都给出 $G=0$，且两个率可趋于 $n(a),L(a)$。这就证明了截点价格区间内的公式。对任意 $\lambda\ge0$，零上限的代价为 $(P+\lambda)u'(a\tau)$，此时边界的第一段缩成一点。

**从上预算到任意门价。** 滞后 $a\tau$ 处的门数界要求 $N\ge n(a)$。因 $c>-1/2$ 且 $z<2$，有 $n'(z)=-m'(z\tau)(1/z+c)<0$，故第一段的 $z$ 唯一。[原支撑不等式](#sec-waist-finite-spacing-supports)给出 $U+\lambda(z)N\ge L(z)+\lambda(z)n(z)$，价格非负使该式对上预算及其极限仍成立。在 $N=n(z)$ 处即得 $U\ge L(z)$。当 $N\ge n(v)$ 时，零门价给出 $U\ge L(v)$。上述构造与预算的向上闭性给出两段边界上的等号。

线性代价连续且对两项预算均单调不减，故在闭上预算上求最小值等于在可行律上求下确界。水平段在 $N=n(v)$ 处取到最小代价。沿曲线有

$$
\frac{d}{dz}\{L(z)+\lambda n(z)\}
=m'(z\tau)\left(P/Q-\lambda c-\frac{P+\lambda}{z}\right).
$$

因 $c<0$，括号内的量在 $(P+\lambda)/(P/Q-\lambda c)$ 处由负变正。将该点限制在 $[v,a]$ 内就得到 $z_\lambda$。因此对所有非负门价，$g\ge\rho_b$ 时施加上限均不增加代价。

## 截点附近的代价与临界尺度 {#sec-waist-finite-spacing-gain-scaling}

以下代价展开与增益估计均取 $0\le\lambda\le\lambda_*$。记不限增益时的下确界为 $W_b=L(b)+\lambda n(b)$。将上限从 $\rho_b$ 降低 $r\in[0,\rho_b]$，以 $v(t)$ 表示降低 $t$ 后的接触点。由[上限公式](#sec-waist-finite-spacing-gain-cap)得

$$
\begin{aligned}
t&=\rho_b-\rho_{v(t)}=\int_b^{v(t)}m'(\tau y)\,dy,\\
\Phi_\lambda(\rho_b-r)-W_b
&=(P+\lambda)\int_0^r\left(1-H_\lambda-\frac1{v(t)}\right)dt .
\end{aligned}
$$

事实上，$\tau u''(y\tau)=-m'(y\tau)/y$，沿曲线对代价求导后用 $dt=m'(y\tau)\,dy$ 换元，即消去 $m'$。固定参数时，$m'$ 在 $b\tau$ 处连续且为正，故 $v(t)=b+t/m'(b\tau)+o(t)$。于是当 $r\downarrow0$ 时，

$$
\Phi_\lambda(\rho_b-r)-W_b
=(P+\lambda)\left(\frac{\alpha_\lambda(b)}b\,r+
\frac{r^2}{2b^2m'(b\tau)}+o(r^2)\right).
$$

由 $H_\lambda$ 的表达式和 $H_{\lambda_*}=1-1/b$ 可得

$$
\begin{aligned}
\alpha_\lambda(b)
&=\frac{b\bigl(P/(2T)-1/C\bigr)(\lambda_*-\lambda)}
{(P+\lambda_*)(P+\lambda)}
=(b/Q-1)\left(1-\frac{\lambda}{\lambda_*}\right)\frac P{P+\lambda},\\
1-H_\lambda-\frac1{v(t)}
&=\frac{\alpha_\lambda(b)}b+\frac{v(t)-b}{b\,v(t)} .
\end{aligned}
$$

在整个接触区间上，尖点极限 $m'(x)\to\kappa>0$ 给出一致的正下界与有限上界。因此 $v(t)-b$ 介于 $t$ 的两个固定正倍数之间。积分后，代价增量在整个范围内也介于 $\alpha_\lambda(b)r+r^2$ 的两个固定正倍数之间。门价低于 $\lambda_*$ 时首项为线性项，在 $\lambda_*$ 处则为二次项，系数为 $(P+\lambda_*)/[2b^2m'(b\tau)]$。

对 $0<g<\rho_b$，用 $dv/dg=-1/m'(v\tau)$ 得

$$
\Phi_\lambda'(g)=-(P+\lambda)\frac{\alpha_\lambda(v)}v,\qquad
\Phi_\lambda''(g)=\frac{P+\lambda}{v^2m'(v\tau)}>0 .
$$

在 $g=\rho_b$ 处右侧为常值。若 $\lambda<\lambda_*$，左导数严格为负。若 $\lambda=\lambda_*$，两侧一阶导数均为零，左侧二阶导数为正，右侧为零。

**临界比偏移后的极限。** 设 $a=A_\dagger+\nu\tau+o(\tau)$，其中 $\nu>-\sigma$ 固定。由[冻结核的偏移](#sec-waist-finite-spacing-rh-shift)及[截点的联合极限](#sec-waist-finite-spacing-quadratic)，

$$
h=(\nu+\sigma)\tau+o(\tau),\qquad
b=Q+\beta\tau+o(\tau),\qquad \beta=\gamma_\infty(\nu+\sigma)>0 .
$$

若 $\lambda/\lambda_*\to\ell\in[0,1]$ 且 $r/\tau\to R\ge0$，则

$$
\begin{aligned}
\lim_{\tau\downarrow0}\frac{\Phi_\lambda(\rho_b-r)-W_b}{\tau^2}
&=\frac{P}{Q^2}\left((1-\ell)\beta R+\frac{R^2}{2\kappa}\right),\\
n(b)-n(v(r))&=(1/Q+c)R\tau+o(\tau).
\end{aligned}
$$

在 $0\le t\le r$ 上，由定义 $v(t)$ 的积分及尖点一致收敛，有 $v(t)-b=t(1/\kappa+o(1))$，余项一致。代入被积函数的分解，用 $\lambda_*=O(\tau)$ 及 $\alpha_\lambda(b)$ 的精确公式，两项乘以 $P+\lambda$ 后分别为 $P(1-\ell)\beta\tau/Q^2+o(\tau)$ 和 $t(P/(\kappa Q^2)+o(1))$。积分即得第一式，包括 $R=0$。对 $1/v(t)+c$ 从零积分至 $r$ 得第二式。因 $1/Q+c>0$，也可用门数率的降幅指定这一尺度，名义临界比 $\nu=0$ 亦然。

## 近最优门律的增益率与门间距 {#sec-waist-finite-spacing-gain-stability}

对 $0\le\lambda\le\lambda_*$ 和任意可行平稳律，令 $\varepsilon=W_\lambda-W_b\ge0$。存在与小参数 $\tau,h$ 及该区间内的价格无关的常数 $A$，使

$$
(\rho_b-G)_+\le\frac{A\varepsilon}{\alpha_\lambda(b)+\sqrt{\varepsilon}},
\qquad (G-\rho_b)_+\le A\varepsilon .
$$

当 $\varepsilon=0$ 时将第一式右端取为零。若 $G<\rho_b$，取 $g=G$ 和 $r=\rho_b-G$。[代价增量的下界](#sec-waist-finite-spacing-gain-scaling)给出 $r\le C_1\sqrt{\varepsilon}$ 和 $\alpha_\lambda(b)r\le C_2\varepsilon$。前式乘以 $\sqrt{\varepsilon}$ 后与后式相加即得第一界。反过来，对每个 $r>0$ 且 $r\le\rho_b$，上限内的逼近律使增益率趋于 $\rho_b-r$，代价增量趋于与 $\alpha_\lambda(b)r+r^2$ 同阶的量。代回第一界，右端与 $r$ 同阶，故该界在上述价格区间内一致达到最优阶。

对另一侧，在[截点的两滞后估计](#sec-waist-finite-spacing-supercritical)中取较长的归一化滞后 $s\in(2,3)$。在 $b,s$ 两处分别减去接触值 $f(b),f(s)$，并用 $S_2\le CE_\lambda$，得

$$
\begin{aligned}
0&\le \frac{b\varepsilon}{P+\lambda}+\alpha_\lambda(b)(G-\rho_b)
-S_b-\frac{bE_\lambda}{P+\lambda},\\
0&\le \frac{s\varepsilon}{P+\lambda}-B_\lambda(G-\rho_b)
+KS_b+\left(KC-\frac{s}{P+\lambda}\right)E_\lambda,\\
B_\lambda&=k(s-2)-(s-1)+sH_\lambda .
\end{aligned}
$$

此处 $B_\lambda$ 有一致的正下界。将第二式乘以 $w=\alpha_\lambda(b)/B_\lambda$ 后加到第一式，消去增益差。由于 $w$ 一致趋于零，$S_b,E_\lambda$ 的系数 $-1+wK$ 和 $-(b+ws)/(P+\lambda)+wKC$ 均小于某个固定负数。两项松弛量非负，故 $S_b+E_\lambda\le A_1\varepsilon$。代回第二式得 $G-\rho_b\le A_2\varepsilon$，也涵盖 $\varepsilon=0$。

以 $\mu$ 记相邻门对按归一化间距 $y\ge1$ 和有符号增益 $q$ 标记的平稳强度。由[重叠公式](#sec-waist-finite-spacing-third-gate)，

$$
D_b=bd+\int(b-y)_+q\,d\mu,\qquad G=\int q_+\,d\mu .
$$

因此正增益对在 $S_b$ 中贡献 $q_+\min\{y-1,b-1\}$，负增益对贡献非负。对每个 $\xi>0$ 都有

$$
\int_{y\ge1+\xi}q_+\,d\mu
\le\frac{A_1\varepsilon}{\min\{\xi,b-1\}} .
$$

当 $\tau,h\downarrow0$ 时，$\rho_b\to\kappa(A_\dagger-Q)>0$。故在代价超额充分小时，第一界保证 $G$ 有一致的正下界。除以 $G$，就得到间距至少为 $(1+\xi)\tau$ 的门对所占正增益份额的同阶上界。

## 平稳门律的指定增益与增益下限 {#sec-waist-finite-spacing-prescribed-gain}

在普通平稳门律中，允许在开始时随机选择整条轨道所服从的律。这样混合保持平稳性和最小间距，各滞后的期望亏损及 $G,n,L$ 都随权重仿射变化。对 $0\le\lambda\le\lambda_*$，记

$$
\Psi_\lambda(g)=\inf_{G=g} W_\lambda,\qquad
\delta_c=m(a_c\tau),\qquad \rho_c=\frac{\delta_c-m(Q\tau)}{\tau}.
$$

对充分小的 $\tau,h>0$，有 $\rho_c>\rho_b$，且存在一致的正常数 $A_-,A_+$，使

$$
\begin{aligned}
\Psi_\lambda(g)&=\Phi_\lambda(g) &&(0\le g\le\rho_b),\\
A_-(g-\rho_b)&\le \inf_{G\ge g}W_\lambda-W_b
\le\Psi_\lambda(g)-W_b\le A_+(g-\rho_b) &&(\rho_b<g\le\rho_c).
\end{aligned}
$$

**临界接触点。** 在较严容差 $\delta_c<\delta$ 下，[临界点构造](#sec-waist-finite-spacing-supports)给出两个率趋于 $n_c=u'(Q\tau)+c\rho_c$ 和 $L_c=Pu'(Q\tau)-P\rho_c/Q$ 的可行律。由 $Q$ 处的支撑取等条件，增益率趋于 $\rho_c$。这里价格为零，确定增益只需仿射上界与目标相切。这些律在当前容差下仍可行。

由[截点的联合极限](#sec-waist-finite-spacing-quadratic)，$(b-Q)/h\to\gamma_\infty>1$。在 $\tau,h\downarrow0$ 时利用尖点一致收敛可得

$$
\begin{aligned}
\rho_c-\rho_b
&=\int_Q^b m'(\tau y)\,dy-\int_{a_c}^a m'(\tau y)\,dy
=\kappa(\gamma_\infty-1)h+o(h),\\
u'(Q\tau)-u'(b\tau)
&=\int_Q^b \frac{m'(\tau y)}y\,dy
=\frac{\kappa\gamma_\infty}{Q}h+o(h).
\end{aligned}
$$

因而 $\rho_c-\rho_b>0$。代入两项代价得 $L_c-L(b)=P\kappa h/Q+o(h)$ 和 $n_c-n(b)=O(h)$。由于 $\lambda_*=O(h)$，下式对上述门价一致成立。

$$
\frac{L_c+\lambda n_c-W_b}{\rho_c-\rho_b}
\longrightarrow\frac{P}{Q(\gamma_\infty-1)} .
$$

**指定增益。** 当 $0<g<\rho_b$ 时，从 $v$ 的两侧取趋于 $v$ 的接触点。因 $\rho_z$ 严格递减，每次可由[上限内的构造](#sec-waist-finite-spacing-gain-cap)选到增益率分居 $g$ 两侧的律，代价都趋于 $\Phi_\lambda(g)$。混合至增益率恰为 $g$，再用 $\Psi_\lambda(g)\ge\Phi_\lambda(g)$ 即得等号。当 $g=\rho_b$ 时，用从下方逼近 $\rho_b$ 的律和一个增益率严格大于 $\rho_b$ 的固定临界逼近律。后者权重趋于零。当 $g=0$ 时直接用单门律。

对 $\rho_b<g<\rho_c$，取分别逼近截点和临界接触点的两列律。充分靠后时，其增益率 $G_-,G_+$ 满足 $G_-<g<G_+$。给后者权重 $(g-G_-)/(G_+-G_-)$，所得增益率恰为 $g$。取极限得

$$
\Psi_\lambda(g)-W_b
\le (g-\rho_b)\frac{L_c+\lambda n_c-W_b}{\rho_c-\rho_b}.
$$

上述斜率极限给出一致上界。[增益稳定性](#sec-waist-finite-spacing-gain-stability)对每个 $G\ge g$ 的律都给出 $W_\lambda-W_b\ge(g-\rho_b)/A$。

**上端点。** 要在 $g=\rho_c$ 处保持等式约束，先固定一个合法的严格六门周期，使相邻门对的正增益总和 $G_{\rm cyc}>0$。在[六门字](#sec-waist-finite-spacing-supports)中，两次 $R$ 都位于 $B_2$ 与 $B_1$ 之间，故[四个正增益门对](#sec-waist-finite-spacing-third-gate)的增益分别趋于 $T/2$。另两对为折返，故 $G_{\rm cyc}\to2T$。将间距都设为 $\tau$ 并取均匀初相位。充分小的 $\tau$ 下，增益率 $G_{\rm cyc}/(6\tau)$ 超过有界的 $\rho_c$。周期亏损和目标均在 $[0,2]$ 内，故误差至多为二。将该周期以权重 $\eta=(\delta-\delta_c)/4$ 混入临界逼近律，误差至多为

$$
(1-\eta)\delta_c+2\eta\le\delta_c+(\delta-\delta_c)/2<\delta .
$$

固定 $\tau,h$ 后，该混合律的增益率趋于 $(1-\eta)\rho_c+\eta G_{\rm cyc}/(6\tau)>\rho_c$。固定其中一个超过 $\rho_c$ 的律，再固定一个增益率低于 $\rho_c$ 的截点逼近律。对每个临界逼近律，按其增益偏差的方向选取另一侧的固定律，混合至 $\rho_c$，已取等时无需混合。因偏差趋于零而两个固定增益率与 $\rho_c$ 的距离均为正，补入的权重趋于零。所得代价趋于 $L_c+\lambda n_c$，故上界延伸到 $\rho_c$，下界仍由稳定性给出。

最后，对两个指定增益各取逼近下确界的律并按固定比例混合，再令代价误差趋于零，可知 $\Psi_\lambda$ 在 $[0,\rho_c]$ 上为凸函数。因此它在 $\rho_b$ 处的右割线斜率有极限，上述两侧界使右导数严格为正且有限。在 $\lambda=\lambda_*$ 时，[二次展开](#sec-waist-finite-spacing-gain-scaling)给出左导数为零。

## 用单条周期门轨道逼近边界 {#sec-waist-finite-spacing-periodic-recovery}

**ARGUED.** 对每个 $g\ge0$，将可行律限制为单条确定性周期门轨道的均匀初相位律，所得[闭上预算区域](#sec-waist-finite-spacing-gain-cap)不变。每条轨道只用一个初始方向，所有门均为合法原生门，间距至少为 $\tau$。整数模型可取满足守卫的偶范数初始方向。每个这样的相位律对实时间平移都是遍历的。本节采用约束 $G\le g$。下一节给出 $0\le g\le\rho_b$ 时的[精确周期增益](#sec-waist-finite-spacing-exact-periodic-gain)。

**共同的初始方向。** 取符号平面上的 $x_t=(t,1,-1-t)$，其中 $0<t<T$ 且 $t$ 充分接近 $T$。以下用未归一化向量表示方向。[受守卫六门字的两种定时](appendix-a-native-rh-waist-length-optimum.md#sec-waist-finite-tolerance-budget)共用四个有符号状态。由[相对映射](#sec-waist-finite-spacing-third-gate)，这四个状态依次相连，每条边都可双向通行。

$$
B_1x_t \longleftrightarrow x_t \longleftrightarrow Rx_t
\longleftrightarrow RB_1x_t .
$$

中间的相对映射 $R$ 自逆，两侧的相对映射 $B_1$ 的逆为 $B_2$。六门字在每条边上都往返一次。若 $t=i/j$ 为有理数，取整数向量 $(i,j,-i-j)$，其范数平方为 $2(i^2+ij+j^2)$。正反向都沿用六门字中的合法步，因而保持守卫。在 $x_t$ 处，$B_1$ 这一步的亏损 $D_0(t)$ 满足

$$
1-D_0(t)=\frac{x_t\cdot B_1x_t}{\|x_t\|^2}
=\frac{1-t-t^2}{2(t^2+t+1)}>0,\qquad D_0(t)\longrightarrow1 .
$$

在[宽度律](appendix-a-native-rh-waist-length-optimum.md#sec-waist-finite-tolerance-budget)中也使用这条边。对宽度 $w$，在每个时间块上独立地等概率选取一个端点，只在状态改变时沿边走一步。均匀相位下，相隔 $x$ 的两点落在不同块的概率为 $\min\{x/w,1\}$。若落在不同块，两状态相异的概率为一半。取宽度构造中的斯蒂尔切斯测度 $\nu$。采用共同发射方向后，$V$ 仍由下列权重给出。

$$
V(x)=\int_{[\tau,H]}\min\{x,w\}\,d\nu(w),\qquad
d\mathbb P_{\rm width}(w)=\frac{2w}{D_0(t)}\,d\nu(w).
$$

每个分支的期望亏损为 $D_0(t)\min\{x/w,1\}/2$，乘以 $2w/D_0(t)$ 后得到 $\min\{x,w\}$。由 $V(H)=\int_{[\tau,H]}w\,d\nu(w)$，总权重为

$$
\frac{2V(H)}{D_0(t)}\le4u(H)<1 .
$$

这里取 $D_0(t)>1/2$。两个周期分支的总权重为 $O(\tau)$，剩余概率放在常值 $x_t$ 上。每个宽度分支的门数率为 $1/(2w)$，角长率为该率乘以 $\arccos(1-D_0(t))$，增益率为零。因此在固定的严格接触点，令 $t\uparrow T$ 就可同时逼近宽度与周期两部分的极限代价。[接触点构造](#sec-waist-finite-spacing-supports)中的严格相位比较对所有充分靠近 $T$ 的此类初始方向成立，也可全取有理参数。

**在有限图上闭合轨道。** 固定上述图上的一个平稳律，取 $M$ 使任意两顶点之间都能经 $x_t$ 用至多 $M$ 条边相连。独立抽取 $J$ 段长度为 $B>H$ 的样本。平稳性和有限门强度保证固定端点处几乎必然没有门，因为长度趋于零的区间内期望门数趋于零。每段之后都留出同样长的缓冲时间 $D=(M+1)\tau$。从该段的终态出发，经 $x_t$ 到下一段的初态，最后一段接回第一段。若需 $m_0\le M$ 步，就在缓冲时间开始后的 $\tau,2\tau,\ldots,m_0\tau$ 施门，其余时间保持状态。这样两端各留出至少 $\tau$，即使无需施门也保留整个缓冲段。选定样本后，从一次经过 $x_t$ 的时刻起算，得到周期为 $J(B+D)$ 的单条合法轨道。

**所有滞后上的误差。** 记原律与周期轨道均匀相位律在滞后 $x$ 处的期望亏损为 $F_0(x),F_J(x)$，均不除以 $\tau$。对第 $j$ 段的单位方向 $q_j$，令

$$
Y_j(x)=\frac1{B-H}\int_0^{B-H}
\bigl(1-q_j(y)\cdot q_j(y+x)\bigr)\,dy,\qquad 0\le x\le H .
$$

平稳性给出 $\mathbb E Y_j(x)=F_0(x)$。这些起点对应的两个时刻都留在原样本中。其余起点占比为 $(H+D)/(B+D)$，亏损在 $[0,2]$ 内，故

$$
|F_J(x)-F_0(x)|\le
\left|\frac1J\sum_{j=1}^J Y_j(x)-F_0(x)\right|+
\frac{2(H+D)}{B+D}.
$$

对任一平稳律，滞后改变 $d$ 时，只有第二个观测时刻越过门才会改变亏损，这一事件的概率不超过该段内的期望门数，而期望门数至多为 $|d|/\tau$。故 $F_0,F_J$ 的 Lipschitz 常数均至多为 $2/\tau$。在 $[0,H]$ 上取网格，使每点距某个网格点至多 $\Delta$。将网格上的最大误差推广到全区间，只需再加 $4\Delta/\tau$。

**接合处的三项代价。** 对每段样本，统计门数、步角之和，以及两门都在段内的相邻门对的正增益之和。各除以 $B$ 得到向量 $X_j$，记 $\overline X=J^{-1}\sum_jX_j$。前两项的期望由平稳性给出。将相邻门对的增益记在第二个门上，段内统计至多漏掉第一门所带的一项，其值至多为二。因此

$$
\mathbb E X_j=(n,L,G-\zeta),\qquad 0\le\zeta\le 2/B .
$$

每个缓冲段至多增加 $M$ 个门，步角之和至多为 $PM$。段内未统计的门对，其第二门或在缓冲段内，或为某样本的第一门。故包括首尾接合在内，新增门对总数至多为 $J(M+1)$，这也适用于没有门的样本。逐分量有

$$
0\le (n_J,L_J,G_J)-\frac{B}{B+D}\overline X
\le\frac{(M,PM,2(M+1))}{B+D}.
$$

由间距限制，$\overline X\le(1,P,2)(1/\tau+1/B)$，故时间归一化引入的误差至多为此界乘以 $D/(B+D)$。固定 $\tau$ 后，先取充分大的 $B$ 和充分细的网格，使上述确定性误差都充分小。每个网格点的 $Y_j$ 与 $X_j$ 的各分量都有界，且不同样本独立。对每项，样本均值偏离期望超过 $\epsilon>0$ 的概率至多为该项方差除以 $J\epsilon^2$。令 $J$ 充分大，所有这些上界之和小于一。因此存在同一组选定样本，使全区间的亏损误差和三个率的误差同时任意小。

均匀初相位律是时间圆周上均匀测度的像，轨道平移对应圆周平移。任一平移不变事件拉回圆周后，其示性函数在每个平移下几乎处处不变。对平移量积分，由富比尼定理，该函数几乎处处等于自身均值，故事件概率只能为零或一。

**逐条满足约束。** 先取 $g>0$ 及边界上的 $z<a$，其中 $\rho_z\le g$。选 $z_j\in(z,a)$ 递减至 $z$。由[截点的连续性](#sec-waist-finite-spacing-supports)，可取 $a_c<a_j\uparrow a$ 且 $a_j<a$，使

$$
b_\tau(a_j)<z_j<a_j,\qquad
\delta_j=m(a_j\tau)<\delta,\qquad
\frac{\delta_j-m(z_j\tau)}{\tau}<\rho_z\le g .
$$

在每个严格接触点 $z_j$ 用上述共同初始方向构造容差为 $\delta_j$ 的律。其增益率可任意接近上式左端的增益率，故可令实际增益率 $G^{(j)}<g$，并使门数率与角长率到相应接触值的误差均小于 $1/j$。再选单条周期轨道，使亏损的一致误差小于 $\delta-\delta_j$，增益率误差小于 $g-G^{(j)}$，另两个率的误差均小于 $1/j$。由三角不等式，每条轨道的相位律均满足原容差和增益上限，两个率由连续性趋于 $n(z),L(z)$。

在 $z=a$ 处，改用较严容差 $\delta_j\uparrow\delta$ 下的单门端点 $a_j$。抽样和连接一律限于 $x_t,B_1x_t$ 及其间的双向边。每两个相邻门都互相抵消，故整个周期上严格有 $G=0$。只需让亏损误差小于 $\delta-\delta_j$，并使两个率的误差趋于零。这也涵盖 $g=0$ 的全部边界。每个相位律本身都是平稳律，故原下界仍然成立。反过来，逐点逼近边界并利用预算的向上闭性，就得到同一个闭上预算区域。

## 单条周期轨道的指定增益 {#sec-waist-finite-spacing-exact-periodic-gain}

**ARGUED.** 沿用有限间距截点略上方的短视窗条件。给定增益 $0\le g\le\rho_b$，取满足 $\rho_v=g$ 的 $v\in[b,a]$。在 $G=g$ 时，闭上预算区域为

$$
[n(v),\infty)\times[L(v),\infty).
$$

普通平稳律与单条确定性合法周期轨道的均匀相位律给出同一区域。逼近序列中的每条轨道都精确达到增益 $g$。这对实数初始方向及满足守卫的偶范数整数初始方向均成立。因此对每个门价 $\lambda\ge0$，下确界为 $L(v)+\lambda n(v)$。

在时差 $v\tau$ 处，误差约束与两门界给出

$$
vu'(v\tau)-g\le D_v\le v(d+g)-g .
$$

于是 $d\ge u'(v\tau)-g$。将循环界 $p\ge g/(2T)$ 和 $e\ge g/C$ 分别代入 $n=d+p$ 和 $L=Pd+e$，利用 $1/C=P(1-1/Q)$，得到 $n\ge n(v)$ 及 $L\ge L(v)$。两个下界分别延续到闭包。对于 $g=0$，[单边构造](#sec-waist-finite-spacing-periodic-recovery)逼近角点，且每个周期的增益均为零。

对于 $g>0$，取 $a_j\uparrow a$ 且 $a_c<a_j<a$。令 $b_j=b_\tau(a_j)$、$\delta_j=m(a_j\tau)$ 以及 $\rho_z^{(j)}=(\delta_j-m(z\tau))/\tau$。由[截点的局部导数](#sec-waist-finite-spacing-supports)，充分大的 $j$ 满足 $b_j<b$。在这一范围内，收紧容差使截点增益严格增大。

$$
\rho_{b_j}^{(j)}=\min_{2<s\le13/4}
\frac{I_\tau(b_j,s)}{k(s-2)}>\min_{2<s\le13/4}
\frac{I_\tau(b,s)}{k(s-2)}=\rho_b .
$$

对该区间内的任意 $s$，分子随小于二的第一个自变量严格递减。在 $b_j$ 所对应的最小化时差上比较两分式即可。分式在二处发散，故该最小化时差存在。特别地，$g=\rho_b$ 时仍有严格的增益余量。

记 $\eta_j=\delta-\delta_j$，选取 $\epsilon_j>0$ 满足

$$
\epsilon_j<\min\{1/j,\ \rho_{b_j}^{(j)}-g,\ g\tau\eta_j/(8H)\}.
$$

容差 $\delta_j$ 对应的增益曲线严格递减，故有内部接触点 $z_j$ 使 $\rho_{z_j}^{(j)}=g+\epsilon_j/2$。由 $m(z_j\tau)$ 的等式可知 $z_j\to v$。在 $z_j$ 及容差 $\delta_j$ 下使用[共同初始方向构造](#sec-waist-finite-spacing-periodic-recovery)，使增益对接触值的误差小于 $\epsilon_j/4$，两项代价对各自接触值的误差小于 $1/j$。在同一四状态图上选取周期轨道，使新增的增益误差小于 $\epsilon_j/4$，新增的两项代价误差各小于 $1/j$，亏损的一致误差小于 $\eta_j/4$。若所得周期的增益率和亏损分别为 $G_j,F_j$，则

$$
g<G_j<g+\epsilon_j,\qquad
\sup_{0\le x\le H}|F_j(x)-u(x)|\le\delta_j+\eta_j/4 .
$$

将每段时长乘以 $s_j=G_j/g>1$。门字及初始方向保持不变，每个间距都严格大于 $\tau$，各项率均除以 $s_j$。在均匀相位下，新亏损为 $F_j(x/s_j)$。由跨门次数界，$F_j$ 为 $2/\tau$-利普希茨，因此新增的一致误差至多为

$$
\frac{2H}{\tau}\frac{G_j-g}{G_j}<\eta_j/4 .
$$

所以每个律都精确达到增益 $g$，且误差严格小于容差。因为 $s_j\to1$，两项代价趋于 $n(v),L(v)$。取上预算即得所述区域。

## 周期轨道的时钟网格 {#sec-waist-finite-spacing-clock-grid}

**ARGUED.** 若网格步长整除周期时长且足够细，就能将各门移到网格上，保持三项率，并满足原容差和间距。对于任何步长趋于零的预定网格序列，两项最优率仍可逼近，增益不超过 $g$ 且趋于 $g$。在满足守卫的整数初始方向下，若步长 $h$ 满足 $gh\in\mathbb Q$，则网格充分细后每条轨道都可精确达到 $g$。这是整数初始方向的周期网格轨道精确取得增益的必要条件。

固定时长为 $P_0$、有 $M_0$ 个门的周期，要求误差严格小于容差，且每个循环间距都严格大于 $\tau$。正增益时，上述伸长构造已给出两个严格余量。零增益时，取误差严格小于容差的单边构造，再把时长乘以略大于一的系数。零增益保持精确，同一利普希茨估计使亏损改变量任意小。沿序列让这些额外的伸长系数趋于一。将时间原点放在初始方向的一段停驻区间内。

令 $h=P_0/N_0$，将各门时刻移至最近的网格点。每个间距，包括首尾间距，至多缩短 $h$。故步长足够小时，间距满足约束，有序门字也保持不变。在同一均匀相位下，两条轨道只会在移门扫过的区间上相异，这些区间总长至多为 $M_0h/2$。对两个观测时刻作并集估计，再用亏损落在 $[0,2]$ 内，可得一致误差至多为 $2M_0h/P_0$。周期时长以及每周期的门数、角长和增益总量均保持不变。

对于预定步长 $h$，先伸长至 $P_h=h\lceil P_0/h\rceil$，再移门。新增的一致误差至多为 $2Hh/(\tau P_0)+2M_0h/P_h$。对所有足够小的 $h$，该误差都落在容差余量内。三项率均乘以趋于一的 $P_0/P_h$。沿步长趋于零的序列，先使用固定周期，直到网格细到足以满足下一个所选近似周期的余量，再改用下一周期。这就得到所述代价和增益的极限。

在守卫条件下，整数顶点具有固定的正整数平方范数，归一化之前的点积都是整数，故循环增益总量 $W$ 为有理数。增益为 $g$、长度为 $N_0$ 个时钟步的周期满足 $gh=W/N_0$。反之，固定一个具有精确正增益的守卫周期，在相容步长下，$P_0/h=W/(gh)$ 为有理数。将周期重复该比值分母所给出的次数，所得长周期恰好适配网格，移门之前的归一化相位律保持不变。耦合界中的门数和周期时长按同一倍数增大，因此原间距和容差余量仍可使用。移门保持精确增益 $g$。沿序列依次选择更精确的周期，即得所述结论。零增益时，在任何足够小的网格上通过伸长和移门仍可精确达到零。

**网格强制的误差。** 相位在完整时间圆周上均匀分布时，对整数 $k$ 和 $0\le\theta<1$，时差 $(k+\theta)h$ 的期望亏损等于时差 $kh$ 和 $(k+1)h$ 处亏损的线性插值。这是因为相位由均匀选取的网格编号与独立的步内均匀偏移组成。两个观测时刻之间跨过 $k$ 步或 $k+1$ 步，概率分别为 $1-\theta$ 和 $\theta$。所以亏损在相邻网格点之间为仿射函数，且在零处为零。

即使网格点取值可以任意设定，对于充分小的 $h$，这类函数在 $[0,H]$ 上的一致逼近最小误差仍为 $d_h$。第一格给出[最小门间隔的仿射误差](appendix-a-native-rh-waist-length-optimum.md#sec-waist-minimum-gate-spacing)。最优直线的右端点为 $u(h)+d_h$，且

$$
d_h=\max_{0\le x\le h}\frac{h u(x)-x u(h)}{h+x}
   =\kappa r_*h+O(h^2),\qquad r_*e^{r_*}=e^{-1},\quad r_*>0 .
$$

在后续各格将 $u$ 的弦线上移 $d_h$，便与第一格的端点接合。对长度至多为 $h$ 的一格，比较在两端为零的抛物线可知，原弦差介于零和 $h^2\sup(-u'')/8$ 之间。靠近零而又在第一格以外时，$-u''=m'(x)/x\le2\kappa/h$。远离零时曲率有界。最后不足一格时，取到 $H$ 的弦，再将该直线延伸至下一网格点。于是后续每格的弦差都至多为 $\kappa h/4+O(h^2)<2d_h$，这里用到 $r_*>1/8$。上移后的弦线一致误差至多为 $d_h$，因此得到标量逼近的最优值。

因此充分小的 $h$ 下，每个周期网格律的误差都至少为 $d_h$。令 $\tau\downarrow0$，取 $\delta=m(a\tau)$ 且 $a\to a_0>0$。可行性迫使 $h\to0$。若 $h$ 有正下界，则所有亏损函数在某个公共初始区间上都是过原点的直线，而 $u$ 的严格凹性在那里给出固定的正误差下界。由于 $\delta/\tau\to\kappa a_0$，任何可行序列均满足

$$
\limsup_{\tau\downarrow0}\frac{h}{\tau}\le\frac{a_0}{r_*}.
$$

在预定网格上，实际的最小间距约束为 $h\lceil\tau/h\rceil$。特别是 $h<\tau$ 时，由[单门视窗的误差界](appendix-a-native-rh-waist-length-optimum.md#sec-waist-minimum-gate-spacing)，充分小的 $h$ 下误差至少为 $d_{2h}>d_h$。

### 零增益下的网格误差取等 {#sec-waist-finite-spacing-zero-grid-attainment}

**ARGUED.** 给定网格步长 $h$ 和规定最小门间距 $\tau$，记网格允许的最小间距为 $\ell=h\lceil\tau/h\rceil$。固定短视窗 $H$，令 $\ell$ 充分小。则在 $G=0$ 的单条合法周期轨道中，实数初始方向可达到全视窗一致误差 $d_\ell$。满足守卫的偶范数整数初始方向恰在 $u(\ell)+d_\ell\in\mathbb Q$ 时可达到该误差。这个结果刻画的是最小误差的取等。

每个门间距至少为 $\ell$，故[单门视窗下界](appendix-a-native-rh-waist-length-optimum.md#sec-waist-minimum-gate-spacing)给出误差至少为 $d_\ell$。要取得等号，令 $m=\lceil H/\ell\rceil$，在步长为 $\ell$ 的网格上取上一节的上移弦线。于是 $y_0=0$，视窗内的其余节点为 $y_k=u(k\ell)+d_\ell$。若末格不完整，将止于 $H$ 的上移弦线延伸至完整右节点 $m\ell$，以定义 $y_m$。有符号误差取目标减去插值亏损。各节点增量严格为正且严格递减，最后的外推增量也由严格凹性满足此条件。第一项多出 $d_\ell>0$，其余增量的严格次序由 $u$ 的严格凹性保证。固定 $y_1$，将 $y_2,\ldots,y_m$ 同时略微下移。很小的下移量保持两个严格的增量条件。下一格的左端误差仍为 $-d_\ell$，右端误差严格大于 $-d_\ell$。由凹性，整格误差仍至少为 $-d_\ell$，其余各格也一样。由上一节后续各格的弦差严格小于 $2d_\ell$，下移量足够小时，第一格之后的误差都严格小于 $d_\ell$。因而 $y_2,\ldots,y_m$ 仍可在一个开邻域内调整，同时保持这些增量条件和误差上界。

使用[同一个可逆原生门边](#sec-waist-finite-spacing-periodic-recovery)。当参数 $t$ 在 $(0,T)$ 内变化时，其一步亏损 $D_0(t)$ 连续取遍 $(1/2,1)$。实数初始方向可先选有理数 $q_1\in(y_1,2y_1)$，再取一步亏损 $D=y_1/q_1$。若 $y_1$ 为有理数且要求整数守卫，则选有理 $t$，此时 $D=D_0(t)$ 与 $q_1=y_1/D$ 都是有理数。设 $q_0=0$，取有理 $q_2,\ldots,q_m$ 充分接近调整后的 $y_k/D$，使节点 $Dq_k$ 仍在上述开邻域内。还可令 $q_m<1/2$。因为 $u'$ 在 $H$ 附近有界，末格外推至多增加 $O(\ell)$，而 $u(H)<1/4$、$d_\ell\to0$ 且 $D>1/2$。

记 $a_k=q_k-q_{k-1}$（$1\le k\le m$），$a_{m+1}=0$。为构造所需的有限字频率，以权重 $2k(a_k-a_{k+1})$ 选取长度为 $k$ 格的分块律。各块标签为独立公平二值，分块起点在模 $k$ 意义下均匀。各权重为正有理数，总和为 $2q_m<1$，剩余权重分给常值律。对长度为 $k$ 格的块，相距 $j$ 格的标签以概率 $\min(j/k,1)/2$ 不同。加权后的不匹配概率为

$$
\sum_{k=1}^m\min(j,k)(a_k-a_{k+1})=q_j\qquad(0\le j\le m).
$$

等式由对 $j$ 取相邻差得到，右侧差为 $a_j$。长度为 $m+1$ 的每种二值块具有有理概率，因为每个给定的分块起点只涉及有限个独立公平标签。长度一的分块律有正权重，故每种块的概率都为正。

将这些概率乘以公分母，作为二值串有向多重图的边重数。每条长度为 $m+1$ 的边从其长度为 $m$ 的前缀指向同长后缀。平稳性使每个顶点的入度与出度相同。因为每个块都出现，从任一顶点逐位添上另一顶点的各位便得到一条通路。欧拉回路由此给出一条循环二值字，其块频率精确等于所构造的概率。每当字中的标签变化，就沿可逆原生门边切换。门之间至少隔 $\ell$，首尾接合在内的每一对相邻门都互为逆门，故 $G=0$。该轨道位于步长 $h$ 的网格上，因为 $\ell/h$ 为整数。在时差 $j\ell$ 处，均匀相位的期望亏损正是 $Dq_j$，格内按步长 $\ell$ 线性插值，所以全视窗误差恰为 $d_\ell$。

反过来，达到 $d_\ell$ 的轨道在第一格的右端点值必须等于 $u(\ell)+d_\ell$。在 $\ell$ 处的误差给出这个上界，而在 $d_\ell$ 公式的一个内部最大点处，误差给出同值下界。该端点值为正，轨道因而非常值，任一门的周期重复表明周期是 $h$ 的整数倍。满足整数守卫时，每个顶点具有相同的正整数平方范数。由于 $\ell/h$ 为整数，均匀相位下时差 $\ell$ 处的期望亏损是有限多个有理亏损的平均值。因此 $u(\ell)+d_\ell$ 必须为有理数。

### 整数守卫下的误差下确界与周期长度 {#sec-waist-finite-spacing-zero-grid-period}

**ARGUED.** 仍取固定短视窗 $H$ 与充分小的有效门距 $\ell=h\lceil\tau/h\rceil$。整数守卫零增益周期轨道的一致误差下确界总为 $d_\ell$。当 $\ell$ 在实数区间内连续变化时，整数守卫下能取等的门距构成可数稠密集，其补集也稠密。允许额外误差 $\varepsilon>0$ 时，取上节可逆门边中任一固定有理参数对应的亏损 $D$，令 $m=\lceil H/\ell\rceil$，就能在 $\max(m+1,\lceil 7Dm^2/\varepsilon\rceil)$ 个有效网格时隙内构造一条达到该误差界的周期轨道。

取上节略微下移后续节点的亏损向量，将其各节点除以 $D$ 得到 $q_j$。在允许额外误差时，第一个非零节点也可以近似。令 $q_0=0$、$a_j=q_j-q_{j-1}$、$a_{m+1}=0$ 和 $b_k=a_k-a_{k+1}$。上节的严格增量性质给出 $b_k>0$ 与 $q_m=\sum_{k=1}^m kb_k<1/2$，取相邻差也给出 $q_j=\sum_{k=1}^m b_k\min(j,k)$。这里二值循环字在时差 $j$ 的不匹配比例，是将字循环移位 $j$ 位后发生不匹配的位数除以周期长度。

对每个 $k$ 取使 $p_k=2^{r_k}-1>\lceil m/k\rceil$ 成立的最小整数 $r_k$。在有限域 $\mathbb F_{2^{r_k}}$ 中取乘法群生成元 $\alpha$ 和到 $\mathbb F_2$ 的非零线性泛函 $L$，用 $L(\alpha^t)$ 在 $0\le t<p_k$ 形成二值循环字。非零标签移位 $s\bmod p_k$ 的不匹配条件为 $L((1+\alpha^s)\alpha^t)=1$。乘以 $1+\alpha^s$ 排列非零域元素，故不匹配比例为 $\sigma_k=2^{r_k-1}/p_k>1/2$。将各位重复 $k$ 次得长度 $T_k=kp_k\le5m$ 的循环字，其中上界来自 $p_k\le2\lceil m/k\rceil+1$。移位 $j$ 涉及两个标签移位 $\lfloor j/k\rfloor$ 和 $\lceil j/k\rceil$，其比例由 $j$ 除以 $k$ 的余数决定。两者均小于 $p_k$。当 $j<k$ 时，只有比例 $j/k$ 的位置用到非零移位。故对 $0\le j\le m$，不匹配比例为 $\sigma_k\min(j/k,1)$。

给定整数 $P>m$，将每类字连放 $\lfloor Pkb_k/(\sigma_k T_k)\rfloor$ 个完整周期，余下位填零，共用 $P$ 位。各类的理想权重 $kb_k/\sigma_k$ 之和小于 $1$，并以这些比例混合各类不匹配曲线可恰得 $q_j$。舍入损失至多 $\sum_k T_k/P\le5m^2/P$。依次连接整段并把末端接回起点后，仅跨越接合处的比较可能改变。每个接合处至多影响 $j$ 个起点，最多 $m+1$ 个接合处，故总误差至多 $7m^2/P$。用二值字控制同一可逆门边，令相位均匀，则各节点的亏损误差至多 $7Dm^2/P$，格内线性插值保持同一界，包含不完整的末格。每次换位沿原门或逆门，门距至少为 $\ell$，相邻门互逆，故 $G=0$。取所述 $P$ 后，再用上一节单门视窗下界即得下确界。

当这些 $q_j$ 为有理数且最小公分母为 $Q$ 时，还可用 $O(Qm^4)$ 位精确实现全部不匹配比例。任一精确周期长度必为 $Q$ 的倍数，因为 $Pq_j$ 是整数。以下构造使用半计数，即不匹配位数的一半。循环移位保持一的总数，故从零到一与从一到零的比较数相等，半计数为整数。对一列半计数 $C_0=0,C_1,\ldots,C_m$，展开为 $\min(j,k)$ 的线性组合时，系数为 $2C_k-C_{k-1}-C_{k+1}$（$k<m$）及 $C_m-C_{m-1}$（$k=m$）。对这个展开先取相邻差再取相邻差之差即可得到系数。

令 $R=2m(m+1)$、$S=m+2m^2(2R+m+1)$，取 $P=2Q\max(R,\lceil S/2\rceil)$。因 $b_k$ 和 $1-2q_m$ 均为 $1/Q$ 的正整数倍，目标半计数 $Pq_j/2$ 的各系数 $n_k=Pb_k/2$ 皆为整数且至少为 $R$，并有 $P(1-2q_m)\ge S$。第 $k$ 类的一个完整周期对半计数系数的贡献只在第 $k$ 项，等于 $A_k=p_k\sigma_k/2=2^{r_k-2}$，其中 $1\le A_k\le m+1$。这次取 $\lfloor(n_k-R)/A_k\rfloor$ 个该周期。已用长度至多 $\sum_k T_kn_k/A_k=P\sum_k kb_k/\sigma_k\le2Pq_m$，余下至少 $S$ 位先填零。

与分段各自循环时的半计数和比较，连接后第 $j$ 项的误差绝对值至多 $j(m+1)/2$。代入系数的相邻差公式，$k<m$ 时系数误差至多 $2k(m+1)\le R$，末项至多 $(2m-1)(m+1)/2\le R$。分段各自循环的第 $k$ 项系数介于 $n_k-R-A_k$ 与 $n_k-R$ 之间。因此拼接后的第 $k$ 项还缺整数 $d_k$，满足 $0\le d_k\le 2R+m+1$。在预留零段中先保留 $m$ 个零，再放入 $d_k$ 段长度为 $k$ 的连续一，每段后留 $m$ 个零。总长度至多 $S$。在 $j\le m$ 时，新增段不会与旧的一或其它新增段组成一对，首尾接合处也满足这一点。半计数等于一的位数减去移位后仍为一的位数，每段因此补上 $k-\max(k-j,0)=\min(j,k)$。修正后各时差的半计数恰为 $Pq_j/2$。取等时使用上节选出的有理节点即可应用此界，$Q$ 取决于全部归一化节点。后文的有限域构造给出更短的周期界，并证明超过给定的长度阈值后，各时差的不匹配半计数均为整数就足以实现全部节点。 [精确实现全部有理节点](#sec-waist-finite-spacing-rational-knots)

最后记 $y(\ell)=u(\ell)+d_\ell$。$d_\ell$ 是连续函数 $(u(s\ell)-s u(\ell))/(1+s)$ 在 $0\le s\le1$ 上的最大值，因而随 $\ell$ 连续。严格凹性使最大值为正，并使最大点位于 $0<s<1$。固定这样的 $s$ 后，分子的 $\ell$ 导数为 $s[u'(s\ell)-u'(\ell)]>0$。用较小门距的最大点去估计较大门距的最大值，可知 $d_\ell$ 严格递增，$y$ 也严格递增。由此 $y$ 将连续的门距区间同胚到其像区间，有理数的原像可数且稠密，无理数的原像也稠密。上一节的充要条件把两种原像分别识别为可取等与不可取等的门距。固定时钟下只允许步长的整数倍。

### 取等周期的上下界 {#sec-waist-finite-spacing-exact-period-bounds}

**ARGUED.** 固定同一短视窗 $H$，令有效门距 $\ell$ 充分小，记 $m=\lceil H/\ell\rceil$。选上述可逆门族中亏损为 $D$ 的整数守卫门边，设 $q_1=(u(\ell)+d_\ell)/D$ 为有理数，约分后分母为 $Q_1$。则有一条零增益周期轨道在全视窗恰好达到误差 $d_\ell$，周期至多为 $O_H(Q_1+m^{5/2})$ 个有效时隙。允许实数初始方向时，周期至多为 $O_H(m^{5/2})$ 个有效时隙。另一方面，任何达到该误差的合法周期轨道，其周期时长至少为 $2H-2d_\ell/u'(H)$。

#### 按曲率选取弦线节点

选常数 $C$ 使 $-u''(t)\le C/t$ 于 $0<t\le H$，这是上面短视窗曲率估计的直接后果。选 $0<a\le1/2$ 使 $Ca^2/8\le\kappa/4$。选取节点 $0,\ell$，之后从索引 $j$ 走到 $\min(m,j+\max(1,\lfloor a\sqrt j\rfloor))$，直到 $m$。在每段用弦线近似 $u$，末段若止于格内，则用止于 $H$ 的弦线延伸到 $m\ell$。后续一段从 $j\ell$ 起，跨 $w\ge2$ 格时，实际时差区间的长度至多 $w\ell$，故弦差至多 $Cw^2\ell/(8j)\le\kappa\ell/4$。只跨一格时，用本节前面的单格界 $\kappa\ell/4+O_H(\ell^2)$。该界也涵盖末段的实际部分。末段起点距 $H$ 至多 $O_H(\sqrt\ell)$，在此处 $u'$ 有界，延伸至下一格点增加的高度至多 $O_H(\ell)$。

后续弦线均上移 $d_\ell$，第一格用从零到 $u(\ell)+d_\ell$ 的最优直线。因为 $d_\ell=\kappa r_*\ell+O(\ell^2)$ 且 $r_*>1/8$，第一格之后的有符号误差距离上界 $d_\ell$ 至少 $\gamma\ell$，其中 $\gamma>0$ 可固定。取 $\eta=c\ell$，其中 $0<c<\min(\gamma/4,\kappa/12)$。把索引至少为二的所选节点下移 $\eta$。前三段均为单格，只有第二段的增量减少。对 $[\ell,3\ell]$，小 $\ell$ 时有 $-u''\ge\kappa/(6\ell)$，故第二和第三段斜率之差至少为 $\kappa/6$。这是把 $u'(s)-u'(t)\ge\kappa(t-s)/(6\ell)$ 对两个相邻格内的 $s,t$ 取平均所得。下移后第二段增量仍严格大于第三段，第一、第二段之间的差则增大。其余斜率在所选节点处仍严格递减且为正。

把修正后的线性函数在全部网格节点的值除以 $D$，得 $q_j$。沿用上节的系数 $q_j=\sum_k b_k\min(j,k)$。$b_k$ 只在内部所选节点和终点 $m$ 为正，且 $b_1\ge\eta/D$。因为 $D>1/2$、$4u(H)<1$ 且末节点的值为 $u(H)+O_H(\ell)$，可取常数 $\xi>0$ 使 $2q_m\le1-\xi$。设正系数个数为 $K$。当 $j\ge4/a^2$ 时，除可能截短的最后一步外，步幅 $w$ 满足 $a\sqrt j/2\le w\le j$，从而 $\sqrt{j+w}-\sqrt j\ge a/6$。加上有限个起始步及末步，得到 $K=O_H(\sqrt m)$。

#### 精确修正第一格

令 $P$ 为 $2Q_1$ 的倍数且 $P\ge C_Hm^2K$，取 $C_H\ge\max(44/(cH),11/\xi)$。沿用上节的有限域循环字，仅使用 $b_k>0$ 的类型。设理想半计数系数 $n_k=Pb_k/2$，预留量 $R=K+1$。第一类取 $\lfloor(n_1-R)/A_1\rfloor$ 个周期，其余类型各取 $\lfloor n_k/A_k\rfloor$ 个。由 $n_1\ge Pc\ell/2$ 和 $m\ell\ge H$，第一类的数量非负。分段占用长度至多 $2Pq_m$，其余用零补满。按类型把相同周期连放。在各段分别作循环比较时，时差 $j$ 的半计数较目标 $Pq_j/2$ 少至多 $R+\sum_k kA_k\le R+5mK/2$。将整段首尾接合至多有 $K+1$ 个接合处，故半计数改变至多 $j(K+1)/2$。

在时差一，目标 $Pq_1/2$ 是整数，故差额 $d$ 也是整数。预留量使 $d\ge0$，上述两界给出 $d\le 5mK$。在零段开头留 $m$ 个零，插入 $d$ 个单独的一，每个一后留 $m$ 个零，共需至多 $m+(m+1)d\le11m^2K$ 位，低于可用的 $P\xi$。这些一在时差 $1,\ldots,m$ 都没有相邻的一与之配对，包括首尾接合处，故各半计数都增加 $d$。第一格由此精确匹配。其余时差的半计数误差至多 $11mK$，故亏损误差至多 $22DmK/P\le\eta/2$。

因此索引二以后各节点的亏损相对上移弦线净下移 $\eta/2$ 至 $3\eta/2$，第一格端点保持精确。线性插值使下移量始终介于零与 $3\eta/2$，末段在 $H$ 截止时也成立。后续各段的弦差非负，故有符号误差至少为 $-d_\ell$。上界余量 $\gamma\ell$ 足以容纳净下移，所以误差恰为 $d_\ell$。按二值字沿原门边及逆门切换，门距至少为 $\ell$，且正增益为零。取满足条件的最小倍数 $P<C_Hm^2K+2Q_1$。实数初始方向可取 $D=L(u(\ell)+d_\ell)$，其中 $L=\lfloor 3/(4(u(\ell)+d_\ell))\rfloor$。小 $\ell$ 时 $1/2<D<1$，可在该门族实现。此时 $Q_1=L=O_H(m)$，因为 $u(\ell)+d_\ell\ge\ell u'(H)$。

#### 任何取等周期的时长

设周期时长为 $T_{\rm per}$，均匀相位的亏损为 $F$。常值轨道的误差至少为 $u(H)>d_\ell$，而非常值轨道有重复的门，故 $T_{\rm per}\ge\ell$。若 $T_{\rm per}\le H$，则 $F(T_{\rm per})=0$，但由短时差尖点估计，$u(T_{\rm per})\ge u(\ell)>d_\ell$，矛盾。若 $H<T_{\rm per}<2H$，在相位积分中平移积分变量并交换两个向量，可得 $F(H)=F(T_{\rm per}-H)$。因此 $u(H)-u(T_{\rm per}-H)\le2d_\ell$。凹性又给出 $u(H)-u(T_{\rm per}-H)\ge u'(H)(2H-T_{\rm per})$，得到时长下界。$T_{\rm per}\ge2H$ 时自然满足该界。对有效网格上的轨道，这要求周期至少有 $2H/\ell-O_H(1)$ 个有效时隙。 在同一门边上以二值字回放，若既约分数为 $q_1=A/Q_1$，有效时隙数还须为 $2Q_1/\gcd(A,2)$ 的倍数，因为第一格的不匹配位数 $Pq_1$ 为偶数。

### 二次周期上界与整数发射范数 {#sec-waist-finite-spacing-quadratic-periods}

**ARGUED.** 在同一短视窗内，固定亏损为 $D\in(1/2,1)$ 的可逆门边，记第一格必需的不匹配比例为 $q_1=(u(\ell)+d_\ell)/D$。凡是满足 $P\ge C_Hm^2$ 和 $Pq_1/2\in\mathbb Z$ 的整数 $P$，都能作一条零增益取等轨道的有效时隙周期。若 $q_1=A/Q_1$ 已约分，则存在 $O_H(Q_1+m^2)$ 个时隙的周期。若 $P_*=2Q_1/\gcd(A,2)\ge C_Hm^2$，该回放类的最小周期恰为 $P_*$。实数发射只需 $O_H(m^2)$ 个时隙。任何取等的整数守卫轨道，其共同平方范数 $N$ 与周期时长 $T$ 满足更强的必要界 $NT=\Omega_H(\ell^{-1/3}/(\log(1/\ell))^{2/3})$，适用于任意增益。

取[上一构造](#sec-waist-finite-spacing-exact-period-bounds)的修正插值。将节点归一化后有 $q_j=\sum_{k=1}^m b_k\min(j,k)$、$b_k\ge0$、$b_1\ge c\ell$ 和 $2q_m\le1-\xi$，其中 $\eta=c\ell$、$\xi>0$。固定第一格端点，其余节点的亏损扰动不超过 $\eta/2$ 时仍恰好达到 $d_\ell$，这也包括不完整的末格。下面构造这些时差的不匹配半计数。

对宽度 $k$，令 $n_k$ 为不小于 $m/k$ 的最小二次幂。取长度为 $n_k$、符号值为 $\pm1$ 的互补二元序列对 $A,B$。两段各自的非周期自相关之和，在移位零为 $2n_k$，其余移位为零。具体地，从 $(1),(1)$ 出发，将 $(A,B)$ 替换为 $(A\Vert B,A\Vert(-B))$，其中 $\Vert$ 表示连接。设原长度为 $n$，则这两段的系数多项式为 $A(z)\pm z^nB(z)$。各自与代入 $z^{-1}$ 的同一多项式相乘后求和，交叉项抵消，原和加倍。$z^s$ 的系数就是移位 $s$ 的两段非周期相关之和。 [Golay 的互补序列](https://doi.org/10.1109/TIT.1961.1057620)

把每一位重复 $k$ 次，每段长度变成 $kn_k\in[m,2m]$。在时差 $j=sk+r$、$0\le r<k$ 时，段内非周期相关包含 $k-r$ 份原移位 $s$ 的比较与 $r$ 份原移位 $s+1$ 的比较，每份只计两端都在段内的配对。因此在 $0\le j\le m$，两段拉伸后的非周期相关和为 $2n_k(k-j)_+$。

令 $R=3m+2$、$a_k=Pb_k/2-R\mathbf 1_{k=1}$。由 $m\ell\ge H$ 和 $b_1\ge c\ell$，取足够大的 $C_H$ 后各项非负。以 $a_k/n_k$ 舍入得到互补对数量 $r_k$，加权误差记为 $e_k=k(r_kn_k-a_k)$。若此前的误差和非负就向下取整，否则向上取整。每次误差的绝对值不超过 $2m$，且符号和此前的误差和相反或为零，故前缀和 $S_k=\sum_{i\le k}e_i$ 满足 $|S_k|\le2m$。令 $w_k=\min(j,k)/k$。对每个 $j\ge1$，分部求和给出 $E_j=\sum_k w_ke_k=w_mS_m+\sum_{k<m}(w_k-w_{k+1})S_k$。权重非负且总和为 $w_1=1$，故 $|E_j|\le2m$。

将每种宽度的 $r_k$ 对互补段依次列出，末尾放两个长度为 $L_1,L_2$ 的正号常值段。列表的段数为偶数。接在后面的第二份列表从第一段起交替保留和反转整段符号。由于每段长度至少为 $m$，在 $j\le m$ 时任一比较至多跨一个接合处。同一接合处在两份列表中的跨段相关贡献符号相反。末段接回首段的两个接合也一样，符号乘积分别为正和负。段内相关加倍。两份列表中的一个宽度 $k$ 的互补对占 $4kn_k$ 位，贡献相关 $4n_k(k-j)_+$。两个常值段占 $2(L_1+L_2)$ 位，贡献 $2(L_1+L_2-2j)$。周期长度减去相关再除以四，得到不匹配半计数 $C_j=j+\sum_k r_kn_k\min(j,k)$。

设 $P_0=2\lfloor P/2\rfloor$，令 $L_2=m$、$L_1=(P_0-4\sum_k r_kkn_k)/2-m$。互补段占用长度为 $4\sum_k r_kkn_k=2Pq_m-4R+4S_m$，因此 $L_1\ge\xi P/2-m-1/2$。双份字的长度是 $P_0$。若 $P$ 为奇数，在第一份的首个常值段内插入一个正号，切口两侧各有至少 $m$ 个正号。每个不超过 $m$ 的时差下，原先跨切口的比较全部匹配，取代它们的比较及新增位置的比较也匹配。远离切口的比较只需重编号。于是长度成为 $P$，半计数 $C_j$ 不变。

对 $j\ge1$，原半计数误差为 $C_j-Pq_j/2=j-R+E_j$。第一格差额 $d=R-1-E_1$ 为整数，介于 $m+1$ 和 $5m+1$。在第一份的首个正号常值段内翻转 $d$ 位，间隔至少 $m+1$ 位，并让每位在两侧距 $m$ 的位置仍落在该段。长度 $m+(m+1)d$ 足够，取足够大的 $C_H$ 即能容纳。对每个 $1\le j\le m$，翻转位置两侧的比较对象仍为正号，故每次翻转增加两次不匹配。修正后的第一格半计数精确，后续格的误差为 $j-1+E_j-E_1$，绝对值至多 $5m$。所以亏损误差至多 $10Dm/P\le\eta/2$。插值余量保证全视窗恰好取等，按可逆门边回放满足最小门距且正增益为零。结合上一节的整除条件与实数发射选择，即得周期界和最小周期。

#### 精确实现全部有理节点 {#sec-waist-finite-spacing-rational-knots}

**ARGUED.** 设 $m\ge1$，有理数列 $q_j=\sum_{k=1}^m b_k\min(j,k)$（$0\le j\le m$）满足 $b_k\ge0$ 及 $\xi=1-2q_m>0$。记 $L$ 为各 $q_j/2$ 的既约分母的最小公倍数，$H_m=\sum_{k=1}^m1/k$。每个满足 $L\mid P$ 和 $\xi P\ge(15/4)m^2H_m$ 的正整数 $P$ 都可作二元循环字的长度，使该字在全部指定时差上恰好实现不匹配比例 $q_j$。若 $q_1>0$，可令 $P$ 为该字的最小周期，长度不等式取等时也成立。若 $q_1=0$，每个实现字都是常值字，最小周期为一。循环移位保持一的总数，故不匹配数为偶数，所有精确周期均为 $L$ 的倍数。若 $L$ 本身达到阈值，它就是最短周期。若各 $q_j$ 的最小公分母为 $Q$，则 $L\le2Q$ 且 $\xi\ge1/Q$，取阈值以上首个 $L$ 的倍数便给出 $O(Qm^2(1+\log m))$ 的精确周期。

令 $M_j=Pq_j/2$、$N_k=Pb_k/2$。对 $k<m$ 有 $N_k=2M_k-M_{k-1}-M_{k+1}$，且 $N_m=M_m-M_{m-1}$，故 $N_k$ 为非负整数。我们为各宽度 $k$ 分别构造半计数 $N_k\min(j,k)$。每段循环字起首都留有至少 $m$ 个零，拼接时跨接合处的比较仍以零为终点，与原段首尾相接时相同。按一到零的次数计半计数，故各段贡献可加。在接合处增加任意个零也保持半计数。一个由 $m$ 个零和 $k$ 个一组成的段，对每个 $j\le m$ 贡献 $\min(j,k)$。若所有 $N_k=0$，直接用常值字即可。

固定宽度 $k$，令 $u=m/k$、$h=\lceil u\rceil$。取阶为 $p\ge h$ 的有限域，其中 $p$ 是素数幂。设 $0\le r\le\min(\lfloor p/2\rfloor,p-h)$。在 $\mathbb F_{p^2}$ 取乘法生成元 $g$ 和到 $\mathbb F_p$ 的非零线性泛函 $f$，以 $f(g^i)$ 为一周期上的标签。挑选 $r$ 个前 $h$ 位未出现的标签，并把属于该集合的位置标为一。对 $1\le s\le h$，$f(x)$ 与 $f(g^sx)$ 线性独立。若后者是前者乘以 $a\in\mathbb F_p$，则 $f((g^s-a)x)=0$ 对每个 $x$ 成立，只能有 $g^s=a$。但 $g^s$ 属于 $\mathbb F_p^\times$ 当且仅当 $p+1\mid s$。故每对标签在扩域上恰出现一次，遍历非零元只少了 $(0,0)$，不影响一到零的计数。每个非零移位 $s\le h$ 的半计数都是 $r(p-r)$。

将每位重复 $k$ 次，开头至少有 $kh\ge m$ 个零。时差 $j$ 按余数分配给相邻两个标签移位，零移位贡献为零，其余至多为 $h$。因此所得段贡献 $r(p-r)\min(j,k)$，长度为 $k(p^2-1)$。它与 $4kr(p-r)$ 的长度差为 $k((p-2r)^2-1)$。特别地，若 $p\ge2h$，取 $r=\lfloor p/2\rfloor$ 可用至多 $4kU$ 位实现 $U=\lfloor p^2/4\rfloor$ 个系数单位。

下面以 $k$ 为单位计算填满 $N_k$ 时超过 $4kN_k$ 的长度 $E_k$。若 $u\le3$，单独的连续一段每个单位只多用 $u-3\le0$，全部用这种段即可。若 $u>3$，先取 $p_0\in[2h,5h/2]$，用尽可能多的系数为 $U=\lfloor p_0^2/4\rfloor$ 的段，留下 $R<U$。任意实数 $x\ge7$ 的区间 $[x,5x/4]$ 内有素数幂。对 $7\le x\le25$ 可依次用 $7,8,9,11,13,16,19,23,27$，相邻比均不超过 $5/4$。对 $x>25$，长浦的定理给出 $x$ 和 $6x/5$ 之间的素数。 [Nagura 1952，第 177 页](https://doi.org/10.3792/pja/1195570997)

对 $h=4,5,6$ 分别取 $p_0=8,11,13$，故 $R\le41$。用单独的一段补齐时 $E_k\le41(u-3)\le(41/12)u^2$，最后一步来自 $(u-6)^2\ge0$。若 $h\ge7$ 且 $R>0$，当 $R<h^2$ 时取 $p\in[x,5x/4]$，$x=h+R/h$。否则取 $p=p_0$。前一种情形有 $p\ge h+R/h\ge2\sqrt R$，后一种情形由 $R<U$ 得 $p^2>4R$。令 $\Delta=\sqrt{p^2-4R}$、$\alpha=(p-\Delta)/2$。若 $p\ge2h$，则 $\alpha\le p/2\le p-h$。若 $p<2h$，则 $(p-h)h\ge R$，由 $y(p-y)$ 在 $[0,p/2]$ 上单调递增，仍有 $\alpha\le p-h$。取 $r=\lfloor\alpha\rfloor$，先用一个系数为 $r(p-r)$ 的段（若 $r=0$ 则省去），再用 $d=R-r(p-r)$ 个单独的一段。若 $\alpha$ 为整数，则 $d=0$，否则 $d\le p-2r-2<\Delta$，因为下一个整数的系数为 $(r+1)(p-r-1)$。这里 $R$ 为整数且不超过 $\lfloor p^2/4\rfloor$，所以 $\alpha\le\lfloor p/2\rfloor$，所用下一整数仍在递增区间内。

当 $R<h^2$ 时，令 $z=R/h^2$，有 $\Delta^2/h^2\le(25/16)(1+z)^2-4z\le9/4$，第二步由凸性及 $[0,1]$ 两端的值给出。$R\ge h^2$ 时，由 $p_0\le5h/2$ 也有 $\Delta\le3h/2$。因 $p-2r<\Delta+2$，$h\le u+1$ 且此处 $u>6$，得
$$
E_k\le \Delta^2+(u+1)\Delta+3
\le(15/4)(u+1)^2+3
\le(15/4)u^2+9u.
$$
余数为零时无需增加任何段。将各宽度用去的长度相加，基数为 $4\sum_k kN_k=2Pq_m$，增加量至多为 $(15/4)m^2\sum_{k<m/3}1/k+(3/2)m^2$。后一项来自 $k<m/6$ 的宽度数至多为 $m/6$。省略的调和和至少为 $2/3$，因为其中至少有 $2m/3$ 项，每项至少为 $1/m$。所以各段总长至多为 $2Pq_m+(15/4)m^2H_m-m^2\le P-m^2$。当 $q_1>0$ 时，每段都含有一位一并以至少 $m$ 个零开头。将各循环段的每个零段截短至多 $m$ 位，从一段恰长 $m$ 的零段开头读起。跨越被截短零段的一位间正向距离仍大于 $m$，因此截短保留指定时差的重叠与半计数。把各段相接，并把剩余的零集中补在一处接缝。这里至少补入 $m^2$ 个零，使这处零段成为唯一最长的零段。任一周期平移必须固定其起点，所以最小周期为 $P$。所有时差的半计数恰为 $M_j$。沿可逆门边按该字回放，均匀相位亏损在节点上为 $Dq_j$，格内线性插值，正增益为零。

整除条件单独使用会失败。例如取 $t\equiv2\pmod4$、$P=6t$、$m=3t$，并令 $q_j=1/3$ 对 $1\le j\le m$ 成立。此时 $L=6$ 整除 $P$，但半计数关于 $j$ 和 $P-j$ 对称，所以每个非零移位的半计数都须为 $t$。若循环字中有 $w$ 个一，把所有非零移位的一到零次数相加，得 $w(P-w)=(P-1)t$，即 $(w-3t)^2=t(3t+1)$。右侧模四为二，与平方数的余数矛盾。

#### 循环周期的谱约束与稀疏判据 {#sec-waist-finite-spacing-sparse-periods}

**ARGUED.** 完整循环时差约束傅里叶系数的范数，在二阶和三阶频率上分别给出整数平方与艾森斯坦范数检验。稀疏半计数还可由短二进制图样给出精确拼接判据。设二进制字 $x_i$ 的下标模整数 $P\ge2$ 计算，记总一位数 $w=\sum_i x_i$，自相关 $A_x(j)=\sum_i x_ix_{i+j}$。失配半计数为 $M_j=w-A_x(j)$。给定非负整数 $N_k$，要求在 $0\le j\le m$ 有 $M_j=\sum_{k=1}^K N_k\min(j,k)$，其中 $1\le K\le m$。

**完整循环时差。** 设 $m\ge n=\lfloor P/2\rfloor$，将各宽度按 $r=\min(k,n)$ 合并，记 $H_r=\sum_{\min(k,n)=r}N_k$。有 $M_{P-j}=M_j$，故前 $n$ 个正时差已确定一整周期的数值。由 $r\le n$，连续 $r$ 个一所成区块在时差 $0\le j<P$ 的自相关为 $r-\min(r,j,P-j)$。因此 $A_x(j)$ 与按 $H_r$ 加权的区块自相关之和相差常数 $w-\sum_r rH_r$。对任意非平凡 $P$ 次单位根 $z$，此常数的傅里叶系数为零。展开自相关的变换即得

$$
\left|\sum_i x_i z^i\right|^2
=\sum_{r=1}^n H_r\left|\sum_{h=0}^{r-1}z^h\right|^2 .
$$

对整周期的半计数求和，还得 $w(P-w)=\sum_r H_r r(P-r)$。当 $P$ 为偶数时，取 $z=-1$，即知奇数宽度的系数之和必须等于偶位与奇位上一位数之差的平方。当 $3\mid P$ 时，取本原三次单位根。若 $a,b,c$ 是模三余数类的一位数，则 $\sum_{3\nmid r}H_r=(a-c)^2-(a-c)(b-c)+(b-c)^2$。

取偶整数 $g\ge2$，令 $p=4g^2+4g-1$、$P=gp$、$m=P/2$，并在全部正时差 $j\le m$ 指定 $M_j=t=2g^2$。失配率 $q_j=2t/P$，$q_j/2=2g/p$ 的约分分母为 $L=p$。周期与分母的比 $P/L=g$ 无界，且 $1-2q_m=(4g^2-4g-1)/p>0$。重量方程 $w(P-w)=t(P-1)$ 的两个根为整数 $g(2g+1)$ 与 $P-g(2g+1)$。交替频率却要求 $2g^2$ 是整数平方，因而排除了该周期。

**稀疏半计数。** 设 $T=M_m=\sum_k kN_k\ge3$，$P>m$，$m\ge6T$，$m\ge2K-2$ 且 $\min(2m,P-1)>T(T+1)$。精确实现存在当且仅当存在一组允许重复的短图样。每个图样首尾均为一，含首尾的跨度 $s\le K$。所有图样总一位数为 $T$。对 $1\le j<K$，图样内部时差 $j$ 的一到一计数之和为 $T-M_j$。所有图样的 $s+m$ 之和至多为 $P$。

为证必要性，若有需要就把全字取反，使 $w\le P/2$。由于两个失配方向在各时差的次数相同，半计数保持不变。记 $c=w-T\ge0$。长度为 $m$ 的滑动窗口重量 $U_i=\sum_{h=0}^{m-1}x_{i+h}$ 的增量为 $x_{i+m}-x_i$，有 $T$ 次单位上升和 $T$ 次单位下降。其极差至多 $T$，均值 $mw/P\le m/2$，故最大值至多 $m/2+T$。从一位出发数遍窗口内部的配对，得到

$$
(m-1)c\le\sum_{j=1}^{m-1}A_x(j)
=\sum_i x_i(U_i-1)\le w(m/2+T-1).
$$

于是 $w\le(m-1)T/(m/2-T)<3T$。若 $c\ge1$，则 $c<2T\le T(T-1)$，故 $w(w-1)-cT(T+1)=(c-1)(c-T(T-1))\le0$。但 $\{\pm1,\ldots,\pm m\}$ 给出的 $\min(2m,P-1)$ 个不同非零余数各有自相关至少 $c$。其总和至多为 $w(w-1)$，与严格计数假设矛盾。所以 $w=T$。

时差 $K$ 至 $m$ 的自相关均为零，相邻一位沿正向的间距因而小于 $K$ 或大于 $m$。若若干小间距的和首次达到 $K$，该和落入 $[K,2K-2]\subseteq[K,m]$，矛盾。由于整周期长度 $P>m$，至少有一处长间距。$K=1$ 时每处间距都长。沿长间距切开，便得到各跨度至多 $K$ 的图样，图样之间至少有 $m$ 个零。反过来，在每个图样后接 $m$ 个零，余下的零全补入同一间隙。跨过任一分隔零段的一到一配对需要至少 $m+1$ 的时差，首尾相接亦然。因此 $K\le j\le m$ 时 $A_x(j)=0$，较短时差则由图样内部计数精确给出。

当 $K=3$ 时，图样 $1,11,111,101$ 在 $(N_1,N_2,N_3)$ 坐标的贡献分别为 $(1,0,0),(0,1,0),(0,0,1),(3,-2,1)$，由重量及时差一、二的一到一计数换算得到。若 $101$ 出现 $d$ 次，其余三种各出现 $N_1-3d,N_2+2d,N_3-d$ 次，故 $0\le d\le\min(N_3,\lfloor N_1/3\rfloor)$。总跨度为 $T+d$，图样数为 $N_1+N_2+N_3-d$。因此上述假设下的精确容量条件是

$$
P\ge T+m(N_1+N_2+N_3)
-(m-1)\min(N_3,\lfloor N_1/3\rfloor).
$$

例如取 $m=36$ 和 $(N_1,N_2,N_3)=(3,0,1)$。在上述范围内最短周期为 $115$ 位，由图样 $101,11,11$ 各接 $36$ 个零达到。若用三个单独的一和一段连续三个一，则需要 $150$ 位。

严格计数条件的边界确实会失效。在 $\mathbb Z/133\mathbb Z$ 中取一位集合 $\{0,1,3,12,20,34,38,81,88,94,104,109\}$。该集合的 $66$ 对 $a<b$ 给出 $\min(b-a,133-b+a)$，恰为 $1$ 至 $66$ 各一次。所以每个非零有序差恰出现一次。到 $m=66$ 的每个正时差均有半计数 $T=11$。此时 $\min(2m,P-1)=132=T(T+1)$，单点图样需要 $737$ 位，而原字仅有 $133$ 位。

对上文的固定可逆边，取 $M_j=Pq_j/2$ 即可应用这些判据。每个实现字在均匀相位下沿该边回放，得到时差亏量 $Dq_j$，正部增益为零。稀疏判据由此也判定了该固定边上给定时钟周期的可行性。

#### 任意整数取等轨道的下界

记 $J$ 为一周期内改变状态的门数。每次门的亏损至少为 $1/N$，因为未归一化的点积是严格小于 $N$ 的整数。第一格的取等公式给出 $J/(NT)\le (u(\ell)+d_\ell)/\ell=O_H(\log(1/\ell))$。由上一节的时长下界，对足够小的 $\ell$ 有 $T>H$。在 $(0,T)$ 内，均匀相位亏损 $F$ 在两个依次出现的非零门时刻差之间为仿射函数，时刻差按周期 $T$ 取模。每个重叠段中的状态对固定，端点为固定门时刻或随时差平移的门时刻，故段长的斜率为整数。亏损斜率于是落在 $a\mathbb Z$，其中 $a=1/(NT)$，折点至多 $J(J-1)$ 个。

取固定紧区间 $I\subset(0,H)$，在其上 $0<\mu\le-u''\le M_1$。短时差尖点估计保证这样的区间存在。若在 $I$ 的一段长度为 $s$ 的子区间上 $F$ 为仿射函数，则 $u$ 的中点弦差至少为 $\mu s^2/8$，而一致误差给出上界 $2d_\ell$。覆盖 $I$ 至少需要 $|I|\sqrt{\mu}/(4\sqrt{d_\ell})$ 个仿射段，故 $J=\Omega_H(\ell^{-1/4})$。结合门率上界，$NT$ 在取等轨道上统一趋于无穷。

$u'(I)$ 的长度为固定正数。$a$ 充分小时，其中完整格的中间一半合计长度至少为像区间长度的四分之一。由于 $u'$ 的 Lipschitz 常数至多为 $M_1$，这些子区间在 $I$ 的原像总长度有固定正下界。严格单调性使原像由 $O_H(1+1/a)$ 段组成。再以 $F$ 的折点细分，每段上 $u-F$ 的导数同号，绝对值至少为 $a/4$。一致误差使每段长度至多 $8d_\ell/a$，因此 $1\le C_Hd_\ell NT(J^2+1+NT)\le C'_Hd_\ell (NT)^3(\log(1/\ell))^2$。由 $d_\ell=\Theta_H(\ell)$ 即得该下界。换成有效网格上的时隙数就是 $NP=\Omega_H(m^{4/3}/(\log m)^{2/3})$。

若基础时钟周期有 $B=T/h$ 个时隙，记第 $j$ 格的整数状态为 $v_j$，令 $k=\ell/h$。由取等，时差 $\ell$ 的均匀相位平均给出 $NB(u(\ell)+d_\ell)=\sum_{j=0}^{B-1}(N-v_j\cdot v_{j+k\bmod B})$。右侧为整数，故 $N(u(\ell)+d_\ell)$ 的既约分母整除 $B$。

#### 363 个观测时差的有限域构造 {#sec-waist-finite-spacing-period-729}

**ARGUED.** 固定合法的可逆边与时钟。对 $0\le j\le363$，指定失配率 $q_j=2M_j/P$，其中 $P=729$ 且 $M_j=14\min(j,1)+2\min(j,7)$。任一实现周期都是 $P$ 的倍数，周期 $P$ 无法实现。存在最小周期恰为 $21P=15309$ 的字，$21P$ 的每个正整数倍也都是某个实现字的最小周期。所有实现字中的最短周期介于 $2P$ 和 $21P$ 之间。长为 $2P$ 而取补后重量为 $58$ 的字不能实现这些观测，重量 $59$ 没有判定，见[原观测窗的周期构造](appendix-a-native-rh-waist-period-certificates.md#sec-waist-prime-power-period-witnesses)。

对长度为 $L$、重量为 $W$ 的循环字 $x$，记 $A_x(j)=\sum_i x_i x_{i+j}$ 及 $H_x(j)=W-A_x(j)$。于是 $H_x(j)$ 数从一到零的比较，$2H_x(j)/L$ 是失配率。第一时差要求 $H_x(1)=16L/729$，故 $P\mid L$。

在 $L=P$ 时，可取反使 $W\le364$ 而保持 $H_x$。平台给出 $W=28+c$，其中 $c\ge0$。计及反射后，唯一未观测的时差是 $364$。以 $H_x(364)=28$ 补齐的参考轮廓，半计数总和为 $28P-112$。长度为 $k$ 的连续一位块在时差 $j$ 的半计数是 $\min(j,k,P-j)$，其总和为 $k(P-k)$，这里 $k=1,7$。参考轮廓是十四份宽度一与两份宽度七的轮廓之和。实际总和为 $W(P-W)$，故

$$
2(H_x(364)-28)=(c-1)(672-c).
$$

若 $c=0$，右边为 $-672$，左边至少为 $-56$。若 $2\le c\le336$，右边大于 $2c$，而 $H_x(364)\le W$ 给出左边至多为 $2c$。因此 $c=1$，全部半计数均为偶数。在特征二下，令 $X(z)=\sum_i x_i z^i$。对任一 $P$ 次单位根 $\zeta$，自相关多项式的值为 $X(\zeta)X(\zeta^{-1})$。其各项系数皆与 $W$ 模二同余，故在每个非平凡单位根处取零。从 $2\equiv-1\bmod3$ 出发，逐级立方给出 $2^{243}\equiv-1\bmod729$。于是 $X(\zeta^{-1})=X(\zeta)^{2^{243}}$，从而 $X$ 在 $728$ 个互异的非平凡根上取零。其次数至多为 $728$，因此 $X$ 只能为零或 $1+z+\cdots+z^{728}$。两者均与 $W=29$ 矛盾。

下表两行给出实现字的两段。每行在 $\mathbb F_p[u]/(u^2-d)$ 中取 $G=1+gu$，置 $h=\lceil363/k\rceil$，以 $S$ 为标记集合。按 $0\le i<p^2-1$ 依次求 $G^{e(t+i)}$ 的常数项，恰在常数项属于 $S$ 时写一。接上补段，补段只在 $a\in B$ 所对应的位置 $h+(p+1)a$ 取一，从零编号并在最后一位一处结束。将合成段的每一位扩展为 $k$ 位。在所得循环中把每个零段截短至多 $363$ 位，并从一个达到该长度的零段开头读起。

| $k$ | $p$ | $d$ | $g$ | $e$ | $t$ | $S$ | $B$ | 截短后的长度 |
|---:|---:|---:|---:|---:|---:|---|---|---:|
| 1 | 97 | 5 | 6 | 235 | 26 | 31, 33, 37 | 0, 2–10, 12, 13 | 10922 |
| 7 | 19 | 2 | 9 | 7 | 5 | 2, 10 | 0, 1, 2, 4, 5, 7, 8, 10 | 4289 |

表中的 $2$–$10$ 包含两端。两个域均满足非平方检验 $d^{(p-1)/2}=-1$。对第一行的 $q\in\{2,3,7\}$ 与第二行的 $q\in\{2,3,5\}$，生成元检验 $G^{(p^2-1)/q}\ne1$ 均成立。两行均有 $\gcd(e,p^2-1)=1$。$G^i$ 的常数项 $b_i$ 满足 $b_0=b_1=1$ 及 $b_{i+2}=2b_{i+1}+(dg^2-1)b_i\bmod p$。乘数 $dg^2-1$ 模 $97$ 为 $82$，模 $19$ 为 $9$。按 $e(t+i)\bmod(p^2-1)$ 读取的前 $h$ 个标签，两行均无标记。

当正时差 $s\le h$ 且 $p+1\nmid s$，由上文有限域论证，以 $G^e$ 为生成元的两个标签泛函独立。第一段的重量为 $p|S|$，在这些时差的重叠数为 $|S|^2$。在 $s=(p+1)v$ 时，后一标签是前一标签乘以 $(G^{p+1})^{ev}$。两行的标量 $G^{p+1}$ 分别为 $15$ 和 $10$。第一行的 $v=1,2,3$ 与第二行的 $v=1,2$ 下，乘得的标签集合均与 $S$ 不交，故第一段的重叠数为零。补段只在这些倍数时差有重叠，重叠数等于 $B$ 内差为 $v$ 的配对数，分别为 $9,9,9$ 和 $4,4$。两段都以 $h$ 个零开头，所考察的时差没有跨接缝的一位配对。故合成段在不超过 $h$ 的每个正时差的重叠数都是 $|S|^2$。扩展前，两行的半计数在这些时差分别恒为 $291+12-9=294$ 和 $38+8-4=42$，在零时差均为零。

扩展后，时差 $j=ak+b$、$0\le b<k$ 的半计数是扩展前时差 $a$ 的半计数乘 $k-b$ 与时差 $a+1$ 的半计数乘 $b$ 之和，$b=0$ 时只用首项。至时差 $363$，两段分别贡献 $294\min(j,1)$ 和 $42\min(j,7)$。跨越被截短零段的一位间正向距离，在截短前后都大于 $363$，因而截短保留这些计数。将上述循环中相邻一位之间每个零段的 $1+\min(\text{零段长度},363)$ 相加，得到两段的长度 $10922$ 与 $4289$。每段以 $363$ 个零开头，并在一位一处结束。

取任意整数 $r\ge1$，将两段各取 $r$ 份依次相接，并在最后一处接缝补 $98r$ 个零。每处接缝至少有 $363$ 个零，所以已观测时差的半计数相加为 $21rM_j$，而总长度为 $21rP$。最后一处接缝形成全循环唯一最长的零段，长度为 $363+98r$。任一周期平移必须固定其起点，故最小周期就是全长。按前面的可逆回放构造取均匀相位，即得到指定失配率及节点之间的仿射插值。

### 从三点奇偶读数恢复中点 {#sec-waist-clock-three-point-parity}

构造出整数时钟周期后，再看固定可逆门边上的反问题。一个过边可把左、右两个四元数作用按不同次序执行。这两种次序到达同一端点，但可以经过不同的中点。已知端点字时，过边位置也已知。以下结果给出恢复中点所需的二值读数数目，并允许过边指示量的频谱有零点。[原生时钟校准与精确回放](https://github.com/the-omega-institute/trureturing-experiments/blob/61c7a4fde7f579d42394f75d6441b0f7eebce221/experiments/omega-waist-triple-period/calibrated-clock.md#recovering-ten-crossing-midpoints-with-six-pair-readings)

设粗周期 $p=4\cdot3^m$，其中 $m\ge1$，过边支撑为 $S\subseteq\mathbb Z/p\mathbb Z$。每个过边有一个二值中点标签 $\ell_i$。粗位移 $a,b$ 对应奇相位的微步偏移 $(0,2a,2b)$，读数为

$$
G_a(b)=\#\{i:\ i,i+a,i+b\in S,\ \ell_i\ne\ell_{i+a}\}.
$$

在校准原生门边上，恰在前两态为不同中点时，二者的有符号 Gram 亏损为 $4/7$。在这一条件下，第三态为中点当且仅当第一态到第三态的亏损属于 $\{0,4/7\}$。因此 $G_a(b)$ 可以从同一条历史的相位分辨三点统计中直接取出。

::: {.theorem #thm-ou-native-clock-three-point-parity title="循环时钟的三点奇偶恢复" status="written-proof" proof="pf-ou-native-clock-three-point-parity" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Three-point parity recovery on a cyclic clock, opening statement" request="https://github.com/the-omega-institute/trureturing-requests/issues/4481"}
设 $S$ 中恰有两个或四个点在位移 $p/2$ 处没有伙伴。所有 $G_a(b)$ 的奇偶性决定 $S$ 上的标签，唯一自由度是同时交换两种标签。

若已知每组对跖配对的两个标签不同，记配对和无伙伴点的总数为 $N$。仅根据 $S$ 就能选出 $N-1$ 个读数，其奇偶性足以恢复标签。对只返回一位的查询，少于 $N-1$ 次无法恢复每一种允许的标签赋值。原生校准最短时钟的粗周期为 $2916$，十个过边含三组对跖配对和四个无伙伴点，故六次读数恰好足够。
:::

::: {.proof #pf-ou-native-clock-three-point-parity}
记 $q=3^m$，令 $c=1_S$，并在 $\mathbb F_2$ 中取两个候选标签的差 $e$，在 $S$ 外延拓为零。若所有奇偶读数相同，平移起点，使比较不同标签的是第二、第三个位置，便有

$$
\sum_i c(i)\bigl(e(i+a)c(i+b)+c(i+a)e(i+b)\bigr)=0
$$

对所有 $a,b$ 成立。写粗位置为 $\mathbb Z/4\mathbb Z\times\mathbb Z/q\mathbb Z$ 中的 $(j,r)$。在 $\mathbb F_2$ 上的 $q$ 次单位根分裂域中取本原根 $\zeta$，令 $C_k(U)=\sum_{j,r}c(j,r)U^j\zeta^{kr}$，同样以 $e$ 定义 $E_k$。对两个位移分别用 $(U,\zeta^k)$ 和 $(V,\zeta^l)$ 作变换。将两个平移后的点换作独立求和变量，原起点的两个负平移给出前因子，于是在 $U^4=V^4=1$ 的环中得到

$$
C_{-k-l}((UV)^{-1})\bigl(E_k(U)C_l(V)+C_k(U)E_l(V)\bigr)=0 .
$$

令 $t=U+1$、$s=V+1$，则 $t^4=s^4=0$。常数项非零的元素可逆。对跖两点的 $r$ 相同，$j$ 相差二，所以在 $C_k(1+t)$ 中，它们的常数项和一次项都抵消。

**折叠后非零。** 将无对跖伙伴的点折叠到模 $q$，在 $\mathbb F_2$ 中相加。若所得指示多项式 $P$ 非零，其权重为二或四。圆分多项式 $\Phi_q(X)=1+X^{q/3}+X^{2q/3}$ 在 $\mathbb F_2$ 上不可约，因为 $2$ 模 $q$ 的阶为 $2\cdot3^{m-1}$，也就是本原根的 Frobenius 轨道长度。由 $2^2-1=3$ 起步，若 $2^{2\cdot3^{j-1}}-1$ 恰被 $3^j$ 整除，立方展开使这一指数恰增加一。配合欧拉阶上界即得所述阶。次数低于 $q$ 的 $\Phi_q$ 倍数由三个相同的系数块组成，权重是三的倍数。因此，凡 $3\nmid k$，均有 $C_k(1)=P(\zeta^k)\ne0$。以下称这种 $k$ 为本原频率。当 $l$ 与 $k+l$ 都是本原频率时，消去可逆的前因子，再置 $V=1$，得到 $E_k=\lambda_l C_k$，其中 $\lambda_l=E_l(1)/C_l(1)$。

**折叠后为零。** 每个模 $q$ 的位置至多容纳两个无伙伴点，否则其中两个 $j$ 相差二。若容纳两个，二者的 $j$ 奇偶性不同。因此无伙伴点落在一个或两个模 $q$ 的位置，各有两个点。每个频率的 $C_k(1)$ 都为零，而 $C_k(1+t)$ 的一次系数是 $\zeta^{kr_1}$ 或 $\zeta^{kr_1}+\zeta^{kr_2}$。两位置不同，所以本原频率处的一次系数非零。当 $k+l$ 本原时，前因子是 $(t+s+ts)$ 乘一个可逆元，因为 $(UV)^{-1}+1=(UV)^{-1}(t+s+ts)$。约去可逆元并置 $V=1$，得 $tC_k(U)E_l(1)=0$。对每个 $l$ 都能选到使 $k$ 与 $k+l$ 都本原的 $k$，因为模三的两个非零类至多排除一个。比较 $t^2$ 系数即得 $E_l(1)=0$。

用 $c_{k,i},e_{k,i}$ 表示 $C_k(1+t),E_k(1+t)$ 的 $i$ 次系数，记 $D_{ij}=e_{k,i}c_{l,j}+c_{k,i}e_{l,j}$。固定本原的 $l$ 与 $k+l$，比较约去可逆元后 $t^2s,t^3s$ 的系数，得 $D_{11}=D_{21}=0$。在后一个等式中取 $k=l$，此时 $2l$ 仍本原，所以 $e_{l,2}=\lambda_l c_{l,2}$，其中 $\lambda_l=e_{l,1}/c_{l,1}$。于是对于原来的 $k,l$ 也有 $D_{22}=0$。再比较 $t^3s^2$，得到 $D_{31}+D_{22}+D_{21}=0$，故 $D_{31}=0$。三个 $D_{i1}$ 都为零，给出 $E_k=\lambda_l C_k$。

**排除平移歧义。** 在模三的同一非零类中任取 $k,l$，其和本原且 $C_k\ne0$，所以 $\lambda_l$ 在该类恒定。若某个 $3\mid k$ 的 $C_k$ 非零，用两类频率分别与它比较，就迫使两个比值相等。其余情形下，$C_k,E_k$ 在所有 $3\mid k$ 的频率同时为零。Frobenius 对 $U$ 的各项系数作平方并将频率加倍，故两个类的比值互为平方。若两者不同，就只能是 $\zeta^{q/3}$ 与 $\zeta^{-q/3}$。在两个非零类上乘这些比值，等价于在奇数阶坐标平移 $q/3$ 或 $-q/3$，同时保持模四坐标。另一方面，所有三倍频率为零，按阶数为 $q/3$ 的离散 Fourier 反演，每个固定 $j$ 的三点组 $r,r+q/3,r+2q/3$ 的指示量和为零。每个非空三点组恰有两点，因此任一上述平移都会把其中一个点移到 $S$ 外。这与 $e$ 的支撑冲突。

两个比值于是相等并属于 $\mathbb F_2$。对奇数阶坐标反演，得到 $e=0$ 或 $e=c$。当对跖标签必须不同，固定一组的代表标签后，余下 $N-1$ 个自由位。每条三点计数的奇偶性是这些位的仿射线性式，其系数由 $S$ 给定。刚证得全部读数区分所有赋值，故系数行秩为 $N-1$，取一组基即可预先选定读数。$d$ 次二值查询即使自适应也至多有 $2^d$ 种输出记录，故至少需要 $N-1$ 次。对 $p=2916$，原生最短校准式给出三组对跖配对，且每组的两种中点不同，余下四个单点，故 $N=7$。固定校准端点字后，这三条关系就是相位修正对中点的全部约束。每个过边处的左右两种作用次序选择不同的中点，但具有同一端点作用。给各停驻段和各过边中点分配不同的奇素数标记。首个可执行的停驻规则在段内倒计时，随后两个由标记选定的规则按所选次序作用，再进入下一段。于是每种相容的中点赋值都为同一端点字给出合法的精确整数回返，包括模去全局交换后的全部 $2^6=64$ 种选择。[校准式与过边分类](https://github.com/the-omega-institute/trureturing-experiments/blob/61c7a4fde7f579d42394f75d6441b0f7eebce221/experiments/omega-waist-triple-period/calibrated-clock.md#recovering-ten-crossing-midpoints-with-six-pair-readings)
:::

若整个支撑都由对跖配对组成、每对标签不同，则起点 $i$ 与 $i+p/2$ 的贡献成双，所有奇偶读数都为零。六个无伙伴点也可能发生歧义。例如在 $p=12$ 时取 $S=\{0,1,4,5,8,9\}$，全零赋值与仅标记 $0,4$ 的赋值给出相同奇偶读数。这里 $c$ 具有周期四，上述求和式中在带有 $e$ 的位置换元后，另两个因子对位置增加四不变，所以这两处标记相消。[固定书面原证](https://github.com/the-omega-institute/trureturing-experiments/blob/0ddf1133857fb42e88d2b44e683b33b8ed30aa67/experiments/omega-waist-triple-period/midpoint-parity-proof.md)

每次读取的是一个精确相位计数的奇偶性，采集时需覆盖整周期的奇起点。一次查询内部的最大时差另有约束。将三个周期位置沿最大间隙切开，保留被测试的配对和第三点的角色，任意一个查询所跨的时差至多为 $4p/3$ 个微步。对固定支撑，按时差从小到大加入独立方程，第一次达到满秩的时差就是奇偶解码的最短跨度。端点相同且完整二点统计相同的反例族说明，三点读取保留了端点作用与二点统计丢失的半步次序信息。[精确选行与回放](https://github.com/the-omega-institute/trureturing-experiments/blob/3c899c4c84c5f3601cd9425d8778b0b67a1332d8/experiments/omega-waist-triple-period/midpoint-budget.md#span-of-the-six-count-decoder) · [同二点律的反例族](https://github.com/the-omega-institute/trureturing-experiments/blob/2fc930e4fec8409fa8a051f2e945d899ca34bc0f/experiments/omega-waist-triple-period/midpoint-span.md)
