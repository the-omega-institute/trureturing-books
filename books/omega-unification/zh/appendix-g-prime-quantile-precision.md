# 素数数据间距重建的精度 {#ou-zeta-prime-quantile-precision}

[间距律的直接重建](appendix-g-paired-reciprocity-spectral-bands.md#ou-zeta-joint-gap-prime-quantiles)使用非负核 $K_A(v)=3A\operatorname{sinc}^4(Av/4)/(8\pi)$，其中 $A=\log T/\eta$、$T^{-1/2}\le\eta\le1$。在经典 RH 下从平滑计数密度 $S_A(t)=\sum_\gamma K_A(t-\gamma)$ 得到格归一化的实际联合律 $\mu_T^*$。若随机重建窗口上的累计质量具有一致绝对精度 $\sigma$，则联合 $W_1$ 期望误差为 $O(\eta+\sigma)$。对于此核，数值素数权重的独立分量相对误差幅度至多为 $\varepsilon_p$ 时，累计读数的最坏灵敏度的精确阶为 $\varepsilon_p e^{A/2}/A^4$。这量化了重建所用线性算术读数的精度。

## 单调修正与分位数稳定性

令 $I=[U,V]$ 为直接定理中选取的重建窗口，$F(t)=\int_U^t S_A(v)\,dv$。设观测累计函数 $F_{\rm obs}$ 与 $F$ 一致相差至多 $\sigma$。在 $I$ 上置 $G_0(t)=\max(0,\sup_{U\le y\le t} F_{\rm obs}(y))$。该上确界可在包含两个端点的 $I$ 上稠密可数分数网格取值，由 $F$ 连续知误差界不变。假定在网格上的计算值对随机输入可测。对 $t<V$ 取其右连续版本 $G(t)$，并保留 $G(V)=G_0(V)$，由 $F$ 连续、非负且不减知 $|G(t)-F(t)|\le\sigma$。在 $U$ 前延拓为零，在 $V$ 后延拓为 $G(V)$。它是支撑在 $I$ 上的非负有限测度 $\nu_G$ 的累计函数。

记 $n$ 为 $I$ 内实际零点计数，$M=F(V)$、$M_G=G(V)$，$Q$ 为直接定理中的跨越质量。该处有 $n\asymp T\log T$、$\mathbb E Q\le C\eta$、$|M-n|\le Q$。将 $M_G$ 四舍五入至最近非负整数 $n_G$，采用固定平局约定。对 $\sigma\le1/4$，计数错误要求 $Q\ge1/4$，故概率为 $O(\eta)$。计数正确时 $M_G\ge n-1/2$、$M\ge n-3/4$。由于 $|M_G-M|\le\sigma$ 且 $0\le F(t)\le M$，归一化累计函数满足
$$
 \sup_{t\in I}\left|\frac{G(t)}{M_G}-\frac{F(t)}M\right|\le\frac{2\sigma}{M_G}.
$$
故一维 $W_1$ 的累计绝对差积分公式给出 $W_1(\nu_G/M_G,\nu/M)\le C\sigma/\log T$，其中 $\nu=S_A\mathbf1_I\,dt$。

当 $n_G\ge2$ 且 $M_G>0$ 时，通过中点分位数将 $\nu_G/M_G$ 投影为 $n_G$ 个等质量原子。计数正确时真实经验出现项律是分位数极小化的可行对象。截断比较对任意 $M>0$ 成立，因为 $\|\nu_0/n-\nu/M\|_{\rm TV}\le(\|\nu_0-\nu\|_{\rm TV}+|M-n|)/n\le2Q/n$。将 $W_1(\mu_0/n,\nu/M)\le C/A+CQ/\log T$ 与新估计结合，得到有序总缩放位移 $S=\sum_j|h_j-\widehat h_j|\le C(\log T/A+Q+\sigma)$。直接定理的加权联合间距比较给出误差 $CS+CT^{-1/2}$，其中质量亏损论证覆盖计数正确的备用输出事件，而计数错误事件上损失有界。故期望损失为 $O(\eta+\sigma)$。当 $\sigma>1/4$ 时可返回均匀尺度及间距一，其与单位均值目标的 $W_1$ 距离至多为二。

## 算术累计质量的灵敏度

在角频率 Fourier 约定下，令 $H_{U,t}(z)=\int_U^t (K_A(z-y)+K_A(z+y))/2\,dy$。记 $F_A(u)=\widehat K_A(u)$，由平移的变换规则得
$$
 \widehat H_{U,t}(u)=F_A(u)\frac{\sin(tu)-\sin(Uu)}u\quad (u\ne0).
$$
显式公式的算术贡献为 $-\pi^{-1}\sum_{2\le n\le e^A}\Lambda(n)n^{-1/2}\widehat H_{U,t}(\log n)$。核变换非负，支撑在 $[-A,A]$，且至多为一。它等于四个在 $[-A/4,A/4]$ 上独立均匀变量之和的密度除以零处取值。对 $A/2\le u\le A$，四个相对于上端点的亏量之和为 $A-u\le A/2$。其单纯形体积密度为 $8(A-u)^3/(3A^4)$，零处取值为 $4/(3A)$。因此
$$
 F_A(u)=2(1-u/A)^3\quad(A/2\le u\le A),\qquad 0\le F_A(u)\le C(1-u/A)^3\quad(0\le u\le A).
$$
第二个界在 $u\le A/2$ 时亦使用 $F_A\le1$。

设每个素数幂 Mangoldt 数值的误差幅度至多为 $\varepsilon_p\Lambda(n)$，非素数幂项保持零。每个累计区间质量的算术误差至多为 $(2\varepsilon_p/\pi)S(A)$，其中
$$
 S(A)=\sum_{2\le n\le e^A}\frac{\Lambda(n)F_A(\log n)}{\sqrt n\log n}.
$$
由 Chebyshev 界 $\sum_{n\le x}\Lambda(n)\le Cx$，在单位对数区间求和知 $\log n\le A/2$ 的部分为 $O(e^{A/4})$。对于高频部分使用非负整数 $r$ 的区间 $A-r-1\le\log n\le A-r$，并限制 $\log n>A/2$。各区间中 $\Lambda(n)n^{-1/2}$ 之和为 $O(e^{(A-r)/2})$。由三次幂边缘与 $1/\log n$ 知其它因子至多为 $C(r+1)^3/A^4$。求和收敛级数 $\sum_{r\ge0}(r+1)^3e^{-r/2}$，充分大的 $A$ 下得 $S(A)\le Ce^{A/2}/A^4$。

为得同阶下界，考虑 $A-2\le\log p\le A-1$ 的素数。由素数定理，充分大的 $A$ 下，此固定对数区间的对数权重总和至少为 $ce^A$。核因子至少为 $c/A^3$，其余权重因子至少为 $ce^{-A/2}/A$。故未计正弦差的正系数和至少为 $ce^{A/2}/A^4$。在不相交、长度与 $T$ 同阶的缩放高度区间内独立均匀选 $U,t$，使 $U<t$。对这些频率，当 $A,T\to\infty$ 时两相位均扫过许多周期。由完整周期计数，每个正弦大于 $1/2$ 或小于 $-1/2$ 的概率均有正下界。独立性给出正弦差绝对值的均值有正常数下界。因此存在某个这样的区间，计入正弦差后的绝对系数和至少为 $ce^{A/2}/A^4$。存在这些素数权重的合格带符号相对扰动，使其与正弦差对齐，达到至少 $c\varepsilon_p e^{A/2}/A^4$ 的绝对算术误差。即使要求同一素数的各幂共用扰动后的对数权重，此选择亦合格，因为当 $A>4$ 时所选素数满足 $p^2>e^A$。这证明累计线性读数的最坏精确阶。

若其它解析及计算项的一致绝对误差为 $\sigma_{\rm an}$，则总累计误差至多为 $\sigma_{\rm an}+C\varepsilon_p e^{A/2}/A^4$。故单调分位数估计给出鲁棒上界
$$
 \mathbb E W_1(\widehat\mu_T,\mu_T^*)\le C\left(\eta+\sigma_{\rm an}+\varepsilon_p\frac{e^{A/2}}{A^4}\right),\qquad A=\frac{\log T}{\eta}.
$$
尖锐下界针对所述截断及核的累计算术泛函。非线性重建估计为误差上界。

## 非负带限核的最优精度指数 {#ou-zeta-optimal-prime-readout-precision}

固定两个互不相交且长度为正的正实紧区间 $J_0,J_1$，满足 $\max J_0<\min J_1$。令 $T\ge1$。称偶的非负 Schwartz 核 $K$ 为可用核，若 $\int K=1$ 且其角频率 Fourier 变换 $F(u)=\int K(v)e^{-iuv}\,dv$ 紧支撑。带宽可变，分辨率代价为 $m(K)=\int |v|K(v)\,dv$。在经典 RH 下，平滑计数在 $[U,t]$ 上质量的算术项为
$$
 -\frac1\pi\sum_{n\ge2}\frac{\Lambda(n)F(\log n)}{\sqrt n\log n}\big(\sin(t\log n)-\sin(U\log n)\big).
$$
这是有限和。定义 $M_T(K)$ 为 $U\in TJ_0,t\in TJ_1$ 以及非零 Mangoldt 输入逐项幅度至多为一的带符号相对扰动下，此表达式绝对误差的上确界。亦考虑同一素数的各次幂共用相对扰动的另一种模型。

令 $c_*$ 为实线上特征函数支撑于 $[-1,1]$ 的偶概率律的一阶绝对矩的最小值。该最小值存在，且 $1\le c_*\le12\log 2/\pi$。两种扰动模型均满足
$$
 \lim_{r\downarrow0}r\log\left(1+\inf_{K\text{ 可用},\,m(K)\le r}M_T(K)\right)=\frac{c_*}{2},
$$
对 $T\ge1$ 一致成立。此外，令 $\mathcal F$ 为酉角频率 Fourier 变换，则
$$
 c_*=\inf_{\substack{\|g\|_2=1\\\operatorname{supp}g\subset[-1/2,1/2]}}\int_{\mathbb R}|x|\,|\mathcal F^{-1}g(x)|^2\,dx.
$$
这是长度为一的区间上、区间外作零延拓的 $|D|$ 的最低二次型特征值。故素数线性累计读数的精度指数是正核带限分辨率的内在常数。令 $r=\eta/\log T$，最优对数放大为 $(c_*/2+o(1))\log T/\eta$。

### 矩常数

由有限测度的 Fourier 反演，特征函数支撑于 $[-1,1]$ 的律具有连续密度 $K(x)=(2\pi)^{-1}\int_{-1}^1F(u)e^{iux}\,du$，且该密度各阶导数均有界。连续性给出 $F(1)=0$，故 $1=|1-F(1)|\le m(K)$。上文带宽为一的 sinc 四次幂核的矩为 $(12/\pi)\int_0^\infty \sin^4(v)/v^3\,dv=12\log 2/\pi$。两次分部积分将积分化为 $\int_0^\infty(\cos(2v)-\cos(4v))/v\,dv=\log2$。极小化序列因一阶矩有界而紧。弱收敛子序列保留偶性及特征支撑，由下半连续性知其极限一阶矩至多为下极限，故极限取到最小值。

限制为带宽一的 Schwartz 密度仍得相同下确界。取支撑在 $[-1,1]$ 且积分为一的偶光滑非负频率隆起函数 $\phi$，置 $\psi(x)=\int\phi(u)e^{iux}\,du$。则 $\psi$ 为实偶 Schwartz 函数，$\psi(0)=1$ 且 $|\psi|\le1$。将此类任意密度乘以 $\psi(\delta x)^2$，归一至单位质量，再将随机变量放大 $1+2\delta$ 倍。由于原密度各阶导数有界，乘积为 Schwartz 函数。其 Fourier 支撑在放大前包含于 $[-1-2\delta,1+2\delta]$，放大后包含于 $[-1,1]$。由控制收敛，$\delta\downarrow0$ 时归一化因子及一阶绝对矩收敛。

### 上下精度指数

对任意可用核带宽 $A\ge1$，由 $|F|\le1$ 及 $\sum_{n\le x}\Lambda(n)$ 的 Chebyshev 界，分部求和给出
$$
 M_T(K)\le\frac2\pi\sum_{n\le e^A}\frac{\Lambda(n)}{\sqrt n\log n}\le C e^{A/2}.
$$
取矩 $m_0\le c_*+\delta$ 的固定带宽一光滑核 $K_0$。核 $(m_0/r)K_0(m_0x/r)$ 的矩为 $r$，带宽为 $m_0/r$。这证明对 $T$ 一致的上极限不超过 $(c_*+\delta)/2$。令 $\delta\downarrow0$。

为得反向界，设 $m(K)\le r$、$u_0\to\infty$、$r\to0$，且 $|F(u_0)|\ge a>0$。特征函数的 Lipschitz 常数至多为 $r$。故当 $r$ 充分小时，在素数带 $u_0-1\le\log p\le u_0$ 上有 $|F(\log p)|\ge a/2$。记 $d_u(U,t)=\sin(tu)-\sin(Uu)$。在 $TJ_0,TJ_1$ 内独立均匀取两端点，对充分大的 $u$ 有 $\mathbb E|d_u|\ge c>0$，对 $T\ge1$ 一致成立。每个相位扫过多个周期，一个正弦至少为 $1/2$ 而另一个至多为 $-1/2$ 的事件具有正常数概率下界。由素数定理，该带含至少 $ce^{u_0}/u_0$ 个素数。可在所选端点下使带内素数权重的独立带符号扰动与其系数 $p^{-1/2}F(\log p)d_{\log p}$ 对齐。对系数绝对值之和求平均得到
$$
 M_T(K)\ge c'a e^{u_0/2}/u_0.
$$
在素数共用扰动模型下，略去 $\pi^{-1}$ 后每个素数的完整系数为 $\sum_{k\ge1}p^{-k/2}F(k\log p)d_{k\log p}/k$。无论带宽如何，$k\ge2$ 各项绝对值之和至多为 $C/p$，首项绝对值的期望至少为 $ca p^{-1/2}$。逆三角不等式给出完整系数绝对值的期望下界，对完整系数选择符号并求和后得到相同素数带下界。

最后取任意序列 $r_j\downarrow0$、$T_j\ge1$ 及满足 $m(K_j)\le r_j$ 的可用核 $K_j$。令 $L=\liminf_j r_j\log(1+M_{T_j}(K_j))$。若 $L=\infty$ 则结论显然，否则取实现有限极限的子序列。设 $X_j$ 的密度为 $K_j$，则 $X_j/r_j$ 的律的一阶绝对矩至多为一。它们有弱收敛子序列，极限为矩至多为一的偶律 $P$。其特征函数是 $F_j(s/r_j)$ 的逐点极限。若其在某 $s>2L$ 处非零，将 $u_0=s/r_j$ 代入素数带下界得 $L\ge s/2$，矛盾。由偶性和连续性，其特征支撑包含于 $[-2L,2L]$。在零点的连续性迫使 $L>0$。将 $P$ 放大 $2L$ 倍得到带宽一且矩至多为 $2L$ 的律，故 $c_*\le2L$。对每个 $r_j,T_j$ 选取 $M_{T_j}$ 与下确界相差至多为一的核，其对数目标与下确界的对数目标相差至多为 $r_j\log2$。由序列论证即得一致下极限，完成精度指数定理。

### 通过谱因式分解识别常数

对角频率 Fourier 支撑于 $[-1,1]$ 的任意概率密度 $K$，证明存在范数一且频率支撑于 $[-1/2,1/2]$ 的 $L^2$ 函数 $f$，使 $K=|f|^2$。对正整数 $N$ 将 $K$ 以 $2\pi N$ 为周期周期化。该周期函数的 Fourier 系数为 $F(k/N)/(2\pi N)$，当 $|k|>N$ 时为零。由 $L^1$ 中 Fourier 系数的唯一性，该周期化函数几乎处处等于次数至多为 $N$ 的非负三角多项式 $P_N$。有限 Fejér–Riesz 定理给出
$$
 P_N(x)=\left|\sum_{k=0}^N a_{N,k}e^{ikx/N}\right|^2,\qquad \sum_{k=0}^N|a_{N,k}|^2=\frac1{2\pi N}.
$$
置 $f_N(z)=e^{-iz/2}\sum_{k=0}^N a_{N,k}e^{ikz/N}$。Cauchy–Schwarz 给出 $|f_N(z)|\le\sqrt{(N+1)/(2\pi N)}e^{|\operatorname{Im}z|/2}$，故由 Montel 定理可取局部一致收敛到整函数 $f$ 的子序列。对任意固定 $R$ 及充分大的 $N$，周期化中的平移区间两两不交，且
$$
 \int_{-R}^R |P_N(x)-K(x)|\,dx\le\int_{|y|\ge2\pi N-R}K(y)\,dy\longrightarrow0.
$$
故 $|f|^2=K$ 几乎处处成立，且 $\|f\|_2=1$。每个 $f_N$ 的分布 Fourier 支撑包含于 $[-1/2,1/2]$。由实轴上的共同有界性及局部收敛，应用控制收敛得到对 Schwartz 测试函数的收敛。支撑性质传至极限及其 $L^2$ Fourier 变换。反之，对范数一且支撑在此频率区间的 $g$，密度 $|\mathcal F^{-1}g|^2$ 的特征函数是 $g$ 的 $L^2$ 自相关，故在 $[-1,1]$ 外为零。对密度取偶对称平均保持矩不变。这就证明变分恒等式。由 Plancherel 定理，所示二次型为 $|D|$ 的二次型，已取到的最小值通过支撑型域内的变分给出弱基态特征方程。

针对实际间距律重建，取矩 $m_0$ 任意接近 $c_*$ 的固定带宽一光滑核 $K_0$，将其缩放至矩 $r=\eta/\log T$。相同随机窗口及分位数证明使用平均位移 $r$ 和期望跨越质量 $O(\eta)$，其中远零点估计来自固定核形在尺度 $r$ 的 Schwartz 衰减。故当 $T^{-1/2}\le\eta\le1$ 时，截断 $e^{m_0/r}$ 可达到期望联合 $W_1$ 误差 $O(\eta)$，常数依赖该固定核形。逐项相对误差幅度为 $\varepsilon_p$ 时，在指定端点区间上的最坏误差恰为 $\varepsilon_p M_T(K)$。系数和上界 $C\varepsilon_p e^{m_0/(2r)}$ 适用于累计重建所需的每个区间，解析计算误差可加到累计精度上。最优指数刻画具有一阶矩分辨率约束的该线性泛函，间距律重建保持其误差上界。

## 最优平滑核形的刚性 {#ou-zeta-optimal-prime-kernel-rigidity}

带宽一的矩最小值 $c_*$ 具有唯一极小化概率密度 $K_*$，且其为偶函数。存在常数 $C$，使得任意特征函数支撑于 $[-1,1]$ 的非负概率密度 $K$，若 $m(K)\le c_*+\delta$ 且 $0\le\delta\le1$，则满足
$$
 \|K-K_*\|_1+W_1(K\,dx,K_*\,dx)\le C\sqrt\delta.
$$
对于不限制带宽的算术优化，令 $r_j\downarrow0$、$T_j\ge1$，可用核 $K_j$ 满足 $m(K_j)\le r_j$ 且 $r_j\log(1+M_{T_j}(K_j))\to c_*/2$。若 $X_j$ 的密度为 $K_j$，则 $c_*X_j/r_j$ 的律在 $W_1$ 中收敛到 $K_*\,dx$，且 $m(K_j)/r_j\to1$。这对精度指数定理的两种扰动模型均成立。

### 基态及其谱间隙

置 $I=[-1/2,1/2]$、$E(g)=\int |x||\mathcal F^{-1}g(x)|^2\,dx$ 及 $\mathcal H=\{g\in L^2(\mathbb R):\operatorname{supp}g\subset I,E(g)<\infty\}$。前述因式分解将 $c_*$ 识别为 $\mathcal H$ 中范数一函数的 $E$ 的下确界，且下确界取到。对任意 $g\in L^2(\mathbb R)$，扩展非负量的恒等式
$$
 E(g)=\frac1{2\pi}\iint_{\mathbb R^2}\frac{|g(x)-g(y)|^2}{|x-y|^2}\,dx\,dy
$$
由置 $y=x+h$、对 $x$ 积分应用 Plancherel、再用 Tonelli 及 $\int_{\mathbb R}(1-\cos(\xi h))/h^2\,dh=\pi|\xi|$ 得到。将 $g$ 换成 $|g|$ 保持范数及支撑且能量不增。有限能量相等迫使几乎所有点对满足 $\operatorname{Re}(g(x)\overline{g(y)})=|g(x)||g(y)|$。由 Fubini，取一个非零值即确定非零集上几乎处处相同的相位。故每个极小化函数均为非负函数乘以常相位。

取非负归一化的极小化函数 $g_*$。将二次型极化为 $E(g,h)=\int |x|(\mathcal F^{-1}g)(x)\overline{(\mathcal F^{-1}h)(x)}\,dx$。沿实及虚方向的变分给出每个归一化极小化函数 $g$ 与 $h\in\mathcal H$ 满足 $E(g,h)=c_*\langle g,h\rangle$。因此极小化函数的非零线性组合归一化后仍为极小化函数。若基态空间维数至少为二，则存在与 $g_*$ 正交的归一化极小化函数。调整相位后它为非负函数，故正交性推出二者的非零支撑几乎处处不交。二者之差在两个正测度集上异号，与常相位性质矛盾。因此空间为一维，反射对称性使 $g_*$ 为偶函数。

$\mathcal H$ 中与 $g_*$ 正交的范数一元素的 $E$ 下确界能够取到。该类非空，因为紧支撑于 $I$ 内部的光滑函数形成无限维子空间。有界能量的归一化序列具有固定紧支撑，且由 Plancherel 得
$$
 \|g(\cdot+h)-g\|_2^2\le C|h|E(g).
$$
平移估计来自 $|e^{i\xi h}-1|^2\le C|\xi h|$。Kolmogorov–Riesz 判据给出 $L^2$ 收敛子序列。支撑、范数及正交性均为闭条件。对频率权重截断并取有界连续二次型的上确界，即得 $E$ 的下半连续性。由唯一性，正交类的最小值严格大于 $c_*$，记正差为 $\lambda$。这就证明所需间隙。就数值而言，Kulczycki、Kwaśnicki、Małecki 与 Stós 对 $(-1,1)$ 上区间外 Dirichlet 条件的 Cauchy 算子在 (11.1) 给出特征值包络 $1.1577<\lambda_1<1.1578$。缩放至长度一的区间使特征值倍增，故 $1.1577<c_*/2<1.1578$。[半线与区间上 Cauchy 过程的谱性质](https://arxiv.org/abs/0906.3113)。

### 矩极小化核的稳定性

记 $f_*=\mathcal F^{-1}g_*$、$K_*=|f_*|^2$。它是偶的，具有单位质量及 $[-1,1]$ 内的特征支撑，且 $m(K_*)=c_*$。任一取到矩最小值的密度由前述带宽一因式分解写为 $K=|\mathcal F^{-1}g|^2$，其中 $\|g\|_2=1$ 且 $E(g)=c_*$。基态的唯一性给出密度相等。因式分解同样适用于非偶密度。

对任意满足 $d=m(K)-c_*\le\delta$ 的此类密度，用范数一的 $g$ 因式分解，并调整其相位使 $a=\langle g,g_*\rangle\ge0$，写 $g=a g_*+h$，其中 $h\perp g_*$。由弱基态方程，$1=a^2+\|h\|_2^2$ 且 $E(g)=a^2c_*+E(h)$。谱间隙给出 $d\ge\lambda\|h\|_2^2$，从而
$$
 \|g-g_*\|_2^2=2(1-a)\le2d/\lambda,\qquad E(g-g_*)=d+2c_*(1-a)\le(1+2c_*/\lambda)d.
$$
令 $f=\mathcal F^{-1}g$。不等式 $\big||f|^2-|f_*|^2\big|\le |f-f_*||f+f_*|$、Cauchy–Schwarz 及 Plancherel 给出 $\|K-K_*\|_1\le2\|g-g_*\|_2$ 以及
$$
 \int|x||K(x)-K_*(x)|\,dx\le\sqrt{E(g-g_*)E(g+g_*)}\le C\sqrt\delta.
$$
其中 $E(g+g_*)\le2E(g)+2E(g_*)\le4c_*+2\delta$。由 Kantorovich 对偶，使用在零点为零的 1-Lipschitz 测试函数可知最后的加权积分控制 $W_1$ 距离。于是得到所述估计，包括 $\delta=0$ 的等号情形。

### 算术最优核的重缩放

对于渐近最优核 $K_j$，$X_j/r_j$ 的律因矩至多为一而紧。任一弱极限 $P$ 为偶律，一阶绝对矩至多为一。若其特征函数在某 $s>c_*$ 处非零，将 $u_0=s/r_j$ 代入精度指数定理的素数带下界，便会沿此子序列迫使下指数至少为 $s/2>c_*/2$。故 $P$ 的特征支撑包含在 $[-c_*,c_*]$。将其放大 $c_*$ 倍，所得特征支撑于 $[-1,1]$ 且矩至多为 $c_*$。由 Fourier 反演所得律具有连续密度。矩极小化核的唯一性遂将此放大律识别为 $K_*\,dx$。每个收敛子序列均有相同的重缩放极限，故 $c_*X_j/r_j$ 的律弱收敛。矩的下半连续性及共同上界 $c_*$ 给出矩收敛到 $c_*$。弱收敛及一阶矩收敛推出 $W_1$ 收敛。因此最优精度指数选定唯一的极限核形，并渐近取满平均位移约束。

## 累计读数的半出现项阈值 {#ou-zeta-half-occurrence-robustness}

使用实际联合律 $\mu_T^*$ 的随机窗口重建，取固定形状的非负平滑核，缩放至一阶绝对矩 $r\le C\eta/\log T$，并具有直接定理所需的充分迅速的固定核形尾部衰减。令 $T^{-1/2}\le\eta\le1$。设每个实现窗口 $I=[U,V]$ 上的累计质量 $F(t)=\int_U^t S(v)\,dv$ 被供给至一致绝对误差 $\sigma<1/2$，并满足上述单调修正的同一可测性假设。使用未归一的秩得到满足下式的估计器
$$
 \mathbb E W_1(\widehat\mu_T,\mu_T^*)\le C\min\left(1,\frac{\eta}{1-2\sigma}\right),\qquad 0\le\sigma<1/2.
$$
特别地，每个固定的小于半个出现项的误差容差均在 $T\to\infty$ 时保持 $O(\eta)$ 重建率。该阈值对于相应的仅有累计平滑数据的未知正谱模型是尖锐的：当误差为 $1/2$ 时，具有相同局部计数及间距界的两个谱可在全部窗口具有相同观测数据而联合间距律彼此分离。

### 整数秩及输运

对某个实现窗口，令 $\mu_0=\sum_{j=1}^n\delta_{\gamma_j}$ 为含重数的实际有序出现项测度。令 $\nu_0$ 为直接证明中抖动及截断后的计数测度，质量为 $n$，置 $H(t)=\nu_0([U,t])$。跨越质量 $Q$ 的比较给出 $\sup_I|H-F|\le Q$，包括截断至端点的原子。回顾 $\mathbb E Q\le C\eta$、$n\asymp T\log T$ 及 $W_1(\mu_0/n,\nu_0/n)\le r$。

如上取观测累计函数的非负单调修正 $G$，故 $|G-F|\le\sigma$ 且 $|G-H|\le\sigma+Q$。令 $n_G$ 为 $G(V)$ 的最近非负整数，采用固定平局约定。当 $n_G\ge2$ 时，以未归一的秩重建 $n_G$ 个有序纵坐标
$$
 \widehat\gamma_j=\inf\{t\in I:G(t)\ge j-1/2\},\qquad j=1,\ldots,n_G.
$$
由取整，每个阈值均为正且至多为 $G(V)$。当 $n_G<2$ 时，使用单位间距备用律。使用直接证明的同一加权有序间距模型和归一化阈值。每个返回律的间距一阶矩由固定外包缩放紧区间内的有序点望远镜求和控制（或由备用律控制），故其相对单位均值目标的 $W_1$ 损失一致有界。

置 $b_0=1/2-\sigma>0$，先考虑事件 $Q\le b_0/2$。此时 $e=\sigma+Q\le1/2-b_0/2<1/2$，故 $|G(V)-n|\le e$ 且 $n_G=n$。定义未归一分位数函数 $q_H(v)=\inf\{t\in I:H(t)\ge v\}$，并对 $j-1<v<j$ 定义 $q_0(v)=\gamma_j$。对 $p_j=j-1/2$，一致累计误差给出
$$
 q_H(p_j-e)\le\widehat\gamma_j\le q_H(p_j+e).
$$
确实，在 $q_H(p_j-e)$ 之前有 $H<p_j-e$，故 $G<p_j$。在 $q_H(p_j+e)$，由右连续性有 $H\ge p_j+e$，故 $G\ge p_j$。两个界所用的质量坐标严格位于第 $j$ 个单位区间内部。若 $\widehat\gamma_j\ge\gamma_j$，由单调性知 $p_j+e\le v<j$ 时 $q_H(v)\ge\widehat\gamma_j$。若 $\widehat\gamma_j\le\gamma_j$，则改用 $j-1<v\le p_j-e$。积分并求和得
$$
 \sum_{j=1}^n|\widehat\gamma_j-\gamma_j|\le\frac{\int_0^n|q_H(v)-q_0(v)|\,dv}{1/2-e}=\frac{n W_1(\nu_0/n,\mu_0/n)}{1/2-e}\le\frac{2nr}{b_0}.
$$
这亦涵盖重复的实际或重建纵坐标。缩放位移 $\sum_j|\widehat\gamma_j/T-\gamma_j/T|$ 至多为 $C\eta/b_0$。计数正确时，直接证明的加权间距比较将损失界为此位移乘以常数再加 $CT^{-1/2}$，包括低质量备用律。在补事件 $Q>b_0/2$，由 Markov 得概率至多为 $C\eta/b_0$。该处的有界损失及 $\eta\ge T^{-1/2}$ 与一致损失界结合，给出所述速率。

### 未知正谱的尖锐性

固定正实缩放紧区间 $[h_0,h_1]$，使其对全部目标及重建窗口均具有边缘。对 $\rho_T(h)=1+\log(h/(2\pi))/\log T$ 及 $D_T=T\log T/(2\pi)$，令 $\Phi_T(h)=D_T\int_{h_0}^h\rho_T(v)\,dv$。充分大的 $T$ 下它严格递增。对 $j=0,\ldots,N_T-1$、$N_T=\lfloor\Phi_T(h_1)\rfloor$，通过钟坐标定义两个有限正谱
$$
 a_j=j+1/4,\qquad b_j=j+1/4+\tfrac12\mathbf1_{j\text{ 奇}},\qquad \gamma_j^{A}=T\Phi_T^{-1}(a_j),\quad \gamma_j^{B}=T\Phi_T^{-1}(b_j).
$$
二者均为单重谱，且每个完整钟格恰含一个点。在外包紧区间的子区间上，其计数与 $D_T\int\rho_T$ 之差为 $O(1)$，相继缩放 $h$ 间距为 $O(1/D_T)$。第一个谱的钟间距恒为一，第二个谱的钟间距在 $3/2$ 与 $1/2$ 之间交替。在每个尺寸与 $\ell=T^{-1/2}$ 同阶的目标格上，有 $n_A\asymp D_T\ell$ 个起始出现项。由中值定理，缩放间距 $D_T(h_{j+1}-h_j)$ 等于钟间距除以中间密度 $\rho_T$，该密度在一格（包括最后的后继点）上相对变化为 $O(\ell+1/D_T)$。交替间距在每格中的比例为 $1/2+O(1/n_A)$，且钟间距均值为 $1+O(1/n_A)$。按格均值归一化及均匀 $x$ 加权后，联合律在 $W_1$ 中分别收敛到均匀 $x$ 乘以 $\delta_1$，及均匀 $x$ 乘以 $(\delta_{1/2}+\delta_{3/2})/2$。特别地，1-Lipschitz 测试 $|s-1|$ 将二者分离，差趋于 $1/2$。

令 $C_A,C_B$ 为完整有限谱在纵坐标下的右连续累计计数。交错关系 $\gamma_j^A\le\gamma_j^B<\gamma_{j+1}^A$ 给出各处 $0\le C_A-C_B\le1$。对任意非负概率平滑密度 $K$，由 Fubini，完整平滑累计差等于 $(C_A-C_B)*K$，仍位于 $[0,1]$。减去其在左端点 $U$ 的值即得每个 $U\le t$ 上 $|F_A^U(t)-F_B^U(t)|\le1$。因此共同读数 $(F_A^U+F_B^U)/2$ 在每个可能窗口上均距两个准确累计函数的绝对误差至多为 $1/2$。对于利用此观测信息的任意估计器，包含随机窗口的输入联合分布在两模型中相同。三角不等式遂将最大期望 $W_1$ 损失下界为目标律距离的一半，保持正值。对于具有同样局部计数界及固定外包紧区间的有限正谱，上界论证使用相同的跨越估计：将期望端点跨越概率 $O(r/T)$ 在 $O(T\log T)$ 个出现项上求和得 $\mathbb E Q=O(\eta)$。因此半出现项阈值适用于这个未知谱模型，秩上界亦适用于 RH 下的实际带符号零点平滑。

## 精度约束下的分辨率 {#ou-zeta-prime-precision-resolution}

固定算术累计误差容差 $0<\sigma<1/2$ 及素数权重相对误差 $0<\varepsilon_p<1$，定义
$$
 R_T(\varepsilon_p,\sigma)=\inf\{m(K): K\ \text{可用},\ \varepsilon_p M_T(K)\le\sigma\}.
$$
这是给定线性读数误差预算下最好的平均位移分辨率。两种扰动模型的精确首阶关系均为
$$
 \lim_{\varepsilon_p\downarrow0}\log(1/\varepsilon_p)R_T(\varepsilon_p,\sigma)=\frac{c_*}{2},
$$
对 $T\ge1$ 一致成立。为得上界，置 $L=\log(1/\varepsilon_p)$，取矩 $m_0\le c_*+\delta$ 的固定光滑带宽一核 $K_0$。充分大的 $L$ 下将其缩放至矩 $r=m_0/[2(L-d_0)]$，其中固定 $d_0>0$ 使此前系数和估计给出 $\varepsilon_p M_T(K)\le C e^{-d_0}\le\sigma$。故 $\limsup L R_T\le(c_*+\delta)/2$，再令 $\delta\downarrow0$。为得下界，设沿某个 $L\to\infty$ 且 $T\ge1$ 的序列有 $L R_T\le c_*/2-\delta$。由下确界定义，存在满足误差预算且矩 $m(K)\le r=(c_*/2-\delta/2)/L$ 的核（取 $0<\delta<c_*/2$）。一致精度指数定理给出 $r\log(1+M_T(K))\ge c_*/2-o(1)$。但预算给出 $\log(1+M_T(K))\le\log(1+\sigma e^L)=L+O(1)$，矛盾。极限得证。若一族核满足 $Lm(K)\to c_*/2$ 且满足误差预算，由同样的界知其在 $r=m(K)$ 的指数收敛到 $c_*/2$，故由刚性其重缩放核形收敛到 $K_*$。

对于实际间距律重建，将算术项及解析项各分配固定误差预算，二者之和小于 $1/2$。固定核形的上界构造控制每个累计区间的算术误差，因此可用半出现项定理。当 $L/\log T\to\infty$ 时，选 $r=m_0/[2(L-d_0)]$ 及 $\eta=\max(T^{-1/2},r\log T)$，得到期望误差 $O_{K_0,\sigma}(T^{-1/2}+\log T/L)$。故线性素数数据的指数精度及整数秩稳定性共同给出具有所示速率的一致重建。尖锐分辨率极限针对非负带限累计读数合同。

### 与既有成果的关系

Guinand–Weil 显式公式的紧带宽用法及素数和绝对值的指数估计是经典工具，见 Goldston–Gonek 的引理 1–2 及式 (14)–(15)，和 Carneiro–Chandee–Milinovich 的引理 5–6 及式 (15)。此处截断与有序间距重建结合这些工具、非负平滑、随机窗口及分位数输运。[Goldston–Gonek](https://arxiv.org/abs/math/0511092v1) · [Carneiro–Chandee–Milinovich](https://doi.org/10.1007/s00208-012-0876-z)。

Büthe 的完整性方法使用正性，在残差低于规定的单个零点质量比例时认证给定的零点名单（定理 3.2 及定理 4.3 的有限 zeta 认证）。此处秩定理研究从受一致扰动的累计数据重建位置和间距律，包括两谱阈值。[Büthe](https://doi.org/10.1090/S0025-5718-2015-02922-6)。

带宽减半的因式分解亦可由 Carneiro–Littmann 的引理 14 导出，取 Hermite–Biehler 函数 $E(z)=e^{-iz/2}$ 及相应 Paley–Wiener 空间。Cauchy 区间谱及其单重性见 Kulczycki–Kwaśnicki–Małecki–Stós 的定理 6 及式 (11.1)。算术指数定理通过素数带下界及紧性使用这些谱结构，核形与精度分辨率结论来自所述变分论证。[Carneiro–Littmann](https://arxiv.org/abs/1406.5456v1) · [Kulczycki–Kwaśnicki–Małecki–Stós](https://arxiv.org/abs/0906.3113v2)。

## 尖锐的对数次阶修正 {#ou-zeta-prime-subleading-precision}

在上述任一种算术扰动模型中，置 $I_T(r)=\inf_{K\text{ 可用},\,m(K)\le r}M_T(K)$。存在与 $T\ge1$ 及竞争核带宽无关的正常数 $c,C,r_0$，使得
$$
 c r^3 e^{c_*/(2r)}\le I_T(r)\le C r^3 e^{c_*/(2r)},\qquad 0<r<r_0.
$$
特别地，$\log I_T(r)=c_*/(2r)-3\log(1/r)+O(1)$。上界阶可由严格正的 Schwartz 核实现。进一步，对任意固定 $C_0$，若 $X$ 具有可用密度 $K$，且 $m(K)\le r$、$M_T(K)\le C_0r^3e^{c_*/(2r)}$，则
$$
 W_1(\mathcal L(c_*X/r),K_*\,dx)\le C_{C_0}\sqrt r.
$$
因此对固定 $0<\sigma<1/2$，令 $L=\log(1/\varepsilon_p)\to\infty$，反向分辨率满足下式，对 $T\ge1$ 一致成立。
$$
 R_T(\varepsilon_p,\sigma)=\frac{c_*}{2(L+3\log L+O(1))}.
$$
三次幂来自 Cauchy 基态的二次 Fourier 边缘及素数权重中的逆对数因子。为证明其在不限带宽的类别中的最优性，我们控制积分 Fourier 尾部，并在拟定截断处修复正性。

### Fourier 尾部的算术采样

记 $F=\widehat K$，对充分大的 $a$ 置 $S_a=\sum_{\log p\ge a}p^{-1/2}|F(\log p)|$。在共享素数扰动模型中，定义实三角多项式
$$
 H_p(\theta)=\sum_{k\ge1}p^{-k/2}F(k\log p)\sin(k\theta)/k.
$$
对 $[0,2\pi]$ 上独立均匀相位 $\theta,\phi$，正交性给出 $\mathbb E[(H_p(\theta)-H_p(\phi))\sin\theta]=p^{-1/2}F(\log p)/2$，故绝对差的均值至少为 $p^{-1/2}|F(\log p)|/2$。在端点 $U\in TJ_0,t\in TJ_1$ 处，共享误差的算子范数为 $\pi^{-1}\sum_p|H_p(t\log p)-H_p(U\log p)|$。当 $\log p\ge a$ 且 $a$ 充分大时，每个相位区间均包含占固定比例的完整周期，对 $T\ge1$ 一致成立。在这些周期内平均非负绝对差并求和，得 $M_T(K)\ge cS_a$。独立素数幂扰动包含共享扰动，故两种模型均有此下界。

记 $\vartheta(x)=\sum_{p\le x}\log p$、$q(u)=e^{-u}\vartheta(e^u)-1$。定量素数定理给出 $q(u)=O(e^{-\gamma\sqrt u})$，其中 $\gamma>0$（RH 的误差界亦足够）。对 $d\mu=\sum_p(\log p)/p\,\delta_{\log p}$，有 $d\mu-du=dq+q\,du$。函数 $h=|F|$ 紧支撑，有界于一且 Lipschitz 常数至多为 $r$。于是对 $[a,\infty)$ 上的积分作分部积分，将 $|\int h\,d\mu-\int h\,du|$ 界为
$$
 C\big(e^{-\gamma\sqrt a}+(1+r)\int_a^\infty e^{-\gamma\sqrt u}\,du\big)\le C e^{-\kappa\sqrt a},
$$
其中 $r\le1$，并可取较小的 $\kappa>0$。端点原子亦满足此界。由于 $u e^{-u/2}$ 在 $u\ge3$ 时递减，$\int_a^\infty |F(u)|\,du\le a e^{-a/2}S_a+Ce^{-\kappa\sqrt a}$。随机变量 $aX$ 的密度 $p_a(y)=K(y/a)/a$ 的矩至多为 $ar$，Fourier 变换为 $F(as)$。故
$$
 D_a=\int_{|s|>1}|F(as)|\,ds\le C e^{-a/2}M_T(K)+Ce^{-\kappa'\sqrt a}.
$$
全部界均与频率支撑上端无关。

### 拟定带宽处的正性修复

对任意偶的带限非负概率密度 $p$，若 $m(p)\le M_0$，记 $f=\widehat p$、$D=\int_{|s|>1}|f(s)|\,ds$。我们证明 $c_*\le m(p)+C_{M_0} D^{1/3}$。取偶的非负光滑紧支撑函数 $\zeta$，支撑于 $[-1/2,1/2]$ 且积分为一。其不含 $2\pi$ 因子的逆角频率变换为 $\psi(x)=\int\zeta(s)e^{isx}\,ds$。置 $w=\psi^2$。它是偶的 Schwartz 函数，满足 $0\le w\le1$、$w(0)=1$、$1-w(x)\le C|x|$，且 $\widehat w/(2\pi)=\phi$ 是支撑于 $[-1,1]$ 的光滑概率密度。对充分小的 $\epsilon>0$，$p_{\epsilon}=pw(\epsilon\cdot)$ 的质量为 $Z_{\epsilon}\ge1-C\epsilon M_0$，矩至多为 $m(p)$，Fourier 变换为 $f_{\epsilon}=f*\phi_{\epsilon}$，其中 $\phi_{\epsilon}(s)=\epsilon^{-1}\phi(s/\epsilon)$。

取偶的光滑截断 $\chi_{\epsilon}$，在 $[-1-\epsilon,1+\epsilon]$ 上为一，支撑于 $[-1-2\epsilon,1+2\epsilon]$，且其 $j$ 阶导数有界于 $C_j \epsilon^{-j}$。定义 $R_{\epsilon}=(1-\chi_{\epsilon})f_{\epsilon}$ 及 $E_{\epsilon}(x)=(2\pi)^{-1}\int R_{\epsilon}(s)e^{isx}\,ds$。由于 $f$ 的 $[-1,1]$ 内部分与 $\phi_{\epsilon}$ 卷积后被 $1-\chi_{\epsilon}$ 消去，由 Young 不等式及乘积法则，对 $j=0,4$ 有 $\|R_{\epsilon}^{(j)}\|_1\le C_j D \epsilon^{-j}$。分部积分得
$$
 |E_{\epsilon}(x)|\le\frac{CD}{1+(\epsilon x)^4},\qquad \int|x||E_{\epsilon}(x)|\,dx\le CD/\epsilon^2,
$$
且由 $R_{\epsilon}(0)=0$ 知 $\int E_{\epsilon}=0$。函数 $p_{\epsilon}-E_{\epsilon}$ 的 Fourier 支撑位于 $[-1-2\epsilon,1+2\epsilon]$。

令 $B(x)=\operatorname{sinc}^4 x+\operatorname{sinc}^4(x+\pi/2)+\operatorname{sinc}^4(x-\pi/2)$，其中 $\operatorname{sinc} x=\sin x/x$ 作连续延拓。其偶的非负包络满足 $B(x)\ge b/(1+x^4)$，其中 $b>0$，因为正弦及余弦分子无共同零点，且在无穷远处分母可比。它具有有限一阶绝对矩及带宽四。取充分大的固定 $b_1$，得 $Q=p_{\epsilon}-E_{\epsilon}+b_1 D B(\epsilon\cdot)$ 非负，充分小的 $\epsilon$ 下带宽至多为 $1+2\epsilon$，质量为 $N=Z_{\epsilon}+b_1D \epsilon^{-1}\int B\ge1-C\epsilon M_0$，矩至多为 $m(p)+CD/\epsilon^2$。将 $Q$ 除以 $N$ 并将对应随机变量放大 $1+2\epsilon$ 倍，即得带宽一的概率密度。由矩最小值的定义有
$$
 c_*\le(1+2\epsilon)\frac{m(p)+CD/\epsilon^2}{1-C\epsilon M_0}\le m(p)+C(\epsilon+D/\epsilon^2).
$$
对充分小的正 $D$ 取 $\epsilon=D^{1/3}$。当 $D=0$ 时原密度已具有带宽一，当 $D$ 远离零时只需增大常数。因此修复估计成立。取 $a=c_*/r-1$ 将其应用于 $p_a$，此时 $m(p_a)\le c_*-r$，故 $D_a\ge c r^3$。算术尾部界的余项为 $e^{-\kappa'\sqrt a}=o(r^3)$，从而对每个竞争核均有 $M_T(K)\ge c r^3e^{c_*/(2r)}$。

### Cauchy 边缘及匹配的光滑核

区间 $I=[-1/2,1/2]$ 上的非负基态 $g_*$ 是有界的。$I$ 上的区间外吸收的 Cauchy 半群受自由 Poisson 半群支配，其核为 $t/[\pi(t^2+x^2)]$。对任意 $t>0$，在半群的特征函数恒等式 $g_*=e^{tc_*}P_t^I g_*$ 中应用此支配及 Cauchy–Schwarz，得 $\|g_*\|_\infty\le e^{tc_*}\|t/[\pi(t^2+x^2)]\|_2$。区间扭转函数 $\tau(s)=\sqrt{(1/4-s^2)_+}$ 在 $I$ 上满足 $|D|\tau=1$。利用弱最大值原理与 $c_*\|g_*\|_\infty\tau$ 比较（以差的负部作测试函数），得 $g_*(s)\le C\sqrt{\operatorname{dist}(s,\partial I)}$。这些半群及扭转函数公式见 Cauchy 谱及分数阶 Dirichlet 问题文献。[Kulczycki 等，第 2 节](https://arxiv.org/abs/0906.3113v2) · [Ros-Oton 与 Serra，式 (1.4)](https://arxiv.org/abs/1207.5985v1)。

变换 $F_*=\widehat K_*$ 是 $g_*$ 的自相关。在 $s=1-h$、$0\le h\le1$ 时，其自相关 $\int_0^h g_*(-1/2+v)g_*(1/2-h+v)\,dv$ 有界于 $C\int_0^h\sqrt{v(h-v)}\,dv=Ch^2$，故实轴上 $0\le F_*(s)\le C(1-|s|)_+^2$。用上述窗函数，取 $K_{\epsilon}=K_*w(\epsilon\cdot)/Z_{\epsilon}$，其中归一化量 $Z_{\epsilon}\ge1-C\epsilon$。$K_*$ 的有界导数保证这是 Schwartz 密度，其矩 $\mu_{\epsilon}\le c_*+C\epsilon$ 且带宽至多为 $B_{\epsilon}=1+\epsilon$。与 $\phi_{\epsilon}$ 的卷积给出 $|\widehat K_{\epsilon}(s)|\le C(B_{\epsilon}-|s|)_+^2$。为实现严格正性，将 $K_{\epsilon}$ 替换为 $(K_{\epsilon}(x)+\epsilon K_{\epsilon}(x-b_{\epsilon})+\epsilon K_{\epsilon}(x+b_{\epsilon}))/(1+2\epsilon)$，其中 $b_{\epsilon}\in[1,2]$ 取在非零整函数密度的实零点差的可数集合之外。增加的矩至多为 $4\epsilon$，且 Fourier 乘子绝对值至多为一。对此严格正密度及其矩保留记号 $K_{\epsilon},\mu_{\epsilon}$。由带宽归一化可知 $B_{\epsilon}\mu_{\epsilon}\ge c_*$。

置 $\epsilon=r$ 并将密度在自变量中伸缩 $\mu_r/r$ 倍，使矩等于 $r$。记所得核为 $K^{(r)}$。其带宽至多为 $A_r=B_r\mu_r/r$，其中 $c_*/r\le A_r\le c_*/r+C$，且变换有界于 $Cr^2(A_r-|u|)_+^2$。对 $\log n>A_r/2$，将素数幂分成单位对数格 $A_r-j-1\le\log n\le A_r-j$。由 $\sum_{n\le x}\Lambda(n)$ 的 Chebyshev 估计，该部分的绝对系数和有界于 $Cr^2e^{A_r/2}A_r^{-1}\sum_{j\ge0}(j+1)^2e^{-j/2}$。较低频率贡献为 $O(e^{A_r/4})$。故两种扰动模型均有 $M_T(K^{(r)})\le Cr^3e^{c_*/(2r)}$。

### 标准核形的精确边缘

Ros-Oton 与 Serra 的边界商定理给出 $g_*/\sqrt d\in C^\alpha(\overline I)$，其中某个 $0<\alpha<1/2$，且 $d(s)=\operatorname{dist}(s,\partial I)$。由上面的有界性及区间外取零的方程 $|D|g_*=c_*g_*$，满足其假设。偶性给出两端点共同的非负迹 $b$。在分数阶 Pohozaev 恒等式中取维数一、指数 $1/2$ 及非线性项 $f(z)=c_*z$。乘以 $2s-n$ 的能量项消失，且边界积分中每个端点贡献 $x\nu=1/2$。由 $\|g_*\|_2=1$ 及 $\Gamma(3/2)^2=\pi/4$，恒等式为 $c_*=(\pi/4)b^2$。故
$$
 g_*(1/2-d)=2\sqrt{c_*/\pi}\sqrt d+O(d^{1/2+\alpha}),\qquad F_*(1-h)=\frac{c_*}{2}h^2+O(h^{2+\alpha}).
$$
第二式由将两端点展开代入上述重叠积分得到，其中 $\int_0^h\sqrt{v(h-v)}\,dv=\pi h^2/8$。[Ros-Oton 与 Serra，定理 1.2](https://arxiv.org/abs/1207.5985v1) · [Pohozaev 恒等式，定理 1.1](https://arxiv.org/abs/1207.5986v2)。

对 Fourier 变换为 $F_*(u/A)$ 的标准伸缩核，端点正弦差之前的素数振幅为
$$
 \sum_{p\le e^A}p^{-1/2}F_*(\log p/A)=8c_* e^{A/2}A^{-3}(1+O(A^{-\alpha})).
$$
确实，$u=\log p<A/2$ 的部分为 $O(e^{A/4})$。在 $[A/2,A]$ 上将求和写为 $e^{u/2}F_*(u/A)/u$ 对上述 $d\mu$ 的积分。因 $F_*$ 的 Lipschitz 常数为 $c_*$，测试函数的绝对值及 Lipschitz 界均为 $O(e^{A/2})$。应用 $d\mu-du=dq+q\,du$ 并分部积分，误差为 $O((1+A)e^{A/2}e^{-\kappa\sqrt A})$，其中某个 $\kappa>0$。主积分置 $v=A-u$，提出 $e^{A/2}A^{-3}$ 后的首项系数为 $(c_*/2)\int_0^\infty v^2e^{-v/2}\,dv=8c_*$。边缘余项给出相对误差 $O(A^{-\alpha})$，在 $0\le v\le A/2$ 中以 $1/A$ 替换 $1/(A-v)$ 由指数可积性给出相对误差 $O(1/A)$，将积分延伸至无穷远的误差为指数小量。此系数刻画标准核形的素数振幅，上述变分定理确定完整算术泛函的一致对数阶。

### 稳定性及反向精度

对于满足 $M_T(K)\le C_0r^3e^{c_*/(2r)}$、$m(K)\le r$ 的核，在 $a=c_*/r-1$ 处的尾部界给出 $D_a=O(r^3)$。取 $\epsilon=r$ 修复 $p_a$，则 $N=1+O(r)$ 且 $\int|x||Q-p_aw(r\cdot)|\,dx=O(r)$。归一化后放大的修复密度之矩不少于最小值，故 $m(Q)\ge N c_* /(1+2r)=c_*-O(r)$，而 $m(p_a)\le c_*-r$。扣除修复项的矩贡献可得 $\int|x|p_a(x)(1-w(rx))\,dx=O(r)$。所以由刚性证明中的加权密度差界，归一化给出 $W_1(p_a\,dx,Q\,dx/N)=O(r)$。放大至带宽一的 $W_1$ 代价为 $O(r)$，所得矩位于 $[c_*,c_*+O(r)]$。刚性估计将其与 $K_*\,dx$ 的距离界为 $O(\sqrt r)$，将 $aX$ 替换为 $c_*X/r$ 的代价至多为 $r$。这便证明了定量稳定性。

对于反向关系，置 $x=c_*/(2r)$，则 $r^3e^{c_*/(2r)}=(c_*/2)^3e^x/x^3$。在充分大的 $x$ 上此表达式严格递增。当 $x=L+3\log L\pm C_1$ 时，比值 $e^{x-L}/x^3$ 趋于 $e^{\pm C_1}$。取充分大的固定 $C_1$，由显式上界构造知负号处可行，而由下界知正号处及每个更小的 $r$ 均不可行。故一致反向公式成立。以上三个结论均适用于原本不限带宽的可用核类别。此阶亦允许任意大的实际带宽。将上界核与质量比例为 $e^{-B}$ 的固定光滑正核混合，后者伸缩至远大于 $1/r$ 的实际带宽 $B$，其矩为 $O(1/B)$ 且系数上界为 $O(e^{B/2})$。因此混合仍保持相同的精度阶，而 Fourier 支撑到达 $B$。

## 尖锐核形稳定性与最优分辨率的直接重建 {#ou-zeta-sharp-prime-profile-stability}

尖锐算术放大阶下的 $O(\sqrt r)$ 稳定性速率能够取到。对每个固定 $\kappa>0$，存在严格正的可用核 $K_r$，满足 $m(K_r)=r$，且在任一种模型中有 $\sup_{T\ge1}M_T(K_r)\le C_\kappa r^3e^{c_*/(2r)}$，并存在常数 $d>0$ 使得
$$
 W_1(\mathcal L(c_*X_r/r),K_*\,dx)=d\sqrt r+O(r),\qquad X_r\sim K_r\,dx.
$$
原有光滑上界构造的重缩放距离为 $O(r)$。两族核都满足实际间距律重建所需的一致端点跨越估计。

### 一阶核形扰动

取与 $g_*$ 正交的范数一实偶函数 $h\in C_c^\infty((-1/2,1/2))$。置 $g_t=(g_*+th)/\sqrt{1+t^2}$、$f_h=\mathcal F^{-1}h$ 及 $k_t=|\mathcal F^{-1}g_t|^2$。由特征函数方程得 $m(k_t)=c_*+(E(h)-c_*)t^2/(1+t^2)$，谱间隙给出 $E(h)>c_*$。有符号一阶变分 $H=2f_*f_h$ 是实偶 Schwartz 函数，积分为零，且 $\int |x|H(x)\,dx=0$。由于 $f_*,f_h$ 是非零实整函数，$H$ 非零。故其 Kantorovich–Rubinstein 范数 $D_h=\sup_{\operatorname{Lip}(\varphi)\le1,\,\varphi(0)=0}|\int\varphi H|$ 有限而严格为正（在非零同号区间内取紧支撑的 Lipschitz 测试函数）。展开密度并使用有限一阶矩，得 $\int|x||k_t-K_*-tH|\,dx=O(t^2)$，从而 $W_1(k_t\,dx,K_*\,dx)=|t|D_h+O(t^2)$。

取 $t=\kappa\sqrt r$ 并使用上述窗函数 $w$。记 $S_r=k_tw(r\cdot)/Z_r$，其中 $Z_r\ge1-Cr$，且 $\mu_r^0=m(S_r)$。其带宽至多为 $1+r$，故 $\mu_r^0\ge c_* /(1+r)$ 且 $\mu_r^0\le m(k_t)/Z_r=c_*+O(r)$。特别地，
$$
 \int|x|k_t(x)(1-w(rx))\,dx=m(k_t)-Z_r\mu_r^0=O(r).
$$
加权密度比较给出 $W_1(S_r\,dx,k_t\,dx)=O(r)$。应用此前权重为 $1,r,r$、移位量为 $b_r\in[1,2]$ 的对称混合，得到严格正的偶 Schwartz 密度 $P_r$。平移耦合的代价至多为 $4r$，其矩 $\mu_r=c_*+O(r)$ 满足 $(1+r)\mu_r\ge c_*$。在自变量中伸缩 $q_r=\mu_r/r$ 倍，得 $K_r(x)=q_rP_r(q_rx)$。将 $P_r$ 的随机变量放大 $c_*/\mu_r$ 倍的 $W_1$ 代价为 $|c_* -\mu_r|=O(r)$。这给出所述距离，其中 $d=\kappa D_h$，当 $\kappa=0$ 时得到 $O(r)$。

由于 $h$ 紧支撑于区间内部，$g_t$ 在 $I$ 上具有一致界 $C\sqrt{\operatorname{dist}(s,\partial I)}$，故自相关的绝对值有界于 $C(1-|s|)_+^2$。正窗卷积及平移乘子如前保持边缘估计。因此物理截断 $A_r=(1+r)\mu_r/r=c_*/r+O(1)$ 满足 $|\widehat K_r(u)|\le Cr^2(A_r-|u|)_+^2$。同一 Chebyshev 分格求和将绝对系数范数 $\mathfrak M(K_r)=\frac2\pi\sum_{n\ge2}\Lambda(n)n^{-1/2}|\widehat K_r(\log n)|/\log n$ 界为 $Cr^3e^{c_*/(2r)}$，对于实轴上全部累计区间端点一致成立。尖锐性结论适用于依赖 $h,\kappa$ 的充分大固定放大常数。

### 一致尾部与秩估计器

对未扰动的 $K_*$，前述 $t=0$ 的窗函数矩估计可使用任一充分小的窗参数 $\epsilon$ 代替 $r$。取固定的大 $a_0$ 使 $|z|\ge a_0$ 时 $w(z)\le1/2$，令 $\epsilon=a_0/R$，得 $\int_{|x|>R}|x|K_*(x)\,dx\le C/R$ 以及 $\mathbb P_{K_*}(|x|>R)\le C/R^2$，其中 $R\ge1$。原始扰动密度 $k_t\le2K_*+2t_0^2|f_h|^2$ 在 $|t|\le t_0$ 时一致满足同一尾部界。在最终律的每个平移分量中，物理位移为 $(Y+b)/q_r$，其中 $Y$ 的密度为 $S_r$ 且 $|b|\le2$。对 $q_r R\ge4$，事件 $|Y+b|>q_r R$ 要求 $|Y|>q_r R/2$。在该事件上，由 $rq_r=\mu_r$ 上下有界，$w(rY)\le C_N(1+R)^{-N}$。原始尾部界及归一化给出对所有 $R>0$ 及固定 $N\ge1$ 的估计（在 $q_r R<4$ 时增大常数）
$$
 \mathbb P(|X_r|>R)\le C_N\min\{1,(r/R)^2\}(1+R)^{-N}.
$$
此界对两族核均成立。$g_*$ 的精确边界迹意味着 $\int x^2K_*(x)\,dx=\infty$。否则 Plancherel 给出 $g_*\in H^1(\mathbb R)$，其零延拓将满足 $|g_*(1/2-d)|\le\sqrt d(\int_{1/2-d}^{1/2}|g_*'|^2)^{1/2}=o(\sqrt d)$。故在全部缩放位移上的共同三次尾部界 $C\min(1,(r/R)^3)$ 将迫使弱重缩放极限具有有限二阶矩，产生矛盾。

在经典 RH 下，使用半出现项定理中的同一随机窗口及按格归一化目标。对 $|\gamma|\le C_1T$ 的 $O(T\log T)$ 个带符号出现项，将固定位移对端点窗口平均给出跨越概率至多为 $Cr/T$。对远处出现项，固定充分大的 $C_1$ 下跨越要求 $|X_r|\ge |\gamma|/2$。全局零点计数及二进壳层给出 $\sum_{|\gamma|>C_1T}|\gamma|^{-q}\le C_q T^{1-q}\log T$，其中 $q>1$。上述尾部将全部远处跨越质量界为 $C_N r^2T^{-N-1}\log T$，故 $\mathbb E Q\le Cr\log T$。抖动耦合的代价至多为 $r$，从而半出现项秩证明对每一满足一致精度及可测性要求且 $0\le\sigma<1/2$ 的累计观测给出
$$
 \mathbb E W_1(\widehat\mu_T,\mu_T^*)\le C\min\left(1,\frac{T^{-1/2}+r\log T}{1-2\sigma}\right).
$$
具体地，在 $Q\le(1/2-\sigma)/2$ 上，缩放秩位移总和至多为 $Cr\log T/(1/2-\sigma)$，且加权间距比较增加 $O(T^{-1/2})$；补事件的概率至多为 $Cr\log T/(1/2-\sigma)$，备用输出损失有界。

取固定算术及解析误差预算 $\sigma_{\rm ar}>0$、$\sigma_{\rm an}\ge0$，使其和 $\sigma<1/2$，并置 $L=\log(1/\varepsilon_p)$。对充分大的固定 $d_0$，取 $r_L=c_*/[2(L+3\log L-d_0)]$。全局系数界给出 $\varepsilon_p\mathfrak M(K_{r_L})\le C(c_*/2)^3 e^{-d_0}[L/(L+3\log L-d_0)]^3\le\sigma_{\rm ar}$。故累计秩直接实现此分辨率，对数输入截断为 $A_{r_L}=2L+6\log L+O(1)$。在固定 $\sigma$ 下，若 $T\to\infty$ 且 $L/\log T\to\infty$，上述期望风险趋零。

## 标准精度前因子的严格改进 {#ou-zeta-prime-prefactor-gap}

记 $c=c_*$、$S(r)=r^3e^{c/(2r)}$，两种扰动模型为 $I_T^{\rm ind},I_T^{\rm sh}$。标准伸缩核为 $K_A(x)=AK_*(Ax)$，其中 $A=c/r$，其范数由有限算术系数和定义。对正半轴上非负可积权重 $w_0$ 定义
$$
 \mathcal V_T(w_0)=\sup_{U\in TJ_0,\,t\in TJ_1,\,\alpha,\beta\in\mathbb R/(2\pi\mathbb Z)}\int_0^\infty w_0(v)|\sin(\alpha-tv)-\sin(\beta-Uv)|\,dv.
$$
置 $v\ge0$ 时 $\rho(v)=v^2e^{-v/2}/16$，$H_T=\mathcal V_T(\rho)$。对任一模型 $m$ 及每个固定 $T\ge1$，标准伸缩核满足
$$
 \lim_{r\downarrow0}\frac{M_T^m(K_{c/r})}{S(r)}=C_T^{\rm can}=\frac{8H_T}{\pi c^2}.
$$
标准核的范数除以 $S(r)$ 后对 $T\ge1$ 取上确界，其极限为 $16/(\pi c^2)$。存在同矩的可用核严格改进其首项系数。事实上
$$
 \limsup_{r\downarrow0}\frac{I_T^m(r)}{S(r)}\le \frac{499}{500}C_T^{\rm can},\qquad \limsup_{r\downarrow0}\frac{\sup_{T\ge1}I_T^m(r)}{S(r)}\le\frac{499}{500}\frac{16}{\pi c^2}.
$$
第一项上界的余项在每个固定的 $T$ 紧区间上一致成立。此外，充分小的 $r$ 下有 $0\le I_T^{\rm ind}(r)-I_T^{\rm sh}(r)\le C\log(1/r)$，对 $T\ge1$ 一致成立。故两模型的归一化下确界具有相同的下极限及上极限。

### 边界变分及其极限范数

取实函数 $\eta\in H^{1/2}(\mathbb R)$，支撑于有限区间 $[0,L_0]$，在 $y\ge0$ 时满足 $0\le\eta(y)\le k\sqrt y$，其中 $k<1$。记 $y\ge0$ 时 $\psi_\eta(y)=\sqrt y-\eta(y)$、$J_\eta(v)=\int_0^v\psi_\eta(y)\psi_\eta(v-y)\,dy$，并回顾 $b=2\sqrt{c/\pi}$。取 $\epsilon=r/c$，从 $g_*$ 中减去两个边界项
$$
 h_\epsilon(s)=b\sqrt\epsilon\left[\eta((s+1/2)/\epsilon)+\eta((1/2-s)/\epsilon)\right],\qquad G_\epsilon=(g_*-h_\epsilon)/\|g_*-h_\epsilon\|_2.
$$
充分小的 $\epsilon$ 下，两个支撑不交，且由边界商估计得 $0\le g_*-h_\epsilon\le g_*$。由于每个边界项的范数平方及其与 $g_*$ 的内积均为 $O(\epsilon^2)$，有 $N_\epsilon=\|g_*-h_\epsilon\|_2^2=1+O(\epsilon^2)$。伸缩二次型 $E$ 给出每个边界项能量为 $b^2\epsilon E(\eta)$。由二次型积分，两个边界项的交叉项为 $O(\epsilon^3)$，因为它们的距离趋于一且 $L^1$ 范数为 $O(\epsilon^{3/2})$。弱特征函数方程给出
$$
 \mu_\epsilon=E(G_\epsilon)=c+\frac{E(h_\epsilon)-c\|h_\epsilon\|_2^2}{N_\epsilon}=c+2b^2\epsilon E(\eta)+o(\epsilon).
$$
密度 $P_\epsilon=|\mathcal F^{-1}G_\epsilon|^2$ 的矩为 $\mu_\epsilon$。将其伸缩至矩 $r$，得频率截断 $q_\epsilon=\mu_\epsilon/r=A+8 E(\eta)/\pi+o(1)$，记所得核为 $K_r^\eta$。在 $P_\epsilon$ 变换的重叠积分中使用 $g_*$ 的边界展开及正半轴各紧区间中的 $v$，由一致边界商估计及控制收敛（两因子分别有界于 $C\sqrt y$ 及 $C\sqrt{v-y}$），得 $\epsilon^{-2}\widehat P_\epsilon(1-\epsilon v)\to b^2J_\eta(v)$ 局部一致成立。同时实轴上有 $0\le\widehat P_\epsilon(s)\le C(1-|s|)_+^2$。重叠函数 $J_\eta$ 连续，因为在任意 $v$ 紧区间上它是紧截断的平方可积因子的卷积。由于 $q_\epsilon\epsilon\to1$，得到 $A^2\widehat K_r^\eta(q_\epsilon-v)\to b^2J_\eta(v)$，且同样局部一致成立。

仅素数的范数为绝对正弦差对 $p^{-1/2}\widehat K_r^\eta(\log p)/\pi$ 求和的上确界。$u=\log p<q_\epsilon/2$ 部分贡献为 $O(e^{q_\epsilon/4})$。在剩余区间，对 Fourier 尾部证明的 $d\mu$ 积分测试函数 $e^{u/2}\widehat K_r^\eta(u)|\sin(tu)-\sin(Uu)|/u$。固定 $T$ 时，利用矩界及 $U,t=O(T)$，测试函数及其 Lipschitz 常数均为 $O_T(e^{q_\epsilon/2})$。对 $d\mu-du=dq+q\,du$ 积分给出误差 $o(e^{A/2}A^{-3})$，在端点及固定 $T$ 紧区间上一致成立。置 $v=q_\epsilon-u$，提出 $e^{q_\epsilon/2}A^{-3}$ 后，二次界给出可积包络 $C v^2e^{-v/2}$。由控制收敛得到以 $e^{-v/2}J_\eta(v)$ 为权重、以 $tq_\epsilon,Uq_\epsilon$ 模 $2\pi$ 为相位的积分。每个端点均可在窗口内移动至多 $2\pi/q_\epsilon$ 以实现任意指定相位。因权重具有有限一阶矩，积分的斜率变化仅产生 $O(1/q_\epsilon)$ 的代价。高次素数幂的振幅为 $O(\log(2+q_\epsilon))$，对 $T$ 一致成立，因为平方项有界于素数倒数和，且更高次幂的总和有界。故两种模型均满足
$$
 \lim_{r\downarrow0}\frac{M_T^m(K_r^\eta)}{S(r)}=\frac4{\pi^2c^2}\exp(4 E(\eta)/\pi)\mathcal V_T(e^{-v/2}J_\eta(v)).
$$
在每个固定 $r$ 下，使用 Fourier 宽度趋零的窗乘法、归一化及恢复矩 $r$ 的伸缩，以可用 Schwartz 核逼近该密度。原密度的各阶导数有界，且控制收敛保证此步成立。逼近带宽趋于 $q_\epsilon$，故有限系数向量在共同的素数幂集合上收敛，范数差对 $T$ 一致趋零。因此对所述 $\eta$ 的极限系数取下确界，给出不限带宽的归一化上极限的上界。

当 $\eta=0$ 时，重叠函数等于 $\pi v^2/8$。其加权积分为 $2\pi$，给出所述标准系数。标准核对 $T$ 取上确界的上界是其素数振幅乘以 $2/\pi$。有限多个 $\log p$ 有理独立，故该项渐近可达。由特征判据连续环面流稠密，而由紧性知其对任意开相位盒的回归相对稠密。随着 $T$ 增大，两个端点区间的长度任意大，故在所有支撑内的素数上可实现同时任意接近 $+1,-1$ 的正弦值。高次幂贡献至多为 $O(\log A)$。由此前标准素数振幅的精确公式，得到上确界的所述极限。

### 显式改进

取 $Q(y)=\sqrt{y_+}(1-y/24)_+$、$\eta=\theta Q$，其中 $\theta=1/100$。为界定其能量，取 $Q_1(x)=\sqrt{x}(1-x)$ 于 $[0,1]$ 上，其余为零。$E(Q_1)$ 的外部贡献为 $\pi^{-1}\int_0^1 Q_1(x)^2(1/x+1/(1-x))\,dx=1/(2\pi)$。在内部双重积分中置 $x=s^2,y=t^2$，含 Jacobian 的被积函数为 $4st(1-s^2-st-t^2)^2/(s+t)^2\le4$ 于 $[0,1]^2$ 上。故 $E(Q_1)\le5/(2\pi)$ 且由伸缩知 $E(Q)=24E(Q_1)\le60/\pi$。

置 $w_0(v)=(\pi/8)v^2e^{-v/2}$、$w_\theta(v)=e^{-v/2}J_\eta(v)$。全局有 $w_\theta\le w_0$，且 $v\le12$ 时有 $w_\theta\le(1-\theta/2)^2 w_0$。$w_0$ 在 12 以后尾部的比例为 $\tau=25e^{-6}<1/8$。由乘积恒等式 $\sin x-\sin y=2\cos((x+y)/2)\sin((x-y)/2)$ 及 Haar 平均，两个独立均匀相位的正弦绝对差均值为 $8/\pi^2$。故 $\mathcal V_T(w_0)\ge (8/\pi^2)\int w_0$。记 $s_\theta=1-(1-\theta/2)^2$，逐点比较给出
$$
 \frac{\mathcal V_T(w_\theta)}{\mathcal V_T(w_0)}\le1-s_\theta(1-\pi^2\tau/4)\le1-\theta/2.
$$
最后一步利用 $s_\theta\ge3\theta/4$、$\pi^2<10$、$\tau<1/8$。指数代价至多为 $\exp(240\theta^2/\pi^2)<\exp(1/375)$。故极限范数比值至多为 $(199/200)(375/374)=1-7/2992<499/500$。这证明了严格改进。对全体高度取上确界时，使用同一候选及两倍素数振幅的界。非振荡积分极限由同一定量素数定理估计及 $\int w_\theta/\int w_0\le1-s_\theta(1-\tau)\le1-\theta/2$ 得到，故一致地给出所述最坏高度界。不限带宽的固定高度归一化极限是否存在及其确切值仍是开放问题。

### 两种误差模型的归一化极限相等

对任意竞争核 $K$，令 $R(K)=\sum_{p,k\ge2}p^{-k/2}|F(k\log p)|/k$，其中求和遍及素数及整数 $k\ge2$。逐点三角不等式及与仅素数范数的比较给出 $0\le M_T^{\rm ind}(K)-M_T^{\rm sh}(K)\le4R(K)/\pi$。$k\ge3$ 的幂振幅总和有界，且 $\log p<a/2$ 的平方贡献为 $O(\log a)$。对剩余的平方项，在 $[a/2,\infty)$ 上将 $H(u)=|F(2u)|/u$ 对 $d\mu$ 积分。利用 $H\le1/u$、$|H'|\le2r/u+1/u^2$ 及素数定理差异界得
$$
 \sum_{\log p\ge a/2}\frac{|F(2\log p)|}{p}\le\int_a^\infty |F(v)|/v\,dv+Ce^{-\kappa\sqrt a}\le D_a/2+Ce^{-\kappa\sqrt a}.
$$
前述共享素数谐波估计给出 $D_a\le Ce^{-a/2}M_T^{\rm sh}(K)+Ce^{-\kappa'\sqrt a}$。沿 $I_T^{\rm sh}(r)$ 的下确界趋近序列得到 $I_T^{\rm ind}(r)\le(1+Ce^{-a/2})I_T^{\rm sh}(r)+C\log a$。取 $a=c/r-1$ 并使用一致尖锐上界 $I_T^{\rm sh}(r)\le CS(r)$，新增乘性项为 $O(r^3)$，故所述差值界及归一化下、上极限相等均得证。
