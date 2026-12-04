# 正核 Nyman 误差的完整逆夹逼 {#sec-appm-nyman-positive-kernel-certificates}

[变号核的积分绝对系数方法](appendix-m-nyman-signed-kernel-certificates.md)保留符号变化的代价。这里转向另一个几何问题：共享核重新为正后，怎样同时控制锚点误差、有限 Gram 尾部及两者的混合项？十六函数的完整逆夹逼、十七函数的精度障碍与修复、十八至十九函数的绝对行和尾界，以及二十函数的端点障碍与三次倒数修复构成同一条论证链。正核只控制锚点能量；完整方向误差还须独立证明，即使余数周期没有变化。

以下均为**手工推导，未在 Lean 中形式化**。沿用前页逐因子证明的 $P_k,R_k,S_{15},H_{15}^{\pm}$、求积核 $K$ 及多项式 $G^{\pm}$；[完整定义与倒数界](appendix-m-nyman-signed-kernel-certificates.md#sec-appm-nyman-k14-signed-kernel)是本页的解析输入。每个维数及每种包络都重新定义中点，旧证书与障碍保留各自对象。这些固定维数的估计不证明维数增长时的 Nyman 密度、零点单重性或独立 RH 路线；推导不使用另行冻结的经典 RH 定理。


二十一函数中重新出现的点态变号核、仍小于一的整个误差盒锚点界与完整端点障碍，见[积分符号代价的对照](appendix-m-nyman-signed-kernel-certificates.md#sec-appm-nyman-k21-signed-obstruction)。其[三次倒数修复](appendix-m-nyman-signed-kernel-certificates.md#sec-appm-nyman-k21-cubic-certificate)保留核的符号变化，却把每个 $M\ge21$ 的完整平方方向误差界压到 $0.98869819$ 以下。两处对照均保留本页各自中点下的全部证明。

## M.8.7.6 十六函数：在完整逆矩阵夹逼中保留混合项 {#sec-appm-nyman-k16-complete-sandwich}

加入第十六个函数后，首截止核重新处处为正，但把锚点能量与 Gram 尾项分别估计仍会损失精度。更有效的做法是在同一个有限逆矩阵夹逼中展开完整误差，让中点与尾项的相互作用保留下来。下面对每个整数 $M\ge16$、每个允许的可测共享误差给出完整平方方向误差小于 $24/25$ 的证书。这是**手工推导，未在 Lean 中形式化**。

### M.8.7.6.1 新空间、周期与全部三十个矩

现在令 $Tc=\sum_{k=1}^{16}c_k\rho_k$，$a_k=1/k$，$Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le16$。在这个新空间中重新定义

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{16},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\lim_{M\to\infty}A_M,\\
\mathsf J_M&=A_M^{-1},&
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
B&=\sum_{k=2}^{16}\left(\frac{k-1}{k}\right)^2<\frac{10823}{1000},&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

这些恒等式仍由开单元上的直接积分与望远镜求和给出。留数向量有界，故相关积分及级数收敛。首十五个留数向量线性无关：一个线性关系的坐标十六先给出 $\sum_jjc_j=0$，其余坐标给出 $\sum_j\lfloor j/k\rfloor c_j=0$；从坐标十五降到二依次消元，最后消去 $c_1$。所以 $A_M$ 恰在 $M\ge16$ 时正定。

保留[前页已经逐因子证明的](appendix-m-nyman-signed-kernel-certificates.md) $S_{15}$、$H_{15}^{\pm}$、$P_k$ 与 $R_k$，新增

$$
\begin{aligned}
\Phi_{16}&=1+x^8,&S_{16}&=S_{15}\Phi_{16}=\prod_{d=2}^{16}\Phi_d,&
Q_k&=R_kS_{16}/P_k\quad(2\le k\le16),\\
z_{16}&=(1-x^8)/2\in[0,1/2],&
h_{16}^-&=(1+z_{16})/2,&h_{16}^+&=h_{16}^-+z_{16}^2,\\
\Phi_{16}h_{16}^-&=1-z_{16}^2,&
\Phi_{16}h_{16}^+-1&=x^8z_{16}^2\ge0,\\
H_{16}^{\pm}&=H_{15}^{\pm}h_{16}^{\pm},&
H_{16}^-&\le1/S_{16}\le H_{16}^+.
\end{aligned}
$$

每个 $P_k$ 整除 $S_{16}$，而后者整除 $P_{720720}$，因为 $720720=\operatorname{lcm}(1,\ldots,16)$，且所有割圆根都是单根。$S_{16}$ 的次数为 $79$，每个 $Q_k$ 的次数为 $78$，且 $S_{16}(0)=1$、$S_{16}(1)=720720$。因此共同周期与分母都已经改变。

锚点仍满足 $q=\int_0^1Q(x)K(x)/S_{16}(x)\,dx$。使用[前页已经证明](appendix-m-nyman-signed-kernel-certificates.md)、包括连续端点的复合求积界及 $G^{\pm}$，重新定义

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{16}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{16}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,\\
\mathcal C&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

这里 $L\le K(t^4)/S_{16}(t^4)\le U$，完整 Jacobian 为 $4t^3$。$D,m$ 的次数均为 $1015$，三十个矩的被积多项式次数至多为 $1330$。逐单项式积分明确给出十五个宽度矩和十五个中点矩；没有沿用十五函数的数值中点。在 $D>0$ 处取 $\xi=(K(t^4)/S_{16}(t^4)-m)/D$，在其余处取零，便证明真实误差 $q-\widehat q\in\mathcal C$。

### M.8.7.6.2 整平方正性与完整二次型

使用次数七十八的 Bernstein 基与七十九个正质量：

$$
\begin{aligned}
\beta_i(x)&=\binom{78}{i}x^i(1-x)^{78-i},&Q&=Z\beta,\\
Z_{ki}&=\sum_{r\le i}[x^r]Q_k\frac{\binom{i}{r}}{\binom{78}{r}},&
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt,\\
e&=Z\eta,&|\eta_i|&\le\omega_i,&b&=Z\omega\quad(e\in\mathcal C).
\end{aligned}
$$

因为 $D(0)>0$ 且连续，所有 $\omega_i$ 均严格为正。精确有理计算给出整个系数矩阵的正性，而不仅是一个正角点：

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{16}Z)_{ij}&=2,&
q_0&=(1/k)_{k=2}^{16},&q_1&=((k-1)/(2k))_{k=2}^{16},\\
q_0^{\top}\mathsf J_{16}q_1&=\frac{103}{2145},&
Q(0)^{\top}\mathsf J_{16}Q(1)&=34608,\\
0.83207524&<b^{\top}\mathsf J_{16}b<0.83207526<1.
\end{aligned}
$$

所以非负 Bernstein 基、Fubini 与 $|\xi|\le1$ 给出每个 $e\in\mathcal C$ 的 $e^{\top}\mathsf J_{16}e\le b^{\top}\mathsf J_{16}b$。同样的论证适用于下面明确核对为正的其他截止；它不假定所有截止的核都为正。

约束 $a^{\top}c=1$ 仍是仿射归一化。配方给出唯一的最小方向，以及对任意实误差向量定义的完整二次型：

$$
\begin{aligned}
w_*&=T(e_1-Z_0A^{-1}q),&y_M&=\mathsf J_M\widehat q,&r_M&=e_1-Z_0y_M,\\
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

只有最后一行使用真实锚点来识别 $w_*$。对其他允许误差，以下估计只控制完整二次型。

### M.8.7.6.3 有限逆矩阵夹逼保留全部混合项

对任意 $N\ge16$，有 $A_N\preceq A\preceq A_N+(B/N)I$ 及 $A^{-1}\preceq\mathsf J_N$。先展开，再分别使用这两个半正定序界。令 $y_N=\mathsf J_N\widehat q$、$d_M=y_M-y_N$，得到

$$
\begin{aligned}
\mathcal F_M(e)
 &=y_M^{\top}Ay_M-2y_M^{\top}(\widehat q+e)
   +(\widehat q+e)^{\top}A^{-1}(\widehat q+e)\\
 &\le d_M^{\top}A_Nd_M+\frac BN\lVert y_M\rVert^2
      -2d_M^{\top}e+e^{\top}\mathsf J_Ne.
\end{aligned}
$$

这是对每个实向量 $e$ 成立的完整展开，不要求矩阵可交换。若选定截止的整个共享核为正，置 $E_N=b^{\top}\mathsf J_Nb$，并把线性项写成 Bernstein 质量的绝对和，就得到

$$
\mathcal F_M(e)\le E_N+d_M^{\top}A_Nd_M
 +\frac BN\lVert y_M\rVert^2
 +2\sum_{i=0}^{78}\omega_i\left|(Z^{\top}d_M)_i\right|
 \qquad(e\in\mathcal C).
$$

此界不要求常符号误差最大化完整二次型。取 $N=4096$，精确有理比较给出

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{4096}Z)_{ij}&>\frac{187}{100},&
E_{4096}&<\frac{76704}{100000},\\
C'_M&:=\frac{76704}{100000}+d_M^{\top}A_{4096}d_M
 +\frac B{4096}\lVert y_M\rVert^2
 +2\sum_{i=0}^{78}\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<C'_M<\frac{24}{25}
 \quad(16\le M\le511,\ e\in\mathcal C),\\
0.95937989&<C'_{16}<0.95937990<\frac{24}{25}.
\end{aligned}
$$

