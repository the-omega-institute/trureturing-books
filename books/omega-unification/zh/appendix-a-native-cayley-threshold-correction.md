# Cayley 角度阈值的一阶修正

`MODEL / ARGUED`。在 Cayley 最低守卫支上，归一化间距 $g_\eta/(\rho-\eta)$ 的一阶修正对任意小的正相对余量都有效，余项一致为 $O(t^2)$。修正项取决于四个活跃位置的加权平均。随报告误差增大，I 类菜单中使这一平均值最小的首项标架由一族换为另一族，III 类则多出一组并列最小的标架。两处一阶分界都能精确确定。对充分小的有限启动，I 类的两种标架在相应分界附近仍[恰好切换一次](#ou-native-cayley-finite-switch)。阈值处的一阶抵消还给出了三类菜单的斜率次序。

取充分小的正既约有理数 $t$，启动为 $q=(1,t,t,t^2)/(1+t^2)$。在[带守卫的比较](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)中，取 $0<\tau\le\tau_*=(2t+t^2+t^4)/(1+t^2)^2$。记 $d=t^2/\sqrt{1+t^4}$ 为相对旋转角一半的正弦，$\rho$ 为实际菜单的精确角度阈值，$g_\eta$ 为报告误差 $0\le\eta\le\rho$ 下最大区间间距的最小值。令

$$
\kappa=\sqrt{3/5},\qquad u=\frac{\rho-\eta}{\rho},\qquad
a=\kappa(1-u)=\frac{\kappa\eta}{\rho}.
$$

以 $f(a)$ 表示[最低守卫支的精确曲线](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-low-guard-exact-profile)，$C_*$ 表示下节算出的 $2\rho/d$ 的一次项系数。记 $H(a)$ 为[四个位置均衡后](#ou-native-cayley-slack-equalization)实际设置给出的最小加权平均，其[显式公式](#ou-native-cayley-slack-switches)只用到曲线参数和守卫类别。令 $F_1(a)=H(a)+(a/\kappa)C_*f'(a)$。则对 $0<u\le1$ 有

$$
\frac{g_\eta}{\rho-\eta}
=\frac{2}{\kappa u}
 \left[f(a)+t\left(F_1(a)-\frac{C_*}{\kappa}f(a)\right)\right]+O(t^2).
$$

变动 $u$ 时固定启动和实际菜单。误差常数对充分小的启动参数、六种菜单及整个余量区间一致。关键在于先证明

$$
\frac{g_\eta}{d}=f(a)+tF_1(a)+O(t^2u),\qquad 0\le u\le1.
$$

在 $u=0$ 处，$g_\rho$ 与余量同时为零，归一化间距没有定义。对每个固定启动和菜单，[左侧极限](#ou-native-cayley-slack-slope)存在。以 $a$ 为求导变量，间距对剩余角度余量的正斜率为

$$
\begin{aligned}
 \mathcal L&=\lim_{\eta\uparrow\rho}\frac{g_\eta}{\rho-\eta}
 =\frac{3\sqrt{15}}{4+\sqrt6}+t\beta+O(t^2),\\
 \beta&=-2\bigl[H'(\kappa)+C_*f''(\kappa)\bigr].
\end{aligned}
$$

按下节的守卫分类，一次项系数为

$$
\begin{aligned}
 \beta_{\rm I}&=\frac{483\sqrt6-1036}{4\sqrt{15}(4+\sqrt6)},\\
 \beta_{\rm II}&=\frac{381\sqrt6-820}{4\sqrt{15}(4+\sqrt6)},\\
 \beta_{\rm III}&=\frac{380\sqrt6-832}{4\sqrt{15}(4+\sqrt6)}.
\end{aligned}
$$

有 $\beta_{\rm I}>\beta_{\rm II}>\beta_{\rm III}>0$。固定同一个充分小的 $t$，实际斜率 $\mathcal L$ 也按此顺序严格递减，与角度阈值系数 $C_*$ 的次序相反。

## 三个一阶系数 {#ou-native-cayley-low-guard-threshold-correction}

最低守卫支的角度阈值有如下一致展开

$$
\frac{2\rho}{d}=\kappa+t C_*+O(t^2),\qquad
C_*=\frac{52+b\sqrt6}{15\sqrt{15}}.
$$

令 $D_t=(1+t^2)^2$、$\tau_2=t(1+t)^2/D_t$、$\tau_3=t(1-t^2)/D_t$。按守卫余量从大到小，三类菜单的系数分别由下式给出

$$
b=\begin{cases}
1 & \tau_2<\tau\le\tau_* \quad(\mathrm{I}),\\
13 & \tau_3<\tau\le\tau_2 \quad(\mathrm{II}),\\
24 & 0<\tau\le\tau_3 \quad(\mathrm{III}).
\end{cases}
$$

取等时纳入新字母。以下先在阈值处均衡四个位置的极角差的一阶项，再用同一组字母计算各相对余量下的标量间距。

这里采用[有向有限查询](appendix-g-prime-moment-resolution.md#ou-zeta-transport-finite-signed-queries)的全标架情形（$r=\pi$）。重叠 $W$ 满足 $\min(W,1-W)\ge\tau$ 的字母组成准入字母表。每个输入 $V$ 与每个分析器 $N$ 配对，每对都取路线标签 $\sigma=\pm1$。平坦标架 $A$ 和弯折路线的中点标架 $B$ 独立取遍 $SO(3)$，在所有查询中使用同一对标架。令 $U$ 绕 $k$ 轴转过 $2\arctan(t^2)$，$Kv=k\times v$。查询的两个标量中心为

$$
x=N^{\mathsf T}AV,\qquad y=N^{\mathsf T}BU_\sigma V,\qquad
U_\sigma=U^{\sigma/2}=I+\sigma dK+O(d^2).
$$

将极角 $\arccos x,\arccos y$ 从小到大记为 $p_{\min}\le p_{\max}$。极角 $p$ 的报告区间为 $[p-\eta,p+\eta]\cap[0,\pi]$ 的余弦像。令 $S(x)=\sqrt{1-x^2}$，写出带符号间距

$$
\begin{aligned}
\Psi_\eta(x,y)
 &=|x-y|\cos\eta-(S(x)+S(y))\sin\eta\\
 &=2\sin\frac{p_{\min}+p_{\max}}{2}\sin\left(\frac{p_{\max}-p_{\min}}{2}-\eta\right).
\end{aligned}
$$

区间不交时，相向端点未被截断。区间相交时，$0\le\eta\le\rho\le\pi/2$ 保证 $\Psi_\eta\le0$。所以区间距离为 $(\Psi_\eta)_+$。以 $\max_{\mathcal Q}$ 表示对上述查询取最大值，则

$$
2\rho=\min_{A,B}\max_{\mathcal Q}(p_{\max}-p_{\min}),\qquad
g_\eta=\min_{A,B}\max_{\mathcal Q}\Psi_\eta(x,y).
$$

第二式可以去掉正部，因为每对标架至少有一个查询的极角差不小于 $2\rho\ge2\eta$。紧性保证两个最小值都达到。在角度最小化标架对上，每项极角差至多为 $2\rho$，故 $g_\rho=0$，且由余弦的利普希茨界得 $0\le g_\eta\le2(\rho-\eta)$。

### 固定标架中的一阶变化

带守卫的比较已给出 $2\rho/d=\kappa+O(t)$。[有限标架稳定性](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-finite-frame-stability)只需这一精度。取 $\eta=\rho$，角度最小化标架对也使区间间距最小，故其中点标架 $B$ 距 $\mathcal M_\kappa$ 为 $O(t)$。记 $[X]_\times v=X\times v$。以 $B_*=\mathsf T/4$ 为代表，将带符号的标架与其小旋转写成

$$
\begin{aligned}
 \mathsf T&=\begin{pmatrix}3&1&s\\-s&s&2\\-1&-3&s\end{pmatrix},\qquad s=\sqrt6,\\
 B_0&=D_e P B_* Q,\qquad B=D_e P B_*\exp(t[X]_\times)Q.
\end{aligned}
$$

这里 $P$ 排列各行，$D_e=\operatorname{diag}(e_i,e_j,e_k)$ 改变行符号，$Q=\operatorname{diag}(\alpha,\beta,1)$ 改变前两列的符号。五个符号均为 $\pm1$，满足 $\det(D_e P Q)=1$。给定行序后，第三列确定行符号，前两列再确定 $\alpha,\beta$。因此该表示恰好覆盖 96 个正向标架。对角度最小值处的 $B$，坐标 $X$ 一致有界。

令 $F=|N^{\mathsf T}BKV|/S(N^{\mathsf T}BV)$。这些邻域中的中心与两极保持固定距离。记平坦标架给出的极角为 $p_A$，弯折路线两个标签给出的极角为 $p_\pm$。由 $\arccos$ 的导数和两中心之差得到 $|p_+-p_-|/(2d)=F+O(d)$。对任意平坦标架，三角不等式给出 $\max_{\pm}|p_A-p_\pm|/d\ge |p_+-p_-|/(2d)$。取 $A=B$，对两个标签分别展开，便有 $\max_{\pm}|p_A-p_\pm|/d=F+O(d)$。这里 $d=O(t^2)$。

按 $\mathsf T$ 的原行序取位置 $(1,j),(2,i),(2,j),(3,i)$。这些位置的首项比值 $F$ 均为 $\kappa$。其余两个水平输入位置的比值为 $1/\sqrt7$，竖直输入的比值为零。在实际的活跃位置中，设分析器行为 $r$、输入列为 $\ell$、另一水平列为 $h$，并令 $(u_0,v,z)=((B_0)_{r\ell},(B_0)_{rh},(B_0)_{rk})$ 和 $\lambda=\kappa u_0/S(u_0)$。把设置定向到其极限坐标轴。若两个设置在零处的导数为 $n,w$，则设置对 $|N^{\mathsf T}BKV|-\kappa S(N^{\mathsf T}BV)$ 导数的贡献为

$$
G=n\cdot\bigl(\operatorname{sgn}(v)(B_0)_h+\lambda(B_0)_\ell\bigr)
 -\frac25\operatorname{sgn}(v)u_0 w_h+\lambda z w_k.
$$

反对称项产生 $-\operatorname{sgn}(v)u_0 w_h$，正弦项求导再贡献 $\lambda v w_h=(3/5)\operatorname{sgn}(v)u_0 w_h$ 以及所列竖直项。记号 $(B_0)_h,(B_0)_\ell$ 指整列向量。任一设置反向都会同时将两个极角取补，保持角差的绝对值和带符号间距。

按上述位置顺序，在坐标邻域中对前两列求导，得到标架贡献 $L_c(X)$。各行和各列的符号在得分求导后抵消，故

$$
\begin{aligned}
20L(X)&=
\begin{pmatrix}s&-5s&2\\10&6&2s\\6&10&-2s\\-5s&s&-2\end{pmatrix}X,\\
\omega&=(1,s/4,s/4,1),\\
S_*&=(\sqrt{15},\sqrt{10},\sqrt{10},\sqrt{15})/4.
\end{aligned}
$$

所列矩阵前三行组成的行列式为 $-1024$，且 $\omega\cdot L(X)=0$。记 $h_c=\max G$，最大值取遍位置 $c$ 中的实际设置。由于所有有序对均可用，分析器项与输入项可分别取最大值。对比值 $F$ 求导，分子在首项等于分母的 $\kappa$ 倍，故导数为 $(L_c(X)+G)/S_{*,c}$。由其余位置的严格差距和坐标的有界性，泰勒展开给出

$$
\max F=\kappa+t\max_c\frac{L_c(X)+h_c}{S_{*,c}}+O(t^2).
$$

一次项系数至少为四个比值以 $\omega_c S_{*,c}$ 为权的平均值 $C_0=(\omega\cdot h)/(\omega\cdot S_*)$。因 $C_0 S_*-h$ 与 $\omega$ 正交，秩为三的线性方程组 $L(X)=C_0 S_*-h$ 有唯一解，使四个比值相等。把双标签下界用于最小化标架对，再在使 $C_0$ 最小的邻域试取 $A=B$，可知 $C_*=\min_{B_0} C_0$。菜单与取等标架均有限，故均衡各比值的坐标有界，泰勒界在菜单截断处也一致成立。

### 由准入字母计算系数

本节计算字母时，$a,a'$ 暂指符号三元组，令 $L=(1+a)/2$、$R=(1+a')/2$、$r=\bar q Lq\bar R$。重叠为 $W=\operatorname{Re}r=(1+a^{\mathsf T}\operatorname{Ad}_q a')/4$。由 $q(0)=1$ 与 $q'(0)=i+j$，得 $r'(0)\overline{r(0)}=\operatorname{Ad}_L(i+j)-(i+j)$。将极限轴 $E$ 定向为正向后，读数 $r i\bar r$ 的导数是这个纯虚四元数与 $E$ 叉积的两倍。由 $\operatorname{Ad}_L v=(a(a\cdot v)-v+a\times v)/2$ 得符号距离为一的 24 个字母的横向导数。对 $j$ 轴，它们在坐标 $(i,k)$ 中组成 $\{2,-2\}\times\{0,-4\}$。对 $k$ 轴，它们在坐标 $(i,j)$ 中组成 $\{0,-4\}\times\{2\}$。这些字母在整支内均准入。符号距离为三的字母在 $t$ 充分小时重叠为负。

当符号距离为零或二时，将两个三元组分别代入 $D_t(1-W)$ 或 $D_tW$。正的余量乘以 $D_t$ 后依次为

$$
\begin{aligned}
 (P_1,P_2,P_3)&=(2t+t^2+t^4,\ t(1+t)^2,\ t(1-t^2)),\\
 (P_4,P_5,P_6)&=(t^2(3+t^2),\ t^2(1+t)^2,\ t^2(1-t)^2).
\end{aligned}
$$

令 $P_7=0$，则每个 $P_r-P_{r+1}$ 的最低次非零项系数均为正。故对充分小的正 $t$，各级严格有序，每种菜单均能出现。下表列出各多项式的索引和 $a$ 取两个符号时在 $(j,k)$ 中的导数。横线表示非正余量。两组三元组同时取负保持余量，因此覆盖其余情形。

| $a$ | 不翻转 | 翻转 $12$ | 翻转 $13$ | 翻转 $23$ | $a$ 的导数 | $-a$ 的导数 |
|---|---:|---:|---:|---:|---|---|
| $+++$ | 6 | — | 3 | — | $(2,0)$ | $(2,2)$ |
| $++-$ | 5 | — | — | 2 | $(-2,2)$ | $(-2,0)$ |
| $+-+$ | 4 | 1 | — | — | $(2,2)$ | $(-2,4)$ |
| $+--$ | 4 | — | 2 | 3 | $(2,4)$ | $(-2,2)$ |

具体地，$P_{\ell+1}<D_t\tau\le P_\ell$ 时，除 24 个符号距离为一的字母外，还纳入表中索引不超过 $\ell$ 的全部字母及其同时反号的字母。故 $\ell=1,\ldots,6$ 时实际字母数依次为 $26,30,34,38,40,42$。符号距离为零或二时，极限读出轴为带符号的 $i$，定向后的导数只由左侧三元组决定。

用 $H_E(x,y)$ 表示轴 $E$ 的定向导数集合在上述横向坐标中的支撑函数。于是 $H_j(x,y)=2|x|+4\max(-y,0)$、$H_k(x,y)=4\max(-x,0)+2y$。对 $H_i$，I 类使用 $(2,2),(-2,4)$，II 类加入 $(-2,2),(-2,0),(2,4)$，III 类再加入 $(2,0)$。最后三个余量级仅重复已有导数，故三个支撑函数分别对应所述守卫区间。

令 $I,J$ 分别等于输入和分析器对 $\omega\cdot h$ 的加权贡献的 20 倍，则 $C_0=(I+J)/(15\sqrt{15})$。记 $\chi=\alpha\beta$，四个未加权输入项为

$$
\begin{aligned}
 &H_j(-2\chi,s\beta), && H_i(2s\chi,-6\alpha),\\
 &H_j(2s\chi,6\beta), && H_i(-2\chi,-s\alpha).
\end{aligned}
$$

按原行序，令受测分量为零，$20G$ 的四个分析器系数向量为 $(0,-4s,-8),(-4,0,-12),(-12,0,-4),(-8,-4s,0)$。对每个向量按 $P$ 移动坐标，将行 $l$ 的横向分量乘以 $e_l e_r$，其中 $r$ 为受测行，再应用 $H_r$。按 $\omega$ 加权并求和得到 $J$。交换原第 1、3 行会交换权重相等的向量，因此分析器表只需记录原第 2 行的去向及相对行符号 $(e_i e_j,e_i e_k)$。

| 类别 | 输入 $++$ | 输入 $+-$ | 输入 $-+$ | 输入 $--$ |
|---|---:|---:|---:|---:|
| I | $20-7s$ | $20+2s$ | $20+8s$ | $20+17s$ |
| II | $20-3s$ | $20+8s$ | $20+10s$ | $20+20s$ |
| III | $20$ | $20+10s$ | $20+10s$ | $20+20s$ |

| 类别 | 去向 | 分析器 $++$ | 分析器 $+-$ | 分析器 $-+$ | 分析器 $--$ |
|---|---|---:|---:|---:|---:|
| I | $i$ | $16+18s$ | $16+32s$ | $16+24s$ | $16+26s$ |
| I | $j$ | $24s$ | $32+24s$ | $16+24s$ | $16+24s$ |
| I | $k$ | $32+8s$ | $32+24s$ | $32+16s$ | $32+16s$ |
| II | $i$ | $16+32s$ | $16+32s$ | $16+26s$ | $16+32s$ |
| II | $j$ | $32+24s$ | $32+24s$ | $16+24s$ | $32+24s$ |
| II | $k$ | $32+24s$ | $32+24s$ | $32+16s$ | $32+24s$ |
| III | $i$ | $16+32s$ | $16+32s$ | $16+32s$ | $16+32s$ |
| III | $j$ | $32+24s$ | $32+24s$ | $32+24s$ | $32+24s$ |
| III | $k$ | $32+24s$ | $32+24s$ | $32+24s$ | $32+24s$ |

给定列符号、行序与相对行符号后，行符号的整体正负由行列式约束确定。故两张表可独立取最小值。利用 $s^2=6$ 比较各项，得三个最小值 $I+J=52+s,52+13s,52+24s$。计入外侧两行的两种排列，一阶最小化标架分别有 $2,2,16$ 个。

## 相对余量下的四个活跃位置 {#ou-native-cayley-slack-equalization}

在阈值处要均衡的是极角差，因而要除以各自的极角正弦。现在要均衡的是标量间距。仍用上面的四个位置，按原行序将它们编号为 $1,2,3,4$。位置 $1,4$ 各在一个外侧行上，位置 $2,3$ 同在中间行上。随着 $a$ 改变，正弦与权重都沿精确曲线变化。

以下回到 $a=\kappa\eta/\rho$。精确曲线中的 $p,q$ 改记为 $P=p(a)$ 和 $Q=1-P$，以免与启动四元数混淆。行置换记为 $\Pi$，$s$ 现在表示外侧行的两个水平元素的绝对值之差。取

$$
\begin{aligned}
 c&=\sqrt{2PQ}, & s&=P-Q,\\
 D&=\sqrt{1-Q^2}, & E&=\sqrt{1-c^2},\\
 f(a)&=P-aD=c-aE, & 2/3&\le P\le3/4 .
\end{aligned}
$$

[精确曲线](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-low-guard-exact-profile)给出唯一的根 $P$，它随 $a$ 严格递增，在两端仍有解析延拓。取与阈值处相同的符号约定，令

$$
\begin{aligned}
 B(P)&=\begin{pmatrix}P&Q&c\\-c&c&s\\-Q&-P&c\end{pmatrix},\\
 \Gamma_a(Y)&=D_e\Pi B(P)\exp([Y]_\times)\operatorname{diag}(\alpha,\beta,1),
 \qquad B_0=\Gamma_a(0).
\end{aligned}
$$

在 $P=3/4$ 时，$B(P)=B_*$。固定列符号 $(\alpha,\beta)$、行序和相对行符号 $(\epsilon,\delta)=(e_i e_j,e_i e_k)$，条件 $e_i\epsilon\delta=\det(\Pi)\alpha\beta$ 唯一确定 $e_i$。反过来，前两列绝对值对彼此不同，故可恢复行序。第三列给出行符号，随后可读出列符号。因此 $6\cdot4\cdot4=96$ 个邻域中心恰好组成 $\mathcal M_a$，两个端点也如此。

### 两种权重

记外侧位置和中间位置的权重为 $w_o,w_m$，令

$$
\begin{aligned}
 r&=aQ/D,\qquad \nu=ac/E,\qquad \tau_h=aP/D,\\
 w_o&=s(1+\nu),\qquad w_m=c(1-r).
\end{aligned}
$$

先沿曲线证明 $r,\nu$ 严格递增。由 $a=(P-c)/(D-E)$ 和 $D^2-E^2=Q(3P-1)$ 得

$$
r=\frac{Q(P-c)}{D(D-E)}
 =\frac{P-c}{3P-1}\left(1+\frac ED\right).
$$

右端两个非负因子对 $P$ 的导数分别为

$$
\frac{3c-1+(3P-1)s/c}{(3P-1)^2}>0,\qquad
\frac{sD^2-QE^2}{ED^3}>0.
$$

这里用到 $dc/dP=-s/c$、$s\ge Q$ 和 $D>E$。置 $\ell_0=QE/(cD)$，则 $r=\nu\ell_0$，且

$$
\frac{d}{dP}\log\ell_0
=-\frac1Q+s\left(\frac1{E^2}+\frac1{c^2}\right)-\frac Q{D^2}<0.
$$

事实上，$s\le1/2$、$E^2\ge5/9$、$c^2\ge3/8$，故中间一项至多为 $67/30<3\le1/Q$。于是 $\nu=r/\ell_0$ 也严格递增。代入两端，再用 $P/D=\sqrt{P/(2-P)}$，得到

$$
0\le r\le1/5,\qquad 0\le\nu\le3/5,\qquad 0\le\tau_h\le3/5.
$$

两个权重都一致远离零。固定 $a$ 时，$P-aD$ 和 $c-aE$ 对 $P$ 的偏导数分别为 $w_m/c$ 和 $-w_o/c$。沿曲线对 $a$ 求导，分别乘以 $w_o,w_m$ 后相加，含 $p'(a)$ 的项抵消，故

$$
-f'(a)=\frac{w_oD+w_mE}{w_o+w_m}.
$$

### 单个查询的展开

为与下文的支撑函数坐标区分，将实际标架写成 $A_f,B_f$，定向后的实际分析器和输入写成 $n_0,v_0$。对每一对使区间目标达到 $g_\eta$ 的标架，取[有限标架估计](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-finite-frame-stability)中的 $\varepsilon=0$，得到

$$
 B_f=\Gamma_a(tX),\qquad \|X\|=O(1),\qquad A_f-B_f=O(d^2).
$$

第一式使用了邻域中心到 $B_f$ 的距离为 $O(t)$ 以及旋转指数映射在零附近的光滑局部逆。以下估计也适用于有界 $X$ 的试验标架 $A_f=B_f=\Gamma_a(tX)$。对每个标签 $\sigma$，由中心公式得到

$$
\begin{aligned}
 (x-y)/d&=-\sigma n_0^{\mathsf T}B_f K v_0+O(d),\\
 x,\ y&=n_0^{\mathsf T}B_f v_0+O(d),\\
 2\sin\eta/d&=a+t\theta+O(t^2),\qquad
 \theta=\frac a\kappa C_* .
\end{aligned}
$$

末式用到 $\eta=\rho a/\kappa$ 和阈值展开。由于 $d=O(t^2)$、$\cos\eta=1+O(d^2)$，一阶只需展开 $|n_0^{\mathsf T} B_f K v_0|-(a+t\theta)S(n_0^{\mathsf T} B_f v_0)$。所有首项中心的绝对值至多为 $3/4$，四个活跃位置的反对称项绝对值为 $P$ 或 $c$，故这里的正弦和活跃位置的绝对值都在光滑区间内。

设受测行的下标为 $\mu$，输入为水平轴 $\ell$，另一水平轴为 $h$。在 $B_0$ 的第 $\mu$ 行记相应的三个元素为 $u_0=(B_0)_{\mu\ell}$、$v=(B_0)_{\mu h}$、$z_0=(B_0)_{\mu k}$，以 $b_\ell,b_h$ 表示相应的整列。若 $\mathbf e_\mu,\mathbf e_\ell$ 是单位坐标向量，则

$$
n_0=\mathbf e_\mu+tn+O(t^2),\qquad
v_0=\mathbf e_\ell+tw+O(t^2).
$$

输入为单位向量，故 $w_\ell=0$。再由 $K\mathbf e_\ell=\pm\mathbf e_h$、$K\mathbf e_h=\mp\mathbf e_\ell$ 和 $K\mathbf e_k=0$，设置变化使反对称项绝对值的导数为 $\operatorname{sgn}(v)(n\cdot b_h-u_0w_h)$，使中心的导数为 $n\cdot b_\ell+vw_h+z_0w_k$。令 $\lambda=au_0/S(u_0)$，两项合成

$$
\begin{aligned}
G={}&n\cdot\bigl(\operatorname{sgn}(v)b_h+\lambda b_\ell\bigr)\\
 &-\operatorname{sgn}(v)u_0\left(1-\frac{a|v|}{S(u_0)}\right)w_h
 +\lambda z_0 w_k .
\end{aligned}
$$

计算标架变化时，行列符号在 $|v|-aS(u_0)$ 中抵消。设 $X=(x_1,x_2,x_3)$，$B(P)$ 的列为 $b_1^\circ,b_2^\circ,b_3^\circ$。右乘指数矩阵使前两列的一阶变化分别为 $x_3b_2^\circ-x_2b_3^\circ$ 和 $-x_3b_1^\circ+x_1b_3^\circ$。逐位置代入 $\operatorname{sgn}(v)\,dv+\lambda\,du_0$ 得

$$
\begin{aligned}
 L_1&=(Q-rP)x_3+c(rx_1-x_2),\\
 L_2&=(1-\nu)c x_3+s(x_1+\nu x_2),\\
 L_3&=-(1-\nu)c x_3+s(x_2+\nu x_1),\\
 L_4&=-(Q-rP)x_3+c(rx_2-x_1).
\end{aligned}
$$

于是位置 $l$ 中每个实际查询都满足

$$
\frac{\Psi_\eta}{d}
=f(a)+t\bigl[L_l(X)+G-\theta S_l\bigr]+O(t^2),
\qquad (S_l)_{l=1}^4=(D,E,E,D).
$$

字母表有限，坐标有界，故二阶余项一致。另两个水平位置的首项为 $Q-aS(P)$。由 $S(Q)-S(P)=(P-Q)/(S(Q)+S(P))$ 且 $S(Q)+S(P)\ge P+Q=1$，它比 $f(a)$ 至少低 $(P-Q)(1-\kappa)$。竖直输入的首项为 $-aS(z_0)$，在紧区间上 $f(a)+aS(z_0)$ 处处为正。这五个位置只需函数值估计。

### 均衡与标架定位

在每个活跃位置令 $h_l=\max G$。每个位置都有准入设置，且有序对取遍两个字母表的直积，所以分析器与输入的贡献可分别取最大值。定义

$$
H_\Gamma(a)=\frac{w_o(h_1+h_4)+w_m(h_2+h_3)}{2(w_o+w_m)},
\qquad H(a)=\min_\Gamma H_\Gamma(a).
$$

四个线性形式满足 $L_1+L_4=-w_m(x_1+x_2)$ 和 $L_2+L_3=w_o(x_1+x_2)$。因此它们的加权和为零。若四者全为零，则 $x_2=-x_1$。在这个平面内，$L_1,L_2$ 关于 $(x_1,x_3)$ 的行列式为

$$
(1-\nu)\bigl[c^2(1+r)-s(Q-rP)\bigr]=(1-\nu)(Q+rP)>0.
$$

故 $L$ 的像恰是加权和为零的三维超平面。差值映射 $T=(L_l-L_4)_{l=1}^3$ 可逆，因为四值相等迫使它们全为零。权重为正，故非零的 $X$ 总使某个 $L_l(X)>0$。由参数区间和单位球面的紧性，$T^{-1}$ 一致有界，且存在常数 $c_0>0$ 使 $\max_l L_l(X)\ge c_0\|X\|$。

由于 $S_l$ 的加权平均为 $-f'(a)$，在每个邻域内恰有一个 $X_0=X_0(a)$ 满足

$$
 L_l(X_0)+h_l-\theta S_l=H_\Gamma(a)+\theta f'(a)
 \qquad(1\le l\le4).
$$

右端由加权平均确定，将前三式分别减去第四式再用 $T^{-1}$ 求解，便知 $X_0$ 一致有界。在 $A_f=B_f=\Gamma_a(tX_0)$ 处，四个位置各自的最大带符号间距除以 $d$ 后，一次项相等，余下的差为 $O(t^2)$。同一位置中不同查询的一次项仍可不同。

在达到 $H$ 的邻域试取 $A_f=B_f=\Gamma_a(tX_0)$，得 $g_\eta/d\le f+tF_1+O(t^2)$。对实际最小化标架对，在它自己的邻域中逐位置取最大值，再用线性性得到

$$
\frac{g_\eta}{d}=f+t\left[H_\Gamma+\theta f'
 +\max_l L_l(X-X_0)\right]+O(t^2).
$$

与试验上界比较，得到某个统一常数 $C_2$ 使

$$
0\le H_\Gamma-H+c_0\|X-X_0\|\le C_2t .
$$

这就证明了全区间上的 $g_\eta/d=f+tF_1+O(t^2)$。坐标误差是 $O(t)$，实际转角坐标为 $tX$，故两个标架到 $\Gamma_a(tX_0)$ 的距离都是 $O(t^2)$。接下来先确定哪些邻域达到 $H$，再在阈值附近利用这一距离界把余项收紧到 $O(t^2u)$。

## 一阶修正的显式公式与两处分界 {#ou-native-cayley-slack-switches}

输入项取决于列符号，分析器项取决于行序和相对行符号。行列式条件允许分别最小化。为写出 $G$ 的系数，以下用 $A,B,C,D_1$ 表示标量，并置

$$
\begin{aligned}
 A&=Q(1-\tau_h), & B&=c(1-\nu), & C&=rc, & D_1&=\nu s,\\
 N&=Q+rP, & V&=\nu P-Q, & W&=P-\nu Q .
\end{aligned}
$$

其中 $V,W$ 控制中间行的两个横向分量。记 $x_+=\max(x,0)$，定义

$$
\begin{aligned}
 F&=(3-N/w_m)w_o-(1-\nu),\\
 I_0&=4w_o A+4w_m B,\\
 J&=4w_o N+w_m\bigl[4(W+V_+)+2w_o\bigr].
\end{aligned}
$$

三类菜单共用 $I_0+J$ 这一项。下面证明

$$
\begin{aligned}
 &2(w_o+w_m)H(a)-I_0-J\\
 &\quad=\begin{cases}
 -4w_oC-2w_mD_1-4w_ow_m+2w_m\min(F,0)&(\mathrm{I}),\\
 -2w_mD_1-2w_ow_m&(\mathrm{II}),\\
 0&(\mathrm{III}).
 \end{cases}
\end{aligned}
$$

两处分界依次是 $F=0$ 和 $V=0$。前者使 I 类中间行的最优去向从 $i$ 换到 $k$，后者使 III 类在保留 $k$ 的同时增加 $j$。

### 支撑函数与输入项

先确定后面比较所需的不等式。由 $r,\nu,\tau_h$ 的界得

$$
\begin{aligned}
 2A&\ge1/5>2/15\ge C, &
 2B&\ge\sqrt6/5>3/10\ge D_1,\\
 W+V&=w_o, & W-V&=1-\nu,\\
 w_m&\ge\sqrt6/5>29/60\ge N .
\end{aligned}
$$

故 $W>|V|$ 且 $w_m>N$。还需 $2N\ge w_m$。差值为 $r(2P+c)-(c-2Q)$，在 $P=2/3$ 时为零。若 $P>2/3$，将两个差有理化，得到

$$
\frac{c-2Q}{P-c}=\frac{2Q(P+c)}{P(c+2Q)}.
$$

由 $D\le\sqrt{15}/4$ 和 $E\ge\sqrt5/3$ 有 $D(D-E)<1/4$，故

$$
\frac{2P+c}{D(D-E)}>4(2P+c)>4>
\frac{2(P+c)}{P(c+2Q)} .
$$

最后一项用 $2/3\le P\le3/4$、$Q\ge1/4$ 和 $3/5<c\le2/3$ 可界为至多 $85/22$。乘以 $Q(P-c)$，代入 $r$ 的表达式即得严格不等式。

沿用阈值计算中的定向导数集合。在 $i$ 轴上用类别作支撑函数的下标。将每个导数与 $(x,y)$ 作内积再取最大值得

$$
\begin{aligned}
 H_j&=2|x|+4(-y)_+,\qquad H_k=4(-x)_++2y,\\
 H_{\rm I}&=3y+|2x-y|,\qquad H_{\rm III}=2|x|+4y_+,\\
 H_{\rm II}&=\begin{cases}
 H_{\rm III} & y\ge0,\\
 \max(2x+2y,-2x) & y\le0.
 \end{cases}
\end{aligned}
$$

令 $X=|x|$、$Y=|y|$ 和 $h=\min(4X,2Y)$。从 III 类减去相应支撑函数，逐象限得到下表。在坐标轴上，相邻象限的公式给出相同的值。

| $(\operatorname{sgn}x,\operatorname{sgn}y)$ | $++$ | $+-$ | $-+$ | $--$ |
|---|---:|---:|---:|---:|
| $H_{\rm III}-H_{\rm I}$ | $h$ | $2Y$ | $0$ | $2Y+h$ |
| $H_{\rm III}-H_{\rm II}$ | $0$ | $h$ | $0$ | $0$ |

令 $\chi=\alpha\beta$。由 $G$ 中 $w_h,w_k$ 的系数，四个位置的输入项在加权前依次为

$$
\begin{aligned}
 &H_j(-\chi A,\beta C), && H_i(\chi B,-\alpha D_1),\\
 &H_j(\chi B,\beta D_1), && H_i(-\chi A,-\alpha C).
\end{aligned}
$$

在 III 类中，每个负列符号都使加权和在 $I_0$ 上增加 $4(w_o C+w_mD_1)$。其余两类只需在第二、四项中减去上表所列的差。由 $2A>C$ 和 $2B>D_1$，第二项中 $h=2D_1$，第四项中 $h=2C$。下表中的 $(m,n)$ 表示加权和为 $I_0+m w_o C+n w_m D_1$。

| $(\alpha,\beta)$ | $++$ | $+-$ | $-+$ | $--$ |
|---|---:|---:|---:|---:|
| I | $(-4,-2)$ | $(2,0)$ | $(2,4)$ | $(8,6)$ |
| II | $(0,-2)$ | $(2,4)$ | $(4,4)$ | $(8,8)$ |
| III | $(0,0)$ | $(4,4)$ | $(4,4)$ | $(8,8)$ |

例如 I 类在 $++$ 时，第二项的坐标符号为 $+-$，第四项为 $--$，分别减去 $2w_mD_1$ 和 $4w_o C$。当 $P>2/3$ 时 $C,D_1>0$，三类都只有 $++$ 取到最小值。当 $P=2/3$ 时两者为零，四种选择全部取等。

### 分析器与中间行的去向

把受测分量置零，在行置换和行符号变换之前，$G$ 中 $n$ 的四个系数向量为

$$
 (0,-w_m,-N),\qquad (-V,0,-W),\qquad
 (-W,0,-V),\qquad (-N,-w_m,0).
$$

例如第一项来自 $B(P)$ 的第一列加上第二列的 $r$ 倍。按 $\Pi$ 移动坐标，在受测行 $\mu$ 将横向分量 $l$ 乘以 $e_\mu e_l$，再对余下两坐标应用 $H_\mu$。交换两外侧行只会交换等权项。

先在 III 类中把各支撑函数分成偶部与奇部，即同时反转两个坐标前后的半和与半差。按 $i,j,k$ 的次序，偶部为 $2|x|+2|y|$、$2|x|+2|y|$、$2|x|$，奇部为 $2y$、$-2y$、$-2x+2y$。行 $i$ 与 $k$、行 $j$ 与 $k$ 之间的奇部系数方向相反。两个外侧行之间，横向分量的加权和在两个方向都是 $-w_oN$。外侧行到中间行给出 $-w_ow_m$，反向给出 $-w_m(V+W)=-w_ow_m$。每对方向又乘以同一个符号积，所以奇部逐对抵消。

记原中间行的去向为 $d_0$，相应的 III 类分析器加权和为 $J_{d_0}$。令 $U_0=W+|V|$，将偶部相加得

$$
\begin{aligned}
 J_k&=4w_o(N+w_m)+2w_m U_0=J,\\
 J_j&=2w_o(w_m+2N)+4w_m U_0,\\
 J_i&=2w_o(2w_m+N)+4w_m U_0.
\end{aligned}
$$

由 $U_0-w_o=|V|-V$ 立即得到

$$
\begin{aligned}
 J_j-J_k&=2w_m(|V|-V),\\
 J_i-J_k&=2w_o(w_m-N)+2w_m(|V|-V).
\end{aligned}
$$

故 III 类中 $k$ 始终取到最小值，$j$ 恰在 $V\ge0$ 时与它取等，$i$ 始终严格较大。四种相对行符号的值相同。

### I 类和 II 类的行符号

从 III 类换到 I 类或 II 类，只有物理轴 $i$ 上的支撑函数改变。先设 $d_0=k$ 或 $j$，此时 $i$ 是外侧行，支撑函数的两个自变量为 $(-\epsilon X,-\delta Y)$。两种去向依次对应 $(X,Y)=(N,w_m),(w_m,N)$。均有 $2X\ge Y$，所以上面象限表中的 $h=2Y$。将 $J_{d_0}$ 减去新值，再除以 $w_o$，得

| $(\epsilon,\delta)$ | $++$ | $+-$ | $-+$ | $--$ |
|---|---:|---:|---:|---:|
| I | $4Y$ | $0$ | $2Y$ | $2Y$ |
| II | $0$ | $0$ | $2Y$ | $0$ |

即使 $2N=w_m$，使减量最大的符号仍分别只有 $++$ 和 $-+$。令 $b_0$ 在 I、II 类中分别取 $4,2$。两种去向各取最优符号后，$j$ 的值减去 $k$ 的值为

$$
 2w_m(|V|-V)+b_0 w_o(w_m-N)>0.
$$

再设 $d_0=i$。此时中间行有两个位置，需将 $(-\epsilon V,-\delta W)$ 与 $(-\epsilon W,-\delta V)$ 的减量相加。记 $v=|V|$、$w=W$、$h=\min(2w,4v)$。因 $w>v$，横向分量绝对值为 $(w,v)$ 时，象限表中的最小值就是 $2v$。按 $V$ 的符号代入，所得总减量除以 $w_m$ 如下。

| 类别 | 条件 | $++$ | $+-$ | $-+$ | $--$ |
|---|---|---:|---:|---:|---:|
| I | $V\ge0$ | $2w+4v+h$ | $0$ | $2w+2v$ | $h+2v$ |
| II | $V\ge0$ | $0$ | $0$ | $h+2v$ | $0$ |
| I | $V<0$ | $2w$ | $h+4v$ | $2w+2v+h$ | $2v$ |
| II | $V<0$ | $h$ | $0$ | $0$ | $2v$ |

当 $V\ge0$ 时，因 $h\le2w$ 且 $w_o=w+v$，前两行最大值分别至多为 $4w_o,2w_o$。去向 $k$ 也能减去 $b_0w_ow_m$，故去向 $i$ 仍至少高出 $2w_o(w_m-N)$。当 $V<0$ 时，II 类的最大值为 $h\le4v$，乘以 $w_m$ 后至多抵消 $J_i-J_k$ 中的 $4w_mv$，故仍由 $k$ 严格胜出。

还剩 $V<0$ 的 I 类。由 $w>v$，只有 $-+$ 给出最大减量。此时 $w-2v=P-2Q+\nu(2P-Q)\ge0$，故 $h=4v$。用 $w_o=w-v$、$1-\nu=w+v$，两种去向各取最优符号后，$i$ 的值减去 $k$ 的值为

$$
\begin{aligned}
 &2w_o(w_m-N)+4w_mv+4w_ow_m-w_m(2w+6v)\\
 &\qquad=2w_m\bigl[(3-N/w_m)w_o-(1-\nu)\bigr]=2w_m F.
\end{aligned}
$$

### 分界的次序和标架数

本段以点表示沿曲线对 $P$ 求导。由 $\dot V=P\dot\nu+\nu+1>0$ 以及 $V(2/3)=-1/3$、$V(3/4)=1/5$，$V$ 有唯一零点 $P_V$。要证明 $F$ 也严格递增，先控制 $N/w_m$ 的变化。上面已证 $\ell_0$ 递减，故 $\ell_0\le\sqrt{10}/8<2/5$ 且 $\dot r\le(2/5)\dot\nu$。利用

$$
\frac{N}{w_m}=\frac Qc+\frac{r}{c(1-r)},\qquad
\frac{d}{dP}\frac Qc=-\frac{Q}{c^3},\qquad |\dot c|<1,
$$

再由 $r\le1/5$、$c^2\ge3/8$ 得

$$
\frac{d}{dP}\frac N{w_m}
 \le\frac{\dot r}{c(1-r)^2}+\frac{r|\dot c|}{c^2(1-r)}
 \le\frac{5\dot\nu}{2\sqrt6}+\frac23 .
$$

因 $w_o\le4/5$、$\dot w_o=2(1+\nu)+s\dot\nu$ 且 $3-N/w_m>2$，有

$$
\dot F=(3-N/w_m)\dot w_o-w_o\frac{d}{dP}\frac N{w_m}+\dot\nu
 \ge4-\frac8{15}+\left(1-\frac2{\sqrt6}\right)\dot\nu>0.
$$

在 $P=2/3$ 时 $F=-1/6$。在 $P_V$ 处，$w_o=1-\nu$，所以 $F=(2-N/w_m)w_o>0$。于是 $F$ 的唯一零点 $P_F$ 满足

$$
 2/3<P_F<P_V<3/4,\qquad
 a_\bullet=\left.\frac{P-c}{D-E}\right|_{P=P_\bullet},
 \qquad u_\bullet=1-a_\bullet/\kappa
 \quad(\bullet=F,V).
$$

因此 $a_F<a_V$，而 $u_F>u_V$。特别地，$V\ge0$ 时 $F$ 必为正。将分析器最小值与输入表的 $++$ 列相加，就得到上面的 $H$ 公式。

在去向 $d_0$ 之后依次写出两个相对行符号 $(\epsilon,\delta)$。I 类中，$F<0$ 时取 $(i,-+)$，$F>0$ 时取 $(k,++)$，在零点两者都取。II 类始终取 $(k,-+)$。III 类取 $k$，并在 $V\ge0$ 时加上 $j$，各有四种相对行符号。每种选择都允许两种外侧行序。再计入列符号，得到下表。

| 曲线位置 | I | II | III |
|---|---:|---:|---:|
| $P=2/3$ | $8$ | $8$ | $32$ |
| $2/3<P<P_V,\ P\ne P_F$ | $2$ | $2$ | $8$ |
| $P=P_F$ | $4$ | $2$ | $8$ |
| $P_V\le P\le3/4$ | $2$ | $2$ | $16$ |

这里数的是 96 个首项标架中使一阶变分最小的标架。阈值重标度项 $\theta f'$ 对它们相同。仅凭这两处一阶分界和这些重数，不能确定固定正 $t$ 下精确最优标架对的切换位置或个数。下面对余项增量的控制既能处理趋于零的余量，也能判定 I 类在 $a_F$ 附近的实际切换。

## 逼近阈值时的一致余项 {#ou-native-cayley-slack-uniform}

把全区间的 $O(t^2)$ 误差直接除以 $u$，所得界会在阈值附近失效。要多得一个因子 $u$，先在端点证明余项为零，再比较相邻误差水平下同一批实际查询的余项。

### 阈值处的抵消

在 $a=\kappa$ 处，$P=3/4$，且

$$
\begin{aligned}
 (r,\nu,\tau_h)&=(1/5,3/5,3/5),\\
 (w_o,w_m,N,V,W)&=(4/5,\sqrt6/5,2/5,1/5,3/5).
\end{aligned}
$$

此时 $(w_o,w_m,w_m,w_o)=(4/5)\omega$，所以将现在的加权和乘以 $25$，恰好恢复[阈值计算](#ou-native-cayley-low-guard-threshold-correction)中乘以 $20$ 的两张表。按 I、II、III 类顺序，放大后的输入和分析器最小值分别为

$$
\begin{aligned}
 &(20-7\sqrt6,\ 20-3\sqrt6,\ 20),\\
 &(32+8\sqrt6,\ 32+16\sqrt6,\ 32+24\sqrt6).
\end{aligned}
$$

除去倍数并取加权平均，代入 $D=\sqrt{15}/4$、$E=\sqrt{10}/4$ 得

$$
\begin{aligned}
 -f'(\kappa)&=\frac{3\sqrt{15}}{2(4+\sqrt6)},\\
 H(\kappa)&=\frac{52+b\sqrt6}{10(4+\sqrt6)}
            =-C_*f'(\kappa).
\end{aligned}
$$

所以 $F_1(\kappa)=0$。这是使用精确阈值来定义相对余量的作用。设置的一阶贡献恰被 $2\eta/d$ 的一阶变化抵消。

### 固定阈值附近的查询集合

取充分小的 $\delta_0>0$，使闭区间 $K_0=[\kappa-\delta_0,\kappa]$ 上 $V,F>0$。在这一区间只保留列符号为 $++$ 的下列邻域，两种外侧行序均保留。I 类取 $(k,++)$，II 类取 $(k,-+)$，III 类取 $j$ 或 $k$ 和任一对相对行符号。同一类中，这些邻域的 $H_\Gamma$ 在 $K_0$ 上恒等于 $H$。其余邻域在端点都有 $H_\Gamma-H>0$。由有限性和连续性，缩小 $K_0$ 后有共同的正下界。于是 $H_\Gamma-H\le C_2t$ 保证 $t$ 充分小时所有最小化标架对都在保留的邻域内。

在保留的邻域中，每个活跃位置的输入和分析器各有唯一的定向导数向量使支撑函数取到最大值。先看输入。下表按支撑函数的横向坐标顺序列出取等向量。

| 位置 | 轴与自变量 | I | II | III |
|---|---|---:|---:|---:|
| $1$ | $j,\ (-A,C)$ | $(-2,0)$ | $(-2,0)$ | $(-2,0)$ |
| $2$ | $i,\ (B,-D_1)$ | $(2,2)$ | $(2,2)$ | $(2,0)$ |
| $3$ | $j,\ (B,D_1)$ | $(2,0)$ | $(2,0)$ | $(2,0)$ |
| $4$ | $i,\ (-A,-C)$ | $(-2,4)$ | $(-2,0)$ | $(-2,0)$ |

这里用到 $C,D_1>0$、$2A>C$ 和 $2B>D_1$。对分析器，I 类的 $i$ 轴自变量为 $(-N,-w_m)$，选出 $(-2,4)$，II 类为 $(N,-w_m)$，选出 $(2,2)$。两者都用到 $2N>w_m$。III 类中这两个坐标的绝对值为 $(N,w_m)$ 或 $(w_m,N)$，符号唯一确定矩形的取等顶点。因 $w_m,N,V,W>0$，$j$ 轴的两个自变量都非零，$k$ 轴的第一个自变量非零，故它们也各有唯一的取等向量。

同一个导数向量可以来自几个不同的实际字母，它们的高阶项可能不同。在每个位置分别保留实现所选输入导数和分析器导数的全部准入字母。取两组字母的全部有序对，每对都保留两个标签。这样得到的查询集合在 $K_0$ 上固定。任何其余活跃查询至少有一个角色未取到最大值，故由紧性和有限性，存在统一的 $m_0>0$ 使 $h_l-G\ge m_0$。

### 同时输运两个标架

在保留的邻域中，固定的导数向量使 $h_l$ 在 $K_0$ 上解析。$T^{-1}$ 解析且连同一阶导数有界，故均衡方程给出的 $X_0(a)$ 也有这些性质。定义

$$
 B_1(a)=\Gamma_a(tX_0(a)).
$$

在 $a_0\in K_0$ 取任意最小化标架对 $A_f,B_f$，用它自己的邻域构造 $B_1$。令 $R(a)=B_1(a_0)^{\mathsf T}B_1(a)$，将标架对移至 $A_f R(a),B_f R(a)$。它们仍为正向标架，在 $a_0$ 处回到原标架对。以 $O_{C^1}$ 同时控制函数值及其对 $a$ 的一阶导数。由 $R,R'$ 有界和均衡后的标架距离界，

$$
\begin{aligned}
 B_f R-B_1(a)&=(B_f-B_1(a_0))R=O_{C^1}(t^2),\\
 A_f R-B_1(a)&=(A_f-B_1(a_0))R=O_{C^1}(t^2),\\
 (A_f-B_f)R&=O_{C^1}(d^2).
\end{aligned}
$$

固定实际查询 $(\sigma,v_0,n_0)$，令 $x=n_0^{\mathsf T}A_f Rv_0$、$y=n_0^{\mathsf T}B_f RU_\sigma v_0$ 和 $m=n_0^{\mathsf T}B_1(a)v_0$。先作差再除以 $d$，得

$$
\begin{aligned}
\frac{x-y}{d}
 &=n_0^{\mathsf T}\left[\frac{(A_f-B_f)R}{d}
        -B_f R\frac{U_\sigma-I}{d}\right]v_0\\
 &=-\sigma n_0^{\mathsf T}B_1(a)K v_0+O_{C^1}(t^2),\\
 x,\ y&=m+O_{C^1}(t^2).
\end{aligned}
$$

其中第一项除以 $d$ 后仍为 $O_{C^1}(d)$，这一步用到了两个标架之间更小的偏移。活跃位置的反对称项首项绝对值至少为 $\sqrt6/4$，中心首项绝对值至多为 $3/4$。因此取绝对值与计算极角正弦均保留上述误差界。

输运时 $\rho$ 固定，故 $2\eta/d=a+t\theta+O_{C^1}(t^2)$。由 $\eta,\eta'=O(d)$，将 $\eta$ 换成 $\sin\eta$ 后此式仍成立，且 $\cos\eta=1+O_{C^1}(d^2)$。于是每个活跃查询都满足

$$
\frac{\Psi_\eta}{d}
=|n_0^{\mathsf T}B_1(a)K v_0|-(a+t\theta)S(m)+O_{C^1}(t^2).
$$

右端显式部分可以对 $t$ 作泰勒展开。每个字母由固定的四元数公式给出，随 $t$ 解析。固定字母表后，$B_1$ 由该表的 $X_0(a)$ 和指数映射给出。在 $K_0$ 与充分小的闭 $t$ 区间的直积上，显式部分的 $\partial_t^2$ 和 $\partial_a\partial_t^2$ 一致有界。这里延拓的是每个字母的公式，既不变动准入名单，也无需求 $\rho$ 对 $t$ 的导数。分别对显式部分及其 $a$ 导数展开，代入均衡方程，得到

$$
\begin{aligned}
 \frac{\Psi_\eta}{d}
 &=f(a)+t[L_l(X_0)+G-\theta S_l]+O_{C^1}(t^2)\\
 &=f(a)+t[F_1(a)-(h_l-G)]+O_{C^1}(t^2).
\end{aligned}
$$

### 双向比较与归一化

对保留的查询，$h_l-G$ 在 $K_0$ 上恒为零。其余活跃查询的得分除以 $d$ 后，至少低于保留查询 $m_0t/2$，只需取 $t$ 充分小。五个非活跃位置在首项已有固定的正差距，故只用函数值的界就能排除。对输运所得的任一标架对，最大带符号间距非负。因此它的最大区间间距除以 $d$ 再减去 $f+tF_1$，恰等于固定列表中各查询余项的最大值。

记这些余项为 $R_\xi(a)$，下标 $\xi$ 遍历该列表。对任意 $a,b\in K_0$，有

$$
 \left|\max_\xi R_\xi(b)-\max_\xi R_\xi(a)\right|
 \le\max_\xi|R_\xi(b)-R_\xi(a)|
 \le C_1 t^2|b-a|.
$$

即使达到最大值的字母或标签改变，最大值仍满足同一利普希茨界。现在令

$$
 J_2(a)=g_{\rho a/\kappa}/d-f(a)-tF_1(a).
$$

从 $a$ 处的最小化标架对出发，输运到 $b$ 处作试验，便有 $J_2(b)-J_2(a)\le C_1t^2|b-a|$。从 $b$ 处的最小化标架对出发可得反向界，两个起点允许使用不同的邻域。由 $g_\rho=f(\kappa)=F_1(\kappa)=0$，得到

$$
 |J_2(a)|\le C_1 t^2(\kappa-a)=C_1\kappa t^2u
 \qquad(a\in K_0).
$$

在其余区间 $u\ge\delta_0/\kappa$，故全区间的 $O(t^2)$ 函数值估计已给出 $O(t^2u)$，包括两处分界。$f,F_1$ 在阈值附近解析且在阈值处为零，故 $f/u,F_1/u$ 在那里有界，在其余区间则由连续性和紧性有界。对 $u>0$ 乘以

$$
\frac{d}{\rho u}
 =\frac{2}{\kappa u}\left(1-\frac{t C_*}{\kappa}+O(t^2)\right).
$$

由此得到开头的归一化公式，余项为 $O(t^2)$，对 $u$ 随 $t$ 趋于零的速度没有限制。

## 有限启动下 I 类标架的局部切换 {#ou-native-cayley-finite-switch}

在 $a_F$ 附近，比较两种中点标架。沿用上表的记号，$i$ 型取 $(i,-+)$，$k$ 型取 $(k,++)$，即给定中间行去向 $d_0$ 和相对行符号 $(\epsilon,\delta)$。两型的列符号都取 $++$，各自允许两种外侧行序。类型按 $B_f$ 所在的坐标邻域判定，$A_f$ 在 $SO(3)$ 中自由选取。

存在与启动和守卫无关的常数 $h,t_0,C_3>0$，使以下结论成立。任取满足 $0<t<t_0$ 的既约有理数 $t$ 和守卫余量 $\tau_2<\tau\le\tau_*$。固定这次启动及其 26 个字母，令

$$
\begin{aligned}
 J_F&=[a_F-h,a_F+h]\subset(0,a_V),\\
 \eta&=\rho a/\kappa,\qquad a\in J_F .
\end{aligned}
$$

记两型中最大区间间距的实际最小值为 $G_i(a),G_k(a)$。在整个 $J_F$ 上，$g_\eta=\min(G_i,G_k)$。差值 $G_i-G_k$ 在此区间恰有一个零点 $a_t$，它在区间内部，满足 $|a_t-a_F|\le C_3t$。

当 $a<a_t$ 时只有 $i$ 型最优，在 $a=a_t$ 时两型都达到最小值，当 $a>a_t$ 时只有 $k$ 型最优。唯一性指两型最小值的交点。它不决定哪种外侧行序取胜，也不决定最优标架对的个数。

### 在每个邻域内定位

对固定的 $a$，96 个中心互异。由连续性和紧性，它们在 $J_F$ 上的两两距离有共同的正下界。取充分小的固定半径 $R_0>0$，使闭球 $\|Y\|\le R_0$ 在各 $\Gamma_a$ 下的像互不相交，且旋转指数有光滑局部逆。对每个邻域定义

$$
 G_\Gamma(a)=\min_{\substack{A_f\in SO(3)\\ \|Y\|\le R_0}}
 \max_{\mathcal Q}\Psi_\eta(x,y),\qquad B_f=\Gamma_a(Y).
$$

目标连续，参数域固定且紧，故最小值达到且随 $a$ 连续。每型取对应两个 $G_\Gamma$ 中较小的一个。一个类型即使在全局比较中落后，也要控制其自身的最小化标架对。为此在同一球内比较试验值和下界。

沿用[有限标架稳定性证明中的逐位置估计](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-finite-frame-stability)。以 $\mathcal P_l$ 表示活跃位置 $l$ 的实际设置对集合，令

$$
 \mathcal H_l(Y)=\max_{(n_0,v_0)\in\mathcal P_l}
 \left[|n_0^{\mathsf T}B_f K v_0|\cos\eta
 -\frac{2\sin\eta}{d}S(n_0^{\mathsf T}B_f v_0)\right].
$$

反对称项的绝对值和极角正弦一致远离零。由[四个位置的展开](#ou-native-cayley-slack-equalization)，球内每一项对 $Y$ 的导数都是 $L_l+O(t+R_0)$。先估计每一项的增量再取最大值，得到

$$
 \mathcal H_l(Y)-\mathcal H_l(Z)
 =L_l(Y-Z)+O\bigl((t+R_0)\|Y-Z\|\bigr).
$$

由于 $X_0$ 一致有界，本邻域的均衡坐标 $Y_0=tX_0(a)$ 落在球内。记 $Z_\Gamma=H_\Gamma+\theta f'$。由于 $t^2=O(d)$，均衡方程给出每个位置 $l$ 都满足 $\mathcal H_l(Y_0)=f+tZ_\Gamma+O(d)$。利用 $\max_l L_l(X)\ge c_0\|X\|$，先取小 $R_0$ 再取小 $t$，便有

$$
 \max_l\mathcal H_l(Y)
 \ge f+tZ_\Gamma+\tfrac12 c_0\|Y-Y_0\|-O(d).
$$

试取 $A_f=B_f=\Gamma_a(Y_0)$。实际得分除以 $d$ 后，活跃位置的最大值与 $\mathcal H_l(Y_0)$ 相差 $O(d)$，其余五个位置有固定的首项差距，故 $G_\Gamma/d\le f+tZ_\Gamma+O(d)$。

对本邻域任一最小化标架对，每次报告使中心移动至多 $\eta$，故 $|x-y|\le G_\Gamma+2\eta=O(d)$。扣除 $U_\sigma-I=O(d)$ 的影响后，在两种角色中各取趋近三个坐标轴的实际设置。两组基的逆一致有界，九个配对齐全，故 $A_f-B_f=O(d)$。

在每个位置选实现 $\mathcal H_l(Y)$ 的 $(n_l,v_l)$，记 $m_l=n_l^{\mathsf T}(A_f-B_f)v_l$。由 $\max_\pm|u\pm v|=|u|+|v|$，两个标签中较大的中心差绝对值是 $|m_l|+d|n_l^{\mathsf T}B_f K v_l|+O(d^2)$。两中心的极角正弦与 $S(n_l^{\mathsf T}B_f v_l)$ 都只差 $O(d)$，故

$$
 \mathcal H_l(Y)+|m_l|/d-O(d)
 \le G_\Gamma/d\le f+tZ_\Gamma+O(d).
$$

结合增长下界得 $\|Y-Y_0\|=O(d)$，再用增量估计得每个 $\mathcal H_l(Y)=f+tZ_\Gamma+O(d)$，所以四个 $m_l$ 都是 $O(d^2)$。

换成极限坐标轴的代价是 $O(t\|A_f-B_f\|)$。按原行序，列 $i,j$ 分别只缺第 1、3 行。以 $A_{f,\ell},B_{f,\ell}$ 表示两标架的第 $\ell$ 列，则 $(A_{f,\ell}+B_{f,\ell})\cdot(A_{f,\ell}-B_{f,\ell})=0$ 中缺项的系数绝对值是 $2P+O(t)$，可由另两项控制缺项。第三列取叉积。于是 $\|A_f-B_f\|\le O(d^2)+O(t)\|A_f-B_f\|$，吸收末项得到

$$
\begin{aligned}
 G_\Gamma/d&=f+tZ_\Gamma+O(t^2),\\
 B_f&=\Gamma_a(tX_0+O(t^2)),\qquad A_f-B_f=O(d^2).
\end{aligned}
$$

### 两型各自保留的查询

在 $a_F$ 处，按[一阶比较](#ou-native-cayley-slack-switches)，只有这两型的四个邻域达到 $H$。由有限性和连续性，缩小 $h$ 后，其余邻域的 $H_\Gamma-H$ 在 $J_F$ 上有共同的正下界。对全局最小化标架对，[有限标架估计](appendix-a-native-cayley-low-guard-profile.md#ou-native-cayley-finite-frame-stability)使 $B_f$ 落在某个球中，因而其值必等于该球中的最小值。一次项的差乘以 $t$ 后大于一致的二阶误差，故 $g_\eta=\min(G_i,G_k)$。

每型的两种行序有相同的 $Z_\Gamma$，记作 $Z_i,Z_k$。两型的输入项相同，分析器项相差 $2w_m F$，故

$$
 \Delta(a)=Z_i-Z_k=\frac{w_m F}{w_o+w_m}.
$$

在 $J_F$ 上 $P>2/3$ 且 $V<0$。令 $v=-V,\ w=W$，则 $w-2v=P-2Q+\nu(2P-Q)>0$。两型的输入都取[阈值附近输入表](#ou-native-cayley-slack-uniform)中 I 类的四个向量，依次为 $(-2,0),(2,2),(2,0),(-2,4)$，因为 $C,D_1>0$ 且 $2A>C,\ 2B>D_1$。将分析器系数向量按行序和符号变换，得到以下横向坐标和取等导数。交换外侧行只改变等权项的次序。

| 类型 | 受测轴 | 支撑函数自变量 | 取等导数 |
|---|---|---|---|
| $i$ | $j$ | $(w_m,N)$ | $(2,0)$ |
| $i$ | $k$ | $(-w_m,N)$ | $(-4,2)$ |
| $i$ | $i$ | $(-v,-w),\ (w,v)$ | $(2,2),\ (2,2)$ |
| $k$ | $i$ | $(-N,-w_m)$ | $(-2,4)$ |
| $k$ | $j$ | $(-N,-w_m)$ | $(-2,-4)$ |
| $k$ | $k$ | $(v,-w),\ (-w,v)$ | $(0,2),\ (-4,2)$ |

在轴 $i$ 上，两个候选导数的得分之差为 $(x,y)\cdot[(2,2)-(-2,4)]=2(2x-y)$。表中 $i$ 型的两项分别由 $w>2v$ 和 $2w>v$ 得正号，$k$ 型由 $2N>w_m$ 得负号。轴 $j$ 的两个自变量及轴 $k$ 的第一个自变量均非零，选择也严格。

故在每个邻域内，每个位置都能固定两个角色各自唯一的取等导数。保留实现它们的全部实际字母，取两组的全部有序对和两个标签。其余活跃查询至少有一个角色严格落后，由紧性和有限性得一致间隔 $h_l-G\ge m_0>0$。

### 留在原邻域的输运

在两型中的任一固定邻域，所选导数使 $h_l$ 及 $X_0$ 在 $J_F$ 上解析且一阶导数有界。仍取 $B_1(a)=\Gamma_a(tX_0(a))$。从 $a_0\in J_F$ 处达到 $G_\Gamma$ 的标架对出发，按[上述输运](#ou-native-cayley-slack-uniform)右乘 $R(a)=B_1(a_0)^{\mathsf T}B_1(a)$。有

$$
\begin{aligned}
 B_f R-B_1(a)&=(B_f-B_1(a_0))R=O_{C^1}(t^2),\\
 (A_f-B_f)R&=O_{C^1}(d^2).
\end{aligned}
$$

从 $B_f R$ 中去掉同一邻域的左右因子，即左乘 $(D_e\Pi B(P))^{\mathsf T}$，右乘 $\operatorname{diag}(\alpha,\beta,1)$，所得中点旋转与 $\exp([tX_0(a)]_\times)$ 相差 $O(t^2)$。单位元附近的旋转对数光滑，故其旋转向量为 $tX_0(a)+O(t^2)$，在整个 $J_F$ 上范数都小于 $R_0$。这样，输运后的标架对仍可在原邻域内作试验。

固定 $\rho$ 和实际字母表，弯折路线按 $B_f R U_\sigma$ 的次序作用。上面的两个偏移界正是逐查询输运展开所需的界。活跃位置上的反对称项和正弦仍远离零，显式部分的混合导数 $\partial_a\partial_t^2$ 仍有界。此处只对显式部分作泰勒展开，无需对最小化标架或最大值求导。将均衡方程用于本邻域，得到

$$
 \Psi_\eta/d=f+t[Z_\Gamma-(h_l-G)]+O_{C^1}(t^2).
$$

故输运试验的最大间距除以 $d$ 再减去 $f+tZ_\Gamma$，恰是固定列表上各余项的最大值。其余活跃查询至少低 $m_0t/2$，五个非活跃位置在首项就有固定差距。这个最大值的利普希茨常数至多为 $C_4t^2$，因为最大值之差的绝对值不超过各项之差的绝对值的最大值。

令 $E_\Gamma=G_\Gamma/d-f-tZ_\Gamma$。从 $a$ 输运至 $b$，起点取等，终点给出上界，故 $E_\Gamma(b)-E_\Gamma(a)\le C_4t^2|b-a|$。从 $b$ 处的最小化标架对反向输运即得另一侧的界。

同型两种行序减去的项相同，对两个余项同时取负再用最大值不等式，便知取较小值仍保留此界。于是

$$
\begin{aligned}
 L_t(a)&=(G_i-G_k)/d=t\Delta(a)+R_t(a),\\
 \|R_t\|_\infty+\operatorname{Lip}_{J_F}R_t&\le C_5t^2.
\end{aligned}
$$

### 唯一交点

单凭余项的函数值界只能把零点限制在 $a_F$ 附近。要排除反复相交，注意 $F(P_F)=0$，而上面已证 $\dot F(P_F)>0$，点表示对 $P$ 求导。于是

$$
 \Delta'(a_F)=
 \left.\frac{w_m}{w_o+w_m}\right|_{a_F}\dot F(P_F)p'(a_F)>0.
$$

再缩小与 $t$ 无关的 $h>0$，使 $\Delta'\ge m>0$ 在 $J_F$ 上成立。由余项的利普希茨界，对 $a<b$ 有

$$
 L_t(b)-L_t(a)\ge (tm-C_5t^2)(b-a)>0
$$

只需 $t$ 充分小。又因 $\Delta(a_F)=0$，左端值至多为 $-tmh+C_5t^2<0$，右端值至少为 $tmh-C_5t^2>0$。连续性和严格递增性给出唯一的内部零点，且 $m|a_t-a_F|\le|\Delta(a_t)|\le C_5t$。取 $C_3=C_5/m$ 即得位置界。

差值的符号确定两侧的最优类型。零点处两组互不相交的邻域各自达到全局最小值，故两型确实共存。

## 有限启动下的阈值左侧斜率 {#ou-native-cayley-slack-slope}

固定 $t$ 和实际菜单。归一化余项的一致界控制了可能的极限值，还需证明极限存在。令 $e=\rho-\eta$，在 $0<e<\rho$ 时以 $z=\sin e$ 为变量，则

$$
\begin{aligned}
 \cos\eta&=\cos\rho\sqrt{1-z^2}+\sin\rho\,z,\\
 \sin\eta&=\sin\rho\sqrt{1-z^2}-\cos\rho\,z.
\end{aligned}
$$

此时 $\cos\rho,\sin\rho$、实际设置和 $U_\sigma$ 都是常量。两个中心是标架元素的多项式。每个平方根都可用平方等式与非负约束表示，绝对值也一样。故 $\Psi_\eta$ 是 $z$ 和两个标架的半代数函数，允许实系数。$SO(3)$ 由 $A^{\mathsf T}A=I$ 和 $\det A=1$ 定义，是紧半代数集。

这里用 Tarski–Seidenberg 投影定理，即半代数集的坐标投影仍为半代数集。见 Bochnak、Coste 和 Roy，[*Real Algebraic Geometry*](https://doi.org/10.1007/978-3-662-03718-8)（Springer，1998，§2.2）。令 $M_z(A_f,B_f)$ 为所有查询的带符号间距的最大值。它的图像可由所有得分都不超过给定值且至少一个取等来描述。这个最大值连续，故在 $SO(3)^2$ 上达到最小值。于是 $(z,y)$ 属于最小值函数的图像当且仅当

$$
\begin{aligned}
 &\exists\,(A_f,B_f)\in SO(3)^2 \quad M_z(A_f,B_f)=y,\\
 &\nexists\,(\widetilde A,\widetilde B)\in SO(3)^2
                 \quad M_z(\widetilde A,\widetilde B)<y .
\end{aligned}
$$

第一项是投影，第二项是投影的补集。取交再除以 $z>0$，可知 $g_{\rho-e}/z$ 是 $z$ 的半代数函数。它介于 $0$ 和 $2e/z$ 之间，故在零附近有界。若下极限与上极限不同，在两者之间取一水平值，则严格低于和严格高于这一水平的两个互不相交的半代数集都在零处聚集。但实直线上的半代数集是有限个点和区间之并，因为有限个非零多项式只在有限个根处分隔符号区间。因此两个集合都必须包含某个 $(0,\varepsilon)$，矛盾。由 $z/e\to1$，$g_{\rho-e}/e$ 的极限存在。

现在固定 $t$ 令 $u\downarrow0$。归一化公式中的误差界与 $u$ 无关，取极限后仍为 $O(t^2)$。由于 $a-\kappa=-\kappa u$，任意在端点取零的可微函数 $\varphi$ 都满足 $\varphi(a)/u\to-\kappa\varphi'(\kappa)$。分别用于 $f$ 和 $F_1-C_*f/\kappa$，得到斜率的常数项和一次项系数

$$
\begin{aligned}
 -2f'(\kappa)&=\frac{3\sqrt{15}}{4+\sqrt6},\\
 -2\left[F_1'(\kappa)-\frac{C_*}{\kappa}f'(\kappa)\right]
 &=-2\bigl[H'(\kappa)+C_*f''(\kappa)\bigr].
\end{aligned}
$$

这里取的是间距对剩余角度余量 $e$ 的斜率，$g_\eta$ 对 $\eta$ 的左导数为它的负值。

计算一次项系数只需对曲线参数求一次导数。在 $K_0$ 上有 $A+N=2Q$、$V>0$ 和 $F>0$，故 $T_0=2(w_o+w_m)H$ 可写为

$$
T_0=8w_oQ+4w_m B+\lambda_1 w_o C+\lambda_2 w_m D_1+\lambda_3 w_o w_m,
$$

其中 $(\lambda_1,\lambda_2,\lambda_3)$ 在 I、II、III 类依次为 $(-4,-2,2),(0,-2,4),(0,0,6)$。把 $H+C_*f'$ 通分，在 $\kappa$ 处分子为零，所以一次项系数等于

$$
\left.\frac{2C_*(w_oD+w_mE)'-T_0'}{w_o+w_m}\right|_{a=\kappa},
\qquad
p'(a)=\frac{c(D-E)}{w_o+w_m}.
$$

### 一次项系数的根式

以下只在端点计算，令 $x=\sqrt6,\ y=\sqrt{15}$，记 $M=w_oD+w_mE$。撇号表示对 $a$ 求导，点表示沿曲线对 $P$ 求导。由上式和阈值处的各量得

$$
\begin{aligned}
 (c,D,E)&=(x/4,y/4,xy/12),\\
 (B,C,D_1)&=(x/10,x/20,3/10),\\
 M&=3y/10,\qquad w_o+w_m=(4+x)/5,\\
 p'(\kappa)&=y(3x-7)/16,\\
 \dot a&=1/p'(\kappa)=16(7+3x)/(5y).
\end{aligned}
$$

因此 $\beta=p'(\kappa)(2C_*\dot M-\dot T_0)/(w_o+w_m)$。由 $\dot c=-s/c,\ \dot D=Q/D,\ \dot E=s/E$ 得

$$
\begin{aligned}
 (\dot Q,\dot s,\dot c,\dot D,\dot E)
 &=(-1,2,-x/3,1/y,x/y),\\
 \dot r&=\dot a Q/D-a/D^3=16(1+x)/25,\\
 \dot\nu&=\dot a c/E+a\dot c/E^3=(80+48x)/25.
\end{aligned}
$$

对权重及输入系数用乘积法则，得

$$
\begin{aligned}
 75(\dot w_o,\dot w_m)&=(360+72x,-72-32x),\\
 75(\dot B,\dot C,\dot D_1)&=(-216-70x,72+7x,210+72x),\\
 \dot M&=D\dot w_o+w_o\dot D+E\dot w_m+w_m\dot E\\
 &=12(7+x)/(5y).
\end{aligned}
$$

将 $T_0$ 的四项按系数分开，令

$$
\begin{aligned}
 (U_1,U_2,U_3,U_4)&=(8w_o Q+4w_m B,\ w_o C,\ w_m D_1,\ w_o w_m),\\
 375(\dot U_1,\dot U_2)&=(-864-288x,\ 396+118x),\\
 375(\dot U_3,\dot U_4)&=(324+162x,\ 144+232x).
\end{aligned}
$$

用 $(1,\lambda_1,\lambda_2,\lambda_3)$ 与 $(\dot U_1,\dot U_2,\dot U_3,\dot U_4)$ 作内积，以下用下标 $b$ 按 $1,13,24$ 的次序列出三类值。利用 $y^2=15$ 和 $x^2=6$，得到

$$
\begin{aligned}
 \tfrac{375}{4}(\dot T_0)_b&=
 (-702-155x,\ -234+79x,\ 276x),\\
 \tfrac{375}{4}\,2C_*\dot M&=2(52+bx)(7+x).
\end{aligned}
$$

记 $R_b=\tfrac{375}{4}(2C_*\dot M-\dot T_0)$，则

$$
\begin{aligned}
 (R_1,R_{13},R_{24})&=(1442+273x,\ 1118+207x,\ 1016+164x),\\
 \beta&=\frac{(3x-7)R_b}{20y(4+x)}.
\end{aligned}
$$

展开分子并用 $x^2=6$ 即得开头的三个根式。因 $54>49$，公共因子中的 $3x-7>0$。又有 $R_1-R_{13}=324+66x$、$R_{13}-R_{24}=102+43x$ 且 $R_{24}>0$，故三个系数严格递减且均为正。

在同一充分小的 $t$ 下，前一类与后一类的实际正斜率之差为 $t$ 乘以相应的正系数差再加 $O(t^2)$。六种菜单的余项界一致，故 I 类严格高于 II 类，II 类严格高于任一 III 类菜单。III 类四种菜单的斜率完全相同。

令 $Z_L=\bar qLq\bar L$，则 $r=Z_L(L\bar R)$，同一左因子的无翻转地址给出 $r=Z_L$。在两位符号翻转时，直接相乘得 $L\bar R\in\{\pm i,\pm j,\pm k\}$。用 $L\bar R$ 共轭将 $i$ 送到 $\pm i$，故两种地址在每个发射下的读数至多相差一个符号。

按地址表的四行依次取翻转 $13,23,12,13$，再取这些地址的两组三元符号同时反号所得的地址。到第 $3$ 级为止，八个左因子都已有这样的两位翻转地址。第 $4$ 至 $6$ 级只增加相应的无翻转地址。对任意标架对及任一路径，输入或分析方向反号会将 $(x,y)$ 变成 $(-x,-y)$。每个极角 $p$ 都变成 $\pi-p$，两个标量报告区间都关于零反射，截断也随之反射。角度差与区间距离保持不变。因此四种菜单对每个标架对给出相同的最大值，在同一发射下具有相同的 $\rho$、$g_\eta$ 和左斜率。
