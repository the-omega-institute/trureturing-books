# 通过区间空置的无标签间距重建 {#ou-zeta-unlabelled-void-recovery}

使用固定充分窄的正带宽 $\epsilon$ 下的[准确无标签纵坐标实验](appendix-g-paired-reciprocity-spectral-bands.md#ou-zeta-joint-gap-unlabelled-estimator)，其中独立均匀尺度 $x\in[a,b]$，并取归一化预解权重。置 $D=T\log T/(2\pi)$、$\ell=T^{-1/2}$、$\rho_T(h)=1+\log(h/(2\pi))/\log T$。允许实验扩大正紧区间上的未知有限出现项谱含重复点。假设从 $D\rho_T(h)\,dh$ 的共同累计计数偏差为 $O(\log T)$，最大相继缩放纵坐标间距为 $O(1/T)$（包括目标后继点），且格归一化联合目标 $\mu_T$ 的二阶间距矩具有共同界 $M$。目标的 $x$ 为均匀分布，条件间距为单位均值，格长与 $\ell$ 同阶，如[有限高度输运](appendix-g-arc-body-reflection-quotient.md#ou-zeta-finite-height-gap-transfer)所述。

对 $N$ 个独立准确无标签样本，若
$$
 \log_+(D/N)=o(\sqrt{\log D}),\qquad \log_+(v)=\max(0,\log v),
$$
则期望联合 $W_1$ 意义下一致重建成立。例如每个固定 $0<\alpha<1/2$ 下，$N=D\exp(- (\log D)^\alpha)$ 已足够。定理允许任意小的正间距及重复出现项。其计数及矩的输入囊括冻结经典 RH 定理下的实际有限高度零点目标。准确样本接入如前所述。

## Poisson 稀疏化及空区间测试

使用前述无标签定理的已知逐出现项边际 $q_T(h)$。在每个谱带区间分部积分，将其 $O(1)$ 归一化误差替换为 $O(\log T)$，得到实际归一化 $D C_\rho(x)+O(\log T)$，其中 $C_\rho(x)\asymp\sqrt\epsilon$。在 $x$ 上积分已知权重得到实际逐出现项边际 $p_T(h)=q_T(h)(1+O(\log T/(D\sqrt\epsilon)))$。在目标区间及充分小的固定邻域中，存在已知 $c>0$ 使 $q_T(h)\ge c/D$：由前一定理的固定窄带和边缘条件，两个谱带分量中至少一个与尺度区间具有长度与 $\sqrt\epsilon$ 同阶的交集。这些估计对共用同一坐标的出现项亦成立。

独立抽取 $P\sim\operatorname{Pois}(N/2)$，使用前 $P$ 个观测，并在 $P>N$ 时返回固定单位间距律。由 Poisson Chernoff 界，后一事件的概率为 $O(e^{-c_1N})$。在与无限序列的耦合中，$P$ 个观测形成 Poisson 点测度。以概率 $\lambda/((N/2)q_T(h))$ 保留每个目标邻域内样本，其中 $\lambda=\min(1,cN/(2D))$，而舍去邻域外样本。该概率至多为一。对邻域内区间，稀疏计数 $Y$ 服从 Poisson 律，若区间为空则均值 $u=0$，否则充分大 $T$ 下 $\lambda m/2\le u\le2\lambda m$，其中 $m$ 为含重数的实际计数。不交区间的计数独立。

令 $H_T(h)=D\int_{h_{\rm left}}^h\rho_T(z)\,dz$ 为计数钟，置 $z=H_T(h)$。对每个固定 $s>0$，从目标出发的区间 $(z,z+s]$ 在充分大 $T$ 下位于邻域内。计数偏差把其出现项数界为 $B_T=\lceil C_s\log D\rceil$，其中具有已知共同常数。因此 $u$ 或为零，或属于 $[a_0,U]$，其中 $a_0=\lambda/2$、$U=2\lambda B_T$。置
$$
 P_k(u)=\frac{T_k((2u-U-a_0)/(U-a_0))}{T_k(-(U+a_0)/(U-a_0))}=\sum_{j=0}^k c_j u^j,
$$
其中 $T_k$ 是第一类 Chebyshev 多项式。有 $P_k(0)=1$。因分母绝对值为 $\cosh(k\operatorname{arcosh}(1+2/(4B_T-1)))\ge\tfrac12e^{c_2 k/\sqrt{B_T}}$，多项式在 $[a_0,U]$ 上由 $2e^{-c_2 k/\sqrt{B_T}}$ 控制。对 $0\le j\le k$ 定义 $f_k(j)=j!c_j$，其余为零。对于 Poisson 计数，$\mathbb E f_k(Y)=e^{-u}P_k(u)$。空区间时其期望为一；每个非空区间在全部允许的连续均值范围中，其期望绝对值至多为 $2e^{-c_2k/\sqrt{B_T}}$。

当复数 $|u|=U$ 时，$T_k$ 的仿射自变量模至多为 $(3U+a_0)/(U-a_0)\le5$。$T_k$ 的递推在此圆盘上将其界为 $12^k$。分母模至少为一，故 Cauchy 估计给出 $|c_j|\le12^k U^{-j}$ 及
$$
 \|f_k\|_\infty\le12^k\max(1,k/U)^k.
$$
记 $L_D=\log D$ 及 $b_D=1+\log(1/\lambda)+\log(2+L_D)=o(\sqrt{L_D})$。取最小为一的 $k=\lfloor\sqrt{L_D}\sqrt{\sqrt{L_D}/b_D}\rfloor$。则 $k/\sqrt{B_T}\to\infty$ 且 $k(1+\log_+(k/U))=o(L_D)$，因为充分大 $D$ 下 $k\le L_D$ 且该对数为 $O(b_D)$。因此偏差一致趋零，且 $\|f_k\|_\infty=D^{o(1)}$。

## 空置积分与间距律

对 $[a,b]$ 上有界 Lipschitz 函数 $\phi$ 及固定 $s\ge0$，定义 $L_{\phi,s}(\mu)=\int\phi(x)(g-s)_+\,\mu(dx,dg)$。由条件单位均值，$s=0$ 时此值已知。对正的 $s$ 置
$$
 V_T(\phi,s)=\frac1{b-a}\int_{\sqrt a}^{\sqrt b}2h\phi(h^2)\mathbf1_{\{(H_T(h),H_T(h)+s]\text{ 空}\}}\,dh.
$$
用相应稀疏样本计数的 $f_k$ 替换空置指示量，得到 $\widehat V_T$。因有限观测多重集定义可测的阶梯计数函数，该随机积分可测。在钟坐标下，其权重在长度 $O(D)$ 的区域内由 $C\|\phi\|_\infty/D$ 控制。一致多项式估计将偏差界为 $C\|\phi\|_\infty e^{-c k/\sqrt{B_T}}$。起始钟相差超过 $s$ 的区间计数独立，重叠区间的协方差由 $4\|f_k\|_\infty^2$ 控制。由 Fubini 得
$$
 \operatorname{Var}(\widehat V_T)\le C_{\phi,s}\|f_k\|_\infty^2/D=D^{-1+o(1)}.
$$
因此在无限序列的 Poisson 耦合中，估计在平均绝对误差意义下一致收敛至真实空置积分。

将该积分与 $L_{\phi,s}(\mu_T)$ 比较。至多两个部分边界格的尺度质量为 $O(\ell)$，其空置及条件止损平均值均至多为一。在完整格 $A$ 上，令 $H_A=D\int_A\rho_T$、$w_A=|A^2|/(b-a)$，并令 $x_A$ 为其中点的平方。钟积分权重与 $\phi(x_A)w_A/H_A$ 相差 $O_\phi(\ell/D)$，故总误差为 $O_\phi(\ell)$。格内空置长度为从格内出发的相继钟间距 $l_j=H_T(h_{j+1})-H_T(h_j)$ 的 $(l_j-s)_+$ 之和，误差来自跨越两个边界的间距部分。由最大间距界，其总大小为 $O(\log T)$。重复纵坐标的钟间距为零，贡献零长度。因此除以 $H_A\asymp D\ell$ 后的误差为 $O(\log T/(D\ell))$。

计数为 $n_A=H_A+O(\log T)$。由望远镜求和，格内 $D$ 缩放纵坐标间距的均值为 $m_A=D(|A|+O(1/T))/n_A$，包括重数。中值定理和 $\rho_T$ 的光滑性说明 $D(h_{j+1}-h_j)/m_A$ 与 $l_j$ 的相对差为 $O(\ell+\log T/(D\ell))$，包括零间距的等号。因格内出发的钟间距总和为 $H_A+O(\log T)$，平均绝对差具有同一阶。应用 Lipschitz 映射 $(g-s)_+$，以 $n_A$ 替换 $H_A$，并使用有界一阶均值在格内以 $\phi(x)$ 替换 $\phi(x_A)$，再按权重 $w_A$ 求和。由此每个固定测试下 $V_T(\phi,s)=L_{\phi,s}(\mu_T)+o(1)$ 一致成立。

## 包括零间距原子的一致性

$[a,b]\times[0,\infty)$ 上具有均匀 $x$ 边际、整体单位平均间距及二阶间距矩至多为 $M$ 的概率律形成 $W_1$ 紧集 $\mathcal C$。这来自间距坐标的紧性及一致可积性与二阶矩下半连续性。目标属于此集。取可数族 $L_j=L_{\phi_j,s_j}$，其中 $s_j$ 为非负有理数，$\phi_j$ 来自可数稠密 Lipschitz 族（所有配对）。由于至多线性增长，每个泛函在 $\mathcal C$ 上连续。它们分离概率律：由对 $s$ 的连续性将相等扩展至所有 $s\ge0$，而 $L_{\phi,s}$ 对 $s$ 的右导数等于 $-\int\phi(x)\mathbf1_{g>s}\,d\mu$。这确定各正尾部的联合测度，包括 $s=0$。已知 $x$ 边际遂确定零间距处的质量。

度量 $d_{\mathcal C}(\mu,\nu)=\sum_{j\ge1}2^{-j}\min(1,|L_j(\mu)-L_j(\nu)|)$ 因连续性与分离性，在此紧集上诱导 $W_1$ 拓扑。选择确定的有限 $W_1$ 的 $1/T$ 网，并在网上极小化前 $\lfloor T\rfloor$ 个泛函估计的有限加权截断偏差和，采用固定平局规则。对尚不具备固定 $s$ 区间界或邻域的泛函使用任意固定统计量。每个固定指标的期望截断偏差一致趋零，任意固定指标之后的加权尾部由其几何权重控制。有限网的逼近误差亦由紧性及连续性一致趋零，由三角不等式和极小化得 $\mathbb E d_{\mathcal C}(\widehat\mu,\mu_T)\to0$ 一致成立。逆度量的一致连续性及有界 $W_1$ 直径，遂提升至所述期望 $W_1$ 一致性。在 $P>N$ 时返回固定单位间距律；与无限序列耦合只在此指数小的事件上不同，且损失有界。这完成充分样本量定理。