全部 $496$ 个有限比较都成立，唯一的最大充分预算在 $M=16$。这些截止的 $Z^{\top}d_M$ 均逐项非负，故绝对和也等于 $b^{\top}d_M$；保留一般绝对和公式可以清楚看见每个变号的代价。有限预算可用[前页的秩一递推](appendix-m-nyman-signed-kernel-certificates.md)精确复算，不主张实际误差单调。

在同一个中点与同一个误差集合上，较粗的变分预算也满足

$$
\mathcal F_M(e)<\frac{8321}{10000}
 +y_M^{\top}(A_{1024}-A_M)y_M
 +\frac B{1024}\lVert y_M\rVert^2<\frac{249}{250}
 \quad(16\le M\le511,\ e\in\mathcal C).
$$

这组预算的峰值在 $M=18$，位于精确有理区间 $(0.99555624,0.99555625)$。完整夹逼将同一方向族的充分保证收紧到 $24/25$；两种预算峰值的位置都不是实际误差达到最大值的断言。

### M.8.7.6.4 一个逆序夹逼覆盖全部无限截止

对无限尾部使用前面已经证明的变分界 $\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M$。只需在一个选定截止证明核正性，再通过逆序控制所有后续截止。有限有理计算给出

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\frac{15}{8},&
b^{\top}\mathsf J_{512}b&<\frac{769}{1000},\\
L_0&=(A_{8192}+(B/8192)I)^{-1},&\mathcal D_0&=\mathsf J_{512}-L_0,\\
L_0&\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512},&
0&\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0,\\
\lVert\mathsf J_{512}\widehat q\rVert^2&<\left(\frac{77}{50}\right)^2,&
\operatorname{tr}\mathcal D_0&<235,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{493}{100000}.
\end{aligned}
$$

矩阵序界对 $M\ge512$ 成立。半正定矩阵的迹界给出 $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$，因此

$$
\begin{aligned}
\lVert\Delta_M\widehat q\rVert^2
 &<235\cdot\frac{493}{100000}<\left(\frac{27}{25}\right)^2,\\
\lVert y_M\rVert&<\frac{77}{50}+\frac{27}{25}=\frac{131}{50},\\
\mathcal F_M(e)&<\frac{769}{1000}
 +\frac{10823}{1000M}\left(\frac{131}{50}\right)^2\\
 &\le\frac{1170053503}{1280000000}<\frac{23}{25}<\frac{24}{25}<1
 \quad(M\ge512,\ e\in\mathcal C).
\end{aligned}
$$

这里 $e^{\top}\mathsf J_Me\le e^{\top}\mathsf J_{512}e\le b^{\top}\mathsf J_{512}b$ 只使用逆序和选定截止的整平方核正性。结合有限预算，便得到每个整数 $M\ge16$、每个 $e\in\mathcal C$ 的完整二次型小于 $24/25$。真实锚点的集合归属再给出实际平方方向误差界。

两种精确算法交叉核对了全部三十个矩、七十九个正质量、三个选定截止的整个核、全部 $496$ 个有限预算及无限尾部夹逼。第一种按幂基积分，使用 Gaussian 求逆与秩一递推；第二种从十六个有理节点恢复核因子，以三百二十九个有理 Newton 节点积分次数至多 $328$ 的 $x$ 多项式，使用移位矩 $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$，并从七十九个节点恢复 $Q_k$ 与 Bernstein 基。另行进行的正 LDL 求解残差严格为零，并在 $M=16,18,511$ 核对展开式与未展开式完全相等。这是同一计算者使用两种算法，既不是独立评审，也不是 Lean 验证；可积性、真实误差的集合归属与矩阵序论证仍由手工证明负责。

这个固定十六函数证书改善的是同一中点上的充分保证。它不比较十五函数与十六函数的实际误差，不证明维数增长时误差趋零、Nyman 密度、零点单重性或独立 RH 证明；推导没有使用另行冻结的经典 RH 定理。

## M.8.7.7 十七函数：正核仍有七阶包络障碍 {#sec-appm-nyman-k17-seventh-order-obstruction}

十六函数的成功证书并不自动延伸到下一个维数。十七函数的整个首截止核仍为正，但新增因子的七阶倒数包络允许两个常符号误差，使完整方向二次型都大于一。这是**手工推导，未在 Lean 中形式化**。障碍针对指定中点及其允许误差集合；它不下界真实锚点处的误差。

### M.8.7.7.1 新周期、七阶倒数与全部三十二个矩

现在取 $Tc=\sum_{k=1}^{17}c_k\rho_k$，$a_k=1/k$，$Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le17$。在这个新空间中重新定义

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{17},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\lim_{M\to\infty}A_M,\\
\mathsf J_M&=A_M^{-1},&
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
B&=\sum_{k=2}^{17}\left(\frac{k-1}{k}\right)^2,&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

开单元上的积分与望远镜求和再次给出这些恒等式和尾界。留数向量有界，故各级数与积分收敛。首十六个向量线性无关：坐标十七先给出 $\sum_jjc_j=0$，其他坐标再给出 $\sum_j\lfloor j/k\rfloor c_j=0$；从坐标十六降到二依次消去系数，最后得到 $c_1=0$。因此 $A_M$ 恰在 $M\ge17$ 时正定。

保留上面已完整指定的 $S_{16}$、$H_{16}^{\pm}$、$P_k$、$R_k$ 与 $G^{\pm}$，只增加下列因子及其七阶界：

$$
\begin{aligned}
S_{17}&=S_{16}P_{17}=\prod_{d=2}^{17}\Phi_d,&
Q_k&=R_kS_{17}/P_k\quad(2\le k\le17),\\
z_{17}&=1-P_{17}/17\in[0,16/17],&
h_{17}^-&=\frac1{17}\sum_{j=0}^{7}z_{17}^j,&
h_{17}^+&=h_{17}^-+z_{17}^8,\\
P_{17}h_{17}^-&=1-z_{17}^8,&
P_{17}h_{17}^+-1&=(P_{17}-1)z_{17}^8\ge0,\\
H_{17}^{\pm}&=H_{16}^{\pm}h_{17}^{\pm},&
H_{17}^-&\le1/S_{17}\le H_{17}^+.
\end{aligned}
$$

因此原有选择仍为 $\ell_{13}=7$、$\ell_{11}=3$ 与 $\ell_3=\ell_4=\ell_5=\ell_7=1$，新增选择为 $\ell_{17}=7$。每个 $P_k$ 整除 $S_{17}$，后者整除 $P_{12252240}$；周期为 $12252240=\operatorname{lcm}(1,\ldots,17)$。$S_{17}$ 次数为 $95$，每个 $Q_k$ 次数为 $94$，且 $S_{17}(0)=1$、$S_{17}(1)=12252240$。商中的因子在 $[0,1]$ 上为正，故各 $Q_k\ge0$。上下倒数乘积的次数分别为 $283$ 与 $378$。

锚点积分仍由非负留数生成级数给出。使用已经证明的复合求积界及其连续端点，重新定义整个中点和宽度：

$$
\begin{aligned}
q&=\int_0^1\frac{Q(x)K(x)}{S_{17}(x)}\,dx,\\
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{17}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{17}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,\\
\mathcal C&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

这里 $L\le K(t^4)/S_{17}(t^4)\le U$，完整 Jacobian 为 $4t^3$。$D,m$ 的次数均为 $1527$，三十二个矩的被积多项式次数至多为 $1906$。逐单项式积分重新指定全部十六个宽度矩与十六个中点矩，未沿用十六函数的数值中点。取 $D>0$ 处的 $\xi=(K(t^4)/S_{17}(t^4)-m)/D$，其余处取零，便得 $q-\widehat q\in\mathcal C$。常值选择 $\xi=-1,+1$ 同样说明 $-b,+b\in\mathcal C$。

### M.8.7.7.2 正性只控制锚点能量

在九十四次 Bernstein 基上展开，并积分每个基函数的质量：

$$
\begin{aligned}
\beta_i(x)&=\binom{94}{i}x^i(1-x)^{94-i},&Q&=Z\beta,\\
Z_{ki}&=\sum_{r\le i}[x^r]Q_k\frac{\binom{i}{r}}{\binom{94}{r}},&
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt
 \quad(0\le i\le94),\\
b&=Z\omega,&e&=Z\eta,&|\eta_i|&\le\omega_i\quad(e\in\mathcal C).
\end{aligned}
$$

$D\ge0$ 连续且 $D(0)>0$，各基函数在开区间内为正，故全部九十五个质量严格为正。精确有理计算给出整个系数矩阵的界：

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{17}Z)_{ij}&=2,\\
1.45490446&<b^{\top}\mathsf J_{17}b<1.45490447,\\
e^{\top}\mathsf J_{17}e&\le b^{\top}\mathsf J_{17}b
 \qquad(e\in\mathcal C).
\end{aligned}
$$

最后一行来自非负 Bernstein 基、Fubini 与 $|\xi|\le1$，两个常符号端点均取等号。这个锚点能量已经大于一，但它单独不能下界完整方向误差；混合项仍可能抵消。必须直接检查完整二次型。

### M.8.7.7.3 无限 Gram 二次型的两个端点障碍

约束 $a^{\top}c=1$ 仍是仿射归一化。配方给出真实最小方向，并对任意实误差向量定义

$$
\begin{aligned}
w_*&=T(e_1-Z_0A^{-1}q),&y_M&=\mathsf J_M\widehat q,&r_M&=e_1-Z_0y_M,\\
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

