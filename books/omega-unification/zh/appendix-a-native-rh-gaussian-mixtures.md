# 高斯模型混合、固定阈值与前向网格

把不同高斯模型混合，或在每个模型中改变固定阈值，能否绕过完整 RH 相关的高斯符号障碍？
本页证明一个混合后仍成立的局部谱质量不等式，在下文四个右端点计数条件下由此得到显式的有限时窗误差下界。
在足够大的每个固定跨度上，对真正连续的前向圆路径，这个下界排除比较误差趋零的共同格宽逼近机制；
允许格宽随模型变化时，则迫使一部分模型始终保留正尺度的粗网格。
另一个精确结果把有限时差匹配刻画为 Toeplitz 集的反正弦像的凸包，
给出至多 $N+1$ 个模型及其实际路径、整窗误差和直接代价；实际目标在足够细的网格上最终不满足该条件。
这些限制针对高斯网格机制。[任意固定跨度的全类对数阶](appendix-a-native-rh-all-horizon-circle-cost.md#sec-rh-all-horizon-cost)
由短尺度三角核和余项转动共同实现。

本页采用 `ARGUED` 手工推导约定。
RH、完整谱与原生度量沿用[全局谱实现](appendix-a-native-rh-global-observables.md)，
路径类、提升行程和变分问题沿用[平稳前向圆轨道](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-setting)。
下文会明确给出所需的有限计数前提；其数值证据不升级为新的内核证书。

## 完整目标与高斯比较类 {#sec-rh-gm-setting}

令 $I$ 索引所有有符号非平凡零点出现项，保留解析重数。固定

$$
\begin{aligned}
w_k&=(1/4+\gamma_k^2)^{-1},\qquad M=\sum_{k\in I}w_k\in(0,\infty),\\
\mu&=\sum_{k\in I}\frac{w_k}{M}\delta_{\gamma_k},\qquad
F(t)=\frac{K(t)}M=\int e^{it\omega}\,d\mu(\omega).
\end{aligned}
$$

给定谱的 $\gamma_k$ 实且非零，$\mu$ 是对称概率且 $\mu(\{0\})=0$。
令 $\beta$ 为正虚部上的共轭对概率：不同正虚部 $\gamma$ 的解析重数为 $r_\gamma$ 时，

$$
\beta(\{\gamma\})=\frac{2r_\gamma}{M(\gamma^2+1/4)},\qquad
F(t)=\int_0^\infty\cos(\gamma t)\,d\beta(\gamma).
$$

相等虚部只合并质量；所有出现项、两种符号和尾部仍在这个总质量一的目标中。
使用原来的实站点时间、正交归一的 $u,v$ 和圆

$$
q(\theta)=u\cos\theta+v\sin\theta,\qquad \rho_0=1/\sqrt2-1/2.
$$

六个角宽 $\pi/3$ 的前向扇区按门序 $(1,910,462,1,910,462)$ 循环。
原类 $\mathcal A$ 是所有对每个实时间平移不变的 Borel 连续圆路径概率律，
几乎每条路径有局部绝对连续的全局非递减实提升 $\Theta$，紧区间逐样本行程有限。
允许任意潜变量依赖、停留、无统一上界的非负速度和无限期望。
对固定 $H>0$，记 $\|G\|_H=\sup_{0\le t\le H}|G(t)|$，原问题仍为

$$
V_H(\delta)=\inf_{\substack{\Pi\in\mathcal A\\\|C_\Pi-F\|_H\le\delta}}
\rho_0\mathbb E_\Pi[\Theta(H)-\Theta(0)],\qquad
C_\Pi(t)=\mathbb E_\Pi\langle Q(0),Q(t)\rangle.
$$

以下高斯模型只定义比较类与特定构造子类。
一个连续中心高斯符号相关为
$C(t)=\mathbb E[\operatorname{sign}Z(0)\operatorname{sign}Z(t)]$，
其中 $Z$ 是实、联合中心、方差一的平稳高斯族，协方差 $R$ 连续。
取 $\operatorname{sign}(0)=1$。高斯族不要求有连续样本路径。
模型混合指在任意概率空间 $(\mathcal M,P)$ 上对这些相关取平均，模型与时间的求值联合可测。
不同模型可有不同协方差和任意潜在维数。
扩展类允许每个模型预先选定 $z_m\in[-\infty,\infty]$，使用
$B_m(t)=\operatorname{sign}(Z_m(t)-z_m)$。
阈值在给定模型后固定，不由该条件高斯样本选取，也不随时间改变。
无穷阈值约定为 $B_{+\infty}=-1$、$B_{-\infty}=1$；平稳高斯均值和正方差可经标准化归入此类。

## 谱空隙、显式常数与主要结论 {#sec-rh-gm-results}

计数 $N_+(t)$ 包含所有实际非平凡零点的解析重数，端点约定为 $0<\operatorname{Im}\rho\le t$。
本页的分离结论以以下四个计数值及这一计数语义为前提：

$$
N_+(14)=0,\qquad N_+(57/4)=1,\qquad N_+(42)=N_+(43)=7.
$$

其既有 FLINT 3.6.0、128 位 Arb 运行与相应 ABI 记录是可错的数值证据。
所报告的 `verified` 守卫合取精确输入及往返一致、有限输出、唯一 `fmpz` 提取、
与预期 `fmpz` 相等及包含关系；输出的 `is_exact`、`is_int`、`equal_si` 另行记录为一，
并非该守卫新增的合取项。这些前提不声称新的计数重算、ABI 审计或 Lean 验证。
没有公开版本化数值出处可供本页进一步核实时，四个计数值保留其显式条件证据身份。

右包含差 $N_+(v)-N_+(u)$ 计数 $(u,v]$。
因此最小正支持点 $b$ 存在，$14<b\le57/4$，且
$p=\beta(\{b\})>0$、$\mu(\{b\})=\mu(\{-b\})=p/2$。
同时 $\mu((-b,b))=0$，正支持在 $(42,43]$ 内为空，故
$42<3b\le171/4<43$。
定义正数

$$
r=\min\left\{\frac{3b-42}{8},\frac{43-3b}{8},\frac b8\right\},\qquad s=b/2,
$$

以及 $j(y)=(1-y^2)_+^3$、$\chi(y)=1-10y^3+15y^4-6y^5$。
取三个偶测试函数

$$
\begin{aligned}
f(\omega)&=j((|\omega|-b)/r),\qquad \ell(\omega)=j(\omega/s),\\
d(\omega)&=\bigl||\omega|-3b\bigr|,\\
h(\omega)&=\begin{cases}
1,&d(\omega)\le3r,\\
\chi((d(\omega)-3r)/r),&3r<d(\omega)<4r,\\
0,&d(\omega)\ge4r.
\end{cases}
\end{aligned}
$$

它们非负、至多一且属于 $C_c^2(\mathbb R)$。
$h$ 的正支撑在 $[3b-4r,3b+4r]\subset(42,43)$，负支撑对称；
$f$ 的两瓣围绕 $\pm b$，互不相交且远离零。
因此

$$
\mu(f)\ge p,\qquad \mu(h)=\mu(\ell)=0,\qquad \ell(0)=1.
$$

这里不排除 $f$ 支撑内还有其他目标原子，且允许 $b=57/4$。
所需积分常数为

$$
\begin{aligned}
A_{f0}&=64r/35,& A_{f2}&=768/(25\sqrt5\,r),\\
A_{h0}&=14r,& A_{h2}&=15/r,\\
A_{00}&=32s/35,& A_{02}&=384/(25\sqrt5\,s),\\
B_f&=(A_{f0}+A_{f2})/\pi,& B_h&=(A_{h0}+A_{h2})/\pi,\\
B_0&=(A_{00}+A_{02})/\pi,& \tau_0(H)&=2A_{02}/(\pi H).
\end{aligned}
$$

每个 $A_{g0}$ 是 $\int|g|$，$A_{g2}$ 是 $\int|g''|$。
再置

$$
\begin{aligned}
H_M&=\max\{1,8A_{f2}/(\pi p),384A_{h2}/(\pi p^3)\},\\
\epsilon&=\min\{p/(4B_f),p^3/(192B_h)\}>0,\\
H_T&=\max\{H_M,8192A_{02}/(\pi\epsilon^2)\},\\
\epsilon_T&=\min\{\epsilon/8,\epsilon^2/(4096B_0)\}>0.
\end{aligned}
$$

这些都是原频率与原时间变量中的有限符号常数，不需要数值求值。
下面证明以下结论。
对任意中心高斯符号模型混合 $\bar C$ 及其谱概率 $\bar\nu$，

$$
\bar\nu(h)\ge\bar\nu(f)^3/12.
$$

若 $E=\|\bar C-F\|_H$，则每个 $H>0$ 都满足

$$
\left(p-B_fE-\frac{2A_{f2}}{\pi H}\right)_+^3
\le12\left(B_hE+\frac{2A_{h2}}{\pi H}\right).
$$

从而每个固定 $H\ge H_M$ 上均有 $E\ge\epsilon$，有限时窗一致范数中的闭凸包也满足此下界。
对任意固定阈值模型混合，在 $H\ge H_M$ 时有

$$
E+2\sqrt{B_0E+\tau_0(H)}\ge\epsilon;
$$

特别地，$H\ge H_T$ 时 $E\ge\epsilon_T$。
后文把这些相关下界转为实际前向网格律的格宽条件，并给出精确的有限凸包判据。

## 测试函数的积分与有限时窗控制 {#sec-rh-gm-tests}

在 $(-1,1)$ 上，

$$
j'(y)=-6y(1-y^2)^2,\qquad j''(y)=-6(1-y^2)(1-5y^2).
$$

$j,j',j''$ 在两端与外部零函数匹配，且逐项积分多项式给 $\int j=32/35$。
$j'$ 的两个非零极值位于 $\pm1/\sqrt5$，模长均为 $96/(25\sqrt5)$；
沿零、正极值、零、负极值、零的变化求和，得到
$\int|j''|=384/(25\sqrt5)$。
两瓣缩放给出 $A_{f0},A_{f2}$，单瓣尺度 $s$ 给出 $A_{00},A_{02}$。
对渐消函数，$\chi'=-30y^2(1-y)^2$，其最小值为 $-15/8$，
$\chi''$ 在两端为零，且 $\int_0^1\chi=1/2$、$\int_0^1|\chi''|=15/4$。
每瓣 $h$ 有长 $6r$ 的平台和两个积分为 $r/2$ 的渐消段，故两瓣积分为 $14r$；
四个尺度 $r$ 渐消段给 $\int|h''|=15/r$。
这些端点恒等式同时证明 $C^2$ 匹配与所有测试函数的取值界。

对其中任意 $g$，统一记 $A_{g0}=\int|g|$、$A_{g2}=\int|g''|$、
$B_g=(A_{g0}+A_{g2})/\pi$；$g=\ell$ 时即为 $A_{00},A_{02},B_0$。
定义反变换

$$
\psi_g(t)=\frac1{2\pi}\int_{\mathbb R}e^{-it\omega}g(\omega)\,d\omega.
$$

它实且偶。紧支撑及 $C^2$ 匹配允许无边界项地分部积分两次，给出

$$
|\psi_g(t)|\le\frac{A_{g0}}{2\pi},\qquad
|\psi_g(t)|\le\frac{A_{g2}}{2\pi t^2}\quad(t\ne0).
$$

分别在 $|t|\le1$ 和 $|t|>1$ 积分，及在 $|t|>H$ 积分，得到

$$
\|\psi_g\|_1\le B_g,\qquad
\int_{|t|>H}|\psi_g(t)|\,dt\le\frac{A_{g2}}{\pi H}.
$$

可积性使 Fourier 反演成立：$g(\omega)=\int\psi_g(t)e^{it\omega}\,dt$。
对有限谱测度的配对可用绝对可积 Fubini。
两个归一化偶相关在全实线上的差至多二，在 $[-H,H]$ 上的误差为 $E$ 时，因而

$$
|\nu(g)-\mu(g)|\le B_gE+\frac{2A_{g2}}{\pi H}.
$$

全线的误差只用在显式尾项中；这里没有从有限时间数据推断 Fourier 唯一性。

## 单模型谱支配与混合后保留的质量不等式 {#sec-rh-gm-mass}

先考虑一个中心、方差一的联合高斯对，相关系数为 $x$。
对 $-1<x<1$，可写成 $A$ 与 $xA+\sqrt{1-x^2}B$，其中 $A,B$ 为独立标准正态。
平面极角均匀，异号概率为 $\arccos(x)/\pi$，故符号相关为

$$
\phi(x)=\frac2\pi\arcsin x.
$$

$x=1$ 时两符号几乎必然相同，$x=-1$ 时相反，公式也包含这两个奇异端点。
因此 $C=\phi(R)$；$R$ 连续等价于 $C$ 连续，因为 $R=\sin(\pi C/2)$。

为得到足够强的正性，写
$A(x)=\arcsin x=\sum_{n\ge1,\ n\ {\rm odd}}a_nx^n$，
$a_n>0$，由二项式级数积分及 $x\uparrow1$ 得 $\sum a_n=\pi/2$。
令 $A^3=\sum b_nx^n$。微分算子
$\mathcal D=(1-x^2)d^2/dx^2-xd/dx$ 满足
$\mathcal D A=0$、$\mathcal D(A^3)=6A$。
在 $|x|<1$ 内比较系数，得到

$$
\begin{aligned}
(n+2)(n+1)a_{n+2}&=n^2a_n,\\
(n+2)(n+1)b_{n+2}&=n^2b_n+6a_n,\qquad b_1=0,\\
\frac{b_n}{a_n}&=6\sum_{\substack{1\le j<n\\j\ {\rm odd}}}\frac1{j^2}.
\end{aligned}
$$

最后一式由除以第一递推式后逐步相加得到。
二值方波的正奇数正弦 Fourier 系数为 $4/(\pi j)$，其均方为一；
Parseval 给 $1=(8/\pi^2)\sum_{j\ge1,\ j\ {\rm odd}}j^{-2}$。
于是 $\phi^3$ 与 $\phi$ 的第 $n$ 个奇系数之比为
$(24/\pi^2)\sum_{j<n,\ j\ {\rm odd}}j^{-2}<3$。
因此 $3\phi-\phi^3$ 有非负系数，总和为二，级数在 $[-1,1]$ 绝对一致收敛。

协方差矩阵的每个整数逐项幂都是张量幂向量的 Gram 矩阵，故正半定。
非负系数求和及有限矩阵极限遂说明：每个单模型的 $3C-C^3$ 是正定函数。
令 $B(t)=\operatorname{sign}Z(t)$，其相关 $C$ 自身的有限 Gram 和是
$\mathbb E|\sum_j a_jB(t_j)|^2\ge0$，且 $C(0)=1$。
Bochner 定理把连续 $C$ 表示为对称谱概率 $\nu$。
有界 Fubini 将 $C^3$ 表示为 $\nu*\nu*\nu$ 的变换；
$3C-C^3$ 的正谱测度质量为二。
有限有符号测度的全线 Fourier 唯一性因此给出测度支配

$$
3\nu\ge\nu*\nu*\nu.
$$

此式只逐模型使用。现在令 $f_+,f_-$ 为 $f$ 在 $b,-b$ 处的两瓣。
三个正瓣自变量之和位于 $h=1$ 的 $[3b-3r,3b+3r]$，负瓣同理。
两个事件不相交，每个函数乘积至多一，故逐点有

$$
h(x+y+z)\ge f_+(x)f_+(y)f_+(z)+f_-(x)f_-(y)f_-(z).
$$

若 $m=\nu(f)$，对称性给 $\nu(f_+)=\nu(f_-)=m/2$。
非负积分及谱支配给出

$$
\nu^{*3}(h)\ge2(m/2)^3=m^3/4,\qquad \nu(h)\ge m^3/12.
$$

任意归一化可测模型混合的 $\bar C=\mathbb E_m C_m$ 连续、偶且正定，零点值为一，
所以自身也有谱概率 $\bar\nu$。
无需选取一个可测谱测度核：上一节的可积反变换把
$\nu_m(g)$ 写成 $\int\psi_g(t)C_m(t)\,dt$。
联合可测性及有界 Fubini 使配对可测，并给
$\bar\nu(g)=\mathbb E_m\nu_m(g)$。
对 $0\le m_m=\nu_m(f)\le1$ 用 Jensen，便得

$$
\bar\nu(h)\ge\frac{\mathbb E_m m_m^3}{12}
\ge\frac{(\mathbb E_m m_m)^3}{12}=\frac{\bar\nu(f)^3}{12}.
$$

也可令 $u=\mathbb E_m m_m$，积分恒等式
$m_m^3-u^3-3u^2(m_m-u)=(m_m-u)^2(m_m+2u)\ge0$ 验证这一步。
混合所保留的是这个局部质量不等式；证明没有把非线性表达式
$3\bar C-\bar C^3$ 当作正定函数。

## 有限时窗下界与固定阈值 {#sec-rh-gm-floors}

记 $u=B_fE+2A_{f2}/(\pi H)$、$v=B_hE+2A_{h2}/(\pi H)$。
测试估计给 $\bar\nu(f)\ge(p-u)_+$、$\bar\nu(h)\le v$，
代入质量不等式即得 $(p-u)_+^3\le12v$。
当 $H\ge H_M$ 时，两个尾项分别至多为 $p/4$ 和 $p^3/192$。
若 $E<\epsilon$，则 $u<p/2$、$v<p^3/96$；左端严格大于 $p^3/8$，
而右端严格小于 $p^3/8$，矛盾。因此 $E\ge\epsilon$。
不等式对 $[0,H]$ 上的一致极限封闭，故也分离连续中心符号相关的闭凸包。
允许 $H=H_M$，并未判定 $E=\epsilon$ 是否能取到。

对一个固定阈值模型，令 $m=\mathbb E B_z(t)$。
$C_z-m^2$ 是中心化符号的协方差，故正定。
其连续性可直接验证：在
$(A,xA+\sqrt{1-x^2}B)$ 中让 $x\to x_0\in[-1,1]$，
两坐标几乎必然收敛，有限阈值的边界事件概率零，故有界收敛适用，包含 $x_0=\pm1$。
无穷阈值的常相关另行包含；模型平均的连续性再用有界收敛。
Bochner 因而使单模型的谱概率含至少 $m^2\delta_0$。
混合后也如此，记

$$
v_0=\mathbb E_m m_m^2\le\bar\nu(\ell)
\le B_0E+\tau_0(H).
$$

第一步使用 $\ell\ge0$、$\ell(0)=1$，最后一步使用 $\mu(\ell)=0$。
零频还可有其他质量，不需要遍历性或原子质量恰等于 $m^2$。

在同一个高斯族上耦合 $B_z$ 与 $B_0$。
标准正态在零与 $z$ 之间的质量为 $|m|/2$，故
$\mathbb P(B_z(t)\ne B_0(t))=|m|/2$、
$\mathbb E|B_z(t)-B_0(t)|=|m|$，无穷阈值也成立。
展开两个乘积之差，得所有实 $t$ 上
$|C_z(t)-C_0(t)|\le2|m|$。
平均并用 Cauchy–Schwarz，得到阈值混合与对应零阈值混合之差至多 $2\sqrt{v_0}$。
后者受中心下界约束，因此

$$
\epsilon\le E+2\sqrt{B_0E+\tau_0(H)}\qquad(H\ge H_M).
$$

若 $H\ge H_T$，则 $\tau_0(H)\le\epsilon^2/4096$。
假设 $E<\epsilon_T$，有 $E<\epsilon/8$、$B_0E<\epsilon^2/4096$，
于是上式右端小于 $\epsilon/8+\epsilon/16<\epsilon$，矛盾。
非零平稳高斯均值和正方差经标准化成为固定阈值；零方差符号为常数，也已包含。
这些结论没有使用非零阈值的反正弦公式。

## 高斯标签到实际连续前向律 {#sec-rh-gm-paths}

现在每个模型由实正半定、方差一的协方差序列 $(r_k)_{k\in\mathbb Z}$、固定阈值 $z$、
正有限格宽 $a$ 和 $0<\eta<1$ 指定，参数可测。
正半定性给出一致的有限高斯分布，可数积延拓得到 $\mathbb R^{\mathbb Z}$ 上的概率 $\Gamma_r$。
协方差只依赖指标差，使该概率在双向整数平移下严格平稳。
有限高斯分布随有限协方差弱连续，即使矩阵奇异也如此：
可用连续的正半定平方根作用于标准高斯向量验证。
柱事件生成可数积 Borel 结构，单调类论证使 $r\mapsto\Gamma_r$ 成为可测概率核。
阈值映射为 Borel；有限阈值的等号事件在可数个坐标上仍为零概率。
令 $B_n=\operatorname{sign}(Z_n-z)$，并独立取 $V$ 在 $[0,1)$ 上均匀。
混合测度

$$
P(dm)\,\Gamma_{r_m}(dZ)\,dV
$$

非负且总质量为一。令 $U=aV$、$b_n=U+na$，比较路径在
$[b_n,b_{n+1})$ 上取 $S(t)=B_nu$。
它是计算用的阶跃路径，实际律由下面的正时长插值给出。
记 $c_k=\mathbb E B_0B_k$，其中 $c_0=1$。
若 $x/a=k+v$、$0\le v<1$，均匀起点使两次观测的指标差为 $k,k+1$ 的概率分别为 $1-v,v$，故

$$
T_a(x)=\mathbb E\langle S(0),S(x)\rangle=(1-v)c_k+vc_{k+1}.
$$

这对所有固定阈值成立。写 $S(t)=Y(t)u$，标量符号过程 $Y$ 的条件均值为 $\mathbb E B_0$；
其偶相关连续、正定且在零点归一化。

这是[一般前向网格构造](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-grid-laws)
在二值标签上的具体化。置 $A_n=\pi\mathbf1_{\{B_{n-1}\ne B_n\}}$，
选 $\theta_0\in\{0,\pi\}$ 使 $q(\theta_0)=B_{-1}u$，并定义

$$
J_n=\begin{cases}
\sum_{j=0}^{n-1}A_j,&n>0,\\
0,&n=0,\\
-\sum_{j=n}^{-1}A_j,&n<0.
\end{cases}
$$

对 $b_n\le t\le b_{n+1}$，取

$$
\Theta(t)=\theta_0+J_n+A_n\min\{(t-b_n)/(\eta a),1\},\qquad Q(t)=q(\Theta(t)).
$$

$J_{n+1}=J_n+A_n$ 使所有端点相接，且完成转向后的方向恰为 $B_nu$。
提升在两侧都锚定一致，全局连续非递减；每个紧区间只遇有限个格点，
所以逐样本分段线性、局部绝对连续且行程有限。
每个样本速度至多 $\pi/(\eta a)$；不同模型的速度可无界。
翻转前进半圈，经过三个连续原扇区，后续翻转继续同一个六扇区前向循环。
没有翻转时 $A_n=0$，路径停留。

整部、余数、有限角和及上述求值式均为 Borel。
有理时刻求值生成 $C(\mathbb R,q(\mathbb R))$ 的紧开 Borel 结构，故推前得到 Borel 路径概率。
对任意实平移 $h$，将 $U-h$ 写成 $U'+ka$，其中 $0\le U'<a$。
$U'$ 仍均匀；给定它后标签只按确定整数重编号，独立性和严格整数平稳性保持其分布。
插值与该变换交换；提升锚点可能改变整圈，但 $Q$ 不变。
因此整个路径律对每个实平移平稳，参数混合后仍然平稳，确实属于 $\mathcal A$。

在确定时刻，$Q$ 与 $S$ 只可能在格子首段比例 $\eta$ 内不同。
单位向量给 $\mathbb E\|Q(t)-S(t)\|\le2\eta$。
内积的两因子展开因此给所有实滞后上的相关误差至多 $4\eta$，混合后为

$$
s_{\rm comp}\le4\mathbb E_m\eta_m.
$$

设 $c_1=\mathbb E B_0B_1$，每个边界翻转概率为 $(1-c_1)/2$，与阈值均值无关。
均匀起点使确定时刻落入转向窗的概率为 $\eta$，其条件角速度为 $A_n/(\eta a)$。
因此平均角速度为 $\pi(1-c_1)/(2a)$。
对非负速度先积分时间、再积分模型的 Tonelli 恒等式给直接实际长度

$$
L_H(\Pi)=\frac{\pi H\rho_0}{2}\,
\mathbb E_m\left[\frac{1-c_{1,m}}{a_m}\right].
$$

等式允许无穷值；期望有限当且仅当显示的非负速率积分有限。
逐样本有限行程与有限均值是不同条件，跨度端点也没有额外修正项。
这里计算全部提升行程，没有以谱一阶矩替代实际长度。

## 连续高斯比较与相邻符号损失 {#sec-rh-gm-comparison}

对一个中心高斯序列，先把 $r_k$ 在原网格 $ka$ 上作线性插值，偶延拓为 $R_a$。
这个连续函数在 $\mathbb R$ 上正定。
事实上，将可数正半定双线性型取零空间商并完备化，得到单位 Gram 向量 $v_n$，
满足 $\langle v_i,v_j\rangle=r_{j-i}$。
独立均匀 $U\in[0,a)$ 下，辅助阶跃向量 $v_{\lfloor(t-U)/a\rfloor}$ 的相位平均 Gram 核
正是 $R_a(t-s)$：若 $(t-s)/a=k+v$，指标差为 $k,k+1$ 的概率为 $1-v,v$。
每个有限 Gram 和是平方范数的期望，所以非负，且 $R_a(0)=1$。
一致有限高斯分布给出平稳高斯族；其符号相关为 $\widetilde C_a=\phi(R_a)$。
这里仅要求协方差连续，不把这个辅助族当作连续前向路径。

若 $x/a=k+v$、$0\le v<1$，阶跃比较相关为

$$
T_a(x)=(1-v)c_k+vc_{k+1},\qquad c_k=\phi(r_k).
$$

$\phi$ 单调，故 $T_a(x)$ 与 $\widetilde C_a(x)$ 都在 $c_k,c_{k+1}$ 之间。
整数平稳性与二值性给

$$
|c_{k+1}-c_k|\le\mathbb E|B_{k+1}-B_k|=1-c_1,
\qquad \sup_{\mathbb R}|\widetilde C_a-T_a|\le1-c_1.
$$

公式可测依赖协方差坐标和宽度；模型混合及有界收敛得到连续中心符号比较
$\widetilde C$，与混合阶跃相关 $T$ 的全线误差至多
$\Delta=\mathbb E_m(1-c_{1,m})$。
当 $H\ge H_M$、$E=\|T-F\|_H$ 时，因而 $\epsilon\le E+\Delta$。
若只有一个共同宽度 $a\le H$，则
$\Delta=1-T(a)\le1-F(a)+E$，给出更尖锐的必要条件

$$
\epsilon\le2E+1-F(a).
$$

此处先插值每个协方差再取符号，未对平均相关施加非线性正性推断。

## 变化格宽必须保留的粗网格比例 {#sec-rh-gm-widths}

对任意平稳二值阶跃比较过程，记
$l_a(t)=1-T_a(t)=2\mathbb P(S(0)\ne S(t))\ge0$。
以时刻 $t+a$ 为中介的异号三角不等式及平稳性给
$l_a(a)\le l_a(t)+l_a(t+a)$。
若 $a\le z$，在 $0\le t\le z$ 积分，两段均包含于 $[0,2z]$，所以

$$
z(1-c_1)\le2\int_0^{2z}l_a(t)\,dt.
$$

对 $a\le z$ 的模型积分，用非负性把右端扩大到全部模型；
对其余模型用 $1-c_1\le2$，得到每个 $0<z\le H/2$ 上

$$
\begin{aligned}
\Delta&\le\frac2z\int_0^{2z}(1-T(t))\,dt+2P(a>z)\\
&\le4(E+L_F(2z))+2P(a>z),\\
L_F(t)&=\max_{0\le x\le t}(1-F(x)).
\end{aligned}
$$

因此中心模型在 $H\ge H_M$ 时满足

$$
5E+4L_F(2z)+2P(a>z)\ge\epsilon.
$$

等号 $a=z$ 包含在细网格部分，剩余概率准确为 $P(a>z)$。
对固定阈值，阶跃符号过程 $Y$ 的条件均值仍是 $m$，其相关连续、正定且归一化；
中心化协方差说明其谱含至少 $m^2\delta_0$。
对整个阶跃混合用 $\ell$ 测试，再把同一高斯标签、宽度及起点上的阈值换为零，得

$$
v_0=\mathbb E_m m_m^2\le B_0E+\tau_0(H),\qquad
E_0\le E+2\sqrt{B_0E+\tau_0(H)}.
$$

宽度分布完全相同，故对中心比较误差 $E_0$ 用上一不等式，得到

$$
5E+10\sqrt{B_0E+\tau_0(H)}+4L_F(2z)+2P(a>z)\ge\epsilon.
$$

若实际路径目标误差为 $e$、其比较误差至多 $s_{\rm comp}$，则 $E\le e+s_{\rm comp}$。
每个含 $E$ 的项均非递减，所以上述两个必要条件都可把 $E$ 替换为 $e+s_{\rm comp}$。
正时长构造特别给出 $s_{\rm comp}\le4\mathbb E_m\eta_m$。

现在先固定 $H\ge H_T$，再固定一个 $0<z\le H/2$，使
$4L_F(2z)\le\epsilon/4$；连续性与 $F(0)=1$ 保证存在这样的 $z$。
沿任何 $e,s_{\rm comp}\to0$ 的构造族，$E\to0$，且
$10\sqrt{\tau_0(H)}\le5\epsilon/32$。
重排必要条件后取下极限，得到

$$
\liminf P(a>z)\ge\frac{\epsilon-\epsilon/4-5\epsilon/32}{2}
=\frac{19\epsilon}{64}.
$$

中心模型在 $H\ge H_M$ 时无平方根项，同一选择给更强的 $3\epsilon/8$。
所以两种误差都消失时，格宽不能在模型概率意义下趋零。
这只是保留正比例粗网格模型的必要性，尚未判定保留该比例的任意变化格宽混合能否成功。

共同宽度的情形可以完全排除，因为尖点还迫使宽度趋零。
若 $E_j\to0$ 而某个子列 $a_j\ge a_*>0$，则在 $[0,a_*]$ 上

$$
1-T_j(x)=\frac{x}{a_j}(1-\bar c_{1,j})\le\frac{2x}{a_*}.
$$

既有尖点给 $(1-F(x))/x\to\infty$。
选一个固定 $0<x\le\min(H,a_*)$ 使此比值大于 $2/a_*+1$，
便得该子列 $T_j(x)-F(x)>x$，与 $E_j\to0$ 矛盾。
因此 $a_j\to0$，又与粗网格比例的必要界矛盾。
这排除中心模型在 $H\ge H_M$、任意固定阈值模型在 $H\ge H_T$ 的共同宽度逼近族，
前提始终是目标误差和比较误差同时趋零，与所付代价大小无关。

## 有限 Toeplitz 凸包的精确对应 {#sec-rh-gm-toeplitz}

固定整数 $N\ge1$、$a=H/N$，令

$$
\begin{aligned}
\mathcal T_N&=\{(r_1,\ldots,r_N):r_0=1,\ [r_{|i-j|}]_{i,j=0}^N\succeq0\},\\
\mathcal G_N&=\operatorname{conv}\{(\phi(r_1),\ldots,\phi(r_N)):r\in\mathcal T_N\}.
\end{aligned}
$$

实向量 $(F(a),\ldots,F(Na))$ 属于 $\mathcal G_N$，当且仅当这些时差能由
中心零阈值平稳高斯符号序列的概率混合精确匹配；至多 $N+1$ 个模型足够。
这不是任意阈值的判据。

每个二阶主子式给 $|r_k|\le1$，故 $\mathcal T_N$ 闭且有界，因而紧。
逐坐标反正弦像也紧。
$\mathbb R^N$ 中的 Carathéodory 定理使凸包中每点由至多 $N+1$ 个像点表示；
于是凸包是 $N+1$ 份紧像与概率单纯形乘积的连续像，所以同样紧。
任意概率重心也在这个凸包中：否则一个分离线性泛函在重心处严格超过像上的上确界，与积分矛盾。
对每个模型用反正弦公式，立即得到必要性。

为证充分性，选有限凸组合。对每个正半定 Toeplitz 矩阵取其有限维张成空间内的
Gram 向量 $v_0,\ldots,v_N$。
Toeplitz 恒等式使映射

$$
\sum_{j=0}^{N-1}t_jv_j\longmapsto\sum_{j=0}^{N-1}t_jv_{j+1}
$$

保持内积；零范数向量映为零范数，故在奇异矩阵情形也定义良好。
其定义域与像子空间等维，在全张成空间中的正交补也等维，
可在正交补间任选等距映射，延拓为整个空间上的正交算子 $O$。
于是 $O^kv_0=v_k$，$0\le k\le N$。
取该有限维空间的标准高斯向量 $G$，定义双向序列

$$
Z_n=\langle G,O^nv_0\rangle\qquad(n\in\mathbb Z).
$$

$G$ 的正交不变性使所有有限联合分布在整数平移下不变；
方差为一，所需有限协方差恰为 $r_k$。
反正弦公式再给所需符号相关，有限概率混合便匹配全部指定时差。
这同时处理 $N=1$、奇异矩阵及反正弦端点，没有假设未证明的平稳延拓。

对这个有限混合使用共同正宽度 $a$ 和任意 $0<\eta<1$ 的实际构造。
比较相关在每个网格点等于完整 $F$，在相邻点间线性插值。
定义完整谱的全线模量

$$
\omega_F(a)=\sup_{\substack{t\in\mathbb R\\|h|\le a}}|F(t+h)-F(t)|.
$$

插值值与当前 $F(t)$ 的差是两个距离不超过 $a$ 的差的凸平均，故同一个整窗上

$$
\|C_\Pi-F\|_H\le\omega_F(a)+4\eta,\qquad
L_H(\Pi)=\frac{\pi H\rho_0}{2a}(1-F(a)).
$$

代价使用 $\mathbb E_m c_{1,m}=F(a)$，不是单个模型的一阶谱矩。
有限正 $a,\eta$ 保证每个这样的律期望有限；没有把零时长阶跃当作实际律。

## 完整谱模量、条件代价及细网格失败 {#sec-rh-gm-mesh}

完整概率的绝对可和余弦级数使 $F$ 全线一致连续。
更定量地，令

$$
m_\beta(T)=\int_{(0,T]}\gamma\,d\beta(\gamma),\qquad
r_\beta(T)=\beta((T,\infty)).
$$

由 $|\cos(\gamma(t+h))-\cos(\gamma t)|\le\min(2,\gamma a)$，
全部质量非负且可和，得到

$$
\omega_F(a)\le a\,m_\beta(1/a)+2r_\beta(1/a).
$$

引用[常速代价的完整谱分部求和](appendix-a-native-rh-global-observables.md#常速圆轨道的最小期望弧长)，
其计数输入准确为

$$
N_+(T)=B(T)+O(\log^2T),\qquad
B(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right).
$$

这里重申所需推导以跟踪端点与归一化。
对每个正出现项用 $w(t)=2/(t^2+1/4)$、$g(t)=2t/(t^2+1/4)$，
分别计算 $(T,\infty)$ 上的 $\int w\,dN_+$ 及固定正下端点到 $T$ 的 $\int g\,dN_+$。
Stieltjes 分部积分保留 $T$ 处原子在矩中、排除在尾中。
$w(t)N_+(t)\to0$，$|w'(t)|=O(t^{-3})$，因此尾为 $O(\log T/T)$。
矩的主项来自
$g(t)=2/t+O(t^{-3})$、$B'(t)=\log(t/(2\pi))/(2\pi)$，
积分得 $\log^2T/(2\pi)+O(\log T)$。
累积余项在矩中的贡献有界，因为
$g(T)O(\log^2T)=O(\log^2T/T)$ 且 $\int^\infty|g'|\log^2t\,dt<\infty$；
其尾贡献为 $O(\log^2T/T^2)$。
除以原来的 $M$ 后，得到

$$
m_\beta(T)=\frac{\log^2T}{2\pi M}+O(\log T),\qquad
r_\beta(T)=O(\log T/T),\qquad
\omega_F(a)=O(a\log^2(1/a))\longrightarrow0.
$$

现在固定 $H\ge H_M$。
若实际目标向量属于 $\mathcal G_N$，上一节的中心比较还给一个连续高斯符号混合，
其误差至多 $\omega_F(a)+1-F(a)\le2\omega_F(a)$。
有限时窗下界迫使 $2\omega_F(H/N)\ge\epsilon$。
右端固定为正，而左端趋零，所以每个充分大的整数 $N$ 都不满足该凸包条件。
这已经允许不同高斯模型的任意概率混合，并非仅检验某一个正弦矩阵。
证明没有求数值特征值或解优化问题。

仍可准确陈述该条件若成立时的代价换算。
令 $D=\log(1/\delta)$，取

$$
N_\delta=\left\lceil\frac{HD^3}{\delta}\right\rceil,\qquad
a_\delta=H/N_\delta,\qquad \eta_\delta=\delta/16.
$$

固定 $H>0$，充分小的正 $\delta$ 使这些参数正且 $\eta_\delta<1$，并有
$a_\delta\le\delta/D^3$、
$\log(1/a_\delta)=D+3\log D+O_H(\delta/D^3)$。
故模量为 $O(\delta/D)<\delta/4$，连续化误差为 $\delta/4$。
如果该网格向量属于 $\mathcal G_{N_\delta}$，得到的实际律在同一整窗上误差小于 $\delta/2$。
尖点输入来自固定版本
[`ActualKernelCusp.lean`](https://github.com/the-omega-institute/trureturing/blob/b0a096f62db56e6c6723ee6f539660f1aaa70b2c/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean)
的 `cusp_remainder_bound`：

$$
1-F(a)=\frac{a}{2M}\log(1/a)-\frac{c_0a}{M}+O(a^2),\qquad
c_0=(\gamma_E-1+\log(2\pi))/2.
$$

直接长度公式于是给条件性结论

$$
L_H(\Pi_\delta)=\frac{\pi H\rho_0}{4M}D+O_H(\log D).
$$

在每个固定 $H\ge H_M$，其决定性凸包前提已被证明对充分小的 $\delta$ 为假。
所以这不是任意跨度的新对数上界族，也不是值函数尖锐系数。
中间跨度的凸包成员资格仍需另行判定。

## 高斯机制的边界与全类对数阶 {#sec-rh-gm-boundaries}

所有误差地板都在各自阈值以上的每个固定 $H$ 上成立，$H$ 不随容差变化。
它们不主张下界常数的最优性、等号可达性或最小律。
固定无穷阈值、常符号、零翻转、奇异高斯协方差和无限模型混合均已包含；
每个实际样本始终具有正有限宽度及正时长，扩展期望通过非负积分处理，不相减无穷值。
变化格宽且保留正比例粗网格模型的混合、非高斯依赖与读出、样本选择或时变阈值，
以及比较修改不消失的机制，仍未分类。
辅助连续高斯相关不提供实际前向路径；实际性与直接长度由独立的路径构造证明。

[完整类的周期化、同一正容差四个下确界与取到的对偶](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-periodic)
继续适用于任意固定跨度。
[局部尖锐值](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-sharp)
仍只在每个固定 $0<H\le H_{\rm grid}$ 上为
$V_H(\delta)=H\rho_0\log(1/\delta)/(2M\kappa_{\rm circ})+o_H(\log(1/\delta))$，
其中 $\kappa_{\rm circ}=(1-\cos\alpha)/\alpha$、$\tan(\alpha/2)=\alpha$、$\pi/2<\alpha<\pi$。
其完整端点原子、有限有符号恒等式、对数渐消后的非负剩余概率及正时长构造均保持原义；
标量极限先在固定有限块长和正余量下令容差趋零，再令余量趋零及块长趋无穷。
固定构造族的有界余项仍不推出值函数的有界余项。
常速基准、精确零容差可行但无限期望、常路径零代价阈值也保留在各自证明中。

对每个固定 $H>0$，[全类构造](appendix-a-native-rh-all-horizon-circle-cost.md#sec-rh-all-horizon-cost)与下界给出 $V_H(\delta)=\Theta_H(\log(1/\delta))$。
该构造先固定 $s>0$。容差充分小时，宽度区间 $[s/2,s]$ 上仍有质量 $s/(4M)>0$，另有余项转动。
它没有判定高斯混合的成员资格。一般跨度尖锐系数、非平凡正容差最小律及唯一性、
值函数有界余项或第二项和对偶内部原子极值仍未解决。本页的机制障碍也没有排除这些可能性。
圆路径的相关与代价结果也不推出原生控制、完整 Law III 或物理统一。
