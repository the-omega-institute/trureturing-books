# 全局 RH 谱实现与观测

## 有限原生轨道在全时域的纯点谱约束

`ARGUED` 原始有符号门的作用为 $Q\mapsto lQ\bar r$，左右因子属于由 24 个 Hurwitz 单位构成的群。每个样本可独立选取初始四元数，此后各站均位于其有限双侧群轨道中。令 $Q(t)$ 为 $t\in\mathbb R$ 处的随机单位四元数。假设其有符号平稳 Gram 核具有纯点谱
$$
\mathbb E\langle Q(s),Q(t)\rangle
=\int e^{i(t-s)\gamma}\,d\mu(\gamma),\qquad
\mu=\sum_{\gamma\in\Sigma}m_\gamma\,\delta_\gamma,\quad
m_\gamma>0,\quad \sum_\gamma m_\gamma=1.
$$
这里 $\Sigma$ 可数且关于零对称，谱质量也对称。对完整 RH 核，按 `ActualKernelGlobalStrictPositivity.actual_cosine_hasSum` 合并相等的有符号零点虚部并除以 $M=K(0)$，得到相应的频率与权重。记 $\Lambda=\operatorname{span}_{\mathbb Z}\Sigma$。

### 对频率加性映射的必要条件

对任一在 $\Sigma$ 上非零的加性映射 $a:\Lambda\to\mathbb R$，上述有限轨道实现必满足
$$
\liminf_{u\downarrow0}\frac{1}{u}
\sum_{\gamma\in\Sigma}m_\gamma[1-\cos(u a(\gamma))]>0.
$$
特别地，
$$
\sum_{\gamma\in\Sigma}m_\gamma|a(\gamma)|=\infty .
$$

在随机四元数坐标的复化 $L^2$ 空间中，Gram 恒等式使 $e_t(\gamma)=e^{it\gamma}\mapsto Q(t)$ 延拓为从 $L^2(\mu)$ 到观测向量闭复张成空间的等距映射。指数函数在 $L^2(\mu)$ 中总稠密，因为与所有指数正交的向量给出傅里叶变换恒零的有限复测度。记单点指示函数在此映射下的像为 $F_\gamma$。这些向量两两正交，并满足 $\|F_\gamma\|_2^2=m_\gamma$、$F_{-\gamma}=\overline{F_\gamma}$ 及 $Q(t)=\sum_\gamma e^{it\gamma}F_\gamma$，级数在 $L^2$ 中收敛。

时间特征标 $\gamma\mapsto e^{it\gamma}$ 在离散群 $\Lambda$ 的紧特征标群 $\widehat{\Lambda}$ 中稠密。紧交换群的任何真闭子群均有非平凡零化子，而若 $\lambda\in\Lambda$ 满足对每个实数 $t$ 都有 $e^{it\lambda}=1$，则 $\lambda=0$。由可数性知 $\widehat{\Lambda}$ 可度量。定义
$$
Q_a(t)=\sum_{\gamma\in\Sigma}e^{it a(\gamma)}F_\gamma .
$$
对固定的 $t$，其相位构成 $\Lambda$ 的一个特征标。用时间特征标逼近此相位，由正交性和支配收敛得到原始观测 $Q(t_j)$ 在 $L^2$ 中趋于 $Q_a(t)$。再取几乎处处收敛子序列。有限样本轨道为闭集，因此 $Q_a(t)$ 几乎必然属于 $Q(0)$ 的同一有限轨道。对任意预先选定的可数时刻集，可同时使用这一性质。

令 $\Delta_a(u)=\sum_\gamma m_\gamma[1-\cos(u a(\gamma))]$。由正交性，$\mathbb E\|Q_a(t+u)-Q_a(t)\|^2=2\Delta_a(u)$，且 $Q_a$ 在 $L^2$ 中连续。以 $d$ 记样本有限轨道中不同状态的最小间距，单点轨道取 $d=+\infty$。通过比较有限组两两距离并忽略零距离可知这是可测的正随机变量。若 $u_j\downarrow0$ 且 $\Delta_a(u_j)/u_j\to0$，固定 $T>0$ 并令 $n_j=\lfloor T/u_j\rfloor$。在 $\{d\ge\epsilon\}$ 上，若 $Q_a(0)$ 与 $Q_a(n_j u_j)$ 不同，则该分割中至少一对相邻状态的差范数达到 $\epsilon$。并集界与二阶矩给出概率上界 $2n_j\Delta_a(u_j)/\epsilon^2$，趋于零。由 $L^2$ 连续性，$Q_a(T)=Q_a(0)$ 在 $\{d\ge\epsilon\}$ 上几乎必然成立。再令 $\epsilon\downarrow0$ 即得几乎必然相等。对在 $\Sigma$ 上非零的 $a$，可取 $T>0$ 使某个支持频率满足 $T a(\gamma)\notin2\pi\mathbb Z$。于是 $\mathbb E\|Q_a(T)-Q_a(0)\|^2=2\Delta_a(T)>0$，矛盾。由于 $(1-\cos(ub))/u\le |b|$ 且对固定 $b$ 该商趋于零，支配收敛给出一阶矩必须发散。