只有真实锚点误差才能在最后一行识别 $w_*$。一般的允许误差 $e$ 对应合成比较方向 $T(e_1-Z_0A^{-1}(\widehat q+e))$；下面的端点障碍属于这些比较方向。

取 $N=4096$，先完整展开，再分别夹逼 Gram 矩阵与其逆矩阵：

$$
\begin{aligned}
A_N^+&=A_N+(B/N)I,&L_N&=(A_N^+)^{-1},&
L_N&\preceq A^{-1}\preceq\mathsf J_N,\\
y&=\mathsf J_{17}\widehat q,&u&=\widehat q+e,\\
\mathcal F_{17}(e)&=y^{\top}Ay-2y^{\top}u+u^{\top}A^{-1}u,\\
y^{\top}A_Ny-2y^{\top}u+u^{\top}L_Nu
 &\le\mathcal F_{17}(e)\le
 y^{\top}A_N^+y-2y^{\top}u+u^{\top}\mathsf J_Nu.
\end{aligned}
$$

这保留全部混合项，不要求矩阵可交换，也不假定常符号端点最大化完整误差。精确计算给出夹逼量的严格有理区间；每个有限小数都表示精确有理数：

| 允许误差 | 下夹逼量所在区间 | 上夹逼量所在区间 |
| --- | --- | --- |
| $e=-b$ | $(1.63469908,1.63469909)$ | $(1.65630930,1.65630931)$ |
| $e=+b$ | $(1.09597669,1.09597670)$ | $(1.16144194,1.16144195)$ |

因此 $\mathcal F_{17}(-b)>1.63469908>1$，且 $\mathcal F_{17}(+b)>1.09597669>1$。任一端点便否定这个中点与包络下“每个 $M\ge17$、每个 $e\in\mathcal C$ 都有 $\mathcal F_M(e)<1$”的断言。这里夹逼的是含无限 Gram 矩阵的完整二次型；单独细化尾界或更换逆矩阵夹逼截止，无法修复这条错误的全称断言。若提高倒数或求积精度，就会改变中点与允许误差集合，必须重算矩与完整二次型。

两种精确算法核对了全部三十二个矩、九十五个正质量、全部 $9025$ 个核系数及两个端点的上下夹逼。第一种按幂基积分并直接有理求逆。第二种从三百七十九个有理 Newton 节点恢复倒数乘积，从十六个节点恢复求积核因子，再以移位矩 $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$ 积分；它从九十五个节点恢复 $Q_k$ 与 Bernstein 基，以正 LDL 分解求解，残差严格为零。这是同一计算者使用两种算法，既不是独立评审，也不是 Lean 验证；解析积分、可测误差集合与矩阵序论证由上述手工证明提供。

### M.8.7.7.4 十五阶收紧：锚点能量小于一仍不够 {#sec-appm-nyman-k17-fifteenth-order-obstruction}

提高倒数精度确实会缩小锚点区间，但完整误差还取决于中点如何移动。现在只将 $P_{17}$ 的倒数阶数从七提高到十五，保留 $H_{16}^{\pm}$、求积与 Gram 矩阵。上面的七阶对象以下加上标 $[7]$；新对象统一加上标 $[15]$，两组中点不混用。这仍是**手工推导，未在 Lean 中形式化**。

令 $z=z_{17}$，以 $h_{17,7}^{\pm}$ 表示前面的七阶倒数界。新界及嵌套恒等式为

$$
\begin{aligned}
h_{17,15}^-&=\frac1{17}\sum_{j=0}^{15}z^j,&
h_{17,15}^+&=h_{17,15}^-+z^{16},\\
P_{17}h_{17,15}^-&=1-z^{16},&
P_{17}h_{17,15}^+-1&=(P_{17}-1)z^{16}\ge0,\\
h_{17,15}^--h_{17,7}^-&=\frac1{17}\sum_{j=8}^{15}z^j,&
h_{17,7}^+-h_{17,15}^+&=(1-1/P_{17})z^8(1-z^8).
\end{aligned}
$$

两个差在开区间内严格为正。乘上其余正因子与求积因子，便得到更紧的上下包络。全部新矩由下列多项式积分重新指定：

