# J.5.22 保留率很小时纯态的门槛恰为 $\tfrac15$ {#sec-klein64-threshold-small-retention}

[J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) 第 9 节的猜想是：纯态的 $\gamma_2<\tfrac15$ 时第一份胜出。对手只在三个顶点标架里逐拍任选时，它在 $0<c\le\tfrac13$ 上已经证明（J.5.16 第 7 节定理 S）；对手每一拍任取按份分开的八格时，它只在 $0<1-c\le\tfrac1{40}$ 上证明过（[J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one) 定理 P⁺），其余的 $c$ 上连权重之比逐拍不减也只证到第二拍（J.5.16 第 7 节定理 W）。本页在保留率很小的一段上证明它：$0<c\le\tfrac1{10}$ 时，在完整的八维模型里（两份各四格，对手每一拍任取两份各自的标准正交基），$\gamma_2<\tfrac15$ 的纯初态使第一份对每一列按份分开的八格胜出，而且在胜负分出之前权重之比减 $4$ 每拍至少乘上 $1.9135$；$\gamma_2=\tfrac15$ 时对手逐拍取 J.5.16 引理 20 的八格，权重之比一直是 $4$。所以这一段上纯态的门槛恰为 $\tfrac15$（第 1 节的定理与推论）。一般的态不是这样：[J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) 第 6 节在同一段 $c$ 上给出的足够的领先是 $\overline\varrho(c)=4+\tfrac{75}{32}c^2+\dots$，而 J.5.13 的下界 $r_{\mathrm{best}}(c)\ge\varrho_1(c)>4$ 说明一般的态确实需要多于 $4$ 的领先。证明是一个势函数论证：反设第一份不胜出，J.5 结论 8 第 3 条把每一拍的权重之比关进一个宽度为 $O(c^2)$ 的窗口；窗口里的势函数 $\Psi$ 每拍至少乘上 $1.9135$，而它控制权重之比减 $4$，两者矛盾。$\Psi$ 的主项来自 [J.5.21](appendix-j-s05-s21-klein64-two-beat-extremum.md#sec-klein64-two-beat-extremum) 第 2 节的一拍精确式；第二份的块不是秩一，由第 4、5 节的两条引理与势函数里的一项 $\tfrac12\breve s$ 处理。连同 J.5.20，对手任取八格时门槛恰为 $\tfrac15$ 已在 $0<c\le\tfrac1{10}$ 与 $\tfrac{39}{40}\le c<1$ 上证明；[J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) 用同类的势函数加区间算术的证书把前一段延伸到 $0<c\le\tfrac{139}{400}$（计算机辅助的证明），$\tfrac{139}{400}<c<\tfrac{39}{40}$ 仍是猜想。

证据。定理、推论、事实 1 至 4、引理 1 至 7 与推论 1 是手工推导。引理 3 是 J.5.21 命题 1 的重排；它与 (G1)、$\nu$ 的式子、(G3)(G4) 用到的恒等式、引理 4 的导数式、引理 5 的两个分解、引理 6 用到的三个式子另用符号计算核对（精确计算）。全部常数与数值不等式用精确有理数算出（开方取有理上界，舍入方向保守：上界向上、下界向下）；正文每一步都用页面上写出的数代入；只在 $c=c_0$ 处代入的理由见第 6 节末（负的部分是 $c$ 的非减函数，正的部分取 $(0,c_0]$ 上的下界），这件事另在 $(0,c_0]$ 上的二十个有理点直接代入核对过。依赖的已有结论是：J.5 结论 8 第 3 条的第二个条件（手工推导，本页以它为前提）；J.5.16 第 7 节的引理 20 与例 (2)、定理 F 与推论 F；J.5.21 第 2 节的事实 1、2 与第 6 节的命题 1。数值检验（`NUM`）：(a) 引理 7 在一般的态上（不要求可达，只要求引理的五条假设）做对抗搜索，$c=0.1,0.05,0.02$，每个 $c$ 做 120 次爬山、每次 1500 步，有效点 11 万到 16 万个；起点含 J.5.21 例 2 那种只有张量分量、$Q\approx0$ 的态与 $B_\perp$ 贴着记忆界的态，八格取摊平的基、含主方向的基与本征基再各乘一个转动，$\Psi$ 取 $10^{-13}$ 到 $10^{-2}$ 贴着零。$\Psi'\nu/((2-\delta)\Psi)$ 的最小值依次是 $1.00074$、$1.00027$、$1.000036$；$L'\sigma\nu/\Psi$ 的最小值依次是 $1.00019$、$1.00014$、$1.00011$；最差的八个点用五十位精度从矩阵重算，假设全部成立，比值全部大于 $1$。证明里的六条中间不等式（引理 6 (i)(ii)(iii)、$y'$ 的界、引理 5 (iii)、$\nu\bar y$ 的界）在所有有效点上都没有被突破。(b) 可达的轨道：纯初态，$c\in\{0.1,0.05,0.02\}$，$\mathsf z_0-4\in\{10^{-9},10^{-6},10^{-3}c^2,c^2\}$，至多 70 拍；每拍的八格取含主方向的基、摊平的基或本征基，再各乘一个转动（对齐、略偏、摊开），对四个目标（窗口内的 $\min_n\Psi_n/L_n$、一拍的比值、$L_{n+1}/L_n$、窗口内的拍数）做爬山。没有找到反例：所有轨道都在有限拍内出窗口；窗口内 $\Psi_n/L_n$ 在四位有效数字下不小于 $1.0000$；$L_{n+1}/L_n$ 的最小值依次是 $1.9519$、$1.9876$、$1.9980$；$\mathsf z_0-4=10^{-9}$ 时窗口内最多 26、24、21 拍；最差的轨道用五十位精度、同样的八格重放，与双精度一致到九位以上。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)，含义不变：保留率 $c=1-\eta$，$D_\eta$，对角块 $A,D$ 与跨叶块 $B$（跟着换叶走），结论 8 第 3 条的 $r_Q(c)$、$r_{\mathrm{best}}(c)$ 与 $\varrho_1(c)$。沿用 J.5.13，含义不变：第 8 节的 $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$，第 6 节的 $\overline\varrho(c)$；“胜出”指较轻一份的权重趋于零。沿用 [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)，含义不变：$\varepsilon=1-c$。沿用 J.5.16，含义不变：第 1 节的 $r^{(1)}_{\mathrm{best}}(c)$；第 7 节的按份分开的八格 $\mathbf f_1,\dots,\mathbf f_8$（前四格在第一份）与 $\operatorname{diag}$，$\rho_n,\mathsf S_n,\mathsf z_n,\mathsf z(\cdot)$（$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$），$\lambda_i(\cdot)$（第 $i$ 大的本征值），引理 20 与它的 $\mathfrak z(\cdot)$，例 (2)，定理 F、推论 F、定理 S、定理 W。沿用 J.5.21，含义不变：第 2 节的 $(\cdot)_0$（第一份上的矩阵去掉迹的部分）、$Q(\cdot),\breve u(\cdot),\breve s(\cdot)$ 与事实 1、2；第 6 节的命题 1。J.5.21 第 6 节的 $\mathbf u,\boldsymbol\beta,\breve x,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,R,\breve q,\mathbf r,R_\perp,w$ 在本页按第 2、3 节的定义取（$w=\tfrac14\mathsf z$ 见第 2 节；$R_\perp$ 是 $R$ 按 J.5.21 第 6 节分出的张量分量），$D$ 的秩为一时与那里一致。本页另引入的记号只在本页有效，与 J.5、J.5.13、J.5.15、J.5.16、J.5.21 的同名字母无关：$c_0,L,X,\alpha,N,\nu,Z,\mathcal G,\breve s_{\mathrm d},\Omega,\Omega_{11},\Omega_{12},\Omega_{22},\Xi,\Xi_m,t,\mathbf g,\Pi^\perp,k_u,k_\alpha,k_s,\tau,D_\perp,\Pi_{\mathbf u}^\perp,B_\perp,V_\perp,\Phi,y,\mathcal W,\mathsf S_{\boldsymbol\beta},Z_{\boldsymbol\beta},Z_R,\mathbf p,p,\varpi,\varpi_0,m_Q,P_+,\mathcal E,\mathcal C_3,\mathcal H,\mathbf u',\vartheta,\tau'_{\mathbf u},\omega,\mathbf n,\mathcal T,n_j,t_j,\boldsymbol\beta'_0,\bar x,\bar y,\Delta\boldsymbol\beta,m_\perp,\mathbf u_\perp,\chi,\Gamma_s,\Gamma_\tau,\delta,\sigma,\sigma_s,K,\kappa,\Psi,\Theta,\mu,h_1,h_2,h_3,k_x,k_y,k_h,k_1,k_2,w_{\max},\mathsf z_{\max},\nu_{\min},\nu_{\max},\iota,\bar\lambda_A,J_r,J_\tau,J_g,\bar y_{\max},\bar x_{\max},\Delta_{\max},\breve x'_{\max},K_\Delta,C_3,\mathfrak b_1,\dots,\mathfrak b_7,\mathbf a_0,\mathbf d_0,\Delta_0,\phi_0$。$\lVert\cdot\rVert$ 是弗罗贝尼乌斯范数（J.5.21 记作 $\lVert\cdot\rVert_F$），$\lVert\cdot\rVert_{\mathrm{op}}$ 是算子范数，$\lvert\cdot\rvert$ 是向量的长度；矩阵之间的 $\succeq$ 是半正定的序。

## 结论与证明的骨架

一拍沿用 J.5.16 第 7 节的写法：$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$，$\operatorname{diag}$ 取在第 $n$ 拍的八格上，两份的基可以逐拍任取。初态是纯态 $\rho_0=vv^{\!\top}$，$\mathsf z_0=\gamma_1/\gamma_2$。权重之比、八格的作用与下面所有的量都与整体的正因子无关，所以本页把每个 $\mathsf S_n$ 换成它除以 $\operatorname{Tr}D_{\mathsf S_n}$ 的倍数，仍记作 $\mathsf S_n$；于是它的第二份块的迹是 $1$，$\mathsf z_n=\operatorname{Tr}A_{\mathsf S_n}$。门序列是逐拍任取按份分开的八格的特例（J.5.13 第 8 节）。

**定理（完整八维模型；手工推导，常数用精确有理数算出）。** 设 $0<c\le c_0=\tfrac1{10}$，纯初态 $\rho_0=vv^{\!\top}$ 满足 $0<\gamma_2<\tfrac15$，即 $\mathsf z_0>4$。则第一份对每一列按份分开的八格胜出。并且，若 $\mathsf z_0,\dots,\mathsf z_{n+1}$ 都不超过 $r_Q(c)$，则

$$
\mathsf z_{n+1}-4\ \ge\ 1.87\cdot1.9135^{\,n}\,(\mathsf z_0-4).
$$

因为窗口里 $\mathsf z_{n+1}-4<5c^2$（事实 2），这也限制了权重之比停在 $r_Q(c)$ 以下的拍数。

**推论（门槛恰为 $\tfrac15$；手工推导）。** 设 $0<c\le\tfrac1{10}$。纯初态 $\rho_0=vv^{\!\top}$ 使第一份对每一列按份分开的八格都胜出，当且仅当 $\gamma_2<\tfrac15$。

*证明。* $0<\gamma_2<\tfrac15$ 是定理；$\gamma_2=0$ 时第二份一直为零；$\gamma_2=1$ 时第一份一直为零，第二份胜出。设 $\tfrac15\le\gamma_2<1$。取一组按份分开的八格，使 $v$ 在第一份的四格里等幅、在第二份只占一格，每一拍都用它。由 J.5.16 第 7 节推论 F（$\mathsf r_1=\tfrac14$、$\mathsf r_2=1$），$\gamma_2>\tfrac15$ 时第二份胜出，$\gamma_2=\tfrac15$ 时两份都不胜出。$\gamma_2=\tfrac15$ 时这组八格就是引理 20 取到最小值的八格，轨道是 J.5.16 例 (2) 的平局轨道：八格的置换与一拍可交换，$v$ 有值的五格可以互换，所以这五格的对角元每一拍都相等，权重之比一直是 $4$。∎

第二份只占一格的约化情形（第二份那一格是 $\mathbf f_5$，每一拍第二份的基都含它）是本页的特例：那时 $D=\mathbf u\mathbf u^{\!\top}$，$\breve s=\tau=0$，$B_\perp=0$，势函数只剩 $L+\sigma Q-\kappa\mathcal W$，第 4、5 节的两条引理都不需要。在这个约化情形里，[J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) 把纯态的门槛恰为 $\tfrac15$ 证明到 $0<c\le\tfrac{21}{50}$，[J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) 又证明了 $\tfrac{23}{40}\le c\le\tfrac7{10}$（都是计算机辅助的证明）。

证明的骨架如下。

1. 窗口（第 2 节）。反设第一份不胜出。由 J.5 结论 8 第 3 条，每一拍 $\mathsf z_n\le r_Q(c)$；事实 2 给出 $r_Q(c)<4+5c^2$，所以 $L_n=\mathsf z_n-4<5c^2$。引理 2 由此给出跨叶块、第一份的不均匀与第二份的摊开都是 $O(c^2)$。
2. 势函数（第 6 节）。$\Psi=L+\sigma Q+\tfrac12\breve s-\kappa\mathcal W$，其中 $\mathcal W$ 是以第二份的主方向定坐标之后的三阶储能项（第 3 节）。引理 7：在窗口里，$\Psi>0$ 推出 $L'\ge\Psi/(\sigma\nu)>0$ 与 $\Psi'\ge\Theta\Psi$，$\Theta\ge1.9135$。
3. 起点与矛盾（第 7 节）。$\Psi_0\ge0.99993\,L_0>0$，于是 $\Psi_n\ge\Theta^n\Psi_0\to\infty$，$L_{n+1}\ge\Psi_n/(\sigma\nu_n)$ 也趋于无穷，与窗口矛盾。

第二份的块 $D$ 不是秩一，处理它的有三处。其一，势函数里用完整的 $Q=\alpha-3\breve u$，跨叶块中与主方向 $\mathbf u$ 垂直的部分 $B_\perp$ 在下一拍的 $Q'$ 里带来的各项合起来非负（引理 5），所以 $B_\perp$ 不需要小。其二，势函数里的 $\tfrac12\breve s$：$L'$ 的分子里 $\breve s$ 带系数 $4$，势函数自己付掉 $(2-\delta)\cdot\tfrac12\breve s$ 之后，还剩约 $3\breve s$，用来付 $\tau=1-\lambda_1(D)$ 带来的各项；下一拍的 $\tfrac12\breve s'$ 用来付主方向偏转带来的储能项。其三，下一拍的主方向 $\mathbf u'$ 相对 $\mathbf u$ 的偏角（引理 6）只通过 $\lvert\Delta\boldsymbol\beta\rvert^2\le\Gamma_s\breve s'+\Gamma_\tau\tau$ 进入证明。

## 归一的块、记忆引理与窗口内的界

本节到第 6 节固定一拍。$\mathsf S\succeq0$ 按 $\operatorname{Tr}D=1$ 归一，八格任取，下一拍是 $\mathsf S'=(c\,\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2)/\nu$，$\nu=\operatorname{Tr}D_{\mathsf S^2}$。记 $\mathsf z=\mathsf z(\mathsf S)=\operatorname{Tr}A$，$w=\tfrac14\mathsf z$，$L=\mathsf z-4$，$X=A-w\Pi_1$（即 $A_0$），$\alpha=\lVert X\rVert^2$，$\breve u=\breve u(\mathsf S)=\lVert B\rVert^2$，$\breve s=\breve s(\mathsf S)=1-\lVert D\rVert^2$，$Q=Q(\mathsf S)=\alpha-3\breve u$。再记 $N=D_{\mathsf S^2}=D^2+B^{\!\top}B$，$Z=(A_{\mathsf S^2})_0=2wX+(X^2+BB^{\!\top})_0$，$\mathcal G=\lVert\operatorname{diag}Z\rVert^2$。$\mathsf S'$ 的对应量带撇号。$D\succeq0$、$\operatorname{Tr}D=1$ 推出 $0\le\breve s\le\tfrac34$。

**事实 1（一拍的精确式；手工推导）。** $\nu=1+\breve u-\breve s>0$，并且

$$
L'\nu=2L+\tfrac14L^2+Q+4\breve s, \tag{G1}
$$

$$
\nu X'=cZ+\varepsilon\operatorname{diag}Z,\qquad \nu B'=c\,(AB+BD),\qquad \nu D'=cN+\varepsilon\operatorname{diag}N, \tag{G2}
$$

$$
Q'\nu^2=c^2\,Q(\mathsf S^2)+(1-c^2)\,\mathcal G,\qquad Q(\mathsf S^2)=\lVert Z\rVert^2-3\lVert AB+BD\rVert^2, \tag{G3}
$$

$$
\breve s'=c^2\,\breve s(\mathsf S^2)+(1-c^2)\,\breve s_{\mathrm d},\qquad \breve s(\mathsf S^2)=1-\frac{\lVert N\rVert^2}{\nu^2},\quad \breve s_{\mathrm d}=1-\frac{\lVert\operatorname{diag}N\rVert^2}{\nu^2}. \tag{G4}
$$

*证明。* $\nu=\operatorname{Tr}D^2+\lVert B\rVert^2=1-\breve s+\breve u$，它不小于 $\lVert D\rVert^2>0$。$\operatorname{diag}$ 保持每一份的迹，所以 $\mathsf z(\mathsf S')=\mathsf z(\mathsf S^2)$；(G1) 是 J.5.21 事实 1 取 $M=\mathsf S$。$\mathsf S^2$ 的三块是 $A^2+BB^{\!\top}$、$AB+BD$、$N$；$\operatorname{diag}$ 把跨叶块变成零、不动 $\Pi_1$，而 $(A^2)_0=2wX+(X^2)_0$，这给出 (G2)。(G3) 是 J.5.21 事实 2 取 $\rho=\mathsf S^2$，再用 $Q$ 的二次齐次性除以 $\nu^2$。(G4)：由 J.5.21 事实 2 证明里的同一个恒等式 $\lVert cM+\varepsilon\operatorname{diag}M\rVert^2=c^2\lVert M\rVert^2+(1-c^2)\lVert\operatorname{diag}M\rVert^2$（取 $M=N$），$\nu^2\lVert D'\rVert^2=c^2\lVert N\rVert^2+(1-c^2)\lVert\operatorname{diag}N\rVert^2$，再用 $\operatorname{Tr}D'=1$。∎

**引理 1（记忆引理；手工推导）。** 设 $\Omega\succeq0$ 的三块是 $\Omega_{11},\Omega_{12},\Omega_{22}$，$\operatorname{Tr}\Omega_{22}>0$，$\mathsf S=(c\,\Omega+\varepsilon\operatorname{diag}\Omega)/\operatorname{Tr}\Omega_{22}$。则

- (M1) $\breve u\le c^2\mathsf z$；
- (M2) 对第二份里任一单位向量 $\mathbf g$，记 $\Pi^\perp=\Pi_2-\mathbf g\mathbf g^{\!\top}$，有 $\lVert B\Pi^\perp\rVert^2\le c\,\mathsf z\,(1-\mathbf g^{\!\top}D\mathbf g)$。

每一拍的 $\mathsf S_n$ 都是这种形式：$\mathsf S_0$ 取 $\Omega=\rho_0$（$\operatorname{Tr}\Omega_{22}=\gamma_2>0$），$\mathsf S_{n+1}$ 取 $\Omega=\mathsf S_n^2$（$\operatorname{Tr}\Omega_{22}=\nu_n>0$）。

*证明。* 半正定的分块阵可以写成 $\Omega_{12}=\Omega_{11}^{1/2}\,\Xi\,\Omega_{22}^{1/2}$，$\lVert\Xi\rVert_{\mathrm{op}}\le1$：$\Omega_{11},\Omega_{22}$ 可逆时取 $\Xi=\Omega_{11}^{-1/2}\Omega_{12}\Omega_{22}^{-1/2}$，舒尔补 $\Omega_{22}-\Omega_{12}^{\!\top}\Omega_{11}^{-1}\Omega_{12}\succeq0$ 就是 $\Xi^{\!\top}\Xi\preceq\Pi_2$；一般情形把 $\Omega_{11},\Omega_{22}$ 各加上单位阵的 $\tfrac1m$ 倍，这样得到的 $\Xi_m$ 算子范数不超过 $1$，取 $m\to\infty$ 的收敛子列。记 $t=\operatorname{Tr}\Omega_{22}$。$\operatorname{diag}$ 把跨叶块变成零并保持每一份的迹，所以 $B=c\,\Omega_{12}/t$，$\mathsf z=\operatorname{Tr}\Omega_{11}/t$，$D=(c\,\Omega_{22}+\varepsilon\operatorname{diag}\Omega_{22})/t$。(M1)：$\lVert\Omega_{12}\rVert^2\le\lVert\Omega_{11}^{1/2}\rVert_{\mathrm{op}}^2\lVert\Omega_{22}^{1/2}\rVert^2=\lambda_1(\Omega_{11})\,t$，所以 $\breve u\le c^2\lambda_1(\Omega_{11})/t\le c^2\mathsf z$。(M2)：同样 $\lVert\Omega_{12}\Pi^\perp\rVert^2\le\lambda_1(\Omega_{11})\lVert\Omega_{22}^{1/2}\Pi^\perp\rVert^2=\lambda_1(\Omega_{11})\operatorname{Tr}(\Pi^\perp\Omega_{22})$，所以 $\lVert B\Pi^\perp\rVert^2\le c^2\lambda_1(\Omega_{11})\operatorname{Tr}(\Pi^\perp\Omega_{22})/t^2$。又 $1-\mathbf g^{\!\top}D\mathbf g=\operatorname{Tr}(\Pi^\perp D)\ge c\operatorname{Tr}(\Pi^\perp\Omega_{22})/t$，因为 $\operatorname{diag}\Omega_{22}\succeq0$。两式合起来，再用 $\lambda_1(\Omega_{11})\le\operatorname{Tr}\Omega_{11}$。∎

$D_\rho$ 的秩为一时，(M1) 就是 J.5.21 事实 5 的后一条。

**事实 2（窗口；手工推导）。** J.5 结论 8 第 3 条的第二个条件说：$0<c<\sqrt{4/7}$ 时，权重之比大于 $r_Q(c)$ 的一份对每一列按份分开的八格胜出；$r_Q(c)$ 是 $(12-21c^2)r^2-(48-30c^2)r-9c^2$ 的正根。$0<c\le\tfrac1{10}$ 时 $r_Q(c)<4+5c^2$。

*证明。* 把 $r=4+5c^2$ 代入二次式，得

$$
(12-21c^2)(4+5c^2)^2-(48-30c^2)(4+5c^2)-9c^2=15c^2-390c^4-525c^6=c^2\bigl(15-390c^2-525c^4\bigr),
$$

$c\le\tfrac1{10}$ 时括号不小于 $15-3.9-0.0525\ge11.04>0$。二次式在 $r=0$ 处是 $-9c^2<0$，首项系数 $12-21c^2>0$，所以它的正根小于 $4+5c^2$。∎

**引理 2（窗口内的界；手工推导，只用事实 1 与引理 1）。** 记 $k_u=4+5c_0^2$，$k_\alpha=5(1+k_uc_0^2)+3k_u$，$k_s=\tfrac14k_\alpha$（数值见第 8 节）。设 $0<c\le c_0$，$\mathsf S$ 满足 (M1)，$0<L\le5c^2$，并且一拍之后 $L'\le5c^2$。则 $\breve u\le k_uc^2$，$\alpha\le k_\alpha c^2$，$\breve s\le k_sc^2$。

*证明。* $\breve u\le c^2\mathsf z=c^2(4+L)\le c^2(4+5c_0^2)$。由 (G1)，$Q+4\breve s=L'\nu-2L-\tfrac14L^2\le L'\nu\le5c^2(1+\breve u)\le5c^2(1+k_uc_0^2)$，这里用了 $L>0$ 与 $\nu\le1+\breve u$。因为 $\breve s\ge0$，$\alpha=Q+3\breve u\le5c^2(1+k_uc_0^2)+3k_uc^2$。因为 $Q\ge-3\breve u$，$4\breve s\le5c^2(1+k_uc_0^2)+3\breve u\le k_\alpha c^2$。∎

**事实 3（初等不等式；手工推导）。** 对第一份上迹为零的对称阵 $M$：

- (E1) $\lVert M\rVert_{\mathrm{op}}\le\tfrac{\sqrt3}2\lVert M\rVert$：本征值之和为零，所以 $\lambda_i^2=(\sum_{j\ne i}\lambda_j)^2\le3\sum_{j\ne i}\lambda_j^2$，即 $4\lambda_i^2\le3\lVert M\rVert^2$。
- (E2) $\lvert\operatorname{Tr}M^3\rvert\le\lVert M\rVert_{\mathrm{op}}\lVert M\rVert^2$：$\lvert\sum\lambda_i^3\rvert\le\max\lvert\lambda_i\rvert\sum\lambda_i^2$。
- (E3) $\operatorname{Tr}M^4\ge\tfrac14\lVert M\rVert^4$：四项的柯西不等式 $(\sum\lambda_i^2)^2\le4\sum\lambda_i^4$。
- (E4) 这一条对尺寸相容的任意矩阵 $M_1,M_2$ 成立：$M_1$ 是第一份上的方阵时 $\lVert(M_1)_0\rVert\le\lVert M_1\rVert$（去迹是弗罗贝尼乌斯内积下的正交投影）；$\lVert M_1M_2\rVert\le\lVert M_1\rVert_{\mathrm{op}}\lVert M_2\rVert$，$\lVert M_2M_1\rVert\le\lVert M_2\rVert\lVert M_1\rVert_{\mathrm{op}}$。

对 $4\times4$ 的 $P\succeq0$：

- (E5) $\lVert P_0\rVert^2=\lVert P\rVert^2-\tfrac14(\operatorname{Tr}P)^2\le\tfrac34(\operatorname{Tr}P)^2$，因为本征值非负时 $\sum p_i^2\le(\sum p_i)^2$；$P$ 的秩为一时取等号。
- (E6) 若 $\operatorname{Tr}P=1$，本征值 $p_1\ge p_2\ge\dots$，则 $1-p_1\le1-\lVert P\rVert^2$，因为 $\sum p_i^2\le p_1\sum p_i=p_1$；并且 $p_2\le1-p_1$。所以 $1-\lVert P\rVert^2<\tfrac12$ 时 $p_1>\tfrac12>p_2$，最大本征值是单重的。

## 以第二份的主方向定坐标

本节设 $\breve s<\tfrac12$。由 (E6)，$D$ 的最大本征值单重；取 $\mathbf u$ 为它的单位本征向量（差一个符号），$\lambda_1(D)=1-\tau$，$D_\perp=D-\lambda_1(D)\,\mathbf u\mathbf u^{\!\top}\succeq0$，$\Pi_{\mathbf u}^\perp=\Pi_2-\mathbf u\mathbf u^{\!\top}$。记 $\boldsymbol\beta=B\mathbf u$，$B_\perp=B\,\Pi_{\mathbf u}^\perp$，于是 $B=\boldsymbol\beta\mathbf u^{\!\top}+B_\perp$，$B_\perp\mathbf u=0$。再记 $\breve x=\tfrac12\lvert\boldsymbol\beta\rvert$，$\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$（$\boldsymbol\beta=0$ 时 $\mathbf e$ 任取一个单位向量，下面的式子仍成立），$T_{\mathbf e}=4\mathbf e\mathbf e^{\!\top}-\Pi_1$，$\Pi_{\mathbf e}^\perp=\Pi_1-\mathbf e\mathbf e^{\!\top}$，以及

$$
\Phi(\boldsymbol\beta)=\breve x\,T_{\mathbf e}=\frac{2\boldsymbol\beta\boldsymbol\beta^{\!\top}}{\lvert\boldsymbol\beta\rvert}-\tfrac12\lvert\boldsymbol\beta\rvert\,\Pi_1\ \ (\Phi(0)=0),\qquad R=X-\Phi(\boldsymbol\beta),\quad y=\lVert R\rVert,\quad \breve q=\mathbf e^{\!\top}R\,\mathbf e,\quad \mathbf r=\Pi_{\mathbf e}^\perp R\,\mathbf e,\quad \mathcal W=\breve x\,y^2+y^3 .
$$

$\Phi$ 是偶函数，所以 $\mathcal W$ 不依赖 $\mathbf u$ 的符号。$\mathsf S_{\boldsymbol\beta}$ 记第一份与 $\mathbf u$ 张成的五维空间上、三块为 $A$、$\boldsymbol\beta$、$1$ 的对称阵；它就是第二份块换成 $\mathbf u\mathbf u^{\!\top}$ 的 $\mathsf S$。记 $Z_{\boldsymbol\beta}=(A_{\mathsf S_{\boldsymbol\beta}^2})_0=2wX+(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0$，$V_\perp=(B_\perp B_\perp^{\!\top})_0$。

**事实 4（坐标里的几条关系；手工推导）。**

- (a) $\tau\le\breve s$，$\lVert D_\perp\rVert_{\mathrm{op}}\le\tau$，$\operatorname{Tr}D_\perp^2\le\tau^2$，$\breve u=4\breve x^2+\lVert B_\perp\rVert^2$，$BB^{\!\top}=\boldsymbol\beta\boldsymbol\beta^{\!\top}+B_\perp B_\perp^{\!\top}$。
- (b) $T_{\mathbf e}\mathbf e=3\mathbf e$，$T_{\mathbf e}^2=2T_{\mathbf e}+3\Pi_1$，$\lVert T_{\mathbf e}\rVert_{\mathrm{op}}=3$，$\lVert T_{\mathbf e}\rVert=\sqrt{12}$，$(T_{\mathbf e}^2+4\mathbf e\mathbf e^{\!\top})_0=3T_{\mathbf e}$。
- (c) $Q(\mathsf S_{\boldsymbol\beta})=\alpha-3\lvert\boldsymbol\beta\rvert^2=Q+3\lVert B_\perp\rVert^2=8\breve x\breve q+y^2$。
- (d) $\lvert\breve q\rvert\le\tfrac{\sqrt3}2y$，$\tfrac43\breve q^2+2\lvert\mathbf r\rvert^2\le y^2$，$\lvert\breve q\rvert+\lvert\mathbf r\rvert\le\tfrac{\sqrt5}2y\le1.12\,y$。
- (e) $(A+\lambda_1(D))\boldsymbol\beta=2\breve x\,\mathbf p$，其中 $\mathbf p=\varpi\,\mathbf e+\mathbf r$，$\varpi=w+\lambda_1(D)+3\breve x+\breve q$。记 $p=\lvert\mathbf p\rvert$。

*证明。* (a) 由 (E6) 取 $P=D$；$D_\perp$ 的本征值是 $D$ 的其余本征值，都不超过它们的和 $\tau$。$\Pi_{\mathbf u}^\perp$ 与 $\mathbf u\mathbf u^{\!\top}$ 是互补的正交投影，所以 $\lVert B\rVert^2=\lVert B\mathbf u\mathbf u^{\!\top}\rVert^2+\lVert B_\perp\rVert^2$；交叉项 $\boldsymbol\beta\mathbf u^{\!\top}B_\perp^{\!\top}=\boldsymbol\beta(B_\perp\mathbf u)^{\!\top}=0$。(b) $\mathbf e\mathbf e^{\!\top}$ 是投影，$T_{\mathbf e}$ 的本征值是 $3,-1,-1,-1$；$4\mathbf e\mathbf e^{\!\top}=T_{\mathbf e}+\Pi_1$，所以 $T_{\mathbf e}^2+4\mathbf e\mathbf e^{\!\top}=3T_{\mathbf e}+4\Pi_1$。(c) 第一个等号是 $Q$ 的定义（$\mathsf S_{\boldsymbol\beta}$ 的跨叶块是 $\boldsymbol\beta$），第二个由 (a)；第三个是 J.5.21 命题 1 的第一式：$\lVert\breve xT_{\mathbf e}+R\rVert^2-12\breve x^2=2\breve x\langle T_{\mathbf e},R\rangle+y^2$，$\langle T_{\mathbf e},R\rangle=4\breve q$。(d) 第一条是 (E1)。按 J.5.21 第 6 节把 $R$ 分成三个分量，$y^2=\tfrac43\breve q^2+2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2$；再由柯西不等式，$\lvert\breve q\rvert+\lvert\mathbf r\rvert\le(\tfrac34+\tfrac12)^{1/2}(\tfrac43\breve q^2+2\lvert\mathbf r\rvert^2)^{1/2}$，而 $\tfrac54\le1.12^2$。(e) $A=w\Pi_1+\breve xT_{\mathbf e}+R$，$\boldsymbol\beta=2\breve x\mathbf e$，$T_{\mathbf e}\mathbf e=3\mathbf e$，$R\mathbf e=\breve q\mathbf e+\mathbf r$。∎

**引理 3（J.5.21 命题 1 的重排；手工推导，另用符号计算核对）。** 记 $\mathcal Q_{\boldsymbol\beta}=Q(\mathsf S_{\boldsymbol\beta}^2)=\lVert Z_{\boldsymbol\beta}\rVert^2-3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2$。则

$$
\mathcal Q_{\boldsymbol\beta}=m_Q\,Q(\mathsf S_{\boldsymbol\beta})+P_++\breve x\,\mathcal E+\mathcal C_3,
$$

$$
\begin{aligned}
m_Q&=(2+3\breve x)(2+\breve x)+\tfrac14L\,(8+L+11\breve x),\qquad P_+=3\breve x^2L\,\bigl(4+\tfrac34L+6\breve x\bigr),\\
\mathcal E&=-\bigl(20+5\breve x+\tfrac{23}4L\bigr)y^2+(48+12\breve x+12L)\,\lvert R\mathbf e\rvert^2+16\breve x\,\breve q^2,\\
\mathcal C_3&=(4w-4\breve x)\operatorname{Tr}R^3+16\breve x\,\mathbf e^{\!\top}R^3\mathbf e-4\breve x\,\breve q\,y^2+\bigl(\operatorname{Tr}R^4-\tfrac14y^4\bigr).
\end{aligned}
$$

*证明。* J.5.21 命题 1 的证明只用 $M^2$ 的分块乘法与 $\operatorname{Tr}R=0$，不用半正定，所以它的第二式对 $M=\mathsf S_{\boldsymbol\beta}$ 成立（$\boldsymbol\beta=0$ 时两边都等于 $\lVert2wR+(R^2)_0\rVert^2$，直接成立）。把 $w=1+\tfrac14L$ 代入：$12\breve x^2(w-1)(3w+1+6\breve x)=P_+$；$m_Q\cdot8\breve x$ 等于 $\breve q$ 的系数 $32w^2\breve x+(88w-24)\breve x^2+24\breve x^3$；$m_Q-\breve x(20+5\breve x+\tfrac{23}4L)$ 等于 $y^2$ 的系数 $4w^2-12w\breve x-2\breve x^2$；$\breve x(48+12\breve x+12L)=48w\breve x+12\breve x^2$；其余各项照抄。∎

**推论 1（手工推导，只用引理 3、事实 3、4）。** 若 $L\ge0$，$0\le\breve x\le2$，则

$$
\mathcal Q_{\boldsymbol\beta}\ \ge\ m_Q\,Q(\mathsf S_{\boldsymbol\beta})-\mathcal H,\qquad \mathcal H=\bigl(20+5\breve x+\tfrac{23}4L\bigr)\breve x\,y^2+2\sqrt3\,(w+4\breve x)\,y^3 .
$$

*证明。* $P_+\ge0$；$\mathcal E$ 的后两项非负。$0\le\breve x\le2\le2w$，所以 $\lvert4w-4\breve x\rvert\le4w$，再由 (E1)(E2)，$\lvert(4w-4\breve x)\operatorname{Tr}R^3\rvert\le4w\cdot\tfrac{\sqrt3}2y^3=2\sqrt3\,wy^3$。$16\breve x\lvert\mathbf e^{\!\top}R^3\mathbf e\rvert\le16\breve x\lVert R\rVert_{\mathrm{op}}^3\le16(\tfrac{\sqrt3}2)^3\breve xy^3=6\sqrt3\,\breve xy^3$。$4\breve x\lvert\breve q\rvert y^2\le2\sqrt3\,\breve xy^3$。(E3) 给出最后一项非负。∎

**引理 4（$\Phi$ 的利普希茨常数；手工推导，导数式另用符号计算核对）。** 对第一份里任意两个向量，$\lVert\Phi(\mathbf b_1)-\Phi(\mathbf b_2)\rVert\le2\sqrt2\,\lvert\mathbf b_1-\mathbf b_2\rvert$。

*证明。* 在 $\mathbf b=r\mathbf e_1\ne0$ 处（$\mathbf e_1$ 是第一份的一个单位向量，坐标取以它为首的正交基），对方向 $\mathbf h$ 求导：

$$
D\Phi(\mathbf b)[\mathbf h]=2(\mathbf h\mathbf e_1^{\!\top}+\mathbf e_1\mathbf h^{\!\top})-2h_1\,\mathbf e_1\mathbf e_1^{\!\top}-\tfrac12h_1\,\Pi_1,\qquad \lVert D\Phi(\mathbf b)[\mathbf h]\rVert^2=3h_1^2+8(h_2^2+h_3^2+h_4^2)\le8\lvert\mathbf h\rvert^2 .
$$

（对角元是 $\tfrac32h_1$ 与三个 $-\tfrac12h_1$，第一行与第一列的其余元是 $2h_i$。）一般的 $\mathbf b\ne0$ 由转动化为这种情形。线段不经过原点时沿线段积分；经过原点时在原点分成两段，$\Phi$ 在原点连续（$\lVert\Phi(\mathbf b)\rVert=\sqrt3\lvert\mathbf b\rvert$），两段的长度之和就是 $\lvert\mathbf b_1-\mathbf b_2\rvert$。∎

## 跨叶块的垂直部分

**引理 5（$B_\perp$ 在 $Q(\mathsf S^2)$ 里的各项合起来非负；手工推导，两个分解另用符号计算核对）。** 设 $\breve s<\tfrac12$，记号同第 3 节。

- (i) $AB+BD=(A+\lambda_1(D))\boldsymbol\beta\,\mathbf u^{\!\top}+(AB_\perp+B_\perp D_\perp)$，两项弗罗贝尼乌斯正交，所以 $\lVert AB+BD\rVert^2=\lvert(A+\lambda_1(D))\boldsymbol\beta\rvert^2+\lVert AB_\perp+B_\perp D_\perp\rVert^2$。
- (ii) $Z=Z_{\boldsymbol\beta}+V_\perp$，并且

$$
Q(\mathsf S^2)=\mathcal Q_{\boldsymbol\beta}+3\tau\,\boldsymbol\beta^{\!\top}\bigl(2A+(1+\lambda_1(D))\Pi_1\bigr)\boldsymbol\beta+2\langle Z_{\boldsymbol\beta},V_\perp\rangle+\lVert V_\perp\rVert^2-3\lVert AB_\perp+B_\perp D_\perp\rVert^2 .
$$

- (iii) 若还有 $L\ge0$、$\breve x\le2$，并且 $2\lVert Z_{\boldsymbol\beta}\rVert+3(\lambda_1(A)+\tau)^2\le12$，则 $Q(\mathsf S^2)\ge m_QQ-\mathcal H$。

*证明。* (i) $D=\lambda_1(D)\mathbf u\mathbf u^{\!\top}+D_\perp$，$D_\perp\mathbf u=0$，$B_\perp\mathbf u=0$，所以 $BD=\lambda_1(D)\boldsymbol\beta\mathbf u^{\!\top}+B_\perp D_\perp$。第二项右乘 $\mathbf u$ 为零，而 $\langle\mathbf x\mathbf u^{\!\top},M\rangle=\mathbf x^{\!\top}M\mathbf u$，所以两项正交。(ii) 由事实 4 (a)，$(X^2+BB^{\!\top})_0=(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0+V_\perp$。再由 (i)，并用 $\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2-\lvert(A+\lambda_1(D))\boldsymbol\beta\rvert^2=(1-\lambda_1(D))\,\boldsymbol\beta^{\!\top}\bigl(2A+(1+\lambda_1(D))\Pi_1\bigr)\boldsymbol\beta$。(iii) (ii) 的第二项非负，因为 $A\succeq0$。由 (E5)，$\lVert V_\perp\rVert\le\lVert B_\perp\rVert^2$；由 (E4) 与事实 4 (a)，$\lVert AB_\perp+B_\perp D_\perp\rVert\le(\lambda_1(A)+\tau)\lVert B_\perp\rVert$。所以

$$
Q(\mathsf S^2)\ \ge\ \mathcal Q_{\boldsymbol\beta}-\bigl[2\lVert Z_{\boldsymbol\beta}\rVert+3(\lambda_1(A)+\tau)^2\bigr]\lVert B_\perp\rVert^2 .
$$

由推论 1 与事实 4 (c)，$\mathcal Q_{\boldsymbol\beta}\ge m_QQ+3m_Q\lVert B_\perp\rVert^2-\mathcal H$，而 $\breve x,L\ge0$ 时 $m_Q\ge4$。所以 $\lVert B_\perp\rVert^2$ 的系数不小于 $12-2\lVert Z_{\boldsymbol\beta}\rVert-3(\lambda_1(A)+\tau)^2\ge0$。∎

## 下一拍主方向的偏角

设 $\breve s<\tfrac12$，$\breve s'<\tfrac14$。取 $\mathbf u'$ 为 $D'$ 的单位最大本征向量，符号取 $\langle\mathbf u,\mathbf u'\rangle\ge0$，$\vartheta$ 为两者的夹角。记

$$
\tau'_{\mathbf u}=1-\mathbf u^{\!\top}D'\mathbf u,\qquad \omega=\frac{\operatorname{Tr}(\Pi_{\mathbf u}^\perp N)}{\nu},\qquad \mathbf n=\Pi_{\mathbf u}^\perp N\mathbf u,\qquad \boldsymbol\beta'_0=B'\mathbf u,\qquad \bar x=\tfrac12\lvert\boldsymbol\beta'_0\rvert,\qquad \Delta\boldsymbol\beta=B'\mathbf u'-\boldsymbol\beta'_0,
$$

以及 $m_\perp=\lVert AB_\perp+B_\perp D_\perp\rVert_{\mathrm{op}}/\nu$。直接展开（另用符号计算核对）：$\omega=(\operatorname{Tr}D_\perp^2+\lVert B_\perp\rVert^2)/\nu$，$\mathbf n=B_\perp^{\!\top}\boldsymbol\beta$，并且由 (G2)，$\boldsymbol\beta'_0=c\,(A+\lambda_1(D))\boldsymbol\beta/\nu=2c\breve x\,\mathbf p/\nu$（事实 4 (e)），所以 $\bar x=c\breve x\,p/\nu$。

**引理 6（下一拍主方向的偏角；手工推导，只用事实 1、3、4 与引理 5 (i)）。**

- (i) $\sin^2\vartheta\le\tau'_{\mathbf u}/(1-2\breve s')$。
- (ii) $\tau'_{\mathbf u}\le\breve s'/(1+c)+\omega+2\varepsilon\lvert\mathbf n\rvert/\nu$。
- (iii) $\lvert\Delta\boldsymbol\beta\rvert\le2\bar x\sin^2\vartheta+c\,m_\perp\sin\vartheta$。
- (iv) 另设 $\tau\le\breve s\le k_sc^2$，$\breve s'\le k_sc^2$，$\lVert B_\perp\rVert^2\le c\mathsf z\tau$，$\breve x\le k_xc$，$\bar x\le\bar x_{\max}$，$\mathsf z\le\mathsf z_{\max}$，$\lambda_1(A)+\tau\le\bar\lambda_A$，$\nu\ge\nu_{\min}$，并记 $\chi=1/(1-2k_sc^2)$。则 $\lvert\Delta\boldsymbol\beta\rvert^2\le\Gamma_s\breve s'+\Gamma_\tau\tau$，其中

$$
\Gamma_s=24\chi^2\bar x_{\max}^2\,k_sc^2,\qquad \Gamma_\tau=\frac{24\chi^2\bar x_{\max}^2\bigl[(k_sc^2+c\,\mathsf z_{\max})^2k_sc^2+16k_x^2c^3\mathsf z_{\max}\bigr]+2c^3\bar\lambda_A^2\,\mathsf z_{\max}}{\nu_{\min}^2}.
$$

*证明。* (i) 写 $\mathbf u=\cos\vartheta\,\mathbf u'+\sin\vartheta\,\mathbf u'_\perp$，$\mathbf u'_\perp\perp\mathbf u'$ 是单位向量。交叉项为零（$D'\mathbf u'=\lambda_1(D')\mathbf u'$），所以 $\mathbf u^{\!\top}D'\mathbf u\le\lambda_1(D')\cos^2\vartheta+\lambda_2(D')\sin^2\vartheta$，即 $\sin^2\vartheta\,(\lambda_1(D')-\lambda_2(D'))\le\lambda_1(D')-\mathbf u^{\!\top}D'\mathbf u\le\tau'_{\mathbf u}$。由 (E6)，$\lambda_1(D')\ge1-\breve s'$，$\lambda_2(D')\le1-\lambda_1(D')\le\breve s'$，所以 $\lambda_1(D')-\lambda_2(D')\ge1-2\breve s'>0$。

(ii) 由 (G2)，$\tau'_{\mathbf u}=\operatorname{Tr}(\Pi_{\mathbf u}^\perp D')=c\,\omega+\varepsilon\,\mathcal T$，其中 $\mathcal T=\operatorname{Tr}(\Pi_{\mathbf u}^\perp\operatorname{diag}N)/\nu=\sum_jn_j(1-t_j^2)$；这里 $j$ 取第二份的四格，$n_j=\mathbf f_j^{\!\top}N\mathbf f_j/\nu\ge0$，$\sum_jn_j=1$，$t_j=\langle\mathbf f_j,\mathbf u\rangle$。又 $\breve s_{\mathrm d}=1-\sum_jn_j^2$，所以 $\mathcal T-\breve s_{\mathrm d}=\sum_jn_j(n_j-t_j^2)=\sum_jn_j\,\mathbf f_j^{\!\top}(N/\nu-\mathbf u\mathbf u^{\!\top})\mathbf f_j$。把 $N$ 按 $\mathbf u$ 与 $\Pi_{\mathbf u}^\perp$ 分块，并用 $\mathbf u^{\!\top}N\mathbf u/\nu=1-\omega$：

$$
\frac N\nu-\mathbf u\mathbf u^{\!\top}=-\omega\,\mathbf u\mathbf u^{\!\top}+\frac{\mathbf u\mathbf n^{\!\top}+\mathbf n\mathbf u^{\!\top}}{\nu}+\frac{\Pi_{\mathbf u}^\perp N\Pi_{\mathbf u}^\perp}{\nu}.
$$

第一项的贡献不大于零。第三项的贡献不超过 $\sum_j\mathbf f_j^{\!\top}\Pi_{\mathbf u}^\perp N\Pi_{\mathbf u}^\perp\mathbf f_j/\nu=\omega$（$0\le n_j\le1$，被加项非负）。第二项的贡献是 $\tfrac2\nu\sum_jn_jt_j\langle\mathbf f_j,\mathbf n\rangle$，由柯西不等式不超过 $\tfrac2\nu(\sum_jn_j^2t_j^2)^{1/2}\lvert\mathbf n\rvert\le2\lvert\mathbf n\rvert/\nu$（$\sum_jn_j^2t_j^2\le\sum_jn_j=1$；$\mathbf n$ 在第二份里，$\sum_j\langle\mathbf f_j,\mathbf n\rangle^2=\lvert\mathbf n\rvert^2$）。所以 $\tau'_{\mathbf u}\le c\,\omega+\varepsilon(\breve s_{\mathrm d}+\omega+2\lvert\mathbf n\rvert/\nu)$。最后由 (G4) 与 $\breve s(\mathsf S^2)\ge0$，$(1-c^2)\breve s_{\mathrm d}\le\breve s'$，而 $\varepsilon/(1-c^2)=1/(1+c)$。

(iii) 写 $\mathbf u'=\cos\vartheta\,\mathbf u+\sin\vartheta\,\mathbf u_\perp$，$\mathbf u_\perp\perp\mathbf u$ 是单位向量。由 (G2) 与引理 5 (i)，$B'\mathbf u_\perp=c\,(AB_\perp+B_\perp D_\perp)\mathbf u_\perp/\nu$，它的长度不超过$c\,m_\perp$。于是 $\Delta\boldsymbol\beta=(\cos\vartheta-1)\boldsymbol\beta'_0+\sin\vartheta\,B'\mathbf u_\perp$；$0\le\cos\vartheta\le1$，所以 $1-\cos\vartheta\le1-\cos^2\vartheta=\sin^2\vartheta$。

(iv) 由 (iii) 与 $\sin\vartheta\le1$，$\lvert\Delta\boldsymbol\beta\rvert^2\le8\bar x^2\sin^4\vartheta+2c^2m_\perp^2$。逐项：

- 由 (i)，$\sin^4\vartheta\le\chi^2\tau_{\mathbf u}'^2$；由 (ii) 与 $(a+b+d)^2\le3(a^2+b^2+d^2)$，$\tau_{\mathbf u}'^2\le3\bigl[\breve s'^2+\omega^2+4\lvert\mathbf n\rvert^2/\nu^2\bigr]$，而 $\breve s'^2\le k_sc^2\,\breve s'$。
- 由事实 4 (a)，$\operatorname{Tr}D_\perp^2\le\tau^2$，所以 $\omega\le(\tau+c\mathsf z)\tau/\nu$，$\omega^2\le(k_sc^2+c\,\mathsf z_{\max})^2k_sc^2\,\tau/\nu_{\min}^2$。
- $\lvert\mathbf n\rvert=\lvert B_\perp^{\!\top}\boldsymbol\beta\rvert\le\lVert B_\perp\rVert\cdot2\breve x$，所以 $4\lvert\mathbf n\rvert^2/\nu^2\le16k_x^2c^2\cdot c\,\mathsf z_{\max}\tau/\nu_{\min}^2$。
- $m_\perp\le(\lambda_1(A)+\tau)\lVert B_\perp\rVert/\nu$（(E4) 与事实 4 (a)），所以 $2c^2m_\perp^2\le2c^3\bar\lambda_A^2\mathsf z_{\max}\tau/\nu_{\min}^2$。

代入即得。∎

$\lvert\mathbf n\rvert$ 只有 $\sqrt\tau$ 的量级，所以它只能在平方之后进入 $\Gamma_\tau$；$\sin^2\vartheta$ 本身不是 $\tau$ 的线性量，下面只用 $\lvert\Delta\boldsymbol\beta\rvert^2$。

## 势函数与一拍引理

取参数

$$
\delta=9c^3,\qquad \sigma=\frac1{2-\delta-4c^2},\qquad K=14,\qquad \kappa=K\sigma c^2,\qquad \sigma_s=\tfrac12,\qquad \Psi(\mathsf S)=L+\sigma Q+\sigma_s\breve s-\kappa\,\mathcal W ,
$$

$\mathcal W=\breve xy^2+y^3$ 由 $\mathsf S$ 自己的主方向 $\mathbf u$ 定出。辅助参数 $h_1=h_2=\tfrac1{40}$，$h_3=\tfrac1{100}$。窗口常数（第 8 节的表给出数值，与 $c$ 无关的取在 $c_0$ 处，开方取有理上界）：$k_x=\sqrt{1+\tfrac54c_0^2}$，$w_{\max}=1+\tfrac54c_0^2$，$k_y=\sqrt{k_\alpha}+\sqrt{12}\,k_x$，$k_h=2w_{\max}\sqrt{k_\alpha}+\tfrac{\sqrt3}2c_0(k_\alpha+k_u)$，$k_1=2w_{\max}+16k_xc_0+\tfrac{\sqrt3}2k_yc_0$，$k_2=2+\tfrac54c_0^2+3k_xc_0+1.12\,k_yc_0$；随 $c$ 变的有 $\mathsf z_{\max}=4+5c^2$，$\nu_{\min}=1-k_sc^2$，$\nu_{\max}=1+k_uc^2$，$\iota=\nu_{\min}^{-2}$，$\bar\lambda_A=w_{\max}+\tfrac{\sqrt3}2\sqrt{k_\alpha}\,c+k_sc^2$。

**引理 7（一拍；手工推导，常数用精确有理数算出）。** 设 $0<c\le c_0=\tfrac1{10}$，$\mathsf S\succeq0$，$\operatorname{Tr}D=1$，八格任取，并且

- (H1) $0<L\le5c^2$；
- (H2) $\breve u\le k_uc^2$，$\alpha\le k_\alpha c^2$，$\breve s\le k_sc^2$；
- (H3) $\lVert B_\perp\rVert^2\le c\,\mathsf z\,\tau$；
- (H4) $\Psi(\mathsf S)>0$；
- (H5) 下一拍 $\breve s'\le k_sc^2$。

则

$$
\text{(i)}\ \ L'\ \ge\ \frac{\Psi(\mathsf S)}{\sigma\nu}\ >\ 0,\qquad\qquad \text{(ii)}\ \ \Psi(\mathsf S')\ \ge\ \frac{2-\delta}{\nu}\,\Psi(\mathsf S)\ \ge\ \Theta\,\Psi(\mathsf S),\qquad \Theta=\frac{2-\delta}{1+k_uc^2}.
$$

(H5) 只用来保证 $\mathbf u'$ 有定义并给出引理 6 (iv) 里 $\breve s'$ 的界；第 7 节的反设之下它自动成立。

**由假设推出的界。** $k_sc^2\le k_sc_0^2<\tfrac14$，所以 $\breve s$ 与 $\breve s'$ 都小于 $\tfrac14$，$\mathbf u$、$\mathbf u'$ 有定义。

- $\breve x=\tfrac12\lvert\boldsymbol\beta\rvert\le\tfrac12\sqrt{\breve u}\le k_xc$；$\tfrac14L\le\tfrac54c^2$，$w\le w_{\max}$；$\mathsf z\le\mathsf z_{\max}$；
- $y\le\lVert X\rVert+\lVert\Phi(\boldsymbol\beta)\rVert=\sqrt\alpha+\sqrt{12}\,\breve x\le k_yc$；$\tau\le\breve s\le k_sc^2$；$\nu_{\min}\le\nu\le\nu_{\max}$；
- 由 (E4)(E5)、(E1) 与 $\lvert\boldsymbol\beta\rvert^2\le\breve u$，$\sqrt{\mathcal G}\le\lVert Z\rVert\le2w\sqrt\alpha+\tfrac{\sqrt3}2\alpha+\tfrac{\sqrt3}2\breve u\le k_hc$，同样 $\lVert Z_{\boldsymbol\beta}\rVert\le k_hc$（$\operatorname{diag}$ 是弗罗贝尼乌斯正交投影）；
- $\lambda_1(A)\le w+\lVert X\rVert_{\mathrm{op}}\le w_{\max}+\tfrac{\sqrt3}2\sqrt{k_\alpha}\,c$，所以 $\lambda_1(A)+\tau\le\bar\lambda_A$；
- $\lvert\breve q\rvert\le\tfrac{\sqrt3}2k_yc<1$，$\lambda_1(D)\ge1-\breve s>\tfrac34$，$w\ge1$，所以 $\varpi>0$，$p=(\varpi^2+\lvert\mathbf r\rvert^2)^{1/2}$ 满足 $0\le p-\varpi\le\lvert\mathbf r\rvert$；又 $\lambda_1(D)\le1$，所以 $p\le w+1+3\breve x+\lvert\breve q\rvert+\lvert\mathbf r\rvert\le2+\tfrac54c^2+3k_xc+1.12\,k_yc\le k_2$。由此 $\bar x=c\breve xp/\nu\le\bar x_{\max}=c\cdot k_xc\cdot k_2/\nu_{\min}$。

这些用到第 8 节表中的条件：$k_xc_0\le\tfrac8{13}$（从而 $\breve x\le2$），$\tfrac{\sqrt3}2k_yc_0<1$，$k_sc_0^2<\tfrac14$，$c_0\mathsf z_{\max}\le1$，$\sigma\ge\tfrac12$。

*证明 (i)。* 由 (G1)，$L'\nu\ge2L+Q+4\breve s$。$\delta+4c^2\ge0$，所以 $\sigma\ge\tfrac12$，$\sigma(2L+Q)-(L+\sigma Q)=(2\sigma-1)L\ge0$。于是 $2L+Q\ge(L+\sigma Q)/\sigma=(\Psi+\kappa\mathcal W-\sigma_s\breve s)/\sigma\ge(\Psi-\sigma_s\breve s)/\sigma$，$L'\nu\ge\Psi/\sigma+(4-\sigma_s/\sigma)\breve s\ge\Psi/\sigma$，最后一步用了 $\sigma_s/\sigma\le2\sigma_s=1\le4$。除以 $\nu>0$。∎

*证明 (ii)。* 分五步。

*第 0 步：精确的差式。* 由 (G1)(G3) 与 $1-(2-\delta)\sigma=-4c^2\sigma$，

$$
\begin{aligned}
\Psi'\nu-(2-\delta)\Psi={}&\delta L+\tfrac14L^2-4c^2\sigma Q+\frac{\sigma c^2\,Q(\mathsf S^2)}{\nu}+\frac{\sigma(1-c^2)\,\mathcal G}{\nu}\\
&+\bigl(4-(2-\delta)\sigma_s\bigr)\breve s+\sigma_s\nu\,\breve s'+(2-\delta)\kappa\,\mathcal W-\kappa\nu\,\mathcal W' .
\end{aligned}\tag{1}
$$

引理 5 (iii) 的条件由 $2k_hc+3\bar\lambda_A^2\le12$ 保证（表中的条件 [$B_\perp$]）。把 $Q(\mathsf S^2)\ge m_QQ-\mathcal H$ 除以 $\nu>0$ 再乘以 $\sigma c^2>0$，不等号方向不变：$\sigma c^2Q(\mathsf S^2)/\nu\ge\sigma c^2m_QQ/\nu-\sigma c^2\mathcal H/\nu$。于是 (1) 里 $Q$ 的系数合起来是 $\sigma c^2\mu$，$\mu=m_Q/\nu-4$。

*第 1 步：$Q$ 的项。* 由事实 4 (a) 与 $\nu=1+\breve u-\breve s$，

$$
\nu\mu=m_Q-4-4\breve u+4\breve s=8\breve x-13\breve x^2+\tfrac14L\,(8+L+11\breve x)+4\bigl(\breve s-\lVert B_\perp\rVert^2\bigr).
$$

由 (H3) 与 $c\mathsf z\le c_0\mathsf z_{\max}\le1$，$\lVert B_\perp\rVert^2\le\tau\le\breve s$；又 $\breve x\le\tfrac8{13}$、$L\ge0$，所以 $\mu\ge0$，$Q\ge0$ 时这一项非负。$Q<0$ 时，由 (H4)，$\sigma\lvert Q\rvert<L+\sigma_s\breve s-\kappa\mathcal W\le L+\sigma_s\breve s$；去掉 $\nu\mu$ 里的负项，$\nu\mu\le8\breve x+\tfrac14L(8+L+11\breve x)+4\breve s$；方括号非负，除以 $\nu\ge\nu_{\min}$ 时用 $1/\nu\le1/\nu_{\min}$。所以两种情形下都有

$$
\sigma c^2\mu\,Q\ \ge\ -\frac{c^2}{\nu_{\min}}\Bigl[8\breve xL+\tfrac14L^2(8+L+11\breve x)+\Bigl(4L+\sigma_s\bigl(8\breve x+\tfrac14L(8+L+11\breve x)+4\breve s\bigr)\Bigr)\breve s\Bigr].
$$

*第 2 步：下一拍的 $R'$ 相对一个参照的界。* 记 $\bar y=\lVert X'-\Phi(\boldsymbol\beta'_0)\rVert$。由事实 4 (a)(b)，

$$
Z=\breve x(2w+3\breve x)\,T_{\mathbf e}+Z_R+V_\perp,\qquad Z_R=2wR+\bigl(\breve x(T_{\mathbf e}R+RT_{\mathbf e})+R^2\bigr)_0 ,
$$

并且由 (E1)(E4) 与 $\lVert T_{\mathbf e}\rVert_{\mathrm{op}}=3$，$\lVert Z_R\rVert\le(2w+6\breve x+\tfrac{\sqrt3}2y)\,y$。记 $\mathbf e'=\mathbf p/p$，于是 $\Phi(\boldsymbol\beta'_0)=\bar xT_{\mathbf e'}$，$\nu\Phi(\boldsymbol\beta'_0)=c\breve xp\,T_{\mathbf e'}$。由 (G2)，

$$
\nu\bigl(X'-\Phi(\boldsymbol\beta'_0)\bigr)=c\,Z_R+c\,V_\perp+c\breve x\bigl[\varpi_0T_{\mathbf e}-p\,T_{\mathbf e'}\bigr]+\varepsilon\operatorname{diag}Z,\qquad \varpi_0=2w+3\breve x .
$$

方括号：$\varpi_0T_{\mathbf e}-pT_{\mathbf e'}=4(\varpi_0\mathbf e\mathbf e^{\!\top}-p\,\mathbf e'\mathbf e'^{\!\top})-(\varpi_0-p)\Pi_1$，$\lVert\Pi_1\rVert=2$，而 $\lVert\varpi_0\mathbf e\mathbf e^{\!\top}-p\,\mathbf e'\mathbf e'^{\!\top}\rVert\le\lvert\varpi_0-p\rvert+p\lVert\mathbf e\mathbf e^{\!\top}-\mathbf e'\mathbf e'^{\!\top}\rVert=\lvert\varpi_0-p\rvert+\sqrt2\,\lvert\mathbf r\rvert$（两条单位向量的投影之差的范数是 $\sqrt2$ 乘夹角的正弦，而 $p$ 乘这个正弦是 $\mathbf p$ 垂直于 $\mathbf e$ 的部分 $\lvert\mathbf r\rvert$）。又 $\varpi_0-\varpi=\tfrac14L+\tau-\breve q$，$0\le p-\varpi\le\lvert\mathbf r\rvert$。所以

$$
\lVert\varpi_0T_{\mathbf e}-pT_{\mathbf e'}\rVert\le6\lvert\varpi_0-p\rvert+4\sqrt2\,\lvert\mathbf r\rvert\le\tfrac32L+6\tau+6\lvert\breve q\rvert+(6+4\sqrt2)\lvert\mathbf r\rvert\le\tfrac32L+6\tau+10\,y .
$$

最后一步：在 $\tfrac43\breve q^2+2\lvert\mathbf r\rvert^2\le y^2$ 上，由柯西不等式 $6\lvert\breve q\rvert+(6+4\sqrt2)\lvert\mathbf r\rvert\le\bigl(27+\tfrac12(6+4\sqrt2)^2\bigr)^{1/2}y=(61+24\sqrt2)^{1/2}y$，而 $24\sqrt2\le39$（$1152\le1521$）。再用 $\lVert V_\perp\rVert\le\lVert B_\perp\rVert^2\le c\mathsf z\tau$ 与 $\lVert\varepsilon\operatorname{diag}Z\rVert\le\varepsilon\sqrt{\mathcal G}$，合起来

$$
\nu\,\bar y\ \le\ J_r+J_\tau+J_g,\qquad J_r=c\,k_1y+\tfrac32c\breve xL,\qquad J_\tau=c\,(6\breve x+c\,\mathsf z)\,\tau,\qquad J_g=\varepsilon\sqrt{\mathcal G},
$$

其中 $2w+6\breve x+\tfrac{\sqrt3}2y+10\breve x\le k_1$。记 $\bar y_{\max}=\bigl(c\,k_1k_yc+\tfrac32c\cdot k_xc\cdot5c^2+c(6k_xc+c\,\mathsf z_{\max})k_sc^2+k_hc\bigr)/\nu_{\min}$，于是 $\bar y\le\bar y_{\max}$。

*第 3 步：$\mathcal W'$。* 由引理 4，$y'=\lVert X'-\Phi(B'\mathbf u')\rVert\le\bar y+2\sqrt2\,\lvert\Delta\boldsymbol\beta\rvert$；又 $\breve x'=\tfrac12\lvert B'\mathbf u'\rvert\le\bar x+\tfrac12\lvert\Delta\boldsymbol\beta\rvert$。对 $a,b\ge0$ 与 $h>0$，由 $t\mapsto t^2$、$t\mapsto t^3$ 的凸性，把 $a+b$ 写成 $a(1+h)$ 与 $b(1+h)/h$ 以权 $\tfrac1{1+h}$、$\tfrac h{1+h}$ 的平均，得 $(a+b)^2\le(1+h)a^2+(1+\tfrac1h)b^2$ 与 $(a+b)^3\le(1+h)^2a^3+(1+\tfrac1h)^2b^3$。再用 $\tfrac12\lvert\Delta\boldsymbol\beta\rvert\bar y^2\le\tfrac1{4h_3}\lvert\Delta\boldsymbol\beta\rvert^2+\tfrac{h_3}4\bar y^4$（算术—几何平均）、$\bar y^4\le\bar y_{\max}\bar y^3$ 与 $\lvert\Delta\boldsymbol\beta\rvert^3\le\Delta_{\max}\lvert\Delta\boldsymbol\beta\rvert^2$，其中 $\Delta_{\max}=\bigl((\Gamma_s+\Gamma_\tau)k_sc^2\bigr)^{1/2}$ 由引理 6 (iv) 而来。取 $h=h_1$，得

$$
\nu\,\mathcal W'\ \le\ (1+h_1)\,\nu\bar x\bar y^2+C_3\,\nu\bar y^3+K_\Delta\,\nu\lvert\Delta\boldsymbol\beta\rvert^2,
$$

$$
C_3=(1+h_1)\bigl(1+h_1+\tfrac{h_3}4\bar y_{\max}\bigr),\qquad K_\Delta=\frac{1+h_1}{4h_3}+8\Bigl(1+\frac1{h_1}\Bigr)\breve x'_{\max}+16\sqrt2\Bigl(1+\frac1{h_1}\Bigr)^2\Delta_{\max},\qquad \breve x'_{\max}=\bar x_{\max}+\tfrac12\Delta_{\max}.
$$

引理 6 (iv) 的前提在这里都成立（由假设推出的界与 (H5)）。再由 $\nu\bar x\bar y^2=c\breve xp\,\bar y^2\le\iota\,c\breve xk_2(J_r+J_\tau+J_g)^2$ 与 $\nu\bar y^3\le\iota(J_r+J_\tau+J_g)^3$，并用

$$
\begin{aligned}
(J_r+J_\tau+J_g)^2&\le2\mathcal G+2(1+h_2)\bigl(2c^2k_1^2y^2+\tfrac92c^2\breve x^2L^2\bigr)+2\Bigl(1+\frac1{h_2}\Bigr)c^2(6\breve x+c\,\mathsf z)^2k_sc^2\,\tau,\\
(J_r+J_\tau+J_g)^3&\le4k_hc\,\mathcal G+4(1+h_2)^2\bigl(4c^3k_1^3y^3+\tfrac{27}2c^3\breve x^3L^3\bigr)+4\Bigl(1+\frac1{h_2}\Bigr)^2c^3(6\breve x+c\,\mathsf z)^3(k_sc^2)^2\,\tau .
\end{aligned}
$$

这两行先用上面的二次与三次不等式（$h=1$ 分出 $J_g$，$h=h_2$ 分开 $J_r$ 与 $J_\tau$），再用 $J_g^2\le\mathcal G$、$J_g^3\le\sqrt{\mathcal G}\,\mathcal G\le k_hc\,\mathcal G$、$J_r^2\le2c^2k_1^2y^2+\tfrac92c^2\breve x^2L^2$、$J_r^3\le4c^3k_1^3y^3+\tfrac{27}2c^3\breve x^3L^3$、$\tau^2\le k_sc^2\tau$。最后 $\nu\lvert\Delta\boldsymbol\beta\rvert^2\le\nu_{\max}(\Gamma_s\breve s'+\Gamma_\tau\tau)$。所以 $\kappa\nu\mathcal W'$ 不超过 $\mathcal G$、$\breve xy^2$、$y^3$、$\breve x^3L^2$、$\tau$、$\breve s'$ 的一个非负组合。

*第 4 步：合起来。* 把第 1 至 3 步代入 (1)，按 $L$、$L^2$、$\mathcal G$、$\breve xy^2$、$y^3$、$\breve s$、$\breve s'$ 归项；用 $\tau\le\breve s$、$L^3\le5c^2L^2$，各状态量取上界 $\breve x\le k_xc$、$L\le5c^2$、$w\le w_{\max}$、$\mathsf z\le\mathsf z_{\max}$、$\breve s\le k_sc^2$，以及 $1/\nu\le1/\nu_{\min}$、$1/\nu^2\le\iota$、$\nu\le\nu_{\max}$、$4-(2-\delta)\sigma_s\ge4-2\sigma_s$、$\sigma_s\nu\ge\sigma_s\nu_{\min}$。(1) 的右边不小于

$$
c^3L\,\mathfrak b_1+L^2\,\mathfrak b_2+\sigma\,\mathcal G\,\mathfrak b_3+\sigma c^2\,\breve xy^2\,\mathfrak b_4+\sigma c^2\,y^3\,\mathfrak b_5+\breve s\,\mathfrak b_6+\breve s'\,\mathfrak b_7 ,
$$

$$
\begin{aligned}
\mathfrak b_1&=9-\frac{8k_x}{\nu_{\min}},\\
\mathfrak b_2&=\frac14-\frac{c^2(8+5c^2+11k_xc)}{4\nu_{\min}}-\kappa\iota\Bigl[9(1+h_1)(1+h_2)c^3k_2(k_xc)^3+270(1+h_2)^2C_3c^5(k_xc)^3\Bigr],\\
\mathfrak b_3&=\frac{1-c^2}{\nu_{\max}}-Kc^2\iota\bigl[2(1+h_1)\,c\,k_xc\,k_2+4C_3k_hc\bigr],\\
\mathfrak b_4&=K(2-\delta)-\frac{20+5k_xc+\tfrac{115}4c^2}{\nu_{\min}}-4K\iota(1+h_1)(1+h_2)c^3k_2k_1^2,\\
\mathfrak b_5&=K(2-\delta)-\frac{2\sqrt3\,(w_{\max}+4k_xc)}{\nu_{\min}}-16K\iota\,C_3(1+h_2)^2c^3k_1^3,\\
\mathfrak b_6&=4-2\sigma_s-\frac{c^2}{\nu_{\min}}\Bigl[20c^2+\sigma_s\bigl(8k_xc+\tfrac54c^2(8+5c^2+11k_xc)+4k_sc^2\bigr)\Bigr]-\kappa\nu_{\max}K_\Delta\Gamma_\tau\\
&\qquad-\kappa\iota\Bigl[2(1+h_1)\Bigl(1+\frac1{h_2}\Bigr)c^3\,k_xc\,k_2\,(6k_xc+c\,\mathsf z_{\max})^2k_sc^2+4\Bigl(1+\frac1{h_2}\Bigr)^2C_3c^3(6k_xc+c\,\mathsf z_{\max})^3(k_sc^2)^2\Bigr],\\
\mathfrak b_7&=\sigma_s\nu_{\min}-\kappa\nu_{\max}K_\Delta\Gamma_s .
\end{aligned}
$$

各项的来处：$\mathfrak b_1$ 是 $\delta L$ 与第 1 步的 $8\breve xL$；$\mathfrak b_2$ 是 $\tfrac14L^2$、第 1 步的 $\tfrac14L^2(8+L+11\breve x)$，以及第 3 步里 $\kappa(1+h_1)\iota c\breve xk_2\cdot2(1+h_2)\tfrac92c^2\breve x^2L^2$ 与 $\kappa C_3\iota\cdot4(1+h_2)^2\tfrac{27}2c^3\breve x^3L^3$（后者用 $L^3\le5c^2L^2$，$4\cdot\tfrac{27}2\cdot5=270$）；$\mathfrak b_3$ 是 (1) 的 $\sigma(1-c^2)\mathcal G/\nu$ 与第 3 步的两个 $\mathcal G$ 项（$\kappa=K\sigma c^2$）；$\mathfrak b_4$ 是 $(2-\delta)\kappa\breve xy^2$、$-\sigma c^2\mathcal H/\nu$ 的第一项与第 3 步的 $y^2$ 项；$\mathfrak b_5$ 是 $(2-\delta)\kappa y^3$、$\mathcal H$ 的第二项与第 3 步的 $y^3$ 项；$\mathfrak b_6$ 是 $(4-(2-\delta)\sigma_s)\breve s$、第 1 步的 $\breve s$ 项（$4L\le20c^2$）与第 3 步的全部 $\tau$ 项；$\mathfrak b_7$ 是 $\sigma_s\nu\breve s'$ 与 $K_\Delta$ 的 $\breve s'$ 项。在 $c=c_0$ 处代入第 8 节表中的数，

$$
\mathfrak b_1\ge0.585,\quad \mathfrak b_2\ge0.226,\quad \mathfrak b_3\ge0.277,\quad \mathfrak b_4\ge2.37,\quad \mathfrak b_5\ge1.22,\quad \mathfrak b_6\ge1.15,\quad \mathfrak b_7\ge0.352 .
$$

七个系数前的因子都非负，所以 (1) 的右边不小于零，即 $\Psi'\nu\ge(2-\delta)\Psi$。由 (H4) 与 $\nu\le\nu_{\max}$，$\Psi'\ge(2-\delta)\Psi/\nu\ge\Theta\Psi$。∎

**为什么只在 $c=c_0$ 处代入。** 上面每个条件都写成“正的部分减去负的部分”。

- 负的部分由 $c$ 的正幂、与 $c$ 无关的数 $k_u,k_\alpha,k_s,k_x,k_y,k_h,k_1,k_2,w_{\max},K,h_1,h_2,h_3,\sigma_s$，以及 $\sigma,\kappa,\nu_{\min}^{-1},\iota,\chi,\nu_{\max},\mathsf z_{\max},\bar\lambda_A,\bar y_{\max},\bar x_{\max},\Gamma_s,\Gamma_\tau,\Delta_{\max},\breve x'_{\max},K_\Delta,C_3$ 用加法与乘法组成。这些都是 $c$ 的非负、非减函数：$\sigma$ 的分母 $2-9c^3-4c^2$ 随 $c$ 减小；$\nu_{\min}=1-k_sc^2$ 与 $1-2k_sc^2$ 随 $c$ 减小而保持为正，所以 $\nu_{\min}^{-1},\iota,\chi$ 随 $c$ 增大；其余是非负系数的多项式、它们的商（分母随 $c$ 减小）与平方根。所以负的部分在 $(0,c_0]$ 上不超过它在 $c_0$ 处的值。
- 正的部分取它在 $(0,c_0]$ 上的下界：$\mathfrak b_1$ 的 $9$、$\mathfrak b_2$ 的 $\tfrac14$、$\mathfrak b_6$ 的 $4-2\sigma_s$、条件 [$B_\perp$] 的 $12$、(B1) 的 $15$，以及起点的 $1$ 与 $\sigma_s$ 是常数；$\mathfrak b_3$ 的 $(1-c^2)/\nu_{\max}$、$\mathfrak b_4$ 与 $\mathfrak b_5$ 的 $K(2-\delta)$、$\mathfrak b_7$ 的 $\sigma_s\nu_{\min}$、起点的 $\tfrac12(1-c^2)$ 与 $\Theta=(2-\delta)/\nu_{\max}$ 随 $c$ 减小，取 $c_0$ 处的值。$\sigma\ge\tfrac12$ 对每个 $c$ 成立；起点用的是这个下界，不用 $\sigma(1-c^2)$（它随 $c$ 增大）。
- 副条件 $k_xc\le\tfrac8{13}$、$\tfrac{\sqrt3}2k_yc<1$、$k_sc^2<\tfrac14$、$c\,\mathsf z_{\max}\le1$ 的左边随 $c$ 增大。

所以第 8 节在 $c_0$ 处的检验对整个 $0<c\le c_0$ 成立。

## 定理的证明

设 $0<c\le\tfrac1{10}$，$\mathsf z_0>4$，八格的序列任意。反设第一份不胜出。由 J.5 结论 8 第 3 条，对每个 $n\ge0$ 有 $\mathsf z_n\le r_Q(c)$；由事实 2，$L_n=\mathsf z_n-4<5c^2$。记 $\Psi_n=\Psi(\mathsf S_n)$，$\nu_n$、$\mathbf u_n$ 等同理。

**对 $n\ge0$ 归纳证明 $L_n>0$、$\Psi_n>0$。** 设 $L_n>0$、$\Psi_n>0$。第 $n$ 拍满足引理 7 的假设：

- (H1)：$L_n>0$ 与 $L_n<5c^2$。
- (H2)：引理 2，用 $L_n>0$、$L_{n+1}\le5c^2$ 与 (M1)（引理 1）。
- (H3)：引理 1 的 (M2) 取 $\mathbf g=\mathbf u_n$，这时 $1-\mathbf g^{\!\top}D\mathbf g=\tau$。
- (H4)：归纳假设。
- (H5)：引理 7 (i) 只用 (H1) 至 (H4)，给出 $L_{n+1}>0$；再把引理 2 用于第 $n+1$ 拍（$L_{n+2}\le5c^2$），得 $\breve s_{n+1}\le k_sc^2$。

于是引理 7 给出 $L_{n+1}>0$ 与 $\Psi_{n+1}\ge\Theta\Psi_n>0$。

**起点 $n=0$。** $L_0=\mathsf z_0-4>0$。记 $\mathbf a_0=\Pi_1v/\sqrt{\gamma_2}$，$\mathbf d_0=\Pi_2v/\sqrt{\gamma_2}$，于是 $\lvert\mathbf d_0\rvert=1$，$\lvert\mathbf a_0\rvert^2=\mathsf z_0$，归一的 $\mathsf S_0$ 的三块是

$$
A=c\,\mathbf a_0\mathbf a_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf a_0\mathbf a_0^{\!\top}),\qquad B=c\,\mathbf a_0\mathbf d_0^{\!\top},\qquad D=c\,\mathbf d_0\mathbf d_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf d_0\mathbf d_0^{\!\top}).
$$

第 0 拍满足 (H2)（引理 2，$L_1\le5c^2$），所以 $\breve s_0\le k_sc^2$，$\breve x_0\le k_xc$，$y_0\le k_yc$。

- $\breve u_0=c^2\mathsf z_0$。$(\mathbf a_0\mathbf a_0^{\!\top})_0=\tfrac14\mathsf z_0T_{\mathbf e}$，$\mathbf e=\mathbf a_0/\lvert\mathbf a_0\rvert$；记 $\Delta_0=\operatorname{diag}\bigl((\mathbf a_0\mathbf a_0^{\!\top})_0\bigr)$。由 J.5.21 事实 2（取 $\rho=\rho_0/\gamma_2$），$Q_0=c^2\bigl(\lVert(\mathbf a_0\mathbf a_0^{\!\top})_0\rVert^2-3\mathsf z_0\bigr)+(1-c^2)\lVert\Delta_0\rVert^2=\tfrac34c^2\mathsf z_0L_0+(1-c^2)\lVert\Delta_0\rVert^2$。
- 记 $\phi_0$ 为 $\mathbf d_0$ 与 $\mathbf u_0$ 的夹角，$\mathbf u_0$ 的符号取 $\langle\mathbf d_0,\mathbf u_0\rangle\ge0$。$\boldsymbol\beta_0=c\,\mathbf a_0\cos\phi_0$，$\breve x_0=\tfrac c2\sqrt{\mathsf z_0}\cos\phi_0$，$\mathbf e$ 仍取 $\mathbf a_0/\lvert\mathbf a_0\rvert$（$\cos\phi_0=0$ 时 $\boldsymbol\beta_0=0$，$\mathbf e$ 可以这样取）。
- $X_0=c\,(\mathbf a_0\mathbf a_0^{\!\top})_0+\varepsilon\Delta_0$，所以 $R_0=c\bigl(\tfrac14\mathsf z_0-\tfrac12\sqrt{\mathsf z_0}\bigr)T_{\mathbf e}+\tfrac c2\sqrt{\mathsf z_0}\,(1-\cos\phi_0)\,T_{\mathbf e}+\varepsilon\Delta_0$。两个系数都非负，$\tfrac14\mathsf z_0-\tfrac12\sqrt{\mathsf z_0}=\dfrac{\sqrt{\mathsf z_0}\,L_0}{4(\sqrt{\mathsf z_0}+2)}\le\tfrac14L_0$，$1-\cos\phi_0\le\sin^2\phi_0$。用 $\lVert T_{\mathbf e}\rVert^2=12$ 与 $(a+b+d)^2\le3(a^2+b^2+d^2)$，

$$
y_0^2\ \le\ 3\Bigl[\tfrac34c^2L_0^2+3c^2\mathsf z_0\sin^4\phi_0+\lVert\Delta_0\rVert^2\Bigr].
$$

- 记 $t_j=\langle\mathbf f_j,\mathbf d_0\rangle$（第二份的四格）。$\mathbf d_0^{\!\top}D\mathbf d_0=c+\varepsilon\sum_jt_j^4$，而由事实 1 证明里的恒等式，$\breve s_0=1-c^2-(1-c^2)\sum_jt_j^4$，所以 $1-\mathbf d_0^{\!\top}D\mathbf d_0=\varepsilon(1-\sum_jt_j^4)=\breve s_0/(1+c)$。与引理 6 (i) 的证明相同，$\sin^2\phi_0\,(1-2\breve s_0)\le1-\mathbf d_0^{\!\top}D\mathbf d_0$，所以 $\sin^4\phi_0\le\sin^2\phi_0\le\chi\,\breve s_0$。
- $\mathcal W_0=(\breve x_0+y_0)y_0^2\le(k_x+k_y)c\,y_0^2$，$\sigma Q_0\ge\tfrac12(1-c^2)\lVert\Delta_0\rVert^2$（丢掉非负的 $\tfrac34\sigma c^2\mathsf z_0L_0$）。

合起来，并用 $L_0\le5c^2$、$\mathsf z_0\le\mathsf z_{\max}$，

$$
\Psi_0\ \ge\ L_0\Bigl[1-\tfrac94\kappa(k_x+k_y)c^3\cdot5c^2\Bigr]+\lVert\Delta_0\rVert^2\Bigl[\tfrac12(1-c^2)-3\kappa(k_x+k_y)c\Bigr]+\breve s_0\Bigl[\sigma_s-9\kappa(k_x+k_y)c^3\,\mathsf z_{\max}\chi\Bigr].
$$

在 $c_0$ 处代入表中的数，三个方括号依次不小于 $0.99993$、$0.308$、$0.475$。所以 $\Psi_0\ge0.99993\,L_0>0$。

**矛盾。** 由归纳，$\Psi_n\ge\Theta^n\Psi_0$；由引理 7 (i)，$L_{n+1}\ge\Psi_n/(\sigma\nu_n)\ge\Theta^n\Psi_0/(\sigma\nu_{\max})\to\infty$，与 $L_{n+1}<5c^2$ 矛盾。所以某一拍 $\mathsf z_n>r_Q(c)$，由 J.5 结论 8 第 3 条，第一份胜出。

**定量的增长。** 不作反设，只设 $\mathsf z_0,\dots,\mathsf z_{n+1}$ 都不超过 $r_Q(c)$，上面的论证只用到 $L_0,\dots,L_{n+1}\le5c^2$：起点的估计用 $L_1\le5c^2$；引理 7 在第 $0$ 至 $n-1$ 拍整条成立（第 $m$ 拍的 (H5) 用 $L_{m+2}\le5c^2$），给出 $\Psi_n\ge\Theta^n\Psi_0$；第 $n$ 拍只用引理 7 (i)，它不用 (H5)。所以 $L_{n+1}\ge\Theta^n\Psi_0/(\sigma\nu_{\max})$。$\sigma$ 与 $\nu_{\max}$ 随 $c$ 增大、$\Theta$ 随 $c$ 减小，所以 $\sigma\nu_{\max}\le0.512558\cdot1.0405\le0.53332$，$\Theta\ge1.9135$，$0.99993/0.53332\ge1.87$。这就是定理里的不等式。∎

## 常数表

$c_0=\tfrac1{10}$，参数 $K=14$，$\sigma_s=\tfrac12$，$h_1=h_2=\tfrac1{40}$，$h_3=\tfrac1{100}$。上界向上舍入，下界向下舍入；每个数都由它的公式代入表中前面的数算出，正文每一步都用这些数。

| 量 | 公式 | 页面上的值 | 出处 |
| --- | --- | --- | --- |
| $k_u$，$k_\alpha$，$k_s$ | $4+5c_0^2$，$5(1+k_uc_0^2)+3k_u$，$\tfrac14k_\alpha$ | $4.05$，$17.3525$，$4.338125$ | 引理 2 |
| $w_{\max}$，$\mathsf z_{\max}$ | $1+\tfrac54c_0^2$，$4+5c_0^2$ | $1.0125$，$4.05$ | 第 6 节 |
| $\nu_{\min}$，$\nu_{\max}$，$\iota$ | $1-k_sc_0^2$，$1+k_uc_0^2$，$\nu_{\min}^{-2}$ | $0.95661875$，$1.0405$，$\le1.09276$ | 第 6 节 |
| $k_x$，$k_y$ | $\sqrt{1+\tfrac54c_0^2}$，$\sqrt{k_\alpha}+\sqrt{12}\,k_x$ | $\le1.006231$，$\le7.65132$ | 第 6 节 |
| $k_h$，$k_1$，$k_2$ | 见第 6 节 | $\le10.2890$，$\le4.29760$，$\le3.17132$ | 第 6 节 |
| $\bar\lambda_A$，$\chi$ | $w_{\max}+\tfrac{\sqrt3}2\sqrt{k_\alpha}c_0+k_sc_0^2$，$(1-2k_sc_0^2)^{-1}$ | $\le1.41664$，$\le1.09501$ | 引理 6 |
| $\sigma$，$\kappa$ | $(2-9c_0^3-4c_0^2)^{-1}$，$14\sigma c_0^2$ | $\le0.512558$，$\le0.0717582$ | 第 6 节 |
| $\bar y_{\max}$，$\bar x_{\max}$ | 引理 7 第 2 步，$c_0^2k_xk_2/\nu_{\min}$ | $\le1.42466$，$\le0.0333580$ | 引理 7 |
| $\Gamma_s$，$\Gamma_\tau$ | 引理 6 (iv) | $\le0.00138917$，$\le0.0203647$ | 引理 6 |
| $\Delta_{\max}$，$\breve x'_{\max}$ | $((\Gamma_s+\Gamma_\tau)k_sc_0^2)^{1/2}$，$\bar x_{\max}+\tfrac12\Delta_{\max}$ | $\le0.0307200$，$\le0.0487180$ | 引理 7 |
| $K_\Delta$，$C_3$ | 引理 7 第 3 步 | $\le1210.10$，$\le1.05429$ | 引理 7 |
| $\Theta$ | $(2-9c_0^3)/\nu_{\max}$ | $\ge1.9135$ | 引理 7 |

条件（都须为正），依次是 $c_0$ 处的下界：(B1) 的 $15-390c_0^2-525c_0^4\ge11.04$；$\tfrac8{13}-k_xc_0\ge0.514$；$2-k_xc_0\ge1.89$；$1-\tfrac{\sqrt3}2k_yc_0\ge0.337$；$\sigma-\tfrac12\ge0.0125$；$\tfrac14-k_sc_0^2\ge0.206$；$1-c_0\mathsf z_{\max}\ge0.595$；[$B_\perp$] 的 $12-2k_hc_0-3\bar\lambda_A^2\ge3.92$；$\mathfrak b_1$ 至 $\mathfrak b_7$ 见引理 7 第 4 步；起点的三个方括号 $\ge0.99993$、$0.308$、$0.475$。$\mathfrak b_1$ 至 $\mathfrak b_7$ 中，相对正的部分余量最小的是 $\mathfrak b_5$（约 $4.4\%$）、$\mathfrak b_1$（约 $6.5\%$）与 $\mathfrak b_4$（约 $8.5\%$）。这些数也用 $(0,c_0]$ 上的二十个有理点 $c=\tfrac k{200}$ 直接代入核对过：每个条件的负的部分都不超过它在 $c_0$ 处的值，正的部分都不小于所取的下界。

## 尚未证明的部分

- 中间的保留率。对手每一拍任取按份分开的八格时，纯态的门槛恰为 $\tfrac15$ 只在 $0<c\le\tfrac{139}{400}$（本页证明 $0<c\le\tfrac1{10}$，[J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) 以计算机辅助的证明延伸到 $0<c\le\tfrac{139}{400}$）与 $0<1-c\le\tfrac1{40}$（J.5.20 定理 P⁺）上证明了；$\tfrac{139}{400}<c<\tfrac{39}{40}$ 上没有证明，也没有找到反例（J.5.16 第 9 节）。只用门时，$0<c\le\tfrac13$ 已由 J.5.16 定理 S 覆盖。
- 本页方法的范围（精确计算）。同样的界，把参数换成 $K=\tfrac{35}2$、$\sigma_s=\tfrac14$、$h_1=h_2=\tfrac1{40}$、$h_3=\tfrac1{200}$，在 $c_0=\tfrac{51}{500}$ 处全部条件仍成立；在 $c_0=\tfrac{103}{1000}$ 处，$K\in\{8,\tfrac{17}2,\dots,\tfrac{49}2\}$、$\sigma_s\in\{\tfrac14,\tfrac12,1\}$、$h_1=h_2\in\{\tfrac1{80},\tfrac1{40},\tfrac1{20}\}$、$h_3\in\{\tfrac1{200},\tfrac1{100},\tfrac1{50}\}$ 的 918 组参数都至少有一个条件不成立，失败的是 $\mathfrak b_3$、$\mathfrak b_5$、$\mathfrak b_4$、$\mathfrak b_6$、$\mathfrak b_7$ 中的几个：$\mathfrak b_5$ 要 $K$ 大，$\mathfrak b_3$ 要 $K$ 小。这只是这套粗界的范围，不是真实门槛的边界。粗的地方是 $\alpha\le k_\alpha c^2$（$k_\alpha\approx17.4$）、$\lVert Z\rVert\le k_hc$（$k_h\approx10.3$）、第 3 步的三次不等式，以及 $\nu$ 可以小于 $1$ 带来的 $\iota\approx1.093$。
- 引理 7 的假设 (H5) 是对下一拍的假设。第 7 节的反设之下它自动成立，所以定理的证明是完整的；但引理 7 本身不是一条对任意八格都成立的纯一拍陈述。
- 势函数里的 $\tfrac12\breve s$ 是证明的需要。数值上（`NUM`，$c=0.1$，60 次爬山）去掉它，一拍的比值 $\Psi'\nu/((2-\delta)\Psi)$ 的最小值是 $1.0000013$，没有找到失败；这不说明它可以去掉。
- 混合的初态。证明只在起点用到纯态（$\Psi_0\ge0.99993\,L_0$）；引理 7 对一般的态成立。混合的初态什么时候对第一拍的每一组八格都有 $\Psi_0>0$，本页没有判据；一般的态需要的领先见 J.5.13 第 6 节。