证明使用有限轨道条件及全时域的精确二点恒等式。对重新赋予频率的观测族，只用到了选定时刻的同轨道性及 $L^2$ 连续性。

### 障碍与平稳观测因子

取 $a(\lambda)=\lambda$，即可排除带有非零频率的有限谱。更一般地，若某个正频率 $\gamma_0$ 不属于其余正频率的有理线性张成空间，可构造有理线性映射，使其在 $\gamma_0$ 上取一，在其余正频率上取零。限制到 $\Lambda$ 后有有限的一阶矩，与必要条件矛盾。因此正频率有理独立足以排除非恒定全局实现。加权一阶矩条件也适用于在无穷多个频率上非零的映射。对完整黎曼谱应用该条件，取决于各频率间实际成立的加性关系。

若轨道律平稳，所有观测生成时间平移作用的一个纯点因子。事实上，$F_\gamma$ 的各坐标是复化时间平移的特征函数。坐标观测位于频率属于 $\Lambda$ 的特征函数闭线性张成空间。该空间内有界元素的乘积仍在其中。先用模长的平移不变函数截断特征函数，得到有界特征函数，再依次于 $L^2$ 中用有限有界特征函数和逼近各因子，利用乘积的特征频率相加。由于有限个观测坐标的联合分布具有紧支撑，坐标多项式在观测生成的 $L^2$ 空间中稠密。因此所有标量柱观测都有支撑于 $\Lambda$ 的纯点谱，自相关是 Bohr 殆周期函数。高阶相关中，特征分量的乘积允许频率相加。

当目标谱在零处无原子时，还可得到逐轨道的必要条件。由频率展开和支配收敛，$T^{-1}\int_0^T Q(t)\,dt$ 在 $L^2$ 中趋零。每个平均值都是确定时刻观测的凸组合的 $L^2$ 极限，因而几乎必然属于该样本有限轨道的凸包。取几乎处处收敛的子序列可知该凸包包含零。

### 独立标签平移网格的全时域障碍

平移独立标签网格可以在短跨度内实现谱核。在全直线上的平稳网格混合中，给定正且有限的格宽 $a$，若条件标签平均为 $\bar q$，则条件相关为 $\|\bar q\|^2+(1-\|\bar q\|^2)(1-|t|/a)_+$。当 $|t|\to\infty$ 时每个条件相关均有极限，由有界收敛，任意概率混合仍有极限，包括混入恒定路径的情况。完整归一化 RH 核由尖点知非恒定，且余弦级数绝对一致收敛使其 Bohr 殆周期。有正无穷极限的 Bohr 殆周期函数必为常数，因为对任意固定时刻可以选择趋于无穷且误差趋零的近似周期，再对平移时刻取极限。因此全时域独立标签网格混合无法实现完整谱核，且该结论无需假设零点之间的加性关系。

### 精确谐波例子与谱的充分条件

固定 $\omega>0$。在周期圆上依次取六个零标量高度的单位法向量，其分子为
$$
(i+j),\quad(i+k),\quad(-j+k),\quad(-i-j),\quad(-i-k),\quad(j-k),
$$
均除以 $\sqrt2$，构成正六边形。原始门地址依次为 $(1,910,462,1,910,462)$。每条边重叠为 $1/2$，其规定短弧全程标量高度为零。以每单位时间 $\omega/(2\pi)$ 圈推进相位，并把初相位取为均匀随机变量。所得平稳过程在每个有界区间内只执行有限次门。