$$
\begin{aligned}
H^{[15],\pm}&=H_{16}^{\pm}h_{17,15}^{\pm},\\
L^{[15]}(t)&=\tfrac12t(1+t+2t^2)G^-(t)H^{[15],-}(t^4),\\
U^{[15]}(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H^{[15],+}(t^4),\\
D^{[15]}&=(U^{[15]}-L^{[15]})/2,&m^{[15]}&=(U^{[15]}+L^{[15]})/2,\\
b^{[15]}&=\int_0^1 4t^3D^{[15]}(t)Q(t^4)\,dt,&
\widehat q^{[15]}&=\int_0^1 4t^3m^{[15]}(t)Q(t^4)\,dt,\\
\mathcal C^{[15]}&=\left\{\int_0^1 4t^3D^{[15]}(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

倒数乘积次数为 $411,506$；$D^{[15]},m^{[15]}$ 的次数均为 $2039$，全部三十二个矩的被积多项式次数至多为 $2418$。所有积分保留完整 Jacobian $4t^3$。各 $Q_k$ 在开区间内为正，故十六个积分锚区间都严格收紧，按分量有

$$
\widehat q^{[7]}-b^{[7]}
 <\widehat q^{[15]}-b^{[15]}
 <\widehat q^{[15]}+b^{[15]}
 <\widehat q^{[7]}+b^{[7]}.
$$

精确计算还确认每个中点分量均改变。由新包络取可测比值，仍得 $q-\widehat q^{[15]}\in\mathcal C^{[15]}$，而常值选择给出 $-b^{[15]},+b^{[15]}\in\mathcal C^{[15]}$。在 $D^{[15]}=0$ 处，夹逼迫使真实被积函数等于中点，故比值可定义为零。

Bernstein 矩阵 $Z$ 与整个正核保持不变，但九十五个质量必须以 $D^{[15]}$ 重算。$D^{[15]}\ge0$ 连续且 $D^{[15]}(0)>0$，故每个质量为正。非负基展开与前面的逐系数正性证明

$$
\begin{aligned}
\omega_i^{[15]}&=\int_0^1 4t^3D^{[15]}(t)\beta_i(t^4)\,dt>0,&
b^{[15]}&=Z\omega^{[15]},\\
\min_{i,j}(Z^{\top}\mathsf J_{17}Z)_{ij}&=2,\\
e^{\top}\mathsf J_{17}e
 &\le (b^{[15]})^{\top}\mathsf J_{17}b^{[15]}
 \quad(e\in\mathcal C^{[15]}),\\
0.98412059&<(b^{[15]})^{\top}\mathsf J_{17}b^{[15]}<0.98412060<1.
\end{aligned}
$$

两个常符号端点仍取到相同的最大锚点能量。要检验方向，必须连同新中点保留完整二次型：

$$
\begin{aligned}
y_M^{[15]}&=\mathsf J_M\widehat q^{[15]},&
r_M^{[15]}&=e_1-Z_0y_M^{[15]},\\
\mathcal F_M^{[15]}(e)
 &=(Ay_M^{[15]}-\widehat q^{[15]}-e)^{\top}
 A^{-1}(Ay_M^{[15]}-\widehat q^{[15]}-e),\\
\lVert Tr_M^{[15]}-w_*\rVert_2^2
 &=\mathcal F_M^{[15]}(q-\widehat q^{[15]}).
\end{aligned}
$$

在前面的 $N=4096$ 完整逆夹逼中代入 $y=y_{17}^{[15]}$、$u=\widehat q^{[15]}+e$。同一矩阵序证明逐字适用，得到下列严格有理区间：

| 允许误差 | 下夹逼量所在区间 | 上夹逼量所在区间 |
| --- | --- | --- |
| $e=-b^{[15]}$ | $(1.11047983,1.11047984)$ | $(1.12618727,1.12618728)$ |
| $e=+b^{[15]}$ | $(0.74275564,0.74275565)$ | $(0.78858371,0.78858372)$ |

所以即使所有允许误差的锚点能量都小于一，负端点仍有 $\mathcal F_{17}^{[15]}(-b^{[15]})>1.11047983>1$，否定“每个 $M\ge17$、每个 $e\in\mathcal C^{[15]}$ 都有 $\mathcal F_M^{[15]}(e)<1$”。另一个端点却满足 $\mathcal F_{17}^{[15]}(+b^{[15]})<0.78858372<1$。两端点具有相同锚点能量，差异完全由混合项读出：

$$
\begin{aligned}
\mathcal F_{17}^{[15]}(-b^{[15]})-\mathcal F_{17}^{[15]}(+b^{[15]})
 &=4(b^{[15]})^{\top}(\mathsf J_{17}-A^{-1})\widehat q^{[15]},\\
0.32189611
 &<\mathcal F_{17}^{[15]}(-b^{[15]})-\mathcal F_{17}^{[15]}(+b^{[15]})
 <0.38343164.
\end{aligned}
$$

最后的区间由两端相反的夹逼相减得出。它不指定整个可测误差集合上的最大化者。负端点已下界无限 Gram 完整二次型，因此单独缩小 Gram 尾界松弛仍不能修复这条全称断言；它也没有下界真实锚点误差。

幂基积分与直接有理求逆，以及有理 Newton 插值、移位矩与新正 LDL 求解，两种算法对全部三十二个矩、九十五个正质量、$9025$ 个核系数和两个端点的完整夹逼逐项精确一致。第二种用五百零七个节点恢复倒数乘积，九十五个节点恢复 $Q_k$ 与 Bernstein 基，十六个节点恢复求积核，求解残差严格为零。它们来自同一计算者，不构成独立评审或 Lean 验证。十五阶结果与七阶障碍保持各自的中点；新增精度仍未给出实际锚点的下界、十五阶最优性或任意更高精度的障碍。

### M.8.7.7.5 三十一阶包络：一致控制完整误差 {#sec-appm-nyman-k17-thirty-first-order-certificate}

缩窄误差区间也会移动中点；要使合成方向接近极小方向，必须同时控制这两种变化。仅把 $P_{17}$ 的倒数阶数提高到三十一，保留其余因子、求积与 Gram 矩阵，并重算全部三十二个矩。以下仍是**手工推导，未在 Lean 中形式化**。七阶与十五阶障碍对各自的中点和误差集仍然成立。

记 $z=z_{17}$。新的倒数上下界及其相对于十五阶的严格嵌套关系为

$$
\begin{aligned}
h_{17,31}^-&=\frac1{17}\sum_{j=0}^{31}z^j,&
h_{17,31}^+&=h_{17,31}^-+z^{32},\\
P_{17}h_{17,31}^-&=1-z^{32},&
P_{17}h_{17,31}^+-1&=(P_{17}-1)z^{32}\ge0,\\
h_{17,31}^--h_{17,15}^-&=\frac1{17}\sum_{j=16}^{31}z^j,&
h_{17,15}^+-h_{17,31}^+&=(1-1/P_{17})z^{16}(1-z^{16}).
\end{aligned}
$$

最后两个差在开区间内严格为正。给新对象加上上标 $[31]$，并完整指定其积分：

$$
\begin{aligned}
H^{[31],\pm}&=H_{16}^{\pm}h_{17,31}^{\pm},\\
L^{[31]}(t)&=\tfrac12t(1+t+2t^2)G^-(t)H^{[31],-}(t^4),\\
U^{[31]}(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H^{[31],+}(t^4),\\
D^{[31]}&=(U^{[31]}-L^{[31]})/2,&m^{[31]}&=(U^{[31]}+L^{[31]})/2,\\
b^{[31]}&=\int_0^1 4t^3D^{[31]}(t)Q(t^4)\,dt,&
\widehat q^{[31]}&=\int_0^1 4t^3m^{[31]}(t)Q(t^4)\,dt,\\
\mathcal C^{[31]}&=\left\{\int_0^1 4t^3D^{[31]}(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

倒数乘积的次数为 $667,762$；宽度与中点多项式的次数均为 $3063$，三十二个矩的被积式次数至多为 $3442$。保留完整 Jacobian $4t^3$，按 $\int_0^1t^n\,dt=1/(n+1)$ 逐项积分，即指定全部有理输入。其余因子与求积因子在开区间内为正，所以十六个积分锚点区间全部严格缩小：

$$
\widehat q^{[15]}-b^{[15]}
 <\widehat q^{[31]}-b^{[31]}
 <\widehat q^{[31]}+b^{[31]}
 <\widehat q^{[15]}+b^{[15]}.
$$

精确计算确认每个中点分量都改变。在新包络中取可测比值，并在宽度为零处取零，得到 $q-\widehat q^{[31]}\in\mathcal C^{[31]}$。下文省略新对象的 $[31]$ 上标；不复用旧中点。

保留九十四次 Bernstein 基与矩阵 $Z$，但重算全部九十五个质量。连续性与 $D(0)>0$ 保证每个质量严格为正：

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0,&
e&=Z\eta,&|\eta_i|&\le\omega_i,&b&=Z\omega,\\
\min_{i,j}(Z^{\top}\mathsf J_{17}Z)_{ij}&=2,&
0.84877274&<b^{\top}\mathsf J_{17}b<0.84877275<1.
\end{aligned}
$$

这首先控制锚点能量。为控制完整误差，定义 $y_M=\mathsf J_M\widehat q$、$r_M=e_1-Z_0y_M$ 及

$$
\begin{aligned}
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

只有第二行代入实际锚点；其他允许误差控制相应的合成比较方向。归一化仍是 $a^{\top}r_M=1$，并非 Hilbert 范数为一。

**有限截止保留全部混合项。** 取 $N=4096$，记 $y_N=\mathsf J_N\widehat q$、$d_M=y_M-y_N$。先展开完整二次型，再分别使用 $A\preceq A_N+(B/N)I$ 与 $A^{-1}\preceq\mathsf J_N$，得到对每个实向量 $e$ 都成立的界：

$$
\begin{aligned}
\mathcal F_M(e)&\le d_M^{\top}A_Nd_M+\frac BN\lVert y_M\rVert^2
 -2d_M^{\top}e+e^{\top}\mathsf J_Ne,\\
\min_{i,j}(Z^{\top}\mathsf J_NZ)_{ij}&>\frac{187}{100},&
0.78484537&<E_N:=b^{\top}\mathsf J_Nb<0.78484538<\frac{78485}{100000},\\
C'_M&:=\frac{78485}{100000}+d_M^{\top}A_Nd_M
 +\frac BN\lVert y_M\rVert^2+2\sum_{i=0}^{94}\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<C'_M<\frac{122}{125}
 \quad(17\le M\le511,\ e\in\mathcal C),\\
0.97560863&<C'_{17}<0.97560864<\frac{122}{125}.
\end{aligned}
$$

第一行不需要矩阵交换。整核逐项为正给出 $e^{\top}\mathsf J_Ne\le E_N$；逐分量质量界给出 $|d_M^{\top}e|\le\sum_i\omega_i|(Z^{\top}d_M)_i|$。全部 $495$ 个有理比较成立，且充分预算唯一的最大值出现在 $M=17$。这些截止的 $Z^{\top}d_M$ 逐项非负，所以绝对值之和也等于 $b^{\top}d_M$；保留一般公式可以显式交代每次变号的代价。这不声称常号误差使完整二次型最大。

两个端点的完整逆矩阵夹逼还给出

$$
\begin{aligned}
0.96227231&<\mathcal F_{17}(-b)<0.97560401,\\
0.63635833&<\mathcal F_{17}(+b)<0.67489148.
\end{aligned}
$$

仅检查端点不能代替对整个可测误差集的证明；上面的完整预算控制该集中的每个误差。

**一个逆矩阵夹逼控制无限尾部。** 上文已证的变分界仍给出 $\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M$。在选定截止处的有限有理计算给出

$$
\begin{aligned}
B&<\frac{11709}{1000},&
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\frac{187}{100},&
b^{\top}\mathsf J_{512}b&<\frac{787}{1000},\\
L_0&=(A_{8192}+(B/8192)I)^{-1},&\mathcal D_0&=\mathsf J_{512}-L_0,\\
\operatorname{tr}\mathcal D_0&<313,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{263}{50000},&
\lVert\mathsf J_{512}\widehat q\rVert^2&<\left(\frac{157}{100}\right)^2.
\end{aligned}
$$

对每个 $M\ge512$，逆序给出 $L_0\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512}$，从而 $0\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0$。半正定矩阵的迹不等式 $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$ 推出

$$
\begin{aligned}
\lVert\Delta_M\widehat q\rVert^2
 &<313\cdot\frac{263}{50000}<\left(\frac{129}{100}\right)^2,\\
\lVert y_M\rVert&<\frac{157}{100}+\frac{129}{100}=\frac{143}{50},\\
\mathcal F_M(e)&<\frac{787}{1000}
 +\frac{11709}{1000M}\left(\frac{143}{50}\right)^2\\
 &\le\frac{1246797341}{1280000000}<\frac{39}{40}<\frac{122}{125}<1
 \quad(M\ge512,\ e\in\mathcal C).
\end{aligned}
$$

这里仅在截止 $512$ 使用整个共享核的正性；逆序控制后续锚点能量。结合有限预算，得到对每个整数 $M\ge17$、每个 $e\in\mathcal C$，完整平方方向误差均小于 $122/125$。代入实际误差 $e=q-\widehat q$，即得合成归一化方向与十七函数张成空间中极小方向之间的实际平方距离。事实上，同一证明覆盖更大的有限 Bernstein 盒 $e=Z\eta$、$|\eta_i|\le\omega_i$，不要求每个盒向量都来自同一个共享可测函数。

两种精确算法交叉核对了全部三十二个矩、九十五个正质量、截止 $17,512,4096$ 的整核、全部 $495$ 个有限预算、两个端点夹逼与无限尾部的每个输入。第一种在幂基中积分，直接求有理逆矩阵并作秩一更新。第二种在七百六十三个有理 Newton 节点重建倒数乘积，在九十五个节点重建 $Q_k$ 与 Bernstein 基，在十六个节点重建求积因子，再以移位矩 $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$ 积分至 $x$ 次数 $856$。每个截止的全新正 LDL 求解残差都精确为零；展开与未展开的能量和线性项在 $M=17,19,511$ 处也完全一致。这是同一承担者的两种算法，既非独立评审，也非 Lean 验证；积分、可测归属与矩阵序推理由手工证明提供。

三十一阶证书修复了指定包络的完整误差保证；七阶与十五阶障碍保留各自的中点和允许误差集。它不比较不同中点的实际误差，也不证明最优精度、实际误差随截止的单调性、维数增长时的密度、零点单重性或独立 RH 证明；推导不使用另行冻结的经典 RH 定理。八至十六函数证书与十三函数精度障碍保留原来的陈述。

## M.8.7.8 十八函数：以绝对行和控制无限尾部 {#sec-appm-nyman-k18-complete-certificate}

增加一个函数时，不仅锚点要重算，尾部的逆矩阵变化也要重新控制。十八函数情形保留三十一阶倒数选择，却用最大绝对行和代替迹来控制变化。下面给出每个整数 $M\ge18$、每个允许共享误差的完整平方方向误差小于 $123/125$ 的**手工推导，未在 Lean 中形式化**。

本节取 $Tc=\sum_{k=1}^{18}c_k\rho_k$，$a_k=1/k$，$Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le18$；将十六函数节的 $v_j,A_M,A,\mathsf J_M,q,B$ 定义中的上限全部改为 $18$。相同的开单元积分与望远镜求和给出收敛及 $0\preceq A-A_N\preceq(B/N)I$。首十七个留数向量线性无关：坐标十八先给出 $\sum_jjc_j=0$，再从坐标十七降到二消去系数。因此 $A_M$ 恰在 $M\ge18$ 时正定。归一化仍为 $a^{\top}c=1$，并非单位 Hilbert 范数。

只新增一个倒数因子；记 $z=x^3(1-x^3)\in[0,1/4]$，则

$$
\begin{aligned}
S_{18}&=S_{17}\Phi_{18},&\Phi_{18}&=1-x^3+x^6=(x^3-1/2)^2+3/4,\\
h_{18}^-&=1+z,&h_{18}^+&=1+z+\tfrac43z^2,\\
\Phi_{18}h_{18}^-&=1-z^2,&\Phi_{18}h_{18}^+-1&=\tfrac13z^2(1-4z)\ge0,\\
H_{18}^{\pm}&=H^{[31],\pm}h_{18}^{\pm},&Q_k&=R_kS_{18}/P_k\quad(2\le k\le18).
\end{aligned}
$$

每个 $P_k$ 整除 $S_{18}$，且 $Q_k\ge0$；$\deg S_{18}=101$，$\deg Q_k=100$，周期仍为 $12252240=\operatorname{lcm}(1,\ldots,18)$。于是 $q=\int_0^1Q(x)K(x)/S_{18}(x)\,dx$。上一节的 $L,U,D,m,b,\widehat q,\mathcal C$ 积分定义全部改用 $H_{18}^{\pm}$ 与本节的 $Q$，求积因子 $G^{\pm}$ 不变；不得继承十七函数中点。倒数乘积次数为 $673,774$，$D,m$ 次数为 $3111$，全部三十四个矩的被积式次数至多为 $3514$。逐单项式积分保留完整 Jacobian $4t^3$，重新指定所有有理输入，原有十六个中点分量全部改变。

在新包络中取可测比值，并在 $D=0$ 处取零，仍得 $q-\widehat q\in\mathcal C$。把前述 Bernstein 展开改为次数 $100$，以同一积分定义重算全部 $101$ 个质量 $\omega_i$。连续性与 $D(0)>0$ 保证每个质量严格为正，并给出 $e=Z\eta$、$|\eta_i|\le\omega_i$、$b=Z\omega$。本节的 $y_M,r_M,w_*,\mathcal F_M$ 沿用上一节的完整定义，但全部使用新的矩阵与中点；仍有 $\lVert Tr_M-w_*\rVert_2^2=\mathcal F_M(q-\widehat q)$。

**有限段保留整个二次型。** 取 $N=4096$、$d_M=y_M-y_N$。前面的完整逆夹逼对任意实误差向量仍成立；精确计算给出

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{18}Z)_{ij}&=2,&0.85048828&<b^{\top}\mathsf J_{18}b<0.85048829,\\
\min_{i,j}(Z^{\top}\mathsf J_NZ)_{ij}&>\tfrac{187}{100},&0.79234754&<E_N<0.79234755<\tfrac{79235}{100000},\\
C'_M&:=\tfrac{79235}{100000}+d_M^{\top}A_Nd_M+\tfrac BN\lVert y_M\rVert^2
 +2\sum_{i=0}^{100}\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<C'_M<\tfrac{123}{125}\quad(18\le M\le511,\ e\in\mathcal C),\\
0.98224049&<C'_{18}<0.98224050<\tfrac{123}{125}.
\end{aligned}
$$

这里 $E_N=b^{\top}\mathsf J_Nb$。全部 $494$ 个有理比较成立，充分预算唯一的最大值在 $M=18$；各 $Z^{\top}d_M$ 逐项非负，但仍保留绝对值公式来控制混合项。端点的完整夹逼另给出 $0.96300915<\mathcal F_{18}(-b)<0.98223804$ 与 $0.65857875<\mathcal F_{18}(+b)<0.70674697$。端点检查不代替整个可测误差集的预算证明，也不指定实际误差的最大截止。

**绝对行和收紧无限尾部。** 令 $L_0=(A_{8192}+(B/8192)I)^{-1}$，$\mathcal D_0=\mathsf J_{512}-L_0$，$R_0=\max_i\sum_j|\mathcal D_{0,ij}|$。对称性与 $2|x_ix_j|\le x_i^2+x_j^2$ 给出 $0\preceq\mathcal D_0\preceq R_0I$。对每个 $M\ge512$，逆序仍给出 $0\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0$，故 $\Delta_M^2\preceq R_0\Delta_M$，不需要两个矩阵可交换。精确输入为

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\tfrac{187}{100},&b^{\top}\mathsf J_{512}b&<\tfrac{794}{1000},&B&<\tfrac{12601}{1000},\\
186.60369105&<R_0<186.60369106<187,&\widehat q^{\top}\mathcal D_0\widehat q&<\tfrac{568}{100000},\\
\lVert\mathsf J_{512}\widehat q\rVert^2&<(41/25)^2,&
\lVert\Delta_M\widehat q\rVert^2&\le R_0\widehat q^{\top}\mathcal D_0\widehat q
 <187\cdot\tfrac{568}{100000}<(26/25)^2,\\
\lVert y_M\rVert&<41/25+26/25=67/25,\\
\mathcal F_M(e)&<\tfrac{794}{1000}+\tfrac{12601}{1000M}(67/25)^2
 \le\tfrac{310645889}{320000000}<\tfrac{39}{40}<\tfrac{123}{125}<1.
\end{aligned}
$$

最后一行使用先前的变分界 $\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M$，在截止 $512$ 的整个正核与逆序控制锚点项，再用 Gram 尾界控制剩余项。因此有限段与无限尾部一起覆盖每个整数 $M\ge18$ 和每个 $e\in\mathcal C$；代入真实锚点即得实际平方距离界。证明也覆盖更大的有限 Bernstein 盒，不要求每个盒向量来自同一个可测函数。

幂基积分与秩一逆更新，以及有理 Newton 插值、移位矩与全新正 LDL 求解，两种精确算法一致核对全部三十四个矩、$101$ 个正质量、截止 $18,512,4096$ 的整个核、全部 $494$ 个有限预算、两个端点夹逼和尾部输入。第二种用 $775$ 个节点恢复倒数乘积，$101$ 个节点恢复 $Q_k$ 与 Bernstein 基，$16$ 个节点恢复求积因子，以前述移位矩积分至 $x$ 次数 $874$；求解残差严格为零，展开与未展开公式在 $M=18,20,511$ 处完全一致。这是同一承担者的两种算法，既非独立评审，也非 Lean 验证；解析积分、可测归属与矩阵序由手工证明负责。

十八函数证书使用独立重算的中点，不改变十七函数各阶证书与障碍的对象，也不比较它们的实际误差。这个固定维数的界不证明维数增长时的密度、零点单重性或独立 RH；推导没有使用另行冻结的经典 RH 定理。

## M.8.7.9 十九函数：加深有限夹逼，保持中点不变 {#sec-appm-nyman-k19-complete-certificate}

十九函数的首截止核仍为正，但较粗的有限 Gram 夹逼给出的完整误差区间跨过一。这只表明该夹逼尚不能判定；它不同于十七函数的严格端点障碍。下面保持同一个新中点与误差集合，加深有限夹逼，并用绝对行和控制无限尾部，证明每个整数 $M\ge19$、整个 Bernstein 误差盒上的完整二次型都小于 $499/500$。以下是**手工推导，未在 Lean 中形式化**。

### M.8.7.9.1 新周期、三十一阶倒数与全部三十六个矩

本节取 $Tc=\sum_{k=1}^{19}c_k\rho_k$，$a_k=1/k$，$Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le19$。将十六函数节的 $v_j,A_M,A,\mathsf J_M,q,B$ 定义中的上限全部改为 $19$。开单元积分与望远镜求和仍给出收敛及 $0\preceq A-A_N\preceq(B/N)I$。首十八个留数向量线性无关：坐标十九先给出 $\sum_jjc_j=0$，其余坐标给出 $\sum_j\lfloor j/k\rfloor c_j=0$；从坐标十八降到二消去系数，最后消去 $c_1$。所以 $A_M$ 恰在 $M\ge19$ 时正定，$A$ 也正定。约束 $a^{\top}c=1$ 仍是仿射归一化。

只新增一个素数因子，其倒数直接取三十一阶：

$$
\begin{aligned}
S_{19}&=S_{18}P_{19}=\prod_{d=2}^{19}\Phi_d,&
Q_k&=R_kS_{19}/P_k\quad(2\le k\le19),\\
z_{19}&=1-P_{19}/19\in[0,18/19],&
h_{19}^-&=\frac1{19}\sum_{j=0}^{31}z_{19}^j,&
h_{19}^+&=h_{19}^-+z_{19}^{32},\\
P_{19}h_{19}^-&=1-z_{19}^{32},&
P_{19}h_{19}^+-1&=(P_{19}-1)z_{19}^{32}\ge0,\\
H_{19}^{\pm}&=H_{18}^{\pm}h_{19}^{\pm},&
H_{19}^-&\le1/S_{19}\le H_{19}^+.
\end{aligned}
$$

这里 $H_{18}^{\pm}$ 使用十七函数的三十一阶修复，再乘上十八函数已证明的倒数因子；即 $\ell_{17}=\ell_{19}=31$、$\ell_{13}=7$、$\ell_{11}=3$、$\ell_3=\ell_4=\ell_5=\ell_7=1$，其余因子及其界保持前述定义。每个 $P_k$ 整除 $S_{19}$，后者整除 $P_{232792560}$；周期与 $S_{19}(1)$ 均为 $232792560=\operatorname{lcm}(1,\ldots,19)$。$S_{19}$ 次数为 $119$，$Q_k$ 次数为 $118$，且 $Q_k\ge0$。留数生成恒等式与非负单调积分仍给出 $q=\int_0^1Q(x)K(x)/S_{19}(x)\,dx$。

为完整指定新中点，保留已证明的求积因子 $G^{\pm}$，重新定义

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{19}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{19}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,\\
\mathcal C_{19}&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

上下倒数乘积次数为 $1231,1350$，$D,m$ 次数均为 $5415$；全部三十六个矩的被积多项式次数至多为 $5890$。逐单项式积分保留完整 Jacobian $4t^3$，重新指定十八个宽度矩和十八个中点矩；原有十七个中点分量全部改变。由 $L\le K(t^4)/S_{19}(t^4)\le U$，在 $D>0$ 处取 $\xi=(K(t^4)/S_{19}(t^4)-m)/D$，其余处取零。包络保证 $D=0$ 时分子也为零，故此比值可测、有界，并证明真实误差 $q-\widehat q\in\mathcal C_{19}$。

### M.8.7.9.2 从共享可测误差到有限 Bernstein 盒

把 $Q$ 展开在次数 $118$ 的 Bernstein 基上：

$$
\begin{aligned}
\beta_i(x)&=\binom{118}{i}x^i(1-x)^{118-i},&Q&=Z\beta,\\
Z_{ki}&=\sum_{r\le i}[x^r]Q_k\frac{\binom{i}{r}}{\binom{118}{r}},&
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt\quad(0\le i\le118),\\
\mathcal B_{19}&=\{Z\eta:|\eta_i|\le\omega_i\},&
\mathcal C_{19}&\subseteq\mathcal B_{19},&b&=Z\omega.
\end{aligned}
$$

$D\ge0$ 连续且 $D(0)>0$，每个 $\beta_i$ 在开区间内为正，故全部 $119$ 个质量严格为正。集合包含来自 $\eta_i=\int_0^1 4t^3D(t)\beta_i(t^4)\xi(t)\,dt$；不要求盒中每个向量都来自同一个可测函数。精确有理计算给出

$$
\min_{i,j}(Z^{\top}\mathsf J_{19}Z)_{ij}=2,
\qquad 0.87729943<b^{\top}\mathsf J_{19}b<0.87729944<1.
$$

这仍只是锚点能量。沿用完整定义 $y_M=\mathsf J_M\widehat q$、$r_M=e_1-Z_0y_M$、$w_*=T(e_1-Z_0A^{-1}q)$，以及

$$
\mathcal F_M(e)=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),
\qquad \lVert Tr_M-w_*\rVert_2^2=\mathcal F_M(q-\widehat q).
$$

配方证明 $w_*$ 是该仿射十九函数空间中唯一的极小范数方向。常值 $\xi=\pm1$ 使 $\pm b\in\mathcal C_{19}$，但这些是合成误差，不是解析锚点 $q$ 的其他取值。取 $N=4096$ 的完整端点夹逼时，$\mathcal F_{19}(-b)$ 的下夹逼量位于 $(0.98417673,0.98417674)$，上夹逼量位于 $(1.00575009,1.00575010)$。区间跨过一，故尚不能判定；它既不是端点障碍，也不是全盒证书。

### M.8.7.9.3 固定中点的全部有限预算

现在保持上述中点与盒不变，只将夹逼截止加深到 $N=8192$，置 $d_M=y_M-y_N$。十六函数节对完整二次型的展开与矩阵序论证对任意实向量仍成立：

$$
\mathcal F_M(e)\le d_M^{\top}A_Nd_M+\frac BN\lVert y_M\rVert^2
 -2d_M^{\top}e+e^{\top}\mathsf J_Ne.
$$

整个 $119\times119$ 核的每项都大于 $187/100$，所以 $e=Z\eta\in\mathcal B_{19}$ 时，逐项取绝对值给出 $e^{\top}\mathsf J_Ne\le b^{\top}\mathsf J_Nb$，而 $|d_M^{\top}e|\le\sum_i\omega_i|(Z^{\top}d_M)_i|$。精确比较为

$$
\begin{aligned}
b^{\top}\mathsf J_Nb&<\frac{16414797}{20000000},\\
C'_M&:=\frac{16414797}{20000000}+d_M^{\top}A_Nd_M
 +\frac B{8192}\lVert y_M\rVert^2
 +2\sum_{i=0}^{118}\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<C'_M<\frac{499}{500}
 \quad(19\le M\le511,\ e\in\mathcal B_{19}),\\
0.99525646&<\max_{19\le M\le511}C'_M=C'_{19}<0.99525647.
\end{aligned}
$$

全部 $493$ 个有限比较都成立，最大充分预算唯一地出现在 $M=19$；各 $Z^{\top}d_M$ 逐项非负，但公式仍保留绝对和。预算最大值不指定实际误差最大的截止，也不把常符号端点当作完整误差的最大点。

### M.8.7.9.4 绝对行和覆盖无限尾部

对 $M\ge512$，取更深的逆矩阵下界：

$$
\begin{aligned}
L_0&=(A_{16384}+(B/16384)I)^{-1},&
\mathcal D_0&=\mathsf J_{512}-L_0,&
R_0&=\max_i\sum_j|\mathcal D_{0,ij}|,\\
0&\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0
 \preceq R_0I,\\
\lVert\Delta_M\widehat q\rVert^2
 &\le R_0\widehat q^{\top}\mathcal D_0\widehat q.
\end{aligned}
$$

第一组矩阵序来自 Gram 尾界与逆序；最后一行使用 $\Delta_M^2\preceq R_0\Delta_M$。绝对行和谱界仍由对称性与 $2|x_ix_j|\le x_i^2+x_j^2$ 给出，不要求矩阵可交换。精确有理输入为

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\frac{187}{100},&
b^{\top}\mathsf J_{512}b&<\frac{41101991}{50000000},\\
B&<\frac{1687273}{125000},&
203.77514358&<R_0<203.77514359<204,\\
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{20833}{5000000},&
\lVert\mathsf J_{512}\widehat q\rVert&<\frac{8277}{5000},\\
204\cdot\frac{20833}{5000000}&<(461/500)^2,&
\lVert y_M\rVert&<\frac{8277}{5000}+\frac{461}{500}=\frac{12887}{5000}.
\end{aligned}
$$

在截止 $512$ 的整个正核上取绝对值，并使用逆序，得全盒的 $e^{\top}\mathsf J_Me\le b^{\top}\mathsf J_{512}b$。先前已经证明的变分界保留完整混合项，因而

$$
\begin{aligned}
\mathcal F_M(e)&\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M\\
 &<\frac{41101991}{50000000}
  +\frac{1687273}{125000M}\left(\frac{12887}{5000}\right)^2\\
 &\le\frac{1595477185714937}{1600000000000000}
  <\frac{499}{500}<1
 \quad(M\ge512,\ e\in\mathcal B_{19}).
\end{aligned}
$$

最后的充分预算位于 $(0.99717324,0.99717325)$，严格大于每个有限 $C'_M$。因此同一个更强的有理界 $1595477185714937/1600000000000000$ 覆盖每个整数 $M\ge19$ 和整个盒 $\mathcal B_{19}$；真实误差的集合归属给出实际平方方向距离界。

两种精确算法一致核对全部三十六个矩、$119$ 个正质量、选定截止的整个核、全部 $493$ 个有限预算和无限尾部。第一种用幂基积分、有理求逆与秩一更新。第二种用割圆递推、闭合二项式倒数和、移位矩与有理 Newton 插值重算输入，并在公共分母的整数 Gram 和上作全新的无分数正 LDL 分解：对称 Bareiss 消元每次整除的余数都为零，每个枢轴为正，每次求解残差严格为零。它另行逐项核对 $\mathcal D_0$ 与绝对行和。这是同一承担者使用两种算法，既非独立评审，也非 Lean 验证；开单元积分、可测归属与矩阵序由上述手工证明负责。

十九函数证书保留十八函数及十七函数各阶结果的独立中点。固定中点后，加深夹逼确实足以修复本节未能判定的粗预算；它不修复其他中点已证明的严格端点障碍，也不比较不同维数的实际误差。这个固定维数结论不证明维数增长时的 Nyman 密度、零点单重性或独立 RH 路线。

## M.8.7.10 二十函数：相同周期与次单位锚点能量仍不足够 {#sec-appm-nyman-k20-endpoint-obstruction}

十九函数的粗夹逼只是未决，加深有限截止便能修复。加入第二十个函数后，余数周期保持不变，首截止的完整核仍为正，最大锚点能量仍小于一；然而，新包络内已有一个端点的完整平方方向误差严格大于一。这是**手工推导，未在 Lean 中形式化**，针对指定中点和共享误差集。它不是真实解析锚点误差的下界，也不能靠单独加深 Gram 夹逼消除。

### M.8.7.10.1 新包络必须重算全部三十八个矩

取 $Tc=\sum_{k=1}^{20}c_k\rho_k$、$a_k=1/k$，令 $Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le20$。把十六函数定义中 $v_j,A_M,A,\mathsf J_M,q,B$ 的上限改为 $20$。开胞元积分与望远镜求和仍给出收敛及

$$
B=\sum_{k=2}^{20}\left(\frac{k-1}{k}\right)^2
 =\frac{156081455609383441}{10838475198270720},
\qquad 0\preceq A-A_N\preceq\frac BN I.
$$

前十九个余数向量线性无关：第二十坐标先给出 $\sum_jjc_j=0$，其余坐标给出 $\sum_j\lfloor j/k\rfloor c_j=0$。由第十九坐标向下消元至第二坐标，再用首个等式消去 $c_1$。故 $A_M$ 正定当且仅当 $M\ge20$，且 $A$ 正定。约束 $a^{\top}c=1$ 仍是仿射归一化。

沿用十九函数中已经完全指定的 $H_{19}^{\pm}$，只加入一个新的割圆因子及其倒数界。在 $[0,1]$ 上置

$$
\begin{aligned}
\Phi_{20}(x)&=1-x^2+x^4-x^6+x^8,&
S_{20}&=S_{19}\Phi_{20}=\prod_{d=2}^{20}\Phi_d,\\
Q_k&=R_kS_{20}/P_k\quad(2\le k\le20),&
z&=1-\Phi_{20}=x^2(1-x^2)(1+x^4),\\
0&\le z\le2x^2(1-x^2)\le\tfrac12,&
h_{20}^-&=1+z,&h_{20}^+&=1+z+2z^2,\\
\Phi_{20}h_{20}^-&=1-z^2,&
\Phi_{20}h_{20}^+-1&=z^2(1-2z)\ge0,\\
H_{20}^{\pm}&=H_{19}^{\pm}h_{20}^{\pm},&
H_{20}^-&\le1/S_{20}\le H_{20}^+.
\end{aligned}
$$

保留的精度为 $\ell_{17}=\ell_{19}=31$、$\ell_{13}=7$、$\ell_{11}=3$ 及 $\ell_3=\ell_4=\ell_5=\ell_7=1$，其余因子沿用各自倒数界。每个 $P_k$ 整除 $S_{20}$，而 $S_{20}$ 整除 $P_{232792560}$。周期及 $S_{20}(1)$ 均为 $232792560=\operatorname{lcm}(1,\ldots,20)$，与十九函数相同；$S_{20}(0)=1$。但 $S_{20}$ 和各 $Q_k$ 的次数变为 $127$ 和 $126$。商的割圆因子在区间上为正，故 $Q_k\ge0$。倒数乘积的下、上次数为 $1239,1366$。

余数生成恒等式及非负积分给出 $q=\int_0^1Q(x)K(x)/S_{20}(x)\,dx$。保留已证明的求积因子 $G^{\pm}$，重新定义

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{20}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{20}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,\\
\mathcal C_{20}&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\in L^\infty((0,1);\mathbb R),\ \lVert\xi\rVert_\infty\le1\right\}.
\end{aligned}
$$

这里 $L\le K(t^4)/S_{20}(t^4)\le U$，$D,m$ 的次数均为 $5479$，矩被积式次数至多 $5986$。逐单项积分保留完整 Jacobian $4t^3$，重算十九个宽度矩和十九个中点矩；不借用十九函数的任何中点坐标。令 $\xi=(K(t^4)/S_{20}(t^4)-m)/D$ 于 $D>0$ 处，其余处为零；包络保证 $D=0$ 处的分子也为零。此可测有界函数证明 $q-\widehat q\in\mathcal C_{20}$，常值 $\xi=\pm1$ 则证明 $\pm b\in\mathcal C_{20}$。

### M.8.7.10.2 整个正核精确控制锚点能量

使用次数 $126$ 的 Bernstein 基，逐项积分所有质量：

$$
\begin{aligned}
\beta_i(x)&=\binom{126}{i}x^i(1-x)^{126-i},&Q&=Z\beta,\\
Z_{ki}&=\sum_{r\le i}[x^r]Q_k\frac{\binom{i}{r}}{\binom{126}{r}},&
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt\quad(0\le i\le126),\\
\mathcal B_{20}&=\{Z\eta:|\eta_i|\le\omega_i\},&
\mathcal C_{20}&\subseteq\mathcal B_{20},&b&=Z\omega.
\end{aligned}
$$

由于 $D\ge0$ 连续且 $D(0)>0$，全部 $127$ 个质量严格为正。共享误差的盒包含关系由 $\eta_i=\int_0^1 4t^3D(t)\beta_i(t^4)\xi(t)\,dt$ 给出。完整 $127\times127$ 系数矩阵的精确有理计算满足

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{20}Z)_{ij}&=2,\\
0.92496972&<b^{\top}\mathsf J_{20}b<0.92496973<1,\\
\max_{e\in\mathcal C_{20}}e^{\top}\mathsf J_{20}e
 &=\max_{e\in\mathcal B_{20}}e^{\top}\mathsf J_{20}e
 =b^{\top}\mathsf J_{20}b.
\end{aligned}
$$

整个非负 Bernstein 基保证的是全正方形上的正性，而不是网格抽样。对 $e=Z\eta$，逐项取绝对值给出 $e^{\top}\mathsf J_{20}e\le\omega^{\top}Z^{\top}\mathsf J_{20}Z\omega$；两个常值符号端点达到等号。这只控制锚点能量，尚未控制中点与有限截止的混合项。

### M.8.7.10.3 完整无限 Gram 二次型的严格端点障碍

对本节新中点重新取 $y_M=\mathsf J_M\widehat q$、$r_M=e_1-Z_0y_M$、$w_*=T(e_1-Z_0A^{-1}q)$。仿射配方给出唯一最小范数方向，并给出

$$
\mathcal F_M(e)=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),
\qquad \lVert Tr_M-w_*\rVert_2^2=\mathcal F_M(q-\widehat q).
$$

