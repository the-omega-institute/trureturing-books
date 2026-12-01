# 用两项或三项时钟谐波读取两个 CKM 概率

**`MODEL`** 在第 12 章标定的六面模型中，高度 $g$ 通过 $c=C\cos\phi$ 决定两个 CKM 概率，其中 $C=816/\sqrt{667443}$，$\phi=(\theta_{804}-\theta_{724})g$，$\theta_d=\arccos(1-d/1734)$。仪器在每个高度都转过完整角度。**`ARGUED`** 绕 $x$、$y$ 轴的实际空间转角分别为 $\alpha=j\phi$、$\delta$ 时，$R_y(\delta)R_x(\alpha)$ 的 $yy$ 投影对任意 $\delta$ 都等于 $\cos\alpha$。固定相位原点与归一化，即可测得 $m_j=\mathbb E_\nu\cos(j\phi)$，取 $m_0=1$。频率偏移 $\Delta\omega$ 会让第一臂的转角改变 $jg\Delta\omega$，须单独标定。[双轴有向投影](ch03-s04-s04-prime-frequency-clock-filters.md) · [六面模型](ch12-shared-arithmetic-clock.md)

**`CERT`** 取下表每行系数与 $(1,m_1,\ldots,m_n)$ 的点积，除以 $10^{17}$ 即得估计值。末列给出下文标定区间内任一高度所确定的六面模型在精确读数下的逐点近似误差上界，对任意味概率律 $\nu$ 取平均后仍成立。**`ARGUED`** 若每个实测均值的绝对误差至多为 $\epsilon$，上夸克行再加 $0.000911497\epsilon$，粲夸克行再加 $0.000781507\epsilon$。这两个因子分别控制两种阶数下非常数系数的绝对值之和。

| 模型量 | $n$ | 常数项 | $m_1$ | $m_2$ | $m_3$ | 误差小于 |
|---|---:|---:|---:|---:|---:|---:|
| $\mathbb E_\nu\lvert V_{ub}\rvert^2$ | 2 | 91523392902452 | −91143526741350 | −6115759429 | — | $2.239\times10^{-12}$ |
| $\mathbb E_\nu\lvert V_{cb}\rvert^2$ | 2 | 97695580352502 | 78143873795638 | 6754972061 | — | $3.961\times10^{-12}$ |
| $\mathbb E_\nu\lvert V_{ub}\rvert^2$ | 3 | 91523392902452 | −91143526741350 | −6115759418 | −223792 | $1.14\times10^{-16}$ |
| $\mathbb E_\nu\lvert V_{cb}\rvert^2$ | 3 | 97695580352502 | 78143873795638 | 6754972068 | 396001 | $7.24\times10^{-17}$ |

