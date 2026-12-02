# 原生门词中的带标记素数频率

沿用[深度 $d$ 的原生符号门词](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)。对 $2,3,5,7,11,13$ 中每个 $p$，在 $0\le j<d$ 依次取 $\cos(2^j\gamma\log p)$ 的符号，恰为零时记正。整个门词共用一个正纵坐标 $\gamma$。

## 用原生门词预测带标记的素数频率 {#ou-native-word-gain-outside-frequency}

`ARGUED` 从高度 $T$ 以内按解析重数抽取一个正零点纵坐标，并用六个原生相位构成 $W_d$。固定 $0<\delta<2$。令整数 $m\le T^{2-\delta}$ 至少含有一个 $\{2,3,5,7,11,13\}$ 以外的素因子，记 $Y_m=\cos(\gamma\log m)$。当 $\log T\ge C_\delta 2^d$ 时，对每个词和每个这样的标记有一致估计
$$
\bigl|\mathbb E_T[Y_m\mid W_d=w]\bigr|\le C'_\delta\frac{2^d}{\log T}.
$$
对每个 $d\ge1$，读取整个门词后最优均方损失相对恒零预测的改善至多为 $O_\delta((2^d/\log T)^2)$。两种损失在同一个有限高度样本上比较。

令 $\mu$ 为六个原生相位的经验分布，$\nu$ 为按 $e^{i\gamma\log m}$ 加权所得的复测度，则 $|\nu|\le\mu$。取 $H=\lfloor\delta\log T/(2\log 30030)\rfloor$。在 $\|k\|_\infty\le H$ 的模态盒内，$\nu$ 的每个频率来自 $m\prod_p p^{k_p}$ 或其倒数，约成 $X=A/B>1$。带外素因子的赋值保证比值异于一，且 $AB\le 30030^H m\le T^{2-\delta/2}$。已冻结的经典黎曼猜想 [@thm-ou-ch03-imported-rh] 把 $X^\rho/\sqrt X$ 化为 $X^{i\gamma}$。[尖截断估计](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) 与六素数门词所用的最近素数幂比较给出未归一化的余项 $O(\sqrt{AB}\log^2(3T))$。除以 $N(T)$ 并对模态盒求和后是 $O_\delta(T^{-\delta/4}\log^7 T)$。精确素数幂主项至多出现一次，贡献 $O(1/\log T)$。因此带宽为 $H$ 的平方 Fejér 乘积核 $K$ 使 $\nu*K$ 的密度绝对值为 $O_\delta(1/\log T)$。同一个核对 $\mu$ 给出密度 $1+O_\delta(1/\log T)$，因为原生素数幂模态由六个几何级数控制。

对指定门词，沿用上文边长为 $a=2^{-d-1}$ 的盒子论证。用 $|\nu|\le\mu$ 控制每个盒子的有符号平移误差，得到 $O(H^{-1}(a+H^{-1})^5)$，并计入恰落在切点的记录。卷积项为 $O_\delta(a^6/\log T)$。对至多 $64$ 个盒子求和，再除以该词的质量。当 $C_\delta$ 足够大时，质量至少为 $64^{-d}/2$。所得条件均值是均方损失下的最优预测，其均方恰为损失降低量。若 $\log T/2^d$ 较小，用改善量至多为一即可延拓估计。

绝对损失还取决于标记的二阶矩。直接把尖截断估计用于 $X=m^2$，得到 $2\le m\le T$ 时 $\mathbb E_T Y_m^2=1/2+O(1/\log T+m\log T/T)$。故在 $m\le T/(\log T)^2$ 时，最优损失为 $1/2+O_\delta(1/\log T+(2^d/\log T)^2)$。若互补路径位的条件成功率为 $(1\pm Y_m)/2$，两种完整记录 $(W_d,\text{路径位})$ 的总变差距离等于 $\mathbb E_T|\mathbb E_T[Y_m\mid W_d]|$。上面的条件估计也适用于两种记录通过同一个探测器后的判别距离。

