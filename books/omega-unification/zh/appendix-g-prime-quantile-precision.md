# 素数数据间距重建的精度 {#ou-zeta-prime-quantile-precision}

[间距律的直接重建](appendix-g-paired-reciprocity-spectral-bands.md#ou-zeta-joint-gap-prime-quantiles)使用非负核 $K_A(v)=3A\operatorname{sinc}^4(Av/4)/(8\pi)$，其中 $A=\log T/\eta$、$T^{-1/2}\le\eta\le1$。经典 RH [@thm-ou-ch03-imported-rh] 把非平凡零点定位为 $1/2+i\gamma$，由平滑计数密度 $S_A(t)=\sum_\gamma K_A(t-\gamma)$ 得到格归一化的实际联合律 $\mu_T^*$。若随机重建窗口上的累计质量具有一致绝对精度 $\sigma$，则联合 $W_1$ 期望误差为 $O(\eta+\sigma)$。对于此核，数值素数权重的独立分量相对误差幅度至多为 $\varepsilon_p$ 时，累计读数的最坏灵敏度的精确阶为 $\varepsilon_p e^{A/2}/A^4$。这量化了重建所用线性算术读数的精度。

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

固定两个互不相交且长度为正的正实紧区间 $J_0,J_1$，满足 $\max J_0<\min J_1$。令 $T\ge1$。称偶的非负 Schwartz 核 $K$ 为可用核，若 $\int K=1$ 且其角频率 Fourier 变换 $F(u)=\int K(v)e^{-iuv}\,dv$ 紧支撑。带宽可变，分辨率代价为 $m(K)=\int |v|K(v)\,dv$。由经典 RH 与显式公式，平滑计数在 $[U,t]$ 上质量的算术项为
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

令 $C_A,C_B$ 为完整有限谱在纵坐标下的右连续累计计数。交错关系 $\gamma_j^A\le\gamma_j^B<\gamma_{j+1}^A$ 给出各处 $0\le C_A-C_B\le1$。对任意非负概率平滑密度 $K$，由 Fubini，完整平滑累计差等于 $(C_A-C_B)*K$，仍位于 $[0,1]$。减去其在左端点 $U$ 的值即得每个 $U\le t$ 上 $|F_A^U(t)-F_B^U(t)|\le1$。因此共同读数 $(F_A^U+F_B^U)/2$ 在每个可能窗口上均距两个准确累计函数的绝对误差至多为 $1/2$。对于利用此观测信息的任意估计器，包含随机窗口的输入联合分布在两模型中相同。三角不等式遂将最大期望 $W_1$ 损失下界为目标律距离的一半，保持正值。对于具有同样局部计数界及固定外包紧区间的有限正谱，上界论证使用相同的跨越估计：将期望端点跨越概率 $O(r/T)$ 在 $O(T\log T)$ 个出现项上求和得 $\mathbb E Q=O(\eta)$。因此半出现项阈值适用于这个未知谱模型，秩上界亦适用于实际带符号零点平滑，因为 RH 使其纵坐标均为实数。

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

以经典 RH 为输入，使用半出现项定理中的同一随机窗口及按格归一化目标。对 $|\gamma|\le C_1T$ 的 $O(T\log T)$ 个带符号出现项，将固定位移对端点窗口平均给出跨越概率至多为 $Cr/T$。对远处出现项，固定充分大的 $C_1$ 下跨越要求 $|X_r|\ge |\gamma|/2$。全局零点计数及二进壳层给出 $\sum_{|\gamma|>C_1T}|\gamma|^{-q}\le C_q T^{1-q}\log T$，其中 $q>1$。上述尾部将全部远处跨越质量界为 $C_N r^2T^{-N-1}\log T$，故 $\mathbb E Q\le Cr\log T$。抖动耦合的代价至多为 $r$，从而半出现项秩证明对每一满足一致精度及可测性要求且 $0\le\sigma<1/2$ 的累计观测给出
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
最后一步利用 $s_\theta\ge3\theta/4$、$\pi^2<10$、$\tau<1/8$。指数代价至多为 $\exp(240\theta^2/\pi^2)<\exp(1/375)$。故极限范数比值至多为 $(199/200)(375/374)=1-7/2992<499/500$。这证明了严格改进。对全体高度取上确界时，使用同一候选及两倍素数振幅的界。非振荡积分极限由同一定量素数定理估计及 $\int w_\theta/\int w_0\le1-s_\theta(1-\tau)\le1-\theta/2$ 得到，故一致地给出所述最坏高度界。下文通过边界变分问题确定不限带宽的固定高度极限。

### 两种误差模型的归一化极限相等

对任意竞争核 $K$，令 $R(K)=\sum_{p,k\ge2}p^{-k/2}|F(k\log p)|/k$，其中求和遍及素数及整数 $k\ge2$。逐点三角不等式及与仅素数范数的比较给出 $0\le M_T^{\rm ind}(K)-M_T^{\rm sh}(K)\le4R(K)/\pi$。$k\ge3$ 的幂振幅总和有界，且 $\log p<a/2$ 的平方贡献为 $O(\log a)$。对剩余的平方项，在 $[a/2,\infty)$ 上将 $H(u)=|F(2u)|/u$ 对 $d\mu$ 积分。利用 $H\le1/u$、$|H'|\le2r/u+1/u^2$ 及素数定理差异界得
$$
 \sum_{\log p\ge a/2}\frac{|F(2\log p)|}{p}\le\int_a^\infty |F(v)|/v\,dv+Ce^{-\kappa\sqrt a}\le D_a/2+Ce^{-\kappa\sqrt a}.
$$
前述共享素数谐波估计给出 $D_a\le Ce^{-a/2}M_T^{\rm sh}(K)+Ce^{-\kappa'\sqrt a}$。沿 $I_T^{\rm sh}(r)$ 的下确界趋近序列得到 $I_T^{\rm ind}(r)\le(1+Ce^{-a/2})I_T^{\rm sh}(r)+C\log a$。取 $a=c/r-1$ 并使用一致尖锐上界 $I_T^{\rm sh}(r)\le CS(r)$，新增乘性项为 $O(r^3)$，故所述差值界及归一化下、上极限相等均得证。

## 不限带宽的显式下界系数与对偶性 {#ou-zeta-prime-explicit-prefactor-lower}

记 $c=c_*$、$S(r)=r^3e^{c/(2r)}$，两种扰动模型均满足
$$
 \liminf_{r\downarrow0}\inf_{T\ge1}\frac{I_T^m(r)}{S(r)}\ge\frac{32}{9\pi^2c^2}>\frac1{15}.
$$
故充分小的 $r$ 下有 $I_T^m(r)\ge S(r)/15$，对高度及实际带宽一致成立。下界系数由全部附近频率截断上的显式正概率律估计给出。

### 标量正性模量

对 $0<\Delta<c$，定义 $d(\Delta)=\inf_P D(P)$，下确界取遍一阶绝对矩至多为 $c-\Delta$ 的偶概率律，其中 $D(P)=\int_{|s|>1}|F_P(s)|\,ds$，允许无穷值。矩界所给弱紧性及 Fatou 引理保证下确界取到（矩充分小的 Gaussian 律有有限尾部）。记 $\kappa_*=\liminf_{\Delta\downarrow0}d(\Delta)/\Delta^3$。我们证明
$$
 \frac\pi{54c^2}\le\kappa_*\le\frac1{3c^2}.
$$
使用 $I$ 上的扭转函数 $\tau(s)=\sqrt{(1/4-s^2)_+}$，有 $|D|\tau=1$、$\int\tau=E(\tau)=\pi/8$。定义 $g_0=8\sqrt{2\pi}\tau/\pi$ 及辅助窗 $w_{\rm tor}=|\mathcal F^{-1}g_0|^2$。其逆变换因子为 $8\tau/\pi$ 的特征函数，故 $0\le w_{\rm tor}\le1$、$w_{\rm tor}(0)=1$。其 Fourier 变换除以 $2\pi$ 是支撑于 $[-1,1]$ 的非负概率密度 $\phi$（两个 $8\tau/\pi$ 的卷积），由半圆密度积分可知方差为 $1/8$。故 $1-w_{\rm tor}(x)\le\min(1,x^2/16)\le |x|/4$。由二次型及范数，有 $\int|x|w_{\rm tor}(x)\,dx=16$、$\int w_{\rm tor}=64/(3\pi)$。矩 16 在满足 $v(0)=1$、有限一阶矩的可积非负带宽一函数 $v$ 中最优。将 $v=|\mathcal F^{-1}g|^2$ 因式分解，因子支撑于 $I$，故 $|\int g|^2=2\pi$。由扭转方程有 $2\pi=|E(g,\tau)|^2\le E(g)E(\tau)=(\pi/8)m(v)$，且 $g_0$ 乘常相位取等。

对矩 $m\le c$、$D=D(P)$ 有限的律 $P$，$f=F_P$ 可积，故具有连续密度 $p$。令 $e(x)=(2\pi)^{-1}\int_{|s|>1} f(s)e^{isx}\,ds$、$q=p-e$。则 $|e|\le D/(2\pi)$、$\widehat q$ 支撑于 $[-1,1]$，且对 $0<\epsilon<1$，$Q_\epsilon=(q+D/(2\pi))w_{\rm tor}(\epsilon\cdot)$ 非负且带宽至多为 $1+\epsilon$。其质量为 $N_\epsilon=Z_\epsilon+(D/(2\pi\epsilon))\int w_{\rm tor}$，其中 $Z_\epsilon=\int pw_{\rm tor}(\epsilon\cdot)\ge1-\epsilon m/4$。由于 Fourier 支撑不交，$ew_{\rm tor}(\epsilon\cdot)$ 的积分为零。对矩的有符号误差，由分布恒等式 $\widehat{|x|}=-2\operatorname{Fp}(1/s^2)$，在 $[-\epsilon,\epsilon]$ 外有
$$
 \widehat{|x|w_{\rm tor}(\epsilon\cdot)}(s)=-2\int_{-\epsilon}^{\epsilon}\frac{\phi_\epsilon(y)}{(s-y)^2}\,dy,\qquad \phi_\epsilon(y)=\epsilon^{-1}\phi(y/\epsilon).
$$
有限部分卷积在此分离集合上为普通积分（亦可用衰减指数正则化 $|x|$）。Fubini 给出 $|\int |x|e(x)w_{\rm tor}(\epsilon x)\,dx|\le D/[\pi(1-\epsilon)^2]$。故
$$
 m(Q_\epsilon)\le m+\frac{8D}{\pi\epsilon^2}+\frac{D}{\pi(1-\epsilon)^2},\qquad c\le\frac{1+\epsilon}{N_\epsilon}m(Q_\epsilon).
$$
这里 $m(Q_\epsilon)$ 指未归一化的一阶绝对矩。第二个不等式将密度归一化并将其随机变量放大 $1+\epsilon$ 倍至带宽一。

沿任一满足 $\Delta\downarrow0$、$m(P)\le c-\Delta$ 及 $D(P)=O(\Delta^3)$ 的序列，任一弱极限由 Fatou 引理具有 $[-1,1]$ 内的特征支撑且矩至多为 $c$。由极值性其矩为 $c$，故矩收敛至 $c$ 且沿序列 $|x|$ 一致可积。对固定 $t>0$ 取 $\epsilon=t\Delta$。在紧集上 $(1-w_{\rm tor}(\epsilon x))/\epsilon$ 一致趋于零，且其上界为 $|x|/4$。因此 $1-Z_\epsilon=o(\Delta)$ 且 $N_\epsilon=1+o(\Delta)$，因为新增质量为 $O(D/\epsilon)=O(\Delta^2)$。代入上述矩不等式得 $\Delta\le ct\Delta+8D/(\pi t^2\Delta^2)+o(\Delta)$，故 $\liminf D/\Delta^3\ge(\pi/8)t^2(1-ct)$。取 $t=2/(3c)$ 得 $\pi/(54c^2)$。每个实现有限标量下极限的有界子序列均满足该论证，无穷下极限亦满足此界。

反向界使用伸缩的标准律 $p_\delta(x)=(1+\delta)K_*((1+\delta)x)$，其矩亏量为 $\Delta=c\delta/(1+\delta)$。由精确二次边缘得 $D(p_\delta)=2(1+\delta)\int_{1/(1+\delta)}^1F_*(s)\,ds=\Delta^3/(3c^2)(1+o(1))$。特别地，对该族作带宽一的修复必须至少提高一阶矩 $\Delta$，且 $W_1$ 代价至少为 $\Delta$。这给出矩误差为 $o(D^{1/3})$ 的修复的尖锐障碍。

### 对附近素数截断积分

对矩至多为 $r$ 的可用核记 $A=c/r$、$h(u)=|F(u)|$ 及 $H(a)=\int_{[a,\infty)}h\,d\mu$，其中 $d\mu$ 为上述素数测度。定量素数定理的差异估计给出 $H(a)=\int_a^\infty h(u)\,du+O(e^{-\gamma_0\sqrt a})$，对带宽一致成立。在 $a=A-z$ 处，$aX$ 的律的矩至多为 $c-zr$，故 $\int_a^\infty h(u)\,du\ge(a/2)d(zr)$。固定 $R>0$ 及 $0<\kappa<\kappa_*$。对 $0\le z\le R$ 一致有 $H(A-z)\ge(\kappa/2)(A-z)z^3r^3-o(r^N)$，其中 $N$ 为任一固定数值，在 $z=0$ 处用非负性。置 $W(a)=e^{a/2}/a$，它在 $a>2$ 时递增。Tonelli 给出
$$
 \sum_{\log p\ge A-R}p^{-1/2}h(\log p)=W(A-R)H(A-R)+\int_{A-R}^\infty W'(a)H(a)\,da.
$$
保留至 $A$ 的积分并代入下界，除以 $S(r)$ 给出一致下极限 $(\kappa/2)R^3e^{-R/2}+(\kappa/4)\int_0^R z^3e^{-z/2}\,dz$。令 $R\to\infty$ 及 $\kappa\uparrow\kappa_*$ 得 $24\kappa_*$。每个频率 $u\ge A-R$ 的两个独立均匀端点相位的平均绝对正弦差，由完整周期比例一致趋于 Haar 均值 $8/\pi^2$，对 $T\ge1$ 成立。故独立算术范数除以 $S(r)$ 后的一致下极限至少为 $192\kappa_*/\pi^3$。此前证明两模型下确界差为 $O(\log(1/r))$，故共享模型有相同下极限。代入 $\kappa_*\ge\pi/(54c^2)$ 即证所述显式界。由 $\pi<22/7$ 及 $c<2.3156$ 知 $32/(9\pi^2c^2)>1/15$。

### 精确凸对偶

对 $m>0$ 令 $\mathcal P_m$ 为矩至多为 $m$ 的偶概率律的弱紧凸集合。若 $0<m<c$，标量尾部问题具有精确对偶
$$
 d(c-m)=\sup_{R>1,\,q,\,\lambda\ge0}\left\{\inf_x\left[\int q(s)\cos(sx)\,ds+\lambda|x|\right]-\lambda m\right\},
$$
其中 $q$ 为实偶可测函数，支撑于 $1<|s|<R$ 且 $|q|\le1$。对有限 $R$，截断尾部是这些线性 Fourier 测试的上确界，且由控制收敛在 $\mathcal P_m$ 上连续。由 Sion 极小极大定理交换对律的下确界及对 $q$ 的上确界。对任一有界连续偶函数 $V$，单矩对偶为 $\inf_{P\in\mathcal P_m}\int V\,dP=\sup_{\lambda\ge0}\{\inf_x(V(x)+\lambda|x|)-\lambda m\}$。确实，左式作为 $m>0$ 的函数有限、凸且单调不增。取 $m$ 处的支撑斜率 $-\lambda\le0$ 并应用等质量支撑于 $\pm x$ 的测试律，得到弱对偶的反向（在 $x=0$ 时用连续性及同类测试律的极限）。随 $R$ 增大，截断泛函的最小值收敛至其上确界的最小值，由弱紧性及在极小化序列的子序列极限上测试每个固定截断泛函得到。故对偶成立。

对任一偶概率律 $P$，将独立算术范数 $\mathscr J_T(P)$ 延伸为同一端点上确界及全部素数幂上的绝对系数和，允许无穷代价。不限带宽的下确界恰为 $I_T^{\rm ind}(r)=\min_{P\in\mathcal P_r}\mathscr J_T(P)$。由弱紧性及连续有限测试上确界的下半连续性知最小值取到，可用核给出有限代价。为逼近任一有限代价律，先混入少量矩严格较小的可用律，产生严格余量且由凸性使代价增加至多为趋零量。与矩充分小的带限 Schwartz 概率逼近恒等算子卷积，保持矩约束，且 Fourier 乘子绝对值至多为一使每个独立系数不增。此时密度具有有限带宽及有界导数。乘以频率宽度缩小、趋于一的非负 Schwartz 窗，再归一化。控制收敛给出矩收敛，且有限系数向量在共同集合上收敛，对端点一致成立。所得可用核保持矩低于 $r$，且从上方逼近代价。故等式成立。

令 $\mathcal B_T$ 为三角多项式的全部有限凸混合集合
$$
 b(x)=\frac1\pi\sum_{p^k\le N}\frac{p^{-k/2}\xi_{p,k}}k|\sin(tk\log p)-\sin(Uk\log p)|\cos(k\log p\,x),\qquad |\xi_{p,k}|\le1,
$$
其中 $N$ 有限且端点取自允许范围。则 $\mathscr J_T(P)=\sup_{b\in\mathcal B_T}\int b\,dP$。对 $\mathcal P_r$ 及 $\mathcal B_T$ 应用 Sion 定理，再应用单矩对偶，得到精确恒等式
$$
 I_T^{\rm ind}(r)=\sup_{b\in\mathcal B_T,\,\lambda\ge0}\{\inf_x[b(x)+\lambda|x|]-\lambda r\}.
$$
因此满足所有 $x$ 上 $b(x)+\lambda|x|\ge a$ 的有限多项式混合认证 $I_T^{\rm ind}(r)\ge a-\lambda r$。归一化下极限等价于所有可行的依赖 $r$ 的证书族的归一化下极限的上确界，只需使每个证书距其最优值在 $o(S(r))$ 内。

由此得到两个取值限制。支撑于 $|s|\ge1$ 的有限有符号外部 Fourier 测度 $\nu$ 无法认证处处 $|x|-c+\int\cos(sx)\,d\nu(s)\ge0$。若成立则对 $K_*$ 积分将得到等号，因为其特征函数在外部消失且由整函数因子知 $K_*>0$ 几乎处处。连续性将迫使处处取等，与 Fourier 势有界矛盾。此外有限算术多项式无法取到正的对偶最优值。有限代价极小化律由端点平均采样及素数定理差异估计知特征函数可积（先于有界区间应用估计，再单调趋于无穷）。其连续密度在某开区间上严格为正。互补松弛将迫使 $b(x)+\lambda|x|$ 在该区间为常数。在一个半轴上的解析性和有界性给出 $b$ 为常数、$\lambda=0$，无零频则推出 $b=0$、对偶值为零。下文确定最优首项系数的极限。

## 有界截断偏移下的完整边界核形 {#ou-zeta-finite-cutoff-profiles}

实际带宽 $A=c/r+O(1)$ 下的首项系数具有双核形变分刻画。令 $\mathcal X$ 为负半轴上几乎处处为零且具有上述有限齐次二次型 $E$ 的复可测函数。对外部积分给出
$$
 \frac1\pi\int_0^\infty |h(y)|^2\frac{dy}{y}\le E(h),\qquad h\in\mathcal X.
$$
对 $h_-,h_+\in\mathcal X$，置 $y\ge0$ 时 $P_\pm(y)=b\sqrt y+h_\pm(y)$，其中 $b=2\sqrt{c/\pi}$，并令
$$
 Q_h(v)=\int_0^v P_+(v-y)\overline{P_-(y)}\,dy\quad(v\ge0),\qquad Q_h(v)=0\quad(v<0).
$$
两因子局部平方可积，$Q_h$ 连续。Hardy 界及 Cauchy–Schwarz 给出 $v\ge0$ 时 $|Q_h(v)|\le C_b(v^2+v[E(h_-)+E(h_+)])$。

考虑任意偶非负概率密度序列 $K_n$，其一阶矩 $m_n\le r_n\downarrow0$，实际带宽 $A_n=c/r_n+\delta_n$ 且 $\delta_n$ 有界。沿一子序列 $\delta_n\to\delta\ge0$、$\nu_n=A_n(A_nm_n-c)\to\nu\in[0,c\delta]$。存在 $h_\pm\in\mathcal X$ 及支撑型域内向量 $w\perp g_*$，使
$$
 E(h_-)+E(h_+)+E(w)-c\|w\|_2^2\le\nu,\qquad A_n^2F_n(A_n-v)\longrightarrow Q_h(v)
$$
对 $v$ 局部一致成立。其中 $Q_h$ 为实函数，且 $A_n^2(r_n-m_n)\to c\delta-\nu$。反之，每个满足 $E(h_-)+E(h_+)\le\nu\le c\delta$ 的此类实核形 $Q_h$ 均可由具有所述极限参数的 Schwartz 可用密度实现。特别地，当 $\nu=c\delta$ 时可规定矩恰为 $m_n=r_n$。对每个固定 $T$，沿该子序列的归一化算术范数具有极限
$$
 \frac{e^{\delta/2}}{\pi c^3}\mathcal V_T(e^{-v/2}|Q_h(v)|).
$$
上述结论适用于有界实际截断偏移。

### 两端点处的紧性与能量

$A_nX_n$ 的律具有单位截断及矩 $\mu_n=A_nm_n\ge c$（由极值性）。故 $\delta_n\ge0$ 且 $0\le\nu_n\le A_nr_n\delta_n=c\delta_n+o(1)$。将该律用支撑于 $I$ 的范数一复因子 $f_n$ 因式分解。调整常相位并写 $f_n=a_ng_*+A_n^{-1/2}z_n$，其中 $a_n\ge0$、$z_n\perp g_*$。弱特征函数方程及谱间隙 $\lambda>0$ 给出 $\nu_n=E(z_n)-c\|z_n\|_2^2$、$\lambda\|z_n\|_2^2\le\nu_n$ 以及 $E(z_n)\le(1+c/\lambda)\nu_n$。于是 $a_n\to1$。由支撑型域内的紧性，取子序列使 $z_n\rightharpoonup w$ 在该域内成立且 $z_n\to w$ 在 $L^2(I)$ 中成立。

两个函数 $H_{-,n}(y)=z_n(-1/2+y/A_n)$ 及 $H_{+,n}(y)=z_n(1/2-y/A_n)$ 由临界伸缩知其能量为 $E(z_n)$，且在 $[0,A_n]$ 外为零。半轴 Hardy 界及局部半阶半范数界由 Rellich 定理给出局部 $L^2$ 紧性。沿对角子序列，$H_{\pm,n}\to h_\pm$ 在每个有界 $L^2$ 区间上成立，且 Fatou 给出有限能量。对固定内部极限 $w$，外部积分给出 $\int_I|w(s)|^2/\operatorname{dist}(s,\partial I)\,ds<\infty$。特别地 $\int_0^R|w(-1/2+y/A_n)|^2dy\le R\int_0^{R/A_n}|w(-1/2+d)|^2\,dd/d\to0$，另一端点亦然。故 $z_n-w$ 的重缩放具有相同局部极限。将 $z_n-w$ 的非负二次型积分限制在以端点为中心、半径 $R/A_n$ 的两个不交正方形上。变换变量并应用 Fatou 后，其下极限至少为 $h_\pm$ 限制在 $[-R,R]^2$ 上的能量之和。令 $R\to\infty$。弱型收敛及强 $L^2$ 收敛给出所需能量界 $\nu=E(w)-c\|w\|_2^2+\lim E(z_n-w)\ge E(w)-c\|w\|_2^2+E(h_-)+E(h_+)$。内部贡献非负。

置 $P_{-,n}(y)=\sqrt{A_n}f_n(-1/2+y/A_n)$ 及 $P_{+,n}(y)=\sqrt{A_n}f_n(1/2-y/A_n)$。平方根边界展开及局部 $L^2$ 收敛推出 $P_{\pm,n}\to P_\pm$ 在半轴每个紧区间上强收敛。$0\le v\le A_n$ 时的精确重叠公式为
$$
 A_n^2F_n(A_n-v)=\int_0^v P_{+,n}(v-y)\overline{P_{-,n}(y)}\,dy.
$$
Cauchy–Schwarz 将 $[0,R]$ 上卷积差的上确界界为两个局部 $L^2$ 误差与有界 $L^2$ 范数的乘积之和，证明局部一致收敛。负的 $v$ 两边均为零，密度的偶性推出 $Q_h$ 实值。在标准坐标中有 $(c/r_n)^2F_n(c/r_n+v)\to Q_h(\delta-v)$。矩余量恒等式由 $A_n^2(r_n-m_n)=A_nr_n\delta_n-\nu_n$ 得到。$g_*$ 的全局平方根界及 $H_{\pm,n}$ 的 Hardy 估计给出 $\|P_{\pm,n}\|_{L^2(0,v)}^2\le C(v^2+v)$，故在 $0\le v\le A_n$ 时 $A_n^2|F_n(A_n-v)|\le C(v^2+v)$。

算术极限使用仅素数的绝对系数范数。$u=\log p<A_n/2$ 部分为 $O(e^{A_n/4})$。在剩余区间对素数测度积分 $e^{u/2}|F_n(u)||\sin(tu)-\sin(Uu)|/u$。其大小及 Lipschitz 常数为 $O_T(e^{A_n/2})$，故素数定理差异为 $o(e^{A_n/2}A_n^{-3})$，对端点及 $T$ 的紧区间一致成立。提出此尺度后，$0\le v\le A_n/2$ 上的权重 $e^{-v/2}A_n^2|F_n(A_n-v)|A_n/(A_n-v)$ 由全局包络在 $L^1((1+v)dv)$ 中收敛到 $e^{-v/2}|Q_h(v)|$。如标准核计算，以大小 $2\pi/A_n$ 的端点移动放松两相位。高次素数幂贡献为 $O(\log A_n)$。由于 $e^{A_n/2}A_n^{-3}/S(r_n)\to e^{\delta/2}/c^3$，所述算术极限成立。

### 恢复构造与最小能量代价

紧支撑于 $(0,\infty)$ 的光滑函数在 $\mathcal X$ 中能量稠密。为验证此点，取光滑截断 $\chi$，在 $[-1,1]$ 上为一、在 $[-2,2]$ 外为零且 $0\le\chi\le1$。对乘子 $a$，乘积差不等式给出
$$
 E(ah)\le\frac1\pi\iint |a(x)|^2\frac{|h(x)-h(y)|^2}{|x-y|^2}\,dxdy+\frac1\pi\int |h(y)|^2 B_a(y)\,dy,\quad B_a(y)=\int\frac{|a(x)-a(y)|^2}{|x-y|^2}\,dx.
$$
对 $a=\chi(\cdot/L)$ 或 $1-\chi(\cdot/L)$，由伸缩及紧支撑上的 Lipschitz 界有 $B_a(y)\le CL/(L+|y|)^2\le C/y$，其中 $y>0$。对 $1-\chi(\cdot/L)$ 取 $L\to\infty$，对 $\chi(\cdot/L)$ 取 $L\downarrow0$，由控制收敛及 Hardy 界知两项均趋于零。先在无穷远截断再在零点附近截断，对所得支撑远离零点的普通 $H^{1/2}$ 函数作平滑。这给出能量逼近及局部 $L^2$ 收敛。

先取正半轴上紧支撑光滑的 $h_\pm$，并取实光滑内部函数 $w\perp g_*$ 满足 $E(w)-c\|w\|_2^2=\nu-E(h_-)-E(h_+)$，利用谱间隙伸缩一个非零正交函数（右侧为零则取零）。置 $\epsilon=r/c$ 并令
$$
 k_\epsilon(s)=\sqrt\epsilon\left[w(s)+h_-((s+1/2)/\epsilon)+h_+((1/2-s)/\epsilon)\right],\qquad f_\epsilon=(g_*+k_\epsilon)/\|g_*+k_\epsilon\|_2.
$$
在充分小的 $\epsilon$ 下三者支撑不交。端点项的范数平方及基态配对为 $O(\epsilon^2)$，故 $\|g_*+k_\epsilon\|_2^2=1+\epsilon\|w\|_2^2+O(\epsilon^2)$。由伸缩其能量为 $\epsilon E(h_\pm)$。不交支撑的交叉二次型配对有界于其 $L^1$ 范数乘积除以 $\pi$ 与距离平方之积。两个端点间的代价为 $O(\epsilon^3)$，与内部向量间为 $O(\epsilon^2)$。故精确恒等式 $E(f_\epsilon)-c=(E(k_\epsilon)-c\|k_\epsilon\|_2^2)/\|g_*+k_\epsilon\|_2^2$ 给出 $\mu_\epsilon=c+\nu\epsilon+o(\epsilon)$。

由此因子得到的密度可以不对称。对物理空间对称化保持矩并将其特征函数替换为实部。在极端频率边缘附近，因子仍为正基态除以其归一化量，因为端点修正在零点的小邻域为零。因此对称化的变换在紧靠一的左侧为正，实际截断为一。在自变量中伸缩 $q_\epsilon=\mu_\epsilon/r+\delta-\nu/c=c/r+\delta+o(1)$ 倍。其矩为 $\mu_\epsilon/q_\epsilon\le r$，若 $\nu=c\delta$ 则取等。由于 $q_\epsilon\epsilon\to1$，重叠公式给出实核形 $Q_h$、所述能量及余量极限。对一般 $h_\pm$，由上述稠密引理在能量中逼近。由局部 $L^2$ 收敛知卷积局部一致收敛。保留对应原规定 $\nu$ 的内部向量，并令逼近指标充分缓慢趋于无穷，使固定指标下归一化能量及局部核形的误差趋于零；极限偏移收敛至 $\delta$。由谱间隙及 Hardy 估计，此对角恢复保留全局包络。

为在每个固定物理截断处实现 Schwartz 正则性，将密度乘以 $w(\tau\cdot)$，窗取自内部为正的偶光滑频率紧支撑函数，归一化并伸缩恢复矩。窗的变换在其开支撑内部为正，故卷积将实际边缘精确扩展窗宽度：紧靠新边缘的左侧只有原变换的近边缘正部分参与。一阶矩及归一化量收敛，且绝对一致 Fourier 误差趋零。在每个固定 $r$ 下取足够小的 $\tau$，使截断变化为 $o(1)$、一致 Fourier 误差为 $o(A_r^{-2})$ 且算术范数变化为 $o(S(r))$（在该固定 $r$ 下，有限系数在共同素数幂集合上收敛）。这保持了局部边缘极限及所述余量和能量极限，完成恢复证明。

对连续实函数 $Q$ 定义 $\mathcal D(Q)=\inf\{E(h_-)+E(h_+):h_\pm\in\mathcal X,\ Q_h=Q\}$，空表示类时取 $+\infty$。有界能量的极小化序列具有局部 $L^2$ 紧性，Fatou 及局部一致卷积收敛给出有限时的取到。故可能的 $(\delta,Q,\nu)$ 恰为满足 $\mathcal D(Q)\le\nu\le c\delta$ 的三元组。有界实际偏移族所有可实现归一化算术子序列极限的下确界为
$$
 \mathcal C_T^{\rm finite}=\inf_{h_\pm\in\mathcal X,\,Q_h\ {\rm real}}\frac{\exp((E(h_-)+E(h_+))/(2c))}{\pi c^3}\mathcal V_T(e^{-v/2}|Q_h(v)|).
$$
下界由能量代价及极限公式得到，取 $\nu=c\delta=E(h_-)+E(h_+)$ 的恢复给出上界。

### 实偶非负因子的子类

设截断一的谱因子可选为实偶非负。其端点极限则为同一实函数 $h$，其中 $P=b\sqrt y+h\ge0$。将 $h$ 替换为 $h_0=\min(h,0)$ 收缩能量且给出 $0\le P_0=b\sqrt y+h_0\le P$，故非负卷积 $P_0*P_0$ 逐点不增。由于 $c\delta\ge2E(h)$，极限系数以下式为下界，$e^{E(h_0)/c}\mathcal V_T(e^{-v/2}(P_0*P_0)(v))/(\pi c^3)$，其中权重为 $e^{-v/2}$ 与卷积的逐点乘积。置 $\eta=-h_0/b$，故 $0\le\eta\le\sqrt y$ 且 $\eta\in\mathcal X$。由截断引理，$L_j\to\infty$ 时的紧截断 $(1-1/j)\chi(\cdot/L_j)\eta$ 在能量中收敛，满足前述边界变分类的严格障碍条件及普通 $H^{1/2}$ 正则性。其加权卷积由局部界及控制收敛而收敛。故前一节的限制变分上界亦为此因子子类的下界。反之此前边界扣除构造允许实偶非负因子，且在窗卷积及伸缩下保持该性质。所得子类最优值等于限制下确界。

在一般类中，密度偶性推出 $Q_h$ 实值。实偶有符号因子已可产生负值。例如在 $y\ge0$ 上取光滑 $m$，满足 $|m|\le1$，在 $[0,9/10]$ 上等于 $-1$、在 $[11/10,\infty)$ 上等于 $1$。共同修正 $h=b\sqrt{y_+}(m(y)-1)$ 具有有限能量，其外部项可积且内部平方根差归结为有界区域上 $C/(\sqrt x+\sqrt y)^2$ 的积分，后者有限。在 $v=2$ 处，$m(y)m(2-y)=-1$ 于 $[9/10,11/10]$ 外成立，故 $Q_h(2)/b^2\le-\pi/2+2/5<0$。恢复构造以有界截断偏移实现此有符号核形。复双核形最优值与限制非负因子最优值是否相等仍是开放问题。

## 固定高度下不限带宽的精确首项系数 {#ou-zeta-unrestricted-leading-coefficient}

有界实际截断偏移的刻画也确定了不限带宽的渐近系数。正性保持的频率截断可将每个达到尖锐阶的竞争核约化为实际截断偏移有界的核，相对代价可任意小。固定 $T$，记独立误差范数为 $M_T$，置 $A=c/r$、$S(r)=r^3e^{A/2}$。

**截断约化。** 设 $K=K_r$ 为可用核，$m(K)\le r$ 且 $M_T(K)\le C_0 S(r)$。对于每个固定 $R\ge1$，置 $\omega=e^{-R/6}$。存在矩至多为 $r$、实际带宽至多为 $A+R+C_1\omega+o(1)$ 的可用核 $K'_r$，使
$$
 M_T(K'_r)\le e^{C_1\omega}M_T(K_r)+o_{R,T}(S(r)).
$$
常数 $C_1$ 可以依赖于 $C_0,c$ 及固定区间，但与 $R$ 无关。对每个固定 $R,T$，余项除以 $S(r)$ 后一致趋于零，亦可在 $T$ 的紧区间上一致。

取 $a=A+R$。由尖锐阶证明中的 Fourier 尾部估计，在频率以 $a$ 重缩放之前有
$$
 D=\int_{|u|>a}|F(u)|\,du
 \le C a e^{-a/2}M_T(K)+C e^{-\gamma\sqrt a}.
$$
此处测度为 $d\mu=\sum_p(\log p)/p\,\delta_{\log p}$，估计利用 $M_T(K)\ge C^{-1}\sum_{\log p\ge a}p^{-1/2}|F(\log p)|$ 及 $d\mu$ 的素数定理差异。故固定 $R$ 后，当 $r$ 充分小时 $D\le Cr^2e^{-R/2}=Cr^2\omega^3$，常数与 $R$ 无关。

利用上文正性修复的非负光滑窗 $w$，满足 $w(0)=1$、$0\le w\le1$、$1-w(x)\le C|x|$，且 $\widehat w/(2\pi)=\phi$ 为支撑于 $[-1,1]$ 的光滑概率密度。乘以 $w(\omega x)$ 得变换 $G=F*\phi_\omega$。取光滑偶截断 $0\le\chi\le1$，在 $[-a-\omega,a+\omega]$ 上为一，支撑于 $[-a-2\omega,a+2\omega]$，其 $j$ 阶导数为 $O_j(\omega^{-j})$。仅 $F$ 的尾部对 $(1-\chi)G$ 有贡献。Young 不等式及导数界给出 $j=0,4$ 时 $\|[(1-\chi)G]^{(j)}\|_1\le C_jD\omega^{-j}$。其逆变换 $E$ 为实偶函数，积分为零，且 $|E(x)|\le CD/(1+(\omega x)^4)$、$\int|x||E(x)|\,dx\le CD/\omega^2$。

令 $B$ 为该修复中固定的带宽四非负包络，满足 $B(x)\ge b/(1+x^4)$。对固定充分大的 $b_1$，有 $Q(x)=K(x)w(\omega x)-E(x)+b_1DB(\omega x)\ge0$。其变换为 $\chi G+b_1D\widehat{B(\omega\cdot)}$，当 $r$ 充分小时支撑于 $[-a-2\omega,a+2\omega]$。由 $\int|x|K\le r$ 及 $\int E=0$，其质量 $N=1+O(\omega r+D/\omega)$，未归一化矩至多为 $r+CD/\omega^2$。令 $K_0=Q/N$、$q=\max(1,m(K_0)/r)$、$\widetilde K(x)=qK_0(qx)$。则 $m(\widetilde K)\le r$，且
$$
 0\le q-1\le C(\omega r+D/(r\omega^2))\le C_2r\omega,\qquad
 \operatorname{bw}(\widetilde K)\le q(a+2\omega)\le A+R+C_3\omega
$$
对固定 $R$ 及充分小的 $r$ 成立。所加包络的 Fourier 变换在 $|u|>4q\omega$ 时为零。

现比较代价。置 $W(u)=e^{u/2}/u$、$g_{U,t}(u)=|\sin(tu)-\sin(Uu)|$ 及 $b=A-A^{1/3}$。指数至少为二且对数至多为 $A+R+C_3\omega$ 的素数幂贡献 $O(A)$，因为素数平方和受通常的调和和控制，更高次幂总量有界。对任意概率律，低于 $b$ 的对数素数贡献 $O(e^{b/2})=o(S(r))$。在剩余有限范围内，素数和与 $\int W(u)|\widehat{\widetilde K}(u)|g_{U,t}(u)\,du$ 一致相差 $o_{R,T}(S(r))$。确实，对于此积分及原变换在 $[A-2A^{1/3},A+R+C]$ 任意子区间的积分，由一阶矩界，被积函数及其 Lipschitz 常数均为 $O_{R,T}(e^{A/2})$。差异恒等式 $d\mu-du=dv+v\,du$，其中 $v(u)=e^{-u}\vartheta(e^u)-1=O(e^{-\gamma\sqrt u})$，与分部积分给出误差 $O_{R,T}((1+A^{1/3})e^{A/2}e^{-\gamma'\sqrt A})$，含积分端点。当去掉正弦因子时，同一比较及上述纯素数下界给出 $\int_{A-2A^{1/3}}^{A+R+C} W(u)|F(u)|\,du\le CM_T(K)+o_R(S(r))$。

在 $\widetilde K$ 的剩余范围内，利用 $\chi\le1$ 并在 $\phi_\omega$ 卷积内部取绝对值，对每个 $|s|\le\omega$ 换元 $u=q(v+s)$。所得 $v$ 积分域包含于 $[A-2A^{1/3},A+R+C]$。在该域有 $|u-v|\le C\omega$，因此带 Jacobian 的权重满足 $q W(u)\le e^{C\omega}(1+o(1))W(v)$。对每个固定 $s$，取可用端点 $U',t'$，分别与 $qU,qt$ 相差 $O_T(1/A)$，使 $U'A\equiv qU(A+s)$、$t'A\equiv qt(A+s)$（模 $2\pi$）。同余选择间距为 $2\pi/A$，且 $qU,qt$ 距各自区间至多 $O_T(1/A)$，固定 $T$ 时区间长度为固定正数，故在区间端点也能作此选择。在频率 $v$ 的相位误差模 $2\pi$ 至多为 $C_T|v-A|/A=o_{R,T}(1)$，因此 $g_{U,t}(q(v+s))\le g_{U',t'}(v)+o_{R,T}(1)$。刚才的可积质量界一致控制该误差。该有限区间内 $W|F|g_{U',t'}$ 的积分至多为原纯素数端点和加 $o_{R,T}(S(r))$，故至多为 $\pi M_T(K)+o_{R,T}(S(r))$。对卷积偏移平均并利用 $N=1+o(1)$，得到对 $\widetilde K$ 所述的代价界。

对每个 $r$，将 $\widetilde K$ 乘以趋于一的光滑带限非负窗，归一化，再在自变量中按一与新矩除以 $r$ 的较大值伸缩。由控制收敛及有限带宽，矩趋于 $m(\widetilde K)$、伸缩趋于一，Fourier 系数在旧带宽加一以内的有限素数幂集合上收敛。因紧支撑 Fourier 逆变换给出 $\widetilde K$ 各阶导数有界，所得乘积为 Schwartz 函数。对每个 $r$ 选窗，使带宽增量为 $o(1)$、代价增量为 $o(S(r))$，同时保持矩不等式。截断约化得证。

**极限。** 令 $\mathcal C_T^{\mathrm{finite}}$ 为上文有界实际截断偏移族的双端点变分下确界。对每个固定 $T$，
$$
 \lim_{r\downarrow0}\frac{I_T^{\rm ind}(r)}{r^3e^{c/(2r)}}
 =
 \lim_{r\downarrow0}\frac{I_T^{\rm sh}(r)}{r^3e^{c/(2r)}}
 =\mathcal C_T^{\mathrm{finite}}.
$$
对于下极限，沿 $r_n\downarrow0$ 取独立模型的下确界逼近序列，尖锐上界给出共同的 $C_0$。固定 $R$，由于其实际截断处的最小矩也给出带宽至少为 $A$，修复核具有有界实际截断偏移。有界偏移定理给出归一化代价收敛的子序列，极限值至少为 $\mathcal C_T^{\mathrm{finite}}$。故 $\mathcal C_T^{\mathrm{finite}}\le e^{C_1e^{-R/6}}\liminf I_T^{\rm ind}(r)/S(r)$，再令 $R\to\infty$。反之，每对有限能量可行边界修正在全部充分小的 $r$ 上有恢复族，其极限系数等于最小允许截断偏移处的变分值。对这些值取下确界，得到不限带宽的上极限。两模型的下确界之差已有 $O(\log(1/r))$ 界，故共享模型的结论亦成立。边界变分下确界是否取到以及 $T\to\infty$ 时的行为是独立问题。

## 半积分坐标与紧能量预算 {#ou-zeta-boundary-control}

齐次半轴能量具有因果表示。对于支撑在正半轴上的复函数 $z$，记
$$
 (\mathcal I z)(y)=\frac1{\sqrt\pi}\int_0^y\frac{z(t)}{\sqrt{y-t}}\,dt\quad(y>0),
 \qquad \mathcal I z=0\quad(y<0).
$$
此映射是从 $L^2(0,\infty)$ 到 $\mathcal X$ 的等距双射，$E(\mathcal I z)=\|z\|_2^2$。确实，核 $e^{-\epsilon y}\mathbf1_{y>0}/\sqrt{\pi y}$ 的 Fourier 乘子为 $(\epsilon+i\xi)^{-1/2}$。由 Plancherel，其卷积能量为 $\int |\xi|(\epsilon^2+\xi^2)^{-1/2}|\mathcal F z(\xi)|^2\,d\xi$。能量乘子 $\sqrt{|\xi|}(\epsilon+i\xi)^{-1/2}$ 有界且几乎处处收敛。由控制收敛，这些卷积形成能量 Cauchy 序列，极限能量为 $\|z\|_2^2$。Hardy 不等式给出 $\mathcal X$ 的完备性，因为能量 Cauchy 序列局部 $L^2$ 收敛，且对差应用 Fatou 即得能量收敛。局部 Young 估计将极限识别为 $\mathcal I z$。对 $h\in C_c^\infty(0,\infty)$ 取 $z=\mathcal I h'$，由于 $\int h'=0$，其尾部为 $O(y^{-3/2})$，故在 $L^2$ 中。Beta 积分给出 $\mathcal I^2h'=\int_0^y h'(t)\,dt=h$。由此类 $h$ 的能量稠密性及等距像的闭性得到满射性。

由于 $\mathcal I1=2\sqrt{y/\pi}$，对任意复函数 $z_\pm\in L^2(0,\infty)$ 写 $h_\pm=\sqrt c\,\mathcal I z_\pm$、$P_\pm=\sqrt c\,\mathcal I(1+z_\pm)$。置 $B=\|z_+\|_2^2+\|z_-\|_2^2$，以及
$$
 R_z(v)=\int_{\substack{x,t\ge0\\x+t\le v}}(1+z_+(x))\overline{(1+z_-(t))}\,dx\,dt
 \quad(v\ge0),\qquad R_z(v)=0\quad(v<0).
$$
Fubini 与中间卷积变量上的 Beta 积分给出 $Q_h=cR_z$。由于局部 $L^2$ 可积性，绝对积分在紧区间上有限。因此不限带宽的固定高度系数恰为
$$
 \mathcal C_T^{\rm finite}=\frac1{\pi c^2}\inf_{\substack{z_\pm\in L^2(0,\infty)\\R_z\ {\rm real}}}
 e^{B/2}\mathcal V_T(e^{-v/2}|R_z(v)|).
$$
展开三角域积分，对两个线性项及一个二次项应用 Cauchy–Schwarz，得
$$
 |R_z(v)-v^2/2|\le\sqrt{2B/3}\,v^{3/2}+(B/2)v.
$$

若完整核形各自延迟 $s_\pm\ge0$，对应控制量在 $0<y<s_\pm$ 为 $-1$，之后为 $z_\pm(y-s_\pm)$。其无量纲能量各增加 $s_\pm$，而卷积延迟 $S=s_++s_-$。加权范数乘以 $e^{-S/2}$，因为在积分中换元 $v'=v-S$ 只改变两个自由相位。故目标值完全不变。相同论证用于单个核形，给出 $E(P(\cdot-s)-b\sqrt{y_+})=E(P-b\sqrt{y_+})+cs$，并得到延迟修正与纯延迟修正正交。

令 $m_T(B_0)$ 为在 $B\le B_0$ 且输出实值的所有控制对中 $\mathcal V_T(e^{-v/2}|R_z|)$ 的极小值。此值存在。在有界控制球内弱收敛时，$R_z(v)$ 的各线性项均收敛，其双线性项由正方形 $[0,v]^2$ 上核为 $\mathbf1_{x+t\le v}$ 的 Hilbert–Schmidt 积分算子的紧性也收敛。这些核随 $v$ 在紧区间上以 Hilbert–Schmidt 范数连续，线性核也以 $L^2$ 范数连续。因此收敛局部一致且保持实值。上述多项式包络给出加权输出在 $L^1$ 中收敛。范数 $\mathcal V_T$ 对非负权重的此范数是 $2$-Lipschitz 的，由弱紧性得到极小值。对于每个这样的控制对，$R_z(v)/v^2\to1/2$。自由相位平均给出 $w\ge0$ 时 $\mathcal V_T(w)\ge(8/\pi^2)\int w$，故极小值为正。任何极小化者必须用满预算 $B_0$，否则增加精确延迟可降低范数且仍可行。

置 $g_T(B_0)=e^{B_0/2}m_T(B_0)$。给极小化者增加延迟知 $g_T$ 单调不增。弱紧性给出关于 $B_0$ 的右连续性。对 $B_0>0$ 的左连续性，将 $z_\pm(y)$ 替为 $z_\pm(y/\lambda)$，令 $\lambda$ 从下方趋于一。此时能量乘以 $\lambda$，且 $R_{z_\lambda}(v)=\lambda^2R_z(v/\lambda)$，保持实值。包络与局部连续性给出加权收敛。零预算处由展开界得到连续性。因此 $g_T$ 连续，且
$$
 \pi c^2\mathcal C_T^{\rm finite}=\lim_{B_0\to\infty}g_T(B_0).
$$
不限能量的下确界取到当且仅当 $g_T$ 在有限能量处达到其极限值，此后保持常数。并且截断约化引理给出指数误差估计。固定 $R$，取约化后的近极小化者，其极限偏移 $\delta\le B_R=R+C_1e^{-R/6}$ 且归一化代价至多为 $e^{C_1e^{-R/6}}\mathcal C_T^{\rm finite}$。其极限控制的能量预算 $B\le\delta$，将截断代价替为精确端点能量只会降低目标值。将它们延迟至用满 $B_R$，得
$$
 \mathcal C_T^{\rm finite}\le\frac{g_T(B_R)}{\pi c^2}
 \le e^{C_1e^{-R/6}}\mathcal C_T^{\rm finite}.
$$
由单调性及取 $R=B_0-1$，相对误差 $O(e^{-B_0/6})$ 推广至全部充分大的预算，于是得到收敛的紧变分问题序列。

仅去除精确延迟并不能推出全局紧性。核形在 $(0,s)$ 上几乎处处为零当且仅当其控制在此区间等于 $-1$，因为连续应用两次 $\mathcal I$ 后对原函数求导即可。此类延迟可在不改变目标值的情况下去除。然而，若 $P_\pm$ 的最大精确延迟为零，将二者皆替为 $(1-\theta)P_\pm(\cdot-s)+\theta P_\pm$，其中 $\theta=e^{-s}$，新核形仍具有零最大精确延迟。对应卷积为 $(1-\theta)^2R_z(\cdot-2s)+2\theta(1-\theta)R_z(\cdot-s)+\theta^2R_z$，保持实值。由范数恒等式及 Cauchy–Schwarz，其控制能量为 $B+2s+O(\theta(B+s))$。加权范数除以 $e^{-s}\mathcal V_T(e^{-v/2}|R_z|)$ 后趋于一，由三角不等式、反向形式及相位平移不变性，相对误差为 $O(\theta+\theta e^{s/2}+\theta^2e^s)$。沿任意极小化序列取 $s\ge B+j$，即使去除了所有精确延迟，仍可得到能量发散的极小化序列。[预算严格下降](#ou-zeta-strict-budget-descent)表明，每个极小化序列的能量都趋于无穷。

## 实值端点与能量平衡 {#ou-zeta-real-boundary-controls}

给定复控制对 $z_\pm$ 产生的任一实输出 $R_z$，有实控制对 $w_\pm$ 逐点产生同一输出并达到最低能量。这里把 $B$ 写成控制对的函数 $B(z)=\|z_+\|_2^2+\|z_-\|_2^2$。令 $F_\pm(s)=1+s\mathcal L z_\pm(s)$，记 $V^\#(s)=\overline{V(\bar s)}$，在虚轴上取几乎处处存在的边界值。最低能量满足
$$
 B(w)= B(z)-\frac1{2\pi}\int_{\mathbb R}
 \frac{(|F_+(i\xi)|-|F_-^\#(i\xi)|)^2}{\xi^2}\,d\xi .
$$
固定输出后，控制对使能量达到最小，当且仅当两因子的边界模长相等。固定高度与全高度的变分下确界都可以只在实控制上取，有限能量预算亦然。带能量惩罚的目标和定预算的范数若达到极小值，极小者都具有相等的边界模长。

**解析因子的平衡。** 置 $F=F_+$、$G=F_-^\#$。三角域积分的 Laplace 变换是 $FG/s^3$，故 $FG=(FG)^\#$。对右半平面上的解析因子 $V$，记 $D(V)=\|(V-1)/s\|_{H^2}^2$，其中边界范数的测度取 $d\xi/(2\pi)$。Laplace 变换等距性给出 $D(F)+D(G)=B(z)$。

先设 $F,G$ 在 $s=0$ 附近可解析延拓，且 $F(0)=G(0)=1$。对 $F/(1+s)$ 与 $G/(1+s)$ 用 $H^2$ 内外分解，把 $1+s$ 并入外因子，写成 $F=I_F O_F$、$G=I_G O_G$。外因子的对数模长是原 Hardy 函数边界对数模长的 Poisson 积分。原函数在 $s=0$ 附近可取解析对数，从该 Poisson 积分减去局部对数的实部所得的调和函数在该虚轴区间边界值为零，故由 Schwarz 反射延拓。取局部调和共轭并指数化，外因子得到非零延拓，内因子再由相除延拓，且在该区间模长为一。可唯一调整常相位，使四个因子在 $s=0$ 都取值一。[Garcia–Ross，定理 2.16 与注 2.19](https://arxiv.org/abs/1312.5018v1)。

若 $I$ 是如此归一化且在零点附近解析的内因子，则 $(1-I)/s\in H^2\ominus I H^2$。把求值核 $1/(s+a)$（$a>0$）投影到此正交补，得 $(1-\overline{I(a)}I(s))/(s+a)$。令 $a\downarrow0$，核在 $H^2$ 中收敛到 $(1-I)/s$。在零点附近分子为 $O(a+|\xi|)$，其余虚轴部分用 $2/|\xi|$ 控制，由支配收敛可得此结论。将 $(IV-1)/s$ 分成 $I(V-1)/s$ 与 $(I-1)/s$，由正交性得
$$
 D(IV)=D(I)+D(V).
$$

取 $S_F=\sqrt{O_F}$、$S_G=\sqrt{O_G}$，在零点处两者都取一，置 $O=S_FS_G$。$O_F,O_G,S_F,S_G,O$ 除以 $1+s$ 都属于 $H^2$。对两个平方根及乘积，在每条竖直线上由 Cauchy–Schwarz 不等式及 $O_F/(1+s),O_G/(1+s),(1+s)^{-1}$ 的一致范数界即得。对这些因子 $V$，$(V-1)/s$ 也在 $H^2$ 内。零点附近由解析性有界，远离零点则用 $(V-1)/s=(1+1/s)V/(1+s)-1/s$。

记 $Q=(S_F-S_G)/s$。$Q\in H^2$ 的边界函数的逆 Fourier 变换支撑于正半轴，故由 Plancherel 定理，它与自身共轭反射的内积为零，即 $\int_{\mathbb R}Q(i\xi)^2d\xi=0$。用 $O_F+O_G-2O=(S_F-S_G)^2$ 展开三个能量，实部交叉项因该积分而消失，得
$$
 D(O_F)+D(O_G)-2D(O)=
 \frac1{2\pi}\int_{\mathbb R}\frac{(|O_F(i\xi)|-|O_G(i\xi)|)^2}{\xi^2}\,d\xi .
$$
对 $FG/(1+s)^2$ 使用 $H^1$ 分解的唯一性，其内因子为 $I=I_F I_G$，外因子为 $O^2/(1+s)^2$。因 $FG=(FG)^\#$ 且因子在 $s=0$ 归一化，$I=I^\#$、$O^2=(O^2)^\#$，再由平方根在 $s=0$ 的取值知 $O=O^\#$。替代因子 $IO,O$ 对应实控制，乘积仍为 $FG$。由内因子能量的可加性、上式和 $|O_F|=|F|$、$|O_G|=|G|$，得到所述能量差。替代对的总能量 $D(I)+2D(O)$ 仅由 $FG$ 决定。

**边界极限。** 对原因子 $V=1+s\mathcal L v(s)$，用 $V_\epsilon(s)=V(s+\epsilon)/V(\epsilon)$。估计 $|V(\epsilon)-1|\le\sqrt{\epsilon/2}\|v\|_2$ 保证分母在充分小的正 $\epsilon$ 下非零。$(V_\epsilon-1)/s$ 对应的控制为
$$
 v_\epsilon(t)=\frac{e^{-\epsilon t}v(t)-\epsilon\int_t^\infty e^{-\epsilon u}v(u)\,du}{V(\epsilon)}.
$$
尾积分算子由核 $\epsilon e^{-\epsilon(u-t)}\mathbf1_{u\ge t}$ 控制，故其 $L^2$ 算子范数至多为一。对有界支撑的控制，尾积分项的 $L^2$ 范数趋于零，再由稠密性推出 $v_\epsilon\to v$ 强收敛。

$F_\epsilon G_\epsilon$ 保持实对称，因为分母 $F(\epsilon)G(\epsilon)$ 为实且非零。对此乘积应用解析情形，所得实控制的能量一致有界。平移因子的边界模差除以 $\xi$ 在 $L^2(\mathbb R)$ 中强收敛。对每个原因子 $V$，这是由估计
$$
 \left|\frac{|V_\epsilon(i\xi)|-|V(i\xi)|}{\xi}\right|
 \le \left|\frac{V_\epsilon(i\xi)-V(i\xi)}{\xi}\right|
$$
和平移控制的强收敛得到的。因此替代对的能量收敛到 $B(z)$ 减去上式中的模差积分。平移后的乘积只由 $FG$ 决定，同一输出的任一表示都得到同一个能量极限。每个表示的能量至少为此极限，且仅在其模差为零时取等。

从实替代控制取弱收敛子列。右半平面逐点的 Laplace 求值是连续线性泛函，故极限控制的因子乘积为 $FG$。由 Laplace 变换唯一性及三角域积分的连续性，输出逐点为 $R_z$。弱下半连续性给出实极限控制的能量至多等于共同极限，前述下界迫使等号成立，故固定输出的最低能量可取到。

两个带惩罚的目标都只由同一输出与能量决定，输出范数严格为正。若边界模长不平衡，实控制严格降低目标。对固定预算的范数问题，若节省下正能量，把一个端点作等量的精确延迟，由前述延迟公式可严格减小输出范数。这证明定预算的取等必要条件。

## 输出的标量判据与最低能量 {#ou-zeta-scalar-output-energy}

令 $P(s)=s^3\mathcal L R_z(s)$。最低控制能量 $\mathcal E(P)=\min B$ 只由 $P$ 决定，所对应的两个边界剖面能量之和为 $c\mathcal E(P)$。给定右半平面上的解析函数 $P$，它来自一个可实现的实输出，当且仅当 $P^\#=P$、$P(a)\to1$（实轴上 $a\downarrow0$）、$P/(1+s)^2\in H^1$，且以下非负量的下极限有限：
$$
 A_\epsilon(P)=\frac1\pi\int_{\mathbb R}
 \frac{|P(\epsilon+i\xi)|/P(\epsilon)-1}{\xi^2}\,d\xi
 -\frac{P'(\epsilon)}{P(\epsilon)},\qquad \epsilon\downarrow0 .
$$
这里 $\epsilon>0$ 充分小，使 $P(\epsilon)>0$。此时整个极限存在且等于 $\mathcal E(P)$。因此输出在预算 $B_0$ 内可实现，当且仅当该极限不超过 $B_0$。

**边界积分。** 设 $V=V^\#$ 在 $s=0$ 附近解析，$V(0)=1$，且 $U=(V-1)/s\in H^2$。则
$$
 \frac1\pi\int_{\mathbb R}\frac{\operatorname{Re}V(i\xi)-1}{\xi^2}\,d\xi=V'(0).
$$
先将分母改为 $a^2+\xi^2$，其中 $a>0$。代入 $V(i\xi)-1=i\xi U(i\xi)$，把 $i\xi/(a^2+\xi^2)$ 写成 $(a-i\xi)^{-1}$ 与 $(a+i\xi)^{-1}$ 之差的一半。第一个核在测度 $d\xi/(2\pi)$ 下取出 $U(a)$。另一项的积分由两个 Hardy 因子的因果 Fourier 支撑而为零。因此带正则分母的积分等于 $\operatorname{Re}U(a)$。实对称性给出 $\operatorname{Re}V(i\xi)-1=O(\xi^2)$，远处则用 $|U(i\xi)|/|\xi|$ 控制。由 Cauchy–Schwarz 与支配收敛得所述等式。

**平移后的能量。** 设前三个条件成立，置 $P_\epsilon(s)=P(s+\epsilon)/P(\epsilon)$。平移并乘以有界因子 $[(1+s+\epsilon)/(1+s)]^2/P(\epsilon)$，给出 $P_\epsilon/(1+s)^2\in H^1$。它在 $s=0$ 附近非零且解析。作 $H^1$ 内外分解，写 $P_\epsilon=I_\epsilon O_\epsilon^2$，其中 $O_\epsilon/(1+s)$ 是 Hardy 外因子的平方根。如前一节所证，内因子与外平方根可在零处归一化并保持实对称。$F_\epsilon=I_\epsilon O_\epsilon$ 和 $G_\epsilon=O_\epsilon$ 除以 $1+s$ 后在 $H^2$ 中，再由零处的解析性与归一化，$(F_\epsilon-1)/s$ 和 $(G_\epsilon-1)/s$ 也在 $H^2$ 中。两者对应实控制，其边界模长的平方均为 $|P_\epsilon|$，故达到此平移乘积的最低能量。

展开两个能量并分别应用边界积分公式。由 $F'_\epsilon(0)+G'_\epsilon(0)=P'_\epsilon(0)=P'(\epsilon)/P(\epsilon)$，所得之和为 $A_\epsilon(P)$。积分绝对收敛，因为实对称性使分子在零处为 $O(\xi^2)$，尾部则由 $P_\epsilon/(1+s)^2$ 的 $H^1$ 边界范数控制。

**必要性与充分性。** 对已实现的输出，两个因子除以 $1+s$ 后均在 $H^2$ 中，故乘积除以 $(1+s)^2$ 后在 $H^1$ 中。估计 $|a\mathcal L z(a)|\le\sqrt{a/2}\|z\|_2$ 给出正实轴的归一化。前一节中平移控制和边界模差的强收敛给出 $A_\epsilon(P)\to\mathcal E(P)$。反过来，取达到有限下极限的 $\epsilon$ 子列。对应的实控制能量有共同上界，由此取弱极限。右半平面逐点的 Laplace 求值保持弱收敛，且 $P_\epsilon(s)\to P(s)$，故极限实控制产生乘积 $P$。对这对控制应用必要性，即得完整极限与其值。固定输出时最低能量可取到，由此得到预算条件。对精确延迟 $P(s)=e^{-\sigma s}$，模长积分为零，对数导数给出的能量恰为 $\sigma$。

## 预算严格下降与下确界不取到 {#ou-zeta-strict-budget-descent}

沿用[半阶积分坐标](#ou-zeta-boundary-control)，写 $f_\pm=1+z_\pm$ 和 $w(v)=e^{-v/2}$。令 $J(R)$ 为全高度范数 $\int_0^\infty w(v)|R(v)|\,dv$ 或固定高度范数 $\mathcal V_T(w|R|)$，并在实输出的全部控制对上定义 $m(B)=\min_{B(z)\le B} J(R_z)$。两种范数在实空间 $L^1(w\,dv)$ 上都是凸且 Lipschitz 的。固定高度范数的积分乘子非负且至多为二。输出延迟 $s\ge0$ 后，两种范数均乘以 $e^{-s/2}$。固定高度情形中，积分代换同时平移两个可自由选择的相位。

**手工推导。** 对任一范数，$e^{B/2}m(B)$ 在 $B\ge0$ 上严格下降。每个有限预算都有极小化者。在固定高度与全高度问题中，任何趋向不限预算最优系数的极小化序列，其能量均趋于无穷。

假设某对实极小化控制的 $f_+$ 与 $f_-$ 同时在 $(0,s)$ 上为零，其中 $s>0$。固定一个端点，只改变另一个端点 $z_i$。设 $b_i=\|z_i\|_2^2\ge s>0$，并以 $n_i(b)$ 表示固定另一端点时、在变量实控制的平方范数至多为 $b$ 的条件下，输出范数的下确界。它有限且单调不增。对两个控制作凸组合，输出按同样的权重作仿射组合，而范数与平方能量均为凸函数，因此 $n_i$ 是凸函数。原控制对满足 $n_i(b_i)=J(R_z)>0$，因为任何改进都仍在原总预算内。

在 $b_i>0$ 处取支撑斜率 $-\lambda_i$，则 $n_i(b)\ge n_i(b_i)-\lambda_i(b-b_i)$。此式对 $b>0$ 成立，由单调性从右侧取极限，也对 $b=0$ 成立。仅将变量端点延迟 $h>0$，会增加能量 $h$，并使范数乘以 $e^{-h/2}$。代入支撑不等式得 $\lambda_i\ge (1-e^{-h/2})J(R_z)/h$，于是 $\lambda_i\ge J(R_z)/2>0$。同一支撑不等式表明，固定另一端点时，$z_i$ 使输出范数与 $\lambda_i\|z_i\|_2^2$ 之和在全空间上取到最小。

设另一端点的指标为 $j$，对 $y>0$ 定义 $F_j(y)=\int_0^y f_j(t)\,dt$，在 $y\le0$ 上令其为零。以实函数 $h\in L^2$ 改变 $z_i$ 时，输出的增量为
$$
 (A_jh)(v)=\int_0^v h(x)F_j(v-x)\,dx.
$$
因为 $w\in L^2$，且对 $y>0$ 有 $|F_j(y)|\le y+\sqrt y\|z_j\|_2$，所以 $\|A_jh\|_{L^1(w\,dv)}\le\|wh\|_1\|wF_j\|_1$，从而 $A_j$ 是到 $L^1(w\,dv)$ 的有界算子。范数在 $R_z$ 处的方向导数是方向的连续次线性函数，其绝对值由该方向的加权 $L^1$ 范数控制。由最优性，它支配线性泛函 $A_jh\mapsto-2\lambda_i\langle z_i,h\rangle$。若 $A_jh=0$，对 $h$ 和 $-h$ 应用同一不等式，便知该泛函在核上为零，故定义良好。Hahn–Banach 定理将它延拓到整个输出空间，再由 $L^1$ 对偶性用 $\sigma_i\in L^\infty(w\,dv)$ 表示它。同一个加权界保证可用 Fubini 定理，得到
$$
 f_i(x)=1-\frac1{2\lambda_i}\int_0^\infty w(v)\sigma_i(v)F_j(v-x)\,dv .
\tag{1}
$$

式 (1) 给出两个端点在 $[0,\infty)$ 上的有界连续代表元，因为 $F_j$ 连续，且 $|F_j(v-x)|$ 对每个 $x\ge0$ 均由 $v+\sqrt v\|z_j\|_2$ 控制。代表元在 $[0,s)$ 上为零，故可连续地向负半轴作零延拓。其原函数 $F_j$ 因而在整条实线上连续可微。对式 (1) 在积分号下求导，得到有界连续的一阶导数。每次提高阶数时，零区间保证已获得的各阶导数可光滑地跨过零点延拓。由上一阶导数的有界性可继续用支配收敛求导，并由 $\int_0^\infty w(v)\,dv=2$ 得
$$
 \|f_i^{(k)}\|_\infty\le\frac{\|\sigma_i\|_\infty}{\lambda_i}\|f_j^{(k-1)}\|_\infty
 \qquad (k\ge1).
$$
令 $M=\max_i\|f_i\|_\infty$ 和 $C=\max_i\|\sigma_i\|_\infty/\lambda_i$，则 $k$ 阶导数的范数至多为 $MC^k$。所有导数在零点消失。Taylor 定理给出 $|f_i(x)|\le M(Cx)^k/k!$，对所有 $x\ge0$ 和 $k\ge1$ 成立。令 $k\to\infty$ 得 $f_i\equiv0$，这与 $f_i-1\in L^2(0,\infty)$ 矛盾。

现取 $0\le B_1<B_2$。在 $B_1$ 处取一对实极小化控制。它用满预算，否则可用剩余能量增加正延迟，严格降低范数。将每个端点延迟 $(B_2-B_1)/2$，便得到能量为 $B_2$、范数为 $e^{-(B_2-B_1)/2}m(B_1)$ 的控制对。若此值等于 $m(B_2)$，该对实极小化控制的两个端点将同时拥有正延迟，与上述结论矛盾。因此归一化范数严格下降。由有限预算的定义和饱和性，其极限就是不限预算的下确界。若某对控制的能量为 $b=B(z)\le B$，其归一化范数满足 $e^{b/2}J(R_z)\ge e^{b/2}m(b)\ge e^{B/2}m(B)$，严格高于该极限。因此每个极小化序列的能量最终超过任一有限预算。

**实际带宽的推论。** 对任一误差模型，设 $r_n\downarrow0$，取矩不超过 $r_n$ 的核。若其算术范数除以 $S(r_n)$ 后趋于固定高度或全高度问题的不限预算最优系数，则实际带宽 $A_n$ 满足 $A_n-c/r_n\to\infty$。否则可取偏移有界的子列，再由[有界偏移刻画](#ou-zeta-finite-cutoff-profiles)取子列，使偏移趋于有限的 $\delta$，并得到能量 $B(z)\le\delta$ 的实输出 $R_z$。固定高度的归一化代价极限是 $e^{\delta/2}J(R_z)/(\pi c^2)$，[全高度目标](#ou-zeta-all-height-precision)则将前因子换作 $2/(\pi c^2)$。两种情形都有 $e^{\delta/2}J(R_z)\ge e^{\delta/2}m(\delta)>\lim_{B\to\infty}e^{B/2}m(B)$，与取核的条件矛盾。

## 精确的非负 Laplace 极值 {#ou-zeta-nonnegative-laplace}

对实非负 $P(y)=b\sqrt{y_+}+h(y)$ 且 $h\in\mathcal X$，置 $L(P)=\int_0^\infty e^{-y/2}P(y)\,dy$、$L_0=b\sqrt{2\pi}=\sqrt{8c}$、$L_*=L_0/2$。给定 $L>0$ 的精确能量极小值为
$$
 \min_{P\ge0,\ L(P)=L} E(h)=
 \begin{cases}
 c(1+2\log(L_*/L)),&0<L\le L_*,\\
 (L-L_0)^2/2,&L\ge L_*.
 \end{cases}
$$
每个固定 $L$ 的极小化者唯一。特别地，$e^{E(h)/(2c)}L(P)$ 的极小值为 $\sqrt{2ec}$，等号恰由以下核形的非负延迟给出
$$
 P_*(y)=b\sqrt y\left[1-\int_0^1 e^{-y(1-v^2)/2}\,dv\right]\quad(y>0),
 \qquad P_*(y)=0\quad(y\le0).
$$

证明使用半积分坐标 $P=\sqrt c\,\mathcal I(1+z)$，其中 $z$ 为实函数。记正半轴上的 $\psi(y)=e^{-y/2}$。半积分核在 $1/2$ 处的 Laplace 变换是 $\sqrt2$，故
$$
 L(P)=L_0+\sqrt{2c}\int_0^\infty \psi(y)z(y)\,dy,\qquad
 E(h)=c\|z\|_2^2.
$$
因为 $\psi$ 的范数为一，Cauchy–Schwarz 保证绝对 Fubini。并且 $L(P)>0$，因为 $P=0$ 将推出 $z=-1$ 处处成立。对 $L\ge L_*$，由 Cauchy–Schwarz 得所述能量下界，仅当 $z=[(L-L_0)/\sqrt{2c}]\psi$ 时取等。其系数至少为 $-1$，故 $1+z\ge0$ 且 $P\ge0$。在 $L=L_*$ 得 $z_*=-\psi$。对 $1-\psi$ 取半积分并换元 $t=y(1-v^2)$，得到所述 $P_*$，能量为 $c$，Laplace 值为 $L_*$。

对 $0<L<L_*$，令 $s=2\log(L_*/L)>0$，在 $(0,s)$ 上置 $z_s=-1$，在 $y>s$ 时置 $z_s(y)=-e^{-(y-s)/2}$。它给出 $P_s=P_*(\cdot-s)$、所需 Laplace 值及能量 $c(1+s)$。对于同一 $L$ 的任意竞争实控制 $z$，有 $\langle\psi,z-z_s\rangle=0$，故
$$
 \langle z_s,z-z_s\rangle
 =\int_0^s \bigl(e^{(s-y)/2}-1\bigr)(1+z(y))\,dy\ge0.
$$
此不等式使用完整正性约束 $P\ge0$，该约束未必推出 $1+z\ge0$。为证之，记 $\mathcal I_{s-}$ 为 $(0,s)$ 上的右侧半积分，即 $(\mathcal I_{s-}f)(y)=\pi^{-1/2}\int_y^s f(t)/\sqrt{t-y}\,dt$。权重 $w(y)=e^{(s-y)/2}-1$ 满足 $w=\mathcal I_{s-}\eta$，其中 $\eta=\mathcal I_{s-}(-w')\ge0$，由 Beta 积分及 $w(s)=0$ 即得。由 Fubini，最后的积分等于 $\int_0^s \eta(y)(\mathcal I(1+z))(y)\,dy\ge0$。所有这些配对均在有界区间上，核可积、控制局部平方可积且 $\eta$ 有界。展开平方范数得 $E(h)\ge E(h_s)+c\|z-z_s\|_2^2$。特别地 $E(h)\ge E(h_s)$，仅在 $z=z_s$ 时取等。这证明了两个分支。在第一分支 $0<L\le L_*$ 上，指数 Laplace 目标值为常数。对 $L\ge L_*$，其对数为 $(L-L_0)^2/(4c)+\log L$，导数为 $(L-L_*)^2/(2cL)$，当 $L>L_*$ 时严格为正。由此得到全部等号情形。

对两个非负核形，Tonelli 给出 $\int_0^\infty e^{-v/2}Q_h(v)\,dv=L(P_+)L(P_-)$，因此
$$
 \min_{P_\pm\ge0}e^{(E(h_-)+E(h_+))/(2c)}\int_0^\infty e^{-v/2}Q_h(v)\,dv=2ec,
$$
等号恰由 $P_*$ 的两个独立延迟给出。因此由相位平均，非负核形系数的下界为 $16e/(\pi^3c^2)$。控制坐标还给出对完整固定高度系数的更精确上界。取 $z_\pm=-e^{-y/2}$，记标准值 $R_0(v)=v^2/2$，则 $R_z=R_0*k$，其中对 $v\ge0$ 有 $k(v)=v e^{-v/2}/4$（否则为零），因为 $1-e^{-y/2}$ 是正半轴常数函数与 $(1/2)e^{-y/2}$ 的卷积。因此 $e^{-v/2}R_z=(e^{-v/2}R_0)*(e^{-v/2}k)$。对非负可积 $a,k$，自由相位平移恒等式及对平移平均给出 $\mathcal V_T(a*k)\le\|k\|_1\mathcal V_T(a)$。此处 $\|e^{-v/2}k\|_1=1/4$ 且 $B=2$，故
$$
 \mathcal C_T^{\rm finite}\le\frac e4 C_T^{\rm can}
 =\frac{2eH_T}{\pi c^2}.
$$
两个非负核形由最小偏移 $\delta=2$ 的对称恢复构造实现。其修正 $h_*=P_*-b\sqrt{y_+}$ 介于 $-b\sqrt{y_+}$ 与零之间。将 $-h_*/b$ 乘以紧截断窗及严格障碍因子 $1-1/j$，给出前节的非负因子见证，且在能量中收敛。对于恢复所得的精确矩 Schwartz 核族，一致边界多项式包络与不含正弦因子的素数定理给出素数振幅除以 $S(r)$ 后趋于 $e\,c^{-3}\int e^{-v/2}Q_h(v)dv=2e/c^2$。每个实际正弦差至多为二，高阶素数幂对于全部端点一致贡献 $O(\log A)$，故
$$
 \limsup_{r\downarrow0}\frac{\sup_{T\ge1}I_T^m(r)}{S(r)}
 \le \frac{4e}{\pi c^2}
 =\frac e4\,\frac{16}{\pi c^2}.
$$
Laplace 极小值导出的下界适用于非负核形子类。该子类的固定高度最优值是否等于完整复数最优值仍是开放问题。

## 同一个核用于所有高度 {#ou-zeta-all-height-precision}

令
$$
 J^m(r)=\inf_{\substack{K\ {\rm admissible}\\ m(K)\le r}}\sup_{T\ge1}M_T^m(K),
 \qquad C_{\rm all}=\frac2{\pi c^2}
 \inf_{\substack{z_\pm\in L^2(0,\infty)\\R_z\ {\rm real}}}
 e^{B/2}\int_0^\infty e^{-v/2}|R_z(v)|\,dv.
$$
两种误差模型均有 $\lim_{r\downarrow0}J^m(r)/S(r)=C_{\rm all}$。若在 $C_{\rm all}$ 的定义中要求两个核形 $P_\pm$ 均非负，其值恰为 $4e/(\pi c^2)$，并且能够取到。完整的实输出复数类给出严格更小的值。此处同一个核用于所有高度。

**算术截断约化。** 对固定可用核，置 $P(K)=\sum_p p^{-1/2}|F(\log p)|$、$H(K)=\sum_{p,k\ge2}p^{-k/2}|F(k\log p)|/k$。二者均为有限和，且
$$
 \frac2\pi P(K)\le \sup_T M_T^{\rm ind}(K)
 \le \frac2\pi P(K)+\frac2\pi H(K),\qquad
 \sup_T M_T^{\rm sh}(K)\ge \frac2\pi P(K)-\frac2\pi H(K).
$$
由唯一分解，进入 $P(K)$ 的有限多个素数的对数之间没有非平凡整数关系。对应连续环面流稠密，由紧性可知它相对稠密地返回任意开盒。随 $T\to\infty$，两个可用端点区间的长度均趋于无穷，故可使全部有限素数对应的两个端点相位同时逼近预定的正弦极值 $+1,-1$，得到纯素数下界。共享误差模型中，由反向三角不等式扣除高次幂振幅。两模型的上界均由逐点估计 $|\sin a-\sin b|\le2$ 得到。

对于满足 $\sup_T M_T^m(K)\le C_0S(r)$ 的任意尖锐阶竞争核，只需在一个固定高度使用上文的第一谐波估计，再取 $a=c/r-1$ 使用高次幂估计，即得 $H(K)=O(\log(1/r))$，且此界与原带宽无关。因此两模型的全高度范数与 $2P(K)/\pi$ 的差均为 $o(S(r))$。已有全高度一致的光滑构造保证 $J^m$ 的近极小化者满足尖锐阶界。

取 $A=c/r$、$a=A+R$、$\omega=e^{-R/6}$，应用上述正性保持的截断约化。尾部估计和正性修复保持不变，得到矩至多为 $r$、实际带宽至多为 $A+R+C\omega+o(1)$ 的概率密度。比较代价时，使用同一有限频带并将正弦差替为一。卷积与伸缩改变纯素数积分权重（含 Jacobian）的倍率至多为 $e^{C\omega}(1+o(1))$。正性修复项支撑在低频，低频素数贡献 $o(S(r))$，而有限频带上的素数定理插值误差为 $o_R(S(r))$。因此 $P(K')\le e^{C\omega}P(K)+o_R(S(r))$。最后的 Schwartz 逼近仅改变有限多个 Fourier 系数，可使代价再增加 $o(S(r))$。约化后的带宽使其高次幂和为 $O(\log A)$，故全高度代价满足同样的倍率界。该比较只用非振荡权重，对于原端点范围一致成立。

在固定截断偏移 $\delta$ 下，有界偏移核形定理的全局多项式包络与非振荡素数定理给出，纯素数振幅除以 $S(r)$ 后趋于 $e^{\delta/2}c^{-3}\int e^{-v/2}|Q_h(v)|\,dv$。这里 $Q_h=cR_z$。根据前述比较，两模型的全高度范数在归一化后趋于该值的 $2/\pi$ 倍。能量约束给出 $B\le\delta$，故每个这样的子序列极限至少为 $C_{\rm all}$。对不限带宽的近极小化序列应用截断约化，先固定 $R$ 令 $r\to0$，再令 $R\to\infty$，即得下极限。对上极限，取任意实输出控制对，在 $\delta=B$ 处对全部充分小的 $r$ 进行核形恢复，再取下确界。这证明了两模型的精确全高度系数。

**非负核形与有符号核形。** 若 $P_\pm\ge0$，上文的精确 Laplace 定理给出 $\inf e^{B/2}\int e^{-v/2}Q_h(v)\,dv=2ec$。除以 $c$ 并乘以 $2/(\pi c^2)$，即得受限最优值。取等者是两个可分别延迟的 $P_*$。

### 全高度目标的预算转折 {#ou-zeta-all-height-budget-transition}

对实输出的复控制定义 $m_\infty(B)=\min_{B(z)\le B}\int_0^\infty e^{-v/2}|R_z(v)|\,dv$，其中 $B(z)$ 为两端总无量纲能量。前面的有限预算紧性论证同样适用于此加权 $L^1$ 范数。

当 $0\le B\le2$ 时，
$$
 m_\infty(B)=8(1-\sqrt{B/8})^2,
 \qquad z_+(t)=z_-(t)=-\sqrt{B/2}\,e^{-t/2}
$$
给出唯一极小控制对。当 $h\downarrow0$ 时，
$$
 m_\infty(2+h)=2-h+\frac{16\sqrt6}{5}h^{5/2}+o(h^{5/2}).
$$
在预算 $B=2+2d^2$ 下，每个极小对的输出 $d^{-4}R_z(du)$ 都在 $u\ge0$ 上局部一致趋向 $u^4/96-u^2/2$。

记 $\psi(t)=e^{-t/2}$、$a_\pm=\|z_\pm\|_2$、$\ell_\pm=\int z_\pm\psi$、$\beta=a_+^2+a_-^2$、$p=a_++a_-$。由绝对可积性与 Fubini 定理，有符号积分满足
$$
 L(z)=\int_0^\infty e^{-v/2}R_z(v)\,dv
 =8(1+\ell_+/2)\overline{(1+\ell_-/2)} .
$$
在所讨论的预算下 $a_\pm\le\sqrt B<2$。共轭前的两个因子实部均为正，故共轭后的实乘积为正。用 $|1+\ell_\pm/2|\ge1+\operatorname{Re}\ell_\pm/2\ge1-a_\pm/2$ 得
$$
 L(z)\ge8(1-a_+/2)(1-a_-/2)=4-\beta+(p-2)^2 .
$$
若 $B\le2$，则 $p\le\sqrt{2B}\le2$，故 $L(z)\ge4-B+(2-\sqrt{2B})^2=8(1-\sqrt{B/8})^2$。取等要求 $\beta=B$、$a_+=a_-$ 且 $z_\pm=-a_\pm\psi$。这对控制满足 $1+z_\pm\ge0$，其输出非负，故达到绝对值范数下界。

当 $B=2+2d^2$ 时，取 $z_\pm=-(1\pm d)\psi$。此时 $L(z)=4-B$ 且 $R_z=R_*-d^2U$，其中 $R_*$ 与 $U$ 分别是 $(1-\psi(x))(1-\psi(t))$ 和 $\psi(x)\psi(t)$ 的三角域积分。对 $v\le1$，由 $1-\psi(t)\ge t/4$ 有 $R_*(v)\ge v^4/384$，且 $U(v)\le v^2/2$。对 $v\ge1$ 有 $R_*(v)\ge1/384$、$U(v)\le4$。因此 $d$ 充分小时负部支撑于 $[0,14d]$。在每个紧 $u$ 区间上，
$$
 d^{-4}\bigl(R_*(du)-d^2U(du)\bigr)\longrightarrow
 q(u)=u^4/96-u^2/2 .
$$
这由三角域积分中代换 $x=dx'$、$t=dt'$ 并展开 $\psi$ 得到。因为 $\int e^{-v/2}|R_z|=L(z)+2\int e^{-v/2}(-R_z)_+$，该控制给出 $m_\infty(B)\le4-B+2d^5\int_0^\infty(-q)_++o(d^5)$。

对任一极小对，同一估计给出 $B-\beta=O(d^5)$、$(p-2)^2=O(d^5)$ 以及 $L(z)-8(1-a_+/2)(1-a_-/2)=O(d^5)$，因为这些都是超出 $4-B$ 的非负项。两个下界因子一致远离零，因此乘积差控制 $\operatorname{Re}\ell_\pm+a_\pm=O(d^5)$，从而 $\|z_\pm+a_\pm\psi\|_2^2=2a_\pm(\operatorname{Re}\ell_\pm+a_\pm)=O(d^5)$。又有 $(a_+-a_-)^2=2\beta-p^2=4d^2+O(d^{5/2})$。必要时交换两控制，得到 $a_\pm=1\pm d+o(d)$。交换只将输出取共轭，故实输出不变。在尺度 $x\mapsto dx$ 上，因相对指数近似的误差在每个紧区间的 $L^2$ 范数为 $O(d^{-3/2}d^{5/2})$，两个因子 $d^{-1}(1+z_\pm(dx))$ 在局部 $L^2$ 中趋向 $x/2\mp1$。在三角域上用 Cauchy–Schwarz 不等式，得到所述局部一致极限。

使用 $L(z)\ge4-B$，仅在缩放后的区间 $[0,\sqrt{48}]$ 积分输出负部，即得匹配的 $d^5$ 阶下界。由 $2\int_0^{\sqrt{48}}(-q(u))\,du=128\sqrt3/5$，代入 $d=\sqrt{h/2}$ 即得展开。因此 $e^{(2+h)/2}m_\infty(2+h)=2e-eh^2/4+O(h^{5/2})$。全高度定理的恢复构造给出 $C_{\rm all}<4e/(\pi c^2)$。

### 指数尾部与有限网格近似 {#ou-zeta-all-height-exponential-tails}

**手工推导。** 设 $J(R)=\int_0^\infty e^{-v/2}|R(v)|\,dv$。固定 $B>0$，令 $L=6B$。$m_\infty(B)$ 的每一对实极小化控制都有连续代表元，并在 $x\ge L$ 上满足 $z_i(x)=a_i e^{-x/2}$。在同一能量约束下，将两个控制限制为在 $[0,L)$ 的 $N$ 个等长格上常值、在 $[L,\infty)$ 上为指数函数，记所得最小值为 $m_{\infty,N}(B)$。令 $p_B=e^{-L/2}(L^2+4L+8)/6$ 和 $M_B^+=2(1+(4+\sqrt{2\pi B})/p_B)/p_B$，则

$$
0\le m_{\infty,N}(B)-m_\infty(B)\le4(2+\sqrt B)M_B^+(L/N)^2.
$$

若端点 $i$ 的能量为正，[预算严格下降](#ou-zeta-strict-budget-descent)中的逐端点最优性论证给出乘子 $\lambda_i\ge J(R_z)/2$。令 $F_j(y)=\int_0^y(1+z_j(t))\,dt$，并在 $y\le0$ 时置零。最优性恒等式给出

$$
z_i(x)=-(2\lambda_i)^{-1}\int_0^\infty e^{-v/2}\sigma_i(v)F_j(v-x)\,dv.
$$

代表函数 $\sigma_i$ 所定义的泛函受 $J$ 在 $R_z$ 处的右方向导数支配。用每个方向及其负方向检验，得到 $\|\sigma_i\|_\infty\le1$。用 $R_z$ 及 $-R_z$ 检验，得到 $\int e^{-v/2}\sigma_i R_z=J(R_z)$，故在 $R_z>0$ 处几乎处处有 $\sigma_i=1$。三角域估计给出 $v\ge L$ 时 $R_z(v)\ge v^2/12$，积分给出 $J(R_z)\ge p_B$。对 $x\ge L$，恒等式中只有 $v>x$ 的部分有贡献，此处 $\sigma_i=1$。代入 $u=v-x$ 即得指数尾部。零能量端点的控制恒为零。

由同一恒等式和 $|F_j(y)|\le y+\sqrt{By}$ 得 $\|1+z_i\|_\infty\le1+(4+\sqrt{2\pi B})/p_B$。因此 $F_j$ 在实线上是 Lipschitz 函数，$z_i$ 的 Lipschitz 常数由 $M_B^+$ 控制。将两端点在每个格内替换为均值并保留尾部，能量不增。每个差函数 $h$ 的原函数 $H$ 在格端和 $L$ 之后为零，且 $\|H\|_\infty\le M_B^+(L/N)^2$。固定另一端点，分部积分将输出差写成 $\int_0^v H(x)(1+z_j(v-x))\,dx$。由 Fubini 定理和 Cauchy–Schwarz 不等式，其加权范数至多为 $2(2+\sqrt B)\|H\|_\infty$。依次替换两端点，并对已取均值的控制使用同一能量界，得到上式。有限维约束集紧，故最小值存在。

对每个可行控制对，目标等于有符号 Laplace 乘积 $2\prod_i\int_0^\infty e^{-x/2}(1+z_i(x))\,dx$ 加上 $2\int_0^L e^{-v/2}(-R_z(v))_+\,dv$。在 $[0,L]$ 上，阶梯核形是平移的阶跃函数之和，故 $R_z$ 是若干 $(v-kL/N)_+^2/2$ 项的线性组合，在该区间连续且分段为至多二次的多项式。

### 全高度系数的有效包围 {#ou-zeta-all-height-effective}

写 $G=\pi c^2 C_{\rm all}/2$、$c=c_*$ 和 $g(B)=e^{B/2}m_\infty(B)$。于是 $G=\inf_{B\ge0}g(B)$ 且 $0<G\le2e<6$、$1\le c<3$。记 $S(r)=r^3e^{c/(2r)}$。

**手工推导。** 令 $C=480$。对每个 $R\ge1$，记 $\omega=e^{-R/6}$。若 $B\ge R+C\omega$，则

$$
G\le g(B)\le e^{C\omega}G.
$$

取 $r\downarrow0$ 时独立误差的全高度近极小化序列。由全高度系数定理及素数幂比较，$P(K)/S(r)\to G/c^2$，其中 $P(K)=\sum_p p^{-1/2}|F(\log p)|$。因此最终 $P(K)\le6S(r)/c^2$。令 $A=c/r$、$a=A+R$、$D=\int_{|u|>a}|F(u)|du$。对 $[a,\infty)$ 上的 $|F|$ 使用 Fourier 尾部证明的 Stieltjes 素数定理估计。由矩界 $|F'|\le r$ 与 $u e^{-u/2}\le a e^{-a/2}$，当 $u\ge a\ge3$ 时有 $D\le2ae^{-a/2}P(K)+O(e^{-\kappa\sqrt a})$。先固定 $R$ 后除以 $r^2e^{-R/2}$，得上极限至多为 $12/c\le12$，所以最终 $D\le16r^2\omega^3$。

令平滑带宽 $s=36\omega$，取 $w(x)=\operatorname{sinc}^4(x/4)$，约定 $\operatorname{sinc}0=1$。其 Fourier 概率密度 $\phi$ 是 $[-1/4,1/4]$ 上四个均匀密度的卷积。故 $0\le w\le1$、$1-w(x)\le|x|$，且在 $0\le j\le4$ 时对其中 $j$ 个卷积因子求导得到 $\|\phi^{(j)}\|_{\rm TV}\le4^j$。将区间 $[-a-3s/2,a+3s/2]$ 的示性函数与 $[-s/8,s/8]$ 上四个均匀概率密度卷积，得到截断 $\chi$。它在 $[-a-s,a+s]$ 上等于一，支撑于 $[-a-2s,a+2s]$，满足 $0\le\chi\le1$ 及 $\|\chi^{(j)}\|_\infty\le(8/s)^j$。

设 $G_0=F*\phi_s$，其中 $\phi_s(u)=s^{-1}\phi(u/s)$。令 $E$ 为 $(1-\chi)G_0$ 按逆变换因子 $1/(2\pi)$ 所得的函数。$1-\chi$ 消去 $F$ 在 $[-a,a]$ 上部分的卷积。对余项用 Young 不等式和乘积法则，得到变换的 $L^1$ 范数至多为 $D$，第四弱导数的 $L^1$ 范数至多为 $12^4D/s^4$。令 $\eta=s/12=3\omega$。两项 Fourier 界给出 $|E(x)|\le D/[\pi(1+(\eta x)^4)]$，由此 $\int|x||E(x)|dx\le D/(2\eta^2)$。余项变换在零处为零，故 $\int E=0$。

取 $b(x)=\operatorname{sinc}^4x+\operatorname{sinc}^4(x-\pi/2)+\operatorname{sinc}^4(x+\pi/2)$。若 $|x|\ge\pi/4$，较小的平移后绝对值至多为 $|x|$，故正弦与平移的余弦项之和至少为 $1/(2|x|^4)$，平移后为零处由连续取值覆盖。若 $|x|\le\pi/4$，由正弦的凹性有 $\operatorname{sinc}^4x\ge64/\pi^4>1/2$。所以 $b(x)\ge1/[2(1+x^4)]$。积分 $\operatorname{sinc}^4x\le\min(1,|x|^{-4})$ 得每个未平移项的质量至多为 $8/3$、一阶绝对矩至多为 $2$。平移后用三角不等式得 $\int |x|b(x)dx\le6+8\pi/3<17$，且其变换支撑在 $[-4,4]$。

修复后的未归一化密度为

$$
Q(x)=K(x)w(sx)-E(x)+D b(\eta x).
$$

由 $\pi>2$ 可知 $Q\ge0$。其质量 $N_0\ge1-rs$，且因新增质量至多为 $8D/\eta$，有 $N_0\to1$。其未归一化矩至多为 $r+18D/\eta^2$。变换等于 $\chi G_0+D\widehat{b(\eta\cdot)}$，在 $r$ 充分小时支撑于 $[-a-2s,a+2s]$。归一化后以 $q=\max(1,m(Q/N_0)/r)$ 伸缩来恢复矩界。对 $rs\le1/2$，

$$
q-1\le2rs+36D/(r\eta^2)\le136r\omega.
$$

因 $2s=72\omega$ 且 $136c\le408$，在固定 $R$ 时带宽至多为 $A+R+C\omega+o(1)$。

附加变换的支撑在有界低频内。对归一化修复核，$\log p<A/2$ 的贡献为 $O(e^{A/4})=o(S(r))$。在其余素数上，用权 $W(u)=e^{u/2}/u$ 对有限频带作 Stieltjes 素数定理比较。原核和修复核的特征函数均有界于一且 Lipschitz 常数至多为 $r$。在 $[A/2-O_R(1), A+O_R(1)]$ 上，$W|F|$ 及其 Lipschitz 界均为 $O_R(e^{A/2})$。由此该频带各子区间的比较误差均为 $o_R(S(r))$，含端点。弃去 $\chi\le1$ 后，对卷积中 $|t|\le s$ 的平移取平均。代入 $u=q(v+t)$ 后原特征函数 $|F(v)|$ 仍在同类频带上，$|u-v|\le444\omega+o(1)$，且相应的 Jacobian 权比 $qW(u)/W(v)=(v/(v+t))e^{(u-v)/2}\le e^{C\omega}(1+o(1))$。再次对无振荡权插值，原积分至多为 $P(K)+o_R(S(r))$，因为素数项非负。故修复后的素数振幅满足 $P(K')\le e^{C\omega}P(K)+o_R(S(r))$。在每个固定 $r$ 下，可用原约化引理中趋于一的正带限 Schwartz 窗相乘，再归一化和伸缩恢复矩。由支配收敛、特征函数连续性及固定加宽带内只有有限多个素数，可使带宽与 $P$ 的改变量分别为 $o(1)$ 和 $o(S(r))$。

对这些修复核的子列应用[有界偏移刻画](#ou-zeta-finite-cutoff-profiles)，得极限偏移 $\delta\le R+C\omega$ 与能量至多为 $\delta$ 的输出 $R_z$，素数振幅的归一化极限为 $e^{\delta/2}J(R_z)/c^2$。因此当 $B\ge R+C\omega$ 时，$g(B)\le g(\delta)\le e^{\delta/2}J(R_z)\le e^{C\omega}G$。这里精确延迟保证 $g$ 单调不增，其极限为 $G$。

**有限包围。** 对这样的 $B>0$，置 $L=6B$ 和 $\Delta=L/N$，沿用 $p_B,M_B^+$。每个格用 $L^2$ 归一化示性函数表示，尾部用单位范数的 $e^{-(x-L)/2}\mathbf1_{x\ge L}$ 表示。两端点的系数落在维数 $d=2N+2$、平方范数至多为 $B$ 的球内。设 $V=V(B,N,h)$ 是球内 $h\mathbb Z^d$ 各点目标值的最小值，其中 $h>0$。置

$$
\mathcal E=4(2+\sqrt B)\big(M_B^+\Delta^2+h\sqrt{2N+2}\big).
$$

则

$$
e^{-C\omega}e^{B/2}(V-\mathcal E)\le G\le e^{B/2}V.
$$

网格投影给出 $m_{\infty,N}(B)-m_\infty(B)\le4(2+\sqrt B)M_B^+\Delta^2$。对球内两对实控制，分次替换端点。由三角域中的绝对 Fubini、$\|e^{-x/2}\|_2=1$ 及 $\int e^{-x/2}|1+z_j(x)|dx\le2+\sqrt B$，每次输出差的加权 $L^1$ 范数至多为 $2(2+\sqrt B)\|\Delta z_i\|_2$。目标值之差因而至多为两对系数欧氏距离的 $4(2+\sqrt B)$ 倍。将有限维极小化者每个坐标朝零舍入到 $h$ 的整数倍，总能量不增，距离至多 $h\sqrt d$。因此 $m_\infty(B)\in[V-\mathcal E,V]$，再使用预算界即得包围。

给定有理数精度 $\varepsilon>0$，可选整数 $R$ 使 $C\omega<1$ 且 $6(e^{C\omega}-1)<\varepsilon/4$。取 $B=R+1$，再选 $N$ 和有理数 $h$ 使 $e^{B/2}\mathcal E<\varepsilon/4$。这些选择只使用显式常数。有限维目标由有符号 Laplace 乘积和有限个带指数权的分段二次式的负部积分给出。也可由多项式给出的 Lipschitz 界对 $[0,L]$ 作有误差证书的求积。因而逐点枚举可将 $V$ 包围至任意精度。若 $V_-\le V\le V_+$ 且 $e^{B/2}(V_+-V_-)<\varepsilon/4$，将它们代入上下界，向外舍入前的宽度至多为 $6(e^{C\omega}-1)+e^{B/2}\mathcal E+e^{B/2}(V_+-V_-)$。因此无量纲系数 $G$ 可计算。

### Cauchy 归一化的可计算性 {#ou-zeta-cauchy-computability}

在 $I=[-1/2,1/2]$ 上，$c_*$ 是所有支撑在 $I$ 上的单位 $L^2$ 函数的能量 $\int |\xi||\widehat u(\xi)|^2d\xi$ 的下确界，采用酉角频率 Fourier 变换。对整数 $M\ge1$，将 $|\xi|$ 截为 $\min(|\xi|,M)$，记所得下确界为 $c_M$。由 $(M-|\xi|)_+$ 的 Fourier 逆变换，有 $c_M=M-\lambda_{\max}(T_M)$，其中 $T_M$ 是 $I$ 上的正积分算子，核为

$$
k_M(x-y)=\frac{1-\cos(M(x-y))}{\pi(x-y)^2},\qquad k_M(0)=\frac{M^2}{2\pi}.
$$

直接估计 Fourier 积分的导数得 $k_M$ 的 Lipschitz 常数至多为 $M^3/(6\pi)$。在网格间距为 $h$ 的等距剖分上，用两个格中心处的核值替代格内核值。由于 $|I|=1$，所得算子与 $T_M$ 的算子范数差至多为 $hM^3/(6\pi)$。在归一化的格示性基下，其矩阵元素为 $hk_M(x_i-x_j)$。矩阵最大特征值可算至任意精度，例如在单位球的有理数网格上极大化二次型并用范数控制误差。因此 $c_M$ 可计算。

数列 $c_M$ 递增到 $c_*$。事实上，取单位近极小化者 $u_M$，其截断能量至多为 $c_M+1/M$。对 $M\ge K\ge1$，其 Fourier 质量在 $[-K,K]$ 外至多为 $(c_*+1)/K$。固定空间支撑以及此频率尾界由 Plancherel 定理给出 $L^2$ 平移的等度连续性。由 $L^2$ 紧性判据，存在强收敛子列，其极限为支撑在 $I$ 上的单位函数。先对任一固定截断能量取极限，再令截断趋于无穷，可知该极限的能量至多为 $\lim c_M$。因此 $c_M$ 给出收敛的下界。

取 $I$ 上的正弦基的非零有限线性组合，系数取自 $\mathbb Q+i\mathbb Q$，零延拓后的能量与平方范数之比给出上界。这些函数在支撑于 $I$ 的 $H^{1/2}$ 能量空间中稠密。先伸缩使支撑进入区间内部，再用磨光近似。所得紧支撑光滑函数可在 $H^1_0(I)$ 中用有限正弦和近似，系数再用 $\mathbb Q+i\mathbb Q$ 中的数近似。每个有限正弦和的 Fourier 能量在有限频带上可计算，频带 $[-K,K]$ 外的能量由 Plancherel 定理界为 $\|u'\|_2^2/K$。交替计算上下界直到间距达到给定精度。结合无量纲系数 $G$ 的有限包围以及 $c_*\ge1$，可知原系数 $C_{\rm all}=2G/(\pi c_*^2)$ 也可计算。

### 经验证的数值上下界 {#ou-zeta-all-height-numerical-bounds}

沿用 $G=\pi c^2 C_{\rm all}/2$。素数振幅下界与一个显式试探控制给出

$$
\frac{4\pi}{9}\le G<\frac{53931}{10000}.
$$

对下界，[附近素数截断的积分估计](#ou-zeta-prime-explicit-prefactor-lower)对所有矩至多为 $r$ 的可容许核一致给出 $\liminf P(K_r)/S(r)\ge24\kappa_*$。应用到全高度目标的极小化序列。由全高度的素数幂比较，$P(K_r)/S(r)\to G/c^2$。于是 $G\ge24c^2\kappa_*\ge4\pi/9$。

对上界，取实控制 $z_\pm(x)=-p_\pm(x)e^{-x/2}$。多项式 $p_\pm$ 的系数按升幂排列如下。

$$
10^{-5}\begin{pmatrix}
100175&84931&-20685&1915&-57\\
100149&71687&-25145&3212&-131
\end{pmatrix}.
$$

能量为 $B=22158001689/5000000000$。由于 $6B<27$，三角域估计给出 $v\ge27$ 时 $R_z(v)>0$。$x^i e^{-x/2}$ 与 $x^j e^{-x/2}$ 的卷积为 $e^{-v/2}v^{i+j+1}i!j!/(i+j+1)!$。再积分一次并计入两个线性项，即得 $R_z(v)=P(v)+e^{-v/2}Q(v)$，其中 $P,Q$ 为有理系数多项式。置 $W(v)=e^{-v/2}R_z(v)$，则试探代价为有符号 Laplace 乘积乘以 $e^{B/2}$，再加上 $2e^{B/2}\int_0^{27}(-W(v))_+\,dv$。

把区间分成长度为 $h=1/512$ 的小格 $[a,b]$，在每格对 $W''$ 的多项式因子作区间 Horner 求值，得到 $|W''|\le M$。线性插值的误差至多为 $M(v-a)(b-v)/2$。由负部的凸性，每格负部积分至多为端点梯形值加 $Mh^3/12$。复算程序用有理 Taylor 界包围各指数，并以 $10^{24}$ 为尺度向外舍入。所得试探代价至多为 $269654262960917162403479/50000000000000000000000<53931/10000$。[有理数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/5f2bfb31edffc44d50899b6349186879cfa5b9f5/experiments/prime-all-height-bound/verify.py)

代入 $2.3154<c<2.3156$ 和 $3.14159<\pi$，得 $0.16577<C_{\rm all}<0.64043$。

### 有限频率区间内的正素数振幅 {#ou-zeta-all-height-positive-tail}

令 $A=c/r$。取矩至多为 $r$ 的可容许核 $K_r$，并假设对任一误差模型 $m$，有 $\sup_{T\ge1}M_T^m(K_r)/S(r)\to C_{\rm all}$。对每个固定 $R\ge0$，存在有限的 $L>R$ 使
$$
\liminf_{r\downarrow0}\frac{1}{S(r)}\sum_{A+R\le\log p<A+L}p^{-1/2}|F_r(\log p)|>0.
$$
其中 $F_r=\widehat K_r$。具体取 $R=1/8$、$L=52$ 时，下界为 $4e^{1/16}/(c\,3840^3)$。

记 $D_r(a)=\int_{|u|>a}|F_r(u)|\,du$ 及 $H_r(a)=\sum_{\log p\ge a}(\log p)p^{-1}|F_r(\log p)|$。固定 $R$ 与 $\omega>0$，假设某子列满足 $D_r(A+R)\le16r^2\omega^3$。[显式正性修复](#ou-zeta-all-height-effective)以此为尾部上界，采用 $36\omega$ 和 $3\omega$ 的磨光宽度。一旦尾界成立，修复估计允许独立选择 $R,\omega$。修复后的核仍有矩至多 $r$，截断至多 $A+R+480\omega+o(1)$，素数振幅至多 $e^{480\omega}P(K_r)+o(S(r))$。全高度的素数幂比较给出 $c^2P(K_r)/S(r)\to G$。再取子列，使修复后的截断偏移收敛到 $\delta\in[0,R+480\omega]$。由有界偏移刻画，其归一化素数代价乘以 $c^2$ 收敛到 $e^{\delta/2}J(R_z)$，其中控制能量至多为 $\delta$。这一代价至少为 $g(\delta)\ge g(R+480\omega)$。

因此，若 $e^{-480\omega}g(R+480\omega)>G$，便有
$$
\liminf_{r\downarrow0}D_r(A+R)/r^2\ge16\omega^3.
$$
严格下降给出 $g(R)>G$，而 $g$ 右连续，故这样的 $\omega$ 存在。为验证右连续性，将预算 $B+h$ 的一组实极小化控制乘以 $\sqrt{B/(B+h)}$。控制对在 $L^2\oplus L^2$ 中的变化至多为 $\sqrt{B+h}-\sqrt B$，其输出范数的变化至多为该距离乘以 $4(2+\sqrt{B+h})$。由此得到最小值与 $g$ 的右连续性，包括 $B=0$。若 $R$ 有理，可用有限预算和不限预算的认证包围，遍历有理 $\omega$ 并提高精度，直到证实严格不等式。

对每个固定偏移 $L$，素数测度比较给出 $H_r(A+L)=D_r(A+L)/2+o(r^2)$。由于 $W(a)=e^{a/2}/a$ 在 $a>2$ 时递增，$H_r(A+L)\le P(K_r)/W(A+L)$，从而 $\limsup D_r(A+L)/r^2\le (2G/c)e^{-L/2}$。利用 $G<6$、$c\ge1$，选整数 $L>R$ 使 $12e^{-L/2}\le8\omega^3$。两截断之间的 Fourier 质量除以 $r^2$ 后，下极限至少为 $8\omega^3$。将两处素数测度比较相减，再用 $W(A+R)$ 作权重比的下界，可知上式区间内的归一化素数和的下极限至少为 $4\omega^3 e^{R/2}/c$。特别地，以 $\log p-A$ 为坐标的归一化素数振幅测度的任一模糊子列极限，其支撑向右无界。对任一阈值，取紧支撑在阈值上方、且在相应区间上等于一的非负连续函数作检验即可。

取 $R=1/8$、$\omega=1/3840$，则[精确预算曲线](#ou-zeta-all-height-budget-transition)给出 $e^{-480\omega}g(R+480\omega)=33/4-2\sqrt2>33/4-2(99/70)>5.3931>G$。取 $L=52$ 时，所需指数比较由 $e>27/10$ 与 $3\cdot3840^3<2(27/10)^{26}$ 得到。

这也加强了算术下界。[附近截断估计](#ou-zeta-prime-explicit-prefactor-lower)使用 $A-U$ 处的边界项和 $W'H_r$ 在 $[A-U,A]$ 上的积分，归一化并令 $U\to\infty$ 后得到 $24\kappa_*$。相邻区间 $[A,A+R]$ 的贡献至少为 $(W(A+R)-W(A))H_r(A+R)$，其归一化下极限至少为 $8\omega^3(e^{R/2}-1)/c$。代入上述 $R,\omega$、$c\ge1$ 和 $\kappa_*\ge\pi/(54c^2)$ 得
$$
G\ge24c^2\kappa_*+8c\omega^3(e^{R/2}-1)\ge\frac{4\pi}{9}+\frac{1}{2\cdot3840^3}.
$$

### 素数振幅测度的弱极限 {#ou-zeta-all-height-measure-limits}

沿用上述近最优假设，记
$$
\mu_r=\frac{c^2}{S(r)}\sum_p p^{-1/2}|F_r(\log p)|\,\delta_{\log p-A},
\qquad
d\nu_z(t)=e^{t/2}|R_z(B(z)-t)|\,dt.
$$
测度 $\mu_r$ 渐近紧。遍历所有近最优序列所得的弱极限，恰为控制对满足实输出且 $e^{B(z)/2}J(R_z)\to G$ 时，$\nu_z$ 的弱极限。任一这样的极限都有总质量 $G$，且支撑向右无界。弱收敛以 $\mathbb R$ 上有界连续函数作检验。

固定 $R\ge1$，置 $\omega=e^{-R/6}$，在 $a=A+R$ 处做[正性修复](#ou-zeta-all-height-effective)。记 $\mu'_r$ 为修复后仍以 $A$ 为中心的测度。对非负紧支撑 Lipschitz 函数 $f$，令 $f_d(t)=\sup_{|s-t|\le d}f(s)$。修复给出
$$
\int f\,d\mu'_r\le e^{480\omega}\int f_{445\omega}\,d\mu_r+o(1).
$$
在修复后的素数积分中插入 $f(u-A)$。其有界 Lipschitz 范数使有限频带上的 Stieltjes 误差仍为 $o(S(r))$。当 $r$ 足够小时，低频加性修正与该检验支撑不相交。对卷积使用三角不等式后作代换 $u=q(v+t)$，频率移动至多 $444\omega+o(1)$，故检验函数由 $f_{445\omega}(v-A)$ 控制。权重比和归一化因子至多为 $e^{480\omega}(1+o(1))$。扩张后的检验函数保有原 Lipschitz 常数上界，因此可反用 Stieltjes 估计。在每个固定 $r$，最后一步 Schwartz 近似在同一有限素数集上逐系数收敛。选择近似参数，使归一化权重之差的绝对值之和为 $o(1)$。

取一条使 $\mu_r$ 模糊收敛到 $\mu$ 的子列。对每个固定 $R$，再从修复后的核中取子列。有界偏移刻画给出截断偏移极限 $\delta_R\in[0,R+480\omega]$ 和控制能量 $B(z_R)\le\delta_R$。修复后的测度弱收敛到密度为 $e^{t/2}|R_{z_R}(\delta_R-t)|$ 的测度 $\eta_R$。Fourier 廓形的局部一致收敛和 Stieltjes 近似给出对紧支撑检验的收敛。多项式包络与指数权重相乘，而实际截断一半以下的素数贡献可忽略，故总质量也收敛。记 $\varepsilon_R=480\omega$ 及 $m_R=\eta_R(\mathbb R)=e^{\delta_R/2}J(R_{z_R})\ge G$。

在子列极限上仍成立上述检验比较。令紧支撑截断递增到一，得 $G\le m_R\le e^{\varepsilon_R}\mu(\mathbb R)$。由于 $\mu_r(\mathbb R)\to G$，亦有 $\mu(\mathbb R)\le G$。令 $R\to\infty$ 即得等号。若渐近紧性失效，可取一子列在递增的紧区间之外始终保有正质量。用紧支撑截断检验，这条子列的任一模糊极限都会有严格小于 $G$ 的质量，矛盾。这便得到渐近紧性。

对紧支撑 Lipschitz 检验 $0\le f\le1$，将 $1-f$ 乘以递增的紧支撑 Lipschitz 截断，再取单调极限，即可应用检验比较。于是
$$
G-e^{\varepsilon_R}\mu((1-f)_{445\omega})
\le\eta_R(f)\le e^{\varepsilon_R}\mu(f_{445\omega}).
$$
包络一致趋向原检验函数，且 $m_R\to G$，故 $\eta_R$ 弱收敛到 $\mu$。记 $s_R=\delta_R-B(z_R)$。以能量为中心的测度满足
$$
G\le\nu_{z_R}(\mathbb R)=e^{-s_R/2}m_R\le e^{\varepsilon_R-s_R/2}G.
$$
由 $G>0$ 得 $0\le s_R\le2\varepsilon_R\to0$。设平移 $\tau_s(t)=t+s$，则 $\eta_R=e^{s_R/2}(\tau_{s_R})_*\nu_{z_R}$。对绝对值和 Lipschitz 常数均至多为一的检验，两者的积分差至多为 $m_R(1-e^{-s_R/2}+s_R)$，趋于零。因此 $\nu_{z_R}$ 也弱收敛到 $\mu$，且总质量趋于 $G$。

反过来，每组固定控制 $z$ 都可在 $\delta=B(z)$ 作有界偏移恢复，矩恰为 $r$。由同一局部收敛与多项式包络，恢复所得测度弱收敛到 $\nu_z$，其归一化全高度代价趋于 $2\nu_z(\mathbb R)/(\pi c^2)$。对任一弱收敛且总质量趋于 $G$ 的廓形序列，可取递减的 $r_n\to0$，使每项恢复的代价误差及到相应廓形的有界 Lipschitz 距离均至多为 $1/n$。所得近最优序列以指定测度为弱极限。对于支撑向右无界的结论，在每个阈值上方取紧支撑连续检验，并令其在相应[有限区间](#ou-zeta-all-height-positive-tail)上等于一。

### 极限测度的连续密度 {#ou-zeta-all-height-limit-density}

上一结果中的每个弱极限都有连续密度 $u$。在每个紧区间 $[-T,T]$ 上，密度一致有界，且对 $0<h=|x-y|\le1/2$ 有 $|u(x)-u(y)|\le C_T h(1+\log(1/h))$。

沿用上一节的 $\eta_R,\omega,\varepsilon_R,m_R$，置 $d=445\omega$。对闭区间或闭半直线 $I$，记其闭 $d$ 邻域为 $I^d$。取 $f(t)=\max(0,1-\operatorname{dist}(t,I^d)/\alpha)$，其中 $\alpha>0$。包络 $(1-f)_d$ 在 $I$ 上为零。用递增的紧支撑截断对 $1-f$ 应用检验比较，再利用 $m_R\ge G$ 并令 $\alpha\downarrow0$，得到
$$
\mu(I)\le (1-e^{-\varepsilon_R})G+e^{-\varepsilon_R}\eta_R(I^d).
$$

置 $f_\pm=1+z_\pm$ 于正半直线，其余处取零。导数 $R_z'=f_+*\overline{f_-}$ 在 $v\ge0$ 的绝对值至多为 $(\sqrt v+\sqrt{B(z)})^2\le2(v+B(z))$，这是在 $[0,v]$ 上使用 Cauchy–Schwarz 的结果。因此 $U_R(t)=R_{z_R}(\delta_R-t)$ 在 $[-T-3,T+3]$ 上的 Lipschitz 常数为 $O_T(1+R)$，包括跨越零延拓边界时。其绝对值的积分至多为 $e^{(T+3)/2}m_R$。在较小区间 $[-T-2,T+2]$ 上对半径 $(1+R)^{-1/2}$ 的区间取平均，得到 $|U_R|=O_T(\sqrt{1+R})$。乘以 $e^{t/2}$ 后，$\eta_R$ 的密度 $u_R$ 有同阶上确界界和 $O_T(1+R)$ 的 Lipschitz 界。

记 $F_R(t)=\eta_R((-\infty,t])$ 及 $F(t)=\mu((-\infty,t])$。对在 $t$ 处的两条闭半直线应用比较，利用 $F(t)\ge G-\mu([t,\infty))$ 和 $F_R$ 的连续性，得到
$$
e^{-\varepsilon_R}\bigl(G-m_R+F_R(t-d)\bigr)
\le F(t)\le (1-e^{-\varepsilon_R})G+e^{-\varepsilon_R}F_R(t+d).
$$
结合 $G\le m_R\le e^{\varepsilon_R}G$，可得 $\|F-F_R\|_{\infty,[-T-1,T+1]}=O_T(\sqrt{1+R}e^{-R/6})$。

对相邻整数 $n,n+1$，以 $t\in[-T,T]$ 为中心，在半径 $b\le1$ 的区间上对 $u_n-u_{n+1}$ 取平均。用分布函数之差估计，平均值绝对值为 $O_T(\sqrt{1+n}e^{-n/6}/b)$，平均与中心值之差由 Lipschitz 界控制为 $O_T((1+n)b)$。取 $b=e^{-n/12}(1+n)^{-1/4}$，便有
$$
\|u_n-u_{n+1}\|_{\infty,[-T,T]}\le C_T(1+n)^{3/4}e^{-n/12}.
$$
求和得到局部一致收敛及连续极限 $u$，而 $\eta_n$ 弱收敛到 $\mu$ 将 $u$ 确认为其密度。从第 $n$ 项起的和为 $O_T((1+n)^{3/4}e^{-n/12})$。对距离 $h\le1/2$ 取 $n=\lceil24\log(1/h)\rceil$，将 $u_n$ 的 Lipschitz 界与两处一致近似误差相加，即得所述连续模。

对所有 $M\ge0$，有一致尾界
$$
\mu([M,\infty))\le C e^{-M/6},\qquad
\mu((-\infty,-M])\le C(1+M)^2 e^{-M/2}.
$$
对右尾，当 $M$ 足够大时取 $R=M-1$，使 $[M,\infty)^d$ 在 $\delta_R$ 上方。对左尾取 $R=3M$，此时 $\omega=e^{-M/2}$。三角域估计给出 $|R_{z_R}(\delta_R-t)|\le C(1+M+|t|)^2$，再乘 $e^{t/2}$ 积分至 $-M+d$ 即得左尾界。放大常数可覆盖有界的 $M$。因此 Laplace 变换在 $-1/2<\operatorname{Re}s<1/6$ 上解析。任何同矩正测度对 $\cosh(a t)$ 的非负 Taylor 截断项有相同积分，其中 $0<a<1/6$，因而也有相同的有限积分。两者的 Laplace 变换在零点处 Taylor 展开相同，从而在虚轴上相等。由 Fourier 唯一性，测度由其矩确定。

[极限素数振幅的有限矩](appendix-g-prime-moment-resolution.md)