记六个标签的离散 Fourier 系数为 $C_r=\sum_{j=0}^5q_j e^{-2\pi i r j/6}/6$。递推式 $q_{j+2}-q_{j+1}+q_j=0$ 将其支撑限制于 $r\equiv\pm1\bmod6$。Parseval 恒等式与标签的实数性给出 $\|C_1\|^2=\|C_{-1}\|^2=1/2$。对周期阶跃函数逐格积分，当 $n\ne0$ 时将 $C_n$ 乘以 $6(1-e^{-2\pi in/6})/(2\pi in)$。因此共轭频率对 $\pm n\omega$ 的总质量恰为
$$
\frac{9}{\pi^2n^2}\qquad(n\ge1,\ n\equiv\pm1\bmod6),
$$
其余质量均为零，特别是零频原子为零。还可只选对顶点 $q_0$ 与 $-q_0$，在各半周期交替取值，每次翻转时执行三门字 $(1,910,462)$ 或其逆。对二值方波的两个常值区间积分得到共轭频率对的质量 $8/(\pi^2n^2)$，其中 $n\ge1$ 为奇数，其余质量为零。

对基频与周期律作概率混合，所得谱恰为对应谱测度的混合。额外零频质量可以由恒定轨道给出。因此任何允许上述正谐波分解的对称概率测度在此原生模型中均可全局实现。每个具有正混合质量的谐波列必须完整落在目标支撑内。对完整 RH 谱，上述加性必要条件和谐波充分条件仍分别有待判定。

## 沿原生圆弧连续运行的全时域 RH Gram 实现

`ARGUED` 令 $K$ 为完整修正 RH 谱核，$M=K(0)>0$，$U=M-K$。对按解析重数计入的正虚部 $\gamma$，记 $a_\gamma=2/(\gamma^2+1/4)$。完整余弦展开给出 $K(x)=\sum_{\gamma>0}a_\gamma\cos(\gamma x)$ 与 $\sum_{\gamma>0}a_\gamma=M$。

六个零标量高度的原生单位法向量分子依次为
$$
i+j,\qquad i+k,\qquad -j+k,\qquad -i-j,\qquad -i-k,\qquad j-k
$$
分母均为 $\sqrt2$。循环记为 $q_0,\ldots,q_5$，对应的原始门地址为 $(1,910,462,1,910,462)$。有 $\langle q_0,q_1\rangle=1/2$ 及 $q_{j+2}=q_{j+1}-q_j$。令 $u=q_0$、$v=(2q_1-q_0)/\sqrt3$，得到一对正交归一的纯虚四元数，且
$$
q_j=u\cos(j\pi/3)+v\sin(j\pi/3).
$$
六条规定短弧由此拼成大圆 $q(\theta)=u\cos\theta+v\sin\theta$ 的六个连续扇区。每段法向角为 $\pi/3$，全程标量高度为零，实际长度为 $\rho_0\pi/3$，其中 $\rho_0=1/\sqrt2-1/2$。符号重放核验了六个原生门端点变换及圆的参数化。

每个样本按质量 $a_\gamma/M$ 抽取一次正虚部 $\Gamma$，并独立抽取模 $2\pi$ 均匀相位 $\Phi$。对每个实站点时刻取连续法向量
$$
Q(t)=q(\Phi+\Gamma t).
$$
样本沿规定的短弧顺序运行，实际速度恒为 $\rho_0\Gamma$。每个有界时间区间只经过有限个扇区。时间平移后，给定 $\Gamma$ 的相位仍均匀，故轨道律平稳。由正交归一性，$\langle Q(s),Q(t)\rangle=\cos(\Gamma(t-s))$，从而
$$
\mathbb E\langle Q(s),Q(t)\rangle=K(t-s)/M
\qquad(s,t\in\mathbb R).
$$
完整谱平移向量的闭线性张成空间与相应 $Q(t)$ 在 $L^2$ 中的闭线性张成空间由该恒等式得到实 Hilbert 等距映射。轨道允许在门弧内部连续观测。六个门顶点确定扇区，观测空间包含整个圆。

任何精确实现这一全时域 Gram 核的常速圆轨道律均具有同样的绝对角速度分布。其余弦变换确定一个有限对称测度，该测度将正角速度质量平分到两个符号，并保留零速质量。由傅里叶变换的唯一性，可再恢复 $[0,\infty)$ 上的原分布。下面的一阶矩公式表明，精确律在任意正跨度 $H$ 上均具有无限期望实际弧长。

## 常速圆轨道的最小期望弧长