模态盒内的几何级数还能扩展一阶谐波的范围。写 $L=\log T$、$P=30030$。对 $2\le H\le L/(2\log P)$，归一化余项之和为
$$
O\!\left(\frac{\sqrt m\,L}{T}\prod_{p\in\{2,3,5,7,11,13\}}\sum_{|k|\le H}p^{|k|/2}\right)
=O\!\left(\frac{\sqrt m\,P^{H/2}L}{T}\right).
$$
因此单词的条件估计为 $O(\min\{1,2^d/H+1/L+\sqrt m\,P^{H/2}L/T\})$。当 $H<C2^d$ 时用上界一即可。当 $H$ 足够大时沿用有符号盒子的平移与质量估计。令 $R=\log(T^2/(mL^2))$，当 $H\ge2$ 时取 $H=\lfloor\min(L,R)/(2\log P)\rfloor$。最后一项至多为 $e^{-R/4}=O(1/H)$。特别地，对固定 $\eta>0$，在 $m\le T^2/L^{2+\eta}$ 的范围内，条件估计为 $O_\eta(2^d/\log\log T)$。均方损失降低量由该上界的平方控制，所比较的是同一高度上的经验二阶矩。

### 联合读数能够恢复若干缺失标记的奇阶关系 {#ou-shared-mark-odd-relation}

`ARGUED` 用同一个保留的零点纵坐标形成有限个素数相位 $\theta$。如上文门词估计，经典黎曼猜想 [@thm-ou-ch03-imported-rh] 把尖截断和转为单位相位。对每个固定的非零频率向量，唯一分解保证相应有理比值异于一，归一化 Landau 和趋于零，因此 Weyl 判据给出联合 Haar 极限。令校准的完整相位寄存器为 $Y=B\theta$，其中 $B$ 为整数赋值矩阵，整数行格记为 $L=B^\top\mathbb Z^k$。

对每个目标赋值 $a_j$ 制备一个符号位 $Z_j$，使其条件均值为 $\zeta\cos(2\pi a_j\cdot\theta)$。所有位用同一个制备符号 $\zeta=\pm1$，路径选择在给定共同纵坐标后相互独立。在 Haar 极限中，对 $Y$ 的纤维平均，恰好保留赋值在 $L$ 中的特征标。这可由 $\ker B$ 的零化子或整数矩阵的对角形得到。把每个余弦展开成两个特征标，可知 $(Y,Z_1,\dots,Z_r)$ 的两种完整分布相同，当且仅当没有奇数个指标的子集 $S$ 可取 $\epsilon_j\in\{\pm1\}$ 使 $\sum_{j\in S}\epsilon_j a_j\in L$。子集 $S$ 的 Walsh 系数就是条件乘积均值，翻转 $\zeta$ 只翻转奇阶系数。每个 $S$ 中保留的特征标都带非负重数，因此只要有一项保留，该 Walsh 系数就非零。

取两个不同的带外素数 $q,p$，用 $q,p,qp$ 作三个标记，并只记录六个原生寄存器。三个单独的路径位在 Haar 极限中的条件均值皆为零。三位的乘积则恰好保留 $a_q+a_p-a_{qp}=0$ 及其相反数这两项，条件均值为 $\zeta/4$。于是两种记录的总变差距离为 $1/4$，只读取 $Z_1Z_2Z_3$ 也能达到该值。固定 $p,q$ 并保留深度 $d$ 的原生门词时，有限高度的距离为 $1/4+O_{p,q}((2^d+1)/\log T)$。对有限 Walsh 展开中的每个非常数有理频率使用前面的有符号测度平滑，其分子与分母固定，且带外赋值非零。三位乘积的常数项恰乘经验门词质量，对全部门词格子求和即可控制有符号误差。这个乘积读数依赖各位共用同一纵坐标。

<a id="marked-clock-minimal-arc-four-marker-loop-phase"></a>

