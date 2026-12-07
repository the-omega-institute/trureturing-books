# J.5.20 保留率接近 $1$ 时纯态的门槛恰为 $\tfrac15$ {#sec-klein64-threshold-near-one}

[J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) 第 7 节证明了 $0<\varepsilon=1-c\le\tfrac1{100}$ 时 $4\le r^{(1)}_{\mathrm{best}}(1-\varepsilon)\le4+88\,\varepsilon^2$（定理 P），第 9 节把“纯态的门槛恰为 $\tfrac15$”列为没有证明的猜想。本页在保留率接近 $1$ 的一段上证明这个猜想：$0<1-c\le1.35\times10^{-4}$ 时，$\gamma_2<\tfrac15$ 的纯初态使第一份对每一列按份分开的八格胜出，门序列是其中的特例，所以 $r^{(1)}_{\mathrm{best}}(c)=4$（定理 P⁺，第 1 节）。同一个论证还给出一个由四条不等式定义的态的类：它在每一拍下保持，某一拍落进这个类的态（不必是纯态）同样使第一份胜出（定理 P⁺′）。证明的核心是一条主引理（第 6 节）：在这个类里，最大本征向量上两份之比减去 $4$ 的量每拍至少乘上 $1+\tfrac15\varepsilon$；而 J.5.16 定理 P 证明的第 1、2 步说明，第一份不胜出时这个量一直不超过 $2.8\times10^{-4}$，两者矛盾。范围 $1.35\times10^{-4}$ 来自粗的导数界，不是这个方法的极限（第 9 节）。

证据。定理 P⁺、P⁺′、主引理，以及第 2 至 5 节的事实 1 至 6、引理 1 至 5 与推论 1，是手工推导；全部常数用精确有理数算出（开方取有理的上下界，舍入方向保守：上界向上、下界向下），正文每一步都用页面上写出的数代入。依赖的已有结论是：J.5.16 第 7 节的引理 14、引理 15 证明的第 1 步（单向量的 Davis–Kahan 不等式）、定理 P 证明的第 1、2 步与第 7 节开头的下界 $r^{(1)}_{\mathrm{best}}(c)\ge4$，以及 J.5.13 第 8 节的定理 U、那里把门序列归为逐拍任取按份分开的八格的一步（门的共轭不改变 $\Lambda$ 与两份的迹）与 $U_c(1-\varepsilon)$ 的显式下界。这条下界在 J.5.13 第 8 节列在计算机辅助的证明里，是精确的多项式证书的一步；它可以手算核对：把 $U=\tfrac15-\tfrac2{25}\varepsilon-\tfrac1{20}\varepsilon^2$ 代入 $\omega_c$，结果是 $\varepsilon^2$ 乘 $\varepsilon$ 的一个七次多项式，它的四个高次项系数为正，其余的部分 $\tfrac9{250}-\tfrac{107}{2500}\varepsilon-\tfrac{39}{4000}\varepsilon^2-\tfrac{617}{125000}\varepsilon^3$ 在 $0\le\varepsilon\le\tfrac1{10}$ 上不小于 $0.0316$。数值检验（`NUM`）：引理 1 与引理 2 的恒等式在随机的态与八格上用五十位精度核对；在类里对主引理的四条结论分别搜索最小余量，$\varepsilon=10^{-4}$ 与 $1.35\times10^{-4}$ 时找到的最小值都为正；从纯态出发的六条轨道（初态的 $q_0$ 在 $10^{-8}$ 与 $10^{-1}$ 之间，每拍的八格取固定的或随机的按份分开的一组）共一百五十拍，取 $\varepsilon=10^{-4}$，每一拍四条结论都成立；另一组独立编写的检验用五十位精度覆盖结构化的情形（$q$ 从 $10^{-12}$ 到 $1$；最大本征向量在第一份里取四格等幅、接近等幅、集中在一格与随机的方向，在第二份里取一格、两格、摊开与随机的方向；混合部分取零与贴近类的后两条不等式边界的情形），$\varepsilon=1.35\times10^{-4},\ 10^{-4},\ 10^{-5},\ 10^{-6}$ 时主引理四条结论的余量都为正。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)，含义不变：$c=1-\eta$，$D_\eta$，门与「随动坐标里的一拍」。沿用 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)，含义不变：第 8 节的 $\Lambda,v,\Pi_1,\Pi_2,\gamma_1,\gamma_2,U,\omega_c,U_c(c),\rho_\perp$ 与定理 U；“胜出”指较轻一份的权重趋于零。沿用 J.5.15，含义不变：$\varepsilon=1-c$，第 4 节的 $\ell$ 与一拍 $\rho'$。沿用 J.5.16，含义不变：第 1 节的 $r^{(1)}_{\mathrm{best}}(c)$；第 7 节的按份分开的八格 $\mathbf f_1,\dots,\mathbf f_8$ 与 $\operatorname{diag}$、$\pi_i,\lambda_2,\zeta,\hat\varepsilon,\bar\lambda,\zeta_{\max},v'$，引理 14 与定理 P。本页另引入的记号只在本页有效，与 J.5、J.5.13、J.5.15、J.5.16 的同名字母无关：$\mathsf S,M,M',R,q,\hat a,\hat b,w,\mathfrak P,\Pi_1',\Pi_2',a,d,\mu,M_0,M_\perp,\mathcal J,m,\mathcal V,H,\mathcal A,\mathcal C_\varepsilon(\kappa,C'),\kappa,C',E_1,E_2,s_1,s_2,s,Q_0,\mathfrak B,\mathcal P,\varphi_1,\varphi_2,\bar\varphi,\mathsf S_0,t_1,t_2,x_1,x_2,\sigma_1,\mathbf k,N,\ell_0,\ell_w,u_0,w_0,\alpha,\beta,\theta,\delta,R_0',\varepsilon_+,\mathfrak K,\nu,G,n_a,n_b,B,X,\xi,\xi_{\mathrm F},Z,\mathbf p,\hat{\mathbf p},g,\mathfrak g_1,\mathfrak g_2,\mathfrak r,c_0,K_\times,K_a,K_b,K_{c1},K_{c2},K_s,K_m,\Psi,f,\hat a',\hat b',w',\Pi_1'',\Pi_2'',T,T_0,K,u,\tau,\chi,\hat w,h,Y_0,a_0',d_0',\mu_0',\Delta,n_*$。矩阵之间的 $\le$ 是半正定的序；$\lVert\cdot\rVert$ 是算子范数，$\lVert\cdot\rVert_{\mathrm F}$ 是弗罗贝尼乌斯范数，$\lVert\cdot\rVert_*$ 是迹范数；$8\times8$ 的矩阵有 $\lVert Y\rVert_{\mathrm F}\le\sqrt8\,\lVert Y\rVert$、$\lVert Y\rVert_*\le8\lVert Y\rVert$ 与 $\lvert\operatorname{Tr}(AY)\rvert\le\lVert A\rVert\,\lVert Y\rVert_*$。

## 结论与证明的骨架

一拍沿用 J.5.16 第 7 节的写法：$\Lambda=1$，$0\le\rho\le I$，$\mathsf S=D_\eta(\rho)=c\rho+\varepsilon\operatorname{diag}\rho$，$\ell=\lambda_{\max}(\mathsf S)$，$v'$ 是 $\mathsf S$ 的单位最大本征向量，下一拍的态是 $\rho'=\mathsf S^2/\ell^2$。$\operatorname{diag}$ 取在当拍的八格上：$\operatorname{diag}Y=\sum_i\langle\mathbf f_i,Y\mathbf f_i\rangle\mathbf f_i\mathbf f_i^{\!\top}$，前四格在第一份、后四格在第二份。它保持半正定与迹，并且 $\lVert\operatorname{diag}Y\rVert_{\mathrm F}\le\lVert Y\rVert_{\mathrm F}$。

**定理 P⁺（手工推导；常数用精确有理数算出）。** 设 $0<\varepsilon=1-c\le1.35\times10^{-4}$。纯初态只要 $\gamma_2<\tfrac15$，第一份就对每一列按份分开的八格胜出，特别是对每一条门序列胜出。所以

$$
r^{(1)}_{\mathrm{best}}(c)=4\qquad\bigl(0<1-c\le1.35\times10^{-4}\bigr).
$$

