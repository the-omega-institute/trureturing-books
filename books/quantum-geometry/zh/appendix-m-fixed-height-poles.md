# 固定高度的峰值射流怎样看见有号极点 {#sec-appm-fixed-height-pole-certificate}

正权重的重复零点可以保持全部 Pick 矩阵为正；商函数中未消去的极点却给对数导数核贡献负权重。两种问题不能混淆。下面的完整手工推导说明：即使正背景有无穷支撑，所有普通采样点也可留在同一条预先指定的高水平线上，恢复每个负支撑所给的负方向。代价是导数阶数、采样间距与精度；以下不增加 Lean 验证声称。

固定 $Y>0$、互异实数 $p_1,\ldots,p_\kappa$、$\kappa\ge1$ 与负原子的权重 $m_j>0$。正支撑 $\mathcal L\subset\mathbb R\setminus\{p_j\}$ 有限或可数，权重 $w_\lambda>0$，允许为空。在 $\operatorname{Im}z>0$ 考虑

$$
\begin{aligned}
h(z)&=az+b+\sum_{\lambda\in\mathcal L}w_\lambda
 \left(\frac1{\lambda-z}-\frac\lambda{1+\lambda^2}\right)
 -\sum_{j=1}^\kappa m_j
 \left(\frac1{p_j-z}-\frac{p_j}{1+p_j^2}\right),\\
a&\ge0,\qquad b\in\mathbb R,\qquad
\sum_{\lambda\in\mathcal L}\frac{w_\lambda}{1+\lambda^2}<\infty.
\end{aligned}
$$

在上半平面的每个紧集上，归一化后的各项及其任一固定阶导数都由常数乘 $w_\lambda/(1+\lambda^2)$ 控制。因此级数正规收敛，可以逐项作以下差商与求导。始终使用原实轴分母：

$$
\begin{aligned}
K(z,w)&=\frac{h(z)-\overline{h(w)}}{z-\bar w}\\
&=a+\sum_{\lambda\in\mathcal L}
 \frac{w_\lambda}{(z-\lambda)(\bar w-\lambda)}
 -\sum_{j=1}^\kappa\frac{m_j}{(z-p_j)(\bar w-p_j)}.
\end{aligned}
$$

须已取得每个负支撑的正分离量 $\delta_j$ 与完整正质量的上界 $B_j\ge0$，满足

$$
|\lambda-p_j|\ge\delta_j>0,\qquad
\sum_{\lambda\in\mathcal L}
 \frac{w_\lambda Y^2}{(\lambda-p_j)^2+Y^2}\le B_j.
$$

可和性只保证完整和存在；未知常数或有限部分和不能充当已知上界。置

$$
\begin{aligned}
q_j&=\frac{Y^2}{Y^2+\delta_j^2},&m_*&=\min_jm_j,\\
r&=\max_{j\ne l}\frac{Y}{\sqrt{Y^2+(p_j-p_l)^2}},&
e_N&=(\kappa-1)r^N,\\
T_N&=\sum_jB_jq_j^{N-1},&
\gamma_N&=m_*(1-e_N)^2-T_N.
\end{aligned}
$$

$\kappa=1$ 时约定 $r=e_N=0$。因 $q_j,r<1$，可取整数 $N\ge2$，使 $e_N<1$ 且 $\gamma_N>0$。这是由已取得输入计算的充分阶数条件，不声称最小。令 $\zeta_j=p_j+iY$，对实支撑定义峰值函数

$$
f_j(\lambda)=\left(\frac{iY}{\zeta_j-\lambda}\right)^N.
$$

记其有号 Gram 矩阵为 $A_N$。正部分 $P_N$ 半正定，且完整尾部满足

$$
\sum_{\lambda\in\mathcal L}w_\lambda|f_j(\lambda)|^2
\le B_jq_j^{N-1},\qquad
\|P_N\|_2\le\operatorname{Tr}P_N\le T_N.
$$

负部分为 $V_N\operatorname{diag}(m_j)V_N^*$，其中 $V_N(j,l)=f_j(p_l)$。其对角为一，非对角模至多 $r^N$。$V_N-I$ 的绝对行和与列和均至多 $e_N$，故其算子范数至多 $e_N$，$V_N$ 的最小奇异值至少 $1-e_N$。于是

$$
A_N=P_N-V_N\operatorname{diag}(m_j)V_N^*
\preceq-\gamma_N I_\kappa.
$$

这个矩阵恰是合流观测

$$
A_N(j,l)=\frac{Y^{2N}}{((N-1)!)^2}
\partial_z^{N-1}\partial_{\bar w}^{N-1}K(\zeta_j,\zeta_l).
$$

因 $N\ge2$，常数核 $a$ 被消去；合流矩阵本身还不是 $\kappa$ 个普通点值的矩阵。

## 同一水平线上的互异普通点

取非零实步长 $s$，置 $k=N-1$，每个中心用 $N$ 点：