只有真实锚点误差才在右式识别出 $w_*$。其他允许误差对应合成比较方向 $T(e_1-Z_0A^{-1}(\widehat q+e))$，并不改变解析锚点 $q$。

令 $N=4096$、$A_N^+=A_N+(B/N)I$、$y=\mathsf J_{20}\widehat q$，对 $\varepsilon=\pm1$ 置 $u_\varepsilon=\widehat q+\varepsilon b$。先完整展开，再分别对 $A$ 和 $A^{-1}$ 应用矩阵序：

$$
\begin{aligned}
(A_N^+)^{-1}&\preceq A^{-1}\preceq\mathsf J_N,\\
\lambda_\varepsilon&:=y^{\top}A_Ny-2y^{\top}u_\varepsilon
 +u_\varepsilon^{\top}(A_N^+)^{-1}u_\varepsilon,\\
\upsilon_\varepsilon&:=y^{\top}A_N^+y-2y^{\top}u_\varepsilon
 +u_\varepsilon^{\top}\mathsf J_Nu_\varepsilon,\\
\lambda_\varepsilon&\le\mathcal F_{20}(\varepsilon b)\le\upsilon_\varepsilon.
\end{aligned}
$$

两界原样保留混合项 $-2y^{\top}u_\varepsilon$。所有小数均表示精确有理数；下表是夹逼量的向外区间：