设 $[0,\infty)$ 上的角速度律为 $\nu$，记 $C_\nu(x)=\int\cos(\gamma x)\,d\nu(\gamma)$ 及 $m_1(\nu)=\int\gamma\,d\nu(\gamma)$。取均匀初相位后，以抽得的恒定角速度遍历相同的六个扇区。零速对应恒定轨道。固定跨度 $H>0$ 的期望实际长度为 $H\rho_0m_1(\nu)$，在满足 $\sup_{0\le x\le H}|C_\nu(x)-K(x)/M|\le\delta$ 的律中记其下确界为 $\mathcal L_H(\delta)$。当 $\delta\downarrow0$ 时，记 $D=\log(1/\delta)$，有
$$
\mathcal L_H(\delta)
=\frac{H\rho_0}{2\pi M}\bigl(D+\log D\bigr)^2+O_H(D).
$$
因此 $\log^2(1/\delta)$ 的主项系数为 $H\rho_0/(2\pi M)$。

下界使用非负积分恒等式
$$
\int_0^\infty\frac{1-\cos y}{y^2}\,dy
=\int_0^\infty t\left(\int_0^\infty e^{-ty}(1-\cos y)\,dy\right)dt
=\int_0^\infty\frac{dt}{1+t^2}=\frac{\pi}{2}.
$$
由 Tonelli 定理和变量缩放可得如下等式，允许两边同为无穷
$$
m_1(\nu)=\frac{2}{\pi}\int_0^\infty\frac{1-C_\nu(x)}{x^2}\,dx.
$$
固定 $h_0\in(0,\min(H,1/2)]$。当正容差充分小时取 $b=\delta/D<h_0$。在 $[b,h_0]$ 上有 $1-C_\nu(x)\ge U(x)/M-\delta$。由尖点展开 $U(x)=\frac x2\log(1/x)-c_0x+O(x^2)$，得到
$$
m_1(\nu)\ge \frac{\log^2(1/b)}{2\pi M}
-O_H(\log(1/b))-\frac{2\delta}{\pi b}.
$$
此处 $\log(1/b)=D+\log D$、$\delta/b=D$，下界对可行角速度律一致成立。当 $\delta=0$ 时，在 $[b,h_0]$ 上积分再令 $b\downarrow0$，即可得一阶矩无穷。

为证上界，令 $N_+(T)$ 为正虚部不超过 $T$ 的零点数，计入重数。固定版本数学库中的累积 Riemann–von Mangoldt 估计给出
$$
N_+(T)=B(T)+O(\log^2T),\qquad
B(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right).
$$
由 $N_+(T)=O(T\log T)$，对 $w(t)=2/(t^2+1/4)$ 作 Stieltjes 分部积分，有
$$
R_T=\sum_{\gamma>T}a_\gamma=O(\log T/T).
$$
这是因为 $w(t)N_+(t)\to0$，且 $\int_T^\infty |w'(t)|N_+(t)\,dt=O(\log T/T)$。对 $f(t)=2t/(t^2+1/4)$ 作同一分部积分，得到
$$
\sum_{\gamma\le T}\gamma a_\gamma
=\frac{\log^2T}{2\pi}+O(\log T).
$$
从固定正下端点积分 $f(t)B'(t)$，其中 $f(t)=2/t+O(t^{-3})$、$B'(t)=\log(t/(2\pi))/(2\pi)$，即可得其主项。累积余项的贡献有界，因为 $f(T)O(\log^2T)=O(\log^2T/T)$ 且 $\int^\infty |f'(t)|\log^2t\,dt<\infty$。$N_+$ 已计入全部解析出现项。

保留 $\gamma\le T$ 的各项目标质量，将被截去的概率 $R_T/M$ 移到零速。所得余弦变换与目标之差非负，而且对任意实数参数至多为 $2R_T/M$。取 $T=A D/\delta$，其中固定常数 $A$ 充分大，即满足所需容差。其一阶矩为
$$
\frac{1}{M}\sum_{\gamma\le T}\gamma a_\gamma
=\frac{(D+\log D)^2}{2\pi M}+O(D),
$$
因为 $\log T=D+\log D+\log A$。将匹配的一阶矩上下界乘以 $H\rho_0$，得到所述下确界渐近式。下界只用 $[0,H]$ 内的时差，同一上界构造可在全实线上一致逼近。

## 常速原生圆轨道的尖锐限速阶

