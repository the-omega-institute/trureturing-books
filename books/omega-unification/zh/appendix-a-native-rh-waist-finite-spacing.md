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