| $\varepsilon$ | $\lambda_\varepsilon$ 所在区间 | $\upsilon_\varepsilon$ 所在区间 |
| --- | --- | --- |
| $-1$ | $(1.03097994,1.03097995)$ | $(1.06340682,1.06340683)$ |
| $+1$ | $(0.74760150,0.74760151)$ | $(0.81827721,0.81827722)$ |

因此

$$
\begin{aligned}
-b&\in\mathcal C_{20},&
1&<1.03097994<\mathcal F_{20}(-b)<1.06340683,\\
\neg\bigl(&\forall M\in\mathbb N,\ M\ge20\ \Longrightarrow
 \forall e\in\mathcal C_{20},\ \mathcal F_M(e)<1\bigr).
\end{aligned}
$$

这是指定包络的严格反例，已经位于真正的共享可测误差集内，并非扩大到 Bernstein 盒才产生的障碍。当前下界已大于一，进一步收紧 Gram 尾界不能让同一端点变为次单位。改变倒数精度则会重新定义中点、半径与允许集，必须重新计算全部对象；不能借用本节数值。

两套精确算法逐项符合全部三十八个矩、$127$ 个正质量、$16129$ 个核系数及两个完整端点夹逼。第一套用幂基积分、有理矩阵求逆及原生 Gram 有理求和。第二套由割圆递归与闭合二项式和重构倒数乘积，以系数递推重构 $Q$，以十六个有理节点重构求积核，以 Newton 插值重构 Bernstein 多项式，再用移位矩积分；共同分母整数 Gram 矩阵上的无分数正 LDL 分解每次除法余数为零、每个枢轴为正、每个求解残差为零。这是同一工作者运行的两套算法，不是独立评审或 Lean 验证；解析积分、可测成员资格及逆矩阵序仍由上述手工证明负责。