**定理 P⁺′（手工推导；常数用精确有理数算出）。** 设 $0<\varepsilon\le1.35\times10^{-4}$，$\kappa=0.00939$，$C'=308$。若某一拍的态以 $\Lambda$ 归一之后落在第 2 节定义的类 $\mathcal C_\varepsilon(\kappa,C')$ 里，则第一份对此后的每一列按份分开的八格胜出。

类 $\mathcal C_\varepsilon(\kappa,C')$ 由四条不等式定义：最大本征向量上两份之比 $R=\gamma_1/\gamma_2$ 大于 $4$；$\lambda_2\le2\varepsilon^2$；$\rho_\perp$ 中不落在一个由 $v$ 决定的三维对称矩阵子空间里的部分很小；$\rho_\perp$ 在第一份其余三个方向上的平均权重，不比它在平面 $\operatorname{span}(\Pi_1v,\Pi_2v)$ 里与 $v$ 正交的方向上的权重小太多（准确的写法见第 2 节）。纯态只要 $0<\gamma_2<\tfrac15$ 就在类里。定理 P⁺′ 的类与 J.5.16 定理 P′ 的前提相比多了后两条，门槛却从 $\tfrac15-\tfrac{13}2\varepsilon^2$ 提到 $\tfrac15$，范围则从 $\tfrac1{100}$ 缩小到 $1.35\times10^{-4}$。

证明的骨架。记 $q=R-4$，$q>0$ 等价于 $\gamma_2<\tfrac15$。

1. 第一份不胜出时，J.5.16 定理 P 证明的第 1、2 步给出每一拍 $q_n\le2.8\times10^{-4}$（第 7 节）。
2. 主引理（第 6 节）：在类里且 $q\le1$ 时，一拍之后仍在类里，并且 $q'\ge q(1+\tfrac15\varepsilon)+6\varepsilon s$，$s\ge0$ 是第一份四格的不均匀与第二份的摊开程度（第 2 节）。
3. 于是 $q_n\ge q_0(1+\tfrac15\varepsilon)^n\to\infty$，与第 1 条矛盾。

主引理的证明把 $\mathsf S$ 拆成两部分（第 2 节）：$\mathsf S_0$ 对“保持最大本征向量的两个份内方向、在两份里各作正交变换”的群 $H\cong\mathrm O(3)\times\mathrm O(3)$ 不变，它的一拍可以精确求解（第 3 节）；其余的 $\mathcal P$ 是扰动，沿线段 $\mathsf S_0+\tau\mathcal P$ 用显式的导数界控制（第 4、5 节）。$\mathcal P$ 的 $H$ 平均只有 $\varepsilon s$ 的大小，这使扰动对 $\rho_\perp$ 的偏向只有 $\varepsilon^2$ 阶的一阶影响。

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

**事实 2（$\mathcal P$ 的大小；手工推导，只用引理 1）。** 设 $\lVert M\rVert\le2\varepsilon^2$，$0<q\le1$，$\varepsilon\le\tfrac1{100}$。则 $\gamma_1\in(\tfrac45,\tfrac56]$，$\gamma_2\in[\tfrac16,\tfrac15)$；$0.99\le1-12\varepsilon^2\le\varphi_\alpha\le\bar\varphi:=1+10\varepsilon^2\le1.001$；

$$
\lVert\mathcal P\rVert\ \le\ \lVert\mathcal P\rVert_{\mathrm F}\ \le\ \bar\varphi\,\varepsilon\sqrt s+m .
$$

*证明。* $q\in(0,1]$ 即 $R\in(4,5]$，$\gamma_2=1/(1+R)$。$\varphi_1\ge1-2\varepsilon^2/\gamma_1$，$\varphi_2\ge1-2\varepsilon^2/\gamma_2\ge1-12\varepsilon^2$；$\varphi_2\le1+2\varepsilon^2\gamma_1/\gamma_2\le1+10\varepsilon^2$，$\varphi_1\le1+2\varepsilon^2\gamma_2/\gamma_1$ 更小。由引理 1 第 2 条，$\lVert\varphi_1E_1+\varphi_2E_2\rVert_{\mathrm F}^2=\varphi_1^2s_1+\varphi_2^2s_2\le\bar\varphi^2s$；又 $\lVert cM_\perp+\varepsilon\operatorname{diag}M_\perp\rVert_{\mathrm F}\le(c+\varepsilon)m=m$。∎

**事实 3（$\mathcal P$ 的 $H$ 平均；手工推导，只用事实 1、2 与引理 1）。** 在事实 2 的前提下，

$$
\mathcal P_H=\varepsilon\,\frac{\varphi_1s_1+t_1}{\gamma_1}\Bigl(\hat a\hat a^{\!\top}-\tfrac13\Pi_1'\Bigr)-\varepsilon\,\frac{\varphi_2s_2-t_2}{\gamma_2}\Bigl(\hat b\hat b^{\!\top}-\tfrac13\Pi_2'\Bigr),\qquad \lVert\mathcal P_H\rVert\le6\varepsilon\bigl(\bar\varphi s+\sqrt s\,m\bigr).
$$

*证明。* 对 $\mathcal A$ 的五个正交元素求内积。$E_1$：与 $\Pi_1'$ 的内积是 $\operatorname{Tr}E_1-\langle\hat a,E_1\hat a\rangle=-s_1/\gamma_1$，与 $\hat a\hat a^{\!\top}$ 的是 $s_1/\gamma_1$，其余为零；除以各元素的范数平方，得 $(E_1)_H=(s_1/\gamma_1)(\hat a\hat a^{\!\top}-\tfrac13\Pi_1')$。$E_2$ 对称地给出 $-(s_2/\gamma_2)(\hat b\hat b^{\!\top}-\tfrac13\Pi_2')$。$(M_\perp)_H=0$。$\operatorname{diag}M_\perp$ 与 $\Pi_1'$ 的内积是 $\sum_{i\in1}(M_\perp)_{ii}(1-\pi_i/\gamma_1)=\operatorname{Tr}(\Pi_1M_\perp)-t_1/\gamma_1=-t_1/\gamma_1$，与 $\hat a\hat a^{\!\top}$ 的是 $t_1/\gamma_1$，第二份对称，与 $\hat a\hat b^{\!\top}+\hat b\hat a^{\!\top}$ 的内积由引理 1 第 1 条为零。两项落在正交的子空间上，$\lVert\hat a\hat a^{\!\top}-\tfrac13\Pi_1'\rVert=1$，所以 $\lVert\mathcal P_H\rVert$ 是两项系数绝对值的最大者；$1/\gamma_1\le\tfrac54$，$1/\gamma_2\le6$，$\lvert t_\alpha\rvert\le\sqrt s\,m$。∎

## 无扰动的一拍

本节与第 4、5 节都设 $\varepsilon\le\tfrac1{100}$、$\lVert M\rVert\le2\varepsilon^2$、$0<q\le1$，八格任意。记 $\varepsilon_+=\varepsilon+2\varepsilon^2$。下面的数都由 $c\ge0.99$、$\varepsilon_+\le1.02\,\varepsilon\le0.0102$ 与 $\varepsilon\le\tfrac1{100}$ 代入得到，所以对整个范围成立。

**事实 4（一个凸集与它上面的谱；手工推导，只用事实 1、2 与引理 1）。** 记 $\mathfrak K=\{T\ \text{对称}:\ T-c\,vv^{\!\top}\ge0,\ \lVert T-c\,vv^{\!\top}\rVert\le\varepsilon_+\}$，它是凸集。(i) $\mathsf S\in\mathfrak K$，$\mathsf S_0\in\mathfrak K$，所以整条线段 $\mathsf S_0+\tau\mathcal P$（$0\le\tau\le1$）在 $\mathfrak K$ 里。(ii) 对 $T\in\mathfrak K$：最大本征值 $\ell(T)\ge\langle v,Tv\rangle\ge c$，是单根，$\ell(T)\le c+\varepsilon_+=1+2\varepsilon^2$；其余本征值在 $[0,\varepsilon_+]$ 里；谱隙不小于 $c-\varepsilon_+\ge0.9798$。

*证明。* (i) $\mathsf S-c\,vv^{\!\top}=cM+\varepsilon\operatorname{diag}\rho$，两项都半正定，$\lVert cM\rVert\le2\varepsilon^2$，$\operatorname{diag}\rho$ 的对角元 $\langle\mathbf f_i,\rho\mathbf f_i\rangle\le1$。$\mathsf S_0-c\,vv^{\!\top}=cM_0+\varepsilon\mathfrak B$，两项都半正定，$\lVert M_0\rVert\le2\varepsilon^2$，而 $\mathfrak B$ 是两两正交的投影 $\Pi_1,\Pi_2',\hat b\hat b^{\!\top}$ 的组合，$\lVert\mathfrak B\rVert=\max(x_1,x_2,d)\le\tfrac5{24}+2\varepsilon^2\le1$，其中 $x_1,x_2$ 见引理 1 第 6 条。(ii) $T=c\,vv^{\!\top}+K$，$0\le K$，$\lVert K\rVert\le\varepsilon_+$；由外尔不等式，第二大本征值不超过 $0+\varepsilon_+$，最小本征值不小于 $0$。∎

**引理 2（$\mathsf S_0$ 的一拍可以精确求解；手工推导，只用引理 1 与事实 4）。** $x_1,x_2$ 如引理 1 第 6 条，记 $\sigma_1=ca+\varepsilon x_1$，$\mathbf k=(\sqrt{\gamma_1},\sqrt{\gamma_2})$。

1. $\mathsf S_0$ 在 $\operatorname{ran}\Pi_1'$ 上是 $\sigma_1$ 乘恒等，在 $\operatorname{ran}\Pi_2'$ 上是 $d$ 乘恒等，在 $\mathfrak P$ 上（基 $\hat a,\hat b$）是 $N=c(1-\mu)\mathbf k\mathbf k^{\!\top}+c\mu I+\varepsilon\operatorname{diag}(x_1,x_2)$；$N\ge0$，$N_{12}=c(1-\mu)\sqrt{\gamma_1\gamma_2}>0$。
2. $N$ 的大本征值 $\ell_0$ 就是 $\ell(\mathsf S_0)$，$\ell_0\ge c$；小本征值 $\ell_w\in[0,\varepsilon_+]$。对应的单位本征向量是 $u_0=\alpha\hat a+\beta\hat b$（$\alpha,\beta>0$）与 $w_0=\beta\hat a-\alpha\hat b$。记 $\theta=\alpha/\beta$，$R_0'=\theta^2$，则

$$
\theta-\frac1\theta=\sqrt R-\frac1{\sqrt R}+\delta,\qquad \delta=\frac\varepsilon c\cdot\frac{q+(5+q)\,\mathcal J(M)/(1-\mu)}{4\sqrt{4+q}} .
$$

3. $\mathsf S_0$ 一拍之后：$M'(\mathsf S_0)=(\sigma_1/\ell_0)^2\,\Pi_1'+(d/\ell_0)^2\,\Pi_2'+(\ell_w/\ell_0)^2\,w_0w_0^{\!\top}$。它相对 $u_0$ 的 $M_\perp$ 部分为零，并且 $\mathcal J\bigl(M'(\mathsf S_0)\bigr)=3(\sigma_1-\ell_w)(\sigma_1+\ell_w)/\ell_0^2$。
4. $\sigma_1-\ell_w\ge\tfrac13\mathcal J(M)\bigl(c+\tfrac34\varepsilon\gamma_1\bigr)+\varepsilon\gamma_1(1-\mu)\,q/\bigl(4(5+q)\bigr)$。