$$
\begin{aligned}
z_{j,l}&=p_j+ls+iY,\quad 0\le l\le k,&
C_{j,l}&=\frac{(iY)^N(-1)^l\binom{k}{l}}{k!s^k},\\
f_{j,s}(\lambda)&=\sum_{l=0}^k\frac{C_{j,l}}{z_{j,l}-\lambda}
=\frac{(iY)^N}{\prod_{l=0}^k(\zeta_j+ls-\lambda)}.
\end{aligned}
$$

最后的恒等式可在乘去全部分母后验证：在 $\lambda=\zeta_j+ls$，剩余分母乘积为 $(-1)^ll!(k-l)!s^k$，两侧分子相等。分子次数至多 $k$，而验证点有 $k+1$ 个，故恒等。又有 $\sum_lC_{j,l}=0$，所以常数核在有限差分中已精确消失。

将系数放入互不重叠的行块，得到 $\kappa\times\kappa N$ 矩阵 $C$。普通采样矩阵 $K_s$ 的压缩 $A_{N,s}=CK_sC^*$ 恰为 $f_{j,s}$ 的有号 Gram 矩阵。为控制误差，置

$$
\begin{aligned}
g_j(\lambda)&=\frac{Y}{|\zeta_j-\lambda|},&
D_j&=B_j+\sum_l\frac{m_lY^2}{(p_l-p_j)^2+Y^2},\\
D&=\sum_jD_j,&\eta&=\frac{N(N-1)|s|}{2Y}.
\end{aligned}
$$

所有平移分母的模至少为 $Y$，故 $|f_{j,s}|,|f_j|\le g_j$。逐项相减其余 $N-1$ 个倒数因子，利用

$$
\left|\frac1{d+ls}-\frac1d\right|
\le\frac{l|s|}{Y|d|},\quad d=\zeta_j-\lambda,
\qquad |f_{j,s}-f_j|\le\eta g_j,
$$

得到每个 Gram 乘积的差至多 $2\eta g_jg_l$。对正负支撑的总变差测度使用 Cauchy–Schwarz，不遗漏任何正尾部，便有

$$
\begin{aligned}
|v^*(A_{N,s}-A_N)v|
&\le2\eta\left(\sum_j|v_j|\sqrt{D_j}\right)^2
\le2\eta D\|v\|_2^2,\\
\|A_{N,s}-A_N\|_2&\le\frac{N(N-1)|s|D}{Y}=:E_s.
\end{aligned}
$$

同一可和控制也允许上述无穷 Gram 和的重排。取 $E_s<\gamma_N$；若 $\kappa>1$，还取 $|s|<\min_{j\ne l}|p_j-p_l|/(2N)$，使不同点块互不相交。块内由 $s\ne0$ 保证互异。所有 $\kappa N$ 点的虚部都**恰为 $Y$**，且

$$
CK_sC^*\preceq-\Gamma I_\kappa,\qquad
\Gamma=\gamma_N-E_s>0.
$$

因此 $C^*$ 为单射，其像是 $K_s$ 的 $\kappa$ 维负子空间。另一方面，每个普通矩阵均为半正定形式减去秩至多 $\kappa$ 的形式，负方向至多 $\kappa$ 个。故此无噪声矩阵恰有 $\kappa$ 个负特征值，单条固定水平线上的最大负指数也等于 $\kappa$。这是充分的 $\kappa N$ 点方案，不是最少点数结论；在亚纯典范商中，$m_j$ 是正整数极点深度；它改变权重，不增加独立支撑列。

## 精度代价、严格端点与规范边界

若普通矩阵的 Hermitian 误差逐项至多 $\epsilon$，每行系数的绝对和为

$$
L_{N,s}=\sum_l|C_{j,l}|
=\frac{Y^N2^{N-1}}{(N-1)!|s|^{N-1}}.
$$

压缩误差的每项至多 $\epsilon L_{N,s}^2$，算子范数至多 $\kappa\epsilon L_{N,s}^2$。因此

$$
\kappa\epsilon L_{N,s}^2<\Gamma
$$

保留至少 $\kappa$ 个负方向。任意噪声可在其余模式上产生额外负号，所以带噪矩阵不承诺负指数恰为 $\kappa$。缩小 $|s|$ 改善差分误差却放大采集噪声；固定高度下的定性恢复不等于统一稳定的有限测量算法。极点中心、分离量、完整质量界与负权重均是输入，不是此论证从未知响应中自动取得的数据。

一个完整无穷尾部的例子是 $p=0,m=Y=1$，正原子在 $\lambda_n=10n$，权重均为一。由 $n^{-2}\le[n(n-1)]^{-1}$（$n\ge2$）及望远镜求和，$\sum_{n\ge1}n^{-2}\le2$，故可取 $B=1/50$、$\delta=10$、$q=1/101$；$N=2$ 已给出 $\gamma_N=1-1/5050>0$。

阶数不能脱离正质量。只取一个负原子 $-m$ 位于 $p$、一个正原子 $M$ 位于 $p+d$（$d\ne0$），并令 $a=0$。此时

$$
q=\frac{Y^2}{d^2+Y^2},\qquad
J_N=-m+Mq^N.
$$

