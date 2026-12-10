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