*证明。* 1：把引理 1 第 6 条的 $\mathsf S_0$ 逐项作用在三块上。$vv^{\!\top}$ 在 $\mathfrak P$ 上是 $\mathbf k\mathbf k^{\!\top}$，$\mu ww^{\!\top}=\mu(I_{\mathfrak P}-\mathbf k\mathbf k^{\!\top})$；$Q_0$、$\tfrac34a\Pi_1$、$\mu(\tfrac14\gamma_2\Pi_1+\gamma_1\hat b\hat b^{\!\top})$ 在 $\mathfrak P$ 上分别是 $\operatorname{diag}(\tfrac14\gamma_1,\gamma_2)$、$\operatorname{diag}(\tfrac34a,0)$、$\operatorname{diag}(\tfrac14\mu\gamma_2,\mu\gamma_1)$。在 $\operatorname{ran}\Pi_1'$ 上得 $ca+\varepsilon(\tfrac14\gamma_1+\tfrac34a+\tfrac14\mu\gamma_2)$；在 $\operatorname{ran}\Pi_2'$ 上得 $cd+\varepsilon d=d$。三项都半正定（$\mu\le2\varepsilon^2<1$）。2：由事实 4 (ii)，$\ell(\mathsf S_0)\ge c$，其余本征值不超过 $\varepsilon_+<c$；$\sigma_1\le\varepsilon_+$、$d\le\varepsilon_+$，所以最大本征值属于 $N$。非对角元为正的 $2\times2$ 对称阵的大本征向量两个分量同号。本征方程 $N_{11}\theta+N_{12}=\ell_0\theta$、$N_{12}\theta+N_{22}=\ell_0$ 消去 $\ell_0$ 得 $\theta-1/\theta=(N_{11}-N_{22})/N_{12}$，而

$$
\frac{N_{11}-N_{22}}{N_{12}}=\frac{\gamma_1-\gamma_2}{\sqrt{\gamma_1\gamma_2}}+\frac{\varepsilon\,(x_1-x_2)}{c(1-\mu)\sqrt{\gamma_1\gamma_2}},\qquad x_1-x_2=\tfrac14(1-5\gamma_2)(1-\mu)+\tfrac34(a-\mu).
$$

第一项是 $\sqrt R-1/\sqrt R$。$x_1-x_2$ 的展开：$\tfrac14\gamma_1-\gamma_2=\tfrac14(1-5\gamma_2)$，$\mu$ 的项是 $\tfrac14\mu(\gamma_2-4\gamma_1)=-\tfrac14\mu(1-5\gamma_2)-\tfrac34\mu$。再代入 $1-5\gamma_2=q/(5+q)$ 与 $\sqrt{\gamma_1\gamma_2}=\sqrt{4+q}/(5+q)$ 即得 $\delta$。3：$\mathsf S_0=\ell_0u_0u_0^{\!\top}+\ell_ww_0w_0^{\!\top}+\sigma_1\Pi_1'+d\,\Pi_2'$，所以 $Z(\mathsf S_0)^2=\ell_w^2w_0w_0^{\!\top}+\sigma_1^2\Pi_1'+d^2\Pi_2'$，除以 $\ell_0^2$。$\alpha,\beta>0$，所以 $u_0$ 的两个份内方向仍是 $\hat a,\hat b$，$\Pi_1',\Pi_2'$ 不变，$u_0$ 对应的 $w$ 是 $w_0$；于是 $M'(\mathsf S_0)\in\mathcal V(u_0)$，三个系数依次是 $a,d,\mu$ 的新值，$\mathcal J=3(\sigma_1^2-\ell_w^2)/\ell_0^2$。4：$\ell_w$ 是 $N$ 的最小本征值，不超过 $\langle\hat w,N\hat w\rangle$，$\hat w=(\sqrt{\gamma_2},-\sqrt{\gamma_1})\perp\mathbf k$，$\langle\hat w,N\hat w\rangle=c\mu+\varepsilon(\gamma_2x_1+\gamma_1x_2)$。所以 $\sigma_1-\ell_w\ge c(a-\mu)+\varepsilon\gamma_1(x_1-x_2)$，再代入 $x_1-x_2$ 的式子。∎

**推论 1（无扰动部分的两条估计；手工推导，只用引理 2）。** 若 $\mathcal J(M)\ge-C'\varepsilon q$ 且 $6.01\,C'\varepsilon\le\tfrac14$，则 (i) $\delta>0$，$R_0'\ge R$，并且 $R_0'-R\ge\tfrac25(\varepsilon/c)\,q\,(1-6.01\,C'\varepsilon)\ge\tfrac3{10}\varepsilon q$；(ii) $\mathcal J\bigl(M'(\mathsf S_0)\bigr)\ge-\tfrac12C'\varepsilon^2q$。

