# J.5.20 保留率接近 $1$ 时纯态的门槛恰为 $\tfrac15$ {#sec-klein64-threshold-near-one}

[J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) 第 7 节证明了 $0<\varepsilon=1-c\le\tfrac1{100}$ 时 $4\le r^{(1)}_{\mathrm{best}}(1-\varepsilon)\le4+88\,\varepsilon^2$（定理 P），第 9 节把“纯态的门槛恰为 $\tfrac15$”列为没有证明的猜想。本页在保留率接近 $1$ 的一段上证明这个猜想：$0<1-c\le\tfrac1{40}$ 时，$\gamma_2<\tfrac15$ 的纯初态使第一份对每一列按份分开的八格胜出，门序列是其中的特例，所以 $r^{(1)}_{\mathrm{best}}(c)=4$（定理 P⁺，第 1 节）。同一个论证还给出一个由四条不等式定义的态的类：只要最大本征向量上两份之比不超过 $4+\tfrac3{16}$，它就被一拍保持；某一拍落进这个类的态（不必是纯态）同样使第一份胜出（定理 P⁺′）。证明的核心是一条主引理（第 6 节）：在这个类里，只要最大本征向量上两份之比减去 $4$ 的量不超过 $\tfrac3{16}$，它每拍至少乘上 $1+\tfrac1{20}\varepsilon$；而 J.5.16 定理 P 证明的第 1、2 步说明，第一份不胜出时这个量一直不超过 $0.18219$，两者矛盾。范围 $\tfrac1{40}$ 由主引理的几条数值条件决定；数值上主引理的结论约在 $\varepsilon\approx0.062$ 才首次不成立（第 9 节，`NUM`）。保留率很小的一段 $0<c\le\tfrac1{10}$ 上门槛恰为 $\tfrac15$，由 [J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) 用另一个势函数证明；[J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) 用同类的势函数加区间算术的证书把这一段延伸到 $0<c\le\tfrac38$（计算机辅助的证明）。