**`MODEL`** 参考矩阵 $Y(c)$ 写在按质量递增排列的上型夸克质量基底 $(u,c,t)$ 中。令 $V_0$ 为标准 CKM 矩阵，混合角 $\theta_{12},\theta_{23},\theta_{13}$ 的正弦和 CP 相位依次取精确值 $(0.22501,0.04183,0.003732,1.147)$，相位以弧度计。标定点的下型 Yukawa 奇异值取 $y=(0.0000135,0.000268,0.01401)$。置 $B_{ij}=(V_0)_{ij}y_j\,\overline{(V_0)_{jj}}/|(V_0)_{jj}|$，并固定 $Y_{ii}=B_{ii}$。令 $s=e^{i\arccos(c)/3}$。对 $i\ne j$，若 $i-j\equiv1\pmod3$，取 $(u_s,v_s)=(s,\bar s^2)$，否则取 $(\bar s,s^2)$。令 $Y_{ij}=a_{ij}u_s+b_{ij}v_s$，其中实系数 $a_{ij},b_{ij}$ 由标定条件 $Y_{ij}(c_*)=B_{ij}$ 唯一确定，$c_*=C\cos((\theta_{804}-\theta_{724})\gamma_{11661})$。[参考矩阵标定](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-neutral-flavor-phase.py#L38-L86)

**`ARGUED`** 置 $H=YY^\dagger/(0.01401)^2$，写特征多项式为 $p(t)=t^3-e_1t^2+e_2t-e_3$。当最大本征值 $t$ 为正且是单根时，其谱投影的前两个对角元就是所求的两个概率，均由 $[(H^2)_{ii}+(t-e_1)H_{ii}+e_3/t]/p'(t)$ 给出。表中的多项式以 $T_j(x)=\cos(j\phi)$ 为基底，其中 $x=\cos\phi$。

**`CERT`** 取精确的十进制端点 $(a,b)=(11282.45619319082459115659611507693504937,\,11282.45619319082459115659611507693504938)$。Python-flint 0.9.0 在 256 位精度下核验 `acb.zeta_zero(11661)` 的虚部严格落在 $(a,b)$ 内，并用 `arb.zeta_nzeros` 在两端求得正纵坐标累计计数 $N(a)=11660$、$N(b)=11661$。计数包含解析重数，故区间内的零点为单根。模型误差界以上述精确参数为输入，适用于 $[a,b]$ 内任一标定高度。所引存档复算使用按序号求得的零点包围。复算全区间时，在构造参考矩阵之前，将 `singlet(11661)` 内的高度换成包住 $[a,b]$ 的 Arb 区间，并固定文中给出的估计式系数。概率计算将 $x\in[-1,1]$ 等分为 1024 段，在每段核验 $p(0.85)<0<p(1.15)$、$p'>0$ 于 $[0.85,1.15]$ 及 $p''(0.85)>0$，从而隔离出单重的正最大本征值。每段中点包围残差和一阶导数，整段包围二阶导数，给出表中的误差界。[钉版模型的标定高度](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-neutral-flavor-phase.py#L13-L17) · [谱投影与最大本征值检查](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-two-ckm-probabilities.py#L37-L58) · [按序号标定的谐波与四相位复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7294369003)

**`ARGUED`** 若允许相位圆上的任意概率律，在 $\phi=k\pi/3$（$k=0,1,2,3$）四点取基础权重 $1,2,2,1$，按 $k$ 的奇偶分组并分别归一。两种制备都给出 $m_1=m_2=0$。对每项概率，只用头两个均值的估计器至少在一种制备上的误差达到平均概率差的绝对值之半。**`CERT`** 以同一标定区间为输入，在这四个相位做 Arb 区间计算，上夸克和粲夸克的绝对半差分别超过 $2.2379\times10^{-12}$ 和 $3.9600\times10^{-12}$。**`OPEN`** 限制到筛选后的 ζ 零点时，锐下界仍待确定。

**`MODEL`** 读取带符号的 Jarlskog 不变量 $J$ 时，在参考分支 $e^{i\beta/3}$ 上取内禀味角 $\beta=\arccos c$，由按 $j\beta$ 标定的读头给出 $s_j=\mathbb E_\nu\sin(j\beta)$。测量 $m_j$ 时第一臂转过 $j\phi$。

**`ARGUED`** 采用从 $1$ 开始的下标，在上述上型夸克质量基底中分解 $H=V\operatorname{diag}(\lambda_1,\lambda_2,\lambda_3)V^\dagger$。当 $V$ 为酉矩阵且实本征值满足 $\lambda_1<\lambda_2<\lambda_3$ 时，按 CKM 四元乘积 $J=\operatorname{Im}(V_{12}V_{23}\overline{V_{13}V_{22}})$ 的约定，得到

$$
J=\frac{\operatorname{Im}(H_{12}H_{23}H_{31})}{(\lambda_2-\lambda_1)(\lambda_3-\lambda_1)(\lambda_3-\lambda_2)}.
$$

按从 $1$ 开始的下标改写冻结的循环恒等式 `down_cycle_im`，再除以正的 Vandermonde 乘积，即得上式。分母是 $p$ 的判别式的正平方根。反转循环方向会共轭乘积，使虚部变号。将味分支取共轭也会使 $J$ 变号。在参考矩阵上，分子等于 $\sin\beta\,Q(c)$，其中 $\deg Q\le3$。提取 $\sin\beta$ 后，利用 $\sin\beta\,U_{j-1}(\cos\beta)=\sin(j\beta)$ 构造估计式。[冻结的循环恒等式](https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Quantum/Gauge/KobayashiMaskawaJarlskogRigidity.lean#L483-L485) · [参考读出的符号约定](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-neutral-flavor-phase.py#L48-L64)

**`CERT`** 以同一标定区间为输入，Arb 将 $c\in[-1,1]$ 等分为 1024 段，在每段上验证 $p$ 的判别式为正，并包围提取 $\sin\beta$ 后的残差。在精确读数下，用 $(1573280984609831s_1+214106105710785s_2-2451200400255s_3)/10^{19}$ 估计 $\mathbb E_\nu J$ 的绝对误差小于 $6.11\times10^{-9}$。[按序号标定的带符号读数复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7294369003)

## 两个 CKM 窗口所需的最小味谐波阶数 {#ou-prime-clock-ckm-selector-degree}

**`ARGUED`** 取所有 $0<\gamma\le T$ 的正纵坐标，按解析重数计数。由引入的 RH 定理 [@thm-ou-ch03-imported-rh] 得 $\rho=1/2+i\gamma$，故尖截断求和中有 $x^\rho=\sqrt{x}\,e^{i\gamma\log x}$。在六个素数 $(p_1,\ldots,p_6)=(2,3,5,7,11,13)$ 的相位 $\alpha_j=\gamma\log p_j$ 取样的同一正零点高度上，使用已标定的味角 $\phi=(\theta_{804}-\theta_{724})\gamma$。当高度上限趋于无穷，七个相位具有乘积 Haar 律。一个混合傅里叶模的味指标 $j$ 非零时，角因子 $e^{ij(\theta_{804}-\theta_{724})}$ 是代数数。若总频率为零或等于带符号的素数幂对数，这个数就等于某个正有理数 $R$ 的 $i$ 次幂。$R\ne1$ 时 Gelfond–Schneider 定理排除该等式；合并后的有理因子为一时，实频率等式会强迫 $j(\theta_{804}-\theta_{724})=0$。味指标 $j=0$ 且素数模的多重指标 $k\ne0$ 时，由素因数分解的唯一性，$\prod_{a=1}^6 p_a^{k_a}\ne1$，频率也非零。对任一固定非零频率 $\lambda$，在 $x=e^{|\lambda|}$ 处用含端点的固定频率 Landau 公式，$\lambda<0$ 时取相位和的复共轭。余项为 $O_\lambda(\log T)$。对纯素数模，若 $e^{|\lambda|}$ 为素数幂，则另有 $O(T)$ 的主项。除以 $N(T)\sim T\log T/(2\pi)$ 后，两项分别为 $O_\lambda(1/T)$ 和 $O(1/\log T)$，均趋于零。Weyl 判据给出乘积律。特别地，只依赖六素数相位、Haar 均值为正的固定连续非负权，在极限中保留均匀味角。若权 $W$ 是只依赖六个素数相位且 Haar 均值 $\bar W>0$ 的固定三角多项式，则每个固定非零味谐波 $e^{ij\phi}$ 的加权均值为 $O_{W,j}(1/T)$。分子是有限个非共振模之和，分母渐近于 $N(T)\bar W$。[谐波读数](appendix-a-native-ckm-clock-harmonics.md)中的两个三阶估计给出的模方极限均值分别落在以 $91523392902452/10^{17}$、$97695580352502/10^{17}$ 为中心的对应认证误差内。[Gonek 文中的固定频率陆道公式（式 1）](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf) · [尖截断的陆道估计](appendix-c.md#尖截断的陆道和) · [混合频率与有限高度读数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7303088018)

**`MODEL`** 在已标定的六面模型中，取第八章宽度一基准的两个窗口 $(0.003731,0.003733)$ 和 $(0.04182,0.04184)$，用它们检验跃迁模的**均方根**。允许均值为正的连续非负联合选择权，其关于 $\phi$ 的三角多项式阶数至多 $K$，系数对素数角可有任意连续依赖。在极限实验中使两项同时入窗的最小 $K$ 为 $19$。**`ARGUED`** 积分掉素数角留下归一化的非负三角多项式 $f(\phi)$。Fejér–Riesz 分解给出 $f=|\sum_{h=0}^K b_h e^{ih\phi}|^2$、$\sum|b_h|^2=1$。第一余弦均值是相邻非对角元为 $1/2$ 的路径矩阵的 Rayleigh 商，故至多为 $\cos(\pi/(K+2))$。用上夸克一行的误差界以及另两个余弦均值的模至多一，得到必要条件 $m_1>0.9888112874$。阶数至多十八时，路径矩阵给出的上界为 $\cos(\pi/20)<0.987689$。

在十九阶取 $b_h=\sqrt{2/21}\sin((h+1)\pi/21)$、$0\le h\le19$，把所得模方和均匀密度按 $1-10^{-5}$、$10^{-5}$ 的比例混合。前三个均值为 $(1-10^{-5})\sum_{h=0}^{19-j}b_hb_{h+j}$。**`CERT`** 代入两个带误差界的表达式，两个均方根分别在 $(0.00373216849,0.00373216851)$ 和 $(0.04182969619,0.04182969621)$ 内，均处于目标窗口内部。用共同的纯素数制备权乘上这个密度时，两项味读数的极限相同。**`OPEN`** 该密度按两项基准构造。从作用量推出相应的味依赖仍待解决。[基准来源](ch08-flavor-boundaries-and-gates.md) · [谐波证书](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7294369003) · [最小阶数与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7303088018)
