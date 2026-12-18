# J.5.23 第二份只占一格时保留率到 $\tfrac7{20}$ 的纯态门槛 {#sec-klein64-threshold-one-cell}

[J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) 第 9 节的猜想是：纯态的 $\gamma_2<\tfrac15$ 时第一份胜出。对手每一拍任取按份分开的八格时，它在 $0<c\le\tfrac{38}{125}$（[J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) 证明了 $0<c\le\tfrac1{10}$，[J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) 以计算机辅助的证明延伸到 $0<c\le\tfrac{38}{125}$）与 $0<1-c\le\tfrac1{40}$（[J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one) 定理 P⁺）上已经证明，$\tfrac{38}{125}<c<\tfrac{39}{40}$ 上没有证明。本页看一个更窄的对手：纯初态在第二份的分量落在一格 $\mathbf f_5$ 上，并且对手每一拍取的第二份的基都含 $\mathbf f_5$；这时第二份的块一直是 $\mathbf f_5\mathbf f_5^{\!\top}$ 的倍数，对手实际上只选第一份的基。这是对对手的限制，不是完整模型的结论：完整模型里对手也任取第二份的基，第二份的块可以摊开，本页的论证不覆盖它。这个模型是 J.5.22 第 1 节所说的约化情形，所以它在 $0<c\le\tfrac1{10}$ 上的结论已由 J.5.22 给出，在 $0<c\le\tfrac{38}{125}$ 上也由 J.5.24 给出；本页的模型更窄，范围更宽：$0<c\le\tfrac7{20}$ 时，在这个模型里，$0<\gamma_2<\tfrac15$ 的纯初态使第一份对每一列这样的八格胜出（第 1 节的定理）；$\tfrac15\le\gamma_2<1$ 时，对手每一拍取同一组这样的八格就能使第一份不胜出（J.5.16 第 7 节推论 F），所以在这个模型里纯态的门槛恰为 $\tfrac15$（第 1 节的推论）。证明沿用 J.5.22 的势函数论证：反设第一份不胜出，J.5 结论 8 第 3 条把每一拍的权重之比关进窗口 $(4,r_Q(c)]$；势函数 $\mathcal V=L+bQ-kc^2\breve x\tilde y^2$ 在窗口里每拍至少乘上一个常数 $g>1$，又在窗口里有界，两者矛盾。与 J.5.22 不同，坐标以第一份在跨叶方向 $\mathbf e$ 上的分量 $m=\tfrac13\mathbf e^{\!\top}X\mathbf e$ 定出（第 3 节），下一拍的展开因此是精确的恒等式；一拍不等式最后化成一组标量不等式，它们在三组常数、五段保留率上用区间算术加二分细分逐盒验证（第 7 节）。对 J.5.16 末节的猜想而言，本页只在这个更窄的对手下证明了它在 $0<c\le\tfrac7{20}$ 上的类比：门序列在换标架的那一拍给出的第二份的基不含 $\mathbf f_5$，所以门序列一般不是这个模型的特例；完整模型在 $\tfrac{38}{125}<c<\tfrac{39}{40}$ 上仍是猜想（第 9 节）。

证据。定理是计算机辅助的证明。它的结构，即事实 1 至 4、引理 4 至 6 与第 8 节的论证，是手工推导；引理 1、2、3 是恒等式，手工推导，另用符号计算核对（精确计算：$\mathbf e$ 取第一个坐标向量，$\mathbf r$ 取 $\mathbf e$ 的正交补里的一般向量，引理 3 里取沿一个坐标方向的向量，因为那里所有的量在固定 $\mathbf e$ 的转动下不变；$R_\perp$ 取 $\mathbf e$ 的正交补上一般的迹为零的对称阵；残差全为零）。剩下的标量不等式组（第 7 节）在三组常数、覆盖 $0\le c\le\tfrac7{20}$ 的五段上用区间算术加二分细分验证，有两份独立写成的实现：第一份的端点是双精度浮点数，每步向外移一个最小单位，验证了全部五段，同一组式子另用整数定点的区间算术（端点是精确有理数）在 $c\le\tfrac{33}{100}$ 的四段上重验，全部通过；第二份按本页的式子另行写成，在硬件的向上舍入下运行，验证了全部五段与三个区域，全部通过。两份实现的式子在数千个随机点上与另一份独立写成的浮点实现比较，相对差（差除以 $1+\lvert$参照值$\rvert$）不超过 $5\times10^{-14}$。附加条件 (A1)(A2)(A3) 与事实 3 的数值用精确有理数核对（开方取有理上界）。推论是手工推导。依赖的已有结论是：J.5 结论 8 第 3 条的第二个条件（手工推导，本页以它为前提）；J.5.16 第 7 节的引理 20、例 (2)、定理 F 与推论 F；J.5.21 第 2 节的事实 1、2、5。数值检验（`NUM`）：(a) 引理 4 的下界在一般的态上（不要求可达，第一份的基任取）与真实的一拍比较：$c=0.1,0.2,0.3,0.32,0.35$ 上做爬山搜索，$c=0.1,0.2,0.3,0.3001,0.33,0.3301,0.35$ 上各取约 $5600$ 到 $6000$ 个随机的态再加十二次爬山，最坏的点用四十位精度从矩阵重算，下界减真值除以规模的最大值都小于零（爬山搜索里在 $-6.5\times10^{-9}$ 与 $-1.2\times10^{-11}$ 之间）。(b) 引理 6 的直接对抗搜索：在满足 (W1) 至 (W4) 与 $\mathcal V>0$ 的一般的态上，对任意八格最小化 $E$，$c=0.1,0.25,0.3,0.32,0.33,0.35$ 上没有负值，见到的最小的 $\mathcal V'/\mathcal V$ 介于 $1.309$ 与 $1.455$ 之间。(c) 可达的轨道：纯初态，$\mathsf z_0-4$ 从 $10^{-8}$ 到接近 $L_Q(c)$，对手每拍在三十多组候选的基里取使 $\mathcal V'$ 或 $\mathcal V'/\mathcal V$ 最小的一组（一组检验另对基做八十步局部爬山），$c=0.1,0.2,0.3,0.32,0.35$ 各四十条、$c=0.15,0.25,0.33,0.35$ 各二十四条轨道，都没有违例：窗口内 $\mathcal V>0$、$\mathcal V'\ge g\mathcal V$、$L>0$，全部轨道在二十八拍内出窗口；窗口内最小的 $\mathcal V'/\mathcal V$ 在 $c=0.35$ 是 $1.3948$。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)，含义不变：保留率 $c=1-\eta$，对角块 $A,D$ 与跨叶块 $B$，结论 8 第 3 条的 $r_Q(c)$。沿用 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)，含义不变：第 8 节的 $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$；“胜出”指较轻一份的权重趋于零。沿用 [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)，含义不变：$\varepsilon=1-c$。沿用 J.5.16，含义不变：第 7 节的按份分开的八格 $\mathbf f_1,\dots,\mathbf f_8$（前四格在第一份）与 $\operatorname{diag}$，$\rho_n,\mathsf S_n,\mathsf z_n,\mathsf z(\cdot)$（$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$），$\lambda_i(\cdot)$（第 $i$ 大的本征值），引理 20，例 (2)，定理 F，推论 F 与它的 $\mathsf r_1,\mathsf r_2$。沿用 [J.5.21](appendix-j-s05-s21-klein64-two-beat-extremum.md#sec-klein64-two-beat-extremum)，含义不变：第 2 节的 $(\cdot)_0$（第一份上的矩阵去掉迹的部分）、$Q(\cdot),\breve u(\cdot),\breve s(\cdot)$ 与事实 1、2、5。J.5.21 第 6 节的 $\boldsymbol\beta,w,\breve x,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,R,\breve q,\mathbf r,R_\perp$ 在本页按第 3 节的定义取，第二份的块是 $\mathbf f_5\mathbf f_5^{\!\top}$，与那里一致。[J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) 第 2 节的 $L,X,\breve u,\nu,Z,\mathcal G$、第 3 节事实 4 (e) 的 $\mathbf p,p,\varpi$、第 6 节的 $\mathbf e'=\mathbf p/p$ 与第 7 节的 $\mathbf a_0,\Delta_0$ 在本页按第 2、3、8 节的定义取，第二份的块是 $\mathbf f_5\mathbf f_5^{\!\top}$ 时（那里的 $\breve s=0$、$\mathbf u=\mathbf f_5$）与那里一致。本页另引入的记号只在本页有效，与 J.5、J.5.13、J.5.15、J.5.16、J.5.21、J.5.22 的同名字母无关：$L_Q,f_Q,m,\tilde X,\tilde y,\theta_\perp,\zeta,d,\hat\zeta,Z_1,Z_2,[\cdot]_\perp,G_\perp,F_Q,P_m,\mathrm{pr}',y_Z,j_0,j_1,j_2,y_1,y_2,y_+,b,k,g,\ell,\mathcal V,E,E_-,a_{\mathcal G},a_Y,\mathrm{den},C_Q,\mathrm{Cre},\mathcal R,\mathrm{BL}_-,\varphi,\bar c,w_{\max},\hat x,\hat y,\hat m,\varsigma,\psi,\xi,G,\hat{\mathbf r},\mathbf e'_\perp,N,M,\mu_1,\mu_2,\mu_3$，自变量 $r,s,t$（事实 3 与事实 4 里），式子标签 (F1)(F2)(F3)、(W1) 至 (W4)、(A1)(A2)(A3)。$\lVert\cdot\rVert$ 是弗罗贝尼乌斯范数，$\lVert\cdot\rVert_{\mathrm{op}}$ 是算子范数，$\lvert\cdot\rvert$ 是向量的长度，$\langle\cdot,\cdot\rangle$ 是弗罗贝尼乌斯内积；矩阵之间的 $\succeq$ 是半正定的序。

