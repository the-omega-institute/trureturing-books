# 3.4.1.1.9.7 素数幂跳跃的时钟标定

下文的局部差分沿用[平滑素数余项的界](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-rh-prime-smoothing-window)中的背景项。频谱扫描沿用[成对零点的制备与参照路径](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)。

## 3.4.1.1.9.7.1 从局部二阶差分恢复素数幂 {#jump-local-prime-power-recovery}

还可以直接问，积分后的读数在哪种尺度上平滑？在正实轴上，记 $r_+=\max(r,0)$。由[积分余项的有限和](ch03-s04-s11-composable-smoothing-windows.md#ou-window-fejer-tails)可得

$$
H(x):=U(x)+x\log x-(1+\gamma_E)x
=\sum_{n\ge 2}\frac{\Lambda(n)}{n}(x-n)_+,\qquad
U''=\sum_{n\ge 2}\frac{\Lambda(n)}n\,\delta_n-\frac{dx}{x}.
$$

`ARGUED` 每个有界区间上只有有限个铰链项起作用。第一式给出连续的 $U$。每个铰链的一阶导数是阶跃，分布二阶导数是在 $n$ 处的单位点质量，故得第二式。背景曲率 $-1/x$ 处处光滑；每个素数幂处有确定的斜率跳跃。RH 在上面的估计中约束大尺度余项，这个局部恒等式由定义给出。

设 $\Delta_h^2 f(x)=f(x+h)-2f(x)+f(x-h)$。宽度 $h$ 的观测对单个铰链的响应是 $(h-|x-n|)_+$。在整数 $m\ge 2$ 处取 $0<h<1$，便有

$$
\frac{\Delta_h^2 H(m)}h=\frac{\Lambda(m)}m.
$$

若三次 $U$ 读数的绝对误差各至多为 $\delta$，且解析背景精确，则恢复值的误差至多为 $4\delta/h$。两端误差 $+\delta$、中点误差 $-\delta$ 可达到上界。若平滑频窗同时含有两个素数幂，可以平移窗口再读一次。用[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)将显式公式的零点项写成实纵坐标的和，以 $B=\log(9/8)$ 为半宽，在 $\log 8+B/4$ 与 $\log 9-B/4$ 处读取四次 sinc 窗，两读数的差分分量恰缩为原权重差的 $11/16$。恢复这项差值时，反向误差放大 $16/11$ 倍。[双窗读数与有限高度误差预算](appendix-c.md#ou-overlapping-prime-power-windows) 同一个素数幂测度还能标定短弧分割。用方差 $192^{-2}$ 的高斯窗测量直达与折路的有符号均值差。设两腿时长与异号概率都为正。总时长为 $1/32$ 时，素数二的峰值与曲率一起确定无序的双腿时长及异号概率。若只知道总时长至多 $1/32$，从 $\log2$ 开始依次右移一个窗宽的三个精确普通读数就足够。始终同号时，任意分割的有符号均值差都为零。[标定条件、退化边界与两窗反例](appendix-c.md#ou-prime-two-short-arc-calibration)

**斜率跃量相同，钟读数有别（四个实际零点，`MODEL / ARGUED / CERT`）。** 将共轭零点折叠到正纵坐标，赋予 $\gamma$ 质量 $w_\gamma=2m_\gamma/[M(1/4+\gamma^2)]$，得到概率律 $p_0$。这里 $m_\gamma$ 为重数，$M=2+\gamma_{\rm E}-\log(4\pi)$ 为两种符号的总倒平方质量。使用以 $14.134725,21.022040,25.010858,30.424876$ 为中心、半径均为 $10^{-6}$ 的四个正纵坐标包围区间。对这四个纵坐标 $\gamma_j$，令 $c_j=(4\gamma_j^2-1)/(4\gamma_j^2+1)$、$d_j=1/\prod_{k\ne j}(c_j-c_k)$，再令 $b_j=d_j/\sum_k|d_k|$。令 $w_j=w_{\gamma_j}$。只在这四个质量上分别加 $\tau b_j$，其余权重照旧，得到模型制备 $p_\tau$。下文比较时取不同的 $\tau,\sigma$，两者均落在 $(-\min_{b_j>0}w_j/b_j,\ \min_{b_j<0}w_j/(-b_j))$ 内，故各项质量保持正值。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [纵坐标包围区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

二次插值给出 $\sum_j b_j c_j^k=0$（$k=0,1,2$）。若将 $(1-T_n(c))/(1-c)$ 的平均定义为第 $n$ 项归一化 Li 读数，其中 $T_n$ 是切比雪夫多项式，则前三项对所有 $\tau$ 均相同。在同一个校准的 Hopf 标架中，极角偏转的端点是 $(r,0,c)$，再绕第三轴转四分之一圈得到 $(0,r,c)$，其中每次抽取纵坐标 $\gamma$ 后取 $c=(4\gamma^2-1)/(4\gamma^2+1)$ 和 $r=\sqrt{1-c^2}$。第一路采用 $p_\tau$，第二路采用 $p_\sigma$，两路的轴向投影平方平均值相同。沿第一轴固定一个带标签的记忆窗，第一路读得 $\mathbb E_{p_\tau}r^2>0$，第二路读得零。

在对数钟时 $y=\log x$ 读取 $F_\tau(y)=\mathbb E_{p_\tau}\cos(\gamma y)$。积分显式公式由 $U(e^y)$ 加上常数项和平凡零点修正给出 $F_0$。在 $y=\log(p^k)$ 处，其一阶导数跃量为 $\log p/(M\sqrt{p^k})$。附加项 $\tau B(y)$ 光滑，其中 $B(y)=\sum_j b_j\cos(\gamma_j y)$，所以各处斜率跃量相同。包围区间给出 $-0.270735<B(\log 2)<-0.270731$。若基准读数和 $B(\log 2)$ 已校准，则钟读数的绝对误差至多为 $\eta>0$ 时，反求 $\tau$ 的误差小于 $3.7\eta$。[积分显式公式](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula) · [推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7284810974)

紧支窗也能把短弧的方向读成四个独立数据。改用对数坐标，在 $\pm\log n$ 放质量 $\Lambda(n)/\sqrt n$。设两段的总时长属于 $jh$（$j=1,2,3,4$），固定右卦使两次正交探针读到相同符号。记第 $j$ 档正、负方向的概率质量差为 $d_j$。单次比较钟在同一总时长上独立选取公平符号。以 $W(u)=(1-(u/r)^2)_+^4,\ r=1/4$ 定义核 $W(t/h)/h$。在 $\log p+ih$ 取两步减去单次的读数，再乘以 $2h\sqrt p/\log p$。中心素数 $p$ 对 $d_j$ 的系数恰为 $W(i-j)-W(i+j)=\mathbf1_{i=j}$。方向读数的归一化已经包含中心素数的权重。

记从 $\log p$ 到左右最近的其他对数素数幂地址的距离为 $\Delta_-,\Delta_+$，按双侧测度计入负地址。从零开始缩放，只要 $h\le\min\{\Delta_-/(3+r),\Delta_+/(8+r)\}$，各窗就只收到中心素数的贡献，四个读数各自精确等于 $d_i$。分母来自最远的两个偏移 $1-4$ 与 $4+4$。对 $p=127$，首先进入的是右侧的 $128=2^7$；对 $p=257$，则是左侧的 $256=2^8$。按这一读法辨认极短弧的方向，线性读出的条件数为一。用临界线上的零点重放显式公式时，窗宽也决定所需频带；对固定中心，截到 $|\gamma|\le B/h$（$B\ge2$）的归一化零点余项为 $O_p(\log(2+B/h)/B^3)$，由窗的四次分部积分与单位频带内的零点计数得到。[紧支窗口、首个相邻素数幂与真实频率的截断](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7279752537)

若读点只能定位到相邻档距的某个比例，仍可保持四档同样清晰。设各读点实际在 $\log p+(i+b_i)h$，两种制备共用这些位置，且每个 $|b_i|\le E<1/2$。把窗口中央 $|u|\le E$ 做成高度为一的平顶，让它在 $|u|\ge1-E$ 处消失。只要 $h\le\min(\Delta_-/4,\Delta_+/9)$，窗口仍然只读到中心素数。第 $i$ 档正好落在平顶内，任何其他档离平顶中心都至少有 $1-E$，因此四个读数依旧逐项等于 $d_i$。半个档距是四个独立定位读点的锐界。允许偏移依次取半格、负半格、半格、负半格时，前两次测量落在同一点，后两次也落在同一点。四个方向量此时最多只有两个独立读数。即使额外知道首符号无偏，一般仍有不同的方向分布给出相同数据。[平顶窗、半格同读的有理算例与频带代价](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7280129512) [共同线性时漂下的反序扫描](appendix-c.md#ou-prime-reversed-clock-scans)仍可区分一对绝对位移律和有向均值相同的制备。

## 3.4.1.1.9.7.2 素数幂跳跃钟 {#jump-prime-power-clock}

同样的正交拼接允许另一种误差行为。取几何钟 $t=-\log\cos a$ 和 $\beta>1$。对每个素数 $p$ 和整数 $k\ge1$，以速率 $p^{-k\beta}/k$ 独立发生泊松跳跃，各次以相同概率取位移 $+k\log p$ 或 $-k\log p$。所有速率之和是 $\log\zeta(\beta)<\infty$，故有限时间中的总跳数几乎必然有限。记时间 $t$ 的总位移分布为 $K_t$。该钟给出

$$
\widehat K_t(\xi)=\left(\frac{|\zeta(\beta+i\xi)|}{\zeta(\beta)}\right)^t,\qquad
\big\|(K_t*)^{-1}\big\|_{L^2\to L^2}
=\left(\frac{\zeta(\beta)^2}{\zeta(2\beta)}\right)^t.
$$

`ARGUED` 取特征函数的对数，单个跳跃种类的贡献是 $t p^{-k\beta}(\cos(k\xi\log p)-1)/k$。求和并展开欧拉积得到第一式。由独立增量，$K_s*K_t=K_{s+t}$，故直达与正交折路对同一素数读数给出相同的输出分布。该钟的方差为 $t(\log\zeta)''(\beta)$，可以与[可拼接平滑窗口中的高斯钟](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows)的方差在所有时间逐一配平。

对每个素数因子取 $|1-p^{-\beta-i\xi}|\le 1+p^{-\beta}$，得到 $|\zeta(\beta+i\xi)|\ge\zeta(2\beta)/\zeta(\beta)$。这个下确界可逼近。任意有限组素数的对数在有理数上独立，连续 Kronecker 逼近允许同时把相位 $\xi\log p$ 模 $2\pi$ 任意逼近 $\pi$。欧拉积的绝对一致收敛使截断误差对 $\xi$ 一致。于是倒数乘子的上确界给出第二式，连续性保证它也是本质上确界。这个独立增量观测模型在全频带具有有限逆误差常数。仅凭直折等价和方差配平，无法确定反演的稳定性。

随素数权的指数逼近 $1$，上述模型给出第三种可直接计算的分辨率。令 $\beta=1+\varepsilon$ 且 $\varepsilon\downarrow0$，把总位移缩放为原来的 $\varepsilon$ 倍，保持几何时间 $t>0$ 固定。对任意固定频率 $\xi$，有

$$
\left(\frac{|\zeta(1+\varepsilon+i\varepsilon\xi)|}{\zeta(1+\varepsilon)}\right)^t
\longrightarrow (1+\xi^2)^{-t/2}.
$$

`ARGUED` 由极点展开 $\zeta(1+z)=1/z+O(1)$，上述收敛在每个有界频带上一致。极限确实是概率律的特征函数。取形状为 $t/2$、速率为 $1$ 的伽马变量 $G$，给定 $G$ 后取方差为 $2G$ 的中心高斯位移，则 $\mathbb E e^{-G\xi^2}=(1+\xi^2)^{-t/2}$。特征函数连续性定理给出分布收敛。直达和正交折路仍服从同一拼接律，因为时间可加。

在 $|\xi|\le B$ 上，极限观测的逆范数恰为 $(1+B^2)^{t/2}$；在全频带上无界。对每个固定 $\varepsilon>0$，位移缩放保持全频乘子值域，上一式的全频逆范数随 $\varepsilon\downarrow0$ 渐近于 $\zeta(2)^{-t}\varepsilon^{-2t}$。这样，同一套素数幂观测从固定权重下的全频可逆过渡到极限中的多项式误差放大；这一步只用欧拉积和极点的留数。

在固定的 $\beta>1$ 和 $t>0$ 下，只测一个频率也能区分上述两种配平方差的钟。令 $q_{p,k}=p^{-k\beta}/k$，$b_{p,k}=k\log p$，并记 $M_j=\sum_{p,k}q_{p,k} b_{p,k}^j$。这些矩均有限。用 $J_t$、$G_t$ 分别表示对称跳跃钟和方差 $tM_2$ 的高斯钟的傅里叶乘子。对每个 $\xi\ne0$ 都有 $J_t(\xi)>G_t(\xi)$，偏差方向固定。更精确地，

$$
0\le \frac{tM_4\xi^4}{24}-\log\frac{J_t(\xi)}{G_t(\xi)}
\le \frac{tM_6|\xi|^6}{720}.
$$

`ARGUED` 对数比是 $t\sum_{p,k}q_{p,k}[\cos(b_{p,k}\xi)-1+(b_{p,k}\xi)^2/2]$。由 $1-\cos u<u^2/2$ 对 $u\ne0$ 成立，各项均严格为正。余弦的四次泰勒多项式在全实轴上界住余弦，误差至多为 $|u|^6/720$；前者由二阶导数不等式再积分两次得到，后者用带余项的泰勒公式。逐项求和即得所示界。

取 $0<\xi^2\le15M_4/M_6$，由 $e^u-1\ge u$ 得到正向读数差 $J_t(\xi)-G_t(\xi)\ge G_t(\xi)tM_4\xi^4/48$。用同一已知素数幂测度 $\mu_\beta$ 作为输入时，输出傅里叶读数差的绝对值还要乘以 $|\widehat\mu_\beta(\xi)|$，该因子在零点附近为正。若单次复读数的误差半径小于所得差值的一半，两种模型的误差圆盘便彼此分离。这个检验可以直接施于观测值。

## 3.4.1.1.9.7.3 三个无标号的素数幂跳跃能否给标架转角定标？ {#jump-three-label-calibration}

`MODEL` 取书中冻结的临界线定理，以重数计入所有成对的零点纵坐标，使用前面中心泊松制备的实特征函数 $F_\eta$。设仪器在一个正延迟区间内沿控制坐标 $u$ 报出 $Y(u)=aF_\eta(b+vu)+B(u)$。这里 $a,v>0$ 为常数，延迟原点 $b$ 未知，背景 $B$ 有连续的一阶导数。由显式公式，当 $b+vu_i=\log n_i$ 且 $n_i$ 为素数幂时，导数的跳跃高度为 $H_i=av(\eta/Z)\Lambda(n_i)/\sqrt{n_i}$。求导时的因子 $v$ 来自控制坐标。[冻结的临界线声明](https://github.com/the-omega-institute/trureturing/blob/51b3225a38a341ff6436cd5f8851868f0d52d311/D5/S3/Zeros/GRH.lean#L18) · [显式公式与局部斜率跳跃](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` 从扫描中选三个等距的跳跃位置 $u_1<u_2<u_3$，允许其间另有跳跃。等距给出整数等式 $n_2^2=n_1n_3$。唯一分解迫使 $n_i$ 是同一个素数 $p$ 的幂，三个指数成等差数列，公差为某个正整数 $k$。所以
$$
r=(H_1/H_2)^2=p^k,\qquad H_2^2=H_1H_3,\qquad
v=\frac{\log r}{u_2-u_1}.
$$
测得的 $r$ 确定素数和指数公差，初始指数仍然未知。常数幅度、谱归一化和延迟原点在这个比值中全都消去。若两次扫描使用同一增益 $g$ 且 $v=g\Theta$，在已知的直弧与正交折路标架差 $\Theta_0=2\arctan(1/5)$ 上得到 $v_0$，则未知转角为 $\Theta_0v/v_0$；两次背景可各不相同。这个读数使用正转角，并假定控制坐标与延迟呈上述仿射关系。[正交折路的几何定标](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-small-native-latitude-trace)

若已知 $n_i\le M$、$v\le V$，并能把三个真实跳跃各自定位在所报位置 $\tilde u_i$ 的 $\epsilon$ 以内，则以下严格判准能把近似等距提升为精确等距。
$$
V\bigl(|\tilde u_1-2\tilde u_2+\tilde u_3|+4\epsilon\bigr)
 <\log\!\frac{M^2}{M^2-1}.
$$
若 $n_1n_3$ 和 $n_2^2$ 是不同整数，两者均至多为 $M^2$，其对数之差绝对值至少为右端。对单个已定位的跳跃，若高度另有相对误差至多 $0\le e<1$，则真实 $r$ 就在以 $(\tilde H_1/\tilde H_2)^2$ 为中心、两侧分别乘以 $((1-e)/(1+e))^2$ 与其倒数的区间内；其中若只有一个正素数幂，就能恢复 $p^k$。这些误差条件分别作用于已定位的位置和高度。

已知上述速度后，加一个别的素数所对应的跳跃，还能恢复原点。取所选三点以外的 $u_4$，计算 $x=\exp(v(u_4-u_1))$。所有真实跳跃都满足 $x=n_4/n_1$。把 $x$ 约成既约分数 $a_4/b_4$；若 $a_4>1$ 且含异于 $p$ 的素因子，则 $n_4$ 和 $n_1$ 互素，故 $a_4=n_4,\ b_4=n_1$。此时 $b=\log b_4-vu_1$，并由 $H_1$ 恢复幅度 $a=H_1 Z\sqrt{b_4}/(v\eta\log p)$。例如所选三点若来自 $4,8,16$，另一个点来自 $9$，指数化的相对位置是 $9/4$，从分母就能还原首点是 $4$。若只给同一素数的若干选定跳跃且幅度未知，将全部指数增加 $j$、把延迟原点增加 $j\log p$、把幅度乘以 $p^{j/2}$ 会给出相同的选定位置和高度。

在有限精度下，设全部标签至多为 $M$，其中 $M\ge2$ 为整数。用位置和速度的区间算出 $x$ 的包围区间。不同既约分数若分母均至多 $M$，分母不同时相距至少 $1/(M(M-1))$，因为交叉乘积之差是非零整数。分母相同时距离至少 $1/M$。所以区间宽度小于 $1/(M(M-1))$ 时，枚举其中分子分母均不超过 $M$ 的正分数至多得到一个；核对其分子素因子即可执行上述原点恢复。

若速度已经校准而原点仍未知，三个实测位置合起来能比只读二阶差分容忍更多误差。固定 $v>0$ 与标签上界 $M$，设 $\mathcal A$ 为所有严格递增且满足 $n_1n_3=n_2^2$ 的素数幂三元组，$\mathcal N$ 为其他严格递增的素数幂三元组。各位置误差独立有界于 $\epsilon$，只用这三个已定位的位置。对两类均非空的情况，定义
$$
R_M=\min_{\boldsymbol n\in\mathcal A,\boldsymbol m\in\mathcal N}
\frac{\max_i(m_i/n_i)}{\min_i(m_i/n_i)},\qquad
D_M=\min_{\boldsymbol m\in\mathcal N}
\frac{\max(m_1m_3,m_2^2)}{\min(m_1m_3,m_2^2)} .
$$
保留三个位置时，对任意允许误差都能区分两类的充要条件是 $\epsilon<\log R_M/(4v)$。事实上，两组三点的坐标差为 $v^{-1}\log(m_i/n_i)$ 加一个共同常数。选择该常数使最大和最小差值互为相反数，得到最小的最大绝对距离 $\log(\max_i(m_i/n_i)/\min_i(m_i/n_i))/(2v)$。两组误差盒首次相交于这一距离的一半。若只保留 $\tilde u_1-2\tilde u_2+\tilde u_3$，充要条件改为 $\epsilon<\log D_M/(8v)$，因为可实现的差分误差充满 $[-4\epsilon,4\epsilon]$。

`CERT` 取 $M=32$，枚举所有 $n=p^k\le32$ 并将它们按三元组分组，恰有五组属于 $\mathcal A$。用整数交叉相乘比较上面两个最小值，得到 $R_{32}=32/31$，由 $(2,4,8)$ 与 $(8,16,31)$ 达到；$D_{32}=289/288$，由 $(9,17,32)$ 达到。两个阈值都允许在边界处构造无法判定的中点读数，对分别指定的观测量是锐的。

## 3.4.1.1.9.7.4 非线性时钟的曲率能否由两个素数幂读出？ {#jump-nonlinear-clock-curvature}

`MODEL` 现在允许延迟为单调光滑函数 $s(u)>0$，在观测窗内 $s'(u)>0$。幅度 $a>0$ 恒定，背景仍有连续的一阶导数。对已经独立确定标号为 $n_i=p_i^{k_i}$ 的两个跳跃，令 $D_i=H_i\sqrt{n_i}/\log p_i$。对 $aF_\eta(s(u))$ 求导可得 $D_i=(a\eta/Z)s'(u_i)$。因此
$$
\rho=D_2/D_1=s'(u_2)/s'(u_1),\qquad
\bar v=\frac{\log(n_2/n_1)}{d},\qquad d=u_2-u_1>0 .
$$
读数一方面给出两端瞬时速度之比，另一方面由素数幂的对数差给出跨越此段的平均速度。若已知窗内时钟为二次函数，则导数为仿射函数，两端导数的平均恰为 $\bar v$。于是
$$
s'(u_1)=\frac{2\bar v}{1+\rho},\qquad
s'(u_2)=\frac{2\rho\bar v}{1+\rho},\qquad
s''=\frac{2\bar v(\rho-1)}{d(1+\rho)}.
$$
连同 $s(u_1)=\log n_1$，这给出整个二次时钟，并由任一跳跃恢复幅度。例如 $u_1=0,u_2=1$ 上的标号为 $4,16$ 且 $\rho=3$，得到 $s(u)=\log4+(\log2)(u+u^2)$。

对一般光滑时钟，$\rho\ne1$ 仍能排除这段上处处恒速。$\rho=1$ 却允许内部速度变化。向任一个严格递增的二次时钟加入 $c(u-u_1)^2(u-u_2)^2$，当 $|c|$ 足够小时仍严格递增，两个已选跳跃的位置与高度保持完全一致。因此把两端数据延拓为整个曲率剖面时，必须注明选择的时钟族。

对一般时钟，两个归一化跳跃高度相等还足以改进线性插值的误差界。令 $d=u_2-u_1$，$v=(\log n_2-\log n_1)/d$，以 $\ell(u)$ 表示穿过两端读数的直线。假定 $s'$ 在该段上为 Lipschitz 函数且常数至多为 $L$。单用两个位置，有 $|s(u)-\ell(u)|\le Lx(d-x)/2$，其中 $x=u-u_1$。若跳跃高度还给出 $D_1=D_2$，则即使未知仪器幅度也有更小的逐点界
$$
|s(u)-\ell(u)|\le \frac{L}{4}x(d-x).
$$
设 $f=s-\ell$，则 $f$ 在两端均为零，且 $f'(u_1)=f'(u_2)$，所以 $\int_0^d f''(u_1+t)\,dt=0$。两次积分给出 $f(u_1+x)=-\int_0^dG_x(t)f''(u_1+t)\,dt$，其中 $G_x(t)=\min(x,t)(d-\max(x,t))/d$。这个三角核的最大值为 $H=x(d-x)/d$，按均匀的 $t$ 取值时，核值均匀分布在 $[0,H]$。从核中减去常数 $H/2$ 对积分没有影响，而 $\int_0^d|G_x-H/2|\,dt=dH/4$。这就给出所述逐点界，最大值为 $Ld^2/16$。

在 $0<x<d$ 处，取 $f''(u_1+t)=L\,\operatorname{sign}(G_x(t)-H/2)$，再使 $f$ 的两端为零，便能达到逐点界，反号也能达到相反端点。在中点 $x=d/2$ 的两个极端时钟中，$f'$ 在两端都为零，且 $|f'|\le Ld/4$。因而当 $v>Ld/4$ 时，$\ell+f$ 与 $\ell-f$ 都有正速度，并且在同一幅度下给出完全相同的两个端点位置与跳跃高度。它们在中点相距 $Ld^2/8$。这证明，匹配两端速度后，任何只用这两端数据的估计器仍须承担至少 $Ld^2/16$ 的最坏中点误差。

若只能把两端速度差限制在 $|s'(u_2)-s'(u_1)|\le B$，同一计算还给出随精度连续变化的界。取 $L>0$，令 $b=\min(1,B/(Ld))$，则
$$
|s(u)-\ell(u)|\le \frac{Lx(d-x)}4(1+2b-b^2).
$$
在三角核中减去 $\tau=H(1-b)/2$，并对常数部分用 $|\int f''|\le\min(B,Ld)$。其余部分由 $L\int|G_x-\tau|$ 控制。由于核值均匀分布，这两个量相加正好给出上式。取 $f''=\pm L\,\operatorname{sign}(G_x-\tau)$，便达到函数类中的逐点界。在中点，相应曲线的 $|f'|$ 至多 $Ld(1+b)/4$。若平均速度超过此值，两个相反的极端扰动都给出单调时钟。这里的锐性以测得的粗略条件 $|\Delta s'|\le B$ 为准。若仪器保存更精确的两端高度，还可利用那些数据。

例如，当共同幅度未知时，可由高度比 $\rho=D_2/D_1$ 直接得到可用的 $B$。因为每个端点速度和全段平均 $v$ 相差至多 $Ld/2$，所以可取 $B=(v+Ld/2)\min(|\rho-1|,|\rho^{-1}-1|)$。若只知道 $\rho$ 的正区间，则在该区间取右式的上界。

## 3.4.1.1.9.7.5 三个有误差的函数值怎样恢复一个跳跃高度？ {#jump-noisy-function-values}

`ARGUED` 上述标定使用导数的跳跃高度。若仪器实际报告函数值，可在单个已知中心附近给出最坏情形误差。把中心移至 $0$，选取两侧均无其他跳跃的区间 $[-w,w]$。设真实曲线 $f$ 连续，每侧的导数有共同的 Lipschitz 上界 $L>0$，每个函数值的误差绝对值至多 $\delta>0$。要估计 $H=f'(0+)-f'(0-)$，取
$$
h=\min(w,2\sqrt{\delta/L}),\qquad
\widehat H=\frac{Y(h)-2Y(0)+Y(-h)}h .
$$
两侧割线与单侧导数各相差至多 $Lh/2$，三次读数的误差贡献至多 $4\delta/h$，得到 $|\widehat H-H|\le Lh+4\delta/h$。这也是在上述局部函数类上，即使读取全区间也能保证的最小最坏情形误差。特别地，窗宽足够时为 $4\sqrt{L\delta}$。

为见锐性，在 $0\le x\le h$ 令 $f_*(\pm x)=-\delta+(2\delta/h+Lh/2)x-Lx^2/2$。由于 $h\le2\sqrt{\delta/L}$，曲线从 $-\delta$ 单调升至 $\delta$。若 $h<w$，到达 $h$ 时斜率恰为零，可将其延拓为常数 $\delta$。整个区间内 $|f_*|\le\delta$，而中心的导数跳跃恰为 $Lh+4\delta/h$。两条曲线 $\pm f_*$ 都允许每点读数为零，迫使任何估计器至少承担这个误差。给两条曲线同时加上同一斜率足够大的 $c|x|$，也可使两个待估高度都为正。这一锐界使用可独立变化的局部背景。若已知完整素数谱或显式公式中的背景，还可使用那些额外约束。

## 3.4.1.1.9.7.6 离散的素数幂跳跃在什么尺度显出平滑密度？ {#readout-ou-local-prime-jump-density}

`ARGUED` 取非负偶函数 $g\in C_c^2(\mathbb R)$，支集在 $[-1,1]$ 内，积分为一。对中心对数延迟 $S\ge2$ 和半宽 $0<w\le1$，用素数幂处的真实跳跃定义归一化读数
$$
R(S,w)=\frac{e^{-S/2}}{w}\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\,
 g\!\left(\frac{\log n-S}{w}\right).
$$
窗口内仍逐个计入素数及其幂。令 $\widehat g(t)=\int g(u)e^{itu}\,du$。将前述正延迟显式公式作用在平移和缩放后的 $g$ 上，冻结的临界线结论使每个零点项成为一个实频率相位，得到
$$
R(S,w)=M(w)-e^{-S/2}\sum_\gamma e^{i\gamma S}\widehat g(w\gamma)-E(S,w),
\quad M(w)=\int g(u)\cosh(wu/2)\,du .
$$
这里 $\gamma$ 计入重数和两个符号，$E(S,w)\ge0$ 是平滑背景中 $e^{-5s/2}/(1-e^{-2s})$ 一项的归一化平均，至多为 $e^{-3S+5w/2}/(1-e^{-2(S-w)})$。这来自恒等式 $2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})=e^{s/2}-e^{-5s/2}/(1-e^{-2s})$。两次分部积分给出 $|\widehat g(t)|\le\min(1,\lVert g''\rVert_1/t^2)$。把零点按 $|\gamma|\le1/w$ 和其外的二倍高度区间求和，利用含重数的零点计数 $N(T)=O(T\log(2+T))$，得
$$
|R(S,w)-M(w)|=O_g\!\left(e^{-S/2}\frac{\log(2/w)}{w}+e^{-3S}\right).
$$
因此，只要 $w\to0$ 且 $e^{S/2}w/\log(2/w)\to\infty$，这个局部跳跃平均就趋于一。换到整数尺度，窗口的半宽约为 $e^S w$；这里的平滑结论明确规定了观测宽度。[冻结的临界线声明](https://github.com/the-omega-institute/trureturing/blob/51b3225a38a341ff6436cd5f8851868f0d52d311/D5/S3/Zeros/GRH.lean#L18) · [Guinand–Weil 显式公式，引理 2.2](https://www.math.bas.bg/mathmod/Proceedings_CTF/CTF-2023/files_CTF-2023/05-Carneiro-Milinovich.pdf)

令 $\mu_j=\int u^jg(u)\,du$。对称窗给出 $M(w)=1+\mu_2 w^2/8+\mu_4w^4/384+O_g(w^6)$。例如 $w=S^{1/3}e^{-S/6}$ 给出 $R(S,w)=1+O_g(S^{2/3}e^{-S/3})$。若 $0<w\le1/2$，在同一中心各读一次半宽 $w$ 和 $2w$，则 $(4R(S,w)-R(S,2w))/3$ 的平滑项为 $1-\mu_4w^4/96+O_g(w^6)$。取 $w=S^{1/5}e^{-S/10}$，这个有符号组合与一之差为 $O_g(S^{4/5}e^{-2S/5})$。线性组合在此消去了已知的二次偏差。若两个实测读数可各有绝对误差 $\epsilon$，组合的额外误差可达 $5\epsilon/3$。

若希望给有限窗口的误差写出可计算的常数，可直接使用泊松质量。令 $D=\lVert g''\rVert_1$，$Z_\eta=\sum_\gamma\eta/(\eta^2+\gamma^2)$。因为 $(\eta^2+\gamma^2)|\widehat g(w\gamma)|\le\eta^2+D/w^2$，对任意 $\eta>0$ 有
$$
|R(S,w)-M(w)+E(S,w)|\le e^{-S/2}\left(\eta+\frac{D}{\eta w^2}\right) Z_\eta .
$$
Hadamard 乘积给出 $Z_\eta=(\xi'/\xi)(1/2+\eta)$。若取 $\eta=\sqrt D/w$，写 $t=1/2+\eta>1$，则对 $\xi(t)$ 的实对数导数使用 $\zeta'(t)/\zeta(t)\le0$ 及 $\psi(t/2)\le\log(t/2)$，可将 $Z_\eta$ 上界为 $1/t+1/(t-1)+\tfrac12\log(t/(2\pi))$。因此同一个可计算界也给出前述小窗的 $\log(1/w)/w$ 量级。这里 $\psi$ 为 digamma 函数。

`CERT` 令 $g(u)=35(1-u^2)^3/32$（$|u|\le1$，以外为零），则 $D=84/(5\sqrt5)$，由 $g'$ 在 $\pm1/\sqrt5$ 的极值和总变差可得。取 $S=\log65536,\ w=1/8$。在素数侧用筛法生成截至 $\lceil65536e^{1/8}\rceil$ 的素数，逐一乘方，保留 $|\log(n/65536)|<1/8$ 的项，共 $1476$ 项。用 $180$ 位区间运算得到 $0.98809086<R<0.98809088$。独立计算平滑项得 $1.00021703<M<1.00021704$。例如令 $\mu_0=1,\ \mu_{2j}=(2j-1)\mu_{2j-2}/(2j+7)$，对 $\cosh$ 作偶次展开，截断后的尾项受指数级数控制。取 $\eta=1/2$，由 $2Z_{1/2}=2+\gamma_{\rm E}-\log(4\pi)$，得零点项绝对值小于 $0.08681$，平滑背景余项小于 $4.9\times10^{-15}$。素数侧的有限读数落在这个利用全体零点得到的误差区间内。