*证明。* (i) $\mu\le2\varepsilon^2\le2\times10^{-4}$，$q\le1$，所以 $(5+q)\lvert\mathcal J\rvert/(1-\mu)\le6C'\varepsilon q/(1-2\times10^{-4})\le6.01\,C'\varepsilon q$，$\delta$ 的分子不小于 $q(1-6.01\,C'\varepsilon)\ge\tfrac34q>0$。$\chi(\theta)=\theta-1/\theta$ 递增，所以 $\theta\ge\sqrt R$；$\chi'(\theta)=1+\theta^{-2}$ 在 $[\sqrt R,\theta]$ 上不超过 $1+1/R$，所以 $\theta-\sqrt R\ge\delta R/(R+1)$，$R_0'-R=(\theta-\sqrt R)(\theta+\sqrt R)\ge2R^{3/2}\delta/(R+1)$。代入 $\delta\ge(\varepsilon/c)\,q\,(1-6.01\,C'\varepsilon)/(4\sqrt R)$（$\sqrt{4+q}=\sqrt R$），得 $R_0'-R\ge(\varepsilon/c)\,q\,(1-6.01\,C'\varepsilon)\cdot R/(2(R+1))$，而 $R/(R+1)\ge\tfrac45$；最后 $\tfrac34\cdot\tfrac45\cdot\tfrac12=\tfrac3{10}$，$1/c\ge1$。(ii) 若 $\sigma_1\ge\ell_w$，由引理 2 第 3 条 $\mathcal J(M'(\mathsf S_0))\ge0$。否则由引理 2 第 4 条，$\mathcal J(M)<0$，且 $\sigma_1-\ell_w\ge\tfrac13\mathcal J(M)(c+\tfrac34\varepsilon\gamma_1)\ge-\tfrac13C'\varepsilon q$（$c+\tfrac34\varepsilon\gamma_1\le c+\varepsilon=1$）。又 $0\le\sigma_1+\ell_w\le4\varepsilon^2+\varepsilon(x_1+\gamma_2x_1+\gamma_1x_2)\le0.458\,\varepsilon$，因为 $x_1\le\tfrac5{24}+2\varepsilon^2$、$x_2\le\tfrac15+2\varepsilon^2$、$\gamma_2\le\tfrac15$、$\gamma_1\le\tfrac56$；$\ell_0^2\ge0.99^2$。所以 $\mathcal J(M'(\mathsf S_0))\ge-3\cdot\tfrac13C'\varepsilon q\cdot0.458\,\varepsilon/0.99^2\ge-0.4674\,C'\varepsilon^2q$。∎

## 扰动的导数界

对 $T\in\mathfrak K$ 记 $u=u(T)$ 为单位最大本征向量（取 $\langle u,v\rangle\ge0$），$\ell(T)$ 为最大本征值，$Z(T)=T-\ell(T)uu^{\!\top}$，$M'(T)=Z(T)^2/\ell(T)^2$，$B(T)=\lVert\Pi_2u\rVert^2$。于是 $u(\mathsf S)=v'$，$M'(\mathsf S)=M'$，$u(\mathsf S_0)=u_0$。记 $\nu=1/(c-\varepsilon_+)$，$G=(\ell(T)-T)^+$ 是 $u^\perp$ 上的约化预解式，$\lVert G\rVert\le\nu$。

**事实 5（$\mathfrak K$ 上的位置；手工推导，只用事实 4 与 J.5.16 第 7 节引理 15 证明的第 1 步）。** 对 $T\in\mathfrak K$：

$$
\nu\le1.0207,\qquad \lVert u-v\rVert\le1.4724\,\varepsilon\le0.014724,\qquad n_a:=\lVert\Pi_1u\rVert\ge0.8797,\qquad n_b:=\lVert\Pi_2u\rVert\ge0.3935,\qquad B\ge0.15484,
$$

并且 $Z\ge0$，$\lVert Z\rVert\le\varepsilon_+$，$M'(T)\ge0$ 的秩至多为 $7$，$\operatorname{Tr}M'(T)\le7\varepsilon_+^2/c^2\le7.431\,\varepsilon^2$。

*证明。* $c-\varepsilon_+\ge0.99-0.0102=0.9798$，$1/0.9798\le1.0207$。J.5.16 引理 15 证明的第 1 步（单向量的 Davis–Kahan 不等式）以 $T$ 代那里的矩阵、$v$ 代那里的向量：$\langle v,Tv\rangle\ge c$，第二大本征值不超过 $\varepsilon_+$，残差 $\lVert(T-\langle v,Tv\rangle)v\rVert\le\lVert(T-c\,vv^{\!\top})v\rVert\le\varepsilon_+$；所以 $\sin\angle(u,v)\le\varepsilon_+/(c-\varepsilon_+)\le1.02\cdot1.0207\,\varepsilon$。$\langle u,v\rangle\ge0$ 时 $\lVert u-v\rVert^2=2(1-\cos\angle(u,v))\le2\sin^2\angle(u,v)$，所以 $\lVert u-v\rVert\le\sqrt2\sin\angle(u,v)\le1.41422\cdot1.02\cdot1.0207\,\varepsilon\le1.4724\,\varepsilon$。$\lVert\Pi_1v\rVert=\sqrt{\gamma_1}>\sqrt{4/5}\ge0.894427$，$\lVert\Pi_2v\rVert=\sqrt{\gamma_2}\ge1/\sqrt6\ge0.408248$，减去 $0.014724$ 得 $n_a\ge0.8797$、$n_b\ge0.3935$，$B\ge0.3935^2\ge0.15484$。$Z$ 的本征值是 $T$ 的其余七个本征值，在 $[0,\varepsilon_+]$ 里；$7\cdot1.02^2/0.99^2\le7.431$。∎

**事实 6（沿线段的导数；手工推导，只用事实 4、5）。** 设 $T(\tau)=T_0+\tau X$ 在 $\mathfrak K$ 里，$\xi=\lVert X\rVert$。最大本征值是单根，所以 $\ell,u$ 是 $\tau$ 的实解析函数；点表示对 $\tau$ 求导。则

$$
\begin{aligned}
&\dot\ell=\langle u,Xu\rangle,\ \ \lvert\dot\ell\rvert\le\xi;\qquad \ddot\ell=2\langle\dot u,Xu\rangle,\ \ \lvert\ddot\ell\rvert\le2\nu\xi^2;\qquad \dot u=GXu,\ \ \lVert\dot u\rVert\le\nu\xi;\\
&\ddot u=2G(X-\dot\ell)\dot u-\lVert\dot u\rVert^2u,\ \ \lVert\ddot u\rVert\le5\nu^2\xi^2;\\
&\lVert\dot Z\rVert\le\bigl(2+1.0002\,\nu\bigr)\xi\le3.021\,\xi;\qquad \lVert\ddot Z\rVert\le\bigl(4\nu+12\cdot1.0002\,\nu^2\bigr)\xi^2\le16.59\,\xi^2;\\
&\lVert\dot M'\rVert\le\Bigl(\frac{2\varepsilon_+\lVert\dot Z\rVert}{c^2}+\frac{2\varepsilon_+^2\xi}{c^3}\Bigr)\le6.310\,\varepsilon\xi;\\
&\lVert\ddot M'\rVert\le\frac{2\lVert\dot Z\rVert^2+2\varepsilon_+\lVert\ddot Z\rVert}{c^2}+\frac{8\varepsilon_+\lVert\dot Z\rVert\,\xi}{c^3}+\varepsilon_+^2\Bigl(\frac6{c^4}+\frac{4\nu}{c^3}\Bigr)\xi^2\le19.23\,\xi^2 .
\end{aligned}
$$

设 $\mathbf p=\Pi_\alpha u$，$\lVert\mathbf p\rVert\ge n_*$，$\hat{\mathbf p}=\mathbf p/\lVert\mathbf p\rVert$。则 $\lVert\dot{\hat{\mathbf p}}\rVert\le\nu\xi/n_*$，$\lVert\ddot{\hat{\mathbf p}}\rVert\le(10\nu^2/n_*+5\nu^2/n_*^2)\xi^2$，$\lVert\tfrac{d}{d\tau}(\hat{\mathbf p}\hat{\mathbf p}^{\!\top})\rVert=\lVert\dot{\hat{\mathbf p}}\rVert$，$\lVert\tfrac{d}{d\tau}(\hat{\mathbf p}\hat{\mathbf p}^{\!\top})\rVert_{\mathrm F}=\sqrt2\,\lVert\dot{\hat{\mathbf p}}\rVert$，$\lVert\tfrac{d^2}{d\tau^2}(\hat{\mathbf p}\hat{\mathbf p}^{\!\top})\rVert\le2\lVert\ddot{\hat{\mathbf p}}\rVert+2\lVert\dot{\hat{\mathbf p}}\rVert^2$。

*证明。* 对 $(T-\ell)u=0$ 求导：$(T-\ell)\dot u=(\dot\ell-X)u$；与 $u$ 作内积得 $\dot\ell=\langle u,Xu\rangle$；$\dot u\perp u$，所以 $\dot u=G(X-\dot\ell)u=GXu$。再求导：$(T-\ell)\ddot u=\ddot\ell u-2(X-\dot\ell)\dot u$；与 $u$ 作内积得 $\ddot\ell=2\langle u,(X-\dot\ell)\dot u\rangle=2\langle\dot u,Xu\rangle$；$\langle u,\ddot u\rangle=-\lVert\dot u\rVert^2$（对 $\lVert u\rVert^2=1$ 求两次导数），$u^\perp$ 的部分是 $2G(X-\dot\ell)\dot u$。范数：$\lVert(X-\dot\ell)\dot u\rVert\le2\xi\lVert\dot u\rVert$，所以 $\lVert\ddot u\rVert\le4\nu^2\xi^2+\nu^2\xi^2$。$\dot Z=X-\dot\ell uu^{\!\top}-\ell(\dot uu^{\!\top}+u\dot u^{\!\top})$，$\dot u\perp u$ 时 $\lVert\dot uu^{\!\top}+u\dot u^{\!\top}\rVert=\lVert\dot u\rVert$，$\ell\le1.0002$。$\ddot Z=-\ddot\ell uu^{\!\top}-2\dot\ell(\dot uu^{\!\top}+u\dot u^{\!\top})-\ell(\ddot uu^{\!\top}+2\dot u\dot u^{\!\top}+u\ddot u^{\!\top})$，范数不超过 $2\nu\xi^2+2\nu\xi^2+\ell(10\nu^2+2\nu^2)\xi^2$。$\dot M'=(\dot ZZ+Z\dot Z)/\ell^2-2\dot\ell Z^2/\ell^3$，$\ddot M'=(2\dot Z^2+Z\ddot Z+\ddot ZZ)/\ell^2-4\dot\ell(\dot ZZ+Z\dot Z)/\ell^3+Z^2(6\dot\ell^2/\ell^4-2\ddot\ell/\ell^3)$，用 $\lVert Z\rVert\le\varepsilon_+$、$\ell\ge c$。代入的数：$2+1.0002\cdot1.0207\le3.021$；$4\cdot1.0207+12\cdot1.0002\cdot1.0207^2\le16.59$；$2\cdot1.02\cdot3.021/0.99^2+2\cdot1.02^2\cdot0.01/0.99^3\le6.310$；$(2\cdot3.021^2+2\cdot0.0102\cdot16.59)/0.99^2+8\cdot0.0102\cdot3.021/0.99^3+0.0102^2(6/0.99^4+4\cdot1.0207/0.99^3)\le19.23$。单位向量：$\dot{\hat{\mathbf p}}=(I-\hat{\mathbf p}\hat{\mathbf p}^{\!\top})\dot{\mathbf p}/\lVert\mathbf p\rVert$；再求导，$\lVert\ddot{\hat{\mathbf p}}\rVert\le\lVert\ddot{\mathbf p}\rVert/n_*+2\lVert\dot{\hat{\mathbf p}}\rVert\lVert\dot{\mathbf p}\rVert/n_*+\lVert\dot{\mathbf p}\rVert^2/n_*^2\le\lVert\ddot{\mathbf p}\rVert/n_*+3\lVert\dot{\mathbf p}\rVert^2/n_*^2\le2\lVert\ddot{\mathbf p}\rVert/n_*+5\lVert\dot{\mathbf p}\rVert^2/n_*^2$，而 $\lVert\dot{\mathbf p}\rVert\le\lVert\dot u\rVert$、$\lVert\ddot{\mathbf p}\rVert\le\lVert\ddot u\rVert$。$\dot{\hat{\mathbf p}}\perp\hat{\mathbf p}$，所以 $\dot{\hat{\mathbf p}}\hat{\mathbf p}^{\!\top}+\hat{\mathbf p}\dot{\hat{\mathbf p}}^{\!\top}$ 的算子范数是 $\lVert\dot{\hat{\mathbf p}}\rVert$、弗罗贝尼乌斯范数是 $\sqrt2\lVert\dot{\hat{\mathbf p}}\rVert$。∎

这些界都只用到 $T$ 这一点的谱数据，所以逐点成立；“整条线段在 $\mathfrak K$ 里”只在下面对导数积分时用到。

## 三条估计

本节记 $\xi=\lVert\mathcal P\rVert$，$\xi_{\mathrm F}=\lVert\mathcal P\rVert_{\mathrm F}$，由事实 2，$\xi\le\xi_{\mathrm F}\le\bar\varphi\varepsilon\sqrt s+m$。三条引理都只依赖第 2 至 4 节与 J.5.16 引理 14 (b)，彼此独立。

**引理 3（最大本征向量上两份之比的增量；手工推导）。** 设 $R_0'\ge4$。则 $R'-R_0'=\mathfrak g_1+\mathfrak g_2+\mathfrak r$，其中

$$
\mathfrak g_1=\frac{2R_0'\,\varepsilon\,(\varphi_1s_1/\gamma_1+\varphi_2s_2/\gamma_2)}{\ell_0-\ell_w}\ \ge\ c_0\,\varepsilon s,\qquad \mathfrak g_2=\frac{2R_0'\,\varepsilon\,(t_1/\gamma_1-t_2/\gamma_2)}{\ell_0-\ell_w},\qquad \lvert\mathfrak g_2\rvert\le K_\times\varepsilon\sqrt s\,m,\qquad \lvert\mathfrak r\rvert\le K_a\xi^2,
$$

$c_0=9.58$，$K_\times=66.86$，$K_a=302.8$。

*证明。* 令 $g(T)=\lVert\Pi_1u\rVert^2/\lVert\Pi_2u\rVert^2=1/B-1$，则 $g(\mathsf S)=R'$，$g(\mathsf S_0)=R_0'$。*一阶项。* 在 $\mathsf S_0$ 处，$\dot g=(2/B)\langle(\Pi_1-g\Pi_2)u,\dot u\rangle$，$B=\beta^2$，$(\Pi_1-R_0'\Pi_2)u_0=\alpha\hat a-(\alpha^2/\beta)\hat b=(\alpha/\beta)w_0$。$w_0$ 是 $\mathsf S_0$ 的本征向量（本征值 $\ell_w$），所以 $\langle w_0,G\mathcal Pu_0\rangle=\langle w_0,\mathcal Pu_0\rangle/(\ell_0-\ell_w)$，一阶项是 $(2\alpha/\beta^3)\langle w_0,\mathcal Pu_0\rangle/(\ell_0-\ell_w)$。由引理 1：$\langle w_0,E_1u_0\rangle=\alpha\beta\langle\hat a,E_1\hat a\rangle=\alpha\beta s_1/\gamma_1$；$\langle w_0,E_2u_0\rangle=-\alpha\beta\langle\hat b,E_2\hat b\rangle=\alpha\beta s_2/\gamma_2$；$\langle w_0,M_\perp u_0\rangle=0$（$M_\perp$ 在 $\mathfrak P$ 上的块为零）；$\langle w_0,(\operatorname{diag}M_\perp)u_0\rangle=\alpha\beta\bigl(\langle\hat a,(\operatorname{diag}M_\perp)\hat a\rangle-\langle\hat b,(\operatorname{diag}M_\perp)\hat b\rangle\bigr)=\alpha\beta(t_1/\gamma_1-t_2/\gamma_2)$（交叉项由引理 1 第 1 条为零，对角项用第 1、5 条）。合起来一阶项是 $\mathfrak g_1+\mathfrak g_2$。*$\mathfrak g_1$ 的下界。* $R_0'\ge4$；$0<\ell_0-\ell_w\le\ell_0\le1+2\varepsilon^2$；$\varphi_\alpha\ge1-12\varepsilon^2$；$1/\gamma_1\ge\tfrac65$，$1/\gamma_2\ge5\ge\tfrac65$。所以 $\mathfrak g_1\ge8\cdot\tfrac65(1-12\varepsilon^2)\varepsilon s/(1+2\varepsilon^2)$，在 $\varepsilon\le\tfrac1{100}$ 上不小于 $9.58\,\varepsilon s$。*$\mathfrak g_2$ 的上界。* $\lvert t_1/\gamma_1-t_2/\gamma_2\rvert=\lvert\langle E_1/\gamma_1-E_2/\gamma_2,M_\perp\rangle_{\mathrm F}\rvert\le\sqrt{s_1/\gamma_1^2+s_2/\gamma_2^2}\;m\le6\sqrt s\,m$；$\ell_0-\ell_w\ge c-\varepsilon_+\ge0.9798$；$R_0'=(1-B(\mathsf S_0))/B(\mathsf S_0)\le(1-0.15484)/0.15484\le5.459$。所以 $\lvert\mathfrak g_2\rvert\le2\cdot5.459\cdot6\,\varepsilon\sqrt s\,m/0.9798\le66.86\,\varepsilon\sqrt s\,m$。*余项。* 沿线段 $\mathsf S_0+\tau\mathcal P$（事实 4 (i)），$\mathfrak r=\int_0^1(1-\tau)\ddot g\,d\tau$，$\lvert\mathfrak r\rvert\le\tfrac12\sup\lvert\ddot g\rvert$。$\ddot g=2\dot B^2/B^3-\ddot B/B^2$，$\dot B=2\langle\Pi_2u,\dot u\rangle$，$\lvert\dot B\rvert\le2\sqrt B\,\nu\xi$；$\ddot B=2\lVert\Pi_2\dot u\rVert^2+2\langle\Pi_2u,\ddot u\rangle$，$\lvert\ddot B\rvert\le(2\nu^2+10\sqrt B\,\nu^2)\xi^2$。所以 $\lvert\ddot g\rvert\le(10+10\sqrt B)\nu^2\xi^2/B^2$，右边对 $B$ 递减；在 $B\ge0.15484$（$\sqrt{0.15484}\le0.3935$）上它不超过 $(10+10\cdot0.3935)\cdot1.0207^2\,\xi^2/0.15484^2\le605.6\,\xi^2$。∎

**引理 4（$M'$ 不被 $\mathcal V(v')$ 吸收的部分；手工推导）。** 记 $m'$ 为 $M'$ 相对 $v'$ 的 $m$。则 $m'\le K_b\,\varepsilon\,\xi_{\mathrm F}$，$K_b=17.852$。

*证明。* 对 $T\in\mathfrak K$ 记 $\hat a'=\Pi_1u/n_a$、$\hat b'=\Pi_2u/n_b$，$\Pi_1''=\Pi_1-\hat a'\hat a'^{\!\top}$，$\Pi_2''=\Pi_2-\hat b'\hat b'^{\!\top}$，$w'w'^{\!\top}=\hat a'\hat a'^{\!\top}+\hat b'\hat b'^{\!\top}-uu^{\!\top}$。由事实 1 (i)，$m'$ 是 $M'$ 到 $\mathcal V(v')$ 的距离，所以对 $\mathcal V(v')$ 里任一元素 $Y_0$，$m'\le\lVert M'-Y_0\rVert_{\mathrm F}$。取 $Y_0=a_0'\Pi_1''(\mathsf S)+d_0'\Pi_2''(\mathsf S)+\mu_0'\,w'w'^{\!\top}(\mathsf S)$，系数是引理 2 第 3 条的 $a_0'=(\sigma_1/\ell_0)^2$、$d_0'=(d/\ell_0)^2$、$\mu_0'=(\ell_w/\ell_0)^2$；同一组系数在 $\mathsf S_0$ 处给出的组合恰是 $M'(\mathsf S_0)$。所以 $m'\le\lVert M'(\mathsf S)-M'(\mathsf S_0)\rVert_{\mathrm F}+a_0'\lVert\Delta\Pi_1''\rVert_{\mathrm F}+d_0'\lVert\Delta\Pi_2''\rVert_{\mathrm F}+\mu_0'\lVert\Delta(w'w'^{\!\top})\rVert_{\mathrm F}$，$\Delta$ 表示从 $\mathsf S_0$ 到 $\mathsf S$ 的变化。由事实 6，第一项不超过 $\sqrt8\cdot6.310\,\varepsilon\xi$，$\lVert\Delta(\hat a'\hat a'^{\!\top})\rVert_{\mathrm F}\le\sqrt2\nu\xi/n_a$，$\lVert\Delta(\hat b'\hat b'^{\!\top})\rVert_{\mathrm F}\le\sqrt2\nu\xi/n_b$，$\lVert\Delta(uu^{\!\top})\rVert_{\mathrm F}\le\sqrt2\nu\xi$。系数：$\sigma_1\le2\varepsilon^2+\varepsilon(\tfrac5{24}+2\varepsilon^2)\le0.2286\,\varepsilon$，$\ell_w\le c\mu+\varepsilon(\gamma_2x_1+\gamma_1x_2)\le2\varepsilon^2+\varepsilon\bigl(\tfrac15(\tfrac5{24}+2\varepsilon^2)+\tfrac56(\tfrac15+2\varepsilon^2)\bigr)\le0.2286\,\varepsilon$，$\ell_0\ge0.99$，所以 $a_0',\mu_0'\le(0.2286/0.99)^2\varepsilon^2\le0.0534\,\varepsilon^2$，$d_0'\le(2\varepsilon^2/0.99)^2\le4.1\,\varepsilon^4$。这三项合起来不超过 $\sqrt2\cdot1.0207\bigl(0.0534\varepsilon^2/0.8797+4.1\varepsilon^4/0.3935+0.0534\varepsilon^2(1/0.8797+1/0.3935+1)\bigr)\xi\le0.0045\,\varepsilon\xi$。$\sqrt8\le2.82843$，$2.82843\cdot6.310+0.0045\le17.852$。最后 $\xi\le\xi_{\mathrm F}$。∎

**引理 5（$\mathcal J$ 的变化；手工推导）。**

$$
\Bigl\lvert\mathcal J(M')-\mathcal J\bigl(M'(\mathsf S_0)\bigr)\Bigr\rvert\ \le\ K_{c1}\,\varepsilon^2\bigl(\bar\varphi s+\sqrt s\,m\bigr)+K_{c2}\,\xi^2,\qquad K_{c1}=914.22,\quad K_{c2}=237.25 .
$$

*证明。* 令 $f(T)=\mathcal J(M'(T))$，相对 $u(T)$ 计算。$\mathcal J=\operatorname{Tr}(\Pi_1''M')-3\langle w',M'w'\rangle=\operatorname{Tr}\bigl((\Pi_1-4\hat a'\hat a'^{\!\top}-3\hat b'\hat b'^{\!\top}+3uu^{\!\top})M'\bigr)$，而 $M'u=0$，所以 $f=\operatorname{Tr}(\Psi M')$，$\Psi=\Pi_1-4\hat a'\hat a'^{\!\top}-3\hat b'\hat b'^{\!\top}$，$\lVert\Psi\rVert=3$（本征值是 $-3,-3,1,0$）。*对称性。* 对每个按份分开的正交变换 $h$，$hTh^{\!\top}$ 的最大本征向量是 $\pm hu$，$\Pi_\alpha$ 与 $h$ 交换，所以 $M'(hTh^{\!\top})=hM'(T)h^{\!\top}$，$\hat a'\mapsto\pm h\hat a'$，$f(hTh^{\!\top})=f(T)$。$h\in H$ 时 $h\mathsf S_0h^{\!\top}=\mathsf S_0$（引理 1 第 7 条），于是 $f(\mathsf S_0+\tau hYh^{\!\top})=f(\mathsf S_0+\tau Y)$，一阶导数 $Df(\mathsf S_0)[hYh^{\!\top}]=Df(\mathsf S_0)[Y]$；对哈尔测度平均，得 $Df(\mathsf S_0)[\mathcal P]=Df(\mathsf S_0)[\mathcal P_H]$。*一阶项。* 对 $T\in\mathfrak K$ 与方向 $X$：$\lvert Df(T)[X]\rvert\le\lVert\dot\Psi\rVert\operatorname{Tr}M'+\lVert\Psi\rVert\,\lVert\dot M'\rVert_*\le\lVert\dot\Psi\rVert\operatorname{Tr}M'+3\cdot8\lVert\dot M'\rVert$，其中由事实 6，$\lVert\dot\Psi\rVert\le(4\nu/n_a+3\nu/n_b)\xi\le12.43\,\xi$。所以 $\lvert Df(T)[X]\rvert\le(12.43\cdot7.431\,\varepsilon^2+24\cdot6.310\,\varepsilon)\xi\le152.37\,\varepsilon\xi$。用事实 3：$\lvert Df(\mathsf S_0)[\mathcal P_H]\rvert\le152.37\,\varepsilon\cdot6\varepsilon(\bar\varphi s+\sqrt s\,m)$，$6\cdot152.37=914.22$。*二阶项。* $\ddot f=\operatorname{Tr}(\ddot\Psi M')+2\operatorname{Tr}(\dot\Psi\dot M')+\operatorname{Tr}(\Psi\ddot M')$，$\lvert\ddot f\rvert\le\lVert\ddot\Psi\rVert\operatorname{Tr}M'+2\lVert\dot\Psi\rVert\cdot8\lVert\dot M'\rVert+3\cdot8\lVert\ddot M'\rVert$。由事实 6，$\lVert\ddot\Psi\rVert\le4\bigl(2\lVert\ddot{\hat a}'\rVert+2\lVert\dot{\hat a}'\rVert^2\bigr)+3\bigl(2\lVert\ddot{\hat b}'\rVert+2\lVert\dot{\hat b}'\rVert^2\bigr)$，以 $n_*=n_a$ 与 $n_*=n_b$ 代入 $\lVert\dot{\hat{\mathbf p}}\rVert\le\nu\xi/n_*$、$\lVert\ddot{\hat{\mathbf p}}\rVert\le(10\nu^2/n_*+5\nu^2/n_*^2)\xi^2$，得 $\lVert\ddot\Psi\rVert\le560.5\,\xi^2$。所以 $\lvert\ddot f\rvert\le(560.5\cdot7.431\times10^{-4}+2\cdot12.43\cdot8\cdot6.310\times10^{-2}+24\cdot19.23)\xi^2\le474.49\,\xi^2$，泰勒余项不超过 $\tfrac12\cdot474.49\,\xi^2\le237.25\,\xi^2$。最后 $f(\mathsf S_0)=\mathcal J(M'(\mathsf S_0))$（引理 2 第 3 条）。∎

## 主引理

**主引理（手工推导；常数用精确有理数算出）。** 取 $\kappa=0.00939$，$C'=308$。设 $0<\varepsilon\le1.35\times10^{-4}$，$\rho$（$\Lambda=1$）在 $\mathcal C_\varepsilon(\kappa,C')$ 里，且 $q\le1$。则对每一组按份分开的八格，一拍之后的 $\rho'$ 仍在 $\mathcal C_\varepsilon(\kappa,C')$ 里，并且