## 模型与结论

一拍沿用 J.5.16 第 7 节的写法：$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$，$\operatorname{diag}$ 取在第 $n$ 拍的八格上。初态是纯态 $\rho_0=vv^{\!\top}$，$\lVert v\rVert=1$，$\mathsf z_0=\gamma_1/\gamma_2$。

**模型（第二份只占一格）。** 设 $\Pi_2v$ 平行于第二份里一个固定的单位向量 $\mathbf f_5$；$\gamma_2>0$ 时取 $\mathbf f_5$ 的符号使 $\Pi_2v=\sqrt{\gamma_2}\,\mathbf f_5$。每一拍的八格按份分开，第二份的四格里含 $\mathbf f_5$，第一份的四格任取。这是对对手的限制。在这个限制下，每个 $\rho_n$ 与 $\mathsf S_n$ 只在第一份与 $\mathbf f_5$ 张成的五维子空间上不为零，第二份的块是 $\mathbf f_5\mathbf f_5^{\!\top}$ 的倍数，跨叶块是 $\boldsymbol\beta\mathbf f_5^{\!\top}$ 的形状：$\rho_0$ 是这样；在含 $\mathbf f_5$ 的八格里，$\operatorname{diag}$ 把 $\mathbf f_5\mathbf f_5^{\!\top}$ 映到自己，把跨叶块变成零，把第一份上的矩阵映到第一份上的矩阵；平方也保持这个子空间。所以第二份其余三格怎样取都不影响轨道，对手实际上只选第一份的基。下文说“这样的八格”，指第二份含 $\mathbf f_5$ 的按份分开的八格。

权重之比、八格的作用与下面所有的量都与整体的正因子无关，所以同 J.5.22，把每个 $\mathsf S_n$ 换成它除以 $\operatorname{Tr}D_{\mathsf S_n}$ 的倍数，仍记作 $\mathsf S_n$。于是 $D_{\mathsf S_n}=\mathbf f_5\mathbf f_5^{\!\top}$，$B_{\mathsf S_n}=\boldsymbol\beta_n\mathbf f_5^{\!\top}$（$\boldsymbol\beta_n$ 在第一份里），$\mathsf z_n=\operatorname{Tr}A_{\mathsf S_n}$；$\mathsf z_n$ 也是 $\rho_n$ 的权重之比，因为 $\operatorname{diag}$ 保持每一份的迹。

**定理（第二份只占一格的模型；计算机辅助的证明）。** 设 $0<c\le\tfrac7{20}$，纯初态 $\rho_0=vv^{\!\top}$ 满足 $0<\gamma_2<\tfrac15$（于是 $\Pi_2v\ne0$），即 $\mathsf z_0>4$，并且 $\Pi_2v$ 平行于 $\mathbf f_5$。则第一份对每一列这样的八格胜出。

**推论（门槛恰为 $\tfrac15$；手工推导）。** 设 $0<c\le\tfrac7{20}$，纯初态 $\rho_0=vv^{\!\top}$ 满足 $\Pi_2v$ 平行于 $\mathbf f_5$。则它使第一份对每一列这样的八格都胜出，当且仅当 $\gamma_2<\tfrac15$。

*证明。* $0<\gamma_2<\tfrac15$ 是定理；$\gamma_2=0$ 时第二份一直为零；$\gamma_2=1$ 时第一份一直为零，第二份胜出。设 $\tfrac15\le\gamma_2<1$。取一组八格：第一份的四格使 $\Pi_1v$ 在其中等幅，第二份的四格含 $\mathbf f_5$；它是这样的八格，$v$ 在第二份只占 $\mathbf f_5$ 一格。每一拍都用它。在 J.5.16 第 7 节推论 F 的记号里，$\mathsf r_1=\tfrac14$，$\mathsf r_2=1$，推论 F 说第一份胜出当且仅当 $\gamma_2<\mathsf r_1/(\mathsf r_1+\mathsf r_2)=\tfrac15$，并且在这种五格等幅的形状上，$\gamma_2>\tfrac15$ 时第二份胜出，$\gamma_2=\tfrac15$ 时两份都不胜出。$\gamma_2=\tfrac15$ 时这组八格就是 J.5.16 引理 20 取到最小值的八格，轨道是 J.5.16 例 (2) 的平局轨道，权重之比一直是 $4$（轨道上的态都是这五格上的单位阵与 $vv^{\!\top}$ 的组合，五格的对角元相等）。∎

证明的骨架如下。

1. 窗口（第 2 节）。反设第一份不胜出。由 J.5 结论 8 第 3 条，每一拍 $\mathsf z_n\le r_Q(c)$，即 $L_n=\mathsf z_n-4\le L_Q(c)=r_Q(c)-4$。
2. 势函数（第 5 节）。$\mathcal V=L+bQ-kc^2\breve x\tilde y^2$，常数 $b,k,g$ 按 $c$ 所在的段取（第 7 节的表）。引理 4 把“$\mathcal V'\ge g\mathcal V$”化成一个标量下界 $E_-\ge0$。
3. 分情形与证书（第 6、7 节）。在窗口给出的约束 (W1) 至 (W4) 下，按 $Q$ 的符号与 $\tilde y/\breve x$ 分三个区域；每个区域里 $E_-\ge0$ 所需的不等式由区间算术逐盒验证。引理 6：$\mathcal V>0$ 推出 $\mathcal V'\ge g\mathcal V$。
4. 起点与矛盾（第 8 节）。$\mathcal V_0\ge L_0>0$，于是 $\mathcal V_n\ge g^n\mathcal V_0\to\infty$，而窗口里 $\mathcal V_n$ 有界。

## 一拍的精确式、记忆不等式与窗口

本节固定一拍。$\mathsf S\succeq0$ 属于这个模型，按 $\operatorname{Tr}D=1$ 归一，$D=\mathbf f_5\mathbf f_5^{\!\top}$，$B=\boldsymbol\beta\mathbf f_5^{\!\top}$；八格是这样的八格，下一拍是 $\mathsf S'=(c\,\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2)/\nu$，$\nu=\operatorname{Tr}D_{\mathsf S^2}$。记 $\mathsf z=\operatorname{Tr}A$，$w=\tfrac14\mathsf z$，$L=\mathsf z-4$，$X=A-w\Pi_1$（即 $A_0$），$\breve u=\lvert\boldsymbol\beta\rvert^2$，$Q=Q(\mathsf S)=\lVert X\rVert^2-3\breve u$，$Z=(A_{\mathsf S^2})_0=2wX+(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0$，$\mathcal G=\lVert\operatorname{diag}Z\rVert^2$。$\mathsf S'$ 的对应量带撇号。

**事实 1（一拍的精确式；手工推导）。** $\nu=1+\breve u$，并且

$$
L'\nu=2L+\tfrac14L^2+Q, \tag{F1}
$$

$$
\nu X'=cZ+\varepsilon\operatorname{diag}Z,\qquad \nu\boldsymbol\beta'=c\,(A+\Pi_1)\boldsymbol\beta,\qquad D'=\mathbf f_5\mathbf f_5^{\!\top}, \tag{F2}
$$

$$
Q'\nu^2=c^2\,Q(\mathsf S^2)+(1-c^2)\,\mathcal G,\qquad Q(\mathsf S^2)=\lVert Z\rVert^2-3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2 . \tag{F3}
$$