证据。定理 P⁺、P⁺′、主引理，以及第 2 至 5 节的事实 1 至 6、引理 1 至 5 与推论 1，是手工推导；全部常数用精确有理数算出（开方取有理的上下界，舍入方向保守：上界向上、下界向下），并且对整个范围 $0<\varepsilon\le\tfrac1{40}$ 成立：正文每一步都用页面上写出的数代入，每个式子对它的每一处输入都是单调的，每处输入取 $0<\varepsilon\le\tfrac1{40}$、$\tfrac{39}{40}\le c\le1$ 中使结果变坏的一端，所以结果对范围内的每个 $\varepsilon$ 都是界（第 3 节开头）；这件事另用以有理数为端点的区间算术对整个区间 $\varepsilon\in[0,\tfrac1{40}]$、$c\in[\tfrac{39}{40},1]$ 一次求值核对过。依赖的已有结论是：J.5.16 第 7 节的引理 14、引理 15 证明的第 1 步（单向量的 Davis–Kahan 不等式）、定理 P 证明的第 1、2 步与第 7 节开头的下界 $r^{(1)}_{\mathrm{best}}(c)\ge4$，以及 J.5.13 第 8 节的定理 U、那里把门序列归为逐拍任取按份分开的八格的一步（门的共轭不改变 $\Lambda$ 与两份的迹）与 $U_c(1-\varepsilon)$ 的显式下界。这条下界在 J.5.13 第 8 节列在计算机辅助的证明里，是精确的多项式证书的一步；它可以手算核对：把 $U=\tfrac15-\tfrac2{25}\varepsilon-\tfrac1{20}\varepsilon^2$ 代入 $\omega_c$，结果是 $\varepsilon^2$ 乘 $\varepsilon$ 的一个七次多项式，它的四个高次项系数为正，其余的部分 $\tfrac9{250}-\tfrac{107}{2500}\varepsilon-\tfrac{39}{4000}\varepsilon^2-\tfrac{617}{125000}\varepsilon^3$ 在 $0\le\varepsilon\le\tfrac1{10}$ 上不小于 $0.0316$。数值检验（`NUM`）：引理 1 与引理 2 的恒等式在随机的态与八格上用五十位精度核对；引理 5 的表示式 $f=\operatorname{Tr}(\Pi_1M')-\psi(B)\Gamma$ 在随机的点上核对，一阶导数的显式式子与沿完整的 $\mathcal P$ 的中心差分相比，用九十位精度相对误差不超过 $6\times10^{-42}$；事实 6 的各条不等式用有限差分的对抗搜索检验，都没有被突破，而“与 $u$ 正交的单位向量 $\mathbf z$ 满足 $\lVert\dot Z\mathbf z\rVert\le\xi$”一般不成立（$\varepsilon=\tfrac1{40}$ 时找到 $\lVert\dot Z\mathbf z\rVert=1.0000239\,\xi$，并用五十位精度重算确认），所以事实 6 (b) 用 $K_1$；在真实的一拍上，取 $1-c\in\{\tfrac1{40},\tfrac1{50},\tfrac1{100},10^{-3},10^{-4}\}$，每个值用 180 个结构化与边界的态（四十位精度；$q$ 取 $10^{-9}$ 到 $\tfrac3{16}$ 的六个值；八格取六种：平局、平局的微小偏离、第二份摊开、第一份极不均匀、后两者兼有、随机；混合部分取五种：零，$\mathcal J$ 在类的边界上，同上再加 $M_\perp$ 取满，$a,d,\mu$ 都取 $2\varepsilon^2$ 且 $M_\perp$ 取满，以及最后一种的一半）加梯度搜索，主引理的结论与类的四条不等式在一拍之后的余量全部为正，增长结论的最小余量在 $\varepsilon=\tfrac1{40}$ 时是 $0.2177$（平局的八格、$\mathcal J$ 在类的边界上），$\varepsilon=10^{-4}$ 时是 $0.3495$。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)，含义不变：$c=1-\eta$，$D_\eta$，门与「随动坐标里的一拍」。沿用 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)，含义不变：第 8 节的 $\Lambda,v,\Pi_1,\Pi_2,\gamma_1,\gamma_2,U,\omega_c,U_c(c),\rho_\perp$ 与定理 U；“胜出”指较轻一份的权重趋于零。沿用 J.5.15，含义不变：$\varepsilon=1-c$，第 4 节的 $\ell$ 与一拍 $\rho'$。沿用 J.5.16，含义不变：第 1 节的 $r^{(1)}_{\mathrm{best}}(c)$；第 7 节的按份分开的八格 $\mathbf f_1,\dots,\mathbf f_8$ 与 $\operatorname{diag}$、$\pi_i,\lambda_2,\zeta,\hat\varepsilon,\bar\lambda,\zeta_{\max},v'$，引理 14 与定理 P。本页另引入的记号只在本页有效，与 J.5、J.5.13、J.5.15、J.5.16 的同名字母无关：$\mathsf S,M,M',R,q,q_{\max},\hat a,\hat b,w,\mathfrak P,\Pi_1',\Pi_2',a,d,\mu,M_0,M_\perp,\mathcal J,m,\mathcal V,H,\mathcal A,\mathcal C_\varepsilon(\kappa,C'),\kappa,C',E_1,E_2,s_1,s_2,s,Q_0,\mathfrak B,\mathcal P,\varphi_1,\varphi_2,\bar\varphi,\varphi_{\min},\mathfrak a_1,\mathfrak a_2,\mathsf S_0,t_1,t_2,x_1,x_2,\sigma_1,\bar\sigma_1,\bar\ell_w,\mathbf k,N,\ell_0,\ell_w,u_0,w_0,\alpha,\beta,\theta,\delta,R_0',K_\delta,K_{\mathcal J},\varepsilon_+,\varepsilon_{\mathrm{tr}},\mathfrak K,\nu,G,P_u,n_a,n_b,B,B_{\min},B_{\max},X,X_\perp,\mathbf x,\mathbf y,\mathbf z,\xi,\xi_{\mathrm F},Z,\mathcal R,K_1,\dots,K_6,K_M,K_{M\mathrm F},\mathbf p_\alpha,\hat{\mathbf p}_\alpha,\mathbf p_\perp,\hat{\mathbf p}_\perp,g,\mathfrak g_1,\mathfrak g_2,\mathfrak r,c_0,K_\times,K_a,K_b,\mathfrak c_1,\mathfrak c_2,K_{d1},K_{d2},K_{c1},K_{c2},K_{c3},K_s,K_m,f,\psi,\Gamma,\hat a',\hat b',w',\Pi_1'',\Pi_2'',T,T_0,u,\tau,\chi,\hat w,h,Y_0,a_0',d_0',\mu_0',\Delta$。矩阵之间的 $\le$ 是半正定的序；$\lVert\cdot\rVert$ 是算子范数，$\lVert\cdot\rVert_{\mathrm F}$ 是弗罗贝尼乌斯范数，$\lVert\cdot\rVert_*$ 是迹范数；$\lvert\operatorname{Tr}(AY)\rvert\le\lVert A\rVert\,\lVert Y\rVert_*$，秩一矩阵的迹范数等于它的两个因子向量的长度之积。

## 结论与证明的骨架

一拍沿用 J.5.16 第 7 节的写法：$\Lambda=1$，$0\le\rho\le I$，$\mathsf S=D_\eta(\rho)=c\rho+\varepsilon\operatorname{diag}\rho$，$\ell=\lambda_{\max}(\mathsf S)$，$v'$ 是 $\mathsf S$ 的单位最大本征向量，下一拍的态是 $\rho'=\mathsf S^2/\ell^2$。$\operatorname{diag}$ 取在当拍的八格上：$\operatorname{diag}Y=\sum_i\langle\mathbf f_i,Y\mathbf f_i\rangle\mathbf f_i\mathbf f_i^{\!\top}$，前四格在第一份、后四格在第二份。它保持半正定与迹，并且 $\lVert\operatorname{diag}Y\rVert_{\mathrm F}\le\lVert Y\rVert_{\mathrm F}$。

**定理 P⁺（手工推导；常数用精确有理数算出）。** 设 $0<\varepsilon=1-c\le\tfrac1{40}$。纯初态只要 $\gamma_2<\tfrac15$，第一份就对每一列按份分开的八格胜出，特别是对每一条门序列胜出。所以

$$
r^{(1)}_{\mathrm{best}}(c)=4\qquad\bigl(0<1-c\le\tfrac1{40}\bigr).
$$

**定理 P⁺′（手工推导；常数用精确有理数算出）。** 设 $0<\varepsilon\le\tfrac1{40}$，$\kappa=\tfrac{1077}{1000}$，$C'=\tfrac{69}{25}$。若某一拍的态以 $\Lambda$ 归一之后落在第 2 节定义的类 $\mathcal C_\varepsilon(\kappa,C')$ 里，则第一份对此后的每一列按份分开的八格胜出。

类 $\mathcal C_\varepsilon(\kappa,C')$ 由四条不等式定义：最大本征向量上两份之比 $R=\gamma_1/\gamma_2$ 大于 $4$；$\lambda_2\le2\varepsilon^2$；$\rho_\perp$ 中不落在一个由 $v$ 决定的三维对称矩阵子空间里的部分很小；$\rho_\perp$ 在第一份其余三个方向上的平均权重，不比它在平面 $\operatorname{span}(\Pi_1v,\Pi_2v)$ 里与 $v$ 正交的方向上的权重小太多（准确的写法见第 2 节）。纯态只要 $0<\gamma_2<\tfrac15$ 就在类里。定理 P⁺′ 的类与 J.5.16 定理 P′ 的前提相比多了后两条，门槛却从 $\tfrac15-\tfrac{13}2\varepsilon^2$ 提到 $\tfrac15$，范围也从 $\tfrac1{100}$ 扩大到 $\tfrac1{40}$。

证明的骨架。记 $q=R-4$，$q>0$ 等价于 $\gamma_2<\tfrac15$。记 $q_{\max}=\tfrac3{16}$。

1. 第一份不胜出时，J.5.16 定理 P 证明的第 1、2 步给出每一拍 $q_n\le0.18219<q_{\max}$（第 7 节）。
2. 主引理（第 6 节）：在类里且 $q\le q_{\max}$ 时，一拍之后仍在类里，并且 $q'\ge q(1+\tfrac1{20}\varepsilon)+6\varepsilon s$，$s\ge0$ 是第一份四格的不均匀与第二份的摊开程度（第 2 节）。
3. 于是 $q_n\ge q_0(1+\tfrac1{20}\varepsilon)^n\to\infty$，与第 1 条矛盾。

主引理的证明把 $\mathsf S$ 拆成两部分（第 2 节）：$\mathsf S_0$ 对“保持最大本征向量的两个份内方向、在两份里各作正交变换”的群 $H\cong\mathrm O(3)\times\mathrm O(3)$ 不变，它的一拍可以精确求解（第 3 节）；其余的 $\mathcal P$ 是扰动，沿线段 $\mathsf S_0+\tau\mathcal P$ 用显式的导数界控制（第 4、5 节）。$\mathcal P$ 的 $H$ 平均只有 $\varepsilon s$ 的大小，而对 $H$ 不变的方向，一阶导数可以在 $2\times2$ 的块上精确算出，这使扰动对 $\rho_\perp$ 的偏向只有 $\varepsilon^2$ 阶的一阶影响；二阶项只需要单边的界。

## 分解与对称平均

本节到第 6 节固定一拍，态 $\rho$ 满足 $\Lambda=1$。写 $\rho=vv^{\!\top}+M$，$M=\rho_\perp$：$M\ge0$，$Mv=0$，$\lVert M\rVert=\lambda_2$。记 $\gamma_\alpha=\lVert\Pi_\alpha v\rVert^2$，设 $\gamma_1,\gamma_2>0$，$R=\gamma_1/\gamma_2$，$q=R-4$，$\zeta=\tfrac15-\gamma_2$。因为 $\gamma_1=1-\gamma_2$，$q=(1-5\gamma_2)/\gamma_2=5\zeta/\gamma_2$。下一拍的对应量带撇号：$M'=\rho'-v'v'^{\!\top}$，$R'=\lVert\Pi_1v'\rVert^2/\lVert\Pi_2v'\rVert^2$，$q'=R'-4$。写 $Z=\mathsf S-\ell v'v'^{\!\top}$，则 $Zv'=0$，$\mathsf S^2=\ell^2v'v'^{\!\top}+Z^2$，所以 $M'=Z^2/\ell^2$。

**相对 $v$ 的分解。** 令 $\hat a=\Pi_1v/\sqrt{\gamma_1}$，$\hat b=\Pi_2v/\sqrt{\gamma_2}$，于是 $v=\sqrt{\gamma_1}\,\hat a+\sqrt{\gamma_2}\,\hat b$。令 $w=\sqrt{\gamma_2}\,\hat a-\sqrt{\gamma_1}\,\hat b$，平面 $\mathfrak P=\operatorname{span}(\hat a,\hat b)=\operatorname{span}(v,w)$，$\Pi_1'=\Pi_1-\hat a\hat a^{\!\top}$，$\Pi_2'=\Pi_2-\hat b\hat b^{\!\top}$。再令 $a=\tfrac13\operatorname{Tr}(\Pi_1'M)$，$d=\tfrac13\operatorname{Tr}(\Pi_2'M)$，$\mu=\langle w,Mw\rangle$，$M_0=a\Pi_1'+d\Pi_2'+\mu ww^{\!\top}$，$M_\perp=M-M_0$，$\mathcal J(M)=3(a-\mu)$，$m=\lVert M_\perp\rVert_{\mathrm F}$。

**事实 1（只用定义）。** (i) $\Pi_1',\Pi_2',ww^{\!\top}$ 在弗罗贝尼乌斯内积下两两正交，范数的平方是 $3,3,1$；所以 $M_0$ 是 $M$ 到 $\mathcal V(v)=\operatorname{span}\{\Pi_1',\Pi_2',ww^{\!\top}\}$ 的正交投影，$m$ 是 $M$ 到 $\mathcal V(v)$ 的距离。(ii) $a,d,\mu\in[0,\lVert M\rVert]$，$M_0\ge0$，$\lVert M_0\rVert=\max(a,d,\mu)$。(iii) $M_\perp v=0$；$M_\perp$ 在平面 $\mathfrak P$ 上的块为零，即 $\langle\hat a,M_\perp\hat a\rangle=\langle\hat b,M_\perp\hat b\rangle=\langle\hat a,M_\perp\hat b\rangle=0$；$\operatorname{Tr}(\Pi_1M_\perp)=\operatorname{Tr}(\Pi_2M_\perp)=0$。

*证明。* (i) $\Pi_1'\Pi_2'=0$；$w\in\mathfrak P$，所以 $\operatorname{Tr}(\Pi_\alpha'ww^{\!\top})=\lVert\Pi_\alpha'w\rVert^2=0$；系数 $a,d,\mu$ 正是对这三个正交元素的投影系数。(ii) $a$ 是 $M$ 在 $\operatorname{ran}\Pi_1'$ 的一组标准正交基上三个对角元的平均，落在 $[0,\lVert M\rVert]$ 里，$d,\mu$ 同理；三个投影两两正交，$M_0$ 的谱是 $\{a,d,\mu,0\}$。(iii) $Mv=0$，而 $\Pi_\alpha'v=0$、$\langle w,v\rangle=0$，所以 $M_0v=0$，$M_\perp v=0$；又 $\langle w,M_\perp w\rangle=\mu-\mu=0$，而 $\mathfrak P=\operatorname{span}(v,w)$，所以 $M_\perp$ 在 $\mathfrak P$ 上的块为零。最后 $\operatorname{Tr}(\Pi_1M_\perp)=\operatorname{Tr}(\Pi_1'M_\perp)+\langle\hat a,M_\perp\hat a\rangle=0+0$，第二份同理。∎

**群 $H$ 与平均。** 记 $H$ 为满足 $h\hat a=\hat a$、$h\hat b=\hat b$ 的按份分开的正交变换 $h$（$h$ 与 $\Pi_1,\Pi_2$ 交换）组成的群，$H\cong\mathrm O(3)\times\mathrm O(3)$。$\mathbb R^8$ 分成两条不动的直线 $\operatorname{span}(\hat a)$、$\operatorname{span}(\hat b)$ 与 $\operatorname{ran}\Pi_1'$、$\operatorname{ran}\Pi_2'$；后两者是 $H$ 的两个互不同构的绝对不可约表示（$\mathrm O(3)$ 在 $\mathbb R^3$ 上的作用，$H$ 的两个因子各管一份），都没有不动向量。于是两者之间、它们与两条不动直线之间都没有非零的 $H$ 等变映射，各自上面的 $H$ 不变对称矩阵只有数量矩阵。所以 $H$ 不变的对称矩阵恰好组成五维的空间 $\mathcal A=\operatorname{span}\{\Pi_1',\Pi_2',\hat a\hat a^{\!\top},\hat b\hat b^{\!\top},\hat a\hat b^{\!\top}+\hat b\hat a^{\!\top}\}$（五个元素两两正交）。共轭作用保持弗罗贝尼乌斯内积，所以对哈尔测度的平均 $Y\mapsto Y_H=\int_Hh\,Y\,h^{\!\top}\,dh$ 是到 $\mathcal A$ 的弗罗贝尼乌斯正交投影。由事实 1 (iii)，$M_\perp$ 与 $\mathcal A$ 的五个元素都正交，所以 $(M_\perp)_H=0$。

**类。** 对 $\kappa,C'>0$，$\mathcal C_\varepsilon(\kappa,C')$ 是满足下面四条的态（$\Lambda=1$）：

$$
\gamma_2>0,\ q>0,\qquad \lVert M\rVert\le2\varepsilon^2,\qquad m^2\le\varepsilon^3q/\kappa,\qquad \mathcal J(M)\ge-C'\varepsilon q .
$$

纯态（$M=0$）只要 $0<\gamma_2<\tfrac15$ 就在类里。

**八格带来的偏差。** 记 $\pi_i=\langle\mathbf f_i,v\rangle^2$（$\sum_{i\in\alpha}\pi_i=\gamma_\alpha$），$E_1=\sum_{i\in1}(\pi_i-\tfrac14\gamma_1)\mathbf f_i\mathbf f_i^{\!\top}$，$E_2=\sum_{j\in2}\pi_j\mathbf f_j\mathbf f_j^{\!\top}-\gamma_2\hat b\hat b^{\!\top}$，$s_1=\sum_{i\in1}(\pi_i-\tfrac14\gamma_1)^2$，$s_2=\gamma_2^2-\sum_{j\in2}\pi_j^2$，$s=s_1+s_2$。$s_1$ 量第一份四格的不均匀，$s_2$ 量第二份的摊开；五格等幅的纯态在轴标架下 $s=0$。

**引理 1（恒等式；手工推导，只用定义与事实 1）。**

1. $\langle\mathbf f_i,\hat a\rangle^2=\pi_i/\gamma_1$（$i\in1$），$\langle\mathbf f_j,\hat b\rangle^2=\pi_j/\gamma_2$（$j\in2$），$\langle\mathbf f_i,\hat a\rangle\langle\mathbf f_i,\hat b\rangle=0$（每一格只在一份里）。
2. $\operatorname{Tr}E_1=\operatorname{Tr}E_2=0$；$\langle\hat a,E_1\hat a\rangle=s_1/\gamma_1$，$\langle\hat b,E_2\hat b\rangle=-s_2/\gamma_2$；$\lVert E_\alpha\rVert_{\mathrm F}^2=s_\alpha\ge0$，$E_1$ 与 $E_2$ 弗罗贝尼乌斯正交。
3. $\operatorname{diag}(vv^{\!\top})=Q_0+E_1+E_2$，$Q_0=\tfrac14\gamma_1\Pi_1+\gamma_2\hat b\hat b^{\!\top}$。
4. $\operatorname{diag}\Pi_1'=\tfrac34\Pi_1-E_1/\gamma_1$，$\operatorname{diag}\Pi_2'=\Pi_2'-E_2/\gamma_2$，$\operatorname{diag}(ww^{\!\top})=\tfrac14\gamma_2\Pi_1+\gamma_1\hat b\hat b^{\!\top}+(\gamma_2/\gamma_1)E_1+(\gamma_1/\gamma_2)E_2$。
5. 记 $t_\alpha=\operatorname{Tr}(E_\alpha M_\perp)$。则 $\sum_{i\in1}\pi_i\langle\mathbf f_i,M_\perp\mathbf f_i\rangle=t_1$，$\sum_{j\in2}\pi_j\langle\mathbf f_j,M_\perp\mathbf f_j\rangle=t_2$，且 $\lvert t_\alpha\rvert\le\sqrt{s_\alpha}\,m$。
6. $\mathsf S=\mathsf S_0+\mathcal P$，其中

$$
\begin{aligned}
\mathsf S_0&=c\,(vv^{\!\top}+M_0)+\varepsilon\,\mathfrak B,\qquad \mathfrak B=Q_0+\tfrac34a\,\Pi_1+d\,\Pi_2'+\mu\bigl(\tfrac14\gamma_2\Pi_1+\gamma_1\hat b\hat b^{\!\top}\bigr)=x_1\Pi_1+x_2\,\hat b\hat b^{\!\top}+d\,\Pi_2',\\
&\qquad x_1=\tfrac14\gamma_1+\tfrac34a+\tfrac14\mu\gamma_2,\qquad x_2=\gamma_2+\mu\gamma_1,\\
\mathcal P&=\varepsilon\,(\varphi_1E_1+\varphi_2E_2)+c\,M_\perp+\varepsilon\operatorname{diag}M_\perp,\qquad \varphi_1=1-\frac a{\gamma_1}+\frac{\mu\gamma_2}{\gamma_1},\quad \varphi_2=1-\frac d{\gamma_2}+\frac{\mu\gamma_1}{\gamma_2}.
\end{aligned}
$$

7. $\mathsf S_0$ 与 $\mathfrak B$ 是 $H$ 不变的，$\mathfrak B\ge0$。

*证明。* 1：$\mathbf f_i$ 在第一份时 $\langle\mathbf f_i,\Pi_1v\rangle=\langle\mathbf f_i,v\rangle$。2：$\sum_{i\in1}(\pi_i-\tfrac14\gamma_1)=0$，$\sum_{j\in2}\pi_j=\gamma_2=\gamma_2\lVert\hat b\rVert^2$；由第 1 条，$\langle\hat a,E_1\hat a\rangle=\sum_{i\in1}(\pi_i-\tfrac14\gamma_1)\pi_i/\gamma_1$，减去 $\tfrac14\gamma_1\sum_{i\in1}(\pi_i-\tfrac14\gamma_1)/\gamma_1=0$ 即得 $s_1/\gamma_1$；$\langle\hat b,E_2\hat b\rangle=\sum_{j\in2}\pi_j^2/\gamma_2-\gamma_2$；$\lVert E_2\rVert_{\mathrm F}^2=\sum_j\pi_j^2-2\gamma_2\sum_j\pi_j\langle\mathbf f_j,\hat b\rangle^2+\gamma_2^2=\gamma_2^2-\sum_j\pi_j^2$，它非负因为 $\sum_j\pi_j^2\le(\sum_j\pi_j)^2$；两者分在两份，所以正交。3：$\operatorname{diag}(vv^{\!\top})=\sum_i\pi_i\mathbf f_i\mathbf f_i^{\!\top}$，第一份写成 $\tfrac14\gamma_1\Pi_1+E_1$，第二份写成 $\gamma_2\hat b\hat b^{\!\top}+E_2$。4：$\langle\mathbf f_i,\Pi_1'\mathbf f_i\rangle=1-\pi_i/\gamma_1$，所以 $\operatorname{diag}\Pi_1'=\Pi_1-(\tfrac14\gamma_1\Pi_1+E_1)/\gamma_1$；$\Pi_2'$ 同理；$\langle\mathbf f_i,w\rangle^2=\gamma_2\pi_i/\gamma_1$（$i\in1$）与 $\gamma_1\pi_j/\gamma_2$（$j\in2$），再用第 3 条的写法。5：记 $(M_\perp)_{ii}=\langle\mathbf f_i,M_\perp\mathbf f_i\rangle$，则 $\sum_{i\in1}\pi_i(M_\perp)_{ii}=\operatorname{Tr}(E_1M_\perp)+\tfrac14\gamma_1\operatorname{Tr}(\Pi_1M_\perp)$，后一项为零（事实 1 (iii)）；第二份多出的一项是 $\gamma_2\langle\hat b,M_\perp\hat b\rangle=0$；不等式是柯西不等式。6：$\operatorname{diag}$ 是线性的，$\operatorname{diag}\rho=\operatorname{diag}(vv^{\!\top})+a\operatorname{diag}\Pi_1'+d\operatorname{diag}\Pi_2'+\mu\operatorname{diag}(ww^{\!\top})+\operatorname{diag}M_\perp$，代入第 3、4 条，把含 $E_1,E_2$ 的项与 $M_\perp$ 的项归入 $\mathcal P$。7：$\mathsf S_0$ 与 $\mathfrak B$ 由 $vv^{\!\top},\Pi_1,\Pi_1',\Pi_2',ww^{\!\top},\hat b\hat b^{\!\top}$ 组成，都被 $H$ 固定；$\mathfrak B$ 是非负系数的投影之和（$a,d,\mu\ge0$）。∎

**事实 2（$\mathcal P$ 的大小；手工推导，只用引理 1）。** 设 $\lVert M\rVert\le2\varepsilon^2$，$0<q\le q_{\max}=\tfrac3{16}$，$\varepsilon\le\tfrac1{40}$。则 $\gamma_2=1/(5+q)\in[\tfrac{16}{83},\tfrac15)$，$\gamma_1\in(\tfrac45,\tfrac{67}{83}]$；记 $\varphi_{\min}=1-\tfrac{83}8\varepsilon^2$，$\bar\varphi=1+\tfrac{67}8\varepsilon^2$，则 $0.993515\le\varphi_{\min}\le\varphi_\alpha\le\bar\varphi\le1.005235$，$\bar\varphi^2\le1.010498$；并且

$$
\lVert\mathcal P\rVert\ \le\ \lVert\mathcal P\rVert_{\mathrm F}\ \le\ \bar\varphi\,\varepsilon\sqrt s+m .
$$

*证明。* $\gamma_2=1/(1+R)=1/(5+q)$，$\gamma_1/\gamma_2=4+q\le\tfrac{67}{16}$，$1/\gamma_1\le\tfrac54$，$1/\gamma_2\le\tfrac{83}{16}$。$a,d,\mu\in[0,2\varepsilon^2]$，所以 $\varphi_1\ge1-\tfrac54\cdot2\varepsilon^2$，$\varphi_2\ge1-\tfrac{83}{16}\cdot2\varepsilon^2=\varphi_{\min}$；$\varphi_2\le1+2\varepsilon^2\gamma_1/\gamma_2\le\bar\varphi$，$\varphi_1\le1+2\varepsilon^2\gamma_2/\gamma_1$ 更小。代入 $\varepsilon^2\le\tfrac1{1600}$ 得那几个数。由引理 1 第 2 条与 $0<\varphi_\alpha\le\bar\varphi$，$\lVert\varphi_1E_1+\varphi_2E_2\rVert_{\mathrm F}^2=\varphi_1^2s_1+\varphi_2^2s_2\le\bar\varphi^2s$；又 $\lVert cM_\perp+\varepsilon\operatorname{diag}M_\perp\rVert_{\mathrm F}\le(c+\varepsilon)m=m$。∎

**事实 3（$\mathcal P$ 的 $H$ 平均；手工推导，只用事实 1、2 与引理 1）。** 在事实 2 的前提下，

$$
\mathcal P_H=\varepsilon\,\mathfrak a_1\Bigl(\hat a\hat a^{\!\top}-\tfrac13\Pi_1'\Bigr)-\varepsilon\,\mathfrak a_2\Bigl(\hat b\hat b^{\!\top}-\tfrac13\Pi_2'\Bigr),\qquad \mathfrak a_1=\frac{\varphi_1s_1+t_1}{\gamma_1},\quad \mathfrak a_2=\frac{\varphi_2s_2-t_2}{\gamma_2},
$$

并且 $\lvert\mathfrak a_1\rvert\le\tfrac54(\bar\varphi s_1+\sqrt{s_1}\,m)$，$\lvert\mathfrak a_2\rvert\le\tfrac{83}{16}(\bar\varphi s_2+\sqrt{s_2}\,m)$。

*证明。* 对 $\mathcal A$ 的五个正交元素求内积。$E_1$：与 $\Pi_1'$ 的内积是 $\operatorname{Tr}E_1-\langle\hat a,E_1\hat a\rangle=-s_1/\gamma_1$，与 $\hat a\hat a^{\!\top}$ 的是 $s_1/\gamma_1$，其余为零；除以各元素的范数平方，得 $(E_1)_H=(s_1/\gamma_1)(\hat a\hat a^{\!\top}-\tfrac13\Pi_1')$。$E_2$ 对称地给出 $-(s_2/\gamma_2)(\hat b\hat b^{\!\top}-\tfrac13\Pi_2')$。$(M_\perp)_H=0$。$\operatorname{diag}M_\perp$ 与 $\Pi_1'$ 的内积是 $\sum_{i\in1}(M_\perp)_{ii}(1-\pi_i/\gamma_1)=\operatorname{Tr}(\Pi_1M_\perp)-t_1/\gamma_1=-t_1/\gamma_1$，与 $\hat a\hat a^{\!\top}$ 的是 $t_1/\gamma_1$，第二份对称，与 $\hat a\hat b^{\!\top}+\hat b\hat a^{\!\top}$ 的内积由引理 1 第 1 条为零。界：$\lvert\varphi_\alpha\rvert\le\bar\varphi$，$\lvert t_\alpha\rvert\le\sqrt{s_\alpha}\,m$，$1/\gamma_1\le\tfrac54$，$1/\gamma_2\le\tfrac{83}{16}$。∎

## 无扰动的一拍

本节与第 4、5 节都设 $\varepsilon\le\tfrac1{40}$、$\lVert M\rVert\le2\varepsilon^2$、$0<q\le q_{\max}$，八格任意。记 $\varepsilon_+=\varepsilon+2\varepsilon^2$，$\varepsilon_{\mathrm{tr}}=\varepsilon+14\varepsilon^2$。数的约定：每个数都由 $\varepsilon\le\tfrac1{40}$ 与 $c\ge\tfrac{39}{40}$ 代入得到，例如 $\varepsilon_+\le1.05\,\varepsilon\le0.02625$，$\varepsilon_{\mathrm{tr}}\le1.35\,\varepsilon\le0.03375$，$c-\varepsilon_+\ge0.94875$，$c^2\ge0.950625$，$c^3\ge0.926859$，$c^4\ge0.903687$，$1+2\varepsilon^2\le1.00125$。每个式子对它的每一处输入都是单调的；代入时每处取 $0<\varepsilon\le\tfrac1{40}$、$\tfrac{39}{40}\le c\le1$ 中使结果变坏的一端，所以得到的上界（下界同理）对整个范围成立。多数地方这一端是 $\varepsilon=\tfrac1{40}$、$c=\tfrac{39}{40}$，例如 $\nu=1/(c-\varepsilon_+)$ 与 $\varphi_{\min}=1-\tfrac{83}8\varepsilon^2$；也有用到 $c\le1$ 的地方，例如 $ca\le2\varepsilon^2$ 与 $\lVert cM\rVert\le2\varepsilon^2$。

**事实 4（一个凸集与它上面的谱；手工推导，只用事实 1、2 与引理 1）。** 记 $\mathfrak K=\{T\ \text{对称}:\ T-c\,vv^{\!\top}\ge0,\ \lVert T-c\,vv^{\!\top}\rVert\le\varepsilon_+,\ \operatorname{Tr}(T-c\,vv^{\!\top})\le\varepsilon_{\mathrm{tr}}\}$，它是凸集。(i) $\mathsf S\in\mathfrak K$，$\mathsf S_0\in\mathfrak K$，所以整条线段 $\mathsf S_0+\tau\mathcal P$（$0\le\tau\le1$）在 $\mathfrak K$ 里。(ii) 对 $T\in\mathfrak K$：最大本征值 $\ell(T)\ge\langle v,Tv\rangle\ge c$，是单根，$\ell(T)\le c+\varepsilon_+=1+2\varepsilon^2$；其余本征值在 $[0,\varepsilon_+]$ 里；谱隙不小于 $c-\varepsilon_+\ge0.94875$。

*证明。* (i) $\mathsf S-c\,vv^{\!\top}=cM+\varepsilon\operatorname{diag}\rho$，两项都半正定，$\lVert cM\rVert\le2\varepsilon^2$，$\operatorname{diag}\rho$ 的对角元 $\langle\mathbf f_i,\rho\mathbf f_i\rangle\le1$。迹：$\operatorname{Tr}(\mathsf S-c\,vv^{\!\top})=c\operatorname{Tr}M+\varepsilon(1+\operatorname{Tr}M)=\varepsilon+\operatorname{Tr}M$，而 $Mv=0$ 使 $M$ 的秩至多为 $7$，$\operatorname{Tr}M\le7\cdot2\varepsilon^2$，合起来不超过 $\varepsilon_{\mathrm{tr}}$。$\mathsf S_0-c\,vv^{\!\top}=cM_0+\varepsilon\mathfrak B$，两项都半正定，$\lVert M_0\rVert\le2\varepsilon^2$，而 $\mathfrak B$ 是两两正交的投影 $\Pi_1,\Pi_2',\hat b\hat b^{\!\top}$ 的组合，$\lVert\mathfrak B\rVert=\max(x_1,x_2,d)\le1$，其中 $x_1,x_2$ 见引理 1 第 6 条。$\operatorname{Tr}\mathcal P=0$：$\operatorname{Tr}E_\alpha=0$，$\operatorname{Tr}M_\perp=\operatorname{Tr}(\Pi_1M_\perp)+\operatorname{Tr}(\Pi_2M_\perp)=0$，$\operatorname{Tr}\operatorname{diag}M_\perp=\operatorname{Tr}M_\perp$；所以 $\operatorname{Tr}\mathsf S_0=\operatorname{Tr}\mathsf S$。(ii) $T-c\,vv^{\!\top}\ge0$ 的范数不超过 $\varepsilon_+$；由外尔不等式，第二大本征值不超过 $0+\varepsilon_+$，最小本征值不小于 $0$。∎

**引理 2（$\mathsf S_0$ 的一拍可以精确求解；手工推导，只用引理 1 与事实 4）。** $x_1,x_2$ 如引理 1 第 6 条，记 $\sigma_1=ca+\varepsilon x_1$，$\mathbf k=(\sqrt{\gamma_1},\sqrt{\gamma_2})$。

1. $\mathsf S_0$ 在 $\operatorname{ran}\Pi_1'$ 上是 $\sigma_1$ 乘恒等，在 $\operatorname{ran}\Pi_2'$ 上是 $d$ 乘恒等，在 $\mathfrak P$ 上（基 $\hat a,\hat b$）是 $N=c(1-\mu)\mathbf k\mathbf k^{\!\top}+c\mu I+\varepsilon\operatorname{diag}(x_1,x_2)$；$N\ge0$，$N_{12}=c(1-\mu)\sqrt{\gamma_1\gamma_2}>0$。
2. $N$ 的大本征值 $\ell_0$ 就是 $\ell(\mathsf S_0)$，$\ell_0\ge c$；小本征值 $\ell_w\in[0,\varepsilon_+]$。对应的单位本征向量是 $u_0=\alpha\hat a+\beta\hat b$（$\alpha,\beta>0$）与 $w_0=\beta\hat a-\alpha\hat b$。记 $\theta=\alpha/\beta$，$R_0'=\theta^2$，则

$$
\theta-\frac1\theta=\sqrt R-\frac1{\sqrt R}+\delta,\qquad \delta=\frac\varepsilon c\cdot\frac{q+(5+q)\,\mathcal J(M)/(1-\mu)}{4\sqrt{4+q}} .
$$

3. $\mathsf S_0$ 一拍之后：$M'(\mathsf S_0)=(\sigma_1/\ell_0)^2\,\Pi_1'+(d/\ell_0)^2\,\Pi_2'+(\ell_w/\ell_0)^2\,w_0w_0^{\!\top}$。它相对 $u_0$ 的 $M_\perp$ 部分为零，并且 $\mathcal J\bigl(M'(\mathsf S_0)\bigr)=3(\sigma_1-\ell_w)(\sigma_1+\ell_w)/\ell_0^2$。
4. $\sigma_1-\ell_w\ge\tfrac13\mathcal J(M)\bigl(c+\tfrac34\varepsilon\gamma_1\bigr)+\varepsilon\gamma_1(1-\mu)\,q/\bigl(4(5+q)\bigr)$。
5. $0\le\sigma_1\le\bar\sigma_1$，$0\le\ell_w\le\bar\ell_w$，其中 $\bar\sigma_1=2\varepsilon^2+\varepsilon\bigl(\tfrac{67}{332}+\tfrac85\varepsilon^2\bigr)\le0.25281\,\varepsilon$，$\bar\ell_w=2\varepsilon^2+\varepsilon\bigl(\tfrac15+2\varepsilon^2(\tfrac4{25}+(\tfrac{67}{83})^2)\bigr)\le0.25102\,\varepsilon$。

*证明。* 1：把引理 1 第 6 条的 $\mathsf S_0$ 逐项作用在三块上。$vv^{\!\top}$ 在 $\mathfrak P$ 上是 $\mathbf k\mathbf k^{\!\top}$，$\mu ww^{\!\top}=\mu(I_{\mathfrak P}-\mathbf k\mathbf k^{\!\top})$；$Q_0$、$\tfrac34a\Pi_1$、$\mu(\tfrac14\gamma_2\Pi_1+\gamma_1\hat b\hat b^{\!\top})$ 在 $\mathfrak P$ 上分别是 $\operatorname{diag}(\tfrac14\gamma_1,\gamma_2)$、$\operatorname{diag}(\tfrac34a,0)$、$\operatorname{diag}(\tfrac14\mu\gamma_2,\mu\gamma_1)$。在 $\operatorname{ran}\Pi_1'$ 上得 $ca+\varepsilon(\tfrac14\gamma_1+\tfrac34a+\tfrac14\mu\gamma_2)$；在 $\operatorname{ran}\Pi_2'$ 上得 $cd+\varepsilon d=d$。三项都半正定（$\mu\le2\varepsilon^2<1$）。2：由事实 4 (ii)，$\ell(\mathsf S_0)\ge c$，其余本征值不超过 $\varepsilon_+<c$；$\operatorname{ran}\Pi_1'$ 与 $\operatorname{ran}\Pi_2'$ 都与 $v$ 正交，在上面 $\mathsf S_0=\mathsf S_0-c\,vv^{\!\top}$，所以 $\sigma_1\le\varepsilon_+$、$d\le\varepsilon_+$，最大本征值属于 $N$。非对角元为正的 $2\times2$ 对称阵的大本征向量两个分量同号。本征方程 $N_{11}\theta+N_{12}=\ell_0\theta$、$N_{12}\theta+N_{22}=\ell_0$ 消去 $\ell_0$ 得 $\theta-1/\theta=(N_{11}-N_{22})/N_{12}$，而

$$
\frac{N_{11}-N_{22}}{N_{12}}=\frac{\gamma_1-\gamma_2}{\sqrt{\gamma_1\gamma_2}}+\frac{\varepsilon\,(x_1-x_2)}{c(1-\mu)\sqrt{\gamma_1\gamma_2}},\qquad x_1-x_2=\tfrac14(1-5\gamma_2)(1-\mu)+\tfrac34(a-\mu).
$$

第一项是 $\sqrt R-1/\sqrt R$。$x_1-x_2$ 的展开：$\tfrac14\gamma_1-\gamma_2=\tfrac14(1-5\gamma_2)$，$\mu$ 的项是 $\tfrac14\mu(\gamma_2-4\gamma_1)=-\tfrac14\mu(1-5\gamma_2)-\tfrac34\mu$。再代入 $1-5\gamma_2=q/(5+q)$ 与 $\sqrt{\gamma_1\gamma_2}=\sqrt{4+q}/(5+q)$ 即得 $\delta$。3：$\mathsf S_0=\ell_0u_0u_0^{\!\top}+\ell_ww_0w_0^{\!\top}+\sigma_1\Pi_1'+d\,\Pi_2'$，所以 $Z(\mathsf S_0)^2=\ell_w^2w_0w_0^{\!\top}+\sigma_1^2\Pi_1'+d^2\Pi_2'$，除以 $\ell_0^2$。$\alpha,\beta>0$，所以 $u_0$ 的两个份内方向仍是 $\hat a,\hat b$，$\Pi_1',\Pi_2'$ 不变，$u_0$ 对应的 $w$ 是 $w_0$；于是 $M'(\mathsf S_0)\in\mathcal V(u_0)$，三个系数依次是 $a,d,\mu$ 的新值，$\mathcal J=3(\sigma_1^2-\ell_w^2)/\ell_0^2$。4：$\ell_w$ 是 $N$ 的最小本征值，不超过 $\langle\hat w,N\hat w\rangle$，$\hat w=(\sqrt{\gamma_2},-\sqrt{\gamma_1})\perp\mathbf k$，$\langle\hat w,N\hat w\rangle=c\mu+\varepsilon(\gamma_2x_1+\gamma_1x_2)$。所以 $\sigma_1-\ell_w\ge c(a-\mu)+\varepsilon\gamma_1(x_1-x_2)$，再代入 $x_1-x_2$ 的式子。5：$\sigma_1=ca+\varepsilon x_1$，$ca\le2\varepsilon^2$，$x_1\le\tfrac14\gamma_1+2\varepsilon^2(\tfrac34+\tfrac1{20})$，$\gamma_1\le\tfrac{67}{83}$。$\ell_w\le c\mu+\varepsilon(\gamma_2x_1+\gamma_1x_2)$（第 4 条的证明），$\gamma_2x_1+\gamma_1x_2=\tfrac54\gamma_1\gamma_2+\tfrac34a\gamma_2+\mu(\tfrac14\gamma_2^2+\gamma_1^2)$；$\gamma_1\gamma_2=\gamma_2(1-\gamma_2)$ 在 $\gamma_2<\tfrac12$ 上递增，所以 $\gamma_1\gamma_2\le\tfrac4{25}$；再用 $a,\mu\le2\varepsilon^2$、$\gamma_2\le\tfrac15$、$\gamma_1\le\tfrac{67}{83}$。数：$\tfrac{67}{332}\le0.201808$，代入 $\varepsilon\le\tfrac1{40}$ 得 $\bar\sigma_1/\varepsilon\le0.05+0.201808+0.001$，$\bar\ell_w/\varepsilon\le0.05+0.2+0.0010146$。∎

**推论 1（无扰动部分的两条估计；手工推导，只用引理 2）。** 设 $\mathcal J(M)\ge-C'\varepsilon q$，并记 $K_\delta=\tfrac{83}{16}C'\varepsilon/(1-2\varepsilon^2)$，$K_{\mathcal J}=(\bar\sigma_1+\bar\ell_w)/(\varepsilon c^2)$。若 $K_\delta\le1$，则 (i) $\delta\ge0$，$R_0'\ge R$，并且 $R_0'-R\ge\tfrac25\varepsilon q(1-K_\delta)$；(ii) $\mathcal J\bigl(M'(\mathsf S_0)\bigr)\ge-K_{\mathcal J}C'\varepsilon^2q$。取 $C'=\tfrac{69}{25}$ 时 $K_\delta\le0.35839$；$K_{\mathcal J}\le(0.25281+0.25102)/0.950625\le0.53001$。

*证明。* (i) $\mu\le2\varepsilon^2$，$q\le q_{\max}$，所以 $(5+q)\lvert\mathcal J\rvert/(1-\mu)\le\tfrac{83}{16}C'\varepsilon q/(1-2\varepsilon^2)=K_\delta q$，$\delta$ 的分子不小于 $q(1-K_\delta)\ge0$。$\chi(\theta)=\theta-1/\theta$ 递增，所以 $\theta\ge\sqrt R$；$\chi'(\theta)=1+\theta^{-2}$ 在 $[\sqrt R,\theta]$ 上不超过 $1+1/R$，所以 $\theta-\sqrt R\ge\delta R/(R+1)$，$R_0'-R=(\theta-\sqrt R)(\theta+\sqrt R)\ge2R^{3/2}\delta/(R+1)$。代入 $\delta\ge(\varepsilon/c)\,q\,(1-K_\delta)/(4\sqrt R)$（$\sqrt{4+q}=\sqrt R$），得 $R_0'-R\ge(\varepsilon/c)\,q\,(1-K_\delta)\cdot R/(2(R+1))$，而 $R/(R+1)\ge\tfrac45$，$1/c\ge1$。数：$\tfrac{83}{16}\cdot\tfrac{69}{25}\cdot\tfrac1{40}/(1-\tfrac2{1600})\le0.35839$。(ii) 若 $\sigma_1\ge\ell_w$，由引理 2 第 3 条 $\mathcal J(M'(\mathsf S_0))\ge0$。否则由引理 2 第 4 条，$\mathcal J(M)<0$，且 $\sigma_1-\ell_w\ge\tfrac13\mathcal J(M)(c+\tfrac34\varepsilon\gamma_1)\ge-\tfrac13C'\varepsilon q$（$c+\tfrac34\varepsilon\gamma_1\le c+\varepsilon=1$）。又由引理 2 第 5 条 $0\le\sigma_1+\ell_w\le\bar\sigma_1+\bar\ell_w$，$\ell_0^2\ge c^2$。所以 $\mathcal J(M'(\mathsf S_0))\ge-3\cdot\tfrac13C'\varepsilon q(\bar\sigma_1+\bar\ell_w)/c^2=-K_{\mathcal J}C'\varepsilon^2q$。∎

## 扰动的导数界

对 $T\in\mathfrak K$ 记 $u=u(T)$ 为单位最大本征向量（取 $\langle u,v\rangle\ge0$），$\ell(T)$ 为最大本征值，$Z(T)=T-\ell(T)uu^{\!\top}$，$M'(T)=Z(T)^2/\ell(T)^2$，$B(T)=\lVert\Pi_2u\rVert^2$，$P_u=I-uu^{\!\top}$。于是 $u(\mathsf S)=v'$，$M'(\mathsf S)=M'$，$u(\mathsf S_0)=u_0$。记 $\nu=1/(c-\varepsilon_+)$，$G=(\ell(T)-T)^+$ 是 $u^\perp$ 上的约化预解式，$\lVert G\rVert\le\nu$。

**事实 5（$\mathfrak K$ 上的位置；手工推导，只用事实 4 与 J.5.16 第 7 节引理 15 证明的第 1 步）。** 对 $T\in\mathfrak K$：

$$
\nu\le1.05402,\qquad \lVert u-v\rVert\le1.10684\,\varepsilon\le0.027671,\qquad n_a:=\lVert\Pi_1u\rVert\ge0.88004,\qquad n_b:=\lVert\Pi_2u\rVert\ge0.411385,\qquad B\in[B_{\min},B_{\max}]=[0.169237,\,0.225516],
$$

并且 $Z\ge0$，$\lVert Z\rVert\le\varepsilon_+$，$\operatorname{Tr}Z\le\varepsilon_{\mathrm{tr}}$（所以 $\lVert Z\rVert_*\le\varepsilon_{\mathrm{tr}}$，$\lVert Z\rVert_{\mathrm F}^2\le\varepsilon_+\varepsilon_{\mathrm{tr}}$），$M'(T)\ge0$，$\lVert M'(T)\rVert\le\varepsilon_+^2/c^2\le1.15977\,\varepsilon^2\le0.00072486$。

*证明。* $1/0.94875\le1.05402$。J.5.16 引理 15 证明的第 1 步（单向量的 Davis–Kahan 不等式）以 $T$ 代那里的矩阵、$v$ 代那里的向量：$\langle v,Tv\rangle\ge c$，第二大本征值不超过 $\varepsilon_+$，残差 $\lVert(T-\langle v,Tv\rangle)v\rVert\le\lVert(T-c\,vv^{\!\top})v\rVert\le\varepsilon_+$；所以 $\sin\angle(u,v)\le\varepsilon_+\nu$，而 $\varepsilon_+\nu\le1.05\cdot1.05402\,\varepsilon\le1.106721\,\varepsilon\le0.027669$。$\langle u,v\rangle\ge0$ 时 $\cos\angle(u,v)\ge\sqrt{1-(\varepsilon_+\nu)^2}$，$\lVert u-v\rVert=\sqrt{2-2\cos\angle(u,v)}=\sqrt2\sin\angle(u,v)/\sqrt{1+\cos\angle(u,v)}\le\sqrt2\,\varepsilon_+\nu/\sqrt{1+\sqrt{1-(\varepsilon_+\nu)^2}}$，右边随 $\varepsilon_+\nu$ 递增；$\sqrt2\le1.41422$，$\sqrt{1+\sqrt{1-0.027669^2}}\ge1.41407$，所以 $\lVert u-v\rVert\le1.41422\cdot1.106721\,\varepsilon/1.41407\le1.10684\,\varepsilon$。$\lVert\Pi_2v\rVert=\sqrt{\gamma_2}\in[4/\sqrt{83},1/\sqrt5)$，$4/\sqrt{83}\ge0.439056$，$1/\sqrt5\le0.447214$；所以 $n_b\ge0.439056-0.027671=0.411385$，$B=n_b^2\ge0.411385^2\ge0.169237$，$B\le(0.447214+0.027671)^2\le0.225516$，$n_a=\sqrt{1-B}\ge\sqrt{1-0.225516}\ge0.88004$。$Z$ 的本征值是 $T$ 的其余七个本征值，在 $[0,\varepsilon_+]$ 里；$\operatorname{Tr}Z=\operatorname{Tr}T-\ell=c+\operatorname{Tr}(T-c\,vv^{\!\top})-\ell\le\varepsilon_{\mathrm{tr}}$，因为 $\ell\ge c$；$\lVert Z\rVert_{\mathrm F}^2\le\lVert Z\rVert\operatorname{Tr}Z$。最后 $1.05^2/0.950625\le1.15977$。∎

**事实 6（沿线段的导数；手工推导，只用事实 4、5）。** 设 $T(\tau)=T_0+\tau X$ 在 $\mathfrak K$ 里，$\xi=\lVert X\rVert$。最大本征值是单根，所以 $\ell,u$ 是 $\tau$ 的实解析函数；点表示对 $\tau$ 求导。记 $\mathbf x=P_uXu$，$X_\perp=P_uXP_u$，$\mathbf y=ZG\mathbf x$。则：

- (a) $\dot u=G\mathbf x$，$\dot\ell=\langle u,Xu\rangle$，$\ddot\ell=2\langle\mathbf x,G\mathbf x\rangle\in[0,2\nu\xi^2]$；$\lVert\mathbf x\rVert^2+\dot\ell^2=\lVert Xu\rVert^2\le\xi^2$，$\lVert\dot u\rVert\le\nu\lVert\mathbf x\rVert\le\nu\xi$。
- (b) $\dot Z=X_\perp-(\mathbf yu^{\!\top}+u\mathbf y^{\!\top})$，$\lVert\mathbf y\rVert\le\varepsilon_+\nu\lVert\mathbf x\rVert$。由此 $\lVert\dot Z\rVert_{\mathrm F}\le\lVert X\rVert_{\mathrm F}$，$\lVert\dot Z\rVert\le K_1\xi$；与 $u$ 正交的单位向量 $\mathbf z$ 满足 $\lVert\dot Z\mathbf z\rVert^2\le K_1\xi^2$。这里 $K_1=1+\varepsilon_+^2\nu^2\le1.000766$。
- (c) $\lVert(X_\perp-\dot\ell)\dot u\rVert\le K_2\xi^2$，$K_2=(1+2\varepsilon_+\nu)/c\le1.082398$。由此 $P_u\ddot u=2G(X_\perp-\dot\ell)\dot u$，$\langle u,\ddot u\rangle=-\lVert\dot u\rVert^2$，$\lVert P_u\ddot u\rVert\le2\nu K_2\xi^2$，$\lVert\ddot u\rVert\le K_3\xi^2$，$K_3=\sqrt{(2\nu K_2)^2+\nu^4}\le2.53783$。
- (d) $Z\ddot Z=-2\dot\ell(Z\dot u)u^{\!\top}-\ell(ZP_u\ddot u)u^{\!\top}-2\ell(Z\dot u)\dot u^{\!\top}$，$\lVert Z\ddot Z\rVert_*\le\varepsilon_+K_4\xi^2$，$K_4=2\nu+(1+2\varepsilon^2)(2\nu K_2+2\nu^2)\le6.61733$。
- (e) $\dot M'=(\dot ZZ+Z\dot Z)/\ell^2-2\dot\ell Z^2/\ell^3$，$\lVert\dot M'\rVert\le K_M\varepsilon\xi$，$\lVert\dot M'\rVert_{\mathrm F}\le K_{M\mathrm F}\varepsilon\lVert X\rVert_{\mathrm F}$，其中 $K_M=2(\varepsilon_+/\varepsilon)K_1/c^2+2(\varepsilon_+/\varepsilon)\varepsilon_+/c^3\le2.27025$，$K_{M\mathrm F}=2(\varepsilon_+/\varepsilon)/c^2+2(\varepsilon_+/\varepsilon)\sqrt{\varepsilon_+\varepsilon_{\mathrm{tr}}}/c^3\le2.27652$。又 $\ddot M'=2\dot Z^2/\ell^2+\mathcal R$，$\lVert\mathcal R\rVert\le K_5\xi^2$，$\lVert\mathcal R\rVert_*\le K_6\xi^2$，其中 $K_5=2\varepsilon_+K_4/c^2+8\varepsilon_+K_1/c^3+\varepsilon_+^2\max(6/c^4,4\nu/c^3)\le0.59678$，$K_6=2\varepsilon_+K_4/c^2+8(\varepsilon_{\mathrm{tr}}+\varepsilon_+^2\nu)/c^3+\varepsilon_+\varepsilon_{\mathrm{tr}}\max(6/c^4,4\nu/c^3)\le0.66892$。
- (f) $\lvert\dot B\rvert\le2\sqrt{B(1-B)}\,\nu\xi$，$\lvert\ddot B\rvert\le\bigl(2\nu^2+4\nu K_2\sqrt{B(1-B)}+2B\nu^2\bigr)\xi^2$。
- (g) 对 $\alpha=1,2$ 记 $\mathbf p_\alpha=\Pi_\alpha u$，$\hat{\mathbf p}_\alpha=\mathbf p_\alpha/\lVert\mathbf p_\alpha\rVert$（$\lVert\mathbf p_1\rVert=n_a$，$\lVert\mathbf p_2\rVert=n_b$）。则 $\lVert\tfrac{d}{d\tau}(\hat{\mathbf p}_\alpha\hat{\mathbf p}_\alpha^{\!\top})\rVert_{\mathrm F}=\sqrt2\,\lVert\dot{\hat{\mathbf p}}_\alpha\rVert\le\sqrt2\,\nu\xi/\lVert\mathbf p_\alpha\rVert$，$\lVert\tfrac{d}{d\tau}(uu^{\!\top})\rVert_{\mathrm F}\le\sqrt2\,\nu\xi$。

*证明。* (a) 对 $(T-\ell)u=0$ 求导：$(T-\ell)\dot u=(\dot\ell-X)u$；与 $u$ 作内积得 $\dot\ell=\langle u,Xu\rangle$；$\dot u\perp u$，所以 $\dot u=G(X-\dot\ell)u=G\mathbf x$。再求导：$(T-\ell)\ddot u=\ddot\ell u-2(X-\dot\ell)\dot u$；与 $u$ 作内积得 $\ddot\ell=2\langle u,X\dot u\rangle=2\langle\mathbf x,G\mathbf x\rangle$，$G\ge0$。$Xu=\mathbf x+\dot\ell u$，两项正交。

(b) $\dot Z=X-\dot\ell uu^{\!\top}-\ell(\dot uu^{\!\top}+u\dot u^{\!\top})$，而 $X-\dot\ell uu^{\!\top}=X_\perp+\mathbf xu^{\!\top}+u\mathbf x^{\!\top}$，所以 $\dot Z=X_\perp+(\mathbf x-\ell G\mathbf x)u^{\!\top}+u(\mathbf x-\ell G\mathbf x)^{\!\top}$。在 $u^\perp$ 上 $T=Z$，$(\ell-Z)G=P_u$，即 $P_u-\ell G=-ZG$，所以 $\mathbf x-\ell G\mathbf x=-\mathbf y$。$ZG$ 的本征值是 $z/(\ell-z)$，$z\in[0,\varepsilon_+]$，所以 $\lVert ZG\rVert\le\varepsilon_+/(c-\varepsilon_+)=\varepsilon_+\nu$。弗罗贝尼乌斯范数：$\lVert\dot Z\rVert_{\mathrm F}^2=\lVert X_\perp\rVert_{\mathrm F}^2+2\lVert\mathbf y\rVert^2\le\lVert X_\perp\rVert_{\mathrm F}^2+2\lVert\mathbf x\rVert^2\le\lVert X\rVert_{\mathrm F}^2$（$\varepsilon_+\nu<1$）。算子范数：按 $u$ 与 $u^\perp$ 分块，$\dot Z=\begin{pmatrix}0&-\mathbf y^{\!\top}\\-\mathbf y&X_\perp\end{pmatrix}$，它的范数不超过 $\begin{pmatrix}0&\lVert\mathbf y\rVert\\\lVert\mathbf y\rVert&\lVert X_\perp\rVert\end{pmatrix}$ 的范数 $\tfrac12\bigl(\lVert X_\perp\rVert+\sqrt{\lVert X_\perp\rVert^2+4\lVert\mathbf y\rVert^2}\bigr)\le\tfrac12\bigl(1+\sqrt{1+4\varepsilon_+^2\nu^2}\bigr)\xi\le K_1\xi$。单位向量 $\mathbf z\perp u$：$\dot Z\mathbf z=X_\perp\mathbf z-\langle\mathbf y,\mathbf z\rangle u$，两项正交，$X_\perp\mathbf z=P_uX\mathbf z$，所以 $\lVert\dot Z\mathbf z\rVert^2\le\lVert X\mathbf z\rVert^2+\lVert\mathbf y\rVert^2\le\xi^2+\varepsilon_+^2\nu^2\xi^2$。

(c) 设 $\mathbf x\ne0$，$\hat{\mathbf x}=\mathbf x/\lVert\mathbf x\rVert$。$\langle u,X\hat{\mathbf x}\rangle=\langle\mathbf x,\hat{\mathbf x}\rangle=\lVert\mathbf x\rVert$，所以 $\lVert X_\perp\hat{\mathbf x}\rVert^2\le\lVert X\hat{\mathbf x}\rVert^2-\lVert\mathbf x\rVert^2\le\xi^2-\lVert\mathbf x\rVert^2$；又 $\dot\ell^2\le\xi^2-\lVert\mathbf x\rVert^2$。于是 $\lVert(X_\perp-\dot\ell)\mathbf x\rVert\le2\lVert\mathbf x\rVert\sqrt{\xi^2-\lVert\mathbf x\rVert^2}\le\xi^2$。写 $G\mathbf x=\mathbf x/\ell+(G-P_u/\ell)\mathbf x$，$G-P_u/\ell$ 的本征值是 $z/(\ell(\ell-z))\le\varepsilon_+\nu/c$，$\lVert X_\perp-\dot\ell\rVert\le2\xi$，$\ell\ge c$；所以 $\lVert(X_\perp-\dot\ell)\dot u\rVert\le\xi^2/c+2\xi\cdot\varepsilon_+\nu\xi/c$。把 (a) 证明里第二次求导的式子投影到 $u^\perp$ 上（在 $u^\perp$ 上 $T-\ell=-(\ell-T)$），得 $P_u\ddot u=2GP_u(X-\dot\ell)\dot u=2G(X_\perp-\dot\ell)\dot u$；对 $\lVert u\rVert^2=1$ 求两次导数得 $\langle u,\ddot u\rangle=-\lVert\dot u\rVert^2$。

(d) $Z=T-\ell uu^{\!\top}$，$\ddot T=0$，$\ddot Z=-\ddot\ell uu^{\!\top}-2\dot\ell(\dot uu^{\!\top}+u\dot u^{\!\top})-\ell(\ddot uu^{\!\top}+2\dot u\dot u^{\!\top}+u\ddot u^{\!\top})$；$Zu=0$ 消去四项，剩下三个秩一矩阵，迹范数分别不超过 $2\xi\cdot\varepsilon_+\nu\xi$、$\ell\varepsilon_+\cdot2\nu K_2\xi^2$、$2\ell\varepsilon_+\nu^2\xi^2$，而 $\ell\le1+2\varepsilon^2$。

(e) $\dot M'$ 是 $Z^2\ell^{-2}$ 的导数。算子范数用 $\lVert Z\rVert\le\varepsilon_+$、$\lVert\dot Z\rVert\le K_1\xi$、$\lvert\dot\ell\rvert\le\xi$、$\ell\ge c$。弗罗贝尼乌斯范数用 $\lVert\dot ZZ\rVert_{\mathrm F}\le\lVert\dot Z\rVert_{\mathrm F}\lVert Z\rVert\le\varepsilon_+\lVert X\rVert_{\mathrm F}$、$\lVert Z^2\rVert_{\mathrm F}\le\lVert Z\rVert\,\lVert Z\rVert_{\mathrm F}\le\varepsilon_+\sqrt{\varepsilon_+\varepsilon_{\mathrm{tr}}}$、$\lvert\dot\ell\rvert\le\xi\le\lVert X\rVert_{\mathrm F}$。再求导，$\mathcal R=(Z\ddot Z+\ddot ZZ)/\ell^2-4\dot\ell(\dot ZZ+Z\dot Z)/\ell^3+Z^2(6\dot\ell^2/\ell^4-2\ddot\ell/\ell^3)$；因为 $\dot\ell^2\ge0$、$0\le\ddot\ell\le2\nu\xi^2$，括号落在 $[-4\nu\xi^2/c^3,\,6\xi^2/c^4]$ 里。$\dot ZZ=X_\perp Z-u(Z\mathbf y)^{\!\top}$，所以 $\lVert\dot ZZ\rVert\le K_1\varepsilon_+\xi$，$\lVert\dot ZZ\rVert_*\le\xi\varepsilon_{\mathrm{tr}}+\varepsilon_+\cdot\varepsilon_+\nu\xi$；$\lVert Z^2\rVert\le\varepsilon_+^2$，$\lVert Z^2\rVert_*\le\varepsilon_+\varepsilon_{\mathrm{tr}}$；与 (d) 合起来得 $K_5$、$K_6$。

(f) $\dot B=2\langle\Pi_2u,\dot u\rangle=2\langle P_u\Pi_2u,\dot u\rangle$，$\lVert P_u\Pi_2u\rVert^2=B-B^2$。$\ddot B=2\lVert\Pi_2\dot u\rVert^2+2\langle\Pi_2u,\ddot u\rangle$，$\langle\Pi_2u,\ddot u\rangle=\langle P_u\Pi_2u,P_u\ddot u\rangle-B\lVert\dot u\rVert^2$，再用 (c)。(g) $\dot{\hat{\mathbf p}}_\alpha=(I-\hat{\mathbf p}_\alpha\hat{\mathbf p}_\alpha^{\!\top})\Pi_\alpha\dot u/\lVert\mathbf p_\alpha\rVert$ 与 $\hat{\mathbf p}_\alpha$ 正交，所以 $\dot{\hat{\mathbf p}}_\alpha\hat{\mathbf p}_\alpha^{\!\top}+\hat{\mathbf p}_\alpha\dot{\hat{\mathbf p}}_\alpha^{\!\top}$ 的弗罗贝尼乌斯范数是 $\sqrt2\lVert\dot{\hat{\mathbf p}}_\alpha\rVert$；$uu^{\!\top}$ 同理。

代入的数：$\varepsilon_+\nu\le0.027669$，$\nu^2\le1.110959$，$2\nu K_2\le2.281742$；$K_1\le1+0.027669^2$；$K_2\le(1+2\cdot0.027669)/0.975$；$K_3\le\sqrt{2.281742^2+1.110959^2}$；$K_4\le2\cdot1.05402+1.00125(2.281742+2\cdot1.110959)$；$K_M\le2\cdot1.05\cdot1.000766/0.950625+2\cdot1.05\cdot0.02625/0.926859$；$\sqrt{\varepsilon_+\varepsilon_{\mathrm{tr}}}\le1.190589\,\varepsilon$，$K_{M\mathrm F}\le2\cdot1.05/0.950625+2\cdot1.05\cdot1.190589/(40\cdot0.926859)$；$\max(6/c^4,4\nu/c^3)\le\max(6/0.903687,\,4\cdot1.05402/0.926859)\le6.63947$；$K_5\le2\cdot0.02625\cdot6.61733/0.950625+8\cdot0.02625\cdot1.000766/0.926859+0.02625^2\cdot6.63947$；$K_6\le2\cdot0.02625\cdot6.61733/0.950625+8(0.03375+0.02625^2\cdot1.05402)/0.926859+0.02625\cdot0.03375\cdot6.63947$。∎

这些界都只用到 $T$ 这一点的谱数据，所以逐点成立；“整条线段在 $\mathfrak K$ 里”只在下面对导数积分时用到。

## 三条估计

本节记 $\xi=\lVert\mathcal P\rVert$，$\xi_{\mathrm F}=\lVert\mathcal P\rVert_{\mathrm F}$，由事实 2，$\xi\le\xi_{\mathrm F}\le\bar\varphi\varepsilon\sqrt s+m$。三条引理都只依赖第 2 至 4 节，彼此独立。下面常用的几个与 $B$ 有关的数：$1-B_{\min}\le0.830763$，$B(1-B)$ 在 $B<\tfrac12$ 上递增，所以在 $[B_{\min},B_{\max}]$ 上 $B(1-B)\le B_{\max}(1-B_{\max})\le0.174659$、$\sqrt{B(1-B)}\le0.417923$，$B(1-B)\ge B_{\min}(1-B_{\min})\ge0.140595$；$B_{\min}^2\ge0.028641$。

**引理 3（最大本征向量上两份之比的增量；手工推导）。** 设 $R_0'\ge R$。则 $R'-R_0'=\mathfrak g_1+\mathfrak g_2+\mathfrak r$，其中

$$
\mathfrak g_1=\frac{2R_0'\,\varepsilon\,(\varphi_1s_1/\gamma_1+\varphi_2s_2/\gamma_2)}{\ell_0-\ell_w}\ \ge\ c_0\,\varepsilon s,\qquad \mathfrak g_2=\frac{2R_0'\,\varepsilon\,(t_1/\gamma_1-t_2/\gamma_2)}{\ell_0-\ell_w},\qquad \lvert\mathfrak g_2\rvert\le K_\times\varepsilon\sqrt s\,m,\qquad \mathfrak r\ge-K_a\xi^2,
$$

$c_0=10\varphi_{\min}/(1+2\varepsilon^2)\ge9.92274$，$K_\times\le53.681$，$K_a\le65.52$。

*证明。* 令 $g(T)=\lVert\Pi_1u\rVert^2/\lVert\Pi_2u\rVert^2=1/B-1$，则 $g(\mathsf S)=R'$，$g(\mathsf S_0)=R_0'$。*一阶项。* 在 $\mathsf S_0$ 处，$\dot g=(2/B)\langle(\Pi_1-g\Pi_2)u,\dot u\rangle$，$B=\beta^2$，$(\Pi_1-R_0'\Pi_2)u_0=\alpha\hat a-(\alpha^2/\beta)\hat b=(\alpha/\beta)w_0$。$w_0$ 是 $\mathsf S_0$ 的本征向量（本征值 $\ell_w$），所以 $\langle w_0,G\mathcal Pu_0\rangle=\langle w_0,\mathcal Pu_0\rangle/(\ell_0-\ell_w)$，一阶项是 $(2\alpha/\beta^3)\langle w_0,\mathcal Pu_0\rangle/(\ell_0-\ell_w)$。由引理 1：$\langle w_0,E_1u_0\rangle=\alpha\beta\langle\hat a,E_1\hat a\rangle=\alpha\beta s_1/\gamma_1$；$\langle w_0,E_2u_0\rangle=-\alpha\beta\langle\hat b,E_2\hat b\rangle=\alpha\beta s_2/\gamma_2$；$\langle w_0,M_\perp u_0\rangle=0$（$M_\perp$ 在 $\mathfrak P$ 上的块为零）；$\langle w_0,(\operatorname{diag}M_\perp)u_0\rangle=\alpha\beta\bigl(\langle\hat a,(\operatorname{diag}M_\perp)\hat a\rangle-\langle\hat b,(\operatorname{diag}M_\perp)\hat b\rangle\bigr)=\alpha\beta(t_1/\gamma_1-t_2/\gamma_2)$（交叉项由引理 1 第 1 条为零，对角项用第 1、5 条）。合起来一阶项是 $\mathfrak g_1+\mathfrak g_2$。*$\mathfrak g_1$ 的下界。* $\gamma_1=R/(R+1)$，$\gamma_2=1/(R+1)$，$R_0'\ge R\ge4$，所以 $R_0'/\gamma_1\ge R+1\ge5$，$R_0'/\gamma_2\ge R(R+1)\ge5$；$0<\ell_0-\ell_w\le\ell_0\le1+2\varepsilon^2$；$\varphi_\alpha\ge\varphi_{\min}$。所以 $\mathfrak g_1\ge2\cdot5\varphi_{\min}\varepsilon s/(1+2\varepsilon^2)$，而 $10\cdot0.993515/1.00125\ge9.92274$。*$\mathfrak g_2$ 的上界。* $\lvert t_1/\gamma_1-t_2/\gamma_2\rvert=\lvert\langle E_1/\gamma_1-E_2/\gamma_2,M_\perp\rangle_{\mathrm F}\rvert\le\sqrt{s_1/\gamma_1^2+s_2/\gamma_2^2}\;m\le\tfrac{83}{16}\sqrt s\,m$；$\ell_0-\ell_w\ge c-\varepsilon_+$；$R_0'=(1-B(\mathsf S_0))/B(\mathsf S_0)\le(1-B_{\min})/B_{\min}\le4.90888$。所以 $K_\times=2\cdot4.90888\cdot\tfrac{83}{16}/0.94875\le53.681$。*余项。* 沿线段 $\mathsf S_0+\tau\mathcal P$（事实 4 (i)），$\mathfrak r=\int_0^1(1-\tau)\ddot g\,d\tau$，所以 $\mathfrak r\ge\tfrac12\inf\ddot g$。$\ddot g=2\dot B^2/B^3-\ddot B/B^2$，代入事实 6 (f) 的证明里 $\ddot B$ 的式子与事实 6 (c) 的 $P_u\ddot u$：

$$
\ddot g=\frac{2\dot B^2}{B^3}-\frac{2\lVert\Pi_2\dot u\rVert^2}{B^2}+\frac{2\lVert\dot u\rVert^2}{B}-\frac{4\bigl\langle GP_u\Pi_2u,(X_\perp-\dot\ell)\dot u\bigr\rangle}{B^2}\ \ge\ -\frac{2\bigl[(1-B)\nu^2+2\nu K_2\sqrt{B(1-B)}\bigr]\xi^2}{B^2} .
$$

这里第一项非负；$\lVert\Pi_2\dot u\rVert\le\lVert\dot u\rVert\le\nu\xi$，所以第二、三项之和不小于 $-2\lVert\dot u\rVert^2(1-B)/B^2$；$\lVert GP_u\Pi_2u\rVert\le\nu\sqrt{B(1-B)}$。在 $[B_{\min},B_{\max}]$ 上取 $1-B\le1-B_{\min}$、$\sqrt{B(1-B)}\le0.417923$、$B^2\ge B_{\min}^2$，得 $\ddot g\ge-2K_a\xi^2$，$K_a=(0.830763\cdot1.110959+2.281742\cdot0.417923)/0.028641\le65.52$。∎

**引理 4（$M'$ 不被 $\mathcal V(v')$ 吸收的部分；手工推导）。** 记 $m'$ 为 $M'$ 相对 $v'$ 的 $m$。则 $m'\le K_b\,\varepsilon\,\xi_{\mathrm F}$，$K_b\le2.29089$。

*证明。* 对 $T\in\mathfrak K$ 记 $\hat a'=\hat{\mathbf p}_1$、$\hat b'=\hat{\mathbf p}_2$，$\Pi_1''=\Pi_1-\hat a'\hat a'^{\!\top}$，$\Pi_2''=\Pi_2-\hat b'\hat b'^{\!\top}$，$w'w'^{\!\top}=\hat a'\hat a'^{\!\top}+\hat b'\hat b'^{\!\top}-uu^{\!\top}$。由事实 1 (i)，$m'$ 是 $M'$ 到 $\mathcal V(v')$ 的距离，所以对 $\mathcal V(v')$ 里任一元素 $Y_0$，$m'\le\lVert M'-Y_0\rVert_{\mathrm F}$。取 $Y_0=a_0'\Pi_1''(\mathsf S)+d_0'\Pi_2''(\mathsf S)+\mu_0'\,w'w'^{\!\top}(\mathsf S)$，系数是引理 2 第 3 条的 $a_0'=(\sigma_1/\ell_0)^2$、$d_0'=(d/\ell_0)^2$、$\mu_0'=(\ell_w/\ell_0)^2$；同一组系数在 $\mathsf S_0$ 处给出的组合恰是 $M'(\mathsf S_0)$。所以 $m'\le\lVert M'(\mathsf S)-M'(\mathsf S_0)\rVert_{\mathrm F}+a_0'\lVert\Delta\Pi_1''\rVert_{\mathrm F}+d_0'\lVert\Delta\Pi_2''\rVert_{\mathrm F}+\mu_0'\lVert\Delta(w'w'^{\!\top})\rVert_{\mathrm F}$，$\Delta$ 表示从 $\mathsf S_0$ 到 $\mathsf S$ 的变化。沿线段积分事实 6 (e)，第一项不超过 $K_{M\mathrm F}\varepsilon\xi_{\mathrm F}$；由事实 6 (g)，$\lVert\Delta(\hat a'\hat a'^{\!\top})\rVert_{\mathrm F}\le\sqrt2\nu\xi/n_a$，$\lVert\Delta(\hat b'\hat b'^{\!\top})\rVert_{\mathrm F}\le\sqrt2\nu\xi/n_b$，$\lVert\Delta(uu^{\!\top})\rVert_{\mathrm F}\le\sqrt2\nu\xi$。系数：由引理 2 第 5 条与 $\ell_0\ge c$，$a_0'\le(0.25281/0.975)^2\varepsilon^2\le0.067233\,\varepsilon^2$，$\mu_0'\le(0.25102/0.975)^2\varepsilon^2\le0.066285\,\varepsilon^2$，$d_0'\le(2\varepsilon^2)^2/c^2\le4.2078\,\varepsilon^4$。这三项合起来不超过 $1.41422\cdot1.05402\bigl(0.067233\varepsilon^2/0.88004+4.2078\varepsilon^4/0.411385+0.066285\varepsilon^2(1/0.88004+1/0.411385+1)\bigr)\xi$，用 $\varepsilon\le\tfrac1{40}$ 不超过 $0.014368\,\varepsilon\xi$。所以 $K_b=2.27652+0.014368\le2.29089$。最后 $\xi\le\xi_{\mathrm F}$。∎

**引理 5（$\mathcal J$ 的变化；手工推导）。**

$$
\mathcal J(M')\ \ge\ \mathcal J\bigl(M'(\mathsf S_0)\bigr)-\varepsilon^2\bigl(K_{c1}s+K_{c3}\sqrt s\,m\bigr)-K_{c2}\,\xi^2,\qquad K_{c1}\le6.87580,\quad K_{c3}\le6.93145,\quad K_{c2}\le7.7828 .
$$

*证明。* 令 $f(T)=\mathcal J(M'(T))$，相对 $u(T)$ 计算。$f(\mathsf S_0)=\mathcal J(M'(\mathsf S_0))$（引理 2 第 3 条），沿线段 $\mathsf S_0+\tau\mathcal P$ 有 $f(\mathsf S)=f(\mathsf S_0)+Df(\mathsf S_0)[\mathcal P]+\int_0^1(1-\tau)\ddot f\,d\tau$。

*对称性。* 对每个按份分开的正交变换 $h$，$hTh^{\!\top}$ 的最大本征向量是 $\pm hu$，$\Pi_\alpha$ 与 $h$ 交换，所以 $M'(hTh^{\!\top})=hM'(T)h^{\!\top}$，$\hat a'\mapsto\pm h\hat a'$，$\hat b'\mapsto\pm h\hat b'$，$f(hTh^{\!\top})=f(T)$。$h\in H$ 时 $h\mathsf S_0h^{\!\top}=\mathsf S_0$（引理 1 第 7 条），于是 $f(\mathsf S_0+\tau hYh^{\!\top})=f(\mathsf S_0+\tau Y)$，一阶导数 $Df(\mathsf S_0)[hYh^{\!\top}]=Df(\mathsf S_0)[Y]$；对哈尔测度平均，得 $Df(\mathsf S_0)[\mathcal P]=Df(\mathsf S_0)[\mathcal P_H]$。

*一阶项。* $T_\tau=\mathsf S_0+\tau\mathcal P_H$ 仍是 $H$ 不变的。由事实 3，它在 $\operatorname{ran}\Pi_1'$ 上是 $\sigma_1-\tfrac13\tau\varepsilon\mathfrak a_1$ 乘恒等，在 $\operatorname{ran}\Pi_2'$ 上是 $d+\tfrac13\tau\varepsilon\mathfrak a_2$ 乘恒等，在 $\mathfrak P$ 上是 $N+\tau\operatorname{diag}(\varepsilon\mathfrak a_1,-\varepsilon\mathfrak a_2)$，非对角元不变。$\tau=0$ 时最大本征值属于 $\mathfrak P$ 上的块并与其余本征值隔开，所以 $\lvert\tau\rvert$ 小时引理 2 第 2、3 条的论证逐字适用：$f(T_\tau)=3(p^2-\ell_w^2)/\ell^2$，$p=\sigma_1-\tfrac13\tau\varepsilon\mathfrak a_1$，$\ell,\ell_w$ 是 $\mathfrak P$ 上的块的两个本征值。在 $\tau=0$ 处，块的导数是 $\dot N=\operatorname{diag}(\varepsilon\mathfrak a_1,-\varepsilon\mathfrak a_2)$，所以 $\dot\ell=\langle u_0,\dot Nu_0\rangle=\varepsilon(\alpha^2\mathfrak a_1-\beta^2\mathfrak a_2)$，$\dot\ell_w=\langle w_0,\dot Nw_0\rangle=\varepsilon(\beta^2\mathfrak a_1-\alpha^2\mathfrak a_2)$，$\dot p=-\tfrac13\varepsilon\mathfrak a_1$。求导得 $Df(\mathsf S_0)[\mathcal P_H]=\mathfrak c_1\mathfrak a_1+\mathfrak c_2\mathfrak a_2$，

$$
\mathfrak c_1=-\frac{6\varepsilon}{\ell_0^2}\Bigl(\frac{\sigma_1}3+\ell_w\beta^2\Bigr)-\frac{6\varepsilon(\sigma_1^2-\ell_w^2)\alpha^2}{\ell_0^3},\qquad \mathfrak c_2=\frac{6\varepsilon}{\ell_0^2}\,\ell_w\alpha^2+\frac{6\varepsilon(\sigma_1^2-\ell_w^2)\beta^2}{\ell_0^3} .
$$

用引理 2 第 5 条、$\lvert\sigma_1^2-\ell_w^2\rvert\le\max(\bar\sigma_1,\bar\ell_w)^2$、$\ell_0\ge c$、$\beta^2=B(\mathsf S_0)\in[B_{\min},B_{\max}]$、$\alpha^2\le1-B_{\min}$：$\lvert\mathfrak c_1\rvert/\varepsilon^2\le(6/0.950625)(0.25281/3+0.25102\cdot0.225516)+6\cdot\tfrac1{40}\cdot0.25281^2\cdot0.830763/0.926859\le0.89778$，$\lvert\mathfrak c_2\rvert/\varepsilon^2\le(6/0.950625)\cdot0.25102\cdot0.830763+6\cdot\tfrac1{40}\cdot0.25281^2\cdot0.225516/0.926859\le1.318551$。记 $K_{d1}=\tfrac54\cdot0.89778\le1.12223$，$K_{d2}=\tfrac{83}{16}\cdot1.318551\le6.83999$。由事实 3 与柯西不等式 $K_{d1}\sqrt{s_1}+K_{d2}\sqrt{s_2}\le\sqrt{K_{d1}^2+K_{d2}^2}\sqrt s$：

$$
\bigl\lvert Df(\mathsf S_0)[\mathcal P_H]\bigr\rvert\le\varepsilon^2\bigl(K_{d1}(\bar\varphi s_1+\sqrt{s_1}\,m)+K_{d2}(\bar\varphi s_2+\sqrt{s_2}\,m)\bigr)\le\varepsilon^2\bigl(K_{c1}s+K_{c3}\sqrt s\,m\bigr),
$$

$K_{c1}=\bar\varphi\max(K_{d1},K_{d2})\le1.005235\cdot6.83999\le6.87580$，$K_{c3}=\sqrt{K_{d1}^2+K_{d2}^2}\le6.93145$。

*二阶项的表示式。* 记 $\mathbf p_1=\Pi_1u$（事实 6 (g)），$\Gamma=\langle\mathbf p_1,M'\mathbf p_1\rangle$，$\psi(B)=3/B+4/(1-B)=(3+B)/(B(1-B))$。则 $f=\operatorname{Tr}(\Pi_1M')-\psi(B)\,\Gamma$。理由：$\mathcal J(M')=\operatorname{Tr}(\Pi_1''M')-3\langle w',M'w'\rangle=\operatorname{Tr}(\Pi_1M')-\langle\hat a',M'\hat a'\rangle-3\langle w',M'w'\rangle$；$\hat a'=\mathbf p_1/\sqrt{1-B}$，所以 $\langle\hat a',M'\hat a'\rangle=\Gamma/(1-B)$；$w'=\sqrt{B/(1-B)}\,\mathbf p_1-\sqrt{(1-B)/B}\,\Pi_2u$，而 $M'u=0$ 给出 $M'\Pi_2u=-M'\mathbf p_1$，所以 $M'w'=M'\mathbf p_1/\sqrt{B(1-B)}$，$\langle w',M'w'\rangle=\Gamma/(B(1-B))$；$1/(1-B)+3/(B(1-B))=\psi(B)$。记 $\mathbf p_\perp=P_u\mathbf p_1=\mathbf p_1-(1-B)u$，$\lVert\mathbf p_\perp\rVert^2=B(1-B)$，$\hat{\mathbf p}_\perp=\mathbf p_\perp/\lVert\mathbf p_\perp\rVert$；$M'\mathbf p_1=M'\mathbf p_\perp$，$\Gamma\in[0,B(1-B)\lVert M'\rVert]$。由 $M'u=0$ 求导得 $\dot M'u=-M'\dot u$，$\ddot M'u=-2\dot M'\dot u-M'\ddot u$，所以

$$
\langle\mathbf p_1,\ddot M'\mathbf p_1\rangle=2(1-B)^2\langle\dot u,M'\dot u\rangle-2(1-B)\bigl\langle2\dot M'\dot u+M'\ddot u,\mathbf p_\perp\bigr\rangle+B(1-B)\langle\hat{\mathbf p}_\perp,\ddot M'\hat{\mathbf p}_\perp\rangle .
$$

*二阶项的单边界。* 对 $f=\operatorname{Tr}(\Pi_1M')-\psi(B)\Gamma$ 求两次导数，并把 $\psi\langle\mathbf p_1,\ddot M'\mathbf p_1\rangle$ 按上式拆开，$-\ddot f$ 是下面七项之和：(1) $-\operatorname{Tr}(\Pi_1\ddot M')$；(2) $\psi B(1-B)\langle\hat{\mathbf p}_\perp,\ddot M'\hat{\mathbf p}_\perp\rangle$；(3) $2\psi(1-B)^2\langle\dot u,M'\dot u\rangle$；(4) $-2\psi(1-B)\langle2\dot M'\dot u+M'\ddot u,\mathbf p_\perp\rangle$；(5) $\psi\bigl(2\langle\ddot{\mathbf p}_1,M'\mathbf p_1\rangle+2\langle\dot{\mathbf p}_1,M'\dot{\mathbf p}_1\rangle+4\langle\dot{\mathbf p}_1,\dot M'\mathbf p_1\rangle\bigr)$；(6) $2\psi'\dot B\dot\Gamma$；(7) $(\psi''\dot B^2+\psi'\ddot B)\Gamma$。在 $[B_{\min},B_{\max}]$ 上 $\psi'=-3/B^2+4/(1-B)^2$ 递增且 $\psi'(B_{\max})<0$，所以 $\lvert\psi'\rvert\le3/B_{\min}^2\le104.745$；$0<\psi''=6/B^3+8/(1-B)^3\le1255.09$；$\psi\le3/B_{\min}+4/(1-B_{\max})\le22.8914$。用事实 5、6 逐项给出上界（写的是 $\xi^2$ 的系数；含 $B$ 的因子各取保守的端点；$\lVert M'\rVert\le0.00072486$，$K_M\varepsilon\le0.056757$）：

- 第 (1)、(2) 项。$\operatorname{Tr}(\Pi_1\ddot M')=2\operatorname{Tr}(\Pi_1\dot Z^2)/\ell^2+\operatorname{Tr}(\Pi_1\mathcal R)\ge-K_6\xi^2$（$\Pi_1,\dot Z^2\ge0$）；$\psi B(1-B)\langle\hat{\mathbf p}_\perp,\ddot M'\hat{\mathbf p}_\perp\rangle=(3+B)\bigl(2\lVert\dot Z\hat{\mathbf p}_\perp\rVert^2/\ell^2+\langle\hat{\mathbf p}_\perp,\mathcal R\hat{\mathbf p}_\perp\rangle\bigr)\le(3+B_{\max})(2K_1/c^2+K_5)\xi^2$，这里用事实 6 (b) 对 $\mathbf z=\hat{\mathbf p}_\perp$ 的界。合计 $0.66892+3.225516(2\cdot1.000766/0.950625+0.59678)\le9.38514$。
- 第 (3) 项。$\psi(1-B)^2=(3+B)(1-B)/B\le15.8337$，所以它不超过 $2\cdot15.8337\lVert M'\rVert\nu^2\le0.025502$。
- 第 (4) 项。$\psi(1-B)\lVert\mathbf p_\perp\rVert=(3+B)\sqrt{(1-B)/B}\le7.14652$，所以它不超过 $2\cdot7.14652\,(2K_M\varepsilon\nu+\lVert M'\rVert K_3)\le1.73640$。
- 第 (5) 项。$\dot{\mathbf p}_1=\Pi_1\dot u$，$\ddot{\mathbf p}_1=\Pi_1\ddot u$，$M'\mathbf p_1=M'\mathbf p_\perp$，$\dot M'\mathbf p_1=-(1-B)M'\dot u+\dot M'\mathbf p_\perp$，所以它不超过 $2K_3\lVert M'\rVert\psi\sqrt{B(1-B)}+2\lVert M'\rVert\nu^2\psi+4\nu^2\lVert M'\rVert\psi(1-B)+4\nu K_M\varepsilon\,\psi\sqrt{B(1-B)}$；$\psi\sqrt{B(1-B)}=(3+B)/\sqrt{B(1-B)}\le3.225516/\sqrt{0.140595}\le8.60236$，$\psi(1-B)=(3+B)/B\le19.0593$；合计 $\le2.18839$。
- 第 (6) 项。$\dot\Gamma=2\langle\dot{\mathbf p}_1,M'\mathbf p_\perp\rangle-2(1-B)\langle M'\dot u,\mathbf p_\perp\rangle+\langle\mathbf p_\perp,\dot M'\mathbf p_\perp\rangle$，所以它不超过 $2\cdot104.745\cdot2\sqrt{B(1-B)}\,\nu\bigl(2\nu\lVert M'\rVert\sqrt{B(1-B)}+2(1-B)\lVert M'\rVert\nu\sqrt{B(1-B)}+B(1-B)K_M\varepsilon\bigr)\le2.04535$。
- 第 (7) 项。由事实 6 (f)，$\lvert\ddot B\rvert/\xi^2\le2\cdot1.110959+2.281742\cdot2\cdot0.417923+2\cdot0.225516\cdot1.110959\le4.63019$；又 $\Gamma\le B(1-B)\lVert M'\rVert$，所以它不超过 $\bigl(1255.09\cdot4B(1-B)\nu^2+104.745\cdot4.63019\bigr)B(1-B)\lVert M'\rVert\le0.18474$。

七项相加，$-\ddot f\le(9.38514+0.025502+1.73640+2.18839+2.04535+0.18474)\xi^2\le15.5656\,\xi^2$，所以 $\int_0^1(1-\tau)\ddot f\,d\tau\ge-\tfrac12\cdot15.5656\,\xi^2\ge-7.7828\,\xi^2$。∎

## 主引理

**主引理（手工推导；常数用精确有理数算出）。** 取 $\kappa=\tfrac{1077}{1000}$，$C'=\tfrac{69}{25}$。设 $0<\varepsilon\le\tfrac1{40}$，$\rho$（$\Lambda=1$）在 $\mathcal C_\varepsilon(\kappa,C')$ 里，且 $q\le q_{\max}=\tfrac3{16}$。则对每一组按份分开的八格，一拍之后的 $\rho'$ 仍在 $\mathcal C_\varepsilon(\kappa,C')$ 里，并且

$$
q'\ \ge\ q\bigl(1+\tfrac1{20}\varepsilon\bigr)+6\,\varepsilon s .
$$

*证明。* 只依赖事实 2、事实 5、推论 1、引理 3 至 5 与 J.5.16 引理 14 (a)。记 $K_s=K_{c1}+\tfrac15+\tfrac65K_{c2}\bar\varphi^2$，$K_m=6K_{c2}+\tfrac54K_{c3}^2\varepsilon^2$。下面七个条件对整个范围 $0<\varepsilon\le\tfrac1{40}$ 成立（括号里是代入页面上的数的结果）：

$$
\begin{aligned}
&\text{(E1)}\ \ K_\delta\le1\ \ (\le0.35839);\qquad \text{(E2)}\ \ c_0-\tfrac12-\tfrac85K_a\bar\varphi^2\varepsilon\ge6\ \ (\ge6.7744);\\
&\text{(E3)}\ \ \tfrac25(1-K_\delta)-\bigl(\tfrac12K_\times^2\varepsilon+\tfrac83K_a\bigr)\varepsilon^2/\kappa\ge\tfrac1{20}\ \ (\ge0.256644-0.12230);\\
&\text{(E4)}\ \ \tfrac{21}{20}\kappa K_b^2\bar\varphi^2\le6\ \ (\le5.9976);\qquad \text{(E5)}\ \ 21K_b^2\varepsilon^2\le1\ \ (\le0.0689);\\
&\text{(E6)}\ \ K_s\le6C'=16.56\ \ (\le16.5134);\qquad \text{(E7)}\ \ K_{\mathcal J}\varepsilon+K_m\varepsilon^2/(\kappa C')\le1\ \ (K_m\le46.735,\ \text{左边}\le0.0231).
\end{aligned}
$$

代入的数：(E2) $9.92274-0.5-1.6\cdot65.52\cdot1.010498/40$；(E3) $0.4(1-0.35839)$ 与 $(53.681^2/80+\tfrac83\cdot65.52)/(1600\cdot1.077)$；(E4) $1.05\cdot1.077\cdot2.29089^2\cdot1.010498$；(E5) $21\cdot2.29089^2/1600$；(E6) $6.87580+0.2+1.2\cdot7.7828\cdot1.010498$；(E7) $K_m\le6\cdot7.7828+1.25\cdot6.93145^2/1600$，$0.53001/40+46.735/(1600\cdot1.077\cdot2.76)$。

*第 1 步：$q'$。* $q'-q=(R_0'-R)+(R'-R_0')$。由推论 1 (i)（用 (E1) 与类的条件 $\mathcal J(M)\ge-C'\varepsilon q$），$R_0'-R\ge\tfrac25\varepsilon q(1-K_\delta)$，特别地 $R_0'\ge R>4$，引理 3 适用。由引理 3，$R'-R_0'\ge c_0\varepsilon s-K_\times\varepsilon\sqrt s\,m-K_a\xi^2$。算术—几何平均给出 $K_\times\sqrt s\,m\le\tfrac12s+\tfrac12K_\times^2m^2$ 与 $\xi^2\le\xi_{\mathrm F}^2\le\tfrac85\bar\varphi^2\varepsilon^2s+\tfrac83m^2$；类给出 $m^2\le\varepsilon^3q/\kappa$。所以

$$
q'-q\ \ge\ \varepsilon s\bigl(c_0-\tfrac12-\tfrac85K_a\bar\varphi^2\varepsilon\bigr)+\varepsilon q\Bigl(\tfrac25(1-K_\delta)-\bigl(\tfrac12K_\times^2\varepsilon+\tfrac83K_a\bigr)\frac{\varepsilon^2}\kappa\Bigr)\ \ge\ 6\varepsilon s+\tfrac1{20}\varepsilon q ,
$$

第二个不等号用 (E2)、(E3)。这就是 $q'\ge q(1+\tfrac1{20}\varepsilon)+6\varepsilon s$，特别地 $q'>0$；又由事实 5，$\gamma_2'=B(\mathsf S)\ge B_{\min}>0$。

*第 2 步：$\lVert M'\rVert$。* J.5.16 引理 14 (a)：$\varepsilon\le\tfrac1{10}$ 时 $\lambda_2\le2\varepsilon^2$ 一拍之后保持，所以 $\lVert M'\rVert=\lambda_2(\rho')\le2\varepsilon^2$。

*第 3 步：$m'$。* 由引理 4 与 $\xi_{\mathrm F}^2\le\tfrac{21}{20}\bar\varphi^2\varepsilon^2s+21m^2$，$m'^2\le K_b^2\varepsilon^2\xi_{\mathrm F}^2\le\tfrac{21}{20}K_b^2\bar\varphi^2\varepsilon^4s+21K_b^2\varepsilon^2m^2$。由 (E4)，第一项不超过 $(6/\kappa)\varepsilon^4s$；由类与 (E5)，第二项不超过 $21K_b^2\varepsilon^2\cdot\varepsilon^3q/\kappa\le\varepsilon^3q/\kappa$。所以 $m'^2\le(\varepsilon^3/\kappa)(q+6\varepsilon s)\le\varepsilon^3q'/\kappa$，最后一步用第 1 步。

*第 4 步：$\mathcal J(M')$。* 由引理 5，并用 $K_{c3}\sqrt s\,m\le\tfrac15s+\tfrac54K_{c3}^2m^2$ 与 $\xi^2\le\tfrac65\bar\varphi^2\varepsilon^2s+6m^2$，

$$
\mathcal J(M')\ \ge\ \mathcal J\bigl(M'(\mathsf S_0)\bigr)-K_s\,\varepsilon^2s-K_m\,m^2 .
$$

由推论 1 (ii)，$\mathcal J(M'(\mathsf S_0))\ge-K_{\mathcal J}C'\varepsilon^2q$。再用 (E6) 与 $m^2\le\varepsilon^3q/\kappa$：$\mathcal J(M')\ge-C'\varepsilon q\bigl(K_{\mathcal J}\varepsilon+K_m\varepsilon^2/(\kappa C')\bigr)-6C'\varepsilon^2s\ge-C'\varepsilon q-6C'\varepsilon^2s$，后一步用 (E7)。由第 1 步 $q+6\varepsilon s\le q'$，所以 $\mathcal J(M')\ge-C'\varepsilon q'$。

四步合起来，$\rho'\in\mathcal C_\varepsilon(\kappa,C')$。∎

## 定理的证明

**定理 P⁺ 的证明。** 设 $0<\varepsilon\le\tfrac1{40}$，纯初态的 $\gamma_2<\tfrac15$。固定一列按份分开的八格（门序列是其中的特例：门只产生“两叶 × 当拍行的顶点标架”，J.5「随动坐标里的一拍」），设第一份不胜出。

1. *$\lambda_2$ 的上界。* $\hat\varepsilon=\varepsilon/c\le\tfrac1{39}\le0.182$，由 J.5.16 引理 14 (b)，每一拍 $\lambda_2\le\bar\lambda=\hat\varepsilon^2(1+4\hat\varepsilon)$；由引理 14 (a)，每一拍 $\lVert M_n\rVert=\lambda_2\le2\varepsilon^2$。
2. *$q_n$ 的上界。* J.5.16 定理 P 证明的第 1、2 步只用到 $\varepsilon\le\tfrac1{10}$ 与每一拍 $\lambda_2\le\bar\lambda$：第 1 步用 J.5.13 第 8 节的定理 U（对任意的态与任意一列按份分开的八格成立）与同节的下界 $U_c(1-\varepsilon)\ge\tfrac15-\tfrac2{25}\varepsilon-\tfrac1{20}\varepsilon^2$（$0<\varepsilon\le\tfrac1{10}$），得到每一拍 $U_n\ge U_c(c)$；第 2 步用 $U_n=\gamma_{2,n}+\operatorname{Tr}(\Pi_2M_n)\le\gamma_{2,n}+4\bar\lambda$。所以每一拍 $\zeta_n\le\zeta_{\max}=\tfrac2{25}\varepsilon+\tfrac1{20}\varepsilon^2+4\bar\lambda$。$\zeta_{\max}$ 随 $\varepsilon$ 递增，在 $\varepsilon=\tfrac1{40}$ 处 $\zeta_{\max}=\tfrac1{500}+\tfrac1{32000}+\tfrac{172}{59319}\le0.0049309$。于是 $\gamma_{2,n}\ge\tfrac15-0.0049309>0$；特别地 $n=0$ 时 $\gamma_2>0$，$\gamma_2=0$ 的纯初态已经与“第一份不胜出”矛盾。并且 $q_n=5\zeta_n/\gamma_{2,n}\le5\cdot0.0049309/(0.2-0.0049309)\le0.12639<q_{\max}$。
3. *归纳。* $\rho_0$ 纯且 $0<\gamma_2<\tfrac15$，所以 $\rho_0\in\mathcal C_\varepsilon(\kappa,C')$。若 $\rho_n\in\mathcal C_\varepsilon(\kappa,C')$，由第 2 步 $q_n\le q_{\max}$，主引理给出 $\rho_{n+1}\in\mathcal C_\varepsilon(\kappa,C')$ 与 $q_{n+1}\ge q_n(1+\tfrac1{20}\varepsilon)$。所以 $q_n\ge q_0(1+\tfrac1{20}\varepsilon)^n\to\infty$，与第 2 步的 $q_n\le0.12639$ 矛盾。

所以第一份胜出。纯态的权重之比就是 $\gamma_1/\gamma_2$，它大于 $4$ 等价于 $\gamma_2<\tfrac15$，所以 $r^{(1)}_{\mathrm{best}}(c)\le4$；连同 J.5.16 第 7 节开头的 $r^{(1)}_{\mathrm{best}}(c)\ge4$，得等号。∎

**定理 P⁺′ 的证明。** 从所设的那一拍起做同样的论证，各拍以 $\Lambda$ 归一。类的条件含 $\lambda_2\le2\varepsilon^2$，由 J.5.16 引理 14 (a) 逐拍保持，所以取 $\bar\lambda=2\varepsilon^2$（与 J.5.16 定理 P 证明第 5 步对定理 P′ 的取法相同）。第 2 步变成 $\zeta_{\max}=\tfrac2{25}\varepsilon+\tfrac1{20}\varepsilon^2+8\varepsilon^2$，关于 $\varepsilon$ 递增，在 $\varepsilon=\tfrac1{40}$ 处等于 $0.00703125$，所以 $\zeta_{\max}\le0.00703125$， $\gamma_{2,n}>0$，$q_n\le5\cdot0.00703125/(0.2-0.00703125)\le0.18219<q_{\max}=0.1875$；主引理逐拍适用，$q_n\to\infty$，矛盾。∎

## 常数表

下表的数都按第 3 节的约定由 $\varepsilon\le\tfrac1{40}$、$c\ge\tfrac{39}{40}$ 代入得到，对整个范围 $0<\varepsilon\le\tfrac1{40}$ 成立；上界向上舍入，下界（$\varphi_{\min},n_a,n_b,B_{\min},c_0$）向下舍入；正文每一步都用表中写出的数代入，再舍入。

| 量 | 页面上的值 | 出处 |
| --- | --- | --- |
| $\varphi_{\min}$，$\bar\varphi$，$\bar\varphi^2$ | $\ge0.993515$，$\le1.005235$，$\le1.010498$ | 事实 2 |
| $\varepsilon_+$，$\varepsilon_{\mathrm{tr}}$，$c-\varepsilon_+$ | $\le1.05\,\varepsilon$，$\le1.35\,\varepsilon$，$\ge0.94875$ | 第 3 节 |
| $\bar\sigma_1$，$\bar\ell_w$ | $\le0.25281\,\varepsilon$，$\le0.25102\,\varepsilon$ | 引理 2 |
| $K_\delta$，$K_{\mathcal J}$ | $\le0.35839$，$\le0.53001$ | 推论 1 |
| $\nu$，$\varepsilon_+\nu$ | $\le1.05402$，$\le0.027669$ | 事实 5 |
| $\lVert u-v\rVert$ | $\le1.10684\,\varepsilon\le0.027671$ | 事实 5 |
| $n_a$，$n_b$，$B_{\min}$，$B_{\max}$ | $\ge0.88004$，$\ge0.411385$，$\ge0.169237$，$\le0.225516$ | 事实 5 |
| $\lVert M'\rVert$ | $\le1.15977\,\varepsilon^2\le0.00072486$ | 事实 5 |
| $K_1$，$K_2$，$K_3$，$K_4$ | $\le1.000766$，$\le1.082398$，$\le2.53783$，$\le6.61733$ | 事实 6 |
| $K_M$，$K_{M\mathrm F}$，$K_5$，$K_6$ | $\le2.27025$，$\le2.27652$，$\le0.59678$，$\le0.66892$ | 事实 6 |
| $c_0$，$R_0'$，$K_\times$，$K_a$ | $\ge9.92274$，$\le4.90888$，$\le53.681$，$\le65.52$ | 引理 3 |
| $a_0'$，$\mu_0'$，$d_0'$，$K_b$ | $\le0.067233\,\varepsilon^2$，$\le0.066285\,\varepsilon^2$，$\le4.2078\,\varepsilon^4$，$\le2.29089$ | 引理 4 |
| $K_{d1}$，$K_{d2}$，$K_{c1}$，$K_{c3}$ | $\le1.12223$，$\le6.83999$，$\le6.87580$，$\le6.93145$ | 引理 5 |
| $-\ddot f/\xi^2$，$K_{c2}$ | $\le15.5656$，$\le7.7828$ | 引理 5 |
| $K_s$，$6C'$；$K_m$ | $\le16.5134$，$16.56$；$\le46.735$ | 主引理 |
| $\kappa$，$C'$，$q_{\max}$ | $\tfrac{1077}{1000}$，$\tfrac{69}{25}$，$\tfrac3{16}$ | 主引理 |
| $\zeta_{\max}$，$q_n$（定理 P⁺） | $\le0.0049309$，$\le0.12639$ | 定理的证明 |
| $\zeta_{\max}$，$q_n$（定理 P⁺′） | $\le0.00703125$，$\le0.18219$ | 定理的证明 |

最紧的几处：余量最小的是 (E4)（$5.9976$ 对 $6$），其次是 (E6)（$16.5134$ 对 $16.56$），它们由 $\kappa$ 与 $C'$ 的取法决定；$\varepsilon$ 稍大于 $\tfrac1{40}$ 时，在这组参数下最先不成立的也是这两条。调小 $\kappa$、调大 $C'$ 可以放宽它们，代价是 (E3) 里的 $\varepsilon^2/\kappa$ 与 $K_\delta$ 变大，而 (E3) 在 $\varepsilon=\tfrac1{40}$ 处只余 $0.0843$。定理 P⁺′ 的 $q_n\le0.18219$ 与 $q_{\max}=0.1875$ 之间只差 $0.0053$。

## 尚未证明的部分

- 更大的范围。$0<c\le\tfrac1{10}$ 由 [J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) 另行证明，$0<c\le\tfrac38$ 由 [J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) 证明（计算机辅助的证明），对手任取八格时 $\tfrac38<c<\tfrac{39}{40}$ 仍没有证明；第二份只占一格的约化模型里，$0<c\le\tfrac9{20}$ 由 [J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) 证明，$\tfrac{23}{40}\le c\le\tfrac{39}{40}$ 由 [J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) 证明（都是计算机辅助的证明），后者与本页的 $0<1-c\le\tfrac1{40}$ 相接；本页的方法只在 $0<1-c\le\tfrac1{40}$ 上证明了门槛恰为 $\tfrac15$。这个范围由主引理的条件 (E3)、(E4)、(E6) 共同决定，而它们来自第 4、5 节的导数界：$K_a$ 的界只取了 $\ddot g$ 的一项下界，$K_{c2}$ 的主项 $2(3+B_{\max})K_1/c^2$ 之外的修正项与 $K_\delta$ 的损失都还可以缩小。数值上（`NUM`，在真实的一拍上取平局的八格、$\mathcal J$ 在类的边界上的一族态细扫，并在 $\varepsilon=0.06$、$0.08$ 用梯度搜索佐证），这组类参数下主引理的增长结论在 $\varepsilon\approx0.062$ 处才首次不成立，只要求增长为正时在 $\varepsilon\approx0.070$ 处；这只说明证明还有余地，不是这些 $\varepsilon$ 上的结论。$\tfrac1{40}<1-c$ 且 $\tfrac13<c$ 的范围里，$r^{(1)}_{\mathrm{best}}(c)=4$ 仍是 J.5.16 第 9 节的猜想；对每个 $c$ 已证的上界仍是那里列出的几条。
- 混合的初态。定理 P⁺′ 的类比 J.5.16 定理 P′ 的前提多两条（$m^2$ 与 $\mathcal J$ 的不等式）。秩大于 $1$ 的初态什么时候进入这个类，本页没有判据；填充的本征值衰减到 $2\varepsilon^2$ 以下的过程见 J.5.16 第 7 节「定理 P′ 的前提什么时候成立」，那里同样不保证。