**四次相邻方向的条纹测量，能给闭环相位设下界吗？** `MODEL` 在[三方向标记实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-minimal-arc-clock-compatibility-overlap)中补入第四个方向。按 $e_1,e_2,-e_1,-e_2$ 排序，给每个方向一个归一化纯标记态 $\psi_j$。两对相反方向各自正交。沿环四个相邻重叠 $g_j=\langle\psi_j,\psi_{j+1}\rangle$ 的模均为 $v>0$，下标模四。四点 Bargmann 积的相位 $\Phi=\arg\prod_jg_j$ 取主值，改变各态的相位约定不会改变这个乘积。

`ARGUED` 可给四个标记重新选取相位，使每个相邻重叠都为 $v e^{i\Phi/4}$。此时 Gram 矩阵为循环矩阵，傅里叶基给出的四个本征值是 $1\pm2v\cos(\Phi/4)$ 和 $1\pm2v\sin(\Phi/4)$。正半定足以实现对应的四个向量，故可行域准确等于

$$
 v\le\frac{1}{2\cos(|\Phi|/4)},\qquad |\Phi|\le\pi .
$$

因此测得共同可见度 $v>1/2$ 时，可以仅由四组条纹的对比度推出 $|\Phi|\ge4\arccos(1/(2v))$。零闭环相位允许的最大 $v$ 是 $1/2$，在等号处 Gram 矩阵秩为三。若测得 $v=1/\sqrt2$，相位必须为 $\pi$ 模 $2\pi$。二维标记 $\psi_j=(|0\rangle+i^j|1\rangle)/\sqrt2$ 即可实现，相邻重叠乘积为 $-1/4$。这里的闭环量由四个标记的相干读数组成，使用它需要标定两对相反方向确实正交。

<a id="marked-clock-minimal-arc-rh-spectral-marker-loop"></a>