*证明。* $\mathsf S^2$ 的三块是 $A^2+\boldsymbol\beta\boldsymbol\beta^{\!\top}$、$(A+\Pi_1)\boldsymbol\beta\,\mathbf f_5^{\!\top}$ 与 $(1+\breve u)\,\mathbf f_5\mathbf f_5^{\!\top}$，所以 $\nu=1+\breve u$。(F1)：$\operatorname{diag}$ 保持每一份的迹，所以 $\mathsf z(\mathsf S')=\mathsf z(\mathsf S^2)$；J.5.21 事实 1 取 $M=\mathsf S$（$\operatorname{Tr}D_M=1$，$\breve s(M)=0$，$\breve u(M)=\breve u$）给出 $\mathsf z(\mathsf S^2)-4=(2L+\tfrac14L^2+Q)/\nu$。(F2)：$\operatorname{diag}$ 把跨叶块变成零、不动 $\Pi_1$ 与 $\mathbf f_5\mathbf f_5^{\!\top}$、保持每一份的迹，所以 $(\operatorname{diag}A_{\mathsf S^2})_0=\operatorname{diag}Z$、$\operatorname{diag}$ 后的第二份块是 $\nu\,\mathbf f_5\mathbf f_5^{\!\top}$；而 $(A^2)_0=2wX+(X^2)_0$。(F3)：J.5.21 事实 2 取 $\rho=\mathsf S^2$，得 $Q(c\,\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2)=c^2Q(\mathsf S^2)+(1-c^2)\mathcal G$；$Q(\cdot)$ 是二次齐次的，除以 $\nu^2$。这三式就是 J.5.22 的 (G1)(G2)(G3) 在 $\breve s=0$ 时的情形。∎

**事实 2（记忆不等式与 $\boldsymbol\beta\ne0$；手工推导）。** 设 $0<\gamma_2<1$。这个模型里每个 $\mathsf S_n$ 都满足

$$
A_{\mathsf S_n}\succeq\frac1c\,\boldsymbol\beta_n\boldsymbol\beta_n^{\!\top},\qquad \breve u_n\le c^2\,\mathsf z_n ,
$$

并且每个 $\boldsymbol\beta_n\ne0$。

*证明。* 取 $\rho=\rho_n/\operatorname{Tr}D_{\rho_n}$：$D_{\rho_0}=\gamma_2\mathbf f_5\mathbf f_5^{\!\top}$，$n\ge1$ 时 $D_{\rho_n}$ 是 $\mathbf f_5\mathbf f_5^{\!\top}$ 的正倍数，所以 $D_\rho$ 的秩为一、迹为一，而 $\mathsf S_n=c\rho+\varepsilon\operatorname{diag}\rho$。J.5.21 事实 5 给出 $A_{\mathsf S_n}\succeq\tfrac1c B_{\mathsf S_n}B_{\mathsf S_n}^{\!\top}+\tfrac{\varepsilon}{c^2}\operatorname{diag}(B_{\mathsf S_n}B_{\mathsf S_n}^{\!\top})$ 与 $\breve u_n\le c^2\mathsf z_n$；又 $B_{\mathsf S_n}B_{\mathsf S_n}^{\!\top}=\boldsymbol\beta_n\boldsymbol\beta_n^{\!\top}$，$\operatorname{diag}$ 把半正定阵映到半正定阵，丢掉第二项即得第一式。$\boldsymbol\beta_0=c\,\mathbf a_0$，$\mathbf a_0=\Pi_1v/\sqrt{\gamma_2}$，$\lvert\mathbf a_0\rvert^2=\gamma_1/\gamma_2=\mathsf z_0>0$（$\gamma_1=1-\gamma_2>0$），所以 $\boldsymbol\beta_0\ne0$。由 (F2)，$\boldsymbol\beta_{n+1}=c\,(A_n+\Pi_1)\boldsymbol\beta_n/\nu_n$，$A_n\succeq0$，所以 $A_n+\Pi_1$ 可逆，$\boldsymbol\beta_{n+1}\ne0$。∎

**事实 3（窗口；手工推导）。** J.5 结论 8 第 3 条的第二个条件说：$0<c<\sqrt{4/7}$ 时，权重之比大于 $r_Q(c)$ 的一份对每一列按份分开的八格胜出；$r_Q(c)$ 是 $f_Q(r,c^2)$ 的正根，$f_Q(r,s)=(12-21s)r^2-(48-30s)r-9s$。这样的八格是按份分开的八格的特例。记 $L_Q(c)=r_Q(c)-4$。则在 $0<c<\sqrt{4/7}$ 上：(i) $L_Q(c)>0$，并且 $L_Q$ 随 $c$ 严格递增；(ii) 若还有 $48-138c^2>0$，则 $L_Q(c)\le225c^2/(48-138c^2)$。

*证明。* 记 $s=c^2$，$0<s<\tfrac47$，于是首项系数 $12-21s>0$。直接展开，

$$
f_Q(4,s)=-225s,\qquad \partial_sf_Q(r,s)=-3(7r-3)(r-1),\qquad f_Q(r,s)=(12-21s)(r-4)^2+(48-138s)(r-4)-225s .
$$

(i) $f_Q(0,s)=-9s<0$，首项系数为正，所以正根是较大的根，$f_Q$ 在它右边为正、在它与 $0$ 之间为负；$f_Q(4,s)<0$ 给出 $r_Q>4$。在正根处 $\partial_rf_Q>0$（较大的根处二次式递增），$\partial_sf_Q<0$（$r_Q>4>1$），由隐函数定理 $dr_Q/ds=-\partial_sf_Q/\partial_rf_Q>0$。(ii) $f_Q(r_Q,s)=0$ 且 $r_Q-4=L_Q$，即 $(48-138s)L_Q=225s-(12-21s)L_Q^2\le225s$。∎

$\tfrac7{20}<\sqrt{4/7}$，因为 $\tfrac{49}{400}<\tfrac47$。例如 $L_Q(\tfrac7{20})\approx0.72641$，(ii) 的上界是 $\tfrac{225\cdot0.1225}{31.095}\le0.88640$。

## 坐标与恒等式

本节固定一拍，设 $\boldsymbol\beta\ne0$。记 $\breve x=\tfrac12\lvert\boldsymbol\beta\rvert$（于是 $\breve u=4\breve x^2$，$\nu=1+4\breve x^2$），$\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$，$T_{\mathbf e}=4\mathbf e\mathbf e^{\!\top}-\Pi_1$，$\Pi_{\mathbf e}^\perp=\Pi_1-\mathbf e\mathbf e^{\!\top}$。再记

$$
m=\tfrac13\,\mathbf e^{\!\top}X\mathbf e,\qquad \tilde X=X-m\,T_{\mathbf e},\qquad \tilde y=\lVert\tilde X\rVert,\qquad \mathbf r=\Pi_{\mathbf e}^\perp X\mathbf e,\qquad R_\perp=\Pi_{\mathbf e}^\perp X\,\Pi_{\mathbf e}^\perp+m\,\Pi_{\mathbf e}^\perp .
$$

$R_\perp$ 是 $\mathbf e$ 在第一份里的三维正交补上迹为零的对称阵（$\operatorname{Tr}(\Pi_{\mathbf e}^\perp X\Pi_{\mathbf e}^\perp)=\operatorname{Tr}X-\mathbf e^{\!\top}X\mathbf e=-3m$），并且

$$
X=m\,T_{\mathbf e}+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+R_\perp,\qquad \tilde y^2=2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2=\lVert X\rVert^2-12m^2 .
$$

三项两两正交：$\langle T_{\mathbf e},\mathbf e\mathbf r^{\!\top}\rangle=4\,\mathbf e^{\!\top}\mathbf e\,\mathbf e^{\!\top}\mathbf r-\mathbf e^{\!\top}\mathbf r=0$，$\langle T_{\mathbf e},R_\perp\rangle=4\,\mathbf e^{\!\top}R_\perp\mathbf e-\operatorname{Tr}R_\perp=0$，$\langle\mathbf e\mathbf r^{\!\top},R_\perp\rangle=\mathbf e^{\!\top}R_\perp\mathbf r=0$；$\lVert T_{\mathbf e}\rVert^2=12$。$\mathbf r$ 与 $R_\perp$ 就是 J.5.21 第 6 节的向量分量与张量分量：那里用 $R=X-\breve xT_{\mathbf e}$ 分解，$\breve q=\mathbf e^{\!\top}R\mathbf e=3m-3\breve x$，$R_\perp=\Pi_{\mathbf e}^\perp R\,\Pi_{\mathbf e}^\perp+\tfrac13\breve q\,\Pi_{\mathbf e}^\perp$ 与上式相同。$\tilde y>0$ 时记 $\theta_\perp=\lVert R_\perp\rVert/\tilde y\in[0,1]$，于是 $\lvert\mathbf r\rvert^2=\tfrac12\tilde y^2(1-\theta_\perp^2)$。还要用到

$$
\varpi=w+1+3m,\qquad \mathbf p=\varpi\,\mathbf e+\mathbf r,\qquad p=\lvert\mathbf p\rvert,\qquad \zeta=2wm+2m^2+\breve x^2,\qquad d=\tfrac12\lvert\mathbf r\rvert^2-\tfrac14\lVert R_\perp\rVert^2,\qquad \hat\zeta=\zeta+\tfrac13d .
$$

$A\mathbf e=w\mathbf e+X\mathbf e=(w+3m)\mathbf e+\mathbf r$，所以 $(A+\Pi_1)\boldsymbol\beta=2\breve x\,\mathbf p$；这是 J.5.22 事实 4 (e) 在 $\lambda_1(D)=1$ 时的式子（那里 $\varpi=w+\lambda_1(D)+3\breve x+\breve q$，与这里相同）。若 $\varpi>0$，则 $p\ge\varpi>0$，由 (F2)，$\boldsymbol\beta'=2c\breve x\,\mathbf p/\nu$，所以

$$
\mathbf e'=\frac{\mathbf p}{p},\qquad \breve x'=\frac{c\,\breve x\,p}{\nu}. \tag{1}
$$

**引理 1（$Z$ 的分解；恒等式，手工推导，另用符号计算核对）。** 记 $[M]_\perp=\Pi_{\mathbf e}^\perp M\,\Pi_{\mathbf e}^\perp-\tfrac13\operatorname{Tr}(\Pi_{\mathbf e}^\perp M\,\Pi_{\mathbf e}^\perp)\,\Pi_{\mathbf e}^\perp$，$G_\perp=[\mathbf r\mathbf r^{\!\top}+R_\perp^2]_\perp$。则

$$
Z=Z_1+(2w-2m)R_\perp+Z_2,\qquad Z_1=\hat\zeta\,T_{\mathbf e}+(2w+2m)(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top}),\qquad Z_2=(\tilde X^2)_0-\tfrac13d\,T_{\mathbf e},
$$

