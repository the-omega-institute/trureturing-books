# 任意固定跨度的前向圆轨道对数代价

在给定的整段时间内逼近完整 RH 相关，前向圆轨道平均要走多远？
无论预先指定的跨度 $H>0$ 多大，容差 $\delta$ 趋于零时，期望实际长度的下确界都只有 $\log(1/\delta)$ 阶。
[常速轨道](appendix-a-native-rh-global-observables.md#常速圆轨道的最小期望弧长)则需要平方对数阶的长度。

## 同一闭区间上的结论 {#sec-rh-all-horizon-cost}

`ARGUED`　沿用[原问题](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-setting)。
由 Levent Alpöge 的经典 RH 定理 [@thm-ou-ch03-imported-rh] 的[临界线结论](lean:D5/S3/Zeros/GRH.riemannHypothesis)，
每个非平凡零点都可写成 $\rho=1/2+i\gamma$，$\gamma$ 为实数。这里只对开带 $0<\operatorname{Re}\rho<1$ 内的 $\zeta$ 零点用这一结论。
以下求和保留两个符号，每个零点按解析重数重复。记

$$
\begin{aligned}
\mu_*&=\sum_\rho\frac{\delta_\gamma}{\gamma^2+1/4},
& M&=\mu_*(\mathbb R),\\
K(t)&=\int e^{it\gamma}\,d\mu_*(\gamma),
& F(t)&=K(t)/M .
\end{aligned}
$$

这里 $\delta_\gamma$ 为点质量。[原谱](appendix-a-native-rh-global-observables.md#原谱与平方谱的加性检验比较)和[高斯比较](appendix-a-native-rh-gaussian-mixtures.md#sec-rh-gm-setting)中的概率 $\mu$ 等于 $\mu_*/M$。
下文证明 $0<M<\infty$ 并算出其值。所有对数均为自然对数。

**结论。** 对每个固定的 $H>0$，存在 $\delta_H>0$ 和有限的 $B_H$，
使每个 $0<\delta<\delta_H$ 都有如下非负、总质量为一的 Borel 律 $\Pi$。
样本 $Q(t)=q(\Theta(t))$ 是原六扇区圆上的连续路径，时间 $t$ 遍历实站点时间轴。
整个律在每个实平移下不变，提升 $\Theta$ 局部绝对连续、非递减，每个样本在紧区间上行程有限。
以 $\rho_0=1/\sqrt2-1/2$ 计长，有

$$
\begin{aligned}
C_\Pi(t)&=\mathbb E_\Pi\langle Q(0),Q(t)\rangle,\\
\sup_{0\le t\le H}|C_\Pi(t)-F(t)|&\le 3\delta/8<\delta,\\
L_H(\Pi)&=\rho_0\mathbb E_\Pi[\Theta(H)-\Theta(0)]
\le B_H\log(1/\delta).
\end{aligned}
$$

结合[全类下界](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-lower)，闭容差与严格容差下的下确界均为
$V_H(\delta)=\Theta_H(\log(1/\delta))$。律和常数均可依赖于跨度。

想象一根指针，每隔 $r$ 个时间单位独立地选定两个对顶点之一。
若要换边，就向前走半圈。平均每格走 $\pi/2$ 弧度，故按 $dr$ 混合格宽，行程就按 $dr/r$ 累积。
若暂把转向看成瞬时的，并随机平移网格，相关就是三角形折线 $T_r(t)=(1-|t|/r)_+$。
实际路径会给每次转向留出正时间。

关键在于只用窄三角核承担原点的对数尖点。我们从算术公式求出曲率，
用它证明不同零点虚部在高频处足够稠密，能唯一确定紧支撑 $H^{-1}$ 分布的 Fourier 变换。
据此可在指定时窗上抽出一段三角核混合而保持剩余核正定。
剩余核在零点的亏量至多为线性阶，可用另一组旋转轨道按对数代价逼近。

## 从零点出现项到算术公式 {#sec-rh-ah-arithmetic}

### 完成函数与谱质量

先从 $\operatorname{Re}z>1$ 出发，置

$$
\xi(z)=\tfrac12 z(z-1)\pi^{-z/2}\Gamma(z/2)\zeta(z),
\qquad P(x)=\sum_{n\ge1}e^{-\pi n^2 x}\quad(x>0).
$$

逐项作 Mellin 积分，$\int_0^\infty P(x)x^{z/2}\,dx/x=\pi^{-z/2}\Gamma(z/2)\zeta(z)$，
取实部指数所得的积分有限，保证绝对可积。
对 Schwartz 高斯函数用 Poisson 求和，其 Fourier 变换在频率 $k$（核 $e^{-2\pi iky}$）为 $x^{-1/2}e^{-\pi k^2/x}$。
于是 $1+2P(x)=x^{-1/2}(1+2P(1/x))$。
积分在一处分开，小区间换元 $x\mapsto1/x$，除反射积分外还给出 $1/(z-1)-1/z$。故

$$
\xi(z)=\tfrac12+\frac{z(z-1)}2
\int_1^\infty P(x)(x^{z/2}+x^{(1-z)/2})\,\frac{dx}x .
$$

$x\ge1$ 时 $P(x)\le e^{-\pi x}/(1-e^{-\pi})$，在紧参数集上一切固定次对数因子仍可积。
这给出整延拓、$\xi(z)=\xi(1-z)$、共轭对称性和 $\xi(0)=\xi(1)=1/2$。
在 $|z|\le R$ 上，模长至多为常数乘
$1+(R+1)^2\int_1^\infty e^{-\pi x}x^{(R+1)/2}dx$。
用正实轴上 Gamma 函数的 Stirling 公式，最大模的对数为 $O((R+2)\log(R+2))$，故中心平移后的阶也至多为一。

当 $\sigma=\operatorname{Re}z>1$，Euler 乘积的对数 $\sum_{p,k\ge1}p^{-kz}/k$ 绝对收敛（$p$ 遍历素数），排除零点。又有

$$
\zeta(z)-\frac1{z-1}
=\sum_{n\ge1}\left(n^{-z}-\int_n^{n+1}x^{-z}dx\right).
$$

由导数估计，各差在紧集上一致为 $O(n^{-\sigma-1})$，故右侧延拓到 $\sigma>0$，在 $z=1$ 处由调和和式极限取值 $\gamma_E$。
若 $v\ne0$ 为实数，在 Euler 对数中逐项用 $3+4\cos y+\cos(2y)=2(1+\cos y)^2\ge0$，$y=kv\log p$，得

$$
|\zeta(\sigma)|^3|\zeta(\sigma+iv)|^4|\zeta(\sigma+2iv)|\ge1\qquad(\sigma>1).
$$

若 $1+iv$ 处为零，左侧在 $\sigma\downarrow1$ 时为 $O(\sigma-1)$，因为最后一因子有界。矛盾。
由 $\xi$ 的反射对称性及 $\xi(0)=\xi(1)=1/2$，$\xi$ 在开带外没有零点。
带内各前因子正则非零（Gamma 无零点），故 $\xi$ 与 $\zeta$ 的零点及解析重数相同。
$(1-2^{1-z})\zeta(z)$ 的交错级数从 $\sigma>1$ 延拓到 $\sigma>0$，因为配对差局部一致可和，落单末项趋零。
在 $z=1/2$ 每对之差都为正，乘子非零，故 $\xi(1/2)\ne0$。
至此，经典 RH 给出 $\xi(1/2+b)$ 的全部零点为 $b=\pm i\gamma$，$\gamma>0$，两侧重数相同。

对 $b\mapsto\xi(1/2+b)$ 在 $b=0$ 用 Jensen 公式。取避开零点的外半径 $2R<r<3R$，每个模不超过 $R$ 的零点每出现一次贡献至少 $\log2$。
边界对数均值减去中心对数值为 $O(R\log R)$（$R\ge2$），所以半径 $R$ 内含边界至多有 $O(R\log R)$ 个出现项。
在 $2^j<\gamma\le2^{j+1}$ 上倒数平方和为 $O((j+1)2^{-j})$，加上有界集内只有有限个零点，得 $\sum_{\gamma>0}\gamma^{-2}<\infty$。
Hadamard 分解定理对上述零点不含原点、阶至多为一的整函数给出因子 $(1-b/\lambda)e^{b/\lambda}$ 和前因子 $e^{A+Bb}$。
各因子在有界圆盘上与一之差为 $O_R(|\lambda|^{-2})$，可正规收敛地配对。
偶性使零处导数为零，故 $B=0$。于是

$$
\xi(1/2+b)=\xi(1/2)\prod_{\gamma>0}(1+b^2/\gamma^2).
$$

由 Stirling 公式和 $x>1$ 时 $\zeta(x)\ge1$，$\xi(x)$ 在正轴无界，故乘积非空。于是 $0<M<\infty$。
$K$ 的级数绝对一致收敛，实、偶、连续。将有限指数和的模平方对 $\mu_*$ 积分即得 Gram 正性。
离开零点，同一尾界保证对数导数级数局部正规收敛。写 $b=z-1/2$，得

$$
X(z)=\frac{\xi'(z)}{\xi(z)}=\sum_{\gamma>0}\frac{2b}{\gamma^2+b^2},
\qquad X(1)=M/2 .
$$

记 $\psi=\Gamma'/\Gamma$。在 $z=1$ 处把 $(z-1)\zeta(z)$ 合并求导，
得 $X(1)=1+\gamma_E-(\log\pi)/2+\psi(1/2)/2$。
Euler 的 Gamma 乘积给 $\psi(1)=-\gamma_E$，对 Legendre 倍元公式取对数导数给 $\psi(1/2)=-\gamma_E-2\log2$。因此

$$
M=2+\gamma_E-\log(4\pi).
$$

### 在一条直线上比较变换

只取 $z=2+2\pi i\tau$，$\tau\in\mathbb R$，用 $\mathcal L f=\int_0^\infty e^{-zt}f(t)\,dt$。
令 $Y(t)=e^{t/2}K(t)=\sum_\rho e^{\rho t}/[\rho(1-\rho)]$，其中 $\rho(1-\rho)=1/4+\gamma^2$。
阻尼后绝对值之和为 $Me^{-3t/2}$。逐项积分，把 $1/(b-i\gamma)$ 和 $1/(b+i\gamma)$ 配对，用 $b^2-1/4=z(z-1)$，得

$$
\mathcal L Y
=\sum_{\gamma>0}\frac{2b}{(\gamma^2+1/4)(b^2+\gamma^2)}
=\frac{bM-X(z)}{z(z-1)}.
$$

这条直线上没有极点。算术侧用 von Mangoldt 函数 $\Lambda(p^k)=\log p$（$k\ge1$），其余整数上为零。置 $L=\log(2\pi)$，并定义

$$
\begin{aligned}
U_{\rm ar}(x)&=\sum_{n\ge2}\Lambda(n)(x/n-1)_+
-x\log x+(1+\gamma_E)x\quad(x>0),\\
d_j&=\frac1{2j(2j+1)},\qquad
Z(t)=\sum_{j\ge1}d_j e^{-2jt}\quad(t\ge0).
\end{aligned}
$$

$U_{\rm ar}$ 有别于亏量 $M-K$。斜坡和为 $x\sum_{n\le x}\Lambda(n)/n-\sum_{n\le x}\Lambda(n)$，
含右端点。新项入列时值为零，且局部只有有限项，故连续。
由相邻偶奇倒数之差求和得 $\sum d_j=1-\log2$，所以 $Z$ 绝对一致收敛，
$W=\mathcal L Z=\sum d_j/(z+2j)$，绝对积分之和为 $\sum d_j/(2+2j)<\infty$。

从 $\log n$ 起积分第 $n$ 项得 $\Lambda(n)n^{-z}[(z-1)^{-1}-z^{-1}]$。
其绝对积分为 $\Lambda(n)/(2n^2)$，由 $\Lambda(n)\le\log n$ 可和。
在 $\sigma>1$ 对 Euler 对数求导，导数级数局部绝对一致收敛，得 $\sum\Lambda(n)n^{-z}=-\zeta'(z)/\zeta(z)$。
对 $te^t$ 一项分部积分，边界用 $te^{-t}\to0$，得

$$
\mathcal L[U_{\rm ar}(e^t)]
=-\frac{(\zeta'/\zeta)(z)}{z(z-1)}
-\frac1{(z-1)^2}+\frac{1+\gamma_E}{z-1}.
$$

先令 $\tau\ne0$，于是 $w=z/2$ 的虚部为 $\pi\tau\ne0$，满足[双伽马函数级数](lean:D5/S3/Weil/ZetaGamma/GammaSeries.hasSum_digamma_series)的非整数条件。
对 $1/\Gamma(w)=we^{\gamma_Ew}\prod_{j\ge1}(1+w/j)e^{-w/j}$ 作对数微分也可得到这一级数。于是

$$
\begin{aligned}
\psi(w)+\gamma_E+1/w&=\sum_{j\ge1}(1/j-1/(w+j)),\\
\frac{\psi(z/2)/2+\gamma_E/2+1/z}{z}
&=\sum_{j\ge1}\frac1{2j(z+2j)}.
\end{aligned}
$$

在避开极点的任一紧集上，第一式右侧级数的第 $j$ 项 $1/j-1/(w+j)=w/[j(j+w)]$ 一致为 $O(j^{-2})$，故该级数正规收敛。
第二式两边加 $(z-1)W$，右侧逐项合成 $d_j(2j+1+z-1)/(z+2j)=d_j$，总和为 $1-\log2$。
令 $G(t)=U_{\rm ar}(e^t)-Y(t)-L+Z(t)$。代入

$$
X(z)=\frac1z+\frac1{z-1}-\tfrac12\log\pi+\tfrac12\psi(z/2)+\frac{\zeta'}{\zeta}(z).
$$

利用 $-1+M/2+L-(\log\pi)/2=\gamma_E/2$ 及 $1+\gamma_E-M-L=\log2-1$ 消去常数项和一次项，得到

$$
\begin{aligned}
z(z-1)\mathcal L G
&=-\frac{\zeta'}{\zeta}(z)-\frac z{z-1}+z(1+\gamma_E)-bM\\
&\quad+X(z)-(z-1)L+z(z-1)W\\
&=\tfrac12\psi(z/2)+\gamma_E/2+1/z\\
&\quad+z(z-1)W-z(1-\log2)=0.
\end{aligned}
$$

以下取 $\widehat f(x)=\int_{\mathbb R} e^{-ixt}f(t)\,dt$，反演因子为 $1/(2\pi)$。
将正半轴上的 $e^{-2t}G(t)$ 在其余处补零。上述绝对积分界使它属于 $L^1$。
其变换在 $x=2\pi\tau\ne0$ 处为零，连续性补上零频。
Fourier 唯一性给出几乎处处为零，正半轴上的连续性给出逐点相等，包括每个入列点。
右连续性再补上 $t=0$，且直接有 $U_{\rm ar}(1)-L+Z(0)=M$。由偶性，

$$
K(t)=e^{-|t|/2}\bigl[U_{\rm ar}(e^{|t|})-L+Z(|t|)\bigr]\quad(t\in\mathbb R).
$$

## 全时窗的曲率与尖点 {#sec-rh-ah-curvature}

正半轴上把上式展开为

$$
\begin{aligned}
K(t)&=e^{t/2}(1+\gamma_E-t)-Le^{-t/2}\\
&\quad+\sum_{j\ge1}d_j e^{-(2j+1/2)t}+\sum_{n\ge2}W_n(t),\\
W_n(t)&=\Lambda(n)(e^{t/2}/n-e^{-t/2})\mathbf1_{\{t\ge\log n\}}.
\end{aligned}
$$

每个有界窗内只出现有限个斜坡。平凡零点级数及任意固定阶导数在 $\operatorname{Re}t>0$ 内正规收敛，
因为紧集上指数衰减压过多项式。因此素数幂入列点之间 $K$ 实解析。
由 $(2j+1)d_j=1/(2j)$ 与对数级数，$Z'=Z+\frac12\log(1-e^{-2t})$。
每个斜坡激活后 $W_n'-W_n/2=\Lambda(n)e^{-t/2}$，入列时 $W_n=0$。故

$$
\begin{aligned}
D_1(t)&=K(t)/2-e^{t/2}+e^{-t/2}[L+\tfrac12\log(1-e^{-2t})],\\
K'_+(t)&=D_1(t)+e^{-t/2}\sum_{n\le e^t}\Lambda(n),\\
K'_-(t)&=D_1(t)+e^{-t/2}\sum_{n< e^t}\Lambda(n).
\end{aligned}
$$

斜率跳量为 $\Lambda(n)/\sqrt n$，连续性排除了点质量的导数。
入列点外 $W_n''=W_n/4$。对前两项作用 $\partial_t^2-1/4$ 得 $-e^{t/2}$，
而 $((2j+1/2)^2-1/4)d_j=1$，余下指数项构成几何级数。因此在 $(0,\infty)$ 上按分布有

$$
\begin{aligned}
K''&=g(t)\,dt+\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\delta_{\log n},\\
g(t)&=K(t)/4-e^{t/2}+\frac{e^{-t/2}}{e^{2t}-1}.
\end{aligned}
$$

$\Lambda(n)=0$ 时没有奇点。负半轴的左右导数交换并反号，跳量同号，密度为 $g(|t|)$。
$F$ 的曲率除以 $M$ 即得。即使窗端落在入列点，窗内斜率用内侧迹，闭区间限制的曲率测度仍含端点原子，开端点则不含。

### 零点附近的余项

记 $c=1/2$、$d=(\gamma_E+L)/2$、$c_0=d-c$。
当 $0<t<\log2$，$K'=D_1$。由 $(1-e^{-2t})/t\to2$、$t\log t\to0$ 和 $M/2-1+L+\frac12\log2=d$，有
$K'=c\log t+d+o(1)$。导数在零附近可积，积分后令正下端点趋零，由连续性恢复函数。
再拼接有限段，得全线局部绝对连续。

由 $e^{-t/2}/(e^{2t}-1)=1/(2t)-3/4+O(t)$，有 $r_2(t)=g(t)-c/t\to(M-7)/4$。
故每个有限 $H>0$ 都有 $\int_{(0,H]}t\,|K''|(dt)<\infty$，去掉权重则总变差无穷。
在 $0<t\le1/2<\log2$ 上，$r_1=K'-c\log t-d$ 趋于零且 $r_1'=r_2$。
两次积分得

$$
\begin{aligned}
K(t)&=M+ct\log t+c_0t+E(t),\\
E(t)&=\int_0^t(t-y)r_2(y)\,dy,\qquad
\lim_{t\downarrow0}E(t)/t^2=(M-7)/8 .
\end{aligned}
$$

极限用 $y=tv$ 及有界支配。零处右、左差商分别趋于 $-\infty,+\infty$。
为得到显式界，由 $e^{-x}\ge1-x$ 与 $e^x\ge1+x$ 得
$-1\le1/(e^x-1)-1/x\le0$（$x>0$）。
取 $x=2t$，乘 $e^{-t/2}$ 再加 $(e^{-t/2}-1)/(2t)\in[-1/4,0]$，得指数商减 $1/(2t)$ 落在 $[-5/4,0]$。

由 $\log2=\int_1^2dx/x>1/2$，半单位内无斜坡。
积分比较给 $0\le\gamma_E\le1$，$2<\pi<4$ 给 $0\le L\le3$。
结合 $0\le Z\le1$、$1\le e^{t/2}\le2$ 得 $-3\le K\le5$，因此

$$
-4\le r_2\le1/4,\qquad |r_1|\le4t,\qquad |E(t)|\le2t^2 .
$$

### 扣除尖点后只剩有限曲率

令 $L_s=c\int_0^s T_r\,dr$，$s>0$。$T_r$ 是 $\mathbf1_{[0,r]}/\sqrt r$ 的自相关，
所以 $L_s$ 正定，由支配收敛知其连续，且为偶函数，支撑为 $[-s,s]$，$L_s(0)=cs$。
当 $0<t<s$ 时，从 $t$ 到 $s$ 积分得

$$
\begin{aligned}
L_s(t)&=c(s-t-t\log(s/t)),\\
L_s'(t)&=c\log(t/s),\qquad L_s''(t)=c/t\quad(0<t<s).
\end{aligned}
$$

在 $\pm s$ 处函数和斜率均接到零。固定 $0<a<\min(1/2,\log2)$。
给定任意有限 $H>0$，取实偶 $\chi\in C_c^\infty$，在 $[-H-2,H+2]$ 恒为一，
例如把稍大区间的示性函数与支撑充分小、积分为一的偶光滑核卷积。
$R=\chi K-L_a$ 连续、紧支撑且绝对连续，零处右斜率趋于 $d+c\log a$，左斜率相反。
其二阶分布导数为有限有符号测度

$$
\begin{aligned}
R''&=\left[\chi g(|t|)+2\chi'K'+\chi''K
-\frac{c\mathbf1_{\{0<|t|<a\}}}{|t|}\right]dt\\
&\quad+\sum_{n\ge2,\ \sigma=\pm1}
\chi(\sigma\log n)\frac{\Lambda(n)}{\sqrt n}\delta_{\sigma\log n}
+2(d+c\log a)\delta_0 .
\end{aligned}
$$

方括号在零外定义，近零等于有界的 $r_2(|t|)$，其余部分可积，非零原子只有有限个。
删去零点小邻域逐段分部积分，再令邻域缩小，斜率两迹之差给最后一项。
函数无跳跃，故无 $\delta'$，$\pm a$ 处斜率也无跳跃。这个论证允许任意扩大 $\chi=1$ 的区间。

## 不同虚部为何足以保证唯一性 {#sec-rh-ah-unique}

### 窄三角核的 Fourier 变换

由自相关公式和 $\int_0^s\|T_r\|_1dr=s^2/2$ 的 Fubini 界，当 $x\ne0$ 时有

$$
\begin{aligned}
\widehat T_r(x)&=\frac{2(1-\cos(rx))}{rx^2},\\
\widehat L_s(x)&=\frac{2c}{x^2}J(s|x|),\qquad
J(y)=\int_0^y\frac{1-\cos v}{v}\,dv .
\end{aligned}
$$

零频值分别为 $r,cs^2/2$。$J$ 在非负轴上非负、非递减，由 $1-\cos v\le v^2/2$ 得 $J(y)\le y^2/4$。
从一开始对 $\cos v/v$ 分部积分，边界项有界，剩下的 $\sin v/v^2$ 绝对可积，故 $J(y)=\log y+O(1)$（$y\ge1$）。
于是 $\widehat L_s$ 可积。若连续紧支撑函数 $D$ 的二阶分布导数是有限测度，则

$$
|\widehat D(x)|\le\|D\|_1,\qquad
x^2|\widehat D(x)|=|\widehat{D''}(x)|\le\|D''\|_{\rm TV}.
$$

第二式来自分布求导的变换公式，等式两边均连续。特别地 $|\widehat R(x)|\le C_R/(1+x^2)$。

### 在每个足够高的开区间中检出原子

任给 $\ell>0$。选非零实 $f_0\in C_c^\infty$，令 $f(t)=f_0(t/B)$。
$\|f'\|_2^2/\|f\|_2^2=B^{-2}\|f_0'\|_2^2/\|f_0\|_2^2$，故可取 $B$ 使此比值小于 $\ell^2$。
置 $\check f(t)=f(-t)$、$h=f*\check f$、$p=\ell^2h+h''$。
$p$ 实偶、光滑、紧支撑，分部积分及卷积公式给出

$$
p(0)=\ell^2\|f\|_2^2-\|f'\|_2^2>0,\qquad
\widehat p(x)=(\ell^2-x^2)|\widehat f(x)|^2 .
$$

这一次选 $\chi=1$ 的区间覆盖 $p$ 的支撑，可以比原时窗大。
于是 $pK-p(0)L_a=pR+(p-p(0))L_a$ 的二阶导数仍为有限测度。
第一项给 $pR''+2p'R'+p''R$，其中 $R'$ 可积。
第二项在零附近用 $p-p(0)=O(t^2)$、$p'=O(|t|)$，
分别乘以 $L_a''=c/|t|$ 及 $L_a'=O(1+|\log|t||)$，再加上有界的 $p''L_a$，得穿孔邻域上可积的二阶导数。
该乘积与一阶导数的左右极限均为零，$\pm a$ 处亦无跳跃。因此当 $x\to+\infty$，

$$
\int\widehat p(x-\gamma)d\mu_*(\gamma)
=\widehat{pK}(x)=\frac{2cp(0)\log x+O_{p,a}(1)}{x^2}>0
$$

对所有充分大的 $x$ 成立。第一步由 $\|p\|_1 M<\infty$ 交换积分，无额外常数。
$\widehat p$ 在 $[-\ell,\ell]$ 外非正，两端为零，故正测度 $\mu_*$ 必在 $(x-\ell,x+\ell)$ 内有原子。
在此高度以上每隔 $2\ell$ 取一个中心。包含于 $(0,T]$ 的这些开区间互不相交，故不同正虚部数满足

$$
\liminf_{T\to\infty}\frac{N_{\rm dist}^+(T)}T\ge\frac1{2\ell}.
$$

先对每个固定 $\ell$ 得到此界，再令 $\ell\downarrow0$，比值便趋于无穷。
重数只增加已有原子的质量，不能填补空区间。

### 紧支撑分布的唯一性

考虑复 Sobolev 空间 $H^{-1}(\mathbb R)$，即 $H^1$ 的对偶。用双线性分布配对，范数取为

$$
\|u\|_{-1}^2=\int_{\mathbb R}\frac{|\widehat u(x)|^2}{1+x^2}\,dx .
$$

由 Plancherel 公式，$H^1$ 范数平方在频域的权为 $1+x^2$（差固定因子），对偶即取倒数权。
若 $u$ 紧支撑，取光滑截断 $\zeta_0$，在支撑邻域恒一且支撑于 $[-B,B]$。
指数级数乘截断后连同时间导数在紧参数集上一致收敛，因而在 $H^1$ 中收敛。故

$$
G_u(z)=\langle u,\zeta_0(t)e^{-izt}\rangle,\qquad
|G_u(z)|\le C_u(1+|z|)e^{B|\operatorname{Im}z|}
$$

定义整函数，界来自测试函数的 $H^1$ 范数。对实轴上的 Schwartz 函数积分，同一多项式界允许把积分移入配对，故 $G_u$ 在实轴上代表 $\widehat u$。
若 $u\ne0$，由 Fourier 单射性可选 $G_u(z_0)\ne0$。
取 $R=T+|z_0|+1$，对中心 $z_0$ 用 Jensen 公式，外半径在 $(2R,3R)$ 内避开零点。
边界对数均值减中心对数值为 $O_u(R)$，而 $(0,T]$ 中每个零点至少贡献 $\log2$。
这至多允许 $O_u(T+1)$ 个零点，无法覆盖所有不同的正虚部，遂得

$$
\widehat u|_{\operatorname{supp}\mu_*}=0\quad\Longrightarrow\quad u=0 .
$$

## 在给定时窗上抽出三角核 {#sec-rh-ah-extract}

回到给定的 $H$ 和相应的 $\chi,R$。只需对 $I=[0,H]$ 内所有有限点组保持 Gram 正性。
要使同一个宽度上限对任意多的点有效，我们在支撑于 $I$ 的整个 $H^{-1}$ 子空间 $X_I$ 上考察二次型。
此子空间闭，因为范数收敛蕴含分布收敛，而 $I$ 外测试函数的配对始终为零。

### 一致的高频下界

对 $0<s<a$，令

$$
P_s=\widehat L_a-\widehat L_s\ge0,\qquad
m_s=\widehat R+P_s=\widehat{\chi K-L_s}.
$$

$x>0$ 时 $x^2P_s(x)=2c[J(ax)-J(sx)]$。
取常数 $C$ 使 $J(y)\ge\log(1+y)-C$（$y\ge0$），且 $|J(y)-\log y|\le C$（$y\ge1$）。
若 $sx\le1$，则 $J(sx)\le1/4$，而 $J(ax)\ge\log(1+x)+\log a-C$。
若 $sx>1$，差至少为 $\log(a/s)-2C\ge\log(1+1/s)+\log a-\log2-2C$。
结合非负性、偶性及 $P_s(0)=c(a^2-s^2)/2$，存在与 $s$ 无关的 $B_a>0$ 使

$$
(1+x^2)P_s(x)\ge 2c\log(1+\min(|x|,1/s))-B_a .
$$

另一方面，$L^1$ 范数给 $P_s\le c(a^2-s^2)/2$，积分 $2/v$ 给 $x^2P_s\le4c\log(a/s)$。
故对固定 $s$ 有 $|m_s|\le C_{H,s}/(1+x^2)$，于是

$$
B_s(u)=\frac1{2\pi}\int_{\mathbb R}m_s(x)|\widehat u(x)|^2dx
$$

为实二次型，由带权 Cauchy–Schwarz 不等式知它连续，且随 $s$ 减小而增大（允许相等）。

### 若二次型取负值，可抽出强收敛子列

若每个满足 $cs<M$ 的这样的 $s$ 都不能给出非负型，则取 $s_n\downarrow0$ 满足这些限制，
并取 $u_n\in X_I$，使 $\|u_n\|_{-1}=1$、$B_{s_n}(u_n)<0$。
由一致下界与 $\widehat R$ 的界，

$$
\int\log(1+\min(|x|,1/s_n))
\frac{|\widehat u_n(x)|^2}{1+x^2}\,dx
\le A,\qquad A=\frac{B_a+C_R}{2c}.
$$

固定 $R_0>1$，一旦 $1/s_n\ge R_0$，$|x|>R_0$ 上的范数平方至多为 $A/\log(1+R_0)$。
在每个有界频段，用共同截断 $\zeta_0$ 覆盖 $I$ 的邻域。
$\zeta_0(t)e^{-ixt}$ 及其对 $x$ 的导数 $-it\zeta_0(t)e^{-ixt}$ 在 $H^1$ 中一致有界，
所以 $\widehat u_n$ 一致有界且等度连续。
由 Arzelà–Ascoli 定理及对角选取，子列在每个紧频段上一致收敛。
先取大 $R_0$，再让两个指标都充分大，尾界便使该子列在整个带权范数下为 Cauchy 列。
由完备性，强极限 $u\in X_I$ 满足 $\|u\|_{-1}=1$。

固定 $0<s_0<a$，最终 $B_{s_0}(u_n)\le B_{s_n}(u_n)<0$，故由固定型的连续性有 $B_{s_0}(u)\le0$。
此时才令 $s_0$ 沿序列递减到零。因 $\widehat L_{s_0}\to0$，非负函数

$$
\left(m_{s_0}+\frac{C_R}{1+x^2}\right)|\widehat u|^2
\uparrow
\left(\widehat{\chi K}+\frac{C_R}{1+x^2}\right)|\widehat u|^2
$$

的积分至多为 $C_R\|u\|_{-1}^2$。单调收敛后减去可积的平移项，得绝对收敛的
$B_0(u)=(2\pi)^{-1}\int\widehat{\chi K}|\widehat u|^2\le0$。
$\widehat R|\widehat u|^2$ 绝对可积，故 $\widehat L_a|\widehat u|^2$ 也可积。这里只对这个 $u$ 得到极限型的可积性。

### 用光滑化回到原子谱

取非负光滑函数 $\eta$，支集在 $[-1,1]$，积分为一。对 $0<e<1$，令 $\eta_e(t)=\eta(t/e)/e$，
$v=u*\eta_e$。光滑函数 $v$ 的支集在 $[-e,H+e]$，可能超出 $I$。直接用积分式计算 $B_0(v)$。
因 $\widehat{\chi K}=\widehat R+\widehat L_a$ 可积，傅里叶反演与 Fubini 定理给出

$$
\begin{aligned}
B_0(v)
&=\iint\overline{v(t)}v(y)\chi(t-y)K(t-y)\,dt\,dy\\
&=\int|\widehat u(\gamma)|^2|\widehat\eta(e\gamma)|^2\,d\mu_*(\gamma)\ge0 .
\end{aligned}
$$

第一行的时间差都在 $\chi=1$ 的区间，故可去掉 $\chi$，再代入 $K$，以 $M\|v\|_1^2<\infty$ 交换积分。
在勒贝格积分一侧，$|\widehat\eta|\le1$，$\widehat\eta(0)=1$，由上一步的绝对可积性和支配收敛，
$B_0(v)\to B_0(u)$。故 $B_0(u)=0$。在原子谱一侧用 Fatou 引理，得 $\int|\widehat u|^2d\mu_*=0$。
于是 $\widehat u$ 在各原子处消失，由连续性在整个支集上消失。唯一性迫使 $u=0$，与单位范数矛盾。

所以可固定 $0<s<a$，使 $cs<M$ 且 $B_s$ 在 $X_I$ 上非负。减小 $s$ 仍可保持非负性。
因 $\int(1+x^2)^{-1}dx=\pi$，$I$ 中的点质量都属于 $X_I$。
对 $\sum_j z_j\delta_{t_j}$ 应用反演，由 $\chi=1$ 于差集上得

$$
\sum_{j,k}\overline{z_j}z_k(K-L_s)(t_j-t_k)\ge0 .
$$

平移后，任一长为 $H$ 的区间内均成立，允许重合点和两个端点。
这个局部结论没有断言原子谱 $\mu_*$ 在全轴上支配三角核的连续谱。

## 余项的延拓与速度代价 {#sec-rh-ah-extension}

置 $m=M-cs>0$。在 $[-H,H]$ 上，$C=(K-L_s)/m$ 连续、实、偶，且 $C(0)=1$。
刚证的局部正定性给出 $|C|\le1$，只需取两点。要用匀速转动实现余项，需要在实轴上找到对称概率测度 $\nu$，
使其特征函数在整个闭区间上等于 $C$。

### 从奇异矩阵到概率测度

对整数 $N\ge1$ 取 $h_N=H/N$。矩阵 $[C((j-k)h_N)]_{0\le j,k\le N}$ 是实对称半正定 Toeplitz 矩阵，对角元为一。
这正是[有限网格延拓](appendix-a-native-rh-gaussian-mixtures.md#sec-rh-gm-toeplitz)所需的矩阵条件。这里用复空间写出构造。
对矩阵所定义的半内积空间商去零空间，得到由 $v_0,\ldots,v_N$ 张成的复 Hilbert 空间，各 $v_j$ 是标准基的像。

由 Toeplitz 恒等式，$\sum_{j<N}z_jv_j\mapsto\sum_{j<N}z_jv_{j+1}$ 保持一切内积。
故线性关系映为线性关系，即使矩阵奇异，该映射仍是满射到后一张成空间的等距映射。
两边正交补等维，匹配其标准正交基即得酉延拓 $U_N$。于是 $U_N^jv_0=v_j$ 对 $0\le j\le N$ 成立。
由有限维谱定理，给每个特征值 $\lambda$ 质量 $\|\operatorname{Proj}_\lambda v_0\|^2$，总和为一。
以内积对第二变量线性为约定，$j$ 阶矩为 $\langle v_0,U_N^jv_0\rangle=C(jh_N)$，负阶矩由共轭给出。

把 $\lambda=e^{i\theta}$（$-\pi<\theta\le\pi$）送到 $\theta/h_N$，再与关于零的反射取平均，得到对称概率 $\nu_N$。
网格矩皆实，故不变。特别地，$-1$ 的质量平分到 $\pm\pi/h_N$，两端给出同一网格值。

### 同一子列覆盖所有时差

给定 $\epsilon'>0$，由连续性选 $0<h\le H$，使 $|t|\le h$ 时 $1-C(t)\le\epsilon'$。
令 $k=\lfloor h/h_N\rfloor\le N$。展开平方得

$$
\begin{aligned}
A_k(\theta)&=\left|\frac1{k+1}\sum_{j=0}^k e^{ij\theta}\right|^2,\\
\int(1-A_k(h_N\omega))\,d\nu_N
&=\frac1{(k+1)^2}\sum_{i,j=0}^k[1-C((i-j)h_N)]\le\epsilon'.
\end{aligned}
$$

处处 $A_k\le1$，在零点取一。若 $0<|\theta|\le\pi$，几何级数求和与 $|\sin(\theta/2)|\ge|\theta|/\pi$
给出 $A_k\le\pi^2/((k+1)^2\theta^2)$。因 $(k+1)h_N>h$，在支集内 $|\omega|\ge2\pi/h$ 时
$A_k(h_N\omega)\le1/4$。若 $k=0$，这段尾部为空。故一致地有
$\nu_N(|\omega|\ge2\pi/h)\le4\epsilon'/3$。

由紧性与实轴上的 Prokhorov 定理，可取弱收敛子列。极限 $\nu$ 是概率，反射连续故仍对称。
对任意 $R'>0$，$\nu_N$ 的特征函数在 $t,y$ 两点之差的绝对值至多为
$R'|t-y|+2\nu_N(|\omega|>R')$。先取大 $R'$，再取小 $|t-y|$，得到等度连续性。
对每个 $t\in[-H,H]$，在有正负时差的网格上选距它不超过 $h_N$ 的点。
用等度连续性、网格上的精确等式、$C$ 的连续性和固定 $t$ 处的弱收敛，沿同一子列得到

$$
\int e^{it\omega}\,d\nu(\omega)=C(t)\qquad(-H\le t\le H).
$$

这包括零和 $\pm H$。区间外不指定延拓的值。

### 相消后只剩线性尖点

在 $0<t<\min(s,H)$ 上，两个对数项恰好抵消，

$$
m(C(t)-1)=(d+c\log s)t+E(t).
$$

取 $0<t_H<\min(s,H)$，$D_H=(|d+c\log s|+2t_H)/m>0$。
由两点界和余项估计，$0\le1-C(t)\le D_H t$ 在 $[0,t_H]$ 上成立。
在 $[0,h]$ 上取平均，$0<h\le t_H$。被积函数有界，可交换积分，得到

$$
\int(1-\operatorname{sinc}(h\omega))\,d\nu\le D_H h/2,
\qquad \operatorname{sinc}y=\frac{\sin y}y,\quad \operatorname{sinc}0=1 .
$$

被积函数非负，在 $|\omega|\ge2/h$ 时至少为 $1/2$。取 $h=2/T$，再按层积分，得对 $T\ge T_*=2/t_H$，

$$
\begin{aligned}
\nu(|\omega|\ge T)&\le 2D_H/T,\\
\int_{|\omega|\le T}|\omega|\,d\nu
&\le\int\min(|\omega|,T)\,d\nu\\
&=\int_0^T\nu(|\omega|>y)\,dy
\le T_*+2D_H\log(T/T_*).
\end{aligned}
$$

只用局部相关就能控制下文转动路径的期望速度。

## 在原圆上构造平稳路径律 {#sec-rh-ah-paths}

### 几何、提升与可测性

回到[原生圆](appendix-a-native-rh-global-observables.md#沿原生圆弧连续运行的全时域-rh-gram-实现)和原实站点时间。以下 $u,v$ 表示方向向量。令

$$
u=q_0=\frac{i+j}{\sqrt2},\qquad q_1=\frac{i+k}{\sqrt2},
\qquad v=\frac{2q_1-q_0}{\sqrt3},\qquad
q(\theta)=u\cos\theta+v\sin\theta .
$$

因 $\langle q_0,q_1\rangle=1/2$，$u,v$ 标准正交，故 $\langle q(\theta),q(\phi)\rangle=\cos(\theta-\phi)$。
在 $\pi/3$ 的整数倍处，$q_{\ell+2}=q_{\ell+1}-q_\ell$ 依次给出以 $\sqrt2$ 为分母的六个分子

$$
i+j,\quad i+k,\quad -j+k,\quad -i-j,\quad -i-k,\quad j-k .
$$

角度增加时按 $(1,910,462,1,910,462)$ 循环经过各扇区，允许停留。每前进一弧度，原度量中的路长为 $\rho_0$。

路径空间 $C(\mathbb R,q(\mathbb R))$ 取紧开拓扑。
它是欧氏空间值连续路径空间的闭子空间。按 $[-n,n]$ 逐段取一致距离，截到一后以 $2^{-n}$ 加权求和，得到完备度量。
有理折线逼近给出环境空间的可分性，故子空间也有可数基。
各段上的上确界可只取有理时刻，故可数基中的球可由有理时刻的取值测出。这些取值生成 Borel 集族。

在零时刻取主辐角，沿实轴在相互重叠的小圆弧上续接，逐段得到连续提升。
任意两个提升相差固定的 $2\pi$ 整数倍。在零到有理时刻的有向线段上作二等分迭代，把每步的有向主角增量相加。
每项为 Borel 函数，由提升在该段上一致连续，充分细分后各步增量绝对值小于 $\pi$，和就精确等于提升之差。
故以上述初值选取提升是 Borel 映射。

对每一对有理时刻检验不减性。在各 $[-n,n]$ 上，对每个 $1/k$ 要求存在 $1/j$，
使任意有限组内部不交、有理端点、总长小于 $1/j$ 的子区间上，提升的绝对增量之和小于 $1/k$。
这些条件可数。由内逼近实端点、用连续性取极限，并令 $1/k$ 小于所需容差，即得通常的绝对连续性条件，反向显然。
因此所需路径类可测。

提升增量 $A_Q(y,t)=\Theta(t)-\Theta(y)$ 为 Borel 函数，随时间平移协变，保留整圈。
若 $y<t$ 且提升不减，它也等于所有内分点为有理数的分割上单位圆测地距离之和的上确界。
每一段的距离都不超过增量，网格足够细时逐段相等。

### 余项用截速转动

独立抽取 $\omega\sim\nu$ 和模 $2\pi$ 的均匀相位 $\Phi$。令

$$
\Omega=|\omega|\mathbf1_{\{|\omega|\le T\}},\qquad Q(t)=q(\Phi+\Omega t).
$$

由取值可知映射为 Borel。提升的速度在 $[0,T]$，故满足全部路径条件。
任意实平移 $h$ 在给定 $\omega$ 后只把相位平移 $\Omega h$，保持整条路径的分布。
由对称性和余弦的界，相关 $\int\cos(\Omega t)d\nu$ 与 $\nu$ 的特征函数在全轴上一致相差至多 $2\nu(|\omega|>T)$。
期望路长恰为 $\rho_0H\int_{|\omega|\le T}|\omega|d\nu$，保留 $|\omega|=T$ 的原子。

### 三角核用正时长的半圈转动

对每个 $r>0$，取双向独立公平符号 $(X_j)_{j\in\mathbb Z}$，另取独立的 $V$ 在 $[0,1)$ 上均匀分布。
令 $U=rV$，$b_j=U+jr$。先在 $b_j\le t<b_{j+1}$ 上取 $S(t)=X_ju$ 作比较。
因起点在格内的位置均匀，相隔 $t$ 的两点同格的概率为 $T_r(t)$，在零处为一，在 $|t|=r$ 时为零。
给定网格原点后，不同格的符号乘积均值为零，故 $S$ 的相关正好为 $T_r$。此跳跃过程只用于估计。

令 $A_j=\pi\mathbf1_{\{X_{j-1}\ne X_j\}}$，从 $J_0=0$ 按 $J_{j+1}=J_j+A_j$ 向两边递推。
若 $X_{-1}=1$ 取 $\theta_0=0$，否则取 $\pi$。选 $0<\eta<1$，在 $b_j\le t\le b_{j+1}$ 上令

$$
\Theta(t)=\theta_0+J_j+A_j\min\left(\frac{t-b_j}{\eta r},1\right),
\qquad Q(t)=q(\Theta(t)).
$$

由双向递推，$b_j$ 处的方向为 $X_{j-1}u$，到 $b_j+\eta r$ 时为 $X_ju$。
相邻公式在 $b_{j+1}$ 给出相同的实角。变号时顺行穿过三个相邻扇区，同号时停留。
每个紧区间只遇有限格，提升连续、不减、分段线性，角速度至多 $\pi/(\eta r)$，故局部绝对连续且紧区间路长有限。

固定时刻的格号 $\lfloor(t-U)/r\rfloor$ 对 $(r,V)$ 联合 Borel 可测。
给定格号后只用有限个符号作有限和，故取值对所有参数联合可测。积分掉 $V$ 和符号就给出关于 $r$ 的 Borel 概率核。
对任意实平移 $h$，写 $U-h=U'+kr$，$0\le U'<r$。平移后的第 $j$ 格标签为 $X_{j-k}$。
给定 $U$ 后，确定的指标平移保持符号的乘积律，故新标签与仍然均匀的 $U'$ 独立，分布不变。
相同的标签和格内位置给出相同方向，提升只差固定的整圈数，接点也成立。因此整条连续路径的律在所有实平移下平稳。

在固定时刻，落入格首 $\eta$ 比例时段的概率为 $\eta$。其外 $Q=S$，其内 $\|Q-S\|\le2$。
把内积两端逐一换掉，各端误差期望至多 $2\eta$，故任意时差的相关误差至多 $4\eta$。
角速度几乎处处在这段为 $A_j/(\eta r)$，其余为零。固定时刻恰在分界上的概率为零，给定原点后变号概率为 $1/2$。
故平均角速度为 $\eta\pi/(2\eta r)=\pi/(2r)$。对非负联合可测的速度用 Tonelli 定理，再用提升的绝对连续性，
得到期望角增量 $H\pi/(2r)$，两端截到的部分转动也已计入。

## 同一闭区间上的误差和实际路长 {#sec-rh-ah-budget}

在选 $\delta$ 之前先固定 $s,\nu$。在 $[\varepsilon,s]$ 上以 $c\,dr/M$ 混合上述连续网格路径律，
给常值路径 $u$ 质量 $c\varepsilon/M$，给截速转动律质量 $m/M$。
各项非负，总质量为 $(cs+m)/M=1$。所得 Borel 概率律保持全部平稳性与提升条件。
在整个 $[0,H]$ 上比较的恒等式是

$$
F(t)=\frac{L_s(t)+mC(t)}{M}
=\frac{c}{M}\int_0^s T_r(t)\,dr+\frac{m}{M}C(t).
$$

因 $0\le T_r\le1$，用常值路径替换 $\varepsilon$ 以下的宽度，一致误差至多 $c\varepsilon/M$。
把瞬时变号换为连续转动至多再付 $4cs\eta/M$，余项截速至多再付 $4mD_H/(MT)$。取

$$
\begin{aligned}
\varepsilon&=\frac{M\delta}{16c},\qquad
\eta=\frac{M\delta}{64cs},\\
A_H&=\max(1,16mD_H/M),\qquad T=A_H/\delta,\\
\delta_H&=\min(e^{-1},16cs/M,64cs/M,A_H/T_*).
\end{aligned}
$$

若 $0<\delta<\delta_H$，则 $0<\varepsilon<s$，$0<\eta<1$，$T>T_*$。
三个误差合计至多 $\delta/16+\delta/16+\delta/4=3\delta/8<\delta$，在 $H$ 处也成立，零时刻相关精确为一。
每个保留的格宽和转动时长都为正。直接对非负路长积分得

$$
\begin{aligned}
L_H(\Pi)
&=\frac{\rho_0 H}{M}\left[\frac{c\pi}{2}\log\frac{s}{\varepsilon}
+m\int_{|\omega|\le T}|\omega|\,d\nu\right]\\
&\le\frac{\rho_0 H}{M}\left[\frac{c\pi}{2}\log\frac{s}{\varepsilon}
+m\left(T_*+2D_H\log\frac{T}{T_*}\right)\right].
\end{aligned}
$$

因 $D=\log(1/\delta)>1$，右边至多为 $B_HD$，其中 $B_H$ 有限。
这里沿用[平移网格](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-grid-laws)与[二元基准](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-binary)的半圈代价。
对一般路径律无需把路长等同于谱的一阶矩。

### 下界和适用范围

对任意可行律，期望路长无穷时下界自动成立。否则由[平稳速率](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-rate)，
$\mathbb E A_Q(0,x)=xL_H/(\rho_0H)$ 对 $x\ge0$ 成立。事实上，先用有限个长为 $H$ 的区间覆盖得到有限性，
再由平稳性和可加性得到 $H$ 的有理倍数处的公式，最后用单调性夹逼。
[圆上损失界](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-lower)给出
$1-\cos z\le\kappa_{\rm circ}z$（$z\ge0$），仅在 $0$ 和 $\alpha$ 取等号，其中
$\alpha\in(\pi/2,\pi)$ 满足 $\tan(\alpha/2)=\alpha$，$\kappa_{\rm circ}=\sin\alpha$。

由可行性及实际增量的损失界，$1-F(x)-\delta\le1-C_\Pi(x)\le\kappa_{\rm circ}xL_H/(\rho_0H)$ 对 $0\le x\le H$ 成立。
再缩小容差使 $x=2M\delta\le\min(H,1/2)$。代入尖点展开和 $|E(x)|\le2x^2$，得

$$
\begin{aligned}
L_H&\ge\frac{\rho_0H}{\kappa_{\rm circ}}\frac{1-F(x)-\delta}{x}\\
&\ge\frac{\rho_0H}{\kappa_{\rm circ}}
\left[\frac{D-\log(2M)-1}{2M}-\frac{c_0}{M}-4\delta\right].
\end{aligned}
$$

这就夹出了原问题的对数阶。由[周期逼近](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-periodic)和[同容差的严格余量](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-slack)，
在每个正容差，闭约束和严格约束的下确界与相应周期下确界相同。零容差和常值路径的阈值情形仍由该处的边界论证给出。
在[局部范围](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-horizon) $0<H\le H_{\rm grid}$ 上，
[尖锐结果](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-sharp)还给出首项系数 $\rho_0H/(2M\kappa_{\rm circ})$。

当 $\delta$ 充分小时，$[s/2,s]$ 保有质量 $cs/(2M)>0$，此外还有余项转动。
[高斯混合的宽度条件](appendix-a-native-rh-gaussian-mixtures.md#sec-rh-gm-widths)和[细网格排除](appendix-a-native-rh-gaussian-mixtures.md#sec-rh-gm-mesh)仍限于各自机制。
本构造没有判定高斯类的归属。一般跨度的尖锐系数、有界余项、第二项、最优律及有效计算仍须另证。
本结论只涉及给定跨度上的相关逼近与实际路长，不推出原生控制、完整 Law III 或物理统一。