`ARGUED` 在六扇区原生圆上，以 $\nu$ 表示每个样本抽取一次的恒定角速度的概率律，初相位均匀。其期望 Gram 核为 $C_\nu(x)=\int\cos(\gamma x)\,d\nu(\gamma)$。固定 $H>0$，记 $T_H(\delta)$ 为使某个支撑于 $[0,T]$ 的 $\nu$ 满足 $\sup_{|x|\le H}|C_\nu(x)-K(x)/M|\le\delta$ 的角速度上限 $T$ 的下确界。实际速度上限为 $\rho_0 T_H(\delta)$，其中 $\rho_0=1/\sqrt2-1/2$。有
$$
\frac{\log(4/3)}{2\pi M}\le
\liminf_{\delta\downarrow0}\frac{\delta T_H(\delta)}{\log(1/\delta)}
\le
\limsup_{\delta\downarrow0}\frac{\delta T_H(\delta)}{\log(1/\delta)}
\le\frac{2}{\pi M}.
$$

令 $f(y)=(1-|y-2|)_++(1-|y+2|)_+$。它在 $[-1,1]$ 上恒零，支撑包含于 $[-3,-1]\cup[1,3]$。按 $\widehat\psi(y)=\int_{\mathbb R}e^{-ixy}\psi(x)\,dx$ 的约定，反变换为
$$
\psi(x)=\frac{2\cos(2x)(1-\cos x)}{\pi x^2},
$$
在零处取连续值。将两个 $[-1/2,1/2]$ 的示性函数卷积，所得帐篷平移到 $\pm2$，即得该式。$f,\psi$ 均可积。余弦损失积分给出 $\|\psi\|_1\le2$，而 $|\psi(x)|\le4/(\pi x^2)$。记 $\psi_T(x)=T\psi(Tx)$，则其 $L^1$ 范数同样至多为二，且
$$
\int_{|x|>H}|\psi_T(x)|\,dx\le\frac8{\pi TH}.
$$
用 $f(\gamma/T)$ 测试可行速度律 $\nu$ 的对称延拓，所得积分为零。记 $\mu$ 为归一化 RH 核的对称谱概率，每个正虚部出现项的共轭频率对质量为 $2/[M(\gamma^2+1/4)]$。用傅里叶反演及 Fubini 定理，并用 $[-H,H]$ 上的误差界和全线上的绝对误差界二，得到
$$
\int f(\gamma/T)\,d\mu(\gamma)
\le2\delta+\frac{16}{\pi TH}.
$$

固定版本中的正虚部累积计数包含解析重数，主项为 $B(u)=u(\log(u/(2\pi))-1)/(2\pi)$，余项为 $O(\log^2u)$。权重 $2f(u/T)/(u^2+1/4)$ 在 $[T,3T]$ 上连续、两端为零，分段导数为 $O(T^{-3})$。对累积余项作 Stieltjes 分部积分，贡献为 $O(\log^2T/T^2)$。对 $B'(u)\,du$ 积分给出
$$
\int f(\gamma/T)\,d\mu(\gamma)
=\frac{\log T}{\pi M T}
\int_1^3\frac{f(y)}{y^2}\,dy+O(T^{-1})
=\frac{\log(4/3)}{\pi M}\frac{\log T}{T}+O(T^{-1}).
$$
若 $\delta\downarrow0$ 时仍存在一列有界的可行 $T$，则 $1-C_\nu(x)\le T^2x^2/2$ 在充分小的固定 $x\in(0,H]$ 处与 $1-K(x)/M\sim x\log(1/x)/(2M)$ 矛盾。故 $T$ 趋于无穷，且
$$
2\delta T\ge\frac{\log(4/3)}{\pi M}\log T-O_H(1).
$$
这先给出 $\delta T$ 的正常数下界，再给出 $\log T\ge\log(1/\delta)+O(1)$。对趋近下确界的可行上限应用这些不等式，即得左端系数。

为证右端系数，分部积分给出 $R_T=\sum_{\gamma>T}2/(\gamma^2+1/4)\sim\log T/(\pi T)$。其主项来自在 $(T,\infty)$ 上对 $B'(u)\,du$ 积分，累积余项贡献为 $O(\log^2T/T^2)$。把被截去的尾部概率 $R_T/M$ 移到零速，全实线上的 Gram 误差至多 $2R_T/M$。故对任意固定 $A>2/(\pi M)$，取 $T=A\log(1/\delta)/\delta$，充分小的 $\delta$ 下即满足容差，得到右端系数。