并且 $\langle Z_2,T_{\mathbf e}\rangle=0$，$\lVert Z_2\rVert^2=2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$。

*证明。* 由 $\mathbf e\mathbf e^{\!\top}$ 是投影，$T_{\mathbf e}^2=2T_{\mathbf e}+3\Pi_1$，所以 $(T_{\mathbf e}^2)_0=2T_{\mathbf e}$；$T_{\mathbf e}$ 在 $\mathbf e$ 上是 $3$、在正交补上是 $-1$，所以 $T_{\mathbf e}(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})T_{\mathbf e}=2(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})$，$T_{\mathbf e}R_\perp+R_\perp T_{\mathbf e}=-2R_\perp$；又 $(\boldsymbol\beta\boldsymbol\beta^{\!\top})_0=4\breve x^2(\mathbf e\mathbf e^{\!\top})_0=\breve x^2T_{\mathbf e}$。把 $X=mT_{\mathbf e}+\tilde X$ 代入 $Z=2wX+(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0$，得 $Z=\zeta T_{\mathbf e}+(2w+2m)(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+(2w-2m)R_\perp+(\tilde X^2)_0$。$\tilde X\mathbf e=\mathbf r$，$\tilde X\mathbf r=\lvert\mathbf r\rvert^2\mathbf e+R_\perp\mathbf r$，所以按 $\mathbf e$ 与它的正交补分块，$\tilde X^2$ 的四块是 $\lvert\mathbf r\rvert^2$、$(R_\perp\mathbf r)^{\!\top}$、$R_\perp\mathbf r$ 与 $\Pi_{\mathbf e}^\perp(\mathbf r\mathbf r^{\!\top}+R_\perp^2)\Pi_{\mathbf e}^\perp$；$\langle\tilde X^2,T_{\mathbf e}\rangle=4\lvert\mathbf r\rvert^2-\tilde y^2=2\lvert\mathbf r\rvert^2-\lVert R_\perp\rVert^2=4d$，而 $\lVert T_{\mathbf e}\rVert^2=12$，所以 $(\tilde X^2)_0$ 沿 $T_{\mathbf e}$ 的分量是 $\tfrac13dT_{\mathbf e}$，这给出 $Z$ 的分解与 $\langle Z_2,T_{\mathbf e}\rangle=0$。迹为零、在 $\mathbf e$ 与正交补上分别是标量的对称阵正比于 $T_{\mathbf e}$；$Z_2$ 去掉了这一部分，所以它的 $\mathbf e\mathbf e$ 元为零，正交补上的块是 $G_\perp$，非对角的两块是 $R_\perp\mathbf r$ 与它的转置，这给出 $\lVert Z_2\rVert^2$。∎

**引理 2（$Q$ 与 $Q(\mathsf S^2)$；恒等式，手工推导，另用符号计算核对）。** 记 $F_Q=(2w+2m)^2-\breve x^2$，$P_m=12(w-1)\breve x^2(3w+1+6m)$。则

$$
Q=12(m^2-\breve x^2)+\tilde y^2,
$$

$$
\begin{aligned}
Q(\mathsf S^2)={}&F_Q\,Q+P_m-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2\\
&+(12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+(4w-4m)\operatorname{Tr}R_\perp^3+\tfrac43d^2+2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2 .
\end{aligned}
$$

*证明。* 第一式：$\lVert X\rVert^2=12m^2+\tilde y^2$，$3\breve u=12\breve x^2$。第二式：由引理 1 与上面的正交关系，$\langle Z_1,R_\perp\rangle=0$，$\langle Z_1,Z_2\rangle=2(2w+2m)\,\mathbf r^{\!\top}R_\perp\mathbf r$，$\langle R_\perp,Z_2\rangle=\operatorname{Tr}\bigl(R_\perp(\mathbf r\mathbf r^{\!\top}+R_\perp^2)\bigr)=\mathbf r^{\!\top}R_\perp\mathbf r+\operatorname{Tr}R_\perp^3$，$\lVert Z_1\rVert^2=12\hat\zeta^2+2(2w+2m)^2\lvert\mathbf r\rvert^2$，所以

$$
\begin{aligned}
\lVert Z\rVert^2={}&12\hat\zeta^2+2(2w+2m)^2\lvert\mathbf r\rvert^2+(2w-2m)^2\lVert R_\perp\rVert^2+\lVert Z_2\rVert^2\\
&+(12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+(4w-4m)\operatorname{Tr}R_\perp^3 ,
\end{aligned}
$$

而 $3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2=12\breve x^2(\varpi^2+\lvert\mathbf r\rvert^2)$。代入 (F3) 的 $Q(\mathsf S^2)$ 与第一式，两边都是 $w,m,\breve x,\lvert\mathbf r\rvert^2,\lVert R_\perp\rVert^2,\mathbf r^{\!\top}R_\perp\mathbf r,\operatorname{Tr}R_\perp^3,\lVert Z_2\rVert^2$ 的多项式，逐项展开相等。∎

**事实 4（三维迹为零的对称阵的初等不等式；手工推导）。** 设 $N$ 是 $\mathbf e$ 的三维正交补上迹为零的对称阵，本征值 $\mu_1,\mu_2,\mu_3$。

- $\lVert N\rVert_{\mathrm{op}}\le\sqrt{2/3}\,\lVert N\rVert$：$\mu_1^2=(\mu_2+\mu_3)^2\le2(\mu_2^2+\mu_3^2)$，即 $3\mu_1^2\le2\lVert N\rVert^2$，对每个 $\mu_i$ 同样成立。
- $\lvert\operatorname{Tr}N^3\rvert\le\lVert N\rVert^3/\sqrt6$：特征多项式是 $t^3-\tfrac12\lVert N\rVert^2t-\det N$，它有三个实根，所以判别式 $4(\tfrac12\lVert N\rVert^2)^3-27(\det N)^2\ge0$，即 $\lvert\det N\rvert\le\lVert N\rVert^3/(3\sqrt6)$；而 $\operatorname{Tr}N^3=3\mu_1\mu_2\mu_3=3\det N$。
- $\lVert[N^2]_\perp\rVert=\lVert N\rVert^2/\sqrt6$：迹为零时 $\sum\mu_i^4=\tfrac12(\sum\mu_i^2)^2$（牛顿恒等式），所以 $\lVert[N^2]_\perp\rVert^2=\tfrac12\lVert N\rVert^4-\tfrac13\lVert N\rVert^4$。
- 对正交补里的向量 $\mathbf r$，$\lVert[\mathbf r\mathbf r^{\!\top}]_\perp\rVert^2=\lvert\mathbf r\rvert^4-\tfrac13\lvert\mathbf r\rvert^4$，即 $\lVert[\mathbf r\mathbf r^{\!\top}]_\perp\rVert=\sqrt{2/3}\,\lvert\mathbf r\rvert^2$。

取 $N=R_\perp$：$\lvert\mathbf r^{\!\top}R_\perp\mathbf r\rvert\le\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2$，$\lvert\operatorname{Tr}R_\perp^3\rvert\le\lVert R_\perp\rVert^3/\sqrt6$，$2\lvert R_\perp\mathbf r\rvert^2\le\tfrac43\lVert R_\perp\rVert^2\lvert\mathbf r\rvert^2$，$\lVert G_\perp\rVert\le\sqrt{2/3}\,\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2/\sqrt6$。由引理 1，

$$
\lVert Z_2\rVert^2\ \le\ y_2^2,\qquad y_2^2=\tfrac43\lVert R_\perp\rVert^2\lvert\mathbf r\rvert^2+\Bigl(\sqrt{2/3}\,\lvert\mathbf r\rvert^2+\tfrac1{\sqrt6}\lVert R_\perp\rVert^2\Bigr)^2,\quad y_2\ge0. \tag{2}
$$

## 下一拍的 $\tilde y'$

设 $\varpi>0$，$\mathbf e'$ 由 (1) 给出。对第一份上迹为零的对称阵 $N$，记 $\mathrm{pr}'N=N-\tfrac1{12}\langle N,T_{\mathbf e'}\rangle T_{\mathbf e'}$，它是去掉 $T_{\mathbf e'}$ 方向的正交投影（$\lVert T_{\mathbf e'}\rVert^2=12$）。下一拍的坐标以 $\mathbf e'$ 定出，$\langle X',T_{\mathbf e'}\rangle=4\,\mathbf e'^{\!\top}X'\mathbf e'=12m'$，所以 $\tilde X'=\mathrm{pr}'X'$，$\tilde y'=\lVert\mathrm{pr}'X'\rVert$。$\operatorname{diag}$ 保持迹，所以 $\operatorname{diag}Z$ 的迹为零；正交投影不增大范数。由 (F2) 与三角不等式，

$$
\nu\,\tilde y'\ \le\ c\,y_Z+\varepsilon\sqrt{\mathcal G},\qquad y_Z=\lVert\mathrm{pr}'Z\rVert . \tag{3}
$$

**引理 3（$y_Z$ 的界；分量公式是恒等式，手工推导，另用符号计算核对）。** 设 $\varpi>0$，$w-m\ge0$。记

$$
j_0=\frac{3\hat\zeta\varpi^2+2(2w+2m)\varpi\lvert\mathbf r\rvert^2-\hat\zeta\lvert\mathbf r\rvert^2}{p^2},\qquad j_1=\frac{\lvert\mathbf r\rvert\bigl[(2w+2m)(\varpi^2-\lvert\mathbf r\rvert^2)-4\hat\zeta\varpi\bigr]}{p^2},\qquad j_2=\frac{\lvert\mathbf r\rvert^2\bigl(4\hat\zeta-2\varpi(2w+2m)\bigr)}{p^2}.
$$

则 $j_0=\mathbf e'^{\!\top}Z_1\mathbf e'$，$\lVert\mathrm{pr}'Z_1\rVert^2=2j_1^2+\tfrac23j_2^2$，并且

$$
y_Z\ \le\ y_1+y_2,\qquad y_1^2=2j_1^2+\tfrac23j_2^2+(2w-2m)^2\lVert R_\perp\rVert^2+\tfrac83(2w-2m)\sqrt{2/3}\,\frac{\lVert R_\perp\rVert\lvert\mathbf r\rvert^2\lvert j_0\rvert}{p^2},\quad y_1\ge0 .
$$

*证明。* $\mathbf r=0$ 时 $\mathbf e'=\mathbf e$，$Z_1=\hat\zeta T_{\mathbf e}$，$\mathrm{pr}'Z_1=0$，$j_0=3\hat\zeta$，$j_1=j_2=0$。设 $\mathbf r\ne0$，$\hat{\mathbf r}=\mathbf r/\lvert\mathbf r\rvert$。$Z_1$ 在 $\mathbf e,\hat{\mathbf r}$ 张成的平面上是 $\begin{pmatrix}3\hat\zeta&(2w+2m)\lvert\mathbf r\rvert\\ (2w+2m)\lvert\mathbf r\rvert&-\hat\zeta\end{pmatrix}$，在平面的二维正交补上是 $-\hat\zeta$ 乘单位阵。平面上换到 $\mathbf e'=(\varpi\mathbf e+\lvert\mathbf r\rvert\hat{\mathbf r})/p$ 与 $\mathbf e'_\perp=(-\lvert\mathbf r\rvert\mathbf e+\varpi\hat{\mathbf r})/p$，直接相乘得 $\mathbf e'^{\!\top}Z_1\mathbf e'=j_0$，$\mathbf e'^{\!\top}_\perp Z_1\mathbf e'=j_1$，$\mathbf e'^{\!\top}_\perp Z_1\mathbf e'_\perp=2\hat\zeta-j_0$（$Z_1$ 的迹为零，平面上两对角元之和为 $2\hat\zeta$）。$\mathrm{pr}'Z_1=Z_1-\tfrac13j_0T_{\mathbf e'}$，在 $\mathbf e',\mathbf e'_\perp$ 上是 $\begin{pmatrix}0&j_1\\j_1&2\hat\zeta-\tfrac23j_0\end{pmatrix}$，在二维正交补上是 $(\tfrac13j_0-\hat\zeta)$ 乘单位阵，所以 $\lVert\mathrm{pr}'Z_1\rVert^2=2j_1^2+6(\hat\zeta-\tfrac13j_0)^2$；又 $3\hat\zeta-j_0=j_2$，这给出 $2j_1^2+\tfrac23j_2^2$。由引理 1 与三角不等式，$y_Z\le\lVert\mathrm{pr}'(Z_1+(2w-2m)R_\perp)\rVert+\lVert\mathrm{pr}'Z_2\rVert$，后一项不超过 $\lVert Z_2\rVert\le y_2$。展开前一项的平方：

- $\lVert\mathrm{pr}'R_\perp\rVert\le\lVert R_\perp\rVert$；
- 交叉项：$\mathrm{pr}'$ 是正交投影，$\langle Z_1,R_\perp\rangle=0$，$\langle R_\perp,T_{\mathbf e'}\rangle=4\,\mathbf e'^{\!\top}R_\perp\mathbf e'$，$\langle Z_1,T_{\mathbf e'}\rangle=4j_0$，所以 $\langle\mathrm{pr}'Z_1,\mathrm{pr}'R_\perp\rangle=-\tfrac43j_0\,\mathbf e'^{\!\top}R_\perp\mathbf e'$；
- $R_\perp\mathbf e=0$，所以 $\mathbf e'^{\!\top}R_\perp\mathbf e'=\mathbf r^{\!\top}R_\perp\mathbf r/p^2$，由事实 4 它的绝对值不超过 $\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2/p^2$；
- 交叉项乘的是 $2(2w-2m)\ge0$，所以可以换成它的绝对值的上界。

合起来就是 $y_1^2$。$w=m$ 时交叉项与 $(2w-2m)^2\lVert R_\perp\rVert^2$ 的系数都是零，结论照样成立。∎

## 势函数与一拍的标量下界

取常数 $b\ge\tfrac12$、$k>0$、$g>1$（第 7 节的表按 $c$ 所在的段给出），令

$$
\mathcal V=L+bQ-kc^2\,\breve x\,\tilde y^2,\qquad E=\nu\,\mathcal V'-g\nu\,\mathcal V .
$$

$\nu>0$，所以 $\mathcal V'\ge g\mathcal V$ 当且仅当 $E\ge0$。再记

$$
a_{\mathcal G}=b(1-c^2)\nu,\qquad a_Y=kc^3\breve x\,p,\qquad \mathrm{den}=a_{\mathcal G}-a_Y\varepsilon^2,\qquad C_Q=1-g\nu b+\frac{bc^2F_Q}{\nu},\qquad y_+=y_1+y_2,\qquad \mathrm{Cre}=\frac{a_Ya_{\mathcal G}\,c^2y_+^2}{\mathrm{den}\,\nu^2},
$$

$$
\begin{aligned}
\mathcal R={}&\frac{bc^2}{\nu}\Bigl[-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2-(12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2\\
&\qquad-(4w-4m)\frac{\lVert R_\perp\rVert^3}{\sqrt6}+\tfrac43d^2\Bigr]+g\nu kc^2\,\breve x\,\tilde y^2-\mathrm{Cre}.
\end{aligned}
$$

**引理 4（一拍的标量下界；手工推导，只用事实 1、4 与引理 1 至 3）。** 设 $L\ge0$，$w-m\ge0$，$w+3m\ge0$，$\mathrm{den}>0$。则

$$
E\ \ge\ E_-,\qquad E_-=L\bigl(2-g\nu+\tfrac14L\bigr)+C_Q\,Q+\frac{bc^2P_m}{\nu}+\mathcal R .
$$

*证明。* 由 $L\ge0$，$w=1+\tfrac14L\ge1$；由 $w+3m\ge0$，$\varpi=w+1+3m\ge1>0$，所以 (1)、(3) 与引理 3 可用；$12w+4m=\tfrac43(w+3m)+\tfrac{32}3w>0$。分四步。

1. *代入一拍的精确式。* 由 (F1)(F3)，$\nu L'=2L+\tfrac14L^2+Q$，$b\nu Q'=bc^2Q(\mathsf S^2)/\nu+b(1-c^2)\mathcal G/\nu$。由 (1)，$kc^2\nu\,\breve x'\tilde y'^2=kc^3\breve xp\,\tilde y'^2=a_Y\tilde y'^2$；由 (3)，$\nu^2\tilde y'^2\le(cy_Z+\varepsilon\sqrt{\mathcal G})^2$。又 $b(1-c^2)\mathcal G/\nu=a_{\mathcal G}\mathcal G/\nu^2$。所以

$$
E\ \ge\ 2L+\tfrac14L^2+Q+\frac{bc^2Q(\mathsf S^2)}{\nu}+\frac{a_{\mathcal G}\mathcal G-a_Y\bigl(cy_Z+\varepsilon\sqrt{\mathcal G}\bigr)^2}{\nu^2}-g\nu\bigl(L+bQ-kc^2\breve x\tilde y^2\bigr).
$$

2. *对 $\sqrt{\mathcal G}$ 取最小。* 记 $G=\sqrt{\mathcal G}\ge0$。$a_{\mathcal G}G^2-a_Y(cy_Z+\varepsilon G)^2=\mathrm{den}\,G^2-2a_Ycy_Z\varepsilon\,G-a_Yc^2y_Z^2$；$\mathrm{den}>0$，所以它在 $G=a_Ycy_Z\varepsilon/\mathrm{den}$ 处取最小值

$$
-a_Yc^2y_Z^2-\frac{(a_Ycy_Z\varepsilon)^2}{\mathrm{den}}=-\frac{a_Yc^2y_Z^2\,(\mathrm{den}+a_Y\varepsilon^2)}{\mathrm{den}}=-\frac{a_Ya_{\mathcal G}\,c^2y_Z^2}{\mathrm{den}} .
$$

   $a_Y\ge0$，$a_{\mathcal G}>0$，由引理 3，$0\le y_Z\le y_+$，所以这一项除以 $\nu^2$ 之后不小于 $-\mathrm{Cre}$。

3. *展开 $Q(\mathsf S^2)$。* 把引理 2 代入 $bc^2Q(\mathsf S^2)/\nu$（$bc^2/\nu>0$）：丢掉非负的 $2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$；由事实 4 与 $12w+4m>0$，$(12w+4m)\mathbf r^{\!\top}R_\perp\mathbf r\ge-(12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2$；由事实 4 与 $w-m\ge0$，$(4w-4m)\operatorname{Tr}R_\perp^3\ge-(4w-4m)\lVert R_\perp\rVert^3/\sqrt6$，$w=m$ 时这一项的系数为零。
4. *整理。* $L$ 的项：$2L+\tfrac14L^2-g\nu L=L(2-g\nu+\tfrac14L)$。$Q$ 的项：$Q-g\nu bQ+bc^2F_QQ/\nu=C_QQ$。储能项：$+g\nu kc^2\breve x\tilde y^2$。其余各项合起来就是 $bc^2P_m/\nu+\mathcal R$。∎

$P_m\ge0$：$w-1=\tfrac14L\ge0$，$3w+1+6m=(w+1)+2(w+3m)\ge w+1>0$。

## 窗口内的约束与一拍引理

**引理 5（窗口内的约束；手工推导，只用事实 1、2）。** 设 $\mathsf S$ 满足事实 2 的两条记忆不等式，$\boldsymbol\beta\ne0$，$0\le L\le L_Q(c)$，并且一拍之后 $L'\le L_Q(c)$。则

- (W1) $0\le L\le L_Q(c)$；
- (W2) $\breve x^2\le c^2w$；
- (W3) $w+3m\ge4\breve x^2/c$，特别地 $w+3m\ge0$；
- (W4) $Q\le L_Q(c)\,\nu-2L-\tfrac14L^2$。

*证明。* (W1) 是假设。(W2)：$4\breve x^2=\breve u\le c^2\mathsf z=4c^2w$。(W3)：$\mathbf e^{\!\top}A\mathbf e=w+3m$，而 $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ 给出 $\mathbf e^{\!\top}A\mathbf e\ge\lvert\boldsymbol\beta\rvert^2/c=4\breve x^2/c$。(W4)：由 (F1)，$Q=L'\nu-2L-\tfrac14L^2\le L_Q(c)\nu-2L-\tfrac14L^2$。∎

由 (W4) 与引理 2 的第一式，$12m^2\le L_Q(c)\nu+12\breve x^2$，$\tilde y^2\le L_Q(c)\nu+12\breve x^2$；由 (W2)，$\nu\le1+4c^2w$。第 7 节的初始盒由这几条给出。

**分情形。** 取常数 $\ell$ 满足 $\ell^2\ge12$。设 $\breve x>0$，$\tilde y>0$。

- 若 $Q<0$，由引理 2 的第一式，$m^2<\breve x^2$，$\tilde y^2<12\breve x^2\le\ell^2\breve x^2$。
- 区域 1：$\lvert m\rvert\le\breve x$，$\tilde y\le\ell\breve x$。它包含 $Q<0$ 的全部点。记 $\varphi=kc^2/b$（$Q<0$ 时），$\varphi=\min\bigl(kc^2/b,\ Q/(\breve x\tilde y^2)\bigr)$（$Q\ge0$ 时）。要求 $\mathcal R/(\breve x\tilde y^2)+C_Q\varphi\ge0$，$C_Q\ge0$，$\mathrm{BL}_-\ge0$，其中 $\mathrm{BL}_-=1+w-1/b-c^2F_Q/\nu$。
- 区域 2：$\tilde y\ge\ell\breve x$。记 $\xi=\breve x/\tilde y\le1/\ell$。由引理 2 的第一式，$Q=\tilde y^2(1-12\xi^2+12m^2/\tilde y^2)\ge\tilde y^2(1-12/\ell^2)\ge0$。要求 $C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\ge0$，$C_Q\ge0$。
- 区域 3：$\lvert m\rvert>\breve x$，$\tilde y<\ell\breve x$。这时 $Q\ge\tilde y^2$。要求 $C_Q+\mathcal R/\tilde y^2\ge0$，$C_Q\ge0$。

三个区域覆盖 $\breve x>0$、$\tilde y>0$ 的全部点（边界上的点被重复覆盖，不影响结论）。在三个区域里还都要求 $2(w-m)\ge0$ 与 $\mathrm{den}>0$。

**引理 6（一拍引理；手工推导，以第 7 节的证书与附加条件为前提）。** 设 $c$ 在第 7 节表中的某一段里，常数取那一段的值，并且那一段的证书与 (A1)(A2) 成立。若 $\mathsf S$ 满足 (W1) 至 (W4)、$\breve x>0$、$\mathcal V(\mathsf S)>0$，则 $\mathcal V(\mathsf S')\ge g\,\mathcal V(\mathsf S)$；若还有 $L>0$，则 $L'>0$。

*证明。* 先设 $\tilde y>0$。点落在某个区域里，证书在那里给出该区域的全部要求，其中有 $w-m\ge0$ 与 $\mathrm{den}>0$；连同 (W1)(W3)，引理 4 的假设成立，$E\ge E_-$。$\mathcal V>0$ 即 $b(-Q)<L-kc^2\breve x\tilde y^2$。

- 区域 1，$Q<0$：由 $C_Q\ge0$，$C_QQ\ge-\tfrac{C_Q}bL+\tfrac{C_Q}bkc^2\breve x\tilde y^2$。$L$ 的系数是 $2-g\nu+\tfrac14L-C_Q/b=2+\tfrac14L-1/b-c^2F_Q/\nu=\mathrm{BL}_-$。丢掉 $bc^2P_m/\nu\ge0$，$E_-\ge L\,\mathrm{BL}_-+\breve x\tilde y^2\bigl[\mathcal R/(\breve x\tilde y^2)+C_Qkc^2/b\bigr]\ge0$。
- 区域 1，$Q\ge0$：$C_QQ\ge C_Q\,\breve x\tilde y^2\varphi$；由 (A2)，$2-g\nu+\tfrac14L\ge0$。所以 $E_-\ge\breve x\tilde y^2\bigl[\mathcal R/(\breve x\tilde y^2)+C_Q\varphi\bigr]\ge0$。
- 区域 2：$E_-\ge\tilde y^2\bigl[C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\bigr]\ge0$，同样用了 (A2) 与 $P_m\ge0$。
- 区域 3：$C_QQ\ge C_Q\tilde y^2$，$E_-\ge\tilde y^2\bigl[C_Q+\mathcal R/\tilde y^2\bigr]\ge0$，同样用了 (A2) 与 $P_m\ge0$。

再设 $\tilde y=0$。这时 $\mathbf r=0$，$R_\perp=0$，所以 $j_1=j_2=0$，$y_1=y_2=0$，$\mathrm{Cre}=0$，$\mathcal R=0$。这样的点在区域 1 或区域 3 的盒子里（盒子里 $\tilde y/\breve x$ 的范围含 $0$），证书在那里给出 $C_Q\ge0$、$w-m\ge0$、$\mathrm{den}>0$，在区域 1 里还有 $\mathrm{BL}_-\ge0$；引理 4 给出 $E\ge E_-=L(2-g\nu+\tfrac14L)+C_QQ+bc^2P_m/\nu$。$Q\ge0$ 时由 (A2) 它非负；$Q<0$ 时点在区域 1，$b(-Q)<L$，同上得 $E_-\ge L\,\mathrm{BL}_-\ge0$。所以总有 $E\ge0$，即 $\mathcal V'\ge g\mathcal V$。

第二条。$Q\ge0$ 时由 (F1)，$\nu L'\ge2L>0$。$Q<0$ 时 $b(-Q)<L-kc^2\breve x\tilde y^2\le L$，由 (A1) 的 $b\ge\tfrac12$，$-Q<L/b\le2L$，所以 $\nu L'>2L+Q>0$。∎

引理 6 对满足 (W1) 至 (W4) 的一般的态成立，不要求可达；纯初态只在起点用到（第 8 节）。

## 证书

**参数。** 保留率分成五段，常数取下表（同一组常数用于前三段）。全部常数是二进有理数。

| $c$ 的段 | $b$ | $k$ | $g$ | $\ell$ |
| --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$、$[\tfrac1{10},\tfrac14]$、$[\tfrac14,\tfrac3{10}]$ | $\tfrac{11}{16}$ | $40$ | $\tfrac{33}{32}$ | $4$ |
| $[\tfrac3{10},\tfrac{33}{100}]$ | $\tfrac{25}{32}$ | $36$ | $\tfrac{65}{64}$ | $4$ |
| $[\tfrac{33}{100},\tfrac7{20}]$ | $\tfrac{51}{64}$ | $34$ | $\tfrac{129}{128}$ | $\tfrac72$ |

**要验证的不等式。** 对每一段与每个区域，在区域内满足 (W1) 至 (W4) 的每一点上验证：

- 区域 1：$\bigl[\mathcal R/(\breve x\tilde y^2)+C_Q\varphi\bigr]/c^2\ge0$，$C_Q\ge0$，$\mathrm{BL}_-\ge0$，$2(w-m)\ge0$，$\mathrm{den}>0$；
- 区域 2：$C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\ge0$，$C_Q\ge0$，$2(w-m)\ge0$，$\mathrm{den}>0$；
- 区域 3：$C_Q+\mathcal R/\tilde y^2\ge0$，$C_Q\ge0$，$2(w-m)\ge0$，$\mathrm{den}>0$。

这些量都按第 5 节的式子写成下面六个变量的函数：$\nu=1+4\breve x^2$，$\varpi=w+1+3m$，$p^2=\varpi^2+\tfrac12\tilde y^2(1-\theta_\perp^2)$，$\lvert\mathbf r\rvert^2=\tfrac12\tilde y^2(1-\theta_\perp^2)$，$\lVert R_\perp\rVert=\theta_\perp\tilde y$。区域 1 的式子除以 $c^2$ 之后在 $c\to0$ 时仍有界，所以第一段可以含 $c=0$；区域 2、3 的式子除以 $\tilde y^2$，因为 $\mathcal R$ 的每一项都含 $\tilde y^2$ 的因子（$y_+^2$ 也含这个因子）。

**变量与初始盒。** 记 $\bar c$ 为段的右端，$w_{\max}=1+\tfrac14L_Q(\bar c)$。

- 区域 1 的变量是 $c$、$w-1$、$\hat x=\breve x/c$、$\varsigma=m/\breve x$、$\psi=\tilde y/\breve x$、$\theta_\perp$；初始盒是 $c$ 的段、$w-1\in[0,\tfrac14L_Q(\bar c)]$、$\hat x\in[0,\sqrt{w_{\max}}]$、$\varsigma\in[-1,1]$、$\psi\in[0,\ell]$、$\theta_\perp\in[0,1]$。
- 区域 2 的变量是 $c$、$w-1$、$\hat y=\tilde y/c$、$\xi=\breve x/\tilde y$、$\hat m=m/c$、$\theta_\perp$；初始盒里 $\hat y\in[0,\hat y_{\max}]$，$\xi\in[0,1/\ell]$，$\hat m\in[-\hat m_{\max},\hat m_{\max}]$，并在计算中令 $\hat x=\xi\hat y$ 与 $\hat x\le\sqrt w$ 取交。
- 区域 3 的变量是 $c$、$w-1$、$\hat x$、$\hat m$、$\psi$、$\theta_\perp$，范围同上。

其中 $\hat y_{\max}^2=\tfrac{225}{48-138\bar c^2}(1+4\bar c^2w_{\max})+12w_{\max}$，$\hat m_{\max}^2=\tfrac{225}{48-138\bar c^2}(1+4\bar c^2w_{\max})/12+w_{\max}$。来历：由事实 3 (i)，$L_Q(c)\le L_Q(\bar c)$，所以 (W1) 给出 $w\le w_{\max}$；(W2) 给出 $\hat x^2\le w$；由事实 3 (ii) 与 $48-138c^2$ 随 $c$ 递减，$L_Q(c)/c^2\le225/(48-138\bar c^2)$；再用第 6 节开头由 (W4) 推出的两条界与 $\nu\le1+4\bar c^2w_{\max}$，除以 $c^2$。

**丢弃与通过。** 一个盒子上，若下列某个量的区间上端小于零，这个盒子里没有容许的点，丢弃它：(W1) 的 $L_Q(c)-L$；(W2) 的 $w-\hat x^2$；(W3) 的 $w+3m-4\breve x^2/c$；(W4) 的 $L_Q(c)\nu-2L-\tfrac14L^2-Q$；区域 2 里还有 $\sqrt w-\hat x$，区域 3 里还有 $\hat m^2-\hat x^2$。第一份实现在区域 2、3 里另用 $Q$ 与 $L_Q(c)\nu-2L-\tfrac14L^2$：在这两个区域里 $Q\ge0$ 由区域的定义推出，再由 (W4) 得后者不小于 $Q$。只用这些由 (W1) 至 (W4) 与区域的定义推出的约束。若全部要求的区间下端都不小于零、$\mathrm{den}$ 的下端大于零，这个盒子通过。否则把盒子沿一个变量二分，两半分别再做；二分方向怎样选只影响盒子的个数，不影响结论。证书成立是指：从初始盒出发，每个盒子最后都通过或被丢弃。$L_Q(c)$ 在区间里按 $r_Q$ 的求根公式 $r_Q=\bigl(48-30c^2+\sqrt{(48-30c^2)^2+36c^2(12-21c^2)}\bigr)/\bigl(2(12-21c^2)\bigr)$ 计算。

**区间算术。** 两份实现都把每个量算成包含它的真值的区间。

- 第一份：端点是双精度浮点数，即二进有理数。每次加、减、乘、除、开方之后，下端向 $-\infty$、上端向 $+\infty$ 各移到相邻的浮点数。按 IEEE 754，这五种运算的结果是正确舍入的（误差不超过半个最小单位），所以移过之后的区间包含真值；这依赖所用数值库的开方也是正确舍入的。常数 $b,k,g,\ell$ 是二进有理数，可以精确表示；段的端点向外取整，$\tfrac23$ 等不能精确表示的常数取向外的包含区间。开方只用于真值已知非负的量，下端为负时截到零；上端为负时结果是非数，盒子判为不通过。乘法里出现非数的积（零乘无穷）时，下端取 $-\infty$、上端取 $+\infty$；除以含零的区间得到 $(-\infty,+\infty)$。任何要求的下端是非数时，盒子判为不通过。二分深度的上限是 $60$，没有用到。同一组式子另用整数定点的区间算术重算：端点是整数除以 $2^{72}$ 的精确有理数，每步向外取整；它在 $c\le\tfrac{33}{100}$ 的四段、三个区域上全部通过。
- 第二份：按本页的式子另行写成，不用第一份的代码。整个程序在硬件的向上舍入方式下运行，下端用 $-((-a)\circ b)$ 计算；开方先取硬件的结果，再向两侧各取相邻的浮点数，这在任何舍入方式下都给出包含区间；乘除中出现非数时、除以含零的区间时，结果取 $(-\infty,+\infty)$；编译时要求遵守运行时的舍入方式，并且不把乘法与加法合并成一步。二分深度的上限是 $80$，没有用到。区域 1 里 $\varphi/c^2$ 的下界取 $\min\bigl(k/b,\ \max(Q,0)/(c^2\breve x\tilde y^2)\bigr)$，整个盒子 $Q<0$ 时取 $k/b$。

**初始盒的严格性。** 第一份实现里，$w-1$ 的上端是区间算术算出的 $L_Q(\bar c)$ 的上端除以 $4$ 再乘 $1+10^{-12}$；其余上端用普通浮点数算出，再乘相对余量：$225/(48-138\bar c^2)$ 乘 $1+10^{-12}$，$\hat m_{\max}$ 与 $\hat y_{\max}$ 乘 $1+10^{-9}$，$\hat x$ 的上端取 $1+\tfrac12(w_{\max}-1)\ge\sqrt{w_{\max}}$。这几步浮点运算的相对误差是 $10^{-16}$ 的量级，远小于余量。定点的重算里，$\hat m_{\max}$ 与 $\hat y_{\max}$ 的开方取浮点值，再加不少于 $10^{-6}$ 的余量，其余上端用向上取整的有理数运算算出。第二份实现用向外舍入的区间算术独立推出初始盒，第一份的盒子都包含它。例如在 $[\tfrac{33}{100},\tfrac7{20}]$ 段：

| 上端 | 第一份 | 第二份 |
| --- | --- | --- |
| $w-1$ | $0.1816033823996$ | $0.1816033823994$ |
| $\hat x$ | $1.09081$ | $1.08702$ |
| $\hat y$ | $5.07275$ | $5.06010$ |
| $\hat m$ | $1.46438$ | $1.46073$ |

**盒子的个数（只描述一次运行，不是证明的一部分）。** 下表是第一份实现的一次运行，全部通过，没有不通过的盒子；盒数含选二分方向时试算的子盒。换一种二分策略，盒数会不同：第二份实现在最后一段三个区域合计计算了 $11533003$ 个盒子。

| $c$ 的段 | 区域 1 的盒数 | 区域 2 | 区域 3 | 最大深度 |
| --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$ | $1$ | $1$ | $1$ | $0$ |
| $[\tfrac1{10},\tfrac14]$ | $5055$ | $7137$ | $2345$ | $17$ |
| $[\tfrac14,\tfrac3{10}]$ | $70289$ | $43609$ | $17209$ | $22$ |
| $[\tfrac3{10},\tfrac{33}{100}]$ | $599547$ | $398267$ | $91205$ | $27$ |
| $[\tfrac{33}{100},\tfrac7{20}]$ | $3811391$ | $5315977$ | $298673$ | $39$ |

**附加条件（精确有理数）。** 在每一段上：

- (A1) $b\ge\tfrac12$，$g>1$，$\ell^2\ge12$，$12-21c^2>0$，$48-138c^2>0$。后两条在段的右端最紧：$\bar c=\tfrac7{20}$ 时是 $9.4275$ 与 $31.095$。
- (A2) $2-g\nu+\tfrac14L\ge0$ 在 (W1)(W2) 上成立。由 (W2)，$\nu\le1+4c^2w$，而 $w=1+\tfrac14L$，所以 $2-g\nu+\tfrac14L\ge1-g+w(1-4gc^2)$；$1-4gc^2>0$ 时它对 $w$ 递增，只需看 $w=1$：$2-g(1+4c^2)$，它随 $c$ 递减，只需看 $\bar c$。三组的值依次是 $2-\tfrac{33}{32}\cdot1.36=0.5975$、$2-\tfrac{65}{64}\cdot1.4356=0.54196875$、$2-\tfrac{129}{128}\cdot1.49=0.498359375$；$1-4g\bar c^2$ 依次是 $0.62875$、$0.55759375$、$0.506171875$。
- (A3) $b(1-c^2)>kc^3(1-c)^2\sqrt{4+L_Q(c)}/2$。左边随 $c$ 递减；$\tfrac d{dc}\bigl(c^3(1-c)^2\bigr)=c^2(1-c)(3-5c)>0$（$c<\tfrac35$），$L_Q$ 递增，所以右边随 $c$ 递增，只需在 $\bar c$ 验证。用事实 3 (ii) 的上界代替 $L_Q(\bar c)$、开方取有理上界，左边减右边依次不小于 $0.0600$、$0.0637$、$0.0185$。

(A3) 只在起点用到；它限制了 $k$：在最后一段，按上面的有理上界，$k$ 要小于约 $34.9$（用 $L_Q(\tfrac7{20})$ 本身约为 $35.5$；精确计算），表中取 $k=34$。

## 定理的证明

设 $0<c\le\tfrac7{20}$，$\mathsf z_0>4$，八格是任意一列这样的八格；常数取 $c$ 所在的段的值（$c$ 落在两段的公共端点时任取一段）。反设第一份不胜出。$\tfrac7{20}<\sqrt{4/7}$，由事实 3，对每个 $n\ge0$ 有 $\mathsf z_n\le r_Q(c)$，即 $L_n\le L_Q(c)$。记 $\mathcal V_n=\mathcal V(\mathsf S_n)$，$\nu_n$ 等同理。

**起点 $n=0$。** $L_0=\mathsf z_0-4>0$。$\mathsf S_0$ 的三块是 $A=c\,\mathbf a_0\mathbf a_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf a_0\mathbf a_0^{\!\top})$、$B=c\,\mathbf a_0\mathbf f_5^{\!\top}$、$D=\mathbf f_5\mathbf f_5^{\!\top}$，所以 $\boldsymbol\beta_0=c\,\mathbf a_0$，$\breve x_0=\tfrac c2\sqrt{\mathsf z_0}$，$\mathbf e=\mathbf a_0/\lvert\mathbf a_0\rvert$。$(\mathbf a_0\mathbf a_0^{\!\top})_0=\tfrac14\mathsf z_0T_{\mathbf e}$；记 $\Delta_0=\operatorname{diag}\bigl((\mathbf a_0\mathbf a_0^{\!\top})_0\bigr)$。

- J.5.21 事实 2 取 $\rho=\rho_0/\gamma_2$：$Q(\rho)=\lVert(\mathbf a_0\mathbf a_0^{\!\top})_0\rVert^2-3\mathsf z_0=\tfrac34\mathsf z_0^2-3\mathsf z_0=\tfrac34\mathsf z_0L_0$，所以 $Q_0=\tfrac34c^2\mathsf z_0L_0+(1-c^2)\lVert\Delta_0\rVert^2$。
- $X_0=\tfrac14c\,\mathsf z_0T_{\mathbf e}+\varepsilon\Delta_0$。$\tilde X_0$ 是 $X_0$ 去掉 $T_{\mathbf e}$ 方向的正交投影，所以 $\tilde X_0$ 是 $\varepsilon\Delta_0$ 的投影，$\tilde y_0\le\varepsilon\lVert\Delta_0\rVert$。
- $\breve x_0=\tfrac c2\sqrt{4+L_0}\le\tfrac c2\sqrt{4+L_Q(c)}$。

丢掉 $bQ_0$ 里非负的 $\tfrac34bc^2\mathsf z_0L_0$，

$$
\mathcal V_0\ \ge\ L_0+\lVert\Delta_0\rVert^2\Bigl[b(1-c^2)-kc^3\varepsilon^2\,\tfrac12\sqrt{4+L_Q(c)}\Bigr]\ \ge\ L_0>0,
$$

方括号由 (A3) 为正。

**归纳。** 设 $L_n>0$，$\mathcal V_n>0$。由事实 2，$\mathsf S_n$ 满足记忆不等式，$\boldsymbol\beta_n\ne0$（$\breve x_n>0$）；连同 $L_n\le L_Q(c)$ 与 $L_{n+1}\le L_Q(c)$，引理 5 给出 (W1) 至 (W4)。由引理 6，$\mathcal V_{n+1}\ge g\,\mathcal V_n>0$，$L_{n+1}>0$。所以对每个 $n\ge0$，$\mathcal V_n\ge g^n\mathcal V_0$。

**矛盾。** 由 (W4)，$Q_n\le L_Q(c)\nu_n$；由 (W2) 与 (W1)，$\nu_n\le1+4c^2w_n\le1+c^2(4+L_Q(c))$。又 $kc^2\breve x_n\tilde y_n^2\ge0$，所以

$$
\mathcal V_n\ \le\ L_n+bQ_n\ \le\ L_Q(c)+b\,L_Q(c)\bigl(1+c^2(4+L_Q(c))\bigr),
$$

$\mathcal V_n$ 有界；而 $g>1$，$\mathcal V_n\ge g^n\mathcal V_0\to\infty$，矛盾。所以某一拍 $\mathsf z_n>r_Q(c)$，由 J.5 结论 8 第 3 条，第一份胜出。∎

在最后一段 $g=\tfrac{129}{128}$ 很接近 $1$，这个论证给出的出窗口所需拍数的上界很差；在证据 (c) 所试的可达轨道上，窗口内的比值 $\mathcal V'/\mathcal V$ 都不小于约 $1.39$（`NUM`）。

## 尚未证明的部分

- 完整模型。对手每一拍任取两份各自的基时，纯态的门槛恰为 $\tfrac15$ 只在 $0<c\le\tfrac{38}{125}$（J.5.22 证明了 $0<c\le\tfrac1{10}$，[J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) 以计算机辅助的证明延伸到 $0<c\le\tfrac{38}{125}$）与 $0<1-c\le\tfrac1{40}$（J.5.20 定理 P⁺）上证明了；$\tfrac{38}{125}<c<\tfrac{39}{40}$ 上仍没有证明（J.5.16 第 9 节）。本页的论证用到跨叶块是一个向量 $\boldsymbol\beta$ 与 $\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$ 定出的坐标，第二份摊开时这些都要换成 J.5.22 第 3 至 5 节那样的处理；J.5.24 把两者合起来，在 $0<c\le\tfrac{38}{125}$ 上做到了这一点。
- 这个模型里更大的 $c$。$\tfrac7{20}<c<1$ 上本页没有证明。数值上（`NUM`），这一类势函数（常数 $b$，单个储能项 $kc^2\breve x\tilde y^2$）加上本页的界大约只能到 $c\approx0.37$ 至 $0.38$，有三处同时收紧：$b$ 要随 $c$ 增大，而 $g$ 接近 $1$ 时 $C_Q\ge0$ 给 $b$ 一个上限，$C_Q$ 的余量趋于零；区域 2 里（$\tilde y$ 远大于 $\breve x$、$\theta_\perp\approx0.77$）三次项 $(12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2$ 的损失超过 $C_QQ$；起点的 (A3) 给 $k$ 一个上限，它在 $c=0.38$ 时约为 $32$；$\breve x$ 大时 $\mathrm{Cre}$ 与 $\mathrm{den}$ 也要求 $k$ 不能太大，区域 1 的余量也随 $k$ 变小。再往上要换势函数的结构，例如让 $b$ 随 $\breve x$ 变、对三次项用更细的界（不把 $\mathbf r^{\!\top}R_\perp\mathbf r$ 与 $\operatorname{Tr}R_\perp^3$ 分别取最坏）、或在起点多走一拍。$c\ge\sqrt{4/7}$ 时 J.5 结论 8 第 3 条的第二个条件不给结论，本页的窗口论证在那里用不上。