二十函数的结论保留十九函数证书及各个更早中点的全部效力。它否定的是一个固定包络的统一次单位保证，不给出真实锚点误差下界，不比较不同维数的实际误差，也不证明维数增长时的 Nyman 密度、零点单重性或独立 RH；推导不使用另行冻结的经典 RH 定理。

### M.8.7.10.4 三次倒数修复与居中的完整逆区间 {#sec-appm-nyman-k20-cubic-certificate}

前述严格障碍要求改变包络，而非只加深 Gram 截止。保留同一个二十函数空间及 $A_M,A,q,B,Q,Z$，只提高 $\Phi_{20}$ 的倒数精度。以下仍是**手工推导，未在 Lean 中形式化**。带波浪号的对象专指新包络；前述无波浪号中点、误差集及端点障碍全部保留。

$$
\begin{aligned}
\widetilde h_{20}^-&=1+z+z^2+z^3,&
\widetilde h_{20}^+&=\widetilde h_{20}^-+2z^4,&
\widetilde H_{20}^{\pm}&=H_{19}^{\pm}\widetilde h_{20}^{\pm},\\
\Phi_{20}\widetilde h_{20}^-&=1-z^4,&
\Phi_{20}\widetilde h_{20}^+-1&=z^4(1-2z)\ge0,\\
\widetilde h_{20}^- -h_{20}^-&=z^2(1+z),&
h_{20}^+-\widetilde h_{20}^+&=z^2(1+z)(1-2z).
\end{aligned}
$$