在 $M=mq^{-N}$ 时能量恰为零，严格裕量不可改为非严格条件。任给截止阶 $N_0$，取 $M\ge mq^{-N_0}$ 就让截至该阶的所有对角峰值能量非负，尽管负原子仍在。这只否定此峰值检验的不依赖质量的阶数界，不声称完整混合射流矩阵或所有小规模普通矩阵均为正。

零自由因子也受约束。$F(z)=e^{z^2}$ 无极点，但 $h=-F'/F=-2z$ 给出 $K=-2$，每条水平线上都有一个负方向；它不满足 $a\ge0$。实线性指数因子只改变可相消的实常数 $b$，二次指数则会改变 $a$。故不能把任意规范所生的负号都归给极点。

**无限极点集可以呈指数级微弱响应。** 上述证书不能去掉有限 $\kappa$ 假设及已取得的间隔、质量界。一个完整的手工反例是

$$
F_\omega(z)=\frac{\cos(\omega z)-1/2}{\cos(\omega z)+1/2},\qquad
h_\omega=-\frac{F_\omega'}{F_\omega},\qquad \omega>0.
$$

令 $\delta=\pi/(3\omega)$，其零点为 $\delta(6n\pm1)$，极点为 $\delta(6n\pm2)$，$n\in\mathbb Z$。它们均为实数、单重且互不重合：非实点处的余弦若为实数，其模必大于一；这些实根处的正弦则不为零。将标准增长阶为一的整函数的 Hadamard 因子按相反根配对，指数项抵消；偶性去掉剩余的一次指数。$F_\omega(0)=1/3$ 固定常数。因此这是没有非常数无零规范因子的典范商。其完整核在零点处带正单位质量，在极点处带负单位质量，并保留原实轴分母。倒数平方可和性保证配对对数导数与核差分合法。

对 $q=e^{i\omega z}$，直接求导得到

$$
\begin{aligned}
h_\omega(z)&=\frac{2i\omega q(1-q^2)}{1+q^2+q^4},\\
\sup_{\operatorname{Im}z\ge Y}|h_\omega(z)|&\le\frac{40}{11}\omega e^{-\omega Y},\\
\sup_{\operatorname{Im}z,\operatorname{Im}w\ge Y}|K_\omega(z,w)|&\le\frac{40}{11}\frac{\omega}{Y}e^{-\omega Y}.
\end{aligned}
$$

这里 $Y>0$ 且 $\omega Y\ge\log2$。事实上，$|q|\le1/2$ 给出 $|1+q^2+q^4|\ge11/16$ 与 $|1-q^2|\le5/4$；核界再用 $|z-\bar w|\ge2Y$。这些界覆盖该直线上方的所有实中心与所有点对，包含整个无限除子。

然而，对任意互异整数 $n_j$，令 $x_j=(2n_j+1)\pi/\omega$、$z_j=x_j+iY$。写 $r=e^{-\omega Y}$，则

$$
\begin{aligned}
b&=\frac{2\omega r(1-r^2)}{1+r^2+r^4}>0,\\
h_\omega(z_j)&=-ib,\qquad K_\omega(z_j,z_k)=-bP_{jk},\\
P_{jk}&=\frac{2i}{x_j-x_k+2iY}.
\end{aligned}
$$

矩阵 $P$ 严格正定：$P_{jk}=2\int_0^\infty e^{itz_j}\overline{e^{itz_k}}\,dt$，零 Gram 范数会迫使一个有限指数多项式恒为零。在 $t=0$ 处从零阶到点数减一阶的导数给出互异 $x_j$ 上可逆的 Vandermonde 系统。因此，同一条直线上存在任意大的严格负定点组。相反，格点 $x_j=2n_j\pi/\omega$ 给出 $h_\omega(z_j)=+ib$ 与 $K_\omega=+bP$：整个正相位格点集的每个有限点组均通过。平移半个周期即可反转惯性。这个格点集的 Blaschke 和收敛，并非唯一性结果使用的非 Blaschke 采样集。

对每个固定 $Y>0$ 及 $h,K$ 各自任意给定的正绝对误差容限，取充分大的 $\omega$，同一个中点记录 $(h_\omega/2,K_\omega/2)$ 就能同时符合这个无限指标模型与零响应模型。该记录在整个允许半平面上仍满足精确差商恒等式。因此，在这个不受上述限制的类别中，确定性有界噪声未必允许一致检测指标。反例随容限选择；每个固定成员都能在充分精度下区分。当 $\omega$ 增大时，间隔 $\delta$ 缩小，加权除子质量也没有统一界。它既不反驳带有已取得输入的有限 $\kappa$ 证书，也不反驳允许采样点逼近实除子的恢复，更不涉及独立随机噪声与平均化。


用于实际自对偶完备商之前，必须另证上述有号典范恒等式、实归一化、完整因子与实支撑条件，包括所需的伽马及平凡因子；正诱导通道或狄利克雷 GRH 不提供这些输入。本段没有证明实际 Artin 极点、Artin 全纯性、一般 Hecke／Dedekind／Artin GRH 或实际零点单重性，也不供应独立 RH 证明。回到正权重配对乘积，下面讨论的则是无穷精确读数何时确定全部重数。
