# 混合素数幂窗口及其分辨率

从混合方格中两个原子的强度出发，可以依次检查窗口、有限差分和标定的边界。

<a id="reunion-readout-two-delay-prime-noncancellation"></a>

**在内部素数幂交点，未平移的两个贡献能否严格抵消？** `ARGUED` 对共享、宽度为一的谱律和非平行转轴，在[四角混合读数](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-inverse-leg-prime-diagonals)中令 $u=\log n$、$|v|=\log m$，其中 $n=p^a$、$m=q^b$ 都为素数幂。因 $s,t>0$ 有 $u>|v|$，故 $n>m$。两个原子强度必不相等。若 $p=q$，这是因为 $\log p/\sqrt{p^a}$ 随 $a$ 严格递减。若底数是不同的素数，强度相等将给出 $\alpha=\log p/\log q=\sqrt{p^a/q^b}$。由整数唯一分解，对数之比为无理数，而右侧的平方根又将使它成为代数数。由 Gelfond–Schneider 定理，$q^\alpha$ 应为超越数，但按定义 $q^\alpha=p$。因此，在每个这样的交点，有符号总体极限 $J(u)-J(v)$ 均非零。[Schneider，幂的超越性](https://doi.org/10.1515/crll.1935.172.65)

这种严格区分没有统一的正间隔。取 $n=2^{a+1}$、$m=2^a$，极限为 $(1/\sqrt2-1)\log2/(Z\sqrt{2^a})$，随 $a$ 增大而趋于零。若候选素数幂有上界，则可对候选对的有限差值列表逐步细化对数与平方根区间，对每一对都能得到正的分离度。实际四角测量还需将有限步长及概率估计的误差计入。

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

## 一个素数通道误报时的谱辨识 {#ou-cubic-prime-channel-fault}

`MODEL` [等时腰球路线](appendix-a-waist-equal-time-designs.md#ou-waist-route-clock-port-roles)的两条到达线互相垂直，无序平方份额给出同一个 $e^{4i\phi}$。实验为两路分别制备 $\zeta^2$ 与 $D_\chi=L(s,\chi)L(s,\overline\chi)$ 的零点谱，其中 $\chi$ 是素数导子 $q\le39\,199$ 的本原三阶特征。在 $p\le31$ 的素数通道上保留标签及谱和的正负。由于 $\log(32/31)>\eta+d$，这些通道即便移到允许时偏的边界，支集仍能隔离 $\log p$。每项谱和只除以已知尺度 $v_p=\log p/\sqrt p$。每个候选在各通道共用一个增益 $a\ge a_0>0$ 和一个时偏 $|\delta|\le d=1/4096$。每个候选容许一处任意误报，其他读数的绝对误差至多为 $\varepsilon$。

`ARGUED` 取支集在 $[-\eta,\eta]$ 上的偶光滑函数 $0\le b\le1$，其中 $\eta=1/1024$，且 $b$ 在 $[-\eta/2,\eta/2]$ 上恒为一。把两份 $b$ 移到 $\pm(\log p+\delta)$，施加 $1/4-\partial_u^2$ 后取傅里叶变换作为谱权重。该算子消去极点项，支集在正半轴只罩住整数对数 $\log p$。按重数对全部带符号的非平凡零点纵坐标求和，得到带增益的预测 $a[U_p(\delta)-c(p)/2]$，其中 $U_p(\delta)=4v_p^{-1}\int b(x)(A''-A/4)(\log p+\delta+x)\,dx$ 是两路共用的伽马项。这里的标量核为 $A(u)=e^{-u/2}/(1-e^{-2u})$，$u>0$。$\zeta^2$ 的素数系数为 $2$。对 $D_\chi$，模 $q$ 的非零立方剩余取 $2$，其余单位取 $-1$，$p=q$ 取 $0$。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [本原狄利克雷临界线定理](https://github.com/the-omega-institute/trureturing/blob/e6e5b2f28e5f4aad332bd481b9f4675e0be9cb7c/D5/S3/Zeros/GRH.lean#L26)

`CERT` 逐一核算这 $2055$ 个导子。导子 $20\,809$ 在 $31$ 以内仅在 $2,7,31$ 处给出不同系数。只读到 $29$ 时，两候选可各用一次误报掩盖一处差异。读到 $31$ 时，在其下及其本身的全部素数中，恰有三组最少读数的选择，各含十个素数，分别删去 $5$、$17$ 或 $29$。三组对每个导子都保留至少三个 $p\ne q$ 且 $p$ 为模 $q$ 的三次非剩余的通道，其中至少一个通道在两个候选下均正常。

`ARGUED` 伽马项满足 $0<U_p<1/20$，其振幅 $w_p=U_p(-d)-U_p(d)$ 满足 $0<w_p\le w_2<1/8000$。在上述共同正常的通道，两路预测异号。两候选共用时偏时，最小共报误差半径为 $3a_0/4$。若各自拟合时偏，则为 $a_0(3/4-w_2/2)>11999a_0/16000$。在导子 $20\,809$ 处，让两候选分别把 $7$ 与 $31$ 视为误报，均取增益 $a_0$，并分别取相同的时偏或取 $-d$ 与 $d$。在双方均正常的通道取中点，其余通道采用正常一方的预测，误差恰在素数 $2$ 达到锐界。这是对全谱读数的算例，有限高度截断需要另行估计误差。[推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369668139)
