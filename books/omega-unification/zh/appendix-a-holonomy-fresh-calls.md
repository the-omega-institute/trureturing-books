# 等时路线输运读数的新鲜调用数

`MODEL / ARGUED` [G.12 的平均读数](appendix-a-actual-normal-frame-dynamics.md#ou-body-holonomy-ternary-readout)已把实际等时路线的曲率分离传入 TFT 三次信道。这里求区分同一对路线所需的新鲜普通调用数。结论是 $\Theta(a_T^{-6}\eta^{-4})$，校准两备择参数后还能得到精确的渐近常数。证明使用实际信道的精确公共模拟，只需原有的平均分离条件 $e_T=o(a_T^3\eta^2)$。

## 固定路线对与调用数定理 {#ou-body-holonomy-call-theorem}

沿用 G.12 的实际一次、两次正交路线及共同直达返回，固定 $X=1$、$M=Y=1/10$。在每个尺度 $\eta$ 固定登记的两备择 $G_1,G_2$。选已知正交单位向量 $v,w$，使 $n=v\times w=L^{-1}d/\|L^{-1}d\|$。固定容许的 $\lambda>0$，在前向复合 $XY^{-1}(S_jZ)$ 中取 $y_0=v,z_0=w$，即左系数 $x=\lambda w$、$y=\lambda v$、$z=\lambda w$，右相位仍全为 $\pi/2$。这些相位对两备择相同。设

$$
c_T=\frac{\lambda^3a_T^3}{8},\qquad b_j=w\times G_j^{\mathsf T}w,\qquad
\Delta_T=c_T\|b_2-b_1\|,\qquad u=\frac{b_2-b_1}{\|b_2-b_1\|}.
$$

每次调用独立重抽三个槽内的零点及偏移，返回一个已构造复合的作用。隐藏路线 $j\in\{1,2\}$ 在所有调用间不变。每个复合按 $Z,S_j,Y^{-1},X$ 构造，含一次前向自旋调用；$Y^{-1}$ 保留原有算术访问前提，观察者的接口是该复合信道。在登记基 $e_i$ 中，$(G_j^{\mathsf T}w)_i=\langle w,G_je_i\rangle$，故前向系数读数即可校准 $b_j$，无需逆输运调用。预算 $n$ 允许任意辅助系统、跨调用纠缠、自适应操作和至多 $n$ 次调用的停止规则。两备择参数的校准与隐藏路线身份的判别是两个实验，以下精确常数把校准视作已给数据，其成本在调用预算之外。

**定理（模型内书面推导）。** 当 $T\to\infty$、$\eta\downarrow0$ 且 $e_T=o(a_T^3\eta^2)$ 时，$\Delta_T=\Theta(a_T^3\eta^2)$。实际信道对有一个精确公共模拟，其独立隐藏符号的均值为 $\mp\Delta_T/(2s_T)$，其中 $s_T\to1$。它给出任意上述策略的有限样本成功率上界。

若校准了 $b_1,b_2$，令 $p_n$ 为最优等先验成功率，$\Phi_{\rm N}$ 为标准正态分布函数，则

$$
p_n\longrightarrow
\begin{cases}
1/2,&n\Delta_T^2\to0,\\
\Phi_{\rm N}(\sqrt\tau/2),&n\Delta_T^2\to\tau\in(0,\infty),\\
1,&n\Delta_T^2\to\infty.
\end{cases}
$$

固定 $0<\delta<1/2$ 时，等先验平均错误至多 $\delta$ 的最小预算满足

$$
n_{\min}(T,\eta,\delta)\sim
\frac{4[\Phi_{\rm N}^{-1}(1-\delta)]^2}{\Delta_T^2}.
$$

固定几何输入轴 $n$ 和输出分析轴 $v$ 已能达到同阶预算，无需校准 $u$。上述最优常数由输入轴 $u$ 及精确到 $o(\Delta_T)$ 的两均值中点达到。这里 $\Delta_T$ 是前向构造的间隙，不与第三槽共轭构造的范数间隙作数值等同。所有结论均保留 G.12 的理想登记输运和完整读数计时前提。预算计数独立重抽的复合普通调用，每个复合构造含一次前向自旋访问；它不计算完整物理耗时，也不比较直接路线或原始自旋观测的资源成本。

## 从实际几何得到秩一差值 {#ou-body-holonomy-call-scale}

**证明。** 实际 Riemann 法坐标中的联络系数为 $O(\eta)$，回路长度为 $O(\eta)$，沿回路积分给出 $G_j-I=O(\eta^2)$。由正交性，

$$
G_j+G_j^{\mathsf T}-2I=-(G_j-I)^{\mathsf T}(G_j-I)=O(\eta^4).
$$

因此 $\langle w,G_jv\rangle=A_{v,w}(G_j)+O(\eta^4)$。由 $(v\times w)\cdot(w\times G_j^{\mathsf T}w)=-v\cdot G_j^{\mathsf T}w$，G.12 的曲率展开给出已知常数 $k=XMY/(2\|L^{-1}d\|)>0$，并且

$$
\begin{aligned}
n\cdot(b_2-b_1)&=-\langle w,(G_2-G_1)v\rangle,\\
|n\cdot(b_2-b_1)|&=k\eta^2+o(\eta^2),\qquad
\|b_2-b_1\|=O(\eta^2).
\end{aligned}
$$

这同时给出范数的下界和 $\Delta_T$ 的阶。由 $[w]_\times[v]_\times^{\mathsf T}=-vw^{\mathsf T}$、$-w^{\mathsf T}G_j[w]_\times=b_j^{\mathsf T}$，有 $R_{G_j}=\lambda^3vb_j^{\mathsf T}/8$。记实际两量子比特平均信道为 $\Phi_j=\overline\Phi_{T,G_j}$，$\mathcal D_4=\mathcal D\otimes\mathcal D$。G.12 的一致公式化为

$$
\Phi_j=\mathcal D_4+c_T(\mathscr L_{v b_j^{\mathsf T}}\otimes\mathcal D)+\mathcal E_j,
\qquad
\sup_{A,\omega}\|(\mathcal E_j\otimes\operatorname{id}_A)(\omega)\|_1\le Ce_T.
$$

这里 $\mathscr L_R(I_2)=0$、$\mathscr L_R(\sigma(r))=\sigma(Rr)$，上确界遍历有限维辅助系统和输入态。故只需 $e_T=o(\Delta_T)$。

## 实际信道的精确公共模拟 {#ou-body-holonomy-call-simulator}

令 $\mathcal M=(\Phi_1+\Phi_2)/2$、$\mathcal B=(\Phi_2-\Phi_1)/\Delta_T$。对四维输入用归一化最大纠缠态定义 $J(\mathcal F)=(\mathcal F\otimes\operatorname{id})(|\Omega_4\rangle\langle\Omega_4|)$，其中 $|\Omega_4\rangle=\frac12\sum_{r=1}^4|r\rangle|r\rangle$，输出在前。于是 $J(\mathcal D_4)=I_{16}/16$。差值的主项在任意输入算子 $Z$ 上为

$$
(\mathscr L_{v u^{\mathsf T}}\otimes\mathcal D)(Z)
=\frac{\sigma(v)\otimes I_R}{4}
\operatorname{Tr}[(\sigma(u)\otimes I_R)Z].
$$

把最大纠缠态代入一致余项界，并用算子范数不超过迹范数，得到

$$
\begin{aligned}
J(\mathcal B)&=\frac{(\sigma(v)\otimes I_R)\otimes(\sigma(u)\otimes I_R)^{\mathsf T}}{16}
+O(e_T/\Delta_T),\\
\|J(\mathcal B)\|_{\rm op}&=1/16+o(1),\qquad
J(\mathcal M)=I_{16}/16+o(1).
\end{aligned}
$$

第一个矩阵的张量因子均为自伴酉矩阵。对充分小的尺度，定义

$$
s_T=\min\left(1,\frac{\lambda_{\min}(J(\mathcal M))}{\|J(\mathcal B)\|_{\rm op}}\right)>0,
\qquad \mathcal Q_\pm=\mathcal M\pm s_T\mathcal B.
$$

因此 $s_T\to1$，且 $J(\mathcal Q_\pm)\ge0$。$\mathcal M$ 保迹，$\mathcal B$ 的输出迹恒为零，故 $\mathcal Q_\pm$ 都是完全正保迹信道。令 $q_T=\Delta_T/(2s_T)<1$，$h_1=-1$、$h_2=1$，有精确恒等式

$$
\Phi_j=\frac{1+h_jq_T}{2}\mathcal Q_+
+\frac{1-h_jq_T}{2}\mathcal Q_-.
$$

在任意策略中逐次代入此模拟。给定 $n$ 个独立符号，所有后续量子操作、测量记录和最终态都由同一个与 $j$ 无关的信道产生。停止规则可补入未使用的符号。由迹距离收缩和二元判别公式，

$$
p_n\le\frac12\left[1+\operatorname{TV}\left(\operatorname{Bin}\left(n,\frac{1-q_T}{2}\right),
\operatorname{Bin}\left(n,\frac{1+q_T}{2}\right)\right)\right].
$$

序列给定正号数后的条件分布在两备择下都均匀，故可写成二项分布。此式对每个满足上述正性条件的有限 $(T,\eta,n)$ 精确成立，对任意 $n$ 都无需 $ne_T\to0$。其有限样本结论是上界，从一次实际调用恢复模拟符号需要额外的可提取性。公共模拟和自适应数据处理采用 [Wilde、Berta、Hirche 与 Kaur，§VII.2，式 (239)–(249) 及图 4](https://arxiv.org/html/1808.01498#S7.SS2)的环境参数化信道方法。

## 校准读出与正态极限 {#ou-body-holonomy-call-power}

每次在左边输入 $(I_2+\sigma(u))/2$，右边输入任意固定态，再测量 $\sigma(v)\otimes I_R$。实际独立符号的均值为

$$
m_j=c_T b_j\cdot u+O(e_T)\to0,\qquad
m_2-m_1=\Delta_T+O(e_T)=\Delta_T(1+o(1)).
$$

因此对两个参数 $(1+m_j)/2$ 的二项分布，最优计数检验给出 $p_n$ 的下界。校准的 $b_j$ 预测中点 $c_T(b_1+b_2)\cdot u/2$，误差为 $O(e_T)=o(\Delta_T)$。以该中点为样本均值阈值即可达到以下极限。

为同时处理上、下界，考虑符号均值为 $m\pm d/2$ 的一般一对分布，其中 $m\to0$、$d\to0$、$d>0$。单个符号 $b\in\{-1,1\}$ 的对数似然比为

$$
\log\frac{1+(m+d/2)b}{1+(m-d/2)b}
=\frac{d(b-m)}{1-m^2}+O(d^3).
$$

余项在 $|m|\le1/2$、充分小的 $d$ 上一致。若 $nd^2\to\tau\in(0,\infty)$，则 $nd^3\to0$。独立有界符号的中心极限定理使总对数似然比分别趋于 $N(-\tau/2,\tau)$ 和 $N(\tau/2,\tau)$。阈值零的两个条件错误都趋于 $1-\Phi_{\rm N}(\sqrt\tau/2)$。该论证也给出中点阈值的相同极限，$o(d)$ 的中点误差在标准化后趋于零。这是[第 15 章重复普通调用的 Bernoulli 证明](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias)在移动中点下的应用。

当 $nd^2\to0$，单次分布的 $\chi^2$ 散度为 $d^2/[1-(m-d/2)^2]$，乘积分布的散度为 $(1+\chi^2)^n-1\to0$，故最优成功率趋于 $1/2$，包括有界 $n$。模拟符号的均值差为 $2q_T=\Delta_T/s_T\sim\Delta_T$，实际读出均值差也为 $\Delta_T(1+o(1))$。两个二项界遂给出零及有限正 $n\Delta_T^2$ 极限。

当 $n\Delta_T^2\to\infty$，对任意固定 $A>0$，只用前 $\lfloor A/\Delta_T^2\rfloor$ 次实际读出，成功率趋于 $\Phi_{\rm N}(\sqrt A/2)$。令 $A\to\infty$ 得到成功率趋于一。最后取 $C_\delta=4[\Phi_{\rm N}^{-1}(1-\delta)]^2$，在 $\lfloor(C_\delta\pm\varepsilon)/\Delta_T^2\rfloor$ 两预算处应用有限正极限，其中 $0<\varepsilon<C_\delta$。较小预算不能达到目标，较大预算的固定读出能够达到。由最优成功率随预算单调及 $\varepsilon\downarrow0$，得到所述最小预算。

对 $\delta\ge1/2$，零次调用足够。对 $\delta=0$，在上述有限尺度模拟成立且 $q_T<1$ 时，每个有限符号序列在两备择下都有正概率，其总变差严格小于一，故任何有限预算都不足。正态曲线及常数描述联合渐近极限，有限样本保证由两个二项界给出。

## 固定几何分析轴达到同阶预算 {#ou-body-holonomy-call-fixed-axis}

把输入轴改为已知 $n=v\times w$，仍测量 $v$。令 $g_T=c_Tk\eta^2=\Theta(\Delta_T)$。由已证的横向投影和一次接合的 $A_{v,w}(G_1)=o(\eta^2)$，实际均值满足

$$
\mu_1=-c_T\langle w,G_1v\rangle+O(e_T)=o(g_T),\qquad
|\mu_2|=g_T+o(g_T).
$$

若样本均值的绝对值大于 $g_T/2$，判为两次接合，否则判为一次接合。对充分小的尺度，$|\mu_1|\le g_T/4$ 且 $|\mu_2|\ge3g_T/4$。符号的 Hoeffding 界把每个条件错误控制在 $2\exp(-ng_T^2/32)$ 以内，故固定 $\delta>0$ 时 $O(\Delta_T^{-2})$ 次调用足够。公共模拟给出任意策略的 $\Omega(\Delta_T^{-2})$ 下界。此检验仅用已知几何幅度，无需两均值中点或 $u$ 的校准。

这里的增量是对 G.12 的实际等时信道构造 Choi 正的精确公共模拟，进而在平均分离条件下得到自适应下界。环境参数化模拟、Bernoulli 正态极限与第 15 章的预算夹逼提供已有方法。结合零点计数 $a_T\asymp1/\log T$，本读数的调用阶为 $(\log T)^6\eta^{-4}$。复合的物理构造成本及完整操作日程仍由 G.12 的接口假设负责。