$$
q'\ \ge\ q\bigl(1+\tfrac15\varepsilon\bigr)+6\,\varepsilon s .
$$

*证明。* 只依赖事实 2、事实 5、推论 1、引理 3 至 5 与 J.5.16 引理 14 (a)。$1.35\times10^{-4}\le\tfrac1{100}$，第 3 至 5 节适用。记 $K_s=K_{c1}\bar\varphi+\tfrac12K_{c1}+2K_{c2}\bar\varphi^2$，$K_m=2K_{c2}+\tfrac12K_{c1}\cdot10^{-4}$。用 $\bar\varphi\le1.001$、$\bar\varphi^2\le1.002001$ 与第 5 节的常数：$K_s\le914.22\cdot1.001+457.11+474.5\cdot1.002001\le1847.7$，$K_s/6\le307.95\le C'$；$K_m\le474.55$；$3/(K_b^2\bar\varphi^2)\ge3/(17.852^2\cdot1.002001)\ge0.009394\ge\kappa$。下面五个条件的左边都随 $\varepsilon$ 递增，在 $\varepsilon=1.35\times10^{-4}$ 处都成立：

$$
\begin{aligned}
&\text{(E1)}\ \ 6.01\,C'\varepsilon\le\tfrac14\ \ (\text{左边}\le0.24990);\qquad \text{(E2)}\ \ 2K_a\bar\varphi^2\varepsilon\le c_0-8\ \ (0.0820\le1.58);\\
&\text{(E3)}\ \ \bigl(\tfrac18K_\times^2\varepsilon+2K_a\bigr)\varepsilon^2/\kappa\le\tfrac1{10}\ \ (\text{左边}\le0.00118);\qquad \text{(E4)}\ \ 2K_b^2\varepsilon^2\le1;\qquad \text{(E5)}\ \ \tfrac12\varepsilon+K_m\varepsilon^2/(\kappa C')\le1 .
\end{aligned}
$$

(E1) 的精确门槛是 $\varepsilon\le1/(4\cdot6.01\cdot308)=1.3505\ldots\times10^{-4}$，范围 $1.35\times10^{-4}$ 由它决定；其余四条有很大余量。

*第 1 步：$q'$。* $q'-q=(R_0'-R)+(R'-R_0')$。由推论 1 (i)（用 (E1) 与类的条件 $\mathcal J(M)\ge-C'\varepsilon q$），$R_0'-R\ge\tfrac3{10}\varepsilon q$，特别地 $R_0'\ge R>4$。由引理 3，$R'-R_0'\ge c_0\varepsilon s-K_\times\varepsilon\sqrt s\,m-K_a\xi^2$。算术—几何平均给出 $K_\times\sqrt s\,m\le2s+\tfrac18K_\times^2m^2$；又 $\xi^2\le\xi_{\mathrm F}^2\le2\bar\varphi^2\varepsilon^2s+2m^2$，类给出 $m^2\le\varepsilon^3q/\kappa$。所以

$$
q'-q\ \ge\ \tfrac3{10}\varepsilon q+\bigl(c_0-2-2K_a\bar\varphi^2\varepsilon\bigr)\varepsilon s-\bigl(\tfrac18K_\times^2\varepsilon+2K_a\bigr)\varepsilon^3q/\kappa\ \ge\ \tfrac3{10}\varepsilon q+6\varepsilon s-\tfrac1{10}\varepsilon q ,
$$

第二个不等号用 (E2)、(E3)。这就是 $q'\ge q(1+\tfrac15\varepsilon)+6\varepsilon s$，特别地 $q'>0$；又由事实 5，$\gamma_2'=B(\mathsf S)\ge0.15484>0$。

*第 2 步：$\lVert M'\rVert$。* J.5.16 引理 14 (a)：$\varepsilon\le\tfrac1{10}$ 时 $\lambda_2\le2\varepsilon^2$ 一拍之后保持，所以 $\lVert M'\rVert=\lambda_2(\rho')\le2\varepsilon^2$。

*第 3 步：$m'$。* 由引理 4，$m'^2\le K_b^2\varepsilon^2\xi_{\mathrm F}^2\le2K_b^2\bar\varphi^2\varepsilon^4s+2K_b^2\varepsilon^2m^2$。由 $\kappa\le3/(K_b^2\bar\varphi^2)$，第一项不超过 $(6/\kappa)\varepsilon^4s$；由类与 (E4)，第二项不超过 $2K_b^2\varepsilon^2\cdot\varepsilon^3q/\kappa\le\varepsilon^3q/\kappa$。所以 $m'^2\le(\varepsilon^3/\kappa)(q+6\varepsilon s)\le\varepsilon^3q'/\kappa$，最后一步用第 1 步。

*第 4 步：$\mathcal J(M')$。* 由引理 5，并用 $K_{c1}\varepsilon^2\sqrt s\,m\le\tfrac12K_{c1}\varepsilon^2(s+m^2)$ 与 $\xi^2\le2\bar\varphi^2\varepsilon^2s+2m^2$，

$$
\mathcal J(M')\ \ge\ \mathcal J\bigl(M'(\mathsf S_0)\bigr)-K_s\,\varepsilon^2s-K_m\,m^2 .
$$

由推论 1 (ii)，$\mathcal J(M'(\mathsf S_0))\ge-\tfrac12C'\varepsilon^2q$。再用 $K_s\le6C'$ 与 $m^2\le\varepsilon^3q/\kappa$：$\mathcal J(M')\ge-\tfrac12C'\varepsilon^2q-6C'\varepsilon^2s-K_m\varepsilon^3q/\kappa\ge-C'\varepsilon q-6C'\varepsilon^2s$，后一步用 (E5)。由第 1 步 $q+6\varepsilon s\le q'$，所以 $\mathcal J(M')\ge-C'\varepsilon q'$。

四步合起来，$\rho'\in\mathcal C_\varepsilon(\kappa,C')$。∎

## 定理的证明

**定理 P⁺ 的证明。** 设 $0<\varepsilon\le1.35\times10^{-4}$，纯初态的 $\gamma_2<\tfrac15$。固定一列按份分开的八格（门序列是其中的特例：门只产生“两叶 × 当拍行的顶点标架”，J.5「随动坐标里的一拍」），设第一份不胜出。

1. *$\lambda_2$ 的上界。* $\hat\varepsilon=\varepsilon/c\le0.182$，由 J.5.16 引理 14 (b)，每一拍 $\lambda_2\le\bar\lambda=\hat\varepsilon^2(1+4\hat\varepsilon)$；由引理 14 (a)，每一拍 $\lVert M_n\rVert=\lambda_2\le2\varepsilon^2$。
2. *$q_n$ 的上界。* J.5.16 定理 P 证明的第 1、2 步只用到 $\varepsilon\le\tfrac1{10}$ 与每一拍 $\lambda_2\le\bar\lambda$：第 1 步用 J.5.13 第 8 节的定理 U（对任意的态与任意一列按份分开的八格成立）与同节的下界 $U_c(1-\varepsilon)\ge\tfrac15-\tfrac2{25}\varepsilon-\tfrac1{20}\varepsilon^2$（$0<\varepsilon\le\tfrac1{10}$），得到每一拍 $U_n\ge U_c(c)$；第 2 步用 $U_n=\gamma_{2,n}+\operatorname{Tr}(\Pi_2M_n)\le\gamma_{2,n}+4\bar\lambda$。所以每一拍 $\zeta_n\le\zeta_{\max}=\tfrac2{25}\varepsilon+\tfrac1{20}\varepsilon^2+4\bar\lambda$。在 $\varepsilon=1.35\times10^{-4}$ 处 $\zeta_{\max}\le1.0874\times10^{-5}$，它随 $\varepsilon$ 递增，所以 $\zeta_{\max}\le1.1\times10^{-5}$。于是 $\gamma_{2,n}\ge\tfrac15-1.1\times10^{-5}>0$；特别地 $n=0$ 时 $\gamma_2>0$，$\gamma_2=0$ 的纯初态已经与“第一份不胜出”矛盾。并且 $q_n=5\zeta_n/\gamma_{2,n}\le5\cdot1.1\times10^{-5}/(\tfrac15-1.1\times10^{-5})\le2.8\times10^{-4}\le1$。
3. *归纳。* $\rho_0$ 纯且 $0<\gamma_2<\tfrac15$，所以 $\rho_0\in\mathcal C_\varepsilon(\kappa,C')$。若 $\rho_n\in\mathcal C_\varepsilon(\kappa,C')$，由第 2 步 $q_n\le1$，主引理给出 $\rho_{n+1}\in\mathcal C_\varepsilon(\kappa,C')$ 与 $q_{n+1}\ge q_n(1+\tfrac15\varepsilon)$。所以 $q_n\ge q_0(1+\tfrac15\varepsilon)^n\to\infty$，与第 2 步的 $q_n\le2.8\times10^{-4}$ 矛盾。

所以第一份胜出。纯态的权重之比就是 $\gamma_1/\gamma_2$，它大于 $4$ 等价于 $\gamma_2<\tfrac15$，所以 $r^{(1)}_{\mathrm{best}}(c)\le4$；连同 J.5.16 第 7 节开头的 $r^{(1)}_{\mathrm{best}}(c)\ge4$，得等号。∎

**定理 P⁺′ 的证明。** 从所设的那一拍起做同样的论证，各拍以 $\Lambda$ 归一。类的条件含 $\lambda_2\le2\varepsilon^2$，由 J.5.16 引理 14 (a) 逐拍保持，所以取 $\bar\lambda=2\varepsilon^2$（与 J.5.16 定理 P 证明第 5 步对定理 P′ 的取法相同）。第 2 步变成 $\zeta_{\max}=\tfrac2{25}\varepsilon+\tfrac1{20}\varepsilon^2+8\varepsilon^2$，在 $\varepsilon=1.35\times10^{-4}$ 处不超过 $1.0947\times10^{-5}\le1.1\times10^{-5}$，所以仍有 $\gamma_{2,n}>0$ 与 $q_n\le2.8\times10^{-4}$；主引理逐拍适用，$q_n\to\infty$，矛盾。∎

## 常数表

下表的数都按第 3 节的约定由 $c\ge0.99$、$\varepsilon_+\le1.02\,\varepsilon$、$\varepsilon\le\tfrac1{100}$ 代入得到；上界向上舍入，下界（$n_a,n_b,B,c_0$）向下舍入；正文每一步都用表中写出的数代入，再舍入。

| 量 | 页面上的值 | 出处 |
| --- | --- | --- |
| $\bar\varphi$，$\bar\varphi^2$ | $1.001$，$1.002001$ | 事实 2 |
| $c-\varepsilon_+$，$\nu$ | $\ge0.9798$，$\le1.0207$ | 事实 4、5 |
| $\lVert u-v\rVert/\varepsilon$ | $\le1.4724$ | 事实 5 |
| $n_a$，$n_b$，$B$ | $\ge0.8797$，$\ge0.3935$，$\ge0.15484$ | 事实 5 |
| $\operatorname{Tr}M'/\varepsilon^2$ | $\le7.431$ | 事实 5 |
| $\lVert\dot Z\rVert/\xi$，$\lVert\ddot Z\rVert/\xi^2$ | $\le3.021$，$\le16.59$ | 事实 6 |
| $\lVert\dot M'\rVert/(\varepsilon\xi)$，$\lVert\ddot M'\rVert/\xi^2$ | $\le6.310$，$\le19.23$ | 事实 6 |
| $c_0$ | $9.58$ | 引理 3 |
| $R_0'$，$K_\times$ | $\le5.459$，$66.86$ | 引理 3 |
| $\lvert\ddot g\rvert/\xi^2$，$K_a$ | $\le605.6$，$302.8$ | 引理 3 |
| $a_0',\mu_0'$；$d_0'$ | $\le0.0534\,\varepsilon^2$；$\le4.1\,\varepsilon^4$ | 引理 4 |
| $K_b$ | $17.852$ | 引理 4 |
| $\lVert\dot\Psi\rVert/\xi$，$\lVert\ddot\Psi\rVert/\xi^2$ | $\le12.43$，$\le560.5$ | 引理 5 |
| $\lvert Df\rvert/(\varepsilon\xi)$，$K_{c1}$ | $\le152.37$，$914.22$ | 引理 5 |
| $\lvert\ddot f\rvert/\xi^2$，$K_{c2}$ | $\le474.49$，$237.25$ | 引理 5 |
| $K_s$，$K_s/6$，$C'$ | $\le1847.7$，$\le307.95$，$308$ | 主引理 |
| $K_m$ | $\le474.55$ | 主引理 |
| $3/(K_b^2\bar\varphi^2)$，$\kappa$ | $\ge0.009394$，$0.00939$ | 主引理 |
| $\zeta_{\max}$，$q_n$ | $\le1.1\times10^{-5}$，$\le2.8\times10^{-4}$ | 定理的证明 |
| 范围 | $1.35\times10^{-4}$（(E1) 的精确门槛 $1.3505\ldots\times10^{-4}$） | 主引理 |

最紧的一处是 $C'$：$K_s/6\le307.95$，而 $C'=308$。

## 尚未证明的部分

- 更大的范围。门槛恰为 $\tfrac15$ 只在 $0<1-c\le1.35\times10^{-4}$ 上证明了。这个范围由 (E1) 决定，也就是由 $C'$ 决定，而 $C'$ 来自第 4、5 节的导数界；这些界是粗的。推论 1 (i) 的 $\tfrac3{10}$ 与主引理第 1 步留下的 $\tfrac15\varepsilon q$ 是证明里最紧的两处，要放大范围或缩小 $C'$ 应从这里着手。$1.35\times10^{-4}<1-c$ 且 $\tfrac13<c$ 的范围里，$r^{(1)}_{\mathrm{best}}(c)=4$ 仍是 J.5.16 第 9 节的猜想；对每个 $c$ 已证的上界仍是那里列出的几条。
- 混合的初态。定理 P⁺′ 的类比 J.5.16 定理 P′ 的前提多两条（$m^2$ 与 $\mathcal J$ 的不等式）。秩大于 $1$ 的初态什么时候进入这个类，本页没有判据；填充的本征值衰减到 $2\varepsilon^2$ 以下的过程见 J.5.16 第 7 节「定理 P′ 的前提什么时候成立」，那里同样不保证。