开区间上 $0<z<1/2$，故两个端点严格收紧。用 $\widetilde H_{20}^{\pm}$ 代替 $H_{20}^{\pm}$，按本节同一求积公式重新定义 $\widetilde L,\widetilde U,\widetilde D,\widetilde m$；乘积次数变为 $1255,1382$，$\widetilde D,\widetilde m$ 次数均为 $5543$。重新积分全部 $38$ 个中点与宽度矩及 $127$ 个 Bernstein 质量，被积式次数至多 $6050$，保留完整 Jacobian：

$$
\begin{aligned}
\widetilde q&=\int_0^1 4t^3\widetilde m(t)Q(t^4)\,dt,&
\widetilde b&=\int_0^1 4t^3\widetilde D(t)Q(t^4)\,dt,\\
\widetilde\omega_i&=\int_0^1 4t^3\widetilde D(t)\beta_i(t^4)\,dt>0,&
\widetilde{\mathcal B}_{20}&=\{Z\eta:|\eta_i|\le\widetilde\omega_i\},\\
\widetilde{\mathcal C}_{20}&=\left\{\int_0^1 4t^3\widetilde D(t)Q(t^4)\xi(t)\,dt:
 \xi\in L^\infty((0,1);\mathbb R),\ \lVert\xi\rVert_\infty\le1\right\},\\
q-\widetilde q&\in\widetilde{\mathcal C}_{20}\subseteq\widetilde{\mathcal B}_{20},&
\widetilde b&=Z\widetilde\omega,&
0.87762789&<\widetilde b^{\top}\mathsf J_{20}\widetilde b<0.87762790<1.
\end{aligned}
$$

这里 $0\le i\le126$。连续性、$\widetilde D(0)>0$ 与开区间上的 $\beta_i>0$ 证明质量严格为正；前述有界可测比值及逐基积分证明成员资格和包含关系。各锚点区间严格嵌套，精确算术还逐项确认全部 $19$ 个中点坐标改变；严格嵌套本身不蕴含中心移动。完整首截止核仍有最小系数 $2$，但上式仍只控制锚点能量。重新定义

$$
\begin{aligned}
\widetilde y_M&=\mathsf J_M\widetilde q,&\widetilde r_M&=e_1-Z_0\widetilde y_M,\\
\widetilde{\mathcal F}_M(e)&=(A\widetilde y_M-\widetilde q-e)^{\top}
 A^{-1}(A\widetilde y_M-\widetilde q-e),&
\lVert T\widetilde r_M-w_*\rVert_2^2&=\widetilde{\mathcal F}_M(q-\widetilde q).
\end{aligned}
$$

对有限范围取 $N=8192$、$\widetilde d_M=\widetilde y_M-\widetilde y_N$。前述完整展开先保留 $-2\widetilde d_M^{\top}e$，再用整个 $127\times127$ 核的系数均大于 $187/100$ 及逐项绝对值，得到

$$
\begin{aligned}
\widetilde b^{\top}\mathsf J_N\widetilde b&<\frac{82871051}{100000000},\\
\widetilde C'_M&:=\frac{82871051}{100000000}
 +\widetilde d_M^{\top}A_N\widetilde d_M+\frac B{8192}\lVert\widetilde y_M\rVert^2
 +2\sum_{i=0}^{126}\widetilde\omega_i|(Z^{\top}\widetilde d_M)_i|,\\
\widetilde{\mathcal F}_M(e)&<\widetilde C'_M
 \quad(20\le M\le511,\ e\in\widetilde{\mathcal B}_{20}),\\
0.99501556&<\max_{20\le M\le511}\widetilde C'_M=\widetilde C'_{20}<0.99501557.
\end{aligned}
$$

全部 $492$ 个精确比较通过。充分预算的唯一峰值不确定真实误差的峰值，也不证明常符号端点使完整二次型最大。无限尾部则需要更锐的矩阵区间估计。置 $L_0=(A_{16384}+(B/16384)I)^{-1}$、$\mathcal D_0=\mathsf J_{512}-L_0$、$R_0=\max_i\sum_j|\mathcal D_{0,ij}|$。同一矩阵序证明对每个 $M\ge512$ 有 $0\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0\preceq R_0I$，且 $\mathcal D_0$ 正定。把整个区间居中：

$$
\begin{aligned}
C_0&=\mathcal D_0^{-1/2}\Delta_M\mathcal D_0^{-1/2},&
0&\preceq C_0\preceq I,&(C_0-I/2)^2&\preceq I/4,\\
v&=\mathcal D_0^{1/2}\widetilde q,&
y_c&=\mathsf J_{512}\widetilde q-\mathcal D_0\widetilde q/2,\\
\lVert\widetilde y_M-y_c\rVert^2
 &=\lVert\mathcal D_0^{1/2}(C_0-I/2)v\rVert^2
 \le\frac{R_0}{4}\lVert v\rVert^2
 =\frac{R_0}{4}\widetilde q^{\top}\mathcal D_0\widetilde q.
\end{aligned}
$$

这是归一化自伴压缩 $C_0$ 的谱不等式，不要求 $\Delta_M$ 与 $\mathcal D_0$ 可交换。绝对行和给出 $\mathcal D_0\preceq R_0I$；上述居中把变化半径减半。所需精确比较为

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\frac{187}{100},&
\widetilde b^{\top}\mathsf J_{512}\widetilde b&<\frac{82998231}{100000000},\\
B&<\frac{3600171}{250000},&224.80890852&<R_0<224.80890853<225,\\
\widetilde q^{\top}\mathcal D_0\widetilde q&<\frac{453257}{100000000},&
225\cdot\frac{453257}{100000000}&<\left(\frac{10099}{10000}\right)^2,\\
2.91352938&<\lVert y_c\rVert^2<2.91352939<\left(\frac{1707}{1000}\right)^2,&
\lVert\widetilde y_M\rVert&<\frac{1707}{1000}+\frac{10099}{20000}=\frac{44239}{20000}.
\end{aligned}
$$

完整二次型展开后用 $A^{-1}\preceq\mathsf J_M$，混合项精确消去，给出前述变分界；再用截止 $512$ 的完整正核及逆矩阵序，覆盖整个误差盒：

$$
\begin{aligned}
\widetilde{\mathcal F}_M(e)&\le e^{\top}\mathsf J_Me
 +\widetilde y_M^{\top}(A-A_M)\widetilde y_M\\
 &<\frac{82998231}{100000000}
 +\frac{3600171}{250000M}\left(\frac{44239}{20000}\right)^2\\
 &\le\frac{49540949769839691}{51200000000000000}<0.96759668
 \quad(M\ge512,\ e\in\widetilde{\mathcal B}_{20}),\\
\forall M\in\mathbb N,\ M\ge20,&\quad\forall e\in\widetilde{\mathcal B}_{20},\qquad
 \widetilde{\mathcal F}_M(e)<\frac{99501557}{100000000}<\frac{249}{250}<1.
\end{aligned}
$$

真实误差成员资格将最终界传给固定二十函数仿射空间中 $\lVert T\widetilde r_M-w_*\rVert_2^2$。同一输入的未居中三角估计只给出充分尾预算 $13421564121139059/12800000000000000>1$；那是未决上界，不是端点障碍。居中估计修复这部分松弛，无需改变新中点、误差集或任何截止。原一阶包络中 $\mathcal F_{20}(-b)>1.03097994$ 的障碍仍然有效；这里不比较不同中点的实际误差。

两套精确算法符合全部 $38$ 个矩、$127$ 个正质量、首截止的 $16129$ 个核系数、所用后续完整核、全部 $492$ 个有限预算及居中尾界输入。幂基积分、有理求逆和秩一更新，与割圆递归、闭合二项式和、Newton 插值、移位矩及共同分母整数 Gram 矩阵的全新正 LDL 求解交叉核对；每次 Bareiss 除法余数为零、每个枢轴为正、每个求解残差为零。两套算法由同一工作者运行，不是独立算术评审或 Lean 验证。解析恒等式、可测成员资格与矩阵序由手工证明负责；结论仍不涉及维数增长的密度、零点单重性或独立 RH。