## 固有时 RH 相关及其有界坐标时谱

`ARGUED` 使用既有超静态度量 $-c^2dt^2+g_B$，其中 $c>0$。六扇区原生圆的实际弧长元为 $\rho_0|d\theta|$。按完整 RH 正虚部概率律抽取 $\Gamma$，独立抽取均匀初相位 $\Phi$。把相位 $\theta(\tau)=\Phi+\Gamma\tau$ 赋予各样本自身的固有时 $\tau$，并在每个样本上同步 $\tau=0$ 与 $t=0$。

由度量关系 $c^2d\tau^2=c^2dt^2-\rho_0^2d\theta^2$，向未来运行的时间关系唯一为
$$
t=\tau\sqrt{1+(\rho_0\Gamma/c)^2}.
$$
记 $B=c/\rho_0$，坐标时角速度为
$$
\Omega=\frac{\Gamma}{\sqrt{1+(\Gamma/B)^2}}\in(0,B).
$$
轨道沿相同的原生弧运行，每个有限 $\Gamma$ 的样本均为类时轨道。任一时钟的时移均保持给定 $\Gamma$ 时匀相位的分布，故轨道律分别在两种时钟下平稳。固有时下期望 Gram 核恰为 $K(x)/M$。坐标时下为 $\mathbb E\cos(x\Omega)$，即将同一正虚部概率律按速度映射推前后所得分布的余弦变换。

坐标时角速度律具有有界支撑，其余弦变换可延拓为整函数。短时差处的损失为
$$
1-\mathbb E\cos(x\Omega)=\tfrac12\mathbb E(\Omega^2)x^2+O(B^4x^4).
$$
固有时下，$x\downarrow0$ 时损失满足 $1-K(x)/M\sim x\log(1/x)/(2M)$。故对所有充分小的正时差，固有时损失严格大于坐标时损失。长为 $H$ 的坐标时间区间上的期望实际弧长为 $H\rho_0\mathbb E\Omega<cH$。由 $\Gamma$ 的一阶矩发散，在任意正固有时跨度内，期望实际弧长无穷。

端点 $B$ 处没有原子。对 $0<\epsilon<B$，求逆速度映射给出开端点邻域内的精确质量
$$
\mathbb P(\Omega>B-\epsilon)=\frac1M\sum_{\gamma>T_\epsilon}a_\gamma,\qquad
T_\epsilon=\frac{B-\epsilon}{\sqrt{1-(1-\epsilon/B)^2}}.
$$
由于 $T_\epsilon\sim B^{3/2}/\sqrt{2\epsilon}$，正虚部谱尾估计 $R_T\sim\log T/(\pi T)$ 给出
$$
\mathbb P(\Omega>B-\epsilon)
\sim\frac{\sqrt{\epsilon}\log(1/\epsilon)}{\sqrt2\,\pi M B^{3/2}}
\qquad(\epsilon\downarrow0).
$$
所得谱仍为纯点谱，其正频率在 $B$ 处聚积，且具有上述质量渐近。

### 统一亚光速裕度与平均坐标时间

统一坐标速度上限 $\beta c$（$0<\beta<1$）等价于固有时角速度上限 $T=B\beta/\sqrt{1-\beta^2}$。固定跨度 $H$，在固有时 Gram 容差 $\delta$ 下，可行裕度 $1-\beta$ 的上确界为
$$
1-\frac{T_H(\delta)}{\sqrt{B^2+T_H(\delta)^2}}
=\Theta_H\!\left(\left[\frac{\delta}{\log(1/\delta)}\right]^2\right).
$$
这是由角速度上限的双边估计得到的，因为 $T_H(\delta)\to\infty$ 时左侧渐近于 $B^2/(2T_H(\delta)^2)$。

固定固有时长 $H$，样本经历的坐标时间为 $H\sqrt{1+(\Gamma/B)^2}$，它与 $H\Gamma/B$ 的差属于 $[0,H]$。因此，在满足该跨度固有时 Gram 容差的分布中，平均坐标时间的下确界与平均实际弧长下确界除以 $c$ 的差至多为 $H$。记 $D=\log(1/\delta)$，得到
$$
\frac{H}{2\pi MB}(D+\log D)^2+O_H(D).
$$
若要求精确的固有时 RH 核，则任意正固有时长所需的平均坐标时间均为无穷。
