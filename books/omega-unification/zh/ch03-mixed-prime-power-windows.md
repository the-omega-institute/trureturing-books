# 混合素数幂窗口及其分辨率

从混合方格中两个原子的强度出发，可以依次检查窗口、有限差分和标定的边界。

<a id="reunion-readout-two-delay-prime-noncancellation"></a>

**在内部素数幂交点，未平移的两个贡献能否严格抵消？** `ARGUED` 对共享、宽度为一的谱律和非平行转轴，在[四角混合读数](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-inverse-leg-prime-diagonals)中令 $u=\log n$、$|v|=\log m$，其中 $n=p^a$、$m=q^b$ 都为素数幂。因 $s,t>0$ 有 $u>|v|$，故 $n>m$。两个原子强度必不相等。若 $p=q$，这是因为 $\log p/\sqrt{p^a}$ 随 $a$ 严格递减。若底数是不同的素数，强度相等将给出 $\alpha=\log p/\log q=\sqrt{p^a/q^b}$。由整数唯一分解，对数之比为无理数，而右侧的平方根又将使它成为代数数。由 Gelfond–Schneider 定理，$q^\alpha$ 应为超越数，但按定义 $q^\alpha=p$。因此，在每个这样的交点，有符号总体极限 $J(u)-J(v)$ 均非零。[Schneider，幂的超越性](https://doi.org/10.1515/crll.1935.172.65)

取 $n=2^{a+1}$、$m=2^a$，极限为 $(1/\sqrt2-1)\log2/(Z\sqrt{2^a})$，随 $a$ 增大而趋于零。候选素数幂有上界时，最小分离度为正，可用逐步细化的对数和平方根区间给它定界。实际四角测量还需将有限步长及概率估计的误差计入。

**保留素数幂的原幅度时，该选哪些比较？** `MODEL / CERT` 由经典 RH，$\zeta$ 的非平凡零点都可写为 $1/2+i\gamma$。此处只用首两枚正纵标 $\gamma_1,\gamma_2$。在地址 $n=p^k\le13$，取单独提取的素数幂系数 $a_n=\log p/\sqrt n$ 作为精确幅度。制备 $u_n=a_n\chi(n)^f e^{i(\phi+\gamma_j\log n)}$，其中 $\chi$ 是模 $19$ 的二次特征，$f=0$ 对应 $\zeta$ 系数，$f=1$ 对应特征系数。两族使用同一 $\zeta$ 时钟，每次制备的各地址共用任意初相 $\phi$。[经典 RH 冻结定理](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) · [首两枚正纵标](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [三角窗](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window)

对每个有标签的地址对 $m<n$，将两项输入相干叠加，分别记录两个有标签设置的总功率 $|u_m+u_n|^2$ 和 $|u_m+i u_n|^2$。干涉项的增益为 $2a_ma_n$，均衡幅度会按不同倍数改变各对的误差预算。这里每项正常的原始功率的绝对误差至多为 $\epsilon$。每种拟合可忽略涉及一个底素数或其任一幂的全部比较，两种拟合可选不同素数。

删去两种拟合各自选中的素数后，比较两个候选标签在剩余读数上的预测。最大绝对差的一半就是使两种拟合相容所需的误差。在全部可用的地址对中，删去 $3$ 和 $7$ 后，两个 $\zeta$ 纵标的最大半差出现在 $(11,13)$ 的第二个设置。其值 $R$ 介于 $0.547934$ 与 $0.547935$ 之间。对每种允许的删除方式和每对标签都保证半差至少为 $R$ 的最短列表唯一，为 $(2,5),(2,7),(3,5),(3,7),(11,13)$。当 $\epsilon<R$ 时，四种标签可区分。在 $R$ 处，两种拟合可与同一份报告相容。

只做三次比较时，$(2,7),(3,5),(11,13)$ 达到纯素数方案的最优值，约为 $0.154259$。把 $(3,5)$ 换成 $(3,9)$，便达到允许素数幂后的最优值，约为 $0.248862$。删去 $2$ 和 $11$ 后，两张列表都只剩中间一对。采用 $9$ 同时改变了这对读数的相位差和幅度。[功率半差与区间穷举核对](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7364496604)

<a id="reunion-readout-two-delay-neighbor-prime-resolution"></a>

**只测有限零点目录时，两个已知素数幂位置可以靠多近？** `ARGUED` 使用四角读数 $B_h$，取 $K=\sin^2\beta>0$，两段共享同一个带符号零点，宽度为一的配对权重为 $2/(1+\gamma^2)$。固定截至高度 $H$ 的前缀，记其质量为 $Z_H$，归一化余弦均值为 $M_H$，从同一目录校准 $Z_H$ 及中心差 $M_H(u)-M_H(v)$。令 $u=s+t$、$v=s-t>h>0$ 且 $u-v>h$，使四个角处的实际延迟均为正。定义
$$
 W_h(y)=\sinh\big((h-|y|)_+\big),\qquad
 I_h(x)=\int_{-h}^h W_h(y)\left(2\cosh((x+y)/2)-\frac{e^{-(x+y)/2}}{1-e^{-2(x+y)}}\right)\,dy.
$$
校正后的读数为
$$
 T_H(u,v)=
 \frac{Z_H\{4B_h/K-2(\cosh h-1)(M_H(u)-M_H(v))\}+I_h(u)-I_h(v)}{\sinh h}.
$$
由[@thm-ou-ch03-imported-rh]，每个非平凡零点均在临界线上。按重数取全部带符号纵坐标，用 $W_h$ 对显式公式积分可得 $T_\infty=\sum_{m\ge2}a_m[W_h(\log m-u)-W_h(\log m-v)]/\sinh h$，其中 $a_m=\Lambda(m)/\sqrt m$。因此在有限窗宽下已经消去无穷处的背景。若遗漏质量的上界为 $U_H\ge Z-Z_H$，则
$$
 |T_H-T_\infty|\le\frac{4(1+\cosh h)U_H}{\sinh h}.
$$
因为在两个对角中心各有权重 $1,-2\cosh h,1$，而遗漏部分的每个未归一化余弦和的绝对值至多为 $U_H$。使用未归一化的和，无须假定遗漏纵坐标的相位均值。[四角校准读数](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-inverse-leg-prime-diagonals) · [有限窗宽的显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

选取 $v$ 时要求整个参考区间 $[v-h,v+h]$ 不含任何素数幂的对数。将两个测量中心设在相距 $d>0$ 的 $x_1=\log n_1$ 和 $x_2=\log n_2$，并要求两窗的并集中仅有这两个候选位置。全谱读数为 $a_1+\rho a_2,\rho a_1+a_2$，其中 $a_i=a_{n_i}$、$\rho=W_h(d)/\sinh h$。相应逆矩阵的最大绝对行和为 $1/(1-\rho)$。若每个原始 Bell 概率的绝对误差至多为 $\epsilon$，四个角各测四项概率，给每个校正读数带来的误差至多为 $64Z_H\epsilon/(K\sinh h)$。当延迟、中心差和背景积分均精确校准时，反推出的每个强度的误差至多为
$$
 E=\frac{4(1+\cosh h)U_H+64Z_H\epsilon/K}{\sinh h\,(1-\rho)}.
$$
若两个校正读数还有独立标定的误差界，应在乘以逆矩阵的最大绝对行和之前计入。要在已知位置区别零强度与至少为 $a_{\min}$ 的强度，$2E<a_{\min}$ 足够。当 $0<d<h$ 时，分母为 $\sinh h-\sinh(h-d)$，固定 $h$ 并令 $d\downarrow0$，它渐近于 $d\cosh h$。由此可计算两窗重叠时的精度损失。

<a id="reunion-readout-two-delay-primes-thirty-one-thirty-two"></a>

**有限零点目录能否分开相邻的 $31$ 与 $32=2^5$？** `CERT` 在[双窗估计](#reunion-readout-two-delay-neighbor-prime-resolution)中取两轴正交、参考 $v=0.5$、半窗宽 $h=0.05$，测量中心为 $x_1=\log31$、$x_2=\log32$，每个原始 Bell 概率的绝对误差至多为 $10^{-5}$。由于 $\log(32/31)<h$，两窗重叠。并集外相邻的素数幂为 $29$ 与 $37$，参考区间内无原子。此时 $0.36489<\rho<0.36490$，每个窗口所含另一个原子的贡献都超过该原子强度的三分之一。由 [@thm-ou-ch03-imported-rh]，每个非平凡零点的实部均为 1/2。显式公式及尾项比较使用按重数计的实际带符号纵坐标，数值包围取自零点表，总质量上界另行给出。全谱中的两个强度分别为 $\log31/\sqrt{31}>0.61676$、$\log2/\sqrt{32}>0.12253$。

| 保留的正纵坐标数，配入各自的共轭项 | 遗漏质量上界 | 每个反推强度的误差界 $E$ |
|---:|---:|---:|
| $10142$ | $0.000270596$ | $0.06911$ |
| $100000$ | $0.000048200$ | $0.01308$ |

给表列纵坐标各取半径 $3\cdot10^{-9}$ 的区间，向外舍入求配对权重和，并取 $U_H=0.04614-\inf Z_H$。两次截断的最后一个正纵坐标分别约为 $9998.85$、$74920.83$。直接核验有限目录的预测时，令 $C_H(x)=2\sum_{\gamma>0}^{H}w_\gamma(\cos(h\gamma)-\cosh h)\cos(x\gamma)$，其中 $w_\gamma=2/(1+\gamma^2)$。在每个中心计算 $(C_H(x)-C_H(v)+I_h(x)-I_h(v))/\sinh h$，再对二阶矩阵求逆。为包住各背景积分，将 $[-h,h]$ 等分为 512 个闭区间，在每段求被积函数的区间包络，乘以段宽后相加。取前 $100000$ 对时，两个无噪声反推强度分别落在 $(0.61462,0.61868)$ 与 $(0.12051,0.12459)$。对实测 $B_i$，取矩阵 $A$ 的对角元为一、非对角元为 $\rho$。记 $F_i=\sum_{0<\gamma\le H}w_\gamma\cos(x_i\gamma)$，将 $x_i$ 换为 $v$ 得到 $F_v$。对偏移向量 $A^{-1}(I_h(x_i)-I_h(v)-2(\cosh h-1)(F_i-F_v))_i/\sinh h$ 的各分量取区间中点校准，同一套 512 格计算给出的各半径均小于 $0.002034$。对实测项 $4Z_H A^{-1}(B_i)_i/\sinh h$ 取 $Z_H$ 的区间中点。因 $|B_i|\le4+16\epsilon$，该步增加的标定误差小于 $4.4\cdot10^{-9}$。与 $E$ 合计后的不确定度小于 $0.0152$。在此两位置的校准响应模型内，阈值 $0.061$ 可以分开零强度和上述任一强度。[Odlyzko 零点表及精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [全泊松谱质量上界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="reunion-readout-two-delay-common-reference-height"></a>

**两窗共用同一参考，所需的截断高度可以降低多少？** `ARGUED` 两个[重叠窗口](#reunion-readout-two-delay-neighbor-prime-resolution)均减去同一参考 $v$。将两个中心及参考处的遗漏谱贡献分别记为 $e_1,e_2,e_v$，三者绝对值均至多为 $C=2(1+\cosh h)U_H/\sinh h$。第一项反推强度的尾误差为 $(e_1-\rho e_2-(1-\rho)e_v)/(1-\rho^2)$，另一项交换中心下标。分子中三个系数的绝对值之和为二。各次原始概率测量仍按原误差计，每个强度便有较紧的界
$$
 E_{\rm ref}=\frac{4(1+\cosh h)U_H}{\sinh h(1-\rho^2)}
             +\frac{64Z_H\epsilon}{K\sinh h(1-\rho)}.
$$
保留同一参考误差在两式中的共同性，尾项即为将两次参考相减视为可分别变化时的 $1/(1+\rho)$ 倍。

`CERT` 采用 [$31$ 与 $32$ 的设置](#reunion-readout-two-delay-primes-thirty-one-thirty-two)，取 $U_H=0.04614-Z_H$。代入后，上式为 $Z_H$ 的负斜率仿射函数，故随 $Z_H$ 严格递减。给表列纵坐标各取半径 $3\cdot10^{-9}$ 的区间，前 $7877$、$7878$ 对所得的界分别介于 $(0.06126878,0.06126880)$、$(0.06126307,0.06126309)$，而较小强度的一半为 $\log2/(2\sqrt{32})\in(0.06126613,0.06126614)$。因此当背景与中心量精确标定时，$7878$ 对是首次满足此充分不等式的前缀，末个正纵坐标约为 $8041.48509$。此时余量约为 $0.000003$。取前 $10142$ 对，界降到 $0.050880$ 以下，每个强度再计入 $0.01038$ 的标定误差仍低于较小强度的一半。上述比较使用相同的两个候选位置和相同的四角窗口。

## 三组素数钟的无标签端口读数 {#ou-three-clock-erased-ports}

**擦去端口标签的三组素数钟。** `MODEL / ARGUED` 取附录 G.12.1 中同端且等时的两条腰面路线，沿用有向平面内的相对旋子 $g=(180-19i)/181$，把一次转弯路线的相位偏移校为零。以经典 RH 为输入，每次曝光按重数从 $0<\gamma\le T$ 独立、等概率抽取两个纵坐标 $A,B$，容许抽中同一点。六个通道共用 $D=A-B$ 和当次安装原点。对每个 $p=3,7,11$，参考与测试通道以 $\log p$ 和 $\log(2p)+J$ 乘 $D$ 得到时钟相位。测试通道还带有相应路线的相位偏移。三个测试钟共用 $J$，可随频差与路线改变。[腰面相位标定](appendix-g-waist-spin-calibration.md#waist-coherent-address-fringes)

保留通道与分析器角度的标签。在已标定的角度 $b=0,\pi/8$ 各取互补份额中的较小值 $m_b$。由于 $2(1-2m_b)^2-1=\cos(4\theta-4b)$，两个读数分别给出 $e^{4i\theta}$ 的实部和虚部。同一素数的测试相位除以参考相位，安装原点与 $\log p$ 一起消去。记 $h=g^4$，则所得比值为 $h^r e^{4iD(\log 2+J)}$，其中 $r=0,1$ 分别表示一次与两次转弯。把复比值投影到 $(1-h)/|1-h|$ 上，取一次转弯的平均分减去两次转弯的平均分。

置 $L=\log T$、$a=1+\log(2\pi)$、$C=(\log 2)^2/16$。当钟率误差满足

$$
|J|\le \frac{3\pi |1-h|C}{16TL^2}
\left(1+\frac{2a+1/6}{L}\right),
$$

无钟误差时的间隔为 $|1-h|C/(L-a)^2+o(L^{-4})$，来自 $x=16$ 的素数幂项与独立抽样的模方。允许钟误差后，线性损失的上界与该间隔的 $L^{-2}$、$L^{-3}$ 项相同。求余量时，把 $|D|$ 写成两高度之间的截点积分，再用带限上界控制投影斜率的绝对值。这里用到两项冻结估计。[累积零点计数](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error) · [统一陆道界](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)

若每个正常份额的绝对误差至多 $0.001/L^4$，先把读数截回允许区间，再把重建相位投影到单位圆盘。即使一个素数的整对通道失效，每次曝光的三个配对分数取中位数，仍可用其总体均值分辨两条路线。在这对路线中，$|1-h|=13680/32761$。无份额误差时，分差乘以 $L^4$ 的下极限大于 $12|1-h|C$。两路份额误差合计至多使这一缩放后的分差减少 $32\sqrt2\cdot0.001$，故其下极限仍大于 $0.105$。[误差界的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360793612)