**给四个方向接上同一套零点频谱，改动观测延迟能否翻转闭环相位？** `MODEL` 取[四方向实验](#marked-clock-minimal-arc-four-marker-loop-phase)的二维标记 $\psi_j=(|0\rangle+i^j|1\rangle)/\sqrt2$，另备一个谱寄存器。在本书采用的[经典 RH 冻结声明](https://github.com/the-omega-institute/trureturing/blob/3d1bd3def6806395390d4c4b684ffc6942076ee3/D5/S3/Zeros/GRH.lean)下，取前 $H\ge1$ 对共轭零点或全谱，正纵标 $\gamma_j$ 的成对权重为 $w_j=2/(1+\gamma_j^2)$，正负号各半，归一化为概率律 $\mu_H$。在 $L^2(\mu_H)$ 中令 $\chi_t(\Gamma)=e^{i\Gamma t}$。实偶函数 $M_H(t)=\mathbb E_{\mu_H}\cos(\Gamma t)$ 给出 $\langle\chi_a,\chi_b\rangle=M_H(b-a)$。每个方向制备 $\psi_j\otimes\chi_{t_j}$，整次比较使用同一谱截断。$t_j$ 是谱寄存器的控制延迟。

`ARGUED` 取 $s=3/20$。按 $(0,s,0,s)$ 设置四个延迟，四点 Bargmann 积为 $-M_H(s)^4/4$。改用 $(0,s,2s,3s)$ 得 $-M_H(s)^3M_H(3s)/4$，因为回到第一个标记的延迟差为 $-3s$。两对相反方向始终正交。`CERT` 对每个非空前缀及全谱，$M_H(s)<-0.19$、$M_H(3s)>0.12$。故前一乘积为负，绝对值大于 $0.0003258$；后一乘积为正，绝对值大于 $0.0002057$。闭环相位分别为 $\pi$ 和 $0$ 模 $2\pi$。

复算时将表中前 $10142$ 个正纵标各扩大 $3\cdot10^{-9}$，用向外舍入计算 $Z_n=\sum_{j\le n}w_j$ 及两组 $\sum_{j\le n}w_j\cos(t\gamma_j)$。逐个前缀相除给出 $M_n(s)<-0.20960$、$M_n(3s)>0.14030$。对更长前缀与全谱，采用[谱总质量上界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four) $Z_\infty<0.04614$。给两个分子各加区间 $[-R,R]$，其中 $R=0.04614-\inf Z_{10142}<0.000271$，再除以 $[\inf Z_{10142},0.04614]$，仍得上述符号界。两种延迟设置采用同一组几何方向；闭环乘积的差异来自标记态的谱相关。[Odlyzko 零点表及精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="marked-clock-minimal-arc-rh-spectral-loop-errors"></a>

**若四个延迟各有误差，零点谱中还混入少量不对称频率，两种闭环仍能区分吗？** `MODEL` 在[零点谱四标记实验](#marked-clock-minimal-arc-rh-spectral-marker-loop)中，四个控制延迟各自偏离规定值至多 $0.0005$，所以每个延迟差的误差至多 $0.001$。谱律为 $(1-\eta)\mu_H+\eta\nu$，其中 $0\le\eta\le0.01$，$\nu$ 是实频率上的任意概率律。同一次闭环使用同一谱律。取 $s=3/20$，保留理想的二维方向标记。

`CERT` 在 $[s-0.001,s+0.001]$ 上，所有非空截断及全谱都有 $M_H<-0.11$。在 $[3s-0.001,3s+0.001]$ 上，均有 $M_H>0.045$。用上一实验的零点表与总质量上界，把每个余弦的延迟参数换成相应闭区间再累加。前 $10142$ 个截断分别给出上界 $-0.12294$ 和下界 $0.05530$；把未计质量加入后，对更长截断及全谱仍得到上界 $-0.11636$ 和下界 $0.04911$。

`ARGUED` 受污染的特征函数落在以 $(1-\eta)M_H$ 为中心、半径 $\eta$ 的复圆盘中。短延迟的模至少为 $l_1=0.0989$，离负实轴的角偏差至多 $\alpha=\arcsin(0.01/(0.99\cdot0.11))$。长延迟的模至少为 $l_3=0.03455$，离正实轴的偏差至多 $\beta=\arcsin(0.01/(0.99\cdot0.045))$。负延迟给出复共轭，仍服从对应的角界。记两种延迟设置实际测得的四点积为 $G_{\rm alt},G_{\rm stair}$。四个短因子与三个短因子加一个长因子分别给出

$$
 \Re G_{\rm alt}\le-\tfrac14 l_1^4\cos(4\alpha)<-2\cdot10^{-5},
 \qquad
 \Re G_{\rm stair}\ge\tfrac14 l_1^3l_3\cos(3\alpha+\beta)>7\cdot10^{-6}.
$$

因此对四点积实部作符号测量，若其绝对估计误差至多为 $7\cdot10^{-6}$，在上述延迟和污染范围内仍能区分两种设置。相位本身在这些误差下可以连续偏转。

<a id="marked-clock-minimal-arc-sharp-spectral-staircase"></a>

**四方向都已标定时，任意调节共同频谱，能把闭环实部翻到多大？** `MODEL` 沿用[四方向零点谱实验](#marked-clock-minimal-arc-rh-spectral-marker-loop)的标记与合束规则。允许谱寄存器使用任意实频率概率律。固定 $s>0$，写 $m_j=\mathbb E e^{ijs\Gamma}$、$A=|m_1|$。交替延迟给出 $G_{\rm alt}=-A^4/4$，阶梯延迟给出 $G_{\rm stair}=-m_1^3\overline{m_3}/4$。所有频率同加一个常数时，各个闭环的延迟差之和为零，两个乘积都保持原值。单频钟总给出 $-1/4$。

`ARGUED` 若 $A>0$，取 $\delta=\arg m_1$、$X=\cos(s\Gamma-\delta)$。则 $\mathbb E X=A$，三倍角公式给出 $C=\Re(e^{-3i\delta}m_3)=\mathbb E(4X^3-3X)$，从而 $\Re G_{\rm stair}=-A^3C/4$。在给定 $A$ 时，$C$ 的全部可行值组成区间 $[\ell(A),1]$，其中

$$
 \ell(A)=
 \begin{cases}
 -1,&0\le A\le1/2,\\
 4A^3-3A,&1/2\le A\le1 .
 \end{cases}
$$

多项式 $T_3(x)=4x^3-3x$ 在 $[-1,1]$ 上的下凸包，从 $-1$ 至 $1/2$ 恒为 $-1$，之后与 $T_3$ 一致。均值不超过 $1/2$ 时，混合 $X=-1,1/2$ 取到下界；均值更大时取 $X=A$。混合 $X=-1/2,1$ 对每个 $A\in[0,1]$ 都取到上界。每个所选的 $X$ 令相位等概率取 $\pm\arccos X$，就能制备上述矩，混合上下界的制备给出整个区间。$A=0$ 时两个闭环乘积均为零。

正的阶梯实部能出现，当且仅当 $0<A<\sqrt3/2$。因此，交替延迟若已经给出 $|G_{\rm alt}|\ge9/64$，此标定下换用阶梯延迟也无从得到正实部。在所有谱律上，最大的正实部为 $1/16$。这是因为在 $1/2\le A\le\sqrt3/2$ 上需最大化 $(3A^4-4A^6)/4$，极值在 $A=1/\sqrt2$；其余区间给出的值更小。令频率等概率取 $\pm\pi/(4s)$ 即达此值。

<a id="marked-clock-minimal-arc-closed-lag-moment-disk"></a>

**再测一个三角闭环，能否判断几个延迟读数是否来自同一套频谱？** `MODEL` 对间距 $s>0$ 记 $m_j=\mathbb E e^{ijs\Gamma}$。交替延迟测得 $A=|m_1|$。在单独的谱寄存器上用时刻 $0,s,2s$ 做三角闭环，测得复数 $T=m_1^2\overline{m_2}$。用已标定的四方向阶梯闭环测得 $Q=-4G_{\rm stair}=m_1^3\overline{m_3}$。这三项观测都消去了共同的频率平移。[四方向标记与谱寄存器](#marked-clock-minimal-arc-rh-spectral-marker-loop)

`ARGUED` 若 $0<A<1$，置 $b=\overline T/A^2$、$d=\overline Q/A^3$。这等于把第一矩转到正实轴后读取第二、第三矩。定义

$$
 u=\frac{b-A^2}{1-A^2},\qquad
 c=A^3+(1-A^2)(2Au-Au^2),\qquad
 R=(1-A^2)(1-|u|^2).
$$

三项观测能来自一个共同的频率概率律，当且仅当 $|u|\le1$ 且 $|d-c|\le R$。要看这个圆盘从哪里来，取四个延迟态 $v_0,\dots,v_3$，其 Gram 矩阵的前三条上对角线依次为 $A,b,d$。向 $\operatorname{span}(v_1,v_2)$ 正交投影 $v_0,v_3$，投影后两者的内积是 $c$，两个残差的模方都是 $R$，残差内积为 $d-c$。这给出上述条件；反过来，在圆盘内总能选取这两个残差。所得矩阵确实可由一个频谱实现，因为把 $v_0,v_1,v_2$ 分别送到 $v_1,v_2,v_3$ 保持全部内积。将这个等距映射在四向量的张成空间中延拓成酉算子，对其作谱分解，用 $v_0$ 在各本征空间的模方作为权重即可，最多只需四个频率。[有限钟记录的 Toeplitz 维数判据](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-finite-clock-resolution)

例如，当 $A=1/2$ 且 $b=-1/2$ 时，圆盘缩成 $d=-1$ 一点。等概率的相位 $\pm\pi/3$ 可实现它。若 $b=1/4$，则圆心为 $1/8$、半径为 $3/4$，单独可能的 $d=1$ 与这个三角读数不相容。边界 $A=1$ 要求 $T=Q=1$；$A=0$ 要求 $T=Q=0$。此检验判定频谱的存在性，频率在采样间距下仍有 $2\pi/s$ 的混叠。

## 逼近高度平方范围的有限带限制备 {#ou-bandlimited-native-marked-words}

`ARGUED` 使用已冻结的经典黎曼猜想 [@thm-ou-ch03-imported-rh] 给出的实零点纵坐标。在带符号零点谱上选高度尺度 $T$ 与非负权
$$
w_T(t)=\frac{t^2+1/4}{T^2}\operatorname{sinc}^{8}\!\left(\frac{t}{8T}\right).
$$
六个余弦符号寄存器在整个门词上共用同一个纵坐标。带标记界取整数 $2\le m\le T^2(\log T)^2$，并要求至少有一个带外素因子。该权为偶函数，角频率 Fourier 支撑为 $[-1/T,1/T]$，在显式公式的两个极点 $t=\pm i/2$ 处为零。零频率的伽马积分代入 $t=T u$，给出零点总权 $Z_T$ 的量级为 $T\log T$。权的 Fourier 变换上界为 $O(T)$。[Guinand–Weil 归一化](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel)

对非平凡有理频率 $X=A/B>1$，取偶测试函数 $w_T(t)\cos(t\log X)$。极点项消失。对伽马积分分部积分，加权密度的导数 $L^1$ 范数为 $O(\log T)$，故归一化积分为 $O(1/(T\log X))$。在原生模态盒 $\|k\|_\infty\le H\le\log T/(2\log 30030)$ 中，取倒数以前的分母至多为 $30030^H$。若 $X<2$，则 $A\le2\cdot30030^H$ 且 $\log X\ge1/A$。所以全部伽马项之和为 $O(H^6 30030^H/T)$。

素数和只取满足 $|\log(n/X)|\le1/T$ 的整数 $n$。非精确项有 $|\log(n/X)|\ge1/(2A)$，在本带宽内仅当 $X\ge\sqrt T/2$ 才会出现。直到 $X=T^{3/2}$，数整数即可给出每模态 $O(T^{-1/4})$ 的归一化权重。精确素数幂项沿用赋值论证，合计 $O(1/\log T)$。当 $X\ge T^{3/2}$ 时，区间长度与 $X/T$ 同阶。Brun–Titchmarsh 将其中的素数个数限制为 $O(X/(T\log T))$，而高次素数幂的间距给出总 von Mangoldt 权重 $o(X/T)$。因此每模态归一化素数权至多 $O(\sqrt X/(T\log T))$。对带标记模态盒作几何求和，这些高频项之和为 $O(\sqrt m\,30030^{H/2}/(T\log T))$。[模数为一的短区间素数估计](https://doi.org/10.1112/S0025579300004708)

在此高度尺度把上文单词盒子的论证用于未标记和带标记分布。记 $L=\log T$，条件余弦的绝对值为 $O(\min\{1,,2^d/H+1/L+\sqrt m\,30030^{H/2}/(TL)\})$。对每个固定 $\eta>0$，当 $m\le T^2L^{2-\eta}$ 时，取 $H$ 为 $\log\log T$ 乘以依赖 $\eta$ 的充分小常数，上界化为 $O_\eta(\min\{1,2^d/\log\log T\})$。

截断也有逐词估计。当 $2^d\le c\log T$ 时，每个门词在所有尺度 $S\ge T$ 的质量都与 $64^{-d}$ 同阶。在 $S<|t|\le2S$ 上，$w_S$ 下有正常数界，$w_T$ 则为 $O((S/T)^{-6})$。对二进高度壳求和，并用 $Z_S/Z_T\asymp S\log S/(T\log T)$，可知截去 $|t|>UT$ 后每个门词的条件尾量为 $O(U^{-5}(1+\log U/\log T))$。保留部分重新归一化，条件均值的变化至多是该尾量的两倍。在最大保留高度 $Q$ 下，取 $U=(\log\log Q)^{1/5}$ 和 $T=Q/U$。于是对 $m\le Q^2(\log Q)^{2-\eta}$，有限加权样本上保持一致界 $O_\eta(\min\{1,2^d/\log\log Q\})$。相对恒零预测的均方损失改善至多是该上界的平方。
